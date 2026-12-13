# Bukti T-543 · Area temporer

TC-MPX-03: booth tampil dan hilang sesuai jadwal tanpa publish ulang.

Dijalankan 2026-12-11 di Supabase lokal (`supabase start`, migrasi sampai 0091), jam Visitor
dipalsukan dengan `page.clock.setFixedTime`.

## Cara kerja yang diuji

Bagian **Tampil sementara** di panel Properti Editor Peta menyimpan `activeFrom`/`activeUntil`
(jam dinding zona waktu venue, disimpan UTC) di `props` fitur; snapshot membawanya. Visitor
memeriksa jam tiap menit dan membuang fitur di luar jadwal dari data lantai dan label peta
([mulai, selesai)), tanpa memuat ulang snapshot.

## E2E (`e2e/tests/admin/f2/T-543-temporary-area.spec.ts`, 1 lulus)

Sebagai Editor: Selesai sebelum Mulai ditolak dengan pesan dan tidak disimpan; jadwal besok
10.00–12.00 WIB tersimpan sebagai ISO UTC. Satu kali publish. Visitor dengan jam palsu 09.59:
label unit itu tidak tergambar; jam diganti ke 10.01: label muncul tanpa muat ulang; jam 12.00:
label hilang lagi.

Perbaikan dari E2E: isian Selesai yang sedang diketik tidak lagi terhapus saat Mulai tersimpan
(isian kini hanya mengikuti nilai tersimpannya sendiri, bukan dimulai ulang seluruhnya).

| Gambar | Isi |
| --- | --- |
| `01-jadwal-booth.png` | Panel Properti: jadwal Mulai/Selesai jam Asia/Jakarta, status Tersimpan |
| `02-sebelum-jadwal.png` | Visitor pukul 09.59: unit belum tampil |
| `03-selama-jadwal.png` | Visitor pukul 10.01: unit tampil tanpa publish ulang |
| `04-setelah-jadwal.png` | Visitor pukul 12.00: unit hilang lagi |

## Test lain

- Domain `temporary.test.ts`: normalisasi ke UTC, jadwal rusak dibuang seluruhnya, batas
  [mulai, selesai).
- Visitor `use-shown-snapshot.test.ts`: fitur di luar jadwal dibuang, objek snapshot sama bila
  tidak ada perubahan.
- Data `feature-label.test.ts`: jadwal dibaca dan ditulis lewat `props`.
