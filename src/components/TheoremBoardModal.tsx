import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type FocusEvent as ReactFocusEvent,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent
} from 'react';
import { createPortal } from 'react-dom';
import type { GuideGraph } from './theoremGuideModel';
import { buildAtlasLayout, type AtlasLayout } from './theoremAtlasLayout';
import { TheoremAtlasCanvas } from './TheoremAtlasCanvas';
import { TheoremAtlasPanel } from './TheoremAtlasPanel';
import { TheoremBoardLocalCanvas } from './TheoremBoardLocalCanvas';
import {
  getLogicalRelativeBox,
  prefersReducedMotion,
  type LogicalBox
} from './TheoremBoardPrimitives';
import { TheoremOverview } from './TheoremOverview';
import {
  buildReadingPath,
  READING_PATH_TARGET_ID,
  TheoremReadingPath,
  type ReadingStep
} from './TheoremReadingPath';
import { TheoremTopicMap } from './TheoremTopicMap';
import './TheoremBoard.css';

export type BoardMode = 'topics' | 'overview' | 'all' | 'item' | 'path';

export type BoardCloseResult =
  | { kind: 'dismiss' }
  | { kind: 'inspect'; itemId: string };

export interface TheoremBoardModalProps {
  graph: GuideGraph;
  initialMode: BoardMode;
  initialItemId?: string;
  topicExpandedIds: ReadonlySet<string>;
  onToggleTopic: (id: string) => void;
  onResetTopics: () => void;
  onClose: (result: BoardCloseResult) => void;
}

interface CameraState {
  x: number;
  y: number;
  scale: number;
}

interface TrackedPointer {
  id: number;
  x: number;
  y: number;
  lastX: number;
  lastY: number;
  startX: number;
  startY: number;
  pointerType: string;
  captured: boolean;
  startedOnInteractive: boolean;
}

type ViewCameraPreset = 'initial' | 'fit' | 'center' | 'manual';
type AtlasPanelMode = 'search' | 'detail';

interface AtlasSelectionState {
  activeId: string | undefined;
  selectedIds: ReadonlySet<string>;
}

interface SavedAtlasCamera {
  camera: CameraState;
  preset: ViewCameraPreset;
  viewport: { width: number; height: number };
}

interface SavedTopicsCamera {
  camera: CameraState;
  preset: ViewCameraPreset;
  viewport: { width: number; height: number };
  compact: boolean;
  contentWidth: number;
  contentHeight: number;
}

interface PendingTopicAnchor {
  toggleId: string;
  willOpen: boolean;
  beforeScreenTop: number;
  scale: number;
}

interface HudFlags {
  canZoomIn: boolean;
  canZoomOut: boolean;
  isShrunk: boolean;
  showMinimap: boolean;
}

interface TouchButtonTapCandidate {
  pointerId: number;
  button: HTMLButtonElement;
  startX: number;
  startY: number;
  startTime: number;
  viewKey: string;
  camera: CameraState;
  pointMatched: boolean;
}

interface PendingTouchTap {
  pointerId: number;
  button: HTMLButtonElement;
  viewKey: string;
  endClientX: number;
  endClientY: number;
  pointMatched: boolean;
  camera: CameraState;
  timerId: number;
}

interface SyntheticTapGuard {
  button: HTMLButtonElement;
  clientX: number;
  clientY: number;
  until: number;
}

const MAX_SCALE = 3.5;
const MIN_SCALE_FLOOR = 0.1;
const MIN_FIT_SCALE_FLOOR = 0.008;
const MIN_SCALE_CAP = 0.2;
const ATLAS_LOD_TINY_THRESHOLD = 0.1;
const ATLAS_LOD_FAR_THRESHOLD = 0.25;
const ATLAS_LOD_MID_THRESHOLD = 0.5;
const ATLAS_APEX_TOP_MARGIN = 60;
const EMPTY_ATLAS_SELECTION: ReadonlySet<string> = new Set();
const ATLAS_LAYOUT_CACHE = new WeakMap<GuideGraph, AtlasLayout>();

function getCachedAtlasLayout(graph: GuideGraph): AtlasLayout {
  const cached = ATLAS_LAYOUT_CACHE.get(graph);
  if (cached) return cached;
  const built = buildAtlasLayout(graph);
  ATLAS_LAYOUT_CACHE.set(graph, built);
  return built;
}

function isTextEditingElement(el: Element | null): boolean {
  if (!el) return false;
  return Boolean(el.closest('input, textarea, select, [contenteditable="true"]'));
}
const PATH_BOARD_MIN_WIDTH = 320;
const PATH_BOARD_MAX_WIDTH = 630;
const TOPICS_COMPACT_BREAKPOINT = 680;
const TOPICS_MAX_INITIAL_SCALE = 1.12;
const TOPICS_READABLE_SCALE_FLOOR = 0.83;
const ZOOM_STEP_FACTOR = 1.25;
const MAX_BOARD_HISTORY = 40;
const MINIMAP_MAX_W = 116;
const MINIMAP_MAX_H = 76;
const MOUSE_DRAG_THRESHOLD_PX = 6;
const TOUCH_DRAG_THRESHOLD_PX = 9;
const TOUCH_TAP_MAX_DURATION_MS = 400;
const TOUCH_TAP_FALLBACK_DELAY_MS = 80;
const SYNTHETIC_TAP_GUARD_MS = 500;
const GHOST_CLICK_RADIUS_PX = 48;
const INTERACTIVE_TAP_SELECTOR =
  'button, a, [role="button"], .tbl-center-card, [data-tbl-center="true"]';

function getEventElement(target: EventTarget | null): Element | null {
  if (target instanceof Element) return target;
  if (target instanceof Node) return target.parentElement;
  return null;
}

function isCanvasButtonActive(
  button: HTMLButtonElement | null,
  surfaceEl: HTMLElement | null
): button is HTMLButtonElement {
  if (!button || !surfaceEl) return false;
  if (!button.isConnected || !surfaceEl.isConnected) return false;
  if (!surfaceEl.contains(button)) return false;
  if (
    button.disabled ||
    button.hasAttribute('disabled') ||
    (typeof button.matches === 'function' && button.matches(':disabled'))
  ) {
    return false;
  }
  if (button.getAttribute('aria-disabled') === 'true') return false;
  if (button.closest('[aria-hidden="true"], [inert]')) return false;
  if (button.getClientRects().length === 0) return false;
  return true;
}

function getEnabledCanvasButton(
  target: EventTarget | null,
  surfaceEl: HTMLElement | null
): HTMLButtonElement | null {
  if (!surfaceEl) return null;
  const el = getEventElement(target);
  const button = el?.closest('button');
  if (!(button instanceof HTMLButtonElement)) return null;
  return isCanvasButtonActive(button, surfaceEl) ? button : null;
}

function getEnabledCanvasButtonFromPoint(
  clientX: number,
  clientY: number,
  surfaceEl: HTMLElement | null
): HTMLButtonElement | null {
  if (
    !surfaceEl ||
    typeof document === 'undefined' ||
    typeof document.elementFromPoint !== 'function'
  ) {
    return null;
  }
  if (!Number.isFinite(clientX) || !Number.isFinite(clientY)) return null;
  return getEnabledCanvasButton(document.elementFromPoint(clientX, clientY), surfaceEl);
}

function isCameraNearlyEqual(a: CameraState, b: CameraState): boolean {
  return (
    Math.abs(a.x - b.x) <= 2 &&
    Math.abs(a.y - b.y) <= 2 &&
    Math.abs(a.scale - b.scale) <= 0.005
  );
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function getMinScale(fitScale: number): number {
  const floor = Math.max(MIN_FIT_SCALE_FLOOR, Math.min(MIN_SCALE_FLOOR, fitScale * 0.85));
  return clamp(Math.min(MIN_SCALE_CAP, fitScale * 0.65), floor, 0.5);
}

function clampAxis(pos: number, viewportSize: number, scaledSize: number): number {
  if (viewportSize <= 0 || scaledSize <= 0) return pos;
  const edgeSlack = Math.min(viewportSize * 0.28, 120);
  if (scaledSize <= viewportSize - 24) {
    const center = (viewportSize - scaledSize) / 2;
    const minPos = Math.min(12, viewportSize - scaledSize - 12);
    const maxPos = Math.max(12, viewportSize - scaledSize - 12);
    return clamp(pos, Math.min(center, minPos), Math.max(center, maxPos));
  }
  const maxPos = edgeSlack;
  const minPos = viewportSize - scaledSize - edgeSlack;
  return clamp(pos, minPos, maxPos);
}

function computeFitCamera(
  vw: number,
  vh: number,
  cw: number,
  ch: number
): { camera: CameraState; fitScale: number } {
  if (vw <= 0 || vh <= 0 || cw <= 0 || ch <= 0) {
    return { camera: { x: 0, y: 0, scale: 1 }, fitScale: 1 };
  }
  const pad = vw < 480 || vh < 440 ? 12 : 24;
  const availW = Math.max(40, vw - pad * 2);
  const availH = Math.max(40, vh - pad * 2);
  const fitScale = clamp(Math.min(availW / cw, availH / ch), MIN_FIT_SCALE_FLOOR, 1.05);
  const x = (vw - cw * fitScale) / 2;
  const y = (vh - ch * fitScale) / 2;
  return { camera: { x, y, scale: fitScale }, fitScale };
}

function escapeCssAttrValue(value: string): string {
  if (typeof CSS !== 'undefined' && typeof CSS.escape === 'function') {
    return CSS.escape(value);
  }
  return value.replace(/["\\]/g, '\\$&');
}

function computeTopicsInitialCamera(
  vw: number,
  vh: number,
  cw: number,
  ch: number
): CameraState {
  if (vw <= 0 || vh <= 0 || cw <= 0 || ch <= 0) {
    return { x: 0, y: 0, scale: 1 };
  }
  const padX = vw < 420 ? 10 : vw < 680 ? 16 : 28;
  const padY = vh < 440 ? 12 : 20;
  const availW = Math.max(40, vw - padX * 2);
  const availH = Math.max(40, vh - padY * 2);

  // 幅基準で読める倍率（おおむね 0.83〜1.12）を保ち、長くなっても全体へ縮めずに上端の予想を見せる
  const widthScale = availW / Math.max(cw, 1);
  const scaleFloor = Math.max(MIN_FIT_SCALE_FLOOR, Math.min(TOPICS_READABLE_SCALE_FLOOR, widthScale));
  const scale = clamp(widthScale, scaleFloor, TOPICS_MAX_INITIAL_SCALE);
  const scaledW = cw * scale;
  const scaledH = ch * scale;
  const x = (vw - scaledW) / 2;
  const y =
    scaledH <= availH
      ? Math.max(padY, Math.min(padY + 32, (vh - scaledH) / 2))
      : padY;
  return { x, y, scale };
}

function computePathBoardWidth(vw: number): number {
  if (vw <= 0) return 560;
  const sideMargin = vw < 420 ? 16 : vw < 680 ? 28 : 48;
  return Math.round(clamp(vw - sideMargin, PATH_BOARD_MIN_WIDTH, PATH_BOARD_MAX_WIDTH));
}

function computePathInitialCamera(
  vw: number,
  vh: number,
  cw: number,
  ch: number
): CameraState {
  if (vw <= 0 || vh <= 0 || cw <= 0 || ch <= 0) {
    return { x: 0, y: 0, scale: 1 };
  }
  const padX = vw < 420 ? 8 : vw < 680 ? 14 : 24;
  const padY = vh < 440 ? 10 : 20;
  const availW = Math.max(40, vw - padX * 2);
  const availH = Math.max(40, vh - padY * 2);

  // 幅基準で 100% 前後の読みやすい倍率を保ち、長い道順を豆粒縮小で始めない。
  // 下端（手順1＝選択中）から上端（リーマン予想）へ読むため、長い場合は開始項目を下寄りに表示する。
  const widthScale = availW / Math.max(cw, 1);
  const scale = clamp(Math.min(1.0, widthScale), MIN_FIT_SCALE_FLOOR, 1.0);
  const scaledW = cw * scale;
  const scaledH = ch * scale;
  const x = (vw - scaledW) / 2;
  const y = scaledH <= availH ? Math.max(padY, (vh - scaledH) / 2) : vh - padY - scaledH;
  return { x, y, scale };
}

function computeLocalFocusCamera(
  vw: number,
  vh: number,
  centerBox: LogicalBox
): CameraState {
  if (vw <= 0 || vh <= 0 || centerBox.width <= 0 || centerBox.height <= 0) {
    return { x: 0, y: 0, scale: 1 };
  }
  const padX = vw < 360 ? 12 : vw < 480 ? 18 : 28;
  const padY = vh < 440 ? 12 : 24;
  const availW = Math.max(80, vw - padX * 2);
  const availH = Math.max(80, vh - padY * 2);

  const widthScale = availW / Math.max(centerBox.width, 1);
  const heightScale = availH / Math.max(centerBox.height, 1);
  // 字を読むことを優先しつつ上限は 1.0。縦が極端に狭い端末でも横幅内で読める倍率を保つ。
  const readableFloor = Math.min(1.0, widthScale, 0.76);
  const scale = clamp(
    Math.min(1.0, widthScale, Math.max(heightScale, readableFloor)),
    MIN_SCALE_FLOOR,
    1.0
  );

  const x = vw / 2 - centerBox.cx * scale;
  const scaledCenterH = centerBox.height * scale;
  // 中央カードが縦に収まるなら画面中心へ。収まらない場合は上端（見出し・本文冒頭）が見切れない位置へ。
  const y =
    scaledCenterH <= availH
      ? vh / 2 - centerBox.cy * scale
      : padY - centerBox.top * scale;

  return { x, y, scale };
}

function getHeaderContextTitle(title: string, short: string): string {
  const normalizedTitle = title.replace(/\s+/g, ' ').trim();
  if (/[$\\]/.test(normalizedTitle)) {
    return short.trim() || normalizedTitle;
  }
  return normalizedTitle;
}

function pushBoardHistory(
  history: readonly string[],
  prevId: string | undefined,
  nextId: string
): string[] {
  if (!prevId || prevId === nextId) return [...history];
  if (history[history.length - 1] === prevId) return [...history];
  return [...history.slice(-(MAX_BOARD_HISTORY - 1)), prevId];
}

function isElementFocusableInside(dialogEl: HTMLElement, el: Element | null): boolean {
  if (!(el instanceof HTMLElement)) return false;
  if (!dialogEl.contains(el)) return false;
  if (el.hasAttribute('disabled')) return false;
  if (el.getAttribute('aria-disabled') === 'true') return false;
  if (el.closest('[aria-hidden="true"]')) return false;
  return true;
}

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(
    container.querySelectorAll<HTMLElement>(
      'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
  ).filter((el) => el.getClientRects().length > 0 && !el.closest('[aria-hidden="true"]'));
}

function PathBoardFrame({
  graph,
  itemId,
  width,
  onSelectItem,
  onContentSizeChange
}: {
  graph: GuideGraph;
  itemId: string;
  width: number;
  onSelectItem: (id: string) => void;
  onContentSizeChange: (size: { width: number; height: number }) => void;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const onContentSizeChangeRef = useRef(onContentSizeChange);
  onContentSizeChangeRef.current = onContentSizeChange;
  const lastReportedSizeRef = useRef<{ width: number; height: number }>({ width: 0, height: 0 });

  const measure = useCallback(() => {
    const el = rootRef.current;
    if (!el) return;
    const nextW = el.offsetWidth;
    const nextH = el.offsetHeight;
    if (
      nextW > 0 &&
      nextH > 0 &&
      (lastReportedSizeRef.current.width !== nextW ||
        lastReportedSizeRef.current.height !== nextH)
    ) {
      lastReportedSizeRef.current = { width: nextW, height: nextH };
      onContentSizeChangeRef.current({ width: nextW, height: nextH });
    }
  }, []);

  useLayoutEffect(() => {
    lastReportedSizeRef.current = { width: 0, height: 0 };
    measure();
  }, [itemId, width, measure]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    let rafId = 0;
    const scheduleMeasure = () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        measure();
      });
    };

    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            scheduleMeasure();
          })
        : null;
    ro?.observe(el);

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
  }, [measure]);

  return (
    <div ref={rootRef} className="tb-path-board" style={{ width: `${width}px` }}>
      <TheoremReadingPath graph={graph} itemId={itemId} onSelectItem={onSelectItem} />
    </div>
  );
}

