# Bukti T-545 · Warna per kategori dan lantai bertumpuk

TC-MPX-05: warna per kategori dan lantai bertumpuk tampil di Visitor setelah publish.

Dijalankan 2026-12-11 di Supabase lokal (`supabase start`, migrasi sampai 0091).

## Cara kerja yang diuji

Warna unit per tipe atau kategori lokasi sudah ada sejak T-315 (bukti `e2e/evidence/T-315/`);
label tetap teks gelap berhalo putih di atas warna pastel unit. Task ini menambah **Lantai
bertumpuk (3D)** di Pengaturan → Tampilan: nyala/mati, jarak antarlantai (0–20 m), dan
kepekatan lantai lain (10–90%). Lantai aktif tetap di permukaan; lantai di atasnya dalam gedung
yang sama digambar tembus pandang di layer `floor-3d-stack`, dasar tiap lantai = tinggi
lantai-lantai di bawahnya + jarak. Pratinjau 3D di Pengaturan memakai isian yang belum
disimpan. Peta menulis jumlah lantai bertumpuk ke atribut `data-stack`.

## E2E (`e2e/tests/admin/f2/T-545-floor-stack.spec.ts`, 1 lulus)

Venue lengkap (`fullVenue`). Jarak 25 m ditolak dengan pesan; jarak 3,5 m dan kepekatan 40%
tampil di pratinjau 3D (lantai bertumpuk ≥ 1), tersimpan, dan masuk snapshot terbit
(`stack: {gapM: 3.5, opacity: 0.4}`). Visitor 2D: tanpa lantai bertumpuk; 3D: lantai di atas
lantai dasar tergambar. Setelah dimatikan dan publish ulang, Visitor 3D hanya lantai aktif.

| Gambar | Isi |
| --- | --- |
| `01-pengaturan-pratinjau-3d.png` | Pengaturan → Tampilan: isian lantai bertumpuk dan pratinjau 3D |
| `02-visitor-3d-bertumpuk.png` | Visitor 3D setelah publish: lantai atas tembus pandang |
| `03-visitor-3d-mati.png` | Visitor 3D setelah dimatikan: hanya lantai aktif |

## Test lain

- Domain `floor-stack.test.ts`: nilai rusak diganti bawaan, urutan dan dasar lantai di atas
  lantai aktif.
- map-core: layer `floor-3d-stack` hanya mode 3D dengan kepekatan dari pengaturan;
  `buildStackFeatures` mengangkat ekstrusi setinggi dasar, tanpa pemisah tepi, tebal minimum.
- Data `display-settings.test.ts`, Admin `display-form-model.test.ts`, pgTAP
  `floor_stack.test.sql` (kolom hanya objek ≤ 256 byte).
