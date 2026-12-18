import { describe, expect, it } from 'vitest';
import { DataError } from '../src/errors';
import { zeroRowsError } from '../src/mutations';
import { mapProfileRow, toProfileUpdate } from '../src/repositories/profiles';
import { mapSystemSettingsRow, toSystemSettingsUpdate } from '../src/repositories/system-settings';

const profileRow = {
  user_id: '00000000-0000-4000-8000-000000000001',
  full_name: 'Super Admin Lokal',
  email: 'admin@local.test',
  role: 'super_admin' as const,
  is_active: true,
  all_venues: true,
  module_permissions: null,
  locked_until: null,
  created_at: '2026-09-29T08:00:00+00:00',
  updated_at: '2026-09-29T08:00:00+00:00',
};

describe('profil', () => {
  it('baris profiles menjadi tipe domain', () => {
    expect(mapProfileRow(profileRow)).toEqual({
      userId: '00000000-0000-4000-8000-000000000001',
      fullName: 'Super Admin Lokal',
      email: 'admin@local.test',
      role: 'super_admin',
      isActive: true,
      allVenues: true,
      modulePermissions: null,
      lockedUntil: null,
      createdAt: '2026-09-29T08:00:00+00:00',
      updatedAt: '2026-09-29T08:00:00+00:00',
    });
  });

  it('izin modul dibaca sebagai daftar modul domain', () => {
    expect(
      mapProfileRow({ ...profileRow, role: 'editor', module_permissions: ['locations'] })
        .modulePermissions,
    ).toEqual(['locations']);
    expect(() => mapProfileRow({ ...profileRow, module_permissions: ['gudang'] })).toThrow();
  });

  it('baris dengan ID rusak ditolak', () => {
    expect(() => mapProfileRow({ ...profileRow, user_id: 'bukan-uuid' })).toThrow();
  });

  it('patch hanya mengirim kolom yang diisi', () => {
    expect(toProfileUpdate({ role: 'editor' })).toEqual({ role: 'editor' });
    expect(toProfileUpdate({ fullName: 'Budi', isActive: false })).toEqual({
      full_name: 'Budi',
      is_active: false,
    });
    expect(toProfileUpdate({ modulePermissions: ['map', 'routes'] })).toEqual({
      module_permissions: ['map', 'routes'],
    });
    expect(toProfileUpdate({ modulePermissions: null })).toEqual({ module_permissions: null });
  });
});

describe('pengaturan sistem', () => {
  const row = {
    public_visitor_url: 'https://peta.contoh.id',
    smtp_host: 'smtp.contoh.id',
    smtp_port: 587,
    smtp_username: 'noreply',
    smtp_from: 'Peta <noreply@contoh.id>',
    default_timezone: 'Asia/Jakarta',
    default_language: 'id' as const,
    basemap_tile_url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    basemap_attribution: '© OpenStreetMap contributors',
    audit_retention_days: 365,
    mfa_required_roles: ['super_admin' as const, 'admin' as const],
    analytics_enabled: false,
    analytics_notice_id: 'Kami mencatat statistik.',
    analytics_notice_en: 'We record statistics.',
    analytics_raw_retention_days: 90,
    analytics_daily_retention_days: 730,
    analytics_min_group_size: 5,
    updated_at: '2026-09-29T08:00:00+00:00',
  };

  it('baris system_settings menjadi tipe domain', () => {
    expect(mapSystemSettingsRow(row)).toEqual({
      publicVisitorUrl: 'https://peta.contoh.id',
      smtpHost: 'smtp.contoh.id',
      smtpPort: 587,
      smtpUsername: 'noreply',
      smtpFrom: 'Peta <noreply@contoh.id>',
      defaultTimezone: 'Asia/Jakarta',
      defaultLanguage: 'id',
      basemapTileUrl: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
      basemapAttribution: '© OpenStreetMap contributors',
      auditRetentionDays: 365,
      mfaRequiredRoles: ['super_admin', 'admin'],
      analyticsEnabled: false,
      analyticsNotice: { id: 'Kami mencatat statistik.', en: 'We record statistics.' },
      analyticsRawRetentionDays: 90,
      analyticsDailyRetentionDays: 730,
      analyticsMinGroupSize: 5,
      updatedAt: '2026-09-29T08:00:00+00:00',
    });
  });

  it('patch memakai nama kolom database dan boleh mengosongkan nilai', () => {
    expect(
      toSystemSettingsUpdate({
        publicVisitorUrl: null,
        defaultLanguage: 'en',
        auditRetentionDays: 90,
        mfaRequiredRoles: [],
        analyticsEnabled: true,
        analyticsNotice: { id: 'A', en: 'B' },
        analyticsRawRetentionDays: 30,
        analyticsDailyRetentionDays: 365,
        analyticsMinGroupSize: 7,
      }),
    ).toEqual({
      public_visitor_url: null,
      default_language: 'en',
      audit_retention_days: 90,
      mfa_required_roles: [],
      analytics_enabled: true,
      analytics_notice_id: 'A',
      analytics_notice_en: 'B',
      analytics_raw_retention_days: 30,
      analytics_daily_retention_days: 365,
      analytics_min_group_size: 7,
    });
  });
});

describe('zeroRowsError', () => {
  it('baris terlihat tetapi tidak berubah berarti forbidden', async () => {
    const error = await zeroRowsError(async () => true);
    expect(error).toBeInstanceOf(DataError);
    expect(error.kind).toBe('forbidden');
  });

  it('baris tidak terlihat berarti not_found', async () => {
    expect((await zeroRowsError(async () => false)).kind).toBe('not_found');
  });
});
