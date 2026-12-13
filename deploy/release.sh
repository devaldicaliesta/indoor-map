#!/usr/bin/env bash
# Rilis resmi (vendor, tidak ikut paket klien). Urutan lengkap dan kebijakannya:
# docs/rilis/README.md.
#   deploy/release.sh <versi> --public-key <license-public.b64> [--push <registry>] [--lewati-e2e]
#                     (--server-uji <folder instalasi> | --lewati-beban)
#
# 1. versi TAHUN.MINOR.PATCH (opsional -rc.N); tag git v<versi> harus di HEAD bila sudah ada, dan
#    dibuat di HEAD setelah semua langkah lulus bila belum;
# 2. CHANGELOG.md wajib punya bagian versi itu (kandidat rilis memakai bagian versi finalnya);
#    bila belum, draf dari judul commit sejak tag sebelumnya dicetak sebagai bahan;
# 3. pnpm check, lalu E2E (pnpm test:e2e, butuh Supabase lokal dan pnpm db:reset);
# 4. build image + paket (build-release.sh --save);
# 5. uji paket instalasi di server klien tiruan (deploy/test/uji-paket.sh);
# 6. uji beban smoke dan normal (TC-LOAD-01, 02): paket dipasang dengan upgrade.sh di server uji
#    yang sudah berisi data uji (tests/perf/README.md), lalu tests/perf/k6/run.sh;
# 7. arsip rilis di deploy/out/rilis-<versi>/: arsip paket, sha256, catatan rilis, log uji, RILIS.txt.
# --lewati-e2e hanya bila E2E commit yang sama sudah hijau di CI; --lewati-beban hanya untuk
# perbaikan darurat yang tidak menyentuh server. Keduanya tercatat di RILIS.txt.
set -euo pipefail
. "$(dirname "$0")/lib.sh"

REPO_DIR=$(dirname "$DEPLOY_DIR")
OUT_DIR="$DEPLOY_DIR/out"

usage() { die "Pemakaian: deploy/release.sh <versi> --public-key <license-public.b64> [--push <registry>] [--lewati-e2e] (--server-uji <folder instalasi> | --lewati-beban)"; }

parse_args() {
  version=${1:-}
  [ -n "$version" ] || usage
  shift
  public_key_file='' registry='' skip_e2e=false load_server='' skip_load=false
  while [ $# -gt 0 ]; do
    case $1 in
      --public-key) public_key_file=${2:-}; shift 2 || usage ;;
      --push) registry=${2:-}; shift 2 || usage; [ -n "$registry" ] || usage ;;
      --lewati-e2e) skip_e2e=true; shift ;;
      --server-uji) load_server=${2:-}; shift 2 || usage; [ -n "$load_server" ] || usage ;;
      --lewati-beban) skip_load=true; shift ;;
      *) usage ;;
    esac
  done
  [ -n "$public_key_file" ] || usage
  [ -n "$load_server" ] || $skip_load ||
    die "Uji beban wajib sebelum rilis: --server-uji <folder instalasi di server uji> (lihat tests/perf/README.md), atau --lewati-beban."
  [ -z "$load_server" ] || [ -x "$load_server/upgrade.sh" ] ||
    die "$load_server bukan folder instalasi PanduArah (upgrade.sh tidak ada)."
  # Sama dengan RELEASE_VERSION_PATTERN di packages/domain/src/changelog.ts.
  [[ $version =~ ^20[0-9]{2}\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)(-rc\.[1-9][0-9]*)?$ ]] ||
    die "Versi '$version' bukan TAHUN.MINOR.PATCH (mis. 2026.1.0, kandidat 2026.1.0-rc.1)."
  tag="v$version"
  final=${version%%-rc.*}
}

git_() { git -C "$REPO_DIR" "$@"; }

ensure_tag() {
  [ -z "$(git_ status --porcelain --untracked-files=no)" ] ||
    die "Ada perubahan yang belum di-commit. Rilis dibangun dari commit; commit atau buang dulu."
  commit=$(git_ rev-parse HEAD)
  new_tag=true
  if git_ rev-parse -q --verify "refs/tags/$tag" >/dev/null; then
    [ "$(git_ rev-parse "$tag^{commit}")" = "$commit" ] ||
      die "Tag $tag sudah ada di commit lain. Checkout tag itu, atau pakai versi baru."
    new_tag=false
  fi
  previous_tag=$(git_ describe --tags --abbrev=0 --match 'v20*' --exclude "$tag" HEAD 2>/dev/null || true)
}

