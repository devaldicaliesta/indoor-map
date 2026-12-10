# T-604 · Proses rilis dan dukungan versi — bukti

Uji manual (M) di lingkungan cloud, 2026-12-10: Docker Engine 29.9. Rilis percobaan
**`2026.1.0-rc.1`** dijalankan dengan `deploy/release.sh 2026.1.0-rc.1 --public-key <kunci vendor
uji> --lewati-e2e` dari worktree commit branch ini plus satu commit khusus uji (`8d055c95a27b`):

- `apk upgrade`/`apt-get upgrade` di `deploy/Dockerfile` dilewati dan CA proxy ditambahkan, karena
  proxy sesi cloud menolak repositori Alpine/Debian (sama dengan T-603);
- server klien tiruan memakai `UJI_SERVER_IMAGE`: `docker:29-dind` dengan bash dan curl disalin
  dari image `bash:5` dan `curlimages/curl` (image `deploy/test/server-klien` memasang paket lewat
  `apk add`, yang diblokir di sini). Karena itu tanpa GNU coreutils, sehingga laporan kesehatan
  pertama di server tiruan gagal (`df --output`); di server Ubuntu dan image `server-klien` asli
  coreutils ada.
- E2E dilewati (`--lewati-e2e`, tercatat di `RILIS.txt`): suite E2E dijalankan CI untuk commit PR
  ini. Tag percobaan dihapus lagi setelah bukti dicatat (commit uji tidak di-push).

| Bukti | Isi |
| --- | --- |
| [release.log](release.log) | Urutan lengkap: `pnpm check` → build tiga image → paket → manual PDF → lisensi → `images.tar` → arsip → uji paket → tag → arsip rilis |
| [uji-paket.log](uji-paket.log) | `deploy/test/uji-paket.sh`: arsip dipasang `install.sh` di Docker-in-Docker tanpa unduhan (image dari `images.tar`), migrasi, health check; Admin, Visitor, dan API (`/auth/v1/health`) terbuka lewat HTTPS. `install.sh` 66 detik |
| [RILIS.txt](RILIS.txt) | Catatan arsip rilis: versi, tag, commit, waktu, image, uji yang dijalankan |
| [CATATAN-RILIS.md](CATATAN-RILIS.md) | Catatan rilis klien yang diambil dari bagian `2026.1.0` `CHANGELOG.md` (kandidat rilis memakai bagian versi final) |
| [tag-image-paket.txt](tag-image-paket.txt) | Tag beranotasi `v2026.1.0-rc.1`; label image `version`/`revision` sama dengan versi dan commit; isi paket memuat `CHANGELOG.md`; sha256 dan ukuran arsip (1,2 GB dengan `images.tar`) |
| [upgrade-1.0.0.log](upgrade-1.0.0.log) | Instalasi uji lama `1.0.0` (T-605) diperbarui ke `2026.1.0-rc.1` dengan `upgrade.sh <arsip>`: backup, rilis lama disimpan untuk rollback, health check lulus, 37 detik |
| [01](01-kesehatan-sistem-catatan-rilis.png) | Admin → Kesehatan sistem setelah pembaruan: versi `2026.1.0-rc.1` dan bagian **Catatan rilis**. Peringatan sertifikat: CA `internal` Caddy berumur pendek di uji ini |
| [release-ditolak.log](release-ditolak.log) | `release.sh` menolak versi bukan TAHUN.MINOR.PATCH (`1.0.0`, `2026.01.0`), versi tanpa bagian `CHANGELOG.md` (`2026.2.0`), dan tag yang sudah ada di commit lain; semuanya sebelum build |

| ID | Hasil |
| --- | --- |
| TC-KOM-05 | Lulus. Satu rilis percobaan berjalan dari tag sampai arsip rilis lengkap dengan changelog; kebijakan dukungan versi di `docs/rilis/README.md` |

Belum diuji: `--push` ke registry nyata, `release.sh` dengan E2E penuh di mesin vendor (butuh
Supabase lokal), dan image `deploy/test/server-klien` asli (dibangun di mesin dengan akses
repositori Alpine).
