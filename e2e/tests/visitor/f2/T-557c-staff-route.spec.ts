import { restrictedGraphPath, type Snapshot, type Venue } from '@indoor/domain';
import {
  buildRouteGraph,
  planRoute,
  type RoutePlace,
  type RoutePlan,
  roundStepDistance,
} from '@indoor/routing';
import type { Page } from '@playwright/test';
import { ACCOUNTS } from '../../../accounts';
import { env } from '../../../env';
import { expect, test } from '../../../fixtures';
import { VisitorPage } from '../../../pages/visitor-page';

const shot = (name: string) => `evidence/T-557c/${name}.png`;

/** Edge jalur yang dilewati rute (pasangan node berurutan di `path`). */
function walkedEdgeIds(snapshot: Snapshot, plan: RoutePlan): string[] {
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
async function shownDistance(page: Page): Promise<number | null> {
  const route = page.getByRole('region', { name: 'Rute' });
  const distance = route.getByTestId('route-distance');
  await expect(distance.or(route.getByRole('alert'))).toBeVisible({ timeout: 20_000 });
  if (!(await distance.isVisible())) return null;
  return Number(((await distance.textContent()) ?? '').replace(/\D/g, ''));
}

test.describe('T-557c Rute staf di Visitor', () => {
  test('TC-NVX-12/14, TC-SEC-74: umum tidak lewat jalur terbatas, staf lewat; Info Point tetap publik', async ({
    page,
    fullVenue,
    superAdmin,
  }) => {
    test.setTimeout(180_000);
    const venueId = fullVenue.venueId as Venue['id'];
    await superAdmin.publications.publish(venueId);
    const before = await superAdmin.snapshots.latestWithGraph(venueId);
    const origin = before.originPoints.find((p) => p.name === 'Lobi Utama');
    const infoPoint = before.infoPoints[0];
    if (!origin || !infoPoint) throw new Error('titik asal atau Info Point tidak ada');
    const graph = buildRouteGraph(before);
    const radiology: RoutePlace = { kind: 'location', locationId: fullVenue.ids.radiology };
    const fromQr = planRoute(graph, before, { kind: 'origin_point', code: origin.code }, radiology);
    const fromKiosk = planRoute(
      graph,
      before,
      { kind: 'info_point', code: infoPoint.code },
      radiology,
    );
    if (!fromQr.ok) throw new Error('rute awal gagal');

    // Semua ruas kedua rute menjadi jalur Staf; editor@local.test anggotanya.
    const staff = await superAdmin.accessGroups.create(venueId, 'Staf');
    const editor = (await superAdmin.profiles.list()).find(
      (p) => p.email === ACCOUNTS.editor.email,
    );
    if (!editor) throw new Error('akun editor tidak ada');
    await superAdmin.accessGroups.addMember(staff.id, editor.userId);
    const marked = new Set([...walkedEdgeIds(before, fromQr), ...walkedEdgeIds(before, fromKiosk)]);
    const draft = await superAdmin.navGraph.listByVenue(venueId);
    await superAdmin.navGraph.apply(venueId, {
      saveNodes: [],
      removeNodeIds: [],
      saveEdges: Object.values(draft.edges)
        .filter((e) => marked.has(e.id))
        .map((e) => ({ ...e, accessGroupId: staff.id })),
      removeEdgeIds: [],
    });
    const { version } = await superAdmin.publications.publish(venueId);
    const published = await superAdmin.snapshots.latestWithGraph(venueId);
    expect(published.graph.edges.some((e) => marked.has(e.id))).toBe(false);

    // TC-SEC-74: berkas graf Staf tidak terbaca tanpa login.
    const file = restrictedGraphPath(venueId, version, staff.id);
    const anon = await page.request.get(
      `${env.supabaseUrl}/storage/v1/object/restricted-graphs/${file}`,
      { headers: { apikey: env.anonKey, authorization: `Bearer ${env.anonKey}` } },
    );
    expect(anon.status()).toBeGreaterThanOrEqual(400);

    const visitor = new VisitorPage(page);
    const route = page.getByRole('region', { name: 'Rute' });
    const openRoute = async () => {
      await page.goto(`/v/${venueId}?o=${origin.code}&to=${fullVenue.ids.radiology}`);
      await expect(visitor.map).toHaveAttribute('data-ready', 'true', { timeout: 30_000 });
    };
    const plainDistance = roundStepDistance(fromQr.route.distanceM);

    // Pengunjung umum: memutar atau tanpa rute, dan tanpa pilihan Rute staf.
    await openRoute();
    const publicDistance = await shownDistance(page);
    if (publicDistance !== null) expect(publicDistance).toBeGreaterThan(plainDistance);
    await expect(route.getByRole('checkbox', { name: /Rute staf/ })).toHaveCount(0);
    await page.screenshot({ path: shot('01-umum-tanpa-jalur-staf') });

    // Masuk sebagai staf dari panel info.
    await page.getByRole('button', { name: 'Informasi peta' }).click();
    await page.getByRole('button', { name: 'Masuk sebagai staf' }).click();
    const form = page.getByRole('form', { name: 'Masuk sebagai staf' });
    await form.getByLabel('Email').fill(ACCOUNTS.editor.email);
    await form.getByLabel('Password').fill(env.password);
    await page.screenshot({ path: shot('02-masuk-sebagai-staf') });
    await form.getByRole('button', { name: 'Masuk' }).click();
    await expect(page.getByText(`Masuk sebagai ${ACCOUNTS.editor.email}`)).toBeVisible();

    // Staf: rute lewat jalur terbatas, sama dengan rute sebelum ditandai; estimasi waktu tampil.
    await openRoute();
    const staffToggle = route.getByRole('checkbox', { name: /Rute staf/ });
    await expect(staffToggle).toBeChecked({ timeout: 20_000 });
    await expect.poll(() => shownDistance(page)).toBe(plainDistance);
    await expect(route.getByText(/menit/)).toBeVisible();
    await page.screenshot({ path: shot('03-staf-lewat-jalur-terbatas') });

    // Rute staf dimatikan: kembali ke rute pengunjung umum.
    await staffToggle.uncheck();
    expect(await shownDistance(page)).toBe(publicDistance);
    await page.screenshot({ path: shot('04-staf-rute-umum') });

    // TC-NVX-14: Info Point di perangkat yang sama tetap memakai rute publik.
    await page.setViewportSize({ width: 1080, height: 1920 });
    await page.goto(`/ip/${infoPoint.code}?venue=${venueId}`);
    await expect(page.locator('html')).toHaveAttribute('data-surface', 'info-point');
    await expect(visitor.map).toHaveAttribute('data-ready', 'true', { timeout: 30_000 });
    await page.getByRole('searchbox').click();
    const keyboard = page.getByRole('group', { name: /keyboard/i });
    for (const letter of 'RADIO') {
      await keyboard.getByRole('button', { name: letter, exact: true }).click();
    }
    await keyboard.getByRole('button', { name: /Cari|Search/ }).click();
    await expect(page.locator('article')).toContainText('Radiologi');
    await page.getByRole('button', { name: 'Rute ke sini' }).click();
    if (fromKiosk.ok) {
      const kiosk = await shownDistance(page);
      if (kiosk !== null) {
        expect(kiosk).toBeGreaterThan(roundStepDistance(fromKiosk.route.distanceM));
      }
    }
    await expect(route.getByRole('checkbox', { name: /Rute staf/ })).toHaveCount(0);
    await page.screenshot({ path: shot('05-info-point-rute-publik') });
  });
});
