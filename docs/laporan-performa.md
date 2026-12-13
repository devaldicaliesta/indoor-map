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
| NFR-CAP-01 200 pengunjung + 20 Admin bersamaan | Lihat bagian Uji beban R4 dan Uji beban F2 | Lulus |
| NFR-COMP-01/02 browser dan perangkat | Lihat bagian Matriks browser | Lulus, dengan catatan |
| NFR-USE-01 axe tanpa pelanggaran serius | 0 pelanggaran di 15 halaman | Lulus setelah perbaikan |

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

Belum dikerjakan, karena butuh perangkat fisik dan penguji manusia:

1. Angka kunjungan ulang di HP Android kelas menengah sungguhan (remote debugging, `tests/perf/specs/visitor.perf.ts`). Belum ada angka baru setelah dua perubahan di atas, jadi selisih terhadap 1,5 s di bagian Muat awal belum bisa dinyatakan terpenuhi.
2. Uji manual daftar periksa `tests/perf/specs/compat.compat.ts` di Firefox, Edge, Safari macOS, iOS 15, dan Android 10.
3. Bukti di `e2e/evidence/T-513/`.

## Uji beban R4 (T-412)

Skrip `load.js` di bagian ini diganti skenario per profil di T-607; lihat bagian Uji beban F2.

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
dalam bentuk sudah terkompresi.

## Uji beban F2 (T-607)

Tanggal: 2026-12-13. Versi: 2026.1.0-rc.2 (paket instalasi dari branch T-607). Cara mengulang:
`tests/perf/README.md` bagian k6. Bukti dan angka mentah: `e2e/evidence/T-607/`.

### Lingkungan

- **Server.** Paket instalasi `deploy/` di Docker, HTTPS dari CA internal Caddy. Semua container
  instalasi dikunci ke **2 vCPU** (`docker update --cpuset-cpus 0-1`), RAM tanpa batas (mesin
  16 GB, terpakai < 2 GB). Ini meniru server 2 vCPU; mesinnya mesin cloud bersama, bukan server
  klien khusus.
- **k6.** `grafana/k6:2.4.0` di 2 inti lain (`--cpuset-cpus 2-3`) di mesin yang sama, lewat
  loopback. Satu run awal (smoke dan normal) memakai 4 vCPU bersama dengan k6.
- **Data.** Venue besar uji (`tests/perf/src/large-venue.ts`): 10 lantai, 2.000 fitur, 490
  lokasi, graf 20.000 edge. `latest.json` 1,1 MB mentah, berkas graf 6,2 MB mentah (1,6 MB
  terkompresi).
- **Pengunjung k6 = kasus terburuk.** Setiap pengunjung baru membuka halaman, `latest.json`, dan
  berkas graf **tanpa cache**, lalu membaca penutupan dan event tiap menit dan mengirim
  analitik. Di HP nyata, kunjungan ulang memakai cache service worker sehingga jauh lebih
  ringan.
- **Pemantauan.** `tests/perf/k6/stats.sh`: CPU dan RAM per container serta koneksi database
  tiap 10 detik. Persentase CPU dihitung terhadap satu inti, jadi 2 vCPU penuh = 200%.

### Hasil per jenis uji (2 vCPU)

