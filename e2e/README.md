# Test E2E (Playwright)

Test end-to-end untuk lima alur utama (`docs/06-alur-kerja.md` "Strategi test"). Panduan menulis dan menjalankan test ada di `.claude/agents/e2e-runner.md`.

## Persiapan

1. `.env.local` di root berisi `SEED_ADMIN_PASSWORD`, `VITE_SUPABASE_URL`, dan `VITE_SUPABASE_ANON_KEY` (salin dari `.env.example`).
2. `supabase start`, lalu `pnpm db:reset` agar akun seed per role dibuat dengan password `SEED_ADMIN_PASSWORD`: `admin@local.test` (Super Admin), `pengelola@local.test` (Admin), `editor@local.test`, `operator@local.test`, `viewer@local.test`.
3. Spec SSO (`tests/license/f2/T-592b-sso.spec.ts`) butuh IdP uji: `bash e2e/support/sso-idp/start.sh` setelah `supabase start`. Skrip itu membuat ulang kontainer Auth lokal dengan SAML menyala (Supabase CLI belum bisa menyalakannya), lalu menjalankan Keycloak (realm `kampus`) yang membaca OpenLDAP, dan menambah `idp.panduarah.test` ke `/etc/hosts`. Jalankan ulang setelah `supabase start` berikutnya.
4. Browser: di lingkungan cloud Chromium sudah terpasang (`PLAYWRIGHT_BROWSERS_PATH`). Di mesin lain jalankan `pnpm --filter @indoor/e2e exec playwright install chromium`. Versi `@playwright/test` dikunci sama dengan browser di lingkungan cloud; naikkan keduanya bersamaan.

## Menjalankan

```bash
pnpm test:e2e                                        # dari root; server Admin (5173) dan Visitor (5174) dijalankan otomatis
pnpm --filter @indoor/e2e exec playwright show-report
```

Artefak test yang gagal (screenshot, video, trace) ada di `e2e/test-results/`, laporan HTML di `e2e/playwright-report/`.

Tur halaman (T-599) tidak mulai sendiri di server dev yang dijalankan Playwright (`VITE_TOUR_AUTOSTART=off`). `resetTourProgress` menandai tur pengenalan (T-596) sudah dilihat kecuali diminta `onboarding: 'unseen'`, karena tur halaman menunggu tur pengenalan. Bila memakai server dev sendiri (`reuseExistingServer`), isi `VITE_TOUR_AUTOSTART=off` di `.env.local` agar tur tidak menutupi halaman di spec lain.

## CI

Workflow `.github/workflows/e2e.yml` menjalankan semua spec di GitHub Actions pada pull request, push ke `main`, dan manual. PR yang hanya mengubah dokumen (`docs/`, `*.md`, `graphify-out/`, `e2e/evidence/`) melewati job E2E. Browser Chromium di-cache per versi Playwright. Tiap proyek Playwright berjalan di job sendiri dengan Supabase lokal sendiri (`supabase start`), akun seed dari password acak per job (`pnpm db:reset`), dan Chromium dari `playwright install --with-deps chromium`:

| Job | Proyek Playwright |
| --- | --- |
| landing | `landing` |
| visitor-1, visitor-2 | `visitor`, `visitor-nowebgl`, dibagi 2 shard |
| vendor | `vendor` |
| admin-1, admin-2, admin-3 | `admin`, dibagi 3 shard |
| license | `license` kecuali T-504 (`--no-deps`, serial), seed dasar, IdP SAML uji (`sso-idp/start.sh`), layanan `services/cad-converter` |
| license-trial | `license` hanya T-504; ditambah `pnpm db:seed-demo` karena batas trial butuh ≥ 300 lokasi, sedangkan data demo melebihi kuota lisensi test lain |

Hasil:

- Ringkasan jumlah test, gagal, dan dilewati ada di halaman ringkasan tiap job.
- Laporan HTML, screenshot, video, dan trace kegagalan diunggah sebagai artefak `e2e-<job>` (14 hari). Unduh lalu jalankan `pnpm --filter @indoor/e2e exec playwright show-report <folder>`, atau `playwright show-trace <trace.zip>`.
- Satu percobaan ulang di CI: test yang lulus pada percobaan kedua tercatat "flaky" di laporan.
- Spec denah CAD (`cad-floor-plan.spec.ts`, T-547, T-548, F2.3) berjalan di job `license`, yang menyalakan `cad-converter` dan mengisi `VITE_CAD_CONVERTER_URL`. Job itu gagal bila ada spec yang dilewati.

Agar E2E menahan merge, jadikan check `E2E` (job ringkasan yang gagal bila salah satu job matriks gagal) required status check di branch protection `develop` dan `main`, bersama `check` dan `Database (pgTAP, tipe, integrasi)` dari workflow CI.

## Isi

