import { EMPTY_OPENING_HOURS, FeatureIdSchema, type Venue } from '@indoor/domain';
import type { Page } from '@playwright/test';
import { env } from '../../../env';
import { expect, TEST_CENTER, test } from '../../../fixtures';
import { AdminShell } from '../../../pages/admin-shell';
import { EditorPage } from '../../../pages/editor-page';

const shot = (name: string) => `evidence/T-542/${name}.png`;

/** Label lokasi yang tergambar di Visitor setelah tabrakan dan rentang zoom (`data-labels`). */
async function renderedLabels(visitor: Page, venueId: string): Promise<string[]> {
  await visitor.goto(`/v/${venueId}`);
  const map = visitor.getByTestId('venue-map');
  await expect(map).toHaveAttribute('data-ready', 'true', { timeout: 30_000 });
  await expect(map).toHaveAttribute('data-camera', 'idle');
  await expect(map).toHaveAttribute('data-labels', /\S/);
  return ((await map.getAttribute('data-labels')) ?? '').split(' ');
}

async function choose(page: Page, editor: EditorPage, field: string, option: string) {
  await editor.properties.getByRole('combobox', { name: field }).click();
  await page.getByRole('option', { name: option }).click();
  await expect(editor.saveStatus('Tersimpan')).toBeVisible();
}

test.describe('T-542 Kontrol label', () => {
  test('TC-MPX-02 label prioritas tinggi tetap tampil saat bertabrakan; rentang zoom', async ({
    page,
    browser,
    loginAs,
    superAdmin,
    publishedVenue,
  }) => {
    const { venue } = publishedVenue;
    const vacantUnitId = FeatureIdSchema.parse(publishedVenue.vacantUnitId);
    const venueId = venue.id as Venue['id'];
    // Lokasi kedua di unit tetangga (±22 m) dengan nama panjang: pada zoom 17 kedua nama
    // bertabrakan sehingga hanya satu yang tergambar.
    const [type] = await superAdmin.categories.listTypes(venueId);
    if (!type) throw new Error('Venue uji tidak punya tipe lokasi.');
    const pharmacy = await superAdmin.locations.save(
      venueId,
      type.id,
      null,
      {
        code: 'FAR-01',
        name: 'Instalasi Farmasi Rawat Jalan Terpadu',
        description: '',
        categoryIds: [],
        unitIds: [vacantUnitId],
        primaryUnitId: vacantUnitId,
        customFields: {},
        status: 'active',
        openingDate: null,
        hours: EMPTY_OPENING_HOURS,
      },
      { keepPhotoPaths: [], newPhotos: [] },
    );
    await superAdmin.displaySettings.update(venueId, {
      defaultMode: '2d',
      camera: { center: [...TEST_CENTER], zoom: 17, pitch: 0, bearing: 0 },
    });
    await superAdmin.publications.publish(venueId);
    const locations = await superAdmin.locations.list(venueId);
    const radiology = locations.find((l) => l.code === 'RAD-01');
    if (!radiology) throw new Error('Lokasi Radiologi tidak ada.');

    const visitor = await browser.newPage({
      baseURL: env.visitorUrl,
      viewport: { width: 1280, height: 800 },
    });
    const before = await renderedLabels(visitor, venueId);
    const both: string[] = [radiology.id, pharmacy];
    expect(before.filter((id) => both.includes(id))).toHaveLength(1);
    const loser = both.find((id) => !before.includes(id));
    const winner = both.find((id) => before.includes(id));
    const loserCode = loser === radiology.id ? 'UJI-GF-001' : 'UJI-GF-002';
    await visitor.screenshot({ path: shot('01-sebelum-satu-label') });

    // Label yang kalah diberi prioritas tinggi lewat panel Properti Editor Peta.
    await loginAs('editor');
    await new AdminShell(page).selectVenue(venue.name);
    const editor = new EditorPage(page);
    await editor.goto();
    await editor.selectFromList('GF', loserCode);
    await expect(editor.properties.getByText('Label di peta')).toBeVisible();
    await choose(page, editor, 'Prioritas', 'Tinggi: tetap tampil saat bertabrakan');
    await page.screenshot({ path: shot('02-prioritas-tinggi') });

    // Rentang terbalik ditolak dengan pesan, tidak disimpan.
    await choose(page, editor, 'Hilang mulai', 'Zoom 16');
    await expect(editor.properties.getByRole('alert')).toBeHidden();
    await editor.properties.getByRole('combobox', { name: 'Tampil mulai' }).click();
    await page.getByRole('option', { name: 'Zoom 18' }).click();
    await expect(editor.properties.getByRole('alert')).toHaveText(
      'Zoom awal harus lebih kecil dari zoom akhir.',
    );
    await choose(page, editor, 'Hilang mulai', 'Tidak pernah');

    await superAdmin.publications.publish(venueId);
    const high = await renderedLabels(visitor, venueId);
    expect(high).toContain(loser);
    expect(high).not.toContain(winner);
    await visitor.screenshot({ path: shot('03-prioritas-tinggi-menang') });

    // Rentang zoom: label prioritas tinggi baru tampil mulai zoom 19, jadi di zoom 17 hilang
    // dan label lain tergambar lagi.
    await choose(page, editor, 'Tampil mulai', 'Zoom 19');
    await superAdmin.publications.publish(venueId);
    const ranged = await renderedLabels(visitor, venueId);
    expect(ranged).not.toContain(loser);
    expect(ranged).toContain(winner);
    await visitor.screenshot({ path: shot('04-di-luar-rentang-zoom') });
    await visitor.close();
  });
});
