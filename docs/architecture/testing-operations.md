# Testing and operations

## Tests

`supabase start` runs Postgres, Auth and Storage in Docker, separate from the
hosted project. `supabase db reset` rebuilds the database from the migrations
and seed data, so every run starts from the same state. Tests run one after
another against this single database.

| Level       | Covers                                                                             | Tool       |
| ----------- | ---------------------------------------------------------------------------------- | ---------- |
| Unit        | Validation, slugs, Markdown rendering                                              | Vitest     |
| Integration | Policies as reader, non-admin and admin, for posts and image uploads               | Vitest     |
| End-to-end  | Sign in, write, upload, publish, read, edit, unpublish. Runs on a production build | Playwright |

Write the policy tests first, because a mistake there exposes drafts. The
end-to-end test needs a production build because `next dev` does not cache pages.

GitHub Actions runs lint, build and all tests on every pull request, using the
same local Supabase.

## Environments

| Environment    | Database              | Admin area |
| -------------- | --------------------- | ---------- |
| Local and CI   | Local Supabase        | Enabled    |
| Vercel preview | Production, read only | Disabled   |
| Production     | Hosted Supabase       | Enabled    |

The admin area is disabled in previews because a write there would change the
production database without refreshing the production cache. The app checks
`VERCEL_ENV` in `requireAdmin()`.

## Releasing database changes

1. Write a migration and test it locally.
2. Apply it with `supabase db push`, then deploy the app.

The live app keeps running between those steps, so a migration must work with
both the old and new code. Add first, and remove in a later release. Never edit
the hosted schema by hand.

## Backups and pausing

Two limits of the Supabase free plan need handling:

- It has **no automatic backups**.
- It **pauses projects after a week without activity**. Good caching makes
  a quiet blog look inactive.

A separate **private** repository handles both with scheduled GitHub Actions:

- **Daily:** run one small database query.
- **Weekly:** commit a database export and a copy of the image bucket. Database
  exports do not include the image files.

The repository must be private because the export contains drafts. A failed run
should send an email.

Supabase Pro (from $25 a month) removes pausing and adds daily database backups
kept for 7 days. Image files still need their own copy.

## Monitoring

Vercel logs, the Supabase dashboard and emails from failed backups are enough for
v1. Add error tracking when there is enough traffic to miss problems by hand.
