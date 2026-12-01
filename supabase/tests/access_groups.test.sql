-- Jalur terbatas (T-557a): kelompok akses, anggota, penanda elemen, dan bucket restricted-graphs.
begin;
create extension if not exists pgtap with schema extensions;

select plan(24);

insert into public.venues (id, name) values
  ('a5570000-0000-4000-8000-000000000001', 'Venue Jalur Terbatas'),
  ('a5570000-0000-4000-8000-000000000002', 'Venue Lain');
insert into auth.users (id, email) values
  ('e5570000-0000-4000-8000-000000000001', 'admin@terbatas.test'),
  ('e5570000-0000-4000-8000-000000000002', 'staf@terbatas.test'),
  ('e5570000-0000-4000-8000-000000000003', 'umum@terbatas.test'),
  ('e5570000-0000-4000-8000-000000000004', 'luar@terbatas.test'),
  ('e5570000-0000-4000-8000-000000000005', 'editor@terbatas.test'),
  ('e5570000-0000-4000-8000-000000000006', 'operator@terbatas.test'),
  ('e5570000-0000-4000-8000-000000000007', 'super@terbatas.test');
insert into public.profiles (user_id, full_name, email, role, all_venues) values
  ('e5570000-0000-4000-8000-000000000001', 'Admin', 'admin@terbatas.test', 'admin', false),
  ('e5570000-0000-4000-8000-000000000002', 'Staf', 'staf@terbatas.test', 'viewer', false),
  ('e5570000-0000-4000-8000-000000000003', 'Umum', 'umum@terbatas.test', 'viewer', false),
  ('e5570000-0000-4000-8000-000000000004', 'Luar', 'luar@terbatas.test', 'viewer', false),
  ('e5570000-0000-4000-8000-000000000005', 'Editor', 'editor@terbatas.test', 'editor', false),
  ('e5570000-0000-4000-8000-000000000006', 'Operator', 'operator@terbatas.test', 'operator', false),
  ('e5570000-0000-4000-8000-000000000007', 'Super', 'super@terbatas.test', 'super_admin', true);
insert into public.venue_members (venue_id, user_id) values
  ('a5570000-0000-4000-8000-000000000001', 'e5570000-0000-4000-8000-000000000001'),
  ('a5570000-0000-4000-8000-000000000001', 'e5570000-0000-4000-8000-000000000002'),
  ('a5570000-0000-4000-8000-000000000001', 'e5570000-0000-4000-8000-000000000003'),
  ('a5570000-0000-4000-8000-000000000001', 'e5570000-0000-4000-8000-000000000005'),
  ('a5570000-0000-4000-8000-000000000001', 'e5570000-0000-4000-8000-000000000006'),
  ('a5570000-0000-4000-8000-000000000002', 'e5570000-0000-4000-8000-000000000004');
insert into public.buildings (id, venue_id, name, code) values
  ('b5570000-0000-4000-8000-000000000001', 'a5570000-0000-4000-8000-000000000001', 'Gedung', 'G');
insert into public.floors (id, venue_id, building_id, name, level) values
  ('c5570000-0000-4000-8000-000000000001', 'a5570000-0000-4000-8000-000000000001',
   'b5570000-0000-4000-8000-000000000001', 'GF', 0);
insert into public.nav_nodes (id, venue_id, floor_id, geom) values
  ('d5570000-0000-4000-8000-000000000001', 'a5570000-0000-4000-8000-000000000001',
   'c5570000-0000-4000-8000-000000000001', extensions.st_setsrid(extensions.st_makepoint(106.8, -6.2), 4326)),
  ('d5570000-0000-4000-8000-000000000002', 'a5570000-0000-4000-8000-000000000001',
   'c5570000-0000-4000-8000-000000000001', extensions.st_setsrid(extensions.st_makepoint(106.8001, -6.2), 4326));
insert into public.nav_edges (id, venue_id, floor_id, from_node_id, to_node_id, length_m) values
  ('f5570000-0000-4000-8000-000000000001', 'a5570000-0000-4000-8000-000000000001',
   'c5570000-0000-4000-8000-000000000001', 'd5570000-0000-4000-8000-000000000001',
   'd5570000-0000-4000-8000-000000000002', 11);

