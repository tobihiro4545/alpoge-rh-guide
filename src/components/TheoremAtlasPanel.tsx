import {
  useDeferredValue,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState
} from 'react';
import { GUIDE_FIELDS, type GuideEntry } from '../data/theoremGuide';
import {
  getEntryKind,
  getEntryPageLabel,
  getRoleDisplayLabel,
  isDefEntry,
  LINK_KIND_META,
  LINK_KIND_ORDER,
  searchGuideEntries,
  type GuideGraph,
  type ResolvedGuideEdge
} from './theoremGuideModel';
import { EdgeLineGlyph, InlineMathText } from './TheoremBoardPrimitives';
import { READING_PATH_TARGET_ID, type ReadingStep } from './TheoremReadingPath';
import './TheoremAtlasPanel.css';

export interface TheoremAtlasPanelProps {
  graph: GuideGraph;
  mode: 'search' | 'detail';
  activeId?: string;
  selectedIds: ReadonlySet<string>;
  multi: boolean;
  route?: readonly ReadingStep[];
  onClose: () => void;
  onJump: (id: string) => void;
  onToggleRoute: () => void;
  onClearSelection: () => void;
  onOpenNeighbors: (id: string) => void;
  onOpenPath: (id: string) => void;
  onInspect: (id: string) => void;
}

const INITIAL_SEARCH_VISIBLE_LIMIT = 16;
const SEARCH_LOAD_MORE_STEP = 20;

const QUICK_JUMP_MILESTONE_IDS: readonly string[] = [
  READING_PATH_TARGET_ID,
  'thm-2-1',
  'thm-4-3',
  'thm-27-1',
  'thm-31-1',
  'thm-80-1',
  'thm-81-2'
];

function getRoleNoticeText(entry: GuideEntry): string | null {
  switch (entry.role) {
    case 'conditional':
      return '仮定を置いた比較として扱う項目です。';
    case 'source':
      return '外部文献の結果を参照して用いる項目です。';
    case 'mixed':
      return '本書の議論に外部文献の結果を併用する項目です。';
    case 'book':
    default:
      return null;
  }
}

function formatEdgeDirectionText(
  edge: ResolvedGuideEdge,
  direction: 'incoming' | 'outgoing'
): string {
  const peer = direction === 'incoming' ? edge.from : edge.to;
  if (edge.kind === 'compare') {
    return direction === 'incoming'
      ? `${peer.label} ↔ この項目（比較・証明ではない）`
      : `この項目 ↔ ${peer.label}（比較・証明ではない）`;
  }
  return direction === 'incoming'
    ? `${peer.label} → この項目`
    : `この項目 → ${peer.label}`;
}

function getPeerShortText(entry: GuideEntry): string {
  const shortText = entry.short.trim();
  return shortText.length > 0 ? shortText : entry.title;
}

interface SearchEntryButtonProps {
  entry: GuideEntry;
  isActive: boolean;
  isSelected: boolean;
  isApexMilestone?: boolean;
  onJump: (id: string) => void;
}

function SearchEntryButton({
  entry,
  isActive,
  isSelected,
  isApexMilestone = false,
  onJump
}: SearchEntryButtonProps) {
  const roleLabel = getRoleDisplayLabel(entry);
  const showRoleBadge = isDefEntry(entry) || entry.role !== 'book';
  const entryKind = getEntryKind(entry.id);
  const shortText = entry.short.trim();
  const showShort = shortText.length > 0 && shortText !== entry.title.trim();

  const className = [
    'tapanel-entry-btn',
    `is-entry-${entryKind}`,
    isActive ? 'is-active' : '',
    isSelected ? 'is-selected' : ''
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type="button"
      className={className}
      aria-current={isActive ? 'true' : undefined}
      onClick={() => onJump(entry.id)}
    >
      <span className="tapanel-entry-top">
        <span className="tapanel-entry-code">{entry.label}</span>
        {isApexMilestone && <span className="tapanel-chip is-center">頂点</span>}
        {isActive && <span className="tapanel-chip is-active">注目中</span>}
        {isSelected && !isActive && <span className="tapanel-chip is-selected">選択中</span>}
        {showRoleBadge && (
          <span className={`tapanel-chip is-role-${entry.role}${isDefEntry(entry) ? ' is-def' : ''}`}>
            {roleLabel}
          </span>
        )}
      </span>
      <span className="tapanel-entry-title">
        <InlineMathText text={entry.title} />
      </span>
      <span className="tapanel-entry-sub">
        <span className="tapanel-chip is-field">{GUIDE_FIELDS[entry.field]}</span>
        {showShort && (
          <span className="tapanel-entry-short">
            <InlineMathText text={shortText} />
          </span>
        )}
      </span>
    </button>
  );
}

