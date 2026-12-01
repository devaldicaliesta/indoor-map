import type { Venue } from '@indoor/domain';
import { buildRouteGraph, planRoute, type RoutePlan } from '@indoor/routing';
import { ACCOUNTS } from '../../../accounts';
import { expect, test } from '../../../fixtures';
import { AdminShell } from '../../../pages/admin-shell';
import { EditorPage } from '../../../pages/editor-page';
import { at } from '../../../support/editor-draw';
import { TestRoutePanel } from '../../../support/test-route';

const shot = (name: string) => `evidence/T-557b/${name}.png`;

test.describe('T-557b Jalur terbatas di Admin', () => {
  test('kelompok dan anggota dikelola di Pengaturan; edge ditandai di Editor tersimpan di server', async ({
    page,
    loginAs,
    superAdmin,
    testVenue,
  }) => {
    const { venue, floor } = testVenue;
    await loginAs('admin');
    await new AdminShell(page).selectVenue(venue.name);
    await page.goto('/settings?tab=access-groups');
    const panel = page.getByRole('tabpanel', { name: 'Kelompok akses' });
    await expect(panel.getByText('Belum ada kelompok akses')).toBeVisible();

    // Nama kosong ditolak; nama dirapikan saat disimpan.
    await panel.getByRole('button', { name: 'Tambah kelompok' }).click();
    const dialog = page.getByRole('dialog', { name: 'Tambah kelompok akses' });
    await dialog.getByRole('button', { name: 'Tambah kelompok' }).click();
    await expect(dialog.getByText('Nama kelompok wajib diisi.')).toBeVisible();
    await dialog.getByLabel('Nama').fill('  Staf   Gedung ');
    await dialog.getByRole('button', { name: 'Tambah kelompok' }).click();
    await expect(dialog).toBeHidden();
    const row = panel.getByRole('row', { name: /Staf Gedung/ });
    await expect(row).toBeVisible();
    const [group] = await superAdmin.accessGroups.list(venue.id);
    if (!group) throw new Error('kelompok tidak tersimpan');
    expect(group.name).toBe('Staf Gedung');
    await page.screenshot({ path: shot('01-kelompok-dibuat') });

    // Anggota: hanya akun dengan akses venue; mencentang langsung tersimpan.
    await row.getByRole('button', { name: 'Anggota' }).click();
    const members = page.getByRole('dialog', { name: 'Anggota Staf Gedung' });
    await members.getByLabel('Cari pengguna').fill(ACCOUNTS.editor.email);
    await members.getByRole('checkbox', { name: ACCOUNTS.editor.email }).check();
    await expect.poll(async () => (await superAdmin.accessGroups.members(group.id)).length).toBe(1);
    await page.screenshot({ path: shot('02-anggota-dipilih') });
    await members.getByRole('button', { name: 'Selesai' }).click();
    await expect(row.getByRole('cell', { name: '1', exact: true })).toBeVisible();

    // Editor Peta: gambar satu edge lalu tandai kelompoknya.
    const edges = async () =>
      Object.values((await superAdmin.navGraph.listByFloor(floor.id)).edges);
    const editor = new EditorPage(page);
    await editor.goto();
    await editor.tool('Jalur').click();
    const west = await at(editor, -150, 0);
    await page.mouse.click(west.x, west.y);
    const east = await at(editor, 150, 0);
    await page.mouse.dblclick(east.x, east.y);
    await expect.poll(async () => (await edges()).length).toBe(1);
    await editor.tool('Pilih').click();
    const mid = await at(editor, -75, 0);
    await page.mouse.click(mid.x, mid.y);
    const properties = page.getByRole('region', { name: 'Properti edge jalur' });
    await properties.getByRole('combobox', { name: 'Kelompok akses' }).click();
    await page.getByRole('option', { name: 'Staf Gedung' }).click();
    await expect.poll(async () => (await edges())[0]?.accessGroupId).toBe(group.id);
    await expect(properties.getByText(/Hanya anggota kelompok ini/)).toBeVisible();
    const showLegend = page.getByRole('button', { name: 'Tampilkan legenda' });
    if (await showLegend.isVisible()) await showLegend.click();
    await expect(page.getByText('Jalur terbatas', { exact: true })).toBeVisible();
    await page.screenshot({ path: shot('03-edge-terbatas') });

    // Kelompok yang masih menandai jalur tidak bisa dihapus.
    await page.goto('/settings?tab=access-groups');
    await panel
      .getByRole('row', { name: /Staf Gedung/ })
      .getByRole('button', { name: 'Hapus' })
      .click();
    const remove = page.getByRole('dialog', { name: 'Hapus kelompok Staf Gedung?' });
    await remove.getByRole('button', { name: 'Hapus kelompok' }).click();
    await expect(remove.getByRole('alert')).toContainText('Staf Gedung masih menandai jalur');
    await page.screenshot({ path: shot('04-hapus-ditolak') });
    expect(await superAdmin.accessGroups.list(venue.id)).toHaveLength(1);
  });

  test('uji rute: pengunjung umum tidak lewat jalur terbatas, anggota kelompok mendapat rute asal', async ({
    page,
    loginAs,
    superAdmin,
    fullVenue,
  }) => {
    test.setTimeout(120_000);
    const venueId = fullVenue.venueId as Venue['id'];
    await superAdmin.publications.publish(venueId);
    const snapshot = await superAdmin.snapshots.latestWithGraph(venueId);
    const unit = (code: string) => {
      const found = snapshot.features.features.find((f) => f.properties.unitCode === code);
      if (!found) throw new Error(`${code} tidak ada`);
      return { kind: 'feature' as const, featureId: found.id };
    };
    const plain: RoutePlan = planRoute(
      buildRouteGraph(snapshot),
      snapshot,
      unit('GF-A01'),
      unit('GF-A08'),
    );
    if (!plain.ok) throw new Error(`rute awal gagal: ${plain.reason}`);

    // Ruas rute awal ditandai Staf; jalur publiknya harus memutar atau tidak ada.
    const staff = await superAdmin.accessGroups.create(venueId, 'Staf');
    const path = plain.route.path;
    const draft = await superAdmin.navGraph.listByVenue(venueId);
    const saveEdges = Object.values(draft.edges)
      .filter((e) =>
        path.some(
          (n, i) =>
            i > 0 &&
            ((e.from === path[i - 1] && e.to === n) || (e.to === path[i - 1] && e.from === n)),
        ),
      )
      .map((e) => ({ ...e, accessGroupId: staff.id }));
    expect(saveEdges.length).toBeGreaterThan(0);
    await superAdmin.navGraph.apply(venueId, {
      saveNodes: [],
      removeNodeIds: [],
      saveEdges,
      removeEdgeIds: [],
    });

    const route = new TestRoutePanel(page);
    await route.open(loginAs, fullVenue.name);
    await route.route('GF-A01', 'GF-A08');
    const audience = route.panel.getByRole('combobox', { name: 'Rute untuk' });
    await expect(audience).toHaveText('Pengunjung umum');
    const publicAlert = route.panel.getByRole('alert');
    if (await publicAlert.isVisible()) {
      await expect(publicAlert).toContainText('Hanya lewat jalur terbatas');
    } else {
      expect(await route.distance()).toBeGreaterThan(Math.round(plain.route.distanceM));
    }
    await page.screenshot({ path: shot('05-uji-rute-umum') });

    await audience.click();
    await page.getByRole('option', { name: 'Anggota Staf' }).click();
    await expect(route.summary).toBeVisible();
    await expect.poll(() => route.distance()).toBe(Math.round(plain.route.distanceM));
    await page.screenshot({ path: shot('06-uji-rute-staf') });
  });
});
