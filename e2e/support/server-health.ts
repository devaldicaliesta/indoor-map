import { sql } from './license';

/** Beban CPU (load 15 menit, 4 inti) dan RAM tersedia (persen dari 16 GB). */
export interface Load {
  fifteen: number;
  memoryPercent: number;
}

/** Laporan agen `deploy/health-report.sh`, dengan disk, sertifikat, dan beban yang bisa diatur. */
export function report(usedPercent: number, certDays: number, load?: Load) {
  const expires = new Date(Date.now() + certDays * 86_400_000).toISOString();
  const json = JSON.stringify({
    ...(load && {
      load: { one: load.fifteen, five: load.fifteen, fifteen: load.fifteen, cpus: 4 },
      memory: { total: 16e9, available: load.memoryPercent * 16e7 },
    }),
    version: '1.4.0',
    services: [
      { name: 'db', state: 'running', health: 'healthy' },
      { name: 'auth', state: 'running', health: '' },
      { name: 'web', state: 'running', health: '' },
    ],
    disks: [{ path: '/var/lib/docker', total: 100 * 2 ** 30, used: usedPercent * 2 ** 30 }],
    cert: { domain: 'admin.rs-uji.id', expires_at: expires },
  });
  sql(`select app.health_report('${json}'::jsonb)`);
}

/** Hasil yang dicatat `deploy/backup.sh` lewat trap EXIT. */
export const backup = (ok: boolean, message = '') =>
  sql(`select app.health_backup_result(${ok}, '${message}')`);

/** Menghapus laporan server, riwayat backup, dan peringatan. */
export function clearHealth() {
  sql('delete from app.server_health; delete from app.backup_runs; delete from app.health_alerts;');
}
