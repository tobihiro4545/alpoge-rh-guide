import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import katex from 'katex';
import './Math.css';

// ============================================================================
// TeX 解析・安全なソフト改行注入（\allowbreak）および構造化展開（aligned / gathered / cases）
// ============================================================================

const PREFIX_ARG_COMMANDS = new Set([
  '\\frac',
  '\\tfrac',
  '\\dfrac',
  '\\sqrt',
  '\\hat',
  '\\tilde',
  '\\bar',
  '\\vec',
  '\\dot',
  '\\ddot',
  '\\overline',
  '\\underline',
  '\\big',
  '\\bigl',
  '\\bigr',
  '\\Big',
  '\\Bigl',
  '\\Bigr',
  '\\bigg',
  '\\biggl',
  '\\biggr',
  '\\Bigg',
  '\\Biggl',
  '\\Biggr',
  '\\left',
  '\\right',
  '\\not'
]);

const NO_BREAK_BEFORE_COMMANDS = new Set([
  '\\}',
  '\\bigr',
  '\\Bigr',
  '\\biggr',
  '\\Biggr',
  '\\right',
  '\\quad',
  '\\qquad',
  '\\allowbreak'
]);

const OPEN_OR_BREAK_TOKENS = new Set([
  '(',
  '[',
  '\\{',
  '\\bigl',
  '\\Bigl',
  '\\biggl',
  '\\Biggl',
  '\\left',
  '\\quad',
  '\\qquad',
  '\\allowbreak'
]);

const ALIGNED_ENVS = new Set(['aligned', 'aligned*', 'align', 'align*']);
const GATHERED_ENVS = new Set(['gathered', 'gather', 'gather*']);
const CASES_ENVS = new Set(['cases', 'dcases']);

const TEX_DIM_RE =
  /^\s*[-+]?\d*\.?\d+\s*(?:pt|em|ex|px|mm|cm|mu|in|bp|pc|dd|cc|sp)\s*\]/;
const BINARY_START_RE = /^(\+|-|\\pm\b|\\mp\b|\\cdot\b|\\times\b|\*)/;
const WIDE_INLINE_CMD_RE =
  /\\(frac|tfrac|dfrac|int|sum|prod|lim|begin|left|binom|sqrt|text|operatorname|substack|qquad|quad|pmod|xrightarrow|overset|underset|stackrel)/;
const KINSOKU_START_RE = /^[、。：；，．\])}）」』】]/;

function readCommand(tex: string, start: number): { cmd: string; end: number } {
  const len = tex.length;
  if (start + 1 >= len) {
    return { cmd: '\\', end: len };
  }
  const next = tex[start + 1];
  if (/[a-zA-Z]/.test(next)) {
    let i = start + 2;
    while (i < len && /[a-zA-Z]/.test(tex[i])) {
      i += 1;
    }
    return { cmd: tex.slice(start, i), end: i };
  }
  return { cmd: tex.slice(start, start + 2), end: start + 2 };
}

function skipSpaces(tex: string, index: number): number {
  let i = index;
  while (i < tex.length && (tex[i] === ' ' || tex[i] === '\t' || tex[i] === '\n' || tex[i] === '\r')) {
    i += 1;
  }
  return i;
}

function readBalancedBrace(
  tex: string,
  start: number
): { content: string; end: number } | null {
  if (tex[start] !== '{') return null;
  let depth = 1;
  let i = start + 1;
  while (i < tex.length && depth > 0) {
    const ch = tex[i];
    if (ch === '\\') {
      i = readCommand(tex, i).end;
      continue;
    }
    if (ch === '%') {
      while (i < tex.length && tex[i] !== '\n') i += 1;
      continue;
    }
    if (ch === '{') {
      depth += 1;
    } else if (ch === '}') {
      depth -= 1;
    }
    i += 1;
  }
  if (depth !== 0) return null;
  return { content: tex.slice(start + 1, i - 1), end: i };
}

function isNoBreakBeforeNext(tex: string, index: number): boolean {
  const i = skipSpaces(tex, index);
  if (i >= tex.length) return true;
  const ch = tex[i];
  if (
    ch === '^' ||
    ch === '_' ||
    ch === "'" ||
    ch === ')' ||
    ch === ']' ||
    ch === '}' ||
    ch === ',' ||
    ch === ';' ||
    ch === '.'
  ) {
    return true;
  }
  if (ch === '\\') {
    const { cmd } = readCommand(tex, i);
    if (NO_BREAK_BEFORE_COMMANDS.has(cmd)) return true;
  }
  return false;
}

function splitPlainTextCommand(inner: string): string {
  if (inner.length < 6 || /[\\{}$]/.test(inner)) {
    return `\\text{${inner}}`;
  }
  const parts: string[] = [];
  let start = 0;
  for (let i = 0; i < inner.length; i += 1) {
    const ch = inner[i];
    if (ch === '、' || ch === '。' || ch === '：' || ch === '；' || ch === ' ') {
      const rest = inner.slice(i + 1);
      if (rest.trim().length > 0) {
        parts.push(inner.slice(start, i + 1));
        start = i + 1;
      }
    }
  }
  if (parts.length === 0) {
    return `\\text{${inner}}`;
  }
  if (start < inner.length) {
    parts.push(inner.slice(start));
  }
  return parts.map((p) => `\\text{${p}}`).join('\\allowbreak ');
}

