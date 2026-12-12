import { ssoRedirectError } from '@indoor/domain';
import { Button, Input, Label } from '@indoor/ui';
import { useQuery } from '@tanstack/react-query';
import { type FormEvent, useState } from 'react';
import { data, initialAuthRedirectSearch } from '../../app/data-client';
import { FormNotice } from './auth-layout';

// Dibaca sekali saat app dimuat dan bertahan sampai pengguna bertindak, seperti pesan halaman
// masuk lain: halaman masuk bisa terpasang dua kali oleh pengalihan beruntun.
let redirectError = ssoRedirectError(initialAuthRedirectSearch);
export const peekSsoRedirectError = () => redirectError;
export function clearSsoRedirectError() {
  redirectError = null;
}

/** Tombol SSO hanya muncul bila server punya penyedia SSO aktif. */
export function useSsoLoginAvailable() {
  return useQuery({
    queryKey: ['sso', 'available'],
    queryFn: () => data.sso.loginAvailable(),
    staleTime: 5 * 60_000,
  }).data;
}

/**
 * Email kantor menentukan IdP. Sesudah IdP, GoTrue kembali ke /login membawa sesi (halaman masuk
 * lalu membuka Admin) atau galat (`ssoRedirectError`).
 */
export function SsoLoginForm({
  initialError,
  onPassword,
}: {
  initialError: string | null;
  onPassword: () => void;
}) {
  const [error, setError] = useState(initialError);
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get('email'));
    clearSsoRedirectError();
    setPending(true);
    setError(null);
    try {
      window.location.assign(await data.sso.signInUrl(email, `${window.location.origin}/login`));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Masuk lewat SSO gagal. Coba lagi.');
      setPending(false);
    }
  }

  return (
    <form className="grid gap-4" onSubmit={(event) => void submit(event)}>
      <div className="grid gap-1">
        <Label htmlFor="sso-email">Email kantor</Label>
        <Input
          id="sso-email"
          name="email"
          type="email"
          autoComplete="username"
          required
          autoFocus
        />
      </div>
      {error ? <FormNotice tone="error">{error}</FormNotice> : null}
      <Button type="submit" variant="primary" disabled={pending}>
        {pending ? 'Mengarahkan…' : 'Lanjut ke SSO'}
      </Button>
      <Button
        type="button"
        variant="ghost"
        onClick={() => {
          clearSsoRedirectError();
          onPassword();
        }}
      >
        Masuk dengan password
      </Button>
    </form>
  );
}
