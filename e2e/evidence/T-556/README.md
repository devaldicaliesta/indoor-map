# T-556a · Embed dan minimap — bukti

E2E `e2e/tests/admin/f2/T-556-embed-minimap.spec.ts` (Chromium, dev server Vite, Supabase lokal),
2026-11-29. Venue uji `publishedVenue` (lokasi Radiologi RAD-01), URL publik Visitor diisi
`http://localhost:5174` selama tes lalu dikembalikan.

| Bukti | Isi | Test case |
| --- | --- | --- |
| [01](01-admin-bagikan-embed.png) | Publish → "Bagikan dan embed": tautan langsung, kode embed peta, cari dan pilih lokasi, kode embed minimap, pratinjau minimap | TC-NVX-10 |
| [02](02-halaman-klien.png) | Halaman HTML klien di origin lain (`http://127.0.0.1:<port>`, server HTTP sungguhan) berisi kedua kode embed apa adanya: minimap Radiologi dan peta Visitor penuh dimuat di iframe | TC-NVX-10 |
| [03](03-klik-minimap-membuka-visitor.png) | Klik minimap membuka tab baru Visitor `/v/{venue}?loc={lokasi}` dengan profil Radiologi terbuka | TC-NVX-10 |

Minimap tidak interaktif (geser, zoom, putar, keyboard dimatikan); seluruh area adalah satu tautan
`target="_blank" rel="noopener"`. Kode embed memakai `loading="lazy"`, `title` (aksesibilitas), dan
atribut di-escape (uji unit `packages/domain/test/embed.test.ts`).

Catatan uji: halaman klien tidak bisa disajikan lewat `page.route` ke domain rekaan karena Chromium
menolak iframe `localhost` dari origin publik (*Local Network Access*). Di produksi Visitor ada di
domain publik, jadi pembatasan ini tidak berlaku.

| ID | Hasil |
| --- | --- |
| TC-NVX-10 | Lulus |
| TC-NVX-11, TC-SEC-75 | Menyusul di T-556b (peta privat) |
