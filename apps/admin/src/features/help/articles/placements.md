# Iklan & Sponsor

Iklan dan sponsor dimasukkan staf venue atas nama pengiklan. Setiap iklan selalu tampil dengan
label **Iklan** atau **Sponsor**, **tanpa perlu publish**, setelah disetujui Admin dan selama
jadwalnya berlaku. Harga dan tagihan diatur di luar aplikasi.

## Tempat tayang

- **Banner Visitor**: satu banner yang tidak menutupi peta atau rute.
- **Sponsor di atas hasil pencarian**: satu sponsor per waktu; urutan hasil pencarian tidak
  berubah.
- **Lencana lokasi unggulan**: lencana pada lokasi yang dipilih.
- **Slide idle Info Point**: hanya saat Info Point tidak dipakai, tidak saat pengunjung
  bernavigasi.

## Menambah dan mengajukan iklan

1. Tekan **Tambah iklan**.
2. Pilih label dan tempat tayang, isi judul (ID/EN), nama pengiklan, dan jadwal (paling lama 1
   tahun).
3. Tambahkan gambar PNG, JPG, atau WebP, maksimal 2 MB, dari komputer atau lewat **Pilih dari
   pustaka media**; gambar pustaka disalin ke iklan saat disimpan. Tambahkan tautan `https://`
   bila perlu. Untuk **Lencana lokasi unggulan**, pilih minimal satu lokasi.
4. Tekan **Simpan dan ajukan**. Iklan menunggu persetujuan Admin; **Simpan draf** menyimpannya tanpa
   mengajukan.

Mengubah iklan yang sudah disetujui mengembalikannya ke antrean, dan iklan itu turun dari Visitor
sampai disetujui lagi.

## Mencari dan menyaring

Cari judul atau pengiklan, lalu saring per jenis, tempat tayang, status, atau tanggal. Saringan
tanggal menampilkan iklan yang jadwalnya bersinggungan dengan rentang itu, menurut zona waktu
venue.

## Menyetujui atau menolak

Admin dan Super Admin membuka tab **Menunggu persetujuan**, lalu menekan **Setujui**, atau
**Tolak** dengan alasan. Alasan penolakan terlihat oleh Editor di tabel dan di formulir. Setiap
persetujuan, penolakan, dan perubahan tercatat di Log audit.

## Laporan tayang dan klik

Tab **Laporan** menampilkan tayang dan klik setiap iklan dalam periode yang dipilih. Tab ini hanya
untuk peran yang boleh membuka Analitik; Editor tidak melihatnya.

- **Tayang**: iklan tampil di Visitor, dihitung sekali per iklan untuk setiap kunjungan (satu tab
  browser), walau halaman dimuat ulang. Di Info Point dihitung sekali setiap kali layar kembali
  idle.
- **Klik**: pengunjung mengetuk iklan, misalnya **Lihat lokasi**, **Kunjungi situs**, baris sponsor,
  atau lokasi unggulan. Setiap ketukan dihitung.
- **Di bawah ambang**: jumlahnya terlalu kecil untuk ditampilkan agar pengunjung tetap anonim, atau
  memang belum ada. Ambang bawaan 5, diatur Super Admin di Pengaturan → Sistem.

Pengunjung yang menolak statistik tidak dihitung, dan angka hanya bertambah selama analitik aktif,
jadi angka sebenarnya bisa lebih tinggi. Iklan yang dihapus tidak ikut tampil.

> Menu ini hanya tersedia bila paket lisensi memuat fitur Iklan & Sponsor. Lihat
> [Lisensi](/help/license).
