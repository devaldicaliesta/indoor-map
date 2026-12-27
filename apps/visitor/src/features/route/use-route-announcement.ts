import { useEffect } from 'react';

const AFTER_FOCUS_MS = 700;

export function useRouteAnnouncement(text: string, announce: (text: string) => void) {
  useEffect(() => {
    const timer = setTimeout(() => announce(text), AFTER_FOCUS_MS);
    return () => {
      clearTimeout(timer);
      announce('');
    };
  }, [text, announce]);
}
