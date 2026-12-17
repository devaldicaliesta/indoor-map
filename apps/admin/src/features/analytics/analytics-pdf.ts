import {
  ANALYTICS_KIND_LABELS,
  ANALYTICS_KINDS,
  type AnalyticsSection,
  type AnalyticsSummary,
} from '@indoor/domain';
import { type PdfLine, pdfDocument, truncate } from './pdf-document';

function lines(title: string, summary: AnalyticsSummary, sections: AnalyticsSection[]): PdfLine[] {
  const out: PdfLine[] = [
    { text: title, bold: true },
    { text: `Periode ${summary.from} s.d. ${summary.to}`, gap: 8 },
    { text: 'Ringkasan', bold: true },
    ...ANALYTICS_KINDS.map((kind) => ({
      text: ANALYTICS_KIND_LABELS[kind],
      cells: [summary.totals[kind]],
    })),
  ];
  out.push({ text: '' }, { text: 'Tren harian', bold: true });
  out.push({
    text: `Tanggal: ${ANALYTICS_KINDS.map((k) => ANALYTICS_KIND_LABELS[k]).join(' / ')}`,
  });
  for (const day of summary.trend) {
    out.push({ text: day.day, cells: [ANALYTICS_KINDS.map((k) => day[k]).join(' / ')] });
  }
  for (const section of sections) {
    out.push({ text: '' }, { text: section.title, bold: true });
    if (!section.rows.length) out.push({ text: 'Belum ada data' });
    for (const row of section.rows) out.push({ text: truncate(row.label), cells: [row.count] });
  }
  return out;
}

export function analyticsPdf(
  title: string,
  summary: AnalyticsSummary,
  sections: AnalyticsSection[],
): string {
  return pdfDocument(lines(title, summary, sections));
}
