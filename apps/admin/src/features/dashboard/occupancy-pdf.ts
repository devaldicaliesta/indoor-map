import {
  OCCUPANCY_STATE_LABELS,
  type OccupancyBuilding,
  type OccupancyFreeUnit,
  type OccupancyReport,
} from '@indoor/domain';
import { A4_LANDSCAPE, type PdfLine, pdfDocument, truncate } from '../analytics/pdf-document';
import { wrapText } from '../origin-points/qr-print';
import {
  BUILDING_TOTAL,
  buildingText,
  FLOOR_HEAD,
  FREE_UNIT_HEAD,
  freeUnitsText,
  m2,
  NO_FREE_UNITS,
  pct,
  sourceText,
  totalsCells,
  totalText,
} from './occupancy-format';

const LINE_CHARS = 100;
const FLOOR_CHARS = 22;
const CELL = 70;
const FREE_UNIT_COLUMNS = [
  { x: 0, chars: 13 },
  { x: 100, chars: 32 },
  { x: 335, chars: 23 },
  { x: 505, chars: 15 },
  { x: 620, chars: 9 },
];

const paragraph = (text: string, bold = false, first: Partial<PdfLine> = {}): PdfLine[] =>
  wrapText(text, LINE_CHARS).map((line, i) => ({ text: line, bold, ...(i ? {} : first) }));

const floorRow = (name: string, cells: readonly string[]): PdfLine => ({
  text: truncate(name, FLOOR_CHARS),
  cells,
  cellWidth: CELL,
});

function buildingLines(building: OccupancyBuilding): PdfLine[] {
  const [label = '', ...columns] = FLOOR_HEAD;
  const header: PdfLine = { ...floorRow(label, columns), bold: true, boldCells: true };
  const head = [{ text: truncate(building.name, LINE_CHARS), bold: true }, header];
  const caption = buildingText(building);
  return [
    ...paragraph(caption, true, { gap: 14, keep: wrapText(caption, LINE_CHARS).length + 2 }),
    header,
    ...building.floors.map((floor) => ({ ...floorRow(floor.name, totalsCells(floor)), head })),
    { ...floorRow(BUILDING_TOTAL, totalsCells(building)), head, bold: true, boldCells: true },
  ];
}

const freeUnitRow = (values: readonly string[], area: string): PdfLine => ({
  text: '',
  columns: FREE_UNIT_COLUMNS.map(({ x, chars }, i) => ({
    x,
    text: truncate(values[i] ?? '', chars),
  })),
  cells: [area],
});

const freeUnitValues = (unit: OccupancyFreeUnit) => [
  unit.code || '–',
  unit.name || '–',
  unit.buildingName,
  unit.floorName,
  OCCUPANCY_STATE_LABELS[unit.state],
];

function freeUnitLines(report: OccupancyReport): PdfLine[] {
  const title: PdfLine = { text: freeUnitsText(report), bold: true, gap: 14, keep: 3 };
  if (!report.freeUnits.length) return [title, { text: NO_FREE_UNITS }];
  const header: PdfLine = { ...freeUnitRow(FREE_UNIT_HEAD, 'Luas'), bold: true, boldCells: true };
  return [
    title,
    header,
    ...report.freeUnits.map((unit) => ({
      ...freeUnitRow(freeUnitValues(unit), m2(unit.areaM2)),
      head: [header],
    })),
  ];
}

export function occupancyPdf(report: OccupancyReport, venueName: string): string {
  return pdfDocument(
    [
      ...paragraph(`Okupansi ruang ${venueName}`, true),
      ...paragraph(sourceText(report)),
      ...paragraph(`${pct(report.total.occupancyPct)} ${totalText(report.total)}`, true, {
        gap: 8,
      }),
      ...report.buildings.flatMap(buildingLines),
      ...freeUnitLines(report),
    ],
    A4_LANDSCAPE,
  );
}
