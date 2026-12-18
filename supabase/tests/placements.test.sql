-- Iklan dan sponsor (T-623a): fitur lisensi, validasi, moderasi, RLS anon, slot eksklusif, cron,
-- gambar. TC-ADS-01–07, 11, TC-SEC-82, TC-SEC-83.
begin;
create extension if not exists pgtap with schema extensions;

select plan(38);

insert into auth.users (id, email) values
  ('e6230000-0000-4000-8000-000000000001', 'ed@placement.test'),
  ('e6230000-0000-4000-8000-000000000002', 'adm@placement.test'),
  ('e6230000-0000-4000-8000-000000000003', 'op@placement.test'),
  ('e6230000-0000-4000-8000-000000000004', 'vw@placement.test');
insert into public.profiles (user_id, full_name, email, role) values
  ('e6230000-0000-4000-8000-000000000001', 'ED', 'ed@placement.test', 'editor'),
  ('e6230000-0000-4000-8000-000000000002', 'ADM', 'adm@placement.test', 'admin'),
  ('e6230000-0000-4000-8000-000000000003', 'OP', 'op@placement.test', 'operator'),
  ('e6230000-0000-4000-8000-000000000004', 'VW', 'vw@placement.test', 'viewer');

create function pg_temp.features(p_features text[]) returns void
language sql as $$
  update public.licenses set is_current = false where is_current;
  insert into public.licenses (license_id, payload, signature, status, source)
  values ('LIC-ADS-' || array_to_string(p_features, '-'), jsonb_build_object(
    'validFrom', '2020-01-01T00:00:00Z', 'validUntil', '2099-01-01T00:00:00Z',
    'features', to_jsonb(p_features)), 'x', 'active', 'manual');
$$;

create function pg_temp.as_user(p_id text) returns void
language sql as $$
  select set_config('request.jwt.claims',
    json_build_object('sub', p_id, 'role', 'authenticated')::text, true);
$$;

create temp table target as select v.id as venue_id from public.venues v limit 1;
insert into public.venues (id, name, slug, is_private) values
  ('e6230000-0000-4000-8000-0000000000a0', 'Venue Privat', 'venue-privat-iklan', true);
insert into public.location_types (id, venue_id, name) values
  ('e6230000-0000-4000-8000-0000000000b0', (select venue_id from target), 'Ruang'),
  ('e6230000-0000-4000-8000-0000000000b1', 'e6230000-0000-4000-8000-0000000000a0', 'Ruang');
insert into public.locations (id, venue_id, location_type_id, name) values
  ('e6230000-0000-4000-8000-0000000000c0', (select venue_id from target),
   'e6230000-0000-4000-8000-0000000000b0', 'Kafe'),
  ('e6230000-0000-4000-8000-0000000000c1', 'e6230000-0000-4000-8000-0000000000a0',
   'e6230000-0000-4000-8000-0000000000b1', 'Kafe Lain'),
  ('e6230000-0000-4000-8000-0000000000c2', (select venue_id from target),
   'e6230000-0000-4000-8000-0000000000b0', 'Apotek');
grant select on target to authenticated;

-- Tanpa fitur lisensi (TC-ADS-11)
select pg_temp.features(array['events']);
set local role authenticated;
select pg_temp.as_user('e6230000-0000-4000-8000-000000000001');
select throws_ok(
  $$ insert into public.placements (venue_id, slot, title_id, advertiser_name, starts_at, ends_at)
     select venue_id, 'visitor_banner', 'Diskon', 'PT Contoh', now(), now() + interval '1 day'
     from target $$,
  'IM422', 'Iklan & Sponsor tidak termasuk paket lisensi ini.',
  'TC-ADS-11: tanpa fitur placements, server menolak iklan baru'
);
reset role;

select pg_temp.features(array['placements']);
set local role authenticated;
select pg_temp.as_user('e6230000-0000-4000-8000-000000000001');

