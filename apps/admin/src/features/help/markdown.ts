/**
 * Markdown untuk artikel bantuan: subset kecil yang dipakai artikel (judul, paragraf, daftar,
 * catatan, tebal, kode, tautan). Hasilnya pohon data yang dirender React, bukan HTML mentah,
 * jadi tidak ada `dangerouslySetInnerHTML`.
 */

export type Inline =
  | { kind: 'text'; text: string }
  | { kind: 'strong'; text: string }
  | { kind: 'code'; text: string }
  | { kind: 'link'; text: string; href: string };

export type Block =
  | { kind: 'heading'; level: 1 | 2 | 3; id: string; content: Inline[] }
  | { kind: 'paragraph'; content: Inline[] }
  | { kind: 'list'; ordered: boolean; items: Inline[][] }
  | { kind: 'note'; content: Inline[] };

const INLINE = /\*\*(.+?)\*\*|`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\)/g;

export function parseInline(source: string): Inline[] {
  const result: Inline[] = [];
  let last = 0;
  for (const match of source.matchAll(INLINE)) {
    const [whole, strong, code, linkText, href] = match;
    if (match.index > last) result.push({ kind: 'text', text: source.slice(last, match.index) });
    if (strong !== undefined) result.push({ kind: 'strong', text: strong });
    else if (code !== undefined) result.push({ kind: 'code', text: code });
    else if (linkText !== undefined && href !== undefined) {
      result.push({ kind: 'link', text: linkText, href });
    }
    last = match.index + whole.length;
  }
  if (last < source.length) result.push({ kind: 'text', text: source.slice(last) });
  return result;
}

/** Id jangkar judul: huruf kecil, spasi jadi tanda hubung, tanpa tanda baca. */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

const plain = (content: Inline[]) => content.map((part) => part.text).join('');

const HEADING = /^(#{1,3})\s+(.+)$/;
const BULLET = /^[-*]\s+(.+)$/;
const NUMBERED = /^\d+\.\s+(.+)$/;
const NOTE = /^>\s?(.*)$/;

export function parseMarkdown(source: string): Block[] {
  const blocks: Block[] = [];
  let paragraph: string[] = [];
  let list: { ordered: boolean; items: string[] } | null = null;
  let note: string[] | null = null;

  const flush = () => {
    if (paragraph.length > 0) {
      blocks.push({ kind: 'paragraph', content: parseInline(paragraph.join(' ')) });
      paragraph = [];
    }
    if (list) {
      blocks.push({ kind: 'list', ordered: list.ordered, items: list.items.map(parseInline) });
      list = null;
    }
    if (note) {
      blocks.push({ kind: 'note', content: parseInline(note.join(' ')) });
      note = null;
    }
  };

  for (const raw of source.split(/\r?\n/)) {
    const line = raw.trim();
    if (line === '') {
      flush();
      continue;
    }
    const heading = HEADING.exec(line);
    const bullet = BULLET.exec(line);
    const numbered = NUMBERED.exec(line);
    const quoted = NOTE.exec(line);
    if (heading) {
      flush();
      const content = parseInline(heading[2] ?? '');
      const level = (heading[1]?.length ?? 1) as 1 | 2 | 3;
      blocks.push({ kind: 'heading', level, id: slugify(plain(content)), content });
    } else if (bullet || numbered) {
      const ordered = numbered !== null;
      if (paragraph.length > 0 || note || (list && list.ordered !== ordered)) flush();
      list ??= { ordered, items: [] };
      list.items.push((bullet ?? numbered)?.[1] ?? '');
    } else if (quoted) {
      if (!note) flush();
      note ??= [];
      note.push(quoted[1] ?? '');
    } else if (list && raw.startsWith('  ')) {
      // Baris lanjutan butir daftar.
      list.items[list.items.length - 1] += ` ${line}`;
    } else {
      if (list || note) flush();
      paragraph.push(line);
    }
  }
  flush();
  return blocks;
}

/** Judul artikel: judul tingkat 1 pertama. */
export function articleTitle(blocks: Block[]): string | null {
  const heading = blocks.find((block) => block.kind === 'heading' && block.level === 1);
  return heading?.kind === 'heading' ? plain(heading.content) : null;
}

/** Semua tautan di artikel, untuk test bahwa tautan bantuan menuju artikel yang ada. */
export function articleLinks(blocks: Block[]): string[] {
  const contents = blocks.flatMap((block) =>
    block.kind === 'list' ? block.items.flat() : block.content,
  );
  return contents.flatMap((part) => (part.kind === 'link' ? [part.href] : []));
}
