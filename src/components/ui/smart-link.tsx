import Link from 'next/link';
import type { ComponentPropsWithoutRef } from 'react';

type SmartLinkProps = Omit<ComponentPropsWithoutRef<'a'>, 'href'> & {
  href: string;
};

/**
 * One link component for every destination:
 * - external URLs open in a new tab with safe `rel`
 * - mailto:/tel: render a plain anchor
 * - everything else uses next/link for client-side navigation
 */
export default function SmartLink({ href, children, ...rest }: SmartLinkProps) {
  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    );
  }

  if (/^(mailto|tel):/.test(href)) {
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} {...rest}>
      {children}
    </Link>
  );
}
