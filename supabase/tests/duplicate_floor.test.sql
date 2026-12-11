-- Duplikasi lantai: duplicate_floor (T-534).
begin;
create extension if not exists pgtap with schema extensions;

select plan(29);

insert into auth.users (id, email) values
  ('e5340000-0000-4000-8000-000000000001', 'ad@dup.test'),
  ('e5340000-0000-4000-8000-000000000002', 'ed@dup.test');
insert into public.profiles (user_id, full_name, email, role) values
  ('e5340000-0000-4000-8000-000000000001', 'AD', 'ad@dup.test', 'admin'),
  ('e5340000-0000-4000-8000-000000000002', 'ED', 'ed@dup.test', 'editor');

insert into public.venues (id, name) values ('a5340000-0000-4000-8000-00000000000a', 'Venue Uji Duplikasi');
insert into public.buildings (id, venue_id, name, code) values
  ('b5340000-0000-4000-8000-000000000001', 'a5340000-0000-4000-8000-00000000000a', 'Gedung U', 'GU');
insert into public.floors (id, venue_id, building_id, name, level, height_m) values
  ('c5340000-0000-4000-8000-000000000001', 'a5340000-0000-4000-8000-00000000000a',
   'b5340000-0000-4000-8000-000000000001', 'GF', 0, 5),
  ('c5340000-0000-4000-8000-000000000002', 'a5340000-0000-4000-8000-00000000000a',
   'b5340000-0000-4000-8000-000000000001', 'L2', 2, 4);

-- GF: tiga unit, satu dinding; graf tiga node (jalur, pintu masuk unit, konektor) dan dua edge.
insert into public.features (id, venue_id, floor_id, kind, geom, name, unit_code) values
  ('f5340000-0000-4000-8000-000000000001', 'a5340000-0000-4000-8000-00000000000a',
   'c5340000-0000-4000-8000-000000000001', 'unit',
   'SRID=4326;POLYGON((106.8 -6.17,106.8001 -6.17,106.8001 -6.1701,106.8 -6.1701,106.8 -6.17))',
   'Ruang 1', 'GU-GF-001'),
  ('f5340000-0000-4000-8000-000000000002', 'a5340000-0000-4000-8000-00000000000a',
   'c5340000-0000-4000-8000-000000000001', 'unit',
   'SRID=4326;POLYGON((106.8002 -6.17,106.8003 -6.17,106.8003 -6.1701,106.8002 -6.1701,106.8002 -6.17))',
   'Ruang 2', 'GU-GF-002'),
  ('f5340000-0000-4000-8000-000000000004', 'a5340000-0000-4000-8000-00000000000a',
   'c5340000-0000-4000-8000-000000000001', 'unit',
   'SRID=4326;POLYGON((106.8004 -6.17,106.8005 -6.17,106.8005 -6.1701,106.8004 -6.1701,106.8004 -6.17))',
   'Ruang 3', 'GU-001GF-'),
  ('f5340000-0000-4000-8000-000000000003', 'a5340000-0000-4000-8000-00000000000a',
   'c5340000-0000-4000-8000-000000000001', 'wall',
   'SRID=4326;LINESTRING(106.8 -6.1702,106.8003 -6.1702)', null, null);
insert into public.nav_nodes (id, venue_id, floor_id, geom, role, feature_id) values
  ('95340000-0000-4000-8000-000000000001', 'a5340000-0000-4000-8000-00000000000a',
   'c5340000-0000-4000-8000-000000000001', 'SRID=4326;POINT(106.80005 -6.17015)', 'path', null),
  ('95340000-0000-4000-8000-000000000002', 'a5340000-0000-4000-8000-00000000000a',
   'c5340000-0000-4000-8000-000000000001', 'SRID=4326;POINT(106.80005 -6.17008)', 'entrance',
   'f5340000-0000-4000-8000-000000000001'),
  ('95340000-0000-4000-8000-000000000003', 'a5340000-0000-4000-8000-00000000000a',
   'c5340000-0000-4000-8000-000000000001', 'SRID=4326;POINT(106.8002 -6.17015)', 'connector', null);
