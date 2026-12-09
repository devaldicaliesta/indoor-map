import { TourButton } from '@indoor/ui';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { PanelMessage } from '../app/panel-message';
import { useVisitorTour } from '../app/tour';
import { VisitorShell } from '../app/visitor-shell';
import { homeTour } from '../features/home/tour';

export function HomePage() {
  const { t } = useTranslation();
  const tour = useMemo(() => homeTour(t), [t]);
  const { start } = useVisitorTour(tour, { autoStart: true });
  return (
    <VisitorShell>
      <div className="grid justify-items-start gap-3">
        <div data-tour="visitor-home-message">
          <PanelMessage title={t('home.title')} description={t('home.description')} />
        </div>
        <TourButton label={t('tour.button')} onClick={() => void start()} />
      </div>
    </VisitorShell>
  );
}
