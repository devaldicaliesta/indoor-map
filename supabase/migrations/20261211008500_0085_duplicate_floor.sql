-- =====================================================================
-- 0085_duplicate_floor.sql — duplikasi lantai (T-534)
-- 1. `public.duplicate_floor` menyalin fitur, node, dan edge satu lantai ke lantai baru di
--    gedung yang sama dalam satu transaksi: gagal di tengah berarti tidak ada lantai setengah
--    jadi. Security invoker, jadi RLS, kunci edit, kuota, dan modul lisensi tetap berlaku.
-- 2. Id baru diturunkan dari id lantai baru dan id lama (UUID v5), sehingga node dan edge bisa
--    dipetakan tanpa tabel bantu dan dua salinan tidak pernah bertabrakan.
-- 3. Yang tidak disalin karena terikat ke tempat atau lokasi: konektor antar-lantai, titik asal,
--    Info Point, denah, penutupan, dan tautan lokasi ke unit. Node dengan peran itu menjadi
--    node jalur biasa.
-- 4. Kode unit unik per venue, jadi bagian kode yang diganti wajib diisi bila lantai berisi unit
--    (mis. "GF" → "L1": GU-GF-001 → GU-L1-001). Bentrok ditolak sebelum apa pun ditulis.
-- 5. Salinan dicatat di Log audit sebagai satu `floor_duplicated` (sumber dan jumlah objek),
--    bukan ribuan `data_created` per fitur/node/edge: pencatatan per baris memakan ±4 detik
--    untuk lantai 1.000 unit dan mendekati batas waktu query.
-- 6. `save_connector`: lantai yang ditambahkan ke konektor memakai node jalur yang sudah ada di
--    posisi konektor. Node konektor lantai asal tersalin sebagai node jalur di posisi itu,
--    jadi lantai salinan tersambung begitu dicentang di konektornya, tanpa menggambar ulang.
-- =====================================================================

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
    when p_action = 'floor_duplicated' then 'venues'
  end
$$;

create or replace function app.audit_row_change() returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user uuid := auth.uid();
  v_old jsonb;
  v_new jsonb;
  v_row jsonb;
  v_key text := tg_argv[1];
  v_ignore text[] := array['id', 'created_at', 'updated_at', 'created_by', 'updated_by', 'uploaded_by']
    || coalesce(tg_argv[2]::text[], '{}');
  v_changes jsonb;
begin
  if v_user is null or pg_trigger_depth() > 1 then
    return null;
  end if;
  if tg_op <> 'INSERT' then v_old := to_jsonb(old); end if;
  if tg_op <> 'DELETE' then v_new := to_jsonb(new); end if;
  -- Isi lantai salinan sudah tercatat sekali sebagai floor_duplicated.
  if tg_op = 'INSERT' and tg_table_name in ('features', 'nav_nodes', 'nav_edges')
     and v_new ->> 'floor_id' = current_setting('app.audit_copy_floor', true) then
    return null;
  end if;
  v_row := coalesce(v_new, v_old);
  if tg_op = 'DELETE' and app.audit_parent_gone(tg_relid, v_old, 'c') then
    return null;
  end if;

  select jsonb_object_agg(k, jsonb_build_object(
           'from', app.audit_value(v_old -> k),
           'to', app.audit_value(v_new -> k)))
    into v_changes
  from jsonb_object_keys(coalesce(v_old, '{}') || coalesce(v_new, '{}')) k
  where k <> all (v_ignore)
    and coalesce(v_old -> k, 'null') <> coalesce(v_new -> k, 'null');

  if tg_op = 'UPDATE' then
    select jsonb_object_agg(c.key, c.value) into v_changes
    from jsonb_each(v_changes) c
    where not (c.value -> 'to' = 'null'::jsonb and app.audit_parent_gone(tg_relid, v_old, 'n', c.key));
  end if;

  if v_changes is null then
    return null;
  end if;

  insert into public.audit_events (user_id, action, entity, entity_id, module, details)
  values (
    v_user,
    case tg_op when 'INSERT' then 'data_created' when 'UPDATE' then 'data_updated' else 'data_deleted' end,
    case when v_key = 'user_id' then 'user' else tg_table_name end,
    (v_row ->> v_key)::uuid,
    tg_argv[0],
    jsonb_build_object(
      'table', tg_table_name,
      'label', app.audit_row_label(v_row),
      'venue_id', v_row -> 'venue_id',
      'changes', v_changes));
  return null;