| Test | Yang dibuktikan |
| --- | --- |
| `tests/admin/login.spec.ts` | Tiap role masuk ke berandanya lalu keluar; password salah ditolak; halaman Admin tanpa sesi diarahkan ke login dan kembali setelah masuk |
| `tests/admin/draw-unit.spec.ts` | Editor menggambar poligon: unit tersimpan di server dengan kode otomatis dan tetap ada setelah muat ulang; Viewer tidak bisa menggambar |
| `tests/visitor/search.spec.ts` | Di HP 360 px: "radilogi" menemukan Radiologi, detail dibuka, kode lokasi dan kode unit bisa dicari; kategori menampilkan anggotanya; direktori A–Z membuka detail; mengetuk unit di peta membuka detailnya (unit tanpa lokasi hanya kodenya). Venue uji diterbitkan lewat Edge Function `publish` |
| `tests/visitor/language.spec.ts` | Perangkat berbahasa Inggris membuka Visitor dalam bahasa Inggris (`<html lang>`, label, jumlah hasil); memilih Bahasa Indonesia langsung berlaku dan tetap setelah muat ulang |
| `tests/visitor-nowebgl/T-512-no-webgl.spec.ts` | Proyek `visitor-nowebgl` (Chromium `--disable-webgl --disable-3d-apis`): Visitor HP dan Info Point tanpa peta menampilkan "Perangkat ini tidak mendukung peta"; cari Radiologi, rute dari QR titik asal atau "Saya di sini", mode langkah, dan QR "Lanjutkan di HP" tetap jalan; tanpa layar galat dan tanpa pilihan "Ketuk di peta" |
| `tests/license/cad-floor-plan.spec.ts` | Proyek `license` (serial): lisensi dev berfitur `cad_import` dipasang, DWG ditolak, DXF dipilih layernya, diunggah, dan ditempatkan; setelah lisensi semula dipulihkan, `cad-converter` membalas 403 untuk DXF yang dikirim langsung. Butuh layanan `services/cad-converter` dan `VITE_CAD_CONVERTER_URL` (tanpa itu dilewati) |
| `tests/license/f2/T-602-eula.spec.ts` | Instalasi baru: `/aktivasi` menampilkan EULA versi berlaku, "Pasang lisensi" nonaktif sampai persetujuan dicentang, API tanpa persetujuan ditolak; persetujuan tercatat di `eula_acceptances` dan Log audit "EULA disetujui"; lisensi berikutnya tidak meminta lagi |
| `tests/license/f2/T-514-license-fixes.spec.ts` | Log audit aktivasi menyebut Super Admin yang memasang lisensi; masa tenggang (tanggal berakhir dimundurkan di database): tombol tulis nonaktif dengan keterangan dan server tetap menolak penulisan |
| `tests/admin/f2/T-601-account-data.spec.ts` | Super Admin mengekspor data akun Editor (berkas JSON berisi akun) lalu menghapusnya setelah mengetik ulang email; akun tidak bisa masuk lagi; Log audit mencatat "Data akun diekspor" dan "Akun dihapus" tanpa email; masa simpan log audit 7 hari ditolak, 90 hari tersimpan dan tercatat |
| `tests/admin/f2/T-599-tour.spec.ts` | Tur halaman Lokasi: mulai sendiri sekali untuk akun baru (setelah data halaman dimuat), panah/Tab/Esc dan kontras AA, status tersimpan di server sehingga tidak muncul lagi di browser lain, diulang lewat "Tur halaman", Viewer tanpa langkah tombol tulis, tabel kosong melewati langkah pagination |
| `tests/admin/f2/T-599b-tour-pages.spec.ts` | Setiap menu Admin (15) memulai turnya sendiri sekali untuk Super Admin dan berjalan sampai Selesai, status tersimpan per tur dan tidak muncul lagi; Viewer tanpa langkah Terbitkan/Validasi/Tambah gedung; Editor Peta tidak memulai tur sendiri saat poligon sedang digambar (status tur ditahan sampai menggambar dimulai) maupun setelah dibatalkan, tombol Tur halaman tetap jalan |
| `tests/admin/f2/T-596-help.spec.ts` | Tautan Bantuan setiap menu Admin (15) membuka artikelnya dengan semua permintaan ke luar server lokal digagalkan, tautan antarartikel dan Istilah penting, tooltip istilah lewat keyboard; tur pengenalan mulai sendiri sekali (Editor tanpa langkah Buat venue), tur halaman menunggu, diulang lewat "Tur pengenalan" di Bantuan; Operator hanya langkah pembuka dan Bantuan, bisa dilewati |
| `tests/admin/f2/T-573-cms.spec.ts` | Editor memilih semua 100 hasil di tabel Lokasi, melihat pratinjau, mengubah status sekaligus (tercatat di Log audit), lalu mengurungkan; angka Dasbor sama dengan data; pustaka Media menolak hapus aset yang masih dipakai dan menyebut pemakainya, aset tak terpakai terhapus; Super Admin/Admin/Editor boleh, Operator/Viewer/tamu ditolak di UI dan API |
| `tests/admin/f2/T-593-api-webhook.spec.ts` | Super Admin membuat kunci API baca-saja (tampil sekali), kunci itu ditolak saat menulis (403) dan ditolak setelah dicabut (401); jam diubah massal lewat API tampil di Visitor setelah publish; webhook penerima di host (`support/webhook-receiver.ts`, port 8094, `host.docker.internal`) menerima penutupan, publish, dan perubahan lokasi bertanda tangan HMAC sah, balasan 500 terlihat di Log pengiriman lalu terkirim lewat Kirim ulang; Admin tidak melihat menu Integrasi |
| `tests/visitor/f2/T-599-tour.spec.ts` | Tur Visitor HP berbahasa Inggris (sheet dibuka setengah sebelum langkah chip, tidak muncul lagi, penyimpanan diblokir tidak berulang), driver.js belum diunduh sebelum tur dimulai, Info Point tidak memulai tur sendiri dan tur tertutup saat idle |
| `tests/visitor/f2/T-599b-home-tour.spec.ts` | Beranda Visitor HP berbahasa Inggris: tur mulai sendiri sekali, tidak muncul lagi setelah muat ulang, diulang lewat "How to use the map" |
| `tests/license/f2/T-592-admin-mfa.spec.ts` | Proyek `license` (serial, karena kewajiban 2FA per role berlaku global): Super Admin mewajibkan 2FA untuk Editor (role sendiri ditolak tanpa 2FA); Editor undangan memasang TOTP sungguhan (kode salah ditolak), menyimpan 10 kode cadangan, masuk lagi tanpa kode tidak membuka Admin, kode cadangan melepas aplikasi lama lalu dipakai ulang ditolak; Keamanan akun tanpa tombol Matikan untuk role wajib; Super Admin mereset 2FA dari Pengguna, tercatat "2FA direset" di Log audit, dan pengguna membuat password baru lewat "Lupa password?" lalu memasang aplikasi baru. Setelah kode cadangan atau reset, password lama ditolak. 5 kode salah mengunci verifikasi 15 menit dengan email ke pemilik; "Lupa password?" pada akun ber-2FA meminta kode dulu |
| `tests/license/f2/T-592b-sso.spec.ts` | Proyek `license` (serial; penyedia SSO berlaku untuk seluruh instalasi): Super Admin menempel metadata Keycloak di Pengaturan → SSO untuk domain `kampus.test` dan mendaftarkan Sari sebagai Editor (email di luar domain ditolak); Sari masuk lewat IdP dengan akun direktori OpenLDAP dan mendarat di Admin sebagai Editor tanpa tab SSO; Budi ada di direktori tetapi belum didaftarkan, kembali ke form SSO dengan pesan "belum didaftarkan" dan akunnya tidak dibuat; penyedia yang masih punya akun tidak bisa dihapus; Log audit mencatat penyedia dan akun SSO |
| `tests/license/f2/T-597-system-health.spec.ts` | Proyek `license` (serial, karena keadaan server dan email peringatan berlaku untuk seluruh instalasi): laporan agen dan hasil backup ditulis lewat fungsi yang sama dengan `deploy/health-report.sh`/`backup.sh`; satu backup gagal belum peringatan, dua kali berturut-turut + disk 90% + sertifikat 10 hari tampil di Kesehatan sistem dan mengirim 3 email ke Super Admin (Mailpit), laporan berikutnya tidak mengirim ulang, pulih menormalkan halaman; Admin, Editor, Operator, Viewer, dan tamu ditolak membaca |
| `tests/license/f2/T-598-notifications.spec.ts` | Proyek `license` (serial; lisensi instalasi dan email akun seed): Editor undangan mematikan email "Peta diterbitkan" dari menu akun; publish venue mengirim email ke Editor lain (bukan pelaku, bukan yang mematikan) dengan tautan berhenti berlangganan; tautan dibuka tanpa login, konfirmasi, langganan berhenti dan publish berikutnya tidak terkirim; pengingat lisensi dengan jam palsu: H-30, H-7, H-1 masing-masing sekali |
| `tests/vendor/T-617-vendor-dashboard.spec.ts` | Dasbor vendor (`pnpm --filter @indoor/vendor dev`, port 5176): staf vendor memasang 2FA TOTP sungguhan, lalu perpanjang, kunci, hapus (lewat Edge Function `trial-lifecycle`), ekspor leads CSV, daftar blokir, masuk ulang dengan kode, keluar otomatis; akun bukan staf ditolak |

Setiap test membuat venue uji sendiri (`E2E …`) lewat fixture dan menghapusnya di akhir.
