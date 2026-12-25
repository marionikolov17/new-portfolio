# 1. One Next.js app with Supabase

**Decision:** Extend the existing Next.js app on Vercel, and use Supabase for the
database, authentication and image storage.

**Why:** Posts can be written and published from a browser, without a commit or
deploy. Supabase covers three needs in one familiar service, and its row-level
policies protect the data itself. It also leaves room for features that need a
database later.

**Alternatives:**

- **Markdown files in this repository.** Simpler, free and versioned, with no
  login to protect. Rejected because publishing requires a commit, and later
  dynamic features would need a database anyway.
- **A hosted CMS.** Provides an editor straight away. Rejected because building
  the platform is part of the goal.
- **A separate backend service.** Adds a second deployment with no benefit at
  this size.

**Cost:** Free-plan pausing and missing backups need
[handling](../architecture/testing-operations.md#backups-and-pausing). Posts and
images are portable, but policies, sign-in and uploads are tied to Supabase.

**Revisit if:** running the database takes more effort than writing posts.