function injectSoftBreaks(tex: string): string {
  let out = '';
  let i = 0;
  let braceDepth = 0;
  let envDepth = 0;
  let leftRightDepth = 0;
  let prevNonSpace = '';
  const len = tex.length;

  while (i < len) {
    const ch = tex[i];

    if (ch === '%') {
      const lineStart = i;
      while (i < len && tex[i] !== '\n') i += 1;
      out += tex.slice(lineStart, i);
      continue;
    }

    if (ch === '\\') {
      const { cmd, end } = readCommand(tex, i);
      const isTopLevel = braceDepth === 0 && envDepth === 0 && leftRightDepth === 0;

      if (cmd === '\\begin') {
        out += cmd;
        i = end;
        const braceStart = skipSpaces(tex, i);
        const braced = readBalancedBrace(tex, braceStart);
        if (braced) {
          out += tex.slice(i, braced.end);
          i = braced.end;
          envDepth += 1;
          prevNonSpace = cmd;
        }
        continue;
      }

      if (cmd === '\\end') {
        out += cmd;
        i = end;
        const braceStart = skipSpaces(tex, i);
        const braced = readBalancedBrace(tex, braceStart);
        if (braced) {
          out += tex.slice(i, braced.end);
          i = braced.end;
          envDepth = Math.max(0, envDepth - 1);
          prevNonSpace = cmd;
        }
        continue;
      }

      if (cmd === '\\left') {
        out += cmd;
        i = end;
        leftRightDepth += 1;
        const delimPos = skipSpaces(tex, i);
        if (delimPos < len) {
          if (tex[delimPos] === '\\') {
            const d = readCommand(tex, delimPos);
            out += tex.slice(i, d.end);
            i = d.end;
          } else {
            out += tex.slice(i, delimPos + 1);
            i = delimPos + 1;
          }
        }
        prevNonSpace = '\\left';
        continue;
      }

      if (cmd === '\\right') {
        out += cmd;
        i = end;
        leftRightDepth = Math.max(0, leftRightDepth - 1);
        const delimPos = skipSpaces(tex, i);
        if (delimPos < len) {
          if (tex[delimPos] === '\\') {
            const d = readCommand(tex, delimPos);
            out += tex.slice(i, d.end);
            i = d.end;
          } else {
            out += tex.slice(i, delimPos + 1);
            i = delimPos + 1;
          }
        }
        prevNonSpace = '\\right';
        continue;
      }

      if (isTopLevel && (cmd === '\\quad' || cmd === '\\qquad')) {
        out += cmd;
        i = end;
        if (!isNoBreakBeforeNext(tex, i)) {
          out += '\\allowbreak ';
          prevNonSpace = '\\allowbreak';
        } else {
          prevNonSpace = cmd;
        }
        continue;
      }

      if (isTopLevel && cmd === '\\pmod') {
        const prevBlocksBreak =
          prevNonSpace === '^' ||
          prevNonSpace === '_' ||
          PREFIX_ARG_COMMANDS.has(prevNonSpace) ||
          OPEN_OR_BREAK_TOKENS.has(prevNonSpace);
        if (out.trim().length > 0 && !prevBlocksBreak) {
          out += '\\allowbreak ';
        }
        out += cmd;
        i = end;
        prevNonSpace = cmd;
        continue;
      }

      if (isTopLevel && cmd === '\\text') {
        const braceStart = skipSpaces(tex, end);
        const braced = readBalancedBrace(tex, braceStart);
        if (braced) {
          const prevBlocksBreak =
            prevNonSpace === '^' ||
            prevNonSpace === '_' ||
            PREFIX_ARG_COMMANDS.has(prevNonSpace) ||
            OPEN_OR_BREAK_TOKENS.has(prevNonSpace);
          if (
            out.trim().length > 0 &&
            !prevBlocksBreak &&
            !KINSOKU_START_RE.test(braced.content)
          ) {
            out += '\\allowbreak ';
          }
          out += splitPlainTextCommand(braced.content);
          i = braced.end;
          if (!isNoBreakBeforeNext(tex, i)) {
            out += '\\allowbreak ';
            prevNonSpace = '\\allowbreak';
          } else {
            prevNonSpace = '\\text';
          }
          continue;
        }
      }

      out += cmd;
      i = end;
      prevNonSpace = cmd;
      continue;
    }

    if (ch === '{') {
      braceDepth += 1;
      out += ch;
      i += 1;
      prevNonSpace = ch;
      continue;
    }

    if (ch === '}') {
      braceDepth = Math.max(0, braceDepth - 1);
      out += ch;
      i += 1;
      prevNonSpace = ch;
      continue;
    }

    const isTopLevel = braceDepth === 0 && envDepth === 0 && leftRightDepth === 0;
    if (isTopLevel && (ch === ',' || ch === ';')) {
      const isThousandsSep =
        ch === ',' &&
        i > 0 &&
        i + 1 < len &&
        /[0-9]/.test(tex[i - 1]) &&
        /[0-9]/.test(tex[i + 1]);
      const prevBlocksBreak =
        prevNonSpace === '^' ||
        prevNonSpace === '_' ||
        PREFIX_ARG_COMMANDS.has(prevNonSpace);

      out += ch;
      i += 1;

      if (!isThousandsSep && !prevBlocksBreak) {
        const nextIdx = skipSpaces(tex, i);
        if (nextIdx < len && tex[nextIdx] === '\\') {
          const { cmd: nextCmd, end: nextEnd } = readCommand(tex, nextIdx);
          if (nextCmd === '\\quad' || nextCmd === '\\qquad') {
            prevNonSpace = ch;
            continue;
          }
          if (nextCmd === '\\ ' || nextCmd === '\\;' || nextCmd === '\\,') {
            out += tex.slice(i, nextEnd);
            i = nextEnd;
            if (!isNoBreakBeforeNext(tex, i)) {
              out += '\\allowbreak ';
              prevNonSpace = '\\allowbreak';
            } else {
              prevNonSpace = nextCmd;
            }
            continue;
          }
        }
        if (!isNoBreakBeforeNext(tex, i)) {
          out += '\\allowbreak ';
          prevNonSpace = '\\allowbreak';
        } else {
          prevNonSpace = ch;
        }
        continue;
      }

      prevNonSpace = ch;
      continue;
    }

    out += ch;
    if (ch !== ' ' && ch !== '\t' && ch !== '\n' && ch !== '\r') {
      prevNonSpace = ch;
    }
    i += 1;
  }

  return out;
}

function renderKatexSafe(tex: string, displayMode: boolean, allowSoftBreaks = true): string {
  if (allowSoftBreaks) {
    const enhanced = injectSoftBreaks(tex);
    if (enhanced !== tex) {
      try {
        return katex.renderToString(enhanced, {
          displayMode,
          throwOnError: true,
          strict: false
        });
      } catch {
        // 万一ソフト改行注入でエラーが出た場合は元の TeX をそのまま描画する
      }
    }
  }
  return katex.renderToString(tex, {
    displayMode,
    throwOnError: false,
    strict: false
  });
}

