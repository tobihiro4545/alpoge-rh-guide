import{r as y,j as $,M as d}from"./index-Ckdvc-NH.js";import{P as T}from"./PartThreePlot-DpGwYOsV.js";import"./katex-Dc8nsIP1.js";const j=2.8,w=[-1,-3,-5];function X(n){return n===-1?{D:n,discriminant:-4,ringTex:"\\mathbb{Z}[i]",omegaTex:"i",omegaPlain:"i",omega:{re:0,im:1},hasHalfIntegerRows:!1}:n===-3?{D:n,discriminant:-3,ringTex:"\\mathbb{Z}[\\omega]",omegaTex:"\\tfrac{1+i\\sqrt{3}}{2}",omegaPlain:"(1+i√3)/2",omega:{re:.5,im:Math.sqrt(3)/2},hasHalfIntegerRows:!0}:{D:n,discriminant:-20,ringTex:"\\mathbb{Z}[\\sqrt{-5}]",omegaTex:"i\\sqrt{5}",omegaPlain:"i√5",omega:{re:0,im:Math.sqrt(5)},hasHalfIntegerRows:!1}}function P(n,m,r){return n===-1?m*m+r*r:n===-3?m*m+m*r+r*r:m*m+5*r*r}function F(n,m=j){const r=X(n),e=Number.isFinite(m)&&m>0?m:j,t=1e-9,v=Math.floor((e+t)/r.omega.im),p=[];for(let b=-v;b<=v;b+=1){const g=b*r.omega.im;if(Math.abs(g)>e+t)continue;const h=b*r.omega.re,o=Math.ceil(-e-h-t),f=Math.floor(e-h+t);for(let l=o;l<=f;l+=1){const x=l+h;if(Math.abs(x)>e+t)continue;const a=P(n,l,b),i=n===-5&&a===6,s=n===-5&&l===1&&(b===1||b===-1);p.push({a:l,b,re:x,im:g,norm:a,rowParity:Math.abs(b)%2===0?"even":"odd",isOrigin:l===0&&b===0,isBasisOne:l===1&&b===0,isBasisOmega:l===0&&b===1,isNorm6Circle:i,isNorm6Primary:s})}}return p}function A(n,m=j){const r=X(n),e=Number.isFinite(m)&&m>0?m:j,t=F(n,e),v=[{re:0,im:0},{re:1,im:0},{re:1+r.omega.re,im:r.omega.im},{re:r.omega.re,im:r.omega.im}],p=new Map;for(const h of t)p.has(h.b)||p.set(h.b,{b:h.b,im:h.im,rowParity:h.rowParity});const b=Array.from(p.values()).sort((h,o)=>h.b-o.b),g=[];if(n===-5){const h=[{norm:2,style:"dashed",labelPos:{re:-.96,im:-.82}},{norm:3,style:"dotted",labelPos:{re:1.24,im:-1.32}},{norm:6,style:"solid",labelPos:{re:-1.96,im:-1.56}}];for(const o of h){const f=Math.sqrt(o.norm);if(f<=e+1e-9){const l=t.filter(x=>x.norm===o.norm).length;g.push({norm:o.norm,radius:f,latticePointCount:l,style:o.style,labelText:`N=${o.norm}`,labelPos:o.labelPos})}}}return{spec:r,extent:e,points:t,parallelogram:v,horizontalRows:b,normCircles:g}}const O=280,Z=280,_=34,I=16,u=20,L=30,c=Math.min(O-_-I,Z-u-L),K=_+c/2,q=u+c/2,B=[-2,-1,1,2];function k(n,m,r,e,t=4.6,v=7.2,p=3.4){const b=r-n,g=e-m,h=Math.hypot(b,g);if(h<1e-6)return"";const o=b/h,f=g/h,l=r-o*t,x=e-f*t,a=l-o*v,i=x-f*v;return`${l.toFixed(2)},${x.toFixed(2)} ${(a-f*p).toFixed(2)},${(i+o*p).toFixed(2)} ${(a+f*p).toFixed(2)},${(i-o*p).toFixed(2)}`}function H(n){return n===1?"i":n===-1?"−i":n<0?`−${Math.abs(n)}i`:`${n}i`}function R(n){return n<0?`−${Math.abs(n)}`:String(n)}function W({data:n}){const m=`${y.useId()}-ql-clip`,r=c/(2*n.extent),e=a=>K+a*r,t=a=>q-a*r,v=n.parallelogram.map(a=>`${e(a.re).toFixed(2)},${t(a.im).toFixed(2)}`).join(" "),p=e(1),b=t(0),g=e(n.spec.omega.re),h=t(n.spec.omega.im),o=k(K,q,p,b),f=k(K,q,g,h),l=n.spec.D===-1?{x:e(-.34),y:t(1.04),anchor:"end",text:"ω=i"}:n.spec.D===-3?{x:e(.56),y:t(1.22),anchor:"middle",text:"ω"}:{x:e(-.32),y:t(1.98),anchor:"end",text:"ω"},x=n.spec.D===-1?"D = −1 の虚2次体の整数環 Z[i] の正方格子（表示範囲 ±2.8、25点）":n.spec.D===-3?"D = −3 の虚2次体の整数環 Z[ω] の正三角格子（点の実部が整数の行と半整数の行が交互にずれる、表示範囲 ±2.8、39点）":"D = −5 の虚2次体の整数環 Z[√−5] の長方形格子とノルム 2, 3, 6 の円（表示範囲 ±2.8、15点）";return $.jsxs("div",{className:"ql-panel",children:[$.jsxs("div",{className:"ql-panel-head",children:[$.jsxs("div",{className:"ql-panel-title-row",children:[$.jsx("h5",{className:"ql-panel-title",children:$.jsx(d,{tex:`D=${n.spec.D}`})}),$.jsx("span",{className:"ql-panel-disc",children:$.jsx(d,{tex:`\\Delta=${n.spec.discriminant}`})})]}),$.jsxs("div",{className:"ql-panel-basis",children:[$.jsx(d,{tex:`\\mathcal{O}_K=${n.spec.ringTex}`}),$.jsx(d,{tex:`\\omega=${n.spec.omegaTex}`})]})]}),$.jsx("div",{className:"p3-svg-wrap",children:$.jsxs("svg",{className:"p3-svg",viewBox:`0 0 ${O} ${Z}`,role:"img","aria-label":x,children:[$.jsx("defs",{children:$.jsx("clipPath",{id:m,children:$.jsx("rect",{x:_,y:u,width:c,height:c})})}),$.jsx("rect",{x:_,y:u,width:c,height:c,fill:"var(--bg-sub)"}),B.map(a=>{const i=e(a),s=t(a);return $.jsxs("g",{children:[$.jsx("line",{x1:i,y1:u,x2:i,y2:u+c,stroke:"var(--p3-grid)",strokeWidth:.9}),$.jsx("line",{x1:_,y1:s,x2:_+c,y2:s,stroke:"var(--p3-grid)",strokeWidth:.9}),$.jsx("text",{x:i,y:u+c+13,textAnchor:"middle",fontSize:9.6,fill:"var(--text-sub)",children:R(a)}),$.jsx("text",{x:_-5,y:s+3.2,textAnchor:"end",fontSize:9.6,fill:"var(--text-sub)",children:H(a)})]},`tk-${a}`)}),$.jsx("line",{x1:_,y1:q,x2:_+c,y2:q,stroke:"var(--p3-axis)",strokeWidth:1.25}),$.jsx("line",{x1:K,y1:u,x2:K,y2:u+c,stroke:"var(--p3-axis)",strokeWidth:1.25}),$.jsxs("g",{clipPath:`url(#${m})`,children:[n.spec.hasHalfIntegerRows?$.jsxs("g",{children:[n.horizontalRows.map(a=>{if(a.b===0)return null;const i=t(a.im),s=a.rowParity==="odd";return $.jsx("line",{x1:_,y1:i,x2:_+c,y2:i,stroke:s?"var(--p3-amber)":"var(--p3-primary)",strokeWidth:s?.95:.75,strokeDasharray:s?"3.5 3":void 0,opacity:s?.42:.28},`row-${a.b}`)}),$.jsx("line",{x1:e(.5),y1:q,x2:e(.5),y2:h,stroke:"var(--p3-amber)",strokeWidth:1,strokeDasharray:"2.5 2.5",opacity:.72})]}):null,$.jsx("polygon",{points:v,fill:"var(--p3-primary-soft)",stroke:"var(--p3-primary)",strokeWidth:1.1,strokeDasharray:"3 2.5"}),n.normCircles.map(a=>{const i=a.radius*r,s=a.norm===6?"var(--p3-rose)":a.norm===3?"var(--p3-amber)":"var(--p3-secondary)",Q=a.style==="dashed"?"5 3":a.style==="dotted"?"2.4 2.6":void 0;return $.jsxs("g",{children:[$.jsx("circle",{cx:K,cy:q,r:i,fill:"none",stroke:s,strokeWidth:a.norm===6?1.6:1.35,strokeDasharray:Q,opacity:a.norm===6?.92:.88}),$.jsx("text",{x:e(a.labelPos.re),y:t(a.labelPos.im),textAnchor:"middle",fontSize:9.2,fontWeight:700,fill:s,className:"ql-svg-label p3-svg-math",children:a.labelText})]},`nc-${a.norm}`)}),$.jsx("line",{x1:K,y1:q,x2:p,y2:b,stroke:"var(--p3-primary)",strokeWidth:2.1,strokeLinecap:"round"}),o?$.jsx("polygon",{points:o,fill:"var(--p3-primary)"}):null,$.jsx("line",{x1:K,y1:q,x2:g,y2:h,stroke:"var(--p3-secondary)",strokeWidth:2.1,strokeLinecap:"round"}),f?$.jsx("polygon",{points:f,fill:"var(--p3-secondary)"}):null,n.points.map(a=>{const i=e(a.re),s=t(a.im);if(a.isOrigin)return $.jsx("circle",{cx:i,cy:s,r:3.5,fill:"var(--bg-main)",stroke:"var(--text-main)",strokeWidth:1.6},`pt-${a.a}-${a.b}`);if(a.isNorm6Primary)return $.jsxs("g",{children:[$.jsx("circle",{cx:i,cy:s,r:7.2,fill:"none",stroke:"var(--p3-rose)",strokeWidth:1.55}),$.jsx("circle",{cx:i,cy:s,r:4.2,fill:"var(--p3-rose)",stroke:"var(--bg-main)",strokeWidth:1.25})]},`pt-${a.a}-${a.b}`);if(a.isNorm6Circle)return $.jsxs("g",{children:[$.jsx("circle",{cx:i,cy:s,r:5.4,fill:"none",stroke:"var(--p3-rose)",strokeWidth:1.15,strokeDasharray:"2 1.8",opacity:.78}),$.jsx("circle",{cx:i,cy:s,r:3.1,fill:"var(--p3-primary)",stroke:"var(--bg-main)",strokeWidth:1.1})]},`pt-${a.a}-${a.b}`);if(n.spec.hasHalfIntegerRows&&a.rowParity==="odd"){const D=a.isBasisOmega?4.4:3.5,N=a.isBasisOmega?"var(--p3-secondary)":"var(--p3-amber)";return $.jsx("polygon",{points:`${i},${s-D} ${i+D},${s} ${i},${s+D} ${i-D},${s}`,fill:N,stroke:"var(--bg-main)",strokeWidth:1.15},`pt-${a.a}-${a.b}`)}const Q=a.isBasisOmega?"var(--p3-secondary)":"var(--p3-primary)",M=a.isBasisOne||a.isBasisOmega?3.8:3.1;return $.jsx("circle",{cx:i,cy:s,r:M,fill:Q,stroke:"var(--bg-main)",strokeWidth:1.1},`pt-${a.a}-${a.b}`)}),$.jsx("text",{x:e(-.22),y:t(-.34),textAnchor:"end",fontSize:9.6,fontWeight:700,fill:"var(--text-sub)",className:"ql-svg-label",children:"0"}),$.jsx("text",{x:e(1.02),y:t(-.34),textAnchor:"middle",fontSize:10,fontWeight:700,fill:"var(--p3-primary)",className:"ql-svg-label p3-svg-math",children:"1"}),$.jsx("text",{x:l.x,y:l.y,textAnchor:l.anchor,fontSize:10,fontWeight:700,fill:"var(--p3-secondary)",className:"ql-svg-label p3-svg-math",children:l.text}),n.spec.D===-5?$.jsxs("g",{children:[$.jsx("text",{x:e(1.08),y:t(2.53),textAnchor:"middle",fontSize:9.3,fontWeight:700,fill:"var(--p3-rose)",className:"ql-svg-label p3-svg-math",children:"1+i√5"}),$.jsx("text",{x:e(1.08),y:t(-2.68),textAnchor:"middle",fontSize:9.3,fontWeight:700,fill:"var(--p3-rose)",className:"ql-svg-label p3-svg-math",children:"1−i√5"})]}):null]}),$.jsx("rect",{x:_,y:u,width:c,height:c,fill:"none",stroke:"var(--border)",strokeWidth:1}),$.jsx("text",{x:K,y:Z-4,textAnchor:"middle",fontSize:10,fill:"var(--text-sub)",className:"p3-svg-math",children:"Re"}),$.jsx("text",{x:_+4,y:u-5,textAnchor:"start",fontSize:10,fill:"var(--text-sub)",className:"p3-svg-math",children:"Im"})]})})]})}function C(){const n=y.useMemo(()=>w.map(m=>A(m,j)),[]);return $.jsxs(T,{ariaLabel:"静止図 52.1 虚2次体の整数環を格子で見る",title:$.jsxs($.Fragment,{children:["静止図 52.1　虚2次体の整数環を格子で見る（",$.jsx(d,{tex:"D=-1,-3,-5"}),"）"]}),subtitle:$.jsxs($.Fragment,{children:[$.jsx(d,{tex:"K=\\mathbb{Q}(\\sqrt{D})"})," の格子を並べて比べます。隣の行で点が半目盛りずれるのはどの格子でしょうか。"]}),disclaimer:$.jsxs($.Fragment,{children:["三つの格子は同じ縮尺です。整基底を本文 §52.3 で求め、§53.1 で、図から予想した"," ",$.jsx(d,{tex:"6=2\\cdot 3=(1+\\sqrt{-5})(1-\\sqrt{-5})"})," ","が本当に二通りの既約分解になることを証明します。"]}),children:[$.jsx("div",{className:"ql-grid",children:n.map(m=>$.jsx(W,{data:m},m.spec.D))}),$.jsxs("div",{className:"ql-legend-box","aria-label":"凡例",children:[$.jsxs("span",{className:"ql-legend-item",children:[$.jsx("svg",{className:"ql-swatch-svg",viewBox:"0 0 16 14","aria-hidden":"true",children:$.jsx("polygon",{points:"2,11 10,11 14,3 6,3",fill:"var(--p3-primary-soft)",stroke:"var(--p3-primary)",strokeWidth:"1.2",strokeDasharray:"2.5 2"})}),$.jsxs("span",{children:["基底 ",$.jsx(d,{tex:"1,\\omega"})," と基本平行四辺形"]})]}),$.jsxs("span",{className:"ql-legend-item",children:[$.jsx("svg",{className:"ql-swatch-svg",viewBox:"0 0 16 14","aria-hidden":"true",children:$.jsx("circle",{cx:"8",cy:"7",r:"3.6",fill:"var(--p3-primary)"})}),$.jsxs("span",{children:["格子点（",$.jsx(d,{tex:"D=-3"})," では点の実部が整数の行）"]})]}),$.jsxs("span",{className:"ql-legend-item",children:[$.jsx("svg",{className:"ql-swatch-svg",viewBox:"0 0 16 14","aria-hidden":"true",children:$.jsx("polygon",{points:"8,2.6 12.4,7 8,11.4 3.6,7",fill:"var(--p3-amber)"})}),$.jsxs("span",{children:[$.jsx(d,{tex:"D=-3"})," で点の実部が半整数の行（",$.jsx(d,{tex:"\\frac{1}{2}"})," ずれ）"]})]}),$.jsxs("span",{className:"ql-legend-item",children:[$.jsxs("svg",{className:"ql-swatch-svg",viewBox:"0 0 16 14","aria-hidden":"true",children:[$.jsx("line",{x1:"1",y1:"5",x2:"15",y2:"5",stroke:"var(--p3-secondary)",strokeWidth:"1.8",strokeDasharray:"4 2.5"}),$.jsx("line",{x1:"1",y1:"10",x2:"15",y2:"10",stroke:"var(--p3-amber)",strokeWidth:"1.8",strokeDasharray:"2 2.2"})]}),$.jsxs("span",{children:[$.jsx(d,{tex:"D=-5"})," のノルム ",$.jsx(d,{tex:"2,3"})," の円（格子点なし）"]})]}),$.jsxs("span",{className:"ql-legend-item",children:[$.jsxs("svg",{className:"ql-swatch-svg",viewBox:"0 0 16 14","aria-hidden":"true",children:[$.jsx("circle",{cx:"8",cy:"7",r:"5.3",fill:"none",stroke:"var(--p3-rose)",strokeWidth:"1.4"}),$.jsx("circle",{cx:"8",cy:"7",r:"2.7",fill:"var(--p3-rose)"})]}),$.jsxs("span",{children:[$.jsx(d,{tex:"D=-5"})," のノルム ",$.jsx(d,{tex:"6"})," の円と ",$.jsx(d,{tex:"1\\pm i\\sqrt{5}"})]})]})]})]})}const U=`# 第<!--chnum:number-fields-->52<!--/chnum-->章 代数体と代数的整数環——トレース・ノルムと2次体の基本判別式

<!--ch:dirichlet-grh..quadratic-twist-reduction-->[第50章](./ch50-gauss-sums-and-dirichlet-grh.md)〜[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->では、ディリクレ$L$関数の一般化リーマン予想（$q' = 1$として$\\zeta(s)$のリーマン予想を含む；<!--ref:dirichlet-grh#def-50-1|第{n}章 定義 {n}.1-->[第50章 定義 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#def-50-1)<!--/ref-->）を、補助法$q_0 = 18480 q'$と素数$d \\equiv \\frac{q_0}{2} - 1 \\pmod{q_0}$（とくに$d \\equiv 7 \\pmod 8$）に対する原始実奇指標$\\chi_{-d}$（<!--ref:gauss-sums-functional-eq#cor-48-1|第{n}章 系 {n}.1-->[第48章 系 48.1](./ch48-gauss-sums-and-functional-equation.md#cor-48-1)<!--/ref-->）で重み付けした残差$R_{q_0}(x)$（<!--ref:quadratic-twist-reduction#def-51-1|第{n}章 定義 {n}.1-->[第51章 定義 51.1](./ch51-quadratic-twist-one-sided-reduction.md#def-51-1)<!--/ref-->）の片側上界$R_{q_0}(x) \\le x^{\\beta - 1}$へ帰着させた（<!--ref:quadratic-twist-reduction#cor-51-1|第{n}章 系 {n}.1-->[第51章 系 51.1](./ch51-quadratic-twist-one-sided-reduction.md#cor-51-1)<!--/ref-->）。そこでは素数冪$p^k$に掛かる因子$1 - \\chi_{-d}(p^k)$だけで$\\chi_{-d}(p) = +1$の素数は消え、$\\chi_{-d}(p) = -1$なら奇数冪でこの因子が$2$となり（実際に$R_{q_0}(x)$へ残るには合同条件$p^k \\equiv 1 \\pmod{q_0}$も別途必要になる）、また$p = d$（$\\chi_{-d}(d) = 0$）ではこの因子が$1$になる。

<!--ref:stepanov#sec-41-4|第{n}章 §{n}.4-->[第41章 §41.4](./ch41-stepanov-method-proof.md#sec-41-4)<!--/ref-->で確認した通り、有理整数$\\mathbb{Z}$のままでは有限体上のステパノフ法を移植できないため、第X部（本章〜<!--ch:hecke-l-functions-->[第57章](./ch57-hecke-characters-and-l-functions.md)<!--/ch-->）では舞台を$\\mathbb{Q}$に$\\sqrt{-d}$や$1$の冪根を付け加えた**代数体**へ広げ、$\\chi_{-d}(p) = +1, -1, 0$という$3$つの値を後に素イデアルの分解（分解・不活性・分岐）として捉え直す。

ところが「広い環の整数」を素朴に定めると最初に足元でつまずく。たとえば$d \\equiv 7 \\pmod 8$の小例として$d = 7$をとるとき、もし$\\sqrt{-7}$の整数係数一次結合だけの環$\\mathbb{Z}[\\sqrt{-7}] := \\{a + b\\sqrt{-7} : a, b \\in \\mathbb{Z}\\}$を整数環だと思い込むと、各元の複素絶対値の平方（次節で定義するノルム）$(a + b\\sqrt{-7})(a - b\\sqrt{-7}) = a^2 + 7b^2 \\in \\mathbb{Z}_{\\ge 0}$が$1$になる単元は$\\pm 1$のみゆえ、素数$2$（ノルム$4$）が$\\mathbb{Z}[\\sqrt{-7}]$で非単元同士の積に分かれるなら両因子ともノルム$2$が必要になるが、$b \\ne 0$で$a^2 + 7b^2 \\ge 7$、$b = 0$でも$a^2 \\ne 2$となるため分解できないように見える。しかし$1, \\sqrt{-7}$に関する係数がいずれも半整数となる代数的整数$\\omega := \\frac{1 + \\sqrt{-7}}{2}$はモニック整数係数多項式$X^2 - X + 2$の根であり、共役との積で

$$
2 = \\frac{1 + \\sqrt{-7}}{2}\\cdot\\frac{1 - \\sqrt{-7}}{2}
$$

と実際に$2$つの数に割れる（逆に$\\frac{1}{2}$のような一般の分数まで整数に許せば$2 \\cdot \\frac{1}{2} = 1$より$2$が単元となって環のすべての元を割ってしまい、他方でこうした半整数係数の代数的整数を取りこぼすと後の<!--ex:prime-ideal-factorization#exr-53-2|第{n}章 問題 {n}.2-->[第53章 問題 53.2](../exercises/ex53.md#exr-53-2)<!--/ex-->で見る通り素イデアル分解そのものが破綻する）。

では、一般の代数体$K$の中で$\\mathcal{O}_K \\cap \\mathbb{Q} = \\mathbb{Z}$を満たす$\\mathbb{Z}$の拡張である**整数環**$\\mathcal{O}_K$（$K = \\mathbb{Q}$では$\\mathcal{O}_{\\mathbb{Q}} = \\mathbb{Z}$）をどう定義し、そこに有限個の元からなる$\\mathbb{Z}$-基底（**整基底**）と固有の**判別式**$d_K$が定まることを示せるだろうか。本章ではまず行列式トリックで代数的整数の環閉性と整数係数最小多項式判定を証明し（<!--ref:number-fields#sec-52-1|§{n}.1-->[§52.1](#sec-52-1)<!--/ref-->）、トレース・ノルム・判別式を用いて任意の代数体に整基底と体判別式$d_K$が存在することを確立したうえで（<!--ref:number-fields#sec-52-2|§{n}.2-->[§52.2](#sec-52-2)<!--/ref-->）、$2$次体$\\mathbb{Q}(\\sqrt{D})$でいつ$1, \\sqrt{D}$に関する半整数係数の代数的整数が現れるかを$D \\bmod 4$ごとに決定し、判別式と基本判別式$\\Delta$の一致を証明する（<!--ref:number-fields#sec-52-3|§{n}.3-->[§52.3](#sec-52-3)<!--/ref-->）。

---

<a id="sec-52-1"></a>
## §52.1 代数的整数の和と積

::: prereq
### ユークリッドの補題と算術の基本定理 | <!--ref:arithmetic-abel#lem-2-1|第{n}章 §{n}.1 補題 {n}.1-->[第2章 §2.1 補題 2.1](./ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref-->・<!--ref:arithmetic-abel#thm-2-1|定理 {n}.1-->[定理 2.1](./ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->
整数におけるユークリッドの補題$p \\mid ab \\implies p \\mid a \\text{ または } p \\mid b$と素因数分解の一意性。

### 可換環・分数体と準同型定理 | <!--ref:polynomial-rings#def-32-1|第{n}章 §{n}.1 定義 {n}.1-->[第32章 §32.1 定義 32.1](./ch32-ideals-and-polynomial-rings.md#def-32-1)<!--/ref-->・<!--ref:polynomial-rings#prop-32-1|§{n}.2 命題 {n}.1-->[§32.2 命題 32.1](./ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref-->
単位的可換環、部分環、整域、体、環準同型、第一同型定理および分数体$\\operatorname{Frac}(R)$。

### 素体と多項式環の整域性・単項イデアル性 | <!--ref:polynomial-rings#lem-32-1|第{n}章 §{n}.2 補題 {n}.1-->[第32章 §32.2 補題 32.1](./ch32-ideals-and-polynomial-rings.md#lem-32-1)<!--/ref-->・<!--ref:polynomial-rings#lem-32-2|§{n}.3 補題 {n}.2-->[§32.3 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref-->
素体$\\mathbb{F}_p = \\mathbb{Z}/p\\mathbb{Z}$の体性、体$F$上の$F[X]$における割り算と単項イデアル性。

### 既約多項式と剰余体 | <!--ref:polynomial-rings#thm-32-1|第{n}章 §{n}.4 定理 {n}.1-->[第32章 §32.4 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref-->
既約多項式$P$による剰余体$F[X]/(P)$の構成。
:::

有理数$\\mathbb{Q}$に虚数単位$i = \\sqrt{-1}$を付け加えた集合$\\mathbb{Q}(i) := \\{r + si : r, s \\in \\mathbb{Q}\\}$を考えよう。非零元$r + si \\ne 0$（$(r, s) \\ne (0, 0)$）に対しては非零実数の平方が正なので$r^2 + s^2 > 0$となり、

$$
(r + si)^{-1} = \\frac{r - si}{r^2 + s^2} \\in \\mathbb{Q}(i)
$$

を得る。したがって$\\mathbb{Q}(i)$は$(1, i)$を基底とする$\\mathbb{Q}$上の$2$次元ベクトル空間であり、体をなす。

では、こうした体の内部で有理整数$\\mathbb{Z}$にあたる「整数」はどの元だろうか。$\\mathbb{Q}(i)$の元$3 + 2i$は整数係数の方程式$(X - 3)^2 + 4 = X^2 - 6X + 13 = 0$の根である。一方$\\mathbb{Q}(\\sqrt{-3}) := \\{r + s\\sqrt{-3} : r, s \\in \\mathbb{Q}\\}$（$\\sqrt{-3} := i\\sqrt{3}$）へ移ると、見かけの分母が$2$である$\\omega := \\frac{1 + \\sqrt{-3}}{2}$が

$$
\\begin{aligned}
\\omega^2 - \\omega + 1
&= \\frac{-2 + 2\\sqrt{-3}}{4} - \\frac{1 + \\sqrt{-3}}{2} + 1 \\\\
&= 0
\\end{aligned}
$$

を満たす。逆に後の<!--ref:number-fields#lem-52-1|補題 {n}.1-->[補題 52.1](#lem-52-1)<!--/ref--> (2)で確かめる通り、有理数$\\frac{1}{2}$は$2X - 1 = 0$の根であっても最高次係数$1$（モニック）の整数係数多項式の根にはならない。この「モニックな整数係数多項式の根」が一般の代数体における整数の定義である。

ところが、この定義だけでは$1$つの疑問が生じる。$\\alpha = \\sqrt{2}$は$X^2 - 2 = 0$の根、$\\beta = \\sqrt{3}$は$X^2 - 3 = 0$の根であるが、和$\\alpha + \\beta = \\sqrt{2} + \\sqrt{3}$もモニック整数係数多項式の根になるだろうか。直接消去を試みると$(\\alpha + \\beta)^2 = 5 + 2\\sqrt{6}$から

$$
\\bigl((\\alpha + \\beta)^2 - 5\\bigr)^2 - 24 = 0
$$

と$4$次式が現れるが、一般の拡大次数で手計算の消去を続けるのは現実的でない。ここでは、有限個の元の整数係数一次結合全体（有限生成$\\mathbb{Z}$加群）と余因子行列を用いる**行列式トリック**によって、和・差・積の閉性をまとめて証明する。

<a id="def-52-1"></a>
> **定義 52.1（代数体・拡大次数・最小多項式と整数環$\\mathcal{O}_K$）**
> 1. **代数体と拡大次数**
>    $\\mathbb{Q}$を部分体として含む体$K$であって、$\\mathbb{Q}$-ベクトル空間としての次元$n := [K : \\mathbb{Q}] := \\dim_{\\mathbb{Q}} K$が有限の正整数であるものを**代数体**（algebraic number field、または**数体** number field）といい、$n = [K : \\mathbb{Q}]$を$K$の**拡大次数**（degree）という。
> 2. **最小多項式**
>    代数体$K$の任意の元$\\alpha \\in K$に対し、$n + 1$個の元$1, \\alpha, \\dots, \\alpha^n$は$\\mathbb{Q}$上線形従属であるため、代入環準同型$\\operatorname{ev}_\\alpha\\colon \\mathbb{Q}[X] \\to K$（$f(X) \\mapsto f(\\alpha)$）の核$\\ker(\\operatorname{ev}_\\alpha)$は非零イデアルである。<!--ref:polynomial-rings#lem-32-2|第{n}章 §{n}.3 補題 {n}.2-->[第32章 §32.3 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (3)により$\\ker(\\operatorname{ev}_\\alpha) = (m_\\alpha(X))$となる一意なモニック多項式$m_\\alpha(X) \\in \\mathbb{Q}[X]$（$\\deg m_\\alpha \\ge 1$）が存在し、これを$\\alpha$の$\\mathbb{Q}$上の**最小多項式**（minimal polynomial）という。
> 3. **代数的整数と整数環$\\mathcal{O}_K$**
>    元$\\alpha \\in K$に対し、ある$m \\in \\mathbb{N}$とモニック整数係数多項式
>
>    $$
>    f(X) = X^m + c_{m-1}X^{m-1} + \\cdots + c_0 \\in \\mathbb{Z}[X]
>    $$
>
>    が存在して$f(\\alpha) = 0$を満たすとき、$\\alpha$を**代数的整数**（algebraic integer）という。$K$に属する代数的整数全体の集合
>
>    $$
>    \\mathcal{O}_K := \\{\\alpha \\in K : \\alpha \\text{ は代数的整数}\\}
>    $$
>
>    を$K$の**整数環**（ring of integers）と呼ぶ。

定義 52.1 (2)で像$\\mathbb{Q}[\\alpha] := \\operatorname{Im}(\\operatorname{ev}_\\alpha)$は$K$の部分環をなす。$d := \\deg m_\\alpha \\ge 1$とおくと任意の$f(X) \\in \\mathbb{Q}[X]$は<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)により$f = Q m_\\alpha + R$（$\\deg R < d$）と割れるため$f(\\alpha) = R(\\alpha)$となり、$1, \\alpha, \\dots, \\alpha^{d-1}$が$\\mathbb{Q}[\\alpha]$を$\\mathbb{Q}$上張る。また$\\sum_{j=0}^{d-1} c_j \\alpha^j = 0$（$c_j \\in \\mathbb{Q}$）なら$R_0(X) := \\sum_{j=0}^{d-1} c_j X^j \\in \\ker(\\operatorname{ev}_\\alpha) = (m_\\alpha)$かつ$\\deg R_0 < d$ゆえ$R_0 = 0$であり、$(1, \\alpha, \\dots, \\alpha^{d-1})$は$\\mathbb{Q}[\\alpha]$の$\\mathbb{Q}$-基底（$\\dim_{\\mathbb{Q}} \\mathbb{Q}[\\alpha] = d$）である。

$\\mathbb{Q}$上有限次元の整域では非零元$y \\ne 0$の左乗法$x \\mapsto yx$が単射ゆえ全射となり逆元が存在する。よって$\\mathbb{Q}[\\alpha]$は$\\alpha$を含む最小の部分体$\\mathbb{Q}(\\alpha)$に一致し、<!--ref:polynomial-rings#prop-32-1|第{n}章 命題 {n}.1-->[第32章 命題 32.1](./ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref--> (1)と<!--ref:polynomial-rings#thm-32-1|定理 {n}.1-->[定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (1)より$\\mathbb{Q}[\\alpha] \\cong \\mathbb{Q}[X]/(m_\\alpha(X))$が体となるため、$m_\\alpha(X)$は$\\mathbb{Q}[X]$で既約である<!--mn:mn-52-1-->。

::: margin mn-52-1 | 最小多項式の性質 | $m_\\alpha(X)$は$\\mathbb{Q}[X]$で既約である
行列の最小多項式は可約になり得ますが、体の元の最小多項式（定義 52.1 (2)）は$\\mathbb{Q}[\\alpha] = \\mathbb{Q}(\\alpha)$が体になるため常に$\\mathbb{Q}[X]$上既約です。また$\\ker(\\operatorname{ev}_\\alpha) = (m_\\alpha(X))$より、$g \\in \\mathbb{Q}[X]$について$g(\\alpha) = 0 \\iff m_\\alpha(X) \\mid g(X)$が成り立ちます。
:::

<a id="lem-52-1"></a>
> **補題 52.1（行列式トリック・代数的整数の環閉性と最小多項式の整性）**
> $K$を拡大次数$n = [K : \\mathbb{Q}]$の代数体とする。
>
> 1. **有限生成$\\mathbb{Z}$加群による特徴づけ（行列式トリック）**
>    元$\\alpha \\in K$について、次の$2$条件は同値である。
>    - (a) $\\alpha \\in \\mathcal{O}_K$。
>    - (b) すべてが$0$ではない有限個の元$v_1, \\dots, v_m \\in K$（$\\mathbb{Q}$上線形独立である必要はない）の整数係数一次結合全体$M := \\mathbb{Z}v_1 + \\cdots + \\mathbb{Z}v_m \\ne \\{0\\}$が存在して、$\\alpha M \\subseteq M$を満たす。
> 2. **環閉性・有理数のうちの代数的整数と分母払い**
>    $\\mathcal{O}_K$は$K$の部分環（整域）であり、$\\mathcal{O}_K \\cap \\mathbb{Q} = \\mathbb{Z}$が成り立つ。さらに任意の$\\beta \\in K$に対し、ある$c \\in \\mathbb{N}$が存在して$c\\beta \\in \\mathcal{O}_K$となる（とくに$\\operatorname{Frac}(\\mathcal{O}_K) = K$）。
> 3. **モニック版ガウスの補題と最小多項式判定**
>    モニック多項式$f(X) \\in \\mathbb{Z}[X]$がモニック多項式$g(X), h(X) \\in \\mathbb{Q}[X]$の積$f(X) = g(X)h(X)$に分解するならば、$g(X), h(X) \\in \\mathbb{Z}[X]$である。したがって任意の$\\alpha \\in K$に対して
>
>    $$
>    \\alpha \\in \\mathcal{O}_K \\iff m_\\alpha(X) \\in \\mathbb{Z}[X]
>    $$
>
>    が成り立つ。

**証明.** **(1) (a) $\\implies$ (b)**
$\\alpha \\in \\mathcal{O}_K$ならある$X^m + c_{m-1}X^{m-1} + \\cdots + c_0 \\in \\mathbb{Z}[X]$（$m \\ge 1$）で$\\alpha^m = -\\sum_{j=0}^{m-1} c_j \\alpha^j$となる。$v_j := \\alpha^{j-1}$（$1 \\le j \\le m$）とおけば$v_1 = 1 \\ne 0$ゆえ$M := \\mathbb{Z}v_1 + \\cdots + \\mathbb{Z}v_m \\ne \\{0\\}$であり、$\\alpha v_j = v_{j+1} \\in M$（$1 \\le j < m$）かつ$\\alpha v_m = \\alpha^m \\in M$から$\\alpha M \\subseteq M$を得る。

**(b) $\\implies$ (a)**
$M = \\mathbb{Z}v_1 + \\cdots + \\mathbb{Z}v_m \\ne \\{0\\}$が$\\alpha M \\subseteq M$を満たすとき、各$\\alpha v_i \\in M$からある整数行列$A = (a_{ij}) \\in M_m(\\mathbb{Z})$が存在して

$$
\\alpha v_i = \\sum_{j=1}^m a_{ij} v_j \\qquad (1 \\le i \\le m)
$$

と書くことができる。ここが証明の転換点である。列ベクトル$\\mathbf{v} := {}^t(v_1, \\dots, v_m) \\in K^m$は$M \\ne \\{0\\}$より$\\mathbf{v} \\ne \\mathbf{0}$であり、$B := \\alpha I_m - A \\in M_m(K)$とおけば$B\\mathbf{v} = \\mathbf{0}$が成り立つ（$\\mathbf{v} \\ne \\mathbf{0}$ゆえ、$v_1, \\dots, v_m$の$\\mathbb{Q}$上の一次独立性に関係なく$B$は可逆でない）。そこで生成元に基底を仮定せず、$B$の余因子行列$\\widetilde{B} \\in M_m(K)$を式$B\\mathbf{v} = \\mathbf{0}$の左から掛けると、恒等式$\\widetilde{B}B = (\\det B)I_m$より

$$
(\\det B)\\mathbf{v} = \\widetilde{B}(B\\mathbf{v}) = \\mathbf{0}
$$

となる（$v_1, \\dots, v_m$が線形従属でも成り立つ）。$M \\ne \\{0\\}$ゆえある成分$v_{j_0} \\ne 0$が存在し、$(\\det B)v_{j_0} = 0$を$v_{j_0}$で割って$\\det(\\alpha I_m - A) = \\det B = 0$を得る。特性多項式$f(X) := \\det(X I_m - A) \\in \\mathbb{Z}[X]$はモニックで$f(\\alpha) = 0$を満たすから、$\\alpha \\in \\mathcal{O}_K$を得る<!--mn:mn-52-2-->。

::: margin mn-52-2 | 基底を選ばない利点 | $\\alpha \\in \\mathcal{O}_K$を得る
行列式トリックでは生成元$v_1, \\dots, v_m$に線形独立性を課さないため、次に使う積の族が一次従属でもそのまま行列$A$を組んで環閉性を導けます。
:::

**(2)**
$0, 1 \\in \\mathcal{O}_K$は$X = 0,\\ X - 1 = 0$より明らかである。任意の$\\alpha, \\beta \\in \\mathcal{O}_K$に対し、それぞれのモニック整数係数多項式の次数$r, s \\ge 1$を用いて

$$
M := \\sum_{i=0}^{r-1}\\sum_{j=0}^{s-1} \\mathbb{Z}\\,\\alpha^i\\beta^j \\subseteq K
$$

と定めると、$1 \\in M$ゆえ$M \\ne \\{0\\}$であり、$\\alpha^r$と$\\beta^s$がそれぞれ下位の冪$1, \\dots, \\alpha^{r-1}$および$1, \\dots, \\beta^{s-1}$の整数係数一次結合に戻ることから$\\alpha M \\subseteq M$かつ$\\beta M \\subseteq M$が成り立つ。よって$(\\alpha \\pm \\beta)M \\subseteq M$、$(\\alpha\\beta)M \\subseteq M$となり、(1)から$\\alpha \\pm \\beta,\\ \\alpha\\beta \\in \\mathcal{O}_K$、すなわち$\\mathcal{O}_K$は$K$の部分環（整域）である（たとえば$\\alpha = \\sqrt{2},\\ \\beta = \\sqrt{3}$では$M = \\mathbb{Z} + \\mathbb{Z}\\sqrt{2} + \\mathbb{Z}\\sqrt{3} + \\mathbb{Z}\\sqrt{6}$が$\\alpha + \\beta$倍で閉じるため、消去計算なしに$\\sqrt{2} + \\sqrt{3} \\in \\mathcal{O}_K$を得る）。

次に$q = a/b \\in \\mathcal{O}_K \\cap \\mathbb{Q}$（$a \\in \\mathbb{Z},\\ b \\in \\mathbb{N},\\ \\gcd(a, b) = 1$）をとると、ある$c_0, \\dots, c_{m-1} \\in \\mathbb{Z}$で$(a/b)^m + c_{m-1}(a/b)^{m-1} + \\cdots + c_0 = 0$、すなわち$a^m = -b(c_{m-1}a^{m-1} + \\cdots + c_0 b^{m-1})$が成り立つ。もし$b > 1$なら素因数$p \\mid b$が$a^m$を割り切り、<!--ref:arithmetic-abel#lem-2-1|第{n}章 補題 {n}.1-->[第2章 補題 2.1](./ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref--> (2)より$p \\mid a$となって$\\gcd(a, b) = 1$に反する。よって$b = 1$であり、$\\mathbb{Z} \\subseteq \\mathcal{O}_K$と合わせて$\\mathcal{O}_K \\cap \\mathbb{Q} = \\mathbb{Z}$を得る。

さらに任意の$\\beta \\in K$に対し、最小多項式$m_\\beta(X) = X^d + \\sum_{j=0}^{d-1} b_j X^j \\in \\mathbb{Q}[X]$（$d \\ge 1$）の係数$b_j$の分母の公倍数$c \\in \\mathbb{N}$を選ぶと、全$0 \\le j < d$で$c b_j \\in \\mathbb{Z}$となる。$m_\\beta(\\beta) = 0$に$c^d$を掛けて

$$
(c\\beta)^d + \\sum_{j=0}^{d-1} c^{d-j} b_j (c\\beta)^j = 0
$$

を得、$c^{d-j} b_j = c^{d-1-j}(c b_j) \\in \\mathbb{Z}$ゆえ$c\\beta \\in \\mathcal{O}_K$、従って$\\beta = (c\\beta)/c \\in \\operatorname{Frac}(\\mathcal{O}_K)$から$\\operatorname{Frac}(\\mathcal{O}_K) = K$である。

**(3)**
モニック$f \\in \\mathbb{Z}[X]$がモニック$g, h \\in \\mathbb{Q}[X]$の積$f = gh$に分解したとする。$g, h$の係数の分母の最小公倍数$a, b \\in \\mathbb{N}$をとると、$\\widetilde{g} := a g \\in \\mathbb{Z}[X]$と$\\widetilde{h} := b h \\in \\mathbb{Z}[X]$を得る。$\\widetilde{g}$の最高次係数は$a$ゆえ、もし素数$p$が$\\widetilde{g}$の全係数を割るなら$p \\mid a$となり$(a/p)g \\in \\mathbb{Z}[X]$が$a$の最小性に反する（$\\widetilde{h}$も同様）。

$ab f = \\widetilde{g}\\widetilde{h}$において、もし$ab > 1$なら素因数$p \\mid ab$に対し還元準同型$\\pi_p\\colon \\mathbb{Z}[X] \\to \\mathbb{F}_p[X]$を適用すると$\\pi_p(ab f) = 0$の一方$\\pi_p(\\widetilde{g}), \\pi_p(\\widetilde{h}) \\ne 0$となり、<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (1)の整域性に反する。よって$ab = 1$（$a = b = 1$）、すなわち$g, h \\in \\mathbb{Z}[X]$である。

後半は、$m_\\alpha \\in \\mathbb{Z}[X] \\implies \\alpha \\in \\mathcal{O}_K$が定義から明らか。逆に$\\alpha \\in \\mathcal{O}_K$ならあるモニック$f \\in \\mathbb{Z}[X]$で$f(\\alpha) = 0$、よって$f \\in (m_\\alpha)$となり$\\mathbb{Q}[X]$で$f = m_\\alpha q$（$q$もモニック）と書けるから前半より$m_\\alpha \\in \\mathbb{Z}[X]$を得る。$\\blacksquare$

---

<a id="sec-52-2"></a>
## §52.2 トレース・ノルム・判別式と整基底

::: prereq
### 環と体の標数 | <!--ref:finite-fields#prop-33-1|第{n}章 §{n}.1 命題 {n}.1-->[第33章 §33.1 命題 33.1](./ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref-->
体$K$の標数$\\operatorname{char}(K)$の定義（$\\mathbb{Q}$を含む代数体では$\\operatorname{char}(K) = 0$）。

### 代数体・最小多項式と代数的整数の環閉性 | <!--ref:number-fields#def-52-1|§{n}.1 定義 {n}.1-->[§52.1 定義 52.1](#def-52-1)<!--/ref-->・<!--ref:number-fields#lem-52-1|補題 {n}.1-->[補題 52.1](#lem-52-1)<!--/ref-->
拡大次数$n = [K : \\mathbb{Q}]$、最小多項式$m_\\alpha(X)$の既約性、$\\mathcal{O}_K$の環閉性、$\\alpha \\in \\mathcal{O}_K \\iff m_\\alpha \\in \\mathbb{Z}[X]$、分母払い。
:::

ガウス整数の集合$\\mathbb{Z}[i] = \\{a + bi : a, b \\in \\mathbb{Z}\\}$では、$1$と$i$の$2$個を基準に選べば、どの元も$a \\cdot 1 + b i$と整数係数$a, b \\in \\mathbb{Z}$で**ただ$1$通り**に書ける。では一般の$n = [K : \\mathbb{Q}]$次代数体$K$の整数環$\\mathcal{O}_K$でも、$n$個の基準$\\omega_1, \\dots, \\omega_n \\in \\mathcal{O}_K$を選べば、どの元も整数係数でただ$1$通りに書けるだろうか。<!--ref:number-fields#sec-52-1|§{n}.1-->[§52.1](#sec-52-1)<!--/ref-->の行列式トリックで使った生成元$v_1, \\dots, v_m$は表示の一意性を要求しておらず、一方で体$K$の$\\mathbb{Q}$-基底は表示が一意になる代わりに係数に分母を許してしまう。$\\mathcal{O}_K$の元から整数座標を取り出して分母の大きさを抑えるため、本節では左乗法の跡と行列式による**トレース**、**ノルム**、**判別式**を導入する。

たとえば$K = \\mathbb{Q}(i)$の$\\mathbb{Q}$-基底$(1, i)$上で元$\\alpha = a + bi$の左乗法$L_\\alpha(x) := \\alpha x$を調べると、$L_\\alpha(1) = a + bi$、$L_\\alpha(i) = -b + ai$から表現行列は

$$
M_\\alpha = \\begin{pmatrix} a & -b \\\\ b & a \\end{pmatrix}
$$

となり、跡$2a$と行列式$a^2 + b^2$は$\\alpha \\in \\mathbb{Z}[i]$で整数をとる。また$\\operatorname{Tr}(1) = 2,\\ \\operatorname{Tr}(i) = 0,\\ \\operatorname{Tr}(i^2) = -2$から判別式$\\det\\begin{pmatrix} 2 & 0 \\\\ 0 & -2 \\end{pmatrix} = -4$を得る。他方、<!--ref:number-fields#sec-52-1|§{n}.1-->[§52.1](#sec-52-1)<!--/ref-->で分母$2$の代数的整数$\\frac{1 + \\sqrt{-3}}{2}$を見た$K = \\mathbb{Q}(\\sqrt{-3})$で素朴な基底$(1, \\sqrt{-3})$を並べると、$\\operatorname{Tr}(1) = 2,\\ \\operatorname{Tr}(\\sqrt{-3}) = 0,\\ \\operatorname{Tr}(-3) = -6$から判別式は$\\det\\begin{pmatrix} 2 & 0 \\\\ 0 & -6 \\end{pmatrix} = -12 = 2^2 \\cdot (-3)$となる。後で見る通り、より広い整数格子があれば判別式はその拡大指数の平方で割れるため、平方因子$2^2$は半整数係数の元が入り込む余地を示す。ただし上の$\\mathbb{Q}(i)$の判別式$-4 = 2^2 \\cdot (-1)$にも同じ平方因子$4$があるのに（<!--ref:number-fields#sec-52-3|§{n}.3-->[§52.3](#sec-52-3)<!--/ref-->で確かめる通り$\\frac{1 + i}{2} \\notin \\mathcal{O}_{\\mathbb{Q}(i)}$であり）$(1, i)$はそれ以上広がらないから、判別式の平方因子は拡大の余地を知らせるだけで、単独で拡大を結論するものではない。この仕組みを一般の$n$次代数体へ定式化しよう。

<a id="def-52-2"></a>
> **定義 52.2（トレース・ノルムと基底の判別式）**
> $K$を拡大次数$n = [K : \\mathbb{Q}]$の代数体とする。
>
> 1. **トレースとノルム**
>    任意の$\\alpha \\in K$に対し、左乗法写像$L_\\alpha\\colon K \\to K$（$L_\\alpha(x) := \\alpha x$）は$\\mathbb{Q}$-線形写像である。$K$の任意の$\\mathbb{Q}$-基底$(v_1, \\dots, v_n)$に関する$L_\\alpha$の表現行列を$M_\\alpha \\in M_n(\\mathbb{Q})$（$\\alpha v_j = \\sum_{i=1}^n (M_\\alpha)_{ij} v_i$）とおくとき、$\\alpha$の**トレース**（trace）および**ノルム**（norm）を
>
>    $$
>    \\begin{aligned}
>    \\operatorname{Tr}_{K/\\mathbb{Q}}(\\alpha) &:= \\operatorname{tr}(M_\\alpha) \\in \\mathbb{Q}, \\\\
>    \\mathrm{N}_{K/\\mathbb{Q}}(\\alpha) &:= \\det(M_\\alpha) \\in \\mathbb{Q}
>    \\end{aligned}
>    $$
>
>    と定める（基底を取り替えても$M_\\alpha$は$P^{-1}M_\\alpha P$と相似変換されるため、基底の選び方に依らず一意に定まる）。文脈上$K$が明らかなときは$\\operatorname{Tr}(\\alpha),\\ \\mathrm{N}(\\alpha)$と略記する。
> 2. **元の組の判別式**
>    組$(v_1, \\dots, v_n) \\in K^n$に対し、その**判別式**（discriminant）を
>
>    $$
>    \\operatorname{disc}(v_1, \\dots, v_n) := \\det\\Bigl(\\operatorname{Tr}_{K/\\mathbb{Q}}(v_i v_j)\\Bigr)_{1 \\le i, j \\le n} \\in \\mathbb{Q}
>    $$
>
>    と定義する。

整基底の存在を述べるため、加法に関する直和と自由アーベル群の用語を定めておく。可換な加法群（たとえば体$K$の加法部分群）において、部分群$A_1, \\dots, A_m$の和$A_1 + \\cdots + A_m$の各元が$a_1 + \\cdots + a_m$（$a_j \\in A_j$）と**ただ$1$通り**に表せるとき、この和を**直和**（direct sum）といい$A_1 \\oplus \\cdots \\oplus A_m$（または$\\bigoplus_{j=1}^m A_j$）と記す。

とくに可換な加法群$H$がある$m$個の元$f_1, \\dots, f_m \\in H$（$m \\in \\mathbb{Z}_{\\ge 0}$；$m = 0$では$H = \\{0\\}$）を持ち、$H$のどの元も整数係数一次結合$c_1 f_1 + \\cdots + c_m f_m$（$c_j \\in \\mathbb{Z}$）として係数$(c_1, \\dots, c_m) \\in \\mathbb{Z}^m$まで込めて**ただ$1$通り**に表せるとき（このとき$c_j f_j = 0 \\implies c_j = 0$ゆえ$H = \\mathbb{Z}f_1 \\oplus \\cdots \\oplus \\mathbb{Z}f_m$となる）、$H$を**階数**（rank）$m$の**自由アーベル群**（free abelian group）、組$(f_1, \\dots, f_m)$をその**$\\mathbb{Z}$-基底**という。

$2H := \\{2h : h \\in H\\}$による剰余類$h + 2H$は各係数の偶奇$c_j \\bmod 2 \\in \\{0, 1\\}$で一意に決まりちょうど$2^m$個あるため、階数$m$は基底の選び方に依らず定まる。それではトレース・ノルムの性質と整基底の存在を示そう。

<a id="prop-52-1"></a>
> **命題 52.1（トレースとノルムの性質、整基底の存在）**
> $K$を拡大次数$n = [K : \\mathbb{Q}]$の代数体とする。
>
> 1. **最小多項式表示・整数値性と単元判定**
>    $\\operatorname{Tr}_{K/\\mathbb{Q}}\\colon K \\to \\mathbb{Q}$は$\\mathbb{Q}$-線形で$\\operatorname{Tr}_{K/\\mathbb{Q}}(1) = n$を満たし、$\\mathrm{N}_{K/\\mathbb{Q}}\\colon K \\to \\mathbb{Q}$は乗法的（$\\mathrm{N}_{K/\\mathbb{Q}}(\\alpha\\beta) = \\mathrm{N}_{K/\\mathbb{Q}}(\\alpha)\\mathrm{N}_{K/\\mathbb{Q}}(\\beta)$）で$c \\in \\mathbb{Q}$に対し$\\mathrm{N}_{K/\\mathbb{Q}}(c) = c^n$を満たす。また$\\alpha \\in K$の最小多項式を$m_\\alpha(X) = X^d + \\sum_{i=0}^{d-1} c_i X^i \\in \\mathbb{Q}[X]$とおくと、$d \\mid n$（$r := n/d \\in \\mathbb{N}$）であり、
>
>    $$
>    \\begin{aligned}
>    \\operatorname{Tr}_{K/\\mathbb{Q}}(\\alpha) &= -r\\,c_{d-1}, \\\\
>    \\mathrm{N}_{K/\\mathbb{Q}}(\\alpha) &= (-1)^n c_0^r
>    \\end{aligned}
>    $$
>
>    が成り立つ。とくに$\\alpha \\in \\mathcal{O}_K$なら$\\operatorname{Tr}_{K/\\mathbb{Q}}(\\alpha), \\mathrm{N}_{K/\\mathbb{Q}}(\\alpha) \\in \\mathbb{Z}$であり、さらに$\\alpha \\in \\mathcal{O}_K$について
>
>    $$
>    \\alpha \\in \\mathcal{O}_K^\\times \\iff \\mathrm{N}_{K/\\mathbb{Q}}(\\alpha) = \\pm 1
>    $$
>
>    が成り立つ。
> 2. **トレース対の非退化性と判別式の変換則**
>    対称$\\mathbb{Q}$-双線形形式$B(x, y) := \\operatorname{Tr}_{K/\\mathbb{Q}}(xy)$は$K$上非退化である（$x \\in K \\setminus \\{0\\}$に対し$B(x, y) \\ne 0$なる$y \\in K$が存在する）。よって$K$の任意の$\\mathbb{Q}$-基底$(v_1, \\dots, v_n)$で$\\operatorname{disc}(v_1, \\dots, v_n) \\ne 0$であり、$w_j = \\sum_{i=1}^n p_{ij} v_i$（$P = (p_{ij}) \\in M_n(\\mathbb{Q})$）と変換するとき
>
>    $$
>    \\operatorname{disc}(w_1, \\dots, w_n) = (\\det P)^2\\,\\operatorname{disc}(v_1, \\dots, v_n)
>    $$
>
>    が成り立つ。
> 3. **整基底と代数体の判別式$d_K$**
>    $\\mathcal{O}_K$は加法群として階数$n$の自由アーベル群である。すなわち$\\mathcal{O}_K = \\mathbb{Z}\\omega_1 \\oplus \\cdots \\oplus \\mathbb{Z}\\omega_n$を満たす組$(\\omega_1, \\dots, \\omega_n) \\in \\mathcal{O}_K^n$（$K$の**整基底** integral basis）が存在し、
>
>    $$
>    d_K := \\operatorname{disc}(\\omega_1, \\dots, \\omega_n) \\in \\mathbb{Z} \\setminus \\{0\\}
>    $$
>
>    は整基底の選び方に依らず一意に定まる。これを$K$の**判別式**（discriminant）という。

**証明.** **(1)**
$L_{\\alpha + \\beta} = L_\\alpha + L_\\beta$、$L_{c\\alpha} = c L_\\alpha$（$c \\in \\mathbb{Q}$）、$L_{\\alpha\\beta} = L_\\alpha \\circ L_\\beta$であり、また$c \\in \\mathbb{Q}$に対し$L_c$は恒等写像$\\operatorname{id}_K$の$c$倍であるため、表現行列はそれぞれ$M_{\\alpha+\\beta} = M_\\alpha + M_\\beta$、$M_{c\\alpha} = c M_\\alpha$、$M_{\\alpha\\beta} = M_\\alpha M_\\beta$、$M_c = c I_n$となる。よって$\\operatorname{Tr}$の$\\mathbb{Q}$-線形性と$\\operatorname{Tr}(1) = n$、および$\\mathrm{N}$の乗法性と$\\mathrm{N}(c) = c^n$が従う。

次に$\\alpha \\in K$をとり、部分体$F := \\mathbb{Q}(\\alpha) \\subseteq K$を中継する$2$段階の基底を組んで表現行列をブロック対角化する。$F$は<!--ref:number-fields#sec-52-1|§{n}.1-->[§52.1](#sec-52-1)<!--/ref-->より$\\mathbb{Q}$-基底$(1, \\alpha, \\dots, \\alpha^{d-1})$（$d = \\deg m_\\alpha$）をもち、$K$は$F$上有限次元ゆえ$F$-基底$(w_1, \\dots, w_r)$（$r := \\dim_F K \\ge 1$）をとれる。任意の$x \\in K$は$F$-基底で一意に表され、その各係数も$F$の$\\mathbb{Q}$-基底で一意に展開されるから、$x = \\sum_{j=1}^r \\sum_{i=0}^{d-1} a_{ij}(\\alpha^i w_j)$（$a_{ij} \\in \\mathbb{Q}$）の展開も一意である。よって積の族$\\{\\alpha^i w_j : 0 \\le i \\le d - 1,\\ 1 \\le j \\le r\\}$は$K$の$\\mathbb{Q}$-基底をなし、$n = dr$すなわち$d \\mid n$を得る。

この基底を$j = 1, \\dots, r$ごとのブロック$(w_j, \\alpha w_j, \\dots, \\alpha^{d-1} w_j)$の順に並べる。$\\alpha(\\alpha^i w_j) = \\alpha^{i+1} w_j$（$0 \\le i < d - 1$）および$\\alpha(\\alpha^{d-1} w_j) = -\\bigl(\\sum_{i=0}^{d-1} c_i \\alpha^i\\bigr)w_j$より、$d \\times d$同伴行列$C(m_\\alpha)$を$d = 1$のときは$1 \\times 1$行列$(-c_0)$、$d \\ge 2$のときは

$$
C(m_\\alpha) := \\begin{pmatrix}
0 & 0 & \\cdots & 0 & -c_0 \\\\
1 & 0 & \\cdots & 0 & -c_1 \\\\
0 & 1 & \\cdots & 0 & \\vdots \\\\
\\vdots & \\vdots & \\ddots & \\vdots & \\vdots \\\\
0 & 0 & \\cdots & 1 & -c_{d-1}
\\end{pmatrix}
$$

と定めれば、$M_\\alpha$はいずれの場合も$C(m_\\alpha)$を対角線上に$r$個並べたブロック対角行列になる。

対角和から$\\operatorname{Tr}(\\alpha) = -r c_{d-1}$を得る。また$C(m_\\alpha)$の第$1$行に関する余因子展開（$d \\ge 2$では第$(1, d)$成分$-c_0$の小行列式$\\det I_{d-1} = 1$に符号$(-1)^{1+d}$が付く）より$\\det C(m_\\alpha) = (-1)^d c_0$ゆえ、

$$
\\mathrm{N}(\\alpha) = \\bigl((-1)^d c_0\\bigr)^r = (-1)^{dr} c_0^r = (-1)^n c_0^r
$$

となる。とくに$\\alpha \\in \\mathcal{O}_K$なら<!--ref:number-fields#lem-52-1|補題 {n}.1-->[補題 52.1](#lem-52-1)<!--/ref--> (3)より$m_\\alpha \\in \\mathbb{Z}[X]$ゆえ$c_{d-1}, c_0 \\in \\mathbb{Z}$、従って$\\operatorname{Tr}(\\alpha), \\mathrm{N}(\\alpha) \\in \\mathbb{Z}$である。

単元判定について、$\\alpha \\in \\mathcal{O}_K^\\times$なら$\\alpha\\beta = 1$なる$\\beta \\in \\mathcal{O}_K$に対し$\\mathrm{N}(\\alpha)\\mathrm{N}(\\beta) = 1$（ともに整数）から$\\mathrm{N}(\\alpha) = \\pm 1$を得る。逆に$\\alpha \\in \\mathcal{O}_K$で$\\mathrm{N}(\\alpha) = \\pm 1$なら$c_0^r = \\pm 1$かつ$c_0 \\in \\mathbb{Z}$ゆえ$c_0 = \\pm 1$。$m_\\alpha(X) = X g(X) + c_0$（$g \\in \\mathbb{Z}[X]$；$d = 1$では$g = 1$）とおくと$m_\\alpha(\\alpha) = 0$から

$$
\\alpha\\bigl(-c_0\\,g(\\alpha)\\bigr) = c_0^2 = 1
$$

となり、$-c_0 g(\\alpha) \\in \\mathcal{O}_K$ゆえ$\\alpha \\in \\mathcal{O}_K^\\times$である。

**(2)**
任意の$x \\in K \\setminus \\{0\\}$に$y := x^{-1} \\in K$をとると、標数$0$より$B(x, x^{-1}) = \\operatorname{Tr}(1) = n \\ne 0$となるため、双線形形式$B$は非退化である<!--mn:mn-52-3-->。

::: margin mn-52-3 | 簡潔な非退化性証明 | 双線形形式$B$は非退化である
標数$p > 0$の体拡大では$p \\mid n$のとき$\\operatorname{Tr}(1) = n \\cdot 1 = 0$となるため、$y = x^{-1}$をとる同じ方法は使えません。標数$0$の代数体では$n \\ne 0$から直ちに非退化性が従います。
:::

$\\mathbb{Q}$-基底$(v_1, \\dots, v_n)$に対する行列$T_v := \\bigl(\\operatorname{Tr}(v_i v_j)\\bigr)$が$T_v \\mathbf{c} = \\mathbf{0}$（$\\mathbf{c} = {}^t(c_1, \\dots, c_n) \\in \\mathbb{Q}^n$）を満たせば、$x := \\sum_{j=1}^n c_j v_j$は全$i$で$\\operatorname{Tr}(v_i x) = 0$、線形性より全$y \\in K$で$\\operatorname{Tr}(yx) = 0$となる。非退化性から$x = 0$、基底の独立性から$\\mathbf{c} = \\mathbf{0}$ゆえ$T_v$は正則（$\\operatorname{disc}(v_1, \\dots, v_n) = \\det T_v \\ne 0$）である。さらに$w_j = \\sum_{i=1}^n p_{ij} v_i$では

$$
\\begin{aligned}
(T_w)_{kl} = \\operatorname{Tr}(w_k w_l)
&= \\sum_{i, j} p_{ik} \\operatorname{Tr}(v_i v_j) p_{jl} \\\\
&= ({}^t P T_v P)_{kl}
\\end{aligned}
$$

すなわち$T_w = {}^t P T_v P$ゆえ、$\\det T_w = (\\det P)^2 \\det T_v$を得る。

**(3)**
ここでの難所は、$\\mathcal{O}_K$の中に無限に細かい分母が入り込んで有限生成でなくなる恐れを封じることである。まず$K$の$\\mathbb{Q}$-基底をとり<!--ref:number-fields#lem-52-1|補題 {n}.1-->[補題 52.1](#lem-52-1)<!--/ref--> (2)で分母を払えば、$\\mathcal{O}_K$に属する$\\mathbb{Q}$-基底$e_1, \\dots, e_n \\in \\mathcal{O}_K$を得る。$L := \\bigoplus_{j=1}^n \\mathbb{Z}e_j \\subseteq \\mathcal{O}_K$とおき、逆向きから$\\mathcal{O}_K$を挟み込むためにトレースの双対基底を使う。

(2)より正則な$T_e$の逆行列$U = (u_{kj}) := T_e^{-1} \\in M_n(\\mathbb{Q})$で双対基底$e_j^* := \\sum_{k=1}^n u_{kj} e_k \\in K$を定めると、$\\operatorname{Tr}(e_i e_j^*) = (T_e U)_{ij} = \\delta_{ij}$を満たす。任意の$\\alpha \\in \\mathcal{O}_K$を$\\alpha = \\sum_{j=1}^n a_j e_j^*$（$a_j \\in \\mathbb{Q}$）と展開すれば、$e_i \\alpha \\in \\mathcal{O}_K$と(1)より

$$
a_i = \\sum_{j=1}^n a_j \\operatorname{Tr}(e_i e_j^*) = \\operatorname{Tr}(e_i \\alpha) \\in \\mathbb{Z}
$$

となり、$L \\subseteq \\mathcal{O}_K \\subseteq L^* := \\bigoplus_{j=1}^n \\mathbb{Z}e_j^*$で挟まれる。

ここで「階数$m$の自由アーベル群$F_m = \\bigoplus_{j=1}^m \\mathbb{Z}f_j$の任意の部分群$H \\subseteq F_m$は階数$k \\le m$の自由アーベル群である」ことを$m$の帰納法で示す。$m = 0$は$H = \\{0\\}$（階数$0$）で自明。$m \\ge 1$とし第$m$座標射影$\\pi_m\\colon F_m \\to \\mathbb{Z}$をとると、$\\pi_m(H) = \\{0\\}$なら$H \\subseteq \\ker\\pi_m = \\bigoplus_{j=1}^{m-1} \\mathbb{Z}f_j$に帰納法の仮定が使える。$\\pi_m(H) \\ne \\{0\\}$なら、符号反転により正元を含む部分群$\\pi_m(H) \\subseteq \\mathbb{Z}$はその最小正元$d \\in \\mathbb{N}$で割った余りが$0$に限られるため$\\pi_m(H) = d\\mathbb{Z}$となる。そこで$\\pi_m(h_0) = d$なる$h_0 \\in H$をとれば、任意の$h \\in H$で$\\pi_m(h) = qd$（$q \\in \\mathbb{Z}$）として$h - qh_0 \\in H \\cap \\ker\\pi_m$と一意に書け、$H = (H \\cap \\ker\\pi_m) \\oplus \\mathbb{Z}h_0$から$H \\cap \\ker\\pi_m$の階数$k' \\le m - 1$の基底に$h_0$を加えて階数$k' + 1 \\le m$の基底を得る。

$H = \\mathcal{O}_K \\subseteq L^* \\cong \\mathbb{Z}^n$に適用すると$\\mathcal{O}_K = \\bigoplus_{j=1}^k \\mathbb{Z}\\omega_j$（$k \\le n$）となるが、$k < n$なら$L$の$\\mathbb{Q}$-線形独立な$n$元が$k$個の$\\omega_j$で表されて矛盾する。よって$k = n$となり整基底$(\\omega_1, \\dots, \\omega_n)$が存在する。

$2$つの整基底$(\\omega_j)$と$(\\omega_j')$は$\\omega_j' = \\sum_{i=1}^n p_{ij}\\omega_i$なる$P \\in M_n(\\mathbb{Z})$と逆変換$Q \\in M_n(\\mathbb{Z})$（$PQ = I_n$）で結ばれ、$\\det P = \\pm 1$ゆえ(2)より$\\operatorname{disc}(\\omega_1', \\dots, \\omega_n') = \\operatorname{disc}(\\omega_1, \\dots, \\omega_n)$となる。また$\\omega_i\\omega_j \\in \\mathcal{O}_K$と(1)より$\\operatorname{Tr}(\\omega_i\\omega_j) \\in \\mathbb{Z}$、かつ$(\\omega_1, \\dots, \\omega_n)$は$L$を含む$\\mathcal{O}_K$を生成して$K$を$\\mathbb{Q}$上張る$n$元の$\\mathbb{Q}$-基底ゆえ、(2)より$d_K \\in \\mathbb{Z} \\setminus \\{0\\}$を得る。$\\blacksquare$

$K$の$\\mathbb{Q}$-基底をなす$v_1, \\dots, v_n \\in \\mathcal{O}_K$を整基底$(\\omega_1, \\dots, \\omega_n)$で$v_i = \\sum_{j=1}^n p_{ji}\\omega_j$（$P = (p_{ji}) \\in M_n(\\mathbb{Z})$）と表すと、$\\operatorname{disc}(v_1, \\dots, v_n) = (\\det P)^2 d_K$は$(v_1, \\dots, v_n)$が整基底か否かの判定を与える。この判別式が無平方なら$\\det P = \\pm 1$に限られ、余因子行列より$P^{-1} \\in M_n(\\mathbb{Z})$となるから$(v_1, \\dots, v_n)$は整基底である。一方、平方因子を含むときは真の部分群にとどまる余地があり、次節の$2$次体のように半整数係数の元の有無を直接調べる。さらに体判別式$d_K$は整基底の判定にとどまらず、後の<!--ch:prime-splitting-quadratic-->[第54章](./ch54-prime-splitting-and-quadratic-laws.md)<!--/ch-->・<!--ch:dedekind-hecke-->[第56章](./ch56-dedekind-zeta-and-hecke-l-functions.md)<!--/ch-->で分岐素数と二次指標の導手を決め、第XIII部（<!--ch:admissible-data-scales-->[第69章](./ch69-admissible-data-and-scale-parameters.md)<!--/ch-->）では許容データのサイズ評価にも使われる。

---

<a id="sec-52-3"></a>
## §52.3 2次体の整数環と基本判別式

::: prereq
### ユークリッドの補題と無平方整数 | <!--ref:arithmetic-abel#lem-2-1|第{n}章 §{n}.1 補題 {n}.1-->[第2章 §2.1 補題 2.1](./ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref-->・<!--ref:arithmetic-abel#def-2-2|§{n}.2 定義 {n}.2-->[§2.2 定義 2.2](./ch02-arithmetic-and-abel-summation.md#def-2-2)<!--/ref-->
素数に関するユークリッドの補題と、$1$より大きい平方数で割り切れない無平方整数の定義。

### 原始実奇指標$\\chi_{-d}$ | <!--ref:gauss-sums-functional-eq#cor-48-1|第{n}章 系 {n}.1-->[第48章 系 48.1](./ch48-gauss-sums-and-functional-equation.md#cor-48-1)<!--/ref-->
素数$d \\equiv 7 \\pmod 8$に付随する原始実奇指標$\\chi_{-d}$。

### 多項式の既約性と最小多項式の整性 | <!--ref:polynomial-rings#lem-32-2|第{n}章 §{n}.3 補題 {n}.2-->[第32章 §32.3 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref-->・<!--ref:number-fields#lem-52-1|§{n}.1 補題 {n}.1-->[§52.1 補題 52.1](#lem-52-1)<!--/ref-->
多項式の既約性判定、$\\mathcal{O}_K \\cap \\mathbb{Q} = \\mathbb{Z}$、および$\\alpha \\in \\mathcal{O}_K \\iff m_\\alpha(X) \\in \\mathbb{Z}[X]$。

### トレース・ノルムと整基底・判別式 | <!--ref:number-fields#def-52-2|§{n}.2 定義 {n}.2-->[§52.2 定義 52.2](#def-52-2)<!--/ref-->・<!--ref:number-fields#prop-52-1|命題 {n}.1-->[命題 52.1](#prop-52-1)<!--/ref-->
トレース・ノルムの整数値性と、整基底および体の判別式$d_K$。
:::

拡大次数$[K : \\mathbb{Q}] = 2$の**$2$次体**では、整基底と判別式$d_K$をすべて具体的に決定できる。以下、非零整数$D \\in \\mathbb{Z} \\setminus \\{0\\}$が**無平方**であるとは、$\\lvert D\\rvert$が無平方であること（どの素数$p$についても$p^2 \\nmid D$；$D = -1$を含む）をいう。

任意の$2$次体$K$から$\\alpha \\in K \\setminus \\mathbb{Q}$をとると、<!--ref:number-fields#prop-52-1|命題 {n}.1-->[命題 52.1](#prop-52-1)<!--/ref--> (1)より$\\deg m_\\alpha \\mid 2$かつ$\\deg m_\\alpha > 1$ゆえ$\\deg m_\\alpha = 2$で$K = \\mathbb{Q}(\\alpha)$となる。$m_\\alpha(X) = X^2 + bX + c \\in \\mathbb{Q}[X]$の平方完成$(\\alpha + b/2)^2 = (b^2 - 4c)/4$を既約分数$u/v$（$v \\in \\mathbb{N}$）と表すと、$\\alpha \\notin \\mathbb{Q}$より$\\alpha + b/2 \\ne 0$ゆえ$u \\ne 0$である。

非零整数$uv$から最大の正の平方因子$s^2$を括り出して$D := uv/s^2 \\in \\mathbb{Z} \\setminus \\{0\\}$とおけば$D$は無平方整数、$\\gamma := \\frac{v(\\alpha + b/2)}{s} \\in K$は$\\gamma^2 = D$を満たし、$\\gamma \\notin \\mathbb{Q}$より$D \\ne 1$である。$\\mathbb{C}$内で$D > 0$なら$\\sqrt{D} > 0$、$D < 0$なら$\\sqrt{D} := i\\sqrt{\\lvert D\\rvert}$と選べば、$K = \\mathbb{Q}(\\gamma)$は$\\gamma \\mapsto \\sqrt{D}$によって$\\mathbb{Q}(\\sqrt{D})$と同型になる。

たとえば$D = -1$の$\\mathbb{Q}(i)$では$\\frac{1 + i}{2}$の最小多項式が$X^2 - X + \\frac{1}{2}$で$\\mathcal{O}_K$に入らないのに対し、$D = -3$の$\\mathbb{Q}(\\sqrt{-3})$では$\\frac{1 + i\\sqrt{3}}{2}$が$X^2 - X + 1 = 0$を満たし、$D = 5$の$\\mathbb{Q}(\\sqrt{5})$でも$\\frac{1 + \\sqrt{5}}{2}$が$X^2 - X - 1 = 0$を満たして$\\mathcal{O}_K$に入る。この違いは$D \\bmod 4$から生じる（$D$は無平方ゆえ$D \\equiv 1, 2, 3 \\pmod 4$）。この分岐を捉えるため、**基本判別式$\\Delta$**を定義しよう。

<a id="def-52-3"></a>
> **定義 52.3（2次体・実2次体と虚2次体・基本判別式$\\Delta$）**
> $D \\in \\mathbb{Z} \\setminus \\{0, 1\\}$を無平方整数とする。
>
> 1. **2次体の分類**
>    体$K := \\mathbb{Q}(\\sqrt{D}) = \\{r + s\\sqrt{D} : r, s \\in \\mathbb{Q}\\}$を**$2$次体**（quadratic field）といい、$D > 0$のとき**実$2$次体**（real quadratic field）、$D < 0$のとき**虚$2$次体**（imaginary quadratic field）と呼ぶ。
> 2. **基本判別式$\\Delta$**
>    $2$次体$K = \\mathbb{Q}(\\sqrt{D})$の**基本判別式**（fundamental discriminant）$\\Delta \\in \\mathbb{Z}$を
>
>    $$
>    \\Delta := \\begin{cases}
>    D & (D \\equiv 1 \\pmod 4), \\\\
>    4D & (D \\equiv 2, 3 \\pmod 4)
>    \\end{cases}
>    $$
>
>    と定める。

$D \\equiv 2, 3 \\pmod 4$では$\\Delta = 4D$となるため、無平方整数$D$と基本判別式$\\Delta$は別記号で区別する<!--mn:mn-52-4-->。

::: margin mn-52-4 | 基本判別式と無平方数 | 無平方整数$D$と基本判別式$\\Delta$は別記号で区別する
$D = -3$（$\\Delta = -3$）や$D = 5$（$\\Delta = 5$）のように$D \\equiv 1 \\pmod 4$では$\\Delta = D$ですが、$D = -1$（$\\Delta = -4$）、$D = -5$（$\\Delta = -20$）、$D = 2$（$\\Delta = 8$）など$D \\equiv 2, 3 \\pmod 4$では$\\Delta = 4D$となります。<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->の素数$d \\equiv 7 \\pmod 8$では$D = -d \\equiv 1 \\pmod 4$ゆえ$\\Delta = -d$です。
:::

<a id="thm-52-1"></a>
> **定理 52.1（2次体$\\mathbb{Q}(\\sqrt{D})$の整基底と判別式$d_K = \\Delta$の決定）**
> $D \\in \\mathbb{Z} \\setminus \\{0, 1\\}$を無平方整数とし、$K := \\mathbb{Q}(\\sqrt{D})$とおく。
>
> 1. **共役自己同型・トレース・ノルムと整性判定**
>    多項式$X^2 - D \\in \\mathbb{Q}[X]$は既約で$[K : \\mathbb{Q}] = 2$であり、$\\sigma(r + s\\sqrt{D}) := r - s\\sqrt{D}$（$r, s \\in \\mathbb{Q}$）は$\\mathbb{Q}$を固定する$K$の体自己同型である。任意の$\\alpha = r + s\\sqrt{D} \\in K$に対し
>
>    $$
>    \\begin{aligned}
>    \\operatorname{Tr}_{K/\\mathbb{Q}}(\\alpha) &= \\alpha + \\sigma(\\alpha) = 2r, \\\\
>    \\mathrm{N}_{K/\\mathbb{Q}}(\\alpha) &= \\alpha\\,\\sigma(\\alpha) = r^2 - D s^2
>    \\end{aligned}
>    $$
>
>    が成り立ち、$\\alpha \\in \\mathcal{O}_K$の必要十分条件は
>
>    $$
>    2r \\in \\mathbb{Z} \\quad \\text{かつ} \\quad r^2 - D s^2 \\in \\mathbb{Z}
>    $$
>
>    である。
> 2. **整基底と判別式の一致**
>    $D \\bmod 4$に応じて元$\\omega \\in K$を
>
>    $$
>    \\omega := \\begin{cases}
>    \\dfrac{1 + \\sqrt{D}}{2} & (D \\equiv 1 \\pmod 4), \\\\[1.4ex]
>    \\sqrt{D} & (D \\equiv 2, 3 \\pmod 4)
>    \\end{cases}
>    $$
>
>    と定めると、$(1, \\omega)$は$K$の整基底をなす：
>
>    $$
>    \\mathcal{O}_K = \\mathbb{Z}[\\omega] = \\mathbb{Z} \\oplus \\mathbb{Z}\\omega = \\{a + b\\omega : a, b \\in \\mathbb{Z}\\}.
>    $$
>
>    また$K$の判別式$d_K$は基本判別式$\\Delta$に一致する：$d_K = \\Delta$。

**証明.** **(1)**
モニック多項式$X^2 - D \\in \\mathbb{Z}[X]$が有理根$a \\in \\mathbb{Q}$をもてば<!--ref:number-fields#lem-52-1|補題 {n}.1-->[補題 52.1](#lem-52-1)<!--/ref--> (2)より$a \\in \\mathbb{Z}$かつ$D = a^2$となるが、$D \\in \\mathbb{Z} \\setminus \\{0, 1\\}$は無平方ゆえ平方数になり得ない。よって<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)より$X^2 - D$は$\\mathbb{Q}[X]$で既約であり、$(1, \\sqrt{D})$は$K$の$\\mathbb{Q}$-基底をなして$[K : \\mathbb{Q}] = 2$となる。また基底$(1, \\sqrt{D})$上の計算から$\\sigma$が$\\sigma \\circ \\sigma = \\operatorname{id}_K$を満たす体自己同型であることも従う。

$\\alpha = r + s\\sqrt{D}$について$\\alpha \\cdot 1 = r + s\\sqrt{D}$、$\\alpha \\cdot \\sqrt{D} = Ds + r\\sqrt{D}$より、$(1, \\sqrt{D})$に関する左乗法行列は

$$
M_\\alpha = \\begin{pmatrix} r & Ds \\\\ s & r \\end{pmatrix}
$$

となり、$\\operatorname{Tr}(\\alpha) = 2r = \\alpha + \\sigma(\\alpha)$および$\\mathrm{N}(\\alpha) = r^2 - Ds^2 = \\alpha\\,\\sigma(\\alpha)$を得る。$\\alpha \\in \\mathcal{O}_K$なら<!--ref:number-fields#prop-52-1|命題 {n}.1-->[命題 52.1](#prop-52-1)<!--/ref--> (1)より$2r, r^2 - Ds^2 \\in \\mathbb{Z}$である。逆に$2r \\in \\mathbb{Z}$かつ$r^2 - Ds^2 \\in \\mathbb{Z}$なら$\\alpha$はモニック多項式

$$
(X - \\alpha)\\bigl(X - \\sigma(\\alpha)\\bigr) = X^2 - 2r X + (r^2 - Ds^2) \\in \\mathbb{Z}[X]
$$

の根ゆえ$\\alpha \\in \\mathcal{O}_K$である（$3$次以上の体ではトレースとノルムの整性だけでは$\\mathcal{O}_K$に入るとは限らない；反例は<!--ex:number-fields#exr-52-1|問題 {n}.1-->[問題 52.1](../exercises/ex52.md#exr-52-1)<!--/ex--> (2)で扱う）。

**(2)**
どちらの場合も$\\sqrt{D} \\notin \\mathbb{Q}$より$(1, \\omega)$は$\\mathbb{Q}$上一次独立で$\\mathbb{Z} + \\mathbb{Z}\\omega = \\mathbb{Z} \\oplus \\mathbb{Z}\\omega$をなす。また$D \\equiv 2, 3 \\pmod 4$なら$\\omega^2 - D = 0$、$D \\equiv 1 \\pmod 4$なら$\\omega^2 - \\omega - \\frac{D - 1}{4} = 0$（$D \\equiv 1 \\pmod 4$より定数項は整数）を満たすから$\\omega \\in \\mathcal{O}_K$であり、環閉性より$\\mathbb{Z}[\\omega] = \\mathbb{Z} \\oplus \\mathbb{Z}\\omega \\subseteq \\mathcal{O}_K$が成り立つ。

逆に$\\alpha = r + s\\sqrt{D} \\in \\mathcal{O}_K$をとると、(1)より$u := 2r \\in \\mathbb{Z}$かつ$m := r^2 - Ds^2 \\in \\mathbb{Z}$、すなわち$D(2s)^2 = u^2 - 4m \\in \\mathbb{Z}$である。有理数$2s$を既約分数$v/w$（$v \\in \\mathbb{Z},\\ w \\in \\mathbb{N},\\ \\gcd(v, w) = 1$）と書くと$D v^2 = (u^2 - 4m)w^2$となる。もし$w > 1$なら素因数$p \\mid w$に対し$p^2 \\mid D v^2$かつ$p \\nmid v$ゆえ<!--ref:arithmetic-abel#lem-2-1|第{n}章 補題 {n}.1-->[第2章 補題 2.1](./ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref--> (2)から$p^2 \\mid D$となり無平方性に反する。よって$w = 1$、すなわち$v := 2s \\in \\mathbb{Z}$であり、

$$
u^2 - D v^2 = 4m \\equiv 0 \\pmod 4
$$

が従う。整数の平方は法$4$で$0$または$1$のみをとるため、$D \\bmod 4$で分ける。

- **$D \\equiv 2, 3 \\pmod 4$の場合**
  $v$が奇数なら$u^2 \\equiv D \\equiv 2 \\text{ または } 3 \\pmod 4$となり矛盾するから$v$は偶数であり、$u^2 = Dv^2 + 4m \\equiv 0 \\pmod 4$より$u$も偶数になる。よって$a := u/2 \\in \\mathbb{Z},\\ b := v/2 \\in \\mathbb{Z}$とおけて$\\alpha = a + b\\omega \\in \\mathbb{Z} \\oplus \\mathbb{Z}\\omega$となる。このとき$\\operatorname{Tr}(1) = 2$、$\\operatorname{Tr}(\\omega) = 0$、$\\operatorname{Tr}(\\omega^2) = \\operatorname{Tr}(D) = 2D$より

  $$
  d_K = \\operatorname{disc}(1, \\sqrt{D}) = \\det\\begin{pmatrix} 2 & 0 \\\\ 0 & 2D \\end{pmatrix} = 4D = \\Delta
  $$

  を得る。
- **$D \\equiv 1 \\pmod 4$の場合**
  $u^2 \\equiv v^2 \\pmod 4$より$u$と$v$の偶奇は一致する（$u \\equiv v \\pmod 2$）。そこで$a := \\frac{u - v}{2} \\in \\mathbb{Z},\\ b := v \\in \\mathbb{Z}$とおけば

  $$
  \\alpha = \\frac{u + v\\sqrt{D}}{2} = a + b\\omega \\in \\mathbb{Z} \\oplus \\mathbb{Z}\\omega
  $$

  と表せる。また$\\omega^2 = \\omega + \\frac{D - 1}{4}$より$\\operatorname{Tr}(\\omega) = 1$、$\\operatorname{Tr}(\\omega^2) = \\frac{1 + D}{2}$であるから、

  $$
  d_K = \\operatorname{disc}(1, \\omega) = \\det\\begin{pmatrix} 2 & 1 \\\\ 1 & \\frac{1 + D}{2} \\end{pmatrix} = D = \\Delta
  $$

  が成り立つ。$\\blacksquare$

実$2$次体（$D > 0$）と虚$2$次体（$D < 0$）では、$\\mathcal{O}_K$の幾何学的な姿と単元群が大きく異なる。実$2$次体では、$D = 2$の$\\varepsilon_1 := 1 + \\sqrt{2} > 1$（$\\mathrm{N}(\\varepsilon_1) = -1$）や$D = 5$の$\\varepsilon_2 := \\frac{1 + \\sqrt{5}}{2} > 1$（$\\mathrm{N}(\\varepsilon_2) = -1$）のべき乗$\\{\\varepsilon_j^k : k \\in \\mathbb{Z}\\}$が無限個の単元を与える（<!--ex:number-fields#exr-52-2|問題 {n}.2-->[問題 52.2](../exercises/ex52.md#exr-52-2)<!--/ex--> (2)）。これに対して虚$2$次体では、共役$\\sigma(\\alpha)$が複素共役$\\overline{\\alpha}$に一致するため

$$
\\mathrm{N}_{K/\\mathbb{Q}}(\\alpha) = \\alpha\\overline{\\alpha} = \\lvert\\alpha\\rvert^2 \\ge 0
$$

となり、$\\operatorname{Im}(1) = 0$と$\\operatorname{Im}(\\omega) > 0$より$\\mathcal{O}_K = \\mathbb{Z} \\oplus \\mathbb{Z}\\omega$は$\\mathbb{C}$内で離散的な$2$次元格子を形作る（単元$\\lvert\\alpha\\rvert^2 = 1$は有限個に限られる；<!--ex:number-fields#exr-52-2|問題 {n}.2-->[問題 52.2](../exercises/ex52.md#exr-52-2)<!--/ex--> (1)）。以下の静止図で$D = -1, -3, -5$の格子を比較しよう。

<a id="fig-52-01"></a>
::: figure fig-52-01 静止図 52.1：虚2次体の整数環を格子で見る
虚$2$次体$D = -1, -3, -5$の整数環$\\mathcal{O}_K = \\mathbb{Z} \\oplus \\mathbb{Z}\\omega$を複素平面の同一縮尺で並べた比較である。$D = -1, -5$の長方形格子に対して$D = -3$では実部が整数の行と半整数の行が交互に$\\frac{1}{2}$ずつずれて並ぶこと、また$D = -5$ではノルム$2, 3$の円周上に格子点が見当たらずノルム$6$の円周上に$\\pm 1 \\pm i\\sqrt{5}$（複号任意）が乗ることを見て取れる。
:::

<!--ref:number-fields#thm-52-1|定理 {n}.1-->[定理 52.1](#thm-52-1)<!--/ref-->を冒頭の問いへ返そう。<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->の素数$d \\equiv 7 \\pmod 8$が定める虚$2$次体$K = \\mathbb{Q}(\\sqrt{-d})$では$D = -d \\equiv 1 \\pmod 4$ゆえ、$1, \\sqrt{-d}$に関する係数が半整数となる代数的整数$\\omega = \\frac{1 + \\sqrt{-d}}{2}$が整数環$\\mathcal{O}_K = \\mathbb{Z}[\\omega]$に含まれ（たとえば$d = 7$で$2 = \\omega\\overline{\\omega}$）、判別式$d_K = \\Delta = -d$の絶対値$\\lvert d_K\\rvert = \\lvert\\Delta\\rvert$が指標$\\chi_{-d}$の法$d$と正確に一致する。ところが同じ<!--ref:number-fields#fig-52-01|静止図 {n}.1-->[静止図 52.1](#fig-52-01)<!--/ref-->の$D = -5 \\equiv 3 \\pmod 4$（$K = \\mathbb{Q}(\\sqrt{-5}),\\ \\Delta = -20$）では、$\\mathcal{O}_K = \\mathbb{Z}[\\sqrt{-5}]$に半整数係数の元は加わらず$(1, \\sqrt{-5})$がすでに整基底をなしているにもかかわらず、ノルム$2, 3$の元が存在せずノルム$6$の元$\\pm 1 \\pm \\sqrt{-5}$によって$6 = 2 \\cdot 3 = (1 + \\sqrt{-5})(1 - \\sqrt{-5})$という$2$通りの分解が起きる。元の分解が一意でない世界で、どうやって素因数分解の一意性とオイラー積を取り戻すのか——この問いが次章<!--ch:prime-ideal-factorization-->[第53章](./ch53-ideals-and-prime-ideal-factorization.md)<!--/ch-->の主題である。

---

<a id="sec-52-4"></a>
## §52.4 演習問題

---

<a id="col-52-01"></a>
::: info 章末余白コラム：フィボナッチ数のカッシーニの恒等式と黄金比$\\frac{1 + \\sqrt{5}}{2}$の乗法行列
$F_0 := 0,\\ F_1 := 1,\\ F_{k+1} := F_k + F_{k-1}$で定まるフィボナッチ数列$0, 1, 1, 2, 3, 5, 8, \\dots$は足し算だけで作られるのに、前後の項の積と中央の二乗を並べて計算すると$k = 2, 3, 4, 5$で

$$
\\begin{aligned}
2 \\cdot 1 - 1^2 &= 1 = (-1)^2, \\\\
3 \\cdot 1 - 2^2 &= -1 = (-1)^3, \\\\
5 \\cdot 2 - 3^2 &= 1 = (-1)^4, \\\\
8 \\cdot 3 - 5^2 &= -1 = (-1)^5
\\end{aligned}
$$

のように、いつでも$F_{k+1}F_{k-1} - F_k^2 = (-1)^k$という**カッシーニの恒等式**（Cassini's identity）が成り立つ。この等式は、実$2$次体$K = \\mathbb{Q}(\\sqrt{5})$（$D = 5 \\equiv 1 \\pmod 4$）に属する**黄金比**（golden ratio）$\\omega := \\frac{1 + \\sqrt{5}}{2}$の左乗法表現行列（<!--ref:number-fields#def-52-2|定義 {n}.2-->[定義 52.2](#def-52-2)<!--/ref-->）からただ$1$行で説明できる。

<!--ref:number-fields#thm-52-1|定理 {n}.1-->[定理 52.1](#thm-52-1)<!--/ref--> (2)より$\\mathcal{O}_K$の整基底は$(1, \\omega)$であり、$\\omega^2 = 1 + \\omega$（$\\omega \\cdot 1 = \\omega,\\ \\omega \\cdot \\omega = 1 + \\omega$）から左乗法写像$L_\\omega$の表現行列は

$$
M_\\omega = \\begin{pmatrix} 0 & 1 \\\\ 1 & 1 \\end{pmatrix}
$$

となる。$k \\ge 1$についての帰納法で$\\omega^k = F_{k-1} + F_k\\omega$（$\\omega^{k+1} = F_{k-1}\\omega + F_k(1 + \\omega) = F_k + F_{k+1}\\omega$）が従うため、写像の合成$L_{\\omega^k} = L_\\omega^k$から表現行列は

$$
M_{\\omega^k} = M_\\omega^k = \\begin{pmatrix} F_{k-1} & F_k \\\\ F_k & F_{k+1} \\end{pmatrix}
$$

となる。ここで<!--ref:number-fields#prop-52-1|命題 {n}.1-->[命題 52.1](#prop-52-1)<!--/ref--> (1)のノルムの乗法性$\\mathrm{N}_{K/\\mathbb{Q}}(\\omega^k) = \\mathrm{N}_{K/\\mathbb{Q}}(\\omega)^k$を行列式で読めば、$\\det M_\\omega = -1$より直ちに

$$
F_{k-1}F_{k+1} - F_k^2 = \\det(M_\\omega^k) = (\\det M_\\omega)^k = (-1)^k
$$

が得られる（さらに$\\omega^k$が部分環$\\mathbb{Z}[\\sqrt{5}]$に入るかどうかを$\\omega^k = \\frac{(2F_{k-1} + F_k) + F_k\\sqrt{5}}{2}$で確かめると、$F_k \\bmod 2$は$0, 1, 1$を周期$3$で繰り返すため、ちょうど$F_k$が偶数になる$3$の倍数$k = 3, 6, 9, \\dots$でのみ$\\mathbb{Z}[\\sqrt{5}]$に戻る；実際$\\omega^1, \\omega^2 \\notin \\mathbb{Z}[\\sqrt{5}]$に対し$\\omega^3 = 2 + \\sqrt{5} \\in \\mathbb{Z}[\\sqrt{5}]$である）。
:::
`,G=`# 第<!--chnum:number-fields-->52<!--/chnum-->章 演習問題

<a id="exr-52-1"></a>
### 問題 52.1（計算・証明｜★★☆）
$3$次代数体$K := \\mathbb{Q}(\\theta)$（$\\theta := \\sqrt[3]{2} \\in \\mathbb{R}$）を舞台に、トレース・ノルム・判別式の計算と、$3$次以上の体における代数的整数の判定上の注意を確かめよう。

1. 多項式$P(X) := X^3 - 2 \\in \\mathbb{Q}[X]$が有理数体$\\mathbb{Q}$上で既約であること（したがって$[K : \\mathbb{Q}] = 3$であり、$(1, \\theta, \\theta^2)$が$K$の$\\mathbb{Q}$-基底をなすこと）を証明せよ。さらに一般の元$\\alpha = a + b\\theta + c\\theta^2 \\in K$（$a, b, c \\in \\mathbb{Q}$）について、基底$(1, \\theta, \\theta^2)$に関する左乗法写像$L_\\alpha$の表現行列$M_\\alpha$、$\\operatorname{Tr}_{K/\\mathbb{Q}}(\\alpha)$、$\\mathrm{N}_{K/\\mathbb{Q}}(\\alpha)$、および判別式$\\operatorname{disc}(1, \\theta, \\theta^2)$を求めよ。
2. 元$\\beta := \\frac{(\\theta + 2)^3}{5} \\in K$を基底$(1, \\theta, \\theta^2)$で表し、$\\operatorname{Tr}_{K/\\mathbb{Q}}(\\beta) \\in \\mathbb{Z}$かつ$\\mathrm{N}_{K/\\mathbb{Q}}(\\beta) \\in \\mathbb{Z}$が成り立つことを確かめよ。さらに$\\beta$の$\\mathbb{Q}$上の最小多項式$m_\\beta(X)$を求め、<!--ref:number-fields#lem-52-1|第{n}章 §{n}.1 補題 {n}.1-->[第52章 §52.1 補題 52.1](../chapters/ch52-number-fields-and-inert-primes.md#lem-52-1)<!--/ref--> (3)から$\\beta \\notin \\mathcal{O}_K$であることを示し、<!--ref:number-fields#thm-52-1|§{n}.3 定理 {n}.1-->[§52.3 定理 52.1](../chapters/ch52-number-fields-and-inert-primes.md#thm-52-1)<!--/ref--> (1)の$2$次体の判定法との違いを説明せよ。

::: details ヒント
1. $P(X)$が$\\mathbb{Q}$内に有理根$u/v$（$\\gcd(u, v) = 1$）を持てば$u^3 = 2v^3$となり、素数$2$の指数$\\nu_2$を$3$で割った余りの比較から矛盾が出ます。
2. $\\theta^3 = 2$を使って$\\beta = a + b\\theta + c\\theta^2$と展開したのち、$\\det(X I_3 - M_\\beta)$と<!--ref:number-fields#prop-52-1|§{n}.2 命題 {n}.1-->[§52.2 命題 52.1](../chapters/ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref--> (1)の次数整除性から最小多項式$m_\\beta(X)$を決定します。
:::

::: details 解答
1. $P(X) = X^3 - 2$が$\\mathbb{Q}$内に根$r = u/v$（$u \\in \\mathbb{Z},\\ v \\in \\mathbb{N},\\ \\gcd(u, v) = 1$）を持つと仮定すると、$u^3 = 2v^3$が成り立つ。$u \\ne 0$より素数$2$に関する素因数分解の指数を<!--ref:arithmetic-abel#thm-2-1|第{n}章 §{n}.1 定理 {n}.1-->[第2章 §2.1 定理 2.1](../chapters/ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->で比較すると、左辺の$2$の指数$3\\nu_2(u)$は$3$の倍数である一方、右辺の指数$1 + 3\\nu_2(v)$は$3$で割った余りが$1$となり矛盾する。したがって$P(X)$は$\\mathbb{Q}$に根を持たず、$\\deg P = 3$なので<!--ref:polynomial-rings#lem-32-2|第{n}章 §{n}.3 補題 {n}.2-->[第32章 §32.3 補題 32.2](../chapters/ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)より$P(X)$は$\\mathbb{Q}[X]$で既約である。よって<!--ref:polynomial-rings#thm-32-1|第{n}章 §{n}.4 定理 {n}.1-->[第32章 §32.4 定理 32.1](../chapters/ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (1)により$K = \\mathbb{Q}(\\theta) \\cong \\mathbb{Q}[X]/(X^3 - 2)$は拡大次数$[K : \\mathbb{Q}] = 3$の代数体であり、$(1, \\theta, \\theta^2)$がその$\\mathbb{Q}$-基底をなす。

   次に$\\alpha = a + b\\theta + c\\theta^2$について、$\\theta^3 = 2$および$\\theta^4 = 2\\theta$を用いて基底の各元との積を計算する：

   $$
   \\begin{aligned}
   \\alpha \\cdot 1 &= a + b\\theta + c\\theta^2, \\\\
   \\alpha \\cdot \\theta &= 2c + a\\theta + b\\theta^2, \\\\
   \\alpha \\cdot \\theta^2 &= 2b + 2c\\theta + a\\theta^2.
   \\end{aligned}
   $$

   したがって基底$(1, \\theta, \\theta^2)$に関する表現行列は

   $$
   M_\\alpha = \\begin{pmatrix}
   a & 2c & 2b \\\\
   b & a & 2c \\\\
   c & b & a
   \\end{pmatrix}
   $$

   である。<!--ref:number-fields#def-52-2|第{n}章 §{n}.2 定義 {n}.2-->[第52章 §52.2 定義 52.2](../chapters/ch52-number-fields-and-inert-primes.md#def-52-2)<!--/ref-->よりトレースとノルムは次のように求まる：

   $$
   \\begin{aligned}
   \\operatorname{Tr}_{K/\\mathbb{Q}}(\\alpha) &= \\operatorname{tr}(M_\\alpha) = 3a, \\\\
   \\mathrm{N}_{K/\\mathbb{Q}}(\\alpha) &= \\det(M_\\alpha) \\\\
   &= a(a^2 - 2bc) - 2c(ab - 2c^2) + 2b(b^2 - ac) \\\\
   &= a^3 + 2b^3 + 4c^3 - 6abc.
   \\end{aligned}
   $$

   とくに$\\operatorname{Tr}(1) = 3$、$\\operatorname{Tr}(\\theta) = \\operatorname{Tr}(\\theta^2) = 0$、$\\operatorname{Tr}(\\theta^3) = \\operatorname{Tr}(2) = 6$、$\\operatorname{Tr}(\\theta^4) = \\operatorname{Tr}(2\\theta) = 0$であるから、判別式は

   $$
   \\operatorname{disc}(1, \\theta, \\theta^2)
   = \\det\\begin{pmatrix}
   3 & 0 & 0 \\\\
   0 & 0 & 6 \\\\
   0 & 6 & 0
   \\end{pmatrix}
   = 3(0 - 36) = -108
   $$

   となる。

2. $(\\theta + 2)^3 = \\theta^3 + 6\\theta^2 + 12\\theta + 8 = 10 + 12\\theta + 6\\theta^2$であるから、$5$で割って

   $$
   \\beta = 2 + \\frac{12}{5}\\theta + \\frac{6}{5}\\theta^2
   $$

   を得る（$a = 2,\\ b = \\frac{12}{5},\\ c = \\frac{6}{5}$）。(1)の公式に代入すると、

   $$
   \\begin{aligned}
   \\operatorname{Tr}_{K/\\mathbb{Q}}(\\beta) &= 3 \\cdot 2 = 6 \\in \\mathbb{Z}, \\\\
   \\mathrm{N}_{K/\\mathbb{Q}}(\\beta) &= 2^3 + 2\\left(\\frac{12}{5}\\right)^3 + 4\\left(\\frac{6}{5}\\right)^3 - 6 \\cdot 2 \\cdot \\frac{12}{5} \\cdot \\frac{6}{5} \\\\
   &= 8 + \\frac{3456 + 864 - 4320}{125} = 8 \\in \\mathbb{Z}
   \\end{aligned}
   $$

   となる（ノルムは$\\mathrm{N}(\\theta + 2) = 2^3 + 2 = 10$と$\\mathrm{N}(5) = 5^3 = 125$から$\\frac{10^3}{125} = 8$と計算することもできる）。

   続いて$M_\\beta$の特性多項式$\\det(X I_3 - M_\\beta)$を計算しよう。一般の$M_\\alpha$について$(X - a)^3 - 6bc(X - a) - (2b^3 + 4c^3)$と展開でき（$X$の係数は$3(a^2 - 2bc)$に一致する）、$a = 2,\\ b = \\frac{12}{5},\\ c = \\frac{6}{5}$を代入すると、

   $$
   \\begin{aligned}
   3(a^2 - 2bc) &= 3\\left(4 - 2 \\cdot \\frac{12}{5} \\cdot \\frac{6}{5}\\right) = -\\frac{132}{25}, \\\\
   f_\\beta(X) &:= \\det(X I_3 - M_\\beta) = X^3 - 6X^2 - \\frac{132}{25}X - 8
   \\end{aligned}
   $$

   が得られる。非零行ベクトル$\\mathbf{v} := (1, \\theta, \\theta^2) \\in K^3$に対して表現行列の定義より$\\mathbf{v}M_\\beta = \\beta\\mathbf{v}$、すなわち$\\mathbf{v}(\\beta I_3 - M_\\beta) = \\mathbf{0}$が成り立つから、<!--ref:number-fields#lem-52-1|第{n}章 §{n}.1 補題 {n}.1-->[第52章 §52.1 補題 52.1](../chapters/ch52-number-fields-and-inert-primes.md#lem-52-1)<!--/ref--> (1)と同じ余因子行列の手法により$f_\\beta(\\beta) = \\det(\\beta I_3 - M_\\beta) = 0$が従う。さらに<!--ref:number-fields#prop-52-1|第{n}章 §{n}.2 命題 {n}.1-->[第52章 §52.2 命題 52.1](../chapters/ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref--> (1)より$\\deg m_\\beta$は拡大次数$[K : \\mathbb{Q}] = 3$を割り切る。$b = \\frac{12}{5} \\ne 0$ゆえ$\\beta \\notin \\mathbb{Q}$であって$\\deg m_\\beta > 1$となるため、$\\deg m_\\beta = 3$でなければならない。$f_\\beta$は$m_\\beta$で割り切れる同じ次数$3$のモニック多項式であるから、

   $$
   m_\\beta(X) = X^3 - 6X^2 - \\frac{132}{25}X - 8 \\notin \\mathbb{Z}[X]
   $$

   が確定する。したがって<!--ref:number-fields#lem-52-1|第{n}章 §{n}.1 補題 {n}.1-->[第52章 §52.1 補題 52.1](../chapters/ch52-number-fields-and-inert-primes.md#lem-52-1)<!--/ref--> (3)（$\\alpha \\in \\mathcal{O}_K \\iff m_\\alpha \\in \\mathbb{Z}[X]$）により、$\\beta \\notin \\mathcal{O}_K$である。

   $2$次体（<!--ref:number-fields#thm-52-1|第{n}章 §{n}.3 定理 {n}.1-->[第52章 §52.3 定理 52.1](../chapters/ch52-number-fields-and-inert-primes.md#thm-52-1)<!--/ref--> (1)）では$\\mathbb{Q}$外の元$\\alpha$の最小多項式が$X^2 - \\operatorname{Tr}(\\alpha)X + \\mathrm{N}(\\alpha)$となり、すべての係数がトレースとノルムだけで尽くされるため$\\operatorname{Tr}(\\alpha), \\mathrm{N}(\\alpha) \\in \\mathbb{Z} \\implies \\alpha \\in \\mathcal{O}_K$が成り立った。しかし一般の拡大次数$n \\ge 3$では最小多項式に中間次数の係数（$3$次なら$X$の係数）が現れ得るため、トレースとノルムが整数であっても中間の係数が整数になるとは限らず、同じ判定法が成り立つとは限らない。$\\blacksquare$
:::

---

<a id="exr-52-2"></a>
### 問題 52.2（計算・証明｜★★☆）
すべての虚$2$次体$K = \\mathbb{Q}(\\sqrt{D})$（無平方整数$D < 0$）の単元群$\\mathcal{O}_K^\\times$を分類し、それと対比して実$2$次体では無限個の単元が現れることを$\\mathbb{Q}(\\sqrt{2})$と$\\mathbb{Q}(\\sqrt{5})$の具体例で確かめよう。

1. すべての虚$2$次体（無平方整数$D < 0$）に対して、単元群$\\mathcal{O}_K^\\times$が次のように分類されることを証明せよ：
   - $D = -1$のとき$\\mathcal{O}_K^\\times = \\{1, -1, i, -i\\}$（位数$4$）。
   - $D = -3$のとき$\\mathcal{O}_K^\\times = \\{\\pm 1, \\pm\\omega, \\pm\\omega^2\\}$（$\\omega := \\frac{1 + i\\sqrt{3}}{2}$、位数$6$）。
   - それ以外のすべての無平方な負の整数$D < 0$に対して$\\mathcal{O}_K^\\times = \\{1, -1\\}$（位数$2$）。
2. 実$2$次体$K_1 := \\mathbb{Q}(\\sqrt{2})$の元$\\varepsilon_1 := 1 + \\sqrt{2}$と、実$2$次体$K_2 := \\mathbb{Q}(\\sqrt{5})$の元$\\varepsilon_2 := \\frac{1 + \\sqrt{5}}{2}$がいずれもそれぞれの整数環の単元であることを確かめ、さらに$\\varepsilon_j > 1$（$j = 1, 2$）より$\\{\\varepsilon_j^k : k \\in \\mathbb{Z}\\}$が無限個の相異なる単元を与えることを示せ。あわせて$K_2 = \\mathbb{Q}(\\sqrt{5})$について、部分環$\\mathbb{Z}[\\sqrt{5}] \\subsetneq \\mathcal{O}_{K_2}$の基底変換行列$P$を求め、$\\operatorname{disc}(1, \\sqrt{5}) = (\\det P)^2 d_{K_2}$と加法群指数$[\\mathcal{O}_{K_2} : \\mathbb{Z}[\\sqrt{5}]] = 2$を確かめよ。

::: details ヒント
1. <!--ref:number-fields#prop-52-1|第{n}章 §{n}.2 命題 {n}.1-->[第52章 §52.2 命題 52.1](../chapters/ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref--> (1)と<!--ref:number-fields#thm-52-1|§{n}.3 定理 {n}.1-->[§52.3 定理 52.1](../chapters/ch52-number-fields-and-inert-primes.md#thm-52-1)<!--/ref--> (2)により、$\\alpha \\in \\mathcal{O}_K^\\times$は虚$2$次体では$\\mathrm{N}_{K/\\mathbb{Q}}(\\alpha) = 1$と同値になります。$D \\equiv 2, 3 \\pmod 4$では$a^2 + \\lvert D\\rvert b^2 = 1$、$D \\equiv 1 \\pmod 4$では$(2a + b)^2 + \\lvert D\\rvert b^2 = 4$を解きます。
2. 単元の積は再び単元であり、$\\varepsilon_j > 1$から列$\\{\\varepsilon_j^k\\}_{k \\in \\mathbb{Z}}$は狭義単調増加になります。
:::

::: details 解答
1. $D < 0$は無平方整数とする。<!--ref:number-fields#prop-52-1|第{n}章 §{n}.2 命題 {n}.1-->[第52章 §52.2 命題 52.1](../chapters/ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref--> (1)より、$\\alpha \\in \\mathcal{O}_K$が単元であることと$\\mathrm{N}_{K/\\mathbb{Q}}(\\alpha) = \\pm 1$は同値である。虚$2$次体では$\\mathrm{N}_{K/\\mathbb{Q}}(\\alpha) = \\lvert\\alpha\\rvert^2 \\ge 0$となるため、$\\mathrm{N}_{K/\\mathbb{Q}}(\\alpha) = -1$は起こり得ず、条件は$\\mathrm{N}_{K/\\mathbb{Q}}(\\alpha) = 1$に一致する。<!--ref:number-fields#thm-52-1|第{n}章 §{n}.3 定理 {n}.1-->[第52章 §52.3 定理 52.1](../chapters/ch52-number-fields-and-inert-primes.md#thm-52-1)<!--/ref--> (2)に従って$D \\bmod 4$で分ける。

   - **$D \\equiv 2, 3 \\pmod 4$のとき（$\\mathcal{O}_K = \\mathbb{Z}[\\sqrt{D}]$、とくに$D \\le -1$）**
     $\\alpha = a + b\\sqrt{D}$（$a, b \\in \\mathbb{Z}$）に対し、条件は$a^2 + \\lvert D\\rvert b^2 = 1$となる。
     - $D = -1$のとき：$a^2 + b^2 = 1$の整数解は$(a, b) = (\\pm 1, 0),\\ (0, \\pm 1)$であり、$\\mathcal{O}_K^\\times = \\{1, -1, i, -i\\}$の$4$個を得る。
     - $D \\le -2$のとき：$\\lvert D\\rvert \\ge 2$ゆえ、$b \\ne 0$ならば$a^2 + \\lvert D\\rvert b^2 \\ge 2 > 1$となり解を持たない。よって$b = 0$かつ$a^2 = 1$、すなわち$\\mathcal{O}_K^\\times = \\{1, -1\\}$である。
   - **$D \\equiv 1 \\pmod 4$のとき（$\\mathcal{O}_K = \\mathbb{Z}[\\omega],\\ \\omega = \\frac{1 + \\sqrt{D}}{2}$、とくに$D \\le -3$）**
     $\\alpha = a + b\\omega = \\frac{(2a + b) + b\\sqrt{D}}{2}$（$a, b \\in \\mathbb{Z}$）に対し、ノルムを$4$倍した方程式

     $$
     (2a + b)^2 + \\lvert D\\rvert b^2 = 4
     $$

     の整数解$(a, b) \\in \\mathbb{Z}^2$をすべて求めればよい。
     - $D = -3$のとき：$(2a + b)^2 + 3b^2 = 4$となる。$\\lvert b\\rvert \\ge 2$では$3b^2 \\ge 12 > 4$ゆえ不可能である。$b = 0$なら$(2a)^2 = 4$より$(a, b) = (\\pm 1, 0)$（$\\alpha = \\pm 1$）、$b = 1$なら$(2a + 1)^2 = 1$より$(a, b) = (0, 1),\\ (-1, 1)$（$\\alpha = \\omega,\\ \\omega - 1$）、$b = -1$なら$(2a - 1)^2 = 1$より$(a, b) = (0, -1),\\ (1, -1)$（$\\alpha = -\\omega,\\ 1 - \\omega$）を得る。ここで$\\omega^2 = \\omega - 1$ゆえ$\\omega - 1 = \\omega^2$かつ$1 - \\omega = -\\omega^2$であり、$\\mathcal{O}_K^\\times = \\{1, -1, \\omega, -\\omega, \\omega^2, -\\omega^2\\}$（$\\omega = e^{\\pi i/3}$が生成する位数$6$の巡回群）を得る。
     - $D \\le -7$のとき：$\\lvert D\\rvert \\ge 7$ゆえ、$b \\ne 0$ならば$(2a + b)^2 + \\lvert D\\rvert b^2 \\ge 7 > 4$となり解が存在しない。よって$b = 0$かつ$(2a)^2 = 4$から$(a, b) = (\\pm 1, 0)$、すなわち$\\mathcal{O}_K^\\times = \\{1, -1\\}$が確定する。

2. $K_1 = \\mathbb{Q}(\\sqrt{2})$では$D = 2 \\equiv 2 \\pmod 4$ゆえ$\\mathcal{O}_{K_1} = \\mathbb{Z}[\\sqrt{2}]$であり、$\\varepsilon_1 = 1 + \\sqrt{2} \\in \\mathcal{O}_{K_1}$に対して$\\mathrm{N}_{K_1/\\mathbb{Q}}(\\varepsilon_1) = 1^2 - 2 \\cdot 1^2 = -1$である。同様に$K_2 = \\mathbb{Q}(\\sqrt{5})$では$D = 5 \\equiv 1 \\pmod 4$ゆえ$\\mathcal{O}_{K_2} = \\mathbb{Z}[\\varepsilon_2]$であり、$\\varepsilon_2 = \\frac{1 + \\sqrt{5}}{2} \\in \\mathcal{O}_{K_2}$に対して$\\mathrm{N}_{K_2/\\mathbb{Q}}(\\varepsilon_2) = (\\frac{1}{2})^2 - 5(\\frac{1}{2})^2 = -1$である。したがって<!--ref:number-fields#prop-52-1|第{n}章 §{n}.2 命題 {n}.1-->[第52章 §52.2 命題 52.1](../chapters/ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref--> (1)により$\\varepsilon_1 \\in \\mathcal{O}_{K_1}^\\times$（逆元は$\\varepsilon_1^{-1} = -1 + \\sqrt{2}$）、$\\varepsilon_2 \\in \\mathcal{O}_{K_2}^\\times$（逆元は$\\varepsilon_2^{-1} = \\frac{-1 + \\sqrt{5}}{2}$）である。

   $\\mathcal{O}_{K_j}^\\times$は乗法群であるため、任意の整数$k \\in \\mathbb{Z}$に対して$\\varepsilon_j^k \\in \\mathcal{O}_{K_j}^\\times$である。しかも実数として$\\varepsilon_1 = 1 + \\sqrt{2} > 2 > 1$および$\\varepsilon_2 = \\frac{1 + \\sqrt{5}}{2} > \\frac{1 + 2}{2} = \\frac{3}{2} > 1$が成り立つから、$k_1 < k_2$（$k_1, k_2 \\in \\mathbb{Z}$）ならば$\\varepsilon_j^{k_1} < \\varepsilon_j^{k_2}$となり、すべての$\\varepsilon_j^k$（$k \\in \\mathbb{Z}$）は互いに相異なる。よって$\\mathcal{O}_{K_1}^\\times$および$\\mathcal{O}_{K_2}^\\times$はともに無限群である。

   最後に$K_2 = \\mathbb{Q}(\\sqrt{5})$において、$\\mathbb{Z}[\\sqrt{5}] = \\mathbb{Z} \\oplus \\mathbb{Z}\\sqrt{5}$の基底$(1, \\sqrt{5})$と整基底$(1, \\varepsilon_2)$の関係を比べると、$\\sqrt{5} = -1 + 2\\varepsilon_2$であるから

   $$
   \\begin{aligned}
   \\begin{pmatrix} 1 & \\sqrt{5} \\end{pmatrix}
   &= \\begin{pmatrix} 1 & \\varepsilon_2 \\end{pmatrix} P, \\\\
   P &= \\begin{pmatrix} 1 & -1 \\\\ 0 & 2 \\end{pmatrix}
   \\end{aligned}
   $$

   となる。$\\det P = 2$であり、<!--ref:number-fields#thm-52-1|第{n}章 §{n}.3 定理 {n}.1-->[第52章 §52.3 定理 52.1](../chapters/ch52-number-fields-and-inert-primes.md#thm-52-1)<!--/ref--> (2)より$d_{K_2} = \\Delta = 5$、直接計算でも$\\operatorname{Tr}(1) = 2,\\ \\operatorname{Tr}(\\sqrt{5}) = 0,\\ \\operatorname{Tr}(5) = 10$から

   $$
   \\operatorname{disc}(1, \\sqrt{5}) = \\det\\begin{pmatrix} 2 & 0 \\\\ 0 & 10 \\end{pmatrix} = 20 = 2^2 \\cdot 5 = (\\det P)^2 d_{K_2}
   $$

   と<!--ref:number-fields#prop-52-1|命題 {n}.1-->[命題 52.1](../chapters/ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref--> (2)が成立する。また$\\mathcal{O}_{K_2} = \\{a + b\\varepsilon_2 : a, b \\in \\mathbb{Z}\\}$の中で$\\mathbb{Z}[\\sqrt{5}] = \\{a + b(-1 + 2\\varepsilon_2) : a, b \\in \\mathbb{Z}\\}$は$\\varepsilon_2$の係数が偶数である元全体（$\\{u + v\\varepsilon_2 : u, v \\in \\mathbb{Z},\\ v \\equiv 0 \\pmod 2\\}$）に一致するため、代表元$0, \\varepsilon_2$の$2$類に分かれ、$[\\mathcal{O}_{K_2} : \\mathbb{Z}[\\sqrt{5}]] = 2 = \\lvert\\det P\\rvert$となる。$\\blacksquare$
:::
`,V={"fig-52-01":C};export{V as figures,G as rawExerciseMarkdown,U as rawMarkdown};
