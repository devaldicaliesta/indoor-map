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
| `07-konfirmasi-reset.png` | TC-OPS-07 | Super Admin di Pengguna → aksi akun → Reset verifikasi dua langkah: dialog konfirmasi menjelaskan akibatnya (aplikasi, kode cadangan, dan password tidak berlaku lagi, sesi dikeluarkan) dan meminta memastikan identitas pemohon |
| `08-log-audit-reset.png` | TC-OPS-07 | Pengaturan → Catatan: "2FA direset" oleh Super Admin untuk akun uji, di atas jejak lengkap akun itu (masuk, 2FA diaktifkan, kode cadangan dibuat, masuk dengan kode cadangan, kode cadangan salah) dan "Pengaturan diubah: role wajib 2FA" |

## Batas percobaan kode dan pemulihan (T-592c, T-592d)

Dibuat 2026-12-22 dengan Supabase lokal (hook `mfa_verification_attempt` menyala) dan Mailpit.
Spec yang sama, 4 lulus. `05`, `07`, dan `08` ikut dibuat ulang karena kode cadangan dan reset 2FA kini
membatalkan password lama (T-592d).

| Berkas | Test case | Isi |
| --- | --- | --- |
| `09-kode-terkunci.png` | TC-OPS-20 | Setelah 5 kode salah, kode yang **benar** dari aplikasi autentikator tetap ditolak: "Terlalu banyak percobaan. Tunggu beberapa menit, lalu coba lagi." Pilihan kode cadangan tetap ada |
| `09b-email-kode-terkunci.png` | TC-OPS-20 | Email ke pemilik akun: verifikasi dikunci 15 menit karena 5 kode salah, dan langkah bila bukan dirinya: amankan email, buat password baru lewat "Lupa password?", pakai kode cadangan selama terkunci. Langkah ini dijalankan sampai selesai di spec |
| `10-log-audit-kode-salah.png` | TC-OPS-20 | Pengaturan → Catatan: lima baris "Gagal masuk" dengan keterangan "kode 2FA salah (1×)" sampai "(5×)". Percobaan keenam saat terkunci tidak menambah baris |
| `11-reset-password-minta-kode.png` | TC-OPS-21 | Tautan "Lupa password?" dibuka untuk akun ber-2FA: kode aplikasi diminta dulu sebelum formulir password baru |
| `12-password-baru-setelah-kode-cadangan.png` | TC-OPS-06 | Setelah kode cadangan dipakai, Admin langsung meminta password baru. Password lama sudah ditolak di halaman masuk, dan membuka `/venues` tetap kembali ke halaman ini |

Perbaikan dari pemeriksaan gambar: `07` sebelumnya tertangkap saat dialog masih memudar masuk dan
menu aksi masih memudar keluar, sehingga keduanya tampak setengah transparan. Spec kini menunggu menu
tertutup dan semua animasi selesai sebelum memotret.

## SSO SAML (T-592b)

Dibuat 2026-12-12 dengan Supabase lokal yang SAML-nya dinyalakan `e2e/support/sso-idp/start.sh`,
IdP uji Keycloak 26 (realm `kampus`) yang membaca direktori OpenLDAP (`people.ldif`: `sari` dan
`budi`, keduanya ada di direktori). Admin di desktop 1440 × 900. Penyedia dan akun SSO dihapus lagi
setelah spec selesai.
Spec: `e2e/tests/license/f2/T-592b-sso.spec.ts`, 1 lulus.

| Berkas | Test case | Isi |
| --- | --- | --- |
| `sso-01-tambah-penyedia.png` | TC-OPS-08 | Super Admin di Pengaturan → SSO, dialog Tambah penyedia SSO: metadata XML dari Keycloak ditempel, domain email `kampus.test`. Di belakang: data untuk pengelola IdP (Entity ID dan ACS) |
| `sso-02-daftarkan-akun.png` | TC-OPS-08, TC-SEC-71 | Penyedia tersimpan (0 akun). Dialog Daftarkan akun SSO: Sari Wulandari, `sari@kampus.test`, role Editor; penjelasan bahwa role ditentukan di Admin, bukan di IdP, dan memakai kuota pengguna |
| `sso-03-pengaturan-sso.png` | TC-OPS-08 | Tab SSO setelah pendaftaran: penyedia `kampus.test` dengan 1 akun, Sari terdaftar sebagai Editor, belum pernah masuk. Email di luar domain penyedia sudah ditolak dialog sebelumnya |
| `sso-04-login-idp.png` | TC-OPS-08 | Sari memilih Masuk dengan SSO di Admin, diarahkan ke halaman masuk IdP `KAMPUS` dan mengisi akun direktori LDAP-nya (`sari`) |
| `sso-05-masuk-sebagai-editor.png` | TC-OPS-08 | Kembali dari IdP, Sari langsung di Admin sebagai **Editor** (pojok kanan atas): menu Editor, Pengaturan hanya baca, tanpa tab Sistem/SSO |
| `sso-06-akun-tanpa-pemetaan-ditolak.png` | TC-OPS-08 | Budi ada di direktori dan berhasil masuk di IdP, tetapi belum didaftarkan: kembali ke Admin di form SSO dengan pesan "Akun SSO Anda belum didaftarkan di Admin…". Server menolak (GoTrue `signup_disabled`) dan tidak membuat akun |
| `sso-07-penyedia-masih-dipakai.png` | TC-SEC-71 | Akun Sari kini mencatat waktu masuk terakhir. Menghapus penyedia ditolak: "Masih ada 1 akun SSO dari penyedia ini. Hapus akunnya di menu Pengguna lebih dulu." |
| `sso-08-audit.png` | TC-SEC-71 | Pengaturan → Catatan: "Penyedia SSO ditambah" (domain dan EntityID IdP) dan "Akun SSO didaftarkan" (Sari, Editor) oleh Super Admin. Rincian audit tidak memuat email; nama dan email tampil dari akun yang masih ada |
