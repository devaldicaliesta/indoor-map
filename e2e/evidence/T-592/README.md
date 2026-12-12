# Bukti T-592a · Verifikasi dua langkah (2FA TOTP) Admin

Gambar dibuat ulang 2026-12-12 dengan Supabase lokal, Admin di desktop 1440 × 900, email di
Mailpit. Kode TOTP dihitung test dari rahasia yang ditampilkan halaman pemasangan, seperti aplikasi
autentikator. Akun uji dibuat per putaran (`t592-…@e2e.test`); rahasia dan kode cadangan di gambar
hanya berlaku untuk akun uji di database lokal itu.
Spec: `e2e/tests/license/f2/T-592-admin-mfa.spec.ts`, 2 lulus.

| Berkas | Test case | Isi |
| --- | --- | --- |
| `01-pengaturan-wajib-2fa.png` | TC-OPS-06 | Super Admin di Pengaturan → Sistem, bagian Verifikasi dua langkah: role Editor dicentang wajib 2FA. Catatan di bawah: mewajibkan role sendiri hanya bisa setelah 2FA akun sendiri aktif |
| `02-pasang-2fa.png` | TC-OPS-06 | Editor masuk pertama kali setelah aturan berlaku: halaman "Pasang verifikasi dua langkah" dengan QR, kunci teks untuk diketik, dan isian kode 6 digit. Admin belum bisa dibuka sebelum aktif |
| `03-kode-cadangan.png` | TC-OPS-06 | Setelah kode benar: 10 kode cadangan, peringatan bahwa kode hanya tampil sekali, tombol Salin dan Unduh .txt |
| `04-kode-salah.png` | TC-OPS-06 | Masuk berikutnya dengan kode `000000`: "Kode salah atau sudah kedaluwarsa", isian ditandai merah, pilihan "Ponsel hilang? Pakai kode cadangan". Membuka `/venues` langsung tetap kembali ke halaman ini |
| `05-kode-cadangan-ditolak.png` | TC-OPS-06 | Ponsel hilang: kode cadangan pertama melepas aplikasi lama dan pengguna memasang aplikasi baru. Saat masuk lagi, kode cadangan yang sama ditolak: "Kode cadangan salah atau sudah pernah dipakai"; kode dari aplikasi baru diterima |
| `06-keamanan-akun.png` | TC-OPS-06 | Menu akun → Keamanan akun milik Editor: 2FA aktif, wajib untuk role-nya (tanpa tombol Matikan), sisa kode cadangan 10 dari 10 dari pemasangan ulang |
| `07-konfirmasi-reset.png` | TC-OPS-07 | Super Admin di Pengguna → aksi akun → Reset verifikasi dua langkah: dialog konfirmasi menjelaskan akibatnya (aplikasi dan kode cadangan dilepas, sesi dikeluarkan) dan meminta memastikan identitas pemohon |
| `08-log-audit-reset.png` | TC-OPS-07 | Pengaturan → Catatan: "2FA direset" oleh Super Admin untuk akun uji, di atas jejak lengkap akun itu (masuk, 2FA diaktifkan, kode cadangan dibuat, masuk dengan kode cadangan, kode cadangan salah) dan "Pengaturan diubah: role wajib 2FA" |

Perbaikan dari pemeriksaan gambar: `07` sebelumnya tertangkap saat dialog masih memudar masuk dan
menu aksi masih memudar keluar, sehingga keduanya tampak setengah transparan. Spec kini menunggu menu
tertutup dan semua animasi selesai sebelum memotret.
