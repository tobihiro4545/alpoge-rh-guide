import { memo, useId, useMemo, type MouseEvent as ReactMouseEvent } from 'react';
import {
  GUIDE_FIELDS,
  type GuideField,
  type GuideRole,
  type LinkKind
} from '../data/theoremGuide';
import type { AtlasEdge, AtlasLayout, AtlasNode } from './theoremAtlasLayout';
import {
  getEntryKind,
  getRoleDisplayLabel,
  isDefEntry
} from './theoremGuideModel';
import { READING_PATH_TARGET_ID, type ReadingStep } from './TheoremReadingPath';
import './TheoremAtlasCanvas.css';

export interface TheoremAtlasCanvasProps {
  layout: AtlasLayout;
  activeId?: string;
  selectedIds: ReadonlySet<string>;
  route?: readonly ReadingStep[];
  onSelect: (id: string, additive: boolean) => void;
}

type FieldTone =
  | 'classical'
  | 'analysis'
  | 'reduction'
  | 'algebra'
  | 'tools'
  | 'logic';

const FIELD_TONE_MAP: Readonly<Record<GuideField, FieldTone>> = {
  arith: 'classical',
  prime: 'classical',
  zeta: 'classical',
  dirichlet: 'classical',
  analysis: 'analysis',
  complex: 'analysis',
  harmonic: 'analysis',
  lattice: 'reduction',
  auto: 'reduction',
  algebra: 'algebra',
  curve: 'algebra',
  number: 'algebra',
  linear: 'tools',
  comb: 'tools',
  logic: 'logic'
};

const MILESTONE_IDS: ReadonlySet<string> = new Set([
  'thm-2-1',
  'thm-4-3',
  'thm-5-1',
  'thm-27-1',
  'thm-31-1',
  'def-50-1',
  'cor-51-1',
  'thm-75-3',
  'thm-79-3',
  'thm-80-1',
  'thm-81-1',
  'thm-81-2',
  'thm-85-1'
]);

const COMPACT_ROLE_CHIP: Readonly<Record<GuideRole, string>> = {
  book: '',
  source: '文献',
  mixed: '文献併用',
  conditional: '仮定あり'
};

function getShortEntryNumber(label: string): string {
  const trimmed = label.trim();
  const stripped = trimmed.replace(
    /^(?:定理|補題|命題|系|定義|予想)[\s\u3000]+/,
    ''
  );
  if (stripped && stripped !== trimmed) {
    return stripped;
  }
  const numMatch = trimmed.match(/([A-Za-z]\.\d+|\d+(?:\.\d+)+)$/);
  return numMatch ? numMatch[1] : trimmed;
}

interface MarkerIdSet {
  base: Readonly<Record<LinkKind, string>>;
  baseCompareStart: string;
  hi: Readonly<Record<LinkKind, string>>;
  hiCompareStart: string;
  rt: Readonly<Record<LinkKind, string>>;
  rtCompareStart: string;
}

function buildMarkerIds(uid: string): MarkerIdSet {
  return {
    base: {
      use: `ta-m-use-${uid}`,
      idea: `ta-m-idea-${uid}`,
      compare: `ta-m-cmp-e-${uid}`,
      apply: `ta-m-apply-${uid}`,
      verify: `ta-m-verify-${uid}`
    },
    baseCompareStart: `ta-m-cmp-s-${uid}`,
    hi: {
      use: `ta-m-use-hi-${uid}`,
      idea: `ta-m-idea-hi-${uid}`,
      compare: `ta-m-cmp-e-hi-${uid}`,
      apply: `ta-m-apply-hi-${uid}`,
      verify: `ta-m-verify-hi-${uid}`
    },
    hiCompareStart: `ta-m-cmp-s-hi-${uid}`,
    rt: {
      use: `ta-m-use-rt-${uid}`,
      idea: `ta-m-idea-rt-${uid}`,
      compare: `ta-m-cmp-e-rt-${uid}`,
      apply: `ta-m-apply-rt-${uid}`,
      verify: `ta-m-verify-rt-${uid}`
    },
    rtCompareStart: `ta-m-cmp-s-rt-${uid}`
  };
}

