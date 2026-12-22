# F2.3 · Nilai jual utama — ringkasan rilis

## Alur gabungan

`tests/license/f2/F2.3-alur-gabungan.spec.ts`, dijalankan 2026-12-22 di Supabase lokal dengan layanan
`cad-converter`: lulus 3 kali berturut-turut tanpa retry. Di CI spec ini dilewati karena
`VITE_CAD_CONVERTER_URL` tidak diatur, sama seperti T-548.

| Berkas | Isi |
| --- | --- |
| `01-hasil-scan.png` | Editor men-scan denah unggahan: 8 ruang dan 18 dinding terdeteksi |
| `02-ruang-ikon-objek.png` | Ruang diimpor, fasilitas berikon pustaka (Apotek), dan satu objek 3D (bangku) |
| `03-visitor-event.png` | Event yang dibuat Admin di Radiologi tampil di Visitor |
| `04-visitor-rute-3d.png` | Rute dari event dengan estimasi waktu, dalam tampilan 3D |
| `05-cetak-papan.png`, `06-papan-pintu-barat.pdf` | Papan "Anda di sini" titik asal beserta QR-nya |
| `07-visitor-dari-qr.png` | Alamat QR di papan menghasilkan jarak dan waktu yang sama |
| `08-dasbor-analitik.png` | Pencarian, dua rute, dan satu pindaian QR tercatat |

Posisi denah, jalur, titik masuk, lokasi, dan titik asal disiapkan lewat API; layarnya diuji di
T-105, T-205, T-206, dan T-212. Yang diperiksa dari papan adalah alamat yang tercetak di bawah QR.

## Task

| Task | Status | Bukti |
| --- | --- | --- |
| T-544 | selesai | [T-544](../T-544/README.md) |
| T-548 | selesai | [T-548](../T-548/README.md) |
| T-552 | selesai | [T-552](../T-552/README.md) |
| T-553 | selesai | [T-553](../T-553/README.md) |
| T-554 | selesai | [T-554](../T-554/README.md) |
| T-571 | selesai | [T-571](../T-571/README.md) |
| T-572 | selesai | [T-572](../T-572/README.md) |
| T-573 | selesai | Gambar di [T-573](../T-573/), tanpa README |
| T-574 | selesai | [T-574](../T-574/README.md) |
| T-581 | selesai | [T-581](../T-581/README.md) |
| T-582 | selesai | [T-582](../T-582/README.md) |
| T-583 | selesai | [T-583](../T-583/README.md) |
| T-591 | selesai | [T-591](../T-591/README.md) |

## Temuan yang masih terbuka

- Di dasbor analitik, "Sumber kunjungan", "Bahasa", dan "Perangkat" menghitung semua aktivitas,
  bukan kunjungan: di gambar 08 kunjungannya 2, sedangkan jumlah sumbernya 8. Pertanyaannya ada di
  `docs/PROGRESS.md` (T-591).
- Deskripsi alur di `docs/22-F2-verifikasi-e2e.md` semula menyebut Editor mengunggah denah. Hak itu
  hanya milik Admin ke atas, jadi deskripsinya disesuaikan.
