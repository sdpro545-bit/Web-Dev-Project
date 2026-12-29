-- BR Code Platform v2 — Normalized PostgreSQL Migration & RLS Policies
-- Run inside Supabase SQL Editor (Project -> SQL Editor -> New Query)

create extension if not exists "pgcrypto";

-- 1. Explicit admin role table
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  role text not null default 'reviewer' check (role in ('reviewer', 'super_admin')),
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

create policy "Admins can inspect own admin record"
  on public.admin_users for select
  using (auth.uid() = user_id);

-- 2. Profiles table (normalized; sensitive data strictly excluded from public view)
create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references auth.users(id) on delete set null,
  raw_id text not null unique check (raw_id ~ '^[0-9A-HJKMNP-TV-Z]{6}$'),
  br_id text not null unique check (br_id = 'BR-' || raw_id),
  name text not null,
  profession text not null,
  bio text not null default '',
  avatar_url text not null,
  watermarked_image_url text not null,
  cac_number text,
  frc_number text,
  -- Sensitive / private columns (never returned in public APIs or public_profiles view)
  nin_encrypted text,
  resume_vault_path text,
  original_vault_path text,
  -- Verification state (only admins can mutate)
  verification_status text not null default 'pending_review'
    check (verification_status in ('pending_review', 'verified', 'rejected')),
  is_verified boolean not null default false,
  verified_at timestamptz,
  reviewed_by uuid references auth.users(id),
  rejection_reason text,
  is_sample boolean not null default false,
  is_active boolean not null default true,
  businesses jsonb not null default '[]'::jsonb,
  experience jsonb not null default '[]'::jsonb,
  education jsonb not null default '[]'::jsonb,
  links jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_profiles_br_id on public.profiles (br_id);
create index if not exists idx_profiles_status on public.profiles (verification_status, is_active);
alter table public.profiles enable row level security;

create or replace view public.public_profiles as
select
  id, raw_id, br_id, name, profession, bio,
  avatar_url, watermarked_image_url,
  cac_number, frc_number,
  verification_status, is_verified, verified_at,
  is_sample, is_active,
  businesses, experience, education, links,
  created_at, updated_at
from public.profiles
where is_active = true;

create policy "Public can view active profiles"
  on public.profiles for select
  using (
    is_active = true
    or auth.uid() = owner_id
    or exists (select 1 from public.admin_users a where a.user_id = auth.uid())
  );

create policy "Authenticated users create own pending profile"
  on public.profiles for insert
  with check (
    auth.uid() = owner_id
    and is_verified = false
    and verification_status = 'pending_review'
    and is_sample = false
  );

create policy "Owners update own non-privileged profile fields"
  on public.profiles for update
  using (auth.uid() = owner_id)
  with check (
    auth.uid() = owner_id
    and is_verified = (select p.is_verified from public.profiles p where p.id = profiles.id)
    and verification_status = (select p.verification_status from public.profiles p where p.id = profiles.id)
    and verified_at is not distinct from (select p.verified_at from public.profiles p where p.id = profiles.id)
  );

