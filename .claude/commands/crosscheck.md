---
description: Crosscheck semua task yang sudah selesai (CI, papan status, aturan repo, ulang dari nol, database, E2E, keamanan) dan tulis laporan
argument-hint: "[cepat|penuh]"
---

Jalankan alur di `docs/25-crosscheck.md` dengan mode: $ARGUMENTS (bawaan: penuh).

- `cepat`: lapisan 1–4 dan 8 saja (tanpa Docker).
- `penuh`: lapisan 1–9.

Langkah:

1. `pnpm crosscheck > /tmp/crosscheck-statis.md` (lapisan 1–3).
2. Lapisan 4–7 sesuai tabel di dokumen; simpan ringkasan setiap perintah (jumlah test, lulus/gagal). Jangan mengulang perintah yang sudah lulus bila tidak ada berkas yang berubah.
3. Lapisan 8: tinjau setiap butir utang pembuktian terhadap catatan task, bukti di `e2e/evidence/`, dan test yang ada.
4. Tulis `docs/crosscheck/YYYY-MM-DD.md` dengan format di dokumen. Jangan memperbaiki kode di putaran yang sama; usulkan task perbaikan.
5. Laporkan ringkasan dan daftar pemeriksaan manusia ke pemilik.
