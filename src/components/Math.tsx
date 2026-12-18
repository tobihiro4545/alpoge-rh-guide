import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import katex from 'katex';
import './Math.css';

// ============================================================================
// TeX 解析・区切り保護・演算子先頭型セグメント分割および構造化展開
// ============================================================================

const DELIM_SIZE_MODS = new Set([
  '\\big',
  '\\Big',
  '\\bigg',
  '\\Bigg',
  '\\bigl',
  '\\Bigl',
  '\\biggl',
  '\\Biggl',
  '\\bigr',
  '\\Bigr',
  '\\biggr',
  '\\Biggr',
  '\\middle'
]);

const OPEN_DELIMS = new Set([
  '(',
  '[',
  '\\{',
  '\\lvert',
  '\\lVert',
  '\\lfloor',
  '\\lceil',
  '\\langle'
]);

const CLOSE_DELIMS = new Set([
  ')',
  ']',
  '\\}',
  '\\rvert',
  '\\rVert',
  '\\rfloor',
  '\\rceil',
  '\\rangle'
]);

const REL_CMDS = new Set([
  '\\le',
  '\\leq',
  '\\ge',
  '\\geq',
  '\\ne',
  '\\neq',
  '\\sim',
  '\\simeq',
  '\\approx',
  '\\equiv',
  '\\cong',
  '\\ll',
  '\\gg',
  '\\asymp',
  '\\in',
  '\\notin',
  '\\ni',
  '\\subset',
  '\\subseteq',
  '\\supset',
  '\\supseteq',
  '\\to',
  '\\rightarrow',
  '\\leftarrow',
  '\\mapsto',
  '\\longrightarrow',
  '\\longmapsto',
  '\\Rightarrow',
  '\\Leftarrow',
  '\\Leftrightarrow',
  '\\implies',
  '\\iff',
  '\\mid',
  '\\parallel',
  '\\perp',
  '\\propto',
  '\\prec',
  '\\preceq',
  '\\succ',
  '\\succeq'
]);

const ARROW_ARG_REL_CMDS = new Set(['\\xrightarrow', '\\xleftarrow']);
const ADD_BIN_CMDS = new Set(['\\pm', '\\mp']);

const NON_OPERAND_END_CMDS = new Set([
  '\\sum',
  '\\prod',
  '\\coprod',
  '\\int',
  '\\iint',
  '\\iiint',
  '\\oint',
  '\\bigcup',
  '\\bigcap',
  '\\bigoplus',
  '\\bigotimes',
  '\\lim',
  '\\limsup',
  '\\liminf',
  '\\sup',
  '\\inf',
  '\\max',
  '\\min',
  '\\sin',
  '\\cos',
  '\\tan',
  '\\cot',
  '\\sec',
  '\\csc',
  '\\arcsin',
  '\\arccos',
  '\\arctan',
  '\\sinh',
  '\\cosh',
  '\\tanh',
  '\\exp',
  '\\log',
  '\\ln',
  '\\lg',
  '\\arg',
  '\\deg',
  '\\det',
  '\\dim',
  '\\gcd',
  '\\hom',
  '\\ker',
  '\\Re',
  '\\Im',
  '\\operatorname',
  '\\cdot',
  '\\times',
  '\\setminus',
  '\\cup',
  '\\cap',
  '\\ast',
  '\\star',
  '\\circ',
  '\\oplus',
  '\\otimes',
  '\\quad',
  '\\qquad',
  '\\,',
  '\\;',
  '\\:',
  '\\ ',
  '\\!',
  '\\allowbreak',
  '\\not'
]);

const MANDATORY_ARG_CMDS = new Set([
  '\\frac',
  '\\tfrac',
  '\\dfrac',
  '\\binom',
  '\\sqrt',
  '\\overline',
  '\\underline',
  '\\hat',
  '\\widehat',
  '\\tilde',
  '\\widetilde',
  '\\bar',
  '\\vec',
  '\\dot',
  '\\ddot',
  '\\mathbb',
  '\\mathcal',
  '\\mathrm',
  '\\mathbf',
  '\\mathit',
  '\\mathsf',
  '\\text',
  '\\mbox',
  '\\pmod',
  '\\substack',
  '\\overset',
  '\\underset',
  '\\stackrel'
]);

const ALIGNED_ENVS = new Set(['aligned', 'aligned*', 'align', 'align*']);
const GATHERED_ENVS = new Set(['gathered', 'gather', 'gather*']);
const CASES_ENVS = new Set(['cases', 'dcases']);

const TEX_DIM_RE =
  /^\s*[-+]?\d*\.?\d+\s*(?:pt|em|ex|px|mm|cm|mu|in|bp|pc|dd|cc|sp)\s*\]/;
const BINARY_START_RE = /^(\+|-|\\pm\b|\\mp\b|\\cdot\b|\\times\b|\*)/;
const WIDE_INLINE_CMD_RE =
  /\\(frac|tfrac|dfrac|int|sum|prod|lim|begin|left|binom|sqrt|text|operatorname|substack|qquad|quad|pmod|xrightarrow|overset|underset|stackrel)/;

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

