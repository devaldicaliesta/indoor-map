import { readdirSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { ADMIN_MODULES } from '@indoor/domain';
import { describe, expect, it } from 'vitest';
import {
  ADMIN_CHAPTERS,
  type Article,
  adminManualHtml,
  headingId,
  helpLinkTarget,
  inlineFontCss,
  pdfPageCount,
  technicianManualHtml,
  trainingSheetHtml,
  withFonts,
  withoutVendorSections,
} from '../src/manuals';

const ROOT = join(import.meta.dirname, '../../..');
const ARTICLES = join(ROOT, 'apps/admin/src/features/help/articles');
const META = { title: 'Manual', subtitle: 'Uji', version: '1.0.0', date: '10 Desember 2026' };

function realArticles(): Article[] {
  return readdirSync(ARTICLES)
    .filter((name) => name.endsWith('.md'))
    .map((name) => ({
      slug: basename(name, '.md'),
      markdown: readFileSync(join(ARTICLES, name), 'utf8'),
    }));
}

/** Setiap `href="#x"` di HTML harus punya `id="x"`. */
function brokenAnchors(html: string): string[] {
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id));
  return [...html.matchAll(/href="#([^"]+)"/g)]
    .map(([, target]) => target ?? '')
    .filter((target) => !ids.has(target));
}

describe('urutan bab manual Admin', () => {
  it('Mulai cepat lalu menu dalam urutan navigasi Admin', () => {
    expect(ADMIN_CHAPTERS).toEqual([
      'mulai',
      ...ADMIN_MODULES.map((module) => module.replaceAll('_', '-')),
    ]);
  });

  it('setiap artikel Bantuan menjadi bab, tidak ada yang tertinggal', () => {
    expect(
      realArticles()
        .map((article) => article.slug)
        .sort(),
    ).toEqual([...ADMIN_CHAPTERS].sort());
  });
});

describe('manual Admin', () => {
  const html = adminManualHtml(realArticles(), META);

  it('memuat sampul, daftar isi, dan setiap bab', () => {
    expect(html).toContain('<h1>Manual</h1>');
    for (const slug of ADMIN_CHAPTERS) expect(html, slug).toContain(`id="bab-${slug}"`);
    expect(html.match(/<section class="chapter">/g)).toHaveLength(ADMIN_CHAPTERS.length);
  });

  it('tautan antarartikel dan daftar isi menuju jangkar yang ada di PDF', () => {
    expect(html).not.toContain('href="/help/');
    expect(brokenAnchors(html)).toEqual([]);
  });

  it('artikel yang hilang menggagalkan build manual', () => {
    expect(() => adminManualHtml(realArticles().slice(1), META)).toThrow(/tidak ditemukan/);
  });

  it('HTML mentah di Markdown ditampilkan sebagai teks', () => {
    const articles = realArticles().map((article) =>
      article.slug === 'mulai'
        ? { ...article, markdown: `${article.markdown}\n\n<script>x()</script>\n` }
        : article,
    );
    const unsafe = adminManualHtml(articles, META);
    expect(unsafe).not.toContain('<script>');
    expect(unsafe).toContain('&lt;script&gt;');
  });
});

