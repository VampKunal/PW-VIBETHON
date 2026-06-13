# CoderRPG

CoderRPG is a JavaScript monorepo for an AI-powered coding learning platform with RPG progression.

## Apps

- `apps/web` - Next.js App Router frontend with Tailwind, React Flow, Monaco, Framer Motion, GSAP, Supabase Auth.
- `apps/api` - Hono API with Socket.io, Judge0 submission flow, Zod validation, Supabase persistence, BullMQ jobs.
- `apps/worker` - BullMQ worker for Gemini diagnosis, mentor memory, and session compression.
- `packages/shared` - Shared Zod schemas, XP math, BKT + SM-2 mastery helpers, seed data.

## Local Setup

1. Copy `.env.example` to `.env.local` for `apps/web` and `.env` for API/worker environments.
2. Fill Supabase, Redis, Judge0, Gemini, Resend, and PostHog keys.
3. Run `npm install`.
4. Run `npm run dev:web`, `npm run dev:api`, and `npm run dev:worker` in separate terminals.

## Safety Rules

- User code is never executed locally. API sends submissions to Judge0.
- AI work runs through BullMQ workers.
- Service keys stay in API/worker env only.
- Frontend never receives challenge solutions.
- All API payloads are validated with Zod.
- Redis stores short-term memory; Postgres stores long-term learning history.

## Design

`DESIGN.md` is ready for Google Stitch. In this session, Stitch MCP required auth, so upload it after signing in to Stitch.
