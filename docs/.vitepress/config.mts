import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'ja-JP',
  title: 'リーマン予想と Alpöge の証明ガイド',
  description: '数学科の学部生向け：微積・線形代数・集合位相から辿るリーマン予想と Levent Alpöge の証明',
  base: '/alpoge-rh-guide/',
  cleanUrls: true,
  lastUpdated: true,

  markdown: {
    math: true,
  },

  themeConfig: {
    nav: [
      { text: 'トップ', link: '/' },
      { text: '第1章から読む', link: '/chapters/01-primes-and-analysis' },
      { text: '用語・記号集', link: '/glossary' },
    ],

    sidebar: [
      {
        text: 'はじめに',
        items: [
          { text: '全体マップ（ロードマップ）', link: '/' },
          { text: '用語・記号・前提知識集', link: '/glossary' },
        ],
      },
      {
        text: '第I部：古典的リーマン予想と解析の道具',
        items: [
          { text: '第1章：素数の分布と解析への橋渡し', link: '/chapters/01-primes-and-analysis' },
          { text: '第2章：複素解析の入り口と ζ(s)', link: '/chapters/02-complex-analysis-and-zeta' },
          { text: '第3章：ディリクレ指標と GRH', link: '/chapters/03-dirichlet-and-grh' },
        ],
      },
      {
        text: '第II部：関数体からテータリフトの連鎖へ',
        items: [
          { text: '第4章：関数体アナロジーと Stepanov 法', link: '/chapters/04-function-field-analogy' },
          { text: '第5章：2次形式・テータ級数・ユニタリ群', link: '/chapters/05-theta-series-and-lifts' },
          { text: '第6章：テータリフトの連鎖（核心）', link: '/chapters/06-chained-theta-lifts' },
        ],
      },
      {
        text: '第III部：証明の完結と形式化',
        items: [
          { text: '第7章：素数冪和の評価と背理法', link: '/chapters/07-bounds-and-contradiction' },
          { text: '第8章：Lean 4 / Mathlib による形式証明', link: '/chapters/08-lean-formalization' },
        ],
      },
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/tobihiro4545/alpoge-rh-guide' },
    ],

    outline: {
      level: [2, 3],
      label: '目次',
    },

    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '検索',
            buttonAriaLabel: 'サイト内検索',
          },
          modal: {
            noResultsText: '該当する項目が見つかりませんでした',
            resetButtonTitle: '検索条件をリセット',
            footer: {
              selectText: '選択',
              navigateText: '移動',
              closeText: '閉じる',
            },
          },
        },
      },
    },

    docFooter: {
      prev: '前の章へ',
      next: '次の章へ',
    },
  },
})