function trimSafe(s: string): string {
  let a = 0;
  while (a < s.length && /\s/.test(s[a])) a += 1;
  let b = s.length;
  while (b > a && /\s/.test(s[b - 1])) {
    let bs = 0;
    let k = b - 2;
    while (k >= a && s[k] === '\\') {
      bs += 1;
      k -= 1;
    }
    if (bs % 2 === 1) break;
    b -= 1;
  }
  return s.slice(a, b);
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

function readOptionalBracket(tex: string, start: number): { end: number } | null {
  if (tex[start] !== '[') return null;
  let depth = 1;
  let i = start + 1;
  while (i < tex.length && depth > 0) {
    const ch = tex[i];
    if (ch === '\\') {
      i = readCommand(tex, i).end;
      continue;
    }
    if (ch === '{') {
      const b = readBalancedBrace(tex, i);
      if (b) {
        i = b.end;
        continue;
      }
    }
    if (ch === '[') {
      depth += 1;
    } else if (ch === ']') {
      depth -= 1;
    }
    i += 1;
  }
  return depth === 0 ? { end: i } : null;
}

function estimatePlainLen(s: string): number {
  return s
    .replace(/\\operatorname\{([^}]*)\}/g, '$1')
    .replace(/\\text\{([^}]*)\}/g, '$1')
    .replace(
      /\\(?:mathbb|mathcal|mathrm|mathbf|mathit|mathsf|overline|underline|hat|tilde|bar|vec)\{([^}]*)\}/g,
      '$1'
    )
    .replace(/\\[a-zA-Z]+/g, 'X')
    .replace(/[{}\s_^]/g, '').length;
}

function protectMatchedDelimiters(tex: string, maxInnerPlain = 22): string {
  const stack: Array<{ innerStart: number; braceDepth: number; envDepth: number; lrDepth: number }> = [];
  const pairs: Array<{ start: number; end: number }> = [];
  let i = 0;
  let braceDepth = 0;
  let envDepth = 0;
  let lrDepth = 0;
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
      while (stack.length > 0 && stack[stack.length - 1].braceDepth >= braceDepth) {
        stack.pop();
      }
      braceDepth = Math.max(0, braceDepth - 1);
      i += 1;
      continue;
    }
    if (ch === '&') {
      while (
        stack.length > 0 &&
        stack[stack.length - 1].braceDepth === braceDepth &&
        stack[stack.length - 1].envDepth === envDepth
      ) {
        stack.pop();
      }
      i += 1;
      continue;
    }
    if (ch === '\\') {
      const { cmd, end } = readCommand(tex, i);
      if (cmd === '\\\\') {
        while (
          stack.length > 0 &&
          stack[stack.length - 1].braceDepth === braceDepth &&
          stack[stack.length - 1].envDepth === envDepth
        ) {
          stack.pop();
        }
        i = end;
        continue;
      }
      if (cmd === '\\begin') {
        const b = readBalancedBrace(tex, skipSpaces(tex, end));
        if (b) {
          envDepth += 1;
          i = b.end;
          continue;
        }
      }
      if (cmd === '\\end') {
        const b = readBalancedBrace(tex, skipSpaces(tex, end));
        if (b) {
          while (stack.length > 0 && stack[stack.length - 1].envDepth >= envDepth) {
            stack.pop();
          }
          envDepth = Math.max(0, envDepth - 1);
          i = b.end;
          continue;
        }
      }
      if (cmd === '\\left') {
        lrDepth += 1;
        const dPos = skipSpaces(tex, end);
        i = dPos < len ? (tex[dPos] === '\\' ? readCommand(tex, dPos).end : dPos + 1) : end;
        continue;
      }
      if (cmd === '\\right') {
        while (stack.length > 0 && stack[stack.length - 1].lrDepth >= lrDepth) {
          stack.pop();
        }
        lrDepth = Math.max(0, lrDepth - 1);
        const dPos = skipSpaces(tex, end);
        i = dPos < len ? (tex[dPos] === '\\' ? readCommand(tex, dPos).end : dPos + 1) : end;
        continue;
      }
      if (DELIM_SIZE_MODS.has(cmd)) {
        const dPos = skipSpaces(tex, end);
        if (dPos < len) {
          let dToken: string;
          let dEnd: number;
          if (tex[dPos] === '\\') {
            const c2 = readCommand(tex, dPos);
            dToken = c2.cmd;
            dEnd = c2.end;
          } else {
            dToken = tex[dPos];
            dEnd = dPos + 1;
          }
          if (OPEN_DELIMS.has(dToken) || cmd.endsWith('l')) {
            stack.push({ innerStart: dEnd, braceDepth, envDepth, lrDepth });
            i = dEnd;
            continue;
          }
          if (CLOSE_DELIMS.has(dToken) || cmd.endsWith('r')) {
            if (stack.length > 0) {
              const top = stack[stack.length - 1];
              if (top.braceDepth === braceDepth && top.envDepth === envDepth && top.lrDepth === lrDepth) {
                stack.pop();
                pairs.push({ start: top.innerStart, end: i });
              }
            }
            i = dEnd;
            continue;
          }
        }
        i = end;
        continue;
      }
      if (OPEN_DELIMS.has(cmd)) {
        stack.push({ innerStart: end, braceDepth, envDepth, lrDepth });
        i = end;
        continue;
      }
      if (CLOSE_DELIMS.has(cmd)) {
        if (stack.length > 0) {
          const top = stack[stack.length - 1];
          if (top.braceDepth === braceDepth && top.envDepth === envDepth && top.lrDepth === lrDepth) {
            stack.pop();
            pairs.push({ start: top.innerStart, end: i });
          }
        }
        i = end;
        continue;
      }
      i = end;
      continue;
    }
    if (OPEN_DELIMS.has(ch)) {
      stack.push({ innerStart: i + 1, braceDepth, envDepth, lrDepth });
      i += 1;
      continue;
    }
    if (CLOSE_DELIMS.has(ch)) {
      if (stack.length > 0) {
        const top = stack[stack.length - 1];
        if (top.braceDepth === braceDepth && top.envDepth === envDepth && top.lrDepth === lrDepth) {
          stack.pop();
          pairs.push({ start: top.innerStart, end: i });
        }
      }
      i += 1;
      continue;
    }
    i += 1;
  }

  const valid = pairs.filter((p) => {
    if (p.end <= p.start) return false;
    const inner = trimSafe(tex.slice(p.start, p.end));
    return inner.length > 0 && estimatePlainLen(inner) <= maxInnerPlain;
  });
  if (valid.length === 0) return tex;

  const opens = new Map<number, number>();
  const closes = new Map<number, number>();
  for (const p of valid) {
    opens.set(p.start, (opens.get(p.start) ?? 0) + 1);
    closes.set(p.end, (closes.get(p.end) ?? 0) + 1);
  }
  let res = '';
  for (let pos = 0; pos <= len; pos += 1) {
    const closeCount = closes.get(pos);
    if (closeCount) res += '}'.repeat(closeCount);
    const openCount = opens.get(pos);
    if (openCount) res += '{'.repeat(openCount);
    if (pos < len) res += tex[pos];
  }
  return res;
}

