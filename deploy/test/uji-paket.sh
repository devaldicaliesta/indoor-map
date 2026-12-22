#!/usr/bin/env bash
# Uji paket instalasi (vendor, tidak ikut paket klien): deploy/test/uji-paket.sh <panduarah-<versi>.tar.gz>
# Arsip (dibangun dengan --save) dipasang dengan install.sh di server klien tiruan (Docker-in-Docker,
# deploy/test/server-klien) tanpa unduhan apa pun, lalu Admin, Visitor, dan API diperiksa lewat HTTPS.
# Container uji dihapus setelah selesai, berhasil atau gagal. UJI_SERVER_IMAGE memakai image server
# tiruan lain (harus Docker-in-Docker dengan bash, curl, dan openssl).
set -euo pipefail

say() { printf '\033[1m==>\033[0m %s\n' "$*"; }
die() { printf '\033[31mGAGAL:\033[0m %s\n' "$*" >&2; exit 1; }

archive=${1:-}
[ -f "$archive" ] || die "Pemakaian: deploy/test/uji-paket.sh <panduarah-<versi>.tar.gz>"
archive=$(cd "$(dirname "$archive")" && pwd)/$(basename "$archive")
here=$(cd "$(dirname "$0")" && pwd)
name="panduarah-uji-paket-$$"
domains="admin.panduarah.test peta.panduarah.test api.panduarah.test"

cleanup() { docker rm -f -v "$name" >/dev/null 2>&1 || true; }
trap cleanup EXIT

say "Menyiapkan server klien tiruan"
image=${UJI_SERVER_IMAGE:-}
if [ -z "$image" ]; then
  image=panduarah-uji/server-klien
  docker build -q -t "$image" "$here/server-klien" >/dev/null
fi
docker run -d --privileged --name "$name" "$image" >/dev/null
for _ in $(seq 60); do
  docker exec "$name" docker info >/dev/null 2>&1 && break
  sleep 2
done
docker exec "$name" docker info >/dev/null 2>&1 || die "Docker di server tiruan tidak menyala."

say "Memasang $(basename "$archive")"
docker cp "$archive" "$name:/opt/paket.tar.gz"
started=$SECONDS
docker exec "$name" sh -c "echo '127.0.0.1 $domains' >>/etc/hosts && mkdir -p /opt/rilis &&
  tar xzf /opt/paket.tar.gz -C /opt/rilis && rm /opt/paket.tar.gz && mkdir -p /etc/cron.d"
# Tanpa terminal: install.sh membaca isian dari variabel lingkungan.
docker exec -e ADMIN_DOMAIN=admin.panduarah.test -e VISITOR_DOMAIN=peta.panduarah.test \
  -e API_DOMAIN=api.panduarah.test -e TLS_MODE=internal -e LICENSE_VENDOR_URL= "$name" \
  sh -c 'cd /opt/rilis/panduarah-* && ./install.sh </dev/null' ||
  die "install.sh gagal."
say "install.sh selesai dalam $((SECONDS - started)) detik"

check() {
  local url=$1 expect=$2 body
  body=$(docker exec "$name" curl -fsSk --max-time 20 "$url") || die "$url tidak bisa dibuka."
  printf '%s' "$body" | grep -q "$expect" || die "$url tidak memuat '$expect'."
  say "OK $url"
}
check https://admin.panduarah.test/ '<title>Admin · PanduArah</title>'
check https://peta.panduarah.test/ '<title>PanduArah</title>'
check https://api.panduarah.test/auth/v1/health '"name":"GoTrue"'

# Tujuan balik login (undangan, SSO): token palsu cukup, GoTrue tetap mengalihkan ke alamat yang
# diizinkan atau, bila tidak diizinkan, ke Admin.
check_return() {
  local target=$1 expect=$2 location
  location=$(docker exec "$name" curl -sk --max-time 20 -o /dev/null -w '%{redirect_url}' -G \
    --data-urlencode "redirect_to=$target" \
    'https://api.panduarah.test/auth/v1/verify?token=palsu&type=recovery')
  case $location in
    "$expect"*) say "OK tujuan balik $target" ;;
    *) die "Tujuan balik $target diarahkan ke '$location', bukan '$expect'." ;;
  esac
}
check_return 'https://admin.panduarah.test/reset-password' https://admin.panduarah.test/reset-password
check_return 'https://peta.panduarah.test/v/lobi?o=L1' 'https://peta.panduarah.test/v/lobi?o=L1'
check_return 'https://peta.panduarah.test/ip/IP-1' https://admin.panduarah.test
check_return 'https://lain.test/v/lobi' https://admin.panduarah.test
say "Uji paket lulus."
