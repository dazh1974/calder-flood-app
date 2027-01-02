# Calder Flood App

Explore how river levels, rainfall and flooding change across the Upper Calder Valley, from the headwaters to Luddenden Foot.

**Project status — local development stack available.** The monitoring features are planned.

## Start here

The first milestone follows one reading from the [River Calder at Todmorden](https://check-for-flooding.service.gov.uk/station/8205) to a selectable 2D map station and an accessible history chart. See the [roadmap](docs/roadmap.md) and [GitHub milestones](https://github.com/dazh1974/calder-flood-app/milestones).

| Question | Guide |
| --- | --- |
| Who is this for and what will it do? | [Product](docs/product.md) · [Glossary](GLOSSARY.md) |
| How should the interface behave? | [Design](docs/design.md) |
| How do readings and terrain reach the map? | [Data](docs/data.md) · [Architecture and decisions](docs/architecture.md) |
| How do we deliver changes? | [Engineering](docs/engineering.md) · [Issue workflow](docs/agents/issue-tracker.md) |

## Local development

Use Node.js 24 LTS or 26, pnpm 12.31.0 and a running Docker engine with Compose v2 supporting `up --wait`. Allow several GB for the initial image download. No Azure subscription or cloud credentials are needed.

From the repository root run

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open http://127.0.0.1:5173 and look for “Database ready”. The page checks every ten seconds. Tab to **Check again** and press Enter for an immediate update. The Vite proxy forwards `/api/health` to NestJS through its Fastify adapter on port 3000. The endpoint checks the installed PostgreSQL extensions and returns HTTP 503 if either is missing or the database is unavailable.

Compose runs PostgreSQL on port 55432 (database `calder`, user `postgres`, password `calder-local`) and the Azurite blob emulator on port 11000. The API uses a separate unprivileged `calder_health` login. All ports bind to loopback. Use only on a trusted development machine with disposable data. Azurite is independent of database health.

## Verify the stack

In another terminal run

```sh
pnpm check
docker compose ps
docker compose exec db psql -U postgres -d calder -c 'SELECT extname, extversion FROM pg_extension'
curl -i http://127.0.0.1:5173/api/health
docker compose stop db
```

Check again in the browser. Expect “Database offline” and HTTP 503 from the same curl command. Run `docker compose up -d --wait db` and retry. Expect HTTP 200 and both PostGIS and TimescaleDB without restarting the API.

With the stack healthy, run `pnpm exec playwright install chromium` once and `pnpm exec playwright test` to check API failure and keyboard recovery in a narrow browser. To use installed Google Chrome instead, run `CHROME_CHANNEL=chrome pnpm exec playwright test`.

## Shutdown and reset

Press Ctrl+C in the development terminal, then run `pnpm stop`. Named volumes preserve local data. Restart with `pnpm dev`.

Extension setup runs on first database initialisation. Check `docker compose logs db` if startup fails. To reapply setup without deleting data, run `docker compose exec -T db psql -v ON_ERROR_STOP=1 -U postgres -d calder < extensions.sql` with PostgreSQL running.

For a clean reset, stop the development processes and run `docker compose down --volumes` **only if you intend to delete this project's local database and blob data**. Run `pnpm dev` to initialise fresh volumes.

To implement an eligible issue, use `$implement-issue #42` with the target issue number. The agent opens a draft PR for human review and approval. See [AGENTS.md](AGENTS.md) for changes that require advance approval.
