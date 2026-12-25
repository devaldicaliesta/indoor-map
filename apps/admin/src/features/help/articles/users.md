# Pengguna

Pengguna adalah akun yang bisa masuk ke Admin. Role menentukan menu dan tombol yang tersedia;
server tetap menolak aksi di luar role, apa pun yang tampil di layar.

## Role

- **Super Admin**: seluruh instalasi, termasuk pengguna, lisensi, dan pengaturan sistem.
- **Admin**: semua isi venue, termasuk publish.
- **Editor**: peta, lokasi, media, event, dan titik asal; bisa memvalidasi tetapi tidak menerbitkan.
- **Operator**: penutupan sementara.
- **Viewer**: hanya melihat.

## Menambah pengguna

1. Tekan **Tambah pengguna**.
2. Isi email dan pilih role.
3. Pengguna menerima email undangan untuk membuat password sendiri.

## Hak akses per modul

Di dalam batas role, modul yang boleh diubah bisa dibatasi, misalnya Editor yang hanya mengurus
Lokasi. Modul lain tetap bisa dilihat.

## Menonaktifkan dan data akun

Pengguna yang tidak bertugas lagi cukup dinonaktifkan; datanya tetap tersimpan. Menu data akun
menyediakan ekspor data akun dan reset verifikasi dua langkah.

## Verifikasi dua langkah

Pengguna memasangnya di **Keamanan akun** (menu akun di kanan atas) dan menyimpan 10 kode cadangan.
Bila ponselnya hilang:

- **Masih punya kode cadangan:** pilih **Ponsel hilang? Pakai kode cadangan** saat masuk, buat
  password baru, lalu pasang aplikasi autentikator lagi.
- **Tidak punya kode cadangan:** Super Admin membuka menu akun itu dan memilih **Reset verifikasi dua
  langkah**. Pastikan dulu yang meminta memang pemiliknya. Pengguna lalu membuat password baru lewat
  **Lupa password?**, jadi pengiriman email harus berfungsi.

Dengan kedua cara itu password lama tidak berlaku lagi dan perangkat lain dikeluarkan. Akun SSO tidak
punya password di sini, jadi langsung masuk lewat SSO.
