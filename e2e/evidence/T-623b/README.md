# T-623b · Admin: Iklan & Sponsor — bukti

Dijalankan 2026-12-18 di sesi cloud dengan Supabase lokal (`supabase start`, `pnpm db:reset`) dan
server dev dari konfigurasi Playwright. Chromium di kontainer ini lebih lama dari versi
`@playwright/test` repo, jadi test dijalankan dengan konfigurasi sementara yang hanya menunjuk ke
Chromium terpasang (`executablePath`) dan mematikan video (ffmpeg tidak terpasang).

| Uji | Hasil |
| --- | --- |
| E2E `tests/admin/f2/T-623b-placements.spec.ts` (TC-ADS-01–05, TC-SEC-82, audit, saringan, pustaka media) | 3 lulus |
| E2E `tests/license/T-623b-placements-license.spec.ts` (TC-ADS-11) | 1 lulus |
| E2E regresi `T-007-admin-shell`, `T-599b-tour-pages` (tur `placements@1`), `T-596-help`, `T-004-supabase` | 16 lulus |
| Unit domain `permissions.test.ts` (`placement.edit`, `placement.moderate`) | 1 baru (887 di paket domain) |

| Gambar | Isi |
| --- | --- |
| `01-validasi.png` | Judul dan pengiklan wajib, selesai sebelum mulai, tautan `http://`, gambar > 2 MB |
| `02-form-pratinjau.png` | Formulir dengan pratinjau kartu berlabel **Iklan**; judul `<script>` tampil sebagai teks |
| `03-diajukan-editor.png` | Editor menyimpan dan mengajukan: status Menunggu persetujuan, tanpa tab moderasi |
| `04-antrean-admin.png` | Admin, tab Menunggu persetujuan dengan tombol Setujui dan Tolak |
| `05-disetujui-ditolak.png` | Satu disetujui, satu ditolak dengan alasan yang terlihat di tabel |
| `06-diubah-kembali-antrean.png` | Editor mengubah iklan disetujui: kembali Menunggu persetujuan, hilang dari anon |
| `07-viewer-baca.png` | Viewer: mode baca tanpa tombol tulis dan tanpa tab moderasi |
| `08-halaman-terkunci.png` | Tanpa fitur lisensi `placements`: keterangan terkunci, tanpa tombol tulis atau moderasi |
| `09-saring-jenis-tanggal.png` | Saringan Jenis: Sponsor dan Tanggal 12 Mar 2030: hanya sponsor yang jadwalnya bersinggungan |
| `10-pustaka-media.png` | Gambar dipilih dari pustaka media tampil di pratinjau; lokasi unggulan dicentang setelah galat "Pilih minimal satu lokasi unggulan." |

Gambar 01–07 diambil ulang 2026-12-18 setelah lanjutan (saringan jenis/tanggal dan tombol
**Pilih dari pustaka media**). Iklan yang disimpan dengan gambar pustaka merujuk salinan di
`placements/<venue>/` (diperiksa di test); integrasi `packages/data` memastikan server menolak salinan
lebih dari 2 MB.

Audit: perubahan status `pending_review`, `approved`, dan `rejected` terbaca dari Log audit modul
`placements` (`superAdmin.audit.listPage`).
