import { expect, test } from '../../../fixtures';
import { AdminShell } from '../../../pages/admin-shell';
import { EditorPage } from '../../../pages/editor-page';
import { at } from '../../../support/editor-draw';

const shot = (name: string) => `evidence/T-551a/${name}.png`;

test.describe('T-551a Aturan jalur di Editor', () => {
  test('edge satu arah (balik arah) dan jam buka tersimpan di server; jam tidak sah ditolak', async ({
    page,
    loginAs,
    superAdmin,
    testVenue,
  }) => {
    const { venue, floor } = testVenue;
    const edges = async () =>
      Object.values((await superAdmin.navGraph.listByFloor(floor.id)).edges);
    const edge = async () => {
      const [only, ...rest] = await edges();
      if (!only || rest.length) throw new Error('diharapkan tepat 1 edge');
      return only;
    };
    await loginAs('editor');
    await new AdminShell(page).selectVenue(venue.name);
    const editor = new EditorPage(page);
    await editor.goto();

    // Satu edge dari barat ke timur.
    await editor.tool('Jalur').click();
    const west = await at(editor, -150, 0);
    await page.mouse.click(west.x, west.y);
    const east = await at(editor, 150, 0);
    await page.mouse.dblclick(east.x, east.y);
    await expect(page.getByText(/1 edge jalur/)).toBeVisible();
    // Draft disimpan di latar; tunggu sampai server memegang edge-nya.
    await expect.poll(async () => (await edges()).length).toBe(1);
    const drawn = await edge();

    await editor.tool('Pilih').click();
    const mid = await at(editor, -75, 0);
    await page.mouse.click(mid.x, mid.y);
    const panel = page.getByRole('region', { name: 'Properti edge jalur' });
    await expect(panel).toBeVisible();

    await panel.getByRole('checkbox', { name: /Satu arah/ }).check();
    await expect.poll(async () => (await edge()).oneWay).toBe(true);
    await page.screenshot({ path: shot('01-edge-satu-arah') });

    await panel.getByRole('button', { name: 'Balik arah' }).click();
    await expect
      .poll(async () => {
        const e = await edge();
        return [e.from, e.to];
      })
      .toEqual([drawn.to, drawn.from]);
    await page.screenshot({ path: shot('02-arah-dibalik') });

    await panel.getByRole('checkbox', { name: /Hanya dibuka pada jam tertentu/ }).check();
    await expect.poll(async () => (await edge()).hours).toEqual({ open: '08:00', close: '17:00' });

    // Jam tutup sama dengan jam buka: galat tampil, server tidak berubah.
    const close = panel.getByLabel('Tutup', { exact: true });
    await close.fill('08:00');
    await expect(panel.getByRole('alert')).toHaveText('Jam buka dan tutup tidak boleh sama.');
    await expect(close).toHaveAttribute('aria-invalid', 'true');
    await page.screenshot({ path: shot('03-jam-sama-ditolak') });
    expect((await edge()).hours).toEqual({ open: '08:00', close: '17:00' });

    // Melewati tengah malam.
    await close.fill('06:00');
    await panel.getByLabel('Buka', { exact: true }).fill('22:00');
    await expect.poll(async () => (await edge()).hours).toEqual({ open: '22:00', close: '06:00' });
    await expect(panel.getByRole('alert')).toHaveCount(0);
    await page.screenshot({ path: shot('04-jam-malam') });

    // Mematikan aturan kembali ke edge biasa.
    await panel.getByRole('checkbox', { name: /Satu arah/ }).uncheck();
    await panel.getByRole('checkbox', { name: /Hanya dibuka pada jam tertentu/ }).uncheck();
    await expect
      .poll(async () => {
        const e = await edge();
        // Edge biasa dibaca tanpa `oneWay`/`hours`, sama seperti sebelum aturan jalur.
        return [e.oneWay ?? false, e.hours ?? null];
      })
      .toEqual([false, null]);
    await expect(panel.getByRole('button', { name: 'Balik arah' })).toHaveCount(0);
  });
});
