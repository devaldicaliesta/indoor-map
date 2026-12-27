# T-521 · Panduan Windows lewat VM Ubuntu — bukti

Panduan: `deploy/README.md` → "Bagian 3 · Server Windows (lewat VM Ubuntu)".

**Status: langkah TC-INS-01 lulus di Hyper-V Windows Server 2025 di runner GitHub (jaringan NAT),
kecuali restart host sungguhan.** Jaringan bridge dan VMware juga belum diuji (lihat di bawah).

## TC-INS-01 · Hasil 2026-12-27 di Hyper-V

[Run 52125878339](https://github.com/devaldicaliesta/indoor-map/actions/runs/52125878339), PR #217 commit
`8f7c8774`, workflow `.github/workflows/uji-hyperv.yml`, skrip `deploy/test/windows/uji-hyperv.ps1`.
Perintah untuk VM, jaringan, penyiapan Ubuntu, firewall, salinan ke share, ekspor, dan impor diambil
langsung dari blok kode panduan; hanya nama switch, path, dan alamat share yang disesuaikan. Perintah
`install.sh` dan `wbadmin` ditulis di skrip uji.

| | |
| --- | --- |
| Host | Windows Server 2025 Datacenter build 26100.34034 (VM runner, nested virtualization), 4 vCPU, 16 GB |
| VM | Generasi 2, 4 vCPU, 8 GB tetap, disk 80 GB, Secure Boot templat UEFI CA |
| Ubuntu | Server 24.04.5 LTS dari ISO resmi, tata letak LVM bawaan |
| Jaringan | NAT + penerusan port, IP tetap `192.168.100.10` |
| Paket PanduArah | `2026.12.0-hyperv.13` |
| Hasil lengkap | [hasil-hyperv-2025.md](hasil-hyperv-2025.md) |

| # | Langkah (bagian panduan) | Hasil |
| --- | --- | --- |
| 1 | A: Hyper-V, switch, VM | **Lulus.** Switch NAT dengan penerusan port 80/443; VM berjalan dengan setelan di atas, `AutomaticStartAction Start`, `AutomaticStopAction ShutDown` |
| 2 | B: pasang Ubuntu, `lvextend`, jam | **Lulus.** Terpasang dari ISO dalam 6 menit dan menyala dari disk ([layar VM](02-ubuntu-terpasang.png)); root 76 GB; jam tersinkron NTP |
| 3 | Bagian 2: `install.sh` | **Lulus.** "Instalasi versi … selesai" |
| 4 | C: akses dari jaringan (mode NAT) | **Lulus.** Admin, Visitor, dan API menjawab 200 lewat HTTPS dari VM lain di switch terpisah, lewat IP host, dengan sertifikat root terpasang |
| 5 | Aktivasi lisensi, Super Admin pertama | **Lulus.** Lewat Edge di host; venue demo diterbitkan dan [petanya tampil](05-visitor.png) |
| 6 | D: menyala otomatis | **Sebagian.** Restart host tidak bisa diuji di runner. Pengganti: VM dimatikan rapi dari host, layanan Hyper-V (`vmms`) dimulai ulang, VM menyala sendiri setelah 60 detik, dan layanan terbuka lagi |
| 7 | E: `backup.sh` ke share Windows | **Lulus.** Folder backup lengkap ada di share SMB |
| 7 | E: `Export-VM`, lalu `Import-VM` | **Lulus.** VM tetap menyala selama ekspor. VM lama dimatikan, VM hasil impor melayani [peta yang sama](08-visitor-dari-vm-pulih.png) |
| 7 | E: `wbadmin` | **Lulus.** "The backup operation successfully completed". Pemulihan dari hasil `wbadmin` tidak diuji |
| + | Integrasi Hyper-V (`linux-cloud-tools-virtual`) | **Lulus.** Hyper-V membaca alamat IP VM; checkpoint Production berhasil |

Cara mengisi installer Ubuntu berbeda dari panduan: jawaban layar installer (alamat IP, LVM,
OpenSSH) diberikan lewat berkas otomatis di disk kedua, bukan diketik.

## Yang diperbaiki di panduan karena uji ini

- **Ekspor VM.** `Export-VM` tanpa pilihan tambahan ikut menyimpan isi memori VM. VM hasil impornya
  menyala tetapi tidak tersambung ke jaringan sampai dimatikan dan dinyalakan lagi (terlihat di
  [run 52104111459](https://github.com/devaldicaliesta/indoor-map/actions/runs/52104111459), sebabnya
  dipastikan di [run 52122720850](https://github.com/devaldicaliesta/indoor-map/actions/runs/52122720850)).
  Panduan sekarang memakai `-CaptureLiveState CaptureDataConsistentState`.
- **Pemulihan VM.** Langkah `Import-VM` sebelumnya tidak ada di panduan. Sekarang ada dan diuji.
- **Firewall Windows.** Port yang diteruskan NAT Hyper-V tetap terbuka tanpa aturan firewall, juga di
  jaringan Public. Panduan sekarang memperingatkan bahwa Firewall Windows tidak membatasi akses ke VM.
- **Mode NAT.** Switch harus dibuat sebelum VM, dan tidak punya DHCP: alamat IP diisi di installer.
- `wbadmin` membutuhkan fitur Windows Server Backup, dan nama berkas ISO memuat nomor rilis kecil.

## Yang belum teruji

- **Restart host Windows.** Host runner tidak bisa di-restart. Penggantinya: VM dimatikan, layanan
  Hyper-V (`vmms`) dimulai ulang, lalu VM menyala sendiri.
- **Jaringan bridge (switch External).** Memindahkan kartu jaringan runner ke switch akan memutus
  runner dari GitHub. Langkah `ufw` untuk mode ini sudah diuji di QEMU (di bawah).
- **VMware** (ESXi dan Workstation): tidak tersedia di runner.
- PC Windows kantor, DNS kantor, dan NAS sungguhan. PC uji adalah VM Ubuntu kecil dengan `curl` di
  switch terpisah, Edge berjalan di host dan membuka IP VM langsung, dan share SMB berada di host
  yang sama.
- Hyper-V di Windows Server 2019/2022 dan Windows 10/11.

## Menjalankan ulang

Actions → **Uji Hyper-V** → *Run workflow* (±40 menit). Log tiap langkah dan gambar layar VM ada di
artefak `uji-hyperv`.

Uji manual yang tersisa: di host Hyper-V atau VMware kantor, setelah instalasi, restart host,
tunggu 3–5 menit tanpa menyentuh VM, lalu buka Visitor dari PC lain. Catat versi Windows, mode
jaringan, dan versi rilis.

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

| # di atas | Yang diuji otomatis | Tidak dicakup uji QEMU |
| --- | --- | --- |
| 1 | — | Seluruhnya (Hyper-V/VMware di host Windows) |
| 2 | IP tetap lewat netplan bertahan setelah reboot, `apt full-upgrade`, `df -h /` ≥ 70 GB, `timedatectl` "synchronized: yes", SSH | `lvextend` (image cloud tanpa LVM), `linux-cloud-tools-virtual`/`open-vm-tools` |
| 3 | `get.docker.com`, `sha256sum -c`, ekstrak ke `/opt/panduarah`, `install.sh` tanpa terminal (TLS `internal`) sampai health check | — |
| 4 | `ufw` (mode bridge) aktif; Admin, Visitor, API terbuka lewat HTTPS dari host | DNS kantor, mode NAT + firewall Windows, PC lain sungguhan |
| 5 | — | Aktivasi lisensi dan Super Admin (sudah diuji di T-511 dan E2E, tidak di VM ini) |
| 6 | Reboot VM (`boot_id` berganti): Docker `enabled`, semua layanan kembali sendiri, Admin/Visitor/API terbuka lagi | Restart host Windows dan autostart VM |
| 7 | `backup.sh`, mount CIFS lewat `/etc/fstab` dengan berkas kredensial 600, `rsync` ke share; backup lengkap (database, Storage, `.env`, `complete`) ada di share | Backup VM (`Export-VM`/`wbadmin`) |

