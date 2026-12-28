# Laporan performa, kompatibilitas, dan pengerasan (T-412)

Tanggal: 2026-10-05. Cara mengulang: `tests/perf/README.md`. Angka mentah: `tests/perf/results/`.

## Lingkungan uji

- **Server.** Paket instalasi `deploy/` (T-411) di Docker, dengan HTTPS dari CA internal Caddy.
  Mesin: 4 vCPU dan 16 GB RAM, dipakai bersama browser uji dan k6. Ini bukan server klien
  terpisah.
- **Data venue besar.**
  - Ukuran: 10 lantai, 2.000 fitur (196 unit dan 4 fasilitas per lantai), 490 lokasi, dan graf
    20.000 edge (`tests/perf/src/large-venue.ts`).
  - Snapshot: 7,4 MB JSON; terkompresi 1,8 MB.
- **Data editor.** Satu lantai berisi 1.000 fitur, ditambah lantai kosong di gedung yang sama
  sebagai pembanding.
- **Peramban.** Chromium bawaan Playwright 1.56.1.
- **Emulasi HP kelas menengah.** Pixel 7 dengan CPU diperlambat 4× (patokan Lighthouse).
- **Profil jaringan Chrome DevTools.** "4G": 9 Mbps, RTT 60 ms. "Slow 4G": 1,6 Mbps, RTT 150 ms.
- **Tanpa GPU.** WebGL dirender SwiftShader di CPU, sehingga angka FPS lebih rendah daripada
  perangkat nyata.

## Ringkasan

| Target | Hasil (median 5 kali) | Status |
| --- | --- | --- |
| NFR-PERF-01 muat awal Visitor ≤ 3 s (4G) | 3,1 s dengan CPU 4× (awal T-412: 4,9 s); 1,7 s dengan CPU 1×; Slow 4G 6,4 s (awal 14,9 s) | **Hampir**; selisih 0,1 s, lihat bagian Muat awal |
| NFR-PERF-01 kunjungan ulang ≤ 1,5 s | 2,4 s dengan CPU 4× (awal 3,1 s); 0,9 s dengan CPU 1× | **Belum** di emulasi CPU 4×; lihat bagian Muat awal |
| NFR-PERF-02 rute ≤ 500 ms, HP kelas menengah | 206 ms (rute terjauh GF → L9 lewat lift, dari ketukan sampai daftar langkah tampil) | Lulus |
| NFR-PERF-03 editor lancar dengan 1.000 fitur | Geser peta 18,7 fps = 61% dari lantai kosong (30,7 fps); geser fitur 28 fps; lantai terbuka dalam 1,2 s | Lulus (ambang T-108: > 35%) |
| NFR-PERF-04 publish ≤ 60 s | 5,8 s | Lulus |
| NFR-CAP-01 200 pengunjung + 20 Admin bersamaan | Lulus di R4 (T-412) dan F2 (T-607: ditambah 10 Info Point dan tabel server, di server 2 vCPU); lihat bagian Uji beban F2 | Lulus |
| NFR-COMP-01/02 browser dan perangkat | Lihat bagian Matriks browser | Lulus, dengan catatan |
| NFR-USE-01 axe tanpa pelanggaran serius | 0 pelanggaran di 15 halaman | Lulus setelah perbaikan |

## Perangkat ber-GPU (2026-12-27)

Menutup catatan T-104 dan T-108 yang sebelumnya hanya diukur dengan SwiftShader. Laptop Windows 11,
Ryzen 7 7735HS, NVIDIA GeForce RTX 3050 6 GB (ANGLE Direct3D 11), Chromium Playwright 1.65.1 mode
headless baru, 1440 × 900. Data: lantai padat dari `seed.setup.ts`. Angka mentah:
`tests/perf/results/editor-gpu.json`.

| Ukuran | Hasil | Target |
| --- | --- | --- |
| Ganti ke lantai 1.000 fitur (`/_map`, sampai peta diam) | median 78 ms (61–110 ms, 10 kali) | < 100 ms (T-104) |
| Geser peta di editor, 1.000 fitur | 60 fps, sama dengan lantai kosong (60 fps) | > 35% lantai kosong (T-108) |
| Geser fitur terpilih | 60 fps | – |
| Buka editor lantai 1.000 fitur | 1,0 s | – |

60 fps adalah batas layar, jadi kemampuan sebenarnya bisa lebih tinggi. `/_map` kini memakai
`fadeDuration: 0` seperti editor; tanpa itu setiap ganti lantai tercatat ±300 ms lebih lama karena
animasi pudar label, berapa pun jumlah fiturnya.

