import { expect, test } from '../../../fixtures';
import { EditorPage } from '../../../pages/editor-page';
import { TestRoutePanel } from '../../../support/test-route';

const shot = (name: string) => `evidence/T-541/${name}.png`;

test.describe('T-541 Landmark di instruksi rute', () => {
  test('fitur bertanda landmark disebut di belokan dekatnya, ID dan EN', async ({
    page,
    loginAs,
    fullVenue,
  }) => {
    const route = new TestRoutePanel(page);
    await route.open(loginAs, fullVenue.name);
    await route.route('GF-A01', 'L1-B08');
    const before = await route.stepTexts();
    expect(before.join(' | ')).toMatch(/Belok (kiri|kanan)/);
    expect(before.join(' | ')).not.toMatch(/setelah/);

    // Koridor GF bernama: belokan di dalamnya berjarak 0 m, jadi pasti di radius landmark.
    const editor = new EditorPage(page);
    await page.getByRole('tab', { name: 'Fitur' }).click();
    await editor.selectFromList('GF', 'Koridor utama');
    await expect(editor.properties.getByRole('heading', { level: 2 })).toHaveText('Koridor');
    const flag = editor.properties.getByRole('checkbox', { name: /^Landmark/ });
    await expect(flag).not.toBeChecked();
    await expect(
      editor.properties.getByText(
        'Disebut di instruksi rute, misalnya "Belok kiri setelah Koridor utama".',
      ),
    ).toBeVisible();
    await flag.check();
    await expect(editor.saveStatus('Tersimpan')).toBeVisible();
    await page.screenshot({ path: shot('01-tanda-landmark') });

    // Tanda tersimpan di database: tetap tercentang setelah muat ulang.
    await page.reload();
    await editor.waitReady();
    await page.getByRole('tab', { name: 'Fitur' }).click();
    await editor.selectFromList('GF', 'Koridor utama');
    await expect(editor.properties.getByRole('checkbox', { name: /^Landmark/ })).toBeChecked();

    await page.getByRole('tab', { name: 'Uji rute' }).click();
    await route.route('GF-A01', 'L1-B08');
    const id = await route.stepTexts();
    expect(id).toHaveLength(before.length);
    const turns = id.filter((s) => /Belok (kiri|kanan)/.test(s));
    expect(turns.some((s) => s.includes('setelah Koridor utama'))).toBe(true);
    // Langkah selain belokan tidak berubah.
    expect(id.filter((s) => !/Belok/.test(s))).toEqual(before.filter((s) => !/Belok/.test(s)));
    await page.screenshot({ path: shot('02-instruksi-id') });

    await route.panel
      .getByRole('radiogroup', { name: 'Bahasa instruksi' })
      .getByRole('radio', { name: 'en' })
      .click();
    await expect
      .poll(async () => (await route.stepTexts()).join(' | '))
      .toMatch(/Turn (left|right).*after Koridor utama/);
    await page.screenshot({ path: shot('03-instruksi-en') });
  });
});