interface EdgeConnectionCardProps {
  edge: ResolvedGuideEdge;
  direction: 'incoming' | 'outgoing';
  isPeerSelected: boolean;
  onJump: (id: string) => void;
}

function EdgeConnectionCard({
  edge,
  direction,
  isPeerSelected,
  onJump
}: EdgeConnectionCardProps) {
  const peer = direction === 'incoming' ? edge.from : edge.to;
  const kindMeta = LINK_KIND_META[edge.kind];
  const directionText = formatEdgeDirectionText(edge, direction);
  const peerShort = getPeerShortText(peer);
  const showPeerRole = isDefEntry(peer) || peer.role !== 'book';

  return (
    <li className="tapanel-edge-item">
      <button
        type="button"
        className={`tapanel-edge-btn is-kind-${edge.kind}${isPeerSelected ? ' is-selected' : ''}`}
        aria-label={`${peer.label}、${peerShort}。${kindMeta.label}、${directionText}。${edge.why}。図でこの項目へ移動`}
        onClick={() => onJump(peer.id)}
      >
        <span className="tapanel-edge-kind-row">
          <EdgeLineGlyph kind={edge.kind} orientation="horizontal" />
          <span className={`tapanel-kind-tag is-kind-${edge.kind}`}>{kindMeta.label}</span>
          <span className="tapanel-edge-dir">{directionText}</span>
        </span>
        <span className="tapanel-edge-peer-row">
          <span className="tapanel-entry-code">{peer.label}</span>
          {isPeerSelected && <span className="tapanel-chip is-selected">選択中</span>}
          {showPeerRole && (
            <span
              className={`tapanel-chip is-role-${peer.role}${isDefEntry(peer) ? ' is-def' : ''}`}
            >
              {getRoleDisplayLabel(peer)}
            </span>
          )}
        </span>
        <span className="tapanel-edge-peer-short">
          <InlineMathText text={peerShort} />
        </span>
        <span className="tapanel-edge-why">
          <InlineMathText text={edge.why} />
        </span>
      </button>
    </li>
  );
}

