#!/usr/bin/env bash
# Uji pemantauan server (T-597) di instalasi sungguhan di VM Ubuntu:
#   sudo -E env "PATH=$PATH" deploy/test/uji-vm/pemantauan.sh <arsip> <kunci-privat-lisensi> insiden|agen-berhenti
# Laporan hanya dibuat cron yang dipasang install.sh; skrip ini tidak pernah menjalankan
# health-report.sh. Backup juga dijalankan cron: jam di /etc/cron.d/indoor-map-backup dimajukan agar
# tidak menunggu 02.30, perintahnya tetap. Email diterima Mailpit di host lewat SMTP ber-login yang
# diatur Super Admin di Pengaturan → Sistem.
#   insiden        sertifikat instansi (TLS files); nilai laporan dibandingkan dengan VM, lalu layanan
#                  storage dihentikan, dua backup gagal, disk > 85%, RAM < 10%, sertifikat < 14 hari,
#                  satu email per kejadian, lalu pulih
#   agen-berhenti  CA internal; SMTP mati saat peringatan muncul dan email dikirim ulang setelah SMTP
#                  kembali, lalu cron berhenti: halaman basi > 15 menit, satu email > 20 menit
# Butuh juga: Node, pnpm install, Chromium Playwright, Docker di host, jq.
set -euo pipefail

[ $# -eq 3 ] || { sed -n '3p' "$0" >&2; exit 2; }
. "$(dirname "$0")/lib.sh"
require_root
archive=$(absolute "$1") license_key=$(absolute "$2") scenario=$3
case $scenario in insiden | agen-berhenti) ;; *) echo "Skenario: insiden atau agen-berhenti" >&2; exit 2 ;; esac
MAILPIT_IMAGE=axllent/mailpit:v1.35.1
MAILPIT=http://127.0.0.1:8025

start_mailpit() {
  export SMTP_PASSWORD
  SMTP_PASSWORD=$(random_password)
  docker rm -f mailpit-uji >/dev/null 2>&1 || true
  docker run -d --name mailpit-uji -p 127.0.0.1:1025:1025 -p 127.0.0.1:8025:8025 \
    -v mailpit-uji:/data -e MP_DATABASE=/data/mailpit.db \
    -e MP_SMTP_AUTH="notifikasi:$SMTP_PASSWORD" -e MP_SMTP_AUTH_ALLOW_INSECURE=1 "$MAILPIT_IMAGE" >/dev/null
}

wait_mailpit() {
  for _ in $(seq 30); do
    curl -fsS "$MAILPIT/api/v1/messages" >/dev/null 2>&1 && return 0
    sleep 1
  done
  die "Mailpit tidak menjawab"
}

alert_mails() {
  curl -fsS "$MAILPIT/api/v1/messages?limit=200" |
    jq -r '.messages[] | select(.Subject | startswith("Peringatan PanduArah")) | [.Created, .From.Address, .To[0].Address, .Subject] | @tsv' | sort
}

alert_subjects() { alert_mails | cut -f4 | sed 's/^Peringatan PanduArah: //' | sort; }

wait_alert_mail() {
  local subject=$1 deadline=$((SECONDS + $2))
  while [ "$SECONDS" -lt "$deadline" ]; do
    alert_subjects | grep -xF "$subject" >/dev/null && return 0
    sleep 10
  done
  return 1
}

mail_screenshot() {
  local subject=$1 name=$2 id
  id=$(curl -fsS "$MAILPIT/api/v1/messages?limit=200" |
    jq -r --arg subject "Peringatan PanduArah: $subject" 'first(.messages[] | select(.Subject == $subject)) | .ID')
  admin email "$MAILPIT/view/$id" "$name"
  curl -fsS "$MAILPIT/api/v1/message/$id" | jq -r '"Dari: \(.From.Address)\nKe: \(.To[0].Address)\nSubjek: \(.Subject)\n\n\(.Text)"' >"$OUT/$name.txt"
}

