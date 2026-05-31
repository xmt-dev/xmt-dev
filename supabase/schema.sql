-- Run in Supabase SQL Editor
-- Enable Realtime on mentors table in Dashboard after running this script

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

comment on column public.mentors.highlight is '列表预览区：主要成就（短文案）';
comment on column public.mentors.admitted_schools is '[{"name":"帕森斯设计学院","logo_url":"https://...","abbr":"Parsons"}]';
comment on column public.mentors.title is 'CV 页眉：方向/头衔';
comment on column public.mentors.summary is 'CV 个人简历正文';
comment on column public.mentors.basics is '{"school","major","teaching_years","languages"}';
comment on column public.mentors.education is 'CVEntry[] 教育背景';
comment on column public.mentors.work_experience is 'CVEntry[] 工作经验';
comment on column public.mentors.projects is 'CVEntry[] 项目经验';
comment on column public.mentors.portfolio is '[{title,description?,file_url?,pages[]}]';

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

alter table public.mentors enable row level security;

drop policy if exists "Public read published mentors" on public.mentors;
create policy "Public read published mentors"
  on public.mentors for select
  using (is_published = true);

drop policy if exists "Admins full access mentors" on public.mentors;
create policy "Admins full access mentors"
  on public.mentors for all
  using (
    exists (
      select 1 from public.admin_users
      where user_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.admin_users
      where user_id = auth.uid()
    )
  );

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

drop policy if exists "Users can read own admin row" on public.admin_users;
create policy "Users can read own admin row"
  on public.admin_users for select
  using (auth.uid() = user_id);

-- Storage bucket: mentor-avatars (create in Dashboard)
-- Public read, authenticated admin write — configure in Storage policies

-- After creating your first Auth user, add them as admin:
-- insert into public.admin_users (user_id) values ('YOUR-USER-UUID');
