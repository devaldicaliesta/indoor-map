#!/usr/bin/env bash
# Instalasi dari paket rilis vendor (folder hasil ekstrak arsip panduarah-<versi>.tar.gz):
# cek prasyarat, buat .env (rahasia dibangkitkan di server ini), muat image dari images.tar
# (atau tarik dari registry vendor), jalankan layanan dan migrasi, pasang backup harian,
# tampilkan URL aktivasi. Tanpa terminal (otomasi), isian dibaca dari variabel lingkungan.
set -euo pipefail
. "$(dirname "$0")/lib.sh"

check_prerequisites() {
  say "Memeriksa prasyarat"
  command -v docker >/dev/null || die "Docker belum terpasang (lihat README.md)."
  docker compose version >/dev/null 2>&1 || die "Docker Compose v2 belum terpasang."
  docker info >/dev/null 2>&1 || die "Docker daemon tidak bisa diakses (jalankan sebagai root atau anggota grup docker)."
  command -v openssl >/dev/null || die "openssl belum terpasang."
  local mem_gb disk_gb
  mem_gb=$(awk '/MemTotal/ {printf "%d", $2 / 1024 / 1024}' /proc/meminfo)
  disk_gb=$(df -Pk "$DEPLOY_DIR" | awk 'NR == 2 {printf "%d", $4 / 1024 / 1024}')
  [ "$mem_gb" -ge 3 ] || say "PERINGATAN: RAM ${mem_gb} GB; minimum 4 GB (README)."
  [ "$disk_gb" -ge 20 ] || say "PERINGATAN: ruang disk kosong ${disk_gb} GB; minimum 20 GB (README)."
}

ask() {
  local var=$1 prompt=$2 default=${3:-} value=${!1:-}
  if [ -z "$value" ] && [ -t 0 ]; then
    read -r -p "$prompt${default:+ [$default]}: " value
  fi
  value=${value:-$default}
  [ -n "$value" ] || die "$var wajib diisi."
  printf -v "$var" '%s' "$value"
}

ask_secret() {
  local var=$1 prompt=$2 value=${!1:-}
  if [ -z "$value" ] && [ -t 0 ]; then
    read -r -s -p "$prompt: " value
    echo >&2
  fi
  [ -n "$value" ] || die "$var wajib diisi."
  printf -v "$var" '%s' "$value"
}

parse_args() {
  REQUESTED_MODE=${DATABASE_MODE:-}
  while [ $# -gt 0 ]; do
    case $1 in
      --database) REQUESTED_MODE=${2:-}; shift; shift || true ;;
      --database=*) REQUESTED_MODE=${1#*=}; shift ;;
      *) die "Pemakaian: install.sh [--database bundled|external]" ;;
    esac
  done
  case ${REQUESTED_MODE:-bundled} in
    bundled | external) ;;
    *) die "--database harus bundled atau external." ;;
  esac
}

external_db_env() {
  ask DB_HOST "Host PostgreSQL klien (nama atau IP, dilihat dari server ini)"
  ask DB_PORT "Port PostgreSQL" 5432
  ask DB_NAME "Nama database (sudah dibuat DBA, masih kosong)" panduarah
  ask DB_ADMIN_USER "Akun instalasi (superuser, dari DBA)"
  ask_secret DB_ADMIN_PASSWORD "Sandi akun instalasi"
  ask DB_SSLMODE "SSL: require / verify-ca / verify-full (CA di certs/db-ca.crt) / disable" require
  [[ $DB_HOST =~ ^[A-Za-z0-9._:-]+$ ]] || die "Host PostgreSQL '$DB_HOST' tidak sah."
  [[ $DB_PORT =~ ^[0-9]{1,5}$ ]] || die "Port PostgreSQL '$DB_PORT' tidak sah."
  [[ $DB_NAME =~ ^[A-Za-z_][A-Za-z0-9_]{0,62}$ ]] || die "Nama database '$DB_NAME' tidak sah (huruf, angka, _)."
  [[ $DB_ADMIN_USER =~ ^[A-Za-z_][A-Za-z0-9_]{0,62}$ ]] || die "Akun instalasi '$DB_ADMIN_USER' tidak sah (huruf, angka, _)."
  [[ $DB_ADMIN_PASSWORD =~ ^[A-Za-z0-9._~@%^+=,:/!-]+$ ]] ||
    die "Sandi akun instalasi hanya boleh huruf, angka, dan . _ ~ @ % ^ + = , : / ! -"
  case $DB_SSLMODE in
    disable | require) DB_SSLROOTCERT='' ;;
    verify-ca | verify-full)
      [ -f "$DEPLOY_DIR/certs/db-ca.crt" ] ||
        die "SSL $DB_SSLMODE butuh sertifikat CA server database di $DEPLOY_DIR/certs/db-ca.crt."
      DB_SSLROOTCERT=/certs/db-ca.crt ;;
    *) die "SSL harus disable, require, verify-ca, atau verify-full." ;;
  esac
  if [ "$DB_SSLMODE" = verify-full ] && [[ $DB_HOST =~ ^[0-9.]+$|: ]]; then
    die "SSL verify-full butuh nama host (DNS) yang tercantum di sertifikat, bukan IP $DB_HOST. Pakai nama host, atau verify-ca."
  fi
  local param=''
  [ -z "$DB_SSLROOTCERT" ] || param="'&sslrootcert=$DB_SSLROOTCERT'"
  printf '%s\n' "DATABASE_MODE=external" "DB_HOST=$DB_HOST" "DB_PORT=$DB_PORT" "DB_NAME=$DB_NAME" \
    "DB_ADMIN_USER=$DB_ADMIN_USER" "DB_ADMIN_PASSWORD=$DB_ADMIN_PASSWORD" "DB_SSLMODE=$DB_SSLMODE" \
    "DB_SSLROOTCERT=$DB_SSLROOTCERT" "DB_SSLROOTCERT_PARAM=$param"
}

