# T-625b · Laporan tayang dan klik di Admin — bukti

Dijalankan 2026-12-22 di sesi cloud dengan Supabase lokal (`supabase start`, `pnpm db:reset`) dan
server dev. Konfigurasi Playwright sementara menunjuk ke Chromium terpasang dan mematikan video
(ffmpeg Playwright tidak ada di kontainer); isi test tidak diubah.

| Uji | Hasil |
| --- | --- |
| E2E `tests/license/f2/T-625b-placement-report.spec.ts` (TC-ADS-12) | Lulus 3 kali berturut-turut |
| Integrasi `packages/data` (Edge Function → `placementFacts`; Editor kosong) | 155 lulus, 1 baru |
| E2E regresi T-591, T-596, T-599b, T-601b, T-622, T-623b, T-624a, T-624b, T-625a | 23 lulus |

Data uji: 12 tayang dan 4 klik untuk "Promo Ramai", "Promo Sepi" tanpa data, ambang bawaan 5.
Laporan menampilkan 12 dan "Di bawah ambang"; setelah klik kelima tampil 5. Editor tidak melihat
tab, juga lewat `?tab=report`.

| Gambar | Isi |
| --- | --- |
| `01-laporan.png` | Tab Laporan sebagai Viewer setelah klik kelima: 12 tayang, 5 klik; "Promo Sepi" di bawah ambang |
