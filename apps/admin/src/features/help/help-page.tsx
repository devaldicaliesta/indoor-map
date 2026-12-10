import { visibleModulesFor } from '@indoor/domain';
import { Button, cn, EmptyState } from '@indoor/ui';
import { RouteIcon } from 'lucide-react';
import { useEffect } from 'react';
import { Link, useLocation, useParams } from 'react-router';
import { useCurrentProfile } from '../../app/auth/current-profile';
import { AdminTourButton, useAdminTour } from '../../app/tour';
import { helpArticle, helpContents } from './articles';
import { GLOSSARY } from './glossary';
import { MarkdownView } from './markdown-view';
import { GETTING_STARTED_SLUG, GLOSSARY_SLUG } from './slugs';
import { HELP_TOUR, ONBOARDING_TOUR } from './tour';

function GlossaryArticle() {
  return (
    <div className="grid max-w-prose gap-3 leading-relaxed">
      <h2 className="font-bold text-2xl">Istilah penting</h2>
      <dl className="grid gap-3">
        {Object.values(GLOSSARY).map((entry) => (
          <div key={entry.term}>
            <dt className="font-bold">{entry.term}</dt>
            <dd className="text-ink-muted">{entry.definition}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** `#bagian` di alamat menggulir ke judul itu dan memindahkan fokus ke sana. */
function useScrollToHash(slug: string) {
  const { hash } = useLocation();
  // `slug` ikut agar pindah artikel dengan `#bagian` yang sama tetap menggulir.
  useEffect(() => {
    let id = '';
    try {
      id = decodeURIComponent(hash.slice(1));
    } catch {
      // `#` yang rusak di alamat diabaikan, artikel tetap tampil.
    }
    const target = id ? document.getElementById(id) : null;
    if (target) {
      target.scrollIntoView();
      target.focus({ preventScroll: true });
    }
  }, [hash, slug]);
}

export function HelpPage() {
  const slug = useParams().slug ?? GETTING_STARTED_SLUG;
  const profile = useCurrentProfile().data ?? null;
  const contents = helpContents(profile ? visibleModulesFor(profile).map((m) => m.module) : []);
  const article = slug === GLOSSARY_SLUG ? null : helpArticle(slug);
  const onboarding = useAdminTour(ONBOARDING_TOUR, { autoStart: false });
  useScrollToHash(slug);

  const links = [
    ...contents.map((item) => ({ slug: item.slug, title: item.title })),
    { slug: GLOSSARY_SLUG, title: 'Istilah penting' },
  ];

  return (
    <div className="grid gap-4 p-(--panel-padding)">
      <div className="flex items-baseline gap-3">
        <h1 className="font-bold text-xl">Bantuan</h1>
        <div className="ml-auto flex gap-2">
          <Button
            variant="ghost"
            size="sm"
            data-tour="help-onboarding"
            onClick={() => void onboarding.start()}
          >
            <RouteIcon aria-hidden="true" strokeWidth={1.75} />
            Tur pengenalan
          </Button>
          <AdminTourButton tour={HELP_TOUR} />
        </div>
      </div>
      <div className="grid items-start gap-6 md:grid-cols-[14rem_minmax(0,1fr)]">
        <nav aria-label="Daftar artikel bantuan" data-tour="help-contents">
          <ul className="grid gap-0.5">
            {links.map((link) => (
              <li key={link.slug}>
                <Link
                  to={`/help/${link.slug}`}
                  aria-current={link.slug === slug ? 'page' : undefined}
                  className={cn(
                    'block rounded-sm px-3 py-1.5 hover:bg-canvas',
                    link.slug === slug && 'bg-signal-soft font-bold hover:bg-signal-soft',
                  )}
                >
                  {link.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <article
          data-tour="help-article"
          className="rounded-sm border border-line bg-surface p-(--panel-padding)"
        >
          {slug === GLOSSARY_SLUG ? (
            <GlossaryArticle />
          ) : article ? (
            <MarkdownView blocks={article.blocks} />
          ) : (
            <EmptyState
              title="Artikel tidak ditemukan"
              description="Pilih artikel dari daftar di samping."
            />
          )}
        </article>
      </div>
    </div>
  );
}
