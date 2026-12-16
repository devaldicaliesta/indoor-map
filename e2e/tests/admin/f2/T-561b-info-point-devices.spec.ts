import type { Venue } from '@indoor/domain';
import { ACCOUNTS } from '../../../accounts';
import { env } from '../../../env';
import { expect, test } from '../../../fixtures';
import { AdminShell } from '../../../pages/admin-shell';
import { DataTablePage } from '../../../pages/data-table';
import { sql } from '../../../support/license';

const shot = (name: string) => `evidence/T-561b/${name}.png`;

test.describe('T-561b Perangkat Info Point di Admin', () => {
  test('TC-DEV-01..03: Admin mem-pairing perangkat, melihat Online/Offline, memuat ulang; tercatat di Log audit', async ({
    page,
    browser,
    loginAs,
    fullVenue,
    superAdmin,
  }) => {
    test.setTimeout(240_000);
    const venueId = fullVenue.venueId as Venue['id'];
    const infoPointId = fullVenue.ids.lobbyInfoPoint;
    await superAdmin.publications.publish(venueId);
    const [code, name] = sql(
      `select code || '|' || name from public.info_points where id = '${infoPointId}'`,
    ).split('|') as [string, string];
    sql(`update public.info_points set default_language = 'id' where id = '${infoPointId}'`);

    await loginAs('admin');
    await new AdminShell(page).selectVenue(fullVenue.name);
    await page.goto('/origin-points?tab=info-points');
    const row = page.getByRole('row').filter({ hasText: name });
    // Aksi perangkat ada di menu "Aksi lain" baris itu; menu ditutup lagi dengan Escape.
    const menuItem = async (label: string) => {
      await row.getByRole('button', { name: `Aksi lain ${name}` }).click();
      return page.getByRole('menuitem', { name: label });
    };
    await expect(row).toContainText('Belum di-pairing');
    await expect(await menuItem('Muat ulang perangkat')).toHaveAttribute('aria-disabled', 'true');
    await page.keyboard.press('Escape');

    // Venue contoh tidak mewajibkan pairing (instalasi lama); Admin menyalakannya.
    const required = page.getByRole('checkbox', { name: /Wajib pairing/ });
    await expect(required).not.toBeChecked();
    await required.check();
    await expect(page.getByText('Info Point wajib di-pairing')).toBeVisible();
    await expect
      .poll(() =>
        sql(`select info_point_pairing_required from public.venues where id = '${venueId}'`),
      )
      .toBe('t');

    // TC-DEV-01: kode dari dialog Admin dipakai di perangkat.
    await (await menuItem('Pairing perangkat…')).click();
    const dialog = page.getByRole('dialog', { name: `Pairing perangkat ${name}` });
    const output = dialog.getByRole('status', { name: 'Kode pairing' });
    await expect(output).toHaveText(/^[A-HJKMNP-Z2-9]{4}-[A-HJKMNP-Z2-9]{4}$/);
    await expect(dialog).toHaveCSS('opacity', '1');
    await page.screenshot({ path: shot('01-dialog-kode-pairing') });
    const pairingCode = (await output.textContent()) ?? '';
    await dialog.getByRole('button', { name: 'Selesai' }).click();

    const device = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
    await device.goto(`${env.visitorUrl}/ip/${code}?venue=${venueId}`);
    const pairing = device.getByRole('form', { name: 'Pairing perangkat' });
    await pairing.getByLabel('Kode pairing').fill(pairingCode);
    await pairing.getByLabel('Kode pairing').press('Enter');
    await expect(device.getByTestId('venue-map')).toHaveAttribute('data-ready', 'true', {
      timeout: 30_000,
    });

    // Status Online beserta versi peta yang dimuat, terbaca tanpa muat ulang halaman Admin.
    await expect(row).toContainText('Online', { timeout: 45_000 });
    await expect(row).toContainText(/peta v\d+/, { timeout: 45_000 });

    // TC-DEV-03: muat ulang dari Admin sampai ke perangkat.
    await device.evaluate(() => {
      (window as unknown as { beforeReload?: boolean }).beforeReload = true;
    });
    const reload = await menuItem('Muat ulang perangkat');
    await expect(reload).not.toHaveAttribute('aria-disabled', 'true');
    await expect(page.getByRole('menu')).toHaveCSS('opacity', '1');
    await page.screenshot({ path: shot('02-perangkat-online') });
    await reload.click();
    await expect(page.getByText(`Permintaan muat ulang dikirim ke ${name}`)).toBeVisible();
    await expect
      .poll(
        () =>
          device
            .evaluate(() => (window as unknown as { beforeReload?: boolean }).beforeReload ?? false)
            .catch(() => true),
        { timeout: 45_000 },
      )
      .toBe(false);

    // TC-DEV-02: perangkat mati; tanpa heartbeat lebih dari 2 menit statusnya Offline.
    await device.close();
    sql(
      `update public.info_points set last_heartbeat_at = now() - interval '3 minutes' where id = '${infoPointId}'`,
    );
    await page.reload();
    await expect(row).toContainText('Offline');
    await page.screenshot({ path: shot('03-perangkat-offline') });

    // Cabut perangkat: kembali "Belum di-pairing".
    await (await menuItem('Cabut perangkat…')).click();
    const revoke = page.getByRole('dialog', { name: `Cabut perangkat ${name}?` });
    await revoke.getByRole('button', { name: 'Cabut perangkat' }).click();
    await expect(revoke).toHaveCount(0);
    await expect(row).toContainText('Belum di-pairing');

    // Pairing, muat ulang, dan cabut tercatat di Log audit modul Peta (dibaca Super Admin).
    await new AdminShell(page).signOut(ACCOUNTS.admin.name);
    await loginAs('super_admin');
    await page.goto('/settings');
    await page.getByRole('tab', { name: 'Catatan' }).click();
    const audit = new DataTablePage(page, 'Log audit');
    await audit.ready();
    await audit.searchFor(code);
    // Tabel tetap menampilkan halaman lama selama pencarian dimuat; tunggu sampai semua baris
    // milik Info Point ini agar gambar bukti tidak memotret hasil sebelum disaring. Hanya baris
    // langsung tabel: rincian "Lihat n perubahan" berisi tabel bersarang.
    const eventRows = audit.table.locator(':scope > tbody > tr');
    await expect(eventRows.filter({ hasNotText: name })).toHaveCount(0);
    for (const label of [
      'Perangkat Info Point di-pairing',
      'Info Point dimuat ulang',
      'Perangkat Info Point dicabut',
    ]) {
      await expect(audit.rows.filter({ hasText: label }).first()).toContainText(name);
    }
    await page.screenshot({ path: shot('04-log-audit'), fullPage: true });
  });

  test('TC-SEC-77: Editor tidak melihat aksi perangkat', async ({ page, loginAs, fullVenue }) => {
    const infoPointId = fullVenue.ids.lobbyInfoPoint;
    const name = sql(`select name from public.info_points where id = '${infoPointId}'`);
    await loginAs('editor');
    await new AdminShell(page).selectVenue(fullVenue.name);
    await page.goto('/origin-points?tab=info-points');
    const row = page.getByRole('row').filter({ hasText: name });
    await expect(row.getByRole('button', { name: 'Ubah' })).toBeVisible();
    await row.getByRole('button', { name: `Aksi lain ${name}` }).click();
    await expect(page.getByRole('menuitem', { name: 'Salin URL Info Point' })).toBeVisible();
    await expect(page.getByRole('menuitem', { name: /perangkat/ })).toHaveCount(0);
    await page.keyboard.press('Escape');
    await expect(page.getByRole('checkbox', { name: /Wajib pairing/ })).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Muat ulang semua Info Point' })).toHaveCount(0);
  });
});
