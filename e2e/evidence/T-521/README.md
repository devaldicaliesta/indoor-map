# T-521 · Panduan Windows lewat VM Ubuntu — bukti

Panduan: `deploy/README.md` → "Bagian 3 · Server Windows (lewat VM Ubuntu)".

**Status: sebagian teruji otomatis, langkah host Windows menunggu uji manual.** TC-INS-01 penuh
membutuhkan host Windows dengan Hyper-V (atau VMware). Langkah di dalam VM sudah diuji di VM
Ubuntu sungguhan (lihat "Uji otomatis" di bawah); langkah di host Windows dijalankan pemilik atau
tim TI lalu hasil dan screenshot-nya disimpan di folder ini.

## TC-INS-01 · Instal di VM Hyper-V mengikuti panduan; reboot host

Catat dulu: versi Windows host, CPU/RAM host, versi rilis PanduArah (`release.env`), dan mode
jaringan (bridge atau NAT).

| # | Langkah (bagian panduan) | Hasil yang diharapkan | Bukti |
| --- | --- | --- | --- |
| 1 | A: pasang Hyper-V, switch, VM generasi 2 4 vCPU/8 GB/80 GB, `AutomaticStartAction Start` | `Get-VM PanduArah` menunjukkan VM berjalan dengan setelan itu | `01-get-vm.png` |
| 2 | B: pasang Ubuntu 24.04, IP tetap, `lvextend`, `timedatectl` | `df -h /` ±75 GB, jam tersinkron | `02-ubuntu.png` |
| 3 | Bagian 2: ekstrak arsip rilis, `install.sh` | "Instalasi versi … selesai", health check lulus | `03-install.png` |
| 4 | C: jaringan (bridge + `ufw`, atau NAT + firewall Windows) dan DNS | Dari PC lain di jaringan kantor, Visitor dan Admin terbuka lewat domainnya | `04-visitor-dari-pc-kantor.png` |
| 5 | Aktivasi lisensi dan Super Admin pertama | Admin masuk | `05-admin.png` |
| 6 | D: restart host Windows, tunggu 3–5 menit tanpa menyentuh VM | VM menyala sendiri; Visitor terbuka lagi dari PC lain | `06-setelah-reboot-host.png` |
| 7 | E: `backup.sh` lalu salin ke share; `Export-VM` atau `wbadmin` | Folder backup ada di share; ekspor VM selesai | `07-backup.png` |

Hasil: — (diisi setelah uji)

## Uji otomatis di VM Ubuntu (QEMU/KVM, CI)

`deploy/test/uji-vm/run.sh` lewat workflow `.github/workflows/uji-vm.yml` (manual, atau saat uji VM
berubah). Paket rilis dibangun dari commit dengan `--save`, lalu dipasang di VM Ubuntu Server 24.04
(image cloud resmi, 4 vCPU, 8 GB, disk 80 GB) di runner GitHub. Host runner berperan sebagai "PC
lain di jaringan kantor" (port 80/443 diteruskan ke VM, nama domain lewat `--resolve`) dan sebagai
NAS (Samba SMB3). Log per langkah ada di artefak `uji-vm` run tersebut.

**Hasil 2026-12-25: lulus**, 10/10 langkah OK, paket `2026.12.0-vm.3` dari commit `e8ef586`
([run 51744249923](https://github.com/devaldicaliesta/indoor-map/actions/runs/51744249923)).
Waktu di VM dengan KVM: `install.sh` ±2 menit, reboot sampai SSH kembali ±23 detik, layanan sehat
sebelum pemeriksaan pertama setelah reboot. Run pertama gagal karena user VM `admin` bentrok dengan
grup bawaan Ubuntu (diperbaiki: user `teknisi`).

| # di atas | Yang diuji otomatis | Yang tetap manual |
| --- | --- | --- |
| 1 | — | Seluruhnya (Hyper-V/VMware di host Windows) |
| 2 | IP tetap lewat netplan bertahan setelah reboot, `apt full-upgrade`, `df -h /` ≥ 70 GB, `timedatectl` "synchronized: yes", SSH | `lvextend` (image cloud tanpa LVM), `linux-cloud-tools-virtual`/`open-vm-tools` |
| 3 | `get.docker.com`, `sha256sum -c`, ekstrak ke `/opt/panduarah`, `install.sh` tanpa terminal (TLS `internal`) sampai health check | — |
| 4 | `ufw` (mode bridge) aktif; Admin, Visitor, API terbuka lewat HTTPS dari host | DNS kantor, mode NAT + firewall Windows, PC lain sungguhan |
| 5 | — | Aktivasi lisensi dan Super Admin (sudah diuji di T-511 dan E2E, tidak di VM ini) |
| 6 | Reboot VM (`boot_id` berganti): Docker `enabled`, semua layanan kembali sendiri, Admin/Visitor/API terbuka lagi | Restart host Windows dan autostart VM |
| 7 | `backup.sh`, mount CIFS lewat `/etc/fstab` dengan berkas kredensial 600, `rsync` ke share; backup lengkap (database, Storage, `.env`, `complete`) ada di share | Backup VM (`Export-VM`/`wbadmin`) |

