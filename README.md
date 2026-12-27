# Mario Nikolov - Portfolio

Source of [marionikolovdev.com](https://www.marionikolovdev.com), built with
Next.js (App Router), React, TypeScript and Tailwind CSS.

## Development

Start Docker first, because the blog reads from a local [database](#database).

```bash
npm install
cp .env.example .env.local
npm run db:start
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). `npm run build` needs the database
too.

Don't fill `.env.local` with `vercel env pull`. It can bring in the production database
and its secret keys.

| Command                | What it does                           |
| ---------------------- | -------------------------------------- |
| `npm run dev`          | Start the development server           |
| `npm run build`        | Create a production build              |
| `npm run start`        | Serve the production build             |
| `npm run lint`         | Run ESLint                             |
| `npm run format`       | Format with Prettier                   |
| `npm run format:check` | Check the formatting, as CI does       |
| `npm run test:unit`    | Run the unit tests, without a database |

### Database

The blog uses [Supabase](https://supabase.com), which runs locally in Docker.

| Command                    | What it does                                                     |
| -------------------------- | ---------------------------------------------------------------- |
| `npm run db:start`         | Start the local database, sign-in, storage and mailbox           |
| `npm run db:stop`          | Stop them and keep the data                                      |
| `npm run db:reset`         | Rebuild the database from the migrations and the seed posts      |
| `npm run db:types`         | Regenerate the TypeScript types after a migration                |
| `npm test`                 | Run all tests. **Deletes local posts**, `db:reset` restores them |
| `npm run test:integration` | Run only the database tests. **Deletes local posts** too         |

Stop `npm run dev` before either test command, because they use the same database.

## Structure

- `src/app` - routes, metadata, sitemap and global styles
- `src/components/home` - home page sections
- `src/components/site` - navigation, side rails and footer
- `src/components/ui` - shared UI components
- `src/features/blog` - everything specific to the blog: post queries, components and helpers
- `src/lib/env.ts` - the environment variables, checked with Zod
- `src/lib/supabase` - the database client for public pages and the generated database types
- `src/constants` - site details, experience and awards content
- `supabase` - local configuration, migrations and seed posts
- `tests` - unit tests and database policy tests

Read [DESIGN.md](DESIGN.md) before building UI.

The blog platform, which is still being built, is described in [docs](docs/README.md).
