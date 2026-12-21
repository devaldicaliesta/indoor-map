-- =====================================================================
-- 0098_analytics_placement_kinds.sql — jenis event tayang dan klik iklan (T-625a, F2 §2.17)
-- Migrasi tersendiri: nilai enum baru tidak boleh dipakai di transaksi yang menambahkannya,
-- dan kolom, constraint, serta metriknya ada di 0099.
-- =====================================================================

alter type public.analytics_kind add value if not exists 'placement_view';
alter type public.analytics_kind add value if not exists 'placement_click';
