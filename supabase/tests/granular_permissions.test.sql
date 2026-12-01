begin;
create extension if not exists pgtap with schema extensions;
delete from app.server_settings where key in ('hosting_mode', 'trial_capacity');

select plan(30);

insert into auth.users (id, email) values
  ('a5310000-0000-4000-8000-000000000001', 'lokasi@izin.test'),
  ('a5310000-0000-4000-8000-000000000002', 'peta@izin.test'),
  ('a5310000-0000-4000-8000-000000000003', 'penuh@izin.test'),
  ('a5310000-0000-4000-8000-000000000004', 'operator@izin.test'),
  ('a5310000-0000-4000-8000-000000000005', 'admin@izin.test'),
  ('a5310000-0000-4000-8000-000000000006', 'venue@izin.test'),
  ('a5310000-0000-4000-8000-000000000007', 'viewer@izin.test'),
  ('a5310000-0000-4000-8000-0000000000c1', 'super@izin.test');
insert into public.profiles (user_id, full_name, email, role, all_venues, module_permissions) values
  ('a5310000-0000-4000-8000-000000000001', 'Hanya Lokasi', 'lokasi@izin.test', 'editor', true,
   array['locations']),
  ('a5310000-0000-4000-8000-000000000002', 'Hanya Peta', 'peta@izin.test', 'editor', true,
   array['map']),
  ('a5310000-0000-4000-8000-000000000003', 'Editor Penuh', 'penuh@izin.test', 'editor', true,
   null),
  ('a5310000-0000-4000-8000-000000000004', 'Operator Baca', 'operator@izin.test', 'operator', true,
   array[]::text[]),
  ('a5310000-0000-4000-8000-000000000005', 'Admin Tanpa Publish', 'admin@izin.test', 'admin', true,
   array['locations', 'map', 'routes', 'closures', 'users']),
  ('a5310000-0000-4000-8000-000000000006', 'Admin Venue', 'venue@izin.test', 'admin', false,
   array['map']),
  ('a5310000-0000-4000-8000-000000000007', 'Viewer', 'viewer@izin.test', 'viewer', true, null),
  ('a5310000-0000-4000-8000-0000000000c1', 'Super', 'super@izin.test', 'super_admin', true, null);

insert into public.venues (id, name) values
  ('a5310000-0000-4000-8000-0000000000aa', 'Venue Izin Granular');
insert into public.venue_members (venue_id, user_id) values
  ('a5310000-0000-4000-8000-0000000000aa', 'a5310000-0000-4000-8000-000000000006');
insert into public.buildings (id, venue_id, name, code) values
  ('a5310000-0000-4000-8000-0000000000b1', 'a5310000-0000-4000-8000-0000000000aa', 'Gedung', 'G');
insert into public.floors (id, venue_id, building_id, name, level) values
  ('a5310000-0000-4000-8000-0000000000f1', 'a5310000-0000-4000-8000-0000000000aa',
   'a5310000-0000-4000-8000-0000000000b1', 'GF', 0),
  ('a5310000-0000-4000-8000-0000000000f2', 'a5310000-0000-4000-8000-0000000000aa',
   'a5310000-0000-4000-8000-0000000000b1', 'L1', 1);
insert into public.location_types (id, venue_id, name) values
  ('a5310000-0000-4000-8000-0000000000d1', 'a5310000-0000-4000-8000-0000000000aa', 'Ruang');
insert into public.features (id, venue_id, floor_id, kind, geom, unit_code) values
  ('a5310000-0000-4000-8000-0000000000e1', 'a5310000-0000-4000-8000-0000000000aa',
   'a5310000-0000-4000-8000-0000000000f1', 'unit',
   'SRID=4326;POLYGON((106.8 -6.1, 106.8001 -6.1, 106.8001 -6.1001, 106.8 -6.1))', 'U-1');
insert into public.locations (id, venue_id, location_type_id, name) values
  ('a5310000-0000-4000-8000-0000000000c0', 'a5310000-0000-4000-8000-0000000000aa',
   'a5310000-0000-4000-8000-0000000000d1', 'Ruang Rapat');
insert into public.location_units (location_id, feature_id, is_primary) values
  ('a5310000-0000-4000-8000-0000000000c0', 'a5310000-0000-4000-8000-0000000000e1', true);

create function pg_temp.as_user(p_id uuid) returns void
language sql as $$
  select set_config('request.jwt.claims', json_build_object('sub', p_id, 'role', 'authenticated')::text, true)
$$;


set local role authenticated;

select pg_temp.as_user('a5310000-0000-4000-8000-000000000001');
select lives_ok(
  $$ insert into public.locations (venue_id, location_type_id, name)
     values ('a5310000-0000-4000-8000-0000000000aa', 'a5310000-0000-4000-8000-0000000000d1', 'Lobi') $$,
  'Hanya lokasi: menambah lokasi diterima');