create policy "Admins manage verification status"
  on public.profiles for update
  using (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

-- 3. Verification documents (private-vault bucket paths only)
create table if not exists public.verification_documents (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  doc_type text not null,
  original_filename text not null,
  vault_path text not null, -- strictly inside private-vault bucket
  mime_type text not null,
  size_bytes integer not null,
  review_status text not null default 'pending'
    check (review_status in ('pending', 'approved', 'rejected')),
  review_note text,
  reviewed_by uuid references auth.users(id),
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.verification_documents enable row level security;

create policy "Owners and admins view verification documents"
  on public.verification_documents for select
  using (
    exists (select 1 from public.profiles p where p.id = profile_id and p.owner_id = auth.uid())
    or exists (select 1 from public.admin_users a where a.user_id = auth.uid())
  );

create policy "Admins review verification documents"
  on public.verification_documents for update
  using (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

-- 4. Subscriptions & Paystack idempotent webhook tracking
create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  owner_id uuid references auth.users(id) on delete set null,
  paystack_reference text not null unique,
  paystack_event_id text unique,
  amount_kobo integer not null check (amount_kobo = 200000),
  currency text not null default 'NGN' check (currency = 'NGN'),
  status text not null default 'initialized'
    check (status in ('initialized', 'active', 'past_due', 'cancelled', 'failed')),
  period_start timestamptz,
  period_end timestamptz,
  paid_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.subscriptions enable row level security;

create policy "Owners and admins view own subscriptions"
  on public.subscriptions for select
  using (
    auth.uid() = owner_id
    or exists (select 1 from public.admin_users a where a.user_id = auth.uid())
  );

-- 5. Watermark hashes (exact SHA-256 + full & multi-crop perceptual hashes)
create table if not exists public.watermark_hashes (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  raw_id text not null,
  br_id text not null,
  sha256 text not null,
  dhash_full text not null,
  dhash_center_85 text,
  dhash_center_75 text,
  psnr_db numeric(5,2),
  created_at timestamptz not null default now()
);

create index if not exists idx_wm_sha256 on public.watermark_hashes (sha256);
create index if not exists idx_wm_dhash on public.watermark_hashes (dhash_full);
create index if not exists idx_wm_raw_id on public.watermark_hashes (raw_id);
alter table public.watermark_hashes enable row level security;

create policy "Public read for scan matching"
  on public.watermark_hashes for select
  using (exists (select 1 from public.profiles p where p.id = profile_id and p.is_active = true));

-- 6. Immutable admin audit logs
create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references auth.users(id),
  actor_email text,
  target_profile_id uuid references public.profiles(id) on delete set null,
  target_br_id text,
  action text not null,
  reason text not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.audit_logs enable row level security;

create policy "Admins read audit logs"
  on public.audit_logs for select
  using (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

create policy "Admins append audit logs"
  on public.audit_logs for insert
  with check (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

-- 7. Rate limit buckets (Postgres-backed serverless sliding window)
create table if not exists public.rate_limits (
  key text primary key,
  count integer not null default 1,
  window_start timestamptz not null default now()
);

alter table public.rate_limits enable row level security;

-- 8. Storage buckets (public-watermarked = display only; private-vault = originals/docs/resumes)
insert into storage.buckets (id, name, public)
values ('public-watermarked', 'public-watermarked', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('private-vault', 'private-vault', false)
on conflict (id) do nothing;

-- 9. Seed 4 official sample profiles (explicitly marked is_sample = true)
insert into public.profiles (
  raw_id, br_id, name, profession, bio,
  avatar_url, watermarked_image_url,
  cac_number, frc_number,
  verification_status, is_verified, verified_at, is_sample, is_active,
  businesses, experience, education, links
) values
(
  'A91X72', 'BR-A91X72', 'Ada Okafor', 'Interior Architect & Studio Director',
  'Designing purposeful commercial spaces, residential interiors, and sustainable architectural installations across West Africa and Europe.',
  '/samples/sample_portrait.png', '/samples/sample_portrait.png',
  'RC-1849204', 'FRC/2022/PRO/004928',
  'verified', true, '2026-01-15T10:00:00.000Z', true, true,
  '[{"name":"Okafor Studio Living & Design Center","photos":["/samples/sample_portrait.png","/samples/sample_tech.png","/samples/sample_audit.png"]}]'::jsonb,
  '[{"title":"Principal Architect","organization":"Okafor Architectural Studio","years":"2020 – Present"},{"title":"Senior Design Associate","organization":"Vanguard Design Group","years":"2016 – 2020"}]'::jsonb,
  '[{"qualification":"B.Sc Architecture & Environmental Design","institution":"University of Lagos","year":"2015"}]'::jsonb,
  '[{"label":"Portfolio Website","url":"https://okaforstudio.design"},{"label":"LinkedIn Profile","url":"https://linkedin.com/in/ada-okafor"}]'::jsonb
),
(
  'T48N21', 'BR-T48N21', 'Chukwuma Davis', 'Principal Cloud Systems Architect',
  'Enterprise distributed infrastructure lead specializing in high-throughput financial telecommunications and container orchestration.',
  '/samples/sample_tech.png', '/samples/sample_tech.png',
  'RC-9940214', null,
  'verified', true, '2026-02-10T14:30:00.000Z', true, true,
  '[{"name":"Aegis Cloud Systems Ltd","photos":["/samples/sample_tech.png"]}]'::jsonb,
  '[{"title":"Principal Cloud Architect","organization":"Aegis Systems","years":"2021 – Present"},{"title":"Staff DevOps Engineer","organization":"Fintech Rail Global","years":"2017 – 2021"}]'::jsonb,
  '[{"qualification":"M.Sc Computer Science","institution":"Covenant University","year":"2016"}]'::jsonb,
  '[{"label":"GitHub","url":"https://github.com/davis-cloud"},{"label":"LinkedIn","url":"https://linkedin.com/in/chukwuma-davis"}]'::jsonb
),
(
  'F93K44', 'BR-F93K44', 'Zainab Al-Hassan', 'Chartered Financial Auditor & Tax Consultant',
  'Providing statutory audit services, forensic accounting, and compliance reviews for multinational corporations and financial institutions.',
  '/samples/sample_audit.png', '/samples/sample_audit.png',
  'RC-3810482', 'FRC/2019/ICAN/009182',
  'verified', true, '2026-03-01T09:15:00.000Z', true, true,
  '[{"name":"Al-Hassan & Partners Consulting","photos":["/samples/sample_audit.png"]}]'::jsonb,
  '[{"title":"Managing Partner","organization":"Al-Hassan & Partners","years":"2019 – Present"}]'::jsonb,
  '[{"qualification":"B.Sc Accounting (FCA, ACTI)","institution":"Ahmadu Bello University","year":"2014"}]'::jsonb,
  '[{"label":"LinkedIn","url":"https://linkedin.com/in/zainab-alhassan"}]'::jsonb
),
(
  'M74V19', 'BR-M74V19', 'Alex Moradi', 'Product Designer & Spatial Interface Specialist',
  'Crafting intuitive digital experiences, design systems, and spatial computing interfaces for global tech platforms.',
  '/samples/sample_portrait.png', '/samples/sample_portrait.png',
  null, null,
  'verified', true, '2026-04-12T11:00:00.000Z', true, true,
  '[{"name":"Moradi Spatial Studio","photos":["/samples/sample_portrait.png"]}]'::jsonb,
  '[{"title":"Lead Product Designer","organization":"Spatial Studio","years":"2022 – Present"}]'::jsonb,
  '[{"qualification":"B.A. Interaction Design","institution":"University of Arts London","year":"2018"}]'::jsonb,
  '[{"label":"Portfolio","url":"https://moradi.design"},{"label":"LinkedIn","url":"https://linkedin.com/in/mhmoradii"}]'::jsonb
)
on conflict (raw_id) do nothing;
