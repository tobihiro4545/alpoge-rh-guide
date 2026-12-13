import type { PageStatus, PublicPageStatus } from '../types/content';

const VALID_STATUS_SET = new Set<string>(['verified', 'ai-reviewed', 'writing']);

export function parsePageStatus(raw: unknown, pageId: string): PageStatus {
  if (typeof raw !== 'string' || !VALID_STATUS_SET.has(raw)) {
    throw new Error(
      `Invalid or missing status ${JSON.stringify(raw)} for page "${pageId}" (expected "writing", "ai-reviewed", or "verified")`
    );
  }
  return raw as PageStatus;
}

export function isPublicStatus(status: PageStatus): status is PublicPageStatus {
  return status === 'verified' || status === 'ai-reviewed';
}
