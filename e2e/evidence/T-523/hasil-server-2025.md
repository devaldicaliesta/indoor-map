| Hasil | Langkah |
| --- | --- |
| OK | Persiapan: WSL bawaan image runner dilepas, server seperti belum punya WSL |
| OK | install.ps1 menolak saat IIS memakai port 80, sebelum mengubah apa pun |
| OK | WSL dipasang install.ps1 dari unduhan rilis Microsoft, tanpa restart |
| OK | install.ps1 selesai: versi 2026.12.0-uji.11, health check lulus |
| OK | Tiga tugas terdaftar di Task Scheduler \PanduArah\ |
| OK | Tugas Mulai berstatus Running tanpa ada yang masuk sebagai akun layanan |
| OK | Versi terpasang 2026.12.0-uji.11 |
| OK | Tidak ada jadwal cron PanduArah di distro |
| OK | Semua layanan berjalan |
| OK | Firewall Windows menutup port 80/443 selama jaringan berprofil Public |
| OK | Setelah instalasi, jaringan berprofil Private: Admin, Visitor, API menjawab 200 lewat HTTPS dari PC kantor (2 detik) |
| OK | Lisensi diaktifkan, Super Admin pertama dibuat, dan venue demo terbit lewat browser dan API |
| OK | Peta Visitor tampil di Edge dengan sertifikat root Caddy terpasang |
| OK | wsl --shutdown: tugas Mulai menyalakan distro lagi sendiri, layanan terbuka setelah 13 detik |
| OK | Dengan ketiga tugas dinonaktifkan distro tetap mati |
| OK | ext4.vhdx tidak terkunci selama tugas dinonaktifkan, jadi bisa disalin |
| OK | Tugas Mulai dijalankan dari Task Scheduler setelah semua mati: Admin, Visitor, API menjawab 200 lewat HTTPS dari PC kantor (17 detik) |
| OK | Tugas Mulai Running |
| OK | Versi terpasang 2026.12.0-uji.11 |
| OK | Tidak ada jadwal cron PanduArah di distro |
| OK | Semua layanan berjalan |
| OK | Tugas Backup harian selesai dengan hasil 0x0 |
| OK | Backup 20261227-151741 lengkap di share SMB |
| OK | Salinan database di share sama dengan aslinya (SHA-256) |
| OK | Lokasi 'Farmasi GF-10' diubah menjadi 'Nama Diubah Setelah Backup' |
| OK | restore.ps1 dari share: lokasi kembali menjadi 'Farmasi GF-10' |
| OK | Setelah restore.ps1: Admin, Visitor, API menjawab 200 lewat HTTPS dari PC kantor (1 detik) |
| OK | Salinan backup dari share hanya bisa dibaca root di distro |
| OK | upgrade.ps1: 2026.12.0-uji.11 ke 2026.12.1-uji.11 selesai |
| OK | Skrip di C:\ProgramData\PanduArah\windows diganti dari paket baru |
| OK | copy-to.txt tetap ada setelah pembaruan |
| OK | Versi terpasang 2026.12.1-uji.11 |
| OK | Tidak ada jadwal cron PanduArah di distro |
| OK | Semua layanan berjalan |
| OK | Setelah upgrade.ps1: Admin, Visitor, API menjawab 200 lewat HTTPS dari PC kantor (1 detik) |
| OK | rollback.ps1: 2026.12.1-uji.11 ke 2026.12.0-uji.11 selesai |
| OK | Versi terpasang 2026.12.0-uji.11 |
| OK | Tidak ada jadwal cron PanduArah di distro |
| OK | Semua layanan berjalan |
| OK | Setelah rollback.ps1: Admin, Visitor, API menjawab 200 lewat HTTPS dari PC kantor (1 detik) |
| OK | Tiga laporan baru tercatat di database, tiap 5 menit, dari Task Scheduler |
| OK | Tugas Laporan kesehatan berhasil |
| OK | Versi terpasang 2026.12.0-uji.11 |
| OK | Tidak ada jadwal cron PanduArah di distro |
| OK | Semua layanan berjalan |
| OK | install.ps1 dijalankan ulang setelah password akun layanan berganti |
| OK | Setelah install.ps1 dijalankan ulang: Admin, Visitor, API menjawab 200 lewat HTTPS dari PC kantor (1 detik) |
