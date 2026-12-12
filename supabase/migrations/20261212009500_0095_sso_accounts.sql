-- =====================================================================
-- 0095_sso_accounts.sql — login Admin lewat SSO SAML (T-592b)
--
-- Penyedia SAML disimpan GoTrue sendiri (auth.sso_providers, sso_domains, saml_providers) dan
-- didaftarkan lewat Edge Function admin-sso karena butuh admin API (metadata diurai GoTrue).
--
-- GOTRUE_DISABLE_SIGNUP tetap true. Akun SSO dibuat lebih dulu oleh Super Admin di sini: baris
-- auth.users (is_sso_user) + identitas `sso:<penyedia>` berkemail sama. Saat login SAML pertama,
-- GoTrue tidak menemukan identitas dengan subject IdP itu, lalu menautkannya ke akun ini karena
-- emailnya sama dan berada di domain tautan penyedia yang sama (models.DetermineAccountLinking).
-- Email yang belum didaftarkan menghasilkan akun baru, yang ditolak GoTrue (`signup_disabled`).
-- Jadi pemetaan role, kuota pengguna, dan penolakan akun tanpa pemetaan semuanya di server.
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. Modul audit untuk peristiwa SSO
-- ---------------------------------------------------------------------
create or replace function app.audit_action_module(p_action text) returns text
language sql immutable parallel safe
set search_path = pg_catalog, pg_temp
as $$
  select case
    when p_action in ('login', 'login_failed', 'eula_accepted', 'mfa_enabled', 'mfa_disabled',
                      'mfa_recovery_codes_created', 'mfa_recovery_used', 'mfa_recovery_failed')
      then 'security'
    when p_action in ('role_changed', 'permissions_changed', 'user_deactivated',
                      'user_data_exported', 'user_data_deleted', 'mfa_reset',
                      'sso_account_registered')
      then 'users'
    when p_action in ('publish', 'rollback', 'publish_scheduled', 'publish_schedule_cancelled',
                      'publish_schedule_failed')
      then 'publish'
    when p_action = 'license_changed' then 'license'
    when p_action in ('settings_changed', 'audit_purged', 'sso_provider_added',
                      'sso_provider_removed')
      then 'settings'
    when p_action = 'edit_lock_taken_over' then 'map'
    when p_action in ('info_point_paired', 'info_point_unpaired', 'info_point_reload') then 'map'
    when p_action in ('location_bulk_edit', 'location_bulk_undo', 'api_locations_upserted')
      then 'locations'
    when p_action in ('api_closure_created', 'api_closure_ended') then 'closures'
    when p_action like 'api_key_%' or p_action like 'webhook_%' then 'integrations'
    when p_action = 'floor_duplicated' then 'venues'
  end
$$;

-- ---------------------------------------------------------------------
-- 2. Daftar penyedia dan akun SSO (Super Admin)
-- ---------------------------------------------------------------------
create function public.sso_providers_list()
returns table (id uuid, entity_id text, domains text[], accounts integer, created_at timestamptz)
language plpgsql stable security definer
set search_path = ''
as $$
begin
  if not app.is_super_admin() then
    raise exception 'Hanya Super Admin yang bisa melihat pengaturan SSO.' using errcode = '42501';
  end if;
  return query
    select p.id, s.entity_id,
           array(select d.domain from auth.sso_domains d
                 where d.sso_provider_id = p.id order by d.domain),
           (select count(*)::integer from auth.identities i
            where i.provider = 'sso:' || p.id::text and i.provider_id like 'pending:%'),
           p.created_at
    from auth.sso_providers p
    join auth.saml_providers s on s.sso_provider_id = p.id
    order by p.created_at;
end
$$;

-- Satu baris per akun yang didaftarkan Super Admin: identitas `pending:` tetap ada setelah
-- login pertama (GoTrue menambah identitas baru), jadi ia penanda akun terdaftar.
create function public.sso_accounts_list()
returns table (
  user_id uuid, provider_id uuid, email text, full_name text, role public.app_role,
  is_active boolean, last_sign_in_at timestamptz
)
language plpgsql stable security definer
set search_path = ''
as $$
begin
  if not app.is_super_admin() then
    raise exception 'Hanya Super Admin yang bisa melihat akun SSO.' using errcode = '42501';
  end if;
  return query
    select pr.user_id, substr(i.provider, 5)::uuid, pr.email, pr.full_name, pr.role,
           pr.is_active, u.last_sign_in_at
    from auth.identities i
    join public.profiles pr on pr.user_id = i.user_id
    join auth.users u on u.id = i.user_id
    where i.provider like 'sso:%' and i.provider_id like 'pending:%'
    order by pr.email;