select lives_ok(
  $$ update public.locations set description = 'Lantai dasar'
     where id = 'a5310000-0000-4000-8000-0000000000c0' $$,
  'Hanya lokasi: mengubah lokasi diterima');
select throws_ok(
  $$ insert into public.features (venue_id, floor_id, kind, geom)
     values ('a5310000-0000-4000-8000-0000000000aa', 'a5310000-0000-4000-8000-0000000000f1',
             'corridor', 'SRID=4326;POLYGON((106.8002 -6.1002, 106.8003 -6.1002, 106.8003 -6.1003, 106.8002 -6.1002))') $$,
  '42501', 'Akun Anda tidak diberi izin modul Peta.',
  'Hanya lokasi: menambah fitur peta ditolak server');
select throws_ok(
  $$ update public.features set unit_code = 'U-9'
     where id = 'a5310000-0000-4000-8000-0000000000e1' $$,
  '42501', null, 'Hanya lokasi: mengubah fitur peta ditolak server');
select throws_ok(
  $$ delete from public.features where id = 'a5310000-0000-4000-8000-0000000000e1' $$,
  '42501', null, 'Hanya lokasi: menghapus fitur peta ditolak server');
select throws_ok(
  $$ insert into public.nav_nodes (venue_id, floor_id, geom)
     values ('a5310000-0000-4000-8000-0000000000aa', 'a5310000-0000-4000-8000-0000000000f1',
             'SRID=4326;POINT(106.80001 -6.10001)') $$,
  '42501', 'Akun Anda tidak diberi izin modul Rute.',
  'Hanya lokasi: menambah titik jalur ditolak server');
select throws_ok(
  $$ select * from public.acquire_edit_lock('a5310000-0000-4000-8000-0000000000f2') $$,
  '42501', null, 'Hanya lokasi: tidak bisa mengambil kunci lantai');

select pg_temp.as_user('a5310000-0000-4000-8000-000000000002');
select lives_ok(
  $$ select * from public.acquire_edit_lock('a5310000-0000-4000-8000-0000000000f1') $$,
  'Hanya peta: mengambil kunci lantai diterima');
select lives_ok(
  $$ insert into public.features (venue_id, floor_id, kind, geom)
     values ('a5310000-0000-4000-8000-0000000000aa', 'a5310000-0000-4000-8000-0000000000f1',
             'corridor', 'SRID=4326;POLYGON((106.8002 -6.1002, 106.8003 -6.1002, 106.8003 -6.1003, 106.8002 -6.1002))') $$,
  'Hanya peta: menambah fitur diterima');
select throws_ok(
  $$ insert into public.nav_nodes (venue_id, floor_id, geom)
     values ('a5310000-0000-4000-8000-0000000000aa', 'a5310000-0000-4000-8000-0000000000f1',
             'SRID=4326;POINT(106.80001 -6.10001)') $$,
  '42501', null, 'Hanya peta: graf jalur tetap ditolak');
select throws_ok(
  $$ update public.locations set description = 'Diubah'
     where id = 'a5310000-0000-4000-8000-0000000000c0' $$,
  '42501', 'Akun Anda tidak diberi izin modul Lokasi.', 'Hanya peta: mengubah lokasi ditolak');
select lives_ok(
  $$ delete from public.features where id = 'a5310000-0000-4000-8000-0000000000e1' $$,
  'Hanya peta: menghapus unit tetap melepas tautan lokasinya lewat cascade');
reset role;
select is(
  (select count(*)::int from public.location_units
   where location_id = 'a5310000-0000-4000-8000-0000000000c0'),
  0, 'Tautan unit ikut terhapus walau pengguna tidak berizin Lokasi');
set local role authenticated;

select pg_temp.as_user('a5310000-0000-4000-8000-000000000003');
select lives_ok(
  $$ insert into public.nav_nodes (venue_id, floor_id, geom)
     values ('a5310000-0000-4000-8000-0000000000aa', 'a5310000-0000-4000-8000-0000000000f2',
             'SRID=4326;POINT(106.80001 -6.10001)') $$,
  'Editor tanpa batasan tetap mengikuti role');

select pg_temp.as_user('a5310000-0000-4000-8000-000000000004');
select throws_ok(
  $$ insert into public.closures (venue_id, reason, starts_at)
     values ('a5310000-0000-4000-8000-0000000000aa', 'Uji', now()) $$,
  '42501', 'Akun Anda tidak diberi izin modul Penutupan.',
  'Operator tanpa izin Penutupan ditolak');

select pg_temp.as_user('a5310000-0000-4000-8000-000000000005');
select throws_ok(
  $$ select * from public.publish_begin('a5310000-0000-4000-8000-0000000000aa') $$,
  '42501', 'Akun Anda tidak diberi izin modul Publish.', 'Admin tanpa izin Publish ditolak');

