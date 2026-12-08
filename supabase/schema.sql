-- ============================================================
-- SkillSwap — Supabase schema
-- Run this once in the Supabase SQL editor (or via the CLI).
-- ============================================================

create extension if not exists pgcrypto;

-- ---------- Profiles ----------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null
    check (char_length(trim(full_name)) between 1 and 80),
  school text not null default 'ESC Koléa'
    check (char_length(trim(school)) between 1 and 120),
  level text not null default 'L3'
    check (level in ('L1', 'L2', 'L3', 'M1', 'M2')),
  bio text not null default ''
    check (char_length(bio) <= 240),
  availability text not null default ''
    check (char_length(availability) <= 160),
  offered_skills text[] not null default '{}'
    check (cardinality(offered_skills) <= 9),
  needed_skills text[] not null default '{}'
    check (cardinality(needed_skills) <= 9),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.profiles is
  'Public student exchange cards. Authentication lives in auth.users.';
comment on column public.profiles.offered_skills is
  'Skills this student can teach another student.';
comment on column public.profiles.needed_skills is
  'Skills this student wants to learn through a barter.';

-- ---------- Swap requests ----------
create table if not exists public.swap_requests (
  id uuid primary key default gen_random_uuid(),
  sender_id uuid not null references public.profiles (id) on delete cascade,
  receiver_id uuid not null references public.profiles (id) on delete cascade,
  topic text not null
    check (char_length(trim(topic)) between 4 and 120),
  skill text not null
    check (char_length(trim(skill)) between 2 and 80),
  proposed_time timestamptz not null,
  duration_minutes integer not null default 60
    check (duration_minutes in (30, 60, 90)),
  message text not null default ''
    check (char_length(message) <= 280),
  status text not null default 'pending'
    check (status in ('pending', 'accepted', 'declined', 'cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint swap_requests_different_people check (sender_id <> receiver_id)
);

comment on table public.swap_requests is
  'A proposed peer session. No money, no payment fields by design.';

create index if not exists swap_requests_sender_idx
  on public.swap_requests (sender_id, created_at desc);
create index if not exists swap_requests_receiver_idx
  on public.swap_requests (receiver_id, created_at desc);
create index if not exists swap_requests_status_idx
  on public.swap_requests (status);

-- ---------- updated_at helper ----------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

drop trigger if exists swap_requests_set_updated_at on public.swap_requests;
create trigger swap_requests_set_updated_at
  before update on public.swap_requests
  for each row execute function public.set_updated_at();

-- ---------- Create a profile when a student signs up ----------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  requested_level text;
  offered text[] := '{}';
  needed text[] := '{}';
begin
  requested_level := coalesce(new.raw_user_meta_data ->> 'level', 'L1');
  if requested_level not in ('L1', 'L2', 'L3', 'M1', 'M2') then
    requested_level := 'L1';
  end if;

  if jsonb_typeof(new.raw_user_meta_data -> 'offered_skills') = 'array' then
    select coalesce(array_agg(value), '{}')
      into offered
      from jsonb_array_elements_text(new.raw_user_meta_data -> 'offered_skills');
  end if;

  if jsonb_typeof(new.raw_user_meta_data -> 'needed_skills') = 'array' then
    select coalesce(array_agg(value), '{}')
      into needed
      from jsonb_array_elements_text(new.raw_user_meta_data -> 'needed_skills');
  end if;

  insert into public.profiles (
    id,
    full_name,
    school,
    level,
    bio,
    availability,
    offered_skills,
    needed_skills
  )
  values (
    new.id,
    coalesce(
      nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''),
      split_part(coalesce(new.email, 'student'), '@', 1)
    ),
    coalesce(
      nullif(trim(new.raw_user_meta_data ->> 'school'), ''),
      'ESC Koléa'
    ),
    requested_level,
    left(coalesce(new.raw_user_meta_data ->> 'bio', ''), 240),
    left(coalesce(new.raw_user_meta_data ->> 'availability', ''), 160),
    offered,
    needed
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- Row level security ----------
alter table public.profiles enable row level security;
alter table public.swap_requests enable row level security;

-- Profiles: any signed-in student can discover other students; only the owner edits.
drop policy if exists "profiles_select_authenticated" on public.profiles;
create policy "profiles_select_authenticated"
  on public.profiles for select
  to authenticated
  using (true);

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own"
  on public.profiles for insert
  to authenticated
  with check (id = auth.uid());

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles for update
  to authenticated
  using (id = auth.uid())
  with check (id = auth.uid());

-- Swap requests: participants only. Senders create; both sides can read.
drop policy if exists "swap_requests_select_participant" on public.swap_requests;
create policy "swap_requests_select_participant"
  on public.swap_requests for select
  to authenticated
  using (sender_id = auth.uid() or receiver_id = auth.uid());

drop policy if exists "swap_requests_insert_sender" on public.swap_requests;
create policy "swap_requests_insert_sender"
  on public.swap_requests for insert
  to authenticated
  with check (
    sender_id = auth.uid()
    and receiver_id <> auth.uid()
    and status = 'pending'
  );

drop policy if exists "swap_requests_update_participant" on public.swap_requests;
create policy "swap_requests_update_participant"
  on public.swap_requests for update
  to authenticated
  using (sender_id = auth.uid() or receiver_id = auth.uid())
  with check (sender_id = auth.uid() or receiver_id = auth.uid());

-- ---------- API privileges ----------
grant usage on schema public to authenticated;
grant select, insert, update on public.profiles to authenticated;
grant select, insert, update on public.swap_requests to authenticated;

revoke all on public.profiles from anon;
revoke all on public.swap_requests from anon;
