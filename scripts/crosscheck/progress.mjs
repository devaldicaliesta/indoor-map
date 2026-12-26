// Pemeriksaan papan status: PROGRESS.md dibandingkan dengan dokumen task, bukti E2E, dan riwayat git.
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const DONE = 'selesai';
// Frasa di catatan task selesai yang menandakan pembuktian tertunda; ditinjau manual (lihat docs/25-crosscheck.md).
const DEBT_PHRASES = [
  'belum dijalankan',
  'belum diuji',
  'belum diukur',
  'perlu diukur',
  'perlu dicek',
  'perlu `pnpm db:types` ulang',
  'menunggu uji',
  'belum:',
  'belum e2e',
];

export function parseProgress(text) {
  const tasks = [];
  let section = '';
  for (const line of text.split('\n')) {
    if (line.startsWith('## ')) section = line.slice(3).trim();
    const match = line.match(/^\| (T-\d+[a-z]?) \|/);
    if (!match) continue;
    const cells = line.split('|').map((cell) => cell.trim());
    tasks.push({
      id: cells[1],
      title: cells[2],
      deps: cells[3],
      status: cells[4],
      notes: cells.slice(5, -1).join('|'),
      section,
    });
  }
  return tasks;
}

function parentId(id) {
  return id.replace(/[a-z]$/, '');
}

function isDone(ref, tasks) {
  const release = ref.match(/^R(\d)$/);
  const members = release
    ? tasks.filter((task) => task.section.startsWith(`R${release[1]} `))
    : tasks.filter((task) => task.id === ref || parentId(task.id) === ref);
  return members.length > 0 && members.every((task) => task.status === DONE);
}

function checkDependencies(tasks) {
  const findings = [];
  for (const task of tasks.filter((t) => t.status === DONE)) {
    const refs = task.deps.split(',').map((ref) => ref.trim());
    for (const ref of refs.filter((r) => /^(T-\d+[a-z]?|R\d)$/.test(r))) {
      if (!isDone(ref, tasks)) findings.push(`${task.id} selesai, tetapi dependensi ${ref} belum`);
    }
  }
  return findings;
}

function checkDuplicates(tasks) {
  const seen = new Set();
  const findings = [];
  for (const task of tasks) {
    if (seen.has(task.id)) findings.push(`${task.id} muncul lebih dari sekali`);
    seen.add(task.id);
  }
  return findings;
}

function checkDefinitions(tasks, docsText) {
  // R3 sengaja dihapus dari docs (00-README.md); spesifikasinya ada di riwayat git. Task permintaan
  // pemilik hanya dicatat di PROGRESS.md, jadi temuan di sini ditinjau, bukan otomatis salah.
  return tasks
    .filter((task) => !task.section.startsWith('R3 '))
    .filter((task) => !/permintaan pemilik/i.test(`${task.section} ${task.notes}`))
    .filter((task) => !docsText.includes(task.id) && !docsText.includes(`${parentId(task.id)} `))
    .map((task) => `${task.id} tidak disebut di dokumen rilis mana pun`);
}

function evidenceExists(path) {
  return existsSync(path) && (!statSync(path).isDirectory() || readdirSync(path).length > 0);
}

// Teks semua README bukti dan spec E2E, untuk task yang dibuktikan bersama task lain.
function evidenceText(root) {
  return ['e2e/evidence', 'e2e/tests']
    .flatMap((dir) =>
      readdirSync(join(root, dir), { recursive: true })
        .filter((name) => /(README\.md|\.spec\.ts)$/.test(name))
        .map((name) => readFileSync(join(root, dir, name), 'utf8')),
    )
    .join('\n');
}

function checkEvidence(tasks, root) {
  const missing = [];
  const without = [];
  const folders = readdirSync(join(root, 'e2e/evidence'));
  const text = evidenceText(root);
  for (const task of tasks.filter((t) => t.status === DONE)) {
    const paths = [...task.notes.matchAll(/e2e\/evidence\/([\w./-]+?)\/?`/g)].map((m) => m[1]);
    for (const path of paths.filter((p) => !p.includes('xxx'))) {
      if (!evidenceExists(join(root, 'e2e/evidence', path))) {
        missing.push(`${task.id}: e2e/evidence/${path} tidak ada atau kosong`);
      }
    }
    const proven =
      paths.length > 0 ||
      folders.some((name) => name.startsWith(task.id)) ||
      new RegExp(`\\b${task.id}\\b`).test(text);
    if (!proven) without.push(task.id);
  }
  return { missing, without };
}

function checkDebt(tasks) {
  return tasks
    .filter((task) => task.status === DONE)
    .flatMap((task) => {
      const notes = task.notes.toLowerCase();
      const hits = DEBT_PHRASES.filter((phrase) => notes.includes(phrase));
      return hits.length ? [`${task.id}: ${hits.join(', ')}`] : [];
    });
}

function checkCommits(tasks, root) {
  const log = execFileSync('git', ['log', '--format=%s%n%b'], { cwd: root, maxBuffer: 1 << 28 });
  const text = log.toString();
  return tasks
    .filter((task) => task.status === DONE)
    .filter((task) => !new RegExp(`\\b${task.id}\\b`).test(text))
    .map((task) => `${task.id} selesai, tetapi tidak ada commit yang menyebutnya`);
}

function readDocs(root) {
  const dir = join(root, 'docs');
  return readdirSync(dir, { recursive: true })
    .filter((name) => name.endsWith('.md') && !name.endsWith('PROGRESS.md'))
    .map((name) => readFileSync(join(dir, name), 'utf8'))
    .join('\n');
}

export function checkProgress(root) {
  const tasks = parseProgress(readFileSync(join(root, 'docs/PROGRESS.md'), 'utf8'));
  const evidence = checkEvidence(tasks, root);
  const counts = {};
  for (const task of tasks) counts[task.status] = (counts[task.status] ?? 0) + 1;
  return {
    counts,
    open: tasks.filter((task) => task.status !== DONE).map((t) => `${t.id} (${t.status})`),
    errors: {
      'ID ganda': checkDuplicates(tasks),
      'Dependensi belum selesai': checkDependencies(tasks),
      'Bukti E2E yang dirujuk tidak ada': evidence.missing,
      'Task tanpa commit': checkCommits(tasks, root),
    },
    review: {
      'Task tanpa definisi di dokumen rilis': checkDefinitions(tasks, readDocs(root)),
      'Catatan yang menyebut pembuktian tertunda': checkDebt(tasks),
      'Task selesai tanpa bukti E2E (pastikan ada pgTAP/unit)': evidence.without.length
        ? [evidence.without.join(', ')]
        : [],
    },
  };
}
