# Shell Windows Info Point

Aplikasi Windows kecil (WPF + WebView2) yang membuka satu Info Point di layar penuh, tidak bisa
ditutup pengunjung, dan menyala lagi sendiri bila crash. Isinya tetap aplikasi Visitor mode Info
Point (`/ip/:code`); shell ini hanya pembungkus.

| Kebutuhan | Cara |
| --- | --- |
| Auto-start | `--install-autostart` menulis kunci Run pengguna Windows ini → watchdog berjalan saat masuk |
| Layar penuh terkunci | jendela tanpa bingkai, selalu di atas, Alt+F4 dan menu jendela (Alt+Spasi) diabaikan, tanpa menu klik kanan, DevTools, zoom halaman, geser-kembali, tombol mundur tetikus, unduhan, izin kamera/lokasi; geser dari tepi layar tidak membuka panel Windows; navigasi hanya ke origin Info Point, dan tautan yang membuka jendela baru hanya diikuti bila menuju Info Point |
| Watchdog | `--watchdog` menjalankan shell sebagai proses anak; keluar selain pintasan teknisi, atau jendela macet > 1 menit, dinyalakan ulang (2 detik, melambat sampai 60 detik bila crash beruntun). Proses render WebView2 yang crash dimuat ulang di tempat |
| Konfigurasi URL | `--configure` (atau otomatis saat belum ada) menyimpan alamat ke `%ProgramData%\IndoorMap\InfoPointShell\config.json` |
| Jaringan putus | sebelum pemuatan pertama: "Menyambungkan ke peta…" dan coba lagi tiap 15 detik; setelah sekali termuat, service worker Visitor menyajikan peta tanpa jaringan |

Keluar (teknisi, keyboard): **Ctrl+Alt+Shift+Q**. Watchdog ikut berhenti.

Log: `%LOCALAPPDATA%\IndoorMap\InfoPointShell\shell.log` (dipotong di 1 MB). Data WebView2, termasuk
token pairing Info Point, ada di folder yang sama, jadi pairing tetap berlaku setelah reboot.

## Memasang di perangkat

