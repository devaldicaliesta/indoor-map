import { useEffect, useRef } from 'react';
import { focusWhenLost } from '../../app/focus';

export function useTextModeFocus(textMode: boolean) {
  const previous = useRef(textMode);
  useEffect(() => {
    if (previous.current === textMode) return undefined;
    previous.current = textMode;
    return focusWhenLost(() =>
      document.querySelector<HTMLElement>(textMode ? 'search input' : 'h1'),
    );
  }, [textMode]);
}