function renderKatexStrict(tex: string, displayMode: boolean): string {
  const enhanced = injectSoftBreaks(tex);
  try {
    return katex.renderToString(enhanced, {
      displayMode,
      throwOnError: true,
      strict: false
    });
  } catch {
    return katex.renderToString(tex, {
      displayMode,
      throwOnError: true,
      strict: false
    });
  }
}

interface TopLevelEnvMatch {
  envName: string;
  envStart: number;
  bodyStart: number;
  bodyEnd: number;
  envEnd: number;
}

function findFirstTopLevelEnv(
  tex: string,
  targetEnvs: Set<string>
): TopLevelEnvMatch | null {
  let i = 0;
  let braceDepth = 0;
  let envDepth = 0;
  let leftRightDepth = 0;
  const len = tex.length;

  while (i < len) {
    const ch = tex[i];
    if (ch === '%') {
      while (i < len && tex[i] !== '\n') i += 1;
      continue;
    }
    if (ch === '{') {
      braceDepth += 1;
      i += 1;
      continue;
    }
    if (ch === '}') {
      braceDepth = Math.max(0, braceDepth - 1);
      i += 1;
      continue;
    }
    if (ch === '\\') {
      const { cmd, end } = readCommand(tex, i);
      if (cmd === '\\left') {
        leftRightDepth += 1;
        i = end;
        continue;
      }
      if (cmd === '\\right') {
        leftRightDepth = Math.max(0, leftRightDepth - 1);
        i = end;
        continue;
      }
      if (cmd === '\\begin') {
        const bStart = skipSpaces(tex, end);
        const braced = readBalancedBrace(tex, bStart);
        if (!braced) return null;
        const envName = braced.content.trim();
        if (braceDepth === 0 && envDepth === 0 && leftRightDepth === 0 && targetEnvs.has(envName)) {
          let bodyStart = braced.end;
          // aligned の任意配置オプション [t] / [b] / [c] をスキップ
          if (ALIGNED_ENVS.has(envName) || GATHERED_ENVS.has(envName)) {
            const optPos = skipSpaces(tex, bodyStart);
            if (tex[optPos] === '[') {
              const closeIdx = tex.indexOf(']', optPos + 1);
              if (closeIdx !== -1 && /^[tbc\s]+$/.test(tex.slice(optPos + 1, closeIdx))) {
                bodyStart = closeIdx + 1;
              }
            }
          }
          // 対応する \end{envName} を探索
          let j = bodyStart;
          let nested = 1;
          while (j < len && nested > 0) {
            const c = tex[j];
            if (c === '%') {
              while (j < len && tex[j] !== '\n') j += 1;
              continue;
            }
            if (c === '\\') {
              const innerCmd = readCommand(tex, j);
              if (innerCmd.cmd === '\\begin') {
                const nb = readBalancedBrace(tex, skipSpaces(tex, innerCmd.end));
                if (nb) {
                  if (nb.content.trim() === envName) nested += 1;
                  j = nb.end;
                  continue;
                }
              } else if (innerCmd.cmd === '\\end') {
                const nb = readBalancedBrace(tex, skipSpaces(tex, innerCmd.end));
                if (nb) {
                  if (nb.content.trim() === envName) {
                    nested -= 1;
                    if (nested === 0) {
                      return {
                        envName,
                        envStart: i,
                        bodyStart,
                        bodyEnd: j,
                        envEnd: nb.end
                      };
                    }
                  }
                  j = nb.end;
                  continue;
                }
              }
              j = innerCmd.end;
              continue;
            }
            j += 1;
          }
          return null;
        }
        envDepth += 1;
        i = braced.end;
        continue;
      }
      if (cmd === '\\end') {
        const bStart = skipSpaces(tex, end);
        const braced = readBalancedBrace(tex, bStart);
        if (braced) {
          envDepth = Math.max(0, envDepth - 1);
          i = braced.end;
          continue;
        }
      }
      i = end;
      continue;
    }
    i += 1;
  }

  return null;
}

function splitTopLevelRows(body: string): string[] {
  const rows: string[] = [];
  let rowStart = 0;
  let i = 0;
  let braceDepth = 0;
  let envDepth = 0;
  let leftRightDepth = 0;
  const len = body.length;

  while (i < len) {
    const ch = body[i];
    if (ch === '%') {
      while (i < len && body[i] !== '\n') i += 1;
      continue;
    }
    if (ch === '{') {
      braceDepth += 1;
      i += 1;
      continue;
    }
    if (ch === '}') {
      braceDepth = Math.max(0, braceDepth - 1);
      i += 1;
      continue;
    }
    if (ch === '\\') {
      const { cmd, end } = readCommand(body, i);
      if (cmd === '\\begin') {
        const braced = readBalancedBrace(body, skipSpaces(body, end));
        if (braced) {
          envDepth += 1;
          i = braced.end;
          continue;
        }
      } else if (cmd === '\\end') {
        const braced = readBalancedBrace(body, skipSpaces(body, end));
        if (braced) {
          envDepth = Math.max(0, envDepth - 1);
          i = braced.end;
          continue;
        }
      } else if (cmd === '\\left') {
        leftRightDepth += 1;
      } else if (cmd === '\\right') {
        leftRightDepth = Math.max(0, leftRightDepth - 1);
      } else if (
        cmd === '\\\\' &&
        braceDepth === 0 &&
        envDepth === 0 &&
        leftRightDepth === 0
      ) {
        const piece = body.slice(rowStart, i).trim();
        if (piece.length > 0) rows.push(piece);
        let next = end;
        if (body[next] === '*') next += 1;
        const optStart = skipSpaces(body, next);
        if (body[optStart] === '[') {
          const rest = body.slice(optStart + 1);
          const dimMatch = TEX_DIM_RE.exec(rest);
          if (dimMatch) {
            next = optStart + 1 + dimMatch[0].length;
          }
        }
        rowStart = next;
        i = next;
        continue;
      }
      i = end;
      continue;
    }
    i += 1;
  }

  const tail = body.slice(rowStart).trim();
  if (tail.length > 0) rows.push(tail);
  return rows;
}