function TopicsBoardFrame({
  graph,
  expandedIds,
  onToggle,
  onSelect,
  activeId,
  selectedIds,
  compact,
  onContentSizeChange
}: {
  graph: GuideGraph;
  expandedIds: ReadonlySet<string>;
  onToggle: (id: string) => void;
  onSelect: (id: string) => void;
  activeId?: string;
  selectedIds?: ReadonlySet<string>;
  compact: boolean;
  onContentSizeChange: (size: { width: number; height: number }) => void;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const onContentSizeChangeRef = useRef(onContentSizeChange);
  onContentSizeChangeRef.current = onContentSizeChange;
  const lastReportedSizeRef = useRef<{ width: number; height: number }>({ width: 0, height: 0 });

  const measure = useCallback(() => {
    const el = rootRef.current;
    if (!el) return;
    const nextW = el.offsetWidth;
    const nextH = el.offsetHeight;
    if (
      nextW > 0 &&
      nextH > 0 &&
      (lastReportedSizeRef.current.width !== nextW ||
        lastReportedSizeRef.current.height !== nextH)
    ) {
      lastReportedSizeRef.current = { width: nextW, height: nextH };
      onContentSizeChangeRef.current({ width: nextW, height: nextH });
    }
  }, []);

  useLayoutEffect(() => {
    measure();
  }, [expandedIds, compact, measure]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    let rafId = 0;
    const scheduleMeasure = () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        measure();
      });
    };

    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            scheduleMeasure();
          })
        : null;
    ro?.observe(el);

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
  }, [measure]);

  return (
    <div ref={rootRef} className="tb-topics-board">
      <TheoremTopicMap
        graph={graph}
        expandedIds={expandedIds}
        onToggle={onToggle}
        onSelect={onSelect}
        activeId={activeId}
        selectedIds={selectedIds}
        board
        compact={compact}
      />
    </div>
  );
}

