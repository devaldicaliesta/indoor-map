import { parseArgs } from 'node:util';
import { createAppServer, type ServerMode } from './app-server.ts';

const { values } = parseArgs({
  options: {
    mode: { type: 'string', default: 'putar' },
    dist: { type: 'string' },
    port: { type: 'string', default: '4173' },
    api: { type: 'string' },
    rekaman: { type: 'string' },
  },
});

if (!values.dist) throw new Error('--dist wajib diisi (lihat tests/perf/README.md).');

const { listen } = createAppServer({
  mode: values.mode as ServerMode,
  dist: values.dist,
  port: Number(values.port),
  apiUrl: values.api,
  recordings: values.rekaman,
});
await listen();
process.stdout.write(`Siap di http://localhost:${values.port} (${values.mode})\n`);
