-- =====================================================================
-- 0090_venue_entrances.sql — pintu masuk dan titik drop-off venue (T-546)
-- `display_settings.entrances`: daftar [{kind, name, coordinates: [lng, lat]}] yang ikut
-- diterbitkan ke Visitor lewat snapshot (info venue, tautan arah Google Maps). Disimpan bersama
-- pengaturan tampilan karena hak ubahnya sama (Admin/Super Admin, RLS `display_settings`).
-- Isinya divalidasi domain (`parseEntrances`); database hanya menjaga bentuk dan ukuran.
-- =====================================================================

alter table public.display_settings
  add column entrances jsonb not null default '[]',
  add constraint display_settings_entrances_check
    check (
      jsonb_typeof(entrances) = 'array'
      and jsonb_array_length(entrances) <= 20
      and octet_length(entrances::text) <= 8192
    );
