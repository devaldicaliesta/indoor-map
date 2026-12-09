import { env } from '../../../env';
import { expect, test } from '../../../fixtures';
import { enableAutoTours, TourPopover } from '../../../support/tour';

const shot = (name: string) => `evidence/T-599/${name}.png`;

test.describe('T-599b Tur beranda Visitor', () => {
  test('beranda HP berbahasa Inggris: tur mulai sendiri sekali, tidak muncul lagi, diulang lewat tombol', async ({
    browser,
  }) => {
    const context = await browser.newContext({
      baseURL: env.visitorUrl,
      viewport: { width: 360, height: 740 },
      isMobile: true,
      hasTouch: true,
      locale: 'en-US',
      reducedMotion: 'reduce',
    });
    await enableAutoTours(context);
    const page = await context.newPage();
    const tour = new TourPopover(page);
    await page.goto('/');
    await expect(tour.title).toHaveText('Welcome to PanduArah');
    await expect(tour.progress).toHaveText('1 of 4');
    await page.screenshot({ path: shot('b-visitor-beranda-mulai') });
    await tour.next.click();
    await expect(tour.title).toHaveText('Open a venue map');
    await page.screenshot({ path: shot('b-visitor-beranda-qr') });
    await page.keyboard.press('Escape');
    await expect(tour.root).toHaveCount(0);

    await page.reload();
    await expect(page.getByRole('heading', { name: 'Open a venue map' })).toBeVisible();
    await page.waitForTimeout(1_500);
    await expect(tour.root).toHaveCount(0);

    await page.getByRole('button', { name: 'How to use the map' }).click();
    expect(await tour.walkTitles()).toEqual([
      'Welcome to PanduArah',
      'Open a venue map',
      'Language',
      'Replay the tour',
    ]);
    await context.close();
  });
});
