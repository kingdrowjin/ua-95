-- ============================================================================
--  UA-95 — Supabase schema, security policies & seed data
--  Paste this whole file into:  Supabase → SQL Editor → New query → Run
-- ============================================================================

-- ---------- Tables ----------------------------------------------------------
create table if not exists services (
  id        bigint generated always as identity primary key,
  grp       text not null default 'home',      -- 'home' | 'enterprise' | 'data'
  sort      int  not null default 0,
  title     text not null,
  "text"    text,
  icon      text,
  brand     boolean not null default false,    -- true => Font Awesome brand icon
  img       text,
  created_at timestamptz default now()
);

create table if not exists team (
  id    bigint generated always as identity primary key,
  sort  int  not null default 0,
  name  text not null,
  role  text,
  img   text
);

create table if not exists testimonials (
  id     bigint generated always as identity primary key,
  sort   int  not null default 0,
  quote  text not null,
  name   text not null,
  role   text,
  img    text
);

create table if not exists stats (
  id     bigint generated always as identity primary key,
  sort   int  not null default 0,
  value  numeric not null,
  suffix text default '',
  label  text not null
);

create table if not exists jobs (
  id     bigint generated always as identity primary key,
  sort   int  not null default 0,
  title  text not null,
  body   text,
  active boolean not null default true
);

create table if not exists posts (
  id         bigint generated always as identity primary key,
  slug       text unique not null,
  title      text not null,
  excerpt    text,
  body       text,
  cover      text,
  author     text default 'UA-95',
  published  boolean not null default false,
  created_at timestamptz default now()
);

create table if not exists messages (
  id         bigint generated always as identity primary key,
  name       text,
  email      text,
  subject    text,
  message    text,
  read       boolean not null default false,
  created_at timestamptz default now()
);

-- ---------- Row Level Security ----------------------------------------------
alter table services     enable row level security;
alter table team         enable row level security;
alter table testimonials enable row level security;
alter table stats        enable row level security;
alter table jobs         enable row level security;
alter table posts        enable row level security;
alter table messages     enable row level security;

-- Public (anonymous) READ access to published/visible content
create policy "public read services"     on services     for select using (true);
create policy "public read team"          on team         for select using (true);
create policy "public read testimonials"  on testimonials for select using (true);
create policy "public read stats"         on stats        for select using (true);
create policy "public read active jobs"   on jobs         for select using (active = true);
create policy "public read published posts" on posts      for select using (published = true);

-- Anyone may SUBMIT a contact message, but nobody anonymous can read them
create policy "public insert messages"    on messages     for insert with check (true);

-- Logged-in admin can do EVERYTHING on every table
create policy "admin all services"     on services     for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "admin all team"          on team         for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "admin all testimonials"  on testimonials for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "admin all stats"         on stats        for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "admin all jobs"          on jobs         for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "admin all posts"         on posts        for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "admin all messages"      on messages     for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

