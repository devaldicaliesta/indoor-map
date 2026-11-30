import type { EdgeHours, NavEdge, Snapshot, Venue } from '@indoor/domain';
import {
  buildRouteGraph,
  planRoute,
  type RoutePlace,
  type RoutePlan,
  roundStepDistance,
} from '@indoor/routing';
import type { Page } from '@playwright/test';
import { expect, test } from '../../../fixtures';
import { VisitorPage } from '../../../pages/visitor-page';

const shot = (name: string) => `evidence/T-551a/${name}.png`;

/** Jam dinding venue `HH:MM` pada sekarang + `hours`. */
function venueTime(timeZone: string, hours: number): string {
  const at = new Date(Date.now() + hours * 3_600_000);
  return new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(at);
}

/** Edge jalur yang dilewati rute, berurutan sesuai arah perjalanan. */
function walkedEdges(snapshot: Snapshot, plan: RoutePlan): { id: string; from: string }[] {
  if (!plan.ok) throw new Error(`rute awal gagal: ${plan.reason}`);
  const path = plan.route.path;
  return path.slice(1).flatMap((to, i) => {
    const from = path[i] as string;
    const edge = snapshot.graph.edges.find(
      (e) => (e.from === from && e.to === to) || (e.from === to && e.to === from),
    );
    return edge ? [{ id: edge.id, from }] : [];
  });
}

async function shownDistance(page: Page): Promise<number> {
  const route = page.getByRole('region', { name: 'Rute' });
  await expect(route.getByRole('list', { name: 'Langkah rute' })).toBeVisible();
  return Number(
    ((await route.getByTestId('route-distance').textContent()) ?? '').replace(/\D/g, ''),
  );
}

test.describe('T-551a Aturan jalur di Visitor', () => {
  test('TC-NVX-01/02: rute tidak melawan arah satu arah dan menghindari edge di luar jam buka', async ({
    page,
    fullVenue,
    superAdmin,
  }) => {
    test.setTimeout(180_000);
    const venueId = fullVenue.venueId as Venue['id'];
    await superAdmin.publications.publish(venueId);
    const before = await superAdmin.snapshots.latestWithGraph(venueId);
    const origin = before.originPoints.find((p) => p.name === 'Lobi Utama');
    if (!origin) throw new Error('Lobi Utama tidak ada di snapshot');
    const from: RoutePlace = { kind: 'origin_point', code: origin.code };
    const to: RoutePlace = { kind: 'location', locationId: fullVenue.ids.radiology };
    const plain = planRoute(buildRouteGraph(before), before, from, to);
    const walked = walkedEdges(before, plain);
    expect(walked.length).toBeGreaterThan(0);

    /** Terapkan aturan ke edge rute awal, terbitkan, lalu hitung rute yang diharapkan. */
    async function publishRules(rule: (edge: NavEdge, travelFrom: string) => NavEdge) {
      const draft = await superAdmin.navGraph.listByVenue(venueId);
      const saveEdges = walked.flatMap(({ id, from: travelFrom }) => {
        const edge = draft.edges[id];
        return edge ? [rule(edge, travelFrom)] : [];
      });
      await superAdmin.navGraph.apply(venueId, {
        saveNodes: [],
        removeNodeIds: [],
        saveEdges,
        removeEdgeIds: [],
      });
      await superAdmin.publications.publish(venueId);
      const snapshot = await superAdmin.snapshots.latestWithGraph(venueId);
      const openAt = { at: Date.now(), timeZone: snapshot.venue.timezone };
      return {
        there: planRoute(buildRouteGraph(snapshot), snapshot, from, to, { openAt }),
        back: planRoute(buildRouteGraph(snapshot), snapshot, to, from, { openAt }),
      };
    }

    const visitor = new VisitorPage(page);
    const openRoute = async (query: string) => {
      await page.goto(`/v/${venueId}?${query}`);
      await expect(visitor.map).toHaveAttribute('data-ready', 'true', { timeout: 30_000 });
    };
    const there = `o=${origin.code}&to=${fullVenue.ids.radiology}`;

    // Satu arah berlawanan dengan perjalanan: rute ke Radiologi tidak boleh memakai ruas itu.
    const against = (edge: NavEdge, travelFrom: string): NavEdge => {
      const towardOrigin = edge.to === travelFrom;
      return {
        ...edge,
        oneWay: true,
        from: towardOrigin ? edge.from : edge.to,
        to: towardOrigin ? edge.to : edge.from,
      };
    };
    const oneWay = await publishRules(against);
    await openRoute(there);
    if (oneWay.there.ok) {
      expect(oneWay.there.route.distanceM).toBeGreaterThan(plain.ok ? plain.route.distanceM : 0);
      expect(await shownDistance(page)).toBe(roundStepDistance(oneWay.there.route.distanceM));
    } else {
      await expect(page.getByRole('alert')).toHaveText(
        'Tidak ada rute dari titik asal ke tujuan ini.',
      );
    }
    await page.screenshot({ path: shot('05-visitor-satu-arah-melawan') });

    // Arah sebaliknya searah dengan edge: rute pulang tetap sependek rute awal.
    expect(oneWay.back.ok && plain.ok && oneWay.back.route.distanceM).toBeCloseTo(
      plain.ok ? plain.route.distanceM : -1,
      6,
    );

    // Dua arah lagi, tetapi dengan jam buka yang tidak mencakup sekarang (zona venue).
    const zone = before.venue.timezone;
    const closedNow: EdgeHours = { open: venueTime(zone, 2), close: venueTime(zone, 3) };
    const outside = await publishRules((edge) => ({ ...edge, oneWay: false, hours: closedNow }));
    await openRoute(there);
    if (outside.there.ok) {
      expect(await shownDistance(page)).toBe(roundStepDistance(outside.there.route.distanceM));
    } else {
      expect(outside.there.reason).toBe('outside_hours');
      await expect(page.getByRole('alert')).toHaveText(
        'Jalur ke tujuan ini sedang di luar jam bukanya. Coba lagi pada jam buka.',
      );
    }
    await page.screenshot({ path: shot('06-visitor-di-luar-jam') });

    // Jam buka yang mencakup sekarang: rute awal dipakai lagi.
    const openNow: EdgeHours = { open: venueTime(zone, -1), close: venueTime(zone, 1) };
    await publishRules((edge) => ({ ...edge, hours: openNow }));
    await openRoute(there);
    expect(await shownDistance(page)).toBe(
      roundStepDistance(plain.ok ? plain.route.distanceM : -1),
    );
    await page.screenshot({ path: shot('07-visitor-di-dalam-jam') });
  });
});
