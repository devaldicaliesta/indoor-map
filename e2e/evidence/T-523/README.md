# T-523 · Windows Server langsung — bukti

Panduan: `deploy/README.md` → "Bagian 4 · Windows Server langsung (WSL2)". Skrip:
`deploy/windows/` (`install.ps1`, `backup.ps1`, `restore.ps1`, `upgrade.ps1`, `rollback.ps1`,
`start.ps1`, `health-report.ps1`).

**Status: menunggu uji manual.** Runner GitHub dan sesi agen tidak punya WSL2 (butuh virtualisasi
bertingkat), jadi yang sudah diperiksa otomatis hanya: parse di Windows PowerShell 5.1 dan
PSScriptAnalyzer (workflow `windows.yml`, job `server-scripts`), parse di PowerShell 7 di Linux, dan
`backup.ps1` dengan `wsl.exe` tiruan (nama backup terbaca dari keluaran `backup.sh`).

## TC-INS-05 · Windows Server 2022/2025: instal, backup terjadwal, restore, upgrade-rollback, reboot

Catat: edisi dan build Windows Server, fisik atau VM (nested virtualization), `wsl --version`,
versi rilis PanduArah. Butuh dua arsip rilis (versi A dan versi B yang lebih baru) dan image
Ubuntu WSL.

| # | Langkah | Hasil yang diharapkan | Bukti |
| --- | --- | --- | --- |
| 1 | `install.ps1 -Package <A> -UbuntuImage <ubuntu>` (restart bila diminta, jalankan lagi) | "Instalasi versi A selesai", health check lulus, tiga tugas di Task Scheduler `\PanduArah\` | `01-install.png`, `01-tasks.png` |
| 2 | Dari PC lain di jaringan kantor buka Visitor dan Admin; aktivasi lisensi dan Super Admin | Terbuka lewat domain yang mengarah ke IP server | `02-dari-pc-kantor.png` |
| 3 | Restart server, tunggu 5 menit tanpa masuk | Visitor terbuka lagi dari PC lain; tugas **Mulai** Running | `03-setelah-reboot.png` |
| 4 | Isi `copy-to.txt`, jalankan tugas **Backup harian** dari Task Scheduler | Folder backup baru di distro dan di share; Admin → Kesehatan sistem mencatat backup berhasil | `04-backup.png` |
| 5 | Ubah satu lokasi, lalu `restore.ps1 <folder di share>` | Lokasi kembali ke isi sebelum diubah | `05-restore.png` |
| 6 | `upgrade.ps1 <B>` | "Pembaruan A → B selesai"; skrip di `C:\ProgramData\PanduArah\windows` ikut versi B | `06-upgrade.png` |
| 7 | `rollback.ps1` | "Rollback B → A selesai", Visitor dan Admin berjalan di versi A | `07-rollback.png` |
| 8 | Laporan kesehatan 15 menit setelah langkah 7 | Admin → Kesehatan sistem diperbarui tiap 5 menit, tanpa jadwal cron di distro (`ls /etc/cron.d`) | `08-kesehatan.png` |

Hasil: — (diisi setelah uji)
