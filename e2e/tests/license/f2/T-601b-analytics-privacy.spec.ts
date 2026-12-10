import type { Venue } from '@indoor/domain';
import type { Browser } from '@playwright/test';
import { env } from '../../../env';
import { expect, test } from '../../../fixtures';
import { sql } from '../../../support/license';

const evidence = (name: string) => `evidence/T-601/${name}.png`;
const PHONE = { viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true };

// Pengaturan analitik berlaku untuk seluruh instalasi.
test.describe.configure({ mode: 'serial' });

async function phone(browser: Browser, locale: string) {
  const context = await browser.newContext({ ...PHONE, locale });
  return { context, page: await context.newPage() };
}

test.describe('T-601b Analitik (UU PDP)', () => {
  test.afterAll(() => {
    sql(`update public.system_settings set analytics_enabled = false,
      analytics_notice_id = default, analytics_notice_en = default,
      analytics_raw_retention_days = default, analytics_daily_retention_days = default`);
  });

  test('TC-KOM-08: pemberitahuan privasi tampil dalam bahasa Indonesia dan Inggris saat analitik aktif', async ({
    browser,
    superAdmin,
    fullVenue,
  }) => {
    test.setTimeout(120_000);
    const venueId = fullVenue.venueId as Venue['id'];
    await superAdmin.systemSettings.update({
      analyticsEnabled: true,
      analyticsNotice: {
        id: 'Kami mencatat statistik anonim T-601b.',
        en: 'We record anonymous statistics T-601b.',
      },
    });
    await superAdmin.publications.publish(venueId);

    const english = await phone(browser, 'en-US');
    await english.page.goto(`${env.visitorUrl}/v/${venueId}?lang=en`);
    const noticeEn = english.page.getByRole('region', { name: 'Privacy notice' });
    await expect(noticeEn).toContainText('We record anonymous statistics T-601b.');
    await expect(noticeEn.getByRole('button', { name: 'OK' })).toBeVisible();
    await expect(noticeEn.getByRole('button', { name: 'Decline' })).toBeVisible();
    await english.page.screenshot({ path: evidence('07-pemberitahuan-privasi-en') });
    await english.context.close();

    const indonesian = await phone(browser, 'id-ID');
    await indonesian.page.goto(`${env.visitorUrl}/v/${venueId}?lang=id`);
    const noticeId = indonesian.page.getByRole('region', { name: 'Pemberitahuan privasi' });
    await expect(noticeId).toContainText('Kami mencatat statistik anonim T-601b.');
    await expect(noticeId.getByRole('button', { name: 'Oke' })).toBeVisible();
    await expect(noticeId.getByRole('button', { name: 'Tolak' })).toBeVisible();
    await indonesian.page.screenshot({ path: evidence('08-pemberitahuan-privasi-id') });
    await indonesian.context.close();
  });

  test('TC-KOM-02: masa simpan analitik diubah di Pengaturan Sistem, data lama dihapus job server', async ({
    page,
    loginAs,
    superAdmin,
    fullVenue,
  }) => {
    test.setTimeout(120_000);
    const venueId = fullVenue.venueId as Venue['id'];
    await loginAs('super_admin');
    await page.goto('/settings?tab=system');
    const raw = page.getByLabel('Masa simpan data mentah (hari)');
    const daily = page.getByLabel('Masa simpan ringkasan harian (hari)');
    await expect(raw).toHaveValue('90');
    await expect(daily).toHaveValue('730');

    await raw.fill('3');
    await page.getByRole('button', { name: 'Simpan pengaturan' }).click();
    await expect(page.getByText('Isi angka 7–365 hari')).toBeVisible();

    await raw.fill('30');
    await daily.fill('60');
    await page.getByRole('button', { name: 'Simpan pengaturan' }).click();
    await expect(page.getByText('Pengaturan sistem tersimpan')).toBeVisible();
    await page.reload();
    await expect(page.getByLabel('Masa simpan data mentah (hari)')).toHaveValue('30');
    await expect(page.getByLabel('Masa simpan ringkasan harian (hari)')).toHaveValue('60');
    await page.getByRole('heading', { name: 'Analitik pengunjung' }).scrollIntoViewIfNeeded();
    await page.screenshot({ path: evidence('09-pengaturan-masa-simpan-analitik') });
    const settings = await superAdmin.systemSettings.get();
    expect([settings.analyticsRawRetentionDays, settings.analyticsDailyRetentionDays]).toEqual([
      30, 60,
    ]);

    sql(`insert into public.analytics_events (venue_id, occurred_at, kind, source, language, device)
      values ('${venueId}', now() - interval '31 days', 'visit', 'direct', 'id', 'mobile'),
             ('${venueId}', now() - interval '29 days', 'visit', 'link', 'en', 'tablet');
      insert into public.analytics_daily (venue_id, day, metric, key, count)
      values ('${venueId}', current_date - 61, 'kind', 'visit', 5),
             ('${venueId}', current_date - 59, 'kind', 'visit', 7)`);
    sql('select app.analytics_rollup()');
    expect(
      sql(`select string_agg(source::text, ',') from public.analytics_events
        where venue_id = '${venueId}' and occurred_at < now() - interval '28 days'`),
    ).toBe('link');
    expect(
      sql(`select string_agg(count::text, ',') from public.analytics_daily
        where venue_id = '${venueId}' and day < current_date - 58`),
    ).toBe('7');
  });
});
