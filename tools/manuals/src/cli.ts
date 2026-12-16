// Membuat manual PDF untuk paket rilis (dipanggil deploy/build-release.sh di mesin vendor):
//
//   node tools/manuals/src/cli.ts --out <folder> [--root <checkout>] [--version <versi>]
//
// --root  checkout sumber (bawaan: repo ini); build-release.sh memberi salinan `git archive`.
// Hasil: manual-admin.pdf, manual-teknisi.pdf, dan lembar-ringkas-<peran>.pdf (pelatihan, T-606;
// masing-masing wajib tepat satu halaman). Chromium dari Playwright (sama dengan E2E):
// pasang sekali dengan `pnpm --filter @indoor/e2e exec playwright install chromium`.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { chromium } from '@playwright/test';
import {
  type Article,
  adminManualHtml,
  inlineFontCss,
  type ManualMeta,
  pdfPageCount,
  technicianManualHtml,
  trainingSheetHtml,
  withFonts,
} from './manuals.ts';

const ARTICLES_DIR = 'apps/admin/src/features/help/articles';
const INSTALL_README = 'deploy/README.md';
const TRAINING_SHEETS = 'docs/pelatihan/lembar-ringkas';
const FONTS_DIR = 'packages/ui/src/fonts';
const FONTS_CSS = 'packages/ui/src/styles/fonts.css';

function readArticles(root: string): Article[] {
  const dir = join(root, ARTICLES_DIR);
  return readdirSync(dir)
    .filter((name) => name.endsWith('.md'))
    .map((name) => ({
      slug: basename(name, '.md'),
      markdown: readFileSync(join(dir, name), 'utf8'),
    }));
}

function fontCss(root: string): string {
  return inlineFontCss(readFileSync(join(root, FONTS_CSS), 'utf8'), (file) =>
    readFileSync(join(root, FONTS_DIR, file)),
  );
}

async function printPdf(html: string, file: string, pageNumbers = true) {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    // Tanpa jaringan: manual tidak boleh bergantung pada sumber dari internet.
    await page.route('**/*', (route) => route.abort());
    await page.setContent(html, { waitUntil: 'load' });
    return await page.pdf({
      path: file,
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true,
      displayHeaderFooter: pageNumbers,
      headerTemplate: '<span></span>',
      footerTemplate:
        '<div style="width:100%;font-size:8pt;color:#666;text-align:center"><span class="pageNumber"></span> / <span class="totalPages"></span></div>',
      outline: true,
      tagged: true,
    });
  } finally {
    await browser.close();
  }
}

async function main() {
  const repo = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');
  const { values } = parseArgs({
    options: {
      out: { type: 'string' },
      root: { type: 'string', default: repo },
      version: { type: 'string', default: 'pengembangan' },
    },
  });
  if (!values.out)
    throw new Error('Pemakaian: cli.ts --out <folder> [--root <checkout>] [--version <versi>]');
  const root = resolve(values.root);
  const out = resolve(values.out);
  mkdirSync(out, { recursive: true });
  const date = new Intl.DateTimeFormat('id-ID', { dateStyle: 'long' }).format(new Date());
  const base = { version: values.version, date } satisfies Partial<ManualMeta>;
  const fonts = fontCss(root);

  const manuals = [
    {
      file: 'manual-admin',
      html: adminManualHtml(readArticles(root), {
        ...base,
        title: 'Manual Admin',
        subtitle: 'Panduan setiap menu Admin untuk pengelola peta',
      }),
    },
    {
      file: 'manual-teknisi',
      html: technicianManualHtml(readFileSync(join(root, INSTALL_README), 'utf8'), {
        ...base,
        title: 'Manual Teknisi Instalasi',
        subtitle: 'Memasang, memperbarui, dan merawat server PanduArah on-premise',
      }),
    },
  ];
  for (const manual of manuals) {
    const pdf = join(out, `${manual.file}.pdf`);
    if (process.env.MANUALS_KEEP_HTML === '1')
      writeFileSync(join(out, `${manual.file}.html`), manual.html);
    await printPdf(withFonts(manual.html, fonts), pdf);
    process.stdout.write(`${pdf}\n`);
  }
  for (const name of readdirSync(join(root, TRAINING_SHEETS)).filter((n) => n.endsWith('.md'))) {
    const markdown = readFileSync(join(root, TRAINING_SHEETS, name), 'utf8');
    const pdf = join(out, `lembar-ringkas-${basename(name, '.md')}.pdf`);
    const pages = pdfPageCount(
      await printPdf(withFonts(trainingSheetHtml(markdown, base), fonts), pdf, false),
    );
    if (pages !== 1)
      throw new Error(`${TRAINING_SHEETS}/${name} menjadi ${pages} halaman; ringkas jadi satu.`);
    process.stdout.write(`${pdf}\n`);
  }
}

main().catch((error: unknown) => {
  process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
  process.exit(1);
});
