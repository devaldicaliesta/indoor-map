alter table public.audit_events add column module text;

create or replace function app.audit_details_text(p_details jsonb) returns text
language sql immutable parallel safe
set search_path = pg_catalog, pg_temp
as $$
  select app.search_text((select string_agg(d.value, ' ') from jsonb_each_text(p_details) d))
$$;

alter table public.audit_events
  add column search_text text generated always as (app.audit_details_text(details)) stored;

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
    when p_action in ('location_bulk_edit', 'location_bulk_undo', 'api_locations_upserted')
      then 'locations'
    when p_action in ('api_closure_created', 'api_closure_ended') then 'closures'
    when p_action like 'api_key_%' or p_action like 'webhook_%' then 'integrations'
  end
$$;

update public.audit_events set module = app.audit_action_module(action);

create or replace function app.fill_audit_module() returns trigger
language plpgsql
set search_path = pg_catalog, pg_temp
as $$
begin
  new.module := coalesce(new.module, app.audit_action_module(new.action));
  return new;
end
$$;

create trigger audit_events_fill_module
  before insert on public.audit_events
  for each row execute function app.fill_audit_module();

create index audit_events_module_idx on public.audit_events (module, occurred_at desc);

create or replace function app.audit_value(p_value jsonb) returns jsonb
language sql immutable parallel safe
set search_path = pg_catalog, pg_temp
as $$
  select case
    when p_value is null or p_value = 'null'::jsonb then null
    when jsonb_typeof(p_value) = 'object' and p_value ? 'type' and p_value ? 'coordinates'
      then to_jsonb('(geometri ' || (p_value ->> 'type') || ')')
    when length(p_value::text) <= 300 then p_value
    when jsonb_typeof(p_value) = 'string' then to_jsonb(left(p_value #>> '{}', 280) || '…')
    else to_jsonb(left(p_value::text, 280) || '…')
  end
$$;

create or replace function app.audit_row_label(p_row jsonb) returns text
language sql stable security definer
set search_path = ''
as $$
  select left(coalesce(
    nullif(p_row ->> 'name', ''),
    nullif(p_row ->> 'title_id', ''),
    nullif(p_row ->> 'full_name', ''),
    nullif(p_row ->> 'unit_code', ''),
    nullif(p_row ->> 'code', ''),
    nullif(p_row ->> 'keyword', ''),
    nullif(p_row ->> 'label', ''),
    nullif(p_row ->> 'reason', ''),
    (select l.name from public.locations l where l.id = (p_row ->> 'location_id')::uuid),
    (select c.name from public.connectors c where c.id = (p_row ->> 'connector_id')::uuid),
    (select e.title_id from public.events e where e.id = (p_row ->> 'event_id')::uuid),
    (select f.name from public.floors f where f.id = (p_row ->> 'floor_id')::uuid),
    (select v.name from public.venues v where v.id = (p_row ->> 'venue_id')::uuid)
  ), 120)
$$;

create or replace function app.audit_parent_gone(
  p_table oid, p_row jsonb, p_action "char", p_column text default null
) returns boolean
language plpgsql stable security definer
set search_path = ''
as $fn$
declare
  r record;
  v_sql text;
  v_found boolean;
begin
  for r in
    select c.confrelid::regclass as parent,
      array(select a.attname from unnest(c.conkey) with ordinality k(n, o)
              join pg_catalog.pg_attribute a on a.attrelid = c.conrelid and a.attnum = k.n
            order by k.o)::text[] as cols,
      array(select a.attname from unnest(c.confkey) with ordinality k(n, o)
              join pg_catalog.pg_attribute a on a.attrelid = c.confrelid and a.attnum = k.n
            order by k.o)::text[] as refs,
      array(select pg_catalog.format_type(a.atttypid, a.atttypmod) from unnest(c.confkey) with ordinality k(n, o)
              join pg_catalog.pg_attribute a on a.attrelid = c.confrelid and a.attnum = k.n
            order by k.o)::text[] as types
    from pg_catalog.pg_constraint c
    where c.conrelid = p_table and c.contype = 'f' and c.confdeltype = p_action
  loop
    continue when p_column is not null and not (p_column = any (r.cols));
    continue when exists (select 1 from unnest(r.cols) col where p_row ->> col is null);
    select format('select exists (select 1 from %s p where %s)', r.parent,
             string_agg(format('p.%I = %L::%s', r.refs[i], p_row ->> r.cols[i], r.types[i]), ' and '))
      into v_sql
    from generate_subscripts(r.cols, 1) i;
    execute v_sql into v_found;
    if not v_found then
      return true;
    end if;
  end loop;
  return false;
end
$fn$;

create or replace function app.audit_row_change() returns trigger
language plpgsql security definer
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

revoke execute on function app.audit_row_change() from public, anon, authenticated;
revoke execute on function app.audit_row_label(jsonb) from public, anon, authenticated;
revoke execute on function app.audit_parent_gone(oid, jsonb, "char", text) from public, anon, authenticated;

do $$
declare
  r record;
begin
  for r in
    select * from (values
      ('venues', 'venues', 'id', '{}'),
      ('buildings', 'venues', 'id', '{}'),
      ('floors', 'venues', 'id', '{}'),
      ('floor_plans', 'venues', 'id', '{}'),
      ('features', 'map', 'id', '{}'),
      ('info_points', 'map', 'id', '{last_heartbeat_at,loaded_version}'),
      ('nav_nodes', 'routes', 'id', '{}'),
      ('nav_edges', 'routes', 'id', '{}'),
      ('connectors', 'routes', 'id', '{}'),
      ('connector_stops', 'routes', 'connector_id', '{}'),
      ('locations', 'locations', 'id', '{}'),
      ('location_units', 'locations', 'location_id', '{}'),
      ('location_categories', 'locations', 'location_id', '{}'),
      ('opening_hours', 'locations', 'location_id', '{}'),
      ('search_aliases', 'locations', 'id', '{}'),
      ('location_types', 'locations', 'id', '{}'),
      ('field_definitions', 'locations', 'id', '{}'),
      ('categories', 'locations', 'id', '{}'),
      ('closures', 'closures', 'id', '{}'),
      ('events', 'events', 'id', '{last_ends_at}'),
      ('event_locations', 'events', 'event_id', '{}'),
      ('origin_points', 'origin_points', 'id', '{}'),
      ('profiles', 'users', 'user_id',
        '{role,is_active,module_permissions,failed_login_count,locked_until}'),
      ('venue_members', 'users', 'user_id', '{}'),
      ('display_settings', 'settings', 'venue_id', '{}'),
      ('facility_types', 'settings', 'id', '{}'),
      ('instruction_templates', 'settings', 'venue_id', '{}')
    ) as t(table_name, module, key_column, ignored)
  loop
    execute format(
      'create trigger %I after insert or update or delete on public.%I '
      'for each row execute function app.audit_row_change(%L, %L, %L)',
      r.table_name || '_audit', r.table_name, r.module, r.key_column, r.ignored);
  end loop;
end
$$;

drop function public.search_audit_events(text, text[], uuid, date, date, text);

create function public.search_audit_events(
  p_query text default '',
  p_actions text[] default null,
  p_user_id uuid default null,
  p_from date default null,
  p_to date default null,
  p_time_zone text default 'Asia/Jakarta',
  p_modules text[] default null
) returns setof public.audit_events
language sql stable security invoker
set search_path = public, pg_temp
as $$
  with k as materialized (
    select app.search_text(p_query) = '' as everything,
           app.contains_pattern(p_query) as pattern,
           case when p_from is null then null else app.day_start(p_from, p_time_zone) end as since,
           case when p_to is null then null else app.day_start(p_to + 1, p_time_zone) end as until
  ),
  people as materialized (
    select p.user_id from public.profiles p, k
    where not k.everything
      and app.search_text(concat_ws(' ', p.full_name, p.email)) like k.pattern
  )
  select e.*
  from public.audit_events e, k
  where (p_actions is null or cardinality(p_actions) = 0 or e.action = any (p_actions))
    and (p_modules is null or cardinality(p_modules) = 0 or e.module = any (p_modules))
    and (p_user_id is null or e.user_id = p_user_id)
    and (k.since is null or e.occurred_at >= k.since)
    and (k.until is null or e.occurred_at < k.until)
    and (
      k.everything
      or e.search_text like k.pattern
      or e.user_id in (select user_id from people)
      or (e.entity = 'user' and e.entity_id in (select user_id from people))
    )
$$;

revoke execute on function public.search_audit_events(text, text[], uuid, date, date, text, text[]) from public, anon;
grant execute on function public.search_audit_events(text, text[], uuid, date, date, text, text[]) to authenticated;
