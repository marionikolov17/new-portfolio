import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Markdown from '@/features/blog/components/markdown';

const render = (children: string) =>
  renderToStaticMarkup(createElement(Markdown, null, children));

describe('Markdown', () => {
  it('opens external links in a new tab with a safe rel', () => {
    const html = render('[site](https://example.com)');
    expect(html).toContain('href="https://example.com/"');
    expect(html).toContain('target="_blank"');
    expect(html).toContain('rel="noopener noreferrer"');
  });

  it('keeps internal links in the same tab', () => {
    const html = render('[privacy](/privacy)');
    expect(html).toContain('href="/privacy"');
    expect(html).not.toContain('target=');
  });

  it.each([
    '[text](javascript:alert(1))',
    '[text](&#106;avascript:alert(1))',
    '[text][ref]\n\n[ref]: javascript:alert(1)',
    '<javascript:alert(1)>',
  ])('renders %j without a link', (source) => {
    const html = render(source);
    expect(html).not.toContain('<a');
    expect(html).not.toContain('href');
  });

  it('shows raw HTML as text', () => {
    const html = render(
      '<script>alert(1)</script>\n\nA <img src=x onerror="alert(1)"> b',
    );
    expect(html).not.toMatch(/<(script|img)/);
    expect(html).toContain('&lt;script&gt;');
    expect(html).toContain('&lt;img');
  });

  it.each([
    'https://example.com/a.png',
    'photo.png',
    'data:image/png;base64,AA',
    '../../secret.png',
  ])('replaces the image %j and keeps the rest of the post', (src) => {
    const html = render(`Before\n\n![A <cat>](${src})\n\nAfter`);
    expect(html).not.toContain('<img');
    expect(html).not.toContain(src);
    expect(html).toContain('Image unavailable: A &lt;cat&gt;');
    expect(html).toContain('Before');
    expect(html).toContain('After');
  });

  it('never renders an h1', () => {
    const html = render('# Title');
    expect(html).not.toContain('<h1');
    expect(html).toMatch(/<h2[^>]*>Title<\/h2>/);
  });

  it('highlights known languages and accepts unknown ones', () => {
    expect(render('```ts\nconst a = 1;\n```')).toContain('hljs-keyword');
    expect(render('```nosuchlang\na < b\n```')).toContain('a &lt; b');
  });

  it('renders tables with their alignment', () => {
    const html = render('| a |\n| :-: |\n| 1 |');
    expect(html).toContain('<table');
    expect(html).toContain('text-align:center');
  });

  it('keeps the bullets of plain items in a list with tasks', () => {
    const html = render('- plain\n- [x] task');
    expect(html).toMatch(/<ul class="list-disc[^"]*">/);
    expect(html.match(/<li class="[^"]*list-none/g)).toHaveLength(1);
  });

  it('links footnotes in both directions', () => {
    const html = render('Text[^1]\n\n[^1]: Note');
    for (const id of ['user-content-fn-1', 'user-content-fnref-1']) {
      expect(html).toContain(`href="#${id}"`);
      expect(html).toContain(`id="${id}"`);
    }
  });

  it('keeps footnote links and ids identical for non-Latin labels', () => {
    const html = render('Text[^бележка]\n\n[^бележка]: Note');
    const label = encodeURIComponent('бележка').toLowerCase();
    for (const id of [
      `user-content-fn-${label}`,
      `user-content-fnref-${label}`,
    ]) {
      expect(html.toLowerCase()).toContain(`href="#${id}"`);
      expect(html.toLowerCase()).toContain(`id="${id}"`);
    }
  });

  it('does not leak the syntax tree into the HTML', () => {
    const html = render(
      '# a\n\n## b\n\n### c\n\n- [x] d\n\n> e\n\n`f` **g**\n\n---\n\n1. h',
    );
    expect(html).not.toContain('[object Object]');
  });
});
