-- Laporan tayang dan klik iklan (T-625a): ingest hanya untuk iklan venue itu, metrik terpisah
-- dari analitik kunjungan, ambang anonimitas, akses (TC-ADS-12), dan kolom iklan untuk anon.
begin;
create extension if not exists pgtap with schema extensions;

select plan(18);

insert into auth.users (id, email) values
  ('e6250000-0000-4000-8000-000000000001', 'ed@ads-report.test'),
  ('e6250000-0000-4000-8000-000000000002', 'adm@ads-report.test');
insert into public.profiles (user_id, full_name, email, role) values
  ('e6250000-0000-4000-8000-000000000001', 'ED', 'ed@ads-report.test', 'editor'),
  ('e6250000-0000-4000-8000-000000000002', 'ADM', 'adm@ads-report.test', 'admin');

create function pg_temp.as_user(p_id text) returns void
language sql as $$
  select set_config('request.jwt.claims',
    json_build_object('sub', p_id, 'role', 'authenticated')::text, true);
$$;

create function pg_temp.features(p_features text[]) returns void
language sql as $$
  update public.licenses set is_current = false where is_current;
  insert into public.licenses (license_id, payload, signature, status, source)
  values ('LIC-ADR-' || array_to_string(p_features, '-'), jsonb_build_object(
    'validFrom', '2020-01-01T00:00:00Z', 'validUntil', '2099-01-01T00:00:00Z',
    'features', to_jsonb(p_features)), 'x', 'active', 'manual');
$$;

create function pg_temp.placement_event(p_kind text, p_placement text) returns jsonb
language sql as $$
  select jsonb_build_object('kind', p_kind, 'source', 'direct', 'language', 'id',
    'device', 'mobile', 'placementId', p_placement);
$$;

-- Lisensi tanpa kuota dipasang dulu agar dua venue uji tidak tertahan kuota lisensi seed.
select pg_temp.features(array['placements']);
insert into public.venues (id, name, slug, timezone) values
  ('e6250000-0000-4000-8000-0000000000a0', 'Venue Iklan', 'venue-laporan-iklan', 'Asia/Jakarta'),
  ('e6250000-0000-4000-8000-0000000000a1', 'Venue Lain', 'venue-laporan-iklan-lain', 'Asia/Jakarta');
insert into public.location_types (id, venue_id, name) values
  ('e6250000-0000-4000-8000-0000000000b0', 'e6250000-0000-4000-8000-0000000000a0', 'Ruang');
insert into public.locations (id, venue_id, location_type_id, name) values
  ('e6250000-0000-4000-8000-0000000000c0', 'e6250000-0000-4000-8000-0000000000a0',
   'e6250000-0000-4000-8000-0000000000b0', 'Kafe');
update public.system_settings set analytics_enabled = true, analytics_min_group_size = 5;

-- d1 = tayang di venue uji, d2 = draft di venue uji, d3 = tayang di venue lain.
set local role authenticated;
select pg_temp.as_user('e6250000-0000-4000-8000-000000000002');
insert into public.placements (id, venue_id, slot, status, title_id, advertiser_name, starts_at,
  ends_at) values
  ('e6250000-0000-4000-8000-0000000000d1', 'e6250000-0000-4000-8000-0000000000a0',
   'visitor_banner', 'approved', 'Diskon', 'PT Contoh', now() - interval '1 hour',
   now() + interval '1 day'),
  ('e6250000-0000-4000-8000-0000000000d2', 'e6250000-0000-4000-8000-0000000000a0',
   'visitor_banner', 'draft', 'Draft', 'PT Contoh', now() - interval '1 hour',
   now() + interval '1 day'),
  ('e6250000-0000-4000-8000-0000000000d3', 'e6250000-0000-4000-8000-0000000000a1',
   'visitor_banner', 'approved', 'Lain', 'PT Lain', now() - interval '1 hour',
   now() + interval '1 day');
insert into public.placement_locations (placement_id, location_id) values
  ('e6250000-0000-4000-8000-0000000000d1', 'e6250000-0000-4000-8000-0000000000c0');
update public.placements set status = 'approved'
where id = 'e6250000-0000-4000-8000-0000000000d1';
reset role;

select throws_ok(
  $$ insert into public.analytics_events (venue_id, kind, source, language, device)
     values ('e6250000-0000-4000-8000-0000000000a0', 'placement_view', 'direct', 'id', 'mobile') $$,
  '23514', null, 'Tayang iklan tanpa id iklan ditolak constraint'
);

select is(
  public.analytics_ingest('e6250000-0000-4000-8000-0000000000a0',
    (select jsonb_agg(pg_temp.placement_event('placement_view',
       'e6250000-0000-4000-8000-0000000000d1')) from generate_series(1, 6))
    || jsonb_build_array(
      pg_temp.placement_event('placement_click', 'e6250000-0000-4000-8000-0000000000d1'),
      pg_temp.placement_event('placement_click', 'e6250000-0000-4000-8000-0000000000d1'),
      pg_temp.placement_event('placement_view', 'e6250000-0000-4000-8000-0000000000d2'),
      pg_temp.placement_event('placement_view', 'e6250000-0000-4000-8000-0000000000d3'),
      pg_temp.placement_event('placement_click', 'e6250000-0000-4000-8000-0000000000ff'),
      '{"kind":"visit","source":"direct","language":"id","device":"mobile"}'::jsonb)),
  9, 'Tayang/klik iklan venue ini dan kunjungan tersimpan; iklan draft, venue lain, dan id asing dibuang'
);
select set_eq(
  $$ select distinct placement_id from public.analytics_events
     where venue_id = 'e6250000-0000-4000-8000-0000000000a0' and placement_id is not null $$,
  array['e6250000-0000-4000-8000-0000000000d1'::uuid],
  'Hanya iklan yang tayang di venue ini yang tercatat'
);
select throws_ok(
  $$ select public.analytics_ingest('e6250000-0000-4000-8000-0000000000a0',
       '[{"kind":"placement_view","source":"direct","language":"id","device":"mobile",
          "placementId":"bukan-uuid"}]') $$,
  '22P02', null, 'Id iklan yang bukan UUID menolak seluruh kiriman'
);

