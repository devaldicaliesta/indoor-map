import type { Venue } from '@indoor/domain';
import { buildRouteGraph, planRoute, roundStepDistance } from '@indoor/routing';
import { ACCOUNTS } from '../../../accounts';
import { env } from '../../../env';
import { expect, test } from '../../../fixtures';
import { AdminShell } from '../../../pages/admin-shell';
import { VisitorPage } from '../../../pages/visitor-page';
import { api } from '../../../support/integration-api';
import { idpMetadata, removeSsoData, SSO_DOMAIN, ssoSignIn } from '../../../support/sso-idp/idp';
import { shownDistance, walkedEdgeIds } from '../../../support/visitor-route';
import { signatureValid, startWebhookReceiver } from '../../../support/webhook-receiver';

const shot = (name: string) => `evidence/F2.4/${name}.png`;
// Beda dari port spec T-593 agar keduanya bisa berjalan bersamaan.
const RECEIVER_PORT = 8095;
const DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
const HOURS = '06:15-21:45';

// Penyedia SSO berlaku untuk seluruh instalasi, jadi spec ini ikut proyek serial `license`.
test.describe('F2.4 alur gabungan', () => {
  test.beforeAll(async () => {
    await idpMetadata();
    removeSsoData();
  });
  test.afterAll(removeSsoData);

  test('SSO dengan role terpetakan → jam lewat API → publish → webhook bertanda tangan → rute staf', async ({
    page,
    browser,
    superAdmin,
    fullVenue,
  }) => {
    test.setTimeout(180_000);
    const venueId = fullVenue.venueId as Venue['id'];
    const tag = `F24 ${Date.now().toString(36)}`;
    await superAdmin.publications.publish(venueId);
    const receiver = await startWebhookReceiver(RECEIVER_PORT);
    const integration = await superAdmin.integrations.createApiKey({
      name: tag,
      scopes: ['locations:read', 'locations:write'],
      venueIds: [venueId],
    });
    const webhook = await superAdmin.integrations.createWebhook({
      name: tag,
      url: receiver.url,
      events: ['publish'],
      venueIds: [venueId],
    });

    try {
      const { plain, publicCode } =
        await test.step('Ruas rute Lobi → Radiologi menjadi jalur Staf', async () => {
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
          const editor = (await superAdmin.profiles.list()).find(
            (p) => p.email === ACCOUNTS.editor.email,
          );
          if (!editor) throw new Error('Akun editor tidak ada.');
          const staff = await superAdmin.accessGroups.create(venueId, 'Staf');
          await superAdmin.accessGroups.addMember(staff.id, editor.userId);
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
          return { plain: roundStepDistance(plan.route.distanceM), publicCode: origin.code };
        });

      await test.step('Sistem uji mengubah jam operasional lewat API', async () => {
        const response = await api(`/venues/${venueId}/locations`, integration.key, {
          method: 'PUT',
          body: {
            locations: [
              {
                code: 'RAD-01',
                hours: { weekly: Object.fromEntries(DAYS.map((d) => [d, [HOURS]])), special: [] },
              },
            ],
          },
        });
        expect(response.status).toBe(200);
      });

      await test.step('Staf masuk lewat SSO sebagai Admin lalu menerbitkan', async () => {
        await superAdmin.sso.addProvider({
          metadataXml: await idpMetadata(),
          domains: [SSO_DOMAIN],
        });
        const [provider] = await superAdmin.sso.providers();
        if (!provider) throw new Error('Penyedia SSO tidak tersimpan.');
        await superAdmin.sso.registerAccount({
          providerId: provider.id,
          email: `sari@${SSO_DOMAIN}`,
          fullName: 'Sari Wulandari',
          role: 'admin',
        });
        const sari = await ssoSignIn(browser, `sari@${SSO_DOMAIN}`, 'sari');
        const shell = new AdminShell(sari);
        await expect(shell.accountButton('Sari Wulandari')).toContainText('Admin');
        await shell.selectVenue(fullVenue.name);
        await sari.goto('/publish');
        await sari.getByRole('button', { name: 'Terbitkan', exact: true }).click();
        const dialog = sari.getByRole('dialog');
        await dialog.getByLabel(/Catatan rilis/).fill('Jam operasional dari sistem uji');
        await dialog.getByRole('button', { name: 'Terbitkan' }).click();
        await expect(sari.getByText('Versi 2 diterbitkan')).toBeVisible();
        await sari.screenshot({ path: shot('01-publish-oleh-akun-sso') });
        await sari.context().close();
        expect(await superAdmin.publications.active(venueId)).toMatchObject({
          version: 2,
          publisherName: 'Sari Wulandari',
        });
      });

      await test.step('Webhook publish diterima dengan tanda tangan sah', async () => {
        await expect.poll(() => receiver.received.length, { timeout: 20_000 }).toBe(1);
        const [delivery] = receiver.received;
        if (!delivery) throw new Error('Webhook tidak diterima.');
        expect(signatureValid(webhook.secret, delivery)).toBe(true);
        expect(signatureValid('whsec_c2FsYWg=', delivery)).toBe(false);
        expect(JSON.parse(delivery.body)).toMatchObject({
          type: 'publish.completed',
          venueId,
          data: { version: 2 },
        });
      });

      const visitor = new VisitorPage(page);
      const route = page.getByRole('region', { name: 'Rute' });
      const staffToggle = route.getByRole('checkbox', { name: /Rute staf/ });
      const openRoute = async () => {
        await page.goto(
          `${env.visitorUrl}/v/${venueId}?o=${publicCode}&to=${fullVenue.ids.radiology}`,
        );
        await expect(visitor.map).toHaveAttribute('data-ready', 'true', { timeout: 30_000 });
      };

      await test.step('Visitor menampilkan jam dari API; pengunjung umum tidak lewat jalur Staf', async () => {
        const morning = await browser.newPage({ viewport: { width: 1280, height: 800 } });
        const today = new Date(Date.now() + 7 * 3_600_000).toISOString().slice(0, 10);
        await morning.clock.setFixedTime(new Date(`${today}T10:00:00+07:00`));
        await morning.goto(`${env.visitorUrl}/v/${venueId}`);
        await morning.getByRole('searchbox').fill('Radiologi');
        await expect(
          morning.locator('#search-results li').filter({ hasText: 'Radiologi' }).first(),
        ).toContainText('Buka · tutup 21.45');
        await morning.screenshot({ path: shot('02-jam-dari-api') });
        await morning.close();

        await openRoute();
        const distance = await shownDistance(page);
        if (distance !== null) expect(distance).toBeGreaterThan(plain);
        await expect(staffToggle).toHaveCount(0);
        await page.screenshot({ path: shot('03-rute-pengunjung-umum') });
      });

      await test.step('Staf dengan akun klien lewat jalur Staf', async () => {
        await page.getByRole('button', { name: 'Informasi peta' }).click();
        await page.getByRole('button', { name: 'Masuk sebagai staf' }).click();
        const form = page.getByRole('form', { name: 'Masuk sebagai staf' });
        await form.getByLabel('Email').fill(ACCOUNTS.editor.email);
        await form.getByLabel('Password').fill(env.password);
        await form.getByRole('button', { name: 'Masuk', exact: true }).click();
        await expect(page.getByText(`Masuk sebagai ${ACCOUNTS.editor.email}`)).toBeVisible();
        await openRoute();
        await expect(staffToggle).toBeChecked({ timeout: 20_000 });
        await expect.poll(() => shownDistance(page)).toBe(plain);
        await page.screenshot({ path: shot('04-rute-staf') });
      });
    } finally {
      await receiver.close();
      await superAdmin.integrations.revokeApiKey(integration.id);
      await superAdmin.integrations.removeWebhook(webhook.id);
    }
  });
});
