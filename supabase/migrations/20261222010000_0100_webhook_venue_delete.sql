-- 0100_webhook_venue_delete.sql — venue bisa dihapus saat ada webhook lokasi atau penutupan
--
-- Menghapus venue ikut menghapus lokasi dan penutupannya, dan setiap penghapusan itu mencatat
-- peristiwa webhook. Dua hal membuatnya gagal:
-- 1. Pengiriman baru dibuat di akhir transaksi, ketika venue sudah tidak ada, sehingga foreign key
--    `webhook_deliveries.venue_id` menolak dan seluruh penghapusan batal.
-- 2. Setiap lokasi menambah isi satu baris outbox, sehingga waktunya kuadratik (2.000 lokasi: 6 s)
--    dan mendekati `statement_timeout` 8 s.

-- ---------------------------------------------------------------------
-- 1. Pengiriman tetap dibuat setelah venue dihapus
-- ---------------------------------------------------------------------
-- Satu-satunya perubahan dari 0075: `venue_id` diisi hanya bila venue masih ada, sama seperti
-- `on delete set null` untuk pengiriman lama. Penerima tetap mendapat `venueId` di isi pengiriman.
create or replace function app.webhook_flush() returns trigger
language plpgsql security definer
set search_path = ''
as $$
declare
  v app.webhook_outbox;
  v_data jsonb;
  v_count integer;
begin
  delete from app.webhook_outbox where id = new.id returning * into v;
  if not found then
    return null;
  end if;
  v_data := v.data;
  if v.kind = 'location' then
    select count(*), coalesce(jsonb_agg(item order by item ->> 'code' nulls last, item ->> 'id'), '[]')
    into v_count, v_data
    from (
      select jsonb_build_object(
        'id', x ->> 'id',
        'code', (array_agg(x ->> 'code' order by n desc))[1],
        'name', (array_agg(x ->> 'name' order by n desc))[1],
        'status', (array_agg(x ->> 'status' order by n desc))[1],
        'action', case
          when bool_or(x ->> 'action' = 'delete') then 'delete'
          when bool_or(x ->> 'action' = 'insert') then 'insert'
          else 'update' end
      ) as item
      from jsonb_array_elements(v.data -> 'locations') with ordinality as e(x, n)
      group by x ->> 'id'
    ) as merged;
    v_data := jsonb_build_object('source', coalesce(v.data ->> 'source', 'admin'),
      'count', v_count,
      'locations', (select coalesce(jsonb_agg(value), '[]') from (
        select value from jsonb_array_elements(v_data) with ordinality as e(value, n)
        where n <= 1000) as capped),
      'truncated', v_count > 1000);
  end if;

  insert into public.webhook_deliveries (id, webhook_id, event, venue_id, payload)
  select d.id, w.id, v.event, (select e.id from public.venues e where e.id = v.venue_id),
    jsonb_build_object('id', d.id, 'type', v.event, 'createdAt', now(), 'venueId', v.venue_id,
      'data', v_data)
  from public.webhooks w
  cross join lateral (select gen_random_uuid() as id where w.id is not null) as d
  where w.active and v.kind = any(w.events)
    and (w.venue_ids is null or v.venue_id = any(w.venue_ids));
  if found then
    perform app.webhook_kick();
  end if;
  return null;
end
$$;

-- ---------------------------------------------------------------------
-- 2. Lokasi yang dihapus dicatat sekali per perintah
-- ---------------------------------------------------------------------
create function app.webhook_on_locations_deleted() returns trigger
language plpgsql security definer
set search_path = ''
as $$
begin
  if current_setting('app.webhook_location_batch', true) = 'on' then
    return null;
  end if;
  perform app.webhook_emit(g.venue_id, 'location', 'location.changed',
    jsonb_build_object('locations', jsonb_agg(jsonb_build_object(
      'id', g.id, 'code', g.code, 'name', g.name, 'status', g.status, 'action', 'delete'))),
    'location')
  from gone g
  group by g.venue_id;
  return null;
end
$$;

create or replace function app.webhook_on_location() returns trigger
language plpgsql security definer
set search_path = ''
as $$
begin
  perform app.webhook_location_touched(new.id, lower(tg_op));
  return null;
end
$$;

drop trigger locations_webhook on public.locations;
create trigger locations_webhook after insert or update on public.locations
  for each row execute function app.webhook_on_location();
create trigger locations_webhook_deleted after delete on public.locations
  referencing old table as gone
  for each statement execute function app.webhook_on_locations_deleted();
