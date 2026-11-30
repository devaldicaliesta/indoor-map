import { readFileSync } from 'node:fs';
import { createDataClient } from '@indoor/data';
import { FeatureIdSchema, type FloorId, parseCsv, type UserId } from '@indoor/domain';
import { env } from '../../../env';
import { expect, test } from '../../../fixtures';
import { DataTablePage } from '../../../pages/data-table';
import { inviteUser } from '../../../support/auth-users';

const evidence = (name: string) => `evidence/T-532/${name}`;
const FORMULA = '=HYPERLINK("http://contoh.test","klik")';

test.describe('T-532 Audit log lengkap', () => {
  test('TC-ADM-03, TC-ADM-04: perubahan per modul tercatat dengan diff, export CSV aman dari formula', async ({
    page,
    loginAs,
    superAdmin,
    publishedVenue,
  }) => {
    test.setTimeout(150_000);
    const editor = await inviteUser(superAdmin, 't532-editor', 'editor');
    const profile = (await superAdmin.profiles.list()).find((p) => p.email === editor.email);
    if (!profile) throw new Error(`profil ${editor.email} tidak ditemukan`);
    const editorId = profile.userId as UserId;
    const tag = Date.now().toString(36);
    try {
      const data = createDataClient({ url: env.supabaseUrl, anonKey: env.anonKey });
      await data.auth.signIn(editor.email, editor.password);
      const venueId = publishedVenue.venue.id;
      const featureId = FeatureIdSchema.parse(crypto.randomUUID());
      const unit = (code: string) => ({
        type: 'Feature' as const,
        id: featureId,
        geometry: {
          type: 'Polygon' as const,
          coordinates: [
            [
              [106.8271, -6.1753],
              [106.82728, -6.1753],
              [106.82728, -6.17548],
              [106.8271, -6.1753],
            ] as [number, number][],
          ],
        },
        properties: {
          id: featureId,
          kind: 'unit' as const,
          floorId: publishedVenue.floor.id as FloorId,
          unitCode: code,
        },
      });
      await data.features.save(venueId, unit(`AUD-${tag}-1`));
      await data.features.save(venueId, unit(`AUD-${tag}-2`));
      const typeName = `Tipe Audit ${tag}`;
      await data.locationTypes.save(venueId, null, { name: typeName, icon: null, color: null });
      const type = (await data.locationTypes.list(venueId)).find((t) => t.name === typeName);
      if (!type) throw new Error('tipe lokasi uji tidak tersimpan');
      await data.categories.create(venueId, type.id, { name: FORMULA, icon: null, sortOrder: 1 });
      await data.auth.signOut();
      await superAdmin.profiles.update(editorId, { fullName: FORMULA });

      await loginAs('super_admin');
      await page.goto('/settings');
      await page.getByRole('tab', { name: 'Catatan' }).click();
      const audit = new DataTablePage(page, 'Log audit');
      await audit.ready();
      await audit.searchFor(editor.email);
      await audit.check('Modul', ['Peta']);
      await audit.expectTotal(2);
      const updated = audit.rows.filter({ hasText: 'Data diubah' });
      await expect(updated).toContainText(`Objek peta · AUD-${tag}-2 · kode unit`);
      await expect(updated).toContainText(FORMULA);
      await updated.getByText('Lihat 1 perubahan').click();
      const diff = updated.getByRole('table', { name: 'Perubahan' });
      await expect(diff.getByRole('row').nth(1)).toHaveText(`kode unitAUD-${tag}-1AUD-${tag}-2`);
      await expect(audit.rows.filter({ hasText: 'Data ditambah' })).toContainText('Peta');
      await page.screenshot({ path: evidence('01-diff-modul-peta.png'), fullPage: true });

      await audit.removeFilter(/Peta/);
      await audit.check('Modul', ['Lokasi']);
      await expect(audit.rows.filter({ hasText: `Tipe lokasi · ${typeName}` })).toHaveCount(1);
      const category = audit.rows.filter({ hasText: 'Kategori ·' });
      await expect(category).toContainText(FORMULA);
      await category.getByText(/^Lihat \d+ perubahan$/).click();
      await expect(category.getByRole('table', { name: 'Perubahan' })).toContainText(FORMULA);
      await page.screenshot({ path: evidence('02-modul-lokasi.png'), fullPage: true });

      await audit.removeFilter(/Lokasi/);
      const { total } = await superAdmin.audit.listPage({
        q: editor.email,
        page: 1,
        size: 1,
        filters: {
          actions: [],
          modules: [],
          userId: null,
          from: null,
          to: null,
          timeZone: 'Asia/Jakarta',
        },
      });
      await audit.expectTotal(total);
      const [download] = await Promise.all([
        page.waitForEvent('download'),
        page.getByRole('button', { name: 'Export CSV' }).click(),
      ]);
      expect(download.suggestedFilename()).toMatch(/^log-audit-\d{4}-\d{2}-\d{2}\.csv$/);
      const file = evidence('03-ekspor-log-audit.csv');
      await download.saveAs(file);
      await expect(page.getByText(`${total} peristiwa diekspor`)).toBeVisible();
      await page.screenshot({ path: evidence('04-ekspor-selesai.png') });

      const rows = parseCsv(readFileSync(file, 'utf8'));
      expect(rows[0]).toEqual([
        'Waktu (UTC)',
        'Aksi',
        'Modul',
        'Pelaku',
        'Email pelaku',
        'Keterangan',
        'Perubahan',
      ]);
      expect(rows).toHaveLength(total + 1);
      const categoryRow = rows.find((r) => r[5]?.startsWith('Kategori ·'));
      expect(categoryRow?.[1]).toBe('Data ditambah');
      expect(categoryRow?.[3]).toBe(`'${FORMULA}`);
      expect(categoryRow?.[4]).toBe(editor.email);
      expect(categoryRow?.[6]).toContain(`nama: — → ${FORMULA}`);
      const unitRow = rows.find((r) => r[1] === 'Data diubah' && r[2] === 'Peta');
      expect(unitRow?.[6]).toBe(`kode unit: AUD-${tag}-1 → AUD-${tag}-2`);
      expect(rows.flat().filter((cell) => /^[=+\-@]/.test(cell))).toEqual([]);
    } finally {
      await superAdmin.users.remove(editorId);
    }
  });
});
