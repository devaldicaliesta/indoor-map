import { ANALYTICS_KIND_LABELS, type AnalyticsKind } from './analytics';
import { CROWD_DISCLAIMER } from './crowd';
import { neutralizeCsvFormula, toCsv } from './csv';

export const CROWD_WEEKDAYS = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];

/** Sel bernilai 0 bisa berarti tidak ada data atau disaring ambang anonimitas; keduanya dikosongkan. */
export const CROWD_EMPTY_CELL_NOTE = 'Sel kosong: tidak ada data atau di bawah ambang anonimitas.';

export interface CrowdReportPlace {
  /** `kind:id` tempat; tidak ikut diekspor. */
  id: string;
  label: string;
  opened: number;
  routed: number;
  total: number;
}

export interface CrowdReportPath {
  /** Id ruas; tidak ikut diekspor. */
  id: string;
  label: string;
  lengthM: number;
  count: number;
}

/** Isi tampilan Keramaian yang diekspor; CSV dan PDF dibuat dari objek yang sama. */
export interface CrowdReport {
  title: string;
  from: string;
  to: string;
  /** Gedung dan lantai yang sedang ditampilkan. */
  scope: string;
  places: CrowdReportPlace[];
  paths: CrowdReportPath[];
  /** Hitungan yang sasarannya tidak ada di peta aktif, untuk semua lantai. */
  outside: { places: number; paths: number };
  /** Hanya jenis yang punya data, `[hari 0–6, Senin dulu][jam 0–23]`. */
  hours: { kind: AnalyticsKind; grid: number[][] }[];
}

export const CROWD_OUTSIDE_LABEL = 'Di luar peta saat ini (semua lantai)';

export const CROWD_HOURS = Array.from({ length: 24 }, (_, hour) => hour);

export const crowdHourLabel = (hour: number) => String(hour).padStart(2, '0');

const cell = (count: number) => (count ? String(count) : '');

export function crowdHasData(grid: readonly (readonly number[])[]): boolean {
  return grid.some((row) => row.some((count) => count > 0));
}

export function crowdCsv(report: CrowdReport): string {
  const rows: string[][] = [
    [report.title],
    ['Periode', report.from, report.to],
    ['Cakupan', report.scope],
    ['Catatan', CROWD_DISCLAIMER],
    ['Catatan', CROWD_EMPTY_CELL_NOTE],
    [],
    ['Tempat', 'Dibuka', 'Rute ke sini', 'Total'],
    ...report.places.map((p) => [p.label, cell(p.opened), cell(p.routed), String(p.total)]),
    [CROWD_OUTSIDE_LABEL, '', '', String(report.outside.places)],
    [],
    ['Ruas jalur', 'Panjang (m)', 'Rute melewati'],
    ...report.paths.map((p) => [p.label, String(Math.round(p.lengthM)), String(p.count)]),
    [CROWD_OUTSIDE_LABEL, '', String(report.outside.paths)],
  ];
  for (const { kind, grid } of report.hours) {
    rows.push(
      [],
      [`Jam sibuk: ${ANALYTICS_KIND_LABELS[kind]}`, ...CROWD_HOURS.map(crowdHourLabel)],
      ...grid.map((row, day) => [CROWD_WEEKDAYS[day] ?? '', ...row.map(cell)]),
    );
  }
  return toCsv(rows.map((row) => row.map(neutralizeCsvFormula)));
}
