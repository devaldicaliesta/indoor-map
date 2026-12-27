import {
  buildSnapshot,
  type OccupancyReport,
  type OccupancyTotals,
  occupancyCsv,
  occupancyReport,
  parseCsv,
} from '@indoor/domain';
import { sampleSnapshotSource } from '@indoor/domain/fixtures/snapshot-source.ts';
import { describe, expect, it } from 'vitest';
import { FLOOR_HEAD, FREE_UNIT_HEAD } from './occupancy-format';
import { occupancyPdf } from './occupancy-pdf';

const PAGE = { width: 841.89, height: 595.28 };
const MARGIN = 51;

const totals: OccupancyTotals = {
  units: 1204,
  occupiedUnits: 602,
  comingSoonUnits: 1,
  vacantUnits: 601,
  renovationUnits: 1,
  areaM2: 1234.5,
  occupiedAreaM2: 617.25,
  vacantAreaM2: 300,
  renovationAreaM2: 317.25,
  occupancyPct: 50,
};
const CELLS = [
  ...['1.204', '602', '1', '601', '1'],
  ...['1.234,5 m²', '617,25 m²', '300 m²', '50%'],
];
const empty: OccupancyTotals = {
  units: 0,
  occupiedUnits: 0,
  comingSoonUnits: 0,
  vacantUnits: 0,
  renovationUnits: 0,
  areaM2: 0,
  occupiedAreaM2: 0,
  vacantAreaM2: 0,
  renovationAreaM2: 0,
  occupancyPct: null,
};
const freeUnit = (n: number): OccupancyReport['freeUnits'][number] => ({
  unitId: `u${n}`,
  code: `A-${String(n).padStart(3, '0')}`,
  name: `Ruang ${n}`,
  buildingName: 'Gedung A',
  floorName: 'Lantai 1',
  areaM2: 12.5,
  state: n % 2 ? 'vacant' : 'renovation',
});
const report = (over: Partial<OccupancyReport> = {}): OccupancyReport => ({
  version: 7,
  publishedAt: '2026-12-01T00:00:00Z',
  buildings: [
    {
      ...totals,
      buildingId: 'b1',
      name: 'Gedung A',
      floors: [
        { ...totals, floorId: 'f1', name: 'Lantai 1', level: 1 },
        { ...empty, floorId: 'f2', name: 'Lantai 2', level: 2 },
      ],
    },
  ],
  total: totals,
  freeUnits: [],
  unitsWithoutArea: 0,
  ...over,
});

interface Item {
  x: number;
  y: number;
  text: string;
}

const decode = (raw: string) => {
  const latin = raw.replace(/\\(\d{3}|.)/g, (_, escaped: string) =>
    escaped.length === 3 ? String.fromCharCode(Number.parseInt(escaped, 8)) : escaped,
  );
  return new TextDecoder('windows-1252').decode(Uint8Array.from(latin, (ch) => ch.charCodeAt(0)));
};

function items(pdf: string): Item[][] {
  return [...pdf.matchAll(/\nstream\n([\s\S]*?)\nendstream/g)].map(([, stream = '']) =>
    [...stream.matchAll(/^BT \/F[12] 10 Tf (\S+) (\S+) Td \((.*)\) Tj ET$/gm)].map(
      ([, x, y, raw = '']) => ({ x: Number(x), y: Number(y), text: decode(raw) }),
    ),
  );
}

function pages(pdf: string): string[][][] {
  return items(pdf).map((page) => {
    const rows = new Map<number, string[]>();
    for (const { y, text } of page) rows.set(y, [...(rows.get(y) ?? []), text]);
    return [...rows.values()];
  });
}

const rows = (pdf: string) => pages(pdf).flat();
const flat = (pdf: string) =>
  rows(pdf)
    .map((row) => row.join(' '))
    .join(' ');

