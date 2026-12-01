import type { AccessGroupWithMembers } from '@indoor/data';
import { DataError } from '@indoor/data';
import type { VenueId } from '@indoor/domain';
import {
  Button,
  type DataColumn,
  DataTable,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  EmptyState,
  queryRows,
  toast,
} from '@indoor/ui';
import { useState } from 'react';
import { Can } from '../../app/auth/can';
import { useTableState } from '../../hooks/use-table-state';
import { FormNotice } from '../auth/auth-layout';
import { AccessGroupDialog } from './access-group-dialog';
import { MembersDialog } from './members-dialog';
import { useAccessGroups, useRemoveAccessGroup } from './queries';

function DeleteAccessGroupDialog({
  venueId,
  group,
  onClose,
}: {
  venueId: VenueId;
  group: AccessGroupWithMembers;
  onClose: () => void;
}) {
  const remove = useRemoveAccessGroup(venueId);
  // Server menolak menghapus kelompok yang masih menandai jalur (agar tidak diam-diam publik).
  const inUse = remove.error instanceof DataError && remove.error.kind === 'conflict';
  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Hapus kelompok {group.name}?</DialogTitle>
          <DialogDescription>
            Anggotanya ikut dilepas. Kelompok yang masih menandai jalur, konektor, atau area tidak
            bisa dihapus.
          </DialogDescription>
        </DialogHeader>
        {remove.error ? (
          <FormNotice tone="error">
            {inUse
              ? `${group.name} masih menandai jalur, konektor, atau area. Lepas tandanya di Editor Peta lebih dulu.`
              : remove.error.message}
          </FormNotice>
        ) : null}
        <DialogFooter>
          <Button onClick={onClose}>{inUse ? 'Tutup' : 'Batal'}</Button>
          {inUse ? null : (
            <Button
              variant="danger"
              disabled={remove.isPending}
              onClick={() =>
                remove.mutate(group.id, {
                  onSuccess: () => {
                    toast.success(`Kelompok ${group.name} dihapus`);
                    onClose();
                  },
                })
              }
            >
              Hapus kelompok
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

type Open =
  | { kind: 'form'; group: AccessGroupWithMembers | null }
  | { kind: 'members'; group: AccessGroupWithMembers }
  | { kind: 'delete'; group: AccessGroupWithMembers }
  | null;

/** Kelompok akses jalur terbatas di venue terpilih (Admin/Super Admin mengelola). */
export function AccessGroupsPanel({ venueId, venueName }: { venueId: VenueId; venueName: string }) {
  const groups = useAccessGroups(venueId);
  const [open, setOpen] = useState<Open>(null);
  const table = useTableState({ filters: [] });
  const result = groups.data
    ? queryRows(groups.data, table.state, { text: (group) => [group.name], filters: {} })
    : undefined;

  const columns: DataColumn<AccessGroupWithMembers>[] = [
    { id: 'name', header: 'Nama', className: 'font-bold', cell: (group) => group.name },
    {
      id: 'members',
      header: 'Anggota',
      className: 'text-right font-mono tabular-nums',
      cell: (group) => group.memberCount,
    },
    {
      id: 'actions',
      header: 'Aksi',
      className: 'text-right',
      cell: (group) => (
        <Can action="settings.edit">
          <div className="flex justify-end gap-2">
            <Button size="sm" onClick={() => setOpen({ kind: 'members', group })}>
              Anggota
            </Button>
            <Button size="sm" onClick={() => setOpen({ kind: 'form', group })}>
              Ubah
            </Button>
            <Button
              size="sm"
              variant="ghost"
              className="text-danger"
              onClick={() => setOpen({ kind: 'delete', group })}
            >
              Hapus
            </Button>
          </div>
        </Can>
      ),
    },
  ];

  return (
    <div className="grid gap-4">
      <p className="text-ink-muted">
        Kelompok akses di {venueName}. Tandai jalur, konektor, atau area di Editor Peta agar hanya
        dipakai rute anggota kelompok, misalnya lorong servis untuk staf.
      </p>
      <DataTable
        label="Kelompok akses"
        columns={columns}
        rows={result?.rows}
        rowKey={(group) => group.id}
        total={result?.total ?? 0}
        table={table}
        search={{ placeholder: 'Cari nama kelompok' }}
        error={groups.error?.message ?? null}
        onRetry={() => void groups.refetch()}
        actions={
          <Can action="settings.edit">
            <Button variant="primary" onClick={() => setOpen({ kind: 'form', group: null })}>
              Tambah kelompok
            </Button>
          </Can>
        }
        empty={
          <EmptyState
            title="Belum ada kelompok akses"
            description="Tambahkan kelompok, misalnya Staf, lalu tandai jalur khususnya di Editor Peta."
          />
        }
      />
      {open?.kind === 'form' ? (
        <AccessGroupDialog venueId={venueId} group={open.group} onClose={() => setOpen(null)} />
      ) : null}
      {open?.kind === 'members' ? (
        <MembersDialog venueId={venueId} group={open.group} onClose={() => setOpen(null)} />
      ) : null}
      {open?.kind === 'delete' ? (
        <DeleteAccessGroupDialog
          venueId={venueId}
          group={open.group}
          onClose={() => setOpen(null)}
        />
      ) : null}
    </div>
  );
}
