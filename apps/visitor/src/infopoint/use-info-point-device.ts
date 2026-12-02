import { INFO_POINT_HEARTBEAT_SECONDS, reloadRequested, type VenueId } from '@indoor/domain';
import { useCallback, useEffect, useRef, useState } from 'react';
import { data } from '../data/client';
import { readDeviceToken, saveDeviceToken } from './device-token';

export type DeviceAccess = 'checking' | 'allowed' | 'pairing';

/**
 * Heartbeat perangkat Info Point tiap 30 detik membawa versi peta yang dimuat. Venue yang
 * mewajibkan pairing menolak perangkat tanpa token sah (layar pairing); permintaan reload dari
 * Admin memuat ulang halaman. Bila server tidak terjangkau, layar tetap berjalan (peta publik
 * tersimpan), sama seperti saat offline.
 */
export function useInfoPointDevice(
  venueId: VenueId,
  code: string,
  loadedVersion: number | null,
): { access: DeviceAccess; paired: (token: string) => void } {
  const [access, setAccess] = useState<DeviceAccess>('checking');
  const [token, setToken] = useState(() => readDeviceToken(venueId, code));
  const version = useRef(loadedVersion);
  version.current = loadedVersion;
  // `undefined` sampai heartbeat pertama menetapkan acuan permintaan reload.
  const baseline = useRef<string | null | undefined>(undefined);

  useEffect(() => {
    let active = true;
    async function beat() {
      try {
        const reply = await data.infoPoints.heartbeat(venueId, code, token, version.current);
        if (!active) return;
        if (reply.status === 'pairing_required') {
          if (token) saveDeviceToken(venueId, code, null);
          setAccess('pairing');
          return;
        }
        setAccess('allowed');
        if (reply.status !== 'paired') return;
        if (reloadRequested(baseline.current, reply.reloadRequestedAt)) {
          window.location.reload();
          return;
        }
        baseline.current = reply.reloadRequestedAt;
      } catch {
        if (active) setAccess((current) => (current === 'checking' ? 'allowed' : current));
      }
    }
    void beat();
    const timer = window.setInterval(() => void beat(), INFO_POINT_HEARTBEAT_SECONDS * 1000);
    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, [venueId, code, token]);

  const paired = useCallback(
    (next: string) => {
      saveDeviceToken(venueId, code, next);
      setToken(next);
      setAccess('checking');
    },
    [venueId, code],
  );
  return { access, paired };
}
