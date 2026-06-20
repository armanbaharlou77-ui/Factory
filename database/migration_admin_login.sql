-- Migration: admin login (OTP-style, simulated)
-- Run this once if your database was created before this change.

create table if not exists admin_users (
  id uuid primary key default gen_random_uuid(),
  phone text not null unique,
  name text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists admin_login_attempts (
  id uuid primary key default gen_random_uuid(),
  phone text not null,
  step text not null check (step in ('otp_requested', 'otp_verified', 'otp_failed')),
  created_at timestamptz not null default now()
);

insert into admin_users (phone, name)
values
  ('09133623557', 'مدیر سامانه'),
  ('09134360889', 'مدیر سامانه')
on conflict (phone) do nothing;

create index if not exists idx_admin_login_attempts_phone on admin_login_attempts(phone);

alter table admin_users enable row level security;
alter table admin_login_attempts enable row level security;

drop policy if exists "server can manage admin users" on admin_users;
create policy "server can manage admin users" on admin_users
  for all using (auth.role() = 'service_role') with check (auth.role() = 'service_role');

drop policy if exists "server can manage admin login attempts" on admin_login_attempts;
create policy "server can manage admin login attempts" on admin_login_attempts
  for all using (auth.role() = 'service_role') with check (auth.role() = 'service_role');
