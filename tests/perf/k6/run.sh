#!/usr/bin/env bash
# Menjalankan satu profil k6 terhadap paket instalasi sambil mencatat CPU, RAM, dan I/O per
# container serta koneksi database tiap 5 detik. Dijalankan di server uji (butuh akses Docker).
#   tests/perf/k6/run.sh <profil> [folder instalasi, bawaan /opt/panduarah]
# Hasil: tests/perf/results/load/<profil>-<waktu>/ (summary.json, stats.csv, k6.log).
set -euo pipefail

profile=${1:?Pemakaian: run.sh <smoke|normal|peak|spike|soak|breakpoint|overload|integration|logins> [folder instalasi]}
install_dir=${2:-/opt/panduarah}
here=$(cd "$(dirname "$0")" && pwd)
[ -f "$here/profiles/$profile.js" ] || { echo "Profil $profile tidak ada." >&2; exit 2; }
venue_json="$here/../results/venue.json"
[ -f "$venue_json" ] || { echo "Isi data uji dulu (playwright test --project=seed)." >&2; exit 2; }

anon=$(sed -n 's/^ANON_KEY=//p' "$install_dir/.env")
api_domain=$(sed -n 's/^API_DOMAIN=//p' "$install_dir/.env")
visitor_domain=$(sed -n 's/^VISITOR_DOMAIN=//p' "$install_dir/.env")
read_json() { node -e "const v=require(process.argv[1]);console.log(process.argv[2].split('.').reduce((o,k)=>o?.[k],v)??'')" "$venue_json" "$1"; }

# TC-LOAD-10: Info Point berpasangan dari `playwright test --project=info-points`, satu per VU.
info_point_devices=''
if [ "${LOAD_PAIRED_INFO_POINTS:-}" = 1 ]; then
  devices_json="$here/../results/info-points.json"
  [ -f "$devices_json" ] || { echo "Pasangkan Info Point uji dulu (playwright test --project=info-points)." >&2; exit 2; }
  info_point_devices=$(node -e "console.log(JSON.stringify(require(process.argv[1]).devices))" "$devices_json")
fi

# TC-LOAD-13: akun Admin uji berpassword dan SSO dari `playwright test --project=logins`.
logins=''
if [ "$profile" = logins ]; then
  logins_json="$here/../results/logins.json"
  [ -f "$logins_json" ] || { echo "Siapkan akun uji dulu (playwright test --project=logins)." >&2; exit 2; }
  logins=$(node -p 'JSON.stringify(require(process.argv[1]))' "$logins_json")
fi

# TC-LOAD-14: gambar denah untuk scan bersamaan (LOAD_SCANS), dipasang ke container k6.
scan_mount=()
if [ -n "${LOAD_SCAN_IMAGE:-}" ]; then
  [ -f "$LOAD_SCAN_IMAGE" ] || { echo "LOAD_SCAN_IMAGE $LOAD_SCAN_IMAGE tidak ada." >&2; exit 2; }
  scan_mount=(-v "$(cd "$(dirname "$LOAD_SCAN_IMAGE")" && pwd)/$(basename "$LOAD_SCAN_IMAGE"):/scan/denah.png:ro")
fi

out="$here/../results/load/$profile-$(date -u +%Y%m%dT%H%M%SZ)"
mkdir -p "$out"
{
  echo "waktu,container,cpu_persen,memori,net_io,block_io,db_koneksi"
} >"$out/stats.csv"

sample() {
  while :; do
    local now conns
    now=$(date -u +%H:%M:%S)
    conns=$(docker exec indoor-map-db-1 psql -U postgres -tAc 'select count(*) from pg_stat_activity' 2>/dev/null || echo '')
    docker stats --no-stream --format '{{.Name}},{{.CPUPerc}},{{.MemUsage}},{{.NetIO}},{{.BlockIO}}' |
      grep '^indoor-map-' | sed "s/^/$now,/; s/\$/,$conns/" >>"$out/stats.csv" || true
    sleep 5
  done
}
sample &
sampler=$!
trap 'kill $sampler 2>/dev/null || true' EXIT

