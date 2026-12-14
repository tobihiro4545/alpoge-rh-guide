import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type RefObject
} from 'react';
import { etaQuotient } from '../utils/complexEta';
import { complexZeta, regularZeta, type Complex } from '../utils/complexZeta';
import { MathInline } from './Math';
import './ZetaContinuationFigure.css';

/* ============================================================================
 * 型定義・定数
 * ============================================================================ */

type ViewMode = 'detour' | 'chain' | 'critical';
type DisplayFunc = 'zeta' | 'removed';
type BgStyle = 'phase' | 'logabs' | 'none';
type DetourSide = 'upper' | 'lower';
type DetourZoomId = 'near' | 'mid' | 'wide';
type ChainVisibility = 'both' | 'upper' | 'lower';

interface Point2D {
  x: number;
  y: number;
}

interface DetourPreset {
  id: string;
  label: string;
  sigma: number;
  t: number;
  note: string;
}

interface ChainDisk {
  step: number;
  label: string;
  re: number;
  im: number;
  radius: number;
  safeLimit: number;
  distFromPrev: number | null;
  prevRadius: number | null;
}

interface CriticalZeroInfo {
  index: number;
  label: string;
  t: number;
}

interface PointEvaluation {
  sigma: number;
  t: number;
  isPole: boolean;
  denomAbs: number;
  emZeta: Complex | null;
  emRemoved: Complex | null;
  etaZeta: Complex | null;
  etaRemoved: Complex | null;
  diffZeta: number | null;
  diffRemoved: number | null;
  etaUnavailableReason: 'none' | 'pole' | 'removable';
}

interface CachedZetaGrid {
  size: number;
  sigmaMin: number;
  sigmaMax: number;
  tMin: number;
  tMax: number;
  re: Float64Array;
  im: Float64Array;
  regRe: Float64Array;
  regIm: Float64Array;
}

const SIGMA_MIN = 0.06;
const SIGMA_MAX = 1.5;
const T_MIN = -30;
const T_MAX = 30;
const START_SIGMA = 1.5;
const DETOUR_BASE_RADIUS = 0.28;
const POLE_STOP_EPS = 0.02;
const POLE_EXACT_EPS = 1e-6;
const INV_LN2 = 1 / Math.LN2;
const TWO_PI_OVER_LN2 = (2 * Math.PI) / Math.LN2;

const DETOUR_ZOOMS: readonly { id: DetourZoomId; label: string; tLimit: number }[] = [
  { id: 'near', label: 's = 1 周辺（|t| ≤ 2.5）', tLimit: 2.5 },
  { id: 'mid', label: '中域（|t| ≤ 16）', tLimit: 16 },
  { id: 'wide', label: '広域（|t| ≤ 30）', tLimit: 30 }
];

const DETOUR_PRESETS: readonly DetourPreset[] = [
  {
    id: 'crit-real',
    label: '臨界線上 0.5 + 0i',
    sigma: 0.5,
    t: 0,
    note: '実軸と臨界線の交点。半円迂回で s = 1 の左側へ渡る基本例'
  },
  {
    id: 'strip-near',
    label: '臨界帯 0.5 + 1.2i',
    sigma: 0.5,
    t: 1.2,
    note: '臨界線上の複素点。上側・下側迂回の両経路が同じ値へ到達'
  },
  {
    id: 'pole',
    label: '極 s = 1（t = 0）',
    sigma: 1,
    t: 0,
    note: '1 位の極。ζ(1) は未定義だが (s − 1)ζ(s) → 1 は連続'
  },
  {
    id: 'boundary',
    label: '境界 1 + 2i',
    sigma: 1,
    t: 2,
    note: '収束境界 Re(s) = 1 上の正則点'
  },
  {
    id: 'eta-indet-1',
    label: 'η商不定点 k = 1',
    sigma: 1,
    t: TWO_PI_OVER_LN2,
    note: 's = 1 + 2πi / log 2。1 − 2^(1−s) = 0 だが ζ(s) は正則'
  },
  {
    id: 'eta-indet-2',
    label: 'η商不定点 k = 2',
    sigma: 1,
    t: 2 * TWO_PI_OVER_LN2,
    note: 's = 1 + 4πi / log 2。交代ゼータ商の可除特異点'
  },
  {
    id: 'zero-1',
    label: '第1零点 0.5 + 14.135i',
    sigma: 0.5,
    t: 14.1347251417,
    note: '最初の非自明零点付近'
  },
  {
    id: 'real-start',
    label: '実軸 1.5 + 0i',
    sigma: 1.5,
    t: 0,
    note: '出発点 s₀ = 1.5（ディリクレ級数の絶対収束域）'
  }
];

const CRITICAL_ZEROS: readonly CriticalZeroInfo[] = [
  { index: 1, label: 'γ₁', t: 14.1347251417 },
  { index: 2, label: 'γ₂', t: 21.0220396388 },
  { index: 3, label: 'γ₃', t: 25.0108575801 }
];

const CRITICAL_PRESETS: readonly { label: string; t: number }[] = [
  { label: 't = 0', t: 0 },
  { label: 'γ₁ ≈ 14.1347', t: 14.1347251417 },
  { label: '極大付近 17.85', t: 17.85 },
  { label: 'γ₂ ≈ 21.0220', t: 21.0220396388 },
  { label: 'γ₃ ≈ 25.0109', t: 25.0108575801 },
  { label: 'γ₄ ≈ 30.4249', t: 30.4248761259 },
  { label: 'γ₅ ≈ 32.9351', t: 32.9350615877 }
];

/**
 * 小円板の鎖（一致の定理体験）の固定データ：s₀ = 1.5 → s_end = 0.5。
 * すべての円板で radius < min(re, |c - 1|) かつ |c_k - c_{k-1}| < r_{k-1} を満たす。
 */
function buildChainSide(sign: 1 | -1): ChainDisk[] {
  const raw: readonly { step: number; label: string; re: number; im: number; radius: number }[] = [
    { step: 0, label: 'D₀', re: 1.5, im: 0, radius: 0.44 },
    { step: 1, label: sign > 0 ? 'D₁⁺' : 'D₁⁻', re: 1.3, im: sign * 0.35, radius: 0.4 },
    { step: 2, label: sign > 0 ? 'D₂⁺' : 'D₂⁻', re: 1.0, im: sign * 0.52, radius: 0.45 },
    { step: 3, label: sign > 0 ? 'D₃⁺' : 'D₃⁻', re: 0.68, im: sign * 0.34, radius: 0.41 },
    { step: 4, label: 'D₄', re: 0.5, im: 0, radius: 0.43 }
  ];

  return raw.map((item, idx) => {
    const safeLimit = Math.min(item.re, Math.hypot(item.re - 1, item.im));
    const prev = idx > 0 ? raw[idx - 1] : null;
    const distFromPrev = prev ? Math.hypot(item.re - prev.re, item.im - prev.im) : null;
    return {
      ...item,
      safeLimit,
      distFromPrev,
      prevRadius: prev ? prev.radius : null
    };
  });
}

const CHAIN_UPPER_DISKS: readonly ChainDisk[] = buildChainSide(1);
const CHAIN_LOWER_DISKS: readonly ChainDisk[] = buildChainSide(-1);

/** 実軸区間 (1, 2) 内で s₀ = 1.5 に収束する集積点列 a_n = 1.5 + 0.35 / n */
const ACCUMULATION_POINTS: readonly number[] = [1, 2, 3, 4, 5, 6, 8, 12].map(
  (n) => 1.5 + 0.35 / n
);

const CHAIN_SIGMA_MIN = 0;
const CHAIN_SIGMA_MAX = 2.16;
const CHAIN_T_MIN = -1.08;
const CHAIN_T_MAX = 1.08;

/* ============================================================================
 * 数値計算・評価・色空間ユーティリティ
 * ============================================================================ */

function evalRemovedPoleEM(sigma: number, t: number): Complex | null {
  const reg = regularZeta(sigma, t);
  if (!reg) return null;
  const ds = sigma - 1;
  return {
    re: 1 + (ds * reg.re - t * reg.im),
    im: ds * reg.im + t * reg.re
  };
}

function evalEtaDenominatorAbs(sigma: number, t: number): number {
  const amp = Math.exp((1 - sigma) * Math.LN2);
  const phase = -t * Math.LN2;
  const dRe = 1 - amp * Math.cos(phase);
  const dIm = -amp * Math.sin(phase);
  return Math.hypot(dRe, dIm);
}

function evaluatePoint(sigma: number, t: number): PointEvaluation {
  const isPole = Math.hypot(sigma - 1, t) < POLE_EXACT_EPS;
  const denomAbs = evalEtaDenominatorAbs(sigma, t);
  const emZeta = isPole ? null : complexZeta(sigma, t);
  const emRemoved = evalRemovedPoleEM(sigma, t);
  const etaZeta = isPole ? null : etaQuotient(sigma, t);

  const ds = sigma - 1;
  const etaRemoved: Complex | null =
    etaZeta !== null
      ? {
          re: ds * etaZeta.re - t * etaZeta.im,
          im: ds * etaZeta.im + t * etaZeta.re
        }
      : null;

  const diffZeta =
    emZeta !== null && etaZeta !== null
      ? Math.hypot(emZeta.re - etaZeta.re, emZeta.im - etaZeta.im)
      : null;

  const diffRemoved =
    emRemoved !== null && etaRemoved !== null
      ? Math.hypot(emRemoved.re - etaRemoved.re, emRemoved.im - etaRemoved.im)
      : null;

  let etaUnavailableReason: 'none' | 'pole' | 'removable' = 'none';
  if (isPole) {
    etaUnavailableReason = 'pole';
  } else if (etaZeta === null) {
    etaUnavailableReason = 'removable';
  }

  return {
    sigma,
    t,
    isPole,
    denomAbs,
    emZeta,
    emRemoved,
    etaZeta,
    etaRemoved,
    diffZeta,
    diffRemoved,
    etaUnavailableReason
  };
}

function hslToRgb(hNorm: number, s: number, l: number): [number, number, number] {
  const h = ((hNorm % 1) + 1) % 1;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const h6 = h * 6;
  const x = c * (1 - Math.abs((h6 % 2) - 1));
  let r1 = 0;
  let g1 = 0;
  let b1 = 0;

  if (h6 < 1) {
    r1 = c;
    g1 = x;
  } else if (h6 < 2) {
    r1 = x;
    g1 = c;
  } else if (h6 < 3) {
    g1 = c;
    b1 = x;
  } else if (h6 < 4) {
    g1 = x;
    b1 = c;
  } else if (h6 < 5) {
    r1 = x;
    b1 = c;
  } else {
    r1 = c;
    b1 = x;
  }

  const m = l - c * 0.5;
  return [
    Math.round((r1 + m) * 255),
    Math.round((g1 + m) * 255),
    Math.round((b1 + m) * 255)
  ];
}

function colorizeValue(
  re: number,
  im: number,
  bgStyle: 'phase' | 'logabs'
): [number, number, number] {
  if (!Number.isFinite(re) || !Number.isFinite(im)) {
    return [246, 246, 248];
  }
  const r = Math.hypot(re, im);
  if (!Number.isFinite(r) || r > 1e6) {
    return [252, 252, 254];
  }
  if (r < 1e-12) {
    return [14, 18, 26];
  }

  const lnR = Math.log(r);
  const log2R = lnR * INV_LN2;
  const frac = log2R - Math.floor(log2R);
  const dist = Math.min(frac, 1 - frac);

  if (bgStyle === 'logabs') {
    // 対数絶対値マップ（紺 → 青 → 青緑 → 黄 → 白）＋ log₂|f| 等高線
    const u = Math.max(0, Math.min(1, 0.5 + 0.48 * (2 / Math.PI) * Math.atan(0.55 * lnR)));
    const stops: readonly [number, number, number, number][] = [
      [0.0, 16, 21, 34],
      [0.28, 30, 78, 140],
      [0.55, 15, 118, 110],
      [0.8, 234, 179, 8],
      [1.0, 250, 250, 249]
    ];
    let rC = 250;
    let gC = 250;
    let bC = 249;
    for (let i = 0; i < stops.length - 1; i += 1) {
      const s0 = stops[i];
      const s1 = stops[i + 1];
      if (u >= s0[0] && u <= s1[0]) {
        const w = (u - s0[0]) / (s1[0] - s0[0]);
        rC = s0[1] + (s1[1] - s0[1]) * w;
        gC = s0[2] + (s1[2] - s0[2]) * w;
        bC = s0[3] + (s1[3] - s0[3]) * w;
        break;
      }
    }
    let shade = 0.92 + 0.1 * frac;
    if (dist < 0.055) {
      const edge = 1 - (0.055 - dist) / 0.055;
      shade *= 0.62 + 0.38 * edge;
    }
    return [
      Math.max(0, Math.min(255, Math.round(rC * shade))),
      Math.max(0, Math.min(255, Math.round(gC * shade))),
      Math.max(0, Math.min(255, Math.round(bC * shade)))
    ];
  }

  const theta = Math.atan2(im, re);
  const hNorm = (theta / (2 * Math.PI) + 1) % 1;
  let l = 0.5 + 0.38 * (2 / Math.PI) * Math.atan(0.45 * lnR);
  l *= 0.9 + 0.13 * frac;
  if (dist < 0.048) {
    const edge = 1 - (0.048 - dist) / 0.048;
    l *= 0.64 + 0.36 * edge;
  }
  const clampedL = Math.max(0.07, Math.min(0.95, l));
  return hslToRgb(hNorm, 0.84, clampedL);
}

/** ズーム範囲ごとの複素ゼータ格子をモジュールキャッシュ（再計算を防止） */
const ZETA_GRID_CACHE = new Map<string, CachedZetaGrid>();

function getOrComputeZetaGrid(
  cacheKey: string,
  size: number,
  sigmaMin: number,
  sigmaMax: number,
  tMin: number,
  tMax: number
): CachedZetaGrid {
  const existing = ZETA_GRID_CACHE.get(cacheKey);
  if (existing) return existing;

  const total = size * size;
  const re = new Float64Array(total);
  const im = new Float64Array(total);
  const regRe = new Float64Array(total);
  const regIm = new Float64Array(total);

  const dSigma = (sigmaMax - sigmaMin) / size;
  const dT = (tMax - tMin) / size;

  let idx = 0;
  for (let py = 0; py < size; py += 1) {
    const t = tMax - (py + 0.5) * dT;
    for (let px = 0; px < size; px += 1) {
      const sigma = sigmaMin + (px + 0.5) * dSigma;
      const ds = sigma - 1;
      const nearPole = ds * ds + t * t < 4e-4;
      const z = nearPole ? null : complexZeta(sigma, t);
      if (z) {
        re[idx] = z.re;
        im[idx] = z.im;
        regRe[idx] = ds * z.re - t * z.im;
        regIm[idx] = ds * z.im + t * z.re;
      } else {
        const zNear = complexZeta(sigma, t);
        if (zNear) {
          re[idx] = zNear.re;
          im[idx] = zNear.im;
        } else {
          re[idx] = Number.POSITIVE_INFINITY;
          im[idx] = Number.POSITIVE_INFINITY;
        }
        const g = evalRemovedPoleEM(sigma, t);
        if (g) {
          regRe[idx] = g.re;
          regIm[idx] = g.im;
        } else {
          regRe[idx] = Number.NaN;
          regIm[idx] = Number.NaN;
        }
      }
      idx += 1;
    }
  }

  const grid: CachedZetaGrid = { size, sigmaMin, sigmaMax, tMin, tMax, re, im, regRe, regIm };
  ZETA_GRID_CACHE.set(cacheKey, grid);
  return grid;
}

/* ============================================================================
 * 迂回経路構成（全目標点で極 s = 1 を絶対に通過しない幾何学的保証）
 * ============================================================================ */

interface DetourPathData {
  /** 経路に沿ったサンプル点（すべて極 s = 1 から厳密に離れている） */
  samples: Complex[];
  /** 目標点が極 s = 1 のため手前 ε で停止したかどうか */
  stoppedBeforePole: boolean;
  /** 経路上の極 s = 1 からの最小距離 */
  minDistToPole: number;
}

