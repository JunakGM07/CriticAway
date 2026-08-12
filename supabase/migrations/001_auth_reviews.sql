-- CriticAway: profiles + moderated reviews
-- Run this in the Supabase SQL editor (or via supabase db push)

create extension if not exists "pgcrypto";

-- Profiles (1:1 with auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null,
  is_admin boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Profiles are viewable by everyone"
  on public.profiles for select
  using (true);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(
      nullif(trim(new.raw_user_meta_data->>'display_name'), ''),
      split_part(new.email, '@', 1)
    )
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Reviews
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  movie_slug text not null,
  score integer not null check (score >= 1 and score <= 10),
  body text not null check (char_length(trim(body)) >= 1),
  status text not null default 'pending'
    check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, movie_slug)
);

create index if not exists reviews_movie_slug_status_idx
  on public.reviews (movie_slug, status);

create index if not exists reviews_status_idx
  on public.reviews (status);

alter table public.reviews enable row level security;

-- Helper: is current user admin?
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(
    (select is_admin from public.profiles where id = auth.uid()),
    false
  );
$$;

-- Force pending on insert/update by non-admins
create or replace function public.reviews_enforce_pending()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  if not public.is_admin() then
    -- Non-admins cannot set status themselves; always pending on write
    if tg_op = 'INSERT' then
      new.status = 'pending';
    elsif tg_op = 'UPDATE' then
      -- Allow only score/body changes from owner; reset to pending
      if new.user_id = auth.uid() and (
        new.score is distinct from old.score
        or new.body is distinct from old.body
      ) then
        new.status = 'pending';
      end if;
      -- Prevent non-admins from approving themselves
      if new.status is distinct from old.status and not public.is_admin() then
        if new.user_id = auth.uid() and (
          new.score is distinct from old.score
          or new.body is distinct from old.body
        ) then
          new.status = 'pending';
        else
          new.status = old.status;
        end if;
      end if;
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists reviews_enforce_pending on public.reviews;
create trigger reviews_enforce_pending
  before insert or update on public.reviews
  for each row execute function public.reviews_enforce_pending();

-- RLS policies for reviews
create policy "Anyone can read approved reviews"
  on public.reviews for select
  using (status = 'approved' or auth.uid() = user_id or public.is_admin());

create policy "Authenticated users can insert own review"
  on public.reviews for insert
  with check (auth.uid() = user_id);

create policy "Users can update own review content"
  on public.reviews for update
  using (auth.uid() = user_id or public.is_admin())
  with check (auth.uid() = user_id or public.is_admin());

create policy "Users can delete own review"
  on public.reviews for delete
  using (auth.uid() = user_id or public.is_admin());
