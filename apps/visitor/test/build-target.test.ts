import { build } from 'vite';
import { describe, expect, it } from 'vitest';
import config from '../vite.config';

const SOURCE = 'class Cache { static { this.ready = 1 } }\nglobalThis.ready = Cache.ready;';

async function compile(options: typeof config.build) {
  const result = await build({
    configFile: false,
    envFile: false,
    logLevel: 'silent',
    build: { ...options, write: false, rolldownOptions: { input: 'contoh.js' } },
    plugins: [
      {
        name: 'contoh',
        resolveId: (id) => (id === 'contoh.js' ? id : null),
        load: (id) => (id === 'contoh.js' ? SOURCE : null),
      },
    ],
  });
  const [first] = [result].flat();
  if (!first || !('output' in first)) throw new Error('Build tanpa hasil');
  return first.output.map((file) => (file.type === 'chunk' ? file.code : '')).join('\n');
}

describe('sasaran build', () => {
  it('menurunkan sintaks yang belum dikenal Safari iOS 15', async () => {
    expect(await compile({ target: 'esnext' })).toMatch(/static\s*\{/);
    const code = await compile(config.build);
    expect(code).toContain('ready');
    expect(code).not.toMatch(/static\s*\{/);
  });
});
