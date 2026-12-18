import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type ReactNode
} from 'react';
import { RESULTS } from 'virtual:theorem-guide';
import { BOOK_PAGE_MAP } from '../data/bookCatalog';
import {
  GUIDE_FIELDS,
  type GuideEntry,
  type GuideField
} from '../data/theoremGuide';
import type { TheoremGuideProps } from '../types/content';
import { isPublicStatus } from '../utils/pageStatus';
import {
  buildItemRelativeHref,
  clearShareQueryParams,
  isPlainNavigationClick
} from '../utils/shareLink';
import {
  TheoremBoardModal,
  type BoardCloseResult,
  type BoardMode
} from './TheoremBoardModal';
import {
  EdgeLineGlyph,
  InlineMathText,
  prefersReducedMotion
} from './TheoremBoardPrimitives';
import { TheoremOverview } from './TheoremOverview';
import { READING_PATH_TARGET_ID } from './TheoremReadingPath';
import { TheoremTopicMap } from './TheoremTopicMap';
import {
  buildGuideGraph,
  getEntryKind,
  getEntryPageLabel,
  getRoleDisplayLabel,
  GUIDE_FIELD_KEYS,
  isDefEntry,
  isTheoremEntry,
  LINK_KIND_META,
  LINK_KIND_ORDER,
  loadSavedIndexState,
  loadSavedMapState,
  persistIndexState,
  persistMapState,
  searchGuideEntries,
  type ResolvedGuideEdge
} from './theoremGuideModel';
import './TheoremGuide.css';

const GRAPH = buildGuideGraph(RESULTS);
const IS_PREFACE_PUBLIC = Boolean(
  BOOK_PAGE_MAP.preface && isPublicStatus(BOOK_PAGE_MAP.preface.status)
);
const INITIAL_SEARCH_VISIBLE_LIMIT = 20;
const MAX_HISTORY_LENGTH = 40;

const DEF_SHORT_LABELS: Readonly<Record<string, string>> = {
  'def-17-3': 'RH',
  'def-50-1': 'ディリクレGRH'
};

