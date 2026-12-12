# Bukti T-597 · Kesehatan sistem

Gambar dibuat ulang 2026-12-12 dengan Supabase lokal (`pnpm db:reset`), Admin di desktop
1440 × 900, email di Mailpit. Laporan agen dan hasil backup ditulis lewat `app.health_report` dan
`app.health_backup_result`, sama seperti `deploy/health-report.sh` dan `deploy/backup.sh`.
Spec: `e2e/tests/license/f2/T-597-system-health.spec.ts`, 3 lulus.

| Berkas | Test case | Isi |
| --- | --- | --- |
| `01-normal.png` | TC-OPS-17 | "Semua pemeriksaan normal.": layanan berjalan, versi 1.4.0, disk 62%, sertifikat sisa 59 hari, backup berhasil. Beban CPU dan RAM "Belum dilaporkan agen" karena laporan ini meniru agen versi lama |
| `02-peringatan.png` | TC-OPS-17 | Backup gagal 2 kali berturut-turut, disk 90%, sertifikat sisa 9 hari: tiga peringatan merah, titik merah di baris terkait, Riwayat backup berisi dua Gagal |
| `03-email-backup-gagal.png` | TC-OPS-17 | Email "Peringatan PanduArah: backup gagal 2 kali berturut-turut" ke Super Admin, berisi pesan terakhir, tanggal backup berhasil terakhir, dan langkah perbaikan. Satu email per jenis peringatan (3) |
| `04-pulih.png` | TC-OPS-17 | Laporan berikutnya selama kejadian tidak mengirim email lagi; setelah backup berhasil dan disk 70%, halaman kembali normal |
| `05-admin-ditolak.png` | TC-SEC-76 | Admin tidak melihat menu Kesehatan sistem; membuka `/system-health` langsung menampilkan "Tidak punya akses". Admin, Editor, Operator, Viewer, dan tamu juga ditolak server (`forbidden`) |
| `06-beban-normal.png` | TC-LOAD-17 | Agen melaporkan beban: CPU 30% dari 4 inti (load 1/5/15 menit 1,20), RAM 55% tersedia (8,2 GB dari 15 GB), semua normal |
| `07-beban-tinggi.png` | TC-LOAD-17 | Load 15 menit 5,50 untuk 4 inti (138%) dan RAM tersedia 8%: peringatan "Beban server tinggi" dan titik merah di baris Beban CPU dan Memori |
| `08-email-beban-tinggi.png` | TC-LOAD-17 | Email "Peringatan PanduArah: beban server tinggi" dengan angka load, jumlah inti, RAM tersedia, dan langkah yang disarankan. Beban naik-turun di sekitar ambang tidak mengirim email kedua; peringatan pulih setelah load turun ke 80% jumlah inti |
