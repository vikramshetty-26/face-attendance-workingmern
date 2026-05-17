
create table public.face_users (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  descriptor jsonb not null,
  created_at timestamptz not null default now()
);

create table public.attendance (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.face_users(id) on delete cascade,
  name text not null,
  marked_at timestamptz not null default now(),
  marked_date date not null default (now() at time zone 'utc')::date,
  unique (user_id, marked_date)
);

alter table public.face_users enable row level security;
alter table public.attendance enable row level security;

create policy "public read face_users" on public.face_users for select using (true);
create policy "public insert face_users" on public.face_users for insert with check (true);

create policy "public read attendance" on public.attendance for select using (true);
create policy "public insert attendance" on public.attendance for insert with check (true);
