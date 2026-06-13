create extension if not exists vector;

create table public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  display_name text,
  total_xp integer not null default 0,
  level integer not null default 1,
  streak_count integer not null default 0,
  last_active_on date,
  created_at timestamptz not null default now()
);

create table public.skills (
  id text primary key,
  title text not null,
  slug text not null unique,
  description text not null,
  zone text not null,
  xp integer not null default 0,
  position jsonb not null default '{"x":0,"y":0}',
  embedding vector(3072),
  created_at timestamptz not null default now()
);

create table public.skill_dependencies (
  from_skill_id text not null references public.skills(id) on delete cascade,
  to_skill_id text not null references public.skills(id) on delete cascade,
  primary key (from_skill_id, to_skill_id)
);

create table public.user_skill_state (
  user_id uuid not null references public.users(id) on delete cascade,
  skill_id text not null references public.skills(id) on delete cascade,
  state text not null check (state in ('locked','available','in_progress','mastered')),
  mastery_probability numeric(5,4) not null default 0.25,
  sm2_interval integer not null default 0,
  sm2_repetitions integer not null default 0,
  sm2_ease_factor numeric(4,2) not null default 2.50,
  next_review_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key (user_id, skill_id)
);

create table public.challenges (
  id text primary key,
  skill_id text not null references public.skills(id) on delete cascade,
  title text not null,
  prompt text not null,
  language_id text not null,
  starter_code text not null,
  hidden_tests jsonb not null default '[]',
  public_tests jsonb not null default '[]',
  difficulty text not null check (difficulty in ('easy','medium','hard','boss')),
  xp integer not null,
  created_at timestamptz not null default now()
);

create table public.submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  challenge_id text not null references public.challenges(id) on delete cascade,
  skill_id text not null references public.skills(id) on delete cascade,
  language_id text not null,
  code text not null,
  status text not null,
  accepted boolean not null default false,
  judge_result jsonb not null default '{}',
  created_at timestamptz not null default now()
);

create table public.xp_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  amount integer not null,
  reason text not null,
  source_id text,
  created_at timestamptz not null default now()
);

create table public.quests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  title text not null,
  description text not null,
  target jsonb not null default '{}',
  reward_xp integer not null default 0,
  completed_at timestamptz,
  due_on date,
  created_at timestamptz not null default now()
);

create table public.achievements (
  id text primary key,
  title text not null,
  description text not null,
  xp integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.user_achievements (
  user_id uuid not null references public.users(id) on delete cascade,
  achievement_id text not null references public.achievements(id) on delete cascade,
  unlocked_at timestamptz not null default now(),
  primary key (user_id, achievement_id)
);

create table public.user_session_memory (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  kind text not null check (kind in ('mentor_turn','diagnosis','session_summary','quest_plan')),
  content jsonb not null default '{}',
  created_at timestamptz not null default now()
);

create index skills_embedding_idx on public.skills using ivfflat (embedding vector_cosine_ops);
create index submissions_user_created_idx on public.submissions (user_id, created_at desc);
create index memory_user_created_idx on public.user_session_memory (user_id, created_at desc);

alter table public.users enable row level security;
alter table public.skills enable row level security;
alter table public.skill_dependencies enable row level security;
alter table public.user_skill_state enable row level security;
alter table public.challenges enable row level security;
alter table public.submissions enable row level security;
alter table public.xp_events enable row level security;
alter table public.quests enable row level security;
alter table public.achievements enable row level security;
alter table public.user_achievements enable row level security;
alter table public.user_session_memory enable row level security;

create policy "Users read own profile" on public.users for select using (auth.uid() = id);
create policy "Users update own profile" on public.users for update using (auth.uid() = id);

create policy "Authenticated read skills" on public.skills for select to authenticated using (true);
create policy "Authenticated read dependencies" on public.skill_dependencies for select to authenticated using (true);
create policy "Authenticated read challenges" on public.challenges for select to authenticated using (true);
create policy "Authenticated read achievements" on public.achievements for select to authenticated using (true);

create policy "Users read own skill state" on public.user_skill_state for select using (auth.uid() = user_id);
create policy "Users read own submissions" on public.submissions for select using (auth.uid() = user_id);
create policy "Users read own xp" on public.xp_events for select using (auth.uid() = user_id);
create policy "Users read own quests" on public.quests for select using (auth.uid() = user_id);
create policy "Users update own quests" on public.quests for update using (auth.uid() = user_id);
create policy "Users read own achievements" on public.user_achievements for select using (auth.uid() = user_id);
create policy "Users read own memory" on public.user_session_memory for select using (auth.uid() = user_id);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.users (id, email, display_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email, '@', 1)))
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

insert into public.skills (id, title, slug, description, zone, xp, position)
values
  ('syntax-basics', 'Syntax Basics', 'syntax-basics', 'Variables, expressions, and reading errors without panic.', 'Initiate Path', 60, '{"x":0,"y":120}'),
  ('branching', 'Branching', 'branching', 'Conditionals, edge cases, and boolean reasoning.', 'Initiate Path', 90, '{"x":260,"y":60}'),
  ('loops', 'Loopcraft', 'loops', 'Iteration, counters, accumulators, and loop exits.', 'Control Forge', 110, '{"x":260,"y":200}'),
  ('arrays', 'Array Tactics', 'arrays', 'Indexing, scanning, mapping, and filtering collections.', 'Control Forge', 140, '{"x":540,"y":120}'),
  ('boss-debugger', 'Debugger Warden', 'debugger-warden', 'Boss battle: combine traces, tests, and invariants.', 'Boss Gate', 260, '{"x":840,"y":120}')
on conflict (id) do nothing;

insert into public.skill_dependencies (from_skill_id, to_skill_id)
values
  ('syntax-basics', 'branching'),
  ('syntax-basics', 'loops'),
  ('branching', 'arrays'),
  ('loops', 'arrays'),
  ('arrays', 'boss-debugger')
on conflict do nothing;

insert into public.challenges (id, skill_id, title, prompt, language_id, starter_code, public_tests, difficulty, xp)
values
  (
    'sum-two',
    'syntax-basics',
    'Sum Two',
    'Write a function named solve that returns the sum of two numbers.',
    'javascript',
    'function solve(a, b) {
  return 0;
}
',
    '[{"input":"2 3","expected":"5"},{"input":"-4 10","expected":"6"}]',
    'easy',
    45
  ),
  (
    'gatekeeper',
    'branching',
    'Gatekeeper',
    'Return pass when score is at least 70, otherwise return train.',
    'javascript',
    'function solve(score) {
  return "";
}
',
    '[{"input":"70","expected":"pass"},{"input":"42","expected":"train"}]',
    'easy',
    55
  ),
  (
    'loop-relic',
    'loops',
    'Loop Relic',
    'Return the sum of all numbers from 1 through n.',
    'javascript',
    'function solve(n) {
  return 0;
}
',
    '[{"input":"4","expected":"10"},{"input":"10","expected":"55"}]',
    'medium',
    80
  )
on conflict (id) do nothing;

insert into public.achievements (id, title, description, xp)
values
  ('first-clear', 'First Clear', 'Solve your first challenge.', 25),
  ('three-day-streak', 'Three-Day Flame', 'Keep a learning streak for three days.', 75),
  ('warden-felled', 'Warden Felled', 'Clear the first boss battle.', 200)
on conflict (id) do nothing;
