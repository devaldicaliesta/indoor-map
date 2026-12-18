import type { Venue } from '@indoor/domain';
import { env } from '../../env';
import { expect, test } from '../../fixtures';
import { AdminShell } from '../../pages/admin-shell';
import { currentLicenseId, devLicenseFile, restoreLicense } from '../../support/license';

const evidence = (name: string) => `evidence/T-623b/${name}.png`;
const HOUR = 3_600_000;
const LOCKED = 'Iklan & Sponsor tidak termasuk paket lisensi ini.';

test.describe.configure({ mode: 'serial' });

test.describe('T-623b Iklan & Sponsor tanpa fitur lisensi', () => {
  let original = '';

  test.beforeAll(() => {
    original = currentLicenseId();
  });

  test.afterAll(() => {
    restoreLicense(original);
  });

  test('TC-ADS-11: server menolak, menu terkunci dengan keterangan, Visitor tanpa iklan', async ({
    page,
    loginAs,
    superAdmin,
    testVenue,
  }) => {
    const venueId = testVenue.venue.id as Venue['id'];
    const input = {
      kind: 'ad' as const,
      slot: 'visitor_banner' as const,
      title: { id: 'Promo Kantin', en: '' },
      summary: { id: '', en: '' },
      imagePath: null,
      linkUrl: null,
      locationId: null,
      advertiserName: 'Kantin',
      startsAt: new Date(Date.now() - HOUR).toISOString(),
      endsAt: new Date(Date.now() + HOUR).toISOString(),
      priority: 0,
      featuredLocationIds: [],
    };
    const created = await superAdmin.placements.create(venueId, input);
    await superAdmin.placements.moderate(created.id, { approve: true });
    const anonTitles = async () => {
      const response = await page.request.get(
        `${env.supabaseUrl}/rest/v1/placements?venue_id=eq.${venueId}&select=title_id`,
        { headers: { apikey: env.anonKey, authorization: `Bearer ${env.anonKey}` } },
      );
      return ((await response.json()) as { title_id: string }[]).map((p) => p.title_id);
    };
    expect(await anonTitles()).toEqual(['Promo Kantin']);

    await superAdmin.license.activateManual(
      await devLicenseFile({ features: ['3d', 'info_point', 'events'] }),
    );
    await expect(superAdmin.placements.create(venueId, input)).rejects.toMatchObject({
      message: LOCKED,
    });
    expect(await anonTitles()).toEqual([]);

    await loginAs('admin');
    await new AdminShell(page).selectVenue(testVenue.venue.name);
    const link = page
      .getByRole('navigation', { name: 'Menu utama' })
      .getByRole('link', { name: 'Iklan & Sponsor' });
    await expect(link).toHaveAttribute('aria-description', LOCKED);
    await link.click();
    await expect(page.getByText(LOCKED)).toBeVisible();
    await expect(page.getByRole('row').filter({ hasText: 'Promo Kantin' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Tambah iklan' })).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Ubah' })).toHaveCount(0);
    await page.goto('/placements?tab=review');
    await expect(page.getByRole('button', { name: 'Setujui' })).toHaveCount(0);
    await page.screenshot({ path: evidence('08-halaman-terkunci') });
  });
});