describe('manual teknisi', () => {
  const readme = readFileSync(join(ROOT, 'deploy/README.md'), 'utf8');
  const html = technicianManualHtml(readme, META);

  it('tanpa bagian khusus vendor', () => {
    expect(readme).toMatch(/^## .*\(vendor\)\s*$/m);
    expect(html).not.toMatch(/<h2[^>]*>[^<]*\(vendor\)/);
    expect(html).toContain('Server klien');
  });

  it('tanpa catatan trial ter-hosting dan path repo vendor', () => {
    // Klien hanya menerima image; rujukan ke berkas repo tidak bisa dibukanya.
    expect(html).not.toContain('Trial ter-hosting');
    expect(html).not.toMatch(/\b(docs|services|supabase\/functions|deploy\/hosting)\//);
  });

  it('baris perintah muat di lebar halaman PDF', () => {
    // Baris lebih panjang patah di tengah kata, dan perintahnya rusak saat disalin dari PDF.
    const blocks = withoutVendorSections(readme).match(/^```[\s\S]*?^```/gm) ?? [];
    const lines = blocks.flatMap((block) => block.split('\n'));
    expect(lines.length).toBeGreaterThan(50);
    expect(lines.filter((line) => line.length > 87)).toEqual([]);
  });

  it('tautan di dalam dokumen menuju judul yang ada', () => {
    expect(brokenAnchors(html)).toEqual([]);
  });

  it('bab di daftar isi bernomor urut, subjudul tidak ikut dihitung', () => {
    const numbers = [...html.matchAll(/<li value="(\d+)">/g)].map((match) => Number(match[1]));
    expect(numbers.length).toBeGreaterThan(1);
    expect(numbers).toEqual(numbers.map((_, index) => index + 1));
    expect(html).toContain('<li class="sub">');
  });
});

describe('fungsi pembantu', () => {
  it('membuang bagian vendor sampai judul tingkat 2 berikutnya, tidak terkecoh blok kode', () => {
    const source = [
      '# Judul',
      'Pengantar',
      '## Bagian 1 · Rilis (vendor)',
      'rahasia vendor',
      '```sh',
      '## bukan judul',
      '```',
      '### Sub vendor',
      '## Bagian 2 · Server klien',
      'isi klien',
    ].join('\n');
    expect(withoutVendorSections(source)).toBe(
      ['# Judul', 'Pengantar', '## Bagian 2 · Server klien', 'isi klien'].join('\n'),
    );
  });

  it('jangkar judul mengikuti gaya GitHub', () => {
    expect(headingId('C. Jaringan VM')).toBe('c-jaringan-vm');
    expect(headingId('Bagian 3 · Server Windows (lewat VM Ubuntu)')).toBe(
      'bagian-3--server-windows-lewat-vm-ubuntu',
    );
  });

  it('tautan Bantuan menjadi jangkar bab atau bagian', () => {
    expect(helpLinkTarget('/help/publish')).toBe('#bab-publish');
    expect(helpLinkTarget('/help/venues#georeferensi')).toBe('#venues--georeferensi');
    expect(helpLinkTarget('https://contoh.id')).toBeNull();
  });
});

describe('lembar ringkas pelatihan', () => {
  const SHEETS = join(ROOT, 'docs/pelatihan/lembar-ringkas');

  it('ada satu lembar untuk setiap peran pelatihan', () => {
    expect(readdirSync(SHEETS).sort()).toEqual([
      'admin.md',
      'editor.md',
      'operator.md',
      'teknisi.md',
    ]);
  });

  it('judul Markdown menjadi judul dokumen; HTML mentah tidak dipercaya', () => {
    const html = trainingSheetHtml('# Lembar ringkas · Uji\n\n<script>x</script>\n', META);
    expect(html).toContain('<title>Lembar ringkas · Uji</title>');
    expect(html).toContain('Versi 1.0.0 · 10 Desember 2026');
    expect(html).not.toContain('<script>');
  });

  it('menghitung halaman PDF tanpa menghitung simpul /Pages', () => {
    const pdf = (pages: number) =>
      new TextEncoder().encode(
        `<< /Type /Pages /Count ${pages} >>${' << /Type /Page /Parent 1 0 R >>'.repeat(pages)}`,
      );
    expect(pdfPageCount(pdf(1))).toBe(1);
    expect(pdfPageCount(pdf(3))).toBe(3);
  });
});

describe('font manual', () => {
  it('setiap url font aplikasi menjadi data URI, tanpa rujukan berkas tersisa', () => {
    const css = readFileSync(join(ROOT, 'packages/ui/src/styles/fonts.css'), 'utf8');
    const read: string[] = [];
    const inlined = inlineFontCss(css, (file) => {
      read.push(file);
      return readFileSync(join(ROOT, 'packages/ui/src/fonts', file));
    });
    expect(read).toContain('ibm-plex-sans-latin-400-normal.woff2');
    expect(inlined).not.toMatch(/url\("?\.\.\//);
    expect(inlined.match(/url\("data:font\/woff2;base64,/g)).toHaveLength(read.length);
  });

  it('CSS font disisipkan sebelum gaya dokumen', () => {
    const html = withFonts(adminManualHtml(realArticles(), META), '@font-face{font-family:"X"}');
    expect(html.indexOf('@font-face')).toBeGreaterThan(-1);
    expect(html.indexOf('@font-face')).toBeLessThan(html.indexOf('font-family: "IBM Plex Sans"'));
  });
});
