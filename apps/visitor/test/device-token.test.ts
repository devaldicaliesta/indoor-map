import type { VenueId } from '@indoor/domain';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  readDeviceToken,
  restoreDeviceToken,
  saveDeviceToken,
} from '../src/infopoint/device-token';
import type { DurableStore } from '../src/infopoint/durable-store';

const VENUE = '10000000-0000-4000-8000-000000000001' as VenueId;

function memoryStore() {
  const values = new Map<string, string>();
  const store: DurableStore = {
    get: async (key) => values.get(key) ?? null,
    set: async (key, value) => {
      if (value === null) values.delete(key);
      else values.set(key, value);
    },
  };
  return { store, values };
}

function stubLocalStorage() {
  const values = new Map<string, string>();
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => values.set(key, value),
    removeItem: (key: string) => values.delete(key),
  });
  return values;
}

let local: Map<string, string>;
beforeEach(() => {
  local = stubLocalStorage();
});
afterEach(() => vi.unstubAllGlobals());

describe('token perangkat Info Point', () => {
  it('tetap ada saat localStorage belum sempat ditulis ke disk sebelum listrik padam', async () => {
    const { store } = memoryStore();
    saveDeviceToken(VENUE, 'LOBI', 'rahasia', store);
    local.clear();
    expect(readDeviceToken(VENUE, 'LOBI')).toBeNull();
    expect(await restoreDeviceToken(VENUE, 'LOBI', store)).toBe('rahasia');
    expect(await restoreDeviceToken(VENUE, 'LAIN', store)).toBeNull();
  });

  it('pairing lama yang hanya ada di localStorage tetap berlaku', async () => {
    const { store } = memoryStore();
    saveDeviceToken(VENUE, 'LOBI', 'lama', { ...store, set: async () => undefined });
    expect(await restoreDeviceToken(VENUE, 'LOBI', store)).toBe('lama');
  });

  it('token yang dicabut dihapus dari kedua penyimpanan', async () => {
    const { store, values } = memoryStore();
    saveDeviceToken(VENUE, 'LOBI', 'rahasia', store);
    saveDeviceToken(VENUE, 'LOBI', null, store);
    expect(values.size).toBe(0);
    expect(await restoreDeviceToken(VENUE, 'LOBI', store)).toBeNull();
  });

  it('penyimpanan yang diblokir tidak menggagalkan Info Point', async () => {
    const blocked: DurableStore = {
      get: () => Promise.reject(new Error('diblokir')),
      set: () => Promise.reject(new Error('diblokir')),
    };
    saveDeviceToken(VENUE, 'LOBI', 'rahasia', blocked);
    local.clear();
    expect(await restoreDeviceToken(VENUE, 'LOBI', blocked)).toBeNull();
  });
});