last_report() { sql "select coalesce(max(reported_at)::text, '') from app.server_health"; }

away_from_schedule() {
  local second
  while second=$(($(date +%s) % 300)); [ "$second" -lt 20 ] || [ "$second" -gt 285 ]; do sleep 3; done
}

wait_report() {
  local label=$1 before after deadline
  away_from_schedule
  deadline=$((SECONDS + 420))
  before=$(last_report)
  while [ "$SECONDS" -lt "$deadline" ]; do
    after=$(last_report || true)
    if [ -n "$after" ] && [ "$after" != "$before" ]; then
      printf '%s\t%s\n' "$after" "$label" | tee -a "$OUT/laporan-cron.tsv"
      return 0
    fi
    sleep 5
  done
  die "$label: cron tidak melapor dalam 7 menit"
}

alerts() { sql "select coalesce(string_agg(kind, ',' order by kind), '') from app.health_alerts"; }
backup_count() { sql 'select count(*) from app.backup_runs'; }

scheduled_backup() {
  local label=$1 before deadline
  before=$(backup_count)
  vm "set -e
    [ \$(date +%-S) -lt 45 ] || sleep 20
    sudo sed -i -E \"s/^[0-9]+ [0-9]+ \* \* \* root/\$(date -d '+1 minute' '+%-M %-H') * * * root/\" /etc/cron.d/indoor-map-backup
    grep root /etc/cron.d/indoor-map-backup" >>"$OUT/jadwal-backup.txt"
  deadline=$((SECONDS + 240))
  while [ "$SECONDS" -lt "$deadline" ]; do
    if [ "$(backup_count)" -gt "$before" ]; then
      sql "select finished_at, ok, coalesce(message, '') from app.backup_runs order by id desc limit 1" |
        sed "s/^/$label|/" | tee -a "$OUT/riwayat-backup.txt"
      return 0
    fi
    sleep 5
  done
  die "$label: backup terjadwal tidak tercatat"
}

last_backup() { sql "select ok || '|' || coalesce(message, '') from app.backup_runs order by id desc limit 1"; }

issue_certificate() {
  local days=$1 dir=$WORK/sertifikat
  mkdir -p "$dir"
  [ -f "$dir/ca.crt" ] || openssl req -x509 -newkey rsa:2048 -nodes -days 3650 -subj '/CN=CA RS Uji' \
    -keyout "$dir/ca.key" -out "$dir/ca.crt" 2>/dev/null
  openssl req -newkey rsa:2048 -nodes -subj '/CN=admin.panduarah.test' -keyout "$dir/key.pem" -out "$dir/server.csr" 2>/dev/null
  openssl x509 -req -in "$dir/server.csr" -CA "$dir/ca.crt" -CAkey "$dir/ca.key" -CAcreateserial -days "$days" \
    -extfile <(printf 'subjectAltName=DNS:%s,DNS:%s,DNS:%s' $DOMAINS) -out "$dir/server.crt" 2>/dev/null
  cat "$dir/server.crt" "$dir/ca.crt" >"$dir/cert.pem"
  copy_to_vm "$dir/cert.pem" "$dir/key.pem"
  vm 'sudo mkdir -p /opt/panduarah/certs && sudo mv cert.pem key.pem /opt/panduarah/certs/ && sudo chown root:root /opt/panduarah/certs/*.pem'
}

served_certificate() {
  openssl s_client -connect 127.0.0.1:443 -servername admin.panduarah.test </dev/null 2>/dev/null | openssl x509 -noout -enddate
}

expected_certificate() {
  [ "$tls" = internal ] || { served_certificate; return; }
  vm "cd /opt/panduarah && sudo docker compose --env-file .env exec -T web cat /data/caddy/pki/authorities/local/root.crt </dev/null" |
    openssl x509 -noout -enddate
}

