# Bukti T-534 · Duplikasi lantai

TC-ADM-06 (duplikasi lantai 1.000 fitur: atomik, id baru, konektor tidak disalin, lolos validasi,
rute di dalamnya jalan) dan TC-ADM-07 (gagal di tengah: tidak ada lantai setengah jadi).

Dijalankan 2026-12-11 di Supabase lokal (`supabase start`, migrasi sampai 0085).

## E2E (`e2e/tests/admin/f2/T-534-duplicate-floor.spec.ts`)

Venue uji lengkap (2 gedung, GF/L1/L2 + Area Luar, lift dan tangga). Admin menduplikasi GF gedung
utama dari daftar lantai.

| Gambar | Isi |
| --- | --- |
| `01-kode-sama-ditolak.png` | Pengganti kode sama dengan aslinya: ditolak di Admin, isian ditandai |
| `02-kode-lantai-lain-ditolak-server.png` | Pengganti `L1` bentrok dengan kode unit lantai L1: ditolak server, tidak ada lantai baru |
| `03-form-duplikasi.png` | Nama L3, level teratas + 1, GF → L3 dengan contoh hasil kode |
| `04-lantai-salinan-di-daftar.png` | Lantai L3 di daftar dengan jumlah fitur sama dengan GF |
| `05-uji-rute-di-lantai-salinan.png` | Uji rute L3-A01 → L3-A08, jarak sama dengan GF-A01 → GF-A08 |
| `06-uji-rute-lintas-lantai.png` | Uji rute L3-A01 → GF-A08 lewat lift/tangga |

Diperiksa di test: kode unit salinan = kode GF dengan GF → L3; jumlah node dan edge sama, semua
id baru; tidak ada pemberhentian konektor di lantai salinan; validasi publish menolak lantai
salinan (`unreachable`) sampai lantai itu dicentang di lift dan tangga, lalu tanpa galat;
pemberhentian baru memakai node jalur salinan (jumlah node tetap); publish berhasil dan rute di
snapshot terbit sama panjang dengan rute di lantai asal.

## Database (pgTAP `supabase/tests/duplicate_floor.test.sql`, 25 lulus)

- Editor ditolak (42501); bagian kode wajib bila ada unit, kode bentrok atau kembar ditolak
  (IM409), nama kosong dan Area Luar ditolak (IM422); penolakan tidak meninggalkan lantai.
- TC-ADM-07: trigger uji menggagalkan penyalinan edge terakhir: tidak ada lantai baru dan tidak
  ada fitur salinan.
- Salinan: gedung, nama, level, tinggi; fitur, node (konektor jadi jalur, pintu masuk menunjuk
  unit salinan), dan edge (panjang, satu arah) sama; id baru; konektor tidak disalin; urutan
  terakhir; lantai yang sama bisa diduplikasi lagi.
- Log audit: satu `floor_duplicated` berisi sumber dan jumlah objek; isi salinan tidak dicatat
  per baris.
- `save_connector` memakai node jalur salinan di posisi konektor; lantai tanpa node itu tetap
  mendapat node konektor baru.

## Waktu lantai 1.000 fitur

Lantai `DENSE_FLOOR` (`tests/perf/src/large-venue.ts`: 1.000 fitur, 961 unit, 1.903 node,
2.742 edge) diduplikasi lewat `data.floors.duplicate` sebagai Admin: **2,2 detik**. Sebelum
audit diringkas 6,1 detik, mendekati batas waktu query pengguna 8 detik.
