-- Pairing, heartbeat, dan reload perangkat Info Point (T-561a, TC-DEV-01, TC-SEC-77).
begin;
create extension if not exists pgtap with schema extensions;

select plan(30);

-- Venue uji mewakili instalasi lama (pairing tidak wajib); venue baru memakai bawaan.
insert into public.venues (id, name, info_point_pairing_required) values
  ('a5610000-0000-4000-8000-000000000001', 'Venue Perangkat', false),
  ('a5610000-0000-4000-8000-000000000002', 'Venue Lain', false);
insert into public.venues (id, name) values ('a5610000-0000-4000-8000-000000000003', 'Venue Baru');
insert into auth.users (id, email) values
  ('e5610000-0000-4000-8000-000000000001', 'super@perangkat.test'),
  ('e5610000-0000-4000-8000-000000000002', 'admin@perangkat.test'),
  ('e5610000-0000-4000-8000-000000000003', 'editor@perangkat.test'),
  ('e5610000-0000-4000-8000-000000000004', 'operator@perangkat.test'),
  ('e5610000-0000-4000-8000-000000000005', 'viewer@perangkat.test'),
  ('e5610000-0000-4000-8000-000000000006', 'admin-lain@perangkat.test');
insert into public.profiles (user_id, full_name, email, role, all_venues) values
  ('e5610000-0000-4000-8000-000000000001', 'Super', 'super@perangkat.test', 'super_admin', true),
  ('e5610000-0000-4000-8000-000000000002', 'Admin', 'admin@perangkat.test', 'admin', false),
  ('e5610000-0000-4000-8000-000000000003', 'Editor', 'editor@perangkat.test', 'editor', false),
  ('e5610000-0000-4000-8000-000000000004', 'Operator', 'operator@perangkat.test', 'operator', false),
  ('e5610000-0000-4000-8000-000000000005', 'Viewer', 'viewer@perangkat.test', 'viewer', false),
  ('e5610000-0000-4000-8000-000000000006', 'Admin Lain', 'admin-lain@perangkat.test', 'admin', false);
insert into public.venue_members (venue_id, user_id) values
  ('a5610000-0000-4000-8000-000000000001', 'e5610000-0000-4000-8000-000000000002'),
  ('a5610000-0000-4000-8000-000000000001', 'e5610000-0000-4000-8000-000000000003'),
  ('a5610000-0000-4000-8000-000000000001', 'e5610000-0000-4000-8000-000000000004'),
  ('a5610000-0000-4000-8000-000000000001', 'e5610000-0000-4000-8000-000000000005'),
  ('a5610000-0000-4000-8000-000000000002', 'e5610000-0000-4000-8000-000000000006');
insert into public.buildings (id, venue_id, name, code) values
  ('b5610000-0000-4000-8000-000000000001', 'a5610000-0000-4000-8000-000000000001', 'Gedung', 'G');
insert into public.floors (id, venue_id, building_id, name, level) values
  ('c5610000-0000-4000-8000-000000000001', 'a5610000-0000-4000-8000-000000000001',
   'b5610000-0000-4000-8000-000000000001', 'GF', 0);
insert into public.info_points (id, venue_id, floor_id, code, name, geom) values
  ('d5610000-0000-4000-8000-000000000001', 'a5610000-0000-4000-8000-000000000001',
   'c5610000-0000-4000-8000-000000000001', 'IP-LOBI', 'Info Point Lobi',
   extensions.st_setsrid(extensions.st_makepoint(106.8, -6.2), 4326)),
  ('d5610000-0000-4000-8000-000000000002', 'a5610000-0000-4000-8000-000000000001',
   'c5610000-0000-4000-8000-000000000001', 'IP-TIMUR', 'Info Point Timur',
   extensions.st_setsrid(extensions.st_makepoint(106.8001, -6.2), 4326));

create function pg_temp.as_user(p_id uuid) returns void
language sql as $$
  select set_config('request.jwt.claims', json_build_object('sub', p_id, 'role', 'authenticated')::text, true)
$$;
create function pg_temp.as_anon() returns void
language sql as $$ select set_config('request.jwt.claims', '{"role":"anon"}', true) $$;
create temp table codes (label text primary key, code text);
create temp table tokens (label text primary key, token text);
grant all on codes, tokens to authenticated, anon;

select is(
  (select info_point_pairing_required from public.venues
   where id = 'a5610000-0000-4000-8000-000000000003'),
  true, 'venue baru mewajibkan pairing (T-561b); venue lama diisi mati oleh migrasi 0081');

