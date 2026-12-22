# F2.5 · Penyempurnaan — ringkasan rilis

## Alur gabungan

`tests/visitor/f2/F2.5-alur-gabungan.spec.ts`, dijalankan 2026-12-22 di Supabase lokal: lulus 3 kali
berturut-turut tanpa retry.

| Gambar | Isi |
| --- | --- |
| `01-lantai-diduplikasi.png` | L3 dibuat dari GF: 39 fitur disalin |
| `02-landmark-dan-area-temporer.png` | Jadwal tampil sementara di unit L3-A04 (landmark dipasang di Koridor utama) |
| `03-publish-terjadwal.png` | Draft menunggu jadwal; Visitor masih versi 1 tanpa L3 |
| `04-warna-kategori-dan-booth.png` | Setelah waktu terbit: tiga warna kategori dan Booth Pameran di L3 |
| `05-booth-berakhir.png` | Dua jam kemudian (jam palsu): booth hilang tanpa publish ulang |
| `06-rute-landmark.png` | "Belok kiri setelah Koridor utama" di langkah rute |

Waktu terbit dimajukan lewat SQL lalu fungsi pg_cron dipanggil langsung, sama seperti spec T-536.
Konektor, kategori, dan lokasi L3 diisi lewat repository, bukan lewat layar.

## Task

| Task | Status | Bukti |
| --- | --- | --- |
| T-533 | selesai | [T-533](../T-533/README.md) |
| T-534 | selesai | [T-534](../T-534/README.md) |
| T-536 | selesai | [T-536](../T-536/README.md) |
| T-541 | selesai | [T-541](../T-541/README.md) |
| T-542 | selesai | [T-542](../T-542/README.md) |
| T-543 | selesai | [T-543](../T-543/README.md) |
| T-545 | selesai | [T-545](../T-545/README.md) |
| T-546 | selesai | [T-546](../T-546/README.md) |
| T-547 | selesai | [T-547](../T-547/README.md) |
| T-549 | menunggu | Keputusan pemilik (pertanyaan terbuka di `docs/PROGRESS.md`) |
| T-563 | selesai | [T-563](../T-563/README.md) |

## Temuan dan gerbang yang masih terbuka

- Editor Peta di jendela lebih sempit dari ±1310 px kelebihan lebar 30 px (diukur di 1280 px): tepi
  kanan panel Properti terpotong sampai halaman digeser ke samping. Di 1366 px ke atas pas.
- Nama unit ikut disalin apa adanya saat duplikasi: kode menjadi L3-A04, nama tetap "GF-A04".
- T-549 belum dikerjakan.
- Belum ada catatan uji paket instalasi dan uji beban untuk rilis ini.
