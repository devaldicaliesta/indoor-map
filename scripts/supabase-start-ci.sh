#!/usr/bin/env bash
set -uo pipefail

sudo sysctl -qw net.ipv4.ip_local_reserved_ports=54320-54329 || true

release_ports() {
  sudo ss -tanp '( sport >= :54320 and sport <= :54329 )' || true
  sudo ss -K '( sport >= :54320 and sport <= :54329 )' >/dev/null || true
}
release_ports

for attempt in 1 2 3; do
  if pnpm exec supabase start -x studio,imgproxy,vector,logflare; then
    exit 0
  fi
  echo "::warning::supabase start gagal (percobaan $attempt/3), mengulang"
  pnpm exec supabase stop --no-backup || true
  docker ps -aq --filter name=supabase_ | xargs -r docker rm -f || true
  release_ports
  sleep $((attempt * 20))
done

echo "::error::supabase start gagal setelah 3 percobaan"
exit 1
