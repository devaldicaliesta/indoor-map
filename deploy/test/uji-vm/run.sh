#!/usr/bin/env bash
# Uji panduan "Bagian 3 · Server Windows (lewat VM Ubuntu)" di VM sungguhan (vendor, tidak ikut paket klien):
#   sudo -E deploy/test/uji-vm/run.sh <panduarah-<versi>.tar.gz>
# VM Ubuntu Server 24.04 (image cloud resmi) berjalan di QEMU/KVM, bukan Hyper-V/VMware: langkah di
# dalam VM (B, Bagian 2, C bridge + ufw, D, E backup ke share CIFS) diuji persis seperti panduan,
# sedangkan langkah di host Windows tetap uji manual. Host berperan sebagai "PC lain di jaringan
# kantor" (port 80/443 diteruskan ke VM) dan sebagai NAS (Samba). Hasil di $OUT (bawaan out/).
# Butuh: /dev/kvm, qemu-system-x86_64, qemu-img, cloud-localds, smbd, ssh, curl.
set -euo pipefail

say() { printf '\033[1m==>\033[0m %s\n' "$*"; }
die() { printf '\033[31mGAGAL:\033[0m %s\n' "$*" >&2; result GAGAL "$*"; exit 1; }

archive=${1:-}
[ -f "$archive" ] || { echo "Pemakaian: sudo -E $0 <panduarah-<versi>.tar.gz>" >&2; exit 2; }
[ "$(id -u)" -eq 0 ] || { echo "Jalankan sebagai root (port 80/443 dan Samba)." >&2; exit 2; }
archive=$(cd "$(dirname "$archive")" && pwd)/$(basename "$archive")
here=$(cd "$(dirname "$0")" && pwd)
OUT=${OUT:-$here/out}
WORK=${WORK:-/var/tmp/uji-vm}
IMAGE_URL=https://cloud-images.ubuntu.com/noble/current
IMAGE=noble-server-cloudimg-amd64.img
VM_IP=10.0.2.15
DOMAINS="admin.panduarah.test peta.panduarah.test api.panduarah.test"
SHARE=/srv/backup-panduarah
mkdir -p "$OUT" "$WORK"
: >"$OUT/hasil.md"

result() { printf '| %s | %s |\n' "$1" "$2" >>"$OUT/hasil.md"; }

cleanup() {
  [ -f "$WORK/qemu.pid" ] && kill "$(cat "$WORK/qemu.pid")" 2>/dev/null || true
  systemctl stop smbd 2>/dev/null || true
  # Dijalankan sebagai root; artefak CI dibaca oleh pengguna runner.
  chmod -R a+rX "$OUT"
}
trap cleanup EXIT

vm() {
  ssh -p 2222 -i "$WORK/key" -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null \
    -o LogLevel=ERROR -o ConnectTimeout=10 -o ServerAliveInterval=15 teknisi@127.0.0.1 "$@"
}

# Langkah di VM dicatat lengkap: berkas ini yang dibaca sebagai bukti.
step() {
  local name=$1 log="$OUT/$1.log"
  shift
  say "$name"
  if vm "set -euo pipefail; $*" >"$log" 2>&1; then
    result OK "$name"
  else
    tail -40 "$log" >&2
    die "$name (lihat $name.log)"
  fi
}

wait_ssh() {
  local i
  for i in $(seq 120); do
    vm true 2>/dev/null && return 0
    sleep 5
  done
  tail -40 "$OUT/serial.log" >&2 || true
  die "SSH ke VM tidak tersambung dalam 10 menit"
}

