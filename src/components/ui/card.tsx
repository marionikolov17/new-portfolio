import { cn } from '@/lib/cn';

/** Bordered surface for grouped content (awards, post previews, ...). */
export default function Card({
  interactive = false,
  className,
  children,
}: {
  /** Highlights the border on hover; use when the card contains the main link. */
  interactive?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-border bg-surface p-6 md:p-8',
        interactive && 'transition-colors duration-200 hover:border-accent/40',
        className,
      )}
    >
      {children}
    </div>
  );
}
