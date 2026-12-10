# Materi pelatihan klien PanduArah (T-606)

Materi untuk pelatihan serah terima di lokasi klien atau daring. Satu modul per peran; setiap
modul punya panduan pelatih, video singkat, lembar ringkas satu halaman, dan butir di
[daftar periksa kelulusan](daftar-periksa-kelulusan.md) yang dilampirkan ke berita acara serah
terima (`docs/legal/berita-acara-instalasi.md`).

| Modul | Peserta | Durasi sesi | Video | Lembar ringkas |
| --- | --- | --- | --- | --- |
| [1 · Admin](modul-1-admin.md) | Super Admin, Admin | 90 menit | `video/modul-1-admin.webm` | [admin](lembar-ringkas/admin.md) |
| [2 · Editor](modul-2-editor.md) | Editor | 90 menit | `video/modul-2-editor.webm` | [editor](lembar-ringkas/editor.md) |
| [3 · Operator](modul-3-operator.md) | Operator (petugas lapangan) | 30 menit | `video/modul-3-operator.webm` | [operator](lembar-ringkas/operator.md) |
| [4 · Teknisi](modul-4-teknisi.md) | Teknisi/TI klien | 90 menit | `video/modul-4-teknisi.webm` | [teknisi](lembar-ringkas/teknisi.md) |

## Menyiapkan pelatihan

- **Latihan di server demo** (`docs/demo/README.md`), bukan di server produksi klien: setiap
  peserta boleh mengubah apa saja karena server demo kembali ke keadaan awal setiap malam (atau
  `demo.sh reset` sebelum sesi). Akun latihan per peran ada di tabel akun server demo.
- Modul Teknisi memakai VM uji milik klien atau vendor, bukan server produksi, karena latihannya
  memasang, memulihkan backup, dan memperbarui.
- Cetak lembar ringkas per peserta (PDF di paket rilis, folder `manual/`, atau buat sendiri, lihat
  di bawah) dan bawa daftar periksa kelulusan.
- Setelah pelatihan, peserta tetap punya: menu **Bantuan** dan **Tur halaman** di Admin, Manual
  Admin dan Manual Teknisi (PDF di paket rilis), video, dan lembar ringkas.

## Membuat ulang lembar ringkas dan video

Lembar ringkas PDF dibuat bersama manual PDF (`tools/manuals`, juga dipanggil
`deploy/build-release.sh`); setiap lembar diperiksa tepat satu halaman A4:

```sh
node tools/manuals/src/cli.ts --out deploy/out/manual
```

Video adalah rekaman layar aplikasi sungguhan dengan teks penjelasan di layar (tanpa suara),
direkam Playwright dari server demo yang sudah diisi data demo:

```sh
PELATIHAN_ADMIN_URL=https://demo-admin.panduarah.my.id \
PELATIHAN_VISITOR_URL=https://demo.panduarah.my.id \
PELATIHAN_PASSWORD=<password demo> \
PELATIHAN_VENUE_ID=<id venue Bandara Demo Nusantara> \
node tools/training-videos/src/cli.ts --out deploy/out/pelatihan
```

Perintah gagal bila ada video di luar 3–7 menit. Tambahkan `--cepat` untuk menguji naskah setelah
tampilan berubah (jeda dipersingkat, durasi tidak diperiksa); `--modul modul-3-operator` merekam
satu modul saja. Modul Operator membuat lalu mengakhiri satu penutupan lift dan membatalkan satu
penutupan terjadwal; modul Editor menggambar satu poligon lalu membatalkannya. Jalankan
`sudo ./demo.sh reset` sesudahnya bila ingin data demo bersih sebelum reset malam.

Video Teknisi diputar dari log terminal sungguhan (`tools/training-videos/terminal/`), diambil
dari server demo saat instalasi, backup, pemulihan, pembaruan, dan rollback; perbarui lognya bila
keluaran skrip `deploy/` berubah.
Rekam ulang setelah tampilan Admin berubah banyak (mis. tiap rilis MINOR). Video tidak disimpan di
repo karena ukurannya; simpan di arsip rilis vendor bersama paket.
