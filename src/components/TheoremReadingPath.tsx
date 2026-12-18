import { useId, useMemo } from 'react';
import type { GuideEntry, LinkKind } from '../data/theoremGuide';
import {
  getEntryKind,
  getRoleDisplayLabel,
  isDefEntry,
  LINK_KIND_META,
  type GuideGraph,
  type ResolvedGuideEdge
} from './theoremGuideModel';
import { InlineMathText } from './TheoremBoardPrimitives';
import './TheoremReadingPath.css';

export const READING_PATH_TARGET_ID = 'def-17-3';

export interface ReadingStep {
  edge: ResolvedGuideEdge;
  reverse: boolean;
}

export interface TheoremReadingPathProps {
  graph: GuideGraph;
  itemId: string;
  onSelectItem: (id: string) => void;
}

/**
 * 読み進め方の道順を 1 本選ぶための編集上の重み（数学的意味はない）。
 * - 順方向の use / idea を優先しつつ、応用からは出発点へ戻りやすくし、
 *   conditional 以外から conditional への短絡を避ける。
 */
const BASE_KIND_COST: Readonly<Record<LinkKind, number>> = {
  use: 1,
  idea: 2,
  compare: 3,
  verify: 3,
  apply: 3
};

const REVERSE_PENALTY_DEFAULT = 9;
const REVERSE_PENALTY_APPLY = 1;
const ENTER_CONDITIONAL_PENALTY = 27;

const KIND_TIE_PRIORITY: Readonly<Record<LinkKind, number>> = {
  use: 0,
  apply: 1,
  idea: 2,
  compare: 3,
  verify: 4
};

const REVERSE_BADGE_LABELS: Readonly<Record<LinkKind, string>> = {
  use: '使った結果へ戻る',
  apply: '応用から戻る',
  idea: '発想のもとへ戻る',
  compare: '逆向きにたどる',
  verify: '照合元へ戻る'
};

interface CandidateState {
  dist: number;
  hops: number;
  prevId: string | null;
  step: ReadingStep | null;
  prevOrder: number;
}

function buildOrderMap(graph: GuideGraph): Map<string, number> {
  const orderMap = new Map<string, number>();
  let idx = 0;
  for (const entry of graph.allEntries) {
    if (!orderMap.has(entry.id)) {
      orderMap.set(entry.id, idx);
      idx += 1;
    }
  }
  for (const id of graph.byId.keys()) {
    if (!orderMap.has(id)) {
      orderMap.set(id, idx);
      idx += 1;
    }
  }
  return orderMap;
}

function computeStepCost(
  edge: ResolvedGuideEdge,
  reverse: boolean,
  fromEntry: GuideEntry,
  toEntry: GuideEntry
): number {
  let cost = BASE_KIND_COST[edge.kind];
  if (reverse) {
    cost += edge.kind === 'apply' ? REVERSE_PENALTY_APPLY : REVERSE_PENALTY_DEFAULT;
  }
  if (fromEntry.role !== 'conditional' && toEntry.role === 'conditional') {
    cost += ENTER_CONDITIONAL_PENALTY;
  }
  return cost;
}

function isBetterCandidate(
  nextDist: number,
  nextHops: number,
  nextStep: ReadingStep,
  nextPrevOrder: number,
  nextPrevId: string,
  current: CandidateState | undefined
): boolean {
  if (!current) return true;
  if (nextDist !== current.dist) return nextDist < current.dist;
  if (nextHops !== current.hops) return nextHops < current.hops;
  if (!current.step) return false;
  if (nextStep.reverse !== current.step.reverse) {
    return !nextStep.reverse;
  }
  const kindDiff =
    KIND_TIE_PRIORITY[nextStep.edge.kind] - KIND_TIE_PRIORITY[current.step.edge.kind];
  if (kindDiff !== 0) return kindDiff < 0;
  if (nextPrevOrder !== current.prevOrder) return nextPrevOrder < current.prevOrder;
  const prevIdDiff = nextPrevId.localeCompare(current.prevId ?? '');
  if (prevIdDiff !== 0) return prevIdDiff < 0;
  return nextStep.edge.why.localeCompare(current.step.edge.why) < 0;
}

