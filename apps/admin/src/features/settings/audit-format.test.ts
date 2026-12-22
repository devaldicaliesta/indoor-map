import type { AuditEvent } from '@indoor/domain';
import { describe, expect, it } from 'vitest';
import { describeAuditChange, describeAuditDetails } from './audit-format';

const event = (action: AuditEvent['action'], details: Record<string, unknown>): AuditEvent => ({
  id: 1,
  occurredAt: '2026-09-29T10:00:00Z',
  action,
  actor: null,
  target: null,
  entityId: null,
  module: null,
  details,
});

const target = { userId: 'u-2', name: 'Renée Ümmü', email: 'renee@contoh.id' };

describe('describeAuditDetails', () => {
  it('gagal masuk menyebut alasan dan hitungan', () => {
    expect(
      describeAuditDetails(event('login_failed', { reason: 'invalid_password', failures: 3 })),
    ).toBe('password salah (3×)');
    expect(
      describeAuditDetails(event('login_failed', { reason: 'invalid_mfa_code', failures: 5 })),
    ).toBe('kode 2FA salah (5×)');
    expect(describeAuditDetails(event('login_failed', { reason: 'locked' }))).toBe('akun terkunci');
  });

  it('perubahan role memakai nama role', () => {
    expect(describeAuditDetails(event('role_changed', { from: 'editor', to: 'viewer' }))).toBe(
      'Editor → Viewer',
    );
  });

  it('perubahan hak akses memakai nama modul', () => {
    expect(
      describeAuditDetails(event('permissions_changed', { from: null, to: ['locations', 'map'] })),
    ).toBe('Sesuai role → Lokasi, Peta');
    expect(describeAuditDetails(event('permissions_changed', { from: ['routes'], to: [] }))).toBe(
      'Rute → Hanya baca',
    );
  });

  it('peristiwa tentang pengguna lain menyebut pengguna itu', () => {
    const changed = { ...event('role_changed', { from: 'viewer', to: 'editor' }), target };
    expect(describeAuditDetails(changed)).toBe('Renée Ümmü (renee@contoh.id) · Viewer → Editor');
    const deactivated = { ...event('user_deactivated', {}), target };
    expect(describeAuditDetails(deactivated)).toBe('Renée Ümmü (renee@contoh.id)');
  });

  it('export dan hapus data akun: akun terhapus disebut lewat role, tanpa nama', () => {
    expect(describeAuditDetails({ ...event('user_data_exported', {}), target })).toBe(
      'Renée Ümmü (renee@contoh.id)',
    );
    expect(describeAuditDetails(event('user_data_exported', {}))).toBe('Pengguna terhapus');
    expect(describeAuditDetails(event('user_data_deleted', { role: 'editor' }))).toBe(
      'Pengguna terhapus (Editor)',
    );
  });

  it('SSO: akun dengan role-nya, penyedia dengan domain dan IdP', () => {
    const registered = event('sso_account_registered', { role: 'editor', provider_id: 'x' });
    expect(describeAuditDetails({ ...registered, target })).toBe(
      'Renée Ümmü (renee@contoh.id) · Editor',
    );
    expect(describeAuditDetails(registered)).toBe('Pengguna terhapus (Editor)');
    expect(
      describeAuditDetails(
        event('sso_provider_added', { domains: ['kampus.ac.id'], entity_id: 'https://idp' }),
      ),
    ).toBe('kampus.ac.id · https://idp');
  });

  it('persetujuan EULA menyebut versi, pemegang lisensi, dan lisensinya', () => {
    expect(
      describeAuditDetails(
        event('eula_accepted', { version: '2026-10-30', licensee: 'RS Uji', license_id: 'LIC-1' }),
      ),
    ).toBe('Versi 2026-10-30 · RS Uji · LIC-1');
  });

  it('pembersihan log audit menyebut jumlah dan masa simpan', () => {
    expect(describeAuditDetails(event('audit_purged', { deleted: 12, retention_days: 365 }))).toBe(
      '12 peristiwa lebih tua dari 365 hari',
    );
  });

  it('publish menyebut nomor versi dan venue', () => {
    expect(describeAuditDetails(event('publish', { version: 4, venue: 'RS Harapan' }))).toBe(
      'Versi 4 · RS Harapan',
    );
    expect(describeAuditDetails(event('publish', {}))).toBe('');
  });

  it('publish terjadwal menyebut venue, waktu di zona venue, dan alasan gagal', () => {
    expect(
      describeAuditDetails(
        event('publish_schedule_failed', {
          venue: 'RS Uji',
          run_at: '2026-12-11T13:00:00Z',
          timezone: 'Asia/Jakarta',
          error: 'Publish dibatalkan: 2 Error validasi harus diperbaiki dulu.',
        }),
      ),
    ).toMatch(/^RS Uji · jadwal 11 Des 2026,? 20[.:]00 WIB · Publish dibatalkan/);
    expect(
      describeAuditDetails(event('publish', { version: 3, venue: 'RS Uji', schedule_id: 'x' })),
    ).toBe('Versi 3 · RS Uji · sesuai jadwal');
  });

  it('duplikasi lantai menyebut lantai asal, lantai baru, dan jumlah objek', () => {
    expect(
      describeAuditDetails(
        event('floor_duplicated', { source_name: 'GF', name: 'L1', features: 120, nodes: 80 }),
      ),
    ).toBe('GF → L1 · 120 objek peta');
  });

  it('rollback menyebut versi baru, versi asalnya, dan venue', () => {
    expect(
      describeAuditDetails(event('rollback', { version: 7, source_version: 5, venue: 'Mal Demo' })),
    ).toBe('Versi 7 dari v5 · Mal Demo');
  });

  it('perubahan lisensi menyebut id dan asalnya', () => {
    expect(
      describeAuditDetails(event('license_changed', { license_id: 'LIC-1', source: 'checkin' })),
    ).toBe('LIC-1 · check-in');
    expect(
      describeAuditDetails(
        event('license_changed', { license_id: 'LIC-1', source: 'checkin', status: 'revoked' }),
      ),
    ).toBe('LIC-1 · dicabut vendor');
    expect(describeAuditDetails(event('license_changed', { license_id: 'LIC-2' }))).toBe('LIC-2');
  });

  it('pengaturan menyebut kolom, bukan nilainya', () => {
    expect(
      describeAuditDetails(event('settings_changed', { fields: ['smtp_host', 'smtp_password'] })),
    ).toBe('host SMTP, password SMTP');
    expect(
      describeAuditDetails(
        event('settings_changed', {
          fields: ['analytics_raw_retention_days', 'analytics_daily_retention_days'],
        }),
      ),
    ).toBe('masa simpan analitik mentah, masa simpan ringkasan analitik');
  });

  it('perubahan data menyebut tabel, nama data, dan kolom yang berubah', () => {
    const changes = {
      name: { from: 'Lobi', to: 'Lobi Utama' },
      status: { from: 'active', to: 'inactive_temporary' },
    };
    expect(
      describeAuditDetails(
        event('data_updated', { table: 'locations', label: 'Lobi Utama', changes }),
      ),
    ).toBe('Lokasi · Lobi Utama · nama, status');
    expect(
      describeAuditDetails(event('data_created', { table: 'features', label: 'U-1', changes })),
    ).toBe('Objek peta · U-1');
    expect(describeAuditDetails(event('data_deleted', { table: 'tabel_baru', changes }))).toBe(
      'tabel_baru',
    );
  });
});

describe('describeAuditChange', () => {
  it('nilai sebelum dan sesudah, kosong ditulis tanda pisah', () => {
    expect(describeAuditChange({ field: 'name', from: 'Lobi', to: 'Lobi Utama' })).toBe(
      'nama: Lobi → Lobi Utama',
    );
    expect(describeAuditChange({ field: 'kolom_x', from: null, to: 3 })).toBe('kolom_x: — → 3');
    expect(describeAuditChange({ field: 'is_accessible', from: true, to: false })).toBe(
      'aksesibel: ya → tidak',
    );
  });
});
