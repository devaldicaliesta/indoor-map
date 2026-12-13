# T-607 · Uji beban dan kapasitas server — bukti

Uji manual (M) di lingkungan cloud, 2026-12-13. Paket instalasi `2026.1.0-rc.2` dibangun
`deploy/build-release.sh` dari branch ini dan dipasang lewat `upgrade.sh` di atas instalasi uji
T-605 (HTTPS `internal`, domain `*.panduarah.test` → 127.0.0.1; upgrade 40 detik). Data uji:
`pnpm --filter @indoor/perf exec playwright test --project=seed` (venue besar 10 lantai, 2.000 fitur, graf 20.000 edge).

Container instalasi dikunci ke 2 vCPU (`docker update --cpuset-cpus 0-1`); k6 berjalan di dua
inti lain lewat `tests/perf/k6/run.sh` dengan `K6_DOCKER_ARGS="--cpuset-cpus 2-3"`.
`LOAD_INSECURE_TLS=1` hanya karena sertifikat CA internal instalasi uji.

Analisis dan perbaikan: `docs/laporan-performa.md` bagian Uji beban F2. Panduan ukuran server:
`deploy/README.md`.

## Berkas

- `ringkasan/<run>.json`: ringkasan k6 (`--summary-export`) per run.
- `stats/<run>.csv`: CPU, RAM per container dan koneksi database tiap 10 detik
  (`tests/perf/k6/stats.sh`).
- `per-menit.txt`: pengunjung, jumlah request, p95, dan persen gagal per menit untuk uji titik
  batas sebelum dan sesudah perbaikan, plus garis waktu pemulihan uji lonjakan.
- `kompresi-graf.txt`: pengukuran kompresi berkas graf di Caddy (sebelum/sesudah).

Run dengan akhiran `-after` dijalankan setelah perbaikan kompresi di `deploy/Caddyfile`, yang
dipasang di instalasi uji dengan `docker cp` lalu `docker restart` container `web`.

## Hasil

| Test case | Run | Hasil | Status |
| --- | --- | --- | --- |
| TC-LOAD-01 smoke | `smoke` (4 vCPU bersama) | 0/210 gagal, p95 116 ms | Lulus |
| TC-LOAD-02 normal | `normal-2v` (dan `normal`, 4 vCPU bersama) | 0/22.416 gagal; p95 API 19 ms, snapshot 150 ms, graf 466 ms | Lulus |
| TC-LOAD-03 puncak 1.000 | `peak-2v`, `peak-2v-after` | sebelum 1/68.236 gagal, sesudah 0/69.391; p95 graf 3,6 s → 1,3 s; tanpa restart | Lulus |
| TC-LOAD-04 lonjakan 0 → 500 | `spike-2v`, `spike-2v-after` | pengunjung lama 0 gagal, pulih ≤ 45 s; pengunjung baru 3,4% ditolak "sibuk" lalu dicoba ulang | Lulus, dengan catatan |
| TC-LOAD-05 ketahanan 4 jam | — | butuh server uji khusus | Ditunda (T-607b) |
| TC-LOAD-06 titik batas | `breakpoint-2v`, `breakpoint-2v-after` | ±1.300 → ±1.550 pengunjung bersamaan di 2 vCPU | Lulus |
| TC-LOAD-07 publish saat ramai | di tengah `normal-2v` | publish 2,6 s (v2), 0 request pengunjung gagal | Lulus |
| TC-LOAD-08 bacaan tiap menit | `normal-2v` | CPU database p95 53%, maks 62% satu inti | Lulus |
| TC-LOAD-09 analitik 1.000 pengunjung | `peak-2v-after` | 5.535/5.535 batch diterima, p95 228 ms | Lulus |
| TC-LOAD-10 Info Point | `normal-2v` (10 perangkat) | 0 gagal; 50 perangkat belum | Sebagian (T-607b) |
| TC-LOAD-11 tabel server | `normal-2v` (10 Admin) | p95 158 ms | Lulus |
| TC-LOAD-12 API upsert + webhook | — | belum ada skenario | Ditunda (T-607b) |
| TC-LOAD-13 login bersamaan | `login-2v` (20 Admin, email + password) | maks 1,58 s | Lulus; SSO/2FA ditunda |
| TC-LOAD-14 scan denah | — | belum ada skenario | Ditunda (T-607b) |
| TC-LOAD-15 kelebihan beban | `overload-2v`, `overload-2v-after` | 3.000 pengunjung: sesudah perbaikan 14% ditolak 503 "sibuk", 0 galat lain, beban ringan sesudahnya 0 gagal | Lulus |
| TC-LOAD-16 landing diserbu | — | situs vendor, belum ada skenario | Ditunda (T-607b) |
| TC-LOAD-17 pemantauan | — | belum dicek di halaman Kesehatan sistem saat beban | Ditunda (T-607b) |

Perilaku Visitor saat sibuk (coba ulang bertahap, snapshot tersimpan dari service worker) dan
Admin (simpan gagal tetap di antrean lalu dicoba ulang) dibuktikan dengan unit test
(`apps/visitor/src/app/query-client.test.ts`, `apps/admin/src/features/editor/store/auto-retry.test.ts`,
`packages/data/test/errors.test.ts`) dan pemeriksaan `sw.js` hasil build; uji browser saat
server sibuk menyusul di T-607b.

Perbaikan analitik dan 544 dipasang di instalasi uji dengan `docker cp` sebelum run
`overload-2v-after`; rilis berikutnya membawanya di image.
