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

## T-596b (manual PDF) belum

Gambar halaman `manual-admin.pdf` dan `manual-teknisi.pdf` (sampul, daftar isi, satu halaman isi)
belum ditambahkan ke folder ini.
