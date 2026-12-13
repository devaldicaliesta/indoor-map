# Editor Peta

Editor Peta adalah tempat menggambar peta setiap lantai: unit, koridor, dinding, pintu, fasilitas,
serta graf jalur yang dipakai untuk menghitung rute. Setiap perubahan tersimpan otomatis sebagai
**draft**; pengunjung baru melihatnya setelah [Publish](/help/publish).

## Memilih lantai

Pilih gedung (atau Area Luar) dan lantai di bilah atas. Satu lantai hanya bisa disunting satu
orang dalam satu waktu; orang lain melihat lantai itu dalam mode baca sampai kunci dilepas.
Tampilkan **lantai acuan** sebagai bayangan agar tangga, lift, dan dinding antarlantai sejajar.

## Alat gambar

- **Pilih (V)**: klik fitur untuk memilih dan mengubah bentuknya. Shift+klik memilih beberapa
  fitur untuk digeser, diputar, atau dihapus bersama.
- **Poligon (P)**: unit, koridor, dan area.
- **Garis (L)**: dinding.
- **Titik (T)**: pintu dan fasilitas.
- **Jalur (J)**: garis yang dilalui rute pengunjung.
- **Konektor (K)**: penghubung antarlantai, yaitu lift, eskalator, tangga, dan pintu gedung.

Esc membatalkan gambar yang belum selesai, Ctrl+Z mengurungkan. Titik menempel (snap) ke vertex,
tepi, dan sudut siku fitur lain; tahan Alt untuk mematikannya sementara.

## Scan denah

**Scan denah** mendeteksi dinding dan ruang dari gambar denah lantai, lalu Anda memilih hasil
yang dimasukkan sebagai fitur. Periksa dan rapikan hasilnya sebelum publish.

Bila denah aktif berasal dari DXF, pilih sumber **Vektor DXF** untuk mengambil garis aslinya:
centang layer dinding (layer bernama dinding/wall dicentang otomatis) dan, bila ada, layer ruang
berisi polyline tertutup. Tanpa layer ruang, ruang dicari dari daerah yang tertutup dinding.
Hasilnya ditempatkan lewat georeferensi denah dan diimpor sebagai draft yang bisa dirapikan.

## Properti

Pilih satu fitur untuk mengisi jenis, kode unit, tinggi 3D, dan [lokasi](/help/locations) yang
ditautkan. Kode unit yang ganda menjadi temuan validasi.

Centang **Landmark** pada fitur bernama yang mudah dikenali pengunjung (atrium, air mancur,
loket). Belokan rute dalam 10 m dari fitur itu menyebut namanya, misalnya "Belok kiri setelah
Atrium Utama". Penanda berjenis landmark selalu disebut bila bernama. Kalimatnya diatur di
[Pengaturan](/help/settings) → Instruksi, template "Tambahan landmark".

Unit dan fasilitas punya bagian **Label di peta**. Saat label bertabrakan, yang kalah
disembunyikan pada zoom itu. **Prioritas** Tinggi membuat nama tetap tampil, Rendah membuatnya
mengalah; label pilihan pengunjung dan ikon fasilitas keselamatan tetap didahulukan. **Posisi
nama** (unit) meletakkan nama di tengah atau di sisi ikon kategorinya, dan **Tampil mulai** /
**Hilang mulai** membatasi zoom tempat label terlihat. Perubahan tampil di Visitor setelah
publish.

Untuk booth, pop-up, atau panggung acara, isi **Tampil sementara** (jam dinding venue). Setelah
dipublish sekali, Visitor dan Info Point menampilkan fitur itu hanya di antara waktu mulai dan
selesai, lalu menyembunyikannya sendiri tanpa publish ulang. Kosongkan keduanya agar fitur
selalu tampil.

## Memeriksa sebelum publish

- Tab **Titik masuk** menunjukkan unit yang pintunya belum terhubung ke jalur.
- Tab **Uji rute** menghitung rute antara dua tempat seperti di Visitor.
- Temuan validasi geometri tampil di bilah bawah; klik untuk menuju fiturnya.
- **Export** menyiapkan peta lantai untuk dicetak.

> Menggambar peta butuh izin Peta, dan menggambar jalur butuh izin Rute. Role Viewer dan
> Operator hanya bisa melihat.
