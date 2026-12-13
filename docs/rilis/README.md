# Rilis dan dukungan versi PanduArah (T-604)

Untuk vendor. Bagian **Kebijakan dukungan** juga dirujuk syarat layanan klien
(`docs/legal/syarat-layanan.md`, pengecualian SLA), sehingga bahasanya dibuat umum.

## Nomor versi

**TAHUN.MINOR.PATCH**, misalnya `2026.1.0`:

- **TAHUN**: tahun rilis MINOR pertama dalam seri itu. Naik di rilis rutin pertama tiap tahun
  (`2026.4.x` → `2027.1.0`).
- **MINOR**: rilis rutin berisi fitur baru, mulai 1 setiap tahun.
- **PATCH**: perbaikan bug dan keamanan tanpa fitur baru dan tanpa perubahan cara pakai. Bisa
  membawa migrasi database, tetapi tidak menghapus atau mengganti nama kolom.
- **Kandidat rilis** `2026.1.0-rc.1`: dibagikan ke klien pilot atau server demo sebelum rilis
  final; catatan rilisnya memakai bagian versi final di `CHANGELOG.md`.

Tag git `v<versi>` (mis. `v2026.1.0`) dan tag image Docker (`panduarah/web:2026.1.0`, juga
`functions` dan `cad-converter`) selalu sama dengan versi. Versi lama `1.0.0`, `2.0.0-t522` dan
sejenisnya hanya rilis uji; `deploy/build-release.sh` tetap menerimanya untuk uji, tetapi
`deploy/release.sh` hanya menerima format di atas.

## Jadwal rilis

| Jenis | Kapan |
| --- | --- |
| MINOR (rutin) | Empat kali setahun: pertengahan Februari, Mei, Agustus, November |
| PATCH | Bila perlu; perbaikan keamanan kritis paling lambat 7 hari sejak perbaikannya siap |
| Kandidat rilis | Dua minggu sebelum MINOR, untuk server demo dan klien pilot |

## Kebijakan dukungan

1. **Dua seri MINOR terakhir didukung.** Perbaikan bug dan keamanan dirilis sebagai PATCH untuk
   seri terbaru dan satu seri sebelumnya. Contoh: setelah `2027.2.0` terbit, seri `2027.2` dan
   `2027.1` mendapat PATCH; `2026.4` tidak lagi.
2. **Masa tenggang 3 bulan.** Seri yang keluar dari dukungan masih mendapat perbaikan keamanan
   **kritis** selama 3 bulan setelah tanggal itu, agar klien punya waktu menjadwalkan pembaruan.
3. **Setelah itu**, klien diminta memperbarui ke seri yang didukung sebelum laporan bug diproses.
   Bantuan memperbarui tetap diberikan.
4. **Lisensi berlangganan yang aktif** berhak atas semua versi yang terbit selama masa lisensi.

## Jalur pembaruan

- Dari versi mana pun yang **masih didukung** (termasuk masa tenggang) langsung ke versi terbaru
  dengan `upgrade.sh <arsip>`: migrasi database dijalankan berurutan, backup diambil sebelumnya,
  dan pembaruan yang gagal kembali otomatis ke versi lama (`deploy/README.md`, Pembaruan).
- Dari versi yang **sudah tidak didukung**: perbarui dulu ke PATCH terakhir seri yang didukung
  paling lama, lalu ke versi terbaru. Jalur ini diuji vendor sebelum setiap rilis MINOR.
- Turun versi hanya lewat `rollback.sh` segera setelah pembaruan (memulihkan backup sebelum
  pembaruan); data yang dibuat setelah pembaruan ikut hilang.
- Rilis uji lama (`1.0.0`, `2.0.x`) diperbarui ke `2026.1.0` seperti versi yang didukung.

## Membuat rilis

Di mesin vendor (repo bersih, `pnpm install`, Docker, Chromium Playwright, kunci lisensi vendor):

1. Pastikan `main` berisi semua yang akan dirilis dan CI hijau.
2. Tulis catatan rilis di `CHANGELOG.md` (bagian `## <versi> · <YYYY-MM-DD>`) untuk pengelola
   gedung: apa yang berubah bagi mereka, bahasa awam, tanpa nomor task atau istilah kode. Bila
   bagian itu belum ada, `release.sh` berhenti dan mencetak judul commit sejak tag sebelumnya
   sebagai bahan. Commit lewat PR seperti biasa.
3. Jalankan:
   ```sh
   deploy/release.sh 2026.1.0 --public-key ~/indoor-license-keys/license-public.b64 \
     --server-uji /opt/panduarah [--push registry.vendor.id]
   ```
   Urutannya: cek versi dan tag → catatan rilis → `pnpm check` → E2E (`pnpm test:e2e`, butuh
   `supabase start` dan `pnpm db:reset`) → build image dan paket (`build-release.sh --save`) → uji
   paket instalasi di server klien tiruan (`deploy/test/uji-paket.sh`: Docker-in-Docker, tanpa
   unduhan, `install.sh` lalu Admin, Visitor, dan API diperiksa lewat HTTPS) → uji beban smoke
   dan normal (TC-LOAD-01, 02) di server uji: paket dipasang dengan `upgrade.sh` di folder
   `--server-uji`, lalu `tests/perf/k6/run.sh smoke` dan `normal` → tag `v<versi>` dibuat di
   commit itu → arsip rilis. Bila satu langkah gagal, rilis berhenti tanpa membuat tag.
   `--lewati-e2e` hanya bila E2E commit yang sama sudah hijau di CI; `--lewati-beban` hanya untuk
   perbaikan darurat yang tidak menyentuh server. Keduanya tercatat di `RILIS.txt`.
   Server uji disiapkan sekali (paket terpasang, lisensi, Super Admin, data uji; lihat
   `tests/perf/README.md`) dan memakai mesin yang spesifikasinya tercatat di laporan performa.
4. `git push origin v<versi>`.
5. Simpan `deploy/out/rilis-<versi>/` di arsip rilis vendor (penyimpanan tetap, bukan laptop):
   - `panduarah-<versi>.tar.gz` dan `.sha256`: yang dikirim ke klien;
   - `CATATAN-RILIS.md`: catatan rilis versi ini (juga ada di paket dan di Kesehatan sistem);
   - `uji-paket.log`: hasil uji paket instalasi;
   - `uji-beban-smoke.log`, `uji-beban-normal.log`: hasil uji beban (angka lengkap di
     `tests/perf/results/load/` mesin vendor);
   - `RILIS.txt`: versi, tag, commit, tag sebelumnya, waktu, image, dan uji yang dijalankan.

Klien melihat catatan rilis di `CHANGELOG.md` paket dan di Admin → Kesehatan sistem (tiga versi
terakhir, dibundel saat build sehingga selalu sesuai versi yang terpasang).