compare_report() {
  local name=$1
  away_from_schedule
  vm 'bash /home/teknisi/sampel.sh' >"$OUT/$name-sampel.jsonl" &
  local sampler=$!
  wait_report "$name"
  wait "$sampler" || die "$name: pengambilan sampel di VM gagal"
  sql 'select to_jsonb(h) from app.server_health h' >"$OUT/$name-laporan.json"
  expected_certificate >"$OUT/$name-sertifikat.txt"
  served_certificate >"$OUT/$name-sertifikat-situs.txt"
  check "$name: layanan, disk, sertifikat, load, dan RAM di database sama dengan nilai di VM" \
    node "$here/banding-laporan.mjs" "$OUT/$name-laporan.json" "$OUT/$name-sampel.jsonl" "$OUT/$name-sertifikat.txt" \
    >"$OUT/$name.md"
  cat "$OUT/$name.md"
}

cron_journal() {
  vm "sudo journalctl -t CRON -o short-iso --no-pager | grep -E 'health-report|backup\.sh'" >"$OUT/jurnal-cron.txt" || true
}

reports_follow_cron() {
  local runs reports
  cron_journal
  runs=$(grep -c 'CMD (/opt/panduarah/health-report.sh' "$OUT/jurnal-cron.txt" || true)
  reports=$(wc -l <"$OUT/laporan-cron.tsv")
  printf 'cron menjalankan health-report.sh %s kali; laporan baru teramati %s kali\n' "$runs" "$reports"
  awk -F'\t' '{print $1}' "$OUT/laporan-cron.tsv" | while read -r at; do date -d "$at" +%s; done |
    awk '{ if ($1 % 300 > 60) { print "laporan tidak di menit kelipatan 5"; bad = 1 }
           if (NR == 2 && ($1 - previous < 240 || $1 - previous > 360)) { print "jarak laporan " $1 - previous " detik"; bad = 1 }
           previous = $1 } END { exit bad }' && [ "$reports" -ge 2 ] && [ "$runs" -ge "$reports" ]
}

install_and_configure() {
  tls=$1
  start_report "$(basename "$archive")" "· skenario $scenario"
  : >"$OUT/laporan-cron.tsv"
  start_mailpit
  wait_mailpit
  use_domains_on_host
  start_vm
  install_ubuntu_and_docker
  copy_to_vm "$archive" "$archive.sha256" "$here/sampel.sh"
  [ "$tls" = internal ] || issue_certificate 397
  step 03-pasang "$(extract_package "$archive") $(run_installer "$tls")
    cat /etc/cron.d/indoor-map-health /etc/cron.d/indoor-map-backup
    systemctl is-active cron"
  check_https 04-akses-dari-host
  activate "$license_key"
  admin smtp 10.0.2.2 1025 notifikasi 'Peta RS Uji <notifikasi@rs-uji.example>' 05-smtp-tersimpan ||
    die "Pengaturan SMTP di Admin gagal"
  result OK "05: SMTP diatur di Pengaturan → Sistem dan email uji diterima Mailpit"
}

