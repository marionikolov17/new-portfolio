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

- The admin account uses a **private email address** that is not published anywhere,
  including this repository. It is not the contact address on the site.
- Codes have 10 digits, expire after 10 minutes and work once.
- The minimum time between emails to one user stays at 60 seconds.
- A Vercel Firewall rule limits the number of requests to `/admin/login`.
- Emails go through a [Resend](https://resend.com) (SMTP), with link tracking off. Supabase's built-in sender
  allows 2 messages an hour on every plan and is not meant for production.

**The mailbox is now the key to the admin area.** Protect it, and the Supabase,
Vercel and GitHub accounts, with two-factor authentication.

### Direct calls to Supabase

Supabase Auth has its own public address, so an attacker can skip this site. The
Vercel rule and the `ADMIN_EMAIL` check do not apply there. Only Supabase's own
limits and settings do:

| Limit                                | Default                 |
| ------------------------------------ | ----------------------- |
| Code requests                        | 30 per 5 minutes per IP |
| Code attempts                        | 30 per 5 minutes per IP |
| Emails to one user                   | 1 per 60 seconds        |
| Emails for the project (custom SMTP) | 30 per hour             |

See the [Supabase rate limits](https://supabase.com/docs/guides/auth/rate-limits).

- **Guessing a code** is impractical with 10 digits and these limits.
- **Creating an account** is blocked by disabling public sign-ups in Supabase, not by
  `shouldCreateUser`, which the caller controls.
- **Finding out whether an address is the admin's** may be possible from Supabase's
  response, even though our own page does not reveal it.
- **Blocking the admin** is the realistic attack. Someone who knows the address could
  flood the mailbox or use up the hourly emails. Existing sessions keep working and
  the site stays online. Keeping the address private is the main protection.

An unexpected code email means someone knows the address. If it continues, change the
address and turn on CAPTCHA in Supabase, which also covers direct calls.

## Markdown rendering policy

The shared renderer applies these rules to the public page and the editor preview, so
the preview shows exactly what readers get. Only the admin writes posts. The policy
mainly limits the damage of a mistake, a careless paste or a stolen session.

One principle covers all of it: **a bad link or image is replaced where it stands, and
never breaks the page.**

### Raw HTML

Raw HTML is shown as plain text, not removed, so the author notices it in the preview.
This includes HTML comments. Because no HTML from a post is ever parsed, there is no
separate sanitiser. Adding a plugin that parses or creates HTML, such as `rehype-raw`,
reopens this decision.

### Links

Links are an allowlist. Anything not listed keeps its text but is not a link.

| Address in the post                                      | Result                      |
| -------------------------------------------------------- | --------------------------- |
| `https://` and `http://`                                 | External link               |
| `/path`, or a full address on this site                  | Internal link, same tab     |
| `#fragment`                                              | Same page, for footnotes    |
| `mailto:`                                                | Email link                  |
| Other protocols, such as `javascript:`, `data:`, `file:` | Text only                   |
| Relative paths, such as `notes.md` or `example.com`      | Text only, usually mistakes |

Addresses are parsed as a browser would before they are judged. `//example.com` and
`/\example.com` therefore count as external links, not as paths on this site.

**External links** open in a new tab with `rel="noopener noreferrer"`, like every other
external link here, through `SmartLink`. They do not get `nofollow`, because the
author chooses each one. That changes if readers can ever submit content.

### Images

- **Only our own bucket.** Images from other sites are not used, for copyright and trust
  reasons. They would also reveal readers' IP addresses to those sites.
- **A post stores the path, not the address:** `![Alt text]({post id}/{file name})`, in
  the format of the [data model](data-model.md#images). The renderer adds the bucket
  address, in one place.
- **Changing the storage host:** copy all files with the same paths, check them, then
  change the bucket address. No post is edited. Changing the address without copying the
  files breaks every existing image. If old files must stay where they are, give new
  paths a prefix that tells the renderer which host to use.
- **The whole path must match the data model format**, with a width and height above zero.
  Everything else is treated as a broken image, including full addresses and `..`.
- Images go through `next/image`, so readers' browsers never contact Supabase.

### Broken images

- **Malformed or not allowed:** the page shows "Image unavailable" and the alt text.
- **Correct path, but the file is missing:** the browser shows the alt text in the space
  reserved by the size in the file name. No JavaScript is added to handle it.

The bucket arrives in milestone 4. Until then no path can be valid, so every image is
shown as unavailable.

### Structured data

JSON-LD is only written through the `JsonLd` component, which escapes `<` so that a
title or excerpt cannot close the script tag.

### Headings and code

- `#` in a post becomes an `h2`, because the post title is the page's only `h1`.
- An unknown code language is shown without highlighting.

## Response headers

`next.config.ts` sends these with every response:

| Header                                     | Purpose                                                            |
| ------------------------------------------ | ------------------------------------------------------------------ |
| `Content-Security-Policy: frame-ancestors` | No site can show ours in a frame and trick the admin into clicking |
| `Content-Security-Policy: base-uri`        | Injected HTML cannot redirect relative addresses to another site   |
| `Content-Security-Policy: form-action`     | Forms can only be sent to this site                                |
| `Content-Security-Policy: object-src`      | No plugins or embedded objects                                     |
| `X-Content-Type-Options`                   | Browsers do not guess file types                                   |
| `Referrer-Policy`                          | Other sites see only our domain, not the page the reader came from |
| `Permissions-Policy`                       | No access to the camera, microphone or location                    |

Vercel adds `Strict-Transport-Security` itself.

**Scripts are not restricted, and nonces are not used.** Next.js adds inline scripts to
every page. Allowing only those needs a new nonce for each request, which rules out
[cached pages](../decisions/0002-cached-pages.md). Allowing all inline scripts would
protect very little.

These headers therefore do not stop an injected script. The application does: raw HTML in
posts is shown as text, links are an allowlist, and structured data is escaped. This is
enough for the admin area too, because only the admin writes posts and the editor preview
uses the same renderer.

Reconsider this before:

- adding third-party scripts, such as ads or embeds
- showing content written by readers, such as comments
- rendering raw HTML in posts

## Rules

- Public sign-ups are disabled in Supabase. The admin account is created by hand
  with the `admin` role in `app_metadata`.
- On the server, verify the session with `getClaims()`. `getSession()` trusts
  the cookie without checking it.
- The app only uses the Supabase **publishable** key. The secret key and the older
  `service_role` key bypass all policies, so the code never reads them. The Vercel
  integration adds both to the project's
  [environment variables](testing-operations.md#environment-variables) anyway, so
  anyone who can read those can read drafts and change any post. Tests use the secret
  key of the local database only.
- The app reads the variables without the `NEXT_PUBLIC_` prefix, because only the server
  contacts Supabase.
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
