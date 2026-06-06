-- Job applications (separate from contact messages).
create table if not exists applications (
  id         bigint generated always as identity primary key,
  created_at timestamptz default now(),
  name       text,
  email      text,
  phone      text,
  position   text,
  portfolio  text,
  resume     text,
  cover      text,
  status     text default 'new',
  read       boolean not null default false
);
alter table applications enable row level security;
create policy "anyone insert applications" on applications for insert with check (true);
create policy "admin all applications"      on applications for all
  using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
