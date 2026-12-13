-- T-592b: akun SSO didaftarkan Super Admin beserta role-nya; penyedia dan akun hanya untuk Super Admin.
begin;
create extension if not exists pgtap with schema extensions;
delete from app.server_settings where key in ('hosting_mode', 'trial_capacity');

select plan(22);

insert into auth.users (id, email) values
  ('f5930000-0000-4000-8000-000000000001', 'super@sso.test'),
  ('f5930000-0000-4000-8000-000000000002', 'admin@sso.test'),
  ('f5930000-0000-4000-8000-000000000003', 'lama@kampus-sso.test');
insert into public.profiles (user_id, full_name, email, role, all_venues) values
  ('f5930000-0000-4000-8000-000000000001', 'Super', 'super@sso.test', 'super_admin', true),
  ('f5930000-0000-4000-8000-000000000002', 'Admin', 'admin@sso.test', 'admin', true),
  ('f5930000-0000-4000-8000-000000000003', 'Akun Password', 'lama@kampus-sso.test', 'viewer', true);

-- Penyedia seperti yang ditulis GoTrue saat Super Admin menempel metadata IdP.
insert into auth.sso_providers (id, created_at, updated_at) values
  ('f5931000-0000-4000-8000-000000000001', now(), now()),
  ('f5931000-0000-4000-8000-000000000002', now(), now());
insert into auth.saml_providers (id, sso_provider_id, entity_id, metadata_xml, created_at, updated_at)
values
  (gen_random_uuid(), 'f5931000-0000-4000-8000-000000000001', 'https://idp.kampus-sso.test',
   '<EntityDescriptor/>', now(), now()),
  (gen_random_uuid(), 'f5931000-0000-4000-8000-000000000002', 'https://idp.lain-sso.test',
   '<EntityDescriptor/>', now(), now());
insert into auth.sso_domains (id, sso_provider_id, domain, created_at, updated_at) values
  (gen_random_uuid(), 'f5931000-0000-4000-8000-000000000001', 'kampus-sso.test', now(), now()),
  (gen_random_uuid(), 'f5931000-0000-4000-8000-000000000002', 'lain-sso.test', now(), now());

create function pg_temp.as_user(p_id uuid) returns void
language sql as $$
  select set_config('request.jwt.claims',
    json_build_object('sub', p_id, 'role', 'authenticated', 'aal', 'aal1')::text, true)
$$;

-- ---- Tamu: hanya tahu ada SSO atau tidak ----
set local role anon;
select is(public.sso_login_available(), true, 'Halaman masuk tahu SSO tersedia');
select throws_ok($$ select * from public.sso_providers_list() $$, '42501', null,
  'Tamu tidak bisa membaca daftar penyedia');

-- ---- Selain Super Admin ditolak ----
set local role authenticated;
select pg_temp.as_user('f5930000-0000-4000-8000-000000000002');
select throws_ok(
  $$ select public.sso_account_register('f5931000-0000-4000-8000-000000000001',
       'sari@kampus-sso.test', 'Sari', 'super_admin') $$,
  '42501', null, 'Admin tidak bisa mendaftarkan akun SSO (apalagi sebagai Super Admin)');
select throws_ok($$ select * from public.sso_providers_list() $$, '42501', null,
  'Admin tidak bisa membaca penyedia SSO');
select throws_ok($$ select * from public.sso_accounts_list() $$, '42501', null,
  'Admin tidak bisa membaca akun SSO');

-- ---- Super Admin mendaftarkan akun ----
select pg_temp.as_user('f5930000-0000-4000-8000-000000000001');
select lives_ok(
  $$ select public.sso_account_register('f5931000-0000-4000-8000-000000000001',
       '  Sari@Kampus-SSO.test ', 'Sari Wulandari', 'editor') $$,
  'Super Admin mendaftarkan akun SSO');

reset role;
select is(
  (select row(u.is_sso_user, u.encrypted_password is null, p.role, p.all_venues)::text
   from auth.users u join public.profiles p on p.user_id = u.id
   where u.email = 'sari@kampus-sso.test'),
  '(t,t,editor,t)', 'Akun SSO tanpa password, role sesuai pendaftaran, email dinormalkan');
select is(
  (select i.provider || ' ' || i.provider_id from auth.identities i
   join auth.users u on u.id = i.user_id where u.email = 'sari@kampus-sso.test'),
  'sso:f5931000-0000-4000-8000-000000000001 pending:sari@kampus-sso.test',
  'Identitas di domain tautan penyedia, subject tidak mungkin dikirim IdP');
select ok(
  exists (select 1 from public.audit_events
          where action = 'sso_account_registered' and module = 'users'
            and user_id = 'f5930000-0000-4000-8000-000000000001'
            and details ->> 'role' = 'editor' and not details ? 'email'
            and entity_id = (select id from auth.users where email = 'sari@kampus-sso.test')),
  'Pendaftaran tercatat di audit modul Pengguna, tanpa email');

