import { PgBoss } from "pg-boss";
import { config } from "./config.js";

/**
 * Construct a configured pg-boss instance. The caller is responsible for
 * calling `start()` and, on shutdown, `stop()`.
 */
export function createBoss(): PgBoss {
  const boss = new PgBoss({
    connectionString: config.databaseUrl,
    schema: config.schema,
  });

  boss.on("error", (error) => {
    console.error("[pg-boss] error", error);
  });

  return boss;
}
