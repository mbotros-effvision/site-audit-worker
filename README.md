# site-audit-worker

Site Audit worker service. Node.js + TypeScript.

## Requirements

- Node.js >= 20 (see `.nvmrc`)

## Setup

```bash
npm install
```

## Scripts

| Script              | Description                                  |
| ------------------- | -------------------------------------------- |
| `npm run dev`       | Run in watch mode with `tsx`                 |
| `npm run build`     | Compile TypeScript to `dist/`                |
| `npm start`         | Run the compiled output (`dist/index.js`)    |
| `npm run typecheck` | Type-check without emitting                  |

## Development

```bash
npm run dev
```

## Production

```bash
npm run build
npm start
```
