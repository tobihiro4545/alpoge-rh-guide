import type { PageStatus, PublicPageStatus } from '../types/content';

export interface PageStatusMeta {
  status: PageStatus;
  label: string;
  description: string;
  shortDescription: string;
}

const VALID_STATUS_SET = new Set<string>(['verified', 'ai-reviewed', 'writing']);

export const PAGE_STATUS_META: Record<PageStatus, PageStatusMeta> = {
  verified: {
    status: 'verified',
    label: '確認済',
    description:
      '作成者による校正・確認を経て公開しているページです。',
    shortDescription: '作成者が校正・確認済みの公開ページ'
  },
  'ai-reviewed': {
    status: 'ai-reviewed',
    label: 'AIによる執筆',
    description:
      'AIエージェント（Gemini）が執筆し、別AI（Codex）の査読を経て公開しているページです。作成者による最終確認は未了のため、誤りが含まれる可能性があります。',
    shortDescription: 'AI執筆・AI査読通過済みの公開ページ（作成者確認前）'
  },
  writing: {
    status: 'writing',
    label: '執筆中',
    description:
      '現在執筆・準備中のページです。原稿と演習はビルド成果物に含まれず、本文内リンクも無効化されています。',
    shortDescription: '未公開・執筆中のページ（本文・演習非公開）'
  }
};

export const PAGE_STATUS_ORDER: readonly PageStatus[] = ['verified', 'ai-reviewed', 'writing'];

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

export function getPageStatusMeta(status: PageStatus): PageStatusMeta {
  return PAGE_STATUS_META[status];
}
