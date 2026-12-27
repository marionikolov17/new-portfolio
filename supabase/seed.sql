-- Local development data, loaded by `supabase db reset`. Never sent to production.
insert into public.posts (slug, title, excerpt, content, tags, status, published_at)
values
  (
    'hello-world',
    'Hello, world',
    'A sample post with the Markdown features the blog supports.',
    $md$## A heading

Some text with **bold**, _italic_, `inline code` and a [link](https://example.com).

- One item
- Another item

```ts
export function greet(name: string) {
  return `Hello, ${name}`;
}
```

| Feature | Supported |
| ------- | --------- |
| Tables  | Yes       |
| Code    | Yes       |
$md$,
    '{sample,markdown}',
    'published',
    '2026-12-01T09:00:00Z'
  ),
  (
    'second-post',
    'A second post',
    'A newer sample post, so that the list has an order.',
    'A short post.',
    '{sample}',
    'published',
    '2026-12-15T09:00:00Z'
  ),
  (
    'unfinished-draft',
    'An unfinished draft',
    '',
    'Readers must never see this.',
    '{}',
    'draft',
    null
  );