-- Kode pairing: hanya Admin/Super Admin venue itu.
set local role authenticated;
select pg_temp.as_user('e5610000-0000-4000-8000-000000000003');
select throws_ok(
  $$ select public.create_info_point_pairing_code('d5610000-0000-4000-8000-000000000001') $$,
  '42501', null, 'Editor tidak bisa membuat kode pairing');
select pg_temp.as_user('e5610000-0000-4000-8000-000000000004');
select throws_ok(
  $$ select public.create_info_point_pairing_code('d5610000-0000-4000-8000-000000000001') $$,
  '42501', null, 'Operator tidak bisa membuat kode pairing');
select pg_temp.as_user('e5610000-0000-4000-8000-000000000005');
select throws_ok(
  $$ select public.create_info_point_pairing_code('d5610000-0000-4000-8000-000000000001') $$,
  '42501', null, 'Viewer tidak bisa membuat kode pairing');
select pg_temp.as_user('e5610000-0000-4000-8000-000000000006');
select throws_ok(
  $$ select public.create_info_point_pairing_code('d5610000-0000-4000-8000-000000000001') $$,
  '42501', null, 'Admin venue lain tidak bisa membuat kode pairing');
select throws_ok(
  $$ select public.request_info_point_reload('a5610000-0000-4000-8000-000000000001') $$,
  '42501', null, 'Admin venue lain tidak bisa meminta reload');

select pg_temp.as_user('e5610000-0000-4000-8000-000000000002');
insert into codes select 'pertama', code
  from public.create_info_point_pairing_code('d5610000-0000-4000-8000-000000000001');
insert into codes select 'kedua', code
  from public.create_info_point_pairing_code('d5610000-0000-4000-8000-000000000001');
select ok(
  (select code ~ '^[A-HJKMNP-Z2-9]{8}$' from codes where label = 'kedua'),
  'kode 8 karakter tanpa huruf/angka yang mirip');
select pg_temp.as_user('e5610000-0000-4000-8000-000000000001');
insert into codes select 'super', code
  from public.create_info_point_pairing_code('d5610000-0000-4000-8000-000000000002');
select is((select count(*)::int from codes where label = 'super'), 1,
  'Super Admin membuat kode pairing');

-- Tabel token dan kode tidak terbaca langsung oleh siapa pun.
select throws_ok($$ select * from public.info_point_devices $$, '42501', null,
  'pengguna login tidak membaca token perangkat');
reset role;
set local role anon;
select pg_temp.as_anon();
select throws_ok($$ select * from public.info_point_pairing_codes $$, '42501', null,
  'anon tidak membaca kode pairing');

-- Pairing oleh perangkat (anon).
select throws_ok(
  $$ select * from public.pair_info_point('SALAH123') $$,
  'IM422', 'Kode pairing salah atau sudah kedaluwarsa. Minta kode baru di Admin.',
  'kode salah ditolak dengan pesan');
select throws_ok(
  format($$ select * from public.pair_info_point(%L) $$, (select code from codes where label = 'pertama')),
  'IM422', null, 'kode lama dibatalkan saat kode baru dibuat');
insert into tokens select 'lobi', token from public.pair_info_point(
  (select lower(left(code, 4) || '-' || right(code, 4)) from codes where label = 'kedua'));
select ok((select token ~ '^[0-9a-f]{64}$' from tokens where label = 'lobi'),
  'kode (huruf kecil, dengan tanda hubung) ditukar dengan token perangkat');
select throws_ok(
  format($$ select * from public.pair_info_point(%L) $$, (select code from codes where label = 'kedua')),
  'IM422', null, 'kode yang sudah dipakai ditolak');

-- Kode kedaluwarsa.
reset role;
insert into public.info_point_pairing_codes (code_hash, info_point_id, expires_at)
values (app.info_point_hash('LAMA2345'), 'd5610000-0000-4000-8000-000000000002', now() - interval '1 second');
set local role anon;
select pg_temp.as_anon();
select throws_ok($$ select * from public.pair_info_point('LAMA2345') $$, 'IM422', null,
  'kode kedaluwarsa ditolak');

-- Heartbeat.
select results_eq(
  format($$ select status from public.info_point_heartbeat(
    'a5610000-0000-4000-8000-000000000001', 'IP-LOBI', %L, 7) $$,
    (select token from tokens where label = 'lobi')),
  $$ values ('paired') $$, 'perangkat bertoken tercatat');
