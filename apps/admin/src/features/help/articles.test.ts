import { ADMIN_MODULES } from '@indoor/domain';
import { describe, expect, it } from 'vitest';
import { allHelpSlugs, helpArticle, helpContents } from './articles';
import { articleLinks } from './markdown';
import { GETTING_STARTED_SLUG, GLOSSARY_SLUG, helpSlugFor } from './slugs';

// Kata yang hanya boleh muncul di data template (aturan istilah industri di CLAUDE.md).
const INDUSTRY_TERMS = /\b(tenant|toko|mall|poli)\b/i;

describe('artikel bantuan', () => {
  it('setiap menu Admin punya artikel berjudul', () => {
    for (const module of ADMIN_MODULES) {
      const article = helpArticle(helpSlugFor(module));
      expect(article, module).not.toBeNull();
      expect(article?.title, module).not.toBe(helpSlugFor(module));
    }
    expect(helpArticle(GETTING_STARTED_SLUG)?.title).toBe('Mulai cepat');
  });

  it('tidak ada artikel yatim di luar daftar isi', () => {
    const listed = new Set(helpContents().map((article) => article.slug));
    expect(allHelpSlugs().filter((slug) => !listed.has(slug))).toEqual([]);
  });

  it('daftar isi mengikuti menu yang boleh dibuka role', () => {
    expect(helpContents(['closures']).map((article) => article.slug)).toEqual([
      GETTING_STARTED_SLUG,
      'closures',
    ]);
  });

  it('setiap tautan menuju artikel dan judul bagian yang ada', () => {
    const broken = allHelpSlugs().flatMap((slug) => {
      const article = helpArticle(slug);
      return articleLinks(article?.blocks ?? []).flatMap((href) => {
        const [, target = '', section] = /^\/help\/([^#]+)(?:#(.+))?$/.exec(href) ?? [];
        if (target === GLOSSARY_SLUG && !section) return [];
        const linked = helpArticle(target);
        const ok =
          linked !== null &&
          (!section ||
            linked.blocks.some((block) => block.kind === 'heading' && block.id === section));
        return ok ? [] : [`${slug}: ${href}`];
      });
    });
    expect(broken).toEqual([]);
  });

  it('bagian yang dituju tautan Bantuan Georeferensi ada', () => {
    const venues = helpArticle('venues');
    expect(venues?.blocks.some((b) => b.kind === 'heading' && b.id === 'georeferensi')).toBe(true);
  });

  it('artikel tidak memakai istilah industri', () => {
    const found = allHelpSlugs().filter((slug) =>
      INDUSTRY_TERMS.test(JSON.stringify(helpArticle(slug)?.blocks)),
    );
    expect(found).toEqual([]);
  });
});
