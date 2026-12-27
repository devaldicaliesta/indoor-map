import { DataError } from '@indoor/data';
import { useEffect, useState } from 'react';

export const RECONNECT_MS = 15_000;

const UNREACHABLE: ReadonlySet<string> = new Set(['network', 'busy', 'unknown']);
const PUBLIC_STORAGE = '/storage/v1/object/public/';

export function serverUnreachable(error: unknown): boolean {
  return !(error instanceof DataError) || UNREACHABLE.has(error.kind);
}

export function useReconnect(query: {
  data: unknown;
  error: unknown;
  refetch: () => unknown;
}): boolean {
  const { data, error, refetch } = query;
  const loaded = data !== undefined;
  const [lost, setLost] = useState(false);
  useEffect(() => {
    if (loaded) setLost(false);
    else if (error) setLost(serverUnreachable(error));
  }, [loaded, error]);
  const waiting = lost && !loaded;
  useEffect(() => {
    if (!waiting) return;
    const timer = window.setInterval(() => void refetch(), RECONNECT_MS);
    return () => window.clearInterval(timer);
  }, [waiting, refetch]);
  return waiting;
}

export function storageUrls(entries: readonly { name: string }[]): string[] {
  return [...new Set(entries.map((e) => e.name).filter((url) => url.includes(PUBLIC_STORAGE)))];
}

export function fillCacheOnTakeover(
  worker: Pick<ServiceWorkerContainer, 'controller'> & EventTarget,
  loadedUrls: () => string[],
  request: (url: string) => Promise<unknown>,
): () => void {
  if (worker.controller) return () => undefined;
  const fill = () => {
    for (const url of loadedUrls()) void request(url).catch(() => undefined);
  };
  worker.addEventListener('controllerchange', fill, { once: true });
  return () => worker.removeEventListener('controllerchange', fill);
}

export function useOfflineCache() {
  useEffect(() => {
    if (!('serviceWorker' in navigator)) return;
    return fillCacheOnTakeover(
      navigator.serviceWorker,
      () => storageUrls(performance.getEntriesByType('resource')),
      (url) => fetch(url),
    );
  }, []);
}
