import { ADMIN_MODULES, type AdminModule } from '@indoor/domain';
import { articleTitle, type Block, parseMarkdown } from './markdown';
import { GETTING_STARTED_SLUG, helpSlugFor } from './slugs';

// Artikel ikut dibundel ke chunk halaman Bantuan, jadi terbuka tanpa internet di server klien.
const sources = import.meta.glob<string>('./articles/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

export interface HelpArticle {
  slug: string;
  title: string;
  blocks: Block[];
}

const articles = new Map<string, HelpArticle>(
  Object.entries(sources).map(([path, source]) => {
    const slug = path.replace(/^.*\/(.+)\.md$/, '$1');
    const blocks = parseMarkdown(source);
    return [slug, { slug, title: articleTitle(blocks) ?? slug, blocks }];
  }),
);

export function helpArticle(slug: string): HelpArticle | null {
  return articles.get(slug) ?? null;
}

export function allHelpSlugs(): string[] {
  return [...articles.keys()];
}

/** Daftar isi: mulai cepat, lalu menu dalam urutan navigasi. */
export function helpContents(modules: readonly AdminModule[] = ADMIN_MODULES): HelpArticle[] {
  return [GETTING_STARTED_SLUG, ...modules.map(helpSlugFor)].flatMap((slug) => {
    const article = helpArticle(slug);
    return article ? [article] : [];
  });
}
