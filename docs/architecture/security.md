# Security

## Access

| Action                     | Reader | Signed in, not admin | Admin |
| -------------------------- | ------ | -------------------- | ----- |
| Read published posts       | Yes    | Yes                  | Yes   |
| Read drafts                | No     | No                   | Yes   |
| Create, edit, delete posts | No     | No                   | Yes   |
| Upload images              | No     | No                   | Yes   |

## Where it is enforced

Supabase exposes its own API on the internet, even though this app does not
publish one. The database therefore has to be safe without the app in front of
it.

1. **Database policies** are the real boundary. See the
   [data model](data-model.md#access-policies).
2. **Server code** calls a `requireAdmin()` helper in every admin page and every
   Server Action. Server Actions can be called directly, so protecting the page
   that uses them is not enough.
3. **`proxy.ts`** refreshes the session and redirects signed-out visitors. It is
   a convenience, not a security check.

## Rules

- Public sign-ups are disabled in Supabase. The admin account is created by hand
  with a long, unique password and the `admin` role in `app_metadata`.
- On the server, verify the session with `getClaims()`. `getSession()` trusts
  the cookie without checking it.
- The app only uses the Supabase **publishable** key. The secret key bypasses
  all policies, so it is never added to Vercel or the code.
- Supabase clients and post queries import `server-only`. The one exception is
  the browser upload, which uses a signed URL.
- Validate all input on the server: lengths, slug format, image type and size.
- Raw HTML in Markdown stays disabled.
- Admin pages are marked `noindex` and are never cached.

## Known gaps in v1

- No two-factor sign-in. Supabase supports it, and it is the first security
  improvement to make after launch.
- A signed upload URL stays valid for 2 hours. It only allows one file at one
  path.
