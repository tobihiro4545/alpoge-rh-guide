const MAX_PRECOMPUTED = 100000;

let cachedIsPrime: Uint8Array | null = null;
let cachedPi: Int32Array | null = null;

function ensurePrimeTables(): { isPrime: Uint8Array; pi: Int32Array } {
  if (cachedIsPrime && cachedPi) {
    return { isPrime: cachedIsPrime, pi: cachedPi };
  }

  const isPrime = new Uint8Array(MAX_PRECOMPUTED + 1);
  isPrime.fill(1);
  isPrime[0] = 0;
  isPrime[1] = 0;

  const limit = Math.floor(Math.sqrt(MAX_PRECOMPUTED));
  for (let p = 2; p <= limit; p += 1) {
    if (isPrime[p] === 1) {
      for (let m = p * p; m <= MAX_PRECOMPUTED; m += p) {
        isPrime[m] = 0;
      }
    }
  }

  const pi = new Int32Array(MAX_PRECOMPUTED + 1);
  let acc = 0;
  for (let i = 0; i <= MAX_PRECOMPUTED; i += 1) {
    if (isPrime[i] === 1) acc += 1;
    pi[i] = acc;
  }

  cachedIsPrime = isPrime;
  cachedPi = pi;
  return { isPrime, pi };
}

export function isPrimeSmall(n: number): boolean {
  if (n < 2 || n > MAX_PRECOMPUTED) return false;
  const { isPrime } = ensurePrimeTables();
  return isPrime[Math.floor(n)] === 1;
}

export function exactPi(x: number): number {
  const { pi } = ensurePrimeTables();
  const n = Math.max(0, Math.min(MAX_PRECOMPUTED, Math.floor(x)));
  return pi[n];
}

// 8点ガウス＝ルジャンドル求積による Li(x) = ∫_2^x (1 / log t) dt
const GL_NODES = [
  -0.9602898564975363,
  -0.7966664774136267,
  -0.525532409916329,
  -0.1834346424956498,
  0.1834346424956498,
  0.525532409916329,
  0.7966664774136267,
  0.9602898564975363
];

const GL_WEIGHTS = [
  0.1012285362903763,
  0.2223810344533745,
  0.3137066458778873,
  0.362683783378362,
  0.362683783378362,
  0.3137066458778873,
  0.2223810344533745,
  0.1012285362903763
];

export function integrateRecipLog(a: number, b: number): number {
  const lo = Math.max(2, a);
  if (b <= lo) return 0;

  // 対数スケール変化が大きい低い区間でも高精度になるよう分割数を調整
  const panels = Math.min(24, Math.max(4, Math.ceil(Math.log10(b / lo + 1) * 8)));
  const h = (b - lo) / panels;
  let total = 0;

  for (let k = 0; k < panels; k += 1) {
    const x0 = lo + k * h;
    const x1 = x0 + h;
    const mid = 0.5 * (x0 + x1);
    const half = 0.5 * h;
    let sum = 0;
    for (let j = 0; j < GL_NODES.length; j += 1) {
      const t = mid + half * GL_NODES[j];
      sum += GL_WEIGHTS[j] / Math.log(t);
    }
    total += half * sum;
  }

  return total;
}

export function approxLi(x: number): number {
  if (x <= 2) return 0;
  return integrateRecipLog(2, x);
}

export function approxXOverLogX(x: number): number {
  if (x <= 1.2) return 0;
  return x / Math.log(x);
}

export interface PrimeWindowStats {
  start: number;
  end: number;
  primes: number[];
  twinPrimeSet: Set<number>;
  maxDesertStart: number;
  maxDesertEnd: number;
  maxDesertLen: number;
  expectedByLog: number;
  meanGapTheoretical: number;
}

export function inspectPrimeWindow(start: number, length = 200): PrimeWindowStats {
  const { isPrime } = ensurePrimeTables();
  const s = Math.max(2, Math.min(MAX_PRECOMPUTED - length, Math.floor(start)));
  const e = s + length - 1;

  const primes: number[] = [];
  for (let n = s; n <= e; n += 1) {
    if (isPrime[n] === 1) primes.push(n);
  }

  const twinPrimeSet = new Set<number>();
  for (let n = s; n <= e; n += 1) {
    if (isPrime[n] === 1 && ((n - 2 >= 2 && isPrime[n - 2] === 1) || (n + 2 <= MAX_PRECOMPUTED && isPrime[n + 2] === 1))) {
      twinPrimeSet.add(n);
    }
  }

  let curRun = 0;
  let curStart = s;
  let maxDesertLen = 0;
  let maxDesertStart = s;
  let maxDesertEnd = s - 1;

  for (let n = s; n <= e; n += 1) {
    if (isPrime[n] === 0) {
      if (curRun === 0) curStart = n;
      curRun += 1;
      if (curRun > maxDesertLen) {
        maxDesertLen = curRun;
        maxDesertStart = curStart;
        maxDesertEnd = n;
      }
    } else {
      curRun = 0;
    }
  }

  const mid = s + length / 2;
  return {
    start: s,
    end: e,
    primes,
    twinPrimeSet,
    maxDesertStart,
    maxDesertEnd,
    maxDesertLen,
    expectedByLog: integrateRecipLog(s, e + 1),
    meanGapTheoretical: Math.log(mid)
  };
}
