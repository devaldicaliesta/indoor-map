import type { DataClient, FloorFeature } from '@indoor/data';
import {
  type Building,
  EMPTY_OPENING_HOURS,
  FeatureIdSchema,
  type Floor,
  type Venue,
} from '@indoor/domain';
import type { Browser, Page } from '@playwright/test';
import { ACCOUNTS } from '../../../accounts';
import { env } from '../../../env';
import { expect, test } from '../../../fixtures';
import { AdminShell } from '../../../pages/admin-shell';
import { EditorPage } from '../../../pages/editor-page';
import { LoginPage } from '../../../pages/login-page';
import { VisitorPage } from '../../../pages/visitor-page';
import { pendingId, runDue, scheduleViaUi } from '../../../support/publish-schedule';

const shot = (name: string) => `evidence/F2.5/${name}.png`;
const DESKTOP = { width: 1280, height: 800 };
const HOUR = 3_600_000;
const COPY = 'L3';

/** Tiga kategori dengan warna yang jauh berbeda; satu lokasi per kategori di lantai salinan. */
const PLACES = {
  clinic: { name: 'Klinik Gigi', unit: `${COPY}-A01`, category: 'Klinik', color: '#1d4ed8' },
  archive: { name: 'Ruang Arsip', unit: `${COPY}-B08`, category: 'Arsip', color: '#b91c1c' },
  booth: { name: 'Booth Pameran', unit: `${COPY}-A04`, category: 'Pameran', color: '#15803d' },
} as const;

/** Waktu lokal venue (Asia/Jakarta) untuk isian `datetime-local`. */
const localInput = (offsetMs: number) =>
  new Date(Date.now() + offsetMs + 7 * HOUR).toISOString().slice(0, 16);

/** Piksel peta yang berwarna isi unit kategori itu (dicampur 72% putih, `categoryUnitColors`). */
async function tintedPixels(page: Page, hex: string): Promise<number> {
  const image = (await page.getByTestId('venue-map').screenshot()).toString('base64');
  return page.evaluate(
    async ({ image, hex }) => {
      const value = Number.parseInt(hex.slice(1), 16);
      const want = [16, 8, 0].map((shift) => {
        const c = (value >> shift) & 0xff;
        return Math.round(c + (255 - c) * 0.72);
      });
      const bytes = Uint8Array.from(atob(image), (c) => c.charCodeAt(0));
      const bitmap = await createImageBitmap(new Blob([bytes], { type: 'image/png' }));
      const context = new OffscreenCanvas(bitmap.width, bitmap.height).getContext('2d');
      if (!context) throw new Error('Kanvas 2D tidak tersedia.');
      context.drawImage(bitmap, 0, 0);
      const { data } = context.getImageData(0, 0, bitmap.width, bitmap.height);
      let count = 0;
      for (let i = 0; i < data.length; i += 4) {
        if (want.every((c, k) => Math.abs(c - (data[i + k] ?? 0)) <= 2)) count += 1;
      }
      return count;
    },
    { image, hex },
  );
}

async function groundFloor(data: DataClient, venueId: Venue['id']) {
  for (const building of await data.buildings.list(venueId)) {
    for (const floor of await data.floors.list(building.id)) {
      if ((await data.floors.unitCodes(floor.id)).includes('GF-A01')) return { building, floor };
    }
  }
  throw new Error('Lantai GF-A01 tidak ada.');
}

/** Lift dan tangga lantai asal ikut melayani lantai salinan (duplikasi tidak menyalin konektor). */
async function connectCopy(data: DataClient, venueId: Venue['id'], source: Floor, copy: Floor) {
  const nodes = (await data.navGraph.listByFloor(source.id)).nodes;
  for (const connector of await data.connectors.listByVenue(venueId)) {
    const stop = connector.stops.find((s) => s.floorId === source.id);
    const node = stop ? nodes[stop.nodeId] : undefined;
    if (!node || connector.kind === 'escalator' || connector.kind === 'building_door') continue;
    await data.connectors.save(venueId, {
      id: connector.id,
      kind: connector.kind,
      name: connector.name,
      direction: connector.direction,
      accessible: connector.accessible,
      floorIds: [...connector.stops.map((s) => s.floorId), copy.id],
      position: node.coordinates,
    });
  }
}

