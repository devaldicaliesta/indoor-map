# Bukti T-536 · Publish terjadwal

TC-ADM-09 (draft terbit pada waktunya, audit mencatat penjadwal), TC-ADM-10 (draft dengan Error
validasi: batal, notifikasi, audit), TC-ADM-11 (jadwal dibatalkan atau penjadwal dinonaktifkan:
tidak terbit), dan TC-SEC-79 (membuat dan membatalkan jadwal hanya Admin dan Super Admin).

Dijalankan 2026-12-11 di Supabase lokal (`supabase start`, migrasi sampai 0087).

## Cara kerja yang diuji

Jadwal disimpan di `publish_schedules` (waktu `timestamptz`, diisi dari jam dinding zona waktu
venue di Admin). pg_cron memanggil `app.request_scheduled_publishes()` setiap menit; fungsi itu
hanya memanggil Edge Function `publish` (mode `scheduled`, header rahasia Vault
`publish_schedule_secret`) bila ada jadwal jatuh tempo. Edge Function menjalankan publish biasa
atas nama penjadwal (`scheduled_publish_begin` → validasi draft → unggah snapshot →
`scheduled_publish_finish`), sehingga izin, modul, akses venue, dan lisensi penjadwal diperiksa
ulang saat waktunya tiba.

Test tidak menunggu jam sungguhan: jadwal dibuat jatuh tempo lewat SQL, lalu fungsi pg_cron
dipanggil langsung (`22-F2-verifikasi-e2e.md` §2).

## E2E (`e2e/tests/admin/f2/T-536-scheduled-publish.spec.ts`, 3 lulus)

Venue uji yang sudah terbit v1; Admin Lokal menjadwalkan dari halaman Publish.

| Gambar | Isi |
| --- | --- |
| `01-jadwal-menunggu.png` | Jadwal menunggu: waktu terbit (WIB), penjadwal, catatan rilis, tombol Batalkan jadwal |
| `02-terbit-sesuai-jadwal.png` | Setelah jatuh tempo: versi published v2, riwayat jadwal "Terbit · v2" |
| `03-audit-penjadwal.png` | Log audit (Super Admin): Publish "Versi 2 · venue · sesuai jadwal" oleh Admin Lokal, dan "Publish dijadwalkan" |
| `04-jadwal-dibatalkan.png` | Jadwal dibatalkan dari Admin; setelah fungsi pg_cron dipanggil tetap "Dibatalkan", versi tetap v1 |
| `05-jadwal-gagal.png` | Draft dengan unit tanpa titik masuk: jadwal "Gagal" dengan alasan, versi tetap v1 |

Diperiksa juga di test: jadwal kedua untuk venue yang sama ditolak server ("sudah punya jadwal
publish"); penerbit versi v2 adalah Admin Lokal; email "Publish terjadwal … gagal" sampai ke Admin
Lokal (Mailpit) dengan alasan Error validasi.

Regresi halaman Publish lulus: T-009a (peta aksi per role), T-310 (riwayat dan rollback), T-312
(Viewer tanpa kontrol ubah), T-503 (tabel audit dan riwayat), T-596 (Bantuan), T-599b (tur per
halaman).

## Integrasi (`packages/data/test/integration/publish-schedules.test.ts`, 2 lulus)

- Editor ditolak membuat dan membatalkan (`forbidden`); jadwal kedua `conflict`; Editor melihat
  jadwal beserta nama penjadwal.
- Edge Function mode `scheduled` tanpa rahasia atau dengan rahasia salah: 401.
- Draft bermasalah: hasil `Publish dibatalkan: … Error validasi`, jadwal `failed`, tidak ada versi
  aktif, satu pemberitahuan `scheduled_failed` untuk penjadwal.
- Draft valid: v1 terbit, penerbit = penjadwal, Visitor membaca `latest.json` v1.
- Jadwal dibatalkan lalu dibuat jatuh tempo: tidak dijalankan, versi tetap.

## Database (pgTAP `supabase/tests/publish_schedules.test.sql`, 36 lulus)

- TC-SEC-79: Editor dan Viewer ditolak (42501); tabel tidak bisa ditulis langsung; Admin lain
  di venue yang sama boleh membatalkan; Editor hanya membaca.
- Waktu lampau atau lebih dari setahun ditolak (22023); satu jadwal menunggu per venue (IM409).
- Pembuatan, pembatalan, dan kegagalan tercatat di audit (modul Publish).
- TC-ADM-11: jadwal dibatalkan tidak jatuh tempo dan tidak memesan versi; penjadwal yang
  dinonaktifkan sebelum waktunya membuat jadwal gagal tanpa versi baru.
- TC-ADM-09: jadwal yang belum waktunya tidak dijalankan; versi dipesan dan diterbitkan atas nama
  penjadwal; audit `publish` berisi `schedule_id` dan user penjadwal.
- TC-ADM-10: pesanan versi dibatalkan, audit `publish_schedule_failed` atas nama penjadwal,
  pemberitahuan ke penjadwal dan Admin venue.
- Fungsi penjalan hanya untuk service role; rahasia salah ditolak.
