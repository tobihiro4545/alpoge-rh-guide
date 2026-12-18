import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { GuideEntry, GuideRole } from '../data/theoremGuide';
import type { GuideGraph } from './theoremGuideModel';
import { InlineMathText } from './TheoremBoardPrimitives';
import { buildTopicMap, type TopicBranch, type TopicGroup } from './theoremTopics';
import './TheoremTopicMap.css';

export interface TheoremTopicMapProps {
  graph: GuideGraph;
  expandedIds: ReadonlySet<string>;
  onToggle: (id: string) => void;
  onSelect: (id: string) => void;
  activeId?: string;
  selectedIds?: ReadonlySet<string>;
  board?: boolean;
  compact?: boolean;
}

type LayoutTier = 'wide' | 'compact' | 'stacked';
type BranchTone = 'left' | 'right' | 'aside';

const WIDE_MIN_WIDTH = 600;
const COMPACT_MIN_WIDTH = 336;
const APEX_EQUIV_ID = 'thm-31-1';
const APEX_REDUCTION_ID = 'thm-81-2';
const CH_82_83_RE = /^(?:thm|lem|prop|cor|def)-(?:82|83)-/;

const TEX_ARIA_REPLACEMENTS: ReadonlyArray<readonly [RegExp, string]> = [
  [/\\(?:operatorname\*?|text|mathrm|mathbf|mathit|mathsf|mathcal|mathbb|mathfrak|tilde|widetilde|hat|widehat|bar|overline|underline)\{([^{}]*)\}/g, '$1'],
  [/\\sqrt\{([^{}]*)\}/g, '√($1)'],
  [/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '($1)/($2)'],
  [/\\Theta\b/g, 'Θ'],
  [/\\Lambda\b/g, 'Λ'],
  [/\\Gamma\b/g, 'Γ'],
  [/\\Delta\b/g, 'Δ'],
  [/\\Omega\b/g, 'Ω'],
  [/\\alpha\b/g, 'α'],
  [/\\beta\b/g, 'β'],
  [/\\gamma\b/g, 'γ'],
  [/\\delta\b/g, 'δ'],
  [/\\(?:varepsilon|epsilon)\b/g, 'ε'],
  [/\\zeta\b/g, 'ζ'],
  [/\\eta\b/g, 'η'],
  [/\\(?:vartheta|theta)\b/g, 'θ'],
  [/\\lambda\b/g, 'λ'],
  [/\\mu\b/g, 'μ'],
  [/\\xi\b/g, 'ξ'],
  [/\\pi\b/g, 'π'],
  [/\\(?:varrho|rho)\b/g, 'ρ'],
  [/\\sigma\b/g, 'σ'],
  [/\\tau\b/g, 'τ'],
  [/\\(?:varphi|phi)\b/g, 'φ'],
  [/\\chi\b/g, 'χ'],
  [/\\psi\b/g, 'ψ'],
  [/\\omega\b/g, 'ω'],
  [/\\ell\b/g, 'l'],
  [/\\infty\b/g, '∞'],
  [/\\(?:leq|le)\b/g, '≤'],
  [/\\(?:geq|ge)\b/g, '≥'],
  [/\\(?:neq|ne)\b/g, '≠'],
  [/\\times\b/g, '×'],
  [/\\cdot\b/g, '・'],
  [/\\pm\b/g, '±'],
  [/\\(?:left|right|bigl|bigr|biggl|biggr|quad|qquad|displaystyle|textstyle)\b/g, ' ']
];

