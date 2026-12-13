import { DataError, isTransientError, retryDelayMs } from '@indoor/data';
import { QueryClient } from '@tanstack/react-query';

// Venue yang belum terbit atau data yang rusak tidak akan berubah bila diulang.
const NON_RETRYABLE = new Set(['not_found', 'invalid', 'forbidden']);
// Server sibuk atau jaringan putus: dicoba lebih sering dengan jeda bertahap (±1, 2, 4, 8, 16 dtk)
// agar serbuan pengunjung tidak menghantam server lagi pada saat yang sama.
const TRANSIENT_ATTEMPTS = 5;
const OTHER_ATTEMPTS = 2;

export function shouldRetry(failureCount: number, error: unknown): boolean {
  if (error instanceof DataError && NON_RETRYABLE.has(error.kind)) return false;
  return failureCount < (isTransientError(error) ? TRANSIENT_ATTEMPTS : OTHER_ATTEMPTS);
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: shouldRetry,
      retryDelay: (attempt) => retryDelayMs(attempt),
    },
  },
});
