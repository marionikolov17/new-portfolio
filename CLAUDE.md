# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

The `package.json` scripts are listed in [README.md](README.md). What they don't tell you:

- CI runs `format:check`, `lint`, `build` and `test` on every pull request, and checks that the generated database types match the migrations. Prettier also checks Markdown, including this file.
- `npm run build` and `npm run dev` need `npm run db:start` and a `.env.local` copied from `.env.example`.
- `npm run test:unit` needs neither Docker nor a database.
- `npm run test:integration` runs only the integration tests, and `npm test` runs both. The integration tests need Docker and `npm run db:start`. They refuse to run while `npm run dev` is running, and they **delete all local posts**. `npm run db:reset` restores the seed posts.
- Single file: `npx vitest run tests/integration/posts-policies.test.ts`
- Single test: `npx vitest run --project integration -t "sees only published posts"`. For a unit test use `--project unit`, because without a project the database setup runs too.

## Current state

The live site is a portfolio (home page and `/privacy`). A blog with a private admin area is being added in the order given in [docs/plan/milestones.md](docs/plan/milestones.md).

**The docs describe the target, not the present.** So far these exist: the `posts` migration, its policies and their tests, the public Supabase client in `src/lib/supabase`, the post queries and components in `src/features/blog`, and the pages `/blog` and `/blog/[slug]`, which the navigation does not link to until launch. The admin client, all writes, images, RSS, `src/proxy.ts` and `src/app/admin` are planned. Check that a path exists before relying on it.

Before blog work, read the relevant document in [docs](docs/README.md). When a decision changes, update the affected document in the same pull request as the code.

## Site architecture

- `src/app/layout.tsx` wraps every page in `Providers` and `SiteShell`, client components that hold the menu state and render the navigation and side rails. Pages are passed through as children, so they stay server components. Each page renders its own `<main>` and `Footer`.
- `SiteShell` applies a transform to the page content while the menu is open, which breaks `position: fixed` inside it. Fixed elements belong next to that wrapper, like `SideRails`.
- Metadata: each page sets its own `alternates.canonical`, because one in the layout would be inherited by every route. A page that sets `openGraph` must spread the shared one from `src/constants/open-graph.ts`, because it replaces the layout's. New public routes must be added to `src/app/sitemap.ts` by hand, except posts.
- Content lives in `src/constants`, but `src/components/structured-data.tsx` repeats some of it (employer, awards). Update both.
- Write JSON-LD only through `src/components/json-ld.tsx`, which escapes it.
- `src/app/privacy/page.tsx` states that the site has no accounts or cookies and names its data processors. Update it and its `lastUpdated` date when a change affects that.
- Blog code lives in `src/features/blog`. Shared code in `src/components` and `src/lib` never imports from a feature, and a feature has no `index.ts` that re-exports its files. The rules are in [docs/architecture/overview.md](docs/architecture/overview.md#code-layout).
- Read our environment variables only through `src/lib/env.ts`, which validates them. Add new ones there and to `.env.example`.
- Unit tests mirror the folders of `src` under `tests/unit`.

## UI

Read [DESIGN.md](DESIGN.md) before building UI. Use the semantic colour tokens from `src/app/globals.css`, never raw palette colours, and the components in `src/components/ui`. `cn()` only joins class names. It does not resolve Tailwind conflicts, so passing a `className` does not reliably override a component's own classes.

## Database

- Row-level security is the real security boundary, because Supabase exposes its own API. The app must only ever use the publishable key. The secret key is for local tests. Vercel also holds the production one, because the Supabase integration adds it: never read it.
- Write access to `posts` is granted per column. A new column cannot be written until its migration adds it to the `insert` and `update` grants. `id`, `published_at`, `created_at` and `updated_at` are left out on purpose: only defaults and the `posts_before_write` trigger set them.
- After a migration, run `npm run db:reset` and `npm run db:types`, and commit `src/lib/supabase/database.types.ts`. CI fails if it is out of date. Never edit it by hand.
- The trigger also locks the slug after the first publish.
- Merging to `main` applies migrations to production through Supabase's GitHub integration, with no further approval and no automatic rollback. Fix problems with a new migration.
- A migration gets its own pull request, before the code that needs it, and must work with the code that is already live.
- Test suites share one local database. Keep them sequential, and have each suite clear its data at the start as well as at the end.

## Planned blog constraints

These are easy to break when building the blog. Reasons are in [docs/architecture/overview.md](docs/architecture/overview.md) and [docs/architecture/security.md](docs/architecture/security.md).

- Pages and actions go through `src/features/blog/posts` and never query Supabase themselves.
- Public pages are cached with `export const revalidate`, not Cache Components (`use cache`), and must not read cookies. A failed query must throw, so that an outage is not cached as a 404.
- Changes use Server Actions, not API routes. Every action and admin page calls `requireAdmin()`. `proxy.ts` is a convenience, not a security check.
- On the server, verify the session with `getClaims()`, not `getSession()`.
- Raw HTML in Markdown stays disabled. The rendering policy in the security document covers links and images. Change it together with `src/features/blog/components/markdown.tsx` and its tests.