## Perbaikan di task ini

1. **Index foreign key graf** (migrasi `0033_graph_fk_indexes`). Menghapus venue besar butuh
   63 detik karena pemeriksaan FK `nav_edges.from_node_id` dan `nav_edges.to_node_id` memindai
   seluruh tabel untuk setiap node. Lewat API, penghapusan itu gagal kena batas waktu statement.
   Setelah enam index ditambahkan, waktunya turun ke 0,5 detik.
2. **Kompresi gateway** (`deploy/Caddyfile`). Storage mengirim snapshot tanpa kompresi.
   Dengan `encode zstd gzip`, ukurannya turun dari 7,4 MB ke 1,8 MB, dan muat awal 4G turun
   lebih dari 4 detik.
3. **Aksesibilitas Visitor.** axe menemukan dua pelanggaran:
   - critical: kolom cari menunjuk `aria-controls` ke daftar hasil yang belum ada di DOM.
     Atribut itu dihapus, karena jumlah hasil sudah diumumkan live region.
   - serious: `<dl>` panel rute berisi elemen selain `dt`/`dd`. Tombol "Ganti" kini
     dibungkus `dd`.
4. **Admin di HP** (NFR-COMP-03). Di iPhone 13 (390 px), header Admin melebar ke 661 px
   sehingga halaman Penutupan bergeser ke samping. Kolom utama sekarang `minmax(0, 1fr)`,
   pemilih venue bisa menyusut, dan nama akun disembunyikan secara visual di layar sempit
   (tetap terbaca pembaca layar).

## Muat awal Visitor: "Snapshot ringan"

### Sebelum (awal T-412)

Rincian waktu pada 4G dengan CPU 4×, kunjungan pertama, dari Resource Timing dan profil CPU:

| Waktu | Kejadian |
| --- | --- |
| 0–0,7 s | HTML dan bundel JS (620 kB terkompresi) |
| 0,7–1,5 s | Aplikasi berjalan; snapshot baru diminta setelah itu |
| 1,5–3,1 s | Unduh snapshot 1,8 MB (graf jalur ±90% isinya) |
| 3,1–4,0 s | Validasi zod snapshot (±250 ms), pembuatan indeks, lalu permintaan penutupan jalur dan worker peta (berurutan) |
| 4,0–4,9 s | Peta menggambar 200 fitur lantai awal |

### Perbaikan yang dikerjakan (keputusan pemilik 2026-10-05)

1. **Graf jalur terpisah.**
   - Publish (dan pemulihan layanan oleh license-service) menulis `v{n}.graph.json` (tetap,
     immutable) dan `latest.json` tanpa graf, yang berisi `graphPath`. `v{n}.json` tetap lengkap
     untuk rollback, diff, dan pemulihan.
   - Ukuran `latest.json` venue besar turun dari 1,8 MB ke 175 kB terkompresi.
   - Visitor menampilkan peta dari inti snapshot, lalu memuat graf di latar belakang.
   - Rute dan penutupan jalur memakai graf begitu tersedia. Sebelum itu panel rute menampilkan
     "Menyiapkan rute…"; bila gagal, muncul pesan dengan tombol coba lagi.
   - Service worker menyimpan graf dengan CacheFirst. Info Point mengunduh graf versi baru
     sebelum memasangnya, sehingga rute tetap jalan tanpa jaringan.
   - `latest.json` lama yang masih berisi graf tetap terbaca.
2. **Unduh snapshot sejak HTML.** Skrip kecil di `index.html` memulai `fetch` `latest.json`
   bersamaan dengan bundel JS, dan `loadSnapshot` memakai respons itu.
3. **Validasi ringan.** Visitor memeriksa versi skema dan bentuk atas snapshot dan graf
   (`parsePublishedSnapshot`, `parsePublishedGraph`), karena isinya dibangun dan divalidasi di
   server. Validasi zod penuh tetap dipakai untuk pratinjau draft.
4. **Permintaan paralel.** Penutupan jalur dipramuat bersamaan dengan snapshot.

### Hasil (median 5 kali, `tests/perf/results/visitor-load.json`)

| Profil | Muat awal | Kunjungan ulang |
| --- | --- | --- |
| 4G, CPU 4× | 3,1 s (awal 4,9 s) | 2,4 s (awal 3,1 s) |
| Slow 4G, CPU 4× | 6,4 s (awal 14,9 s) | 2,4 s (awal 3,0 s) |
| 4G, CPU 1× (pembanding) | 1,7 s | 0,9 s |

