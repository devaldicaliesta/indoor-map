import type { InfoPointDevice } from '@indoor/data';
import { type InfoPointDeviceStatus, infoPointDeviceStatus } from '@indoor/domain';
import { StatusDot } from '@indoor/ui';
import { inVenueTime } from '../../app/format';

const LABELS: Record<InfoPointDeviceStatus, string> = {
  online: 'Online',
  offline: 'Offline',
  unpaired: 'Belum di-pairing',
};
const TONES = { online: 'ok', offline: 'danger', unpaired: 'neutral' } as const;

export const deviceStatusOf = (device: InfoPointDevice | undefined, now: number) =>
  infoPointDeviceStatus(device ?? { pairedAt: null, lastHeartbeatAt: null }, now);

/** Status perangkat, waktu terakhir aktif, dan versi peta yang dimuat layar. */
export function DeviceStatus({
  device,
  now,
  timezone,
}: {
  device: InfoPointDevice | undefined;
  now: number;
  timezone: string;
}) {
  const status = deviceStatusOf(device, now);
  return (
    <span className="grid gap-0.5">
      <StatusDot tone={TONES[status]} hollow={status === 'unpaired'}>
        {LABELS[status]}
      </StatusDot>
      {device?.lastHeartbeatAt && status !== 'unpaired' ? (
        <span className="text-ink-muted text-sm">
          Terakhir aktif {inVenueTime(device.lastHeartbeatAt, timezone)}
          {device.loadedVersion ? ` · peta v${device.loadedVersion}` : ''}
        </span>
      ) : null}
    </span>
  );
}