select pg_temp.as_user('a5310000-0000-4000-8000-000000000006');
select throws_ok(
  $$ select public.user_invite_check('editor') $$,
  '42501', 'Akun Anda tidak diberi izin modul Pengguna.',
  'Admin venue tanpa izin Pengguna tidak bisa mengundang');

select pg_temp.as_user('a5310000-0000-4000-8000-000000000005');
update public.profiles set module_permissions = array['map']
where user_id = 'a5310000-0000-4000-8000-000000000001';
select pg_temp.as_user('a5310000-0000-4000-8000-000000000001');
update public.profiles set module_permissions = null
where user_id = 'a5310000-0000-4000-8000-000000000001';
reset role;
select is(
  (select module_permissions from public.profiles
   where user_id = 'a5310000-0000-4000-8000-000000000001'),
  array['locations'], 'Hanya Super Admin yang bisa mengubah izin granular');
set local role authenticated;

select pg_temp.as_user('a5310000-0000-4000-8000-0000000000c1');
select throws_ok(
  $$ update public.profiles set module_permissions = array['publish']
     where user_id = 'a5310000-0000-4000-8000-000000000007' $$,
  'IM422', 'Role ini tidak bisa diberi izin modul: Publish.',
  'Viewer diberi izin Publish ditolak saat disimpan');
select throws_ok(
  $$ update public.profiles set module_permissions = array['closures']
     where user_id = 'a5310000-0000-4000-8000-000000000001' $$,
  'IM422', null, 'Editor tidak bisa diberi izin Penutupan');
select throws_ok(
  $$ update public.profiles set module_permissions = array['gudang']
     where user_id = 'a5310000-0000-4000-8000-000000000001' $$,
  'IM422', null, 'Modul tak dikenal ditolak');
select throws_ok(
  $$ update public.profiles set module_permissions = array['map']
     where user_id = 'a5310000-0000-4000-8000-0000000000c1' $$,
  'IM422', 'Super Admin selalu memegang semua modul.', 'Super Admin tidak bisa dibatasi');
select lives_ok(
  $$ update public.profiles set module_permissions = array['routes', 'map', 'map']
     where user_id = 'a5310000-0000-4000-8000-000000000001' $$,
  'Super Admin mengubah izin granular');
select is(
  (select module_permissions from public.profiles
   where user_id = 'a5310000-0000-4000-8000-000000000001'),
  array['map', 'routes'], 'Izin disimpan tanpa duplikat, berurutan');
select is(
  (select details from public.audit_events
   where action = 'permissions_changed' and entity_id = 'a5310000-0000-4000-8000-000000000001'),
  '{"from": ["locations"], "to": ["map", "routes"]}'::jsonb,
  'Perubahan izin tercatat di audit beserta nilai sebelum dan sesudah');

update public.profiles set module_permissions = array['locations', 'map']
where user_id = 'a5310000-0000-4000-8000-000000000003';
update public.profiles set role = 'operator'
where user_id = 'a5310000-0000-4000-8000-000000000003';
select is(
  (select module_permissions from public.profiles
   where user_id = 'a5310000-0000-4000-8000-000000000003'),
  array[]::text[], 'Turun role memangkas izin yang melebihi role baru');
update public.profiles set role = 'super_admin'
where user_id = 'a5310000-0000-4000-8000-000000000003';
select is(
  (select module_permissions from public.profiles
   where user_id = 'a5310000-0000-4000-8000-000000000003'),
  null, 'Naik ke Super Admin menghapus batasan');

update public.profiles set module_permissions = array['locations']
where user_id = 'a5310000-0000-4000-8000-000000000002';
select pg_temp.as_user('a5310000-0000-4000-8000-000000000002');
select throws_ok(
  $$ insert into public.features (venue_id, floor_id, kind, geom)
     values ('a5310000-0000-4000-8000-0000000000aa', 'a5310000-0000-4000-8000-0000000000f1',
             'corridor', 'SRID=4326;POLYGON((106.8002 -6.1002, 106.8003 -6.1002, 106.8003 -6.1003, 106.8002 -6.1002))') $$,
  '42501', null, 'Izin yang dicabut langsung berlaku di sesi yang sama');

reset role;
select set_config('request.jwt.claims', '', true);
select lives_ok(
  $$ insert into public.features (venue_id, floor_id, kind, geom)
     values ('a5310000-0000-4000-8000-0000000000aa', 'a5310000-0000-4000-8000-0000000000f2',
             'corridor', 'SRID=4326;POLYGON((106.8002 -6.1002, 106.8003 -6.1002, 106.8003 -6.1003, 106.8002 -6.1002))') $$,
  'Proses server tanpa pengguna tidak dibatasi izin granular');
select ok(
  (select count(*) = 18 from pg_trigger where tgname like '%\_require\_module' and tgname <> 'edit_locks_require_module'),
  'Semua tabel modul dijaga trigger izin');

select * from finish();
rollback;
