-- SPKA DIGITAL DPD 9 JEMBER
-- Jalankan di Supabase SQL Editor setelah membuat project.
create extension if not exists pgcrypto;

create table if not exists public.members (
 id uuid primary key default gen_random_uuid(),
 member_number text not null unique,
 full_name text not null,
 nip text,
 phone text,
 email text,
 work_unit text,
 position text,
 region text,
 address text,
 join_date date,
 status text not null default 'aktif' check (status in ('aktif','nonaktif','pensiun')),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create index if not exists members_name_idx on public.members using gin (to_tsvector('simple', full_name));
create index if not exists members_region_idx on public.members(region);

create table if not exists public.transfers (
 id uuid primary key default gen_random_uuid(),
 member_id uuid not null references public.members(id) on delete restrict,
 from_region text not null,
 to_region text not null,
 request_date date not null default current_date,
 notes text,
 status text not null default 'diajukan' check (status in ('diajukan','disetujui','ditolak','selesai')),
 processed_by uuid references auth.users(id),
 processed_at timestamptz,
 created_at timestamptz not null default now()
);
create index if not exists transfers_member_idx on public.transfers(member_id);

-- Semua tabel hanya dapat diakses oleh pengguna yang login.
-- Tambahkan akun pengurus melalui Supabase Authentication > Users.
alter table public.members enable row level security;
alter table public.transfers enable row level security;
drop policy if exists "authenticated members access" on public.members;
create policy "authenticated members access" on public.members for all to authenticated using (true) with check (true);
drop policy if exists "authenticated transfers access" on public.transfers;
create policy "authenticated transfers access" on public.transfers for all to authenticated using (true) with check (true);

-- Storage bucket privat untuk scan dokumen anggota (buat bucket bernama member-documents di Storage).
-- Aktifkan policy bucket privat: authenticated users only; jangan jadikan public.
