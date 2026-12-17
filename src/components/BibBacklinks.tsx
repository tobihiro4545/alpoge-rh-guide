import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode
} from 'react';
import { BOOK_PAGE_MAP } from '../data/bookCatalog';
import {
  formatBacklinkIndexLabel,
  type BibBacklinkEntry,
  type BibBacklinksMap
} from '../utils/citationBacklinks';
import type { InlineToken } from '../utils/markdownParser';
import { buildCitationRelativeHref, isPlainNavigationClick } from '../utils/shareLink';

export interface ActiveBibOrigin {
  bibId: string;
  citationId: string;
  pageId: string;
}

export interface BibBacklinksContextValue {
  backlinksByBibId: BibBacklinksMap;
  activeOrigin: ActiveBibOrigin | null;
  onJumpToCitation: (entry: BibBacklinkEntry, bibKey?: string, focusTarget?: boolean) => void;
}

const EMPTY_BACKLINKS: BibBacklinksMap = {};

const BibBacklinksContext = createContext<BibBacklinksContextValue | null>(null);

export function BibBacklinksProvider({
  backlinksByBibId,
  activeOrigin,
  onJumpToCitation,
  children
}: {
  backlinksByBibId?: BibBacklinksMap;
  activeOrigin: ActiveBibOrigin | null;
  onJumpToCitation: (entry: BibBacklinkEntry, bibKey?: string, focusTarget?: boolean) => void;
  children: ReactNode;
}) {
  const value = useMemo<BibBacklinksContextValue>(
    () => ({
      backlinksByBibId: backlinksByBibId ?? EMPTY_BACKLINKS,
      activeOrigin,
      onJumpToCitation
    }),
    [backlinksByBibId, activeOrigin, onJumpToCitation]
  );

  return (
    <BibBacklinksContext.Provider value={value}>{children}</BibBacklinksContext.Provider>
  );
}

export function useBibBacklinks(): BibBacklinksContextValue | null {
  return useContext(BibBacklinksContext);
}

export const INLINE_BACKLINK_LIMIT = 6;

export function getPageLabelForCitation(pageId: string): string {
  return BOOK_PAGE_MAP[pageId]?.label ?? pageId;
}

export function formatCitationShortLocation(entry: BibBacklinkEntry): string {
  const occ = entry.occurrenceInLocation ? ` (${entry.occurrenceInLocation})` : '';
  return `${entry.locationLabel}${occ}`;
}

export function formatCitationFullLocation(entry: BibBacklinkEntry): string {
  const pageLabel = getPageLabelForCitation(entry.pageId);
  const shortLoc = formatCitationShortLocation(entry);
  return shortLoc ? `${pageLabel} ${shortLoc}` : pageLabel;
}

export function extractBibKeyFromTokens(tokens: InlineToken[]): string | undefined {
  for (const tok of tokens) {
    if (tok.type === 'code' && /^\[[^\]]+\]$/.test(tok.value.trim())) {
      return tok.value.trim();
    }
    if (tok.type === 'strong' || tok.type === 'em') {
      const inner = extractBibKeyFromTokens(tok.children);
      if (inner) return inner;
    }
  }
  return undefined;
}

interface BibBacklinksInlineProps {
  bibId: string;
  bibKey?: string;
  panelId: string;
  isExpanded: boolean;
  onToggleExpand: () => void;
  onClose?: () => void;
}

