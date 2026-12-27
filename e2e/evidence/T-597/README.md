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

## Uji di instalasi sungguhan (VM Ubuntu), 2026-12-27

Run: <https://github.com/devaldicaliesta/indoor-map/actions/runs/52090995799>, commit `3150de1f`, versi `2026.12.0-vm.10`. Skrip `deploy/test/uji-vm/pemantauan.sh`,
dua job. VM: Ubuntu 24.04.5, Docker 29.10.2, Compose 5.8.1, 4 vCPU, 8 GB, KVM di runner GitHub. Paket dipasang dengan `install.sh`; laporan hanya dibuat cron yang
dipasang installer, tidak ada yang dijalankan tangan. SMTP diatur Super Admin di Pengaturan → Sistem ke Mailpit
`v1.35.1` di host (login, port 1025, tanpa TLS).

Backup juga dijalankan cron. Jam di `/etc/cron.d/indoor-map-backup` dimajukan agar tidak menunggu 02.30; perintahnya
tetap.

### Laporan dan peringatan

| Pemeriksaan | Hasil |
| --- | --- |
| Laporan otomatis tiap 5 menit | Lulus. Lima laporan berturut-turut di menit kelipatan 5, cocok dengan jurnal cron VM: [laporan-cron.txt](vm/laporan-cron.txt) |
| Layanan, disk, sertifikat, load, dan RAM sama dengan nilai di VM | Lulus di 4 laporan; VM dicuplik terpisah di sekitar menit laporan: [laporan-dibanding-vm.md](vm/laporan-dibanding-vm.md) |
| Layanan `storage` dihentikan | Lulus di halaman: "Layanan bermasalah: storage." Tidak ada email untuk ini, sesuai rancangan sekarang |
| Backup gagal karena `storage` berhenti | Lulus. Kegagalan pertama belum memberi peringatan, yang kedua langsung: [riwayat-backup.txt](vm/riwayat-backup.txt) |
| Disk 88%, RAM tersedia 7%, sertifikat sisa 9 hari (dibuat sungguhan di VM) | Lulus. Ketiganya muncul di laporan cron berikutnya |
| Email lewat SMTP | Lulus. Tepat 4 email ke Super Admin, satu per kejadian; laporan berikutnya tidak mengirim ulang: [email.txt](vm/email.txt) |
| Pulih | Lulus. Setelah `storage` menyala, backup berhasil, disk dan RAM dilepas, dan sertifikat diganti, semua peringatan tertutup tanpa email baru |

| Gambar | Isi |
| --- | --- |
| [09](vm/09-normal.png) | "Semua pemeriksaan normal." sebelum kejadian |
| [15](vm/15-peringatan.png) | Lima peringatan: backup, sertifikat, disk, beban, dan layanan `storage` |
| [16](vm/16-email-backup-gagal.png) | Email backup gagal di Mailpit; tiga email peringatan lain di daftar |
| [19](vm/19-pulih.png) | Kembali normal |
| [13](vm/13-basi.png) | Cron dimatikan 17 menit: "Laporan server terakhir … Periksa jadwal cron health-report.sh di server." |

Rincian: [insiden-hasil.md](vm/insiden-hasil.md), [agen-berhenti-hasil.md](vm/agen-berhenti-hasil.md).

### Bug yang diperbaiki

HTTPS mode `internal` selalu memicu peringatan "Sertifikat HTTPS … hampir berakhir", karena sertifikat situs dari CA
Caddy hanya berumur 12 jam: [sebelum](vm/ca-internal-sebelum-perbaikan.png) ([run awal](https://github.com/devaldicaliesta/indoor-map/actions/runs/52072040221), commit
`ef807e3a`), [sesudah](vm/ca-internal-setelah-perbaikan.png). `deploy/health-report.sh` kini melaporkan sertifikat root
CA internal selama sertifikat situs masih berlaku.

### Temuan yang belum diperbaiki

1. **Email peringatan tidak pernah dikirim ulang.** SMTP dimatikan saat backup gagal kedua kali: email gagal, tetap
   "belum terkirim" di `account_notices`, dan dua laporan setelah SMTP menyala lagi masih 0 email
   ([temuan.txt](vm/temuan.txt)). Fungsi `account-notice` mengembalikannya ke antrean, tetapi tidak ada yang
   mengambil antrean itu.
2. **Agen berhenti total tidak mengirim email.** Setelah 17 menit tanpa laporan, halaman menandai laporan basi, tetapi
   0 email dikirim ([temuan.txt](vm/temuan.txt)).

### Usulan (belum dibuat)

Satu migrasi baru dengan tugas pg_cron tiap 5 menit, `app.health_watch()`. Database tetap hidup saat cron server mati,
jadi pemeriksaan ini tidak bergantung pada agen.

- Laporan terakhir lebih dari 20 menit lalu → kejadian baru `agent_silent` dan satu email "laporan server berhenti".
  Tertutup sendiri saat laporan masuk lagi. Server yang belum pernah melapor tidak dihitung.
- Baris `account_notices` yang belum terkirim, berumur 5 menit sampai 24 jam, dikirim ulang lewat `account-notice`.
- Pilihan: layanan berhenti di dua laporan berturut-turut → email, seperti backup gagal.
- pgTAP: email hanya sekali per kejadian, pulih, batas 24 jam, dan server tanpa laporan.

Bila server, Docker, atau database mati seluruhnya, tidak ada yang bisa mengirim email dari dalam. Untuk itu perlu
pemantau di luar server, misalnya alat pemantau milik instansi yang memeriksa alamat Admin.

### Belum diuji

- SMTP dengan STARTTLS/TLS dan server email sungguhan: Mailpit di uji ini tanpa TLS.
- Load CPU di atas jumlah inti di VM: peringatan beban dipicu lewat RAM. Load tinggi hanya diuji sebelumnya dengan
  laporan tiruan (gambar 07).
- Sertifikat Let's Encrypt: butuh domain publik.
- Folder `backups/` di disk terpisah atau NAS: laporan disk hanya mencakup data Docker dan folder instalasi.
- Reboot host: runner GitHub tidak bisa di-reboot.
