| Hasil | Langkah |
| --- | --- |
| OK | Fitur Hyper-V aktif |
| OK | Switch NAT dan penerusan port 80/443 dibuat sesuai panduan |
| OK | VM generasi 2 berjalan: 4 vCPU, 8 GB tetap, disk 80 GB, Secure Boot, autostart |
| OK | Ubuntu Server terpasang dari ISO dan menyala dari disk (6 menit) |
| OK | lvextend: root 76 GB dari disk 80 GB |
| OK | Jam VM tersinkron NTP |
| OK | install.sh selesai di VM: versi 2026.12.0-hyperv.13 |
| CATATAN | Jaringan Public tanpa aturan firewall untuk port 80/443: akses lewat penerusan NAT terbuka |
| OK | Setelah aturan firewall, lewat IP host: Admin, Visitor, API menjawab 200 lewat HTTPS dari PC kantor (0 detik) |
| OK | Dengan sertifikat root terpasang, tanpa mengabaikan galat TLS: Admin, Visitor, API menjawab 200 lewat HTTPS dari PC kantor (0 detik) |
| OK | Lisensi diaktifkan, Super Admin pertama dibuat, venue demo terbit, dan peta Visitor tampil di Edge |
| OK | VM dimatikan rapi dari host (layanan integrasi) |
| OK | Setelah vmms dimulai ulang VM menyala sendiri dalam 60 detik (AutomaticStartDelay 60) |
| OK | Setelah VM menyala lagi: Admin, Visitor, API menjawab 200 lewat HTTPS dari PC kantor (7 detik) |
| OK | VM benar-benar boot ulang |
| OK | Layanan Hyper-V di Ubuntu (hv-kvp-daemon, hv-vss-daemon) aktif |
| OK | Hyper-V membaca alamat IP VM lewat linux-cloud-tools |
| OK | Checkpoint Production berhasil (tanpa jatuh ke Standard) |
| OK | Backup 20261227-152000 lengkap di share Windows |
| OK | Export-VM selesai dan VM tetap menyala |
| OK | VM hasil Import-VM dari ekspor: Admin, Visitor, API menjawab 200 lewat HTTPS dari PC kantor (12 detik) |
| OK | Yang menjawab adalah VM hasil impor; VM lama mati |
| OK | Peta venue demo tampil dari VM hasil impor |
| OK | VM asli dinyalakan lagi: Admin, Visitor, API menjawab 200 lewat HTTPS dari PC kantor (12 detik) |
| OK | wbadmin start backup -hyperv:PanduArah selesai |
