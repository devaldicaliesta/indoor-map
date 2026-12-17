-- Data keramaian (T-621b): hitungan ruas rute tanpa data per pengunjung (TC-CRW-02, 03),
-- ambang anonimitas (TC-CRW-04, 05), jam zona venue (TC-CRW-06), fitur lisensi (TC-CRW-09),
-- kiriman salah bentuk (TC-CRW-11), dan akses (TC-SEC-84).
begin;
create extension if not exists pgtap with schema extensions;

select plan(26);

insert into auth.users (id, email) values
  ('e6210000-0000-4000-8000-000000000001', 'ed@crowd.test'),
  ('e6210000-0000-4000-8000-000000000003', 'vw@crowd.test'),
  ('e6210000-0000-4000-8000-000000000004', 'ad@crowd.test'),
  ('e6210000-0000-4000-8000-000000000005', 'sa@crowd.test');
insert into public.profiles (user_id, full_name, email, role) values
  ('e6210000-0000-4000-8000-000000000001', 'ED', 'ed@crowd.test', 'editor'),
  ('e6210000-0000-4000-8000-000000000003', 'VW', 'vw@crowd.test', 'viewer'),
  ('e6210000-0000-4000-8000-000000000004', 'AD', 'ad@crowd.test', 'admin'),
  ('e6210000-0000-4000-8000-000000000005', 'SA', 'sa@crowd.test', 'super_admin');

create function pg_temp.as_user(p_id text) returns void
language sql as $$
  select set_config('request.jwt.claims',
    json_build_object('sub', p_id, 'role', 'authenticated')::text, true);
$$;

create function pg_temp.license(p_features text[]) returns void
language sql as $$
  update public.licenses set is_current = false where is_current;
  insert into public.licenses (license_id, payload, signature, status, source)
  values ('LIC-CRW-' || coalesce(array_to_string(p_features, '-'), 'none'), jsonb_build_object(
    'validFrom', '2020-01-01T00:00:00Z', 'validUntil', '2099-01-01T00:00:00Z',
    'features', to_jsonb(p_features)), 'x', 'active', 'manual');
$$;

create function pg_temp.route(p_edges text[], p_version int default 3) returns jsonb
language sql as $$
  select jsonb_build_object(
    'kind', 'route', 'source', 'direct', 'language', 'id', 'device', 'mobile',
    'targetKind', 'location', 'targetId', 'e6210000-0000-4000-8000-0000000000c0',
    'originKind', 'point', 'originRef', null,
    'routeEdges', to_jsonb(p_edges), 'snapshotVersion', p_version);
$$;

create function pg_temp.edge_count(p_edge text) returns int
language sql as $$
  select coalesce(sum(count), 0)::int from public.analytics_edge_daily
  where venue_id = 'e6210000-0000-4000-8000-0000000000a0' and edge_id = p_edge::uuid;
$$;

insert into public.venues (id, name, slug, timezone) values
  ('e6210000-0000-4000-8000-0000000000a0', 'Venue Keramaian', 'venue-keramaian', 'Asia/Jakarta');
update public.system_settings set analytics_enabled = true, analytics_min_group_size = 5;

-- e1, e2, e3 = ruas jalur uji.
select is(
  (select array_agg(column_name::text order by ordinal_position) from information_schema.columns
   where table_schema = 'public' and table_name = 'analytics_edge_daily'),
  array['venue_id', 'day', 'snapshot_version', 'edge_id', 'count'],
  'TC-CRW-03: data ruas hanya hitungan per hari, versi, dan edge (tanpa event, sesi, atau urutan)'
);

select pg_temp.license(array['events']);
select is(
  public.analytics_ingest('e6210000-0000-4000-8000-0000000000a0', jsonb_build_array(
    pg_temp.route(array['e6210000-0000-4000-8000-0000000000e1']))),
  1, 'Tanpa fitur crowd_insights: event rute tetap tersimpan'
);
select is(
  (select count(*)::int from public.analytics_edge_daily
   where venue_id = 'e6210000-0000-4000-8000-0000000000a0'),
  0, 'Tanpa fitur crowd_insights: ruas rute tidak dikumpulkan (minimisasi data)'
);

