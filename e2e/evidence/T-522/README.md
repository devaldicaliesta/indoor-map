# T-522 · PostgreSQL milik klien — bukti

Uji manual (M) di Windows 11 + Docker Desktop, 2026-11-29. Rilis uji `2.0.0-t522` dibangun dengan
`deploy/build-release.sh 2.0.0-t522 --public-key … --save` (commit `8290fee`) memakai **kunci
vendor uji** dari `license-cli keygen` di luar repo. Dua container di satu jaringan Docker:

- **Server aplikasi klien** `172.19.0.20`: Docker-in-Docker (`deploy/test/server-klien`,
  Docker Engine 29.10, Compose v5.8). Paket diekstrak ke `/opt/panduarah`; domain
  `admin|peta|api.panduarah.test` ke 127.0.0.1, HTTPS mode `internal`.
- **Server database klien** `172.19.0.10`: PostgreSQL 17.12 dari PGDG
  (`deploy/test/external-postgres`) dengan PostGIS 3.7, pg_cron 1.6, pg_net 0.19.5 (dibangun dari
  sumber). Dikelola "DBA" dengan akun `dba_utama`; PanduArah hanya mendapat database
  `panduarah` dan akun `panduarah_install`. Semua koneksi `scram-sha-256`, tanpa `trust`;
  `pg_hba.conf` hanya `hostssl` dari `172.19.0.20` untuk akun instalasi dan tiga peran layanan.
  SSL aktif dengan sertifikat dari CA uji.

| Bukti | Isi | Test case |
| --- | --- | --- |
| [ins02-install.log](ins02-install.log) | `install.sh --database external` (otomasi lewat variabel lingkungan, SSL `verify-ca` dengan `certs/db-ca.crt`): pemeriksaan database, peran dan skema dibuat, layanan tanpa container `db`, 77 migrasi, health check lulus, 1 menit 44 detik | TC-INS-02 |
| [ins02-sisi-dba.txt](ins02-sisi-dba.txt) | Dari sisi DBA: `authenticator` dan `supabase_storage_admin` tersambung dari server aplikasi lewat TLS 1.3; ekstensi terpasang; job pg_cron `webhook-retry` berjalan lewat background worker walau `pg_hba` tanpa `trust`; 77 migrasi | TC-INS-02 |
| [ins02-verify-full-ip.log](ins02-verify-full-ip.log) | `verify-full` dengan host berupa IP ditolak sebelum menyentuh database, dengan saran nama host atau `verify-ca` | TC-INS-02 |
| [01](01-aktivasi-database-eksternal.png) | Halaman aktivasi dengan ID instalasi dari database klien | TC-INS-02 |
| [02](02-super-admin-masuk.png) | Lisensi kunci vendor uji dipasang (unggah berkas), Super Admin pertama dibuat dan masuk | TC-INS-02 |
| [03](03-visitor.png) | Visitor (390 × 844) tampil: halaman awal karena belum ada venue terbit | TC-INS-02 |
| [ins02-backup.log](ins02-backup.log) | `backup.sh`: hanya Storage dan `.env`, berkas `database` mencatat database yang dibackup DBA; hasil tercatat di `app.backup_runs` | TC-INS-04 |
| [ins03-ekstensi.log](ins03-ekstensi.log) | PostgreSQL 14 dan PostgreSQL 17 tanpa PostGIS/pg_cron/pg_net: installer berhenti dengan daftar masalah satu per baris dan rujukan ke daftar periksa DBA; 0 peran dibuat | TC-INS-03 |
| [ins03-dba-bertahap.log](ins03-dba-bertahap.log) | Server yang ekstensinya sudah terpasang, disiapkan DBA bertahap: belum `shared_preload_libraries` → belum `cron.database_name`/`cron.use_background_workers` → database mati (pesan koneksi). Dijalankan dengan build `4104afd` + `lib.sh` versi `7cc25cc` (progres compose disenyapkan) | TC-INS-03 |
| [ins04-konfirmasi-dba.log](ins04-konfirmasi-dba.log) | `upgrade.sh` tanpa terminal dan tanpa `--dba-backup-ok` berhenti; di terminal dengan jawaban selain `SUDAH` dibatalkan. Keduanya sebelum backup dan sebelum layanan disentuh | TC-INS-04 |
| [ins04-upgrade.log](ins04-upgrade.log) | DBA `pg_dump`, lalu `upgrade.sh` 2.0.0 → 2.0.1 dengan jawaban `SUDAH`: 1 migrasi baru di database klien, health check lulus, 38 detik | TC-INS-04 |
| [ins04-upgrade-gagal.log](ins04-upgrade-gagal.log) | Arsip 2.0.2 rekaan dengan migrasi `select 1 / 0`, `--dba-backup-ok`: migrasi gagal → aplikasi otomatis kembali ke 2.0.1 dan Storage dipulihkan; pesan meminta DBA memulihkan database bila perlu | TC-INS-04 |
| [ins04-rollback.log](ins04-rollback.log) | Penanda setelah upgrade gagal; upgrade ke 2.0.3 rekaan lalu `rollback.sh` di terminal (`KEMBALI`): pengingat DBA, Storage dipulihkan, image 2.0.1 berjalan; penanda utuh | TC-INS-04 |
| [04](04-admin-setelah-rollback.png) | Admin setelah upgrade, upgrade gagal, dan rollback: venue penanda masih ada | TC-INS-04 |
| [05](05-kesehatan-sistem.png) | Kesehatan sistem di mode database eksternal: layanan tanpa `db`, versi 2.0.1-t522, riwayat backup Storage berhasil | TC-INS-04 |
| [regresi-mode-bawaan.log](regresi-mode-bawaan.log) | Mode bawaan tidak berubah: instalasi baru dengan container `db` (77 migrasi); `backup.sh` dengan `pg_basebackup`, `restore.sh`, `upgrade.sh` ke 2.0.1; klien lama dengan rilis `develop` sebelum T-522 (`compose.yml` tanpa profil) di-upgrade ke 2.0.0-t522 lalu backup dan `rollback.sh` kembali ke rilis lama: `db` tetap berjalan di setiap langkah | TC-HRD-01, TC-HRD-03 |

