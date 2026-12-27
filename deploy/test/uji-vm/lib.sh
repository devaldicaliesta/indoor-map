# Fungsi bersama uji VM (di-source run.sh, registry.sh, terputus.sh, pemantauan.sh).
# VM Ubuntu Server 24.04 (image cloud resmi) di QEMU/KVM; port 22/80/443 VM diteruskan ke host.
# Hasil di $OUT (bawaan out/), berkas kerja di $WORK. step mencatat keluaran langkah di VM lengkap ke
# <nama>.log dan berhenti bila gagal; check mencatat hasil pemeriksaan lalu lanjut, dan
# finish_report gagal di akhir bila ada yang tidak lulus.
# - Image cloud tidak memakai LVM: partisi root sudah diperbesar otomatis, jadi lvextend di panduan
#   diganti pemeriksaan ukurannya saja.
# - IP tetap lewat netplan (langkah B2); di jaringan QEMU gateway dan host 10.0.2.2, DNS 10.0.2.3.
# - Browser dan pnpm dijalankan sebagai pengguna yang memanggil sudo (as_caller), bukan root.
# - Setelah perintah reboot, SSH lama masih bisa menjawab sesaat: ditunggu sampai boot_id berganti.
# shellcheck shell=bash disable=SC2034

here=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)
repo=$(cd "$here/../../.." && pwd)
export OUT=${OUT:-$here/out}
WORK=${WORK:-/var/tmp/uji-vm}
IMAGE_URL=https://cloud-images.ubuntu.com/noble/current
IMAGE=noble-server-cloudimg-amd64.img
VM_IP=10.0.2.15
DOMAINS="admin.panduarah.test peta.panduarah.test api.panduarah.test"
REGISTRY_HOST=registry.panduarah.test:5000
SSH_OPTIONS=(-i "$WORK/key" -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null
  -o LogLevel=ERROR -o ConnectTimeout=10 -o ServerAliveInterval=15)
apt='sudo DEBIAN_FRONTEND=noninteractive apt-get -o DPkg::Lock::Timeout=600 -y'
failures=0

say() { printf '\033[1m==>\033[0m %s\n' "$*"; }
result() { printf '| %s | %s |\n' "$1" "$2" >>"$OUT/hasil.md"; }
die() { printf '\033[31mGAGAL:\033[0m %s\n' "$*" >&2; result GAGAL "$*"; exit 1; }

require_root() {
  [ "$(id -u)" -eq 0 ] || { echo "Jalankan sebagai root (port 80/443, Docker, Samba)." >&2; exit 2; }
}

absolute() { printf '%s/%s' "$(cd "$(dirname "$1")" && pwd)" "$(basename "$1")"; }

start_report() {
  mkdir -p "$OUT" "$WORK"
  [ -z "${SUDO_USER:-}" ] || chown "$SUDO_USER" "$OUT"
  printf '| Hasil | Langkah |\n| --- | --- |\n' >"$OUT/hasil.md"
  {
    printf 'Paket: %s\n' "$*"
    echo "Commit: $(git -c safe.directory='*' -C "$repo" rev-parse HEAD)"
    echo "Host: $(uname -srm), $(nproc) CPU, $(free -g | awk '/Mem:/{print $2}') GB RAM"
    qemu-system-x86_64 --version | head -1
  } >"$OUT/lingkungan.txt"
  trap cleanup EXIT
}

finish_report() {
  cat "$OUT/hasil.md"
  [ "$failures" -eq 0 ] || { printf '\033[31m%s pemeriksaan gagal.\033[0m\n' "$failures" >&2; exit 1; }
  say "$1"
}

cleanup() {
  [ -f "$WORK/qemu.pid" ] && kill "$(cat "$WORK/qemu.pid")" 2>/dev/null || true
  systemctl stop smbd 2>/dev/null || true
  chmod -R a+rX "$OUT"
}

random_password() {
  local value
  value=$(openssl rand -hex 16)
  [ -z "${GITHUB_ACTIONS:-}" ] || echo "::add-mask::$value" >&2
  printf '%s' "$value"
}

