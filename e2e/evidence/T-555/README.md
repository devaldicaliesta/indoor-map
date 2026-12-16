# Bukti T-555 · Lapisan keselamatan + mode teks

Tanggal 2026-11-30, Supabase lokal (`pnpm db:reset`), Visitor di HP 360 × 740. Venue contoh
kawasan industri (Gedung Produksi, Gedung Utama, Area Luar). Gambar diperiksa 2026-12-16.

| Berkas | Spec | Isi |
| --- | --- | --- |
| `01-lapisan-keselamatan.png` | `e2e/tests/visitor/f2/T-555-safety-text-mode.spec.ts` (TC-NVX-08) | Chip **Keselamatan** dipilih: sheet "Keselamatan · 12 tempat" berisi daftar per jenis (APAR 6, …) dan tombol utama **Rute ke pintu keluar terdekat**; ikon pintu keluar tampil di peta |
| `02-rute-pintu-keluar-terdekat.png` | sama (TC-NVX-08) | Rute dari Pos Masuk Produksi ke Pintu Darurat terdekat: ± 1 menit, 5 m, lantai GF, langkah Mulai → Jalan lurus 5 m → Tiba |
| `03-tautan-mode-teks-difokus.png` | sama (TC-NVX-09) | Tab pertama memunculkan tautan lewati "Buka mode teks: cari dan rute tanpa peta" dengan cincin fokus kuning di atas peta (tersembunyi sampai difokus) |
| `04-mode-teks-hasil-cari.png` | sama (TC-NVX-09) | Mode teks: peta tidak digambar, halaman satu kolom dengan tombol **Tampilkan peta**; mencari "gudang" memberi 3 hasil beserta gedung, lantai, dan jam buka |
| `05-mode-teks-rute.png` | sama (TC-NVX-09) | Rute lengkap dalam mode teks ke Gudang Suku Cadang C: ± 5 menit, 280 m, tiga segmen (Gedung Produksi GF, Area Luar, Gedung Utama GF), 15 langkah termasuk keluar/masuk gedung |

Spec berisi tiga test (TC-NVX-08, TC-NVX-09, dan audit axe WCAG 2.2 AA untuk cari dan rute dengan
peta, mode teks, dan lapisan keselamatan): lulus 3 run beruntun (9/9), 0 pelanggaran serius atau
kritis. Seluruh E2E Visitor dan tanpa WebGL 50/50.

Perbaikan dari audit axe saat bukti ini dibuat: nama tombol bahasa memuat teks yang terlihat
("EN English", WCAG 2.5.3); peta di bawah sheet penuh dibuat `inert` (2.4.11); kolom kontrol peta
di HP naik di atas sheet setengah (2.5.8).

## Belum

- Uji pembaca layar NVDA (Windows) dan VoiceOver (iOS) untuk TC-NVX-09 (level M) oleh pemilik:
  aktifkan pembaca layar, Tab ke "Buka mode teks", cari satu lokasi, buka rutenya, dan pastikan
  setiap langkah dibacakan berurutan. Catat hasil dan perangkatnya di sini.
