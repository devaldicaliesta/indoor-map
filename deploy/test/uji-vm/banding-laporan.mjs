import { readFileSync } from 'node:fs';

const [reportFile, samplesFile, certFile] = process.argv.slice(2);
const report = JSON.parse(readFileSync(reportFile, 'utf8'));
const lines = readFileSync(samplesFile, 'utf8').trim().split('\n').map(JSON.parse);
const facts = lines.pop();
const certificateEnd = Date.parse(readFileSync(certFile, 'utf8').trim().replace('notAfter=', ''));

const MB = 1024 * 1024;
const reportedAt = Date.parse(report.reported_at) / 1000;
const near = lines.filter((sample) => sample.t >= reportedAt - 12 && sample.t <= reportedAt + 1);
const rows = [];

function compare(name, reported, actual, ok) {
  rows.push(`| ${ok ? 'OK' : 'BEDA'} | ${name} | ${reported} | ${actual} |`);
  if (!ok) process.exitCode = 1;
}

const range = (values) => [Math.min(...values), Math.max(...values)];
const within = (value, [low, high], tolerance) =>
  value >= low - tolerance && value <= high + tolerance;
const serviceText = (services) =>
  services
    .map(({ name, state, health }) => `${name} ${state}${health ? ` (${health})` : ''}`)
    .sort()
    .join(', ');

compare('Sampel di sekitar laporan', `${near.length} sampel`, '≥ 5', near.length >= 5);

const load = [report.load_1, report.load_5, report.load_15].map(Number);
const loads = [...new Set(near.map((sample) => sample.load.join(' / ')))];
compare('Load 1/5/15 menit', load.join(' / '), loads.join('; '), loads.includes(load.join(' / ')));
compare('Jumlah inti CPU', report.cpu_count, facts.cpus, report.cpu_count === facts.cpus);
compare(
  'RAM total (byte)',
  report.memory_total_bytes,
  facts.memoryTotal,
  report.memory_total_bytes === facts.memoryTotal,
);
const available = range(near.map((sample) => sample.available));
compare(
  'RAM tersedia (byte, toleransi 128 MB)',
  report.memory_available_bytes,
  available.join(' – '),
  within(report.memory_available_bytes, available, 128 * MB),
);
for (const [path, [size]] of Object.entries(near[0]?.disks ?? {})) {
  const disk = report.disks.find((item) => item.path === path);
  const used = range(near.map((sample) => sample.disks[path][1]));
  compare(`Disk ${path}: ukuran (byte)`, disk?.total_bytes, size, disk?.total_bytes === size);
  compare(
    `Disk ${path}: terpakai (byte, toleransi 64 MB)`,
    disk?.used_bytes,
    used.join(' – '),
    disk !== undefined && within(disk.used_bytes, used, 64 * MB),
  );
}
compare(
  'Sertifikat berakhir',
  `${report.cert_domain} ${report.cert_expires_at}`,
  new Date(certificateEnd).toISOString(),
  report.cert_domain === 'admin.panduarah.test' &&
    Date.parse(report.cert_expires_at) === certificateEnd,
);
compare(
  'Versi aplikasi',
  report.app_version,
  facts.version,
  report.app_version === facts.version,
);
compare(
  'Layanan',
  serviceText(report.services),
  serviceText(facts.services),
  serviceText(report.services) === serviceText(facts.services),
);

process.stdout.write(
  `Laporan ${report.reported_at}\n\n| Hasil | Nilai | Di database | Di VM |\n| --- | --- | --- | --- |\n${rows.join('\n')}\n`,
);