b64url() { openssl base64 -A | tr '+/' '-_' | tr -d '='; }

jwt() {
  local role=$1 now header payload signature
  now=$(date +%s)
  header=$(printf '{"alg":"HS256","typ":"JWT"}' | b64url)
  payload=$(printf '{"role":"%s","iss":"supabase","iat":%d,"exp":%d}' "$role" "$now" $((now + 10 * 365 * 24 * 3600)) | b64url)
  signature=$(printf '%s.%s' "$header" "$payload" | openssl dgst -sha256 -hmac "$JWT_SECRET" -binary | b64url)
  printf '%s.%s.%s' "$header" "$payload" "$signature"
}

tls_directive() {
  case $TLS_MODE in
    auto) ask ACME_EMAIL "Email untuk Let's Encrypt"; printf '%s' "$ACME_EMAIL" ;;
    files)
      [ -f "$DEPLOY_DIR/certs/cert.pem" ] && [ -f "$DEPLOY_DIR/certs/key.pem" ] ||
        die "Sertifikat klien tidak ditemukan: letakkan certs/cert.pem dan certs/key.pem di $DEPLOY_DIR."
      printf '/certs/cert.pem /certs/key.pem' ;;
    internal) printf 'internal' ;;
    *) die "TLS_MODE harus auto, files, atau internal." ;;
  esac
}

write_env() {
  say "Membuat $ENV_FILE"
  ask ADMIN_DOMAIN "Domain Admin (mis. admin.peta.klien.co.id)"
  ask VISITOR_DOMAIN "Domain Visitor (mis. peta.klien.co.id)"
  ask API_DOMAIN "Domain API (mis. api.peta.klien.co.id)"
  ask TLS_MODE "HTTPS: auto (Let's Encrypt) / files (sertifikat klien) / internal" auto
  local tls
  tls=$(tls_directive)
  LICENSE_VENDOR_URL=${LICENSE_VENDOR_URL-}
  if [ -z "$LICENSE_VENDOR_URL" ] && [ -t 0 ]; then
    read -r -p "Alamat layanan lisensi vendor (kosong = aktivasi manual saja): " LICENSE_VENDOR_URL
  fi
  local database=''
  if [ "${REQUESTED_MODE:-bundled}" = external ]; then
    database=$(external_db_env)
  fi

  POSTGRES_PASSWORD=$(openssl rand -hex 32)
  JWT_SECRET=$(openssl rand -hex 32)
  local hook_secret anon service
  hook_secret="v1,whsec_$(openssl rand -base64 32)"
  anon=$(jwt anon)
  service=$(jwt service_role)

  umask 077
  cat >"$ENV_FILE" <<ENV
# Dibuat install.sh pada $(date -Iseconds). RAHASIA: jangan dibagikan.
# Salinannya ikut di setiap backup; tanpa file ini backup tidak bisa dipulihkan di server lain.
ADMIN_DOMAIN=$ADMIN_DOMAIN
VISITOR_DOMAIN=$VISITOR_DOMAIN
API_DOMAIN=$API_DOMAIN
TLS_DIRECTIVE='$tls'
LICENSE_VENDOR_URL=$LICENSE_VENDOR_URL
POSTGRES_PASSWORD=$POSTGRES_PASSWORD
JWT_SECRET=$JWT_SECRET
ANON_KEY=$anon
SERVICE_ROLE_KEY=$service
SEND_EMAIL_HOOK_SECRET=$hook_secret
APP_VERSION=$(release_version)
IMAGE_PREFIX=$(release_value "$DEPLOY_DIR" IMAGE_PREFIX)
ENV
  [ -z "$database" ] || printf '%s\n' "$database" >>"$ENV_FILE"
  umask 022
}

