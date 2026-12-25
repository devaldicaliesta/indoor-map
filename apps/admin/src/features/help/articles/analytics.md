# Analitik

Analitik menunjukkan pemakaian peta oleh pengunjung venue ini. Datanya anonim (tanpa alamat IP,
identitas, atau perangkat pengunjung) dan tetap tersimpan di server ini.

## Membaca analitik

1. Pilih **periode**: rentang hari terakhir, dihitung dalam zona waktu venue.
2. **Ringkasan**: kunjungan, pencarian, lokasi dibuka, dan rute dihitung, dengan tren harian dan
   perubahannya dibanding periode sebelumnya yang sama panjang ("baru" bila periode itu nol).
3. **Peringkat**: lokasi dan pencarian teratas, pemakaian per Info Point dan QR, serta sumber,
   bahasa, dan perangkat. Tiga yang terakhir menghitung semua aktivitas (kunjungan, pencarian, lokasi
   dibuka, dan rute), jadi jumlahnya lebih besar dari angka kunjungan.

**Pencarian tanpa hasil** menunjukkan kata yang dicari pengunjung tetapi tidak ditemukan. Tambahkan
kata itu sebagai nama atau alias [lokasi](/help/locations).

## Export

Unduh periode yang dipilih sebagai CSV untuk diolah lagi, atau PDF untuk laporan.

## Kinerja lokasi

Tab **Kinerja lokasi** memuat setiap lokasi di peta terbit: berapa kali dibuka, berapa kali dituju
rute, totalnya, dan perubahan dibanding periode sebelumnya. Lokasi yang tidak dibuka dan tidak
dituju sama sekali ikut tampil, jadi pengelola bisa melihat lokasi yang sulit ditemukan atau kurang
diminati. Export CSV (perubahan dalam persen) atau PDF cocok untuk laporan ke manajemen atau ke
pengelola lokasi. Lokasi yang sudah dihapus dari peta tidak dilaporkan.

## Keramaian

Tab **Keramaian** menunjukkan bagian venue yang paling diminati. Angkanya **berdasarkan pencarian
dan rute di peta, bukan jumlah orang**: satu pengunjung bisa mencari beberapa kali, dan pengunjung
yang tidak membuka peta tidak terhitung.

1. Pilih **periode** dan **gedung**, lalu ganti lantai di kanan peta. Lantai bertanda punya data.
2. **Peta keramaian**: garis makin tebal dan gelap berarti ruas jalur makin sering dilewati rute;
   lingkaran menunjukkan minat ke tempat (dibuka ditambah rute ke sana). Arahkan kursor untuk
   angkanya.
3. **Tabel** berisi angka yang sama untuk lantai yang tampil. Tempat atau ruas yang sudah dihapus
   sejak data tercatat tidak digambar; hitungannya muncul di baris **di luar peta saat ini**.
4. **Jam sibuk**: aktivitas per hari dan jam dalam zona waktu venue, dengan jam puncaknya.

Angka di bawah **ambang anonimitas** (bawaan 5) tidak ditampilkan dan tidak diekspor, agar
pengunjung tidak bisa ditebak dari hitungan kecil. Super Admin mengubah ambang ini di
[Pengaturan](/help/settings), tab Sistem. Export CSV dan PDF dari tab ini memuat angka yang sama
dengan layar beserta catatan bahwa angkanya bukan jumlah orang.

Tab ini perlu fitur lisensi **Data keramaian**; tanpa fitur itu tab tampil terkunci.

> Pencatatan analitik bisa dimatikan di [Pengaturan](/help/settings), tab Sistem.
