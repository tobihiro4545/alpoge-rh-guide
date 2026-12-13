import { useEffect, useId, useRef, useState } from 'react';
import type { PageStatus } from '../types/content';
import { getPageStatusMeta, PAGE_STATUS_ORDER } from '../utils/pageStatus';

interface StatusBadgeProps {
  status: PageStatus;
  pageId: string;
}

export function StatusBadge({ status, pageId }: StatusBadgeProps) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLSpanElement>(null);
  const popoverId = useId();
  const meta = getPageStatusMeta(status);

  useEffect(() => {
    setOpen(false);
  }, [status, pageId]);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <span ref={wrapRef} className="status-badge-wrap">
      <button
        type="button"
        className={`status-pill status-pill-btn is-${status}${open ? ' is-open' : ''}`}
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls={popoverId}
        aria-label={`${meta.label}（公開区分の説明を表示）`}
        title={`${meta.label}：${meta.description}`}
      >
        <span>{meta.label}</span>
        <span className="status-pill-info-icon" aria-hidden="true">
          ?
        </span>
      </button>

      {open && (
        <div
          id={popoverId}
          className="status-badge-popover"
          role="region"
          aria-label={`公開区分「${meta.label}」の説明`}
        >
          <div className="status-popover-header">
            <span className={`status-pill is-${status}`}>{meta.label}</span>
            <button
              type="button"
              className="status-popover-close"
              onClick={() => setOpen(false)}
              aria-label="公開区分の説明を閉じる"
            >
              ×
            </button>
          </div>
          <p className="status-popover-desc">{meta.description}</p>
          <dl className="status-popover-legend">
            {PAGE_STATUS_ORDER.map((st) => {
              const item = getPageStatusMeta(st);
              return (
                <div
                  key={st}
                  className={`status-popover-legend-row${st === status ? ' is-current' : ''}`}
                >
                  <dt>
                    <span className={`status-pill is-${st}`}>{item.label}</span>
                  </dt>
                  <dd>{item.shortDescription}</dd>
                </div>
              );
            })}
          </dl>
        </div>
      )}
    </span>
  );
}