function toPlainAriaText(raw: string): string {
  let out = raw;
  for (const [pattern, replacement] of TEX_ARIA_REPLACEMENTS) {
    out = out.replace(pattern, replacement);
  }
  return out
    .replace(/\$/g, '')
    .replace(/\\[a-zA-Z]+/g, '')
    .replace(/[{}]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function getCompactRoleTag(role: GuideRole): { badge: string; aria: string; kind: string } | null {
  switch (role) {
    case 'source':
      return { badge: '文献', aria: '文献から使う', kind: 'source' };
    case 'mixed':
      return { badge: '文献併用', aria: '文献の結果を併用', kind: 'mixed' };
    case 'conditional':
      return { badge: '仮定あり', aria: '仮定を置いた比較', kind: 'conditional' };
    case 'book':
    default:
      return null;
  }
}

function getNonEmptyGroups(branch: TopicBranch | undefined): TopicGroup[] {
  if (!branch) return [];
  return branch.groups.filter((g) => g.entries.length > 0);
}

function getBranchEntryIds(branch: TopicBranch | undefined): Set<string> {
  const ids = new Set<string>();
  if (!branch) return ids;
  for (const group of branch.groups) {
    for (const entry of group.entries) {
      ids.add(entry.id);
    }
  }
  return ids;
}

function hasEdgeBetweenSets(
  graph: GuideGraph,
  fromIds: ReadonlySet<string>,
  toIds: ReadonlySet<string>,
  options?: { undirected?: boolean; useOnly?: boolean }
): boolean {
  const useOnly = Boolean(options?.useOnly);
  const checkDir = (src: ReadonlySet<string>, dst: ReadonlySet<string>): boolean => {
    for (const id of src) {
      const edges = graph.outgoingById.get(id);
      if (!edges) continue;
      for (const edge of edges) {
        if (useOnly && edge.kind !== 'use') continue;
        if (dst.has(edge.to.id)) return true;
      }
    }
    return false;
  };
  if (checkDir(fromIds, toIds)) return true;
  if (options?.undirected && checkDir(toIds, fromIds)) return true;
  return false;
}

function isConditionalPathGroup(group: TopicGroup): boolean {
  if (group.entries.length === 0) return false;
  return (
    group.entries.some((entry) => entry.role === 'conditional') ||
    group.entries.every((entry) => CH_82_83_RE.test(entry.id))
  );
}

function isEntryHighlighted(
  id: string,
  activeId: string | undefined,
  selectedIds: ReadonlySet<string> | undefined
): boolean {
  return activeId === id || Boolean(selectedIds?.has(id));
}

function ToggleSymbol({ open, small = false }: { open: boolean; small?: boolean }) {
  return (
    <span
      className={`ttm-toggle-icon${open ? ' is-open' : ''}${small ? ' is-small' : ''}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 12 12"
        width={small ? 10 : 12}
        height={small ? 10 : 12}
        fill="none"
        focusable="false"
      >
        <line
          x1="2.2"
          y1="6"
          x2="9.8"
          y2="6"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        {!open && (
          <line
            x1="6"
            y1="2.2"
            x2="6"
            y2="9.8"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        )}
      </svg>
    </span>
  );
}

function ArrowHeadSvg({ direction }: { direction: 'up' | 'down' }) {
  return (
    <svg
      className={`ttm-arrow-head is-${direction}`}
      viewBox="0 0 10 8"
      width="10"
      height="8"
      aria-hidden="true"
      focusable="false"
    >
      {direction === 'up' ? (
        <path d="M 5 0.5 L 9.2 7.5 L 5 5.8 L 0.8 7.5 Z" fill="currentColor" />
      ) : (
        <path d="M 5 7.5 L 9.2 0.5 L 5 2.2 L 0.8 0.5 Z" fill="currentColor" />
      )}
    </svg>
  );
}

function VerticalConnector({
  tone,
  ariaLabel
}: {
  tone: 'left' | 'right';
  ariaLabel: string;
}) {
  return (
    <div className={`ttm-vconn is-${tone}`} role="img" aria-label={ariaLabel}>
      <ArrowHeadSvg direction="up" />
      <span className="ttm-vconn-stem" aria-hidden="true" />
    </div>
  );
}

function sanitizeDomId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '_');
}

function getInitialLayoutTier(board: boolean, compact: boolean | undefined): LayoutTier {
  if (board) return compact ? 'compact' : 'wide';
  if (compact) return 'compact';
  if (typeof window === 'undefined') return 'wide';
  if (window.innerWidth < COMPACT_MIN_WIDTH) return 'stacked';
  if (window.innerWidth < WIDE_MIN_WIDTH) return 'compact';
  return 'wide';
}

export function TheoremTopicMap({
  graph,
  expandedIds,
  onToggle,
  onSelect,
  activeId,
  selectedIds,
  board = false,
  compact
}: TheoremTopicMapProps) {
  const rawUid = useId();
  const uid = rawUid.replace(/[^a-zA-Z0-9_-]/g, '');
  const rootRef = useRef<HTMLDivElement>(null);

  const [measuredTier, setMeasuredTier] = useState<LayoutTier>(() =>
    getInitialLayoutTier(board, compact)
  );

  const shouldMeasure = !board && !compact;

  useLayoutEffect(() => {
    if (!shouldMeasure) return;
    const el = rootRef.current;
    if (!el) return;
    const update = () => {
      const width = el.offsetWidth;
      if (width <= 0) return;
      const next: LayoutTier =
        width >= WIDE_MIN_WIDTH ? 'wide' : width >= COMPACT_MIN_WIDTH ? 'compact' : 'stacked';
      setMeasuredTier((prev) => (prev === next ? prev : next));
    };
    update();
  }, [shouldMeasure]);

  useEffect(() => {
    if (!shouldMeasure) return;
    const el = rootRef.current;
    if (!el) return;

    let rafId = 0;
    const measure = () => {
      rafId = 0;
      const width = el.offsetWidth;
      if (width <= 0) return;
      const next: LayoutTier =
        width >= WIDE_MIN_WIDTH ? 'wide' : width >= COMPACT_MIN_WIDTH ? 'compact' : 'stacked';
      setMeasuredTier((prev) => (prev === next ? prev : next));
    };
    const schedule = () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(measure);
    };

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null;
    ro?.observe(el);
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener('resize', schedule);
    };
  }, [shouldMeasure]);

  const layoutTier: LayoutTier = board
    ? compact
      ? 'compact'
      : 'wide'
    : compact
      ? 'compact'
      : measuredTier;

  const topicMap = useMemo(() => buildTopicMap(graph), [graph]);

  const model = useMemo(() => {
    const validBranches = topicMap.branches
      .map((branch) => {
        const groups = getNonEmptyGroups(branch);
        const totalEntries = groups.reduce((sum, g) => sum + g.entries.length, 0);
        if (groups.length === 0 || totalEntries === 0) return null;
        return {
          ...branch,
          groups,
          count: branch.count > 0 ? branch.count : totalEntries
        };
      })
      .filter((b): b is TopicBranch => b !== null);

    const byId = new Map<string, TopicBranch>(validBranches.map((b) => [b.id, b]));
    const errorBranch = byId.get('error');
    const primesBranch = byId.get('primes');
    const boundBranch = byId.get('bound');
    const toolsBranch = byId.get('tools');
    const compareBranch = byId.get('compare');
    const nextBranch = byId.get('next');

    const knownIds = new Set(['error', 'primes', 'bound', 'tools', 'compare', 'next']);
    const extraBranches = validBranches.filter((b) => !knownIds.has(b.id));

    const apex = topicMap.apex;
    const apexSet = apex ? new Set([apex.id]) : new Set<string>();

    const errorIds = getBranchEntryIds(errorBranch);
    const primesIds = getBranchEntryIds(primesBranch);
    const boundIds = getBranchEntryIds(boundBranch);
    const toolsIds = getBranchEntryIds(toolsBranch);

    const hasLeftApexEdge =
      Boolean(apex && errorBranch) &&
      hasEdgeBetweenSets(graph, errorIds, apexSet, { undirected: true });
    const hasRightApexEdge =
      Boolean(apex && boundBranch) &&
      hasEdgeBetweenSets(graph, boundIds, apexSet, { undirected: true });

    const equivEntry =
      hasLeftApexEdge &&
      errorIds.has(APEX_EQUIV_ID) &&
      hasEdgeBetweenSets(graph, new Set([APEX_EQUIV_ID]), apexSet, { undirected: true })
        ? graph.byId.get(APEX_EQUIV_ID)
        : undefined;

    const reductionEntry =
      hasRightApexEdge &&
      boundIds.has(APEX_REDUCTION_ID) &&
      hasEdgeBetweenSets(graph, new Set([APEX_REDUCTION_ID]), apexSet, { undirected: true })
        ? graph.byId.get(APEX_REDUCTION_ID)
        : undefined;

    const hasLeftVerticalEdge =
      Boolean(errorBranch && primesBranch) &&
      hasEdgeBetweenSets(graph, primesIds, errorIds);
    const hasRightVerticalEdge =
      Boolean(boundBranch && toolsBranch) &&
      hasEdgeBetweenSets(graph, toolsIds, boundIds);

    return {
      apex,
      errorBranch,
      primesBranch,
      boundBranch,
      toolsBranch,
      compareBranch,
      nextBranch,
      extraBranches,
      hasLeftApexEdge,
      hasRightApexEdge,
      equivEntry,
      reductionEntry,
      hasLeftVerticalEdge,
      hasRightVerticalEdge
    };
  }, [graph, topicMap]);

  const hasLeftCol = Boolean(model.errorBranch || model.primesBranch);
  const hasRightCol = Boolean(model.boundBranch || model.toolsBranch);
  const hasAnyMain = hasLeftCol || hasRightCol;
  const hasBothMain = hasLeftCol && hasRightCol;
  const asideBranches = [model.compareBranch, model.nextBranch].filter(
    (b): b is TopicBranch => b !== undefined
  );
  const hasAnyAside = asideBranches.length > 0 || model.extraBranches.length > 0;

  if (!model.apex && !hasAnyMain && !hasAnyAside) {
    return null;
  }

  const isStackedTier = layoutTier === 'stacked';
  const isTwoColMain = hasBothMain && !isStackedTier;

  const renderEntryButton = (entry: GuideEntry, tone: BranchTone) => {
    const isActive = activeId === entry.id;
    const isSelected = Boolean(selectedIds?.has(entry.id));
    const roleTag = getCompactRoleTag(entry.role);
    const displayText = entry.short || entry.title;
    const ariaParts = [entry.label, toPlainAriaText(displayText)];
    if (roleTag) ariaParts.push(roleTag.aria);
    if (isActive) ariaParts.push('現在表示中');
    else if (isSelected) ariaParts.push('選択中');

    return (
      <li key={entry.id} className="ttm-entry-item">
        <button
          type="button"
          className={`ttm-entry-btn is-${tone}${isActive ? ' is-active' : ''}${
            isSelected ? ' is-selected' : ''
          }`}
          data-topic-entry={entry.id}
          aria-pressed={isActive || isSelected}
          aria-current={isActive ? 'true' : undefined}
          aria-label={ariaParts.join('。')}
          onClick={() => onSelect(entry.id)}
        >
          <span className="ttm-entry-meta">
            <span className="ttm-entry-label">{entry.label}</span>
            {roleTag && (
              <span className={`ttm-role-tag is-${roleTag.kind}`}>{roleTag.badge}</span>
            )}
            {(isActive || isSelected) && (
              <span
                className={`ttm-select-dot${isActive ? ' is-active' : ''}`}
                aria-hidden="true"
              />
            )}
          </span>
          <span className="ttm-entry-short">
            <InlineMathText text={displayText} />
          </span>
        </button>
      </li>
    );
  };

  const renderGroup = (
    group: TopicGroup,
    tone: BranchTone,
    isCompareBranch: boolean,
    showCondBanner = false
  ) => {
    const isOpen = expandedIds.has(group.id);
    const isConditional = isCompareBranch && isConditionalPathGroup(group);
    const hasHighlightInside =
      !isOpen &&
      group.entries.some((entry) => isEntryHighlighted(entry.id, activeId, selectedIds));
    const entriesPanelId = `ttm-g-${uid}-${sanitizeDomId(group.id)}`;

    const groupAriaParts = [
      toPlainAriaText(group.title),
      `${group.entries.length}件`,
      isOpen ? '開いています' : '閉じています'
    ];
    if (isConditional) {
      groupAriaParts.splice(1, 0, '本筋とは別の条件付き構成');
    }

    return (
      <div
        key={group.id}
        className={`ttm-group is-${tone}${isOpen ? ' is-open' : ''}${
          isConditional ? ' is-conditional-path' : ''
        }${hasHighlightInside ? ' has-highlight' : ''}`}
      >
        <button
          type="button"
          className="ttm-group-toggle"
          data-topic-toggle={group.id}
          aria-expanded={isOpen}
          aria-controls={isOpen ? entriesPanelId : undefined}
          aria-label={groupAriaParts.join('、')}
          onClick={() => onToggle(group.id)}
        >
          <span className="ttm-group-head">
            <span className="ttm-group-title-wrap">
              {isConditional && showCondBanner && (
                <span className="ttm-cond-banner">本筋とは別の構成（条件付き）</span>
              )}
              <span className="ttm-group-title">{group.title}</span>
            </span>
            <span className="ttm-group-right">
              <span className="ttm-count-wrap">
                {hasHighlightInside && (
                  <span className="ttm-inside-dot" aria-hidden="true" />
                )}
                <span className="ttm-count-chip is-small">{group.entries.length}件</span>
              </span>
              <ToggleSymbol open={isOpen} small />
            </span>
          </span>
        </button>

        {isOpen && (
          <div id={entriesPanelId} className="ttm-group-entries-wrap">
            <ul className="ttm-entry-list">
              {group.entries.map((entry) => renderEntryButton(entry, tone))}
            </ul>
          </div>
        )}
      </div>
    );
  };

  const renderBranchCard = (
    branch: TopicBranch,
    tone: BranchTone,
    tier: 'upper' | 'lower' | 'aside'
  ) => {
    const isOpen = expandedIds.has(branch.id);
    const isCompareBranch = branch.id === 'compare';
    const hasHighlightInside =
      !isOpen &&
      branch.groups.some((group) =>
        group.entries.some((entry) => isEntryHighlighted(entry.id, activeId, selectedIds))
      );
    const bodyId = `ttm-b-${uid}-${sanitizeDomId(branch.id)}`;

    const normalGroups = isCompareBranch
      ? branch.groups.filter((g) => !isConditionalPathGroup(g))
      : branch.groups;
    const conditionalGroups = isCompareBranch
      ? branch.groups.filter((g) => isConditionalPathGroup(g))
      : [];

    const branchAriaLabel = [
      toPlainAriaText(branch.title),
      toPlainAriaText(branch.description),
      `${branch.count}件`,
      isOpen ? '開いています' : '閉じています'
    ]
      .filter(Boolean)
      .join('。');

    return (
      <div
        key={branch.id}
        className={`ttm-branch is-${tone} is-${tier}${isOpen ? ' is-open' : ''}${
          hasHighlightInside ? ' has-highlight' : ''
        }`}
      >
        <button
          type="button"
          className="ttm-branch-toggle"
          data-topic-toggle={branch.id}
          aria-expanded={isOpen}
          aria-controls={isOpen ? bodyId : undefined}
          aria-label={branchAriaLabel}
          onClick={() => onToggle(branch.id)}
        >
          <span className="ttm-branch-top">
            <span className="ttm-branch-title">{branch.title}</span>
            <span className="ttm-branch-controls">
              <span className="ttm-count-wrap">
                {hasHighlightInside && (
                  <span className="ttm-inside-dot" aria-hidden="true" />
                )}
                <span className="ttm-count-chip">{branch.count}件</span>
              </span>
              <ToggleSymbol open={isOpen} />
            </span>
          </span>
          {branch.description && (
            <span className="ttm-branch-desc">{branch.description}</span>
          )}
        </button>

        {isOpen && (
          <div id={bodyId} className="ttm-branch-body">
            <div className="ttm-groups-tree">
              {normalGroups.map((group) => renderGroup(group, tone, false))}
              {conditionalGroups.length > 0 && (
                <div className="ttm-cond-partition">
                  {normalGroups.length > 0 && (
                    <div className="ttm-cond-partition-head">
                      <span className="ttm-cond-partition-label">
                        本筋とは別の構成（条件付き）
                      </span>
                    </div>
                  )}
                  <div className="ttm-cond-partition-list">
                    {conditionalGroups.map((group) =>
                      renderGroup(group, tone, true, normalGroups.length === 0)
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  };

  const apex = model.apex;
  const isApexActive = apex ? activeId === apex.id : false;
  const isApexSelected = apex ? Boolean(selectedIds?.has(apex.id)) : false;

  const rightUsesSource =
    model.reductionEntry?.role === 'mixed' || model.reductionEntry?.role === 'source';

  const apexRelationSummary = (() => {
    const notes: string[] = [];
    if (model.equivEntry) {
      notes.push(`${model.equivEntry.label}：素数を数える誤差の評価による予想の言い換え`);
    }
    if (model.reductionEntry) {
      notes.push(
        rightUsesSource
          ? `${model.reductionEntry.label}：文献の結果を使い、法1の場合から予想を導く`
          : `${model.reductionEntry.label}：法1の場合から予想を導く`
      );
    }
    return notes.join('。');
  })();

  const leftApexMainText = model.equivEntry ? '予想の言い換え' : '';
  const leftApexSubText = model.equivEntry ? model.equivEntry.label : '';

  const rightApexMainText = model.reductionEntry
    ? rightUsesSource
      ? '文献を併用'
      : model.reductionEntry.label
    : '';
  const rightApexSubText =
    model.reductionEntry && rightUsesSource ? model.reductionEntry.label : '';

  const mainBranches = [
    model.errorBranch,
    model.primesBranch,
    model.boundBranch,
    model.toolsBranch
  ].filter((b): b is TopicBranch => b !== undefined);
  const isMainAllClosed = mainBranches.every((b) => !expandedIds.has(b.id));
  const isMainTwoTierAligned =
    isTwoColMain &&
    isMainAllClosed &&
    Boolean(model.errorBranch || model.boundBranch) &&
    Boolean(model.primesBranch || model.toolsBranch) &&
    (model.hasLeftVerticalEdge || model.hasRightVerticalEdge);
  const isAsideAllClosed = asideBranches.every((b) => !expandedIds.has(b.id));

  const hasDrawnApexLeft = Boolean(
    apex && model.hasLeftApexEdge && (!isStackedTier || leftApexMainText)
  );
  const hasDrawnApexRight = Boolean(
    apex && model.hasRightApexEdge && (!isStackedTier || rightApexMainText)
  );
  const hasDrawnAnyArrow =
    hasDrawnApexLeft ||
    hasDrawnApexRight ||
    model.hasLeftVerticalEdge ||
    model.hasRightVerticalEdge;
  const hasDrawnBiArrow = Boolean(hasDrawnApexLeft && model.equivEntry);

  const rootClasses = [
    'ttm-root',
    `is-${layoutTier}`,
    board ? 'is-board' : 'is-inline',
    board && compact ? 'is-board-compact' : ''
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div ref={rootRef} className={rootClasses}>
      <div className="ttm-canvas">
        {/* 最上段：頂点（リーマン予想） */}
        {apex && (
          <div className="ttm-apex-row">
            <button
              type="button"
              className={`ttm-apex-btn${isApexActive ? ' is-active' : ''}${
                isApexSelected ? ' is-selected' : ''
              }`}
              data-topic-entry={apex.id}
              aria-pressed={isApexActive || isApexSelected}
              aria-current={isApexActive ? 'true' : undefined}
              aria-label={[
                apex.label,
                'リーマン予想',
                'ゼータ関数の非自明な零点の実部はすべて 1/2 か',
                apexRelationSummary
              ]
                .filter(Boolean)
                .join('。')}
              onClick={() => onSelect(apex.id)}
            >
              <span className="ttm-apex-eyebrow">{apex.label}</span>
              <span className="ttm-apex-title">リーマン予想</span>
              <span className="ttm-apex-question">
                ゼータ関数の非自明な零点の実部はすべて<span className="ttm-nowrap"> 1/2 か</span>
              </span>
            </button>
          </div>
        )}

        {/* 頂点から左右2列（または単一列）への接続帯 */}
        {apex && hasAnyMain && !isStackedTier && (model.hasLeftApexEdge || model.hasRightApexEdge) && (
          <div
            className={`ttm-apex-connectors${isTwoColMain ? ' is-two-col' : ' is-single-col'}`}
            aria-hidden="true"
          >
            {isTwoColMain ? (
              <>
                <div className="ttm-aconn-cell is-left">
                  {model.hasLeftApexEdge && (
                    <>
                      <span className="ttm-crank is-left-upper" />
                      <span
                        className={`ttm-crank is-left-lower${
                          model.equivEntry ? '' : ' is-plain-bottom'
                        }`}
                      />
                      <span className="ttm-aconn-head is-left-top">
                        <ArrowHeadSvg direction="up" />
                      </span>
                      {model.equivEntry && (
                        <span className="ttm-aconn-head is-left-bottom">
                          <ArrowHeadSvg direction="down" />
                        </span>
                      )}
                      {leftApexMainText && (
                        <span className="ttm-aconn-badge is-left">
                          <span className="ttm-aconn-main">{leftApexMainText}</span>
                          {leftApexSubText && (
                            <span className="ttm-aconn-sub">{leftApexSubText}</span>
                          )}
                        </span>
                      )}
                    </>
                  )}
                </div>
                <div className="ttm-aconn-cell is-right">
                  {model.hasRightApexEdge && (
                    <>
                      <span className="ttm-crank is-right-upper" />
                      <span className="ttm-crank is-right-lower" />
                      <span className="ttm-aconn-head is-right-top">
                        <ArrowHeadSvg direction="up" />
                      </span>
                      {rightApexMainText && (
                        <span
                          className={`ttm-aconn-badge is-right${
                            rightUsesSource ? ' is-source-note' : ''
                          }`}
                        >
                          <span className="ttm-aconn-main">{rightApexMainText}</span>
                          {rightApexSubText && (
                            <span className="ttm-aconn-sub">{rightApexSubText}</span>
                          )}
                        </span>
                      )}
                    </>
                  )}
                </div>
              </>
            ) : (
              <div
                className={`ttm-aconn-single is-${model.hasLeftApexEdge ? 'left' : 'right'}`}
              >
                <span className="ttm-aconn-single-line">
                  <ArrowHeadSvg direction="up" />
                  <span className="ttm-aconn-single-stem" />
                  {model.hasLeftApexEdge && model.equivEntry && <ArrowHeadSvg direction="down" />}
                </span>
                {(model.hasLeftApexEdge ? leftApexMainText : rightApexMainText) && (
                  <span
                    className={`ttm-aconn-badge is-${model.hasLeftApexEdge ? 'left' : 'right'}${
                      !model.hasLeftApexEdge && rightUsesSource ? ' is-source-note' : ''
                    }`}
                  >
                    <span className="ttm-aconn-main">
                      {model.hasLeftApexEdge ? leftApexMainText : rightApexMainText}
                    </span>
                    {(model.hasLeftApexEdge ? leftApexSubText : rightApexSubText) && (
                      <span className="ttm-aconn-sub">
                        {model.hasLeftApexEdge ? leftApexSubText : rightApexSubText}
                      </span>
                    )}
                  </span>
                )}
              </div>
            )}
          </div>
        )}

        {/* 本筋の2列（左：青系 / 右：青緑系） */}
        {hasAnyMain && (
          <div
            className={`ttm-main-grid${isTwoColMain ? ' is-two-col' : ' is-one-col'}${
              isTwoColMain && isMainAllClosed ? ' is-all-closed' : ''
            }${isMainTwoTierAligned ? ' is-two-tier-aligned' : ''}`}
          >
            {hasLeftCol && (
              <div className="ttm-col is-left">
                {isStackedTier && apex && model.hasLeftApexEdge && leftApexMainText && (
                  <div className="ttm-stacked-link is-left" aria-hidden="true">
                    <span className="ttm-stacked-arrow">{model.equivEntry ? '↕' : '↑'}</span>
                    <span>
                      {leftApexMainText}
                      {leftApexSubText ? `（${leftApexSubText}）` : ''}
                    </span>
                  </div>
                )}
                {model.errorBranch && renderBranchCard(model.errorBranch, 'left', 'upper')}
                {model.hasLeftVerticalEdge && (
                  <VerticalConnector
                    tone="left"
                    ariaLabel="素数とゼータ関数から素数を数える誤差へ進む流れ"
                  />
                )}
                {model.primesBranch && renderBranchCard(model.primesBranch, 'left', 'lower')}
              </div>
            )}

            {hasRightCol && (
              <div className="ttm-col is-right">
                {isStackedTier && apex && model.hasRightApexEdge && rightApexMainText && (
                  <div className="ttm-stacked-link is-right" aria-hidden="true">
                    <span className="ttm-stacked-arrow">↑</span>
                    <span>
                      {rightApexMainText}
                      {rightApexSubText ? `（${rightApexSubText}）` : ''}
                    </span>
                  </div>
                )}
                {model.boundBranch && renderBranchCard(model.boundBranch, 'right', 'upper')}
                {model.hasRightVerticalEdge && (
                  <VerticalConnector
                    tone="right"
                    ariaLabel="零点を絞る条件と道具から誤差を上から抑える流れ"
                  />
                )}
                {model.toolsBranch && renderBranchCard(model.toolsBranch, 'right', 'lower')}
              </div>
            )}
          </div>
        )}

        {/* 下段の別帯：比較・検証・応用（本筋への論証の矢印は引かない） */}
        {hasAnyAside && (
          <div className="ttm-aside-band">
            <div className="ttm-aside-head">
              <span className="ttm-aside-heading">比較・検証・応用</span>
              <span className="ttm-aside-sub">本筋の論証とは別に参照</span>
            </div>
            {asideBranches.length > 0 && (
              <div
                className={`ttm-aside-grid${
                  asideBranches.length >= 2 && !isStackedTier ? ' is-two-col' : ' is-one-col'
                }${asideBranches.length >= 2 && !isStackedTier && isAsideAllClosed ? ' is-all-closed' : ''}`}
              >
                {asideBranches.map((branch) => renderBranchCard(branch, 'aside', 'aside'))}
              </div>
            )}
            {model.extraBranches.length > 0 && (
              <div className="ttm-extra-grid">
                {model.extraBranches.map((branch) => renderBranchCard(branch, 'aside', 'aside'))}
              </div>
            )}
          </div>
        )}

        {/* 短い注 */}
        {hasDrawnAnyArrow && (
          <p className="ttm-footnote">
            {hasDrawnBiArrow
              ? '矢印は下から上へたどる。両向きの矢印は、同じ主張を別の言葉で表したことを示す。'
              : '矢印は下から上へたどる。'}
          </p>
        )}
      </div>
    </div>
  );
}
