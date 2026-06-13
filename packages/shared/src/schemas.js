import { z } from "zod";

export const skillStateSchema = z.enum([
  "locked",
  "available",
  "in_progress",
  "mastered"
]);

export const nextActionSchema = z.enum([
  "hint",
  "simpler_challenge",
  "concept_review",
  "encouragement"
]);

export const skillSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  slug: z.string().min(1),
  description: z.string().min(1),
  zone: z.string().min(1),
  xp: z.number().int().nonnegative(),
  x: z.number(),
  y: z.number(),
  state: skillStateSchema.default("locked")
});

export const challengeSchema = z.object({
  id: z.string().min(1),
  skillId: z.string().min(1),
  title: z.string().min(1),
  prompt: z.string().min(1),
  languageId: z.number().int().positive(),
  starterCode: z.string(),
  difficulty: z.enum(["easy", "medium", "hard", "boss"]),
  xp: z.number().int().positive(),
  publicTests: z.array(
    z.object({
      input: z.string(),
      expected: z.string()
    })
  )
});

export const submitCodeSchema = z.object({
  challengeId: z.string().min(1),
  skillId: z.string().min(1),
  languageId: z.number().int().positive(),
  code: z.string().min(1).max(25000)
});

export const judgeResultSchema = z.object({
  statusId: z.number().int(),
  status: z.string(),
  stdout: z.string().nullable().optional(),
  stderr: z.string().nullable().optional(),
  compileOutput: z.string().nullable().optional(),
  time: z.string().nullable().optional(),
  memory: z.number().nullable().optional()
});

export const diagnosisOutputSchema = z.object({
  rootCause: z.string().min(1),
  confidence: z.number().min(0).max(1),
  explanation: z.string().min(1).max(800),
  suggestedSkills: z.array(z.string()).default([]),
  nextAction: nextActionSchema
});

export const mentorMessageSchema = z.object({
  message: z.string().min(1).max(1200),
  challengeId: z.string().optional(),
  skillId: z.string().optional()
});

export const xpEventSchema = z.object({
  userId: z.string().uuid(),
  amount: z.number().int(),
  reason: z.string().min(1),
  sourceId: z.string().optional()
});

export const socketEventSchema = z.object({
  userId: z.string().uuid(),
  type: z.enum([
    "submission:queued",
    "submission:judged",
    "progression:updated",
    "diagnosis:ready",
    "achievement:unlocked"
  ]),
  payload: z.record(z.any())
});
