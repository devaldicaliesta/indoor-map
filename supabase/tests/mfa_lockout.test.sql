-- T-592c: batas percobaan kode 2FA lewat Auth Hook (5 kali salah = kunci 15 menit per aplikasi).
begin;
create extension if not exists pgtap with schema extensions;

select plan(18);

insert into auth.users (id, email) values
  ('f59c0000-0000-4000-8000-000000000001', 'kode@mfa.test'),
  ('f59c0000-0000-4000-8000-000000000002', 'super@mfa.test');
insert into public.profiles (user_id, full_name, email, role, all_venues) values
  ('f59c0000-0000-4000-8000-000000000001', 'Uji Kode', 'kode@mfa.test', 'editor', true),
  ('f59c0000-0000-4000-8000-000000000002', 'Super', 'super@mfa.test', 'super_admin', true);
insert into auth.mfa_factors (id, user_id, friendly_name, factor_type, status, created_at, updated_at, secret)
values
  ('f59c1000-0000-4000-8000-000000000001', 'f59c0000-0000-4000-8000-000000000001', 'A', 'totp',
   'verified', now(), now(), 'JBSWY3DPEHPK3PXP'),
  ('f59c1000-0000-4000-8000-000000000002', 'f59c0000-0000-4000-8000-000000000001', 'B', 'totp',
   'unverified', now(), now(), 'JBSWY3DPEHPK3PXP');

create function pg_temp.attempt(p_valid boolean, p_factor text default '1') returns jsonb
language sql as $$
  select app.hook_mfa_verification_attempt(jsonb_build_object(
    'user_id', 'f59c0000-0000-4000-8000-000000000001',
    'factor_id', 'f59c1000-0000-4000-8000-00000000000' || p_factor,
    'factor_type', 'totp', 'valid', p_valid))
$$;
create function pg_temp.locked() returns boolean
language sql as $$
  select coalesce((select a.locked_until > now() from app.mfa_attempts a
                   where a.factor_id = 'f59c1000-0000-4000-8000-000000000001'), false)
$$;

-- ---- Hanya GoTrue yang boleh memanggil hook ----
select ok(
  not has_function_privilege('authenticated', 'app.hook_mfa_verification_attempt(jsonb)', 'execute')
  and not has_function_privilege('anon', 'app.hook_mfa_verification_attempt(jsonb)', 'execute'),
  'anon dan pengguna login tidak bisa memanggil hook');
select ok(
  has_function_privilege('supabase_auth_admin', 'app.hook_mfa_verification_attempt(jsonb)', 'execute'),
  'GoTrue (supabase_auth_admin) boleh memanggil hook');
select ok(
  not has_table_privilege('authenticated', 'app.mfa_attempts', 'select, insert, update, delete')
  and not has_table_privilege('anon', 'app.mfa_attempts', 'select, insert, update, delete'),
  'Penghitung tidak bisa dibaca atau diubah klien');

-- ---- Kode benar memulai hitungan baru ----
select pg_temp.attempt(false) from generate_series(1, 4);
select is(pg_temp.locked(), false, '4 kali salah belum mengunci');
select is(pg_temp.attempt(true) ->> 'decision', 'continue', 'Kode benar diterima');
select pg_temp.attempt(false) from generate_series(1, 4);
select is(pg_temp.locked(), false, 'Kode benar menghapus hitungan sebelumnya');

-- ---- Kode salah ke-5 mengunci; kode benar pun ditolak tanpa mengeluarkan sesi lain ----
select is(pg_temp.attempt(false) ->> 'decision', 'continue',
  'Kode salah ke-5: GoTrue tetap yang menolak');
select ok(
  (select locked_until between now() + interval '14 minutes' and now() + interval '16 minutes'
   from app.mfa_attempts where factor_id = 'f59c1000-0000-4000-8000-000000000001'),
  'Terkunci 15 menit');
select is(pg_temp.attempt(true) -> 'error' ->> 'http_code', '429',
  'Kode benar ditolak selama terkunci');
select is(pg_temp.attempt(true) ->> 'decision', null,
  'Bukan keputusan reject: GoTrue akan mengeluarkan semua sesi pemilik akun');

-- ---- Jejak: audit per kode salah (bukan per percobaan saat terkunci) dan satu email ----
select is(
  (select count(*)::int from public.audit_events
   where user_id = 'f59c0000-0000-4000-8000-000000000001' and action = 'login_failed'
     and details ->> 'reason' = 'invalid_mfa_code'),
  9, 'Setiap kode salah tercatat; percobaan saat terkunci tidak menambah catatan');
select is(
  (select count(*)::int from public.account_notices
   where user_id = 'f59c0000-0000-4000-8000-000000000001' and kind = 'mfa_locked'),
  1, 'Pemilik akun diberi tahu sekali');

-- ---- Kunci berakhir ----
update app.mfa_attempts set locked_until = now() - interval '1 second';
select pg_temp.attempt(false);
select is(
  (select row(failures, locked_until)::text from app.mfa_attempts
   where factor_id = 'f59c1000-0000-4000-8000-000000000001'),
  '(1,)', 'Setelah kunci berakhir hitungan mulai lagi dari satu');

-- ---- Pendaftaran aplikasi baru tidak dihitung ----
select pg_temp.attempt(false, '2') from generate_series(1, 6);
select is(pg_temp.attempt(true, '2') ->> 'decision', 'continue',
  'Salah ketik saat memasang aplikasi tidak mengunci');

-- ---- Akun tanpa profil tetap dibatasi ----
insert into auth.users (id, email) values ('f59c0000-0000-4000-8000-000000000003', 'lain@mfa.test');
insert into auth.mfa_factors (id, user_id, friendly_name, factor_type, status, created_at, updated_at, secret)
values ('f59c1000-0000-4000-8000-000000000003', 'f59c0000-0000-4000-8000-000000000003', 'C', 'totp',
        'verified', now(), now(), 'JBSWY3DPEHPK3PXP');
create function pg_temp.attempt_no_profile() returns jsonb
language sql as $$
  select app.hook_mfa_verification_attempt(
    '{"user_id": "f59c0000-0000-4000-8000-000000000003", "valid": false,
      "factor_id": "f59c1000-0000-4000-8000-000000000003", "factor_type": "totp"}')
$$;
select lives_ok($$ select pg_temp.attempt_no_profile() from generate_series(1, 5) $$,
  'Kode salah dari akun tanpa profil tidak gagal di audit atau email');
select is(pg_temp.attempt_no_profile() -> 'error' ->> 'http_code', '429',
  'Akun tanpa profil ikut terkunci');

-- ---- Reset oleh Super Admin membuka kunci ----
select pg_temp.attempt(false) from generate_series(1, 4);
select is(pg_temp.locked(), true, 'Terkunci lagi');
select set_config('request.jwt.claims',
  '{"sub": "f59c0000-0000-4000-8000-000000000002", "role": "authenticated", "aal": "aal1"}', true);
select public.user_mfa_reset('f59c0000-0000-4000-8000-000000000001');
select is(
  (select count(*)::int from app.mfa_attempts
   where factor_id = 'f59c1000-0000-4000-8000-000000000001'),
  0, 'Reset 2FA menghapus kuncinya bersama aplikasi lama');

select * from finish();
rollback;