-- ---------- Seed data (mirrors the site's default content) ------------------
insert into stats (sort,value,suffix,label) values
 (0,50,'+','Projects Delivered'),
 (1,20,'+','Happy Clients'),
 (2,15,'+','Tech Experts'),
 (3,99.9,'%','Uptime Delivered');

insert into team (sort,name,role,img) values
 (0,'Dhruv Kataria','Founder & CEO','https://randomuser.me/api/portraits/men/45.jpg'),
 (1,'Aarav Mehta','Head of Engineering','https://randomuser.me/api/portraits/men/22.jpg'),
 (2,'Priya Sharma','Head of Analytics','https://randomuser.me/api/portraits/women/65.jpg'),
 (3,'Rohan Patel','Head of Delivery','https://randomuser.me/api/portraits/men/52.jpg');

insert into testimonials (sort,quote,name,role,img) values
 (0,'UA-95 rebuilt our legacy platform without a single day of downtime. Their architecture decisions saved us months.','Daniel Roberts','CTO, NorthBank','https://randomuser.me/api/portraits/men/32.jpg'),
 (1,'The analytics dashboards they delivered changed how our leadership makes decisions. Genuinely impact-ready.','Sarah Lim','Head of Data, RetailHub','https://randomuser.me/api/portraits/women/44.jpg'),
 (2,'Reliable is in the name and the work. Responsive team, clean code, and they actually own the outcome.','Marcus Hill','VP Engineering, LogiX','https://randomuser.me/api/portraits/men/76.jpg');

insert into jobs (sort,title,body,active) values
 (0,'Full-Stack Developer','Build web applications end-to-end with modern JavaScript frameworks, REST/GraphQL APIs and SQL databases. 2+ years experience preferred.',true),
 (1,'Data / Analytics Engineer','Design ETL pipelines and analytics on Pentaho, Elastic and SQL platforms. Strong data modeling and problem-solving skills.',true),
 (2,'DevOps Engineer','Own CI/CD, cloud infrastructure and observability for enterprise systems. Experience with Docker, Linux and cloud platforms.',true),
 (3,'Internship Program','A hands-on program for students and recent graduates. Work alongside our engineers on real projects, with mentorship and a clear learning path.',true);

insert into services (grp,sort,title,"text",icon,brand,img) values
 ('home',0,'Custom App Development','Tailored enterprise applications designed around your processes and built to last.','fa-code',false,'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=700&q=80'),
 ('home',1,'Big Data Analytics','Integration, governance, visualization and predictive & perceptive modeling.','fa-database',false,'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=700&q=80'),
 ('home',2,'System Integration','Connect platforms, data and services into one coherent, reliable ecosystem.','fa-diagram-project',false,'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=700&q=80'),
 ('home',3,'App Modernization','Migrate legacy systems to modern, scalable, cloud-ready architectures.','fa-rotate',false,'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=80'),
 ('home',4,'Enterprise Mobility','Secure, always-available mobile experiences for your workforce and customers.','fa-mobile-screen',false,'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=700&q=80'),
 ('home',5,'Application Management','Proactive support, maintenance and continuous optimization with real SLAs.','fa-gears',false,'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=700&q=80'),
 ('enterprise',0,'Custom App Development','Bespoke enterprise apps designed around your workflows, built on stable, future-proof architectures.','fa-code',false,'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=700&q=80'),
 ('enterprise',1,'Application Management','Proactive monitoring, support, maintenance and continuous improvement of your applications.','fa-gears',false,'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=700&q=80'),
 ('enterprise',2,'App Modernization','Re-platform and refactor legacy systems into scalable, cloud-ready solutions.','fa-rotate',false,'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=80'),
 ('enterprise',3,'System Integration','Connect disparate systems, APIs and data into one reliable, coherent ecosystem.','fa-diagram-project',false,'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=700&q=80'),
 ('enterprise',4,'Open-Source Platforms','Architect, deploy and support enterprise-grade open-source platforms with confidence.','fa-osi',true,'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=700&q=80'),
 ('enterprise',5,'Enterprise Mobility','Secure, always-available mobile experiences for your workforce and customers.','fa-mobile-screen',false,'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=700&q=80'),
 ('data',0,'Big Data Integration','Ingest, transform and unify data from every source into a single source of truth.','fa-database',false,null),
 ('data',1,'Information Strategy','Define the roadmap that turns your data into a strategic, governed asset.','fa-sitemap',false,null),
 ('data',2,'Data Governance','Policies, quality and security controls so your data stays trustworthy and compliant.','fa-shield-halved',false,null),
 ('data',3,'Data Visualization','Dashboards and reporting that make complex data instantly understandable.','fa-chart-pie',false,null),
 ('data',4,'Predictive & Perceptive Modeling','Machine-learning models that forecast outcomes and surface what matters next.','fa-brain',false,null),
 ('data',5,'AI Solutions','Integrate modern AI into your products and operations, responsibly and reliably.','fa-robot',false,null);

insert into posts (slug,title,excerpt,body,cover,author,published) values
 ('building-always-on-systems','Building always-ON systems that never sleep',
  'How we design rugged architectures for 24/7 availability at enterprise scale.',
  'Reliability is not an afterthought — it is an architectural decision made on day one. In this post we walk through the patterns UA-95 uses to keep mission-critical systems available around the clock: redundancy, graceful degradation, observability, and disciplined release engineering.\n\nFrom load balancing and health checks to zero-downtime migrations, every layer is designed to fail safely. The result is software your business can depend on, anywhere, anytime.',
  'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80','UA-95',true),
 ('analytics-that-drive-decisions','Analytics that actually drive decisions',
  'Turning raw data into impact-ready insight with the modern analytics lifecycle.',
  'Most dashboards are noise. The ones that matter answer a specific question a leader is about to act on. We cover how UA-95 builds the full analytics lifecycle — integration, governance, visualization and predictive modeling — so the numbers on screen change what happens next.',
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80','UA-95',true);

-- ---------- Logs / activity tracking ----------------------------------------
create table if not exists logs (
  id         bigint generated always as identity primary key,
  ts         timestamptz default now(),
  level      text,            -- debug | info | warn | error
  source     text,            -- app | db | auth | router | event | window | promise | session
  message    text,
  meta       jsonb,
  url        text,
  session_id text
);
create index if not exists logs_ts_idx on logs (ts desc);

alter table logs enable row level security;
-- Anyone (incl. anonymous visitors) may WRITE a log entry…
create policy "anyone insert logs" on logs for insert with check (true);
-- …but only the logged-in admin can READ or DELETE them.
create policy "admin read logs"   on logs for select using (auth.role() = 'authenticated');
create policy "admin delete logs" on logs for delete using (auth.role() = 'authenticated');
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
-- ============================================================================
--  Resume uploads + auto-delete after 24h
-- ============================================================================

-- Private bucket: 5 MB max, PDF / DOC / DOCX only
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('resumes', 'resumes', false, 5242880,
  array['application/pdf','application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document'])
on conflict (id) do update
  set file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types,
      public = false;

-- Store the uploaded file's storage path on the application
alter table applications add column if not exists resume_path text;

-- Storage Row-Level-Security ------------------------------------------------
drop policy if exists "anon upload resumes"     on storage.objects;
drop policy if exists "auth read resumes"        on storage.objects;
drop policy if exists "auth delete resumes"      on storage.objects;
drop policy if exists "anon delete old resumes"  on storage.objects;

-- Applicants (anon) may upload into the resumes bucket
create policy "anon upload resumes" on storage.objects
  for insert to anon with check (bucket_id = 'resumes');
-- Admin (logged in) may read (=> create signed URLs) and delete anytime
create policy "auth read resumes" on storage.objects
  for select to authenticated using (bucket_id = 'resumes');
create policy "auth delete resumes" on storage.objects
  for delete to authenticated using (bucket_id = 'resumes');
-- The cleanup job (anon key) may delete ONLY files older than 24h — safe
create policy "anon delete old resumes" on storage.objects
  for delete to anon using (bucket_id = 'resumes' and created_at < now() - interval '24 hours');

-- Scheduling + HTTP extensions ----------------------------------------------
create extension if not exists pg_cron;
create extension if not exists pg_net;

-- Hard-delete (via Storage API) every resume older than 24h, then clear refs
create or replace function public.delete_old_resumes() returns void
language plpgsql security definer set search_path = public, extensions, net as $$
declare
  r record;
  proj text := 'https://ldyxqswxqjnfhktymdob.supabase.co';
  k    text := 'sb_publishable_14CBx-aSHi_WGHSK40UU7g_Q7dm4k7z';
begin
  for r in
    select name from storage.objects
    where bucket_id = 'resumes' and created_at < now() - interval '24 hours'
  loop
    perform net.http_delete(
      url     := proj || '/storage/v1/object/resumes/' || r.name,
      headers := jsonb_build_object('apikey', k, 'Authorization', 'Bearer ' || k)
    );
  end loop;

  update applications set resume_path = null
   where resume_path is not null and created_at < now() - interval '24 hours';
end $$;

-- Run it every 30 minutes
select cron.unschedule('delete-old-resumes')
  where exists (select 1 from cron.job where jobname = 'delete-old-resumes');
select cron.schedule('delete-old-resumes', '*/30 * * * *', $$select public.delete_old_resumes();$$);
