import {
  OCCUPANCY_NOTE,
  type OccupancyBuilding,
  type OccupancyReport,
  type OccupancyTotals,
} from '@indoor/domain';
import { number } from '../analytics/analytics-shared';

const area = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 2 });

export const pct = (value: number | null) => (value === null ? '–' : `${area.format(value)}%`);
export const m2 = (value: number) => `${area.format(value)} m²`;

export const FLOOR_HEAD = [
  'Lantai',
  'Unit',
  'Terisi',
  'Segera buka',
  'Kosong',
  'Renovasi',
  'Luas total',
  'Luas terisi',
  'Luas kosong',
  'Okupansi',
];
export const FREE_UNIT_HEAD = ['Kode unit', 'Nama unit', 'Gedung', 'Lantai', 'Status'];
export const BUILDING_TOTAL = 'Total gedung';
export const NO_FREE_UNITS = 'Semua unit di versi terbit sudah terisi.';

export const totalsCells = (totals: OccupancyTotals): string[] => [
  number.format(totals.units),
  number.format(totals.occupiedUnits),
  number.format(totals.comingSoonUnits),
  number.format(totals.vacantUnits),
  number.format(totals.renovationUnits),
  m2(totals.areaM2),
  m2(totals.occupiedAreaM2),
  m2(totals.vacantAreaM2),
  pct(totals.occupancyPct),
];

const unitCount = (totals: OccupancyTotals) =>
  `${number.format(totals.occupiedUnits)} dari ${number.format(totals.units)} unit`;

export const buildingText = (building: OccupancyBuilding) =>
  `${building.name}: ${pct(building.occupancyPct)} luas terisi · ${unitCount(building)}`;

export const totalText = (totals: OccupancyTotals) =>
  `luas terisi · ${unitCount(totals)} · ${m2(totals.vacantAreaM2)} kosong`;

export const freeUnitsText = (report: OccupancyReport) =>
  `Unit tidak terisi (${number.format(report.freeUnits.length)})`;

export const sourceText = (report: OccupancyReport) =>
  [
    `Dari versi terbit v${report.version}. ${OCCUPANCY_NOTE}`,
    ...(report.unitsWithoutArea
      ? [`${number.format(report.unitsWithoutArea)} unit belum punya luas (bukan poligon).`]
      : []),
  ].join(' ');
