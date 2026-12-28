# Paket instalasi on-premise PanduArah

Satu server menjalankan seluruh platform PanduArah lewat Docker Compose:

| Layanan     | Isi                                                                 |
| ----------- | ------------------------------------------------------------------- |
| `web`       | Caddy: HTTPS, build statis Admin dan Visitor, gateway API           |
| `db`        | Postgres + PostGIS (image Supabase), pg_cron, pg_net                |
| `auth`      | Supabase Auth (GoTrue)                                              |
| `rest`      | PostgREST                                                           |
| `storage`   | Supabase Storage (berkas di volume lokal)                           |
| `functions` | Edge Runtime berisi fungsi server PanduArah                         |
| `cad`       | Konverter denah CAD (DXF → gambar per layer)                        |

Realtime, Studio, Kong, dan analitik Supabase tidak dipasang karena tidak dipakai aplikasi.
Peran Kong (routing dan CORS) diambil Caddy.

Server Windows: lihat Bagian 3 (VM Ubuntu di Hyper-V atau VMware).

Klien menerima **image Docker jadi**, bukan kode sumber. Image `web`, `functions`, dan
`cad-converter` dibangun vendor dengan kunci publik lisensi vendor di dalamnya, sehingga kunci
itu tidak bisa diganti lalu di-build ulang di server klien.

## Bagian 1 · Rilis (vendor)

> Trial ter-hosting milik vendor (Supabase + Cloudflare Pages, F2-K) bukan paket ini: lihat
> `deploy/hosting/README.md`.
>
> Angka ukuran server di Bagian 2 berasal dari `docs/laporan-performa.md` (Uji beban F2).

Dikerjakan di mesin vendor dengan checkout repo, Docker, dan kunci lisensi vendor
(`license-cli keygen`, lihat `tools/license-cli/README.md`). Folder kunci tidak boleh berada di
dalam repo. Manual PDF dibuat dengan Node dan Chromium Playwright dari checkout itu, jadi sekali
per mesin jalankan `pnpm install` dan `pnpm --filter @indoor/e2e exec playwright install chromium`.

Rilis resmi untuk klien memakai `deploy/release.sh <TAHUN.MINOR.PATCH>`, yang menjalankan uji,
`build-release.sh`, uji paket instalasi, tag, dan arsip rilis sekaligus; nomor versi, catatan
rilis (`CHANGELOG.md`), dan kebijakan dukungan versi ada di `docs/rilis/README.md` di repo.
`build-release.sh` langsung dipakai untuk build uji.

```sh
git checkout <tag rilis>          # mis. v1.2.0; rilis selalu dibangun dari commit
deploy/build-release.sh 1.2.0 --public-key ~/indoor-license-keys/license-public.b64 --save
```

| Opsi                 | Hasil                                                                   |
| -------------------- | ----------------------------------------------------------------------- |
| `--save`             | Semua image (aplikasi dan Supabase) ikut di arsip sebagai `images.tar`: untuk server tanpa internet |
| `--push <registry>`  | Image aplikasi didorong ke registry privat vendor (`<registry>/panduarah/*:<versi>`); server klien menariknya saat instalasi |

Keduanya boleh dipakai bersamaan. Untuk `--push`, jalankan `docker login <registry>` lebih dulu di
mesin vendor, dan beri setiap klien akun registry yang hanya bisa menarik image.

Di balik proxy, isi `DOCKER_BUILD_FLAGS` (mis. `--network host --build-arg HTTPS_PROXY=…`) dan salin
CA proxy ke `deploy/ca/*.crt`.

Skrip ini:

1. menolak tree yang belum di-commit, lalu mengambil kode commit itu (`git archive`) ke folder
   sementara;
2. menanam kunci publik vendor di salinan itu. Kunci DEV (`tools/license-cli/dev-keys/`)
   ditolak, karena kunci privatnya ada di repo. Repo sendiri tetap memakai kunci DEV untuk test;
3. membangun image `panduarah/web`, `panduarah/functions`, dan `panduarah/cad-converter` bertag
   versi, lalu memeriksa bahwa image `functions` memakai kunci vendor;
4. menyusun paket klien: membuat manual PDF dari commit yang sama (`manual/`, lihat di bawah),
   mengambil pemberitahuan lisensi pihak ketiga dari setiap image
   (`licenses/`) dan daftar paket OS per image untuk penawaran kode sumber GPL
   (`SUMBER-TERBUKA.md`), lalu menolak paket bila memuat kode sumber (`apps/`, `packages/`, …),
   kunci lisensi, `.env`, `build:` di compose, atau pemanggilan `git`/`pnpm`;
5. membuat `deploy/out/panduarah-<versi>.tar.gz` beserta `.sha256`.

Isi arsip:

```
panduarah-<versi>/
  compose.yml          hanya image:, tanpa build:
  install.sh  upgrade.sh  rollback.sh  backup.sh  restore.sh  migrate.sh  health-report.sh  lib.sh
  migrations/*.sql     migrasi database (SQL)
  db/                  roles.sql, pg_hba.conf
  release.env          APP_VERSION, IMAGE_PREFIX, commit
  SUMBER-TERBUKA.md    komponen sumber terbuka, termasuk GPL, dan penawaran kode sumbernya
  licenses/            pemberitahuan pihak ketiga per app/image dan daftar paket OS per image
  manual/              manual-admin.pdf (pengelola peta) dan manual-teknisi.pdf (instalasi)
  dev-hook-secret.sha256
  images.tar           (dengan --save)
  README.md
```

Kirim arsip dan berkas `.sha256` ke klien.

`manual-admin.pdf` disusun dari artikel Bantuan Admin (`apps/admin/src/features/help/articles/`),
jadi isinya sama dengan halaman Bantuan di aplikasi. `manual-teknisi.pdf` disusun dari README ini
tanpa bagian bertanda "(vendor)". Untuk memeriksa hasilnya tanpa membangun rilis:
`node tools/manuals/src/cli.ts --out /tmp/manual`.

Image yang dikirim memuat komponen GPL (PostGIS, paket OS Alpine/Debian; lihat
`SUMBER-TERBUKA.md`). Vendor wajib bisa memenuhi penawaran kode sumber di dokumen itu selama
tiga tahun per rilis, jadi daftar `licenses/os-packages/` setiap rilis ikut diarsipkan vendor.

## Bagian 2 · Server klien

### Spesifikasi server minimum

- Ubuntu Server LTS (22.04 atau 24.04), x86_64
- 4 vCPU, 8 GB RAM (minimum 4 GB untuk satu venue kecil), disk 40 GB SSD (minimum 20 GB)
  ditambah ruang backup ±3× ukuran data
- Docker Engine 24+ dengan plugin Compose v2, `openssl`
- Internet tidak dibutuhkan bila arsip rilis berisi `images.tar`. Tanpa `images.tar`, server
  menarik image dari registry vendor dan Docker Hub. Setelah terpasang, layanan berjalan tanpa
  internet, kecuali check-in lisensi online ke vendor.
- Jam server disinkronkan NTP (lisensi menolak jam yang mundur)

### Ukuran server

