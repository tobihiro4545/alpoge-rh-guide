import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState
} from 'react';
import { RESULTS } from 'virtual:theorem-guide';
import type { GuideEntry } from '../data/theoremGuide';
import { getLogicalRelativeBox, type LogicalBox } from './TheoremBoardPrimitives';
import './TheoremOverview.css';

export interface TheoremOverviewProps {
  selectedId?: string;
  onSelect: (id: string) => void;
  layoutMode?: 'auto' | 'wide';
  boardMode?: boolean;
  onContentSizeChange?: (size: { width: number; height: number }) => void;
}

interface NodeCopy {
  id: string;
  title: string;
  sub: string;
  roleTag?: string;
  compactSub?: string;
}

type Box = LogicalBox;

interface RenderedPath {
  key: string;
  d: string;
  tone: 'left' | 'right' | 'equiv';
  dashed: boolean;
  arrowStart?: boolean;
  arrowEnd?: boolean;
}

interface RenderedChip {
  key: string;
  text: string;
  x: number;
  y: number;
  tone: 'left' | 'right' | 'join';
}

interface LayoutGeometry {
  width: number;
  height: number;
  paths: RenderedPath[];
  chips: RenderedChip[];
}

const APEX_ID = 'def-17-3';

const LEFT_NODES: readonly NodeCopy[] = [
  {
    id: 'thm-31-1',
    title: '素数を数える誤差と予想は同値',
    sub: 'π(x) と Li(x) の差が O(√x log x)'
  },
  {
    id: 'thm-27-1',
    title: 'フォン・マンゴルトの明示公式',
    sub: '素数冪の重み付き階段を主項と零点の波で表す'
  },
  {
    id: 'thm-5-1',
    title: '対数微分と素数冪の重み',
    sub: 's > 1 で素数冪の重みを関数から取り出す'
  },
  {
    id: 'thm-4-3',
    title: 'ゼータ関数のオイラー積',
    sub: 's > 1 で逆数のべきの和を素数ごとの積へ'
  },
  {
    id: 'thm-2-1',
    title: '素因数分解の一意性',
    sub: '2以上の整数を素数の積に分ける。順序を除き一通り'
  }
];

const LEFT_CHAIN_EDGES: ReadonlyArray<readonly [from: string, to: string]> = [
  ['thm-2-1', 'thm-4-3'],
  ['thm-4-3', 'thm-5-1'],
  ['thm-5-1', 'thm-27-1'],
  ['thm-27-1', 'thm-31-1']
];

const RIGHT_NODE_MAP: Record<string, NodeCopy> = {
  'thm-81-2': {
    id: 'thm-81-2',
    title: 'ディリクレ L 関数の予想へ',
    sub: '文献の結果を併用した本筋の到達点'
  },
  'thm-81-1': {
    id: 'thm-81-1',
    title: 'ひねった残差の片側上界',
    sub: '十分大きいすべての実数 u で残差を上から評価',
    compactSub: '十分大きいすべての u で'
  },
  'cor-51-1': {
    id: 'cor-51-1',
    title: '片側上界から零点を退ける帰着',
    sub: '1/2 < β < 1 の各 β でひねり側の非消滅も併用',
    compactSub: '1/2 < β < 1 の各 β でひねり側の非消滅も使う'
  },
  'thm-80-1': {
    id: 'thm-80-1',
    title: '上下界をつき合わせる主要不等式',
    sub: '同じ列で上下を比べて合計残差をしぼる'
  },
  'thm-75-3': {
    id: 'thm-75-3',
    title: '送った先の体積を測る',
    sub: 'A・Bで像の体積の二乗に共通の対数上界 c と分母の費用 δ を得る',
    compactSub: 'A・Bで共通の対数上界 c と分母の費用 δ を得る'
  },
  'thm-79-3': {
    id: 'thm-79-3',
    title: '同じ列での算術的な下限',
    sub: 'Cで c + 2δ の下限を得る。分母の費用を二重に数える',
    compactSub: 'Cで c + 2δ の下限を得る。費用を二重に数える'
  }
};

const ASIDE_NODES: readonly NodeCopy[] = [
  {
    id: 'thm-41-2',
    roleTag: '対比',
    title: '奇標数の二重被覆の曲線版リーマン予想',
    sub: '有限体では成り立つが整数へは移せない',
    compactSub: '有限体での対比'
  },
  {
    id: 'thm-83-1',
    roleTag: '別経路・仮定あり',
    title: '長い窓からの別経路',
    sub: '(H12) と主要不等式 (M) を仮定する比較経路',
    compactSub: '(H12) と (M) を仮定'
  },
  {
    id: 'thm-85-1',
    roleTag: '照合',
    title: '形式化した命題と本文の照合',
    sub: '4命題は何を主張するか'
  },
  {
    id: 'thm-87-2',
    roleTag: '応用',
    title: '算術級数の素数分布へ戻る',
    sub: '法 q を固定した素数個数の誤差（√x log x 規模）',
    compactSub: '固定法の素数個数の誤差'
  }
];

