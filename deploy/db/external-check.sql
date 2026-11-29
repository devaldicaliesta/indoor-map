with preload as (
  select array(
    select btrim(lib) from unnest(string_to_array(current_setting('shared_preload_libraries'), ',')) lib
  ) as libs
),
available as (
  select array_agg(name) as names from pg_available_extensions
),
checks(ord, problem) as (
  select 1, case when current_setting('server_version_num')::int < 150000 then
    format('PostgreSQL %s terlalu lama: minimal versi 15.', current_setting('server_version')) end
  union all
  select 2, case when not (select r.rolsuper from pg_roles r where r.rolname = current_user) then
    format('Akun %s bukan superuser: akun instalasi harus bisa membuat peran dan ekstensi.', current_user) end
  union all
  select 3, case when not ('postgis' = any (a.names)) then
    'Ekstensi PostGIS belum terpasang di server database (paket postgresql-<versi>-postgis-3).' end
  from available a
  union all
  select 4, case when not ('pg_cron' = any (a.names)) then
    'Ekstensi pg_cron belum terpasang di server database (paket postgresql-<versi>-cron).' end
  from available a
  union all
  select 5, case when not ('pg_net' = any (a.names)) then
    'Ekstensi pg_net belum terpasang di server database (dibangun dari github.com/supabase/pg_net).' end
  from available a
  union all
  select 6, case when not ('pgcrypto' = any (a.names) and 'unaccent' = any (a.names)) then
    'Ekstensi pgcrypto atau unaccent belum terpasang (paket contrib PostgreSQL).' end
  from available a
  union all
  select 7, case when not ('pg_cron' = any (p.libs)) then
    'pg_cron belum ada di shared_preload_libraries (postgresql.conf, perlu restart PostgreSQL).' end
  from preload p
  union all
  select 8, case when not ('pg_net' = any (p.libs)) then
    'pg_net belum ada di shared_preload_libraries (postgresql.conf, perlu restart PostgreSQL).' end
  from preload p
  union all
  select 9, case when 'pg_cron' = any (p.libs)
                  and current_setting('cron.database_name', true) is distinct from current_database() then
    format('cron.database_name harus %s (sekarang %s).', current_database(),
           coalesce(current_setting('cron.database_name', true), 'postgres')) end
  from preload p
  union all
  select 10, case when 'pg_cron' = any (p.libs)
                   and coalesce(current_setting('cron.use_background_workers', true), 'off') <> 'on' then
    'cron.use_background_workers harus on: jadwal berjalan tanpa login ke database (postgresql.conf, restart).' end
  from preload p
)
select problem from checks where problem is not null order by ord;
