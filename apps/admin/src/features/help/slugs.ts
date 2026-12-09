import type { AdminModule } from '@indoor/domain';
import { MODULE_NAV } from '../../app/navigation';

// Terpisah dari `articles.ts` agar tautan Bantuan di setiap halaman tidak ikut memuat isi artikel.

export const GETTING_STARTED_SLUG = 'mulai';
export const GLOSSARY_SLUG = 'istilah';

/** Artikel setiap menu bernama sama dengan path menunya (`/map-editor` → `map-editor.md`). */
export function helpSlugFor(module: AdminModule): string {
  return MODULE_NAV[module].path.replace(/^\//, '');
}
