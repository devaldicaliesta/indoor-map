#!/usr/bin/env bash
# Tindakan Admin untuk uji Info Point, dijalankan di dalam WSL agar tetap bisa dipakai saat jaringan
# Windows ke server diblokir. Pakai: kelola.sh kode | status | cabut
set -euo pipefail
. /srv/uji/akses.env
titik=$(jq -r .infoPointId /srv/uji/venue.json)

rpc() {
  local token
  token=$(curl -fsS "$SUPABASE_API_URL/auth/v1/token?grant_type=password" -H "apikey: $SUPABASE_ANON_KEY" \
    -H 'content-type: application/json' \
    -d "{\"email\":\"admin@local.test\",\"password\":\"$SEED_ADMIN_PASSWORD\"}" | jq -r .access_token)
  curl -fsS "$SUPABASE_API_URL/rest/v1/rpc/$1" -H "apikey: $SUPABASE_ANON_KEY" \
    -H "authorization: Bearer $token" -H 'content-type: application/json' \
    -d "{\"p_info_point_id\":\"$titik\"}"
}

case ${1:-} in
  kode) rpc create_info_point_pairing_code | jq -r '.[0].code' ;;
  cabut) rpc revoke_info_point_device ;;
  status)
    docker exec supabase_db_indoor-map psql -U postgres -At -c "
      select json_build_object(
        'dipasangkan', paired_at is not null,
        'diam', extract(epoch from now() - last_heartbeat_at)::int,
        'versi', loaded_version)
      from public.info_points where id = '$titik'"
    ;;
  *) echo "Pakai: $0 kode | status | cabut" >&2; exit 2 ;;
esac
