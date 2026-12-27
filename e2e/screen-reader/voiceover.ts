import { type ChildProcess, execFileSync, spawn, spawnSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createInterface } from 'node:readline';
import { OUTPUT, pause, type ReaderKey, type ScreenReader, type Utterance } from './reader';

const STARTER = '/System/Library/CoreServices/VoiceOver.app/Contents/MacOS/VoiceOverStarter';
const KEYS: Record<ReaderKey, string> = {
  tab: 'key code 48',
  back: 'key code 48 using {shift down}',
  enter: 'key code 36',
  escape: 'key code 53',
  next: 'key code 124 using {control down, option down}',
};

const osascript = (script: string) =>
  execFileSync('/usr/bin/osascript', ['-e', script], { encoding: 'utf8', timeout: 30_000 }).trim();

const POLL = `
set previous to ""
repeat
  try
    tell application "VoiceOver" to set phrase to content of last phrase
    if phrase is not previous then
      set previous to phrase
      log phrase
    end if
  end try
  delay 0.02
end repeat`;

export class VoiceOver implements ScreenReader {
  readonly name = 'voiceover-safari';
  private readonly phrases: Utterance[] = [];
  private poll: ChildProcess | null = null;

  async start() {
    mkdirSync(OUTPUT, { recursive: true });
    spawn(STARTER, { detached: true, stdio: 'ignore' }).unref();
    for (let i = 0; i < 30; i++) {
      await pause(1_000);
      try {
        osascript('tell application "VoiceOver" to content of last phrase');
        break;
      } catch (error) {
        if (i === 29) throw error;
      }
    }
    this.poll = spawn('/usr/bin/osascript', ['-e', POLL], { stdio: ['ignore', 'ignore', 'pipe'] });
    if (!this.poll.stderr) throw new Error('osascript tanpa stderr');
    createInterface({ input: this.poll.stderr }).on('line', (line) => {
      const text = line.trim();
      if (text) this.phrases.push({ text, languages: [] });
    });
  }

  async open(url: string) {
    osascript(`tell application "Safari"
      activate
      make new document with properties {URL:"${url}"}
      set bounds of front window to {0, 25, 1280, 900}
    end tell`);
    await pause(3_000);
  }

  async press(key: ReaderKey) {
    osascript(`tell application "System Events" to ${KEYS[key]}`);
  }

  async type(text: string) {
    for (const letter of text) {
      osascript(`tell application "System Events" to keystroke "${letter}"`);
      await pause(80);
    }
  }

  heard() {
    return this.phrases;
  }

  async readAgain() {
    const item = osascript(
      'tell application "VoiceOver" to get text under cursor of vo cursor as text',
    );
    osascript(
      'tell application "VoiceOver" to tell commander to perform command "read contents of voiceover cursor"',
    );
    return item;
  }

  async screenshot(path: string) {
    execFileSync('/usr/sbin/screencapture', ['-x', path]);
  }

  private saveVoiceFiles() {
    const { stdout } = spawnSync('/usr/sbin/lsof', ['-nP', '-u', String(process.getuid?.())], {
      encoding: 'utf8',
      maxBuffer: 256 * 1024 * 1024,
    });
    const lines = stdout.split('\n').filter((line) => /damayanti|id[-_]ID|voices?\//i.test(line));
    const files = lines.map((line) => {
      const [command = '', ...rest] = line.trim().split(/\s+/);
      return `${command} ${rest.slice(7).join(' ')}`;
    });
    writeFileSync(join(OUTPUT, `${this.name}-berkas-suara.txt`), [...new Set(files)].join('\n'));
  }

  async stop() {
    this.poll?.kill();
    this.saveVoiceFiles();
    try {
      osascript('tell application "System Events" to key code 96 using {command down}');
    } catch {
      execFileSync('/usr/bin/pkill', ['-f', 'VoiceOver.app/Contents/MacOS/VoiceOver']);
    }
    osascript('tell application "Safari" to close front window');
  }
}
