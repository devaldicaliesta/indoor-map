begin;
create extension if not exists pgtap with schema extensions;

select plan(24);

delete from app.server_health;
delete from app.backup_runs;
delete from app.health_alerts;
delete from public.account_notices;
insert into auth.users (id, email) values
  ('f5970000-0000-4000-8000-000000000011', 'super@watch.test');
insert into public.profiles (user_id, full_name, email, role, is_active) values
  ('f5970000-0000-4000-8000-000000000011', 'Super', 'super@watch.test', 'super_admin', true);
update public.profiles set is_active = false
where role = 'super_admin' and user_id <> 'f5970000-0000-4000-8000-000000000011';
insert into app.server_settings (key, value) values ('functions_url', 'http://watch.invalid/functions/v1')
on conflict (key) do update set value = excluded.value;

create or replace function app.database_started_at() returns timestamptz
language sql stable set search_path = '' as $$ select now() - interval '1 day' $$;

create function pg_temp.reported(p_age interval) returns void
language sql as $$
  insert into app.server_health (id, reported_at) values (true, now() - p_age)
  on conflict (id) do update set reported_at = excluded.reported_at
$$;

create function pg_temp.silent_notices() returns integer
language sql as $$
  select count(*)::int from public.account_notices where kind = 'agent_silent'
$$;

create function pg_temp.queued(p_id uuid) returns integer
language sql as $$
  select count(*)::int from net.http_request_queue q
  where q.url = 'http://watch.invalid/functions/v1/account-notice'
    and convert_from(q.body, 'UTF8')::jsonb ->> 'id' = p_id::text
$$;

create function pg_temp.resent(p_kind text, p_age interval, p_sent boolean default false)
returns integer
language plpgsql as $$
begin
  delete from public.account_notices;
  insert into public.account_notices (user_id, kind, created_at, retry_at, sent_at)
  values ('f5970000-0000-4000-8000-000000000011', p_kind, now() - p_age,
          now() - p_age + interval '5 minutes', case when p_sent then now() end);
  return app.resend_notices();
end
$$;

select app.health_watch();
select is(pg_temp.silent_notices(), 0, 'Server yang belum pernah melapor tidak dianggap berhenti');

select pg_temp.reported(interval '19 minutes');
select app.health_watch();
select is(pg_temp.silent_notices(), 0, 'Laporan 19 menit lalu belum memicu email');

select pg_temp.reported(interval '21 minutes');
select app.health_watch();
select is(pg_temp.silent_notices(), 1, 'Laporan 21 menit lalu memicu satu email');
select is(
  (select (details ->> 'last_report_at')::timestamptz from public.account_notices
   where kind = 'agent_silent'),
  now() - interval '21 minutes', 'Email menyebut waktu laporan terakhir');
select is(
  (select pg_temp.queued(id) from public.account_notices where kind = 'agent_silent'), 1,
  'Email langsung dikirim');
select app.health_watch();
select is(pg_temp.silent_notices(), 1, 'Pemeriksaan berikutnya tidak mengirim email lagi');
select app.health_backup_result(true, null);
select is(pg_temp.silent_notices(), 1, 'Hasil backup selama agen berhenti tidak mengirim email lagi');

select set_config('request.jwt.claims', json_build_object(
  'sub', 'f5970000-0000-4000-8000-000000000011', 'role', 'authenticated', 'aal', 'aal1')::text, true);
select is(public.system_health() -> 'alerts', '[]'::jsonb,
  'Halaman tetap memakai pesan laporan basi miliknya sendiri');

select app.health_report('{"version": "1.4.0"}');
select is((select count(*)::int from app.health_alerts), 0, 'Laporan baru menutup kejadian');

create or replace function app.database_started_at() returns timestamptz
language sql stable set search_path = '' as $$ select now() - interval '5 minutes' $$;
select pg_temp.reported(interval '9 hours');
select app.health_watch();
select is(pg_temp.silent_notices(), 1, 'Server yang baru dinyalakan diberi waktu untuk melapor');

select is(pg_temp.resent('publish', interval '4 minutes'), 0, 'Email berumur 4 menit belum dikirim ulang');
select is(pg_temp.resent('publish', interval '6 minutes'), 1, 'Email gagal berumur 6 menit dikirim ulang');
select is((select pg_temp.queued(id) from public.account_notices), 1,
  'Pengiriman ulang memanggil fungsi email dengan id yang sama');
select is((select retry_at from public.account_notices), now() + interval '6 minutes',
  'Jeda percobaan berikutnya bertambah');
select is(app.resend_notices(), 0, 'Tidak diulang sebelum jedanya lewat');
select is(pg_temp.resent('publish', interval '10 hours'), 1, 'Email gagal berumur 10 jam masih dikirim ulang');
select is((select retry_at from public.account_notices), now() + interval '1 hour',
  'Jeda paling lama satu jam');
select is(pg_temp.resent('publish', interval '6 minutes', true), 0, 'Email terkirim tidak diulang');
select is(
  pg_temp.resent('publish', interval '25 hours') + pg_temp.resent('account_locked', interval '61 minutes'),
  0, 'Email yang sudah basi tidak dikirim');
select is(pg_temp.resent('disk_high', interval '6 minutes'), 0,
  'Peringatan server yang sudah pulih tidak dikirim');
insert into app.health_alerts (kind, since) values ('disk_high', now() - interval '6 minutes');
select is(pg_temp.resent('disk_high', interval '6 minutes'), 1,
  'Peringatan server yang masih berlangsung dikirim ulang');

insert into public.notification_preferences (user_id, kind, enabled)
values ('f5970000-0000-4000-8000-000000000011', 'publish', false);
select is(pg_temp.resent('publish', interval '6 minutes'), 0,
  'Penerima yang sudah berhenti berlangganan tidak dikirimi');

delete from app.server_settings where key = 'functions_url';
select is(pg_temp.resent('license_reminder', interval '6 minutes'), 0,
  'Tanpa alamat fungsi tidak ada yang dikirim');

set local role authenticated;
select throws_ok($$ select app.health_watch() $$, '42501', null,
  'Pengguna login tidak bisa menjalankan pemeriksaan');
reset role;

select * from finish();
rollback;
