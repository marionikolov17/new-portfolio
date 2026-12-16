import { cn } from '@/lib/cn';
import Container from './container';
import Reveal from './reveal';

/** A page section: consistent vertical rhythm, anchor offset and width. */
export function Section({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={cn('scroll-mt-8 py-24 sm:py-32', className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeader({
  title,
  index,
}: {
  title: string;
  /** Optional ordinal shown before the title, e.g. "01". */
  index?: string;
}) {
  return (
    <Reveal className="mb-12 flex items-center gap-4">
      <div className="flex shrink-0 items-baseline gap-4">
        {index && (
          <span className="text-base text-accent sm:text-lg">{index}.</span>
        )}
        <h2 className="text-2xl font-bold text-fg sm:text-3xl">{title}</h2>
      </div>
      <span aria-hidden className="h-px grow bg-border-strong sm:max-w-64" />
    </Reveal>
  );
}
