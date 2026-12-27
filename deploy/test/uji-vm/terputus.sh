#!/usr/bin/env bash
# Uji pasang, perbarui, dan rollback dari arsip --save di VM yang benar-benar terputus (T-511):
#   sudo -E env "PATH=$PATH" deploy/test/uji-vm/terputus.sh <arsip-lama> <arsip-baru> <kunci-privat-lisensi>
# Ubuntu dan Docker dipasang selagi tersambung, lalu VM dimatikan dan QEMU dinyalakan ulang dengan
# restrict=on: tamu tidak bisa menghubungi host maupun internet, hanya port 22/80/443 yang diteruskan
# dari host ke VM tetap jalan (seperti PC di jaringan kantor tertutup). Keadaan terputus dibuktikan
# dari dalam VM sebelum dan sesudah setiap langkah; registry di host menyala sebagai pembanding.
# Data penanda: tujuh venue demo yang diterbitkan lewat API, dilihat lagi di Visitor setiap tahap.
# Berkas Storage dibandingkan per nama objek dan isi (sha256), tanpa folder id versi: health_check
# memanggil license-service yang menulis ulang latest.json dan graf dengan isi sama, dan Storage memberi
# id versi baru di setiap penulisan.
# Butuh juga: Node, pnpm install, Chromium Playwright, Docker di host, htpasswd.
set -euo pipefail

