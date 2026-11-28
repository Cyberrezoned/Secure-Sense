-- Run once in the Supabase SQL editor for the SuleZeen courses.
-- Row level security means a signed-in learner can only reach their own rows.
-- The private review page uses the service role key, which bypasses it, so keep
-- that key on the server only.

create table if not exists public.learner_progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null default '{}'::jsonb check (pg_column_size(data) <= 65536),
  updated_at timestamptz not null default now()
);

create table if not exists public.project_submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  email text not null,
  course text not null check (char_length(course) <= 80),
  link text not null check (link like 'https://%' and char_length(link) <= 500),
  notes text check (char_length(notes) <= 4000),
  status text not null default 'submitted' check (status in ('submitted', 'passed', 'needs_work')),
  feedback text check (char_length(feedback) <= 4000),
  created_at timestamptz not null default now(),
  unique (user_id, course)
);

alter table public.learner_progress enable row level security;
alter table public.project_submissions enable row level security;

grant select, insert, update on public.learner_progress to authenticated;
grant select, insert, delete on public.project_submissions to authenticated;
grant all on public.learner_progress, public.project_submissions to service_role;

create policy "read own progress" on public.learner_progress for select to authenticated using (auth.uid() = user_id);
create policy "add own progress" on public.learner_progress for insert to authenticated with check (auth.uid() = user_id);
create policy "change own progress" on public.learner_progress for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "read own submissions" on public.project_submissions for select to authenticated using (auth.uid() = user_id);
-- A learner cannot mark their own work: new rows must be unreviewed, and there
-- is deliberately no update policy.
create policy "add own submission" on public.project_submissions for insert to authenticated
  with check (auth.uid() = user_id and email = (auth.jwt() ->> 'email') and status = 'submitted' and feedback is null);
create policy "remove own submission" on public.project_submissions for delete to authenticated using (auth.uid() = user_id);
