import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent
} from 'react';
import { createPortal } from 'react-dom';
import {
  buildHighlightedSnippet,
  getCachedBookSearchIndex,
  highlightPlainText,
  loadBookSearchIndex,
  searchBookIndex,
  type BookSearchMatch,
  type BookSearchResult,
  type PreparedBookSearchIndex,
  type SnippetSegment
} from '../utils/bookSearch';
import { bookHref, isPlainNavigationClick } from '../utils/shareLink';
import './BookSearch.css';

export interface BookSearchProps {
  onNavigate: (pageId: string, anchorId?: string) => void;
}

type IndexLoadState = 'idle' | 'loading' | 'ready' | 'error';

const INITIAL_VISIBLE_COUNT = 20;
const LOAD_MORE_STEP = 20;
const SEARCH_DEBOUNCE_MS = 80;
const EMPTY_SEARCH_RESULT: BookSearchResult = { total: 0, matches: [], terms: [] };
const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;
const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
const TEXT_INPUT_SELECTOR =
  'input, textarea, select, [contenteditable="true"], [contenteditable=""], [role="textbox"], [role="searchbox"], [role="combobox"], [role="slider"], [role="spinbutton"]';
const INTERACTIVE_FIGURE_SELECTOR =
  '.complex-lab, .figure-widget-block, .tb-overlay, [role="application"], canvas, svg[tabindex]';
const OTHER_DIALOG_SELECTOR =
  'dialog[open], [role="dialog"], [role="alertdialog"], [aria-modal="true"], .tb-overlay, .toc-sidebar.drawer-open';

function isElementVisible(el: Element): boolean {
  if (!(el instanceof HTMLElement)) {
    return el.getClientRects().length > 0;
  }
  if (el.hidden || el.closest('[hidden], [inert], [aria-hidden="true"]')) {
    return false;
  }
  const style = window.getComputedStyle(el);
  if (style.display === 'none' || style.visibility === 'hidden') {
    return false;
  }
  return el.getClientRects().length > 0;
}

function getTargetElement(target: EventTarget | null): Element | null {
  if (target instanceof Element) return target;
  if (target instanceof Node) return target.parentElement;
  return null;
}

function isEditingOrFigureElement(el: Element | null): boolean {
  if (!el) return false;
  if (el instanceof HTMLElement && el.isContentEditable) return true;
  if (el.closest(TEXT_INPUT_SELECTOR)) return true;
  if (el.closest(INTERACTIVE_FIGURE_SELECTOR)) return true;
  return false;
}

function isGlobalShortcutBlocked(target: EventTarget | null): boolean {
  const targetEl = getTargetElement(target);
  const activeEl = document.activeElement;
  if (isEditingOrFigureElement(targetEl) || isEditingOrFigureElement(activeEl)) {
    return true;
  }
  const overlays = document.querySelectorAll(OTHER_DIALOG_SELECTOR);
  for (let i = 0; i < overlays.length; i += 1) {
    if (isElementVisible(overlays[i])) {
      return true;
    }
  }
  return false;
}

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  const nodes = container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
  const result: HTMLElement[] = [];
  for (let i = 0; i < nodes.length; i += 1) {
    const el = nodes[i];
    if (isElementVisible(el)) {
      result.push(el);
    }
  }
  return result;
}

function focusWithoutScroll(el: HTMLElement | null): void {
  if (!el || !el.isConnected) return;
  try {
    el.focus({ preventScroll: true });
  } catch {
    el.focus();
  }
}

function restoreWindowScroll(x: number, y: number): void {
  if (typeof window === 'undefined') return;
  if (Math.abs(window.scrollX - x) <= 1 && Math.abs(window.scrollY - y) <= 1) {
    return;
  }
  const root = document.documentElement;
  const prevBehavior = root.style.scrollBehavior;
  root.style.scrollBehavior = 'auto';
  try {
    window.scrollTo({ left: x, top: y, behavior: 'instant' as ScrollBehavior });
  } catch {
    window.scrollTo(x, y);
  } finally {
    root.style.scrollBehavior = prevBehavior;
  }
}