/**
 * 選択項目 itemId からリーマン予想の定義（def-17-3）までの道順を
 * 公開済みの実在する辺だけで探索する純関数。
 *
 * - 頂点自身（itemId === 'def-17-3'）は [] を返す。
 * - itemId または def-17-3 が公開グラフにない場合、または到達不能な場合は null を返す。
 * - 各ステップの edge は元グラフの実辺をそのまま保持し、向きを書き換えない。
 */
export function buildReadingPath(graph: GuideGraph, itemId: string): ReadingStep[] | null {
  if (!graph.byId.has(itemId) || !graph.byId.has(READING_PATH_TARGET_ID)) {
    return null;
  }
  if (itemId === READING_PATH_TARGET_ID) {
    return [];
  }

  const orderMap = buildOrderMap(graph);
  const visited = new Set<string>();
  const states = new Map<string, CandidateState>();
  const frontier = new Set<string>();

  states.set(itemId, {
    dist: 0,
    hops: 0,
    prevId: null,
    step: null,
    prevOrder: -1
  });
  frontier.add(itemId);

  while (frontier.size > 0) {
    let bestId: string | null = null;
    let bestState: CandidateState | undefined;
    let bestOrder = Number.MAX_SAFE_INTEGER;

    for (const id of frontier) {
      const st = states.get(id);
      if (!st) continue;
      const ord = orderMap.get(id) ?? Number.MAX_SAFE_INTEGER;
      if (
        !bestState ||
        st.dist < bestState.dist ||
        (st.dist === bestState.dist &&
          (st.hops < bestState.hops ||
            (st.hops === bestState.hops &&
              (ord < bestOrder ||
                (ord === bestOrder && id.localeCompare(bestId ?? '') < 0)))))
      ) {
        bestId = id;
        bestState = st;
        bestOrder = ord;
      }
    }

    if (!bestId || !bestState) break;
    const currentId = bestId;
    const currentState = bestState;
    const currentOrder = bestOrder;

    frontier.delete(currentId);
    visited.add(currentId);

    if (currentId === READING_PATH_TARGET_ID) {
      break;
    }

    const fromEntry = graph.byId.get(currentId);
    if (!fromEntry) continue;

    const relax = (edge: ResolvedGuideEdge, reverse: boolean) => {
      const expectedFromId = reverse ? edge.to.id : edge.from.id;
      const nextEntry = reverse ? edge.from : edge.to;
      if (expectedFromId !== currentId) return;
      if (!graph.byId.has(nextEntry.id) || visited.has(nextEntry.id)) return;

      const stepCost = computeStepCost(edge, reverse, fromEntry, nextEntry);
      const nextDist = currentState.dist + stepCost;
      const nextHops = currentState.hops + 1;
      const nextStep: ReadingStep = { edge, reverse };
      const existing = states.get(nextEntry.id);

      if (isBetterCandidate(nextDist, nextHops, nextStep, currentOrder, currentId, existing)) {
        states.set(nextEntry.id, {
          dist: nextDist,
          hops: nextHops,
          prevId: currentId,
          step: nextStep,
          prevOrder: currentOrder
        });
        frontier.add(nextEntry.id);
      }
    };

    for (const edge of graph.outgoingById.get(currentId) ?? []) {
      relax(edge, false);
    }
    for (const edge of graph.incomingById.get(currentId) ?? []) {
      relax(edge, true);
    }
  }

  if (!visited.has(READING_PATH_TARGET_ID)) {
    return null;
  }

  const steps: ReadingStep[] = [];
  let cursor: string | null = READING_PATH_TARGET_ID;
  const guard = new Set<string>();

  while (cursor && cursor !== itemId) {
    if (guard.has(cursor)) {
      return null;
    }
    guard.add(cursor);
    const st = states.get(cursor);
    if (!st || !st.step || !st.prevId) {
      return null;
    }
    steps.push(st.step);
    cursor = st.prevId;
  }

  if (cursor !== itemId) {
    return null;
  }

  steps.reverse();
  return steps;
}

function formatOriginalDirection(edge: ResolvedGuideEdge): string {
  const fromLabel = edge.from.label;
  const toLabel = edge.to.label;
  switch (edge.kind) {
    case 'use':
      return `元の向き：${fromLabel} を ${toLabel} の証明に使う`;
    case 'apply':
      return `元の向き：${fromLabel} を ${toLabel} へ応用`;
    case 'idea':
      return `元の向き：${fromLabel} の発想から ${toLabel} へ`;
    case 'compare':
      return `元の向き：${fromLabel} を ${toLabel} と比較`;
    case 'verify':
      return `元の向き：${fromLabel} で ${toLabel} を照合`;
  }
}

