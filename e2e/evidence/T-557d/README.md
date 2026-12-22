# Bukti T-557d · Masuk dengan SSO di Visitor

Dibuat 2026-12-22 dengan Supabase lokal dan IdP uji Keycloak + OpenLDAP
(`e2e/support/sso-idp/start.sh`), Visitor di HP 360 × 740. Akun `sari@kampus.test` hanya punya SSO.
Spec: `e2e/tests/license/f2/T-557d-sso-visitor.spec.ts`, 2 test, 3 kali lulus.

| Berkas | Test case | Isi |
| --- | --- | --- |
| `01-masuk-staf-dengan-sso.png` | TC-NVX-16 | Formulir "Masuk sebagai staf" dengan tombol SSO; tombol tidak ada sebelum penyedia SSO dipasang |
| `02-domain-belum-diatur.png` | TC-NVX-16 | Email dari domain tanpa penyedia: penjelasan dan jalan kembali ke password |
| `03-kembali-dari-sso.png` | TC-NVX-16 | Kembali dari IdP ke tautan rute yang sama; panel info terbuka sekali dengan akun yang masuk |
| `04-rute-staf.png` | TC-NVX-16 | Rute staf aktif dan melewati jalur khusus kelompoknya |
| `05-2fa-belum-dipasang.png` | TC-NVX-17 | 2FA wajib untuk role-nya tetapi belum dipasang: peta privat tetap tertutup |
| `06-kode-setelah-sso.png` | TC-NVX-17 | 2FA terpasang: kode diminta setelah IdP, sebelum peta dimuat |
| `07-peta-privat-terbuka.png` | TC-NVX-17 | Peta privat terbuka setelah kode benar |

Diperiksa test tanpa gambar: Info Point venue privat yang sama menampilkan formulir tanpa SSO, token
sesi tidak ada di alamat setelah kembali dari IdP, dan tautan berisi sesi akun lain tidak membuat
pembukanya masuk.
