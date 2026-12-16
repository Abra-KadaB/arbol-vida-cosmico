-- SOPH IA · Libro gratis al registrarse
-- Ejecutar UNA vez en Supabase Dashboard → SQL Editor → New query → Run.
-- Requiere haber ejecutado antes supabase-schema.sql.
-- No contiene contraseñas ni llaves secretas.
--
-- Qué hace:
-- 1. Crea public.free_book_claims: un solo libro gratis por cuenta,
--    elección inmutable (sin políticas de update/delete para usuarios).
-- 2. Amplía la política de lectura del bucket privado «biblioteca»:
--    además del acceso semanal por donativo y del admin, cada usuario
--    registrado puede descargar SOLO el PDF que eligió como gratis.
-- Sin ejecutar este SQL, la app guarda la elección en el progreso del
-- usuario y avisa que la descarga aún no está habilitada.

create table if not exists public.free_book_claims (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  pdf_slug text not null check (pdf_slug in (
    'libro-de-thoth.pdf',
    'arbol-de-la-vida-regardie.pdf',
    'jardin-de-granadas-regardie.pdf',
    '72-genios-de-la-cabala.pdf',
    'cabala-i.pdf',
    'corpus-hermeticum.pdf',
    'ensenanzas-secretas.pdf',
    'libro-de-la-ley.pdf',
    'aprendiz-thelemita.pdf',
    'libro-de-maat.pdf',
    'maat-magick-nema.pdf',
    'tarot-para-principiantes.pdf',
    'aurora-dorada-ii-regardie.pdf',
    'iniciacion-humana-y-solar.pdf',
    'pilar-medio-regardie.pdf'
  )),
  pdf_title text not null,
  created_at timestamptz not null default now()
);

alter table public.free_book_claims enable row level security;

drop policy if exists "free book own read" on public.free_book_claims;
create policy "free book own read" on public.free_book_claims
  for select to authenticated
  using (user_id = auth.uid() or public.is_sophia_admin());

drop policy if exists "free book own claim" on public.free_book_claims;
create policy "free book own claim" on public.free_book_claims
  for insert to authenticated
  with check (user_id = auth.uid());
-- Sin update ni delete para usuarios: la elección no se puede cambiar.
-- Solo el admin puede corregir una elección desde el panel/SQL:
--   update public.free_book_claims set pdf_slug='...', pdf_title='...'
--   where user_id = (select id from public.profiles where lower(email)='...');

-- Lectura del bucket: donativo activo, admin, o el libro gratis elegido.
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
      or exists (
        select 1 from public.free_book_claims
        where user_id = auth.uid() and pdf_slug = storage.objects.name
      )
    )
  );
