create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

-- RLS on with no policies: only the server (service role) can write or read.
alter table public.contact_messages enable row level security;
-- TourCraft application schema. Run after 0001. Safe to re-run.

-- ───────────── profiles ─────────────
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  plan text not null default 'free' check (plan in ('free','starter','growth','premium')),
  ai_credits_used int not null default 0,
  stripe_customer_id text,
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;

drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own" on public.profiles for select using (auth.uid() = id);
drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

-- Users may change ONLY their name. Plan and credits are written by the server (service role).
revoke update on public.profiles from authenticated, anon;
grant update (full_name) on public.profiles to authenticated;

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email) values (new.id, new.email) on conflict do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- backfill users created before the trigger existed
insert into public.profiles (id, email) select id, email from auth.users on conflict do nothing;

-- ───────────── plan limits ─────────────
create or replace function public.plan_tour_limit(p text) returns int
language sql immutable as $$
  select case p when 'free' then 3 when 'starter' then 15 when 'growth' then 50 else -1 end
$$;

-- ───────────── tours ─────────────
create table if not exists public.tours (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 120),
  description text not null default '' check (char_length(description) <= 1000),
  status text not null default 'draft' check (status in ('draft','published')),
  steps jsonb not null default '[]'::jsonb check (jsonb_typeof(steps) = 'array'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists tours_user_idx on public.tours (user_id, updated_at desc);
alter table public.tours enable row level security;

drop policy if exists "tours_owner_all" on public.tours;
create policy "tours_owner_all" on public.tours for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "tours_public_read" on public.tours;
create policy "tours_public_read" on public.tours for select using (status = 'published');

-- Enforce the published-tour limit of the owner's plan, server-side.
create or replace function public.enforce_publish_limit() returns trigger
language plpgsql security definer set search_path = public as $$
declare lim int; cnt int; p text;
begin
  new.updated_at := now();
  if new.status = 'published' and (tg_op = 'INSERT' or old.status is distinct from 'published') then
    select plan into p from public.profiles where id = new.user_id;
    lim := public.plan_tour_limit(coalesce(p, 'free'));
    if lim >= 0 then
      select count(*) into cnt from public.tours where user_id = new.user_id and status = 'published';
      if cnt >= lim then
        raise exception 'PLAN_LIMIT: your plan allows % published tours. Upgrade to publish more.', lim;
      end if;
    end if;
  end if;
  return new;
end $$;
drop trigger if exists tours_publish_limit on public.tours;
create trigger tours_publish_limit before insert or update on public.tours
  for each row execute function public.enforce_publish_limit();

-- ───────────── viewer events ─────────────
create table if not exists public.tour_events (
  id bigint generated always as identity primary key,
  tour_id uuid not null references public.tours(id) on delete cascade,
  kind text not null check (kind in ('view','complete')),
  step_index int not null default 0,
  created_at timestamptz not null default now()
);
create index if not exists tour_events_tour_idx on public.tour_events (tour_id, created_at desc);
alter table public.tour_events enable row level security;

drop policy if exists "events_insert_published" on public.tour_events;
create policy "events_insert_published" on public.tour_events for insert
  with check (exists (select 1 from public.tours t where t.id = tour_id and t.status = 'published'));
drop policy if exists "events_owner_read" on public.tour_events;
create policy "events_owner_read" on public.tour_events for select
  using (exists (select 1 from public.tours t where t.id = tour_id and t.user_id = auth.uid()));

-- ───────────── verified payments (service role only) ─────────────
create table if not exists public.payment_events (
  stripe_event_id text primary key,
  user_id uuid references auth.users(id) on delete set null,
  plan text,
  amount_total int,
  created_at timestamptz not null default now()
);
alter table public.payment_events enable row level security; -- no policies: server only

-- ───────────── storage for tour screenshots ─────────────
insert into storage.buckets (id, name, public) values ('tour-assets', 'tour-assets', true)
  on conflict (id) do nothing;

drop policy if exists "assets_public_read" on storage.objects;
create policy "assets_public_read" on storage.objects for select using (bucket_id = 'tour-assets');
drop policy if exists "assets_owner_write" on storage.objects;
create policy "assets_owner_write" on storage.objects for insert to authenticated
  with check (bucket_id = 'tour-assets' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "assets_owner_delete" on storage.objects;
create policy "assets_owner_delete" on storage.objects for delete to authenticated
  using (bucket_id = 'tour-assets' and (storage.foldername(name))[1] = auth.uid()::text);
-- AI credit accounting. Run after 0002. Safe to re-run.

alter table public.profiles add column if not exists ai_period_start date not null default date_trunc('month', now())::date;

create table if not exists public.ai_usage (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  action text not null,
  ok boolean not null default true,
  created_at timestamptz not null default now()
);
create index if not exists ai_usage_user_idx on public.ai_usage (user_id, created_at desc);
alter table public.ai_usage enable row level security;
drop policy if exists "ai_usage_own_read" on public.ai_usage;
create policy "ai_usage_own_read" on public.ai_usage for select using (auth.uid() = user_id);

-- Atomically spend one credit. Resets the counter on a new month. Returns remaining credits, or -1 if none left.
create or replace function public.consume_ai_credit(uid uuid, lim int, act text) returns int
language plpgsql security definer set search_path = public as $$
declare used int;
begin
  update public.profiles
     set ai_credits_used = case when ai_period_start < date_trunc('month', now())::date then 0 else ai_credits_used end,
         ai_period_start = date_trunc('month', now())::date
   where id = uid;
  update public.profiles set ai_credits_used = ai_credits_used + 1
   where id = uid and ai_credits_used < lim
  returning ai_credits_used into used;
  if used is null then return -1; end if;
  insert into public.ai_usage (user_id, action) values (uid, act);
  return lim - used;
end $$;

create or replace function public.refund_ai_credit(uid uuid) returns void
language sql security definer set search_path = public as $$
  update public.profiles set ai_credits_used = greatest(0, ai_credits_used - 1) where id = uid;
  update public.ai_usage set ok = false
   where id = (select id from public.ai_usage where user_id = uid order by id desc limit 1);
$$;

-- Only the server (service role) may call these.
revoke all on function public.consume_ai_credit(uuid, int, text) from public, anon, authenticated;
revoke all on function public.refund_ai_credit(uuid) from public, anon, authenticated;
grant execute on function public.consume_ai_credit(uuid, int, text) to service_role;
grant execute on function public.refund_ai_credit(uuid) to service_role;
-- Explicit table privileges (some Supabase projects no longer grant them automatically).
-- Row Level Security policies still decide which rows each role can reach. Safe to re-run.
grant usage on schema public to anon, authenticated, service_role;

grant all on public.profiles, public.tours, public.tour_events, public.payment_events,
  public.contact_messages, public.ai_usage to service_role;

grant select on public.profiles to authenticated;
revoke update on public.profiles from anon, authenticated;
grant update (full_name) on public.profiles to authenticated;

grant select, insert, update, delete on public.tours to authenticated;
grant select on public.tours to anon;

grant insert on public.tour_events to anon, authenticated;
grant select on public.tour_events to authenticated;

grant select on public.ai_usage to authenticated;

notify pgrst, 'reload schema';
