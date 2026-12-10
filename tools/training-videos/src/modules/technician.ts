// Modul 4 · Teknisi: memutar ulang log asli skrip server (instalasi, backup, pemulihan, pembaruan,
// rollback) di tampilan terminal. Log diambil dari server demo dan disimpan di ../../terminal/.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Page } from '@playwright/test';
import { lineClass, stripAnsi, type TrainingModule, terminalHtml } from '../script.ts';

const LOGS = join(import.meta.dirname, '../../terminal');
const PROMPT = 'teknisi@server:/opt/panduarah$ ';

/** Ketik perintah lalu tampilkan keluaran log baris demi baris, secepat skrip aslinya terasa. */
async function run(page: Page, command: string, log?: string, lineDelayMs = 60) {
  const lines = log
    ? readFileSync(join(LOGS, log), 'utf8').trimEnd().split('\n').map(stripAnsi)
    : [];
  await page.evaluate((prompt) => {
    const term = document.getElementById('term');
    const line = document.createElement('div');
    const p = document.createElement('span');
    p.className = 'prompt';
    p.textContent = prompt;
    const cmd = document.createElement('span');
    cmd.className = 'cmd';
    line.append(p, cmd);
    term?.append(line);
  }, PROMPT);
  for (const char of command) {
    await page.evaluate((c) => {
      const cmds = document.querySelectorAll('#term .cmd');
      const last = cmds[cmds.length - 1];
      if (last) last.textContent += c;
    }, char);
    await page.waitForTimeout(35);
  }
  await page.waitForTimeout(400);
  for (const text of lines) {
    await page.evaluate(
      ({ text, cls }) => {
        const term = document.getElementById('term');
        const line = document.createElement('div');
        line.textContent = text || ' ';
        if (cls) line.className = cls;
        term?.append(line);
        // Gulir seperti terminal: baris terbaru selalu terlihat.
        if (term) term.scrollTop = term.scrollHeight;
      },
      { text, cls: lineClass(text) },
    );
    await page.waitForTimeout(lineDelayMs);
  }
}

async function clear(page: Page) {
  await page.evaluate(() => {
    const term = document.getElementById('term');
    if (term) term.textContent = '';
  });
}

export function technicianModule(): TrainingModule {
  return {
    file: 'modul-4-teknisi',
    title: 'Modul 4 · Teknisi',
    viewport: { width: 1280, height: 800 },
    scenes: [
      {
        caption:
          'Modul ini untuk teknisi server. Semua keluaran di video ini adalah log asli dari server demo PanduArah.',
        act: (page) => page.setContent(terminalHtml('Terminal server')),
      },
      {
        caption:
          'Arsip rilis dari vendor selalu disertai berkas .sha256. Periksa dulu agar arsip tidak rusak atau diubah.',
        act: (page) =>
          run(page, 'sha256sum -c panduarah-2026.1.0-rc.1.tar.gz.sha256', 'sha256.txt'),
      },
      {
        caption:
          'Ekstrak ke /opt/panduarah lalu jalankan install.sh. Skrip menanyakan domain, mode HTTPS, dan database, lalu membuat .env berisi rahasia.',
        act: (page) => run(page, 'sudo ./install.sh', 'install.txt', 60),
        holdMs: 12_000,
      },
      {
        caption:
          'Instalasi selesai: migrasi database diterapkan dan cron backup harian serta laporan kesehatan terpasang. Lanjutkan aktivasi lisensi di browser.',
        holdMs: 14_000,
      },
      {
        caption:
          'Pemeriksaan harian: semua layanan harus Up. Bandingkan dengan halaman Kesehatan sistem di Admin.',
        act: async (page) => {
          await clear(page);
          await run(page, 'sudo docker compose --env-file .env ps', 'ps.txt', 150);
        },
        holdMs: 12_000,
      },
      {
        caption:
          'Tujuh layanan: db (Postgres), auth, rest, storage, functions, cad untuk konversi DXF, dan web (Caddy) yang melayani tiga domain dengan HTTPS.',
        holdMs: 10_000,
      },
      {
        caption:
          'Log satu layanan: docker compose --env-file .env logs --tail 100 <layanan>. Kirim log ini ke vendor saat meminta dukungan.',
        holdMs: 9000,
      },
      {
        caption:
          'health-report.sh berjalan tiap 15 menit lewat cron. Bila Kesehatan sistem menulis laporan server terlambat, periksa cron ini lebih dulu.',
        holdMs: 9000,
      },
      {
        caption:
          'Backup otomatis setiap hari pukul 02.30 (disimpan 14 hari). Backup manual cukup dengan backup.sh.',
        act: async (page) => {
          await clear(page);
          await run(page, 'sudo ./backup.sh', 'backup.txt', 300);
        },
        holdMs: 10_000,
      },
      {
        caption:
          'Salin folder backups ke luar server secara berkala. Isinya database, berkas Storage, dan .env yang berisi rahasia instalasi.',
        holdMs: 10_000,
      },
      {
        caption:
          'Pemulihan: restore.sh latest memakai backup terbaru. Semua data saat ini diganti isi backup, jadi pastikan pilihannya benar.',
        act: (page) => run(page, 'sudo ./restore.sh latest --yes', 'restore.txt', 70),
        holdMs: 9000,
      },
      {
        caption:
          'Pembaruan: baca catatan rilis (CHANGELOG.md), lalu jalankan upgrade.sh dengan arsip versi baru.',
        act: async (page) => {
          await clear(page);
          await run(page, 'sudo ./upgrade.sh ~/panduarah-2026.1.0-rc.1.tar.gz', 'upgrade.txt', 90);
        },
        holdMs: 9000,
      },
      {
        caption:
          'upgrade.sh selalu membuat backup lebih dulu. Bila gagal di tengah jalan, versi lama dan datanya dipulihkan otomatis.',
        holdMs: 10_000,
      },
      {
        caption:
          'Ada masalah setelah pembaruan? rollback.sh memasang lagi versi sebelumnya beserta data dari backup sebelum pembaruan.',
        act: async (page) => {
          await clear(page);
          await run(page, 'sudo ./rollback.sh --yes', 'rollback.txt', 70);
        },
        holdMs: 9000,
      },
      {
        caption:
          'Data yang masuk setelah pembaruan ikut hilang saat rollback, jadi putuskan secepatnya dan catat alasannya.',
        holdMs: 10_000,
      },
      {
        caption:
          'Kebijakan dukungan: dua versi MINOR terakhir didukung, perbaikan keamanan kritis dirilis paling lambat 7 hari. Jadwalkan pembaruan tiap kuartal.',
        holdMs: 10_000,
      },
      {
        caption:
          'Latihan di VM uji: pasang, backup, hapus venue penanda, pulihkan, perbarui, lalu rollback. Lanjutkan ke daftar periksa kelulusan Modul 4.',
        holdMs: 9000,
      },
    ],
  };
}
