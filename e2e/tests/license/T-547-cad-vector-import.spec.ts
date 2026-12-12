import { fileURLToPath } from 'node:url';
import { expect, TEST_CENTER, test } from '../../fixtures';
import { AdminShell } from '../../pages/admin-shell';
import { EditorPage } from '../../pages/editor-page';
import { currentLicenseId, devLicenseFile, restoreLicense } from '../../support/license';

const shot = (name: string) => `evidence/T-547/${name}.png`;
// Denah 40 × 20 m dalam milimeter: keliling dan sekat di layer DINDING membentuk 5 ruang di
// bawah dan 1 ruang memanjang di atas; ruang tidak digambar sebagai poligon.
const DXF = fileURLToPath(new URL('../../files/denah-contoh.dxf', import.meta.url));
const ROOMS = 6;
const WALLS = 6;
const cadUrl = (process.env.VITE_CAD_CONVERTER_URL ?? '').replace(/\/+$/, '');

/** Persegi 40 × 20 m di tengah gedung uji (sudut kiri atas, kanan atas, kanan bawah, kiri bawah). */
function planCorners(): [number, number][] {
  const mPerDegLat = 111_195.08;
  const mPerDegLng = mPerDegLat * Math.cos((TEST_CENTER[1] * Math.PI) / 180);
  const halfW = 20 / mPerDegLng;
  const halfH = 10 / mPerDegLat;
  const [x, y] = TEST_CENTER;
  return [
    [x - halfW, y + halfH],
    [x + halfW, y + halfH],
    [x + halfW, y - halfH],
    [x - halfW, y - halfH],
  ];
}

test.describe.configure({ mode: 'serial' });

test.describe('T-547 Import vektor CAD', () => {
  test.skip(!cadUrl, 'Layanan cad-converter belum diatur');
  let original = '';

  test.beforeAll(() => {
    original = currentLicenseId();
  });

  test.afterAll(() => {
    restoreLicense(original);
  });

  test('TC-MPX-07 dinding dan ruang dari DXF denah aktif menjadi draft yang lolos validasi geometri', async ({
    page,
    loginAs,
    testVenue,
    superAdmin,
  }) => {
    test.setTimeout(120_000);
    const { venue, building, floor } = testVenue;
    await superAdmin.license.activateManual(
      await devLicenseFile({ features: ['3d', 'info_point', 'cad_import'] }),
    );
    await loginAs('admin');
    await new AdminShell(page).selectVenue(venue.name);

    // Denah DXF diunggah lewat Admin (raster dibuat di browser), layer bantu tidak dipakai.
    await page.goto('/venues');
    await page
      .getByRole('row', { name: new RegExp(building.name) })
      .getByRole('button', { name: 'Lantai' })
      .click();
    await page
      .getByRole('row', { name: new RegExp(floor.name) })
      .getByRole('button', { name: 'Denah' })
      .click();
    await page.getByRole('button', { name: 'Unggah denah' }).click();
    await page.getByLabel('Berkas denah').setInputFiles(DXF);
    const layers = page.getByRole('group', { name: 'Layer DXF' });
    await expect(layers.getByRole('checkbox')).toHaveCount(5);
    await layers.getByLabel('GRID').uncheck();
    await layers.getByLabel('FURNITUR').uncheck();
    await layers.getByLabel('TEKS').uncheck();
    await expect(page.getByText(/Lebar gambar 40 m menjadi skala awal/)).toBeVisible({
      timeout: 20_000,
    });
    await page.getByRole('button', { name: 'Jadikan denah aktif' }).click();
    await expect(page.getByText(/dxf · 2 layer/i)).toBeVisible();
    const [plan] = await superAdmin.floorPlans.list(floor.id);
    if (!plan) throw new Error('Denah DXF tidak tersimpan.');
    await superAdmin.floorPlans.savePlacement(plan.id, { corners: planCorners(), opacity: 0.6 });

    const editor = new EditorPage(page);
    await editor.goto();
    await page.getByRole('button', { name: 'Scan denah', exact: true }).click();
    const panel = page.getByRole('region', { name: 'Scan denah' });
    await panel.getByRole('radio', { name: 'Vektor DXF' }).check();
    const walls = panel.getByRole('group', { name: 'Layer dinding' });
    await expect(walls.getByRole('checkbox', { name: /DINDING/ })).toBeChecked({
      timeout: 20_000,
    });
    await expect(walls.getByRole('checkbox', { name: /GRID/ })).not.toBeChecked();
    await page.screenshot({ path: shot('01-pilih-layer') });

    await panel.getByRole('button', { name: 'Ambil vektor' }).click();
    await expect(panel.getByRole('status')).toContainText(
      `${ROOMS} ruang dan ${WALLS} dinding terdeteksi`,
      { timeout: 30_000 },
    );
    const results = panel.getByRole('list', { name: 'Hasil scan' });
    // Vektor DXF tepat (keyakinan tinggi), jadi semua dipilih otomatis.
    await expect(results.getByRole('checkbox', { checked: true })).toHaveCount(ROOMS + WALLS);
    await page.screenshot({ path: shot('02-pratinjau-vektor') });

    await panel.getByRole('button', { name: `Impor ${ROOMS + WALLS} sebagai draft` }).click();
    await expect(page.getByText(`${ROOMS + WALLS} fitur diimpor sebagai draft.`)).toBeVisible();
    await expect(editor.saveStatus('Tersimpan')).toBeVisible({ timeout: 20_000 });
    await page.getByRole('button', { name: 'Tutup scan denah' }).click();

    const { features } = await superAdmin.features.listByFloor(floor.id);
    const units = features.filter((f) => f.properties.kind === 'unit');
    expect(units).toHaveLength(ROOMS);
    expect(features.filter((f) => f.properties.kind === 'wall')).toHaveLength(WALLS);
    // Kode unit unik dan ruang tidak tumpang tindih: validasi geometri lantai bersih tanpa
    // perapian tambahan untuk denah ini.
    const codes = units.map((f) => f.properties.unitCode);
    expect(new Set(codes).size).toBe(ROOMS);
    await expect(page.getByText('Geometri valid')).toBeVisible();
    await page.screenshot({ path: shot('03-draft-lolos-validasi') });
  });
});
