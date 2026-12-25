# Functional requirements

## Goal

Publish written posts from an admin area, and find out whether people come back
to read them. v1 is a success with:

- at least 3 published posts, and
- at least 10 regular readers.

Vercel Web Analytics forgets a visitor after 24 hours, so it cannot count people
who return. As a stand-in, look for at least 10 visitors a week on blog pages, four
weeks in a row. This is only an estimate: someone who visits on three days counts
three times. Exclude your own visits.

## Priorities

**Must** items define v1. **Should** items can follow shortly after launch.

## Readers

| ID  | Requirement                                                                                         | Priority |
| --- | --------------------------------------------------------------------------------------------------- | -------- |
| R1  | See all published posts at `/blog`, newest first, with title, excerpt, date and tags                | Must     |
| R2  | Read a post at `/blog/[slug]`, with headings, links, images, tables and highlighted code            | Must     |
| R3  | Get a 404 page for posts that are missing, unpublished or still drafts                              | Must     |
| R4  | Reach the blog from the site navigation                                                             | Must     |
| R5  | See a proper title, description and image when a post is shared                                     | Must     |
| R6  | Subscribe through an RSS feed at `/blog/rss.xml`                                                    | Should   |
| R7  | Find posts through search engines: posts are in the sitemap and carry `BlogPosting` structured data | Must     |

Posts use standard Markdown. No custom syntax or embeds are needed.

## Admin

| ID  | Requirement                                                                      | Priority |
| --- | -------------------------------------------------------------------------------- | -------- |
| A1  | Sign in and out at `/admin`. There is no public registration                     | Must     |
| A2  | See all posts with their status and last edit                                    | Must     |
| A3  | Create a draft and edit its title, slug, excerpt, tags, cover image and Markdown | Must     |
| A4  | Preview the post while writing, rendered the same way as the public page         | Must     |
| A5  | Upload an image and insert it into the post, with alt text                       | Must     |
| A6  | Publish and unpublish a post                                                     | Must     |
| A7  | Delete a post, after confirming                                                  | Must     |
| A8  | Get a warning before leaving with unsaved changes                                | Should   |

## Writing workflow

Posts are written as Markdown files on the author's PC, then pasted into the admin
editor to add images, preview and publish. The editor is for finishing a post, not
for starting one.

## Rules

- A post is either a **draft** or **published**.
- A post needs a title, slug and excerpt before it can be published.
- The slug is unique, and it is locked after the first publish so that shared
  links keep working.
- The publish date is set on the first publish. Later edits and republishing do
  not change it.
- Saving a published post updates the live page immediately. To rework a post in
  private, unpublish it first.

## Not in v1

- Comments, reactions and reader accounts
- Newsletter
- Search, tag pages and pagination
- Scheduled publishing and version history
- Multiple authors
- Rich-text editing
- Clean-up of unused images
