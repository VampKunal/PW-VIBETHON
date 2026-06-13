import { io } from "socket.io-client";
import { generateDiagnosis } from "./gemini.js";
import { loadContext, rememberTurn } from "./memory.js";
import { env } from "./env.js";

export async function runDiagnosisJob({ job, supabase, redis }) {
  try {
    const { userId, skillId, challengeId, judge, code } = job.data;
    const context = await loadContext({
      supabase,
      redis,
      userId,
      skillId,
      challengeId
    });

    const diagnosis = await generateDiagnosis({
      ...context,
      latestFailure: judge,
      codeShape: {
        length: code?.length || 0,
        hasLoops: /\b(for|while)\b/.test(code || ""),
        hasConditionals: /\b(if|else|switch)\b/.test(code || "")
      }
    });

    try {
      await supabase.from("user_session_memory").insert({
        user_id: userId,
        kind: "diagnosis",
        content: diagnosis
      });
    } catch (dbErr) {
      console.error("Failed to insert diagnosis into Supabase user_session_memory:", dbErr);
    }

    try {
      await rememberTurn(redis, userId, {
        role: "diagnosis",
        content: diagnosis,
        createdAt: new Date().toISOString()
      });
    } catch (redisErr) {
      console.error("Failed to save turn to Redis memory:", redisErr);
    }

    try {
      const socket = io(env.NEXT_PUBLIC_API_URL, {
        auth: { userId }
      });
      await new Promise((resolve) => {
        socket.on("connect", () => {
          socket.emit("worker:diagnosis", { userId, diagnosis }, () => {
            socket.close();
            resolve();
          });
          // Fallback if server doesn't support ack
          setTimeout(() => {
            if (socket.connected) socket.close();
            resolve();
          }, 1000);
        });
        socket.on("connect_error", (err) => {
          console.error("Worker socket connection error:", err);
          resolve();
        });
      });
    } catch (socketErr) {
      console.error("Failed to emit worker:diagnosis to API socket server:", socketErr);
    }

    return diagnosis;
  } catch (err) {
    console.error("Error running diagnosis job:", err);
    throw err;
  }
}
