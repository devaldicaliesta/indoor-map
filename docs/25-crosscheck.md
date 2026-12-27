# 25 · Alur crosscheck hasil pengerjaan

Pemeriksaan ulang bahwa task yang berstatus `selesai` di `PROGRESS.md` memang selesai: kode ada di `main`, test dan bukti masih lulus hari ini, aturan repo dipatuhi, dan sisa pekerjaan yang dicatat tidak hilang. Berbeda dengan verifikasi E2E per task (`15-verifikasi-e2e.md`, `22-F2-verifikasi-e2e.md`) yang membuktikan satu task saat dikerjakan, crosscheck menilai **seluruh** hasil sekaligus.

Kapan dijalankan: sebelum rilis ke `production`, setelah banyak task di-merge sekaligus, dan bila pemilik memintanya. Perintah agen: `/crosscheck`.

## Lapisan

Kerjakan berurutan. Lapisan yang gagal tidak menghentikan lapisan berikutnya; semua temuan masuk laporan.

| # | Lapisan | Cara | Siapa |
| --- | --- | --- | --- |
| 1 | CI di `main` | `pnpm crosscheck` (bagian "CI di main"): CI, E2E, dan Security hijau di run terakhir `main`; Windows dan Uji VM dicatat | otomatis |
| 2 | Papan status | skrip yang sama: ID ganda, dependensi task selesai yang belum selesai, folder bukti yang dirujuk tapi tidak ada, task tanpa commit, task tanpa definisi | otomatis |
| 3 | Aturan repo menyeluruh | skrip yang sama: `.env` dan `.pyc` ter-commit, migrasi lama diubah, TODO tanpa nomor task, `@ts-ignore`; tinjau: tag FR di komentar, istilah industri, file > 300 baris (berkas data dikecualikan di `scripts/crosscheck/audit.mjs`). `any`, `console`, dan impor Supabase sudah dijaga Biome di lapisan 4 | otomatis + tinjau |
| 4 | Ulang dari nol di mesin bersih | `pnpm install --frozen-lockfile`, `pnpm check`, `pnpm build`, unittest `services/cad-converter` | otomatis |
| 5 | Database | `supabase start`, `pnpm db:reset` (semua migrasi dari nol), `supabase test db` (pgTAP), `pnpm db:types` tanpa diff, `pnpm test:integration` | otomatis, butuh Docker |
| 6 | E2E penuh | `pnpm test:e2e` sekali jalan untuk semua proyek (bukan per shard CI) | otomatis, butuh Docker + Chromium |
| 7 | Keamanan | `pnpm audit --audit-level high`, `pip-audit` cad-converter dengan pengecualian yang sama seperti `.github/workflows/security.yml`; RLS aktif di setiap tabel `public` (`select relname from pg_class where relnamespace = 'public'::regnamespace and relkind = 'r' and not relrowsecurity`) | otomatis |
| 8 | Utang pembuktian | baca setiap butir "Catatan yang menyebut pembuktian tertunda" dari skrip; tandai **tertutup** (dibuktikan kemudian, sebut buktinya), **masih terbuka**, atau **butuh manusia** | agen |
| 9 | Pemeriksaan manusia | butir yang tidak bisa dibuktikan agen (perangkat fisik, GPU, Windows sungguhan, pembaca layar, pihak luar) dikumpulkan jadi satu daftar untuk pemilik | pemilik |

## Lingkungan cloud

- Node sesuai `.nvmrc`; bila versi mesin lebih rendah, unduh dari nodejs.org dan taruh di depan `PATH`.
- Docker belum menyala: `dockerd &`.
- Bila unduhan image dari `ghcr.io` ditolak proxy, ambil dari Docker Hub: `SUPABASE_INTERNAL_IMAGE_REGISTRY=docker.io bash scripts/supabase-start-ci.sh`.
- E2E dijalankan per kelompok seperti matriks `.github/workflows/e2e.yml` (landing; visitor + visitor-nowebgl; vendor; admin; license tanpa T-504 setelah IdP SSO uji; license T-504 setelah `pnpm db:seed-demo`), `pnpm db:reset` di antaranya, satu worker. Jangan memakai `CI=1` bila kontainer tanpa IPv6 (server dev CI mendengar di `::`); buat konfigurasi sementara yang mengimpor `playwright.config.ts` dan menyetel `workers: 1`, `retries: 1`, `timeout: 120_000`, `expect.timeout: 20_000`.
- Bila revisi Chromium Playwright tidak terpasang, arahkan `PLAYWRIGHT_BROWSERS_PATH` ke folder berisi tautan revisi yang diminta ke Chromium yang ada.
- Run E2E menimpa gambar di `e2e/evidence/`; kembalikan dengan `git checkout e2e/evidence` sebelum commit, kecuali gambar itu memang bukti baru.
- `supabase/.env` berisi `LICENSE_PRIVATE_KEY` dari `tools/license-cli/dev-keys/` (kunci uji, sama dengan workflow E2E); `.env.local` seperti di workflow E2E.

## Laporan

Satu berkas per putaran: `docs/crosscheck/YYYY-MM-DD.md`, berisi:

1. Ringkasan satu paragraf: lulus atau tidak, jumlah temuan per tingkat.
2. Tabel lapisan 1–9 dengan hasil (OK / gagal / dilewati beserta alasannya).
3. Temuan, masing-masing dengan tingkat:
   - **Gagal**: hasil task tidak sesuai klaim atau aturan wajib dilanggar. Dibuat task perbaikan di `PROGRESS.md`.
   - **Tinjau**: menyimpang dari aturan tetapi mungkin disengaja. Diputuskan pemilik; bila disengaja, catat di "Catatan keputusan" agar tidak muncul lagi sebagai temuan.
   - **Info**: dicatat saja.
4. Daftar pemeriksaan manusia (lapisan 9) dengan langkah singkat dan task asalnya.

Crosscheck tidak memperbaiki kode. Perbaikan dikerjakan sebagai task biasa setelah pemilik memilih dari laporan.
