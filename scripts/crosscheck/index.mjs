// Crosscheck statis hasil pengerjaan: papan status, aturan repo, dan status CI di main.
// Langkah yang butuh Docker/Supabase/Playwright dijalankan manual (docs/25-crosscheck.md).
// Pakai: node scripts/crosscheck/index.mjs [--no-ci] > laporan.md
import { execFileSync } from 'node:child_process';
import { auditRepo } from './audit.mjs';
import { checkProgress } from './progress.mjs';

const root = process.cwd();
const REQUIRED_WORKFLOWS = ['CI', 'E2E', 'Security'];

function ciOnMain() {
  try {
    const remote = execFileSync('git', ['remote', 'get-url', 'origin']).toString();
    const repo = remote.match(/github\.com[/:]([^/]+\/[^/.\s]+)/)?.[1];
    const json = execFileSync('gh', [
      'api',
      `repos/${repo}/actions/runs?branch=main&per_page=50`,
      '--jq',
      '[.workflow_runs[] | {name, conclusion, sha: .head_sha[0:7], at: .created_at}]',
    ]).toString();
    const latest = new Map();
    for (const run of JSON.parse(json)) if (!latest.has(run.name)) latest.set(run.name, run);
    return [...latest.values()];
  } catch {
    return null;
  }
}

function section(title, groups, mark) {
  const lines = [`## ${title}`, ''];
  for (const [name, items] of Object.entries(groups)) {
    lines.push(`- ${items.length ? mark : 'OK'} **${name}**: ${items.length}`);
    for (const item of items.slice(0, 40)) lines.push(`  - ${item}`);
    if (items.length > 40) lines.push(`  - … dan ${items.length - 40} lagi`);
  }
  return [...lines, ''];
}

const progress = checkProgress(root);
const audit = auditRepo(root);
const runs = process.argv.includes('--no-ci') ? null : ciOnMain();
const ciErrors = runs
  ? REQUIRED_WORKFLOWS.filter(
      (name) => runs.find((run) => run.name === name)?.conclusion !== 'success',
    ).map((name) => `${name} tidak hijau di run terakhir main`)
  : [];

const out = [
  '# Crosscheck statis',
  '',
  `Status task: ${Object.entries(progress.counts)
    .map(([status, n]) => `${status} ${n}`)
    .join(' · ')}`,
  `Belum selesai: ${progress.open.join(', ') || '-'}`,
  '',
  ...section('Gagal (wajib diperbaiki)', { ...progress.errors, ...audit.errors }, 'GAGAL'),
  ...section('Tinjau manual', { ...progress.review, ...audit.review }, 'TINJAU'),
  '## CI di main',
  '',
  ...(runs
    ? runs.map((run) => `- ${run.name}: ${run.conclusion ?? 'berjalan'} (${run.sha}, ${run.at})`)
    : ['- dilewati (tanpa `gh` atau `--no-ci`)']),
  ...ciErrors.map((error) => `- GAGAL ${error}`),
];

console.log(out.join('\n'));
const failed =
  ciErrors.length +
  Object.values({ ...progress.errors, ...audit.errors }).reduce((n, items) => n + items.length, 0);
process.exit(failed ? 1 : 0);
