import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import type { Scenario } from '../../tests/perf/src/scenario';
import { Nvda } from './nvda';
import { firstMissing, plain, type ScreenReader, Session, spokenText } from './reader';
import { VoiceOver } from './voiceover';

const VISITOR = process.env.READER_VISITOR_URL ?? 'http://localhost:4173';
const SKIP_LINK = 'Buka mode teks: cari dan rute tanpa peta';
const HOURS = /(^| )(buka 24 jam|buka tutup \d\d \d\d|tutup buka|tutup)( |$)/;

function readerUnderTest(): ScreenReader {
  if (process.platform === 'darwin') return new VoiceOver();
  return new Nvda(process.env.READER_BROWSER ?? 'chrome', process.env.READER_LANGUAGE ?? 'en');
}

test('TC-NVX-09: mode teks dibacakan benar dan berurutan', async () => {
  const scenario = JSON.parse(
    readFileSync(process.env.READER_SCENARIO ?? '../../tests/perf/results/skenario.json', 'utf8'),
  ) as Scenario;
  const { venueId, originCode, originName, query, count, results, route } = scenario.reader;
  const [target] = results;
  if (!target) throw new Error('Skenario tanpa hasil cari');
  const reader = readerUnderTest();
  const session = new Session(reader, reader.name);
  const says = (heard: Parameters<typeof spokenText>[0], text: string, what: string) =>
    expect.soft(plain(spokenText(heard)), what).toContain(plain(text));

  await reader.start();
  try {
    const opening = await session.act(
      'buka Visitor (kunjungan pertama)',
      () => reader.open(`${VISITOR}/v/${venueId}?o=${originCode}`),
      60_000,
      'Selamat datang',
    );
    await session.screenshot('01-buka');
    says(opening, 'Selamat datang', 'judul tur kunjungan pertama');
    const dismissed = await session.press('escape');

    if (!plain(dismissed.at(-1)?.text ?? '').includes(plain(SKIP_LINK))) {
      await session.pressUntil('tab', SKIP_LINK, 12);
    }
    await session.screenshot('02-tautan-mode-teks');
    const opened = await session.press('enter', 'Cari lokasi');
    says(opened, 'Cari lokasi', 'fokus masuk ke kolom cari mode teks');

    const field = plain(spokenText(opened)).includes('cari lokasi')
      ? opened
      : await session.pressUntil('tab', 'Cari lokasi', 12);
    expect.soft(plain(spokenText(field)), 'peran kolom cari').toMatch(/search|cari|edit/);
    const typed = await session.act(
      `ketik "${query}"`,
      () => reader.type(query),
      undefined,
      count,
    );
    says(typed, count, 'jumlah hasil diumumkan');
    await session.screenshot('03-hasil');

    for (const [i, result] of results.entries()) {
      const heard = await session.pressUntil('tab', result.name, i === 0 ? 4 : 1);
      says(heard, `${result.name} ${result.place}`, `nama, gedung, dan lantai ${result.name}`);
      expect.soft(plain(spokenText(heard)), `jam buka ${result.name}`).toMatch(HOURS);
    }
    for (let i = 1; i < results.length; i++) await session.press('back');
    const detail = await session.press('enter', target.name);
    says(detail, target.name, 'nama lokasi yang dibuka');
    await session.pressUntil('tab', 'Rute ke sini', 6);
    const ready = `Rute ke ${target.name} siap`;
    const started = await session.press('enter', ready);
    says(started, ready, 'rute siap dan tujuannya diumumkan');
    await session.screenshot('04-rute');

    const panel = await session.collectUntil('next', 'Tutup rute', 90);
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

    if (reader instanceof Nvda && process.env.READER_LANGUAGE !== 'id') {
      const languages = new Set(reader.heard().flatMap((u) => u.languages));
      expect(languages, 'halaman membuat NVDA memakai suara Indonesia').toContain('id');
    }
  } finally {
    await reader.stop();
  }
});