function formatForwardSrRelation(edge: ResolvedGuideEdge): string {
  const fromLabel = edge.from.label;
  const toLabel = edge.to.label;
  switch (edge.kind) {
    case 'use':
      return `${fromLabel}を${toLabel}の証明に使う。`;
    case 'apply':
      return `${fromLabel}を${toLabel}へ応用する。`;
    case 'idea':
      return `${fromLabel}の発想から${toLabel}へ進む。`;
    case 'compare':
      return `${fromLabel}と${toLabel}の比較・別の表し方。`;
    case 'verify':
      return `${fromLabel}で${toLabel}を照合する。`;
  }
}

function ReadingEdgeGlyph({ kind, reverse }: { kind: LinkKind; reverse: boolean }) {
  // 下（手順1）から上（リーマン予想）へ並ぶため、順方向は上向き、逆向きにたどる辺は元の向きどおり下向き
  const pointsDown = reverse;

  return (
    <span
      className={`trp-edge-glyph is-kind-${kind}${reverse ? ' is-reverse' : ''}`}
      aria-hidden="true"
    >
      <svg
        className="trp-edge-glyph-svg"
        viewBox="0 0 24 44"
        width="24"
        height="44"
        aria-hidden="true"
        focusable="false"
      >
        {kind === 'use' &&
          (pointsDown ? (
            <>
              <line
                x1="12"
                y1="3"
                x2="12"
                y2="33.5"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              <polygon points="12,41 6.8,31.8 17.2,31.8" fill="currentColor" />
            </>
          ) : (
            <>
              <line
                x1="12"
                y1="10.5"
                x2="12"
                y2="41"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              <polygon points="12,3 6.8,12.2 17.2,12.2" fill="currentColor" />
            </>
          ))}

        {kind === 'idea' &&
          (pointsDown ? (
            <>
              <line
                x1="12"
                y1="3"
                x2="12"
                y2="37"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeDasharray="4.4 3.1"
                strokeLinecap="round"
              />
              <polyline
                points="7.2,33 12,39.4 16.8,33"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </>
          ) : (
            <>
              <line
                x1="12"
                y1="7"
                x2="12"
                y2="41"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeDasharray="4.4 3.1"
                strokeLinecap="round"
              />
              <polyline
                points="7.2,11 12,4.6 16.8,11"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </>
          ))}

        {kind === 'apply' &&
          (pointsDown ? (
            <>
              <line
                x1="9.9"
                y1="3"
                x2="9.9"
                y2="32.8"
                stroke="currentColor"
                strokeWidth="1.45"
                strokeLinecap="round"
              />
              <line
                x1="14.1"
                y1="3"
                x2="14.1"
                y2="32.8"
                stroke="currentColor"
                strokeWidth="1.45"
                strokeLinecap="round"
              />
              <polygon points="12,41 6.8,31.8 17.2,31.8" fill="currentColor" />
            </>
          ) : (
            <>
              <line
                x1="9.9"
                y1="11.2"
                x2="9.9"
                y2="41"
                stroke="currentColor"
                strokeWidth="1.45"
                strokeLinecap="round"
              />
              <line
                x1="14.1"
                y1="11.2"
                x2="14.1"
                y2="41"
                stroke="currentColor"
                strokeWidth="1.45"
                strokeLinecap="round"
              />
              <polygon points="12,3 6.8,12.2 17.2,12.2" fill="currentColor" />
            </>
          ))}

        {kind === 'compare' && (
          <>
            <line
              x1="12"
              y1="9.5"
              x2="12"
              y2="34.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="2 3.2"
              strokeLinecap="round"
            />
            <circle
              cx="12"
              cy="6.2"
              r="2.9"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
            />
            <circle
              cx="12"
              cy="37.8"
              r="2.9"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
            />
          </>
        )}

        {kind === 'verify' &&
          (pointsDown ? (
            <>
              <line
                x1="12"
                y1="3"
                x2="12"
                y2="30.5"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeDasharray="5.8 2.6 1.7 2.6"
                strokeLinecap="round"
              />
              <polygon
                points="12,30.6 16.2,35.6 12,40.6 7.8,35.6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.65"
                strokeLinejoin="round"
              />
            </>
          ) : (
            <>
              <line
                x1="12"
                y1="13.5"
                x2="12"
                y2="41"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeDasharray="5.8 2.6 1.7 2.6"
                strokeLinecap="round"
              />
              <polygon
                points="12,3.4 16.2,8.4 12,13.4 7.8,8.4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.65"
                strokeLinejoin="round"
              />
            </>
          ))}
      </svg>
    </span>
  );
}

