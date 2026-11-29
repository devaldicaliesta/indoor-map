import { writeFileSync } from 'node:fs';
import { createDataClient, type DataClient, DataError } from '@indoor/data';
import { FeatureIdSchema, type FloorId, type UserId } from '@indoor/domain';
import type { Page } from '@playwright/test';
import { ACCOUNTS } from '../../../accounts';
import { env } from '../../../env';
import { expect, test } from '../../../fixtures';
import { AdminShell } from '../../../pages/admin-shell';
import { EditorPage } from '../../../pages/editor-page';
import { LoginPage } from '../../../pages/login-page';
import { type InvitedUser, inviteUser } from '../../../support/auth-users';

const evidence = (name: string) => `evidence/T-531/${name}`;

async function userId(superAdmin: DataClient, email: string) {
  const found = (await superAdmin.profiles.list()).find((p) => p.email === email);
  if (!found) throw new Error(`profil ${email} tidak ditemukan`);
  return found.userId as UserId;
}

async function signInAdmin(page: Page, user: InvitedUser) {
  const login = new LoginPage(page);
  await login.goto();
  await login.signIn(user.email, user.password);
  await expect(page).not.toHaveURL(/\/login/);
}

async function openUser(page: Page, user: InvitedUser) {
  await page.goto('/users');
  const search = page.getByRole('searchbox', { name: 'Cari pengguna' });
  await search.fill(user.email);
  await search.press('Enter');
  const rows = page.getByRole('table', { name: 'Pengguna' }).getByRole('row');
  await expect(rows).toHaveCount(2);
  const row = rows.filter({ hasText: user.email });
  await expect(row).toHaveCount(1);
  return row;
}

async function failure(promise: Promise<unknown>) {
  const error = await promise.then(
    () => null,
    (reason: unknown) => reason,
  );
  expect(error).toBeInstanceOf(DataError);
  const { kind, code, message } = error as DataError;
  return { kind, code, message };
}

