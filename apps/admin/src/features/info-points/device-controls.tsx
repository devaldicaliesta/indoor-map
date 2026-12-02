import type { VenueId } from '@indoor/domain';
import { Button, toast } from '@indoor/ui';
import { FormNotice } from '../auth/auth-layout';
import { useReloadInfoPoints, useSetPairingRequired, useVenueSettings } from './device-queries';

/** Pengaturan perangkat tingkat venue: "Wajib pairing" dan muat ulang semua layar. */
export function DeviceControls({ venueId, hasPoints }: { venueId: VenueId; hasPoints: boolean }) {
  const venue = useVenueSettings(venueId);
  const setRequired = useSetPairingRequired(venueId);
  const reload = useReloadInfoPoints(venueId);
  const required = venue.data?.infoPointPairingRequired ?? false;
  return (
    <div className="grid gap-3 rounded-md border border-line p-4">
      <label className="flex cursor-pointer items-start gap-2">
        <input
          type="checkbox"
          className="mt-0.5 size-4 accent-ink"
          checked={required}
          disabled={!venue.data || setRequired.isPending}
          onChange={(e) =>
            setRequired.mutate(e.target.checked, {
              onSuccess: () =>
                toast.success(
                  e.target.checked ? 'Info Point wajib di-pairing' : 'Pairing tidak wajib',
                ),
            })
          }
        />
        <span>
          <span className="font-bold">Wajib pairing</span>
          <span className="block text-ink-muted text-sm">
            Hanya perangkat yang sudah di-pairing yang bisa membuka Info Point venue ini. Pasangkan
            setiap layar lebih dulu sebelum menyalakannya.
          </span>
        </span>
      </label>
      {setRequired.error ? <FormNotice tone="error">{setRequired.error.message}</FormNotice> : null}
      <Button
        size="sm"
        className="justify-self-start"
        disabled={!hasPoints || reload.isPending}
        onClick={() =>
          reload.mutate(undefined, {
            onSuccess: (count) =>
              toast.success(`Permintaan muat ulang dikirim ke ${count} Info Point`, {
                description: 'Layar yang online memuat ulang dalam 30 detik.',
              }),
            onError: (error) => toast.error(error.message),
          })
        }
      >
        Muat ulang semua Info Point
      </Button>
    </div>
  );
}
