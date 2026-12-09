import type { TourDefinition } from '@indoor/ui';
import type { TFunction } from 'i18next';

/** Tur beranda: tampil sendiri pada kunjungan pertama di perangkat ini. */
export function homeTour(t: TFunction): TourDefinition {
  return {
    id: 'home',
    version: 1,
    steps: [
      {
        title: t('tour.home.introTitle', { name: t('app.name') }),
        description: t('tour.home.introBody'),
      },
      {
        target: 'visitor-home-message',
        title: t('tour.home.openTitle'),
        description: t('tour.home.openBody'),
        side: 'top',
      },
      {
        target: 'visitor-language',
        title: t('tour.venue.languageTitle'),
        description: t('tour.venue.languageBody'),
        side: 'bottom',
      },
      {
        target: 'tour-button',
        title: t('tour.home.replayTitle'),
        description: t('tour.home.replayBody'),
        side: 'top',
      },
    ],
  };
}
