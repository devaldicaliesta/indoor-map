import { type ExploreState, listKey } from './explore-store';

export type PanelView = {
  kind: 'tap' | 'choose' | 'route' | 'detail' | 'search' | 'list' | 'home';
  key: string;
};

type PanelState = Pick<
  ExploreState,
  'originMode' | 'origin' | 'destination' | 'activeStep' | 'detail' | 'query' | 'list' | 'eventId'
>;

export function panelView(state: PanelState): PanelView {
  const { originMode, origin, destination, activeStep, detail, query, list, eventId } = state;
  if (originMode === 'tap') return { kind: 'tap', key: 'tap' };
  if (originMode === 'off' && origin && destination) {
    return { kind: 'route', key: activeStep === null ? 'route' : 'route:step' };
  }
  if (detail) return { kind: 'detail', key: `detail:${detail.kind}:${detail.id}` };
  if (query) return { kind: 'search', key: 'search' };
  if (originMode === 'choose') return { kind: 'choose', key: 'choose' };
  if (list) return { kind: 'list', key: `list:${listKey(list)}:${eventId ?? ''}` };
  return { kind: 'home', key: 'home' };
}
