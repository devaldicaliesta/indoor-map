# Bukti T-561a · Pairing: data, RPC, sisi perangkat

Tanggal 2026-12-01, Supabase lokal (`pnpm db:reset`), Info Point potret 1080 × 1920 layar sentuh.
Venue fixture `fullVenue` (Gedung Utama, Info Point Lobi). Gambar diperiksa 2026-12-16.

| Berkas | Spec | Isi |
| --- | --- | --- |
| `01-layar-pairing.png` | `e2e/tests/visitor/f2/T-561a-info-point-pairing.spec.ts` (TC-DEV-01) | Venue mewajibkan pairing: URL Info Point membuka layar **Pairing perangkat** penuh dengan petunjuk (kode dari Admin, berlaku 10 menit, sekali pakai) dan keyboard layar; peta belum dimuat |
| `02-kode-salah.png` | sama | Kode `ABCD-EFGH` ditolak: "Kode pairing salah atau sudah kedaluwarsa. Minta kode baru di Admin." Kolom bertanda galat, layar tetap di pairing |
| `03-info-point-terbuka.png` | sama | Kode sah dari RPC: Info Point terbuka (peta Gedung Utama GF, "Anda di sini: Info Point Lobi", chip kategori, Cara pakai, ID/EN). Heartbeat tercatat di database |
| `04-dicabut-kembali-pairing.png` | sama | Setelah Admin mencabut perangkat, heartbeat berikutnya mengembalikan layar ke pairing; token lama tidak lagi membuka peta |

Di antara gambar 03 dan 04 spec juga memeriksa muat ulang jarak jauh: `request_info_point_reload`
membuat perangkat memuat ulang halaman (penanda di `window` hilang).

Hasil: E2E 3/3, regresi Info Point 19/19, pgTAP `info_point_devices` 30 per role (seluruh pgTAP
1771/1771), domain 3, integrasi 2.

## Temuan dari pemeriksaan gambar (belum diperbaiki)

- Keyboard layar pairing menampilkan tombol 0, 1, O, I, dan L padahal kode tidak pernah memuat
  karakter itu. Tidak berbahaya (kode berisi karakter itu langsung ditolak), tetapi bisa disembunyikan
  agar teknisi tidak salah ketik.
- Formulir pairing tidak di tengah secara horizontal di layar 1080 px (tepi kiri ±100 px, kanan
  ±260 px).