function splitTopLevelCols(row: string): string[] {
  const cols: string[] = [];
  let colStart = 0;
  let i = 0;
  let braceDepth = 0;
  let envDepth = 0;
  let leftRightDepth = 0;
  const len = row.length;

  while (i < len) {
    const ch = row[i];
    if (ch === '%') {
      while (i < len && row[i] !== '\n') i += 1;
      continue;
    }
    if (ch === '{') {
      braceDepth += 1;
      i += 1;
      continue;
    }
    if (ch === '}') {
      braceDepth = Math.max(0, braceDepth - 1);
      i += 1;
      continue;
    }
    if (ch === '\\') {
      const { cmd, end } = readCommand(row, i);
      if (cmd === '\\begin') {
        const braced = readBalancedBrace(row, skipSpaces(row, end));
        if (braced) {
          envDepth += 1;
          i = braced.end;
          continue;
        }
      } else if (cmd === '\\end') {
        const braced = readBalancedBrace(row, skipSpaces(row, end));
        if (braced) {
          envDepth = Math.max(0, envDepth - 1);
          i = braced.end;
          continue;
        }
      } else if (cmd === '\\left') {
        leftRightDepth += 1;
      } else if (cmd === '\\right') {
        leftRightDepth = Math.max(0, leftRightDepth - 1);
      }
      i = end;
      continue;
    }
    if (ch === '&' && braceDepth === 0 && envDepth === 0 && leftRightDepth === 0) {
      cols.push(row.slice(colStart, i).trim());
      colStart = i + 1;
    }
    i += 1;
  }

  cols.push(row.slice(colStart).trim());
  return cols;
}

function formatContinuationRhs(rhs: string): string {
  return BINARY_START_RE.test(rhs) ? `{}${rhs}` : rhs;
}

interface AlignedRowItem {
  html: string;
  isContinuation: boolean;
  isLhsLead: boolean;
}

interface StructuredAligned {
  kind: 'aligned' | 'gathered';
  rows: AlignedRowItem[];
}

interface CasesRowItem {
  valHtml: string;
  condHtml: string | null;
}

interface StructuredCases {
  kind: 'cases';
  prefixHtml: string | null;
  suffixHtml: string | null;
  rows: CasesRowItem[];
}

type StructuredMath = StructuredAligned | StructuredCases;

const ALL_ALIGN_GATHER_ENVS = new Set([...ALIGNED_ENVS, ...GATHERED_ENVS]);

function extractStructuredMath(tex: string): StructuredMath | null {
  const trimmed = tex.trim();
  if (!trimmed.includes('\\begin{') || /\\tag\b/.test(trimmed)) {
    return null;
  }

  // 1) トップレベル aligned / align / gathered / gather の段別展開
  const alignMatch = findFirstTopLevelEnv(trimmed, ALL_ALIGN_GATHER_ENVS);
  if (alignMatch) {
    const prefix = trimmed.slice(0, alignMatch.envStart).trim();
    const suffix = trimmed.slice(alignMatch.envEnd).trim();
    const prefixAllowed = prefix === '' || prefix === '\\displaystyle';
    const suffixAllowed = suffix === '' || /^[.,;]$/.test(suffix);

    if (prefixAllowed && suffixAllowed) {
      const body = trimmed.slice(alignMatch.bodyStart, alignMatch.bodyEnd);
      const rawRows = splitTopLevelRows(body);
      if (rawRows.length > 0) {
        try {
          if (GATHERED_ENVS.has(alignMatch.envName)) {
            const rows: AlignedRowItem[] = rawRows.map((rowTex, idx) => {
              const withPunct = idx === rawRows.length - 1 && suffix ? `${rowTex}${suffix}` : rowTex;
              return {
                html: renderKatexStrict(withPunct, true),
                isContinuation: false,
                isLhsLead: false
              };
            });
            return { kind: 'gathered', rows };
          }

          const splitRows = rawRows.map((r) => splitTopLevelCols(r));
          if (suffix) {
            const lastCols = splitRows[splitRows.length - 1];
            for (let c = lastCols.length - 1; c >= 0; c -= 1) {
              if (lastCols[c].length > 0 || c === 0) {
                lastCols[c] = `${lastCols[c]}${suffix}`;
                break;
              }
            }
          }

          const rowDrafts: { tex: string; isContinuation: boolean; isLhsLead: boolean }[] = [];
          for (let rIdx = 0; rIdx < splitRows.length; rIdx += 1) {
            const cols = splitRows[rIdx];
            const nextCols = splitRows[rIdx + 1];
            const nextIsContinuation =
              Array.isArray(nextCols) &&
              nextCols.length === 2 &&
              nextCols[0] === '' &&
              nextCols[1] !== '';

            if (cols.length === 1) {
              if (cols[0]) {
                rowDrafts.push({
                  tex: cols[0],
                  isContinuation: false,
                  isLhsLead: nextIsContinuation
                });
              }
            } else if (cols.length === 2) {
              const [lhs, rhs] = cols;
              if (!lhs && rhs) {
                rowDrafts.push({
                  tex: formatContinuationRhs(rhs),
                  isContinuation: true,
                  isLhsLead: false
                });
              } else if (lhs && !rhs) {
                rowDrafts.push({
                  tex: lhs,
                  isContinuation: false,
                  isLhsLead: nextIsContinuation
                });
              } else if (lhs && rhs) {
                if (nextIsContinuation) {
                  // 連鎖する式変形（LHS &= RHS1 \\ &= RHS2）では左辺と右辺を分けて = を揃える
                  rowDrafts.push({ tex: lhs, isContinuation: false, isLhsLead: true });
                  rowDrafts.push({
                    tex: formatContinuationRhs(rhs),
                    isContinuation: true,
                    isLhsLead: false
                  });
                } else {
                  rowDrafts.push({
                    tex: `${lhs} ${rhs}`,
                    isContinuation: false,
                    isLhsLead: false
                  });
                }
              }
            } else {
              // 3列以上の aligned は左右ペアごとに \qquad\allowbreak で連結
              const pairs: string[] = [];
              for (let c = 0; c < cols.length; c += 2) {
                const left = cols[c] ?? '';
                const right = cols[c + 1] ?? '';
                const combined = left && right ? `${left} ${right}` : left || formatContinuationRhs(right);
                if (combined) pairs.push(combined);
              }
              if (pairs.length > 0) {
                rowDrafts.push({
                  tex: pairs.join(' \\qquad\\allowbreak '),
                  isContinuation: cols[0] === '' && Boolean(cols[1]),
                  isLhsLead: false
                });
              }
            }
          }

          if (rowDrafts.length > 0) {
            const rows: AlignedRowItem[] = rowDrafts.map((item) => ({
              html: renderKatexStrict(item.tex, true),
              isContinuation: item.isContinuation,
              isLhsLead: item.isLhsLead
            }));
            return { kind: 'aligned', rows };
          }
        } catch {
          // 厳密検証に失敗した場合は元の KaTeX 描画に安全にフォールバック
          return null;
        }
      }
    }
  }

  // 2) トップレベル cases / dcases のレスポンシブ折返し展開
  const casesMatch = findFirstTopLevelEnv(trimmed, CASES_ENVS);
  if (casesMatch) {
    const prefix = trimmed.slice(0, casesMatch.envStart).trim();
    const suffix = trimmed.slice(casesMatch.envEnd).trim();
    // suffix 側に別のトップレベル cases がある複雑なケースは対象外
    if (findFirstTopLevelEnv(suffix, CASES_ENVS)) {
      return null;
    }
    const body = trimmed.slice(casesMatch.bodyStart, casesMatch.bodyEnd);
    const rawRows = splitTopLevelRows(body);
    if (rawRows.length > 0) {
      const splitRows = rawRows.map((r) => splitTopLevelCols(r));
      if (splitRows.every((cols) => cols.length >= 1 && cols.length <= 2)) {
        const cellDisplayMode = casesMatch.envName === 'dcases';
        try {
          const prefixHtml = prefix ? renderKatexStrict(prefix, true) : null;
          const suffixHtml = suffix ? renderKatexStrict(suffix, true) : null;
          const rows: CasesRowItem[] = splitRows.map((cols) => ({
            valHtml: cols[0] ? renderKatexStrict(cols[0], cellDisplayMode) : '',
            condHtml: cols[1] ? renderKatexStrict(cols[1], cellDisplayMode) : null
          }));
          return { kind: 'cases', prefixHtml, suffixHtml, rows };
        } catch {
          return null;
        }
      }
    }
  }

  return null;
}