scenario_incident() {
  install_and_configure files
  compare_report 06-laporan-pertama
  scheduled_backup normal
  check "07: backup terjadwal berhasil dan tercatat" same 'true|' "$(last_backup)"
  compare_report 08-laporan-kedua
  check "08: dua laporan berturut-turut dibuat cron tiap 5 menit" reports_follow_cron
  check "09: halaman Kesehatan sistem normal" admin kesehatan 09-normal 'Semua pemeriksaan normal.' 'Berhasil ·' '!Laporan server terakhir'
  check "09: belum ada email peringatan" same '' "$(alert_mails)"

  say "Membuat kejadian: storage berhenti, disk > 85%, RAM < 10%, sertifikat sisa 10 hari"
  issue_certificate 10
  vm "set -e
    cd /opt/panduarah
    sudo docker compose --env-file .env restart web
    sudo docker compose --env-file .env stop storage
    read -r size used < <(sudo df -B1 --output=size,used / | tail -n 1)
    sudo fallocate -l \$((size * 88 / 100 - used)) /var/tmp/pengisi-disk
    df -h /" >"$OUT/10-kejadian.txt" 2>&1 || die "10: kejadian gagal dibuat"
  scheduled_backup gagal-1
  check "11: backup gagal karena layanan storage berhenti" grep -q '^false|Berhenti dengan kode [1-9][0-9]* saat backup Storage' <<<"$(last_backup)"
  check "11: satu kegagalan belum memicu peringatan backup" bash -c '[[ ! $1 == *backup_failed* ]]' _ "$(alerts)"
  scheduled_backup gagal-2
  check "12: kegagalan kedua langsung memicu peringatan backup" bash -c '[[ $1 == *backup_failed* ]]' _ "$(alerts)"
  vm "sudo systemd-run --quiet --unit=uji-beban-ram python3 -c \"
import re, time
info = dict(re.findall(r'(\w+):\s+(\d+) kB', open('/proc/meminfo').read()))
size = (int(info['MemAvailable']) - int(info['MemTotal']) * 7 // 100) * 1024
block = bytearray(size)
block[::4096] = b'x' * len(block[::4096])
time.sleep(7200)
\""
  wait_report 13-kejadian
  check "13: cron memicu peringatan backup, sertifikat, disk, dan beban" \
    same backup_failed,cert_expiring,disk_high,load_high "$(alerts)"
  sql 'select to_jsonb(h) from app.server_health h' | jq . >"$OUT/13-laporan.json"
  check "13: database mencatat storage berhenti" \
    jq -e '.services[] | select(.name == "storage") | .state == "exited"' "$OUT/13-laporan.json"
  sleep 20
  expected=$(printf '%s\n' 'backup gagal 2 kali berturut-turut' 'beban server tinggi' 'disk server hampir penuh' 'sertifikat HTTPS segera berakhir')
  alert_mails >"$OUT/14-email.tsv"
  check "14: tepat satu email per kejadian sampai di Mailpit" same "$expected" "$(alert_subjects)"
  check "14: email dari pengirim SMTP ke Super Admin" \
    same "notifikasi@rs-uji.example $ADMIN_EMAIL" "$(alert_mails | awk -F'\t' '{print $2, $3}' | sort -u)"
  check "15: halaman menampilkan kelima masalah" admin kesehatan 15-peringatan \
    'Layanan bermasalah: storage.' 'Backup gagal 2 kali berturut-turut' 'saat backup Storage' \
    'terpakai 8' 'Sertifikat HTTPS admin.panduarah.test berakhir dalam' 'Beban server tinggi' '!Semua pemeriksaan normal.'
  mail_screenshot 'backup gagal 2 kali berturut-turut' 16-email-backup-gagal
  mail_screenshot 'disk server hampir penuh' 16-email-disk
  mail_screenshot 'beban server tinggi' 16-email-beban
  mail_screenshot 'sertifikat HTTPS segera berakhir' 16-email-sertifikat
  wait_report 17-kejadian-berlanjut
  sleep 20
  check "17: laporan berikutnya selama kejadian tidak mengirim email lagi" same "$expected" "$(alert_subjects)"

  say "Memulihkan: storage menyala, disk dikosongkan, RAM dilepas, sertifikat baru"
  issue_certificate 397
  vm "set -e
    sudo systemctl stop uji-beban-ram
    sudo rm -f /var/tmp/pengisi-disk
    cd /opt/panduarah
    sudo docker compose --env-file .env start storage
    sudo docker compose --env-file .env restart web" >"$OUT/18-pulih.txt" 2>&1 || die "18: pemulihan gagal"
  scheduled_backup pulih
  check "18: backup terjadwal berhasil lagi" same 'true|' "$(last_backup)"
  compare_report 19-laporan-setelah-pulih
  check "19: semua peringatan ditutup" same '' "$(alerts)"
  check "19: halaman kembali normal" admin kesehatan 19-pulih 'Semua pemeriksaan normal.' '!Layanan bermasalah'
  sleep 20
  check "19: pemulihan tidak mengirim email peringatan" same "$expected" "$(alert_subjects)"
}

scenario_agent_stopped() {
  install_and_configure internal
  compare_report 06-laporan-ca-internal
  check "06: CA internal tidak memicu peringatan" same '' "$(alerts)"
  check "07: halaman Kesehatan sistem normal" admin kesehatan 07-normal-ca-internal 'Semua pemeriksaan normal.'

  say "SMTP mati saat peringatan muncul"
  docker stop mailpit-uji >/dev/null
  vm 'cd /opt/panduarah && sudo docker compose --env-file .env stop storage' >/dev/null 2>&1
  scheduled_backup gagal-1
  scheduled_backup gagal-2
  check "08: peringatan backup muncul" same backup_failed "$(alerts)"
  sleep 20
  vm 'cd /opt/panduarah && sudo docker compose --env-file .env logs --since 10m functions' | grep account-notice >"$OUT/08-log-email.txt" || true
  docker start mailpit-uji >/dev/null
  wait_mailpit
  check "09: email yang gagal belum sampai saat SMTP baru kembali" same '' "$(alert_subjects)"
  smtp_back=$SECONDS
  check "10: email yang gagal dikirim ulang setelah SMTP kembali" wait_alert_mail 'backup gagal 2 kali berturut-turut' 900
  echo "Email sampai $((SECONDS - smtp_back)) detik setelah SMTP kembali" | tee "$OUT/10-email-ulang.txt"
  sql "select kind, created_at, coalesce(sent_at::text, 'belum terkirim') from public.account_notices" | tee -a "$OUT/10-email-ulang.txt"
  wait_report 10-setelah-smtp-kembali
  sleep 20
  check "10: hanya satu email untuk kejadian itu" same 'backup gagal 2 kali berturut-turut' "$(alert_subjects)"

  vm 'cd /opt/panduarah && sudo docker compose --env-file .env start storage' >/dev/null 2>&1
  scheduled_backup pulih
  wait_report 11-pulih
  check "11: peringatan ditutup" same '' "$(alerts)"

  say "Agen berhenti total: layanan cron dimatikan"
  stopped=$(last_report)
  vm 'sudo systemctl stop cron'
  sleep 840
  check "12: 14 menit tanpa laporan belum ditandai basi" admin kesehatan 12-belum-basi '!Laporan server terakhir'
  sleep 180
  check "13: laporan tetap yang lama" same "$stopped" "$(last_report)"
  check "13: halaman menandai laporan basi" admin kesehatan 13-basi 'Laporan server terakhir' 'Periksa jadwal cron health-report.sh'
  check "13: belum ada email sebelum 20 menit" same 'backup gagal 2 kali berturut-turut' "$(alert_subjects)"
  check "14: laporan berhenti lebih dari 20 menit mengirim email" wait_alert_mail 'laporan server berhenti' 720
  alert_mails >"$OUT/14-email.tsv"
  mail_screenshot 'laporan server berhenti' 14-email-laporan-berhenti
  sleep 310
  expected=$(printf '%s\n' 'backup gagal 2 kali berturut-turut' 'laporan server berhenti')
  check "14: pemeriksaan berikutnya tidak mengirim email lagi" same "$expected" "$(alert_subjects)"
  vm 'sudo systemctl start cron'
  wait_report 14-cron-kembali
  check "14: peringatan ditutup setelah laporan masuk lagi" same '' "$(alerts)"
  check "14: halaman normal lagi setelah cron berjalan" admin kesehatan 14-cron-kembali 'Semua pemeriksaan normal.'
}

case $scenario in
  insiden) scenario_incident ;;
  agen-berhenti) scenario_agent_stopped ;;
esac
cron_journal
vm 'sudo tail -50 /opt/panduarah/backups/backup.log; sudo cat /opt/panduarah/backups/health-report.log' >"$OUT/log-server.txt" 2>&1 || true
finish_report "Uji pemantauan ($scenario) lulus."
