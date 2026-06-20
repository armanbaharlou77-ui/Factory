-- Migration: add product image, discount and description support
-- Run this once if your database was created before this change.

alter table products
  add column if not exists image_url text,
  add column if not exists description text,
  add column if not exists discount_percent numeric(5, 2) not null default 0
    check (discount_percent >= 0 and discount_percent <= 100);

-- Storage bucket for product images.
-- Run in Supabase SQL editor (requires storage extension, enabled by default).
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

-- Allow the service role (used by our server-side API routes) to manage files.
drop policy if exists "service role manages product images" on storage.objects;
create policy "service role manages product images"
on storage.objects for all
using (bucket_id = 'product-images' and auth.role() = 'service_role')
with check (bucket_id = 'product-images' and auth.role() = 'service_role');

-- Allow public read access so images can be displayed in the admin UI.
drop policy if exists "public can read product images" on storage.objects;
create policy "public can read product images"
on storage.objects for select
using (bucket_id = 'product-images');
