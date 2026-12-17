/**
 * 第IV部・第V部 対話型図解 25.1（ヴェイユ型平滑化明示公式）および
 * 対話型図解 27.1（非自明零点の波形重ね合わせ）で共用する数値計算モジュール。
 *
 * 外部通信・重いトップレベル初期化を行わず、純粋な TypeScript（ES2020）で完結する。
 */

/** 素数冪とフォン・マンゴルト関数値 $\Lambda(p^k) = \log p$ の組。 */
export interface PrimePower {
  n: number;
  lambda: number;
}

/** 図解 25.1 の素数側スパイク描画用の各点データ。 */
export interface WeilSpike {
  n: number;
  lambda: number;
  weight: number;
  window: number;
}

/** ヴェイユ型平滑化明示公式で選択できる試験窓関数の種別。 */
export type WeilWindowKind = 'gaussian' | 'bump';

/** ヴェイユ型平滑化明示公式の両辺および部分和の内訳。 */
export interface WeilTermsResult {
  prime: number;
  cutoff: number;
  poles: number;
  gamma: number;
  waves: number[];
  partial: number[];
  spikes: WeilSpike[];
}

/**
 * リーマン・ゼータ関数の上半平面における最初の 100 個の非自明零点虚部 $\gamma_1, \dots, \gamma_{100}$。
 * LMFDB (https://www.lmfdb.org/zeros/zeta/list?limit=100) と全件照合済み（誤差 $5 \times 10^{-11}$ 以内）。
 */
export const ZERO_HEIGHTS: readonly number[] = [
  14.1347251417, 21.0220396388, 25.0108575801, 30.4248761259, 32.9350615877,
  37.5861781588, 40.9187190121, 43.3270732809, 48.0051508812, 49.7738324777,
  52.9703214777, 56.4462476971, 59.3470440026, 60.8317785246, 65.1125440481,
  67.0798105295, 69.5464017112, 72.0671576745, 75.7046906991, 77.1448400689,
  79.3373750202, 82.9103808541, 84.7354929805, 87.4252746131, 88.8091112076,
  92.4918992706, 94.6513440405, 95.8706342282, 98.8311942182, 101.3178510057,
  103.7255380405, 105.4466230523, 107.1686111843, 111.0295355432, 111.874659177,
  114.3202209155, 116.2266803209, 118.790782866, 121.3701250024, 122.9468292936,
  124.2568185543, 127.5166838796, 129.5787042, 131.0876885309, 133.497737203,
  134.7565097534, 138.1160420545, 139.7362089521, 141.123707404, 143.1118458076,
  146.0009824868, 147.4227653426, 150.0535204208, 150.9252576122, 153.0246938112,
  156.1129092942, 157.5975918176, 158.8499881714, 161.1889641376, 163.0307096872,
  165.5370691879, 167.1844399782, 169.0945154156, 169.9119764794, 173.4115365196,
  174.7541915234, 176.4414342977, 178.3774077761, 179.9164840203, 182.2070784844,
  184.8744678484, 185.5987836777, 187.2289225835, 189.416158656, 192.0266563607,
  193.0797266038, 195.2653966795, 196.876481841, 198.0153096763, 201.2647519437,
  202.4935945141, 204.1896718031, 205.3946972022, 207.9062588878, 209.5765097169,
  211.6908625954, 213.3479193597, 214.5470447835, 216.1695385083, 219.067596349,
  220.7149188393, 221.4307055547, 224.0070002546, 224.9833246696, 227.4214442797,
  229.3374133055, 231.2501887005, 231.9872352532, 233.6934041789, 236.5242296658,
];

/** オイラー・マスケローニ定数 $\gamma_{\mathrm{E}}$（IEEE-754 倍精度）。 */
const EULER_GAMMA = 0.57721566490153286;

/** ガウス・ルジャンドル求積（32点）の正の半区間分点と重み。 */
interface HalfGaussLegendreRule {
  readonly posNodes: Float64Array;
  readonly posWeights: Float64Array;
}