// ============================================================================
// シングルトン数式レイアウトマネージャ（バッチ計測・ResizeObserver・Font/Details対応）
// ============================================================================

interface InlineEntry {
  kind: 'inline';
  el: HTMLElement;
  observedContainer: HTMLElement | null;
}

interface BlockEntry {
  kind: 'block';
  rowEl: HTMLElement;
  scrollEl: HTMLElement;
  hasStructured: boolean;
  isResponsive: () => boolean;
  setResponsive: (next: boolean) => void;
  cachedNativeWidth: number | null;
  cachedFontGen: number;
  lastObservedRowWidth: number;
}

type LayoutEntry = InlineEntry | BlockEntry;

interface ScaleTarget {
  el: HTMLElement;
  kind: 'inline' | 'block';
  availWidth: number;
  padX: number;
}

function getHorizontalPadding(el: HTMLElement): number {
  const cs = window.getComputedStyle(el);
  return (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
}

function getContentBoxWidth(el: HTMLElement): { availWidth: number; padX: number } {
  const padX = getHorizontalPadding(el);
  return { availWidth: el.clientWidth - padX, padX };
}

function getAvailableWidthForInline(el: HTMLElement): number {
  let cur: HTMLElement | null = el.parentElement;
  let candidate = 0;

  while (cur && cur !== document.body) {
    const cs = window.getComputedStyle(cur);
    if (cs.display !== 'inline' && cs.display !== 'contents') {
      const padX = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
      const w = cur.clientWidth - padX;
      if (w <= 0) return 0;

      if (cur.tagName === 'TD' || cur.tagName === 'TH') {
        const tableWrap = cur.closest<HTMLElement>('.md-table-wrap');
        if (tableWrap) {
          const wrapW = tableWrap.clientWidth - padX;
          if (wrapW > 0) return Math.min(w, wrapW);
        }
        return w;
      }

      if (candidate === 0 || w < candidate) {
        candidate = w;
      }

      if (
        cur.classList.contains('prereq-formula-wrap') ||
        cur.classList.contains('prose-block') ||
        cur.classList.contains('math-card-body') ||
        cur.classList.contains('proof-body') ||
        cur.classList.contains('calc-accordion-body') ||
        cur.classList.contains('margin-note-card') ||
        cur.classList.contains('prereq-item-body') ||
        cur.classList.contains('prose-column') ||
        cur.classList.contains('margin-column') ||
        cur.tagName === 'P' ||
        cur.tagName === 'LI' ||
        cur.tagName === 'SUMMARY' ||
        cur.tagName === 'BUTTON' ||
        cur.tagName === 'H1' ||
        cur.tagName === 'H2' ||
        cur.tagName === 'H3' ||
        cur.tagName === 'H4'
      ) {
        return candidate;
      }
    }
    cur = cur.parentElement;
  }

  return candidate;
}

function findInlineObserveTarget(el: HTMLElement): HTMLElement | null {
  const layoutAncestor = el.closest<HTMLElement>(
    '.prereq-formula-wrap, .margin-note-card, .prereq-item-body, .calc-accordion-body, .md-table-wrap, .prose-column, .margin-column'
  );
  if (layoutAncestor) return layoutAncestor;

  let cur: HTMLElement | null = el.parentElement;
  while (cur && cur !== document.body) {
    const cs = window.getComputedStyle(cur);
    if (cs.display !== 'inline' && cs.display !== 'contents') {
      return cur;
    }
    cur = cur.parentElement;
  }
  return null;
}

function getCurrentScale(el: HTMLElement): number {
  const raw = el.style.getPropertyValue('--math-scale').trim();
  if (!raw) return 1;
  const parsed = Number.parseFloat(raw);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
}

function applyScale(el: HTMLElement, scale: number): void {
  if (scale >= 0.999) {
    if (el.style.getPropertyValue('--math-scale')) {
      el.style.removeProperty('--math-scale');
    }
    el.classList.remove('is-scaled');
  } else {
    const rounded = (Math.floor(scale * 1000) / 1000).toFixed(3);
    if (el.style.getPropertyValue('--math-scale') !== rounded) {
      el.style.setProperty('--math-scale', rounded);
    }
    el.classList.add('is-scaled');
  }
}

function measureMaxBaseWidth(container: HTMLElement): number {
  let maxBase = 0;
  const htmlNodes = container.querySelectorAll<HTMLElement>('.katex-html');
  for (let i = 0; i < htmlNodes.length; i += 1) {
    const children = htmlNodes[i].children;
    for (let j = 0; j < children.length; j += 1) {
      const child = children[j] as HTMLElement;
      if (child.classList.contains('base')) {
        const w = child.getBoundingClientRect().width;
        if (w > maxBase) maxBase = w;
      }
    }
  }
  return maxBase;
}

function measureTargetOverflowWidth(target: ScaleTarget): number {
  const maxBase = measureMaxBaseWidth(target.el);
  if (target.kind === 'inline') {
    if (maxBase > 0) return maxBase;
    return target.el.getBoundingClientRect().width;
  }
  let maxWidth = Math.max(maxBase, target.el.scrollWidth - target.padX);
  const htmlNodes = target.el.querySelectorAll<HTMLElement>('.katex-html');
  for (let i = 0; i < htmlNodes.length; i += 1) {
    const sw = htmlNodes[i].scrollWidth;
    if (sw > maxWidth) maxWidth = sw;
  }
  return maxWidth;
}

function computeAdaptiveScale(target: ScaleTarget, contentWidth: number): number {
  if (contentWidth <= target.availWidth + 0.5) return 1;
  const safeAvail = Math.max(24, target.availWidth - 2);
  const rawRatio = safeAvail / contentWidth;

  // フォントサイズに応じて過度な極小化を防ぐ（実効フォントサイズ約 10.5px 以上を維持）
  const parentFontPx = parseFloat(window.getComputedStyle(target.el).fontSize) || 18;
  const katexMult = target.kind === 'block' ? 1.12 : 1.07;
  const basePx = parentFontPx * katexMult;
  const minScale = Math.min(1, Math.max(0.55, 10.5 / basePx));

  return Math.max(minScale, Math.min(1, rawRatio));
}

class MathLayoutManager {
  private entries = new Set<LayoutEntry>();
  private dirty = new Set<LayoutEntry>();
  private containerToEntries = new Map<HTMLElement, Set<LayoutEntry>>();
  private resizeObserver: ResizeObserver | null = null;
  private fontObserver: MutationObserver | null = null;
  private rafId: number | null = null;
  private fontGeneration = 0;
  private listenersAttached = false;
  private fontsBound = false;

  register(entry: LayoutEntry): void {
    if (typeof window === 'undefined') return;
    this.entries.add(entry);
    if (!this.listenersAttached) {
      this.attachGlobalListeners();
    }
    if (entry.kind === 'block') {
      this.observeContainer(entry.rowEl, entry);
    } else {
      const target = findInlineObserveTarget(entry.el);
      entry.observedContainer = target;
      if (target) {
        this.observeContainer(target, entry);
      }
    }
  }

  unregister(entry: LayoutEntry): void {
    this.entries.delete(entry);
    this.dirty.delete(entry);
    if (entry.kind === 'block') {
      this.unobserveContainer(entry.rowEl, entry);
    } else if (entry.observedContainer) {
      this.unobserveContainer(entry.observedContainer, entry);
      entry.observedContainer = null;
    }
    if (this.entries.size === 0) {
      this.detachGlobalListeners();
    }
  }

  measureNow(entry: LayoutEntry): void {
    if (typeof window === 'undefined') return;
    this.dirty.delete(entry);
    this.processBatch([entry]);
  }

  private scheduleAll(): void {
    if (this.entries.size === 0) return;
    for (const entry of this.entries) {
      this.dirty.add(entry);
    }
    this.requestFlush();
  }

  private requestFlush(): void {
    if (this.rafId !== null) return;
    this.rafId = window.requestAnimationFrame(() => {
      this.rafId = null;
      if (this.dirty.size === 0) return;
      const batch = Array.from(this.dirty);
      this.dirty.clear();
      this.processBatch(batch);
    });
  }

  private observeContainer(container: HTMLElement, entry: LayoutEntry): void {
    let set = this.containerToEntries.get(container);
    if (!set) {
      set = new Set<LayoutEntry>();
      this.containerToEntries.set(container, set);
      this.resizeObserver?.observe(container);
    }
    set.add(entry);
  }

  private unobserveContainer(container: HTMLElement, entry: LayoutEntry): void {
    const set = this.containerToEntries.get(container);
    if (!set) return;
    set.delete(entry);
    if (set.size === 0) {
      this.containerToEntries.delete(container);
      this.resizeObserver?.unobserve(container);
    }
  }

  private handleWindowResize = (): void => {
    this.scheduleAll();
  };

  private handleFontChange = (): void => {
    this.fontGeneration += 1;
    for (const entry of this.entries) {
      if (entry.kind === 'block') {
        entry.cachedNativeWidth = null;
        entry.lastObservedRowWidth = -1;
      }
      this.dirty.add(entry);
    }
    this.requestFlush();
  };

  private handleDetailsToggle = (event: Event): void => {
    const target = event.target;
    if (!(target instanceof HTMLDetailsElement) || !target.open) return;
    let matched = false;
    for (const entry of this.entries) {
      const node = entry.kind === 'block' ? entry.rowEl : entry.el;
      if (target.contains(node)) {
        if (entry.kind === 'block') {
          entry.lastObservedRowWidth = -1;
        }
        this.dirty.add(entry);
        matched = true;
      }
    }
    if (matched) {
      this.requestFlush();
    }
  };

  private handleResizeEntries = (roEntries: ResizeObserverEntry[]): void => {
    let matched = false;
    for (let i = 0; i < roEntries.length; i += 1) {
      const roEntry = roEntries[i];
      const set = this.containerToEntries.get(roEntry.target as HTMLElement);
      if (!set) continue;
      for (const entry of set) {
        if (entry.kind === 'block') {
          const w = roEntry.contentRect.width;
          if (w > 0 && Math.abs(w - entry.lastObservedRowWidth) >= 0.5) {
            entry.lastObservedRowWidth = w;
            this.dirty.add(entry);
            matched = true;
          } else if (w === 0) {
            entry.lastObservedRowWidth = 0;
          }
        } else {
          this.dirty.add(entry);
          matched = true;
        }
      }
    }
    if (matched) {
      this.requestFlush();
    }
  };

  private attachGlobalListeners(): void {
    this.listenersAttached = true;
    window.addEventListener('resize', this.handleWindowResize, { passive: true });
    document.addEventListener('toggle', this.handleDetailsToggle, true);

    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(this.handleResizeEntries);
    }

    if (typeof MutationObserver !== 'undefined') {
      this.fontObserver = new MutationObserver(this.handleFontChange);
      this.fontObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-font-size']
      });
    }

    if (!this.fontsBound && typeof document !== 'undefined' && 'fonts' in document && document.fonts) {
      this.fontsBound = true;
      document.fonts.ready.then(() => {
        if (this.entries.size > 0) {
          this.handleFontChange();
        }
      });
      document.fonts.addEventListener?.('loadingdone', this.handleFontChange);
    }
  }

  private detachGlobalListeners(): void {
    this.listenersAttached = false;
    window.removeEventListener('resize', this.handleWindowResize);
    document.removeEventListener('toggle', this.handleDetailsToggle, true);

    if (this.fontsBound && typeof document !== 'undefined' && 'fonts' in document && document.fonts) {
      document.fonts.removeEventListener?.('loadingdone', this.handleFontChange);
      this.fontsBound = false;
    }

    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
    this.fontObserver?.disconnect();
    this.fontObserver = null;
    this.containerToEntries.clear();

    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  private processBatch(batch: LayoutEntry[]): void {
    interface NativeProbe {
      entry: BlockEntry;
      availWidth: number;
    }

    const nativeProbes: NativeProbe[] = [];
    const scaleTargets: ScaleTarget[] = [];
    const stateTransitions: Array<() => void> = [];
    const finalScaleWrites: Array<{ el: HTMLElement; scale: number }> = [];

    // Phase 1: 可視性・利用可能幅の確認と対象収集
    for (let i = 0; i < batch.length; i += 1) {
      const entry = batch[i];
      if (entry.kind === 'block') {
        if (!entry.rowEl.isConnected || !entry.scrollEl.isConnected) continue;
        const { availWidth, padX } = getContentBoxWidth(entry.scrollEl);
        if (availWidth < 40) continue;

        entry.lastObservedRowWidth = entry.rowEl.getBoundingClientRect().width;

        if (entry.hasStructured) {
          if (entry.isResponsive()) {
            if (
              entry.cachedFontGen !== this.fontGeneration ||
              entry.cachedNativeWidth === null
            ) {
              // フォントサイズ変更時などはネイティブ表示で再判定する
              stateTransitions.push(() => entry.setResponsive(false));
              continue;
            }
            if (availWidth >= entry.cachedNativeWidth + 4) {
              // 十分な幅に戻ったら元のネイティブ aligned / cases 表示へ復帰
              stateTransitions.push(() => entry.setResponsive(false));
              continue;
            }
            // 段別展開中の各行・各セルを独立に適応縮小チェック
            const units = entry.scrollEl.querySelectorAll<HTMLElement>('.math-fit-unit');
            for (let u = 0; u < units.length; u += 1) {
              const unit = units[u];
              const box = getContentBoxWidth(unit);
              if (box.availWidth >= 24) {
                scaleTargets.push({
                  el: unit,
                  kind: 'block',
                  availWidth: box.availWidth,
                  padX: box.padX
                });
              }
            }
          } else {
            nativeProbes.push({ entry, availWidth });
          }
        } else {
          scaleTargets.push({
            el: entry.scrollEl,
            kind: 'block',
            availWidth,
            padX
          });
        }
      } else {
        if (!entry.el.isConnected) continue;
        const availWidth = getAvailableWidthForInline(entry.el);
        if (availWidth < 40) continue;
        scaleTargets.push({
          el: entry.el,
          kind: 'inline',
          availWidth,
          padX: 0
        });
      }
    }

    // Fast-path チェック：現在 scale === 1 で収まっている要素は DOM 書き込みなしで完了
    const needResetTargets: ScaleTarget[] = [];
    for (let i = 0; i < scaleTargets.length; i += 1) {
      const target = scaleTargets[i];
      if (getCurrentScale(target.el) === 1) {
        const width = measureTargetOverflowWidth(target);
        if (width <= target.availWidth + 0.5) {
          continue;
        }
        finalScaleWrites.push({
          el: target.el,
          scale: computeAdaptiveScale(target, width)
        });
      } else {
        needResetTargets.push(target);
      }
    }

    // Phase 2: 縮小中だった要素と nativeProbe のスケールを一括リセット
    for (let i = 0; i < nativeProbes.length; i += 1) {
      const el = nativeProbes[i].entry.scrollEl;
      if (getCurrentScale(el) !== 1) {
        el.style.setProperty('--math-scale', '1');
      }
    }
    for (let i = 0; i < needResetTargets.length; i += 1) {
      needResetTargets[i].el.style.setProperty('--math-scale', '1');
    }

    // Phase 3: 単一リフロー内で本来の未縮小幅を一括計測
    for (let i = 0; i < nativeProbes.length; i += 1) {
      const probe = nativeProbes[i];
      const intrinsicWidth = measureMaxBaseWidth(probe.entry.scrollEl);
      probe.entry.cachedNativeWidth = intrinsicWidth;
      probe.entry.cachedFontGen = this.fontGeneration;
      if (intrinsicWidth > probe.availWidth + 1) {
        stateTransitions.push(() => probe.entry.setResponsive(true));
      } else {
        finalScaleWrites.push({ el: probe.entry.scrollEl, scale: 1 });
      }
    }

    for (let i = 0; i < needResetTargets.length; i += 1) {
      const target = needResetTargets[i];
      const nextAvail =
        target.kind === 'inline'
          ? getAvailableWidthForInline(target.el)
          : getContentBoxWidth(target.el).availWidth;
      if (nextAvail < 24) {
        finalScaleWrites.push({ el: target.el, scale: 1 });
        continue;
      }
      target.availWidth = nextAvail;
      const width = measureTargetOverflowWidth(target);
      finalScaleWrites.push({
        el: target.el,
        scale: computeAdaptiveScale(target, width)
      });
    }

    // Phase 4: 最終スケールと段別モード切替を一括適用
    for (let i = 0; i < finalScaleWrites.length; i += 1) {
      applyScale(finalScaleWrites[i].el, finalScaleWrites[i].scale);
    }
    for (let i = 0; i < stateTransitions.length; i += 1) {
      stateTransitions[i]();
    }
  }
}

