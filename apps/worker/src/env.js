import { z } from "zod";

const envSchema = z.object({
  SUPABASE_URL: z.string().url().optional(),
  SUPABASE_SECRET_KEY: z.string().optional(),
  REDIS_URL: z.string().optional(),
  NEXT_PUBLIC_API_URL: z.string().url().default("http://localhost:8787"),
  GEMINI_API_KEY: z.string().optional(),
  GEMINI_DIAGNOSIS_MODEL: z.string().default("gemini-3.5-flash"),
  GEMINI_FAST_MODEL: z.string().default("gemini-3.1-flash-lite"),
  GEMINI_EMBEDDING_MODEL: z.string().default("gemini-embedding-001")
});

export const env = envSchema.parse(process.env);

export function requireEnv(name, value) {
  if (!value) throw new Error(`${name} is required`);
  return value;
}
