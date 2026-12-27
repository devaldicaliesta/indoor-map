import { DataError } from '@indoor/data';
import { describe, expect, it, vi } from 'vitest';
import {
  fillCacheOnTakeover,
  serverUnreachable,
  storageUrls,
} from '../src/infopoint/offline-ready';

const LATEST = 'https://api.test/storage/v1/object/public/snapshots/v/latest.json';
const GRAPH = 'https://api.test/storage/v1/object/public/snapshots/v/v1.graph.json';

function worker(controller: ServiceWorker | null) {
  return Object.assign(new EventTarget(), { controller });
}

describe('serverUnreachable', () => {
  it('server mati, sibuk, atau galat tak dikenal dicoba lagi', () => {
    expect(serverUnreachable(new DataError('network'))).toBe(true);
    expect(serverUnreachable(new DataError('busy'))).toBe(true);
    expect(serverUnreachable(new DataError('unknown'))).toBe(true);
    expect(serverUnreachable(new TypeError('Failed to fetch'))).toBe(true);
  });

  it('jawaban pasti dari server tidak dianggap putus', () => {
    expect(serverUnreachable(new DataError('not_found'))).toBe(false);
    expect(serverUnreachable(new DataError('forbidden', { code: 'service_inactive' }))).toBe(false);
    expect(serverUnreachable(new DataError('invalid'))).toBe(false);
  });
});

describe('storageUrls', () => {
  it('hanya berkas Storage publik, tanpa duplikat', () => {
    expect(
      storageUrls([
        { name: 'https://peta.test/assets/index.js' },
        { name: LATEST },
        { name: LATEST },
        { name: 'https://api.test/rest/v1/rpc/info_point_heartbeat' },
      ]),
    ).toEqual([LATEST]);
  });
});

describe('fillCacheOnTakeover', () => {
  it('meminta ulang berkas yang termuat sebelum service worker aktif, sekali', async () => {
    const container = worker(null);
    const request = vi.fn().mockResolvedValueOnce({}).mockRejectedValue(new Error('putus'));
    fillCacheOnTakeover(container, () => [LATEST, GRAPH], request);
    expect(request).not.toHaveBeenCalled();
    container.dispatchEvent(new Event('controllerchange'));
    container.dispatchEvent(new Event('controllerchange'));
    expect(request.mock.calls).toEqual([[LATEST], [GRAPH]]);
  });

  it('halaman yang sudah lewat service worker tidak meminta ulang', () => {
    const container = worker({} as ServiceWorker);
    const request = vi.fn();
    fillCacheOnTakeover(container, () => [LATEST], request);
    container.dispatchEvent(new Event('controllerchange'));
    expect(request).not.toHaveBeenCalled();
  });

  it('berhenti menunggu saat halaman ditutup', () => {
    const container = worker(null);
    const request = vi.fn();
    fillCacheOnTakeover(container, () => [LATEST], request)();
    container.dispatchEvent(new Event('controllerchange'));
    expect(request).not.toHaveBeenCalled();
  });
});
