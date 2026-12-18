-- =====================================================================
-- 0097_placements.sql — iklan dan sponsor berlabel (T-623a, F2 §2.17)
-- Tabel sendiri, bukan `events`: siklus moderasi dan fitur lisensinya berbeda. Visitor membaca
-- langsung tanpa publish seperti event; anon hanya melihat yang disetujui, sedang berlaku, dan
-- bila lisensi membawa fitur `placements`.
-- Moderasi ditegakkan trigger, bukan policy: Editor boleh menulis baris (draft, ajukan), tetapi
-- hanya Admin ke atas yang mengubah status menjadi `approved`/`rejected`. Perubahan isi pada
-- baris yang sudah disetujui (juga lokasi unggulannya) mengembalikannya ke `pending_review`,
-- sehingga isi yang tayang selalu isi yang disetujui.
-- =====================================================================

create extension if not exists btree_gist with schema extensions;

create type public.placement_kind as enum ('ad', 'sponsor');
create type public.placement_slot as enum (
  'visitor_banner', 'search_featured', 'location_featured', 'infopoint_idle'
);
create type public.placement_status as enum (
  'draft', 'pending_review', 'approved', 'rejected', 'ended'
);

create table public.placements (
  id uuid primary key default gen_random_uuid(),
  venue_id uuid not null references public.venues (id) on delete cascade,
  kind public.placement_kind not null default 'ad',
  slot public.placement_slot not null,
  status public.placement_status not null default 'draft',
  title_id text not null,
  title_en text,
  summary_id text,
  summary_en text,
  image_path text,
  link_url text,
  location_id uuid references public.locations (id) on delete set null,
  advertiser_name text not null,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  priority smallint not null default 0,
  reject_reason text,
  moderated_by uuid references auth.users (id) on delete set null,
  moderated_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint placements_title check (length(btrim(title_id)) between 1 and 120),
  constraint placements_title_en check (title_en is null or length(title_en) <= 120),
  constraint placements_summary check (
    coalesce(length(summary_id), 0) <= 280 and coalesce(length(summary_en), 0) <= 280
  ),
  constraint placements_advertiser check (length(btrim(advertiser_name)) between 1 and 120),
  constraint placements_image_path check (
    image_path is null
    or image_path ~ '^placements/[0-9a-f-]{36}/[A-Za-z0-9._-]{1,120}\.(png|jpe?g|webp)$'
  ),
  constraint placements_link_url check (
    link_url is null or (link_url ~ '^https://[^\s]+$' and length(link_url) <= 500)
  ),
  constraint placements_valid_period check (ends_at > starts_at),
  constraint placements_max_duration check (ends_at <= starts_at + interval '1 year'),
  constraint placements_priority check (priority between 0 and 100),
  constraint placements_reject_reason check (
    (status = 'rejected') = (reject_reason is not null)
    and (reject_reason is null or length(btrim(reject_reason)) between 1 and 500)
  ),
  -- Satu sponsor di atas hasil pencarian per venue pada satu waktu. Draft dan yang ditolak tidak
  -- memesan slot, agar Editor bisa menyiapkan jadwal sebelum diajukan.
  constraint placements_search_featured_exclusive exclude using gist (
    venue_id with =, tstzrange(starts_at, ends_at) with &&
  ) where (slot = 'search_featured' and status in ('pending_review', 'approved'))
);

create index placements_venue_starts_idx on public.placements (venue_id, starts_at desc);
create index placements_live_idx on public.placements (venue_id, slot, ends_at)
  where status = 'approved';
create index placements_location_idx on public.placements (location_id)
  where location_id is not null;

create table public.placement_locations (
  placement_id uuid not null references public.placements (id) on delete cascade,
  location_id uuid not null references public.locations (id) on delete cascade,
  primary key (placement_id, location_id)
);
create index placement_locations_location_idx on public.placement_locations (location_id);

create function app.can_moderate_placements() returns boolean
language sql stable
set search_path = ''
as $$ select app.can_manage() $$;
revoke execute on function app.can_moderate_placements() from public, anon;
grant execute on function app.can_moderate_placements() to authenticated;

create function app.placement_content(p public.placements) returns jsonb
language sql immutable
set search_path = ''
as $$
  select to_jsonb(p) - array['status', 'reject_reason', 'moderated_by', 'moderated_at',
    'created_at', 'updated_at']
$$;

create function app.placements_before_write() returns trigger
language plpgsql security definer
set search_path = ''
as $$
declare
  v_status_changed boolean := tg_op = 'INSERT' or new.status is distinct from old.status;
