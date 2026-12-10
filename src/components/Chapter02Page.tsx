import type { WorkbenchTab } from '../types/content';
import { MathBlock, MathInline } from './Math';
import { MathCard, ProofBlock, RefChip } from './MathBlocks';

interface Chapter02PageProps {
  onOpenWorkbenchTarget: (tab: WorkbenchTab, targetId: string) => void;
}

export function Chapter02Page({ onOpenWorkbenchTarget }: Chapter02PageProps) {
  return (
    <article className="prose-column" aria-label="第2章 本文">
      <header className="chapter-header">
        <p className="chapter-eyebrow">第 2 章（公開サンプル）</p>
        <h1 className="chapter-title">リーマンの関数等式と完備化ゼータ関数</h1>
        <p className="chapter-lead">
          第1章ではディリクレ級数 <MathInline tex="\zeta(s) = \sum_{n=1}^{\infty} n^{-s}" /> が半平面{' '}
          <MathInline tex="1 < \operatorname{Re}(s)" /> で定義され、素数の積と結ばれることを見た。本章では、ガンマ関数とヤコビのテータ関数を橋渡しにすることで、
          <MathInline tex="s = 1" /> の壁を越えて複素平面全域へ解析接続し、直線{' '}
          <MathInline tex="\operatorname{Re}(s) = \frac{1}{2}" /> を鏡とする関数等式{' '}
          <MathInline tex="\xi(s) = \xi(1 - s)" /> を一行ずつ完全に証明する。
        </p>
      </header>

      {/* ============================================================ §2.1 */}
      <section id="sec-2-1" className="prose-section">
        <h2 className="section-heading">
          <span className="section-heading-num">§2.1</span>
          解析接続の壁と「無限素数」としてのガンマ因子
        </h2>

        <p className="prose-p">
          ディリクレ級数 <MathInline tex="\sum_{n=1}^{\infty} n^{-s}" /> は{' '}
          <MathInline tex="1 < \operatorname{Re}(s)" /> の範囲でしか収束しない。したがって、素数分布の秘密が眠っている帯状の領域{' '}
          <MathInline tex="0 < \operatorname{Re}(s) < 1" />（臨界帯）へ踏み込むには、級数の形を一度ほぐして積分表示へ書き直す必要がある{' '}
          <RefChip
            tab="prerequisites"
            targetId="pre-2-1-dirichlet"
            label="前提知識"
            variant="prereq"
            onOpenTarget={onOpenWorkbenchTarget}
          />
          。
        </p>

        <p className="prose-p">
          そこで威力を発揮するのが、ゼータ関数に「実数軸（無限素数）の因子」と呼ばれる{' '}
          <MathInline tex="\pi^{-s/2}\Gamma(s/2)" /> を添えるアイデアである{' '}
          <RefChip
            tab="supplements"
            targetId="note-infinite-prime"
            label="注1：無限素数とは"
            variant="note"
            onOpenTarget={onOpenWorkbenchTarget}
          />
          。まずは各自然数 <MathInline tex="n \in \mathbb{N}" /> に対する単項の積分表示を定義として確認しよう。
        </p>

        <MathCard
          id="def-2-1"
          kind="definition"
          title="定義 2.1（アルキメデス局所因子と単項のメリン積分表示）"
        >
          <p>
            複素数 <MathInline tex="s \in \mathbb{C}" />（<MathInline tex="0 < \operatorname{Re}(s)" />）に対して、
            <MathInline tex="\pi^{-s/2}\Gamma\!\left(\frac{s}{2}\right)" /> をゼータ関数の<strong>アルキメデス局所因子</strong>と呼ぶ。このとき任意の{' '}
            <MathInline tex="n \in \mathbb{N}" /> について次の積分恒等式が成り立つ：
          </p>
          <MathBlock
            id="eq-2-1"
            eqNumber="2.1"
            tex="\pi^{-s/2}\Gamma\!\left(\frac{s}{2}\right) n^{-s} = \int_0^{\infty} e^{-\pi n^2 u}\,u^{\frac{s}{2}-1}\,du \qquad \bigl(0 < \operatorname{Re}(s)\bigr)."
          />
        </MathCard>

        <p className="prose-p">
          ここで <MathInline tex="1 < \operatorname{Re}(s)" /> を仮定し、式 (2.1) をすべての{' '}
          <MathInline tex="n \in \mathbb{N}" /> について足し合わせる{' '}
          <RefChip
            tab="supplements"
            targetId="calc-2-1"
            label="計算補足1：変数変換"
            variant="calc"
            onOpenTarget={onOpenWorkbenchTarget}
          />
          。無限和と広義積分を交換すると、次の積分表示が得られる：
        </p>

        <MathBlock
          id="eq-2-2"
          eqNumber="2.2"
          tex="\pi^{-s/2}\Gamma\!\left(\frac{s}{2}\right)\zeta(s) = \int_0^{\infty} \left(\sum_{n=1}^{\infty} e^{-\pi n^2 u}\right) u^{\frac{s}{2}-1}\,du \qquad \bigl(1 < \operatorname{Re}(s)\bigr)."
        />
      </section>

      {/* ============================================================ §2.2 */}
      <section id="sec-2-2" className="prose-section">
        <h2 className="section-heading">
          <span className="section-heading-num">§2.2</span>
          ヤコビのテータ関数と反転公式
        </h2>

        <p className="prose-p">
          式 (2.2) の括弧の中に現れた級数 <MathInline tex="\sum_{n=1}^{\infty} e^{-\pi n^2 u}" />{' '}
          は、このままでは正の整数 <MathInline tex="n \ge 1" /> しか走っていない。しかし <MathInline tex="n = 0" /> の項（値は{' '}
          <MathInline tex="1" />）と負の整数 <MathInline tex="n \le -1" /> の項を加えて整数全体{' '}
          <MathInline tex="\mathbb{Z}" /> 上の和に揃えると、ポアソンの和公式を通じて驚くべき対称性が現れる{' '}
          <RefChip
            tab="prerequisites"
            targetId="pre-2-2-poisson"
            label="前提：ポアソン和公式"
            variant="prereq"
            onOpenTarget={onOpenWorkbenchTarget}
          />
          。
        </p>

        <MathCard id="def-2-2" kind="definition" title="定義 2.2（ヤコビのテータ関数）">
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
          kind="lemma"
          title="補題 2.1（テータ関数の反転公式と指数減衰評価）"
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
            さらに、<MathInline tex="1 \le t" /> の領域では{' '}
            <MathInline tex="0 \le \frac{1}{2}\bigl(\theta(t) - 1\bigr) \le \frac{e^{-\pi t}}{1 - e^{-\pi}}" />{' '}
            と指数的に急減少する。
          </p>
        </MathCard>

        <p className="prose-p">
          補題 2.1 は、変数 <MathInline tex="t" /> を <MathInline tex="1/t" /> へ裏返しても、因子{' '}
          <MathInline tex="\sqrt{t}" /> を除いて関数形が保たれることを示している{' '}
          <RefChip
            tab="supplements"
            targetId="note-theta-inversion"
            label="注2：反転の幾何学的意味"
            variant="note"
            onOpenTarget={onOpenWorkbenchTarget}
          />{' '}
          <RefChip
            tab="figures"
            targetId="fig-2-1"
            label="図 2.1 を右で操作"
            variant="figure"
            onOpenTarget={onOpenWorkbenchTarget}
          />
          。
        </p>

        <ProofBlock id="proof-2-1">
          <p>
            固定した <MathInline tex="0 < t" /> に対して関数 <MathInline tex="f_t(x) := e^{-\pi t x^2}" />（
            <MathInline tex="x \in \mathbb{R}" />）を考える。ガウス関数の自己双対性と変数変換{' '}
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
            が成り立つことから、等比級数の和により直ちに従う。なお式 (2.2) の和と積分の交換の正当化も右の計算補足にまとめた{' '}
            <RefChip
              tab="supplements"
              targetId="calc-2-2"
              label="計算補足2：順序交換"
              variant="calc"
              onOpenTarget={onOpenWorkbenchTarget}
            />
            。
          </p>
        </ProofBlock>
      </section>

      {/* ============================================================ §2.3 */}
      <section id="sec-2-3" className="prose-section">
        <h2 className="section-heading">
          <span className="section-heading-num">§2.3</span>
          完備化ゼータ関数の構成とリーマンの積分表示
        </h2>

        <p className="prose-p">
          式 (2.2) の左辺 <MathInline tex="\pi^{-s/2}\Gamma(s/2)\zeta(s)" /> は、<MathInline tex="\zeta(s)" /> の極である{' '}
          <MathInline tex="s = 1" /> と <MathInline tex="\Gamma(s/2)" /> の極である <MathInline tex="s = 0" /> の 2 点で発散する。そこで因子{' '}
          <MathInline tex="\frac{1}{2}s(s - 1)" /> を前もって掛けておけば、これら 2 つの 1 位の極がきれいに相殺され、複素平面全体で正則な関数が得られるはずである{' '}
          <RefChip
            tab="supplements"
            targetId="note-euler-riemann"
            label="注3：オイラーとリーマン"
            variant="note"
            onOpenTarget={onOpenWorkbenchTarget}
          />
          。
        </p>

        <MathCard
          id="def-2-3"
          kind="definition"
          title="定義 2.3（完備化ゼータ関数：リーマンのクシー関数）"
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

        <MathCard id="lem-2-2" kind="lemma" title="補題 2.2（リーマンの対称積分表示）">
          <p>
            <MathInline tex="1 < \operatorname{Re}(s)" /> に対して、式 (2.5) の <MathInline tex="\xi(s)" /> は次の積分表示を満たす：
          </p>
          <MathBlock
            id="eq-2-6"
            eqNumber="2.6"
            tex="\xi(s) = \frac{1}{2} - \frac{s(1 - s)}{2}\int_1^{\infty} \left(\frac{\theta(u) - 1}{2}\right)\left(u^{\frac{s}{2}-1} + u^{\frac{1-s}{2}-1}\right)du."
          />
        </MathCard>

        <ProofBlock id="proof-2-2">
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
            と分解できる。これを第1項に代入して境界項を積分すると{' '}
            <RefChip
              tab="supplements"
              targetId="calc-2-3"
              label="計算補足3：境界項の積分"
              variant="calc"
              onOpenTarget={onOpenWorkbenchTarget}
            />
            、次の表現になる：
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
      </section>

      {/* ============================================================ §2.4 */}
      <section id="sec-2-4" className="prose-section">
        <h2 className="section-heading">
          <span className="section-heading-num">§2.4</span>
          関数等式の完全証明と自明零点
        </h2>

        <MathCard
          id="thm-2-1"
          kind="theorem"
          title="定理 2.1（リーマンの関数等式と ζ(s) の解析接続）"
        >
          <p>
            完備化ゼータ関数 <MathInline tex="\xi(s)" /> は複素平面全体 <MathInline tex="\mathbb{C}" /> 上の<strong>整関数</strong>（いたるところ正則な関数）へと一意的に解析接続され、すべての{' '}
            <MathInline tex="s \in \mathbb{C}" /> に対して次の<strong>関数等式</strong>を満たす：
          </p>
          <MathBlock
            id="eq-2-7"
            eqNumber="2.7"
            tex="\xi(s) = \xi(1 - s) \qquad (\forall s \in \mathbb{C})."
          />
          <p>
            さらに、これにより <MathInline tex="\zeta(s)" /> は <MathInline tex="\mathbb{C} \setminus \{1\}" />{' '}
            へ有理型に解析接続され、<MathInline tex="s = 1" /> に留数 <MathInline tex="1" /> の 1 位の極のみを持ち、負の偶数{' '}
            <MathInline tex="s = -2k" />（<MathInline tex="k \in \mathbb{N}" />）において<strong>自明な零点</strong>{' '}
            <MathInline tex="\zeta(-2k) = 0" /> をとる。
          </p>
        </MathCard>

        <ProofBlock id="proof-2-3">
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
          <MathBlock tex="\zeta(s) = \frac{2\,\xi(s)\,\pi^{s/2}}{s(s - 1)\,\Gamma\!\left(\frac{s}{2}\right)}" />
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

        <p className="prose-p">
          なお、ここで主役を演じたテータ関数の反転公式は、2026年にレヴェント・アルポゲらが完成させた現代の証明へと一直線に繋がっていく{' '}
          <RefChip
            tab="supplements"
            targetId="note-alpoge-foreshadow"
            label="注4：後の章への伏線"
            variant="note"
            onOpenTarget={onOpenWorkbenchTarget}
          />
          。
        </p>
      </section>

      {/* ============================================================ §2.5 */}
      <section id="sec-2-5" className="prose-section">
        <h2 className="section-heading">
          <span className="section-heading-num">§2.5</span>
          臨界帯と複素平面上の鏡像対称性
        </h2>

        <p className="prose-p">
          関数等式 <MathInline tex="\xi(s) = \xi(1 - s)" /> が証明されたことで、ゼータ関数の零点が複素平面のどこに潜んでいるのかが一気に絞り込まれる{' '}
          <RefChip
            tab="figures"
            targetId="fig-2-2"
            label="図 2.2 を右で操作"
            variant="figure"
            onOpenTarget={onOpenWorkbenchTarget}
          />
          。
        </p>

        <p className="prose-p">
          まず <MathInline tex="1 < \operatorname{Re}(s)" /> では、オイラー積と <MathInline tex="\Gamma(s/2) \neq 0" /> により{' '}
          <MathInline tex="\xi(s) \neq 0" /> である。すると定理 2.1 の <MathInline tex="\xi(s) = \xi(1 - s)" /> から、鏡像側である{' '}
          <MathInline tex="\operatorname{Re}(s) < 0" /> においても <MathInline tex="\xi(s) \neq 0" /> が直ちに確定する（この領域で{' '}
          <MathInline tex="\zeta(s)" /> が消えるのは <MathInline tex="1/\Gamma(s/2)" /> が消える自明零点 <MathInline tex="-2, -4, \dots" /> のみ）。したがって、
          <MathInline tex="\xi(s)" /> のすべての零点（すなわち <MathInline tex="\zeta(s)" /> の<strong>非自明零点</strong>）は、幅 1 の帯
        </p>

        <MathBlock id="eq-2-8" eqNumber="2.8" tex="0 \le \operatorname{Re}(s) \le 1" />

        <p className="prose-p">
          の内部に閉じ込められる（第6章で境界線 <MathInline tex="\operatorname{Re}(s) = 0, 1" /> 上にも零点がないことを示し、開帯{' '}
          <MathInline tex="0 < \operatorname{Re}(s) < 1" /> に絞られる）。しかも <MathInline tex="\xi(\overline{s}) = \overline{\xi(s)}" />{' '}
          より、零点 <MathInline tex="\rho" /> がもし臨界線 <MathInline tex="\operatorname{Re}(s) = \frac{1}{2}" /> から外れると、
          <MathInline tex="\{\rho,\, 1 - \rho,\, \overline{\rho},\, 1 - \overline{\rho}\}" /> の 4 つ組で現れる{' '}
          <RefChip
            tab="prerequisites"
            targetId="pre-2-5-schwarz"
            label="前提：鏡像原理"
            variant="prereq"
            onOpenTarget={onOpenWorkbenchTarget}
          />
          。
        </p>

        <p className="prose-p">
          右側のワークベンチ（図 2.2）で点 <MathInline tex="s" /> を動かしながら、
          <MathInline tex="\operatorname{Re}(s) = \frac{1}{2}" /> に乗った瞬間に 4 つ組が 2 つ組へ縮退する様子と、
          <MathInline tex="\xi(s) = \xi(1 - s)" /> の数値一致を実際に確かめてみてほしい。
        </p>
      </section>
    </article>
  );
}
