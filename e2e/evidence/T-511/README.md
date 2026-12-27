# T-511 · Distribusi image Docker jadi — bukti

Uji manual (M) di lingkungan cloud, 2026-10-26: Docker Engine 29.9, Compose v5.6. Rilis uji
`1.0.0` dan `1.0.1` dibangun dengan `deploy/build-release.sh … --save` memakai **kunci vendor uji**
dari `license-cli keygen` (di luar repo, bukan kunci DEV). Server klien disimulasikan di mesin
yang sama: semua image dihapus, lalu `dockerd` dinyalakan ulang dengan proxy yang mati
(`HTTPS_PROXY=http://127.0.0.1:9`), sehingga `docker pull` apa pun gagal ("connection refused").
Domain `admin|peta|api.panduarah.test` diarahkan ke 127.0.0.1, HTTPS mode `internal`.

| Bukti | Isi | Test case |
| --- | --- | --- |
| [hrd02-isi-paket.txt](hrd02-isi-paket.txt) | Isi arsip `panduarah-1.0.0.tar.gz`: compose, skrip, 54 migrasi, `release.env`, `images.tar` (7 image). 0 berkas di `apps/`, `packages/`, `supabase/`, `services/`, `tools/`; tanpa kunci lisensi; `build:` 0 | TC-HRD-02 |
| (di bawah) | `build-release.sh 1.0.0 --public-key tools/license-cli/dev-keys/license-public.b64 --save` → "Kunci lisensi DEV ditolak" (exit 1) | TC-HRD-02 |
| `hrd01-install.log` ¹ | `install.sh` dari arsip tanpa internet: image dimuat dari `images.tar`, 54 migrasi, health check lulus, 69 detik | TC-HRD-01 |
| [01](01-aktivasi-dari-arsip.png) | Admin dari image `panduarah/web:1.0.0`: halaman aktivasi dengan ID instalasi | TC-HRD-01 |
| [02](02-lisensi-kunci-dev-ditolak.png) | Lisensi yang ditandatangani kunci DEV ditolak "Tanda tangan lisensi tidak cocok": image `functions` memeriksa dengan kunci vendor | TC-HRD-02 |
| [03](03-super-admin-masuk.png) | Lisensi kunci vendor diterima ("Lisensi aktif · RS Uji T-511"), Super Admin pertama dibuat dan masuk | TC-HRD-01 |
| [04](04-visitor-1.0.0.png) | Visitor (390 × 844) tampil dari image yang sama; alamat API dan kunci anon diisi `web-entrypoint.sh` saat container mulai (0 penanda tersisa di build statis) | TC-HRD-01 |
| `hrd03-upgrade.log` ¹ | `upgrade.sh panduarah-1.0.1.tar.gz`: image dimuat, backup, rilis lama disimpan di `releases/1.0.0/`, image `1.0.1` berjalan, health check lulus (42 detik) | TC-HRD-03 |
| `hrd03-rollback.log` ¹ | `rollback.sh --yes`: berkas rilis 1.0.0 dipasang lagi, backup sebelum pembaruan dipulihkan, image `1.0.0` berjalan (28 detik) | TC-HRD-03 |
| `hrd03-upgrade-gagal.log` ¹ | Arsip 1.0.2 rekaan dengan migrasi `select 1 / 0`: migrasi gagal → otomatis kembali ke 1.0.0 dan backup dipulihkan (perilaku T-411) | TC-HRD-03 |
| `hrd03-tanpa-image.log` ¹ | Arsip 1.0.3 tanpa `images.tar` di server offline: pull gagal → berhenti sebelum backup dan sebelum layanan disentuh, 1.0.0 tetap berjalan | TC-HRD-03 |
| [05](05-admin-setelah-rollback.png) | Admin setelah upgrade, rollback, dan upgrade gagal: venue penanda masih ada | TC-HRD-03 |

Data penanda diperiksa di setiap tahap: venue "RS Penanda T-511", lisensi "RS Uji T-511", satu
Super Admin, 54 migrasi, dan berkas Storage `public-assets/uji/penanda-t511.png` (sha256
`7a1a3658e2275045…`). Hasilnya sama setelah instalasi, upgrade ke 1.0.1, rollback ke 1.0.0,
upgrade gagal ke 1.0.2, dan upgrade tanpa image ke 1.0.3.

| ID | Hasil |
| --- | --- |
| TC-HRD-01 | Lulus. Visitor yang tampil adalah halaman awal (belum ada venue terbit) |
| TC-HRD-02 | Lulus |
| TC-HRD-03 | Lulus. Upgrade 1.0.0 → 1.0.1 tidak membawa migrasi baru (kedua rilis dari skema yang sama); jalur migrasi diuji lewat arsip 1.0.2 yang gagal |

¹ Berkas `.log` tidak pernah masuk repo (`*.log` diabaikan git), jadi hanya ringkasannya yang tersisa di sini.
Langkah yang sama diulang di VM, dengan catatan yang tersimpan, di bawah.

## Uji di VM Ubuntu, 2026-12-27

Run: <https://github.com/devaldicaliesta/indoor-map/actions/runs/52090995799>, commit `3150de1f`. Skrip: `deploy/test/uji-vm/` (`registry.sh`, `terputus.sh`), workflow
`uji-vm.yml`. Satu job membangun dua versi, `2026.12.0-vm.10` (lama) dan `2026.12.1-vm.10` (baru, dengan satu
migrasi tambahan yang hanya ada di runner), sebagai arsip `--save` dan ke registry dengan `--push`. Kunci lisensi
dibuat sekali pakai per run. VM: Ubuntu 24.04.5, Docker 29.10.2, Compose 5.8.1, 4 vCPU, 8 GB, KVM di runner GitHub. HTTPS mode `internal`.

