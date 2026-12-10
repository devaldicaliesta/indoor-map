# Lembar ringkas · Admin

Untuk Super Admin dan Admin. Bantuan lengkap: menu **Bantuan** di kaki sidebar; **Tur halaman** di
setiap halaman.

## Alur kerja peta

1. **Venue** → gedung → **Lantai** → unggah denah → **Tempatkan di peta**.
2. **Editor Peta** dan **Lokasi**: Editor menggambar dan mengisi (draft).
3. **Publish** → Validasi → Ringkasan perubahan → Pratinjau → **Terbitkan** dengan catatan.
4. Pengunjung melihat versi terbit. Salah? **Riwayat publish** → rollback.

## Role

| Role | Boleh |
| --- | --- |
| Super Admin | Semua, termasuk Pengguna, Lisensi, Kesehatan sistem, Integrasi |
| Admin | Venue, peta, lokasi, penutupan, publish, pengaturan venue, analitik |
| Editor | Gambar peta dan isi lokasi, media, event, titik asal; tidak bisa publish |
| Operator | Penutupan saja (bisa dari HP) |
| Viewer | Melihat saja |

## Tugas rutin

| Kapan | Apa | Di mana |
| --- | --- | --- |
| Ada pegawai baru/keluar | Undang atau nonaktifkan | Pengguna |
| Setelah perubahan peta | Validasi lalu terbitkan | Publish |
| Mingguan | Periksa peringatan merah | Kesehatan sistem |
| Bulanan | Pencarian tanpa hasil → tambah alias | Analitik, Lokasi |
| 30 hari sebelum berakhir | Minta lisensi baru ke vendor | Lisensi |

## Ingat

- Perubahan belum tampil di HP? Belum **Terbitkan**.
- Error memblokir publish; Peringatan tidak.
- Penutupan lift/ruangan berlaku langsung, tanpa publish.
- Siapa mengubah apa: **Pengaturan → Catatan** (Super Admin).
