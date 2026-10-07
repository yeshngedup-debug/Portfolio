-- Portfolio CMS schema for Supabase.
--
-- Access model, enforced by Row Level Security (the publishable key that ships
-- to browsers can only do what these policies allow):
--   * Visitors (anon) read published / visible content only.
--   * Admins — signed-in users listed in public.admins — read and write
--     everything. Being signed in is NOT enough: if sign-ups were ever left
--     open, a stranger's account must not gain edit rights.
--   * public.admins itself has no write policies. Add admins in the SQL
--     editor: insert into public.admins (user_id, role) values ('<uuid>', 'owner');
--
-- Auth (users, passwords, sessions, login rate limiting) is Supabase Auth, so
-- there are no users/sessions tables here.

-- ---------------------------------------------------------------------------
-- Helpers
-- ---------------------------------------------------------------------------

-- Keeps updated_at honest for writes made through the API or the dashboard.
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- Admin allowlist
-- ---------------------------------------------------------------------------

create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  role text not null default 'editor' check (role in ('owner', 'editor')),
  created_at timestamptz not null default now()
);

-- SECURITY DEFINER so policies can consult admins without granting anyone
-- read access to it, and without recursing into admins' own RLS.
-- Returns false for anon (auth.uid() is null).
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admins where user_id = (select auth.uid())
  );
$$;

-- ---------------------------------------------------------------------------
-- Content tables
-- ---------------------------------------------------------------------------

