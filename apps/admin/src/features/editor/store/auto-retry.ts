import { isTransientError, retryDelayMs } from '@indoor/data';

/**
 * Mengirim ulang simpanan draft yang gagal karena server sibuk atau jaringan putus, dengan jeda
 * bertahap. Perubahan tetap di antrean selama menunggu (draft tidak hilang); setelah
 * `maxAttempts` kali gagal, pengguna memakai tombol "Gagal, coba lagi".
 */
export class AutoRetry {
  private attempt = 0;
  private timer: ReturnType<typeof setTimeout> | null = null;

  constructor(
    private readonly retry: () => void,
    private readonly maxAttempts = 5,
    private readonly delayMs: (attempt: number) => number = retryDelayMs,
  ) {}

  failed(error: unknown): void {
    if (!isTransientError(error) || this.timer || this.attempt >= this.maxAttempts) return;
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
