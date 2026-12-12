-- T-597: Kesehatan sistem — laporan agen, hasil backup, peringatan sekali per kejadian, hak baca.
begin;
create extension if not exists pgtap with schema extensions;

select plan(32);

delete from app.server_health;
delete from app.backup_runs;
delete from app.health_alerts;
insert into auth.users (id, email) values
  ('f5970000-0000-4000-8000-000000000001', 'super@health.test'),
  ('f5970000-0000-4000-8000-000000000002', 'admin@health.test'),
  ('f5970000-0000-4000-8000-000000000003', 'super-nonaktif@health.test');
insert into public.profiles (user_id, full_name, email, role, is_active) values
  ('f5970000-0000-4000-8000-000000000001', 'Super', 'super@health.test', 'super_admin', true),
  ('f5970000-0000-4000-8000-000000000002', 'Admin', 'admin@health.test', 'admin', true),
  ('f5970000-0000-4000-8000-000000000003', 'Nonaktif', 'super-nonaktif@health.test',
   'super_admin', false);
-- Hanya Super Admin uji yang aktif, agar jumlah email bisa dihitung pasti.
update public.profiles set is_active = false
where role = 'super_admin' and user_id <> 'f5970000-0000-4000-8000-000000000001';

create function pg_temp.as_user(p_id uuid) returns void
language sql as $$
  select set_config('request.jwt.claims',
    json_build_object('sub', p_id, 'role', 'authenticated', 'aal', 'aal1')::text, true)
$$;

create function pg_temp.notices(p_kind text) returns integer
language sql as $$ select count(*)::int from public.account_notices where kind = p_kind $$;

create function pg_temp.report(p_used bigint, p_cert_days integer) returns void
language sql as $$
  select app.health_report(jsonb_build_object(
    'version', '1.4.0',
    'services', jsonb_build_array(
      jsonb_build_object('name', 'db', 'state', 'running', 'health', 'healthy'),
      jsonb_build_object('name', 'auth', 'state', 'exited', 'health', '')),
    'disks', jsonb_build_array(
      jsonb_build_object('path', '/var/lib/docker', 'total', 100, 'used', p_used),
      jsonb_build_object('path', '/opt/panduarah', 'total', 100, 'used', 10)),
    'cert', jsonb_build_object('domain', 'admin.rs.test',
      'expires_at', now() + make_interval(days => p_cert_days))))
$$;

-- Beban server: 2 inti, RAM 1000 byte; disk dan sertifikat tetap normal.
create function pg_temp.load(p_load_15 numeric, p_available bigint) returns void
language sql as $$
  select app.health_report(jsonb_build_object(
    'version', '1.4.0', 'services', '[]'::jsonb, 'disks', '[]'::jsonb,
    'load', jsonb_build_object('one', p_load_15, 'five', p_load_15, 'fifteen', p_load_15,
      'cpus', 2),
    'memory', jsonb_build_object('total', 1000, 'available', p_available)))
$$;

-- ---- Hak baca ----
set local role anon;
select throws_ok($$ select public.system_health() $$, '42501', null,
  'Pengunjung tanpa login tidak bisa membaca kesehatan sistem');
reset role;
select pg_temp.as_user('f5970000-0000-4000-8000-000000000002');
select throws_ok($$ select public.system_health() $$, '42501', null,
  'Admin (bukan Super Admin) tidak bisa membaca kesehatan sistem');
set local role authenticated;
select throws_ok($$ select app.health_report('{}') $$, '42501', null,
  'Pengguna login tidak bisa menulis laporan agen');
select throws_ok($$ select app.health_backup_result(true, null) $$, '42501', null,
  'Pengguna login tidak bisa mencatat hasil backup');
reset role;

select pg_temp.as_user('f5970000-0000-4000-8000-000000000001');
select is(public.system_health() -> 'report', 'null'::jsonb, 'Sebelum agen melapor: tanpa laporan');
select is(public.system_health() -> 'alerts', '[]'::jsonb, 'Tanpa laporan: tanpa peringatan');

