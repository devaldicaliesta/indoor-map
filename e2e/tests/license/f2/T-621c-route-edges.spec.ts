import type { AnalyticsEvent, Venue } from '@indoor/domain';
import type { Page } from '@playwright/test';
import { env } from '../../../env';
import { expect, test } from '../../../fixtures';
import { sql } from '../../../support/license';

const evidence = (name: string) => `evidence/T-621c/${name}.png`;
const PHONE = { viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true };
const REASON = 'Uji keramaian T-621c';

/** Baris `edge:count:versi` analitik ruas venue, urut menurut id ruas. */
const edgeRows = (venueId: string) =>
  sql(
    `select edge_id || ':' || count || ':' || snapshot_version from public.analytics_edge_daily
     where venue_id = '${venueId}' order by edge_id`,
  )
    .split('\n')
    .filter(Boolean);

const routeEvents = (venueId: string) =>
  Number(
    sql(
      `select count(*) from public.analytics_events where venue_id = '${venueId}' and kind = 'route'`,
    ),
  );

function watchRouteEvents(page: Page): AnalyticsEvent[] {
  const events: AnalyticsEvent[] = [];
  page.on('request', (request) => {
    if (request.method() !== 'POST' || !request.url().includes('/functions/v1/analytics')) return;
    const body = request.postDataJSON() as { events: AnalyticsEvent[] };
    events.push(...body.events.filter((event) => event.kind === 'route'));
  });
  return events;
}

test.describe('T-621c Visitor mengirim ruas rute', () => {
  test.afterAll(() => {
    sql('update public.system_settings set analytics_enabled = false');
  });

  test('TC-CRW-02: rute dari HP menambah satu hitungan per ruas, sekali walau dihitung ulang karena penutupan', async ({
    browser,
    superAdmin,
    fullVenue,
  }) => {
    test.setTimeout(180_000);
    sql('update public.system_settings set analytics_enabled = true');
    const venueId = fullVenue.venueId as Venue['id'];
    await superAdmin.publications.publish(venueId);
    const version = sql(
      `select version from public.publications where venue_id = '${venueId}' and is_active`,
    );
    const origin = sql(
      `select public_code from public.origin_points where id = '${fullVenue.ids.lobbyOrigin}'`,
    );

    const context = await browser.newContext(PHONE);
    const page = await context.newPage();
    // Jam palsu agar kiriman analitik (10 dtk) dan baca ulang penutupan (1 mnt) tidak ditunggu.
    await page.clock.install();
    const sent = watchRouteEvents(page);
    await page.goto(`${env.visitorUrl}/v/${venueId}?o=${origin}`);
    const notice = page.getByRole('region', { name: 'Pemberitahuan privasi' });
    await notice.getByRole('button', { name: 'Oke' }).click();
    await page.getByRole('searchbox').fill('Radiologi');
    await page.locator('#search-results li').filter({ hasText: 'Radiologi' }).first().click();
    await page.getByRole('button', { name: 'Rute ke sini' }).click();
    const panel = page.getByRole('region', { name: 'Rute' });
    await expect(panel.getByRole('list', { name: 'Langkah rute' })).toBeVisible({
      timeout: 30_000,
    });

    await page.clock.fastForward(11_000);
    await expect.poll(() => edgeRows(venueId).length, { timeout: 30_000 }).toBeGreaterThan(0);
    const before = edgeRows(venueId);
    expect(before.every((row) => row.endsWith(`:1:${version}`))).toBe(true);
    expect(routeEvents(venueId)).toBe(1);
    expect(sent).toHaveLength(1);
    expect(sent[0]).toMatchObject({ snapshotVersion: Number(version) });
    expect(sent[0]?.kind === 'route' && sent[0].routeEdges?.length).toBe(before.length);
    await page.screenshot({ path: evidence('01-rute-dihitung') });

    const [closedEdge = ''] = (before[Math.floor(before.length / 2)] ?? '').split(':');
    await superAdmin.closures.create(venueId, {
      target: { kind: 'edge', id: closedEdge },
      reason: REASON,
      startsAt: new Date().toISOString(),
      endsAt: null,
    });
    await page.clock.fastForward('01:05');
    await expect(panel.getByText(REASON)).toBeVisible({ timeout: 30_000 });
    await page.screenshot({ path: evidence('02-dihitung-ulang-penutupan') });

    await page.clock.fastForward(11_000);
    await page.waitForTimeout(3_000);
    expect(sent).toHaveLength(1);
    expect(routeEvents(venueId)).toBe(1);
    expect(edgeRows(venueId)).toEqual(before);
    await context.close();
  });

  test('graf jalur belum termuat saat pengunjung pergi: rute tetap tercatat, tanpa ruas', async ({
    browser,
    superAdmin,
    fullVenue,
  }) => {
    test.setTimeout(120_000);
    sql('update public.system_settings set analytics_enabled = true');
    const venueId = fullVenue.venueId as Venue['id'];
    await superAdmin.publications.publish(venueId);
    const origin = sql(
      `select public_code from public.origin_points where id = '${fullVenue.ids.lobbyOrigin}'`,
    );

    const context = await browser.newContext(PHONE);
    const page = await context.newPage();
    // Graf jalur tidak pernah tiba, jadi rute menunggu graf sampai halaman ditinggalkan.
    await page.route('**/*.graph.json', () => undefined);
    await page.goto(`${env.visitorUrl}/v/${venueId}?o=${origin}`);
    const notice = page.getByRole('region', { name: 'Pemberitahuan privasi' });
    await notice.getByRole('button', { name: 'Oke' }).click();
    await page.getByRole('searchbox').fill('Radiologi');
    await page.locator('#search-results li').filter({ hasText: 'Radiologi' }).first().click();
    await page.getByRole('button', { name: 'Rute ke sini' }).click();
    await expect(page.getByRole('region', { name: 'Rute' })).toBeVisible();
    await page.goto('about:blank');

    await expect.poll(() => routeEvents(venueId), { timeout: 30_000 }).toBe(1);
    expect(edgeRows(venueId)).toEqual([]);
    await context.close();
  });
});
