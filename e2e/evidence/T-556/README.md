# T-556 · Embed, minimap, peta privat — bukti

## T-556a · Embed dan minimap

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
domain publik, jadi pembatasan ini tidak berlaku. Chromium juga menunda rendering iframe lintas
origin di luar layar, jadi spec menggulir pratinjau minimap ke layar sebelum menunggu peta siap.

## T-556b · Peta privat

E2E `e2e/tests/admin/f2/T-556-private-venue.spec.ts`, uji integrasi
`packages/data/test/integration/private-venue.test.ts`, dan pgTAP
`supabase/tests/private_venues.test.sql` (Supabase lokal), 2026-11-29. Kedua spec E2E T-556 lulus
3 kali berturut-turut (`--repeat-each=3`).

| Bukti | Isi | Test case |
| --- | --- | --- |
| [04](04-admin-akses-privat.png) | Publish → "Akses peta" diubah ke Privat oleh Super Admin; panel embed memberi tahu bahwa embed dan minimap tidak menampilkan peta privat | TC-NVX-11 |
| [05](05-visitor-privat-tanpa-login.png) | Visitor tanpa login: formulir "Peta privat", tanpa peta. Permintaan langsung anon ditolak (diperiksa di spec): `latest.json` publik hanya `{"private":true}`; `v1.json` dan `v1.graph.json` publik ≥ 400; `private-snapshots` lewat URL publik dan lewat endpoint terautentikasi dengan kunci anon ≥ 400; REST `publications` kosong. Minimap menampilkan "Peta ini privat" | TC-NVX-11 |
| [06](06-visitor-privat-setelah-login-viewer.png) | Password salah ditolak; Viewer venue itu masuk dari Visitor, peta dan pencarian berjalan | TC-NVX-11, TC-SEC-75 |
| [07](07-visitor-privat-akun-dan-keluar.png) | Panel info menampilkan akun yang masuk dan tombol Keluar; setelah keluar formulir masuk tampil lagi | TC-NVX-11 |

Matriks TC-SEC-75 (baca snapshot dan berkas venue privat):

| Pemanggil | Hasil | Bukti |
| --- | --- | --- |
| anon | ditolak (snapshot, graf, versi lama, publikasi, penutupan) | pgTAP, integrasi, E2E |
| Viewer anggota venue | boleh (snapshot, graf, penutupan) | pgTAP, integrasi, E2E |
| Viewer bukan anggota venue | ditolak (`private_no_access`) | pgTAP, integrasi |
| Admin/Super Admin akses-semua | boleh; publish dan ekspor versi aktif tetap jalan saat privat | integrasi |
| Editor, Admin venue lain | tidak bisa mengubah akses peta (`42501`) | pgTAP, integrasi |

Kembali ke publik memindahkan semua versi ke bucket publik dan mengosongkan `private-snapshots`
venue itu (integrasi).

### Tinjauan keamanan

Daftar periksa `.claude/agents/security-reviewer.md`. Ringkasan: 0 KRITIS, 0 TINGGI, 2 SEDANG (sisa
risiko yang diterima dan didokumentasikan), 2 temuan kecil diperbaiki sebelum PR. Rekomendasi:
**Setuju dengan perubahan**.

- Diperbaiki: pemindahan berkas yang gagal sebagian membuat tombol simpan terkunci (status sudah
  privat), sehingga berkas publik bisa tertinggal tanpa jalan untuk mengulang. Kini tombol "Coba
  simpan lagi" tetap aktif setelah galat, dan pemindahan aman diulang (penanda privat tidak ikut
  tersalin ke bucket privat).
- Diperbaiki: pesan galat pemindahan tidak lagi memuat balasan internal Storage.
- [SEDANG] Logo, foto lokasi, ikon, gambar event, dan model 3D venue privat tetap di bucket publik
  `public-assets`. Alamatnya memuat id acak dan stempel waktu, anon tidak bisa mendaftar isi bucket,
  dan alamat itu hanya tercantum di snapshot privat. Siapa pun yang pernah memegang alamatnya tetap
  bisa membukanya (CWE-200). Memindahkan aset per venue butuh perubahan di enam repository dan URL
  bertanda tangan di Admin; dicatat sebagai lanjutan.
- [SEDANG] Salinan yang sudah ada di luar server tidak bisa ditarik: cache service worker perangkat
  yang pernah membuka peta saat publik, dan CDN bila hosting memakai cache di depan Storage.
- Visitor kini bisa memegang sesi akun staf. CSP Visitor (`script-src 'self'`) tetap ketat; disarankan
  memakai akun Viewer untuk membuka peta privat. Login Visitor memakai endpoint Auth yang sama, jadi
  batas laju dan penguncian login tetap berlaku.
- Diperiksa bersih: RPC `set_venue_privacy` dan `app.private_venue_ids` memakai `security definer`
  dengan `search_path = ''` dan `execute` dicabut dari `public` (`set_venue_privacy` juga dari
  `anon`); bucket privat `public = false`, MIME `application/json`, tanpa kebijakan tulis untuk
  pengguna; kebijakan hapus memakai predikat tulis venue; id venue divalidasi UUID sebelum dipakai
  di path; analytics tidak membaca identitas pemanggil; webhook dan API integrasi tidak memuat URL
  snapshot; service worker tidak meng-cache berkas privat.

| ID | Hasil |
| --- | --- |
| TC-NVX-10 | Lulus |
| TC-NVX-11 | Lulus |
| TC-SEC-75 | Lulus |
