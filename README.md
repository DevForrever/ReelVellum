# ReelVellum

A full-stack film discovery platform and personal film journal. Search TMDB, browse popular and weekly trending films, explore cast and credits, and keep a private watchlist, favorites and viewing history. Reviews are public. Each account can rate a film from one to five stars and edit its review. Adding a first rating or review marks the film watched and removes it from the watchlist.

## Local development

Use Bun 1.4.5 and Docker Compose. The desktop Next.js development script also uses Node.js 20.9 or later. The Docker workflow includes its own runtime.

1. Run `bun install --frozen-lockfile`.
2. On a new checkout, copy `.env.example` to `.env`. Generate a local database password with `openssl rand -hex 24` and use the same value for `POSTGRES_PASSWORD` and the password in `DATABASE_URL`. Generate a separate `BETTER_AUTH_SECRET` with `openssl rand -hex 32`.
3. Set `BETTER_AUTH_URL` to the exact application origin. If port 3000 is busy, set `PORT=3001` and `BETTER_AUTH_URL=http://localhost:3001`.
4. Add the TMDB API Read Access Token to `TMDB_READ_TOKEN`. Without it the public catalog uses the included open-film selection.
5. Run `docker compose up -d --wait db`, then `bun run db:migrate` and `bun run dev`. Open the local URL printed by Next.js.

To run the entire application in containers, stop the local development server and run `docker compose up -d --build`. Compose starts PostgreSQL, applies migrations and serves the standalone Next.js build. PostgreSQL is bound to localhost on port 55432. `docker compose stop` preserves the named volume.

## Architecture

Next.js App Router handles routing, streaming and page composition in `src/app`. The Feature-Sliced Design layers below it have distinct responsibilities.

- `widgets` composes navigation and the featured-film carousel.
- `features` implements account forms, catalog controls, journal edits and collection mutations.
- `entities` defines film and library models, movie cards, TMDB discovery and library reads.
- `shared` contains the database schema and connection, Better Auth configuration and shadcn/ui primitives.

Public TMDB queries use Next.js Cache Components. Personal queries authenticate on the server and read PostgreSQL per request. Better Auth serves its HTTP protocol at `/api/auth/[...all]`. Library changes run as validated Server Actions in a Drizzle transaction. The composite user and movie key keeps concurrent saves consistent. A saved film retains its metadata for the personal library.

Title search supports release year and relevance. Catalog discovery supports genre, release year, popularity, most recent release and highest rating. The highest-rated discovery list requires 50 TMDB votes. Viewing history records one watched date per title.

## Commands

| Command                                      | Purpose                                                                                                                    |
| -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `bun run lint`                               | Native Bun linter. The script downloads a pinned official Bun canary on first use because stable 1.4.5 lacks this command. |
| `bun run format` / `bun run format:check`    | Format or check formatting with stable Bun.                                                                                |
| `bun run typecheck`                          | Generate route types and check strict TypeScript.                                                                          |
| `bun run test`                               | Run Bun regression tests.                                                                                                  |
| `bun run build`                              | Create the production build.                                                                                               |
| `bun run db:generate` / `bun run db:migrate` | Generate a migration or apply existing migrations.                                                                         |

## Deployment and credits

For Vercel, use the Next.js preset and Bun lockfile. Set `DATABASE_URL` to a reachable PostgreSQL instance, `BETTER_AUTH_URL` to the HTTPS deployment origin, and set `BETTER_AUTH_SECRET` and `TMDB_READ_TOKEN` as server-side environment variables. Apply the checked-in migrations to the target database before routing traffic to it.

The application credits TMDB at `/credits`. Artwork and original sources for the studio selection are listed in [film credits](public/films/credits.txt). The UI uses shadcn/ui button and input patterns (MIT), Lucide icons (ISC), Geist Sans and Instrument Serif (SIL Open Font License).
