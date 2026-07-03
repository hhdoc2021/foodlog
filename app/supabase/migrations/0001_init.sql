-- Food Log MVP initial schema
-- MVP는 인증 없이 단일 사용자로 동작하므로 user_id는 nullable로 두고
-- 추후 Supabase Auth 도입 시 auth.users(id)를 참조하는 FK로 확장한다.

create table if not exists food_records (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  date date not null,
  time time not null,
  meal_type text,
  food_name text not null,
  memo text,
  image_url text,
  created_at timestamptz not null default now()
);

create table if not exists drink_records (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  date date not null,
  time time not null,
  drink_name text not null,
  category text,
  quantity text,
  created_at timestamptz not null default now()
);

create table if not exists water_records (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  date date not null,
  time time not null,
  ml integer not null,
  created_at timestamptz not null default now()
);

create index if not exists food_records_date_idx on food_records (date);
create index if not exists drink_records_date_idx on drink_records (date);
create index if not exists water_records_date_idx on water_records (date);
