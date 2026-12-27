import { appendFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export interface Utterance {
  text: string;
  languages: string[];
}

export type ReaderKey = 'tab' | 'back' | 'enter' | 'escape' | 'next';

export interface ScreenReader {
  readonly name: string;
  start(): Promise<void>;
  open(url: string): Promise<void>;
  press(key: ReaderKey): Promise<void>;
  type(text: string): Promise<void>;
  heard(): Utterance[];
  readAgain?(): Promise<string>;
  screenshot(path: string): Promise<void>;
  stop(): Promise<void>;
}

export const pause = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export const OUTPUT = fileURLToPath(new URL('../test-results/pembaca-layar/', import.meta.url));

const QUIET_MS = 1_200;
const NEXT_ITEM_MS = 700;
const FIRST_WORD_MS = 4_000;

export const plain = (text: string) =>
  text
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}±]+/gu, ' ')
    .trim();

const HINT = /^You are currently on /;

export const spokenText = (heard: readonly Utterance[]) =>
  heard
    .map((u) => u.text)
    .filter((text) => !HINT.test(text))
    .join(' | ');

export function says(heard: readonly Utterance[], ...anyOf: string[]) {
  const text = plain(spokenText(heard));
  return anyOf.length === 0 || anyOf.some((part) => text.includes(plain(part)));
}

export class Session {
  private seen = 0;
  private quietMs = QUIET_MS;
  readonly repeated: string[] = [];
  private readonly transcript: string;

  constructor(
    readonly reader: ScreenReader,
    private readonly label: string,
  ) {
    this.transcript = join(OUTPUT, `${label}.txt`);
    mkdirSync(dirname(this.transcript), { recursive: true });
    writeFileSync(this.transcript, '');
  }

  note(line: string) {
    appendFileSync(this.transcript, `${line}\n`);
  }

  async settle(timeout = 12_000, ...wanted: string[]): Promise<Utterance[]> {
    const started = Date.now();
    const deadline = started + timeout;
    let count = this.reader.heard().length;
    let quietSince = Date.now();
    const silent = () =>
      !spokenText(this.reader.heard().slice(this.seen)) && Date.now() - started < FIRST_WORD_MS;
    const waiting = () =>
      silent() ||
      Date.now() - quietSince < this.quietMs ||
      !says(this.reader.heard().slice(this.seen), ...wanted);
    while (Date.now() < deadline && waiting()) {
      await pause(100);
      const now = this.reader.heard().length;
      if (now !== count) {
        count = now;
        quietSince = Date.now();
      }
    }
    const fresh = this.reader.heard().slice(this.seen);
    this.seen += fresh.length;
    for (const { text, languages } of fresh) {
      this.note(`    ${languages.length ? `[${languages.join(',')}] ` : ''}${text}`);
    }
    return fresh;
  }

  async act(
    description: string,
    action: () => Promise<void>,
    timeout?: number,
    ...wanted: string[]
  ) {
    this.note(`> ${description}`);
    await action();
    return this.settle(timeout, ...wanted);
  }

  press(key: ReaderKey, ...wanted: string[]) {
    return this.act(key, () => this.reader.press(key), undefined, ...wanted);
  }

  async pressUntil(key: ReaderKey, wanted: string, limit: number): Promise<Utterance[]> {
    const all: Utterance[] = [];
    for (let i = 0; i < limit; i++) {
      const heard = await this.press(key);
      all.push(...heard);
      if (says(heard, wanted)) return heard;
    }
    throw new Error(
      `“${wanted}” tidak dibacakan setelah ${limit} kali ${key}. Terdengar: ${spokenText(all)}`,
    );
  }

  async collectUntil(key: ReaderKey, end: string, limit: number): Promise<Utterance[]> {
    const all: Utterance[] = [];
    this.quietMs = NEXT_ITEM_MS;
    for (let i = 0; i < limit; i++) {
      const heard = await this.press(key);
      if (!spokenText(heard)) heard.push(...(await this.readAgain()));
      all.push(...heard);
      if (says(heard, end)) break;
    }
    this.quietMs = QUIET_MS;
    return all;
  }

  private async readAgain(): Promise<Utterance[]> {
    if (!this.reader.readAgain) return [];
    await this.screenshot(`ulang-baca-${this.repeated.length + 1}`);
    let item = '';
    const heard = await this.act('minta VoiceOver membaca elemen ini lagi', async () => {
      item = (await this.reader.readAgain?.()) ?? '';
    });
    this.repeated.push(item);
    this.note(`    (elemen di kursor VoiceOver: ${item})`);
    return heard;
  }

  screenshot(name: string) {
    return this.reader.screenshot(join(OUTPUT, `${this.label}-${name}.png`));
  }
}

export function firstMissing(heard: readonly Utterance[], expected: readonly string[]) {
  const text = plain(spokenText(heard));
  let from = 0;
  for (const part of expected) {
    const at = text.indexOf(plain(part), from);
    if (at === -1) return part;
    from = at + plain(part).length;
  }
  return null;
}
