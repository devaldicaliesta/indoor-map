import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createAppServer } from '../src/app-server.ts';

const hook = `(() => {
  const log = [];
  const post = (o) => fetch('/__uji/lapor', { method: 'POST', body: JSON.stringify(o) });
  addEventListener('error', (e) => log.push('error ' + (e.message || e.target?.src)), true);
  addEventListener('unhandledrejection', (e) => log.push('rej ' + e.reason));
  for (const k of ['error', 'warn']) { const o = console[k]; console[k] = (...a) => { log.push(k + ' ' + a.map((x) => x?.message ?? String(x)).join(' ').slice(0, 400)); o.apply(console, a); }; }
  const preserve = !location.search.includes('asli');
  const original = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (type, options) {
    const gl = original.call(this, type, type === 'webgl2' && preserve ? { ...options, preserveDrawingBuffer: true } : options);
    if (type !== 'webgl2' || !gl || gl.__uji || this.width < 200) return gl;
    gl.__uji = true;
    this.addEventListener('webglcontextlost', () => log.push('konteks hilang'));
    this.addEventListener('webglcontextrestored', () => log.push('konteks pulih'));
    log.push('ctx ' + JSON.stringify(options) + ' ' + this.width + 'x' + this.height + ' ' + JSON.stringify(gl.getContextAttributes()));
    const link = gl.linkProgram.bind(gl);
    gl.linkProgram = (p) => { link(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) log.push('link ' + gl.getProgramInfoLog(p)); };
    const compile = gl.compileShader.bind(gl);
    gl.compileShader = (s) => { compile(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) log.push('shader ' + gl.getShaderInfoLog(s)); };
    let draws = 0;
    const errors = {};
    for (const name of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced']) {
      const draw = gl[name].bind(gl);
      gl[name] = (...a) => { draw(...a); draws++; if (draws < 3000) { const e = gl.getError(); if (e) errors[name + ' ' + e] = (errors[name + ' ' + e] ?? 0) + 1; } };
    }
    window.__uji = { gl, draws: () => draws, errors };
    return gl;
  };
  setTimeout(() => {
    const u = window.__uji;
    const out = { url: location.search, ready: document.querySelector('[data-testid="venue-map"]')?.dataset.ready, log };
    if (u) {
      const { gl } = u;
      const w = gl.drawingBufferWidth, h = gl.drawingBufferHeight;
      const px = new Uint8Array(w * h * 4);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px);
      const colors = new Map();
      for (let i = 0; i < px.length; i += 4) { const c = px[i] + ',' + px[i + 1] + ',' + px[i + 2] + ',' + px[i + 3]; colors.set(c, (colors.get(c) ?? 0) + 1); }
      Object.assign(out, { draws: u.draws(), errors: u.errors, size: [w, h], colors: colors.size, top: [...colors].sort((a, b) => b[1] - a[1]).slice(0, 6), renderer: gl.getParameter(gl.RENDERER), lost: gl.isContextLost() });
    }
    post(out);
  }, 25000);
})();`;

const scenario = JSON.parse(readFileSync('bekal/skenario.json', 'utf8'));
mkdirSync('out', { recursive: true });
let answer: (body: string) => void = () => {};
const app = createAppServer({
  mode: 'putar',
  dist: 'bekal/visitor',
  port: 4173,
  recordings: 'bekal/rekaman',
  page: { script: hook, onReport: async (body) => answer(body) },
});
await app.listen();
const open = (url: string) => execFileSync('open', ['-a', 'Safari', url]);
const shot = (name: string) => execFileSync('/usr/sbin/screencapture', ['-x', `out/${name}.png`]);
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

for (const name of ['gpu', 'gpu?blok']) {
  const body = await new Promise<string>((resolve) => {
    answer = resolve;
    open(`http://localhost:4173/__uji/${name}`);
    setTimeout(() => resolve('tanpa laporan'), 40_000);
  });
  process.stdout.write(`${name} ${body}\n`);
  await wait(1_000);
  shot(name.replace('?', '-'));
}
const { venueId, originCode } = scenario.device;
for (const name of ['simpan', 'asli']) {
  const body = await new Promise<string>((resolve) => {
    answer = resolve;
    open(`http://localhost:4173/v/${venueId}?o=${originCode}&lang=id&${name}=1`);
    setTimeout(() => resolve('tanpa laporan'), 90_000);
  });
  process.stdout.write(`${name} ${body}\n`);
  writeFileSync(`out/${name}.json`, body);
  shot(name);
}
process.exit(0);