/** バンプ関数変換用の $[0, 1]$ 上複合求積テーブル（対称性により $[-1, 1]$ の 32 分割×32 点と等価）。 */
interface BumpQuadratureTable {
  readonly nodes: Float64Array;
  readonly weightedBump: Float64Array;
}

/** 素数冪テーブルの遅延メモ化キャッシュ。 */
let cachedPrimeLimit = 0;
let cachedPrimePowers: PrimePower[] = [];

/** 32 点ガウス・ルジャンドル則の遅延キャッシュ。 */
let cachedGL32: HalfGaussLegendreRule | null = null;

/** バンプ関数用 $[0, 1]$ 複合求積テーブルの遅延キャッシュ。 */
let cachedBumpTable: BumpQuadratureTable | null = null;

/**
 * 32 点ガウス・ルジャンドル求積の正の分点と重みをルジャンドル多項式 $P_{32}(x)$ の
 * 3項漸化式とニュートン法から倍精度で構築し、遅延キャッシュする。
 */
function getGL32(): HalfGaussLegendreRule {
  if (cachedGL32 !== null) {
    return cachedGL32;
  }

  const order = 32;
  const half = order / 2;
  const posNodes = new Float64Array(half);
  const posWeights = new Float64Array(half);

  for (let i = 1; i <= half; i++) {
    let x = Math.cos((Math.PI * (i - 0.25)) / (order + 0.5));
    let dp = 0;

    for (let iter = 0; iter < 20; iter++) {
      let pPrev = 1;
      let pCurr = x;
      for (let k = 2; k <= order; k++) {
        const pNext = ((2 * k - 1) * x * pCurr - (k - 1) * pPrev) / k;
        pPrev = pCurr;
        pCurr = pNext;
      }
      dp = (order * (x * pCurr - pPrev)) / (x * x - 1);
      const step = pCurr / dp;
      x -= step;
      if (Math.abs(step) <= 2.5e-16) {
        break;
      }
    }

    posNodes[i - 1] = x;
    posWeights[i - 1] = 2 / ((1 - x * x) * dp * dp);
  }

  cachedGL32 = { posNodes, posWeights };
  return cachedGL32;
}

/**
 * 閉区間 $[a, b]$ 上の 1 次元積分を 32 点ガウス・ルジャンドル則（対称分点対）で評価する。
 */
function integrateGL32(fn: (x: number) => number, a: number, b: number): number {
  const { posNodes, posWeights } = getGL32();
  const mid = 0.5 * (a + b);
  const halfLen = 0.5 * (b - a);
  let sum = 0;

  for (let i = 0; i < posNodes.length; i++) {
    const dx = halfLen * posNodes[i];
    sum += posWeights[i] * (fn(mid - dx) + fn(mid + dx));
  }

  return halfLen * sum;
}

/**
 * コンパクト台バンプ関数 $b(v) = \exp(-1 / (1 - v^2))$（$|v| < 1$、外側で $0$）を評価する。
 */
function bumpKernel(v: number): number {
  const v2 = v * v;
  if (v2 >= 1) {
    return 0;
  }
  return Math.exp(-1 / (1 - v2));
}

/**
 * バンプ関数 $b(v)$ の偶対称性を利用し、$[0, 1]$ を 16 分割×32 点ガウス・ルジャンドル
 * （$[-1, 1]$ 全体では 32 分割×32 点と等価）で前計算した分点・重み付きバンプ値テーブルを返す。
 * 最大位相 $\gamma_{100} w \approx 355$ でも 1 パネルあたり約 3.5 波長を 32 点で十分解像する。
 */
