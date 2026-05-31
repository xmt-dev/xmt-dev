-- Run after creating bucket "mentor-portfolios" in Dashboard (public read)

create policy "Public read portfolios"
on storage.objects for select
using (bucket_id = 'mentor-portfolios');

create policy "Admins upload portfolios"
on storage.objects for insert
with check (
  bucket_id = 'mentor-portfolios'
  and auth.role() = 'authenticated'
  and exists (select 1 from public.admin_users where user_id = auth.uid())
);

create policy "Admins update portfolios"
on storage.objects for update
using (
  bucket_id = 'mentor-portfolios'
  and exists (select 1 from public.admin_users where user_id = auth.uid())
);

create policy "Admins delete portfolios"
on storage.objects for delete
using (
  bucket_id = 'mentor-portfolios'
  and exists (select 1 from public.admin_users where user_id = auth.uid())
);
