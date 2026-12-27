#!/usr/bin/env bash
# Tindakan Admin untuk uji Info Point, dijalankan di dalam WSL agar tetap bisa dipakai saat jaringan
# Windows ke server diblokir. Pakai: kelola.sh kode [awalan kode] | status | cabut
set -euo pipefail
. /srv/uji/akses.env
titik=$(jq -r .infoPointId /srv/uji/venue.json)
venue=$(jq -r .venueId /srv/uji/venue.json)

sql() { docker exec supabase_db_indoor-map psql -U postgres -At -c "$1"; }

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
  kode)
    [ -z "${2:-}" ] || titik=$(sql "select id from public.info_points where venue_id = '$venue' and code like '$2%'")
    rpc create_info_point_pairing_code | jq -r '.[0].code'
    ;;
  cabut) rpc revoke_info_point_device ;;
  status)
    sql "
      select json_build_object(
        'dipasangkan', paired_at is not null,
        'diam', extract(epoch from now() - last_heartbeat_at)::int,
        'versi', loaded_version)
      from public.info_points where id = '$titik'"
    ;;
  *) echo "Pakai: $0 kode [awalan kode] | status | cabut" >&2; exit 2 ;;
esac