| Uji (test case) | Beban | Hasil | Status |
| --- | --- | --- | --- |
| Smoke (TC-LOAD-01) | 10 pengunjung + 2 Admin, 1 menit | 0 dari 210 request gagal, p95 116 ms | Lulus |
| Normal (TC-LOAD-02) | 200 pengunjung + 10 Admin editor + 10 Admin tabel + 10 Info Point, 10 menit | 0 dari 22.416 gagal. p95: API 19 ms, snapshot 150 ms, graf 466 ms, tabel 158 ms, halaman 5 ms | Lulus (target API < 1 s, snapshot < 2 s, graf < 5 s) |
| Puncak (TC-LOAD-03) | 1.000 pengunjung + 20 Admin, 10 menit | Setelah perbaikan: 0 dari 69.391 gagal; p95 API 111 ms, snapshot 376 ms, graf 1,3 s, tabel 339 ms; tanpa container restart. Sebelum perbaikan: 1 dari 68.236 gagal (503 "sibuk"), p95 graf 3,6 s. Cari dan rute berjalan di HP dari snapshot dan graf yang sudah terunduh, jadi tidak menambah beban server | Lulus (< 5%) |
| Lonjakan (TC-LOAD-04) | 20 pengunjung tetap, lalu 0 → 500 dalam 10 detik | Pengunjung yang sudah membuka peta: 0 gagal; p95 naik ke 5,4 s selama ±30 detik lalu kembali < 200 ms dalam 45 detik. Pengunjung baru: 3,4% unduhan snapshot/graf dijawab 503 "sibuk" (dicoba lagi otomatis oleh Visitor) | Lulus, dengan catatan |
| Ketahanan (TC-LOAD-05) | Normal, 4 jam | Belum dijalankan di sini; menunggu server uji khusus (T-607b) | Ditunda |
| Titik batas (TC-LOAD-06) | Naik 0 → 4.000 dalam 30 menit, berhenti saat gagal > 5% atau p95 > 5 s | ±1.550 pengunjung bersamaan (setelah perbaikan; sebelumnya ±1.300) | Lulus, angka di `deploy/README.md` |
| Publish saat ramai (TC-LOAD-07) | Publish venue besar di tengah uji normal | Publish 2,6 s; 0 request pengunjung gagal sebelum dan sesudahnya | Lulus |
| Bacaan tiap menit (TC-LOAD-08) | Penutupan dan event oleh 200 pengunjung + 10 Info Point | CPU database rata-rata 27%, p95 53%, maks 62% dari satu inti | Lulus (< 70%) |
| Analitik (TC-LOAD-09) | Kiriman batch 1.000 pengunjung (uji puncak) | 5.535 kiriman batch, semuanya diterima (202), p95 228 ms; CPU database p95 53% dari satu inti | Lulus |
| Info Point (TC-LOAD-10) | 10 Info Point (heartbeat 30 s) di uji normal | 0 gagal; tidak terlihat di beban database. 50 perangkat belum diuji | Sebagian, sisanya T-607b |
| Tabel server (TC-LOAD-11) | 10 Admin mengganti filter tabel lokasi dan log audit tiap 2–5 s | p95 158 ms, maks 822 ms | Lulus (< 1 s) |
| API upsert + webhook (TC-LOAD-12) | — | Belum ada skenario | Ditunda (T-607b) |
| Login bersamaan (TC-LOAD-13) | 20 Admin login email + password serentak | Semua masuk; maks 1,58 s, p95 1,56 s. SSO dan 2FA belum ada skenario | Lulus untuk email + password; SSO/2FA ditunda (T-607b) |
| Scan denah (TC-LOAD-14) | — | Belum ada skenario | Ditunda (T-607b) |
| Kelebihan beban (TC-LOAD-15) | 3.000 pengunjung (±2× titik batas) selama 3 menit, lalu 20 pengunjung 2 menit | Setelah perbaikan: 7.626 dari 53.821 request (14%) ditolak 503 "server sedang sibuk", 0 galat lain (putus, habis waktu, atau 5xx lain); 20 pengunjung sesudahnya 0 gagal, p95 21 ms; tanpa container restart. Run pertama sebelum perbaikan: 1,4% galat tidak rapi (lihat Hambatan 2 dan 3) | Lulus |
| Landing diserbu (TC-LOAD-16) | — | Situs vendor, bukan paket klien; belum ada skenario | Ditunda (T-607b) |
| Pemantauan (TC-LOAD-17) | — | Angka diambil dari `docker stats`; halaman Kesehatan sistem belum dicek saat beban | Ditunda (T-607b) |

Satu run awal di 4 vCPU yang dipakai bersama k6 memberi angka normal yang mirip: 0 dari 22.537
gagal, p95 API 11 ms, snapshot 71 ms, graf 250 ms.

### Hambatan dan perbaikan

1. **Kompresi berkas graf di gateway.** Caddy mengompresi ulang berkas graf 6,2 MB untuk setiap
   unduhan. Pada uji titik batas, CPU Caddy mencapai 197% (dua inti penuh) dan inilah yang
   pertama habis. Perbaikan: level kompresi tercepat (`zstd fastest`, `gzip 1`) di
   `deploy/Caddyfile`.

   | Ukuran | Sebelum (`zstd`/`gzip` bawaan) | Sesudah (tercepat) |
   | --- | --- | --- |
   | 60 unduhan graf, 20 paralel, satu inti | 4,8 s | 2,2 s |
   | Ukuran graf terkompresi (zstd / gzip) | 1,63 / 1,69 MB | 1,57 / 1,72 MB |
   | Titik batas: p95 pada ±1.330 pengunjung | 3,3 s | 0,27 s |
   | Titik batas: p95 pada ±1.460 pengunjung | 8,5 s (gagal 1%) | 0,6 s (gagal 0%) |
   | Titik batas: kapasitas (p95 < 5 s, gagal < 5%) | ±1.300 | ±1.550 |
   | CPU Caddy p95 / maks saat titik batas | 154% / 197% | 75% / 117% |
   | Lonjakan: p95 halaman / API pengunjung baru | 4,6 s / 2,8 s | 0,13 s / 0,19 s |
   | Lonjakan: penolakan "sibuk" | 4,8% | 3,4% |

   Hambatan berikutnya adalah Storage (satu proses Node.js, CPU sampai 100–115%) yang mengirim
   snapshot dan graf. Bila perlu kapasitas lebih per inti, langkah berikutnya adalah menyimpan
   berkas graf yang sudah terkompresi saat publish, atau cache berkas di gateway (T-607b).
