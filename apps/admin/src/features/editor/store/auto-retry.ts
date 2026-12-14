import { DataError } from '@indoor/data';

/** Server sibuk atau jaringan putus biasanya pulih sendiri; galat lain butuh tindakan pengguna. */
function isTransient(error: unknown): boolean {
  return error instanceof DataError && (error.kind === 'busy' || error.kind === 'network');
}

/**
 * Jeda 1, 2, 4, 8 s (paling lama 30 s), diacak ±50% agar Admin yang ditolak bersamaan tidak
 * kembali pada detik yang sama.
 */
export function retryDelay(attempt: number, random: () => number = Math.random): number {
  return Math.min(30_000, 1000 * 2 ** attempt) * (0.5 + random());
}

/**
 * Mengirim ulang simpanan draft yang gagal karena server sibuk atau jaringan putus, dengan jeda
 * bertahap. Perubahan tetap di antrean selama menunggu; setelah `maxAttempts` kali gagal,
 * pengguna memakai tombol "Gagal, coba lagi".
 */
export class AutoRetry {
  private attempt = 0;
  private timer: ReturnType<typeof setTimeout> | null = null;

  constructor(
    private readonly retry: () => void,
    private readonly maxAttempts = 5,
    private readonly delayMs: (attempt: number) => number = retryDelay,
  ) {}

  failed(error: unknown): void {
    if (!isTransient(error) || this.timer || this.attempt >= this.maxAttempts) return;
    this.timer = setTimeout(() => {
      this.timer = null;
      this.attempt += 1;
      this.retry();
    }, this.delayMs(this.attempt));
  }

  succeeded(): void {
    this.attempt = 0;
  }
}
