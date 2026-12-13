-- =====================================================================
-- 0093_health_load.sql — beban CPU dan RAM di Kesehatan sistem (T-607, TC-LOAD-17)
-- Agen `health-report.sh` kini juga mengirim load average, jumlah inti CPU, dan RAM total serta
-- tersedia (dari /proc) tiap 5 menit. Peringatan `load_high` muncul bila load 15 menit melebihi
-- jumlah inti atau RAM tersedia di bawah 10%. Agar email tidak berulang saat beban naik-turun di
-- sekitar ambang, peringatan yang sedang berlangsung baru pulih setelah load turun ke 80% jumlah
-- inti dan RAM tersedia kembali 15%. Ambang sama dengan `HEALTH_THRESHOLDS` di packages/domain.
-- =====================================================================

alter table app.server_health
  add column cpu_count integer check (cpu_count > 0),
  add column load_1 numeric(8, 2),
  add column load_5 numeric(8, 2),
  add column load_15 numeric(8, 2),
  add column memory_total_bytes bigint check (memory_total_bytes > 0),
  add column memory_available_bytes bigint check (memory_available_bytes >= 0);

alter table app.health_alerts drop constraint health_alerts_kind_check;
alter table app.health_alerts add constraint health_alerts_kind_check
  check (kind in ('backup_failed', 'disk_high', 'cert_expiring', 'load_high'));

alter table public.account_notices drop constraint account_notices_kind_check;
alter table public.account_notices add constraint account_notices_kind_check
  check (kind in ('account_locked', 'backup_failed', 'disk_high', 'cert_expiring', 'load_high',
                  'license_reminder', 'publish', 'closure_created'));

create or replace function app.health_conditions() returns table (kind text, details jsonb)
language sql stable security definer
set search_path = ''
as $$
  with recent as (
    select b.ok, b.message from app.backup_runs b order by b.finished_at desc, b.id desc limit 2
  ),
  fullest as (
    select d ->> 'path' as path,
           (d ->> 'used_bytes')::numeric / nullif((d ->> 'total_bytes')::numeric, 0) as ratio
    from app.server_health h, jsonb_array_elements(h.disks) d
    order by 2 desc nulls last
    limit 1
  ),
  load as (
    select h.load_15, h.cpu_count,
           floor(h.memory_available_bytes::numeric / h.memory_total_bytes * 100) as memory_percent,
           exists (select 1 from app.health_alerts a where a.kind = 'load_high') as ongoing
    from app.server_health h
  )
  select 'backup_failed', jsonb_build_object(
      'message', (select r.message from recent r limit 1),
      'last_success_at', (select max(b.finished_at) from app.backup_runs b where b.ok))
  where (select count(*) from recent r where not r.ok) = 2
  union all
  select 'disk_high', jsonb_build_object('path', f.path, 'percent', floor(f.ratio * 100))
  from fullest f where f.ratio > 0.85
  union all
  select 'cert_expiring', jsonb_build_object(
      'domain', h.cert_domain,
      'expires_at', h.cert_expires_at,
      'days_left', floor(extract(epoch from h.cert_expires_at - now()) / 86400))
  from app.server_health h
  where h.cert_expires_at < now() + interval '14 days'
  union all
  select 'load_high', jsonb_build_object(
      'load_15', l.load_15, 'cpus', l.cpu_count, 'memory_available_percent', l.memory_percent)
  from load l
  where l.load_15 > l.cpu_count * (case when l.ongoing then 0.8 else 1 end)
     or l.memory_percent < (case when l.ongoing then 15 else 10 end)
$$;

create or replace function app.health_report(p_report jsonb) returns void
language plpgsql security definer
set search_path = ''
as $$
begin
  if jsonb_typeof(p_report) is distinct from 'object'
     or jsonb_typeof(coalesce(p_report -> 'services', '[]')) <> 'array'
     or jsonb_typeof(coalesce(p_report -> 'disks', '[]')) <> 'array'
     or jsonb_typeof(coalesce(p_report -> 'load', '{}')) <> 'object'
     or jsonb_typeof(coalesce(p_report -> 'memory', '{}')) <> 'object' then
    raise exception 'Laporan kesehatan tidak sah.' using errcode = '22023';
  end if;
  insert into app.server_health as h
    (id, reported_at, app_version, services, disks, cert_domain, cert_expires_at,
     cpu_count, load_1, load_5, load_15, memory_total_bytes, memory_available_bytes)
  values (
    true,
    now(),
    left(nullif(p_report ->> 'version', ''), 50),
    coalesce((
      select jsonb_agg(jsonb_build_object(
        'name', left(s ->> 'name', 50),
        'state', left(s ->> 'state', 30),
        'health', left(coalesce(s ->> 'health', ''), 30)) order by s ->> 'name')
      from jsonb_array_elements(p_report -> 'services') s), '[]'),
    coalesce((
      select jsonb_agg(jsonb_build_object(
        'path', left(d ->> 'path', 200),
        'total_bytes', (d ->> 'total')::bigint,
        'used_bytes', (d ->> 'used')::bigint))
      from jsonb_array_elements(p_report -> 'disks') d
      where (d ->> 'total')::bigint > 0), '[]'),
    left(nullif(p_report #>> '{cert,domain}', ''), 253),
    nullif(p_report #>> '{cert,expires_at}', '')::timestamptz,
    nullif((p_report #>> '{load,cpus}')::integer, 0),
    (p_report #>> '{load,one}')::numeric(8, 2),
    (p_report #>> '{load,five}')::numeric(8, 2),
    (p_report #>> '{load,fifteen}')::numeric(8, 2),
    nullif((p_report #>> '{memory,total}')::bigint, 0),
    (p_report #>> '{memory,available}')::bigint)
  on conflict (id) do update set
    reported_at = excluded.reported_at,
    app_version = excluded.app_version,
    services = excluded.services,
    disks = excluded.disks,
    cert_domain = excluded.cert_domain,
    cert_expires_at = excluded.cert_expires_at,
    cpu_count = excluded.cpu_count,
    load_1 = excluded.load_1,
    load_5 = excluded.load_5,
    load_15 = excluded.load_15,
    memory_total_bytes = excluded.memory_total_bytes,
    memory_available_bytes = excluded.memory_available_bytes;
  perform app.health_evaluate();
end
$$;

revoke execute on function app.health_conditions(), app.health_report(jsonb)
  from public, anon, authenticated;