create function pg_temp.as_user(p_id uuid) returns void
language sql as $$
  select set_config('request.jwt.claims', json_build_object('sub', p_id, 'role', 'authenticated')::text, true)
$$;

-- Graf versi 1 untuk kelompok Staf (dibuat di bawah) dan satu jalur yang tidak sah.
insert into public.access_groups (id, venue_id, name) values
  ('15570000-0000-4000-8000-000000000001', 'a5570000-0000-4000-8000-000000000001', 'Staf'),
  ('15570000-0000-4000-8000-000000000002', 'a5570000-0000-4000-8000-000000000001', 'Keamanan'),
  ('15570000-0000-4000-8000-000000000003', 'a5570000-0000-4000-8000-000000000002', 'Staf Lain');
insert into storage.objects (bucket_id, name) values
  ('restricted-graphs', 'a5570000-0000-4000-8000-000000000001/v1/15570000-0000-4000-8000-000000000001.json'),
  ('restricted-graphs', 'a5570000-0000-4000-8000-000000000001/v1/15570000-0000-4000-8000-000000000002.json'),
  ('restricted-graphs', 'a5570000-0000-4000-8000-000000000002/v1/15570000-0000-4000-8000-000000000001.json');

select is(
  (select public from storage.buckets where id = 'restricted-graphs'), false,
  'bucket restricted-graphs tidak publik');
select is(
  app.storage_venue('restricted-graphs',
    'a5570000-0000-4000-8000-000000000001/v1/15570000-0000-4000-8000-000000000001.json'),
  'a5570000-0000-4000-8000-000000000001'::uuid,
  'graf terbatas dihitung milik venue-nya (kuota)');

-- Data: penanda kelompok dan batasannya.
select throws_ok(
  $$ update public.nav_edges set access_group_id = '15570000-0000-4000-8000-000000000003'
     where id = 'f5570000-0000-4000-8000-000000000001' $$,
  'IM422', 'Kelompok akses bukan milik venue ini.', 'edge tidak bisa ditandai kelompok venue lain');
select lives_ok(
  $$ update public.nav_edges set access_group_id = '15570000-0000-4000-8000-000000000001'
     where id = 'f5570000-0000-4000-8000-000000000001' $$,
  'edge ditandai kelompok venue yang sama');
select throws_ok(
  $$ insert into public.features (venue_id, floor_id, kind, geom, unit_code, access_group_id)
     values ('a5570000-0000-4000-8000-000000000001', 'c5570000-0000-4000-8000-000000000001', 'unit',
       extensions.st_geomfromtext('POLYGON((106.8 -6.2,106.8001 -6.2,106.8001 -6.2001,106.8 -6.2))', 4326),
       'GF-01', '15570000-0000-4000-8000-000000000001') $$,
  '23514', null, 'unit tidak bisa dijadikan area terbatas');
select lives_ok(
  $$ insert into public.features (venue_id, floor_id, kind, geom, access_group_id)
     values ('a5570000-0000-4000-8000-000000000001', 'c5570000-0000-4000-8000-000000000001', 'corridor',
       extensions.st_geomfromtext('POLYGON((106.8 -6.2,106.8001 -6.2,106.8001 -6.2001,106.8 -6.2))', 4326),
       '15570000-0000-4000-8000-000000000001') $$,
  'koridor bisa dijadikan area terbatas');
select throws_ok(
  $$ delete from public.access_groups where id = '15570000-0000-4000-8000-000000000001' $$,
  '23503', null, 'kelompok yang masih menandai elemen tidak bisa dihapus');
select throws_ok(
  $$ insert into public.access_group_members (group_id, user_id)
     values ('15570000-0000-4000-8000-000000000001', 'e5570000-0000-4000-8000-000000000004') $$,
  'IM422', 'Pengguna ini tidak punya akses ke venue kelompok tersebut.',
  'pengguna tanpa akses venue tidak bisa jadi anggota');

insert into public.access_group_members (group_id, user_id) values
  ('15570000-0000-4000-8000-000000000001', 'e5570000-0000-4000-8000-000000000002');

-- Anon: tidak membaca apa pun.
set local role anon;
select set_config('request.jwt.claims', '{"role":"anon"}', true);
select throws_ok(
  $$ select count(*) from public.access_groups $$, '42501', null,
  'anon tidak membaca kelompok akses');