### Selisih yang tersisa dan rencana

Sisa waktu kunjungan ulang adalah kerja CPU, karena semua berkas sudah dari cache:

- render awal React: ±460 ms;
- pembuatan peta: ±130 ms;
- kode native (layout dan WebGL): ±1,2 s.

Kontainer uji tidak punya GPU, jadi WebGL dirender di CPU (SwiftShader) dan ikut diperlambat
4×; di HP sungguhan pekerjaan itu dikerjakan GPU. Angka CPU 1× (0,9 s) menunjukkan batas
bawahnya.

Rencana, tanpa menurunkan target:

1. **Ukur di HP kelas menengah sungguhan** (Android 10+, misalnya Samsung A-series) memakai
   spec yang sama lewat remote debugging. Bila hasilnya ≤ 1,5 s, target terpenuhi; selisih di
   sini berasal dari emulasi.
2. **Bila belum:**
   - simpan indeks pencarian hasil olahan di IndexedDB per versi snapshot;
   - tunda pembuatan daftar A–Z dan chip sampai peta tampil.

## Tindak lanjut kunjungan ulang (T-513)

Langkah 2 task T-513 sudah ada di kode:

- **Cache indeks pencarian.** Hasil olahan indeks disimpan di IndexedDB per gedung dan versi snapshot (`apps/visitor/src/features/search/search-cache.ts`), sehingga kunjungan ulang tidak membangun ulang indeks.
- **Penundaan chip dan daftar A–Z.** `ExploreProvider` membangun pencarian dan chip setelah render utama (`apps/visitor/src/features/search/explore-context.tsx`), agar peta tampil lebih dulu.

Uji di browser bermerek, simulator iOS, dan emulator Android berjalan otomatis sejak 2026-12-27
(`.github/workflows/uji-perangkat.yml`). Hasil lengkap, foto, dan batasnya ada di
`e2e/evidence/T-513/README.md`.

Waktu berikut **hanya keterangan**: median, server di mesin yang sama, tanpa pembatasan jaringan atau
CPU. Rute diukur dari ketukan sampai langkah terlihat (T-215, target < 1 detik).

| Sasaran | Muat awal | Kunjungan ulang | Rute |
| --- | --- | --- | --- |
| Edge, Windows | 1.469 ms | 632 ms | 108 ms |
| Firefox, Windows | 909 ms | 965 ms | 69 ms |
| Safari, macOS 15 | 989 ms | 1.470 ms | 118 ms |
| Emulator Android 10 | 9.907 ms | 4.289 ms | 423 ms |
| Emulator Android 16 | 4.306 ms | 2.752 ms | 230 ms |
| Simulator iOS 15.5, mode teks | – | 633 ms | 289 ms |
| Simulator iOS 18.6, mode teks | – | 427 ms | 118 ms |
| Simulator iOS 26.5, mode teks | – | 806 ms | 122 ms |

Masih butuh perangkat fisik:

1. Angka kunjungan ulang di HP Android kelas menengah sungguhan (remote debugging, `tests/perf/specs/visitor.perf.ts`). Emulator memakai CPU server, jadi selisih terhadap 1,5 s di bagian Muat awal belum bisa dinyatakan terpenuhi.
2. Peta di iPhone. Di simulator iOS proses GPU Safari tumbang, sehingga yang terbukti baru mode teks.
3. Tampilan peta di Safari pada Mac sungguhan. Di runner, isi kanvasnya benar tetapi tidak muncul di layar.

## Uji beban R4 (k6, T-412)

Skrip T-412 (`load.js`) kini dipecah per skenario di `tests/perf/k6/`; hasil terbaru ada di bagian
Uji beban F2 di bawah.

Skenario:

- **Pengunjung.** Naik bertahap ke 200 dalam 1 menit, bertahan 2 menit. Setiap iterasi:
  halaman Visitor, `latest.json`, berkas graf, dan penutupan aktif, semuanya tanpa cache
  (kasus terburuk), dengan jeda 10–30 s.
- **Admin.** 20 pengguna. Setiap iterasi: daftar venue, fitur satu lantai, lokasi, dan simpan
  deskripsi lokasi, dengan jeda 3–7 s.