select results_eq(
  $$ select status from public.info_point_heartbeat(
    'a5610000-0000-4000-8000-000000000001', 'IP-LOBI', 'token-palsu', 7) $$,
  $$ values ('open') $$, 'token palsu di venue tanpa wajib pairing: terbuka, tidak tercatat');
select results_eq(
  $$ select status from public.info_point_heartbeat(
    'a5610000-0000-4000-8000-000000000001', 'TIDAK-ADA', null, 7) $$,
  $$ values ('unknown') $$, 'kode Info Point yang tidak ada');
reset role;
select is(
  (select row(loaded_version, last_heartbeat_at is not null, paired_at is not null)::text
   from public.info_points where id = 'd5610000-0000-4000-8000-000000000001'),
  '(7,t,t)', 'heartbeat menyimpan versi peta dan waktu terakhir aktif');
update public.venues set info_point_pairing_required = true
where id = 'a5610000-0000-4000-8000-000000000001';
set local role anon;
select pg_temp.as_anon();
select results_eq(
  $$ select status from public.info_point_heartbeat(
    'a5610000-0000-4000-8000-000000000001', 'IP-TIMUR', null, 7) $$,
  $$ values ('pairing_required') $$, 'venue mewajibkan pairing: perangkat tanpa token diminta pairing');

-- Reload jarak jauh.
reset role;
set local role authenticated;
select pg_temp.as_user('e5610000-0000-4000-8000-000000000003');
select throws_ok(
  $$ select public.request_info_point_reload('a5610000-0000-4000-8000-000000000001') $$,
  '42501', null, 'Editor tidak bisa meminta reload');
select pg_temp.as_user('e5610000-0000-4000-8000-000000000002');
select is(
  public.request_info_point_reload('a5610000-0000-4000-8000-000000000001',
    'd5610000-0000-4000-8000-000000000001'),
  1, 'Admin meminta reload satu Info Point');
select is(
  public.request_info_point_reload('a5610000-0000-4000-8000-000000000001'), 2,
  'Admin meminta reload semua Info Point venue');
reset role;
set local role anon;
select pg_temp.as_anon();
select ok(
  (select reload_requested_at is not null from public.info_point_heartbeat(
    'a5610000-0000-4000-8000-000000000001', 'IP-LOBI', (select token from tokens where label = 'lobi'), 7)),
  'heartbeat perangkat membawa permintaan reload');
reset role;
select is(
  (select array_agg(action order by action) from (
     select distinct action from public.audit_events
     where entity = 'info_points' and entity_id = 'd5610000-0000-4000-8000-000000000001') a),
  array['info_point_paired', 'info_point_reload'],
  'pairing dan reload tercatat di audit (tanpa catatan perubahan data per heartbeat)');
select is(
  (select distinct module from public.audit_events where action = 'info_point_reload'),
  'map', 'aksi perangkat masuk modul Peta');

-- Pairing ulang menggantikan token lama; cabut membuat token tidak berlaku.
set local role authenticated;
select pg_temp.as_user('e5610000-0000-4000-8000-000000000002');
insert into codes select 'ulang', code
  from public.create_info_point_pairing_code('d5610000-0000-4000-8000-000000000001');
reset role;
set local role anon;
select pg_temp.as_anon();
insert into tokens select 'baru', token
  from public.pair_info_point((select code from codes where label = 'ulang'));
select results_eq(
  format($$ select status from public.info_point_heartbeat(
    'a5610000-0000-4000-8000-000000000001', 'IP-LOBI', %L, 7) $$,
    (select token from tokens where label = 'lobi')),
  $$ values ('pairing_required') $$, 'token lama tidak berlaku setelah pairing ulang');
reset role;
set local role authenticated;
select pg_temp.as_user('e5610000-0000-4000-8000-000000000002');
select lives_ok(
  $$ select public.revoke_info_point_device('d5610000-0000-4000-8000-000000000001') $$,
  'Admin mencabut perangkat');
reset role;
set local role anon;
select pg_temp.as_anon();
select results_eq(
  format($$ select status from public.info_point_heartbeat(
    'a5610000-0000-4000-8000-000000000001', 'IP-LOBI', %L, 7) $$,
    (select token from tokens where label = 'baru')),
  $$ values ('pairing_required') $$, 'token perangkat yang dicabut tidak berlaku');
reset role;
select is(
  (select paired_at from public.info_points where id = 'd5610000-0000-4000-8000-000000000001'),
  null, 'Info Point yang dicabut tampil belum di-pairing');

select * from finish();
rollback;
