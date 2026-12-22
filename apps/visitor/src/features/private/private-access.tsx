import { DataError, PRIVATE_NO_ACCESS, PRIVATE_VENUE } from '@indoor/data';
import { Button, Input, Label } from '@indoor/ui';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { type FormEvent, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { PanelMessage } from '../../app/panel-message';
import { data } from '../../data/client';
import { useInfoPointMode } from '../../infopoint/info-point-mode';
import { type PendingStep, pendingStep, usePendingStep } from './sign-in-step';
import { SsoSignIn, useSsoOffered } from './sso-sign-in';

export type PrivateReason = 'signIn' | 'noAccess';

export function privateReason(error: unknown): PrivateReason | null {
  if (!(error instanceof DataError)) return null;
  if (error.code === PRIVATE_VENUE) return 'signIn';
  if (error.code === PRIVATE_NO_ACCESS) return 'noAccess';
  return null;
}

type Step = { kind: 'password' } | { kind: 'sso' } | PendingStep;

function useFailureText() {
  const { t } = useTranslation();
  return (error: unknown) => {
    if (error instanceof DataError) {
      if (error.code === 'invalid_credentials') return t('private.invalidCredentials');
      if (error.code === 'rate_limited') return t('private.rateLimited');
      if (error.code === 'account_inactive') return t('private.accountInactive');
      if (error.code === 'mfa_verification_failed' || error.code === 'mfa_challenge_expired') {
        return t('private.invalidCode');
      }
    }
    return t('private.failed');
  };
}

/**
 * Formulir masuk akun klien; judul dan keterangan bisa diganti (peta privat, masuk staf).
 * `sso` tidak dipakai di Info Point: sesi IdP akan tertinggal di layar umum.
 */
export function PrivateSignIn({
  onSignedIn,
  title,
  description,
  sso = false,
  onSsoRedirect,
  resume,
}: {
  onSignedIn: () => void;
  title?: string;
  description?: string;
  sso?: boolean;
  onSsoRedirect?: () => void;
  resume?: PendingStep | undefined;
}) {
  const { t } = useTranslation();
  const failureText = useFailureText();
  const queryClient = useQueryClient();
  const ssoOffered = useSsoOffered(sso);
  const [step, setStep] = useState<Step>(resume ?? { kind: 'password' });
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);

  async function run(action: () => Promise<void>) {
    setBusy(true);
    setFailure(null);
    try {
      await action();
    } catch (error) {
      setFailure(failureText(error));
    } finally {
      setBusy(false);
    }
  }

  const submitPassword = (event: FormEvent) => {
    event.preventDefault();
    void run(async () => {
      await data.auth.signIn(email.trim(), password);
      setPassword('');
      const next = await pendingStep();
      if (next) setStep(next);
      else onSignedIn();
    });
  };

  const submitCode = (event: FormEvent) => {
    event.preventDefault();
    if (step.kind !== 'code') return;
    void run(async () => {
      await data.mfa.verifyTotp(step.factorId, code);
      onSignedIn();
    });
  };

  const cancel = () =>
    void run(async () => {
      await data.auth.signOut();
      setCode('');
      setStep({ kind: 'password' });
      void queryClient.invalidateQueries();
    });

  if (step.kind === 'mfaSetup') {
    return (
      <div className="grid justify-items-start gap-3">
        <PanelMessage
          title={t('private.mfaSetupTitle')}
          description={t('private.mfaSetupDescription')}
        />
        <Button variant="secondary" onClick={cancel} disabled={busy}>
          {t('private.signOut')}
        </Button>
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      <PanelMessage
        title={title ?? t('private.title')}
        description={description ?? t('private.description')}
      />
      {step.kind === 'password' ? (
        <form
          className="grid gap-3"
          onSubmit={submitPassword}
          aria-label={title ?? t('private.title')}
        >
          <div className="grid gap-1">
            <Label htmlFor="private-email">{t('private.email')}</Label>
            <Input
              id="private-email"
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="grid gap-1">
            <Label htmlFor="private-password">{t('private.password')}</Label>
            <Input
              id="private-password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {failure ? (
            <p role="alert" className="text-danger text-sm">
              {failure}
            </p>
          ) : null}
          <Button type="submit" variant="primary" disabled={busy}>
            {busy ? t('private.signingIn') : t('private.signIn')}
          </Button>
          {ssoOffered ? (
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setFailure(null);
                setStep({ kind: 'sso' });
              }}
              disabled={busy}
            >
              {t('private.sso')}
            </Button>
          ) : null}
        </form>
      ) : step.kind === 'sso' ? (
        <SsoSignIn
          label={t('private.sso')}
          onRedirect={onSsoRedirect}
          onPassword={() => setStep({ kind: 'password' })}
        />
      ) : (
        <form className="grid gap-3" onSubmit={submitCode} aria-label={t('private.codeTitle')}>
          <p className="text-ink-muted text-sm">{t('private.codeDescription')}</p>
          <div className="grid gap-1">
            <Label htmlFor="private-code">{t('private.code')}</Label>
            <Input
              id="private-code"
              inputMode="numeric"
              autoComplete="one-time-code"
              required
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
          </div>
          {failure ? (
            <p role="alert" className="text-danger text-sm">
              {failure}
            </p>
          ) : null}
          <div className="flex gap-2">
            <Button type="submit" variant="primary" disabled={busy}>
              {t('private.verify')}
            </Button>
            <Button type="button" variant="secondary" onClick={cancel} disabled={busy}>
              {t('private.cancel')}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}

