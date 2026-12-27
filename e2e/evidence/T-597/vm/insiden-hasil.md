| Hasil | Langkah |
| --- | --- |
| OK | VM menyala, SSH tersambung |
| OK | 01-ubuntu |
| OK | 02-docker |
| OK | 03-pasang |
| OK | 04-akses-dari-host: Admin, Visitor, API terbuka dari host lewat HTTPS |
| OK | Lisensi dipasang dari berkas dan Super Admin pertama masuk (browser di host) |
| OK | 05: SMTP diatur di Pengaturan → Sistem dan email uji diterima Mailpit |
| OK | 06-laporan-pertama: layanan, disk, sertifikat, load, dan RAM di database sama dengan nilai di VM |
| OK | 07: backup terjadwal berhasil dan tercatat |
| OK | 08-laporan-kedua: layanan, disk, sertifikat, load, dan RAM di database sama dengan nilai di VM |
| OK | 08: dua laporan berturut-turut dibuat cron tiap 5 menit |
| OK | 09: halaman Kesehatan sistem normal |
| OK | 09: belum ada email peringatan |
| OK | 11: backup gagal karena layanan storage berhenti |
| OK | 11: satu kegagalan belum memicu peringatan backup |
| OK | 12: kegagalan kedua langsung memicu peringatan backup |
| OK | 13: cron memicu peringatan backup, sertifikat, disk, dan beban |
| OK | 13: database mencatat storage berhenti |
| OK | 14: tepat satu email per kejadian sampai di Mailpit |
| OK | 14: email dari pengirim SMTP ke Super Admin |
| OK | 15: halaman menampilkan kelima masalah |
| OK | 17: laporan berikutnya selama kejadian tidak mengirim email lagi |
| OK | 18: backup terjadwal berhasil lagi |
| OK | 19-laporan-setelah-pulih: layanan, disk, sertifikat, load, dan RAM di database sama dengan nilai di VM |
| OK | 19: semua peringatan ditutup |
| OK | 19: halaman kembali normal |
| OK | 19: pemulihan tidak mengirim email peringatan |
