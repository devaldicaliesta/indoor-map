# Bukti T-563 · Mode aksesibilitas Info Point

Tanggal 2026-12-06, Supabase lokal (`pnpm db:reset`), Info Point potret 1080 × 1920. Venue fixture
`fullVenue` (Gedung Utama, Info Point Lobi). Gambar diperiksa 2026-12-16.

| Berkas | Spec | Isi |
| --- | --- | --- |
| `01-normal.png` | `e2e/tests/visitor/f2/T-563-info-point-accessibility.spec.ts` (TC-DEV-05) | Tata letak biasa: peta di atas, panel di bawah; tombol **Mode aksesibilitas** di dasar panel |
| `02-aksesibilitas-aktif.png` | sama | Mode aktif: panel (cari, chip, Cara pakai, bahasa, tombol mode) turun ke sepertiga bawah layar; kolom kontrol peta (gedung sebagai kode "GU", lantai, 2D/3D, zoom) di kanan panel; garis dan teks hitam lebih tebal, huruf lebih besar; nama venue tetap di atas peta |
| `03-keyboard.png` | sama | Keyboard layar terbuka dengan kata "RADIO": semua kontrol tetap di sepertiga bawah dan tidak tertutup |
| `04-rute.png` | sama | Rute Info Point Lobi → Radiologi (± 1 menit, 10 m, GF) beserta pilihan rute aksesibel, utamakan eskalator, hindari tangga; garis rute di peta |
| `05-normal-setelah-idle.png` | sama | Setelah batas idle, Info Point kembali ke tata letak biasa dan mode aksesibilitas mati |

Hasil: E2E 1/1 lulus 3 run beruntun, regresi Info Point 22/22 (termasuk tur T-599).

## Catatan dari pemeriksaan gambar

- Gambar 05 berasal dari run yang berbeda dengan 01–04 (nama venue fixture `E2E Lengkap 0-…`
  lawan `1-…`): spec dijalankan beberapa kali dan gambar terakhir menimpa yang lama. Isi yang
  dibuktikan sama.
- Di gambar 04 hanya dua langkah rute pertama yang terlihat; langkah berikutnya perlu digulir di
  dalam panel sepertiga bawah. Kriteria (kontrol di sepertiga bawah) tetap terpenuhi.
