import { readFile } from 'node:fs/promises';
import type { Venue } from '@indoor/domain';
import type { Download, Locator, Page } from '@playwright/test';
import { expect, test } from '../../../fixtures';
import { AdminShell } from '../../../pages/admin-shell';
import { currentLicenseId, devLicenseFile, restoreLicense, sql } from '../../../support/license';

const evidence = (name: string) => `evidence/T-622/${name}.png`;
const DISCLAIMER = 'Berdasarkan pencarian dan rute di peta, bukan jumlah orang.';
const OUTSIDE = 'Di luar peta saat ini (semua lantai)';
const WEEKDAYS = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];
// Lokasi yang tidak ada di peta: hitungannya hanya boleh muncul sebagai "di luar peta".
const GONE_LOCATION = '0a9b3f6e-1c2d-4e5f-8a9b-00000000dead';

test.describe.configure({ mode: 'serial' });

async function downloaded(page: Page, button: string): Promise<string> {
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: button }).click(),
  ]);
  return readFile(await (download as Download).path(), 'latin1');
}

const columnTexts = (table: Locator, column: number) =>
  table
    .locator('tbody tr:not([data-testid$="-outside"])')
    .evaluateAll(
      (rows, i) => rows.map((row) => row.children[i]?.textContent?.trim() ?? ''),
      column,
    );

const publishedVersion = (venueId: string) =>
  Number(
    sql(`select version from public.publications where venue_id = '${venueId}' and is_active`),
  );

/** Ruas tambahan di antara dua simpul lantai yang belum terhubung, agar bisa dihapus lagi. */
function addSpareEdge(floorId: string): string {
  return sql(`
    insert into public.nav_edges (venue_id, floor_id, from_node_id, to_node_id, length_m)
    select a.venue_id, a.floor_id, a.id, b.id, round(st_distancesphere(a.geom, b.geom)::numeric, 2)
    from public.nav_nodes a
    join public.nav_nodes b on b.floor_id = a.floor_id and b.id > a.id
    where a.floor_id = '${floorId}'
      and not exists (
        select 1 from public.nav_edges e
        where least(e.from_node_id, e.to_node_id) = a.id
          and greatest(e.from_node_id, e.to_node_id) = b.id
      )
    order by st_distancesphere(a.geom, b.geom)
    limit 1
    returning id`);
}

