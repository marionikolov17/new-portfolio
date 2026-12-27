import { describe, expect, it } from 'vitest';
import { resolveLink } from '@/features/blog/utils/resolve-link';

describe('resolveLink', () => {
  it.each([
    ['https://example.com/a?b=1#c', 'https://example.com/a?b=1#c'],
    ['http://example.com/', 'http://example.com/'],
    ['HTTPS://EXAMPLE.com/', 'https://example.com/'],
    ['mailto:me@example.com', 'mailto:me@example.com'],
    ['/privacy?a=1#b', '/privacy?a=1#b'],
    ['https://www.marionikolovdev.com/privacy', '/privacy'],
    ['#note', '#note'],
    ['//example.com/a', 'https://example.com/a'],
    ['/\\example.com/a', 'https://example.com/a'],
    ['/\t/example.com/a', 'https://example.com/a'],
    ['/.//example.com', 'https://www.marionikolovdev.com//example.com'],
    [
      'https://www.marionikolovdev.com.example.com/',
      'https://www.marionikolovdev.com.example.com/',
    ],
  ])('allows %j', (href, expected) => {
    expect(resolveLink(href)).toBe(expected);
  });

  it.each([
    'javascript:alert(1)',
    'JavaScript:alert(1)',
    ' javascript:alert(1)',
    'java\nscript:alert(1)',
    'data:text/html,x',
    'vbscript:x',
    'file:///etc/passwd',
    'ftp://example.com',
    'notes.md',
    '../notes.md',
    'example.com',
    'https://',
    '',
  ])('rejects %j', (href) => {
    expect(resolveLink(href)).toBeUndefined();
  });
});
