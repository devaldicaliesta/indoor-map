-- =====================================================================
-- 0103_lockout_keeps_sessions.sql — akun terkunci tidak mengeluarkan pemiliknya (T-592d)
-- Penguncian dipicu siapa pun yang tahu email pengguna. Percobaan masuk ke akun terkunci dulu
-- menyuruh Supabase Auth mencabut semua sesi pemilik, dan sejak 0102 pencabutan itu langsung
-- menghentikan pekerjaannya. Isi fungsi sama dengan 0021 kecuali `should_logout_user` saat terkunci.
-- =====================================================================

create or replace function app.hook_password_verification_attempt(event jsonb)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  c_max_failures constant integer := 5;
  c_lock_duration constant interval := interval '15 minutes';
  -- Pesan bawaan GoTrue untuk email/password salah; dipakai juga saat terkunci.
  c_invalid_credentials constant text := 'Invalid login credentials';
  v_user_id uuid := (event ->> 'user_id')::uuid;
  v_valid boolean := coalesce((event ->> 'valid')::boolean, false);
  v_profile public.profiles;
  v_failures integer;
begin
  select * into v_profile from public.profiles where user_id = v_user_id for update;

  -- Akun tanpa profil tidak diatur di sini; Admin menolaknya setelah login.
  if not found then
    return jsonb_build_object('decision', 'continue');
  end if;

  if v_profile.locked_until is not null and v_profile.locked_until > now() then
    insert into public.audit_events (user_id, action, entity, entity_id, details)
    values (v_user_id, 'login_failed', 'user', v_user_id, jsonb_build_object('reason', 'locked'));
    return jsonb_build_object(
      'decision', 'reject',
      'message', c_invalid_credentials,
      'should_logout_user', false
    );
  end if;

  -- Kunci yang sudah lewat masanya memulai hitungan baru.
  v_failures := case when v_profile.locked_until is null then v_profile.failed_login_count else 0 end;

  if not v_valid then
    v_failures := v_failures + 1;
    update public.profiles
    set failed_login_count = v_failures,
        locked_until = case when v_failures >= c_max_failures then now() + c_lock_duration end
    where user_id = v_user_id;
    insert into public.audit_events (user_id, action, entity, entity_id, details)
    values (v_user_id, 'login_failed', 'user', v_user_id,
            jsonb_build_object('reason', 'invalid_password', 'failures', v_failures));
    if v_failures = c_max_failures then
      perform app.request_account_notice(v_user_id, 'account_locked');
    end if;
    -- GoTrue tetap menolak password yang salah dengan pesan umum.
    return jsonb_build_object('decision', 'continue');
  end if;

  -- Hanya terlihat oleh pemegang password yang benar, jadi tidak membocorkan akun.
  if not v_profile.is_active then
    insert into public.audit_events (user_id, action, entity, entity_id, details)
    values (v_user_id, 'login_failed', 'user', v_user_id, jsonb_build_object('reason', 'inactive'));
    return jsonb_build_object(
      'decision', 'reject',
      'message', 'Akun Anda dinonaktifkan. Hubungi Super Admin.',
      'should_logout_user', true
    );
  end if;

  update public.profiles set failed_login_count = 0, locked_until = null where user_id = v_user_id;
  insert into public.audit_events (user_id, action, entity, entity_id)
  values (v_user_id, 'login', 'user', v_user_id);
  return jsonb_build_object('decision', 'continue');
end
$$;
