# Modul 4 · Teknisi

**Peserta:** teknisi/TI klien yang merawat server PanduArah. **Durasi:** 90 menit.
**Video:** `modul-4-teknisi.webm`. **Lembar ringkas:** [teknisi](lembar-ringkas/teknisi.md).
**Rujukan utama:** Manual Teknisi Instalasi (PDF di paket rilis, isinya `README.md` paket).

## Tujuan

Setelah modul ini peserta bisa:

1. memasang PanduArah dari arsip rilis, termasuk tanpa internet;
2. memeriksa layanan dan laporan Kesehatan sistem;
3. menjalankan dan memulihkan backup;
4. memperbarui ke versi baru dan membatalkan pembaruan (rollback).

## Persiapan

- VM Ubuntu uji (bukan server produksi) dengan Docker, 4 GB RAM, 20 GB disk kosong; pada server
  Windows, VM sesuai Bagian 3 Manual Teknisi.
- Dua arsip rilis berurutan dari vendor (mis. `2026.1.0` dan `2026.1.1`) beserta `.sha256`.
- Tiga nama domain uji yang mengarah ke VM (Admin, Visitor, API), atau mode HTTPS `internal`.

## Materi

| Menit | Bagian | Isi | Manual Teknisi |
| --- | --- | --- | --- |
| 0–10 | Arsitektur | Layanan di Compose (db, auth, rest, storage, functions, cad, web/Caddy), tiga domain, data di volume Docker, `.env` berisi rahasia | Bagian 2 |
| 10–35 | Instalasi | Periksa `sha256sum -c`, ekstrak ke `/opt/panduarah`, `sudo ./install.sh` (domain, HTTPS auto/files/internal, database bawaan atau milik klien), aktivasi lisensi dan Super Admin pertama | Instalasi |
| 35–45 | Pemeriksaan harian | `docker compose --env-file .env ps`, log layanan, Admin → **Kesehatan sistem**, `health-report.sh` tiap 15 menit | Kesehatan sistem, Perintah harian |
| 45–65 | Backup dan pemulihan | Backup harian 02.30 (retensi 14 hari) dan `backup.sh` manual; salin `backups/` ke luar server; `restore.sh <folder> ` (data saat ini diganti) | Backup, Pemulihan |
| 65–85 | Pembaruan | Baca catatan rilis (`CHANGELOG.md`); `upgrade.sh <arsip>` (backup otomatis, rollback otomatis bila gagal); `rollback.sh` untuk membatalkan; kebijakan dukungan versi | Pembaruan, Rollback |
| 85–90 | Penutup | Daftar periksa kelulusan; kontak dukungan vendor | — |

## Latihan

1. Pasang arsip versi pertama di VM uji; aktifkan lisensi uji dari vendor; masuk sebagai Super
   Admin.
2. Buat satu venue penanda, lalu jalankan `sudo ./backup.sh`.
3. Hapus venue penanda di Admin, lalu `sudo ./restore.sh latest`; venue kembali.
4. Perbarui ke versi kedua dengan `sudo ./upgrade.sh <arsip>`; periksa versi di Kesehatan sistem.
5. Batalkan dengan `sudo ./rollback.sh`; versi pertama berjalan lagi dan venue penanda masih ada.

## Kuis (lisan)

1. Di mana rahasia dan kunci instalasi disimpan, dan apa yang harus ikut dicadangkan? *(`.env`,
   ikut di setiap backup; salin folder `backups/` ke luar server.)*
2. Pembaruan gagal di tengah migrasi. Apa yang terjadi? *(upgrade.sh mengembalikan versi lama dan
   memulihkan backup sebelum pembaruan secara otomatis.)*
3. Kesehatan sistem menampilkan "Laporan server terakhir" lebih dari 30 menit lalu. Apa yang
   diperiksa? *(Cron `health-report.sh` di server.)*
4. Server tidak punya internet. Bagaimana memasang? *(Arsip dengan `images.tar`; install.sh memuat
   image dari arsip.)*
5. Kapan `restore.sh` dipakai, dan apa risikonya? *(Memulihkan data dari backup; semua data saat
   ini diganti isi backup.)*
