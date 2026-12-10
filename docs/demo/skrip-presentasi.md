# Skrip presentasi 15 menit

Untuk tim sales, di server demo (`docs/demo/README.md`). Pilih **satu venue sesuai industri calon
klien** sebagai venue utama; contoh di bawah memakai RS Demo Harapan. Siapkan sebelum mulai:

- laptop: Admin terbuka, sudah masuk sebagai **Admin** (`rina.wijayanti@panduarah.example`);
- HP: Visitor venue utama terbuka (`/v/demo`), atau QR-nya siap dipindai calon klien;
- layar besar/tab kedua: Info Point venue utama (Admin → Titik Asal → tab **Info Point** → ⋯ →
  **Preview**).

Demo boleh diubah apa saja: semua kembali ke keadaan awal malam ini. Bila perlu bersih sebelum
presentasi berikutnya, minta admin server menjalankan `demo.sh reset` (±30 detik).

## 0:00–1:30 · Masalah dan janji

- "Pengunjung tersesat, petugas informasi ditanya hal yang sama berulang-ulang, papan petunjuk
  mahal diganti."
- PanduArah: peta dan petunjuk arah di dalam gedung, di HP pengunjung tanpa unduh aplikasi, di
  layar Info Point, dan dikelola sendiri lewat Admin. Dipasang di server klien (on-premise).

## 1:30–5:30 · Visitor di HP (pengunjung)

1. Pindai QR / buka `/v/demo`. Tunjukkan peta 2D, ganti lantai, lalu **3D**.
2. Cari **"rontgen"** → muncul **Radiologi** (alias: pengunjung tidak perlu tahu istilah resmi).
   Cari **"IGD"** → jam buka "Buka 24 jam".
3. Buka lokasi → **Rute** dari Lobi Utama ke lokasi di lantai lain. Tunjukkan langkah per
   langkah, pergantian lantai lewat lift, dan pilihan **rute kursi roda**.
4. Ganti bahasa **ID/EN**. Sebutkan: tidak perlu login, tidak perlu unduh aplikasi.
5. Industri lain (ganti di alamat): mal `/v/demo-mal` (cari "kopi"), kampus `/v/demo-kampus`
   (beberapa gedung + area luar), bandara `/v/demo-bandara`, pabrik `/v/demo-pabrik` (APAR, pintu
   darurat), perkantoran `/v/demo-kantor`, event `/v/demo-konser`.

## 5:30–7:30 · Info Point (layar di lobi)

1. Layar Info Point: "Anda di sini" sudah tertanam, kategori dan fasilitas langsung bisa disentuh.
2. Pilih tujuan → rute dari titik layar. Tunjukkan **Mode aksesibilitas** (tampilan diturunkan
   untuk pengguna kursi roda).
3. Diamkan: layar kembali ke awal sendiri (reset saat idle), siap untuk pengunjung berikutnya.

## 7:30–13:00 · Admin (pengelola gedung)

1. **Dasbor** dan **Venue**: semua gedung dan lantai venue dalam satu tempat.
2. **Lokasi**: ubah jam buka atau nama satu lokasi, lalu tunjukkan bahwa Visitor **belum**
   berubah (masih draft).
3. **Editor Peta**: pilih unit, tunjukkan denah, jalur, lift/tangga. Tidak perlu diedit panjang.
4. **Penutupan**: tutup satu lift atau ruangan sementara → rute Visitor otomatis memutar.
5. **Publish**: validasi otomatis, catatan rilis, **Publish**. Buka ulang Visitor di HP: perubahan
   langkah 2 muncul. Tunjukkan **Riwayat publish** dan bahwa rollback satu klik.
6. **Titik Asal**: QR per lokasi (lobi, parkir) supaya rute langsung dimulai dari tempat pengunjung
   berdiri.
7. Keluar, masuk sebagai **Super Admin** (tab kedua lebih cepat). **Pengguna**: role Super Admin,
   Admin, Editor, Operator, Viewer; tunjukkan **Log audit** (siapa mengubah apa). Menu Pengguna,
   Lisensi, dan Kesehatan sistem hanya ada untuk Super Admin.

Bila calon klien ingin mencoba sendiri, beri akun role yang sesuai (tabel akun di
`docs/demo/README.md`): Editor menyunting peta tetapi tidak bisa publish, Operator hanya
penutupan, Viewer hanya melihat.

## 13:00–15:00 · Pemasangan, lisensi, dan langkah berikutnya

- On-premise di server klien (Docker, juga Windows lewat VM), data tidak keluar dari jaringan
  klien; backup harian dan pembaruan satu perintah.
- Lisensi berlangganan per instalasi; halaman **Lisensi** (Super Admin) menunjukkan kuota dan
  masa berlaku.
- Denah dari CAD (DXF) bisa diimpor sebagai dasar peta.
- Langkah berikutnya: trial 17 hari di **panduarah.my.id**, atau pilot di satu gedung klien.

## Pertanyaan yang sering muncul

| Pertanyaan | Jawaban singkat |
| --- | --- |
| Butuh internet? | Tidak untuk operasional; Visitor dan Info Point berjalan di jaringan klien. |
| Akurasi posisi? | Posisi dari titik asal (QR/Info Point) yang dipilih pengunjung, bukan GPS. |
| Siapa yang menggambar peta? | Tim klien lewat Editor Peta, atau vendor saat implementasi dari denah CAD. |
| Data pengunjung? | Analitik anonim, mati secara bawaan, tanpa IP atau identitas. |