const mathLayoutManager = new MathLayoutManager();

function shouldObserveInline(tex: string): boolean {
  return tex.length >= 14 || WIDE_INLINE_CMD_RE.test(tex);
}

// ============================================================================
// 公開コンポーネント（既存の MathInline / MathBlock インターフェースを維持）
// ============================================================================

interface MathInlineProps {
  tex: string;
}

export function MathInline({ tex }: MathInlineProps) {
  const spanRef = useRef<HTMLSpanElement>(null);

  const html = useMemo(() => renderKatexSafe(tex, false, true), [tex]);
  const mayOverflow = useMemo(() => shouldObserveInline(tex), [tex]);

  useLayoutEffect(() => {
    const el = spanRef.current;
    if (!el) return;

    const needsObserve = mayOverflow || Boolean(el.closest('.prereq-formula-wrap'));
    if (!needsObserve) {
      applyScale(el, 1);
      return;
    }

    const entry: InlineEntry = {
      kind: 'inline',
      el,
      observedContainer: null
    };
    mathLayoutManager.register(entry);
    mathLayoutManager.measureNow(entry);

    return () => {
      mathLayoutManager.unregister(entry);
      applyScale(el, 1);
    };
  }, [tex, mayOverflow]);

  return (
    <span
      ref={spanRef}
      className="math-inline-wrap"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

interface MathBlockProps {
  tex: string;
  eqNumber?: string;
  id?: string;
}

export function MathBlock({ tex, eqNumber, id }: MathBlockProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const entryRef = useRef<BlockEntry | null>(null);
  const [responsiveState, setResponsiveState] = useState<{ tex: string; active: boolean }>({
    tex,
    active: false
  });
  const isResponsive = responsiveState.tex === tex && responsiveState.active;
  const responsiveRef = useRef<boolean>(false);

  const structured = useMemo(() => extractStructuredMath(tex), [tex]);
  const html = useMemo(() => renderKatexSafe(tex, true, true), [tex]);

  useLayoutEffect(() => {
    const rowEl = rowRef.current;
    const scrollEl = scrollRef.current;
    if (!rowEl || !scrollEl) return;

    const entry: BlockEntry = {
      kind: 'block',
      rowEl,
      scrollEl,
      hasStructured: structured !== null,
      isResponsive: () => responsiveRef.current,
      setResponsive: (next: boolean) => {
        setResponsiveState((prev) =>
          prev.tex === tex && prev.active === next ? prev : { tex, active: next }
        );
      },
      cachedNativeWidth: null,
      cachedFontGen: -1,
      lastObservedRowWidth: -1
    };
    entryRef.current = entry;
    mathLayoutManager.register(entry);

    return () => {
      mathLayoutManager.unregister(entry);
      entryRef.current = null;
      applyScale(scrollEl, 1);
    };
  }, [tex, structured]);

  useLayoutEffect(() => {
    responsiveRef.current = isResponsive;
    const entry = entryRef.current;
    if (!entry) return;
    if (!isResponsive && scrollRef.current) {
      applyScale(scrollRef.current, 1);
    }
    mathLayoutManager.measureNow(entry);
  }, [tex, structured, isResponsive]);

  const activeAligned =
    isResponsive &&
    structured !== null &&
    (structured.kind === 'aligned' || structured.kind === 'gathered')
      ? structured
      : null;

  const activeCases =
    isResponsive && structured !== null && structured.kind === 'cases' ? structured : null;

  return (
    <div
      ref={rowRef}
      className={`math-display-row${eqNumber ? ' has-eq-number' : ''}`}
      id={id}
    >
      <div
        ref={scrollRef}
        className={`math-display-scroll${isResponsive ? ' is-stacked' : ''}`}
      >
        {activeAligned ? (
          <div
            className={`math-aligned-stack${activeAligned.kind === 'gathered' ? ' is-gathered' : ''}`}
          >
            {activeAligned.rows.map((row, idx) => (
              <div
                key={idx}
                className={`math-aligned-row math-fit-unit${
                  row.isContinuation ? ' is-continuation' : ''
                }${row.isLhsLead ? ' is-lhs-lead' : ''}`}
                dangerouslySetInnerHTML={{ __html: row.html }}
              />
            ))}
          </div>
        ) : activeCases ? (
          <div className="math-cases-responsive">
            {activeCases.prefixHtml && (
              <div
                className="math-cases-affix math-fit-unit"
                dangerouslySetInnerHTML={{ __html: activeCases.prefixHtml }}
              />
            )}
            <div className="math-cases-body">
              <svg
                className="math-cases-brace"
                viewBox="0 0 16 100"
                preserveAspectRatio="none"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M 14 2 C 7 2 7 6 7 14 L 7 42 C 7 47 4 50 1 50 C 4 50 7 53 7 58 L 7 86 C 7 94 7 98 14 98"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              <div className="math-cases-rows">
                {activeCases.rows.map((row, idx) => (
                  <div key={idx} className="math-cases-row">
                    {row.valHtml && (
                      <div
                        className="math-cases-val math-fit-unit"
                        dangerouslySetInnerHTML={{ __html: row.valHtml }}
                      />
                    )}
                    {row.condHtml && (
                      <div
                        className="math-cases-cond math-fit-unit"
                        dangerouslySetInnerHTML={{ __html: row.condHtml }}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
            {activeCases.suffixHtml && (
              <div
                className="math-cases-affix math-fit-unit"
                dangerouslySetInnerHTML={{ __html: activeCases.suffixHtml }}
              />
            )}
          </div>
        ) : (
          <div dangerouslySetInnerHTML={{ __html: html }} />
        )}
      </div>
      {eqNumber ? <span className="math-eq-number">({eqNumber})</span> : null}
    </div>
  );
}