export function TheoremBoardModal({
  graph,
  initialMode,
  initialItemId,
  topicExpandedIds,
  onToggleTopic,
  onResetTopics,
  onClose
}: TheoremBoardModalProps) {
  const validInitialId =
    initialItemId && graph.byId.has(initialItemId) ? initialItemId : undefined;
  const [mode, setMode] = useState<BoardMode>(() => {
    if (initialMode === 'all') return 'all';
    if (initialMode === 'topics') return 'topics';
    if (!validInitialId) return 'overview';
    if (initialMode === 'path') {
      return validInitialId === READING_PATH_TARGET_ID ? 'item' : 'path';
    }
    if (initialMode === 'item') return 'item';
    return 'overview';
  });
  const [activeItemId, setActiveItemId] = useState<string | undefined>(validInitialId);
  const [boardHistory, setBoardHistory] = useState<string[]>([]);
  const [hasEnteredAll, setHasEnteredAll] = useState<boolean>(() => initialMode === 'all');
  const [atlasSelection, setAtlasSelection] = useState<AtlasSelectionState>(() => ({
    activeId: undefined,
    selectedIds: EMPTY_ATLAS_SELECTION
  }));
  const [atlasMulti, setAtlasMulti] = useState<boolean>(false);
  const [atlasRouteItemId, setAtlasRouteItemId] = useState<string | undefined>(undefined);
  const [atlasPanelMode, setAtlasPanelMode] = useState<AtlasPanelMode | null>(null);
  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 640
  );
  const [hudFlags, setHudFlags] = useState<HudFlags>({
    canZoomIn: true,
    canZoomOut: true,
    isShrunk: false,
    showMinimap: false
  });

  const dialogTitleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);
  const zoomTextRef = useRef<HTMLSpanElement>(null);
  const zoomResetBtnRef = useRef<HTMLButtonElement>(null);
  const minimapCanvasRef = useRef<HTMLDivElement>(null);
  const minimapRectRef = useRef<HTMLDivElement>(null);
  const atlasSearchBtnRef = useRef<HTMLButtonElement>(null);
  const atlasMultiBtnRef = useRef<HTMLButtonElement>(null);
  const atlasDetailBtnRef = useRef<HTMLButtonElement>(null);
  const topicsModeBtnRef = useRef<HTMLButtonElement>(null);
  const topicsResetBtnRef = useRef<HTMLButtonElement>(null);

  const cameraRef = useRef<CameraState>({ x: 0, y: 0, scale: 1 });
  const viewportSizeRef = useRef<{ width: number; height: number }>({ width: 0, height: 0 });
  const contentSizeRef = useRef<{ width: number; height: number }>({ width: 0, height: 0 });
  const fitScaleRef = useRef<number>(1);
  const localReadableScaleRef = useRef<number>(1);
  const viewPresetRef = useRef<ViewCameraPreset>('initial');
  const animRafRef = useRef<number>(0);
  const lastPointerEndTimeRef = useRef<number>(0);
  const lastInteractionWasKeyboardRef = useRef<boolean>(false);
  const keyDownHandlerRef = useRef<(e: KeyboardEvent) => void>(() => {});
  const savedAtlasCameraRef = useRef<SavedAtlasCamera | null>(null);
  const savedTopicsCameraRef = useRef<SavedTopicsCamera | null>(null);
  const pendingTopicAnchorRef = useRef<PendingTopicAnchor | null>(null);
  const pendingTopicResetRef = useRef<boolean>(false);
  const pendingTopicsResetFocusRef = useRef<HTMLButtonElement | null>(null);
  const atlasPanelTriggerRef = useRef<HTMLElement | null>(null);
  const pendingPanelFocusRestoreRef = useRef<boolean>(false);
  const pendingAtlasClearFocusRef = useRef<HTMLButtonElement | null>(null);
  const atlasApexElRef = useRef<HTMLElement | null>(null);
  const atlasApexInverseRef = useRef<string | null>(null);

  const atlasLayout = useMemo<AtlasLayout | null>(
    () => (hasEnteredAll ? getCachedAtlasLayout(graph) : null),
    [graph, hasEnteredAll]
  );
  const totalEdgeCount = useMemo(() => {
    let count = 0;
    for (const edges of graph.outgoingById.values()) {
      count += edges.length;
    }
    return count;
  }, [graph]);
  const atlasRoute = useMemo<readonly ReadingStep[] | undefined>(() => {
    if (
      !atlasRouteItemId ||
      atlasRouteItemId !== atlasSelection.activeId ||
      atlasRouteItemId === READING_PATH_TARGET_ID
    ) {
      return undefined;
    }
    const steps = buildReadingPath(graph, atlasRouteItemId);
    return steps && steps.length > 0 ? steps : undefined;
  }, [graph, atlasRouteItemId, atlasSelection.activeId]);
  const atlasRouteHasNonUse = Boolean(atlasRoute?.some((step) => step.edge.kind !== 'use'));
  const atlasRouteHasReverse = Boolean(atlasRoute?.some((step) => step.reverse));
  const atlasRouteHasConditional = Boolean(
    atlasRoute?.some(
      (step) => step.edge.from.role === 'conditional' || step.edge.to.role === 'conditional'
    )
  );
  const atlasRouteChipTitle = useMemo(() => {
    if (!atlasRoute) return undefined;
    const parts = ['リーマン予想までの読み方の一例です。'];
    if (atlasRouteHasNonUse) {
      parts.push('証明で使う矢印以外のつながりを含みます。');
    }
    if (atlasRouteHasReverse) {
      parts.push('応用先などから元の結果へさかのぼる箇所があります。');
    }
    if (atlasRouteHasConditional) {
      parts.push('仮定を置いた結果を含みます。');
    }
    return parts.join('');
  }, [atlasRoute, atlasRouteHasConditional, atlasRouteHasNonUse, atlasRouteHasReverse]);

  useLayoutEffect(() => {
    if (atlasRouteItemId && atlasRouteItemId !== atlasSelection.activeId) {
      setAtlasRouteItemId(undefined);
    }
  }, [atlasRouteItemId, atlasSelection.activeId]);

  const atlasLayoutRef = useRef<AtlasLayout | null>(atlasLayout);
  atlasLayoutRef.current = atlasLayout;
  const atlasActiveIdRef = useRef<string | undefined>(atlasSelection.activeId);
  atlasActiveIdRef.current = atlasSelection.activeId;
  const atlasMultiRef = useRef<boolean>(atlasMulti);
  atlasMultiRef.current = atlasMulti;
  const atlasPanelModeRef = useRef<AtlasPanelMode | null>(atlasPanelMode);
  atlasPanelModeRef.current = atlasPanelMode;

  const activePointersRef = useRef<Map<number, TrackedPointer>>(new Map());
  const gestureRef = useRef({
    hasDragged: false,
    wasPinch: false,
    suppressNextClick: false,
    suppressClickUntil: 0,
    pinchPrevMidX: 0,
    pinchPrevMidY: 0,
    pinchPrevDist: 0,
    lastTapTime: 0,
    lastTapX: 0,
    lastTapY: 0
  });
  const minimapDragIdRef = useRef<number | null>(null);
  const touchTapCandidateRef = useRef<TouchButtonTapCandidate | null>(null);
  const pendingTouchTapRef = useRef<PendingTouchTap | null>(null);
  const syntheticTapGuardRef = useRef<SyntheticTapGuard | null>(null);
  const isDispatchingSyntheticTapRef = useRef<boolean>(false);

  const activeEntry = activeItemId ? graph.byId.get(activeItemId) : undefined;
  const atlasActiveEntry = atlasSelection.activeId
    ? graph.byId.get(atlasSelection.activeId)
    : undefined;
  const hasAtlasApex = graph.byId.has(READING_PATH_TARGET_ID);
  const hasAtlasApexRef = useRef<boolean>(hasAtlasApex);
  hasAtlasApexRef.current = hasAtlasApex;
  const prevHistoryId =
    boardHistory.length > 0 ? boardHistory[boardHistory.length - 1] : undefined;
  const prevHistoryEntry = prevHistoryId ? graph.byId.get(prevHistoryId) : undefined;
  const viewKey =
    mode === 'all'
      ? 'all'
      : mode === 'topics'
        ? 'topics'
        : mode === 'path' && activeEntry
          ? `path:${activeEntry.id}`
          : mode === 'item' && activeEntry
            ? `item:${activeEntry.id}`
            : 'overview';
  const pathBoardWidth = computePathBoardWidth(viewportWidth);
  const isTopicsCompact = viewportWidth < TOPICS_COMPACT_BREAKPOINT;

  const modeRef = useRef<BoardMode>(mode);
  modeRef.current = mode;
  const isTopicsCompactRef = useRef<boolean>(isTopicsCompact);
  isTopicsCompactRef.current = isTopicsCompact;
  const topicExpandedIdsRef = useRef<ReadonlySet<string>>(topicExpandedIds);
  topicExpandedIdsRef.current = topicExpandedIds;

  const lastViewKeyRef = useRef<string>(viewKey);
  const pendingViewInitRef = useRef<boolean>(true);
  if (lastViewKeyRef.current !== viewKey) {
    lastViewKeyRef.current = viewKey;
    viewPresetRef.current = 'initial';
    contentSizeRef.current = { width: 0, height: 0 };
    pendingViewInitRef.current = true;
  }

  const ensureFocusInsideDialog = useCallback(() => {
    const dialogEl = dialogRef.current;
    if (!dialogEl || !dialogEl.isConnected) return;
    if (!isElementFocusableInside(dialogEl, document.activeElement)) {
      dialogEl.focus({ preventScroll: true });
    }
  }, []);

  const cancelAnimation = useCallback(() => {
    if (animRafRef.current !== 0) {
      window.cancelAnimationFrame(animRafRef.current);
      animRafRef.current = 0;
    }
  }, []);

  const clearPendingTouchTap = useCallback(() => {
    const pending = pendingTouchTapRef.current;
    if (pending) {
      window.clearTimeout(pending.timerId);
      pendingTouchTapRef.current = null;
    }
  }, []);

  const clearTouchTapState = useCallback(
    (clearGuard = false) => {
      touchTapCandidateRef.current = null;
      clearPendingTouchTap();
      if (clearGuard) {
        syntheticTapGuardRef.current = null;
      }
    },
    [clearPendingTouchTap]
  );

  const updateMinimapVisual = useCallback((cam: CameraState) => {
    const miniCanvas = minimapCanvasRef.current;
    const miniRect = minimapRectRef.current;
    if (!miniCanvas || !miniRect) return;
    const vw = viewportSizeRef.current.width;
    const vh = viewportSizeRef.current.height;
    const cw = contentSizeRef.current.width;
    const ch = contentSizeRef.current.height;
    if (vw <= 0 || vh <= 0 || cw <= 0 || ch <= 0) return;

    const miniScale = Math.min((MINIMAP_MAX_W - 6) / cw, (MINIMAP_MAX_H - 6) / ch);
    const mw = Math.max(24, cw * miniScale);
    const mh = Math.max(18, ch * miniScale);
    miniCanvas.style.width = `${mw.toFixed(1)}px`;
    miniCanvas.style.height = `${mh.toFixed(1)}px`;

    const visLeft = clamp(-cam.x / cam.scale, 0, cw);
    const visTop = clamp(-cam.y / cam.scale, 0, ch);
    const visRight = clamp((vw - cam.x) / cam.scale, 0, cw);
    const visBottom = clamp((vh - cam.y) / cam.scale, 0, ch);

    const scaleX = mw / cw;
    const scaleY = mh / ch;
    const rw = clamp((visRight - visLeft) * scaleX, 8, mw);
    const rh = clamp((visBottom - visTop) * scaleY, 8, mh);
    const rx = clamp(visLeft * scaleX, 0, Math.max(0, mw - rw));
    const ry = clamp(visTop * scaleY, 0, Math.max(0, mh - rh));

    miniRect.style.width = `${rw.toFixed(1)}px`;
    miniRect.style.height = `${rh.toFixed(1)}px`;
    miniRect.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
  }, []);

  const clampCamera = useCallback((raw: CameraState): CameraState => {
    const vw = viewportSizeRef.current.width;
    const vh = viewportSizeRef.current.height;
    const cw = contentSizeRef.current.width;
    const ch = contentSizeRef.current.height;
    const minScale = getMinScale(fitScaleRef.current);
    const scale = clamp(raw.scale, minScale, MAX_SCALE);
    const x = clampAxis(raw.x, vw, cw * scale);
    const y = clampAxis(raw.y, vh, ch * scale);
    return { x, y, scale };
  }, []);

  const applyCamera = useCallback(
    (raw: CameraState) => {
      const clamped = clampCamera(raw);
      cameraRef.current = clamped;

      const surfaceEl = surfaceRef.current;
      if (surfaceEl) {
        surfaceEl.style.transform = `translate3d(${clamped.x.toFixed(2)}px, ${clamped.y.toFixed(
          2
        )}px, 0) scale(${clamped.scale.toFixed(4)})`;

        if (modeRef.current === 'all') {
          const nextLod =
            clamped.scale < ATLAS_LOD_FAR_THRESHOLD
              ? 'far'
              : clamped.scale < ATLAS_LOD_MID_THRESHOLD
                ? 'mid'
                : 'near';
          if (surfaceEl.dataset.atlasLod !== nextLod) {
            surfaceEl.dataset.atlasLod = nextLod;
          }
          if (nextLod === 'far' && clamped.scale < ATLAS_LOD_TINY_THRESHOLD) {
            if (surfaceEl.dataset.atlasTiny !== 'true') {
              surfaceEl.dataset.atlasTiny = 'true';
            }
          } else if ('atlasTiny' in surfaceEl.dataset) {
            delete surfaceEl.dataset.atlasTiny;
          }

          let apexEl = atlasApexElRef.current;
          if (apexEl && (!apexEl.isConnected || !surfaceEl.contains(apexEl))) {
            apexEl = null;
            atlasApexElRef.current = null;
            atlasApexInverseRef.current = null;
          }
          if (nextLod === 'far' && clamped.scale > 0) {
            if (!apexEl && hasAtlasApexRef.current) {
              apexEl = surfaceEl.querySelector<HTMLElement>('[data-atlas-apex="true"]');
              atlasApexElRef.current = apexEl;
              atlasApexInverseRef.current = null;
            }
            if (apexEl) {
              const nextInverse = String(1 / clamped.scale);
              if (atlasApexInverseRef.current !== nextInverse) {
                apexEl.style.setProperty('--ta-apex-inverse', nextInverse);
                atlasApexInverseRef.current = nextInverse;
              }
            }
          } else if (atlasApexInverseRef.current !== null) {
            if (apexEl) {
              apexEl.style.removeProperty('--ta-apex-inverse');
            }
            atlasApexInverseRef.current = null;
          }
        } else {
          if ('atlasLod' in surfaceEl.dataset) {
            delete surfaceEl.dataset.atlasLod;
          }
          if ('atlasTiny' in surfaceEl.dataset) {
            delete surfaceEl.dataset.atlasTiny;
          }
          if (atlasApexElRef.current) {
            if (atlasApexInverseRef.current !== null && atlasApexElRef.current.isConnected) {
              atlasApexElRef.current.style.removeProperty('--ta-apex-inverse');
            }
            atlasApexElRef.current = null;
            atlasApexInverseRef.current = null;
          }
        }
      }

      const viewportEl = viewportRef.current;
      if (viewportEl) {
        const dotStep = clamp(24 * clamped.scale, 14, 44);
        const gx = ((clamped.x % dotStep) + dotStep) % dotStep;
        const gy = ((clamped.y % dotStep) + dotStep) % dotStep;
        viewportEl.style.backgroundSize = `${dotStep.toFixed(2)}px ${dotStep.toFixed(2)}px`;
        viewportEl.style.backgroundPosition = `${gx.toFixed(2)}px ${gy.toFixed(2)}px`;
      }

      const pct = Math.max(1, Math.round(clamped.scale * 100));
      if (zoomTextRef.current) {
        zoomTextRef.current.textContent = `${pct}%`;
      }
      if (zoomResetBtnRef.current) {
        zoomResetBtnRef.current.setAttribute(
          'aria-label',
          `等倍（100%）にする（現在 ${pct}%）`
        );
      }

      updateMinimapVisual(clamped);

      const minScale = getMinScale(fitScaleRef.current);
      const vw = viewportSizeRef.current.width;
      const vh = viewportSizeRef.current.height;
      const nextCanZoomIn = clamped.scale < MAX_SCALE - 0.01;
      const nextCanZoomOut = clamped.scale > minScale + Math.min(0.005, minScale * 0.05);
      const shrinkThreshold =
        modeRef.current === 'item'
          ? Math.min(0.84, localReadableScaleRef.current * 0.92)
          : 0.84;
      const nextIsShrunk = clamped.scale < shrinkThreshold;
      const nextShowMinimap =
        clamped.scale > fitScaleRef.current * 1.18 && vw >= 460 && vh >= 360;

      setHudFlags((prev) => {
        if (
          prev.canZoomIn === nextCanZoomIn &&
          prev.canZoomOut === nextCanZoomOut &&
          prev.isShrunk === nextIsShrunk &&
          prev.showMinimap === nextShowMinimap
        ) {
          return prev;
        }
        return {
          canZoomIn: nextCanZoomIn,
          canZoomOut: nextCanZoomOut,
          isShrunk: nextIsShrunk,
          showMinimap: nextShowMinimap
        };
      });
    },
    [clampCamera, updateMinimapVisual]
  );

  const animateToCamera = useCallback(
    (targetRaw: CameraState, animated = true) => {
      cancelAnimation();
      const target = clampCamera(targetRaw);
      if (!animated || prefersReducedMotion()) {
        applyCamera(target);
        return;
      }

      const start = { ...cameraRef.current };
      const dx = target.x - start.x;
      const dy = target.y - start.y;
      const ds = target.scale - start.scale;
      if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5 && Math.abs(ds) < 0.002) {
        applyCamera(target);
        return;
      }

      const duration = 180;
      const startTime = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        applyCamera({
          x: start.x + dx * eased,
          y: start.y + dy * eased,
          scale: start.scale + ds * eased
        });
        if (t < 1) {
          animRafRef.current = window.requestAnimationFrame(step);
        } else {
          animRafRef.current = 0;
        }
      };
      animRafRef.current = window.requestAnimationFrame(step);
    },
    [applyCamera, cancelAnimation, clampCamera]
  );

  const refreshLocalReadableScale = useCallback((vw: number, vh: number): CameraState | null => {
    const surfaceEl = surfaceRef.current;
    if (modeRef.current !== 'item' || !surfaceEl || vw <= 0 || vh <= 0) {
      localReadableScaleRef.current = 1;
      return null;
    }
    const centerEl = surfaceEl.querySelector<HTMLElement>('[data-tbl-center="true"]');
    if (!centerEl) {
      localReadableScaleRef.current = 1;
      return null;
    }
    const box = getLogicalRelativeBox(centerEl, surfaceEl);
    if (box.width <= 0 || box.height <= 0) {
      localReadableScaleRef.current = 1;
      return null;
    }
    const focusCam = computeLocalFocusCamera(vw, vh, box);
    localReadableScaleRef.current = focusCam.scale;
    return focusCam;
  }, []);

  const fitView = useCallback(
    (animated = false) => {
      const vw = viewportSizeRef.current.width;
      const vh = viewportSizeRef.current.height;
      const cw = contentSizeRef.current.width;
      const ch = contentSizeRef.current.height;
      if (vw <= 0 || vh <= 0 || cw <= 0 || ch <= 0) return;

      const { camera, fitScale } = computeFitCamera(vw, vh, cw, ch);
      fitScaleRef.current = fitScale;
      refreshLocalReadableScale(vw, vh);
      viewPresetRef.current = 'fit';
      animateToCamera(camera, animated);
    },
    [animateToCamera, refreshLocalReadableScale]
  );

  const restoreSavedAtlasCamera = useCallback(
    (nextW: number, nextH: number, cw: number, ch: number): boolean => {
      if (modeRef.current !== 'all' || !savedAtlasCameraRef.current) {
        return false;
      }
      const saved = savedAtlasCameraRef.current;
      savedAtlasCameraRef.current = null;
      const { fitScale } = computeFitCamera(nextW, nextH, cw, ch);
      fitScaleRef.current = fitScale;
      if (saved.preset === 'fit') {
        fitView(false);
        return true;
      }
      const dx = saved.viewport.width > 0 ? (nextW - saved.viewport.width) / 2 : 0;
      const dy = saved.viewport.height > 0 ? (nextH - saved.viewport.height) / 2 : 0;
      viewPresetRef.current = saved.preset;
      applyCamera({
        x: saved.camera.x + dx,
        y: saved.camera.y + dy,
        scale: saved.camera.scale
      });
      return true;
    },
    [applyCamera, fitView]
  );

  const restoreSavedTopicsCamera = useCallback(
    (nextW: number, nextH: number, cw: number, ch: number): boolean => {
      if (modeRef.current !== 'topics' || !savedTopicsCameraRef.current) {
        return false;
      }
      const saved = savedTopicsCameraRef.current;
      savedTopicsCameraRef.current = null;
      const { fitScale } = computeFitCamera(nextW, nextH, cw, ch);
      fitScaleRef.current = fitScale;
      if (saved.preset === 'fit') {
        fitView(false);
        return true;
      }
      if (saved.preset === 'initial') {
        if (
          saved.compact === isTopicsCompactRef.current &&
          Math.abs(saved.viewport.width - nextW) <= 4 &&
          Math.abs(saved.viewport.height - nextH) <= 4 &&
          Math.abs(saved.contentWidth - cw) <= 4
        ) {
          viewPresetRef.current = 'initial';
          applyCamera(saved.camera);
          return true;
        }
        return false;
      }
      const compactChanged =
        saved.compact !== isTopicsCompactRef.current || Math.abs(saved.contentWidth - cw) > 40;
      if (compactChanged) {
        const baseCam = computeTopicsInitialCamera(nextW, nextH, cw, ch);
        const prevScaledH = saved.contentHeight * saved.camera.scale;
        const scrollRatio =
          prevScaledH > 0 ? clamp(-saved.camera.y / prevScaledH, 0, 1) : 0;
        viewPresetRef.current = 'manual';
        applyCamera({
          x: (nextW - cw * baseCam.scale) / 2,
          y: scrollRatio > 0.01 ? -(scrollRatio * ch * baseCam.scale) : baseCam.y,
          scale: baseCam.scale
        });
        return true;
      }
      const dx = saved.viewport.width > 0 ? (nextW - saved.viewport.width) / 2 : 0;
      viewPresetRef.current = saved.preset;
      applyCamera({
        x: saved.camera.x + dx,
        y: saved.camera.y,
        scale: saved.camera.scale
      });
      return true;
    },
    [applyCamera, fitView]
  );

  const applyInitialViewCamera = useCallback(
    (animated = false) => {
      const vw = viewportSizeRef.current.width;
      const vh = viewportSizeRef.current.height;
      const cw = contentSizeRef.current.width;
      const ch = contentSizeRef.current.height;
      if (vw <= 0 || vh <= 0 || cw <= 0 || ch <= 0) return;

      const { camera: fitCamera, fitScale } = computeFitCamera(vw, vh, cw, ch);
      fitScaleRef.current = fitScale;
      const focusCam = refreshLocalReadableScale(vw, vh);
      viewPresetRef.current = 'initial';

      if (modeRef.current === 'all') {
        viewPresetRef.current = 'fit';
        animateToCamera(fitCamera, animated);
        return;
      }

      if (modeRef.current === 'topics') {
        const topicsCam = computeTopicsInitialCamera(vw, vh, cw, ch);
        animateToCamera(topicsCam, animated);
        return;
      }

      if (modeRef.current === 'path') {
        const pathCam = computePathInitialCamera(vw, vh, cw, ch);
        animateToCamera(pathCam, animated);
        return;
      }

      // 局所図で全体フィットすると中央カードが縮小されすぎる場合のみ、
      // 中央カードを読みやすい大きさで画面中心へ合わせたカメラを初期値にする
      if (focusCam && fitScale < focusCam.scale - 0.04) {
        animateToCamera(focusCam, animated);
        return;
      }

      animateToCamera(fitCamera, animated);
    },
    [animateToCamera, refreshLocalReadableScale]
  );

  const zoomToScaleAtPoint = useCallback(
    (targetScale: number, anchorVx: number, anchorVy: number, animated = true) => {
      const cam = cameraRef.current;
      const minScale = getMinScale(fitScaleRef.current);
      const nextScale = clamp(targetScale, minScale, MAX_SCALE);
      const ratio = nextScale / cam.scale;
      const nextX = anchorVx - (anchorVx - cam.x) * ratio;
      const nextY = anchorVy - (anchorVy - cam.y) * ratio;
      viewPresetRef.current = 'manual';
      animateToCamera({ x: nextX, y: nextY, scale: nextScale }, animated);
    },
    [animateToCamera]
  );

  const zoomByFactorAtCenter = useCallback(
    (factor: number) => {
      const vw = viewportSizeRef.current.width;
      const vh = viewportSizeRef.current.height;
      // 連打時の倍率取りこぼしを防ぐためボタン・キーの倍率ステップは即座に適用する
      zoomToScaleAtPoint(cameraRef.current.scale * factor, vw / 2, vh / 2, false);
    },
    [zoomToScaleAtPoint]
  );

  const focusAtlasNode = useCallback(
    (
      id: string,
      animated = true,
      keepLargerScale = true,
      verticalAlign: 'center' | 'top' = 'center'
    ) => {
      const layout = atlasLayoutRef.current;
      const node = layout?.byId.get(id);
      const vw = viewportSizeRef.current.width;
      const vh = viewportSizeRef.current.height;
      if (!node || vw <= 0 || vh <= 0) return;

      const minScale = getMinScale(fitScaleRef.current);
      const maxReadableScale = Math.min(
        1.0,
        (vw - 24) / Math.max(node.width, 1),
        (vh - 24) / Math.max(node.height, 1)
      );
      const scaleFloor = verticalAlign === 'top' ? Math.min(0.72, maxReadableScale) : 0.72;
      const baseScale = clamp(maxReadableScale, Math.max(minScale, scaleFloor), 1.0);
      const targetScale = keepLargerScale
        ? clamp(Math.max(cameraRef.current.scale, baseScale), baseScale, MAX_SCALE)
        : baseScale;
      const cx = node.x + node.width / 2;
      const cy = node.y + node.height / 2;

      let targetY = vh / 2 - cy * targetScale;
      if (verticalAlign === 'top') {
        const scaledH = node.height * targetScale;
        const maxTopMargin = vh - scaledH - 12;
        const topMargin =
          maxTopMargin >= 12
            ? Math.min(ATLAS_APEX_TOP_MARGIN, maxTopMargin)
            : Math.max(0, (vh - scaledH) / 2);
        targetY = topMargin - node.y * targetScale;
      }

      viewPresetRef.current = 'manual';
      animateToCamera(
        {
          x: vw / 2 - cx * targetScale,
          y: targetY,
          scale: targetScale
        },
        animated
      );
    },
    [animateToCamera]
  );

  const handleFocusAtlasApex = useCallback(() => {
    focusAtlasNode(READING_PATH_TARGET_ID, true, false, 'top');
  }, [focusAtlasNode]);

  const handleFocusTopicsApex = useCallback(() => {
    const vw = viewportSizeRef.current.width;
    const vh = viewportSizeRef.current.height;
    const cw = contentSizeRef.current.width;
    const ch = contentSizeRef.current.height;
    if (vw <= 0 || vh <= 0 || cw <= 0 || ch <= 0) return;

    const initialCam = computeTopicsInitialCamera(vw, vh, cw, ch);
    const currentScale = cameraRef.current.scale;
    const targetScale =
      currentScale < initialCam.scale * 0.92
        ? initialCam.scale
        : clamp(currentScale, initialCam.scale, MAX_SCALE);

    const surfaceEl = surfaceRef.current;
    const apexEl = surfaceEl?.querySelector<HTMLElement>(
      `[data-topic-entry="${escapeCssAttrValue(READING_PATH_TARGET_ID)}"]`
    );
    const padY = vh < 440 ? 12 : 20;

    if (apexEl && surfaceEl) {
      const box = getLogicalRelativeBox(apexEl, surfaceEl);
      if (box.width > 0 && box.height > 0) {
        viewPresetRef.current = 'manual';
        animateToCamera(
          {
            x: vw / 2 - box.cx * targetScale,
            y: padY - box.top * targetScale,
            scale: targetScale
          },
          true
        );
        return;
      }
    }

    viewPresetRef.current = 'initial';
    animateToCamera(initialCam, true);
  }, [animateToCamera]);

  const handleResetToOneHundred = useCallback(() => {
    const vw = viewportSizeRef.current.width;
    const vh = viewportSizeRef.current.height;
    const cw = contentSizeRef.current.width;
    const ch = contentSizeRef.current.height;
    if (vw <= 0 || vh <= 0) return;

    if (mode === 'all') {
      const nearFit =
        viewPresetRef.current === 'fit' ||
        Math.abs(cameraRef.current.scale - fitScaleRef.current) <
          Math.max(0.04, fitScaleRef.current * 0.25);
      if (nearFit) {
        const targetId = atlasActiveIdRef.current ?? READING_PATH_TARGET_ID;
        if (atlasLayoutRef.current?.byId.has(targetId)) {
          focusAtlasNode(
            targetId,
            true,
            false,
            atlasActiveIdRef.current ? 'center' : 'top'
          );
          return;
        }
      }
      zoomToScaleAtPoint(1.0, vw / 2, vh / 2, true);
      return;
    }

    const surfaceEl = surfaceRef.current;
    const centerEl =
      mode === 'item'
        ? surfaceEl?.querySelector<HTMLElement>('[data-tbl-center="true"]')
        : null;

    if (centerEl && surfaceEl) {
      const box = getLogicalRelativeBox(centerEl, surfaceEl);
      viewPresetRef.current = 'manual';
      animateToCamera(
        {
          x: vw / 2 - box.cx,
          y: vh / 2 - box.cy,
          scale: 1.0
        },
        true
      );
      return;
    }

    if (
      mode === 'path' &&
      cw > 0 &&
      ch > 0 &&
      (viewPresetRef.current === 'fit' ||
        Math.abs(cameraRef.current.scale - fitScaleRef.current) < 0.04)
    ) {
      const padY = vh < 440 ? 10 : 20;
      const availH = Math.max(40, vh - padY * 2);
      viewPresetRef.current = 'manual';
      animateToCamera(
        {
          x: (vw - cw) / 2,
          y: ch > availH ? vh - padY - ch : Math.max(padY, (vh - ch) / 2),
          scale: 1.0
        },
        true
      );
      return;
    }

    if (cw > 0 && ch > 0 && Math.abs(cameraRef.current.scale - fitScaleRef.current) < 0.04) {
      viewPresetRef.current = 'manual';
      animateToCamera(
        {
          x: (vw - cw) / 2,
          y: ch > vh ? 24 : (vh - ch) / 2,
          scale: 1.0
        },
        true
      );
      return;
    }

    zoomToScaleAtPoint(1.0, vw / 2, vh / 2, true);
  }, [animateToCamera, focusAtlasNode, mode, zoomToScaleAtPoint]);

  const focusCenterCard = useCallback(
    (animated: boolean) => {
      const vw = viewportSizeRef.current.width;
      const vh = viewportSizeRef.current.height;
      if (vw <= 0 || vh <= 0) return;

      const focusCam = refreshLocalReadableScale(vw, vh);
      if (!focusCam) {
        handleResetToOneHundred();
        return;
      }

      viewPresetRef.current = 'center';
      animateToCamera(focusCam, animated);
    },
    [animateToCamera, handleResetToOneHundred, refreshLocalReadableScale]
  );

  const handleFocusCenter = useCallback(() => {
    focusCenterCard(true);
  }, [focusCenterCard]);

  const applyPendingTopicLayout = useCallback(
    (size: { width: number; height: number }): boolean => {
      if (modeRef.current !== 'topics') return false;
      const vw = viewportSizeRef.current.width;
      const vh = viewportSizeRef.current.height;
      if (vw <= 0 || vh <= 0 || size.width <= 0 || size.height <= 0) return false;

      if (pendingTopicResetRef.current) {
        pendingTopicResetRef.current = false;
        pendingTopicAnchorRef.current = null;
        contentSizeRef.current = size;
        const { fitScale } = computeFitCamera(vw, vh, size.width, size.height);
        fitScaleRef.current = fitScale;
        applyInitialViewCamera(true);
        return true;
      }

      const pending = pendingTopicAnchorRef.current;
      if (!pending) return false;
      pendingTopicAnchorRef.current = null;

      contentSizeRef.current = size;
      const { fitScale } = computeFitCamera(vw, vh, size.width, size.height);
      fitScaleRef.current = fitScale;

      const surfaceEl = surfaceRef.current;
      const btnEl = surfaceEl?.querySelector<HTMLElement>(
        `[data-topic-toggle="${escapeCssAttrValue(pending.toggleId)}"]`
      );
      const cam = cameraRef.current;
      const scale = cam.scale > 0 ? cam.scale : pending.scale;

      if (btnEl && surfaceEl) {
        const afterBox = getLogicalRelativeBox(btnEl, surfaceEl);
        let targetY = pending.beforeScreenTop - afterBox.top * scale;
        if (pending.willOpen) {
          const topSafe = vh < 440 ? 10 : 16;
          const btnScaledH = afterBox.height * scale;
          const desiredBelow = Math.min(180, Math.max(88, vh * 0.32));
          const maxBtnTop = Math.max(topSafe, vh - btnScaledH - desiredBelow);
          const currentBtnTop = targetY + afterBox.top * scale;
          if (currentBtnTop > maxBtnTop) {
            targetY -= currentBtnTop - maxBtnTop;
          }
        }
        viewPresetRef.current = 'manual';
        cancelAnimation();
        applyCamera({ x: cam.x, y: targetY, scale });
        return true;
      }

      viewPresetRef.current = 'manual';
      cancelAnimation();
      applyCamera(cam);
      return true;
    },
    [applyCamera, applyInitialViewCamera, cancelAnimation]
  );

  const handleContentSizeChange = useCallback(
    (size: { width: number; height: number }) => {
      if (size.width <= 0 || size.height <= 0) return;
      const prev = contentSizeRef.current;
      if (
        prev.width === size.width &&
        prev.height === size.height &&
        !pendingTopicAnchorRef.current &&
        !pendingTopicResetRef.current
      ) {
        return;
      }
      contentSizeRef.current = size;
      if (pendingViewInitRef.current) {
        return;
      }

      const vw = viewportSizeRef.current.width;
      const vh = viewportSizeRef.current.height;
      if (vw <= 0 || vh <= 0) return;

      if (modeRef.current === 'topics') {
        if (restoreSavedTopicsCamera(vw, vh, size.width, size.height)) {
          return;
        }
        if (applyPendingTopicLayout(size)) {
          return;
        }
        const widthChangedSignificantly = prev.width > 0 && Math.abs(size.width - prev.width) > 40;
        const preset = viewPresetRef.current;
        if (preset === 'initial') {
          applyInitialViewCamera(false);
          return;
        }
        if (preset === 'fit') {
          fitView(false);
          return;
        }
        cancelAnimation();
        const { fitScale } = computeFitCamera(vw, vh, size.width, size.height);
        fitScaleRef.current = fitScale;
        if (widthChangedSignificantly) {
          const prevCam = cameraRef.current;
          const baseCam = computeTopicsInitialCamera(vw, vh, size.width, size.height);
          const prevBaseScale =
            prev.width > 0 && prev.height > 0
              ? computeTopicsInitialCamera(vw, vh, prev.width, prev.height).scale
              : baseCam.scale;
          const minScale = getMinScale(fitScale);
          const nextScale =
            Math.abs(prevCam.scale - prevBaseScale) > 0.12
              ? clamp(baseCam.scale * (prevCam.scale / Math.max(prevBaseScale, 0.05)), minScale, MAX_SCALE)
              : baseCam.scale;
          const prevScaledH = prev.height * prevCam.scale;
          const scrollRatio =
            prevScaledH > 0 ? clamp(-prevCam.y / prevScaledH, 0, 1) : 0;
          applyCamera({
            x: (vw - size.width * nextScale) / 2,
            y: scrollRatio > 0.01 ? -(scrollRatio * size.height * nextScale) : baseCam.y,
            scale: nextScale
          });
          return;
        }
        applyCamera(cameraRef.current);
        return;
      }

      const preset = viewPresetRef.current;
      if (preset === 'initial') {
        applyInitialViewCamera(false);
      } else if (preset === 'fit') {
        fitView(false);
      } else if (preset === 'center') {
        const { fitScale } = computeFitCamera(vw, vh, size.width, size.height);
        fitScaleRef.current = fitScale;
        focusCenterCard(false);
      } else {
        cancelAnimation();
        const { fitScale } = computeFitCamera(vw, vh, size.width, size.height);
        fitScaleRef.current = fitScale;
        refreshLocalReadableScale(vw, vh);
        applyCamera(cameraRef.current);
      }
    },
    [
      applyCamera,
      applyInitialViewCamera,
      applyPendingTopicLayout,
      cancelAnimation,
      fitView,
      focusCenterCard,
      refreshLocalReadableScale,
      restoreSavedTopicsCamera
    ]
  );

  // ミニマップの表示切替直後に枠の寸法・位置を同期
  useLayoutEffect(() => {
    if (hudFlags.showMinimap) {
      updateMinimapVisual(cameraRef.current);
    }
  }, [hudFlags.showMinimap, updateMinimapVisual]);

  // ビュー（全体図 / 個別項目の前後関係）が切り替わるたびに初期カメラを同期計算
  useLayoutEffect(() => {
    pendingViewInitRef.current = false;
    cancelAnimation();
    clearTouchTapState(false);
    activePointersRef.current.clear();
    minimapDragIdRef.current = null;
    gestureRef.current.hasDragged = false;
    gestureRef.current.wasPinch = false;
    gestureRef.current.suppressNextClick = false;
    gestureRef.current.suppressClickUntil = 0;
    viewportRef.current?.classList.remove('is-panning');
    viewPresetRef.current = 'initial';
    if (modeRef.current !== 'all') {
      atlasApexElRef.current = null;
      atlasApexInverseRef.current = null;
    }

    const viewportEl = viewportRef.current;
    const surfaceEl = surfaceRef.current;
    if (!viewportEl || !surfaceEl) return;

    const nextVw = viewportEl.clientWidth;
    const nextVh = viewportEl.clientHeight;
    viewportSizeRef.current = {
      width: nextVw,
      height: nextVh
    };
    if (nextVw > 0) {
      setViewportWidth((prev) => (prev === nextVw ? prev : nextVw));
    }
    const cw =
      surfaceEl.offsetWidth ||
      contentSizeRef.current.width ||
      (modeRef.current === 'all' ? (atlasLayoutRef.current?.width ?? 0) : 0);
    const ch =
      surfaceEl.offsetHeight ||
      contentSizeRef.current.height ||
      (modeRef.current === 'all' ? (atlasLayoutRef.current?.height ?? 0) : 0);
    if (cw > 0 && ch > 0 && nextVw > 0 && nextVh > 0) {
      contentSizeRef.current = { width: cw, height: ch };
      if (
        !restoreSavedAtlasCamera(nextVw, nextVh, cw, ch) &&
        !restoreSavedTopicsCamera(nextVw, nextVh, cw, ch)
      ) {
        applyInitialViewCamera(false);
      }
    }
  }, [
    viewKey,
    applyInitialViewCamera,
    cancelAnimation,
    clearTouchTapState,
    restoreSavedAtlasCamera,
    restoreSavedTopicsCamera
  ]);

  // まとまり図の開閉・リセット後に未消費のアンカー補正や頂点復帰を確実に完了させる
  useLayoutEffect(() => {
    if (mode !== 'topics') {
      pendingTopicAnchorRef.current = null;
      pendingTopicResetRef.current = false;
      return;
    }
    if (!pendingTopicAnchorRef.current && !pendingTopicResetRef.current) return;
    const surfaceEl = surfaceRef.current;
    if (!surfaceEl) return;
    const cw = surfaceEl.offsetWidth || contentSizeRef.current.width;
    const ch = surfaceEl.offsetHeight || contentSizeRef.current.height;
    if (cw > 0 && ch > 0) {
      applyPendingTopicLayout({ width: cw, height: ch });
    }
  }, [mode, topicExpandedIds, applyPendingTopicLayout]);

  // 外側の #root を inert 化する前にモーダル内フォーカスを確立し、背面スクロールをロック
  useLayoutEffect(() => {
    const htmlEl = document.documentElement;
    const bodyEl = document.body;
    const rootEl = document.getElementById('root');

    const prevHtmlOverflow = htmlEl.style.overflow;
    const prevBodyOverflow = bodyEl.style.overflow;
    const prevBodyOverscroll = bodyEl.style.overscrollBehavior;
    const hadInert = rootEl ? rootEl.hasAttribute('inert') : false;
    const prevAriaHidden = rootEl ? rootEl.getAttribute('aria-hidden') : null;

    // 背面へ aria-hidden / inert を付与する前に、まずダイアログ内部へフォーカスを移す
    ensureFocusInsideDialog();

    htmlEl.style.overflow = 'hidden';
    bodyEl.style.overflow = 'hidden';
    bodyEl.style.overscrollBehavior = 'none';

    if (rootEl) {
      rootEl.setAttribute('inert', '');
      rootEl.setAttribute('aria-hidden', 'true');
    }

    return () => {
      cancelAnimation();
      clearTouchTapState(true);
      htmlEl.style.overflow = prevHtmlOverflow;
      bodyEl.style.overflow = prevBodyOverflow;
      bodyEl.style.overscrollBehavior = prevBodyOverscroll;
      if (rootEl) {
        if (!hadInert) {
          rootEl.removeAttribute('inert');
        }
        if (prevAriaHidden === null) {
          rootEl.removeAttribute('aria-hidden');
        } else {
          rootEl.setAttribute('aria-hidden', prevAriaHidden);
        }
      }
    };
  }, [cancelAnimation, clearTouchTapState, ensureFocusInsideDialog]);

  // モード・項目切替やボタン消滅・無効化でフォーカスが失われたときのみモーダル内へ回収
  const hasBoardHistory = boardHistory.length > 0;
  const hasAtlasSelection = atlasSelection.selectedIds.size > 0 || Boolean(atlasRoute);
  const hasAtlasActive = Boolean(atlasActiveEntry);
  const hasExpandedTopics = topicExpandedIds.size > 0;
  useLayoutEffect(() => {
    const pendingTopicsTarget = pendingTopicsResetFocusRef.current;
    if (pendingTopicsTarget) {
      pendingTopicsResetFocusRef.current = null;
      const dialogEl = dialogRef.current;
      if (dialogEl && isElementFocusableInside(dialogEl, pendingTopicsTarget)) {
        if (document.activeElement !== pendingTopicsTarget) {
          pendingTopicsTarget.focus({ preventScroll: true });
        }
        return;
      }
    }
    const pendingTarget = pendingAtlasClearFocusRef.current;
    if (pendingTarget) {
      pendingAtlasClearFocusRef.current = null;
      const dialogEl = dialogRef.current;
      if (dialogEl && isElementFocusableInside(dialogEl, pendingTarget)) {
        if (document.activeElement !== pendingTarget) {
          pendingTarget.focus({ preventScroll: true });
        }
        return;
      }
    }
    ensureFocusInsideDialog();
  }, [
    viewKey,
    hasBoardHistory,
    hasAtlasSelection,
    hasAtlasActive,
    hasExpandedTopics,
    hudFlags.isShrunk,
    hudFlags.canZoomIn,
    hudFlags.canZoomOut,
    ensureFocusInsideDialog
  ]);

  // ビューポートのリサイズ・画面回転・非 passive wheel・blur の監視
  useEffect(() => {
    const viewportEl = viewportRef.current;
    if (!viewportEl) return;

    const handleViewportResize = () => {
      const nextW = viewportEl.clientWidth;
      const nextH = viewportEl.clientHeight;
      if (nextW <= 0 || nextH <= 0) return;

      const prevW = viewportSizeRef.current.width;
      const prevH = viewportSizeRef.current.height;
      if (prevW === nextW && prevH === nextH) return;

      // 画面回転・実際のリサイズ時に進行中の古い RAF がカメラを上書きしないよう停止
      cancelAnimation();
      clearTouchTapState(false);

      const prevFit = fitScaleRef.current;
      const prevCam = cameraRef.current;
      const preset = viewPresetRef.current;

      viewportSizeRef.current = { width: nextW, height: nextH };
      setViewportWidth((prev) => (prev === nextW ? prev : nextW));
      const cw =
        contentSizeRef.current.width ||
        surfaceRef.current?.offsetWidth ||
        (modeRef.current === 'all' ? (atlasLayoutRef.current?.width ?? 0) : 0);
      const ch =
        contentSizeRef.current.height ||
        surfaceRef.current?.offsetHeight ||
        (modeRef.current === 'all' ? (atlasLayoutRef.current?.height ?? 0) : 0);
      if (cw <= 0 || ch <= 0) return;
      contentSizeRef.current = { width: cw, height: ch };

      if (prevW <= 0 || prevH <= 0 || preset === 'initial') {
        if (
          !restoreSavedAtlasCamera(nextW, nextH, cw, ch) &&
          !restoreSavedTopicsCamera(nextW, nextH, cw, ch)
        ) {
          applyInitialViewCamera(false);
        }
      } else if (
        preset === 'fit' ||
        (modeRef.current !== 'path' &&
          modeRef.current !== 'topics' &&
          Math.abs(prevCam.scale - prevFit) <= prevFit * 0.06)
      ) {
        fitView(false);
      } else if (preset === 'center') {
        const { fitScale } = computeFitCamera(nextW, nextH, cw, ch);
        fitScaleRef.current = fitScale;
        focusCenterCard(false);
      } else {
        // 拡大・パン中は画面中央にあった論理座標を維持したまま再クランプ
        const centerLogicalX = (prevW / 2 - prevCam.x) / prevCam.scale;
        const centerLogicalY = (prevH / 2 - prevCam.y) / prevCam.scale;
        const { fitScale } = computeFitCamera(nextW, nextH, cw, ch);
        fitScaleRef.current = fitScale;
        refreshLocalReadableScale(nextW, nextH);
        applyCamera({
          x: nextW / 2 - centerLogicalX * prevCam.scale,
          y: nextH / 2 - centerLogicalY * prevCam.scale,
          scale: prevCam.scale
        });
      }
    };

    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            handleViewportResize();
          })
        : null;
    ro?.observe(viewportEl);

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      let dx = e.deltaX;
      let dy = e.deltaY;
      if (e.deltaMode === 1) {
        dx *= 16;
        dy *= 16;
      } else if (e.deltaMode === 2) {
        dx *= 300;
        dy *= 300;
      }
      if (dx === 0 && dy === 0) return;

      cancelAnimation();
      clearTouchTapState(true);

      // 縦一列の道順図・まとまり図では、通常ホイールを上下（・横）移動にして自然に読み進められるようにする。
      // Ctrl/Meta 付きホイールおよびトラックパッドのピンチ（ctrlKey=true）は下のズームへ通す。
      if ((modeRef.current === 'path' || modeRef.current === 'topics') && !e.ctrlKey && !e.metaKey) {
        const clampedDx = clamp(dx, -240, 240);
        const clampedDy = clamp(dy, -240, 240);
        const cam = cameraRef.current;
        const vw = viewportSizeRef.current.width;
        const scaledW = contentSizeRef.current.width * cam.scale;
        const lockHorizontal =
          scaledW <= vw - 24 && Math.abs(dx) <= Math.abs(dy) * 1.2;
        viewPresetRef.current = 'manual';
        applyCamera({
          x: lockHorizontal ? cam.x : cam.x - clampedDx,
          y: cam.y - clampedDy,
          scale: cam.scale
        });
        return;
      }

      // 明らかな水平スクロール時のみ左右パン（Ctrl/Meta のピンチズームや縦ホイールズームは維持）
      const absX = Math.abs(dx);
      const absY = Math.abs(dy);
      if (!e.ctrlKey && !e.metaKey && absX > 0 && absX > absY * 1.2) {
        const clampedDx = clamp(dx, -240, 240);
        const cam = cameraRef.current;
        viewPresetRef.current = 'manual';
        applyCamera({ x: cam.x - clampedDx, y: cam.y, scale: cam.scale });
        return;
      }

      if (dy === 0) return;

      const rect = viewportEl.getBoundingClientRect();
      const vx = e.clientX - rect.left;
      const vy = e.clientY - rect.top;

      const sensitivity =
        (modeRef.current === 'path' || modeRef.current === 'topics') && Math.abs(dy) >= 40
          ? 0.0022
          : e.ctrlKey
            ? 0.01
            : 0.0018;
      const clampedDy = clamp(dy, -180, 180);
      const factor = Math.exp(-clampedDy * sensitivity);
      const cam = cameraRef.current;
      const minScale = getMinScale(fitScaleRef.current);
      const nextScale = clamp(cam.scale * factor, minScale, MAX_SCALE);
      const ratio = nextScale / cam.scale;
      const nextX = vx - (vx - cam.x) * ratio;
      const nextY = vy - (vy - cam.y) * ratio;
      viewPresetRef.current = 'manual';
      applyCamera({ x: nextX, y: nextY, scale: nextScale });
    };

    const preventGesture = (e: Event) => {
      e.preventDefault();
    };

    const clearStuckPointers = () => {
      clearTouchTapState(true);
      activePointersRef.current.clear();
      minimapDragIdRef.current = null;
      gestureRef.current.hasDragged = false;
      gestureRef.current.wasPinch = false;
      gestureRef.current.suppressNextClick = false;
      gestureRef.current.suppressClickUntil = 0;
      viewportEl.classList.remove('is-panning');
    };

    viewportEl.addEventListener('wheel', onWheel, { passive: false });
    viewportEl.addEventListener('gesturestart', preventGesture, { passive: false });
    viewportEl.addEventListener('gesturechange', preventGesture, { passive: false });
    window.addEventListener('orientationchange', handleViewportResize, { passive: true });
    window.addEventListener('blur', clearStuckPointers);

    return () => {
      ro?.disconnect();
      viewportEl.removeEventListener('wheel', onWheel);
      viewportEl.removeEventListener('gesturestart', preventGesture);
      viewportEl.removeEventListener('gesturechange', preventGesture);
      window.removeEventListener('orientationchange', handleViewportResize);
      window.removeEventListener('blur', clearStuckPointers);
    };
  }, [
    applyCamera,
    applyInitialViewCamera,
    cancelAnimation,
    clearTouchTapState,
    fitView,
    focusCenterCard,
    refreshLocalReadableScale,
    restoreSavedAtlasCamera,
    restoreSavedTopicsCamera
  ]);

  const saveViewCameraIfNeeded = useCallback(() => {
    const vw = viewportSizeRef.current.width || viewportRef.current?.clientWidth || 0;
    const vh = viewportSizeRef.current.height || viewportRef.current?.clientHeight || 0;
    if (modeRef.current === 'all') {
      savedAtlasCameraRef.current = {
        camera: { ...cameraRef.current },
        preset: viewPresetRef.current,
        viewport: { width: vw, height: vh }
      };
    } else if (modeRef.current === 'topics') {
      savedTopicsCameraRef.current = {
        camera: { ...cameraRef.current },
        preset: viewPresetRef.current,
        viewport: { width: vw, height: vh },
        compact: isTopicsCompactRef.current,
        contentWidth: contentSizeRef.current.width || surfaceRef.current?.offsetWidth || 0,
        contentHeight: contentSizeRef.current.height || surfaceRef.current?.offsetHeight || 0
      };
    }
  }, []);

  const closeAtlasPanel = useCallback((restoreFocus = true) => {
    pendingPanelFocusRestoreRef.current = restoreFocus;
    setAtlasPanelMode(null);
  }, []);

  const toggleAtlasPanel = useCallback(
    (targetMode: AtlasPanelMode, triggerEl?: HTMLElement | null) => {
      if (atlasPanelModeRef.current === targetMode) {
        closeAtlasPanel(true);
        return;
      }
      atlasPanelTriggerRef.current =
        triggerEl ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
      pendingPanelFocusRestoreRef.current = false;
      setAtlasPanelMode(targetMode);
    },
    [closeAtlasPanel]
  );

  useLayoutEffect(() => {
    if (atlasPanelMode !== null || !pendingPanelFocusRestoreRef.current) return;
    pendingPanelFocusRestoreRef.current = false;
    const dialogEl = dialogRef.current;
    if (!dialogEl) return;
    const triggerEl = atlasPanelTriggerRef.current;
    if (triggerEl && isElementFocusableInside(dialogEl, triggerEl)) {
      triggerEl.focus({ preventScroll: true });
      return;
    }
    if (isElementFocusableInside(dialogEl, atlasSearchBtnRef.current)) {
      atlasSearchBtnRef.current?.focus({ preventScroll: true });
      return;
    }
    ensureFocusInsideDialog();
  }, [atlasPanelMode, ensureFocusInsideDialog]);

  const handleShowAll = useCallback(() => {
    if (modeRef.current === 'all') return;
    saveViewCameraIfNeeded();
    setHasEnteredAll(true);
    setMode('all');
  }, [saveViewCameraIfNeeded]);

  const handleShowTopics = useCallback(() => {
    if (modeRef.current === 'topics') return;
    saveViewCameraIfNeeded();
    setAtlasPanelMode(null);
    setMode('topics');
  }, [saveViewCameraIfNeeded]);

  const handleToggleTopic = useCallback(
    (id: string) => {
      const surfaceEl = surfaceRef.current;
      const cam = cameraRef.current;
      const btnEl = surfaceEl?.querySelector<HTMLElement>(
        `[data-topic-toggle="${escapeCssAttrValue(id)}"]`
      );
      if (btnEl && surfaceEl) {
        const box = getLogicalRelativeBox(btnEl, surfaceEl);
        pendingTopicAnchorRef.current = {
          toggleId: id,
          willOpen: !topicExpandedIdsRef.current.has(id),
          beforeScreenTop: cam.y + box.top * cam.scale,
          scale: cam.scale
        };
      } else {
        pendingTopicAnchorRef.current = null;
      }
      pendingTopicResetRef.current = false;
      viewPresetRef.current = 'manual';
      onToggleTopic(id);
    },
    [onToggleTopic]
  );

  const handleResetTopics = useCallback(() => {
    const dialogEl = dialogRef.current;
    if (
      topicsResetBtnRef.current &&
      document.activeElement === topicsResetBtnRef.current &&
      dialogEl &&
      isElementFocusableInside(dialogEl, topicsModeBtnRef.current)
    ) {
      pendingTopicsResetFocusRef.current = topicsModeBtnRef.current;
      topicsModeBtnRef.current?.focus({ preventScroll: true });
    }
    savedTopicsCameraRef.current = null;
    pendingTopicAnchorRef.current = null;
    pendingTopicResetRef.current = true;
    viewPresetRef.current = 'initial';
    if (topicExpandedIdsRef.current.size === 0) {
      pendingTopicResetRef.current = false;
      applyInitialViewCamera(true);
      return;
    }
    onResetTopics();
  }, [applyInitialViewCamera, onResetTopics]);

  const handleAtlasSelect = useCallback(
    (id: string, additive: boolean) => {
      if (!graph.byId.has(id)) return;
      const isMultiAction = atlasMultiRef.current || additive;
      if (!isMultiAction && atlasActiveIdRef.current !== id) {
        setAtlasRouteItemId(undefined);
      }
      setAtlasSelection((prev) => {
        if (!isMultiAction) {
          if (prev.activeId === id && prev.selectedIds.size === 1 && prev.selectedIds.has(id)) {
            return prev;
          }
          return {
            activeId: id,
            selectedIds: new Set([id])
          };
        }
        const nextSet = new Set(prev.selectedIds);
        if (nextSet.has(id)) {
          nextSet.delete(id);
          const nextActive =
            prev.activeId === id ? Array.from(nextSet).pop() : prev.activeId;
          return {
            activeId: nextActive,
            selectedIds: nextSet.size === 0 ? EMPTY_ATLAS_SELECTION : nextSet
          };
        }
        nextSet.add(id);
        return {
          activeId: id,
          selectedIds: nextSet
        };
      });
    },
    [graph]
  );

  const handleAtlasJump = useCallback(
    (id: string) => {
      if (!graph.byId.has(id)) return;
      if (atlasActiveIdRef.current !== id) {
        setAtlasRouteItemId(undefined);
      }
      setAtlasSelection((prev) => {
        if (atlasMultiRef.current || prev.selectedIds.has(id)) {
          if (prev.selectedIds.has(id)) {
            return prev.activeId === id ? prev : { activeId: id, selectedIds: prev.selectedIds };
          }
          const nextSet = new Set(prev.selectedIds);
          nextSet.add(id);
          return { activeId: id, selectedIds: nextSet };
        }
        return {
          activeId: id,
          selectedIds: new Set([id])
        };
      });

      const wasSearch = atlasPanelModeRef.current === 'search';
      const isOverlayPanel =
        typeof window !== 'undefined' && (window.innerWidth <= 900 || window.innerHeight <= 520);

      if (wasSearch || isOverlayPanel) {
        viewPresetRef.current = 'manual';
        closeAtlasPanel(true);
        window.requestAnimationFrame(() => {
          const viewportEl = viewportRef.current;
          if (!viewportEl || !viewportEl.isConnected || modeRef.current !== 'all') return;
          if (viewportEl.clientWidth > 0 && viewportEl.clientHeight > 0) {
            viewportSizeRef.current = {
              width: viewportEl.clientWidth,
              height: viewportEl.clientHeight
            };
          }
          focusAtlasNode(id, true, true);
        });
      } else {
        focusAtlasNode(id, true, true);
      }
    },
    [closeAtlasPanel, focusAtlasNode, graph]
  );

  const handleToggleAtlasRoute = useCallback(() => {
    const currentId = atlasActiveIdRef.current;
    if (!currentId || currentId === READING_PATH_TARGET_ID) return;
    setAtlasRouteItemId((prev) => {
      if (prev === currentId) return undefined;
      const steps = buildReadingPath(graph, currentId);
      return steps && steps.length > 0 ? currentId : undefined;
    });
  }, [graph]);

  const handleClearAtlasSelectionFromBar = useCallback(() => {
    const dialogEl = dialogRef.current;
    const preferred = atlasMultiRef.current
      ? atlasMultiBtnRef.current
      : atlasSearchBtnRef.current;
    const fallback = atlasMultiRef.current
      ? atlasSearchBtnRef.current
      : atlasMultiBtnRef.current;
    const target =
      (dialogEl && isElementFocusableInside(dialogEl, preferred) ? preferred : null) ??
      (dialogEl && isElementFocusableInside(dialogEl, fallback) ? fallback : null);

    pendingAtlasClearFocusRef.current = target;
    if (target) {
      target.focus({ preventScroll: true });
    }
    setAtlasSelection({ activeId: undefined, selectedIds: EMPTY_ATLAS_SELECTION });
    setAtlasRouteItemId(undefined);
  }, []);

  const handleClearAtlasSelectionFromPanel = useCallback(() => {
    pendingAtlasClearFocusRef.current = null;
    setAtlasSelection({ activeId: undefined, selectedIds: EMPTY_ATLAS_SELECTION });
    setAtlasRouteItemId(undefined);
  }, []);

  const handleOpenAtlasNeighbors = useCallback(
    (id: string) => {
      if (!graph.byId.has(id)) return;
      saveViewCameraIfNeeded();
      setAtlasPanelMode(null);
      setActiveItemId(id);
      setMode('item');
    },
    [graph, saveViewCameraIfNeeded]
  );

  const handleOpenAtlasPath = useCallback(
    (id: string) => {
      if (!graph.byId.has(id) || id === READING_PATH_TARGET_ID) return;
      saveViewCameraIfNeeded();
      setAtlasPanelMode(null);
      setActiveItemId(id);
      setMode('path');
    },
    [graph, saveViewCameraIfNeeded]
  );

  const handleInspectAtlasItem = useCallback(
    (id: string) => {
      if (!graph.byId.has(id)) {
        onClose({ kind: 'dismiss' });
        return;
      }
      onClose({ kind: 'inspect', itemId: id });
    },
    [graph, onClose]
  );

  const handleOpenItem = useCallback(
    (nextId: string) => {
      if (!graph.byId.has(nextId)) return;
      saveViewCameraIfNeeded();
      setAtlasPanelMode(null);
      if ((mode === 'item' || mode === 'path') && activeItemId && activeItemId !== nextId) {
        setBoardHistory((prev) => pushBoardHistory(prev, activeItemId, nextId));
      }
      setActiveItemId(nextId);
      setMode('item');
    },
    [activeItemId, graph, mode, saveViewCameraIfNeeded]
  );

  const handleOpenReadingPath = useCallback(() => {
    if (!activeEntry || activeEntry.id === READING_PATH_TARGET_ID) return;
    saveViewCameraIfNeeded();
    setAtlasPanelMode(null);
    setMode('path');
  }, [activeEntry, saveViewCameraIfNeeded]);

  const handleBackToItem = useCallback(() => {
    if (!activeEntry) {
      setMode('overview');
      return;
    }
    setMode('item');
  }, [activeEntry]);

  const handleStepBack = useCallback(() => {
    if (boardHistory.length === 0) return;
    const targetId = boardHistory[boardHistory.length - 1];
    setBoardHistory((prev) => prev.slice(0, -1));
    if (targetId && graph.byId.has(targetId)) {
      setActiveItemId(targetId);
      setMode('item');
    }
  }, [boardHistory, graph]);

  const handleShowOverview = useCallback(() => {
    if (modeRef.current === 'overview') return;
    saveViewCameraIfNeeded();
    setAtlasPanelMode(null);
    setMode('overview');
  }, [saveViewCameraIfNeeded]);

  const handleInspectDetail = useCallback(() => {
    if (!activeEntry) {
      onClose({ kind: 'dismiss' });
      return;
    }
    onClose({ kind: 'inspect', itemId: activeEntry.id });
  }, [activeEntry, onClose]);

  // キーボード操作（Escape / 矢印 / ＋− / 0 / 1 / Tab トラップ）
  const handleDialogKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.defaultPrevented) return;
      // IME変換中の Esc / Enter / 矢印を奪わない
      if (e.isComposing || e.keyCode === 229) return;
      lastInteractionWasKeyboardRef.current = true;
      clearTouchTapState(true);

      if (e.key === 'Enter' || e.key === ' ') {
        // 直前のポインタ操作によるクリック抑止がキーボード起動を妨げないよう解除
        gestureRef.current.suppressNextClick = false;
        gestureRef.current.suppressClickUntil = 0;
        return;
      }

      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        if (modeRef.current === 'all' && atlasPanelModeRef.current !== null) {
          closeAtlasPanel(true);
        } else {
          onClose({ kind: 'dismiss' });
        }
        return;
      }

      if (e.key === 'Tab') {
        const dialogEl = dialogRef.current;
        if (!dialogEl) return;
        const focusables = getFocusableElements(dialogEl);
        if (focusables.length === 0) {
          e.preventDefault();
          dialogEl.focus({ preventScroll: true });
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;
        const isInside = isElementFocusableInside(dialogEl, active);
        if (e.shiftKey) {
          if (!isInside || active === first || active === dialogEl) {
            e.preventDefault();
            last.focus({ preventScroll: true });
          }
        } else if (!isInside || active === last) {
          e.preventDefault();
          first.focus({ preventScroll: true });
        }
        return;
      }

      if (e.ctrlKey || e.metaKey || e.altKey) {
        return;
      }

      const targetEl = getEventElement(e.target);
      if (isTextEditingElement(targetEl) || Boolean(targetEl?.closest('.tapanel'))) {
        return;
      }

      const panStep = e.shiftKey ? 220 : 96;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        ensureFocusInsideDialog();
        viewPresetRef.current = 'manual';
        const cam = cameraRef.current;
        animateToCamera({ x: cam.x + panStep, y: cam.y, scale: cam.scale }, false);
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        ensureFocusInsideDialog();
        viewPresetRef.current = 'manual';
        const cam = cameraRef.current;
        animateToCamera({ x: cam.x - panStep, y: cam.y, scale: cam.scale }, false);
        return;
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        ensureFocusInsideDialog();
        viewPresetRef.current = 'manual';
        const cam = cameraRef.current;
        animateToCamera({ x: cam.x, y: cam.y + panStep, scale: cam.scale }, false);
        return;
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        ensureFocusInsideDialog();
        viewPresetRef.current = 'manual';
        const cam = cameraRef.current;
        animateToCamera({ x: cam.x, y: cam.y - panStep, scale: cam.scale }, false);
        return;
      }
      if (e.key === '+' || e.key === '=' || e.key === '＋' || e.code === 'NumpadAdd') {
        e.preventDefault();
        ensureFocusInsideDialog();
        zoomByFactorAtCenter(ZOOM_STEP_FACTOR);
        return;
      }
      if (e.key === '-' || e.key === '_' || e.key === '－' || e.code === 'NumpadSubtract') {
        e.preventDefault();
        ensureFocusInsideDialog();
        zoomByFactorAtCenter(1 / ZOOM_STEP_FACTOR);
        return;
      }
      if (e.key === '0' || e.code === 'Numpad0') {
        e.preventDefault();
        ensureFocusInsideDialog();
        fitView(true);
        return;
      }
      if (e.key === '1' || e.code === 'Numpad1') {
        e.preventDefault();
        ensureFocusInsideDialog();
        handleResetToOneHundred();
      }
    },
    [
      animateToCamera,
      clearTouchTapState,
      closeAtlasPanel,
      ensureFocusInsideDialog,
      fitView,
      handleResetToOneHundred,
      onClose,
      zoomByFactorAtCenter
    ]
  );

  keyDownHandlerRef.current = handleDialogKeyDown;

  // モーダル表示中のみ document へ 1 度だけ登録し、多重登録・フォーカス外れによるキー失効を防ぐ
  useEffect(() => {
    const onDocumentKeyDown = (e: KeyboardEvent) => {
      keyDownHandlerRef.current(e);
    };

    const onDocumentFocusIn = (e: FocusEvent) => {
      const dialogEl = dialogRef.current;
      if (!dialogEl || !dialogEl.isConnected) return;
      const target = e.target;
      if (target instanceof Element && isElementFocusableInside(dialogEl, target)) {
        return;
      }
      dialogEl.focus({ preventScroll: true });
    };

    document.addEventListener('keydown', onDocumentKeyDown);
    document.addEventListener('focusin', onDocumentFocusIn);

    return () => {
      document.removeEventListener('keydown', onDocumentKeyDown);
      document.removeEventListener('focusin', onDocumentFocusIn);
    };
  }, []);

  const handleDialogBlurCapture = useCallback(
    (e: ReactFocusEvent<HTMLDivElement>) => {
      const dialogEl = dialogRef.current;
      if (!dialogEl) return;
      const nextTarget = e.relatedTarget instanceof Element ? e.relatedTarget : null;
      if (nextTarget && isElementFocusableInside(dialogEl, nextTarget)) {
        return;
      }
      queueMicrotask(() => {
        ensureFocusInsideDialog();
      });
    },
    [ensureFocusInsideDialog]
  );

  // キャンバス上のポインタ操作（1本パン・2本ピンチ・2→1切替・ドラッグ/タップ判別）
  const finishPointer = useCallback(
    (
      pointerId: number,
      target: EventTarget | null,
      isCancel: boolean,
      allowSuppressClick = true,
      pointerUpInfo?: { clientX: number; clientY: number; hasModifier: boolean }
    ) => {
      const viewportEl = viewportRef.current;
      const pointers = activePointersRef.current;
      const tracked = pointers.get(pointerId);
      if (!tracked) return;

      const candidate = touchTapCandidateRef.current;
      if (candidate && candidate.pointerId === pointerId) {
        touchTapCandidateRef.current = null;
      }

      lastPointerEndTimeRef.current = performance.now();

      if (viewportEl && tracked.captured) {
        try {
          if (viewportEl.hasPointerCapture(pointerId)) {
            viewportEl.releasePointerCapture(pointerId);
          }
        } catch {
          // ignore release error
        }
      }

      pointers.delete(pointerId);
      const gesture = gestureRef.current;

      // 2本→1本へ切り替わった場合は残りの指でジャンプせずにパン継続
      if (pointers.size === 1) {
        touchTapCandidateRef.current = null;
        const remaining = Array.from(pointers.values())[0];
        if (remaining) {
          remaining.startX = remaining.x;
          remaining.startY = remaining.y;
          if (viewportEl && !remaining.captured) {
            try {
              viewportEl.setPointerCapture(remaining.id);
              remaining.captured = true;
            } catch {
              // ignore capture error
            }
          }
        }
        return;
      }

      viewportEl?.classList.remove('is-panning');

      if (gesture.hasDragged || gesture.wasPinch) {
        touchTapCandidateRef.current = null;
        if (allowSuppressClick) {
          gesture.suppressNextClick = true;
          gesture.suppressClickUntil = performance.now() + 350;
        } else {
          gesture.suppressNextClick = false;
          gesture.suppressClickUntil = 0;
        }
      } else if (!isCancel && tracked.pointerType === 'touch') {
        const targetEl = getEventElement(target);
        const isInteractive =
          tracked.startedOnInteractive ||
          Boolean(targetEl?.closest(INTERACTIVE_TAP_SELECTOR));
        if (!isInteractive) {
          const now = performance.now();
          const cam = cameraRef.current;
          const isDoubleTap =
            now - gesture.lastTapTime < 340 &&
            Math.hypot(tracked.x - gesture.lastTapX, tracked.y - gesture.lastTapY) < 32;
          gesture.lastTapTime = now;
          gesture.lastTapX = tracked.x;
          gesture.lastTapY = tracked.y;

          if (modeRef.current === 'all') {
            // 全展開では低倍率の余白シングルタップで唐突に 100% へ飛ばさず、ダブルタップで段階拡大する
            if (isDoubleTap) {
              gesture.lastTapTime = 0;
              if (cam.scale < 0.35) {
                zoomToScaleAtPoint(Math.max(0.55, cam.scale * 2.2), tracked.x, tracked.y, true);
              } else if (cam.scale < 0.92) {
                zoomToScaleAtPoint(1.0, tracked.x, tracked.y, true);
              } else if (cam.scale < 1.55) {
                zoomToScaleAtPoint(1.75, tracked.x, tracked.y, true);
              } else {
                fitView(true);
              }
            }
          } else if (cam.scale < 0.72) {
            gesture.lastTapTime = 0;
            zoomToScaleAtPoint(1.0, tracked.x, tracked.y, true);
          } else if (isDoubleTap) {
            gesture.lastTapTime = 0;
            if (cam.scale < 1.55) {
              zoomToScaleAtPoint(1.75, tracked.x, tracked.y, true);
            } else {
              fitView(true);
            }
          }
        } else if (
          candidate &&
          candidate.pointerId === pointerId &&
          pointers.size === 0 &&
          pointerUpInfo &&
          !pointerUpInfo.hasModifier
        ) {
          const now = performance.now();
          const elapsed = now - candidate.startTime;
          const surfaceEl = surfaceRef.current;
          const rect = viewportEl?.getBoundingClientRect();
          const endVx = rect ? pointerUpInfo.clientX - rect.left : tracked.lastX;
          const endVy = rect ? pointerUpInfo.clientY - rect.top : tracked.lastY;
          const moved = Math.hypot(endVx - candidate.startX, endVy - candidate.startY);
          const endTargetButton = getEnabledCanvasButton(target, surfaceEl);
          const endPointButton = getEnabledCanvasButtonFromPoint(
            pointerUpInfo.clientX,
            pointerUpInfo.clientY,
            surfaceEl
          );
          const endPointOk = candidate.pointMatched
            ? endPointButton === candidate.button
            : endPointButton === null || endPointButton === candidate.button;

          if (
            elapsed >= 0 &&
            elapsed <= TOUCH_TAP_MAX_DURATION_MS &&
            moved < TOUCH_DRAG_THRESHOLD_PX &&
            lastViewKeyRef.current === candidate.viewKey &&
            isCameraNearlyEqual(cameraRef.current, candidate.camera) &&
            endTargetButton === candidate.button &&
            endPointOk &&
            isCanvasButtonActive(candidate.button, surfaceEl)
          ) {
            clearPendingTouchTap();
            const pendingButton = candidate.button;
            const pendingViewKey = candidate.viewKey;
            const pendingPointMatched = candidate.pointMatched;
            const pendingClientX = pointerUpInfo.clientX;
            const pendingClientY = pointerUpInfo.clientY;
            const pendingCamera = { ...cameraRef.current };
            const timerId = window.setTimeout(() => {
              const current = pendingTouchTapRef.current;
              if (!current || current.timerId !== timerId) return;
              pendingTouchTapRef.current = null;

              const currentSurface = surfaceRef.current;
              if (
                activePointersRef.current.size > 0 ||
                minimapDragIdRef.current !== null ||
                lastViewKeyRef.current !== current.viewKey ||
                !isCameraNearlyEqual(cameraRef.current, current.camera) ||
                !isCanvasButtonActive(current.button, currentSurface)
              ) {
                return;
              }

              if (
                current.pointMatched &&
                typeof document.elementFromPoint === 'function' &&
                getEnabledCanvasButtonFromPoint(
                  current.endClientX,
                  current.endClientY,
                  currentSurface
                ) !== current.button
              ) {
                return;
              }

              syntheticTapGuardRef.current = {
                button: current.button,
                clientX: current.endClientX,
                clientY: current.endClientY,
                until: performance.now() + SYNTHETIC_TAP_GUARD_MS
              };
              isDispatchingSyntheticTapRef.current = true;
              try {
                current.button.click();
              } finally {
                isDispatchingSyntheticTapRef.current = false;
              }
            }, TOUCH_TAP_FALLBACK_DELAY_MS);

            pendingTouchTapRef.current = {
              pointerId,
              button: pendingButton,
              viewKey: pendingViewKey,
              endClientX: pendingClientX,
              endClientY: pendingClientY,
              pointMatched: pendingPointMatched,
              camera: pendingCamera,
              timerId
            };
          }
        }
      }

      gesture.hasDragged = false;
      gesture.wasPinch = false;
    },
    [clearPendingTouchTap, fitView, zoomToScaleAtPoint]
  );

  // capture 前に図の外（上部バー等）で離されたポインタを確実に後始末する
  useEffect(() => {
    const onWindowPointerEnd = (e: PointerEvent) => {
      if (minimapDragIdRef.current === e.pointerId) {
        minimapDragIdRef.current = null;
      }
      if (!activePointersRef.current.has(e.pointerId)) return;
      finishPointer(e.pointerId, null, true, false);
    };

    window.addEventListener('pointerup', onWindowPointerEnd);
    window.addEventListener('pointercancel', onWindowPointerEnd);

    return () => {
      window.removeEventListener('pointerup', onWindowPointerEnd);
      window.removeEventListener('pointercancel', onWindowPointerEnd);
    };
  }, [finishPointer]);

  const handleViewportPointerDown = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      const viewportEl = viewportRef.current;
      if (!viewportEl) return;

      cancelAnimation();

      const pointers = activePointersRef.current;
      const gesture = gestureRef.current;

      if (pointers.size === 0) {
        gesture.hasDragged = false;
        gesture.wasPinch = false;
        gesture.suppressNextClick = false;
        gesture.suppressClickUntil = 0;
      }

      if (pointers.size >= 2) {
        return;
      }

      const rect = viewportEl.getBoundingClientRect();
      const vx = e.clientX - rect.left;
      const vy = e.clientY - rect.top;
      const targetEl = getEventElement(e.target);
      const startedOnInteractive = Boolean(targetEl?.closest(INTERACTIVE_TAP_SELECTOR));

      if (
        pointers.size === 0 &&
        e.pointerType === 'touch' &&
        (!e.isTrusted || e.isPrimary) &&
        e.button === 0 &&
        !e.altKey &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.shiftKey &&
        !e.isDefaultPrevented()
      ) {
        const surfaceEl = surfaceRef.current;
        const startButton = getEnabledCanvasButton(e.target, surfaceEl);
        if (startButton) {
          const pointButton = getEnabledCanvasButtonFromPoint(e.clientX, e.clientY, surfaceEl);
          touchTapCandidateRef.current = {
            pointerId: e.pointerId,
            button: startButton,
            startX: vx,
            startY: vy,
            startTime: performance.now(),
            viewKey: lastViewKeyRef.current,
            camera: { ...cameraRef.current },
            pointMatched: pointButton === startButton
          };
        }
      }

      pointers.set(e.pointerId, {
        id: e.pointerId,
        x: vx,
        y: vy,
        lastX: vx,
        lastY: vy,
        startX: vx,
        startY: vy,
        pointerType: e.pointerType,
        captured: false,
        startedOnInteractive
      });

      if (pointers.size === 2) {
        touchTapCandidateRef.current = null;
        gesture.wasPinch = true;
        gesture.hasDragged = true;
        const [p1, p2] = Array.from(pointers.values());
        for (const p of [p1, p2]) {
          p.x = p.lastX;
          p.y = p.lastY;
          if (!p.captured) {
            try {
              viewportEl.setPointerCapture(p.id);
              p.captured = true;
            } catch {
              // ignore capture error
            }
          }
        }
        viewportEl.classList.add('is-panning');
        gesture.pinchPrevMidX = (p1.x + p2.x) / 2;
        gesture.pinchPrevMidY = (p1.y + p2.y) / 2;
        gesture.pinchPrevDist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
      }
    },
    [cancelAnimation]
  );

  const handleViewportPointerMove = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      const viewportEl = viewportRef.current;
      if (!viewportEl) return;
      const pointers = activePointersRef.current;
      const tracked = pointers.get(e.pointerId);
      if (!tracked) return;

      // マウスボタンが既に離れている残留追跡は破棄（タッチの二本指操作には触れない）
      if (e.pointerType === 'mouse' && e.buttons === 0) {
        finishPointer(e.pointerId, null, true, false);
        return;
      }

      const rect = viewportEl.getBoundingClientRect();
      const vx = e.clientX - rect.left;
      const vy = e.clientY - rect.top;
      tracked.lastX = vx;
      tracked.lastY = vy;
      const gesture = gestureRef.current;

      if (pointers.size === 1) {
        if (!gesture.hasDragged) {
          const threshold =
            tracked.pointerType === 'mouse'
              ? MOUSE_DRAG_THRESHOLD_PX
              : TOUCH_DRAG_THRESHOLD_PX;
          if (Math.hypot(vx - tracked.startX, vy - tracked.startY) < threshold) {
            return;
          }
          touchTapCandidateRef.current = null;
          gesture.hasDragged = true;
          viewPresetRef.current = 'manual';
          if (!tracked.captured) {
            try {
              viewportEl.setPointerCapture(e.pointerId);
              tracked.captured = true;
            } catch {
              // ignore capture error
            }
          }
          viewportEl.classList.add('is-panning');
        }

        const dx = vx - tracked.x;
        const dy = vy - tracked.y;
        tracked.x = vx;
        tracked.y = vy;

        const cam = cameraRef.current;
        applyCamera({ x: cam.x + dx, y: cam.y + dy, scale: cam.scale });
        return;
      }

      if (pointers.size === 2) {
        touchTapCandidateRef.current = null;
        tracked.x = vx;
        tracked.y = vy;
        const [p1, p2] = Array.from(pointers.values());
        const midX = (p1.x + p2.x) / 2;
        const midY = (p1.y + p2.y) / 2;
        const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y);

        const cam = cameraRef.current;
        let nextScale = cam.scale;
        if (gesture.pinchPrevDist >= 10 && dist >= 10) {
          const minScale = getMinScale(fitScaleRef.current);
          nextScale = clamp(cam.scale * (dist / gesture.pinchPrevDist), minScale, MAX_SCALE);
        }
        const ratio = nextScale / cam.scale;
        const nextX = midX - (gesture.pinchPrevMidX - cam.x) * ratio;
        const nextY = midY - (gesture.pinchPrevMidY - cam.y) * ratio;

        viewPresetRef.current = 'manual';
        applyCamera({ x: nextX, y: nextY, scale: nextScale });

        gesture.pinchPrevMidX = midX;
        gesture.pinchPrevMidY = midY;
        gesture.pinchPrevDist = dist;
      }
    },
    [applyCamera, finishPointer]
  );

  const handleViewportPointerUp = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      finishPointer(e.pointerId, e.target, false, true, {
        clientX: e.clientX,
        clientY: e.clientY,
        hasModifier: e.altKey || e.ctrlKey || e.metaKey || e.shiftKey
      });
    },
    [finishPointer]
  );

  const handleViewportPointerCancel = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      finishPointer(e.pointerId, e.target, true);
    },
    [finishPointer]
  );

  const handleViewportLostPointerCapture = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      // タッチの implicit capture が子孫要素から viewport へ移る際、
      // 子孫の lostpointercapture がバブルするため viewport 自身の喪失だけを対象にする
      if (e.target !== e.currentTarget) return;
      if (e.currentTarget.hasPointerCapture(e.pointerId)) return;
      finishPointer(e.pointerId, e.target, true);
    },
    [finishPointer]
  );

  const handleViewportContextMenuCapture = useCallback(() => {
    clearTouchTapState(false);
  }, [clearTouchTapState]);

  const handleDialogPointerDownCapture = useCallback(() => {
    lastInteractionWasKeyboardRef.current = false;
    clearTouchTapState(true);
  }, [clearTouchTapState]);

  const handleDialogClickCapture = useCallback(
    (e: ReactMouseEvent<HTMLDivElement>) => {
      if (isDispatchingSyntheticTapRef.current) {
        return;
      }

      // 通常の click が来た場合は補完予約を破棄し、元の動作をそのまま通す
      if (pendingTouchTapRef.current) {
        clearPendingTouchTap();
        return;
      }

      const guard = syntheticTapGuardRef.current;
      if (!guard) return;

      // キーボード起動（Enter / Space）や支援技術の click（detail === 0）は抑止しない
      if (e.detail === 0) {
        syntheticTapGuardRef.current = null;
        return;
      }

      if (performance.now() >= guard.until) {
        syntheticTapGuardRef.current = null;
        return;
      }

      const targetEl = getEventElement(e.target);
      const clickedButton = targetEl?.closest('button') ?? null;
      const isSameButton = clickedButton === guard.button;
      const isNearTapPoint =
        Math.hypot(e.clientX - guard.clientX, e.clientY - guard.clientY) <=
        GHOST_CLICK_RADIUS_PX;

      if (isSameButton || isNearTapPoint) {
        e.preventDefault();
        e.stopPropagation();
        syntheticTapGuardRef.current = null;
      }
    },
    [clearPendingTouchTap]
  );

  const handleViewportClickCapture = useCallback((e: ReactMouseEvent<HTMLDivElement>) => {
    if (isDispatchingSyntheticTapRef.current) {
      return;
    }
    const gesture = gestureRef.current;
    // キーボード起動（Enter / Space）や支援技術の click（detail === 0）は抑止しない
    if (e.detail === 0) {
      gesture.suppressNextClick = false;
      gesture.suppressClickUntil = 0;
      return;
    }
    if (gesture.suppressNextClick && performance.now() < gesture.suppressClickUntil) {
      e.preventDefault();
      e.stopPropagation();
      gesture.suppressNextClick = false;
      gesture.suppressClickUntil = 0;
      return;
    }
    if (gesture.suppressNextClick) {
      gesture.suppressNextClick = false;
      gesture.suppressClickUntil = 0;
    }
  }, []);

  const handleViewportDoubleClick = useCallback(
    (e: ReactMouseEvent<HTMLDivElement>) => {
      const targetEl = getEventElement(e.target);
      if (targetEl?.closest('button, a, [role="button"], .tb-minimap')) return;
      const viewportEl = viewportRef.current;
      if (!viewportEl) return;

      const rect = viewportEl.getBoundingClientRect();
      const vx = e.clientX - rect.left;
      const vy = e.clientY - rect.top;
      const cam = cameraRef.current;

      if (modeRef.current === 'all') {
        if (cam.scale < 0.35) {
          zoomToScaleAtPoint(Math.max(0.55, cam.scale * 2.2), vx, vy, true);
        } else if (cam.scale < 0.92) {
          zoomToScaleAtPoint(1.05, vx, vy, true);
        } else if (cam.scale < 1.6) {
          zoomToScaleAtPoint(1.8, vx, vy, true);
        } else {
          fitView(true);
        }
        return;
      }

      if (cam.scale < 0.92) {
        zoomToScaleAtPoint(1.05, vx, vy, true);
      } else if (cam.scale < 1.6) {
        zoomToScaleAtPoint(1.8, vx, vy, true);
      } else {
        fitView(true);
      }
    },
    [fitView, zoomToScaleAtPoint]
  );

  const handleViewportFocusCapture = useCallback(
    (e: ReactFocusEvent<HTMLDivElement>) => {
      const viewportEl = viewportRef.current;
      const surfaceEl = surfaceRef.current;
      const target = e.target instanceof HTMLElement ? e.target : null;
      if (!viewportEl || !surfaceEl || !target || !surfaceEl.contains(target)) return;

      if (viewportEl.scrollLeft !== 0) viewportEl.scrollLeft = 0;
      if (viewportEl.scrollTop !== 0) viewportEl.scrollTop = 0;

      // ポインタ操作中・タップ直後はクリック対象を動かさない（キーボード移動時のみ追従）
      if (
        !lastInteractionWasKeyboardRef.current ||
        isDispatchingSyntheticTapRef.current ||
        activePointersRef.current.size > 0 ||
        performance.now() - lastPointerEndTimeRef.current < 450
      ) {
        return;
      }

      const box = getLogicalRelativeBox(target, surfaceEl);
      const cam = cameraRef.current;
      const vw = viewportSizeRef.current.width || viewportEl.clientWidth;
      const vh = viewportSizeRef.current.height || viewportEl.clientHeight;
      if (vw <= 0 || vh <= 0) return;

      const screenLeft = cam.x + box.left * cam.scale;
      const screenRight = cam.x + box.right * cam.scale;
      const screenTop = cam.y + box.top * cam.scale;
      const screenBottom = cam.y + box.bottom * cam.scale;
      const margin = Math.min(40, vw * 0.1, vh * 0.1);

      const isVisible =
        screenLeft >= margin &&
        screenRight <= vw - margin &&
        screenTop >= margin &&
        screenBottom <= vh - margin;

      if (!isVisible) {
        viewPresetRef.current = 'manual';
        animateToCamera(
          {
            x: vw / 2 - box.cx * cam.scale,
            y: vh / 2 - box.cy * cam.scale,
            scale: cam.scale
          },
          true
        );
      }
    },
    [animateToCamera]
  );

  const handleViewportScroll = useCallback(() => {
    const viewportEl = viewportRef.current;
    if (!viewportEl) return;
    if (viewportEl.scrollLeft !== 0) viewportEl.scrollLeft = 0;
    if (viewportEl.scrollTop !== 0) viewportEl.scrollTop = 0;
  }, []);

  // ミニマップ上のクリック／ドラッグで該当位置へパン
  const panFromMinimapClientPoint = useCallback(
    (clientX: number, clientY: number) => {
      const miniCanvas = minimapCanvasRef.current;
      if (!miniCanvas) return;
      const cw = contentSizeRef.current.width;
      const ch = contentSizeRef.current.height;
      const vw = viewportSizeRef.current.width;
      const vh = viewportSizeRef.current.height;
      if (cw <= 0 || ch <= 0 || vw <= 0 || vh <= 0) return;

      const rect = miniCanvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const ratioX = clamp((clientX - rect.left) / rect.width, 0, 1);
      const ratioY = clamp((clientY - rect.top) / rect.height, 0, 1);
      const logicalX = ratioX * cw;
      const logicalY = ratioY * ch;
      const cam = cameraRef.current;
      viewPresetRef.current = 'manual';
      applyCamera({
        x: vw / 2 - logicalX * cam.scale,
        y: vh / 2 - logicalY * cam.scale,
        scale: cam.scale
      });
    },
    [applyCamera]
  );

  const handleMinimapPointerDown = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      e.stopPropagation();
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      cancelAnimation();
      minimapDragIdRef.current = e.pointerId;
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // ignore capture error
      }
      panFromMinimapClientPoint(e.clientX, e.clientY);
    },
    [cancelAnimation, panFromMinimapClientPoint]
  );

  const handleMinimapPointerMove = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (minimapDragIdRef.current !== e.pointerId) return;
      e.stopPropagation();
      panFromMinimapClientPoint(e.clientX, e.clientY);
    },
    [panFromMinimapClientPoint]
  );

  const handleMinimapPointerEnd = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {
    if (minimapDragIdRef.current !== e.pointerId) return;
    e.stopPropagation();
    minimapDragIdRef.current = null;
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // ignore release error
    }
  }, []);

  const handleMinimapLostPointerCapture = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      e.stopPropagation();
      if (e.target !== e.currentTarget) return;
      if (e.currentTarget.hasPointerCapture(e.pointerId)) return;
      handleMinimapPointerEnd(e);
    },
    [handleMinimapPointerEnd]
  );

  const handleMinimapClick = useCallback((e: ReactMouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
  }, []);

  const handleCloseAtlasPanel = useCallback(() => {
    closeAtlasPanel(true);
  }, [closeAtlasPanel]);

  if (typeof document === 'undefined') {
    return null;
  }

  const showReturnToAllLabel = hasEnteredAll && (mode === 'item' || mode === 'path');
  const modeSwitchNav = (
    <div className="tb-mode-switch" role="group" aria-label="図の表示切り替え">
      <button
        ref={mode === 'topics' ? topicsModeBtnRef : undefined}
        type="button"
        className={`tb-mode-btn${mode === 'topics' ? ' is-active' : ''}`}
        aria-pressed={mode === 'topics'}
        aria-label={
          mode === 'topics'
            ? 'まとまり図（現在表示中）'
            : 'まとまり図へ切り替え'
        }
        onClick={handleShowTopics}
      >
        まとまり
      </button>
      <button
        type="button"
        className={`tb-mode-btn${mode === 'overview' ? ' is-active' : ''}`}
        aria-pressed={mode === 'overview'}
        aria-label={
          mode === 'overview'
            ? '要点図（現在表示中）'
            : '要点図（主な節目の見取り図）へ切り替え'
        }
        onClick={handleShowOverview}
      >
        要点図
      </button>
      <button
        type="button"
        className="tb-mode-btn"
        aria-pressed={false}
        aria-label={
          showReturnToAllLabel
            ? `全${graph.allEntries.length}項目の全展開に戻る`
            : `全${graph.allEntries.length}項目をすべて展開して見る`
        }
        onClick={handleShowAll}
      >
        <span className="tb-btn-label-full">
          {showReturnToAllLabel ? '全展開に戻る' : 'すべて展開'}
        </span>
        <span className="tb-btn-label-short" aria-hidden="true">
          全展開
        </span>
      </button>
    </div>
  );

  return createPortal(
    <div
      ref={dialogRef}
      className={`tb-overlay${mode === 'all' ? ' is-mode-all' : ''}${
        mode === 'topics' ? ' is-mode-topics' : ''
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby={dialogTitleId}
      tabIndex={-1}
      onBlurCapture={handleDialogBlurCapture}
      onPointerDownCapture={handleDialogPointerDownCapture}
      onClickCapture={handleDialogClickCapture}
    >
      <header className={`tb-header${mode === 'all' ? ' tb-header--all' : ''}`}>
        {mode === 'all' ? (
          <>
            <div className="tb-all-head-brand">
              <span className="tb-board-heading" id={dialogTitleId}>
                定理のつながり
                <span className="tb-sr-only">（すべて展開・全{graph.allEntries.length}件）</span>
              </span>
              <span
                className="tb-all-count-badge"
                aria-label={`全${graph.allEntries.length}項目、${totalEdgeCount}件の関係`}
              >
                全{graph.allEntries.length}件
              </span>
            </div>

            <div className="tb-all-head-tools" role="group" aria-label="定理のつながりの操作">
              <button
                type="button"
                className="tb-bar-btn"
                aria-label="まとまり図へ切り替え"
                onClick={handleShowTopics}
              >
                まとまり
              </button>
              <button
                type="button"
                className="tb-bar-btn"
                aria-label="要点図（主な節目の見取り図）へ切り替え"
                onClick={handleShowOverview}
              >
                要点図
              </button>
              <button
                ref={atlasSearchBtnRef}
                type="button"
                className={`tb-bar-btn${atlasPanelMode === 'search' ? ' is-toggled' : ''}`}
                aria-expanded={atlasPanelMode === 'search'}
                aria-label="全項目から定理を探す"
                onClick={(e) => toggleAtlasPanel('search', e.currentTarget)}
              >
                探す
              </button>
              <button
                ref={atlasMultiBtnRef}
                type="button"
                className={`tb-bar-btn${atlasMulti ? ' is-toggled' : ''}`}
                aria-pressed={atlasMulti}
                aria-label={
                  atlasMulti
                    ? `複数選択を終了する（現在${atlasSelection.selectedIds.size}件選択中）`
                    : '複数選択に切り替える'
                }
                onClick={() => setAtlasMulti((prev) => !prev)}
              >
                <span className="tb-all-multi-full">複数選択</span>
                <span className="tb-all-multi-short" aria-hidden="true">
                  複数
                </span>
                {(atlasMulti || atlasSelection.selectedIds.size > 1) &&
                  atlasSelection.selectedIds.size > 0 && (
                    <span className="tb-btn-badge">{atlasSelection.selectedIds.size}</span>
                  )}
              </button>
            </div>

            <div className="tb-all-head-close">
              <button
                type="button"
                className="tb-bar-btn tb-close-btn"
                aria-label="閉じる"
                onClick={() => onClose({ kind: 'dismiss' })}
              >
                <span aria-hidden="true">×</span>
                <span className="tb-close-label">閉じる</span>
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="tb-header-left">
              {mode === 'path' && activeEntry ? (
                <>
                  {modeSwitchNav}
                  <button
                    type="button"
                    className="tb-bar-btn"
                    aria-label={`${activeEntry.label}の前後のつながりの図へ戻る`}
                    onClick={handleBackToItem}
                  >
                    <span className="tb-btn-label-full">← 前後の図</span>
                    <span className="tb-btn-label-short" aria-hidden="true">
                      ← 前後
                    </span>
                  </button>
                  <div className="tb-context-pill" id={dialogTitleId}>
                    <span className="tb-context-code">{activeEntry.label}</span>
                    <span className="tb-context-title">予想までの道順</span>
                  </div>
                </>
              ) : mode === 'item' && activeEntry ? (
                <>
                  {modeSwitchNav}
                  <button
                    type="button"
                    className="tb-bar-btn"
                    disabled={!prevHistoryEntry}
                    aria-label={
                      prevHistoryEntry
                        ? `前の項目へ戻る（${prevHistoryEntry.label}）`
                        : '前の項目へ戻る'
                    }
                    title={prevHistoryEntry ? `前：${prevHistoryEntry.label}` : undefined}
                    onClick={handleStepBack}
                  >
                    <span className="tb-btn-label-full">← 戻る</span>
                    <span className="tb-btn-label-short" aria-hidden="true">
                      ←
                    </span>
                  </button>
                  <div className="tb-context-pill" id={dialogTitleId}>
                    <span className="tb-context-code">{activeEntry.label}</span>
                    <span className="tb-context-title">
                      {getHeaderContextTitle(activeEntry.title, activeEntry.short)}
                    </span>
                  </div>
                </>
              ) : (
                <>
                  <span className="tb-board-heading tb-board-heading--mode" id={dialogTitleId}>
                    定理のつながり
                    <span className="tb-sr-only">
                      {mode === 'topics' ? '（まとまり）' : '（要点図）'}
                    </span>
                  </span>
                  {modeSwitchNav}
                  {activeEntry && (
                    <button
                      type="button"
                      className="tb-bar-btn tb-bar-btn--subtle tb-bar-btn--overview-item"
                      onClick={() => {
                        saveViewCameraIfNeeded();
                        setMode('item');
                      }}
                      aria-label={`${activeEntry.label}の前後のつながりを見る`}
                    >
                      {activeEntry.label}の前後
                    </button>
                  )}
                </>
              )}
            </div>

            <div className="tb-header-right">
              {mode === 'topics' && (
                <button
                  ref={topicsResetBtnRef}
                  type="button"
                  className="tb-bar-btn tb-bar-btn--subtle tb-reset-topics-btn"
                  disabled={!hasExpandedTopics}
                  aria-label="開いている枝をまとめて閉じて頂点へ戻る"
                  title="開いている枝をまとめて閉じて頂点へ戻る"
                  onClick={handleResetTopics}
                >
                  <span className="tb-reset-label-full">まとめて閉じる</span>
                  <span className="tb-reset-label-mid" aria-hidden="true">
                    枝を閉じる
                  </span>
                  <span className="tb-reset-label-short" aria-hidden="true">
                    畳む
                  </span>
                </button>
              )}
              {(mode === 'item' || mode === 'path') && activeEntry && (
                <button
                  type="button"
                  className="tb-bar-btn is-primary"
                  aria-label={`${activeEntry.label}の詳細・本文リンクへ進む`}
                  onClick={handleInspectDetail}
                >
                  <span className="tb-btn-label-full">詳細を読む</span>
                  <span className="tb-btn-label-short" aria-hidden="true">
                    詳細
                  </span>
                </button>
              )}
              <button
                type="button"
                className="tb-bar-btn tb-close-btn"
                aria-label="閉じる"
                onClick={() => onClose({ kind: 'dismiss' })}
              >
                <span aria-hidden="true">×</span>
                <span className="tb-close-label">閉じる</span>
              </button>
            </div>
          </>
        )}
      </header>

      {mode === 'all' && (
        <div
          className="tb-atlas-bar"
          role="region"
          aria-label="選択中の項目と操作"
        >
          <div className="tb-atlas-bar-info">
            {atlasActiveEntry ? (
              <>
                <span className="tb-atlas-bar-code">{atlasActiveEntry.label}</span>
                <span className="tb-atlas-bar-title">{atlasActiveEntry.short}</span>
                {atlasSelection.selectedIds.size > 1 && (
                  <span className="tb-atlas-bar-chip">
                    {atlasSelection.selectedIds.size}件選択
                  </span>
                )}
                {atlasRoute && (
                  <span
                    className="tb-atlas-bar-chip is-route"
                    title={atlasRouteChipTitle}
                  >
                    読み方の一例
                  </span>
                )}
              </>
            ) : (
              <span className="tb-atlas-bar-guide">
                <span className="tb-atlas-guide-full">
                  {atlasMulti
                    ? '複数選択中：項目を押すと複数のつながりを同時に強調できます'
                    : '下から上へ。頂点はリーマン予想です。項目を押すと、つながりが光ります'}
                </span>
                <span className="tb-atlas-guide-compact">
                  {atlasMulti ? 'タップで選択・解除' : '下から上へ。頂点はリーマン予想'}
                </span>
              </span>
            )}
          </div>

          <div className="tb-atlas-bar-actions">
            {atlasActiveEntry && (
              <button
                type="button"
                className="tb-bar-btn tb-bar-btn--compact"
                aria-label={`${atlasActiveEntry.label}へ拡大して移動`}
                onClick={() => focusAtlasNode(atlasActiveEntry.id, true, true)}
              >
                <span className="tb-btn-label-full">ここへ拡大</span>
                <span className="tb-btn-label-short" aria-hidden="true">
                  拡大
                </span>
              </button>
            )}
            <button
              ref={atlasDetailBtnRef}
              type="button"
              className={`tb-bar-btn tb-bar-btn--compact${
                atlasPanelMode === 'detail'
                  ? ' is-toggled'
                  : atlasActiveEntry
                    ? ' is-primary'
                    : ''
              }`}
              aria-expanded={atlasPanelMode === 'detail'}
              aria-label={
                atlasActiveEntry
                  ? `${atlasActiveEntry.label}の関係・詳細を開く`
                  : '図の見方と関係・詳細を開く'
              }
              onClick={(e) => toggleAtlasPanel('detail', e.currentTarget)}
            >
              <span className="tb-btn-label-full">関係・詳細</span>
              <span className="tb-btn-label-short" aria-hidden="true">
                詳細
              </span>
            </button>
            {(atlasSelection.selectedIds.size > 0 || atlasRoute) && (
              <button
                type="button"
                className="tb-bar-btn tb-bar-btn--compact"
                aria-label="選択と強調をすべて解除"
                onClick={handleClearAtlasSelectionFromBar}
              >
                解除
              </button>
            )}
          </div>
        </div>
      )}

      <div className="tb-atlas-frame">
        <div
          ref={viewportRef}
          className="tb-viewport"
          role="region"
          aria-label={
            mode === 'all'
              ? `全${graph.allEntries.length}項目を下から上へ積み上げた関係図（最上段の頂点は定義 17.3 リーマン予想。ドラッグやピンチ、矢印キーで移動・拡大縮小でき、項目を押すと関係線を強調します）`
              : mode === 'topics'
                ? '本の主な問いのまとまり図（最上段はリーマン予想。枝を押して開き、項目を押すと前後の図を開きます。ホイールやドラッグで移動、Ctrl付きホイールやピンチで拡大縮小できます）'
                : mode === 'path' && activeEntry
                  ? `${activeEntry.label}からリーマン予想までを下から上へたどる読み進め方の道順図（ホイールやドラッグで上下移動、Ctrl付きホイールやピンチで拡大縮小できます）`
                  : mode === 'item' && activeEntry
                    ? `${activeEntry.label}の前後のつながりの図（ドラッグやピンチ、矢印キーで移動・拡大縮小できます）`
                    : '全体の見取り図（ドラッグやピンチ、矢印キーで移動・拡大縮小できます）'
          }
          onPointerDown={handleViewportPointerDown}
          onPointerMove={handleViewportPointerMove}
          onPointerUp={handleViewportPointerUp}
          onPointerCancel={handleViewportPointerCancel}
          onLostPointerCapture={handleViewportLostPointerCapture}
          onContextMenuCapture={handleViewportContextMenuCapture}
          onClickCapture={handleViewportClickCapture}
          onDoubleClick={handleViewportDoubleClick}
          onFocusCapture={handleViewportFocusCapture}
          onScroll={handleViewportScroll}
        >
          <div ref={surfaceRef} className="tb-surface">
            {mode === 'all' && atlasLayout ? (
              <TheoremAtlasCanvas
                layout={atlasLayout}
                activeId={atlasSelection.activeId}
                selectedIds={atlasSelection.selectedIds}
                route={atlasRoute}
                onSelect={handleAtlasSelect}
              />
            ) : mode === 'topics' ? (
              <TopicsBoardFrame
                graph={graph}
                expandedIds={topicExpandedIds}
                onToggle={handleToggleTopic}
                onSelect={handleOpenItem}
                activeId={activeEntry?.id ?? atlasSelection.activeId}
                selectedIds={atlasSelection.selectedIds}
                compact={isTopicsCompact}
                onContentSizeChange={handleContentSizeChange}
              />
            ) : mode === 'path' && activeEntry ? (
              <PathBoardFrame
                graph={graph}
                itemId={activeEntry.id}
                width={pathBoardWidth}
                onSelectItem={handleOpenItem}
                onContentSizeChange={handleContentSizeChange}
              />
            ) : mode === 'item' && activeEntry ? (
              <TheoremBoardLocalCanvas
                graph={graph}
                itemId={activeEntry.id}
                isShrunk={hudFlags.isShrunk}
                onSelectItem={handleOpenItem}
                onFocusCenter={handleFocusCenter}
                onOpenReadingPath={handleOpenReadingPath}
                onContentSizeChange={handleContentSizeChange}
              />
            ) : (
              <TheoremOverview
                selectedId={activeEntry?.id}
                onSelect={handleOpenItem}
                layoutMode="wide"
                boardMode
                onContentSizeChange={handleContentSizeChange}
              />
            )}
          </div>

          {hudFlags.showMinimap && (
            <div
              className="tb-minimap"
              aria-hidden="true"
              onPointerDown={handleMinimapPointerDown}
              onPointerMove={handleMinimapPointerMove}
              onPointerUp={handleMinimapPointerEnd}
              onPointerCancel={handleMinimapPointerEnd}
              onLostPointerCapture={handleMinimapLostPointerCapture}
              onClick={handleMinimapClick}
            >
              <div ref={minimapCanvasRef} className="tb-minimap-canvas">
                <div ref={minimapRectRef} className="tb-minimap-rect" />
              </div>
            </div>
          )}
        </div>

        {mode === 'all' && atlasPanelMode !== null && (
          <TheoremAtlasPanel
            graph={graph}
            mode={atlasPanelMode}
            activeId={atlasSelection.activeId}
            selectedIds={atlasSelection.selectedIds}
            multi={atlasMulti}
            route={atlasRoute}
            onClose={handleCloseAtlasPanel}
            onJump={handleAtlasJump}
            onToggleRoute={handleToggleAtlasRoute}
            onClearSelection={handleClearAtlasSelectionFromPanel}
            onOpenNeighbors={handleOpenAtlasNeighbors}
            onOpenPath={handleOpenAtlasPath}
            onInspect={handleInspectAtlasItem}
          />
        )}
      </div>

      <footer className="tb-footer">
        <div className="tb-zoom-group" role="group" aria-label="拡大・縮小と表示位置">
          <button
            type="button"
            className="tb-zoom-btn"
            disabled={!hudFlags.canZoomOut}
            aria-label="縮小"
            title="縮小（-）"
            onClick={() => zoomByFactorAtCenter(1 / ZOOM_STEP_FACTOR)}
          >
            −
          </button>
          <button
            ref={zoomResetBtnRef}
            type="button"
            className="tb-zoom-btn tb-zoom-pct"
            aria-label="等倍（100%）にする"
            title="等倍（100%）にする（1キー）"
            onClick={handleResetToOneHundred}
          >
            <span ref={zoomTextRef}>100%</span>
          </button>
          <button
            type="button"
            className="tb-zoom-btn"
            disabled={!hudFlags.canZoomIn}
            aria-label="拡大"
            title="拡大（+）"
            onClick={() => zoomByFactorAtCenter(ZOOM_STEP_FACTOR)}
          >
            ＋
          </button>
          <button
            type="button"
            className="tb-zoom-btn tb-fit-btn"
            aria-label="現在の図の全体を画面に収める"
            title="全体を収める（0キー）"
            onClick={() => fitView(true)}
          >
            <span className="tb-fit-label-full">全体を収める</span>
            <span className="tb-fit-label-short" aria-hidden="true">
              全体
            </span>
          </button>
          {(mode === 'all' || mode === 'topics') && hasAtlasApex && (
            <button
              type="button"
              className="tb-zoom-btn tb-apex-btn"
              aria-label={
                mode === 'topics'
                  ? '最上段の定義 17.3（リーマン予想）を上部に表示'
                  : '頂点の定義 17.3（リーマン予想）を上部中央に拡大表示'
              }
              title={
                mode === 'topics'
                  ? '最上段の定義 17.3（リーマン予想）を上部に表示'
                  : '頂点の定義 17.3（リーマン予想）を上部中央に拡大表示'
              }
              onClick={mode === 'topics' ? handleFocusTopicsApex : handleFocusAtlasApex}
            >
              <span className="tb-apex-label-full">リーマン予想へ</span>
              <span className="tb-apex-label-short" aria-hidden="true">
                予想へ
              </span>
            </button>
          )}
        </div>

        <p className="tb-footer-hint tb-footer-hint--desktop">
          <span className="tb-footer-hint-full">
            {mode === 'all'
              ? atlasRoute
                ? '道順は読み方の一例／内訳は「関係・詳細」で確認・ドラッグ移動'
                : '単線＝証明に使う・二重線＝応用／線種や説明は「関係・詳細」へ'
              : mode === 'topics'
                ? 'ホイールで移動・Ctrl＋ホイールで拡大／枝を押して開き、項目で前後図へ'
                : mode === 'path'
                  ? 'ホイールで上下移動・Ctrl＋ホイールで拡大／項目を押すと前後図へ'
                  : mode === 'item'
                    ? '下から上へ／関連項目を選ぶと続けてたどれます'
                    : '定理を選ぶと前後のつながりを開きます'}
          </span>
          <span className="tb-footer-hint-short">
            {mode === 'all'
              ? atlasRoute
                ? '道順は読み方の一例／「関係・詳細」'
                : '単線＝証明・二重線＝応用／「関係・詳細」'
              : mode === 'topics'
                ? 'ホイールで移動・Ctrl＋ホイールで拡大'
                : mode === 'path'
                  ? 'ホイールで移動・項目で前後図へ'
                  : mode === 'item'
                    ? '下から上へ／関連項目を続けてたどれます'
                    : '定理を選ぶと前後図を開きます'}
          </span>
        </p>
        <p
          className={`tb-footer-hint tb-footer-hint--touch${
            mode === 'all' && atlasRoute ? ' is-route-notice' : ''
          }`}
        >
          {mode === 'all'
            ? atlasRoute
              ? '道順は読み方の一例／内訳は詳細で確認'
              : '単線＝証明・二重線＝応用／解説は詳細へ'
            : mode === 'topics'
              ? '指で移動・広げて拡大／枝を押して展開、項目で前後図へ'
              : mode === 'path'
                ? '指で移動・拡大／項目タップで前後図へ'
                : mode === 'item'
                  ? '指で移動・広げて拡大／下から上へ'
                  : '指で移動・広げて拡大／定理をタップ'}
        </p>
      </footer>
    </div>,
    document.body
  );
}