end
$$;

create function public.duplicate_floor(
  p_floor_id uuid,
  p_name text,
  p_level integer,
  p_code_find text default null,
  p_code_replace text default null
) returns uuid
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_src public.floors;
  v_name text := nullif(trim(p_name), '');
  v_find text := coalesce(p_code_find, '');
  v_replace text := coalesce(p_code_replace, '');
  v_floor uuid;
  v_code text;
  v_features integer;
  v_nodes integer;
  v_edges integer;
begin
  if not app.can_manage() then
    raise exception 'Hanya Admin dan Super Admin yang bisa menduplikasi lantai.'
      using errcode = '42501';
  end if;
  select * into v_src from public.floors where id = p_floor_id;
  if not found then
    raise exception 'Lantai tidak ditemukan.' using errcode = 'IM404';
  end if;
  if v_src.is_outdoor then
    raise exception 'Area Luar tidak bisa diduplikasi.' using errcode = 'IM422';
  end if;
  if v_name is null then
    raise exception 'Nama lantai wajib diisi.' using errcode = 'IM422';
  end if;
  if p_level is null or abs(p_level) > 200 then
    raise exception 'Level harus bilangan bulat antara -200 dan 200.' using errcode = 'IM422';
  end if;

  if exists (select 1 from public.features f where f.floor_id = p_floor_id and f.unit_code is not null) then
    if v_find = '' then
      raise exception 'Isi bagian kode unit yang diganti agar kode unit lantai baru tidak sama.'
        using errcode = 'IM422';
    end if;
    with mapped as (
      select replace(f.unit_code, v_find, v_replace) as code
      from public.features f
      where f.floor_id = p_floor_id and f.unit_code is not null
    )
    select m.code into v_code
    from (select code, count(*) over (partition by lower(code)) as copies from mapped) m
    where trim(m.code) = ''
      or m.copies > 1
      or exists (
        select 1 from public.features o
        where o.venue_id = v_src.venue_id and lower(o.unit_code) = lower(m.code))
    limit 1;
    if found then
      raise exception 'Kode unit "%" sudah dipakai atau kosong. Ubah penggantian kode unit.', v_code
        using errcode = 'IM409';
    end if;
  end if;

  insert into public.floors (venue_id, building_id, is_outdoor, name, level, height_m, sort_order)
  values (
    v_src.venue_id, v_src.building_id, false, v_name, p_level, v_src.height_m,
    coalesce((select max(f.sort_order) + 1 from public.floors f where f.building_id = v_src.building_id), 0))
  returning id into v_floor;
  perform set_config('app.audit_copy_floor', v_floor::text, true);

  insert into public.features (
    id, venue_id, floor_id, kind, geom, name, height_m, color, unit_code, area_m2, unit_status,
    facility_type_id, props, access_group_id, created_by, updated_by)
  select
    extensions.uuid_generate_v5(v_floor, f.id::text), f.venue_id, v_floor, f.kind, f.geom, f.name,
    f.height_m, f.color,
    case when f.unit_code is null then null else replace(f.unit_code, v_find, v_replace) end,
    f.area_m2, f.unit_status, f.facility_type_id, f.props, f.access_group_id,
    auth.uid(), auth.uid()
  from public.features f
  where f.floor_id = p_floor_id;
  get diagnostics v_features = row_count;

  insert into public.nav_nodes (id, venue_id, floor_id, geom, role, feature_id)
  select
    extensions.uuid_generate_v5(v_floor, n.id::text), n.venue_id, v_floor, n.geom,
    case when n.role in ('connector', 'origin', 'info_point') then 'path'::public.node_role
      else n.role end,
    -- Hanya fitur lantai ini yang ikut disalin; tautan lain dilepas agar tidak menunjuk ke id
    -- yang tidak ada.
    case when f.id is null then null else extensions.uuid_generate_v5(v_floor, f.id::text) end
  from public.nav_nodes n
  left join public.features f on f.id = n.feature_id and f.floor_id = p_floor_id
  where n.floor_id = p_floor_id;
  get diagnostics v_nodes = row_count;

  insert into public.nav_edges (
    id, venue_id, floor_id, from_node_id, to_node_id, length_m, is_accessible, one_way,
    open_time, close_time, access_group_id)
  select
    extensions.uuid_generate_v5(v_floor, e.id::text), e.venue_id, v_floor,
    extensions.uuid_generate_v5(v_floor, e.from_node_id::text),
    extensions.uuid_generate_v5(v_floor, e.to_node_id::text),
    e.length_m, e.is_accessible, e.one_way, e.open_time, e.close_time, e.access_group_id
  from public.nav_edges e
  where e.floor_id = p_floor_id;
  get diagnostics v_edges = row_count;

  perform set_config('app.audit_copy_floor', '', true);
  perform app.log_event('floor_duplicated', 'floor', v_floor, jsonb_build_object(
    'venue_id', v_src.venue_id,
    'source_floor_id', p_floor_id,
    'source_name', v_src.name,
    'name', v_name,
    'features', v_features,
    'nodes', v_nodes,
    'edges', v_edges));

  return v_floor;
