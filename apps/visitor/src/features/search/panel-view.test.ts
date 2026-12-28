import { describe, expect, it } from 'vitest';
import { createExploreStore } from './explore-store';
import { panelView } from './panel-view';

const ORIGIN = { kind: 'origin_point', code: 'a' } as const;
const LOCATION = { kind: 'location', id: 'l1' } as const;

describe('panelView', () => {
  it('membedakan setiap panel yang menggantikan panel sebelumnya', () => {
    const store = createExploreStore({ origin: ORIGIN });
    const key = () => panelView(store.getState()).key;
    expect(key()).toBe('home');
    store.getState().search('gudang');
    expect(key()).toBe('search');
    store.getState().openDetail(LOCATION);
    expect(key()).toBe('detail:location:l1');
    store.getState().requestRoute(LOCATION);
    expect(key()).toBe('route');
    store.getState().showStep(0);
    expect(key()).toBe('route:step');
    store.getState().chooseOrigin();
    expect(key()).toBe('choose');
    store.getState().tapOrigin();
    expect(key()).toBe('tap');
  });

  it('tidak berganti saat kueri diketik', () => {
    const store = createExploreStore({ origin: ORIGIN });
    store.getState().search('gud');
    const before = panelView(store.getState());
    store.getState().search('gudang');
    expect(panelView(store.getState())).toEqual(before);
  });
});
