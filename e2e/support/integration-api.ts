import { env } from '../env';

const API = `${env.supabaseUrl}/functions/v1/api/v1`;

/** Memanggil API integrasi dengan kunci API. */
export function api(path: string, key: string, init: { method?: string; body?: unknown } = {}) {
  return fetch(`${API}${path}`, {
    method: init.method ?? 'GET',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    ...(init.body === undefined ? {} : { body: JSON.stringify(init.body) }),
  });
}
