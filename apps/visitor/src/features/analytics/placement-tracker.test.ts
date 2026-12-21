import { describe, expect, it } from 'vitest';
import {
  createPlacementTracker,
  PLACEMENT_VIEWS_KEY,
  type PlacementEvent,
} from './placement-tracker';

function memoryStorage(): Storage {
  const items = new Map<string, string>();
  return {
    get length() {
      return items.size;
    },
    clear: () => items.clear(),
    getItem: (key) => items.get(key) ?? null,
    key: (index) => [...items.keys()][index] ?? null,
    removeItem: (key) => void items.delete(key),
    setItem: (key, value) => void items.set(key, value),
  };
}

function setup(storage: () => Storage = () => session) {
  const sent: PlacementEvent[] = [];
  const tracker = createPlacementTracker(storage);
  tracker.setSink((event) => sent.push(event));
  return { sent, tracker };
}

let session = memoryStorage();

describe('tayang dan klik iklan', () => {
  it('render ulang dan muat ulang halaman dalam satu sesi tab tidak menambah tayang', () => {
    session = memoryStorage();
    const { sent, tracker } = setup();
    tracker.viewed('a');
    tracker.viewed('a');
    tracker.viewed('b');
    const reloaded = setup();
    reloaded.tracker.viewed('a');
    expect([...sent, ...reloaded.sent]).toEqual([
      { kind: 'placement_view', placementId: 'a' },
      { kind: 'placement_view', placementId: 'b' },
    ]);
    expect(JSON.parse(session.getItem(PLACEMENT_VIEWS_KEY) ?? '[]')).toEqual(['a', 'b']);
  });

  it('klik dihitung per ketukan', () => {
    session = memoryStorage();
    const { sent, tracker } = setup();
    tracker.clicked('a');
    tracker.clicked('a');
    expect(sent).toEqual([
      { kind: 'placement_click', placementId: 'a' },
      { kind: 'placement_click', placementId: 'a' },
    ]);
  });

  it('tayang sebelum analitik aktif dikirim sekali begitu aktif; klik tanpa analitik dibuang', () => {
    session = memoryStorage();
    const sent: PlacementEvent[] = [];
    const tracker = createPlacementTracker(() => session);
    tracker.viewed('a');
    tracker.viewed('a');
    tracker.clicked('a');
    expect(sent).toEqual([]);
    tracker.setSink((event) => sent.push(event));
    expect(sent).toEqual([{ kind: 'placement_view', placementId: 'a' }]);
  });

  it('pengunjung menolak: tayang yang menunggu tidak terkirim', () => {
    session = memoryStorage();
    const sent: PlacementEvent[] = [];
    const tracker = createPlacementTracker(() => session);
    tracker.viewed('a');
    tracker.dropPending();
    tracker.setSink((event) => sent.push(event));
    tracker.setSink(null);
    tracker.viewed('b');
    tracker.clicked('b');
    expect(sent).toEqual([]);
  });

  it('Info Point: masa idle baru menghitung tayang lagi', () => {
    session = memoryStorage();
    const { sent, tracker } = setup();
    tracker.viewed('a');
    tracker.resetViews();
    tracker.viewed('a');
    expect(sent).toHaveLength(2);
  });

  it('sessionStorage diblokir: tetap sekali per iklan tanpa galat', () => {
    const { sent, tracker } = setup(() => {
      throw new DOMException('Akses penyimpanan ditolak', 'SecurityError');
    });
    tracker.viewed('a');
    tracker.viewed('a');
    expect(sent).toEqual([{ kind: 'placement_view', placementId: 'a' }]);
  });
});
