-- Publish terjadwal: membuat, membatalkan, dan menjalankan jadwal atas nama penjadwal (T-536).
begin;
create extension if not exists pgtap with schema extensions;

select plan(36);

insert into auth.users (id, email) values
  ('e5360000-0000-4000-8000-000000000001', 'ad@schedule.test'),
  ('e5360000-0000-4000-8000-000000000002', 'ed@schedule.test'),
  ('e5360000-0000-4000-8000-000000000003', 'vw@schedule.test'),
  ('e5360000-0000-4000-8000-000000000004', 'ad2@schedule.test');
insert into public.profiles (user_id, full_name, email, role, all_venues) values
  ('e5360000-0000-4000-8000-000000000001', 'AD Jadwal', 'ad@schedule.test', 'admin', true),
  ('e5360000-0000-4000-8000-000000000002', 'ED Jadwal', 'ed@schedule.test', 'editor', true),
  ('e5360000-0000-4000-8000-000000000003', 'VW Jadwal', 'vw@schedule.test', 'viewer', true),
  ('e5360000-0000-4000-8000-000000000004', 'AD2 Jadwal', 'ad2@schedule.test', 'admin', true);
insert into public.venues (id, name, timezone) values
  ('a5360000-0000-4000-8000-00000000000a', 'Venue Uji Jadwal', 'Asia/Makassar');

create function pg_temp.as_user(p_id uuid) returns void
language sql as $$
  select set_config('request.jwt.claims', json_build_object('sub', p_id, 'role', 'authenticated')::text, true)
$$;

create function pg_temp.schedule(p_status text) returns uuid
language sql as $$
  select id from public.publish_schedules
  where venue_id = 'a5360000-0000-4000-8000-00000000000a' and status = p_status
  order by created_at desc, id limit 1
$$;

create function pg_temp.events(p_action text) returns int
language sql as $$
  select count(*)::int from public.audit_events
  where action = p_action and entity_id = 'a5360000-0000-4000-8000-00000000000a'
$$;

-- ---------------------------------------------------------------------
-- Membuat dan membatalkan: hanya Admin dan Super Admin (TC-SEC-79)
-- ---------------------------------------------------------------------
set local role authenticated;

select pg_temp.as_user('e5360000-0000-4000-8000-000000000002');
select throws_ok(
  $$ select public.schedule_publish('a5360000-0000-4000-8000-00000000000a', now() + interval '1 hour') $$,
  '42501', 'Hanya Admin dan Super Admin yang bisa menjadwalkan publish.',
  'Editor tidak bisa menjadwalkan publish'
);
select pg_temp.as_user('e5360000-0000-4000-8000-000000000003');
select throws_ok(
  $$ select public.schedule_publish('a5360000-0000-4000-8000-00000000000a', now() + interval '1 hour') $$,
  '42501', null, 'Viewer tidak bisa menjadwalkan publish'
);
select throws_ok(
  $$ insert into public.publish_schedules (venue_id, run_at, created_by)
     values ('a5360000-0000-4000-8000-00000000000a', now(), 'e5360000-0000-4000-8000-000000000003') $$,
  '42501', null, 'Tabel jadwal tidak bisa ditulis langsung'
);

select pg_temp.as_user('e5360000-0000-4000-8000-000000000001');
select throws_ok(
  $$ select public.schedule_publish('a5360000-0000-4000-8000-00000000000a', now() - interval '1 minute') $$,
  '22023', 'Waktu terbit harus di masa depan.', 'Waktu lampau ditolak'
);
select throws_ok(
  $$ select public.schedule_publish('a5360000-0000-4000-8000-00000000000a', now() + interval '2 years') $$,
  '22023', null, 'Waktu lebih dari setahun ditolak'
);
select lives_ok(
  $$ select public.schedule_publish('a5360000-0000-4000-8000-00000000000a', now() + interval '1 hour', ' Rilis malam ') $$,
  'Admin menjadwalkan publish'
);
select is(
  (select notes || '|' || created_by::text from public.publish_schedules where id = pg_temp.schedule('pending')),
  'Rilis malam|e5360000-0000-4000-8000-000000000001',
  'Jadwal menyimpan catatan dan penjadwal'
);
select throws_ok(
  $$ select public.schedule_publish('a5360000-0000-4000-8000-00000000000a', now() + interval '2 hours') $$,
  'IM409', null, 'Satu venue hanya punya satu jadwal menunggu'
);
reset role;
select is(pg_temp.events('publish_scheduled'), 1, 'Pembuatan jadwal tercatat di audit');
set local role authenticated;

