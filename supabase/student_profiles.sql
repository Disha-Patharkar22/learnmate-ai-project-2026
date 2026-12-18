-- LearnMate AI: Learner Onboarding Schema
-- Table: public.student_profiles
-- Review this SQL in Supabase SQL Editor before applying.

create table if not exists public.student_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  full_name text not null,
  education_level text not null check (
    education_level in (
      'School Student',
      'College Student',
      'Competitive Exam Aspirant',
      'Other'
    )
  ),
  class_or_year text not null,
  institution_name text,
  subjects_of_interest text[] not null default '{}',
  primary_learning_goal text not null,
  daily_study_time text not null,
  preferred_learning_style text not null check (
    preferred_learning_style in (
      'Visual',
      'Reading',
      'Practice',
      'Interactive'
    )
  ),
  onboarding_completed boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Automatically keep updated_at current on row updates
create or replace function public.handle_student_profiles_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_student_profiles_updated_at on public.student_profiles;
create trigger set_student_profiles_updated_at
  before update on public.student_profiles
  for each row
  execute function public.handle_student_profiles_updated_at();

-- Enable Row Level Security (RLS)
alter table public.student_profiles enable row level security;

-- Users can read only their own profile
drop policy if exists "Users can view own student profile" on public.student_profiles;
create policy "Users can view own student profile"
  on public.student_profiles
  for select
  to authenticated
  using (auth.uid() = user_id);

-- Users can create only their own profile
drop policy if exists "Users can create own student profile" on public.student_profiles;
create policy "Users can create own student profile"
  on public.student_profiles
  for insert
  to authenticated
  with check (auth.uid() = user_id);

-- Users can update only their own profile
drop policy if exists "Users can update own student profile" on public.student_profiles;
create policy "Users can update own student profile"
  on public.student_profiles
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

grant select, insert, update
on public.student_profiles
to authenticated;
