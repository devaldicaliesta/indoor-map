-- =====================================================================
-- 0096_crowd_insights.sql — data keramaian (T-621b, F2 §2.17)
-- Keramaian permintaan, bukan jumlah orang: lokasi yang dibuka/dituju, ruas jalur yang dilewati
-- rute yang dihitung, dan jam sibuk.
-- Ruas rute tidak disimpan per event: Edge Function `analytics` mengirim himpunan edge per rute
-- dan `analytics_ingest` langsung menambah hitungan per hari, sehingga tidak ada lintasan atau
-- tautan ke pengunjung yang tersimpan. Hitungan disimpan per versi snapshot karena id edge
-- berubah saat graf disunting dan diterbitkan ulang.
-- Angka di bawah `analytics_min_group_size` tidak pernah keluar dari `crowd_facts`, agar
-- pengunjung tunggal di venue atau jam sepi tidak bisa dikenali.
-- =====================================================================

alter table public.system_settings
  add column analytics_min_group_size integer not null default 5
    check (analytics_min_group_size between 3 and 50);
comment on column public.system_settings.analytics_min_group_size is
  'Ambang anonimitas data keramaian (3–50): angka di bawahnya tidak ditampilkan atau diekspor.';

create table public.analytics_edge_daily (
  venue_id uuid not null references public.venues (id) on delete cascade,
  day date not null,
  snapshot_version integer not null check (snapshot_version > 0),
  edge_id uuid not null,
  count integer not null check (count > 0),
  primary key (venue_id, day, snapshot_version, edge_id)
);

alter table public.analytics_edge_daily enable row level security;
revoke all on public.analytics_edge_daily from anon;
revoke insert, update, delete, truncate on public.analytics_edge_daily from authenticated;

create policy analytics_edge_daily_read on public.analytics_edge_daily
  for select to authenticated using (
    (select app.can_read_analytics())
    and (case when (select app.all_venues_user()) then true
         else venue_id in (select app.accessible_venue_ids()) end)
  );

create function app.analytics_min_group_size() returns integer
language sql stable security definer
set search_path = ''
as $$ select s.analytics_min_group_size from public.system_settings s where s.id $$;
revoke execute on function app.analytics_min_group_size() from public;
grant execute on function app.analytics_min_group_size() to authenticated, service_role;

-- Metrik `hour` (kunci `<jenis>:<jam lokal 0–23>`) butuh zona waktu venue, yang tidak dikenal
-- `app.analytics_metrics`; hari dalam seminggu diturunkan dari tanggal ringkasan.
-- `set search_path` mencegah fungsi ini di-inline: bila di-inline ke `analytics_facts`, union di
-- dalam lateral memicu galat planner "variable not found in subplan target list".
create function app.analytics_metrics_at(e public.analytics_events, p_timezone text)
returns table (metric text, key text)
language sql immutable
set search_path = ''
as $$
  select m.metric, m.key from app.analytics_metrics(e) m
  union all
  select 'hour', e.kind::text || ':' || extract(hour from e.occurred_at at time zone p_timezone)::int
$$;

create or replace function public.analytics_facts(p_venue uuid, p_from date, p_to date)
returns table (day date, metric text, key text, count bigint)
language sql stable
set search_path = public, pg_temp
as $$
  with venue as (
    select v.timezone from public.venues v where v.id = p_venue
  ),
  rolled as (
    select r.day from public.analytics_rollups r
    where r.venue_id = p_venue and r.day between p_from and p_to
  )
  select d.day, d.metric, d.key, d.count::bigint
  from public.analytics_daily d
  where d.venue_id = p_venue and d.day in (select rolled.day from rolled)
  union all
  select app.analytics_day(e.occurred_at, venue.timezone) as day, m.metric, m.key, count(*)
  from public.analytics_events e
  cross join venue
  cross join lateral app.analytics_metrics_at(e, venue.timezone) m
  where e.venue_id = p_venue
    and e.occurred_at >= (p_from::timestamp at time zone venue.timezone) - interval '1 day'
    and e.occurred_at < ((p_to + 1)::timestamp at time zone venue.timezone) + interval '1 day'
    and app.analytics_day(e.occurred_at, venue.timezone) between p_from and p_to
    and app.analytics_day(e.occurred_at, venue.timezone) not in (select rolled.day from rolled)
  group by 1, 2, 3