insert into public.nav_edges (id, venue_id, floor_id, from_node_id, to_node_id, length_m, one_way) values
  ('96340000-0000-4000-8000-000000000001', 'a5340000-0000-4000-8000-00000000000a',
   'c5340000-0000-4000-8000-000000000001', '95340000-0000-4000-8000-000000000001',
   '95340000-0000-4000-8000-000000000002', 7.5, false),
  ('96340000-0000-4000-8000-000000000002', 'a5340000-0000-4000-8000-00000000000a',
   'c5340000-0000-4000-8000-000000000001', '95340000-0000-4000-8000-000000000001',
   '95340000-0000-4000-8000-000000000003', 16.2, true);

create function pg_temp.as_user(p_id uuid) returns void
language sql as $$
  select set_config('request.jwt.claims', json_build_object('sub', p_id, 'role', 'authenticated')::text, true)
$$;

create function pg_temp.floor_count() returns int
language sql as $$
  select count(*)::int from public.floors where building_id = 'b5340000-0000-4000-8000-000000000001'
$$;

set local role authenticated;

-- Editor boleh menggambar, tetapi menambah lantai hak Admin.
select pg_temp.as_user('e5340000-0000-4000-8000-000000000002');
select throws_ok(
  $$ select public.duplicate_floor('c5340000-0000-4000-8000-000000000001', 'L1', 1, 'GF', 'L1') $$,
  '42501', null, 'Editor tidak bisa menduplikasi lantai'
);

select pg_temp.as_user('e5340000-0000-4000-8000-000000000001');
select throws_ok(
  $$ select public.duplicate_floor('c5340000-0000-4000-8000-000000000001', 'L1', 1) $$,
  'IM422', null, 'Lantai berisi unit wajib mengganti bagian kode unit'
);
select throws_ok(
  $$ select public.duplicate_floor('c5340000-0000-4000-8000-000000000001', 'L1', 1, 'GU', 'GU') $$,
  'IM409', null, 'Kode unit yang sama dengan unit yang ada ditolak'
);
select throws_ok(
  $$ select public.duplicate_floor('c5340000-0000-4000-8000-000000000001', 'L1', 1, 'GF-', '') $$,
  'IM409', null, 'Dua kode unit yang menjadi sama setelah diganti ditolak'
);
select throws_ok(
  $$ select public.duplicate_floor('c5340000-0000-4000-8000-000000000001', '  ', 1, 'GF', 'L1') $$,
  'IM422', null, 'Nama lantai wajib diisi'
);
select throws_ok(
  $$ select public.duplicate_floor(
       (select id from public.floors where venue_id = 'a5340000-0000-4000-8000-00000000000a' and is_outdoor),
       'L1', 1) $$,
  'IM422', null, 'Area Luar tidak bisa diduplikasi'
);
select is(pg_temp.floor_count(), 2, 'Penolakan tidak meninggalkan lantai baru');

-- Gagal di tengah (edge terakhir ditolak): tidak ada lantai, fitur, atau node setengah jadi.
reset role;
create function pg_temp.reject_copy() returns trigger
language plpgsql as $$
begin
  if new.floor_id <> 'c5340000-0000-4000-8000-000000000001' then
    raise exception 'gagal di tengah duplikasi';
  end if;
  return new;
end
$$;
create trigger reject_copy before insert on public.nav_edges
  for each row execute function pg_temp.reject_copy();
set local role authenticated;
select pg_temp.as_user('e5340000-0000-4000-8000-000000000001');
select throws_ok(
  $$ select public.duplicate_floor('c5340000-0000-4000-8000-000000000001', 'L1', 1, 'GF', 'L1') $$,
  'P0001', 'gagal di tengah duplikasi', 'Kegagalan saat menyalin edge membatalkan duplikasi'
);
select is(pg_temp.floor_count(), 2, 'Gagal di tengah: tidak ada lantai baru');
select is(
  (select count(*)::int from public.features where unit_code like 'GU-L1-%'),
  0, 'Gagal di tengah: tidak ada fitur salinan'
);
reset role;
drop trigger reject_copy on public.nav_edges;
set local role authenticated;
select pg_temp.as_user('e5340000-0000-4000-8000-000000000001');

