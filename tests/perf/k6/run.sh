#!/usr/bin/env bash
# Menjalankan satu profil k6 lewat Docker terhadap server uji:
#   tests/perf/k6/run.sh <profil> <berkas-env> [folder-hasil]
# <berkas-env> berisi LOAD_* (lihat tests/perf/README.md). Hasil: <profil>.json (ringkasan) dan
# <profil>.log di folder hasil (bawaan: folder kerja). Keluar ≠ 0 bila ambang profil tidak lulus.
# K6_DOCKER_ARGS: opsi docker run tambahan, mis. "--cpuset-cpus 2-3" agar k6 tidak berebut CPU
# dengan server uji di mesin yang sama.
set -euo pipefail
profile=${1:?Pemakaian: run.sh <profil> <berkas-env> [folder-hasil]}
env_file=${2:?Pemakaian: run.sh <profil> <berkas-env> [folder-hasil]}
out=$(mkdir -p "${3:-.}" && cd "${3:-.}" && pwd)
here=$(cd "$(dirname "$0")" && pwd)
[ -f "$here/profiles/$profile.js" ] || { echo "Profil $profile tidak ada di $here/profiles" >&2; exit 2; }
# shellcheck disable=SC2086 # K6_DOCKER_ARGS sengaja dipecah per kata.
docker run --rm --network host --user "$(id -u):$(id -g)" ${K6_DOCKER_ARGS:-} --env-file "$env_file" \
  -v "$here:/scripts:ro" -v "$out:/out" \
  grafana/k6:2.4.0 run --summary-export "/out/$profile.json" "/scripts/profiles/$profile.js" \
  2>&1 | tee "$out/$profile.log"
exit "${PIPESTATUS[0]}"
