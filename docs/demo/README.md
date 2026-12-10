# Server demo penjualan PanduArah (T-605)

Panduan untuk **vendor**. Hasilnya satu instalasi PanduArah lengkap (Admin, Visitor, Info Point)
berisi venue contoh setiap industri, akun demo per role, penanda "Demo" di setiap layar, dan
reset otomatis ke keadaan awal setiap malam. Skrip presentasinya ada di
[skrip-presentasi.md](skrip-presentasi.md).

Berbeda dengan demo publik Visitor di hosting trial (`app.panduarah.my.id/v/demo`, T-613), server
ini memperlihatkan **Admin** juga, jadi dipakai tim sales saat presentasi, bukan dibuka bebas.

## Isi demo

Tujuh venue dari `pnpm db:seed-demo` (rincian di `packages/data/test/seed/README.md`), sudah
terbit, dengan riwayat publish, penutupan, titik asal QR, dan Info Point:

| Industri | Venue | Visitor |
| --- | --- | --- |
| Rumah sakit | RS Demo Harapan | `/v/demo` |
| Pusat perbelanjaan | Mal Demo Sentosa | `/v/demo-mal` |
| Kampus | Kampus Demo Cendekia | `/v/demo-kampus` |
| Perkantoran | Menara Demo Sinergi | `/v/demo-kantor` |
| Bandara | Bandara Demo Nusantara | `/v/demo-bandara` |
| Pabrik | Kawasan Demo Industri Prima | `/v/demo-pabrik` |
| Event (stadion) | Konser Demo Gemilang | `/v/demo-konser` |

Akun demo, semua dengan password demo yang sama (lihat langkah 3):

| Role | Email |
| --- | --- |
| Super Admin | email yang dibuat saat aktivasi (mis. `demo@panduarah.example`) |
| Admin | `rina.wijayanti@panduarah.example` |
| Editor | `budi.santoso@panduarah.example` |
| Operator | `andi.pratama@panduarah.example` |
| Viewer | `yusuf.hidayat@panduarah.example` |

Akun lain di daftar Pengguna (terkunci, nonaktif) hanya pengisi layar Pengguna dan Log audit.

## Menyiapkan server demo (sekali)

1. **Server.** VM Ubuntu sesuai `deploy/README.md` (Bagian 2), dengan domain sendiri, mis.
   `demo-admin.panduarah.my.id`, `demo.panduarah.my.id`, `demo-api.panduarah.my.id`. Bangun rilis
   biasa (`deploy/build-release.sh`), ekstrak arsipnya, jalankan `install.sh`.
2. **Lisensi lengkap.** Catat ID instalasi di halaman aktivasi, lalu terbitkan lisensi dengan
   **kunci vendor asli** dan semua fitur:
   ```sh
   pnpm --filter @indoor/license-cli license-cli issue --key ~/indoor-license-keys/license-private.pkcs8.b64 \
     --client "PanduArah Demo Penjualan" --plan demo --instance <instance_id> --until <akhir tahun depan> \
     --venues 20 --buildings 40 --floors 120 --info-points 40 \
     --features 3d,info_point,cad_import,events --out demo.json
   ```
   Pasang di halaman aktivasi (tab **Unggah berkas**), lalu buat Super Admin pertama dengan
   password demo yang kuat. Password ini dibagikan ke tim sales saja.
3. **Isi data demo** dari laptop vendor (repo, `pnpm install`). Kunci diambil dari `.env` server
   (`ANON_KEY`, `SERVICE_ROLE_KEY`); jangan disimpan di repo:
   ```sh
   SUPABASE_API_URL=https://demo-api.panduarah.my.id \
   SUPABASE_ANON_KEY=<ANON_KEY> SUPABASE_SERVICE_ROLE_KEY=<SERVICE_ROLE_KEY> \
   SEED_ADMIN_EMAIL=demo@panduarah.example SEED_ADMIN_PASSWORD=<password demo> \
   SEED_VISITOR_URL=https://demo.panduarah.my.id \
   pnpm db:seed-demo:hosted
   ```
   ±30 detik. Akun demo per role ikut dibuat dengan password yang sama.
4. **Simpan titik awal** di server:
   ```sh
   cd /opt/panduarah && sudo ./demo.sh simpan
   ```
   Isi instalasi saat ini disimpan di `backups/demo-awal`, penanda "Demo" dinyalakan
   (`PANDUARAH_DEMO=1` di `.env`), dan reset dijadwalkan setiap malam pukul 01.30
   (`/etc/cron.d/indoor-map-demo`, log di `backups/demo-reset.log`).

## Reset

```sh
cd /opt/panduarah && sudo ./demo.sh reset
```

Semua layanan berhenti sebentar, database dan Storage dikembalikan ke titik awal, lalu layanan
jalan lagi. Diuji 27 detik (`e2e/evidence/T-605/`). Jalankan sendiri bila demo siang hari
meninggalkan data berantakan; cron melakukannya setiap malam.

## Memperbarui titik awal

Titik awal terikat versi rilis (`restore.sh` menolak backup versi lain), dan penutupan demo
memakai tanggal saat data diisi, jadi setelah beberapa minggu penutupan "sedang berlaku" sudah
selesai. Perbarui titik awal **setiap upgrade versi** dan **sebulan sekali**:

1. `sudo ./demo.sh reset` (mulai dari data bersih), atau `upgrade.sh <arsip>` untuk versi baru;
2. ulangi langkah 3 (venue dan akun demo dibuat ulang; aman diulang);
3. `sudo ./demo.sh simpan`.

Lisensi demo ikut tersimpan di titik awal: bila lisensi diperpanjang, simpan ulang titik awal.

## Catatan

- Penanda "Demo" hanya menyala bila `PANDUARAH_DEMO=1`; server klien tidak pernah memakainya.
- Backup harian 02.30 tetap berjalan seperti instalasi biasa; titik awal `demo-awal` tidak ikut
  dihapus retensi 14 hari.
- Email keluar (undangan, notifikasi) memakai SMTP instalasi; akun demo memakai domain
  `panduarah.example` sehingga tidak ada email yang sampai ke orang sungguhan.
