alter table public.profiles add column module_permissions text[];

create function app.permission_modules() returns text[]
language sql immutable
set search_path = ''
as $$ select array['locations', 'map', 'routes', 'closures', 'publish', 'users'] $$;

create function app.module_roles(p_module text) returns public.app_role[]
language sql immutable
set search_path = ''
as $$
  select case p_module
    when 'locations' then array['super_admin', 'admin', 'editor']
    when 'map' then array['super_admin', 'admin', 'editor']
    when 'routes' then array['super_admin', 'admin', 'editor']
    when 'closures' then array['super_admin', 'admin', 'operator']
    when 'publish' then array['super_admin', 'admin', 'editor']
    when 'users' then array['super_admin', 'admin']
  end::public.app_role[]
$$;

create function app.module_label(p_module text) returns text
language sql immutable
set search_path = ''
as $$
  select case p_module
    when 'locations' then 'Lokasi'
    when 'map' then 'Peta'
    when 'routes' then 'Rute'
    when 'closures' then 'Penutupan'
    when 'publish' then 'Publish'
    when 'users' then 'Pengguna'
    else p_module
  end
$$;

create function app.has_module(p_module text) returns boolean
language sql stable security definer
set search_path = ''
as $$
  select coalesce(
    (select p.role = 'super_admin'
        or p.module_permissions is null
        or p_module = any (p.module_permissions)
     from public.profiles p
     where p.user_id = app.current_user_id()),
    true)
$$;
revoke execute on function app.has_module(text) from public, anon;
grant execute on function app.has_module(text) to authenticated;

create function app.require_module() returns trigger
language plpgsql security definer
set search_path = ''
as $$
begin
  if pg_trigger_depth() = 1
    and not exists (select 1 from unnest(tg_argv) m where app.has_module(m)) then
    raise exception 'Akun Anda tidak diberi izin modul %.', app.module_label(tg_argv[0])
      using errcode = '42501';
  end if;
  return null;
end
$$;

do $$
declare
  v_table text;
  v_module text;
begin
  for v_table, v_module in values
    ('locations', 'locations'),
    ('location_units', 'locations'),
    ('location_categories', 'locations'),
    ('opening_hours', 'locations'),
    ('search_aliases', 'locations'),
    ('location_types', 'locations'),
    ('field_definitions', 'locations'),
    ('categories', 'locations'),
    ('location_bulk_edits', 'locations'),
    ('features', 'map'),
    ('nav_nodes', 'routes'),
    ('nav_edges', 'routes'),
    ('connectors', 'routes'),
    ('connector_stops', 'routes'),
    ('closures', 'closures'),
    ('publications', 'publish')
  loop
    execute format(
      'create trigger %I before insert or update or delete on public.%I '
      'for each statement execute function app.require_module(%L)',
      v_table || '_require_module', v_table, v_module);
  end loop;
end
$$;

create trigger edit_locks_require_module
  before insert on public.edit_locks
  for each statement execute function app.require_module('map', 'routes');

create function app.guard_module_permissions() returns trigger
language plpgsql
set search_path = ''
as $$
declare
  v_beyond text[];
begin
  if new.module_permissions is null then
    return new;
  end if;
  if tg_op = 'UPDATE' and new.role is distinct from old.role
    and new.module_permissions is not distinct from old.module_permissions then
    new.module_permissions := case
      when new.role = 'super_admin' then null
      else array(
        select m from unnest(app.permission_modules()) with ordinality as a (m, n)
        where m = any (new.module_permissions) and new.role = any (app.module_roles(m))
        order by n)
    end;
    return new;
  end if;
  if new.role = 'super_admin' then
    raise exception 'Super Admin selalu memegang semua modul.' using errcode = 'IM422';
  end if;
  v_beyond := array(
    select distinct m from unnest(new.module_permissions) m
    where not coalesce(new.role = any (app.module_roles(m)), false));
  if cardinality(v_beyond) > 0 then
    raise exception 'Role ini tidak bisa diberi izin modul: %.',
      (select string_agg(app.module_label(m), ', ' order by m) from unnest(v_beyond) m)
      using errcode = 'IM422';
  end if;
  new.module_permissions := array(
    select m from unnest(app.permission_modules()) with ordinality as a (m, n)
    where m = any (new.module_permissions)
    order by n);
  return new;
end
$$;

create trigger profiles_guard_module_permissions
  before insert or update of role, module_permissions on public.profiles
  for each row execute function app.guard_module_permissions();

create or replace function app.log_profile_changes() returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  if new.role is distinct from old.role then
    insert into public.audit_events (user_id, action, entity, entity_id, details)
    values (app.current_user_id(), 'role_changed', 'user', new.user_id,
            jsonb_build_object('from', old.role, 'to', new.role));
  end if;
  if new.module_permissions is distinct from old.module_permissions then
    insert into public.audit_events (user_id, action, entity, entity_id, details)
    values (app.current_user_id(), 'permissions_changed', 'user', new.user_id,
            jsonb_build_object('from', old.module_permissions, 'to', new.module_permissions));
  end if;
  if old.is_active and not new.is_active then
    insert into public.audit_events (user_id, action, entity, entity_id)
    values (app.current_user_id(), 'user_deactivated', 'user', new.user_id);
  end if;
  return new;
end
$$;

drop trigger profiles_log_changes on public.profiles;
create trigger profiles_log_changes
  after update of role, is_active, module_permissions on public.profiles
  for each row execute function app.log_profile_changes();

create or replace function public.user_invite_check(p_role public.app_role) returns uuid
language plpgsql stable security definer
set search_path = ''
as $$
declare
  v_venues uuid[];
  v_venue uuid;
  v_scope uuid;
  v_limit integer;
  v_used integer;
begin
  if app.is_super_admin() then
    v_venue := null;
  elsif app.user_role() = 'admin' and not app.all_venues_user() then
    v_venues := array(
      select m.venue_id from public.venue_members m
      where m.user_id = app.current_user_id()
      limit 2);
    if cardinality(v_venues) <> 1 then
      raise exception 'Akun Anda tidak terhubung ke satu venue.' using errcode = '42501';
    end if;
    v_venue := v_venues[1];
    if p_role = 'super_admin' then
      raise exception 'Admin venue tidak bisa mengundang Super Admin.' using errcode = '42501';
    end if;
    if not app.has_module('users') then
      raise exception 'Akun Anda tidak diberi izin modul Pengguna.' using errcode = '42501';
    end if;
    if app.venue_locked(v_venue) then
      raise exception 'Masa trial venue ini sudah berakhir. Hubungi kami untuk melanjutkan.'
        using errcode = '42501';
    end if;
  else
    raise exception 'Hanya Super Admin yang bisa menambah pengguna.' using errcode = '42501';
  end if;

  v_scope := app.quota_scope(v_venue);
  v_limit := app.quota_limit('users', v_scope);
  if v_limit is not null then
    v_used := app.quota_used('users', v_scope);
    if v_used >= v_limit then
      raise exception '%',
        app.quota_message('users', v_used, v_limit,
          app.trial_venue(v_venue) or app.license_is_trial())
        using errcode = 'IM422';
    end if;
  end if;
  return v_venue;
end
$$;
revoke execute on function public.user_invite_check(public.app_role) from public, anon;
grant execute on function public.user_invite_check(public.app_role) to authenticated;
