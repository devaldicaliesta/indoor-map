#!/usr/bin/env bash
# Uji panduan "Bagian 3 · Server Windows (lewat VM Ubuntu)" di VM sungguhan (vendor, tidak ikut paket klien):
#   sudo -E deploy/test/uji-vm/run.sh <panduarah-<versi>.tar.gz>
# VM Ubuntu Server 24.04 (image cloud resmi) berjalan di QEMU/KVM, bukan Hyper-V/VMware: langkah di
# dalam VM (B, Bagian 2, C bridge + ufw, D, E backup ke share CIFS) diuji persis seperti panduan,
# sedangkan langkah di host Windows tetap uji manual. Host berperan sebagai "PC lain di jaringan
# kantor" (port 80/443 diteruskan ke VM) dan sebagai NAS (Samba). Hasil di $OUT (bawaan out/).
# Butuh: /dev/kvm, qemu-system-x86_64, qemu-img, cloud-localds, smbd, ssh, curl.
set -euo pipefail

archive=${1:-}
[ -f "$archive" ] || { echo "Pemakaian: sudo -E $0 <panduarah-<versi>.tar.gz>" >&2; exit 2; }
. "$(dirname "$0")/lib.sh"
require_root
archive=$(absolute "$archive")
SHARE=/srv/backup-panduarah

start_samba() {
  say "Share CIFS di host (pengganti NAS kantor)"
  mkdir -p "$SHARE"
  chmod 700 "$SHARE"
  id panduarah >/dev/null 2>&1 || useradd -M -s /usr/sbin/nologin panduarah
  chown panduarah "$SHARE"
  smb_password=$(random_password)
  printf '%s\n%s\n' "$smb_password" "$smb_password" | smbpasswd -s -a panduarah >/dev/null
  cat >/etc/samba/smb.conf <<CONF
[global]
  server min protocol = SMB3
  map to guest = never
[backup]
  path = $SHARE
  valid users = panduarah
  read only = no
CONF
  systemctl restart smbd
}

start_report "$(basename "$archive")"
start_samba
start_vm
install_ubuntu_and_docker

say "Menyalin $(basename "$archive") ke VM"
copy_to_vm "$archive" "$archive.sha256"
step 03-install "$(extract_package "$archive") $(run_installer)"

step 04-ufw "
  sudo ufw allow OpenSSH && sudo ufw allow 80,443/tcp && sudo ufw --force enable
  sudo ufw status verbose"
check_https 05-akses-dari-host

say "Reboot VM (pengganti restart host: VM dinyalakan ulang tanpa menyentuh layanan)"
reboot_vm
step 06-setelah-reboot "
  uptime
  systemctl is-enabled docker
  ip -4 addr show lan | grep -q 'inet $VM_IP/'
  sudo ufw status | grep -q 'Status: active'
  cd /opt/panduarah && sudo docker compose --env-file .env ps --format '{{.Service}} {{.Status}}'"
check_https 07-akses-setelah-reboot

step 08-backup "
  sudo /opt/panduarah/backup.sh
  $apt install cifs-utils rsync
  sudo mkdir -p /mnt/backup-panduarah
  printf 'username=panduarah\npassword=$smb_password\n' | sudo tee /root/.smb-panduarah >/dev/null
  sudo chmod 600 /root/.smb-panduarah
  echo '//10.0.2.2/backup /mnt/backup-panduarah cifs credentials=/root/.smb-panduarah,uid=0,gid=0,file_mode=0600,dir_mode=0700 0 0' |
    sudo tee -a /etc/fstab >/dev/null
  sudo systemctl daemon-reload && sudo mount -a
  sudo rsync -a --delete /opt/panduarah/backups/ /mnt/backup-panduarah/"
say "Memeriksa backup di share host"
find "$SHARE" -maxdepth 2 | sort >"$OUT/09-isi-share.txt"
ls "$SHARE"/20*/complete >/dev/null 2>&1 && ls "$SHARE"/20*/db/*.tar.gz >/dev/null 2>&1 ||
  die "Backup lengkap tidak ada di share"
result OK "09-isi-share: backup (database, Storage, .env, complete) ada di share CIFS host"

vm 'sudo journalctl -b -u docker --no-pager | tail -50' >"$OUT/docker-journal.log" 2>&1 || true
finish_report "Uji VM lulus."
