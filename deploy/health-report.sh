#!/usr/bin/env bash
# Laporan Kesehatan sistem (Admin → Kesehatan sistem): status layanan, versi, disk, sertifikat
# HTTPS, beban CPU, dan RAM ditulis ke database lewat app.health_report (migrasi 0061, 0093).
# Dijalankan cron tiap 5 menit; peringatan dan email diputuskan database.
#   ./health-report.sh                 kirim laporan sekarang (mencetak JSON yang dikirim)
#   ./health-report.sh --pasang-jadwal pasang/perbarui jadwal cron backup dan laporan
set -euo pipefail
. "$(dirname "$0")/lib.sh"
load_env

if [ "${1:-}" = "--pasang-jadwal" ]; then
  install_schedules
  exit 0
fi

# Nilai dari docker/df/openssl hanya huruf, angka, dan tanda baca path; tetap dibersihkan agar
# JSON yang disusun di sini selalu sah.
clean() { printf '%s' "$1" | tr -cd 'A-Za-z0-9._/:-'; }

services_json() {
  local name state health items=()
  while IFS=$'\t' read -r name state health; do
    [ -n "$name" ] || continue
    items+=("{\"name\":\"$(clean "$name")\",\"state\":\"$(clean "$state")\",\"health\":\"$(clean "$health")\"}")
  done < <(dc ps --all --format '{{.Service}}	{{.State}}	{{.Health}}' 2>/dev/null)
  local IFS=,
  printf '[%s]' "${items[*]}"
}

disk_json() {
  local path=$1 total used
  read -r total used < <(df -B1 --output=size,used "$path" 2>/dev/null | tail -n 1) || return 0
  [ -n "${total:-}" ] || return 0
  printf '{"path":"%s","total":%d,"used":%d}' "$(clean "$path")" "$total" "$used"
}

disks_json() {
  local docker_root items=()
  docker_root=$(docker info --format '{{.DockerRootDir}}' 2>/dev/null || true)
  # Volume database dan Storage ada di direktori Docker; backup di folder instalasi.
  for path in "$docker_root" "$DEPLOY_DIR"; do
    [ -n "$path" ] && [ -d "$path" ] || continue
    items+=("$(disk_json "$path")")
  done
  local IFS=,
  printf '[%s]' "${items[*]}"
}

# Sertifikat yang benar-benar disajikan gateway untuk domain Admin, apa pun sumbernya
# (Let's Encrypt atau sertifikat instansi). CA internal Caddy menerbitkan sertifikat situs berumur 12
# jam dan memperbaruinya sendiri; selama yang disajikan masih berlaku, yang dilaporkan sertifikat
# root-nya, karena itu yang dipasang di perangkat pengguna dan harus diganti orang.
cert_json() {
  local pem end expires
  command -v openssl >/dev/null || { printf 'null'; return; }
  pem=$(openssl s_client -connect "127.0.0.1:${HTTPS_PORT:-443}" -servername "$ADMIN_DOMAIN" \
    </dev/null 2>/dev/null | openssl x509 2>/dev/null) || true
  if [ "${TLS_DIRECTIVE:-}" = internal ] && openssl x509 -noout -checkend 0 <<<"$pem" >/dev/null 2>&1; then
    pem=$(dc exec -T web cat /data/caddy/pki/authorities/local/root.crt </dev/null 2>/dev/null) || true
  fi
  end=$(openssl x509 -noout -enddate <<<"$pem" 2>/dev/null | sed 's/^notAfter=//') || true
  # `date -d ""` berarti hari ini: tanpa sertifikat terbaca, laporkan null, bukan "berakhir hari ini".
  [ -n "$end" ] || { printf 'null'; return; }
  expires=$(date -u -d "$end" +%Y-%m-%dT%H:%M:%SZ 2>/dev/null) || { printf 'null'; return; }
  printf '{"domain":"%s","expires_at":"%s"}' "$(clean "$ADMIN_DOMAIN")" "$expires"
}

# Load average 1/5/15 menit dan jumlah inti CPU yang bisa dipakai host.
load_json() {
  local one five fifteen
  read -r one five fifteen _ </proc/loadavg 2>/dev/null || { printf 'null'; return; }
  printf '{"one":%s,"five":%s,"fifteen":%s,"cpus":%d}' \
    "$(clean "$one")" "$(clean "$five")" "$(clean "$fifteen")" "$(nproc)"
}

# MemAvailable (bukan MemFree): RAM yang bisa dipakai tanpa swap, termasuk cache yang bisa dilepas.
memory_json() {
  local key value _ total='' available=''
  while read -r key value _; do
    case $key in
      MemTotal:) total=$value ;;
      MemAvailable:) available=$value ;;
    esac
  done </proc/meminfo
  [ -n "$total" ] && [ -n "$available" ] || { printf 'null'; return; }
  # /proc/meminfo dalam kB; dikali di bash agar angka besar tidak berubah jadi notasi ilmiah.
  printf '{"total":%d,"available":%d}' "$((total * 1024))" "$((available * 1024))"
}

report=$(printf '{"version":"%s","services":%s,"disks":%s,"cert":%s,"load":%s,"memory":%s}' \
  "$(clean "${APP_VERSION:-}")" "$(services_json)" "$(disks_json)" "$(cert_json)" \
  "$(load_json)" "$(memory_json)")
printf "select app.health_report(:'report'::jsonb);\n" | db_psql -v report="$report" -f - >/dev/null
printf '%s\n' "$report"
