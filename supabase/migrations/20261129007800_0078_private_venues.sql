alter table public.venues add column is_private boolean not null default false;
comment on column public.venues.is_private is
  'Peta privat: snapshot di bucket private-snapshots, Visitor hanya untuk pengguna login yang berhak.';

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('private-snapshots', 'private-snapshots', false, 52428800, array['application/json'])
on conflict (id) do nothing;

create policy private_snapshots_read on storage.objects for select to authenticated
  using (
    bucket_id = 'private-snapshots' and app.can_read()
    and (case when (select app.all_venues_user()) then true
         else (storage.foldername(name))[1] in (select app.accessible_venue_keys()) end)
  );
create policy private_snapshots_delete on storage.objects for delete to authenticated
  using (
    bucket_id = 'private-snapshots' and app.can_manage()
    and (case when (select app.all_venues_user()) then true
         else (storage.foldername(name))[1] in (select app.writable_venue_keys()) end)
  );

create function app.private_venue_ids() returns setof uuid
language sql stable security definer
set search_path = ''
as $$ select v.id from public.venues v where v.is_private $$;
revoke execute on function app.private_venue_ids() from public;
grant execute on function app.private_venue_ids() to anon, authenticated;

alter policy closures_read_public on public.closures
  using (
    starts_at <= now() and (ends_at is null or ends_at > now())
    and venue_id not in (select app.private_venue_ids())
  );
alter policy publications_read_public on public.publications
  using (is_active and venue_id not in (select app.private_venue_ids()));
alter policy events_read_public on public.events
  using (
    status = 'active' and last_ends_at > now() and (select app.license_has_feature('events'))
    and venue_id not in (select app.private_venue_ids())
  );

create or replace function app.storage_venue(p_bucket text, p_name text) returns uuid
language sql stable
set search_path = ''
as $$
  select case
    when s.part ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
      then s.part::uuid
  end
  from (
    select case p_bucket
      when 'floor-plans' then (storage.foldername(p_name))[1]
      when 'snapshots' then (storage.foldername(p_name))[1]
      when 'private-snapshots' then (storage.foldername(p_name))[1]
      when 'public-assets' then (storage.foldername(p_name))[2]
    end as part
  ) s
$$;

create or replace function app.enforce_storage_quota() returns trigger
language plpgsql security definer
set search_path = ''
as $$
declare
  v_size bigint := nullif(new.metadata->>'size', '')::bigint;
  v_venue uuid := app.quota_scope(app.storage_venue(new.bucket_id, new.name));
  v_trial boolean;
  v_limit integer;
  v_used bigint;
begin
  if v_size is null or new.bucket_id in ('snapshots', 'private-snapshots') then
    return new;
  end if;
  v_trial := app.trial_venue(v_venue) or app.license_is_trial();
  v_limit := app.quota_limit('maxUploadMb', v_venue);
  if v_limit is not null and v_size > v_limit::bigint * 1048576 then
    raise exception '%',
      app.quota_message('maxUploadMb', ceil(v_size / 1048576.0)::bigint, v_limit, v_trial)
      using errcode = 'IM422';
  end if;
  v_limit := app.quota_limit('storageMb', v_venue);
  if v_limit is null then
    return new;
  end if;
  perform pg_advisory_xact_lock(hashtext('quota:storageMb:' || coalesce(v_venue::text, '')));
  select coalesce(sum((o.metadata->>'size')::bigint), 0) into v_used
  from storage.objects o
  where o.id is distinct from new.id
    and (v_venue is null or app.storage_venue(o.bucket_id, o.name) = v_venue);
  if v_used + v_size > v_limit::bigint * 1048576 then
    raise exception '%',
      app.quota_message('storageMb', ceil(v_used / 1048576.0)::bigint, v_limit, v_trial)
      using errcode = 'IM422';
  end if;
  return new;
end
$$;

create function public.set_venue_privacy(p_venue_id uuid, p_private boolean)
returns boolean
language plpgsql security definer
set search_path = ''
as $$
declare
  v_previous boolean;
begin
  if not (app.can_manage() and app.can_access_venue(p_venue_id)) then
    raise exception 'Hanya Admin venue ini yang bisa mengubah akses peta.' using errcode = '42501';
  end if;
  select v.is_private into v_previous from public.venues v where v.id = p_venue_id for update;
  if not found then
    raise exception 'Venue tidak ditemukan.' using errcode = 'P0002';
  end if;
  update public.venues set is_private = p_private where id = p_venue_id;
  return v_previous;
end
$$;
revoke execute on function public.set_venue_privacy(uuid, boolean) from public, anon;
grant execute on function public.set_venue_privacy(uuid, boolean) to authenticated;
