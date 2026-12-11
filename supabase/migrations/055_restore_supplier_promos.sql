-- 055_restore_supplier_promos.sql
-- Re-creates public.supplier_promos, the table behind the promo banner on
-- hotel-program and cruise-line pages (lib/supplier-promos.ts) and the
-- /admin promo editor.
--
-- Migration 013 is recorded as applied in production, but the table and its
-- trigger function are not there (checked 2026-12-11), so every hotel and
-- cruise page render logged "Could not find the table
-- 'public.supplier_promos'" and fell back to the generic banner, and the admin
-- promo editor could not save. Same story as inquiries (054).
--
-- Schema matches 013. 013's seed rows are deliberately NOT restored: their copy
-- names a single agency ("through Eden") and would show on every advisor's
-- site. With no rows, pages keep the per-advisor fallback banner until a promo
-- is added in admin.
--
-- RLS on with no policies: only the service role (server code) reads or
-- writes, so the table is not exposed through the anon key.

create table if not exists public.supplier_promos (
  id              uuid primary key default gen_random_uuid(),
  supplier_type   text not null check (supplier_type in ('hotel_program', 'cruise_line')),
  supplier_slug   text not null,
  headline        text not null,
  subheading      text,
  cta_label       text default 'Enquire Now',
  cta_url         text,
  image_url       text,
  is_active       boolean not null default true,
  starts_at       timestamptz,
  ends_at         timestamptz,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create index if not exists supplier_promos_slug_idx
  on public.supplier_promos (supplier_type, supplier_slug, is_active);

create or replace function public.update_supplier_promos_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists supplier_promos_updated_at on public.supplier_promos;
create trigger supplier_promos_updated_at
  before update on public.supplier_promos
  for each row execute function public.update_supplier_promos_updated_at();

alter table public.supplier_promos enable row level security;

-- Ask PostgREST to pick up the new table now rather than on its next reload.
notify pgrst, 'reload schema';
