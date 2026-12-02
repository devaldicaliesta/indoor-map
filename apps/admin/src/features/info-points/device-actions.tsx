import type { InfoPoint, VenueId } from '@indoor/domain';
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  toast,
} from '@indoor/ui';
import { useState } from 'react';
import { FormNotice } from '../auth/auth-layout';
import { useCreatePairingCode, useReloadInfoPoints, useRevokeDevice } from './device-queries';
import { PairingDialog } from './pairing-dialog';

/** Aksi perangkat satu Info Point: pairing, muat ulang, dan cabut (Admin/Super Admin). */
export function DeviceActions({
  venueId,
  point,
  paired,
}: {
  venueId: VenueId;
  point: InfoPoint;
  paired: boolean;
}) {
  const [open, setOpen] = useState<'pairing' | 'revoke' | null>(null);
  const reload = useReloadInfoPoints(venueId);
  const revoke = useRevokeDevice(venueId);
  const create = useCreatePairingCode();
  return (
    <div className="flex flex-wrap gap-1">
      <Button
        size="sm"
        onClick={() => {
          create.reset();
          create.mutate(point.id);
          setOpen('pairing');
        }}
      >
        Pairing perangkat
      </Button>
      <Button
        size="sm"
        variant="ghost"
        disabled={!paired || reload.isPending}
        onClick={() =>
          reload.mutate(point.id, {
            onSuccess: () =>
              toast.success(`Permintaan muat ulang dikirim ke ${point.name}`, {
                description: 'Layar memuat ulang dalam 30 detik bila online.',
              }),
            onError: (error) => toast.error(error.message),
          })
        }
      >
        Muat ulang
      </Button>
      <Button
        size="sm"
        variant="ghost"
        className="text-danger"
        disabled={!paired}
        onClick={() => setOpen('revoke')}
      >
        Cabut perangkat
      </Button>
      {open === 'pairing' ? (
        <PairingDialog point={point} create={create} onClose={() => setOpen(null)} />
      ) : null}
      <Dialog open={open === 'revoke'} onOpenChange={(next) => (next ? null : setOpen(null))}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Cabut perangkat {point.name}?</DialogTitle>
            <DialogDescription>
              Perangkat ini tidak lagi tercatat. Bila venue mewajibkan pairing, layarnya kembali ke
              layar pairing dalam 30 detik.
            </DialogDescription>
          </DialogHeader>
          {revoke.error ? <FormNotice tone="error">{revoke.error.message}</FormNotice> : null}
          <DialogFooter>
            <Button variant="ghost" onClick={() => setOpen(null)}>
              Batal
            </Button>
            <Button
              variant="danger"
              disabled={revoke.isPending}
              onClick={() =>
                revoke.mutate(point.id, {
                  onSuccess: () => {
                    toast.success(`Perangkat ${point.name} dicabut`);
                    setOpen(null);
                  },
                })
              }
            >
              Cabut perangkat
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