end
$$;

revoke execute on function public.duplicate_floor(uuid, text, integer, text, text) from public, anon;
grant execute on function public.duplicate_floor(uuid, text, integer, text, text) to authenticated;

-- Pemberhentian yang memakai node jalur buatan pengguna ditandai, agar melepas lantai atau
-- menghapus konektor mengembalikan node itu menjadi jalur, bukan menghapusnya beserta edgenya.
alter table public.connector_stops add column node_reused boolean not null default false;

-- Melepas pemberhentian konektor di luar `p_keep` (null = semua).
create function app.release_connector_stops(p_connector_id uuid, p_keep uuid[]) returns void
language sql
set search_path = ''
as $$
  update public.nav_nodes n set role = 'path'
  from public.connector_stops s
  where s.connector_id = p_connector_id and s.node_id = n.id and s.node_reused
    and (p_keep is null or s.floor_id <> all(p_keep));
  delete from public.connector_stops s
  where s.connector_id = p_connector_id and s.node_reused
    and (p_keep is null or s.floor_id <> all(p_keep));
  delete from public.nav_nodes n
  using public.connector_stops s
  where s.connector_id = p_connector_id and s.node_id = n.id
    and (p_keep is null or s.floor_id <> all(p_keep));
$$;
revoke execute on function app.release_connector_stops(uuid, uuid[]) from public, anon;
grant execute on function app.release_connector_stops(uuid, uuid[]) to authenticated;

create or replace function public.delete_connector(p_id uuid) returns void
language plpgsql
set search_path = ''
as $$
begin
  if not app.can_edit() then
    raise exception 'Anda tidak memiliki izin untuk mengubah konektor.' using errcode = '42501';
  end if;
  perform app.release_connector_stops(p_id, null);
  delete from public.connectors where id = p_id;
end
$$;

create or replace function public.save_connector(
  p_id uuid,
  p_venue_id uuid,
  p_kind public.connector_kind,
  p_name text,
  p_is_accessible boolean,
  p_floor_ids uuid[],
  p_lng double precision,
  p_lat double precision,
  p_direction public.escalator_direction default null
) returns table (floor_id uuid, node_id uuid)
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_name text := nullif(trim(p_name), '');
  v_floors uuid[] := array(select distinct f from unnest(coalesce(p_floor_ids, '{}')) as f);
  v_count int;
  v_outdoor int;
  v_buildings int;
  v_venue uuid;
