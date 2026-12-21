-- =====================================================================
-- 0099_placement_analytics.sql — laporan tayang dan klik iklan (T-625a, F2 §2.17)
-- Tayang dan klik iklan memakai jalur analitik yang sama (Edge Function `analytics`, opt-out,
-- batas laju), tetapi hanya menghasilkan metrik per iklan: tidak ikut dihitung sebagai kunjungan,
-- sumber, bahasa, perangkat, atau jam sibuk, sehingga dasbor analitik dan keramaian tidak
-- berubah oleh iklan yang tampil.
-- Sekaligus jawaban pertanyaan terbuka T-624a (opsi A): anon tidak lagi membaca kolom moderasi,
-- dan Visitor membaca iklan tayang lewat fungsi yang juga memeriksa fitur lisensi untuk staf
-- yang login.
-- =====================================================================

alter table public.analytics_events
  add column placement_id uuid,
  add constraint analytics_events_placement check (
    (kind in ('placement_view', 'placement_click')) = (placement_id is not null)
  );

create or replace function app.analytics_metrics(e public.analytics_events)
returns table (metric text, key text)
language sql immutable
as $$
  select m.metric, m.key
  from (values
    ('kind', e.kind::text),
    ('source', e.source::text),
    ('language', e.language::text),
    ('device', e.device::text),
    ('search', case when e.kind = 'search' then e.query end),
    ('search_empty', case when e.kind = 'search' and e.result_count = 0 then e.query end),
    ('location', case when e.kind = 'location' then e.target_id::text end),
    ('route_to', case when e.kind = 'route' then e.target_kind || ':' || e.target_id end),
    ('route_from', case when e.kind = 'route' then e.origin_kind || ':' || coalesce(e.origin_ref, '') end),
    ('info_point', case when e.source = 'info_point' and e.kind <> 'visit' then e.source_ref end),
    ('origin_qr', case when e.source = 'origin_qr' and e.kind = 'visit' then e.source_ref end),
    ('placement_view', case when e.kind = 'placement_view' then e.placement_id::text end),
    ('placement_click', case when e.kind = 'placement_click' then e.placement_id::text end)
  ) as m (metric, key)
  where m.key is not null
    and (e.placement_id is null) = (m.metric not in ('placement_view', 'placement_click'))
$$;

create or replace function app.analytics_metrics_at(e public.analytics_events, p_timezone text)
returns table (metric text, key text)
language sql immutable
set search_path = ''
as $$
  select m.metric, m.key from app.analytics_metrics(e) m
  union all
  select 'hour', e.kind::text || ':' || extract(hour from e.occurred_at at time zone p_timezone)::int
  where e.placement_id is null
$$;

create or replace function public.analytics_ingest(p_venue uuid, p_events jsonb) returns integer
language plpgsql security definer
set search_path = public, pg_temp
as $$
declare
  v_inserted integer;
  v_timezone text;
