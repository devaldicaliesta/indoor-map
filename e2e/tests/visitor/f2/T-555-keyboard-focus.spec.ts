import type { Venue } from '@indoor/domain';
import { expect, test } from '../../../fixtures';
import { VisitorPage } from '../../../pages/visitor-page';

test.describe('T-555 Fokus keyboard dan pembaca layar', () => {
  test('TC-NVX-09: fokus mengikuti panel yang dibuka dan rute siap diumumkan', async ({
    page,
    fullVenue,
    superAdmin,
  }) => {
    const venueId = fullVenue.venueId as Venue['id'];
    await superAdmin.publications.publish(venueId);
    const visitor = new VisitorPage(page);
    await visitor.goto(venueId);
    const route = page.getByRole('region', { name: 'Rute' });
    const press = async (name: string) => {
      const button = page.getByRole('button', { name, exact: true });
      await button.focus();
      await page.keyboard.press('Enter');
    };

    await press('Buka mode teks: cari dan rute tanpa peta');
    await expect(visitor.search).toBeFocused();
    await expect(visitor.search).toHaveAttribute('autocorrect', 'off');
    await expect(visitor.search).toHaveAttribute('spellcheck', 'false');

    const spoken = await page.locator('.sr-only[aria-live="polite"]').evaluateHandle((region) => {
      const texts: string[] = [];
      const watcher = new MutationObserver(() => {
        if (region.textContent) texts.push(region.textContent);
      });
      watcher.observe(region, { characterData: true, childList: true, subtree: true });
      return texts;
    });
    await page.keyboard.type('L1-B08');
    await expect(visitor.results.first()).toContainText('L1-B08');
    await expect
      .poll(() => spoken.jsonValue())
      .toEqual([expect.stringMatching(/^\d+ hasil untuk L1-B08$/)]);
    await expect(visitor.search).toBeFocused();
    await visitor.results.first().getByRole('button').focus();
    await page.keyboard.press('Enter');
    await expect(visitor.profile.getByRole('heading', { level: 2 })).toBeFocused();

    await press('Rute ke sini');
    await expect(page.getByRole('region', { name: 'Anda sedang di mana?' })).toBeFocused();
    await visitor.search.fill('GF-B08');
    await expect(visitor.results.first()).toContainText('GF-B08');
    await visitor.search.press('Enter');
    await expect(visitor.profile.getByRole('heading', { level: 2 })).toBeFocused();
    await press('Saya di sini');
    await expect(route).toBeFocused();
    await expect(
      page.locator('[aria-live="polite"]').filter({ hasText: /^Rute ke .+ siap: ± \d+ menit/ }),
    ).toHaveCount(1);

    await press('Tutup rute');
    await expect(page.getByRole('navigation', { name: 'Kategori dan fasilitas' })).toBeFocused();
    await expect(page.locator('.sr-only[aria-live="polite"]')).toHaveText('Rute ditutup.');
    await press('Tampilkan peta');
    await expect(visitor.map).toHaveAttribute('data-ready', 'true', { timeout: 30_000 });
    await expect(page.getByRole('heading', { level: 1 })).toBeFocused();
  });

  test('fokus tidak dipindah saat halaman dibuka lewat tautan', async ({
    page,
    fullVenue,
    superAdmin,
  }) => {
    const venueId = fullVenue.venueId as Venue['id'];
    await superAdmin.publications.publish(venueId);
    const visitor = new VisitorPage(page);
    await visitor.goto(venueId);
    await expect(page.locator('body')).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(
      page.getByRole('button', { name: 'Buka mode teks: cari dan rute tanpa peta' }),
    ).toBeFocused();
  });
});
