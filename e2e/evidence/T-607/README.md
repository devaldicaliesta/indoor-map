# Bukti T-607 · Uji beban dan kapasitas server

Tanggal 2026-12-11 dan 2026-12-12, paket instalasi `2026.12.0-rc.2`. Lingkungan, cara uji, dan analisis lengkap
ada di `docs/laporan-performa.md` bagian "Uji beban F2". Server dikunci ke 2 vCPU dan k6 ke 2 vCPU
lain di mesin yang sama (Intel Xeon 2,3 GHz, 15,7 GB RAM).

## Run k6 (`k6/<profil>/`)

Setiap folder berisi:

- `summary.json`: keluaran k6;
- `resources.txt`: CPU rata-rata dan puncak, RAM puncak per container, dan koneksi database
  puncak;
- `containers.txt`: jumlah restart;
- `ringkasan.txt`: jumlah request, gagal, dan p95 per jenis request.

CPU 100% = satu inti.

| Folder | Test case | Hasil |
| --- | --- | --- |
| `smoke` | TC-LOAD-01 | 0 gagal dari 272, dijalankan tepat setelah uji kelebihan beban (server pulih sendiri) |
| `normal` | TC-LOAD-02, 07, 08, 09 | 0 gagal dari 28.615; publish ulang di menit ke-5 selesai 1,35 s; database rata-rata 24% satu inti |
| `peak` | TC-LOAD-03, 09 | 1.000 pengunjung + 20 Admin: 0 gagal dari 70.497, 0 restart |
| `spike` | TC-LOAD-04 | 0 → 500 dalam 10 s: 0 gagal, CPU kembali normal dalam 15 s |
| `breakpoint-6000` | TC-LOAD-06 | 6.000 pengunjung: 3 gagal dari 317.534, p95 graf 0,9 s |
| `breakpoint-10000` | TC-LOAD-06 | CPU jenuh dari ±6.000; berhenti di ±7.500 saat p95 `latest.json` > 5 s |
| `overload` | TC-LOAD-15 | 10.000 dalam 30 s: 7.224 ditolak 503 `server_busy`, 0 respons 502/504, 0 restart, 12 koneksi putus (0,013%) |
| `integration` | TC-LOAD-11, 12, 13 | 2.000 lokasi lewat API, 10/10 webhook terkirim; 20 login bersamaan p95 1,5 s; tabel server p95 160 ms |
| `soak` | TC-LOAD-05 | 4 jam beban normal: 0 gagal dari 640.548, memori stabil (database naik karena cache berkas data, RSS Postgres 130 MiB), p95 akhir 118–119% acuan; rincian di `memori.txt` |
| `info-points` | TC-LOAD-10 | Beban normal + 50 Info Point berpasangan (2026-12-12): 0 gagal dari 30.047, 1.098 heartbeat dikenali, 50/50 online di menit ke-9 |
| `scan` | TC-LOAD-14 | Beban normal + 3 scan denah bersamaan (2026-12-12): 3/3 berhasil ±2,15 s, p95 jenis lain sama dengan run tanpa scan; rincian memori di `scan-bersamaan.txt` |
| `trial-sebelum` | TC-LOAD-16 | Form trial diserbu dari satu IP (2026-12-12): 40 permintaan dan 40 email lolos dalam 2 menit karena batas hanya di memori worker |
| `trial` | TC-LOAD-16 | Sesudah batas per IP di database (migrasi 0092): 10 lolos dalam 2 menit, honeypot 0 lolos, landing 0 gagal dari 833.924 (p95 14 ms) |
| `logins-sebelum` | TC-LOAD-13 | 20 Admin ber-2FA masuk sekaligus (2026-12-22, paket `2026.12.0-rc.5`): semua berhasil, terlama 4,3 s; GoTrue membuka 3.095 koneksi database baru, CPU database puncak 123% |
| `logins` | TC-LOAD-13 | Sesudah pool koneksi GoTrue dipertahankan (`deploy/compose.yml`): 3 run, semua berhasil, terlama 1,2 s; koneksi baru 29, CPU database puncak 9% |

Uji paket `2026.12.0-rc.5` dibangun dari commit 3c8ec59 dengan kunci lisensi uji, tanpa langkah
pembaruan paket OS di Dockerfile karena repositori Alpine tidak terjangkau dari sesi cloud. Image uji
itu tidak untuk rilis.

## Perilaku saat server sibuk (TC-LOAD-15)

| Berkas | Spec | Isi |
| --- | --- | --- |
| `01-admin-simpan-ditolak.png` | `e2e/tests/admin/f2/T-607-busy-server.spec.ts` | Simpan lokasi ditolak 503: pesan "Server sedang sibuk", deskripsi yang diketik tetap ada, lalu tersimpan saat dicoba lagi |
| `02-visitor-server-sibuk.png` | `e2e/tests/visitor/f2/T-607-busy-server.spec.ts` | Pengunjung baru: `latest.json` ditolak 503 berulang, Visitor mencoba lagi (≥ 6 kali dengan jeda bertahap) lalu menampilkan "Server sedang sibuk" dan Coba lagi; peta muncul setelah server pulih |
| `03-visitor-snapshot-tersimpan.png` | `tests/perf/specs/busy-server.perf.ts` | Pengunjung lama di paket instalasi (service worker aktif): `latest.json` dijawab 503, peta tetap tampil dari snapshot tersimpan |

Spec E2E dijalankan dengan Supabase lokal (`pnpm db:reset`): 2 lulus. Spec `busy-server.perf.ts`
dijalankan terhadap paket instalasi: 1 lulus.

## CPU per pengunjung baru (sebelum dan sesudah)

Diukur dengan 50 kunjungan berurutan langsung ke IP gateway. Setiap kunjungan memuat halaman,
bundel JS/CSS, `latest.json`, dan graf dengan `Accept-Encoding: gzip`. Selisih `cpuacct.usage`
container dibagi 50.

| | Gateway (`web`) | Storage |
| --- | --- | --- |
| Sebelum (rc.1: graf dan aset dikompresi setiap permintaan) | 162 ms | 83 ms |
| Sesudah (rc.2: graf `.gz` dari publish, aset dikompresi saat container mulai) | 30 ms | 47–57 ms |
