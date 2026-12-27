#!/usr/bin/env bash
# Registry privat pengganti registry vendor, di host (TLS dari CA uji, wajib login):
#   sudo -E deploy/test/uji-vm/registry-lokal.sh <folder>
# Isi image di <folder>/data (bertahan antar-job), sertifikat dan akun baru setiap kali dijalankan.
# Kredensial ditulis ke <folder>/akun (izin 600): baris 1 nama pengguna, baris 2 password.
set -euo pipefail

dir=${1:?Pemakaian: registry-lokal.sh <folder>}
. "$(dirname "$0")/lib.sh"
require_root
REGISTRY_IMAGE=registry:3.1.5
name=${REGISTRY_HOST%%:*}

mkdir -p "$dir/data" "$dir/tls" "$dir/auth"
dir=$(cd "$dir" && pwd)
openssl req -x509 -newkey rsa:2048 -nodes -days 30 -subj '/CN=CA Registry Uji PanduArah' \
  -keyout "$dir/tls/ca.key" -out "$dir/tls/ca.crt" 2>/dev/null
openssl req -newkey rsa:2048 -nodes -subj "/CN=$name" -keyout "$dir/tls/registry.key" \
  -out "$dir/tls/registry.csr" 2>/dev/null
openssl x509 -req -in "$dir/tls/registry.csr" -CA "$dir/tls/ca.crt" -CAkey "$dir/tls/ca.key" \
  -CAcreateserial -days 30 -extfile <(printf 'subjectAltName=DNS:%s,IP:10.0.2.2,IP:127.0.0.1' "$name") \
  -out "$dir/tls/registry.crt" 2>/dev/null

password=$(random_password)
htpasswd -nbB klien-uji "$password" >"$dir/auth/htpasswd"
(umask 077 && printf 'klien-uji\n%s\n' "$password" >"$dir/akun")

docker rm -f registry-uji >/dev/null 2>&1 || true
docker run -d --name registry-uji -p 127.0.0.1:5000:5000 \
  -v "$dir/data:/var/lib/registry" -v "$dir/tls:/tls:ro" -v "$dir/auth:/auth:ro" \
  -e REGISTRY_HTTP_TLS_CERTIFICATE=/tls/registry.crt -e REGISTRY_HTTP_TLS_KEY=/tls/registry.key \
  -e REGISTRY_AUTH=htpasswd -e REGISTRY_AUTH_HTPASSWD_REALM=PanduArah \
  -e REGISTRY_AUTH_HTPASSWD_PATH=/auth/htpasswd "$REGISTRY_IMAGE" >/dev/null

mkdir -p "/etc/docker/certs.d/$REGISTRY_HOST"
cp "$dir/tls/ca.crt" "/etc/docker/certs.d/$REGISTRY_HOST/ca.crt"
grep -q "$name" /etc/hosts || echo "127.0.0.1 $name" >>/etc/hosts

for _ in $(seq 30); do
  status=$(curl -s --cacert "$dir/tls/ca.crt" -o /dev/null -w '%{http_code}' "https://$REGISTRY_HOST/v2/" || true)
  [ "$status" = 401 ] && break
  sleep 1
done
[ "$status" = 401 ] || { docker logs registry-uji >&2; echo "Registry uji tidak menjawab 401 ($status)." >&2; exit 1; }
status=$(curl -s --cacert "$dir/tls/ca.crt" -u "klien-uji:$password" -o /dev/null -w '%{http_code}' "https://$REGISTRY_HOST/v2/")
[ "$status" = 200 ] || { echo "Akun registry uji ditolak ($status)." >&2; exit 1; }
say "Registry $REGISTRY_IMAGE menyala di https://$REGISTRY_HOST (TLS, wajib login)"