select pg_temp.as_user('e5360000-0000-4000-8000-000000000002');
select is((select count(*)::int from public.publish_schedules), 1, 'Editor melihat jadwal venue');
select throws_ok(
  format('select public.cancel_publish_schedule(%L)', pg_temp.schedule('pending')),
  '42501', null, 'Editor tidak bisa membatalkan jadwal'
);

-- Admin lain di venue yang sama boleh membatalkan.
select pg_temp.as_user('e5360000-0000-4000-8000-000000000004');
select is(
  (select status from public.cancel_publish_schedule(pg_temp.schedule('pending'))),
  'cancelled', 'Admin membatalkan jadwal'
);
select throws_ok(
  format('select public.cancel_publish_schedule(%L)', pg_temp.schedule('cancelled')),
  'IM409', null, 'Jadwal yang sudah dibatalkan tidak bisa dibatalkan lagi'
);
reset role;
select is(pg_temp.events('publish_schedule_cancelled'), 1, 'Pembatalan tercatat di audit');

-- ---------------------------------------------------------------------
-- Jadwal yang dibatalkan tidak dijalankan (TC-ADM-11)
-- ---------------------------------------------------------------------
reset role;
update public.publish_schedules set run_at = now() - interval '1 minute'
where id = pg_temp.schedule('cancelled');

set local role authenticated;
select throws_ok(
  $$ select * from public.publish_schedules_due() $$,
  '42501', null, 'Pengguna tidak bisa memanggil fungsi penjalan jadwal'
);

set local role service_role;
select is((select count(*)::int from public.publish_schedules_due()), 0,
  'Jadwal yang dibatalkan tidak jatuh tempo');
select is(
  (select count(*)::int from public.scheduled_publish_begin(pg_temp.schedule('cancelled'))), 0,
  'Jadwal yang dibatalkan tidak memesan versi'
);

-- ---------------------------------------------------------------------
-- Berjalan pada waktunya atas nama penjadwal (TC-ADM-09)
-- ---------------------------------------------------------------------
set local role authenticated;
select pg_temp.as_user('e5360000-0000-4000-8000-000000000001');
select lives_ok($$ select public.schedule_publish('a5360000-0000-4000-8000-00000000000a', now() + interval '1 hour') $$, 'Jadwal baru');

set local role service_role;
select is(
  (select count(*)::int from public.scheduled_publish_begin(pg_temp.schedule('pending'))), 0,
  'Jadwal yang belum waktunya tidak dijalankan'
);

reset role;
update public.publish_schedules set run_at = now() - interval '1 second'
where id = pg_temp.schedule('pending');

set local role service_role;
select is((select count(*)::int from public.publish_schedules_due()), 1, 'Jadwal jatuh tempo');
select is(
  (select version from public.scheduled_publish_begin(pg_temp.schedule('pending'))), 1,
  'Versi dipesan atas nama penjadwal'
);
select is(
  (select published_by::text from public.publications
   where venue_id = 'a5360000-0000-4000-8000-00000000000a' and version = 1),
  'e5360000-0000-4000-8000-000000000001', 'Penerbit versi adalah penjadwal'
);
select ok(public.scheduled_publish_finish(pg_temp.schedule('running')), 'Versi diaktifkan');
select is(
  (select publication_version from public.publish_schedules where id = pg_temp.schedule('published')),
  1, 'Jadwal selesai dengan versi yang terbit'
);
reset role;
select is(
  (select user_id::text || '|' || (details ? 'schedule_id')::text from public.audit_events
   where action = 'publish' and entity_id = 'a5360000-0000-4000-8000-00000000000a'),
  'e5360000-0000-4000-8000-000000000001|true', 'Audit publish mencatat penjadwal dan jadwalnya'
);

