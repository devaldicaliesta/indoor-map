# Bukti T-533 · Label kustom per venue

TC-ADM-05: label "Lokasi" diganti "Poli & Ruangan", tampil di menu Admin dan Visitor ID/EN.

Dijalankan 2026-12-11 di Supabase lokal (migrasi sampai 0086).

## E2E (`e2e/tests/admin/f2/T-533-custom-labels.spec.ts`)

Venue uji yang sudah terbit; Admin mengatur label di Pengaturan → Label istilah.

| Gambar | Isi |
| --- | --- |
| `01-label-bawaan.png` | Tab Label istilah: kolom kosong, istilah bawaan sebagai placeholder |
| `02-terlalu-panjang.png` | Label lebih dari 30 karakter ditolak di kolomnya, tidak tersimpan |
| `03-menu-admin.png` | Menu Admin langsung menjadi "Poli & Ruangan" dan "Agenda" tanpa memuat ulang |
| `04-halaman-lokasi.png` | Judul halaman Lokasi memakai label venue |
| `05-visitor-id.png` | Visitor ID setelah publish: kolom cari "Cari Poli & Ruangan" |
| `06-visitor-en.png` | Visitor EN: "Search Clinics & Rooms" |

Diperiksa juga: label tersimpan bersih di server; setelah label dikosongkan dan diterbitkan ulang,
Admin dan Visitor kembali ke "Lokasi"/"Cari lokasi". Regresi E2E bahasa Visitor, branding,
Event & Promo (Admin dan Visitor), dan tur lulus (13 test).

## Lapisan lain

- pgTAP `supabase/tests/venue_labels.test.sql` (6): kolom bawaan `{}`, bentuk objek dan ukuran
  dijaga, template rumah sakit mengisi istilah awal, label yang sudah diatur Admin tidak ditimpa.
- Domain `venue-labels.test.ts` (4) dan builder snapshot (label hanya masuk snapshot bila diisi).
- Data: pemetaan dan patch `display_settings.labels`; integrasi: Admin menyimpan, Editor hanya
  membaca.
- Visitor `src/i18n/venue-labels.test.ts`: istilah per bahasa dan kembali ke bawaan; test kunci
  terjemahan menghitung rujukan `$t(term.…)`.
