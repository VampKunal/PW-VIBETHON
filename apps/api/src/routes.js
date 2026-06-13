import { Hono } from "hono";
import { streamSSE } from "hono/streaming";
import {
  awardChallengeXp,
  diagnosisOutputSchema,
  mentorMessageSchema,
  starterChallenges,
  starterDependencies,
  starterSkills,
  domainRoadmaps,
  submitCodeSchema,
  updateBkt,
  updateSm2
} from "@coderrpg/shared";
import { requireUser } from "./auth.js";
import { env } from "./env.js";
import { submitToPiston } from "./piston.js";
import { getDiagnosisQueue } from "./queues.js";
import { emitToUser } from "./realtime.js";
import { checkAiRateLimit } from "./aiLimiter.js";

export const routes = new Hono();

routes.get("/health", (c) => {
  try {
    return c.json({
      ok: true,
      service: "coderrpg-api"
    });
  } catch (err) {
    console.error("Error in /health endpoint:", err);
    return c.json({ error: "Internal Server Error" }, 500);
  }
});

routes.get("/catalog", (c) => {
  try {
    const domainKey = c.req.query("domain") || "basics";
    const roadmap = domainRoadmaps[domainKey] || domainRoadmaps.basics;

    return c.json({
      skills: roadmap.skills,
      dependencies: roadmap.dependencies,
      challenges: roadmap.challenges.map(({ starterCode, ...challenge }) => ({
        ...challenge,
        starterCode
      }))
    });
  } catch (err) {
    console.error("Error in /catalog endpoint:", err);
    return c.json({ error: "Internal Server Error" }, 500);
  }
});

routes.post("/submissions", async (c) => {
  try {
    const auth = await requireUser(c);
    if (auth.error) return auth.error;

    let body;
    try {
      body = submitCodeSchema.parse(await c.req.json());
    } catch (zodErr) {
      console.error("Zod validation error for submission:", zodErr);
      return c.json({ error: "Invalid submission payload", details: zodErr.errors }, 400);
    }

    const challenge = starterChallenges.find((item) => item.id === body.challengeId);
    if (!challenge) return c.json({ error: "Challenge not found" }, 404);

    emitToUser(auth.user.id, "submission:queued", {
      challengeId: body.challengeId
    });

    let judge;
    try {
      judge = await submitToPiston({
        code: body.code,
        languageKey: body.languageKey,
        stdin: challenge.publicTests[0]?.input || ""
      });
    } catch (pistonErr) {
      console.error("Piston submission failed:", pistonErr);
      return c.json({ error: `Code execution service failed: ${pistonErr.message}` }, 502);
    }

    const accepted = judge.statusId === 3;
    const code = body.code;
    const submission = {
      user_id: auth.user.id,
      challenge_id: body.challengeId,
      skill_id: body.skillId,
      language_id: body.languageKey,
      code,
      status: judge.status,
      accepted,
      judge_result: judge
    };

    try {
      await auth.supabase.from("submissions").insert(submission);
    } catch (dbErr) {
      console.error("Database save failed for submission record:", dbErr);
    }

    emitToUser(auth.user.id, "submission:judged", {
      challengeId: body.challengeId,
      accepted,
      judge
    });

    if (accepted) {
      const xp = awardChallengeXp({
        baseXp: challenge.xp,
        streak: 0,
        isBoss: challenge.difficulty === "boss"
      });

      const masteryProbability = updateBkt({ prior: 0.35, correct: true });
      const review = updateSm2({ quality: 5 });

      try {
        await auth.supabase.from("xp_events").insert({
          user_id: auth.user.id,
          amount: xp,
          reason: "challenge_solved",
          source_id: challenge.id
        });

        await auth.supabase.from("user_skill_state").upsert({
          user_id: auth.user.id,
          skill_id: body.skillId,
          state: masteryProbability >= 0.86 ? "mastered" : "in_progress",
          mastery_probability: masteryProbability,
          sm2_interval: review.interval,
          sm2_repetitions: review.repetitions,
          sm2_ease_factor: review.easeFactor,
          next_review_at: review.dueAt
        });
      } catch (dbErr) {
        console.error("Database updates failed for progression/mastery state:", dbErr);
      }

      emitToUser(auth.user.id, "progression:updated", {
        xp,
        skillId: body.skillId,
        masteryProbability
      });
    } else {
      try {
        await getDiagnosisQueue().add("diagnose-failure", {
          userId: auth.user.id,
          challengeId: body.challengeId,
          skillId: body.skillId,
          judge,
          code: body.code
        });
      } catch (queueErr) {
        console.error("Failed to add diagnosis job to BullMQ queue:", queueErr);
      }
    }

    return c.json({
      accepted,
      judge
    });
  } catch (err) {
    console.error("Error in /submissions endpoint handler:", err);
    return c.json({ error: "Internal Server Error", details: err.message }, 500);
  }
});

routes.post("/mentor", async (c) => {
  try {
    const auth = await requireUser(c);
    if (auth.error) return auth.error;

    if (!checkAiRateLimit(auth.user.id, env.AI_RATE_LIMIT_PER_MINUTE)) {
      return c.json({ error: "AI rate limit reached. Try again soon." }, 429);
    }

    let body;
    try {
      body = mentorMessageSchema.parse(await c.req.json());
    } catch (zodErr) {
      console.error("Zod validation error for mentor request:", zodErr);
      return c.json({ error: "Invalid mentor payload", details: zodErr.errors }, 400);
    }

    return streamSSE(c, async (stream) => {
      try {
        const chunks = [
          "What part feels uncertain: reading input, choosing condition, or checking output?",
          "Name one assumption. Then test it with the smallest input you can imagine.",
          "I will hold back the solution. Show me your next trace and I will react to that."
        ];

        for (const chunk of chunks) {
          await stream.writeSSE({
            event: "mentor",
            data: chunk
          });
        }

        try {
          await auth.supabase.from("user_session_memory").insert({
            user_id: auth.user.id,
            kind: "mentor_turn",
            content: {
              user: body.message,
              assistant: chunks.join(" ")
            }
          });
        } catch (dbErr) {
          console.error("Database save failed for mentor conversation memory:", dbErr);
        }
      } catch (streamErr) {
        console.error("Error writing to SSE stream in /mentor:", streamErr);
      }
    });
  } catch (err) {
    console.error("Error in /mentor endpoint handler:", err);
    return c.json({ error: "Internal Server Error", details: err.message }, 500);
  }
});

routes.post("/diagnosis/preview", async (c) => {
  try {
    const auth = await requireUser(c);
    if (auth.error) return auth.error;

    let body;
    try {
      body = diagnosisOutputSchema.parse(await c.req.json());
    } catch (zodErr) {
      console.error("Zod validation error for diagnosis preview:", zodErr);
      return c.json({ error: "Invalid diagnosis preview payload", details: zodErr.errors }, 400);
    }

    emitToUser(auth.user.id, "diagnosis:ready", body);
    return c.json({ ok: true });
  } catch (err) {
    console.error("Error in /diagnosis/preview endpoint handler:", err);
    return c.json({ error: "Internal Server Error", details: err.message }, 500);
  }
});
