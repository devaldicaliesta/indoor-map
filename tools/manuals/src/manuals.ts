// Manual PDF paket rilis: Markdown yang sama dengan halaman Bantuan Admin dan README paket
// instalasi, disusun menjadi satu dokumen HTML siap cetak. Tanpa IO, agar bisa diuji.
import { Marked, type Tokens } from 'marked';

/**
 * Urutan bab manual Admin: Mulai cepat, lalu menu dalam urutan navigasi Admin. Nama berkas artikel
 * = path menu (`ADMIN_MODULES` dengan `_` → `-`); test menjaga keduanya tetap sama.
 */
export const ADMIN_CHAPTERS = [
  'mulai',
  'dashboard',
  'venues',
  'map-editor',
  'locations',
  'media',
  'closures',
  'events',
  'placements',
  'origin-points',
  'publish',
  'analytics',
  'settings',
  'users',
  'integrations',
  'license',
  'system-health',
] as const;

export interface Article {
  slug: string;
  markdown: string;
}

/** Id jangkar seperti GitHub: huruf kecil, tanda baca dibuang, spasi menjadi `-`. */
export function headingId(text: string): string {
  return text
    .toLowerCase()
    .replace(/<[^>]*>/g, '')
    .replace(/[^\p{L}\p{N}\s_-]/gu, '')
    .trim()
    .replace(/\s/g, '-');
}