Jumlah pengunjung bersamaan yang dilayani dengan longgar, dari uji beban vendor. Pengunjung bersamaan berarti orang yang sedang membuka
peta: rata-rata 3 menit, setengahnya pengunjung baru, semua membaca penutupan dan event tiap
menit. Angka itu sudah termasuk 20 Admin yang bekerja dan 10 Info Point.

| Server | Pengunjung bersamaan | Dasar angka |
| --- | --- | --- |
| 2 vCPU, 4 GB RAM (di bawah spesifikasi minimum, untuk venue kecil) | ± 3.000 | Diukur: CPU jenuh di ± 6.000, respons > 5 s di ± 7.500 |
| 4 vCPU, 8 GB RAM | ± 6.000 | Perkiraan dari angka 2 vCPU |
| 8 vCPU, 16 GB RAM | ± 12.000 | Perkiraan dari angka 2 vCPU |

Angka di atas menyisakan separuh CPU untuk publish, konversi denah CAD, backup, dan lonjakan
mendadak. Beberapa hal lain juga perlu diperhitungkan:

- **Bandwidth.** Sediakan ± 6 Mbps uplink per 100 pengunjung bersamaan. Uplink 100 Mbps cukup
  untuk ± 1.500 pengunjung, berapa pun CPU-nya.
- **Lonjakan.** 500 pengunjung yang datang dalam 10 detik (pengumuman, jam besuk) diserap server
  2 vCPU dalam ± 15 detik tanpa galat.
- **Di atas kapasitas.** Server tidak mati; gateway menolak sebagian permintaan dengan pesan
  "Server sedang sibuk" (lihat bawah).

#### Batas beban di gateway

Saat permintaan yang sedang dilayani satu layanan melewati batasnya, gateway menahan permintaan
baru sampai `GATEWAY_QUEUE_SECONDS` detik. Bila tetap penuh, gateway menjawab `503` dengan pesan
"Server sedang sibuk", bukan memutus koneksi. Visitor lalu memakai peta tersimpan dan mencoba lagi
dengan jeda bertahap; Admin menampilkan pesan dan isian formulir tetap ada. Nilai bawaannya cukup
untuk semua ukuran di atas. Naikkan di `.env` lalu jalankan
`docker compose --env-file .env up -d web` hanya bila pengguna sering melihat pesan itu sementara
CPU server masih longgar (`docker stats`).

| Variabel | Bawaan | Batas permintaan bersamaan ke |
| --- | --- | --- |
| `GATEWAY_MAX_REST` | 200 | REST (data Admin, penutupan, event, analitik) |
| `GATEWAY_MAX_STORAGE` | 200 | Storage (snapshot peta, gambar) |
| `GATEWAY_MAX_AUTH` | 100 | Auth (masuk, token) |
| `GATEWAY_MAX_FUNCTIONS` | 100 | Edge Function (publish, impor, lisensi) |
| `GATEWAY_QUEUE_SECONDS` | 5 | Lama permintaan menunggu antrean sebelum ditolak |

Layanan denah (impor DXF dan scan denah) memproses paling banyak `CAD_MAX_JOBS` berkas bersamaan
(bawaan 2), karena satu berkas besar memakan satu inti CPU dan ratusan MB memori. Berkas lain
menunggu giliran sampai `CAD_QUEUE_SECONDS` detik (bawaan 60), lalu Admin melihat pesan
"Layanan denah sedang sibuk". Naikkan `CAD_MAX_JOBS` hanya di server 8 vCPU ke atas; setelah
mengubahnya jalankan `docker compose --env-file .env up -d cad`.

Analitik pengunjung (bila dinyalakan) dibatasi `ANALYTICS_RATE_PER_MINUTE` kiriman per alamat IP
per menit (bawaan 600). Setiap pengunjung mengirim sekitar satu kiriman per menit, jadi bila lebih
dari ±500 pengunjung bersamaan masuk lewat satu alamat NAT (mis. Wi-Fi tamu yang keluar lewat
satu IP publik), naikkan nilai ini agar tidak ada kiriman yang ditolak.

### Jaringan

Tiga nama domain mengarah ke IP server:

| Domain         | Contoh                   | Isi                                        |
| -------------- | ------------------------ | ------------------------------------------ |
| Admin          | `admin.peta.klien.co.id` | Aplikasi Admin                             |
| Visitor        | `peta.klien.co.id`       | Aplikasi Visitor dan Info Point (`/ip/…`)  |
| API            | `api.peta.klien.co.id`   | Auth, REST, Storage, Edge Function, `/cad` |

Port masuk: **80** dan **443** (TCP). Port lain (database, layanan internal) hanya ada di
jaringan Docker dan tidak dibuka ke luar. Port keluar: 443 ke layanan lisensi vendor bila
memakai aktivasi online.

HTTPS, pilih salah satu saat instalasi:

- `auto`: sertifikat Let's Encrypt otomatis. Domain harus bisa dijangkau dari internet di port 80.
- `files`: sertifikat klien. Letakkan `certs/cert.pem` (rantai lengkap) dan `certs/key.pem` di
  folder instalasi sebelum instalasi.
- `internal`: CA internal Caddy, untuk jaringan tertutup atau uji. Pasang sertifikat root dari
  volume `indoor-map_caddy-data` (`/data/caddy/pki/authorities/local/root.crt`) di perangkat
  pengguna, karena tanpa itu browser menolak service worker Visitor.

### Instalasi

1. Pasang Docker. Untuk server tanpa internet, pasang paket `.deb` Docker Engine dan plugin
   Compose yang diunduh di mesin lain; untuk server berinternet:

   ```sh
   curl -fsSL https://get.docker.com | sh
   ```

2. Salin arsip rilis dan `.sha256` ke server, periksa, lalu ekstrak ke folder instalasi:

   ```sh
   sha256sum -c panduarah-<versi>.tar.gz.sha256
   sudo mkdir -p /opt/panduarah
   sudo tar -xzf panduarah-<versi>.tar.gz -C /opt/panduarah --strip-components=1
   ```

   Bila arsip tidak berisi `images.tar`, image ditarik dari registry vendor. Masuk dulu dengan akun
   dari vendor, dengan `sudo` karena installer berjalan sebagai root:

   ```sh
   sudo docker login <registry vendor>
   ```

   Alamat registry ada di `release.env` (`IMAGE_PREFIX`, bagian sebelum `/panduarah`). Bila
   sertifikat registry dari CA privat, salin CA-nya ke `/etc/docker/certs.d/<registry vendor>/ca.crt`.
   Login yang sama dipakai `upgrade.sh`. Bila login salah atau image tidak ada di registry,
   installer berhenti sebelum menjalankan layanan apa pun; perbaiki login lalu jalankan lagi.

