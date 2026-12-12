import { parseSsoDomains, type SsoProvider, ssoMetadataProblem } from '@indoor/domain';
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  Label,
  toast,
} from '@indoor/ui';
import { type FormEvent, useState } from 'react';
import { FormNotice } from '../../auth/auth-layout';
import { useAddSsoProvider, useRemoveSsoProvider } from './queries';

export function AddProviderDialog({ onClose }: { onClose: () => void }) {
  const add = useAddSsoProvider();
  const [problem, setProblem] = useState<string | null>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const metadataXml = String(form.get('metadata')).trim();
    const domains = parseSsoDomains(String(form.get('domains')));
    const invalid = ssoMetadataProblem(metadataXml) ?? (domains.ok ? null : domains.message);
    setProblem(invalid);
    if (invalid || !domains.ok) return;
    add.mutate(
      { metadataXml, domains: domains.domains },
      {
        onSuccess: () => {
          toast.success('Penyedia SSO ditambahkan', {
            description: `Email ${domains.domains.join(', ')} kini bisa masuk lewat SSO setelah didaftarkan.`,
          });
          onClose();
        },
      },
    );
  }

  const error = problem ?? add.error?.message ?? null;
  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Tambah penyedia SSO</DialogTitle>
          <DialogDescription>
            Minta metadata SAML dari pengelola IdP (Microsoft Entra ID, Google Workspace, ADFS,
            Keycloak, atau lainnya), lalu tempel di sini.
          </DialogDescription>
        </DialogHeader>
        <form className="grid gap-4" onSubmit={submit} noValidate>
          <div className="grid gap-1">
            <Label htmlFor="sso-metadata">Metadata IdP (XML)</Label>
            <textarea
              id="sso-metadata"
              name="metadata"
              rows={8}
              required
              spellCheck={false}
              placeholder='<md:EntityDescriptor entityID="…">'
              className="w-full resize-y rounded-sm border border-ink-muted bg-surface px-3 py-2 font-mono text-ink text-xs"
            />
          </div>
          <div className="grid gap-1">
            <Label htmlFor="sso-domains">Domain email</Label>
            <Input id="sso-domains" name="domains" required placeholder="kampus.ac.id" />
            <p className="text-ink-muted text-sm">
              Pisahkan dengan koma bila lebih dari satu. Email berdomain ini diarahkan ke IdP saat
              memilih Masuk dengan SSO.
            </p>
          </div>
          {error ? <FormNotice tone="error">{error}</FormNotice> : null}
          <DialogFooter>
            <Button type="button" onClick={onClose}>
              Batal
            </Button>
            <Button type="submit" variant="primary" disabled={add.isPending}>
              {add.isPending ? 'Menyimpan…' : 'Tambah penyedia'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function RemoveProviderDialog({
  provider,
  onClose,
}: {
  provider: SsoProvider;
  onClose: () => void;
}) {
  const remove = useRemoveSsoProvider();
  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Hapus penyedia {provider.domains.join(', ')}?</DialogTitle>
          <DialogDescription>
            Email berdomain ini tidak bisa lagi masuk lewat SSO. Penyedia yang masih punya akun SSO
            terdaftar tidak bisa dihapus.
          </DialogDescription>
        </DialogHeader>
        {remove.error ? <FormNotice tone="error">{remove.error.message}</FormNotice> : null}
        <DialogFooter>
          <Button onClick={onClose}>Batal</Button>
          <Button
            variant="danger"
            disabled={remove.isPending}
            onClick={() =>
              remove.mutate(provider.id, {
                onSuccess: () => {
                  toast.success('Penyedia SSO dihapus');
                  onClose();
                },
              })
            }
          >
            Hapus penyedia
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