| Metrik | Hasil |
| --- | --- |
| Request gagal | 0 dari 9.440 |
| API (REST, termasuk tulis) p95 | 12 ms |
| Halaman p95 | 8 ms |
| `latest.json` (175 kB terkompresi) p95 | 67 ms (sebelum snapshot ringan: 1,8 MB, 246 ms) |
| Berkas graf (1,6 MB terkompresi) p95 | 219 ms |
| CPU kontainer (puncak) | web/Caddy ±75%, storage ±65%, db ±5% dari satu inti |

Run awal (sebelum snapshot ringan) dengan 200 pengunjung tiba pada detik yang sama tetap 0%
gagal, tetapi unduhan snapshot p95 naik ke 12 detik. Penyebabnya, Caddy mengompresi 7,4 MB JSON
untuk setiap permintaan. Kini `latest.json` hanya 1,1 MB mentah, dan graf diunduh setelah peta
tampil. Bila lonjakan serentak tetap terlalu berat di server klien, berkas graf bisa disimpan
dalam bentuk sudah terkompresi (dikerjakan di T-607, lihat di bawah).

## Uji beban F2 (k6, T-607)

Tanggal: 2026-12-11. Versi: paket instalasi `2026.12.0-rc.2` (commit 501585b, `main` ditambah
perbaikan T-607). Cara mengulang: `tests/perf/README.md` bagian Uji beban. Ringkasan per run dan
tangkapan layar: `e2e/evidence/T-607/`.

### Lingkungan

- **Server uji.** Paket instalasi lengkap (gateway Caddy, PostgREST, GoTrue, Storage, Edge
  Function, cad-converter, Postgres) di Docker 29.9, mesin Intel Xeon 2,3 GHz, 4 vCPU, 15,7 GB
  RAM, SSD virtual. Semua container server dikunci ke **2 vCPU** (`docker update --cpuset-cpus
  0,1`), jadi angka di bawah adalah angka server 2 vCPU.
- **k6 2.4** di mesin yang sama, dikunci ke 2 vCPU lainnya (`LOAD_K6_CPUSET=2,3`), dan langsung
  ke IP container gateway. Akibatnya latensi di bawah adalah waktu server saja, tanpa latensi dan
  batas bandwidth jaringan (lihat Bandwidth).
- **Data.** Venue besar dari T-412: 10 lantai, 2.000 fitur, 20.000 edge. `latest.json` 1,2 MB
  mentah, graf 6,2 MB mentah atau 1,7 MB gzip. Ditambah venue contoh dengan Info Point, 2.735
  lokasi, dan 107.529 baris Log audit. Analitik dinyalakan.
- **Model pengunjung** (`k6/scenarios/visitor.js`). Setengah pengunjung baru: halaman, bundel
  JS/CSS, `latest.json`, lalu graf. Setengahnya pengunjung lama: aset dari service worker,
  `latest.json` divalidasi ETag. Setiap pengunjung tinggal 3 menit sambil membaca penutupan dan
  event tiap menit dan mengirim analitik, lalu pengunjung berikutnya datang. "Pengunjung
  bersamaan" di laporan ini berarti orang yang sedang membuka peta dengan pola itu.

### Hasil per jenis uji

