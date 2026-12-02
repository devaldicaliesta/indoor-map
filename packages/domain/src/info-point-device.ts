/** Perangkat Info Point mengirim heartbeat tiap 30 detik. */
export const INFO_POINT_HEARTBEAT_SECONDS = 30;
/** Tanpa heartbeat selama ini perangkat dianggap offline (TC-DEV-02: ≤ 2 menit). */
export const INFO_POINT_OFFLINE_SECONDS = 120;

/** Jawaban heartbeat dari server (`info_point_heartbeat`). */
export type InfoPointHeartbeatStatus = 'paired' | 'pairing_required' | 'open' | 'unknown';

export type InfoPointDeviceStatus = 'online' | 'offline' | 'unpaired';

/** Status perangkat untuk daftar Admin, dari waktu pairing dan heartbeat terakhir. */
export function infoPointDeviceStatus(
  device: { pairedAt: string | null; lastHeartbeatAt: string | null },
  now: Date | number,
): InfoPointDeviceStatus {
  if (!device.pairedAt) return 'unpaired';
  if (!device.lastHeartbeatAt) return 'offline';
  const at = typeof now === 'number' ? now : now.getTime();
  const silentMs = at - Date.parse(device.lastHeartbeatAt);
  return silentMs <= INFO_POINT_OFFLINE_SECONDS * 1000 ? 'online' : 'offline';
}

/**
 * Perangkat memuat ulang bila permintaan reload berubah sejak heartbeat pertamanya; permintaan
 * yang sudah ada saat halaman dibuka sudah terpenuhi oleh pembukaan itu sendiri.
 */
export function reloadRequested(
  baseline: string | null | undefined,
  latest: string | null,
): boolean {
  return baseline !== undefined && latest !== null && latest !== baseline;
}

const PAIRING_CODE = /^[A-HJKMNP-Z2-9]{8}$/;

/** Kode pairing yang diketik: huruf besar, tanpa spasi dan tanda hubung; `null` bila bentuknya salah. */
export function normalizePairingCode(input: string): string | null {
  const code = input.toUpperCase().replace(/[\s-]/g, '');
  return PAIRING_CODE.test(code) ? code : null;
}
