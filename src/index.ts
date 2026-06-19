import { createBoss } from "./boss.js";
import { registerAuditWorker } from "./workers/auditWorker.js";

async function main(): Promise<void> {
  const boss = createBoss();
  await boss.start();
  console.log("[worker] pg-boss started");

  await registerAuditWorker(boss);

  const shutdown = async (signal: string): Promise<void> => {
    console.log(`[worker] received ${signal}, shutting down...`);
    try {
      await boss.stop({ graceful: true });
      console.log("[worker] stopped cleanly");
      process.exit(0);
    } catch (error) {
      console.error("[worker] error during shutdown", error);
      process.exit(1);
    }
  };

  process.on("SIGINT", () => void shutdown("SIGINT"));
  process.on("SIGTERM", () => void shutdown("SIGTERM"));
}

main().catch((error: unknown) => {
  console.error("[worker] fatal error during startup", error);
  process.exit(1);
});
