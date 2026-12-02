-- T-561a: pairing, heartbeat, dan reload jarak jauh perangkat Info Point (FR-DEV-05 s.d. 07).
--
-- • `venues.info_point_pairing_required`: bila aktif, `/ip/:code` hanya terbuka di perangkat yang
--   sudah di-pairing. Bawaan mati agar kiosk klien yang sudah terpasang tidak terkunci saat update;
--   bawaan untuk venue baru dinyalakan bersama halaman perangkat Admin (T-561b).
-- • Kode pairing 8 karakter, sekali pakai, berlaku 10 menit; disimpan sebagai hash.
-- • Satu perangkat per Info Point: pairing baru menggantikan token lama. Token hanya disimpan
--   sebagai hash di `info_point_devices`, tabel tanpa akses langsung (hanya fungsi di bawah).
-- • Heartbeat hanya dari perangkat bertoken, jadi status online tidak bisa dipalsukan anon.
--   Snapshot venue publik tetap publik; pairing mengatur siapa yang memakai mode Info Point.

alter table public.venues
  add column info_point_pairing_required boolean not null default false;
comment on column public.venues.info_point_pairing_required is
  'Info Point venue ini hanya terbuka di perangkat yang sudah di-pairing (T-561).';

alter table public.info_points
  add column paired_at timestamptz,
  add column reload_requested_at timestamptz;
comment on column public.info_points.paired_at is 'Saat perangkat terakhir di-pairing; kosong = belum.';
comment on column public.info_points.reload_requested_at is
  'Permintaan muat ulang dari Admin; perangkat memuat ulang saat nilainya berubah.';

create table public.info_point_devices (
  info_point_id uuid primary key references public.info_points (id) on delete cascade,
  token_hash bytea not null unique,
  paired_at timestamptz not null default now()
);
create table public.info_point_pairing_codes (
  code_hash bytea primary key,
  info_point_id uuid not null references public.info_points (id) on delete cascade,
  expires_at timestamptz not null,
  created_by uuid references public.profiles (user_id) on delete set null,
  created_at timestamptz not null default now()
);
create index info_point_pairing_codes_point_idx on public.info_point_pairing_codes (info_point_id);
-- Tanpa kebijakan: hanya fungsi security definer di bawah yang membaca dan menulis.
alter table public.info_point_devices enable row level security;
alter table public.info_point_pairing_codes enable row level security;
revoke all on public.info_point_devices, public.info_point_pairing_codes
  from public, anon, authenticated;

create function app.info_point_hash(p_secret text) returns bytea
language sql immutable
set search_path = ''
as $$ select extensions.digest(coalesce(p_secret, ''), 'sha256') $$;
revoke execute on function app.info_point_hash(text) from public, anon, authenticated;

/** Admin/Super Admin venue Info Point itu; selain itu ditolak. */
create function app.require_info_point_manager(p_info_point_id uuid) returns uuid
language plpgsql stable security definer
set search_path = ''
as $$
declare
  v_venue uuid;
begin
  select p.venue_id into v_venue from public.info_points p where p.id = p_info_point_id;
  if v_venue is null then
    raise exception 'Info Point tidak ditemukan.' using errcode = 'P0002';
  end if;
  if not (app.can_manage() and app.can_access_venue(v_venue)) then
    raise exception 'Hanya Admin venue ini yang bisa mengelola perangkat Info Point.'
      using errcode = '42501';
  end if;
  return v_venue;
end
$$;
revoke execute on function app.require_info_point_manager(uuid) from public, anon, authenticated;

create function app.log_info_point(p_action text, p_info_point_id uuid) returns void
language sql security definer
set search_path = ''
as $$
  insert into public.audit_events (user_id, action, entity, entity_id, module, details)
  select app.current_user_id(), p_action, 'info_points', p.id, 'map',
         jsonb_build_object('label', p.name, 'code', p.code)
  from public.info_points p where p.id = p_info_point_id
$$;
revoke execute on function app.log_info_point(text, uuid) from public, anon, authenticated;

