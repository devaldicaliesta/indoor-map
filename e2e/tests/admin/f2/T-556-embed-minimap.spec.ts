import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { env } from '../../../env';
import { expect, test } from '../../../fixtures';
import { AdminShell } from '../../../pages/admin-shell';

const evidence = (name: string) => `evidence/T-556/${name}`;

async function serveClientPage(html: string) {
  const server = createServer((_request, response) => {
    response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    response.end(html);
  });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address() as AddressInfo;
  return {
    url: `http://127.0.0.1:${port}/profil-radiologi.html`,
    close: () => new Promise<void>((resolve) => server.close(() => resolve())),
  };
}

test.describe('T-556 Embed dan minimap', () => {
  test('TC-NVX-10 kode embed dan minimap tampil di halaman lain, klik minimap membuka Visitor', async ({
    page,
    context,
    loginAs,
    superAdmin,
    publishedVenue,
  }) => {
    test.setTimeout(120_000);
    const { venue } = publishedVenue;
    const { publicVisitorUrl } = await superAdmin.systemSettings.get();
    await superAdmin.systemSettings.update({ publicVisitorUrl: env.visitorUrl });
    try {
      await loginAs('super_admin');
      await new AdminShell(page).selectVenue(venue.name);
      await page.goto('/publish');
      const panel = page.getByRole('region', { name: 'Bagikan dan embed' });
      await expect(panel.getByLabel('Tautan langsung')).toHaveValue(
        `${env.visitorUrl}/v/${venue.id}`,
      );
      const mapCode = await panel.getByLabel('Kode embed peta').inputValue();
      expect(mapCode).toContain(`src="${env.visitorUrl}/v/${venue.id}"`);
      expect(mapCode).toContain(`title="Peta ${venue.name}"`);

      await panel.getByLabel('Cari lokasi').fill('rad');
      await panel.getByRole('combobox', { name: 'Lokasi' }).click();
      await page.getByRole('option', { name: 'Radiologi · RAD-01' }).click();
      const minimapCode = await panel.getByLabel('Kode embed minimap').inputValue();
      expect(minimapCode).toMatch(
        new RegExp(`src="${env.visitorUrl}/minimap/v/${venue.id}\\?loc=[0-9a-f-]{36}"`),
      );
      const preview = panel.locator('iframe[title="Pratinjau minimap Radiologi"]');
      await preview.scrollIntoViewIfNeeded();
      await expect(preview.contentFrame().getByTestId('minimap-map')).toHaveAttribute(
        'data-ready',
        'true',
        { timeout: 30_000 },
      );
      await panel.scrollIntoViewIfNeeded();
      await page.screenshot({ path: evidence('01-admin-bagikan-embed.png'), fullPage: true });

      const clientPage =
        await serveClientPage(`<!doctype html><html lang="id"><head><meta charset="utf-8"><title>RS Klien · Radiologi</title>
<style>body{font-family:sans-serif;margin:24px;max-width:960px}iframe{display:block;margin:12px 0}</style></head>
<body><h1>Instalasi Radiologi</h1><p>Lantai dasar, dekat pintu utama.</p>
${minimapCode}
<h2>Peta rumah sakit</h2>
${mapCode}
</body></html>`);
      const host = await context.newPage();
      await host.goto(clientPage.url);
      try {
        const minimap = host.frameLocator('iframe[title^="Lokasi Radiologi"]');
        const map = host.frameLocator(`iframe[title="Peta ${venue.name}"]`);
        await expect(minimap.getByTestId('minimap-map')).toHaveAttribute('data-ready', 'true', {
          timeout: 30_000,
        });
        await expect(minimap.getByText('Radiologi', { exact: true })).toBeVisible();
        await expect(map.getByTestId('venue-map')).toHaveAttribute('data-ready', 'true', {
          timeout: 30_000,
        });
        await host.screenshot({ path: evidence('02-halaman-klien.png'), fullPage: true });

        const opened = host.waitForEvent('popup');
        await minimap.getByRole('link', { name: 'Buka Radiologi di peta' }).click();
        const visitor = await opened;
        await expect(visitor).toHaveURL(
          new RegExp(`^${env.visitorUrl}/v/${venue.id}\\?loc=[0-9a-f-]{36}$`),
        );
        await expect(visitor.getByRole('heading', { name: 'Radiologi', level: 2 })).toBeVisible({
          timeout: 30_000,
        });
        await expect(visitor.getByTestId('venue-map')).toHaveAttribute('data-ready', 'true', {
          timeout: 30_000,
        });
        await visitor.screenshot({ path: evidence('03-klik-minimap-membuka-visitor.png') });
      } finally {
        await clientPage.close();
      }
    } finally {
      await superAdmin.systemSettings.update({ publicVisitorUrl });
    }
  });
});
