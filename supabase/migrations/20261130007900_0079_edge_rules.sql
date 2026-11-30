-- T-551a: aturan jalur (FR-NAV-13) — edge satu arah dan edge berjam buka.
--
-- • `one_way`: edge hanya dilalui dari `from_node_id` ke `to_node_id`. Membalik arah = menukar
--   kedua node (indeks unik pasangan tidak bergantung urutan, jadi tetap sah).
-- • `open_time`/`close_time`: jendela harian pada jam dinding zona waktu venue
--   (`venues.timezone`); `close_time` lebih awal dari `open_time` berarti melewati tengah malam.
--   Keduanya kosong = selalu terbuka. Jam yang sama ditolak karena maknanya tidak jelas.
--
-- Kolom baru punya nilai bawaan yang mempertahankan perilaku lama (dua arah, selalu terbuka), dan
-- kebijakan RLS `nav_edges` yang ada berlaku tanpa perubahan.

alter table public.nav_edges
  add column one_way boolean not null default false,
  add column open_time time(0),
  add column close_time time(0),
  add constraint nav_edges_hours_pair
    check ((open_time is null) = (close_time is null)),
  add constraint nav_edges_hours_distinct
    check (open_time is null or open_time <> close_time);

comment on column public.nav_edges.one_way is
  'Edge hanya bisa dilalui dari from_node_id ke to_node_id (FR-NAV-13).';
comment on column public.nav_edges.open_time is
  'Jam buka harian di zona waktu venue; bersama close_time. Kosong = selalu terbuka.';
comment on column public.nav_edges.close_time is
  'Jam tutup harian di zona waktu venue; lebih awal dari open_time = melewati tengah malam.';