| Jenis (test case) | Beban | Hasil | Status |
| --- | --- | --- | --- |
| Smoke (TC-LOAD-01) | 10 pengunjung, 2 Admin, 1 tabel, 1 Info Point, 1 menit | 0 gagal dari 272 | Lulus |
| Normal (TC-LOAD-02, 08) | 200 pengunjung, 20 Admin, 10 Admin di tabel server, 10 Info Point, 10 menit | 0 gagal dari 28.615. p95: API 8 ms, `latest.json` 73 ms, graf 74 ms, tabel 92 ms, analitik 15 ms, heartbeat 7 ms. Database rata-rata 24%, puncak 59% satu inti; koneksi database puncak 25 | Lulus |
| Publish saat beban (TC-LOAD-07) | Publish ulang venue besar di menit ke-5 uji normal | Publish 1,35 s (v1 → v2), tetap 0 gagal | Lulus |
| Puncak (TC-LOAD-03, 09) | 1.000 pengunjung + 20 Admin, 10 menit | 0 gagal dari 70.497, tanpa container restart. p95: API 8 ms, `latest.json` 64 ms, graf 75 ms. CPU puncak gateway 35%, Storage 55% | Lulus |
| Lonjakan (TC-LOAD-04) | 0 → 500 pengunjung dalam 10 s, tahan 1 menit | 0 gagal dari 4.932, tanpa 5xx. p95 `latest.json` 398 ms, graf 490 ms. CPU penuh ±14 s, kembali normal dalam 15 s | Lulus |
| Ketahanan (TC-LOAD-05) | Beban normal selama 4 jam | 0 gagal dari 640.548. p95 seluruh 4 jam: API 8 ms, `latest.json` 62 ms, graf 75 ms, tabel 122 ms. Memori container stabil (naik ≤ 20 MiB), kecuali database 431 → 690 MiB, yang berupa cache berkas data dan melandai setelah jam pertama. p95 probe di akhir: `latest.json` 86 ms, graf 88 ms (118–119% dari acuan uji normal). Analitik bertambah ±2,8 MiB/jam | Lulus, dengan catatan |
| Titik batas (TC-LOAD-06) | Naik ke 6.000 lalu ke 10.000 pengunjung dalam 20 menit | Sampai 6.000: 3 gagal dari 317.534, p95 graf 0,9 s. CPU server jenuh (±200%) mulai ±6.000; ambang p95 `latest.json` > 5 s terlewati di ±7.500 | Kapasitas 2 vCPU tercatat |
| Kelebihan beban (TC-LOAD-15) | 10.000 pengunjung dalam 30 s, 2 menit | 7.224 permintaan ditolak rapi dengan 503 `server_busy`; 0 respons 502/504; 0 container restart; 12 dari 95.833 koneksi terputus (0,013%, ambang uji < 10). Smoke tepat sesudahnya 0 gagal | Lulus, dengan catatan |
| Tabel server (TC-LOAD-11) | 20 Admin di tabel Lokasi, Penutupan, Riwayat publish, Log audit, 3 menit | p95 160 ms per perubahan filter | Lulus |
| API dan webhook (TC-LOAD-12) | Upsert 2.000 lokasi (10 × 200) lewat API integrasi | Semua 200, p95 389 ms; 10 dari 10 webhook terkirim | Lulus |
| Login bersamaan (TC-LOAD-13) | 20 Admin ber-2FA masuk pada detik yang sama: password, SSO, lalu campuran | 0 gagal dalam 3 run. Terlama 1,2 s untuk password dan SSO, 0,9 s campuran (batas 5 s) | Lulus |
| 50 Info Point (TC-LOAD-10) | Uji normal dengan 50 Info Point yang benar-benar dipasangkan (token perangkat), 10 menit | 0 gagal dari 30.047. 1.098 heartbeat, semuanya dikenali sebagai perangkat terpasang, p95 9 ms. 50 dari 50 tetap online di menit ke-9 (jeda heartbeat terpanjang 29,8 s) | Lulus |
| Scan denah bersamaan (TC-LOAD-14) | Uji normal + 3 Admin memindai gambar denah 8.000 × 5.333 px bersamaan di menit ke-5 | 3/3 berhasil, ±2,15 s masing-masing (0,3 s tanpa beban). 0 gagal dari 29.940; p95 jenis lain tetap (graf 80 ms, API 9 ms, tabel 161 ms). RAM `cad` 80 → 159 MiB | Lulus, setelah perbaikan memori |
| Kesehatan sistem saat beban (TC-LOAD-17) | Agen melapor load 15 menit 1,2 / 4 inti (RAM tersedia 55%), lalu 5,5 / 4 inti (RAM tersedia 8%), lalu 3,5 → 4,5 → 2 | Halaman menampilkan "30% dari 4 inti" dan RAM; saat tinggi "138% dari 4 inti", peringatan "Beban server tinggi" dan tepat satu email ke Super Admin; naik-turun di sekitar ambang tidak mengirim ulang, pulih setelah di bawah 80% inti (E2E `T-597-system-health.spec.ts`). Agen kini tiap 5 menit | Lulus |
| Landing dan form trial (TC-LOAD-16) | 50 pengunjung landing, 20 bot mengirim form dari satu IP dengan `X-Forwarded-For` palsu, 10 bot mengisi honeypot, 2 menit | Landing 0 gagal dari 833.924, p95 14 ms. Form: 10 diterima (5 per menit per IP), 57.983 ditolak 429, honeypot tidak pernah diterima, IP palsu tidak berpengaruh | Lulus, setelah perbaikan batas per IP |

Kelebihan beban, catatan: 12 koneksi yang putus terjadi saat k6 sendiri menjalankan 10.000 VU di
2 vCPU. Tidak ada respons 502/504 dan tidak ada container yang mati, jadi server menolak dengan
rapi. Ambang "< 10" sengaja ketat dan dibiarkan.

