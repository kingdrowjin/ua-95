-- Run this if you already ran schema.sql before the logging system was added.
create table if not exists logs (
  id         bigint generated always as identity primary key,
  ts         timestamptz default now(),
  level      text,
  source     text,
  message    text,
  meta       jsonb,
  url        text,
  session_id text
);
create index if not exists logs_ts_idx on logs (ts desc);
alter table logs enable row level security;
create policy "anyone insert logs" on logs for insert with check (true);
create policy "admin read logs"   on logs for select using (auth.role() = 'authenticated');
create policy "admin delete logs" on logs for delete using (auth.role() = 'authenticated');
