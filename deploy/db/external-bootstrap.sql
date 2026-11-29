\set ON_ERROR_STOP on
set client_min_messages = warning;

do $$
begin
  if not exists (select from pg_roles where rolname = 'postgres') then
    create role postgres nologin;
  end if;
  if not exists (select from pg_roles where rolname = 'anon') then
    create role anon nologin noinherit;
  end if;
  if not exists (select from pg_roles where rolname = 'authenticated') then
    create role authenticated nologin noinherit;
  end if;
  if not exists (select from pg_roles where rolname = 'service_role') then
    create role service_role nologin noinherit bypassrls;
  end if;
  if not exists (select from pg_roles where rolname = 'authenticator') then
    create role authenticator login noinherit;
  end if;
  if not exists (select from pg_roles where rolname = 'supabase_auth_admin') then
    create role supabase_auth_admin login noinherit createrole;
  end if;
  if not exists (select from pg_roles where rolname = 'supabase_storage_admin') then
    create role supabase_storage_admin login noinherit createrole;
  end if;
end
$$;

alter role authenticator with login noinherit password :'service_password';
alter role supabase_auth_admin with login noinherit createrole password :'service_password';
alter role supabase_storage_admin with login noinherit createrole password :'service_password';
alter role service_role with bypassrls;

grant anon, authenticated, service_role to authenticator;
grant anon, authenticated, service_role, authenticator to supabase_storage_admin;
grant anon, authenticated, service_role to current_user;

create schema if not exists extensions;
create schema if not exists auth authorization supabase_auth_admin;
create schema if not exists storage authorization supabase_storage_admin;
create schema if not exists graphql_public;
alter schema auth owner to supabase_auth_admin;
alter schema storage owner to supabase_storage_admin;

select format('grant create, connect on database %I to supabase_auth_admin, supabase_storage_admin, authenticator', current_database()) \gexec
alter role supabase_auth_admin set search_path = auth;
alter role supabase_storage_admin set search_path = storage;

grant usage on schema public, extensions, graphql_public, auth, storage
  to anon, authenticated, service_role;
grant all on schema extensions to supabase_auth_admin, supabase_storage_admin;

alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
alter default privileges in schema public grant all on sequences to anon, authenticated, service_role;
alter default privileges in schema public grant all on functions to anon, authenticated, service_role;
alter default privileges in schema extensions grant all on tables to anon, authenticated, service_role;
alter default privileges in schema extensions grant all on functions to anon, authenticated, service_role;

create extension if not exists pgcrypto with schema extensions;
create extension if not exists unaccent with schema extensions;
create extension if not exists postgis with schema extensions;
create extension if not exists pg_net with schema extensions;
create extension if not exists pg_cron;
grant usage on schema cron to service_role;

create schema if not exists vault;
revoke all on schema vault from public;

create table if not exists vault.key (
  id boolean primary key default true check (id),
  value text not null
);
insert into vault.key (value)
values (encode(extensions.gen_random_bytes(32), 'hex'))
on conflict (id) do nothing;
revoke all on vault.key from public;

create table if not exists vault.secrets (
  id uuid primary key default extensions.gen_random_uuid(),
  name text unique,
  description text not null default '',
  secret bytea not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
revoke all on vault.secrets from public;

create or replace function vault.create_secret(
  new_secret text,
  new_name text default null,
  new_description text default '',
  new_key_id uuid default null
) returns uuid
language sql security definer
set search_path = ''
as $$
  insert into vault.secrets (name, description, secret)
  values (new_name, coalesce(new_description, ''),
          extensions.pgp_sym_encrypt(new_secret, (select k.value from vault.key k)))
  returning id
$$;

create or replace function vault.update_secret(
  secret_id uuid,
  new_secret text default null,
  new_name text default null,
  new_description text default null,
  new_key_id uuid default null
) returns void
language sql security definer
set search_path = ''
as $$
  update vault.secrets s set
    secret = case when new_secret is null then s.secret
                  else extensions.pgp_sym_encrypt(new_secret, (select k.value from vault.key k)) end,
    name = coalesce(new_name, s.name),
    description = coalesce(new_description, s.description),
    updated_at = now()
  where s.id = secret_id
$$;

create or replace view vault.decrypted_secrets as
select s.id, s.name, s.description,
       extensions.pgp_sym_decrypt(s.secret, (select k.value from vault.key k)) as decrypted_secret,
       s.created_at, s.updated_at
from vault.secrets s;
revoke all on vault.decrypted_secrets from public;
revoke execute on function vault.create_secret(text, text, text, uuid) from public;
revoke execute on function vault.update_secret(uuid, text, text, text, uuid) from public;

select format('alter database %I set search_path = "$user", public, extensions', current_database()) \gexec

create or replace function extensions.pgrst_ddl_watch() returns event_trigger
language plpgsql
as $$
begin
  if exists (select from pg_event_trigger_ddl_commands() c where c.schema_name is distinct from 'pg_temp') then
    notify pgrst, 'reload schema';
  end if;
end
$$;

create or replace function extensions.pgrst_drop_watch() returns event_trigger
language plpgsql
as $$
begin
  if exists (select from pg_event_trigger_dropped_objects() o where not o.is_temporary) then
    notify pgrst, 'reload schema';
  end if;
end
$$;

drop event trigger if exists pgrst_ddl_watch;
create event trigger pgrst_ddl_watch on ddl_command_end execute function extensions.pgrst_ddl_watch();
drop event trigger if exists pgrst_drop_watch;
create event trigger pgrst_drop_watch on sql_drop execute function extensions.pgrst_drop_watch();
