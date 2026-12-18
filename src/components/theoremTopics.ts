import type { GuideEntry } from '../data/theoremGuide';
import type { GuideGraph } from './theoremGuideModel';

export interface TopicGroup {
  id: string;
  title: string;
  entries: GuideEntry[];
}

export interface TopicBranch {
  id: string;
  title: string;
  description: string;
  groups: TopicGroup[];
  count: number;
}

export interface TopicMapData {
  apex?: GuideEntry;
  branches: TopicBranch[];
}

interface TopicGroupSpec {
  id: string;
  title: string;
  chapters: readonly string[];
}

interface TopicBranchSpec {
  id: string;
  title: string;
  description: string;
  groups: readonly TopicGroupSpec[];
}

const APEX_ENTRY_ID = 'def-17-3';
const ENTRY_CHAPTER_RE = /^(?:thm|lem|prop|cor|def)-([0-9]+|[A-Za-z]+)-[0-9]+$/;

function chapterRange(start: number, end: number): readonly string[] {
  const codes: string[] = [];
  for (let ch = start; ch <= end; ch += 1) {
    codes.push(String(ch));
  }
  return codes;
}

const TOPIC_BRANCH_SPECS: readonly TopicBranchSpec[] = [
  {
    id: 'error',
    title: '素数を数える誤差',
    description: '素数の個数をどこまで正確に見積もればよいか。',
    groups: [
      { id: 'error-13', title: 'ゼータ関数の延長と対称性', chapters: chapterRange(13, 15) },
      { id: 'error-16', title: '零点から関数を組み立てる', chapters: chapterRange(16, 17) },
      { id: 'error-18', title: '波に分けて元に戻す', chapters: chapterRange(18, 22) },
      { id: 'error-23', title: '素数の階段をならす', chapters: chapterRange(23, 25) },
      { id: 'error-26', title: '零点と素数を結ぶ公式', chapters: chapterRange(26, 27) },
      { id: 'error-28', title: '素数を数える誤差と予想の同値性', chapters: chapterRange(28, 31) }
    ]
  },
  {
    id: 'primes',
    title: '素数とゼータ関数',
    description: '素数の情報を、一つの関数にどう詰め込むか。',
    groups: [
      { id: 'primes-1', title: '素数を数える出発点', chapters: chapterRange(1, 3) },
      { id: 'primes-4', title: '素数ごとの積とゼータ関数', chapters: chapterRange(4, 5) },
      { id: 'primes-6', title: '複素数で微分する', chapters: ['6'] },
      { id: 'primes-7', title: '積分と関数の延長', chapters: chapterRange(7, 8) },
      { id: 'primes-9', title: '留数と零点の数', chapters: chapterRange(9, 10) },
      { id: 'primes-11', title: '無限積とガンマ関数', chapters: chapterRange(11, 12) }
    ]
  },
  {
    id: 'bound',
    title: '誤差を上から抑える',
    description: '体積を上下から挟むと、誤差の限界がなぜ分かるか。',
    groups: [
      { id: 'bound-68', title: '衝突を避ける配置と素数を選ぶ', chapters: chapterRange(68, 69) },
      { id: 'bound-70', title: '独立な列を取り出す（定理B）', chapters: chapterRange(70, 73) },
      { id: 'bound-74', title: '体積を上から抑える（定理A）', chapters: chapterRange(74, 75) },
      { id: 'bound-76', title: '体積を下から抑える（定理C）', chapters: chapterRange(76, 79) },
      { id: 'bound-80', title: '三つの評価を合わせて予想へ', chapters: chapterRange(80, 81) }
    ]
  },
  {
    id: 'tools',
    title: '零点を絞る条件と道具',
    description: '零点の位置を調べるのに、なぜ格子が役立つのか。',
    groups: [
      { id: 'tools-42', title: '誤差の符号と指標', chapters: chapterRange(42, 44) },
      { id: 'tools-45', title: '算術級数の中の素数', chapters: chapterRange(45, 47) },
      { id: 'tools-48', title: '二次のひねりと片側の評価', chapters: chapterRange(48, 51) },
      { id: 'tools-52', title: '数の世界を広げ、素数を分解する', chapters: chapterRange(52, 55) },
      { id: 'tools-56', title: '数体のゼータ関数とL関数', chapters: chapterRange(56, 57) },
      { id: 'tools-58', title: '格子とモジュラー群', chapters: chapterRange(58, 59) },
      { id: 'tools-60', title: 'モジュラー形式と内積', chapters: chapterRange(60, 61) },
      { id: 'tools-62', title: 'エルミート格子と保型形式', chapters: chapterRange(62, 65) },
      { id: 'tools-66', title: '原点での微分と割り切れ方', chapters: chapterRange(66, 67) }
    ]
  },
  {
    id: 'compare',
    title: '別の設定と比べる',
    description: '曲線の例や仮定を置く議論、形式検証から何が分かるか。',
    groups: [
      { id: 'compare-32', title: '環と有限体', chapters: chapterRange(32, 33) },
      { id: 'compare-34', title: '有限体上の曲線とゼータ関数', chapters: chapterRange(34, 38) },
      { id: 'compare-39', title: '曲線の点を数える', chapters: chapterRange(39, 41) },
      { id: 'compare-82', title: '仮定を置く別経路', chapters: chapterRange(82, 83) },
      { id: 'compare-84', title: '形式化した命題との照合', chapters: chapterRange(84, 86) }
    ]
  },
  {
    id: 'next',
    title: '応用と残る問い',
    description: '素数の分布や判定について、何が分かり、何が残るのか。',
    groups: [
      { id: 'next-87', title: '算術級数と短い区間の素数', chapters: chapterRange(87, 88) },
      { id: 'next-89', title: '指標和と素数判定', chapters: ['89'] },
      { id: 'next-90', title: '双子素数など、残る問い', chapters: ['90'] },
      { id: 'next-A', title: '補遺の定理と命題', chapters: ['A'] }
    ]
  }
];

