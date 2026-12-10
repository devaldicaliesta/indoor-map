# Integrasi

Integrasi menghubungkan PanduArah dengan sistem lain milik pengelola gedung. Sistem lain bisa
mengubah jam buka dan penutupan lewat **API**, dan menerima kabar perubahan lewat **webhook**.

## Kunci API

1. Tekan **Buat kunci** dan beri nama sistem pemakainya.
2. Pilih izin seperlunya, misalnya hanya mengubah jam buka.
3. Salin kunci: kunci hanya tampil sekali. Bila bocor, cabut dan buat yang baru.

Gunakan satu kunci per sistem agar mudah dicabut tanpa mengganggu sistem lain.

## Webhook

Webhook mengirim kabar ke alamat sistem lain saat terjadi publish, penutupan, atau perubahan
lokasi. Setiap kiriman ditandatangani (HMAC) dan dicoba ulang bila gagal. Log pengiriman mencatat
setiap kiriman beserta hasilnya.

## Dokumentasi API

Berikan alamat API dan dokumen OpenAPI di halaman ini kepada tim TI sistem klien.

> Menu ini hanya untuk Super Admin.
