# Bukti T-555 · Lapisan keselamatan + mode teks

Tanggal 2026-11-30, Supabase lokal (`pnpm db:reset`), Visitor di HP 360 × 740. Venue contoh
kawasan industri (Gedung Produksi, Gedung Utama, Area Luar). Gambar diperiksa 2026-12-16.

| Berkas | Spec | Isi |
| --- | --- | --- |
| `01-lapisan-keselamatan.png` | `e2e/tests/visitor/f2/T-555-safety-text-mode.spec.ts` (TC-NVX-08) | Chip **Keselamatan** dipilih: sheet "Keselamatan · 12 tempat" berisi daftar per jenis (APAR 6, …) dan tombol utama **Rute ke pintu keluar terdekat**; ikon pintu keluar tampil di peta |
| `02-rute-pintu-keluar-terdekat.png` | sama (TC-NVX-08) | Rute dari Pos Masuk Produksi ke Pintu Darurat terdekat: ± 1 menit, 5 m, lantai GF, langkah Mulai → Jalan lurus 5 m → Tiba |
| `03-tautan-mode-teks-difokus.png` | sama (TC-NVX-09) | Tab pertama memunculkan tautan lewati "Buka mode teks: cari dan rute tanpa peta" dengan cincin fokus kuning di atas peta (tersembunyi sampai difokus) |
| `04-mode-teks-hasil-cari.png` | sama (TC-NVX-09) | Mode teks: peta tidak digambar, halaman satu kolom dengan tombol **Tampilkan peta**; mencari "gudang" memberi 3 hasil beserta gedung, lantai, dan jam buka |
| `05-mode-teks-rute.png` | sama (TC-NVX-09) | Rute lengkap dalam mode teks ke Gudang Suku Cadang C: ± 5 menit, 280 m, tiga segmen (Gedung Produksi GF, Area Luar, Gedung Utama GF), 15 langkah termasuk keluar/masuk gedung |

Spec berisi tiga test (TC-NVX-08, TC-NVX-09, dan audit axe WCAG 2.2 AA untuk cari dan rute dengan
peta, mode teks, dan lapisan keselamatan): lulus 3 run beruntun (9/9), 0 pelanggaran serius atau
kritis. Seluruh E2E Visitor dan tanpa WebGL 50/50.

Perbaikan dari audit axe saat bukti ini dibuat: nama tombol bahasa memuat teks yang terlihat
("EN English", WCAG 2.5.3); peta di bawah sheet penuh dibuat `inert` (2.4.11); kolom kontrol peta
di HP naik di atas sheet setengah (2.5.8).

## Pembaca layar sungguhan (2026-12-27)