create temp table copy_result (id uuid);
grant all on copy_result to authenticated;
insert into copy_result
select public.duplicate_floor('c5340000-0000-4000-8000-000000000001', ' L1 ', 1, 'GF', 'L1');

select results_eq(
  $$ select f.building_id, f.name, f.level, f.height_m, f.is_outdoor
     from public.floors f join copy_result r on r.id = f.id $$,
  $$ values ('b5340000-0000-4000-8000-000000000001'::uuid, 'L1', 1, 5.00::numeric(6,2), false) $$,
  'Lantai baru di gedung yang sama dengan nama, level, dan tinggi lantai asal'
);
select set_eq(
  $$ select f.kind::text, f.name, f.unit_code, extensions.st_astext(f.geom)
     from public.features f join copy_result r on r.id = f.floor_id $$,
  $$ select f.kind::text, f.name, replace(f.unit_code, 'GF', 'L1'), extensions.st_astext(f.geom)
     from public.features f where f.floor_id = 'c5340000-0000-4000-8000-000000000001' $$,
  'Semua fitur tersalin dengan geometri sama dan kode unit diganti'
);
select is(
  (select count(*)::int from public.features f join copy_result r on r.id = f.floor_id
   where f.id in (select id from public.features where floor_id = 'c5340000-0000-4000-8000-000000000001')),
  0, 'Fitur salinan mendapat id baru'
);
select set_eq(
  $$ select n.role::text, extensions.st_astext(n.geom), u.unit_code
     from public.nav_nodes n join copy_result r on r.id = n.floor_id
     left join public.features u on u.id = n.feature_id $$,
  $$ values ('path', 'POINT(106.80005 -6.17015)', null::text),
            ('entrance', 'POINT(106.80005 -6.17008)', 'GU-L1-001'),
            ('path', 'POINT(106.8002 -6.17015)', null) $$,
  'Node tersalin; pintu masuk menunjuk unit salinan; node konektor menjadi jalur biasa'
);
select set_eq(
  $$ select e.length_m, e.one_way, extensions.st_astext(a.geom) as a, extensions.st_astext(b.geom) as b
     from public.nav_edges e join copy_result r on r.id = e.floor_id
     join public.nav_nodes a on a.id = e.from_node_id and a.floor_id = r.id
     join public.nav_nodes b on b.id = e.to_node_id and b.floor_id = r.id $$,
  $$ select e.length_m, e.one_way, extensions.st_astext(a.geom) as a, extensions.st_astext(b.geom) as b
     from public.nav_edges e
     join public.nav_nodes a on a.id = e.from_node_id
     join public.nav_nodes b on b.id = e.to_node_id
     where e.floor_id = 'c5340000-0000-4000-8000-000000000001' $$,
  'Edge tersalin di antara node salinan dengan panjang dan arah yang sama'
);
select is(
  (select count(*)::int from public.connector_stops s join copy_result r on r.id = s.floor_id),
  0, 'Konektor tidak ikut disalin'
);
select is(
  (select f.sort_order from public.floors f join copy_result r on r.id = f.id),
  (select max(sort_order) from public.floors
   where building_id = 'b5340000-0000-4000-8000-000000000001'),
  'Lantai salinan di urutan terakhir gedung'
);

-- Salinan kedua dari lantai yang sama mendapat id lain lagi, tidak bertabrakan dengan yang pertama.
select lives_ok(
  $$ select public.duplicate_floor('c5340000-0000-4000-8000-000000000001', 'L3', 3, 'GF', 'L3') $$,
  'Lantai yang sama bisa diduplikasi lagi'
);
select is(pg_temp.floor_count(), 4, 'Dua salinan menjadi dua lantai baru');

