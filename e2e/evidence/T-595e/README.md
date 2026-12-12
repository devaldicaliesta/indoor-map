# Bukti T-595e · Vendor Portal: aktivasi dengan kunci lisensi

Gambar dibuat ulang 2026-12-12 dengan Supabase lokal, dasbor vendor dan Admin di desktop
1440 × 900. Kunci di gambar hanya berlaku di database lokal itu dan sudah terpakai.
Spec: `e2e/tests/license/T-595e-key-activation.spec.ts`, 1 lulus.

| Berkas | Isi |
| --- | --- |
| `01-kunci-baru.png` | Dialog Kunci lisensi klien: kunci baru tampil sekali dengan tombol Salin dan penjelasan bahwa portal hanya menyimpan sidik kunci; di tabel kunci disamarkan (`XXXXX-…-RT3SD`), status "Belum dipakai", paket professional 365 hari, tombol Cabut |
| `02-admin-isi-kunci.png` | Admin klien, halaman Aktivasi instalasi → Kunci lisensi: kunci diketik huruf kecil dengan spasi, tetap diterima |
| `03-admin-aktif.png` | Aktivasi berhasil: "Lisensi aktif" dan "Lisensi berlaku. Kembali ke Admin" |
| `04-portal-kunci-terpakai.png` | Portal: kunci "Sudah diaktifkan", terikat ke ID instalasi itu, nomor lisensi yang terbit, dan waktu aktivasi. Aktivasi ulang dari instalasi yang sama mengembalikan lisensi yang sama; dari instalasi lain ditolak 409 "Kunci lisensi sudah dipakai instalasi lain." (diperiksa test) |

Perbaikan dari pemeriksaan gambar: dialog Kunci lisensi kini `sm:max-w-6xl`. Sebelumnya kolom
"Dibuat" terpotong dan tombol Cabut tersembunyi di balik gulir mendatar pada layar 1440 px. Daftar
instalasi di belakang dialog baru memuat instalasi hasil aktivasi setelah "Muat ulang", karena
aktivasi terjadi di server klien, bukan di dasbor ini.
