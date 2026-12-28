import { useEffect, useRef } from 'react';
import { focusWhenLost } from '../../app/focus';
import { useExploreStore } from './explore-context';
import { type PanelView, panelView } from './panel-view';
import { SEARCH_RESULTS_ID } from './venue-search';

const TARGET: Record<PanelView['kind'], string> = {
  tap: 'button',
  choose: 'section',
  route: 'section',
  detail: 'article h2',
  search: `#${SEARCH_RESULTS_ID}`,
  list: 'article h2, section',
  home: 'nav',
};

export function usePanelFocus() {
  const container = useRef<HTMLDivElement>(null);
  const key = useExploreStore((s) => panelView(s).key);
  const kind = useExploreStore((s) => panelView(s).kind);
  const previous = useRef(key);

  useEffect(() => {
    if (previous.current === key) return undefined;
    previous.current = key;
    return focusWhenLost(
      () =>
        container.current?.querySelector<HTMLElement>(TARGET[kind]) ??
        container.current?.querySelector<HTMLElement>('button'),
    );
  }, [key, kind]);

  return container;
}
