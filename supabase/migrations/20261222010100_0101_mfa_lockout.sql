-- =====================================================================
-- 0101_mfa_lockout.sql — batas percobaan kode 2FA (T-592c)
-- GoTrue hanya membatasi verifikasi kode per IP, dan di instalasi klien batas itu mati (tanpa
-- GOTRUE_RATE_LIMIT_HEADER). Pemegang password bisa menebak kode 6 digit tanpa henti. Hook ini
-- mengunci aplikasi autentikator 15 menit setelah 5 kode salah, sama dengan penguncian password
-- (0021), dan memberi tahu pemilik akun lewat email.
-- =====================================================================

-- Per aplikasi, bukan per pengguna: reset 2FA dan kode cadangan menghapus aplikasinya, sehingga
-- kuncinya ikut hilang.
create table app.mfa_attempts (
  factor_id uuid primary key references auth.mfa_factors (id) on delete cascade,
  failures integer not null default 0,
  locked_until timestamptz
);
revoke all on app.mfa_attempts from public, anon, authenticated;

alter table public.account_notices drop constraint account_notices_kind_check;
alter table public.account_notices add constraint account_notices_kind_check
  check (kind in ('account_locked', 'mfa_locked', 'backup_failed', 'disk_high', 'cert_expiring',
                  'load_high', 'license_reminder', 'publish', 'closure_created'));

create function app.hook_mfa_verification_attempt(event jsonb)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  c_max_failures constant integer := 5;
  c_lock_duration constant interval := interval '15 minutes';
  c_continue constant jsonb := '{"decision": "continue"}';
  v_user_id uuid := (event ->> 'user_id')::uuid;
  v_factor_id uuid := (event ->> 'factor_id')::uuid;
  v_attempts app.mfa_attempts;
  v_failures integer;
begin
  -- Aplikasi yang sedang dipasang: kuncinya masih tampil di layar pemiliknya, tidak ada yang ditebak.
  if not exists (
    select 1 from auth.mfa_factors f where f.id = v_factor_id and f.status = 'verified'
  ) then
    return c_continue;
  end if;

  -- Baris dikunci agar percobaan serentak dihitung satu per satu.
  insert into app.mfa_attempts (factor_id) values (v_factor_id) on conflict do nothing;
  select * into v_attempts from app.mfa_attempts a where a.factor_id = v_factor_id for update;

  if v_attempts.locked_until > now() then
    -- Galat, bukan keputusan 'reject': reject membuat GoTrue mengeluarkan semua sesi pemilik akun,
    -- sehingga pemegang password bisa terus mengganggunya.
    return jsonb_build_object('error', jsonb_build_object(
      'http_code', 429,
      'message', 'Terlalu banyak kode salah. Tunggu 15 menit, lalu coba lagi.'));
  end if;

  if coalesce((event ->> 'valid')::boolean, false) then
    update app.mfa_attempts a set failures = 0, locked_until = null where a.factor_id = v_factor_id;
    return c_continue;
  end if;

  -- Kunci yang sudah lewat masanya memulai hitungan baru.
  v_failures := case when v_attempts.locked_until is null then v_attempts.failures else 0 end + 1;
  update app.mfa_attempts a
  set failures = v_failures,
      locked_until = case when v_failures >= c_max_failures then now() + c_lock_duration end
  where a.factor_id = v_factor_id;

  if exists (select 1 from public.profiles p where p.user_id = v_user_id) then
    insert into public.audit_events (user_id, action, entity, entity_id, details)
    values (v_user_id, 'login_failed', 'user', v_user_id,
            jsonb_build_object('reason', 'invalid_mfa_code', 'failures', v_failures));
    if v_failures = c_max_failures then
      perform app.request_account_notice(v_user_id, 'mfa_locked');
    end if;
  end if;
  return c_continue;
end
$$;

revoke execute on function app.hook_mfa_verification_attempt(jsonb) from public, anon, authenticated;
grant execute on function app.hook_mfa_verification_attempt(jsonb) to supabase_auth_admin;
