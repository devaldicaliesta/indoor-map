import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AFTER_FOCUS_MS, useAnnouncement } from '../../app/use-announcement';
import { useExploreStore } from '../search/explore-context';

export function useRouteEndedAnnouncement(announce: (text: string) => void) {
  const { t } = useTranslation();
  const open = useExploreStore((s) => s.destination !== null && s.origin !== null);
  const cleared = useExploreStore((s) => s.destination === null);
  const opened = useRef(false);
  const [ended, setEnded] = useState(false);

  useEffect(() => {
    if (open) opened.current = true;
    setEnded(cleared && opened.current);
    if (cleared) opened.current = false;
  }, [open, cleared]);

  useAnnouncement(ended ? t('route.ended') : '', announce, AFTER_FOCUS_MS);
}
