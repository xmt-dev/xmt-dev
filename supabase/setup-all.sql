-- ============================================================
-- 导师信息门户 · Supabase 一键初始化
-- 在 Supabase Dashboard → SQL Editor 中整段执行
-- ============================================================

-- 1. 数据表
create table if not exists public.mentors (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  school text,
  major text,
  highlight text,
  bio text,
  professional_insight text,
  recommended_books text[] default '{}',
  admitted_schools jsonb default '[]'::jsonb,
  avatar_url text,
  title text,
  phone text,
  email text,
  location text,
  summary text,
  basics jsonb not null default '{}'::jsonb,
  education jsonb not null default '[]'::jsonb,
  work_experience jsonb not null default '[]'::jsonb,
  projects jsonb not null default '[]'::jsonb,
  portfolio jsonb not null default '[]'::jsonb,
  sort_order int not null default 0,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.set_mentors_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists mentors_updated_at on public.mentors;
create trigger mentors_updated_at
  before update on public.mentors
  for each row execute function public.set_mentors_updated_at();

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

-- 2. RLS
alter table public.mentors enable row level security;
alter table public.admin_users enable row level security;

drop policy if exists "Public read published mentors" on public.mentors;
create policy "Public read published mentors"
  on public.mentors for select
  using (is_published = true);

drop policy if exists "Admins full access mentors" on public.mentors;
create policy "Admins full access mentors"
  on public.mentors for all
  using (exists (select 1 from public.admin_users where user_id = auth.uid()))
  with check (exists (select 1 from public.admin_users where user_id = auth.uid()));

drop policy if exists "Users can read own admin row" on public.admin_users;
create policy "Users can read own admin row"
  on public.admin_users for select
  using (auth.uid() = user_id);

-- 3. Storage Buckets（若已存在会跳过）
insert into storage.buckets (id, name, public)
values ('mentor-avatars', 'mentor-avatars', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('mentor-portfolios', 'mentor-portfolios', true)
on conflict (id) do nothing;

-- 4. Storage 策略 · mentor-avatars
drop policy if exists "Public read avatars" on storage.objects;
create policy "Public read avatars"
  on storage.objects for select
  using (bucket_id = 'mentor-avatars');

drop policy if exists "Admins upload avatars" on storage.objects;
create policy "Admins upload avatars"
  on storage.objects for insert
  with check (
    bucket_id = 'mentor-avatars'
    and auth.role() = 'authenticated'
    and exists (select 1 from public.admin_users where user_id = auth.uid())
  );

drop policy if exists "Admins update avatars" on storage.objects;
create policy "Admins update avatars"
  on storage.objects for update
  using (
    bucket_id = 'mentor-avatars'
    and exists (select 1 from public.admin_users where user_id = auth.uid())
  );

drop policy if exists "Admins delete avatars" on storage.objects;
create policy "Admins delete avatars"
  on storage.objects for delete
  using (
    bucket_id = 'mentor-avatars'
    and exists (select 1 from public.admin_users where user_id = auth.uid())
  );

-- 5. Storage 策略 · mentor-portfolios
drop policy if exists "Public read portfolios" on storage.objects;
create policy "Public read portfolios"
  on storage.objects for select
  using (bucket_id = 'mentor-portfolios');

drop policy if exists "Admins upload portfolios" on storage.objects;
create policy "Admins upload portfolios"
  on storage.objects for insert
  with check (
    bucket_id = 'mentor-portfolios'
    and auth.role() = 'authenticated'
    and exists (select 1 from public.admin_users where user_id = auth.uid())
  );

drop policy if exists "Admins update portfolios" on storage.objects;
create policy "Admins update portfolios"
  on storage.objects for update
  using (
    bucket_id = 'mentor-portfolios'
    and exists (select 1 from public.admin_users where user_id = auth.uid())
  );

drop policy if exists "Admins delete portfolios" on storage.objects;
create policy "Admins delete portfolios"
  on storage.objects for delete
  using (
    bucket_id = 'mentor-portfolios'
    and exists (select 1 from public.admin_users where user_id = auth.uid())
  );

-- 6. 添加管理员（把 YOUR-USER-UUID 换成 Authentication 里用户的 UUID）
-- insert into public.admin_users (user_id) values ('YOUR-USER-UUID');

-- 7. Dashboard → Database → Replication → mentors 表开启 Realtime
