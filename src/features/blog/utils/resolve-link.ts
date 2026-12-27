import { site } from '@/constants/site';

/**
 * Applies the link rules in docs/architecture/security.md. Returns the address to
 * use, or undefined when the text must not become a link.
 */
export function resolveLink(href: string): string | undefined {
  if (href.startsWith('#')) return href;
  if (!/^(https?:\/\/|mailto:|\/)/i.test(href)) return undefined;

  let url: URL;
  try {
    // Parsed like a browser would, so "//host" and "/\host" count as external.
    url = new URL(href, site.url);
  } catch {
    return undefined;
  }

  // Without the origin, SmartLink treats it as a page on this site. A path that
  // starts with "//" keeps it, because it would otherwise point to another host.
  if (url.origin === site.url && !url.pathname.startsWith('//')) {
    return url.pathname + url.search + url.hash;
  }
  return url.href;
}
