-- Migration: storefront (shop) support
-- Adds a lightweight customer identity (name + phone, no password),
-- a persistent cart, and links sales_orders to a customer.
-- Run this once in the Supabase SQL editor.

create table if not exists customers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists carts (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references customers(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (customer_id)
);

create table if not exists cart_items (
  cart_id uuid not null references carts(id) on delete cascade,
  product_id uuid not null references products(id) on delete cascade,
  quantity integer not null check (quantity > 0),
  created_at timestamptz not null default now(),
  primary key (cart_id, product_id)
);

alter table sales_orders
  add column if not exists customer_id uuid references customers(id) on delete set null;

create index if not exists idx_cart_items_cart on cart_items(cart_id);
create index if not exists idx_carts_customer on carts(customer_id);
create index if not exists idx_sales_orders_customer on sales_orders(customer_id);

alter table customers enable row level security;
alter table carts enable row level security;
alter table cart_items enable row level security;

drop policy if exists "service role manages customers" on customers;
create policy "service role manages customers" on customers
  for all using (auth.role() = 'service_role') with check (auth.role() = 'service_role');

drop policy if exists "service role manages carts" on carts;
create policy "service role manages carts" on carts
  for all using (auth.role() = 'service_role') with check (auth.role() = 'service_role');

drop policy if exists "service role manages cart items" on cart_items;
create policy "service role manages cart items" on cart_items
  for all using (auth.role() = 'service_role') with check (auth.role() = 'service_role');
