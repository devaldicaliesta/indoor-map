#!/usr/bin/env bash
# Lingkungan demo penjualan (T-605). Hanya untuk server demo vendor, bukan server klien.
#   demo.sh simpan  jadikan isi instalasi saat ini titik awal demo (backups/demo-awal), nyalakan
#                   banner "Demo", dan jadwalkan reset setiap malam pukul 01.30
#   demo.sh reset   kembalikan instalasi ke titik awal demo (data yang dibuat saat demo hilang)
# Panduan lengkap: docs/demo/README.md di repo.
set -euo pipefail
. "$(dirname "$0")/lib.sh"

SNAPSHOT="$BACKUP_DIR/demo-awal"

save_snapshot() {
  load_env
  local made
  made=$("$DEPLOY_DIR/backup.sh")
  # Nama tanpa awalan tanggal: retensi 14 hari backup.sh tidak menyentuhnya.
  rm -rf "$SNAPSHOT"
  mv "$made" "$SNAPSHOT"
  set_env PANDUARAH_DEMO 1
  load_env
  dc up -d web >/dev/null
  install_reset_schedule
  say "Titik awal demo disimpan di $SNAPSHOT (versi $(cat "$SNAPSHOT/version"))."
}

install_reset_schedule() {
  if [ ! -w /etc/cron.d ]; then
    say "PERINGATAN: tidak bisa menulis /etc/cron.d. Jadwalkan '$DEPLOY_DIR/demo.sh reset' setiap malam secara manual."
    return 0
  fi
  local path='PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin'
  # 01.30, sebelum backup harian 02.30, agar keduanya tidak berebut layanan yang sedang dihentikan.
  printf '# Reset demo PanduArah ke titik awal (demo.sh reset).\n%s\n30 1 * * * root %s reset >>%s/demo-reset.log 2>&1\n' \
    "$path" "$DEPLOY_DIR/demo.sh" "$BACKUP_DIR" >/etc/cron.d/indoor-map-demo
  say "Reset demo terjadwal setiap malam pukul 01.30 (/etc/cron.d/indoor-map-demo)."
}

reset_demo() {
  [ -f "$SNAPSHOT/complete" ] || die "Titik awal demo belum ada. Jalankan '$0 simpan' lebih dulu."
  local started=$SECONDS
  say "Reset demo dimulai $(date -Iseconds)"
  "$DEPLOY_DIR/restore.sh" "$SNAPSHOT" --yes
  say "Reset demo selesai dalam $((SECONDS - started)) detik."
}

case ${1:-} in
  simpan) save_snapshot ;;
  reset) reset_demo ;;
  *) die "Pemakaian: demo.sh simpan|reset" ;;
esac
