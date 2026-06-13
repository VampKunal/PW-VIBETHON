import { createClient } from "@supabase/supabase-js";
import { env, requireEnv } from "./env.js";

export function createServiceClient() {
  return createClient(
    requireEnv("SUPABASE_URL", env.SUPABASE_URL),
    requireEnv("SUPABASE_SECRET_KEY", env.SUPABASE_SECRET_KEY),
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false
      }
    }
  );
}
