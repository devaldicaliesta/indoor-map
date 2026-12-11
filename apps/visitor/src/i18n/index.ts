import { type LanguageCode, resolveLanguage, type SnapshotLabels } from '@indoor/domain';
import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './en.json';
import id from './id.json';

// Satu-satunya data yang disimpan Visitor di perangkat.
const STORAGE_KEY = 'indoor-visitor.language';

function readStoredLanguage(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

// 'id' dipakai sampai bahasa default venue diketahui dari snapshot (applyVenueLanguage).
const initial = resolveLanguage(readStoredLanguage(), navigator.languages, 'id');

void i18next.use(initReactI18next).init({
  resources: { id: { translation: id }, en: { translation: en } },
  lng: initial,
  fallbackLng: 'id',
  interpolation: { escapeValue: false },
  // Istilah venue (applyVenueLabels) ditambahkan sebagai sumber; teks yang memakainya ikut berganti.
  react: { bindI18nStore: 'added' },
});

document.documentElement.lang = initial;
i18next.on('languageChanged', (language) => {
  document.documentElement.lang = language;
});

export function setLanguage(language: LanguageCode) {
  void i18next.changeLanguage(language);
  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // Penyimpanan diblokir: bahasa tetap berganti untuk sesi ini.
  }
}

/** Bahasa untuk kunjungan ini saja (misalnya dari tautan bagikan), tidak disimpan. */
export function showLanguage(language: LanguageCode) {
  if (language !== i18next.resolvedLanguage) void i18next.changeLanguage(language);
}

export { i18next };

/** Bahasa default venue berlaku bila pengunjung belum memilih dan bahasa perangkat bukan ID/EN. */
export function applyVenueLanguage(venueDefault: LanguageCode) {
  const language = resolveLanguage(readStoredLanguage(), navigator.languages, venueDefault);
  if (language !== i18next.resolvedLanguage) void i18next.changeLanguage(language);
}

/** Locale `Intl` untuk tanggal dan urutan nama dalam bahasa antarmuka. */
export function intlLocale(language: string | undefined): string {
  return language === 'en' ? 'en-GB' : 'id-ID';
}

// Salinan: i18next menyimpan objek sumber apa adanya, jadi addResources ikut mengubah `id.term`.
const DEFAULT_TERMS = { id: { ...id.term }, en: { ...en.term } };

/**
 * Istilah venue (mis. "Ruang & Layanan" untuk lokasi) dipasang sebagai `term.*` yang dirujuk
 * teks lain lewat `$t(term.…)`; tanpa label, istilah kembali ke bawaan bahasa itu.
 */
export function applyVenueLabels(labels: SnapshotLabels | undefined) {
  for (const language of ['id', 'en'] as const) {
    const defaults = DEFAULT_TERMS[language];
    i18next.addResources(language, 'translation', {
      'term.locationInline': labels?.location?.[language] ?? defaults.locationInline,
      'term.event': labels?.event?.[language] ?? defaults.event,
    });
  }
}
