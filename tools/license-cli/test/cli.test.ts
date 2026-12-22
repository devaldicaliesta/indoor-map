import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { beforeAll, describe, expect, it } from 'vitest';
import { PAID_FEATURES } from '../../../packages/domain/src/entitlements.ts';
import { TRIAL_QUOTA } from '../../../packages/domain/src/license.ts';
import { run } from '../src/cli';

const NOW = new Date('2026-10-03T00:00:00Z');
const dir = mkdtempSync(join(tmpdir(), 'license-cli-'));
const keys = join(dir, 'keys');
const licensePath = join(dir, 'lisensi.json');
let publicKey = '';

const issueArgs = (extra: string[] = []) => [
  'issue',
  '--key',
  join(keys, 'license-private.pkcs8.b64'),
  '--client',
  'RS Contoh Sehat',
  '--plan',
  'professional',
  '--instance',
  'inst-uji',
  '--from',
  '2026-01-01',
  '--until',
  '2027-01-01',
  '--venues',
  '2',
  '--info-points',
  '10',
  '--features',
  '3d,info_point',
  '--id',
  'LIC-UJI-1',
  '--out',
  licensePath,
  ...extra,
];

beforeAll(async () => {
  const result = await run(['keygen', '--out', keys], NOW);
  expect(result.code).toBe(0);
  publicKey = result.out.trim().split('\n').at(-1) ?? '';
});

describe('license-cli', () => {
  it('keygen menyimpan kunci privat berizin 600 dan menolak menimpa', async () => {
    // NTFS tidak menyimpan bit izin POSIX; di Windows berkas tetap dibuat tetapi izinnya tidak terbaca.
    if (process.platform !== 'win32') {
      expect(statSync(join(keys, 'license-private.pkcs8.b64')).mode & 0o777).toBe(0o600);
    }
    expect(publicKey).toMatch(/^[A-Za-z0-9+/]{43}=$/);
    expect((await run(['keygen', '--out', keys], NOW)).code).toBe(1);
  });

  it('keygen menolak folder di dalam repo', async () => {
    const inside = fileURLToPath(new URL('../.tmp-keys', import.meta.url));
    const result = await run(['keygen', '--out', inside], NOW);
    expect(result.code).toBe(1);
    expect(result.out).toContain('di luar repo');
  });

  it('issue menerbitkan lisensi yang sah menurut inspect', async () => {
    expect((await run(issueArgs(), NOW)).code).toBe(0);
    const file = JSON.parse(readFileSync(licensePath, 'utf8'));
    expect(file).toMatchObject({
      licenseId: 'LIC-UJI-1',
      client: 'RS Contoh Sehat',
      quota: { venues: 2, buildings: 1, floors: 10, infoPoints: 10 },
      features: ['3d', 'info_point'],
      instanceId: 'inst-uji',
      validFrom: '2026-01-01T00:00:00Z',
      validUntil: '2027-01-01T00:00:00Z',
    });
    const inspected = await run(['inspect', licensePath, '--public-key', publicKey], NOW);
    expect(inspected.code).toBe(0);
    expect(inspected.out).toContain('Status: SAH');
  });

  it('inspect menolak berkas yang diubah, instance lain, dan kunci vendor lain', async () => {
    await run(issueArgs(), NOW);
    const tampered = join(dir, 'diubah.json');
    writeFileSync(
      tampered,
      readFileSync(licensePath, 'utf8').replace('"venues": 2', '"venues": 9'),
    );
    const changed = await run(['inspect', tampered, '--public-key', publicKey], NOW);
    expect(changed.code).toBe(2);
    expect(changed.out).toContain('tanda tangan tidak cocok');

    const otherInstance = await run(
      ['inspect', licensePath, '--public-key', publicKey, '--instance', 'inst-lain'],
      NOW,
    );
    expect(otherInstance.out).toContain('untuk instalasi lain');

    // Kunci publik bawaan build bukan pasangan kunci uji.
    expect((await run(['inspect', licensePath], NOW)).out).toContain('tanda tangan tidak cocok');
  });

  it('issue menolak tanggal yang salah dan argumen wajib yang hilang', async () => {
    expect((await run(issueArgs(['--until', '2025-01-01']), NOW)).code).toBe(1);
    expect((await run(issueArgs(['--until', '01-01-2027']), NOW)).code).toBe(1);
    expect((await run(['issue', '--client', 'X'], NOW)).out).toContain('--key wajib diisi');
  });

  it('bisa dijalankan langsung dengan Node', () => {
    const out = execFileSync(
      process.execPath,
      [
        fileURLToPath(new URL('../src/cli.ts', import.meta.url)),
        'inspect',
        licensePath,
        '--public-key',
        publicKey,
      ],
      {
        encoding: 'utf8',
      },
    );
    expect(out).toContain('Status: SAH');
  });
});