Ketahanan, catatan:

- **Memori database.** Naik 95 dan 74 MiB di dua setengah jam pertama, lalu 10–16 MiB per
  setengah jam. Sesudah uji, proses Postgres (RSS) hanya 130 MiB. Sisanya `shared_buffers` (shmem
  171 MiB) dan cache berkas data (341 MiB), yang mengikuti besar database: 306 MB, ikut tumbuh
  selama uji. Ini cache kernel yang bisa diambil kembali, bukan kebocoran. Di putaran pertama,
  memori database turun sendiri dari 476 ke 302 MiB.
- **CPU database.** Rata-rata 40% satu inti, lebih tinggi dari uji normal 10 menit (24%).
  Penyebabnya Admin tabel server menghitung total baris `audit_events`, yang bertambah sampai
  179 ribu baris selama uji. Per setengah jam angkanya tetap datar di 36–44%.
- **Latensi.** p95 probe akhir masih di bawah batas 120% acuan.
- **Putaran pertama (15:43–19:44 UTC) gagal 46%.** Penyebabnya token Admin uji, yang diambil
  sekali di `setup` dan habis setelah 1 jam. Semua permintaan Admin dan tabel sesudah jam pertama
  ditolak 401, sementara pengunjung dan Info Point 0 gagal. Sekarang skrip masuk ulang per VU
  setiap 50 menit (`adminToken` di `tests/perf/k6/lib/common.js`). Angka di tabel berasal dari
  putaran kedua (19:47–23:49 UTC).
- **Bukti.** Rincian per 30 menit ada di `e2e/evidence/T-607/k6/soak/memori.txt`.

### Perbaikan dengan angka sebelum dan sesudah

| Perbaikan | Sebelum | Sesudah |
| --- | --- | --- |
| Graf terbit disimpan juga dalam gzip (`v{n}.graph.json.gz`), disajikan gateway apa adanya. Aset Admin dan Visitor dikompresi sekali saat container `web` mulai | CPU per pengunjung baru: gateway 162 ms, Storage 83 ms | Gateway 30 ms, Storage ±52 ms. Total ±3× lebih hemat |
| Gateway menolak dengan rapi: antrean 5 s per layanan, lalu 503 `server_busy` dengan `Retry-After` | Tanpa batas: permintaan menumpuk sampai klien putus | 503 dengan pesan "Server sedang sibuk"; batas di `.env` (`GATEWAY_MAX_*`) |
| Visitor saat server sibuk: coba lagi dengan jeda bertahap (1 s, 2 s, 4 s, … maks 30 s, acak ±50%), service worker memakai snapshot tersimpan untuk 429/5xx | Pesan galat umum setelah 2 percobaan ulang; service worker hanya jatuh ke cache bila jaringan putus | Pengunjung lama tetap melihat peta; pengunjung baru melihat "Server sedang sibuk" dan tombol Coba lagi |
| Admin saat simpan ditolak | Pesan galat umum | "Server sedang sibuk. Coba lagi sebentar lagi."; isian formulir tetap ada |
| Gateway menimpa `X-Real-IP` dengan alamat koneksi | Header dari klien diteruskan, sehingga batas laju analitik per IP bisa dielakkan | Batas laju memakai alamat sebenarnya |
| `ANALYTICS_RATE_PER_MINUTE` diteruskan ke container `functions` | Nilai tidak bisa diubah di paket instalasi | Bisa diatur di `.env` |

### Info Point, scan denah, dan form trial (2026-12-12)

- **50 Info Point.** Setiap Info Point uji dipasangkan lewat kode pasang seperti perangkat
  sungguhan (`tests/perf/specs/info-points.setup.ts`), lalu k6 mengirim heartbeat dengan token
  masing-masing. CPU database rata-rata 42% satu inti, lebih tinggi dari uji normal pertama (24%).
  Penyebabnya sama dengan catatan ketahanan: `audit_events` sudah bertambah besar.
