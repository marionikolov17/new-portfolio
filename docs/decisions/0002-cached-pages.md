# 2. Cache public pages

**Decision:** Render public pages on the server once, cache them, and refresh them
when a post changes.

**Why:** Posts change rarely and are read often. Caching makes pages fast, keeps
almost all traffic away from the database, and lets posts stay online if Supabase
is down.

**Alternatives:**

- **Render on every request.** Always fresh and slightly simpler, but slower, and
  every reader depends on the database.
- **Cache Components (`use cache`).** The newer Next.js model. Enabling it affects
  the whole app and replaces the `revalidate` setting in use today, so it is a
  separate migration.

**Cost:** Every write must refresh the cache, and that step can fail on its own. A
one-hour expiry and a manual refresh cover this. See
[if the refresh fails](../architecture/overview.md#if-the-refresh-fails). Edits made
in the Supabase dashboard also take up to about an hour to appear.

**Revisit if:** pages need content that differs per reader.