function toPlainTitle(raw: string): string {
  return raw
    .replace(/\\Theta\b/g, 'Θ')
    .replace(/\$([^$]+)\$/g, '$1')
    .replace(/[{}]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function getDefShortTitle(entry: GuideEntry): string {
  return DEF_SHORT_LABELS[entry.id] ?? (entry.short || toPlainTitle(entry.title));
}

function BoardExpandIcon() {
  return (
    <svg
      className="tg-board-icon"
      viewBox="0 0 16 16"
      width="15"
      height="15"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M6 2.5H2.5V6M10 2.5H13.5V6M13.5 10V13.5H10M6 13.5H2.5V10"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BoardExpandAllIcon() {
  return (
    <svg
      className="tg-board-icon"
      viewBox="0 0 16 16"
      width="15"
      height="15"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="8" cy="3.5" r="2.1" fill="currentColor" />
      <circle cx="3" cy="12.2" r="1.4" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="8" cy="12.5" r="1.4" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="13" cy="12.2" r="1.4" stroke="currentColor" strokeWidth="1.3" />
      <path
        d="M4 10.4L6.9 5.3M8 10.5V5.6M12 10.4L9.1 5.3"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ReadingPathIcon() {
  return (
    <svg
      className="tg-path-icon"
      viewBox="0 0 16 16"
      width="15"
      height="15"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="4.5" cy="3.5" r="2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="11.5" cy="12.5" r="2" fill="currentColor" />
      <path
        d="M4.5 5.5v2.2c0 1.3 1 2.3 2.3 2.3h2.4c1.3 0 2.3 1 2.3 2.3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface GuideLinkProps {
  targetPageId: string;
  anchorId?: string;
  recordReturn: boolean;
  targetDesc?: string;
  className?: string;
  ariaLabel?: string;
  title?: string;
  onNavigatePage: TheoremGuideProps['onNavigatePage'];
  children: ReactNode;
}

function GuideLink({
  targetPageId,
  anchorId,
  recordReturn,
  targetDesc,
  className,
  ariaLabel,
  title,
  onNavigatePage,
  children
}: GuideLinkProps) {
  const href = buildItemRelativeHref(targetPageId, anchorId);

  const handleClick = (e: ReactMouseEvent<HTMLAnchorElement>) => {
    if (!isPlainNavigationClick(e)) {
      return;
    }
    e.preventDefault();
    onNavigatePage(targetPageId, anchorId, recordReturn, targetDesc);
  };

  return (
    <a
      href={href}
      className={className}
      aria-label={ariaLabel}
      title={title}
      onClick={handleClick}
    >
      {children}
    </a>
  );
}

function getHeaderScrollOffset(): number {
  const headerEl = document.querySelector<HTMLElement>('.site-header');
  const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 56;
  return Math.round(headerHeight) + 20;
}

function scrollElementIntoSafeView(el: HTMLElement, forceAlignTop = false): void {
  const rect = el.getBoundingClientRect();
  const offset = getHeaderScrollOffset();
  const isAbove = rect.top < offset;
  const isBelow = rect.top > window.innerHeight - Math.min(180, window.innerHeight * 0.35);

  if (forceAlignTop || isAbove || isBelow) {
    const targetTop = Math.max(0, Math.round(window.scrollY + rect.top - offset));
    if (prefersReducedMotion()) {
      const root = document.documentElement;
      const prevBehavior = root.style.scrollBehavior;
      root.style.scrollBehavior = 'auto';
      try {
        window.scrollTo({
          top: targetTop,
          behavior: 'instant' as ScrollBehavior
        });
      } catch {
        window.scrollTo(window.scrollX, targetTop);
      } finally {
        root.style.scrollBehavior = prevBehavior;
      }
      return;
    }
    window.scrollTo({
      top: targetTop,
      behavior: 'smooth'
    });
  }
}

function EdgeNodeCard({
  edge,
  direction,
  onSelectTarget
}: {
  edge: ResolvedGuideEdge;
  direction: 'incoming' | 'outgoing';
  onSelectTarget: (targetId: string) => void;
}) {
  const peer = direction === 'incoming' ? edge.from : edge.to;
  const kindMeta = LINK_KIND_META[edge.kind];
  const roleLabel = getRoleDisplayLabel(peer);
  const showRoleHint = isDefEntry(peer) || peer.role !== 'book';

  const connector = (
    <div className={`tg-edge-connector is-${direction} is-kind-${edge.kind}`}>
      <div className="tg-edge-connector-line">
        <EdgeLineGlyph kind={edge.kind} orientation="vertical" />
        <span className={`tg-kind-tag is-kind-${edge.kind}`}>{kindMeta.label}</span>
      </div>
      <p className="tg-edge-why">{edge.why}</p>
    </div>
  );

  const nodeButton = (
    <button
      type="button"
      className={`tg-edge-node-btn is-kind-${edge.kind}`}
      onClick={() => onSelectTarget(peer.id)}
    >
      <span className="tg-edge-node-meta">
        <span className="tg-entry-label">{peer.label}</span>
        <span className="tg-meta-chip">{GUIDE_FIELDS[peer.field]}</span>
        {showRoleHint && <span className="tg-meta-chip is-role">{roleLabel}</span>}
      </span>
      <span className="tg-edge-node-title">
        <InlineMathText text={peer.title} />
      </span>
    </button>
  );

  return (
    <li className={`tg-edge-card is-${direction} is-kind-${edge.kind}`}>
      {direction === 'outgoing' ? (
        <>
          {nodeButton}
          {connector}
        </>
      ) : (
        <>
          {connector}
          {nodeButton}
        </>
      )}
    </li>
  );
}

// ============================================================================
// 定理のつながり（俯瞰図＋前後関係）
// ============================================================================

interface MapViewState {
  selectedId: string | undefined;
  history: string[];
  query: string;
  showAllSearchResults: boolean;
  anchoredItemId: string | undefined;
}

function pushUniqueHistory(
  history: readonly string[],
  prevId: string | undefined,
  nextId: string
): string[] {
  if (!prevId || prevId === nextId || !GRAPH.byId.has(prevId)) {
    return [...history];
  }
  if (history[history.length - 1] === prevId) {
    return [...history];
  }
  return [...history.slice(-(MAX_HISTORY_LENGTH - 1)), prevId];
}

function applyMapInitialItem(
  base: MapViewState,
  targetId: string,
  recordPrevious: boolean
): MapViewState {
  if (!GRAPH.byId.has(targetId)) {
    return base;
  }
  return {
    ...base,
    selectedId: targetId,
    history: recordPrevious
      ? pushUniqueHistory(base.history, base.selectedId, targetId)
      : base.history,
    anchoredItemId: targetId
  };
}

function createInitialMapState(initialItemId?: string): MapViewState {
  const saved = loadSavedMapState();
  const base: MapViewState = saved
    ? {
        selectedId:
          saved.selectedId && GRAPH.byId.has(saved.selectedId)
            ? saved.selectedId
            : GRAPH.defaultMapId,
        history: saved.history.filter((id) => GRAPH.byId.has(id)),
        query: saved.query,
        showAllSearchResults: saved.showAllSearchResults,
        anchoredItemId: undefined
      }
    : {
        selectedId: GRAPH.defaultMapId,
        history: [],
        query: '',
        showAllSearchResults: false,
        anchoredItemId: undefined
      };

  if (initialItemId && GRAPH.byId.has(initialItemId)) {
    return applyMapInitialItem(base, initialItemId, Boolean(saved));
  }
  return base;
}

interface BoardSessionState {
  initialMode: BoardMode;
  initialItemId?: string;
}

type InlineMapView = 'topics' | 'overview';

let savedInlineMapView: InlineMapView = 'topics';
let savedTopicExpandedIds: string[] = [];

function TheoremMapView({
  initialItemId,
  onNavigatePage
}: Pick<TheoremGuideProps, 'initialItemId' | 'onNavigatePage'>) {
  const [state, setState] = useState<MapViewState>(() => createInitialMapState(initialItemId));
  const [mapView, setMapView] = useState<InlineMapView>(() => savedInlineMapView);
  const [topicExpandedIds, setTopicExpandedIds] = useState<ReadonlySet<string>>(
    () => new Set(savedTopicExpandedIds)
  );
  const [boardSession, setBoardSession] = useState<BoardSessionState | null>(null);
  const [focusSync, setFocusSync] = useState<{ token: number; forceAlignTop: boolean }>({
    token: 0,
    forceAlignTop: false
  });

  const overviewSectionRef = useRef<HTMLElement>(null);
  const overviewHeadingRef = useRef<HTMLHeadingElement>(null);
  const topicsSwitchBtnRef = useRef<HTMLButtonElement>(null);
  const topicResetBtnRef = useRef<HTMLButtonElement>(null);
  const searchSectionRef = useRef<HTMLElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const detailCardRef = useRef<HTMLElement>(null);
  const incomingTierRef = useRef<HTMLDivElement>(null);
  const outgoingTierRef = useRef<HTMLDivElement>(null);
  const prevInitialItemIdRef = useRef<string | undefined>(initialItemId);
  const boardTriggerRef = useRef<HTMLElement | null>(null);
  const boardSavedScrollRef = useRef<{ x: number; y: number } | null>(null);
  const pendingBoardCloseRef = useRef<BoardCloseResult | null>(null);

  const searchInputId = useId();
  const overviewHeadingId = useId();
  const searchHeadingId = useId();
  const localHeadingId = useId();

  useEffect(() => {
    persistMapState({
      selectedId: state.selectedId,
      history: state.history,
      query: state.query,
      showAllSearchResults: state.showAllSearchResults
    });
  }, [state.selectedId, state.history, state.query, state.showAllSearchResults]);

  useEffect(() => {
    savedInlineMapView = mapView;
  }, [mapView]);

  useEffect(() => {
    savedTopicExpandedIds = Array.from(topicExpandedIds);
  }, [topicExpandedIds]);

  useEffect(() => {
    if (initialItemId === prevInitialItemIdRef.current) return;
    prevInitialItemIdRef.current = initialItemId;
    if (initialItemId && GRAPH.byId.has(initialItemId)) {
      pendingBoardCloseRef.current = null;
      boardTriggerRef.current = null;
      boardSavedScrollRef.current = null;
      setBoardSession(null);
      setState((prev) => applyMapInitialItem(prev, initialItemId, true));
    }
  }, [initialItemId]);

  useEffect(() => {
    if (focusSync.token === 0) return;
    const el = detailCardRef.current;
    if (!el) return;
    scrollElementIntoSafeView(el, focusSync.forceAlignTop);
    el.focus({ preventScroll: true });
  }, [focusSync]);

  const selectTheorem = useCallback(
    (nextId: string, options: { recordHistory: boolean; forceAlignTop?: boolean }) => {
      if (!GRAPH.byId.has(nextId)) return;
      clearShareQueryParams();
      setState((prev) => ({
        ...prev,
        selectedId: nextId,
        history: options.recordHistory
          ? pushUniqueHistory(prev.history, prev.selectedId, nextId)
          : prev.history,
        anchoredItemId: undefined
      }));
      setFocusSync((prev) => ({
        token: prev.token + 1,
        forceAlignTop: Boolean(options.forceAlignTop)
      }));
    },
    []
  );

  const handleSelectFromOverview = useCallback(
    (id: string) => {
      selectTheorem(id, { recordHistory: true });
    },
    [selectTheorem]
  );

  const handleSelectFromEdge = useCallback(
    (id: string) => {
      selectTheorem(id, { recordHistory: true });
    },
    [selectTheorem]
  );

  const handleSelectFromSearch = useCallback(
    (id: string) => {
      selectTheorem(id, { recordHistory: true, forceAlignTop: true });
    },
    [selectTheorem]
  );

  const handleStepBack = useCallback(() => {
    clearShareQueryParams();
    setState((prev) => {
      if (prev.history.length === 0) return prev;
      const nextHistory = prev.history.slice(0, -1);
      const targetId = prev.history[prev.history.length - 1];
      if (!targetId || !GRAPH.byId.has(targetId)) {
        return { ...prev, history: nextHistory };
      }
      return {
        ...prev,
        selectedId: targetId,
        history: nextHistory,
        anchoredItemId: undefined
      };
    });
    setFocusSync((prev) => ({
      token: prev.token + 1,
      forceAlignTop: false
    }));
  }, []);

  const handleToggleTopic = useCallback((id: string) => {
    setTopicExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const handleResetTopics = useCallback(() => {
    setTopicExpandedIds((prev) => (prev.size === 0 ? prev : new Set()));
  }, []);

  const handleResetTopicsFromBar = useCallback(() => {
    const wasResetFocused = document.activeElement === topicResetBtnRef.current;
    handleResetTopics();
    if (wasResetFocused) {
      topicsSwitchBtnRef.current?.focus({ preventScroll: true });
    }
  }, [handleResetTopics]);

  const handleJumpToOverview = useCallback(() => {
    clearShareQueryParams();
    setState((prev) =>
      prev.anchoredItemId ? { ...prev, anchoredItemId: undefined } : prev
    );
    const overviewEl = overviewSectionRef.current;
    if (!overviewEl) return;
    if (state.selectedId) {
      const escaped =
        typeof CSS !== 'undefined' && typeof CSS.escape === 'function'
          ? CSS.escape(state.selectedId)
          : state.selectedId.replace(/["\\]/g, '\\$&');
      const activeNode = overviewEl.querySelector<HTMLElement>(
        `[data-topic-entry="${escaped}"], [data-guide-node="${escaped}"]`
      );
      if (activeNode && typeof activeNode.focus === 'function') {
        const isFocusable =
          activeNode.tabIndex >= 0 ||
          activeNode.matches('button:not([disabled]), a[href], [tabindex]');
        if (isFocusable) {
          const overviewTop = overviewEl.getBoundingClientRect().top;
          const nodeTop = activeNode.getBoundingClientRect().top;
          const scrollTarget =
            nodeTop - overviewTop > Math.max(240, window.innerHeight * 0.45)
              ? activeNode
              : overviewEl;
          scrollElementIntoSafeView(scrollTarget, true);
          activeNode.focus({ preventScroll: true });
          return;
        }
      }
    }
    scrollElementIntoSafeView(overviewEl, true);
    overviewHeadingRef.current?.focus({ preventScroll: true });
  }, [state.selectedId]);

  const handleJumpToSearch = useCallback(() => {
    const target = searchSectionRef.current ?? searchInputRef.current;
    if (target) {
      scrollElementIntoSafeView(target, true);
    }
    searchInputRef.current?.focus({ preventScroll: true });
  }, []);

  const handleJumpToTier = useCallback((tier: 'incoming' | 'outgoing') => {
    const target = tier === 'incoming' ? incomingTierRef.current : outgoingTierRef.current;
    if (!target) return;
    scrollElementIntoSafeView(target, true);
    target.focus({ preventScroll: true });
  }, []);

  const handleQueryChange = useCallback((nextQuery: string) => {
    setState((prev) => ({
      ...prev,
      query: nextQuery,
      showAllSearchResults: false
    }));
  }, []);

  const handleClearQuery = useCallback(() => {
    handleQueryChange('');
    searchInputRef.current?.focus();
  }, [handleQueryChange]);

  const handleShowAllSearchResults = useCallback(() => {
    setState((prev) => ({ ...prev, showAllSearchResults: true }));
  }, []);

  const handleOpenBoard = useCallback(
    (initialMode: BoardMode, itemId?: string, triggerEl?: HTMLElement | null) => {
      boardTriggerRef.current =
        triggerEl ??
        (document.activeElement instanceof HTMLElement ? document.activeElement : null);
      boardSavedScrollRef.current = { x: window.scrollX, y: window.scrollY };
      pendingBoardCloseRef.current = null;
      setBoardSession({ initialMode, initialItemId: itemId });
    },
    []
  );

  const handleCloseBoard = useCallback((result: BoardCloseResult) => {
    pendingBoardCloseRef.current = result;
    setBoardSession(null);
  }, []);

  useEffect(() => {
    if (boardSession !== null) return;
    const pending = pendingBoardCloseRef.current;
    if (!pending) return;
    pendingBoardCloseRef.current = null;

    const rafId = window.requestAnimationFrame(() => {
      if (pending.kind === 'inspect' && GRAPH.byId.has(pending.itemId)) {
        boardTriggerRef.current = null;
        boardSavedScrollRef.current = null;
        selectTheorem(pending.itemId, { recordHistory: true, forceAlignTop: true });
        return;
      }

      const savedScroll = boardSavedScrollRef.current;
      boardSavedScrollRef.current = null;
      if (
        savedScroll &&
        (Math.abs(window.scrollX - savedScroll.x) > 2 ||
          Math.abs(window.scrollY - savedScroll.y) > 2)
      ) {
        try {
          window.scrollTo({
            left: savedScroll.x,
            top: savedScroll.y,
            behavior: 'instant' as ScrollBehavior
          });
        } catch {
          window.scrollTo(savedScroll.x, savedScroll.y);
        }
      }

      const triggerEl = boardTriggerRef.current;
      boardTriggerRef.current = null;
      if (triggerEl && triggerEl.isConnected) {
        triggerEl.focus({ preventScroll: true });
      }
    });

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [boardSession, selectTheorem]);

  const trimmedQuery = state.query.trim();
  const isSearching = trimmedQuery.length > 0;

  const searchResults = useMemo(
    () => (isSearching ? searchGuideEntries(GRAPH, trimmedQuery, { includeDefs: true }) : []),
    [isSearching, trimmedQuery]
  );

  const visibleSearchResults = state.showAllSearchResults
    ? searchResults
    : searchResults.slice(0, INITIAL_SEARCH_VISIBLE_LIMIT);

  const selectedEntry = state.selectedId ? GRAPH.byId.get(state.selectedId) : undefined;
  const incomingEdges = selectedEntry ? (GRAPH.incomingById.get(selectedEntry.id) ?? []) : [];
  const outgoingEdges = selectedEntry ? (GRAPH.outgoingById.get(selectedEntry.id) ?? []) : [];
  const prevHistoryId =
    state.history.length > 0 ? state.history[state.history.length - 1] : undefined;
  const prevHistoryEntry = prevHistoryId ? GRAPH.byId.get(prevHistoryId) : undefined;
  const selectedPageLabel = selectedEntry ? getEntryPageLabel(selectedEntry.pageId) : '';

  if (GRAPH.allEntries.length === 0) {
    return (
      <div className="theorem-guide theorem-guide--map">
        <p className="tg-empty-notice">現在公開中の定理データはありません。</p>
      </div>
    );
  }

  return (
    <div className="theorem-guide theorem-guide--map">
      <div className="tg-intro tg-intro--map">
        <div className="tg-map-head-row">
          <p className="tg-intro-text">
            {mapView === 'topics'
              ? '＋で開き、定理を選ぶと前後をたどれる。'
              : '図の定理を選ぶと、その前後をたどれる。'}
          </p>
          <div className="tg-intro-links">
            {IS_PREFACE_PUBLIC && (
              <GuideLink
                targetPageId="preface"
                recordReturn={false}
                className="tg-inline-action is-primary"
                onNavigatePage={onNavigatePage}
              >
                第1章へ →
              </GuideLink>
            )}
            <GuideLink
              targetPageId="theorem-index"
              recordReturn={false}
              className="tg-inline-action"
              onNavigatePage={onNavigatePage}
            >
              索引へ
            </GuideLink>
            <button type="button" className="tg-inline-action" onClick={handleJumpToSearch}>
              定理を探す
            </button>
          </div>
        </div>

        <div className="tg-map-toolbar">
          <div className="tg-map-toolbar-primary">
            <div className="tg-map-view-group" role="group" aria-label="図の見せ方">
              <button
                ref={topicsSwitchBtnRef}
                type="button"
                className={`tg-map-view-btn${mapView === 'topics' ? ' is-active' : ''}`}
                aria-pressed={mapView === 'topics'}
                onClick={() => setMapView('topics')}
              >
                まとまり
              </button>
              <button
                type="button"
                className={`tg-map-view-btn${mapView === 'overview' ? ' is-active' : ''}`}
                aria-pressed={mapView === 'overview'}
                onClick={() => setMapView('overview')}
              >
                要点図
              </button>
            </div>
            {mapView === 'topics' && topicExpandedIds.size > 0 && (
              <button
                ref={topicResetBtnRef}
                type="button"
                className="tg-text-btn tg-map-reset-btn"
                onClick={handleResetTopicsFromBar}
              >
                まとめて閉じる
              </button>
            )}
          </div>

          <div className="tg-map-board-actions">
            <button
              type="button"
              className="tg-inline-action is-board"
              aria-label={
                mapView === 'topics'
                  ? 'まとまり図を画面いっぱいに広げて拡大・移動する'
                  : '要点図を画面いっぱいに広げて拡大・移動する'
              }
              onClick={(e) => handleOpenBoard(mapView, selectedEntry?.id, e.currentTarget)}
            >
              <BoardExpandIcon />
              <span className="tg-board-label-full">図を拡大・移動</span>
              <span className="tg-board-label-short" aria-hidden="true">
                全画面
              </span>
            </button>
            <button
              type="button"
              className="tg-inline-action is-board is-board-all"
              aria-label={`全${GRAPH.allEntries.length}項目を1枚の広い図にすべて展開して見る`}
              onClick={(e) => handleOpenBoard('all', undefined, e.currentTarget)}
            >
              <BoardExpandAllIcon />
              <span>すべて展開</span>
            </button>
          </div>
        </div>
      </div>

      <section
        ref={overviewSectionRef}
        className="tg-section tg-overview-section"
        aria-labelledby={overviewHeadingId}
      >
        <h2
          id={overviewHeadingId}
          ref={overviewHeadingRef}
          tabIndex={-1}
          className="tg-sr-only"
        >
          全体の見取り図
        </h2>
        <div className="tg-overview-frame">
          {mapView === 'topics' ? (
            <TheoremTopicMap
              graph={GRAPH}
              expandedIds={topicExpandedIds}
              onToggle={handleToggleTopic}
              onSelect={handleSelectFromOverview}
              activeId={selectedEntry?.id}
            />
          ) : (
            <TheoremOverview
              selectedId={selectedEntry?.id}
              onSelect={handleSelectFromOverview}
            />
          )}
        </div>
      </section>

      <section
        ref={searchSectionRef}
        className="tg-section tg-search-section"
        aria-labelledby={searchHeadingId}
      >
        <div className="tg-section-head">
          <h2 id={searchHeadingId} className="tg-section-title">
            定理を探す
          </h2>
          <span className="tg-section-note">全{GRAPH.allEntries.length}件から検索</span>
        </div>
        <div className="tg-search-bar">
          <label htmlFor={searchInputId} className="tg-sr-only">
            番号・名称・別名・分野で定理を検索
          </label>
          <input
            ref={searchInputRef}
            id={searchInputId}
            type="search"
            className="tg-search-input"
            value={state.query}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder="例：31.1、オイラー積、RH"
            autoComplete="off"
            spellCheck={false}
          />
          {isSearching && (
            <button type="button" className="tg-tool-btn" onClick={handleClearQuery}>
              解除
            </button>
          )}
        </div>

        {isSearching && (
          <div className="tg-search-results-area" aria-live="polite">
            {searchResults.length === 0 ? (
              <div className="tg-empty-box">
                <p className="tg-empty-notice">
                  「{trimmedQuery}」に該当する項目はありません。
                </p>
              </div>
            ) : (
              <>
                <p className="tg-search-count">
                  {searchResults.length}件該当（選ぶと下の関係図に表示します）
                </p>
                <ul className="tg-search-list">
                  {visibleSearchResults.map((entry) => {
                    const isCurrent = selectedEntry?.id === entry.id;
                    return (
                      <li key={entry.id} className="tg-search-item">
                        <button
                          type="button"
                          className={`tg-search-result-btn${isCurrent ? ' is-selected' : ''}`}
                          aria-pressed={isCurrent}
                          onClick={() => handleSelectFromSearch(entry.id)}
                        >
                          <span className="tg-search-result-top">
                            <span className="tg-entry-label">{entry.label}</span>
                            <span className="tg-search-result-title">
                              <InlineMathText text={entry.title} />
                            </span>
                          </span>
                          <span className="tg-search-result-sub">
                            <span className="tg-meta-chip">{GUIDE_FIELDS[entry.field]}</span>
                            <span className="tg-meta-chip is-role">
                              {getRoleDisplayLabel(entry)}
                            </span>
                            <span className="tg-search-result-short">{entry.short}</span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
                {searchResults.length > INITIAL_SEARCH_VISIBLE_LIMIT &&
                  !state.showAllSearchResults && (
                    <button
                      type="button"
                      className="tg-tool-btn tg-show-more-btn"
                      onClick={handleShowAllSearchResults}
                    >
                      残り{searchResults.length - INITIAL_SEARCH_VISIBLE_LIMIT}件を表示
                    </button>
                  )}
              </>
            )}
          </div>
        )}
      </section>

      {selectedEntry && (
        <section className="tg-section tg-local-section" aria-labelledby={localHeadingId}>
          <div className="tg-section-head">
            <h2 id={localHeadingId} className="tg-section-title">
              選んだ定理のつながり
            </h2>
            <p className="tg-section-note">
              下から上へ読みます。手がかりが下、その先の展開が上です。
            </p>
          </div>

          <div className="tg-legend" aria-label="関係の線種と意味">
            <span className="tg-legend-caption">線種：</span>
            {LINK_KIND_ORDER.map((kind) => (
              <span key={kind} className={`tg-legend-item is-kind-${kind}`}>
                <EdgeLineGlyph kind={kind} orientation="horizontal" />
                <span>{LINK_KIND_META[kind].label}</span>
              </span>
            ))}
          </div>

          <div className="tg-diagram">
            <div ref={outgoingTierRef} tabIndex={-1} className="tg-tier tg-tier--outgoing">
              <div className="tg-tier-header">
                <span className="tg-tier-label">次の結果・展開</span>
                <span className="tg-tier-count">{outgoingEdges.length}件</span>
              </div>
              {outgoingEdges.length === 0 ? (
                <p className="tg-tier-empty">
                  この図で選んだ次の結果・展開はありません。
                </p>
              ) : (
                <ul
                  className={`tg-edge-grid${outgoingEdges.length === 1 ? ' is-single' : ''}`}
                >
                  {outgoingEdges.map((edge, idx) => (
                    <EdgeNodeCard
                      key={`out-${edge.to.id}-${edge.kind}-${idx}`}
                      edge={edge}
                      direction="outgoing"
                      onSelectTarget={handleSelectFromEdge}
                    />
                  ))}
                </ul>
              )}
            </div>

            <div className="tg-spine" aria-hidden="true">
              <span className="tg-spine-line" />
            </div>

            <article
              ref={detailCardRef}
              id={state.anchoredItemId === selectedEntry.id ? selectedEntry.id : undefined}
              tabIndex={-1}
              className={`tg-center-card is-entry-${getEntryKind(selectedEntry.id)}`}
              aria-label={`選択中の項目：${selectedEntry.label}`}
            >
              <div className="tg-center-toolbar">
                <button
                  type="button"
                  className="tg-tool-btn"
                  onClick={handleJumpToOverview}
                >
                  ↑ 全体図へ
                </button>
                <button
                  type="button"
                  className="tg-tool-btn"
                  disabled={!prevHistoryEntry}
                  aria-label={
                    prevHistoryEntry
                      ? `前の選択へ（${prevHistoryEntry.label}）`
                      : '前の選択へ'
                  }
                  title={prevHistoryEntry ? `前の選択：${prevHistoryEntry.label}` : undefined}
                  onClick={handleStepBack}
                >
                  ← 前の選択へ
                </button>
                <button
                  type="button"
                  className="tg-tool-btn is-board"
                  aria-label={`${selectedEntry.label}の前後のつながりを広い図で拡大・移動して見る`}
                  onClick={(e) => handleOpenBoard('item', selectedEntry.id, e.currentTarget)}
                >
                  <BoardExpandIcon />
                  <span>この前後の図を拡大</span>
                </button>
              </div>

              <div className="tg-center-meta">
                <span className="tg-center-label">{selectedEntry.label}</span>
                <span className="tg-meta-chip is-role">
                  {getRoleDisplayLabel(selectedEntry)}
                </span>
                <span className="tg-meta-chip">{GUIDE_FIELDS[selectedEntry.field]}</span>
                {selectedPageLabel && (
                  <span className="tg-meta-chip is-chapter">{selectedPageLabel}</span>
                )}
              </div>

              <h3 className="tg-center-title">
                <InlineMathText text={selectedEntry.title} />
              </h3>

              <p className="tg-center-summary">{selectedEntry.summary}</p>

              <div className="tg-center-actions">
                <GuideLink
                  targetPageId={selectedEntry.pageId}
                  anchorId={selectedEntry.id}
                  recordReturn
                  targetDesc={selectedEntry.label}
                  ariaLabel={`${selectedEntry.label}の本文を読む${
                    selectedPageLabel ? `（${selectedPageLabel}）` : ''
                  }`}
                  className="tg-inline-action is-primary"
                  onNavigatePage={onNavigatePage}
                >
                  本文を読む →
                </GuideLink>
                {selectedEntry.id !== READING_PATH_TARGET_ID &&
                  GRAPH.byId.has(READING_PATH_TARGET_ID) && (
                    <button
                      type="button"
                      className="tg-inline-action is-path"
                      aria-label={`${selectedEntry.label}からリーマン予想までの読み進め方の道順を広い図で見る`}
                      onClick={(e) => handleOpenBoard('path', selectedEntry.id, e.currentTarget)}
                    >
                      <ReadingPathIcon />
                      <span className="tg-path-label-full">リーマン予想までの道順</span>
                      <span className="tg-path-label-short" aria-hidden="true">
                        予想までの道順
                      </span>
                    </button>
                  )}
                {!isDefEntry(selectedEntry) && (
                  <GuideLink
                    targetPageId="theorem-index"
                    anchorId={selectedEntry.id}
                    recordReturn
                    targetDesc={selectedEntry.label}
                    ariaLabel={`${selectedEntry.label}を分野別の定理索引で見る`}
                    className="tg-inline-action"
                    onNavigatePage={onNavigatePage}
                  >
                    索引で見る
                  </GuideLink>
                )}
              </div>

              <div className="tg-center-tier-nav" aria-label="前後のつながりへの移動">
                <button
                  type="button"
                  className="tg-tier-jump"
                  disabled={outgoingEdges.length === 0}
                  aria-label={`上にある次の結果・展開（${outgoingEdges.length}件）へ移動`}
                  onClick={() => handleJumpToTier('outgoing')}
                >
                  ↑ その先 {outgoingEdges.length}件
                </button>
                <button
                  type="button"
                  className="tg-tier-jump"
                  disabled={incomingEdges.length === 0}
                  aria-label={`下にある元の結果・手がかり（${incomingEdges.length}件）へ移動`}
                  onClick={() => handleJumpToTier('incoming')}
                >
                  ↓ 手がかり {incomingEdges.length}件
                </button>
              </div>
            </article>

            <div className="tg-spine" aria-hidden="true">
              <span className="tg-spine-line" />
            </div>

            <div ref={incomingTierRef} tabIndex={-1} className="tg-tier tg-tier--incoming">
              <div className="tg-tier-header">
                <span className="tg-tier-label">元の結果・手がかり</span>
                <span className="tg-tier-count">{incomingEdges.length}件</span>
              </div>
              {incomingEdges.length === 0 ? (
                <p className="tg-tier-empty">
                  この図で選んだ元の結果・手がかりはありません。
                </p>
              ) : (
                <ul
                  className={`tg-edge-grid${incomingEdges.length === 1 ? ' is-single' : ''}`}
                >
                  {incomingEdges.map((edge, idx) => (
                    <EdgeNodeCard
                      key={`in-${edge.from.id}-${edge.kind}-${idx}`}
                      edge={edge}
                      direction="incoming"
                      onSelectTarget={handleSelectFromEdge}
                    />
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>
      )}
      {boardSession && (
        <TheoremBoardModal
          graph={GRAPH}
          initialMode={boardSession.initialMode}
          initialItemId={boardSession.initialItemId}
          topicExpandedIds={topicExpandedIds}
          onToggleTopic={handleToggleTopic}
          onResetTopics={handleResetTopics}
          onClose={handleCloseBoard}
        />
      )}
    </div>
  );
}

// ============================================================================
// 分野別の定理索引
// ============================================================================

interface IndexViewState {
  query: string;
  userIncludeSubTypes: boolean;
  userOpenFields: GuideField[];
  searchCollapsedFields: GuideField[];
  anchoredItemId: string | undefined;
}

function applyIndexInitialItem(base: IndexViewState, targetId: string): IndexViewState {
  const target = GRAPH.byId.get(targetId);
  if (!target) {
    return base;
  }

  if (isDefEntry(target)) {
    return {
      ...base,
      anchoredItemId: target.id
    };
  }

  const trimmedQuery = base.query.trim();
  if (trimmedQuery.length > 0) {
    const matches = searchGuideEntries(GRAPH, trimmedQuery, { includeDefs: false });
    if (matches.some((entry) => entry.id === target.id)) {
      return {
        ...base,
        searchCollapsedFields: base.searchCollapsedFields.filter((f) => f !== target.field),
        anchoredItemId: target.id
      };
    }
  }

  const nextOpenFields = base.userOpenFields.includes(target.field)
    ? [...base.userOpenFields]
    : [...base.userOpenFields, target.field];

  return {
    query: '',
    userIncludeSubTypes: !isTheoremEntry(target) ? true : base.userIncludeSubTypes,
    userOpenFields: nextOpenFields,
    searchCollapsedFields: [],
    anchoredItemId: target.id
  };
}

function createInitialIndexState(initialItemId?: string): IndexViewState {
  const saved = loadSavedIndexState();
  const base: IndexViewState = saved
    ? {
        query: saved.query,
        userIncludeSubTypes: saved.userIncludeSubTypes,
        userOpenFields: [...saved.userOpenFields],
        searchCollapsedFields: [...saved.searchCollapsedFields],
        anchoredItemId: undefined
      }
    : {
        query: '',
        userIncludeSubTypes: false,
        userOpenFields: [],
        searchCollapsedFields: [],
        anchoredItemId: undefined
      };

  if (initialItemId && GRAPH.byId.has(initialItemId)) {
    return applyIndexInitialItem(base, initialItemId);
  }
  return base;
}

function TheoremIndexView({
  initialItemId,
  onNavigatePage
}: Pick<TheoremGuideProps, 'initialItemId' | 'onNavigatePage'>) {
  const [state, setState] = useState<IndexViewState>(() =>
    createInitialIndexState(initialItemId)
  );
  const searchInputRef = useRef<HTMLInputElement>(null);
  const prevInitialItemIdRef = useRef<string | undefined>(initialItemId);
  const searchInputId = useId();
  const panelPrefix = useId();

  useEffect(() => {
    persistIndexState({
      query: state.query,
      userIncludeSubTypes: state.userIncludeSubTypes,
      userOpenFields: state.userOpenFields,
      searchCollapsedFields: state.searchCollapsedFields
    });
  }, [
    state.query,
    state.userIncludeSubTypes,
    state.userOpenFields,
    state.searchCollapsedFields
  ]);

  useEffect(() => {
    if (initialItemId === prevInitialItemIdRef.current) return;
    prevInitialItemIdRef.current = initialItemId;
    if (initialItemId && GRAPH.byId.has(initialItemId)) {
      setState((prev) => applyIndexInitialItem(prev, initialItemId));
    }
  }, [initialItemId]);

  const trimmedQuery = state.query.trim();
  const isSearching = trimmedQuery.length > 0;

  const userOpenFieldSet = useMemo(
    () => new Set<GuideField>(state.userOpenFields),
    [state.userOpenFields]
  );
  const searchCollapsedSet = useMemo(
    () => new Set<GuideField>(state.searchCollapsedFields),
    [state.searchCollapsedFields]
  );

  const searchMatchesByField = useMemo(() => {
    if (!isSearching) {
      return null;
    }
    const matches = searchGuideEntries(GRAPH, trimmedQuery, { includeDefs: false });
    const grouped = {} as Record<GuideField, GuideEntry[]>;
    for (const field of GUIDE_FIELD_KEYS) {
      grouped[field] = [];
    }
    for (const entry of matches) {
      grouped[entry.field]?.push(entry);
    }
    return { total: matches.length, grouped };
  }, [isSearching, trimmedQuery]);

  const handleQueryChange = useCallback((nextQuery: string) => {
    clearShareQueryParams();
    setState((prev) => ({
      ...prev,
      query: nextQuery,
      searchCollapsedFields: [],
      anchoredItemId: undefined
    }));
  }, []);

  const handleClearQuery = useCallback(() => {
    handleQueryChange('');
    searchInputRef.current?.focus();
  }, [handleQueryChange]);

  const handleSetIncludeSubTypes = useCallback((includeAll: boolean) => {
    clearShareQueryParams();
    setState((prev) =>
      prev.userIncludeSubTypes === includeAll
        ? prev
        : { ...prev, userIncludeSubTypes: includeAll }
    );
  }, []);

  const handleToggleField = useCallback((field: GuideField) => {
    clearShareQueryParams();
    setState((prev) => {
      if (prev.query.trim().length > 0) {
        const nextSet = new Set<GuideField>(prev.searchCollapsedFields);
        if (nextSet.has(field)) {
          nextSet.delete(field);
        } else {
          nextSet.add(field);
        }
        return { ...prev, searchCollapsedFields: Array.from(nextSet) };
      }
      const nextSet = new Set<GuideField>(prev.userOpenFields);
      if (nextSet.has(field)) {
        nextSet.delete(field);
      } else {
        nextSet.add(field);
      }
      return { ...prev, userOpenFields: Array.from(nextSet) };
    });
  }, []);

  const handleCollapseAllFields = useCallback(() => {
    clearShareQueryParams();
    setState((prev) => ({ ...prev, userOpenFields: [] }));
  }, []);

  return (
    <div className="theorem-guide theorem-guide--index">
      <div className="tg-intro tg-intro--index">
        <p className="tg-intro-text">分野を開くと要点と本文をたどれる。</p>
        <GuideLink
          targetPageId="theorem-map"
          recordReturn={false}
          className="tg-inline-action"
          onNavigatePage={onNavigatePage}
        >
          全体図へ
        </GuideLink>
      </div>

      {GRAPH.defEntries.length > 0 && (
        <aside
          className="tg-def-note"
          aria-label="リーマン予想・一般化リーマン予想の定式化（定理件数の対象外）"
        >
          <span className="tg-def-note-lead">予想の定義</span>
          <span className="tg-def-note-links">
            {GRAPH.defEntries.map((defEntry) => {
              const fullName = `${defEntry.label} ${toPlainTitle(defEntry.title)}`;
              return (
                <span
                  key={defEntry.id}
                  id={state.anchoredItemId === defEntry.id ? defEntry.id : undefined}
                  className="tg-def-note-item"
                >
                  <GuideLink
                    targetPageId={defEntry.pageId}
                    anchorId={defEntry.id}
                    recordReturn
                    targetDesc={defEntry.label}
                    ariaLabel={fullName}
                    title={fullName}
                    className="tg-def-note-link"
                    onNavigatePage={onNavigatePage}
                  >
                    <span className="tg-def-note-num">{defEntry.label}</span>
                    <span>{getDefShortTitle(defEntry)}</span>
                  </GuideLink>
                </span>
              );
            })}
          </span>
        </aside>
      )}

      <section className="tg-index-controls" aria-label="検索と表示範囲">
        <div className="tg-search-bar">
          <label htmlFor={searchInputId} className="tg-sr-only">
            番号・名称・別名・分野で定理索引を検索
          </label>
          <input
            ref={searchInputRef}
            id={searchInputId}
            type="search"
            className="tg-search-input"
            value={state.query}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder="例：31.1、素数定理、A.2"
            autoComplete="off"
            spellCheck={false}
          />
          {isSearching && (
            <button type="button" className="tg-tool-btn" onClick={handleClearQuery}>
              解除
            </button>
          )}
        </div>

        {isSearching && searchMatchesByField ? (
          searchMatchesByField.total > 0 && (
            <p className="tg-search-status" aria-live="polite">
              「{trimmedQuery}」に <strong>{searchMatchesByField.total}件</strong>
              該当（定理・補題・命題・系の全種別から検索中）
            </p>
          )
        ) : (
          <div className="tg-filter-row">
            <div className="tg-scope-group" role="group" aria-label="表示する項目の種類">
              <button
                type="button"
                className={`tg-scope-btn${!state.userIncludeSubTypes ? ' is-active' : ''}`}
                aria-pressed={!state.userIncludeSubTypes}
                onClick={() => handleSetIncludeSubTypes(false)}
              >
                定理 {GRAPH.thmCount}
              </button>
              <button
                type="button"
                className={`tg-scope-btn${state.userIncludeSubTypes ? ' is-active' : ''}`}
                aria-pressed={state.userIncludeSubTypes}
                onClick={() => handleSetIncludeSubTypes(true)}
              >
                補題・命題・系も含む {GRAPH.indexTotalCount}
              </button>
            </div>

            {state.userOpenFields.length > 0 && (
              <button
                type="button"
                className="tg-text-btn"
                onClick={handleCollapseAllFields}
              >
                すべて閉じる
              </button>
            )}
          </div>
        )}
      </section>

      {isSearching && searchMatchesByField && searchMatchesByField.total === 0 ? (
        <div className="tg-empty-box" role="status" aria-live="polite">
          <p className="tg-empty-notice">
            「{trimmedQuery}」に該当する項目はありません（定理・補題・命題・系の全種別を検索）。
          </p>
        </div>
      ) : (
        <div className="tg-field-list">
          {GUIDE_FIELD_KEYS.map((field) => {
            const allFieldEntries = GRAPH.indexByField[field];
            const visibleEntries =
              isSearching && searchMatchesByField
                ? searchMatchesByField.grouped[field]
                : state.userIncludeSubTypes
                  ? allFieldEntries
                  : allFieldEntries.filter(isTheoremEntry);

            if (isSearching && visibleEntries.length === 0) {
              return null;
            }

            const subTypeOnlyCount =
              !isSearching && !state.userIncludeSubTypes
                ? allFieldEntries.length - visibleEntries.length
                : 0;

            const isOpen = isSearching
              ? !searchCollapsedSet.has(field)
              : userOpenFieldSet.has(field);

            const panelId = `${panelPrefix}-${field}`;
            const isEmptyField = visibleEntries.length === 0;

            return (
              <section
                key={field}
                className={`tg-field-group${isOpen ? ' is-open' : ''}${
                  isEmptyField ? ' is-empty' : ''
                }`}
              >
                <h2 className="tg-field-heading">
                  <button
                    type="button"
                    className="tg-field-toggle"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggleField(field)}
                  >
                    <span className="tg-field-toggle-main">
                      <span className="tg-field-chevron" aria-hidden="true">
                        ▸
                      </span>
                      <span className="tg-field-name">{GUIDE_FIELDS[field]}</span>
                    </span>
                    <span className="tg-field-count">{visibleEntries.length}件</span>
                  </button>
                </h2>

                {isOpen && (
                  <div id={panelId} className="tg-field-panel">
                    {isEmptyField ? (
                      <div className="tg-field-empty">
                        {subTypeOnlyCount > 0 ? (
                          <>
                            <p className="tg-empty-notice">
                              この分野に「定理」はありません（補題・命題・系が
                              {subTypeOnlyCount}件あります）。
                            </p>
                            <button
                              type="button"
                              className="tg-tool-btn"
                              onClick={() => handleSetIncludeSubTypes(true)}
                            >
                              補題・命題・系も含めて表示
                            </button>
                          </>
                        ) : (
                          <p className="tg-empty-notice">
                            この分野で公開済みの項目はまだありません。
                          </p>
                        )}
                      </div>
                    ) : (
                      <ul className="tg-index-list">
                        {visibleEntries.map((entry) => {
                          const pageLabel = getEntryPageLabel(entry.pageId);
                          return (
                            <li
                              key={entry.id}
                              id={state.anchoredItemId === entry.id ? entry.id : undefined}
                              className={`tg-index-item is-entry-${getEntryKind(entry.id)}`}
                            >
                              <div className="tg-index-item-head">
                                <span className="tg-entry-label">{entry.label}</span>
                                <span className="tg-index-item-title">
                                  <InlineMathText text={entry.title} />
                                </span>
                                <span className="tg-index-item-tags">
                                  <span className="tg-meta-chip is-role">
                                    {getRoleDisplayLabel(entry)}
                                  </span>
                                  {pageLabel && (
                                    <span className="tg-meta-chip is-chapter">{pageLabel}</span>
                                  )}
                                </span>
                              </div>

                              <p className="tg-index-item-summary">{entry.summary}</p>

                              <div className="tg-index-item-actions">
                                <GuideLink
                                  targetPageId={entry.pageId}
                                  anchorId={entry.id}
                                  recordReturn
                                  targetDesc={entry.label}
                                  ariaLabel={`本文へ（${entry.label}）`}
                                  className="tg-row-link"
                                  onNavigatePage={onNavigatePage}
                                >
                                  本文へ
                                </GuideLink>
                                <GuideLink
                                  targetPageId="theorem-map"
                                  anchorId={entry.id}
                                  recordReturn
                                  targetDesc={entry.label}
                                  ariaLabel={`図で見る（${entry.label}）`}
                                  className="tg-row-link"
                                  onNavigatePage={onNavigatePage}
                                >
                                  図で見る
                                </GuideLink>
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function TheoremGuide({
  pageId,
  initialItemId,
  onNavigatePage
}: TheoremGuideProps) {
  if (pageId === 'theorem-index') {
    return (
      <TheoremIndexView
        initialItemId={initialItemId}
        onNavigatePage={onNavigatePage}
      />
    );
  }

  return (
    <TheoremMapView
      initialItemId={initialItemId}
      onNavigatePage={onNavigatePage}
    />
  );
}