-- ---- Laporan agen ----
select throws_ok($$ select app.health_report('[]') $$, '22023', null, 'Laporan bukan objek ditolak');
select pg_temp.report(85, 30);
select is(
  public.system_health() #>> '{report,app_version}', '1.4.0', 'Versi aplikasi tersimpan');
select is(
  jsonb_array_length(public.system_health() #> '{report,services}'), 2, 'Status layanan tersimpan');
select is(public.system_health() -> 'alerts', '[]'::jsonb,
  'Disk tepat 85% dan sertifikat 30 hari belum memicu peringatan');

-- ---- Backup gagal 2 kali berturut-turut ----
select app.health_backup_result(false, 'pg_basebackup: koneksi ditolak');
select is(pg_temp.notices('backup_failed'), 0, 'Satu kegagalan backup belum memicu email');
select app.health_backup_result(true, null);
select app.health_backup_result(false, 'disk penuh');
select is(pg_temp.notices('backup_failed'), 0, 'Gagal–berhasil–gagal bukan dua kali berturut-turut');
select app.health_backup_result(false, 'disk penuh lagi');
select is(pg_temp.notices('backup_failed'), 1,
  'Dua kegagalan berturut-turut: satu email per Super Admin aktif');
select is(
  (select user_id from public.account_notices where kind = 'backup_failed'),
  'f5970000-0000-4000-8000-000000000001'::uuid,
  'Email hanya ke Super Admin aktif, bukan Admin atau Super Admin nonaktif');
select is(
  (select details ->> 'message' from public.account_notices where kind = 'backup_failed'),
  'disk penuh lagi', 'Email memuat pesan kegagalan terakhir');
select ok(
  public.system_health() -> 'alerts' @> '[{"kind": "backup_failed"}]',
  'Halaman menampilkan peringatan backup gagal');
select app.health_backup_result(false, 'masih gagal');
select is(pg_temp.notices('backup_failed'), 1, 'Kegagalan ketiga tidak mengirim email lagi');
select app.health_backup_result(true, null);
select is((select count(*)::int from app.health_alerts where kind = 'backup_failed'), 0,
  'Backup berhasil memulihkan kejadian');
select app.health_backup_result(false, 'a');
select app.health_backup_result(false, 'b');
select is(pg_temp.notices('backup_failed'), 2, 'Kejadian baru setelah pulih mengirim email lagi');

-- ---- Disk dan sertifikat ----
select pg_temp.report(86, 13);
select is(pg_temp.notices('disk_high'), 1, 'Disk 86% memicu email');
select is(pg_temp.notices('cert_expiring'), 1, 'Sertifikat 13 hari lagi memicu email');
select is(
  (select details ->> 'percent' from app.health_alerts where kind = 'disk_high'), '86',
  'Peringatan disk menyebut persentasenya');
select pg_temp.report(87, 12);
select is(pg_temp.notices('disk_high') + pg_temp.notices('cert_expiring'), 2,
  'Laporan berikutnya selama kejadian berlangsung tidak mengirim email lagi');

-- ---- Beban CPU dan RAM ----
select pg_temp.load(2, 500);
select is(pg_temp.notices('load_high'), 0, 'Load 15 menit sama dengan jumlah inti belum memicu email');
select is(public.system_health() #>> '{report,cpu_count}', '2', 'Jumlah inti dan beban tersimpan');
select pg_temp.load(2.5, 500);
select is(pg_temp.notices('load_high'), 1, 'Load 15 menit di atas jumlah inti memicu email');
select is(
  (select details from app.health_alerts where kind = 'load_high'),
  '{"cpus": 2, "load_15": 2.50, "memory_available_percent": 50}'::jsonb,
  'Peringatan beban menyebut load, jumlah inti, dan RAM tersedia');
select pg_temp.load(1.8, 500);
select is((select count(*)::int from app.health_alerts where kind = 'load_high'), 1,
  'Load turun sedikit di bawah jumlah inti: kejadian belum pulih');
select pg_temp.load(1.5, 500);
select pg_temp.load(1.9, 500);
select is(pg_temp.notices('load_high'), 1,
  'Setelah pulih di bawah 80%, load naik lagi tanpa melewati jumlah inti tidak mengirim email');
select pg_temp.load(0.5, 90);
select is(pg_temp.notices('load_high'), 2, 'RAM tersedia di bawah 10% memicu email baru');
select pg_temp.load(0.5, 120);
select is((select count(*)::int from app.health_alerts where kind = 'load_high'), 1,
  'RAM 12%: kejadian belum pulih sampai RAM tersedia kembali 15%');

-- ---- Riwayat backup dibatasi ----
select app.health_backup_result(true, null) from generate_series(1, 70);
select is((select count(*)::int from app.backup_runs), 60, 'Riwayat backup disimpan 60 terakhir');

select * from finish();
rollback;
