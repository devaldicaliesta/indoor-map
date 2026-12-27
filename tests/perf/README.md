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
| `k6/run.sh <profil>` (di bawah) | Uji beban: smoke, normal, puncak, lonjakan, ketahanan, titik batas, kelebihan beban (T-607) |

`@axe-core/playwright` (MPL-2.0) adalah devDependency paket ini saja, hanya alat test, tidak ikut
produk atau paket instalasi (keputusan pemilik 2026-10-05).

Matriks browser butuh Firefox dan WebKit; jalankan di image Playwright resmi:

```sh
docker run --rm --network host --ipc=host -v "$PWD/../..:/repo" -w /repo/tests/perf \
  -e PERF_API_URL -e PERF_ANON_KEY -e PERF_ADMIN_URL -e PERF_VISITOR_URL -e PERF_EMAIL -e PERF_PASSWORD \
  mcr.microsoft.com/playwright:v1.65.1-noble npx playwright test -c playwright.compat.config.ts
```

## Browser bermerek dan sistem ponsel (T-513)

Workflow `.github/workflows/uji-perangkat.yml` menjalankan alur utama lewat driver WebDriver resmi
tiap browser, bukan browser bawaan Playwright. Jalankan dari tab Actions (matriks penuh). PR
yang mengubah spec dan skripnya menjalankannya otomatis dengan satu versi iOS saja.

| Sasaran | Cara |
| --- | --- |
| Edge dan Firefox di Windows, Safari di macOS | `visitor.device.ts`, `admin.device.ts` lewat msedgedriver, geckodriver, safaridriver |
| Chrome di emulator Android | `visitor.device.ts` lewat chromedriver; emulator disiapkan `device/android-emulator.sh` |
| Safari di simulator iOS | `visitor.simulator.ts`: alur di `src/page-flow.ts` berjalan di dalam halaman, halaman dibuka dan difoto dengan `simctl` |

**Data uji.** Job `siapkan` menjalankan `prepare-recording.sh`: Supabase lokal, venue uji terbit,
build Visitor dan Admin, lalu semua jawaban API direkam ke `bekal/`. Job lain menyajikan build dan
rekaman itu dengan `src/serve.ts`, jadi tidak butuh Docker:

```sh
node tests/perf/src/serve.ts --dist=bekal/visitor --rekaman=bekal/rekaman            # Visitor, port 4173
node tests/perf/src/serve.ts --dist=bekal/admin --port=4174 --rekaman=bekal/rekaman-admin
node tests/perf/src/serve.ts --mode=terus --dist=bekal/admin --port=4174 --api=http://127.0.0.1:54321
PERF_SCENARIO=$PWD/bekal/skenario.json DEVICE_LABEL=edge-windows \
  pnpm --filter @indoor/perf exec playwright test -c playwright.device.config.ts --project=edge-windows
```

Dengan `--bersih`, halaman yang dibuka dengan `?bersih` memulai dari penyimpanan browser kosong
(dipakai uji pembaca layar yang diulang).

Permintaan yang tidak ada di rekaman dijawab 501 dan membuat spec Visitor gagal. Port Visitor harus
4173 karena alamat itu tertanam di build dan CSP-nya.

| Variabel | Isi |
| --- | --- |
| `PERF_SCENARIO` | `skenario.json` dari `bekal/` (id venue, kode titik asal, langkah yang diharapkan) |
| `PERF_VISITOR_DIST`, `PERF_RECORDINGS` | Build dan rekaman untuk `visitor.simulator.ts` |
| `DEVICE_LABEL` | Awalan nama berkas foto dan waktu di `results/perangkat/` |
| `DEVICE_RUNS` | Jumlah pengulangan pengukuran waktu |
| `DEVICE_UDID` | UDID simulator iOS |
| `ANDROID_CHROMEDRIVER` | chromedriver yang cocok dengan Chrome di emulator |

## Uji beban (k6, T-607)

Skenario per peran ada di `k6/scenarios/`, satu berkas per jenis uji di `k6/profiles/`:

