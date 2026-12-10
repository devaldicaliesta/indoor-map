import { Button } from '@indoor/ui';
import { BookOpenIcon } from 'lucide-react';
import { Link } from 'react-router';

/** Tautan "Bantuan" di kepala halaman, menuju artikel menu itu (atau bagiannya lewat `#`). */
export function HelpLink({ slug, section }: { slug: string; section?: string }) {
  const to = `/help/${slug}${section ? `#${section}` : ''}`;
  return (
    <Button asChild variant="ghost" size="sm" data-tour="help-link">
      <Link to={to}>
        <BookOpenIcon aria-hidden="true" strokeWidth={1.75} />
        Bantuan
      </Link>
    </Button>
  );
}
