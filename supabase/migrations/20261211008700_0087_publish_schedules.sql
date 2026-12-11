-- T-536: publish terjadwal. Admin/Super Admin menjadwalkan publish draft pada tanggal dan jam
-- tertentu (zona waktu venue diubah ke `timestamptz` di Admin). pg_cron memeriksa setiap menit dan
-- memanggil Edge Function `publish` (mode `scheduled`) dengan rahasia Vault; Edge Function lalu
-- menjalankan publish biasa atas nama penjadwal lewat fungsi service role di bawah, sehingga
-- izin, lisensi, akses venue, dan modul penjadwal diperiksa ulang saat waktunya tiba. Draft yang
-- gagal validasi atau penjadwal yang sudah tidak berhak membuat jadwal gagal: tidak ada yang
-- terbit, penjadwal dan Admin venue diberi tahu, dan kegagalannya tercatat di audit.

-- ---------------------------------------------------------------------
-- 1. Tabel
-- ---------------------------------------------------------------------
create table public.publish_schedules (
  id uuid primary key default gen_random_uuid(),
  venue_id uuid not null references public.venues (id) on delete cascade,
  run_at timestamptz not null,
  notes text check (char_length(notes) <= 500),
  status text not null default 'pending'
    check (status in ('pending', 'running', 'published', 'failed', 'cancelled')),
  created_by uuid not null references public.profiles (user_id) on delete cascade,
  created_at timestamptz not null default now(),
  cancelled_by uuid references public.profiles (user_id) on delete set null,
  started_at timestamptz,
  finished_at timestamptz,
  -- Pesanan versi dari `publish_begin`; tanpa FK karena pesanan yang dibatalkan dihapus.
  publication_id uuid,
  publication_version integer,
  error text check (char_length(error) <= 1000)
);

-- Satu jadwal menunggu per venue: dua jadwal yang menerbitkan draft yang sama membingungkan.
create unique index publish_schedules_one_pending
  on public.publish_schedules (venue_id) where status = 'pending';
create index publish_schedules_due on public.publish_schedules (run_at) where status = 'pending';
create index publish_schedules_venue on public.publish_schedules (venue_id, created_at desc);

alter table public.publish_schedules enable row level security;
-- Semua penulisan lewat fungsi di bawah (security definer); pengguna hanya membaca.
revoke insert, update, delete, truncate on public.publish_schedules from anon, authenticated;
grant select on public.publish_schedules to authenticated;

create policy publish_schedules_read on public.publish_schedules for select to authenticated
  using ((select app.can_read()) and app.can_access_venue(venue_id));

-- ---------------------------------------------------------------------
-- 2. Modul audit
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
                      'user_data_exported', 'user_data_deleted', 'mfa_reset')
      then 'users'
    when p_action in ('publish', 'rollback', 'publish_scheduled', 'publish_schedule_cancelled',
                      'publish_schedule_failed')
      then 'publish'
    when p_action = 'license_changed' then 'license'
    when p_action in ('settings_changed', 'audit_purged') then 'settings'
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
-- 3. Membuat dan membatalkan jadwal (Admin dan Super Admin)
-- ---------------------------------------------------------------------
create function app.require_schedule_rights(p_venue_id uuid) returns void
language plpgsql stable security definer
set search_path = ''
as $$
begin
  if not app.can_manage() or not app.has_module('publish') then
    raise exception 'Hanya Admin dan Super Admin yang bisa menjadwalkan publish.'
      using errcode = '42501';
  end if;
  if not app.can_access_venue(p_venue_id) then
    raise exception 'Akses ke venue ini ditolak.' using errcode = '42501';
  end if;
end
$$;
revoke execute on function app.require_schedule_rights(uuid) from public, anon, authenticated;

create function app.schedule_details(p_schedule public.publish_schedules) returns jsonb
language sql stable security definer
set search_path = ''
as $$
  select jsonb_strip_nulls(jsonb_build_object(
    'schedule_id', p_schedule.id,
    'venue', v.name,
    'run_at', p_schedule.run_at,
    'timezone', v.timezone))
  from public.venues v where v.id = p_schedule.venue_id
$$;
revoke execute on function app.schedule_details(public.publish_schedules)
  from public, anon, authenticated;

create function public.schedule_publish(p_venue_id uuid, p_run_at timestamptz, p_notes text default null)
returns public.publish_schedules
language plpgsql security definer
set search_path = ''
as $$
declare
  v_notes text := nullif(btrim(p_notes), '');
  v_row public.publish_schedules;