| Skenario | Isi per pengguna |
| --- | --- |
| `visitor` | Buka peta (halaman, bundel JS/CSS, `latest.json`, graf; pengunjung lama hanya revalidasi ETag), lalu tinggal `LOAD_VISITOR_STAY_MIN` menit (bawaan 3) sambil membaca penutupan dan event tiap menit dan mengirim analitik |
| `admin` | Daftar venue, fitur satu lantai, lokasi, simpan deskripsi lokasi (jeda 3–7 s) |
| `tables` | Tabel server Lokasi, Penutupan, Riwayat publish, Log audit: cari, filter, pindah halaman (T-503) |
| `infoPoint` | Heartbeat tiap 30 s (T-561) dan event tiap menit (T-583); dengan perangkat berpasangan, heartbeat memakai token tiap perangkat bergiliran |
| `scan` | Scan gambar denah lewat layanan `cad` (`/cad/scan`, T-546) |
| `integration` | API integrasi: baca lokasi lalu upsert `LOAD_API_BATCH` (bawaan 200) lokasi; hanya bila `LOAD_API_KEY` diisi (T-593) |
| `login` | Masuk dengan password lalu baca profil |
| `login-2fa` | Masuk seperti Admin ber-2FA: password atau SSO (SAML lewat IdP uji), kode aplikasi autentikator, lalu baca profil |

| Profil | Beban | Test case |
| --- | --- | --- |
| `smoke` | 10 pengunjung, 2 Admin, 1 tabel, 1 Info Point, 1 menit; tanpa satu pun gagal | TC-LOAD-01 |
| `normal` | 200 pengunjung, 20 Admin, `LOAD_TABLE_USERS` (10) tabel, `LOAD_INFO_POINTS` (10) Info Point; naik 1 menit, tahan `LOAD_HOLD` (10m). `LOAD_SCANS` > 0 menambah scan denah bersamaan di menit ke-5 | TC-LOAD-02, 08, 09, 10, 14 |
| `peak` | 1.000 pengunjung + 20 Admin, 10 menit | TC-LOAD-03 |
| `spike` | 0 → 500 pengunjung dalam 10 s, tahan 1 menit, lalu 50 | TC-LOAD-04 |
| `soak` | Sama dengan `normal`; jalankan dengan `LOAD_HOLD=4h`. Admin masuk ulang per VU setiap 50 menit karena token berlaku 1 jam | TC-LOAD-05 |
| `breakpoint` | Naik ke `LOAD_MAX_VISITORS` (10.000) selama `LOAD_RAMP` (20m); berhenti saat gagal > 5% atau p95 > 5 s. k6 menyiapkan semua VU di awal (±7 GB RAM untuk 10.000) | TC-LOAD-06 |
| `overload` | `LOAD_OVERLOAD_VISITORS` (10.000) dalam 30 s, tahan 2 menit; lulus bila penolakan rapi (503 `server_busy`), tanpa 502/504 | TC-LOAD-15 |
| `integration` | 20 Admin di tabel server, 20 Admin masuk bersamaan, upsert API | TC-LOAD-11, 12, 13 |
| `logins` | 20 Admin ber-2FA masuk sekaligus lewat password, lalu lewat SSO, lalu campuran; semua < 5 s | TC-LOAD-13 |
| `trial` | Situs vendor: 50 pengunjung landing, 20 bot mengirim form trial dari satu IP dengan `X-Forwarded-For` palsu, 10 bot mengisi honeypot, `LOAD_HOLD` (2m) | TC-LOAD-16 |

Jalankan di server uji (butuh akses Docker untuk `docker stats`), setelah data uji diisi:

```sh
export LOAD_EMAIL=$PERF_EMAIL LOAD_PASSWORD=$PERF_PASSWORD
tests/perf/k6/run.sh normal /opt/panduarah
```

`run.sh` membaca alamat dan kunci anon dari `.env` folder instalasi serta id venue dari
`results/venue.json`, menjalankan image `grafana/k6`, dan menyimpan `summary.json`, `k6.log`,
`stats.csv` (CPU, memori, jaringan, disk per container, dan jumlah koneksi database tiap 5 detik),
`resources.txt` (CPU rata-rata dan puncak, RAM puncak per container), serta `containers.txt`
(jumlah restart) di `results/load/<profil>-<waktu>/`. Kode keluar bukan 0 bila ambang profil
terlewati. Profil `smoke` dan `normal` juga dijalankan `deploy/release.sh` sebelum setiap rilis
(`--server-uji`).

