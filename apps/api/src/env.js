import { z } from "zod";

const envSchema = z.object({
  PORT: z.coerce.number().int().positive().default(8787),
  NODE_ENV: z.string().default("development"),
  SUPABASE_URL: z.string().url().optional(),
  SUPABASE_SECRET_KEY: z.string().optional(),
  REDIS_URL: z.string().optional(),
  // Piston is the code execution backend (free, no key required).
  // Default: public Piston instance hosted at emkc.org
  PISTON_URL: z.string().url().default("https://emkc.org"),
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
