import { DataError } from '@indoor/data';
import { Button, Input, Label } from '@indoor/ui';
import { useQuery } from '@tanstack/react-query';
import { type FormEvent, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { embedded } from '../../app/embedded';
import { data } from '../../data/client';

/** SSO ditawarkan bila server punya penyedianya; IdP menolak dibuka di dalam iframe. */
export function useSsoOffered(enabled: boolean) {
  return (
    useQuery({
      queryKey: ['sso-available'],
      queryFn: () => data.sso.loginAvailable(),
      staleTime: 5 * 60_000,
      enabled: enabled && !embedded(),
    }).data === true
  );
}

/**
 * Email kantor menentukan IdP; sesudahnya GoTrue kembali ke halaman ini membawa sesi. Akun yang
 * belum didaftarkan dikembalikan GoTrue ke Admin (Site URL) dengan pesan di halaman masuknya.
 */
export function SsoSignIn({
  label,
  onRedirect,
  onPassword,
}: {
  label: string;
  onRedirect?: (() => void) | undefined;
  onPassword: () => void;
}) {
  const { t } = useTranslation();
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get('email'));
    setBusy(true);
    setFailure(null);
    try {
      const here = window.location.href.split('#')[0] ?? window.location.origin;
      const url = await data.sso.signInUrl(email, here);
      onRedirect?.();
      window.location.assign(url);
    } catch (error) {
      const kind = error instanceof DataError ? error.kind : null;
      setFailure(
        kind === 'not_found'
          ? t('private.ssoUnknownDomain')
          : kind === 'invalid'
            ? t('private.ssoInvalidEmail')
            : t('private.failed'),
      );
    } finally {
      // Juga setelah berhasil: tombol kembali dari IdP bisa memulihkan halaman ini apa adanya.
      setBusy(false);
    }
  }

  return (
    <form className="grid gap-3" onSubmit={(event) => void submit(event)} aria-label={label}>
      <div className="grid gap-1">
        <Label htmlFor="private-sso-email">{t('private.ssoEmail')}</Label>
        <Input
          id="private-sso-email"
          name="email"
          type="email"
          autoComplete="username"
          required
          autoFocus
        />
      </div>
      {failure ? (
        <p role="alert" className="text-danger text-sm">
          {failure}
        </p>
      ) : null}
      <Button type="submit" variant="primary" disabled={busy}>
        {busy ? t('private.ssoRedirecting') : t('private.ssoContinue')}
      </Button>
      <Button type="button" variant="ghost" onClick={onPassword} disabled={busy}>
        {t('private.usePassword')}
      </Button>
    </form>
  );
}
