export function shiftDay(day: string, days: number): string {
  return new Date(Date.parse(`${day}T00:00:00Z`) + days * 86_400_000).toISOString().slice(0, 10);
}

export function save(blob: Blob, filename: string) {
  const href = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = href;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(href), 1000);
}

/** PDF dibangun sebagai string latin-1; setiap karakter menjadi satu bita. */
export function savePdf(pdf: string, filename: string) {
  const bytes = Uint8Array.from(pdf, (ch) => ch.charCodeAt(0));
  save(new Blob([bytes], { type: 'application/pdf' }), filename);
}

export function saveCsv(csv: string, filename: string) {
  // BOM agar Excel membaca UTF-8.
  save(new Blob([`\ufeff${csv}`], { type: 'text/csv;charset=utf-8' }), filename);
}

export const number = new Intl.NumberFormat('id-ID');
