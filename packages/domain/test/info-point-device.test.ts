import { describe, expect, it } from 'vitest';
import {
  INFO_POINT_OFFLINE_SECONDS,
  infoPointDeviceStatus,
  normalizePairingCode,
  reloadRequested,
} from '../src';

describe('status perangkat Info Point', () => {
  const now = Date.parse('2026-12-01T10:00:00Z');
  const ago = (seconds: number) => new Date(now - seconds * 1000).toISOString();
  const paired = ago(3600);

  it('belum di-pairing, online, dan offline setelah 2 menit tanpa heartbeat', () => {
    expect(infoPointDeviceStatus({ pairedAt: null, lastHeartbeatAt: ago(5) }, now)).toBe(
      'unpaired',
    );
    expect(infoPointDeviceStatus({ pairedAt: paired, lastHeartbeatAt: ago(30) }, now)).toBe(
      'online',
    );
    expect(
      infoPointDeviceStatus(
        { pairedAt: paired, lastHeartbeatAt: ago(INFO_POINT_OFFLINE_SECONDS) },
        now,
      ),
    ).toBe('online');
    expect(
      infoPointDeviceStatus(
        { pairedAt: paired, lastHeartbeatAt: ago(INFO_POINT_OFFLINE_SECONDS + 1) },
        new Date(now),
      ),
    ).toBe('offline');
    expect(infoPointDeviceStatus({ pairedAt: paired, lastHeartbeatAt: null }, now)).toBe('offline');
  });
});

describe('permintaan reload', () => {
  it('hanya bila berubah sejak heartbeat pertama', () => {
    // Heartbeat pertama menetapkan acuan, termasuk permintaan lama yang sudah terpenuhi.
    expect(reloadRequested(undefined, '2026-12-01T09:00:00Z')).toBe(false);
    expect(reloadRequested('2026-12-01T09:00:00Z', '2026-12-01T09:00:00Z')).toBe(false);
    expect(reloadRequested('2026-12-01T09:00:00Z', '2026-12-01T10:00:00Z')).toBe(true);
    expect(reloadRequested(null, '2026-12-01T10:00:00Z')).toBe(true);
    expect(reloadRequested(null, null)).toBe(false);
  });
});

describe('kode pairing', () => {
  it('huruf besar tanpa spasi dan tanda hubung; bentuk salah ditolak', () => {
    expect(normalizePairingCode(' abcd-efgh ')).toBe('ABCDEFGH');
    expect(normalizePairingCode('ABCD EF2H')).toBe('ABCDEF2H');
    expect(normalizePairingCode('ABCDEFG')).toBeNull();
    // 0, O, 1, I, dan L tidak dipakai agar tidak tertukar.
    expect(normalizePairingCode('ABCDEFG0')).toBeNull();
    expect(normalizePairingCode('ABCDEFGL')).toBeNull();
  });
});
