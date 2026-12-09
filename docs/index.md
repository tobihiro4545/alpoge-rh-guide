---
layout: home

hero:
  name: "alpoge-rh-guide"
  text: "リーマン予想と Alpöge の証明ガイド"
  tagline: "微分積分・線形代数・集合位相から一歩ずつ辿る、素数の謎とテータリフトの連鎖"
  actions:
    - theme: brand
      text: 第1章から読み始める
      link: /chapters/01-primes-and-analysis
    - theme: alt
      text: 用語・記号集を見る
      link: /glossary

features:
  - title: 学部1〜2年の基礎から接続
    details: 微分積分・線形代数・集合位相の知識を前提に、複素解析や整数論・保型形式の概念をページ内で橋渡しします。
  - title: インタラクティブな図解
    details: 臨界帯の零点・素数階段の重ね合わせ・テータリフトの連鎖など、式だけでは掴みにくい構造を視覚化します。
  - title: Lean 4 形式化まで一望
    details: 古典的なリーマン予想から、2026年11月に公開された Levent Alpöge による証明と形式検証の全体像までを繋ぎます。
---

## 証明の全体ロードマップ

各ノードをクリックすると、その章で扱う内容・必要な前提知識・予定している図解を確認できます。

<ProofRoadmap />

::: info このサイトについて（骨組みフェーズ）
現在はサイト構成・数式表示・インタラクティブ図解基盤および GitHub Pages 自動デプロイの骨組みを構築した段階です。各章の詳しい解説と個別の可視化コンポーネントは順次追加していきます。
:::
