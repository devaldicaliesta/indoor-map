import { describe, expect, it } from 'vitest';
import { createExploreStore, selectionOf } from './explore-store';

const category = { kind: 'category', id: 'c1' } as const;
const location = { kind: 'location', id: 'l1' } as const;

describe('store panel Visitor', () => {
  it('mulai tanpa pilihan dengan sheet posisi intip', () => {
    const state = createExploreStore().getState();
    expect(state).toMatchObject({ query: '', list: null, detail: null, sheetSnap: 'peek' });
    expect(selectionOf(state)).toBeNull();
  });

  it('mengetik membuka hasil di sheet penuh dan menutup detail', () => {
    const store = createExploreStore();
    store.getState().openDetail(location);
    store.getState().search('rad');
    expect(store.getState()).toMatchObject({ query: 'rad', detail: null, sheetSnap: 'full' });
    store.getState().search('');
    expect(store.getState().sheetSnap).toBe('peek');
  });

  it('chip bersifat sakelar dan mengosongkan pencarian', () => {
    const store = createExploreStore();
    store.getState().search('rad');
    store.getState().toggleList(category);
    expect(store.getState()).toMatchObject({ list: category, query: '', sheetSnap: 'half' });
    expect(store.getState().focus).toEqual({ seq: 1, mode: 'fit' });
    store.getState().toggleList({ ...category });
    expect(store.getState()).toMatchObject({ list: null, sheetSnap: 'peek' });
    store.getState().toggleList({ kind: 'directory' });
    expect(store.getState().sheetSnap).toBe('full');
  });

  it('hasil cari kategori membuka daftarnya walau daftar itu sudah terbuka', () => {
    const store = createExploreStore();
    store.getState().toggleList(category);
    store.getState().search('poli');
    store.getState().openList(category);
    expect(store.getState()).toMatchObject({ list: category, query: '' });
  });

  it('detail dibuka di sheet setengah; kembali ke hasil, daftar, atau awal', () => {
    const store = createExploreStore();
    store.getState().openDetail({ kind: 'unit', id: 'u1' }, 'pan');
    expect(store.getState()).toMatchObject({ sheetSnap: 'half', focus: { seq: 1, mode: 'pan' } });
    store.getState().closeDetail();
    expect(store.getState()).toMatchObject({ detail: null, sheetSnap: 'peek' });

    store.getState().toggleList(category);
    store.getState().openDetail(location);
    store.getState().closeDetail();
    expect(store.getState()).toMatchObject({ list: category, sheetSnap: 'half' });

    store.getState().search('rad');
    store.getState().openDetail(location);
    store.getState().closeDetail();
    expect(store.getState()).toMatchObject({ query: 'rad', sheetSnap: 'full' });
  });

  it('sorotan peta: detail menang, pencarian menyembunyikan daftar, direktori tidak menyorot', () => {
    expect(selectionOf({ detail: location, query: 'x', list: category })).toBe(location);
    expect(selectionOf({ detail: null, query: 'x', list: category })).toBeNull();
    expect(selectionOf({ detail: null, query: '', list: category })).toBe(category);
    expect(selectionOf({ detail: null, query: '', list: { kind: 'directory' } })).toBeNull();
  });
});

describe('titik asal', () => {
  const qr = { kind: 'origin_point', code: '3fa9c1d2e4b5' } as const;

  it('Rute ke sini tanpa titik asal meminta titik asal lebih dulu', () => {
    const store = createExploreStore();
    store.getState().openDetail(location);
    store.getState().requestRoute(location);
    expect(store.getState()).toMatchObject({
      destination: location,
      originMode: 'choose',
      detail: null,
    });
    store.getState().setOrigin({ kind: 'feature', featureId: 'u1' });
    expect(store.getState()).toMatchObject({
      origin: { kind: 'feature', featureId: 'u1' },
      originMode: 'off',
      destination: location,
      originSeq: 1,
    });
  });

  it('dari QR titik asal sudah ada: Rute ke sini langsung ke panel rute', () => {
    const store = createExploreStore({ origin: qr });
    store.getState().requestRoute(location);
    expect(store.getState()).toMatchObject({
      origin: qr,
      originMode: 'off',
      destination: location,
    });
  });

  it('titik asal bisa diganti; ketuk peta; batal tanpa titik asal membatalkan rute', () => {
    const store = createExploreStore({ origin: qr });
    store.getState().requestRoute(location);
    store.getState().chooseOrigin();
    store.getState().tapOrigin();
    expect(store.getState().originMode).toBe('tap');
    store.getState().cancelOrigin();
    expect(store.getState()).toMatchObject({
      origin: qr,
      destination: location,
      originMode: 'off',
    });

    const fresh = createExploreStore();
    fresh.getState().requestRoute(location);
    fresh.getState().cancelOrigin();
    expect(fresh.getState()).toMatchObject({ destination: null, originMode: 'off' });
  });
});

