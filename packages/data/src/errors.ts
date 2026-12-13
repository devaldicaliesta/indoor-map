export type DataErrorKind =
  | 'conflict'
  | 'invalid'
  | 'forbidden'
  | 'not_found'
  | 'network'
  | 'busy'
  | 'unknown';

const DEFAULT_MESSAGES: Record<DataErrorKind, string> = {
  conflict: 'Data bentrok dengan data yang sudah ada.',
  invalid: 'Data tidak valid.',
  forbidden: 'Anda tidak memiliki izin untuk tindakan ini.',
  not_found: 'Data tidak ditemukan.',
  network: 'Tidak dapat terhubung ke server. Periksa koneksi, lalu coba lagi.',
  busy: 'Server sedang sibuk. Coba lagi sebentar lagi.',
  unknown: 'Terjadi kesalahan yang tidak terduga. Coba lagi.',
};

/** Satu-satunya jenis error yang keluar dari `@indoor/data`. */
export class DataError extends Error {
  override readonly name = 'DataError';
  readonly kind: DataErrorKind;
  /** Kode asli dari Postgres/PostgREST, jika ada. */
  readonly code: string | null;

  constructor(
    kind: DataErrorKind,
    options: { message?: string | undefined; code?: string | null; cause?: unknown } = {},
  ) {
    super(options.message ?? DEFAULT_MESSAGES[kind], { cause: options.cause });
    this.kind = kind;
    this.code = options.code ?? null;
  }
}

interface CodeRule {
  kind: DataErrorKind;
  message?: string;
}

// Kode SQLSTATE Postgres dan kode PostgREST (PGRSTxxx).
const CODE_RULES: Record<string, CodeRule> = {
  '23505': { kind: 'conflict', message: 'Data dengan nilai yang sama sudah ada.' },
  '23503': { kind: 'conflict', message: 'Data masih dipakai atau merujuk data yang tidak ada.' },
  '23514': { kind: 'invalid', message: 'Data melanggar aturan validasi.' },
  '23502': { kind: 'invalid', message: 'Ada isian wajib yang kosong.' },
  '22P02': { kind: 'invalid', message: 'Format data tidak valid.' },
  '22001': { kind: 'invalid', message: 'Teks terlalu panjang.' },
  '42501': { kind: 'forbidden' },
  PGRST116: { kind: 'not_found' },
  // Gateway menolak karena kelebihan beban (deploy/Caddyfile); body JSON-nya dibaca PostgREST
  // client sebagai error dengan kode ini.
  SERVER_BUSY: { kind: 'busy' },
  PGRST301: { kind: 'forbidden', message: 'Sesi Anda berakhir. Silakan masuk lagi.' },
  PGRST303: { kind: 'forbidden', message: 'Sesi Anda berakhir. Silakan masuk lagi.' },
};

function readString(value: unknown, key: string): string | null {
  if (typeof value !== 'object' || value === null || !(key in value)) {
    return null;
  }
  const field = (value as Record<string, unknown>)[key];
  return typeof field === 'string' ? field : null;
}

// Error Storage/Edge membawa status HTTP, bukan kode Postgres.
const HTTP_RULES: Record<number, CodeRule> = {
  400: { kind: 'invalid' },
  401: { kind: 'forbidden', message: 'Sesi Anda berakhir. Silakan masuk lagi.' },
  403: { kind: 'forbidden' },
  404: { kind: 'not_found' },
  409: { kind: 'conflict' },
  413: { kind: 'invalid', message: 'Berkas terlalu besar. Maksimal 5 MB per gambar.' },
  415: { kind: 'invalid', message: 'Tipe berkas tidak didukung.' },
  429: { kind: 'busy' },
  502: { kind: 'busy' },
  503: { kind: 'busy' },
  504: { kind: 'busy' },
};

/** Jenis error untuk status HTTP yang gagal (fetch langsung ke Storage/Edge). */
export function httpErrorKind(status: number): DataErrorKind {
  return HTTP_RULES[status]?.kind ?? 'unknown';
}

/** Gangguan sementara yang layak dicoba lagi otomatis: jaringan putus atau server sibuk. */
export function isTransientError(error: unknown): boolean {
  return error instanceof DataError && (error.kind === 'network' || error.kind === 'busy');
}

/**
 * Jeda sebelum percobaan ke-`attempt` (0, 1, 2, …): naik dua kali lipat dari 1 detik sampai 30
 * detik, dengan acak setengahnya agar ribuan pengunjung tidak mencoba lagi pada detik yang sama.
 */
export function retryDelayMs(attempt: number, random: () => number = Math.random): number {
  const ceiling = Math.min(30_000, 1000 * 2 ** attempt);
  return Math.round(ceiling / 2 + (ceiling / 2) * random());
}

function readHttpStatus(error: unknown): number | null {
  if (typeof error !== 'object' || error === null) return null;
  const { statusCode, status } = error as { statusCode?: unknown; status?: unknown };
  const value = Number(statusCode ?? status);
  return Number.isInteger(value) && value >= 400 ? value : null;
}

function isNetworkFailure(error: unknown): boolean {
  if (error instanceof TypeError) {
    return true;
  }
  const message = readString(error, 'message') ?? '';
  return /failed to fetch|fetch failed|network ?error|load failed/i.test(message);
}

/** Mengubah error apa pun dari Supabase menjadi `DataError`. */
export function toDataError(error: unknown): DataError {
  if (error instanceof DataError) {
    return error;
  }
  const code = readString(error, 'code');
  // SQLSTATE 'IMxxx' = aturan proyek yang dilempar fungsi SQL; pesannya untuk pengguna.
  if (code && /^IM\d{3}$/.test(code)) {
    return new DataError('conflict', {
      message: readString(error, 'message') ?? undefined,
      code,
      cause: error,
    });
  }
  const rule = code ? CODE_RULES[code] : undefined;
  if (code && rule) {
    return new DataError(rule.kind, { message: rule.message, code, cause: error });
  }
  if (isNetworkFailure(error)) {
    return new DataError('network', { code, cause: error });
  }
  const status = readHttpStatus(error);
  const httpRule = status ? HTTP_RULES[status] : undefined;
  if (status && httpRule) {
    return new DataError(httpRule.kind, {
      message: httpRule.message,
      code: String(status),
      cause: error,
    });
  }
  return new DataError('unknown', { code, cause: error });
}
