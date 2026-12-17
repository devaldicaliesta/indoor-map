import {
  ANALYTICS_DAILY_RETENTION_DAYS,
  ANALYTICS_MIN_GROUP_SIZE,
  ANALYTICS_NOTICE_MAX,
  ANALYTICS_RAW_RETENTION_DAYS,
  type AppRole,
  AUDIT_RETENTION_DAYS,
  checkBasemapTileUrl,
  checkPublicVisitorUrl,
  isValidAuditRetentionDays,
  isValidPort,
  isValidRetentionDays,
  isValidTimezone,
  type LanguageCode,
  type SystemSettings,
  type SystemSettingsPatch,
} from '@indoor/domain';

export interface SystemFormValues {
  publicVisitorUrl: string;
  defaultTimezone: string;
  defaultLanguage: LanguageCode;
  smtpHost: string;
  smtpPort: string;
  smtpUsername: string;
  smtpPassword: string;
  smtpFrom: string;
  basemapTileUrl: string;
  basemapAttribution: string;
  auditRetentionDays: string;
  mfaRequiredRoles: AppRole[];
  analyticsEnabled: boolean;
  analyticsNoticeId: string;
  analyticsNoticeEn: string;
  analyticsRawRetentionDays: string;
  analyticsDailyRetentionDays: string;
  analyticsMinGroupSize: string;
}

/** Isian teks; `mfaRequiredRoles` diisi lewat kotak centang. */
export type SystemTextField = Exclude<
  keyof SystemFormValues,
  'mfaRequiredRoles' | 'analyticsEnabled'
>;

export type SystemFormErrors = Partial<Record<keyof SystemFormValues, string>>;

export function toFormValues(settings: SystemSettings): SystemFormValues {
  return {
    publicVisitorUrl: settings.publicVisitorUrl ?? '',
    defaultTimezone: settings.defaultTimezone,
    defaultLanguage: settings.defaultLanguage,
    smtpHost: settings.smtpHost ?? '',
    smtpPort: settings.smtpPort?.toString() ?? '',
    smtpUsername: settings.smtpUsername ?? '',
    smtpPassword: '',
    smtpFrom: settings.smtpFrom ?? '',
    basemapTileUrl: settings.basemapTileUrl ?? '',
    basemapAttribution: settings.basemapAttribution ?? '',
    auditRetentionDays: settings.auditRetentionDays.toString(),
    mfaRequiredRoles: settings.mfaRequiredRoles,
    analyticsEnabled: settings.analyticsEnabled,
    analyticsNoticeId: settings.analyticsNotice.id,
    analyticsNoticeEn: settings.analyticsNotice.en,
    analyticsRawRetentionDays: settings.analyticsRawRetentionDays.toString(),
    analyticsDailyRetentionDays: settings.analyticsDailyRetentionDays.toString(),
    analyticsMinGroupSize: settings.analyticsMinGroupSize.toString(),
  };
}

const URL_MESSAGES = {
  invalid: 'Isi alamat lengkap, misalnya https://peta.rs-harapan.id.',
  not_https: 'Gunakan https agar QR dan tautan bagikan aman.',
  trailing_slash: 'Hapus garis miring (/) di akhir alamat.',
  has_query: 'Alamat tidak boleh berisi ? atau #.',
} as const;

const BASEMAP_MESSAGES = {
  invalid: 'Isi URL tile lengkap, misalnya https://tile.openstreetmap.org/{z}/{x}/{y}.png.',
  not_https: 'Gunakan https; http hanya untuk server tile di localhost.',
  missing_placeholders: 'URL tile harus memuat {z}, {x}, dan {y}.',
} as const;

