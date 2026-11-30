-- Aturan jalur (T-551a): edge satu arah dan jam buka harian di nav_edges.
begin;
create extension if not exists pgtap with schema extensions;

select plan(10);

insert into auth.users (id, email) values
  ('e5510000-0000-4000-8000-000000000001', 'ed@edge-rules.test'),
  ('e5510000-0000-4000-8000-000000000002', 'vw@edge-rules.test');
insert into public.profiles (user_id, full_name, email, role) values
  ('e5510000-0000-4000-8000-000000000001', 'ED', 'ed@edge-rules.test', 'editor'),
  ('e5510000-0000-4000-8000-000000000002', 'VW', 'vw@edge-rules.test', 'viewer');

insert into public.venues (id, name) values ('a5510000-0000-4000-8000-000000000001', 'Venue Uji Aturan Jalur');
insert into public.buildings (id, venue_id, name, code) values
  ('b5510000-0000-4000-8000-000000000001', 'a5510000-0000-4000-8000-000000000001', 'Gedung', 'G');
insert into public.floors (id, venue_id, building_id, name, level) values
  ('c5510000-0000-4000-8000-000000000001', 'a5510000-0000-4000-8000-000000000001',
   'b5510000-0000-4000-8000-000000000001', 'GF', 0);
insert into public.nav_nodes (id, venue_id, floor_id, geom) values
  ('d5510000-0000-4000-8000-000000000001', 'a5510000-0000-4000-8000-000000000001',
   'c5510000-0000-4000-8000-000000000001', extensions.st_setsrid(extensions.st_makepoint(106.8, -6.2), 4326)),
  ('d5510000-0000-4000-8000-000000000002', 'a5510000-0000-4000-8000-000000000001',
   'c5510000-0000-4000-8000-000000000001', extensions.st_setsrid(extensions.st_makepoint(106.8001, -6.2), 4326));
insert into public.nav_edges (id, venue_id, floor_id, from_node_id, to_node_id, length_m) values
  ('f5510000-0000-4000-8000-000000000001', 'a5510000-0000-4000-8000-000000000001',
   'c5510000-0000-4000-8000-000000000001', 'd5510000-0000-4000-8000-000000000001',
   'd5510000-0000-4000-8000-000000000002', 11);

create function pg_temp.edge(p_set text) returns void
language plpgsql as $$
begin
  execute format(
    'update public.nav_edges set %s where id = %L', p_set, 'f5510000-0000-4000-8000-000000000001'
  );
end $$;

select is(
  (select row(one_way, open_time, close_time)::text from public.nav_edges
   where id = 'f5510000-0000-4000-8000-000000000001'),
  row(false, null::time, null::time)::text,
  'edge lama: dua arah dan selalu terbuka'
);

select throws_ok(
  $$ select pg_temp.edge('open_time = ''08:00''') $$,
  '23514', null, 'jam buka tanpa jam tutup ditolak'
);
select throws_ok(
  $$ select pg_temp.edge('open_time = ''08:00'', close_time = ''08:00''') $$,
  '23514', null, 'jam buka sama dengan jam tutup ditolak'
);
select lives_ok(
  $$ select pg_temp.edge('open_time = ''22:00'', close_time = ''06:00''') $$,
  'jam yang melewati tengah malam diterima'
);

-- Membalik arah = menukar node; indeks unik pasangan tidak bergantung urutan.
select lives_ok(
  $$ select pg_temp.edge('one_way = true, from_node_id = to_node_id, to_node_id = from_node_id') $$,
  'edge satu arah dibalik dengan menukar node'
);
select is(
  (select from_node_id::text from public.nav_edges where id = 'f5510000-0000-4000-8000-000000000001'),
  'd5510000-0000-4000-8000-000000000002',
  'arah tersimpan setelah dibalik'
);

-- Hak ubah tetap mengikuti kebijakan nav_edges yang ada: Editor boleh, Viewer tidak.
set local role authenticated;
select set_config('request.jwt.claims',
  '{"sub":"e5510000-0000-4000-8000-000000000001","role":"authenticated"}', true);
select lives_ok(
  $$ select pg_temp.edge('one_way = false, open_time = null, close_time = null') $$,
  'Editor mengubah aturan jalur'
);
select is(
  (select one_way from public.nav_edges where id = 'f5510000-0000-4000-8000-000000000001'),
  false,
  'perubahan Editor tersimpan'
);
select set_config('request.jwt.claims',
  '{"sub":"e5510000-0000-4000-8000-000000000002","role":"authenticated"}', true);
select pg_temp.edge('one_way = true');
select is(
  (select one_way from public.nav_edges where id = 'f5510000-0000-4000-8000-000000000001'),
  false,
  'Viewer tidak bisa mengubah aturan jalur (RLS)'
);
reset role;
select is(
  (select one_way from public.nav_edges where id = 'f5510000-0000-4000-8000-000000000001'),
  false,
  'nilai di database tidak berubah oleh Viewer'
);

select * from finish();
rollback;
