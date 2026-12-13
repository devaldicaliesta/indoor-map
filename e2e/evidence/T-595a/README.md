# Bukti T-595a · Vendor Portal: data klien dan instalasi

Tanggal 2026-12-12, Supabase lokal (`pnpm db:reset`), dasbor vendor (`apps/vendor`) di desktop
1440 × 900. Staf vendor masuk dengan password lalu TOTP.

| Berkas | Spec | Isi |
| --- | --- | --- |
| `01-form-klien.png` | `e2e/tests/vendor/T-595a-clients.spec.ts` | Dialog Tambah klien: instansi, nama kontak, email, dan telepon opsional. Tangkapan diambil saat dialog baru terbuka, jadi isinya masih sedikit tembus pandang |
| `02-klien-dan-instalasi.png` | sama | Daftar klien: instansi, kontak, email, telepon, 1 instalasi, tanggal terdaftar. Daftar instalasi: instansi, nama instalasi, ID instalasi, "Belum berlisensi", check-in "Belum pernah" |

Spec dijalankan dengan Supabase lokal: 1 lulus. Isi database ikut diperiksa: instalasi tercatat di
bawah klien yang benar.

Akses diuji di pgTAP `vendor_licenses`: tamu tidak bisa menambah klien, Admin biasa tidak bisa
menambah atau membaca data klien dan instalasi (`vendor_clients()`, `vendor_installations()`),
dan staf vendor tanpa verifikasi dua langkah ditolak. Terbitkan, perpanjang, dan cabut lisensi
untuk instalasi ini ada di bukti T-595b.
