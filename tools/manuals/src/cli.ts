// Membuat manual PDF untuk paket rilis (dipanggil deploy/build-release.sh di mesin vendor):
//
//   node tools/manuals/src/cli.ts --out <folder> [--root <checkout>] [--version <versi>]
//
// --root  checkout sumber (bawaan: repo ini); build-release.sh memberi salinan `git archive`.
// Hasil: manual-admin.pdf dan manual-teknisi.pdf. Chromium dari Playwright (sama dengan E2E):
// pasang sekali dengan `pnpm --filter @indoor/e2e exec playwright install chromium`.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { chromium } from '@playwright/test';
import { type Article, adminManualHtml, type ManualMeta, technicianManualHtml } from './manuals.ts';

const ARTICLES_DIR = 'apps/admin/src/features/help/articles';
const INSTALL_README = 'deploy/README.md';

function readArticles(root: string): Article[] {
  const dir = join(root, ARTICLES_DIR);
  return readdirSync(dir)
    .filter((name) => name.endsWith('.md'))
    .map((name) => ({
      slug: basename(name, '.md'),
      markdown: readFileSync(join(dir, name), 'utf8'),
    }));
}

async function printPdf(html: string, file: string) {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    // Tanpa jaringan: manual tidak boleh bergantung pada sumber dari internet.
    await page.route('**/*', (route) => route.abort());
    await page.setContent(html, { waitUntil: 'load' });
    await page.pdf({
      path: file,
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true,
      displayHeaderFooter: true,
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
    await printPdf(manual.html, pdf);
    process.stdout.write(`${pdf}\n`);
  }
}

main().catch((error: unknown) => {
  process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
  process.exit(1);
});
