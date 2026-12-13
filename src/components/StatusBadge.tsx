import type { PageStatus } from '../types/content';

const STATUS_LABELS: Record<PageStatus, string> = {
  verified: '確認済',
  'ai-reviewed': 'AIによる執筆',
  writing: '執筆中'
};

interface StatusBadgeProps {
  status: PageStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return <span className={`status-pill is-${status}`}>{STATUS_LABELS[status]}</span>;
}