type NodePosition = 'start' | 'middle' | 'target' | 'start-target';

function ReadingPathNodeCard({
  entry,
  stepNumber,
  position,
  onSelectItem
}: {
  entry: GuideEntry;
  stepNumber: number;
  position: NodePosition;
  onSelectItem: (id: string) => void;
}) {
  const entryKind = getEntryKind(entry.id);
  const roleLabel = getRoleDisplayLabel(entry);
  const showRoleChip = isDefEntry(entry) || entry.role !== 'book';
  const headingText = entry.title.trim() || entry.short;
  const isStart = position === 'start' || position === 'start-target';
  const isTarget = position === 'target' || position === 'start-target';

  return (
    <button
      type="button"
      className={[
        'trp-node-btn',
        `is-entry-${entryKind}`,
        `is-role-${entry.role}`,
        isStart ? 'is-start' : '',
        isTarget ? 'is-target' : ''
      ]
        .filter(Boolean)
        .join(' ')}
      aria-current={isStart ? 'step' : undefined}
      data-trp-node-id={entry.id}
      data-trp-step-index={String(stepNumber)}
      data-trp-entry-role={entry.role}
      data-trp-entry-kind={entryKind}
      data-trp-position={position}
      onClick={() => onSelectItem(entry.id)}
    >
      <span className="trp-step-badge">
        <span className="trp-sr-only">手順 </span>
        {stepNumber}
      </span>

      <span className="trp-node-body">
        <span className="trp-node-meta">
          <span className="trp-entry-label">{entry.label}</span>
          {isStart && <span className="trp-pos-chip is-start">選択中</span>}
          {isTarget && !isStart && <span className="trp-pos-chip is-target">到達先</span>}
          {showRoleChip && (
            <span
              className={`trp-role-chip is-role-${entry.role}${isDefEntry(entry) ? ' is-def' : ''}`}
            >
              {roleLabel}
            </span>
          )}
        </span>

        <span className="trp-node-title">
          <InlineMathText text={headingText} />
        </span>
      </span>
    </button>
  );
}

function ReadingPathConnector({ step }: { step: ReadingStep }) {
  const { edge, reverse } = step;
  const kindMeta = LINK_KIND_META[edge.kind];
  const stepFrom = reverse ? edge.to : edge.from;
  const stepTo = reverse ? edge.from : edge.to;

  return (
    <div
      className={`trp-connector is-kind-${edge.kind}${reverse ? ' is-reverse' : ''}`}
      data-trp-edge-kind={edge.kind}
      data-trp-edge-from={edge.from.id}
      data-trp-edge-to={edge.to.id}
      data-trp-edge-reverse={reverse ? 'true' : 'false'}
      data-trp-step-from={stepFrom.id}
      data-trp-step-to={stepTo.id}
    >
      <div className="trp-connector-rail">
        <ReadingEdgeGlyph kind={edge.kind} reverse={reverse} />
      </div>

      <div className="trp-connector-card">
        <div className="trp-connector-head">
          <span className={`trp-kind-tag is-kind-${edge.kind}`}>{kindMeta.label}</span>
          {reverse && (
            <span className="trp-reverse-tag">{REVERSE_BADGE_LABELS[edge.kind]}</span>
          )}
        </div>

        {reverse ? (
          <p className="trp-origin-dir">{formatOriginalDirection(edge)}</p>
        ) : (
          <span className="trp-sr-only">{formatForwardSrRelation(edge)}</span>
        )}

        <p className="trp-edge-why">
          <InlineMathText text={edge.why} />
        </p>
      </div>
    </div>
  );
}