test.describe('T-622 Dasbor Keramaian', () => {
  test.afterEach(() => {
    sql('update public.system_settings set analytics_min_group_size = 5');
  });

  test('TC-CRW-07/08/10: angka peta, tabel, jam sibuk, CSV, dan PDF cocok dengan event uji', async ({
    page,
    loginAs,
    superAdmin,
    fullVenue,
  }) => {
    test.setTimeout(180_000);
    const venueId = fullVenue.venueId as Venue['id'];
    const { radiology, lab } = fullVenue.ids;
    const floorId = sql(`
      select f.floor_id from public.location_units u
      join public.features f on f.id = u.feature_id
      where u.location_id = '${radiology}' and u.is_primary`);
    const [edgeA = '', edgeB = '', edgeC = ''] = sql(
      `select id from public.nav_edges where floor_id = '${floorId}' order by id limit 3`,
    ).split('\n');
    const spare = addSpareEdge(floorId);
    await superAdmin.publications.publish(venueId);
    const first = publishedVersion(venueId);

    // Ruas tambahan dihapus lalu terbit ulang: hitungan versi lamanya tidak digambar (TC-CRW-08).
    sql(`delete from public.nav_edges where id = '${spare}'`);
    await superAdmin.publications.publish(venueId);
    const second = publishedVersion(venueId);
    expect(second).toBeGreaterThan(first);

    const day = 'current_date - 1';
    const weekday = WEEKDAYS[Number(sql(`select extract(isodow from ${day})`)) - 1];
    const daily = (metric: string, key: string, count: number) =>
      `('${venueId}', ${day}, '${metric}', '${key}', ${count})`;
    const edge = (version: number, id: string, count: number) =>
      `('${venueId}', ${day}, ${version}, '${id}', ${count})`;
    sql(`
      insert into public.analytics_rollups (venue_id, day) values ('${venueId}', ${day});
      insert into public.analytics_daily (venue_id, day, metric, key, count) values
        ${daily('location', radiology, 6)},
        ${daily('route_to', `location:${radiology}`, 5)},
        ${daily('location', lab, 2)},
        ${daily('route_to', `location:${GONE_LOCATION}`, 5)},
        ${daily('hour', 'route:9', 7)},
        ${daily('hour', 'route:10', 2)};
      insert into public.analytics_edge_daily (venue_id, day, snapshot_version, edge_id, count) values
        ${edge(first, edgeA, 9)},
        ${edge(second, edgeA, 5)},
        ${edge(second, edgeB, 6)},
        ${edge(first, edgeC, 3)},
        ${edge(first, spare, 8)};`);

    await loginAs('super_admin');
    await new AdminShell(page).selectVenue(fullVenue.name);
    await page.goto('/analytics');
    await page.getByRole('tab', { name: 'Keramaian' }).click();
    await expect(page).toHaveURL(/tab=crowd/);
    await expect(page.getByTestId('crowd-disclaimer')).toContainText(DISCLAIMER);

    // Laboratorium (2) dan jam 10 (2) di bawah ambang 5: tidak tampil.
    const places = page.getByTestId('crowd-places');
    await expect(columnTexts(places, 0)).resolves.toEqual(['Radiologi']);
    await expect(places.locator('tbody tr').first()).toHaveText(/Radiologi\s*6\s*5\s*11/);
    await expect(page.getByTestId('crowd-places-outside')).toHaveText(`${OUTSIDE}5`);

    // Ruas A digabung dari dua versi (9 + 5), ruas C (3) di bawah ambang, ruas yang dihapus (8)
    // dihitung di luar peta.
    const paths = page.getByTestId('crowd-paths');
    await expect(columnTexts(paths, 2)).resolves.toEqual(['14', '6']);
    await expect(page.getByTestId('crowd-paths-outside')).toHaveText(`${OUTSIDE}8`);
    await expect(page.getByTestId('crowd-peak')).toHaveText(`Puncak: ${weekday} 09.00–10.00 (7)`);
    await expect(page.getByTestId('crowd-map')).toHaveAttribute('data-map', 'idle');
    await page.screenshot({ path: evidence('01-tab-keramaian') });
    await page.getByRole('region', { name: 'Jam sibuk' }).scrollIntoViewIfNeeded();
    await page.screenshot({ path: evidence('02-jam-sibuk') });

    const csv = await downloaded(page, 'Export CSV');
    expect(csv).toContain(`Catatan,"${DISCLAIMER}"\r\n`);
    expect(csv).toContain('Radiologi,6,5,11\r\n');
    expect(csv).toContain(`${OUTSIDE},,,5\r\n`);
    expect(csv).toContain(`${OUTSIDE},,8\r\n`);
    expect(csv).not.toContain('Laboratorium');
    const lines = csv.split('\r\n');
    const pathCounts = lines
      .slice(lines.indexOf('Ruas jalur,Panjang (m),Rute melewati') + 1)
      .filter((line) => line.startsWith('dekat ') || line.startsWith('Ruas tanpa'))
      .map((line) => line.split(',').at(-1));
    expect(pathCounts).toEqual(['14', '6']);
    const hours = lines.findIndex((line) => line.startsWith('Jam sibuk: Rute dihitung'));
    const row = lines[hours + 1 + WEEKDAYS.indexOf(weekday ?? '')]?.split(',') ?? [];
    expect(row[0]).toBe(weekday);
    expect(row[10]).toBe('7');
    expect(row[11]).toBe('');
    expect(lines.filter((line) => line.startsWith('Jam sibuk:'))).toEqual([
      'Jam sibuk: Rute dihitung,00,01,02,03,04,05,06,07,08,09,10,11,12,13,14,15,16,17,18,19,20,21,22,23',
    ]);

    const pdf = await downloaded(page, 'Export PDF');
    expect(pdf.startsWith('%PDF-1.4')).toBe(true);
    expect(pdf).toContain(`(${DISCLAIMER}) Tj`);
    expect(pdf).toContain('(Radiologi) Tj');
    expect(pdf).toContain('(11) Tj');
    expect(pdf).toContain('(14) Tj');
    expect(pdf).not.toContain('Laboratorium');
  });

  test('TC-CRW-09: tanpa fitur lisensi Data keramaian tab terkunci dan data ditolak server', async ({
    page,
    loginAs,
    superAdmin,
    fullVenue,
  }) => {
    const original = currentLicenseId();
    try {
      await superAdmin.license.activateManual(await devLicenseFile());
      await expect(
        superAdmin.analytics.crowdFacts(
          fullVenue.venueId as Venue['id'],
          '2026-12-01',
          '2026-12-07',
        ),
      ).rejects.toMatchObject({ message: 'Data keramaian tidak termasuk paket lisensi ini.' });

      await loginAs('super_admin');
      await new AdminShell(page).selectVenue(fullVenue.name);
      await page.goto('/analytics?tab=crowd');
      const locked = page.getByTestId('crowd-locked');
      await expect(locked).toContainText('Data keramaian terkunci');
      await expect(locked).toContainText('Data keramaian tidak termasuk paket lisensi ini.');
      await expect(page.getByTestId('crowd-map')).toHaveCount(0);
      await expect(page.getByRole('button', { name: 'Export CSV' })).toHaveCount(0);
      await page.screenshot({ path: evidence('03-terkunci') });
    } finally {
      restoreLicense(original);
    }
  });

  test('TC-CRW-05: ambang anonimitas 2 ditolak di Pengaturan dan di server', async ({
    page,
    loginAs,
    superAdmin,
  }) => {
    await expect(superAdmin.systemSettings.update({ analyticsMinGroupSize: 2 })).rejects.toThrow();

    await loginAs('super_admin');
    await page.goto('/settings?tab=system');
    const field = page.getByLabel('Ambang anonimitas data keramaian');
    await expect(field).toHaveValue('5');
    await field.fill('2');
    await page.getByRole('button', { name: 'Simpan pengaturan' }).click();
    await expect(field).toHaveAttribute('aria-invalid', 'true');
    await expect(page.getByText('Isi angka 3–50, misalnya 5.')).toBeVisible();
    await field.scrollIntoViewIfNeeded();
    await page.screenshot({ path: evidence('04-ambang-ditolak') });
    expect(sql('select analytics_min_group_size from public.system_settings')).toBe('5');

    await field.fill('3');
    await page.getByRole('button', { name: 'Simpan pengaturan' }).click();
    await expect(page.getByText('Pengaturan sistem tersimpan')).toBeVisible();
    expect(sql('select analytics_min_group_size from public.system_settings')).toBe('3');
  });
});
