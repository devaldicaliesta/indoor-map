# T-621c · Visitor mengirim ruas rute — bukti

Dijalankan 2026-12-17 di sesi cloud dengan Supabase lokal (`supabase start`, `pnpm db:reset`) dan
server dev Admin/Visitor dari konfigurasi Playwright. Chromium di kontainer ini lebih lama dari
versi `@playwright/test` repo, jadi test dijalankan dengan konfigurasi sementara yang hanya
menunjuk ke Chromium terpasang (`executablePath`); spec dan konfigurasi repo tidak diubah.

| Uji | Hasil |
| --- | --- |
| E2E `tests/license/f2/T-621c-route-edges.spec.ts` | 2 lulus |
| E2E `T-591-analytics.spec.ts` (TC-OPS-01/02/05, TC-OPS-03) dan `T-601b-analytics-privacy.spec.ts` | 4 lulus |
| E2E rute Visitor (T-213, T-215, T-216, T-551b, T-552, T-553, T-557c) setelah `useRoutePlan` dipecah | 8 lulus |
| Unit domain `analytics-send.test.ts` | 9 lulus (872 di paket domain) |
| Unit Visitor `route-recorder.test.ts`, `explore-store.test.ts` | 8 baru (79 di Visitor) |

| ID | Hasil | Di mana |
| --- | --- | --- |
| TC-CRW-02 | Lulus (E) | Rute dari HP (QR titik asal → Radiologi) menambah hitungan 1 untuk setiap ruasnya dengan versi snapshot terbit; lalu penutupan pada salah satu ruas membuat rute dihitung ulang ("tertutup sementara"), dan tetap ada satu event rute serta hitungan ruas yang sama |
| TC-OPS-03 | Lulus (E) | Pengunjung menolak dan analitik dimatikan: tidak ada kiriman (spec T-591, tidak berubah) |

Uji tambahan: graf jalur ditahan agar tidak pernah tiba, pengunjung meminta rute lalu meninggalkan
halaman. Event rute tetap tercatat tanpa ruas. Dengan pencatatan saat halaman disembunyikan
dimatikan sementara, test ini gagal (0 event), jadi test itu benar-benar menjaga perilakunya.

| Gambar | Isi |
| --- | --- |
| `01-rute-dihitung.png` | Rute Lobi Utama → Radiologi di HP 360 px setelah event rute terkirim |
| `02-dihitung-ulang-penutupan.png` | Rute yang sama setelah penutupan live: "Rute ke tujuan ini tertutup sementara" dengan alasan penutupan; tidak ada event rute baru |

Ukuran kiriman: domain `analyticsBatches` memecah antrean menurut jumlah (≤ 50) dan byte badan
(≤ 64 KiB, teks multibyte dihitung dalam byte). Antrean Visitor dikirim lebih dulu bila event
berikutnya membuatnya lewat satu kiriman, sehingga kiriman `keepalive` saat halaman ditutup tetap
di bawah kuota 64 KiB browser.