[ $# -eq 3 ] || { sed -n '3p' "$0" >&2; exit 2; }
. "$(dirname "$0")/lib.sh"
require_root
old_archive=$(absolute "$1") new_archive=$(absolute "$2") license_key=$(absolute "$3")
old=$(archive_version "$old_archive") new=$(archive_version "$new_archive")

disconnected() { step "$1" "/home/teknisi/cek-jaringan.sh terputus"; }

table_rows() {
  local table
  for table in venues buildings floors features locations nav_nodes nav_edges connectors closures \
    origin_points info_points publications licenses eula_acceptances; do
    sql "select '$table', count(*), md5(coalesce(string_agg(t::text, '|' order by t::text), '')) from public.$table t"
  done
  sql "select 'auth.users', count(*), md5(coalesce(string_agg(id::text || email || encrypted_password, '|' order by id), '')) from auth.users"
}

storage_files() {
  vm "cd /opt/panduarah && sudo docker compose --env-file .env exec -T storage sh -c \
    'cd /var/lib/storage && find . -type f -exec $1 {} +' </dev/null" | LC_ALL=C sort
}

fingerprint() {
  storage_files 'stat -c "%n %s %y"' >"$OUT/$1-storage-waktu.txt"
  storage_files sha256sum | sed "s#/[0-9a-f-]\{36\}$##" >"$OUT/$1-storage.txt"
  { table_rows; echo "storage|$(wc -l <"$OUT/$1-storage.txt")|$(sha256sum <"$OUT/$1-storage.txt" | cut -c1-32)"; } >"$OUT/$1.txt"
}

data_unchanged() {
  same "$(cat "$OUT/10-data-sebelum.txt" "$OUT/10-data-sebelum-storage.txt")" "$(cat "$OUT/$1.txt" "$OUT/$1-storage.txt")"
}

fill_demo_data() {
  local anon
  vm "cd /opt/panduarah && sudo docker compose --env-file .env exec -T web cat /data/caddy/pki/authorities/local/root.crt </dev/null" \
    >"$WORK/ca-caddy.crt"
  anon=$(vm "sudo sed -n 's/^ANON_KEY=//p' /opt/panduarah/.env")
  (cd "$repo" && NODE_EXTRA_CA_CERTS="$WORK/ca-caddy.crt" SUPABASE_API_URL=https://api.panduarah.test \
    SUPABASE_ANON_KEY="$anon" SEED_ADMIN_EMAIL="$ADMIN_EMAIL" SEED_ADMIN_PASSWORD="$ADMIN_PASSWORD" \
    SEED_VISITOR_URL=https://peta.panduarah.test as_caller pnpm db:seed-demo:hosted) >"$OUT/$1.log" 2>&1 ||
    { tail -40 "$OUT/$1.log" >&2; die "$1: data penanda gagal diisi"; }
  result OK "$1: tujuh venue demo diisi dan diterbitkan lewat API HTTPS dari host"
}

venue_visible() {
  admin visitor demo 'RS Demo Harapan' "$1" || die "$1: venue penanda tidak tampil di Visitor"
  result OK "$1: Visitor menampilkan peta RS Demo Harapan"
}

manual_matches() {
  local archive=$1 version=$2 expected actual
  expected=$(tar -xzOf "$archive" "panduarah-$version/manual/manual-teknisi.pdf" | sha256sum)
  actual=$(vm 'sudo cat /opt/panduarah/manual/manual-teknisi.pdf' | sha256sum)
  same "$expected" "$actual"
}

start_report "$(basename "$old_archive") → $(basename "$new_archive")"
"$here/registry-lokal.sh" "$WORK/registry"
use_domains_on_host
admin webgl || die "Browser di host tidak mendukung WebGL; peta Visitor tidak bisa diperiksa"
start_vm
install_ubuntu_and_docker
copy_to_vm "$here/cek-jaringan.sh"
step 03-masih-tersambung "/home/teknisi/cek-jaringan.sh tersambung"

say "Memutus VM: QEMU dinyalakan ulang dengan restrict=on"
stop_vm
run_qemu on serial-terputus
wait_ssh
disconnected 04-terputus-sebelum-pasang
copy_to_vm "$old_archive" "$old_archive.sha256"
step 05-pasang "$(extract_package "$old_archive") $(run_installer)"
disconnected 06-terputus-setelah-pasang
check_https 07-akses-setelah-pasang
check "07: image berjalan versi $old" runs_version panduarah "$old"

activate "$license_key"
fill_demo_data 08-data-penanda
venue_visible 09-visitor-setelah-pasang
fingerprint 10-data-sebelum

copy_to_vm "$new_archive" "$new_archive.sha256"
disconnected 11-terputus-sebelum-pembaruan
step 12-pembaruan "sudo /opt/panduarah/upgrade.sh /home/teknisi/$(basename "$new_archive")"
disconnected 13-terputus-setelah-pembaruan
check_https 14-akses-setelah-pembaruan
check "14: image berjalan versi $new" runs_version panduarah "$new"
check "14: migrasi tambahan versi baru diterapkan" same 1 "$(sql 'select count(*) from app.uji_vm')"
check "14: manual PDF di folder instalasi milik versi $new" manual_matches "$new_archive" "$new"
venue_visible 15-visitor-setelah-pembaruan
fingerprint 16-data-setelah-pembaruan
check "16: data penanda dan berkas Storage sama setelah pembaruan" \
  data_unchanged 16-data-setelah-pembaruan
sql "update public.venues set name = name || ' (diubah setelah pembaruan)' where name = 'Mal Demo Sentosa'"

say "Reboot VM selagi terputus"
reboot_vm
check_https 17-akses-setelah-reboot-terputus

disconnected 18-terputus-sebelum-rollback
step 19-rollback "sudo /opt/panduarah/rollback.sh --yes"
disconnected 20-terputus-setelah-rollback
check_https 21-akses-setelah-rollback
check "21: image berjalan versi $old" runs_version panduarah "$old"
check "21: tabel migrasi versi baru tidak ada lagi" same '' "$(sql "select to_regclass('app.uji_vm')")"
check "21: manual PDF di folder instalasi milik versi $old" manual_matches "$old_archive" "$old"
venue_visible 22-visitor-setelah-rollback
fingerprint 23-data-setelah-rollback
check "23: data penanda dan berkas Storage sama setelah rollback; perubahan sesudah pembaruan hilang" \
  data_unchanged 23-data-setelah-rollback
admin kesehatan 24-admin-setelah-rollback || die "24: Admin tidak bisa masuk setelah rollback"
result OK "24: Super Admin masuk setelah rollback"
vm "cd /opt/panduarah && sudo docker compose --env-file .env ps -a" >"$OUT/25-layanan.txt"
finish_report "Uji VM terputus lulus."