3. Jalankan installer sebagai root:

   ```sh
   sudo /opt/panduarah/install.sh
   ```

   Installer melakukan hal-hal berikut:

   - memeriksa prasyarat;
   - menanyakan domain, mode HTTPS, dan alamat layanan lisensi vendor (boleh kosong untuk
     aktivasi manual);
   - membangkitkan semua rahasia di server ini, tanpa kredensial bawaan: password database,
     JWT, kunci anon/service, rahasia hook email Auth `v1,whsec_…`, dan kunci SAML untuk SSO;
   - membuat `/opt/panduarah/.env` dengan izin 600;
   - memuat image dari `images.tar` (lalu menghapus arsip image itu) atau menarik image versi
     paket dari registry;
   - menjalankan layanan dan migrasi, lalu mengisi alamat Edge Function untuk database;
   - menjadwalkan backup harian dan laporan Kesehatan sistem tiap 5 menit.

   Untuk otomasi tanpa terminal, isi variabel lingkungan `ADMIN_DOMAIN`, `VISITOR_DOMAIN`,
   `API_DOMAIN`, `TLS_MODE` (`auto`/`files`/`internal`), `ACME_EMAIL` (untuk `auto`), dan
   `LICENSE_VENDOR_URL`.

4. Buka `https://<domain Admin>/aktivasi`:
   - salin **ID instalasi** dan kirim ke vendor;
   - pasang berkas lisensi (atau masukkan kunci untuk aktivasi online);
   - buat Super Admin pertama.
5. Di Admin, buka **Pengaturan Sistem**:
   - isi URL publik Visitor (`https://<domain Visitor>`);
   - isi SMTP agar email reset password, undangan, dan pemberitahuan akun terkirim.

Menjalankan `install.sh` ulang aman: `.env` yang sudah ada dipakai lagi.

Alamat API dan kunci anon tidak ada di dalam image. Container `web` mengisinya ke build statis
Admin dan Visitor setiap kali mulai, dari `.env`.

### SSO (masuk dengan akun kantor)

Admin bisa masuk lewat IdP SAML 2.0 milik klien: Microsoft Entra ID, Google Workspace, ADFS
(Active Directory), Keycloak, atau IdP SAML lain. LDAP/AD dipakai lewat IdP yang membaca
direktori itu (ADFS untuk AD, Keycloak dengan federasi LDAP); Admin tidak terhubung ke LDAP
langsung. Jaringan tertutup tetap bisa: server tidak perlu menghubungi IdP, hanya browser
pengguna yang perlu menjangkau keduanya.

1. Di Admin, Super Admin membuka **Pengaturan → SSO** dan memberikan dua alamat di bagian "Data
   untuk pengelola IdP" ke pengelola IdP:
   - Entity ID/metadata: `https://<domain API>/auth/v1/sso/saml/metadata`;
   - ACS (Reply URL): `https://<domain API>/auth/v1/sso/saml/acs`.

   NameID berupa email, atau IdP mengirim atribut `email`.
2. Pengelola IdP memberikan metadata XML IdP. Super Admin menempelnya di **Tambah penyedia**
   beserta domain email pengguna (misalnya `rs-klien.co.id`).
3. Super Admin mendaftarkan setiap akun SSO di **Daftarkan akun SSO**: nama, email, dan role. Role
   ditentukan di Admin, bukan di IdP. Akun SSO memakai kuota pengguna lisensi, dan satu email
   hanya bisa memakai password **atau** SSO.
4. Pengguna memilih **Masuk dengan SSO** di halaman masuk dan mengetik email kantornya. Email yang
   belum didaftarkan ditolak server walaupun berhasil masuk di IdP.

Tombol yang sama ada di Visitor: di **Informasi peta → Masuk sebagai staf** dan di halaman peta
privat. Info Point tidak menampilkannya karena sesi IdP akan tertinggal di layar umum. Email yang
belum didaftarkan berakhir di halaman masuk Admin dengan penjelasannya, juga bila login dimulai di
Visitor.

**Keluar** di Admin atau Visitor tidak mengakhiri sesi di IdP. Di perangkat bersama, keluar juga dari
IdP; untuk Info Point venue privat pakai akun ber-password khusus dengan role Viewer, bukan SSO.

Akun SSO dinonaktifkan atau dihapus di menu Pengguna; verifikasi dua langkah yang diwajibkan
untuk role-nya tetap berlaku setelah IdP. Penyedia hanya bisa dihapus setelah semua akunnya
dihapus. Kunci SAML (`SAML_PRIVATE_KEY` di `.env`) dibuat sekali oleh `install.sh` atau
`upgrade.sh` dan jangan diganti: sertifikatnya ada di metadata yang sudah dipasang di IdP.

### Database PostgreSQL milik klien

Bila kebijakan TI mewajibkan semua database di server PostgreSQL yang dikelola DBA, container
`db` bawaan tidak dipakai:

```sh
sudo /opt/panduarah/install.sh --database external
```

Installer menanyakan host, port, nama database, akun instalasi beserta sandinya, dan mode SSL.
Lalu installer:

1. memeriksa server database dan berhenti dengan daftar yang perlu diperbaiki DBA bila belum
   siap (versi, ekstensi, `shared_preload_libraries`, `cron.database_name`, hak akun);
2. membuat peran yang dipakai layanan (`authenticator`, `anon`, `authenticated`,
   `service_role`, `supabase_auth_admin`, `supabase_storage_admin`) dengan sandi acak yang sama
   dengan `POSTGRES_PASSWORD` di `.env`, skema `auth`, `storage`, `extensions`,
   `graphql_public`, dan skema `vault` untuk rahasia jadwal (terenkripsi pgcrypto);
3. menjalankan layanan tanpa container `db`, lalu migrasi.

Menjalankan ulang aman. Mode database tercatat di `.env` (`DATABASE_MODE=external`) dan tidak
bisa diganti lewat instalasi ulang. Untuk otomasi tanpa terminal, isi juga `DATABASE_MODE`,
`DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_ADMIN_USER`, `DB_ADMIN_PASSWORD`, dan `DB_SSLMODE`.

#### Daftar periksa DBA

Selesaikan sebelum `install.sh` dijalankan:

