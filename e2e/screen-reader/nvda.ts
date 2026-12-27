import { type ChildProcessWithoutNullStreams, spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';
import { OUTPUT, pause, type ReaderKey, type ScreenReader, type Utterance } from './reader';

const COMMAND = /(\w+) ?\(([^()]*)\)/g;
const QUOTED = /'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)"/g;

const fromRepr = (text: string) =>
  text
    .replace(/\\x([0-9a-f]{2})/g, (_, hex: string) => String.fromCharCode(Number.parseInt(hex, 16)))
    .replace(/\\u([0-9a-f]{4})/g, (_, hex: string) => String.fromCharCode(Number.parseInt(hex, 16)))
    .replace(/\\[nrt]/g, ' ')
    .replace(/\\(.)/g, '$1');

/** Ucapan dari log NVDA tingkat input/output: `Speaking [LangChangeCommand ('id'), 'Rute', …]`. */
export function parseNvdaSpeech(log: string): Utterance[] {
  return [...log.matchAll(/^Speaking (\[.*\])\r?$/gm)].flatMap(([, sequence = '']) => {
    const strings: string[] = [];
    const withoutStrings = sequence.replace(QUOTED, (_, single?: string, double?: string) => {
      strings.push(fromRepr(single ?? double ?? ''));
      return `'${strings.length - 1}'`;
    });
    const languages: string[] = [];
    const spoken = withoutStrings.replace(COMMAND, (_, name: string, args: string) => {
      const index = /'(\d+)'/.exec(args)?.[1];
      if (name === 'LangChangeCommand') {
        languages.push(index ? (strings[Number(index)] ?? '') : 'bawaan');
      }
      return '';
    });
    const text = [...spoken.matchAll(/'(\d+)'/g)]
      .map(([, index]) => strings[Number(index)]?.trim() ?? '')
      .filter(Boolean)
      .join(', ');
    return text ? [{ text, languages }] : [];
  });
}

const BROWSERS: Record<string, { path: string; process: string }> = {
  chrome: { path: 'C:/Program Files/Google/Chrome/Application/chrome.exe', process: 'chrome' },
  edge: {
    path: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    process: 'msedge',
  },
  firefox: { path: 'C:/Program Files/Mozilla Firefox/firefox.exe', process: 'firefox' },
};

/** NVDA portabel resmi, dikendalikan dengan tombol Windows sungguhan. */
export class Nvda implements ScreenReader {
  readonly name: string;
  private readonly home = process.env.NVDA_HOME ?? 'C:/nvda';
  private readonly log: string;
  private input: ChildProcessWithoutNullStreams | null = null;
  private browserPid: number | undefined;
  private replies: AsyncIterator<string> | null = null;

  constructor(
    private readonly browser: string,
    private readonly language: string,
  ) {
    this.name = `nvda-${language}-${browser}`;
    this.log = join(OUTPUT, `${this.name}-log-mentah.txt`);
  }

  private get executable() {
    return join(this.home, 'nvda.exe');
  }

  private async send(command: string) {
    if (!this.input || !this.replies) throw new Error('windows-input.ps1 belum berjalan');
    this.input.stdin.write(`${command}\n`);
    const { value } = await this.replies.next();
    if (value !== 'ok') throw new Error(`${command}: ${value}`);
  }

  async start() {
    mkdirSync(OUTPUT, { recursive: true });
    const config = join(this.home, 'userConfig');
    mkdirSync(config, { recursive: true });
    writeFileSync(
      join(config, 'nvda.ini'),
      [
        '[general]',
        `\tlanguage = ${this.language}`,
        '\tshowWelcomeDialogAtStartup = False',
        '\tsaveConfigurationOnExit = False',
        '\taskToExit = False',
        '\tplayStartAndExitSounds = False',
        '[update]',
        '\tautoCheck = False',
        '\taskedAllowUsageStats = True',
        '[speech]',
        `\tsynth = ${process.env.NVDA_SYNTH ?? 'espeak'}`,
        '\tautoLanguageSwitching = True',
        '[virtualBuffers]',
        '\tautoSayAllOnPageLoad = False',
        '[keyboard]',
        '\tspeakTypedCharacters = False',
        '',
      ].join('\n'),
    );
    spawn(this.executable, [`--log-file=${this.log}`, '--log-level=12', '--disable-addons'], {
      detached: true,
      stdio: 'ignore',
    }).unref();
    this.input = spawn('powershell.exe', [
      '-NoProfile',
      '-ExecutionPolicy',
      'Bypass',
      '-File',
      fileURLToPath(new URL('./windows-input.ps1', import.meta.url)),
    ]);
    this.input.stderr.pipe(process.stderr);
    this.replies = createInterface({ input: this.input.stdout })[Symbol.asyncIterator]();
    for (let i = 0; i < 60 && !this.ready(); i++) await pause(500);
    if (!this.ready()) throw new Error('NVDA tidak siap dalam 30 detik');
  }

  private ready() {
    return existsSync(this.log) && readFileSync(this.log, 'utf8').includes('NVDA initialized');
  }

  async open(url: string) {
    const target = BROWSERS[this.browser];
    if (!target) throw new Error(`Browser ${this.browser} tidak dikenal`);
    const profile = mkdtempSync(join(tmpdir(), 'pembaca-layar-'));
    const args =
      this.browser === 'firefox'
        ? ['-no-remote', '-profile', profile, url]
        : [
            `--user-data-dir=${profile}`,
            '--no-first-run',
            '--no-default-browser-check',
            '--disable-search-engine-choice-screen',
            '--lang=id',
            '--accept-lang=id-ID,id',
            '--enable-unsafe-swiftshader',
            '--start-maximized',
            url,
          ];
    if (this.browser === 'firefox') {
      writeFileSync(
        join(profile, 'user.js'),
        [
          'user_pref("intl.accept_languages", "id-ID, id");',
          'user_pref("browser.aboutwelcome.enabled", false);',
          'user_pref("browser.shell.checkDefaultBrowser", false);',
          'user_pref("datareporting.policy.dataSubmissionEnabled", false);',
          'user_pref("termsofuse.bypassNotification", true);',
          'user_pref("app.normandy.enabled", false);',
          'user_pref("messaging-system.rsexperimentloader.enabled", false);',
          ...['cfr', 'onboarding', 'message-groups', 'messaging-experiments'].map(
            (provider) =>
              `user_pref("browser.newtabpage.activity-stream.asrouter.providers.${provider}", "null");`,
          ),
          '',
        ].join('\n'),
      );
    }
    const running = spawn(target.path, args, { detached: true, stdio: 'ignore' });
    running.unref();
    this.browserPid = running.pid;
    for (let i = 0; i < 40; i++) {
      await pause(500);
      try {
        await this.send(`front ${target.process}`);
        return;
      } catch (error) {
        if (i === 39) throw error;
      }
    }
  }

  press(key: ReaderKey) {
    return this.send(`key ${key}`);
  }

  type(text: string) {
    return this.send(`type ${text}`);
  }

  heard() {
    return existsSync(this.log) ? parseNvdaSpeech(readFileSync(this.log, 'utf8')) : [];
  }

  screenshot(path: string) {
    return this.send(`shot ${path}`);
  }

  async stop() {
    spawnSync(this.executable, ['--quit'], { timeout: 20_000 });
    this.input?.stdin.end();
    if (this.browserPid) spawnSync('taskkill', ['/F', '/T', '/PID', String(this.browserPid)]);
    rmSync(join(this.home, 'userConfig'), { recursive: true, force: true });
  }
}
