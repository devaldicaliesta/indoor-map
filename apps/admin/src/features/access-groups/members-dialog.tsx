import type { AccessGroupWithMembers } from '@indoor/data';
import type { VenueId } from '@indoor/domain';
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  Skeleton,
} from '@indoor/ui';
import { useState } from 'react';
import { FormNotice } from '../auth/auth-layout';
import { useAccessGroupCandidates, useAccessGroupMembers, useToggleMember } from './queries';

/**
 * Anggota kelompok: akun aktif yang punya akses ke venue. Mencentang langsung menyimpan; server
 * menolak akun tanpa akses venue.
 */
export function MembersDialog({
  venueId,
  group,
  onClose,
}: {
  venueId: VenueId;
  group: AccessGroupWithMembers;
  onClose: () => void;
}) {
  const candidates = useAccessGroupCandidates(venueId);
  const members = useAccessGroupMembers(group.id);
  const toggle = useToggleMember(venueId, group.id);
  const [query, setQuery] = useState('');
  // Centang langsung tampil; setelah server menjawab, daftar anggota dari server yang berlaku lagi.
  const [pending, setPending] = useState<Readonly<Record<string, boolean>>>({});
  const current = new Set(members.data ?? []);
  const needle = query.trim().toLowerCase();
  const shown = (candidates.data ?? []).filter(
    (c) =>
      !needle ||
      c.fullName.toLowerCase().includes(needle) ||
      c.email.toLowerCase().includes(needle),
  );
  const loading = candidates.isPending || members.isPending;
  const error = candidates.error ?? members.error ?? toggle.error;

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Anggota {group.name}</DialogTitle>
          <DialogDescription>
            Anggota yang masuk di Visitor bisa memakai jalur kelompok ini. Hanya akun dengan akses
            ke venue ini yang bisa dipilih.
          </DialogDescription>
        </DialogHeader>
        <Input
          type="search"
          aria-label="Cari pengguna"
          placeholder="Cari nama atau email"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {error ? <FormNotice tone="error">{error.message}</FormNotice> : null}
        {loading ? (
          <div className="grid gap-2" aria-busy="true">
            <Skeleton className="h-5" />
            <Skeleton className="h-5" />
            <Skeleton className="h-5 w-2/3" />
          </div>
        ) : shown.length === 0 ? (
          <p className="text-ink-muted">
            {needle
              ? 'Tidak ada pengguna yang cocok.'
              : 'Belum ada pengguna dengan akses venue ini.'}
          </p>
        ) : (
          <ul className="grid gap-1" aria-label={`Pengguna untuk ${group.name}`}>
            {shown.map((c) => (
              <li key={c.userId}>
                <label className="flex min-h-11 cursor-pointer items-center gap-3 rounded-sm px-2 hover:bg-canvas">
                  <input
                    type="checkbox"
                    className="size-4 accent-ink"
                    checked={pending[c.userId] ?? current.has(c.userId)}
                    disabled={c.userId in pending}
                    onChange={(e) => {
                      const member = e.target.checked;
                      setPending((p) => ({ ...p, [c.userId]: member }));
                      toggle.mutate(
                        { userId: c.userId, member },
                        {
                          onSettled: () => setPending(({ [c.userId]: _, ...rest }) => rest),
                        },
                      );
                    }}
                  />
                  <span className="min-w-0">
                    <span className="block truncate font-bold">{c.fullName}</span>
                    <span className="block truncate text-ink-muted text-sm">{c.email}</span>
                  </span>
                </label>
              </li>
            ))}
          </ul>
        )}
        <DialogFooter>
          <Button onClick={onClose}>Selesai</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