reset role;
select results_eq(
  $$ select e.action, e.module, e.user_id, (e.details ->> 'source_name'), (e.details ->> 'features')::int,
            (e.details ->> 'nodes')::int, (e.details ->> 'edges')::int
     from public.audit_events e join copy_result r on r.id = e.entity_id
     where e.action = 'floor_duplicated' $$,
  $$ values ('floor_duplicated', 'venues', 'e5340000-0000-4000-8000-000000000001'::uuid, 'GF', 4, 3, 2) $$,
  'Duplikasi tercatat sekali di Log audit dengan sumber dan jumlah objek'
);
select is(
  (select count(*)::int from public.audit_events e
   where e.action = 'data_created' and e.details ->> 'table' in ('features', 'nav_nodes', 'nav_edges')
     and e.entity_id in (
       select f.id from public.features f join copy_result r on r.id = f.floor_id
       union all select n.id from public.nav_nodes n join copy_result r on r.id = n.floor_id
       union all select x.id from public.nav_edges x join copy_result r on r.id = x.floor_id)),
  0, 'Isi lantai salinan tidak dicatat per baris'
);
select is(current_setting('app.audit_copy_floor', true), '',
  'Penanda salinan dikosongkan sehingga perubahan berikutnya di transaksi tetap tercatat');


-- Lantai salinan dicentang di lift: node jalur bekas konektor dipakai sebagai pemberhentian.
set local role authenticated;
select pg_temp.as_user('e5340000-0000-4000-8000-000000000001');
select lives_ok(
  $$ select public.save_connector(
       'd5340000-0000-4000-8000-000000000001', 'a5340000-0000-4000-8000-00000000000a', 'elevator',
       'Lift', true,
       array['c5340000-0000-4000-8000-000000000001'::uuid, (select id from copy_result)],
       106.8002, -6.17015) $$,
  'Lift menghubungkan lantai asal dan lantai salinan'
);
select results_eq(
  $$ select s.node_id, n.role::text,
            (select count(*)::int from public.nav_nodes x where x.floor_id = s.floor_id)
     from public.connector_stops s join copy_result r on r.id = s.floor_id
     join public.nav_nodes n on n.id = s.node_id $$,
  $$ select extensions.uuid_generate_v5(r.id, '95340000-0000-4000-8000-000000000003'),
            'connector', 3
     from copy_result r $$,
  'Pemberhentian di lantai salinan memakai node jalur yang sudah tersambung, tanpa node baru'
);
select is(
  (select count(*)::int from public.connector_stops s
   join public.nav_nodes n on n.id = s.node_id
   where s.floor_id = 'c5340000-0000-4000-8000-000000000001' and n.role = 'connector'
     and n.id <> '95340000-0000-4000-8000-000000000003'),
  1, 'Lantai tanpa node jalur di posisi konektor tetap mendapat node konektor baru'
);

-- Melepas lantai salinan dari lift: node jalur yang dipakai ulang kembali menjadi jalur dengan
-- edgenya; menghapus lift menghapus node konektor yang dibuatnya saja.
select lives_ok(
  $$ select public.save_connector(
       'd5340000-0000-4000-8000-000000000001', 'a5340000-0000-4000-8000-00000000000a', 'elevator',
       'Lift', true,
       array['c5340000-0000-4000-8000-000000000001'::uuid, 'c5340000-0000-4000-8000-000000000002'::uuid],
       106.8002, -6.17015) $$,
  'Lantai salinan dilepas dari lift'
);
select results_eq(
  $$ select n.role::text,
            (select count(*)::int from public.nav_edges e where e.to_node_id = n.id or e.from_node_id = n.id)
     from public.nav_nodes n, copy_result r
     where n.id = extensions.uuid_generate_v5(r.id, '95340000-0000-4000-8000-000000000003') $$,
  $$ values ('path', 1) $$,
  'Node yang dipakai ulang kembali menjadi jalur beserta edgenya'
);
select lives_ok(
  $$ select public.delete_connector('d5340000-0000-4000-8000-000000000001') $$,
  'Lift dihapus'
);
select is(
  (select count(*)::int from public.nav_nodes
   where floor_id in ('c5340000-0000-4000-8000-000000000001', 'c5340000-0000-4000-8000-000000000002')
     and role = 'connector' and id <> '95340000-0000-4000-8000-000000000003'),
  0, 'Node konektor yang dibuat lift ikut terhapus'
);

select * from finish();
rollback;
