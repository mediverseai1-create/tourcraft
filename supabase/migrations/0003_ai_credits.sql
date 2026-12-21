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