# k6 di mesin yang sama masuk lewat loopback, yang dilayani docker-proxy (userland) dan ikut tumbang
# di ribuan koneksi. Klien sungguhan masuk lewat NAT kernel, jadi k6 diarahkan langsung ke IP gateway.
web_ip=$(docker inspect -f '{{range .NetworkSettings.Networks}}{{.IPAddress}} {{end}}' indoor-map-web-1 | cut -d' ' -f1)
hosts=()
[ -n "$web_ip" ] && hosts=(--add-host "$api_domain:$web_ip" --add-host "$visitor_domain:$web_ip")
# IdP uji berjalan di mesin yang sama (e2e/support/sso-idp).
[ "$profile" = logins ] && hosts+=(--add-host idp.panduarah.test:127.0.0.1)

status=0
# LOAD_K6_CPUSET memisahkan inti k6 dari server bila keduanya satu mesin (mis. 2,3).
# shellcheck disable=SC2086
docker run --rm --network host ${LOAD_K6_CPUSET:+--cpuset-cpus $LOAD_K6_CPUSET} "${hosts[@]}" "${scan_mount[@]}" --user "$(id -u):$(id -g)" -v "$here:/scripts:ro" -v "$out:/out" \
  -e LOAD_API_URL="https://$api_domain" -e LOAD_VISITOR_URL="https://$visitor_domain" \
  -e LOAD_ANON_KEY="$anon" -e LOAD_VENUE_ID="$(read_json venueId)" \
  -e LOAD_LOCATION_ID="$(read_json targetLocationId)" \
  -e LOAD_INFO_POINT_VENUE_ID="$(read_json sample.venueId)" \
  -e LOAD_INFO_POINT_CODE="$(read_json sample.infoPointCode)" \
  -e LOAD_LOGINS="$logins" -e LOAD_INFO_POINT_DEVICES="$info_point_devices" -e LOAD_INFO_POINTS -e LOAD_TABLE_USERS -e LOAD_SCANS \
  -e LOAD_EMAIL -e LOAD_PASSWORD -e LOAD_HOLD -e LOAD_VISITORS -e LOAD_MAX_VISITORS -e LOAD_RAMP \
  -e LOAD_OVERLOAD_VISITORS -e LOAD_VISITOR_STAY_MIN -e LOAD_RETURNING_RATIO -e LOAD_API_KEY -e LOAD_API_LOCATION_TYPE \
  grafana/k6 run --summary-export /out/summary.json "/scripts/profiles/$profile.js" 2>&1 |
  tee "$out/k6.log" || status=$?
# k6 menyimpan hasil setup (token Admin, kunci 2FA akun uji) di summary.json; dibuang agar hasil aman dijadikan bukti.
if [ -f "$out/summary.json" ]; then
  node -e "const f=process.argv[1],fs=require('fs'),s=JSON.parse(fs.readFileSync(f));delete s.setup_data;fs.writeFileSync(f,JSON.stringify(s,null,2))" "$out/summary.json"
fi
# Container yang restart selama uji = gagal (TC-LOAD-03).
docker ps --filter name=indoor-map- --format '{{.Names}} {{.Status}}' >"$out/containers.txt"
docker inspect -f '{{.Name}} restart={{.RestartCount}}' $(docker ps -q --filter name=indoor-map-) >>"$out/containers.txt"
# Ringkasan sumber daya per container: CPU rata-rata dan puncak (100% = satu inti), memori puncak.
awk -F, 'NR > 1 {
  cpu = $3 + 0; split($4, m, " "); mem = m[1] + 0
  if (m[1] ~ /GiB/) mem *= 1024; else if (m[1] ~ /KiB/) mem /= 1024
  n[$2]++; sum[$2] += cpu; if (cpu > top[$2]) top[$2] = cpu; if (mem > ram[$2]) ram[$2] = mem
  if ($7 + 0 > conns) conns = $7 + 0
} END {
  printf "%-24s %10s %10s %12s\n", "container", "CPU rata2", "CPU puncak", "RAM puncak"
  for (c in n) printf "%-24s %9.0f%% %9.0f%% %9.0f MiB\n", c, sum[c] / n[c], top[c], ram[c]
  printf "koneksi database puncak: %d\n", conns
}' "$out/stats.csv" | tee "$out/resources.txt"
echo "Hasil: $out"
exit "$status"