- [ ] PostgreSQL **15 atau lebih baru** (diuji di 17). Selain PostgreSQL tidak didukung.
- [ ] Paket ekstensi terpasang di server database: **PostGIS 3**
  (`postgresql-<versi>-postgis-3`), **pg_cron** (`postgresql-<versi>-cron`), **pg_net**
  (dibangun dari [github.com/supabase/pg_net](https://github.com/supabase/pg_net), butuh
  `libcurl`), serta `pgcrypto` dan `unaccent` dari paket contrib.
- [ ] Di `postgresql.conf`, lalu restart PostgreSQL:

  ```conf
  shared_preload_libraries = 'pg_cron,pg_net'
  cron.database_name = 'panduarah'
  cron.use_background_workers = on
  max_worker_processes = 16
  ```

  `cron.database_name` sama dengan nama database PanduArah. Bila `shared_preload_libraries`
  sudah berisi pustaka lain, tambahkan keduanya di daftar itu. Dengan
  `cron.use_background_workers`, jadwal PanduArah (retensi, lisensi, webhook) berjalan di dalam
  server tanpa login lewat `pg_hba.conf`; nilai `max_worker_processes` lama yang sudah lebih
  besar dari 16 dipertahankan.
- [ ] Database kosong dibuat: `create database panduarah;`.
- [ ] Akun instalasi **superuser**, hanya untuk PanduArah (contoh
  `create role panduarah_install login superuser password '…';`). Akun ini membuat peran dan
  ekstensi, menjalankan migrasi setiap pembaruan, dan dipakai laporan Kesehatan sistem; sandinya
  tersimpan di `.env` (izin 600) dan hanya boleh huruf, angka, serta `. _ ~ @ % ^ + = , : / ! -`.
  Setelah mengganti sandinya, perbarui `DB_ADMIN_PASSWORD` di `.env`.
- [ ] `pg_hba.conf` mengizinkan server aplikasi ke database `panduarah` untuk akun instalasi dan
  peran layanan, sebaiknya `hostssl` dengan `scram-sha-256`:

  ```conf
  hostssl panduarah panduarah_install,authenticator,supabase_auth_admin,supabase_storage_admin 10.0.0.20/32 scram-sha-256
  ```

  Ganti `10.0.0.20` dengan IP server aplikasi. Peran `anon`, `authenticated`, dan
  `service_role` tidak login sendiri.
- [ ] Firewall membuka port PostgreSQL dari server aplikasi saja.
- [ ] **SSL**: `require` mengenkripsi koneksi tanpa memeriksa sertifikat. `verify-ca` juga
  memeriksa bahwa sertifikat server ditandatangani CA DBA, dan `verify-full` memeriksa pula nama
  host. Keduanya butuh CA server database di `/opt/panduarah/certs/db-ca.crt` sebelum instalasi.
  `verify-full` hanya dengan nama host (DNS) yang tercantum di sertifikat, bukan alamat IP:
  layanan Storage tidak bisa mencocokkan IP dengan sertifikat. Untuk host berupa IP, pakai
  `verify-ca`. `disable` hanya untuk jaringan yang terisolasi.
- [ ] `max_connections` menyisakan ±40 koneksi untuk layanan PanduArah.
- [ ] Backup database dijadwalkan DBA (`pg_dump`, `pg_basebackup`, atau snapshot), karena
  `backup.sh` tidak membackup database eksternal.

#### Backup, pembaruan, dan rollback dengan database eksternal

- `backup.sh` hanya membackup Storage dan `.env`, plus berkas `database` yang mencatat database
  mana yang harus dibackup DBA. Pemulihan lengkap butuh backup database DBA dan backup
  aplikasi dari waktu yang sama.
- `restore.sh` hanya memulihkan Storage (dan `.env` di server baru). DBA memulihkan database.
- `upgrade.sh` meminta konfirmasi bahwa DBA sudah membackup database (ketik `SUDAH`), karena
  pembaruan menjalankan migrasi. Untuk otomasi: `upgrade.sh <arsip> --dba-backup-ok`.
- Bila pembaruan gagal, aplikasi dan Storage otomatis kembali ke versi sebelumnya, seperti
  biasa. Database tidak ikut kembali: bila migrasi versi baru sudah berjalan, DBA memulihkan
  backup yang dibuat sebelum pembaruan. `rollback.sh` berperilaku sama.

### Backup

`backup.sh` berjalan setiap hari pukul 02.30 lewat `/etc/cron.d/indoor-map-backup`. Layanan
tidak berhenti selama backup. Setiap backup menjadi satu folder `backups/<tanggal-jam>/` berisi:

- `db/base.tar.gz`: salinan fisik database (`pg_basebackup`), termasuk akun dan lisensi
- `storage.tar.gz`: berkas Storage (gambar denah, ikon, snapshot publish)
- `env`: salinan `.env`. **Rahasia**: folder backup hanya bisa dibaca root.
- `version`: versi aplikasi saat backup

Backup lebih tua dari 14 hari dihapus otomatis. Salin folder `backups` ke media lain (NAS atau
disk eksternal) sesuai kebijakan TI klien. Backup manual kapan saja:

```sh
sudo /opt/panduarah/backup.sh
```

### Kesehatan sistem

`health-report.sh` berjalan tiap 5 menit lewat `/etc/cron.d/indoor-map-health` dan menulis ke
database: status setiap layanan, versi aplikasi, beban CPU (load rata-rata 1/5/15 menit dan
jumlah inti), RAM total dan tersedia, ruang disk (direktori data Docker dan folder instalasi),
serta tanggal berakhir sertifikat HTTPS yang disajikan untuk domain Admin. Dengan HTTPS `internal`,
yang dilaporkan adalah sertifikat root CA internal (yang dipasang di perangkat pengguna), karena
sertifikat situsnya hanya berumur 12 jam dan diperbarui Caddy sendiri.
`backup.sh` mencatat hasil setiap backup (berhasil, atau langkah yang gagal). Super Admin
melihat semuanya di Admin → **Kesehatan sistem**, bersama check-in lisensi terakhir.

Setiap Super Admin aktif menerima email (SMTP Pengaturan → Sistem) sekali per kejadian bila:

- backup gagal 2 kali berturut-turut;
- disk terpakai lebih dari 85%;
- beban server tinggi: load 15 menit di atas jumlah inti CPU, atau RAM tersedia di bawah 10%
  (dianggap pulih setelah load turun di bawah 80% jumlah inti dan RAM tersedia minimal 15%, agar
  beban yang naik-turun di sekitar batas tidak mengirim email berulang);
- sertifikat HTTPS berakhir kurang dari 14 hari lagi;
- laporan server berhenti lebih dari 20 menit.

Kejadian yang sudah pulih (backup berhasil, disk dikosongkan, sertifikat diperbarui, beban turun) ditutup
otomatis; kejadian berikutnya memicu email lagi. Email yang gagal terkirim (misalnya server email
sedang mati) dicoba lagi selama 24 jam, kecuali kejadiannya sudah pulih. Bila server mati seluruhnya,
tidak ada email dari dalam server: pantau alamat Admin dari luar dengan alat pemantau instansi.

Bila halaman menyebut laporan terakhir lebih dari 15 menit lalu, periksa cron dan
`backups/health-report.log`. Laporan manual:

```sh
sudo /opt/panduarah/health-report.sh
```

Instalasi yang diperbarui dari versi sebelum Kesehatan sistem ada memasang jadwalnya sekali
dengan `sudo /opt/panduarah/health-report.sh --pasang-jadwal` (pembaruan berikutnya
memasangnya sendiri).

### Pemulihan

```sh
sudo /opt/panduarah/restore.sh latest                      # backup terbaru
sudo /opt/panduarah/restore.sh /opt/panduarah/backups/20261005-023000
```

Seluruh data saat ini diganti dengan isi backup, dan layanan berhenti selama pemulihan. Versi
paket yang terpasang harus sama dengan berkas `version` di backup. Di server baru:

1. Ekstrak arsip rilis dengan versi yang sama dengan berkas `version` di backup.
2. Salin folder backup ke `/opt/panduarah/backups/`.
3. Jalankan `restore.sh`. Bila `.env` belum ada, file itu diambil dari backup; image dimuat dari
   `images.tar` bila belum ada.
4. Jalankan `install.sh` untuk memasang jadwal backup.
5. Arahkan DNS ke server baru.

Lisensi terikat ID instalasi yang ikut dipulihkan, jadi tidak perlu aktivasi ulang.

### Pembaruan

Salin arsip rilis baru dan `.sha256`-nya ke server, lalu:

```sh
sudo /opt/panduarah/upgrade.sh /tmp/panduarah-<versi-baru>.tar.gz
```

Urutannya:

1. periksa checksum dan muat image versi baru (dari `images.tar` arsip, atau tarik dari
   registry);
2. backup;
3. simpan berkas rilis versi lama di `releases/<versi-lama>/`;
4. pasang `compose.yml`, skrip, dan migrasi versi baru;
5. jalankan layanan dengan image versi baru;
6. migrasi database;
7. health check.

Bila image gagal dimuat, versi lama tetap berjalan tanpa tersentuh. Bila langkah 5–7 gagal,
upgrade otomatis kembali ke versi sebelumnya dan memulihkan backup langkah 2. Data yang masuk
selama pembaruan (beberapa menit) ikut kembali ke keadaan backup.

### Rollback

Untuk membatalkan pembaruan terakhir yang sudah berhasil (misalnya ada masalah yang baru
terlihat):

```sh
sudo /opt/panduarah/rollback.sh
```

Berkas rilis lama dari `releases/` dipasang lagi dan data dipulihkan dari backup sebelum
pembaruan, memakai image versi lama yang masih ada di Docker. Data yang masuk setelah pembaruan
hilang, jadi rollback diminta konfirmasi (`KEMBALI`).

### Perintah harian

```sh
cd /opt/panduarah
docker compose --env-file .env ps                 # status
docker compose --env-file .env logs -f functions
docker compose --env-file .env restart web
```

`demo.sh` hanya untuk server demo penjualan vendor; jangan dijalankan di server klien.

### Super Admin tidak bisa masuk dan email tidak terkirim

"Lupa password?" butuh SMTP yang diatur di Admin. Bila satu-satunya Super Admin kehilangan password
sebelum SMTP berfungsi (misalnya halaman "Buat password baru" ditutup setelah memakai kode cadangan),
pengelola server memasang password sementara dari server:

```sh
cd /opt/panduarah
. ./lib.sh && load_env
read -rp 'Email Super Admin: ' email
read -rsp 'Password sementara: ' sandi; echo
psql_db -v email="$email" -v sandi="$sandi" <<'SQL'
update auth.users
set encrypted_password = extensions.crypt(:'sandi', extensions.gen_salt('bf', 10))
where email = lower(:'email') returning email;
SQL
```

Email yang tercetak berarti berhasil. Masuk, atur SMTP di Pengaturan → Sistem, lalu ganti password
sementara itu lewat "Lupa password?".

## Bagian 3 · Server Windows (lewat VM Ubuntu)

Paket instalasi berjalan di Linux. Di server Windows, PanduArah dipasang di dalam **VM Ubuntu
Server** (Hyper-V atau VMware), lalu langkah Bagian 2 dijalankan di VM itu tanpa perubahan.
Untuk memasang langsung di Windows Server 2022/2025 tanpa membuat VM sendiri, lihat Bagian 4.

### Kebutuhan host

- Windows Server 2019/2022/2025, atau Windows 10/11 Pro/Enterprise (Windows Home tidak punya
  Hyper-V)
- Virtualisasi CPU (Intel VT-x/AMD-V) aktif di BIOS/UEFI
- Sisa sumber daya untuk VM: **4 vCPU, 8 GB RAM, disk 80 GB** (40 GB data ditambah ruang backup;
  spesifikasi minimum di Bagian 2 berlaku untuk VM)
- ISO Ubuntu Server 24.04 LTS dari <https://releases.ubuntu.com/24.04/>. Nama berkasnya memuat nomor
  rilis kecil (mis. `ubuntu-24.04.5-live-server-amd64.iso`); sesuaikan di perintah di bawah

### A. Membuat VM di Hyper-V

1. Pasang Hyper-V (PowerShell sebagai Administrator, host akan restart):

   ```powershell
   # Windows Server
   Install-WindowsFeature -Name Hyper-V -IncludeManagementTools -Restart
   # Windows 10/11 Pro/Enterprise
   Enable-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V -All
   ```

2. Buat switch jaringan. Pilih **satu** cara di bagian [Jaringan VM](#c-jaringan-vm). Untuk NAT,
   jalankan blok NAT di sana sekarang, lalu di langkah 3 ganti `PanduArah-LAN` dengan
   `PanduArah-NAT`. Untuk bridge (switch External) ke adapter jaringan kantor:

   ```powershell
   Get-NetAdapter                       # catat nama adapter LAN, mis. "Ethernet"
   New-VMSwitch -Name "PanduArah-LAN" -NetAdapterName "Ethernet" -AllowManagementOS $true
   ```

3. Buat VM generasi 2:

   ```powershell
   $vm = "PanduArah"
   New-VM -Name $vm -Generation 2 -MemoryStartupBytes 8GB -SwitchName "PanduArah-LAN" `
     -NewVHDPath "D:\Hyper-V\$vm.vhdx" -NewVHDSizeBytes 80GB
   Set-VMProcessor $vm -Count 4
   # Memori tetap: Postgres tidak boleh kehilangan RAM karena memori dinamis.
   Set-VMMemory $vm -DynamicMemoryEnabled $false
   # Secure Boot untuk Linux memakai templat CA UEFI Microsoft.
   Set-VMFirmware $vm -SecureBootTemplate MicrosoftUEFICertificateAuthority
   Add-VMDvdDrive $vm -Path "D:\iso\ubuntu-24.04-live-server-amd64.iso"
   Set-VMFirmware $vm -FirstBootDevice (Get-VMDvdDrive $vm)
   # Menyala sendiri 60 detik setelah host menyala; dimatikan rapi saat host shutdown.
   Set-VM $vm -AutomaticStartAction Start -AutomaticStartDelay 60 `
     -AutomaticStopAction ShutDown -CheckpointType Production
   Start-VM $vm
   vmconnect localhost $vm
   ```

4. Lanjutkan ke [Memasang Ubuntu di VM](#b-memasang-ubuntu-di-vm).

### A2. Membuat VM di VMware

**VMware ESXi / vSphere:** buat VM baru dengan Guest OS *Ubuntu Linux (64-bit)*, 4 vCPU, 8 GB RAM
(*Reserve all guest memory*), disk 80 GB, adapter jaringan ke port group LAN kantor, dan ISO
Ubuntu di CD/DVD. Aktifkan **Autostart** di host (*Manage → System → Autostart*) dan masukkan VM
ini ke daftar dengan jeda mulai 60 detik.

**VMware Workstation Pro** (host Windows): buat VM dengan setelan yang sama dan jaringan
**Bridged**. Agar menyala saat host reboot, jadikan VM *Shared VM* lalu atur *Configure Auto
Start VMs* dari menu *Library*.

Di VM VMware, pastikan `open-vm-tools` terpasang (`sudo apt install open-vm-tools`) agar shutdown
dari host berjalan rapi.

### B. Memasang Ubuntu di VM

1. Pasang Ubuntu Server 24.04 dengan pilihan bawaan, centang **Install OpenSSH server**, dan
   **jangan** pilih snap Docker di layar *Featured server snaps* (Docker dipasang di langkah
   instalasi Bagian 2).
2. Beri VM **alamat IP tetap**: reservasi DHCP di router kantor, atau di VM lewat
   `/etc/netplan/*.yaml`. Alamat ini yang dituju DNS domain Admin/Visitor/API.
3. Setelah masuk ke VM:

   ```sh
   sudo apt update && sudo apt full-upgrade -y
   # Instalasi bawaan memakai LVM dan sering hanya memakai sebagian disk: pakai seluruhnya.
   sudo lvextend -r -l +100%FREE /dev/ubuntu-vg/ubuntu-lv
   df -h /                         # ±75 GB tersedia untuk disk 80 GB
   timedatectl                     # "System clock synchronized: yes"; lisensi menolak jam mundur
   sudo systemctl enable --now ssh
   # Hyper-V saja: checkpoint Production dan backup host yang konsisten di dalam VM.
   sudo apt install -y linux-cloud-tools-virtual
   ```

4. Ikuti **Bagian 2 · Instalasi** di VM. Installer Docker (`get.docker.com`) sudah membuat
   Docker menyala otomatis saat boot, dan semua layanan memakai `restart: unless-stopped`,
   sehingga PanduArah ikut hidup setiap VM menyala.

### C. Jaringan VM

Pilih salah satu:

**Bridge (disarankan).** VM mendapat IP sendiri di jaringan kantor (switch External di Hyper-V,
*Bridged* di VMware). DNS domain Admin, Visitor, dan API diarahkan ke IP VM. Lalu lintas ke VM
tidak melewati Windows Firewall host, jadi cukup buka port di Ubuntu:

```sh
sudo ufw allow OpenSSH
sudo ufw allow 80,443/tcp
sudo ufw enable
```

**NAT dengan port forwarding.** Dipakai bila jaringan kantor hanya mengizinkan IP host. VM
berada di jaringan internal, dan host meneruskan port 80/443 ke VM. DNS diarahkan ke **IP host**.
Contoh Hyper-V (VM memakai IP tetap `192.168.100.10`, gateway `192.168.100.1`):

```powershell
New-VMSwitch -Name "PanduArah-NAT" -SwitchType Internal
New-NetIPAddress -IPAddress 192.168.100.1 -PrefixLength 24 `
  -InterfaceAlias "vEthernet (PanduArah-NAT)"
New-NetNat -Name PanduArahNAT -InternalIPInterfaceAddressPrefix 192.168.100.0/24
foreach ($port in 80, 443) {
  Add-NetNatStaticMapping -NatName PanduArahNAT -Protocol TCP `
    -ExternalIPAddress 0.0.0.0 -ExternalPort $port `
    -InternalIPAddress 192.168.100.10 -InternalPort $port
}
```

Switch ini tidak punya DHCP: isi alamat VM, gateway, dan DNS kantor sendiri di layar jaringan
installer Ubuntu. VM yang sudah dibuat dengan switch lain dipindahkan dengan
`Connect-VMNetworkAdapter -VMName PanduArah -SwitchName "PanduArah-NAT"`.

Di VMware Workstation: *Edit → Virtual Network Editor → VMnet8 (NAT) → NAT Settings → Add*
untuk port 80 dan 443 ke IP VM.

**Firewall Windows (mode NAT).** Buka port 80/443 di host untuk jaringan kantor:

```powershell
New-NetFirewallRule -DisplayName "PanduArah HTTP/HTTPS" -Direction Inbound `
  -Protocol TCP -LocalPort 80,443 -Action Allow -Profile Domain,Private
```

Jangan mengandalkan Firewall Windows untuk membatasi akses ke VM. Pada uji di Windows Server 2025,
port yang diteruskan NAT Hyper-V tetap terbuka tanpa aturan ini, juga di jaringan berprofil Public.
Bila akses harus dibatasi, lakukan di router atau firewall jaringan kantor.

Port 80/443 host tidak boleh dipakai program lain, misalnya IIS. Periksa dengan
`Get-NetTCPConnection -LocalPort 80,443 -State Listen`. Bila IIS terpasang dan tidak dipakai,
matikan dengan `Stop-Service W3SVC; Set-Service W3SVC -StartupType Disabled`.

**HTTPS di jaringan kantor.** Mode `auto` (Let's Encrypt) hanya berjalan bila domain bisa
dijangkau dari internet di port 80. Di jaringan internal pakai `files` (sertifikat dari CA kantor)
atau `internal`. Pada `internal`, sebarkan sertifikat root Caddy ke PC dan HP kantor (misalnya
lewat Group Policy), karena tanpa itu service worker Visitor ditolak browser.

### D. Menyala otomatis setelah host reboot

- Hyper-V: `Get-VM PanduArah | Select Name, AutomaticStartAction, AutomaticStartDelay` harus
  menunjukkan `Start`. VM yang tidak cukup RAM saat host menyala gagal start; cek *Hyper-V
  Manager → Event Viewer → Hyper-V-Worker*.
- VMware: cek daftar Autostart (ESXi) atau *Configure Auto Start VMs* (Workstation).
- Di VM: `systemctl is-enabled docker` harus `enabled`.

Uji sekali setelah instalasi: restart host, tunggu 3–5 menit, lalu buka Visitor dari PC lain di
jaringan kantor.

### E. Backup

Dua lapis, keduanya perlu:

1. **Backup aplikasi** (`backup.sh`, harian 02.30, Bagian 2). Ini yang dipakai untuk memulihkan
   data, termasuk ke server lain. Salin folder `/opt/panduarah/backups` keluar VM setiap hari,
   misalnya ke share Windows/NAS:

   ```sh
   sudo apt install -y cifs-utils
   sudo mkdir -p /mnt/backup-panduarah
   # /etc/fstab (kredensial di /root/.smb-panduarah berizin 600):
   # //nas-kantor/backup/panduarah /mnt/backup-panduarah cifs credentials=/root/.smb-panduarah,uid=0,gid=0,file_mode=0600,dir_mode=0700 0 0
   sudo mount -a
   # Setelah backup harian (cron root):
   # 0 4 * * * rsync -a --delete /opt/panduarah/backups/ /mnt/backup-panduarah/
   ```

   Folder backup berisi salinan `.env` (rahasia), jadi share tujuan hanya boleh dibaca TI.

2. **Backup VM** untuk memulihkan seluruh server dengan cepat (OS, Docker, image):
   - Windows Server Backup (`Install-WindowsFeature Windows-Server-Backup`):
     `wbadmin start backup -backupTarget:E: -hyperv:PanduArah -quiet`, dijadwalkan lewat Task
     Scheduler, atau
   - ekspor VM dengan perintah di bawah (bisa saat VM menyala), atau
   - fitur backup VM dari perangkat lunak backup kantor (Veeam, vSphere, dan sejenisnya).

   ```powershell
   Export-VM -Name PanduArah -Path E:\VM-Export -CaptureLiveState CaptureDataConsistentState
   ```

   Jangan hilangkan `-CaptureLiveState`: tanpa itu isi memori VM ikut disimpan, dan VM hasil
   impornya tidak tersambung ke jaringan sampai dimatikan (`Stop-VM -TurnOff`) lalu dinyalakan lagi.

   Memulihkan dari ekspor. VM lama dimatikan dan tidak lagi menyala otomatis, karena alamat IP
   keduanya sama. Di server baru, buat switch dengan nama yang sama lebih dulu dan lewati dua baris
   pertama:

   ```powershell
   Stop-VM PanduArah
   Set-VM PanduArah -AutomaticStartAction Nothing
   $berkas = Get-ChildItem "E:\VM-Export\PanduArah\Virtual Machines\*.vmcx"
   $pulih = Import-VM -Path $berkas.FullName -Copy -GenerateNewId `
     -VirtualMachinePath "D:\Hyper-V\Pulih" -VhdDestinationPath "D:\Hyper-V\Pulih"
   Rename-VM $pulih -NewName "PanduArah-pulih"
   Start-VM "PanduArah-pulih"
   ```

   Setelah memulihkan VM dari backup lama, data database ikut kembali ke saat backup VM itu.
   Bila butuh data lebih baru, pulihkan backup aplikasi terbaru dengan `restore.sh`.

Uji pemulihan minimal sekali sebelum go-live.

### F. Pemecahan masalah

| Gejala | Periksa |
| --- | --- |
| Visitor tidak terbuka dari PC lain | IP VM (`ip -4 addr`), DNS domain mengarah ke IP yang benar (bridge: IP VM; NAT: IP host), `sudo ufw status`, aturan firewall Windows dan pemetaan NAT (`Get-NetNatStaticMapping`) pada mode NAT |
| Port 80/443 host sudah dipakai (mode NAT) | `Get-NetTCPConnection -LocalPort 80,443 -State Listen`, lalu matikan IIS atau program lain |
| Browser memperingatkan sertifikat / Visitor tidak bisa dipasang sebagai aplikasi | Mode `internal`: sertifikat root Caddy belum dipasang di perangkat; mode `files`: rantai sertifikat `cert.pem` tidak lengkap |
| VM tidak menyala setelah host restart | `AutomaticStartAction` (Hyper-V) atau daftar Autostart (VMware); RAM host cukup untuk 8 GB tetap |
| Layanan mati setelah VM restart | `systemctl status docker`; `docker compose --env-file .env ps` di `/opt/panduarah`; `sudo /opt/panduarah/install.sh` aman dijalankan ulang |
| Aktivasi lisensi ditolak karena jam | `timedatectl`; di Hyper-V aktifkan *Integration Services → Time synchronization*, atau NTP kantor di `/etc/systemd/timesyncd.conf` |
| Disk VM penuh | `df -h`; perbesar disk (`Resize-VHD -Path D:\Hyper-V\PanduArah.vhdx -SizeBytes 120GB` saat VM mati), lalu di VM (LVM bawaan, cek `lsblk`): `sudo growpart /dev/sda 3 && sudo pvresize /dev/sda3 && sudo lvextend -r -l +100%FREE /dev/ubuntu-vg/ubuntu-lv` |
| ISO Ubuntu tidak mau boot di Hyper-V generasi 2 | Templat Secure Boot harus `MicrosoftUEFICertificateAuthority` |

## Bagian 4 · Windows Server langsung (WSL2)

Pilihan untuk klien yang tidak mau mengelola VM: PanduArah dipasang langsung di Windows Server
2022 atau 2025 dengan skrip PowerShell di folder `windows/` paket. Di baliknya skrip membuat satu
distro WSL2 bernama `PanduArah` (Ubuntu 24.04 + Docker Engine) dan menjalankan skrip Linux paket
apa adanya di sana, jadi perilaku instalasi, backup, pemulihan, dan pembaruan sama dengan Bagian 2.
Bila tim TI sudah terbiasa dengan Hyper-V atau VMware, Bagian 3 (VM Ubuntu) tetap lebih
sederhana dirawat.

### Docker Desktop tidak dipakai

- Docker Desktop **tidak didukung di Windows Server** (hanya Windows 10/11) menurut dokumentasi
  pemasangannya.
- Docker Desktop **berbayar per pengguna** untuk organisasi dengan lebih dari 250 karyawan atau
  pendapatan lebih dari USD 10 juta per tahun, yang mencakup sebagian besar klien rumah sakit,
  kampus, dan perkantoran.
- **Rekomendasi:** Docker Engine (`docker.io`, Apache-2.0) dari repo Ubuntu di dalam WSL2. Docker
  Engine tidak terkena lisensi Docker Desktop, tanpa biaya, dan sama dengan yang dipakai di server
  Linux. Skrip di bawah memasangnya otomatis. Docker Desktop hanya pantas untuk Windows 10/11
  di organisasi kecil, dan paket ini tidak mengujinya.

### Kebutuhan host

- Windows Server 2022 (dengan pembaruan kumulatif Juni 2022 / KB5014678 atau lebih baru) atau
  Windows Server 2025, edisi Standard atau Datacenter
- Virtualisasi CPU aktif. **Bila server ini sendiri VM** (Hyper-V, VMware, cloud), aktifkan
  *nested virtualization* di host: Hyper-V `Set-VMProcessor -VMName <nama> -ExposeVirtualizationExtensions $true`
  saat VM mati; VMware *Expose hardware assisted virtualization to the guest OS*
- Spesifikasi minimum Bagian 2 berlaku untuk server ini; WSL2 memakai sampai 50% RAM host secara
  bawaan, jadi siapkan **16 GB RAM** untuk mendapat 8 GB bagi PanduArah, atau atur
  `memory=8GB` di `%UserProfile%\.wslconfig` (bagian `[wsl2]`)
- Port 80 dan 443 host tidak dipakai program lain (IIS: `Stop-Service W3SVC; Set-Service W3SVC -StartupType Disabled`);
  `install.ps1` berhenti di awal bila port itu masih dipakai
- WSL dipasang skrip dari rilis resmi Microsoft bila belum ada. Server tanpa internet: unduh
  `wsl.<versi>.x64.msi` dari <https://github.com/microsoft/WSL/releases> di mesin lain, lalu
  tambahkan `-WslPackage D:\paket\wsl.<versi>.x64.msi` di perintah instalasi
- Image Ubuntu 24.04 untuk WSL: `ubuntu-noble-wsl-amd64-24.04lts.rootfs.tar.gz` dari
  <https://cloud-images.ubuntu.com/wsl/releases/24.04/current/> (periksa dengan `SHA256SUMS` di
  folder yang sama; diunduh di mesin lain bila server tanpa internet)
- Distro butuh akses ke mirror Ubuntu sekali saat instalasi untuk memasang Docker Engine (atau
  proxy apt kantor di `/etc/apt/apt.conf.d/` distro)
- Akun Windows khusus layanan (administrator lokal, password tidak kedaluwarsa). Distro WSL
  terdaftar per akun, jadi semua langkah dan tugas terjadwal memakai akun yang sama

### Instalasi

Masuk ke server dengan akun layanan, buka **PowerShell sebagai Administrator**:

```powershell
cd D:\paket
# tar.exe bawaan Windows; hanya mengambil folder skrip dari arsip
tar -xzf panduarah-<versi>.tar.gz panduarah-<versi>/windows
Set-ExecutionPolicy -Scope Process Bypass
.\panduarah-<versi>\windows\install.ps1 -Package D:\paket\panduarah-<versi>.tar.gz `
  -UbuntuImage D:\paket\ubuntu-noble-wsl-amd64-24.04lts.rootfs.tar.gz
```

Bila fitur Windows untuk WSL belum aktif, skrip mengaktifkannya dan meminta restart; jalankan
perintah yang sama lagi setelah restart. Bila fiturnya sudah aktif, WSL dipasang tanpa restart.
Selanjutnya skrip:

1. membuat distro `PanduArah` di `C:\ProgramData\PanduArah\wsl` (systemd aktif) dan memasang
   Docker Engine;
2. memeriksa `.sha256` arsip, mengekstrak paket ke `/opt/panduarah` **di dalam distro** (ext4,
   bukan NTFS, agar izin berkas dan kinerja database terjaga);
3. menjalankan `install.sh` dengan pertanyaan yang sama seperti Bagian 2. Untuk otomasi, isi
   variabel lingkungan Bagian 2 (`ADMIN_DOMAIN`, `TLS_MODE`, ...) di PowerShell lebih dulu; skrip
   meneruskannya ke Linux. Argumen tambahan: `-InstallArgs '--database','external'`;
4. mendaftarkan Task Scheduler `\PanduArah\` dengan password akun ini, yang ditanyakan di awal:
   **Mulai** (saat boot, dan diperiksa tiap menit), **Backup harian** (02.30), **Laporan
   kesehatan** (tiap 5 menit). Jadwal cron di Linux dihapus agar tidak berjalan dua kali. Untuk
   otomasi, berikan akun dan passwordnya lewat `-Credential` (`PSCredential`, misalnya dari
   brankas rahasia kantor); harus akun yang menjalankan skrip;
5. meneruskan port 80/443 host ke distro (`netsh interface portproxy`) dan membuka firewall
   Windows untuk profil Domain dan Private. Server yang tidak bergabung ke domain biasanya
   mendapat profil Public, dan port tetap tertutup sampai jaringan kantornya dijadikan Private;
   skrip mencetak perintahnya (`Set-NetConnectionProfile`).

Lanjutkan aktivasi lisensi dan Pengaturan Sistem seperti Bagian 2 langkah 4–5. DNS domain Admin,
Visitor, dan API diarahkan ke **IP server Windows**. HTTPS di jaringan kantor sama dengan Bagian 3
bagian C (mode `files` atau `internal`).

Skrip yang dipakai Task Scheduler disalin ke `C:\ProgramData\PanduArah\windows\`; perintah harian di
bawah dijalankan dari folder itu.

### Perintah harian

| Perlu | Perintah (PowerShell Administrator, di `C:\ProgramData\PanduArah\windows`) |
| --- | --- |
| Backup sekarang | `.\backup.ps1` (tambah `-CopyTo \\nas\backup\panduarah` untuk salinan ke luar server) |
| Salinan backup harian ke share | tulis path share di `copy-to.txt` di folder ini; tugas **Backup harian** memakainya |
| Pulihkan | `.\restore.ps1 latest`, `.\restore.ps1 20261223-023000`, atau `.\restore.ps1 \\nas\backup\panduarah\20261223-023000` |
| Perbarui | `.\upgrade.ps1 D:\paket\panduarah-<versi-baru>.tar.gz` (database eksternal: `-DbaBackupOk` setelah DBA membackup) |
| Batalkan pembaruan terakhir | `.\rollback.ps1` |
| Perintah Linux lain | `wsl -d PanduArah` lalu `cd /opt/panduarah`, misalnya `docker compose --env-file .env ps` |

Salinan backup berisi `.env` (rahasia): share tujuan hanya boleh dibaca TI, dan akun layanan
harus boleh menulis ke sana.

Disk distro `C:\ProgramData\PanduArah\wsl\ext4.vhdx` bisa disalin utuh untuk memulihkan seluruh
distro sekaligus, tetapi hanya saat distro mati. Menghentikan tugas **Mulai** saja tidak cukup,
karena tugas lain menyalakan distro lagi. Pengunjung tidak bisa membuka peta selama penyalinan:

```powershell
Get-ScheduledTask -TaskPath '\PanduArah\' | Disable-ScheduledTask
Stop-ScheduledTask -TaskPath '\PanduArah\' -TaskName 'Mulai'
wsl --shutdown
# salin ext4.vhdx di sini
Get-ScheduledTask -TaskPath '\PanduArah\' | Enable-ScheduledTask
Start-ScheduledTask -TaskPath '\PanduArah\' -TaskName 'Mulai'
```

### Keterbatasan yang perlu diketahui

- **Alamat IP pengunjung.** Lalu lintas melewati penerusan port Windows, sehingga di dalam distro
  semua permintaan tampak berasal dari IP server Windows. Batas analitik per IP
  (`ANALYTICS_RATE_PER_MINUTE`, Bagian 2) berlaku untuk semua pengunjung sekaligus: naikkan
  sesuai jumlah pengunjung bersamaan (±1 per pengunjung per menit), misalnya `6000`. Mode jaringan
  WSL *mirrored* yang menjaga IP asli tidak tersedia di Windows Server.
- **HTTP/3** tidak diteruskan (penerusan port hanya TCP); browser otomatis memakai HTTP/2.
- **Mode `auto` (Let's Encrypt)** tetap bisa dipakai bila port 80 server terjangkau dari internet.

### Pemecahan masalah

| Gejala | Periksa |
| --- | --- |
| `wsl --import` gagal dengan galat virtualisasi | Nested virtualization (server berupa VM) atau VT-x/AMD-V di BIOS; `systeminfo` bagian Hyper-V Requirements |
| Visitor tidak terbuka dari PC lain | `netsh interface portproxy show v4tov4` mengarah ke IP distro (`wsl -d PanduArah hostname -I`); tugas **Mulai** berstatus Running; aturan firewall "PanduArah HTTP/HTTPS"; profil jaringan bukan Public (`Get-NetConnectionProfile`); DNS ke IP server Windows |
| Layanan mati setelah restart | Riwayat tugas **Mulai** di Task Scheduler; password akun layanan berubah (daftarkan ulang dengan `install.ps1`, aman dijalankan ulang) |
| Distro berhenti sendiri | Tugas **Mulai** menjaga distro hidup dan dijalankan lagi paling lama satu menit setelah berhenti; jangan jalankan `wsl --shutdown` di server produksi selain untuk menyalin `ext4.vhdx` |
| `restore.ps1` menolak share atau drive jaringan | Akun yang menjalankan skrip harus bisa membaca folder itu: `Get-ChildItem \\nas\backup\panduarah` |
| Backup terakhir hilang dari Kesehatan sistem setelah `restore.ps1` atau `rollback.ps1` | Wajar: riwayatnya ikut kembali ke saat backup dibuat, dan terisi lagi setelah backup berikutnya. Berkas backup tetap ada di `/opt/panduarah/backups` |
| `install.ps1`: "Port sudah dipakai program lain" | Matikan program yang disebut (biasanya IIS), lalu jalankan perintah yang sama lagi |
| Disk penuh | `ext4.vhdx` tumbuh sendiri sampai 1 TB; periksa sisa disk `C:` dan `df -h` di distro |
