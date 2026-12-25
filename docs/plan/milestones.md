# Milestones

Each milestone is one or more pull requests and leaves the site working.

1. **Foundation.** Local Supabase, first migration, policies and their tests, CI.
   _Done when_ tests prove that readers cannot see drafts or write anything.
2. **Public blog.** `/blog` and `/blog/[slug]` from seed data, the Markdown
   renderer, metadata and sitemap.
   _Done when_ a cached post loads without a database query.
3. **Admin.** Route groups, sign-in, post list, editor, preview, publish and
   delete.
   _Done when_ a published edit is visible on the next page load.
4. **Images.** Bucket, signed uploads, cover images and inline images.
   _Done when_ a 5 MB photo uploads from the deployed site.
5. **Launch.** Backups with a practised restore, privacy notice review, blog link
   in the navigation, first real post.
   _Done when_ every Must requirement is met.

RSS, structured data and the unsaved-changes warning follow launch.

The blog link comes last so that visitors never land on an empty page.

## Biggest risks

- **Local Supabase in tests.** An earlier attempt at an isolated test database did
  not work. Milestone 1 settles this before anything depends on it.
- **Cache refresh.** Confirm early in milestone 3, on Vercel, that
  `updateTag('posts')` refreshes the list, the post and the sitemap.

## Open questions

- What would make v1 a success: posts published, regular readers or something
  else?
- What are the first three posts? Writing one before milestone 2 will show which
  Markdown features are needed.
- Is losing up to a week of writing acceptable, or should backups run daily?
