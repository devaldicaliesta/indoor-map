#!/usr/bin/env bash
# Dijalankan di dalam VM oleh terputus.sh: cek-jaringan.sh tersambung|terputus
# Mencoba keluar lewat DNS, nama, alamat IP, registry di host, dan docker pull, lalu mencocokkan
# hasilnya dengan keadaan yang diharapkan. Ping hanya dinilai saat terputus: sebagian runner GitHub
# tidak meneruskan ICMP keluar, jadi ping bisa gagal selagi VM tersambung.
set -uo pipefail
expected=${1:?tersambung atau terputus}
dir=$(mktemp -d)
trap 'rm -rf "$dir"' EXIT

try() {
  local name=$1 output outcome
  shift
  if output=$(timeout 20 "$@" 2>&1); then outcome=berhasil; else outcome=gagal; fi
  output=$(tail -n 1 <<<"$output" | tr -d '\r' | cut -c1-140)
  printf '%s\t%s\t%s\n' "$outcome" "$name" "$output" >"$dir/$(date +%s%N)-$BASHPID"
}

for host in registry-1.docker.io download.docker.com archive.ubuntu.com ghcr.io github.com; do
  try "DNS $host" getent ahostsv4 "$host" &
done
for url in https://registry-1.docker.io/v2/ https://download.docker.com/ http://archive.ubuntu.com/ubuntu/ \
  https://github.com/ https://1.1.1.1/ https://8.8.8.8/ https://9.9.9.9/; do
  try "curl $url" curl -sSk -o /dev/null -w '%{http_code}' --connect-timeout 10 --max-time 15 "$url" &
done
try "curl registry di host (10.0.2.2:5000)" \
  curl -sSk -o /dev/null -w '%{http_code}' --connect-timeout 10 --max-time 15 https://10.0.2.2:5000/v2/ &
try "docker pull hello-world" sudo docker pull -q hello-world &
for host in 1.1.1.1 8.8.8.8 9.9.9.9; do
  try "ping $host" ping -n -c 2 -W 3 "$host" &
done
wait

echo "$(date -Is) · harus $expected"
ip -4 route
sort -t $'\t' -k 2 "$dir"/* | tee "$dir.tsv" | awk -F'\t' '{printf "%-9s %-44s %s\n", $1, $2, $3}'
sudo docker image rm hello-world >/dev/null 2>&1 || true
if [ "$expected" = terputus ]; then
  wrong=$(awk -F'\t' '$1 != "gagal"' "$dir.tsv")
else
  wrong=$(awk -F'\t' '$1 != "berhasil" && $2 !~ /^ping /' "$dir.tsv")
fi
rm -f "$dir.tsv"
[ -z "$wrong" ] || { printf 'Tidak sesuai:\n%s\n' "$wrong"; exit 1; }
echo "Sesuai: $expected"