begin
  perform app.require_schedule_rights(p_venue_id);
  if not exists (select 1 from public.venues v where v.id = p_venue_id) then
    raise exception 'Venue tidak ditemukan.' using errcode = 'P0002';
  end if;
  if p_run_at is null or p_run_at <= now() then
    raise exception 'Waktu terbit harus di masa depan.' using errcode = '22023';
  end if;
  if p_run_at > now() + interval '1 year' then
    raise exception 'Waktu terbit paling lambat satu tahun dari sekarang.' using errcode = '22023';
  end if;
  if char_length(v_notes) > 500 then
    raise exception 'Catatan rilis paling banyak 500 karakter.' using errcode = '22023';
  end if;

  begin
    insert into public.publish_schedules (venue_id, run_at, notes, created_by)
    values (p_venue_id, p_run_at, v_notes, app.current_user_id())
    returning * into v_row;
  exception when unique_violation then
    raise exception 'Venue ini sudah punya jadwal publish. Batalkan jadwal itu dulu.'
      using errcode = 'IM409';
  end;

  perform app.log_event('publish_scheduled', 'venue', p_venue_id, app.schedule_details(v_row));
  return v_row;
end
$$;
revoke execute on function public.schedule_publish(uuid, timestamptz, text) from public, anon;
grant execute on function public.schedule_publish(uuid, timestamptz, text) to authenticated;

create function public.cancel_publish_schedule(p_schedule_id uuid) returns public.publish_schedules
language plpgsql security definer
set search_path = ''
as $$
declare
  v_row public.publish_schedules;
begin
  select * into v_row from public.publish_schedules s where s.id = p_schedule_id for update;
  if not found then
    raise exception 'Jadwal publish tidak ditemukan.' using errcode = 'P0002';
  end if;
  perform app.require_schedule_rights(v_row.venue_id);
  if v_row.status <> 'pending' then
    raise exception 'Jadwal ini sudah dijalankan atau dibatalkan.' using errcode = 'IM409';
  end if;

  update public.publish_schedules s
  set status = 'cancelled', cancelled_by = app.current_user_id(), finished_at = now()
  where s.id = p_schedule_id
  returning * into v_row;

  perform app.log_event('publish_schedule_cancelled', 'venue', v_row.venue_id,
                        app.schedule_details(v_row));
  return v_row;
end
$$;
revoke execute on function public.cancel_publish_schedule(uuid) from public, anon;
grant execute on function public.cancel_publish_schedule(uuid) to authenticated;

-- ---------------------------------------------------------------------
-- 4. Menjalankan jadwal atas nama penjadwal (hanya service role, dipakai Edge Function)
-- ---------------------------------------------------------------------

-- `auth.uid()` dan tingkat sesi dibaca dari klaim JWT transaksi ini; dengan mengisinya, publish
-- berjalan lewat fungsi yang sama dengan publish manual dan izin penjadwal diperiksa saat itu
-- juga (profil nonaktif, role turun, modul dicabut, atau lisensi habis → ditolak). Tingkat sesi
-- aal2 karena penjadwal sudah memenuhi 2FA saat membuat jadwal; yang diperiksa ulang adalah
-- izinnya, bukan sesinya.
create function app.act_as(p_user_id uuid) returns void
language sql volatile
set search_path = ''
as $$
  select set_config('request.jwt.claims',
                    jsonb_build_object('sub', p_user_id, 'role', 'authenticated', 'aal', 'aal2')::text,
                    true),
         set_config('request.jwt.claim.sub', p_user_id::text, true)
$$;
revoke execute on function app.act_as(uuid) from public, anon, authenticated, service_role;

create function app.fail_publish_schedule(p_schedule_id uuid, p_error text) returns void
language plpgsql security definer
set search_path = ''
as $$
declare
  v_row public.publish_schedules;
  v_details jsonb;
begin
  update public.publish_schedules s
  set status = 'failed', finished_at = now(), error = left(coalesce(p_error, 'Tidak diketahui.'), 1000)
  where s.id = p_schedule_id
  returning * into v_row;
  if not found then
    return;
  end if;

  v_details := app.schedule_details(v_row) || jsonb_build_object('error', v_row.error);
  perform app.act_as(v_row.created_by);
  perform app.log_event('publish_schedule_failed', 'venue', v_row.venue_id, v_details);
  perform app.send_notification(
    array[v_row.created_by]
      || app.venue_recipients(v_row.venue_id, '{super_admin,admin}', v_row.created_by),
    'publish',
    v_details || jsonb_build_object('origin', 'scheduled_failed'));
end
$$;
revoke execute on function app.fail_publish_schedule(uuid, text) from public, anon, authenticated;

