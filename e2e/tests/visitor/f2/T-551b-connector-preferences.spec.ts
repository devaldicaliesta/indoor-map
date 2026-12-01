import type { Snapshot, Venue } from '@indoor/domain';
import {
  buildRouteGraph,
  type ConnectorPreferences,
  planRoute,
  type RoutePlace,
  type RoutePlan,
  roundStepDistance,
} from '@indoor/routing';
import type { Page } from '@playwright/test';
import { expect, test } from '../../../fixtures';
import { VisitorPage } from '../../../pages/visitor-page';

const shot = (name: string) => `evidence/T-551b/${name}.png`;

const connectorKinds = (plan: RoutePlan) =>
  plan.ok
    ? plan.route.legs.flatMap((leg) => (leg.kind === 'connector' ? [leg.connectorKind] : []))
    : [];

/**
 * Unit di lantai L2 yang rutenya dari Lobi Utama berubah bila tangga dihindari: tanpa preferensi
 * langsung lewat tangga, dengan preferensi naik eskalator dulu.
 */
function changingTarget(snapshot: Snapshot, from: RoutePlace) {
  const graph = buildRouteGraph(snapshot);
  const l2 = snapshot.floors.find((floor) => floor.name === 'L2');
  if (!l2) throw new Error('Lantai L2 tidak ada di snapshot');
  const plan = (to: RoutePlace, preferences: ConnectorPreferences = {}) =>
    planRoute(graph, snapshot, from, to, { preferences });
  for (const { properties } of snapshot.features.features) {
    if (properties.kind !== 'unit' || properties.floorId !== l2.id || !properties.unitCode)
      continue;
    const to: RoutePlace = { kind: 'feature', featureId: properties.id };
    const plain = plan(to);
    const avoid = plan(to, { avoidStairs: true });
    if (connectorKinds(plain).join() === 'stairs' && connectorKinds(avoid).includes('escalator')) {
      return {
        code: properties.unitCode,
        plain,
        avoid,
        prefer: plan(to, { preferEscalator: true }),
      };
    }
  }
  throw new Error('Tidak ada unit di L2 yang rutenya berubah karena preferensi');
}

async function shownDistance(page: Page): Promise<number> {
  const route = page.getByRole('region', { name: 'Rute' });
  await expect(route.getByRole('list', { name: 'Langkah rute' })).toBeVisible();
  return Number(
    ((await route.getByTestId('route-distance').textContent()) ?? '').replace(/\D/g, ''),
  );
}

test.describe('T-551b Preferensi konektor di Visitor', () => {
  test('TC-NVX-03: "Hindari tangga" dan "Utamakan eskalator" mengubah rute', async ({
    page,
    fullVenue,
    superAdmin,
  }) => {
    test.setTimeout(120_000);
    const venueId = fullVenue.venueId as Venue['id'];
    await superAdmin.publications.publish(venueId);
    const snapshot = await superAdmin.snapshots.latestWithGraph(venueId);
    const origin = snapshot.originPoints.find((p) => p.name === 'Lobi Utama');
    if (!origin) throw new Error('Lobi Utama tidak ada di snapshot');
    const target = changingTarget(snapshot, { kind: 'origin_point', code: origin.code });
    const distance = (plan: RoutePlan) => roundStepDistance(plan.ok ? plan.route.distanceM : -1);

    const visitor = new VisitorPage(page);
    await page.goto(`/v/${venueId}?o=${origin.code}`);
    await expect(visitor.map).toHaveAttribute('data-ready', 'true', { timeout: 30_000 });
    await visitor.search.fill(target.code);
    await visitor.results.filter({ hasText: target.code }).first().click();
    await visitor.profile.getByRole('button', { name: 'Rute ke sini' }).click();
    const route = page.getByRole('region', { name: 'Rute' });
    const steps = route.getByRole('list', { name: 'Langkah rute' });
    const avoidStairs = route.getByRole('checkbox', { name: 'Hindari tangga' });
    const preferEscalator = route.getByRole('checkbox', { name: 'Utamakan eskalator' });

    // Tanpa preferensi: tangga langsung ke L2.
    expect(await shownDistance(page)).toBe(distance(target.plain));
    await expect(steps).toContainText('tangga');
    await expect(steps).not.toContainText('eskalator');
    await page.screenshot({ path: shot('01-tanpa-preferensi-tangga') });

    // Hindari tangga: eskalator ke L1 dulu; tangga tetap dipakai ke L2 (satu-satunya jalan).
    await avoidStairs.check();
    expect(await shownDistance(page)).toBe(distance(target.avoid));
    await expect(steps).toContainText('eskalator');
    await page.screenshot({ path: shot('02-hindari-tangga-eskalator') });

    // Utamakan eskalator saja memberi hasil yang sama untuk tujuan ini.
    await avoidStairs.uncheck();
    expect(await shownDistance(page)).toBe(distance(target.plain));
    await preferEscalator.check();
    expect(connectorKinds(target.prefer)).toContain('escalator');
    expect(await shownDistance(page)).toBe(distance(target.prefer));
    await expect(steps).toContainText('eskalator');
    await page.screenshot({ path: shot('03-utamakan-eskalator') });

    // Rute aksesibel hanya memakai konektor aksesibel, jadi preferensi dinonaktifkan.
    await route.getByRole('checkbox', { name: 'Rute aksesibel (kursi roda)' }).check();
    await expect(preferEscalator).toBeDisabled();
    await expect(avoidStairs).toBeDisabled();
    await page.screenshot({ path: shot('04-aksesibel-preferensi-nonaktif') });

    // Label preferensi ikut bahasa tampilan.
    await page.getByRole('button', { name: 'EN English' }).click();
    const routeEn = page.getByRole('region', { name: 'Route' });
    await routeEn.getByRole('checkbox', { name: 'Accessible route (wheelchair)' }).uncheck();
    await expect(routeEn.getByRole('checkbox', { name: 'Prefer escalators' })).toBeChecked();
    await expect(routeEn.getByRole('checkbox', { name: 'Avoid stairs' })).toBeEnabled();
    await expect(routeEn.getByRole('list', { name: 'Route steps' })).toContainText('escalator');
    await page.screenshot({ path: shot('05-label-en') });
  });
});
