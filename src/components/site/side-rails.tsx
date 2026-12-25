import { site, socials } from '@/constants/site';
import { cn } from '@/lib/cn';

/** Fixed social links (left) and email (right) on large screens. */
export default function SideRails({
  inactive = false,
}: {
  /** Blurs the rails and blocks interaction while the menu is open. */
  inactive?: boolean;
}) {
  const rail = cn(
    'fixed z-10 hidden flex-col items-center transition duration-300 ease-in-out lg:flex',
    inactive && 'blur-xs',
  );

  return (
    <>
      <div inert={inactive} className={cn(rail, 'bottom-0 left-12 gap-y-4')}>
        <ul className="flex flex-col items-center gap-y-4">
          {socials.map(({ label, href, Icon }) => (
            <li key={href}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-7 w-7 items-center justify-center text-fg-muted transition duration-200 hover:-translate-y-1 hover:text-accent"
              >
                <Icon className="h-5 w-5" aria-hidden />
              </a>
            </li>
          ))}
        </ul>
        <span aria-hidden className="h-32 w-px bg-fg-muted" />
      </div>

      <div inert={inactive} className={cn(rail, 'top-0 right-12')}>
        <span aria-hidden className="h-24 w-px bg-fg-muted" />
        <a
          href={`mailto:${site.email}`}
          className="mt-4 text-sm tracking-wide text-fg-muted transition duration-200 [writing-mode:vertical-rl] hover:translate-y-1 hover:text-accent"
        >
          {site.email}
        </a>
      </div>
    </>
  );
}
