// Merekam satu modul: browser Chromium dengan recordVideo, teks di layar per adegan.
import { join } from 'node:path';
import { chromium, type Page } from '@playwright/test';
import { type CaptionState, captionScript, sceneHold, type TrainingModule } from './script.ts';

export async function showCaption(page: Page, state: CaptionState) {
  const script = captionScript(state);
  // Init script berurutan: yang terakhir didaftarkan menang saat halaman baru dimuat.
  await page.context().addInitScript(script);
  await page.evaluate(script);
}

export interface RecordResult {
  file: string;
  seconds: number;
}

export async function recordModule(
  module: TrainingModule,
  out: string,
  /** true: jeda dipersingkat untuk menguji naskah terhadap UI terbaru, bukan untuk peserta. */
  quick = false,
): Promise<RecordResult> {
  // slowMo agar klik dan ketikan terlihat oleh peserta, bukan berkedip.
  const browser = await chromium.launch({ slowMo: quick ? 0 : 120 });
  const started = Date.now();
  try {
    const ctx = await browser.newContext({
      ...module.device,
      viewport: module.viewport,
      locale: 'id-ID',
      timezoneId: 'Asia/Jakarta',
      recordVideo: { dir: out, size: module.viewport },
    });
    // Tur panduan tidak dibuka otomatis: video menunjukkan alur kerja, tur diperkenalkan di kelas.
    await ctx.addInitScript(() => localStorage.setItem('indoor.tour.auto', 'off'));
    const page = await ctx.newPage();
    page.setDefaultTimeout(20_000);
    const total = module.scenes.length;
    for (const [index, scene] of module.scenes.entries()) {
      const state = { title: module.title, step: `${index + 1}/${total}`, text: scene.caption };
      // Teks tampil sebelum aksi agar peserta tahu apa yang akan terjadi.
      await showCaption(page, state);
      await scene.act?.(page);
      await page.waitForTimeout(quick ? 300 : sceneHold(scene));
    }
    const video = page.video();
    if (!video) throw new Error(`Video ${module.file} tidak terekam`);
    await ctx.close();
    const seconds = (Date.now() - started) / 1000;
    const file = join(out, `${module.file}.webm`);
    await video.saveAs(file);
    await video.delete();
    return { file, seconds };
  } finally {
    await browser.close();
  }
}
