import type { PlacementInput, Venue } from '@indoor/domain';
import { ACCOUNTS } from '../../../accounts';
import { env } from '../../../env';
import { expect, test } from '../../../fixtures';
import { AdminShell } from '../../../pages/admin-shell';
import { DataTablePage } from '../../../pages/data-table';

const evidence = (name: string) => `evidence/T-623b/${name}.png`;
const HOUR = 3_600_000;
const XSS_TITLE = '<script>window.__xss=1</script>Diskon Kopi';
const PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  'base64',
);

function venueInput(offsetMs: number) {
  return new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
    .format(new Date(Date.now() + offsetMs))
    .replace(' ', 'T');
}

const base = (overrides: Partial<PlacementInput>): PlacementInput => ({
  kind: 'ad',
  slot: 'visitor_banner',
  title: { id: 'Iklan', en: '' },
  summary: { id: '', en: '' },
  imagePath: null,
  linkUrl: null,
  locationId: null,
  advertiserName: 'PT Contoh',
  startsAt: new Date(Date.now() - HOUR).toISOString(),
  endsAt: new Date(Date.now() + 24 * HOUR).toISOString(),
  priority: 0,
  featuredLocationIds: [],
  ...overrides,
});

test.describe('T-623b Iklan & Sponsor di Admin', () => {
  test('TC-ADS-01–05: Editor mengajukan, Admin menyetujui dan menolak, tercatat di audit', async ({
    page,
    loginAs,
    superAdmin,
    publishedVenue,
  }) => {
    test.setTimeout(120_000);
    const { venue } = publishedVenue;
    const venueId = venue.id as Venue['id'];
    const anonTitles = async () => {
      const response = await page.request.get(
        `${env.supabaseUrl}/rest/v1/placements?venue_id=eq.${venueId}&select=title_id`,
        { headers: { apikey: env.anonKey, authorization: `Bearer ${env.anonKey}` } },
      );
      return ((await response.json()) as { title_id: string }[]).map((p) => p.title_id);
    };

    // Editor: validasi, pratinjau berlabel, ajukan (TC-ADS-01, 02, 03).
    await loginAs('editor');
    await new AdminShell(page).selectVenue(venue.name);
    await page
      .getByRole('navigation', { name: 'Menu utama' })
      .getByRole('link', { name: 'Iklan & Sponsor' })
      .click();
    await expect(page.getByRole('heading', { name: 'Iklan & Sponsor' })).toBeVisible();
    await expect(page.getByText('Belum ada iklan')).toBeVisible();
    await expect(page.getByRole('tab', { name: 'Menunggu persetujuan' })).toHaveCount(0);

    await page.getByRole('button', { name: 'Tambah iklan' }).click();
    const dialog = page.getByRole('dialog', { name: 'Iklan baru' });
    await dialog.getByRole('button', { name: 'Simpan dan ajukan' }).click();
    await expect(dialog.getByText('Judul (Indonesia) wajib diisi.')).toBeVisible();
    await expect(dialog.getByText('Nama pengiklan wajib diisi.')).toBeVisible();
    await dialog.getByLabel('Mulai').fill(venueInput(HOUR));
    await dialog.getByLabel('Selesai').fill(venueInput(-HOUR));
    await expect(dialog.getByText('Waktu selesai harus setelah waktu mulai.')).toBeVisible();
    await dialog.getByLabel('Tautan (opsional)').fill('http://contoh.id');
    await expect(dialog.getByText('Tautan harus diawali https://.')).toBeVisible();
    await dialog.locator('#placement-image').setInputFiles({
      name: 'besar.png',
      mimeType: 'image/png',
      buffer: Buffer.alloc(2 * 1024 * 1024 + 1),
    });
    await expect(dialog.getByText('Gambar iklan terlalu besar. Maksimal 2 MB.')).toBeVisible();
    await page.screenshot({ path: evidence('01-validasi') });
    await dialog.getByRole('button', { name: 'Hapus gambar' }).click();
    await expect(dialog.getByText('Gambar iklan terlalu besar. Maksimal 2 MB.')).toHaveCount(0);

    await dialog.getByLabel('Judul (Indonesia)').fill(XSS_TITLE);
    await dialog.getByLabel('Nama pengiklan').fill('Kafe Contoh');
    await dialog.getByLabel('Mulai').fill(venueInput(-HOUR));
    await dialog.getByLabel('Selesai').fill(venueInput(48 * HOUR));
    await dialog.getByLabel('Tautan (opsional)').fill('https://contoh.id/promo');
    const card = dialog.getByRole('article', { name: 'Pratinjau kartu' });
    await expect(card.getByText('Iklan', { exact: true })).toBeVisible();
    await expect(card.getByRole('heading', { name: XSS_TITLE })).toBeVisible();
    await page.screenshot({ path: evidence('02-form-pratinjau') });
    await dialog.getByRole('button', { name: 'Simpan dan ajukan' }).click();
    await expect(page.getByText('Iklan diajukan untuk disetujui')).toBeVisible();
    const row = page.getByRole('row').filter({ hasText: 'Diskon Kopi' });
    await expect(row.getByRole('cell').first()).toHaveText(XSS_TITLE);
    await expect(row).toContainText('Menunggu persetujuan');
    expect(await page.evaluate(() => (window as { __xss?: number }).__xss)).toBeUndefined();
    expect(await anonTitles()).toEqual([]);
    await page.screenshot({ path: evidence('03-diajukan-editor') });

    // Admin: tolak tanpa alasan ditolak, setujui satu, tolak satu (TC-ADS-04).
    await superAdmin.placements
      .create(venueId, base({ title: { id: 'Promo Buku', en: '' } }))
      .then((p) => superAdmin.placements.submit(p.id));
    await new AdminShell(page).signOut(ACCOUNTS.editor.name);
    await loginAs('admin');
    await new AdminShell(page).selectVenue(venue.name);
    await page.goto('/placements?tab=review');
    await expect(page.getByRole('tab', { name: 'Menunggu persetujuan' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    await expect(page.getByRole('row')).toHaveCount(3);
    await page.screenshot({ path: evidence('04-antrean-admin') });
    await page
      .getByRole('row')
      .filter({ hasText: 'Promo Buku' })
      .getByRole('button', { name: 'Tolak' })
      .click();
    const reject = page.getByRole('dialog', { name: 'Tolak iklan' });
    await reject.getByRole('button', { name: 'Tolak iklan' }).click();
    await expect(reject.getByText('Alasan penolakan wajib diisi.')).toBeVisible();
    await reject.getByLabel('Alasan penolakan').fill('Gambar buram');
    await reject.getByRole('button', { name: 'Tolak iklan' }).click();
    await expect(page.getByText('Iklan ditolak')).toBeVisible();
    await page
      .getByRole('row')
      .filter({ hasText: 'Diskon Kopi' })
      .getByRole('button', { name: 'Setujui' })
      .click();
    await expect(page.getByText('Iklan disetujui')).toBeVisible();
    await expect(page.getByText('Tidak ada yang menunggu')).toBeVisible();
    expect(await anonTitles()).toEqual([XSS_TITLE]);

    await page.getByRole('tab', { name: 'Semua' }).click();
    await expect(page.getByRole('row').filter({ hasText: 'Promo Buku' })).toContainText(
      'Gambar buram',
    );
    await page.screenshot({ path: evidence('05-disetujui-ditolak') });

    // Editor mengubah iklan disetujui: kembali ke antrean dan hilang dari anon (TC-ADS-05).
    await new AdminShell(page).signOut(ACCOUNTS.admin.name);
    await loginAs('editor');
    await new AdminShell(page).selectVenue(venue.name);
    await page.goto('/placements');
    await page
      .getByRole('row')
      .filter({ hasText: 'Diskon Kopi' })
      .getByRole('button', { name: 'Ubah' })
      .click();
    const edit = page.getByRole('dialog', { name: 'Ubah iklan' });
    await expect(edit.getByText('Iklan ini sudah disetujui.')).toBeVisible();
    await edit.getByLabel('Nama pengiklan').fill('Kafe Contoh Baru');
    await edit.getByRole('button', { name: 'Simpan draf' }).click();
    await expect(page.getByText('Iklan disimpan')).toBeVisible();
    await expect(page.getByRole('row').filter({ hasText: 'Diskon Kopi' })).toContainText(
      'Menunggu persetujuan',
    );
    expect(await anonTitles()).toEqual([]);
    await page.screenshot({ path: evidence('06-diubah-kembali-antrean') });

    // Tercatat di audit dengan modul Iklan & Sponsor.
    const audit = await superAdmin.audit.listPage({
      q: '',
      page: 0,
      size: 50,
      filters: {
        actions: [],
        modules: ['placements'],
        userId: null,
        from: null,
        to: null,
        timeZone: 'Asia/Jakarta',
      },
    });
    const statuses = audit.rows.flatMap((event) => {
      const change = (event.details.changes as Record<string, { to?: unknown }> | undefined)
        ?.status;
      return change?.to ? [String(change.to)] : [];
    });
    expect(statuses).toEqual(expect.arrayContaining(['pending_review', 'approved', 'rejected']));
  });

  test('TC-SEC-82: Viewer hanya membaca', async ({ page, loginAs, superAdmin, publishedVenue }) => {
    const { venue } = publishedVenue;
    await superAdmin.placements.create(
      venue.id as Venue['id'],
      base({ title: { id: 'Bazar Buku', en: '' } }),
    );
    await loginAs('viewer');
    await new AdminShell(page).selectVenue(venue.name);
    await page.goto('/placements');
    await expect(page.getByText('Mode baca')).toBeVisible();
    await expect(page.getByRole('row').filter({ hasText: 'Bazar Buku' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Tambah iklan' })).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Ubah' })).toHaveCount(0);
    await expect(page.getByRole('tab', { name: 'Menunggu persetujuan' })).toHaveCount(0);
    await page.screenshot({ path: evidence('07-viewer-baca') });
  });

  test('saring jenis dan tanggal; gambar dari pustaka media; lokasi unggulan wajib', async ({
    page,
    loginAs,
    superAdmin,
    publishedVenue,
  }) => {
    test.setTimeout(90_000);
    const { venue } = publishedVenue;
    const venueId = venue.id as Venue['id'];
    await superAdmin.locations.uploadFieldImage(venueId, new Blob([PNG], { type: 'image/png' }));
    // 10–12 Maret 2030, 09.00 WIB.
    await superAdmin.placements.create(
      venueId,
      base({
        kind: 'sponsor',
        title: { id: 'Sponsor Maret', en: '' },
        startsAt: '2030-03-10T02:00:00Z',
        endsAt: '2030-03-12T02:00:00Z',
      }),
    );
    await superAdmin.placements.create(venueId, base({ title: { id: 'Iklan Sekarang', en: '' } }));

    await loginAs('editor');
    await new AdminShell(page).selectVenue(venue.name);
    await page.goto('/placements');
    const table = new DataTablePage(page, 'Iklan & Sponsor');
    await table.expectTotal(2);
    await table.check('Jenis', ['Sponsor']);
    await table.expectTotal(1);
    await table.dateRange('Tanggal', '2030-03-13', '2030-03-13');
    await table.expectTotal(0);
    await table.dateRange('Tanggal', '2030-03-12', '2030-03-12');
    await table.expectTotal(1);
    await expect(table.rows.first()).toContainText('Sponsor Maret');
    await page.screenshot({ path: evidence('09-saring-jenis-tanggal') });

    await page.getByRole('button', { name: 'Tambah iklan' }).click();
    const dialog = page.getByRole('dialog', { name: 'Iklan baru' });
    await dialog.getByLabel('Judul (Indonesia)').fill('Lencana Kopi');
    await dialog.getByLabel('Nama pengiklan').fill('Kafe Contoh');
    await dialog.getByRole('combobox', { name: 'Tempat tayang' }).click();
    await page.getByRole('option', { name: 'Lencana lokasi unggulan' }).click();
    await dialog.getByRole('button', { name: 'Simpan draf' }).click();
    await expect(dialog.getByText('Pilih minimal satu lokasi unggulan.')).toBeVisible();
    await dialog.getByRole('checkbox', { name: 'Tautkan Radiologi' }).check();
    await expect(dialog.getByText('Pilih minimal satu lokasi unggulan.')).toHaveCount(0);

    await dialog.getByRole('button', { name: 'Pilih dari pustaka media' }).click();
    const picker = page.getByRole('dialog', { name: 'Pilih gambar iklan' });
    await picker.getByRole('list', { name: 'Gambar pustaka' }).getByRole('button').first().click();
    await picker.getByRole('button', { name: 'Pakai 1 gambar' }).click();
    const card = dialog.getByRole('article', { name: 'Pratinjau kartu' });
    await expect(card.locator('img')).toHaveAttribute('src', new RegExp(`/locations/${venueId}/`));
    await page.screenshot({ path: evidence('10-pustaka-media') });
    await dialog.getByRole('button', { name: 'Simpan draf' }).click();
    await expect(page.getByText('Iklan disimpan')).toBeVisible();

    // Iklan memakai salinan di folder iklan, bukan berkas pustaka yang bisa diganti.
    const saved = await superAdmin.placements.listPage(venueId, {
      q: 'Lencana Kopi',
      filters: { statuses: [], slots: [] },
      page: 0,
      size: 5,
    });
    expect(saved.rows).toHaveLength(1);
    expect(saved.rows[0]?.imagePath).toMatch(new RegExp(`^placements/${venueId}/`));
    expect(saved.rows[0]?.featuredLocationIds).toHaveLength(1);
  });
});
