begin;
create extension if not exists pgtap with schema extensions;
delete from app.server_settings where key in ('hosting_mode', 'trial_capacity');

select plan(26);

insert into auth.users (id, email) values
  ('a5320000-0000-4000-8000-000000000001', 'editor@audit.test'),
  ('a5320000-0000-4000-8000-0000000000c1', 'super@audit.test');
insert into public.profiles (user_id, full_name, email, role, all_venues) values
  ('a5320000-0000-4000-8000-000000000001', 'Editor Audit', 'editor@audit.test', 'editor', true),
  ('a5320000-0000-4000-8000-0000000000c1', 'Super Audit', 'super@audit.test', 'super_admin', true);

insert into public.venues (id, name) values
  ('a5320000-0000-4000-8000-0000000000aa', 'Venue Audit');
insert into public.buildings (id, venue_id, name, code) values
  ('a5320000-0000-4000-8000-0000000000b1', 'a5320000-0000-4000-8000-0000000000aa', 'Gedung', 'G');
insert into public.floors (id, venue_id, building_id, name, level) values
  ('a5320000-0000-4000-8000-0000000000f1', 'a5320000-0000-4000-8000-0000000000aa',
   'a5320000-0000-4000-8000-0000000000b1', 'GF', 0);
insert into public.location_types (id, venue_id, name) values
  ('a5320000-0000-4000-8000-0000000000d1', 'a5320000-0000-4000-8000-0000000000aa', 'Ruang');
insert into public.categories (id, location_type_id, name) values
  ('a5320000-0000-4000-8000-0000000000d2', 'a5320000-0000-4000-8000-0000000000d1', 'Rapat');
insert into public.features (id, venue_id, floor_id, kind, geom, unit_code) values
  ('a5320000-0000-4000-8000-0000000000e1', 'a5320000-0000-4000-8000-0000000000aa',
   'a5320000-0000-4000-8000-0000000000f1', 'unit',
   'SRID=4326;POLYGON((106.8 -6.1, 106.8001 -6.1, 106.8001 -6.1001, 106.8 -6.1))', 'U-1');
delete from public.audit_events;

select is(
  (select count(*)::int from public.audit_events where action like 'data_%'),
  0, 'Perubahan tanpa pengguna (seed, job sistem) tidak dicatat sebagai perubahan data');

create function pg_temp.as_user(p_id uuid) returns void
language sql as $$
  select set_config('request.jwt.claims', json_build_object('sub', p_id, 'role', 'authenticated')::text, true)
$$;

create function pg_temp.last_event(p_table text) returns public.audit_events
language sql as $$
  select e.* from public.audit_events e
  where e.details ->> 'table' = p_table order by e.id desc limit 1
$$;

set local role authenticated;
select pg_temp.as_user('a5320000-0000-4000-8000-000000000001');

insert into public.locations (id, venue_id, location_type_id, name, status) values
  ('a5320000-0000-4000-8000-0000000000c0', 'a5320000-0000-4000-8000-0000000000aa',
   'a5320000-0000-4000-8000-0000000000d1', 'Lobi', 'active');

reset role;
select results_eq(
  $$ select action, module, entity, entity_id::text, user_id::text, details ->> 'label',
            details #> '{changes,name}', details -> 'venue_id'
     from pg_temp.last_event('locations') $$,
  $$ values ('data_created', 'locations', 'locations', 'a5320000-0000-4000-8000-0000000000c0',
             'a5320000-0000-4000-8000-000000000001', 'Lobi',
             '{"from": null, "to": "Lobi"}'::jsonb, '"a5320000-0000-4000-8000-0000000000aa"'::jsonb) $$,
  'Tambah lokasi: pelaku, modul, sasaran, dan nilai sesudah dicatat');
select ok(
  not ((select details -> 'changes' from pg_temp.last_event('locations')) ?| array['created_at', 'updated_at', 'description']),
  'Kolom waktu dan kolom kosong tidak ikut dicatat saat tambah');

set local role authenticated;
select pg_temp.as_user('a5320000-0000-4000-8000-000000000001');
update public.locations set description = 'Dekat pintu utama', status = 'inactive_temporary'
  where id = 'a5320000-0000-4000-8000-0000000000c0';
reset role;
select is(
  (select details -> 'changes' from pg_temp.last_event('locations')),
  '{"description": {"from": null, "to": "Dekat pintu utama"}, "status": {"from": "active", "to": "inactive_temporary"}}'::jsonb,
  'Ubah lokasi: hanya kolom yang berubah, dengan nilai sebelum dan sesudah');
