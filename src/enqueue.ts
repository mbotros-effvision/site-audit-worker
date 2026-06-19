// Dev helper to enqueue a site-audit job. Usage:
//   npm run enqueue -- https://example.com
import { createBoss } from "./boss.js";
import { QUEUES, type AuditJobData } from "./queues.js";

async function main(): Promise<void> {
  const url = process.argv[2];
  if (url === undefined || url === "") {
    console.error("Usage: npm run enqueue -- <url>");
    process.exit(1);
  }

  const boss = createBoss();
  await boss.start();
  await boss.createQueue(QUEUES.audit);

  const data: AuditJobData = { url, requestedAt: new Date().toISOString() };
  const jobId = await boss.send(QUEUES.audit, data);
  console.log(`Enqueued audit job ${jobId ?? "(no id returned)"} for ${url}`);

  await boss.stop({ graceful: true });
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
