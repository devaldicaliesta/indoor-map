#!/usr/bin/env bash
# Supabase CLI belum bisa menyalakan SAML di GoTrue lokal. Skrip ini membuat ulang kontainer auth
# lokal dengan konfigurasi yang sama persis (env, label, jaringan) ditambah GOTRUE_SAML_*, sehingga
# `supabase stop` tetap membersihkannya. Hanya untuk pengembangan dan test; paket instalasi
# menyalakan SAML lewat deploy/compose.yml.
set -euo pipefail
auth=${SSO_AUTH_CONTAINER:-supabase_auth_indoor-map}
work=${SSO_IDP_DIR:-/tmp/panduarah-sso-idp}
mkdir -p "$work"

if docker inspect "$auth" --format '{{range .Config.Env}}{{println .}}{{end}}' | grep -q '^GOTRUE_SAML_ENABLED=true$' &&
  [ "$(docker inspect "$auth" --format '{{.State.Health.Status}}')" = healthy ]; then
  echo "SAML sudah menyala di $auth"
  exit 0
fi

[ -f "$work/saml.key.b64" ] ||
  openssl genrsa 2048 2>/dev/null | openssl rsa -traditional -outform DER 2>/dev/null |
    base64 -w0 > "$work/saml.key.b64"

docker inspect "$auth" --format '{{range .Config.Env}}{{println .}}{{end}}' | grep -v -e '^PATH=' -e '^GOTRUE_SAML_' > "$work/auth.env"
{
  echo "GOTRUE_SAML_ENABLED=true"
  echo "GOTRUE_SAML_PRIVATE_KEY=$(cat "$work/saml.key.b64")"
} >> "$work/auth.env"

image=$(docker inspect "$auth" --format '{{.Config.Image}}')
network=$(docker inspect "$auth" --format '{{range $k, $v := .NetworkSettings.Networks}}{{$k}}{{end}}')
labels=()
while IFS='=' read -r key value; do
  [ -n "$key" ] && labels+=(--label "$key=$value")
done < <(docker inspect "$auth" --format '{{range $k, $v := .Config.Labels}}{{$k}}={{$v}}{{println}}{{end}}')

docker rm -f "$auth" >/dev/null
docker run -d --name "$auth" --network "$network" --network-alias auth \
  --add-host host.docker.internal:host-gateway --restart unless-stopped \
  --health-cmd 'wget --no-verbose --tries=1 --spider http://127.0.0.1:9999/health' \
  --health-interval 10s --health-timeout 2s --health-start-period 10s --health-retries 3 \
  "${labels[@]}" --env-file "$work/auth.env" "$image" auth >/dev/null

for _ in $(seq 1 60); do
  if [ "$(docker inspect "$auth" --format '{{.State.Health.Status}}')" = healthy ]; then
    echo "SAML menyala di $auth"
    exit 0
  fi
  sleep 1
done
echo "Kontainer auth tidak sehat setelah SAML dinyalakan" >&2
docker logs "$auth" 2>&1 | tail -20 >&2
exit 1
