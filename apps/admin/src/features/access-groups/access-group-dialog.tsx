import { type AccessGroupWithMembers, DataError } from '@indoor/data';
import { accessGroupName, type VenueId } from '@indoor/domain';
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  toast,
} from '@indoor/ui';
import { type FormEvent, useState } from 'react';
import { Field } from '../../app/components/field';
import { FormNotice } from '../auth/auth-layout';
import { useSaveAccessGroup } from './queries';

/** Tambah kelompok baru atau ubah nama kelompok. */
export function AccessGroupDialog({
  venueId,
  group,
  onClose,
}: {
  venueId: VenueId;
  group: AccessGroupWithMembers | null;
  onClose: () => void;
}) {
  const save = useSaveAccessGroup(venueId);
  const [name, setName] = useState(group?.name ?? '');
  const [nameError, setNameError] = useState<string>();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const checked = accessGroupName(name);
    setNameError('error' in checked ? checked.error : undefined);
    if ('error' in checked) return;
    save.mutate(
      { id: group?.id ?? null, name: checked.name },
      {
        onSuccess: (saved) => {
          toast.success(group ? 'Kelompok disimpan' : 'Kelompok ditambahkan', {
            description: saved.name,
          });
          onClose();
        },
      },
    );
  }

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{group ? `Ubah ${group.name}` : 'Tambah kelompok akses'}</DialogTitle>
          <DialogDescription>
            Jalur, konektor, dan area yang ditandai kelompok ini hanya dipakai rute anggotanya dan
            tidak tampil untuk pengunjung umum.
          </DialogDescription>
        </DialogHeader>
        <form className="grid gap-4" onSubmit={submit} noValidate>
          <Field
            id="access-group-name"
            label="Nama"
            error={nameError}
            hint="Misalnya Staf atau Keamanan."
          >
            <Input
              id="access-group-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoFocus
              aria-invalid={nameError ? true : undefined}
            />
          </Field>
          {save.error ? (
            <FormNotice tone="error">
              {save.error instanceof DataError && save.error.kind === 'conflict'
                ? 'Nama ini sudah dipakai kelompok lain di venue ini.'
                : save.error.message}
            </FormNotice>
          ) : null}
          <DialogFooter>
            <Button type="submit" variant="primary" disabled={save.isPending}>
              {save.isPending ? 'Menyimpan…' : group ? 'Simpan kelompok' : 'Tambah kelompok'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
