-- LearnMate AI: Persistent Smart Study Planner Schema
-- Table: public.study_tasks
-- Review and run this SQL manually in the Supabase SQL Editor.

create table if not exists public.study_tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  task_title text not null,
  subject text,
  completed boolean not null default false,
  created_at timestamptz not null default now()
);

-- Speed up loading a learner's tasks in newest-first order
create index if not exists study_tasks_user_id_created_at_idx
  on public.study_tasks (user_id, created_at desc);

-- Enable Row Level Security (RLS)
alter table public.study_tasks enable row level security;

-- Users can read only their own tasks
drop policy if exists "Users can view own study tasks" on public.study_tasks;
create policy "Users can view own study tasks"
  on public.study_tasks
  for select
  to authenticated
  using (auth.uid() = user_id);

-- Users can create only their own tasks
drop policy if exists "Users can create own study tasks" on public.study_tasks;
create policy "Users can create own study tasks"
  on public.study_tasks
  for insert
  to authenticated
  with check (auth.uid() = user_id);

-- Users can update only their own tasks
drop policy if exists "Users can update own study tasks" on public.study_tasks;
create policy "Users can update own study tasks"
  on public.study_tasks
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Users can delete only their own tasks
drop policy if exists "Users can delete own study tasks" on public.study_tasks;
create policy "Users can delete own study tasks"
  on public.study_tasks
  for delete
  to authenticated
  using (auth.uid() = user_id);

grant select, insert, update, delete
on public.study_tasks
to authenticated;
