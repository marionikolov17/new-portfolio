import { cn } from '@/lib/cn';

const widths = {
  /** Long-form reading width (~65–70 characters per line). */
  prose: 'max-w-2xl',
  /** Default width for page sections. */
  content: 'max-w-4xl',
  /** Grids, galleries, wide media. */
  wide: 'max-w-6xl',
} as const;

export default function Container({
  size = 'content',
  className,
  children,
}: {
  size?: keyof typeof widths;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn('mx-auto w-full px-6 sm:px-10', widths[size], className)}
    >
      {children}
    </div>
  );
}
