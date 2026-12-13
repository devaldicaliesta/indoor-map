# Bukti T-535 · Riwayat lisensi

Tanggal 2026-12-12, Supabase lokal (`pnpm db:reset`), Admin di desktop 1440 × 900.

| Berkas | Spec | Isi |
| --- | --- | --- |
| `01-riwayat-lisensi.png` | `e2e/tests/license/f2/T-535-license-history.spec.ts` | Super Admin memasang berkas lisensi baru (paket enterprise). Tabel "Riwayat lisensi" menampilkan yang terbaru di atas: sumber "Berkas manual", status Berlaku. Lisensi sebelumnya, termasuk `LIC-DEV-LOCAL` dari seed, berstatus Digantikan, dan hanya satu baris yang Berlaku |
| `02-riwayat-dicari.png` | sama | Pencarian ID lisensi menyisakan satu baris. Tabel kuota di atasnya tidak ikut tersaring |

Baris `LIC-INT-…` dan `LIC-E2E-5D05C6` berasal dari test integrasi `license-activate` dan run spec
sebelumnya di database yang sama.

Spec dijalankan dengan Supabase lokal: 1 lulus. Test integrasi `license-activate` (riwayat terbaru
dulu, satu yang berlaku, Admin dan Editor mendapat daftar kosong karena RLS): 8 lulus.

Saat bukti ini dibuat ditemukan bug: tabel riwayat dan tabel kuota memakai kunci URL yang sama,
sehingga mencari di riwayat ikut menyaring tabel kuota menjadi "Tidak ada kuota lisensi yang
cocok". Tabel riwayat kini memakai awalan `riwayat_`.