-- Jadwal yang jatuh tempo; jadwal yang macet di tengah jalan lebih dari 10 menit dinyatakan gagal.
create function public.publish_schedules_due() returns table (id uuid, venue_id uuid)
language plpgsql security definer
set search_path = ''
as $$
declare
  v_stale uuid;
begin
  for v_stale in
    select s.id from public.publish_schedules s
    where s.status = 'running' and s.started_at < now() - interval '10 minutes'
  loop
    perform app.fail_publish_schedule(v_stale, 'Publish terjadwal terhenti sebelum selesai.');
  end loop;

  return query
  select s.id, s.venue_id from public.publish_schedules s
  where s.status = 'pending' and s.run_at <= now()
  order by s.run_at, s.id;
end
$$;
revoke execute on function public.publish_schedules_due() from public, anon, authenticated;
grant execute on function public.publish_schedules_due() to service_role;

-- Memesan nomor versi atas nama penjadwal. Kosong bila jadwal tidak lagi menunggu (dibatalkan
-- atau diambil pemanggil lain) atau bila pemesanan ditolak; penolakan langsung membuat jadwal
-- gagal beserta audit dan notifikasinya.
create function public.scheduled_publish_begin(p_schedule_id uuid)
returns table (publication_id uuid, version integer, published_at timestamptz, venue_id uuid,
               notes text)
language plpgsql security definer
set search_path = ''
as $$
declare
  v_row public.publish_schedules;
  v_pub record;
begin
  select * into v_row from public.publish_schedules s
  where s.id = p_schedule_id and s.status = 'pending' and s.run_at <= now()
  for update skip locked;
  if not found then
    return;
  end if;

  update public.publish_schedules s
  set status = 'running', started_at = now()
  where s.id = p_schedule_id;

  perform app.act_as(v_row.created_by);
  begin
    select * into strict v_pub from public.publish_begin(v_row.venue_id, v_row.notes, null);
  exception when others then
    perform app.fail_publish_schedule(p_schedule_id, sqlerrm);
    return;
  end;

  update public.publish_schedules s
  set publication_id = v_pub.publication_id, publication_version = v_pub.version
  where s.id = p_schedule_id;

  return query select v_pub.publication_id, v_pub.version, v_pub.published_at, v_row.venue_id,
                      v_row.notes;
end
$$;
revoke execute on function public.scheduled_publish_begin(uuid) from public, anon, authenticated;
grant execute on function public.scheduled_publish_begin(uuid) to service_role;

-- Menyelesaikan jadwal yang sedang berjalan: `p_error` kosong mengaktifkan versi (audit `publish`
-- atas nama penjadwal), selain itu pesanan dibatalkan dan jadwal gagal. Mengembalikan `true` bila
-- versi aktif.
create function public.scheduled_publish_finish(p_schedule_id uuid, p_error text default null)
returns boolean
language plpgsql security definer
set search_path = ''
as $$
declare
  v_row public.publish_schedules;
  v_error text := nullif(btrim(p_error), '');
begin
  select * into v_row from public.publish_schedules s
  where s.id = p_schedule_id and s.status = 'running' and s.publication_id is not null
  for update;
  if not found then
    raise exception 'Jadwal publish tidak sedang berjalan.' using errcode = 'P0002';
  end if;

  perform app.act_as(v_row.created_by);
  if v_error is null then
    begin
      perform set_config('app.publish_schedule', v_row.id::text, true);
      perform public.publish_commit(v_row.publication_id);
      perform set_config('app.publish_schedule', '', true);
      update public.publish_schedules s
      set status = 'published', finished_at = now()
      where s.id = p_schedule_id;
      return true;
    exception when others then
      v_error := sqlerrm;
    end;
  end if;

  begin
    perform public.publish_abort(v_row.publication_id);
  exception when others then
    -- Pesanan yang tidak bisa dibatalkan kedaluwarsa sendiri setelah 5 menit (`publish_begin`).
    null;
  end;
  perform app.fail_publish_schedule(p_schedule_id, v_error);
  return false;
end
$$;
revoke execute on function public.scheduled_publish_finish(uuid, text) from public, anon, authenticated;
grant execute on function public.scheduled_publish_finish(uuid, text) to service_role;

-- ---------------------------------------------------------------------
-- 5. Publish yang dijalankan jadwal ditandai di audit dan email
-- ---------------------------------------------------------------------
create or replace function public.publish_commit(p_publication_id uuid) returns void
language plpgsql security definer
set search_path = ''
as $$
declare
  v_pub public.publications;
