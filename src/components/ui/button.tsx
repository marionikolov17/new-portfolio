import type { ComponentPropsWithoutRef } from 'react';
import { cn } from '@/lib/cn';
import SmartLink from './smart-link';

const variants = {
  /** The one main action in a view. */
  primary: 'bg-accent-strong text-white hover:bg-accent-strong-hover',
  /** Supporting actions. */
  secondary:
    'border border-border-strong bg-surface-raised text-fg-muted hover:bg-surface-hover hover:text-fg',
  /** Low-emphasis, text-like actions. */
  ghost: 'text-fg-muted hover:text-accent',
} as const;

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-base',
} as const;

type StyleProps = {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  className?: string;
};

export function buttonStyles({
  variant = 'primary',
  size = 'md',
  className,
}: StyleProps = {}) {
  return cn(
    'group inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg font-medium transition-colors duration-200',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
    variants[variant],
    variant !== 'ghost' && sizes[size],
    className,
  );
}

export function Button({
  variant,
  size,
  className,
  ...rest
}: StyleProps & ComponentPropsWithoutRef<'button'>) {
  return (
    <button
      type="button"
      className={buttonStyles({ variant, size, className })}
      {...rest}
    />
  );
}

export function ButtonLink({
  variant,
  size,
  className,
  ...rest
}: StyleProps & ComponentPropsWithoutRef<typeof SmartLink>) {
  return (
    <SmartLink
      className={buttonStyles({ variant, size, className })}
      {...rest}
    />
  );
}