function renderMarkerDefsForTier(
  tierClass: string,
  ids: Readonly<Record<LinkKind, string>>,
  compareStartId: string,
  scale: number
) {
  const wUse = 10 * scale;
  const hUse = 8 * scale;
  const wChev = 10 * scale;
  const hChev = 10 * scale;
  const wApply = 14 * scale;
  const hApply = 10 * scale;
  const wVerify = 12 * scale;
  const hVerify = 10 * scale;

  return (
    <>
      <marker
        id={ids.use}
        className={`ta-marker ta-marker-use ${tierClass}`}
        viewBox="0 0 10 8"
        refX="8.2"
        refY="4"
        markerWidth={wUse}
        markerHeight={hUse}
        orient="auto"
        markerUnits="userSpaceOnUse"
        overflow="visible"
      >
        <path d="M 1 0.8 L 8.9 4 L 1 7.2 Z" />
      </marker>

      <marker
        id={ids.idea}
        className={`ta-marker ta-marker-idea ${tierClass}`}
        viewBox="0 0 10 10"
        refX="7.8"
        refY="5"
        markerWidth={wChev}
        markerHeight={hChev}
        orient="auto"
        markerUnits="userSpaceOnUse"
        overflow="visible"
      >
        <path d="M 1.8 1.5 L 8.2 5 L 1.8 8.5" />
      </marker>

      <marker
        id={ids.compare}
        className={`ta-marker ta-marker-compare ${tierClass}`}
        viewBox="0 0 10 10"
        refX="7.8"
        refY="5"
        markerWidth={wChev}
        markerHeight={hChev}
        orient="auto"
        markerUnits="userSpaceOnUse"
        overflow="visible"
      >
        <path d="M 1.8 1.5 L 8.2 5 L 1.8 8.5" />
      </marker>

      <marker
        id={compareStartId}
        className={`ta-marker ta-marker-compare ta-marker-compare-start ${tierClass}`}
        viewBox="0 0 10 10"
        refX="2.2"
        refY="5"
        markerWidth={wChev}
        markerHeight={hChev}
        orient="auto"
        markerUnits="userSpaceOnUse"
        overflow="visible"
      >
        <path d="M 8.2 1.5 L 1.8 5 L 8.2 8.5" />
      </marker>

      <marker
        id={ids.apply}
        className={`ta-marker ta-marker-apply ${tierClass}`}
        viewBox="0 0 14 10"
        refX="12.2"
        refY="5"
        markerWidth={wApply}
        markerHeight={hApply}
        orient="auto"
        markerUnits="userSpaceOnUse"
        overflow="visible"
      >
        <line x1="0.8" y1="3.3" x2="5.4" y2="3.3" />
        <line x1="0.8" y1="6.7" x2="5.4" y2="6.7" />
        <path d="M 5.1 1.4 L 13 5 L 5.1 8.6 Z" />
      </marker>

      <marker
        id={ids.verify}
        className={`ta-marker ta-marker-verify ${tierClass}`}
        viewBox="0 0 12 10"
        refX="10.4"
        refY="5"
        markerWidth={wVerify}
        markerHeight={hVerify}
        orient="auto"
        markerUnits="userSpaceOnUse"
        overflow="visible"
      >
        <polygon points="10.8,5 6.1,1.6 1.4,5 6.1,8.4" />
      </marker>
    </>
  );
}

const AtlasEdgeMarkers = memo(function AtlasEdgeMarkers({
  markers
}: {
  markers: MarkerIdSet;
}) {
  return (
    <defs>
      {renderMarkerDefsForTier('is-tier-base', markers.base, markers.baseCompareStart, 0.96)}
      {renderMarkerDefsForTier('is-tier-hi', markers.hi, markers.hiCompareStart, 1.18)}
      {renderMarkerDefsForTier('is-tier-rt', markers.rt, markers.rtCompareStart, 1.34)}
    </defs>
  );
});

