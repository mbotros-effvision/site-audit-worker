/** Names of the pg-boss queues this service uses. */
export const QUEUES = {
  audit: "site-audit",
} as const;

/** Payload for a single site-audit job. */
export interface AuditJobData {
  /** Absolute URL of the site to audit. */
  url: string;
  /** ISO-8601 timestamp of when the audit was requested. */
  requestedAt: string;
}
