# T-624b · Iklan di slide idle Info Point — bukti

Dijalankan 2026-12-22 di sesi cloud dengan Supabase lokal (`supabase start`, `pnpm db:reset`) dan
server dev. Konfigurasi Playwright sementara menunjuk ke Chromium terpasang dan mematikan video
(ffmpeg Playwright tidak ada di kontainer); isi test tidak diubah.

E2E `tests/visitor/f2/T-624b-info-point-placements.spec.ts`: 1 lulus (TC-ADS-10).

| Gambar | Isi |
| --- | --- |
| `01-slide-iklan-qr-rute.png` | Slide iklan berlabel dengan QR rute ke lokasi tujuan, tanpa tautan luar |
| `02-slide-sponsor-tanpa-lokasi.png` | Slide sponsor tanpa gambar dan tanpa lokasi: tanpa QR |
| `03-sentuh-rute-tanpa-iklan.png` | Sentuhan membuka rute ke Radiologi tanpa iklan. Gedung belum terlihat di area peta gambar ini; tampilan peta tidak diperiksa di test ini |
