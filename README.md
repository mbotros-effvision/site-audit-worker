# site-audit-worker

Site Audit worker service. Node.js + TypeScript.

## Requirements

- Node.js >= 20 (see `.nvmrc`)

## Setup

```bash
npm install
```

## Scripts

| Script                 | Description                               |
| ---------------------- | ----------------------------------------- |
| `npm run dev`          | Run in watch mode with `tsx`              |
| `npm run build`        | Compile TypeScript to `dist/`             |
| `npm start`            | Run the compiled output (`dist/index.js`) |
| `npm run typecheck`    | Type-check without emitting               |
| `npm run lint`         | Lint with ESLint                          |
| `npm run lint:fix`     | Lint and auto-fix                         |
| `npm run format`       | Format all files with Prettier            |
| `npm run format:check` | Check formatting without writing          |

## Development

```bash
npm run dev
```

## Production

```bash
npm run build
npm start
```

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
