/**
 * Label istilah per venue: nama menu dan istilah yang diganti, misalnya "Lokasi" menjadi
 * "Ruang & Layanan", untuk Admin dan Visitor (ID/EN). Kosong berarti istilah bawaan.
 *
 * Dimuat juga oleh builder snapshot di Edge Function `publish` (Deno), jadi tidak boleh
 * mengimpor apa pun (lihat `snapshot.ts`).
 */

export const LABEL_TERMS = ['location', 'event'] as const;
export type LabelTerm = (typeof LABEL_TERMS)[number];

export const LABEL_LANGUAGES = ['id', 'en'] as const;
export type LabelLanguage = (typeof LABEL_LANGUAGES)[number];

export type VenueLabels = Partial<Record<LabelTerm, Partial<Record<LabelLanguage, string>>>>;

/** Istilah bawaan; sama dengan menu Admin dan teks Visitor. */
export const DEFAULT_LABELS: Readonly<Record<LabelTerm, Readonly<Record<LabelLanguage, string>>>> =
  Object.freeze({
    location: Object.freeze({ id: 'Lokasi', en: 'Locations' }),
    event: Object.freeze({ id: 'Event & Promo', en: 'Events & Deals' }),
  });

/** Menu sidebar Admin dan chip Visitor di HP muat sekitar ini sebelum terpotong. */
export const MAX_LABEL_LENGTH = 30;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const tidy = (value: string) => value.trim().replace(/\s+/g, ' ');
// Dihitung per code point agar huruf di luar BMP tidak terbelah.
const length = (value: string) => Array.from(value).length;

/**
 * Membaca jsonb `display_settings.labels` dengan aman: istilah atau bahasa yang tidak dikenal,
 * nilai kosong, dan nilai yang terlalu panjang (hanya mungkin lewat API langsung) dibuang.
 */
export function parseLabels(value: unknown): VenueLabels {
  const labels: VenueLabels = {};
  if (!isRecord(value)) return labels;
  for (const term of LABEL_TERMS) {
    const entry = value[term];
    if (!isRecord(entry)) continue;
    const texts: Partial<Record<LabelLanguage, string>> = {};
    for (const language of LABEL_LANGUAGES) {
      const text = typeof entry[language] === 'string' ? tidy(entry[language]) : '';
      if (text && length(text) <= MAX_LABEL_LENGTH) texts[language] = text;
    }
    if (Object.keys(texts).length > 0) labels[term] = texts;
  }
  return labels;
}

/** Istilah yang tampil: label venue bila diisi untuk bahasa itu, selain itu bawaan. */
export function termLabel(
  labels: VenueLabels | undefined,
  term: LabelTerm,
  language: LabelLanguage,
): string {
  return labels?.[term]?.[language] ?? DEFAULT_LABELS[term][language];
}

export type LabelsInput = Record<LabelTerm, Record<LabelLanguage, string>>;
export type LabelProblems = Partial<Record<LabelTerm, Partial<Record<LabelLanguage, 'too_long'>>>>;

/** Isian formulir label; kosong atau sama dengan bawaan berarti memakai istilah bawaan. */
export function checkLabels(
  input: LabelsInput,
): { ok: true; value: VenueLabels } | { ok: false; problems: LabelProblems } {
  const problems: LabelProblems = {};
  const value: VenueLabels = {};
  for (const term of LABEL_TERMS) {
    for (const language of LABEL_LANGUAGES) {
      const text = tidy(input[term][language]);
      if (length(text) > MAX_LABEL_LENGTH) {
        problems[term] = { ...problems[term], [language]: 'too_long' };
      } else if (text && text !== DEFAULT_LABELS[term][language]) {
        value[term] = { ...value[term], [language]: text };
      }
    }
  }
  return Object.keys(problems).length > 0 ? { ok: false, problems } : { ok: true, value };
}

/** Isian formulir dari label tersimpan; istilah yang tidak diganti dibiarkan kosong. */
export function labelsInput(labels: VenueLabels): LabelsInput {
  const input = {} as LabelsInput;
  for (const term of LABEL_TERMS) {
    input[term] = { id: labels[term]?.id ?? '', en: labels[term]?.en ?? '' };
  }
  return input;
}
