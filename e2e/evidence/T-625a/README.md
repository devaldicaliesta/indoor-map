# T-625a · Tayang dan klik iklan tercatat — bukti

Dijalankan 2026-12-22 di sesi cloud dengan Supabase lokal (`supabase start`, `pnpm db:reset`) dan
server dev. Konfigurasi Playwright sementara menunjuk ke Chromium terpasang dan mematikan video
(ffmpeg Playwright tidak ada di kontainer); isi test tidak diubah.

E2E `tests/license/f2/T-625a-placement-reports.spec.ts`: 2 lulus (TC-ADS-12). pgTAP
`placement_analytics.test.sql`: 18 lulus.

| Gambar | Isi |
| --- | --- |
| `01-banner-dimuat-ulang.png` | Banner setelah halaman dimuat ulang; server tetap mencatat 1 tayang |
| `02-menolak-tanpa-kiriman.png` | Pengunjung yang menolak statistik membuka lokasi dari iklan; 0 kiriman, 0 tercatat |
