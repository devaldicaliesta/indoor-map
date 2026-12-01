-- T-557a: jalur terbatas per kelompok akses (mis. "Staf", "Keamanan").
--
-- • `access_groups` per venue, `access_group_members` = akun klien (Admin s.d. Viewer) yang boleh
--   melihat dan memakai jalur kelompok itu. Anggota harus punya akses ke venue tersebut.
-- • Edge, konektor, dan area (koridor, pintu) bisa ditandai `access_group_id`. Elemen bertanda
--   tidak masuk snapshot publik; publish menulisnya per kelompok ke bucket privat
--   `restricted-graphs` di `{venue}/v{n}/{kelompok}.json`, yang hanya bisa dibaca anggotanya.
-- • Kelompok yang masih menandai elemen tidak bisa dihapus (`on delete restrict`), agar jalurnya
--   tidak diam-diam menjadi publik.

create table public.access_groups (
  id uuid primary key default gen_random_uuid(),
  venue_id uuid not null references public.venues (id) on delete cascade,
  name text not null check (length(btrim(name)) between 1 and 60),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index access_groups_venue_name on public.access_groups (venue_id, lower(btrim(name)));
create trigger access_groups_touch before update on public.access_groups
  for each row execute function app.touch_updated_at();
comment on table public.access_groups is
  'Kelompok akses jalur terbatas per venue (T-557).';

create table public.access_group_members (
  group_id uuid not null references public.access_groups (id) on delete cascade,
  user_id uuid not null references public.profiles (user_id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (group_id, user_id)
);
create index access_group_members_user_idx on public.access_group_members (user_id);

alter table public.nav_edges
  add column access_group_id uuid references public.access_groups (id) on delete restrict;
alter table public.connectors
  add column access_group_id uuid references public.access_groups (id) on delete restrict;
alter table public.features
  add column access_group_id uuid references public.access_groups (id) on delete restrict,
  -- Unit dan fasilitas terhubung ke lokasi, direktori, dan pencarian; hanya area jalan dan
  -- pintu yang bisa disembunyikan dari publik.
  add constraint features_access_group_kind
    check (access_group_id is null or kind in ('corridor', 'door'));
create index nav_edges_access_group_idx on public.nav_edges (access_group_id)
  where access_group_id is not null;
create index connectors_access_group_idx on public.connectors (access_group_id)
  where access_group_id is not null;
create index features_access_group_idx on public.features (access_group_id)
  where access_group_id is not null;

comment on column public.nav_edges.access_group_id is
  'Jalur terbatas: hanya untuk anggota kelompok ini, tidak masuk snapshot publik.';
comment on column public.connectors.access_group_id is
  'Konektor terbatas: hanya untuk anggota kelompok ini, tidak masuk snapshot publik.';
comment on column public.features.access_group_id is
  'Area terbatas (koridor/pintu): tidak masuk snapshot publik.';

-- Kelompok harus milik venue yang sama dengan elemen yang ditandainya.
create function app.check_access_group_venue() returns trigger
language plpgsql security definer
set search_path = ''
as $$
begin
  if new.access_group_id is not null and not exists (
    select 1 from public.access_groups g
    where g.id = new.access_group_id and g.venue_id = new.venue_id
  ) then
    raise exception 'Kelompok akses bukan milik venue ini.' using errcode = 'IM422';
  end if;
  return new;
end
$$;
revoke execute on function app.check_access_group_venue() from public, anon, authenticated;

create trigger nav_edges_access_group_venue
  before insert or update of access_group_id, venue_id on public.nav_edges
  for each row execute function app.check_access_group_venue();
create trigger connectors_access_group_venue
  before insert or update of access_group_id, venue_id on public.connectors
  for each row execute function app.check_access_group_venue();
create trigger features_access_group_venue
  before insert or update of access_group_id, venue_id on public.features
  for each row execute function app.check_access_group_venue();

-- Anggota harus akun aktif yang punya akses ke venue kelompok itu.
create function app.check_access_group_member() returns trigger
language plpgsql security definer
set search_path = ''
as $$
begin
  if not exists (
    select 1
    from public.access_groups g
    join public.profiles p on p.user_id = new.user_id
    where g.id = new.group_id
      and p.is_active
      and (p.all_venues or exists (
        select 1 from public.venue_members m
        where m.venue_id = g.venue_id and m.user_id = new.user_id))
  ) then
    raise exception 'Pengguna ini tidak punya akses ke venue kelompok tersebut.'
      using errcode = 'IM422';
  end if;
  return new;
end
$$;
revoke execute on function app.check_access_group_member() from public, anon, authenticated;
create trigger access_group_members_check before insert or update on public.access_group_members
  for each row execute function app.check_access_group_member();

-- Akses venue dicabut: keanggotaan kelompok di venue itu ikut hilang.
create function app.drop_access_group_members() returns trigger
language plpgsql security definer
set search_path = ''
as $$
begin
  delete from public.access_group_members a
  using public.access_groups g
  where a.group_id = g.id and g.venue_id = old.venue_id and a.user_id = old.user_id
    and not coalesce(
      (select p.all_venues from public.profiles p where p.user_id = old.user_id), false);
  return old;
end
$$;
revoke execute on function app.drop_access_group_members() from public, anon, authenticated;
create trigger venue_members_drop_access_groups after delete on public.venue_members
  for each row execute function app.drop_access_group_members();

-- RLS: staf venue membaca; Admin/Super Admin venue itu mengelola.
alter table public.access_groups enable row level security;
alter table public.access_group_members enable row level security;
revoke all on public.access_groups, public.access_group_members from anon;

create policy access_groups_read on public.access_groups for select to authenticated
  using ((select app.can_read()) and (case when (select app.all_venues_user()) then true
         else venue_id in (select app.accessible_venue_ids()) end));
create policy access_groups_insert on public.access_groups for insert to authenticated
  with check (app.can_manage() and app.can_access_venue(venue_id));
create policy access_groups_update on public.access_groups for update to authenticated
  using (app.can_manage() and app.can_access_venue(venue_id))
  with check (app.can_manage() and app.can_access_venue(venue_id));
create policy access_groups_delete on public.access_groups for delete to authenticated
  using (app.can_manage() and app.can_access_venue(venue_id));

create function app.access_group_venue(p_group_id uuid) returns uuid
language sql stable security definer
set search_path = ''
as $$ select g.venue_id from public.access_groups g where g.id = p_group_id $$;
revoke execute on function app.access_group_venue(uuid) from public, anon;
grant execute on function app.access_group_venue(uuid) to authenticated;

create policy access_group_members_read on public.access_group_members for select to authenticated
  using ((select app.can_read()) and app.can_access_venue(app.access_group_venue(group_id)));
create policy access_group_members_insert on public.access_group_members for insert to authenticated
  with check (app.can_manage() and app.can_access_venue(app.access_group_venue(group_id)));
create policy access_group_members_delete on public.access_group_members for delete to authenticated
  using (app.can_manage() and app.can_access_venue(app.access_group_venue(group_id)));

create trigger access_groups_require_module
  before insert or update or delete on public.access_groups
  for each statement execute function app.require_module('routes');
create trigger access_group_members_require_module
  before insert or update or delete on public.access_group_members
  for each statement execute function app.require_module('routes');

create trigger access_groups_audit after insert or update or delete on public.access_groups
  for each row execute function app.audit_row_change('routes', 'id', '{}');
create trigger access_group_members_audit after insert or update or delete
  on public.access_group_members
  for each row execute function app.audit_row_change('routes', 'group_id', '{}');

-- Graf terbatas per kelompok. Hanya kunci layanan (Edge Function publish) yang menulis.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('restricted-graphs', 'restricted-graphs', false, 52428800, array['application/json'])
on conflict (id) do nothing;

-- `{venue}/v{n}/{kelompok}.json`: anggota aktif kelompok itu, kelompoknya milik venue di jalur
-- berkas, dan pengguna masih punya akses ke venue tersebut.
create function app.can_read_restricted_graph(p_name text) returns boolean
language plpgsql stable security definer
set search_path = ''
as $$
declare
  v_uuid constant text := '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$';
  v_parts text[] := string_to_array(p_name, '/');
  v_group text;
begin
  if cardinality(v_parts) <> 3 or v_parts[1] !~ v_uuid or v_parts[2] !~ '^v[0-9]+$'
    or v_parts[3] !~ '^[0-9a-f-]{36}\.json$' then
    return false;
  end if;
  v_group := left(v_parts[3], 36);
  if v_group !~ v_uuid then
    return false;
  end if;
  return app.can_read()
    and app.can_access_venue(v_parts[1]::uuid)
    and exists (
      select 1
      from public.access_group_members a
      join public.access_groups g on g.id = a.group_id
      where a.group_id = v_group::uuid
        and a.user_id = app.current_user_id()
        and g.venue_id = v_parts[1]::uuid
    );
end
$$;
revoke execute on function app.can_read_restricted_graph(text) from public, anon;
grant execute on function app.can_read_restricted_graph(text) to authenticated;

create policy restricted_graphs_read on storage.objects for select to authenticated
  using (bucket_id = 'restricted-graphs' and app.can_read_restricted_graph(name));

-- Kuota penyimpanan: graf terbatas dihitung ke venue-nya, tetapi seperti snapshot tidak ditolak
-- saat publish (kuota ditegakkan di data draft).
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
  if v_size is null or new.bucket_id in ('snapshots', 'private-snapshots', 'restricted-graphs') then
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
      when 'restricted-graphs' then (storage.foldername(p_name))[1]
      when 'public-assets' then (storage.foldername(p_name))[2]
    end as part
  ) s
$$;
