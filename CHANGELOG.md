# Catatan rilis PanduArah

Perubahan di setiap versi PanduArah, ditulis untuk pengelola gedung. Versi terpasang dan catatan
rilisnya juga tampil di Admin → **Kesehatan sistem**. Cara memperbarui ada di `README.md` paket
instalasi (bagian Pembaruan); masa dukungan setiap versi mengikuti kebijakan dukungan versi
yang dirujuk syarat layanan.

Format nomor versi: **TAHUN.MINOR.PATCH**. MINOR naik untuk rilis rutin berisi fitur baru, PATCH
naik untuk perbaikan dan pembaruan keamanan tanpa fitur baru.

## 2026.1.0 · 2026-12-15

- Rilis pertama dengan penomoran versi baru. Isinya mencakup semua fitur yang sudah dipasang
  sebelumnya: peta 2D/3D, pencarian, rute antarlantai, Info Point, dan Admin.
- Halaman Kesehatan sistem kini menampilkan catatan rilis versi yang terpasang.
- Penanda "Demo" untuk server demonstrasi vendor; tidak tampil di server Anda.
- Masa simpan statistik pengunjung bisa diatur sendiri di Pengaturan → Sistem, dan pemberitahuan
  privasi pengunjung tersedia dalam bahasa Indonesia dan Inggris.
- Log audit mencatat setiap perubahan data beserta nilai sebelum dan sesudahnya, dan bisa diunduh
  sebagai CSV.
