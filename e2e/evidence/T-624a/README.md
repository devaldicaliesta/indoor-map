# T-624a · Iklan dan sponsor di Visitor — bukti

Dijalankan 2026-12-22 di sesi cloud dengan Supabase lokal (`supabase start`, `pnpm db:reset`) dan
server dev. Konfigurasi Playwright sementara menunjuk ke Chromium terpasang dan mematikan video
(ffmpeg Playwright tidak ada di kontainer); isi test tidak diubah.

E2E `tests/visitor/f2/T-624a-visitor-placements.spec.ts`: 2 lulus (TC-ADS-08, 09, 13).

| Gambar | Isi |
| --- | --- |
| `01-banner-dan-penanda.png` | Banner berlabel Iklan di panel kiri, penanda Sponsor di peta; `<script>` tampil sebagai teks |
| `02-sponsor-pencarian.png` | Sponsor berlabel di atas hasil; jumlah hasil organik tetap 1 |
| `03-lencana-profil.png` | Lencana Sponsor di profil Radiologi |
| `04-rute-tanpa-iklan.png` | Saat rute tampil tidak ada banner atau sponsor di panel |
| `05-banner-hp.png` | HP: banner di bottom sheet, bukan di atas peta |
| `06-iklan-berakhir-hilang.png` | Iklan berakhir: banner hilang tanpa publish dan tanpa muat ulang |
