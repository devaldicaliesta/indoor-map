#!/usr/bin/env bash
# Menjalankan server uji Info Point di dalam WSL2 (dipanggil mulai.ps1 sebagai root): Supabase lokal
# dengan venue bandara, dan Caddy yang memakai Caddyfile serta web-entrypoint.sh paket rilis.
# Pakai: siapkan.sh <folder berisi repo.tar.gz dan visitor.tar.gz> <folder hasil>
set -euo pipefail

paket=$1
hasil=$2
repo=/srv/panduarah
export DEBIAN_FRONTEND=noninteractive HOME=/root
visitor=peta.panduarah.test
api=api.panduarah.test
langkah() { printf '\n== %s (%s dtk)\n' "$1" "$SECONDS"; }

langkah 'Docker dan Node'
apt-get update -qq
apt-get install -y -qq --no-install-recommends docker.io xz-utils curl ca-certificates iproute2 sudo jq libatomic1 >/dev/null
systemctl enable --now docker
mkdir -p "$repo" /srv/uji/www/visitor /srv/uji/www/admin
tar -xzf "$paket/repo.tar.gz" -C "$repo"
tar -xzf "$paket/visitor.tar.gz" -C /srv/uji/www/visitor
cd "$repo"
node_major=$(tr -d 'v \r\n' < .nvmrc)
node_file=$(curl -fsSL "https://nodejs.org/dist/latest-v$node_major.x/SHASUMS256.txt" |
  grep -oE 'node-v[0-9.]+-linux-x64\.tar\.xz')
curl -fsSL "https://nodejs.org/dist/latest-v$node_major.x/$node_file" | tar -xJ -C /usr/local --strip-components=1
npm install -g --silent "$(node -p "require('./package.json').packageManager")"

langkah 'Dependensi'
pnpm install --frozen-lockfile --reporter=silent \
  --filter indoor-nav --filter '@indoor/data...'

langkah 'Supabase'
bash scripts/supabase-start-ci.sh >/tmp/supabase.log 2>&1 || { tail -50 /tmp/supabase.log; exit 1; }
status() { pnpm exec supabase status -o env | sed -n "s/^$1=\"\{0,1\}\([^\"]*\)\"\{0,1\}$/\1/p"; }
anon=$(status ANON_KEY)
password=$(openssl rand -hex 16)
umask 077
printf 'SEED_ADMIN_PASSWORD=%s\nSUPABASE_API_URL=http://127.0.0.1:54321\nSUPABASE_ANON_KEY=%s\n' \
  "$password" "$anon" > /srv/uji/akses.env
umask 022

langkah 'Database'
SEED_ADMIN_PASSWORD=$password pnpm db:reset >/tmp/db-reset.log 2>&1 || { tail -50 /tmp/db-reset.log; exit 1; }

langkah 'Venue Info Point'
set -a
. /srv/uji/akses.env
set +a
UJI_VISITOR_URL="https://$visitor" UJI_OUT=/srv/uji/venue.json \
  pnpm exec vitest run --root devices/windows-shell/tests/server

langkah 'Caddy'
echo '<!doctype html><title>Admin</title>' > /srv/uji/www/admin/index.html
sed 's/functions:9000/edge_runtime:8081/' deploy/Caddyfile > /srv/uji/Caddyfile
docker run -d --name uji-caddy --restart always --network supabase_network_indoor-map \
  -p 80:80 -p 443:443 \
  -e PANDUARAH_API_URL="https://$api" -e PANDUARAH_ANON_KEY="$anon" \
  -e API_DOMAIN="$api" -e ADMIN_DOMAIN=admin.panduarah.test -e VISITOR_DOMAIN="$visitor" \
  -e TLS_DIRECTIVE=internal \
  -v /srv/uji/www:/opt/panduarah/www:ro -v /srv/uji/Caddyfile:/etc/caddy/Caddyfile:ro \
  -v "$repo/deploy/web-entrypoint.sh:/usr/local/bin/web-entrypoint.sh:ro" \
  --entrypoint /usr/local/bin/web-entrypoint.sh caddy:2.11.9-alpine \
  caddy run --config /etc/caddy/Caddyfile --adapter caddyfile >/dev/null
venue=$(jq -r .venueId /srv/uji/venue.json)
minta() { curl -fsS -o /dev/null --cacert /srv/uji/root.crt --resolve "$1:443:127.0.0.1" "https://$1$2"; }
for i in $(seq 1 30); do
  docker cp uji-caddy:/data/caddy/pki/authorities/local/root.crt /srv/uji/root.crt >/dev/null 2>&1 &&
    minta "$visitor" / 2>/dev/null && break
  [ "$i" -lt 30 ] || { docker logs uji-caddy; exit 1; }
  sleep 1
done
minta "$visitor" /
minta "$api" "/storage/v1/object/public/snapshots/$venue/latest.json"

install -m 644 /srv/uji/root.crt "$hasil/root.crt"
jq --arg ip "$(hostname -I | awk '{print $1}')" --arg visitor "$visitor" --arg api "$api" \
  '. + {ip: $ip, visitor: $visitor, api: $api, url: "https://\($visitor)/ip/\(.code)?venue=\(.venueId)"}' \
  /srv/uji/venue.json > "$hasil/server.json"
docker ps --format 'table {{.Names}}\t{{.Image}}\t{{.Status}}'
langkah 'Siap'