begin
  -- Mengakhiri (juga oleh cron) selalu boleh, termasuk setelah fitur lisensi dicabut.
  if tg_op = 'UPDATE' and new.status = 'ended'
    and app.placement_content(new) = app.placement_content(old) then
    new.reject_reason := null;
    new.moderated_by := old.moderated_by;
    new.moderated_at := old.moderated_at;
    return new;
  end if;
  if not app.license_has_feature('placements') then
    raise exception 'Iklan & Sponsor tidak termasuk paket lisensi ini.' using errcode = 'IM422';
  end if;
  if new.ends_at <= new.starts_at then
    raise exception 'Waktu selesai harus setelah waktu mulai.' using errcode = 'IM422';
  end if;
  if new.ends_at > new.starts_at + interval '1 year' then
    raise exception 'Durasi tayang paling lama 1 tahun.' using errcode = 'IM422';
  end if;
  if new.location_id is not null and not exists (
    select 1 from public.locations l where l.id = new.location_id and l.venue_id = new.venue_id
  ) then
    raise exception 'Lokasi sasaran bukan milik venue ini.' using errcode = 'IM422';
  end if;
  new.title_id := btrim(new.title_id);
  new.advertiser_name := btrim(new.advertiser_name);

  if tg_op = 'UPDATE' and old.status = 'approved' and new.status = 'approved'
    and app.placement_content(new) <> app.placement_content(old) then
    new.status := 'pending_review';
    v_status_changed := true;
  end if;

  if new.status in ('approved', 'rejected') and v_status_changed then
    if not app.can_moderate_placements() then
      raise exception 'Hanya Admin yang dapat menyetujui atau menolak iklan.'
        using errcode = '42501';
    end if;
    if new.status = 'rejected' and coalesce(btrim(new.reject_reason), '') = '' then
      raise exception 'Alasan penolakan wajib diisi.' using errcode = 'IM422';
    end if;
    new.moderated_by := app.current_user_id();
    new.moderated_at := now();
  elsif tg_op = 'UPDATE' and not v_status_changed then
    new.moderated_by := old.moderated_by;
    new.moderated_at := old.moderated_at;
    new.reject_reason := old.reject_reason;
  else
    new.moderated_by := null;
    new.moderated_at := null;
  end if;
  if new.status = 'rejected' then
    new.reject_reason := btrim(new.reject_reason);
  else
    new.reject_reason := null;
  end if;

  if new.slot = 'search_featured' and new.status in ('pending_review', 'approved')
    and exists (
      select 1 from public.placements p
      where p.venue_id = new.venue_id and p.id <> new.id and p.slot = 'search_featured'
        and p.status in ('pending_review', 'approved')
        and tstzrange(p.starts_at, p.ends_at) && tstzrange(new.starts_at, new.ends_at)
    ) then
    raise exception 'Slot sponsor pencarian sudah dipakai sponsor lain pada rentang waktu ini.'
      using errcode = 'IM422';
  end if;
  return new;
end
$$;
revoke execute on function app.placements_before_write() from public;

create trigger placements_before_write before insert or update on public.placements
  for each row execute function app.placements_before_write();
create trigger placements_touch_updated_at before update on public.placements
  for each row execute function app.touch_updated_at();

-- Lokasi unggulan adalah bagian isi: mengubahnya pada iklan yang disetujui mengembalikannya ke
-- antrean, lewat trigger `placements_before_write` (perubahan status oleh pemilik hak tulis).
create function app.placement_locations_write() returns trigger
language plpgsql security definer
set search_path = ''
as $$
declare
  v_placement uuid := coalesce(new.placement_id, old.placement_id);
begin
  if tg_op = 'INSERT' then
    if not app.license_has_feature('placements') then
      raise exception 'Iklan & Sponsor tidak termasuk paket lisensi ini.' using errcode = 'IM422';
    end if;
    if not exists (
      select 1 from public.placements p join public.locations l on l.venue_id = p.venue_id
      where p.id = new.placement_id and l.id = new.location_id
    ) then
      raise exception 'Lokasi bukan milik venue iklan ini.' using errcode = 'IM422';
    end if;
  end if;
  update public.placements set status = 'pending_review'
  where id = v_placement and status = 'approved';
  return null;
end
$$;
revoke execute on function app.placement_locations_write() from public;

create trigger placement_locations_write after insert or delete on public.placement_locations
  for each row execute function app.placement_locations_write();

alter table public.placements enable row level security;
alter table public.placement_locations enable row level security;

create policy placements_read on public.placements for select to authenticated using (
  (select app.can_read())
  and (case when (select app.all_venues_user()) then true
       else venue_id in (select app.accessible_venue_ids()) end)
);
create policy placements_read_public on public.placements for select to anon using (
  status = 'approved' and starts_at <= now() and ends_at > now()
  and (select app.license_has_feature('placements'))
  and venue_id not in (select app.private_venue_ids())
);
create policy placements_insert on public.placements for insert to authenticated with check (
  app.can_edit()
  and (case when (select app.all_venues_user()) then true
       else venue_id in (select app.writable_venue_ids()) end)
);
create policy placements_update on public.placements for update to authenticated
  using (
    app.can_edit()
    and (case when (select app.all_venues_user()) then true
         else venue_id in (select app.writable_venue_ids()) end)
  )
  with check (
    app.can_edit()
    and (case when (select app.all_venues_user()) then true
         else venue_id in (select app.writable_venue_ids()) end)
  );
