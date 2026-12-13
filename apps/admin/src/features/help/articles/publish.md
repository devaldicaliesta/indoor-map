# Publish

Perubahan di Editor Peta dan Lokasi tersimpan sebagai **draft**. Pengunjung baru melihatnya
setelah draft diterbitkan di halaman ini. Penutupan dan event berlaku tanpa publish.

## Langkah publish

1. **Validasi**: memeriksa draft, misalnya unit yang tumpang tindih, kode unit ganda, atau graf
   jalur yang terputus. Error wajib diperbaiki; Peringatan boleh diterima.
2. **Ringkasan perubahan**: lihat apa saja yang berubah dibanding versi yang sedang dibaca
   pengunjung.
3. **Pratinjau**: coba draft di tampilan Visitor, termasuk cari lokasi dan rute.
4. **Terbitkan**: membuat versi baru yang langsung dibaca Visitor dan Info Point.

## Publish terjadwal

- **Jadwalkan** memilih tanggal dan jam terbit dalam zona waktu venue. Pada waktunya server
  memvalidasi draft saat itu dan menerbitkannya atas nama penjadwal.
- Bila draft punya Error validasi atau penjadwal sudah tidak berhak menerbitkan, publish dibatalkan.
  Penjadwal dan Admin venue menerima email, dan kegagalannya tercatat di Catatan audit.
- Satu venue punya paling banyak satu jadwal yang menunggu. **Batalkan jadwal** sebelum waktunya
  bila draft belum siap.

## Versi dan rollback

- **Versi published** adalah versi yang sedang dibaca pengunjung. Export mengunduhnya sebagai
  GeoJSON atau IMDF untuk GIS dan sistem lain.
- **Riwayat versi** memuat semua versi yang pernah terbit. Bila versi baru bermasalah,
  **Rollback** menerbitkan ulang versi lama.

## Akses dan berbagi

- **Publik**: siapa pun yang punya tautan bisa membuka peta. **Privat**: hanya pengguna yang masuk
  dan punya akses ke venue ini.
- Salin tautan langsung, kode embed peta, atau minimap satu lokasi untuk dipasang di website
  pengelola gedung.

> Editor bisa menjalankan validasi dan melihat jadwal; menerbitkan, menjadwalkan, dan rollback butuh
> role Admin atau Super Admin.
