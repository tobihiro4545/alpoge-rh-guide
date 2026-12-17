import {
  createContext,
  Fragment,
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
    const pageLabel = getPageLabelForCitation(entry.pageId);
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
          <span className="bib-backlink-single-loc">{pageLabel}</span>
        </a>
      </span>
    );
  }

  const originEntry = originIndex >= 0 ? entries[originIndex] : undefined;
  const originLetter = originIndex >= 0 ? formatBacklinkIndexLabel(originIndex) : undefined;
  const originFullLabel = originEntry ? formatCitationFullLocation(originEntry) : undefined;

  return (
    <span
      className="bib-backlinks-inline"
      data-bib-backlinks={bibId}
      data-bib-backlinks-count={entries.length}
    >
      <button
        type="button"
        className={`bib-backlink-toggle${isExpanded ? ' is-open' : ''}`}
        aria-expanded={isExpanded}
        aria-controls={panelId}
        data-bib-backlinks-toggle={bibId}
        title={
          isExpanded
            ? `引用箇所の一覧を閉じる（全${entries.length}か所）`
            : `全${entries.length}か所の引用箇所を表示`
        }
        aria-label={
          isExpanded
            ? `引用箇所の一覧を閉じる（全${entries.length}か所）`
            : `全${entries.length}か所の引用箇所を表示`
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
        <span className="bib-backlink-arrow" aria-hidden="true">
          ↑
        </span>
        <span>{entries.length}か所</span>
        <span className="bib-backlink-caret" aria-hidden="true">
          {isExpanded ? '▴' : '▾'}
        </span>
      </button>

      {originEntry && originLetter && originFullLabel && (
        <a
          href={buildCitationRelativeHref(originEntry.pageId, originEntry.id)}
          className="bib-backlink-origin is-origin"
          data-bib-backlink={bibId}
          data-bib-backlink-letter={originLetter}
          data-citation-target={originEntry.id}
          data-bib-origin="true"
          aria-current="location"
          title={`${originLetter}: 元の引用箇所（${originFullLabel}）へ戻る`}
          aria-label={`元の引用箇所へ戻る（${originLetter}）：${originFullLabel}`}
          onClick={(e) => {
            if (!isPlainNavigationClick(e)) return;
            e.preventDefault();
            ctx.onJumpToCitation(originEntry, bibKey, e.detail === 0);
          }}
        >
          <span aria-hidden="true">↩</span>
          <span>元の箇所</span>
        </a>
      )}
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

      const availableHeight = Math.max(64, safeBottom - safeTop);
      const minVisibleHeight = Math.min(rect.height, availableHeight, 140);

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

  const groups = useMemo<ChapterCitationGroup[]>(() => {
    if (!entries || entries.length === 0) {
      return [];
    }
    const grouped: ChapterCitationGroup[] = [];

    entries.forEach((entry, idx) => {
      const letter = formatBacklinkIndexLabel(idx);
      const isOrigin =
        Boolean(ctx?.activeOrigin) &&
        ctx?.activeOrigin?.bibId === bibId &&
        ctx?.activeOrigin?.citationId === entry.id;
      const item: IndexedCitationItem = { entry, letter, isOrigin };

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

    return grouped;
  }, [bibId, ctx?.activeOrigin, entries]);

  if (!ctx || !entries || entries.length <= 1) return null;

  const headingLabel = bibKey ? `${bibKey} の引用箇所一覧` : '引用箇所一覧';

  const renderCitationLink = ({ entry, letter, isOrigin }: IndexedCitationItem) => {
    const fullLabel = formatCitationFullLocation(entry);
    const shortLoc = formatCitationShortLocation(entry);
    return (
      <a
        key={entry.id}
        href={buildCitationRelativeHref(entry.pageId, entry.id)}
        className={`bib-backlinks-link${isOrigin ? ' is-origin' : ''}`}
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
        <span className="bib-backlinks-link-letter">{letter}</span>
        {shortLoc && <span className="bib-backlinks-link-loc">{shortLoc}</span>}
      </a>
    );
  };

  return (
    <div
      ref={panelRef}
      id={panelId}
      className="bib-backlinks-panel"
      role="region"
      aria-label={`${headingLabel}（全${entries.length}か所）`}
      data-bib-backlinks-panel={bibId}
      onKeyDown={handlePanelKeyDown}
    >
      <div className="bib-backlinks-panel-body">
        {groups.map((group, gIdx) => {
          const [firstItem, ...restItems] = group.items;
          return (
            <Fragment key={`${group.pageId}-${gIdx}`}>
              {gIdx > 0 && ' '}
              <span className="bib-backlinks-group">
                <span className="bib-backlinks-group-lead">
                  <span className="bib-backlinks-group-chapter">{group.pageLabel}</span>
                  {firstItem && renderCitationLink(firstItem)}
                </span>
                {restItems.map((item) => (
                  <Fragment key={item.entry.id}>
                    {' '}
                    {renderCitationLink(item)}
                  </Fragment>
                ))}
              </span>
            </Fragment>
          );
        })}
      </div>
      <button
        type="button"
        className="bib-backlinks-panel-close"
        onClick={handleCloseWithFocusRestore}
        title="引用箇所一覧を閉じる"
        aria-label="引用箇所一覧を閉じる"
      >
        ×
      </button>
    </div>
  );
}
