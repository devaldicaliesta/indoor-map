import { type AppRole, type SsoProvider, ssoEmailDomain } from '@indoor/domain';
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
import { QuotaNotice, useQuotaBlock } from '../../license/quota-notice';
import { RoleSelect } from '../../users/role-select';
import { useRegisterSsoAccount } from './queries';

/** Penyedia dipilih dari domain email, jadi Super Admin cukup mengetik emailnya. */
export function RegisterAccountDialog({
  providers,
  onClose,
}: {
  providers: SsoProvider[];
  onClose: () => void;
}) {
  const register = useRegisterSsoAccount();
  const userQuota = useQuotaBlock('users');
  const [role, setRole] = useState<AppRole>('editor');
  const [problem, setProblem] = useState<string | null>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get('email')).trim();
    const domain = ssoEmailDomain(email);
    const provider = providers.find((p) => domain !== null && p.domains.includes(domain));
    if (!provider) {
      setProblem(
        domain
          ? `Domain ${domain} belum punya penyedia SSO. Tambahkan penyedianya lebih dulu.`
          : 'Masukkan email yang sah.',
      );
      return;
    }
    setProblem(null);
    register.mutate(
      { providerId: provider.id, email, fullName: String(form.get('fullName')), role },
      {
        onSuccess: () => {
          toast.success('Akun SSO didaftarkan', {
            description: `${email} kini bisa masuk lewat SSO.`,
          });
          onClose();
        },
      },
    );
  }

  const error = problem ?? register.error?.message ?? null;
  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Daftarkan akun SSO</DialogTitle>
          <DialogDescription>
            Hanya email yang didaftarkan di sini yang bisa masuk lewat SSO; role-nya ditentukan di
            sini, bukan di IdP. Akun SSO memakai kuota pengguna lisensi.
          </DialogDescription>
        </DialogHeader>
        <QuotaNotice message={userQuota} />
        <form className="grid gap-4" onSubmit={submit}>
          <div className="grid gap-1">
            <Label htmlFor="sso-account-name">Nama lengkap</Label>
            <Input id="sso-account-name" name="fullName" required autoFocus />
          </div>
          <div className="grid gap-1">
            <Label htmlFor="sso-account-email">Email</Label>
            <Input id="sso-account-email" name="email" type="email" required />
          </div>
          <div className="grid gap-1">
            <Label htmlFor="sso-account-role">Role</Label>
            <RoleSelect id="sso-account-role" label="Role" value={role} onChange={setRole} />
          </div>
          {error ? <FormNotice tone="error">{error}</FormNotice> : null}
          <DialogFooter>
            <Button type="button" onClick={onClose}>
              Batal
            </Button>
            <Button
              type="submit"
              variant="primary"
              disabled={register.isPending || userQuota !== null}
            >
              {register.isPending ? 'Menyimpan…' : 'Daftarkan'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
