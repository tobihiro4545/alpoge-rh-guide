const MAX_PRECOMPUTED = 100000;

let cachedIsPrime: Uint8Array | null = null;
let cachedPi: Int32Array | null = null;
let cachedLongestDesert: LongestPrimeDesertRecord | null = null;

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

  // u = log t による置換積分 ∫_{log lo}^{log b} (e^u / u) du（16区間 × 8点ガウス＝ルジャンドル求積）
  const u0 = Math.log(lo);
  const u1 = Math.log(b);
  const panels = 16;
  const h = (u1 - u0) / panels;
  let total = 0;

  for (let k = 0; k < panels; k += 1) {
    const mid = u0 + (k + 0.5) * h;
    const half = 0.5 * h;
    let sum = 0;
    for (let j = 0; j < GL_NODES.length; j += 1) {
      const u = mid + half * GL_NODES[j];
      sum += (GL_WEIGHTS[j] * Math.exp(u)) / u;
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

export interface LongestPrimeDesertRecord {
  rangeStart: number;
  rangeEnd: number;
  start: number;
  end: number;
  length: number;
  prevPrime: number | null;
  nextPrime: number | null;
  primeGap: number | null;
}

function findLongestCompositeRun(
  isPrime: Uint8Array,
  rangeStart: number,
  rangeEnd: number
): { start: number; end: number; length: number } {
  let curRun = 0;
  let curStart = rangeStart;
  let maxLen = 0;
  let maxStart = rangeStart;
  let maxEnd = rangeStart - 1;

  for (let n = rangeStart; n <= rangeEnd; n += 1) {
    if (isPrime[n] === 0) {
      if (curRun === 0) curStart = n;
      curRun += 1;
      if (curRun > maxLen) {
        maxLen = curRun;
        maxStart = curStart;
        maxEnd = n;
      }
    } else {
      curRun = 0;
    }
  }

  return {
    start: maxStart,
    end: maxEnd,
    length: maxLen
  };
}

export function getLongestPrimeDesert(): LongestPrimeDesertRecord {
  if (cachedLongestDesert) {
    return cachedLongestDesert;
  }

  const { isPrime } = ensurePrimeTables();
  const rangeStart = 2;
  const rangeEnd = MAX_PRECOMPUTED;
  const run = findLongestCompositeRun(isPrime, rangeStart, rangeEnd);

  const prevPrime =
    run.length > 0 && run.start - 1 >= rangeStart && isPrime[run.start - 1] === 1
      ? run.start - 1
      : null;
  const nextPrime =
    run.length > 0 && run.end + 1 <= rangeEnd && isPrime[run.end + 1] === 1
      ? run.end + 1
      : null;
  const primeGap =
    prevPrime !== null && nextPrime !== null ? nextPrime - prevPrime : null;

  cachedLongestDesert = {
    rangeStart,
    rangeEnd,
    start: run.start,
    end: run.end,
    length: run.length,
    prevPrime,
    nextPrime,
    primeGap
  };
  return cachedLongestDesert;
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
  const s = Math.max(2, Math.min(MAX_PRECOMPUTED - length + 1, Math.floor(start)));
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

  const maxDesert = findLongestCompositeRun(isPrime, s, e);

  const mid = s + length / 2;
  return {
    start: s,
    end: e,
    primes,
    twinPrimeSet,
    maxDesertStart: maxDesert.start,
    maxDesertEnd: maxDesert.end,
    maxDesertLen: maxDesert.length,
    expectedByLog: integrateRecipLog(s, e + 1),
    meanGapTheoretical: Math.log(mid)
  };
}