set local role authenticated;
select pg_temp.as_user('f5930000-0000-4000-8000-000000000001');
select is(
  (select row(email, role, is_active, provider_id)::text from public.sso_accounts_list()),
  '(sari@kampus-sso.test,editor,t,f5931000-0000-4000-8000-000000000001)',
  'Akun terdaftar tampil di daftar akun SSO');
select is(
  (select array_agg(accounts order by entity_id) from public.sso_providers_list()
   where entity_id like '%sso.test'),
  array[1, 0], 'Jumlah akun per penyedia');
select is(
  (select domains from public.sso_providers_list() where entity_id = 'https://idp.kampus-sso.test'),
  array['kampus-sso.test'], 'Domain penyedia ikut di daftar');

-- Login pertama: GoTrue menambah identitas dengan subject IdP ke akun yang sama.
reset role;
insert into auth.identities (id, user_id, provider_id, provider, identity_data, created_at, updated_at)
select gen_random_uuid(), u.id, 'sari@kampus-sso.test', 'sso:f5931000-0000-4000-8000-000000000001',
       '{"sub": "sari@kampus-sso.test"}', now(), now()
from auth.users u where u.email = 'sari@kampus-sso.test';
set local role authenticated;
select pg_temp.as_user('f5930000-0000-4000-8000-000000000001');
select is((select count(*)::int from public.sso_accounts_list()), 1,
  'Setelah login pertama akun tetap satu baris');

-- ---- Aturan pendaftaran ----
select throws_ok(
  $$ select public.sso_account_register('f5931000-0000-4000-8000-000000000001',
       'sari@kampus-sso.test', 'Sari', 'viewer') $$,
  'IM409', 'Email sari@kampus-sso.test sudah terdaftar.', 'Email SSO yang sama tidak bisa didaftarkan dua kali');
select throws_ok(
  $$ select public.sso_account_register('f5931000-0000-4000-8000-000000000001',
       'lama@kampus-sso.test', 'Lama', 'viewer') $$,
  'IM409', 'Email lama@kampus-sso.test sudah terdaftar.',
  'Email yang sudah punya akun password tidak bisa jadi akun SSO');
select throws_ok(
  $$ select public.sso_account_register('f5931000-0000-4000-8000-000000000001',
       'budi@lain-sso.test', 'Budi', 'viewer') $$,
  'IM409', 'Domain email lain-sso.test bukan milik penyedia SSO ini.',
  'Email di luar domain penyedia ditolak');
select throws_ok(
  $$ select public.sso_account_register('f5931000-0000-4000-8000-000000000001',
       'bukan-email', 'Budi', 'viewer') $$,
  'IM400', null, 'Email tidak sah ditolak');
select throws_ok(
  $$ select public.sso_account_register('f5931000-0000-4000-8000-000000000001',
       'budi@kampus-sso.test', '  ', 'viewer') $$,
  'IM400', null, 'Nama kosong ditolak');

-- Kuota pengguna lisensi berlaku sama dengan undangan biasa.
reset role;
update public.licenses set is_current = false where is_current;
insert into public.licenses (license_id, payload, signature, status, source)
values ('LIC-SSO', jsonb_build_object(
  'validFrom', '2020-01-01T00:00:00Z', 'validUntil', '2099-01-01T00:00:00Z',
  'features', jsonb_build_array(), 'quota', jsonb_build_object('users', app.quota_used('users'))),
  'x', 'active', 'manual');
set local role authenticated;
select pg_temp.as_user('f5930000-0000-4000-8000-000000000001');
select throws_ok(
  $$ select public.sso_account_register('f5931000-0000-4000-8000-000000000001',
       'budi@kampus-sso.test', 'Budi', 'viewer') $$,
  'IM422', null, 'Kuota pengguna penuh: pendaftaran SSO ditolak');
reset role;
select is((select count(*)::int from auth.users where email = 'budi@kampus-sso.test'), 0,
  'Akun Auth tidak tertinggal saat pendaftaran ditolak');

-- Tanpa penyedia aktif tombol SSO disembunyikan.
update auth.sso_providers set disabled = true;
set local role anon;
select is(public.sso_login_available(), false, 'Tanpa penyedia aktif SSO tidak ditawarkan');

reset role;
select is(
  (select count(*)::int from information_schema.role_routine_grants
   where routine_name in ('sso_account_register', 'sso_providers_list', 'sso_accounts_list')
     and grantee in ('anon', 'PUBLIC')),
  0, 'Fungsi pengelolaan SSO tidak bisa dipanggil anon');

select * from finish();
rollback;