-- Uploaded assets. One row per stored object; variants point at their
-- original through parent_id and are deleted with it.
create table public.media (
  id text primary key default gen_random_uuid()::text,
  key text not null unique,
  url text not null,
  mime text not null,
  width integer not null,
  height integer not null,
  bytes integer not null,
  alt text not null,
  blur_data_url text not null,
  parent_id text references public.media (id) on delete cascade,
  -- Nullable + set null: deleting an auth user must not be blocked by, or
  -- delete, the assets they uploaded.
  uploaded_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Singleton row (id = 'main') holding every section's copy. Nullable copy
-- columns are copy the original site does not have (see seed data).
create table public.site_settings (
  id text primary key default 'main',
  site_title text not null,
  seo_description text not null,
  hero_name text not null,
  hero_role_lines jsonb not null default '[]'::jsonb,
  hero_bio text not null,
  hero_cta_label text not null,
  availability_label text not null,
  availability_href text,
  services_eyebrow text,
  services_heading text not null,
  works_eyebrow text,
  works_heading text not null,
  skills_eyebrow text,
  skills_heading text not null,
  about_eyebrow text,
  about_heading text not null,
  about_blocks jsonb not null default '[]'::jsonb,
  philosophy_quote text not null,
  contact_eyebrow text,
  contact_heading text not null,
  contact_subheading text,
  closer_heading text not null,
  og_image_id text references public.media (id) on delete restrict,
  local_time_zone text not null,
  footer_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.services (
  id text primary key default gen_random_uuid()::text,
  index_label text not null,
  title text not null,
  description text not null,
  tags jsonb not null default '[]'::jsonb,
  image_id text references public.media (id) on delete restrict,
  sort_order integer not null,
  visible boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.projects (
  id text primary key default gen_random_uuid()::text,
  slug text not null unique,
  title text not null,
  category text not null,
  year integer not null,
  tag text not null,
  -- Editorial state only; visibility is published_at alone.
  status text not null default 'live' check (status in ('live', 'coming_soon')),
  summary text not null,
  body text not null default '',
  cover_image_id text references public.media (id) on delete restrict,
  gallery_image_ids jsonb not null default '[]'::jsonb,
  stack jsonb not null default '[]'::jsonb,
  links jsonb not null default '[]'::jsonb,
  featured boolean not null default false,
  sort_order integer not null,
  -- null = draft (hidden from visitors), non-null = published.
  published_at timestamptz,
  seo_title text,
  seo_description text,
  og_image_id text references public.media (id) on delete restrict,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.skill_groups (
  id text primary key default gen_random_uuid()::text,
  title text not null,
  sort_order integer not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.skills (
  id text primary key default gen_random_uuid()::text,
  group_id text not null references public.skill_groups (id) on delete cascade,
  name text not null,
  sort_order integer not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.social_links (
  id text primary key default gen_random_uuid()::text,
  platform text not null,
  label text not null,
  url text not null,
  icon_key text not null,
  sort_order integer not null,
  visible boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Inbox for the (not yet built) contact form. Admin-only for now: there is
-- deliberately no insert policy until the form ships with its own throttling.
create table public.contact_messages (
  id text primary key default gen_random_uuid()::text,
  name text not null,
  email text not null,
  message text not null,
  status text not null default 'new' check (status in ('new', 'read', 'archived')),
  read_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Foreign-key columns Postgres does not index automatically.
create index services_image_id_idx on public.services (image_id);
create index projects_cover_image_id_idx on public.projects (cover_image_id);
create index projects_og_image_id_idx on public.projects (og_image_id);
create index site_settings_og_image_id_idx on public.site_settings (og_image_id);
create index skills_group_id_idx on public.skills (group_id);
create index media_parent_id_idx on public.media (parent_id);
create index media_uploaded_by_idx on public.media (uploaded_by);

-- updated_at triggers
create trigger set_updated_at before update on public.media
  for each row execute function public.set_updated_at();
create trigger set_updated_at before update on public.site_settings
  for each row execute function public.set_updated_at();
create trigger set_updated_at before update on public.services
  for each row execute function public.set_updated_at();
create trigger set_updated_at before update on public.projects
  for each row execute function public.set_updated_at();
create trigger set_updated_at before update on public.skill_groups
  for each row execute function public.set_updated_at();
create trigger set_updated_at before update on public.skills
  for each row execute function public.set_updated_at();
create trigger set_updated_at before update on public.social_links
  for each row execute function public.set_updated_at();
create trigger set_updated_at before update on public.contact_messages
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------

alter table public.admins enable row level security;
alter table public.media enable row level security;
alter table public.site_settings enable row level security;
alter table public.services enable row level security;
alter table public.projects enable row level security;
alter table public.skill_groups enable row level security;
alter table public.skills enable row level security;
alter table public.social_links enable row level security;
alter table public.contact_messages enable row level security;

-- Explicit grants: RLS decides rows, grants decide verbs. Not relying on the
-- project's default privileges keeps this correct on any Supabase project.
grant select on public.admins to authenticated;
grant select on
  public.media, public.site_settings, public.services, public.projects,
  public.skill_groups, public.skills, public.social_links
  to anon, authenticated;
grant insert, update, delete on
  public.media, public.site_settings, public.services, public.projects,
  public.skill_groups, public.skills, public.social_links
  to authenticated;
grant select, update, delete on public.contact_messages to authenticated;

-- admins: a user may see only their own entry (so the app can check role).
create policy "Users read their own admin entry" on public.admins
  for select to authenticated
  using (user_id = (select auth.uid()));

-- Publicly readable tables.
create policy "Anyone reads site settings" on public.site_settings
  for select to anon, authenticated using (true);
create policy "Anyone reads skill groups" on public.skill_groups
  for select to anon, authenticated using (true);
create policy "Anyone reads skills" on public.skills
  for select to anon, authenticated using (true);
create policy "Anyone reads media" on public.media
  for select to anon, authenticated using (true);

-- Conditionally readable: visitors see only what is live; admins see all.
create policy "Read visible services" on public.services
  for select to anon, authenticated
  using (visible or (select public.is_admin()));
create policy "Read published projects" on public.projects
  for select to anon, authenticated
  using (published_at is not null or (select public.is_admin()));
create policy "Read visible social links" on public.social_links
  for select to anon, authenticated
  using (visible or (select public.is_admin()));

-- Admin-only inbox.
create policy "Admins read contact messages" on public.contact_messages
  for select to authenticated using ((select public.is_admin()));
create policy "Admins update contact messages" on public.contact_messages
  for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admins delete contact messages" on public.contact_messages
  for delete to authenticated using ((select public.is_admin()));

-- Admin writes on every content table.
create policy "Admins insert media" on public.media
  for insert to authenticated with check ((select public.is_admin()));
create policy "Admins update media" on public.media
  for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admins delete media" on public.media
  for delete to authenticated using ((select public.is_admin()));

create policy "Admins insert site settings" on public.site_settings
  for insert to authenticated with check ((select public.is_admin()));
create policy "Admins update site settings" on public.site_settings
  for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admins delete site settings" on public.site_settings
  for delete to authenticated using ((select public.is_admin()));

create policy "Admins insert services" on public.services
  for insert to authenticated with check ((select public.is_admin()));
create policy "Admins update services" on public.services
  for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admins delete services" on public.services
  for delete to authenticated using ((select public.is_admin()));

create policy "Admins insert projects" on public.projects
  for insert to authenticated with check ((select public.is_admin()));
create policy "Admins update projects" on public.projects
  for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admins delete projects" on public.projects
  for delete to authenticated using ((select public.is_admin()));

create policy "Admins insert skill groups" on public.skill_groups
  for insert to authenticated with check ((select public.is_admin()));
create policy "Admins update skill groups" on public.skill_groups
  for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admins delete skill groups" on public.skill_groups
  for delete to authenticated using ((select public.is_admin()));

create policy "Admins insert skills" on public.skills
  for insert to authenticated with check ((select public.is_admin()));
create policy "Admins update skills" on public.skills
  for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admins delete skills" on public.skills
  for delete to authenticated using ((select public.is_admin()));

create policy "Admins insert social links" on public.social_links
  for insert to authenticated with check ((select public.is_admin()));
create policy "Admins update social links" on public.social_links
  for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admins delete social links" on public.social_links
  for delete to authenticated using ((select public.is_admin()));
