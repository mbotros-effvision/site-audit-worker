# site-audit-worker

Site Audit worker service. Node.js + TypeScript, processing jobs from a
PostgreSQL-backed [pg-boss](https://github.com/timgit/pg-boss) queue.

## Architecture

- **Queue:** pg-boss stores jobs in Postgres (no separate broker needed).
- **Worker:** `src/index.ts` boots pg-boss, registers queue workers, and handles
  graceful shutdown on `SIGINT`/`SIGTERM`.
- **Queues & payloads:** defined in `src/queues.ts`. The first queue is
  `site-audit`, carrying `AuditJobData` (`{ url, requestedAt }`).
- **Job handlers:** live in `src/workers/` (see `auditWorker.ts`).
- **Config:** `src/config.ts` reads env vars (see `.env.example`).

## Requirements

- Node.js >= 20 (see `.nvmrc`)
- Docker (for a local Postgres via `docker-compose.yml`)

## Setup

```bash
npm install
```

## Scripts

| Script                 | Description                               |
| ---------------------- | ----------------------------------------- |
| `npm run dev`          | Run the worker in watch mode with `tsx`   |
| `npm run enqueue`      | Enqueue a test audit job (`-- <url>`)     |
| `npm run build`        | Compile TypeScript to `dist/`             |
| `npm start`            | Run the compiled output (`dist/index.js`) |
| `npm run typecheck`    | Type-check without emitting               |
| `npm run lint`         | Lint with ESLint                          |
| `npm run lint:fix`     | Lint and auto-fix                         |
| `npm run format`       | Format all files with Prettier            |
| `npm run format:check` | Check formatting without writing          |

## Local development

1. Start Postgres (mapped to host port `5433`):

   ```bash
   docker compose up -d
   ```

2. Create your env file:

   ```bash
   cp .env.example .env
   ```

3. Run the worker (watch mode):

   ```bash
   npm run dev
   ```

4. In another terminal, enqueue a job and watch the worker process it:

   ```bash
   npm run enqueue -- https://example.com
   ```

When you're done:

```bash
docker compose down        # add -v to also drop the database volume
```

## Production

```bash
npm run build
npm start
```

`DATABASE_URL` must point at a reachable Postgres instance. pg-boss creates its
own schema/tables on first start.

## Code quality

A Husky `pre-commit` hook runs `lint-staged`, which auto-fixes ESLint issues and
formats staged files with Prettier before each commit.

## Docker

Build the image:

```bash
docker build -t site-audit-worker .
```

Run the container:

```bash
docker run --rm site-audit-worker
```

The Dockerfile is multi-stage: it builds the TypeScript in a full-dependency
stage, then copies only the compiled `dist/` and production dependencies into a
minimal `node:24-alpine` runtime image that runs as the non-root `node` user.