as_caller() {
  if [ -n "${SUDO_USER:-}" ]; then sudo -E -u "$SUDO_USER" env "PATH=$PATH" "$@"; else "$@"; fi
}

admin() { as_caller node "$here/admin.mjs" "$@"; }

vm() { ssh -p 2222 "${SSH_OPTIONS[@]}" teknisi@127.0.0.1 "$@"; }
copy_to_vm() { scp -q -P 2222 "${SSH_OPTIONS[@]}" "$@" teknisi@127.0.0.1:/home/teknisi/; }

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

step_must_fail() {
  local name=$1 pattern=$2 log="$OUT/$1.log"
  shift 2
  say "$name"
  if vm "set -euo pipefail; $*" >"$log" 2>&1; then
    die "$name: perintah berhasil, padahal harus ditolak"
  fi
  grep -Eq "$pattern" "$log" || { tail -40 "$log" >&2; die "$name: gagal tanpa pesan '$pattern'"; }
  result OK "$name: ditolak"
}

check() {
  local label=$1
  shift
  if "$@"; then
    result OK "$label"
  else
    failures=$((failures + 1))
    result GAGAL "$label"
    printf '\033[31mGAGAL:\033[0m %s\n' "$label" >&2
  fi
}

same() {
  [ "$1" = "$2" ] || { diff <(printf '%s\n' "$1") <(printf '%s\n' "$2") >&2; return 1; }
}

wait_ssh() {
  for _ in $(seq 120); do
    vm true 2>/dev/null && return 0
    sleep 5
  done
  tail -40 "$OUT"/serial*.log >&2 || true
  die "SSH ke VM tidak tersambung dalam 10 menit"
}

