#!/usr/bin/env bash
# Supabase lokal di dalam WSL2 (dijalankan sebagai root di distro Ubuntu) untuk uji Admin di Windows.
# SEED_ADMIN_PASSWORD wajib diisi lewat WSLENV.
set -euo pipefail
cli=$(sed -n "s/^ *'@supabase\/cli-linux-x64@\([0-9.]*\)':.*/\1/p" pnpm-lock.yaml | head -1)

apt-get update -qq
DEBIAN_FRONTEND=noninteractive apt-get install -y -qq docker.io curl jq >/dev/null
nohup dockerd > /var/log/dockerd.txt 2>&1 &
for _ in $(seq 60); do docker info >/dev/null 2>&1 && break; sleep 1; done
docker --version

mkdir -p /repo /opt/supabase
cp -r supabase packages tools /repo/
curl -sSfL "https://registry.npmjs.org/@supabase/cli-linux-x64/-/cli-linux-x64-$cli.tgz" | tar xz -C /opt/supabase
cd /repo
printf 'LICENSE_PRIVATE_KEY=%s\n' "$(cat tools/license-cli/dev-keys/license-private.pkcs8.b64)" > supabase/.env
supabase() { /opt/supabase/package/bin/supabase "$@"; }
supabase start -x studio,imgproxy,vector,logflare > /tmp/start.txt 2>&1 || { tail -20 /tmp/start.txt; exit 1; }
PGOPTIONS="-c seed.admin_password=$SEED_ADMIN_PASSWORD" supabase db reset 2>&1 | tail -3
supabase status -o env | sed -n 's/^ANON_KEY="\{0,1\}\([^"]*\)"\{0,1\}$/\1/p' > /tmp/anon
