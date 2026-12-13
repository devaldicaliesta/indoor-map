# Modul 1 · Admin

**Peserta:** Super Admin dan Admin (pengelola peta di pihak klien). **Durasi:** 90 menit.
**Video:** `modul-1-admin.webm`. **Lembar ringkas:** [admin](lembar-ringkas/admin.md).

## Tujuan

Setelah modul ini peserta bisa:

1. menyiapkan venue, gedung, dan lantai beserta denahnya;
2. mengundang pengguna dan memberi role yang tepat;
3. memeriksa, menerbitkan (publish), dan membatalkan (rollback) peta;
4. membaca status lisensi dan Kesehatan sistem, dan tahu kapan menghubungi vendor.

## Persiapan

- Server demo: masuk sebagai **Admin** (`rina.wijayanti@panduarah.example`); bagian Pengguna,
  Lisensi, dan Kesehatan sistem memakai akun **Super Admin** server demo.
- Siapkan satu denah gambar (PNG/JPG/PDF) milik klien untuk latihan bagian 1.

## Materi

| Menit | Bagian | Isi | Bantuan |
| --- | --- | --- | --- |
| 0–10 | Pengenalan | Admin vs Visitor vs Info Point; draft dan versi terbit; role (Super Admin, Admin, Editor, Operator, Viewer); menu **Bantuan** dan **Tur halaman** | Mulai cepat |
| 10–30 | Venue, gedung, lantai | **Venue** → tab Semua venue → tambah venue; tab **Gedung** → tambah gedung dan footprint, gedung default; **Lantai** → tambah lantai, unggah denah (gambar, PDF, atau DXF dengan pilihan layer), **Tempatkan di peta** (georeferensi, kalibrasi skala) | Venue |
| 30–45 | Pengguna | **Pengguna** → **Undang pengguna** (email + role); hak akses per modul; nonaktifkan, reset verifikasi dua langkah, ekspor/hapus data akun; **Pengaturan → Catatan** (log audit) | Pengguna |
| 45–65 | Publish | **Publish** → Validasi (Error memblokir, Peringatan tidak) → Ringkasan perubahan → Pratinjau → Terbitkan dengan catatan; **Riwayat publish** dan rollback; akses publik/privat | Publish |
| 65–75 | Pengaturan | Tab venue (tampilan, branding, bahasa); tab Sistem (URL publik Visitor, analitik dan masa simpan, verifikasi dua langkah per role) | Pengaturan |
| 75–85 | Lisensi dan kesehatan | **Lisensi**: masa berlaku, kuota, pasang lisensi baru; **Kesehatan sistem**: layanan, disk, sertifikat, backup, catatan rilis | Lisensi, Kesehatan sistem |
| 85–90 | Penutup | Kuis lisan dan daftar periksa kelulusan | — |

## Latihan

1. Buat venue "Latihan <nama peserta>" dengan satu gedung dan dua lantai; unggah denah dan
   tempatkan di peta.
2. Undang satu Editor dan satu Operator (email latihan), lalu nonaktifkan salah satunya. Temukan
   kedua peristiwa di **Pengaturan → Catatan** (Super Admin).
3. Di **RS Demo Harapan**: ubah jam buka satu lokasi, validasi, lihat ringkasan perubahan,
   pratinjau, lalu terbitkan dengan catatan rilis. Buka Visitor di HP: perubahan tampil.
4. Rollback ke versi sebelumnya, lalu terbitkan lagi versi terbaru.
5. (Super Admin) Sebutkan tanggal berakhir lisensi dan sisa kuota venue; temukan versi aplikasi
   dan backup terakhir di Kesehatan sistem.

## Kuis (lisan)

1. Perubahan lokasi sudah disimpan tetapi belum tampil di Visitor. Mengapa? *(Masih draft; perlu
   publish.)*
2. Role apa untuk petugas yang hanya menutup lift saat perawatan? *(Operator.)*
3. Validasi menampilkan Peringatan, bukan Error. Bisakah terbit? *(Bisa; Error yang memblokir.)*
4. Peta baru ternyata salah. Langkah tercepat? *(Rollback di Riwayat publish.)*
5. Banner lisensi berakhir 30 hari lagi muncul. Siapa yang dihubungi? *(Vendor, untuk lisensi
   baru; pasang di Lisensi.)*
