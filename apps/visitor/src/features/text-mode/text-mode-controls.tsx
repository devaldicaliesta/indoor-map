import { Button } from '@indoor/ui';
import { MapIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useInfoPointMode } from '../../infopoint/info-point-mode';
import { setTextMode, useTextMode } from './text-mode';

/**
 * Elemen pertama yang dicapai Tab dan pembaca layar: membuka mode teks tanpa melewati kontrol
 * peta. Tersembunyi sampai difokus agar tidak menambah isi header HP.
 */
export function TextModeSkipLink() {
  const { t } = useTranslation();
  const textMode = useTextMode();
  const infoPoint = useInfoPointMode();
  if (textMode || infoPoint) return null;
  return (
    <button
      type="button"
      onClick={() => setTextMode(true)}
      className="sr-only cursor-pointer rounded-sm border border-ink bg-surface px-4 py-3 font-bold text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
    >
      {t('textMode.skip')}
    </button>
  );
}

/** Tombol kembali ke peta di header mode teks. */
export function ShowMapButton() {
  const { t } = useTranslation();
  return (
    <Button onClick={() => setTextMode(false)}>
      <MapIcon aria-hidden="true" strokeWidth={1.75} />
      {t('textMode.showMap')}
    </Button>
  );
}

/** Sakelar di dialog Informasi peta, di samping pilihan analitik. */
export function TextModeToggle() {
  const { t } = useTranslation();
  const textMode = useTextMode();
  const infoPoint = useInfoPointMode();
  if (infoPoint) return null;
  return (
    <label className="flex items-center gap-2 text-sm">
      <input
        type="checkbox"
        checked={textMode}
        onChange={(e) => setTextMode(e.target.checked)}
        className="size-4 accent-ink"
      />
      {t('textMode.toggle')}
    </label>
  );
}