describe('trial (T-504)', () => {
  const trialArgs = (days: string, extra: string[] = []) => [
    'issue',
    '--key',
    join(keys, 'license-private.pkcs8.b64'),
    '--client',
    'Mal Calon Klien',
    '--plan',
    'trial',
    '--instance',
    'inst-trial',
    '--from',
    '2026-10-03',
    '--days',
    days,
    '--out',
    licensePath,
    ...extra,
  ];

  it('14 dan 30 hari terbit dengan batas trial bawaan dan semua fitur; 13 dan 31 hari ditolak', async () => {
    for (const days of ['14', '30']) {
      const result = await run(trialArgs(days), NOW);
      expect(result.code, result.out).toBe(0);
      const file = JSON.parse(readFileSync(licensePath, 'utf8'));
      expect(file.plan).toBe('trial');
      expect((Date.parse(file.validUntil) - Date.parse(file.validFrom)) / 86_400_000).toBe(
        Number(days),
      );
      expect(file.quota).toEqual(TRIAL_QUOTA);
      expect(file.features).toEqual([...PAID_FEATURES]);
    }
    for (const days of ['13', '31']) {
      const result = await run(trialArgs(days), NOW);
      expect(result.code).toBe(1);
      expect(result.out).toContain('14–30 hari');
    }
    // --until yang menghasilkan 31 hari juga ditolak.
    const until = trialArgs('14').map((a) =>
      a === '--days' ? '--until' : a === '14' ? '2026-11-03' : a,
    );
    expect((await run(until, NOW)).out).toContain('14–30 hari');
  });

  it('batas trial bisa ditimpa per opsi dan berkasnya sah menurut inspect', async () => {
    const result = await run(
      trialArgs('21', ['--locations', '500', '--publish-per-day', '40']),
      NOW,
    );
    expect(result.code).toBe(0);
    const file = JSON.parse(readFileSync(licensePath, 'utf8'));
    expect(file.quota).toEqual({ ...TRIAL_QUOTA, locations: 500, publishPerDay: 40 });
    const inspect = await run(['inspect', licensePath, '--public-key', publicKey], NOW);
    expect(inspect.code, inspect.out).toBe(0);
  });

  it('paket berbayar: --days boleh, batas tambahan hanya bila diminta, --until dan --days bersamaan ditolak', async () => {
    const paid = issueArgs().filter((a, i, all) => a !== '--until' && all[i - 1] !== '--until');
    expect((await run([...paid, '--days', '365', '--users', '25'], NOW)).code).toBe(0);
    const file = JSON.parse(readFileSync(licensePath, 'utf8'));
    expect(file.quota).toEqual({ venues: 2, buildings: 1, floors: 10, infoPoints: 10, users: 25 });
    expect((await run(issueArgs(['--days', '30']), NOW)).out).toContain('bukan keduanya');
    expect((await run(issueArgs(['--users', '-1']), NOW)).code).toBe(1);
  });
});
