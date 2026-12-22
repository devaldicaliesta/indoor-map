# F2.2 · Aman dan terkelola — ringkasan rilis

## Alur gabungan

`tests/license/f2/F2.2-alur-gabungan.spec.ts`, dijalankan 2026-12-22 di Supabase lokal: lulus 3 kali
berturut-turut tanpa retry.

| Gambar | Isi |
| --- | --- |
| `01-email-pengingat-h7.png` | Email "Lisensi PanduArah berakhir dalam 7 hari" ke Super Admin, satu kali per tahap |
| `02-minta-kode-totp.png` | Admin yang wajib 2FA diminta kode setelah password |
| `03-admin-masuk-banner-lisensi.png` | Setelah kode TOTP benar, Admin masuk dan melihat banner lisensi H-7 |
| `04-backup-gagal.png` | Super Admin melihat peringatan "Backup gagal 2 kali berturut-turut" |
| `05-log-audit.png` | Login, pemasangan 2FA, dan kode cadangan Admin itu di log audit |

Laporan server dan hasil backup dikirim lewat fungsi SQL yang dipakai `deploy/health-report.sh` dan
`deploy/backup.sh`.

## Task

| Task | Status | Bukti |
| --- | --- | --- |
| T-513 | menunggu | Butuh HP Android sungguhan |
| T-535 | selesai | [T-535](../T-535/README.md) |
| T-592 | selesai | [T-592](../T-592/README.md) |
| T-595 | selesai | [T-595a](../T-595a/README.md), [T-595b](../T-595b/README.md), [T-595c](../T-595c/README.md), [T-595d](../T-595d/README.md), [T-595e](../T-595e/README.md) |
| T-597 | selesai | [T-597](../T-597/README.md) |
| T-598 | selesai | [T-598](../T-598/README.md) |
| T-603a | selesai | [T-603](../T-603/README.md) |
| T-603b | menunggu | Butuh penguji keamanan independen |
| T-604 | selesai | [T-604](../T-604/README.md) |
| T-606 | selesai | [T-606](../T-606/README.md) |
| T-607 | review | [T-607](../T-607/README.md) |

## Temuan dan gerbang yang masih terbuka

- Deskripsi alur di `docs/22-F2-verifikasi-e2e.md` semula menyebut Admin menerima email pengingat dan
  semua peristiwa masuk log audit. Kenyataannya email pengingat hanya untuk Super Admin (Admin
  melihat banner), dan pengingat lisensi serta backup gagal tidak masuk log audit. Backup gagal
  tercatat di Riwayat backup halaman Kesehatan sistem. Deskripsinya disesuaikan.
- T-513 dan T-603b belum dikerjakan; T-607 menunggu uji beban SSO/2FA (TC-LOAD-13).
