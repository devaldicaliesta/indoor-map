# Bukti T-513 · Browser bermerek dan sistem ponsel (TC-HRD-05, TC-HRD-06)

Tanggal 2026-12-27, workflow `.github/workflows/uji-perangkat.yml`, run
[52125261629](https://github.com/devaldicaliesta/indoor-map/actions/runs/52125261629), commit `2cc3520f`. Semua
sasaran berjalan di runner GitHub. **Simulator iOS dan emulator Android bukan
perangkat sungguhan**; angka waktunya hanya keterangan dan tidak menggantikan HP kelas menengah.

## Hasil

| Sasaran | Versi | Peta | Cari dan rute | Ganti lantai | Admin: masuk, editor peta |
| --- | --- | --- | --- | --- | --- |
| Edge bermerek, Windows Server 2025 (26100) | 159.0.4402.55 | Lulus | Lulus | Lulus | Lulus |
| Firefox resmi, Windows Server 2025 (26100) | 162.0 | Lulus | Lulus | Lulus | Lulus |
| Safari, macOS 15.8.3 | 27.2 | Lulus di kanvas, tidak bisa difoto | Lulus | Lulus di kanvas | Lulus; gambar peta tidak bisa difoto |
| Chrome, emulator Android 10 (API 29) | 133.0.6943.137 | Lulus | Lulus | Lulus | – |
| Chrome, emulator Android 16 (API 36) | 133.0.6943.137 | Lulus | Lulus | Lulus | – |
| Safari, simulator iOS 15.5 (iPhone 8) | bawaan sistem | Tidak bisa diuji | Lulus, mode teks | Tidak bisa diuji | – |
| Safari, simulator iOS 18.6 (iPhone SE gen 3) | bawaan sistem | Tidak bisa diuji | Lulus, mode teks | Tidak bisa diuji | – |
| Safari, simulator iOS 26.5 (iPhone 17) | bawaan sistem | Tidak bisa diuji | Lulus, mode teks | Tidak bisa diuji | – |

Cara menilainya:

- **Peta.** Isi kanvas peta dibaca langsung dari WebGL dan harus berisi gambar, bukan hanya penanda
  siap di halaman. Fotonya juga harus menampilkan peta bila segitiga WebGL polos tampil di foto.
- **Cari dan rute.** Setiap langkah rute harus sama dengan hasil Chromium.
- **Tata letak.** Halaman tidak boleh bergeser horizontal; di simulator iOS, kolom cari harus
  setinggi 44 px atau lebih.

## Pendekatan

- **Visitor dan Admin di macOS memakai rekaman.** Job `siapkan` (Ubuntu) menyalakan Supabase lokal,
  menerbitkan venue uji, lalu merekam semua jawaban API dan Storage. Job lain menyajikan build
  produksi dan rekaman itu dengan satu server Node (`tests/perf/src/app-server.ts`). Permintaan yang
  tidak terekam dijawab 501 dan menggagalkan uji Visitor.
- **Admin di Windows memakai Supabase sungguhan** di WSL2 pada runner yang sama. Di Safari macOS
  Admin memakai rekaman, karena runner macOS tidak bisa menjalankan Docker.
- **Browser desktop dan Android** dikendalikan driver resminya (msedgedriver, geckodriver,
  safaridriver, chromedriver).
- **Simulator iOS** dibuka dan difoto dengan `simctl`, dan alurnya berjalan dari dalam halaman
  (`tests/perf/src/page-flow.ts`). safaridriver kehilangan sesinya saat proses GPU simulator tumbang.
- **Chrome di emulator** diambil dari image API 36, karena Chrome bawaan image API 29 sudah usang dan
  tidak bisa diperbarui tanpa akun Google.

## Catatan run

- `admin-windows` gagal pada percobaan pertama ("fetch failed" ke Supabase di WSL2, sebelum browser
  dibuka) dan lulus saat diulang pada commit yang sama. Sesudahnya workflow memeriksa dulu bahwa
  Supabase terjangkau dari Windows.
- iOS 15.5 dan 18.6 sempat dibatalkan GitHub karena runner macOS penuh, lalu lulus saat diulang.
- Di simulator iOS 15.5, Safari tiga kali tidak membuka alamat yang diminta dalam 60 detik (dua di uji
  mode teks, satu di halaman pembanding) dan baru membukanya pada permintaan kedua. Polanya sama di
  run 52120300092. Tidak terjadi di iOS 18.6 dan 26.5. **Sebabnya belum terbukti.** Waktu tunggunya
  tidak masuk ke angka di bawah.

## Waktu (keterangan)

Median, server di mesin yang sama, tanpa pembatasan jaringan atau CPU. Rute diukur dari ketukan
"Rute ke sini" sampai langkah terlihat, di venue uji besar (T-215, target < 1 detik).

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

Emulator memakai CPU server dan GPU perangkat lunak, jadi angkanya tidak bisa disamakan dengan HP.
Target kunjungan ulang 1,5 detik di HP kelas menengah **belum terbukti**.

## Yang tidak bisa diuji di runner

- **Peta di simulator iOS.** Proses GPU Safari tumbang begitu halaman memakai uniform buffer WebGL2,
  yang dipakai MapLibre. Halaman pembanding tanpa kode PanduArah (`tests/perf/src/webgl-page.ts`)
  menunjukkan hal yang sama: segitiga tanpa uniform buffer tergambar, dengan uniform buffer konteks
  WebGL hilang (galat 37442) atau halaman mati. Laporan tumbangnya menunjuk
  `ProgramExecutableMtl::setupDraw` dan `SimMetalHost`. Terjadi di iOS 15.5, 18.6, dan 26.5, juga di
  runner Intel. Perlu iPhone sungguhan.
- **Foto peta di Safari macOS.** Segitiga WebGL polos pun tidak muncul di layar runner, walau isi
  kanvasnya benar. Karena itu peta dibuktikan dari isi kanvasnya. Perlu Mac sungguhan untuk melihat
  tampilannya.
- **iOS 15.0.** Runtime 15.0 bisa diunduh tetapi ditolak ("not supported on hosts after macOS
  14.99.0"). Runtime 15.2, 15.4, dan 15.5 bisa dipasang.
- **Android API 37.** Layanan sistem emulatornya tidak pernah stabil di runner (2 percobaan), jadi
  diganti API 36.

## Bug yang ditemukan

| Temuan | Tindakan | Test |
| --- | --- | --- |
| Visitor kosong di iOS 15 (`SyntaxError: Unexpected token '{'`), karena build memakai blok `static {}` yang baru ada di Safari 16.4. Terbukti di iOS 15.5 dan 15.2 (run 52085875750) | Diperbaiki: `build.target` di `apps/visitor/vite.config.ts` mencakup Safari 15 | `apps/visitor/test/build-target.test.ts`, simulator iOS 15.5 |
| iOS 15.0 sampai 15.3 tetap tidak didukung: gaya hilang karena `@layer` baru ada di Safari 15.4, dan peta gagal karena `Object.hasOwn` (iOS 15.2, run 52090898041) | **Belum diperbaiki, perlu keputusan pemilik.** NFR-COMP-02 menyebut iOS 15 ke atas. Pilihannya: batas minimum menjadi iOS 15.4, atau menambah dependensi PostCSS dan polyfill | – |
| Build Admin dan landing masih memakai target bawaan Vite, jadi kosong di Safari sebelum 16.4 | Dilaporkan, di luar berkas task ini | – |
| Di Safari macOS, kotak centang Node dan Edge di panel "Graf jalur" Admin tidak terlihat (`safari-macos-admin-editor.png`); di Edge dan Firefox terlihat | Dilaporkan. Belum diketahui apakah ini aplikasi atau layar runner; perlu dilihat di Mac sungguhan | – |
| Di HP, pemilih lantai menyusut menjadi garis tipis saat sheet setengah terbuka (terlihat di `android-36-rute.png`) | Dilaporkan, perlu keputusan UX | – |

## Gambar

Semua gambar dari run di atas, kecuali yang disebut lain. Nama venue "Perf Contoh" dan "Uji
perangkat" dibuat otomatis oleh uji.

| Berkas | Isi |
| --- | --- |
| `edge-windows-rute.png` | Rute Lobi Utama ke Radiologi, 10 m: garis biru di peta, langkah di sheet bawah. Jendela Edge selebar 1020 px memakai tata letak sheet |
| `edge-windows-admin-editor.png` | Editor Peta Admin dengan denah dan graf jalur; pita kuning meminta layar minimal 1280 px |
| `firefox-windows-lantai-lain.png` | Lantai L2 terpilih, denah dan label Radiologi tampil |
| `firefox-windows-admin-editor.png` | Editor Peta Admin: denah, graf jalur, "Geometri valid", "Draft tersimpan" |
| `safari-macos-rute.png` | Lima langkah rute di panel kiri; **area peta kosong** di foto (batas runner di atas) |
| `safari-macos-peta-kanvas.png` | Isi kanvas WebGL Safari yang dibaca dari halaman: denah GF, Radiologi, titik asal |
| `safari-macos-lantai-lain-kanvas.png` | Isi kanvas yang sama setelah pindah ke L2: denahnya berbeda |
| `safari-macos-admin-editor.png` | Editor Peta Admin dengan daftar fitur (39 fitur, 32 edge); area peta kosong di foto |
| `android-29-rute.png` | Emulator Android 10: garis rute di peta, ringkasan ± 1 menit, 10 m |
| `android-29-lantai-lain.png` | Emulator Android 10: lantai L2 terpilih |
| `android-36-rute.png` | Emulator Android 16: rute yang sama; pemilih lantai hanya tampak sebagai garis tipis di atas 2D/3D |
| `ios-15.5-mode-teks-rute.png` | Simulator iOS 15.5: rute dalam mode teks |
| `ios-18.6-mode-teks-rute.png` | Simulator iOS 18.6: rute dalam mode teks |
| `ios-26.5-mode-teks-rute.png` | Simulator iOS 26.5: rute dalam mode teks; sebagian tertutup petunjuk bawaan Safari |
| `ios-15.5-sebelum-perbaikan.png` | Halaman kosong di iOS 15.5 sebelum `build.target` diperbaiki (run 52085875750) |
