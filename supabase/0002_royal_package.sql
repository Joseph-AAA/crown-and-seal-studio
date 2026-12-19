-- Allow the new "Royal" package in website enquiries.
-- Run once in Supabase → SQL Editor (after 0001).

alter table public.studio_enquiries
  drop constraint if exists studio_enquiries_package_check;

alter table public.studio_enquiries
  add constraint studio_enquiries_package_check
  check (package in ('essential', 'classic', 'signature', 'premium', 'royal', 'not-sure'));
