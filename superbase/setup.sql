create table public.equipment (
  id bigint generated always as identity primary key,
  device_name text not null,
  serial_number text not null unique,
  assigned_to text,
  status text not null default 'wolny'
    check (status in ('w użyciu', 'wolny', 'w serwisie')),
  handover_date date,
  created_at timestamptz not null default now()
);

alter table public.equipment enable row level security;

create policy "logged in can read" on public.equipment
  for select to authenticated using (true);
create policy "logged in can insert" on public.equipment
  for insert to authenticated with check (true);
create policy "logged in can update" on public.equipment
  for update to authenticated using (true) with check (true);

insert into public.equipment
  (device_name, serial_number, assigned_to, status, handover_date) values
  ('MacBook Air 13 M2', 'C02XK1AAJGH5', 'Anna Nowak', 'w użyciu', '2026-03-10'),
  ('MacBook Pro 14 M3', 'C02YL2BBKHJ6', 'Piotr Kowalski', 'w użyciu', '2026-05-22'),
  ('iPhone 15', 'F4GXM3CCPLK7', null, 'wolny', null),
  ('iPhone 14', 'G6HYN4DDQML8', 'Marta Wiśniewska', 'w użyciu', '2026-01-15'),
  ('Drukarka HP LaserJet Pro', 'VNB3K5EEQNM9', null, 'w serwisie', null);