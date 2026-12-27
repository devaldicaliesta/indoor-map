import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import type { Scenario } from '../../tests/perf/src/scenario';
import { Nvda } from './nvda';
import { firstMissing, plain, type ScreenReader, Session, says, spokenText } from './reader';
import { VoiceOver } from './voiceover';

const VISITOR = process.env.READER_VISITOR_URL ?? 'http://localhost:4173';
const SKIP_LINK = 'Buka mode teks: cari dan rute tanpa peta';
const TOUR = 'Selamat datang';
const HOURS = /(^| )(buka 24 jam|buka tutup \d\d \d\d|tutup buka|tutup)( |$)/;

function readerUnderTest(): ScreenReader {
  if (process.platform === 'darwin') return new VoiceOver();
  return new Nvda(process.env.READER_BROWSER ?? 'chrome', process.env.READER_LANGUAGE ?? 'en');
}

test('TC-NVX-09: mode teks dibacakan benar dan berurutan', async () => {
  const scenario = JSON.parse(
    readFileSync(process.env.READER_SCENARIO ?? '../../tests/perf/results/skenario.json', 'utf8'),
  ) as Scenario;
  const { venueId, venueName, originCode, originName, query, count, results, route } =
    scenario.reader;
  const [target] = results;
  if (!target) throw new Error('Skenario tanpa hasil cari');
  const reader = readerUnderTest();
  const repeat = test.info().repeatEachIndex;
  const session = new Session(reader, repeat ? `${reader.name}-ulang-${repeat}` : reader.name);
  const expectSpoken = (heard: Parameters<typeof spokenText>[0], text: string, what: string) =>
    expect.soft(plain(spokenText(heard)), what).toContain(plain(text));

  await reader.start();
  try {
    const opening = await session.act(
      'buka Visitor (kunjungan pertama)',
      () => reader.open(`${VISITOR}/v/${venueId}?o=${originCode}&bersih=1`),
      60_000,
      ...(reader instanceof Nvda ? [TOUR] : [TOUR, SKIP_LINK]),
    );
    await session.screenshot('01-buka');
    if (reader instanceof Nvda) expectSpoken(opening, TOUR, 'judul tur kunjungan pertama');
    let latest = opening;
    let onLink = false;
    for (let i = 0; i < 45 && !onLink; i++) {
      const tourOpen = says(latest, TOUR, 'Lewati');
      latest = await session.press(tourOpen ? 'escape' : i < 2 ? 'tab' : 'back');
      onLink = says(tourOpen ? latest.slice(-1) : latest, SKIP_LINK) && !says(latest, TOUR);
    }
    expect(onLink, 'tautan mode teks dibacakan').toBe(true);
    await session.screenshot('02-tautan-mode-teks');
    const opened = await session.press('enter', 'Cari lokasi');
    expectSpoken(opened, 'Cari lokasi', 'fokus masuk ke kolom cari mode teks');

    const field = plain(spokenText(opened)).includes('cari lokasi')
      ? opened
      : await session.pressUntil('tab', 'Cari lokasi', 12);
    expect.soft(plain(spokenText(field)), 'peran kolom cari').toMatch(/search|cari|edit/);
    const found = `${count} untuk ${query}`;
    const typed = await session.act(`ketik "${query}"`, () => reader.type(query), undefined, found);
    expectSpoken(typed, found, 'jumlah hasil diumumkan');
    await session.screenshot('03-hasil');

    for (const [i, result] of results.entries()) {
      const heard = await session.pressUntil('tab', result.name, i === 0 ? 4 : 1);
      expectSpoken(
        heard,
        `${result.name} ${result.place}`,
        `nama, gedung, dan lantai ${result.name}`,
      );
      expect.soft(plain(spokenText(heard)), `jam buka ${result.name}`).toMatch(HOURS);
    }
    for (let i = 1; i < results.length; i++) await session.press('back');
    const detail = await session.press('enter', target.name);
    expectSpoken(detail, target.name, 'nama lokasi yang dibuka');
    await session.pressUntil('tab', 'Rute ke sini', 6);
    const ready = `Rute ke ${target.name} siap`;
    const started = await session.press('enter', ready);
    expectSpoken(started, ready, 'rute siap dan tujuannya diumumkan');
    await session.screenshot('04-rute');

    const panel = await session.collectUntil('next', 'Tutup rute', 90);
    test.info().annotations.push({
      type: 'dibaca ulang',
      description: session.repeated.join(' | ') || 'tidak ada',
    });
    const reading = [...started, ...panel];
    await session.screenshot('05-akhir-rute');
    expect
      .soft(firstMissing(reading, [originName, target.name]), 'asal lalu tujuan dibacakan')
      .toBeNull();
    expect
      .soft(
        firstMissing(panel, [`${route.duration} ${route.distance}`, ...route.floors]),
        'ringkasan: waktu, jarak, lantai',
      )
      .toBeNull();
    expect(firstMissing(reading, route.steps), 'setiap langkah berurutan').toBeNull();

    const closed = await session.press('enter', 'Rute ditutup');
    expectSpoken(closed, 'Rute ditutup', 'penutupan rute diumumkan');
    if (reader instanceof Nvda) {
      expectSpoken(closed, 'Kategori dan fasilitas', 'nama panel yang difokus');
    }
    expectSpoken(await session.press('back'), 'Ganti', 'fokus berada di panel kategori');
    await session.pressUntil('back', 'Tampilkan peta', 10);
    const map = await session.press('enter', venueName);
    expectSpoken(map, venueName, 'fokus pindah ke judul venue setelah mode teks ditutup');

    if (reader instanceof Nvda && process.env.READER_LANGUAGE !== 'id') {
      const languages = new Set(reader.heard().flatMap((u) => u.languages));
      expect(languages, 'halaman membuat NVDA memakai suara Indonesia').toContain('id');
    }
  } finally {
    await reader.stop();
  }
});