describe('PDF okupansi ruang', () => {
  it('memuat venue, versi, catatan, total, dan tabel per gedung', () => {
    const pdf = occupancyPdf(report({ unitsWithoutArea: 3 }), 'Gedung Contoh');
    expect(flat(pdf)).toContain(
      'Okupansi ruang Gedung Contoh Dari versi terbit v7. Unit terisi = dipakai minimal satu lokasi (aktif, segera buka, atau nonaktif sementara). Okupansi = luas terisi ÷ luas semua unit. 3 unit belum punya luas (bukan poligon). 50% luas terisi · 602 dari 1.204 unit · 300 m² kosong',
    );
    expect(rows(pdf)).toContainEqual(['Gedung A: 50% luas terisi · 602 dari 1.204 unit']);
    expect(rows(pdf)).toContainEqual(FLOOR_HEAD);
    expect(rows(pdf)).toContainEqual(['Lantai 1', ...CELLS]);
    expect(rows(pdf)).toContainEqual(['Total gedung', ...CELLS]);
    expect(flat(occupancyPdf(report(), 'Gedung Contoh'))).not.toContain('belum punya luas');
  });

  it('angka per lantai, per gedung, dan unit tidak terisi sama dengan CSV', () => {
    const source = occupancyReport(buildSnapshot(sampleSnapshotSource()));
    const plain = (cell: string) =>
      cell === '–' ? '' : Number(cell.replace(/ m²|%|\./g, '').replace(',', '.'));
    const csv = parseCsv(occupancyCsv(source, 'Venue Uji'));
    const head = csv.findIndex((row) => row[0] === 'Gedung');
    const count = source.buildings.reduce((sum, b) => sum + b.floors.length + 1, 0);
    const expected = csv.slice(head + 1, head + 1 + count).map((row) => {
      const [, name, ...cells] = row;
      cells.splice(8, 1);
      return [name, ...cells.map((cell) => (cell === '' ? '' : Number(cell)))];
    });
    const printed = rows(occupancyPdf(source, 'Venue Uji'));
    const tables = printed
      .filter((row) => row.length === FLOOR_HEAD.length && row[0] !== FLOOR_HEAD[0])
      .map(([name, ...cells]) => [name, ...cells.map(plain)]);
    expect(tables).toEqual(expected);

    const free = csv.slice(csv.findIndex((row) => row[2] === 'Kode unit') + 1);
    expect(free.length).toBeGreaterThan(0);
    expect(
      printed
        .filter((row) => row.length === 6 && row[0] !== 'Kode unit')
        .map(([code, name, building, floor, state, area = '']) => [
          building,
          floor,
          code,
          name,
          state,
          plain(area),
        ]),
    ).toEqual(free.map((row) => [...row.slice(0, 5), Number(row[5])]));
  });

  it('persentase tanpa luas tampil sebagai tanda pisah, bukan 0%', () => {
    const pdf = occupancyPdf(report({ total: empty, buildings: [] }), 'Venue');
    expect(flat(pdf)).toContain('– luas terisi · 0 dari 0 unit · 0 m² kosong');
    expect(rows(occupancyPdf(report(), 'Venue'))).toContainEqual([
      ...['Lantai 2', '0', '0', '0', '0', '0'],
      ...['0 m²', '0 m²', '0 m²', '–'],
    ]);
  });

  it('tanpa unit kosong hanya menulis keterangan', () => {
    const pdf = occupancyPdf(report(), 'Venue');
    expect(rows(pdf).slice(-2)).toEqual([
      ['Unit tidak terisi (0)'],
      ['Semua unit di versi terbit sudah terisi.'],
    ]);
    expect(flat(pdf)).not.toContain('Kode unit');
  });

  it('nama panjang dibungkus atau dipotong; kode dan nama kosong menjadi tanda pisah', () => {
    const long = 'GEDUNG RAWAT INAP DAN PEMERIKSAAN TERPADU '.repeat(4).trim();
    const [building] = report().buildings;
    if (!building) throw new Error('fixture tanpa gedung');
    const pdf = occupancyPdf(
      report({
        buildings: [
          { ...building, name: long, floors: [{ ...totals, floorId: 'f', name: long, level: 1 }] },
        ],
        freeUnits: [
          { ...freeUnit(1), code: long, name: long, buildingName: long, floorName: long },
          { ...freeUnit(3), code: '', name: '' },
        ],
      }),
      long,
    );
    const text = flat(pdf);
    expect(text).toContain(`Okupansi ruang ${long} Dari versi`);
    expect(text).toContain(`${long}: 50% luas terisi`);
    expect(rows(pdf)).toContainEqual(['GEDUNG RAWAT INAP DAN…', ...CELLS]);
    expect(rows(pdf)).toContainEqual([
      'GEDUNG RAWAT…',
      'GEDUNG RAWAT INAP DAN PEMERIKSA…',
      'GEDUNG RAWAT INAP DAN …',
      'GEDUNG RAWAT I…',
      'Kosong',
      '12,5 m²',
    ]);
    expect(rows(pdf)).toContainEqual(['–', '–', 'Gedung A', 'Lantai 1', 'Kosong', '12,5 m²']);
    expect(Math.max(...rows(pdf).flatMap((row) => row.map((cell) => cell.length)))).toBeLessThan(
      101,
    );
  });

  it('banyak unit mengalir ke halaman berikutnya dengan judul kolom berulang', () => {
    const units = Array.from({ length: 90 }, (_, i) => freeUnit(i + 1));
    const pdf = occupancyPdf(report({ freeUnits: units }), 'Venue');
    const all = pages(pdf);
    expect(all.length).toBeGreaterThan(2);
    expect(pdf).toContain(`/Count ${all.length} >>`);
    expect(pdf.split('/MediaBox [0 0 841.89 595.28]')).toHaveLength(all.length + 1);
    for (const page of all.slice(1)) expect(page[0]).toEqual([...FREE_UNIT_HEAD, 'Luas']);
    expect(
      all
        .flat()
        .map((row) => row[0])
        .filter((code) => code?.startsWith('A-')),
    ).toEqual(units.map((unit) => unit.code));
    for (const { x, y } of items(pdf).flat()) {
      expect(x).toBeGreaterThanOrEqual(MARGIN);
      expect(x).toBeLessThan(PAGE.width - MARGIN);
      expect(y).toBeGreaterThanOrEqual(MARGIN);
      expect(y).toBeLessThan(PAGE.height - MARGIN);
    }
  });

  it('tabel lantai yang terpotong mengulang nama gedung dan judul kolom', () => {
    const [building] = report().buildings;
    if (!building) throw new Error('fixture tanpa gedung');
    const floors = Array.from({ length: 40 }, (_, i) => ({
      ...totals,
      floorId: `f${i}`,
      name: `Lantai ${i + 1}`,
      level: i + 1,
    }));
    const [, second = []] = pages(
      occupancyPdf(report({ buildings: [{ ...building, floors }] }), 'Venue'),
    );
    expect(second.slice(0, 2)).toEqual([['Gedung A'], FLOOR_HEAD]);
  });

  it('berkas tetap ASCII, tanpa karakter pengganti, dengan xref yang tepat', () => {
    const pdf = occupancyPdf(report({ freeUnits: [freeUnit(1)] }), 'Kafé “Uji” (A)');
    expect([...pdf].every((ch) => ch === '\n' || (ch >= ' ' && ch <= '~'))).toBe(true);
    expect(flat(pdf)).toContain('Kafé “Uji” (A)');
    expect(flat(pdf)).not.toContain('?');
    const xref = Number(/startxref\n(\d+)/.exec(pdf)?.[1]);
    const offsets = [...pdf.slice(xref).matchAll(/^(\d{10}) 00000 n $/gm)].map((m) => Number(m[1]));
    offsets.forEach((offset, i) => {
      expect(pdf.slice(offset).startsWith(`${i + 1} 0 obj`)).toBe(true);
    });
  });
});
