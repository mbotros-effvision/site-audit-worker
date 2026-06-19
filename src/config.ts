// Load variables from a local .env file when present. In production the platform
// injects env vars directly, so a missing file is expected and ignored.
try {
  process.loadEnvFile();
} catch {
  // No .env file in cwd — fall back to the ambient environment.
}

function required(name: string): string {
  const value = process.env[name];
  if (value === undefined || value === "") {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

function optionalNumber(name: string, fallback: number): number {
  const raw = process.env[name];
  if (raw === undefined || raw === "") {
    return fallback;
  }
  const parsed = Number(raw);
  if (!Number.isFinite(parsed)) {
    throw new Error(`Environment variable ${name} must be a number, got "${raw}"`);
  }
  return parsed;
}

export const config = {
  /** PostgreSQL connection string backing the pg-boss queue. */
  databaseUrl: required("DATABASE_URL"),
  /** pg-boss schema (table namespace). */
  schema: process.env.PGBOSS_SCHEMA ?? "pgboss",
  /** Number of jobs this worker node processes concurrently. */
  concurrency: optionalNumber("WORKER_CONCURRENCY", 5),
} as const;
