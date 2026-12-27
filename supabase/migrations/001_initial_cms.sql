-- ARVANTA CMS schema
-- Run this file in Supabase SQL Editor after creating a project.

create extension if not exists pgcrypto;

create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text not null default '',
  content jsonb not null default '[]'::jsonb,
  cover_image text,
  seo_title text,
  seo_description text,
  keywords text[] not null default '{}',
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.service_locations (
  id uuid primary key default gen_random_uuid(),
  service_slug text not null,
  service_name text not null,
  city text not null,
  province text not null default '',
  slug text not null unique,
  h1 text not null,
  intro text not null default '',
  content jsonb not null default '[]'::jsonb,
  service_details jsonb not null default '{}'::jsonb,
  faqs jsonb not null default '[]'::jsonb,
  cover_image text,
  seo_title text,
  seo_description text,
  keywords text[] not null default '{}',
  is_verified_service_area boolean not null default false,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists articles_status_published_idx
  on public.articles (status, published_at desc);
create index if not exists service_locations_status_idx
  on public.service_locations (status, city);

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists articles_updated_at on public.articles;
create trigger articles_updated_at before update on public.articles
for each row execute function public.set_updated_at();

drop trigger if exists service_locations_updated_at on public.service_locations;
create trigger service_locations_updated_at before update on public.service_locations
for each row execute function public.set_updated_at();

alter table public.articles enable row level security;
alter table public.service_locations enable row level security;

-- Public visitors can only read published content.
drop policy if exists "Public can read published articles" on public.articles;
create policy "Public can read published articles"
on public.articles for select
using (status = 'published' and published_at is not null and published_at <= now());

drop policy if exists "Admins manage articles" on public.articles;
create policy "Admins manage articles"
on public.articles for all to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Public can read verified published locations" on public.service_locations;
create policy "Public can read verified published locations"
on public.service_locations for select
using (status = 'published' and is_verified_service_area = true and published_at is not null and published_at <= now());

drop policy if exists "Admins manage service locations" on public.service_locations;
create policy "Admins manage service locations"
on public.service_locations for all to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- Create a private media bucket. Public read access is granted only for published
-- site images; uploads and mutations require an admin JWT claim.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('arvanta-media', 'arvanta-media', true, 5242880,
  array['image/jpeg','image/png','image/webp','image/avif'])
on conflict (id) do nothing;

drop policy if exists "Public can view arvanta media" on storage.objects;
create policy "Public can view arvanta media"
on storage.objects for select
using (bucket_id = 'arvanta-media');

drop policy if exists "Admins upload arvanta media" on storage.objects;
create policy "Admins upload arvanta media"
on storage.objects for insert to authenticated
with check (bucket_id = 'arvanta-media' and (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Admins update arvanta media" on storage.objects;
create policy "Admins update arvanta media"
on storage.objects for update to authenticated
using (bucket_id = 'arvanta-media' and (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
with check (bucket_id = 'arvanta-media' and (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Admins delete arvanta media" on storage.objects;
create policy "Admins delete arvanta media"
on storage.objects for delete to authenticated
using (bucket_id = 'arvanta-media' and (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
