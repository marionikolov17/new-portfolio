# Testing and operations

## Tests

`supabase start` runs Postgres, Auth, Storage and a test mailbox in Docker. The same
local instance serves development and testing, one at a time.

| Level       | Covers                                                                             | Tool       |
| ----------- | ---------------------------------------------------------------------------------- | ---------- |
| Unit        | Validation, slugs, Markdown rendering                                              | Vitest     |
| Integration | Policies as reader, non-admin and admin, for posts and image uploads               | Vitest     |
| End-to-end  | Sign in, write, upload, publish, read, edit, unpublish. Runs on a production build | Playwright |

Rules for tests that use the database:

- **One at a time.** Suites and test cases never run in parallel.
- **No development server.** The test command stops with an error if one is running.
- **Each suite owns its data.** It clears the tables and the image bucket, then adds
  what it needs. It clears them again at the end. Clearing at the start matters most,
  because a crashed run never reaches its clean-up.
- **Each test case leaves a known state** for the next one, and does not rely on data
  another case created.
- **Local only.** Suites delete data, so the test setup refuses to run unless the
  database address is local.

Running the tests removes local development data. `supabase db reset` brings back
the seed posts.

The policy tests also check that the API cannot set `published_at` or the other
database-managed columns.

Write the policy tests first, because a mistake there exposes drafts. The
end-to-end test needs a production build because `next dev` does not cache pages. It
reads the sign-in code from the local test mailbox.

GitHub Actions runs lint, build and all tests on every pull request, with its own
fresh local Supabase.

## Environments

| Environment    | Database                         | Admin area |
| -------------- | -------------------------------- | ---------- |
| Local and CI   | Local Supabase                   | Enabled    |
| Vercel preview | Production, published posts only | Disabled   |
| Production     | Production project               | Enabled    |

The admin area is disabled in previews because a write there would change real posts
without refreshing the production cache. `requireAdmin()` and the sign-in action
check `VERCEL_ENV`.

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

Migrations are applied by GitHub Actions, never from a PC or in the dashboard:

1. A pull request with a migration runs against a fresh local database in CI.
2. After merging to `main`, a workflow waits for **one approval click** in GitHub,
   then applies it to production.

Two rules keep this safe:

- **A migration gets its own pull request, before the code that needs it.** Vercel
  builds and previews read the production database, so the code could otherwise build
  before the migration has run.
- **Migrations must work with the code that is already live.** Add first, switch the
  code over, and remove the old parts in a later release.

The repository is public, so database credentials are stored as GitHub environment
secrets and are available only to this workflow on `main`.

**Data migrations** that rewrite existing rows need more care. Take an export first,
test the migration on a local copy of it, and split large changes into batches.
Exports contain drafts, so never commit them to this repository.
There is no automatic rollback: fix problems with a new migration. If these become
common, revisit this process.

### Setting up the production project

Once, in this order:

1. **Supabase:** create the project with Postgres 17, the version used locally.
2. **Supabase:** turn off public sign-ups.
3. **GitHub:** create an environment named `production-database`. Add yourself as a
   required reviewer and allow only the `main` branch. Vercel already uses the name
   `Production`, so don't reuse it.
4. **GitHub:** add the secret `PRODUCTION_DB_URL` to that environment, not to the
   repository. Use the **session pooler** connection string, because GitHub's runners
   cannot reach the direct address over IPv6. Percent-encode special characters in the
   password.
5. **GitHub:** run the "Migrate production database" workflow by hand if migrations
   were merged before this setup. Later ones start it by themselves.

Without the reviewer in step 3, migrations are applied with no approval click.

Sign-in settings and email templates are not part of migrations. The local values are
in `supabase/config.jsonc`, and the hosted project needs the same ones. The full list
is in [Signing in](security.md#signing-in), and is due in milestone 3.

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

Vercel logs, the Supabase dashboard and GitHub's emails about failed workflows are
enough for v1. Add error tracking when there is enough traffic to miss problems by hand.