# Tag baru dibuat setelah semua uji lulus, agar rilis yang gagal tidak meninggalkan tag.
create_tag() {
  $new_tag || return 0
  git_ tag -a "$tag" -m "PanduArah $version" "$commit"
  say "Tag $tag dibuat di $(git_ rev-parse --short=12 "$commit")"
}

# Bagian CHANGELOG.md versi ini, tanpa judulnya.
changelog_section() {
  awk -v v="$final" '
    /^## / { inside = ($2 == v); next }
    /^# / { inside = 0 }
    inside' "$REPO_DIR/CHANGELOG.md"
}

check_changelog() {
  notes=$(changelog_section)
  if ! grep -q '^- ' <<<"$notes"; then
    say "CHANGELOG.md belum punya bagian '## $final · <tanggal>'. Bahan dari commit ${previous_tag:-terakhir}:"
    git_ log --no-merges --format='- %s' ${previous_tag:+"$previous_tag..HEAD"} --max-count=200 | grep -E '^- T-[0-9]' || true
    die "Tulis catatan rilis untuk klien (bahasa awam) di CHANGELOG.md, commit, lalu jalankan lagi."
  fi
}

run_tests() {
  say "pnpm check"
  (cd "$REPO_DIR" && pnpm check) || die "pnpm check gagal."
  tests="pnpm check: lulus"
  if $skip_e2e; then
    tests+=$'\n'"E2E: dilewati (--lewati-e2e; pastikan E2E commit $commit hijau di CI)"
  else
    say "E2E"
    (cd "$REPO_DIR" && pnpm test:e2e) || die "E2E gagal."
    tests+=$'\n'"E2E: lulus"
  fi
}

build_package() {
  "$DEPLOY_DIR/build-release.sh" "$version" --public-key "$public_key_file" --save \
    ${registry:+--push "$registry"}
  archive="$OUT_DIR/panduarah-$version.tar.gz"
}

test_package() {
  release_dir="$OUT_DIR/rilis-$version"
  rm -rf "$release_dir"
  mkdir -p "$release_dir"
  "$DEPLOY_DIR/test/uji-paket.sh" "$archive" 2>&1 | tee "$release_dir/uji-paket.log"
  [ "${PIPESTATUS[0]}" -eq 0 ] || die "Uji paket instalasi gagal (log: $release_dir/uji-paket.log)."
  tests+=$'\n'"Uji paket instalasi: lulus (uji-paket.log)"
}

# Gerbang uji beban: smoke lalu normal pada paket yang sama, di server uji yang sudah berisi data.
load_gate() {
  if $skip_load; then
    tests+=$'\n'"Uji beban: dilewati (--lewati-beban)"
    return
  fi
  local profile
  "$load_server/upgrade.sh" "$archive" 2>&1 | tee "$release_dir/upgrade-server-uji.log"
  [ "${PIPESTATUS[0]}" -eq 0 ] || die "upgrade.sh di server uji gagal (log: $release_dir/upgrade-server-uji.log)."
  for profile in smoke normal; do
    say "Uji beban $profile"
    "$REPO_DIR/tests/perf/k6/run.sh" "$profile" "$load_server" 2>&1 | tee "$release_dir/uji-beban-$profile.log"
    [ "${PIPESTATUS[0]}" -eq 0 ] ||
      die "Uji beban $profile gagal (log: $release_dir/uji-beban-$profile.log)."
  done
  tests+=$'\n'"Uji beban smoke dan normal: lulus (uji-beban-*.log)"
}

archive_release() {
  cp "$archive" "$archive.sha256" "$release_dir/"
  { printf '# PanduArah %s\n' "$version"; changelog_section; } >"$release_dir/CATATAN-RILIS.md"
  cat >"$release_dir/RILIS.txt" <<EOF
Versi: $version
Tag: $tag
Commit: $commit
Tag sebelumnya: ${previous_tag:-—}
Dibuat: $(date -Iseconds)
Image: ${registry:+$registry/}panduarah/{web,functions,cad-converter}:$version
Registry: ${registry:-— (hanya images.tar di arsip)}
$tests
EOF
  say "Arsip rilis $version siap: $release_dir"
  say "Langkah berikutnya: git push origin $tag, lalu simpan $release_dir di arsip rilis vendor."
}

main() {
  parse_args "$@"
  ensure_tag
  check_changelog
  run_tests
  build_package
  test_package
  load_gate
  create_tag
  archive_release
}

main "$@"