function getBumpQuadratureTable(): BumpQuadratureTable {
  if (cachedBumpTable !== null) {
    return cachedBumpTable;
  }

  const { posNodes, posWeights } = getGL32();
  const panels = 16;
  const panelWidth = 1 / panels;
  const halfWidth = 0.5 * panelWidth;
  const pointsPerPanel = posNodes.length * 2;
  const total = panels * pointsPerPanel;

  const nodes = new Float64Array(total);
  const weightedBump = new Float64Array(total);

  let idx = 0;
  for (let p = 0; p < panels; p++) {
    const mid = (p + 0.5) * panelWidth;
    for (let i = 0; i < posNodes.length; i++) {
      const dx = halfWidth * posNodes[i];
      const wScaled = halfWidth * posWeights[i];

      const vLeft = mid - dx;
      nodes[idx] = vLeft;
      weightedBump[idx] = wScaled * bumpKernel(vLeft);
      idx++;

      const vRight = mid + dx;
      nodes[idx] = vRight;
      weightedBump[idx] = wScaled * bumpKernel(vRight);
      idx++;
    }
  }

  cachedBumpTable = { nodes, weightedBump };
  return cachedBumpTable;
}

/**
 * 指定上限以下の素数冪をキャッシュに用意し、該当範囲の要素数を二分探索で返す内部補助関数。
 */
function ensurePrimePowers(maxN: number): { list: readonly PrimePower[]; count: number } {
  if (!Number.isFinite(maxN) || maxN < 2) {
    return { list: cachedPrimePowers, count: 0 };
  }

  if (maxN > cachedPrimeLimit) {
    const isComposite = new Uint8Array(maxN + 1);
    for (let p = 2; p * p <= maxN; p++) {
      if (isComposite[p] === 0) {
        for (let m = p * p; m <= maxN; m += p) {
          isComposite[m] = 1;
        }
      }
    }

    const result: PrimePower[] = [];
    for (let p = 2; p <= maxN; p++) {
      if (isComposite[p] !== 0) {
        continue;
      }
      const logP = Math.log(p);
      let pk = p;
      while (pk <= maxN) {
        result.push({ n: pk, lambda: logP });
        if (pk > maxN / p) {
          break;
        }
        pk *= p;
      }
    }

    result.sort((a, b) => a.n - b.n);
    cachedPrimePowers = result;
    cachedPrimeLimit = maxN;
  }

  let lo = 0;
  let hi = cachedPrimePowers.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (cachedPrimePowers[mid].n <= maxN) {
      lo = mid + 1;
    } else {
      hi = mid;
    }
  }

  return { list: cachedPrimePowers, count: lo };
}

/**
 * エラトステネスの篩により `limit` 以下のすべての素数冪 $n = p^k$ を昇順で列挙し、
 * フォン・マンゴルト関数値 $\Lambda(p^k) = \log p$ とともに返す（内部キャッシュをメモ化利用）。
 *
 * @param limit 探索する上限値（小数指定時は切り捨て整数以下を列挙）
 * @returns 昇順に並んだ `{ n, lambda }` の配列
 */
export function primePowers(limit: number): { n: number; lambda: number }[] {
  const maxN = Math.floor(limit);
  const { list, count } = ensurePrimePowers(maxN);
  const out: { n: number; lambda: number }[] = new Array(count);
  for (let i = 0; i < count; i++) {
    const item = list[i];
    out[i] = { n: item.n, lambda: item.lambda };
  }
  return out;
}

/**
 * フォン・マンゴルトの明示公式（第27章 命題 27.1 / 図解 27.1）における、
 * 共役な非自明零点 1 対 $\rho = \beta + i\gamma, \bar{\rho} = \beta - i\gamma$ の実振動波
 * $W_\rho(x) = -\left(\frac{x^\rho}{\rho} + \frac{x^{\bar{\rho}}}{\bar{\rho}}\right)
 *  = -\frac{2 x^\beta}{\sqrt{\beta^2 + \gamma^2}} \sin\!\left(\gamma \log x + \operatorname{atan2}(\beta, \gamma)\right)$
 * を計算する。
 *
 * @param x 評価点（$x > 0$）
 * @param beta 零点の実部 $\beta$
 * @param gamma 零点の虚部 $\gamma$
 * @returns 共役対 1 組の寄与 $W_\rho(x)$
 */