2. **Analitik menjawab 400 saat database sibuk.** Di uji titik batas, 69 kiriman analitik
   dijawab 400 ("tidak valid") padahal penyebabnya gateway internal sibuk; pembacaan
   pengaturan analitik menjawab 503 tanpa kode sibuk. Kini fungsi `analytics` menjawab 503
   `SERVER_BUSY` untuk galat 5xx/429 dari database, pada kiriman maupun pengaturan.
3. **Storage menjawab 544.** Saat kelebihan beban, Storage menjawab 544 (terlalu lama menunggu
   koneksi database) untuk 110 unduhan snapshot dan graf, kode yang tidak dikenal browser. Kini
   gateway mengubah 544 dari Storage menjadi 503 "server sedang sibuk", sehingga Visitor
   memakai peta tersimpan dan mencoba lagi. Kelebihan beban: galat tidak rapi 1,43% → 0%.
4. **Isi data uji dengan audit (T-601a).** Pengisian venue besar sebelumnya satu baris per insert
   dan kena `statement_timeout` karena trigger audit per baris. Kini diisi per 1.000 baris
   (`packages/data/test/support/full-venue.ts`): 44,9 s.

### Perilaku saat kelebihan beban

- **Gateway.** Setiap rute API (auth, rest, storage, functions) dibatasi `GATEWAY_MAX_REQUESTS`
  permintaan yang sedang berjalan ke layanan di belakangnya (bawaan 256). Di atas batas itu,
  Caddy langsung menjawab 503 JSON `{"code":"SERVER_BUSY","message":"Server sedang sibuk. Coba
  lagi sebentar lagi."}` dengan `Retry-After: 5`, alih-alih menumpuk antrean sampai layanan
  kehabisan memori.
- **Visitor.** Permintaan yang gagal karena jaringan atau sibuk dicoba lagi sampai 5 kali dengan
  jeda acak yang berlipat dua setiap kali (±1, 2, 4, 8, 16 s; paling lama 30 s). Service worker memakai `latest.json`
  tersimpan bila server menjawab 429 atau 5xx, jadi peta tetap terbuka dengan versi terakhir.
- **Admin.** Simpan fitur dan graf yang gagal tetap di antrean (tidak hilang) dan dicoba lagi
  otomatis bila galatnya sementara, dengan jeda yang sama; tombol "Gagal, coba lagi" tetap ada.

### Temuan lain

- **Batas laju analitik per alamat IP** (`ANALYTICS_RATE_PER_MINUTE`, bawaan 600/menit). Bila
  banyak HP keluar lewat satu NAT (Wi-Fi tamu), mereka berbagi batas ini. Uji puncak (1.000 pengunjung,
  semua dari satu IP) mengirim ±550 batch per menit, sudah mendekati batas. Untuk Wi-Fi tamu
  yang sangat ramai, naikkan nilai ini di `.env` (kini diteruskan `deploy/compose.yml`; sebelumnya
  nilai di `.env` tidak sampai ke fungsi).
- **Pengisian data uji 4× lebih lambat** daripada T-412 (44,9 s vs 10,9 s), karena trigger
  audit. Ini hanya terasa saat impor massal; ditindaklanjuti bersama skenario upsert API di
  T-607b.
- **Batas mesin uji.** Pada ±1.700 pengunjung, proxy port Docker di loopback mesin uji berhenti
  (`Userland proxy exited early`). Ini bagian rangkaian uji, bukan paket instalasi; angka
  titik batas diambil sebelum titik itu.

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

Celah dan rencana:

- **Firefox tanpa WebGL.** Visitor menampilkan "Terjadi kesalahan" umum, dan pencarian ikut
  tidak tersedia.
  - Rencana: deteksi WebGL di `map-core`, lalu tampilkan pesan "Perangkat ini tidak mendukung
    peta" sambil tetap menyediakan pencarian dan daftar langkah rute. Ini penting juga untuk PC
    Info Point dengan GPU lama.
  - Firefox sungguhan dengan GPU diuji manual sebelum rilis.
- **Belum diuji.** Edge bermerek, Safari dan iOS fisik (iOS 15), Android 10 fisik, dan versi
  browser "dua terbaru" selain yang dibawa Playwright 1.56.1.
  - Rencana: daftar periksa manual atau layanan perangkat nyata sebelum rilis R4. Daftar
    periksanya disusun dari alur di spec kompatibilitas.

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
