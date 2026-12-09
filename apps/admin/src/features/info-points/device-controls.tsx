import type { VenueId } from '@indoor/domain';
import { Button, toast } from '@indoor/ui';
import { useState } from 'react';
import { FormNotice } from '../auth/auth-layout';
import { useReloadInfoPoints, useSetPairingRequired, useVenueSettings } from './device-queries';

/** Pengaturan perangkat tingkat venue: "Wajib pairing" dan muat ulang semua layar. */
export function DeviceControls({ venueId, hasPoints }: { venueId: VenueId; hasPoints: boolean }) {
  const venue = useVenueSettings(venueId);
  const setRequired = useSetPairingRequired(venueId);
  const reload = useReloadInfoPoints(venueId);
  // Nilai baru tampil langsung selama disimpan; tanpa ini kotak kembali ke nilai lama sampai
  // data venue dimuat ulang.
  const [pending, setPending] = useState<boolean | null>(null);
  const required = pending ?? venue.data?.infoPointPairingRequired ?? false;
  return (
    <div className="grid gap-3 rounded-md border border-line p-4" data-tour="info-points-pairing">
      <label className="flex cursor-pointer items-start gap-2">
        <input
          type="checkbox"
          className="mt-0.5 size-4 accent-ink"
          checked={required}
          disabled={!venue.data || pending !== null}
          onChange={(e) => {
            const next = e.target.checked;
            setPending(next);
            setRequired.mutate(next, {
              onSuccess: () =>
                toast.success(next ? 'Info Point wajib di-pairing' : 'Pairing tidak wajib'),
              onSettled: () => setPending(null),
            });
          }}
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