end
$$;

-- ---------------------------------------------------------------------
-- 3. Mendaftarkan akun SSO beserta role-nya
-- ---------------------------------------------------------------------
create function public.sso_account_register(
  p_provider_id uuid, p_email text, p_full_name text, p_role public.app_role
) returns uuid
language plpgsql volatile security definer
set search_path = ''
as $$
declare
  v_email text := lower(btrim(coalesce(p_email, '')));
  v_name text := btrim(coalesce(p_full_name, ''));
  v_provider text := 'sso:' || p_provider_id::text;
  v_id uuid := gen_random_uuid();
begin
  if not app.is_super_admin() then
    raise exception 'Hanya Super Admin yang bisa mendaftarkan akun SSO.' using errcode = '42501';
  end if;
  if v_email !~ '^[^\s@]+@[^\s@]+$' or v_name = '' or p_role is null then
    raise exception 'Nama, email, dan role wajib diisi dengan benar.' using errcode = 'IM400';
  end if;
  if not exists (
    select 1 from auth.sso_domains d
    where d.sso_provider_id = p_provider_id and lower(d.domain) = split_part(v_email, '@', 2)
  ) then
    raise exception 'Domain email % bukan milik penyedia SSO ini.', split_part(v_email, '@', 2)
      using errcode = 'IM409';
  end if;
  -- Satu email hanya satu cara masuk: password atau SSO. GoTrue sendiri membolehkan keduanya
  -- (akun SSO terpisah dari akun password berkemail sama), dan dua profil berkemail sama
  -- membingungkan pengelola.
  if exists (select 1 from public.profiles p where lower(p.email) = v_email) then
    raise exception 'Email % sudah terdaftar.', v_email using errcode = 'IM409';
  end if;
  -- Hak menambah pengguna dan batas pengguna lisensi sama dengan undangan biasa.
  perform public.user_invite_check(p_role);

  insert into auth.users (
    instance_id, id, aud, role, email, email_confirmed_at, raw_app_meta_data,
    raw_user_meta_data, is_sso_user, created_at, updated_at,
    confirmation_token, recovery_token, email_change_token_new, email_change
  ) values (
    '00000000-0000-0000-0000-000000000000', v_id, 'authenticated', 'authenticated', v_email,
    now(), jsonb_build_object('provider', v_provider, 'providers', jsonb_build_array(v_provider)),
    jsonb_build_object('full_name', v_name), true, now(), now(), '', '', '', ''
  );
  -- Subject `pending:` tidak pernah dikirim IdP, jadi login pertama selalu lewat penautan email.
  insert into auth.identities (
    id, user_id, provider_id, provider, identity_data, created_at, updated_at
  ) values (
    gen_random_uuid(), v_id, 'pending:' || v_email, v_provider,
    jsonb_build_object('sub', 'pending:' || v_email, 'email', v_email, 'email_verified', true),
    now(), now()
  );
  insert into public.profiles (user_id, full_name, email, role, all_venues)
  values (v_id, v_name, v_email, p_role, true);

  -- Rincian tanpa nama dan email (0057): akun yang kelak dihapus tidak meninggalkan data pribadi.
  perform app.log_event('sso_account_registered', 'user', v_id,
    jsonb_build_object('role', p_role, 'provider_id', p_provider_id));
  return v_id;
end
$$;

-- ---------------------------------------------------------------------
-- 4. Halaman masuk: tombol SSO hanya bila ada penyedia
-- ---------------------------------------------------------------------
create function public.sso_login_available() returns boolean
language sql stable security definer
set search_path = ''
as $$
  select exists (select 1 from auth.sso_providers p where p.disabled is not true)
$$;

revoke execute on function public.sso_providers_list() from public, anon;
revoke execute on function public.sso_accounts_list() from public, anon;
revoke execute on function public.sso_account_register(uuid, text, text, public.app_role)
  from public, anon;
grant execute on function public.sso_providers_list() to authenticated;
grant execute on function public.sso_accounts_list() to authenticated;
grant execute on function public.sso_account_register(uuid, text, text, public.app_role)
  to authenticated;
grant execute on function public.sso_login_available() to anon, authenticated;
