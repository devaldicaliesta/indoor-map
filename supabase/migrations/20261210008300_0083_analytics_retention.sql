-- =====================================================================
-- 0083_analytics_retention.sql — masa simpan analitik bisa diatur (T-601b, UU PDP)
-- Sebelumnya tetap di `app.analytics_rollup` (0072): event mentah 90 hari, ringkasan harian
-- 2 tahun. Kini dua kolom Pengaturan Sistem dengan bawaan yang sama, jadi instalasi lama
-- tidak kehilangan data saat upgrade.
-- Batas bawah mentah 7 hari: rollup meringkas hari kemarin tiap jam, jadi data mentah harus
-- bertahan cukup lama agar tidak terhapus sebelum diringkas (juga saat job sempat mati).
-- =====================================================================

alter table public.system_settings
  add column analytics_raw_retention_days integer not null default 90
    check (analytics_raw_retention_days between 7 and 365),
  add column analytics_daily_retention_days integer not null default 730
    check (analytics_daily_retention_days between 30 and 3650);
comment on column public.system_settings.analytics_raw_retention_days is
  'Masa simpan event analitik mentah dalam hari (7–365). Lebih tua dihapus job analytics-rollup.';
comment on column public.system_settings.analytics_daily_retention_days is
  'Masa simpan ringkasan analitik harian dalam hari (30–3650). Lebih tua dihapus job analytics-rollup.';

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
    cross join lateral app.analytics_metrics(e) m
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
  -- Penanda rollup ikut dihapus agar hari yang ringkasannya sudah dibuang tidak dianggap
  -- "sudah diringkas" (dasbor lalu mencari data mentah yang juga sudah tidak ada: kosong).
  delete from public.analytics_rollups
    where day < (p_now - make_interval(days => v_daily_days))::date;
  return v_count;
end
$$;

revoke execute on function app.analytics_rollup(timestamptz) from public, anon, authenticated;
