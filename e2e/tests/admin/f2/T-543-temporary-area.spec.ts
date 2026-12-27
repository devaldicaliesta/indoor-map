import type { Venue } from '@indoor/domain';
import { env } from '../../../env';
import { expect, TEST_CENTER, test } from '../../../fixtures';
import { AdminShell } from '../../../pages/admin-shell';
import { EditorPage } from '../../../pages/editor-page';

const shot = (name: string) => `evidence/T-543/${name}.png`;

/** Tanggal besok di WIB (YYYY-MM-DD); jam palsu Visitor diletakkan di sekitarnya. */
function tomorrowWib(): string {
  return new Date(Date.now() + 31 * 3600_000).toISOString().slice(0, 10);
}

test.describe('T-543 Area temporer', () => {
  test('TC-MPX-03 booth tampil dan hilang sesuai jadwal tanpa publish ulang (jam palsu)', async ({
    page,
    browser,
    loginAs,
    superAdmin,
    publishedVenue,
  }) => {
    test.setTimeout(240_000);
    const { venue } = publishedVenue;
    const venueId = venue.id as Venue['id'];
    const day = tomorrowWib();
    const radiology = (await superAdmin.locations.list(venueId)).find((l) => l.code === 'RAD-01');
    if (!radiology) throw new Error('Lokasi Radiologi tidak ada.');

    await loginAs('editor');
    await new AdminShell(page).selectVenue(venue.name);
    const editor = new EditorPage(page);
    await editor.goto();
    await editor.selectFromList('GF', 'UJI-GF-001');
    const from = editor.properties.getByLabel('Mulai', { exact: true });
    const until = editor.properties.getByLabel('Selesai', { exact: true });

    // Selesai sebelum mulai ditolak dan tidak disimpan.
    await from.fill(`${day}T10:00`);
    await until.fill(`${day}T09:00`);
    await until.blur();
    await expect(editor.properties.getByRole('alert')).toHaveText(
      'Waktu selesai harus setelah waktu mulai.',
    );
    await until.fill(`${day}T12:00`);
    await until.blur();
    await expect(editor.properties.getByRole('alert')).toBeHidden();
    await expect(editor.saveStatus('Tersimpan')).toBeVisible();
    await expect(editor.properties.getByText('Jam Asia/Jakarta.', { exact: false })).toBeVisible();
    await page.screenshot({ path: shot('01-jadwal-booth') });

    const unit = (await superAdmin.features.listByVenue(venueId)).features.find(
      (f) => f.properties.unitCode === 'UJI-GF-001',
    );
    expect(unit?.properties).toMatchObject({
      activeFrom: new Date(`${day}T10:00:00+07:00`).toISOString(),
      activeUntil: new Date(`${day}T12:00:00+07:00`).toISOString(),
    });

    // Satu kali publish; setelah itu hanya jam Visitor yang berubah.
    await superAdmin.displaySettings.update(venueId, {
      defaultMode: '2d',
      camera: { center: [...TEST_CENTER], zoom: 19, pitch: 0, bearing: 0 },
    });
    await superAdmin.publications.publish(venueId);
    await page.goto('about:blank');

    const visitor = await browser.newPage({
      baseURL: env.visitorUrl,
      viewport: { width: 1280, height: 800 },
    });
    await visitor.clock.setFixedTime(new Date(`${day}T09:59:00+07:00`));
    await visitor.goto(`/v/${venueId}`);
    const map = visitor.getByTestId('venue-map');
    await expect(map).toHaveAttribute('data-ready', 'true', { timeout: 30_000 });
    await expect(map).toHaveAttribute('data-camera', 'idle');
    await expect(map).toHaveAttribute('data-labels');
    await expect(map).not.toHaveAttribute('data-labels', new RegExp(radiology.id));
    await visitor.screenshot({ path: shot('02-sebelum-jadwal') });

    // Jam Visitor diperiksa tiap menit: booth muncul tanpa muat ulang dan tanpa publish.
    await visitor.clock.setFixedTime(new Date(`${day}T10:01:00+07:00`));
    await expect(map).toHaveAttribute('data-labels', new RegExp(radiology.id), {
      timeout: 90_000,
    });
    await visitor.screenshot({ path: shot('03-selama-jadwal') });

    await visitor.clock.setFixedTime(new Date(`${day}T12:00:00+07:00`));
    await expect(map).not.toHaveAttribute('data-labels', new RegExp(radiology.id), {
      timeout: 90_000,
    });
    await visitor.screenshot({ path: shot('04-setelah-jadwal') });
    await visitor.close();
  });
});
