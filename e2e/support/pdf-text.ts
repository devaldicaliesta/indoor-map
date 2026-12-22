import { readFileSync } from 'node:fs';

/** Ukuran (pt) dan potongan teks setiap halaman PDF. */
export async function pdfText(path: string) {
  const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
  const document = await pdfjs.getDocument({
    data: new Uint8Array(readFileSync(path)),
    disableFontFace: true,
  }).promise;
  const pages: { width: number; height: number; strings: string[] }[] = [];
  for (let index = 1; index <= document.numPages; index++) {
    const page = await document.getPage(index);
    const [, , width = 0, height = 0] = page.view;
    const content = await page.getTextContent();
    pages.push({
      width: Math.round(width),
      height: Math.round(height),
      strings: content.items.flatMap((item) => ('str' in item ? [item.str] : [])),
    });
  }
  return pages;
}
