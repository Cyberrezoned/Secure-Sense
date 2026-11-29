-- Apply in the target Supabase database as its migration administrator.
-- Row level security means a signed-in learner can only reach their own rows.
-- The private review page uses the service role key, which bypasses it, so keep
-- that key on the server only.

begin;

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

revoke all on public.learner_progress, public.project_submissions from public, anon, authenticated;

grant select, insert, update on public.learner_progress to authenticated;
grant select, insert, delete on public.project_submissions to authenticated;
grant all on public.learner_progress, public.project_submissions to service_role;

drop policy if exists "read own progress" on public.learner_progress;
create policy "read own progress" on public.learner_progress for select to authenticated using (auth.uid() = user_id);
drop policy if exists "add own progress" on public.learner_progress;
create policy "add own progress" on public.learner_progress for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "change own progress" on public.learner_progress;
create policy "change own progress" on public.learner_progress for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "read own submissions" on public.project_submissions;
create policy "read own submissions" on public.project_submissions for select to authenticated using (auth.uid() = user_id);
-- A learner cannot mark their own work: new rows must be unreviewed, and there
-- is deliberately no update policy.
drop policy if exists "add own submission" on public.project_submissions;
create policy "add own submission" on public.project_submissions for insert to authenticated
  with check (auth.uid() = user_id and email = (auth.jwt() ->> 'email') and status = 'submitted' and feedback is null);
drop policy if exists "remove own submission" on public.project_submissions;
create policy "remove own submission" on public.project_submissions for delete to authenticated using (auth.uid() = user_id);

-- Both statements share a transaction. A failed replacement preserves the
-- previous submission and its feedback. The caller's row policies apply.
create or replace function public.submit_course_project(p_course text, p_link text, p_notes text)
returns void language plpgsql security invoker set search_path = '' as $$
begin
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(auth.uid()::text || ':' || p_course, 0));
  delete from public.project_submissions where user_id = auth.uid() and course = p_course;
  insert into public.project_submissions (user_id, email, course, link, notes)
    values (auth.uid(), auth.jwt() ->> 'email', p_course, p_link, p_notes);
end;
$$;
revoke all on function public.submit_course_project(text, text, text) from public, anon;
grant execute on function public.submit_course_project(text, text, text) to authenticated;
-- Follow-up emails already sent to each learner, so none is sent twice.
-- A row with kind 'unsubscribed' stops all follow-up emails. Server only:
-- with row level security on and no policies, learners cannot read or write it.
create table if not exists public.learner_mail (
  user_id uuid not null references auth.users (id) on delete cascade,
  kind text not null check (char_length(kind) <= 120),
  sent_at timestamptz not null default now(),
  primary key (user_id, kind)
);
alter table public.learner_mail enable row level security;
revoke all on public.learner_mail from public, anon, authenticated;
grant all on public.learner_mail to service_role;

notify pgrst, 'reload schema';

commit;
