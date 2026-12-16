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

-- Let the game server's key use the table (newer Supabase projects do not do this automatically).
grant usage on schema public to service_role;
grant select, insert, update, delete on table public.wallets to service_role;
