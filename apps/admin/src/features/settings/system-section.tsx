import type { ReactNode } from 'react';

export function Section({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section className="grid gap-4 border-line border-t pt-4 first:border-t-0 first:pt-0">
      <div>
        <h2 className="font-bold text-lg">{title}</h2>
        <p className="text-ink-muted">{description}</p>
      </div>
      <div className="grid grid-cols-2 gap-4">{children}</div>
    </section>
  );
}
