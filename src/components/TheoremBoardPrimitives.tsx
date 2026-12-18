import { Fragment, useMemo, type ReactNode } from 'react';
import type { LinkKind } from '../data/theoremGuide';
import { parseInlineTokens, type InlineToken } from '../utils/markdownParser';
import { MathInline } from './Math';

export interface LogicalBox {
  left: number;
  right: number;
  top: number;
  bottom: number;
  cx: number;
  cy: number;
  width: number;
  height: number;
}

/**
 * 祖先に CSS transform: scale(...) が掛かっていても影響を受けない
 * 変形前の論理レイアウト座標（containerEl のパディング辺基準）を返す。
 */
export function getLogicalRelativeBox(el: HTMLElement, containerEl: HTMLElement): LogicalBox {
  let left = 0;
  let top = 0;
  let cur: HTMLElement | null = el;
  let steps = 0;

  while (cur && cur !== containerEl && steps < 64) {
    left += cur.offsetLeft;
    top += cur.offsetTop;
    const parent: HTMLElement | null =
      cur.offsetParent instanceof HTMLElement ? cur.offsetParent : null;
    if (parent && parent !== containerEl) {
      left += parent.clientLeft;
      top += parent.clientTop;
    }
    cur = parent;
    steps += 1;
  }

  if (cur === containerEl) {
    const width = el.offsetWidth;
    const height = el.offsetHeight;
    return {
      left,
      right: left + width,
      top,
      bottom: top + height,
      cx: left + width / 2,
      cy: top + height / 2,
      width,
      height
    };
  }

  // 万一 offsetParent 連鎖で containerEl に到達しない場合の安全なフォールバック（scale 補正付き）
  const r = el.getBoundingClientRect();
  const cr = containerEl.getBoundingClientRect();
  const scaleX = containerEl.offsetWidth > 0 ? cr.width / containerEl.offsetWidth : 1;
  const scaleY = containerEl.offsetHeight > 0 ? cr.height / containerEl.offsetHeight : 1;
  const invX = scaleX > 0.01 ? 1 / scaleX : 1;
  const invY = scaleY > 0.01 ? 1 / scaleY : 1;
  const width = r.width * invX;
  const height = r.height * invY;
  const relLeft = (r.left - cr.left) * invX - containerEl.clientLeft;
  const relTop = (r.top - cr.top) * invY - containerEl.clientTop;

  return {
    left: relLeft,
    right: relLeft + width,
    top: relTop,
    bottom: relTop + height,
    cx: relLeft + width / 2,
    cy: relTop + height / 2,
    width,
    height
  };
}

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function renderSafeInlineTokens(tokens: InlineToken[]): ReactNode {
  return tokens.map((tok, idx) => {
    switch (tok.type) {
      case 'text':
        return <Fragment key={idx}>{tok.value}</Fragment>;
      case 'math':
        return <MathInline key={idx} tex={tok.tex} />;
      case 'code':
        return (
          <code key={idx} className="inline-code">
            {tok.value}
          </code>
        );
      case 'strong':
        return <strong key={idx}>{renderSafeInlineTokens(tok.children)}</strong>;
      case 'em':
        return <em key={idx}>{renderSafeInlineTokens(tok.children)}</em>;
      case 'link':
        return <Fragment key={idx}>{renderSafeInlineTokens(tok.children)}</Fragment>;
      case 'anchor':
      case 'marginRef':
      default:
        return null;
    }
  });
}

export function InlineMathText({ text }: { text: string }) {
  const tokens = useMemo(() => parseInlineTokens(text), [text]);
  return <>{renderSafeInlineTokens(tokens)}</>;
}

export function EdgeLineGlyph({
  kind,
  orientation = 'horizontal'
}: {
  kind: LinkKind;
  orientation?: 'horizontal' | 'vertical';
}) {
  return (
    <span className={`tg-edge-glyph is-${orientation} is-kind-${kind}`} aria-hidden="true">
      <svg
        className="tg-edge-glyph-svg"
        viewBox="0 0 28 14"
        width="28"
        height="14"
        aria-hidden="true"
        focusable="false"
      >
        {kind === 'use' && (
          <>
            <line x1="1.5" y1="7" x2="21" y2="7" stroke="currentColor" strokeWidth="1.9" />
            <polygon points="27,7 20,3.2 20,10.8" fill="currentColor" />
          </>
        )}
        {kind === 'idea' && (
          <>
            <line
              x1="1.5"
              y1="7"
              x2="23"
              y2="7"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeDasharray="3.8 2.6"
            />
            <polyline
              points="20.5,3.5 26,7 20.5,10.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )}
        {kind === 'compare' && (
          <>
            <line
              x1="6.5"
              y1="7"
              x2="21.5"
              y2="7"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeDasharray="2 2.4"
            />
            <polyline
              points="8,3.5 2.5,7 8,10.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polyline
              points="20,3.5 25.5,7 20,10.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )}
        {kind === 'apply' && (
          <>
            <line x1="1.5" y1="5.2" x2="20.5" y2="5.2" stroke="currentColor" strokeWidth="1.4" />
            <line x1="1.5" y1="8.8" x2="20.5" y2="8.8" stroke="currentColor" strokeWidth="1.4" />
            <polygon points="27,7 20,3.2 20,10.8" fill="currentColor" />
          </>
        )}
        {kind === 'verify' && (
          <>
            <line
              x1="1.5"
              y1="7"
              x2="19.5"
              y2="7"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeDasharray="5 2 1.6 2"
            />
            <polygon
              points="26.5,7 22.7,3.5 18.9,7 22.7,10.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </>
        )}
      </svg>
    </span>
  );
}