-- CRUD dan validasi (TC-ADS-01, 02)
select lives_ok(
  $$ insert into public.placements (id, venue_id, kind, slot, title_id, advertiser_name,
       link_url, location_id, starts_at, ends_at)
     select 'e6230000-0000-4000-8000-0000000000d1', venue_id, 'ad', 'visitor_banner',
       '  Diskon Kopi  ', '  Kafe Contoh  ', 'https://contoh.test/promo',
       'e6230000-0000-4000-8000-0000000000c0', now() - interval '1 hour',
       now() + interval '1 day' from target $$,
  'TC-ADS-01: Editor membuat iklan'
);
select results_eq(
  $$ select status::text, title_id, advertiser_name from public.placements
     where id = 'e6230000-0000-4000-8000-0000000000d1' $$,
  $$ values ('draft', 'Diskon Kopi', 'Kafe Contoh') $$,
  'TC-ADS-01: tersimpan sebagai draft, teks dirapikan'
);
select throws_ok(
  $$ insert into public.placements (venue_id, slot, title_id, advertiser_name, starts_at, ends_at)
     select venue_id, 'visitor_banner', 'Mundur', 'PT', now(), now() - interval '1 minute'
     from target $$,
  'IM422', 'Waktu selesai harus setelah waktu mulai.', 'TC-ADS-02: selesai sebelum mulai ditolak'
);
select throws_ok(
  $$ insert into public.placements (venue_id, slot, title_id, advertiser_name, starts_at, ends_at)
     select venue_id, 'visitor_banner', 'Panjang', 'PT', now(), now() + interval '1 year 1 day'
     from target $$,
  'IM422', 'Durasi tayang paling lama 1 tahun.', 'TC-ADS-02: durasi lebih dari 1 tahun ditolak'
);
select throws_ok(
  $$ insert into public.placements (venue_id, slot, title_id, advertiser_name, starts_at, ends_at)
     select venue_id, 'visitor_banner', '  ', 'PT', now(), now() + interval '1 day' from target $$,
  '23514', null, 'TC-ADS-02: judul ID kosong ditolak'
);
select throws_ok(
  $$ insert into public.placements (venue_id, slot, title_id, advertiser_name, link_url,
       starts_at, ends_at)
     select venue_id, 'visitor_banner', 'Http', 'PT', 'http://contoh.test', now(),
       now() + interval '1 day' from target $$,
  '23514', null, 'TC-ADS-02: tautan bukan https:// ditolak'
);
select throws_ok(
  $$ insert into public.placements (venue_id, slot, title_id, advertiser_name, link_url,
       starts_at, ends_at)
     select venue_id, 'visitor_banner', 'Skrip', 'PT', 'javascript:alert(1)', now(),
       now() + interval '1 day' from target $$,
  '23514', null, 'Tautan javascript: ditolak'
);
select throws_ok(
  $$ insert into public.placements (venue_id, slot, title_id, advertiser_name, starts_at, ends_at,
       location_id)
     select venue_id, 'visitor_banner', 'Lokasi lain', 'PT', now(), now() + interval '1 day',
       'e6230000-0000-4000-8000-0000000000c1' from target $$,
  'IM422', 'Lokasi sasaran bukan milik venue ini.', 'Lokasi sasaran venue lain ditolak'
);
select throws_ok(
  $$ insert into public.placement_locations (placement_id, location_id)
     values ('e6230000-0000-4000-8000-0000000000d1', 'e6230000-0000-4000-8000-0000000000c1') $$,
  'IM422', 'Lokasi bukan milik venue iklan ini.', 'Lokasi unggulan venue lain ditolak'
);

-- Moderasi (TC-ADS-03, TC-SEC-83)
select lives_ok(
  $$ update public.placements set status = 'pending_review'
     where id = 'e6230000-0000-4000-8000-0000000000d1' $$,
  'TC-ADS-03: Editor mengajukan'
);
select throws_ok(
  $$ update public.placements set status = 'approved'
     where id = 'e6230000-0000-4000-8000-0000000000d1' $$,
  '42501', 'Hanya Admin yang dapat menyetujui atau menolak iklan.',
  'TC-ADS-03: Editor tidak bisa menyetujui iklannya sendiri lewat API'
);
select throws_ok(
  $$ insert into public.placements (venue_id, slot, status, title_id, advertiser_name,
       starts_at, ends_at)
     select venue_id, 'visitor_banner', 'approved', 'Langsung', 'PT', now(),
       now() + interval '1 day' from target $$,
  '42501', 'Hanya Admin yang dapat menyetujui atau menolak iklan.',
  'TC-SEC-83: Editor tidak bisa membuat iklan langsung disetujui'
);
select throws_ok(
  $$ update public.placements set status = 'rejected', reject_reason = 'Tidak sesuai'
     where id = 'e6230000-0000-4000-8000-0000000000d1' $$,
  '42501', 'Hanya Admin yang dapat menyetujui atau menolak iklan.',
  'TC-SEC-83: Editor tidak bisa menolak'
);
select lives_ok(
  $$ update public.placements set moderated_by = 'e6230000-0000-4000-8000-000000000001',
       moderated_at = now() where id = 'e6230000-0000-4000-8000-0000000000d1' $$,
  'Editor mengisi kolom moderasi sendiri'
);
select is(
  (select moderated_by from public.placements where id = 'e6230000-0000-4000-8000-0000000000d1'),
  null, 'Kolom moderasi tidak bisa dipalsukan'
);

