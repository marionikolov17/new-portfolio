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

Write the policy tests first, because a mistake there exposes drafts. The
end-to-end test needs a production build because `next dev` does not cache pages. It
reads the sign-in code from the local test mailbox.

GitHub Actions runs lint, build and all tests on every pull request, with its own
fresh local Supabase.

## Environments

| Environment    | Database           | Content    |
| -------------- | ------------------ | ---------- |
| Local and CI   | Local Supabase     | Seed data  |
| Vercel preview | Staging project    | Test posts |
| Production     | Production project | Real posts |

Staging and production are separate Supabase projects, as the
[Supabase guide](https://supabase.com/docs/guides/deployment/managing-environments)
recommends. Previews can therefore use the admin area safely. Never copy drafts from
production to staging.

The guide also uses a long-lived `develop` branch for staging. This repository has
one developer and merges feature branches into `main`, so it keeps that flow and
runs staging and production one after the other instead.

## Releasing database changes

Migrations are applied by GitHub Actions, never from a PC or in the dashboard:

1. A pull request with a migration runs against a fresh local database in CI.
2. After merging to `main`, a workflow applies it to **staging**.
3. If that succeeds, the workflow waits for **one approval click** in GitHub, then
   applies it to **production**.

Two rules keep this safe:

- **A migration gets its own pull request, before the code that needs it.** Vercel
  builds read the production database, so code merged together with its migration
  could build before the migration has run. It also means staging is ready when the
  code gets its preview.
- **Migrations must work with the code that is already live.** Add first, switch the
  code over, and remove the old parts in a later release.

The repository is public, so database credentials are stored as GitHub environment
secrets and are available only to this workflow on `main`.

**Data migrations** that rewrite existing rows need more care. Take an export first,
check the result on staging before approving, and split large changes into batches.
There is no automatic rollback: fix problems with a new migration. If these become
common, revisit this process.

Sign-in settings and email templates are not part of migrations. Keep a checklist
and apply them to both projects.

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
one small project. A second project for staging adds about $10, for roughly $35 a
month. If the Supabase organisation already has a paid plan, each new project costs
about $10. Vercel Pro is already in use.

## Monitoring

Vercel logs, the Supabase dashboard and GitHub's emails about failed workflows are
enough for v1. Add error tracking when there is enough traffic to miss problems by hand.
