import type { Building, Floor, FloorId, Venue } from '@indoor/domain';
import { buildRouteGraph, planRoute } from '@indoor/routing';
import type { Page } from '@playwright/test';
import { expect, test } from '../../../fixtures';
import { AdminShell } from '../../../pages/admin-shell';
import { EditorPage } from '../../../pages/editor-page';
import { TestRoutePanel } from '../../../support/test-route';

const shot = (name: string) => `evidence/T-534/${name}.png`;

async function openFloors(page: Page, building: Building) {
  await page.goto('/venues');
  await page
    .getByRole('row')
    .filter({ hasText: building.code })
    .getByRole('button', { name: 'Lantai' })
    .click();
  await expect(page.getByRole('dialog', { name: `Lantai ${building.name}` })).toBeVisible();
}

test.describe('T-534 Duplikasi lantai', () => {
  test('salinan lantai lolos validasi publish dan rute di dalamnya jalan', async ({
    page,
    loginAs,
    superAdmin,
    fullVenue,
  }) => {
    test.setTimeout(180_000);
    const venueId = fullVenue.venueId as Venue['id'];
    // Lantai sumber: lantai dasar gedung utama, tempat unit GF-A01 … GF-A08.
    let building: Building | undefined;
    let source: Floor | undefined;
    for (const b of await superAdmin.buildings.list(venueId)) {
      for (const f of await superAdmin.floors.list(b.id)) {
        if ((await superAdmin.floors.unitCodes(f.id)).includes('GF-A01')) {
          building = b;
          source = f;
        }
      }
    }
    if (!building || !source) throw new Error('lantai GF-A01 tidak ada');
    const sourceCodes = await superAdmin.floors.unitCodes(source.id);
    const sourceGraph = await superAdmin.navGraph.listByFloor(source.id);
    const floorsBefore = await superAdmin.floors.list(building.id);

    await loginAs('admin');
    await new AdminShell(page).selectVenue(fullVenue.name);
    await openFloors(page, building);
    await page
      .getByRole('row')
      .filter({ hasText: source.name })
      .getByRole('button', { name: 'Duplikasi' })
      .click();
    const dialog = page.getByRole('dialog', { name: `Duplikasi lantai ${source.name}` });
    // Kode unit sudah dimuat: bagian yang diganti disarankan dari nama lantai asal.
    await expect(dialog.getByLabel('Bagian yang diganti')).toHaveValue('GF');
    const level = Number(await dialog.getByLabel('Level').inputValue());
    expect(level).toBe(Math.max(...floorsBefore.map((f) => f.level)) + 1);
    const name = `L${level}`;

    // Kode salinan sama dengan kode asal: ditolak di Admin sebelum dikirim.
    await dialog.getByLabel('Nama tampilan lantai baru').fill(name);
    await dialog.getByLabel('Diganti dengan').fill('GF');
    await dialog.getByRole('button', { name: 'Duplikasi lantai' }).click();
    await expect(dialog.getByText(/bentrok dengan kode yang sudah ada/)).toBeVisible();
    await expect(dialog.getByLabel('Diganti dengan')).toHaveAttribute('aria-invalid', 'true');
    await page.screenshot({ path: shot('01-kode-sama-ditolak') });

    // Kode salinan bentrok dengan lantai lain (L1-A01 sudah ada): server menolak, tidak ada
    // lantai baru.
    await dialog.getByLabel('Diganti dengan').fill('L1');
    await dialog.getByRole('button', { name: 'Duplikasi lantai' }).click();
    await expect(dialog.getByRole('alert')).toContainText(/Kode unit "L1-.+" sudah dipakai/);
    await page.screenshot({ path: shot('02-kode-lantai-lain-ditolak-server') });
    expect(await superAdmin.floors.list(building.id)).toHaveLength(floorsBefore.length);

    await dialog.getByLabel('Diganti dengan').fill(name);
    await expect(dialog.getByText(`→ ${name}-`, { exact: false })).toBeVisible();
    await page.screenshot({ path: shot('03-form-duplikasi') });
    await dialog.getByRole('button', { name: 'Duplikasi lantai' }).click();
    await expect(page.getByText(`Lantai ${name} dibuat dari ${source.name}`)).toBeVisible();
    await expect(dialog).toBeHidden();
    const row = page.getByRole('row').filter({ hasText: name });
    await expect(row).toContainText(String(source.featureCount));
    await page.screenshot({ path: shot('04-lantai-salinan-di-daftar') });

    const copy = (await superAdmin.floors.list(building.id)).find((f) => f.name === name);
    if (!copy) throw new Error('lantai salinan tidak ada');
    expect(copy.featureCount).toBe(source.featureCount);
    expect((await superAdmin.floors.unitCodes(copy.id)).sort()).toEqual(
      sourceCodes.map((c) => c.replaceAll('GF', name)).sort(),
    );
    const copyGraph = await superAdmin.navGraph.listByFloor(copy.id as FloorId);
    expect(Object.keys(copyGraph.nodes)).toHaveLength(Object.keys(sourceGraph.nodes).length);
    expect(Object.keys(copyGraph.edges)).toHaveLength(Object.keys(sourceGraph.edges).length);
    for (const id of Object.keys(copyGraph.nodes)) expect(sourceGraph.nodes[id]).toBeUndefined();

    // Konektor tidak ikut disalin: lantai salinan belum terjangkau, validasi publish menolak.
    const connectors = await superAdmin.connectors.listByVenue(venueId);
    expect(connectors.some((c) => c.stops.some((s) => s.floorId === copy.id))).toBe(false);
    const before = await superAdmin.publications.validate(venueId);
    expect(before.filter((f) => f.severity === 'error').map((f) => [f.code, f.floorId])).toEqual([
      ['unreachable', copy.id],
    ]);

    // Lift dan tangga lantai asal dicentang untuk lantai salinan (seperti di dialog konektor):
    // pemberhentiannya memakai node jalur salinan di posisi yang sama.
    for (const connector of connectors) {
      const stop = connector.stops.find((s) => s.floorId === source.id);
      const node = stop ? sourceGraph.nodes[stop.nodeId] : undefined;
      if (!node || connector.kind === 'escalator' || connector.kind === 'building_door') continue;
      await superAdmin.connectors.save(venueId, {
        id: connector.id,
        kind: connector.kind,
        name: connector.name,
        direction: connector.direction,
        accessible: connector.accessible,
        floorIds: [...connector.stops.map((s) => s.floorId), copy.id],
        position: node.coordinates,
      });
    }
    const after = await superAdmin.connectors.listByVenue(venueId);
    const copyStops = after.flatMap((c) => c.stops.filter((s) => s.floorId === copy.id));
    expect(copyStops.length).toBeGreaterThan(0);
    expect(
      Object.keys((await superAdmin.navGraph.listByFloor(copy.id as FloorId)).nodes),
    ).toHaveLength(Object.keys(copyGraph.nodes).length);
    expect(
      (await superAdmin.publications.validate(venueId)).filter((f) => f.severity === 'error'),
    ).toEqual([]);

    // Terbit, lalu rute di dalam lantai salinan sama dengan rute di lantai asal.
    await superAdmin.publications.publish(venueId);
    const snapshot = await superAdmin.snapshots.latestWithGraph(venueId);
    const unit = (code: string) => {
      const found = snapshot.features.features.find((f) => f.properties.unitCode === code);
      if (!found) throw new Error(`${code} tidak ada di snapshot`);
      return { kind: 'feature' as const, featureId: found.id };
    };
    const graph = buildRouteGraph(snapshot);
    const original = planRoute(graph, snapshot, unit('GF-A01'), unit('GF-A08'));
    const copied = planRoute(graph, snapshot, unit(`${name}-A01`), unit(`${name}-A08`));
    const across = planRoute(graph, snapshot, unit(`${name}-A01`), unit('GF-A08'));
    if (!original.ok || !copied.ok || !across.ok) throw new Error('rute terbit gagal');
    expect(copied.route.distanceM).toBeCloseTo(original.route.distanceM, 1);
    expect(across.route.distanceM).toBeGreaterThan(original.route.distanceM);

    // Admin masih masuk; Editor Peta dibuka langsung di tab Uji rute.
    const route = new TestRoutePanel(page);
    await new EditorPage(page).goto();
    await page.getByRole('tab', { name: 'Uji rute' }).click();
    await route.route(`${name}-A01`, `${name}-A08`);
    await expect(route.summary).toBeVisible();
    expect(await route.distance()).toBe(Math.round(original.route.distanceM));
    await page.screenshot({ path: shot('05-uji-rute-di-lantai-salinan') });
    await route.route(`${name}-A01`, 'GF-A08');
    await expect(route.summary).toBeVisible();
    await page.screenshot({ path: shot('06-uji-rute-lintas-lantai') });
  });
});