export function TheoremReadingPath({
  graph,
  itemId,
  onSelectItem
}: TheoremReadingPathProps) {
  const rawUid = useId();
  const uid = rawUid.replace(/[^a-zA-Z0-9_-]/g, '');
  const noticeId = `trp-notice-${uid}`;

  const steps = useMemo(() => buildReadingPath(graph, itemId), [graph, itemId]);

  const selectedEntry = graph.byId.get(itemId);
  const targetEntry = graph.byId.get(READING_PATH_TARGET_ID);
  const targetLabel = targetEntry?.label ?? '定義 17.3';

  const nodes = useMemo<GuideEntry[]>(() => {
    if (!steps || !selectedEntry) return [];
    const list: GuideEntry[] = [selectedEntry];
    for (const step of steps) {
      list.push(step.reverse ? step.edge.from : step.edge.to);
    }
    return list;
  }, [selectedEntry, steps]);

  const pathState =
    steps === null ? 'unreachable' : steps.length === 0 ? 'apex' : 'path';
  const hasReverse = Boolean(steps?.some((s) => s.reverse));
  const hasConditional = nodes.some((entry) => entry.role === 'conditional');

  return (
    <div
      className="trp-root"
      data-trp-root="true"
      data-trp-item-id={itemId}
      data-trp-target-id={READING_PATH_TARGET_ID}
      data-trp-state={pathState}
      data-trp-step-count={steps ? String(steps.length) : '0'}
      data-trp-has-reverse={hasReverse ? 'true' : 'false'}
      data-trp-has-conditional={hasConditional ? 'true' : 'false'}
    >
      <div className="trp-header">
        <div className="trp-header-top">
          <span className="trp-direction-summary">
            {pathState === 'apex'
              ? `${targetLabel}（リーマン予想の定式化）`
              : `${selectedEntry ? selectedEntry.label : '選択項目'}からリーマン予想まで`}
          </span>
          {steps !== null && steps.length > 0 && (
            <span className="trp-step-count">{steps.length}個のつながり</span>
          )}
        </div>
        <p id={noticeId} className="trp-notice">
          {pathState === 'path'
            ? '下の①から上へたどる読み方の一例です。番号は読む順、間の線は元の関係の向き（証明のほか発想・比較・応用・照合）を示します。'
            : '読み方の一例を表示します。番号は読む順、間の線は元の関係の向き（証明のほか発想・比較・応用・照合）を示します。'}
        </p>
        {hasConditional && (
          <p className="trp-cond-banner" data-trp-conditional-note="true">
            途中に「仮定を置いた比較」の項目を含みます。
          </p>
        )}
      </div>

      {steps === null || !selectedEntry ? (
        <div className="trp-empty">
          <p className="trp-empty-text">
            {!selectedEntry
              ? '選択された項目は現在公開中のデータに含まれていません。'
              : !targetEntry
                ? 'リーマン予想の定式化が現在公開中のデータに含まれていないため、道順を表示できません。'
                : `現在公開中のつながりの範囲では、${selectedEntry.label} から ${targetEntry.label} までの道順が見つかりませんでした。`}
          </p>
        </div>
      ) : (
        <>
          <ol
            className="trp-list"
            aria-label={`${selectedEntry.label}から${targetLabel}までの読み進め方の道順`}
            aria-describedby={noticeId}
          >
            {nodes.map((entry, idx) => {
              const step = idx < steps.length ? steps[idx] : undefined;
              const position: NodePosition =
                nodes.length === 1
                  ? 'start-target'
                  : idx === 0
                    ? 'start'
                    : idx === nodes.length - 1
                      ? 'target'
                      : 'middle';

              return (
                <li key={`${entry.id}-${idx}`} className="trp-item">
                  <ReadingPathNodeCard
                    entry={entry}
                    stepNumber={idx + 1}
                    position={position}
                    onSelectItem={onSelectItem}
                  />
                  {step && <ReadingPathConnector step={step} />}
                </li>
              );
            })}
          </ol>

          {steps.length > 0 && (
            <p className="trp-start-guide" data-trp-start-guide="true">
              <span className="trp-start-guide-arrow" aria-hidden="true">
                ↑
              </span>
              <span className="trp-start-guide-text">
                ①から上へたどると{targetLabel}（全{steps.length}
                個のつながり）。番号は読む順、線は元の向きです。
              </span>
            </p>
          )}

          {steps.length === 0 && (
            <p className="trp-apex-note">
              選んだ項目そのものが、この道順図の到達先（リーマン予想の定式化）です。
            </p>
          )}
        </>
      )}
    </div>
  );
}
