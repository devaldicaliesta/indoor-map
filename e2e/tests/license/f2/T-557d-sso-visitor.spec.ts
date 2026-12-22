import type { DataClient } from '@indoor/data';
import { totpCode } from '@indoor/data/testing/totp';
import type { AppRole, Venue } from '@indoor/domain';
import { buildRouteGraph, planRoute, roundStepDistance } from '@indoor/routing';
import type { Page } from '@playwright/test';
import { ACCOUNTS } from '../../../accounts';
import { env } from '../../../env';
import { expect, test } from '../../../fixtures';
import { VisitorPage } from '../../../pages/visitor-page';
import { sql } from '../../../support/license';
import { enroll } from '../../../support/mfa';
import {
  fillIdpLogin,
  idpMetadata,
  removeSsoData,
  SSO_DOMAIN,
  ssoSignIn,
} from '../../../support/sso-idp/idp';
import { shownDistance, walkedEdgeIds } from '../../../support/visitor-route';

const shot = (name: string) => `evidence/T-557d/${name}.png`;
const EMAIL = `sari@${SSO_DOMAIN}`;
const PHONE = { viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true };

const resetMfaPolicy = () =>
  sql(`update public.system_settings set mfa_required_roles = '{}' where id`);

async function registerSari(superAdmin: DataClient, role: AppRole) {
  await superAdmin.sso.addProvider({ metadataXml: await idpMetadata(), domains: [SSO_DOMAIN] });
  const [provider] = await superAdmin.sso.providers();
  if (!provider) throw new Error('Penyedia SSO tidak tersimpan.');
  await superAdmin.sso.registerAccount({
    providerId: provider.id,
    email: EMAIL,
    fullName: 'Sari Wulandari',
    role,
  });
  const sari = (await superAdmin.profiles.list()).find((p) => p.email === EMAIL);
  if (!sari) throw new Error('Akun SSO tidak terdaftar.');
  return sari;
}

/** Dari formulir password Visitor ke IdP dan kembali. */
async function visitorSso(page: Page) {
  await page.getByRole('button', { name: 'Masuk dengan SSO' }).click();
  await page.getByLabel('Email kantor').fill(EMAIL);
  await page.getByRole('button', { name: 'Lanjut ke SSO' }).click();
  await fillIdpLogin(page, 'sari');
}

// Penyedia SSO berlaku untuk seluruh instalasi, jadi spec ini ikut proyek serial `license`.
test.describe.configure({ mode: 'serial' });