export function TheoremAtlasPanel({
  graph,
  mode,
  activeId,
  selectedIds,
  multi,
  route,
  onClose,
  onJump,
  onToggleRoute,
  onClearSelection,
  onOpenNeighbors,
  onOpenPath,
  onInspect
}: TheoremAtlasPanelProps) {
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const [visibleLimit, setVisibleLimit] = useState(INITIAL_SEARCH_VISIBLE_LIMIT);

  const headingId = useId();
  const searchInputRef = useRef<HTMLInputElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const pendingClearFocusRef = useRef<HTMLElement | null>(null);

  const activeEntry = activeId ? graph.byId.get(activeId) : undefined;
  const activeQuery = query.trim().length === 0 ? '' : deferredQuery;
  const trimmedQuery = activeQuery.trim();
  const isSearching = trimmedQuery.length > 0;

  useEffect(() => {
    setVisibleLimit(INITIAL_SEARCH_VISIBLE_LIMIT);
  }, [trimmedQuery]);

  useEffect(() => {
    if (mode === 'search') {
      searchInputRef.current?.focus({ preventScroll: true });
    } else {
      closeBtnRef.current?.focus({ preventScroll: true });
    }
  }, [mode]);

  const searchResults = useMemo(
    () => (isSearching ? searchGuideEntries(graph, trimmedQuery, { includeDefs: true }) : []),
    [graph, isSearching, trimmedQuery]
  );

  const visibleSearchResults = useMemo(
    () => searchResults.slice(0, visibleLimit),
    [searchResults, visibleLimit]
  );

  const quickJumpEntries = useMemo(() => {
    const list: GuideEntry[] = [];
    for (const id of QUICK_JUMP_MILESTONE_IDS) {
      const entry = graph.byId.get(id);
      if (entry) {
        list.push(entry);
      }
    }
    if (list.length > 0) {
      return list;
    }
    return graph.allEntries.slice(0, 6);
  }, [graph]);

  const selectedEntries = useMemo(() => {
    const list: GuideEntry[] = [];
    const seen = new Set<string>();
    for (const id of selectedIds) {
      if (seen.has(id)) continue;
      const entry = graph.byId.get(id);
      if (entry) {
        seen.add(id);
        list.push(entry);
      }
    }
    return list;
  }, [graph, selectedIds]);

  const incomingEdges = activeEntry ? (graph.incomingById.get(activeEntry.id) ?? []) : [];
  const outgoingEdges = activeEntry ? (graph.outgoingById.get(activeEntry.id) ?? []) : [];

  const isApex = activeEntry?.id === READING_PATH_TARGET_ID;
  const hasApexInGraph = graph.byId.has(READING_PATH_TARGET_ID);
  const canUseRoute = Boolean(activeEntry && !isApex && hasApexInGraph);
  const isRouteActive = Boolean(route && route.length > 0);

  const routeHasNonUse = Boolean(route?.some((step) => step.edge.kind !== 'use'));
  const routeHasReverse = Boolean(route?.some((step) => step.reverse));
  const routeHasConditional = Boolean(
    route?.some(
      (step) => step.edge.from.role === 'conditional' || step.edge.to.role === 'conditional'
    )
  );

  const showSelectionList =
    selectedEntries.length > 1 ||
    (multi && selectedEntries.length > 0) ||
    (selectedEntries.length === 1 && selectedEntries[0].id !== activeEntry?.id);

  const hasNonUseEdges =
    incomingEdges.some((edge) => edge.kind !== 'use') ||
    outgoingEdges.some((edge) => edge.kind !== 'use');

  useLayoutEffect(() => {
    const pendingTarget = pendingClearFocusRef.current;
    if (!pendingTarget) return;
    pendingClearFocusRef.current = null;
    if (pendingTarget.isConnected && document.activeElement !== pendingTarget) {
      pendingTarget.focus({ preventScroll: true });
    }
  }, [activeId, selectedIds.size, mode]);

  const handleClearSelectionClick = () => {
    const target: HTMLElement | null =
      mode === 'search'
        ? (searchInputRef.current ?? closeBtnRef.current)
        : closeBtnRef.current;
    pendingClearFocusRef.current = target;
    target?.focus({ preventScroll: true });
    onClearSelection();
  };

  const handleClearQuery = () => {
    setQuery('');
    setVisibleLimit(INITIAL_SEARCH_VISIBLE_LIMIT);
    searchInputRef.current?.focus({ preventScroll: true });
  };

  const handleLoadMore = () => {
    setVisibleLimit((prev) => prev + SEARCH_LOAD_MORE_STEP);
  };

  const remainingSearchCount = Math.max(0, searchResults.length - visibleSearchResults.length);
  const headingText =
    mode === 'search' ? '定理を探す' : activeEntry ? activeEntry.label : '項目の詳細';

  return (
    <aside
      className={`tapanel is-mode-${mode}`}
      aria-labelledby={headingId}
      data-tapanel-mode={mode}
    >
      <div className="tapanel-header">
        <div className="tapanel-header-title-wrap">
          <h2 id={headingId} className="tapanel-heading">
            {headingText}
          </h2>
          {mode === 'search' && (
            <span className="tapanel-header-meta">全{graph.allEntries.length}件</span>
          )}
          {mode === 'detail' && activeEntry && (
            <span className="tapanel-header-meta">{GUIDE_FIELDS[activeEntry.field]}</span>
          )}
        </div>
        <button
          ref={closeBtnRef}
          type="button"
          className="tapanel-close-btn"
          aria-label="パネルを閉じる"
          onClick={onClose}
        >
          <span aria-hidden="true">×</span>
          <span className="tapanel-close-label">閉じる</span>
        </button>
      </div>

      <div className="tapanel-body">
        {mode === 'search' ? (
          <>
            <div className="tapanel-search-bar">
              <input
                ref={searchInputRef}
                type="search"
                className="tapanel-search-input"
                aria-label="定理を番号・定理名・別名・数学分野で検索"
                placeholder="例：31.1、オイラー積、RH、解析"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoComplete="off"
                spellCheck={false}
              />
              {query.length > 0 && (
                <button
                  type="button"
                  className="tapanel-btn tapanel-btn--subtle"
                  onClick={handleClearQuery}
                >
                  解除
                </button>
              )}
            </div>

            {(multi || selectedEntries.length > 0) && (
              <div className="tapanel-selection-bar">
                <span className="tapanel-selection-summary">
                  {multi
                    ? `複数選択中（${selectedEntries.length}件）：選ぶと選択に追加されます`
                    : `選択中：${selectedEntries.length}件`}
                </span>
                {selectedEntries.length > 0 && (
                  <button
                    type="button"
                    className="tapanel-link-btn"
                    onClick={handleClearSelectionClick}
                  >
                    選択を解除
                  </button>
                )}
              </div>
            )}

            {isSearching ? (
              <div className="tapanel-section" aria-live="polite">
                {searchResults.length === 0 ? (
                  <div className="tapanel-empty-box">
                    <p className="tapanel-empty-text">
                      「{trimmedQuery}」に該当する項目はありません。
                    </p>
                    <p className="tapanel-empty-hint">
                      番号・定理名・別名・数学分野などで言い換えてお試しください。
                    </p>
                  </div>
                ) : (
                  <>
                    <p className="tapanel-result-count">
                      {searchResults.length}件該当
                      {visibleSearchResults.length < searchResults.length
                        ? `（最初の${visibleSearchResults.length}件を表示）`
                        : ''}
                    </p>
                    <ul className="tapanel-entry-list">
                      {visibleSearchResults.map((entry) => (
                        <li key={entry.id} className="tapanel-entry-item">
                          <SearchEntryButton
                            entry={entry}
                            isActive={activeId === entry.id}
                            isSelected={selectedIds.has(entry.id)}
                            isApexMilestone={entry.id === READING_PATH_TARGET_ID}
                            onJump={onJump}
                          />
                        </li>
                      ))}
                    </ul>
                    {remainingSearchCount > 0 && (
                      <button
                        type="button"
                        className="tapanel-btn tapanel-btn--full"
                        onClick={handleLoadMore}
                      >
                        {remainingSearchCount <= SEARCH_LOAD_MORE_STEP
                          ? `残り${remainingSearchCount}件を表示`
                          : `さらに${SEARCH_LOAD_MORE_STEP}件を表示（残り${remainingSearchCount}件）`}
                      </button>
                    )}
                  </>
                )}
              </div>
            ) : (
              <>
                <section className="tapanel-section" aria-label="主な節目への移動">
                  <div className="tapanel-section-head">
                    <h3 className="tapanel-section-title">主な節目へ移動</h3>
                    <span className="tapanel-section-note">押すと図で拡大します</span>
                  </div>
                  <ul className="tapanel-entry-list">
                    {quickJumpEntries.map((entry) => (
                      <li key={entry.id} className="tapanel-entry-item">
                        <SearchEntryButton
                          entry={entry}
                          isActive={activeId === entry.id}
                          isSelected={selectedIds.has(entry.id)}
                          isApexMilestone={entry.id === READING_PATH_TARGET_ID}
                          onJump={onJump}
                        />
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="tapanel-legend-box" aria-label="線の種類と図の見方">
                  <p className="tapanel-legend-note">
                    下から上へ積み上げ、最上段の頂点にリーマン予想（定義 17.3）を置いた図です。証明で使う実線矢印は手がかりから結論へおおむね下から上へ読みますが、発想・比較・応用・照合の線は向きや意味が異なり、すべてが証明の依存ではありません。
                  </p>
                  <div className="tapanel-legend-list">
                    {LINK_KIND_ORDER.map((kind) => (
                      <span key={kind} className={`tapanel-legend-item is-kind-${kind}`}>
                        <EdgeLineGlyph kind={kind} orientation="horizontal" />
                        <span>{LINK_KIND_META[kind].label}</span>
                      </span>
                    ))}
                  </div>
                </section>
              </>
            )}
          </>
        ) : (
          <>
            {activeEntry ? (
              <>
                <section
                  className={`tapanel-detail-card is-entry-${getEntryKind(activeEntry.id)} is-role-${activeEntry.role}`}
                  aria-label="選択中の項目の概要"
                >
                  <div className="tapanel-detail-meta">
                    <span className="tapanel-entry-code">{activeEntry.label}</span>
                    <span
                      className={`tapanel-chip is-role-${activeEntry.role}${
                        isDefEntry(activeEntry) ? ' is-def' : ''
                      }`}
                    >
                      {getRoleDisplayLabel(activeEntry)}
                    </span>
                    <span className="tapanel-chip is-field">
                      {GUIDE_FIELDS[activeEntry.field]}
                    </span>
                    {getEntryPageLabel(activeEntry.pageId) && (
                      <span className="tapanel-chip is-page">
                        {getEntryPageLabel(activeEntry.pageId)}
                      </span>
                    )}
                  </div>

                  <h3 className="tapanel-detail-title">
                    <InlineMathText text={activeEntry.title} />
                  </h3>

                  {getRoleNoticeText(activeEntry) && (
                    <p
                      className={`tapanel-role-notice is-role-${activeEntry.role}`}
                      data-tapanel-role-notice={activeEntry.role}
                    >
                      {getRoleNoticeText(activeEntry)}
                    </p>
                  )}

                  <p className="tapanel-detail-summary">
                    <InlineMathText text={activeEntry.summary} />
                  </p>

                  <div className="tapanel-action-group" role="group" aria-label="この項目の操作">
                    <div className="tapanel-action-grid">
                      <button
                        type="button"
                        className="tapanel-btn tapanel-btn--primary"
                        onClick={() => onJump(activeEntry.id)}
                      >
                        図でここへ拡大
                      </button>

                      {canUseRoute && (
                        <button
                          type="button"
                          className={`tapanel-btn${isRouteActive ? ' is-toggled' : ''}`}
                          aria-pressed={isRouteActive}
                          onClick={onToggleRoute}
                        >
                          {isRouteActive ? '図の道順を消す' : '道順を図に重ねる'}
                        </button>
                      )}
                    </div>

                    {canUseRoute && isRouteActive && route && (
                      <p className="tapanel-route-status">
                        リーマン予想までの読み方の一例（{route.length}個のつながり）を図に重ねています。
                        {routeHasNonUse ? '証明で使う矢印以外のつながりを含みます。' : ''}
                        {routeHasReverse
                          ? '応用先などから元の結果へさかのぼる箇所があります。'
                          : ''}
                        {routeHasConditional ? '仮定を置いた結果を含みます。' : ''}
                      </p>
                    )}

                    <div className="tapanel-action-subgrid">
                      <button
                        type="button"
                        className="tapanel-btn"
                        onClick={() => onOpenNeighbors(activeEntry.id)}
                      >
                        前後の図
                      </button>
                      {canUseRoute && (
                        <button
                          type="button"
                          className="tapanel-btn"
                          onClick={() => onOpenPath(activeEntry.id)}
                        >
                          縦の道順
                        </button>
                      )}
                      <button
                        type="button"
                        className="tapanel-btn tapanel-btn--accent"
                        onClick={() => onInspect(activeEntry.id)}
                      >
                        詳細と本文へ
                      </button>
                    </div>
                  </div>
                </section>

                <section className="tapanel-section" aria-label="直接のつながり">
                  {hasNonUseEdges && (
                    <p className="tapanel-edge-caution">
                      単線の実線矢印だけが証明で使う関係です。二重線の応用や、発想・比較・照合は証明の依存とは異なります。
                    </p>
                  )}

                  {incomingEdges.length === 0 ? (
                    <div className="tapanel-edge-empty-row">
                      <span className="tapanel-details-label">元の結果・手がかり</span>
                      <span className="tapanel-details-count">0件</span>
                    </div>
                  ) : (
                    <details className="tapanel-details" open>
                      <summary className="tapanel-details-summary">
                        <span className="tapanel-details-label">元の結果・手がかり</span>
                        <span className="tapanel-details-count">{incomingEdges.length}件</span>
                      </summary>
                      <ul className="tapanel-edge-list">
                        {incomingEdges.map((edge, idx) => (
                          <EdgeConnectionCard
                            key={`in-${edge.from.id}-${edge.kind}-${idx}`}
                            edge={edge}
                            direction="incoming"
                            isPeerSelected={selectedIds.has(edge.from.id)}
                            onJump={onJump}
                          />
                        ))}
                      </ul>
                    </details>
                  )}

                  {outgoingEdges.length === 0 ? (
                    <div className="tapanel-edge-empty-row">
                      <span className="tapanel-details-label">次の結果・展開</span>
                      <span className="tapanel-details-count">0件</span>
                    </div>
                  ) : (
                    <details className="tapanel-details" open>
                      <summary className="tapanel-details-summary">
                        <span className="tapanel-details-label">次の結果・展開</span>
                        <span className="tapanel-details-count">{outgoingEdges.length}件</span>
                      </summary>
                      <ul className="tapanel-edge-list">
                        {outgoingEdges.map((edge, idx) => (
                          <EdgeConnectionCard
                            key={`out-${edge.to.id}-${edge.kind}-${idx}`}
                            edge={edge}
                            direction="outgoing"
                            isPeerSelected={selectedIds.has(edge.to.id)}
                            onJump={onJump}
                          />
                        ))}
                      </ul>
                    </details>
                  )}
                </section>
              </>
            ) : (
              <>
                <section className="tapanel-empty-box" aria-label="図の見方と項目の選び方">
                  <p className="tapanel-empty-text">
                    図の項目を押すと、つながりが光り、ここに題名・要約・直接のつながりが表示されます。
                  </p>
                  <p className="tapanel-empty-hint">
                    ドラッグで移動し、拡大・縮小で全体を見渡せます。拡大するにつれて番号から定理名へと順に現れます。上部の「探す」から番号や名称、主な節目を選んで移動することもできます。
                  </p>
                  <p className="tapanel-empty-hint">
                    「複数選択」を使うと、複数の項目のつながりを同時に強調できます。選んだ項目からは「ここへ拡大」「前後の図」「縦の道順」「詳細と本文へ」に進めます。
                  </p>
                  {hasApexInGraph && (
                    <button
                      type="button"
                      className="tapanel-btn tapanel-btn--primary tapanel-empty-action"
                      onClick={() => onJump(READING_PATH_TARGET_ID)}
                    >
                      頂点の定義 17.3（リーマン予想）へ移動
                    </button>
                  )}
                </section>

                <section className="tapanel-legend-box" aria-label="線の種類と図の見方">
                  <p className="tapanel-legend-note">
                    下から上へ積み上げ、最上段の頂点にリーマン予想（定義 17.3）を置いた図です。証明で使う実線矢印は手がかりから結論へおおむね下から上へ読みますが、発想・比較・応用・照合の線は向きや意味が異なり、すべてが証明の依存ではありません。
                  </p>
                  <div className="tapanel-legend-list">
                    {LINK_KIND_ORDER.map((kind) => (
                      <span key={kind} className={`tapanel-legend-item is-kind-${kind}`}>
                        <EdgeLineGlyph kind={kind} orientation="horizontal" />
                        <span>{LINK_KIND_META[kind].label}</span>
                      </span>
                    ))}
                  </div>
                </section>
              </>
            )}

            {showSelectionList ? (
              <details className="tapanel-details tapanel-selection-details" open={multi || !activeEntry}>
                <summary className="tapanel-details-summary">
                  <span className="tapanel-details-label">複数選択中の項目</span>
                  <span className="tapanel-details-count">{selectedEntries.length}件</span>
                </summary>
                <div className="tapanel-selection-body">
                  <div className="tapanel-selection-actions">
                    <span className="tapanel-section-note">押すと図でその項目へ移動します</span>
                    <button
                      type="button"
                      className="tapanel-link-btn"
                      onClick={handleClearSelectionClick}
                    >
                      まとめて解除
                    </button>
                  </div>
                  <ul className="tapanel-selected-list">
                    {selectedEntries.map((entry) => {
                      const isCurrent = activeEntry?.id === entry.id;
                      return (
                        <li key={entry.id} className="tapanel-selected-item">
                          <button
                            type="button"
                            className={`tapanel-selected-btn${isCurrent ? ' is-active' : ''}`}
                            aria-current={isCurrent ? 'true' : undefined}
                            onClick={() => onJump(entry.id)}
                          >
                            <span className="tapanel-selected-top">
                              <span className="tapanel-entry-code">{entry.label}</span>
                              {isCurrent && <span className="tapanel-chip is-active">表示中</span>}
                            </span>
                            <span className="tapanel-selected-title">
                              <InlineMathText text={getPeerShortText(entry)} />
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </details>
            ) : multi ? (
              <p className="tapanel-multi-hint">
                複数選択中です。図の項目を押すと選択に追加され、ここに一覧表示されます。
              </p>
            ) : null}
          </>
        )}
      </div>
    </aside>
  );
}
