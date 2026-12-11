# Bukti T-541 · Landmark di instruksi rute

TC-MPX-01: rute melewati landmark, langkahnya menyebut landmark itu (ID/EN).

Dijalankan 2026-12-11 di Supabase lokal (`supabase start`, migrasi sampai 0089).

## Cara kerja yang diuji

Landmark rute adalah fitur bernama berjenis `landmark`, atau fitur lain (unit, koridor, area,
fasilitas, dan sebagainya; bukan dinding, pintu, atau pintu keluar) yang diberi tanda
**Landmark** di panel Properti Editor Peta (`props.landmark`). Langkah belok (`turn_left`,
`turn_right`, `slight_left`, `slight_right`) menyebut landmark terdekat di lantai yang sama
yang tepinya paling jauh 10 m dari titik belok (0 m bila belokan ada di dalam poligonnya),
memakai template instruksi baru `landmark` ("setelah {landmark}" / "after {landmark}") yang
bisa diubah di Pengaturan → Instruksi. Uji rute Admin membaca draft; Visitor membaca snapshot
(fitur bertanda membawa `landmark: true`).

## E2E (`e2e/tests/admin/f2/T-541-landmark.spec.ts`, 1 lulus)

Venue lengkap (`fullVenue`), rute GF-A01 → L1-B08 di tab Uji rute sebagai Editor. Sebelum
ditandai tidak ada langkah yang menyebut landmark; setelah "Koridor utama" lantai GF ditandai,
belokan di koridor itu berbunyi "Belok … setelah Koridor utama" dan "Turn … after Koridor
utama", jumlah langkah dan langkah selain belokan tidak berubah. Tanda tetap tercentang setelah
halaman dimuat ulang (tersimpan di database).

| Gambar | Isi |
| --- | --- |
| `01-tanda-landmark.png` | Panel Properti koridor: centang Landmark dan contoh kalimatnya, status Tersimpan |
| `02-instruksi-id.png` | Uji rute: langkah belok menyebut "setelah Koridor utama" |
| `03-instruksi-en.png` | Bahasa instruksi EN: "after Koridor utama" |

## Test lain

- Domain: snapshot membawa `landmark: true` hanya untuk fitur bernama yang boleh jadi landmark;
  skema snapshot lama tanpa template `landmark` tetap terbaca (diisi bawaan).
- Routing (`test/landmarks.test.ts`): landmark titik dan poligon, radius 10 m, lantai lain
  diabaikan, hanya belokan yang menyebut landmark, placeholder `{landmark}`.
- Data (`test/feature-landmark.test.ts`): tanda dibaca dan ditulis lewat `props`.
- pgTAP `landmark_templates.test.sql`: template `landmark` ada di venue lama dan venue baru.
