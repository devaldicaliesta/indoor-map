import { useEffect } from 'react';

export const AFTER_FOCUS_MS = 1_000;
export const AFTER_TYPING_MS = 1_000;

export function useAnnouncement(text: string, announce: (text: string) => void, afterMs: number) {
  useEffect(() => {
    if (!text) return undefined;
    const timer = setTimeout(() => announce(text), afterMs);
    return () => {
      clearTimeout(timer);
      announce('');
    };
  }, [text, announce, afterMs]);
}
