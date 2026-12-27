# Architecture overview

One Next.js app on Vercel, backed by Supabase. There is no separate
API service.

```mermaid
flowchart LR
    Reader -->|page request| Cache[Vercel cache]
    Cache -->|not cached| App[Next.js server]
    Admin -->|pages and Server Actions| App
    App -->|read and write| DB[(Supabase Postgres)]
    App -->|sign in, verify session| Auth[Supabase Auth]
    Auth -->|one-time code| Mail[Email provider]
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

| Path                           | Contents                                                                                        |
| ------------------------------ | ----------------------------------------------------------------------------------------------- |
| `src/app/(site)`               | Existing pages and the blog                                                                     |
| `src/app/admin`                | Admin pages and their Server Actions                                                            |
| `src/proxy.ts`                 | Refreshes the admin session, on `/admin` routes only                                            |
| `src/lib/supabase`             | Two clients: public (no cookies) and admin (session cookies). Also the generated database types |
| `src/features/blog/components` | Post list, editor and the shared Markdown renderer                                              |
| `src/features/blog/posts`      | All post queries, writes and validation                                                         |
| `src/features/blog/utils`      | Helpers for the blog only, such as the link rules                                               |
| `src/components`, `src/lib`    | Shared code, the site chrome and the home page                                                  |
| `supabase/migrations`          | Database schema and policies                                                                    |

Pages and actions call `src/features/blog/posts` and never query Supabase themselves.
This keeps the data layer replaceable.

A domain with its own data and logic gets a folder in `src/features`. The home page and
site navigation are mostly presentation, so they stay in `src/components`. Rules:

- **Imports go one way.** `src/app` uses features, and features use shared code. Shared
  code never imports from a feature.
- **No `index.ts` that re-exports a feature.** The editor preview runs in the browser and
  the post queries are `server-only`, so one entry point for both could break the build.

## Reading a post

1. A reader requests `/blog/my-post`, and Vercel returns the cached page.
2. If there is no cached page, the server reads the post with the **public**
   client, renders the Markdown to HTML and caches the result.

Implementation notes for Next.js 16.5:

- The app uses `export const revalidate`, so it stays on the caching model
  without Cache Components.
- The public client passes a custom `fetch` that sets `cache: 'force-cache'`, the tag
  `posts` and `revalidate: 3600`. One tag covers posts, the list, RSS and the sitemap.
- The one-hour `revalidate` is required. Without it, a `force-cache` request never
  expires, whatever the page's own setting is.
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

### If the refresh fails

The write and the cache refresh are separate steps, so a post can be saved while
readers still get the old page. `updateTag` only queues the refresh, and Next.js runs
it after the action's own code has finished. A `try/catch` around the call therefore
does not detect a failure. Recovery is kept simple:

1. **The saved post stands.** It is never rolled back because of the cache.
2. **Cached data expires after an hour.** Visits after that load the current version
   in the background, so the old page can be served once more before it is replaced.
3. **A "Refresh site" button** is always available in the admin area. It calls
   `updateTag('posts')` again and is safe to repeat.
4. **A failed save is treated as uncertain.** The editor keeps the text, says "This
   may have been saved" and offers to reload the stored version.

Unpublishing is the sensitive case, because the post stays public until the refresh
works. After unpublishing, the admin area links to the live page so the admin can
check that it is gone.

## Uploading an image

1. The browser reads the image size and asks a Server Action for an upload URL.
2. The action verifies the session, checks the type and size, and creates a
   signed upload URL.
3. The browser uploads straight to Supabase Storage.
4. The editor inserts the image Markdown, with the path in the bucket and the alt text.

The file does not pass through Vercel, which avoids the 1 MB Server Action and
4.5 MB function limits. Readers load images through `next/image`, so the
request to Supabase comes from Vercel and not from their browser.

## Rendering Markdown

One component, built on `react-markdown` with `remark-gfm` and
`rehype-highlight`, renders both the public page and the editor preview. Public
pages render it on the server and send no Markdown JavaScript to readers. The post
title is the `h1`, so headings in the body start at `##`.

The [rendering policy](security.md#markdown-rendering-policy) decides which links and
images are allowed. Raw HTML in posts is not rendered.

## How it can grow

| Signal                                   | Next step                                                |
| ---------------------------------------- | -------------------------------------------------------- |
| The post list gets long                  | Pagination and tag pages                                 |
| Readers ask to find old posts            | Postgres full-text search                                |
| Editing live posts in place is a problem | A revisions table with a separate published version      |
| Comments or a newsletter                 | New tables and policies, spam protection, privacy review |
| A mobile app or other API consumer       | Route handlers on top of `src/features/blog/posts`       |