test.describe('T-557d SSO di Visitor', () => {
  test.beforeAll(idpMetadata);
  test.beforeEach(removeSsoData);
  test.afterEach(() => {
    removeSsoData();
    resetMfaPolicy();
  });

  test('TC-NVX-16: staf masuk lewat SSO, kembali ke rute yang sama, dan lewat jalur staf', async ({
    browser,
    superAdmin,
    fullVenue,
  }) => {
    test.setTimeout(180_000);
    const venueId = fullVenue.venueId as Venue['id'];
    await superAdmin.publications.publish(venueId);
    const snapshot = await superAdmin.snapshots.latestWithGraph(venueId);
    const origin = snapshot.originPoints.find((p) => p.name === 'Lobi Utama');
    if (!origin) throw new Error('Lobi Utama tidak ada.');
    const plan = planRoute(
      buildRouteGraph(snapshot),
      snapshot,
      { kind: 'origin_point', code: origin.code },
      { kind: 'location', locationId: fullVenue.ids.radiology },
    );
    if (!plan.ok) throw new Error(`Rute awal gagal: ${plan.reason}`);
    const plain = roundStepDistance(plan.route.distanceM);

    const context = await browser.newContext({ baseURL: env.visitorUrl, ...PHONE });
    try {
      const page = await context.newPage();
      const visitor = new VisitorPage(page);
      const link = `/v/${venueId}?o=${origin.code}&to=${fullVenue.ids.radiology}`;
      const openStaffForm = async () => {
        await page.goto(link);
        await expect(visitor.map).toHaveAttribute('data-ready', 'true', { timeout: 30_000 });
        await page.getByRole('button', { name: 'Informasi peta' }).click();
        await page.getByRole('button', { name: 'Masuk sebagai staf' }).click();
        await expect(page.getByRole('form', { name: 'Masuk sebagai staf' })).toBeVisible();
      };

      await test.step('Tanpa penyedia SSO tombolnya tidak ada', async () => {
        await openStaffForm();
        await expect(page.getByRole('button', { name: 'Masuk dengan SSO' })).toHaveCount(0);
      });

      await test.step('Tautan berisi sesi akun lain tidak membuat pembukanya masuk', async () => {
        const foreign = await page.request.post(
          `${env.supabaseUrl}/auth/v1/token?grant_type=password`,
          {
            headers: { apikey: env.anonKey },
            data: { email: ACCOUNTS.viewer.email, password: env.password },
          },
        );
        const { access_token, refresh_token } = (await foreign.json()) as Record<string, string>;
        const session = new URLSearchParams({
          access_token: access_token ?? '',
          refresh_token: refresh_token ?? '',
          expires_in: '3600',
          token_type: 'bearer',
        });
        await page.goto('about:blank');
        await page.goto(`${link}#${session}`);
        await expect(visitor.map).toHaveAttribute('data-ready', 'true', { timeout: 30_000 });
        await page.getByRole('button', { name: 'Informasi peta' }).click();
        await expect(page.getByRole('button', { name: 'Masuk sebagai staf' })).toBeVisible();
        await expect(page.getByText(/^Masuk sebagai .*@/)).toHaveCount(0);
        await page.goto('about:blank');
      });

      const sari = await registerSari(superAdmin, 'editor');
      const staff = await superAdmin.accessGroups.create(venueId, 'Staf');
      await superAdmin.accessGroups.addMember(staff.id, sari.userId);
      const marked = new Set(walkedEdgeIds(snapshot, plan));
      const draft = await superAdmin.navGraph.listByVenue(venueId);
      await superAdmin.navGraph.apply(venueId, {
        saveNodes: [],
        removeNodeIds: [],
        saveEdges: Object.values(draft.edges)
          .filter((e) => marked.has(e.id))
          .map((e) => ({ ...e, accessGroupId: staff.id })),
        removeEdgeIds: [],
      });
      await superAdmin.publications.publish(venueId);

      await test.step('Domain tanpa penyedia dijelaskan di formulir', async () => {
        await openStaffForm();
        await page.screenshot({ path: shot('01-masuk-staf-dengan-sso') });
        await page.getByRole('button', { name: 'Masuk dengan SSO' }).click();
        await page.getByLabel('Email kantor').fill('tamu@lain.test');
        await page.getByRole('button', { name: 'Lanjut ke SSO' }).click();
        await expect(page.getByRole('alert')).toContainText('belum diatur untuk SSO');
        await page.screenshot({ path: shot('02-domain-belum-diatur') });
        await page.getByRole('button', { name: 'Masuk dengan password' }).click();
      });

      await test.step('Kembali dari IdP: tautan sama, akun tampil, tanpa token di alamat', async () => {
        await visitorSso(page);
        await expect(page.getByText(`Masuk sebagai ${EMAIL}`)).toBeVisible({ timeout: 30_000 });
        await expect(page).toHaveURL((url) => url.pathname + url.search === link && !url.hash);
        await page.screenshot({ path: shot('03-kembali-dari-sso') });
      });

      await test.step('Rute staf lewat jalur terbatas; panel info tidak terbuka lagi', async () => {
        await page.reload();
        await expect(visitor.map).toHaveAttribute('data-ready', 'true', { timeout: 30_000 });
        await expect(page.getByText(`Masuk sebagai ${EMAIL}`)).toBeHidden();
        const route = page.getByRole('region', { name: 'Rute' });
        await expect(route.getByRole('checkbox', { name: /Rute staf/ })).toBeChecked({
          timeout: 20_000,
        });
        await expect.poll(() => shownDistance(page)).toBe(plain);
        await page.screenshot({ path: shot('04-rute-staf') });
      });
    } finally {
      await context.close();
    }
  });

  test('TC-NVX-17: peta privat lewat SSO tetap meminta 2FA; Info Point tidak menawarkan SSO', async ({
    browser,
    superAdmin,
    fullVenue,
  }) => {
    test.setTimeout(180_000);
    const venueId = fullVenue.venueId as Venue['id'];
    await superAdmin.publications.publish(venueId);
    const [infoPoint] = (await superAdmin.snapshots.latest(venueId)).infoPoints;
    if (!infoPoint) throw new Error('Info Point tidak ada.');
    await superAdmin.venues.setPrivacy(venueId, true);
    await registerSari(superAdmin, 'viewer');
    sql(`update public.system_settings set mfa_required_roles = '{viewer}' where id`);

    const context = await browser.newContext({ baseURL: env.visitorUrl, ...PHONE });
    try {
      const page = await context.newPage();
      const visitor = new VisitorPage(page);
      const gate = page.getByRole('form', { name: 'Peta privat' });

      await test.step('Info Point: formulir masuk tanpa SSO', async () => {
        const offered = page.waitForResponse(/rpc\/sso_login_available/);
        await page.goto(`/v/${venueId}`);
        await offered;
        await expect(gate.getByRole('button', { name: 'Masuk dengan SSO' })).toBeVisible();
        await page.goto(`/ip/${infoPoint.code}?venue=${venueId}`);
        await expect(gate).toBeVisible({ timeout: 30_000 });
        await page.waitForLoadState('networkidle');
        await expect(page.getByRole('button', { name: 'Masuk dengan SSO' })).toHaveCount(0);
      });

      await test.step('2FA wajib tetapi belum dipasang: peta tetap tertutup', async () => {
        await page.goto(`/v/${venueId}`);
        await visitorSso(page);
        await expect(page.getByText('Aktifkan verifikasi dua langkah')).toBeVisible({
          timeout: 30_000,
        });
        await expect(visitor.map).toHaveCount(0);
        await page.screenshot({ path: shot('05-2fa-belum-dipasang') });
        await page.getByRole('button', { name: 'Keluar' }).click();
        await expect(gate).toBeVisible();
      });

      const admin = await ssoSignIn(browser, EMAIL, 'sari');
      const { secret } = await enroll(admin);
      await admin.context().close();

      await test.step('2FA terpasang: kode diminta setelah IdP, peta terbuka sesudahnya', async () => {
        // Sesi IdP masih ada di browser ini, jadi IdP langsung mengembalikan tanpa password.
        await page.getByRole('button', { name: 'Masuk dengan SSO' }).click();
        await page.getByLabel('Email kantor').fill(EMAIL);
        await page.getByRole('button', { name: 'Lanjut ke SSO' }).click();
        const code = page.getByRole('textbox', { name: 'Kode verifikasi' });
        await expect(code).toBeVisible({ timeout: 30_000 });
        await expect(visitor.map).toHaveCount(0);
        await page.screenshot({ path: shot('06-kode-setelah-sso') });
        await code.fill('000000');
        await page.getByRole('button', { name: 'Verifikasi' }).click();
        await expect(page.getByRole('alert')).toContainText('Kode salah');
        await code.fill(totpCode(secret));
        await page.getByRole('button', { name: 'Verifikasi' }).click();
        await expect(visitor.map).toHaveAttribute('data-ready', 'true', { timeout: 30_000 });
        await page.screenshot({ path: shot('07-peta-privat-terbuka') });
      });
    } finally {
      await context.close();
    }
  });
});