/** Bagian tingkat 2 yang judulnya berakhir "(vendor)" hanya untuk vendor, bukan teknisi klien. */
export function withoutVendorSections(markdown: string): string {
  const kept: string[] = [];
  let skipping = false;
  let fenced = false;
  for (const line of markdown.split('\n')) {
    if (line.startsWith('```')) fenced = !fenced;
    if (!fenced && /^##\s/.test(line)) skipping = /\(vendor\)\s*$/.test(line);
    if (!skipping) kept.push(line);
  }
  return kept.join('\n');
}

const escapeHtml = (text: string) =>
  text.replace(
    /[&<>"]/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c] ?? c,
  );

/**
 * Tautan antarartikel Bantuan (`/help/x#bagian`) menjadi jangkar di dalam PDF. Judul artikel
 * diberi awalan slug agar judul bagian yang sama di dua artikel tidak bertabrakan.
 */
export function helpLinkTarget(href: string): string | null {
  const match = /^\/help\/([a-z-]+)(?:#(.+))?$/.exec(href);
  if (!match) return null;
  const [, slug, section] = match;
  return section ? `#${slug}--${section}` : `#bab-${slug}`;
}

interface RenderedSection {
  id: string;
  title: string;
  /** Tingkat judul di Markdown sumber. */
  depth: number;
}

/** Markdown → HTML dengan id judul; `idPrefix` dipakai untuk artikel manual Admin. */
function renderMarkdown(markdown: string, idPrefix: string | null) {
  const headings: RenderedSection[] = [];
  const marked = new Marked({ gfm: true, async: false });
  marked.use({
    renderer: {
      heading(this: { parser: { parseInline(tokens: Tokens.Generic[]): string } }, token) {
        const inner = this.parser.parseInline(token.tokens);
        const base = headingId(token.text);
        const id =
          idPrefix === null ? base : token.depth === 1 ? `bab-${idPrefix}` : `${idPrefix}--${base}`;
        headings.push({ id, title: token.text, depth: token.depth });
        // Judul dokumen ada di sampul, jadi judul tingkat 1 Markdown menjadi judul bab.
        const level = Math.min(token.depth + (idPrefix === null ? 0 : 1), 6);
        return `<h${level} id="${escapeHtml(id)}">${inner}</h${level}>\n`;
      },
      link(this: { parser: { parseInline(tokens: Tokens.Generic[]): string } }, token) {
        const inner = this.parser.parseInline(token.tokens);
        const target = helpLinkTarget(token.href) ?? token.href;
        return `<a href="${escapeHtml(target)}">${inner}</a>`;
      },
      // HTML mentah di Markdown tidak dipercaya; ditampilkan sebagai teks.
      html(token) {
        return escapeHtml(token.text);
      },
    },
  });
  return { html: marked.parse(markdown) as string, headings };
}

export interface ManualMeta {
  title: string;
  subtitle: string;
  version: string;
  date: string;
}

const STYLE = `
@page { size: A4; margin: 20mm 18mm 22mm; }
* { box-sizing: border-box; }
body { font-family: "IBM Plex Sans", "Noto Sans", "DejaVu Sans", sans-serif; color: #1a1a1a;
  font-size: 10.5pt; line-height: 1.5; margin: 0; }
.cover { height: 240mm; display: flex; flex-direction: column; justify-content: center;
  border-left: 6mm solid #ffc20e; padding-left: 12mm; page-break-after: always; }
.cover .brand { font-weight: 700; font-size: 14pt; letter-spacing: 0.04em; }
.cover h1 { font-size: 28pt; margin: 6mm 0 3mm; line-height: 1.15; }
.cover .subtitle { font-size: 13pt; color: #444; }
.cover .meta { margin-top: 14mm; color: #444; }
nav.toc { page-break-after: always; }
nav.toc ol { padding-left: 10mm; }
nav.toc li { margin: 1.5mm 0; }
nav.toc li.sub { list-style: none; margin-left: 6mm; font-size: 9.5pt; color: #444; }
nav.toc a { color: inherit; text-decoration: none; }
section.chapter { page-break-before: always; }
section.chapter:first-of-type { page-break-before: auto; }
h1, h2, h3, h4 { line-height: 1.25; page-break-after: avoid; }
h2 { font-size: 18pt; border-bottom: 0.4mm solid #1a1a1a; padding-bottom: 1.5mm; }
h3 { font-size: 13pt; margin-top: 7mm; }
h4 { font-size: 11pt; }
a { color: #1a1a1a; }
code { font-family: "IBM Plex Mono", "DejaVu Sans Mono", monospace; font-size: 9pt;
  background: #f2f2f2; padding: 0 1mm; border-radius: 1mm; }
pre { background: #f2f2f2; padding: 3mm; border-radius: 1.5mm; white-space: pre-wrap;
  word-break: break-all; page-break-inside: avoid; }
pre code { padding: 0; background: none; }
table { border-collapse: collapse; width: 100%; margin: 3mm 0; page-break-inside: avoid; }
th, td { border: 0.3mm solid #bbb; padding: 1.5mm 2mm; text-align: left; vertical-align: top; }
th { background: #f2f2f2; }
blockquote { margin: 3mm 0; padding: 2mm 4mm; border-left: 1.5mm solid #ffc20e; background: #fff6d9; }
blockquote p { margin: 0; }
`;

function document(meta: ManualMeta, toc: RenderedSection[], body: string): string {
  const top = Math.min(...toc.map((entry) => entry.depth));
  // Subjudul ikut dihitung <ol>, jadi nomor bab diberikan sendiri.
  let chapter = 0;
  const items = toc
    .map((entry) => {
      const attr = entry.depth > top ? ' class="sub"' : ` value="${++chapter}"`;
      return `<li${attr}><a href="#${escapeHtml(entry.id)}">${escapeHtml(entry.title)}</a></li>`;
    })
    .join('\n');
  return `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<title>${escapeHtml(meta.title)}</title>
<style>${STYLE}</style>
</head>
<body>
<header class="cover">
  <div class="brand">PanduArah</div>
  <h1>${escapeHtml(meta.title)}</h1>
  <div class="subtitle">${escapeHtml(meta.subtitle)}</div>
  <div class="meta">Versi ${escapeHtml(meta.version)} · ${escapeHtml(meta.date)}</div>
</header>
<nav class="toc"><h2>Daftar isi</h2><ol>
${items}
</ol></nav>
${body}
</body>
</html>`;
}

/** Manual Admin: satu bab per artikel Bantuan, dalam urutan `ADMIN_CHAPTERS`. */
export function adminManualHtml(articles: readonly Article[], meta: ManualMeta): string {
  const bySlug = new Map(articles.map((article) => [article.slug, article.markdown]));
  const missing = ADMIN_CHAPTERS.filter((slug) => !bySlug.has(slug));
  if (missing.length > 0) throw new Error(`Artikel Bantuan tidak ditemukan: ${missing.join(', ')}`);
  const toc: RenderedSection[] = [];
  const chapters = ADMIN_CHAPTERS.map((slug) => {
    const { html, headings } = renderMarkdown(bySlug.get(slug) ?? '', slug);
    const title = headings.find((heading) => heading.depth === 1);
    if (title) toc.push(title);
    return `<section class="chapter">\n${html}</section>`;
  });
  return document(meta, toc, chapters.join('\n'));
}

/** Manual teknisi: README paket instalasi tanpa bagian khusus vendor. */
export function technicianManualHtml(readme: string, meta: ManualMeta): string {
  // Judul README sudah menjadi judul sampul.
  const markdown = withoutVendorSections(readme).replace(/^#\s.*\n/, '');
  const { html, headings } = renderMarkdown(markdown, null);
  const toc = headings.filter((heading) => heading.depth === 2 || heading.depth === 3);
  return document(meta, toc, `<section class="chapter">\n${html}</section>`);
}

const SHEET_STYLE = `
@page { size: A4; margin: 12mm 14mm; }
* { box-sizing: border-box; }
body { font-family: "IBM Plex Sans", "Noto Sans", "DejaVu Sans", sans-serif; color: #1a1a1a;
  font-size: 9.5pt; line-height: 1.4; margin: 0; }
header { display: flex; justify-content: space-between; align-items: baseline;
  border-bottom: 1.2mm solid #ffc20e; padding-bottom: 1.5mm; margin-bottom: 3mm; }
header .brand { font-weight: 700; letter-spacing: 0.04em; }
header .meta { color: #444; font-size: 8.5pt; }
h1 { font-size: 17pt; margin: 0 0 2mm; }
h2 { font-size: 11.5pt; margin: 4mm 0 1.5mm; }
p, ul, ol { margin: 1mm 0; }
ul, ol { padding-left: 5mm; }
li { margin: 0.6mm 0; }
code { font-family: "IBM Plex Mono", "DejaVu Sans Mono", monospace; font-size: 8.5pt;
  background: #f2f2f2; padding: 0 0.8mm; border-radius: 0.8mm; }
table { border-collapse: collapse; width: 100%; margin: 1.5mm 0; }
th, td { border: 0.3mm solid #bbb; padding: 1mm 1.5mm; text-align: left; vertical-align: top; }
th { background: #f2f2f2; }
a { color: #1a1a1a; }
`;

/** Lembar ringkas pelatihan (`docs/pelatihan/lembar-ringkas/`): satu halaman A4 tanpa sampul. */
export function trainingSheetHtml(markdown: string, meta: Pick<ManualMeta, 'version' | 'date'>) {
  const { html, headings } = renderMarkdown(markdown, null);
  const title = headings.find((heading) => heading.depth === 1)?.title ?? 'Lembar ringkas';
  return `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<title>${escapeHtml(title)}</title>
<style>${SHEET_STYLE}</style>
</head>
<body>
<header><span class="brand">PanduArah</span><span class="meta">Versi ${escapeHtml(meta.version)} · ${escapeHtml(meta.date)}</span></header>
${html}
</body>
</html>`;
}

/** Jumlah halaman PDF: objek `/Type /Page` (bukan `/Pages`, simpul pohon halaman). */
export function pdfPageCount(pdf: Uint8Array): number {
  return (
    Buffer.from(pdf)
      .toString('latin1')
      .match(/\/Type\s*\/Page(?![s\w])/g)?.length ?? 0
  );
}

/**
 * `@font-face` dari CSS font aplikasi dengan setiap `url(...)` diganti data URI, karena halaman
 * PDF dirender tanpa jaringan dan mesin vendor belum tentu memasang IBM Plex.
 */
export function inlineFontCss(css: string, readFont: (file: string) => Uint8Array): string {
  return css.replace(/url\("?(?:\.\.\/fonts\/)?([\w.-]+\.woff2)"?\)/g, (_, file: string) => {
    const data = Buffer.from(readFont(file)).toString('base64');
    return `url("data:font/woff2;base64,${data}")`;
  });
}

/** Sisipkan CSS font sebelum gaya dokumen agar nama keluarga di gaya itu menemukan font-nya. */
export function withFonts(html: string, fontCss: string): string {
  return html.replace('<head>', () => `<head>\n<style>${fontCss}</style>`);
}