### Registry privat (`--push`, `docker login`)

Registry `registry:3.1.5` di runner dengan TLS (CA privat) dan login. Paket yang dipasang tidak berisi `images.tar`.

| Langkah | Hasil |
| --- | --- |
| `install.sh` tanpa `docker login` | Berhenti: 0 kontainer, volume, image aplikasi, jadwal, dan backup; hanya `.env` yang sudah dibuat |
| `docker login` dengan password salah, lalu `install.sh` | Login ditolak (401), installer berhenti, server tetap kosong |
| `docker login` benar, lalu `install.sh` | Terpasang; web, functions, cad dari registry; digest di VM sama dengan di registry; Admin, Visitor, API terbuka dari host |
| `upgrade.sh` ke versi yang image-nya tidak ada di registry | Berhenti; kontainer, `.env`, berkas rilis, dan backup tidak berubah |
| `upgrade.sh` setelah `docker logout` | Berhenti; tidak ada yang berubah, versi lama tetap terbuka |
| `upgrade.sh` setelah login lagi, lalu `rollback.sh` | Versi baru berjalan dengan migrasinya, lalu kembali ke versi lama |

Rincian: [registry-hasil.md](vm/registry-hasil.md), pesan saat ditolak [registry-ditolak.txt](vm/registry-ditolak.txt),
image dan digest [registry-image.txt](vm/registry-image.txt).

### Server terputus dari jaringan (`--save`)

Ubuntu dan Docker dipasang selagi VM tersambung. Setelah itu QEMU dinyalakan ulang dengan `restrict=on`: VM tidak bisa
menghubungi host maupun internet, hanya port 22/80/443 dari host ke VM yang diteruskan. Sebelum dan sesudah setiap
langkah, dari dalam VM: DNS (5 nama), curl (7 alamat luar dan registry di host), `docker pull`, dan ping (3 alamat)
semuanya gagal. Selagi tersambung, pemeriksaan yang sama berhasil (ping tidak dinilai saat tersambung karena sebagian
runner GitHub tidak meneruskan ICMP). Bukti: [terputus-bukti-jaringan.txt](vm/terputus-bukti-jaringan.txt).

| Bukti | Isi |
| --- | --- |
| [terputus-hasil.md](vm/terputus-hasil.md) | Semua langkah: pasang, upgrade, reboot VM, rollback. Admin, Visitor, dan API terbuka dari host lewat HTTPS setelah setiap langkah |
| [terputus-upgrade-rollback.txt](vm/terputus-upgrade-rollback.txt) | Ringkasan `upgrade.sh` (image dari arsip, backup, 1 migrasi baru) dan `rollback.sh` |
| [terputus-data-penanda.txt](vm/terputus-data-penanda.txt) | Tujuh venue demo yang diterbitkan lewat API: isi 14 tabel, akun, dan 189 berkas Storage sama sebelum upgrade, setelah upgrade, dan setelah rollback. Satu nama venue yang diubah setelah upgrade kembali seperti semula |
| [09](vm/09-visitor-setelah-pasang.png), [15](vm/15-visitor-setelah-pembaruan.png), [22](vm/22-visitor-setelah-rollback.png) | Visitor (390 × 844) menampilkan peta RS Demo Harapan lantai GF setelah pasang, upgrade, dan rollback |
| [24](vm/24-admin-setelah-rollback.png) | Admin setelah rollback: Super Admin masuk, venue penanda ada, Kesehatan sistem normal, versi `2026.12.0-vm.10` |

Berkas Storage dibandingkan per nama objek dan isi (sha256). Id versi di folder Storage memang berganti, karena
health check memanggil `license-service` yang menulis ulang `latest.json` dan graf dengan isi yang sama.

### Bug yang ditemukan dan diperbaiki

| Bug | Perbaikan |
| --- | --- |
| `install.sh` dengan sertifikat instansi (`--tls files`) selalu berhenti: `.env` berisi nilai berspasi tanpa kutip ([run awal](https://github.com/devaldicaliesta/indoor-map/actions/runs/52072040221), job Pemantauan insiden) | `deploy/install.sh`: nilai dikutip |
| Paket tanpa `images.tar`: installer dan README tidak menyebut `docker login`, dan pesan gagal hanya dari Docker | `deploy/lib.sh`, `deploy/install.sh`, README Bagian 1 dan 2 |
| Folder `manual/` (PDF) tidak ikut diperbarui saat upgrade atau dikembalikan saat rollback | `deploy/lib.sh` (`RELEASE_FILES`), diperiksa di uji terputus. Ditemukan dari membaca skrip; tidak direproduksi sebelum diperbaiki |

### Belum diuji

- Registry milik penyedia (mis. GHCR, Harbor) dengan sertifikat CA publik: registry uji berjalan di runner.
- Akun registry yang hanya bisa menarik image: registry uji memakai satu akun htpasswd dengan hak penuh.
- Upgrade dari rilis yang benar-benar pernah dipakai klien: versi lama dan baru dibangun dari commit yang sama.
- Arsitektur selain x86_64, dan server fisik (uji ini di VM).
