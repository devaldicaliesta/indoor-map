// Audit aturan CLAUDE.md di seluruh repo (bukan hanya diff), untuk aturan yang tidak dijaga Biome.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const MAX_LINES = 300;
const CODE = /^(apps|packages|supabase\/functions|services|devices)\/.*\.(ts|tsx|py|cs)$/;
const NOT_PRODUCTION = /(\/test\/|\/tests\/|\.test\.|\.spec\.|database\.types\.ts$|\/scripts\/)/;
const DATA_FILES = /^packages\/(ui\/src\/pictograms\/library|domain\/src\/pictograms)\.ts$/;
// Istilah industri hanya boleh di data (template, katalog, pilihan form) dan teks situs vendor.
const INDUSTRY_TERMS = /\b(tenant|tenants|toko|mall|poli)\b/i;
const INDUSTRY_ALLOWED =
  /(apps\/landing\/|vendor\/src\/copy\.ts$|domain\/src\/(templates\/|(pictograms|trial-request|trial-sample)\.ts$)|\/locales?\/|\.json$)/;

function git(root, args) {
  return execFileSync('git', args, { cwd: root, maxBuffer: 1 << 28 }).toString();
}

function trackedFiles(root) {
  return git(root, ['ls-files']).split('\n').filter(Boolean);
}

function scanLines(root, files, test) {
  const findings = [];
  for (const file of files) {
    const lines = readFileSync(join(root, file), 'utf8').split('\n');
    lines.forEach((line, index) => {
      if (test(line, file)) findings.push(`${file}:${index + 1}  ${line.trim().slice(0, 100)}`);
    });
  }
  return findings;
}

function isComment(line) {
  return /^\s*(\/\/|\/\*|\*|#|--)/.test(line);
}

function longFiles(root, files) {
  return files
    .filter((file) => !NOT_PRODUCTION.test(file) && !DATA_FILES.test(file))
    .map((file) => [file, readFileSync(join(root, file), 'utf8').split('\n').length])
    .filter(([, count]) => count > MAX_LINES)
    .sort((a, b) => b[1] - a[1])
    .map(([file, count]) => `${file} (${count} baris)`);
}

function changesOnlyComments(root, commit, file) {
  return git(root, ['show', '-U0', '--format=', commit, '--', file])
    .split('\n')
    .filter((line) => /^[+-]/.test(line) && !/^(\+\+\+|---) /.test(line))
    .every((line) => /^[+-]\s*(--.*)?$/.test(line));
}

// Migrasi yang diubah oleh commit main setelah commit yang menambahkannya. Perubahan yang hanya
// menyentuh komentar tidak mengubah skema, jadi dipisah sebagai temuan tinjau.
function editedMigrations(root, files) {
  const edited = { code: [], comments: [] };
  for (const file of files.filter((f) => /^supabase\/migrations\/.*\.sql$/.test(f))) {
    const commits = git(root, ['log', '--first-parent', '--format=%h', 'HEAD', '--', file])
      .split('\n')
      .filter(Boolean)
      .slice(0, -1);
    for (const commit of commits) {
      const kind = changesOnlyComments(root, commit, file) ? 'comments' : 'code';
      edited[kind].push(`${file} (${commit})`);
    }
  }
  return edited;
}

export function auditRepo(root) {
  const files = trackedFiles(root);
  const code = files.filter((file) => CODE.test(file));
  const production = code.filter((file) => !NOT_PRODUCTION.test(file));
  const migrations = editedMigrations(root, files);
  const secrets = files.filter((file) => /(^|\/)\.env(\.local|\.production)?$/.test(file));
  const compiledPython = files.filter((file) => /(^|\/)__pycache__\/|\.pyc$/.test(file));
  return {
    errors: {
      'Rahasia ter-commit (.env)': secrets,
      'Berkas Python terkompilasi ter-commit': compiledPython,
      'Migrasi diubah setelah merge': migrations.code,
      'TODO/FIXME tanpa nomor task': scanLines(
        root,
        code,
        (line) => /\b(TODO|FIXME)\b/.test(line) && !/T-\d+/.test(line),
      ),
      'ts-ignore / ts-nocheck': scanLines(root, code, (line) => /@ts-(ignore|nocheck)/.test(line)),
    },
    review: {
      'Migrasi lama yang hanya diubah komentarnya': migrations.comments,
      'Tag kebutuhan di komentar': scanLines(
        root,
        code,
        (line) => isComment(line) && /\bN?FR-[A-Z]+-\d+/.test(line),
      ),
      'Istilah industri di kode produksi': scanLines(
        root,
        production.filter((file) => !INDUSTRY_ALLOWED.test(file)),
        (line) => INDUSTRY_TERMS.test(line),
      ),
      [`File produksi di atas ${MAX_LINES} baris`]: longFiles(root, code),
    },
  };
}
