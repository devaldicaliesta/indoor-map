import type { InfoPoint } from '@indoor/domain';
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@indoor/ui';
import { useEffect } from 'react';
import { FormNotice } from '../auth/auth-layout';
import { useCreatePairingCode } from './device-queries';

const time = new Intl.DateTimeFormat('id-ID', { hour: '2-digit', minute: '2-digit' });

/**
 * Kode pairing sekali pakai untuk satu Info Point. Membuka dialog langsung membuat kode; kode
 * sebelumnya yang belum dipakai otomatis batal.
 */
export function PairingDialog({ point, onClose }: { point: InfoPoint; onClose: () => void }) {
  const create = useCreatePairingCode();
  const { mutate } = create;
  useEffect(() => mutate(point.id), [mutate, point.id]);
  const code = create.data?.code;
  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Pairing perangkat {point.name}</DialogTitle>
          <DialogDescription>
            Buka URL Info Point ini di perangkat layar sentuh, lalu ketik kode di bawah pada layar
            pairing. Kode hanya sekali pakai; perangkat lama Info Point ini otomatis terlepas.
          </DialogDescription>
        </DialogHeader>
        {code ? (
          <div className="grid justify-items-start gap-1">
            <output
              aria-label="Kode pairing"
              className="font-bold font-mono text-4xl tracking-[0.2em]"
            >
              {code.slice(0, 4)}-{code.slice(4)}
            </output>
            <p className="text-ink-muted text-sm">
              Berlaku sampai pukul {time.format(new Date(create.data?.expiresAt ?? ''))}.
            </p>
          </div>
        ) : create.isPending ? (
          <p className="text-ink-muted">Membuat kode…</p>
        ) : null}
        {create.error ? <FormNotice tone="error">{create.error.message}</FormNotice> : null}
        <DialogFooter>
          <Button
            variant="ghost"
            disabled={create.isPending}
            onClick={() => create.mutate(point.id)}
          >
            Buat kode baru
          </Button>
          <Button onClick={onClose}>Selesai</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
