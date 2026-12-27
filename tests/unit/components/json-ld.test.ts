import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import JsonLd from '@/components/json-ld';

describe('JsonLd', () => {
  it('cannot be closed by its own data', () => {
    const data = { headline: '</script><script>alert(1)</script>' };
    const html = renderToStaticMarkup(createElement(JsonLd, { data }));
    const body = html.slice(html.indexOf('>') + 1, html.lastIndexOf('<'));
    expect(body).not.toContain('<');
    expect(JSON.parse(body)).toEqual(data);
  });
});
