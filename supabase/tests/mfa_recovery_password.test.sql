-- T-592d: kode cadangan dan reset 2FA membatalkan password lama, sesi lain, dan token sesi itu.
begin;
create extension if not exists pgtap with schema extensions;

select plan(19);

insert into auth.users (id, email, encrypted_password, is_sso_user) values
  ('f59d0000-0000-4000-8000-000000000001', 'super@pulih.test', 'hash-lama', false),
  ('f59d0000-0000-4000-8000-000000000002', 'editor@pulih.test', 'hash-lama', false),
  ('f59d0000-0000-4000-8000-000000000003', 'sso@pulih.test', null, true),
  ('f59d0000-0000-4000-8000-000000000004', 'undangan@pulih.test', '', false);
insert into public.profiles (user_id, full_name, email, role, all_venues) values
  ('f59d0000-0000-4000-8000-000000000001', 'Super', 'super@pulih.test', 'super_admin', true),
  ('f59d0000-0000-4000-8000-000000000002', 'Editor', 'editor@pulih.test', 'editor', true),
  ('f59d0000-0000-4000-8000-000000000003', 'Akun SSO', 'sso@pulih.test', 'editor', true),
  ('f59d0000-0000-4000-8000-000000000004', 'Undangan', 'undangan@pulih.test', 'editor', true);
insert into auth.sessions (id, user_id, aal, created_at, updated_at) values
  ('f59d1000-0000-4000-8000-000000000001', 'f59d0000-0000-4000-8000-000000000002', 'aal1', now(), now()),
  ('f59d1000-0000-4000-8000-000000000002', 'f59d0000-0000-4000-8000-000000000002', 'aal1', now(), now());

create function pg_temp.with_app() returns void
language sql as $$
  insert into auth.mfa_factors (id, user_id, friendly_name, factor_type, status, created_at, updated_at, secret)
  values ('f59d2000-0000-4000-8000-000000000001', 'f59d0000-0000-4000-8000-000000000002', 'A', 'totp',
          'verified', now(), now(), 'JBSWY3DPEHPK3PXP');
  insert into app.mfa_recovery_codes (user_id, code_hash)
  values ('f59d0000-0000-4000-8000-000000000002',
          encode(extensions.digest('ABCDEFGH23', 'sha256'), 'hex'));
$$;
create function pg_temp.as_session(p_user text, p_session text, p_aal text default 'aal1') returns void
language sql as $$
  select set_config('request.jwt.claims', json_strip_nulls(json_build_object(
    'sub', 'f59d0000-0000-4000-8000-00000000000' || p_user, 'role', 'authenticated', 'aal', p_aal,
    'session_id', 'f59d1000-0000-4000-8000-00000000000' || p_session))::text, true)
$$;
create function pg_temp.has_password() returns boolean
language sql as $$
  select coalesce(encrypted_password, '') <> '' from auth.users
  where id = 'f59d0000-0000-4000-8000-000000000002'
$$;
select pg_temp.with_app();

select ok(not has_function_privilege('authenticated', 'app.release_mfa(uuid, uuid)', 'execute')
  and not has_function_privilege('anon', 'app.release_mfa(uuid, uuid)', 'execute'),
  'Klien tidak bisa membatalkan password akun secara langsung');

-- ---- Kode salah tidak menahan kode yang benar ----
select pg_temp.as_session('2', '1');
select public.mfa_recover('AAAAA-AAAAA') from generate_series(1, 5);
select throws_ok($$ select public.mfa_recover('AAAAA-AAAAA') $$, 'IM429', null,
  'Kode salah keenam dibatasi');
select is(pg_temp.has_password(), true, 'Kode salah tidak menyentuh password');
select is(public.mfa_recover('ABCDE-FGH23'), true, 'Kode benar tetap diterima walau jatah salah habis');

-- ---- Password lama dan sesi lain batal; sesi pemulih tetap ada ----
select is(pg_temp.has_password(), false, 'Password lama dibatalkan');
select is(
  (select array_agg(id::text) from auth.sessions
   where user_id = 'f59d0000-0000-4000-8000-000000000002'),
  array['f59d1000-0000-4000-8000-000000000001'], 'Hanya sesi pemulih yang tersisa');
select is((select row(password_missing, satisfied)::text from public.mfa_status()), '(t,t)',
  'Sesi pemulih diminta membuat password baru');
select is(app.user_role(), 'editor', 'Sesi pemulih tetap berlaku');

-- ---- Token sesi yang dicabut ditolak walau belum kedaluwarsa ----
select pg_temp.as_session('2', '2', 'aal2');
select is(app.user_role(), null, 'Token sesi lain tidak punya hak lagi');
select is(app.current_user_id(), null, 'Token sesi lain dianggap tamu');
select is((select count(*)::int from public.mfa_status()), 0, 'Tanpa keadaan 2FA');
set local role authenticated;
select results_eq($$ select full_name from public.profiles $$, array['Editor'],
  'Hanya profil sendiri yang masih terbaca, untuk pesan di halaman masuk');
reset role;
select throws_ok($$ select public.mfa_recovery_codes_generate() $$, 'IM403', null,
  'Token aal2 dari sesi yang dicabut tidak bisa membuat kode cadangan');

-- ---- Klaim tanpa sesi (penjadwal publish) tetap berlaku ----
select set_config('request.jwt.claims',
  '{"sub": "f59d0000-0000-4000-8000-000000000001", "role": "authenticated"}', true);
select is(app.user_role(), 'super_admin', 'Klaim tanpa session_id tetap punya hak');

-- ---- Reset oleh Super Admin ----
update auth.users set encrypted_password = 'hash-baru' where id = 'f59d0000-0000-4000-8000-000000000002';
select pg_temp.with_app();
select public.user_mfa_reset('f59d0000-0000-4000-8000-000000000002');
select is(pg_temp.has_password(), false, 'Reset 2FA membatalkan password');
select is(
  (select count(*)::int from auth.sessions where user_id = 'f59d0000-0000-4000-8000-000000000002')
  + (select count(*)::int from auth.mfa_factors where user_id = 'f59d0000-0000-4000-8000-000000000002')
  + (select count(*)::int from app.mfa_recovery_codes where user_id = 'f59d0000-0000-4000-8000-000000000002'),
  0, 'Reset 2FA mencabut semua sesi, aplikasi, dan kode cadangan');

-- ---- Akun SSO tidak punya password; undangan yang belum selesai diminta membuatnya ----
select set_config('request.jwt.claims',
  '{"sub": "f59d0000-0000-4000-8000-000000000003", "role": "authenticated"}', true);
select is((select password_missing from public.mfa_status()), false, 'Akun SSO tidak diminta password');
select set_config('request.jwt.claims',
  '{"sub": "f59d0000-0000-4000-8000-000000000004", "role": "authenticated"}', true);
select is((select password_missing from public.mfa_status()), true, 'Undangan tanpa password diminta');
select set_config('request.jwt.claims',
  '{"sub": "f59d0000-0000-4000-8000-000000000001", "role": "authenticated"}', true);
update auth.users set encrypted_password = 'hash' where id = 'f59d0000-0000-4000-8000-000000000001';
select is((select password_missing from public.mfa_status()), false, 'Akun berpassword tidak diminta');

select * from finish();
rollback;