const AtlasBaseEdge = memo(function AtlasBaseEdge({
  item,
  isDirect,
  isRoute,
  isRouteReverse,
  markers
}: {
  item: AtlasEdge;
  isDirect: boolean;
  isRoute: boolean;
  isRouteReverse: boolean;
  markers: MarkerIdSet;
}) {
  const kind = item.edge.kind;
  const className = [
    'ta-edge',
    `is-kind-${kind}`,
    isDirect ? 'is-direct' : '',
    isRoute ? 'is-route' : '',
    isRouteReverse ? 'is-route-reverse' : ''
  ]
    .filter(Boolean)
    .join(' ');

  const markerStart =
    kind === 'compare' ? `url(#${markers.baseCompareStart})` : undefined;
  const markerEnd = `url(#${markers.base[kind]})`;

  return (
    <path
      d={item.d}
      className={className}
      data-atlas-edge={item.id}
      data-atlas-kind={kind}
      markerStart={markerStart}
      markerEnd={markerEnd}
    />
  );
});

interface AtlasNodeCardProps {
  node: AtlasNode;
  isActive: boolean;
  isSelected: boolean;
  isNeighbor: boolean;
  routeStep: number | undefined;
  isTabStop: boolean;
  onSelect: (id: string, additive: boolean) => void;
}

const AtlasNodeCard = memo(function AtlasNodeCard({
  node,
  isActive,
  isSelected,
  isNeighbor,
  routeStep,
  isTabStop,
  onSelect
}: AtlasNodeCardProps) {
  const { entry } = node;
  const entryKind = getEntryKind(entry.id);
  const fieldName = GUIDE_FIELDS[entry.field];
  const fieldTone = FIELD_TONE_MAP[entry.field];
  const isApex = entry.id === READING_PATH_TARGET_ID;
  const isMilestone = !isApex && MILESTONE_IDS.has(entry.id);
  const isOnRoute = routeStep !== undefined;

  const roleChip = isApex
    ? '頂点'
    : isDefEntry(entry)
      ? '定式化'
      : COMPACT_ROLE_CHIP[entry.role];

  const statusTag = isActive ? '選択中' : isSelected ? '注目' : '';
  const shortNumber = getShortEntryNumber(entry.label);
  const hoverTitle = entry.short
    ? `${entry.label}：${entry.short}`
    : entry.label;

  const ariaParts = [
    isApex ? '頂点・リーマン予想' : '',
    entry.label,
    entry.short,
    `分野：${fieldName}`,
    getRoleDisplayLabel(entry),
    isActive ? '現在選択中' : '',
    isSelected && !isActive ? '複数選択中' : '',
    isOnRoute ? `予想までの道順 ${routeStep}番目` : '',
    isNeighbor && !isActive && !isSelected ? '選択項目と直接つながる項目' : ''
  ];
  const ariaLabel = ariaParts.filter(Boolean).join('。');

  const className = [
    'ta-node',
    `is-entry-${entryKind}`,
    `is-role-${entry.role}`,
    `is-tone-${fieldTone}`,
    isApex ? 'is-apex' : '',
    isMilestone ? 'is-milestone' : '',
    isActive ? 'is-active' : '',
    isSelected ? 'is-selected' : '',
    isNeighbor ? 'is-neighbor' : '',
    isOnRoute ? 'is-on-route' : ''
  ]
    .filter(Boolean)
    .join(' ');

  const handleClick = (e: ReactMouseEvent<HTMLButtonElement>) => {
    onSelect(entry.id, e.shiftKey || e.ctrlKey || e.metaKey);
  };

  return (
    <button
      type="button"
      className={className}
      style={{
        left: `${node.x}px`,
        top: `${node.y}px`,
        width: `${node.width}px`,
        height: `${node.height}px`
      }}
      data-atlas-id={entry.id}
      data-atlas-field={entry.field}
      data-atlas-role={entry.role}
      data-atlas-kind={entryKind}
      data-atlas-apex={isApex ? 'true' : undefined}
      data-atlas-milestone={isMilestone ? 'true' : undefined}
      data-atlas-active={isActive ? 'true' : undefined}
      data-atlas-selected={isSelected ? 'true' : undefined}
      data-atlas-route-step={isOnRoute ? String(routeStep) : undefined}
      aria-pressed={isActive || isSelected}
      aria-current={isActive ? 'true' : undefined}
      aria-label={ariaLabel}
      title={hoverTitle}
      tabIndex={isTabStop ? 0 : -1}
      onClick={handleClick}
    >
      <span className="ta-node-head">
        <span className="ta-node-label-group">
          {isApex && (
            <span className="ta-apex-mark" aria-hidden="true">
              ◆
            </span>
          )}
          <span className="ta-node-label">{entry.label}</span>
          <span className="ta-node-num" aria-hidden="true">
            {shortNumber}
          </span>
        </span>

        <span className="ta-node-badges">
          {roleChip && (
            <span
              className={`ta-role-chip is-role-${entry.role}${isApex ? ' is-apex' : ''}${
                isDefEntry(entry) && !isApex ? ' is-def' : ''
              }`}
            >
              {roleChip}
            </span>
          )}
          {isOnRoute && (
            <span className="ta-route-step" aria-hidden="true">
              {routeStep}
            </span>
          )}
        </span>
      </span>

      <span className="ta-node-short">{entry.short}</span>

      <span className="ta-node-foot">
        <span className="ta-node-field">
          <span className="ta-field-dot" aria-hidden="true" />
          <span className="ta-field-name">{fieldName}</span>
        </span>
        {statusTag && (
          <span className={`ta-status-tag${isActive ? ' is-active' : ' is-selected'}`}>
            {statusTag}
          </span>
        )}
      </span>
    </button>
  );
});

