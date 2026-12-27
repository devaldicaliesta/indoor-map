# T-523 · Windows Server langsung — bukti

Panduan: `deploy/README.md` → "Bagian 4 · Windows Server langsung (WSL2)". Skrip:
`deploy/windows/` (`install.ps1`, `backup.ps1`, `restore.ps1`, `upgrade.ps1`, `rollback.ps1`,
`start.ps1`, `health-report.ps1`).

**Status: TC-INS-05 lulus di Windows Server 2022 dan 2025 di runner GitHub, kecuali restart server
sungguhan.** Host runner tidak bisa di-restart, jadi langkah 3 memakai pengganti (lihat di bawah).

## TC-INS-05 · Hasil 2026-12-27

[Run 52093714293](https://github.com/devaldicaliesta/indoor-map/actions/runs/52093714293), commit
`76f3e120`, workflow `.github/workflows/uji-windows-server.yml`, skrip
`deploy/test/windows/uji-wsl.ps1`. Perintah instalasi diambil langsung dari blok kode panduan.

| | Windows Server 2022 | Windows Server 2025 |
| --- | --- | --- |
| Edisi, build | Datacenter, 20348.6019 | Datacenter, 26100.34034 |
| Windows PowerShell | 5.1.20348.6016 | 5.1.26100.34029 |
| Host | VM runner (nested virtualization), 4 vCPU, 16 GB | sama |
| WSL sebelum instalasi | belum ada | dilepas dulu dari image runner |
| WSL dipasang `install.ps1` dari | berkas MSI (`-WslPackage`, jalur tanpa internet) | unduhan rilis Microsoft |
| WSL, kernel | 3.0.5.0, 6.18.58.1-1 | 3.0.5.0, 6.18.58.1-1 |
| Paket PanduArah | `2026.12.0-uji.8` → `2026.12.1-uji.8` | sama |
| Hasil | [46 pemeriksaan OK](hasil-server-2022.md) | [47 pemeriksaan OK](hasil-server-2025.md) |

| # | Langkah | Hasil di kedua versi |
| --- | --- | --- |
| 1 | `install.ps1` | **Lulus.** ±6 menit termasuk WSL dan Docker Engine, tanpa restart. "Instalasi versi … selesai", health check lulus, tiga tugas di `\PanduArah\`, **Mulai** Running. Skrip berhenti lebih awal saat IIS masih memakai port 80 |
| 2 | Dari PC lain; aktivasi dan Super Admin | **Lulus.** Admin, Visitor, dan API menjawab 200 lewat HTTPS dari VM lain di switch terpisah. Port tertutup selama jaringan berprofil Public. Aktivasi, Super Admin, dan venue demo lewat Edge ([Visitor](02-visitor.png)) |
| 3 | Restart server | **Tidak bisa diuji di runner.** Pengganti: setelah `wsl --shutdown`, tugas **Mulai** menyalakan distro lagi sendiri (26 detik di 2022, 61 detik di 2025). Lalu semua tugas dimatikan, distro mati, dan **Mulai** dijalankan dari Task Scheduler: layanan terbuka lagi |
| 4 | **Backup harian** dari Task Scheduler, `copy-to.txt` ke share SMB | **Lulus.** Hasil tugas 0x0, backup lengkap di share, SHA-256 database sama dengan aslinya, tercatat di [Kesehatan sistem](04-backup-di-kesehatan-sistem.png) |
| 5 | Ubah lokasi, `restore.ps1 <folder di share>` | **Lulus.** "Farmasi GF-10" [diubah](05a-lokasi-diubah.png) lalu [kembali](05b-lokasi-dipulihkan.png). Salinan backup di server dihapus dulu, jadi yang dipakai benar-benar dari share |
| 6 | `upgrade.ps1` | **Lulus.** "Pembaruan … selesai", skrip di `C:\ProgramData\PanduArah\windows` diganti, `copy-to.txt` tetap ada |
| 7 | `rollback.ps1` | **Lulus.** Kembali ke versi pertama, Admin/Visitor/API terbuka |
| 8 | Laporan kesehatan | **Lulus.** Tiga laporan baru berjarak 5 menit di database, tanpa jadwal cron di distro ([layar](08-kesehatan.png)) |
| + | Password akun layanan diganti | **Lulus.** `install.ps1` dijalankan ulang, tugas **Mulai** berjalan lagi |

Gambar diambil dari run Windows Server 2022.

## Yang diperbaiki karena uji ini

- Skrip lama tidak pernah bisa memasang paket dari path Windows biasa: `wsl -- wslpath D:\paket\…`
  menghilangkan garis miring terbalik. Sekarang memakai `--exec`.
- `restore.ps1` dari share jaringan selalu gagal karena WSL tidak membuka path `\\server\…`.
  Sekarang Windows yang menyalinnya ke distro.
- Task Scheduler tidak mengulang tugas yang gagal, jadi **Mulai** tidak pernah dicoba lagi.
  Sekarang tugas itu juga diperiksa tiap menit.
- Di Server 2022, WSL bawaan tidak mengenal perintah pemasangan lama dan skrip akan terus meminta
  restart. Sekarang WSL dipasang dari MSI resmi Microsoft setelah tanda tangannya diperiksa.
- Tambahan: `-Credential` untuk pemasangan otomatis, `-WslPackage` untuk server tanpa internet,
  pemeriksaan port di awal, dan peringatan jaringan Public.

## Temuan yang belum diperbaiki

- Dengan `TLS_MODE=internal`, Kesehatan sistem selalu menampilkan "Sertifikat HTTPS … sudah atau
  hampir berakhir" (terlihat di gambar 04 dan 08). Sertifikat internal Caddy memang hanya berlaku
  beberapa jam dan diperbarui sendiri, sedangkan batas peringatannya 14 hari. Sumbernya
  `deploy/health-report.sh`, bukan skrip Windows.

## Yang belum teruji

- **Restart server sungguhan** (pemicu "saat boot" tugas **Mulai**).
- **Restart setelah fitur Windows diaktifkan.** Di image runner, fitur Virtual Machine Platform dan
  WSL sudah aktif. Server baru akan diminta restart satu kali; jalur itu belum pernah dijalankan.
- Pertanyaan interaktif: password akun lewat `Get-Credential` dan pertanyaan `install.sh`. Uji
  memakai `-Credential` dan variabel lingkungan.
- Server yang bergabung ke domain, server fisik, NAS sungguhan (share uji berada di server yang
  sama), DNS kantor, dan PC Windows kantor (PC uji adalah VM Ubuntu kecil dengan `curl`; Edge
  berjalan di server itu sendiri).

## Menjalankan ulang

Actions → **Uji Windows Server** → *Run workflow* (±50 menit), atau otomatis pada PR yang mengubah
`deploy/windows/`. Log tiap langkah ada di artefak `uji-wsl-windows-2022` dan
`uji-wsl-windows-2025`.

Uji manual yang tersisa: jalankan langkah 1 di server baru, restart server, tunggu 5 menit tanpa
masuk, lalu buka Visitor dari PC lain. Catat edisi dan build, `wsl --version`, dan versi rilis.