type SplitKind = 'rel' | 'bin' | 'after' | 'pmod';

function segmentTopLevelFormula(inputTex: string): string {
  const tex = protectMatchedDelimiters(inputTex, 22);
  if (/\\tag\b/.test(tex)) return tex;

  const len = tex.length;
  let i = 0;
  let lrDepth = 0;
  let delimDepth = 0;
  let prevKind: 'start' | 'ord' | 'op' | 'rel' | 'bin' | 'open' | 'punct' = 'start';
  const rawSplits: Array<{ index: number; kind: SplitKind }> = [];
  const fullPlainLen = estimatePlainLen(tex);

  function consumeScriptsAndArgs(pos: number): number {
    let p = pos;
    while (p < len) {
      const sp = skipSpaces(tex, p);
      if (sp < len && (tex[sp] === '^' || tex[sp] === '_')) {
        const q = skipSpaces(tex, sp + 1);
        if (q < len && tex[q] === '{') {
          const b = readBalancedBrace(tex, q);
          if (b) {
            p = b.end;
            continue;
          }
        } else if (q < len && tex[q] === '\\') {
          p = readCommand(tex, q).end;
          continue;
        } else if (q < len) {
          p = q + 1;
          continue;
        }
      }
      if (sp < len && tex[sp] === "'") {
        p = sp + 1;
        continue;
      }
      break;
    }
    return p;
  }

  while (i < len) {
    const ch = tex[i];
    if (ch === '%') {
      while (i < len && tex[i] !== '\n') i += 1;
      continue;
    }
    if (/\s/.test(ch)) {
      i += 1;
      continue;
    }
    if (ch === '&') return tex;

    if (ch === '{') {
      const b = readBalancedBrace(tex, i);
      if (!b) return tex;
      i = consumeScriptsAndArgs(b.end);
      if (lrDepth === 0) prevKind = 'ord';
      continue;
    }

    const isOuter = lrDepth === 0 && delimDepth === 0;

    if (ch === '\\') {
      const { cmd, end } = readCommand(tex, i);
      if (cmd === '\\\\' || cmd === '\\begin') return tex;
      if (cmd === '\\left') {
        lrDepth += 1;
        const dPos = skipSpaces(tex, end);
        i = dPos < len ? (tex[dPos] === '\\' ? readCommand(tex, dPos).end : dPos + 1) : end;
        continue;
      }
      if (cmd === '\\right') {
        lrDepth = Math.max(0, lrDepth - 1);
        const dPos = skipSpaces(tex, end);
        const nextPos = dPos < len ? (tex[dPos] === '\\' ? readCommand(tex, dPos).end : dPos + 1) : end;
        i = consumeScriptsAndArgs(nextPos);
        if (lrDepth === 0) prevKind = 'ord';
        continue;
      }
      if (lrDepth > 0) {
        i = end;
        continue;
      }

      if (DELIM_SIZE_MODS.has(cmd)) {
        const dPos = skipSpaces(tex, end);
        if (dPos < len) {
          const dEnd = tex[dPos] === '\\' ? readCommand(tex, dPos).end : dPos + 1;
          const dTok = tex.slice(dPos, dEnd);
          if (OPEN_DELIMS.has(dTok) || cmd.endsWith('l')) {
            delimDepth += 1;
            prevKind = 'open';
            i = dEnd;
            continue;
          }
          if (CLOSE_DELIMS.has(dTok) || cmd.endsWith('r')) {
            delimDepth = Math.max(0, delimDepth - 1);
            i = consumeScriptsAndArgs(dEnd);
            prevKind = 'ord';
            continue;
          }
        }
        i = end;
        continue;
      }
      if (OPEN_DELIMS.has(cmd)) {
        delimDepth += 1;
        prevKind = 'open';
        i = end;
        continue;
      }
      if (CLOSE_DELIMS.has(cmd)) {
        delimDepth = Math.max(0, delimDepth - 1);
        i = consumeScriptsAndArgs(end);
        prevKind = 'ord';
        continue;
      }

      if (isOuter && (cmd === '\\quad' || cmd === '\\qquad')) {
        i = end;
        rawSplits.push({ index: i, kind: 'after' });
        prevKind = 'punct';
        continue;
      }

      if (isOuter && (cmd === '\\ ' || cmd === '\\;' || cmd === '\\,')) {
        const nx = skipSpaces(tex, end);
        if (
          nx < len &&
          (tex[nx] === '(' ||
            tex.slice(nx).startsWith('\\bigl(') ||
            tex.slice(nx).startsWith('\\Bigl(') ||
            tex.slice(nx).startsWith('\\text{'))
        ) {
          i = end;
          rawSplits.push({ index: i, kind: 'after' });
          prevKind = 'punct';
          continue;
        }
      }

      if (isOuter && cmd === '\\pmod' && fullPlainLen > 20) {
        const pStart = i;
        let p = skipSpaces(tex, end);
        if (p < len && tex[p] === '{') {
          const b = readBalancedBrace(tex, p);
          if (b) p = b.end;
        } else if (p < len && tex[p] === '\\') {
          p = readCommand(tex, p).end;
        } else if (p < len) {
          p += 1;
        }
        if (prevKind === 'ord') {
          rawSplits.push({ index: pStart, kind: 'pmod' });
        }
        i = consumeScriptsAndArgs(p);
        prevKind = 'ord';
        continue;
      }

      if (isOuter && (REL_CMDS.has(cmd) || ARROW_ARG_REL_CMDS.has(cmd) || cmd === '\\not')) {
        const relStart = i;
        let p = end;
        if (cmd === '\\not') {
          const np = skipSpaces(tex, p);
          if (np < len && tex[np] === '\\') p = readCommand(tex, np).end;
          else if (np < len) p = np + 1;
        } else if (ARROW_ARG_REL_CMDS.has(cmd)) {
          let np = skipSpaces(tex, p);
          if (np < len && tex[np] === '[') {
            const ob = readOptionalBracket(tex, np);
            if (ob) np = skipSpaces(tex, ob.end);
          }
          if (np < len && tex[np] === '{') {
            const bb = readBalancedBrace(tex, np);
            if (bb) p = bb.end;
          }
        }
        p = consumeScriptsAndArgs(p);
        if (prevKind === 'ord') {
          rawSplits.push({ index: relStart, kind: 'rel' });
        }
        prevKind = 'rel';
        i = p;
        continue;
      }

      if (isOuter && ADD_BIN_CMDS.has(cmd)) {
        if (prevKind === 'ord') {
          rawSplits.push({ index: i, kind: 'bin' });
          prevKind = 'bin';
        } else {
          prevKind = 'open';
        }
        i = end;
        continue;
      }

      if (cmd === '\\operatorname') {
        let p = skipSpaces(tex, end);
        if (p < len && tex[p] === '*') p = skipSpaces(tex, p + 1);
        if (p < len && tex[p] === '{') {
          const b = readBalancedBrace(tex, p);
          if (b) p = b.end;
        }
        i = consumeScriptsAndArgs(p);
        prevKind = 'op';
        continue;
      }

      if (NON_OPERAND_END_CMDS.has(cmd)) {
        i = consumeScriptsAndArgs(end);
        if (
          cmd !== '\\,' &&
          cmd !== '\\;' &&
          cmd !== '\\:' &&
          cmd !== '\\ ' &&
          cmd !== '\\!' &&
          cmd !== '\\allowbreak'
        ) {
          prevKind = 'op';
        }
        continue;
      }

      let p = end;
      if (cmd === '\\sqrt') {
        const sp = skipSpaces(tex, p);
        if (sp < len && tex[sp] === '[') {
          const ob = readOptionalBracket(tex, sp);
          if (ob) p = ob.end;
        }
      }
      while (MANDATORY_ARG_CMDS.has(cmd)) {
        const sp = skipSpaces(tex, p);
        if (sp < len && tex[sp] === '{') {
          const b = readBalancedBrace(tex, sp);
          if (b) {
            p = b.end;
            continue;
          }
        }
        break;
      }
      i = consumeScriptsAndArgs(p);
      prevKind = 'ord';
      continue;
    }

    if (OPEN_DELIMS.has(ch)) {
      delimDepth += 1;
      prevKind = 'open';
      i += 1;
      continue;
    }
    if (CLOSE_DELIMS.has(ch)) {
      delimDepth = Math.max(0, delimDepth - 1);
      i = consumeScriptsAndArgs(i + 1);
      prevKind = 'ord';
      continue;
    }

    if (isOuter && (ch === '=' || ch === '<' || ch === '>' || ch === ':')) {
      const relStart = i;
      let p = i + 1;
      while (p < len && (tex[p] === '=' || tex[p] === ':')) p += 1;
      if (prevKind === 'ord') {
        rawSplits.push({ index: relStart, kind: 'rel' });
      }
      prevKind = 'rel';
      i = p;
      continue;
    }

    if (isOuter && (ch === '+' || ch === '-')) {
      if (prevKind === 'ord') {
        const nx = skipSpaces(tex, i + 1);
        if (nx < len && !/^[,;.)\]}]/.test(tex.slice(nx))) {
          rawSplits.push({ index: i, kind: 'bin' });
          prevKind = 'bin';
          i += 1;
          continue;
        }
      }
      prevKind = 'open';
      i += 1;
      continue;
    }

    if (isOuter && (ch === ',' || ch === ';')) {
      const isThousands =
        ch === ',' &&
        i > 0 &&
        i + 1 < len &&
        /[0-9]/.test(tex[i - 1]) &&
        /[0-9]/.test(tex[i + 1]);
      i += 1;
      if (!isThousands) {
        const nx = skipSpaces(tex, i);
        if (nx < len && tex[nx] === '\\') {
          const { cmd: nc, end: ne } = readCommand(tex, nx);
          if (nc === '\\,' || nc === '\\;' || nc === '\\ ' || nc === '\\:') {
            i = ne;
          } else if (nc === '\\quad' || nc === '\\qquad') {
            prevKind = 'punct';
            continue;
          }
        }
        rawSplits.push({ index: i, kind: 'after' });
        prevKind = 'punct';
      }
      continue;
    }

    i = consumeScriptsAndArgs(i + 1);
    prevKind = 'ord';
  }

  const splits = rawSplits.filter((sp, idx) => {
    if (sp.kind === 'bin') {
      const nextIdx = idx + 1 < rawSplits.length ? rawSplits[idx + 1].index : len;
      const rhsPiece = tex.slice(sp.index + 1, nextIdx);
      if (estimatePlainLen(rhsPiece) <= 3) return false;
    }
    return true;
  });

  if (splits.length === 0) return tex;

  function formatWrappedSegment(rawPiece: string, leadKind: SplitKind | ''): { text: string; wrapped: boolean } {
    const trimmed = trimSafe(rawPiece);
    if (!trimmed) return { text: '', wrapped: false };
    if (estimatePlainLen(trimmed) > 24) {
      return { text: trimmed, wrapped: false };
    }
    if (leadKind === 'bin') {
      if (trimmed.startsWith('\\pm') || trimmed.startsWith('\\mp')) {
        const opLen = 3;
        return { text: `{${trimmed.slice(0, opLen)}\\:${trimmed.slice(opLen)}}`, wrapped: true };
      }
      if (trimmed[0] === '+' || trimmed[0] === '-') {
        return { text: `{${trimmed[0]}\\:${trimmed.slice(1)}}`, wrapped: true };
      }
    }
    return { text: `{${trimmed}}`, wrapped: true };
  }

  let out = '';
  let segStart = 0;
  let nextLeadKind: SplitKind | '' = '';

  for (const sp of splits) {
    const piece = tex.slice(segStart, sp.index);
    const { text } = formatWrappedSegment(piece, nextLeadKind);
    if (text) {
      out += text;
      const nextRaw = trimSafe(tex.slice(sp.index, sp.index + 32));
      const nextWillWrap = nextRaw.length > 0 && estimatePlainLen(nextRaw) <= 24;
      if (sp.kind === 'rel') {
        out += '\\;\\allowbreak ';
      } else if (sp.kind === 'bin') {
        out += nextWillWrap ? '\\:\\allowbreak ' : '\\allowbreak ';
      } else {
        out += '\\allowbreak ';
      }
    }
    segStart = sp.index;
    nextLeadKind = sp.kind === 'after' || sp.kind === 'pmod' ? '' : sp.kind;
  }
  const tail = formatWrappedSegment(tex.slice(segStart), nextLeadKind);
  if (tail.text) out += tail.text;
  return out;
}

