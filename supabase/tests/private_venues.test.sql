begin;
create extension if not exists pgtap with schema extensions;

select plan(12);

insert into public.venues (id, name, is_private) values
  ('ea000000-0000-4000-8000-0000000000aa', 'Venue Privat', true),
  ('ea000000-0000-4000-8000-0000000000bb', 'Venue Publik', false);

insert into auth.users (id, email) values
  ('eb000000-0000-4000-8000-000000000001', 'viewer@privat.test'),
  ('eb000000-0000-4000-8000-000000000002', 'luar@privat.test'),
  ('eb000000-0000-4000-8000-000000000003', 'editor@privat.test'),
  ('eb000000-0000-4000-8000-000000000004', 'admin-b@privat.test'),
  ('eb000000-0000-4000-8000-000000000005', 'admin-a@privat.test');
insert into public.profiles (user_id, full_name, email, role, all_venues) values
  ('eb000000-0000-4000-8000-000000000001', 'Viewer', 'viewer@privat.test', 'viewer', false),
  ('eb000000-0000-4000-8000-000000000002', 'Luar', 'luar@privat.test', 'viewer', false),
  ('eb000000-0000-4000-8000-000000000003', 'Editor', 'editor@privat.test', 'editor', false),
  ('eb000000-0000-4000-8000-000000000004', 'Admin B', 'admin-b@privat.test', 'admin', false),
  ('eb000000-0000-4000-8000-000000000005', 'Admin A', 'admin-a@privat.test', 'admin', false);
insert into public.venue_members (venue_id, user_id) values
  ('ea000000-0000-4000-8000-0000000000aa', 'eb000000-0000-4000-8000-000000000001'),
  ('ea000000-0000-4000-8000-0000000000aa', 'eb000000-0000-4000-8000-000000000003'),
  ('ea000000-0000-4000-8000-0000000000bb', 'eb000000-0000-4000-8000-000000000004'),
  ('ea000000-0000-4000-8000-0000000000aa', 'eb000000-0000-4000-8000-000000000005');

insert into public.publications (venue_id, version, snapshot_path, is_active) values
  ('ea000000-0000-4000-8000-0000000000aa', 1, 'ea000000-0000-4000-8000-0000000000aa/v1.json', true),
  ('ea000000-0000-4000-8000-0000000000bb', 1, 'ea000000-0000-4000-8000-0000000000bb/v1.json', true);
insert into storage.objects (bucket_id, name) values
  ('private-snapshots', 'ea000000-0000-4000-8000-0000000000aa/latest.json'),
  ('private-snapshots', 'ea000000-0000-4000-8000-0000000000aa/v1.json');

select is(
  (select public from storage.buckets where id = 'private-snapshots'), false,
  'bucket private-snapshots tidak publik');
select is(
  app.storage_venue('private-snapshots', 'ea000000-0000-4000-8000-0000000000aa/v1.json'),
  'ea000000-0000-4000-8000-0000000000aa'::uuid,
  'berkas private-snapshots dihitung milik venue-nya (kuota, siklus trial)');

create function pg_temp.as_user(p_id uuid) returns void
language sql as $$
  select set_config('request.jwt.claims', json_build_object('sub', p_id, 'role', 'authenticated')::text, true)
$$;

set local role anon;
select set_config('request.jwt.claims', '{"role":"anon"}', true);
select is(
  (select count(*)::int from public.publications where venue_id = 'ea000000-0000-4000-8000-0000000000aa'),
  0, 'anon tidak melihat publikasi venue privat');
select is(
  (select count(*)::int from public.publications where venue_id = 'ea000000-0000-4000-8000-0000000000bb'),
  1, 'anon tetap melihat publikasi venue publik');
select is(
  (select count(*)::int from storage.objects where bucket_id = 'private-snapshots'),
  0, 'anon tidak membaca berkas private-snapshots');
select throws_ok(
  $$ select public.set_venue_privacy('ea000000-0000-4000-8000-0000000000aa', false) $$,
  '42501', null, 'anon tidak bisa mengubah akses peta');

reset role;
set local role authenticated;

select pg_temp.as_user('eb000000-0000-4000-8000-000000000001');
select is(
  (select count(*)::int from storage.objects where bucket_id = 'private-snapshots'),
  2, 'Viewer anggota venue membaca snapshot privatnya');

select pg_temp.as_user('eb000000-0000-4000-8000-000000000002');
select is(
  (select count(*)::int from storage.objects where bucket_id = 'private-snapshots'),
  0, 'Viewer yang bukan anggota venue tidak membaca snapshot privatnya');

select pg_temp.as_user('eb000000-0000-4000-8000-000000000003');
select throws_ok(
  $$ select public.set_venue_privacy('ea000000-0000-4000-8000-0000000000aa', false) $$,
  '42501', null, 'Editor tidak bisa mengubah akses peta');

select pg_temp.as_user('eb000000-0000-4000-8000-000000000004');
select throws_ok(
  $$ select public.set_venue_privacy('ea000000-0000-4000-8000-0000000000aa', false) $$,
  '42501', null, 'Admin venue lain tidak bisa mengubah akses peta');

select pg_temp.as_user('eb000000-0000-4000-8000-000000000005');
select is(
  public.set_venue_privacy('ea000000-0000-4000-8000-0000000000aa', false), true,
  'Admin venue itu mengubah akses peta dan mendapat keadaan sebelumnya');

reset role;
select is(
  (select is_private from public.venues where id = 'ea000000-0000-4000-8000-0000000000aa'), false,
  'venue kini publik');

select * from finish();
rollback;