const CHAPTER_TO_GROUP_ID: ReadonlyMap<string, string> = new Map(
  TOPIC_BRANCH_SPECS.flatMap((branch) =>
    branch.groups.flatMap((group) =>
      group.chapters.map((chapter) => [chapter, group.id] as const)
    )
  )
);

function parseEntryChapterCode(entryId: string): string | undefined {
  const match = entryId.match(ENTRY_CHAPTER_RE);
  if (!match) return undefined;
  const rawCode = match[1];
  if (/^[0-9]+$/.test(rawCode)) {
    return String(Number.parseInt(rawCode, 10));
  }
  return rawCode.toUpperCase();
}

export function buildTopicMap(graph: GuideGraph): TopicMapData {
  let apex: GuideEntry | undefined;
  const entriesByGroupId = new Map<string, GuideEntry[]>();
  const extraEntries: GuideEntry[] = [];
  const seenIds = new Set<string>();

  for (const entry of graph.allEntries) {
    if (!entry || !entry.id || seenIds.has(entry.id)) {
      continue;
    }
    seenIds.add(entry.id);

    if (entry.id === APEX_ENTRY_ID) {
      apex = entry;
      continue;
    }

    const chapterCode = parseEntryChapterCode(entry.id);
    const groupId = chapterCode ? CHAPTER_TO_GROUP_ID.get(chapterCode) : undefined;
    if (!groupId) {
      extraEntries.push(entry);
      continue;
    }

    const bucket = entriesByGroupId.get(groupId);
    if (bucket) {
      bucket.push(entry);
    } else {
      entriesByGroupId.set(groupId, [entry]);
    }
  }

  const branches: TopicBranch[] = [];

  for (const branchSpec of TOPIC_BRANCH_SPECS) {
    const groups: TopicGroup[] = [];
    let count = 0;

    for (const groupSpec of branchSpec.groups) {
      const entries = entriesByGroupId.get(groupSpec.id);
      if (!entries || entries.length === 0) {
        continue;
      }
      groups.push({
        id: groupSpec.id,
        title: groupSpec.title,
        entries
      });
      count += entries.length;
    }

    if (groups.length > 0) {
      branches.push({
        id: branchSpec.id,
        title: branchSpec.title,
        description: branchSpec.description,
        groups,
        count
      });
    }
  }

  if (extraEntries.length > 0) {
    branches.push({
      id: 'extra',
      title: 'その他の項目',
      description: '上のまとまりに属さない追加の項目。',
      groups: [
        {
          id: 'extra-other',
          title: 'その他の項目',
          entries: extraEntries
        }
      ],
      count: extraEntries.length
    });
  }

  return apex ? { apex, branches } : { branches };
}
