# T-562 · Shell Windows (WPF) — bukti

Kode: `devices/windows-shell/` (lihat README di sana).

## TC-DEV-04 · uji otomatis di Windows sungguhan (2026-12-27)

| | |
| --- | --- |
| Run | [52089751187](https://github.com/devaldicaliesta/indoor-map/actions/runs/52089751187), commit `fd42eced`, workflow `uji-info-point.yml`, 15,5 menit |
| Mesin | runner GitHub `windows-2025`: Windows Server 2025 Datacenter build 26100, desktop interaktif, layar 1920x1080, render perangkat lunak (tanpa GPU) |
| WebView2 Runtime | 158.0.4370.61 |
| Shell | exe self-contained dari commit yang sama, **belum ditandatangani** |
| Hasil | `uji-tc-dev-04.ps1` 98 lulus, 0 gagal; `uji-logon.ps1` 7 lulus, 0 gagal. Semua baris ada di [hasil.md](hasil.md) |

**Isi layar adalah aplikasi Visitor sungguhan**, bukan halaman tiruan: build produksi Visitor disajikan
Caddy dengan `deploy/Caddyfile` dan `web-entrypoint.sh` dari paket rilis, API-nya Supabase lokal dengan
migrasi dan venue contoh "Bandara Demo Nusantara" (pairing wajib). Keduanya berjalan di WSL2 pada
runner yang sama. Bedanya dengan paket rilis: Supabase dari CLI, bukan dari `docker compose` paket.

Keyboard dan tetikus dikirim dengan `SendInput`, sentuhan dengan `InjectTouchInput`. Keadaan halaman
dibaca lewat DevTools yang dinyalakan skrip uji dengan kebijakan mesin. Status Admin dibaca dari basis
data (kolom heartbeat yang ditampilkan Admin); halaman Admin-nya tidak dibuka.

| # | Langkah | Hasil | Rincian |
| --- | --- | --- | --- |
| 1 | Auto-start | **Lulus sebagian** | Pengguna Windows biasa `kios` menjalankan `--install-autostart`, keluar, lalu masuk lagi: Explorer menjalankan watchdog dari kunci Run dan Info Point tampil 6,2 detik setelah desktop mulai, tanpa disentuh ([01](01-masuk-akun-kios.png)). Masuknya lewat Remote Desktop ke mesin yang sama. **Belum diuji: menyalakan ulang mesin dan masuk otomatis**, karena runner mati bila dinyalakan ulang |
| 2 | Pairing bertahan | **Lulus** | Kode diketik di keyboard layar dengan sentuhan ([02](02-layar-pairing.png)). Semua proses dimatikan paksa 3 detik setelah pairing: peta langsung tampil lagi, Admin Online. Akun `kios` keluar dan masuk lagi segera setelah pairing: langsung ke peta ([02](02-masuk-lagi-setelah-pairing.png)) |
| 3 | Penguncian | **Lulus** | 36 kombinasi tombol (Alt+F4, Alt+Spasi, F5, Ctrl+R/W/N/P, F12, zoom, mundur, dan lain-lain), klik kanan, Ctrl+roda, tombol mundur tetikus, situs lain, `file://`, tautan lisensi ([03](03-setelah-tautan-lisensi.png)), geser dari empat tepi, geser 3 dan 4 jari, tekan lama, cubit: jendela, alamat, zoom, dan riwayat tidak berubah |
| 4 | Pulih dari crash | **Lulus** | Proses berjendela dibunuh: jendela baru 2,7 detik, aplikasi siap 4 detik ([04](04-setelah-proses-dibunuh.png)). Proses render WebView2 dibunuh: siap lagi 3 detik di shell yang sama. Proses browser WebView2 dibunuh: 5 detik. Jendela dibekukan: diganti watchdog, 91 detik |
| 5 | Jaringan putus | **Lulus** | Putus 130 detik (kartu jaringan dimatikan dan server diblokir firewall): halaman tidak dimuat ulang, cari dan rute tetap jalan ([05](05-rute-saat-putus.png)), heartbeat berhenti 140 detik (Offline). Setelah tersambung, heartbeat baru masuk dalam 9,9 detik |
| 6 | Mulai tanpa jaringan | **Lulus** | Peta dari cache 2 detik setelah shell dinyalakan, rute jalan. Belum pernah termuat: "Menyambungkan ke peta…" ([06](06-belum-pernah-termuat.png)), termuat sendiri 11,8 detik setelah jaringan pulih. Baru sekali termuat lalu mulai tanpa jaringan: peta tampil. Yang dinyalakan ulang adalah shell, bukan mesin |
| 7 | Keluar teknisi | **Lulus** | Ctrl+Alt+Shift+Q menghentikan shell dan watchdog dalam 0,2 detik, tidak menyala lagi selama 75 detik; juga berlaku saat layar "Menyambungkan ke peta…". `--remove-autostart` menghapus kunci Run |

Gambar 01 dan 02 (masuk lagi) adalah desktop runner dengan jendela Remote Desktop berisi layar akun
`kios`. Tangkapan rute di langkah 2, 5, dan 6 sama persis, jadi hanya satu yang disimpan. "Siap" berarti
aplikasi menandai peta siap; gambar peta menyusul sesaat kemudian.

## Bug yang ditemukan uji ini dan sudah diperbaiki

Gagal di run [52073781956](https://github.com/devaldicaliesta/indoor-map/actions/runs/52073781956)
(kode sebelum perbaikan, 20 baris gagal, sebagian akibat turunan) atau yang disebut di tabel, lulus di run di atas.

| Bug | Perbaikan | Test |
| --- | --- | --- |
| Pairing hilang bila shell mati ±11 detik setelah pairing: Chromium menunda penulisan `localStorage` ke disk | Token juga disimpan di IndexedDB dengan `durability: 'strict'` (`apps/visitor/src/infopoint/durable-store.ts`, `device-token.ts`, `use-info-point-device.ts`) | `device-token.test.ts`; langkah 2 |
| Baru sekali termuat lalu mulai tanpa jaringan: "Info Point not found", tidak pulih dalam 90 detik | Berkas peta diminta ulang saat service worker aktif; server tidak terjangkau menampilkan "Menyambungkan ke peta…" dan dicoba lagi tiap 15 detik (`offline-ready.ts`, `info-point-page.tsx`, teks `id.json`/`en.json`) | `offline-ready.test.ts`; langkah 6 |
| "Menyambungkan ke peta…" tertutup halaman galat Edge | WebView2 disembunyikan selama pesan tampil (`MainWindow.cs`) | langkah 6 |
| Alt+Spasi membuka menu jendela (Move, Close) | `WM_SYSCOMMAND` diblokir (`MainWindow.cs`) | langkah 3 |
| Geser dari tepi kanan membuka Notifikasi, dari tepi bawah membuka taskbar dan menu Start ([03](03-sebelum-perbaikan-geser-tepi-bawah.png), sebelum perbaikan) | Gestur tepi dimatikan untuk jendela shell (`EdgeGesture.cs`) | langkah 3 |
| Tombol mundur di tetikus kembali ke halaman sebelumnya | Diblokir skrip di setiap halaman (`MainWindow.cs`) | langkah 3 |
| Tautan "Lisensi komponen sumber terbuka" membawa layar ke halaman "Page not found" tanpa jalan kembali (run [52077005782](https://github.com/devaldicaliesta/indoor-map/actions/runs/52077005782)) | Jendela baru hanya diikuti bila menuju Info Point (`ShellConfig.IsInfoPoint`) | `ShellConfigTests.OpensOnlyInfoPointsFromNewWindows`; langkah 3 |

Dari membaca kode, tidak direproduksi di kode lama: pairing dengan kode milik Info Point lain memakai
token lama setelah pindah layar. Kini layar dibuat ulang per Info Point (`key` di `info-point-page.tsx`);
alur itu lulus di langkah 2.

## Belum diuji, butuh orang atau perangkat

| Yang belum | Alasan |
| --- | --- |
| Menyalakan ulang PC, masuk otomatis, listrik padam sungguhan | Runner tidak bisa dinyalakan ulang; yang diuji: proses dimatikan paksa dan akun masuk lagi |
| Windows 10/11 dan layar sentuh fisik | Runner hanya Windows Server 2025, sentuhannya disuntikkan perangkat lunak. Gestur 3 dan 4 jari tidak berefek di sini; di Windows 11 belum diketahui |
| Penguncian sebagai akun biasa | Langkah 3 berjalan sebagai administrator runner; akun `kios` hanya dipakai di langkah 1 dan 2 |
| Ctrl+Alt+Del dan tombol Windows | Di luar kemampuan shell (README shell: Shell Launcher atau Group Policy) |
| Exe bertanda tangan di Windows 11 dengan Smart App Control | Menunggu pembelian sertifikat code signing |

Daftar periksa untuk teknisi di perangkat (catat versi Windows, model layar sentuh, versi WebView2):

1. Pasang mengikuti README shell langkah 1–6, nyalakan ulang: layar langsung ke Info Point tanpa disentuh.
2. Pairing, tunggu Online di Admin, cabut listrik, nyalakan lagi: tidak meminta kode.
3. Geser dari keempat tepi, geser 3 dan 4 jari, tekan lama, cubit: tetap di Info Point.
4. Cabut kabel jaringan 2 menit, lalu nyalakan ulang tanpa kabel: peta tetap bisa dipakai.

## Pemeriksaan lain

| Pemeriksaan | Hasil |
| --- | --- |
| 40 unit test `InfoPointShell.Core`, 95 unit test Visitor, typecheck, Biome | lulus di job `paket` run yang sama |
| Uji asap `tests/smoke.ps1` (halaman tiruan) dengan shell yang sudah diperbaiki | lulus di run [52088023900](https://github.com/devaldicaliesta/indoor-map/actions/runs/52088023900); selanjutnya tetap di `windows.yml` |

Mengulang: jalankan workflow **Uji Info Point Windows** (juga otomatis di PR yang mengubah
`devices/windows-shell/src/` atau ujinya). Artefak run memuat semua tangkapan layar dan `shell.log`.
