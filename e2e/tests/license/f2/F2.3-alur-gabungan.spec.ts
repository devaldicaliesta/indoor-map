import { readFileSync } from 'node:fs';
import type { DataClient, FloorFeature } from '@indoor/data';
import {
  distanceM,
  EMPTY_OPENING_HOURS,
  type FeatureId,
  FeatureIdSchema,
  type FloorId,
  type Position,
  type VenueId,
} from '@indoor/domain';
import type { Browser, Page } from '@playwright/test';
import { ACCOUNTS } from '../../../accounts';
import { env } from '../../../env';
import { expect, test } from '../../../fixtures';
import { AdminShell } from '../../../pages/admin-shell';
import { EditorPage } from '../../../pages/editor-page';
import { VisitorPage } from '../../../pages/visitor-page';
import { at, ring, unitsOn } from '../../../support/editor-draw';
import { currentLicenseId, devLicenseFile, restoreLicense, sql } from '../../../support/license';
import { signInAs } from '../../../support/mfa';
import { pdfText } from '../../../support/pdf-text';
import { venueLocal } from '../../../support/publish-schedule';
import { SCAN_PLAN, scanPlanCorners, scanPlanPoint } from '../../../support/scan-plan';

const evidence = (name: string) => `evidence/F2.3/${name}`;
const EVENT = 'Seminar Jantung';
const FACILITY = 'Apotek Rawat Jalan';
const CORRIDOR_Y = 575;
const WEST_END = 160;
/** Pintu di denah uji (piksel) dan titik di dalam ruangnya. */
const DOORS = [
  ...[300, 700, 1100, 1500].map((x) => ({ x, y: 500, inside: 300 })),
  ...[375, 925, 1450].map((x) => ({ x, y: 650, inside: 875 })),
];
const RADIOLOGY_DOOR = 3;

async function capture(page: Page, name: string) {
  await expect(page.locator('[data-slot="skeleton"]')).toHaveCount(0);
  await page.screenshot({ path: evidence(`${name}.png`), animations: 'disabled' });
}

/** Unit persegi hasil scan yang memuat titik piksel denah itu. */
function unitAt(units: FloorFeature[], x: number, y: number): FeatureId {
  const [lng, lat] = scanPlanPoint(x, y);
  const unit = units.find((candidate) => {
    const lngs = ring(candidate).map((p) => p[0] ?? 0);
    const lats = ring(candidate).map((p) => p[1] ?? 0);
    return (
      Math.min(...lngs) < lng &&
      lng < Math.max(...lngs) &&
      Math.min(...lats) < lat &&
      lat < Math.max(...lats)
    );
  });
  if (!unit) throw new Error(`tidak ada ruang hasil scan di piksel ${x},${y}`);
  return FeatureIdSchema.parse(unit.properties.id);
}

/**
 * Jalur di tengah koridor dengan titik masuk di setiap pintu dan di fasilitas; ujung barat milik
 * koridor. Mengembalikan node ujung barat.
 */
async function linkRooms(
  data: DataClient,
  venueId: VenueId,
  floorId: FloorId,
  units: FloorFeature[],
  facility: FloorFeature | undefined,
) {
  if (facility?.geometry.type !== 'Point') throw new Error('fasilitas belum tersimpan');
  const node = (coordinates: Position, featureId: FeatureId | null) => ({
    id: crypto.randomUUID(),
    floorId,
    coordinates,
    role: featureId ? ('entrance' as const) : ('path' as const),
    featureId,
  });
  type Node = ReturnType<typeof node>;
  const edge = (from: Node, to: Node) => ({
    id: crypto.randomUUID(),
    floorId,
    from: from.id,
    to: to.id,
    lengthM: distanceM(from.coordinates, to.coordinates),
    accessible: true,
  });
  const west = node(scanPlanPoint(WEST_END, CORRIDOR_Y), unitAt(units, 900, CORRIDOR_Y));
  const doors = [...DOORS]
    .sort((a, b) => a.x - b.x)
    .map(({ x, y, inside }) => ({
      entrance: node(scanPlanPoint(x, y), unitAt(units, x, inside)),
      path: node(scanPlanPoint(x, CORRIDOR_Y), null),
    }));
  const line = [west, ...doors.map(({ path }) => path)];
  const spot = node(facility.geometry.coordinates, FeatureIdSchema.parse(facility.properties.id));
  await data.navGraph.apply(venueId, {
    saveNodes: [west, spot, ...doors.flatMap(({ entrance, path }) => [entrance, path])],
    removeNodeIds: [],
    saveEdges: [
      ...line.slice(1).map((to, i) => edge(line[i] ?? west, to)),
      ...doors.map(({ entrance, path }) => edge(path, entrance)),
      edge(west, spot),
    ],
    removeEdgeIds: [],
  });
  return west.id;
}

