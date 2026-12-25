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

## Signing in

Sign-in is passwordless: the admin enters an email address and then a one-time code
sent to it.

1. The Server Action compares the address with `ADMIN_EMAIL`, a server-only
   setting. For any other address it stops there.
2. For the admin, it asks Supabase to email a code, with `shouldCreateUser: false`.
3. The page shows the same message in both cases, so it does not reveal the admin's
   address.
4. The admin enters the code, and Supabase starts the session.

**Why a code and not a magic link:** some mail apps and scanners open links
automatically, which uses up a single-use link. A code also works when the email is
read on another device.

Settings:

- Codes have 8 digits, expire after 10 minutes and work once.
- A Vercel Firewall rule limits the number of requests to `/admin/login`.
- Emails go through a [Resend](https://resend.com) (SMTP), with link tracking off. Supabase's built-in sender
  allows 2 messages an hour on every plan and is not meant for production.

**The mailbox is now the key to the admin area.** Protect it, and the Supabase,
Vercel and GitHub accounts, with two-factor authentication.

## Rules

- Public sign-ups are disabled in Supabase. The admin account is created by hand
  with the `admin` role in `app_metadata`.
- On the server, verify the session with `getClaims()`. `getSession()` trusts
  the cookie without checking it.
- The app only uses the Supabase **publishable** key. The secret key bypasses
  all policies, so it is never added to Vercel or the code. Tests use the secret key
  of the local database only.
- Supabase clients and post queries import `server-only`. The one exception is
  the browser upload, which uses a signed URL.
- Validate all input on the server: lengths, slug format, image type and size.
- Raw HTML in Markdown stays disabled.
- Admin pages are marked `noindex` and are never cached.

## Known gaps in v1

- If the email provider is down, the admin cannot sign in. Published posts are not
  affected.
- A signed upload URL stays valid for 2 hours. It only allows one file at one
  path.
