-- SOPH IA · esquema gratuito Supabase
-- Ejecutar una sola vez en Supabase Dashboard → SQL Editor → New query → Run.
-- No contiene contraseñas ni llaves secretas.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  display_name text,
  age_range text check (age_range is null or age_range in ('18-24','25-34','35-44','45-54','55-64','65+')),
  gender text check (gender is null or gender in ('mujer','hombre','no_binario','prefiero_no_decir')),
  role text not null default 'student' check (role in ('student','admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now()
);

create table if not exists public.user_progress (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  progress jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.activity_events (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  event_type text not null,
  detail jsonb not null default '{}'::jsonb,
  page_path text,
  created_at timestamptz not null default now()
);

create table if not exists public.library_access (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  starts_at timestamptz not null default now(),
  expires_at timestamptz not null,
  source text not null default 'gofundme_email_verified',
  note text,
  granted_by uuid references public.profiles(id),
  updated_at timestamptz not null default now()
);

create table if not exists public.download_events (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  pdf_slug text not null,
  pdf_title text not null,
  created_at timestamptz not null default now()
);

create index if not exists activity_events_user_created_idx
  on public.activity_events(user_id, created_at desc);
create index if not exists download_events_user_created_idx
  on public.download_events(user_id, created_at desc);

create or replace function public.is_sophia_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

create or replace function public.handle_new_sophia_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, display_name)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name')
  )
  on conflict (id) do update
    set email = excluded.email,
        display_name = coalesce(public.profiles.display_name, excluded.display_name),
        last_seen_at = now();
  insert into public.user_progress (user_id) values (new.id)
  on conflict (user_id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_sophia on auth.users;
create trigger on_auth_user_created_sophia
  after insert on auth.users
  for each row execute function public.handle_new_sophia_user();

alter table public.profiles enable row level security;
alter table public.user_progress enable row level security;
alter table public.activity_events enable row level security;
alter table public.library_access enable row level security;
alter table public.download_events enable row level security;

drop policy if exists "profiles own or admin read" on public.profiles;
create policy "profiles own or admin read" on public.profiles
  for select to authenticated
  using (id = auth.uid() or public.is_sophia_admin());

drop policy if exists "profiles own insert" on public.profiles;
create policy "profiles own insert" on public.profiles
  for insert to authenticated
  with check (id = auth.uid() and role = 'student');

drop policy if exists "profiles own update" on public.profiles;
create policy "profiles own update" on public.profiles
  for update to authenticated
  using (id = auth.uid())
  with check (id = auth.uid());

create or replace function public.protect_sophia_profile_role()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.role is distinct from old.role
     and auth.uid() is not null
     and not public.is_sophia_admin() then
    raise exception 'El rol solo puede cambiarlo el administrador';
  end if;
  return new;
end;
$$;

drop trigger if exists protect_sophia_profile_role on public.profiles;
create trigger protect_sophia_profile_role
  before update on public.profiles
  for each row execute function public.protect_sophia_profile_role();

drop policy if exists "progress own or admin" on public.user_progress;
create policy "progress own or admin" on public.user_progress
  for all to authenticated
  using (user_id = auth.uid() or public.is_sophia_admin())
  with check (user_id = auth.uid() or public.is_sophia_admin());

drop policy if exists "activity own insert" on public.activity_events;
create policy "activity own insert" on public.activity_events
  for insert to authenticated with check (user_id = auth.uid());

drop policy if exists "activity own or admin read" on public.activity_events;
create policy "activity own or admin read" on public.activity_events
  for select to authenticated
  using (user_id = auth.uid() or public.is_sophia_admin());

drop policy if exists "library access own or admin read" on public.library_access;
create policy "library access own or admin read" on public.library_access
  for select to authenticated
  using (user_id = auth.uid() or public.is_sophia_admin());

drop policy if exists "downloads own insert" on public.download_events;
create policy "downloads own insert" on public.download_events
  for insert to authenticated with check (user_id = auth.uid());

drop policy if exists "downloads own or admin read" on public.download_events;
create policy "downloads own or admin read" on public.download_events
  for select to authenticated
  using (user_id = auth.uid() or public.is_sophia_admin());

create or replace function public.grant_library_access_by_email(
  target_email text,
  days integer default 7,
  note text default null
)
returns timestamptz
language plpgsql
security definer
set search_path = public
as $$
declare
  target_id uuid;
  new_expiry timestamptz;
begin
  if not public.is_sophia_admin() then
    raise exception 'Solo el administrador puede activar accesos';
  end if;
  if days < 1 or days > 31 then
    raise exception 'La activación debe ser de 1 a 31 días';
  end if;
  select id into target_id
  from public.profiles
  where lower(email) = lower(trim(target_email))
  limit 1;
  if target_id is null then
    raise exception 'Ese correo aún no tiene cuenta en SOPH IA';
  end if;
  new_expiry := greatest(now(), coalesce(
    (select expires_at from public.library_access where user_id = target_id), now()
  )) + make_interval(days => days);
  insert into public.library_access (
    user_id, starts_at, expires_at, source, note, granted_by, updated_at
  ) values (
    target_id, now(), new_expiry, 'gofundme_email_verified', note, auth.uid(), now()
  )
  on conflict (user_id) do update
    set expires_at = excluded.expires_at,
        source = excluded.source,
        note = excluded.note,
        granted_by = excluded.granted_by,
        updated_at = now();
  return new_expiry;
end;
$$;

revoke all on function public.grant_library_access_by_email(text, integer, text) from public;
grant execute on function public.grant_library_access_by_email(text, integer, text) to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('biblioteca', 'biblioteca', false, 52428800, array['application/pdf'])
on conflict (id) do update
  set public = false,
      file_size_limit = 52428800,
      allowed_mime_types = array['application/pdf'];

drop policy if exists "biblioteca active users read" on storage.objects;
create policy "biblioteca active users read" on storage.objects
  for select to authenticated
  using (
    bucket_id = 'biblioteca'
    and (
      public.is_sophia_admin()
      or exists (
        select 1 from public.library_access
        where user_id = auth.uid() and expires_at > now()
      )
    )
  );

drop policy if exists "biblioteca admin upload" on storage.objects;
create policy "biblioteca admin upload" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'biblioteca' and public.is_sophia_admin());

drop policy if exists "biblioteca admin update" on storage.objects;
create policy "biblioteca admin update" on storage.objects
  for update to authenticated
  using (bucket_id = 'biblioteca' and public.is_sophia_admin())
  with check (bucket_id = 'biblioteca' and public.is_sophia_admin());

drop policy if exists "biblioteca admin delete" on storage.objects;
create policy "biblioteca admin delete" on storage.objects
  for delete to authenticated
  using (bucket_id = 'biblioteca' and public.is_sophia_admin());

-- Después de que Frater entre una vez con misteriosmaat@gmail.com,
-- ejecutar solo esta línea cambiando el correo si hiciera falta:
-- update public.profiles set role='admin' where lower(email)='misteriosmaat@gmail.com';
