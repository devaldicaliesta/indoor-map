#!/usr/bin/env bash
# Menyiapkan runner GitHub untuk uji VM: ruang disk, /dev/kvm, QEMU, dan alat bantu host.
# images.tar (aplikasi + Supabase) beberapa GB ditambah disk VM, jadi SDK bawaan runner dihapus bila
# ruang kosong kurang. /dev/kvm ada di runner Linux tetapi hanya untuk root; tanpa KVM, instalasi di
# VM tidak selesai dalam batas waktu.
set -euo pipefail

df -h /
free_gb=$(df --output=avail -BG / | tail -1 | tr -dc 0-9)
if [ "$free_gb" -lt "${MIN_FREE_GB:-45}" ]; then
  sudo rm -rf /usr/share/dotnet /usr/local/lib/android /opt/ghc /opt/hostedtoolcache/CodeQL
  docker image prune -af >/dev/null
  df -h /
fi
echo 'KERNEL=="kvm", GROUP="kvm", MODE="0666", OPTIONS+="static_node=kvm"' |
  sudo tee /etc/udev/rules.d/99-kvm4all.rules >/dev/null
sudo udevadm control --reload-rules
sudo udevadm trigger --name-match=kvm
ls -l /dev/kvm
sudo apt-get update -q
sudo apt-get install -y -q --no-install-recommends qemu-system-x86 qemu-utils cloud-image-utils \
  samba smbclient openssh-client curl jq apache2-utils
