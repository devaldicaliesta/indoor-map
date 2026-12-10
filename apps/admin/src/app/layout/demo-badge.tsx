import { Badge, isDemoMode } from '@indoor/ui';

const demo = isDemoMode();

/** Penanda server demo penjualan: perubahan di sini hilang saat reset malam (deploy/demo.sh). */
export function DemoBadge() {
  if (!demo) return null;
  return <Badge variant="signal">Demo · data dikembalikan setiap malam</Badge>;
}