export function BibBacklinksInline({
  bibId,
  bibKey,
  panelId,
  isExpanded,
  onToggleExpand,
  onClose
}: BibBacklinksInlineProps) {
  const ctx = useBibBacklinks();
  if (!ctx) return null;

  const entries = ctx.backlinksByBibId[bibId];
  if (!entries || entries.length === 0) return null;

  const originIndex =
    ctx.activeOrigin && ctx.activeOrigin.bibId === bibId
      ? entries.findIndex((entry) => entry.id === ctx.activeOrigin?.citationId)
      : -1;

  if (entries.length === 1) {
    const entry = entries[0];
    const isOrigin = originIndex === 0;
    const fullLabel = formatCitationFullLocation(entry);
    return (
      <span
        className="bib-backlinks-inline is-single-wrap"
        data-bib-backlinks={bibId}
        data-bib-backlinks-count={1}
      >
        <a
          href={buildCitationRelativeHref(entry.pageId, entry.id)}
          className={`bib-backlink-single${isOrigin ? ' is-origin' : ''}`}
          data-bib-backlink={bibId}
          data-citation-target={entry.id}
          data-bib-origin={isOrigin ? 'true' : undefined}
          aria-current={isOrigin ? 'location' : undefined}
          title={
            isOrigin
              ? `元の引用箇所（${fullLabel}）へ戻る`
              : `${fullLabel} へ移動`
          }
          aria-label={
            isOrigin
              ? `元の引用箇所へ戻る：${fullLabel}`
              : `引用箇所へ移動：${fullLabel}`
          }
          onClick={(e) => {
            if (!isPlainNavigationClick(e)) return;
            e.preventDefault();
            ctx.onJumpToCitation(entry, bibKey, e.detail === 0);
          }}
        >
          <span className="bib-backlink-arrow" aria-hidden="true">
            ↑
          </span>
          <span className="bib-backlink-single-loc">{fullLabel}</span>
        </a>
      </span>
    );
  }

  const visibleEntries = entries.slice(0, INLINE_BACKLINK_LIMIT);
  const isOriginFolded = originIndex >= INLINE_BACKLINK_LIMIT;
  const foldedOriginEntry = isOriginFolded ? entries[originIndex] : undefined;
  const foldedOriginLetter = isOriginFolded ? formatBacklinkIndexLabel(originIndex) : undefined;
  const remainingCount = Math.max(
    0,
    entries.length - visibleEntries.length - (foldedOriginEntry ? 1 : 0)
  );

  return (
    <span
      className="bib-backlinks-inline"
      data-bib-backlinks={bibId}
      data-bib-backlinks-count={entries.length}
    >
      <span className="bib-backlink-arrow" aria-hidden="true">
        ↑
      </span>

      {foldedOriginEntry && foldedOriginLetter && (
        <a
          href={buildCitationRelativeHref(foldedOriginEntry.pageId, foldedOriginEntry.id)}
          className="bib-backlink-letter is-origin is-origin-pinned"
          data-bib-backlink={bibId}
          data-bib-backlink-letter={foldedOriginLetter}
          data-citation-target={foldedOriginEntry.id}
          data-bib-origin="true"
          aria-current="location"
          title={`${foldedOriginLetter}: 元の引用箇所（${formatCitationFullLocation(foldedOriginEntry)}）へ戻る`}
          aria-label={`元の引用箇所へ戻る（${foldedOriginLetter}）：${formatCitationFullLocation(foldedOriginEntry)}`}
          onClick={(e) => {
            if (!isPlainNavigationClick(e)) return;
            e.preventDefault();
            ctx.onJumpToCitation(foldedOriginEntry, bibKey, e.detail === 0);
          }}
        >
          <span className="bib-backlink-letter-code">{foldedOriginLetter}</span>
          <span className="bib-backlink-origin-loc">
            {formatCitationFullLocation(foldedOriginEntry)}
          </span>
        </a>
      )}

      {visibleEntries.map((entry, idx) => {
        const letter = formatBacklinkIndexLabel(idx);
        const isOrigin = idx === originIndex;
        const fullLabel = formatCitationFullLocation(entry);
        return (
          <a
            key={entry.id}
            href={buildCitationRelativeHref(entry.pageId, entry.id)}
            className={`bib-backlink-letter${isOrigin ? ' is-origin' : ''}`}
            data-bib-backlink={bibId}
            data-bib-backlink-letter={letter}
            data-citation-target={entry.id}
            data-bib-origin={isOrigin ? 'true' : undefined}
            aria-current={isOrigin ? 'location' : undefined}
            title={
              isOrigin
                ? `${letter}: 元の引用箇所（${fullLabel}）へ戻る`
                : `${letter}: ${fullLabel} へ移動`
            }
            aria-label={
              isOrigin
                ? `元の引用箇所へ戻る（${letter}）：${fullLabel}`
                : `引用箇所へ移動（${letter}）：${fullLabel}`
            }
            onClick={(e) => {
              if (!isPlainNavigationClick(e)) return;
              e.preventDefault();
              ctx.onJumpToCitation(entry, bibKey, e.detail === 0);
            }}
          >
            <span className="bib-backlink-letter-code">{letter}</span>
            {isOrigin && <span className="bib-backlink-origin-loc">{fullLabel}</span>}
          </a>
        );
      })}

      <button
        type="button"
        className={`bib-backlink-toggle${isExpanded ? ' is-open' : ''}`}
        aria-expanded={isExpanded}
        aria-controls={panelId}
        data-bib-backlinks-toggle={bibId}
        title={
          isExpanded
            ? '引用箇所の一覧を閉じる'
            : remainingCount > 0
              ? `残り${remainingCount}件を含む全${entries.length}件の引用箇所を表示`
              : `全${entries.length}件の引用箇所（章・節）を表示`
        }
        onClick={onToggleExpand}
        onKeyDown={(e) => {
          if (e.key === 'Escape' && isExpanded) {
            e.preventDefault();
            if (onClose) {
              onClose();
            } else if (!e.repeat) {
              onToggleExpand();
            }
          }
        }}
      >
        {isExpanded
          ? '閉じる ▴'
          : remainingCount > 0
            ? `ほか${remainingCount}件 ▾`
            : `${entries.length}箇所 ▾`}
      </button>
    </span>
  );
}

