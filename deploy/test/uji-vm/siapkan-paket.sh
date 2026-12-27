#!/usr/bin/env bash
# Membangun paket untuk uji VM (CI, di checkout yang boleh diubah):
#   sudo -E deploy/test/uji-vm/siapkan-paket.sh <versi-lama> <versi-baru> <license-public.b64> <folder hasil>
# Versi lama dibangun dari commit yang diuji. Versi baru dari commit sementara di atasnya dengan satu
# migrasi tambahan (tabel app.uji_vm), agar pembaruan benar-benar membawa image dan migrasi baru.
# Hasil: arsip/ (--save, untuk server tanpa internet) dan registry/ (--push, tanpa images.tar) dengan
# isi registry di registry/data.
set -euo pipefail

[ $# -eq 4 ] || { sed -n '3p' "$0" >&2; exit 2; }
old=$1 new=$2 public_key=$3 target=$4
. "$(dirname "$0")/lib.sh"
require_root
mkdir -p "$target/arsip" "$target/registry"
target=$(cd "$target" && pwd)
export GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=safe.directory GIT_CONFIG_VALUE_0='*'

"$here/registry-lokal.sh" "$target/registry"
{ read -r user; read -r password; } <"$target/registry/akun"
docker login "$REGISTRY_HOST" -u "$user" --password-stdin <<<"$password"

build() {
  local version=$1 kind=$2
  shift 2
  "$repo/deploy/build-release.sh" "$version" --public-key "$public_key" "$@"
  mv "$repo/deploy/out/panduarah-$version.tar.gz" "$repo/deploy/out/panduarah-$version.tar.gz.sha256" "$target/$kind/"
  rm -rf "$repo/deploy/out"
}

build "$old" arsip --save
build "$old" registry --push "$REGISTRY_HOST"

cat >"$repo/supabase/migrations/29990101000000_9999_uji_vm.sql" <<'SQL'
create table app.uji_vm (id integer primary key, keterangan text not null);
insert into app.uji_vm values (1, 'migrasi tambahan versi baru');
SQL
git -C "$repo" add supabase/migrations/29990101000000_9999_uji_vm.sql
git -C "$repo" -c user.name='uji vm' -c user.email=uji-vm@panduarah.example \
  commit -q -m 'uji: migrasi tambahan versi baru (hanya di runner)'

build "$new" arsip --save
build "$new" registry --push "$REGISTRY_HOST"

curl -fsS --cacert "$target/registry/tls/ca.crt" -u "$user:$password" "https://$REGISTRY_HOST/v2/_catalog"
for name in web functions cad-converter; do
  curl -fsS --cacert "$target/registry/tls/ca.crt" -u "$user:$password" \
    "https://$REGISTRY_HOST/v2/panduarah/$name/tags/list"
done
docker rm -f registry-uji >/dev/null
rm -rf "$target/registry/tls" "$target/registry/auth" "$target/registry/akun"
chmod -R a+rX "$target"
du -sh "$target"/arsip/* "$target"/registry/*
