import { describe, expect, it } from 'vitest';
import {
  daysUntil,
  diskPercent,
  formatBytes,
  HEALTH_THRESHOLDS,
  isLoadHigh,
  isReportStale,
  isServiceUp,
  loadPercent,
  memoryAvailablePercent,
  type ServerReport,
  SystemHealthRowSchema,
} from '../src';

const NOW = Date.parse('2026-11-09T10:00:00Z');

const report = (reportedAt: string): ServerReport => ({
  reportedAt,
  appVersion: '1.4.0',
  services: [],
  disks: [],
  certDomain: null,
  certExpiresAt: null,
  cpuCount: null,
  load: null,
  memory: null,
});

describe('HEALTH_THRESHOLDS', () => {
  it('sama dengan aturan peringatan di database (migrasi 0061, 0093) dan TC-OPS-17', () => {
    expect(HEALTH_THRESHOLDS).toEqual({
      diskPercent: 85,
      certDays: 14,
      backupFailures: 2,
      loadPerCpu: 1,
      loadRecoverPerCpu: 0.8,
      memoryAvailablePercent: 10,
      memoryRecoverPercent: 15,
      reportStaleMinutes: 15,
    });
  });
});

describe('diskPercent', () => {
  it('dibulatkan ke bawah seperti di database', () => {
    expect(diskPercent({ path: '/', totalBytes: 1000, usedBytes: 859 })).toBe(85);
    expect(diskPercent({ path: '/', totalBytes: 1000, usedBytes: 860 })).toBe(86);
  });

  it('disk tanpa ukuran dianggap 0%', () => {
    expect(diskPercent({ path: '/', totalBytes: 0, usedBytes: 0 })).toBe(0);
  });
});

describe('daysUntil', () => {
  it('menghitung hari penuh yang tersisa', () => {
    expect(daysUntil('2026-11-23T09:00:00Z', NOW)).toBe(13);
    expect(daysUntil('2026-11-23T10:00:00Z', NOW)).toBe(14);
    expect(daysUntil('2026-11-08T10:00:00Z', NOW)).toBe(-1);
  });
});

describe('isReportStale', () => {
  it('laporan lebih dari 15 menit lalu (tiga laporan terlewat) dianggap basi', () => {
    expect(isReportStale(report('2026-11-09T09:46:00Z'), NOW)).toBe(false);
    expect(isReportStale(report('2026-11-09T09:44:00Z'), NOW)).toBe(true);
  });
});

describe('beban server', () => {
  const loaded = (fifteen: number, availableBytes: number): ServerReport => ({
    ...report('2026-11-09T09:55:00Z'),
    cpuCount: 2,
    load: { one: fifteen, five: fifteen, fifteen },
    memory: { totalBytes: 1000, availableBytes },
  });

  it('load 15 menit dibanding jumlah inti, dalam persen', () => {
    expect(loadPercent(loaded(1.3, 500))).toBe(65);
    expect(loadPercent(report('2026-11-09T09:55:00Z'))).toBeNull();
  });

  it('RAM tersedia dibulatkan ke bawah seperti di database', () => {
    expect(memoryAvailablePercent({ totalBytes: 1000, availableBytes: 99 })).toBe(9);
    expect(memoryAvailablePercent({ totalBytes: 0, availableBytes: 0 })).toBe(0);
  });

  it('tinggi bila load melebihi jumlah inti atau RAM tersedia di bawah 10%', () => {
    expect(isLoadHigh(loaded(2, 500))).toBe(false);
    expect(isLoadHigh(loaded(2.01, 500))).toBe(true);
    expect(isLoadHigh(loaded(0.5, 100))).toBe(false);
    expect(isLoadHigh(loaded(0.5, 99))).toBe(true);
    expect(isLoadHigh(report('2026-11-09T09:55:00Z'))).toBe(false);
  });
});

