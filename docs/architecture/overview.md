# Architecture overview

One Next.js app on Vercel, backed by one Supabase project. There is no separate
API service.

```mermaid
flowchart LR
    Reader -->|page request| Cache[Vercel cache]
    Cache -->|not cached| App[Next.js server]
    Admin -->|pages and Server Actions| App
    App -->|read and write| DB[(Supabase Postgres)]
    App -->|verify session| Auth[Supabase Auth]
    Admin -->|image upload, signed URL| Storage[Supabase Storage]
    App -->|fetch and optimise images| Storage
```

## Routes

| Route                         | Rendering            | Purpose                  |
| ----------------------------- | -------------------- | ------------------------ |
| `/blog`                       | Cached               | Post list                |
| `/blog/[slug]`                | Cached               | Post                     |
| `/blog/rss.xml`               | Cached GET handler   | RSS feed                 |
| `/sitemap.xml`                | Cached               | Existing, now with posts |
| `/admin/login`                | Public page          | Sign in                  |
| `/admin`, `/admin/posts/[id]` | Per request, private | Post list and editor     |

The RSS feed is the only new route handler. Every change goes through a Server
Action.

The root layout currently wraps every page in the site navigation and Vercel
Analytics. Move both into a `(site)` route group so the admin area gets neither.

## Code layout

| Path                  | Contents                                                     |
| --------------------- | ------------------------------------------------------------ |
| `src/app/(site)`      | Existing pages and the blog                                  |
| `src/app/admin`       | Admin pages and their Server Actions                         |
| `src/proxy.ts`        | Refreshes the admin session, on `/admin` routes only         |
| `src/lib/supabase`    | Two clients: public (no cookies) and admin (session cookies) |
| `src/lib/posts`       | All post queries, writes and validation                      |
| `src/components/blog` | Post list and the shared Markdown renderer                   |
| `supabase/migrations` | Database schema and policies                                 |

Pages and actions call `src/lib/posts` and never query Supabase themselves. This
keeps the data layer replaceable.

## Reading a post

1. A reader requests `/blog/my-post`, and Vercel returns the cached page.
2. If there is no cached page, the server reads the post with the **public**
   client, renders the Markdown to HTML and caches the result.

Implementation notes for Next.js 16.5:

- The app uses `export const revalidate`, so it stays on the caching model
  without Cache Components.
- The public client passes a custom `fetch` that sets `cache: 'force-cache'` and
  the tag `posts`. One tag covers posts, the list, RSS and the sitemap.
- `/blog/[slug]` exports `generateStaticParams`, which makes it a cached route.
- Public pages must not read cookies, because that makes them render on every
  request.
- A query that fails must throw. If it returned "not found" instead, a short
  outage could cache a 404 for a real post.

## Saving a post

1. The Server Action verifies the admin session and validates the input.
2. It writes with the **admin** client, so the database policies apply too.
3. It calls `updateTag('posts')`. The next request waits for fresh content
   instead of getting the old page.

## Uploading an image

1. The browser reads the image size and asks a Server Action for an upload URL.
2. The action verifies the session, checks the type and size, and creates a
   signed upload URL.
3. The browser uploads straight to Supabase Storage.
4. The editor inserts the image Markdown with its alt text.

The file does not pass through Vercel, which avoids the 1 MB Server Action and
4.5 MB function limits. Readers load images through `next/image`, so the
request to Supabase comes from Vercel and not from their browser.

## Rendering Markdown

One component, built on `react-markdown` with `remark-gfm` and
`rehype-highlight`, renders both the public page and the editor preview. Public
pages render it on the server and send no Markdown JavaScript to readers. Raw
HTML in posts is not rendered. The post title is the `h1`, so headings in the
body start at `##`.

## How it can grow

| Signal                                     | Next step                                                |
| ------------------------------------------ | -------------------------------------------------------- |
| The post list gets long                    | Pagination and tag pages                                 |
| Readers ask to find old posts              | Postgres full-text search                                |
| Editing live posts in place is a problem   | A revisions table with a separate published version      |
| Comments or a newsletter                   | New tables and policies, spam protection, privacy review |
| A mobile app or other API consumer         | Route handlers on top of `src/lib/posts`                 |
| Free-tier limits or pausing get in the way | Supabase Pro                                             |
