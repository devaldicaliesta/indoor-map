#!/usr/bin/env bash
# Dijalankan di dalam VM oleh pemantauan.sh: mencatat nilai asli server di sekitar jadwal cron
# berikutnya (menit kelipatan 5), dari /proc, df, nproc, dan docker inspect, untuk dibandingkan
# dengan laporan yang ditulis health-report.sh ke database. Satu baris JSON per sampel.
set -euo pipefail

docker_root=$(sudo docker info --format '{{.DockerRootDir}}')
now=$(date +%s)
start=$(((now / 300 + 1) * 300 - 2))
[ "$start" -le "$now" ] || sleep $((start - now))

memory() { while read -r key value _; do [ "$key" != "$1:" ] || printf '%d' "$((value * 1024))"; done </proc/meminfo; }

for _ in $(seq 100); do
  read -r one five fifteen _ </proc/loadavg
  disks=''
  for path in "$docker_root" /opt/panduarah; do
    read -r size used < <(sudo df -B1 --output=size,used "$path" | tail -n 1)
    disks+="${disks:+,}\"$path\":[$size,$used]"
  done
  printf '{"t":%s,"load":[%s,%s,%s],"available":%s,"disks":{%s}}\n' \
    "$(date +%s.%N)" "$one" "$five" "$fifteen" "$(memory MemAvailable)" "$disks"
  sleep 0.15
done

services=''
for id in $(sudo docker ps -aq --filter label=com.docker.compose.project=indoor-map); do
  services+="${services:+,}$(sudo docker inspect --format \
    '{"name":"{{index .Config.Labels "com.docker.compose.service"}}","state":"{{.State.Status}}","health":"{{if .State.Health}}{{.State.Health.Status}}{{end}}"}' "$id")"
done
printf '{"cpus":%s,"memoryTotal":%s,"version":"%s","services":[%s]}\n' "$(nproc)" "$(memory MemTotal)" \
  "$(sed -n 's/^APP_VERSION=//p' /opt/panduarah/release.env)" "$services"
