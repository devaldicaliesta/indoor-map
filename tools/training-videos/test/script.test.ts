import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { adminModule } from '../src/modules/admin';
import type { Target } from '../src/modules/common';
import { editorModule } from '../src/modules/editor';
import { operatorModule } from '../src/modules/operator';
import { technicianModule } from '../src/modules/technician';
import {
  captionScript,
  durationProblem,
  holdFor,
  lineClass,
  MAX_SECONDS,
  MIN_SECONDS,
  sceneHold,
  stripAnsi,
  terminalHtml,
} from '../src/script';

const ROOT = join(import.meta.dirname, '../../..');
const TARGET: Target = {
  adminUrl: 'https://admin.contoh.test',
  visitorUrl: 'https://peta.contoh.test',
  password: 'rahasia',
  superAdmin: 'super@contoh.test',
  venueId: '00000000-0000-0000-0000-000000000000',
};
const MODULES = [
  adminModule(TARGET),
  editorModule(TARGET),
  operatorModule(TARGET),
  technicianModule(),
];

describe('durasi', () => {
  it('jeda minimal 5 detik dan bertambah dengan panjang teks', () => {
    expect(holdFor('Singkat.')).toBe(5000);
    expect(holdFor(Array(20).fill('kata').join(' '))).toBe(12_000);
    expect(sceneHold({ caption: 'Singkat.', holdMs: 8000 })).toBe(8000);
  });

  it('menolak video di luar 3–7 menit', () => {
    expect(durationProblem(179)).toMatch(/terlalu pendek/);
    expect(durationProblem(180)).toBeNull();
    expect(durationProblem(420)).toBeNull();
    expect(durationProblem(421)).toMatch(/terlalu panjang/);
  });

  it('jeda naskah tiap modul saja sudah ≥3 menit (ditambah waktu aksi di layar) dan tidak melewati batas', () => {
    for (const module of MODULES) {
      const holds = module.scenes.reduce((sum, s) => sum + sceneHold(s), 0);
      expect(holds / 1000, module.file).toBeGreaterThanOrEqual(MIN_SECONDS);
      expect(holds / 1000, module.file).toBeLessThan(MAX_SECONDS);
    }
  });
});

describe('modul', () => {
  it('satu video per modul pelatihan, nama berkas sama dengan rujukan di docs/pelatihan', () => {
    const docs = readdirSync(join(ROOT, 'docs/pelatihan')).filter((f) => f.startsWith('modul-'));
    expect(docs).toHaveLength(MODULES.length);
    for (const module of MODULES) {
      const doc = docs.find((f) => f.startsWith(module.file));
      expect(doc, module.file).toBeDefined();
      const text = readFileSync(join(ROOT, 'docs/pelatihan', doc ?? ''), 'utf8');
      expect(text).toContain(`${module.file}.webm`);
    }
  });

  it('log terminal Teknisi tersedia untuk setiap perintah yang diputar', () => {
    const source = readFileSync(join(import.meta.dirname, '../src/modules/technician.ts'), 'utf8');
    const logs = [...source.matchAll(/'([a-z0-9-]+\.log)'/g)].map((m) => m[1]);
    expect(logs.length).toBeGreaterThanOrEqual(7);
    const files = readdirSync(join(import.meta.dirname, '../terminal'));
    for (const log of logs) expect(files, log).toContain(log);
  });
});

describe('teks dan terminal', () => {
  it('teks adegan dikodekan sebagai JSON, bukan disisipkan mentah', () => {
    const script = captionScript({ title: 'M', step: '1/2', text: "Klik 'Simpan' </script>" });
    expect(script).toContain('window.__pelatihanCaption = {"title":"M"');
    expect(script).toContain('"text":"Klik \'Simpan\' </script>"');
  });

  it('kode warna ANSI dibuang dan langkah skrip disorot', () => {
    const line = stripAnsi('\u001b[1m==>\u001b[0m Backup selesai');
    expect(line).toBe('==> Backup selesai');
    expect(lineClass(line)).toBe('step');
    expect(lineClass(' Container db Started')).toBe('');
  });

  it('judul terminal di-escape', () => {
    expect(terminalHtml('<b>&')).toContain('<title>&lt;b&gt;&amp;</title>');
  });
});
