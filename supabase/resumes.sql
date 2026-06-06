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
