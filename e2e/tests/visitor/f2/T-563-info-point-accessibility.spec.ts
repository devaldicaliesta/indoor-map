import type { Venue } from '@indoor/domain';
import type { Page } from '@playwright/test';
import { env } from '../../../env';
import { expect, test } from '../../../fixtures';
import { sql } from '../../../support/license';

const shot = (name: string) => `evidence/T-563/${name}.png`;
const HEIGHT = 1920;

/** Kontrol yang terlihat dan berada di atas sepertiga bawah layar (label + posisi atasnya). */
function controlsAboveBottomThird(page: Page) {
  return page.evaluate(
    (limit) => {
      const selector =
        'button, input, select, textarea, a[href], [role="combobox"], [tabindex="0"]';
      return [...document.querySelectorAll<HTMLElement>(selector)]
        .filter((el) => {
          const box = el.getBoundingClientRect();
          const style = getComputedStyle(el);
          return (
            box.width > 0 &&
            box.height > 0 &&
            style.visibility !== 'hidden' &&
            !el.closest('[inert], [aria-hidden="true"]') &&
            // Kanvas peta sendiri bisa difokus (geser dengan papan ketik), bukan tombol.
            !el.classList.contains('maplibregl-canvas') &&
            box.top < limit
          );
        })
        .map((el) => {
          const label = el.getAttribute('aria-label') ?? el.textContent?.trim() ?? el.tagName;
          return `${label} @ ${Math.round(el.getBoundingClientRect().top)}`;
        });
    },
    (HEIGHT * 2) / 3 - 1,
  );
}

test.describe('T-563 Mode aksesibilitas Info Point', () => {
  test('TC-DEV-05: kontrol di sepertiga bawah layar potret, kontras tinggi dan huruf besar, normal lagi saat idle', async ({
    browser,
    superAdmin,
    fullVenue,
  }) => {
    test.setTimeout(150_000);
    const venueId = fullVenue.venueId as Venue['id'];
    const infoPointId = fullVenue.ids.lobbyInfoPoint;
    sql(`update public.info_points set idle_seconds = 15, default_language = 'id'
         where id = '${infoPointId}'`);
    await superAdmin.publications.publish(venueId);
    const code = sql(`select code from public.info_points where id = '${infoPointId}'`);

    const page = await browser.newPage({
      viewport: { width: 1080, height: HEIGHT },
      hasTouch: true,
    });
    await page.goto(`${env.visitorUrl}/ip/${code}?venue=${venueId}`);
    await expect(page.getByTestId('venue-map')).toHaveAttribute('data-ready', 'true', {
      timeout: 30_000,
    });
    const html = page.locator('html');
    const toggle = page.getByRole('button', { name: 'Mode aksesibilitas' });

    // Tombolnya sendiri sudah terjangkau sebelum mode aktif.
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
    const before = await toggle.boundingBox();
    expect(before?.y ?? 0).toBeGreaterThanOrEqual((HEIGHT * 2) / 3);
    expect(await html.evaluate((el) => getComputedStyle(el).fontSize)).toBe('20px');
    await page.screenshot({ path: shot('01-normal') });

    // Lantai yang dipilih tetap setelah mode berganti: peta tidak dipasang ulang.
    const map = page.getByTestId('venue-map');
    await page.getByRole('group', { name: 'Lantai' }).getByRole('button', { name: 'L1' }).click();
    const floor = await map.getAttribute('data-floor-id');

    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    await expect(map).toHaveAttribute('data-floor-id', floor ?? '');
    await page.getByRole('group', { name: 'Lantai' }).getByRole('button', { name: 'GF' }).click();
    await expect(html).toHaveAttribute('data-a11y', 'on');
    expect(await html.evaluate((el) => getComputedStyle(el).fontSize)).toBe('24px');
    expect(await html.evaluate((el) => getComputedStyle(el).color)).toBe('rgb(0, 0, 0)');
    await expect(page.getByRole('group', { name: 'Lantai' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Perbesar' })).toBeVisible();
    await expect(page.getByLabel('Gedung', { exact: true })).toBeVisible();
    expect(await controlsAboveBottomThird(page)).toEqual([]);
    await page.screenshot({ path: shot('02-aksesibilitas-aktif') });

    // Cari lewat keyboard layar: keyboard dan hasil tetap di sepertiga bawah.
    await page.getByRole('searchbox').click();
    const keyboard = page.getByRole('group', { name: 'Keyboard di layar' });
    for (const letter of 'RADIO') {
      await keyboard.getByRole('button', { name: letter, exact: true }).click();
    }
    expect(await controlsAboveBottomThird(page)).toEqual([]);
    await page.screenshot({ path: shot('03-keyboard') });
    await keyboard.getByRole('button', { name: 'Cari' }).click();
    await expect(page.locator('article')).toContainText('Radiologi');
    await page.getByRole('button', { name: 'Rute ke sini' }).click();
    await expect(page.getByRole('region', { name: 'Rute' })).toBeVisible();
    expect(await controlsAboveBottomThird(page)).toEqual([]);
    await page.screenshot({ path: shot('04-rute') });

    // Idle: kembali ke tampilan normal untuk pengunjung berikutnya.
    await expect(html).not.toHaveAttribute('data-a11y', 'on', { timeout: 25_000 });
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
    expect(await html.evaluate((el) => getComputedStyle(el).fontSize)).toBe('20px');
    await page.screenshot({ path: shot('05-normal-setelah-idle') });
    await page.close();
  });
});
