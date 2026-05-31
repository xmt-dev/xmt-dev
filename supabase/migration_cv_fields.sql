-- Run after schema.sql if mentors table already exists without CV columns

alter table public.mentors add column if not exists title text;
alter table public.mentors add column if not exists phone text;
alter table public.mentors add column if not exists email text;
alter table public.mentors add column if not exists location text;
alter table public.mentors add column if not exists summary text;
alter table public.mentors add column if not exists basics jsonb not null default '{}'::jsonb;
alter table public.mentors add column if not exists education jsonb not null default '[]'::jsonb;
alter table public.mentors add column if not exists work_experience jsonb not null default '[]'::jsonb;
alter table public.mentors add column if not exists projects jsonb not null default '[]'::jsonb;
alter table public.mentors add column if not exists portfolio jsonb not null default '[]'::jsonb;

comment on column public.mentors.title is 'CV 页眉：方向/头衔';
comment on column public.mentors.summary is 'CV 个人简历正文';
comment on column public.mentors.basics is '{"school","major","teaching_years","languages"}';
comment on column public.mentors.education is 'CVEntry[] 教育背景';
comment on column public.mentors.work_experience is 'CVEntry[] 工作经验';
comment on column public.mentors.projects is 'CVEntry[] 项目经验';
comment on column public.mentors.portfolio is '[{title,description?,file_url?,pages[]}]';
