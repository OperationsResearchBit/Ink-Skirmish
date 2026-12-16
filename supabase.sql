-- Run once in Supabase: SQL Editor > New query > paste > Run.
create table if not exists public.wallets (
  token text primary key,
  code text unique,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
-- Lock the table: with row level security on and no policies, the public (anon) key can read nothing.
-- The game server uses the service key, which bypasses this.
alter table public.wallets enable row level security;
