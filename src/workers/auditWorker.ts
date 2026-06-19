import type { Job, PgBoss } from "pg-boss";
import { config } from "../config.js";
import { QUEUES, type AuditJobData } from "../queues.js";

/**
 * Create the audit queue (idempotent) and register a worker that processes
 * incoming audit jobs.
 */
export async function registerAuditWorker(boss: PgBoss): Promise<void> {
  await boss.createQueue(QUEUES.audit);

  await boss.work<AuditJobData>(
    QUEUES.audit,
    { batchSize: 1, localConcurrency: config.concurrency },
    async (jobs) => {
      for (const job of jobs) {
        await processAuditJob(job);
      }
    },
  );

  console.log(`[worker] listening on queue "${QUEUES.audit}" (concurrency=${config.concurrency})`);
}

async function processAuditJob(job: Job<AuditJobData>): Promise<void> {
  const { url, requestedAt } = job.data;
  console.log(`[worker] processing job ${job.id}: audit ${url} (requested ${requestedAt})`);

  // TODO: run the real site audit here. For now this is a placeholder so the
  // queue plumbing can be exercised end-to-end.
  await Promise.resolve();

  console.log(`[worker] completed job ${job.id}`);
}
