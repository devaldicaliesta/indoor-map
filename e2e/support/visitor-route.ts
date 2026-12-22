import type { Snapshot } from '@indoor/domain';
import type { RoutePlan } from '@indoor/routing';
import { expect, type Page } from '@playwright/test';

/** Edge jalur yang dilewati rute (pasangan node berurutan di `path`). */
export function walkedEdgeIds(snapshot: Snapshot, plan: RoutePlan): string[] {
  if (!plan.ok) throw new Error(`rute awal gagal: ${plan.reason}`);
  const path = plan.route.path;
  return path.slice(1).flatMap((to, i) => {
    const from = path[i] as string;
    const edge = snapshot.graph.edges.find(
      (e) => (e.from === from && e.to === to) || (e.from === to && e.to === from),
    );
    return edge ? [edge.id] : [];
  });
}

/** Jarak di ringkasan rute, atau `null` bila rute gagal (pesan alasan tampil). */
export async function shownDistance(page: Page): Promise<number | null> {
  const route = page.getByRole('region', { name: 'Rute' });
  const distance = route.getByTestId('route-distance');
  await expect(distance.or(route.getByRole('alert'))).toBeVisible({ timeout: 20_000 });
  if (!(await distance.isVisible())) return null;
  return Number(((await distance.textContent()) ?? '').replace(/\D/g, ''));
}
