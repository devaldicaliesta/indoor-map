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

1. Tekan **Undang pengguna**.
2. Isi email dan pilih role.
3. Pengguna menerima email undangan untuk membuat password sendiri.

## Hak akses per modul

Di dalam batas role, modul yang boleh diubah bisa dibatasi, misalnya Editor yang hanya mengurus
Lokasi. Modul lain tetap bisa dilihat.

## Menonaktifkan dan data akun

Pengguna yang tidak bertugas lagi cukup dinonaktifkan; datanya tetap tersimpan. Menu data akun
menyediakan ekspor data akun dan reset verifikasi dua langkah bila pengguna kehilangan perangkat.
