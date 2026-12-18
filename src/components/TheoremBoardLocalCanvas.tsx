import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState
} from 'react';
import { GUIDE_FIELDS, type LinkKind } from '../data/theoremGuide';
import {
  getEntryKind,
  getEntryPageLabel,
  getRoleDisplayLabel,
  isDefEntry,
  LINK_KIND_META,
  LINK_KIND_ORDER,
  type GuideGraph,
  type ResolvedGuideEdge
} from './theoremGuideModel';
import {
  EdgeLineGlyph,
  getLogicalRelativeBox,
  InlineMathText
} from './TheoremBoardPrimitives';
import { READING_PATH_TARGET_ID } from './TheoremReadingPath';

export interface TheoremBoardLocalCanvasProps {
  graph: GuideGraph;
  itemId: string;
  isShrunk: boolean;
  onSelectItem: (id: string) => void;
  onFocusCenter: () => void;
  onOpenReadingPath?: () => void;
  onContentSizeChange?: (size: { width: number; height: number }) => void;
}

interface LocalCurvePath {
  key: string;
  kind: LinkKind;
  d: string;
  dSecondary?: string;
  arrowPoints?: string;
}

interface LocalGeometry {
  width: number;
  height: number;
  curves: LocalCurvePath[];
}

function buildSmoothVerticalCurve(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  ctrlYOffset = 0
): string {
  const span = Math.max(0, y1 - y2);
  const dy = Math.max(24, span * 0.48);
  const c1y = y1 - dy + ctrlYOffset;
  const c2y = y2 + dy + ctrlYOffset;
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${x1.toFixed(1)} ${c1y.toFixed(
    1
  )} ${x2.toFixed(1)} ${c2y.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

function createCurvePath(
  key: string,
  kind: LinkKind,
  x1: number,
  y1: number,
  x2: number,
  y2: number
): LocalCurvePath {
  if (kind === 'apply') {
    const startLineY = y1 - 1.5;
    const tipY = y2 + 3.5;
    const endLineY = tipY + 7;
    const baseY = tipY + 8.2;
    const offset = 1.9;
    const effSpan = Math.max(0, startLineY - endLineY);
    const dy = Math.max(24, effSpan * 0.48);
    // 中央点 (t = 0.5) の法線に合わせて制御点をわずかにずらし、横広がりでも二重線の間隔を一定に保つ
    const tx = 1.5 * (x2 - x1);
    const ty = -1.5 * Math.max(1, effSpan - dy);
    const tangentLen = Math.hypot(tx, ty) || 1;
    const nx = ty / tangentLen;
    const ny = -tx / tangentLen;
    const nyOffset = ((4 / 3) * offset * ny) / (1 + Math.abs(nx));

    return {
      key,
      kind,
      d: buildSmoothVerticalCurve(x1 - offset, startLineY, x2 - offset, endLineY, nyOffset),
      dSecondary: buildSmoothVerticalCurve(
        x1 + offset,
        startLineY,
        x2 + offset,
        endLineY,
        -nyOffset
      ),
      arrowPoints: `${x2.toFixed(1)},${tipY.toFixed(1)} ${(x2 - 4.3).toFixed(1)},${baseY.toFixed(
        1
      )} ${(x2 + 4.3).toFixed(1)},${baseY.toFixed(1)}`
    };
  }

  const startGap = kind === 'compare' ? 4.8 : 1.5;
  const endGap = 4.5;
  return {
    key,
    kind,
    d: buildSmoothVerticalCurve(x1, y1 - startGap, x2, y2 + endGap)
  };
}

function distributeAnchors(left: number, right: number, count: number): number[] {
  if (count <= 0) return [];
  const span = right - left;
  const mid = (left + right) / 2;
  if (count === 1 || span <= 24) {
    return Array.from({ length: count }, () => mid);
  }
  const pad = Math.min(34, span * 0.12);
  const maxSpread = Math.max(0, span - pad * 2);
  const desiredSpread = Math.min(maxSpread, (count - 1) * 52);
  const start = mid - desiredSpread / 2;
  return Array.from({ length: count }, (_, i) => start + (desiredSpread * i) / (count - 1));
}

function LocalPeerCard({
  edge,
  direction,
  index,
  onSelectItem
}: {
  edge: ResolvedGuideEdge;
  direction: 'incoming' | 'outgoing';
  index: number;
  onSelectItem: (id: string) => void;
}) {
  const peer = direction === 'incoming' ? edge.from : edge.to;
  const kindMeta = LINK_KIND_META[edge.kind];
  const roleLabel = getRoleDisplayLabel(peer);
  const showRoleHint = isDefEntry(peer) || peer.role !== 'book';
  const attrKey = `${direction === 'incoming' ? 'in' : 'out'}-${index}`;

  const peerHead = (
    <span className="tbl-peer-main">
      <span className="tbl-peer-meta">
        <span className="tg-entry-label">{peer.label}</span>
        <span className="tg-meta-chip">{GUIDE_FIELDS[peer.field]}</span>
        {showRoleHint && <span className="tg-meta-chip is-role">{roleLabel}</span>}
      </span>
      <span className="tbl-peer-title">
        <InlineMathText text={peer.title} />
      </span>
    </span>
  );

  const relationBand = (
    <span className={`tbl-peer-relation is-${direction} is-kind-${edge.kind}`}>
      <span className="tbl-peer-relation-head">
        <EdgeLineGlyph kind={edge.kind} orientation="vertical" />
        <span className={`tg-kind-tag is-kind-${edge.kind}`}>{kindMeta.label}</span>
      </span>
      <span className="tbl-peer-why">{edge.why}</span>
    </span>
  );

  return (
    <li className="tbl-edge-item">
      <button
        type="button"
        data-tbl-edge={attrKey}
        className={`tbl-peer-card is-${direction} is-kind-${edge.kind}`}
        aria-label={`${peer.label}。${kindMeta.label}。${edge.why}。選ぶとこの項目を中心に表示`}
        onClick={() => onSelectItem(peer.id)}
      >
        {direction === 'incoming' ? (
          <>
            {relationBand}
            {peerHead}
          </>
        ) : (
          <>
            {peerHead}
            {relationBand}
          </>
        )}
      </button>
    </li>
  );
}

export function TheoremBoardLocalCanvas({
  graph,
  itemId,
  isShrunk,
  onSelectItem,
  onFocusCenter,
  onOpenReadingPath,
  onContentSizeChange
}: TheoremBoardLocalCanvasProps) {
  const rawUid = useId();
  const uid = rawUid.replace(/[^a-zA-Z0-9_-]/g, '');

  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const onContentSizeChangeRef = useRef(onContentSizeChange);
  onContentSizeChangeRef.current = onContentSizeChange;
  const lastReportedSizeRef = useRef<{ width: number; height: number }>({ width: 0, height: 0 });

  const [geometry, setGeometry] = useState<LocalGeometry>({
    width: 0,
    height: 0,
    curves: []
  });

  const entry = graph.byId.get(itemId);
  const incomingEdges = entry ? (graph.incomingById.get(entry.id) ?? []) : [];
  const outgoingEdges = entry ? (graph.outgoingById.get(entry.id) ?? []) : [];

  const computeGeometry = useCallback(() => {
    const rootEl = rootRef.current;
    const stageEl = stageRef.current;
    if (!rootEl || !stageEl || !entry) return;

    const width = stageEl.clientWidth;
    const height = stageEl.clientHeight;
    if (width <= 0 || height <= 0) return;

    const centerEl = stageEl.querySelector<HTMLElement>('[data-tbl-center="true"]');
    const curves: LocalCurvePath[] = [];

    if (centerEl) {
      const centerBox = getLogicalRelativeBox(centerEl, stageEl);

      if (incomingEdges.length > 0) {
        const anchors = distributeAnchors(centerBox.left, centerBox.right, incomingEdges.length);
        incomingEdges.forEach((edge, idx) => {
          const cardEl = stageEl.querySelector<HTMLElement>(`[data-tbl-edge="in-${idx}"]`);
          if (!cardEl) return;
          const cardBox = getLogicalRelativeBox(cardEl, stageEl);
          if (cardBox.top <= centerBox.bottom + 4) return;
          curves.push(
            createCurvePath(
              `in-${edge.from.id}-${edge.kind}-${idx}`,
              edge.kind,
              cardBox.cx,
              cardBox.top,
              anchors[idx],
              centerBox.bottom
            )
          );
        });
      }

      if (outgoingEdges.length > 0) {
        const anchors = distributeAnchors(centerBox.left, centerBox.right, outgoingEdges.length);
        outgoingEdges.forEach((edge, idx) => {
          const cardEl = stageEl.querySelector<HTMLElement>(`[data-tbl-edge="out-${idx}"]`);
          if (!cardEl) return;
          const cardBox = getLogicalRelativeBox(cardEl, stageEl);
          if (centerBox.top <= cardBox.bottom + 4) return;
          curves.push(
            createCurvePath(
              `out-${edge.to.id}-${edge.kind}-${idx}`,
              edge.kind,
              anchors[idx],
              centerBox.top,
              cardBox.cx,
              cardBox.bottom
            )
          );
        });
      }
    }

    setGeometry((prev) => {
      if (
        prev.width === width &&
        prev.height === height &&
        prev.curves.length === curves.length &&
        prev.curves.every(
          (c, i) =>
            c.key === curves[i].key &&
            c.kind === curves[i].kind &&
            c.d === curves[i].d &&
            c.dSecondary === curves[i].dSecondary &&
            c.arrowPoints === curves[i].arrowPoints
        )
      ) {
        return prev;
      }
      return { width, height, curves };
    });

    const rootWidth = rootEl.offsetWidth;
    const rootHeight = rootEl.offsetHeight;
    if (
      rootWidth > 0 &&
      rootHeight > 0 &&
      (lastReportedSizeRef.current.width !== rootWidth ||
        lastReportedSizeRef.current.height !== rootHeight)
    ) {
      lastReportedSizeRef.current = { width: rootWidth, height: rootHeight };
      onContentSizeChangeRef.current?.({ width: rootWidth, height: rootHeight });
    }
  }, [entry, incomingEdges, outgoingEdges]);

  useLayoutEffect(() => {
    lastReportedSizeRef.current = { width: 0, height: 0 };
    computeGeometry();
  }, [computeGeometry, itemId]);

  useEffect(() => {
    const rootEl = rootRef.current;
    const stageEl = stageRef.current;
    if (!rootEl || !stageEl || !entry) return;

    let rafId = 0;
    const scheduleMeasure = () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        computeGeometry();
      });
    };

    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            scheduleMeasure();
          })
        : null;
    const centerEl = stageEl.querySelector<HTMLElement>('[data-tbl-center="true"]');
    const edgeLists = stageEl.querySelectorAll<HTMLElement>('.tbl-edge-list');
    if (ro) {
      ro.observe(rootEl);
      ro.observe(stageEl);
      if (centerEl) {
        ro.observe(centerEl);
      }
      edgeLists.forEach((listEl) => {
        ro.observe(listEl);
      });
    }

    const mo =
      typeof MutationObserver !== 'undefined'
        ? new MutationObserver(() => {
            scheduleMeasure();
          })
        : null;
    if (mo && typeof document !== 'undefined') {
      mo.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-font-size', 'data-theme']
      });
    }

    let cancelled = false;
    if (typeof document !== 'undefined' && typeof document.fonts?.ready?.then === 'function') {
      document.fonts.ready.then(
        () => {
          if (!cancelled) scheduleMeasure();
        },
        () => {
          // ignore font readiness errors
        }
      );
    }

    return () => {
      cancelled = true;
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      ro?.disconnect();
      mo?.disconnect();
    };
  }, [computeGeometry, entry]);

  if (!entry) {
    return null;
  }

  const pageLabel = getEntryPageLabel(entry.pageId);
  const markerUse = `tbl-m-use-${uid}`;
  const markerIdea = `tbl-m-idea-${uid}`;
  const markerCompareEnd = `tbl-m-cmp-end-${uid}`;
  const markerCompareStart = `tbl-m-cmp-start-${uid}`;
  const markerVerify = `tbl-m-verify-${uid}`;

  const stageClass = [
    'tbl-stage',
    incomingEdges.length === 0 ? 'is-empty-in' : '',
    outgoingEdges.length === 0 ? 'is-empty-out' : '',
    incomingEdges.length >= 4 ? 'is-wide-in' : '',
    outgoingEdges.length >= 4 ? 'is-wide-out' : ''
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div ref={rootRef} className="tbl-board">
      <div className="tbl-topbar">
        <p className="tbl-direction-note">下から上へ。手がかりが下、その先が上です</p>
        <div className="tbl-legend" aria-label="関係の線種と意味">
          <span className="tbl-legend-caption">線種：</span>
          {LINK_KIND_ORDER.map((kind) => (
            <span key={kind} className={`tbl-legend-item is-kind-${kind}`}>
              <EdgeLineGlyph kind={kind} orientation="horizontal" />
              <span>{LINK_KIND_META[kind].label}</span>
            </span>
          ))}
        </div>
      </div>

      <div ref={stageRef} className={stageClass}>
        {geometry.width > 0 && geometry.height > 0 && geometry.curves.length > 0 && (
          <svg
            className="tbl-edges-svg"
            viewBox={`0 0 ${geometry.width} ${geometry.height}`}
            width={geometry.width}
            height={geometry.height}
            aria-hidden="true"
            focusable="false"
          >
            <defs>
              <marker
                id={markerUse}
                className="tbl-marker-use"
                viewBox="0 0 10 8"
                refX="7.8"
                refY="4"
                markerWidth="9"
                markerHeight="8"
                orient="auto"
                markerUnits="userSpaceOnUse"
              >
                <path d="M 1 0.8 L 8.8 4 L 1 7.2 Z" />
              </marker>
              <marker
                id={markerIdea}
                className="tbl-marker-idea"
                viewBox="0 0 10 10"
                refX="7.6"
                refY="5"
                markerWidth="9"
                markerHeight="9"
                orient="auto"
                markerUnits="userSpaceOnUse"
              >
                <path d="M 1.8 1.5 L 8.1 5 L 1.8 8.5" />
              </marker>
              <marker
                id={markerCompareEnd}
                className="tbl-marker-compare"
                viewBox="0 0 10 10"
                refX="7.6"
                refY="5"
                markerWidth="9"
                markerHeight="9"
                orient="auto"
                markerUnits="userSpaceOnUse"
              >
                <path d="M 1.8 1.5 L 8.1 5 L 1.8 8.5" />
              </marker>
              <marker
                id={markerCompareStart}
                className="tbl-marker-compare"
                viewBox="0 0 10 10"
                refX="2.4"
                refY="5"
                markerWidth="9"
                markerHeight="9"
                orient="auto"
                markerUnits="userSpaceOnUse"
              >
                <path d="M 8.2 1.5 L 1.9 5 L 8.2 8.5" />
              </marker>
              <marker
                id={markerVerify}
                className="tbl-marker-verify"
                viewBox="0 0 12 10"
                refX="10.2"
                refY="5"
                markerWidth="11"
                markerHeight="9"
                orient="auto"
                markerUnits="userSpaceOnUse"
              >
                <polygon points="10.5,5 6,1.6 1.5,5 6,8.4" />
              </marker>
            </defs>

            {geometry.curves.map((curve) => {
              if (curve.kind === 'apply' && curve.dSecondary && curve.arrowPoints) {
                return (
                  <g key={curve.key} className="tbl-curve-group is-kind-apply">
                    <path d={curve.d} className="tbl-curve-path is-kind-apply" />
                    <path d={curve.dSecondary} className="tbl-curve-path is-kind-apply" />
                    <polygon points={curve.arrowPoints} className="tbl-curve-arrow-apply" />
                  </g>
                );
              }

              const markerEnd =
                curve.kind === 'use'
                  ? `url(#${markerUse})`
                  : curve.kind === 'idea'
                    ? `url(#${markerIdea})`
                    : curve.kind === 'compare'
                      ? `url(#${markerCompareEnd})`
                      : curve.kind === 'verify'
                        ? `url(#${markerVerify})`
                        : undefined;
              const markerStart =
                curve.kind === 'compare' ? `url(#${markerCompareStart})` : undefined;

              return (
                <path
                  key={curve.key}
                  d={curve.d}
                  className={`tbl-curve-path is-kind-${curve.kind}`}
                  markerStart={markerStart}
                  markerEnd={markerEnd}
                />
              );
            })}
          </svg>
        )}

        <section className="tbl-col is-outgoing" aria-label="次の結果・展開">
          <div className="tbl-col-head is-outgoing">
            <span className="tbl-col-title">次の結果・展開</span>
            <span className="tbl-col-count">{outgoingEdges.length}件</span>
          </div>
          {outgoingEdges.length === 0 ? (
            <p className="tbl-empty-note">この図で選んだ次の結果・展開はありません。</p>
          ) : (
            <ul className="tbl-edge-list">
              {outgoingEdges.map((edge, idx) => (
                <LocalPeerCard
                  key={`out-${edge.to.id}-${edge.kind}-${idx}`}
                  edge={edge}
                  direction="outgoing"
                  index={idx}
                  onSelectItem={onSelectItem}
                />
              ))}
            </ul>
          )}
        </section>

        <div className="tbl-col is-center">
          <article
            data-tbl-center="true"
            className={`tbl-center-card is-entry-${getEntryKind(entry.id)}${
              isShrunk ? ' is-zoomable' : ''
            }`}
            aria-label={`選択中の項目：${entry.label}`}
            onClick={(e) => {
              if (!isShrunk) return;
              if ((e.target as HTMLElement | null)?.closest('button, a')) return;
              onFocusCenter();
            }}
          >
            <div className="tbl-center-meta">
              <span className="tbl-center-label">{entry.label}</span>
              <span className="tg-meta-chip is-role">{getRoleDisplayLabel(entry)}</span>
              <span className="tg-meta-chip">{GUIDE_FIELDS[entry.field]}</span>
              {pageLabel && <span className="tg-meta-chip is-chapter">{pageLabel}</span>}
            </div>

            <h3 className="tbl-center-title">
              <InlineMathText text={entry.title} />
            </h3>

            <p className="tbl-center-summary">{entry.summary}</p>

            {entry.id !== READING_PATH_TARGET_ID &&
              graph.byId.has(READING_PATH_TARGET_ID) &&
              onOpenReadingPath && (
                <div className="tbl-center-path-row">
                  <button
                    type="button"
                    className="tbl-path-btn"
                    aria-label={`${entry.label}からリーマン予想までの読み進め方の道順を見る`}
                    onClick={onOpenReadingPath}
                  >
                    <svg
                      className="tbl-path-btn-icon"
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
                    <span className="tbl-path-btn-label">リーマン予想までの道順</span>
                    <span className="tbl-path-btn-arrow" aria-hidden="true">
                      →
                    </span>
                  </button>
                </div>
              )}

            <div className="tbl-center-footer">
              <span className="tbl-center-counts">
                手がかり {incomingEdges.length}件 ／ その先 {outgoingEdges.length}件
              </span>
              <button
                type="button"
                className={`tbl-zoom-read-btn${isShrunk ? '' : ' is-hidden'}`}
                disabled={!isShrunk}
                tabIndex={isShrunk ? 0 : -1}
                aria-hidden={!isShrunk}
                onClick={onFocusCenter}
              >
                拡大して読む
              </button>
            </div>
          </article>
        </div>

        <section className="tbl-col is-incoming" aria-label="元の結果・手がかり">
          {incomingEdges.length === 0 ? (
            <p className="tbl-empty-note">この図で選んだ元の結果・手がかりはありません。</p>
          ) : (
            <ul className="tbl-edge-list">
              {incomingEdges.map((edge, idx) => (
                <LocalPeerCard
                  key={`in-${edge.from.id}-${edge.kind}-${idx}`}
                  edge={edge}
                  direction="incoming"
                  index={idx}
                  onSelectItem={onSelectItem}
                />
              ))}
            </ul>
          )}
          <div className="tbl-col-head is-incoming">
            <span className="tbl-col-title">元の結果・手がかり</span>
            <span className="tbl-col-count">{incomingEdges.length}件</span>
          </div>
        </section>
      </div>
    </div>
  );
}