describe('rute', () => {
  it('mode aksesibel dan rute baru kembali ke daftar langkah dan membingkai ulang', () => {
    const store = createExploreStore({ origin: { kind: 'origin_point', code: '3fa9c1d2e4b5' } });
    store.getState().requestRoute(location);
    const seq = store.getState().routeSeq;
    store.getState().showStep(2);
    store.getState().setAccessible(true);
    expect(store.getState()).toMatchObject({
      accessible: true,
      activeStep: null,
      routeSeq: seq + 1,
    });
    store.getState().showStep(1);
    store.getState().closeRoute();
    expect(store.getState()).toMatchObject({ destination: null, activeStep: null });
  });

  it('preferensi konektor menghitung ulang rute dan kembali ke daftar langkah', () => {
    const store = createExploreStore({ origin: { kind: 'origin_point', code: '3fa9c1d2e4b5' } });
    store.getState().requestRoute(location);
    const seq = store.getState().routeSeq;
    store.getState().showStep(1);
    store.getState().setPreferences({ avoidStairs: true });
    expect(store.getState()).toMatchObject({
      preferences: { avoidStairs: true },
      activeStep: null,
      routeSeq: seq + 1,
    });
  });

  it('rute staf aktif bawaan; mematikannya menghitung ulang rute', () => {
    const store = createExploreStore({ origin: { kind: 'origin_point', code: '3fa9c1d2e4b5' } });
    expect(store.getState().staffRoute).toBe(true);
    store.getState().requestRoute(location);
    const seq = store.getState().routeSeq;
    store.getState().setStaffRoute(false);
    expect(store.getState()).toMatchObject({ staffRoute: false, routeSeq: seq + 1 });
  });

  it('tukar asal dan tujuan', () => {
    const store = createExploreStore({ origin: { kind: 'location', locationId: 'l1' } });
    store.getState().requestRoute({ kind: 'unit', id: 'u2' });
    store.getState().swap({ kind: 'feature', featureId: 'u2' }, location);
    expect(store.getState()).toMatchObject({
      origin: { kind: 'feature', featureId: 'u2' },
      destination: location,
    });
  });
});

describe('keadaan awal dari tautan', () => {
  it('lokasi dibuka dan kamera membingkainya', () => {
    const state = createExploreStore({ detail: location }).getState();
    expect(state).toMatchObject({ detail: location, sheetSnap: 'half', focus: { seq: 1 } });
  });

  it('rute lengkap langsung tampil; tanpa asal yang berlaku meminta asal', () => {
    const qr = { kind: 'origin_point', code: '3fa9c1d2e4b5' } as const;
    expect(
      createExploreStore({ origin: qr, destination: location, accessible: true }).getState(),
    ).toMatchObject({ originMode: 'off', destination: location, accessible: true, routeSeq: 1 });
    expect(createExploreStore({ destination: location }).getState()).toMatchObject({
      originMode: 'choose',
      destination: location,
    });
  });
});

describe('penutupan live di store', () => {
  const closure = {
    id: 'c1',
    featureId: null,
    edgeId: 'e1',
    connectorId: null,
    reason: 'Perawatan',
    startsAt: '2026-10-01T00:00:00Z',
    endsAt: null,
  };

  it('isi yang sama tidak mengganti array; isi baru mengembalikan mode langkah ke daftar', () => {
    const store = createExploreStore({ origin: { kind: 'origin_point', code: 'x' } });
    store.getState().requestRoute(location);
    store.getState().setClosures([closure]);
    const first = store.getState().closures;
    store.getState().showStep(4);
    store.getState().setClosures([{ ...closure }]);
    expect(store.getState().closures).toBe(first);
    expect(store.getState().activeStep).toBe(4);
    store.getState().setClosures([]);
    expect(store.getState()).toMatchObject({ closures: [], activeStep: null });
  });

  it('penutupan dan jam buka menghitung ulang rute yang sama, bukan permintaan rute baru', () => {
    const store = createExploreStore({ origin: { kind: 'origin_point', code: 'x' } });
    store.getState().requestRoute(location);
    const seq = store.getState().routeSeq;
    store.getState().setClosures([closure]);
    store.getState().setHoursAt(Date.parse('2026-12-17T08:00:00Z'));
    store.getState().setClosures([]);
    expect(store.getState().routeSeq).toBe(seq);
  });
});