export function wave(x: number, beta: number, gamma: number): number {
  const radius = Math.hypot(beta, gamma);
  if (!(x > 0) || !Number.isFinite(x) || radius === 0) {
    return 0;
  }
  return ((-2 * Math.pow(x, beta)) / radius) * Math.sin(gamma * Math.log(x) + Math.atan2(beta, gamma));
}

/**
 * ヴェイユ型平滑化明示公式（第25章 定理 25.1 (2)）のガンマ項
 * $I_\Gamma(h) = \frac{1}{2\pi}\int_{-\infty}^{\infty} \Phi\!\left(\frac{1}{2} - it\right)
 *   \left(\operatorname{Re}\frac{\Gamma'}{\Gamma}\!\left(\frac{1}{4} + \frac{it}{2}\right) - \log\pi\right) dt$
 * を、素数和や零点和に一切依存しない独立な実積分として精密評価する。
 *
 * 式の由来:
 * 1. ディガンマ関数のガウス／ディリクレ積分表示（$\operatorname{Re}(z) > 0$）
 *    $\frac{\Gamma'(z)}{\Gamma(z)} = -\gamma_{\mathrm{E}} + \int_0^\infty \frac{e^{-v} - e^{-zv}}{1 - e^{-v}}\,dv$
 *    に $z = \frac{1}{4} + \frac{it}{2}$ を代入して実部をとると、
 *    $\operatorname{Re}\frac{\Gamma'}{\Gamma}\!\left(\frac{1}{4} + \frac{it}{2}\right) - \log\pi
 *      = -(\gamma_{\mathrm{E}} + \log\pi) + \int_0^\infty \frac{e^{-v} - e^{-v/4}\cos(tv/2)}{1 - e^{-v}}\,dv$。
 * 2. $\Phi(\frac{1}{2} - it) = \int_{-\infty}^\infty h(u)e^{-itu}\,du$ に対するフーリエ反転
 *    $\frac{1}{2\pi}\int_{-\infty}^\infty \Phi(\frac{1}{2} - it)\,dt = h(0)$、
 *    $\frac{1}{2\pi}\int_{-\infty}^\infty \Phi(\frac{1}{2} - it)\cos(tv/2)\,dt = \frac{h(v/2) + h(-v/2)}{2}$
 *    および積分順序交換により、独立な実積分表示
 *    $I_\Gamma(h) = -(\gamma_{\mathrm{E}} + \log\pi)h(0)
 *      + \int_0^\infty \frac{e^{-v}h(0) - e^{-v/4}\,(h(v/2) + h(-v/2))/2}{1 - e^{-v}}\,dv$
 *    を得る。
 * 3. $v \to 0+$ では $g(v) := \frac{h(v/2) + h(-v/2)}{2}$ が偶関数で $g(v) = h(0) + O(v^2)$ となるため、
 *    分子は $-\frac{3}{4}h(0)v + O(v^2)$、分母は $1 - e^{-v} = v + O(v^2)$ となり、
 *    被積分関数の $v = 0$ 極限は $-\frac{3}{4}h(0)$ に連続接続される。
 *
 * @param kind 窓関数種別
 * @param u0 窓中心 $u_0$
 * @param width 窓幅 $w > 0$
 * @param evalWindow 試験関数 $h(u)$
 * @returns ガンマ項 $I_\Gamma(h)$ の独立数値積分値
 */
