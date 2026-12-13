// Merekam video pelatihan per modul (T-606) dari server demo yang berjalan (docs/demo/README.md):
//
//   PELATIHAN_ADMIN_URL=https://admin.<domain> PELATIHAN_VISITOR_URL=https://peta.<domain> \
//   PELATIHAN_PASSWORD=<password demo> PELATIHAN_VENUE_ID=<id Bandara Demo Nusantara> node tools/training-videos/src/cli.ts --out <folder> \
//     [--modul modul-1-admin,...] [--super-admin demo@panduarah.example] [--cepat]
//
// --cepat  jeda dipersingkat dan durasi tidak diperiksa: untuk menguji naskah setelah UI berubah.
// Hasil: <modul>.webm (3–7 menit; di luar itu perintah gagal). Video tidak disimpan di repo.
// Modul Teknisi memutar ulang log asli skrip server dari tools/training-videos/terminal/.
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { adminModule } from './modules/admin.ts';
import type { Target } from './modules/common.ts';
import { editorModule } from './modules/editor.ts';
import { operatorModule } from './modules/operator.ts';
import { technicianModule } from './modules/technician.ts';
import { recordModule } from './recorder.ts';
import { durationProblem } from './script.ts';

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Variabel ${name} wajib diisi`);
  return value;
}

async function main() {
  const { values } = parseArgs({
    options: {
      out: { type: 'string' },
      modul: { type: 'string' },
      'super-admin': { type: 'string', default: 'demo@panduarah.example' },
      cepat: { type: 'boolean', default: false },
    },
  });
  if (!values.out) throw new Error('Pemakaian: cli.ts --out <folder> [--modul <nama,...>]');
  const out = resolve(values.out);
  mkdirSync(out, { recursive: true });
  const target: Target = {
    adminUrl: requireEnv('PELATIHAN_ADMIN_URL'),
    visitorUrl: requireEnv('PELATIHAN_VISITOR_URL'),
    password: requireEnv('PELATIHAN_PASSWORD'),
    superAdmin: values['super-admin'],
    venueId: requireEnv('PELATIHAN_VENUE_ID'),
  };
  const modules = [
    adminModule(target),
    editorModule(target),
    operatorModule(target),
    technicianModule(),
  ];
  const wanted = values.modul?.split(',');
  const failures: string[] = [];
  for (const module of modules.filter((m) => !wanted || wanted.includes(m.file))) {
    const { file, seconds } = await recordModule(module, out, values.cepat);
    const problem = values.cepat ? null : durationProblem(seconds);
    process.stdout.write(
      `${file}: ${Math.round(seconds)} detik${problem ? ` — ${problem}` : ''}\n`,
    );
    if (problem) failures.push(`${module.file} ${problem}`);
  }
  if (failures.length > 0) throw new Error(`Durasi di luar 3–7 menit: ${failures.join('; ')}`);
}

await main();