# Dari host, seperti PC lain: nama domain menuju alamat yang diteruskan ke VM.
check_https() {
  local label=$1 i ok
  : >"$OUT/$label.txt"
  for i in $(seq 60); do
    ok=true
    for pair in 'admin.panduarah.test|<title>Admin · PanduArah</title>' \
      'peta.panduarah.test|<title>PanduArah</title>' \
      'api.panduarah.test/auth/v1/health|"name":"GoTrue"'; do
      url=https://${pair%%|*} host=${pair%%[|/]*}
      curl -fsSk --max-time 15 --resolve "$host:443:127.0.0.1" "$url" | grep -q "${pair#*|}" || ok=false
    done
    $ok && break
    sleep 5
  done
  for pair in admin.panduarah.test peta.panduarah.test api.panduarah.test/auth/v1/health; do
    host=${pair%%/*}
    printf '%s -> ' "https://$pair" >>"$OUT/$label.txt"
    curl -sk --max-time 15 --resolve "$host:443:127.0.0.1" -o /dev/null -w '%{http_code}\n' \
      "https://$pair" >>"$OUT/$label.txt" || echo gagal >>"$OUT/$label.txt"
  done
  $ok || die "$label: Admin/Visitor/API tidak terbuka dari host"
  result OK "$label: Admin, Visitor, API terbuka dari host lewat HTTPS"
}

start_samba() {
  say "Share CIFS di host (pengganti NAS kantor)"
  mkdir -p "$SHARE"
  chmod 700 "$SHARE"
  id panduarah >/dev/null 2>&1 || useradd -M -s /usr/sbin/nologin panduarah
  chown panduarah "$SHARE"
  smb_password=$(openssl rand -hex 16)
  printf '%s\n%s\n' "$smb_password" "$smb_password" | smbpasswd -s -a panduarah >/dev/null
  cat >/etc/samba/smb.conf <<EOF
[global]
  server min protocol = SMB3
  map to guest = never
[backup]
  path = $SHARE
  valid users = panduarah
  read only = no
EOF
  systemctl restart smbd
}

start_vm() {
  say "Menyiapkan VM Ubuntu 24.04 (4 vCPU, 8 GB, disk 80 GB)"
  cd "$WORK"
  [ -f "$IMAGE" ] || curl -fsSLo "$IMAGE" "$IMAGE_URL/$IMAGE"
  curl -fsSL "$IMAGE_URL/SHA256SUMS" | grep " \*$IMAGE\$" | sha256sum -c - >/dev/null ||
    die "Checksum image Ubuntu tidak cocok"
  rm -f disk.qcow2 key key.pub
  qemu-img create -q -f qcow2 -b "$IMAGE" -F qcow2 disk.qcow2 80G
  ssh-keygen -q -t ed25519 -N '' -f key
  cat >user-data <<EOF
#cloud-config
hostname: panduarah
users:
  - name: teknisi
    sudo: ALL=(ALL) NOPASSWD:ALL
    shell: /bin/bash
    ssh_authorized_keys: [$(cat key.pub)]
EOF
  # Langkah B2: IP tetap lewat netplan (di QEMU user network gateway 10.0.2.2, DNS 10.0.2.3).
  cat >network-config <<EOF
version: 2
ethernets:
  lan:
    match: {macaddress: "52:54:00:12:34:56"}
    set-name: lan
    addresses: [$VM_IP/24]
    routes: [{to: default, via: 10.0.2.2}]
    nameservers: {addresses: [10.0.2.3]}
EOF
  cloud-localds -N network-config seed.img user-data
  qemu-system-x86_64 -enable-kvm -cpu host -smp 4 -m 8192 -name panduarah \
    -drive file=disk.qcow2,if=virtio -drive file=seed.img,if=virtio,format=raw \
    -netdev "user,id=n0,net=10.0.2.0/24,hostfwd=tcp:127.0.0.1:2222-:22,hostfwd=tcp:127.0.0.1:80-:80,hostfwd=tcp:127.0.0.1:443-:443" \
    -device virtio-net-pci,netdev=n0,mac=52:54:00:12:34:56 \
    -display none -serial "file:$OUT/serial.log" -daemonize -pidfile "$WORK/qemu.pid"
  cd - >/dev/null
  wait_ssh
  vm 'cloud-init status --wait' >/dev/null || true
  result OK "VM menyala, SSH tersambung"
}

printf '| Hasil | Langkah |\n| --- | --- |\n' >"$OUT/hasil.md"
{
  echo "Paket: $(basename "$archive")"
  echo "Host: $(uname -srm), $(nproc) CPU, $(free -g | awk '/Mem:/{print $2}') GB RAM"
  qemu-system-x86_64 --version | head -1
} >"$OUT/lingkungan.txt"

start_samba
start_vm

apt='sudo DEBIAN_FRONTEND=noninteractive apt-get -o DPkg::Lock::Timeout=600 -y'
step 01-ubuntu "
  cat /etc/os-release | grep PRETTY_NAME
  $apt update && $apt full-upgrade
  # Image cloud tidak memakai LVM: partisi root sudah diperbesar otomatis ke seluruh disk,
  # jadi lvextend panduan diganti pemeriksaan ukurannya saja.
  df -h /
  test \$(df --output=size -BG / | tail -1 | tr -dc 0-9) -ge 70
  for i in \$(seq 36); do timedatectl show -p NTPSynchronized --value | grep -qx yes && break; sleep 5; done
  timedatectl
  timedatectl show -p NTPSynchronized --value | grep -qx yes
  sudo systemctl enable --now ssh
  ip -4 addr show lan
  ip -4 addr show lan | grep -q 'inet $VM_IP/'"

step 02-docker "curl -fsSL https://get.docker.com | sudo sh && docker --version && sudo docker compose version"

say "Menyalin $(basename "$archive") ke VM"
scp -q -P 2222 -i "$WORK/key" -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null \
  -o LogLevel=ERROR "$archive" "$archive.sha256" teknisi@127.0.0.1:/home/teknisi/
pkg=$(basename "$archive")
step 03-install "
  cd /home/teknisi && sha256sum -c $pkg.sha256
  sudo mkdir -p /opt/panduarah
  sudo tar -xzf $pkg -C /opt/panduarah --strip-components=1 && rm $pkg
  echo '127.0.0.1 $DOMAINS' | sudo tee -a /etc/hosts >/dev/null
  sudo ADMIN_DOMAIN=admin.panduarah.test VISITOR_DOMAIN=peta.panduarah.test \
    API_DOMAIN=api.panduarah.test TLS_MODE=internal LICENSE_VENDOR_URL= \
    /opt/panduarah/install.sh </dev/null"

step 04-ufw "
  sudo ufw allow OpenSSH && sudo ufw allow 80,443/tcp && sudo ufw --force enable
  sudo ufw status verbose"
check_https 05-akses-dari-host

say "Reboot VM (pengganti restart host: VM dinyalakan ulang tanpa menyentuh layanan)"
boot_before=$(vm cat /proc/sys/kernel/random/boot_id)
vm 'sudo systemctl reboot' || true
# SSH lama bisa masih menjawab sesaat setelah perintah reboot: tunggu sampai boot_id berganti.
for _ in $(seq 120); do
  boot_after=$(vm cat /proc/sys/kernel/random/boot_id 2>/dev/null || true)
  [ -n "$boot_after" ] && [ "$boot_after" != "$boot_before" ] && break
  sleep 5
done
[ -n "$boot_after" ] && [ "$boot_after" != "$boot_before" ] || die "VM tidak reboot dalam 10 menit"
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
say "Uji VM lulus."
cat "$OUT/hasil.md"
