import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { gzipSync } from 'node:zlib';
import { gpuPage } from './webgl-page.ts';

export type ServerMode = 'rekam' | 'putar' | 'terus';

export interface AppServerOptions {
  mode: ServerMode;
  dist: string;
  port: number;
  apiUrl?: string | undefined;
  recordings?: string | undefined;
  page?: { script: string; onReport: (report: string) => Promise<void> };
}

interface Recording {
  status: number;
  headers: Record<string, string>;
  file: string;
}

const API_PATH = /^\/(rest|auth|storage|functions)\/v1\//;
const TIMESTAMP = /\d{4}-\d{2}-\d{2}T[\d:.]+(?:Z|\+00:00)/g;
const KEPT_HEADERS = ['content-type', 'etag', 'cache-control', 'content-range', 'last-modified'];
const HOP_HEADERS = new Set([
  'connection',
  'content-encoding',
  'content-length',
  'keep-alive',
  'transfer-encoding',
]);
const TYPES: Record<string, string> = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.woff2': 'font/woff2',
};
const COMPRESSIBLE = /^(text\/|application\/(json|manifest)|image\/svg)/;
const ENTRY_FILES = new Set(['/index.html', '/sw.js', '/manifest.webmanifest', '/prefetch.js']);

export function recordingKey(method: string, url: URL, body: string): string {
  const query = [...url.searchParams]
    .map(([name, value]) => `${name}=${value.replace(TIMESTAMP, '<waktu>')}`)
    .sort()
    .join('&');
  const rpc = url.pathname.startsWith('/rest/v1/rpc/')
    ? ` ${body.replace(TIMESTAMP, '<waktu>')}`
    : '';
  return `${method} ${url.pathname}${query ? `?${query}` : ''}${rpc}`;
}

function renewSession(stored: Buffer): Buffer {
  const session = JSON.parse(stored.toString('utf8')) as Record<string, unknown>;
  if (!session.access_token) return stored;
  const expires_in = 24 * 3600;
  const expires_at = Math.floor(Date.now() / 1000) + expires_in;
  return Buffer.from(JSON.stringify({ ...session, expires_in, expires_at }));
}

async function readBody(request: IncomingMessage): Promise<Buffer> {
  const chunks: Buffer[] = [];
  for await (const chunk of request) chunks.push(chunk as Buffer);
  return Buffer.concat(chunks);
}

function contentPolicy(dist: string): string | null {
  const file = join(dist, '_headers');
  if (!existsSync(file)) return null;
  return /Content-Security-Policy: (.+)/.exec(readFileSync(file, 'utf8'))?.[1]?.trim() ?? null;
}

