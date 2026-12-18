import { describe, expect, it } from 'vitest';
import { type SystemFormValues, toPatch, validate } from './system-form-model';

const base: SystemFormValues = {
  publicVisitorUrl: 'https://peta.rs-harapan.id',
  defaultTimezone: 'Asia/Jakarta',
  defaultLanguage: 'id',
  smtpHost: 'smtp.rs-harapan.id',
  smtpPort: '587',
  smtpUsername: 'noreply',
  smtpPassword: '',
  smtpFrom: 'Peta RS Harapan <noreply@rs-harapan.id>',
  basemapTileUrl: '',
  basemapAttribution: '',
  auditRetentionDays: '365',
  mfaRequiredRoles: ['super_admin'],
  analyticsEnabled: true,
  analyticsNoticeId: ' Kami mencatat statistik. ',
  analyticsNoticeEn: 'We record statistics.',
  analyticsRawRetentionDays: '90',
  analyticsDailyRetentionDays: ' 730 ',
  analyticsMinGroupSize: '5',
};

describe('validate', () => {
  it('nilai lengkap dan benar tidak punya error', () => {
    expect(validate(base)).toEqual({});
  });

  it('pesan menyebut cara memperbaiki', () => {
    const errors = validate({
      ...base,
      publicVisitorUrl: 'https://peta.id/',
      smtpPort: '99999',
      smtpFrom: 'noreply',
    });
    expect(errors.publicVisitorUrl).toContain('garis miring');
    expect(errors.smtpPort).toContain('587');
    expect(errors.smtpFrom).toContain('Contoh');
  });

  it('SMTP boleh dikosongkan', () => {
    expect(
      validate({ ...base, smtpHost: '', smtpPort: '', smtpFrom: '', publicVisitorUrl: '' }),
    ).toEqual({});
  });
});

describe('toPatch', () => {
  it('isian kosong menjadi null dan port menjadi angka; password tidak ikut', () => {
    expect(toPatch({ ...base, smtpUsername: '  ', smtpPassword: 'rahasia' })).toEqual({
      publicVisitorUrl: 'https://peta.rs-harapan.id',
      defaultTimezone: 'Asia/Jakarta',
      defaultLanguage: 'id',
      smtpHost: 'smtp.rs-harapan.id',
      smtpPort: 587,
      smtpUsername: null,
      smtpFrom: 'Peta RS Harapan <noreply@rs-harapan.id>',
      basemapTileUrl: null,
      basemapAttribution: null,
      auditRetentionDays: 365,
      mfaRequiredRoles: ['super_admin'],
      analyticsEnabled: true,
      analyticsNotice: { id: 'Kami mencatat statistik.', en: 'We record statistics.' },
      analyticsRawRetentionDays: 90,
      analyticsDailyRetentionDays: 730,
      analyticsMinGroupSize: 5,
    });
  });
});

describe('analitik', () => {
  it('teks pemberitahuan wajib dan paling banyak 500 karakter', () => {
    expect(
      validate({ ...base, analyticsNoticeId: ' ', analyticsNoticeEn: 'x'.repeat(501) }),
    ).toEqual({
      analyticsNoticeId: 'Teks pemberitahuan wajib diisi.',
      analyticsNoticeEn: 'Paling banyak 500 karakter.',
    });
  });

  it('masa simpan mentah 7–365 hari dan ringkasan 30–3650 hari, bilangan bulat', () => {
    const errors = validate({
      ...base,
      analyticsRawRetentionDays: '6',
      analyticsDailyRetentionDays: '',
    });
    expect(errors.analyticsRawRetentionDays).toContain('7–365');
    expect(errors.analyticsDailyRetentionDays).toContain('30–3650');
    expect(
      validate({ ...base, analyticsRawRetentionDays: '365', analyticsDailyRetentionDays: '30' }),
    ).toEqual({});
    expect(validate({ ...base, analyticsRawRetentionDays: '9.5' })).toHaveProperty(
      'analyticsRawRetentionDays',
    );
  });
});

describe('ambang anonimitas keramaian', () => {
  it('3–50, bilangan bulat; 2 ditolak', () => {
    expect(validate({ ...base, analyticsMinGroupSize: '2' }).analyticsMinGroupSize).toContain(
      '3–50',
    );
    expect(validate({ ...base, analyticsMinGroupSize: '51' })).toHaveProperty(
      'analyticsMinGroupSize',
    );
    expect(validate({ ...base, analyticsMinGroupSize: '4.5' })).toHaveProperty(
      'analyticsMinGroupSize',
    );
    expect(validate({ ...base, analyticsMinGroupSize: '3' })).toEqual({});
    expect(toPatch({ ...base, analyticsMinGroupSize: ' 50 ' }).analyticsMinGroupSize).toBe(50);
  });
});

describe('peta dasar', () => {
  it('kosong = tanpa peta dasar; URL tile wajib {z}/{x}/{y} dan atribusi', () => {
    expect(validate(base)).toEqual({});
    const errors = validate({ ...base, basemapTileUrl: 'https://tile.contoh.id/{z}.png' });
    expect(errors.basemapTileUrl).toContain('{z}, {x}, dan {y}');
    expect(errors.basemapAttribution).toContain('atribusi');
    expect(
      validate({ ...base, basemapAttribution: '<a href="x">OSM</a>' }).basemapAttribution,
    ).toContain('tanpa < atau >');
    expect(
      validate({
        ...base,
        basemapTileUrl: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
        basemapAttribution: '© OpenStreetMap contributors',
      }),
    ).toEqual({});
  });

  it('masa simpan log audit 30–3650 hari', () => {
    expect(validate({ ...base, auditRetentionDays: '30' })).toEqual({});
    expect(validate({ ...base, auditRetentionDays: '7' }).auditRetentionDays).toContain('30–3650');
    expect(validate({ ...base, auditRetentionDays: '' }).auditRetentionDays).toContain('365');
    expect(validate({ ...base, auditRetentionDays: '90,5' }).auditRetentionDays).toBeDefined();
    expect(toPatch({ ...base, auditRetentionDays: ' 90 ' }).auditRetentionDays).toBe(90);
  });
});
