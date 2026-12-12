-- =====================================================================
-- 0091_floor_stack.sql — lantai bertumpuk di mode 3D (T-545)
-- `display_settings.stack`: {enabled, gapM, opacity}. Kosong = mati (tampilan lama). Isinya
-- divalidasi domain (`parseFloorStack`); database hanya menjaga bentuk dan ukuran.
-- =====================================================================

alter table public.display_settings
  add column stack jsonb not null default '{}',
  add constraint display_settings_stack_check
    check (jsonb_typeof(stack) = 'object' and octet_length(stack::text) <= 256);
