-- Masa simpan analitik yang bisa diatur (T-601b, bagian analitik TC-KOM-02).
begin;
create extension if not exists pgtap with schema extensions;

select plan(11);

insert into auth.users (id, email) values
  ('e6010000-0000-4000-8000-000000000001', 'ad@analytics-retention.test');
insert into public.profiles (user_id, full_name, email, role) values
  ('e6010000-0000-4000-8000-000000000001', 'AD', 'ad@analytics-retention.test', 'admin');
insert into public.venues (id, name, slug, timezone) values
  ('e6010000-0000-4000-8000-0000000000a0', 'Venue Retensi', 'venue-retensi', 'Asia/Jakarta');

select results_eq(
  $$ select analytics_raw_retention_days, analytics_daily_retention_days
     from public.system_settings $$,
  $$ values (90, 730) $$,
  'Bawaan sama dengan masa simpan sebelum bisa diatur: mentah 90 hari, ringkasan 730 hari'
);

set local role authenticated;
select set_config('request.jwt.claims',
  '{"sub": "e6010000-0000-4000-8000-000000000001", "role": "authenticated"}', true);
update public.system_settings set analytics_raw_retention_days = 7;
reset role;
select is(
  (select analytics_raw_retention_days from public.system_settings), 90,
  'Admin tidak bisa mengubah masa simpan analitik (RLS)'
);

select throws_ok(
  $$ update public.system_settings set analytics_raw_retention_days = 6 $$,
  '23514', null, 'Masa simpan mentah di bawah 7 hari ditolak (rollup butuh data hari kemarin)'
);
select throws_ok(
  $$ update public.system_settings set analytics_raw_retention_days = 366 $$,
  '23514', null, 'Masa simpan mentah di atas 365 hari ditolak'
);
select throws_ok(
  $$ update public.system_settings set analytics_daily_retention_days = 29 $$,
  '23514', null, 'Masa simpan ringkasan di bawah 30 hari ditolak'
);
select throws_ok(
  $$ update public.system_settings set analytics_daily_retention_days = 3651 $$,
  '23514', null, 'Masa simpan ringkasan di atas 3650 hari ditolak'
);

update public.system_settings
  set analytics_raw_retention_days = 30, analytics_daily_retention_days = 60;

insert into public.analytics_events (venue_id, occurred_at, kind, source, language, device) values
  ('e6010000-0000-4000-8000-0000000000a0', '2026-11-01 12:00+00', 'visit', 'direct', 'id', 'mobile'),
  ('e6010000-0000-4000-8000-0000000000a0', '2026-11-03 12:00+00', 'visit', 'link', 'en', 'tablet');
insert into public.analytics_daily (venue_id, day, metric, key, count) values
  ('e6010000-0000-4000-8000-0000000000a0', '2026-10-01', 'kind', 'visit', 5),
  ('e6010000-0000-4000-8000-0000000000a0', '2026-10-03', 'kind', 'visit', 7);
insert into public.analytics_rollups (venue_id, day) values
  ('e6010000-0000-4000-8000-0000000000a0', '2026-10-01'),
  ('e6010000-0000-4000-8000-0000000000a0', '2026-10-03');

-- 2 Desember 2026 12.00 UTC: batas mentah 2 November, batas ringkasan 3 Oktober.
select lives_ok(
  $$ select app.analytics_rollup('2026-12-02 12:00+00') $$,
  'Job analytics-rollup berjalan dengan masa simpan dari Pengaturan Sistem'
);
select results_eq(
  $$ select source::text from public.analytics_events
     where venue_id = 'e6010000-0000-4000-8000-0000000000a0' order by occurred_at $$,
  $$ values ('link') $$,
  'Data mentah lebih tua dari 30 hari dihapus, yang lebih baru tetap'
);
select results_eq(
  $$ select day::text, count from public.analytics_daily
     where venue_id = 'e6010000-0000-4000-8000-0000000000a0' and day < '2026-11-01'
     order by day $$,
  $$ values ('2026-10-03', 7) $$,
  'Ringkasan harian lebih tua dari 60 hari dihapus, yang lebih baru tetap'
);
select results_eq(
  $$ select day::text from public.analytics_rollups
     where venue_id = 'e6010000-0000-4000-8000-0000000000a0' and day < '2026-11-01'
     order by day $$,
  $$ values ('2026-10-03') $$,
  'Penanda rollup hari yang ringkasannya dihapus ikut dihapus'
);
select is(
  (select count(*)::int from cron.job where jobname = 'analytics-rollup'),
  1, 'Job analytics-rollup tetap terjadwal'
);

select * from finish();
rollback;