function enhanceTexForLineBreaking(tex: string): string {
  return segmentTopLevelFormula(tex);
}

function renderKatexSafe(tex: string, displayMode: boolean, allowSoftBreaks = true): string {
  if (allowSoftBreaks) {
    const enhanced = enhanceTexForLineBreaking(tex);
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
  const enhanced = enhanceTexForLineBreaking(tex);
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

// 原稿の整列を保ち、同じ変形と分かる行だけを広幅表示用に詰める。
function compactAlignedTex(tex: string): string | null {
  const aligned = findFirstTopLevelEnv(tex, ALIGNED_ENVS);
  if (!aligned || aligned.envName !== 'aligned') return null;

  const prefix = tex.slice(0, aligned.envStart).trim();
  const suffix = tex.slice(aligned.envEnd).trim();
  if ((prefix && prefix !== '\\displaystyle') || (suffix && !/^[.,;]$/.test(suffix))) {
    return null;
  }

  const body = tex.slice(aligned.bodyStart, aligned.bodyEnd);
  if (/%|\\(?:begin|tag|intertext|nonumber|notag)\b|\\\\(?:\*|\s*\[)/.test(body)) {
    return null;
  }

  const sourceRows = splitTopLevelRows(body).map(splitTopLevelCols);
  if (sourceRows.length < 2 || sourceRows.some((cols) => cols.length > 2)) return null;

  const relation = /^(?:[:<>]?=|[<>]|\\(?:leq?|geq?|ll|gg|sim|simeq|approx|equiv|asymp)(?![a-zA-Z]))/;
  const indent = /^(?:\\q?quad(?![a-zA-Z])\s*)+/;
  const endsStatement = /[.,;:]\s*$|\\(?:q?quad|text)\b/;
  const rows: string[][] = [];

  for (const cols of sourceRows) {
    const previous = rows[rows.length - 1];
    const rhs = cols.length === 2 && !cols[0] ? cols[1].replace(indent, '') : '';
    if (previous && BINARY_START_RE.test(rhs) && !endsStatement.test(previous.join(' '))) {
      previous[previous.length - 1] += ' ' + rhs;
    } else {
      rows.push(cols);
    }
  }

  // 最初の左辺だけの行は、その下に整列された最初の関係式に付ける。
  if (
    rows.length >= 2 &&
    rows[0].length === 1 &&
    !endsStatement.test(rows[0][0]) &&
    rows[1].length === 2 &&
    !rows[1][0] &&
    relation.test(rows[1][1].replace(indent, ''))
  ) {
    rows[1] = [rows[0][0], rows[1][1].replace(indent, '')];
    rows.shift();
  }

  if (
    sourceRows.length <= 3 &&
    rows.length === 2 &&
    rows[0].length === 2 &&
    rows[0][0] &&
    relation.test(rows[0][1]) &&
    !endsStatement.test(rows[0][1]) &&
    rows[1].length === 2 &&
    !rows[1][0] &&
    relation.test(rows[1][1].replace(indent, ''))
  ) {
    rows[0][1] += ' ' + rows[1][1].replace(indent, '');
    rows.pop();
  }

  if (rows.length === sourceRows.length) return null;
  if (rows.length === 1) return prefix + ' ' + rows[0].join(' ') + suffix;

  return prefix + ' \\begin{aligned}' + rows.map((cols) => cols.join(' & ')).join(' \\\\ ') +
    '\\end{aligned}' + suffix;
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

function splitTopLevelQquad(tex: string): string[] | null {
  const clauses: string[] = [];
  let start = 0;
  let i = 0;
  let braceDepth = 0;
  let lrDepth = 0;
  let delimDepth = 0;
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
        lrDepth += 1;
        const dPos = skipSpaces(tex, end);
        i = dPos < len ? (tex[dPos] === '\\' ? readCommand(tex, dPos).end : dPos + 1) : end;
        continue;
      }
      if (cmd === '\\right') {
        lrDepth = Math.max(0, lrDepth - 1);
        const dPos = skipSpaces(tex, end);
        i = dPos < len ? (tex[dPos] === '\\' ? readCommand(tex, dPos).end : dPos + 1) : end;
        continue;
      }
      if (DELIM_SIZE_MODS.has(cmd)) {
        const dPos = skipSpaces(tex, end);
        if (dPos < len) {
          const dEnd = tex[dPos] === '\\' ? readCommand(tex, dPos).end : dPos + 1;
          const dTok = tex.slice(dPos, dEnd);
          if (OPEN_DELIMS.has(dTok) || cmd.endsWith('l')) delimDepth += 1;
          else if (CLOSE_DELIMS.has(dTok) || cmd.endsWith('r')) delimDepth = Math.max(0, delimDepth - 1);
          i = dEnd;
          continue;
        }
      }
      if (OPEN_DELIMS.has(cmd)) {
        delimDepth += 1;
        i = end;
        continue;
      }
      if (CLOSE_DELIMS.has(cmd)) {
        delimDepth = Math.max(0, delimDepth - 1);
        i = end;
        continue;
      }
      if (cmd === '\\qquad' && braceDepth === 0 && lrDepth === 0 && delimDepth === 0) {
        const piece = trimSafe(tex.slice(start, i)).replace(/[,;]$/, '').trim();
        const rawPiece = trimSafe(tex.slice(start, i));
        if (piece.length > 0) {
          clauses.push(rawPiece);
        }
        start = end;
      }
      i = end;
      continue;
    }
    if (OPEN_DELIMS.has(ch)) {
      delimDepth += 1;
    } else if (CLOSE_DELIMS.has(ch)) {
      delimDepth = Math.max(0, delimDepth - 1);
    }
    i += 1;
  }

  if (clauses.length === 0) return null;
  const tail = trimSafe(tex.slice(start));
  if (tail.length > 0) {
    clauses.push(tail);
  }
  return clauses.length >= 2 ? clauses : null;
}

function extractStructuredMath(tex: string): StructuredMath | null {
  const trimmed = tex.trim();
  if (/\\tag\b/.test(trimmed)) {
    return null;
  }

  if (!trimmed.includes('\\begin{')) {
    // トップレベル \qquad で並置された複数式を狭幅時のみ縦積み展開する
    if (trimmed.includes('\\qquad')) {
      const clauses = splitTopLevelQquad(trimmed);
      if (clauses) {
        try {
          const rows: AlignedRowItem[] = clauses.map((clause) => ({
            html: renderKatexStrict(clause, true),
            isContinuation: false,
            isLhsLead: false
          }));
          return { kind: 'gathered', rows };
        } catch {
          return null;
        }
      }
    }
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

type BlockLayout = 'native' | 'compact' | 'responsive';

function shouldScrollFormulas(): boolean {
  return window.matchMedia('(max-width: 767px)').matches;
}

interface BlockEntry {
  kind: 'block';
  rowEl: HTMLElement;
  scrollEl: HTMLElement;
  hasStructured: boolean;
  hasCompact: boolean;
  layout: () => BlockLayout;
  setLayout: (next: BlockLayout) => void;
  cachedCompactWidth: number | null;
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
  isStandaloneBlockInline?: boolean;
}

function getHorizontalPadding(el: HTMLElement): number {
  const cs = window.getComputedStyle(el);
  return (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
}

function getContentBoxWidth(el: HTMLElement): { availWidth: number; padX: number } {
  const padX = getHorizontalPadding(el);
  return { availWidth: el.clientWidth - padX, padX };
}

function getFollowingPunctuationWidth(el: HTMLElement): number {
  const text = el.nextSibling;
  if (!(text instanceof Text)) return 0;

  const punctuation = text.data.match(/^[、。，．・：；？！）〕］｝〉》」』】〗〙…‥]+/)?.[0];
  if (!punctuation) return 0;

  const range = document.createRange();
  range.setStart(text, 0);
  range.setEnd(text, punctuation.length);
  return range.getBoundingClientRect().width;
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

function measureFormulaMetrics(
  container: HTMLElement,
  currentScale: number
): { unwrappedWidth: number; maxBaseWidth: number } {
  const safeScale = currentScale > 0.05 ? currentScale : 1;
  let unwrappedWidth = 0;
  let maxBaseWidth = 0;
  const htmlNodes = container.querySelectorAll<HTMLElement>('.katex-html');
  for (let i = 0; i < htmlNodes.length; i += 1) {
    let lineSum = 0;
    const children = htmlNodes[i].children;
    for (let j = 0; j < children.length; j += 1) {
      const child = children[j] as HTMLElement;
      const w = child.getBoundingClientRect().width / safeScale;
      if (w > 0) {
        lineSum += w;
        if (child.classList.contains('base') && w > maxBaseWidth) {
          maxBaseWidth = w;
        }
      }
    }
    if (lineSum > unwrappedWidth) {
      unwrappedWidth = lineSum;
    }
  }
  return { unwrappedWidth, maxBaseWidth };
}

function computeAdaptiveScale(target: ScaleTarget, contentWidth: number): number {
  if (contentWidth <= target.availWidth + 0.5) return 1;
  const rawRatio = (target.availWidth - 2) / contentWidth;
  if (target.kind === 'block' || target.isStandaloneBlockInline) {
    // PC で折り返せない部分が残る場合、はみ出す幅に応じて縮小する。
    return rawRatio;
  }

  // 文章中では小さくなりすぎないよう、周囲の文字サイズも考慮する。
  const parentFontPx = parseFloat(window.getComputedStyle(target.el).fontSize) || 18;
  const basePx = parentFontPx * 1.07;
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
        entry.cachedCompactWidth = null;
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
      padX: number;
    }

    const nativeProbes: NativeProbe[] = [];
    const scaleTargets: ScaleTarget[] = [];
    const stateTransitions: Array<() => void> = [];
    const finalScaleWrites: Array<{ el: HTMLElement; scale: number }> = [];
    const wrapClassWrites: Array<{ el: HTMLElement; cls: string; add: boolean }> = [];
    const scrollFormulas = shouldScrollFormulas();

    // Phase 1: 可視性・利用可能幅の確認と対象収集
    for (let i = 0; i < batch.length; i += 1) {
      const entry = batch[i];
      if (entry.kind === 'block') {
        if (!entry.rowEl.isConnected || !entry.scrollEl.isConnected) continue;
        const { availWidth, padX } = getContentBoxWidth(entry.scrollEl);
        if (availWidth < 40) continue;

        if (scrollFormulas) {
          if (entry.layout() !== 'native') stateTransitions.push(() => entry.setLayout('native'));
          finalScaleWrites.push({ el: entry.scrollEl, scale: 1 });
          continue;
        }

        if (entry.hasCompact) {
          if (entry.layout() === 'compact') {
            if (entry.cachedCompactWidth === null) {
              const compact = entry.scrollEl.querySelector<HTMLElement>('.math-compact');
              if (compact) entry.cachedCompactWidth = compact.getBoundingClientRect().width;
            }
            if (entry.cachedCompactWidth !== null && entry.cachedCompactWidth <= availWidth) {
              continue;
            }
            stateTransitions.push(() => entry.setLayout('native'));
            continue;
          }
          if (entry.cachedCompactWidth === null || entry.cachedCompactWidth + 2 <= availWidth) {
            stateTransitions.push(() => entry.setLayout('compact'));
            continue;
          }
        }

        if (entry.hasStructured) {
          if (entry.layout() === 'responsive') {
            if (
              entry.cachedFontGen !== this.fontGeneration ||
              entry.cachedNativeWidth === null
            ) {
              // フォントサイズ変更時などはネイティブ表示で再判定する
              stateTransitions.push(() => entry.setLayout('native'));
              continue;
            }
            if (availWidth >= entry.cachedNativeWidth + 6) {
              // 十分な幅に戻ったら元のネイティブ aligned / cases / qquad 表示へ復帰
              stateTransitions.push(() => entry.setLayout('native'));
              continue;
            }
            // 段別展開中の各行・各セルを独立に適応縮小・折返しチェック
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
            nativeProbes.push({ entry, availWidth, padX });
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
        if (scrollFormulas && entry.el.closest('.prereq-formula-wrap')) {
          finalScaleWrites.push({ el: entry.el, scale: 1 });
          wrapClassWrites.push({ el: entry.el, cls: 'is-force-wrap', add: false });
          continue;
        }
        scaleTargets.push({
          el: entry.el,
          kind: 'inline',
          availWidth,
          padX: 0,
          isStandaloneBlockInline: Boolean(entry.el.closest('.prereq-formula-wrap'))
        });
      }
    }

    // Phase 2: 読み取りフェーズ（拡大・縮小せず自然な折返しを優先し、分割不能要素の溢れのみ縮小で救済）
    for (let i = 0; i < nativeProbes.length; i += 1) {
      const probe = nativeProbes[i];
      const curScale = getCurrentScale(probe.entry.scrollEl);
      const metrics = measureFormulaMetrics(probe.entry.scrollEl, curScale);
      const intrinsicWidth =
        metrics.unwrappedWidth > 0
          ? metrics.unwrappedWidth
          : (probe.entry.scrollEl.scrollWidth - probe.padX) / curScale;
      probe.entry.cachedNativeWidth = intrinsicWidth;
      probe.entry.cachedFontGen = this.fontGeneration;

      if (intrinsicWidth <= probe.availWidth + 1) {
        finalScaleWrites.push({ el: probe.entry.scrollEl, scale: 1 });
      } else {
        stateTransitions.push(() => probe.entry.setLayout('responsive'));
      }
    }

    for (let i = 0; i < scaleTargets.length; i += 1) {
      const target = scaleTargets[i];
      const curScale = getCurrentScale(target.el);
      const metrics = measureFormulaMetrics(target.el, curScale);

      if (target.kind === 'block') {
        const maxBase =
          metrics.maxBaseWidth > 0
            ? metrics.maxBaseWidth
            : (target.el.scrollWidth - target.padX) / curScale;
        const scale =
          maxBase <= target.availWidth + 1 ? 1 : computeAdaptiveScale(target, maxBase);
        finalScaleWrites.push({ el: target.el, scale });
      } else {
        const unwrapped =
          metrics.unwrappedWidth > 0
            ? metrics.unwrappedWidth
            : target.el.getBoundingClientRect().width / curScale;
        const maxBase = metrics.maxBaseWidth > 0 ? metrics.maxBaseWidth : unwrapped;
        const punctuationWidth =
          scrollFormulas && target.el.classList.contains('is-nowrap') && target.el.closest('.prose-column')
            ? getFollowingPunctuationWidth(target.el)
            : 0;
        const overflowsWithPunctuation = unwrapped + punctuationWidth > target.availWidth + 1;
        const scaleWithPunctuation = (target.availWidth - punctuationWidth - 1) / unwrapped;
        const fitsWithSmallReduction =
          overflowsWithPunctuation && unwrapped <= target.availWidth + 1 && scaleWithPunctuation >= 0.9;
        wrapClassWrites.push({
          el: target.el,
          cls: 'is-force-wrap',
          add: overflowsWithPunctuation && !fitsWithSmallReduction
        });
        const scale = fitsWithSmallReduction
          ? scaleWithPunctuation
          : maxBase <= target.availWidth + 1
            ? 1
            : computeAdaptiveScale(target, maxBase);
        finalScaleWrites.push({ el: target.el, scale });
      }
    }

    // Phase 3: 最終クラス・スケール・段別モード切替を一括適用
    for (let i = 0; i < wrapClassWrites.length; i += 1) {
      const w = wrapClassWrites[i];
      w.el.classList.toggle(w.cls, w.add);
    }
    for (let i = 0; i < finalScaleWrites.length; i += 1) {
      applyScale(finalScaleWrites[i].el, finalScaleWrites[i].scale);
    }
    for (let i = 0; i < stateTransitions.length; i += 1) {
      stateTransitions[i]();
    }
  }
}

const mathLayoutManager = new MathLayoutManager();

function isCompactInlineTex(tex: string): boolean {
  return (
    !tex.includes('\\begin{') &&
    !tex.includes('\\quad') &&
    !tex.includes('\\qquad') &&
    estimatePlainLen(tex) <= 15
  );
}

function shouldObserveInline(tex: string): boolean {
  return tex.length >= 8 || WIDE_INLINE_CMD_RE.test(tex);
}

// ============================================================================
// 静的 HTML（SSR）向け軽量 MathML 描画（クライアントビルドでは除去される）
// ============================================================================

function isStaticWideInlineTex(tex: string): boolean {
  return tex.length >= 24 || tex.includes('\\begin{');
}

function renderStaticKatex(tex: string, displayMode: boolean): string | null {
  try {
    return katex.renderToString(tex, {
      displayMode,
      output: 'mathml',
      throwOnError: false,
      strict: false
    });
  } catch {
    return null;
  }
}

// ============================================================================
// 公開コンポーネント（既存の MathInline / MathBlock インターフェースを維持）
// ============================================================================

interface MathInlineProps {
  tex: string;
}

function renderStaticMathInline({ tex }: MathInlineProps) {
  const wideClass = isStaticWideInlineTex(tex) ? ' is-static-wide' : '';
  const html = renderStaticKatex(tex, false);
  if (html === null) {
    return <span className={`math-inline-wrap${wideClass} math-static-fallback`}>{tex}</span>;
  }
  return (
    <span
      className={`math-inline-wrap${wideClass}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

function ClientMathInline({ tex }: MathInlineProps) {
  const spanRef = useRef<HTMLSpanElement>(null);

  const html = useMemo(() => renderKatexSafe(tex, false, true), [tex]);
  const isCompact = useMemo(() => isCompactInlineTex(tex), [tex]);
  const mayOverflow = useMemo(() => shouldObserveInline(tex), [tex]);

  useLayoutEffect(() => {
    const el = spanRef.current;
    if (!el) return;

    const needsObserve = mayOverflow || Boolean(el.closest('.prereq-formula-wrap'));
    if (!needsObserve) {
      el.classList.remove('is-force-wrap');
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
      el.classList.remove('is-force-wrap');
      applyScale(el, 1);
    };
  }, [tex, mayOverflow]);

  return (
    <span
      ref={spanRef}
      className={`math-inline-wrap${isCompact ? ' is-nowrap' : ''}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export function MathInline(props: MathInlineProps) {
  if (import.meta.env.SSR) {
    return renderStaticMathInline(props);
  }
  return <ClientMathInline {...props} />;
}

interface MathBlockProps {
  tex: string;
  eqNumber?: string;
  id?: string;
}

function renderStaticMathBlock({ tex, eqNumber, id }: MathBlockProps) {
  const html = renderStaticKatex(tex, true);
  return (
    <span
      className={`math-display-row${eqNumber ? ' has-eq-number' : ''}`}
      id={id}
    >
      <span className="math-display-scroll">
        {html === null ? (
          <span className="math-native math-static-fallback">{tex}</span>
        ) : (
          <span className="math-native" dangerouslySetInnerHTML={{ __html: html }} />
        )}
      </span>
      {eqNumber ? <span className="math-eq-number">({eqNumber})</span> : null}
    </span>
  );
}

function ClientMathBlock({ tex, eqNumber, id }: MathBlockProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const entryRef = useRef<BlockEntry | null>(null);
  const [layoutState, setLayoutState] = useState<{ tex: string; mode: BlockLayout }>({
    tex,
    mode: 'native'
  });
  const layout = layoutState.tex === tex ? layoutState.mode : 'native';
  const isResponsive = layout === 'responsive';
  const layoutRef = useRef<BlockLayout>('native');

  const structured = useMemo(() => extractStructuredMath(tex), [tex]);
  const compactHtml = useMemo(() => {
    const compact = compactAlignedTex(tex);
    if (!compact) return null;
    try {
      return katex.renderToString(compact, { displayMode: true, throwOnError: true, strict: false });
    } catch {
      return null;
    }
  }, [tex]);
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
      hasCompact: compactHtml !== null,
      layout: () => layoutRef.current,
      setLayout: (next: BlockLayout) => {
        setLayoutState((prev) =>
          prev.tex === tex && prev.mode === next ? prev : { tex, mode: next }
        );
      },
      cachedCompactWidth: null,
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
  }, [tex, structured, compactHtml]);

  useLayoutEffect(() => {
    layoutRef.current = layout;
    const entry = entryRef.current;
    if (!entry) return;
    if (!isResponsive && scrollRef.current) {
      applyScale(scrollRef.current, 1);
    }
    mathLayoutManager.measureNow(entry);
  }, [tex, structured, layout]);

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
        {layout === 'compact' && compactHtml ? (
          <div className="math-compact" dangerouslySetInnerHTML={{ __html: compactHtml }} />
        ) : activeAligned ? (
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
          <div className="math-native" dangerouslySetInnerHTML={{ __html: html }} />
        )}
      </div>
      {eqNumber ? <span className="math-eq-number">({eqNumber})</span> : null}
    </div>
  );
}

export function MathBlock(props: MathBlockProps) {
  if (import.meta.env.SSR) {
    return renderStaticMathBlock(props);
  }
  return <ClientMathBlock {...props} />;
}
