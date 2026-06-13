# CoderRPG API Setup

## Required First

### Supabase
Use Supabase for auth, Postgres, pgvector, and long-term memory.

Need values:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_URL`
- `SUPABASE_SECRET_KEY`

Fast auth setup:
1. Create Supabase project.
2. Open SQL editor.
3. Run `supabase/migrations/0001_init.sql`.
4. Open Authentication > Providers > Email.
5. Enable email OTP / magic link.
6. Add `http://localhost:3000` to allowed redirect URLs.

### Redis
Use Redis for BullMQ and short-term memory.

Need value:
- `REDIS_URL`

Easiest:
1. Create Upstash Redis database.
2. Copy Redis URL. Prefer TLS URL when available.

### Judge0
Use Judge0 for all code execution. Never run user code locally.

Need values:
- `JUDGE0_URL`
- `JUDGE0_API_KEY`
- `JUDGE0_API_HOST`

Easiest:
1. Subscribe to Judge0 CE on RapidAPI.
2. Copy `x-rapidapi-key`.
3. Keep default host `judge0-ce.p.rapidapi.com`.

### Gemini
Use Gemini for diagnosis, mentor chat, session summaries, embeddings.

Need value:
- `GEMINI_API_KEY`

Default models:
- `GEMINI_DIAGNOSIS_MODEL=gemini-3.5-flash`
- `GEMINI_FAST_MODEL=gemini-3.1-flash-lite`
- `GEMINI_EMBEDDING_MODEL=gemini-embedding-001`

## Optional Later

### Resend
Use for product emails beyond Supabase auth.

Need values:
- `RESEND_API_KEY`
- `RESEND_FROM`

### PostHog
Use for analytics.

Need values:
- `NEXT_PUBLIC_POSTHOG_KEY`
- `NEXT_PUBLIC_POSTHOG_HOST`

## Local Files

Create:
- `apps/web/.env.local`
- `apps/api/.env`
- `apps/worker/.env`

Copy values from `.env.example`.