begin
  if not (select s.analytics_enabled from public.system_settings s where s.id) then
    return 0;
  end if;
  select v.timezone into v_timezone from public.venues v where v.id = p_venue;
  if not found then
    raise exception 'Venue tidak dikenal.' using errcode = 'IM404';
  end if;
  if jsonb_typeof(p_events) <> 'array' or jsonb_array_length(p_events) > 50 then
    raise exception 'Kiriman analitik tidak valid.' using errcode = 'IM422';
  end if;
  insert into public.analytics_events (
    venue_id, kind, source, source_ref, language, device, query, result_count,
    target_kind, target_id, origin_kind, origin_ref, placement_id
  )
  select p_venue,
    (x ->> 'kind')::public.analytics_kind,
    (x ->> 'source')::public.analytics_source,
    nullif(x ->> 'sourceRef', ''),
    (x ->> 'language')::public.language_code,
    (x ->> 'device')::public.analytics_device,
    left(nullif(lower(btrim(regexp_replace(x ->> 'query', '\s+', ' ', 'g'))), ''), 100),
    (x ->> 'resultCount')::integer,
    x ->> 'targetKind',
    (x ->> 'targetId')::uuid,
    x ->> 'originKind',
    left(nullif(x ->> 'originRef', ''), 64),
    case when x ->> 'kind' in ('placement_view', 'placement_click')
      then (x ->> 'placementId')::uuid end
  from jsonb_array_elements(p_events) as x
  -- Tayang/klik untuk iklan yang bukan milik venue ini, atau yang tidak pernah tayang, dibuang
  -- diam-diam: id iklan dari klien tidak boleh mengisi laporan iklan lain. `ended` diterima
  -- karena kiriman bisa tertunda sampai 10 detik setelah iklan berakhir.
  where coalesce(x ->> 'kind', '') not in ('placement_view', 'placement_click')
    or exists (
      select 1 from public.placements p
      where p.id = (x ->> 'placementId')::uuid and p.venue_id = p_venue
        and p.status in ('approved', 'ended')
    );
  get diagnostics v_inserted = row_count;

  -- Ruas rute hanya dikumpulkan bila klien membeli data keramaian (minimisasi data). Kiriman
  -- yang salah bentuk ditolak utuh: Edge Function sudah menyaringnya, jadi ini hanya terjadi
  -- bila RPC dipanggil langsung dengan service role.
  if app.license_has_feature('crowd_insights') then
    if exists (
      select 1 from jsonb_array_elements(p_events) as x
      where x ? 'routeEdges' and (
        (x ->> 'kind') is distinct from 'route'
        or jsonb_typeof(x -> 'routeEdges') <> 'array'
        or jsonb_array_length(x -> 'routeEdges') > 300
        or coalesce(jsonb_typeof(x -> 'snapshotVersion'), '') <> 'number'
        or (x ->> 'snapshotVersion') !~ '^[1-9][0-9]{0,8}$'
        or exists (
          select 1 from jsonb_array_elements(x -> 'routeEdges') as edge
          where jsonb_typeof(edge) <> 'string'
            or (edge #>> '{}') !~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
        )
      )
    ) then
      raise exception 'Kiriman analitik tidak valid.' using errcode = 'IM422';
    end if;
    insert into public.analytics_edge_daily as d (venue_id, day, snapshot_version, edge_id, count)
    select p_venue, app.analytics_day(now(), v_timezone), route.version, route.edge, count(*)
    from (
      select distinct ordinality_route, (x ->> 'snapshotVersion')::integer as version,
        (edge #>> '{}')::uuid as edge
      from jsonb_array_elements(p_events) with ordinality as r (x, ordinality_route)
      cross join lateral jsonb_array_elements(x -> 'routeEdges') as edge
      where x ? 'routeEdges'
    ) as route
    group by route.version, route.edge
    -- Urutan tetap: kiriman paralel dengan ruas yang tumpang tindih mengunci baris dalam urutan
    -- yang sama, jadi tidak saling deadlock (terukur 54 deadlock per 4.000 kiriman tanpa ini).
    order by route.version, route.edge
    on conflict (venue_id, day, snapshot_version, edge_id)
      do update set count = d.count + excluded.count;
  end if;
  return v_inserted;
end
$$;

revoke execute on function public.analytics_ingest(uuid, jsonb) from public, anon, authenticated;
grant execute on function public.analytics_ingest(uuid, jsonb) to service_role;

-- Tayang dan klik per iklan, dijumlahkan atas seluruh rentang; angka di bawah ambang anonimitas
-- yang sama dengan data keramaian tidak dikembalikan. Invoker: RLS analitik menentukan siapa
-- membaca venue mana (Editor dan Operator mendapat hasil kosong, seperti `analytics_facts`).
create function public.placement_facts(p_venue uuid, p_from date, p_to date)
returns table (metric text, key text, count bigint)
language plpgsql stable
set search_path = public, pg_temp
as $$
declare
  v_min integer := app.analytics_min_group_size();
begin
  if not app.license_has_feature('placements') then
    raise exception 'Iklan & Sponsor tidak termasuk paket lisensi ini.' using errcode = 'IM422';
  end if;
  if p_from is null or p_to is null or p_to < p_from or p_to - p_from > 366 then
    raise exception 'Rentang tanggal tidak valid (paling lama 367 hari).' using errcode = 'IM422';
  end if;
  return query
  select f.metric, f.key, sum(f.count)::bigint
  from public.analytics_facts(p_venue, p_from, p_to) f
  where f.metric in ('placement_view', 'placement_click')
  group by f.metric, f.key
  having sum(f.count) >= v_min;
end
$$;

revoke execute on function public.placement_facts(uuid, date, date) from public, anon;
grant execute on function public.placement_facts(uuid, date, date) to authenticated;

-- Anon hanya membaca kolom isi iklan. Kolom moderasi (siapa yang menyetujui, kapan, alasan
-- penolakan) dan stempel waktu internal tidak ikut, juga untuk iklan yang sedang tayang.
revoke select on public.placements from anon;
grant select (id, venue_id, kind, slot, status, title_id, title_en, summary_id, summary_en,
  image_path, link_url, location_id, advertiser_name, starts_at, ends_at, priority)
  on public.placements to anon;

-- Iklan yang disetujui dan belum berakhir untuk Visitor. Invoker: untuk anon RLS
-- `placements_read_public` tetap berlaku (sedang tayang, venue publik). Policy `authenticated`
-- tidak memeriksa fitur lisensi (daftar Admin tetap terbaca), jadi pemeriksaan di sini yang
-- menyembunyikan iklan dari staf yang login di Visitor saat fitur `placements` tidak ada.
create function public.live_placements(p_venue uuid)
returns table (
  id uuid,
  venue_id uuid,
  kind public.placement_kind,
  slot public.placement_slot,
  title_id text,
  title_en text,
  summary_id text,
  summary_en text,
  image_path text,
  link_url text,
  location_id uuid,
  advertiser_name text,
  starts_at timestamptz,
  ends_at timestamptz,
  priority smallint,
  featured_location_ids uuid[]
)
language sql stable
set search_path = ''
as $$
  select p.id, p.venue_id, p.kind, p.slot, p.title_id, p.title_en, p.summary_id, p.summary_en,
    p.image_path, p.link_url, p.location_id, p.advertiser_name, p.starts_at, p.ends_at,
    p.priority,
    array(
      select l.location_id from public.placement_locations l
      where l.placement_id = p.id order by l.location_id
    )
  from public.placements p
  where p.venue_id = p_venue and p.status = 'approved' and p.ends_at > now()
    and app.license_has_feature('placements')
  order by p.priority desc, p.id
$$;

revoke execute on function public.live_placements(uuid) from public;
grant execute on function public.live_placements(uuid) to anon, authenticated;