-- ---------------------------------------------------------------------
-- Draft bermasalah: batal, notifikasi, audit (TC-ADM-10)
-- ---------------------------------------------------------------------
set local role authenticated;
select pg_temp.as_user('e5360000-0000-4000-8000-000000000001');
select lives_ok($$ select public.schedule_publish('a5360000-0000-4000-8000-00000000000a', now() + interval '1 hour') $$, 'Jadwal baru');
reset role;
update public.publish_schedules set run_at = now() - interval '1 second'
where id = pg_temp.schedule('pending');

set local role service_role;
select is(
  (select version from public.scheduled_publish_begin(pg_temp.schedule('pending'))), 2,
  'Versi 2 dipesan'
);
select ok(
  not public.scheduled_publish_finish(pg_temp.schedule('running'), 'Publish dibatalkan: 2 Error validasi harus diperbaiki dulu.'),
  'Draft bermasalah tidak terbit'
);
reset role;
select is(
  (select count(*)::int from public.publications
   where venue_id = 'a5360000-0000-4000-8000-00000000000a' and version = 2),
  0, 'Pesanan versi dibatalkan'
);
select is(
  (select user_id::text || '|' || (details ->> 'error') from public.audit_events
   where action = 'publish_schedule_failed' and entity_id = 'a5360000-0000-4000-8000-00000000000a'),
  'e5360000-0000-4000-8000-000000000001|Publish dibatalkan: 2 Error validasi harus diperbaiki dulu.',
  'Kegagalan tercatat di audit atas nama penjadwal'
);
select is(
  (select array_agg(user_id::text order by user_id) from public.account_notices
   where kind = 'publish' and details ->> 'origin' = 'scheduled_failed'
     and details ->> 'venue' = 'Venue Uji Jadwal' and user_id::text like 'e536%'),
  array['e5360000-0000-4000-8000-000000000001', 'e5360000-0000-4000-8000-000000000004'],
  'Penjadwal dan Admin venue diberi tahu (Super Admin instalasi juga)'
);

-- ---------------------------------------------------------------------
-- Penjadwal dinonaktifkan sebelum waktunya (TC-ADM-11)
-- ---------------------------------------------------------------------
set local role authenticated;
select pg_temp.as_user('e5360000-0000-4000-8000-000000000001');
select lives_ok($$ select public.schedule_publish('a5360000-0000-4000-8000-00000000000a', now() + interval '1 hour') $$, 'Jadwal baru');
reset role;
update public.publish_schedules set run_at = now() - interval '1 second'
where id = pg_temp.schedule('pending');
update public.profiles set is_active = false where user_id = 'e5360000-0000-4000-8000-000000000001';

set local role service_role;
select is(
  (select count(*)::int from public.scheduled_publish_begin(pg_temp.schedule('pending'))), 0,
  'Penjadwal nonaktif tidak bisa memesan versi'
);
reset role;
select is(
  (select count(*)::int from public.publish_schedules
   where venue_id = 'a5360000-0000-4000-8000-00000000000a' and status = 'failed'),
  2, 'Jadwal penjadwal nonaktif gagal'
);

-- ---------------------------------------------------------------------
-- Rahasia pg_cron
-- ---------------------------------------------------------------------
set local role service_role;
select ok(not public.publish_schedule_authorized('salah'), 'Rahasia salah ditolak');
reset role;
select ok(
  public.publish_schedule_authorized(
    (select decrypted_secret from vault.decrypted_secrets where name = 'publish_schedule_secret')),
  'Rahasia Vault diterima'
);

select * from finish();
rollback;