-- Kode pairing baru untuk satu Info Point; kode lama yang belum dipakai ikut dibatalkan.
create function public.create_info_point_pairing_code(p_info_point_id uuid)
returns table (code text, expires_at timestamptz)
language plpgsql security definer
set search_path = ''
as $$
declare
  -- Tanpa 0/O dan 1/I/L agar mudah diketik dari layar perangkat.
  v_alphabet constant text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  v_bytes bytea := extensions.gen_random_bytes(8);
  v_code text := '';
  v_expires timestamptz := now() + interval '10 minutes';
begin
  perform app.require_info_point_manager(p_info_point_id);
  for i in 0..7 loop
    v_code := v_code || substr(v_alphabet, 1 + get_byte(v_bytes, i) % length(v_alphabet), 1);
  end loop;
  delete from public.info_point_pairing_codes c
  where c.info_point_id = p_info_point_id or c.expires_at <= now();
  insert into public.info_point_pairing_codes (code_hash, info_point_id, expires_at, created_by)
  values (app.info_point_hash(v_code), p_info_point_id, v_expires, app.current_user_id());
  return query select v_code, v_expires;
end
$$;
revoke execute on function public.create_info_point_pairing_code(uuid) from public, anon;
grant execute on function public.create_info_point_pairing_code(uuid) to authenticated;

-- Perangkat menukar kode pairing dengan token perangkat. Kode langsung hangus.
create function public.pair_info_point(p_code text)
returns table (venue_id uuid, info_point_code text, token text)
language plpgsql security definer
set search_path = ''
as $$
declare
  v_point uuid;
  v_token text := encode(extensions.gen_random_bytes(32), 'hex');
begin
  delete from public.info_point_pairing_codes c
  where c.code_hash = app.info_point_hash(upper(regexp_replace(coalesce(p_code, ''), '[\s-]', '', 'g')))
    and c.expires_at > now()
  returning c.info_point_id into v_point;
  if v_point is null then
    raise exception 'Kode pairing salah atau sudah kedaluwarsa. Minta kode baru di Admin.'
      using errcode = 'IM422';
  end if;
  insert into public.info_point_devices (info_point_id, token_hash, paired_at)
  values (v_point, app.info_point_hash(v_token), now())
  on conflict (info_point_id) do update
    set token_hash = excluded.token_hash, paired_at = excluded.paired_at;
  update public.info_points p set paired_at = now(), last_heartbeat_at = now()
  where p.id = v_point;
  perform app.log_info_point('info_point_paired', v_point);
  return query
    select p.venue_id, p.code, v_token from public.info_points p where p.id = v_point;
end
$$;
revoke execute on function public.pair_info_point(text) from public;
grant execute on function public.pair_info_point(text) to anon, authenticated;

-- Laporan berkala perangkat. `paired`: token sah, heartbeat dicatat. `pairing_required`: venue
-- mewajibkan pairing dan token tidak sah. `open`: venue tidak mewajibkan. `unknown`: kode tidak ada.
create function public.info_point_heartbeat(
  p_venue_id uuid,
  p_code text,
  p_token text,
  p_loaded_version integer
)
returns table (status text, reload_requested_at timestamptz)
language plpgsql security definer
set search_path = ''
as $$
declare
  v_point public.info_points%rowtype;
  v_required boolean;
begin
  select p.* into v_point from public.info_points p
  where p.venue_id = p_venue_id and p.code = p_code;
  if not found then
    return query select 'unknown'::text, null::timestamptz;
    return;
  end if;
  if p_token is not null and exists (
    select 1 from public.info_point_devices d
    where d.info_point_id = v_point.id and d.token_hash = app.info_point_hash(p_token)
  ) then
    update public.info_points p
    set last_heartbeat_at = now(), loaded_version = p_loaded_version
    where p.id = v_point.id;
    return query select 'paired'::text, v_point.reload_requested_at;
    return;
  end if;
  select v.info_point_pairing_required into v_required from public.venues v where v.id = p_venue_id;
  return query
    select (case when v_required then 'pairing_required' else 'open' end)::text, null::timestamptz;