const WIDE_STAGE_MIN_WIDTH = 740;
const WIDE_HORIZONTAL_PADDING = 16 * 2;
const WIDE_ROOT_BREAKPOINT = WIDE_STAGE_MIN_WIDTH + WIDE_HORIZONTAL_PADDING;
const ARROW_END_GAP = 5;
const ARROW_START_GAP = 5;
const STEM_START_GAP = 3;

function buildOrthogonalPath(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  midY: number,
  radius = 10
): string {
  if (Math.abs(x2 - x1) < 1.5) {
    return `M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  }
  const dy1 = Math.abs(y1 - midY);
  const dy2 = Math.abs(midY - y2);
  const dx = Math.abs(x2 - x1);
  const r = Math.max(0, Math.min(radius, dy1 * 0.45, dy2 * 0.45, dx * 0.45));
  const dirX = x2 > x1 ? 1 : -1;
  const dirY1 = midY < y1 ? -1 : 1;
  const dirY2 = y2 < midY ? -1 : 1;

  return [
    `M ${x1.toFixed(1)} ${y1.toFixed(1)}`,
    `L ${x1.toFixed(1)} ${(midY - dirY1 * r).toFixed(1)}`,
    `Q ${x1.toFixed(1)} ${midY.toFixed(1)} ${(x1 + dirX * r).toFixed(1)} ${midY.toFixed(1)}`,
    `L ${(x2 - dirX * r).toFixed(1)} ${midY.toFixed(1)}`,
    `Q ${x2.toFixed(1)} ${midY.toFixed(1)} ${x2.toFixed(1)} ${(midY + dirY2 * r).toFixed(1)}`,
    `L ${x2.toFixed(1)} ${y2.toFixed(1)}`
  ].join(' ');
}

function buildBranchToJoinPath(
  x1: number,
  y1: number,
  joinX: number,
  joinY: number,
  radius = 10
): string {
  const dx = Math.abs(joinX - x1);
  const dy = Math.abs(y1 - joinY);
  if (dx < 1.5) {
    return `M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${joinX.toFixed(1)} ${joinY.toFixed(1)}`;
  }
  const r = Math.max(0, Math.min(radius, dx * 0.45, dy * 0.45));
  const dirX = joinX > x1 ? 1 : -1;
  const dirY = joinY < y1 ? -1 : 1;

  return [
    `M ${x1.toFixed(1)} ${y1.toFixed(1)}`,
    `L ${x1.toFixed(1)} ${(joinY - dirY * r).toFixed(1)}`,
    `Q ${x1.toFixed(1)} ${joinY.toFixed(1)} ${(x1 + dirX * r).toFixed(1)} ${joinY.toFixed(1)}`,
    `L ${joinX.toFixed(1)} ${joinY.toFixed(1)}`
  ].join(' ');
}

export function TheoremOverview({
  selectedId,
  onSelect,
  layoutMode = 'auto',
  boardMode = false,
  onContentSizeChange
}: TheoremOverviewProps) {
  const rawUid = useId();
  const uid = rawUid.replace(/[^a-zA-Z0-9_-]/g, '');
  const headingId = `to-heading-${uid}`;
  const asideHeadingId = `to-aside-heading-${uid}`;

  const entryMap = useMemo(() => {
    const map = new Map<string, GuideEntry>();
    for (const item of RESULTS) {
      map.set(item.id, item);
    }
    return map;
  }, []);

  const has = useCallback((id: string) => entryMap.has(id), [entryMap]);
  const getLabel = useCallback((id: string) => entryMap.get(id)?.label ?? '', [entryMap]);

  const hasApex = has(APEX_ID);
  const visibleLeftNodes = useMemo(
    () => LEFT_NODES.filter((node) => entryMap.has(node.id)),
    [entryMap]
  );
  const hasRightTop = has('thm-81-2');
  const hasRight81_1 = has('thm-81-1');
  const hasRight51_1 = has('cor-51-1');
  const hasRightMidPair = hasRight81_1 || hasRight51_1;
  const hasRight80_1 = has('thm-80-1');
  const hasRight75_3 = has('thm-75-3');
  const hasRight79_3 = has('thm-79-3');
  const hasRightBottomPair = hasRight75_3 || hasRight79_3;
  const hasAnyRight = hasRightTop || hasRightMidPair || hasRight80_1 || hasRightBottomPair;
  const hasAnyLeft = visibleLeftNodes.length > 0;

  const visibleAsideNodes = useMemo(
    () => ASIDE_NODES.filter((node) => entryMap.has(node.id)),
    [entryMap]
  );

  const hasAnyVisibleNode =
    hasApex || hasAnyLeft || hasAnyRight || visibleAsideNodes.length > 0;

  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const topRowRef = useRef<HTMLDivElement>(null);
  const leftAnchorRef = useRef<HTMLButtonElement>(null);
  const rightAnchorRef = useRef<HTMLButtonElement>(null);
  const onContentSizeChangeRef = useRef(onContentSizeChange);
  onContentSizeChangeRef.current = onContentSizeChange;
  const lastReportedSizeRef = useRef<{ width: number; height: number }>({ width: 0, height: 0 });

  const [autoIsWide, setAutoIsWide] = useState<boolean>(() =>
    layoutMode === 'wide' ? true : typeof window !== 'undefined' ? window.innerWidth >= 840 : true
  );
  const isWide = layoutMode === 'wide' ? true : autoIsWide;
  const [geometry, setGeometry] = useState<LayoutGeometry>({
    width: 0,
    height: 0,
    paths: [],
    chips: []
  });

  const computeGeometry = useCallback(() => {
    const rootEl = rootRef.current;
    const stageEl = stageRef.current;
    if (!rootEl || !stageEl) return;

    const rootWidth = rootEl.offsetWidth;
    const rootHeight = rootEl.offsetHeight;
    if (rootWidth <= 0) return;

    const nextWide = layoutMode === 'wide' ? true : rootWidth >= WIDE_ROOT_BREAKPOINT;
    if (layoutMode !== 'wide' && nextWide !== autoIsWide) {
      setAutoIsWide(nextWide);
      return;
    }

    const width = stageEl.clientWidth;
    const height = stageEl.clientHeight;
    if (width <= 0 || height <= 0) return;

    const boxes: Record<string, Box> = {};
    const nodeEls = stageEl.querySelectorAll<HTMLElement>('[data-guide-node]');
    nodeEls.forEach((el) => {
      const id = el.getAttribute('data-guide-node');
      if (id) {
        boxes[id] = getLogicalRelativeBox(el, stageEl);
      }
    });

    const paths: RenderedPath[] = [];
    const chips: RenderedChip[] = [];

    // 1. 左経路の縦接続（下から上へ、両端が存在するペアのみ）
    for (const [fromId, toId] of LEFT_CHAIN_EDGES) {
      const fromBox = boxes[fromId];
      const toBox = boxes[toId];
      if (!fromBox || !toBox) continue;
      const midY = (fromBox.top + toBox.bottom) / 2;
      paths.push({
        key: `${fromId}->${toId}`,
        d: buildOrthogonalPath(
          fromBox.cx,
          fromBox.top - STEM_START_GAP,
          toBox.cx,
          toBox.bottom + ARROW_END_GAP,
          midY
        ),
        tone: 'left',
        dashed: true,
        arrowEnd: true
      });
    }

    // 2. 右経路の下段合流（thm-75-3 & thm-79-3 -> thm-80-1）
    const box75 = boxes['thm-75-3'];
    const box79 = boxes['thm-79-3'];
    const box80 = boxes['thm-80-1'];
    if (box80) {
      if (box75 && box79) {
        const childTop = Math.min(box75.top, box79.top);
        const joinY = box80.bottom + (childTop - box80.bottom) * 0.54;
        paths.push({
          key: 'thm-75-3->join-80',
          d: buildBranchToJoinPath(box75.cx, box75.top - STEM_START_GAP, box80.cx, joinY),
          tone: 'right',
          dashed: true
        });
        paths.push({
          key: 'thm-79-3->join-80',
          d: buildBranchToJoinPath(box79.cx, box79.top - STEM_START_GAP, box80.cx, joinY),
          tone: 'right',
          dashed: true
        });
        paths.push({
          key: 'join-80->thm-80-1',
          d: `M ${box80.cx.toFixed(1)} ${joinY.toFixed(1)} L ${box80.cx.toFixed(1)} ${(
            box80.bottom + ARROW_END_GAP
          ).toFixed(1)}`,
          tone: 'right',
          dashed: true,
          arrowEnd: true
        });
        chips.push({
          key: 'chip-sandwich',
          text: '同じ列で上下を比べる',
          x: box80.cx,
          y: joinY,
          tone: 'join'
        });
      } else {
        const singleBottom = box75 ?? box79;
        const singleId = box75 ? 'thm-75-3' : 'thm-79-3';
        if (singleBottom) {
          const midY = (singleBottom.top + box80.bottom) / 2;
          paths.push({
            key: `${singleId}->thm-80-1`,
            d: buildOrthogonalPath(
              singleBottom.cx,
              singleBottom.top - STEM_START_GAP,
              box80.cx,
              box80.bottom + ARROW_END_GAP,
              midY
            ),
            tone: 'right',
            dashed: true,
            arrowEnd: true
          });
        }
      }
    }

    // 3. 右経路の中段接続（thm-80-1 -> thm-81-1）
    const box81_1 = boxes['thm-81-1'];
    if (box80 && box81_1) {
      const midY = (box80.top + box81_1.bottom) / 2;
      paths.push({
        key: 'thm-80-1->thm-81-1',
        d: buildOrthogonalPath(
          box80.cx,
          box80.top - STEM_START_GAP,
          box81_1.cx,
          box81_1.bottom + ARROW_END_GAP,
          midY
        ),
        tone: 'right',
        dashed: true,
        arrowEnd: true
      });
    }

    // 4. 右経路の上段合流（thm-81-1 & cor-51-1 -> thm-81-2）
    const box51_1 = boxes['cor-51-1'];
    const box81_2 = boxes['thm-81-2'];
    if (box81_2) {
      if (box81_1 && box51_1) {
        const childTop = Math.min(box81_1.top, box51_1.top);
        const joinY = box81_2.bottom + (childTop - box81_2.bottom) * 0.56;
        paths.push({
          key: 'thm-81-1->join-81-2',
          d: buildBranchToJoinPath(box81_1.cx, box81_1.top - STEM_START_GAP, box81_2.cx, joinY),
          tone: 'right',
          dashed: false
        });
        paths.push({
          key: 'cor-51-1->join-81-2',
          d: buildBranchToJoinPath(box51_1.cx, box51_1.top - STEM_START_GAP, box81_2.cx, joinY),
          tone: 'right',
          dashed: false
        });
        paths.push({
          key: 'join-81-2->thm-81-2',
          d: `M ${box81_2.cx.toFixed(1)} ${joinY.toFixed(1)} L ${box81_2.cx.toFixed(1)} ${(
            box81_2.bottom + ARROW_END_GAP
          ).toFixed(1)}`,
          tone: 'right',
          dashed: false,
          arrowEnd: true
        });
      } else {
        const singleMid = box81_1 ?? box51_1;
        const singleId = box81_1 ? 'thm-81-1' : 'cor-51-1';
        if (singleMid) {
          const midY = (singleMid.top + box81_2.bottom) / 2;
          paths.push({
            key: `${singleId}->thm-81-2`,
            d: buildOrthogonalPath(
              singleMid.cx,
              singleMid.top - STEM_START_GAP,
              box81_2.cx,
              box81_2.bottom + ARROW_END_GAP,
              midY
            ),
            tone: 'right',
            dashed: false,
            arrowEnd: true
          });
        }
      }
    }

    // 5. 頂点（def-17-3）との接続
    const apexBox = boxes[APEX_ID];
    const box31 = boxes['thm-31-1'];
    if (apexBox) {
      if (nextWide) {
        const topRowBottom = topRowRef.current
          ? Math.max(apexBox.bottom, getLogicalRelativeBox(topRowRef.current, stageEl).bottom)
          : apexBox.bottom;
        const hasBothTopEdges = Boolean(box31 && box81_2);

        if (box31) {
          const targetX = hasBothTopEdges
            ? apexBox.left + apexBox.width * 0.28
            : apexBox.cx;
          const midY = topRowBottom + (box31.top - topRowBottom) * 0.5;
          paths.push({
            key: 'thm-31-1<->def-17-3',
            d: buildOrthogonalPath(
              box31.cx,
              box31.top - ARROW_START_GAP,
              targetX,
              apexBox.bottom + ARROW_END_GAP,
              midY
            ),
            tone: 'equiv',
            dashed: false,
            arrowStart: true,
            arrowEnd: true
          });
          chips.push({
            key: 'chip-equiv',
            text: '同値',
            x: (box31.cx + targetX) / 2,
            y: midY,
            tone: 'left'
          });
        }

        if (box81_2) {
          const targetX = hasBothTopEdges
            ? apexBox.left + apexBox.width * 0.72
            : apexBox.cx;
          const midY = topRowBottom + (box81_2.top - topRowBottom) * 0.5;
          paths.push({
            key: 'thm-81-2->def-17-3',
            d: buildOrthogonalPath(
              box81_2.cx,
              box81_2.top - STEM_START_GAP,
              targetX,
              apexBox.bottom + ARROW_END_GAP,
              midY
            ),
            tone: 'right',
            dashed: false,
            arrowEnd: true
          });
          chips.push({
            key: 'chip-mod1',
            text: '法 1 で',
            x: (box81_2.cx + targetX) / 2,
            y: midY,
            tone: 'right'
          });
        }
      } else {
        // 狭幅時：各道筋の上端アンカーボタンへ節の中央から真っ直ぐ結線
        if (box31 && leftAnchorRef.current) {
          const anchorBox = getLogicalRelativeBox(leftAnchorRef.current, stageEl);
          const midY = (box31.top + anchorBox.bottom) / 2;
          paths.push({
            key: 'compact-thm-31-1<->apex',
            d: buildOrthogonalPath(
              box31.cx,
              box31.top - ARROW_START_GAP,
              anchorBox.cx,
              anchorBox.bottom + ARROW_END_GAP,
              midY
            ),
            tone: 'equiv',
            dashed: false,
            arrowStart: true,
            arrowEnd: true
          });
        }

        if (box81_2 && rightAnchorRef.current) {
          const anchorBox = getLogicalRelativeBox(rightAnchorRef.current, stageEl);
          const midY = (box81_2.top + anchorBox.bottom) / 2;
          paths.push({
            key: 'compact-thm-81-2->apex',
            d: buildOrthogonalPath(
              box81_2.cx,
              box81_2.top - STEM_START_GAP,
              anchorBox.cx,
              anchorBox.bottom + ARROW_END_GAP,
              midY
            ),
            tone: 'right',
            dashed: false,
            arrowEnd: true
          });
        }
      }
    }

    setGeometry((prev) => {
      if (
        prev.width === width &&
        prev.height === height &&
        prev.paths.length === paths.length &&
        prev.chips.length === chips.length &&
        prev.paths.every(
          (p, i) =>
            p.key === paths[i].key &&
            p.d === paths[i].d &&
            p.tone === paths[i].tone &&
            p.dashed === paths[i].dashed &&
            p.arrowStart === paths[i].arrowStart &&
            p.arrowEnd === paths[i].arrowEnd
        ) &&
        prev.chips.every(
          (c, i) =>
            c.key === chips[i].key &&
            c.text === chips[i].text &&
            c.x === chips[i].x &&
            c.y === chips[i].y &&
            c.tone === chips[i].tone
        )
      ) {
        return prev;
      }
      return { width, height, paths, chips };
    });

    if (
      rootWidth > 0 &&
      rootHeight > 0 &&
      (lastReportedSizeRef.current.width !== rootWidth ||
        lastReportedSizeRef.current.height !== rootHeight)
    ) {
      lastReportedSizeRef.current = { width: rootWidth, height: rootHeight };
      onContentSizeChangeRef.current?.({ width: rootWidth, height: rootHeight });
    }
  }, [autoIsWide, layoutMode]);

  useLayoutEffect(() => {
    if (!hasAnyVisibleNode) return;
    computeGeometry();
  }, [hasAnyVisibleNode, computeGeometry, entryMap]);

  useEffect(() => {
    if (!hasAnyVisibleNode) return;
    const stageEl = stageRef.current;
    if (!stageEl) return;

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
    if (ro) {
      ro.observe(stageEl);
      if (rootRef.current) {
        ro.observe(rootRef.current);
      }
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

    if (layoutMode !== 'wide') {
      window.addEventListener('resize', scheduleMeasure, { passive: true });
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
      if (layoutMode !== 'wide') {
        window.removeEventListener('resize', scheduleMeasure);
      }
    };
  }, [hasAnyVisibleNode, computeGeometry, layoutMode]);

  if (!hasAnyVisibleNode) {
    return null;
  }

  const buildAriaLabel = (node: NodeCopy, relationNote?: string): string => {
    const officialLabel = getLabel(node.id);
    const parts = [officialLabel, node.title, node.sub];
    if (node.roleTag) {
      parts.unshift(node.roleTag);
    }
    if (relationNote) {
      parts.push(relationNote);
    }
    return parts.filter(Boolean).join('。');
  };

  const getLeftRelationNote = (id: string): string => {
    if (id === 'thm-31-1') {
      const notes: string[] = [];
      if (has('thm-27-1')) notes.push(`読み順として${getLabel('thm-27-1')}から進む`);
      if (hasApex) notes.push(`${getLabel(APEX_ID)}リーマン予想と同値`);
      return notes.join('、');
    }
    if (id === 'thm-27-1') {
      const notes: string[] = [];
      if (has('thm-5-1')) notes.push(`読み順として${getLabel('thm-5-1')}から進む`);
      if (has('thm-31-1')) notes.push(`${getLabel('thm-31-1')}へ続く`);
      return notes.join('、');
    }
    if (id === 'thm-5-1') {
      const notes: string[] = [];
      if (has('thm-4-3')) notes.push(`読み順として${getLabel('thm-4-3')}から進む`);
      if (has('thm-27-1')) notes.push(`${getLabel('thm-27-1')}へ続く`);
      return notes.join('、');
    }
    if (id === 'thm-4-3') {
      const notes: string[] = [];
      if (has('thm-2-1')) notes.push(`読み順として${getLabel('thm-2-1')}から進む`);
      if (has('thm-5-1')) notes.push(`${getLabel('thm-5-1')}へ続く`);
      return notes.join('、');
    }
    if (id === 'thm-2-1' && has('thm-4-3')) {
      return `問いの出発点、読み順として${getLabel('thm-4-3')}へ続く`;
    }
    return '';
  };

  const getRightRelationNote = (id: string): string => {
    if (id === 'thm-81-2') {
      const inputs: string[] = [];
      if (hasRight81_1) inputs.push(getLabel('thm-81-1'));
      if (hasRight51_1) inputs.push(getLabel('cor-51-1'));
      const segments: string[] = [];
      if (inputs.length > 0) segments.push(`${inputs.join('と')}を受け文献の結果を併用して導く`);
      if (hasApex) segments.push(`法 1 の特別な場合として${getLabel(APEX_ID)}リーマン予想へ至る`);
      return segments.join('、');
    }
    if (id === 'thm-81-1') {
      const segments: string[] = [];
      if (hasRight80_1) segments.push(`${getLabel('thm-80-1')}からの論証の流れ`);
      if (hasRightTop) segments.push(`${getLabel('thm-81-2')}へ合流`);
      return segments.join('、');
    }
    if (id === 'cor-51-1') {
      return hasRightTop
        ? `1/2 < β < 1 の各 β でひねり側の非消滅も併用する帰着、${getLabel('thm-81-2')}へ合流`
        : '1/2 < β < 1 の各 β でひねり側の非消滅も併用する帰着';
    }
    if (id === 'thm-80-1') {
      const segments: string[] = [];
      if (hasRight75_3 && hasRight79_3) {
        segments.push(
          `${getLabel('thm-75-3')}と${getLabel('thm-79-3')}で同じ列の上下を比べて合流`
        );
      } else if (hasRight75_3) {
        segments.push(`${getLabel('thm-75-3')}からの論証の流れ`);
      } else if (hasRight79_3) {
        segments.push(`${getLabel('thm-79-3')}からの論証の流れ`);
      }
      if (hasRight81_1) segments.push(`${getLabel('thm-81-1')}へ続く`);
      return segments.join('、');
    }
    if (id === 'thm-75-3') {
      return hasRight80_1 ? `${getLabel('thm-80-1')}へ合流` : '';
    }
    if (id === 'thm-79-3') {
      return hasRight80_1 ? `${getLabel('thm-80-1')}へ合流` : '';
    }
    return '';
  };

  const renderNodeButton = (
    node: NodeCopy,
    tone: 'left' | 'right' | 'aside',
    relationNote?: string
  ) => {
    const officialLabel = getLabel(node.id);
    const isSelected = selectedId === node.id;
    const subText = !isWide && node.compactSub ? node.compactSub : node.sub;

    return (
      <button
        key={node.id}
        type="button"
        data-guide-node={node.id}
        className={`to-node-btn is-${tone}${isSelected ? ' is-selected' : ''}`}
        aria-pressed={isSelected}
        aria-label={buildAriaLabel(node, relationNote)}
        onClick={() => onSelect(node.id)}
      >
        <span className="to-node-meta">
          <span className="to-node-label">{officialLabel}</span>
          {node.roleTag && <span className="to-node-role">{node.roleTag}</span>}
        </span>
        <span className="to-node-title">{node.title}</span>
        <span className="to-node-sub">{subText}</span>
      </button>
    );
  };

  const renderLeftBranchHeading = () => (
    <div className="to-branch-heading is-left">
      <span className="to-branch-kicker">問いの出発点（下から上へ）</span>
      <p className="to-branch-title">
        なぜ素数を数えるのに<span className="to-nowrap">零点か</span>
      </p>
      <p className="to-branch-sub">破線は読み順。最後に予想と同値になるまで辿る</p>
    </div>
  );

  const renderRightBranchHeading = () => (
    <div className="to-branch-heading is-right">
      <span className="to-branch-kicker">証明の組み立て（下から上へ）</span>
      <p className="to-branch-title">
        どんな上界で零点の<span className="to-nowrap">場所を絞るか</span>
      </p>
      <span className="to-source-badge">文献の結果を併用（第81章の本筋）</span>
    </div>
  );

  const apexRelationText = (() => {
    const parts: string[] = [];
    if (has('thm-31-1')) parts.push(`問い側の${getLabel('thm-31-1')}と同値`);
    if (hasRightTop) parts.push(`証明の組み立ての${getLabel('thm-81-2')}から法 1 の場合として帰着`);
    return parts.join('、');
  })();

  const markerLeftEnd = `to-m-left-end-${uid}`;
  const markerLeftStart = `to-m-left-start-${uid}`;
  const markerRightEnd = `to-m-right-end-${uid}`;

  const singleBranchWide = isWide && hasAnyLeft !== hasAnyRight;

  return (
    <section
      ref={rootRef}
      className={`theorem-overview ${isWide ? 'is-wide' : 'is-compact'}${
        boardMode ? ' is-board' : ''
      }`}
      aria-labelledby={headingId}
    >
      <h2 id={headingId} className="to-sr-only">
        リーマン予想へつながる主な定理の俯瞰図
      </h2>

      <div className="to-stage" ref={stageRef}>
        {geometry.width > 0 && geometry.height > 0 && geometry.paths.length > 0 && (
          <svg
            className="to-edges-svg"
            viewBox={`0 0 ${geometry.width} ${geometry.height}`}
            width={geometry.width}
            height={geometry.height}
            aria-hidden="true"
            focusable="false"
          >
            <defs>
              <marker
                id={markerLeftEnd}
                className="to-marker-left"
                viewBox="0 0 10 8"
                refX="7.5"
                refY="4"
                markerWidth="9"
                markerHeight="8"
                orient="auto"
                markerUnits="userSpaceOnUse"
              >
                <path d="M 1 1 L 8.5 4 L 1 7 L 2.6 4 Z" />
              </marker>
              <marker
                id={markerLeftStart}
                className="to-marker-left"
                viewBox="0 0 10 8"
                refX="2.5"
                refY="4"
                markerWidth="9"
                markerHeight="8"
                orient="auto"
                markerUnits="userSpaceOnUse"
              >
                <path d="M 9 1 L 1.5 4 L 9 7 L 7.4 4 Z" />
              </marker>
              <marker
                id={markerRightEnd}
                className="to-marker-right"
                viewBox="0 0 10 8"
                refX="7.5"
                refY="4"
                markerWidth="9"
                markerHeight="8"
                orient="auto"
                markerUnits="userSpaceOnUse"
              >
                <path d="M 1 1 L 8.5 4 L 1 7 L 2.6 4 Z" />
              </marker>
            </defs>

            {geometry.paths.map((edge) => {
              const markerEnd = edge.arrowEnd
                ? edge.tone === 'right'
                  ? `url(#${markerRightEnd})`
                  : `url(#${markerLeftEnd})`
                : undefined;
              const markerStart = edge.arrowStart ? `url(#${markerLeftStart})` : undefined;

              return (
                <path
                  key={edge.key}
                  d={edge.d}
                  className={`to-edge-path is-${edge.tone}${edge.dashed ? ' is-dashed' : ''}`}
                  markerStart={markerStart}
                  markerEnd={markerEnd}
                />
              );
            })}
          </svg>
        )}

        {geometry.chips.length > 0 && (
          <div className="to-edge-labels" aria-hidden="true">
            {geometry.chips.map((chip) => (
              <span
                key={chip.key}
                className={`to-edge-chip is-${chip.tone}`}
                style={{ left: chip.x, top: chip.y }}
              >
                {chip.text}
              </span>
            ))}
          </div>
        )}

        {/* 最上段：頂点（リーマン予想）と広幅時の左右見出し */}
        {(hasApex || (isWide && (hasAnyLeft || hasAnyRight))) && (
          <div className="to-top-row" ref={topRowRef}>
            {isWide && <div>{hasAnyLeft ? renderLeftBranchHeading() : null}</div>}

            <div className="to-apex-wrap">
              {hasApex && (
                <button
                  type="button"
                  data-guide-node={APEX_ID}
                  className={`to-apex-btn${selectedId === APEX_ID ? ' is-selected' : ''}`}
                  aria-pressed={selectedId === APEX_ID}
                  aria-label={`${getLabel(APEX_ID)}。リーマン予想。非自明な零点はすべて実部 1/2 か${
                    apexRelationText ? `。${apexRelationText}` : ''
                  }`}
                  onClick={() => onSelect(APEX_ID)}
                >
                  <span className="to-apex-label">{getLabel(APEX_ID)}</span>
                  <span className="to-apex-title">リーマン予想</span>
                  <span className="to-apex-sub">
                    非自明な零点はすべて<span className="to-nowrap">実部 1/2 か</span>
                  </span>
                </button>
              )}
            </div>

            {isWide && <div>{hasAnyRight ? renderRightBranchHeading() : null}</div>}
          </div>
        )}

        {/* 左右 2 経路 */}
        {(hasAnyLeft || hasAnyRight) && (
          <div className={`to-branches-grid${singleBranchWide ? ' is-single-branch' : ''}`}>
            {hasAnyLeft && (
              <div
                className="to-branch-col is-left"
                aria-label="問いの出発点（下から上へ）：なぜ素数を数えるのに零点か"
              >
                {!isWide && <div className="to-compact-header">{renderLeftBranchHeading()}</div>}
                {!isWide && hasApex && has('thm-31-1') && (
                  <div className="to-compact-anchor-row">
                    <button
                      ref={leftAnchorRef}
                      type="button"
                      className="to-compact-anchor-btn is-left"
                      onClick={() => onSelect(APEX_ID)}
                      aria-label={`上の頂点 ${getLabel(APEX_ID)} リーマン予想と同値（頂点を選択）`}
                    >
                      ↕ 頂点「リーマン予想」と同値
                    </button>
                  </div>
                )}

                <div className="to-left-chain">
                  {visibleLeftNodes.map((node) =>
                    renderNodeButton(node, 'left', getLeftRelationNote(node.id))
                  )}
                </div>
              </div>
            )}

            {hasAnyRight && (
              <div
                className="to-branch-col is-right"
                aria-label="証明の組み立て（下から上へ）：どんな上界で零点の場所を絞るか（文献の結果を併用）"
              >
                {!isWide && <div className="to-compact-header">{renderRightBranchHeading()}</div>}
                {!isWide && hasApex && hasRightTop && (
                  <div className="to-compact-anchor-row">
                    <button
                      ref={rightAnchorRef}
                      type="button"
                      className="to-compact-anchor-btn is-right"
                      onClick={() => onSelect(APEX_ID)}
                      aria-label={`法 1 の特別な場合として上の頂点 ${getLabel(
                        APEX_ID
                      )} リーマン予想へ帰着（頂点を選択）`}
                    >
                      ↑ 法 1 で頂点「リーマン予想」へ
                    </button>
                  </div>
                )}

                <div className="to-right-tree">
                  {hasRightTop && (
                    <div className="to-right-tier is-single">
                      {renderNodeButton(
                        RIGHT_NODE_MAP['thm-81-2'],
                        'right',
                        getRightRelationNote('thm-81-2')
                      )}
                    </div>
                  )}

                  {hasRightTop && hasRightMidPair && <div className="to-right-gap-merge" aria-hidden="true" />}

                  {hasRightMidPair && (
                    <div
                      className={`to-right-pair${
                        hasRight81_1 && hasRight51_1 ? '' : ' is-single-child'
                      }`}
                    >
                      {hasRight81_1 &&
                        renderNodeButton(
                          RIGHT_NODE_MAP['thm-81-1'],
                          'right',
                          getRightRelationNote('thm-81-1')
                        )}
                      {hasRight51_1 &&
                        renderNodeButton(
                          RIGHT_NODE_MAP['cor-51-1'],
                          'right',
                          getRightRelationNote('cor-51-1')
                        )}
                    </div>
                  )}

                  {hasRightMidPair && hasRight80_1 && <div className="to-right-gap-step" aria-hidden="true" />}

                  {hasRight80_1 && (
                    <div className="to-right-tier is-single">
                      {renderNodeButton(
                        RIGHT_NODE_MAP['thm-80-1'],
                        'right',
                        getRightRelationNote('thm-80-1')
                      )}
                    </div>
                  )}

                  {hasRight80_1 && hasRightBottomPair && (
                    <div className="to-right-gap-sandwich" aria-hidden="true" />
                  )}

                  {hasRightBottomPair && (
                    <div
                      className={`to-right-pair${
                        hasRight75_3 && hasRight79_3 ? '' : ' is-single-child'
                      }`}
                    >
                      {hasRight75_3 &&
                        renderNodeButton(
                          RIGHT_NODE_MAP['thm-75-3'],
                          'right',
                          getRightRelationNote('thm-75-3')
                        )}
                      {hasRight79_3 &&
                        renderNodeButton(
                          RIGHT_NODE_MAP['thm-79-3'],
                          'right',
                          getRightRelationNote('thm-79-3')
                        )}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 図の下の周辺の節目（頂点への前提ではない） */}
      {visibleAsideNodes.length > 0 && (
        <div className="to-aside-section" role="region" aria-labelledby={asideHeadingId}>
          <div className="to-aside-header">
            <h3 id={asideHeadingId} className="to-aside-title">
              対比と別経路、照合と応用
            </h3>
            <p className="to-aside-note">
              頂点への前提ではなく、周辺の節目として選べます
            </p>
          </div>
          <div className="to-aside-grid">
            {visibleAsideNodes.map((node) =>
              renderNodeButton(node, 'aside', '頂点の前提ではない周辺の節目')
            )}
          </div>
        </div>
      )}

      {/* 線種・読み方の凡例 */}
      <div className="to-legend" aria-label="図の凡例">
        <div className="to-legend-items">
          <span className="to-legend-item">
            <svg
              className="to-legend-line is-equiv"
              viewBox="0 0 32 10"
              aria-hidden="true"
              focusable="false"
            >
              <line x1="6" y1="5" x2="26" y2="5" />
              <path d="M 1 5 L 7 2 L 5.6 5 L 7 8 Z" fill="var(--to-left)" />
              <path d="M 31 5 L 25 2 L 26.4 5 L 25 8 Z" fill="var(--to-left)" />
            </svg>
            <span>両向き実線：同値（最後の接続のみ）</span>
          </span>
          <span className="to-legend-item">
            <svg
              className="to-legend-line is-direct"
              viewBox="0 0 32 10"
              aria-hidden="true"
              focusable="false"
            >
              <line x1="2" y1="5" x2="26" y2="5" />
              <path d="M 31 5 L 25 2 L 26.4 5 L 25 8 Z" fill="var(--to-right)" />
            </svg>
            <span>実線：直接の結合・法 1 での特殊化</span>
          </span>
          <span className="to-legend-item">
            <svg
              className="to-legend-line is-dashed-proof"
              viewBox="0 0 32 10"
              aria-hidden="true"
              focusable="false"
            >
              <line x1="2" y1="5" x2="25" y2="5" />
              <path d="M 31 5 L 25 2 L 26.4 5 L 25 8 Z" fill="var(--to-right)" />
            </svg>
            <span>破線：途中の定理を省いた論証の流れ</span>
          </span>
          <span className="to-legend-item">
            <svg
              className="to-legend-line is-dashed-order"
              viewBox="0 0 32 10"
              aria-hidden="true"
              focusable="false"
            >
              <line x1="2" y1="5" x2="25" y2="5" />
              <path d="M 31 5 L 25 2 L 26.4 5 L 25 8 Z" fill="var(--to-left)" />
            </svg>
            <span>細かい破線：問い側の読み順（証明ではない）</span>
          </span>
        </div>
        <p className="to-legend-note">
          いずれの項目も選ぶと下に詳しい関係が表示されます。「証明の組み立て」（第81章の本筋）は、本書の論証と文献からの入力を併用しています。
        </p>
      </div>
    </section>
  );
}
