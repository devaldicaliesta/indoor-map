import type { Venue } from '@indoor/domain';
import { env } from '../../../env';
import { expect, test } from '../../../fixtures';
import { sql } from '../../../support/license';

const shot = (name: string) => `evidence/T-561a/${name}.png`;

test.describe('T-561a Pairing dan heartbeat perangkat Info Point', () => {
  test('TC-DEV-01: venue wajib pairing meminta kode; kode sah membuka Info Point, heartbeat tercatat, reload dan cabut sampai ke perangkat', async ({
    browser,
    fullVenue,
    superAdmin,
  }) => {
    test.setTimeout(180_000);
    const venueId = fullVenue.venueId as Venue['id'];
    const infoPointId = fullVenue.ids.lobbyInfoPoint;
    await superAdmin.publications.publish(venueId);
    const code = sql(`select code from public.info_points where id = '${infoPointId}'`);
    sql(
      `update public.venues set info_point_pairing_required = true where id = '${venueId}';` +
        `update public.info_points set default_language = 'id' where id = '${infoPointId}';`,
    );

    const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, hasTouch: true });
    const map = page.getByTestId('venue-map');
    const pairing = page.getByRole('form', { name: 'Pairing perangkat' });
    await page.goto(`${env.visitorUrl}/ip/${code}?venue=${venueId}`);
    await expect(pairing).toBeVisible({ timeout: 30_000 });
    await expect(map).toHaveCount(0);
    await page.screenshot({ path: shot('01-layar-pairing') });

    // Kode salah ditolak dengan pesan.
    await pairing.getByLabel('Kode pairing').fill('ABCD-EFGH');
    await pairing.getByLabel('Kode pairing').press('Enter');
    await expect(pairing.getByRole('alert')).toHaveText(
      'Kode pairing salah atau sudah kedaluwarsa. Minta kode baru di Admin.',
    );
    await page.screenshot({ path: shot('02-kode-salah') });

    // Kode dari Admin diketik lewat keyboard layar.
    const { code: pairingCode } = await superAdmin.infoPoints.createPairingCode(infoPointId);
    await pairing.getByLabel('Kode pairing').fill('');
    const keyboard = pairing.getByRole('group', { name: 'Keyboard di layar' });
    for (const char of pairingCode) {
      await keyboard.getByRole('button', { name: char, exact: true }).click();
    }
    await keyboard.getByRole('button', { name: 'Pasangkan' }).click();
    await expect(map).toHaveAttribute('data-ready', 'true', { timeout: 30_000 });
    await expect(page.locator('[data-info-point-code]')).toHaveAttribute(
      'data-info-point-code',
      code,
    );
    await page.screenshot({ path: shot('03-info-point-terbuka') });

    // Heartbeat mencatat waktu aktif dan versi peta.
    const status = () =>
      sql(
        `select (paired_at is not null)::text || '|' || coalesce(loaded_version::text, '') from public.info_points where id = '${infoPointId}'`,
      );
    await expect.poll(status, { timeout: 45_000 }).toMatch(/^true\|\d+$/);

    // Muat ulang dari halaman tetap terbuka tanpa kode lagi (token tersimpan di perangkat).
    await page.reload();
    await expect(map).toHaveAttribute('data-ready', 'true', { timeout: 30_000 });
    await expect(pairing).toHaveCount(0);

    // Reload jarak jauh: perangkat memuat ulang pada heartbeat berikutnya (≤ 30 detik).
    await page.evaluate(() => {
      (window as unknown as { beforeReload?: boolean }).beforeReload = true;
    });
    await superAdmin.infoPoints.requestReload(venueId, infoPointId);
    await expect
      .poll(
        () =>
          page
            .evaluate(() => (window as unknown as { beforeReload?: boolean }).beforeReload ?? false)
            .catch(() => true),
        { timeout: 45_000 },
      )
      .toBe(false);
    await expect(map).toHaveAttribute('data-ready', 'true', { timeout: 30_000 });

    // Dicabut: heartbeat berikutnya mengembalikan layar pairing.
    await superAdmin.infoPoints.revokeDevice(infoPointId);
    await expect(pairing).toBeVisible({ timeout: 45_000 });
    await page.screenshot({ path: shot('04-dicabut-kembali-pairing') });
    await page.close();
  });
});
