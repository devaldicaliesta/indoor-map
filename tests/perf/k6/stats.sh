#!/usr/bin/env bash
# Mencatat CPU, RAM, I/O blok per container dan jumlah koneksi database tiap 10 detik selama uji
# beban, di server uji (folder instalasi): ./stats.sh <berkas.csv> [proyek-compose]
# Hentikan dengan Ctrl+C. Butuh akses Docker (sudo bila perlu).
set -euo pipefail
out=${1:?Pemakaian: stats.sh <berkas.csv> [proyek-compose]}
project=${2:-indoor-map}
echo "waktu,container,cpu_persen,memori,memori_persen,blok_io,koneksi_db" > "$out"
while true; do
  now=$(date -u +%Y-%m-%dT%H:%M:%SZ)
  conns=$(docker exec "$project-db-1" psql -U postgres -At -c \
    "select count(*) from pg_stat_activity where backend_type = 'client backend'" 2>/dev/null || echo "")
  docker stats --no-stream --format '{{.Name}},{{.CPUPerc}},{{.MemUsage}},{{.MemPerc}},{{.BlockIO}}' |
    grep "^$project-" | sed "s|^|$now,|; s|\$|,$conns|" >> "$out"
  sleep 10
done
