import { type ChildProcess, spawn } from 'node:child_process';
import { join } from 'node:path';
import type { Capabilities } from './webdriver.ts';

export interface Target {
  driver: string;
  args: string[];
  port: number;
  capabilities: Capabilities;
  phone: boolean;
}

const driverIn = (folder: string | undefined, name: string) => (folder ? join(folder, name) : name);
const env = process.env;

/** Browser dan sistem yang diuji, masing-masing lewat driver WebDriver resminya. */
export const TARGETS: Record<string, Target> = {
  'edge-windows': {
    driver: driverIn(env.EDGEWEBDRIVER, 'msedgedriver.exe'),
    args: ['--port=4451'],
    port: 4451,
    phone: false,
    capabilities: {
      browserName: 'MicrosoftEdge',
      pageLoadStrategy: 'none',
      'ms:edgeOptions': {
        args: ['--no-first-run', '--enable-unsafe-swiftshader', '--window-size=1440,900'],
      },
    },
  },
  'firefox-windows': {
    driver: driverIn(env.GECKOWEBDRIVER, 'geckodriver.exe'),
    args: ['--port=4452'],
    port: 4452,
    phone: false,
    capabilities: {
      browserName: 'firefox',
      pageLoadStrategy: 'none',
      'moz:firefoxOptions': {
        prefs: {
          'webgl.force-enabled': true,
          'webgl.forbid-software': false,
          'webgl.angle.force-warp': true,
        },
      },
    },
  },
  'safari-macos': {
    driver: '/usr/bin/safaridriver',
    args: ['-p', '4453'],
    port: 4453,
    phone: false,
    capabilities: { browserName: 'Safari', pageLoadStrategy: 'none' },
  },
  'safari-ios': {
    driver: '/usr/bin/safaridriver',
    args: ['-p', '4454'],
    port: 4454,
    phone: true,
    capabilities: {
      browserName: 'Safari',
      platformName: 'iOS',
      pageLoadStrategy: 'none',
      'safari:useSimulator': true,
      ...(env.DEVICE_UDID ? { 'safari:deviceUDID': env.DEVICE_UDID } : {}),
    },
  },
  'chrome-android': {
    driver: env.ANDROID_CHROMEDRIVER ?? 'chromedriver',
    args: ['--port=4455'],
    port: 4455,
    phone: true,
    capabilities: {
      browserName: 'chrome',
      pageLoadStrategy: 'none',
      'goog:chromeOptions': { androidPackage: 'com.android.chrome' },
    },
  },
};

export async function startDriver(target: Target): Promise<ChildProcess> {
  const child = spawn(target.driver, target.args, { stdio: ['ignore', 'inherit', 'inherit'] });
  for (let i = 0; i < 60; i++) {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const ready = await fetch(`http://127.0.0.1:${target.port}/status`)
      .then((response) => response.ok)
      .catch(() => false);
    if (ready) return child;
  }
  child.kill();
  throw new Error(`${target.driver} tidak siap dalam 30 detik`);
}