function computeGammaTerm(
  kind: WeilWindowKind,
  u0: number,
  width: number,
  evalWindow: (u: number) => number,
): number {
  const h0 = evalWindow(0);
  const absU0 = Math.abs(u0);
  const supportReach = kind === 'bump' ? 2 * (absU0 + width) : 2 * (absU0 + 6 * width);
  const vMax = Math.max(50, supportReach);

  // 基礎分割点（v=0 付近から指数減衰域まで）に、h(±v/2) の窓中心・端点をすべて合流させる
  const rawBreaks: number[] = [0, 0.25, 0.75, 1.5, 3, 5, 8, 12, 18, 26, 36, 50, vMax];
  if (vMax > 50) {
    for (let x = 62; x < vMax; x += 12) {
      rawBreaks.push(x);
    }
  }

  const centers = u0 === 0 ? [0] : [2 * u0, -2 * u0];
  if (kind === 'bump') {
    // バンプ台 [c - 2w, c + 2w] の両端で厳密に分割し、内部を 16 分割して狭い窓も高精度捕捉する
    const subPanels = 16;
    for (const c of centers) {
      for (let j = 0; j <= subPanels; j++) {
        const t = -1 + (2 * j) / subPanels;
        rawBreaks.push(c + 2 * width * t);
      }
    }
  } else {
    // ガウス窓は中心 c 周辺を 2w スケールで細かく区切り、幅 0.15 の狭いピークも取りこぼさない
    const offsets = [-6, -4.5, -3, -2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2, 3, 4.5, 6];
    for (const c of centers) {
      for (const s of offsets) {
        rawBreaks.push(c + 2 * width * s);
      }
    }
  }

  const filtered: number[] = [];
  for (let i = 0; i < rawBreaks.length; i++) {
    const pt = rawBreaks[i];
    if (pt >= 0 && pt <= vMax) {
      filtered.push(pt);
    }
  }
  filtered.sort((a, b) => a - b);

  const breaks: number[] = [0];
  for (let i = 0; i < filtered.length; i++) {
    const pt = filtered[i];
    if (pt - breaks[breaks.length - 1] > 1e-12) {
      breaks.push(pt);
    }
  }
  if (vMax - breaks[breaks.length - 1] > 1e-12) {
    breaks.push(vMax);
  }

  const integrand = (v: number): number => {
    if (v < 1e-12) {
      return -0.75 * h0;
    }
    const denom = -Math.expm1(-v);
    const gv = 0.5 * (evalWindow(0.5 * v) + evalWindow(-0.5 * v));
    if (v < 1) {
      // 小さい v での桁落ちを回避するため e^{-v} h(0) - e^{-v/4} g(v) を expm1 で整理する
      return (Math.exp(-0.25 * v) * (Math.expm1(-0.75 * v) * h0 - (gv - h0))) / denom;
    }
    return (Math.exp(-v) * h0 - Math.exp(-0.25 * v) * gv) / denom;
  };

  let integral = 0;
  for (let i = 0; i < breaks.length - 1; i++) {
    integral += integrateGL32(integrand, breaks[i], breaks[i + 1]);
  }

  return -(EULER_GAMMA + Math.log(Math.PI)) * h0 + integral;
}

/**
 * ヴェイユ型平滑化明示公式（第25章 定理 25.1 (2) / 図解 25.1）の両辺各項を独立に計算する。
 *
 * - 左辺 `prime`: $\sum_{n \ge 2} \frac{\Lambda(n)}{\sqrt{n}}(h(\log n) + h(-\log n))$
 *   （バンプ窓は $n \le e^{|u_0| + w}$、ガウス窓 $h(u) = \exp(-((u - u_0)/w)^2)$ は $n \le e^{|u_0| + 6w}$ で打ち切り）
 * - 極項 `poles`: $\Phi(1) + \Phi(0)$
 * - ガンマ項 `gamma`: 独立な実積分による $I_\Gamma(h)$
 * - 零点波列 `waves`: 最初の 100 対の非自明零点に対する $-2 \operatorname{Re}\Phi(\frac{1}{2} + i\gamma_k)$
 * - 部分和 `partial`: $k = 0, \dots, 100$ に対する `poles + gamma + 最初の k 個の波の和`
 * - スパイク列 `spikes`: プロット用の $n \le e^6$ の全素数冪データ
 *
 * @param kind 窓関数種別（`'gaussian'` または `'bump'`）
 * @param u0 窓の中心位置 $u_0 = \log x$
 * @param w 窓の幅パラメータ $w > 0$（ガウス窓では $a = 1/w^2$）
 * @returns 明示公式の両辺数値・部分和推移・スパイク列
 */