select pg_temp.license(array['crowd_insights']);
select is(
  public.analytics_ingest('e6210000-0000-4000-8000-0000000000a0', jsonb_build_array(
    pg_temp.route(array['e6210000-0000-4000-8000-0000000000e1',
                        'e6210000-0000-4000-8000-0000000000e2',
                        'e6210000-0000-4000-8000-0000000000e1']),
    pg_temp.route(array['e6210000-0000-4000-8000-0000000000e1']),
    '{"kind":"visit","source":"direct","language":"id","device":"mobile"}'::jsonb)),
  3, 'Dua rute dan satu kunjungan tersimpan sebagai event'
);
select is(pg_temp.edge_count('e6210000-0000-4000-8000-0000000000e1'), 2,
  'TC-CRW-02: edge yang dilewati dua rute dihitung dua, edge ganda dalam satu rute sekali');
select is(pg_temp.edge_count('e6210000-0000-4000-8000-0000000000e2'), 1,
  'TC-CRW-02: edge yang dilewati satu rute dihitung satu');

select public.analytics_ingest('e6210000-0000-4000-8000-0000000000a0', jsonb_build_array(
  pg_temp.route(array['e6210000-0000-4000-8000-0000000000e1']),
  pg_temp.route(array['e6210000-0000-4000-8000-0000000000e1']),
  pg_temp.route(array['e6210000-0000-4000-8000-0000000000e1']),
  pg_temp.route(array['e6210000-0000-4000-8000-0000000000e3'], 4)));
select is(pg_temp.edge_count('e6210000-0000-4000-8000-0000000000e1'), 5,
  'Kiriman berikutnya menambah hitungan hari yang sama');
select is(
  (select snapshot_version from public.analytics_edge_daily
   where edge_id = 'e6210000-0000-4000-8000-0000000000e3'),
  4, 'Hitungan disimpan per versi snapshot');

select throws_ok(
  $$ select public.analytics_ingest('e6210000-0000-4000-8000-0000000000a0',
       '[{"kind":"visit","source":"direct","language":"id","device":"mobile",
          "routeEdges":["e6210000-0000-4000-8000-0000000000e1"],"snapshotVersion":3}]') $$,
  'IM422', 'Kiriman analitik tidak valid.',
  'TC-CRW-11: ruas pada event selain rute ditolak'
);
select throws_ok(
  format('select public.analytics_ingest(%L, %L)', 'e6210000-0000-4000-8000-0000000000a0',
    jsonb_build_array(pg_temp.route(array(
      select 'e6210000-0000-4000-8000-' || lpad(to_hex(n), 12, '0')
      from generate_series(1, 301) n)))),
  'IM422', 'Kiriman analitik tidak valid.',
  'TC-CRW-11: lebih dari 300 ruas ditolak'
);
select throws_ok(
  format('select public.analytics_ingest(%L, %L)', 'e6210000-0000-4000-8000-0000000000a0',
    jsonb_build_array(pg_temp.route(array['bukan-uuid']))),
  'IM422', 'Kiriman analitik tidak valid.',
  'TC-CRW-11: id ruas yang bukan UUID ditolak'
);
select throws_ok(
  format('select public.analytics_ingest(%L, %L)', 'e6210000-0000-4000-8000-0000000000a0',
    jsonb_build_array(pg_temp.route(array['e6210000-0000-4000-8000-0000000000e1']) - 'snapshotVersion')),
  'IM422', 'Kiriman analitik tidak valid.',
  'TC-CRW-11: ruas tanpa versi snapshot ditolak'
);
select is(pg_temp.edge_count('e6210000-0000-4000-8000-0000000000e1'), 5,
  'Kiriman yang ditolak tidak mengubah hitungan');

-- Jam zona venue: 16.30 UTC = 23.30 WIB, Selasa 10 November 2026.
insert into public.analytics_events (venue_id, occurred_at, kind, source, language, device,
  target_kind, target_id, origin_kind)
select 'e6210000-0000-4000-8000-0000000000a0', '2026-11-10 16:30+00', 'route', 'direct', 'id',
  'mobile', 'location', 'e6210000-0000-4000-8000-0000000000c1', 'point'
from generate_series(1, 6);
select is(
  (select count::int from public.analytics_facts(
     'e6210000-0000-4000-8000-0000000000a0', '2026-11-10', '2026-11-10')
   where metric = 'hour' and key = 'route:23'),
  6, 'TC-CRW-06: rute 23.30 waktu venue tercatat di jam 23 hari itu'
);