export function createAppServer(options: AppServerOptions) {
  const { mode, dist, port, apiUrl, recordings, page } = options;
  const indexFile = recordings ? join(recordings, 'index.json') : null;
  const index = new Map<string, Recording>(
    indexFile && mode === 'putar'
      ? Object.entries(JSON.parse(readFileSync(indexFile, 'utf8')) as Record<string, Recording>)
      : [],
  );
  const missing = new Set<string>();
  const compressed = new Map<string, Buffer>();
  const policy = contentPolicy(dist);

  function send(
    request: IncomingMessage,
    response: ServerResponse,
    status: number,
    headers: Record<string, string>,
    body: Buffer,
    cacheKey?: string,
  ) {
    const etag = headers.etag;
    if (status === 200 && etag && request.headers['if-none-match'] === etag) {
      response.writeHead(304, { etag, 'cache-control': headers['cache-control'] ?? 'no-cache' });
      response.end();
      return;
    }
    const wantsGzip = String(request.headers['accept-encoding'] ?? '').includes('gzip');
    if (wantsGzip && body.length > 1024 && COMPRESSIBLE.test(headers['content-type'] ?? '')) {
      const key = cacheKey ?? createHash('sha1').update(body).digest('hex');
      let packed = compressed.get(key);
      if (!packed) {
        packed = gzipSync(body);
        compressed.set(key, packed);
      }
      response.writeHead(status, {
        ...headers,
        'content-encoding': 'gzip',
        vary: 'Accept-Encoding',
      });
      response.end(packed);
      return;
    }
    response.writeHead(status, headers);
    response.end(body);
  }

  async function forward(request: IncomingMessage, url: URL, body: Buffer) {
    const headers = new Headers();
    for (const [name, value] of Object.entries(request.headers)) {
      if (typeof value !== 'string' || name === 'host' || name === 'if-none-match') continue;
      if (!HOP_HEADERS.has(name)) headers.set(name, value);
    }
    headers.set('accept-encoding', 'identity');
    const hasBody = request.method !== 'GET' && request.method !== 'HEAD';
    const upstream = await fetch(`${apiUrl}${url.pathname}${url.search}`, {
      method: request.method ?? 'GET',
      headers,
      redirect: 'manual',
      ...(hasBody ? { body: new Uint8Array(body) } : {}),
    });
    const answer: Record<string, string> = {};
    upstream.headers.forEach((value, name) => {
      if (!HOP_HEADERS.has(name) && name !== 'set-cookie') answer[name] = value;
    });
    return {
      status: upstream.status,
      headers: answer,
      body: Buffer.from(await upstream.arrayBuffer()),
    };
  }

  function record(key: string, status: number, headers: Record<string, string>, body: Buffer) {
    if (!recordings || !indexFile) return;
    mkdirSync(recordings, { recursive: true });
    const file = `${createHash('sha1').update(body).digest('hex')}.bin`;
    writeFileSync(join(recordings, file), body);
    const kept = Object.fromEntries(
      KEPT_HEADERS.flatMap((name) => (headers[name] ? [[name, headers[name]]] : [])),
    );
    index.set(key, { status, headers: kept, file });
    writeFileSync(indexFile, JSON.stringify(Object.fromEntries(index), null, 2));
  }

  async function serveApi(request: IncomingMessage, response: ServerResponse, url: URL) {
    const body = await readBody(request);
    const key = recordingKey(request.method ?? 'GET', url, body.toString('utf8'));
    if (mode === 'putar') {
      const found = index.get(key);
      if (!found || !recordings) {
        missing.add(key);
        response.writeHead(501, { 'content-type': 'application/json' });
        response.end(JSON.stringify({ message: 'Permintaan ini tidak ada di rekaman.', key }));
        return;
      }
      const stored = readFileSync(join(recordings, found.file));
      if (url.pathname === '/auth/v1/token') {
        send(request, response, found.status, found.headers, renewSession(stored));
        return;
      }
      send(request, response, found.status, found.headers, stored, found.file);
      return;
    }
    const answer = await forward(request, url, body);
    if (mode === 'rekam') record(key, answer.status, answer.headers, answer.body);
    send(request, response, answer.status, answer.headers, answer.body);
  }

  function serveFile(request: IncomingMessage, response: ServerResponse, url: URL) {
    const wanted = normalize(decodeURIComponent(url.pathname)).replaceAll('\\', '/');
    const found = existsSync(join(dist, wanted)) && statSync(join(dist, wanted)).isFile();
    const path = found && !wanted.includes('..') ? wanted : '/index.html';
    const cache = path.startsWith('/assets/')
      ? 'public, max-age=31536000, immutable'
      : ENTRY_FILES.has(path)
        ? 'no-cache'
        : '';
    const headers: Record<string, string> = {
      'content-type': TYPES[extname(path)] ?? 'application/octet-stream',
      'x-content-type-options': 'nosniff',
      ...(cache ? { 'cache-control': cache } : {}),
      ...(policy ? { 'content-security-policy': policy } : {}),
    };
    const file = readFileSync(join(dist, path));
    if (page && path === '/index.html') {
      const html = file
        .toString('utf8')
        .replace('<head>', '<head><script src="/__uji/alur.js"></script>');
      send(request, response, 200, headers, Buffer.from(html));
      return;
    }
    send(request, response, 200, headers, file, path);
  }

  const server = createServer((request, response) => {
    const url = new URL(request.url ?? '/', `http://localhost:${port}`);
    if (url.pathname === '/__uji/tak-terekam') {
      response.writeHead(200, { 'content-type': 'application/json' });
      response.end(JSON.stringify([...missing]));
      return;
    }
    if (url.pathname === '/__uji/gpu') {
      response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
      response.end(gpuPage(url.searchParams.has('blok')));
      return;
    }
    if (page && url.pathname === '/__uji/alur.js') {
      response.writeHead(200, {
        'content-type': 'text/javascript; charset=utf-8',
        'cache-control': 'no-store',
      });
      response.end(page.script);
      return;
    }
    if (page && url.pathname === '/__uji/lapor') {
      readBody(request)
        .then((body) => page.onReport(body.toString('utf8')))
        .finally(() => response.writeHead(204).end());
      return;
    }
    if (!API_PATH.test(url.pathname)) {
      serveFile(request, response, url);
      return;
    }
    serveApi(request, response, url).catch((error: unknown) => {
      process.stderr.write(`${request.method} ${url.pathname}: ${String(error)}\n`);
      if (!response.headersSent) response.writeHead(502);
      response.end();
    });
  });
  return { server, listen: () => new Promise<void>((done) => server.listen(port, () => done())) };
}