- **Scan denah bersamaan menghabiskan memori.** Satu scan gambar 8.000 × 8.000 px (batas atas)
  memakai puncak ±180 MiB. Sepuluh scan sekaligus di paket rc.2 memakan 1,1 GiB, 30 scan 2,9 GiB,
  dan glibc tidak mengembalikan memori itu ke sistem setelahnya. Perbaikannya:
  - `cad` mengantre konversi, paling banyak 2 sekaligus (`CAD_MAX_JOBS`); yang lain menunggu
    sampai 60 s (`CAD_QUEUE_SECONDS`), lalu ditolak 503 `busy` dan Admin menampilkan "Server
    sedang sibuk";
  - `MALLOC_MMAP_THRESHOLD_=131072` membuat larik gambar besar dikembalikan ke sistem begitu
    selesai.

  Hasilnya, 30 scan bersamaan memuncak 314 MiB dan kembali ke 63 MiB. Semua scan berhasil, dengan
  waktu total yang sama (±8 s). Rincian per percobaan ada di
  `e2e/evidence/T-607/scan-bersamaan.txt`.
- **Batas form trial bisa dilewati saat diserbu.** Batas 5 kiriman per menit per IP disimpan di
  memori worker Edge Function. Runtime menjalankan beberapa worker dan mengganti worker yang
  kehabisan jatah CPU, jadi hitungannya terpecah dan terus mulai dari nol. Akibatnya, 40 permintaan
  dan 40 email verifikasi lolos dari satu IP dalam 2 menit. Ini bisa dipakai untuk membanjiri
  kotak masuk orang lain. Kini batasnya diperiksa di database saat permintaan disimpan (migrasi
  0092, `hosting_request_create`, dengan kunci per IP agar kiriman bersamaan tidak lolos
  bersama). Sesudah perbaikan: 10 lolos dalam 2 menit, dan 10 email.
- **Worker Edge Runtime pensiun.** Pada ±480 kiriman per detik, 13 jawaban form adalah 5xx
  `WorkerAlreadyRetired` dari Edge Runtime lokal. Tidak ada yang tersimpan dan tidak ada email,
  dan pengunjung landing tidak terdampak, jadi ini dicatat saja.

### Temuan lain

- **Uji di satu mesin.** Run titik batas pertama berhenti di ±2.100 VU karena `docker-proxy`
  (proxy userland untuk port yang diakses dari localhost) mati. Klien sungguhan masuk lewat NAT
  kernel, bukan `docker-proxy`, jadi `run.sh` kini mengarahkan k6 langsung ke IP container gateway.
- **Bandwidth.** Rata-rata ±5,5 Mbps per 100 pengunjung bersamaan (puncak 1.000 pengunjung:
  55 Mbps; 6.000 pengunjung: 190 Mbps). Uplink server, bukan CPU, sering menjadi batas pertama.
  Contohnya, uplink 100 Mbps cukup untuk ±1.500 pengunjung bersamaan.
- **RAM gateway** naik bersama jumlah koneksi: ±1,8 GB di 6.000 koneksi, ±2,3 GB di 7.500. Setelah
  beban turun, memori kembali dilepas (632 MB pada uji normal berikutnya).
- **Analitik di balik satu NAT.** Semua VU k6 berasal dari satu IP, sehingga 28% kiriman analitik
  pada uji puncak ditolak 429 oleh batas laju per IP. Kiriman itu tidak dihitung gagal. Di server
  klien, ini terjadi bila lebih dari ±500 pengunjung bersamaan keluar lewat satu alamat NAT
  (`deploy/README.md`, Batas beban di gateway). Di bawah batas itu tidak ada kiriman yang hilang:
  0 dari 2.901 ditolak pada uji normal.
- **Isi data massal.** Memasukkan 20.000 edge dalam satu pernyataan melewati `statement_timeout`
  8 s karena trigger audit per baris (T-532). Isian uji kini dipecah per 2.000 baris. Ini relevan
  untuk impor besar di masa depan, misalnya import vektor CAD (T-547).

### Login bersamaan dengan SSO dan 2FA (2026-12-22)

Paket `2026.12.0-rc.5`, server dikunci 2 vCPU, IdP uji (Keycloak + OpenLDAP) dan k6 di 2 vCPU lain.
Setiap akun menjalani langkah lengkap seperti di Admin: password atau formulir IdP, pemeriksaan 2FA,
kode aplikasi autentikator, lalu profil (`tests/perf/k6/scenarios/login-2fa.js`).

| 20 Admin sekaligus | Sebelum (4 run) | Sesudah (3 run) |
| --- | --- | --- |
| Password + 2FA, terlama | 3,2–3,4 s | 1,1–1,2 s |
| SSO + 2FA, terlama (termasuk IdP) | 3,7–4,3 s | 1,0–1,2 s |
| Campuran, terlama | 3,1–3,9 s | 0,8–0,9 s |
| Koneksi database baru per run | 3.095 | 29 |
| CPU database puncak | 119–134% satu inti | 9% |

