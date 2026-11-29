import { type AuditEvent, parseCsv } from '@indoor/domain';
import { describe, expect, it } from 'vitest';
import { AUDIT_CSV_HEADER, auditCsv, auditCsvFilename } from './audit-csv';

const base: AuditEvent = {
  id: 1,
  occurredAt: '2026-11-29T03:04:05.000Z',
  action: 'data_updated',
  actor: { userId: 'u-1', name: 'Rina Editor', email: 'rina@contoh.id' },
  target: null,
  entityId: 'l-1',
  module: 'locations',
  details: {
    table: 'locations',
    label: 'Lobi',
    changes: {
      name: { from: 'Lobi', to: 'Lobi Utama' },
      description: { from: null, to: 'Dekat pintu' },
    },
  },
};

describe('auditCsv', () => {
  it('satu baris per peristiwa dengan modul, pelaku, dan perubahan sebelum → sesudah', () => {
    const rows = parseCsv(
      auditCsv([
        base,
        { ...base, id: 2, action: 'login', actor: null, module: 'security', details: {} },
      ]),
    );
    expect(rows[0]).toEqual([...AUDIT_CSV_HEADER]);
    expect(rows[1]).toEqual([
      '2026-11-29T03:04:05.000Z',
      'Data diubah',
      'Lokasi',
      'Rina Editor',
      'rina@contoh.id',
      'Lokasi · Lobi · deskripsi, nama',
      'deskripsi: — → Dekat pintu\nnama: Lobi → Lobi Utama',
    ]);
    expect(rows[2]).toEqual([
      '2026-11-29T03:04:05.000Z',
      'Masuk',
      'Akun & keamanan',
      'Sistem',
      '',
      '',
      '',
    ]);
  });

  it('nilai yang bisa dibaca spreadsheet sebagai formula dinetralkan', () => {
    const csv = auditCsv([
      {
        ...base,
        actor: { userId: 'u-2', name: '=HYPERLINK("http://jahat.test","klik")', email: '+62@x.id' },
        details: {
          table: 'locations',
          label: '@SUM(A1)',
          changes: { name: { from: '-1', to: '=1+1' } },
        },
      },
    ]);
    const [, row] = parseCsv(csv);
    expect(row?.[3]).toBe(`'=HYPERLINK("http://jahat.test","klik")`);
    expect(row?.[4]).toBe(`'+62@x.id`);
    expect(row?.[5]).toBe('Lokasi · @SUM(A1) · nama');
    expect(row?.[6]).toBe('nama: -1 → =1+1');
    expect(row?.every((cell) => !/^[=+\-@]/.test(cell))).toBe(true);
  });

  it('nama berkas memakai tanggal ekspor', () => {
    expect(auditCsvFilename(new Date('2026-11-29T20:00:00Z'))).toBe('log-audit-2026-11-29.csv');
  });
});
