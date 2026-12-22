import { useQuery } from '@tanstack/react-query';
import { data } from '../../data/client';

/** Yang masih harus dilakukan sebelum sesi berlaku penuh di server. */
export type PendingStep = { kind: 'code'; factorId: string } | { kind: 'mfaSetup' };

export async function pendingStep(): Promise<PendingStep | null> {
  const status = await data.mfa.status();
  if (status.level === 'aal2') return null;
  if (status.factorId) return { kind: 'code', factorId: status.factorId };
  const state = await data.mfa.adminState();
  return state?.required ? { kind: 'mfaSetup' } : null;
}

/**
 * Langkah yang tertunda untuk sesi yang sudah tersimpan: sepulang dari SSO, atau halaman dimuat
 * ulang saat diminta kode. Server menolak sesi seperti itu sama dengan akun tanpa akses.
 */
export function usePendingStep(enabled = true) {
  return useQuery({
    queryKey: ['visitor-account', 'pending-step'],
    queryFn: async () => ((await data.auth.hasSession()) ? pendingStep() : null),
    staleTime: Number.POSITIVE_INFINITY,
    enabled,
  });
}
