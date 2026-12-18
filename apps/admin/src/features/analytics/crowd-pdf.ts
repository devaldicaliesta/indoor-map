import {
  ANALYTICS_KIND_LABELS,
  CROWD_DISCLAIMER,
  CROWD_EMPTY_CELL_NOTE,
  CROWD_HOURS,
  CROWD_OUTSIDE_LABEL,
  CROWD_WEEKDAYS,
  type CrowdReport,
  crowdHourLabel,
} from '@indoor/domain';
import { type PdfLine, pdfDocument, truncate } from './pdf-document';

const TABLE = 80;
const LABEL = 40;
const blank = (count: number) => (count ? count : '');

function tables(report: CrowdReport): PdfLine[] {
  return [
    { text: '' },
    { text: 'Tempat', bold: true, cells: ['Dibuka', 'Rute ke sini', 'Total'], cellWidth: TABLE },
    ...(report.places.length ? [] : [{ text: 'Belum ada data' }]),
    ...report.places.map((p) => ({
      text: truncate(p.label, LABEL),
      cells: [blank(p.opened), blank(p.routed), p.total],
      cellWidth: TABLE,
    })),
    { text: CROWD_OUTSIDE_LABEL, cells: ['', '', report.outside.places], cellWidth: TABLE },
    { text: '' },
    { text: 'Ruas jalur', bold: true, cells: ['Panjang (m)', 'Rute melewati'], cellWidth: TABLE },
    ...(report.paths.length ? [] : [{ text: 'Belum ada data' }]),
    ...report.paths.map((p) => ({
      text: truncate(p.label, LABEL),
      cells: [Math.round(p.lengthM), p.count],
      cellWidth: TABLE,
    })),
    { text: CROWD_OUTSIDE_LABEL, cells: ['', report.outside.paths], cellWidth: TABLE },
  ];
}

/** Jam sebagai baris dan hari sebagai kolom agar 7 kolom muat di A4 tegak. */
function hours(report: CrowdReport): PdfLine[] {
  return report.hours.flatMap(({ kind, grid }) => [
    { text: '' },
    {
      text: `Jam sibuk: ${ANALYTICS_KIND_LABELS[kind]}`,
      bold: true,
      cells: CROWD_WEEKDAYS.map((day) => day.slice(0, 3)),
    },
    ...CROWD_HOURS.map((hour) => ({
      text: `${crowdHourLabel(hour)}.00`,
      cells: grid.map((row) => blank(row[hour] ?? 0)),
    })),
  ]);
}

export function crowdPdf(report: CrowdReport): string {
  return pdfDocument([
    { text: report.title, bold: true },
    { text: `Periode ${report.from} s.d. ${report.to}`, gap: 8 },
    { text: `Cakupan: ${report.scope}` },
    { text: CROWD_DISCLAIMER, bold: true },
    { text: CROWD_EMPTY_CELL_NOTE },
    ...tables(report),
    ...hours(report),
  ]);
}
