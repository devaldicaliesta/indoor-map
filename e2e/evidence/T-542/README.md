# Bukti T-542 · Kontrol label

TC-MPX-02: label berprioritas tinggi tetap tampil saat bertabrakan; label di luar rentang zoom
tidak tampil.

Dijalankan 2026-12-11 di Supabase lokal (`supabase start`, migrasi sampai 0091).

## Cara kerja yang diuji

Unit dan fasilitas punya bagian **Label di peta** di panel Properti Editor Peta: Posisi nama
(unit), Prioritas (Normal/Tinggi/Rendah), Tampil mulai dan Hilang mulai (zoom 14–22). Nilainya
disimpan di `props.label`, ikut snapshot, dan dipakai layer label Visitor (urutan tabrakan,
jangkar teks, filter zoom). Peta Visitor menulis id label yang benar-benar tergambar ke atribut
`data-labels` (setelah `idle`, atau paling sering tiap 500 ms selama peta terus digambar karena
animasi orang mini).

## E2E (`e2e/tests/admin/f2/T-542-label-control.spec.ts`, 1 lulus)

Venue terbit (`publishedVenue`) ditambah lokasi bernama panjang di unit tetangga, kamera awal
zoom 17 sehingga dua nama bertabrakan dan hanya satu yang tergambar. Label yang kalah diberi
Prioritas Tinggi lewat Editor Peta, lalu publish: label itu tergambar dan yang lain
disembunyikan. Setelah Tampil mulai diubah ke Zoom 19 dan publish, label itu tidak tergambar
pada zoom 17.

| Gambar | Isi |
| --- | --- |
| `01-sebelum-satu-label.png` | Visitor sebelum diatur: hanya satu dari dua nama yang tergambar |
| `02-prioritas-tinggi.png` | Panel Properti: Prioritas Tinggi, status Tersimpan |
| `03-prioritas-tinggi-menang.png` | Visitor setelah publish: label berprioritas tinggi yang tergambar |
| `04-di-luar-rentang-zoom.png` | Visitor setelah Tampil mulai Zoom 19: label tidak tergambar di zoom 17 |

## Test lain

- Domain `label-settings.test.ts`: nilai tak dikenal dibuang, rentang zoom terbalik ditolak;
  `mapLabels` prioritas tinggi/rendah, keselamatan tidak bisa diturunkan.
- map-core `labels.test.ts`: jangkar dan geser teks per posisi, filter zoom di layer label.
- Data `feature-label.test.ts`: `props.label` dibaca dan ditulis.
