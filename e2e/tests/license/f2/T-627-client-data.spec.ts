import { readFile } from 'node:fs/promises';
import type { Venue } from '@indoor/domain';
import type { Download, Page } from '@playwright/test';
import { expect, test } from '../../../fixtures';
import { AdminShell } from '../../../pages/admin-shell';
import { sql } from '../../../support/license';
import { pdfText } from '../../../support/pdf-text';

const evidence = (name: string) => `evidence/T-627/${name}.png`;

async function downloaded(page: Page, button: string): Promise<string> {
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: button }).click(),
  ]);
  return readFile(await (download as Download).path(), 'utf8');
}

async function pickRange(page: Page, days: number) {
  await page.getByRole('combobox', { name: 'Periode' }).click();
  await page.getByRole('option', { name: `${days} hari terakhir` }).click();
}

test.describe.configure({ mode: 'serial' });

test.describe('T-627–T-629 Data untuk klien', () => {
  test('kinerja lokasi, perbandingan periode, pencarian tanpa hasil menjadi alias, okupansi', async ({
    page,
    loginAs,
    superAdmin,
    fullVenue,
  }) => {
    test.setTimeout(180_000);
    const venueId = fullVenue.venueId as Venue['id'];
    const { radiology } = fullVenue.ids;
    await superAdmin.publications.publish(venueId);

    // Periode 7 hari: hari -2 masuk periode ini, hari -10 masuk periode pembanding. Selisih zona
    // waktu venue terhadap tanggal database paling banyak satu hari, jadi keduanya tetap aman.
    const now = 'current_date - 2';
    const before = 'current_date - 10';
    const daily = (day: string, metric: string, key: string, count: number) =>
      `('${venueId}', ${day}, '${metric}', '${key}', ${count})`;
    sql(`
      insert into public.analytics_rollups (venue_id, day) values
        ('${venueId}', ${now}), ('${venueId}', ${before});
      insert into public.analytics_daily (venue_id, day, metric, key, count) values
        ${daily(now, 'kind', 'visit', 8)},
        ${daily(before, 'kind', 'visit', 4)},
        ${daily(now, 'location', radiology, 6)},
        ${daily(now, 'route_to', `location:${radiology}`, 4)},
        ${daily(before, 'location', radiology, 5)},
        ${daily(now, 'kind', 'search', 3)},
        ${daily(now, 'search_empty', 'zzzqqq', 3)};`);

    await loginAs('super_admin');
    await new AdminShell(page).selectVenue(fullVenue.name);

    // Ringkasan: perubahan dibanding periode sebelumnya.
    await page.goto('/analytics');
    await pickRange(page, 7);
    await expect(page.getByTestId('total-visit')).toHaveText('8');
    await expect(
      page.getByRole('region', { name: 'Kunjungan' }).getByTestId('total-change'),
    ).toHaveText('+100% dari 4 periode sebelumnya');
    await page.screenshot({ path: evidence('01-ringkasan-perubahan') });

    // Pencarian tanpa hasil: daftar lengkap dan jadikan alias Radiologi.
    await page.getByRole('button', { name: /Pencarian tanpa hasil: lihat semua/ }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog.getByRole('row', { name: /zzzqqq/ })).toContainText(
      'Belum ditindaklanjuti',
    );
    await page.screenshot({ path: evidence('02-pencarian-tanpa-hasil') });
    await dialog.getByRole('button', { name: 'Jadikan alias…' }).click();
    await dialog.getByLabel('Cari lokasi').fill('Radiologi');
    await dialog.getByRole('radio', { name: 'Radiologi', exact: true }).check();
    await dialog.getByRole('button', { name: 'Tambahkan alias' }).click();
    await expect(dialog.getByRole('row', { name: /zzzqqq/ })).toContainText('Sudah alias');
    expect(
      sql(
        `select count(*) from public.search_aliases where location_id = '${radiology}' and keyword = 'zzzqqq'`,
      ),
    ).toBe('1');
    await page.keyboard.press('Escape');

    // Kinerja lokasi: Radiologi 6 dibuka + 4 rute = 10, sebelumnya 5.
    await page.getByRole('tab', { name: 'Kinerja lokasi' }).click();
    await expect(page).toHaveURL(/tab=locations/);
    const table = page.getByTestId('location-performance');
    await expect(table).toBeVisible();
    await pickRange(page, 7);
    await expect(table.getByRole('row', { name: /Radiologi/ })).toHaveText(
      /Radiologi.*6\s*4\s*10\s*5\s*\+100%/,
    );
    await expect(page.getByTestId('location-performance-summary')).toContainText(
      'tidak dibuka dan tidak dituju',
    );
    await page.screenshot({ path: evidence('03-kinerja-lokasi'), fullPage: true });
    const csv = await downloaded(page, 'Export CSV');
    expect(csv).toContain(
      'Lokasi,Kategori,Dibuka,Rute ke sini,Total,Total sebelumnya,Perubahan (%)',
    );
    expect(csv).toMatch(/\r\nRadiologi,[^\r\n]*,6,4,10,5,100\r\n/);

    // Okupansi ruang di Dasbor dari versi terbit.
    await page.goto('/dashboard');
    const occupancy = page.getByTestId('occupancy-section');
    await expect(occupancy.getByRole('heading', { name: 'Okupansi ruang' })).toBeVisible();
    await expect(page.getByTestId('occupancy-total')).toHaveText(
      '3,8% luas terisi · 2 dari 56 unit · 8.195,66 m² kosong',
    );
    await occupancy.scrollIntoViewIfNeeded();
    await page.screenshot({ path: evidence('04-okupansi-ruang'), fullPage: true });
    const occupancyCsv = await (async () => {
      const [download] = await Promise.all([
        page.waitForEvent('download'),
        occupancy.getByRole('button', { name: 'Export CSV' }).click(),
      ]);
      return readFile(await download.path(), 'utf8');
    })();
    expect(occupancyCsv).toContain(
      '\r\nGedung Utama,GF,16,2,0,14,0,2571.35,321.60,2249.75,0.00,12.5\r\n',
    );
    expect(occupancyCsv).toContain(
      '\r\nSemua gedung,Total,56,2,0,54,0,8517.26,321.60,8195.66,0.00,3.8\r\n',
    );

    const [pdf] = await Promise.all([
      page.waitForEvent('download'),
      occupancy.getByRole('button', { name: 'Export PDF' }).click(),
    ]);
    expect(pdf.suggestedFilename()).toBe('okupansi-v1.pdf');
    const sheets = await pdfText(await pdf.path());
    expect(sheets.length).toBeGreaterThan(1);
    expect(sheets.every((sheet) => sheet.width === 842 && sheet.height === 595)).toBe(true);
    const printed = sheets
      .flatMap((sheet) => sheet.strings)
      .join(' ')
      .replace(/\s+/g, ' ');
    expect(printed).toContain(`Okupansi ruang ${fullVenue.name} Dari versi terbit v1.`);
    expect(printed).toContain('3,8% luas terisi · 2 dari 56 unit · 8.195,66 m² kosong');
    expect(printed).toContain('Gedung Utama: 4,2% luas terisi · 2 dari 48 unit');
    expect(printed).toContain('GF 16 2 0 14 0 2.571,35 m² 321,6 m² 2.249,75 m² 12,5%');
    expect(printed).toContain('Unit tidak terisi (54)');
    const screenRows = await occupancy
      .locator('tbody tr')
      .evaluateAll((found) =>
        found.map((row) => [...row.children].map((cell) => cell.textContent?.trim()).join(' ')),
      );
    expect(screenRows).toHaveLength(60);
    for (const row of screenRows) expect(printed).toContain(row);
  });
});