select pg_temp.as_user('e6230000-0000-4000-8000-000000000002');
select throws_ok(
  $$ update public.placements set status = 'rejected'
     where id = 'e6230000-0000-4000-8000-0000000000d1' $$,
  'IM422', 'Alasan penolakan wajib diisi.', 'TC-ADS-04: tolak tanpa alasan ditolak'
);
select lives_ok(
  $$ update public.placements set status = 'approved'
     where id = 'e6230000-0000-4000-8000-0000000000d1' $$,
  'TC-ADS-04: Admin menyetujui'
);
select results_eq(
  $$ select status::text, moderated_by from public.placements
     where id = 'e6230000-0000-4000-8000-0000000000d1' $$,
  $$ values ('approved', 'e6230000-0000-4000-8000-000000000002'::uuid) $$,
  'Persetujuan mencatat Admin yang menyetujui'
);
insert into public.placements (id, venue_id, slot, status, title_id, advertiser_name, starts_at,
  ends_at, image_path, reject_reason) values
  ('e6230000-0000-4000-8000-0000000000d2', (select venue_id from target), 'infopoint_idle',
   'approved', 'Disetujui', 'PT', now() - interval '1 hour', now() + interval '1 day',
   'placements/' || (select venue_id from target) || '/gambar.png', null),
  ('e6230000-0000-4000-8000-0000000000d3', (select venue_id from target), 'visitor_banner',
   'approved', 'Belum mulai', 'PT', now() + interval '1 day', now() + interval '2 days', null, null),
  ('e6230000-0000-4000-8000-0000000000d4', (select venue_id from target), 'visitor_banner',
   'approved', 'Kedaluwarsa', 'PT', now() - interval '2 days', now() - interval '1 day', null, null),
  ('e6230000-0000-4000-8000-0000000000d5', (select venue_id from target), 'visitor_banner',
   'rejected', 'Ditolak', 'PT', now() - interval '1 hour', now() + interval '1 day', null, 'Gambar buram'),
  ('e6230000-0000-4000-8000-0000000000d6', 'e6230000-0000-4000-8000-0000000000a0',
   'visitor_banner', 'approved', 'Venue privat', 'PT', now() - interval '1 hour',
   now() + interval '1 day', null, null);
insert into public.placement_locations (placement_id, location_id) values
  ('e6230000-0000-4000-8000-0000000000d2', 'e6230000-0000-4000-8000-0000000000c0');
select is(
  (select status::text from public.placements where id = 'e6230000-0000-4000-8000-0000000000d2'),
  'pending_review', 'Menambah lokasi unggulan pada iklan disetujui mengembalikannya ke antrean'
);
update public.placements set status = 'approved' where id = 'e6230000-0000-4000-8000-0000000000d2';

-- Operator dan Viewer (TC-SEC-82)
select pg_temp.as_user('e6230000-0000-4000-8000-000000000003');
select throws_ok(
  $$ insert into public.placements (venue_id, slot, title_id, advertiser_name, starts_at, ends_at)
     select venue_id, 'visitor_banner', 'Operator', 'PT', now(), now() + interval '1 day'
     from target $$,
  '42501', null, 'TC-SEC-82: Operator tidak bisa membuat iklan'
);
select pg_temp.as_user('e6230000-0000-4000-8000-000000000004');
select is_empty(
  $$ update public.placements set title_id = 'Viewer'
     where id = 'e6230000-0000-4000-8000-0000000000d1' returning id $$,
  'TC-SEC-82: Viewer tidak bisa mengubah iklan'
);
reset role;

-- anon (TC-ADS-04, 06)
set local role anon;
select set_config('request.jwt.claims', '{"role": "anon"}', true);
select set_eq(
  $$ select title_id from public.placements $$,
  array['Diskon Kopi', 'Disetujui'],
  'TC-ADS-06: anon hanya membaca yang disetujui, sedang berlaku, dan bukan venue privat'
);
select is(
  (select count(*)::int from public.placement_locations), 1,
  'anon membaca lokasi unggulan iklan yang tampil'
);
select throws_ok(
  $$ insert into public.placements (venue_id, slot, title_id, advertiser_name, starts_at, ends_at)
     select (select id from public.venues limit 1), 'visitor_banner', 'Anon', 'PT', now(),
       now() + interval '1 day' $$,
  '42501', null, 'TC-SEC-82: anon tidak bisa menulis'
);
reset role;