create policy placements_delete on public.placements for delete to authenticated using (
  app.can_edit()
  and (case when (select app.all_venues_user()) then true
       else venue_id in (select app.writable_venue_ids()) end)
);

create policy placement_locations_read on public.placement_locations for select to authenticated
  using (exists (select 1 from public.placements p where p.id = placement_id));
create policy placement_locations_read_public on public.placement_locations for select to anon
  using (exists (select 1 from public.placements p where p.id = placement_id));
create policy placement_locations_insert on public.placement_locations for insert
  to authenticated
  with check (app.can_edit() and exists (select 1 from public.placements p
    where p.id = placement_id
      and (case when (select app.all_venues_user()) then true
           else p.venue_id in (select app.writable_venue_ids()) end)));
create policy placement_locations_delete on public.placement_locations for delete
  to authenticated
  using (app.can_edit() and exists (select 1 from public.placements p
    where p.id = placement_id
      and (case when (select app.all_venues_user()) then true
           else p.venue_id in (select app.writable_venue_ids()) end)));

revoke all on public.placements, public.placement_locations from anon, authenticated;
grant select on public.placements, public.placement_locations to anon;
grant select, insert, update, delete on public.placements to authenticated;
grant select, insert, delete on public.placement_locations to authenticated;

-- Iklan yang lewat `ends_at` diakhiri. RLS anon sudah menyembunyikannya tepat waktu; cron ini
-- merapikan status untuk daftar Admin.
create function app.end_expired_placements() returns integer
language plpgsql security definer
set search_path = ''
as $$
declare
  v_count integer;
begin
  update public.placements set status = 'ended'
  where status in ('pending_review', 'approved') and ends_at <= now();
  get diagnostics v_count = row_count;
  return v_count;
end
$$;
revoke execute on function app.end_expired_placements() from public, anon, authenticated;

select cron.schedule('placements-ended', '*/5 * * * *', 'select app.end_expired_placements()');

do $$
begin
  execute 'create trigger placements_audit after insert or update or delete on public.placements '
    || 'for each row execute function app.audit_row_change(''placements'', ''id'', ''{}'')';
  execute 'create trigger placement_locations_audit after insert or update or delete '
    || 'on public.placement_locations for each row '
    || 'execute function app.audit_row_change(''placements'', ''placement_id'', ''{}'')';
end
$$;

-- ---------------------------------------------------------------------
-- Gambar: `public-assets/placements/<venue>/…`, maks. 2 MB, PNG/JPG/WebP. Tidak ada policy
-- update: menimpa berkas iklan yang disetujui akan mengganti isi tanpa persetujuan ulang.
-- Berkas yang masih dirujuk iklan tidak bisa dihapus (dan diunggah ulang di path yang sama).
-- ---------------------------------------------------------------------
create policy public_assets_placements_insert on storage.objects for insert to authenticated
  with check (
    bucket_id = 'public-assets' and (storage.foldername(name))[1] = 'placements' and app.can_edit()
    and (case when (select app.all_venues_user()) then true
         else (storage.foldername(name))[2] in (select app.writable_venue_keys()) end)
  );
create policy public_assets_placements_delete on storage.objects for delete to authenticated
  using (
    bucket_id = 'public-assets' and (storage.foldername(name))[1] = 'placements' and app.can_edit()
    and (case when (select app.all_venues_user()) then true
         else (storage.foldername(name))[2] in (select app.writable_venue_keys()) end)
    and not app.asset_in_use(bucket_id, name)
  );

create or replace function app.asset_in_use(p_bucket text, p_name text)
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select exists (
    select 1 from app.asset_refs(app.storage_venue(p_bucket, p_name)) r
    where r.bucket = p_bucket and r.path = p_name
  ) or (
    p_bucket = 'public-assets'
    and exists (select 1 from public.placements p where p.image_path = p_name)
  )
$$;

create function app.enforce_placement_image() returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.bucket_id = 'public-assets' and (storage.foldername(new.name))[1] = 'placements' then
    if coalesce(nullif(new.metadata->>'size', '')::bigint, 0) > 2097152 then
      raise exception 'Gambar iklan terlalu besar. Maksimal 2 MB.' using errcode = 'IM422';
    end if;
    if new.metadata ? 'mimetype'
      and new.metadata->>'mimetype' not in ('image/png', 'image/jpeg', 'image/webp') then
      raise exception 'Gambar iklan harus berupa PNG, JPG, atau WebP.' using errcode = 'IM422';
    end if;
  end if;
  return new;
end
$$;
revoke execute on function app.enforce_placement_image() from public;

create trigger objects_placement_image before insert or update of metadata on storage.objects
  for each row execute function app.enforce_placement_image();
