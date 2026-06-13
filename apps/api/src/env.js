import { z } from "zod";

const envSchema = z.object({
  PORT: z.coerce.number().int().positive().default(8787),
  NODE_ENV: z.string().default("development"),
  SUPABASE_URL: z.string().url().optional(),
  SUPABASE_SECRET_KEY: z.string().optional(),
  REDIS_URL: z.string().optional(),
  JUDGE0_URL: z.string().url().default("https://judge0-ce.p.rapidapi.com"),
  JUDGE0_API_KEY: z.string().optional(),
  JUDGE0_API_HOST: z.string().default("judge0-ce.p.rapidapi.com"),
  GEMINI_API_KEY: z.string().optional(),
  AI_RATE_LIMIT_PER_MINUTE: z.coerce.number().int().positive().default(12)
});

export const env = envSchema.parse(process.env);

export function requireEnv(name, value) {
  if (!value) {
    throw new Error(`${name} is required for this operation`);
  }
  return value;
}
