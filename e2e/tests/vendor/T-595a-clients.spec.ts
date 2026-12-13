import { randomUUID } from 'node:crypto';
import { expect, test } from '@playwright/test';
import { sql } from '../../support/license';
import { createVendorStaff, signInVendorStaff } from '../../support/vendor';

const shot = (name: string) => `evidence/T-595a/${name}.png`;

test.describe('T-595a Vendor Portal: data klien dan instalasi', () => {
  const tag = randomUUID().slice(0, 8);
  const staffEmail = `staf-klien-${tag}@vendor.test`;
  const institution = `Kampus Klien ${tag}`;
  const instanceId = randomUUID();
  let staffId = '';

  test.beforeAll(() => {
    staffId = createVendorStaff(staffEmail);
  });

  test.afterAll(() => {
    sql(`delete from vendor.clients where institution = '${institution}';
         delete from auth.users where id = '${staffId}';`);
  });

  test('staf vendor mencatat klien beserta instalasinya', async ({ page }) => {
    await signInVendorStaff(page, staffEmail);
    await page.getByRole('tab', { name: 'Klien & Instalasi' }).click();

    await page.getByRole('button', { name: 'Tambah klien' }).click();
    const clientDialog = page.getByRole('dialog');
    await clientDialog.getByLabel('Instansi').fill(institution);
    await clientDialog.getByLabel('Nama kontak').fill('Sari Lestari');
    await clientDialog.getByLabel('Email kontak').fill(`sari-${tag}@kampus.test`);
    await clientDialog.getByLabel('Telepon (opsional)').fill('+62 21 555 0101');
    await page.screenshot({ path: shot('01-form-klien') });
    await clientDialog.getByRole('button', { name: 'Tambah klien' }).click();
    await expect(page.getByText(`Klien ${institution} ditambahkan.`)).toBeVisible();

    const clientRow = page.getByRole('row').filter({ hasText: institution });
    await expect(clientRow).toContainText('Sari Lestari');
    await expect(clientRow).toContainText(`sari-${tag}@kampus.test`);
    await expect(clientRow).toContainText('+62 21 555 0101');
    await expect(clientRow.getByRole('cell').nth(4)).toHaveText('0');

    await clientRow.getByRole('button', { name: 'Instalasi' }).click();
    const installationDialog = page.getByRole('dialog');
    await installationDialog.getByLabel('Nama instalasi').fill('Gedung Rektorat');
    await installationDialog.getByLabel('ID instalasi').fill(instanceId);
    await installationDialog.getByRole('button', { name: 'Tambah instalasi' }).click();
    await expect(page.getByText('Instalasi Gedung Rektorat ditambahkan.')).toBeVisible();

    await expect(clientRow.getByRole('cell').nth(4)).toHaveText('1');
    const installationRow = page.getByRole('row').filter({ hasText: instanceId });
    await expect(installationRow).toContainText(institution);
    await expect(installationRow).toContainText('Gedung Rektorat');
    await expect(installationRow).toContainText('Belum berlisensi');
    await expect(installationRow).toContainText('Belum pernah');
    expect(
      sql(`select c.institution || '|' || i.name from vendor.installations i
           join vendor.clients c on c.id = i.client_id where i.instance_id = '${instanceId}'`),
    ).toBe(`${institution}|Gedung Rektorat`);
    await page.screenshot({ path: shot('02-klien-dan-instalasi'), fullPage: true });
  });
});