select is(
  (select count(*)::int from storage.objects where bucket_id = 'restricted-graphs'),
  0, 'anon tidak membaca graf terbatas');

reset role;
set local role authenticated;

-- Anggota kelompok Staf: hanya graf kelompoknya di venue itu.
select pg_temp.as_user('e5570000-0000-4000-8000-000000000002');
select is(
  (select array_agg(name order by name) from storage.objects where bucket_id = 'restricted-graphs'),
  array['a5570000-0000-4000-8000-000000000001/v1/15570000-0000-4000-8000-000000000001.json'],
  'anggota membaca graf kelompoknya saja (bukan kelompok lain, bukan jalur venue yang salah)');
select is(
  (select count(*)::int from public.access_group_members), 1,
  'staf venue membaca keanggotaan kelompok venue-nya');
select throws_ok(
  $$ insert into public.access_group_members (group_id, user_id)
     values ('15570000-0000-4000-8000-000000000002', 'e5570000-0000-4000-8000-000000000002') $$,
  '42501', null, 'Viewer tidak bisa menambah anggota');

-- Staf venue yang bukan anggota kelompok.
select pg_temp.as_user('e5570000-0000-4000-8000-000000000003');
select is(
  (select count(*)::int from storage.objects where bucket_id = 'restricted-graphs'),
  0, 'pengguna venue yang bukan anggota tidak membaca graf terbatas');
select is(
  (select count(*)::int from public.access_groups), 2,
  'staf venue membaca daftar kelompok venue-nya');

-- Pengguna venue lain.
select pg_temp.as_user('e5570000-0000-4000-8000-000000000004');
select is(
  (select count(*)::int from public.access_groups), 1,
  'pengguna venue lain hanya melihat kelompok venue-nya');
select is(
  (select count(*)::int from storage.objects where bucket_id = 'restricted-graphs'),
  0, 'pengguna venue lain tidak membaca graf terbatas');

-- Editor tidak mengelola kelompok; Admin venue mengelola.
select pg_temp.as_user('e5570000-0000-4000-8000-000000000005');
select throws_ok(
  $$ insert into public.access_groups (venue_id, name)
     values ('a5570000-0000-4000-8000-000000000001', 'Teknisi') $$,
  '42501', null, 'Editor tidak bisa membuat kelompok');

select pg_temp.as_user('e5570000-0000-4000-8000-000000000006');
select throws_ok(
  $$ insert into public.access_groups (venue_id, name)
     values ('a5570000-0000-4000-8000-000000000001', 'Teknisi') $$,
  '42501', null, 'Operator tidak bisa membuat kelompok');

select pg_temp.as_user('e5570000-0000-4000-8000-000000000007');
select lives_ok(
  $$ insert into public.access_group_members (group_id, user_id)
     values ('15570000-0000-4000-8000-000000000002', 'e5570000-0000-4000-8000-000000000003') $$,
  'Super Admin (semua venue) mengelola anggota kelompok');

select pg_temp.as_user('e5570000-0000-4000-8000-000000000001');
select lives_ok(
  $$ insert into public.access_groups (venue_id, name)
     values ('a5570000-0000-4000-8000-000000000001', 'Teknisi') $$,
  'Admin venue membuat kelompok');
select throws_ok(
  $$ insert into public.access_groups (venue_id, name)
     values ('a5570000-0000-4000-8000-000000000001', ' staf ') $$,
  '23505', null, 'nama kelompok unik per venue (tanpa beda huruf besar dan spasi)');

-- Akses venue dicabut: keanggotaan kelompoknya ikut hilang, graf tidak terbaca lagi.
reset role;
delete from public.venue_members
where venue_id = 'a5570000-0000-4000-8000-000000000001'
  and user_id = 'e5570000-0000-4000-8000-000000000002';
select is(
  (select count(*)::int from public.access_group_members
   where user_id = 'e5570000-0000-4000-8000-000000000002'),
  0, 'keanggotaan dihapus saat akses venue dicabut');
set local role authenticated;
select pg_temp.as_user('e5570000-0000-4000-8000-000000000002');
select is(
  (select count(*)::int from storage.objects where bucket_id = 'restricted-graphs'),
  0, 'bekas anggota tidak membaca graf terbatas');

select * from finish();
rollback;
