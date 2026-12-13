# Bukti T-595d · Vendor Portal: riwayat check-in instalasi dan unduh rilis

Gambar dibuat ulang 2026-12-12 dengan Supabase lokal, dasbor vendor dan Admin di desktop
1440 × 900. Check-in dikirim ke endpoint vendor seperti instalasi sungguhan, dengan IP dokumentasi
(`192.0.2.x`, `198.51.100.x`).
Spec: `e2e/tests/vendor/T-595d-checkin-releases.spec.ts` (gambar 01–03) dan
`e2e/tests/license/T-595d-checkin.spec.ts` (gambar 04–05), masing-masing 1 lulus.

| Berkas | Isi |
| --- | --- |
| `01-rilis.png` | Tab Rilis: dua versi, yang terbaru diberi label "Terbaru"; tanggal, pengunggah, catatan, SHA-256 dengan tombol salin, tombol Unduh dan Hapus per versi |
| `02-instalasi-tertinggal.png` | Instalasi yang check-in dengan versi 1.1.0: kolom Check-in terakhir menandai "Versi … tertinggal" dan menyebut rilis terbaru 1.2.0 |
| `03-riwayat-check-in.png` | Dialog Check-in: 50 check-in terakhir (di sini satu) dengan waktu, versi, dan alamat IP |
| `04-check-in-instalasi.png` | Admin klien yang lisensinya terbit dari portal menjalankan check-in sungguhan; portal mencatatnya (versi "Tidak dilaporkan" karena server dev tidak membawa nomor versi paket) |
| `05-admin-dicabut.png` | Setelah vendor mencabut lisensi, check-in berikutnya dijawab `revoked`: Admin klien langsung ke halaman Aktivasi dengan "Lisensi dicabut vendor. Hubungi vendor lalu pasang lisensi baru." |

Perbaikan spec: gambar kini diambil dengan animasi dituntaskan dulu (`animations: 'disabled'`).