describe('isServiceUp', () => {
  it('berjalan dan tidak unhealthy', () => {
    expect(isServiceUp({ name: 'db', state: 'running', health: 'healthy' })).toBe(true);
    expect(isServiceUp({ name: 'web', state: 'running', health: '' })).toBe(true);
    expect(isServiceUp({ name: 'db', state: 'running', health: 'unhealthy' })).toBe(false);
    expect(isServiceUp({ name: 'auth', state: 'exited', health: '' })).toBe(false);
    expect(isServiceUp({ name: 'rest', state: 'restarting', health: '' })).toBe(false);
  });
});

describe('formatBytes', () => {
  it('memakai satuan yang mudah dibaca', () => {
    expect(formatBytes(512)).toBe('512 B');
    expect(formatBytes(1536)).toBe('1,5 KB');
    expect(formatBytes(268_435_456_000)).toBe('250 GB');
  });
});

describe('SystemHealthRowSchema', () => {
  it('jawaban database menjadi tipe domain', () => {
    const health = SystemHealthRowSchema.parse({
      checked_at: '2026-11-09T10:00:00Z',
      report: {
        reported_at: '2026-11-09T09:50:00Z',
        app_version: '1.4.0',
        services: [{ name: 'db', state: 'running', health: 'healthy' }],
        disks: [{ path: '/var/lib/docker', total_bytes: 100, used_bytes: 90 }],
        cert_domain: 'admin.rs.test',
        cert_expires_at: '2026-11-20T00:00:00Z',
      },
      backups: [{ finished_at: '2026-11-09T02:31:00Z', ok: false, message: 'disk penuh' }],
      last_backup_ok_at: null,
      license_checkin_at: '2026-11-08T03:00:00Z',
      alerts: [{ kind: 'disk_high', details: { path: '/var/lib/docker', percent: 90 } }],
    });
    expect(health.report?.disks).toEqual([
      { path: '/var/lib/docker', totalBytes: 100, usedBytes: 90 },
    ]);
    expect(health.backups[0]).toEqual({
      finishedAt: '2026-11-09T02:31:00Z',
      ok: false,
      message: 'disk penuh',
    });
    expect(health.alerts[0]?.kind).toBe('disk_high');
    expect(health.report?.load).toBeNull();
    expect(health.report?.memory).toBeNull();
  });

  it('beban dan RAM dari agen versi baru', () => {
    const health = SystemHealthRowSchema.parse({
      checked_at: '2026-11-09T10:00:00Z',
      report: {
        reported_at: '2026-11-09T09:55:00Z',
        app_version: '1.4.0',
        services: [],
        disks: [],
        cert_domain: null,
        cert_expires_at: null,
        cpu_count: 4,
        load_1: 3.5,
        load_5: 4.25,
        load_15: 4.5,
        memory_total_bytes: 16_000,
        memory_available_bytes: 1_000,
      },
      backups: [],
      last_backup_ok_at: null,
      license_checkin_at: null,
      alerts: [
        { kind: 'load_high', details: { load_15: 4.5, cpus: 4, memory_available_percent: 6 } },
      ],
    });
    expect(health.report).toMatchObject({
      cpuCount: 4,
      load: { one: 3.5, five: 4.25, fifteen: 4.5 },
      memory: { totalBytes: 16_000, availableBytes: 1_000 },
    });
    expect(health.alerts[0]?.kind).toBe('load_high');
  });

  it('tanpa laporan agen tetap sah; jenis peringatan lain ditolak', () => {
    const base = {
      checked_at: '2026-11-09T10:00:00Z',
      report: null,
      backups: [],
      last_backup_ok_at: null,
      license_checkin_at: null,
      alerts: [],
    };
    expect(SystemHealthRowSchema.parse(base).report).toBeNull();
    expect(
      SystemHealthRowSchema.safeParse({ ...base, alerts: [{ kind: 'lain', details: {} }] }).success,
    ).toBe(false);
  });
});
