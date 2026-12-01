import { DataError } from '@indoor/data';
import { normalizePairingCode, type VenueId } from '@indoor/domain';
import { BrandSymbol, Input, Label } from '@indoor/ui';
import { type FormEvent, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import { PanelMessage } from '../app/panel-message';
import { data } from '../data/client';
import { saveDeviceToken } from './device-token';
import { OnScreenKeyboard } from './on-screen-keyboard';

/**
 * Layar pairing Info Point: teknisi memasukkan kode sekali pakai dari Admin. Kode untuk Info
 * Point lain membuka Info Point itu.
 */
export function PairingScreen({
  venueId,
  code,
  onPaired,
}: {
  venueId: VenueId;
  code: string;
  onPaired: (token: string) => void;
}) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [value, setValue] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(event?: FormEvent) {
    event?.preventDefault();
    if (busy) return;
    const pairing = normalizePairingCode(value);
    if (!pairing) {
      setError(t('pairing.invalid'));
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const result = await data.infoPoints.pair(pairing);
      if (result.venueId === venueId && result.infoPointCode === code) {
        onPaired(result.token);
        return;
      }
      saveDeviceToken(result.venueId, result.infoPointCode, result.token);
      void navigate(`/ip/${encodeURIComponent(result.infoPointCode)}?venue=${result.venueId}`);
    } catch (failure) {
      setError(
        failure instanceof DataError && failure.kind === 'conflict'
          ? t('pairing.rejected')
          : t('pairing.failed'),
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    // Layar penuh tanpa panel Visitor: kiosk belum terdaftar, jadi pencarian dan peta tidak dibuka.
    <main className="mx-auto grid min-h-dvh w-full max-w-3xl content-center gap-8 p-8">
      <BrandSymbol label="" className="h-12 justify-self-start" />
      <form
        className="grid max-w-xl gap-4"
        onSubmit={(e) => void submit(e)}
        aria-label={t('pairing.title')}
      >
        <PanelMessage title={t('pairing.title')} description={t('pairing.description')} />
        <div className="grid gap-1">
          <Label htmlFor="pairing-code">{t('pairing.code')}</Label>
          <Input
            id="pairing-code"
            inputMode="none"
            autoComplete="off"
            autoCapitalize="characters"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            aria-invalid={error ? true : undefined}
            className="font-mono text-2xl tracking-widest"
          />
        </div>
        {error ? (
          <p role="alert" className="text-danger">
            {error}
          </p>
        ) : null}
        <OnScreenKeyboard
          onInput={(letter) => setValue((v) => v + letter)}
          onBackspace={() => setValue((v) => v.slice(0, -1))}
          onEnter={() => void submit()}
          enterLabel={busy ? t('pairing.submitting') : t('pairing.submit')}
        />
      </form>
    </main>
  );
}
