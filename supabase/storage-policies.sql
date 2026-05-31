-- Run after creating bucket "mentor-avatars" in Dashboard

-- Public read
create policy "Public read avatars"
on storage.objects for select
using (bucket_id = 'mentor-avatars');

-- Admin upload (authenticated + in admin_users)
create policy "Admins upload avatars"
on storage.objects for insert
with check (
  bucket_id = 'mentor-avatars'
  and auth.role() = 'authenticated'
  and exists (select 1 from public.admin_users where user_id = auth.uid())
);

create policy "Admins update avatars"
on storage.objects for update
using (
  bucket_id = 'mentor-avatars'
  and exists (select 1 from public.admin_users where user_id = auth.uid())
);

create policy "Admins delete avatars"
on storage.objects for delete
using (
  bucket_id = 'mentor-avatars'
  and exists (select 1 from public.admin_users where user_id = auth.uid())
);