begin
  -- RLS sudah menolak penulisan, tetapi hapus yang ditolak RLS hanya mengenai nol baris tanpa
  -- galat; izin dicek di depan agar pemanggil tanpa hak selalu mendapat galat.
  if not app.can_edit() then
    raise exception 'Anda tidak memiliki izin untuk mengubah konektor.' using errcode = '42501';
  end if;
  if p_id is null then
    raise exception 'Id konektor wajib diisi.' using errcode = 'IM422';
  end if;
  if v_name is null then
    raise exception 'Nama konektor wajib diisi.' using errcode = 'IM422';
  end if;
  select c.venue_id into v_venue from public.connectors c where c.id = p_id;
  if v_venue is not null and v_venue <> p_venue_id then
    raise exception 'Konektor ini milik venue lain.' using errcode = 'IM422';
  end if;

  select count(*), count(*) filter (where f.is_outdoor), count(distinct f.building_id)
    into v_count, v_outdoor, v_buildings
  from public.floors f
  where f.id = any(v_floors) and f.venue_id = p_venue_id;
  if v_count <> cardinality(v_floors) then
    raise exception 'Lantai konektor harus milik venue ini.' using errcode = 'IM422';
  end if;
  if v_count < 2 then
    raise exception 'Konektor menghubungkan minimal dua lantai.' using errcode = 'IM422';
  end if;
  if p_kind = 'building_door' then
    if v_count <> 2 or v_outdoor <> 1 then
      raise exception 'Pintu gedung menghubungkan satu lantai gedung dengan Area Luar.'
        using errcode = 'IM422';
    end if;
  elsif v_outdoor > 0 or v_buildings <> 1 then
    raise exception 'Lift, eskalator, dan tangga hanya menghubungkan lantai di satu gedung.'
      using errcode = 'IM422';
  end if;
  if p_kind = 'escalator' and v_count <> 2 then
    raise exception 'Eskalator menghubungkan tepat dua lantai.' using errcode = 'IM422';
  end if;
  if p_kind = 'escalator' and p_direction is null then
    raise exception 'Arah eskalator wajib dipilih.' using errcode = 'IM422';
  end if;

  insert into public.connectors (id, venue_id, kind, name, direction, is_accessible)
  values (
    p_id, p_venue_id, p_kind, v_name,
    case when p_kind = 'escalator' then p_direction end,
    coalesce(p_is_accessible, false)
  )
  on conflict (id) do update
    set kind = excluded.kind,
        name = excluded.name,
        direction = excluded.direction,
        is_accessible = excluded.is_accessible;

  -- Lantai yang dilepas: node jalur yang dipakai ulang kembali menjadi jalur beserta edgenya;
  -- node konektor lain dihapus, pemberhentian dan edgenya ikut (cascade).
  perform app.release_connector_stops(p_id, v_floors);

  -- Lantai baru: node jalur yang sudah berada di posisi konektor (±0,1 m) dipakai sebagai
  -- pemberhentian, sehingga lantai hasil duplikasi langsung tersambung lewat jalurnya sendiri.
  -- Tanpa node itu, node konektor baru dibuat di posisi yang sama dengan pemberhentian lain.
  with targets as (
    select f as floor_id
    from unnest(v_floors) as f
    where not exists (
      select 1 from public.connector_stops s where s.connector_id = p_id and s.floor_id = f
    )
  ),
  reused as (
    update public.nav_nodes n
    set role = 'connector'
    from (
      select distinct on (t.floor_id) c.id
      from targets t
      join public.nav_nodes c on c.floor_id = t.floor_id and c.role = 'path'
      where extensions.st_dwithin(
        c.geom, extensions.st_setsrid(extensions.st_makepoint(p_lng, p_lat), 4326), 0.000001)
      order by t.floor_id,
        extensions.st_distance(
          c.geom, extensions.st_setsrid(extensions.st_makepoint(p_lng, p_lat), 4326))
    ) pick
    where n.id = pick.id
    returning n.id, n.floor_id
  ),
  added as (
    insert into public.nav_nodes (venue_id, floor_id, geom, role)
    select p_venue_id, t.floor_id,
      extensions.st_setsrid(extensions.st_makepoint(p_lng, p_lat), 4326), 'connector'
    from targets t
    where not exists (select 1 from reused r where r.floor_id = t.floor_id)
    returning id, nav_nodes.floor_id
  )
  insert into public.connector_stops (connector_id, floor_id, node_id, node_reused)
  select p_id, a.floor_id, a.id, false from added a
  union all
  select p_id, r.floor_id, r.id, true from reused r;

  return query
    select s.floor_id, s.node_id from public.connector_stops s where s.connector_id = p_id;
end
$$;