const EMAIL_IN_FROM = /^(?:[^<>]*<)?[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+>?$/;

export function validate(values: SystemFormValues): SystemFormErrors {
  const errors: SystemFormErrors = {};
  const url = values.publicVisitorUrl.trim();
  const problem = url ? checkPublicVisitorUrl(url) : null;
  if (problem) errors.publicVisitorUrl = URL_MESSAGES[problem];
  if (!isValidTimezone(values.defaultTimezone))
    errors.defaultTimezone = 'Pilih zona waktu dari daftar.';
  if (values.smtpPort.trim() && !isValidPort(Number(values.smtpPort))) {
    errors.smtpPort = 'Port antara 1 dan 65535, biasanya 587 atau 465.';
  }
  if (values.smtpFrom.trim() && !EMAIL_IN_FROM.test(values.smtpFrom.trim())) {
    errors.smtpFrom = 'Contoh: Peta RS Harapan <noreply@rs-harapan.id>';
  }
  const tiles = values.basemapTileUrl.trim();
  const tileProblem = tiles ? checkBasemapTileUrl(tiles) : null;
  if (tileProblem) errors.basemapTileUrl = BASEMAP_MESSAGES[tileProblem];
  if (/[<>]/.test(values.basemapAttribution)) {
    errors.basemapAttribution = 'Atribusi berupa teks biasa, tanpa < atau >.';
  } else if (tiles && !values.basemapAttribution.trim()) {
    errors.basemapAttribution =
      'Tulis atribusi penyedia tile, misalnya © OpenStreetMap contributors.';
  }
  if (!isValidAuditRetentionDays(Number(values.auditRetentionDays.trim() || Number.NaN))) {
    errors.auditRetentionDays = `Isi angka ${AUDIT_RETENTION_DAYS.min}–${AUDIT_RETENTION_DAYS.max} hari, misalnya 365 untuk satu tahun.`;
  }
  const raw = Number(values.analyticsRawRetentionDays.trim() || Number.NaN);
  if (!isValidRetentionDays(raw, ANALYTICS_RAW_RETENTION_DAYS)) {
    errors.analyticsRawRetentionDays = `Isi angka ${ANALYTICS_RAW_RETENTION_DAYS.min}–${ANALYTICS_RAW_RETENTION_DAYS.max} hari, misalnya 90.`;
  }
  const daily = Number(values.analyticsDailyRetentionDays.trim() || Number.NaN);
  if (!isValidRetentionDays(daily, ANALYTICS_DAILY_RETENTION_DAYS)) {
    errors.analyticsDailyRetentionDays = `Isi angka ${ANALYTICS_DAILY_RETENTION_DAYS.min}–${ANALYTICS_DAILY_RETENTION_DAYS.max} hari, misalnya 730 untuk dua tahun.`;
  }
  const group = Number(values.analyticsMinGroupSize.trim() || Number.NaN);
  if (!isValidRetentionDays(group, ANALYTICS_MIN_GROUP_SIZE)) {
    errors.analyticsMinGroupSize = `Isi angka ${ANALYTICS_MIN_GROUP_SIZE.min}–${ANALYTICS_MIN_GROUP_SIZE.max}, misalnya ${ANALYTICS_MIN_GROUP_SIZE.default}.`;
  }
  for (const key of ['analyticsNoticeId', 'analyticsNoticeEn'] as const) {
    const text = values[key].trim();
    if (!text) errors[key] = 'Teks pemberitahuan wajib diisi.';
    else if (text.length > ANALYTICS_NOTICE_MAX) {
      errors[key] = `Paling banyak ${ANALYTICS_NOTICE_MAX} karakter.`;
    }
  }
  return errors;
}

const orNull = (value: string) => (value.trim() ? value.trim() : null);

export function toPatch(values: SystemFormValues): SystemSettingsPatch {
  return {
    publicVisitorUrl: orNull(values.publicVisitorUrl),
    defaultTimezone: values.defaultTimezone,
    defaultLanguage: values.defaultLanguage,
    smtpHost: orNull(values.smtpHost),
    smtpPort: values.smtpPort.trim() ? Number(values.smtpPort) : null,
    smtpUsername: orNull(values.smtpUsername),
    smtpFrom: orNull(values.smtpFrom),
    basemapTileUrl: orNull(values.basemapTileUrl),
    basemapAttribution: orNull(values.basemapAttribution),
    auditRetentionDays: Number(values.auditRetentionDays.trim()),
    mfaRequiredRoles: values.mfaRequiredRoles,
    analyticsEnabled: values.analyticsEnabled,
    analyticsNotice: { id: values.analyticsNoticeId.trim(), en: values.analyticsNoticeEn.trim() },
    analyticsRawRetentionDays: Number(values.analyticsRawRetentionDays.trim()),
    analyticsDailyRetentionDays: Number(values.analyticsDailyRetentionDays.trim()),
    analyticsMinGroupSize: Number(values.analyticsMinGroupSize.trim()),
  };
}