Workflow `.github/workflows/uji-pembaca-layar.yml`, run
[52125261571](https://github.com/devaldicaliesta/indoor-map/actions/runs/52125261571), commit `2cc3520f`. Spec
`e2e/screen-reader/T-555-text-mode.reader.ts` menekan tombol keyboard lewat sistem operasi, membaca
ucapan dari pembaca layarnya, dan gagal bila satu langkah saja tidak diucapkan berurutan.

| Pembaca layar | Sistem (runner GitHub) | Browser | Hasil | Log ucapan |
| --- | --- | --- | --- | --- |
| NVDA 2026.3.3, bahasa antarmuka Indonesia | Windows Server 2025, build 26100 | Chrome 159.0.8154.59 | Lulus | `pembaca-layar/nvda-id-chrome.txt` |
| NVDA 2026.3.3, bahasa antarmuka Inggris | sama | Chrome 159.0.8154.59 | Lulus | `pembaca-layar/nvda-en-chrome.txt` |
| NVDA 2026.3.3, bahasa antarmuka Inggris | sama | Firefox 162.0 | Lulus | `pembaca-layar/nvda-en-firefox.txt` |
| VoiceOver | macOS 15.8.3 (24H241) | Safari 27.2 | Lulus | `pembaca-layar/voiceover-macos-15.txt` |
| VoiceOver | macOS 26.7.3 (25G342) | Safari 27.2 | Lulus | `pembaca-layar/voiceover-macos-26.txt` |

Visitor memakai build produksi. Data venue dijawab dari rekaman Supabase lokal yang dibuat job
`siapkan` di run yang sama (`tests/perf/src/app-server.ts`), karena runner macOS tidak punya Docker.

Yang diperiksa, semuanya dari teks yang diucapkan:

1. Tautan "Buka mode teks: cari dan rute tanpa peta" beserta perannya (tombol).
2. Setelah Enter, fokus masuk ke kolom "Cari lokasi" dan perannya disebut.
3. Mengetik "gudang": "3 hasil untuk gudang" diumumkan setelah selesai mengetik.
4. Tiap hasil: nama, gedung, lantai, dan jam buka ("Gudang Suku Cadang C, Suku Cadang · Gudang
   Utama · GF, Buka 24 jam").
5. Membuka hasil pertama: nama lokasinya disebut sebagai judul.
6. "Rute ke sini": "Rute ke Gudang Suku Cadang C siap: ± 5 menit, 280 m, 15 langkah."
7. Panel rute: asal, tujuan, waktu dan jarak, tiga lantai yang dilewati, lalu 15 langkah berurutan
   dari "Mulai dari Pos Masuk Produksi" sampai "Tiba di Gudang Suku Cadang C".
8. "Tutup rute": "Rute ditutup." diumumkan dan fokus berada di panel kategori. "Tampilkan peta":
   nama venue disebut.

NVDA dijalankan sekali per browser, VoiceOver empat kali berturut-turut per versi macOS (8 dari 8
lulus).

**Jeda uji dipersingkat sebelum run ini.** Di run 52104165824 VoiceOver lulus 1 dari 4 di macOS 15 dan
3 dari 4 di macOS 26. Selalu kurang satu ucapan, "Gudang Utama GF" di daftar lantai: kursor sampai di
sana, tetapi yang terdengar hanya petunjuk "You are currently on a selectable text". Uji menunggu 1,2
detik di setiap elemen, cukup lama sampai petunjuk VoiceOver ikut keluar. Dengan jeda 0,7 detik elemen
yang sama dibacakan di 12 dari 12 ulangan (run ini dan 52120300167), tanpa mengubah Visitor dan tanpa
mengurangi pemeriksaan. Jadi ringkasannya bisa dijangkau dan dibacakan. Pengguna yang berhenti lama di
satu elemen bisa saja mendengar petunjuk itu; sebab pastinya di dalam VoiceOver tidak dibuktikan.

| Gambar | Isi |
| --- | --- |
| `pembaca-layar/voiceover-macos-15-tautan.png` | Tautan mode teks difokus; panel teks VoiceOver menampilkan "Buka mode teks: cari dan rute tanpa peta, tombol" |
| `pembaca-layar/voiceover-macos-15-akhir-rute.png` | Akhir daftar langkah; panel VoiceOver menampilkan "Tutup rute, tombol" |
| `pembaca-layar/nvda-id-chrome-hasil.png` | "gudang" diketik, tulisan "3 hasil" dan tiga Gudang Suku Cadang dengan "Buka 24 jam" |
| `pembaca-layar/nvda-en-firefox-akhir-rute.png` | Akhir daftar langkah di Firefox, dari "Belok kiri" sampai "Tiba di Gudang Suku Cadang C" |

### Bahasa yang dipakai

- Halaman memakai `lang="id"`. VoiceOver membacanya dengan suara Indonesia Damayanti: selama uji,
  proses suara macOS membuka berkas suaranya (`pembaca-layar/voiceover-macos-15-berkas-suara.txt`).
- NVDA pindah ke bahasa `id` untuk teks halaman (tanda `[id]` di log). Image Windows ini tidak punya
  suara Indonesia, jadi NVDA menyebut "Indonesian (not supported)" dan memakai suara Inggris. Di
  Windows dengan paket suara Indonesia hal itu belum diuji.
- Nama dari `aria-label` (misalnya "Cari lokasi") tetap dibaca NVDA dengan bahasa bawaannya
  (tanda `[en_US]`). Halaman tidak bisa mengubahnya.

### Bug yang ditemukan dan diperbaiki

Log sebelum perbaikan ada di `pembaca-layar/sebelum/` (NVDA run 52074097900, VoiceOver run
52072162132).

| Yang terdengar sebelumnya | Perbaikan | Test |
| --- | --- | --- |
| Setelah "Buka mode teks", fokus hilang; kolom cari baru tercapai setelah 5 kali Tab | Fokus masuk ke kolom cari; saat mode teks ditutup, fokus ke judul venue (`use-text-mode-focus.ts`) | `T-555-keyboard-focus.spec.ts`, spec pembaca layar |
| Setelah membuka hasil cari, NVDA diam dan VoiceOver hanya menyebut "web content" | Fokus pindah ke judul lokasi (`use-panel-focus.ts`, `panel-view.ts`) | sama, ditambah `panel-view.test.ts` |
| Setelah "Rute ke sini" tidak ada ucapan; pengguna tidak tahu rute sudah siap | Panel rute difokus dan ringkasannya diumumkan (`use-announcement.ts`, kunci `route.ready` ID dan EN) | sama |
| Jumlah hasil diumumkan di setiap ketikan, sehingga "3 hasil" terpotong gema huruf VoiceOver dan tidak pernah terdengar (run 52096910901) | Diumumkan sekali setelah selesai mengetik: "3 hasil untuk gudang" (`search-results.tsx`, kunci `search.ready` ID dan EN) | sama |
| VoiceOver kadang diam setelah panel berganti, karena fokus pindah pada saat yang sama dengan penggantian isi halaman (run 52090898016) | Fokus pindah 0,4 detik setelah isi baru tampil (`focus.ts`) | spec pembaca layar, VoiceOver diulang empat kali |
| Setelah "Tutup rute", VoiceOver kadang hanya memberi petunjuk "You are currently on a navigasi" tanpa menyebut apa yang terjadi (run 52096910901 dan 52100136515) | "Rute ditutup." diumumkan (`use-route-ended.ts`, kunci `route.ended` ID dan EN) | `T-555-keyboard-focus.spec.ts`, spec pembaca layar |
| macOS mengoreksi "gudang" menjadi "guiding", lalu hasilnya kosong (run 52102488505). Pengguna Mac dan iPhone dengan keyboard Inggris bisa mengalaminya, dengan atau tanpa pembaca layar | Koreksi otomatis dimatikan di kolom cari (`search-field.tsx`) | sama |
| NVDA menyambung kata: "Gudang Suku Cadang CSuku Cadang · Gudang Utama · GFBuka 24 jam" | Pemisah yang hanya terbaca pembaca layar (`spoken-parts` di `index.css`, `list-row.tsx`) | spec pembaca layar |
| NVDA menyambung ringkasan: "± 5 menit280 m" | Spasi di antara waktu dan jarak (`route-panel.tsx`) | spec pembaca layar |

## Belum

- **VoiceOver di iPhone** (TC-NVX-09). Simulator iOS tidak punya VoiceOver, jadi gerakan usap dan
  suaranya hanya bisa diuji di iPhone sungguhan.
- **NVDA dengan suara Indonesia.** Perlu PC Windows dengan paket suara Indonesia dan perangkat audio.
- **Penilaian orang.** Uji ini membuktikan apa yang diucapkan dan urutannya, bukan apakah alurnya
  nyaman bagi pengguna tunanetra.
