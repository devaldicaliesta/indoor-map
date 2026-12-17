# T-622 · Dasbor Keramaian di Admin — bukti

Dijalankan 2026-12-17 di sesi cloud dengan Supabase lokal (`supabase start`, `pnpm db:reset`) dan
server dev dari konfigurasi Playwright. Chromium di kontainer ini lebih lama dari versi
`@playwright/test` repo, jadi test dijalankan dengan konfigurasi sementara yang hanya menunjuk ke
Chromium terpasang (`executablePath`). Proyek `license` di `playwright.config.ts` kini memakai
argumen SwiftShader seperti proyek `admin`, karena tab Keramaian menggambar peta MapLibre.

| Uji | Hasil |
| --- | --- |
| E2E `tests/license/f2/T-622-crowd.spec.ts` | 3 lulus |
| E2E regresi `T-591-analytics.spec.ts`, `T-601b-analytics-privacy.spec.ts` (tab Ringkasan, PDF yang kini dibangun `pdf-document.ts`) | 4 lulus |
| E2E regresi `T-599b-tour-pages.spec.ts` (tur `analytics@2`), `T-596-help.spec.ts` | 6 lulus |
| Unit domain `crowd-map.test.ts` | 5 lulus (877 di paket domain) |
| Unit map-core `heat.test.ts` | 2 lulus (155 di map-core) |
| Unit Admin `system-form-model.test.ts` (ambang 3–50) | 1 baru (145 di Admin) |

Data uji disisipkan langsung ke `analytics_daily` (dengan penanda rollup) dan
`analytics_edge_daily` untuk satu hari, ambang anonimitas bawaan 5:

| Data | Hitungan | Yang diharapkan |
| --- | --- | --- |
| Radiologi dibuka / rute ke Radiologi | 6 / 5 | baris Radiologi 6, 5, total 11 |
| Laboratorium dibuka | 2 | tidak tampil (di bawah ambang), juga tidak di CSV/PDF |
| Rute ke lokasi yang tidak ada di peta | 5 | baris "di luar peta saat ini" tempat: 5 |
| Ruas A di versi 1 dan versi 2 | 9 + 5 | satu ruas, 14 (versi digabung per id ruas) |
| Ruas B di versi 2 / ruas C di versi 1 | 6 / 3 | 6 tampil; C tidak tampil |
| Ruas tambahan yang dihapus lalu terbit ulang | 8 | tidak digambar; "di luar peta saat ini" ruas: 8 |
| Jam 09.00 / 10.00 rute, hari kemarin | 7 / 2 | puncak hari itu 09.00–10.00 (7); sel 10.00 kosong |

| ID | Hasil | Di mana |
| --- | --- | --- |
| TC-CRW-05 | Lulus (E) | Ambang 2 ditolak di Pengaturan → Sistem ("Isi angka 3–50, misalnya 5.") dan oleh server (constraint), nilai tetap 5; ambang 3 tersimpan |
| TC-CRW-07 | Lulus (E) | Tabel tempat, tabel ruas, dan puncak jam sibuk cocok dengan data uji; keterangan "bukan jumlah orang" tampil di tab. Peta digambar dari penanda yang sama dengan tabel; E2E menunggu peta selesai menggambar, isinya diperiksa lewat gambar 01, bukan piksel |
| TC-CRW-08 | Lulus (E) | Ruas dihapus lalu terbit ulang: tidak ada di tabel/peta, dihitung terpisah sebagai "di luar peta saat ini" |
| TC-CRW-09 | Lulus (E) | Lisensi tanpa `crowd_insights`: tab tampil terkunci dengan keterangan, tanpa peta dan tombol ekspor; `crowd_facts` ditolak server |
| TC-CRW-10 | Lulus (E) | CSV dan PDF memuat angka yang sama dengan layar, catatan "bukan jumlah orang", tanpa angka di bawah ambang |

| Gambar | Isi |
| --- | --- |
| `01-tab-keramaian.png` | Tab Keramaian: filter periode dan gedung, keterangan, peta GF (lingkaran Radiologi, ruas 14 lebih tebal dan gelap dari ruas 6), legenda, tabel dengan baris "di luar peta saat ini" |
| `02-jam-sibuk.png` | Grid 7 × 24 jam sibuk "Rute dihitung" dengan puncak Rabu 09.00–10.00 (7) bergaris tepi |
| `03-terkunci.png` | Tab terkunci karena lisensi tanpa fitur Data keramaian |
| `04-ambang-ditolak.png` | Isian ambang anonimitas berisi 2 ditolak dengan petunjuk perbaikan |
