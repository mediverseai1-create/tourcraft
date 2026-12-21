create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

-- RLS on with no policies: only the server (service role) can write or read.
alter table public.contact_messages enable row level security;
