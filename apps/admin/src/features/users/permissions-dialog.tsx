import {
  grantableModules,
  normalizeModulePermissions,
  type PermissionModule,
  type Profile,
} from '@indoor/domain';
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
import { PERMISSION_MODULE_LABELS, ROLE_LABELS } from '../../app/navigation';
import { useUpdateUser } from './queries';

const MODULE_HINTS: Record<PermissionModule, string> = {
  locations: 'Lokasi, tipe, kategori, jam operasional, dan alias pencarian',
  map: 'Fitur peta di Editor Peta',
  routes: 'Jalur pengunjung dan konektor antar-lantai',
  closures: 'Penutupan sementara',
  publish: 'Validasi, publish, rollback, dan export',
  users: 'Mengundang anggota venue',
};

export function modulePermissionSummary(profile: Profile): string {
  if (profile.role === 'super_admin' || profile.modulePermissions === null) return 'Sesuai role';
  if (profile.modulePermissions.length === 0) return 'Hanya baca';
  return profile.modulePermissions.map((module) => PERMISSION_MODULE_LABELS[module]).join(', ');
}

export function PermissionsDialog({ profile, onClose }: { profile: Profile; onClose: () => void }) {
  const update = useUpdateUser();
  const modules = grantableModules(profile.role);
  const [restricted, setRestricted] = useState(profile.modulePermissions !== null);
  const [selected, setSelected] = useState<PermissionModule[]>(
    profile.modulePermissions ?? modules,
  );

  function toggle(module: PermissionModule, checked: boolean) {
    setSelected((current) =>
      checked
        ? normalizeModulePermissions([...current, module])
        : current.filter((m) => m !== module),
    );
  }

  function submit() {
    update.mutate(
      {
        userId: profile.userId,
        patch: { modulePermissions: restricted ? normalizeModulePermissions(selected) : null },
      },
      {
        onSuccess: () => {
          toast.success(`Hak akses ${profile.fullName} disimpan`);
          onClose();
        },
        onError: (error) => toast.error('Hak akses tidak disimpan', { description: error.message }),
      },
    );
  }

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Hak akses {profile.fullName}</DialogTitle>
          <DialogDescription>
            Membatasi modul yang boleh diubah, di dalam batas role {ROLE_LABELS[profile.role]}.
            Modul yang tidak dicentang tetap bisa dilihat tetapi tidak bisa diubah.
          </DialogDescription>
        </DialogHeader>
        <fieldset className="grid gap-3">
          <legend className="sr-only">Cakupan hak akses</legend>
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="radio"
              name="permission-scope"
              className="size-4 accent-ink"
              checked={!restricted}
              onChange={() => setRestricted(false)}
            />
            Semua modul role {ROLE_LABELS[profile.role]}
          </label>
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="radio"
              name="permission-scope"
              className="size-4 accent-ink"
              checked={restricted}
              onChange={() => setRestricted(true)}
            />
            Hanya modul tertentu
          </label>
        </fieldset>
        <fieldset disabled={!restricted} className="grid gap-2 pl-6 disabled:opacity-50">
          <legend className="sr-only">Modul yang boleh diubah</legend>
          {modules.map((module) => (
            <label key={module} className="flex cursor-pointer items-start gap-2">
              <input
                type="checkbox"
                className="mt-0.5 size-4 accent-ink"
                checked={selected.includes(module)}
                onChange={(event) => toggle(module, event.target.checked)}
              />
              <span className="grid">
                <span className="font-bold">{PERMISSION_MODULE_LABELS[module]}</span>
                <span className="text-ink-muted text-sm">{MODULE_HINTS[module]}</span>
              </span>
            </label>
          ))}
          {restricted && selected.length === 0 ? (
            <p className="text-ink-muted text-sm">
              Tanpa modul dicentang, pengguna ini hanya bisa melihat.
            </p>
          ) : null}
        </fieldset>
        <DialogFooter>
          <Button onClick={onClose}>Batal</Button>
          <Button variant="primary" disabled={update.isPending} onClick={submit}>
            {update.isPending ? 'Menyimpan…' : 'Simpan'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