end
$$;
revoke execute on function public.info_point_heartbeat(uuid, text, text, integer) from public;
grant execute on function public.info_point_heartbeat(uuid, text, text, integer)
  to anon, authenticated;

-- Admin mencabut perangkat: tokennya tidak berlaku lagi.
create function public.revoke_info_point_device(p_info_point_id uuid) returns void
language plpgsql security definer
set search_path = ''
as $$
begin
  perform app.require_info_point_manager(p_info_point_id);
  delete from public.info_point_devices d where d.info_point_id = p_info_point_id;
  delete from public.info_point_pairing_codes c where c.info_point_id = p_info_point_id;
  update public.info_points p set paired_at = null where p.id = p_info_point_id;
  perform app.log_info_point('info_point_unpaired', p_info_point_id);
end
$$;
revoke execute on function public.revoke_info_point_device(uuid) from public, anon;
grant execute on function public.revoke_info_point_device(uuid) to authenticated;

-- Admin meminta satu Info Point (atau semua di venue itu, `p_info_point_id` kosong) memuat ulang.
create function public.request_info_point_reload(p_venue_id uuid, p_info_point_id uuid default null)
returns integer
language plpgsql security definer
set search_path = ''
as $$
declare
  v_ids uuid[];
begin
  if not (app.can_manage() and app.can_access_venue(p_venue_id)) then
    raise exception 'Hanya Admin venue ini yang bisa memuat ulang Info Point.' using errcode = '42501';
  end if;
  with updated as (
    update public.info_points p set reload_requested_at = now()
    where p.venue_id = p_venue_id and (p_info_point_id is null or p.id = p_info_point_id)
    returning p.id
  )
  select array_agg(u.id) into v_ids from updated u;
  if v_ids is null then
    raise exception 'Info Point tidak ditemukan.' using errcode = 'P0002';
  end if;
  perform app.log_info_point('info_point_reload', id) from unnest(v_ids) as id;
  return cardinality(v_ids);
end
$$;
revoke execute on function public.request_info_point_reload(uuid, uuid) from public, anon;
grant execute on function public.request_info_point_reload(uuid, uuid) to authenticated;

-- Aksi perangkat masuk modul Peta di Log audit.
create or replace function app.audit_action_module(p_action text) returns text
language sql immutable parallel safe
set search_path = pg_catalog, pg_temp
as $$
  select case
    when p_action in ('login', 'login_failed', 'eula_accepted', 'mfa_enabled', 'mfa_disabled',
                      'mfa_recovery_codes_created', 'mfa_recovery_used', 'mfa_recovery_failed')
      then 'security'
    when p_action in ('role_changed', 'permissions_changed', 'user_deactivated',
                      'user_data_exported', 'user_data_deleted', 'mfa_reset')
      then 'users'
    when p_action in ('publish', 'rollback') then 'publish'
    when p_action = 'license_changed' then 'license'
    when p_action in ('settings_changed', 'audit_purged') then 'settings'
    when p_action = 'edit_lock_taken_over' then 'map'
    when p_action in ('info_point_paired', 'info_point_unpaired', 'info_point_reload') then 'map'
    when p_action in ('location_bulk_edit', 'location_bulk_undo', 'api_locations_upserted')
      then 'locations'
    when p_action in ('api_closure_created', 'api_closure_ended') then 'closures'
    when p_action like 'api_key_%' or p_action like 'webhook_%' then 'integrations'
  end
$$;

-- Pairing dan reload dicatat sebagai aksinya sendiri; kolom status perangkat tidak dicatat lagi
-- sebagai perubahan data (heartbeat tiap 30 detik juga tidak).
drop trigger info_points_audit on public.info_points;
create trigger info_points_audit after insert or update or delete on public.info_points
  for each row execute function app.audit_row_change(
    'map', 'id', '{last_heartbeat_at,loaded_version,paired_at,reload_requested_at}');
