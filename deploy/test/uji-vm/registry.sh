#!/usr/bin/env bash
# Uji pemasangan dan pembaruan dari registry privat vendor (T-511) di VM Ubuntu:
#   sudo -E deploy/test/uji-vm/registry.sh <folder registry> <versi-lama> <versi-baru>
# <folder registry> dibuat siapkan-paket.sh: paket tanpa images.tar dan isi registry hasil --push.
# Registry berjalan di host dengan TLS dan login; VM menariknya lewat nama registry.panduarah.test.
# Jalur gagal (belum login, password salah, image tidak ada, logout) harus berhenti sebelum ada
# yang disentuh. Butuh juga: Docker di host, htpasswd.
set -euo pipefail

[ $# -eq 3 ] || { sed -n '3p' "$0" >&2; exit 2; }
. "$(dirname "$0")/lib.sh"
require_root
source_dir=$(cd "$1" && pwd) old=$2 new=$3
old_package=$source_dir/panduarah-$old.tar.gz
new_package=$source_dir/panduarah-$new.tar.gz
[ -f "$old_package" ] && [ -f "$new_package" ] || { echo "Paket $old/$new tidak ada di $source_dir." >&2; exit 2; }
prefix=$REGISTRY_HOST/panduarah
manifest_types='application/vnd.oci.image.index.v1+json, application/vnd.oci.image.manifest.v1+json, application/vnd.docker.distribution.manifest.v2+json, application/vnd.docker.distribution.manifest.list.v2+json'

registry_curl() { curl -fsS --cacert "$source_dir/tls/ca.crt" -u "$user:$password" "$@"; }

make_package_without_images() {
  local version=$1 dir
  dir=$(mktemp -d)
  tar -xzf "$new_package" -C "$dir"
  mv "$dir/panduarah-$new" "$dir/panduarah-$version"
  sed -i "s/^APP_VERSION=.*/APP_VERSION=$version/" "$dir/panduarah-$version/release.env"
  tar -C "$dir" -czf "$WORK/panduarah-$version.tar.gz" "panduarah-$version"
  (cd "$WORK" && sha256sum "panduarah-$version.tar.gz" >"panduarah-$version.tar.gz.sha256")
  rm -rf "$dir"
}

nothing_installed() {
  vm "set -euo pipefail
    echo kontainer: \$(sudo docker ps -aq | wc -l)
    echo volume: \$(sudo docker volume ls -q | wc -l)
    echo image aplikasi: \$(sudo docker image ls --format '{{.Repository}}' | grep -c panduarah || true)
    echo jadwal: \$(ls /etc/cron.d | grep -c indoor-map || true)
    echo backup: \$(sudo find /opt/panduarah/backups -mindepth 1 | wc -l)"
}

installation_state() {
  vm "set -euo pipefail
    cd /opt/panduarah
    sudo docker ps -a --no-trunc --format '{{.ID}} {{.Image}}' | sort
    sudo docker ps -aq | xargs sudo docker inspect --format '{{.Name}} {{.State.StartedAt}} {{.RestartCount}}' | sort
    sudo sha256sum .env compose.yml lib.sh release.env
    ls migrations | wc -l
    sudo ls backups releases 2>/dev/null || true"
}

start_report "$(basename "$old_package"), $(basename "$new_package") (tanpa images.tar)"
"$here/registry-lokal.sh" "$source_dir"
{ read -r user; read -r password; } <"$source_dir/akun"
missing=${new%.*}.999
make_package_without_images "$missing"

start_vm
install_ubuntu_and_docker
copy_to_vm "$old_package" "$old_package.sha256" "$new_package" "$new_package.sha256" \
  "$WORK/panduarah-$missing.tar.gz" "$WORK/panduarah-$missing.tar.gz.sha256" "$source_dir/tls/ca.crt"
login="sudo docker login $REGISTRY_HOST -u $user --password-stdin"

step 03-ekstrak "
  $(extract_package "$old_package")
  test ! -e /opt/panduarah/images.tar
  cat /opt/panduarah/release.env
  echo '10.0.2.2 ${REGISTRY_HOST%%:*}' | sudo tee -a /etc/hosts
  sudo mkdir -p /etc/docker/certs.d/$REGISTRY_HOST
  sudo mv ca.crt /etc/docker/certs.d/$REGISTRY_HOST/ca.crt"
empty=$(printf 'kontainer: 0\nvolume: 0\nimage aplikasi: 0\njadwal: 0\nbackup: 0')

step_must_fail 04-pasang-tanpa-login 'no basic auth credentials|unauthorized|authentication required' "$(run_installer)"
nothing_installed >"$OUT/04-keadaan.txt"
check "04: tanpa login, tidak ada kontainer, volume, image aplikasi, jadwal, atau backup" same "$empty" "$(cat "$OUT/04-keadaan.txt")"
check "04: installer menyebut docker login" grep -q 'docker login' "$OUT/04-pasang-tanpa-login.log"

step_must_fail 05-login-salah 'unauthorized|incorrect|401' "echo password-salah | $login"
step_must_fail 06-pasang-setelah-login-salah 'no basic auth credentials|unauthorized|authentication required' "$(run_installer)"
nothing_installed >"$OUT/06-keadaan.txt"
check "06: password salah, server tetap kosong" same "$empty" "$(cat "$OUT/06-keadaan.txt")"

say "Login yang benar"
vm "$login" <<<"$password" >"$OUT/07-login.log" 2>&1 || die "07-login: login yang benar ditolak"
result OK 07-login
step 08-pasang-dari-registry "$(run_installer)"
check_https 09-akses-dari-host
running_images >"$OUT/10-image.txt"
check "10: web, functions, cad berjalan dari $prefix versi $old" runs_version "$prefix" "$old"

{
  for name in web functions cad-converter; do
    expected=$(registry_curl -I -H "Accept: $manifest_types" "https://$REGISTRY_HOST/v2/panduarah/$name/manifests/$old" |
      tr -d '\r' | sed -n 's/^[Dd]ocker-[Cc]ontent-[Dd]igest: //p')
    actual=$(vm "sudo docker image inspect --format '{{range .RepoDigests}}{{println .}}{{end}}' $prefix/$name:$old" |
      sed -n "s|^$prefix/$name@||p")
    printf '%s registry=%s vm=%s\n' "$name" "$expected" "$actual"
    [ -n "$expected" ] && [ "$expected" = "$actual" ] || echo BERBEDA
  done
} >"$OUT/11-digest.txt"
check "11: digest image di VM sama dengan di registry" bash -c "! grep -q BERBEDA '$OUT/11-digest.txt'"

installation_state >"$OUT/12-sebelum.txt"
step_must_fail 12-pembaruan-image-tidak-ada "Image versi $missing tidak bisa dimuat. Versi $old tetap berjalan" \
  "sudo /opt/panduarah/upgrade.sh /home/teknisi/panduarah-$missing.tar.gz"
installation_state >"$OUT/12-sesudah.txt"
check "12: image tidak ada di registry, kontainer, .env, berkas rilis, dan backup tidak berubah" \
  same "$(cat "$OUT/12-sebelum.txt")" "$(cat "$OUT/12-sesudah.txt")"

step 13-logout "sudo docker logout $REGISTRY_HOST"
step_must_fail 14-pembaruan-tanpa-login "Image versi $new tidak bisa dimuat. Versi $old tetap berjalan" \
  "sudo /opt/panduarah/upgrade.sh /home/teknisi/$(basename "$new_package")"
installation_state >"$OUT/14-sesudah.txt"
check "14: tanpa login, kontainer, .env, berkas rilis, dan backup tidak berubah" \
  same "$(cat "$OUT/12-sebelum.txt")" "$(cat "$OUT/14-sesudah.txt")"
check_https 15-akses-setelah-pembaruan-ditolak

vm "$login" <<<"$password" >"$OUT/16-login.log" 2>&1 || die "16-login: login yang benar ditolak"
step 17-pembaruan-dari-registry "sudo /opt/panduarah/upgrade.sh /home/teknisi/$(basename "$new_package")"
check_https 18-akses-setelah-pembaruan
running_images >"$OUT/19-image.txt"
check "19: web, functions, cad berjalan dari $prefix versi $new" runs_version "$prefix" "$new"
check "19: migrasi tambahan versi baru diterapkan" same 1 "$(sql 'select count(*) from app.uji_vm')"

step 20-rollback "sudo /opt/panduarah/rollback.sh --yes"
check_https 21-akses-setelah-rollback
check "21: kembali ke versi $old" runs_version "$prefix" "$old"

docker logs registry-uji 2>&1 | grep -E '"(GET|HEAD) /v2/' | grep -oE '^[^ ]+ - [^ ]+|"(GET|HEAD) [^"]+" [0-9]{3}' |
  paste -d' ' - - | sort | uniq -c >"$OUT/22-log-registry.txt" || true
finish_report "Uji registry lulus."