**Penyebab dan perbaikan.** Bawaan GoTrue menutup koneksi database yang menganggur, sehingga login
bersamaan terus membuka koneksi baru; di Postgres setiap koneksi baru berarti proses baru dan
pemeriksaan SCRAM. `deploy/compose.yml` kini mengatur `GOTRUE_DB_MAX_POOL_SIZE` dan
`GOTRUE_DB_MAX_IDLE_POOL_SIZE` ke 10, sama dengan Supabase lokal. Puncak koneksi database seluruh
layanan 31, masih di bawah ±40 yang diminta dari database eksternal (`deploy/README.md`).

### Belum diuji

- **Server 4 dan 8 vCPU** belum diukur terpisah. Panduan ukuran di `deploy/README.md` untuk
  keduanya adalah perkiraan dari angka 2 vCPU, karena beban ini terikat CPU dan tersebar di
  beberapa container.

## Matriks browser (`tests/perf/playwright.compat.config.ts`)

Isi uji per browser:

- **Visitor:** peta tampil, cari "Radiologi", lalu rute dari titik asal.
- **Admin:** masuk, lalu editor peta.
- **HP:** Admin Penutupan tanpa geser horizontal.

| Proyek | Mesin (bawaan Playwright 1.56.1) | Hasil |
| --- | --- | --- |
| chromium (Chrome, Edge) | Chromium | Lulus |
| webkit (Safari desktop) | WebKit | Lulus |
| android (Pixel 7) | Chromium mobile | Lulus (Visitor + Penutupan) |
| iphone (iPhone 13) | WebKit mobile | Lulus (Visitor + Penutupan, setelah perbaikan header) |
| firefox | Firefox | Tidak terverifikasi: Firefox headless di kontainer tanpa GPU tidak menyediakan WebGL |

Browser bermerek dan sistem ponsel (2026-12-27, `uji-perangkat.yml`):

| Sasaran | Visitor | Admin |
| --- | --- | --- |
| Edge 159 dan Firefox 162, Windows Server 2025 | Lulus | Lulus, Supabase sungguhan |
| Safari 27.2, macOS 15.8.3 | Lulus; peta dibuktikan dari isi kanvasnya | Lulus, jawaban API dari rekaman |
| Chrome 133, emulator Android 10 dan 16 | Lulus | – |
| Safari, simulator iOS 15.5, 18.6, 26.5 | Lulus dalam mode teks; peta tidak bisa diuji | – |

Celah dan rencana:

- **Firefox tanpa WebGL.** Dulu Visitor menampilkan "Terjadi kesalahan" umum dan pencarian ikut
  tidak tersedia. Sudah ditangani di T-512: pencarian dan rute tetap jalan tanpa peta
  (`e2e/tests/visitor-nowebgl/T-512-no-webgl.spec.ts`).
  - Firefox resmi di Windows sudah diuji 2026-12-27 dan petanya tampil (tabel di atas).
- **iOS 15.0 sampai 15.3 tidak didukung** (diuji di 15.2). Safari-nya belum mengenal `@layer` dan
  `Object.hasOwn`, jadi gaya halaman hilang dan peta gagal. NFR-COMP-02 menyebut iOS 15 ke atas;
  pemilik perlu memilih antara menaikkan batas ke iOS 15.4 atau menambah dependensi polyfill.
- **Belum diuji.** iPhone dan HP Android fisik, Safari di Mac fisik, dan versi sebelum yang terbaru
  dari Edge, Firefox, dan Safari.

## Aksesibilitas (`tests/perf/specs/a11y.perf.ts`)

- **Cakupan:** `@axe-core/playwright` 4.11, aturan WCAG 2.0/2.1 A dan AA.
- **Halaman:** 15 halaman.
  - Visitor: awal ID, awal EN, kartu lokasi, rute.
  - Info Point 1080 × 1920.
  - Admin: masuk, Venue, Lokasi, Penutupan, Titik Asal, Publish, Pengaturan, Pengguna, Lisensi,
    editor peta.
- **Hasil akhir:** 0 pelanggaran di semua tingkat, setelah perbaikan 3 di atas.
- **Batas:** kontras dan target sentuh di dalam kanvas peta tidak diperiksa axe. Keduanya
  sudah diuji di T-006 dan T-408.

`@axe-core/playwright` (MPL-2.0) menjadi devDependency `tests/perf` saja, tidak ikut produk
(keputusan pemilik 2026-10-05).