export function weilTerms(
  kind: 'gaussian' | 'bump',
  u0: number,
  w: number,
): {
  prime: number;
  cutoff: number;
  poles: number;
  gamma: number;
  waves: number[];
  partial: number[];
  spikes: { n: number; lambda: number; weight: number; window: number }[];
} {
  const width = w > 1e-9 ? w : 1e-9;

  const evalWindow =
    kind === 'gaussian'
      ? (u: number): number => {
          const z = (u - u0) / width;
          return Math.exp(-z * z);
        }
      : (u: number): number => bumpKernel((u - u0) / width);

  const absU0 = Math.abs(u0);
  const cutoff = Math.floor(Math.exp(kind === 'bump' ? absU0 + width : absU0 + 6 * width));
  const spikeLimit = Math.floor(Math.exp(6));

  // 素数冪テーブルは cutoff と e^6 の大きい方まで一括確保して共有する
  const primeView = ensurePrimePowers(Math.max(cutoff, spikeLimit));
  const allList = primeView.list;

  let prime = 0;
  for (let i = 0; i < primeView.count; i++) {
    const item = allList[i];
    if (item.n > cutoff) {
      break;
    }
    const logN = Math.log(item.n);
    const win = evalWindow(logN) + evalWindow(-logN);
    if (win !== 0) {
      prime += (item.lambda / Math.sqrt(item.n)) * win;
    }
  }

  const spikes: WeilSpike[] = [];
  for (let i = 0; i < primeView.count; i++) {
    const item = allList[i];
    if (item.n > spikeLimit) {
      break;
    }
    const logN = Math.log(item.n);
    spikes.push({
      n: item.n,
      lambda: item.lambda,
      weight: item.lambda / Math.sqrt(item.n),
      window: evalWindow(logN) + evalWindow(-logN),
    });
  }

  let poles = 0;
  const waves: number[] = new Array(ZERO_HEIGHTS.length);

  if (kind === 'gaussian') {
    // ガウス窓 h(u) = exp(-a(u - u0)^2) (a = 1/w^2) の閉形式 Φ(s)（第25章 問題 25.1）
    const scale = width * Math.sqrt(Math.PI);
    poles = 2 * scale * Math.exp((width * width) / 16) * Math.cosh(0.5 * u0);

    for (let k = 0; k < ZERO_HEIGHTS.length; k++) {
      const gammaK = ZERO_HEIGHTS[k];
      const halfGW = 0.5 * width * gammaK;
      waves[k] = -2 * scale * Math.exp(-halfGW * halfGW) * Math.cos(gammaK * u0);
    }
  } else {
    // バンプ窓 b((u - u0)/w) の偶対称性を活用し [0, 1] 上の複合ガウス・ルジャンドル則で Φ を評価
    const { nodes, weightedBump } = getBumpQuadratureTable();
    const halfW = 0.5 * width;

    let coshIntegral = 0;
    for (let j = 0; j < nodes.length; j++) {
      coshIntegral += weightedBump[j] * Math.cosh(halfW * nodes[j]);
    }
    poles = 4 * width * Math.cosh(0.5 * u0) * coshIntegral;

    for (let k = 0; k < ZERO_HEIGHTS.length; k++) {
      const gammaK = ZERO_HEIGHTS[k];
      const omega = gammaK * width;
      let cosIntegral = 0;
      for (let j = 0; j < nodes.length; j++) {
        cosIntegral += weightedBump[j] * Math.cos(omega * nodes[j]);
      }
      waves[k] = -4 * width * Math.cos(gammaK * u0) * cosIntegral;
    }
  }

  const gamma = computeGammaTerm(kind, u0, width, evalWindow);

  const partial: number[] = new Array(ZERO_HEIGHTS.length + 1);
  let running = poles + gamma;
  partial[0] = running;
  for (let k = 0; k < waves.length; k++) {
    running += waves[k];
    partial[k + 1] = running;
  }

  return {
    prime,
    cutoff,
    poles,
    gamma,
    waves,
    partial,
    spikes,
  };
}
