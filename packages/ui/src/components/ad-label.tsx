import { cn } from '../lib/utils';

/**
 * Label wajib setiap tampilan iklan dan sponsor. Teks wajib diisi dan tidak ada varian
 * tersembunyi: pengunjung harus selalu bisa membedakan iklan dari isi peta.
 */
function AdLabel({ children, className }: { children: string; className?: string }) {
  return (
    <span
      data-slot="ad-label"
      className={cn(
        'inline-flex w-fit shrink-0 items-center whitespace-nowrap rounded-sm border border-ink bg-surface px-1.5 py-0.5 font-bold text-ink text-xs leading-none',
        className,
      )}
    >
      {children}
    </span>
  );
}

export { AdLabel };
