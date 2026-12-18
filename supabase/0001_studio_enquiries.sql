-- Enquiries sent from the Crown & Seal Studio website form.
-- Run once in Supabase → SQL Editor.
-- Row-level security is ON with no policies: only the server (service-role key) can read or write.

create table if not exists public.studio_enquiries (
  id           uuid primary key default gen_random_uuid(),
  created_at   timestamptz not null default now(),
  names        text not null check (char_length(names) between 2 and 120),
  wedding_date date,
  package      text not null default 'not-sure'
               check (package in ('essential', 'classic', 'signature', 'premium', 'not-sure')),
  languages    text[] not null default '{}',
  phone        text not null check (phone ~ '^\+?[0-9]{9,15}$'),
  message      text check (char_length(message) <= 1500),
  status       text not null default 'new' check (status in ('new', 'contacted', 'booked', 'closed'))
);

create index if not exists studio_enquiries_created_at_idx on public.studio_enquiries (created_at desc);

alter table public.studio_enquiries enable row level security;

-- New Supabase projects don't grant access to tables created in SQL.
-- Only the server key (service_role) gets access; the public key gets none.
grant select, insert, update, delete on table public.studio_enquiries to service_role;
