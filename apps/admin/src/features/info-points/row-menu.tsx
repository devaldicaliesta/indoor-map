import type { InfoPoint, VenueId } from '@indoor/domain';
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  toast,
} from '@indoor/ui';
import { MoreHorizontalIcon } from 'lucide-react';
import { useState } from 'react';
import { FormNotice } from '../auth/auth-layout';
import { useCreatePairingCode, useReloadInfoPoints, useRevokeDevice } from './device-queries';
import { PairingDialog } from './pairing-dialog';

/**
 * Aksi sekunder satu Info Point dalam satu menu agar baris tabel tetap ringkas: URL, preview,
 * perangkat (Admin/Super Admin), dan hapus (yang boleh mengubah).
 */
export function InfoPointRowMenu({
  venueId,
  point,
  link,
  paired,
  canDevice,
  onRemove,
}: {
  venueId: VenueId;
  point: InfoPoint;
  link: string | null;
  paired: boolean;
  canDevice: boolean;
  onRemove: (() => void) | null;
}) {
  const [open, setOpen] = useState<'pairing' | 'revoke' | null>(null);
  const reload = useReloadInfoPoints(venueId);
  const revoke = useRevokeDevice(venueId);
  const create = useCreatePairingCode();

  const copyLink = () =>
    link &&
    void navigator.clipboard
      .writeText(link)
      .then(() => toast.success('URL Info Point disalin'))
      .catch(() => toast.error(`Salin manual: ${link}`));
  const requestReload = () =>
    reload.mutate(point.id, {
      onSuccess: () =>
        toast.success(`Permintaan muat ulang dikirim ke ${point.name}`, {
          description: 'Layar memuat ulang dalam 30 detik bila online.',
        }),
      onError: (error) => toast.error(error.message),
    });
  const startPairing = () => {
    create.reset();
    create.mutate(point.id);
    setOpen('pairing');
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button size="icon" variant="ghost" aria-label={`Aksi lain ${point.name}`}>
            <MoreHorizontalIcon className="size-4" strokeWidth={1.75} />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem disabled={!link} onSelect={copyLink}>
            Salin URL Info Point
          </DropdownMenuItem>
          <DropdownMenuItem
            disabled={!link}
            onSelect={() => link && window.open(link, '_blank', 'noopener')}
          >
            Preview
          </DropdownMenuItem>
          {canDevice ? (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuItem onSelect={startPairing}>Pairing perangkat…</DropdownMenuItem>
              <DropdownMenuItem disabled={!paired || reload.isPending} onSelect={requestReload}>
                Muat ulang perangkat
              </DropdownMenuItem>
              <DropdownMenuItem
                variant="danger"
                disabled={!paired}
                onSelect={() => setOpen('revoke')}
              >
                Cabut perangkat…
              </DropdownMenuItem>
            </>
          ) : null}
          {onRemove ? (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="danger" onSelect={onRemove}>
                Hapus…
              </DropdownMenuItem>
            </>
          ) : null}
        </DropdownMenuContent>
      </DropdownMenu>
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
    </>
  );
}