check_https() {
  local label=$1 ok pair host url
  : >"$OUT/$label.txt"
  for _ in $(seq 60); do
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

run_qemu() {
  local restrict=$1 serial=$2
  qemu-system-x86_64 -enable-kvm -cpu host -smp 4 -m 8192 -name panduarah \
    -drive "file=$WORK/disk.qcow2,if=virtio" -drive "file=$WORK/seed.img,if=virtio,format=raw" \
    -netdev "user,id=n0,net=10.0.2.0/24,restrict=$restrict,hostfwd=tcp:127.0.0.1:2222-:22,hostfwd=tcp:127.0.0.1:80-:80,hostfwd=tcp:127.0.0.1:443-:443" \
    -device virtio-net-pci,netdev=n0,mac=52:54:00:12:34:56 \
    -display none -serial "file:$OUT/$serial.log" -daemonize -pidfile "$WORK/qemu.pid"
}

start_vm() {
  say "Menyiapkan VM Ubuntu 24.04 (4 vCPU, 8 GB, disk 80 GB)"
  [ -f "$WORK/$IMAGE" ] || curl -fsSLo "$WORK/$IMAGE" "$IMAGE_URL/$IMAGE"
  (cd "$WORK" && curl -fsSL "$IMAGE_URL/SHA256SUMS" | grep " \*$IMAGE\$" | sha256sum -c - >/dev/null) ||
    die "Checksum image Ubuntu tidak cocok"
  rm -f "$WORK/disk.qcow2" "$WORK/key" "$WORK/key.pub"
  qemu-img create -q -f qcow2 -b "$WORK/$IMAGE" -F qcow2 "$WORK/disk.qcow2" 80G
  ssh-keygen -q -t ed25519 -N '' -f "$WORK/key"
  cat >"$WORK/user-data" <<YAML
#cloud-config
hostname: panduarah
users:
  - name: teknisi
    sudo: ALL=(ALL) NOPASSWD:ALL
    shell: /bin/bash
    ssh_authorized_keys: [$(cat "$WORK/key.pub")]
YAML
  cat >"$WORK/network-config" <<YAML
version: 2
ethernets:
  lan:
    match: {macaddress: "52:54:00:12:34:56"}
    set-name: lan
    addresses: [$VM_IP/24]
    routes: [{to: default, via: 10.0.2.2}]
    nameservers: {addresses: [10.0.2.3]}
YAML
  cloud-localds -N "$WORK/network-config" "$WORK/seed.img" "$WORK/user-data"
  run_qemu off serial
  wait_ssh
  vm 'cloud-init status --wait' >/dev/null || true
  result OK "VM menyala, SSH tersambung"
}

stop_vm() {
  local pid
  pid=$(cat "$WORK/qemu.pid")
  vm 'sudo systemctl poweroff' || true
  for _ in $(seq 60); do
    kill -0 "$pid" 2>/dev/null || return 0
    sleep 2
  done
  die "VM tidak mati dalam 2 menit"
}

reboot_vm() {
  local before after=''
  before=$(vm cat /proc/sys/kernel/random/boot_id)
  vm 'sudo systemctl reboot' || true
  for _ in $(seq 120); do
    after=$(vm cat /proc/sys/kernel/random/boot_id 2>/dev/null || true)
    [ -n "$after" ] && [ "$after" != "$before" ] && return 0
    sleep 5
  done
  die "VM tidak reboot dalam 10 menit"
}

install_ubuntu_and_docker() {
  step 01-ubuntu "
    grep PRETTY_NAME /etc/os-release
    $apt update && $apt full-upgrade
    df -h /
    test \$(df --output=size -BG / | tail -1 | tr -dc 0-9) -ge 70
    for i in \$(seq 36); do timedatectl show -p NTPSynchronized --value | grep -qx yes && break; sleep 5; done
    timedatectl
    timedatectl show -p NTPSynchronized --value | grep -qx yes
    sudo systemctl enable --now ssh
    ip -4 addr show lan
    ip -4 addr show lan | grep -q 'inet $VM_IP/'"
  step 02-docker "curl -fsSL https://get.docker.com | sudo sh && docker --version && sudo docker compose version"
}

extract_package() {
  local file
  file=$(basename "$1")
  printf '%s' "
    cd /home/teknisi && sha256sum -c $file.sha256
    sudo mkdir -p /opt/panduarah
    sudo tar -xzf $file -C /opt/panduarah --strip-components=1 && rm $file
    grep -q admin.panduarah.test /etc/hosts || echo '127.0.0.1 $DOMAINS' | sudo tee -a /etc/hosts >/dev/null
  "
}

run_installer() {
  printf '%s' "
    sudo ADMIN_DOMAIN=admin.panduarah.test VISITOR_DOMAIN=peta.panduarah.test \
      API_DOMAIN=api.panduarah.test TLS_MODE=${1:-internal} LICENSE_VENDOR_URL= \
      /opt/panduarah/install.sh </dev/null
  "
}

archive_version() { basename "$1" .tar.gz | sed 's/^panduarah-//'; }

running_images() {
  vm "cd /opt/panduarah && sudo docker compose --env-file .env ps --format '{{.Service}} {{.Image}}'"
}

runs_version() {
  local prefix=$1 version=$2 images name
  images=$(running_images)
  for name in "web $prefix/web" "functions $prefix/functions" "cad $prefix/cad-converter"; do
    grep -qx "$name:$version" <<<"$images" || { printf '%s\n' "$images" >&2; return 1; }
  done
}

sql() {
  vm "sudo bash -c '. /opt/panduarah/lib.sh && load_env && psql_db -f -'" <<<"$1"
}

use_domains_on_host() {
  grep -q admin.panduarah.test /etc/hosts || echo "127.0.0.1 $DOMAINS" >>/etc/hosts
  export ADMIN_EMAIL=superadmin@rs-uji.example ADMIN_PASSWORD
  ADMIN_PASSWORD=$(random_password)
}

activate() {
  local key=$1 instance
  instance=$(sql 'select instance_id from public.installation')
  node "$repo/tools/license-cli/src/cli.ts" issue --key "$key" --client "RS Uji VM" --plan demo \
    --instance "$instance" --until "$(date -d '+1 year' +%F)" --venues 20 --buildings 40 --floors 120 \
    --info-points 40 --features 3d,info_point,cad_import,events --out "$WORK/lisensi.json" >/dev/null
  admin aktivasi "$WORK/lisensi.json" || die "Aktivasi lisensi dan Super Admin pertama gagal"
  result OK "Lisensi dipasang dari berkas dan Super Admin pertama masuk (browser di host)"
}
