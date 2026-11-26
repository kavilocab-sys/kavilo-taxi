
-- KAVILO TAXI starter schema for Supabase (PostgreSQL)
-- Apply only after creating a Supabase project and configuring Auth/RLS.
create table if not exists public.rate_zones (
  id bigserial primary key,
  area_name text unique not null,
  city_airport_shared integer not null,
  city_airport_sedan integer not null,
  city_airport_suv integer not null,
  airport_city_shared integer not null,
  airport_city_sedan integer not null,
  airport_city_suv integer not null,
  active boolean not null default true
);
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid,
  driver_id uuid,
  trip_direction text not null check (trip_direction in ('city-airport','airport-city')),
  service_type text not null check (service_type in ('shared','private')),
  vehicle_type text check (vehicle_type in ('sedan','suv')),
  pickup_address text not null,
  drop_address text not null,
  rate_zone_id bigint references public.rate_zones(id),
  zone_type text not null default 'listed' check (zone_type in ('listed','unlisted')),
  nearest_zone_distance_km numeric(6,2),
  fare_inr integer,
  status text not null default 'confirmed',
  admin_fare_approval_required boolean not null default false,
  passengers integer not null,
  luggage_details text,
  travel_at timestamptz not null,
  flight_number text,
  driver_accepted_at timestamptz,
  commission_rate numeric(5,2) not null default 10.00,
  commission_amount_inr integer,
  created_at timestamptz not null default now()
);
create table if not exists public.driver_location_updates (
  id bigserial primary key,
  booking_id uuid not null references public.bookings(id) on delete cascade,
  driver_id uuid not null,
  latitude double precision not null,
  longitude double precision not null,
  recorded_at timestamptz not null default now()
);
create table if not exists public.driver_commission_ledger (
  id bigserial primary key,
  booking_id uuid not null references public.bookings(id),
  driver_id uuid not null,
  commission_amount_inr integer not null,
  status text not null default 'due' check (status in ('due','paid')),
  settled_at timestamptz
);
-- IMPORTANT: Add RLS policies before production. Never expose service-role keys in browser code.
