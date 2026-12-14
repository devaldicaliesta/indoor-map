import { DataError } from '@indoor/data';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AutoRetry, retryDelay } from './auto-retry';

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

describe('AutoRetry', () => {
  it('server sibuk: kirim ulang setelah jeda yang makin panjang, berhenti setelah batas', () => {
    const retry = vi.fn();
    const auto = new AutoRetry(retry, 2, (attempt) => 1000 * 2 ** attempt);
    auto.failed(new DataError('busy'));
    vi.advanceTimersByTime(999);
    expect(retry).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(retry).toHaveBeenCalledTimes(1);
    auto.failed(new DataError('busy'));
    vi.advanceTimersByTime(2000);
    expect(retry).toHaveBeenCalledTimes(2);
    auto.failed(new DataError('busy'));
    vi.advanceTimersByTime(60_000);
    expect(retry).toHaveBeenCalledTimes(2);
  });

  it('berhasil menyimpan mengulang hitungan; error bukan gangguan sementara tidak dicoba lagi', () => {
    const retry = vi.fn();
    const auto = new AutoRetry(retry, 1, () => 10);
    auto.failed(new DataError('network'));
    vi.advanceTimersByTime(10);
    auto.succeeded();
    auto.failed(new DataError('network'));
    vi.advanceTimersByTime(10);
    expect(retry).toHaveBeenCalledTimes(2);
    auto.succeeded();
    auto.failed(new DataError('forbidden'));
    vi.advanceTimersByTime(60_000);
    expect(retry).toHaveBeenCalledTimes(2);
  });

  it('satu jadwal pada satu waktu meski status gagal dilaporkan berkali-kali', () => {
    const retry = vi.fn();
    const auto = new AutoRetry(retry, 5, () => 10);
    auto.failed(new DataError('busy'));
    auto.failed(new DataError('busy'));
    vi.advanceTimersByTime(10);
    expect(retry).toHaveBeenCalledTimes(1);
  });
});

describe('retryDelay', () => {
  it('naik dua kali lipat, paling lama 30 s, diacak ±50%', () => {
    expect(retryDelay(0, () => 0.5)).toBe(1000);
    expect(retryDelay(3, () => 0.5)).toBe(8000);
    expect(retryDelay(10, () => 0.5)).toBe(30_000);
    expect(retryDelay(1, () => 0)).toBe(1000);
    expect(retryDelay(1, () => 0.999)).toBeCloseTo(2998);
  });
});