select is((select action from pg_temp.last_event('locations')), 'data_updated', 'Aksi data_updated');

set local role authenticated;
select pg_temp.as_user('a5320000-0000-4000-8000-000000000001');
update public.locations set name = name where id = 'a5320000-0000-4000-8000-0000000000c0';
reset role;
select is(
  (select count(*)::int from public.audit_events where details ->> 'table' = 'locations'),
  2, 'Simpan tanpa perubahan nilai tidak menambah catatan');

set local role authenticated;
select pg_temp.as_user('a5320000-0000-4000-8000-000000000001');
update public.locations set description = repeat('panjang ', 100)
  where id = 'a5320000-0000-4000-8000-0000000000c0';
reset role;
select ok(
  length((select details #>> '{changes,description,to}' from pg_temp.last_event('locations'))) <= 281,
  'Nilai panjang dipangkas agar catatan tetap ringkas');

set local role authenticated;
select pg_temp.as_user('a5320000-0000-4000-8000-000000000001');
insert into public.location_categories (location_id, category_id) values
  ('a5320000-0000-4000-8000-0000000000c0', 'a5320000-0000-4000-8000-0000000000d2');
insert into public.location_units (location_id, feature_id, is_primary) values
  ('a5320000-0000-4000-8000-0000000000c0', 'a5320000-0000-4000-8000-0000000000e1', true);
reset role;
select results_eq(
  $$ select entity_id::text, details ->> 'label', details #>> '{changes,category_id,to}'
     from pg_temp.last_event('location_categories') $$,
  $$ values ('a5320000-0000-4000-8000-0000000000c0', 'Lobi', 'a5320000-0000-4000-8000-0000000000d2') $$,
  'Tabel penghubung dicatat atas nama lokasi induknya');

set local role authenticated;
select pg_temp.as_user('a5320000-0000-4000-8000-000000000001');
update public.features
  set geom = 'SRID=4326;POLYGON((106.8 -6.1, 106.8002 -6.1, 106.8002 -6.1002, 106.8 -6.1))'
  where id = 'a5320000-0000-4000-8000-0000000000e1';
reset role;
select results_eq(
  $$ select module, entity_id::text, details ->> 'label', details #> '{changes,geom}'
     from pg_temp.last_event('features') $$,
  $$ values ('map', 'a5320000-0000-4000-8000-0000000000e1', 'U-1',
             '{"from": "(geometri Polygon)", "to": "(geometri Polygon)"}'::jsonb) $$,
  'Ubah bentuk unit: modul Peta, geometri diringkas');
select is(
  (select array_agg(k order by k) from jsonb_object_keys(
     (select details -> 'changes' from pg_temp.last_event('features'))) k),
  array['geom'], 'Kolom waktu dan pengubah tidak ikut dicatat saat ubah');

set local role authenticated;
select pg_temp.as_user('a5320000-0000-4000-8000-000000000001');
delete from public.locations where id = 'a5320000-0000-4000-8000-0000000000c0';
reset role;
select results_eq(
  $$ select action, details #> '{changes,name}', details #> '{changes,status}'
     from pg_temp.last_event('locations') $$,
  $$ values ('data_deleted', '{"from": "Lobi", "to": null}'::jsonb, '{"from": "inactive_temporary", "to": null}'::jsonb) $$,
  'Hapus lokasi: nilai sebelum dicatat');
select is(
  (select count(*)::int from public.audit_events
    where details ->> 'table' in ('location_units', 'location_categories') and action = 'data_deleted'),
  0, 'Baris turunan yang ikut terhapus (cascade) tidak dicatat terpisah');

set local role authenticated;
select pg_temp.as_user('a5320000-0000-4000-8000-0000000000c1');
update public.venues set name = 'Venue Audit Baru' where id = 'a5320000-0000-4000-8000-0000000000aa';
update public.floors set name = 'Lantai Dasar' where id = 'a5320000-0000-4000-8000-0000000000f1';
insert into public.nav_nodes (id, venue_id, floor_id, geom, role) values
  ('a5320000-0000-4000-8000-0000000000a1', 'a5320000-0000-4000-8000-0000000000aa',
   'a5320000-0000-4000-8000-0000000000f1', 'SRID=4326;POINT(106.80005 -6.10005)', 'path');
insert into public.closures (venue_id, feature_id, reason, starts_at) values
  ('a5320000-0000-4000-8000-0000000000aa', 'a5320000-0000-4000-8000-0000000000e1',
   'Renovasi', now());
insert into public.origin_points (venue_id, floor_id, name, geom) values
  ('a5320000-0000-4000-8000-0000000000aa', 'a5320000-0000-4000-8000-0000000000f1',
   'Pintu Utara', 'SRID=4326;POINT(106.80005 -6.10005)');
insert into public.facility_types (venue_id, name) values
  ('a5320000-0000-4000-8000-0000000000aa', 'Toilet');
update public.profiles set full_name = 'Editor Audit Baru'
  where user_id = 'a5320000-0000-4000-8000-000000000001';
update public.profiles set role = 'viewer'
  where user_id = 'a5320000-0000-4000-8000-000000000001';
reset role;

select results_eq(
  $$ select distinct module from public.audit_events where action like 'data_%' order by 1 $$,
  $$ values ('closures'), ('locations'), ('map'), ('origin_points'), ('routes'), ('settings'),
            ('users'), ('venues') $$,
  'Perubahan di setiap modul tercatat dengan modulnya');
select results_eq(
  $$ select details ->> 'label', details #> '{changes,name}' from pg_temp.last_event('floors') $$,
  $$ values ('Lantai Dasar', '{"from": "GF", "to": "Lantai Dasar"}'::jsonb) $$,
  'Ubah nama lantai: nilai sebelum dan sesudah');
select results_eq(
  $$ select details ->> 'label' from pg_temp.last_event('nav_nodes') $$,
  $$ values ('Lantai Dasar') $$,
  'Simpul jalur tanpa nama diberi label lantainya');
select results_eq(
  $$ select entity, entity_id::text, details -> 'changes' from pg_temp.last_event('profiles') $$,
  $$ values ('user', 'a5320000-0000-4000-8000-000000000001',
             '{"full_name": {"from": "Editor Audit", "to": "Editor Audit Baru"}}'::jsonb) $$,
  'Ubah nama pengguna: sasaran pengguna, role tidak dicatat dua kali');
select is(
  (select count(*)::int from public.audit_events
    where action = 'role_changed' and entity_id = 'a5320000-0000-4000-8000-000000000001'),
  1, 'Perubahan role tetap tercatat sebagai Role diubah');

select is(
  (select count(*)::int from pg_trigger where tgname like '%\_audit' and not tgisinternal
     and tgfoid = 'app.audit_row_change'::regproc),
  29, 'Semua tabel modul yang bisa diubah memiliki trigger audit');

insert into public.audit_events (action) values ('login');
select is(
  (select module from public.audit_events order by id desc limit 1),
  'security', 'Peristiwa lama diberi modul otomatis');
select is(
  (select count(*)::int from public.audit_events where module is null),
  0, 'Semua peristiwa yang ada memiliki modul');

set local role authenticated;
select pg_temp.as_user('a5320000-0000-4000-8000-0000000000c1');
select is(
  (select array_agg(distinct module order by module)
     from public.search_audit_events(p_modules => array['routes', 'closures'])),
  array['closures', 'routes'], 'Filter modul di pencarian server');
select ok(
  exists (select 1 from public.search_audit_events(p_query => 'pintu utama')),
  'Kata kunci menemukan nilai yang diubah');
select is(
  (select count(*)::int from public.search_audit_events(
     p_query => 'renovasi', p_modules => array['locations'])),
  0, 'Kata kunci dan filter modul digabung');
reset role;

set local role authenticated;
select pg_temp.as_user('a5320000-0000-4000-8000-0000000000c1');
select is_empty(
  $$ update public.audit_events set details = '{}' returning id $$,
  'Catatan audit tidak bisa diubah, bahkan oleh Super Admin');
reset role;

update public.audit_events set occurred_at = '2026-01-01 00:00+00'
  where details ->> 'table' = 'locations';
update public.system_settings set audit_retention_days = 30;
select is(
  app.purge_audit_events('2026-11-29 00:00+00'),
  4, 'Retensi 30 hari (job dengan waktu palsu) menghapus perubahan data yang lama');
select is(
  (select count(*)::int from public.audit_events where details ->> 'table' = 'floors'),
  1, 'Perubahan yang masih dalam masa simpan tetap ada');

select * from finish();
rollback;
