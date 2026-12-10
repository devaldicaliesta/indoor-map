import { Fragment } from 'react';
import { Link } from 'react-router';
import type { Block, Inline } from './markdown';

function InlineContent({ parts }: { parts: Inline[] }) {
  return (
    <>
      {parts.map((part, index) => {
        const key = `${index}-${part.kind}`;
        switch (part.kind) {
          case 'strong':
            return <strong key={key}>{part.text}</strong>;
          case 'code':
            return (
              <code key={key} className="rounded-sm bg-canvas px-1 text-[0.9em]">
                {part.text}
              </code>
            );
          case 'link':
            // Hanya tautan di dalam Admin: artikel harus terbuka tanpa internet.
            return part.href.startsWith('/') || part.href.startsWith('#') ? (
              <Link
                key={key}
                to={part.href}
                className="font-bold text-ink underline underline-offset-4"
              >
                {part.text}
              </Link>
            ) : (
              <Fragment key={key}>{part.text}</Fragment>
            );
          default:
            return <Fragment key={key}>{part.text}</Fragment>;
        }
      })}
    </>
  );
}

const HEADING_CLASS = {
  1: 'font-bold text-2xl',
  2: 'mt-4 font-bold text-lg',
  3: 'mt-2 font-bold',
} as const;

export function MarkdownView({ blocks }: { blocks: Block[] }) {
  return (
    <div className="grid max-w-prose gap-3 leading-relaxed">
      {blocks.map((block, index) => {
        const key = `${index}-${block.kind}`;
        switch (block.kind) {
          case 'heading': {
            // Judul halaman (h1) adalah "Bantuan", jadi judul artikel turun satu tingkat.
            const Tag = `h${block.level + 1}` as 'h2' | 'h3' | 'h4';
            return (
              <Tag
                key={key}
                id={block.id}
                tabIndex={-1}
                className={`scroll-mt-4 ${HEADING_CLASS[block.level]}`}
              >
                <InlineContent parts={block.content} />
              </Tag>
            );
          }
          case 'list': {
            const Tag = block.ordered ? 'ol' : 'ul';
            return (
              <Tag
                key={key}
                className={`grid gap-1 pl-6 ${block.ordered ? 'list-decimal' : 'list-disc'}`}
              >
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex}>
                    <InlineContent parts={item} />
                  </li>
                ))}
              </Tag>
            );
          }
          case 'note':
            return (
              <aside
                key={key}
                className="rounded-sm border-signal border-l-4 bg-signal-soft px-4 py-3 text-sm"
              >
                <InlineContent parts={block.content} />
              </aside>
            );
          default:
            return (
              <p key={key}>
                <InlineContent parts={block.content} />
              </p>
            );
        }
      })}
    </div>
  );
}
