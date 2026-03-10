-- Services
create table services (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  price integer not null,
  duration text not null,
  description text,
  active boolean default true
);

-- Bookings
create table bookings (
  id uuid primary key default gen_random_uuid(),
  service_id text,
  service_name text not null,
  customer_name text not null,
  customer_email text not null,
  customer_phone text not null,
  booking_date date not null,
  booking_time text not null,
  status text default 'pending',
  stripe_session_id text,
  stripe_payment_id text,
  amount_paid integer not null,
  notes text,
  created_at timestamptz default now()
);

-- Gallery
create table gallery_images (
  id uuid primary key default gen_random_uuid(),
  url text not null,
  alt text,
  category text,
  featured boolean default false,
  sort_order integer default 0,
  created_at timestamptz default now()
);

-- Contact
create table contact_submissions (
  id uuid primary key default gen_random_uuid(),
  first_name text not null,
  last_name text not null,
  email text not null,
  phone text,
  service text,
  message text not null,
  read boolean default false,
  created_at timestamptz default now()
);