interface BibBacklinksPanelProps {
  bibId: string;
  bibKey?: string;
  panelId: string;
  onClose: () => void;
}

interface IndexedCitationItem {
  entry: BibBacklinkEntry;
  letter: string;
  isOrigin: boolean;
}

interface ChapterCitationGroup {
  pageId: string;
  pageLabel: string;
  items: IndexedCitationItem[];
}

export function BibBacklinksPanel({
  bibId,
  bibKey,
  panelId,
  onClose
}: BibBacklinksPanelProps) {
  const ctx = useBibBacklinks();
  const entries = ctx?.backlinksByBibId[bibId];
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const panelEl = panelRef.current;
    if (!panelEl) return;

    let cancelled = false;
    const rafId = window.requestAnimationFrame(() => {
      if (cancelled) return;
      const rect = panelEl.getBoundingClientRect();
      if (rect.height <= 0) return;

      const headerEl = document.querySelector<HTMLElement>('.site-header');
      const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 56;
      const safeTop = Math.round(headerHeight) + 16;

      const viewportHeight = window.innerHeight;
      const toastEl = document.querySelector<HTMLElement>('.return-toast');
      const toastRect = toastEl ? toastEl.getBoundingClientRect() : null;
      const toastReserve =
        toastRect && toastRect.height > 0
          ? Math.min(84, Math.max(0, Math.round(viewportHeight - toastRect.top) + 12))
          : 0;
      const safeBottom = viewportHeight - Math.max(16, toastReserve);

      const headEl = panelEl.querySelector<HTMLElement>('.bib-backlinks-panel-head');
      const headHeight = headEl ? headEl.getBoundingClientRect().height : 40;
      const availableHeight = Math.max(64, safeBottom - safeTop);
      const minVisibleHeight = Math.min(
        rect.height,
        availableHeight,
        Math.max(Math.round(headHeight) + 64, 120)
      );

      let delta = 0;
      if (rect.top < safeTop) {
        delta = rect.top - safeTop;
      } else if (rect.top + minVisibleHeight > safeBottom) {
        const neededDown = rect.top + minVisibleHeight - safeBottom;
        const maxDownKeepingTop = Math.max(0, rect.top - safeTop);
        delta = Math.min(neededDown, maxDownKeepingTop);
      }

      if (Math.abs(delta) > 4) {
        const nextTop = Math.max(0, Math.round(window.scrollY + delta));
        const prefersReducedMotion =
          typeof window.matchMedia === 'function' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion) {
          const root = document.documentElement;
          const prevBehavior = root.style.scrollBehavior;
          root.style.scrollBehavior = 'auto';
          try {
            window.scrollTo({ top: nextTop, left: 0, behavior: 'instant' as ScrollBehavior });
          } catch {
            window.scrollTo(0, nextTop);
          }
          root.style.scrollBehavior = prevBehavior;
        } else {
          window.scrollTo({ top: nextTop, behavior: 'smooth' });
        }
      }
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
    };
  }, [bibId]);

  const handleCloseWithFocusRestore = useCallback(() => {
    const panelEl = panelRef.current;
    const shouldRestoreFocus = Boolean(
      panelEl && document.activeElement && panelEl.contains(document.activeElement)
    );
    onClose();
    if (shouldRestoreFocus) {
      window.requestAnimationFrame(() => {
        const escaped =
          typeof CSS !== 'undefined' && typeof CSS.escape === 'function'
            ? CSS.escape(bibId)
            : bibId.replace(/["\\]/g, '\\$&');
        const toggleBtn = document.querySelector<HTMLButtonElement>(
          `[data-bib-backlinks-toggle="${escaped}"]`
        );
        toggleBtn?.focus({ preventScroll: true });
      });
    }
  }, [bibId, onClose]);

  const handlePanelKeyDown = useCallback(
    (e: ReactKeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleCloseWithFocusRestore();
      }
    },
    [handleCloseWithFocusRestore]
  );

  const { groups, originItem } = useMemo(() => {
    if (!entries || entries.length === 0) {
      return { groups: [] as ChapterCitationGroup[], originItem: undefined as IndexedCitationItem | undefined };
    }
    const grouped: ChapterCitationGroup[] = [];
    let foundOrigin: IndexedCitationItem | undefined;

    entries.forEach((entry, idx) => {
      const letter = formatBacklinkIndexLabel(idx);
      const isOrigin =
        Boolean(ctx?.activeOrigin) &&
        ctx?.activeOrigin?.bibId === bibId &&
        ctx?.activeOrigin?.citationId === entry.id;
      const item: IndexedCitationItem = { entry, letter, isOrigin };
      if (isOrigin) {
        foundOrigin = item;
      }

      const last = grouped[grouped.length - 1];
      if (last && last.pageId === entry.pageId) {
        last.items.push(item);
      } else {
        grouped.push({
          pageId: entry.pageId,
          pageLabel: getPageLabelForCitation(entry.pageId),
          items: [item]
        });
      }
    });

    return { groups: grouped, originItem: foundOrigin };
  }, [bibId, ctx?.activeOrigin, entries]);

  if (!ctx || !entries || entries.length <= 1) return null;

  const headingLabel = bibKey ? `${bibKey} の引用箇所一覧` : '引用箇所一覧';

  return (
    <div
      ref={panelRef}
      id={panelId}
      className="bib-backlinks-panel"
      role="region"
      aria-label={`${headingLabel}（全${entries.length}件）`}
      data-bib-backlinks-panel={bibId}
      onKeyDown={handlePanelKeyDown}
    >
      <div className="bib-backlinks-panel-head">
        <span className="bib-backlinks-panel-title">
          引用箇所（全{entries.length}件）
        </span>
        <div className="bib-backlinks-panel-actions">
          {originItem && (
            <button
              type="button"
              className="bib-backlinks-panel-origin-btn"
              onClick={(e) => ctx.onJumpToCitation(originItem.entry, bibKey, e.detail === 0)}
            >
              ↩ 元の箇所（{originItem.letter}: {formatCitationFullLocation(originItem.entry)}）
            </button>
          )}
          <button
            type="button"
            className="bib-backlinks-panel-close"
            onClick={handleCloseWithFocusRestore}
            aria-label="引用箇所一覧を閉じる"
          >
            閉じる ×
          </button>
        </div>
      </div>

      <div className="bib-backlinks-panel-body">
        {groups.map((group, gIdx) => (
          <div key={`${group.pageId}-${gIdx}`} className="bib-backlinks-group">
            <span className="bib-backlinks-group-chapter">{group.pageLabel}</span>
            <div className="bib-backlinks-group-items">
              {group.items.map(({ entry, letter, isOrigin }) => {
                const fullLabel = formatCitationFullLocation(entry);
                const shortLoc = formatCitationShortLocation(entry);
                return (
                  <a
                    key={entry.id}
                    href={buildCitationRelativeHref(entry.pageId, entry.id)}
                    className={`bib-backlinks-chip${isOrigin ? ' is-origin' : ''}`}
                    data-bib-backlink={bibId}
                    data-bib-backlink-letter={letter}
                    data-citation-target={entry.id}
                    data-bib-origin={isOrigin ? 'true' : undefined}
                    aria-current={isOrigin ? 'location' : undefined}
                    title={
                      isOrigin
                        ? `${letter}: 元の引用箇所（${fullLabel}）へ戻る`
                        : `${letter}: ${fullLabel} へ移動`
                    }
                    aria-label={
                      isOrigin
                        ? `元の引用箇所へ戻る（${letter}）：${fullLabel}`
                        : `引用箇所へ移動（${letter}）：${fullLabel}`
                    }
                    onClick={(e) => {
                      if (!isPlainNavigationClick(e)) return;
                      e.preventDefault();
                      ctx.onJumpToCitation(entry, bibKey, e.detail === 0);
                    }}
                  >
                    <span className="bib-backlinks-chip-letter">{letter}</span>
                    <span className="bib-backlinks-chip-loc">{shortLoc}</span>
                  </a>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