function buildDetourPath(
  targetSigma: number,
  targetT: number,
  side: DetourSide
): DetourPathData {
  const ds = targetSigma - 1;
  const d = Math.hypot(ds, targetT);
  const sign = side === 'upper' ? 1 : -1;

  // ケース A：目標点がちょうど極 s = 1（または極近傍）のとき
  // 経路は 1.5 → 1 + r₀ → (四分円) → 1 ± i r₀ → 1 ± i ε で極の手前で停止する
  if (d < POLE_EXACT_EPS) {
    const r0 = DETOUR_BASE_RADIUS;
    const samples: Complex[] = [];
    const nApproach = 26;
    for (let i = 0; i <= nApproach; i += 1) {
      const f = i / nApproach;
      samples.push({ re: START_SIGMA + f * (1 + r0 - START_SIGMA), im: 0 });
    }
    const nArc = 54;
    for (let i = 1; i <= nArc; i += 1) {
      const ang = (sign * Math.PI * 0.5 * i) / nArc;
      samples.push({ re: 1 + r0 * Math.cos(ang), im: r0 * Math.sin(ang) });
    }
    const nTail = 44;
    for (let i = 1; i <= nTail; i += 1) {
      const f = i / nTail;
      const y = sign * (r0 * (1 - f) + POLE_STOP_EPS * f);
      samples.push({ re: 1, im: y });
    }
    return {
      samples,
      stoppedBeforePole: true,
      minDistToPole: POLE_STOP_EPS
    };
  }

  // ケース B：目標点が実軸の右側 (targetSigma > 1, targetT === 0)
  // 実軸上の線分 1.5 → targetSigma は極の右側にとどまるため極を通らない
  if (Math.abs(targetT) < 1e-9 && targetSigma > 1) {
    const nSeg = 90;
    const samples: Complex[] = [];
    for (let i = 0; i <= nSeg; i += 1) {
      const f = i / nSeg;
      samples.push({ re: START_SIGMA + f * (targetSigma - START_SIGMA), im: 0 });
    }
    return {
      samples,
      stoppedBeforePole: false,
      minDistToPole: Math.min(START_SIGMA - 1, targetSigma - 1)
    };
  }

  // ケース C：一般の目標点 s ≠ 1
  // 1) 実軸アプローチ: 1.5 → 1 + r（r = min(0.28, d)）
  // 2) 中心 1・半径 r の円弧: 偏角 0 → φ（上側は反時計回り、下側は時計回り）
  // 3) 放射状線分: 1 + r e^{iφ} → 1 + d e^{iφ} = s_target
  // 全区間で |s - 1| >= r > 0 を厳密に満たす
  const r = Math.min(DETOUR_BASE_RADIUS, d);
  const rawTheta = Math.atan2(targetT, ds); // (-π, π]
  let phi: number;
  if (side === 'upper') {
    if (Math.abs(targetT) < 1e-9 && ds < 0) {
      phi = Math.PI;
    } else if (rawTheta > 0) {
      phi = rawTheta;
    } else {
      phi = rawTheta + 2 * Math.PI;
    }
  } else {
    if (Math.abs(targetT) < 1e-9 && ds < 0) {
      phi = -Math.PI;
    } else if (rawTheta < 0) {
      phi = rawTheta;
    } else {
      phi = rawTheta - 2 * Math.PI;
    }
  }

  const samples: Complex[] = [];
  const approachLen = Math.abs(START_SIGMA - (1 + r));
  const arcLen = r * Math.abs(phi);
  const radialLen = Math.max(0, d - r);
  const totalLen = Math.max(1e-9, approachLen + arcLen + radialLen);

  const nApproach = approachLen > 1e-9 ? Math.max(12, Math.round((approachLen / totalLen) * 140)) : 0;
  const nArc = arcLen > 1e-9 ? Math.max(36, Math.round((arcLen / totalLen) * 140)) : 0;
  const nRadial = radialLen > 1e-9 ? Math.max(24, Math.round((radialLen / totalLen) * 140)) : 0;

  samples.push({ re: START_SIGMA, im: 0 });

  for (let i = 1; i <= nApproach; i += 1) {
    const f = i / nApproach;
    samples.push({ re: START_SIGMA + f * (1 + r - START_SIGMA), im: 0 });
  }

  for (let i = 1; i <= nArc; i += 1) {
    const ang = (phi * i) / nArc;
    samples.push({ re: 1 + r * Math.cos(ang), im: r * Math.sin(ang) });
  }

  const exitRe = 1 + r * Math.cos(phi);
  const exitIm = r * Math.sin(phi);
  for (let i = 1; i <= nRadial; i += 1) {
    const f = i / nRadial;
    samples.push({
      re: exitRe + f * (targetSigma - exitRe),
      im: exitIm + f * (targetT - exitIm)
    });
  }

  return {
    samples,
    stoppedBeforePole: false,
    minDistToPole: r
  };
}

/* ============================================================================
 * 臨界線プロファイル（t ∈ [0, 35]）のモジュールメモ化
 * ============================================================================ */

interface CriticalSample {
  t: number;
  zeta: Complex | null;
  removed: Complex | null;
  absZeta: number | null;
  absRemoved: number | null;
}

let cachedCriticalProfile: CriticalSample[] | null = null;

function getCriticalProfile(): readonly CriticalSample[] {
  if (cachedCriticalProfile) return cachedCriticalProfile;

  const tGrid: number[] = [];
  const steps = 700;
  for (let i = 0; i <= steps; i += 1) {
    tGrid.push((35 * i) / steps);
  }
  // 最初の 5 零点付近を精密挿入して谷底 0 を丸めない
  const extraTs = [
    14.1347251417,
    21.0220396388,
    25.0108575801,
    30.4248761259,
    32.9350615877
  ];
  for (const et of extraTs) {
    tGrid.push(et);
  }
  tGrid.sort((a, b) => a - b);

  const out: CriticalSample[] = [];
  for (let i = 0; i < tGrid.length; i += 1) {
    if (i > 0 && Math.abs(tGrid[i] - tGrid[i - 1]) < 1e-7) continue;
    const t = tGrid[i];
    const z = complexZeta(0.5, t);
    const rem = evalRemovedPoleEM(0.5, t);
    if (!z && !rem) continue;
    out.push({
      t,
      zeta: z,
      removed: rem,
      absZeta: z ? Math.hypot(z.re, z.im) : null,
      absRemoved: rem ? Math.hypot(rem.re, rem.im) : null
    });
  }

  cachedCriticalProfile = out;
  return out;
}

/* ============================================================================
 * フォーマット・目盛り・SVG ヘルパー
 * ============================================================================ */

const SUPERSCRIPT_DIGITS: Record<string, string> = {
  '-': '⁻',
  '0': '⁰',
  '1': '¹',
  '2': '²',
  '3': '³',
  '4': '⁴',
  '5': '⁵',
  '6': '⁶',
  '7': '⁷',
  '8': '⁸',
  '9': '⁹'
};

function toSuperscript(n: number): string {
  return String(n)
    .split('')
    .map((ch) => SUPERSCRIPT_DIGITS[ch] ?? ch)
    .join('');
}

function formatNumber(v: number, digits = 5): string {
  if (!Number.isFinite(v)) return '—';
  const av = Math.abs(v);
  if (av === 0) return (0).toFixed(digits);
  const sign = v < 0 ? '−' : '';
  if (av >= 1e5 || (av > 0 && av < 1e-4)) {
    const exp = Math.floor(Math.log10(av));
    const mant = (av / Math.pow(10, exp)).toFixed(2);
    return `${sign}${mant} × 10${toSuperscript(exp)}`;
  }
  return `${sign}${av.toFixed(digits)}`;
}

function formatComplex(c: Complex | null, digits = 5): string {
  if (!c || !Number.isFinite(c.re) || !Number.isFinite(c.im)) return '—';
  const reVal = Math.abs(c.re) < 5e-13 ? 0 : c.re;
  const imVal = Math.abs(c.im) < 5e-13 ? 0 : c.im;
  const reStr = formatNumber(reVal, digits);
  const op = imVal < 0 ? ' − ' : ' + ';
  const imStr = formatNumber(Math.abs(imVal), digits);
  return `${reStr}${op}${imStr}i`;
}

function formatDiff(v: number | null): string {
  if (v === null || !Number.isFinite(v)) return '—';
  if (v === 0) return '0（倍精度で一致）';
  if (v < 1e-4) {
    const exp = Math.floor(Math.log10(v));
    const mant = (v / Math.pow(10, exp)).toFixed(2);
    return `${mant} × 10${toSuperscript(exp)}`;
  }
  return v.toFixed(6);
}

function formatArg(c: Complex | null): string {
  if (!c) return '—';
  const r = Math.hypot(c.re, c.im);
  if (r < 1e-9) return '未定義扱い（|w| < 10⁻⁹；零点そのものでは偏角は定義不可）';
  const rad = Math.atan2(c.im, c.re);
  const deg = (rad * 180) / Math.PI;
  const rs = rad < 0 ? '−' : '';
  const ds = deg < 0 ? '−' : '';
  return `${rs}${Math.abs(rad).toFixed(3)} rad（${ds}${Math.abs(deg).toFixed(1)}°）`;
}

function formatAxisTick(v: number): string {
  if (Math.abs(v) < 1e-9) return '0';
  const sign = v < 0 ? '−' : '';
  const av = Math.abs(v);
  if (Math.abs(av - Math.round(av)) < 1e-6) return `${sign}${Math.round(av)}`;
  if (Math.abs(av * 10 - Math.round(av * 10)) < 1e-5) return `${sign}${av.toFixed(1)}`;
  return `${sign}${av.toFixed(2)}`;
}

function niceTicks(minVal: number, maxVal: number, targetCount: number): number[] {
  const span = maxVal - minVal;
  if (span <= 0 || !Number.isFinite(span)) return [0];
  const roughStep = span / Math.max(2, targetCount - 1);
  const mag = Math.pow(10, Math.floor(Math.log10(roughStep)));
  const norm = roughStep / mag;
  let step: number;
  if (norm <= 1.2) step = 1 * mag;
  else if (norm <= 2.2) step = 2 * mag;
  else if (norm <= 3.5) step = 2.5 * mag;
  else if (norm <= 7) step = 5 * mag;
  else step = 10 * mag;

  const start = Math.ceil(minVal / step - 1e-9) * step;
  const ticks: number[] = [];
  for (let v = start; v <= maxVal + step * 1e-6; v += step) {
    const rounded = Math.abs(v) < step * 1e-6 ? 0 : Number(v.toFixed(6));
    ticks.push(rounded);
  }
  return ticks;
}

function buildSvgPolyline(
  pts: readonly Point2D[],
  mapX: (x: number) => number,
  mapY: (y: number) => number
): string {
  if (pts.length === 0) return '';
  const cmds: string[] = [];
  let penDown = false;
  for (let i = 0; i < pts.length; i += 1) {
    const p = pts[i];
    if (!Number.isFinite(p.x) || !Number.isFinite(p.y)) {
      penDown = false;
      continue;
    }
    const sx = mapX(p.x);
    const sy = mapY(p.y);
    if (!Number.isFinite(sx) || !Number.isFinite(sy)) {
      penDown = false;
      continue;
    }
    cmds.push(`${penDown ? 'L' : 'M'} ${sx.toFixed(1)} ${sy.toFixed(1)}`);
    penDown = true;
  }
  return cmds.join(' ');
}

function useCompactSvg(containerRef: RefObject<HTMLElement>): boolean {
  const [compact, setCompact] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 500 : false
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = (width: number) => {
      if (width > 0) setCompact(width < 460);
    };
    update(el.getBoundingClientRect().width);

    if (typeof ResizeObserver === 'undefined') {
      const onResize = () => update(el.getBoundingClientRect().width);
      window.addEventListener('resize', onResize);
      return () => window.removeEventListener('resize', onResize);
    }

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        update(entry.contentRect.width);
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [containerRef]);

  return compact;
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

/* ============================================================================
 * メインコンポーネント
 * ============================================================================ */

