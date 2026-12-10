/**
 * Catatan rilis untuk klien (`CHANGELOG.md` di root repo, bahasa awam). Setiap versi diawali
 * `## <versi> · <YYYY-MM-DD>`, diikuti butir `- …`; teks lain (pengantar, paragraf) diabaikan.
 */
export interface ChangelogEntry {
  version: string;
  /** Tanggal rilis `YYYY-MM-DD`. */
  date: string;
  items: string[];
}

/** Versi rilis: TAHUN.MINOR.PATCH, opsional `-rc.N` untuk kandidat rilis. */
export const RELEASE_VERSION_PATTERN = /^20\d{2}\.(0|[1-9]\d*)\.(0|[1-9]\d*)(-rc\.[1-9]\d*)?$/;

export function isReleaseVersion(version: string): boolean {
  return RELEASE_VERSION_PATTERN.test(version);
}

const HEADING = /^##\s+(\S+)\s+·\s+(\d{4}-\d{2}-\d{2})\s*$/;

/** Versi berurutan seperti di berkas (terbaru di atas). Butir yang terpotong baris digabung. */
export function parseChangelog(text: string): ChangelogEntry[] {
  const entries: ChangelogEntry[] = [];
  let current: ChangelogEntry | null = null;
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trimEnd();
    const heading = HEADING.exec(line);
    if (heading) {
      current = { version: heading[1] ?? '', date: heading[2] ?? '', items: [] };
      entries.push(current);
    } else if (line.startsWith('#')) {
      current = null;
    } else if (current && line.startsWith('- ')) {
      current.items.push(line.slice(2).trim());
    } else if (current && line.startsWith('  ') && current.items.length > 0) {
      const last = current.items.length - 1;
      current.items[last] = `${current.items[last]} ${line.trim()}`;
    }
  }
  return entries;
}