export function PrivateNoAccess({ onSignedOut }: { onSignedOut: () => void }) {
  const { t } = useTranslation();
  const [busy, setBusy] = useState(false);
  const signOut = async () => {
    setBusy(true);
    try {
      await data.auth.signOut();
    } finally {
      setBusy(false);
      onSignedOut();
    }
  };
  return (
    <div className="grid justify-items-start gap-3">
      <PanelMessage
        title={t('private.noAccessTitle')}
        description={t('private.noAccessDescription')}
      />
      <Button variant="secondary" onClick={() => void signOut()} disabled={busy}>
        {t('private.signOutOther')}
      </Button>
    </div>
  );
}

export function PrivateGate({
  reason,
  onChange,
  sso = false,
}: {
  reason: PrivateReason;
  onChange: () => void;
  sso?: boolean;
}) {
  const pending = usePendingStep();
  if (reason === 'signIn') return <PrivateSignIn onSignedIn={onChange} sso={sso} />;
  if (pending.isPending) return null;
  return pending.data ? (
    <PrivateSignIn onSignedIn={onChange} sso={sso} resume={pending.data} />
  ) : (
    <PrivateNoAccess onSignedOut={onChange} />
  );
}

export function SignedInAccount() {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const profile = useQuery({
    queryKey: ['visitor-account'],
    queryFn: () => data.auth.getCurrentProfile(),
    staleTime: Number.POSITIVE_INFINITY,
  });
  const signOut = useMutation({
    mutationFn: () => data.auth.signOut(),
    onSettled: () => void queryClient.invalidateQueries(),
  });
  // Kode 2FA yang tertunda diminta `StaffSignIn`; di Info Point formulir itu tidak ada.
  const infoPoint = useInfoPointMode();
  const pending = usePendingStep(!infoPoint);
  if (!profile.data || (!infoPoint && (pending.isPending || pending.data))) return null;
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-line border-t pt-3 text-sm">
      <span className="text-ink-muted">
        {t('private.signedInAs', { email: profile.data.email })}
      </span>
      <Button size="sm" onClick={() => signOut.mutate()} disabled={signOut.isPending}>
        {t('private.signOut')}
      </Button>
    </div>
  );
}
