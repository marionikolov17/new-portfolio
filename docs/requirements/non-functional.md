# Non-functional requirements

The numbers are proposed targets, not measurements.

| ID  | Area            | Requirement                                                                                    | How to check                                   |
| --- | --------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| N1  | Speed           | Largest Contentful Paint under 2.5 s and layout shift under 0.1 on mobile                      | Lighthouse on a post with images and code      |
| N2  | Reader load     | Thousands of readers a day without extra infrastructure. A cached page makes no database query | Load a post repeatedly and watch Supabase logs |
| N3  | Freshness       | A saved change is visible on the next page load, within 10 seconds                             | End-to-end test                                |
| N4  | Confidentiality | Draft text is never readable without the admin session, even by calling Supabase directly      | Policy tests                                   |
| N5  | Access          | Only the admin can create, change or delete content                                            | Policy tests                                   |
| N6  | Recovery        | Lose at most 7 days of work, and restore within a day                                          | Practise a restore before launch               |
| N7  | Availability    | Cached posts stay readable during a Supabase outage. The admin area may be unavailable         | Stop the local Supabase and load a cached post |
| N8  | Accessibility   | WCAG 2.2 AA for the blog, including alt text on images and keyboard use                        | Automated checks and a manual keyboard pass    |
| N9  | Privacy         | No cookies for readers, and their browsers never contact Supabase                              | Browser network tab on public pages            |
| N10 | Cost            | Free tiers at launch                                                                           | Monthly look at both dashboards                |
| N11 | Portability     | Posts can be exported as Markdown together with their images                                   | The backup contains both                       |

New pages follow [DESIGN.md](../../DESIGN.md).

## Privacy notice

The current notice says the site has no accounts and sets no cookies. That stays
true for readers under N9, but the admin sign-in does set cookies. Review the
wording before launch, and again before adding any feature that collects reader
data.
