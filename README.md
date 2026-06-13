# CoderRPG

CoderRPG is an interactive, gamified learning platform designed to teach software engineering through RPG-style progression. It uses modern web technologies, AI-driven mentorship, and intelligent mastery tracking to provide a highly engaging educational experience.

## Key Features

- **Socrates Neural Path Customizer**: An AI-powered roadmap generator (driven by Google Gemini) that synthesizes entire learning paths for any given topic dynamically. It automatically generates skills, documentation, quizzes, and coding challenges on the fly.
- **Local JWT Authentication**: A completely independent credential-based authentication system built into the Hono API. It seamlessly registers users, manages their local JWT tokens, and seamlessly integrates with the Supabase schema—bypassing any standard email verification or SMTP requirements.
- **Dynamic Skill Tree**: A 3D interactive learning map built with React Flow, allowing users to select quest domains (Basics, DSA, Cloud, Frontend, Backend) or generate custom ones.
- **Gamified Progression**: Features Bayseian Knowledge Tracing (BKT) and SuperMemo-2 (SM-2) algorithms to track user mastery over time, ensuring spaced repetition and adaptive learning.
- **Integrated Coding Environment**: Uses the Monaco Editor paired with a robust code execution service (via Piston/Wandbox) to safely evaluate user code against public and hidden test cases.
- **Glassmorphic UI**: A stunning, high-performance UI using TailwindCSS, Framer Motion, and GSAP, featuring dynamic parallax effects, 3D card hover animations, and background beams.

## Architecture & Monorepo Structure

- `apps/web` - Next.js App Router frontend with Tailwind, React Flow, Monaco, Framer Motion, GSAP.
- `apps/api` - Hono API with Server-Sent Events (SSE) for the Socratic Mentor, custom JWT auth flow, dynamic AI quest generator, code submission evaluation (Piston), and Supabase persistence.
- `apps/worker` - BullMQ worker for asynchronous background tasks, such as generating diagnostic reports and summarizing learning sessions using Gemini AI.
- `packages/shared` - Shared Zod validation schemas, XP progression logic, and BKT + SM-2 mastery algorithms.

## Local Setup

1. Copy `.env.example` to `.env.local` for `apps/web` and `.env` for the root workspace.
2. Fill in your environment variables, including:
   - `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
   - `SUPABASE_SECRET_KEY`
   - `GEMINI_API_KEY` (Required for the Customizer and Socratic Mentor)
   - `NEXT_PUBLIC_API_URL` (usually `http://localhost:8787`)
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run the development servers in parallel:
   ```bash
   npm run dev:web
   npm run dev:api
   npm run dev:worker
   ```
   *(Alternatively, run these commands in separate terminal tabs to view logs independently).*

## Safety & Security Rules

- **Sandboxed Execution**: User-submitted code is never executed locally. The API sends submissions to a secure execution engine (Piston).
- **Backend Secrets**: API keys (Gemini, Supabase Secret) reside strictly in the backend (`apps/api` and `apps/worker`). The frontend never exposes them.
- **Local Persistence**: Custom JWT user registrations are stored locally in `localUsers.json` for offline resilience, but dynamically upserted to the connected Postgres DB to maintain foreign-key integrity for submissions and mastery tracking.
- **Strict Validation**: All API payloads are strictly validated using Zod schemas located in `@coderrpg/shared`.

## UI Components & Design System

The platform extensively uses Acternity UI components, meticulously integrated for a cohesive dark-mode aesthetic with red accent elements:
- `FloatingNavbar`: Features an embedded, transparent auth state toggler with an interactive glassmorphic modal overlay.
- `HeroParallax`: Dynamic product scroll effects on the landing page.
- `ContainerScroll` & `3D Card Effects`: Engaging layout wrappers for the skill tree and challenge panels.
- `BackgroundBeams` & `Sparkles`: Provides a playful, "alive" background aesthetic.
