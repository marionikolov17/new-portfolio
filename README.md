# Mario Nikolov - Portfolio

Source of [marionikolovdev.com](https://www.marionikolovdev.com), built with
Next.js (App Router), React, TypeScript and Tailwind CSS.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command                | What it does                     |
| ---------------------- | -------------------------------- |
| `npm run dev`          | Start the development server     |
| `npm run build`        | Create a production build        |
| `npm run start`        | Serve the production build       |
| `npm run lint`         | Run ESLint                       |
| `npm run format`       | Format with Prettier             |
| `npm run format:check` | Check the formatting, as CI does |

### Database

The blog uses [Supabase](https://supabase.com), which runs locally in Docker. Start
Docker first.

| Command            | What it does                                                     |
| ------------------ | ---------------------------------------------------------------- |
| `npm run db:start` | Start the local database, sign-in, storage and mailbox           |
| `npm run db:stop`  | Stop them and keep the data                                      |
| `npm run db:reset` | Rebuild the database from the migrations and the seed posts      |
| `npm test`         | Run the tests. **Deletes local posts**, `db:reset` restores them |

Stop `npm run dev` before running the tests, because both use the same database.

## Structure

- `src/app` - routes, metadata, sitemap and global styles
- `src/components/home` - home page sections
- `src/components/site` - navigation, side rails and footer
- `src/components/ui` - shared UI components
- `src/features/blog` - everything specific to the blog, so far the Markdown renderer
- `src/constants` - site details, experience and awards content
- `supabase` - local configuration, migrations and seed posts
- `tests` - unit tests and database policy tests

Read [DESIGN.md](DESIGN.md) before building UI.

The upcoming blog platform is described in [docs](docs/README.md).