Butuh Windows 10/11 atau Windows Server 2022+ dengan Microsoft Edge WebView2 Runtime (sudah bawaan
di Windows 11; di Windows 10 dan Server pasang dari <https://go.microsoft.com/fwlink/p/?LinkId=2124703>).
Exe sudah membawa runtime .NET (self-contained), tidak perlu memasang .NET.

1. Buat akun Windows lokal khusus layar ini (pengguna biasa, bukan administrator).
2. Salin `InfoPointShell.exe` dan `THIRD-PARTY-NOTICES.txt` ke `C:\Program Files\IndoorMap\InfoPointShell\`.
3. Sebagai administrator: `InfoPointShell.exe --configure`, tempel alamat dari Admin → Titik Asal →
   Info Point → Aksi lain → Salin URL Info Point.
4. Masuk sebagai akun khusus tadi, jalankan `InfoPointShell.exe --install-autostart`.
5. Aktifkan masuk otomatis untuk akun itu (Sysinternals Autologon, atau `netplwiz`).
6. Nyalakan ulang. Layar langsung ke Info Point; bila Info Point mewajibkan pairing, masukkan kode
   pairing dari Admin sekali.
7. Matikan tidur layar dan pembaruan otomatis di jam operasional (Pengaturan → Daya; Windows Update
   → jam aktif). Shell sendiri menahan layar tetap menyala selama berjalan.

**Pengunci tambahan (disarankan untuk layar di tempat umum).** Shell tidak bisa memblokir
Ctrl+Alt+Del dan tombol Windows; itu urusan sistem operasi. Untuk menutupnya, pakai Shell Launcher
(Windows 10/11 Enterprise/Education/IoT) dengan `InfoPointShell.exe --watchdog` sebagai shell akun
itu, atau sembunyikan papan ketik fisik dan matikan gestur tepi layar sentuh lewat Group Policy
(`Computer Configuration → Administrative Templates → Windows Components → Edge UI → Allow edge swipe`
= Disabled).

## Tanda tangan kode (wajib sebelum dikirim ke klien)

Di Windows 11 dengan **Smart App Control** aktif (bawaan instalasi Windows 11 baru), exe tanpa
tanda tangan ditolak sebelum berjalan dengan pesan "An Application Control policy has blocked this
file". Ini ditemukan saat uji di PC Windows 11 Home pemilik (2026-12-25, Code Integrity event
3077/3118). Sertifikat self-signed tidak lolos; yang diterima hanya tanda tangan RSA dari penerbit
di Microsoft Trusted Root Program. Sejak 2023 kunci privat sertifikat code signing wajib di token
hardware atau HSM, jadi untuk CI dibutuhkan layanan tanda tangan cloud dari CA.

Pilihan untuk badan usaha atau perorangan Indonesia (harga daftar per tahun, dicek 2026-12-25 dari
halaman harga dan pembanding; pastikan lagi saat membeli):

| Pilihan | Sertifikat | Tanda tangan cloud | Total/tahun | Bisa otomatis di CI |
| --- | --- | --- | --- | --- |
| **SSL.com OV + eSigner** (disarankan) | ±USD 129 | ±USD 180 (Tier 1, 20 tanda tangan/bulan) | **±USD 310** | Ya: CodeSignTool + TOTP, sudah disiapkan |
| Certum Standard Code Signing in the Cloud | ±EUR 209 (SimplySign termasuk) | termasuk | ±EUR 209 | Sulit: login SimplySign butuh OTP dari aplikasi HP |
| DigiCert OV + KeyLocker | ±USD 996 | termasuk | ±USD 996 | Ya, tetapi alur CI belum disiapkan |
| Sectigo OV | ±USD 715 | butuh HSM sendiri atau layanan pihak ketiga | > USD 715 | Tergantung HSM |
| Azure Artifact Signing | — | — | — | **Tidak tersedia untuk Indonesia** (Public Trust hanya organisasi di AS, Kanada, UE, Inggris, dan beberapa negara lain; perorangan hanya AS dan Kanada) |

EV tidak diperlukan: Smart App Control menerima tanda tangan OV, EV tidak lagi memberi reputasi
SmartScreen instan sejak 2024, dan EV di eSigner jauh lebih mahal (mulai ±USD 100/bulan). Sertifikat OV diterbitkan atas nama badan usaha
setelah validasi dokumen (biasanya beberapa hari kerja); IV untuk perorangan juga ada dengan harga
sama.

### Menyalakan tanda tangan di CI (SSL.com eSigner)

1. Beli sertifikat OV code signing di SSL.com, pilih penerbitan ke **eSigner**, selesaikan validasi.
2. Daftarkan eSigner dengan aplikasi OTP lalu simpan **secret TOTP** (teks di bawah kode QR) saat
   pendaftaran; secret ini tidak bisa dilihat lagi.
3. Catat **credential ID** sertifikat di halaman pesanan SSL.com.
4. Di GitHub, *Settings → Secrets and variables → Actions*, isi `ES_USERNAME`, `ES_PASSWORD`,
   `ES_CREDENTIAL_ID`, `ES_TOTP_SECRET`.

Setelah itu setiap push ke `main` yang mengubah `devices/windows-shell/**` menandatangani
`InfoPointShell.exe` dengan `build/sign.ps1` sebelum smoke test, lalu memeriksa tanda tangan dan
timestamp-nya dengan `Get-AuthenticodeSignature`; job gagal bila tanda tangan tidak valid. Pull
request tidak ditandatangani agar kuota tidak habis. Selama secret kosong, exe tetap dibangun tanpa
tanda tangan seperti sekarang.

Sampai exe ditandatangani, pasang hanya di PC yang Smart App Control-nya mati (misalnya Windows 10,
Windows 11 hasil upgrade, atau perangkat yang dikelola TI klien dengan kebijakan App Control sendiri).

## Build (vendor)

Butuh .NET SDK 10. Bisa dibuat di Linux maupun Windows:

```
cd devices/windows-shell
dotnet test --project tests/InfoPointShell.Core.Tests
dotnet publish src/InfoPointShell -c Release -r win-x64 --self-contained \
  -p:PublishSingleFile=true -p:IncludeNativeLibrariesForSelfExtract=true \
  -p:EnableCompressionInSingleFile=true -o out
```

Hasilnya `out/InfoPointShell.exe` (±65 MB) dan `out/THIRD-PARTY-NOTICES.txt`, yang wajib ikut disalin ke perangkat.

## Uji di Windows sungguhan

| Skrip | Isi | Kapan jalan |
| --- | --- | --- |
| `tests/smoke.ps1` | uji asap dengan halaman tiruan: tampil, watchdog, pemulihan | `windows.yml`, setiap shell berubah |
| `tests/uji-tc-dev-04.ps1` | langkah 1–7 TC-DEV-04 dengan aplikasi Visitor sungguhan, masukan `SendInput` dan sentuhan suntikan | `uji-info-point.yml`, saat `src/` atau ujinya berubah, atau manual |
| `tests/uji-logon.ps1` | auto-start dan pairing di akun Windows biasa yang keluar lalu masuk lagi | sama |

Dua skrip terakhir butuh server uji dari `tests/server/mulai.ps1` (Supabase lokal dan Caddy di WSL2).
Keduanya mengubah firewall, kebijakan WebView2, dan resolusi layar, menghapus data shell, dan membuat
akun lokal: jalankan hanya di mesin uji, jangan di perangkat klien. Port DevTools yang dipakai untuk
membaca halaman dinyalakan lewat kebijakan mesin oleh skrip uji; shell sendiri tidak membukanya.

Dependency: `Microsoft.Web.WebView2` (BSD-3-Clause, Microsoft). Runtime WebView2 adalah komponen
Windows milik Microsoft yang dipasang terpisah, tidak didistribusikan bersama shell.
