# Bukti T-595b · Vendor Portal: manajemen lisensi dan kunci privat

Gambar dibuat ulang 2026-12-12 dengan Supabase lokal dan dasbor vendor (`apps/vendor`) di desktop
1440 × 900. Staf vendor uji dibuat per putaran dan masuk dengan sesi 2FA (`aal2`). Berkas lisensi
yang diunduh diperiksa test dengan `verifyLicense` memakai kunci publik dev (`tools/license-cli/dev-keys`).
Spec: `e2e/tests/vendor/T-595b-vendor-license.spec.ts`, 1 lulus.

| Berkas | Test case | Isi |
| --- | --- | --- |
| `01-klien-instalasi.png` | — | Tab Klien & Instalasi setelah menambah klien "RS Lisensi …" dan instalasinya (ID instalasi UUID): baris instalasi "Belum berlisensi", "Belum pernah" check-in |
| `02-form-lisensi.png` | — | Dialog Lisensi → Terbitkan lisensi: paket `professional`, masa berlaku 12 Des 2026 – 12 Des 2027, kuota wajib (venue, gedung, lantai, Info Point 2), fitur Tampilan 3D dicentang |
| `03-riwayat-lisensi.png` | — | Setelah menerbitkan lagi dengan paket `enterprise`: riwayat terbaru dulu, LIC baru "Berlaku", yang lama "Digantikan", penerbit dan waktu terbit tercatat; tombol Unduh dan Cabut terlihat |
| `04-dicabut.png` | — | Lisensi yang berlaku dicabut: status "Dicabut", tombol Cabut hilang, kedua berkas tetap bisa diunduh ulang |
| `05-instalasi-dicabut.png` | — | Dialog ditutup: baris instalasi menulis "enterprise · Dicabut" beserta masa berlakunya |

Selain itu test memeriksa langsung di database: dua lisensi tercatat untuk instalasi itu, dan tidak
ada kolom bernama *private* atau *secret* di skema `vendor` (TC-OPS-15: kunci privat hanya di rahasia
Edge Function `LICENSE_PRIVATE_KEY`).

Perbaikan dari pemeriksaan gambar (2026-12-12):

- Tabel riwayat lebih lebar dari dialog, sehingga kolom Unduh/Cabut tersembunyi di balik gulir
  mendatar pada layar 1440 px (di `03` tidak terlihat sama sekali). Dialog Lisensi dan Kunci lisensi
  kini `sm:max-w-6xl`.
- Setelah lisensi terakhir dicabut, daftar instalasi tetap menampilkan paket dan masa berlakunya
  tanpa tanda apa pun, seolah masih berlisensi. Migrasi 0094: `vendor_installations()` mengembalikan
  `license_revoked`, dan baris instalasi menampilkan "Dicabut" (gambar `05`, pgTAP `vendor_licenses`).
