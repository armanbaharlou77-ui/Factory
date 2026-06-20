create extension if not exists "pgcrypto";

create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  description text,
  created_at timestamptz not null default now()
);

create table if not exists attribute_definitions (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references categories(id) on delete cascade,
  name text not null,
  data_type text not null check (data_type in ('text', 'number', 'date', 'boolean')),
  is_required boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  unique (category_id, name)
);

create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references categories(id) on delete restrict,
  name text not null,
  code text not null unique,
  description text,
  base_price numeric(12, 2) not null default 0,
  stock integer not null default 0 check (stock >= 0),
  image_url text,
  discount_percent numeric(5, 2) not null default 0 check (discount_percent >= 0 and discount_percent <= 100),
  created_at timestamptz not null default now()
);

create table if not exists product_attribute_values (
  product_id uuid not null references products(id) on delete cascade,
  attribute_id uuid not null references attribute_definitions(id) on delete cascade,
  value text not null,
  primary key (product_id, attribute_id)
);

create table if not exists production_batches (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products(id) on delete restrict,
  quantity integer not null check (quantity > 0),
  status text not null default 'completed' check (status in ('planned', 'in_progress', 'completed', 'rejected')),
  produced_at timestamptz not null default now(),
  note text,
  created_at timestamptz not null default now()
);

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

create table if not exists sales_orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text,
  customer_id uuid references customers(id) on delete set null,
  total_amount numeric(12, 2) not null default 0,
  sold_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create table if not exists sales_order_items (
  id uuid primary key default gen_random_uuid(),
  sales_order_id uuid not null references sales_orders(id) on delete cascade,
  product_id uuid not null references products(id) on delete restrict,
  quantity integer not null check (quantity > 0),
  unit_price numeric(12, 2) not null check (unit_price >= 0)
);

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

create index if not exists idx_attributes_category on attribute_definitions(category_id);
create index if not exists idx_products_category on products(category_id);
create index if not exists idx_production_product on production_batches(product_id);
create index if not exists idx_sales_items_order on sales_order_items(sales_order_id);
create index if not exists idx_sales_items_product on sales_order_items(product_id);
create index if not exists idx_cart_items_cart on cart_items(cart_id);
create index if not exists idx_carts_customer on carts(customer_id);
create index if not exists idx_sales_orders_customer on sales_orders(customer_id);
create index if not exists idx_admin_login_attempts_phone on admin_login_attempts(phone);

alter table categories enable row level security;
alter table attribute_definitions enable row level security;
alter table products enable row level security;
alter table product_attribute_values enable row level security;
alter table production_batches enable row level security;
alter table sales_orders enable row level security;
alter table sales_order_items enable row level security;
alter table customers enable row level security;
alter table carts enable row level security;
alter table cart_items enable row level security;
alter table admin_users enable row level security;
alter table admin_login_attempts enable row level security;

create policy "server can manage categories" on categories
  for all using (auth.role() = 'service_role') with check (auth.role() = 'service_role');

create policy "server can manage attributes" on attribute_definitions
  for all using (auth.role() = 'service_role') with check (auth.role() = 'service_role');

create policy "server can manage products" on products
  for all using (auth.role() = 'service_role') with check (auth.role() = 'service_role');

create policy "server can manage attribute values" on product_attribute_values
  for all using (auth.role() = 'service_role') with check (auth.role() = 'service_role');

create policy "server can manage production" on production_batches
  for all using (auth.role() = 'service_role') with check (auth.role() = 'service_role');

create policy "server can manage sales orders" on sales_orders
  for all using (auth.role() = 'service_role') with check (auth.role() = 'service_role');

create policy "server can manage sales items" on sales_order_items
  for all using (auth.role() = 'service_role') with check (auth.role() = 'service_role');

create policy "server can manage customers" on customers
  for all using (auth.role() = 'service_role') with check (auth.role() = 'service_role');

create policy "server can manage carts" on carts
  for all using (auth.role() = 'service_role') with check (auth.role() = 'service_role');

create policy "server can manage cart items" on cart_items
  for all using (auth.role() = 'service_role') with check (auth.role() = 'service_role');

create policy "server can manage admin users" on admin_users
  for all using (auth.role() = 'service_role') with check (auth.role() = 'service_role');

create policy "server can manage admin login attempts" on admin_login_attempts
  for all using (auth.role() = 'service_role') with check (auth.role() = 'service_role');