/** Mengisi lantai salinan dengan lokasi berkategori; mengembalikan id lokasi per tempat. */
async function fillCopy(data: DataClient, venueId: Venue['id'], features: readonly FloorFeature[]) {
  const [type] = await data.categories.listTypes(venueId);
  if (!type) throw new Error('Tipe lokasi tidak ada.');
  const ids: Record<string, string> = {};
  for (const [sortOrder, [key, place]] of Object.entries(PLACES).entries()) {
    const unit = features.find((f) => f.properties.unitCode === place.unit);
    if (!unit) throw new Error(`Unit ${place.unit} tidak ada.`);
    const unitId = FeatureIdSchema.parse(unit.properties.id);
    const category = await data.categories.create(venueId, type.id, {
      name: place.category,
      icon: null,
      color: place.color,
      sortOrder: 10 + sortOrder,
    });
    ids[key] = await data.locations.save(
      venueId,
      type.id,
      null,
      {
        code: `F25-${sortOrder}`,
        name: place.name,
        description: '',
        categoryIds: [category.id],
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
  return ids as Record<keyof typeof PLACES, string>;
}

/** Visitor di lantai salinan, dengan jam digeser `offsetMs`. */
async function openCopy(browser: Browser, venueId: string, offsetMs = 0) {
  const page = await browser.newPage({ baseURL: env.visitorUrl, viewport: DESKTOP });
  if (offsetMs) await page.clock.setFixedTime(new Date(Date.now() + offsetMs));
  const visitor = new VisitorPage(page);
  await visitor.goto(venueId);
  await visitor.floors.getByRole('button', { name: COPY, exact: true }).click();
  await expect(visitor.map).toHaveAttribute('data-camera', 'idle');
  return { page, visitor };
}

async function duplicateFloor(page: Page, building: Building, source: Floor) {
  await page.goto('/venues');
  const row = page.getByRole('row').filter({ hasText: building.code });
  await row.getByRole('button', { name: 'Lantai' }).click();
  await page
    .getByRole('dialog', { name: `Lantai ${building.name}` })
    .getByRole('row')
    .filter({ hasText: source.name })
    .getByRole('button', { name: 'Duplikasi' })
    .click();
  const dialog = page.getByRole('dialog', { name: `Duplikasi lantai ${source.name}` });
  await expect(dialog.getByLabel('Bagian yang diganti')).toHaveValue('GF');
  await dialog.getByLabel('Nama tampilan lantai baru').fill(COPY);
  await dialog.getByLabel('Diganti dengan').fill(COPY);
  await dialog.getByRole('button', { name: 'Duplikasi lantai' }).click();
  await expect(page.getByText(`Lantai ${COPY} dibuat dari ${source.name}`)).toBeVisible();
}

test.describe('F2.5 alur gabungan', () => {
  test('lantai diduplikasi + landmark + area temporer → terbit terjadwal → warna, booth, dan landmark di Visitor', async ({
    page,
    browser,
    superAdmin,
    fullVenue,
  }) => {
    test.setTimeout(180_000);
    const venueId = fullVenue.venueId as Venue['id'];
    const { building, floor: source } = await groundFloor(superAdmin, venueId);
    await superAdmin.publications.publish(venueId);

    const admin = await browser.newPage({
      baseURL: env.adminUrl,
      viewport: { width: 1440, height: 900 },
    });
    const login = new LoginPage(admin);
    await login.goto();
    await login.signIn(ACCOUNTS.admin.email, env.password);
    await expect(admin).not.toHaveURL(/\/login/);
    await new AdminShell(admin).selectVenue(fullVenue.name);

    const places = await test.step('Lantai diduplikasi dan diisi lokasi berkategori', async () => {
      await duplicateFloor(admin, building, source);
      await admin.screenshot({ path: shot('01-lantai-diduplikasi') });
      const copy = (await superAdmin.floors.list(building.id)).find((f) => f.name === COPY);
      if (!copy) throw new Error('Lantai salinan tidak ada.');
      await connectCopy(superAdmin, venueId, source, copy);
      const { features } = await superAdmin.features.listByVenue(venueId);
      return fillCopy(superAdmin, venueId, features);
    });

    await test.step('Landmark dan area temporer di lantai salinan', async () => {
      const editor = new EditorPage(admin);
      await editor.goto();
      await admin
        .getByRole('radiogroup', { name: 'Lantai' })
        .getByRole('radio', { name: COPY })
        .click();
      await editor.waitReady();
      await editor.selectFromList(COPY, 'Koridor utama');
      await editor.properties.getByRole('checkbox', { name: /^Landmark/ }).check();
      await expect(editor.saveStatus('Tersimpan')).toBeVisible();
      await editor.selectFromList(COPY, PLACES.booth.unit);
      await editor.properties.getByLabel('Mulai', { exact: true }).fill(localInput(-HOUR));
      const until = editor.properties.getByLabel('Selesai', { exact: true });
      await until.fill(localInput(HOUR));
      await until.blur();
      await expect
        .poll(async () => {
          const { features } = await superAdmin.features.listByVenue(venueId);
          const on = (match: (f: FloorFeature) => boolean) => features.find(match)?.properties;
          return {
            until: Boolean(on((f) => f.properties.unitCode === PLACES.booth.unit)?.activeUntil),
            landmarks: features.filter((f) => f.properties.landmark).length,
          };
        })
        .toEqual({ until: true, landmarks: 1 });
      await admin.screenshot({ path: shot('02-landmark-dan-area-temporer') });
    });

    await test.step('Terbit terjadwal: Visitor baru berubah setelah waktunya', async () => {
      await admin.goto('/publish');
      await scheduleViaUi(admin, 60, 'Lantai 3 dibuka');
      await admin.screenshot({ path: shot('03-publish-terjadwal') });
      const visitor = new VisitorPage(page);
      const copyButton = visitor.floors.getByRole('button', { name: COPY, exact: true });
      await page.goto(`/v/${venueId}`);
      await expect(visitor.map).toHaveAttribute('data-ready', 'true', { timeout: 30_000 });
      await expect(copyButton).toHaveCount(0);
      await runDue(await pendingId(superAdmin, venueId));
      expect((await superAdmin.publications.active(venueId))?.version).toBe(2);
      await page.reload();
      await expect(copyButton).toBeVisible({ timeout: 30_000 });
      await admin.close();
    });

    await test.step('Warna per kategori dan area temporer', async () => {
      const { page: now, visitor } = await openCopy(browser, venueId);
      for (const id of Object.values(places)) {
        await expect(visitor.map).toHaveAttribute('data-labels', new RegExp(id));
      }
      for (const { color } of Object.values(PLACES)) {
        await expect.poll(() => tintedPixels(now, color)).toBeGreaterThan(300);
      }
      await now.screenshot({ path: shot('04-warna-kategori-dan-booth') });
      await now.close();

      const { page: later, visitor: after } = await openCopy(browser, venueId, 2 * HOUR);
      await expect(after.map).toHaveAttribute('data-labels', new RegExp(places.clinic));
      await expect(after.map).not.toHaveAttribute('data-labels', new RegExp(places.booth));
      await expect.poll(() => tintedPixels(later, PLACES.clinic.color)).toBeGreaterThan(300);
      expect(await tintedPixels(later, PLACES.booth.color)).toBe(0);
      await later.screenshot({ path: shot('05-booth-berakhir') });
      await later.close();
    });

    await test.step('Langkah rute menyebut landmark', async () => {
      const { page: phone, visitor } = await openCopy(browser, venueId);
      await visitor.search.fill(PLACES.archive.name);
      await visitor.results.filter({ hasText: PLACES.archive.name }).first().click();
      await visitor.profile.getByRole('button', { name: 'Rute ke sini' }).click();
      await visitor.search.fill(PLACES.clinic.name);
      await visitor.results.filter({ hasText: PLACES.clinic.name }).first().click();
      await visitor.profile.getByRole('button', { name: 'Saya di sini' }).click();
      const steps = phone
        .getByRole('region', { name: 'Rute' })
        .getByRole('list', { name: 'Langkah rute' })
        .getByRole('listitem');
      await expect(steps.last()).toContainText(PLACES.archive.name);
      await expect(
        steps.filter({ hasText: /Belok (kiri|kanan).*setelah Koridor utama/ }).first(),
      ).toBeVisible();
      await phone.screenshot({ path: shot('06-rute-landmark') });
      await phone.close();
    });
  });
});