const TheoremAtlasCanvasInner = memo(function TheoremAtlasCanvasInner({
  layout,
  activeId,
  selectedIds,
  route,
  onSelect
}: TheoremAtlasCanvasProps) {
  const rawUid = useId();
  const uid = rawUid.replace(/[^a-zA-Z0-9_-]/g, '');
  const markers = useMemo(() => buildMarkerIds(uid), [uid]);

  const tabStopId = useMemo(() => {
    if (activeId && layout.byId.has(activeId)) {
      return activeId;
    }
    if (layout.byId.has(READING_PATH_TARGET_ID)) {
      return READING_PATH_TARGET_ID;
    }
    return layout.nodes[0]?.id;
  }, [activeId, layout]);

  const emphasis = useMemo(() => {
    const focusIds = new Set<string>();
    if (activeId && layout.byId.has(activeId)) {
      focusIds.add(activeId);
    }
    for (const id of selectedIds) {
      if (layout.byId.has(id)) {
        focusIds.add(id);
      }
    }

    const routeExactMap = new Map<string, boolean>();
    const routePairMap = new Map<string, boolean>();
    const routeNodeSteps = new Map<string, number>();

    if (route && route.length > 0) {
      const firstStep = route[0];
      const startId = firstStep.reverse
        ? firstStep.edge.to.id
        : firstStep.edge.from.id;
      routeNodeSteps.set(startId, 1);

      route.forEach((step, idx) => {
        const pairKey = `${step.edge.from.id}>${step.edge.to.id}`;
        const exactKey = `${pairKey}>${step.edge.kind}`;
        if (!routeExactMap.has(exactKey)) {
          routeExactMap.set(exactKey, step.reverse);
        }
        if (!routePairMap.has(pairKey)) {
          routePairMap.set(pairKey, step.reverse);
        }

        const nextId = step.reverse ? step.edge.from.id : step.edge.to.id;
        if (!routeNodeSteps.has(nextId)) {
          routeNodeSteps.set(nextId, idx + 2);
        }
      });
    }

    const directEdgeIds = new Set<string>();
    const routeEdgeReverseById = new Map<string, boolean>();
    const neighborIds = new Set<string>();
    const directOverlayEdges: AtlasEdge[] = [];
    const routeOverlayEdges: Array<{ item: AtlasEdge; reverse: boolean }> = [];

    for (const item of layout.edges) {
      const fromId = item.edge.from.id;
      const toId = item.edge.to.id;
      const pairKey = `${fromId}>${toId}`;
      const exactKey = `${pairKey}>${item.edge.kind}`;

      const routeReverse =
        routeExactMap.get(exactKey) ?? routePairMap.get(pairKey);

      const isDirect = focusIds.has(fromId) || focusIds.has(toId);
      if (isDirect) {
        directEdgeIds.add(item.id);
        if (!focusIds.has(fromId)) {
          neighborIds.add(fromId);
        }
        if (!focusIds.has(toId)) {
          neighborIds.add(toId);
        }
      }

      if (routeReverse !== undefined) {
        routeEdgeReverseById.set(item.id, routeReverse);
        routeOverlayEdges.push({ item, reverse: routeReverse });
      } else if (isDirect) {
        directOverlayEdges.push(item);
      }
    }

    const hasFocus = focusIds.size > 0 || routeEdgeReverseById.size > 0;

    return {
      hasFocus,
      directEdgeIds,
      routeEdgeReverseById,
      routeNodeSteps,
      neighborIds,
      directOverlayEdges,
      routeOverlayEdges
    };
  }, [activeId, selectedIds, route, layout]);

  const hasValidSize = layout.width > 0 && layout.height > 0;
  const hasOverlay =
    emphasis.directOverlayEdges.length > 0 ||
    emphasis.routeOverlayEdges.length > 0;

  return (
    <div
      className={`ta-canvas${emphasis.hasFocus ? ' has-focus' : ''}${
        emphasis.routeOverlayEdges.length > 0 ? ' has-route' : ''
      }`}
      style={{
        width: `${layout.width}px`,
        height: `${layout.height}px`
      }}
      data-atlas-canvas="true"
      data-atlas-has-focus={emphasis.hasFocus ? 'true' : undefined}
      role="region"
      aria-label="定理のつながり全体図"
    >
      {hasValidSize && (
        <svg
          className="ta-edges-svg"
          width={layout.width}
          height={layout.height}
          viewBox={`0 0 ${layout.width} ${layout.height}`}
          aria-hidden="true"
          focusable="false"
        >
          <AtlasEdgeMarkers markers={markers} />

          <g className="ta-edges-base">
            {layout.edges.map((item) => {
              const routeReverse = emphasis.routeEdgeReverseById.get(item.id);
              return (
                <AtlasBaseEdge
                  key={item.id}
                  item={item}
                  isDirect={emphasis.directEdgeIds.has(item.id)}
                  isRoute={routeReverse !== undefined}
                  isRouteReverse={routeReverse ?? false}
                  markers={markers}
                />
              );
            })}
          </g>

          {hasOverlay && (
            <g className="ta-edges-overlay">
              {emphasis.directOverlayEdges.map((item) => {
                const kind = item.edge.kind;
                const markerStart =
                  kind === 'compare'
                    ? `url(#${markers.hiCompareStart})`
                    : undefined;
                const markerEnd = `url(#${markers.hi[kind]})`;

                return (
                  <g key={`hi-${item.id}`} className={`ta-edge-hi-group is-kind-${kind}`}>
                    <path d={item.d} className="ta-edge-halo is-direct" />
                    <path
                      d={item.d}
                      className={`ta-edge-hi is-direct is-kind-${kind}`}
                      markerStart={markerStart}
                      markerEnd={markerEnd}
                    />
                    {kind === 'apply' && (
                      <path
                        d={item.d}
                        className="ta-edge-apply-inner is-direct"
                      />
                    )}
                  </g>
                );
              })}

              {emphasis.routeOverlayEdges.map(({ item, reverse }) => {
                const kind = item.edge.kind;
                const markerStart =
                  kind === 'compare'
                    ? `url(#${markers.rtCompareStart})`
                    : undefined;
                const markerEnd = `url(#${markers.rt[kind]})`;
                const revClass = reverse ? ' is-reverse' : '';

                return (
                  <g
                    key={`rt-${item.id}`}
                    className={`ta-edge-rt-group is-kind-${kind}${revClass}`}
                  >
                    <path
                      d={item.d}
                      className={`ta-edge-halo is-route${revClass}`}
                    />
                    <path
                      d={item.d}
                      className={`ta-edge-hi is-route is-kind-${kind}${revClass}`}
                      markerStart={markerStart}
                      markerEnd={markerEnd}
                    />
                    {kind === 'apply' && (
                      <path
                        d={item.d}
                        className={`ta-edge-apply-inner is-route${revClass}`}
                      />
                    )}
                  </g>
                );
              })}
            </g>
          )}
        </svg>
      )}

      {layout.nodes.map((node) => (
        <AtlasNodeCard
          key={node.id}
          node={node}
          isActive={activeId === node.id}
          isSelected={selectedIds.has(node.id)}
          isNeighbor={emphasis.neighborIds.has(node.id)}
          routeStep={emphasis.routeNodeSteps.get(node.id)}
          isTabStop={node.id === tabStopId}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
});

export function TheoremAtlasCanvas(props: TheoremAtlasCanvasProps) {
  return <TheoremAtlasCanvasInner {...props} />;
}