export function ZetaContinuationFigure() {
  const uid = useId();
  const rootRef = useRef<HTMLElement>(null);
  const isCompact = useCompactSvg(rootRef);

  // 共通モード・表示切替トグル
  const [mode, setMode] = useState<ViewMode>('detour');
  const [displayFunc, setDisplayFunc] = useState<DisplayFunc>('zeta');
  const [bgStyle, setBgStyle] = useState<BgStyle>('phase');
  const [showCompare, setShowCompare] = useState<boolean>(true);

  // モード 1：特異点迂回パス
  const [targetSigma, setTargetSigma] = useState<number>(0.5);
  const [targetT, setTargetT] = useState<number>(0);
  const [detourSide, setDetourSide] = useState<DetourSide>('upper');
  const [detourZoom, setDetourZoom] = useState<DetourZoomId>('near');
  const [pathProgress, setPathProgress] = useState<number>(1);
  const detourCanvasRef = useRef<HTMLCanvasElement>(null);
  const detourSvgRef = useRef<SVGSVGElement>(null);
  const detourDraggingRef = useRef<boolean>(false);

  // モード 2：小円板の鎖
  const [chainStep, setChainStep] = useState<number>(4);
  const [chainVis, setChainVis] = useState<ChainVisibility>('both');
  const chainCanvasRef = useRef<HTMLCanvasElement>(null);

  // モード 3：臨界線プロファイル
  const [critT, setCritT] = useState<number>(14.1347251417);
  const critSvgRef = useRef<SVGSVGElement>(null);
  const critDraggingRef = useRef<boolean>(false);

  // 目標点の t に合わせて自動ズーム拡張
  const ensureZoomFitsT = useCallback((tVal: number) => {
    const absT = Math.abs(tVal);
    setDetourZoom((prev) => {
      if (absT > 15.8) return 'wide';
      if (absT > 2.4 && prev === 'near') return 'mid';
      return prev;
    });
  }, []);

  const applyDetourTarget = useCallback(
    (sigma: number, t: number, preferredZoom?: DetourZoomId) => {
      const sClamped = clamp(sigma, SIGMA_MIN, SIGMA_MAX);
      const tClamped = clamp(t, T_MIN, T_MAX);
      setTargetSigma(sClamped);
      setTargetT(tClamped);
      setPathProgress(1);
      if (preferredZoom) {
        setDetourZoom(preferredZoom);
      } else {
        ensureZoomFitsT(tClamped);
      }
    },
    [ensureZoomFitsT]
  );

  /* --------------------------------------------------------------------------
   * モード 1：座標系・背景キャンバス・経路と軌跡計算
   * -------------------------------------------------------------------------- */
  const detourTLimit = useMemo(() => {
    return DETOUR_ZOOMS.find((z) => z.id === detourZoom)?.tLimit ?? 2.5;
  }, [detourZoom]);

  const detourDims = useMemo(
    () =>
      isCompact
        ? { W: 320, H: 280, padL: 46, padR: 14, padT: 24, padB: 42, tickFs: 11, labelFs: 11.5 }
        : { W: 440, H: 360, padL: 54, padR: 18, padT: 26, padB: 44, tickFs: 11.5, labelFs: 12 },
    [isCompact]
  );

  const detourPlotW = detourDims.W - detourDims.padL - detourDims.padR;
  const detourPlotH = detourDims.H - detourDims.padT - detourDims.padB;
  const detourSigmaMin = 0;
  const detourSigmaMax = 1.65;

  const detourMapX = useCallback(
    (s: number) =>
      detourDims.padL + ((s - detourSigmaMin) / (detourSigmaMax - detourSigmaMin)) * detourPlotW,
    [detourDims.padL, detourPlotW]
  );
  const detourMapY = useCallback(
    (t: number) =>
      detourDims.padT + ((detourTLimit - t) / (2 * detourTLimit)) * detourPlotH,
    [detourDims.padT, detourPlotH, detourTLimit]
  );

  // モード 1 の背景色相/明度マップ描画（格子はズーム単位でメモ化）
  useEffect(() => {
    if (mode !== 'detour' || bgStyle === 'none') return;
    const canvas = detourCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rafId = window.requestAnimationFrame(() => {
      const size = 128;
      if (canvas.width !== size || canvas.height !== size) {
        canvas.width = size;
        canvas.height = size;
      }
      const grid = getOrComputeZetaGrid(
        `detour-${detourZoom}`,
        size,
        detourSigmaMin,
        detourSigmaMax,
        -detourTLimit,
        detourTLimit
      );
      const imageData = ctx.createImageData(size, size);
      const data = imageData.data;
      const srcRe = displayFunc === 'zeta' ? grid.re : grid.regRe;
      const srcIm = displayFunc === 'zeta' ? grid.im : grid.regIm;

      let offset = 0;
      for (let i = 0; i < size * size; i += 1) {
        const [r, g, b] = colorizeValue(srcRe[i], srcIm[i], bgStyle);
        data[offset] = r;
        data[offset + 1] = g;
        data[offset + 2] = b;
        data[offset + 3] = 255;
        offset += 4;
      }
      ctx.putImageData(imageData, 0, 0);
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [mode, bgStyle, detourZoom, detourTLimit, displayFunc]);

  // モード 1：ポインタ操作で観察点設定（背景オン/オフどちらでも動作するよう SVG 基準で変換）
  const updateDetourFromPointer = useCallback(
    (clientX: number, clientY: number) => {
      const svg = detourSvgRef.current;
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const viewX = ((clientX - rect.left) / rect.width) * detourDims.W;
      const viewY = ((clientY - rect.top) / rect.height) * detourDims.H;
      const u = clamp((viewX - detourDims.padL) / detourPlotW, 0, 1);
      const v = clamp((viewY - detourDims.padT) / detourPlotH, 0, 1);
      const rawS = detourSigmaMin + u * (detourSigmaMax - detourSigmaMin);
      const rawT = detourTLimit - v * (2 * detourTLimit);
      const sRounded = clamp(Math.round(rawS * 100) / 100, SIGMA_MIN, SIGMA_MAX);
      const tStep = detourTLimit <= 3 ? 0.05 : 0.1;
      const tRounded = clamp(Math.round(rawT / tStep) * tStep, T_MIN, T_MAX);
      setTargetSigma(sRounded);
      setTargetT(Number(tRounded.toFixed(4)));
      setPathProgress(1);
    },
    [detourDims.W, detourDims.H, detourDims.padL, detourDims.padT, detourPlotW, detourPlotH, detourTLimit]
  );

  const handleDetourPointerDown = useCallback(
    (e: ReactPointerEvent<SVGSVGElement>) => {
      detourDraggingRef.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      updateDetourFromPointer(e.clientX, e.clientY);
    },
    [updateDetourFromPointer]
  );

  const handleDetourPointerMove = useCallback(
    (e: ReactPointerEvent<SVGSVGElement>) => {
      if (!detourDraggingRef.current) return;
      updateDetourFromPointer(e.clientX, e.clientY);
    },
    [updateDetourFromPointer]
  );

  const handleDetourPointerUp = useCallback((e: ReactPointerEvent<SVGSVGElement>) => {
    detourDraggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  }, []);

  // モード 1：経路と軌跡のメモ化計算
  const detourPathData = useMemo(
    () => buildDetourPath(targetSigma, targetT, detourSide),
    [targetSigma, targetT, detourSide]
  );

  const detourActiveIndex = useMemo(() => {
    const last = detourPathData.samples.length - 1;
    return clamp(Math.round(pathProgress * last), 0, last);
  }, [detourPathData.samples.length, pathProgress]);

  const detourCurrentPoint = useMemo(
    () => detourPathData.samples[detourActiveIndex] ?? { re: START_SIGMA, im: 0 },
    [detourPathData.samples, detourActiveIndex]
  );

  const detourAtStopEnd =
    detourPathData.stoppedBeforePole &&
    detourActiveIndex === detourPathData.samples.length - 1;

  const isTargetOutOfZoom = Math.abs(targetT) > detourTLimit + 1e-9;

  const detourEval = useMemo(
    () => evaluatePoint(detourCurrentPoint.re, detourCurrentPoint.im),
    [detourCurrentPoint.re, detourCurrentPoint.im]
  );

  // 経路に沿った複素値軌跡（全有限サンプルから等倍フィット、極限点 1 + 0i は軌跡へ混ぜない）
  const detourTrajectory = useMemo(() => {
    const values: (Complex | null)[] = detourPathData.samples.map((pt) => {
      if (displayFunc === 'zeta') {
        if (Math.hypot(pt.re - 1, pt.im) < POLE_EXACT_EPS) return null;
        return complexZeta(pt.re, pt.im);
      }
      return evalRemovedPoleEM(pt.re, pt.im);
    });

    const activeVal =
      displayFunc === 'zeta' ? detourEval.emZeta : detourEval.emRemoved;

    // 1:1 自動フィット（選べる範囲の全有限サンプルと現在点を必ず含む）
    let minX = 0;
    let maxX = 0;
    let minY = 0;
    let maxY = 0;
    let hasFinite = false;
    const includePoint = (x: number, y: number) => {
      if (!Number.isFinite(x) || !Number.isFinite(y)) return;
      hasFinite = true;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    };

    for (const v of values) {
      if (v) includePoint(v.re, v.im);
    }
    if (activeVal) {
      includePoint(activeVal.re, activeVal.im);
    }
    if (displayFunc === 'removed' && detourPathData.stoppedBeforePole) {
      includePoint(1, 0);
    }
    if (!hasFinite) {
      minX = -3;
      maxX = 3;
      minY = -3;
      maxY = 3;
    }

    const cx = 0.5 * (minX + maxX);
    const cy = 0.5 * (minY + maxY);
    const span = Math.max(maxX - minX, maxY - minY, 1.4) * 1.24;

    const trajDims = isCompact
      ? { W: 320, H: 280, padL: 48, padR: 14, padT: 22, padB: 42, tickFs: 11, labelFs: 11.5 }
      : { W: 380, H: 360, padL: 52, padR: 18, padT: 24, padB: 44, tickFs: 11.5, labelFs: 12 };

    const pW = trajDims.W - trajDims.padL - trajDims.padR;
    const pH = trajDims.H - trajDims.padT - trajDims.padB;
    const scale = Math.min(pW, pH) / span;
    const worldHalfX = pW / (2 * scale);
    const worldHalfY = pH / (2 * scale);
    const vMinX = cx - worldHalfX;
    const vMaxX = cx + worldHalfX;
    const vMinY = cy - worldHalfY;
    const vMaxY = cy + worldHalfY;

    const mapX = (x: number) => trajDims.padL + (x - vMinX) * scale;
    const mapY = (y: number) => trajDims.padT + (vMaxY - y) * scale;

    const allPts: Point2D[] = values.map((v) =>
      v && Number.isFinite(v.re) && Number.isFinite(v.im)
        ? { x: v.re, y: v.im }
        : { x: Number.NaN, y: Number.NaN }
    );
    const reachedPts = allPts.slice(0, detourActiveIndex + 1);

    const xTicks = niceTicks(vMinX, vMaxX, isCompact ? 4 : 5);
    const yTicks = niceTicks(vMinY, vMaxY, isCompact ? 4 : 5);

    return {
      dims: trajDims,
      plotW: pW,
      plotH: pH,
      mapX,
      mapY,
      fullPath: buildSvgPolyline(allPts, mapX, mapY),
      reachedPath: buildSvgPolyline(reachedPts, mapX, mapY),
      startVal: values[0] ?? null,
      activeVal,
      xTicks,
      yTicks
    };
  }, [detourPathData, displayFunc, detourEval, detourActiveIndex, isCompact]);

  // 表示範囲内の η 商可除不定点（s = 1 + 2πik/log 2, k ≠ 0）
  const visibleEtaIndetPoints = useMemo(() => {
    const list: { k: number; t: number }[] = [];
    for (let k = -3; k <= 3; k += 1) {
      if (k === 0) continue;
      const tVal = k * TWO_PI_OVER_LN2;
      if (Math.abs(tVal) <= detourTLimit - 0.15) {
        list.push({ k, t: tVal });
      }
    }
    return list;
  }, [detourTLimit]);

  /* --------------------------------------------------------------------------
   * モード 2：小円板の鎖（厳密 1:1 スケール拡大図）
   * -------------------------------------------------------------------------- */
  const chainDims = useMemo(() => {
    if (isCompact) {
      const plotSize = 246;
      const padL = 44;
      const padR = 16;
      const padT = 22;
      const padB = 40;
      return {
        W: padL + plotSize + padR,
        H: padT + plotSize + padB,
        padL,
        padR,
        padT,
        padB,
        plotSize,
        tickFs: 11,
        labelFs: 11.5
      };
    }
    const plotSize = 336;
    const padL = 52;
    const padR = 20;
    const padT = 24;
    const padB = 44;
    return {
      W: padL + plotSize + padR,
      H: padT + plotSize + padB,
      padL,
      padR,
      padT,
      padB,
      plotSize,
      tickFs: 11.5,
      labelFs: 12
    };
  }, [isCompact]);

  const chainScale = chainDims.plotSize / (CHAIN_SIGMA_MAX - CHAIN_SIGMA_MIN);
  const chainMapX = useCallback(
    (s: number) => chainDims.padL + (s - CHAIN_SIGMA_MIN) * chainScale,
    [chainDims.padL, chainScale]
  );
  const chainMapY = useCallback(
    (t: number) => chainDims.padT + (CHAIN_T_MAX - t) * chainScale,
    [chainDims.padT, chainScale]
  );

  // モード 2 の背景色相/明度マップ描画
  useEffect(() => {
    if (mode !== 'chain' || bgStyle === 'none') return;
    const canvas = chainCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rafId = window.requestAnimationFrame(() => {
      const size = 128;
      if (canvas.width !== size || canvas.height !== size) {
        canvas.width = size;
        canvas.height = size;
      }
      const grid = getOrComputeZetaGrid(
        'chain-zoom',
        size,
        CHAIN_SIGMA_MIN,
        CHAIN_SIGMA_MAX,
        CHAIN_T_MIN,
        CHAIN_T_MAX
      );
      const imageData = ctx.createImageData(size, size);
      const data = imageData.data;
      const srcRe = displayFunc === 'zeta' ? grid.re : grid.regRe;
      const srcIm = displayFunc === 'zeta' ? grid.im : grid.regIm;

      let offset = 0;
      for (let i = 0; i < size * size; i += 1) {
        const [r, g, b] = colorizeValue(srcRe[i], srcIm[i], bgStyle);
        data[offset] = r;
        data[offset + 1] = g;
        data[offset + 2] = b;
        data[offset + 3] = 255;
        offset += 4;
      }
      ctx.putImageData(imageData, 0, 0);
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [mode, bgStyle, displayFunc]);

  const chainActiveUpper = CHAIN_UPPER_DISKS[chainStep];
  const chainActiveLower = CHAIN_LOWER_DISKS[chainStep];

  const chainUpperEval = useMemo(
    () => evaluatePoint(chainActiveUpper.re, chainActiveUpper.im),
    [chainActiveUpper.re, chainActiveUpper.im]
  );
  const chainLowerEval = useMemo(
    () => evaluatePoint(chainActiveLower.re, chainActiveLower.im),
    [chainActiveLower.re, chainActiveLower.im]
  );
  const chainEndEval = useMemo(() => evaluatePoint(0.5, 0), []);

  /* --------------------------------------------------------------------------
   * モード 3：臨界線プロファイル（t ∈ [0, 35]）
   * -------------------------------------------------------------------------- */
  const criticalProfile = useMemo(() => getCriticalProfile(), []);
  const criticalEval = useMemo(() => evaluatePoint(0.5, critT), [critT]);

  const criticalZeroEvals = useMemo(
    () =>
      CRITICAL_ZEROS.map((z) => ({
        ...z,
        evalRes: evaluatePoint(0.5, z.t)
      })),
    []
  );

  const critLeftDims = useMemo(
    () =>
      isCompact
        ? { W: 320, H: 248, padL: 44, padR: 14, padT: 26, padB: 40, tickFs: 11, labelFs: 11.5 }
        : { W: 440, H: 310, padL: 52, padR: 18, padT: 28, padB: 44, tickFs: 11.5, labelFs: 12 },
    [isCompact]
  );
  const critLeftPlotW = critLeftDims.W - critLeftDims.padL - critLeftDims.padR;
  const critLeftPlotH = critLeftDims.H - critLeftDims.padT - critLeftDims.padB;

  const critLeftChart = useMemo(() => {
    let maxY = 1;
    for (const s of criticalProfile) {
      const v = displayFunc === 'zeta' ? s.absZeta : s.absRemoved;
      if (v !== null && Number.isFinite(v) && v > maxY) maxY = v;
    }
    const yMax = Math.ceil((maxY * 1.12) / (displayFunc === 'zeta' ? 1 : 20)) * (displayFunc === 'zeta' ? 1 : 20);
    const mapX = (t: number) => critLeftDims.padL + (t / 35) * critLeftPlotW;
    const mapY = (y: number) => critLeftDims.padT + (1 - y / yMax) * critLeftPlotH;
    const pts: Point2D[] = criticalProfile.map((s) => {
      const v = displayFunc === 'zeta' ? s.absZeta : s.absRemoved;
      return v !== null && Number.isFinite(v)
        ? { x: s.t, y: v }
        : { x: s.t, y: Number.NaN };
    });
    const xTicks = isCompact ? [0, 10, 20, 30] : [0, 5, 10, 15, 20, 25, 30, 35];
    const yTicks = niceTicks(0, yMax, isCompact ? 4 : 5);
    return {
      yMax,
      mapX,
      mapY,
      curvePath: buildSvgPolyline(pts, mapX, mapY),
      xTicks,
      yTicks
    };
  }, [criticalProfile, displayFunc, critLeftDims.padL, critLeftDims.padT, critLeftPlotW, critLeftPlotH, isCompact]);

  const updateCritTFromPointer = useCallback(
    (clientX: number) => {
      const svg = critSvgRef.current;
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      if (rect.width <= 0) return;
      const viewX = ((clientX - rect.left) / rect.width) * critLeftDims.W;
      const frac = clamp((viewX - critLeftDims.padL) / critLeftPlotW, 0, 1);
      const tVal = Math.round(frac * 35 * 20) / 20;
      setCritT(clamp(tVal, 0, 35));
    },
    [critLeftDims.W, critLeftDims.padL, critLeftPlotW]
  );

  const handleCritPointerDown = useCallback(
    (e: ReactPointerEvent<SVGSVGElement>) => {
      critDraggingRef.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      updateCritTFromPointer(e.clientX);
    },
    [updateCritTFromPointer]
  );

  const handleCritPointerMove = useCallback(
    (e: ReactPointerEvent<SVGSVGElement>) => {
      if (!critDraggingRef.current) return;
      updateCritTFromPointer(e.clientX);
    },
    [updateCritTFromPointer]
  );

  const handleCritPointerUp = useCallback((e: ReactPointerEvent<SVGSVGElement>) => {
    critDraggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  }, []);

  // モード 3 右パネル：複素値軌跡
  const critRightChart = useMemo(() => {
    const dims = isCompact
      ? { W: 320, H: 256, padL: 46, padR: 14, padT: 22, padB: 40, tickFs: 11, labelFs: 11.5 }
      : { W: 380, H: 310, padL: 52, padR: 18, padT: 24, padB: 44, tickFs: 11.5, labelFs: 12 };
    const pW = dims.W - dims.padL - dims.padR;
    const pH = dims.H - dims.padT - dims.padB;

    const allPts: Point2D[] = [];
    const upToTPts: Point2D[] = [];
    const recentPts: Point2D[] = [];
    let minX = 0;
    let maxX = 0;
    let minY = 0;
    let maxY = 0;
    const recentStart = Math.max(0, critT - 5);

    for (const s of criticalProfile) {
      const c = displayFunc === 'zeta' ? s.zeta : s.removed;
      if (!c || !Number.isFinite(c.re) || !Number.isFinite(c.im)) {
        const gap = { x: Number.NaN, y: Number.NaN };
        allPts.push(gap);
        if (s.t <= critT + 1e-6) upToTPts.push(gap);
        if (s.t >= recentStart && s.t <= critT + 1e-6) recentPts.push(gap);
        continue;
      }
      const pt = { x: c.re, y: c.im };
      allPts.push(pt);
      if (s.t <= critT + 1e-6) {
        upToTPts.push(pt);
      }
      if (s.t >= recentStart && s.t <= critT + 1e-6) {
        recentPts.push(pt);
      }
      if (pt.x < minX) minX = pt.x;
      if (pt.x > maxX) maxX = pt.x;
      if (pt.y < minY) minY = pt.y;
      if (pt.y > maxY) maxY = pt.y;
    }

    const activeVal =
      displayFunc === 'zeta' ? criticalEval.emZeta : criticalEval.emRemoved;
    if (activeVal && Number.isFinite(activeVal.re) && Number.isFinite(activeVal.im)) {
      upToTPts.push({ x: activeVal.re, y: activeVal.im });
      recentPts.push({ x: activeVal.re, y: activeVal.im });
    }

    const cx = 0.5 * (minX + maxX);
    const cy = 0.5 * (minY + maxY);
    const span = Math.max(maxX - minX, maxY - minY, 2) * 1.16;
    const scale = Math.min(pW, pH) / span;
    const halfX = pW / (2 * scale);
    const halfY = pH / (2 * scale);
    const vMinX = cx - halfX;
    const vMaxX = cx + halfX;
    const vMinY = cy - halfY;
    const vMaxY = cy + halfY;

    const mapX = (x: number) => dims.padL + (x - vMinX) * scale;
    const mapY = (y: number) => dims.padT + (vMaxY - y) * scale;

    return {
      dims,
      plotW: pW,
      plotH: pH,
      mapX,
      mapY,
      allPath: buildSvgPolyline(allPts, mapX, mapY),
      upToPath: buildSvgPolyline(upToTPts, mapX, mapY),
      recentPath: buildSvgPolyline(recentPts, mapX, mapY),
      activeVal,
      xTicks: niceTicks(vMinX, vMaxX, isCompact ? 4 : 5),
      yTicks: niceTicks(vMinY, vMaxY, isCompact ? 4 : 5)
    };
  }, [criticalProfile, critT, displayFunc, criticalEval, isCompact]);

  /* --------------------------------------------------------------------------
   * ステータスバッジと共通比較パネルの描画データ
   * -------------------------------------------------------------------------- */
  const statusBadge = useMemo(() => {
    if (mode === 'detour') {
      if (detourEval.isPole) {
        return {
          tone: 'is-warn',
          text:
            displayFunc === 'zeta'
              ? 's = 1：1 位の極（ζ(1) は未定義・発散）'
              : 's = 1：除去可能特異点 (s − 1)ζ(s) → 1'
        };
      }
      if (detourAtStopEnd) {
        return {
          tone: 'is-warn',
          text:
            displayFunc === 'zeta'
              ? '目標 s = 1（極）の手前 0.02 で停止：実測点 γ(1) の有限値を表示中（ζ(1) は未定義）'
              : '目標 s = 1（極）の手前 0.02 で停止：実測点 γ(1) を表示中（s = 1 での延長値は 1）'
        };
      }
      if (detourEval.etaUnavailableReason === 'removable') {
        return {
          tone: 'is-amber',
          text: '分母 |1 − 2¹⁻ˢ| < 10⁻⁵：η 商の除算を保留・ζ(s) は正則（EM 評価のみ）'
        };
      }
      if (Math.abs(detourCurrentPoint.re - 1) < 1e-6) {
        return { tone: 'is-info', text: 'Re(s) = 1：収束境界線上（s ≠ 1 は正則）' };
      }
      if (Math.abs(detourCurrentPoint.re - 0.5) < 1e-6) {
        return { tone: 'is-info', text: 'Re(s) = 1/2：臨界線上（一意的解析接続）' };
      }
      if (detourCurrentPoint.re > 1) {
        return { tone: 'is-ok', text: 'Re(s) > 1：ディリクレ級数収束域' };
      }
      return {
        tone: 'is-info',
        text: '0 < Re(s) < 1：臨界帯内部'
      };
    }

    if (mode === 'chain') {
      return {
        tone: chainStep === 4 ? 'is-ok' : 'is-info',
        text:
          chainStep === 4
            ? 'ステップ 4/4：上下の円板鎖が臨界線上の点 s = 0.5 で合流'
            : `ステップ ${chainStep}/4：全円板 r < min(σ, |c − 1|) で Ω₊ 内に保持`
      };
    }

    const nearZero = CRITICAL_ZEROS.find((z) => Math.abs(critT - z.t) < 0.03);
    if (nearZero) {
      return {
        tone: 'is-ok',
        text: `第 ${nearZero.index} 非自明零点付近（t ≈ ${nearZero.t.toFixed(4)}）：原点近傍を観測中`
      };
    }
    return {
      tone: 'is-info',
      text: `臨界線上の点 s = 0.5 + ${critT.toFixed(2)}i を観測中`
    };
  }, [mode, detourEval, detourAtStopEnd, displayFunc, detourCurrentPoint, chainStep, critT]);

  const chainCompareTarget = useMemo(() => {
    if (chainStep === 0) {
      return {
        evalObj: chainUpperEval,
        desc: '出発円板の中心 D₀（s = 1.50）'
      };
    }
    if (chainStep === 4) {
      return {
        evalObj: chainEndEval,
        desc: '合流終点 D₄（s = 0.50）'
      };
    }
    if (chainVis === 'lower') {
      return {
        evalObj: chainLowerEval,
        desc: `現在ステップ下側中心 ${chainActiveLower.label}（${chainActiveLower.re.toFixed(2)} − ${Math.abs(chainActiveLower.im).toFixed(2)}i）`
      };
    }
    if (chainVis === 'upper') {
      return {
        evalObj: chainUpperEval,
        desc: `現在ステップ上側中心 ${chainActiveUpper.label}（${chainActiveUpper.re.toFixed(2)} + ${chainActiveUpper.im.toFixed(2)}i）`
      };
    }
    return {
      evalObj: chainUpperEval,
      desc: `現在ステップ上側中心 ${chainActiveUpper.label}（${chainActiveUpper.re.toFixed(2)} + ${chainActiveUpper.im.toFixed(2)}i；下側中心は共役）`
    };
  }, [chainStep, chainVis, chainUpperEval, chainLowerEval, chainEndEval, chainActiveUpper, chainActiveLower]);

  const activeCompareEval = useMemo(() => {
    if (mode === 'detour') return detourEval;
    if (mode === 'chain') return chainCompareTarget.evalObj;
    return criticalEval;
  }, [mode, detourEval, chainCompareTarget.evalObj, criticalEval]);

  /* --------------------------------------------------------------------------
   * SVG クリップ ID と軸目盛り
   * -------------------------------------------------------------------------- */
  const detourClipId = `${uid}-detour-clip`;
  const trajClipId = `${uid}-traj-clip`;
  const chainClipId = `${uid}-chain-clip`;
  const critLeftClipId = `${uid}-crit-left-clip`;
  const critRightClipId = `${uid}-crit-right-clip`;

  const detourXTicks = [0, 0.5, 1, 1.5];
  const detourYTicks = useMemo(() => {
    if (detourTLimit <= 3) return [-2, -1, 0, 1, 2];
    if (detourTLimit <= 16) return isCompact ? [-15, -7.5, 0, 7.5, 15] : [-15, -10, -5, 0, 5, 10, 15];
    return isCompact ? [-30, -15, 0, 15, 30] : [-30, -20, -10, 0, 10, 20, 30];
  }, [detourTLimit, isCompact]);

  const detourPathSvg = useMemo(
    () =>
      buildSvgPolyline(
        detourPathData.samples.map((p) => ({ x: p.re, y: p.im })),
        detourMapX,
        detourMapY
      ),
    [detourPathData.samples, detourMapX, detourMapY]
  );

  const detourReachedSvg = useMemo(
    () =>
      buildSvgPolyline(
        detourPathData.samples.slice(0, detourActiveIndex + 1).map((p) => ({ x: p.re, y: p.im })),
        detourMapX,
        detourMapY
      ),
    [detourPathData.samples, detourActiveIndex, detourMapX, detourMapY]
  );

  const detourPointLabelText = useMemo(
    () =>
      `s = ${detourCurrentPoint.re.toFixed(2)}${detourCurrentPoint.im < 0 ? '−' : '+'}${Math.abs(
        detourCurrentPoint.im
      ).toFixed(2)}i`,
    [detourCurrentPoint]
  );

  // モード 1：現在点ラベルの位置（長い座標でも枠からはみ出さないように文字列幅を考慮して配置）
  const detourPointLabelPos = useMemo(() => {
    const px = detourMapX(detourCurrentPoint.re);
    const py = detourMapY(detourCurrentPoint.im);
    const estWidth = Math.ceil(detourPointLabelText.length * detourDims.tickFs * 0.68) + 8;
    const minX = detourDims.padL + 6;
    const maxX = detourDims.padL + detourPlotW - 6;
    const rightSpace = maxX - (px + 10);
    const leftSpace = px - 10 - minX;
    const placeLeft =
      rightSpace >= estWidth
        ? false
        : leftSpace >= estWidth
          ? true
          : leftSpace > rightSpace;
    const placeBelow = py < detourDims.padT + 30;
    const lx = placeLeft
      ? clamp(px - 10, Math.min(maxX, minX + estWidth), maxX)
      : clamp(px + 10, minX, Math.max(minX, maxX - estWidth));
    const ly = clamp(
      placeBelow ? py + 18 : py - 10,
      detourDims.padT + 14,
      detourDims.padT + detourPlotH - 8
    );
    return { lx, ly, anchor: placeLeft ? ('end' as const) : ('start' as const) };
  }, [
    detourCurrentPoint,
    detourPointLabelText,
    detourMapX,
    detourMapY,
    detourDims.padL,
    detourDims.padT,
    detourDims.tickFs,
    detourPlotW,
    detourPlotH
  ]);

  const renderCompareBox = (evalObj: PointEvaluation, targetDesc: string) => {
    if (!showCompare) return null;
    const isRem = displayFunc === 'removed';
    const emVal = isRem ? evalObj.emRemoved : evalObj.emZeta;
    const etaVal = isRem ? evalObj.etaRemoved : evalObj.etaZeta;
    const diffVal = isRem ? evalObj.diffRemoved : evalObj.diffZeta;

    return (
      <div className="zcf-compare-box" role="region" aria-label="2通りの表示の独立数値比較">
        <h5 className="zcf-compare-title">
          2通りの解析接続表示の独立比較（{targetDesc}）
        </h5>
        <p className="zcf-compare-note">
          積分表示{' '}
          <MathInline tex="\frac{s}{s-1} - s\int_1^\infty \frac{\{x\}}{x^{s+1}}\,dx" />{' '}
          に対応する値は、同じ解析接続を<strong>オイラー＝マクローリン（EM）型</strong>で高精度評価した値（単純な積分の打ち切りではない）を用い、独立した交代ゼータ商{' '}
          <MathInline tex="\frac{\eta(s)}{1 - 2^{1-s}}" /> と数値比較しています。
          {isRem && (
            <>
              {' '}
              除去可能特異点版では正則部{' '}
              <MathInline tex="g(s) = \zeta(s) - \frac{1}{s-1}" /> を用いて{' '}
              <MathInline tex="(s - 1)\zeta(s) = 1 + (s - 1)g(s)" /> を評価しています。
            </>
          )}
        </p>

        <dl className="zcf-readout-list">
          <div className="zcf-readout-row">
            <dt className="zcf-readout-key">
              {isRem ? (
                <>
                  EM 評価による <MathInline tex="(s - 1)\zeta(s) = 1 + (s - 1)g(s)" />
                </>
              ) : (
                <>
                  EM 評価による <MathInline tex="\zeta(s)" />
                </>
              )}
            </dt>
            <dd className={`zcf-readout-val${evalObj.isPole && !isRem ? ' is-pole' : ' is-accent'}`}>
              {evalObj.isPole && !isRem
                ? '未定義（1 位の極・発散）'
                : formatComplex(emVal, 6)}
            </dd>
          </div>

          <div className="zcf-readout-row">
            <dt className="zcf-readout-key">
              {isRem ? (
                <>
                  交代ゼータ商による <MathInline tex="(s - 1)\frac{\eta(s)}{1 - 2^{1-s}}" />
                </>
              ) : (
                <>
                  交代ゼータ商 <MathInline tex="\frac{\eta(s)}{1 - 2^{1-s}}" />
                </>
              )}
            </dt>
            <dd
              className={`zcf-readout-val${
                evalObj.etaUnavailableReason !== 'none' ? ' is-amber' : ' is-teal'
              }`}
            >
              {evalObj.etaUnavailableReason === 'pole' ? (
                '未定義（s = 1 は極・分母 0）'
              ) : evalObj.etaUnavailableReason === 'removable' ? (
                <>
                  除算保留（<MathInline tex="\lvert 1 - 2^{1-s}\rvert < 10^{-5}" />）
                </>
              ) : (
                formatComplex(etaVal, 6)
              )}
            </dd>
          </div>

          <div className="zcf-readout-row">
            <dt className="zcf-readout-key">両表示の絶対差</dt>
            <dd className="zcf-readout-val">
              {evalObj.etaUnavailableReason === 'pole'
                ? '—（極のため比較対象外）'
                : evalObj.etaUnavailableReason === 'removable'
                  ? '—（η 商の除算保留のため比較対象外）'
                  : formatDiff(diffVal)}
            </dd>
          </div>
        </dl>

        {evalObj.etaUnavailableReason === 'removable' && (
          <div className="zcf-insight-box is-amber">
            <strong>見かけの特異点付近での除算保留：</strong>
            交代ゼータ商が厳密に <MathInline tex="0/0" /> の不定形となるのは点{' '}
            <MathInline tex="s = 1 + \frac{2\pi i k}{\log 2}\ (k \ne 0)" />{' '}
            そのものだけです。現在の点では分母{' '}
            <MathInline tex="\lvert 1 - 2^{1-s}\rvert \approx" />{' '}
            <span className="zcf-mono">{formatDiff(evalObj.denomAbs)}</span>（
            <MathInline tex="< 10^{-5}" />
            ）と極めて小さいため、数値桁落ちを避けて交代ゼータ商の除算を保留しています。
            <MathInline tex="\zeta(s)" /> 自体は正則で有限値をとるため、オイラー＝マクローリン（EM）評価のみを表示しています。
          </div>
        )}
      </div>
    );
  };

  return (
    <section
      ref={rootRef}
      className="zcf-fig"
      aria-label="対話型図解 7.1：特異点 s = 1 の迂回と半平面 Re(s) > 0 への ζ(s) の一意的解析接続"
    >
      {/* ヘッダ（本文・目次の題に厳密一致） */}
      <div className="zcf-fig-head">
        <h4 className="zcf-fig-title">
          対話型図解 7.1：特異点 <MathInline tex="s = 1" /> の迂回と半平面{' '}
          <MathInline tex="\operatorname{Re}(s) > 0" /> への <MathInline tex="\zeta(s)" /> の一意的解析接続
        </h4>
        <p className="zcf-fig-sub">
          実軸上では <MathInline tex="s = 1" /> の極に分断されていた{' '}
          <MathInline tex="\zeta(s)" /> が、穿孔半平面{' '}
          <MathInline tex="\Omega_+ = \{\operatorname{Re}(s) > 0\} \setminus \{1\}" />{' '}
          では 1 点の穴を迂回して連続に繋がり、一致の定理によって臨界帯{' '}
          <MathInline tex="0 < \operatorname{Re}(s) < 1" /> 上の値がただ 1 通りに確定する仕組みを 3 つの視点から観察できます。
        </p>
      </div>

      {/* モード切替タブ + 状態バッジ */}
      <div className="zcf-toolbar">
        <div className="zcf-segmented" role="tablist" aria-label="観察モードの切り替え">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'detour'}
            className={`zcf-segmented-btn${mode === 'detour' ? ' is-active' : ''}`}
            onClick={() => setMode('detour')}
          >
            特異点迂回パス
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'chain'}
            className={`zcf-segmented-btn${mode === 'chain' ? ' is-active' : ''}`}
            onClick={() => setMode('chain')}
          >
            小円板の鎖（一致の定理）
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'critical'}
            className={`zcf-segmented-btn${mode === 'critical' ? ' is-active' : ''}`}
            onClick={() => setMode('critical')}
          >
            臨界線プロファイル
          </button>
        </div>

        <span className={`zcf-status-pill ${statusBadge.tone}`}>{statusBadge.text}</span>
      </div>

      {/* 共通表示トグルバー */}
      <div className="zcf-option-bar">
        <div className="zcf-option-group" role="group" aria-label="表示する関数の切り替え">
          <span className="zcf-option-label">表示関数：</span>
          <button
            type="button"
            className={`zcf-chip-btn${displayFunc === 'zeta' ? ' is-active' : ''}`}
            aria-pressed={displayFunc === 'zeta'}
            onClick={() => setDisplayFunc('zeta')}
          >
            <MathInline tex="\zeta(s)" />
          </button>
          <button
            type="button"
            className={`zcf-chip-btn${displayFunc === 'removed' ? ' is-active' : ''}`}
            aria-pressed={displayFunc === 'removed'}
            onClick={() => setDisplayFunc('removed')}
          >
            除去可能特異点版 <MathInline tex="(s - 1)\zeta(s)" />
          </button>
        </div>

        {mode !== 'critical' && (
          <div className="zcf-option-group" role="group" aria-label="複素平面の背景マップ切り替え">
            <span className="zcf-option-label">背景：</span>
            <button
              type="button"
              className={`zcf-chip-btn is-sm${bgStyle === 'phase' ? ' is-active' : ''}`}
              aria-pressed={bgStyle === 'phase'}
              onClick={() => setBgStyle('phase')}
            >
              色相＋等高線
            </button>
            <button
              type="button"
              className={`zcf-chip-btn is-sm${bgStyle === 'logabs' ? ' is-active' : ''}`}
              aria-pressed={bgStyle === 'logabs'}
              onClick={() => setBgStyle('logabs')}
            >
              絶対値 <MathInline tex="\log\lvert f\rvert" />
            </button>
            <button
              type="button"
              className={`zcf-chip-btn is-sm${bgStyle === 'none' ? ' is-active' : ''}`}
              aria-pressed={bgStyle === 'none'}
              onClick={() => setBgStyle('none')}
            >
              オフ
            </button>
          </div>
        )}

        <label className="zcf-toggle-row" htmlFor={`${uid}-compare-toggle`}>
          <input
            id={`${uid}-compare-toggle`}
            type="checkbox"
            className="zcf-toggle-check"
            checked={showCompare}
            onChange={(e) => setShowCompare(e.target.checked)}
          />
          <span>
            <MathInline tex="\eta(s)" /> 商とオイラー＝マクローリン（EM）評価を比較表示
          </span>
        </label>
      </div>

      {/* ====================================================================
          モード 1：特異点迂回パス
          ==================================================================== */}
      {mode === 'detour' && (
        <>
          <div className="zcf-panels-grid">
            {/* 左パネル：複素 s 平面マップ */}
            <div className="zcf-plot-card">
              <div className="zcf-plot-head">
                <span className="zcf-plot-heading">
                  複素 <MathInline tex="s" /> 平面（<MathInline tex="\Omega_+" />：タップ・ドラッグで目標点設定）
                </span>
                <span className="zcf-plot-note">
                  {detourSide === 'upper' ? '上側から回る（反時計回り）' : '下側から回る（時計回り）'}・
                  <MathInline tex="s_0 = 1.5" /> 出発
                </span>
              </div>

              <div className="zcf-stage-wrap">
                {bgStyle !== 'none' && (
                  <canvas
                    ref={detourCanvasRef}
                    className="zcf-stage-canvas"
                    style={{
                      left: `${(detourDims.padL / detourDims.W) * 100}%`,
                      top: `${(detourDims.padT / detourDims.H) * 100}%`,
                      width: `${(detourPlotW / detourDims.W) * 100}%`,
                      height: `${(detourPlotH / detourDims.H) * 100}%`
                    }}
                    aria-hidden="true"
                  />
                )}

                <svg
                  ref={detourSvgRef}
                  className="zcf-svg is-interactive"
                  viewBox={`0 0 ${detourDims.W} ${detourDims.H}`}
                  role="img"
                  aria-label="複素 s 平面上の領域 Ω₊、臨界帯、臨界線、極 s = 1、および特異点迂回パス。タップまたはドラッグで目標点を設定できます"
                  onPointerDown={handleDetourPointerDown}
                  onPointerMove={handleDetourPointerMove}
                  onPointerUp={handleDetourPointerUp}
                  onPointerCancel={handleDetourPointerUp}
                >
                  <defs>
                    <clipPath id={detourClipId}>
                      <rect
                        x={detourDims.padL}
                        y={detourDims.padT}
                        width={detourPlotW}
                        height={detourPlotH}
                      />
                    </clipPath>
                  </defs>

                  {bgStyle === 'none' && (
                    <rect
                      x={detourDims.padL}
                      y={detourDims.padT}
                      width={detourPlotW}
                      height={detourPlotH}
                      fill="var(--bg-sub)"
                    />
                  )}

                  {/* プロット内部要素 */}
                  <g clipPath={`url(#${detourClipId})`}>
                    {/* 臨界帯 0 < Re(s) < 1 */}
                    {bgStyle === 'none' && (
                      <rect
                        x={detourMapX(0)}
                        y={detourDims.padT}
                        width={detourMapX(1) - detourMapX(0)}
                        height={detourPlotH}
                        fill="var(--zcf-strip-tint)"
                      />
                    )}

                    {/* 補助グリッド（背景オフ時） */}
                    {bgStyle === 'none' &&
                      detourYTicks.map((tv) => (
                        <line
                          key={`dyg-${tv}`}
                          x1={detourDims.padL}
                          y1={detourMapY(tv)}
                          x2={detourDims.padL + detourPlotW}
                          y2={detourMapY(tv)}
                          stroke="var(--zcf-grid)"
                          strokeWidth="1"
                        />
                      ))}

                    {/* 実軸 t = 0 */}
                    <line
                      x1={detourDims.padL}
                      y1={detourMapY(0)}
                      x2={detourDims.padL + detourPlotW}
                      y2={detourMapY(0)}
                      stroke={bgStyle === 'none' ? 'var(--zcf-axis)' : 'rgba(255,255,255,0.75)'}
                      strokeWidth="1.2"
                    />

                    {/* 臨界線 Re(s) = 1/2（白縁＋琥珀破線） */}
                    <line
                      x1={detourMapX(0.5)}
                      y1={detourDims.padT}
                      x2={detourMapX(0.5)}
                      y2={detourDims.padT + detourPlotH}
                      stroke="rgba(255,255,255,0.72)"
                      strokeWidth="3.2"
                      strokeDasharray="6,4"
                    />
                    <line
                      x1={detourMapX(0.5)}
                      y1={detourDims.padT}
                      x2={detourMapX(0.5)}
                      y2={detourDims.padT + detourPlotH}
                      stroke="var(--zcf-critical)"
                      strokeWidth="1.8"
                      strokeDasharray="6,4"
                    />

                    {/* 収束境界線 Re(s) = 1 */}
                    <line
                      x1={detourMapX(1)}
                      y1={detourDims.padT}
                      x2={detourMapX(1)}
                      y2={detourDims.padT + detourPlotH}
                      stroke="rgba(255,255,255,0.78)"
                      strokeWidth="3.2"
                    />
                    <line
                      x1={detourMapX(1)}
                      y1={detourDims.padT}
                      x2={detourMapX(1)}
                      y2={detourDims.padT + detourPlotH}
                      stroke="var(--zcf-boundary)"
                      strokeWidth="1.7"
                      strokeDasharray="4,3"
                    />

                    {/* η 商の可除不定点 1 + 2πik/log 2 (k ≠ 0) */}
                    {visibleEtaIndetPoints.map((pt) => {
                      const px = detourMapX(1);
                      const py = detourMapY(pt.t);
                      return (
                        <g key={`indet-${pt.k}`}>
                          <polygon
                            points={`${px},${py - 5} ${px + 5},${py} ${px},${py + 5} ${px - 5},${py}`}
                            fill="var(--zcf-critical)"
                            stroke="#FFFFFF"
                            strokeWidth="1.3"
                          />
                        </g>
                      );
                    })}

                    {/* 迂回パス全体（破線）＋到達済み区間（太実線） */}
                    <path
                      d={detourPathSvg}
                      fill="none"
                      stroke="rgba(255,255,255,0.88)"
                      strokeWidth="4.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d={detourPathSvg}
                      fill="none"
                      stroke={detourSide === 'upper' ? 'var(--zcf-upper)' : 'var(--zcf-lower)'}
                      strokeWidth="2.2"
                      strokeDasharray="5,4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d={detourReachedSvg}
                      fill="none"
                      stroke={detourSide === 'upper' ? 'var(--zcf-upper)' : 'var(--zcf-lower)'}
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* 極 s = 1（× 印） */}
                    <g transform={`translate(${detourMapX(1)}, ${detourMapY(0)})`}>
                      <circle r="7" fill="var(--zcf-pole-halo)" stroke="#FFFFFF" strokeWidth="1.2" />
                      <line
                        x1="-4.5"
                        y1="-4.5"
                        x2="4.5"
                        y2="4.5"
                        stroke="var(--zcf-pole)"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                      <line
                        x1="4.5"
                        y1="-4.5"
                        x2="-4.5"
                        y2="4.5"
                        stroke="var(--zcf-pole)"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                    </g>

                    {/* 出発点 s₀ = 1.5 */}
                    <circle
                      cx={detourMapX(START_SIGMA)}
                      cy={detourMapY(0)}
                      r="4.8"
                      fill="var(--zcf-lower)"
                      stroke="#FFFFFF"
                      strokeWidth="1.8"
                    />

                    {/* 目標点マーカー（枠内に見えているとき） */}
                    {Math.abs(targetT) <= detourTLimit && (
                      <circle
                        cx={detourMapX(targetSigma)}
                        cy={detourMapY(targetT)}
                        r="5.6"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="2.6"
                      />
                    )}
                    {Math.abs(targetT) <= detourTLimit && (
                      <circle
                        cx={detourMapX(targetSigma)}
                        cy={detourMapY(targetT)}
                        r="5.6"
                        fill="none"
                        stroke="var(--zcf-upper)"
                        strokeWidth="1.6"
                      />
                    )}

                    {/* 現在の観測点 γ(u) */}
                    {Math.abs(detourCurrentPoint.im) <= detourTLimit && (
                      <circle
                        cx={detourMapX(detourCurrentPoint.re)}
                        cy={detourMapY(detourCurrentPoint.im)}
                        r="5.5"
                        fill={detourEval.isPole ? 'var(--zcf-pole)' : 'var(--accent)'}
                        stroke="#FFFFFF"
                        strokeWidth="2"
                      />
                    )}

                    {/* 現在点座標ピル（枠内に収まるよう自動調整） */}
                    {Math.abs(detourCurrentPoint.im) <= detourTLimit && (
                      <text
                        x={detourPointLabelPos.lx}
                        y={detourPointLabelPos.ly}
                        textAnchor={detourPointLabelPos.anchor}
                        fontSize={detourDims.tickFs}
                        fontWeight="700"
                        fill="var(--text-main)"
                        stroke="var(--bg-main)"
                        strokeWidth="3.4"
                        paintOrder="stroke"
                      >
                        {detourPointLabelText}
                      </text>
                    )}
                  </g>

                  {/* 枠線 */}
                  <rect
                    x={detourDims.padL}
                    y={detourDims.padT}
                    width={detourPlotW}
                    height={detourPlotH}
                    fill="none"
                    stroke="var(--text-sub)"
                    strokeWidth="1.2"
                  />

                  {/* 上部余白の臨界帯バーと境界線見出し（プロット内と重ならない） */}
                  <line
                    x1={detourMapX(0)}
                    y1={detourDims.padT - 2}
                    x2={detourMapX(1)}
                    y2={detourDims.padT - 2}
                    stroke="var(--accent)"
                    strokeWidth="3"
                  />
                  <text
                    x={detourMapX(0.5)}
                    y={detourDims.padT - 8}
                    textAnchor="middle"
                    fontSize={detourDims.tickFs - 0.5}
                    fontWeight="700"
                    fill="var(--zcf-critical)"
                  >
                    臨界帯・臨界線 1/2
                  </text>
                  <text
                    x={detourMapX(1)}
                    y={detourDims.padT - 8}
                    textAnchor="start"
                    dx="3"
                    fontSize={detourDims.tickFs - 0.5}
                    fontWeight="700"
                    fill="var(--zcf-boundary)"
                  >
                    Re=1
                  </text>

                  {/* X 目盛り */}
                  {detourXTicks.map((xv) => {
                    const px = detourMapX(xv);
                    return (
                      <g key={`dxt-${xv}`}>
                        <line
                          x1={px}
                          y1={detourDims.padT + detourPlotH}
                          x2={px}
                          y2={detourDims.padT + detourPlotH + 4}
                          stroke="var(--text-sub)"
                          strokeWidth="1.1"
                        />
                        <text
                          x={px}
                          y={detourDims.padT + detourPlotH + 17}
                          textAnchor="middle"
                          fontSize={detourDims.tickFs}
                          fill="var(--text-sub)"
                        >
                          {formatAxisTick(xv)}
                        </text>
                      </g>
                    );
                  })}

                  {/* Y 目盛り */}
                  {detourYTicks.map((yv) => {
                    const py = detourMapY(yv);
                    return (
                      <g key={`dyt-${yv}`}>
                        <line
                          x1={detourDims.padL - 4}
                          y1={py}
                          x2={detourDims.padL}
                          y2={py}
                          stroke="var(--text-sub)"
                          strokeWidth="1.1"
                        />
                        <text
                          x={detourDims.padL - 7}
                          y={py + 4}
                          textAnchor="end"
                          fontSize={detourDims.tickFs}
                          fill="var(--text-sub)"
                        >
                          {formatAxisTick(yv)}
                        </text>
                      </g>
                    );
                  })}

                  {/* 軸ラベル */}
                  <text
                    x={detourDims.padL + detourPlotW * 0.5}
                    y={detourDims.H - 6}
                    textAnchor="middle"
                    fontSize={detourDims.labelFs}
                    fill="var(--text-sub)"
                  >
                    実部 σ = Re(s)
                  </text>
                  <text
                    x={14}
                    y={detourDims.padT + detourPlotH * 0.5}
                    textAnchor="middle"
                    fontSize={detourDims.labelFs}
                    fill="var(--text-sub)"
                    transform={`rotate(-90 14 ${detourDims.padT + detourPlotH * 0.5})`}
                  >
                    虚部 t = Im(s)
                  </text>
                </svg>
              </div>

              {/* ズーム切替 */}
              <div className="zcf-preset-row" style={{ marginTop: 8 }}>
                {DETOUR_ZOOMS.map((z) => (
                  <button
                    key={z.id}
                    type="button"
                    className={`zcf-chip-btn is-sm${detourZoom === z.id ? ' is-active' : ''}`}
                    aria-pressed={detourZoom === z.id}
                    onClick={() => setDetourZoom(z.id)}
                  >
                    {z.label}
                  </button>
                ))}
              </div>

              {isTargetOutOfZoom && (
                <div className="zcf-insight-box is-amber" style={{ marginTop: 8 }}>
                  目標点（<span className="zcf-mono">t = {formatNumber(targetT, 4)}</span>）は現在の表示枠（
                  <MathInline tex={`\\lvert t\\rvert \\le ${detourTLimit}`} />
                  ）の{targetT > 0 ? '上側' : '下側'}枠外にあります。全体を見るにはズームを広げてください。
                </div>
              )}

              {/* 色相・明度凡例 */}
              {bgStyle !== 'none' && (
                <div className="zcf-color-legend" aria-label="背景の色相と明度の凡例">
                  {bgStyle === 'phase' ? (
                    <div className="zcf-bar-block">
                      <div className="zcf-bar-label-row">
                        <span>色相：偏角 arg f(s)</span>
                        <span>明度：暗 = 零点・白 = 極・等高線 = 2倍刻み</span>
                      </div>
                      <div className="zcf-hue-bar" />
                      <div className="zcf-bar-ticks">
                        <span>0 (+実軸)</span>
                        <span>+π/2</span>
                        <span>±π (−実軸)</span>
                        <span>−π/2</span>
                        <span>0</span>
                      </div>
                    </div>
                  ) : (
                    <div className="zcf-bar-block">
                      <div className="zcf-bar-label-row">
                        <span>明度：対数絶対値 log₂|f(s)|</span>
                        <span>等高線 = |f| が 2 倍ごとの輪</span>
                      </div>
                      <div className="zcf-mag-bar" />
                      <div className="zcf-bar-ticks">
                        <span>零点 |f| → 0</span>
                        <span>|f| ≈ 1</span>
                        <span>極 |f| → ∞</span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="zcf-legend">
                <span className="zcf-legend-item">
                  <span className="zcf-swatch-pole" aria-hidden="true">×</span>
                  <span>極 s = 1</span>
                </span>
                <span className="zcf-legend-item">
                  <span className="zcf-swatch-band" aria-hidden="true" />
                  <span>臨界帯 0 &lt; Re &lt; 1</span>
                </span>
                <span className="zcf-legend-item">
                  <span
                    className="zcf-swatch-dashed"
                    style={{ color: 'var(--zcf-critical)' }}
                    aria-hidden="true"
                  />
                  <span>臨界線 Re = 1/2</span>
                </span>
                <span className="zcf-legend-item">
                  <span
                    className="zcf-swatch-dashed"
                    style={{ color: 'var(--zcf-boundary)' }}
                    aria-hidden="true"
                  />
                  <span>収束境界 Re = 1</span>
                </span>
                <span className="zcf-legend-item">
                  <span
                    className="zcf-swatch-dot"
                    style={{ backgroundColor: 'var(--zcf-lower)' }}
                    aria-hidden="true"
                  />
                  <span>出発点 s₀ = 1.5</span>
                </span>
                {visibleEtaIndetPoints.length > 0 && (
                  <span className="zcf-legend-item">
                    <span
                      className="zcf-swatch-dot"
                      style={{
                        backgroundColor: 'var(--zcf-critical)',
                        transform: 'rotate(45deg)',
                        borderRadius: 1
                      }}
                      aria-hidden="true"
                    />
                    <span>η 商不定点（可除）</span>
                  </span>
                )}
              </div>
            </div>

            {/* 右パネル：経路に沿った値の複素平面軌跡 */}
            <div className="zcf-plot-card">
              <div className="zcf-plot-head">
                <span className="zcf-plot-heading">
                  経路に沿った{' '}
                  {displayFunc === 'zeta' ? (
                    <MathInline tex="\zeta(\gamma(u))" />
                  ) : (
                    <MathInline tex="(\gamma(u) - 1)\zeta(\gamma(u))" />
                  )}{' '}
                  の複素軌跡
                </span>
                <span className="zcf-plot-note">縦横 1:1 スケール</span>
              </div>

              <svg
                className="zcf-svg"
                viewBox={`0 0 ${detourTrajectory.dims.W} ${detourTrajectory.dims.H}`}
                role="img"
                aria-label="迂回経路に沿った関数値の複素平面上の軌跡"
              >
                <defs>
                  <clipPath id={trajClipId}>
                    <rect
                      x={detourTrajectory.dims.padL}
                      y={detourTrajectory.dims.padT}
                      width={detourTrajectory.plotW}
                      height={detourTrajectory.plotH}
                    />
                  </clipPath>
                </defs>

                <rect
                  x={detourTrajectory.dims.padL}
                  y={detourTrajectory.dims.padT}
                  width={detourTrajectory.plotW}
                  height={detourTrajectory.plotH}
                  fill="var(--bg-sub)"
                />

                {/* グリッド・目盛り */}
                {detourTrajectory.xTicks.map((xv) => {
                  const px = detourTrajectory.mapX(xv);
                  return (
                    <g key={`tx-${xv}`}>
                      <line
                        x1={px}
                        y1={detourTrajectory.dims.padT}
                        x2={px}
                        y2={detourTrajectory.dims.padT + detourTrajectory.plotH}
                        stroke={Math.abs(xv) < 1e-9 ? 'var(--zcf-axis)' : 'var(--zcf-grid)'}
                        strokeWidth={Math.abs(xv) < 1e-9 ? 1.2 : 1}
                      />
                      <text
                        x={px}
                        y={detourTrajectory.dims.padT + detourTrajectory.plotH + 17}
                        textAnchor="middle"
                        fontSize={detourTrajectory.dims.tickFs}
                        fill="var(--text-sub)"
                      >
                        {formatAxisTick(xv)}
                      </text>
                    </g>
                  );
                })}

                {detourTrajectory.yTicks.map((yv) => {
                  const py = detourTrajectory.mapY(yv);
                  return (
                    <g key={`ty-${yv}`}>
                      <line
                        x1={detourTrajectory.dims.padL}
                        y1={py}
                        x2={detourTrajectory.dims.padL + detourTrajectory.plotW}
                        y2={py}
                        stroke={Math.abs(yv) < 1e-9 ? 'var(--zcf-axis)' : 'var(--zcf-grid)'}
                        strokeWidth={Math.abs(yv) < 1e-9 ? 1.2 : 1}
                      />
                      <text
                        x={detourTrajectory.dims.padL - 7}
                        y={py + 4}
                        textAnchor="end"
                        fontSize={detourTrajectory.dims.tickFs}
                        fill="var(--text-sub)"
                      >
                        {formatAxisTick(yv)}
                      </text>
                    </g>
                  );
                })}

                {/* 軌跡とマーカー */}
                <g clipPath={`url(#${trajClipId})`}>
                  {/* 原点 0 */}
                  <circle
                    cx={detourTrajectory.mapX(0)}
                    cy={detourTrajectory.mapY(0)}
                    r="3.2"
                    fill="none"
                    stroke="var(--text-sub)"
                    strokeWidth="1.4"
                  />

                  {/* (s - 1)ζ(s) のときの極限点 1 + 0i */}
                  {displayFunc === 'removed' && (
                    <circle
                      cx={detourTrajectory.mapX(1)}
                      cy={detourTrajectory.mapY(0)}
                      r="4.5"
                      fill="none"
                      stroke="var(--zcf-pole)"
                      strokeWidth="1.6"
                      strokeDasharray="2,2"
                    />
                  )}

                  {/* 全軌跡（淡い破線） */}
                  <path
                    d={detourTrajectory.fullPath}
                    fill="none"
                    stroke="var(--text-sub)"
                    strokeOpacity="0.4"
                    strokeWidth="1.6"
                    strokeDasharray="4,3"
                  />

                  {/* 到達軌跡（太実線） */}
                  <path
                    d={detourTrajectory.reachedPath}
                    fill="none"
                    stroke={detourSide === 'upper' ? 'var(--zcf-upper)' : 'var(--zcf-lower)'}
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />

                  {/* 出発値 f(1.5) */}
                  {detourTrajectory.startVal && (
                    <circle
                      cx={detourTrajectory.mapX(detourTrajectory.startVal.re)}
                      cy={detourTrajectory.mapY(detourTrajectory.startVal.im)}
                      r="4.5"
                      fill="var(--zcf-lower)"
                      stroke="var(--bg-main)"
                      strokeWidth="1.5"
                    />
                  )}

                  {/* 現在値 f(γ(u)) */}
                  {detourTrajectory.activeVal && (
                    <circle
                      cx={detourTrajectory.mapX(detourTrajectory.activeVal.re)}
                      cy={detourTrajectory.mapY(detourTrajectory.activeVal.im)}
                      r="5.6"
                      fill="var(--accent)"
                      stroke="var(--bg-main)"
                      strokeWidth="1.8"
                    />
                  )}
                </g>

                <rect
                  x={detourTrajectory.dims.padL}
                  y={detourTrajectory.dims.padT}
                  width={detourTrajectory.plotW}
                  height={detourTrajectory.plotH}
                  fill="none"
                  stroke="var(--text-sub)"
                  strokeWidth="1.2"
                />

                <text
                  x={detourTrajectory.dims.padL + detourTrajectory.plotW * 0.5}
                  y={detourTrajectory.dims.H - 6}
                  textAnchor="middle"
                  fontSize={detourTrajectory.dims.labelFs}
                  fill="var(--text-sub)"
                >
                  {displayFunc === 'zeta' ? 'Re ζ(γ(u))' : 'Re ((γ(u)−1)ζ(γ(u)))'}
                </text>
                <text
                  x={14}
                  y={detourTrajectory.dims.padT + detourTrajectory.plotH * 0.5}
                  textAnchor="middle"
                  fontSize={detourTrajectory.dims.labelFs}
                  fill="var(--text-sub)"
                  transform={`rotate(-90 14 ${detourTrajectory.dims.padT + detourTrajectory.plotH * 0.5})`}
                >
                  {displayFunc === 'zeta' ? 'Im ζ(γ(u))' : 'Im ((γ(u)−1)ζ(γ(u)))'}
                </text>
              </svg>

              <div className="zcf-legend">
                <span className="zcf-legend-item">
                  <span
                    className="zcf-swatch-dot"
                    style={{ backgroundColor: 'var(--zcf-lower)' }}
                    aria-hidden="true"
                  />
                  <span>出発点 f(1.5)</span>
                </span>
                <span className="zcf-legend-item">
                  <span
                    className="zcf-swatch-dot"
                    style={{ backgroundColor: 'var(--accent)' }}
                    aria-hidden="true"
                  />
                  <span>現在点 f(γ(u))</span>
                </span>
                {displayFunc === 'removed' && (
                  <span className="zcf-legend-item">
                    <span
                      className="zcf-swatch-dot"
                      style={{
                        backgroundColor: 'transparent',
                        border: '2px dashed var(--zcf-pole)'
                      }}
                      aria-hidden="true"
                    />
                    <span>極限 1 + 0i (s → 1)</span>
                  </span>
                )}
              </div>

              {detourPathData.stoppedBeforePole && (
                <div className="zcf-insight-box is-warn">
                  <strong>極の手前での停止：</strong>
                  目標点 <MathInline tex="s = 1" /> は 1 位の極のため領域{' '}
                  <MathInline tex="\Omega_+" /> に含まれません。経路と上の軌跡は極の手前の実測点{' '}
                  <MathInline
                    tex={`\\gamma(1) = 1 ${detourSide === 'upper' ? '+' : '-'} 0.02i`}
                  />
                  （<MathInline tex="\lvert s - 1\rvert = 0.02" />）で停止します。
                  軌跡・読み取り欄の有限値はあくまで実測点 <MathInline tex="\gamma(u)" /> の値であり、
                  <MathInline tex="\zeta(1)" /> の値ではありません（
                  <MathInline tex="\zeta(1)" /> は未定義・発散、正則に延長した{' '}
                  <MathInline tex="(s - 1)\zeta(s)" /> の <MathInline tex="s = 1" /> での値は参照マーカーの{' '}
                  <MathInline tex="1 + 0i" />）。
                </div>
              )}
            </div>
          </div>

          {/* モード 1 下部：操作 & 数値読み取り */}
          <div className="zcf-bottom-grid">
            <div className="zcf-card">
              <h5 className="zcf-card-title">迂回パスと目標点の操作</h5>

              <div className="zcf-control-group">
                <div className="zcf-option-group" role="group" aria-label="迂回方向の選択">
                  <span className="zcf-option-label">迂回方向：</span>
                  <button
                    type="button"
                    className={`zcf-chip-btn${detourSide === 'upper' ? ' is-active' : ''}`}
                    aria-pressed={detourSide === 'upper'}
                    onClick={() => setDetourSide('upper')}
                  >
                    上側から回る（反時計回り）
                  </button>
                  <button
                    type="button"
                    className={`zcf-chip-btn${detourSide === 'lower' ? ' is-active' : ''}`}
                    aria-pressed={detourSide === 'lower'}
                    onClick={() => setDetourSide('lower')}
                  >
                    下側から回る（時計回り）
                  </button>
                </div>
                <p className="zcf-compare-note" style={{ marginTop: 4, marginBottom: 0 }}>
                  実軸右側（<MathInline tex="t = 0,\ \sigma > 1" />）は実軸上を直進、左側実軸（
                  <MathInline tex="t = 0,\ \sigma < 1" />）は半円迂回、複素目標点（
                  <MathInline tex="t \ne 0" />）は中心 <MathInline tex="1" />・半径{' '}
                  <MathInline tex="r = \min(0.28, \lvert s - 1\rvert)" /> の円弧と動径線分の組合せで結びます（目標位置によっては上下両半平面を通過）。
                </p>
              </div>

              <div className="zcf-slider-block">
                <label className="zcf-slider-label" htmlFor={`${uid}-sigma-slider`}>
                  <span>
                    目標点の実部 <MathInline tex="\sigma \in [0.06, 1.50]" />
                  </span>
                  <span className="zcf-slider-quick">
                    <span className="zcf-mono">σ = {targetSigma.toFixed(2)}</span>
                    <button
                      type="button"
                      className={`zcf-chip-btn is-sm${Math.abs(targetSigma - 0.5) < 1e-6 ? ' is-active' : ''}`}
                      onClick={() => applyDetourTarget(0.5, targetT)}
                    >
                      σ = 0.5
                    </button>
                    <button
                      type="button"
                      className={`zcf-chip-btn is-sm${Math.abs(targetSigma - 1) < 1e-6 ? ' is-active' : ''}`}
                      onClick={() => applyDetourTarget(1, targetT)}
                    >
                      σ = 1
                    </button>
                  </span>
                </label>
                <input
                  id={`${uid}-sigma-slider`}
                  type="range"
                  className="zcf-slider"
                  min={SIGMA_MIN}
                  max={SIGMA_MAX}
                  step="any"
                  value={targetSigma}
                  onChange={(e) => {
                    const v = Math.round(Number(e.target.value) * 100) / 100;
                    setTargetSigma(clamp(v, SIGMA_MIN, SIGMA_MAX));
                    setPathProgress(1);
                  }}
                />
              </div>

              <div className="zcf-slider-block">
                <label className="zcf-slider-label" htmlFor={`${uid}-t-slider`}>
                  <span>
                    目標点の虚部 <MathInline tex="t \in [-30, 30]" />
                  </span>
                  <span className="zcf-slider-quick">
                    <span className="zcf-mono">t = {formatNumber(targetT, 4)}</span>
                    <button
                      type="button"
                      className={`zcf-chip-btn is-sm${Math.abs(targetT) < 1e-9 ? ' is-active' : ''}`}
                      onClick={() => applyDetourTarget(targetSigma, 0)}
                    >
                      t = 0
                    </button>
                  </span>
                </label>
                <input
                  id={`${uid}-t-slider`}
                  type="range"
                  className="zcf-slider"
                  min={T_MIN}
                  max={T_MAX}
                  step="any"
                  value={targetT}
                  onChange={(e) => {
                    const raw = Number(e.target.value);
                    const rounded = Math.round(raw * 20) / 20;
                    const clamped = clamp(rounded, T_MIN, T_MAX);
                    setTargetT(clamped);
                    setPathProgress(1);
                    ensureZoomFitsT(clamped);
                  }}
                />
              </div>

              <div className="zcf-slider-block">
                <label className="zcf-slider-label" htmlFor={`${uid}-progress-slider`}>
                  <span>
                    経路パラメータ <MathInline tex="u \in [0, 1]" />（出発点 →{' '}
                    {detourPathData.stoppedBeforePole ? '極手前の終点' : '目標点'}）
                  </span>
                  <span className="zcf-mono">u = {pathProgress.toFixed(2)}</span>
                </label>
                <input
                  id={`${uid}-progress-slider`}
                  type="range"
                  className="zcf-slider"
                  min={0}
                  max={1}
                  step={0.01}
                  value={pathProgress}
                  onChange={(e) => setPathProgress(Number(e.target.value))}
                />
              </div>

              <div className="zcf-control-group">
                <span className="zcf-option-label">見本プリセット（極・境界・η 商不定点・零点）：</span>
                <div className="zcf-preset-row">
                  {DETOUR_PRESETS.map((p) => {
                    const active =
                      Math.abs(targetSigma - p.sigma) < 1e-5 && Math.abs(targetT - p.t) < 1e-4;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        className={`zcf-chip-btn is-sm${active ? ' is-active' : ''}`}
                        title={p.note}
                        onClick={() => {
                          const z: DetourZoomId =
                            Math.abs(p.t) <= 2.3 ? 'near' : Math.abs(p.t) <= 15.5 ? 'mid' : 'wide';
                          applyDetourTarget(p.sigma, p.t, z);
                        }}
                      >
                        {p.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="zcf-card">
              <h5 className="zcf-card-title">
                経路上の実測点 <MathInline tex="\gamma(u)" /> の数値読み取り
              </h5>
              <dl className="zcf-readout-list">
                <div className="zcf-readout-row">
                  <dt className="zcf-readout-key">
                    実測点 <MathInline tex="s = \gamma(u)" />
                  </dt>
                  <dd className="zcf-readout-val">
                    {formatComplex(detourCurrentPoint, 5)}
                    {detourAtStopEnd ? '（極 s = 1 の手前 0.02 で停止）' : ''}
                  </dd>
                </div>
                <div className="zcf-readout-row">
                  <dt className="zcf-readout-key">
                    理論経路上の極 <MathInline tex="s = 1" /> からの最小距離
                  </dt>
                  <dd className="zcf-readout-val is-teal">
                    {detourPathData.minDistToPole.toFixed(3)}（常に正）
                  </dd>
                </div>
                <div className="zcf-readout-row">
                  <dt className="zcf-readout-key">
                    実測点での <MathInline tex="\zeta(\gamma(u))" />（EM 評価）
                  </dt>
                  <dd className={`zcf-readout-val${detourEval.isPole ? ' is-pole' : ' is-accent'}`}>
                    {detourEval.isPole
                      ? '未定義（1 位の極・発散）'
                      : formatComplex(detourEval.emZeta, 6)}
                  </dd>
                </div>
                <div className="zcf-readout-row">
                  <dt className="zcf-readout-key">
                    実測点での <MathInline tex="(\gamma(u) - 1)\zeta(\gamma(u))" />
                  </dt>
                  <dd className="zcf-readout-val is-teal">
                    {formatComplex(detourEval.emRemoved, 6)}
                  </dd>
                </div>
                <div className="zcf-readout-row">
                  <dt className="zcf-readout-key">
                    絶対値・偏角（{displayFunc === 'zeta' ? <MathInline tex="\zeta(\gamma(u))" /> : <MathInline tex="(\gamma(u)-1)\zeta(\gamma(u))" />}）
                  </dt>
                  <dd className="zcf-readout-val">
                    {(() => {
                      const v = displayFunc === 'zeta' ? detourEval.emZeta : detourEval.emRemoved;
                      if (!v) return '発散（∞）';
                      return `|w| = ${formatNumber(Math.hypot(v.re, v.im), 5)} ／ ${formatArg(v)}`;
                    })()}
                  </dd>
                </div>
              </dl>

              {detourPathData.stoppedBeforePole && (
                <div className="zcf-compare-box" role="region" aria-label="目標点 s = 1 における極と正則延長の分離表示">
                  <h5 className="zcf-compare-title">
                    目標点 <MathInline tex="s = 1" /> の値（上の実測点 <MathInline tex="\gamma(u)" /> とは別）
                  </h5>
                  <p className="zcf-compare-note">
                    上の欄に表示している有限値はあくまで極手前の実測点{' '}
                    <MathInline tex="\gamma(u)" />（終点{' '}
                    <MathInline
                      tex={`1 ${detourSide === 'upper' ? '+' : '-'} 0.02i`}
                    />
                    ）での値であり、<MathInline tex="\zeta(1)" /> の値ではありません。
                  </p>
                  <dl className="zcf-readout-list">
                    <div className="zcf-readout-row">
                      <dt className="zcf-readout-key">
                        目標点 <MathInline tex="s = 1" /> での <MathInline tex="\zeta(1)" />
                      </dt>
                      <dd className="zcf-readout-val is-pole">
                        未定義（1 位の極・発散）
                      </dd>
                    </div>
                    <div className="zcf-readout-row">
                      <dt className="zcf-readout-key">
                        正則に延長した <MathInline tex="(s - 1)\zeta(s)" /> の <MathInline tex="s = 1" /> での値
                      </dt>
                      <dd className="zcf-readout-val is-teal">
                        1 + 0i（極限 <MathInline tex="\lim_{s\to 1}(s - 1)\zeta(s) = 1" />）
                      </dd>
                    </div>
                  </dl>
                </div>
              )}

              {renderCompareBox(
                activeCompareEval,
                `実測点 γ(u) = ${formatComplex(detourCurrentPoint, 4)}`
              )}
            </div>
          </div>
        </>
      )}

      {/* ====================================================================
          モード 2：一致の定理体験（小円板の鎖）
          ==================================================================== */}
      {mode === 'chain' && (
        <>
          <div className="zcf-panels-grid">
            {/* 左パネル：縦横等倍の拡大図 */}
            <div className="zcf-plot-card">
              <div className="zcf-plot-head">
                <span className="zcf-plot-heading">
                  <MathInline tex="s = 1" /> 周辺の拡大図（縦横 1:1・真円の鎖）
                </span>
                <span className="zcf-plot-note">
                  <MathInline tex="s_0 = 1.5 \to s_{\mathrm{end}} = 0.5" />
                </span>
              </div>

              <div className="zcf-stage-wrap">
                {bgStyle !== 'none' && (
                  <canvas
                    ref={chainCanvasRef}
                    className="zcf-stage-canvas"
                    style={{
                      left: `${(chainDims.padL / chainDims.W) * 100}%`,
                      top: `${(chainDims.padT / chainDims.H) * 100}%`,
                      width: `${(chainDims.plotSize / chainDims.W) * 100}%`,
                      height: `${(chainDims.plotSize / chainDims.H) * 100}%`
                    }}
                    aria-hidden="true"
                  />
                )}

                <svg
                  className="zcf-svg"
                  viewBox={`0 0 ${chainDims.W} ${chainDims.H}`}
                  role="img"
                  aria-label="実軸区間 (1, 2) 内の集積点列から出発し、極 s = 1 の上下を重なり合う小円板の鎖で回り込んで臨界線上の点 s = 0.5 で合流する縦横等倍図"
                >
                  <defs>
                    <clipPath id={chainClipId}>
                      <rect
                        x={chainDims.padL}
                        y={chainDims.padT}
                        width={chainDims.plotSize}
                        height={chainDims.plotSize}
                      />
                    </clipPath>
                  </defs>

                  {bgStyle === 'none' && (
                    <rect
                      x={chainDims.padL}
                      y={chainDims.padT}
                      width={chainDims.plotSize}
                      height={chainDims.plotSize}
                      fill="var(--bg-sub)"
                    />
                  )}

                  <g clipPath={`url(#${chainClipId})`}>
                    {bgStyle === 'none' && (
                      <rect
                        x={chainMapX(0)}
                        y={chainDims.padT}
                        width={chainMapX(1) - chainMapX(0)}
                        height={chainDims.plotSize}
                        fill="var(--zcf-strip-tint)"
                      />
                    )}

                    {/* 実軸・臨界線・境界 Re = 1 */}
                    <line
                      x1={chainDims.padL}
                      y1={chainMapY(0)}
                      x2={chainDims.padL + chainDims.plotSize}
                      y2={chainMapY(0)}
                      stroke={bgStyle === 'none' ? 'var(--zcf-axis)' : 'rgba(255,255,255,0.72)'}
                      strokeWidth="1.2"
                    />
                    <line
                      x1={chainMapX(0.5)}
                      y1={chainDims.padT}
                      x2={chainMapX(0.5)}
                      y2={chainDims.padT + chainDims.plotSize}
                      stroke="var(--zcf-critical)"
                      strokeWidth="1.6"
                      strokeDasharray="5,4"
                    />
                    <line
                      x1={chainMapX(1)}
                      y1={chainDims.padT}
                      x2={chainMapX(1)}
                      y2={chainDims.padT + chainDims.plotSize}
                      stroke="var(--zcf-boundary)"
                      strokeWidth="1.6"
                      strokeDasharray="4,3"
                    />

                    {/* 実軸区間 (1, 2) のハイライト */}
                    <line
                      x1={chainMapX(1.03)}
                      y1={chainMapY(0)}
                      x2={chainMapX(1.98)}
                      y2={chainMapY(0)}
                      stroke="var(--zcf-critical)"
                      strokeWidth="3.2"
                      strokeOpacity="0.7"
                    />

                    {/* 下側円板の鎖 */}
                    {(chainVis === 'both' || chainVis === 'lower') &&
                      CHAIN_LOWER_DISKS.slice(0, chainStep + 1).map((d) => {
                        const cx = chainMapX(d.re);
                        const cy = chainMapY(d.im);
                        const rPx = d.radius * chainScale;
                        const isCurrent = d.step === chainStep;
                        return (
                          <g key={`low-${d.step}`}>
                            <circle
                              cx={cx}
                              cy={cy}
                              r={rPx}
                              fill="rgba(15, 118, 110, 0.17)"
                              stroke="#FFFFFF"
                              strokeWidth={isCurrent ? 3.8 : 2.6}
                            />
                            <circle
                              cx={cx}
                              cy={cy}
                              r={rPx}
                              fill="none"
                              stroke="var(--zcf-lower)"
                              strokeWidth={isCurrent ? 2.4 : 1.5}
                            />
                            <circle cx={cx} cy={cy} r="3.4" fill="var(--zcf-lower)" stroke="#FFFFFF" strokeWidth="1.2" />
                          </g>
                        );
                      })}

                    {/* 上側円板の鎖 */}
                    {(chainVis === 'both' || chainVis === 'upper') &&
                      CHAIN_UPPER_DISKS.slice(0, chainStep + 1).map((d) => {
                        const cx = chainMapX(d.re);
                        const cy = chainMapY(d.im);
                        const rPx = d.radius * chainScale;
                        const isCurrent = d.step === chainStep;
                        return (
                          <g key={`up-${d.step}`}>
                            <circle
                              cx={cx}
                              cy={cy}
                              r={rPx}
                              fill="rgba(30, 78, 140, 0.17)"
                              stroke="#FFFFFF"
                              strokeWidth={isCurrent ? 3.8 : 2.6}
                            />
                            <circle
                              cx={cx}
                              cy={cy}
                              r={rPx}
                              fill="none"
                              stroke="var(--zcf-upper)"
                              strokeWidth={isCurrent ? 2.4 : 1.5}
                            />
                            <circle cx={cx} cy={cy} r="3.4" fill="var(--zcf-upper)" stroke="#FFFFFF" strokeWidth="1.2" />
                          </g>
                        );
                      })}

                    {/* 中心を繋ぐ折れ線 */}
                    {(chainVis === 'both' || chainVis === 'upper') && chainStep >= 1 && (
                      <path
                        d={buildSvgPolyline(
                          CHAIN_UPPER_DISKS.slice(0, chainStep + 1).map((d) => ({ x: d.re, y: d.im })),
                          chainMapX,
                          chainMapY
                        )}
                        fill="none"
                        stroke="var(--zcf-upper)"
                        strokeWidth="1.8"
                        strokeDasharray="4,3"
                      />
                    )}
                    {(chainVis === 'both' || chainVis === 'lower') && chainStep >= 1 && (
                      <path
                        d={buildSvgPolyline(
                          CHAIN_LOWER_DISKS.slice(0, chainStep + 1).map((d) => ({ x: d.re, y: d.im })),
                          chainMapX,
                          chainMapY
                        )}
                        fill="none"
                        stroke="var(--zcf-lower)"
                        strokeWidth="1.8"
                        strokeDasharray="4,3"
                      />
                    )}

                    {/* (1, 2) 内の集積点列 a_n → 1.5 */}
                    {ACCUMULATION_POINTS.map((ax, idx) => (
                      <circle
                        key={`acc-${idx}`}
                        cx={chainMapX(ax)}
                        cy={chainMapY(0)}
                        r="2.8"
                        fill="var(--zcf-critical)"
                        stroke="#FFFFFF"
                        strokeWidth="1"
                      />
                    ))}

                    {/* 集積点 s₀ = 1.5 ラベル */}
                    <circle
                      cx={chainMapX(1.5)}
                      cy={chainMapY(0)}
                      r="4.6"
                      fill="var(--zcf-critical)"
                      stroke="#FFFFFF"
                      strokeWidth="1.6"
                    />
                    <text
                      x={chainDims.padL + chainDims.plotSize - 6}
                      y={chainMapY(0) - 10}
                      textAnchor="end"
                      fontSize={chainDims.tickFs - 0.5}
                      fontWeight="700"
                      fill="var(--text-main)"
                      stroke="var(--bg-main)"
                      strokeWidth="3.2"
                      paintOrder="stroke"
                    >
                      集積点 1.5 (D₀)
                    </text>

                    {/* 終点 s = 0.5 ラベル */}
                    {chainStep === 4 && (
                      <g>
                        <circle
                          cx={chainMapX(0.5)}
                          cy={chainMapY(0)}
                          r="5"
                          fill="var(--accent)"
                          stroke="#FFFFFF"
                          strokeWidth="1.8"
                        />
                        <text
                          x={chainMapX(0.5)}
                          y={chainMapY(0) + 17}
                          textAnchor="middle"
                          fontSize={chainDims.tickFs - 0.5}
                          fontWeight="700"
                          fill="var(--text-main)"
                          stroke="var(--bg-main)"
                          strokeWidth="3.2"
                          paintOrder="stroke"
                        >
                          合流点 0.5 (D₄)
                        </text>
                      </g>
                    )}

                    {/* 極 s = 1（× 印） */}
                    <g transform={`translate(${chainMapX(1)}, ${chainMapY(0)})`}>
                      <circle r="6.5" fill="var(--zcf-pole-halo)" stroke="#FFFFFF" strokeWidth="1.2" />
                      <line
                        x1="-4"
                        y1="-4"
                        x2="4"
                        y2="4"
                        stroke="var(--zcf-pole)"
                        strokeWidth="2.3"
                        strokeLinecap="round"
                      />
                      <line
                        x1="4"
                        y1="-4"
                        x2="-4"
                        y2="4"
                        stroke="var(--zcf-pole)"
                        strokeWidth="2.3"
                        strokeLinecap="round"
                      />
                    </g>

                    {/* 円板ラベル（D₁〜D₃：全円周・中心点・破線の前面に独立層で1回だけ描画） */}
                    <g>
                      {(chainVis === 'both' || chainVis === 'lower') &&
                        CHAIN_LOWER_DISKS.slice(0, chainStep + 1)
                          .filter((d) => d.step >= 1 && d.step <= 3)
                          .map((d) => (
                            <text
                              key={`low-label-${d.step}`}
                              x={chainMapX(d.re)}
                              y={chainMapY(d.im - 0.22)}
                              textAnchor="middle"
                              dominantBaseline="central"
                              fontSize={chainDims.tickFs}
                              fontWeight="700"
                              fill="var(--zcf-lower)"
                              stroke="var(--bg-main)"
                              strokeWidth="3.6"
                              strokeLinejoin="round"
                              paintOrder="stroke"
                            >
                              {d.label}
                            </text>
                          ))}
                      {(chainVis === 'both' || chainVis === 'upper') &&
                        CHAIN_UPPER_DISKS.slice(0, chainStep + 1)
                          .filter((d) => d.step >= 1 && d.step <= 3)
                          .map((d) => (
                            <text
                              key={`up-label-${d.step}`}
                              x={chainMapX(d.re)}
                              y={chainMapY(d.im + 0.22)}
                              textAnchor="middle"
                              dominantBaseline="central"
                              fontSize={chainDims.tickFs}
                              fontWeight="700"
                              fill="var(--zcf-upper)"
                              stroke="var(--bg-main)"
                              strokeWidth="3.6"
                              strokeLinejoin="round"
                              paintOrder="stroke"
                            >
                              {d.label}
                            </text>
                          ))}
                    </g>
                  </g>

                  <rect
                    x={chainDims.padL}
                    y={chainDims.padT}
                    width={chainDims.plotSize}
                    height={chainDims.plotSize}
                    fill="none"
                    stroke="var(--text-sub)"
                    strokeWidth="1.2"
                  />

                  <line
                    x1={chainMapX(0)}
                    y1={chainDims.padT - 2}
                    x2={chainMapX(1)}
                    y2={chainDims.padT - 2}
                    stroke="var(--accent)"
                    strokeWidth="3"
                  />
                  <text
                    x={chainMapX(0.5)}
                    y={chainDims.padT - 7}
                    textAnchor="middle"
                    fontSize={chainDims.tickFs - 0.5}
                    fontWeight="700"
                    fill="var(--zcf-critical)"
                  >
                    Re=1/2
                  </text>
                  <text
                    x={chainMapX(1)}
                    y={chainDims.padT - 7}
                    textAnchor="start"
                    dx="3"
                    fontSize={chainDims.tickFs - 0.5}
                    fontWeight="700"
                    fill="var(--zcf-boundary)"
                  >
                    Re=1
                  </text>

                  {[0, 0.5, 1, 1.5, 2].map((xv) => (
                    <g key={`cxt-${xv}`}>
                      <line
                        x1={chainMapX(xv)}
                        y1={chainDims.padT + chainDims.plotSize}
                        x2={chainMapX(xv)}
                        y2={chainDims.padT + chainDims.plotSize + 4}
                        stroke="var(--text-sub)"
                      />
                      <text
                        x={chainMapX(xv)}
                        y={chainDims.padT + chainDims.plotSize + 17}
                        textAnchor="middle"
                        fontSize={chainDims.tickFs}
                        fill="var(--text-sub)"
                      >
                        {formatAxisTick(xv)}
                      </text>
                    </g>
                  ))}

                  {[-1, -0.5, 0, 0.5, 1].map((yv) => (
                    <g key={`cyt-${yv}`}>
                      <line
                        x1={chainDims.padL - 4}
                        y1={chainMapY(yv)}
                        x2={chainDims.padL}
                        y2={chainMapY(yv)}
                        stroke="var(--text-sub)"
                      />
                      <text
                        x={chainDims.padL - 7}
                        y={chainMapY(yv) + 4}
                        textAnchor="end"
                        fontSize={chainDims.tickFs}
                        fill="var(--text-sub)"
                      >
                        {formatAxisTick(yv)}
                      </text>
                    </g>
                  ))}

                  <text
                    x={chainDims.padL + chainDims.plotSize * 0.5}
                    y={chainDims.H - 6}
                    textAnchor="middle"
                    fontSize={chainDims.labelFs}
                    fill="var(--text-sub)"
                  >
                    実部 σ = Re(s)
                  </text>
                  <text
                    x={13}
                    y={chainDims.padT + chainDims.plotSize * 0.5}
                    textAnchor="middle"
                    fontSize={chainDims.labelFs}
                    fill="var(--text-sub)"
                    transform={`rotate(-90 13 ${chainDims.padT + chainDims.plotSize * 0.5})`}
                  >
                    虚部 t = Im(s)
                  </text>
                </svg>
              </div>

              {bgStyle !== 'none' && (
                <div className="zcf-color-legend" aria-label="背景の色相と明度の凡例">
                  {bgStyle === 'phase' ? (
                    <div className="zcf-bar-block">
                      <div className="zcf-bar-label-row">
                        <span>色相：偏角 arg f(s)</span>
                        <span>明度：暗 = 零点・白 = 極</span>
                      </div>
                      <div className="zcf-hue-bar" />
                    </div>
                  ) : (
                    <div className="zcf-bar-block">
                      <div className="zcf-bar-label-row">
                        <span>明度：対数絶対値 log₂|f(s)|（2倍刻み等高線）</span>
                      </div>
                      <div className="zcf-mag-bar" />
                    </div>
                  )}
                </div>
              )}

              <div className="zcf-legend">
                <span className="zcf-legend-item">
                  <span
                    className="zcf-swatch-line"
                    style={{ backgroundColor: 'var(--zcf-upper)' }}
                    aria-hidden="true"
                  />
                  <span>上側円板鎖</span>
                </span>
                <span className="zcf-legend-item">
                  <span
                    className="zcf-swatch-line"
                    style={{ backgroundColor: 'var(--zcf-lower)' }}
                    aria-hidden="true"
                  />
                  <span>下側円板鎖</span>
                </span>
                <span className="zcf-legend-item">
                  <span
                    className="zcf-swatch-dot"
                    style={{ backgroundColor: 'var(--zcf-critical)' }}
                    aria-hidden="true"
                  />
                  <span>(1, 2) 内の集積点列 aₙ → 1.5</span>
                </span>
                <span className="zcf-legend-item">
                  <span className="zcf-swatch-pole" aria-hidden="true">×</span>
                  <span>極 s = 1</span>
                </span>
              </div>
            </div>

            {/* 右パネル：鎖の幾何条件と一致の定理の意味 */}
            <div className="zcf-plot-card">
              <div className="zcf-plot-head">
                <span className="zcf-plot-heading">各円板の安全半径と隣接重なりの確認</span>
                <span className="zcf-plot-note">
                  常に <MathInline tex="r_k < \min(\sigma_k, \lvert c_k - 1\rvert)" />
                </span>
              </div>

              <div className="zcf-mini-table">
                {CHAIN_UPPER_DISKS.map((du, idx) => {
                  const dl = CHAIN_LOWER_DISKS[idx];
                  const isActive = idx === chainStep;
                  const diskTitle =
                    idx === 0 || idx === 4
                      ? du.label
                      : chainVis === 'upper'
                        ? du.label
                        : chainVis === 'lower'
                          ? dl.label
                          : `${du.label} / ${dl.label}`;
                  const imStr =
                    idx === 0 || idx === 4
                      ? ''
                      : chainVis === 'upper'
                        ? `+ ${du.im.toFixed(2)}i`
                        : chainVis === 'lower'
                          ? `− ${Math.abs(dl.im).toFixed(2)}i`
                          : `± ${du.im.toFixed(2)}i`;
                  return (
                    <div
                      key={`chain-row-${idx}`}
                      className={`zcf-mini-row${isActive ? ' is-active' : ''}`}
                    >
                      <span>
                        <strong>
                          Step {idx}（{diskTitle}）
                        </strong>
                        ：中心{' '}
                        <span className="zcf-mono">
                          {du.re.toFixed(2)} {imStr}
                        </span>
                      </span>
                      <span className="zcf-mono">
                        r = {du.radius.toFixed(2)} &lt; {du.safeLimit.toFixed(3)}
                        {du.distFromPrev !== null && du.prevRadius !== null
                          ? ` ／ 間隔 ${du.distFromPrev.toFixed(3)} < r前(${du.prevRadius.toFixed(2)})`
                          : ''}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="zcf-insight-box">
                <strong>区間 <MathInline tex="(1, 2)" /> 内の集積点の意味（定理 7.1）：</strong>
                実軸区間 <MathInline tex="(1, 2)" /> 上の点列{' '}
                <MathInline tex="a_n = 1.5 + \frac{0.35}{n}" /> は円板{' '}
                <MathInline tex="D_0" /> の内点 <MathInline tex="s_0 = 1.5" /> に集積します。
                この点列上で一致する 2 つの正則関数は、一致の定理によりまず{' '}
                <MathInline tex="D_0" /> 全体で一致し、次に重なり領域{' '}
                <MathInline tex="D_k \cap D_{k+1}" />（空でない開集合ゆえ集積点を含む）を通じて鎖の先端まで必然的に一致します。
              </div>

              <div className="zcf-insight-box is-amber">
                <strong>数値参照についての明記：</strong>
                本図で上下の両経路の終点 <MathInline tex="s = 0.5" /> に表示される値は、
                <MathInline tex="\Omega_+" /> 上で既に一価正則であることが定理 7.5 で保証された
                <strong>同一の関数</strong>（オイラー＝マクローリン評価および{' '}
                <MathInline tex="\eta" /> 商）を参照したものです。各円板ごとに独立してべき級数を数値接続したものではありません。
              </div>
            </div>
          </div>

          {/* モード 2 下部：ステップ操作 & 中心値・終値読み取り */}
          <div className="zcf-bottom-grid">
            <div className="zcf-card">
              <h5 className="zcf-card-title">円板の鎖のステップ操作</h5>

              <div className="zcf-slider-block">
                <label className="zcf-slider-label" htmlFor={`${uid}-chain-step`}>
                  <span>鎖の進行ステップ（ステップ番号 0〜4）</span>
                  <span className="zcf-mono">Step {chainStep} / 4</span>
                </label>
                <input
                  id={`${uid}-chain-step`}
                  type="range"
                  className="zcf-slider"
                  min={0}
                  max={4}
                  step={1}
                  value={chainStep}
                  onChange={(e) => setChainStep(Number(e.target.value))}
                />
                <div className="zcf-preset-row">
                  {[0, 1, 2, 3, 4].map((st) => (
                    <button
                      key={`st-btn-${st}`}
                      type="button"
                      className={`zcf-chip-btn is-sm${chainStep === st ? ' is-active' : ''}`}
                      onClick={() => setChainStep(st)}
                    >
                      {st === 0 ? 'Step 0（D₀）' : st === 4 ? 'Step 4（合流）' : `Step ${st}`}
                    </button>
                  ))}
                </div>
              </div>

              <div className="zcf-control-group">
                <span className="zcf-option-label">表示する鎖：</span>
                <div className="zcf-preset-row">
                  <button
                    type="button"
                    className={`zcf-chip-btn is-sm${chainVis === 'both' ? ' is-active' : ''}`}
                    onClick={() => setChainVis('both')}
                  >
                    上下の両経路
                  </button>
                  <button
                    type="button"
                    className={`zcf-chip-btn is-sm${chainVis === 'upper' ? ' is-active' : ''}`}
                    onClick={() => setChainVis('upper')}
                  >
                    上側経路のみ
                  </button>
                  <button
                    type="button"
                    className={`zcf-chip-btn is-sm${chainVis === 'lower' ? ' is-active' : ''}`}
                    onClick={() => setChainVis('lower')}
                  >
                    下側経路のみ
                  </button>
                </div>
              </div>
            </div>

            <div className="zcf-card">
              <h5 className="zcf-card-title">
                現在ステップの中心値と終点 <MathInline tex="s = 0.5" /> の参照値
              </h5>
              <dl className="zcf-readout-list">
                {(chainStep === 0 || chainStep === 4) ? (
                  <div className="zcf-readout-row">
                    <dt className="zcf-readout-key">
                      現在ステップ中心 {chainActiveUpper.label}（
                      <span className="zcf-mono">
                        {chainActiveUpper.re.toFixed(2)} + 0.00i
                      </span>
                      ）
                    </dt>
                    <dd className="zcf-readout-val is-accent">
                      {formatComplex(
                        displayFunc === 'zeta' ? chainUpperEval.emZeta : chainUpperEval.emRemoved,
                        6
                      )}
                    </dd>
                  </div>
                ) : (
                  <>
                    {(chainVis === 'both' || chainVis === 'upper') && (
                      <div className="zcf-readout-row">
                        <dt className="zcf-readout-key">
                          上側中心 {chainActiveUpper.label}（
                          <span className="zcf-mono">
                            {chainActiveUpper.re.toFixed(2)} + {chainActiveUpper.im.toFixed(2)}i
                          </span>
                          ）
                        </dt>
                        <dd className="zcf-readout-val is-accent">
                          {formatComplex(
                            displayFunc === 'zeta' ? chainUpperEval.emZeta : chainUpperEval.emRemoved,
                            6
                          )}
                        </dd>
                      </div>
                    )}
                    {(chainVis === 'both' || chainVis === 'lower') && (
                      <div className="zcf-readout-row">
                        <dt className="zcf-readout-key">
                          下側中心 {chainActiveLower.label}（
                          <span className="zcf-mono">
                            {chainActiveLower.re.toFixed(2)} {chainActiveLower.im < 0 ? '−' : '+'}{' '}
                            {Math.abs(chainActiveLower.im).toFixed(2)}i
                          </span>
                          ）
                        </dt>
                        <dd className="zcf-readout-val is-teal">
                          {formatComplex(
                            displayFunc === 'zeta' ? chainLowerEval.emZeta : chainLowerEval.emRemoved,
                            6
                          )}
                        </dd>
                      </div>
                    )}
                  </>
                )}
                <div className="zcf-readout-row">
                  <dt className="zcf-readout-key">
                    合流終点 <MathInline tex="s = 0.5" /> の同一一価関数値
                  </dt>
                  <dd className="zcf-readout-val">
                    {formatComplex(
                      displayFunc === 'zeta' ? chainEndEval.emZeta : chainEndEval.emRemoved,
                      6
                    )}
                  </dd>
                </div>
              </dl>

              {renderCompareBox(activeCompareEval, chainCompareTarget.desc)}
            </div>
          </div>
        </>
      )}

      {/* ====================================================================
          モード 3：臨界線プロファイル
          ==================================================================== */}
      {mode === 'critical' && (
        <>
          <div className="zcf-panels-grid">
            {/* 左パネル：|ζ(1/2 + it)| グラフ */}
            <div className="zcf-plot-card">
              <div className="zcf-plot-head">
                <span className="zcf-plot-heading">
                  臨界線上の絶対値{' '}
                  {displayFunc === 'zeta' ? (
                    <MathInline tex="\lvert\zeta(\frac{1}{2} + it)\rvert" />
                  ) : (
                    <MathInline tex="\lvert(s - 1)\zeta(\frac{1}{2} + it)\rvert" />
                  )}{' '}
                  （<MathInline tex="t \in [0, 35]" />）
                </span>
                <span className="zcf-plot-note">タップ・ドラッグで t を移動</span>
              </div>

              <svg
                ref={critSvgRef}
                className="zcf-svg is-interactive"
                viewBox={`0 0 ${critLeftDims.W} ${critLeftDims.H}`}
                role="img"
                aria-label="臨界線 s = 1/2 + it（t は 0 から 35）上の絶対値曲線と最初の 3 つの非自明零点の位置"
                onPointerDown={handleCritPointerDown}
                onPointerMove={handleCritPointerMove}
                onPointerUp={handleCritPointerUp}
                onPointerCancel={handleCritPointerUp}
              >
                <defs>
                  <clipPath id={critLeftClipId}>
                    <rect
                      x={critLeftDims.padL}
                      y={critLeftDims.padT}
                      width={critLeftPlotW}
                      height={critLeftPlotH}
                    />
                  </clipPath>
                </defs>

                <rect
                  x={critLeftDims.padL}
                  y={critLeftDims.padT}
                  width={critLeftPlotW}
                  height={critLeftPlotH}
                  fill="var(--bg-sub)"
                />

                {critLeftChart.yTicks.map((yv) => {
                  const py = critLeftChart.mapY(yv);
                  return (
                    <g key={`cly-${yv}`}>
                      <line
                        x1={critLeftDims.padL}
                        y1={py}
                        x2={critLeftDims.padL + critLeftPlotW}
                        y2={py}
                        stroke="var(--zcf-grid)"
                      />
                      <text
                        x={critLeftDims.padL - 7}
                        y={py + 4}
                        textAnchor="end"
                        fontSize={critLeftDims.tickFs}
                        fill="var(--text-sub)"
                      >
                        {formatAxisTick(yv)}
                      </text>
                    </g>
                  );
                })}

                {critLeftChart.xTicks.map((xv) => {
                  const px = critLeftChart.mapX(xv);
                  return (
                    <g key={`clx-${xv}`}>
                      <line
                        x1={px}
                        y1={critLeftDims.padT}
                        x2={px}
                        y2={critLeftDims.padT + critLeftPlotH}
                        stroke="var(--zcf-grid)"
                      />
                      <text
                        x={px}
                        y={critLeftDims.padT + critLeftPlotH + 17}
                        textAnchor="middle"
                        fontSize={critLeftDims.tickFs}
                        fill="var(--text-sub)"
                      >
                        {xv}
                      </text>
                    </g>
                  );
                })}

                {/* 最初の 3 零点の縦破線と上部ラベル（重なり防止） */}
                {CRITICAL_ZEROS.map((z, idx) => {
                  const zx = critLeftChart.mapX(z.t);
                  const labelY = isCompact && idx === 1 ? critLeftDims.padT - 13 : critLeftDims.padT - 6;
                  return (
                    <g key={`cz-${z.index}`}>
                      <line
                        x1={zx}
                        y1={critLeftDims.padT}
                        x2={zx}
                        y2={critLeftDims.padT + critLeftPlotH}
                        stroke="var(--zcf-critical)"
                        strokeWidth="1.3"
                        strokeDasharray="4,3"
                      />
                      <text
                        x={zx}
                        y={labelY}
                        textAnchor="middle"
                        fontSize={critLeftDims.tickFs - 0.5}
                        fontWeight="700"
                        fill="var(--zcf-critical)"
                      >
                        {z.label}
                      </text>
                    </g>
                  );
                })}

                <g clipPath={`url(#${critLeftClipId})`}>
                  <path
                    d={critLeftChart.curvePath}
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="2.1"
                    strokeLinejoin="round"
                  />

                  {/* 最初の 3 零点の底部点マーカー */}
                  {CRITICAL_ZEROS.map((z) => (
                    <circle
                      key={`cz-dot-${z.index}`}
                      cx={critLeftChart.mapX(z.t)}
                      cy={critLeftChart.mapY(0)}
                      r="3.8"
                      fill="var(--zcf-critical)"
                      stroke="var(--bg-main)"
                      strokeWidth="1.2"
                    />
                  ))}

                  {/* 現在の観測位置 t */}
                  <line
                    x1={critLeftChart.mapX(critT)}
                    y1={critLeftDims.padT}
                    x2={critLeftChart.mapX(critT)}
                    y2={critLeftDims.padT + critLeftPlotH}
                    stroke="var(--zcf-pole)"
                    strokeWidth="1.5"
                    strokeOpacity="0.8"
                  />
                  {(() => {
                    const v =
                      displayFunc === 'zeta' ? criticalEval.emZeta : criticalEval.emRemoved;
                    if (!v || !Number.isFinite(v.re) || !Number.isFinite(v.im)) return null;
                    const mag = Math.hypot(v.re, v.im);
                    return (
                      <circle
                        cx={critLeftChart.mapX(critT)}
                        cy={critLeftChart.mapY(mag)}
                        r="5.2"
                        fill="var(--zcf-pole)"
                        stroke="var(--bg-main)"
                        strokeWidth="1.8"
                      />
                    );
                  })()}
                </g>

                <rect
                  x={critLeftDims.padL}
                  y={critLeftDims.padT}
                  width={critLeftPlotW}
                  height={critLeftPlotH}
                  fill="none"
                  stroke="var(--text-sub)"
                  strokeWidth="1.2"
                />

                <text
                  x={critLeftDims.padL + critLeftPlotW * 0.5}
                  y={critLeftDims.H - 6}
                  textAnchor="middle"
                  fontSize={critLeftDims.labelFs}
                  fill="var(--text-sub)"
                >
                  虚部 t（s = 1/2 + it）
                </text>
                <text
                  x={14}
                  y={critLeftDims.padT + critLeftPlotH * 0.5}
                  textAnchor="middle"
                  fontSize={critLeftDims.labelFs}
                  fill="var(--text-sub)"
                  transform={`rotate(-90 14 ${critLeftDims.padT + critLeftPlotH * 0.5})`}
                >
                  {displayFunc === 'zeta' ? '|ζ(1/2 + it)|' : '|(s − 1)ζ(1/2 + it)|'}
                </text>
              </svg>

              <div className="zcf-legend">
                <span className="zcf-legend-item">
                  <span
                    className="zcf-swatch-line"
                    style={{ backgroundColor: 'var(--accent)' }}
                    aria-hidden="true"
                  />
                  <span>絶対値曲線</span>
                </span>
                <span className="zcf-legend-item">
                  <span
                    className="zcf-swatch-dashed"
                    style={{ color: 'var(--zcf-critical)' }}
                    aria-hidden="true"
                  />
                  <span>最初の 3 非自明零点 γ₁, γ₂, γ₃</span>
                </span>
                <span className="zcf-legend-item">
                  <span
                    className="zcf-swatch-dot"
                    style={{ backgroundColor: 'var(--zcf-pole)' }}
                    aria-hidden="true"
                  />
                  <span>現在の観測点 t</span>
                </span>
              </div>
            </div>

            {/* 右パネル：臨界線上の複素軌跡 */}
            <div className="zcf-plot-card">
              <div className="zcf-plot-head">
                <span className="zcf-plot-heading">
                  複素平面上の軌跡{' '}
                  {displayFunc === 'zeta' ? (
                    <MathInline tex="\zeta(\frac{1}{2} + i\tau)" />
                  ) : (
                    <MathInline tex="(s - 1)\zeta(\frac{1}{2} + i\tau)" />
                  )}
                </span>
                <span className="zcf-plot-note">零点で原点 0 を通過</span>
              </div>

              <svg
                className="zcf-svg"
                viewBox={`0 0 ${critRightChart.dims.W} ${critRightChart.dims.H}`}
                role="img"
                aria-label="臨界線に沿った複素値軌跡。非自明零点で原点 0 を通過します"
              >
                <defs>
                  <clipPath id={critRightClipId}>
                    <rect
                      x={critRightChart.dims.padL}
                      y={critRightChart.dims.padT}
                      width={critRightChart.plotW}
                      height={critRightChart.plotH}
                    />
                  </clipPath>
                </defs>

                <rect
                  x={critRightChart.dims.padL}
                  y={critRightChart.dims.padT}
                  width={critRightChart.plotW}
                  height={critRightChart.plotH}
                  fill="var(--bg-sub)"
                />

                {critRightChart.xTicks.map((xv) => {
                  const px = critRightChart.mapX(xv);
                  return (
                    <g key={`crx-${xv}`}>
                      <line
                        x1={px}
                        y1={critRightChart.dims.padT}
                        x2={px}
                        y2={critRightChart.dims.padT + critRightChart.plotH}
                        stroke={Math.abs(xv) < 1e-9 ? 'var(--zcf-axis)' : 'var(--zcf-grid)'}
                      />
                      <text
                        x={px}
                        y={critRightChart.dims.padT + critRightChart.plotH + 17}
                        textAnchor="middle"
                        fontSize={critRightChart.dims.tickFs}
                        fill="var(--text-sub)"
                      >
                        {formatAxisTick(xv)}
                      </text>
                    </g>
                  );
                })}

                {critRightChart.yTicks.map((yv) => {
                  const py = critRightChart.mapY(yv);
                  return (
                    <g key={`cry-${yv}`}>
                      <line
                        x1={critRightChart.dims.padL}
                        y1={py}
                        x2={critRightChart.dims.padL + critRightChart.plotW}
                        y2={py}
                        stroke={Math.abs(yv) < 1e-9 ? 'var(--zcf-axis)' : 'var(--zcf-grid)'}
                      />
                      <text
                        x={critRightChart.dims.padL - 7}
                        y={py + 4}
                        textAnchor="end"
                        fontSize={critRightChart.dims.tickFs}
                        fill="var(--text-sub)"
                      >
                        {formatAxisTick(yv)}
                      </text>
                    </g>
                  );
                })}

                <g clipPath={`url(#${critRightClipId})`}>
                  {/* 全体軌跡（薄） */}
                  <path
                    d={critRightChart.allPath}
                    fill="none"
                    stroke="var(--text-sub)"
                    strokeOpacity="0.22"
                    strokeWidth="1.2"
                  />
                  {/* [0, t] の到達軌跡 */}
                  <path
                    d={critRightChart.upToPath}
                    fill="none"
                    stroke="var(--accent)"
                    strokeOpacity="0.52"
                    strokeWidth="1.6"
                  />
                  {/* 直近区間 [max(0, t-5), t] の強調軌跡 */}
                  <path
                    d={critRightChart.recentPath}
                    fill="none"
                    stroke="var(--zcf-lower)"
                    strokeWidth="2.6"
                    strokeLinejoin="round"
                  />

                  {/* 原点 0（零点の目印） */}
                  <circle
                    cx={critRightChart.mapX(0)}
                    cy={critRightChart.mapY(0)}
                    r="4.5"
                    fill="none"
                    stroke="var(--zcf-critical)"
                    strokeWidth="2"
                  />

                  {/* 現在点 */}
                  {critRightChart.activeVal && (
                    <circle
                      cx={critRightChart.mapX(critRightChart.activeVal.re)}
                      cy={critRightChart.mapY(critRightChart.activeVal.im)}
                      r="5.5"
                      fill="var(--zcf-pole)"
                      stroke="var(--bg-main)"
                      strokeWidth="1.8"
                    />
                  )}
                </g>

                <rect
                  x={critRightChart.dims.padL}
                  y={critRightChart.dims.padT}
                  width={critRightChart.plotW}
                  height={critRightChart.plotH}
                  fill="none"
                  stroke="var(--text-sub)"
                  strokeWidth="1.2"
                />

                <text
                  x={critRightChart.dims.padL + critRightChart.plotW * 0.5}
                  y={critRightChart.dims.H - 6}
                  textAnchor="middle"
                  fontSize={critRightChart.dims.labelFs}
                  fill="var(--text-sub)"
                >
                  {displayFunc === 'zeta' ? 'Re ζ(1/2 + iτ)' : 'Re ((s−1)ζ(1/2 + iτ))'}
                </text>
                <text
                  x={14}
                  y={critRightChart.dims.padT + critRightChart.plotH * 0.5}
                  textAnchor="middle"
                  fontSize={critRightChart.dims.labelFs}
                  fill="var(--text-sub)"
                  transform={`rotate(-90 14 ${critRightChart.dims.padT + critRightChart.plotH * 0.5})`}
                >
                  {displayFunc === 'zeta' ? 'Im ζ(1/2 + iτ)' : 'Im ((s−1)ζ(1/2 + iτ))'}
                </text>
              </svg>

              <div className="zcf-legend">
                <span className="zcf-legend-item">
                  <span
                    className="zcf-swatch-line"
                    style={{ backgroundColor: 'var(--zcf-lower)' }}
                    aria-hidden="true"
                  />
                  <span>直近軌跡（幅 Δt = 5）</span>
                </span>
                <span className="zcf-legend-item">
                  <span
                    className="zcf-swatch-dot"
                    style={{
                      backgroundColor: 'transparent',
                      border: '2px solid var(--zcf-critical)'
                    }}
                    aria-hidden="true"
                  />
                  <span>原点 0 + 0i（零点）</span>
                </span>
              </div>
            </div>
          </div>

          {/* モード 3 下部：操作 & 零点チェック・比較 */}
          <div className="zcf-bottom-grid">
            <div className="zcf-card">
              <h5 className="zcf-card-title">臨界線上の観測点と最初の 3 零点</h5>

              <div className="zcf-slider-block">
                <label className="zcf-slider-label" htmlFor={`${uid}-crit-t-slider`}>
                  <span>
                    虚部 <MathInline tex="t \in [0, 35]" />（<MathInline tex="s = \frac{1}{2} + it" />）
                  </span>
                  <span className="zcf-mono">t = {critT.toFixed(6)}</span>
                </label>
                <input
                  id={`${uid}-crit-t-slider`}
                  type="range"
                  className="zcf-slider"
                  min={0}
                  max={35}
                  step="any"
                  value={critT}
                  onChange={(e) => {
                    const rounded = Math.round(Number(e.target.value) * 20) / 20;
                    setCritT(clamp(rounded, 0, 35));
                  }}
                />
                <div className="zcf-preset-row">
                  {CRITICAL_PRESETS.map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      className={`zcf-chip-btn is-sm${Math.abs(critT - p.t) < 1e-4 ? ' is-active' : ''}`}
                      onClick={() => setCritT(p.t)}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="zcf-control-group">
                <span className="zcf-option-label">最初の 3 つの非自明零点位置での数値計算：</span>
                <div className="zcf-mini-table">
                  {criticalZeroEvals.map((item) => {
                    const mag = item.evalRes.emZeta
                      ? Math.hypot(item.evalRes.emZeta.re, item.evalRes.emZeta.im)
                      : null;
                    const active = Math.abs(critT - item.t) < 1e-4;
                    return (
                      <div
                        key={`zrow-${item.index}`}
                        className={`zcf-mini-row${active ? ' is-active' : ''}`}
                      >
                        <button
                          type="button"
                          className={`zcf-chip-btn is-sm${active ? ' is-active' : ''}`}
                          onClick={() => setCritT(item.t)}
                        >
                          {item.label} ≈ {item.t.toFixed(10)}
                        </button>
                        <span className="zcf-mono">
                          |ζ| ≈ {formatDiff(mag)}
                          {showCompare ? ` ／ |EM−η商| = ${formatDiff(item.evalRes.diffZeta)}` : ''}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="zcf-card">
              <h5 className="zcf-card-title">
                臨界線上の観測点 <MathInline tex="s = \frac{1}{2} + it" /> の数値読み取り
              </h5>
              <dl className="zcf-readout-list">
                <div className="zcf-readout-row">
                  <dt className="zcf-readout-key">観測点</dt>
                  <dd className="zcf-readout-val">0.50000 + {critT.toFixed(6)}i</dd>
                </div>
                <div className="zcf-readout-row">
                  <dt className="zcf-readout-key">
                    <MathInline tex="\zeta(\frac{1}{2} + it)" />（EM 評価）
                  </dt>
                  <dd className="zcf-readout-val is-accent">
                    {formatComplex(criticalEval.emZeta, 6)}
                  </dd>
                </div>
                <div className="zcf-readout-row">
                  <dt className="zcf-readout-key">
                    <MathInline tex="\lvert\zeta(\frac{1}{2} + it)\rvert" />
                  </dt>
                  <dd className="zcf-readout-val is-amber">
                    {criticalEval.emZeta
                      ? formatDiff(Math.hypot(criticalEval.emZeta.re, criticalEval.emZeta.im))
                      : '—'}
                  </dd>
                </div>
                <div className="zcf-readout-row">
                  <dt className="zcf-readout-key">
                    <MathInline tex="(s - 1)\zeta(\frac{1}{2} + it)" />
                  </dt>
                  <dd className="zcf-readout-val is-teal">
                    {formatComplex(criticalEval.emRemoved, 6)}
                  </dd>
                </div>
                <div className="zcf-readout-row">
                  <dt className="zcf-readout-key">
                    偏角 <MathInline tex="\arg\zeta(\frac{1}{2} + it)" />
                  </dt>
                  <dd className="zcf-readout-val">{formatArg(criticalEval.emZeta)}</dd>
                </div>
              </dl>

              <p className="zcf-compare-note" style={{ marginTop: 8, marginBottom: 0 }}>
                ※ 厳密な零点 <MathInline tex="\zeta(s) = 0" /> そのものでは偏角{' '}
                <MathInline tex="\arg\zeta(s)" /> は定義できません。零点付近で表示される偏角は零点からわずかにずれた点での値です。
              </p>

              {renderCompareBox(activeCompareEval, '現在の臨界線上の観測点')}
            </div>
          </div>
        </>
      )}

      {/* 数値実験であることの明示（必須注記） */}
      <p className="zcf-disclaimer">
        ※ 本図解が表示する <MathInline tex="\zeta(s)" />・<MathInline tex="(s - 1)\zeta(s)" />・
        <MathInline tex="\eta(s)/(1 - 2^{1-s})" />{' '}
        の数値および色相地図・曲線は、倍精度浮動小数点数による有限打ち切り近似（オイラー＝マクローリン公式および交代ゼータ商）を用いた数値実験であり、一致の定理（定理 7.1）、解析接続の正則性・一意性（定理 7.5）、および非自明零点の存在・位置の厳密な数学的証明を代替するものではありません。
      </p>
    </section>
  );
}
