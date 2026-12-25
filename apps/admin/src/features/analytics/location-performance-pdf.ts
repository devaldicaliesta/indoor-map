import { formatChange, type LocationPerformanceRow, previousPeriod } from '@indoor/domain';
import { type PdfLine, pdfDocument, truncate } from './pdf-document';

const TABLE = 62;

export function locationPerformancePdf(
  title: string,
  rows: readonly LocationPerformanceRow[],
  current: { from: string; to: string },
): string {
  const before = previousPeriod(current.from, current.to);
  const lines: PdfLine[] = [
    { text: title, bold: true },
    { text: `Periode ${current.from} s.d. ${current.to}` },
    { text: `Pembanding ${before.from} s.d. ${before.to}`, gap: 0 },
    {
      text: 'Lokasi',
      bold: true,
      gap: 8,
      cells: ['Dibuka', 'Rute', 'Total', 'Sebelumnya', 'Ubah'],
      cellWidth: TABLE,
    },
    ...rows.map((r) => ({
      text: truncate(r.name, 40),
      cells: [
        r.opened,
        r.routed,
        r.total,
        r.previousTotal,
        r.total || r.previousTotal ? formatChange(r.change) : '-',
      ],
      cellWidth: TABLE,
    })),
  ];
  if (!rows.length) lines.push({ text: 'Belum ada lokasi di peta terbit' });
  return pdfDocument(lines);
}
