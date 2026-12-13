// Dipakai juga builder snapshot di Edge Function (Deno): tanpa impor.

/** Dinding, pintu, dan pintu keluar terlalu umum untuk dijadikan patokan arah. */
const NOT_LANDMARK = new Set(['wall', 'door', 'exit']);

/** Jenis fitur yang boleh ditandai landmark. */
export const canBeLandmark = (kind: string): boolean => !NOT_LANDMARK.has(kind);

/** Fitur yang disebut instruksi rute: titik jenis `landmark` atau fitur bertanda, dan bernama. */
export function isRouteLandmark(properties: {
  kind: string;
  name?: string | undefined;
  landmark?: boolean | undefined;
}): boolean {
  const named = (properties.name ?? '').trim().length > 0;
  return (
    named &&
    (properties.kind === 'landmark' ||
      (properties.landmark === true && canBeLandmark(properties.kind)))
  );
}
