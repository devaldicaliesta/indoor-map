# F2.6 · Monetisasi dan data keramaian — ringkasan rilis

## Alur gabungan

`tests/license/f2/F2.6-alur-gabungan.spec.ts`, dijalankan 2026-12-22 di Supabase lokal: lulus 3 kali
berturut-turut tanpa retry. Ambang anonimitas diatur 3 agar cukup tiga pengunjung uji.

| Gambar | Isi |
| --- | --- |
| `01-keramaian.png` | Tiga pengunjung merutekan ke Radiologi: peta dan tabel menunjukkan tempat 3 + 3 = 6 dan dua ruas masing-masing 3. Laboratorium (dibuka satu pengunjung) tidak tampil |
| `02-iklan-berlabel.png` | Iklan yang diajukan Editor dan disetujui Admin tampil berlabel di Visitor |
| `03-laporan-tayang.png` | Laporan setelah pengunjung keempat: tayang 3 menjadi 4 |

## Task

| Task | Status | Bukti |
| --- | --- | --- |
| T-621a, T-623a | selesai | Unit, pgTAP, dan integrasi (catatan di `docs/PROGRESS.md`); tanpa folder bukti |
| T-621b | selesai | [T-621b](../T-621b/README.md) |
| T-621c | selesai | [T-621c](../T-621c/README.md) |
| T-622 | selesai | [T-622](../T-622/README.md) |
| T-623b | selesai | [T-623b](../T-623b/README.md) |
| T-624a | selesai | [T-624a](../T-624a/README.md) |
| T-624b | selesai | [T-624b](../T-624b/README.md) |
| T-625a | review | [T-625a](../T-625a/README.md) |
| T-625b | review | [T-625b](../T-625b/README.md) |

## Gerbang yang masih terbuka

- Belum ada catatan uji paket instalasi (instal, upgrade, rollback) untuk rilis ini.
- Belum ada catatan uji beban smoke, normal, puncak, dan lonjakan untuk rilis ini. Skenario
  Visitor k6 sudah mengirim ruas rute, tetapi belum membaca iklan (`live_placements`, tiap menit
  per pengunjung) atau mengirim tayang iklan.
- Spec alur gabungan F2.1 s.d. F2.5 belum ditulis.
