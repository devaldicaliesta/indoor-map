-- =====================================================================
-- 0102_recovery_revokes_password.sql — pemulihan 2FA membatalkan password lama (T-592d)
-- Kode cadangan dan reset 2FA melepas aplikasi autentikator, sedangkan password lama dan sesi lain
-- tetap berlaku: pemegang password yang bocor lalu masuk tanpa kode, atau mendaftarkan aplikasinya
-- sendiri. Kini keduanya ikut dibatalkan, dan pemilik membuat password baru.
-- =====================================================================

-- Token akses tetap sah sampai satu jam setelah sesinya dicabut. Klaim tanpa `session_id` bukan
-- dari Supabase Auth (penjadwal publish, 0087) dan tidak punya sesi untuk diperiksa.
-- plpgsql karena dipanggil per baris oleh kebijakan RLS: rencana kuerinya disimpan, sedangkan
-- fungsi SQL menyusunnya ulang setiap kali (terukur 3x lebih lambat).
create function app.session_active() returns boolean
language plpgsql stable security definer
set search_path = ''
as $$
declare
  v_session_id uuid := auth.jwt() ->> 'session_id';
begin
  return v_session_id is null
      or exists (select 1 from auth.sessions s where s.id = v_session_id);
end
$$;

create or replace function app.current_user_id() returns uuid
language sql stable
as $$ select case when app.session_active() then auth.uid() end $$;

-- Profil sendiri tetap terbaca dari sesi yang dicabut: dari situ Admin tahu akun dinonaktifkan
-- atau sesinya berakhir, lalu mengarahkan ke halaman masuk.
alter policy profiles_read on public.profiles using (
  user_id = (select auth.uid())
  or (
    (select app.can_read())
    and case when (select app.all_venues_user()) then true
        else app.shares_accessible_profile(user_id) end
  )
);

-- Dasar `mfa_recovery_codes_generate()`, yang tidak memakai `current_user_id()`.
create or replace function app.session_aal() returns text
language sql stable
as $$ select case when app.session_active() then coalesce(auth.jwt() ->> 'aal', 'aal1') else 'aal1' end $$;

-- Dasbor vendor membaca identitas dan tingkat sesinya sendiri (0053); ikut pemeriksaan yang sama.
create or replace function app.vendor_staff() returns boolean
language sql stable security definer
set search_path = ''
as $$
  select app.hosting_mode()
    and exists (
      select 1 from hosting.vendor_staff s
      join public.profiles p on p.user_id = s.user_id
      where s.user_id = app.current_user_id() and p.is_active
    )
$$;

create or replace function app.vendor_session() returns boolean
language sql stable security definer
set search_path = ''
as $$ select app.vendor_staff() and app.session_aal() = 'aal2' $$;

-- `password_missing`: akun password yang belum (undangan) atau tidak lagi punya password.
drop function public.mfa_status();
create function public.mfa_status()
returns table (required boolean, role_required boolean, has_totp boolean, aal text,
               satisfied boolean, password_missing boolean)
language sql stable security definer
set search_path = ''
as $$
  select
    app.mfa_required(p.user_id, p.role),
    p.role = any (app.mfa_required_roles()),
    app.has_verified_totp(p.user_id),
    app.session_aal(),
    app.session_aal() = 'aal2' or not app.mfa_required(p.user_id, p.role),
    coalesce(u.encrypted_password, '') = '' and not u.is_sso_user
  from public.profiles p
  join auth.users u on u.id = p.user_id
  where p.user_id = app.current_user_id()
$$;
revoke execute on function public.mfa_status() from public, anon;
grant execute on function public.mfa_status() to authenticated;

-- Melepas 2FA beserta semua yang bisa dipakai pemegang password lama untuk masuk.
create function app.release_mfa(p_user_id uuid, p_keep_session uuid default null) returns void
language sql security definer
set search_path = ''
as $$
  delete from auth.mfa_factors f where f.user_id = p_user_id;
  delete from app.mfa_recovery_codes c where c.user_id = p_user_id;
  update auth.users u set encrypted_password = null where u.id = p_user_id;
  delete from auth.sessions s
  where s.user_id = p_user_id and s.id is distinct from p_keep_session;
$$;
revoke execute on function app.release_mfa(uuid, uuid) from public, anon, authenticated;

create or replace function public.mfa_recover(p_code text) returns boolean
language plpgsql security definer
set search_path = ''
as $$
declare
  v_uid uuid := app.current_user_id();
begin
  if v_uid is null or not exists (
    select 1 from public.profiles p where p.user_id = v_uid and p.is_active
  ) then
    raise exception 'Masuk dengan email dan password dulu.' using errcode = '42501';
  end if;

  update app.mfa_recovery_codes c set used_at = now()
  where c.user_id = v_uid and c.used_at is null
    and c.code_hash = encode(extensions.digest(app.normalize_recovery_code(p_code), 'sha256'), 'hex');
  if not found then
    -- Hanya kode salah yang dibatasi: pemegang password tidak bisa menahan kode milik pemiliknya.
    -- Menebak kode 50 bit tetap tidak realistis.
    if (
      select count(*) from public.audit_events e
      where e.user_id = v_uid and e.action = 'mfa_recovery_failed'
        and e.occurred_at > now() - interval '15 minutes'
    ) >= 5 then
      raise exception 'Terlalu banyak percobaan kode cadangan. Tunggu 15 menit, lalu coba lagi.'
        using errcode = 'IM429';
    end if;
    perform app.log_event('mfa_recovery_failed', 'user', v_uid, '{}');
    return false;
  end if;

  -- Sesi ini dipertahankan untuk membuat password baru.
  perform app.release_mfa(v_uid, (auth.jwt() ->> 'session_id')::uuid);
  perform app.log_event('mfa_recovery_used', 'user', v_uid, '{}');
  return true;
end
$$;

create or replace function public.user_mfa_reset(p_user_id uuid) returns void
language plpgsql security definer
set search_path = ''
as $$
begin
  if not app.is_super_admin() then
    raise exception 'Hanya Super Admin yang bisa mereset verifikasi dua langkah.' using errcode = '42501';
  end if;
  if p_user_id = app.current_user_id() then
    raise exception 'Kelola verifikasi dua langkah akun Anda sendiri di menu akun → Keamanan akun.'
      using errcode = 'IM409';
  end if;
  if not exists (select 1 from public.profiles p where p.user_id = p_user_id) then
    raise exception 'Pengguna tidak ditemukan atau sudah dihapus.' using errcode = 'IM404';
  end if;
  perform app.release_mfa(p_user_id);
  perform app.log_event('mfa_reset', 'user', p_user_id, '{}');
end
$$;
