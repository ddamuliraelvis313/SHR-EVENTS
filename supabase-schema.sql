-- SHR EVENTS starter database schema for Supabase
-- Run in Supabase SQL Editor. Configure Auth users separately.
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  phone text not null,
  email text,
  event_type text not null,
  event_date date not null,
  event_location text not null,
  guest_count integer,
  package_name text,
  message text,
  status text not null default 'new' check (status in ('new','contacted','quoted','confirmed','completed','cancelled')),
  created_at timestamptz not null default now()
);

alter table public.bookings enable row level security;

-- Public visitors may submit enquiries. They cannot read, edit or delete bookings.
create policy "Anyone can submit a booking enquiry"
on public.bookings for insert
to anon, authenticated
with check (
  customer_name is not null and length(trim(customer_name)) > 1
  and phone is not null and length(trim(phone)) > 5
);

-- Admin-only read/update policies must be added after defining an admin role
-- or an allow-listed admin user ID. Do not create a public SELECT policy.
-- Keep the service_role key on a trusted server only; never in config.js.
