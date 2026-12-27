# Dasbor

Dasbor merangkum keadaan venue yang dipilih di bagian atas halaman. Angkanya dihitung langsung
dari data **draft** setiap kali halaman dibuka, jadi perubahan yang belum terbit ikut terhitung.

## Isi dasbor

- **Lokasi per status**: jumlah lokasi aktif, nonaktif, dan status lain. Klik salah satu angka
  untuk membuka tabel [Lokasi](/help/locations) yang sudah tersaring.
- **Kelengkapan data**: lokasi yang belum tertaut ke unit, dan unit peta yang belum punya lokasi.
  Keduanya perlu dilengkapi agar lokasi bisa dicari dan dirutekan di Visitor.
- **Validasi publish**: jumlah Error dan Peringatan dari validasi yang sama dengan halaman
  [Publish](/help/publish). Error harus diperbaiki sebelum draft bisa terbit.
- **Okupansi ruang**: jumlah unit dan luas (m²) yang terisi, kosong, dan dalam renovasi per
  gedung dan per lantai, beserta daftar unit yang tidak terisi. Berbeda dari bagian lain, angka
  ini dihitung dari **versi terbit terakhir**. Unit dihitung terisi bila dipakai minimal satu
  lokasi (termasuk lokasi segera buka dan nonaktif sementara); okupansi adalah luas terisi dibagi
  luas semua unit. Tombol **Export CSV** dan **Export PDF** mengunduh tabel dan daftar unit itu
  untuk laporan pengelola gedung.

## Memakai dasbor

1. Pilih venue di pemilih venue di bagian atas.
2. Periksa kelengkapan data dan validasi.
3. Klik angka yang perlu ditindaklanjuti untuk langsung menuju halamannya.

> Dasbor hanya membaca data. Semua role yang punya akses ke venue bisa membukanya.
