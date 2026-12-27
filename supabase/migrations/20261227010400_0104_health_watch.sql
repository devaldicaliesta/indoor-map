alter table app.health_alerts drop constraint health_alerts_kind_check;
alter table app.health_alerts add constraint health_alerts_kind_check
  check (kind in ('backup_failed', 'disk_high', 'cert_expiring', 'load_high', 'agent_silent'));

alter table public.account_notices drop constraint account_notices_kind_check;
alter table public.account_notices add constraint account_notices_kind_check
  check (kind in ('account_locked', 'mfa_locked', 'backup_failed', 'disk_high', 'cert_expiring',
                  'load_high', 'agent_silent', 'license_reminder', 'publish', 'closure_created'));

alter table public.account_notices
  add column retry_at timestamptz not null default now() + interval '5 minutes';
create index account_notices_unsent_idx on public.account_notices (retry_at) where sent_at is null;

create function app.database_started_at() returns timestamptz
language sql stable
set search_path = ''
as $$
  select pg_catalog.pg_postmaster_start_time()
$$;

create function app.health_incidents() returns table (kind text, details jsonb)
language sql stable security definer
set search_path = ''
as $$
  select c.kind, c.details from app.health_conditions() c
  union all
  select 'agent_silent', jsonb_build_object('last_report_at', h.reported_at)
  from app.server_health h
  where greatest(h.reported_at, app.database_started_at()) < now() - interval '20 minutes'
$$;

create or replace function app.health_evaluate() returns void
language plpgsql security definer
set search_path = ''
as $$
declare
  c record;
begin
  delete from app.health_alerts a
  where not exists (select 1 from app.health_incidents() h where h.kind = a.kind);
  for c in select * from app.health_incidents() loop
    insert into app.health_alerts (kind, details) values (c.kind, c.details)
    on conflict do nothing;
    if found then
      perform app.notify_super_admins(c.kind, c.details);
    else
      update app.health_alerts a set details = c.details where a.kind = c.kind;
    end if;
  end loop;
end
$$;

create function app.resend_notices() returns integer
language plpgsql security definer
set search_path = ''
as $$
declare
  v_url text;
  v_id uuid;
  v_count integer := 0;
begin
  select value into v_url from app.server_settings where key = 'functions_url';
  if v_url is null then
    return 0;
  end if;
  for v_id in
    update public.account_notices n
    set retry_at = now() + least(interval '1 hour', now() - n.created_at)
    where n.id in (
      select q.id
      from public.account_notices q
      join public.profiles p on p.user_id = q.user_id and p.is_active
      where q.sent_at is null
        and q.retry_at <= now()
        and q.created_at > now() - case
          when q.kind in ('account_locked', 'mfa_locked') then interval '1 hour'
          else interval '24 hours'
        end
        and app.wants_notification(q.user_id, q.kind)
        and (
          q.kind not in ('backup_failed', 'disk_high', 'cert_expiring', 'load_high', 'agent_silent')
          or exists (
            select 1 from app.health_alerts a where a.kind = q.kind and a.since <= q.created_at)
        )
      order by q.retry_at
      limit 50
      for update of q skip locked)
    returning n.id
  loop
    perform net.http_post(
      url := rtrim(v_url, '/') || '/account-notice',
      body := jsonb_build_object('id', v_id),
      headers := '{"Content-Type": "application/json"}'::jsonb
    );
    v_count := v_count + 1;
  end loop;
  return v_count;
end
$$;

create function app.health_watch() returns void
language plpgsql security definer
set search_path = ''
as $$
begin
  perform app.health_evaluate();
  perform app.resend_notices();
end
$$;

revoke execute on function app.database_started_at(), app.health_incidents(),
  app.resend_notices(), app.health_watch()
  from public, anon, authenticated;

select cron.schedule('health-watch', '2-59/5 * * * *', 'select app.health_watch()');
