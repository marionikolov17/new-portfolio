# Non-functional requirements

The numbers are proposed targets, not measurements.

| ID  | Area            | Requirement                                                                                                                                       | How to check                                                                |
| --- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| N1  | Speed           | Lab targets on mobile: Largest Contentful Paint under 2.5 s and layout shift under 0.1. Real-user measurement waits until there is enough traffic | Lighthouse on a post with images and code                                   |
| N2  | Capacity        | Handle a peak of 50 requests a second for one minute without errors. A cached page makes no database query                                        | One short load test against a local production build                        |
| N3  | Freshness       | A saved change is visible on the next page load, within 10 seconds. If the cache refresh fails, the old page expires after an hour                | End-to-end test                                                             |
| N4  | Confidentiality | Draft text is never readable without the admin session, even by calling Supabase directly                                                         | Policy tests                                                                |
| N5  | Access          | Only the admin can create, change or delete content                                                                                               | Policy tests                                                                |
| N6  | Recovery        | Backups are required. See the [recovery targets](#recovery-targets)                                                                               | Practise a restore before launch                                            |
| N7  | Availability    | During a Supabase outage, pages and images that are already cached stay readable. Uncached ones and the admin area may fail                       | Stop the local Supabase and load a cached post                              |
| N8  | Accessibility   | WCAG 2.2 AA for the blog, including alt text, contrast, keyboard and screen reader use                                                            | Automated checks with contrast, plus a keyboard and NVDA pass before launch |
| N9  | Privacy         | No cookies for readers, and their browsers never contact Supabase                                                                                 | Browser network tab on public pages                                         |
| N10 | Cost            | At most $35 a month on top of Vercel. Expected cost is about $25                                                                                  | Alert at $30                                                                |
| N11 | Portability     | Posts can be exported as Markdown together with their images                                                                                      | Export both during the restore exercise                                     |

New pages follow [DESIGN.md](../../DESIGN.md).

## Recovery targets

| Content               | Most that can be lost (RPO)          | Restored within (RTO) |
| --------------------- | ------------------------------------ | --------------------- |
| Posts in the database | 24 hours                             | 1 day                 |
| Markdown originals    | Nothing, if the folder is synced     | 1 day                 |
| Images                | Nothing, if the originals are synced | 1 day                 |

The [backup plan](../architecture/testing-operations.md#backups) describes how these
are met.

## Privacy notice

**Assessment:** v1 does not change what is processed about readers, so the notice
needs a small wording update rather than new sections. This is a technical reading,
not legal advice.

| Change in v1              | Effect on readers                                                                    |
| ------------------------- | ------------------------------------------------------------------------------------ |
| Admin account and cookie  | None. Only the site owner can sign in, and the cookie is needed for that             |
| Supabase stores the posts | None while N9 holds, because only the server contacts Supabase                       |
| Public sign-in form       | An address typed by a stranger is compared on the server and not stored or forwarded |
| Statistics on blog pages  | Already covered by the notice                                                        |

The current sentence says the site has "no accounts" and "does not set cookies".
That is no longer exact once the admin area exists. Proposed replacement:

> This is a personal portfolio and blog. Visitors cannot create accounts, there are
> no contact forms or advertising, and no cookies are set for visitors. Cookies are
> used only in my private admin area, to keep me signed in.

Update the notice and its date in the release that adds the admin area. Assess it
again before adding comments, a newsletter, embeds or anything else that collects
reader data.
