# Lembar ringkas · Teknisi

Folder instalasi: `/opt/panduarah`. Semua perintah dengan `sudo` dari folder itu. Rincian: Manual
Teknisi Instalasi (PDF di paket rilis).

## Perintah

| Keperluan | Perintah |
| --- | --- |
| Status layanan | `docker compose --env-file .env ps` |
| Log satu layanan | `docker compose --env-file .env logs -f functions` |
| Mulai ulang web | `docker compose --env-file .env restart web` |
| Backup sekarang | `./backup.sh` |
| Pulihkan backup | `./restore.sh backups/<folder>` atau `./restore.sh latest` |
| Perbarui versi | `sha256sum -c panduarah-<versi>.tar.gz.sha256` lalu `./upgrade.sh panduarah-<versi>.tar.gz` |
| Batalkan pembaruan | `./rollback.sh` |
| Laporan kesehatan | `./health-report.sh` |

## Jadwal otomatis (`/etc/cron.d`)

- Backup harian 02.30, disimpan 14 hari di `backups/`.
- Laporan Kesehatan sistem tiap 15 menit.

## Rutin

| Kapan | Apa |
| --- | --- |
| Harian | Admin → Kesehatan sistem tanpa peringatan merah |
| Mingguan | Salin `backups/` ke penyimpanan di luar server |
| Bulanan | Ruang disk < 80%; sertifikat HTTPS > 30 hari |
| Ada rilis baru | Baca `CHANGELOG.md`; perbarui di luar jam sibuk |

## Penting

- `.env` berisi rahasia dan kunci instalasi; ikut di setiap backup. Jangan dibagikan.
- Pembaruan yang gagal kembali otomatis ke versi lama.
- `restore.sh` **mengganti** semua data saat ini dengan isi backup.
- Database milik klien: backup database dikerjakan DBA (Manual Teknisi).

Kontak dukungan vendor: panduarahid@gmail.com · ID instalasi: ______________________
