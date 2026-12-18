import{P as $}from"./ChapterOneFigures-Bq9nHB-M.js";import"./index-Ckdvc-NH.js";import"./katex-Dc8nsIP1.js";import"./primeMath-o0TqOb4l.js";const t=`# 第<!--chnum:prime-map-->3<!--/chnum-->章 チェビシェフの階段と「誤差」という問い——素数分布の地図を描く

<!--ch:arithmetic-abel-->[第2章](./ch02-arithmetic-and-abel-summation.md)<!--/ch-->で私たちは、算術の基本定理・メビウス反転・アーベルの部分和分という解析的整数論の$3$つの基礎道具を手に入れ、$\\sum_{1 \\le n \\le x}\\log n = x\\log x - x + O(\\log x)$と$\\log n = \\sum_{d \\mid n}\\Lambda(d)$まで辿り着いた。しかし素数の個数$\\pi(x)$がどれくらいの大きさで増えるのか、また$\\log p$の重みから$\\pi(x)$をどう取り戻すのかは、まだこれから示す課題である。いよいよ本章では、これらを素数の数え上げへと実戦投入する。

素数を単純に$1$個ずつ数える$\\pi(x)$の代わりに、素数$p$を$\\log p$で重みづけし素数冪$p^k$も込めた**チェビシェフの階段関数**$\\psi(x)$を主役に据えると、$\\pi(x)$を上下から$\\frac{x}{\\log x}$の正の定数倍で挟めること（**チェビシェフの不等式**）、そして素数の逆数和$\\sum_{p\\le x}\\frac{1}{p}$が$\\log\\log x$の速さで発散すること（**メルテンスの初等評価**）が初等的な計算だけで次々と証明できる。さらに部分和分によって素数定理の主張（$\\pi(x)\\sim \\frac{x}{\\log x}$と$\\psi(x)\\sim x$）が互いに同値であること、および誤差評価については$\\psi(x)$から$\\pi(x)$への翻訳を本章で導けることを確かめたうえで（逆向きの$\\pi(x)$から$\\psi(x)$への誤差の翻訳は<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->で示す）、最後に漸近式$\\psi(x)\\sim x$の先にある「誤差$\\psi(x) - x$の限界」という本書の到達目標を定め、<!--ch:zeta-euler-->[第4章](./ch04-zeta-and-euler-product.md)<!--/ch-->のゼータ関数へと乗り出す理由を明確にする。

---

<a id="sec-3-1"></a>
## §3.1 三つの素数階段$\\pi(x), \\vartheta(x), \\psi(x)$——素数定理の同値な姿

::: prereq
### 定義 1.1（素数計数関数$\\pi(x)$） | <!--ref:preface#def-1-1|{label} §{n}.1 定義 {n}.1-->[第1章 §1.1 定義 1.1](./ch01-preface.md#def-1-1)<!--/ref-->
実数$x \\ge 0$に対して$x$以下の素数の個数を$\\pi(x) := \\sum_{p \\le x} 1$と定義する。

### 定理 2.1（算術の基本定理と$p$-進付値$\\nu_p(n)$） | <!--ref:arithmetic-abel#thm-2-1|第{n}章 §{n}.1 定理 {n}.1-->[第2章 §2.1 定理 2.1](./ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->
任意の自然数$n \\in \\mathbb{N}$は素数の冪の積として順序を除き一意的に表され、$n = \\prod_p p^{\\nu_p(n)}$と$\\nu_p(mn) = \\nu_p(m) + \\nu_p(n)$が成り立つ。

### 定義 2.2（フォン・マンゴルト関数$\\Lambda(n)$） | <!--ref:arithmetic-abel#def-2-2|第{n}章 §{n}.2 定義 {n}.2-->[第2章 §2.2 定義 2.2](./ch02-arithmetic-and-abel-summation.md#def-2-2)<!--/ref-->
$n = p^k\\ (k \\ge 1)$のとき$\\Lambda(n) = \\log p$、それ以外で$0$をとる数論的関数。

### 定義 2.4（漸近記号） | <!--ref:arithmetic-abel#def-2-4|第{n}章 §{n}.3 定義 {n}.4-->[第2章 §2.3 定義 2.4](./ch02-arithmetic-and-abel-summation.md#def-2-4)<!--/ref-->
$O(\\cdot)$、$\\ll$、$\\asymp$、および$\\sim$の定義と、添字なしの暗黙定数が絶対定数である規約。

### 定理 2.3（アーベルの部分和分公式） | <!--ref:arithmetic-abel#thm-2-3|第{n}章 §{n}.3 定理 {n}.3-->[第2章 §2.3 定理 2.3](./ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref-->
階段関数$A(x) = \\sum_{1 \\le n \\le x} a_n$、自然数$m_0 \\in \\mathbb{N}$（ただし$n < m_0$で$a_n = 0$）、実数$x \\ge m_0$、および$f \\in C^1([m_0, x])$に対して$\\sum_{m_0 \\le n \\le x} a_n f(n) = A(x)f(x) - \\int_{m_0}^x A(t)f'(t)\\,dt$が成り立つ。

:::

19世紀半ば、ロシアの数学者**パフヌティ・チェビシェフ**（Pafnuty Chebyshev）は、素数1個に1を足す$\\pi(x)$の代わりに、素数$p$に重み$\\log p$を付けて足し上げる次の2つの階段関数を導入した（[\`[Che1852]\`](../references/bibliography.md#bib-che1852)）。なぜこの重みづけがこれほど自然なのだろうか。まず定義を置き、$\\pi(x)$との正確な関係を確認しよう。

<a id="def-3-1"></a>
> **定義 3.1（チェビシェフ関数）**
> 実数$x \\ge 0$に対して、**第1チェビシェフ関数**（first Chebyshev function）$\\vartheta(x)$と**第2チェビシェフ関数**（second Chebyshev function）$\\psi(x)$を次のように定義する：
>
> $$
> \\begin{aligned}
> \\vartheta(x) &:= \\sum_{p \\le x} \\log p, \\\\
> \\psi(x) &:= \\sum_{n \\le x} \\Lambda(n) = \\sum_{\\substack{p \\in \\mathcal{P},\\ k \\in \\mathbb{N} \\\\ p^k \\le x}} \\log p.
> \\end{aligned}
> $$

$x < 2$では$\\vartheta(x) = \\psi(x) = 0$である。小さな値で$3$つの関数の違いを追いかけよう。$x = 7$までは素数$2, 3, 5, 7$により$\\pi(7) = 4$、$\\vartheta(7) = \\log(2\\cdot 3\\cdot 5\\cdot 7) = \\log 210$である一方、$\\psi(7)$には$4 = 2^2$の跳び$\\log 2$も加わるため、<!--ex:preface#exr-1-4|第{n}章 問題 {n}.4-->[第1章 問題 1.4](../exercises/ex01.md#exr-1-4)<!--/ex-->で出会った最小公倍数$\\operatorname{lcm}(1, \\dots, 7) = 420$を用いて$\\psi(7) = \\log 420$となる。

ここで$x = 8 = 2^3$をまたぐ瞬間を見てみよう。$8$は合成数なので$\\pi(8) = 4$も$\\vartheta(8) = \\log 210$もまったく増えない。しかし<!--ref:arithmetic-abel#table-2-1|第{n}章 §{n}.2の表-->[第2章 §2.2の表](./ch02-arithmetic-and-abel-summation.md#table-2-1)<!--/ref-->で確かめた通り$8 = 2^3$は単一素数の冪であるため$\\Lambda(8) = \\log 2$が働き、最小公倍数が$420$から$840$へ$2$倍に増えて$\\psi(8-) = \\log 420$から$\\psi(8) = \\log 840$へと跳び上がる。続いて$9 = 3^2$で$3$倍の$2520$に増えたあと、異なる素数の積$10 = 2 \\cdot 5$では$\\Lambda(10) = 0$ゆえ増えず、$x = 10$では

$$
\\begin{aligned}
\\vartheta(10) &= \\log(2 \\cdot 3 \\cdot 5 \\cdot 7) = \\log 210, \\\\
\\psi(10) &= \\log(2^3 \\cdot 3^2 \\cdot 5 \\cdot 7) = \\log 2520
\\end{aligned}
$$

となる。なお、$x \\ge 1$に対しては$e^{\\psi(x)} = \\operatorname{lcm}(1, 2, \\dots, \\lfloor x \\rfloor)$という関係も成り立つ<!--mn:mn-3-1-->。

ここで素数冪の寄与がどれほど大きくなれるかを見積もってみよう。$k \\ge 2$に対して$p^k \\le x$なら必ず$p^2 \\le x$すなわち底の素数は$p \\le \\sqrt{x}$に限られる。しかも$1$つの底$p$から来る$k = 2, 3, \\dots$の寄与を全部合わせても、$p^k \\le x$なる最大の$k$は高々$\\frac{\\log x}{\\log p}$なので、その寄与はせいぜい$\\frac{\\log x}{\\log p}\\cdot\\log p = \\log x$以下にしかならない。たとえば$x = 100$では素数自体は$\\pi(100) = 25$個あるのに対し、$2$乗以上の冪が$100$以下に入る底は$\\sqrt{100} = 10$以下の$2, 3, 5, 7$の$4$個だけであり、全体の寄与も$4\\log 100 \\le \\sqrt{100}\\log 100$以下に収まる。実際、$\\psi(x)$と$\\vartheta(x)$の差は次のように$x$に比べて極めて小さく抑えられる。

::: margin mn-3-1 | 計算例と性質 | $e^{\\psi(x)} = \\operatorname{lcm}(1, 2, \\dots, \\lfloor x \\rfloor)$
$\\operatorname{lcm}(1, 2, \\dots, \\lfloor x \\rfloor)$の素因数分解において、各素数$p \\le x$の指数は「$p^k \\le x$を満たす最大の整数$k = \\lfloor \\log x / \\log p \\rfloor$」に一致します。

対数をとれば$\\sum_{p \\le x}\\lfloor \\log x / \\log p\\rfloor \\log p = \\psi(x)$となり、実際に$2520 = 2^3 \\cdot 3^2 \\cdot 5 \\cdot 7 = \\operatorname{lcm}(1, 2, \\dots, 10)$と一致します。
:::

<a id="lem-3-1"></a>
> **補題 3.1（$\\psi(x)$と$\\vartheta(x)$の差の評価）**
> すべての実数$x \\ge 1$に対して次が成り立つ：
>
> 1. $\\displaystyle \\psi(x) = \\sum_{1 \\le k \\le \\frac{\\log x}{\\log 2}} \\vartheta(x^{1/k}) = \\sum_{p \\le x} \\left\\lfloor \\frac{\\log x}{\\log p}\\right\\rfloor \\log p \\le \\pi(x)\\log x$.
> 2. $\\displaystyle 0 \\le \\psi(x) - \\vartheta(x) \\le \\sqrt{x}\\log x$.

**証明.** 1. $p^k \\le x$は$k\\log p \\le \\log x$すなわち$p \\le x^{1/k}$と同値であり、$p \\ge 2$より$k > \\frac{\\log x}{\\log 2}$ならば$p^k \\ge 2^k > x$となる。したがって、和を指数$k$で切れば

$$
\\begin{aligned}
\\psi(x)
&= \\sum_{1 \\le k \\le \\frac{\\log x}{\\log 2}} \\sum_{p \\le x^{1/k}} \\log p \\\\
&= \\sum_{1 \\le k \\le \\frac{\\log x}{\\log 2}} \\vartheta(x^{1/k})
\\end{aligned}
$$

であり、逆に素数$p \\le x$ごとに可能な$k$の個数を数えれば$1 \\le k \\le \\left\\lfloor \\frac{\\log x}{\\log p}\\right\\rfloor$となるため

$$
\\begin{aligned}
\\psi(x)
&= \\sum_{p \\le x} \\left\\lfloor \\frac{\\log x}{\\log p}\\right\\rfloor \\log p \\\\
&\\le \\sum_{p \\le x} \\frac{\\log x}{\\log p}\\log p = \\pi(x)\\log x
\\end{aligned}
$$

が得られる。

2. (1)の第2表示から$\\vartheta(x) = \\sum_{p \\le x}\\log p$を引くと、

$$
\\psi(x) - \\vartheta(x) = \\sum_{p \\le x} \\left(\\left\\lfloor \\frac{\\log x}{\\log p}\\right\\rfloor - 1\\right)\\log p \\ge 0.
$$

ここで和の対象のうち$\\sqrt{x} < p \\le x$を満たす素数では$1 \\le \\frac{\\log x}{\\log p} < 2$となるため$\\left\\lfloor \\frac{\\log x}{\\log p}\\right\\rfloor - 1 = 0$であり、和に残るのは$p \\le \\sqrt{x}$の素数のみである。各$p \\le \\sqrt{x}$に対して$\\left\\lfloor \\frac{\\log x}{\\log p}\\right\\rfloor - 1 < \\frac{\\log x}{\\log p}$を用いると、

$$
\\psi(x) - \\vartheta(x) \\le \\sum_{p \\le \\sqrt{x}} \\left(\\frac{\\log x}{\\log p}\\right)\\log p = \\pi(\\sqrt{x})\\log x \\le \\sqrt{x}\\log x
$$

を得る（$x \\ge 1$に対し$\\pi(\\sqrt{x}) \\le \\sqrt{x}$）。$\\blacksquare$

$\\pi(x)$と$\\vartheta(x)$の間はアーベルの部分和分でいつでも往来できるため、素数定理の主張も$\\pi(x)$、$\\vartheta(x)$、$\\psi(x)$のどれで書いても完全に同値になる。

<a id="thm-3-1"></a>
> **定理 3.1（$\\pi(x)$と$\\vartheta(x)$の相互変換および素数定理の同値表現）**
> 1. すべての実数$x \\ge 2$に対して、次の2つの積分公式が成り立つ：
>
>    $$
>    \\begin{aligned}
>    \\vartheta(x) &= \\pi(x)\\log x - \\int_2^x \\frac{\\pi(t)}{t}\\,dt, \\\\
>    \\pi(x) &= \\frac{\\vartheta(x)}{\\log x} + \\int_2^x \\frac{\\vartheta(t)}{t(\\log t)^2}\\,dt.
>    \\end{aligned}
>    $$
>
> 2. $x \\to \\infty$のとき、次の3つの条件は互いに同値である：
>
>    $$
>    \\pi(x) \\sim \\frac{x}{\\log x} \\iff \\vartheta(x) \\sim x \\iff \\psi(x) \\sim x.
>    $$

**証明.** 1. $n \\in \\mathcal{P}$のとき$a_n = 1$、それ以外で$a_n = 0$とおけば$A(t) = \\pi(t)$（$t < 2$で$0$）である。$m_0 = 2$とし$f(t) = \\log t \\in C^1([2, x])$に<!--ref:arithmetic-abel#thm-2-3|第{n}章 定理 {n}.3-->[第2章 定理 2.3](./ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref--> (2)を適用すると、

$$
\\vartheta(x) = \\sum_{2 \\le n \\le x} a_n \\log n = \\pi(x)\\log x - \\int_2^x \\frac{\\pi(t)}{t}\\,dt.
$$

同様に、$n \\in \\mathcal{P}$のとき$b_n = \\log n$、それ以外で$b_n = 0$とおけば$B(t) = \\vartheta(t)$（$t < 2$で$0$）である。関数$g(t) = \\frac{1}{\\log t}$は$[2, x]$上で$C^1$級であり$g'(t) = -\\frac{1}{t(\\log t)^2}$となるから、<!--ref:arithmetic-abel#thm-2-3|第{n}章 定理 {n}.3-->[第2章 定理 2.3](./ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref--> (2)より

$$
\\pi(x) = \\sum_{2 \\le n \\le x} b_n \\frac{1}{\\log n} = \\frac{\\vartheta(x)}{\\log x} + \\int_2^x \\frac{\\vartheta(t)}{t(\\log t)^2}\\,dt
$$

を得る。

2. まず$\\vartheta(x) \\sim x \\iff \\psi(x) \\sim x$は、<!--ref:prime-map#lem-3-1|補題 {n}.1-->[補題 3.1](#lem-3-1)<!--/ref--> (2)により$0 \\le \\frac{\\psi(x) - \\vartheta(x)}{x} \\le \\frac{\\log x}{\\sqrt{x}} \\to 0\\ (x \\to \\infty)$となることから直ちに従う。

次に$\\vartheta(x) \\sim x \\implies \\pi(x) \\sim \\frac{x}{\\log x}$を示す。$\\vartheta(x) \\sim x$ならば$\\vartheta(t)/t$は$[2, \\infty)$上で有界であるから、ある定数$C > 0$が存在してすべての$t \\ge 2$で$\\vartheta(t) \\le Ct$が成り立つ。$x > 4$とし、積分を$[2, \\sqrt{x}]$と$[\\sqrt{x}, x]$に分けて評価すると、

$$
\\begin{aligned}
\\int_2^x \\frac{\\vartheta(t)}{t(\\log t)^2}\\,dt
&\\le \\int_2^{\\sqrt{x}} \\frac{C}{(\\log 2)^2}\\,dt + \\int_{\\sqrt{x}}^x \\frac{C}{(\\log\\sqrt{x})^2}\\,dt \\\\
&\\le \\frac{C\\sqrt{x}}{(\\log 2)^2} + \\frac{4Cx}{(\\log x)^2}.
\\end{aligned}
$$

(1)の第2式の両辺に$\\frac{\\log x}{x}$を掛けると、

$$
\\frac{\\pi(x)}{x/\\log x} = \\frac{\\vartheta(x)}{x} + \\frac{\\log x}{x}\\int_2^x \\frac{\\vartheta(t)}{t(\\log t)^2}\\,dt
$$

となり、第2項は次のように$0$へ収束する：

$$
0 \\le \\frac{\\log x}{x}\\int_2^x \\frac{\\vartheta(t)}{t(\\log t)^2}\\,dt \\le \\frac{C\\log x}{(\\log 2)^2\\sqrt{x}} + \\frac{4C}{\\log x} \\xrightarrow{x \\to \\infty} 0.
$$

よって$\\lim_{x\\to\\infty}\\frac{\\pi(x)}{x/\\log x} = \\lim_{x\\to\\infty}\\frac{\\vartheta(x)}{x} = 1$を得る。

逆に$\\pi(x) \\sim \\frac{x}{\\log x} \\implies \\vartheta(x) \\sim x$を示す。仮定より定数$C' > 0$が存在してすべての$t \\ge 2$で$\\pi(t) \\le C'\\frac{t}{\\log t}$が成り立つ。$x > 4$で積分を同様に2分割すると、

$$
\\begin{aligned}
\\int_2^x \\frac{\\pi(t)}{t}\\,dt
&\\le \\int_2^{\\sqrt{x}} \\frac{C'}{\\log 2}\\,dt + \\int_{\\sqrt{x}}^x \\frac{C'}{\\log\\sqrt{x}}\\,dt \\\\
&\\le \\frac{C'\\sqrt{x}}{\\log 2} + \\frac{2C'x}{\\log x}.
\\end{aligned}
$$

したがって(1)の第1式を$x$で割ると$\\frac{\\vartheta(x)}{x} = \\frac{\\pi(x)}{x/\\log x} - \\frac{1}{x}\\int_2^x \\frac{\\pi(t)}{t}\\,dt$となり、誤差の積分項は$0 \\le \\frac{1}{x}\\int_2^x \\frac{\\pi(t)}{t}\\,dt \\le \\frac{C'}{(\\log 2)\\sqrt{x}} + \\frac{2C'}{\\log x} \\to 0\\ (x \\to \\infty)$と挟まれるため$0$に収束する。ゆえに$\\lim_{x\\to\\infty}\\frac{\\vartheta(x)}{x} = 1$が成り立つ。$\\blacksquare$

---

<a id="sec-3-2"></a>
## §3.2 中心二項係数とチェビシェフの不等式——初等手法が捉えた素数の帯

::: prereq
### 定理 2.1（算術の基本定理と$p$-進付値$\\nu_p(n)$） | <!--ref:arithmetic-abel#thm-2-1|第{n}章 §{n}.1 定理 {n}.1-->[第2章 §2.1 定理 2.1](./ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->
任意の自然数$n$に対して$n = \\prod_p p^{\\nu_p(n)}$および$\\nu_p(mn) = \\nu_p(m) + \\nu_p(n)$が成り立つ。

### 定義 2.2（フォン・マンゴルト関数$\\Lambda(n)$） | <!--ref:arithmetic-abel#def-2-2|第{n}章 §{n}.2 定義 {n}.2-->[第2章 §2.2 定義 2.2](./ch02-arithmetic-and-abel-summation.md#def-2-2)<!--/ref-->
$n = p^k\\ (k \\ge 1)$のとき$\\Lambda(n) = \\log p$、それ以外で$0$をとる数論的関数。

### 定義 3.1・補題 3.1（チェビシェフ関数と$\\psi(x) - \\vartheta(x)$の評価） | <!--ref:prime-map#lem-3-1|第{n}章 §{n}.1 補題 {n}.1-->[第3章 §3.1 補題 3.1](#lem-3-1)<!--/ref-->
$\\psi(x) = \\sum_{p \\le x} \\lfloor \\log x / \\log p \\rfloor \\log p \\le \\pi(x)\\log x$および$0 \\le \\psi(x) - \\vartheta(x) \\le \\sqrt{x}\\log x$が成り立つ。
:::

では、これらチェビシェフの階段関数$\\vartheta(x), \\psi(x)$を使って、実際に素数の分布をどれほど精密に捕まえられるだろうか。チェビシェフが突破口にしたのは、実は素数表ではなく**階乗$n!$の素因数分解**だった。小さな例$6! = 720 = 2^4 \\cdot 3^2 \\cdot 5$で$p = 2$の指数を数えてみよう。$1$から$6$までのうち$2$の倍数は$2, 4, 6$の$\\lfloor 6/2\\rfloor = 3$個あり、そのうち$4$の倍数である$4$だけがさらにもう$1$つ因子$2$を持つので$\\lfloor 6/4\\rfloor = 1$個を加えれば、合計$\\nu_2(6!) = 3 + 1 = 4$と正確に求まる。一般の$n!$でも同じ数え方が成り立つ。

<a id="lem-3-2"></a>
> **補題 3.2（ルジャンドルの公式）**
> 任意の自然数$n \\in \\mathbb{N}$と素数$p \\in \\mathcal{P}$に対して、$n!$に含まれる素数$p$の指数は
>
> $$
> \\nu_p(n!) = \\sum_{k=1}^\\infty \\left\\lfloor \\frac{n}{p^k}\\right\\rfloor
> $$
>
> で与えられる（$p^k > n$の項は$0$なので有限和である）。これを**ルジャンドルの公式**（Legendre's formula）という。したがって対数をとれば
>
> $$
> \\log(n!) = \\sum_{d=1}^n \\Lambda(d)\\left\\lfloor \\frac{n}{d}\\right\\rfloor
> $$
>
> が成り立つ。

**証明.** <!--ref:arithmetic-abel#thm-2-1|第{n}章 定理 {n}.1-->[第2章 定理 2.1](./ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->より$\\nu_p(n!) = \\sum_{j=1}^n \\nu_p(j)$である。各$j \\in \\{1, \\dots, n\\}$について、$\\nu_p(j)$は$p^k \\mid j$を満たす正の整数$k \\in \\mathbb{N}$の個数に等しい。和の順序を入れ替えると、

$$
\\begin{aligned}
\\nu_p(n!)
&= \\sum_{j=1}^n \\sum_{\\substack{k \\ge 1 \\\\ p^k \\mid j}} 1 \\\\
&= \\sum_{k=1}^\\infty \\#\\bigl\\{1 \\le j \\le n : p^k \\mid j\\bigr\\} = \\sum_{k=1}^\\infty \\left\\lfloor \\frac{n}{p^k}\\right\\rfloor
\\end{aligned}
$$

となる（$1 \\le j \\le n$の中の$p^k$の倍数は$p^k, 2p^k, \\dots, \\lfloor n/p^k\\rfloor p^k$である）。ゆえに

$$
\\begin{aligned}
\\log(n!)
&= \\sum_{p \\in \\mathcal{P}} \\nu_p(n!)\\log p \\\\
&= \\sum_{p \\in \\mathcal{P}} \\sum_{k=1}^\\infty \\left\\lfloor \\frac{n}{p^k}\\right\\rfloor \\log p = \\sum_{d=1}^n \\Lambda(d)\\left\\lfloor \\frac{n}{d}\\right\\rfloor
\\end{aligned}
$$

が成り立つ。$\\blacksquare$

チェビシェフが原論文（[\`[Che1852]\`](../references/bibliography.md#bib-che1852)）で与えた$1$に近い歴史的評価（章末余白コラム参照）に比べれば定数は粗くなるが、$\\binom{2m}{m} = \\frac{(2m)!}{(m!)^2}$という**中心二項係数**<!--mn:mn-3-2-->の素因数分解にルジャンドルの公式を適用するだけで、素数定理の真のオーダー$x/\\log x$を上下から明示的な正の定数倍で挟み撃ちにする不等式が鮮やかに証明できる。

::: margin mn-3-2 | 発想のポイント | 中心二項係数
$\\binom{2m}{m} = \\frac{2m(2m-1)\\cdots(m+1)}{m!}$の形から分かる通り、$m < p \\le 2m$の範囲にある素数$p$は分子には1回だけ現れ、分母の$m!$には一切現れません。

したがって中心二項係数は「区間$(m, 2m]$の素数の積」を丸ごと約数として含み、逆に各素数の指数は常に$\\lfloor \\log(2m)/\\log p\\rfloor$以下に抑えられるため、$\\psi$の上下界を同時に切り出せます。
:::

<a id="thm-3-2"></a>
> **定理 3.2（チェビシェフの不等式）**
> すべての実数$x \\ge 2$に対して、次の明示的な上下界が成り立つ：
>
> $$
> \\begin{aligned}
> \\frac{\\log 2}{4}x &\\le \\psi(x) \\le (4\\log 2 + 2)x, \\\\
> \\frac{\\log 2}{4}\\frac{x}{\\log x} &\\le \\pi(x) \\le (8\\log 2 + 2)\\frac{x}{\\log x}.
> \\end{aligned}
> $$
>
> とくに$\\psi(x) \\asymp x$および$\\pi(x) \\asymp \\frac{x}{\\log x}$である。

**証明.** 任意の正の整数$m \\in \\mathbb{N}$に対して中心二項係数$\\binom{2m}{m}$の大きさを上下から挟もう。二項展開$(1+1)^{2m} = \\sum_{k=0}^{2m}\\binom{2m}{k}$においてすべての項が正なので$\\binom{2m}{m} < 4^m$が成り立つ。一方、

$$
\\binom{2m}{m} = \\prod_{j=1}^m \\frac{m + j}{j} = \\prod_{j=1}^m \\left(1 + \\frac{m}{j}\\right) \\ge \\prod_{j=1}^m 2 = 2^m
$$

であるから、$2^m \\le \\binom{2m}{m} < 4^m$を得る。

**ステップ1：$\\psi(x)$の下界.** <!--ref:prime-map#lem-3-2|補題 {n}.2-->[補題 3.2](#lem-3-2)<!--/ref-->より、各素数$p$について

$$
\\nu_p\\binom{2m}{m} = \\nu_p\\bigl((2m)!\\bigr) - 2\\nu_p(m!) = \\sum_{k=1}^\\infty \\left(\\left\\lfloor \\frac{2m}{p^k}\\right\\rfloor - 2\\left\\lfloor \\frac{m}{p^k}\\right\\rfloor\\right).
$$

任意の実数$u$を$u = \\lfloor u\\rfloor + \\{u\\}$と書くと、$\\lfloor 2u\\rfloor - 2\\lfloor u\\rfloor = \\lfloor 2\\{u\\}\\rfloor$であり、$0 \\le 2\\{u\\} < 2$ゆえこの差は$0$または$1$しかとらない。さらに$p^k > 2m$の項は$0$であるため、和の非零項の個数は最大でも$\\left\\lfloor \\frac{\\log(2m)}{\\log p}\\right\\rfloor$個である。よって$\\nu_p\\binom{2m}{m} \\le \\left\\lfloor \\frac{\\log(2m)}{\\log p}\\right\\rfloor$となり、<!--ref:prime-map#lem-3-1|補題 {n}.1-->[補題 3.1](#lem-3-1)<!--/ref--> (1)を合わせれば

$$
\\begin{aligned}
m\\log 2 \\le \\log\\binom{2m}{m}
&= \\sum_{p \\le 2m} \\nu_p\\binom{2m}{m}\\log p \\\\
&\\le \\sum_{p \\le 2m}\\left\\lfloor \\frac{\\log(2m)}{\\log p}\\right\\rfloor \\log p = \\psi(2m)
\\end{aligned}
$$

を得る。任意の実数$x \\ge 2$に対し$m := \\lfloor x/2 \\rfloor \\ge 1$とおけば、$2m \\le x$かつ$m + 1 > x/2$より$m \\ge \\frac{m+1}{2} > \\frac{x}{4}$であるから、

$$
\\psi(x) \\ge \\psi(2m) \\ge m\\log 2 > \\frac{\\log 2}{4}x.
$$

**ステップ2：$\\vartheta(x)$と$\\psi(x)$の上界.** 今度は$m < p \\le 2m$を満たす素数$p$に注目する。このとき$p > m$ゆえ$p \\nmid m!$（つまり$\\nu_p(m!) = 0$）であり、さらに$m \\ge 1$より$p \\ge 2$なので$p^2 \\ge 2p > 2m$、よって$2m$以下の$p$の倍数は$p$自身ただ1つであり$\\nu_p\\bigl((2m)!\\bigr) = 1$となる。したがってすべての素数$p \\in (m, 2m]$について$\\nu_p\\binom{2m}{m} = 1$が成り立ち、積$\\prod_{m < p \\le 2m} p$は$\\binom{2m}{m}$を割り切る。対数をとれば

$$
\\vartheta(2m) - \\vartheta(m) = \\sum_{m < p \\le 2m} \\log p \\le \\log\\binom{2m}{m} < (2\\log 2)m \\qquad (m \\in \\mathbb{N})
$$

が得られる。これを用いて、すべての自然数$n \\in \\mathbb{N}$に対して$\\vartheta(n) \\le (4\\log 2)n$が成り立つことを$n$に関する強い帰納法で示そう。

- $n = 1$のとき$\\vartheta(1) = 0 < 4\\log 2$、$n = 2$のとき$\\vartheta(2) = \\log 2 < 8\\log 2$で成り立つ。
- $n \\ge 3$が偶数$n = 2m\\ (m \\ge 2)$のとき、帰納法の仮定を$m$に適用して

  $$
  \\begin{aligned}
  \\vartheta(2m)
  &= \\vartheta(m) + \\bigl(\\vartheta(2m) - \\vartheta(m)\\bigr) \\\\
  &\\le (4\\log 2)m + (2\\log 2)m = (6\\log 2)m < (4\\log 2)(2m).
  \\end{aligned}
  $$

- $n \\ge 3$が奇数$n = 2m + 1\\ (m \\ge 1)$のとき、$m + 1 < 2m + 1$に帰納法の仮定を適用し、上の評価を$m + 1$に使えば、$6(m+1) = 6m + 6 \\le 8m + 4 = 4(2m+1)$（$m \\ge 1$より成立）であるから、

  $$
  \\begin{aligned}
  \\vartheta(2m + 1) \\le \\vartheta(2m + 2)
  &\\le (4\\log 2)(m+1) + (2\\log 2)(m+1) \\\\
  &= (6\\log 2)(m+1) \\le (4\\log 2)(2m + 1).
  \\end{aligned}
  $$

これで任意の$x \\ge 2$に対し$\\vartheta(x) = \\vartheta(\\lfloor x \\rfloor) \\le (4\\log 2)\\lfloor x \\rfloor \\le (4\\log 2)x$が示された。

次に$\\psi(x)$へ移るため、$u \\ge 1$上で$h(u) := u - \\log u$の単調性を調べる。$h'(u) = 1 - \\frac{1}{u} \\ge 0$より$h(u) \\ge h(1) = 1 > 0$、すなわち$\\log u < u$である。$u = \\sqrt{x}$に適用すれば$\\log x = 2\\log\\sqrt{x} < 2\\sqrt{x}$、よって$\\sqrt{x}\\log x < 2x$が成り立つ。したがって<!--ref:prime-map#lem-3-1|補題 {n}.1-->[補題 3.1](#lem-3-1)<!--/ref--> (2)より

$$
\\psi(x) \\le \\vartheta(x) + \\sqrt{x}\\log x \\le (4\\log 2 + 2)x \\qquad (x \\ge 2).
$$

**ステップ3：$\\pi(x)$の上下界.** 任意の$x \\ge 2$に対し、<!--ref:prime-map#lem-3-1|補題 {n}.1-->[補題 3.1](#lem-3-1)<!--/ref--> (1)とステップ1より

$$
\\pi(x) \\ge \\frac{\\psi(x)}{\\log x} \\ge \\frac{\\log 2}{4}\\frac{x}{\\log x}.
$$

一方、$\\sqrt{x} < p \\le x$を満たす素数$p$は$\\log p > \\log\\sqrt{x} = \\frac{1}{2}\\log x$を満たすから、

$$
\\vartheta(x) \\ge \\sum_{\\sqrt{x} < p \\le x} \\log p \\ge \\frac{\\log x}{2}\\bigl(\\pi(x) - \\pi(\\sqrt{x})\\bigr).
$$

これを$\\pi(x)$について解き、ステップ2の$\\vartheta(x) \\le (4\\log 2)x$と先ほどの$\\sqrt{x} < \\frac{2x}{\\log x}$を用いると、

$$
\\begin{aligned}
\\pi(x)
&\\le \\frac{2\\vartheta(x)}{\\log x} + \\pi(\\sqrt{x}) \\\\
&\\le (8\\log 2)\\frac{x}{\\log x} + \\sqrt{x} \\le (8\\log 2 + 2)\\frac{x}{\\log x}
\\end{aligned}
$$

が得られる。$\\blacksquare$

なお、<!--ref:prime-map#thm-3-2|定理 {n}.2-->[定理 3.2](#thm-3-2)<!--/ref-->の定数は$\\frac{\\log 2}{4} \\approx 0.173$から$4\\log 2 + 2 \\approx 4.773$まで開きがあるが、二項係数の工夫で$\\vartheta(x)$の上界定数を半減させる改良は<!--ex:prime-map#exr-3-1|問題 {n}.1-->[問題 3.1](../exercises/ex03.md#exr-3-1)<!--/ex-->で扱い、さらに進んだ初等評価により$\\psi(x)/x$の上下極限を$1$の前後にまで近づけるチェビシェフのより精密な評価は章末余白コラムで紹介する。

---

<a id="sec-3-3"></a>
## §3.3 メルテンスの初等評価——素数の逆数和は$\\log\\log x$の速さで発散する

::: prereq
### 定理 2.3・命題 2.2（アーベルの部分和分と階乗の対数評価） | <!--ref:arithmetic-abel#prop-2-2|第{n}章 §{n}.3 命題 {n}.2-->[第2章 §2.3 命題 2.2](./ch02-arithmetic-and-abel-summation.md#prop-2-2)<!--/ref-->
部分和分公式およびすべての実数$x \\ge 2$に対する$\\sum_{1 \\le n \\le x}\\log n = x\\log x - x + O(\\log x)$。

### 補題 3.2・定理 3.2（ルジャンドルの公式とチェビシェフの不等式） | <!--ref:prime-map#thm-3-2|第{n}章 §{n}.2 定理 {n}.2-->[第3章 §3.2 定理 3.2](#thm-3-2)<!--/ref-->
$\\log(n!) = \\sum_{d=1}^n \\Lambda(d)\\lfloor n/d \\rfloor$、およびすべての$x \\ge 2$に対する$\\psi(x) = O(x)$と$\\log u < u\\ (u \\ge 1)$。
:::

チェビシェフの上下界と部分和分を組み合わせると、1874年に**フランツ・メルテンス**（Franz Mertens）が証明した驚異的な初等評価（[\`[Mer1874]\`](../references/bibliography.md#bib-mer1874)）が得られる。ここではなんと、比例定数さえ曖昧な$\\psi(x) \\asymp x$から出発したにもかかわらず、$\\sum_{p \\le x} \\frac{\\log p}{p}$の主要項の係数だけは**厳密に$1$**に決定され、さらに素数の逆数和$\\sum_{p \\le x} \\frac{1}{p}$の漸近展開が$\\log\\log x$まで確定するのである。

<a id="thm-3-3"></a>
> **定理 3.3（メルテンスの初等評価と素数逆数和の発散）**
> すべての実数$x \\ge 2$に対して、次が成り立つ（[\`[Mer1874]\`](../references/bibliography.md#bib-mer1874)）：
>
> 1. $\\displaystyle \\sum_{p \\le x} \\frac{\\log p}{p} = \\log x + O(1)$.
> 2. **メルテンス定数**（Mertens constant）と呼ばれる定数$B_{\\mathrm{M}} \\in \\mathbb{R}$が存在して、
>
>    $$
>    \\sum_{p \\le x} \\frac{1}{p} = \\log\\log x + B_{\\mathrm{M}} + O\\left(\\frac{1}{\\log x}\\right)
>    $$
>
>    が成り立つ。特に、素数の逆数和は発散する（$\\sum_{p \\in \\mathcal{P}} \\frac{1}{p} = \\infty$）<!--mn:mn-3-3-->。
>
>    ::: margin mn-3-3 | 後の章への伏線 | 素数の逆数和は発散する
>    $x$以下の平方数の個数が$\\lfloor\\sqrt{x}\\rfloor \\le \\sqrt{x}$にとどまり逆数和$\\sum_{n=1}^\\infty \\frac{1}{n^2} = \\frac{\\pi^2}{6}$が収束するのに対し、素数の個数は<!--ref:prime-map#thm-3-2|定理 {n}.2-->[定理 3.2](#thm-3-2)<!--/ref-->の下界$\\pi(x) \\ge \\frac{\\log 2}{4}\\frac{x}{\\log x}$と$\\sqrt{x}$を比べれば分かる通り（$\\frac{\\sqrt{x}}{\\log x} \\to \\infty$）平方数よりずっと密に分布しており、その逆数和は$\\log\\log x$という遅い速度ながら無限大へ発散します。
>
>    <!--ch:zeta-euler-->[第4章](./ch04-zeta-and-euler-product.md)<!--/ch-->〜<!--ch:zeta-wall-->[第5章](./ch05-log-derivative-and-real-wall.md)<!--/ch-->では、オイラー積を通じてこの発散を$\\zeta(s)$の極$s = 1$と直接結びつけます。
>    :::

**証明.** 1. $N := \\lfloor x \\rfloor \\ge 2$とおく。<!--ref:prime-map#lem-3-2|補題 {n}.2-->[補題 3.2](#lem-3-2)<!--/ref-->において$\\lfloor N/d\\rfloor = \\frac{N}{d} - \\{N/d\\}$を用いると、

$$
\\begin{aligned}
\\log(N!)
&= \\sum_{d=1}^N \\Lambda(d)\\left(\\frac{N}{d} - \\left\\{\\frac{N}{d}\\right\\}\\right) \\\\
&= N\\sum_{d=1}^N \\frac{\\Lambda(d)}{d} - \\sum_{d=1}^N \\Lambda(d)\\left\\{\\frac{N}{d}\\right\\}.
\\end{aligned}
$$

$0 \\le \\{N/d\\} < 1$と<!--ref:prime-map#thm-3-2|定理 {n}.2-->[定理 3.2](#thm-3-2)<!--/ref-->の$\\psi(N) = O(N)$より、第2項は$0 \\le \\sum_{d=1}^N \\Lambda(d)\\{N/d\\} \\le \\psi(N) = O(N)$である。一方、<!--ref:arithmetic-abel#prop-2-2|第{n}章 命題 {n}.2-->[第2章 命題 2.2](./ch02-arithmetic-and-abel-summation.md#prop-2-2)<!--/ref-->より$\\log(N!) = N\\log N - N + O(\\log N) = N\\log N + O(N)$であるから、両辺を$N$で割ると

$$
\\sum_{d=1}^N \\frac{\\Lambda(d)}{d} = \\log N + O(1) = \\log x + O(1)
$$

を得る（$0 \\le \\log x - \\log N = \\log\\frac{x}{\\lfloor x \\rfloor} \\le \\log\\frac{3}{2}$）。

ここで素数の項（$d = p$）と素数冪の項（$d = p^k,\\ k \\ge 2$）の差を評価する：

$$
\\begin{aligned}
0 \\le \\sum_{d \\le x} \\frac{\\Lambda(d)}{d} - \\sum_{p \\le x} \\frac{\\log p}{p}
&= \\sum_{p \\le \\sqrt{x}} \\sum_{2 \\le k \\le \\frac{\\log x}{\\log p}} \\frac{\\log p}{p^k} \\\\
&\\le \\sum_{p \\in \\mathcal{P}} \\sum_{k=2}^\\infty \\frac{\\log p}{p^k} = \\sum_{p \\in \\mathcal{P}} \\frac{\\log p}{p(p - 1)}.
\\end{aligned}
$$

$n \\ge 4$のとき、<!--ref:prime-map#thm-3-2|定理 {n}.2-->[定理 3.2](#thm-3-2)<!--/ref-->の証明で示した不等式$\\log u < u$を$u = n^{1/4}$に適用すると$\\log n = 4\\log(n^{1/4}) < 4n^{1/4}$であり、また$n - 1 \\ge \\frac{n}{2}$であるから$\\frac{\\log n}{n(n-1)} < \\frac{8}{n^{7/4}}$となる。積分比較$\\sum_{n=4}^\\infty n^{-7/4} \\le \\int_3^\\infty t^{-7/4}\\,dt < \\infty$より無限和$\\sum_{p \\in \\mathcal{P}} \\frac{\\log p}{p(p-1)}$は収束し、$x$に依存しない定数$O(1)$に収まる。したがって$\\sum_{p \\le x} \\frac{\\log p}{p} = \\log x + O(1)$である。

2. 関数$S(t) := \\sum_{p \\le t} \\frac{\\log p}{p}$とおき、残余項を$R_1(t) := S(t) - \\log t$と定める。(1)よりある絶対定数$M > 0$が存在して、すべての$t \\ge 2$で$\\lvert R_1(t)\\rvert \\le M$が成り立つ。$n \\in \\mathcal{P}$のとき$a_n = \\frac{\\log n}{n}$、それ以外で$a_n = 0$とし、$f(t) = \\frac{1}{\\log t} \\in C^1([2, x])$（$f'(t) = -\\frac{1}{t(\\log t)^2}$）に対して<!--ref:arithmetic-abel#thm-2-3|第{n}章 定理 {n}.3-->[第2章 定理 2.3](./ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref--> (2)（$m_0 = 2$）を適用すると、

$$
\\begin{aligned}
\\sum_{p \\le x} \\frac{1}{p}
&= \\frac{S(x)}{\\log x} + \\int_2^x \\frac{S(t)}{t(\\log t)^2}\\,dt \\\\
&= \\frac{\\log x + R_1(x)}{\\log x} + \\int_2^x \\frac{\\log t + R_1(t)}{t(\\log t)^2}\\,dt \\\\
&= 1 + \\frac{R_1(x)}{\\log x} + \\int_2^x \\frac{dt}{t\\log t} + \\int_2^x \\frac{R_1(t)}{t(\\log t)^2}\\,dt.
\\end{aligned}
$$

第3項は$\\int_2^x \\frac{dt}{t\\log t} = \\bigl[\\log\\log t\\bigr]_2^x = \\log\\log x - \\log\\log 2$である。また第4項の被積分関数については、すべての$t \\ge 2$で$\\left\\lvert \\frac{R_1(t)}{t(\\log t)^2}\\right\\rvert \\le \\frac{M}{t(\\log t)^2}$が成り立ち、任意の$X > 2$に対して

$$
\\int_2^X \\frac{M}{t(\\log t)^2}\\,dt = M\\left[-\\frac{1}{\\log t}\\right]_2^X = M\\left(\\frac{1}{\\log 2} - \\frac{1}{\\log X}\\right) \\le \\frac{M}{\\log 2}
$$

と単調有界であるため、広義積分$I_\\infty := \\int_2^\\infty \\frac{R_1(t)}{t(\\log t)^2}\\,dt$は絶対収束する。そこで定数

$$
B_{\\mathrm{M}} := 1 - \\log\\log 2 + \\int_2^\\infty \\frac{R_1(t)}{t(\\log t)^2}\\,dt
$$

とおけば、

$$
\\sum_{p \\le x} \\frac{1}{p} - \\bigl(\\log\\log x + B_{\\mathrm{M}}\\bigr) = \\frac{R_1(x)}{\\log x} - \\int_x^\\infty \\frac{R_1(t)}{t(\\log t)^2}\\,dt
$$

となる。右辺の絶対値は

$$
\\begin{aligned}
\\left\\lvert \\frac{R_1(x)}{\\log x} - \\int_x^\\infty \\frac{R_1(t)}{t(\\log t)^2}\\,dt\\right\\rvert
&\\le \\frac{M}{\\log x} + M\\int_x^\\infty \\frac{dt}{t(\\log t)^2} \\\\
&= \\frac{M}{\\log x} + \\frac{M}{\\log x} = \\frac{2M}{\\log x}
\\end{aligned}
$$

で抑えられるため、$\\sum_{p \\le x} \\frac{1}{p} = \\log\\log x + B_{\\mathrm{M}} + O\\left(\\frac{1}{\\log x}\\right)$が証明された。$x \\to \\infty$で$\\log\\log x \\to +\\infty$であるから、素数の逆数和は無限大に発散する。$\\blacksquare$

ここで一度立ち止まり、<!--ref:prime-map#thm-3-3|定理 {n}.3-->[定理 3.3](#thm-3-3)<!--/ref--> (1)で主要項$\\log x$の係数$1$が厳密に決まったにもかかわらず、なぜこれだけでは素数定理$\\psi(x)/x \\to 1$（同値に$\\vartheta(x)/x \\to 1$）を言えないのかを確かめておこう。たとえば上限が増えて素数$p$が$1$個加わったとき、$\\sum_{q \\le x}\\frac{\\log q}{q}$への新しい寄与は$\\frac{\\log p}{p}$にすぎないのに対し、素数階段$\\vartheta(x) = \\sum_{q \\le x}\\log q$の跳びはその$p$倍の$\\log p$である。同様に、証明の途中で得た$A(x) := \\sum_{d \\le x}\\frac{\\Lambda(d)}{d} = \\log x + R_0(x)$（$R_0(x) = O(1)$）でも、大きな$d$における$1$回の寄与$\\frac{\\Lambda(d)}{d}$は$0$へ縮んでいくため、$O(1)$の誤差がある限り個々の跳びや区間ごとの偏りを区別できない。

実際、(2)では減少する重み$\\frac{1}{\\log t}$を掛けたため、端点の$\\frac{R_1(x)}{\\log x}$に加え、$R_1$の積分から定数$B_{\\mathrm{M}}$の一部となる$\\int_2^\\infty \\frac{R_1(t)}{t(\\log t)^2}\\,dt$を先に分離した残りも$O(1/\\log x)$へと縮んだ。これに対し、分母$d$を払って$\\psi(x) = \\sum_{2 \\le d \\le x}\\frac{\\Lambda(d)}{d}\\cdot d$へ戻そうとして$f(t) = t$に部分和分（<!--ref:arithmetic-abel#thm-2-3|第{n}章 定理 {n}.3-->[第2章 定理 2.3](./ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref--> (2)、$m_0 = 2$）を適用すると、$\\int_2^x \\log t\\,dt = \\bigl[t\\log t - t\\bigr]_2^x$よりすべての$x \\ge 2$で

$$
\\begin{aligned}
\\psi(x)
&= x A(x) - \\int_2^x A(t)\\,dt \\\\
&= x\\bigl(\\log x + R_0(x)\\bigr) - \\int_2^x \\bigl(\\log t + R_0(t)\\bigr)\\,dt \\\\
&= x + 2\\log 2 - 2 + x R_0(x) - \\int_2^x R_0(t)\\,dt
\\end{aligned}
$$

となる。主項からは確かに係数$1$の$x$が現れるものの、$R_0(t) = O(1)$から残余項$x R_0(x) - \\int_2^x R_0(t)\\,dt$について保証できるのは$O(x)$までで、主項$x$に比べて無視できる$o(x)$とはまだ言えない。これは素数定理の初等的証明が原理的に不可能だという意味ではなく、分母$d$で割った和の$O(1)$評価と部分和分だけでは、階段そのものの比$\\psi(x)/x \\to 1$を決める情報が足りないのである。

---

<a id="sec-3-4"></a>
## §3.4 「平均」の先の「誤差」という問い——$\\operatorname{Li}(x)$からリーマン予想へ

::: prereq
### 定義 1.2（オフセット付き対数積分$\\operatorname{Li}(x)$） | <!--ref:preface#def-1-2|{label} §{n}.2 定義 {n}.2-->[第1章 §1.2 定義 1.2](./ch01-preface.md#def-1-2)<!--/ref-->
$\\operatorname{Li}(x) := \\int_2^x \\frac{dt}{\\log t}\\ (x \\ge 2)$。

### 補題 3.1（$\\psi(x)$と$\\vartheta(x)$の差の評価） | <!--ref:prime-map#lem-3-1|第{n}章 §{n}.1 補題 {n}.1-->[第3章 §3.1 補題 3.1](#lem-3-1)<!--/ref-->
すべての$x \\ge 1$に対し$0 \\le \\psi(x) - \\vartheta(x) \\le \\sqrt{x}\\log x$が成り立つ。

### 定理 3.1（$\\pi(x)$と$\\vartheta(x)$の相互変換と同値表現） | <!--ref:prime-map#thm-3-1|第{n}章 §{n}.1 定理 {n}.1-->[第3章 §3.1 定理 3.1](#thm-3-1)<!--/ref-->
アーベルの部分和分による$\\pi(x)$と$\\vartheta(x)$の相互積分公式、および$\\pi(x)\\sim\\frac{x}{\\log x} \\iff \\vartheta(x)\\sim x \\iff \\psi(x)\\sim x$の同値性。

### 定理 3.2（チェビシェフの不等式） | <!--ref:prime-map#thm-3-2|第{n}章 §{n}.2 定理 {n}.2-->[第3章 §3.2 定理 3.2](#thm-3-2)<!--/ref-->
すべての$x \\ge 2$で$\\frac{\\log 2}{4}x \\le \\psi(x) \\le (4\\log 2 + 2)x$が成り立つ（また証明中で$\\log u < u\\ (u \\ge 1)$も示した）。

### 定理 3.3（メルテンスの初等評価） | <!--ref:prime-map#thm-3-3|第{n}章 §{n}.3 定理 {n}.3-->[第3章 §3.3 定理 3.3](#thm-3-3)<!--/ref-->
すべての$x \\ge 2$で$\\sum_{p \\le x}\\frac{1}{p} = \\log\\log x + B_{\\mathrm{M}} + O\\bigl(\\frac{1}{\\log x}\\bigr)$が成り立つ。
:::

<!--ch:preface-->[第1章](./ch01-preface.md)<!--/ch-->でガウスが見出したオフセット付き対数積分$\\operatorname{Li}(x) = \\int_2^x \\frac{dt}{\\log t}$に、もう一度立ち返ろう。<!--ref:prime-map#thm-3-1|定理 {n}.1-->[定理 3.1](#thm-3-1)<!--/ref-->では$\\pi(x) \\sim \\frac{x}{\\log x}$が$\\psi(x) \\sim x$と同値であることを示した。では、より精密に見えた$\\operatorname{Li}(x)$は$\\frac{x}{\\log x}$とどの程度異なるのだろうか。部分積分を2回繰り返すだけで、$\\operatorname{Li}(x)$の漸近的な姿がはっきりと浮かび上がる。

<a id="thm-3-4"></a>
> **定理 3.4（オフセット付き対数積分$\\operatorname{Li}(x)$の漸近展開）**
> すべての実数$x \\ge 2$に対して、
>
> $$
> \\operatorname{Li}(x) = \\frac{x}{\\log x} + \\frac{x}{(\\log x)^2} + O\\left(\\frac{x}{(\\log x)^3}\\right)
> $$
>
> が成り立つ。特に$\\operatorname{Li}(x) \\sim \\frac{x}{\\log x}$であり、したがって極限$\\pi(x) \\sim \\operatorname{Li}(x)$は$\\pi(x) \\sim \\frac{x}{\\log x}$、$\\vartheta(x) \\sim x$、$\\psi(x) \\sim x$のいずれとも完全に同値である。

**証明.** $x \\ge 2$とする。区間$[2, x]$上で$\\left(\\frac{t}{\\log t}\\right)' = \\frac{1}{\\log t} - \\frac{1}{(\\log t)^2}$、すなわち$\\frac{1}{\\log t} = \\left(\\frac{t}{\\log t}\\right)' + \\frac{1}{(\\log t)^2}$が成り立つから、両辺を$[2, x]$上で積分すると、まず$1$回目の部分積分として

$$
\\operatorname{Li}(x) = \\int_2^x \\frac{dt}{\\log t} = \\frac{x}{\\log x} - \\frac{2}{\\log 2} + \\int_2^x \\frac{dt}{(\\log t)^2}
$$

が得られる（これは<!--ex:preface#exr-1-5|第{n}章 問題 {n}.5-->[第1章 問題 1.5](../exercises/ex01.md#exr-1-5)<!--/ex--> (1)で確かめた等式そのものである）。ここから出発し、残余積分にもう一度$(t)' = 1$として部分積分を行う：

$$
\\begin{aligned}
\\int_2^x \\frac{dt}{(\\log t)^2}
&= \\left[\\frac{t}{(\\log t)^2}\\right]_2^x - \\int_2^x t\\left(-\\frac{2}{t(\\log t)^3}\\right)\\,dt \\\\
&= \\frac{x}{(\\log x)^2} - \\frac{2}{(\\log 2)^2} + 2\\int_2^x \\frac{dt}{(\\log t)^3}.
\\end{aligned}
$$

したがって

$$
\\operatorname{Li}(x) = \\frac{x}{\\log x} + \\frac{x}{(\\log x)^2} - \\left(\\frac{2}{\\log 2} + \\frac{2}{(\\log 2)^2}\\right) + 2\\int_2^x \\frac{dt}{(\\log t)^3}
$$

である。ここで$x > 4$に対し積分を$[2, \\sqrt{x}]$と$[\\sqrt{x}, x]$に分けると、

$$
\\begin{aligned}
\\int_2^x \\frac{dt}{(\\log t)^3}
&\\le \\int_2^{\\sqrt{x}} \\frac{dt}{(\\log 2)^3} + \\int_{\\sqrt{x}}^x \\frac{dt}{(\\log\\sqrt{x})^3} \\\\
&\\le \\frac{\\sqrt{x}}{(\\log 2)^3} + \\frac{8x}{(\\log x)^3}.
\\end{aligned}
$$

先ほど確認した$\\log u < u$を$u = x^{1/6}$に適用すると$\\log x = 6\\log(x^{1/6}) < 6x^{1/6}$すなわち$(\\log x)^3 < 216\\sqrt{x}$であるから、$\\sqrt{x} < \\frac{216 x}{(\\log x)^3}$となる。さらに$2 \\le x \\le 4$では両辺の項がすべて有界なので、定数項も含めて誤差は$O\\left(\\frac{x}{(\\log x)^3}\\right)$に収まる。両辺を$\\frac{x}{\\log x}$で割れば$\\frac{\\operatorname{Li}(x)}{x/\\log x} = 1 + \\frac{1}{\\log x} + O\\left(\\frac{1}{(\\log x)^2}\\right) \\to 1\\ (x \\to \\infty)$を得る。$\\blacksquare$

実際、<!--ch:preface-->[第1章](./ch01-preface.md)<!--/ch-->の表にあった$x = 100$（$\\pi(100) = 25,\\ \\operatorname{Li}(100) \\approx 29.08$）でこの展開を確かめると、初項$100/\\log 100 \\approx 21.71$に第2項$100/(\\log 100)^2 \\approx 4.72$を加えた和$100/\\log 100 + 100/(\\log 100)^2 \\approx 26.43$は、$\\operatorname{Li}(100) \\approx 29.08$への近似として初項単独より近づいている（なお$x = 100$では$\\pi(100) = 25$に対して$100/\\log 100$より$\\operatorname{Li}(100)$の方がまだ遠く、$\\operatorname{Li}(x)$が$\\pi(x)$の近似として真価を見せるのはより大きな$x$においてである）。なお、同じ部分積分を$N$回繰り返せば一般の漸近展開$\\operatorname{Li}(x) = \\frac{x}{\\log x}\\sum_{k=0}^{N-1}\\frac{k!}{(\\log x)^k} + O_N\\left(\\frac{x}{(\\log x)^{N+1}}\\right)$が得られ、<!--ref:preface#col-01-01|{label}の章末余白コラム-->[第1章の章末余白コラム](./ch01-preface.md#col-01-01)<!--/ref-->で触れたルジャンドルの定数の謎も明快に解ける（<!--ex:prime-map#exr-3-2|問題 {n}.2-->[問題 3.2](../exercises/ex03.md#exr-3-2)<!--/ex-->）。

<a id="fig-03-01"></a>
::: figure fig-03-01 対話型図解 3.1：素数計数と近似の比とチェビシェフ帯
$\\frac{\\pi(x)}{x/\\log x}$と$\\frac{\\operatorname{Li}(x)}{x/\\log x}$の推移をチェビシェフの上下界がつくる帯と重ねて表示し、$x$の増加に伴う比の変化と$\\operatorname{Li}(x)$による近似の近さを比較する。
:::

さて、ここで立ち止まって<!--chtext:arithmetic-abel..prime-map-->第2〜3章<!--/chtext-->の到達点と限界を見つめ直そう。

1. **到達できたこと**

   初等的な数論と微積分の部分和分だけで、$\\psi(x)$は確かに$x$に比例する大きさ（$c_1 x \\le \\psi(x) \\le c_2 x$）を持ち、$\\sum_{p\\le x}1/p$の主要項が$\\log\\log x$になることまで厳密に証明できた。
2. **まだ届かない壁（素数定理）**

   しかし、前節末で確かめた通り、本章の二項係数による上下界と<!--ref:prime-map#thm-3-3|定理 {n}.3-->[定理 3.3](#thm-3-3)<!--/ref-->の$O(1)$評価だけでは、$c_1$と$c_2$の間を埋めて**$\\lim_{x\\to\\infty}\\frac{\\psi(x)}{x} = 1$（素数定理）**を言い切ることはできない。この比が$1$であることを最初に証明した1896年の定理（[\`[Had1896]\`](../references/bibliography.md#bib-had1896)・[\`[dlVP1896]\`](../references/bibliography.md#bib-dlvp1896)、本書<!--ch:pnt-->[第30章](./ch30-pnt-and-classical-wall.md)<!--/ch-->）では、$s$を複素数に広げてリーマンゼータ関数$\\zeta(s)$が$s = 1$に極を持つ一方で、すべての実数$t \\ne 0$に対して$\\zeta(1+it) \\ne 0$であることを示す道が採られた。
3. **さらにその先の真の問い（誤差の大きさ）**

   だが、素数定理$\\psi(x) \\sim x$さえも、まだ「平均の地図」が完成したにすぎない。私たちが本当に知りたいのは、その平均からの**誤差**

   $$
   E_\\psi(x) := \\psi(x) - x, \\qquad E_\\pi(x) := \\pi(x) - \\operatorname{Li}(x)
   $$

   の成長の限界である。<!--ch:preface-->[第1章](./ch01-preface.md)<!--/ch-->で眺めた表では、$E_\\pi(x)$はおおよそ$\\sqrt{x}$程度に抑え込まれていた。これが偶然の狭い範囲の錯覚ではなく、すべての$x \\ge 2$に対して対数因子を込めて$E_\\pi(x) = O(\\sqrt{x}\\log x)$や$E_\\psi(x) = O(\\sqrt{x}(\\log x)^2)$、あるいは両者とも任意の$\\varepsilon > 0$に対し$O_\\varepsilon(x^{1/2 + \\varepsilon})$<!--mn:mn-3-4-->に収まっているのか——後の章で同値性を証明する通り、この平方根スケールの誤差評価こそが**リーマン予想**（RH）の核心なのである。

   ::: margin mn-3-4 | 記号の補足 | 任意の$\\varepsilon > 0$に対し$O_\\varepsilon(x^{1/2 + \\varepsilon})$
   任意の固定した$\\varepsilon > 0$と$k > 0$について$\\lim_{x\\to\\infty} (\\log x)^k / x^\\varepsilon = 0$が成り立つため、一般の固定した$k$では定数が$k$にも依存して$(\\log x)^k = O_{\\varepsilon, k}(x^\\varepsilon)$となり、ここで使う$k = 1, 2$の$\\log x$や$(\\log x)^2$では定数は$\\varepsilon$のみに依存して$O_\\varepsilon(x^\\varepsilon)$に吸収されます。

   このべき評価は<!--ch:mollifiers-smoothed-primes-->[第23章](./ch23-mollifiers-and-smoothed-prime-sums.md)<!--/ch-->で段差を滑らかにした素数冪和や、第VIII部・第IX部（<!--ch:smoothed-reduction-->[第43章](./ch43-landau-theorem-and-smoothed-reduction.md)<!--/ch-->・<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->）で導入する片側評価による帰着の残差でも中心的な役割を果たします。ただし重みのかけ方によっては、位置を調べたいゼータ関数の零点の寄与が重みの積分変換で$0$倍されて消え、残差から位置を読み取れなくなることがあるため、調べたい零点の寄与を消さない重みと評価範囲を選ぶ条件が必要になります（固定した重みが零点を取りこぼす具体例は<!--ex:smoothed-reduction#exr-43-1|第{n}章 問題 {n}.1-->[第43章 問題 43.1](../exercises/ex43.md#exr-43-1)<!--/ex--> (2)で確認します）。
   :::

では、$\\psi(x)$の誤差評価から本当に$\\pi(x)$の誤差評価が返ってくるのだろうか。<!--ref:prime-map#thm-3-1|定理 {n}.1-->[定理 3.1](#thm-3-1)<!--/ref-->と<!--ref:prime-map#thm-3-4|定理 {n}.4-->[定理 3.4](#thm-3-4)<!--/ref-->を組み合わせるだけで、その仕組みが$1$本の式で読み取れる。たとえば$\\psi(t) = t + O\\bigl(\\sqrt{t}(\\log t)^2\\bigr)$が成り立つと仮定しよう。<!--ref:prime-map#lem-3-1|補題 {n}.1-->[補題 3.1](#lem-3-1)<!--/ref--> (2)より$\\psi(t) - \\vartheta(t) \\le \\sqrt{t}\\log t$であるから、誤差$E_\\vartheta(t) := \\vartheta(t) - t$もまた$E_\\vartheta(t) = O\\bigl(\\sqrt{t}(\\log t)^2\\bigr)$（$t \\ge 2$）を満たす。これを<!--ref:prime-map#thm-3-1|定理 {n}.1-->[定理 3.1](#thm-3-1)<!--/ref--> (1)の$\\pi(x) = \\frac{\\vartheta(x)}{\\log x} + \\int_2^x \\frac{\\vartheta(t)}{t(\\log t)^2}\\,dt$へ代入し、<!--ref:prime-map#thm-3-4|定理 {n}.4-->[定理 3.4](#thm-3-4)<!--/ref-->の証明冒頭で導いた$\\frac{x}{\\log x} + \\int_2^x \\frac{dt}{(\\log t)^2} = \\operatorname{Li}(x) + \\frac{2}{\\log 2}$を用いれば、主項どうしが組み合わさって

$$
\\pi(x) - \\operatorname{Li}(x) = \\frac{2}{\\log 2} + \\frac{E_\\vartheta(x)}{\\log x} + \\int_2^x \\frac{E_\\vartheta(t)}{t(\\log t)^2}\\,dt
$$

が得られる。右辺の$2$つの誤差項を見比べてみよう。まず端点の項$\\frac{E_\\vartheta(x)}{\\log x}$は$\\log x$で$1$回割られるため$O(\\sqrt{x}\\log x)$になる。一方、積分の内部では分子の$(\\log t)^2$と分母の$(\\log t)^2$がちょうど約分されて消え、

$$
\\int_2^x \\frac{\\lvert E_\\vartheta(t)\\rvert}{t(\\log t)^2}\\,dt = \\int_2^x O(t^{-1/2})\\,dt = O(\\sqrt{x})
$$

となる。$O(\\sqrt{x})$は端の$O(\\sqrt{x}\\log x)$より小さく吸収されるため、結果として対数因子が$1$つ取れた評価$\\pi(x) - \\operatorname{Li}(x) = O(\\sqrt{x}\\log x)$が従うのである（一般の指数$\\alpha \\in [\\frac{1}{2}, 1)$での精密な検算は<!--ex:prime-map#exr-3-3|問題 {n}.3-->[問題 3.3](../exercises/ex03.md#exr-3-3)<!--/ex-->で行い、逆向きの翻訳と合わせた完全な同値性は<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->で確立する）。

::: tip ここを覚えておこう（後の章への伏線）：なぜ$\\pi(x)$ではなく$\\psi(x)$が主戦場になるのか
本書ではこれ以降、$\\pi(x)$よりもチェビシェフの階段関数$\\psi(x) = \\sum_{n\\le x}\\Lambda(n)$を主な舞台として議論を進めます。その理由は次の3点にあります。

1. **素数冪の誤差は平方根スケールに吸収される**

   <!--ref:prime-map#lem-3-1|補題 {n}.1-->[補題 3.1](#lem-3-1)<!--/ref-->より$0 \\le \\psi(x) - \\vartheta(x) \\le \\sqrt{x}\\log x$ですから、対数因子を含む$O(\\sqrt{x}(\\log x)^2)$や任意の$\\varepsilon > 0$に対する$O_\\varepsilon(x^{1/2+\\varepsilon})$の誤差評価（<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->でリーマン予想との同値性を示す対象）において、素数冪の混入によるズレはその誤差枠に収まります。
2. **$\\psi(x)$の誤差評価から$\\pi(x)$の誤差評価が直ちに従う**

   いま上で確認した通り、<!--ref:prime-map#thm-3-1|定理 {n}.1-->[定理 3.1](#thm-3-1)<!--/ref-->と<!--ref:prime-map#thm-3-4|定理 {n}.4-->[定理 3.4](#thm-3-4)<!--/ref-->の計算だけで「$\\psi(x) = x + O(\\sqrt{x}(\\log x)^2)$ならば$\\pi(x) = \\operatorname{Li}(x) + O(\\sqrt{x}\\log x)$になる」ことが導けます（この翻訳は<!--ex:prime-map#exr-3-3|問題 {n}.3-->[問題 3.3](../exercises/ex03.md#exr-3-3)<!--/ex-->で一般化し、<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->の双方向同値$(\\mathrm{E}_\\psi) \\iff (\\mathrm{E}_\\pi)$として再登場します）。
3. **$\\Lambda(n)$がゼータ関数と零点の位置の証明へ直結する**

   $\\Lambda(n)$を係数とする級数$\\sum_{n=1}^\\infty \\Lambda(n)n^{-s}$は、まず<!--ch:zeta-wall-->[第5章](./ch05-log-derivative-and-real-wall.md)<!--/ch-->で実数$s > 1$に対して$-\\zeta'(s)/\\zeta(s)$に等しいことが証明され、さらに<!--ch:identity-continuation-->[第8章](./ch08-identity-theorem-and-zeta-extension.md)<!--/ch-->で複素数の領域$\\operatorname{Re}(s) > 1$へ拡張されます。これを通じて<!--ch:explicit-formula-->[第27章](./ch27-explicit-formula-and-spectrum.md)<!--/ch-->の明示公式は、$x > 1$において段差の点を左右の平均に整えた$\\psi(x)$を、主項$x$と非自明零点の波に、定数項と自明な零点から来る項を加えた形で表します。さらに<!--ch:mollifiers-smoothed-primes-->[第23章](./ch23-mollifiers-and-smoothed-prime-sums.md)<!--/ch-->で段差を滑らかな重みで丸めた素数冪和を整えたあと、後半では異なる重みを付けた素数冪和の主項からの残差を上から抑えることで（<!--ch:smoothed-reduction-->[第43章](./ch43-landau-theorem-and-smoothed-reduction.md)<!--/ch-->の長い窓による帰着、および<!--ch:dirichlet-grh..quadratic-twist-reduction,main-inequality..grh-rh-completion-->[第50章](./ch50-gauss-sums-and-dirichlet-grh.md)〜[第51章](./ch51-quadratic-twist-one-sided-reduction.md)・[第80章](./ch80-main-inequality-and-completion.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->の証明本編の帰着）、零点の位置そのものを制限します。
:::

「平均$\\psi(x) \\sim x$の係数$1$を確定すること」そして「誤差$\\psi(x) - x$の振動を支配する正体を暴くこと」——そのためには、いま手に入れた$\\Lambda(n)$と$\\psi(x)$を関数の世界へ運び込む必要がある。<!--ch:zeta-euler-->[第4章](./ch04-zeta-and-euler-product.md)<!--/ch-->では、いよいよ**リーマンゼータ関数**$\\zeta(s)$と**オイラー積**の扉を開く。

---

<a id="sec-3-5"></a>
## §3.5 演習問題

---

<a id="col-03-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――チェビシェフはなぜ$n!$と$\\log p$に目をつけたのか（1848–1852年）
#### 1. 「ベルトランの仮説」とガウス・ルジャンドルの予想の壁

1845年、フランスの数学者**ジョゼフ・ベルトラン**（Joseph Bertrand）は、任意の整数$n > 3$に対して$n$と$2n - 2$の間に少なくとも$1$つの素数が存在するという予想（現代ではしばしば「任意の整数$n \\ge 2$に対して$n < p < 2n$を満たす素数$p$が存在する」という形で述べられる）を数表の観察から提唱した。この主張は**ベルトランの仮説**（Bertrand's postulate）と呼ばれる。一方、ガウスやルジャンドルが素数の総数に対して$\\operatorname{Li}(x)$や$\\frac{x}{\\log x - 1.08366}$という近似式を提案してからも、なぜ素数がそのような密度で現れるのかを証明した者は誰一人いなかった。

#### 2. 第1論文の成果——実数$s \\to 1+$の極限と「比例定数$1$」（1848年）

サンクトペテルブルクのチェビシェフは、1848年提出の論文（1851年刊・1852年仏語再録 [\`[Che1850]\`](../references/bibliography.md#bib-che1850)）において、実数$s > 1$に対する級数$\\sum_{n=1}^\\infty n^{-s}$の$s \\to 1+$での振る舞いを調べ、もし比$\\frac{\\pi(x)}{x/\\log x}$が極限を持つならばその極限値は$1$以外にないこと、またこれとは別に極限$\\lim_{x\\to\\infty}\\bigl(\\log x - \\frac{x}{\\pi(x)}\\bigr)$が存在するならばルジャンドルの補正項にあたるその極限値も$1$以外にないことを証明した。この論文では既に、実軸上のゼータ級数と素数分布の結びつきが解析的道具として用いられている（本書<!--ch:zeta-wall-->[第5章](./ch05-log-derivative-and-real-wall.md)<!--/ch-->でその仕組みを直接見る）。

#### 3. 第2論文の手法——$n!$の対数分解から$\\vartheta(x)$と$\\psi(x)$へ（1850年）

しかしこの第1論文の結果だけでは、$\\frac{\\pi(x)}{x/\\log x}$がそもそも極限を持つかどうかも、一定の幅に収まるかどうかも決まらない。1850年提出の第2論文（[\`[Che1852]\`](../references/bibliography.md#bib-che1852)）で、チェビシェフは別のアプローチとして$n!$の素因数分解を用いた。

階乗の対数$T(x) := \\log(\\lfloor x \\rfloor !)$は、微積分側からは$x\\log x - x$のように滑らかに増えることが分かっている。一方、素因数側から見るとルジャンドルの公式（<!--ref:prime-map#lem-3-2|補題 {n}.2-->[補題 3.2](#lem-3-2)<!--/ref-->）によって$T(x) = \\sum_{m=1}^{\\lfloor x \\rfloor} \\psi(x/m)$と表せる。つまり、**「$\\psi(x)$を$1$倍、$1/2$倍、$1/3$倍、……と縮小して重ね合わせた和が$x\\log x - x$に極めて近い」**のである。

本編で用いた中心二項係数の対数$\\log\\binom{2m}{m} = T(2m) - 2T(m)$は、この重ね合わせから$\\psi$の上下界を切り出す最も単純な差分$T(x) - 2T(x/2)$にあたる。チェビシェフは第2論文において、$30$の約数を利用したより精密な線形結合

$$
T(x) - T\\left(\\frac{x}{2}\\right) - T\\left(\\frac{x}{3}\\right) - T\\left(\\frac{x}{5}\\right) + T\\left(\\frac{x}{30}\\right)
$$

を用いた。この線形結合によって、チェビシェフは$0.92129\\dots \\le \\liminf_{x\\to\\infty}\\frac{\\psi(x)}{x} \\le \\limsup_{x\\to\\infty}\\frac{\\psi(x)}{x} \\le 1.10555\\dots$という極めて狭い上下極限の評価を示し、同時にベルトランの仮説（原形の$n > 3$に対する$(n, 2n - 2)$内の素数存在、ひいては現代の表現でいう任意の$n \\ge 2$に対する$(n, 2n)$内の素数存在）を完全に証明したのである。

今回得られた上下界だけからは、極限が$1$であると結論づけることはできない。1859年、リーマンは$s$を**複素平面**へ解き放ち（[\`[Rie1859]\`](../references/bibliography.md#bib-rie1859)）、ゼータ関数の零点を通じて素数の分布を読み解く道を開いた。
:::
`,l=`# 第<!--chnum:prime-map-->3<!--/chnum-->章 演習問題

以下の各問題は、<!--ref:preface#sec-1-1|{label}-->[第1章](../chapters/ch01-preface.md#sec-1-1)<!--/ref-->、<!--ref:arithmetic-abel#sec-2-1|{label}-->[第2章](../chapters/ch02-arithmetic-and-abel-summation.md#sec-2-1)<!--/ref-->、および<!--ref:prime-map#sec-3-1|{label}（§{n}.1〜§{n}.4）-->[第3章（§3.1〜§3.4）](../chapters/ch03-chebyshev-and-prime-error.md#sec-3-1)<!--/ref-->で導入した定義・補題・定理と大学初年度の微積分のみを用いて解くことができる。

---

<a id="exr-3-1"></a>
### 問題 3.1（計算・証明｜★★☆）
ルジャンドルの公式と二項係数を用いたチェビシェフ評価について、次を解け。

1. <!--ref:prime-map#lem-3-2|補題 {n}.2-->[補題 3.2](../chapters/ch03-chebyshev-and-prime-error.md#lem-3-2)<!--/ref-->を用いて$\\nu_2(100!)$と$\\nu_5(100!)$を計算し、$100!$を10進法で表したとき末尾に$0$が何個並ぶか求めよ。
2. 任意の整数$m \\in \\mathbb{N}$に対して、$\\binom{2m+1}{m} < 4^m$であり、かつ$\\prod_{m+1 < p \\le 2m+1} p$が$\\binom{2m+1}{m}$を割り切ることを示せ。さらに強い帰納法を用いて、すべての$n \\in \\mathbb{N}$に対して$\\vartheta(n) \\le (2\\log 2)n$が成り立つことを証明せよ（<!--ref:prime-map#thm-3-2|定理 {n}.2-->[定理 3.2](../chapters/ch03-chebyshev-and-prime-error.md#thm-3-2)<!--/ref-->の$\\vartheta(x) \\le (4\\log 2)x$を定数$2\\log 2$へ半減させる改良）。

::: details ヒント
1. $10 = 2 \\cdot 5$であるから、$10^k \\mid 100!$となる最大の$k$は$\\min(\\nu_2(100!), \\nu_5(100!))$に等しい。
2. 二項定理$(1+1)^{2m+1}$には$\\binom{2m+1}{m} = \\binom{2m+1}{m+1}$の2つの等しい中央項が含まれる。帰納法では$n$が$4$以上の偶数$2k\\ (k \\ge 2)$のとき$\\vartheta(2k) = \\vartheta(2k-1)$を、$3$以上の奇数$2m+1\\ (m \\ge 1)$のとき$\\vartheta(2m+1) = \\vartheta(m+1) + \\bigl(\\vartheta(2m+1) - \\vartheta(m+1)\\bigr)$を使う。
:::

::: details 解答
1. <!--ref:prime-map#lem-3-2|補題 {n}.2-->[補題 3.2](../chapters/ch03-chebyshev-and-prime-error.md#lem-3-2)<!--/ref-->より、

   $$
   \\begin{aligned}
   \\nu_2(100!)
   &= \\left\\lfloor \\frac{100}{2}\\right\\rfloor + \\left\\lfloor \\frac{100}{4}\\right\\rfloor + \\left\\lfloor \\frac{100}{8}\\right\\rfloor + \\left\\lfloor \\frac{100}{16}\\right\\rfloor + \\left\\lfloor \\frac{100}{32}\\right\\rfloor + \\left\\lfloor \\frac{100}{64}\\right\\rfloor \\\\
   &= 50 + 25 + 12 + 6 + 3 + 1 = 97, \\\\
   \\nu_5(100!)
   &= \\left\\lfloor \\frac{100}{5}\\right\\rfloor + \\left\\lfloor \\frac{100}{25}\\right\\rfloor = 20 + 4 = 24.
   \\end{aligned}
   $$

   $100! = 2^{\\nu_2(100!)} 5^{\\nu_5(100!)} M$（$\\gcd(M, 10) = 1$）より、$10^k \\mid 100!$となる最大の整数$k$は$\\min(97, 24) = 24$である。したがって$100!$の末尾には**$24$個**の$0$が並ぶ。
2. $m \\in \\mathbb{N}$に対して、二項展開$(1+1)^{2m+1} = \\sum_{k=0}^{2m+1}\\binom{2m+1}{k}$では$\\binom{2m+1}{m} = \\binom{2m+1}{m+1}$であり、$m \\ge 1$よりほかにも正の項$\\binom{2m+1}{0} = 1$などが残るため、

   $$
   \\begin{aligned}
   2\\binom{2m+1}{m} &= \\binom{2m+1}{m} + \\binom{2m+1}{m+1} < 2^{2m+1} \\\\
   &\\implies \\binom{2m+1}{m} < 4^m
   \\end{aligned}
   $$

   が成り立つ。

   次に$m+1 < p \\le 2m+1$を満たす素数$p$をとる。$p$は$(2m+1)!$の積の因子の$1$つなので$p \\mid (2m+1)!$である。一方、$p > m+1 > m$であるから、$m!$および$(m+1)!$のどの因子も$p$より小さく、<!--ref:arithmetic-abel#lem-2-1|第{n}章 補題 {n}.1-->[第2章 補題 2.1](../chapters/ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref--> (2)より$p \\nmid m!(m+1)!$である。再び<!--ref:arithmetic-abel#lem-2-1|第{n}章 補題 {n}.1-->[第2章 補題 2.1](../chapters/ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref--> (2)を$(2m+1)! = \\binom{2m+1}{m}\\cdot m!(m+1)!$に適用すれば、$p \\mid \\binom{2m+1}{m}$を得る。相異なる素数は互いに素なので、<!--ref:arithmetic-abel#thm-2-1|第{n}章 定理 {n}.1-->[第2章 定理 2.1](../chapters/ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->より積$\\prod_{m+1 < p \\le 2m+1} p$も$\\binom{2m+1}{m}$を割り切り、したがって

   $$
   \\begin{aligned}
   \\vartheta(2m+1) - \\vartheta(m+1)
   &= \\sum_{m+1 < p \\le 2m+1} \\log p \\\\
   &\\le \\log\\binom{2m+1}{m} < (2\\log 2)m.
   \\end{aligned}
   $$

   これを用いて$\\vartheta(n) \\le (2\\log 2)n$を$n \\in \\mathbb{N}$に関する強い帰納法で示す。

   - $n = 1$のとき$\\vartheta(1) = 0 < 2\\log 2$、$n = 2$のとき$\\vartheta(2) = \\log 2 < 4\\log 2$で成り立つ。
   - $n \\ge 3$が偶数$n = 2k\\ (k \\ge 2)$のとき、$2k$は合成数なので$\\vartheta(2k) = \\vartheta(2k-1)$であり、$2k-1 < 2k$に帰納法の仮定を適用すれば

     $$
     \\vartheta(2k) = \\vartheta(2k-1) \\le (2\\log 2)(2k-1) < (2\\log 2)(2k).
     $$

   - $n \\ge 3$が奇数$n = 2m+1\\ (m \\ge 1)$のとき、$m+1 < 2m+1$に帰納法の仮定を適用し、上の評価を合わせると、

     $$
     \\begin{aligned}
     \\vartheta(2m+1)
     &= \\vartheta(m+1) + \\bigl(\\vartheta(2m+1) - \\vartheta(m+1)\\bigr) \\\\
     &< (2\\log 2)(m+1) + (2\\log 2)m = (2\\log 2)(2m+1).
     \\end{aligned}
     $$

   以上により、すべての$n \\in \\mathbb{N}$に対して$\\vartheta(n) \\le (2\\log 2)n$が証明された。$\\blacksquare$
:::

---

<a id="exr-3-2"></a>
### 問題 3.2（計算・証明｜★★☆）
<!--ref:prime-map#thm-3-4|定理 {n}.4-->[定理 3.4](../chapters/ch03-chebyshev-and-prime-error.md#thm-3-4)<!--/ref-->を一般化し、ルジャンドルの経験定数の正体を確かめよ。

1. 任意の自然数$N \\in \\mathbb{N}$と実数$x \\ge 2$に対して、部分積分の帰納法により

   $$
   \\operatorname{Li}(x) = \\frac{x}{\\log x}\\sum_{k=0}^{N-1} \\frac{k!}{(\\log x)^k} + O_N\\left(\\frac{x}{(\\log x)^{N+1}}\\right)
   $$

   が成り立つことを証明せよ。
2. ルジャンドルの近似式$\\frac{x}{\\log x - B}$（$B \\in \\mathbb{R}$は定数）を考える。$x \\to \\infty$における漸近評価として$\\operatorname{Li}(x) - \\frac{x}{\\log x - B} = O_B\\left(\\frac{x}{(\\log x)^3}\\right)$が成り立つ定数$B$は$B = 1$に限られることを示せ（<!--ref:preface#col-01-01|{label}の章末余白コラム-->[第1章の章末余白コラム](../chapters/ch01-preface.md#col-01-01)<!--/ref-->におけるガウスの指摘の裏づけ）。

::: details ヒント
1. すべての$N \\in \\mathbb{N}$に対して$\\operatorname{Li}(x) = \\sum_{k=0}^{N-1}\\left(\\frac{k!\\,x}{(\\log x)^{k+1}} - \\frac{k!\\cdot 2}{(\\log 2)^{k+1}}\\right) + N!\\int_2^x \\frac{dt}{(\\log t)^{N+1}}$を$N$に関する帰納法で示し、最後の積分を$[2, \\sqrt{x}]$と$[\\sqrt{x}, x]$に分ける。
2. $\\frac{1}{1 - u} = 1 + u + \\frac{u^2}{1 - u}$を$u = \\frac{B}{\\log x}$（$x$が十分大きいとき$\\lvert u \\rvert \\le \\frac{1}{2}$）に適用して、<!--ref:prime-map#thm-3-4|定理 {n}.4-->[定理 3.4](../chapters/ch03-chebyshev-and-prime-error.md#thm-3-4)<!--/ref-->と比較する。
:::

::: details 解答
1. まず任意の$N \\in \\mathbb{N}$と$x \\ge 2$に対して、次の正確な恒等式を$N$に関する数学的帰納法で示す：

   $$
   \\begin{aligned}
   \\operatorname{Li}(x)
   &= \\sum_{k=0}^{N-1}\\left(\\frac{k!\\,x}{(\\log x)^{k+1}} - \\frac{k!\\cdot 2}{(\\log 2)^{k+1}}\\right) \\\\
   &\\qquad + N!\\int_2^x \\frac{dt}{(\\log t)^{N+1}}.
   \\end{aligned}
   $$

   - $N = 1$のときは<!--ref:prime-map#thm-3-4|定理 {n}.4-->[定理 3.4](../chapters/ch03-chebyshev-and-prime-error.md#thm-3-4)<!--/ref-->の証明冒頭（および<!--ex:preface#exr-1-5|第{n}章 問題 {n}.5-->[第1章 問題 1.5](./ex01.md#exr-1-5)<!--/ex-->）で示した通り$\\operatorname{Li}(x) = \\frac{x}{\\log x} - \\frac{2}{\\log 2} + \\int_2^x \\frac{dt}{(\\log t)^2}$が成り立つ。
   - ある$N \\ge 1$で成り立つと仮定すると、$1 = (t)'$として最後の積分に部分積分を適用することにより

     $$
     \\begin{aligned}
     N!\\int_2^x \\frac{dt}{(\\log t)^{N+1}}
     &= N!\\left[\\frac{t}{(\\log t)^{N+1}}\\right]_2^x \\\\
     &\\qquad - N!\\int_2^x t\\left(-\\frac{N+1}{t(\\log t)^{N+2}}\\right)\\,dt \\\\
     &= \\frac{N!\\,x}{(\\log x)^{N+1}} - \\frac{N!\\cdot 2}{(\\log 2)^{N+1}} + (N+1)!\\int_2^x \\frac{dt}{(\\log t)^{N+2}}
     \\end{aligned}
     $$

     となり、$N+1$の場合の恒等式が得られる。

   次に$x > 4$とし、最後の積分を$[2, \\sqrt{x}]$と$[\\sqrt{x}, x]$に分けて評価すると、

   $$
   \\begin{aligned}
   \\int_2^x \\frac{dt}{(\\log t)^{N+1}}
   &\\le \\frac{\\sqrt{x}}{(\\log 2)^{N+1}} + \\frac{x}{(\\log\\sqrt{x})^{N+1}} \\\\
   &= \\frac{\\sqrt{x}}{(\\log 2)^{N+1}} + \\frac{2^{N+1} x}{(\\log x)^{N+1}}.
   \\end{aligned}
   $$

   <!--ref:prime-map#thm-3-2|定理 {n}.2-->[定理 3.2](../chapters/ch03-chebyshev-and-prime-error.md#thm-3-2)<!--/ref-->の証明で得た$\\log u < u\\ (u \\ge 1)$を$u = x^{1/(2(N+1))}$に適用すれば$\\log x < 2(N+1) x^{1/(2(N+1))}$、すなわち$(\\log x)^{N+1} < (2N+2)^{N+1}\\sqrt{x}$が成り立つため、$\\sqrt{x} \\ll_N \\frac{x}{(\\log x)^{N+1}}$である。定数項の和も$2 \\le x \\le 4$の区間も含めてすべて$O_N\\left(\\frac{x}{(\\log x)^{N+1}}\\right)$で抑えられるので、求める漸近展開を得る。
2. 十分大きい$x \\ge \\exp(2\\lvert B\\rvert + 2)$をとると$\\left\\lvert \\frac{B}{\\log x}\\right\\rvert \\le \\frac{1}{2}$であるから、恒等式$\\frac{1}{1 - u} = 1 + u + \\frac{u^2}{1 - u}$により

   $$
   \\begin{aligned}
   \\frac{x}{\\log x - B}
   &= \\frac{x}{\\log x}\\cdot\\frac{1}{1 - B/\\log x} \\\\
   &= \\frac{x}{\\log x} + \\frac{Bx}{(\\log x)^2} + O_B\\left(\\frac{x}{(\\log x)^3}\\right).
   \\end{aligned}
   $$

   <!--ref:prime-map#thm-3-4|定理 {n}.4-->[定理 3.4](../chapters/ch03-chebyshev-and-prime-error.md#thm-3-4)<!--/ref-->の結果$\\operatorname{Li}(x) = \\frac{x}{\\log x} + \\frac{x}{(\\log x)^2} + O\\left(\\frac{x}{(\\log x)^3}\\right)$からこれを引くと、

   $$
   \\operatorname{Li}(x) - \\frac{x}{\\log x - B} = (1 - B)\\frac{x}{(\\log x)^2} + O_B\\left(\\frac{x}{(\\log x)^3}\\right) \\qquad (x \\to \\infty)
   $$

   となる。したがってこの差が$O_B\\left(\\frac{x}{(\\log x)^3}\\right)$になるのは、両辺を$\\frac{x}{(\\log x)^2}$で割って$x \\to \\infty$とした極限$1 - B$が$0$であるとき、すなわち$B = 1$のときに限られる。$\\blacksquare$
:::

---

<a id="exr-3-3"></a>
### 問題 3.3（証明｜★★★）
チェビシェフ関数$\\psi(x)$の誤差評価から素数計数関数$\\pi(x)$の誤差評価を導く翻訳手続きを完成させよ。

定数$\\alpha \\in [\\frac{1}{2}, 1)$および整数$k \\in \\mathbb{N}$に対して、もし

$$
\\psi(x) = x + O_{\\alpha, k}\\bigl(x^\\alpha (\\log x)^k\\bigr) \\qquad (x \\ge 2)
$$

が成り立つならば、

$$
\\pi(x) = \\operatorname{Li}(x) + O_{\\alpha, k}\\bigl(x^\\alpha (\\log x)^{k-1}\\bigr) \\qquad (x \\ge 2)
$$

が従うことを証明せよ（特に$\\alpha = \\frac{1}{2},\\ k = 2$の場合、$\\psi(x) = x + O\\bigl(\\sqrt{x}(\\log x)^2\\bigr)$から$\\pi(x) = \\operatorname{Li}(x) + O\\bigl(\\sqrt{x}\\log x\\bigr)$が導かれる）。

::: details ヒント
1. まず<!--ref:prime-map#lem-3-1|補題 {n}.1-->[補題 3.1](../chapters/ch03-chebyshev-and-prime-error.md#lem-3-1)<!--/ref--> (2)から$\\vartheta(x) = x + O_{\\alpha, k}\\bigl(x^\\alpha (\\log x)^k\\bigr)$であることを確認する（$\\alpha \\ge \\frac{1}{2}, k \\ge 1$に注意）。
2. <!--ref:prime-map#thm-3-1|定理 {n}.1-->[定理 3.1](../chapters/ch03-chebyshev-and-prime-error.md#thm-3-1)<!--/ref--> (1)の公式$\\pi(x) = \\frac{\\vartheta(x)}{\\log x} + \\int_2^x \\frac{\\vartheta(t)}{t(\\log t)^2}\\,dt$に$\\vartheta(t) = t + E_\\vartheta(t)$を代入し、主項部分が<!--ref:prime-map#thm-3-4|定理 {n}.4-->[定理 3.4](../chapters/ch03-chebyshev-and-prime-error.md#thm-3-4)<!--/ref-->の証明冒頭（<!--ex:preface#exr-1-5|第{n}章 問題 {n}.5-->[第1章 問題 1.5](./ex01.md#exr-1-5)<!--/ex-->）で導いた$\\operatorname{Li}(x) + \\frac{2}{\\log 2}$に等しくなることを見抜く。
:::

::: details 解答
まず$E_\\vartheta(t) := \\vartheta(t) - t\\ (t \\ge 2)$とおく。仮定および<!--ref:prime-map#lem-3-1|補題 {n}.1-->[補題 3.1](../chapters/ch03-chebyshev-and-prime-error.md#lem-3-1)<!--/ref--> (2)より、

$$
\\begin{aligned}
\\lvert E_\\vartheta(t)\\rvert
&\\le \\lvert \\psi(t) - t\\rvert + \\bigl(\\psi(t) - \\vartheta(t)\\bigr) \\\\
&\\le C_1 t^\\alpha (\\log t)^k + \\sqrt{t}\\log t \\qquad (t \\ge 2)
\\end{aligned}
$$

を満たす$\\alpha, k$に依存する定数$C_1 > 0$が存在する。ここで$\\alpha \\ge \\frac{1}{2}$かつ$k \\ge 1$であるから、$t \\ge e$に対しては$\\sqrt{t}\\log t \\le t^\\alpha (\\log t)^k$であり、$2 \\le t \\le e$に対しても$t^\\alpha(\\log t)^k \\ge \\sqrt{2}(\\log 2)^k > 0$より$\\sqrt{t}\\log t \\le C_2 t^\\alpha (\\log t)^k$（$C_2 = \\sqrt{e}/(\\sqrt{2}(\\log 2)^k)$）となる。よって$C := C_1 + \\max(1, C_2) > 0$（$\\alpha, k$に依存する定数）とおけば、すべての$t \\ge 2$に対して

$$
\\lvert E_\\vartheta(t)\\rvert \\le C t^\\alpha (\\log t)^k
$$

が成り立つ。

次に<!--ref:prime-map#thm-3-1|定理 {n}.1-->[定理 3.1](../chapters/ch03-chebyshev-and-prime-error.md#thm-3-1)<!--/ref--> (1)の公式$\\pi(x) = \\frac{\\vartheta(x)}{\\log x} + \\int_2^x \\frac{\\vartheta(t)}{t(\\log t)^2}\\,dt$に$\\vartheta(t) = t + E_\\vartheta(t)$を代入すると、

$$
\\begin{aligned}
\\pi(x)
&= \\left(\\frac{x}{\\log x} + \\int_2^x \\frac{dt}{(\\log t)^2}\\right) \\\\
&\\qquad + \\frac{E_\\vartheta(x)}{\\log x} + \\int_2^x \\frac{E_\\vartheta(t)}{t(\\log t)^2}\\,dt.
\\end{aligned}
$$

ここで<!--ref:prime-map#thm-3-4|定理 {n}.4-->[定理 3.4](../chapters/ch03-chebyshev-and-prime-error.md#thm-3-4)<!--/ref-->の証明冒頭（<!--ex:preface#exr-1-5|第{n}章 問題 {n}.5-->[第1章 問題 1.5](./ex01.md#exr-1-5)<!--/ex--> (1)）より$\\frac{x}{\\log x} + \\int_2^x \\frac{dt}{(\\log t)^2} = \\operatorname{Li}(x) + \\frac{2}{\\log 2}$であるから、

$$
\\pi(x) - \\operatorname{Li}(x) = \\frac{2}{\\log 2} + \\frac{E_\\vartheta(x)}{\\log x} + \\int_2^x \\frac{E_\\vartheta(t)}{t(\\log t)^2}\\,dt
$$

が成り立つ。右辺の残余項を順に評価しよう：

- 第2項：$\\left\\lvert \\frac{E_\\vartheta(x)}{\\log x}\\right\\rvert \\le C x^\\alpha (\\log x)^{k-1}$。
- 第3項：$k = 1$のときは$t \\ge 2$で$(\\log t)^{-1} \\le (\\log 2)^{-1}$を用いると

  $$
  \\begin{aligned}
  \\left\\lvert \\int_2^x \\frac{E_\\vartheta(t)}{t(\\log t)^2}\\,dt \\right\\rvert
  &\\le C\\int_2^x \\frac{t^{\\alpha - 1}}{\\log t}\\,dt \\le \\frac{C}{\\log 2}\\int_2^x t^{\\alpha - 1}\\,dt \\\\
  &\\le \\frac{C}{\\alpha\\log 2}x^\\alpha = \\frac{C}{\\alpha\\log 2}x^\\alpha(\\log x)^{1-1}.
  \\end{aligned}
  $$

  また$k \\ge 2$のときは$2 \\le t \\le x$で$(\\log t)^{k-2} \\le (\\log x)^{k-2}$であるから、

  $$
  \\begin{aligned}
  \\left\\lvert \\int_2^x \\frac{E_\\vartheta(t)}{t(\\log t)^2}\\,dt \\right\\rvert
  &\\le C\\int_2^x t^{\\alpha - 1}(\\log t)^{k-2}\\,dt \\\\
  &\\le C(\\log x)^{k-2}\\int_2^x t^{\\alpha - 1}\\,dt \\\\
  &\\le \\frac{C}{\\alpha}x^\\alpha (\\log x)^{k-2} \\le \\frac{C}{\\alpha\\log 2}x^\\alpha (\\log x)^{k-1}.
  \\end{aligned}
  $$

- 第1項の定数$\\frac{2}{\\log 2}$も、$x \\ge 2$上で$x^\\alpha(\\log x)^{k-1} \\ge \\sqrt{2}(\\log 2)^{k-1} > 0$であるから$O_{\\alpha, k}\\bigl(x^\\alpha (\\log x)^{k-1}\\bigr)$で抑えられる。

以上を合わせれば、すべての$x \\ge 2$に対して$\\pi(x) = \\operatorname{Li}(x) + O_{\\alpha, k}\\bigl(x^\\alpha (\\log x)^{k-1}\\bigr)$が成立する。$\\blacksquare$
:::

---

<a id="exr-3-4"></a>
### 問題 3.4（証明｜★★☆）
メルテンスの初等評価（<!--ref:prime-map#thm-3-3|定理 {n}.3-->[定理 3.3](../chapters/ch03-chebyshev-and-prime-error.md#thm-3-3)<!--/ref-->）を用いて、素数全体にわたる部分積$\\prod_{p \\le x}\\left(1 - \\frac{1}{p}\\right)^{-1}$の増加速度を評価せよ。

1. すべての実数$u \\in (0, \\frac{1}{2}]$に対して、対数の不等式$u \\le -\\log(1 - u) \\le u + u^2$が成り立つことを微分または級数展開により示せ。
2. (1)と<!--ref:prime-map#thm-3-3|定理 {n}.3-->[定理 3.3](../chapters/ch03-chebyshev-and-prime-error.md#thm-3-3)<!--/ref--> (2)を用いて、定数$C > 0$が存在してすべての実数$x \\ge 2$に対して
   $$
   \\sum_{p \\le x} -\\log\\left(1 - \\frac{1}{p}\\right) = \\log\\log x + C + O\\left(\\frac{1}{\\log x}\\right)
   $$
   が成り立つことを示し、とくに
   $$
   \\prod_{p \\le x}\\left(1 - \\frac{1}{p}\\right)^{-1} \\asymp \\log x \\qquad (x \\ge 2)
   $$
   が成り立つことを証明せよ（<!--ch:zeta-euler-->[第4章](../chapters/ch04-zeta-and-euler-product.md)<!--/ch-->のオイラー積の$s \\to 1+$における前哨戦となる結果である）。

::: details ヒント
1. $g_1(u) := -\\log(1 - u) - u$および$g_2(u) := u + u^2 + \\log(1 - u)$の$u \\in [0, \\frac{1}{2}]$における導関数の符号を調べます（あるいは$-\\log(1-u) = \\sum_{k=1}^\\infty \\frac{u^k}{k}$を用います）。
2. $\\sum_{p \\le x} \\bigl(-\\log(1 - 1/p) - 1/p\\bigr) = \\sum_{p \\in \\mathcal{P}} r_p - \\sum_{p > x} r_p$（ただし$r_p := -\\log(1-1/p) - 1/p$）と分解し、$0 \\le r_p \\le 1/p^2$から尾部$\\sum_{p > x} r_p = O(1/x) = O(1/\\log x)$を示します。
:::

::: details 解答
1. $u \\in [0, \\frac{1}{2}]$に対して$g_1(u) := -\\log(1 - u) - u$とおくと、$g_1(0) = 0$かつ
   $$
   g_1'(u) = \\frac{1}{1 - u} - 1 = \\frac{u}{1 - u} \\ge 0
   $$
   であるから、$g_1(u) \\ge 0$、すなわち$-\\log(1 - u) \\ge u$が成り立つ。

   次に$g_2(u) := u + u^2 + \\log(1 - u)$とおくと、$g_2(0) = 0$であり、$u \\in [0, \\frac{1}{2}]$で$2u \\le 1$ゆえ
   $$
   \\begin{aligned}
   g_2'(u) &= 1 + 2u - \\frac{1}{1 - u} \\\\
   &= \\frac{(1 + 2u)(1 - u) - 1}{1 - u} = \\frac{u(1 - 2u)}{1 - u} \\ge 0
   \\end{aligned}
   $$
   となる。したがって$g_2(u) \\ge 0$、すなわち$-\\log(1 - u) \\le u + u^2$が成り立つ。
2. 各素数$p \\in \\mathcal{P}$について$0 < \\frac{1}{p} \\le \\frac{1}{2}$であるから、$r_p := -\\log\\left(1 - \\frac{1}{p}\\right) - \\frac{1}{p}$とおくと(1)より$0 \\le r_p \\le \\frac{1}{p^2}$が成り立つ。さらに(1)の$g_1$は$(0, \\frac{1}{2}]$上で$g_1'(u) = \\frac{u}{1-u} > 0$（狭義単調増加）なので特に$r_2 = g_1\\left(\\frac{1}{2}\\right) > g_1(0) = 0$であり、また$t \\mapsto t^{-2}$は$(0, \\infty)$上で狭義単調減少ゆえ各$n \\ge 2$で$\\frac{1}{n^2} < \\int_{n-1}^n \\frac{dt}{t^2}$、特に$\\sum_{n=2}^\\infty \\frac{1}{n^2} \\le \\frac{1}{4} + \\int_2^\\infty \\frac{dt}{t^2} = \\frac{3}{4} < 1$である。したがって無限和$R_0 := \\sum_{p \\in \\mathcal{P}} r_p$は絶対収束し、$0 < R_0 < 1$を満たす。さらに$x \\ge 2$に対して、尾部$\\sum_{p > x} r_p$は$N := \\lfloor x \\rfloor \\ge 2$とおけば

   $$
   0 \\le \\sum_{p > x} r_p \\le \\sum_{n = N+1}^\\infty \\frac{1}{n^2} \\le \\int_N^\\infty \\frac{dt}{t^2} = \\frac{1}{N} \\le \\frac{2}{x} = O\\left(\\frac{1}{\\log x}\\right)
   $$

   と評価される（$x \\ge 2$で$0 < \\log x < x$より$\\frac{1}{x} < \\frac{1}{\\log x}$）。

   したがって<!--ref:prime-map#thm-3-3|定理 {n}.3-->[定理 3.3](../chapters/ch03-chebyshev-and-prime-error.md#thm-3-3)<!--/ref--> (2)を結合すると、定数$C := B_{\\mathrm{M}} + R_0$に対して

   $$
   \\begin{aligned}
   \\sum_{p \\le x} -\\log\\left(1 - \\frac{1}{p}\\right)
   &= \\sum_{p \\le x} \\frac{1}{p} + R_0 - \\sum_{p > x} r_p \\\\
   &= \\left(\\log\\log x + B_{\\mathrm{M}} + O\\left(\\frac{1}{\\log x}\\right)\\right) + R_0 + O\\left(\\frac{1}{\\log x}\\right) \\\\
   &= \\log\\log x + C + O\\left(\\frac{1}{\\log x}\\right)
   \\end{aligned}
   $$

   を得る。$P(x) := \\prod_{p \\le x}\\left(1 - \\frac{1}{p}\\right)^{-1}$とおいて両辺の指数をとれば、$x \\ge 2$上で誤差項$O\\left(\\frac{1}{\\log x}\\right)$が有界（$-M \\le \\text{誤差} \\le M$）であることから、

   $$
   \\begin{aligned}
   e^{C - M}\\log x
   &\\le P(x) \\\\
   &= \\exp\\left(\\log\\log x + C + O\\left(\\frac{1}{\\log x}\\right)\\right) \\le e^{C + M}\\log x
   \\end{aligned}
   $$

   が成り立ち、すなわち$P(x) \\asymp \\log x$が従う。また$x \\to \\infty$で誤差項$O\\left(\\frac{1}{\\log x}\\right) \\to 0$となるから、$\\lim_{x\\to\\infty}\\frac{P(x)}{\\log x} = e^C$である。

   最後に$C > 0$を証明する。$x \\ge 2$に対し、各素数$p \\le x$の因子の幾何級数を$p^k \\le x^2$まで有限に打ち切ると$\\left(1 - \\frac{1}{p}\\right)^{-1} = \\sum_{k=0}^\\infty \\frac{1}{p^k} \\ge \\sum_{p^k \\le x^2} \\frac{1}{p^k}$であるから、

   $$
   P(x) \\ge \\prod_{p \\le x}\\left(\\sum_{\\substack{k \\ge 0 \\\\ p^k \\le x^2}} \\frac{1}{p^k}\\right).
   $$

   右辺を展開すると、<!--ref:arithmetic-abel#thm-2-1|第{n}章 定理 {n}.1-->[第2章 定理 2.1](../chapters/ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->（素因数分解の一意性）により、$1 \\le n \\le x^2$であって全素因数が$x$以下であるすべての自然数$n$に対する項$\\frac{1}{n}$を重複なく含む（各$p \\mid n$で$p^{\\nu_p(n)} \\le n \\le x^2$）。一方、$1 \\le n \\le x^2$のうち漏れる自然数$n$はある素数$p > x$（ゆえに$x < p \\le x^2$）で割り切れ、$n = pm$と書けば$1 \\le m \\le x$である。そこで$H(y) := \\sum_{1 \\le n \\le y}\\frac{1}{n}$とおくと、

   $$
   \\begin{aligned}
   P(x)
   &\\ge H(x^2) - \\sum_{x < p \\le x^2}\\sum_{1 \\le m \\le x}\\frac{1}{pm} \\\\
   &= H(x^2) - H(x)\\sum_{x < p \\le x^2}\\frac{1}{p}
   \\end{aligned}
   $$

   が成り立つ。<!--ex:arithmetic-abel#exr-2-2|第{n}章 問題 {n}.2-->[第2章 問題 2.2](./ex02.md#exr-2-2)<!--/ex-->より$H(y) = \\log y + O(1)\\ (y \\ge 1)$であり、<!--ref:prime-map#thm-3-3|定理 {n}.3-->[定理 3.3](../chapters/ch03-chebyshev-and-prime-error.md#thm-3-3)<!--/ref--> (2)より

   $$
   \\begin{aligned}
   \\sum_{x < p \\le x^2}\\frac{1}{p}
   &= \\bigl(\\log\\log(x^2) - \\log\\log x\\bigr) + O\\left(\\frac{1}{\\log x}\\right) \\\\
   &= \\log 2 + O\\left(\\frac{1}{\\log x}\\right)
   \\end{aligned}
   $$

   であるから、

   $$
   \\begin{aligned}
   P(x)
   &\\ge \\bigl(2\\log x + O(1)\\bigr) \\\\
   &\\qquad - \\bigl(\\log x + O(1)\\bigr)\\left(\\log 2 + O\\left(\\frac{1}{\\log x}\\right)\\right) \\\\
   &= (2 - \\log 2)\\log x + O(1)
   \\end{aligned}
   $$

   を得る。両辺を$\\log x$で割って$x \\to \\infty$とすれば、$\\lim_{x\\to\\infty}\\frac{P(x)}{\\log x} = e^C$より

   $$
   e^C \\ge 2 - \\log 2 > 1
   $$

   （$\\log 2 = \\int_1^2 \\frac{dt}{t} < \\int_1^2 1\\,dt = 1$）が従い、よって$C > 0$が証明された（なおさらに精密には$e^C = e^{\\gamma_{\\mathrm{E}}}$が成り立つことがメルテンスの第3定理として知られている）。$\\blacksquare$
:::
`,o={"fig-03-01":$};export{o as figures,l as rawExerciseMarkdown,t as rawMarkdown};
