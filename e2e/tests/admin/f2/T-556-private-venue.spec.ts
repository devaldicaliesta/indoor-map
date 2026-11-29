import { ACCOUNTS } from '../../../accounts';
import { env } from '../../../env';
import { expect, test } from '../../../fixtures';
import { AdminShell } from '../../../pages/admin-shell';

const evidence = (name: string) => `evidence/T-556/${name}`;

test.describe('T-556 Peta privat', () => {
  test('TC-NVX-11 venue privat menolak tanpa login; Viewer venue itu membukanya setelah masuk', async ({
    page,
    browser,
    loginAs,
    superAdmin,
    publishedVenue,
  }) => {
    test.setTimeout(150_000);
    const { venue } = publishedVenue;
    const snapshots = `${env.supabaseUrl}/storage/v1/object/public/snapshots/${venue.id}`;
    const before = await superAdmin.snapshots.latest(venue.id);
    const graphPath = before.graphPath ?? '';
    expect(graphPath).not.toBe('');
    const radiology = before.locations.find((l) => l.name === 'Radiologi');
    expect(radiology).toBeDefined();

    await loginAs('super_admin');
    await new AdminShell(page).selectVenue(venue.name);
    await page.goto('/publish');
    const access = page.getByRole('region', { name: 'Akses peta' });
    await access.getByRole('radio', { name: /Privat/ }).check();
    await access.getByRole('button', { name: 'Simpan akses peta' }).click();
    await expect(page.getByText('Peta kini privat')).toBeVisible({ timeout: 30_000 });
    await expect(
      page.getByRole('region', { name: 'Bagikan dan embed' }).getByText(/Peta privat: tautan/),
    ).toBeVisible();
    await access.scrollIntoViewIfNeeded();
    await page.screenshot({ path: evidence('04-admin-akses-privat.png'), fullPage: true });

    const anon = await browser.newContext({ baseURL: env.visitorUrl });
    try {
      const visitor = await anon.newPage();
      const latest = await visitor.request.get(`${snapshots}/latest.json`);
      expect(await latest.json()).toEqual({ private: true });
      expect((await visitor.request.get(`${snapshots}/v1.json`)).status()).toBeGreaterThanOrEqual(
        400,
      );
      expect(
        (await visitor.request.get(`${snapshots}/${graphPath}`)).status(),
      ).toBeGreaterThanOrEqual(400);
      expect(
        (
          await visitor.request.get(
            `${env.supabaseUrl}/storage/v1/object/public/private-snapshots/${venue.id}/latest.json`,
          )
        ).status(),
      ).toBeGreaterThanOrEqual(400);
      expect(
        (
          await visitor.request.get(
            `${env.supabaseUrl}/storage/v1/object/authenticated/private-snapshots/${venue.id}/latest.json`,
            { headers: { apikey: env.anonKey, authorization: `Bearer ${env.anonKey}` } },
          )
        ).status(),
      ).toBeGreaterThanOrEqual(400);
      const publications = await visitor.request.get(
        `${env.supabaseUrl}/rest/v1/publications?select=id&venue_id=eq.${venue.id}`,
        { headers: { apikey: env.anonKey } },
      );
      expect(await publications.json()).toEqual([]);

      await visitor.goto(`/minimap/v/${venue.id}?loc=${radiology?.id}`);
      await expect(visitor.getByText('Peta ini privat. Buka peta untuk masuk.')).toBeVisible();

      await visitor.goto(`/v/${venue.id}`);
      const gate = visitor.getByRole('form', { name: 'Peta privat' });
      await expect(gate).toBeVisible({ timeout: 30_000 });
      await expect(visitor.getByTestId('venue-map')).toHaveCount(0);
      await visitor.screenshot({ path: evidence('05-visitor-privat-tanpa-login.png') });

      await gate.getByLabel('Email').fill(ACCOUNTS.viewer.email);
      await gate.getByLabel('Password').fill('salah-sekali');
      await gate.getByRole('button', { name: 'Masuk' }).click();
      await expect(visitor.getByRole('alert')).toHaveText('Email atau password salah.');

      await gate.getByLabel('Password').fill(env.password);
      await gate.getByRole('button', { name: 'Masuk' }).click();
      await expect(visitor.getByTestId('venue-map')).toHaveAttribute('data-ready', 'true', {
        timeout: 30_000,
      });
      await visitor.getByRole('searchbox', { name: 'Cari lokasi' }).fill('radiologi');
      await expect(visitor.getByText('1 hasil', { exact: true })).toBeVisible();
      await visitor.screenshot({ path: evidence('06-visitor-privat-setelah-login-viewer.png') });

      await visitor.getByRole('button', { name: 'Informasi peta' }).click();
      await expect(visitor.getByText(`Masuk sebagai ${ACCOUNTS.viewer.email}`)).toBeVisible();
      await visitor.screenshot({ path: evidence('07-visitor-privat-akun-dan-keluar.png') });
      await visitor.getByRole('button', { name: 'Keluar' }).click();
      await expect(visitor.getByRole('form', { name: 'Peta privat' })).toBeVisible({
        timeout: 30_000,
      });
    } finally {
      await anon.close();
      await superAdmin.venues.setPrivacy(venue.id, false);
    }
  });
});
