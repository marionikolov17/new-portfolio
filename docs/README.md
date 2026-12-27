# Blog platform docs

The portfolio is growing into a blog: posts are written in a private admin area
and published on the same site. These documents describe the first version (v1).
The database and the public blog pages are in place. The admin area is not built yet.

**Status:** draft, 27 December 2026

## Summary

- One Next.js app on Vercel serves the portfolio, the blog and the admin area.
- Supabase provides the database, authentication and image storage.
- Readers get cached pages. Publishing or editing a post refreshes them.
- Posts are stored as Markdown.
- There is one user, the admin, who signs in with a code sent by email. Readers have
  no accounts.

## Contents

| Document                                                      | Answers                                            |
| ------------------------------------------------------------- | -------------------------------------------------- |
| [Functional requirements](requirements/functional.md)         | The goal, what v1 does and what it leaves out      |
| [Non-functional requirements](requirements/non-functional.md) | How fast, secure, recoverable and cheap            |
| [Architecture overview](architecture/overview.md)             | The parts, the routes and how data flows           |
| [Data model](architecture/data-model.md)                      | Tables, access policies and image storage          |
| [Security](architecture/security.md)                          | Who can do what, and where it is enforced          |
| [Testing and operations](architecture/testing-operations.md)  | Tests, environments, releases, backups and cost    |
| [Decisions](decisions/README.md)                              | Why it is built this way, and what would change it |
| [Milestones](plan/milestones.md)                              | Build order and open questions                     |

When a decision changes, update the affected document in the same pull request
as the code.