# Rahasia hook email di supabase/config.toml hanya untuk lokal (paket membawa hash-nya);
# instalasi wajib punya miliknya.
assert_own_hook_secret() {
  local dev_hash
  dev_hash=$(cat "$DEPLOY_DIR/dev-hook-secret.sha256")
  [ "$(printf '%s' "$SEND_EMAIL_HOOK_SECRET" | sha256sum | cut -d' ' -f1)" != "$dev_hash" ] ||
    die "SEND_EMAIL_HOOK_SECRET sama dengan rahasia lokal pengembangan. Hapus $ENV_FILE lalu jalankan ulang."
  [[ $SEND_EMAIL_HOOK_SECRET == v1,whsec_* ]] || die "Format SEND_EMAIL_HOOK_SECRET harus v1,whsec_<base64>."
}

# .env lama (instalasi ulang, atau dipulihkan dari backup) harus untuk versi paket ini.
assert_env_version() {
  local version
  version=$(release_version)
  [ "$APP_VERSION" = "$version" ] ||
    die ".env untuk versi $APP_VERSION, paket ini versi $version. Pakai paket versi $APP_VERSION, atau upgrade.sh untuk pembaruan."
}

assert_database_mode() {
  local mode=${DATABASE_MODE:-bundled}
  [ -z "$REQUESTED_MODE" ] || [ "$REQUESTED_MODE" = "$mode" ] ||
    die ".env memakai database $mode, bukan $REQUESTED_MODE. Mode database tidak bisa diganti lewat instalasi ulang."
}

prepare_images() {
  images_present 2>/dev/null && return 0
  fetch_images "$DEPLOY_DIR" ||
    die "Image versi $APP_VERSION tidak bisa dimuat. Belum ada layanan yang dijalankan; perbaiki lalu jalankan install.sh lagi."
  images_present || die "Image versi $APP_VERSION tidak lengkap."
}

main() {
  parse_args "$@"
  release_version >/dev/null
  check_prerequisites
  mkdir -p "$BACKUP_DIR" "$DEPLOY_DIR/certs"
  if [ -f "$ENV_FILE" ]; then
    say ".env sudah ada; rahasia lama dipakai ulang."
  else
    write_env
  fi
  load_env
  assert_env_version
  assert_own_hook_secret
  assert_database_mode
  ensure_saml_key

  prepare_images
  # Image sudah ada di Docker; arsipnya hanya memakan ruang disk.
  if [ -f "$DEPLOY_DIR/images.tar" ]; then
    rm -f "$DEPLOY_DIR/images.tar"
  fi
  if is_external_db; then
    check_external_db
    bootstrap_external_db
  fi
  say "Menjalankan layanan"
  dc up -d
  say "Menerapkan migrasi database"
  dc run --rm migrate
  health_check || die "Layanan belum sehat. Periksa: docker compose -f $DEPLOY_DIR/compose.yml logs"
  # Jadwal backup harian dan laporan Kesehatan sistem, lalu laporan pertama.
  install_schedules
  "$DEPLOY_DIR/health-report.sh" >/dev/null || say "PERINGATAN: laporan kesehatan pertama gagal."

  cat <<DONE

Instalasi versi $APP_VERSION selesai.
  1. Buka https://$ADMIN_DOMAIN/aktivasi
  2. Unggah berkas lisensi (atau aktivasi online), lalu buat Super Admin pertama.
  Visitor: https://$VISITOR_DOMAIN  ·  API: https://$API_DOMAIN
  Isi "URL publik Visitor" di Pengaturan Sistem dengan https://$VISITOR_DOMAIN
DONE
}

main "$@"
