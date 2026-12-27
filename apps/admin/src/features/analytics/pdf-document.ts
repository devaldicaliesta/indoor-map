import { pdfString } from '../origin-points/qr-print';

const MM = 72 / 25.4;
const A4 = { width: 210 * MM, height: 297 * MM };
export const A4_LANDSCAPE = { width: A4.height, height: A4.width };
const MARGIN = 18 * MM;
const LINE = 15;
const SIZE = 10;
const MAX_LABEL = 70;

/** Lebar glyph Helvetica per 1000 em; angka sama lebar sehingga kolom angka rata kanan. */
const NARROW = new Set([' ', '.', ',', '/', ':', '(', ')']);
const glyphWidth = (ch: string) => (NARROW.has(ch) ? 278 : ch === '-' ? 333 : 556);

const fixed = (n: number) => n.toFixed(2).replace(/\.?0+$/, '');

export interface PdfLine {
  text: string;
  bold?: boolean;
  /** Jarak tambahan di atas baris (pt). */
  gap?: number;
  /** Kolom rata kanan dari tepi kanan halaman; kolom terakhir di tepi kanan. */
  cells?: readonly (string | number)[];
  /** Lebar setiap kolom (pt). */
  cellWidth?: number;
  boldCells?: boolean;
  columns?: readonly { x: number; text: string }[];
  keep?: number;
  head?: readonly PdfLine[];
}

export const truncate = (text: string, max = MAX_LABEL) =>
  text.length > max ? `${text.slice(0, max - 1)}…` : text;

function textOp(font: 'F1' | 'F2', x: number, y: number, text: string): string {
  return `BT /${font} ${SIZE} Tf ${fixed(x)} ${fixed(y)} Td ${pdfString(text)} Tj ET`;
}

function cellOps(line: PdfLine, y: number, pageWidth: number): string[] {
  const cells = line.cells ?? [];
  const width = line.cellWidth ?? 60;
  return cells.map((cell, i) => {
    const text = String(cell);
    const right = pageWidth - MARGIN - (cells.length - 1 - i) * width;
    const textWidth = [...text].reduce((sum, ch) => sum + glyphWidth(ch), 0) * (SIZE / 1000);
    return textOp(line.boldCells ? 'F2' : 'F1', right - textWidth, y, text);
  });
}

function pages(all: readonly PdfLine[], page: typeof A4): string[] {
  const streams: string[] = [];
  let ops: string[] = [];
  let y = page.height - MARGIN;
  const flush = () => {
    streams.push(ops.join('\n'));
    ops = [];
    y = page.height - MARGIN;
  };
  const draw = (line: PdfLine) => {
    y -= LINE + (line.gap ?? 0);
    const font = line.bold ? 'F2' : 'F1';
    if (line.text) ops.push(textOp(font, MARGIN, y, line.text));
    for (const { x, text } of line.columns ?? []) ops.push(textOp(font, MARGIN + x, y, text));
    ops.push(...cellOps(line, y, page.width));
  };
  for (const line of all) {
    if (y - LINE * (line.keep ?? 1) - (line.gap ?? 0) < MARGIN) {
      flush();
      line.head?.forEach(draw);
    }
    draw(line);
  }
  if (ops.length) flush();
  return streams;
}

/** PDF A4 berisi baris teks dengan kolom angka; Helvetica bawaan, tanpa pustaka tambahan. */
export function pdfDocument(lines: readonly PdfLine[], page = A4): string {
  const streams = pages(lines, page);
  const first = 5;
  const kids = streams.map((_, i) => `${first + i * 2} 0 R`).join(' ');
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    `<< /Type /Pages /Kids [${kids}] /Count ${streams.length} >>`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
    ...streams.flatMap((stream, i) => [
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${fixed(page.width)} ${fixed(page.height)}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${first + i * 2 + 1} 0 R >>`,
      `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`,
    ]),
  ];
  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [];
  objects.forEach((body, i) => {
    offsets.push(pdf.length);
    pdf += `${i + 1} 0 obj\n${body}\nendobj\n`;
  });
  const xref = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const offset of offsets) pdf += `${String(offset).padStart(10, '0')} 00000 n \n`;
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return pdf;
}
