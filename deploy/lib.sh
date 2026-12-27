# Fungsi bersama skrip paket instalasi. Di-source, bukan dijalankan.
# Di server klien semua skrip ada di folder instalasi (mis. /opt/panduarah) bersama compose.yml,
# migrations/, dan release.env dari arsip rilis; di repo, folder ini adalah deploy/.
# shellcheck shell=bash disable=SC2034

DEPLOY_DIR=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)
ENV_FILE="$DEPLOY_DIR/.env"
BACKUP_DIR="$DEPLOY_DIR/backups"
RELEASES_DIR="$DEPLOY_DIR/releases"
# Isi arsip rilis selain rahasia dan data: diganti saat upgrade, disimpan untuk rollback.
RELEASE_FILES=(compose.yml lib.sh install.sh upgrade.sh rollback.sh backup.sh restore.sh migrate.sh
  health-report.sh demo.sh README.md CHANGELOG.md SUMBER-TERBUKA.md release.env dev-hook-secret.sha256 db migrations licenses
  manual windows)

say() { printf '\033[1m==>\033[0m %s\n' "$*"; }
die() { printf '\033[31mGAGAL:\033[0m %s\n' "$*" >&2; exit 1; }

is_external_db() { [ "${DATABASE_MODE:-bundled}" = external ]; }

dc() {
  local profiles=()
  is_external_db || profiles=(--profile bundled)
  docker compose --project-directory "$DEPLOY_DIR" -f "$DEPLOY_DIR/compose.yml" --env-file "$ENV_FILE" \
    "${profiles[@]}" "$@"
}

admin_psql() { dc --progress quiet --profile tools run --rm --no-deps -T --entrypoint psql migrate -v ON_ERROR_STOP=1 -X "$@"; }

# psql sebagai superuser di kontainer db: agen kesehatan dan backup menulis lewat fungsi `app.*`
# (migrasi 0061) tanpa kunci API. Skrip SQL dibaca dari stdin agar variabel `-v` bisa dipakai.
db_psql() {
  if is_external_db; then
    admin_psql -q "$@"
  else
    dc exec -T db psql -U supabase_admin -d postgres -v ON_ERROR_STOP=1 -X -q "$@"
  fi
}

# Hasil backup untuk Kesehatan sistem; gagal mencatat (mis. database mati) tidak menghentikan skrip.
record_backup() {
  local ok=$1 message=${2:-}
  printf "select app.health_backup_result(:'ok'::boolean, :'message');\n" |
    db_psql -v ok="$ok" -v message="$message" -f - >/dev/null 2>&1 ||
    printf 'Hasil backup tidak tercatat di database.\n' >&2
}

# Jadwal cron: backup harian 02.30 dan laporan kesehatan tiap 5 menit.
install_schedules() {
  if [ ! -w /etc/cron.d ]; then
    say "PERINGATAN: tidak bisa menulis /etc/cron.d. Jadwalkan $DEPLOY_DIR/backup.sh harian dan $DEPLOY_DIR/health-report.sh tiap 5 menit secara manual."
    return 0
  fi
  local path='PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin'
  printf '# Backup harian PanduArah (backup.sh), retensi 14 hari.\n%s\n30 2 * * * root %s >>%s/backup.log 2>&1\n' \
    "$path" "$DEPLOY_DIR/backup.sh" "$BACKUP_DIR" >/etc/cron.d/indoor-map-backup
  printf '# Laporan Kesehatan sistem PanduArah (health-report.sh).\n%s\n*/5 * * * * root %s >/dev/null 2>>%s/health-report.log\n' \
    "$path" "$DEPLOY_DIR/health-report.sh" "$BACKUP_DIR" >/etc/cron.d/indoor-map-health
  say "Backup harian pukul 02.30 dan laporan kesehatan tiap 5 menit terjadwal (/etc/cron.d)."
}

load_env() {
  [ -f "$ENV_FILE" ] || die ".env belum ada di $DEPLOY_DIR. Jalankan install.sh lebih dulu."
  set -a
  # shellcheck disable=SC1090
  . "$ENV_FILE"
  set +a
}

set_env() {
  local key=$1 value=$2
  if grep -q "^$key=" "$ENV_FILE"; then
    sed -i "s|^$key=.*|$key=$value|" "$ENV_FILE"
  else
    printf '%s=%s\n' "$key" "$value" >>"$ENV_FILE"
  fi
}

# Kunci penanda tangan SAML GoTrue untuk SSO Admin (T-592b): RSA 2048 PKCS#1 DER base64, format
# yang diminta GOTRUE_SAML_PRIVATE_KEY. Dibuat sekali per instalasi (juga saat upgrade dari versi
# tanpa SSO) dan tidak pernah diganti: sertifikatnya ada di metadata yang sudah dipasang di IdP klien.
ensure_saml_key() {
  [ -z "${SAML_PRIVATE_KEY:-}" ] || return 0
  local key
  key=$(openssl genrsa 2048 2>/dev/null | openssl rsa -traditional -outform DER 2>/dev/null | base64 -w0)
  [ -n "$key" ] || die "Kunci SAML gagal dibuat (openssl)."
  set_env SAML_PRIVATE_KEY "$key"
  export SAML_PRIVATE_KEY=$key
}

# Versi dan nama image dari release.env di folder rilis (dibuat build-release.sh).
release_value() {
  local dir=$1 key=$2
  sed -n "s/^$key=//p" "$dir/release.env" 2>/dev/null
}