Data penanda diperiksa di setiap tahap: venue "RS Penanda T-522", lisensi "RS Uji T-522", satu
Super Admin, berkas Storage `public-assets/uji/penanda-t522.png` (sha256 `65395e71ca211e11…`), dan
jumlah migrasi. Arsip 2.0.1–2.0.3 adalah salinan paket 2.0.0 dengan versi dan tag image diganti
(cara yang sama dengan T-511); 2.0.1 dan 2.0.2 membawa migrasi tambahan.

Temuan selama uji, sudah diperbaiki di branch ini:

- Cache skema PostgREST kosong setelah migrasi (Admin menampilkan galat lisensi 404). Image
  Supabase membawa event trigger `pgrst_ddl_watch`/`pgrst_drop_watch`; bootstrap kini memasangnya.
- Storage (node-postgres) memperlakukan `sslmode=require` seperti `verify-full` sehingga menolak
  CA privat, dan tidak bisa memeriksa nama sertifikat untuk host berupa IP. URL Storage kini memakai
  `uselibpqcompat=true`; `verify-full` hanya diterima dengan nama host.
- Job pg_cron masuk lewat libpq ke localhost dan gagal di server yang `pg_hba`-nya tanpa `trust`;
  installer kini mewajibkan `cron.use_background_workers = on`.

| ID | Hasil |
| --- | --- |
| TC-INS-02 | Lulus |
| TC-INS-03 | Lulus |
| TC-INS-04 | Lulus. Rollback mengembalikan aplikasi dan Storage; database tetap di skema terbaru (pulih lewat backup DBA), dan health check menerima skema yang lebih baru |

Belum diuji: server Ubuntu sungguhan dengan cron (`/etc/cron.d` tidak ada di container uji, jadi
jadwal backup dan laporan dijalankan manual), `verify-full` dengan nama host DNS, PostgreSQL 15
dan 16, dan pemulihan `pg_dump` oleh DBA.
