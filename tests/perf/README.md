# Uji performa, beban, kompatibilitas, dan aksesibilitas (T-412)

Semua pengukuran memakai **paket instalasi** (`deploy/`), agar yang diukur adalah build produksi,
service worker, kompresi gateway, dan Supabase self-host yang sama dengan server klien. Hasil ada
di `results/`; ringkasan dan analisisnya di `docs/laporan-performa.md`.

## Persiapan

1. Pasang paket instalasi (lihat `deploy/README.md`), aktivasi lisensi, buat Super Admin.
2. Isi variabel lingkungan:

   ```sh
   export PERF_API_URL=https://api.<domain>   PERF_ADMIN_URL=https://admin.<domain>
   export PERF_VISITOR_URL=https://<domain>   PERF_ANON_KEY=<ANON_KEY dari .env folder instalasi>
   export PERF_EMAIL=<super admin>            PERF_PASSWORD=<password>
   # Instalasi dengan TLS_MODE=internal: NODE_TLS_REJECT_UNAUTHORIZED=0
   ```

3. Isi data uji (venue besar 10 lantai / 2.000 fitur / 20.000 edge, lantai padat 1.000 fitur,
   venue contoh kecil), lalu publish. Venue `Perf …` lama dihapus dulu:

   ```sh
   pnpm --filter @indoor/perf exec playwright test --project=seed
   ```

## Pengukuran

| Perintah | Isi |
| --- | --- |
| `playwright test specs/visitor.perf.ts` | Muat awal dan kunjungan ulang Visitor (4G dan Slow 4G, CPU 4×), rute antar-lantai terjauh |
| `playwright test specs/editor.perf.ts` | FPS editor di lantai 1.000 fitur dibanding lantai kosong |
| `playwright test specs/models.perf.ts` | FPS editor 3D di lantai 1.000 fitur dengan dan tanpa 200 objek 3D (T-571, turun ≤ 20%) |
| `playwright test specs/a11y.perf.ts` | Audit axe WCAG 2.1 AA di 15 halaman |
| `playwright test -c playwright.compat.config.ts` | Matriks Chromium/Edge, Firefox, WebKit/Safari, Android, iPhone |
| k6 (di bawah) | Uji beban per profil (smoke, normal, puncak, lonjakan, ketahanan, titik batas) |

`@axe-core/playwright` (MPL-2.0) adalah devDependency paket ini saja, hanya alat test, tidak ikut
produk atau paket instalasi (keputusan pemilik 2026-10-05).

Matriks browser butuh Firefox dan WebKit; jalankan di image Playwright resmi:

```sh
docker run --rm --network host --ipc=host -v "$PWD/../..:/repo" -w /repo/tests/perf \
  -e PERF_API_URL -e PERF_ANON_KEY -e PERF_ADMIN_URL -e PERF_VISITOR_URL -e PERF_EMAIL -e PERF_PASSWORD \
  mcr.microsoft.com/playwright:v1.65.1-noble npx playwright test -c playwright.compat.config.ts
```

## Uji beban (k6, T-607)

Skenario per jenis pengguna di `k6/scenarios/`, satu berkas profil per jenis uji di
`k6/profiles/` (target di `docs/16-test-case.md` §15.14, hasil di `docs/laporan-performa.md`
bagian "Uji beban F2"):

| Profil | Beban | Test case |
| --- | --- | --- |
| `smoke.js` | 10 pengunjung + 2 Admin, 1 menit | TC-LOAD-01 (setiap rilis) |
| `normal.js` | 200 pengunjung + 20 Admin + 10 Info Point, 10 menit | TC-LOAD-02, 08, 09, 10, 11 (setiap rilis) |
| `peak.js` | 1.000 pengunjung + 20 Admin, 10 menit | TC-LOAD-03 |
| `spike.js` | 20 pengunjung tetap + lonjakan 0 → 500 dalam 10 detik | TC-LOAD-04 |
| `soak.js` | beban normal, 4 jam | TC-LOAD-05 |
| `breakpoint.js` | pengunjung naik bertahap sampai gagal > 5% atau p95 > 5 dtk | TC-LOAD-06 |
| `overload.js` | 3.000 pengunjung 3 menit, lalu 20 pengunjung | TC-LOAD-15 |
| `login.js` | 20 Admin masuk bersamaan | TC-LOAD-13 (tanpa SSO/2FA) |

Skenario: `visitor.js` (buka peta tanpa cache: halaman, snapshot, graf, penutupan, event, konfigurasi
analitik; lalu tinggal `LOAD_VISITOR_STAY` menit dengan baca ulang penutupan dan event tiap menit
dan satu kiriman analitik), `admin.js` (menyunting lokasi dan tabel server T-503),
`info-point.js` (heartbeat tiap 30 detik, baca ulang tiap menit), `login.js`.

Setiap respons dicatat: sukses, **penolakan rapi** (`busy_rejections`: 503 `SERVER_BUSY` dari
gateway saat kelebihan beban), atau **galat tak terduga** (`unexpected_failures`: 5xx lain, putus,
habis waktu). 429 dari batas laju analitik per alamat IP dihitung sebagai diterima.

Jalankan dari mesin terpisah dari server uji bila memungkinkan (k6 di server yang sama ikut
memakai CPU). `LOAD_VENUE_ID` dan `LOAD_LOCATION_ID` dari `results/venue.json`:

```sh
export LOAD_API_URL=$PERF_API_URL LOAD_VISITOR_URL=$PERF_VISITOR_URL LOAD_ANON_KEY=$PERF_ANON_KEY
export LOAD_VENUE_ID=… LOAD_LOCATION_ID=… LOAD_EMAIL=$PERF_EMAIL LOAD_PASSWORD=$PERF_PASSWORD
# Hanya instalasi uji dengan TLS_MODE=internal: export LOAD_INSECURE_TLS=1
docker run --rm --network host -v "$PWD/k6:/scripts" -e LOAD_API_URL -e LOAD_VISITOR_URL \
  -e LOAD_ANON_KEY -e LOAD_VENUE_ID -e LOAD_LOCATION_ID -e LOAD_EMAIL -e LOAD_PASSWORD \
  -e LOAD_INSECURE_TLS grafana/k6:2.4.0 run --summary-export /scripts/hasil-normal.json \
  /scripts/profiles/normal.js
```

Variabel lain: `LOAD_HOLD` (lama tahan beban normal/puncak/ketahanan), `LOAD_MAX_VUS` dan
`LOAD_RAMP` (titik batas, kelebihan beban), `LOAD_VISITOR_STAY` (menit pengunjung tinggal),
`LOAD_INFO_POINT_CODE` dan `LOAD_INFO_POINT_TOKEN` (perangkat Info Point yang sudah dipasangkan).

Selama uji, di server uji (folder instalasi) catat CPU, RAM, I/O, dan koneksi database per
container tiap 10 detik:

```sh
sudo tests/perf/k6/stats.sh /tmp/stats-normal.csv     # Ctrl+C setelah k6 selesai
```

Batas gateway (`GATEWAY_MAX_REQUESTS` di `.env`, bawaan 256 permintaan berjalan per layanan API)
menentukan kapan server mulai menolak dengan rapi; lihat panduan ukuran server di
`deploy/README.md`.

`pnpm check` hanya menjalankan test generator fixture (`test/`); spec di atas dijalankan manual
karena butuh instalasi yang berjalan.