$$;

create or replace function app.analytics_rollup(p_now timestamptz default now()) returns integer
language plpgsql security definer
set search_path = public, pg_temp
as $$
declare
  v record;
  v_day date;
  v_count integer := 0;
  v_raw_days integer;
  v_daily_days integer;
begin
  for v in select id, timezone from public.venues loop
    v_day := app.analytics_day(p_now, v.timezone) - 1;
    continue when exists (
      select 1 from public.analytics_rollups r where r.venue_id = v.id and r.day = v_day
    );
    insert into public.analytics_daily (venue_id, day, metric, key, count)
    select v.id, v_day, m.metric, m.key, count(*)
    from public.analytics_events e
    cross join lateral app.analytics_metrics_at(e, v.timezone) m
    where e.venue_id = v.id
      and e.occurred_at >= (v_day::timestamp at time zone v.timezone)
      and e.occurred_at < ((v_day + 1)::timestamp at time zone v.timezone)
    group by m.metric, m.key;
    insert into public.analytics_rollups (venue_id, day) values (v.id, v_day);
    v_count := v_count + 1;
  end loop;
  select s.analytics_raw_retention_days, s.analytics_daily_retention_days
    into v_raw_days, v_daily_days
    from public.system_settings s where s.id;
  delete from public.analytics_events
    where occurred_at < p_now - make_interval(days => v_raw_days);
  delete from public.analytics_daily
    where day < (p_now - make_interval(days => v_daily_days))::date;
  delete from public.analytics_edge_daily
    where day < (p_now - make_interval(days => v_daily_days))::date;
  -- Penanda rollup ikut dihapus agar hari yang ringkasannya sudah dibuang tidak dianggap
  -- "sudah diringkas" (dasbor lalu mencari data mentah yang juga sudah tidak ada: kosong).
  delete from public.analytics_rollups
    where day < (p_now - make_interval(days => v_daily_days))::date;
  return v_count;
end
$$;

revoke execute on function app.analytics_rollup(timestamptz) from public, anon, authenticated;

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
    target_kind, target_id, origin_kind, origin_ref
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
    left(nullif(x ->> 'originRef', ''), 64)
  from jsonb_array_elements(p_events) as x;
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

-- Data keramaian untuk dasbor: dijumlahkan atas seluruh rentang, lalu angka di bawah ambang
-- dibuang. Invoker: RLS analitik menentukan siapa membaca venue mana (Editor dan Operator
-- mendapat hasil kosong, seperti `analytics_facts`).
create function public.crowd_facts(p_venue uuid, p_from date, p_to date)
returns table (metric text, key text, count bigint)
language plpgsql stable
set search_path = public, pg_temp
as $$
declare
  v_min integer := app.analytics_min_group_size();
begin
  if not app.license_has_feature('crowd_insights') then
    raise exception 'Data keramaian tidak termasuk paket lisensi ini.' using errcode = 'IM422';
  end if;
  if p_from is null or p_to is null or p_to < p_from or p_to - p_from > 366 then
    raise exception 'Rentang tanggal tidak valid (paling lama 367 hari).' using errcode = 'IM422';
  end if;
  return query
  with facts as (
    select f.day, f.metric, f.key, f.count
    from public.analytics_facts(p_venue, p_from, p_to) f
    where f.metric in ('location', 'route_to', 'hour')
  ),
  combined as (
    select f.metric, f.key, sum(f.count)::bigint as total
    from facts f where f.metric in ('location', 'route_to')
    group by f.metric, f.key
    union all
    select 'dow_hour',
      split_part(f.key, ':', 1) || ':' || extract(isodow from f.day)::int || ':'
        || split_part(f.key, ':', 2),
      sum(f.count)::bigint
    from facts f where f.metric = 'hour'
    group by 2
    union all
    select 'edge', d.snapshot_version || ':' || d.edge_id, sum(d.count)::bigint
    from public.analytics_edge_daily d
    where d.venue_id = p_venue and d.day between p_from and p_to
    group by d.snapshot_version, d.edge_id
  )
  select c.metric, c.key, c.total from combined c where c.total >= v_min;
end
$$;

revoke execute on function public.crowd_facts(uuid, date, date) from public, anon;
grant execute on function public.crowd_facts(uuid, date, date) to authenticated;