- **k6 di mesin server.** k6 diarahkan langsung ke IP container gateway, karena `docker-proxy`
  yang melayani localhost tumbang di ribuan koneksi. Isi `LOAD_K6_CPUSET` (mis. `2,3`) dan kunci
  container server ke inti lain (`docker update --cpuset-cpus 0,1 $(docker ps -q --filter
  name=indoor-map-)`) agar keduanya tidak berebut CPU.
- **Publish saat beban (TC-LOAD-07).** Jalankan
  `pnpm exec playwright test --project=republish` di tengah profil `normal`.
- **Profil `integration`.** Isi `LOAD_API_KEY` dengan kunci dari menu Integrasi (izin
  `locations:read` dan `locations:write`). Lokasi baru memakai tipe `LOAD_API_LOCATION_TYPE`
  (bawaan `Lokasi`). Webhook `location` ke penerima uji membuktikan antrean webhook tuntas.
- **50 Info Point berpasangan (TC-LOAD-10).** `playwright test --project=info-points` membuat
  `PERF-IP-01..50` dan memasangkannya seperti perangkat sungguhan; token perangkat ditulis ke
  `results/info-points.json` (tidak di-commit). Jalankan profil dengan
  `LOAD_INFO_POINTS=50 LOAD_PAIRED_INFO_POINTS=1`, lalu di menit terakhir
  `playwright test --project=info-points-check` untuk memastikan semuanya masih online.
- **Login SSO dan 2FA (TC-LOAD-13).** IdP uji sama dengan E2E dan menumpang jaringan Supabase lokal:
  `supabase start`, lalu `bash e2e/support/sso-idp/start.sh` di mesin yang sama. Isi
  `PERF_SERVICE_KEY` dengan `SERVICE_ROLE_KEY` dari `.env` instalasi, lalu
  `playwright test --project=logins` membuat 20 akun berpassword (`beban-*@perf.test`) dan 20 akun
  SSO (`beban-*@kampus.test`, juga di direktori LDAP) dan menulis `results/logins.json` (tidak
  di-commit). Aplikasi autentikator dipasang k6 di `setup`, jadi jalankan persiapan ini sebelum
  setiap `run.sh logins`. Untuk Supabase lokal, jalankan profilnya langsung:

  ```sh
  docker run --rm --network host -v $PWD/tests/perf/k6:/scripts:ro \
    -e LOAD_API_URL=$PERF_API_URL -e LOAD_ANON_KEY=$PERF_ANON_KEY \
    -e LOAD_LOGINS="$(jq -c . tests/perf/results/logins.json)" \
    grafana/k6 run /scripts/profiles/logins.js
  ```
- **Scan denah bersamaan (TC-LOAD-14).** Isi `LOAD_SCANS=3` dan `LOAD_SCAN_IMAGE` dengan berkas
  PNG/JPG denah besar (mis. 8.000 px); `run.sh` memasangnya ke container k6.
- **Profil `trial` (TC-LOAD-16).** Situs vendor tidak ada di paket instalasi, jadi profil ini
  dijalankan langsung dengan k6, tanpa `run.sh`. Jalankan landing (`pnpm --filter @indoor/landing
  build` lalu `preview`) dan Edge Function `trial-request` dengan SMTP uji, lalu:

  ```sh
  docker run --rm --network host -v $PWD/tests/perf/k6:/scripts:ro \
    -e LOAD_TRIAL_URL=http://127.0.0.1:54321/functions/v1/trial-request \
    -e LOAD_LANDING_URL=http://127.0.0.1:5175/ grafana/k6 run /scripts/profiles/trial.js
  ```

  Lulus bila landing tidak gagal, `trial_accepted` paling banyak 5 per menit, dan honeypot tidak
  pernah diterima. Hitung email di penampung SMTP uji: jumlahnya harus sama dengan
  `trial_accepted`.
- **Server sibuk di Visitor terpasang (TC-LOAD-15).** `playwright test specs/busy-server.perf.ts`
  memeriksa bahwa pengunjung lama tetap melihat peta dari service worker saat `latest.json`
  dijawab 503.

Analitik dibatasi per IP (`ANALYTICS_RATE_PER_MINUTE`, bawaan 600). Semua VU k6 berasal dari satu
IP, jadi di atas ±600 kiriman per menit penolakan 429 itu wajar; jumlahnya terpisah di metrik
`analytics_rate_limited`.

`pnpm check` hanya menjalankan test generator fixture (`test/`); spec di atas dijalankan manual
karena butuh instalasi yang berjalan.
