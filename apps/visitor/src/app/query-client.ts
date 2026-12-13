import { DataError } from '@indoor/data';
import { QueryClient } from '@tanstack/react-query';

// Venue yang belum terbit atau data yang rusak tidak akan berubah bila diulang.
const NON_RETRYABLE = new Set(['not_found', 'invalid', 'forbidden']);
// Server penuh menolak dengan rapi dan biasanya pulih dalam hitungan detik, jadi dicoba lebih lama.
const BUSY_ATTEMPTS = 5;

export function shouldRetry(failureCount: number, error: unknown): boolean {
  if (!(error instanceof DataError)) return failureCount < 2;
  if (NON_RETRYABLE.has(error.kind)) return false;
  return failureCount < (error.kind === 'busy' ? BUSY_ATTEMPTS : 2);
}

/**
 * Jeda bertahap 1, 2, 4, 8 s (paling lama 30 s), diacak ±50% agar ribuan pengunjung yang ditolak
 * bersamaan tidak kembali pada detik yang sama.
 */
export function retryDelay(attempt: number, random: () => number = Math.random): number {
  return Math.min(30_000, 1000 * 2 ** attempt) * (0.5 + random());
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: shouldRetry,
      retryDelay: (attempt) => retryDelay(attempt),
    },
  },
});