-- Mengubah iklan disetujui (TC-ADS-05)
set local role authenticated;
select pg_temp.as_user('e6230000-0000-4000-8000-000000000001');
select lives_ok(
  $$ update public.placements set title_id = 'Diskon Kopi 50%'
     where id = 'e6230000-0000-4000-8000-0000000000d1' $$,
  'TC-ADS-05: Editor mengubah iklan yang sudah disetujui'
);
select results_eq(
  $$ select status::text, moderated_by from public.placements
     where id = 'e6230000-0000-4000-8000-0000000000d1' $$,
  $$ values ('pending_review', null::uuid) $$,
  'TC-ADS-05: kembali ke pending_review'
);
reset role;
set local role anon;
select is_empty(
  $$ select id from public.placements where id = 'e6230000-0000-4000-8000-0000000000d1' $$,
  'TC-ADS-05: hilang dari anon sampai disetujui lagi'
);
reset role;

-- Slot sponsor pencarian eksklusif (TC-ADS-07)
set local role authenticated;
select pg_temp.as_user('e6230000-0000-4000-8000-000000000001');
insert into public.placements (id, venue_id, kind, slot, status, title_id, advertiser_name,
  starts_at, ends_at)
select 'e6230000-0000-4000-8000-0000000000e1', venue_id, 'sponsor', 'search_featured',
  'pending_review', 'Sponsor A', 'PT A', now(), now() + interval '10 days' from target;
select lives_ok(
  $$ insert into public.placements (id, venue_id, kind, slot, title_id, advertiser_name,
       starts_at, ends_at)
     select 'e6230000-0000-4000-8000-0000000000e2', venue_id, 'sponsor', 'search_featured',
       'Sponsor B', 'PT B', now() + interval '5 days', now() + interval '15 days' from target $$,
  'Draft yang tumpang tindih boleh disiapkan'
);
select throws_ok(
  $$ update public.placements set status = 'pending_review'
     where id = 'e6230000-0000-4000-8000-0000000000e2' $$,
  'IM422', 'Slot sponsor pencarian sudah dipakai sponsor lain pada rentang waktu ini.',
  'TC-ADS-07: sponsor kedua pada rentang tumpang tindih ditolak'
);
select lives_ok(
  $$ update public.placements set status = 'pending_review',
       starts_at = now() + interval '10 days', ends_at = now() + interval '20 days'
     where id = 'e6230000-0000-4000-8000-0000000000e2' $$,
  'Sponsor kedua setelah rentang pertama diterima'
);

-- Mengakhiri (cron) dan gambar
reset role;
select pg_temp.features(array['events']);
select is(app.end_expired_placements(), 1, 'Cron mengakhiri iklan yang lewat ends_at');
select is(
  (select status::text from public.placements where id = 'e6230000-0000-4000-8000-0000000000d4'),
  'ended', 'Iklan kedaluwarsa menjadi ended, juga tanpa fitur lisensi'
);
set local role anon;
select is_empty($$ select id from public.placements $$,
  'TC-ADS-11: tanpa fitur placements, Visitor tidak membaca iklan');
reset role;
select pg_temp.features(array['placements']);
select ok(
  app.asset_in_use('public-assets',
    'placements/' || (select venue_id from target) || '/gambar.png'),
  'Gambar yang dirujuk iklan dihitung terpakai, sehingga tidak bisa dihapus dan ditimpa'
);
select throws_ok(
  $$ insert into storage.objects (bucket_id, name, metadata)
     select 'public-assets', 'placements/' || venue_id || '/besar.png',
       '{"size": 2097153, "mimetype": "image/png"}' from target $$,
  'IM422', 'Gambar iklan terlalu besar. Maksimal 2 MB.', 'Gambar lebih dari 2 MB ditolak'
);
select throws_ok(
  $$ insert into storage.objects (bucket_id, name, metadata)
     select 'public-assets', 'placements/' || venue_id || '/animasi.gif',
       '{"size": 1000, "mimetype": "image/gif"}' from target $$,
  'IM422', 'Gambar iklan harus berupa PNG, JPG, atau WebP.', 'Gambar selain PNG/JPG/WebP ditolak'
);
select is_empty(
  $$ select policyname from pg_policies where schemaname = 'storage' and tablename = 'objects'
     and policyname like 'public_assets_placements_%' and cmd = 'UPDATE' $$,
  'Tidak ada policy update untuk gambar iklan'
);

select * from finish();
rollback;
