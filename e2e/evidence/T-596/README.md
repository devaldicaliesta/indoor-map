# Bukti T-596 · Bantuan (T-596a: Bantuan di Admin)

Tanggal 2026-12-09, Supabase lokal (`pnpm db:reset`), Admin di desktop 1440 × 900. Gambar
diperiksa 2026-12-16.

| Berkas | Spec | Isi |
| --- | --- | --- |
| `01-artikel-kesehatan-sistem.png` | `e2e/tests/admin/f2/T-596-help.spec.ts` (TC-OPS-16) | Super Admin membuka Bantuan dari menu Kesehatan sistem tanpa internet (semua permintaan ke luar diblokir): daftar isi 18 artikel mengikuti menu yang boleh dibuka role, artikel berjudul dengan bagian, daftar, tautan istilah, dan catatan "Menu ini hanya untuk Super Admin" |
| `02-istilah-penting.png` | sama | Halaman **Istilah penting** dari `glossary.ts` (Draft, Versi published, Validasi, Lokasi, Unit, Graf jalur, Konektor, Penutupan, Titik asal, Georeferensi, …) |
| `03-tooltip-istilah.png` | sama | Tooltip istilah di judul Publish dibuka lewat keyboard: definisi "Draft" tampil di dekat tombol ⓘ yang difokus |
| `04-tur-pengenalan.png` | sama (tur pengenalan) | Editor masuk pertama kali: tur pengenalan "Selamat datang di Admin" (1 dari 5) tampil di atas halaman Mulai cepat; daftar isi Editor lebih pendek (tanpa Pengguna, Lisensi, Kesehatan sistem, dll.) |

TC-OPS-16 memeriksa 15 menu: setiap halaman punya tautan Bantuan ke artikelnya dan artikel terbuka
tanpa internet. Test ketiga memeriksa tur pengenalan Operator tanpa langkah yang tidak bisa
dikerjakannya dan bisa dilewati.

Hasil: E2E 3/3; parser Markdown 7, artikel 6 (setiap menu punya artikel, tautan dan jangkar valid,
tanpa istilah industri), registri tur.

## T-596b · Manual PDF

Tanggal 2026-12-16. Dibuat dengan `node tools/manuals/src/cli.ts --out <folder> --version
2026.12.0-rc.2` dari repo ini (langkah yang sama dengan `build_manuals` di `deploy/build-release.sh`),
Chromium Playwright, tanpa jaringan. Halaman dirender ke PNG 100 dpi dengan `pdftoppm`.

| Berkas | Isi |
| --- | --- |
| `05-manual-admin-sampul.png` | Sampul Manual Admin: nama produk, judul, subjudul, versi dan tanggal; nomor halaman 1 / 19 |
| `06-manual-admin-daftar-isi.png` | Daftar isi 16 bab dalam urutan menu Admin (Mulai cepat lalu Dasbor s.d. Kesehatan sistem) |
| `07-manual-admin-mulai-cepat.png` | Bab 1 Mulai cepat dari artikel Bantuan yang sama: judul, langkah bernomor, tautan antarbab, catatan |
| `08-manual-teknisi-sampul.png` | Sampul Manual Teknisi Instalasi |
| `09-manual-teknisi-daftar-isi.png` | Daftar isi Bagian 2 (server klien) dan Bagian 3 (Windows lewat VM) beserta subbagiannya; Bagian 1 (vendor) tidak ikut |
| `10-manual-teknisi-isi.png` | Pembuka dan awal Bagian 2: tabel layanan, spesifikasi server minimum |

Hasil: manual Admin 19 halaman, teknisi 16 halaman, keduanya PDF bertag; empat lembar ringkas
pelatihan masing-masing 1 halaman. Test `tools/manuals` 17 lulus.

### Temuan dari pemeriksaan (2026-12-16)

- **Diperbaiki:** PDF memakai huruf cadangan DejaVu Sans karena IBM Plex Sans tidak terpasang di
  mesin pembuat (halaman dirender tanpa jaringan, jadi font web tidak terunduh). CLI kini menanamkan
  font aplikasi dari `packages/ui/src/styles/fonts.css` sebagai data URI (`inlineFontCss`,
  `withFonts`); `pdffonts` menunjukkan IBM Plex Sans. DejaVu Sans masih dipakai untuk
  beberapa simbol di luar subset font aplikasi (misalnya →). Jumlah halaman turun (Admin 20 → 19, teknisi 17 → 16).
- **Diperbaiki (opsi A, keputusan pemilik):** pembuka manual teknisi memuat catatan internal trial
  ter-hosting vendor dan path kode sumber (`supabase/functions`, `services/cad-converter`,
  `docs/laporan-performa.md`, `docs/demo/README.md`). Catatan trial dan rujukan laporan performa
  dipindah ke Bagian 1 (vendor), path sumber diganti nama layanan. Test `tools/manuals` kini menolak
  catatan trial dan path `docs/`, `services/`, `supabase/functions/`, `deploy/hosting/` di manual
  teknisi (18 lulus; gagal pada README lama). Gambar 10 dibuat ulang.

### Build rilis penuh (2026-12-16)

`deploy/build-release.sh 2026.12.0-rc.3 --public-key <kunci uji> --save` dengan kunci lisensi uji
sekali pakai dari `license-cli keygen` (bukan kunci vendor; tidak disimpan). Hasil:

- image `web`, `functions`, `cad-converter` dibangun; manual PDF dibuat oleh langkah `build_manuals`
  dari salinan `git archive` (Admin 19 halaman, teknisi 16, font IBM Plex tertanam, tanpa catatan
  trial atau path repo); empat lembar ringkas satu halaman;
- `images.tar` berisi 7 image (3 aplikasi + `supabase/postgres`, `supabase/gotrue`,
  `supabase/storage-api`, `postgrest/postgrest`); arsip 1,2 GB, `sha256sum -c` cocok;
- paket tanpa sertifikat atau kunci privat (`check_package` lolos).

Temuan yang diperbaiki: sejak T-592b `compose.yml` mewajibkan `SAML_PRIVATE_KEY`, sehingga
`package_images` (membaca compose dengan `--env-file /dev/null`) gagal diam-diam, daftar image kosong,
dan `--save` berhenti di `docker save`. Kini diberi nilai pengisi untuk interpolasi, dan daftar kosong
menghentikan build dengan pesan yang jelas.

Catatan lingkungan: sesi cloud hanya mengizinkan HTTPS lewat proxy, sedangkan `apt-get` di image
`functions` dan `cad-converter` memakai `http://deb.debian.org`. Build dijalankan dari worktree
sementara dengan satu commit lokal (tidak di-push) yang mengalihkan apt ke HTTPS dengan CA proxy; repo
tidak diubah karena mesin vendor punya internet langsung. Instalasi paket ke server uji
(`deploy/test/uji-paket.sh`) tidak dijalankan.
