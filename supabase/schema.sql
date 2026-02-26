create table if not exists public.users (
  id uuid primary key,
  name text not null,
  email text unique not null,
  role text not null check (role in ('customer','vendor','admin')),
  address text,
  phone text
);

create table if not exists public.vendors (
  id uuid primary key,
  name text not null,
  type text not null check (type in ('restaurant','kirana','grocery')),
  rating numeric default 0,
  approved boolean default false,
  owner_id uuid references public.users(id)
);

create table if not exists public.products (
  id uuid primary key,
  vendor_id uuid references public.vendors(id) on delete cascade,
  name text not null,
  price numeric not null,
  image text,
  category text,
  stock integer default 0,
  type text not null check (type in ('food','grocery'))
);

create table if not exists public.orders (
  id uuid primary key,
  user_id uuid references public.users(id),
  status text not null,
  total numeric not null,
  address text not null,
  created_at timestamptz default now()
);

create table if not exists public.order_items (
  id uuid primary key,
  order_id uuid references public.orders(id) on delete cascade,
  product_id uuid references public.products(id),
  qty integer not null,
  price numeric not null,
  vendor_id uuid references public.vendors(id)
);

create table if not exists public.categories (
  id uuid primary key,
  name text not null,
  icon text
);
