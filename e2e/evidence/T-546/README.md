# Bukti T-546 · Pintu masuk venue

TC-MPX-06: pintu masuk dan titik drop-off tampil di Visitor dengan tautan Google Maps.

Dijalankan 2026-12-11 di Supabase lokal (`supabase start`, migrasi sampai 0091).

## Cara kerja yang diuji

Tab Pengaturan **Pintu masuk** menyimpan daftar titik (jenis Pintu masuk/Titik drop-off, nama,
koordinat "lat, lng") di `display_settings.entrances` (maksimal 20). Snapshot membawanya;
dialog Informasi peta Visitor menampilkan setiap titik sebagai tautan arah Google Maps
(`google.com/maps/dir/?api=1&destination=lat,lng`, 6 desimal) yang dibuka di tab baru.

## E2E (`e2e/tests/admin/f2/T-546-venue-entrances.spec.ts`, 1 lulus)

Koordinat bukan "lat, lng" ditolak sebelum disimpan; tautan Periksa di Google Maps mengikuti
isian. Dua titik tersimpan dan, setelah publish, tampil di Visitor dengan tautan yang benar dan
`target="_blank"`, dalam bahasa Indonesia dan Inggris (perangkat `en-US`).

| Gambar | Isi |
| --- | --- |
| `01-admin-pintu-masuk.png` | Pengaturan → Pintu masuk: dua titik tersimpan |
| `02-visitor-info-id.png` | Visitor: Informasi peta, bagian pintu masuk dan drop-off (ID) |
| `03-visitor-info-en.png` | Visitor perangkat berbahasa Inggris (EN) |

## Test lain

- Domain `venue-entrances.test.ts`: entri rusak dibuang, pesan per baris, tautan Google Maps.
- Data `display-settings.test.ts`; pgTAP `venue_entrances.test.sql` (larik ≤ 20, bukan larik
  ditolak).
