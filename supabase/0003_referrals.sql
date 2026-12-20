-- Referral codes (the /refer page) and the referral code on enquiries.
-- Run once in Supabase → SQL Editor (after 0001 and 0002).
-- Row-level security is ON with no policies: only the server (service-role key) can read or write.

create table if not exists public.studio_referrers (
  id         uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  code       text not null unique check (code ~ '^CS[A-Z0-9]{4}$'),
  name       text not null check (char_length(name) between 2 and 80),
  -- the name in lower case with single spaces: "Aung  aung" and "aung aung" are the same person
  name_key   text not null,
  -- digits only, international form: 0123456789 is stored as 60123456789
  phone      text not null check (phone ~ '^[0-9]{9,15}$'),
  -- same phone + same name = same code; a recycled SIM with a new name gets a new code
  unique (phone, name_key)
);

alter table public.studio_referrers enable row level security;
grant select, insert, update, delete on table public.studio_referrers to service_role;

-- The code a couple came with (from a ?ref= link or typed into the enquiry form).
alter table public.studio_enquiries
  add column if not exists referral_code text
  check (referral_code is null or referral_code ~ '^[A-Z0-9]{4,12}$');

create index if not exists studio_enquiries_referral_code_idx on public.studio_enquiries (referral_code);