release_version() {
  local version
  version=$(release_value "${1:-$DEPLOY_DIR}" APP_VERSION)
  [ -n "$version" ] || die "release.env tidak ada di ${1:-$DEPLOY_DIR}: ini bukan folder paket rilis."
  printf '%s' "$version"
}

# Image paket rilis dari arsip (images.tar, instalasi tanpa internet) atau dari registry vendor.
fetch_images() {
  local dir=$1
  if [ -f "$dir/images.tar" ]; then
    say "Memuat image dari images.tar"
    docker load -q -i "$dir/images.tar" >/dev/null
  else
    say "Mengunduh image dari registry"
    docker compose --project-directory "$dir" -f "$dir/compose.yml" --env-file "$ENV_FILE" \
      --profile bundled --profile tools pull -q && return 0
    case ${IMAGE_PREFIX:-} in
      */*) printf 'Periksa koneksi ke registry vendor dan login-nya: sudo docker login %s\n' "${IMAGE_PREFIX%%/*}" >&2 ;;
    esac
    return 1
  fi
}

# Setiap image compose sudah ada di mesin ini, jadi `up` tidak perlu mengunduh apa pun.
images_present() {
  local dir=${1:-$DEPLOY_DIR} image missing=()
  while read -r image; do
    docker image inspect "$image" >/dev/null 2>&1 || missing+=("$image")
  done < <(docker compose --project-directory "$dir" -f "$dir/compose.yml" --env-file "$ENV_FILE" \
    --profile bundled --profile tools config --images)
  [ ${#missing[@]} -eq 0 ] || { printf 'Image belum ada: %s\n' "${missing[*]}" >&2; return 1; }
}

# Mengganti berkas rilis di folder instalasi tanpa menyentuh .env, backups/, certs/, releases/.
# Berkas diganti lewat mv (inode baru), sehingga skrip yang sedang berjalan tidak ikut berubah.
install_release_files() {
  local from=$1 to=$2 item
  mkdir -p "$to"
  for item in "${RELEASE_FILES[@]}"; do
    [ -e "$from/$item" ] || continue
    rm -rf "$to/.$item.new"
    cp -a "$from/$item" "$to/.$item.new"
    rm -rf "$to/$item.old"
    [ -e "$to/$item" ] && mv "$to/$item" "$to/$item.old"
    mv "$to/.$item.new" "$to/$item"
    rm -rf "$to/$item.old"
  done
}

migration_count() { find "$DEPLOY_DIR/migrations" -maxdepth 1 -name '*.sql' | wc -l; }

psql_db() {
  if is_external_db; then
    admin_psql -At "$@"
  else
    dc exec -T db psql -U supabase_admin -d postgres -v ON_ERROR_STOP=1 -X -At "$@"
  fi
}

check_external_db() {
  say "Memeriksa database $DB_HOST:$DB_PORT/$DB_NAME"
  local problems
  problems=$(admin_psql -At -f /deploy/db/external-check.sql 2>&1) ||
    die "Tidak bisa terhubung ke database $DB_HOST:$DB_PORT/$DB_NAME sebagai $DB_ADMIN_USER:
$problems
Periksa DB_* di $ENV_FILE, pg_hba.conf, dan firewall server database."
  [ -z "$problems" ] || die "Database $DB_HOST:$DB_PORT/$DB_NAME belum siap:
$(printf '%s\n' "$problems" | sed 's/^/  - /')
Lihat daftar periksa DBA di README.md (Database PostgreSQL milik klien), lalu jalankan ulang."
}

bootstrap_external_db() {
  say "Menyiapkan peran dan skema di database eksternal"
  admin_psql -q -v service_password="$POSTGRES_PASSWORD" -f /deploy/db/external-bootstrap.sql >/dev/null
}

# Semua layanan menjawab lewat gateway internal dan semua migrasi rilis ini sudah diterapkan.
health_check() {
  local tries=${1:-60} i
  for ((i = 1; i <= tries; i++)); do
    if health_once 2>/dev/null; then
      say "Health check lulus."
      return 0
    fi
    sleep 5
  done
  health_once || true
  return 1
}

health_once() {
  local gw=http://127.0.0.1:8000 applied expected
  dc exec -T web wget -qO- "$gw/auth/v1/health" >/dev/null || { echo "auth belum siap" >&2; return 1; }
  dc exec -T web wget -qO- --header "apikey: $ANON_KEY" "$gw/rest/v1/" >/dev/null ||
    { echo "rest belum siap" >&2; return 1; }
  dc exec -T web wget -qO- "$gw/storage/v1/status" >/dev/null || { echo "storage belum siap" >&2; return 1; }
  # license-service membaca database dan Storage lewat gateway: bukti seluruh rantai jalan.
  dc exec -T web wget -qO- --post-data '{}' --header 'Content-Type: application/json' \
    "$gw/functions/v1/license-service" >/dev/null ||
    { echo "functions belum siap" >&2; return 1; }
  dc exec -T web test -f /srv/admin/index.html -a -f /srv/visitor/index.html || { echo "web tanpa build" >&2; return 1; }
  applied=$(psql_db -c 'select count(*) from supabase_migrations.schema_migrations') || return 1
  expected=$(migration_count)
  [ "$applied" -ge "$expected" ] || { echo "migrasi $applied/$expected" >&2; return 1; }
}
