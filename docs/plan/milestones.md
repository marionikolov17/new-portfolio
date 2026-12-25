# Milestones

Each milestone is one or more pull requests and leaves the site working.

1. **Foundation.** Local Supabase, first migration, policies and their tests, CI,
   the production project, and the migration workflow.
   _Done when_ tests prove that readers cannot see drafts or write anything, and a
   merged migration reaches production.
2. **Public blog.** Settle the
   [Markdown rendering policy](../architecture/security.md#markdown-rendering-policy)
   first. Then `/blog` and `/blog/[slug]` from seed data, the Markdown
   renderer, metadata, structured data and sitemap.
   _Done when_ a cached post loads without a database query, and its structured data
   passes Google's Rich Results Test.
3. **Admin.** Route groups, Resend, sign-in with a code, post list, editor,
   preview, publish, delete and the "Refresh site" button. Includes the
   [privacy notice update](../requirements/non-functional.md#privacy-notice).
   _Done when_ a published edit is visible on the next page load.
4. **Images.** Bucket, signed uploads, cover images and inline images.
   _Done when_ a 5 MB photo uploads from the deployed site.
5. **Launch.** Practised restore, blog link in the navigation, first real post.
   _Done when_ every Must requirement is met.

RSS and the unsaved-changes warning follow launch. RSS comes first, because it gives
readers a way to come back.

The blog link comes last so that visitors never land on an empty page.

## Biggest risks

- **Local Supabase in tests.** An earlier attempt at an isolated test database did
  not work. The plan is now one shared local instance with
  [strict rules](../architecture/testing-operations.md#tests), and milestone 1 proves
  it before anything depends on it.
- **Cache refresh.** Confirm early in milestone 3, on Vercel, that
  `updateTag('posts')` refreshes the list, the post and the sitemap.

## Settled

- **Losing a day of admin edits is acceptable**, because posts are written on the
  author's PC first. See the
  [recovery targets](../requirements/non-functional.md#recovery-targets).
- **A stale page for about an hour is acceptable** if a cache refresh fails.
- **The cost limit** is $35 a month on top of Vercel.
- **Success** is at least 3 posts and 10 regular readers. See the
  [goal](../requirements/functional.md#goal).
- **Standard Markdown is enough** for the first posts. Their topics can wait.
- **Resend** sends the sign-in codes. It needs DNS records on the domain.
- **The visitor estimate** in the goal stands for regular readers.
- **No staging project in v1.** See
  [when to add one](../architecture/testing-operations.md#no-staging-project-in-v1).