select results_eq(
  $$ select metric, sum(count)::int from public.analytics_facts(
       'e6250000-0000-4000-8000-0000000000a0', current_date - 1, current_date + 1)
     where metric in ('kind', 'source', 'language', 'device', 'hour')
     group by metric order by metric $$,
  $$ values ('device', 1), ('hour', 1), ('kind', 1), ('language', 1), ('source', 1) $$,
  'Tayang dan klik tidak dihitung sebagai kunjungan, sumber, bahasa, perangkat, atau jam sibuk'
);
select results_eq(
  $$ select metric, key, sum(count)::int from public.analytics_facts(
       'e6250000-0000-4000-8000-0000000000a0', current_date - 1, current_date + 1)
     where metric like 'placement%' group by metric, key order by metric $$,
  $$ values ('placement_click', 'e6250000-0000-4000-8000-0000000000d1', 2),
            ('placement_view', 'e6250000-0000-4000-8000-0000000000d1', 6) $$,
  'TC-ADS-12: angka tayang dan klik per iklan cocok dengan event uji'
);

set local role authenticated;
select pg_temp.as_user('e6250000-0000-4000-8000-000000000002');
select results_eq(
  $$ select metric, key, count::int from public.placement_facts(
       'e6250000-0000-4000-8000-0000000000a0', current_date - 1, current_date + 1) $$,
  $$ values ('placement_view', 'e6250000-0000-4000-8000-0000000000d1', 6) $$,
  'TC-ADS-12: klik di bawah ambang anonimitas 5 tidak dikembalikan'
);
select throws_ok(
  $$ select * from public.placement_facts('e6250000-0000-4000-8000-0000000000a0',
       '2025-01-01', '2026-12-31') $$,
  'IM422', 'Rentang tanggal tidak valid (paling lama 367 hari).',
  'Rentang lebih dari 367 hari ditolak'
);
select pg_temp.as_user('e6250000-0000-4000-8000-000000000001');
select is_empty(
  $$ select * from public.placement_facts('e6250000-0000-4000-8000-0000000000a0',
       current_date - 1, current_date + 1) $$,
  'Editor tidak membaca laporan iklan, seperti analitik lain'
);
reset role;

set local role anon;
select set_config('request.jwt.claims', '{"role": "anon"}', true);
select throws_ok(
  $$ select * from public.placement_facts('e6250000-0000-4000-8000-0000000000a0',
       current_date - 1, current_date + 1) $$,
  '42501', null, 'anon tidak membaca laporan iklan'
);
select results_eq(
  $$ select id, featured_location_ids from public.live_placements(
       'e6250000-0000-4000-8000-0000000000a0') $$,
  $$ values ('e6250000-0000-4000-8000-0000000000d1'::uuid,
             array['e6250000-0000-4000-8000-0000000000c0'::uuid]) $$,
  'anon membaca iklan tayang beserta lokasi unggulannya, tanpa draft'
);
select lives_ok(
  $$ select title_id, advertiser_name, link_url from public.placements $$,
  'anon tetap membaca kolom isi iklan'
);
select throws_ok(
  $$ select moderated_by from public.placements $$,
  '42501', null, 'anon tidak membaca siapa yang menyetujui iklan'
);
select throws_ok(
  $$ select reject_reason, moderated_at from public.placements $$,
  '42501', null, 'anon tidak membaca kolom moderasi lain'
);
reset role;

set local role authenticated;
select pg_temp.as_user('e6250000-0000-4000-8000-000000000002');
select is(
  (select count(*)::int from public.live_placements('e6250000-0000-4000-8000-0000000000a0')),
  1, 'Staf yang login membaca iklan tayang saat lisensi membawa fitur placements'
);
reset role;
select pg_temp.features(array['events']);
set local role authenticated;
select pg_temp.as_user('e6250000-0000-4000-8000-000000000002');
select is_empty(
  $$ select * from public.live_placements('e6250000-0000-4000-8000-0000000000a0') $$,
  'Tanpa fitur placements, staf yang login di Visitor juga tidak melihat iklan'
);
select throws_ok(
  $$ select * from public.placement_facts('e6250000-0000-4000-8000-0000000000a0',
       current_date - 1, current_date + 1) $$,
  'IM422', 'Iklan & Sponsor tidak termasuk paket lisensi ini.',
  'Tanpa fitur placements, laporan iklan ditolak'
);
reset role;
set local role anon;
select is_empty(
  $$ select * from public.live_placements('e6250000-0000-4000-8000-0000000000a0') $$,
  'Tanpa fitur placements, anon tidak melihat iklan'
);
reset role;

select * from finish();
rollback;