set local role authenticated;
select pg_temp.as_user('e6210000-0000-4000-8000-000000000004');
select results_eq(
  $$ select metric, key, count::int from public.crowd_facts(
       'e6210000-0000-4000-8000-0000000000a0', '2026-11-10', '2026-11-10') order by 1, 2 $$,
  $$ values ('dow_hour', 'route:2:23', 6),
            ('route_to', 'location:e6210000-0000-4000-8000-0000000000c1', 6) $$,
  'TC-CRW-06: jam sibuk per hari dalam seminggu (2 = Selasa) dan jam lokal'
);
select results_eq(
  $$ select key, count::int from public.crowd_facts(
       'e6210000-0000-4000-8000-0000000000a0', current_date - 1, current_date + 1)
     where metric = 'edge' order by 1 $$,
  $$ values ('3:e6210000-0000-4000-8000-0000000000e1', 5) $$,
  'TC-CRW-04: edge dengan hitungan di bawah ambang 5 tidak dikembalikan'
);
select is(
  (select count(*)::int from public.crowd_facts(
     'e6210000-0000-4000-8000-0000000000a0', current_date - 1, current_date + 1)
   where count < 5),
  0, 'TC-CRW-04: tidak ada angka di bawah ambang untuk metrik mana pun'
);
select throws_ok(
  $$ select * from public.crowd_facts('e6210000-0000-4000-8000-0000000000a0',
       '2025-01-01', '2026-12-31') $$,
  'IM422', 'Rentang tanggal tidak valid (paling lama 367 hari).',
  'Rentang lebih dari 367 hari ditolak'
);
update public.system_settings set analytics_min_group_size = 3;
reset role;
select is((select analytics_min_group_size from public.system_settings), 5,
  'TC-SEC-84: Admin tidak bisa mengubah ambang anonimitas');

set local role authenticated;
select pg_temp.as_user('e6210000-0000-4000-8000-000000000005');
select throws_ok(
  $$ update public.system_settings set analytics_min_group_size = 2 $$,
  '23514', null, 'TC-CRW-05: ambang di bawah 3 ditolak'
);
update public.system_settings set analytics_min_group_size = 3;
select is((select analytics_min_group_size from public.system_settings), 3,
  'TC-SEC-84: Super Admin mengubah ambang anonimitas');

select pg_temp.as_user('e6210000-0000-4000-8000-000000000003');
select is(
  (select count(*)::int from public.crowd_facts(
     'e6210000-0000-4000-8000-0000000000a0', current_date - 1, current_date + 1)
   where metric = 'edge'),
  1, 'TC-SEC-84: Viewer membaca data keramaian; ambang 3 tetap menyembunyikan edge berhitungan 1'
);
select pg_temp.as_user('e6210000-0000-4000-8000-000000000001');
select is(
  (select count(*)::int from public.crowd_facts(
     'e6210000-0000-4000-8000-0000000000a0', current_date - 1, current_date + 1)),
  0, 'TC-SEC-84: Editor tidak membaca data keramaian'
);
reset role;

set local role anon;
select throws_ok(
  $$ select count(*) from public.analytics_edge_daily $$,
  '42501', null, 'TC-SEC-84: anon tidak membaca data ruas'
);
reset role;

select pg_temp.license(array['events']);
set local role authenticated;
select pg_temp.as_user('e6210000-0000-4000-8000-000000000004');
select throws_ok(
  $$ select * from public.crowd_facts('e6210000-0000-4000-8000-0000000000a0',
       current_date - 1, current_date + 1) $$,
  'IM422', 'Data keramaian tidak termasuk paket lisensi ini.',
  'TC-CRW-09: tanpa fitur crowd_insights data keramaian ditolak'
);
reset role;

insert into public.analytics_edge_daily (venue_id, day, snapshot_version, edge_id, count) values
  ('e6210000-0000-4000-8000-0000000000a0', '2024-01-01', 1, 'e6210000-0000-4000-8000-0000000000e9', 7);
select app.analytics_rollup(now());
select is(pg_temp.edge_count('e6210000-0000-4000-8000-0000000000e9'), 0,
  'Data ruas lebih tua dari masa simpan ringkasan dihapus');

select * from finish();
rollback;
