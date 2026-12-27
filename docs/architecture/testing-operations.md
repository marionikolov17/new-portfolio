# Testing and operations

## Tests

`supabase start` runs Postgres, Auth, Storage and a test mailbox in Docker. The same
local instance serves development and testing, one at a time.

| Level       | Covers                                                                             | Tool       |
| ----------- | ---------------------------------------------------------------------------------- | ---------- |
| Unit        | Validation, slugs, Markdown rendering                                              | Vitest     |
| Integration | Policies as reader, non-admin and admin, for posts and image uploads               | Vitest     |
| End-to-end  | Sign in, write, upload, publish, read, edit, unpublish. Runs on a production build | Playwright |

**Component tests** depend on what the component does:

- **Static components**, such as the Markdown renderer, are rendered to an HTML string
  with `renderToStaticMarkup`. Readers get server-rendered HTML, so the HTML is what
  matters. These tests cannot check layout or styling.
- **Interactive components**, such as the editor, are covered by the end-to-end tests.
  Their logic, such as validation, is kept outside the component and unit tested.

If a component gets too many states to cover end to end, test it alone with
[Vitest Browser Mode](https://vitest.dev/guide/browser/), which runs it in a real browser.

`npm run test:unit` runs only the unit tests and needs no database.
`npm run test:integration` runs only the integration tests. `npm test` runs both.

Rules for tests that use the database:

- **One at a time.** Suites and test cases never run in parallel.
- **No development server.** `npm test` and `npm run test:integration` stop with an error
  if one is running.
- **Each suite owns its data.** It clears the tables and the image bucket, then adds
  what it needs. It clears them again at the end. Clearing at the start matters most,
  because a crashed run never reaches its clean-up.
- **Each test case leaves a known state** for the next one, and does not rely on data
  another case created.
- **Local only.** Suites delete data, so the test setup refuses to run unless the
  database address is local.

Running the integration tests removes local development data. `supabase db reset` brings back
the seed posts.

The policy tests also check that the API cannot set `published_at` or the other
database-managed columns.

Write the policy tests first, because a mistake there exposes drafts. The
end-to-end test needs a production build because `next dev` does not cache pages. It
reads the sign-in code from the local test mailbox.

GitHub Actions runs lint, build and all tests on every pull request. The build and the
tests each get their own fresh local Supabase. It also checks that the generated database
types match the migrations.

## Environments

| Environment    | Database                         | Admin area |
| -------------- | -------------------------------- | ---------- |
| Local and CI   | Local Supabase                   | Enabled    |
| Vercel preview | Production, published posts only | Disabled   |
| Production     | Production project               | Enabled    |

The admin area is disabled in previews because a write there would change real posts
without refreshing the production cache. `requireAdmin()` and the sign-in action
check `VERCEL_ENV`.

### Environment variables

Supabase's Vercel integration creates these and keeps them up to date. Its names are
used everywhere, so do not rename them.

| Variable                                               | Used by the app             |
| ------------------------------------------------------ | --------------------------- |
| `SUPABASE_URL`                                         | Yes                         |
| `SUPABASE_PUBLISHABLE_KEY`                             | Yes                         |
| `SUPABASE_ANON_KEY`                                    | No, the older public key    |
| `SUPABASE_SECRET_KEY`, `SUPABASE_SERVICE_ROLE_KEY`     | **Never**, bypass all rules |
| Copies of the public ones with a `NEXT_PUBLIC_` prefix | No                          |

The first two must be set for both Production and Preview, because every build reads the
posts. A build fails without them, and the live site then stays as it was.

The app reads these variables only through `src/lib/env.ts`, which validates them. Add
new ones there and to `.env.example`.

Local and CI builds use `.env.example`, copied to `.env.local`.

### No staging project in v1

The [Supabase guide](https://supabase.com/docs/guides/deployment/managing-environments)
recommends a separate staging project. v1 skips it to save about $10 a month.
Until launch, the production project holds no real content and does the same job.

| Risk after launch                                           | How it is handled                                                  |
| ----------------------------------------------------------- | ------------------------------------------------------------------ |
| A migration works on seed data but fails on real data       | Test it locally on a production export if it touches existing rows |
| Hosted sign-in, email or storage settings differ from local | Test them in production before launch, and after each change       |
| Admin changes cannot be tried in a Vercel preview           | Use a local production build                                       |

Add staging when any of these happens. Traffic alone is not a reason, because
readers get cached pages:

- Readers store data here, such as comments or accounts.
- Migrations regularly rewrite existing rows.
- A second developer joins.

For a single risky migration, a temporary project is enough. Compute is billed by
the hour, so delete the project afterwards.

## Releasing database changes

Migrations are applied by
[Supabase's GitHub integration](https://supabase.com/docs/guides/deployment/branching/github-integration),
never from a PC or in the dashboard:

1. After writing a migration, run `npm run db:reset` and `npm run db:types`. Commit the
   updated `src/lib/supabase/database.types.ts` in the same pull request as the
   migration, because CI fails if the types are out of date.
2. The pull request runs against a fresh local database in CI.
3. Merging to `main` applies it to production. There is no separate approval, so
   **merge only when CI has passed**.

Two rules keep this safe:

- **A migration gets its own pull request, before the code that needs it.** Vercel
  builds and previews read the production database, so the code could otherwise build
  before the migration has run.
- **Migrations must work with the code that is already live.** Add first, switch the
  code over, and remove the old parts in a later release.

The integration needs no database password in GitHub.

**One limitation:** each migration file runs in a single transaction, so commands that
Postgres refuses to run in one, such as `create index concurrently`, fail. A normal
`create index` is fine at this size. If one is ever needed, run it in the Supabase SQL
editor, then add a migration with `create index if not exists` for the other
databases.

**Data migrations** that rewrite existing rows need more care. Take an export first,
test the migration on a local copy of it, and split large changes into batches.
Exports contain drafts, so never commit them to this repository.
There is no automatic rollback: fix problems with a new migration. If these become
common, revisit this process.

### Setting up the production project

1. Create the project with Postgres 17, the version used locally.
2. Turn off public sign-ups.
3. Under Project Settings > Integrations, connect this repository with `.` as the
   working directory. Turn on "Deploy to production" for the `main` branch.
4. Turn off "Automatic branching". It creates a billed database for each Git branch,
   and CI already tests migrations on a fresh one.
5. Turn on email notifications for failed deployments, because these failures do not
   show up in GitHub Actions.

The integration does not copy sign-in settings, email templates or seed posts. Copy
only these sign-in values from `supabase/config.jsonc` to the hosted project:

- Public sign-ups: off (`enable_signup`)
- Email code length: 10 digits (`otp_length`)
- Email code expiry: 600 seconds (`otp_expiry`)

The other sign-in values in that file are for local use. The remaining production
settings are in [Signing in](security.md#signing-in), and are due in milestone 3.

## Backups

| Content   | Backup                                         | Worst case                        |
| --------- | ---------------------------------------------- | --------------------------------- |
| Posts     | Daily by Supabase Pro, kept for 7 days         | Lose up to a day of edits         |
| Post text | The original Markdown files on the author's PC | Lose edits made in the admin area |
| Images    | The original files on the author's PC          | Upload them again                 |

Supabase database backups **do not include image files**, so keep each post's
images next to its Markdown file. Sync that folder to a second place, such as cloud
storage or a private repository. Otherwise one broken disk removes the only copy of
the images outside Supabase.

Before launch, restore a backup once and export all posts and images.

## Cost

Supabase Pro starts at $25 a month and includes $10 of compute credit, which covers
one small project. If the Supabase organisation already has a paid plan, the new
project costs about $10 instead. The limit is $35 a month, with an alert at $30. Vercel Pro is already in use.

## Monitoring

Vercel logs, the Supabase dashboard and emails about failed CI runs and migrations are
enough for v1. Add error tracking when there is enough traffic to miss problems by hand.
