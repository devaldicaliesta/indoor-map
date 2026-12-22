# F2.4 · Enterprise dan integrasi — ringkasan rilis

## Alur gabungan

`tests/license/f2/F2.4-alur-gabungan.spec.ts`, dijalankan 2026-12-22 di Supabase lokal dengan IdP uji
(`e2e/support/sso-idp/start.sh`): lulus 3 kali berturut-turut tanpa retry.

| Gambar | Isi |
| --- | --- |
| `01-publish-oleh-akun-sso.png` | Sari masuk lewat SSO, mendapat role Admin, dan menerbitkan versi 2 |
| `02-jam-dari-api.png` | Jam yang diubah lewat API tampil di Visitor setelah publish ("tutup 21.45") |
| `03-rute-pengunjung-umum.png` | Pengunjung umum tidak mendapat rute karena ruasnya khusus Staf |
| `04-rute-staf.png` | Staf yang masuk dengan akun klien mendapat rute lewat jalur Staf |

Webhook `publish.completed` diterima satu kali dan tanda tangannya sah; rahasia lain ditolak.

## Task

| Task | Status | Bukti |
| --- | --- | --- |
| T-593 | selesai | [T-593](../T-593/) |
| T-594 | selesai | [T-594](../T-594/) |
| T-531 | selesai | [T-531](../T-531/README.md) |
| T-532 | selesai | [T-532](../T-532/README.md) |
| T-522 | selesai | [T-522](../T-522/README.md) |
| T-551 | selesai | [T-551a](../T-551a/), [T-551b](../T-551b/) |
| T-556 | selesai | [T-556](../T-556/README.md) |
| T-557 | selesai | [T-557b](../T-557b/), [T-557c](../T-557c/) |
| T-555 | review | [T-555](../T-555/README.md); menunggu uji NVDA/VoiceOver |
| T-561 | selesai | [T-561a](../T-561a/README.md), [T-561b](../T-561b/README.md) |
| T-562 | menunggu | Butuh mesin Windows |
| T-523 | menunggu | Butuh Windows Server |

## Temuan dan gerbang yang masih terbuka

- **Akun SSO tidak bisa masuk di Visitor.** Formulir "Masuk sebagai staf" hanya menerima password,
  dan sesi Admin tidak terbawa karena Admin dan Visitor memakai domain berbeda. Akibatnya staf yang
  akunnya hanya SSO tidak bisa memakai Rute staf atau membuka peta privat. Di spec ini rute staf
  diuji dengan akun klien. Lihat pertanyaan terbuka T-557 di `docs/PROGRESS.md`.
- T-555, T-562, dan T-523 menunggu perangkat atau penguji.
- Belum ada catatan uji paket instalasi dan uji beban untuk rilis ini.
