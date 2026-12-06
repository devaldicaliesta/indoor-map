import { Button, cn } from '@indoor/ui';
import { AccessibilityIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useInfoPointMode } from './info-point-mode';

/** Tombol mode aksesibilitas; selalu di dasar panel agar terjangkau dari kursi roda. */
export function AccessibilityToggle() {
  const { t } = useTranslation();
  const mode = useInfoPointMode();
  if (!mode) return null;
  return (
    <Button
      data-tour="visitor-accessibility"
      aria-pressed={mode.accessible}
      className={cn(mode.accessible && 'bg-ink text-surface hover:bg-ink')}
      onClick={() => mode.setAccessible(!mode.accessible)}
    >
      <AccessibilityIcon strokeWidth={1.75} />
      {t('infoPoint.accessibility')}
    </Button>
  );
}
