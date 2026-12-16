# Bukti T-561b · Pairing: daftar perangkat di Admin

Gambar dibuat ulang 2026-12-16 (pertama 2026-12-02), Supabase lokal (`pnpm db:reset`), Admin di desktop 1440 × 900, perangkat Info
Point 1080 × 1920. Venue fixture `fullVenue`.

| Berkas | Spec | Isi |
| --- | --- | --- |
| `01-dialog-kode-pairing.png` | `e2e/tests/admin/f2/T-561b-info-point-devices.spec.ts` (TC-DEV-01) | Admin menyalakan **Wajib pairing** (toast "Info Point wajib di-pairing"), lalu dialog **Pairing perangkat Info Point Lobi** menampilkan kode sekali pakai `4ZBU-DUQ2` dan batas berlakunya, dengan tombol Buat kode baru |
| `02-perangkat-online.png` | sama (TC-DEV-01, TC-DEV-03) | Setelah perangkat memakai kode: kolom Perangkat "Online", terakhir aktif, peta v1; menu Aksi lain berisi Pairing perangkat, Muat ulang perangkat, Cabut perangkat, Hapus. Muat ulang dari menu ini sampai ke perangkat |
| `03-perangkat-offline.png` | sama (TC-DEV-02) | Perangkat ditutup dan heartbeat terakhir dimundurkan 3 menit: status "Offline" (batas 2 menit) dengan waktu terakhir aktif |
| `04-log-audit.png` | sama (TC-DEV-03) | Log audit Super Admin dicari dengan kode Info Point: 4 baris (1–4 dari 4), yaitu "Perangkat Info Point di-pairing" (Sistem), "Info Point dimuat ulang" dan "Perangkat Info Point dicabut" (Admin Lokal), serta Info Point dibuat |

Banner merah "URL Info Point belum bisa dibuat…" di gambar 01–03 karena URL publik Visitor tidak
diisi di fixture; Salin URL dan Preview karena itu nonaktif.

Test kedua (TC-SEC-77): Editor tidak melihat aksi perangkat. Hasil 2026-12-02: E2E 2/2 tiga kali, T-009a dua
kali, regresi Info Point 29/29, pgTAP 1771/1771. Hasil 2026-12-16 (spec diperbaiki): 2/2 lulus 3 run
beruntun tanpa retry.

## Temuan dari pemeriksaan gambar (2026-12-16, sudah diperbaiki)

Gambar 04 versi 2026-12-02 diambil sebelum pencarian kode diterapkan: kolom cari dan chip filter sudah
berisi kode, tetapi tabel masih menampilkan halaman lama. Pencariannya sendiri bekerja (123 baris
menjadi 4). Spec kini menunggu sampai setiap baris langsung tabel memuat nama Info Point sebelum
memotret (rincian "Lihat n perubahan" berisi tabel bersarang, jadi `tbody tr` biasa ikut
menghitungnya). Keempat gambar dibuat ulang dari satu run.
