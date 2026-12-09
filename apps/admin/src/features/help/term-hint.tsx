import { Tooltip, TooltipContent, TooltipTrigger } from '@indoor/ui';
import { InfoIcon } from 'lucide-react';
import { GLOSSARY, type GlossaryTerm } from './glossary';

/**
 * Penjelasan istilah di samping judul. Berupa tombol agar tooltip juga terbuka lewat fokus
 * keyboard dan dibacakan pembaca layar, bukan hanya saat kursor diarahkan.
 */
export function TermHint({ term }: { term: GlossaryTerm }) {
  const entry = GLOSSARY[term];
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          aria-label={`Arti ${entry.term}`}
          data-tour="term-hint"
          className="inline-flex size-6 shrink-0 cursor-help items-center justify-center self-center rounded-sm text-ink-muted hover:bg-canvas hover:text-ink"
        >
          <InfoIcon className="size-4" strokeWidth={1.75} aria-hidden="true" />
        </button>
      </TooltipTrigger>
      <TooltipContent side="bottom" className="max-w-xs text-sm">
        <strong>{entry.term}</strong>: {entry.definition}
      </TooltipContent>
    </Tooltip>
  );
}
