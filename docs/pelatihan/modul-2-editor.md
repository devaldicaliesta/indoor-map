# Modul 2 · Editor

**Peserta:** Editor (penggambar peta dan pengisi data lokasi). **Durasi:** 90 menit.
**Video:** `modul-2-editor.webm`. **Lembar ringkas:** [editor](lembar-ringkas/editor.md).

## Tujuan

Setelah modul ini peserta bisa:

1. menggambar unit, dinding, pintu, dan jalur di **Editor Peta**, termasuk lift/tangga antarlantai;
2. mengisi dan meng-import lokasi, kategori, dan jam buka;
3. memeriksa hasilnya dengan uji rute dan validasi sebelum diserahkan ke Admin untuk publish.

Editor tidak bisa menerbitkan; publish dilakukan Admin (Modul 1).

## Persiapan

- Server demo: masuk sebagai **Editor** (`budi.santoso@panduarah.example`).
- Venue latihan dengan satu lantai berdenah (dibuat di Modul 1, atau minta Admin membuatnya).
- Berkas contoh untuk import: unduh template dari menu **Lokasi**.

## Materi

| Menit | Bagian | Isi | Bantuan |
| --- | --- | --- | --- |
| 0–10 | Pengenalan | Draft; satu lantai disunting satu orang dalam satu waktu (yang lain mode baca); lantai acuan | Editor Peta |
| 10–40 | Menggambar | Pilih lantai; alat Pilih (V), Poligon (P), Garis (L), Titik (T); snap ke vertex dan sudut (Alt mematikan); Esc, Ctrl+Z; **Scan denah** mendeteksi dinding dan ruang dari denah lantai (denah gambar atau DXF diunggah Admin, Modul 1); properti dan kode unit | Editor Peta |
| 40–55 | Jalur dan konektor | Jalur (J) yang dilalui rute, Konektor (K) lift/eskalator/tangga/pintu gedung, aturan jalur (satu arah, jam buka); tab **Titik masuk** (pintu belum terhubung) dan **Uji rute** | Editor Peta |
| 55–75 | Lokasi | **Lokasi** → Tambah lokasi (nama, tipe, status, kategori, jam buka) → tautkan ke unit; alias pencarian; **Import** CSV/Excel dari template dan edit massal | Lokasi |
| 75–85 | Media, event, titik asal | **Media** (logo, foto), **Event & Promo**, **Titik Asal** (QR per lokasi, Info Point) | Media, Event & Promo, Titik Asal |
| 85–90 | Penutup | **Publish** → Validasi untuk memeriksa sendiri (tanpa terbit); daftar periksa kelulusan | Publish |

## Latihan

1. Di lantai latihan gambar tiga unit bersebelahan dan satu koridor; pastikan kode unit terisi.
2. Tambahkan jalur koridor dan satu lift ke lantai lain; jalankan uji rute antarunit beda lantai.
3. Tambahkan dua lokasi lewat formulir dan sepuluh lewat Import; tautkan ke unit.
4. Beri alias "rontgen" pada satu lokasi; cari di pratinjau Visitor.
5. Jalankan **Validasi** di Publish dan perbaiki semua Error yang muncul.

## Kuis (lisan)

1. Teman sedang mengedit lantai yang sama. Apa yang terjadi? *(Lantai Anda dalam mode baca
   sampai kuncinya dilepas.)*
2. Rute tidak ditemukan antara dua lokasi. Apa yang diperiksa? *(Tab Titik masuk: pintu unit
   tersambung ke jalur; konektor antarlantai; aturan jalur.)*
3. Bagaimana memasukkan 300 lokasi sekaligus? *(Import CSV/Excel dari template di Lokasi.)*
4. Lokasi sudah benar tetapi belum tampil di HP. Mengapa? *(Belum dipublish Admin.)*
5. Pengunjung mencari "rontgen" tetapi lokasinya bernama "Radiologi". Apa yang ditambahkan?
   *(Alias "rontgen" pada lokasi Radiologi.)*
