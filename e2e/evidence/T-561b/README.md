# Bukti T-561b · Pairing: daftar perangkat di Admin

Tanggal 2026-12-02, Supabase lokal (`pnpm db:reset`), Admin di desktop 1440 × 900, perangkat Info
Point 1080 × 1920. Venue fixture `fullVenue`. Gambar diperiksa 2026-12-16.

| Berkas | Spec | Isi |
| --- | --- | --- |
| `01-dialog-kode-pairing.png` | `e2e/tests/admin/f2/T-561b-info-point-devices.spec.ts` (TC-DEV-01) | Admin menyalakan **Wajib pairing** (toast "Info Point wajib di-pairing"), lalu dialog **Pairing perangkat Info Point Lobi** menampilkan kode sekali pakai `6BPG-J5YR` dan batas berlakunya, dengan tombol Buat kode baru |
| `02-perangkat-online.png` | sama (TC-DEV-01, TC-DEV-03) | Setelah perangkat memakai kode: kolom Perangkat "Online", terakhir aktif, peta v1; menu Aksi lain berisi Pairing perangkat, Muat ulang perangkat, Cabut perangkat, Hapus. Muat ulang dari menu ini sampai ke perangkat |
| `03-perangkat-offline.png` | sama (TC-DEV-02) | Perangkat ditutup dan heartbeat terakhir dimundurkan 3 menit: status "Offline" (batas 2 menit) dengan waktu terakhir aktif |
| `04-log-audit.png` | sama (TC-DEV-03) | Log audit Super Admin memuat "Perangkat Info Point di-pairing", "Info Point dimuat ulang", dan "Perangkat Info Point dicabut" untuk Info Point Lobi |

Banner merah "URL Info Point belum bisa dibuat…" di gambar 01–03 karena URL publik Visitor tidak
diisi di fixture; Salin URL dan Preview karena itu nonaktif.

Test kedua (TC-SEC-77): Editor tidak melihat aksi perangkat. Hasil saat bukti dibuat: E2E 2/2 tiga
kali, T-009a dua kali, regresi Info Point 29/29, pgTAP 1771/1771.

## Temuan dari pemeriksaan gambar (2026-12-16)

- Gambar 04 diambil **sebelum** pencarian kode Info Point diterapkan: kolom cari dan chip filter
  sudah berisi kode, tetapi tabel masih menampilkan halaman lama (baris Masuk, Data dihapus venue
  lain, konektor). Diperiksa ulang dengan Supabase lokal: pencarian bekerja (123 baris menjadi 4
  baris milik Info Point Lobi). Spec kini menunggu sampai semua baris tabel milik Info Point itu
  sebelum memotret. Perubahan spec ini **belum dijalankan sampai lulus** dan gambar 04 belum dibuat
  ulang.