begin
  if not app.can_manage() then
    raise exception 'Hanya Admin dan Super Admin yang bisa menerbitkan peta.' using errcode = '42501';
  end if;

  select * into v_pub from public.publications p where p.id = p_publication_id and not p.is_active;
  if not found then
    raise exception 'Pesanan publish tidak ditemukan atau sudah aktif.' using errcode = 'P0002';
  end if;
  if not app.can_access_venue(v_pub.venue_id) then
    raise exception 'Akses ke venue ini ditolak.' using errcode = '42501';
  end if;

  perform pg_advisory_xact_lock(hashtextextended('publish:' || v_pub.venue_id::text, 0));

  if exists (
    select 1 from public.publications p
    where p.venue_id = v_pub.venue_id and p.is_active and p.version > v_pub.version
  ) then
    raise exception 'Versi yang lebih baru sudah terbit.' using errcode = 'IM409';
  end if;

  update public.publications p set is_active = false where p.venue_id = v_pub.venue_id and p.is_active;
  update public.publications p set is_active = true where p.id = v_pub.id;

  perform app.log_event(
    v_pub.origin::text,
    'venue',
    v_pub.venue_id,
    jsonb_strip_nulls(jsonb_build_object(
      'version', v_pub.version,
      'source_version', v_pub.source_version,
      'venue', (select v.name from public.venues v where v.id = v_pub.venue_id),
      'schedule_id', nullif(current_setting('app.publish_schedule', true), '')
    ))
  );
end
$$;

create or replace function app.notify_publish() returns trigger
language plpgsql security definer
set search_path = ''
as $$
begin
  perform app.send_notification(
    app.venue_recipients(new.entity_id, '{super_admin,admin,editor}', new.user_id),
    'publish',
    jsonb_strip_nulls(jsonb_build_object(
      'origin', new.action,
      'scheduled', case when new.details ? 'schedule_id' then true end,
      'venue', new.details ->> 'venue',
      'version', new.details -> 'version',
      'source_version', new.details -> 'source_version',
      'actor', (select p.full_name from public.profiles p where p.user_id = new.user_id),
      'at', new.occurred_at,
      'timezone', (select v.timezone from public.venues v where v.id = new.entity_id))));
  return null;
end
$$;

-- ---------------------------------------------------------------------
-- 6. Rahasia panggilan pg_cron → Edge Function publish
-- ---------------------------------------------------------------------
do $$
begin
  if not exists (select 1 from vault.secrets where name = 'publish_schedule_secret') then
    perform vault.create_secret(
      encode(extensions.gen_random_bytes(32), 'hex'),
      'publish_schedule_secret',
      'Rahasia panggilan pg_cron ke Edge Function publish untuk publish terjadwal (T-536)'
    );
  end if;
end
$$;

create function public.publish_schedule_authorized(p_secret text) returns boolean
language sql stable security definer
set search_path = ''
as $$
  -- Membandingkan hash agar lama perbandingan tidak bergantung panjang awalan yang cocok.
  select coalesce(p_secret, '') <> '' and exists (
    select 1 from vault.decrypted_secrets s
    where s.name = 'publish_schedule_secret'
      and extensions.digest(s.decrypted_secret, 'sha256') = extensions.digest(p_secret, 'sha256')
  )
$$;
revoke execute on function public.publish_schedule_authorized(text)
  from public, anon, authenticated;
grant execute on function public.publish_schedule_authorized(text) to service_role;

-- ---------------------------------------------------------------------
-- 7. pg_cron: setiap menit, hanya memanggil Edge Function bila ada jadwal jatuh tempo
-- ---------------------------------------------------------------------
create function app.request_scheduled_publishes() returns void
language plpgsql security definer
set search_path = ''
as $$
declare
  v_url text;
  v_secret text;
begin
  if not exists (
    select 1 from public.publish_schedules s
    where (s.status = 'pending' and s.run_at <= now())
       or (s.status = 'running' and s.started_at < now() - interval '10 minutes')
  ) then
    return;
  end if;
  select value into v_url from app.server_settings where key = 'functions_url';
  if v_url is null then
    return;
  end if;
  select decrypted_secret into v_secret
  from vault.decrypted_secrets where name = 'publish_schedule_secret';
  if v_secret is null then
    raise warning 'Rahasia Vault publish_schedule_secret tidak ada: publish terjadwal dilewati.';
    return;
  end if;
  perform net.http_post(
    url := rtrim(v_url, '/') || '/publish',
    body := '{"mode": "scheduled"}'::jsonb,
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'x-publish-schedule-secret', v_secret
    ),
    timeout_milliseconds := 300000
  );
end
$$;
revoke execute on function app.request_scheduled_publishes() from public, anon, authenticated;

select cron.schedule('publish-schedules', '* * * * *', 'select app.request_scheduled_publishes()');
