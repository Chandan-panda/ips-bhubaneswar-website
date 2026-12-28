-- Institute of Paramedical Science (IPS) - Admissions Lead Capture Schema
-- Follow-up: Assign admin role to your admissions staff user via Supabase Dashboard
-- or SQL: UPDATE auth.users SET raw_app_meta_data = raw_app_meta_data || '{"role":"admin"}'::jsonb WHERE email = 'kpbbsr123@gmail.com';

create extension if not exists pgcrypto;

-- Sequence for human-readable enquiry reference codes (e.g. IPS-2026-1001)
create sequence if not exists public.enquiry_ref_seq start with 1001 increment by 1;

-- Main leads table (DPDP-aligned: NO Aadhaar, DOB, caste, or document scans stored online)
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique default (
    'IPS-' || extract(year from now())::text || '-' || lpad(nextval('public.enquiry_ref_seq')::text, 4, '0')
  ),
  full_name text not null check (char_length(full_name) between 2 and 120),
  phone text not null check (phone ~ '^[6-9][0-9]{9}$'),
  email text check (email is null or char_length(email) <= 180),
  course_slug text not null check (
    course_slug in ('medical-laboratory-technology', 'physiotherapy', 'nursing-gda')
  ),
  course_name text not null check (char_length(course_name) between 2 and 120),
  last_qualification text not null check (
    last_qualification in ('10th Pass', '+2 (12th) Pass', 'Graduate / Other')
  ),
  city_or_district text check (city_or_district is null or char_length(city_or_district) <= 100),
  message text check (message is null or char_length(message) <= 1000),
  preferred_contact text not null default 'phone' check (
    preferred_contact in ('phone', 'whatsapp', 'campus_visit')
  ),
  status text not null default 'new' check (
    status in ('new', 'contacted', 'counselled', 'campus_visit', 'enrolled', 'closed')
  ),
  consent_accepted boolean not null default true check (consent_accepted = true),
  -- Attribution metadata (for marketing ROI)
  utm_source text check (utm_source is null or char_length(utm_source) <= 100),
  utm_medium text check (utm_medium is null or char_length(utm_medium) <= 100),
  utm_campaign text check (utm_campaign is null or char_length(utm_campaign) <= 150),
  landing_page text check (landing_page is null or char_length(landing_page) <= 250),
  -- Privacy-safe hashed client identifier for rate limiting only
  client_hash text check (client_hash is null or char_length(client_hash) <= 128),
  follow_up_date date,
  assigned_note text check (assigned_note is null or char_length(assigned_note) <= 1000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Indexes for fast admin filtering, sorting, and rate-limit checks
create index if not exists enquiries_created_at_idx on public.enquiries (created_at desc);
create index if not exists enquiries_status_idx on public.enquiries (status, created_at desc);
create index if not exists enquiries_course_slug_idx on public.enquiries (course_slug, created_at desc);
create index if not exists enquiries_phone_created_idx on public.enquiries (phone, created_at desc);
create index if not exists enquiries_client_hash_created_idx on public.enquiries (client_hash, created_at desc)
  where client_hash is not null;

-- Timestamp trigger (SECURITY INVOKER, pinned search_path)
create or replace function public.set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists trg_enquiries_updated_at on public.enquiries;
create trigger trg_enquiries_updated_at
  before update on public.enquiries
  for each row execute function public.set_updated_at();

-- Audit / call-log notes linked to each lead
create table if not exists public.enquiry_notes (
  id uuid primary key default gen_random_uuid(),
  enquiry_id uuid not null references public.enquiries(id) on delete cascade,
  author_email text not null check (char_length(author_email) <= 180),
  note text not null check (char_length(note) between 1 and 1000),
  created_at timestamptz not null default now()
);

create index if not exists enquiry_notes_enquiry_id_idx
  on public.enquiry_notes (enquiry_id, created_at desc);

-- Explicit least-privilege grants
-- Public (anon) has zero direct access to student enquiries.
-- All public submissions go through Next.js /api/enquiries (server secret key + Zod + honeypot + rate limit).
revoke all on table public.enquiries from anon, public;
revoke all on table public.enquiry_notes from anon, public;
revoke all on sequence public.enquiry_ref_seq from anon, public;

grant select, update, delete on table public.enquiries to authenticated;
grant select, insert, delete on table public.enquiry_notes to authenticated;

-- Enable Row Level Security on every exposed table
alter table public.enquiries enable row level security;
alter table public.enquiry_notes enable row level security;

-- Helper note: Always use app_metadata (server-controlled), NEVER user_metadata (user-editable).
-- Wrapping (select auth.jwt()) caches the result per query statement.

drop policy if exists "Admins can view enquiries" on public.enquiries;
create policy "Admins can view enquiries"
  on public.enquiries
  for select
  to authenticated
  using (coalesce((select auth.jwt()) -> 'app_metadata' ->> 'role', '') = 'admin');

drop policy if exists "Admins can update enquiries" on public.enquiries;
create policy "Admins can update enquiries"
  on public.enquiries
  for update
  to authenticated
  using (coalesce((select auth.jwt()) -> 'app_metadata' ->> 'role', '') = 'admin')
  with check (coalesce((select auth.jwt()) -> 'app_metadata' ->> 'role', '') = 'admin');

drop policy if exists "Admins can delete enquiries" on public.enquiries;
create policy "Admins can delete enquiries"
  on public.enquiries
  for delete
  to authenticated
  using (coalesce((select auth.jwt()) -> 'app_metadata' ->> 'role', '') = 'admin');

drop policy if exists "Admins can view enquiry notes" on public.enquiry_notes;
create policy "Admins can view enquiry notes"
  on public.enquiry_notes
  for select
  to authenticated
  using (coalesce((select auth.jwt()) -> 'app_metadata' ->> 'role', '') = 'admin');

drop policy if exists "Admins can insert enquiry notes" on public.enquiry_notes;
create policy "Admins can insert enquiry notes"
  on public.enquiry_notes
  for insert
  to authenticated
  with check (coalesce((select auth.jwt()) -> 'app_metadata' ->> 'role', '') = 'admin');

drop policy if exists "Admins can delete enquiry notes" on public.enquiry_notes;
create policy "Admins can delete enquiry notes"
  on public.enquiry_notes
  for delete
  to authenticated
  using (coalesce((select auth.jwt()) -> 'app_metadata' ->> 'role', '') = 'admin');
