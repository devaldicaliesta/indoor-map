import { parseChangelog } from '@indoor/domain';
// Catatan rilis ikut dibundel saat build, jadi isinya selalu sesuai versi Admin yang terpasang.
import changelog from '../../../../../CHANGELOG.md?raw';

const entries = parseChangelog(changelog).slice(0, 3);
const date = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

export function ReleaseNotes() {
  if (entries.length === 0) return null;
  return (
    <section className="grid max-w-3xl gap-3" data-tour="health-release-notes">
      <h2 className="font-bold text-lg">Catatan rilis</h2>
      {entries.map((entry) => (
        <article key={entry.version} className="grid gap-1" aria-label={`Versi ${entry.version}`}>
          <h3 className="font-bold">
            <span className="font-mono">{entry.version}</span>
            <span className="font-normal text-ink-muted">
              {' · '}
              {date.format(new Date(`${entry.date}T00:00:00`))}
            </span>
          </h3>
          <ul className="grid list-disc gap-1 pl-5">
            {entry.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      ))}
    </section>
  );
}