test.describe('T-531 Hak akses granular', () => {
  test('TC-ADM-01: berizin "hanya lokasi" melihat peta terkunci dan ditolak server', async ({
    page,
    loginAs,
    superAdmin,
    publishedVenue,
  }) => {
    test.setTimeout(150_000);
    const editor = await inviteUser(superAdmin, 't531-lokasi', 'editor');
    const id = await userId(superAdmin, editor.email);
    try {
      await loginAs('super_admin');
      const row = await openUser(page, editor);
      await expect(row.getByRole('cell').filter({ hasText: 'Sesuai role' })).toBeVisible();
      await row.getByRole('button', { name: `Atur hak akses ${editor.fullName}` }).click();
      const dialog = page.getByRole('dialog', { name: `Hak akses ${editor.fullName}` });
      await dialog.getByLabel('Hanya modul tertentu').check();
      for (const module of ['Peta', 'Rute', 'Publish']) {
        await dialog.getByRole('checkbox', { name: new RegExp(`^${module}`) }).uncheck();
      }
      await expect(dialog.getByRole('checkbox', { name: /^Lokasi/ })).toBeChecked();
      await expect(dialog.getByRole('checkbox', { name: /^Penutupan/ })).toHaveCount(0);
      await page.screenshot({ path: evidence('01-atur-hanya-lokasi.png') });
      await dialog.getByRole('button', { name: 'Simpan' }).click();
      await expect(dialog).toBeHidden();
      await expect(row).toContainText('Lokasi');
      await page.screenshot({ path: evidence('02-tabel-pengguna-hak-akses.png') });
      expect((await superAdmin.profiles.getById(id)).modulePermissions).toEqual(['locations']);

      await page.goto('/settings');
      await page.getByRole('tab', { name: 'Catatan' }).click();
      const audit = page.getByRole('row').filter({ hasText: 'Hak akses diubah' }).first();
      await expect(audit).toContainText(`${editor.fullName}`);
      await expect(audit).toContainText('Sesuai role → Lokasi');
      await page.screenshot({ path: evidence('03-audit-hak-akses.png') });

      await new AdminShell(page).signOut(ACCOUNTS.super_admin.name);
      await signInAdmin(page, editor);
      await new AdminShell(page).selectVenue(publishedVenue.venue.name);
      const map = new EditorPage(page);
      await map.goto();
      await expect(page.getByText('Mode baca', { exact: true }).first()).toBeVisible();
      for (const tool of ['Poligon', 'Garis', 'Titik', 'Jalur', 'Konektor'] as const) {
        await expect(map.tool(tool)).toBeDisabled();
      }
      await page.screenshot({ path: evidence('04-editor-peta-terkunci.png') });
      await page.goto('/locations');
      await expect(page.getByRole('button', { name: 'Tambah lokasi' })).toBeEnabled();
      await page.screenshot({ path: evidence('05-lokasi-tetap-bisa-diubah.png') });

      const data = createDataClient({ url: env.supabaseUrl, anonKey: env.anonKey });
      await data.auth.signIn(editor.email, editor.password);
      const featureId = FeatureIdSchema.parse(crypto.randomUUID());
      const saveFeature = await failure(
        data.features.save(publishedVenue.venue.id, {
          type: 'Feature',
          id: featureId,
          geometry: {
            type: 'Polygon',
            coordinates: [
              [
                [106.8271, -6.1753],
                [106.82728, -6.1753],
                [106.82728, -6.17548],
                [106.8271, -6.1753],
              ],
            ],
          },
          properties: {
            id: featureId,
            kind: 'unit',
            floorId: publishedVenue.floor.id as FloorId,
            unitCode: 'IZN-01',
          },
        }),
      );
      const removeUnit = await failure(data.features.remove(publishedVenue.vacantUnitId));
      expect(saveFeature.kind).toBe('forbidden');
      expect(removeUnit.kind).toBe('forbidden');
      const floor = await superAdmin.features.listByFloor(publishedVenue.floor.id as FloorId);
      expect(floor.features.some((f) => f.properties.id === publishedVenue.vacantUnitId)).toBe(
        true,
      );
      await data.auth.signOut();
      writeFileSync(
        evidence('06-respons-server-ditolak.json'),
        `${JSON.stringify(
          {
            'simpan fitur peta (hanya lokasi)': saveFeature,
            'hapus unit (hanya lokasi)': removeUnit,
            'unit tetap ada': true,
          },
          null,
          2,
        )}\n`,
      );
    } finally {
      await superAdmin.users.remove(id);
    }
  });

  test('TC-ADM-02, TC-SEC-71: izin tidak melebihi role, hanya Super Admin yang mengatur', async ({
    page,
    loginAs,
    superAdmin,
  }) => {
    test.setTimeout(150_000);
    const viewer = await inviteUser(superAdmin, 't531-viewer', 'viewer');
    const viewerId = await userId(superAdmin, viewer.email);
    try {
      await loginAs('super_admin');
      const row = await openUser(page, viewer);
      await expect(row).toContainText('Sesuai role');
      await expect(row.getByRole('button', { name: /^Atur hak akses/ })).toHaveCount(0);
      await page.screenshot({ path: evidence('07-viewer-tanpa-pengaturan.png') });

      const beyondRole = await failure(
        superAdmin.profiles.update(viewerId, { modulePermissions: ['publish'] }),
      );
      expect(beyondRole.message).toBe('Role ini tidak bisa diberi izin modul: Publish.');
      expect((await superAdmin.profiles.getById(viewerId)).modulePermissions).toBeNull();

      const admin = createDataClient({ url: env.supabaseUrl, anonKey: env.anonKey });
      await admin.auth.signIn('pengelola@local.test', env.password);
      const byAdmin = await failure(admin.profiles.update(viewerId, { modulePermissions: [] }));
      await admin.auth.signOut();
      expect(byAdmin.kind).toBe('forbidden');
      expect((await superAdmin.profiles.getById(viewerId)).modulePermissions).toBeNull();

      writeFileSync(
        evidence('08-izin-melebihi-role.json'),
        `${JSON.stringify(
          {
            'Super Admin memberi Viewer izin Publish': beyondRole,
            'Admin mengubah izin pengguna lain': byAdmin,
          },
          null,
          2,
        )}\n`,
      );
    } finally {
      await superAdmin.users.remove(viewerId);
    }
  });
});
