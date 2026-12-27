#!/usr/bin/env bash
# Bekal uji browser dan perangkat: Supabase lokal, venue uji terbit, build Visitor dan Admin, serta
# rekaman jawaban API. Hasilnya di folder bekal/ (dipakai uji-pembaca-layar.yml, uji-perangkat.yml).
set -euo pipefail
cd "$(dirname "$0")/../.."

printf 'LICENSE_PRIVATE_KEY=%s\n' "$(cat tools/license-cli/dev-keys/license-private.pkcs8.b64)" > supabase/.env
bash scripts/supabase-start-ci.sh
anon=$(pnpm exec supabase status -o env | sed -n 's/^ANON_KEY="\{0,1\}\([^"]*\)"\{0,1\}$/\1/p')
test -n "$anon"
password=$(openssl rand -hex 16)
echo "::add-mask::$password"
{
  echo "SEED_ADMIN_PASSWORD=$password"
  echo "VITE_SUPABASE_URL=http://127.0.0.1:54321"
  echo "VITE_SUPABASE_ANON_KEY=$anon"
} > .env.local
pnpm db:reset

VITE_SUPABASE_URL=http://localhost:4173 pnpm --filter @indoor/visitor build
VITE_SUPABASE_URL=http://localhost:4174 VITE_TOUR_AUTOSTART=off pnpm --filter @indoor/admin build

export PERF_API_URL=http://127.0.0.1:54321 PERF_ANON_KEY="$anon"
export PERF_ADMIN_URL=http://localhost:4174 PERF_VISITOR_URL=http://localhost:4173
export PERF_EMAIL=admin@local.test PERF_PASSWORD="$password"
export PERF_VISITOR_DIST="$PWD/apps/visitor/dist" PERF_ADMIN_DIST="$PWD/apps/admin/dist"
pnpm --filter @indoor/perf exec playwright test --project=seed
pnpm --filter @indoor/perf exec playwright test --project=recording

rm -rf bekal
mkdir -p bekal
cp -r apps/visitor/dist bekal/visitor
cp -r apps/admin/dist bekal/admin
cp -r tests/perf/results/rekaman tests/perf/results/rekaman-admin tests/perf/results/skenario.json bekal/
du -sh bekal/*
