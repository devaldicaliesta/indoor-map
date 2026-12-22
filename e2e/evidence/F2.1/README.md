# F2.1 · Siap jual — ringkasan rilis

## Alur gabungan

`tests/license/f2/F2.1-alur-gabungan.spec.ts`, dijalankan 2026-12-22 di Supabase lokal dengan
vendor-stub dan landing hasil build: lulus 3 kali berturut-turut tanpa retry.

| Gambar | Isi |
| --- | --- |
| `01-landing-trial-siap.png` | Form trial di landing sudah dikonfirmasi lewat email; ruang kerja siap (email kedua) |
| `02-aktivasi-trial.png` | Instalasi baru di `/aktivasi`: EULA disetujui, form **Mulai trial** terisi |
| `03-banner-trial-dan-tur.png` | Super Admin pertama: banner "Trial — sisa 14 hari" dan tur pengenalan |
| `04-lantai-ke-7-ditolak.png` | Lantai 6/6: tombol tambah nonaktif; API juga menolak lantai ke-7 |
| `05-setelah-lisensi-berbayar.png` | Lisensi berbayar terpasang: lantai lama utuh dan lantai baru bisa ditambah |
| `06-visitor.png` | Venue tanpa logo memakai ikon PanduArah |

Instalasi baru ditiru dengan menonaktifkan sementara akun dan lisensi yang ada
(`e2e/support/fresh-installation.ts`). Venue tidak dibuat dari nol di alur ini, karena batas trial
satu venue sudah terpakai data seed.

## Task

| Task | Status | Bukti |
| --- | --- | --- |
| T-501 | selesai | [T-501](../T-501/README.md) |
| T-502 | selesai | [T-502](../T-502/README.md) |
| T-503 | selesai | [T-503](../T-503/README.md) |
| T-504 | selesai | Gambar di [T-504](../T-504/), tanpa README |
| T-505 | selesai | [T-505](../T-505/README.md) |
| T-511 | selesai | [T-511](../T-511/README.md) |
| T-512 | selesai | [T-512](../T-512/README.md) |
| T-514 | selesai | [T-514](../T-514/README.md) |
| T-521 | review | Menunggu uji manual di Windows Server dengan Hyper-V |
| T-596 | T-596a selesai, T-596b review | [T-596](../T-596/README.md) |
| T-599 | selesai | [T-599](../T-599/README.md) |
| T-601 | selesai | [T-601](../T-601/README.md) |
| T-602 | selesai | [T-602](../T-602/README.md) |
| T-605 | selesai | [T-605](../T-605/README.md) |

## Temuan dan gerbang yang masih terbuka

- Halaman aktivasi menjanjikan "Coba semua fitur", tetapi lisensi trial tidak membuka Event &
  Promo, Iklan & Sponsor, dan Data keramaian (menunya terkunci di gambar 03). Pertanyaannya ada di
  `docs/PROGRESS.md` (T-504).
- T-521 (TC-INS-01) belum diuji di Windows Server.
