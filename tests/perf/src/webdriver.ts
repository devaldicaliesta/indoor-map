const ELEMENT = 'element-6066-11e4-a52e-4f735466cecf';

const FIND_VISIBLE = `
  const found = document.evaluate(arguments[0], document, null, XPathResult.ORDERED_NODE_SNAPSHOT_TYPE, null);
  for (let i = 0; i < found.snapshotLength; i++) {
    const element = found.snapshotItem(i);
    const box = element.getBoundingClientRect();
    if (box.width > 1 && box.height > 1 && getComputedStyle(element).visibility !== 'hidden') return element;
  }
  return null;`;

export type Capabilities = Record<string, unknown>;

export interface BrowserInfo {
  browserName: string;
  browserVersion: string;
  platformName: string;
}

interface SessionReply {
  sessionId: string;
  capabilities: BrowserInfo & Capabilities;
}

async function call<T>(url: string, method: string, body?: unknown): Promise<T> {
  const response = await fetch(url, {
    method,
    headers: { 'content-type': 'application/json' },
    signal: AbortSignal.timeout(300_000),
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  const reply = (await response.json()) as { value: T & { error?: string; message?: string } };
  if (!response.ok) {
    throw new Error(`${reply.value?.error ?? response.status}: ${reply.value?.message ?? url}`);
  }
  return reply.value;
}

const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Klien WebDriver W3C: driver resmi tiap browser (msedgedriver, geckodriver, safaridriver, chromedriver). */
export class Browser {
  private constructor(
    private readonly base: string,
    readonly info: BrowserInfo & Capabilities,
  ) {}

  static async open(driverUrl: string, capabilities: Capabilities): Promise<Browser> {
    const { sessionId, capabilities: info } = await call<SessionReply>(
      `${driverUrl}/session`,
      'POST',
      { capabilities: { alwaysMatch: capabilities } },
    );
    return new Browser(`${driverUrl}/session/${sessionId}`, info);
  }

  close(): Promise<unknown> {
    return call(this.base, 'DELETE');
  }

  goto(url: string): Promise<unknown> {
    return call(`${this.base}/url`, 'POST', { url });
  }

  timeouts(script: number): Promise<unknown> {
    return call(`${this.base}/timeouts`, 'POST', { script, pageLoad: 180_000 });
  }

  resize(width: number, height: number): Promise<unknown> {
    return call(`${this.base}/window/rect`, 'POST', { width, height });
  }

  run<T>(script: string, ...args: unknown[]): Promise<T> {
    return call(`${this.base}/execute/sync`, 'POST', { script, args });
  }

  runAsync<T>(script: string, ...args: unknown[]): Promise<T> {
    return call(`${this.base}/execute/async`, 'POST', { script, args });
  }

  async screenshot(): Promise<Buffer> {
    return Buffer.from(await call<string>(`${this.base}/screenshot`, 'GET'), 'base64');
  }

  private async find(xpath: string): Promise<string | null> {
    const found = await this.run<Record<string, string> | null>(FIND_VISIBLE, xpath);
    return found?.[ELEMENT] ?? null;
  }

  async exists(xpath: string): Promise<boolean> {
    return (await this.find(xpath)) !== null;
  }

  async waitFor(xpath: string, timeout = 30_000): Promise<string> {
    const deadline = Date.now() + timeout;
    let last: unknown = null;
    while (Date.now() < deadline) {
      try {
        const id = await this.find(xpath);
        if (id) return id;
      } catch (error) {
        last = error;
      }
      await pause(250);
    }
    throw new Error(`Tidak tampil dalam ${timeout} ms: ${xpath}${last ? ` (${last})` : ''}`);
  }

  async click(xpath: string, timeout?: number): Promise<void> {
    const deadline = Date.now() + (timeout ?? 30_000);
    for (;;) {
      const id = await this.waitFor(xpath, timeout);
      try {
        await call(`${this.base}/element/${id}/click`, 'POST', {});
        return;
      } catch (error) {
        if (Date.now() > deadline) throw error;
        await pause(300);
      }
    }
  }

  async type(xpath: string, text: string): Promise<void> {
    const id = await this.waitFor(xpath);
    await call(`${this.base}/element/${id}/clear`, 'POST', {}).catch(() => undefined);
    await call(`${this.base}/element/${id}/value`, 'POST', { text });
  }

  async waitUntil(script: string, timeout: number, ...args: unknown[]): Promise<void> {
    const deadline = Date.now() + timeout;
    let last: unknown = null;
    while (Date.now() < deadline) {
      try {
        if (await this.run<boolean>(script, ...args)) return;
        last = null;
      } catch (error) {
        last = error;
      }
      await pause(250);
    }
    throw new Error(`Tidak terpenuhi dalam ${timeout} ms: ${script}${last ? ` (${last})` : ''}`);
  }
}

const quoted = (text: string) => `'${text.replaceAll("'", '’')}'`;

export const byButton = (name: string) =>
  `//button[@aria-label=${quoted(name)} or normalize-space(.)=${quoted(name)}]`;
export const byLabel = (name: string) =>
  `//*[@id=//label[normalize-space(.)=${quoted(name)}]/@for or @aria-label=${quoted(name)}]`;
