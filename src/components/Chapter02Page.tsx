import { useCallback, useMemo, useRef, type RefObject } from 'react';
import { CHAPTER02_MARGIN_NOTES, CHAPTER02_PREREQUISITES } from '../data/chapter02Notes';
import { useMarginNotesLayout, type MarginSlotDescriptor } from '../hooks/useMarginNotesLayout';
import type { MarginNoteItem, PrerequisiteItem } from '../types/content';
import { InteractiveComplexPlane } from './InteractiveComplexPlane';
import { MarginNoteCard } from './MarginNoteCard';
import { MathBlock, MathInline } from './Math';
import {
  CalculationAccordion,
  CalloutNote,
  MathCard,
  ProofBlock,
  ProseBlock,
  type CommentLaunchPayload
} from './MathBlocks';
import { PrerequisitesBox } from './PrerequisitesBox';

interface Chapter02PageProps {
  proseRef: RefObject<HTMLElement>;
  onRequestComment: (payload: CommentLaunchPayload) => void;
}

type MarginSlot =
  | { kind: 'prereq'; id: string; anchorId: string; items: PrerequisiteItem[] }
  | { kind: 'note'; id: string; anchorId: string; note: MarginNoteItem };

export function Chapter02Page({ proseRef, onRequestComment }: Chapter02PageProps) {
  const marginRef = useRef<HTMLDivElement>(null);

  const marginSlots = useMemo<MarginSlot[]>(
    () => [
      {
        kind: 'prereq',
        id: 'prereq-sec-2-1',
        anchorId: 'sec-2-1',
        items: CHAPTER02_PREREQUISITES['sec-2-1']
      },
      {
        kind: 'note',
        id: 'mn-2-1',
        anchorId: 'anchor-mn-2-1',
        note: CHAPTER02_MARGIN_NOTES[0]
      },
      {
        kind: 'prereq',
        id: 'prereq-sec-2-2',
        anchorId: 'sec-2-2',
        items: CHAPTER02_PREREQUISITES['sec-2-2']
      },
      {
        kind: 'note',
        id: 'mn-2-2',
        anchorId: 'anchor-mn-2-2',
        note: CHAPTER02_MARGIN_NOTES[1]
      },
      {
        kind: 'prereq',
        id: 'prereq-sec-2-3',
        anchorId: 'sec-2-3',
        items: CHAPTER02_PREREQUISITES['sec-2-3']
      },
      {
        kind: 'note',
        id: 'mn-2-3',
        anchorId: 'anchor-mn-2-3',
        note: CHAPTER02_MARGIN_NOTES[2]
      },
      {
        kind: 'prereq',
        id: 'prereq-sec-2-4',
        anchorId: 'sec-2-4',
        items: CHAPTER02_PREREQUISITES['sec-2-4']
      },
      {
        kind: 'note',
        id: 'mn-2-4',
        anchorId: 'anchor-mn-2-4',
        note: CHAPTER02_MARGIN_NOTES[3]
      },
      {
        kind: 'prereq',
        id: 'prereq-sec-2-5',
        anchorId: 'sec-2-5',
        items: CHAPTER02_PREREQUISITES['sec-2-5']
      }
    ],
    []
  );

  const layoutDescriptors = useMemo<MarginSlotDescriptor[]>(
    () => marginSlots.map((s) => ({ id: s.id, anchorId: s.anchorId })),
    [marginSlots]
  );

  const { positions, recalculate } = useMarginNotesLayout(
    proseRef,
    marginRef,
    layoutDescriptors,
    true
  );

  const jumpToMarginNote = useCallback((noteId: string) => {
    const inlineEl = document.getElementById(`inline-${noteId}`);
    if (inlineEl && window.innerWidth < 1200) {
      if (inlineEl instanceof HTMLDetailsElement) {
        inlineEl.open = true;
      }
      inlineEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    const desktopEl = document.querySelector(`[data-margin-card="${noteId}"]`);
    if (desktopEl) {
      desktopEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, []);

  return (
    <div className="tufte-grid">
      {/* 中央カラム：証明本文（最大幅 700px） */}
      <article ref={proseRef} className="prose-column" aria-label="第2章 本文">
        <header className="chapter-header">
          <p className="chapter-eyebrow">第 2 章（プロトタイプ公開章）</p>
          <h1 className="chapter-title">リーマンの関数等式と完備化ゼータ関数</h1>
          <p className="chapter-lead">
            第1章ではディリクレ級数 <MathInline tex="\zeta(s) = \sum_{n=1}^{\infty} n^{-s}" />{' '}
            が半平面 <MathInline tex="1 < \operatorname{Re}(s)" /> で定義され、素数の積と結ばれることを見た。本章では、ガンマ関数とヤコビのテータ関数を橋渡しにすることで、
            <MathInline tex="s = 1" /> の壁を越えて複素平面全域へ解析接続し、直線{' '}
            <MathInline tex="\operatorname{Re}(s) = \frac{1}{2}" />{' '}
            を鏡とする美しい関数等式 <MathInline tex="\xi(s) = \xi(1 - s)" /> を一行ずつ完全に証明する。
          </p>
        </header>

        {/* ============================================================ §2.1 */}
        <section id="sec-2-1" data-section-id="sec-2-1">
          <h2 className="section-heading" data-margin-anchor="sec-2-1">
            <span className="section-heading-num">§2.1</span>
            解析接続の壁と「無限素数」としてのガンマ因子
          </h2>

          <div className="inline-margin-only">
            <PrerequisitesBox items={CHAPTER02_PREREQUISITES['sec-2-1']} />
          </div>

          <ProseBlock
            id="blk-2-1-intro"
            sectionId="sec-2-1"
            label="§2.1 導入"
            excerpt="級数 ∑ n^{-s} は Re(s) ≤ 1 で発散するため、そのままでは臨界帯 0 < Re(s) < 1 を覗くことができない。"
            onRequestComment={onRequestComment}
          >
            <p>
              ディリクレ級数 <MathInline tex="\sum_{n=1}^{\infty} n^{-s}" /> は{' '}
              <MathInline tex="1 < \operatorname{Re}(s)" /> の範囲でしか収束しない。したがって、素数分布の秘密が眠っている帯状の領域{' '}
              <MathInline tex="0 < \operatorname{Re}(s) < 1" />（臨界帯）へ踏み込むには、級数の形を一度ほぐして積分表示へ書き直す必要がある。
            </p>
          </ProseBlock>

          <ProseBlock
            id="blk-2-1-gamma-bridge"
            sectionId="sec-2-1"
            label="§2.1 ガンマ因子と積分変換"
            excerpt="素数 p たちの積と対をなす実数軸由来の因子 π^{-s/2} Γ(s/2) を掛けると、項 n^{-s} がガウス関数 e^{-π n^2 u} の積分に変わる。"
            marginAnchorId="anchor-mn-2-1"
            onRequestComment={onRequestComment}
          >
            <p>
              そこで威力を発揮するのが、ゼータ関数に「実数軸（無限素数）の因子」と呼ばれる{' '}
              <MathInline tex="\pi^{-s/2}\Gamma(s/2)" />{' '}
              を添えるアイデアである
              <button
                type="button"
                className="margin-marker"
                onClick={() => jumpToMarginNote('mn-2-1')}
                title="マージンノート 1 を見る"
              >
                注1
              </button>
              。まずは各自然数 <MathInline tex="n \in \mathbb{N}" /> に対する単項の積分表示を定義として確認しよう。
            </p>
          </ProseBlock>

          <div className="inline-margin-only" id="inline-mn-2-1">
            <MarginNoteCard note={CHAPTER02_MARGIN_NOTES[0]} inline />
          </div>

          <MathCard
            id="def-2-1"
            sectionId="sec-2-1"
            kind="definition"
            title="定義 2.1（アルキメデス局所因子と単項のメリン積分表示）"
            label="定義 2.1"
            excerpt="アルキメデス局所因子 G_ℝ(s) := π^{-s/2} Γ(s/2) に対して、G_ℝ(s) n^{-s} = ∫_0^∞ e^{-π n^2 u} u^{s/2 - 1} du が成り立つ。"
            onRequestComment={onRequestComment}
          >
            <p>
              複素数 <MathInline tex="s \in \mathbb{C}" />（<MathInline tex="0 < \operatorname{Re}(s)" />）に対して、{' '}
              <MathInline tex="\pi^{-s/2}\Gamma\!\left(\frac{s}{2}\right)" /> をゼータ関数の<strong>アルキメデス局所因子</strong>と呼ぶ。このとき任意の{' '}
              <MathInline tex="n \in \mathbb{N}" /> について次の積分恒等式が成り立つ：
            </p>
            <MathBlock
              id="eq-2-1"
              eqNumber="2.1"
              tex="\pi^{-s/2}\Gamma\!\left(\frac{s}{2}\right) n^{-s} = \int_0^{\infty} e^{-\pi n^2 u}\,u^{\frac{s}{2}-1}\,du \qquad \bigl(0 < \operatorname{Re}(s)\bigr)."
            />
          </MathCard>

          <CalculationAccordion
            id="calc-2-1"
            sectionId="sec-2-1"
            summary="詳細計算：式 (2.1) の変数変換を一行ずつ追う"
          >
            <p>
              ガンマ関数の定義 <MathInline tex="\Gamma(z) = \int_0^{\infty} e^{-t} t^{z-1}\,dt" />（<MathInline tex="0 < \operatorname{Re}(z)" />）において{' '}
              <MathInline tex="z = \frac{s}{2}" /> とおき、変数変換 <MathInline tex="t = \pi n^2 u" />（<MathInline tex="0 < u < \infty" />）を施す。
            </p>
            <MathBlock
              tex="\begin{aligned}
\Gamma\!\left(\frac{s}{2}\right) &= \int_0^{\infty} e^{-t}\,t^{\frac{s}{2}-1}\,dt \\
&= \int_0^{\infty} e^{-\pi n^2 u}\,\bigl(\pi n^2 u\bigr)^{\frac{s}{2}-1}\cdot \pi n^2\,du \\
&= \pi^{s/2}\,n^s \int_0^{\infty} e^{-\pi n^2 u}\,u^{\frac{s}{2}-1}\,du.
\end{aligned}"
            />
            <p>
              両辺を <MathInline tex="\pi^{s/2} n^s" />（ゼロでない）で割れば、直ちに式 (2.1) を得る。
            </p>
          </CalculationAccordion>

          <ProseBlock
            id="blk-2-1-sum"
            sectionId="sec-2-1"
            label="§2.1 無限和と積分の交換"
            excerpt="1 < Re(s) のもとで式 (2.1) を n=1 から ∞ まで足し合わせ、和と積分を交換すると ∫_0^∞ ((θ(u)-1)/2) u^{s/2-1} du になる。"
            onRequestComment={onRequestComment}
          >
            <p>
              ここで <MathInline tex="1 < \operatorname{Re}(s)" /> を仮定し、式 (2.1) をすべての{' '}
              <MathInline tex="n \in \mathbb{N}" /> について足し合わせる。被積分関数の絶対値積分和が有限であるため（後の計算アコーディオンで厳密に確認する）、無限和と広義積分を交換でき、次の表示が得られる：
            </p>
            <MathBlock
              id="eq-2-2"
              eqNumber="2.2"
              tex="\pi^{-s/2}\Gamma\!\left(\frac{s}{2}\right)\zeta(s) = \int_0^{\infty} \left(\sum_{n=1}^{\infty} e^{-\pi n^2 u}\right) u^{\frac{s}{2}-1}\,du \qquad \bigl(1 < \operatorname{Re}(s)\bigr)."
            />
          </ProseBlock>
        </section>

        {/* ============================================================ §2.2 */}
        <section id="sec-2-2" data-section-id="sec-2-2">
          <h2 className="section-heading" data-margin-anchor="sec-2-2">
            <span className="section-heading-num">§2.2</span>
            ヤコビのテータ関数と反転公式
          </h2>

          <div className="inline-margin-only">
            <PrerequisitesBox items={CHAPTER02_PREREQUISITES['sec-2-2']} />
          </div>

          <ProseBlock
            id="blk-2-2-intro"
            sectionId="sec-2-2"
            label="§2.2 テータ関数への注目"
            excerpt="式 (2.2) の被積分関数に現れた和 ∑_{n=1}^∞ e^{-π n^2 u} は、整数全体 ℤ へ対称に広げると美しい変換則を満たす。"
            onRequestComment={onRequestComment}
          >
            <p>
              式 (2.2) の括弧の中に現れた級数 <MathInline tex="\sum_{n=1}^{\infty} e^{-\pi n^2 u}" />{' '}
              は、このままでは <MathInline tex="n \ge 1" /> しか走っていない。しかし <MathInline tex="n = 0" /> の項（値は{' '}
              <MathInline tex="1" />）と負の整数 <MathInline tex="n \le -1" /> の項を加えて整数全体{' '}
              <MathInline tex="\mathbb{Z}" /> 上の和に揃えると、ポアソンの和公式を通じて驚くべき対称性が現れる。
            </p>
          </ProseBlock>

          <MathCard
            id="def-2-2"
            sectionId="sec-2-2"
            kind="definition"
            title="定義 2.2（ヤコビのテータ関数）"
            label="定義 2.2"
            excerpt="正の実数 t > 0 に対して、θ(t) := ∑_{n∈ℤ} e^{-π n^2 t} = 1 + 2 ∑_{n=1}^∞ e^{-π n^2 t} と定義する。"
            onRequestComment={onRequestComment}
          >
            <p>
              正の実数 <MathInline tex="0 < t" /> に対して、整数格子上のガウス和
            </p>
            <MathBlock
              id="eq-2-3"
              eqNumber="2.3"
              tex="\theta(t) := \sum_{n\in\mathbb{Z}} e^{-\pi n^2 t} = 1 + 2\sum_{n=1}^{\infty} e^{-\pi n^2 t}"
            />
            <p>
              を<strong>ヤコビのテータ関数</strong>（Jacobi theta function）という。これにより式 (2.2) の和は{' '}
              <MathInline tex="\sum_{n=1}^{\infty} e^{-\pi n^2 u} = \frac{1}{2}\bigl(\theta(u) - 1\bigr)" /> と表せる。
            </p>
          </MathCard>

          <MathCard
            id="lem-2-1"
            sectionId="sec-2-2"
            kind="lemma"
            title="補題 2.1（テータ関数の反転公式と指数減衰評価）"
            label="補題 2.1"
            excerpt="任意の t > 0 に対して θ(1/t) = √t θ(t) が成り立つ。また 1 ≤ t に対して (θ(t)-1)/2 ≤ C e^{-π t} と指数的に減衰する。"
            onRequestComment={onRequestComment}
          >
            <p>
              任意の正の実数 <MathInline tex="0 < t" /> に対して、次の反転公式が成り立つ：
            </p>
            <MathBlock
              id="eq-2-4"
              eqNumber="2.4"
              tex="\theta\!\left(\frac{1}{t}\right) = \sqrt{t}\,\theta(t) \qquad (0 < t)."
            />
            <p>
              さらに、<MathInline tex="1 \le t" /> の領域では <MathInline tex="0 \le \frac{1}{2}\bigl(\theta(t) - 1\bigr) \le \frac{e^{-\pi t}}{1 - e^{-\pi}}" />{' '}
              と指数的に急減少する。
            </p>
          </MathCard>

          <ProseBlock
            id="blk-2-2-anchor-note"
            sectionId="sec-2-2"
            label="§2.2 反転の意味"
            excerpt="この反転公式によって、u=0 付近の発散を u=∞ 側の急減少へ折り畳むことができる。"
            marginAnchorId="anchor-mn-2-2"
            onRequestComment={onRequestComment}
          >
            <p>
              補題 2.1 は、変数 <MathInline tex="t" /> を <MathInline tex="1/t" /> へ裏返しても、因子{' '}
              <MathInline tex="\sqrt{t}" /> を除いて関数形が保たれることを示している
              <button
                type="button"
                className="margin-marker"
                onClick={() => jumpToMarginNote('mn-2-2')}
                title="マージンノート 2（補助図解）を見る"
              >
                注2
              </button>
              。
            </p>
          </ProseBlock>

          <div className="inline-margin-only" id="inline-mn-2-2">
            <MarginNoteCard note={CHAPTER02_MARGIN_NOTES[1]} inline />
          </div>

          <ProofBlock
            id="proof-2-1"
            sectionId="sec-2-2"
            label="補題 2.1 の証明"
            excerpt="f_t(x) = e^{-π t x^2} のフーリエ変換を計算し、ポアソンの和公式を適用する。"
            onRequestComment={onRequestComment}
          >
            <p>
              固定した <MathInline tex="0 < t" /> に対して関数 <MathInline tex="f_t(x) := e^{-\pi t x^2}" />（<MathInline tex="x \in \mathbb{R}" />）を考える。ガウス関数の自己双対性と変数変換{' '}
              <MathInline tex="w = \sqrt{t}\,x" /> より、<MathInline tex="f_t" /> の標準フーリエ変換は
            </p>
            <MathBlock
              tex="\widehat{f_t}(y) = \int_{-\infty}^{\infty} e^{-\pi t x^2} e^{-2\pi i x y}\,dx = \frac{1}{\sqrt{t}} \int_{-\infty}^{\infty} e^{-\pi w^2} e^{-2\pi i w (y/\sqrt{t})}\,dw = \frac{1}{\sqrt{t}}\,e^{-\pi y^2 / t}"
            />
            <p>
              となる。<MathInline tex="f_t" /> と <MathInline tex="\widehat{f_t}" /> はいずれも実数直線の両端で超指数的に減衰し滑らかであるため、ポアソンの和公式を適用できる：
            </p>
            <MathBlock
              tex="\theta(t) = \sum_{n\in\mathbb{Z}} f_t(n) = \sum_{m\in\mathbb{Z}} \widehat{f_t}(m) = \frac{1}{\sqrt{t}} \sum_{m\in\mathbb{Z}} e^{-\pi m^2 / t} = \frac{1}{\sqrt{t}}\,\theta\!\left(\frac{1}{t}\right)."
            />
            <p>
              両辺に <MathInline tex="\sqrt{t}" /> を掛けて式 (2.4) が得られる。後半の減衰評価は、
              <MathInline tex="1 \le t" /> かつ <MathInline tex="n \in \mathbb{N}" /> に対して{' '}
              <MathInline tex="n^2 \ge n" /> ゆえ <MathInline tex="e^{-\pi n^2 t} \le e^{-\pi n t} \le e^{-\pi t} (e^{-\pi})^{n-1}" />{' '}
              が成り立つことから、等比級数の和により直ちに従う。
            </p>
          </ProofBlock>

          <CalculationAccordion
            id="calc-2-2"
            sectionId="sec-2-2"
            summary="詳細計算：和と積分の順序交換（式 (2.2)）の厳密な正当化"
          >
            <p>
              <MathInline tex="1 < \sigma := \operatorname{Re}(s)" /> とし、式 (2.2) で和と積分を交換できることを確かめる。非負項の積分を計算すると、
            </p>
            <MathBlock
              tex="\sum_{n=1}^{\infty} \int_0^{\infty} \bigl\lvert e^{-\pi n^2 u} u^{\frac{s}{2}-1} \bigr\rvert\,du = \sum_{n=1}^{\infty} \int_0^{\infty} e^{-\pi n^2 u} u^{\frac{\sigma}{2}-1}\,du = \pi^{-\sigma/2}\Gamma\!\left(\frac{\sigma}{2}\right)\sum_{n=1}^{\infty} n^{-\sigma} < \infty."
            />
            <p>
              1 より真に大きい指数 <MathInline tex="\sigma" /> に対して <MathInline tex="\sum n^{-\sigma}" /> は収束するため、絶対値和の積分が有限となる。したがって、広義積分の優収束条件（巻末補遺に準拠）により無限和と積分を安全に交換できる。
            </p>
          </CalculationAccordion>
        </section>

        {/* ============================================================ §2.3 */}
        <section id="sec-2-3" data-section-id="sec-2-3">
          <h2 className="section-heading" data-margin-anchor="sec-2-3">
            <span className="section-heading-num">§2.3</span>
            完備化ゼータ関数の構成とリーマンの積分表示
          </h2>

          <div className="inline-margin-only">
            <PrerequisitesBox items={CHAPTER02_PREREQUISITES['sec-2-3']} />
          </div>

          <ProseBlock
            id="blk-2-3-intro"
            sectionId="sec-2-3"
            label="§2.3 極を取り除く係数"
            excerpt="s=1 の極と s=0 の極を打ち消すために、多項式因子 (1/2)s(s-1) を掛けた関数を完備化ゼータ関数 ξ(s) と定義する。"
            marginAnchorId="anchor-mn-2-3"
            onRequestComment={onRequestComment}
          >
            <p>
              式 (2.2) の左辺 <MathInline tex="\pi^{-s/2}\Gamma(s/2)\zeta(s)" /> は、<MathInline tex="\zeta(s)" /> の極である{' '}
              <MathInline tex="s = 1" /> と <MathInline tex="\Gamma(s/2)" /> の極である <MathInline tex="s = 0" /> の 2 点で発散する。そこで因子{' '}
              <MathInline tex="\frac{1}{2}s(s - 1)" /> を前もって掛けておけば、これら 2 つの 1 位の極がきれいに相殺され、複素平面全体で正則な関数が得られるはずである
              <button
                type="button"
                className="margin-marker"
                onClick={() => jumpToMarginNote('mn-2-3')}
                title="マージンノート 3（歴史的余白コラム）を見る"
              >
                注3
              </button>
              。
            </p>
          </ProseBlock>

          <div className="inline-margin-only" id="inline-mn-2-3">
            <MarginNoteCard note={CHAPTER02_MARGIN_NOTES[2]} inline />
          </div>

          <MathCard
            id="def-2-3"
            sectionId="sec-2-3"
            kind="definition"
            title="定義 2.3（完備化ゼータ関数：リーマンのクシー関数）"
            label="定義 2.3"
            excerpt="ξ(s) := (1/2) s(s-1) π^{-s/2} Γ(s/2) ζ(s) と定義する。"
            onRequestComment={onRequestComment}
          >
            <p>
              まず <MathInline tex="1 < \operatorname{Re}(s)" /> において、<strong>完備化ゼータ関数</strong>（リーマンのクシー関数）を次のように定義する：
            </p>
            <MathBlock
              id="eq-2-5"
              eqNumber="2.5"
              tex="\xi(s) := \frac{1}{2}\,s(s - 1)\,\pi^{-s/2}\Gamma\!\left(\frac{s}{2}\right)\zeta(s)."
            />
          </MathCard>

          <MathCard
            id="lem-2-2"
            sectionId="sec-2-3"
            kind="lemma"
            title="補題 2.2（リーマンの対称積分表示）"
            label="補題 2.2"
            excerpt="1 < Re(s) において ξ(s) = 1/2 - (s(1-s)/2) ∫_1^∞ ((θ(u)-1)/2) (u^{s/2-1} + u^{(1-s)/2-1}) du が成り立つ。"
            onRequestComment={onRequestComment}
          >
            <p>
              <MathInline tex="1 < \operatorname{Re}(s)" /> に対して、式 (2.5) の <MathInline tex="\xi(s)" /> は次の積分表示を満たす：
            </p>
            <MathBlock
              id="eq-2-6"
              eqNumber="2.6"
              tex="\xi(s) = \frac{1}{2} - \frac{s(1 - s)}{2}\int_1^{\infty} \left(\frac{\theta(u) - 1}{2}\right)\left(u^{\frac{s}{2}-1} + u^{\frac{1-s}{2}-1}\right)du."
            />
          </MathCard>

          <ProofBlock
            id="proof-2-2"
            sectionId="sec-2-3"
            label="補題 2.2 の証明"
            excerpt="積分領域 (0, ∞) を (0, 1] と [1, ∞) に分割し、前者に変数変換 u = 1/t と補題 2.1 を適用する。"
            onRequestComment={onRequestComment}
          >
            <p>
              <MathInline tex="1 < \operatorname{Re}(s)" /> とする。式 (2.2) の積分区間 <MathInline tex="(0, \infty)" /> を{' '}
              <MathInline tex="(0, 1]" /> と <MathInline tex="[1, \infty)" /> に分割する：
            </p>
            <MathBlock
              tex="\pi^{-s/2}\Gamma\!\left(\frac{s}{2}\right)\zeta(s) = \int_0^1 \frac{\theta(t) - 1}{2}\,t^{\frac{s}{2}-1}\,dt + \int_1^{\infty} \frac{\theta(u) - 1}{2}\,u^{\frac{s}{2}-1}\,du."
            />
            <p>
              第1項の積分において変数変換 <MathInline tex="t = \frac{1}{u}" />（したがって <MathInline tex="dt = -u^{-2}\,du" />）を施すと、積分区間は{' '}
              <MathInline tex="[1, \infty)" /> に移る。ここで補題 2.1 の反転公式 <MathInline tex="\theta(1/u) = \sqrt{u}\,\theta(u)" /> を用いると、
            </p>
            <MathBlock
              tex="\frac{\theta(1/u) - 1}{2} = \frac{\sqrt{u}\,\theta(u) - 1}{2} = \sqrt{u}\,\frac{\theta(u) - 1}{2} + \frac{\sqrt{u} - 1}{2}"
            />
            <p>
              と分解できる。これを第1項に代入して整理すると（詳細なべき乗計算は下の折りたたみ参照）、
            </p>
            <MathBlock
              tex="\begin{aligned}
\int_0^1 \frac{\theta(t) - 1}{2}\,t^{\frac{s}{2}-1}\,dt &= \int_1^{\infty} \left(\sqrt{u}\,\frac{\theta(u) - 1}{2} + \frac{\sqrt{u} - 1}{2}\right) u^{-\frac{s}{2}-1}\,du \\
&= \int_1^{\infty} \frac{\theta(u) - 1}{2}\,u^{\frac{1-s}{2}-1}\,du + \frac{1}{s - 1} - \frac{1}{s}.
\end{aligned}"
            />
            <p>
              これを第2項と合流させると、
            </p>
            <MathBlock
              tex="\pi^{-s/2}\Gamma\!\left(\frac{s}{2}\right)\zeta(s) = -\frac{1}{s} - \frac{1}{1 - s} + \int_1^{\infty} \left(\frac{\theta(u) - 1}{2}\right)\left(u^{\frac{s}{2}-1} + u^{\frac{1-s}{2}-1}\right)du."
            />
            <p>
              最後に両辺へ <MathInline tex="\frac{1}{2}s(s - 1) = -\frac{s(1 - s)}{2}" /> を掛ければ、
              <MathInline tex="\frac{1}{2}s(s - 1)\left(-\frac{1}{s} - \frac{1}{1 - s}\right) = \frac{1}{2}" /> となるため、式 (2.6) が導かれる。
            </p>
          </ProofBlock>

          <CalculationAccordion
            id="calc-2-3"
            sectionId="sec-2-3"
            summary="詳細計算：境界項 (√u - 1)/2 の積分と係数の整理"
          >
            <p>
              <MathInline tex="1 < \operatorname{Re}(s)" /> のもとで、<MathInline tex="\operatorname{Re}\!\left(\frac{1-s}{2}\right) < 0" /> かつ{' '}
              <MathInline tex="\operatorname{Re}\!\left(-\frac{s}{2}\right) < -\frac{1}{2}" /> であることに注意する。したがって{' '}
              <MathInline tex="u \to \infty" /> で境界項は <MathInline tex="0" /> に消える：
            </p>
            <MathBlock
              tex="\begin{aligned}
\int_1^{\infty} \frac{\sqrt{u} - 1}{2}\,u^{-\frac{s}{2}-1}\,du &= \frac{1}{2}\int_1^{\infty} \left(u^{-\frac{s+1}{2}} - u^{-\frac{s}{2}-1}\right)du \\
&= \frac{1}{2}\left[\frac{u^{\frac{1-s}{2}}}{\frac{1-s}{2}} - \frac{u^{-\frac{s}{2}}}{-\frac{s}{2}}\right]_1^{\infty} \\
&= -\frac{1}{1 - s} - \frac{1}{s} = \frac{1}{s - 1} - \frac{1}{s}.
\end{aligned}"
            />
            <p>
              これに <MathInline tex="\frac{1}{2}s(s - 1)" /> を掛けると、
            </p>
            <MathBlock
              tex="\frac{1}{2}s(s - 1)\left(\frac{1}{s - 1} - \frac{1}{s}\right) = \frac{s}{2} - \frac{s - 1}{2} = \frac{1}{2}."
            />
            <p>
              こうして <MathInline tex="s = 0" /> と <MathInline tex="s = 1" /> の極が、文字通り定数 <MathInline tex="\frac{1}{2}" /> に変換される。
            </p>
          </CalculationAccordion>
        </section>

        {/* ============================================================ §2.4 */}
        <section id="sec-2-4" data-section-id="sec-2-4">
          <h2 className="section-heading" data-margin-anchor="sec-2-4">
            <span className="section-heading-num">§2.4</span>
            関数等式の完全証明と自明零点
          </h2>

          <div className="inline-margin-only">
            <PrerequisitesBox items={CHAPTER02_PREREQUISITES['sec-2-4']} />
          </div>

          <MathCard
            id="thm-2-1"
            sectionId="sec-2-4"
            kind="theorem"
            title="定理 2.1（リーマンの関数等式と ζ(s) の解析接続）"
            label="定理 2.1"
            excerpt="ξ(s) は複素平面全体 C 上の整関数へ一意的に解析接続され、すべての s ∈ C で関数等式 ξ(s) = ξ(1-s) を満たす。"
            onRequestComment={onRequestComment}
          >
            <p>
              完備化ゼータ関数 <MathInline tex="\xi(s)" /> は複素平面全体 <MathInline tex="\mathbb{C}" /> 上の<strong>整関数</strong>（いたるところ正則な関数）へと一意的に解析接続され、すべての{' '}
              <MathInline tex="s \in \mathbb{C}" /> に対して次の<strong>関数等式</strong>を満たす：
            </p>
            <MathBlock id="eq-2-7" eqNumber="2.7" tex="\xi(s) = \xi(1 - s) \qquad (\forall s \in \mathbb{C})." />
            <p>
              さらに、これにより <MathInline tex="\zeta(s)" /> は <MathInline tex="\mathbb{C} \setminus \{1\}" />{' '}
              へ有理型に解析接続され、<MathInline tex="s = 1" /> に留数 <MathInline tex="1" /> の 1 位の極のみを持ち、負の偶数{' '}
              <MathInline tex="s = -2k" />（<MathInline tex="k \in \mathbb{N}" />）において<strong>自明な零点</strong>{' '}
              <MathInline tex="\zeta(-2k) = 0" /> をとる。
            </p>
          </MathCard>

          <ProofBlock
            id="proof-2-3"
            sectionId="sec-2-4"
            label="定理 2.1 の証明"
            excerpt="式 (2.6) の積分が任意のコンパクト集合上で一様収束することから整関数性が従い、s と 1-s の対称性から直ちに ξ(s) = ξ(1-s) を得る。"
            onRequestComment={onRequestComment}
          >
            <p>
              まず式 (2.6) の右辺を <MathInline tex="\widetilde{\xi}(s)" /> とおき、これが <MathInline tex="\mathbb{C}" /> 全体で整関数であることを示す。任意の有界領域{' '}
              <MathInline tex="\lvert s\rvert \le R" /> 上で、<MathInline tex="1 \le u" /> に対して{' '}
              <MathInline tex="\lvert u^{s/2 - 1}\rvert \le u^{R/2 - 1}" /> および{' '}
              <MathInline tex="\lvert u^{(1-s)/2 - 1}\rvert \le u^{(1+R)/2 - 1}" /> が成り立つ。
              補題 2.1 より <MathInline tex="\frac{\theta(u) - 1}{2} \ll e^{-\pi u}" /> であるから、被積分関数は{' '}
              <MathInline tex="u \to \infty" /> で指数的に減衰する <MathInline tex="s" /> に依らない可積分関数で上から抑えられる。
            </p>
            <p>
              また被積分関数は各 <MathInline tex="u \in [1, \infty)" /> を固定するごとに <MathInline tex="s" /> の整関数であるため、積分記号下の微分可能性により{' '}
              <MathInline tex="\widetilde{\xi}(s)" /> は <MathInline tex="\mathbb{C}" /> 全域で正則な整関数となる。補題 2.2 により半平面{' '}
              <MathInline tex="1 < \operatorname{Re}(s)" /> で <MathInline tex="\widetilde{\xi}(s) = \xi(s)" /> であるから、一致の定理によって{' '}
              <MathInline tex="\widetilde{\xi}(s)" /> が <MathInline tex="\xi(s)" /> の唯一の全平面解析接続である。
            </p>
            <p>
              次に式 (2.6) の右辺において <MathInline tex="s" /> を <MathInline tex="1 - s" /> に入れ替えてみよう。
              多項式因子 <MathInline tex="s(1 - s)" /> も、括弧内の指数和 <MathInline tex="u^{\frac{s}{2}-1} + u^{\frac{1-s}{2}-1}" />{' '}
              も、<MathInline tex="s \leftrightarrow 1 - s" /> の入れ替えに対して完全に不変である。したがって直ちに{' '}
              <MathInline tex="\xi(s) = \xi(1 - s)" /> がすべての <MathInline tex="s \in \mathbb{C}" /> で成立する。
            </p>
            <p>
              最後に <MathInline tex="\zeta(s)" /> の極と自明零点を確認する。式 (2.5) を{' '}
              <MathInline tex="\zeta(s)" /> について解くと
            </p>
            <MathBlock
              tex="\zeta(s) = \frac{2\,\xi(s)\,\pi^{s/2}}{s(s - 1)\,\Gamma\!\left(\frac{s}{2}\right)}"
            />
            <p>
              が得られる。<MathInline tex="\xi(s)" /> は整関数であり、<MathInline tex="\Gamma(z)" /> は決してゼロにならず、負の整数{' '}
              <MathInline tex="z = 0, -1, -2, \dots" /> にのみ 1 位の極を持つ（よって <MathInline tex="1/\Gamma(s/2)" /> は{' '}
              <MathInline tex="s = 0, -2, -4, \dots" /> に 1 位の零点を持つ）。
              点 <MathInline tex="s = 0" /> では分母の <MathInline tex="s" /> の極と <MathInline tex="1/\Gamma(s/2)" /> の零点が打ち消し合って正則となる一方（実際は{' '}
              <MathInline tex="\zeta(0) = -\frac{1}{2}" />）、<MathInline tex="s = -2k" />（<MathInline tex="k \in \mathbb{N}" />）では{' '}
              <MathInline tex="1/\Gamma(-k) = 0" /> によって <MathInline tex="\zeta(-2k) = 0" /> となる。また <MathInline tex="s = 1" /> では{' '}
              <MathInline tex="\xi(1) = \xi(0) = \frac{1}{2}" />（式 (2.6) に <MathInline tex="s = 0" /> を代入）、
              <MathInline tex="\Gamma(1/2) = \sqrt{\pi}" /> より留数は{' '}
              <MathInline tex="\operatorname{Res}_{s=1}\zeta(s) = \frac{2 \cdot \frac{1}{2} \cdot \pi^{1/2}}{1 \cdot \sqrt{\pi}} = 1" /> となる。
            </p>
          </ProofBlock>

          <CalloutNote
            id="callout-2-4"
            sectionId="sec-2-4"
            title="ここを覚えておこう（後の章への伏線）：テータ関数が現代の証明にどう繋がるか"
            label="伏線コラム"
            excerpt="1859年にリーマンが導入したテータ関数と反転公式は、第10章〜第12章で学ぶアルポゲらの証明において高次元エルミート格子上のテータリフトへ進化する。"
            marginAnchorId="anchor-mn-2-4"
            onRequestComment={onRequestComment}
          >
            <p>
              第2章で関数等式を生んだ「整数格子 <MathInline tex="\mathbb{Z}" /> 上のガウス和（テータ関数）」は、2026年にレヴェント・アルポゲらが完成させたリーマン予想の証明でも中核をなす概念である
              <button
                type="button"
                className="margin-marker"
                onClick={() => jumpToMarginNote('mn-2-4')}
                title="マージンノート 4（後の章への伏線）を見る"
              >
                注4
              </button>
              。高次元の格子へ舞台を移し、テータ関数を積分核として別の群へ持ち上げる「テータリフトの連鎖」が、最終的な主要不等式を切り拓くことになる。
            </p>
          </CalloutNote>

          <div className="inline-margin-only" id="inline-mn-2-4">
            <MarginNoteCard note={CHAPTER02_MARGIN_NOTES[3]} inline />
          </div>
        </section>

        {/* ============================================================ §2.5 */}
        <section id="sec-2-5" data-section-id="sec-2-5">
          <h2 className="section-heading" data-margin-anchor="sec-2-5">
            <span className="section-heading-num">§2.5</span>
            臨界帯と複素平面上の鏡像対称性
          </h2>

          <div className="inline-margin-only">
            <PrerequisitesBox items={CHAPTER02_PREREQUISITES['sec-2-5']} />
          </div>

          <ProseBlock
            id="blk-2-5-strip"
            sectionId="sec-2-5"
            label="§2.5 臨界帯の閉じ込め"
            excerpt="1 < Re(s) に零点がないことと関数等式 ξ(s) = ξ(1-s) を合わせると、すべての非自明零点が帯 0 ≤ Re(s) ≤ 1 に閉じ込められる。"
            onRequestComment={onRequestComment}
          >
            <p>
              関数等式 <MathInline tex="\xi(s) = \xi(1 - s)" /> が証明されたことで、ゼータ関数の零点が複素平面のどこに潜んでいるのかが一気に絞り込まれる。
            </p>
            <p style={{ marginTop: 10 }}>
              まず <MathInline tex="1 < \operatorname{Re}(s)" /> では、オイラー積と <MathInline tex="\Gamma(s/2) \neq 0" /> により{' '}
              <MathInline tex="\xi(s) \neq 0" /> である。すると定理 2.1 の <MathInline tex="\xi(s) = \xi(1 - s)" /> から、鏡像側である{' '}
              <MathInline tex="\operatorname{Re}(s) < 0" /> においても <MathInline tex="\xi(s) \neq 0" /> が直ちに確定する（この領域で{' '}
              <MathInline tex="\zeta(s)" /> が消えるのは <MathInline tex="1/\Gamma(s/2)" /> が消える自明零点 <MathInline tex="-2, -4, \dots" /> のみ）。したがって、
              <MathInline tex="\xi(s)" /> のすべての零点（すなわち <MathInline tex="\zeta(s)" /> の<strong>非自明零点</strong>）は、幅 1 の帯
            </p>
            <MathBlock
              id="eq-2-8"
              eqNumber="2.8"
              tex="0 \le \operatorname{Re}(s) \le 1"
            />
            <p>
              の内部に閉じ込められる（第6章で境界線 <MathInline tex="\operatorname{Re}(s) = 0, 1" /> 上にも零点がないことを示し、開帯{' '}
              <MathInline tex="0 < \operatorname{Re}(s) < 1" /> に絞られる）。しかも <MathInline tex="\xi(\overline{s}) = \overline{\xi(s)}" />{' '}
              より、零点 <MathInline tex="\rho" /> がもし臨界線 <MathInline tex="\operatorname{Re}(s) = \frac{1}{2}" /> から外れると、
              <MathInline tex="\{\rho,\, 1 - \rho,\, \overline{\rho},\, 1 - \overline{\rho}\}" /> の 4 つ組で現れる。
            </p>
          </ProseBlock>

          <InteractiveComplexPlane />
        </section>
      </article>

      {/* 右カラム：デスクトップ（1200px以上）用 前提知識＆マージンノート */}
      <aside ref={marginRef} className="margin-column" aria-label="前提知識とマージンノート">
        {marginSlots.map((slot) => {
          const topPx = positions[slot.id] ?? 0;
          return (
            <div
              key={slot.id}
              data-margin-card={slot.id}
              className="margin-item-positioned"
              style={{ top: `${topPx}px` }}
            >
              {slot.kind === 'prereq' ? (
                <PrerequisitesBox items={slot.items} onExpandChange={recalculate} />
              ) : (
                <MarginNoteCard note={slot.note} />
              )}
            </div>
          );
        })}
      </aside>
    </div>
  );
}
