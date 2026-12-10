# T-605 · Lingkungan demo penjualan — bukti

Uji manual (M) di lingkungan cloud, 2026-12-10: Docker Engine 29.9. Rilis uji `1.0.0` dibangun
`deploy/build-release.sh 1.0.0 --public-key <kunci vendor uji> --save` dari branch ini, lalu
dipasang dengan `install.sh` (domain `admin|peta|api.panduarah.test` → 127.0.0.1, HTTPS
`internal`). Untuk uji ini saja, `apk upgrade`/`apt-get upgrade` di `deploy/Dockerfile` dilewati
karena proxy sesi cloud menolak repositori Alpine/Debian (sama dengan T-603); image di repo tidak
diubah.

Langkah sesuai `docs/demo/README.md`:

1. Aktivasi: lisensi kunci vendor uji `--plan demo --features 3d,info_point,cad_import,events`
   (20 venue), Super Admin pertama `demo@panduarah.example`.
2. `pnpm db:seed-demo:hosted` dari laptop vendor ke API demo: 7 venue demo (mal, rumah sakit,
   kampus, perkantoran, bandara, kawasan pabrik, konser) masing-masing v8, 8 akun demo per role.
   **30 detik.**
3. `./demo.sh simpan` ([simpan.log](simpan.log)): titik awal `backups/demo-awal`,
   `PANDUARAH_DEMO=1`, cron `/etc/cron.d/indoor-map-demo` pukul 01.30.
4. Setiap venue dipublish (v8 → v9, 139–461 ms) dan dirutekan di Visitor HP dari lokasi lantai
   terendah ke lantai teratas; langkah terakhir rute menyebut tujuan.
5. Perubahan "saat demo": venue Konser dihapus, nama Rina diubah, 7 venue di v9.
6. `./demo.sh reset` ([reset.log](reset.log)): **27 detik** sampai health check lulus. Sesudahnya
   7 venue kembali, semua di v8, nama Rina kembali.
7. Langkah 4 diulang setelah reset: ketujuh venue lulus lagi.

| Venue (slug) | Rute | Langkah | Hasil |
| --- | --- | --- | --- |
| Mal Demo Sentosa (`demo-mal`) | Sentosa Department Store → Sport Arena L2 | 19 | lulus |
| RS Demo Harapan (`demo`) | IGD → Pendaftaran L1-34 | 17 | lulus |
| Kampus Demo Cendekia (`demo-kampus`) | Perpustakaan 1 → Kelas GK120 | 21 | lulus |
| Menara Demo Sinergi (`demo-kantor`) | Pengelola Gedung → PT Riset Pasar Kita · L6 | 13 | lulus |
| Bandara Demo Nusantara (`demo-bandara`) | Konter Garuda Biru 01 → Kopi Landasan 21 | 21 | lulus |
| Kawasan Demo Industri Prima (`demo-pabrik`) | Lini Perakitan 1 → Direksi 4 | 23 | lulus |
| Konser Demo Gemilang (`demo-konser`) | Tribun 1 → Skybox F | 19 | lulus |

| Bukti | Isi |
| --- | --- |
| `04-rute-setelah-reset-*.png` | Rute di Visitor HP (Pixel 7) per venue setelah reset, penanda "Peta demo" di bawah header |
| [05](05-admin-login-demo.png) | Login Admin dengan penanda "Demo · data dikembalikan setiap malam" |
| [06](06-admin-venue-demo.png) | Admin sebagai akun demo Admin (Rina), penanda di header |
| [07](07-info-point-demo.png) | Info Point RS Demo Harapan, penanda di bawah nama venue |

| ID | Hasil |
| --- | --- |
| TC-KOM-06 | Lulus. Reset 27 detik (< 5 menit); ketujuh venue industri bisa dipublish dan dirutekan, sebelum dan sesudah reset |

Penanda Demo di container `web` (image dibangun ulang setelah penanda pindah ke `index.html`):
`PANDUARAH_DEMO=1` → meta `content="1"`, penanda tampil di Admin dan Info Point; `0` → meta
`content="0"`, penanda tidak ada; `x` → container berhenti dengan "PANDUARAH_DEMO harus 0 atau 1".

Belum diuji: cron pukul 01.30 berjalan sungguhan (jadwal tertulis dan baris cron diperiksa; isi
perintahnya sama dengan `demo.sh reset` yang diuji), server demo di domain publik.