describe('pilihan dari event', () => {
  it('event yang dibuka menyorot lokasi pertamanya dengan objek yang sama setiap kali', () => {
    const store = createExploreStore({ eventId: 'ev-1' });
    store.getState().setEvents([
      {
        id: 'ev-1',
        venueId: 'v',
        kind: 'event',
        status: 'active',
        title: { id: 'Seminar', en: '' },
        summary: { id: '', en: '' },
        description: { id: '', en: '' },
        imagePath: null,
        linkUrl: null,
        startsAt: '2026-11-01T00:00:00Z',
        endsAt: '2026-11-01T01:00:00Z',
        repeat: 'none',
        repeatUntil: null,
        lastEndsAt: '2026-11-01T01:00:00Z',
        point: null,
        locationIds: ['loc-1'],
      },
    ]);
    const first = selectionOf(store.getState());
    expect(first).toEqual({ kind: 'location', id: 'loc-1' });
    expect(selectionOf(store.getState())).toBe(first);
    expect(store.getState().list).toEqual({ kind: 'events' });
    store.getState().openDetail({ kind: 'location', id: 'loc-2' });
    expect(store.getState().eventId).toBeNull();
  });
});

describe('fasilitas terdekat dan beberapa tujuan', () => {
  const origin = { kind: 'origin_point', code: 'LOBI' } as const;
  const unit = (id: string) => ({ kind: 'unit', id }) as const;

  const toilet = { kind: 'facility_type', id: 'toilet' } as const;

  it('tanpa titik asal, "terdekat" meminta titik asal lebih dulu; batal ikut menghapusnya', () => {
    const store = createExploreStore();
    store.getState().requestNearest(toilet);
    expect(store.getState()).toMatchObject({ nearestFor: toilet, originMode: 'choose' });
    store.getState().cancelOrigin();
    expect(store.getState().nearestFor).toBeNull();
  });

  it('hasil terdekat membuka rute; tanpa hasil daftar jenis fasilitas tetap terbuka dengan pesan', () => {
    const store = createExploreStore({ origin });
    store.getState().requestNearest(toilet);
    store.getState().resolveNearest(unit('t1'));
    expect(store.getState()).toMatchObject({ destination: unit('t1'), nearestFor: null });
    store.getState().requestNearest(toilet);
    store.getState().resolveNearest(null);
    expect(store.getState()).toMatchObject({
      nearestFor: null,
      nearestMissing: toilet,
      list: toilet,
    });
  });

  it('pintu keluar terdekat tanpa hasil kembali ke lapisan keselamatan dengan pesan', () => {
    const store = createExploreStore({ origin });
    const safety = { kind: 'safety' } as const;
    store.getState().openList(safety);
    expect(selectionOf(store.getState())).toEqual(safety);
    store.getState().requestNearest(safety);
    store.getState().resolveNearest(null);
    expect(store.getState()).toMatchObject({ nearestMissing: safety, list: safety });
    store.getState().requestNearest(safety);
    store.getState().resolveNearest({ kind: 'facility', id: 'exit-1' });
    expect(store.getState()).toMatchObject({
      destination: { kind: 'facility', id: 'exit-1' },
      list: null,
    });
  });

  it('menambah dan menghapus tujuan berurutan; rute baru mengosongkan tujuan tambahan', () => {
    const store = createExploreStore({ origin });
    store.getState().addStop(unit('a'));
    expect(store.getState().stops).toEqual([]);
    store.getState().requestRoute(location);
    const seq = store.getState().routeSeq;
    for (const id of ['a', 'b', 'c', 'd', 'e']) store.getState().addStop(unit(id));
    expect(store.getState().stops).toEqual(['a', 'b', 'c', 'd'].map(unit));
    expect(store.getState().routeSeq).toBe(seq + 4);
    store.getState().removeDestination(0);
    expect(store.getState().destination).toEqual(unit('a'));
    expect(store.getState().stops).toEqual(['b', 'c', 'd'].map(unit));
    store.getState().removeDestination(2);
    expect(store.getState().stops).toEqual(['b', 'd'].map(unit));
    store.getState().requestRoute(location);
    expect(store.getState().stops).toEqual([]);
    store.getState().removeDestination(0);
    expect(store.getState().destination).toEqual(location);
  });
});