async function placePoint(page: Page, editor: EditorPage, kind: string, dx: number, dy: number) {
  await editor.tool('Titik').click();
  await page
    .getByRole('radiogroup', { name: 'Jenis fitur yang digambar' })
    .getByRole('radio', { name: kind })
    .click();
  if (kind === 'Fasilitas') {
    await page.getByRole('combobox', { name: 'Jenis fasilitas' }).click();
    await page.getByRole('option', { name: FACILITY }).click();
    await expect(page.getByRole('listbox')).toBeHidden();
  }
  const point = await at(editor, dx, dy);
  await page.mouse.click(point.x, point.y);
  await expect(editor.saveStatus('Tersimpan')).toBeVisible();
  return point;
}

async function phone(browser: Browser) {
  const context = await browser.newContext({
    baseURL: env.visitorUrl,
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  return new VisitorPage(await context.newPage());
}

async function acceptPrivacyNotice(page: Page) {
  const notice = page.getByRole('region', { name: 'Pemberitahuan privasi' });
  await notice.getByRole('button', { name: 'Oke' }).click();
}

const routeEvents = (venueId: VenueId) =>
  sql(
    `select count(*) from public.analytics_events where venue_id = '${venueId}' and kind = 'route'`,
  );

async function routeSummary(page: Page) {
  const route = page.getByRole('region', { name: 'Rute' });
  await expect(route.getByTestId('route-duration')).toHaveText(/^± \d+ menit$/);
  return [
    await route.getByTestId('route-distance').textContent(),
    await route.getByTestId('route-duration').textContent(),
  ];
}

// Lisensi dan analitik berlaku untuk seluruh instalasi, jadi spec ini ikut proyek serial `license`.
test.describe('F2.3 alur gabungan', () => {
  test.skip(!process.env.VITE_CAD_CONVERTER_URL, 'Layanan cad-converter belum diatur');
  let license = '';
  test.beforeAll(() => {
    license = currentLicenseId();
  });
  test.afterAll(() => {
    restoreLicense(license);
    sql('update public.system_settings set analytics_enabled = false');
  });

  test('scan denah, ikon, objek 3D, event, rute, analitik, papan QR', async ({
    page,
    browser,
    loginAs,
    superAdmin,
    testVenue,
  }) => {
    test.setTimeout(240_000);
    const { venue, floor } = testVenue;
    await superAdmin.license.activateManual(
      await devLicenseFile({ features: ['3d', 'info_point', 'cad_import', 'events'] }),
    );
    sql('update public.system_settings set analytics_enabled = true');
    const { publicVisitorUrl } = await superAdmin.systemSettings.get();
    await superAdmin.systemSettings.update({ publicVisitorUrl: env.visitorUrl });

    try {
      await loginAs('admin');
      await new AdminShell(page).selectVenue(venue.name);
      await test.step('Admin mengunggah denah', async () => {
        await page.goto('/venues');
        await page
          .getByRole('row')
          .filter({ hasText: 'UJI' })
          .getByRole('button', { name: 'Lantai' })
          .click();
        await page
          .getByRole('row')
          .filter({ hasText: 'GF' })
          .getByRole('button', { name: 'Denah' })
          .click();
        const dialog = page.getByRole('dialog', { name: 'Denah lantai GF' });
        await dialog.getByRole('button', { name: 'Unggah denah' }).click();
        await dialog.getByLabel('Berkas denah').setInputFiles({
          name: 'denah-gf.png',
          mimeType: 'image/png',
          buffer: readFileSync(SCAN_PLAN),
        });
        await dialog.getByRole('button', { name: 'Jadikan denah aktif' }).click();
        await expect(page.getByText('Denah lantai GF diperbarui')).toBeVisible();
        // Posisi persis agar letak pintu diketahui; layar georeferensi diuji di T-105.
        const [plan] = await superAdmin.floorPlans.list(floor.id);
        if (!plan) throw new Error('denah belum tersimpan');
        await superAdmin.floorPlans.savePlacement(plan.id, {
          corners: scanPlanCorners(),
          opacity: 0.6,
        });
      });

      await test.step('Admin membuat jenis fasilitas dengan ikon pustaka', async () => {
        await page.goto('/settings');
        await page.getByRole('button', { name: 'Tambah jenis' }).first().click();
        const dialog = page.getByRole('dialog', { name: 'Tambah jenis fasilitas' });
        await dialog.getByRole('searchbox', { name: 'Cari ikon' }).fill('obat');
        await dialog.getByRole('radio', { name: 'Apotek', exact: true }).check();
        await dialog.getByLabel('Nama').fill(FACILITY);
        await dialog.getByRole('button', { name: 'Tambah jenis' }).click();
        await expect(dialog).toBeHidden();
      });

      await test.step('Editor: scan, impor ruang, fasilitas, objek 3D', async () => {
        const drafting = await signInAs(browser, {
          email: ACCOUNTS.editor.email,
          fullName: ACCOUNTS.editor.name,
          password: env.password,
        });
        await new AdminShell(drafting).selectVenue(venue.name);
        const editor = new EditorPage(drafting);
        await editor.goto();
        await drafting.getByRole('button', { name: 'Scan denah', exact: true }).click();
        const panel = drafting.getByRole('region', { name: 'Scan denah' });
        await panel.getByRole('button', { name: 'Scan', exact: true }).click();
        await expect(panel.getByRole('status')).toContainText('8 ruang dan', { timeout: 30_000 });
        await capture(drafting, '01-hasil-scan');
        await panel.getByRole('button', { name: /^Impor \d+ sebagai draft$/ }).click();
        await expect(drafting.getByText(/\d+ fitur diimpor sebagai draft\./)).toBeVisible();
        await expect(editor.saveStatus('Tersimpan')).toBeVisible({ timeout: 20_000 });
        await expect.poll(async () => (await unitsOn(superAdmin, floor.id)).length).toBe(8);
        await drafting.getByRole('button', { name: 'Tutup scan denah' }).click();

        await placePoint(drafting, editor, 'Fasilitas', -120, 0);
        const bench = await placePoint(drafting, editor, 'Objek 3D', 60, 0);
        await editor.tool('Pilih').click();
        await drafting.mouse.click(bench.x, bench.y);
        await drafting.locator('#feature-model').click();
        await drafting.getByRole('option', { name: 'Bangku', exact: true }).click();
        await expect(editor.saveStatus('Tersimpan')).toBeVisible();
        await capture(drafting, '02-ruang-ikon-objek');
        await drafting
          .getByRole('navigation', { name: 'Menu utama' })
          .getByRole('link', { name: 'Lokasi' })
          .click();
        await expect
          .poll(() => sql(`select count(*) from public.edit_locks where floor_id = '${floor.id}'`))
          .toBe('0');
        await drafting.context().close();
      });

      await test.step('Jalur, lokasi, dan titik asal', async () => {
        const units = await unitsOn(superAdmin, floor.id);
        const { features } = await superAdmin.features.listByFloor(floor.id);
        const facility = features.find((f) => f.properties.kind === 'facility');
        const westNode = await linkRooms(superAdmin, venue.id, floor.id, units, facility);
        const [type] = await superAdmin.categories.listTypes(venue.id);
        if (!type) throw new Error('venue uji tanpa tipe lokasi');
        const door = DOORS[RADIOLOGY_DOOR];
        for (const [name, code, unitId] of [
          ['Radiologi', 'RAD-01', unitAt(units, door?.x ?? 0, door?.inside ?? 0)],
          ['Lobi Barat', 'LOB-01', unitAt(units, 900, CORRIDOR_Y)],
        ] as const) {
          await superAdmin.locations.save(
            venue.id,
            type.id,
            null,
            {
              code,
              name,
              description: '',
              categoryIds: [],
              unitIds: [unitId],
              primaryUnitId: unitId,
              customFields: {},
              status: 'active',
              openingDate: null,
              hours: EMPTY_OPENING_HOURS,
            },
            { keepPhotoPaths: [], newPhotos: [] },
          );
        }
        await superAdmin.originPoints.create(venue.id, {
          floorId: floor.id,
          name: 'Pintu Barat',
          coordinates: scanPlanPoint(WEST_END, CORRIDOR_Y),
          headingDeg: 90,
          nodeId: westNode,
        });
      });

      await test.step('Admin membuat event di Radiologi, lalu publish', async () => {
        await page.goto('/events');
        await page.getByRole('button', { name: 'Tambah event' }).click();
        const dialog = page.getByRole('dialog', { name: 'Event baru' });
        await dialog.getByLabel('Judul (Indonesia)').fill(EVENT);
        await dialog.getByLabel('Mulai').fill(venueLocal(-60, venue.timezone));
        await dialog.getByLabel('Selesai').fill(venueLocal(120, venue.timezone));
        await dialog.getByLabel('Status').click();
        await page.getByRole('option', { name: 'Aktif' }).click();
        await dialog.getByLabel('Cari lokasi').fill('radio');
        await dialog.getByLabel('Tautkan Radiologi').check();
        await dialog.getByRole('button', { name: 'Simpan event' }).click();
        await expect(page.getByText('Event disimpan')).toBeVisible();

        await page.goto('/publish');
        await page.getByRole('button', { name: 'Validasi', exact: true }).click();
        await expect(page.getByText(/^Lolos validasi/)).toBeVisible();
        await page.getByRole('button', { name: 'Terbitkan', exact: true }).click();
        const release = page.getByRole('dialog');
        await release.getByRole('button', { name: 'Terbitkan' }).click();
        await expect(release).toBeHidden({ timeout: 30_000 });
        await expect
          .poll(async () => (await superAdmin.snapshots.latest(venue.id))?.locations.length, {
            timeout: 30_000,
          })
          .toBe(2);
      });

      let fromEvent: (string | null)[] = [];
      await test.step('Visitor: event tampil, rute dengan estimasi waktu, objek 3D', async () => {
        const visitor = await phone(browser);
        await visitor.goto(venue.id);
        await acceptPrivacyNotice(visitor.page);
        await visitor.chip('Event & Promo (1)').click();
        await visitor.page.getByRole('button', { name: EVENT }).click();
        const detail = visitor.page.getByRole('article', { name: EVENT });
        await capture(visitor.page, '03-visitor-event');
        await detail.getByRole('button', { name: 'Rute ke sini' }).click();
        await expect(visitor.page.getByText('Anda sedang di mana?')).toBeVisible();
        await visitor.search.fill('Lobi');
        await visitor.results.filter({ hasText: 'Lobi Barat' }).first().click();
        await visitor.profile.getByRole('button', { name: 'Saya di sini' }).click();
        fromEvent = await routeSummary(visitor.page);
        await visitor.page.getByRole('button', { name: '3D', exact: true }).click();
        await expect(visitor.map).toHaveAttribute('data-models', '1', { timeout: 30_000 });
        await expect(visitor.map).toHaveAttribute('data-camera', 'idle');
        await capture(visitor.page, '04-visitor-rute-3d');
        await expect.poll(() => routeEvents(venue.id), { timeout: 30_000 }).toBe('1');
        await visitor.page.context().close();
      });

      let printedUrl = '';
      await test.step('Papan QR titik asal dicetak', async () => {
        await page.goto('/origin-points');
        await page
          .getByRole('row')
          .filter({ hasText: 'Pintu Barat' })
          .getByRole('button', { name: 'Papan' })
          .click();
        const dialog = page.getByRole('dialog', { name: 'Cetak papan “Pintu Barat”' });
        await expect(dialog.getByRole('button', { name: 'Buat PDF' })).toBeEnabled();
        await capture(page, '05-cetak-papan');
        const [download] = await Promise.all([
          page.waitForEvent('download'),
          dialog.getByRole('button', { name: 'Buat PDF' }).click(),
        ]);
        await download.saveAs(evidence('06-papan-pintu-barat.pdf'));
        const [board] = await pdfText(evidence('06-papan-pintu-barat.pdf'));
        expect(board?.strings).toEqual(expect.arrayContaining(['Anda di sini', 'Radiologi']));
        printedUrl = board?.strings.find((text) => text.includes('?o=')) ?? '';
        expect(printedUrl).not.toBe('');
      });

      await test.step('Alamat QR di papan membuka rute yang sama', async () => {
        const visitor = await phone(browser);
        await visitor.page.goto(`${new URL(env.visitorUrl).protocol}//${printedUrl}`);
        await expect(visitor.map).toHaveAttribute('data-ready', 'true', { timeout: 30_000 });
        await acceptPrivacyNotice(visitor.page);
        await expect(visitor.page.getByText('Pintu Barat', { exact: true })).toBeVisible();
        await visitor.search.fill('Radiologi');
        // Pencarian dicatat setelah pengunjung berhenti mengetik.
        await visitor.page.waitForTimeout(1_600);
        await visitor.results.filter({ hasText: 'Radiologi' }).first().click();
        await visitor.profile.getByRole('button', { name: 'Rute ke sini' }).click();
        expect(await routeSummary(visitor.page)).toEqual(fromEvent);
        await capture(visitor.page, '07-visitor-dari-qr');
        await expect
          .poll(
            () =>
              sql(`select string_agg(distinct kind::text, ',' order by kind::text)
                   from public.analytics_events
                   where venue_id = '${venue.id}' and kind in ('route', 'search')`),
            { timeout: 30_000 },
          )
          .toBe('route,search');
        await expect.poll(() => routeEvents(venue.id), { timeout: 30_000 }).toBe('2');
        await visitor.page.context().close();
      });

      await test.step('Dasbor analitik mencatat pencarian, rute, dan pindaian QR', async () => {
        await page.goto('/analytics');
        for (const [region, text] of [
          ['Pencarian teratas', 'radiologi'],
          ['Tujuan rute teratas', 'Radiologi'],
          ['Pemindaian per QR titik asal', 'Pintu Barat'],
        ] as const) {
          await expect(page.getByRole('region', { name: region })).toContainText(text);
        }
        await expect(page.getByTestId('total-route')).toHaveText('2');
        await page.screenshot({
          path: evidence('08-dasbor-analitik.png'),
          fullPage: true,
          animations: 'disabled',
        });
      });
    } finally {
      await superAdmin.systemSettings.update({ publicVisitorUrl });
    }
  });
});