function renderSegments(segments: readonly SnippetSegment[]) {
  return segments.map((seg, idx) =>
    seg.highlighted ? (
      <mark key={idx} className="bs-mark">
        {seg.text}
      </mark>
    ) : (
      <span key={idx}>{seg.text}</span>
    )
  );
}

function SearchIcon({ className, size = 15 }: { className?: string; size?: number }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="11" cy="11" r="7.2" />
      <line x1="20" y1="20" x2="16.2" y2="16.2" />
    </svg>
  );
}

export function BookSearch({ onNavigate }: BookSearchProps) {
  const dialogId = useId();
  const titleId = useId();
  const resultsId = useId();

  const [open, setOpen] = useState(false);
  const [isMac, setIsMac] = useState(false);
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);
  const [activeIndex, setActiveIndex] = useState(0);
  const [searchIndex, setSearchIndex] = useState<PreparedBookSearchIndex | null>(() =>
    getCachedBookSearchIndex()
  );
  const [loadState, setLoadState] = useState<IndexLoadState>(() =>
    getCachedBookSearchIndex() ? 'ready' : 'idle'
  );

  const openRef = useRef(open);
  openRef.current = open;
  const mountedRef = useRef(true);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsListRef = useRef<HTMLDivElement>(null);
  const resultLinkRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const returnFocusElRef = useRef<HTMLElement | null>(null);
  const savedWindowScrollRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const savedListScrollTopRef = useRef(0);
  const debounceTimerRef = useRef<number | null>(null);
  const backdropPointerDownRef = useRef(false);
  const composingRef = useRef(false);
  const compositionEndAtRef = useRef(0);
  const bodyLockRef = useRef<{
    locked: boolean;
    prevOverflow: string;
    prevPaddingRight: string;
  }>({ locked: false, prevOverflow: '', prevPaddingRight: '' });

  useEffect(() => {
    mountedRef.current = true;
    if (typeof navigator !== 'undefined') {
      const platform = (navigator.platform || navigator.userAgent || '').toLowerCase();
      if (platform.includes('mac') || platform.includes('iphone') || platform.includes('ipad')) {
        setIsMac(true);
      }
    }
    return () => {
      mountedRef.current = false;
      if (debounceTimerRef.current !== null) {
        window.clearTimeout(debounceTimerRef.current);
        debounceTimerRef.current = null;
      }
    };
  }, []);

  const lockBodyScroll = useCallback(() => {
    if (typeof document === 'undefined' || bodyLockRef.current.locked) return;
    const body = document.body;
    const scrollbarWidth = Math.max(0, window.innerWidth - document.documentElement.clientWidth);
    bodyLockRef.current = {
      locked: true,
      prevOverflow: body.style.overflow,
      prevPaddingRight: body.style.paddingRight
    };
    body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      const currentPad = Number.parseFloat(window.getComputedStyle(body).paddingRight) || 0;
      body.style.paddingRight = `${currentPad + scrollbarWidth}px`;
    }
  }, []);

  const unlockBodyScroll = useCallback(() => {
    if (typeof document === 'undefined' || !bodyLockRef.current.locked) return;
    const body = document.body;
    body.style.overflow = bodyLockRef.current.prevOverflow;
    body.style.paddingRight = bodyLockRef.current.prevPaddingRight;
    bodyLockRef.current.locked = false;
  }, []);

  useEffect(() => {
    return () => {
      unlockBodyScroll();
    };
  }, [unlockBodyScroll]);

  const ensureIndexLoaded = useCallback(() => {
    const cached = getCachedBookSearchIndex();
    if (cached) {
      setSearchIndex(cached);
      setLoadState('ready');
      return;
    }
    setLoadState('loading');
    loadBookSearchIndex().then(
      (prepared) => {
        if (!mountedRef.current) return;
        setSearchIndex(prepared);
        setLoadState('ready');
      },
      () => {
        if (!mountedRef.current) return;
        setLoadState('error');
      }
    );
  }, []);

  const openDialog = useCallback(() => {
    if (openRef.current) return;
    const active = document.activeElement;
    returnFocusElRef.current = active instanceof HTMLElement ? active : triggerRef.current;
    savedWindowScrollRef.current = { x: window.scrollX, y: window.scrollY };
    setOpen(true);
    ensureIndexLoaded();
  }, [ensureIndexLoaded]);

  const closeDialog = useCallback(
    (restoreFocusAndScroll: boolean) => {
      if (!openRef.current) return;
      if (resultsListRef.current) {
        savedListScrollTopRef.current = resultsListRef.current.scrollTop;
      }
      composingRef.current = false;
      unlockBodyScroll();
      setOpen(false);

      if (restoreFocusAndScroll) {
        const savedScroll = savedWindowScrollRef.current;
        const focusTarget = returnFocusElRef.current;
        window.requestAnimationFrame(() => {
          const target =
            focusTarget && focusTarget.isConnected && isElementVisible(focusTarget)
              ? focusTarget
              : triggerRef.current;
          focusWithoutScroll(target);
          restoreWindowScroll(savedScroll.x, savedScroll.y);
        });
      }
    },
    [unlockBodyScroll]
  );

  // ダイアログを開いた直後にスクロール固定・入力フォーカス・直前の結果スクロール位置を復元
  useIsomorphicLayoutEffect(() => {
    if (!open) return;
    lockBodyScroll();
    if (resultsListRef.current) {
      resultsListRef.current.scrollTop = savedListScrollTopRef.current;
    }
    focusWithoutScroll(inputRef.current);
  }, [open, lockBodyScroll]);

  // 入力変更時のデバウンス
  const handleQueryChange = useCallback((nextValue: string) => {
    setQuery(nextValue);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
    setActiveIndex(0);
    savedListScrollTopRef.current = 0;
    if (resultsListRef.current) {
      resultsListRef.current.scrollTop = 0;
    }

    if (debounceTimerRef.current !== null) {
      window.clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }

    if (!nextValue.trim()) {
      setDebouncedQuery('');
      return;
    }

    debounceTimerRef.current = window.setTimeout(() => {
      debounceTimerRef.current = null;
      setDebouncedQuery(nextValue);
    }, SEARCH_DEBOUNCE_MS);
  }, []);

  const handleClearQuery = useCallback(() => {
    handleQueryChange('');
    focusWithoutScroll(inputRef.current);
  }, [handleQueryChange]);

  const searchResult = useMemo<BookSearchResult>(() => {
    if (!searchIndex || !debouncedQuery.trim()) {
      return EMPTY_SEARCH_RESULT;
    }
    return searchBookIndex(searchIndex, debouncedQuery);
  }, [searchIndex, debouncedQuery]);

  const visibleMatches = useMemo(
    () => searchResult.matches.slice(0, visibleCount),
    [searchResult.matches, visibleCount]
  );

  const visibleItems = useMemo(
    () =>
      visibleMatches.map((match) => ({
        match,
        href: bookHref(match.pageId, match.anchorId || undefined),
        locationLabel: match.isPageTitle
          ? match.pageId === 'bibliography' ||
            match.pageId === 'theorem-map' ||
            match.pageId === 'theorem-index'
            ? 'ページ'
            : '章題'
          : match.location,
        locationSegments: match.isPageTitle
          ? null
          : highlightPlainText(match.location, searchResult.terms),
        snippetSegments: buildHighlightedSnippet(match.rawText, searchResult.terms)
      })),
    [visibleMatches, searchResult.terms]
  );

  // 表示件数が縮んだ場合に選択インデックスを範囲内へ収める
  useEffect(() => {
    if (visibleMatches.length === 0) {
      setActiveIndex(-1);
    } else if (activeIndex < 0 || activeIndex >= visibleMatches.length) {
      setActiveIndex(0);
    }
  }, [visibleMatches.length, activeIndex]);

  const isImeComposingEvent = useCallback(
    (e: { isComposing?: boolean; keyCode?: number; key?: string }) => {
      if (e.isComposing || e.keyCode === 229 || composingRef.current) {
        return true;
      }
      if (e.key === 'Enter' && performance.now() - compositionEndAtRef.current < 40) {
        return true;
      }
      return false;
    },
    []
  );

  const navigateToMatch = useCallback(
    (match: BookSearchMatch) => {
      closeDialog(false);
      onNavigate(match.pageId, match.anchorId || undefined);
    },
    [closeDialog, onNavigate]
  );

  const flushPendingSearch = useCallback((): BookSearchMatch[] => {
    if (debounceTimerRef.current !== null) {
      window.clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
    if (debouncedQuery !== query) {
      setDebouncedQuery(query);
      if (!searchIndex || !query.trim()) {
        return [];
      }
      return searchBookIndex(searchIndex, query).matches;
    }
    return searchResult.matches;
  }, [debouncedQuery, query, searchIndex, searchResult.matches]);

  // グローバルショートカット Ctrl+K / Cmd+K
  useEffect(() => {
    const onGlobalKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented) return;
      if (e.isComposing || e.keyCode === 229 || composingRef.current) return;
      if (!(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey) return;
      if (e.key.toLowerCase() !== 'k') return;

      if (openRef.current) {
        e.preventDefault();
        focusWithoutScroll(inputRef.current);
        return;
      }

      if (isGlobalShortcutBlocked(e.target)) {
        return;
      }

      e.preventDefault();
      openDialog();
    };

    window.addEventListener('keydown', onGlobalKeyDown);
    return () => {
      window.removeEventListener('keydown', onGlobalKeyDown);
    };
  }, [openDialog]);

  // ダイアログ開時の Esc / Tab フォーカストラップ / フォーカス逸脱防止
  useEffect(() => {
    if (!open) return;

    const onDocumentKeyDown = (e: KeyboardEvent) => {
      if (isImeComposingEvent(e)) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        closeDialog(true);
        return;
      }

      if (e.key === 'Tab') {
        const dialogEl = dialogRef.current;
        if (!dialogEl) return;
        const focusables = getFocusableElements(dialogEl);
        if (focusables.length === 0) {
          e.preventDefault();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;
        const isInside = active instanceof HTMLElement && dialogEl.contains(active);

        if (e.shiftKey) {
          if (!isInside || active === first) {
            e.preventDefault();
            last.focus();
          }
        } else if (!isInside || active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    const onDocumentFocusIn = (e: FocusEvent) => {
      const dialogEl = dialogRef.current;
      if (!dialogEl) return;
      const target = e.target;
      if (target instanceof Node && !dialogEl.contains(target)) {
        focusWithoutScroll(inputRef.current);
      }
    };

    document.addEventListener('keydown', onDocumentKeyDown, true);
    document.addEventListener('focusin', onDocumentFocusIn);
    return () => {
      document.removeEventListener('keydown', onDocumentKeyDown, true);
      document.removeEventListener('focusin', onDocumentFocusIn);
    };
  }, [open, closeDialog, isImeComposingEvent]);

  const moveSelection = useCallback(
    (delta: 1 | -1, syncFocusToLink: boolean) => {
      const allMatches = flushPendingSearch();
      const count = Math.min(allMatches.length, visibleCount);
      if (count === 0) return;

      const current = activeIndex >= 0 && activeIndex < count ? activeIndex : delta > 0 ? -1 : 0;
      const next = (current + delta + count) % count;
      setActiveIndex(next);

      window.requestAnimationFrame(() => {
        const linkEl = resultLinkRefs.current[next];
        if (linkEl) {
          linkEl.scrollIntoView({ block: 'nearest' });
          if (syncFocusToLink) {
            focusWithoutScroll(linkEl);
          }
        }
      });
    },
    [activeIndex, flushPendingSearch, visibleCount]
  );

  const handleDialogKeyDown = useCallback(
    (e: ReactKeyboardEvent<HTMLDivElement>) => {
      const nativeEvent = e.nativeEvent;
      if (
        isImeComposingEvent({
          isComposing: nativeEvent.isComposing,
          keyCode: nativeEvent.keyCode,
          key: e.key
        })
      ) {
        return;
      }

      const activeEl = document.activeElement;
      const isInInput = activeEl === inputRef.current;
      const isInResults =
        activeEl instanceof Node && Boolean(resultsListRef.current?.contains(activeEl));

      if (e.key === 'ArrowDown') {
        if (isInInput || isInResults) {
          e.preventDefault();
          moveSelection(1, isInResults);
        }
        return;
      }

      if (e.key === 'ArrowUp') {
        if (isInInput || isInResults) {
          e.preventDefault();
          moveSelection(-1, isInResults);
        }
        return;
      }

      if (
        e.key === 'Enter' &&
        isInInput &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.shiftKey &&
        !e.altKey
      ) {
        const allMatches = flushPendingSearch();
        const count = Math.min(allMatches.length, visibleCount);
        if (count > 0) {
          const idx = activeIndex >= 0 && activeIndex < count ? activeIndex : 0;
          const target = allMatches[idx];
          if (target) {
            e.preventDefault();
            navigateToMatch(target);
          }
        }
      }
    },
    [activeIndex, flushPendingSearch, isImeComposingEvent, moveSelection, navigateToMatch, visibleCount]
  );

  const handleBackdropMouseDown = useCallback((e: ReactMouseEvent<HTMLDivElement>) => {
    backdropPointerDownRef.current = e.target === e.currentTarget;
  }, []);

  const handleBackdropClick = useCallback(
    (e: ReactMouseEvent<HTMLDivElement>) => {
      if (e.target === e.currentTarget && backdropPointerDownRef.current) {
        closeDialog(true);
      }
      backdropPointerDownRef.current = false;
    },
    [closeDialog]
  );

  const handleResultClick = useCallback(
    (e: ReactMouseEvent<HTMLAnchorElement>, match: BookSearchMatch) => {
      if (!isPlainNavigationClick(e)) {
        return;
      }
      e.preventDefault();
      navigateToMatch(match);
    },
    [navigateToMatch]
  );

  const handleLoadMore = useCallback(() => {
    const prevCount = visibleCount;
    const nextCount = prevCount + LOAD_MORE_STEP;
    const willRemoveButton = nextCount >= searchResult.total;
    setVisibleCount(nextCount);
    if (willRemoveButton) {
      window.requestAnimationFrame(() => {
        focusWithoutScroll(resultLinkRefs.current[prevCount] ?? inputRef.current);
      });
    }
  }, [searchResult.total, visibleCount]);

  const trimmedQuery = query.trim();
  const hasQuery = trimmedQuery.length > 0;
  const remainingCount = Math.max(0, searchResult.total - visibleMatches.length);
  const shortcutHint = isMac ? '⌘K' : 'Ctrl K';

  let statusText = '';
  if (loadState === 'loading') {
    statusText = '検索データを読み込んでいます…';
  } else if (loadState === 'error') {
    statusText = '検索データを読み込めませんでした';
  } else if (!hasQuery) {
    statusText = '全ページの本文・定理・注釈・演習・文献から探せます';
  } else if (debouncedQuery !== query) {
    statusText = '検索中…';
  } else if (searchResult.total === 0) {
    statusText = '0件（一致する箇所は見つかりませんでした）';
  } else if (remainingCount > 0) {
    statusText = `${searchResult.total.toLocaleString()}件中 ${visibleMatches.length.toLocaleString()}件を表示`;
  } else {
    statusText = `${searchResult.total.toLocaleString()}件見つかりました`;
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={`header-icon-btn bs-trigger${open ? ' is-open' : ''}`}
        onClick={openDialog}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? dialogId : undefined}
        aria-label="本文検索"
        aria-keyshortcuts="Control+K Meta+K"
        title={`本文検索（${shortcutHint}）`}
      >
        <span className="bs-trigger-main">
          <SearchIcon className="bs-trigger-icon" size={15} />
          <span className="bs-trigger-label">本文検索</span>
        </span>
        <kbd className="bs-trigger-kbd" aria-hidden="true">
          {shortcutHint}
        </kbd>
      </button>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="bs-backdrop"
            onMouseDown={handleBackdropMouseDown}
            onClick={handleBackdropClick}
          >
            <div
              ref={dialogRef}
              id={dialogId}
              className="bs-dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              onKeyDown={handleDialogKeyDown}
            >
              <h2 id={titleId} className="bs-sr-only">
                本文検索
              </h2>

              <div className="bs-input-bar">
                <SearchIcon className="bs-input-icon" size={18} />
                <input
                  ref={inputRef}
                  type="search"
                  className="bs-input"
                  value={query}
                  onChange={(e) => handleQueryChange(e.target.value)}
                  onCompositionStart={() => {
                    composingRef.current = true;
                  }}
                  onCompositionEnd={() => {
                    composingRef.current = false;
                    compositionEndAtRef.current = performance.now();
                  }}
                  placeholder="ことば・定理・記号で検索（例：素数定理、ζ(s)）"
                  aria-label="本文を検索"
                  aria-controls={resultsId}
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  enterKeyHint="search"
                />
                {query.length > 0 && (
                  <button
                    type="button"
                    className="bs-clear-btn"
                    onClick={handleClearQuery}
                    aria-label="検索語をクリア"
                    title="検索語をクリア"
                  >
                    <span aria-hidden="true">×</span>
                  </button>
                )}
                <button
                  type="button"
                  className="bs-close-btn"
                  onClick={() => closeDialog(true)}
                  aria-label="検索を閉じる"
                >
                  閉じる
                </button>
              </div>

              <div className="bs-status-bar" role="status" aria-live="polite" aria-atomic="true">
                <span className="bs-status-text">{statusText}</span>
              </div>

              <div
                ref={resultsListRef}
                id={resultsId}
                className="bs-results"
                onScroll={(e) => {
                  savedListScrollTopRef.current = e.currentTarget.scrollTop;
                }}
              >
                {loadState === 'loading' && (
                  <div className="bs-state">
                    <p className="bs-state-title">検索データを読み込んでいます…</p>
                  </div>
                )}

                {loadState === 'error' && (
                  <div className="bs-state" role="alert">
                    <p className="bs-state-title">検索データの読み込みに失敗しました。</p>
                    <p className="bs-state-sub">通信状況をご確認のうえ、再試行してください。</p>
                    <button type="button" className="bs-retry-btn" onClick={ensureIndexLoaded}>
                      再読み込み
                    </button>
                  </div>
                )}

                {loadState === 'ready' && !hasQuery && (
                  <div className="bs-state">
                    <p className="bs-state-title">探したい言葉を入力してください</p>
                    <p className="bs-state-sub">
                      空白で区切って複数語検索、\zeta・π・Γ などの記号検索もできます。
                    </p>
                  </div>
                )}

                {loadState === 'ready' &&
                  hasQuery &&
                  debouncedQuery === query &&
                  searchResult.total === 0 && (
                    <div className="bs-state">
                      <p className="bs-state-title">
                        「{trimmedQuery}」に一致する箇所は見つかりませんでした
                      </p>
                      <p className="bs-state-sub">
                        語を短くするか、別の言い回しでお試しください。
                      </p>
                    </div>
                  )}

                {loadState === 'ready' && visibleItems.length > 0 && (
                  <>
                    <ul className="bs-result-list">
                      {visibleItems.map(
                        (
                          { match, href, locationLabel, locationSegments, snippetSegments },
                          index
                        ) => {
                          const isActive = index === activeIndex;
                          return (
                            <li
                              key={`${match.pageId}:${match.anchorId}:${match.rowIndex}`}
                              className="bs-result-item"
                            >
                              <a
                                ref={(el) => {
                                  resultLinkRefs.current[index] = el;
                                }}
                                href={href}
                                className={`bs-result-link${isActive ? ' is-active' : ''}`}
                                aria-current={isActive ? 'true' : undefined}
                                onMouseEnter={() => setActiveIndex(index)}
                                onFocus={() => setActiveIndex(index)}
                                onClick={(e) => handleResultClick(e, match)}
                              >
                                <div className="bs-result-meta">
                                  <span className="bs-result-chapter">{match.pageDisplay}</span>
                                  {locationLabel && (
                                    <span className="bs-result-location">
                                      {locationSegments
                                        ? renderSegments(locationSegments)
                                        : locationLabel}
                                    </span>
                                  )}
                                </div>
                                <p className="bs-result-snippet">
                                  {renderSegments(snippetSegments)}
                                </p>
                              </a>
                            </li>
                          );
                        }
                      )}
                    </ul>

                    {remainingCount > 0 && (
                      <div className="bs-more-wrap">
                        <button
                          type="button"
                          className="bs-more-btn"
                          onClick={handleLoadMore}
                        >
                          さらに表示（残り {remainingCount.toLocaleString()}件）
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>

              <div className="bs-footer" aria-hidden="true">
                <span>↑↓ 移動</span>
                <span>Enter 開く</span>
                <span>Esc 閉じる</span>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
