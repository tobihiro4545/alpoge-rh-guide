import{r as Z,j as $,M as s}from"./index-Ckdvc-NH.js";import{P as I}from"./PartThreePlot-DpGwYOsV.js";import"./katex-Dc8nsIP1.js";const U=5,t={O:{x1:0,x2:0},U:{x1:3,x2:4},W:{x1:-3,x2:4},V:{x1:0,x2:4}},Q=[{x1:5,x2:0},{x1:4,x2:3},{x1:3,x2:4},{x1:0,x2:5},{x1:-3,x2:4},{x1:-4,x2:3},{x1:-5,x2:0},{x1:-4,x2:-3},{x1:-3,x2:-4},{x1:0,x2:-5},{x1:3,x2:-4},{x1:4,x2:-3}],V=-6.2,L=6.2,x=25,d=(L-V)*x,N=40,X=30,A=30,z=N+d+X,o=N,k=N+d,c=A,q=A+d,u=o+(0-V)*x,f=c+(L-0)*x,B=U*x;function m(n,_){return{x:u+n*x,y:f-_*x}}function a(n){return n.toFixed(2)}function R(n){return n<0?`−${Math.abs(n)}`:String(n)}function E(n,_,T,i){const r=Math.hypot(T,i);if(r<1e-9)return"";const b=T/r,v=i/r,j=-v,P=b,y=7.2,w=3.2,H=5.2,M=n-b*y+j*w,W=_-v*y+P*w,K=n-b*H,C=_-v*H,O=n-b*y-j*w,D=_-v*y-P*w;return`${a(n)},${a(_)} ${a(M)},${a(W)} ${a(K)},${a(C)} ${a(O)},${a(D)}`}const l=m(t.O.x1,t.O.x2),h=m(t.U.x1,t.U.x2),p=m(t.W.x1,t.W.x2),e=m(t.V.x1,t.V.x2),G=Q.filter(n=>!(n.x1===t.U.x1&&n.x2===t.U.x2)&&!(n.x1===t.W.x1&&n.x2===t.W.x2)).map(n=>({...n,svg:m(n.x1,n.x2)})),F=[-6,-5,-4,-3,-2,-1,0,1,2,3,4,5,6],S=[-6,-4,-2,0,2,4,6],Y=E(k,f,1,0),J=E(u,c,0,-1),g=10,$$=[`M ${a(e.x)},${a(e.y)}`,`L ${a(e.x+g)},${a(e.y)}`,`L ${a(e.x+g)},${a(e.y+g)}`,`L ${a(e.x)},${a(e.y+g)}`,"Z"].join(" "),e$=[`M ${a(e.x)},${a(e.y+g)}`,`L ${a(e.x+g)},${a(e.y+g)}`,`L ${a(e.x+g)},${a(e.y)}`].join(" ");function n$(){const _=`${Z.useId()}-bs-clip`;return $.jsxs(I,{ariaLabel:"静止図 68.1 球面の狭義凸性と弦の内分点",title:"静止図 68.1　球面の狭義凸性と弦の内分点",subtitle:$.jsxs($.Fragment,{children:["円周 ",$.jsx(s,{tex:"x_1^2+x_2^2=25"})," 上の2点 ",$.jsx(s,{tex:"U,W"})," を結ぶと、弦の両端を除くどの点も開円板に入ります。"]}),disclaimer:"一般の場合は補題 68.1 で証明します。",children:[$.jsx("div",{className:"bs-panel",children:$.jsx("div",{className:"bs-svg-stage",children:$.jsxs("svg",{className:"p3-svg bs-svg",viewBox:`0 0 ${z} ${z}`,preserveAspectRatio:"xMidYMid meet",role:"img","aria-label":"直交座標系 x1, x2 の等縮尺正方形プロット。原点 O=(0,0) を中心とする半径 5 の円周 x1の2乗+x2の2乗=25 を実線で、内部の開円板 x1の2乗+x2の2乗<25 を淡い塗りつぶしで示し、円周上の12個の整数格子点すべてを配置している。円周上の相異なる2点 U=(3,4) と W=(−3,4) を太い実線の弦 UW で結び、その中点 V=(0,4) を別色で強調している。破線の半径 OU と OW の長さはともに 5、短破線の垂線 OV の長さは 4 で弦 UW と点 V で直交し、弦の両端を除くどの点も開円板に入る。",children:[$.jsx("defs",{children:$.jsx("clipPath",{id:_,children:$.jsx("rect",{x:o,y:c,width:d,height:d})})}),$.jsx("rect",{x:o,y:c,width:d,height:d,fill:"var(--bg-sub)"}),$.jsxs("g",{clipPath:`url(#${_})`,children:[F.map(i=>{if(i===0)return null;const r=m(i,0).x,b=m(0,i).y;return $.jsxs("g",{children:[$.jsx("line",{x1:r,y1:c,x2:r,y2:q,stroke:"var(--p3-grid)",strokeWidth:.9}),$.jsx("line",{x1:o,y1:b,x2:k,y2:b,stroke:"var(--p3-grid)",strokeWidth:.9})]},`grid-${i}`)}),$.jsx("circle",{cx:l.x,cy:l.y,r:B,fill:"var(--p3-primary)",fillOpacity:.11,stroke:"none"}),$.jsx("line",{x1:o,y1:f,x2:k-3,y2:f,stroke:"var(--p3-axis)",strokeWidth:1.35}),$.jsx("polygon",{points:Y,fill:"var(--p3-axis)"}),$.jsx("line",{x1:u,y1:q,x2:u,y2:l.y,stroke:"var(--p3-axis)",strokeWidth:1.35}),$.jsx("line",{x1:u,y1:e.y,x2:u,y2:c+3,stroke:"var(--p3-axis)",strokeWidth:1.35}),$.jsx("polygon",{points:J,fill:"var(--p3-axis)"}),$.jsx("circle",{cx:l.x,cy:l.y,r:B,fill:"none",stroke:"var(--p3-primary)",strokeWidth:2}),G.map(i=>$.jsx("circle",{cx:i.svg.x,cy:i.svg.y,r:3.2,fill:"var(--p3-primary)",stroke:"var(--bg-sub)",strokeWidth:1.2},`lat-${i.x1}-${i.x2}`)),$.jsx("line",{x1:l.x,y1:l.y,x2:h.x,y2:h.y,stroke:"var(--p3-primary)",strokeWidth:1.85,strokeDasharray:"6 4",strokeLinecap:"round"}),$.jsx("line",{x1:l.x,y1:l.y,x2:p.x,y2:p.y,stroke:"var(--p3-primary)",strokeWidth:1.85,strokeDasharray:"6 4",strokeLinecap:"round"}),$.jsx("path",{d:$$,fill:"var(--p3-rose-soft)",stroke:"none"}),$.jsx("path",{d:e$,fill:"none",stroke:"var(--p3-rose)",strokeWidth:1.4}),$.jsx("line",{x1:l.x,y1:l.y,x2:e.x,y2:e.y,stroke:"var(--p3-rose)",strokeWidth:2.4,strokeDasharray:"3.2 3.2",strokeLinecap:"round"}),$.jsx("line",{x1:p.x,y1:p.y,x2:h.x,y2:h.y,stroke:"var(--p3-amber)",strokeWidth:3.2,strokeLinecap:"round"}),$.jsx("circle",{cx:l.x,cy:l.y,r:3.8,fill:"var(--text-main)",stroke:"var(--bg-sub)",strokeWidth:1.5}),$.jsx("circle",{cx:h.x,cy:h.y,r:5.6,fill:"var(--p3-amber)",stroke:"var(--bg-sub)",strokeWidth:2}),$.jsx("circle",{cx:p.x,cy:p.y,r:5.6,fill:"var(--p3-amber)",stroke:"var(--bg-sub)",strokeWidth:2}),$.jsx("circle",{cx:e.x,cy:e.y,r:9,fill:"var(--p3-rose)",fillOpacity:.18,stroke:"var(--p3-rose)",strokeWidth:1.1,strokeOpacity:.55}),$.jsx("circle",{cx:e.x,cy:e.y,r:5.2,fill:"var(--p3-rose)",stroke:"var(--bg-sub)",strokeWidth:1.9}),$.jsx("text",{x:h.x+11,y:h.y-9,textAnchor:"start",fontSize:19,fontWeight:700,fill:"var(--p3-amber)",className:"bs-svg-label bs-svg-math-it",children:"U"}),$.jsx("text",{x:p.x-11,y:p.y-9,textAnchor:"end",fontSize:19,fontWeight:700,fill:"var(--p3-amber)",className:"bs-svg-label bs-svg-math-it",children:"W"}),$.jsx("text",{x:e.x-17,y:e.y+23,textAnchor:"middle",fontSize:19,fontWeight:700,fill:"var(--p3-rose)",className:"bs-svg-label bs-svg-math-it",children:"V"}),$.jsx("text",{x:l.x-16,y:l.y+22,textAnchor:"middle",fontSize:19,fontWeight:700,fill:"var(--text-main)",className:"bs-svg-label bs-svg-math-it",children:"O"}),$.jsx("text",{x:250,y:151,textAnchor:"middle",fontSize:18,fontWeight:700,fill:"var(--p3-primary)",className:"bs-svg-label bs-svg-math",children:"5"}),$.jsx("text",{x:140,y:151,textAnchor:"middle",fontSize:18,fontWeight:700,fill:"var(--p3-primary)",className:"bs-svg-label bs-svg-math",children:"5"}),$.jsx("text",{x:211,y:138,textAnchor:"middle",fontSize:18,fontWeight:700,fill:"var(--p3-rose)",className:"bs-svg-label bs-svg-math",children:"4"}),$.jsxs("text",{x:290,y:300,textAnchor:"start",fontSize:16.5,fontWeight:600,fill:"var(--p3-primary)",className:"bs-svg-label",children:[$.jsx("tspan",{className:"bs-svg-math-it",children:"r"}),$.jsx("tspan",{className:"bs-svg-math",children:" = 5"})]})]}),$.jsx("rect",{x:o,y:c,width:d,height:d,fill:"none",stroke:"var(--border)",strokeWidth:1}),S.map(i=>{const r=m(i,0).x;return $.jsxs("g",{children:[$.jsx("line",{x1:r,y1:q-2.5,x2:r,y2:q+3.5,stroke:"var(--p3-axis)",strokeWidth:1.05}),$.jsx("text",{x:r,y:q+23,textAnchor:"middle",fontSize:16.5,fill:"var(--text-sub)",className:"bs-svg-math",children:R(i)})]},`x1t-${i}`)}),S.map(i=>{const r=m(0,i).y;return $.jsxs("g",{children:[$.jsx("line",{x1:o-3.5,y1:r,x2:o+2.5,y2:r,stroke:"var(--p3-axis)",strokeWidth:1.05}),$.jsx("text",{x:o-7,y:r+5.5,textAnchor:"end",fontSize:16.5,fill:"var(--text-sub)",className:"bs-svg-math",children:R(i)})]},`x2t-${i}`)}),$.jsxs("text",{x:k+6,y:f+5,textAnchor:"start",fontSize:17,fill:"var(--text-main)",children:[$.jsx("tspan",{className:"bs-svg-math-it",children:"x"}),$.jsx("tspan",{className:"bs-svg-math",dy:"3.5",fontSize:12.5,children:"1"})]}),$.jsxs("text",{x:u,y:c-10,textAnchor:"middle",fontSize:17,fill:"var(--text-main)",children:[$.jsx("tspan",{className:"bs-svg-math-it",children:"x"}),$.jsx("tspan",{className:"bs-svg-math",dy:"3.5",fontSize:12.5,children:"2"})]})]})})}),$.jsxs("div",{className:"bs-legend-box","aria-label":"凡例",children:[$.jsxs("div",{className:"bs-legend-item",children:[$.jsxs("svg",{className:"bs-swatch-svg",viewBox:"0 0 24 16","aria-hidden":"true",children:[$.jsx("line",{x1:"4",y1:"8",x2:"20",y2:"8",stroke:"var(--p3-amber)",strokeWidth:"2.8",strokeLinecap:"round"}),$.jsx("circle",{cx:"4",cy:"8",r:"3.2",fill:"var(--p3-amber)"}),$.jsx("circle",{cx:"20",cy:"8",r:"3.2",fill:"var(--p3-amber)"})]}),$.jsxs("span",{className:"bs-legend-text",children:[$.jsx("span",{className:"bs-legend-strong",children:"弦（実線）と端点："}),$.jsx(s,{tex:"U=(3,4)"}),"、",$.jsx(s,{tex:"W=(-3,4)"})]})]}),$.jsxs("div",{className:"bs-legend-item",children:[$.jsxs("svg",{className:"bs-swatch-svg",viewBox:"0 0 24 16","aria-hidden":"true",children:[$.jsx("line",{x1:"2",y1:"8",x2:"13",y2:"8",stroke:"var(--p3-rose)",strokeWidth:"2.2",strokeDasharray:"2.8 2.4",strokeLinecap:"round"}),$.jsx("circle",{cx:"18",cy:"8",r:"5.2",fill:"var(--p3-rose)",fillOpacity:"0.18",stroke:"var(--p3-rose)",strokeWidth:"1",strokeOpacity:"0.6"}),$.jsx("circle",{cx:"18",cy:"8",r:"2.9",fill:"var(--p3-rose)"})]}),$.jsxs("span",{className:"bs-legend-text",children:[$.jsx("span",{className:"bs-legend-strong",children:"中点と垂線（短破線）："}),$.jsx(s,{tex:"V=(0,4)"}),"、",$.jsx(s,{tex:"OV=4"})]})]}),$.jsxs("div",{className:"bs-legend-item",children:[$.jsxs("svg",{className:"bs-swatch-svg",viewBox:"0 0 24 16","aria-hidden":"true",children:[$.jsx("circle",{cx:"4",cy:"8",r:"2.5",fill:"var(--text-main)"}),$.jsx("line",{x1:"7.5",y1:"8",x2:"22",y2:"8",stroke:"var(--p3-primary)",strokeWidth:"1.9",strokeDasharray:"5 3",strokeLinecap:"round"})]}),$.jsxs("span",{className:"bs-legend-text",children:[$.jsx("span",{className:"bs-legend-strong",children:"半径（破線）："}),$.jsx(s,{tex:"O=(0,0)"}),"、",$.jsx(s,{tex:"OU=OW=5"})]})]}),$.jsxs("div",{className:"bs-legend-item",children:[$.jsxs("svg",{className:"bs-swatch-svg",viewBox:"0 0 24 16","aria-hidden":"true",children:[$.jsx("circle",{cx:"12",cy:"8",r:"5.8",fill:"var(--p3-primary)",fillOpacity:"0.14",stroke:"var(--p3-primary)",strokeWidth:"1.6"}),$.jsx("circle",{cx:"17.8",cy:"8",r:"1.8",fill:"var(--p3-primary)"}),$.jsx("circle",{cx:"12",cy:"2.2",r:"1.8",fill:"var(--p3-primary)"})]}),$.jsxs("span",{className:"bs-legend-text",children:[$.jsx("span",{className:"bs-legend-strong",children:"円周と開円板："}),$.jsx(s,{tex:"x_1^2+x_2^2=25"})," と ",$.jsx(s,{tex:"x_1^2+x_2^2<25"})]})]})]})]})}const r$=`# 第<!--chnum:behrend-iwasawa-tower-->68<!--/chnum-->章 ベーレントの球面と円分CM体上の疎集合——座標衝突を半数以下に抑える配置

<!--ch:inert-prime-divisibility-->[第67章](./ch67-cm-normal-form-and-inert-divisibility.md)<!--/ch-->では、不活性素数$p$において高い$p$進付値下界が出る条件を調べた。補助組$P = (q_0, d)$のもとでCM型$\\Phi = (\\mathbb{Z}/q_1\\mathbb{Z})^\\times$の各座標$\\tau$に微分階数$g_\\tau \\in \\mathbb{Z}_{\\ge 0}$を置くと、<!--ref:inert-prime-divisibility#prop-67-2|第{n}章 命題 {n}.2-->[第67章 命題 67.2](./ch67-cm-normal-form-and-inert-divisibility.md#prop-67-2)<!--/ref-->の主和のうち、不活性素数$p \\nmid q_1$に対する正奇数$e$一つの分は

$$
\\sum_{\\tau \\in \\Phi} \\left(\\frac{g_\\tau}{p^e} - g_{-p^e\\tau}\\right)_+
$$

となる。台集合$T \\subseteq \\Phi$だけに同じ大きな重みを置き、$T$の外は$0$とする場合、$\\tau \\in T$の相手$-p^e\\tau \\pmod{q_1}$も$T$に入ればその項は$0$になって利得が消える。

<!--ref:inert-prime-divisibility#sec-67-3|第{n}章 §{n}.3-->[第67章 §67.3](./ch67-cm-normal-form-and-inert-divisibility.md#sec-67-3)<!--/ref-->で見た$q_0 = 18480,\\ d = 9239$の具体例（<!--ref:prime-splitting-quadratic#cor-54-1|第{n}章 系 {n}.1-->[第54章 系 54.1](./ch54-prime-splitting-and-quadratic-laws.md#cor-54-1)<!--/ref-->）を振り返ろう。法$3$（$3 \\mid q_1$）で$\\Phi_0 := \\{\\tau \\in \\Phi : \\tau \\equiv 1 \\pmod 3\\}$の内部に一様な正の重みを置き、外（$\\Phi \\setminus \\Phi_0$）を$0$とした主和を考える。正奇数$e$と$\\tau \\in \\Phi_0$に対し、$19 \\equiv 1 \\pmod 3$では相手$-19^e\\tau \\equiv -1 \\pmod 3$が$\\Phi_0$の外へ出るため正の寄与が残るが、$23 \\equiv -1 \\pmod 3$では$-23^e\\tau \\equiv 1 \\pmod 3$となって$\\Phi_0$に戻る。しかも$23 \\equiv 2 \\pmod 7$の冪は法$7$（$7 \\mid q_1$）で$\\{1, 2, 4\\}$しか取らず$-1$にならないため$-23^e\\tau$が同一座標$\\tau$へ戻らないにもかかわらず（<!--ex:inert-prime-divisibility#exr-67-2|第{n}章 問題 {n}.2-->[第67章 問題 67.2](../exercises/ex67.md#exr-67-2)<!--/ex-->）、同じ集合$\\Phi_0$の別の元と重なるために主和は$0$に潰れてしまう。

法$3$で$-1$の側$\\{\\tau \\in \\Phi : \\tau \\equiv -1 \\pmod 3\\}$に一様な正の重みを置き外を$0$としても、$19$は相手を外へ、$23$は同じ集合の別の元へ写す。そこでこの$-1$側の中で法$q_0 = 18480$の繊維$\\Phi_- := \\{\\tau \\in \\Phi : \\tau \\equiv -1 \\pmod{q_0}\\}$へ絞ると、$5 \\mid q_0$かつ$23 \\equiv 3 \\pmod 5$より正奇数$e$で$23^e \\equiv 2 \\text{ または } 3 \\not\\equiv -1 \\pmod 5$となるため$-23^e\\tau \\equiv 23^e \\not\\equiv -1 \\pmod{q_0}$となって$\\Phi_-$から外れ、$p = 23$では衝突が起きない。しかしこれとは別に、正奇数$e$で$p^e \\equiv -1 \\pmod{q_0}$を満たし、符号をつけても$-p^e\\tau \\equiv -1 \\pmod{q_0}$となって法$q_0$で実際に$\\Phi_-$へ戻る不活性素数$p$はなお存在する。

実際、どんな法$u \\in \\mathbb{N}$を固定しても、法$\\operatorname{lcm}(u, d)$の剰余類$-1$には素数が無数にあり（<!--ref:primes-in-progressions#thm-47-1|第{n}章 定理 {n}.1-->[第47章 定理 47.1](./ch47-nonvanishing-l1-and-dirichlet-theorem.md#thm-47-1)<!--/ref-->）、$d \\equiv 7 \\pmod 8$と<!--ref:prime-splitting-quadratic#cor-54-1|第{n}章 系 {n}.1-->[第54章 系 54.1](./ch54-prime-splitting-and-quadratic-laws.md#cor-54-1)<!--/ref-->によりそのうちの奇素数$p$はすべて$\\chi_{-d}(p) = \\left(\\frac{-1}{d}\\right) = -1$となって$K$で不活性になる。与えられた上限$p \\le L$の中に必ずその素数が入るとは限らないものの、一組の重み配置で$p \\le L$の全不活性素数から同時に可除性を集めるには別の仕組みが要る。

発想の転換は、衝突を$0$個にしようとせず、「$3$つの時刻が揃うこと」だけを禁ずる点にある。不活性素数$p \\le L$と、$2e < \\ell_0$（$\\ell_0 \\ge 81$は<!--ref:cm-theta-behrend#def-66-1|第{n}章 定義 {n}.1-->[第66章 定義 66.1](./ch66-cm-theta-and-inert-divisibility.md#def-66-1)<!--/ref-->の$q_1 = 3\\ell_0 2^s q_0$に現れた指数上限）を満たす正奇数$e$を$1$組固定し、写像$\\tau \\mapsto -p^e\\tau \\pmod{q_1}$の矢印のうち始点も終点も台集合$T \\subseteq \\Phi_-$に入るもの（この固定した$p, e$での衝突）を数えよう。

ここで、$T$のどの点$\\sigma$から出発しても$0 < i < j < \\ell_0$の$2$時刻（出発時刻$0$の$\\sigma$と合わせて$3$時刻）では、各時刻の符号$\\pm$を独立にどう選んでも、また$T$の同じ元を再訪する場合も含めて、$\\pm p^i\\sigma \\pmod{q_1}$と$\\pm p^j\\sigma \\pmod{q_1}$が同時に$T$へ入ることを禁じておく。

すると、衝突を定める負号付きの写像$\\tau \\mapsto -p^e\\tau \\pmod{q_1}$の矢印を$\\sigma \\in T$から$2$本つなぐと、時刻$i = e$の$-p^e\\sigma \\pmod{q_1}$と時刻$j = 2e$（$2e < \\ell_0$）の$+p^{2e}\\sigma \\pmod{q_1}$がともに$T$へ入ってこの禁則に反するため、$T$内で完結する$\\tau \\mapsto -p^e\\tau \\pmod{q_1}$の矢印は$2$本続けてつながることがなく、同じ$1$点へ戻る矢印も起きない。

さらに$\\gcd(p, q_1) = 1$より$\\tau \\mapsto -p^e\\tau \\pmod{q_1}$は$1$対$1$の写像だから、異なる矢印が始点や終点を共有することもない。ゆえに各矢印は$T$の互いに重ならない相異なる$2$点ずつを使い、この固定した$p, e$ごとの衝突は**高々$T$の要素数の半数**（たとえば$T$が$5$点なら矢印は$2$本まで）に抑えられる（<!--ref:behrend-iwasawa-tower#sec-68-2|§{n}.2-->[§68.2](#sec-68-2)<!--/ref-->）。

固定した各不活性素数$p \\le L$と$2e < \\ell_0$の正奇数$e$ごとに衝突が高々半数で済めば、空でない$T$上に一様な正の重みを置き$T$の外を$0$としたとき、残り半数以上（少なくとも$1$点）では相手が$T$の外へ出るため<!--ref:inert-prime-divisibility#prop-67-2|第{n}章 命題 {n}.2-->[第67章 命題 67.2](./ch67-cm-normal-form-and-inert-divisibility.md#prop-67-2)<!--/ref-->の式\`(67.4)\`の**主和**は$0$に潰れず正に保たれる。もっとも、式\`(67.4)\`の**全下界**には主和から対数的な損失項を引いた残りが必要であり、さらに後続の評価で割る損失に勝つには$T$自体の要素数も十分大きく取り、すべての尺度と補助素数の条件を同時に満たさなければならない（その全体の適合性を閉じるのが次章<!--ch:admissible-data-scales-->[第69章](./ch69-admissible-data-and-scale-parameters.md)<!--/ch-->である）。

では、$3$つの時刻の衝突を避けながら、どうやって大きな集合$T \\subseteq \\Phi_-$を作るのか。後半の<!--ref:behrend-iwasawa-tower#sec-68-3|§{n}.3-->[§68.3](#sec-68-3)<!--/ref-->で見るように、$T$の元をある基準元のべき乗で並べると、$3$時刻の衝突は指数のあいだの「中点」や「重み付き平均（内分点）」の関係へ翻訳される。1946年に**フェリックス・ベーレント**（Felix A. Behrend）が$3$項等差数列を含まない大きな整数集合を作るために用いたアイデアは、異なる$2$点を結ぶ弦の内分点が決して同じ球面上に乗らないという**球面の丸み**を使って、そうした$3$点の関係を一斉に排除することであった。まずは平面上の円周という一番小さな例で、弦の中点が円の内側へ落ちる計算から確かめよう。

---

<a id="sec-68-1"></a>
## §68.1 球面と重み付き等差数列

::: prereq
### 整除の定義 | <!--ref:arithmetic-abel#def-2-1|第{n}章 定義 {n}.1-->[第2章 定義 2.1](./ch02-arithmetic-and-abel-summation.md#def-2-1)<!--/ref-->
整数の整除関係$d \\mid a$の基本性質。

### 剰余環と合同式 | <!--ref:polynomial-rings#def-32-2|第{n}章 定義 {n}.2-->[第32章 定義 32.2](./ch32-ideals-and-polynomial-rings.md#def-32-2)<!--/ref-->
法$o$の剰余環$\\mathbb{Z}/o\\mathbb{Z}$における合同式の加減乗。
:::

平面上の原点$O = (0, 0)$を中心とする半径$5$の円周$x_1^2 + x_2^2 = 25$を考えよう。円周上の相異なる$2$点$U = (3, 4)$と$W = (-3, 4)$を結ぶ弦の中点$V = \\frac{1}{2}(U + W) = (0, 4)$は、

$$
0^2 + 4^2 = 16 < 25
$$

を満たし、開円板$x_1^2 + x_2^2 < 25$に入る。正の重み$\\alpha, \\alpha' > 0$を付けた任意の内分点$\\frac{\\alpha U + \\alpha' W}{\\alpha + \\alpha'}$も同様に開円板の内側に入って球面には乗らないことは、下の式\`(68.1)\`で確かめる。この「球面の狭義凸性」を高次元へ上げると、同じ球面上に多くの整数点を乗せたまま、非自明な重み付き平均関係をすべて排除できる。

<a id="fig-68-01"></a>
::: figure fig-68-01 静止図 68.1：球面の狭義凸性と弦の内分点
円周$x_1^2 + x_2^2 = 25$上の$2$点$U = (3, 4)$と$W = (-3, 4)$を結ぶ弦において、中点$V = (0, 4)$をはじめ弦の両端を除く各点が開円板$x_1^2 + x_2^2 < 25$に入ることを確認しよう。
:::

### 重み付き距離恒等式

次節以降では、不活性素数$p$の異なるべき指数$0 < i < j < \\ell_0$を消去する過程で、等差数列$2e_2 = e_1 + e_3$ではなく$2j e_2 \\equiv 2(j - i)e_1 + 2i e_3 \\pmod{2^s}$という**重み付き**合同式が現れる。この重み付き関係を扱う幾何学的恒等式をまず証明しよう。

<a id="lem-68-1"></a>
> **補題 68.1（重み付き距離恒等式と同一球面上の内分点の退化）**
> $n \\in \\mathbb{N}$とし、$\\mathbb{R}^n$上の標準ユークリッドノルムの平方を$u = (u_0, \\dots, u_{n-1}) \\in \\mathbb{R}^n$に対して$\\lVert u \\rVert^2 := \\sum_{k=0}^{n-1} u_k^2$と定める。
>
> 1. 任意の$x, z \\in \\mathbb{R}^n$および任意の正の実数$\\alpha, \\alpha' > 0$に対して、次の恒等式が成り立つ：
>
>    $$
>    (\\alpha + \\alpha')\\bigl(\\alpha\\lVert x \\rVert^2 + \\alpha'\\lVert z \\rVert^2\\bigr) - \\lVert \\alpha x + \\alpha' z \\rVert^2 = \\alpha\\alpha'\\lVert x - z \\rVert^2. \\tag{68.1}
>    $$
>
> 2. $x, y, z \\in \\mathbb{R}^n$が同一半径の球面上にある、すなわち$\\lVert x \\rVert^2 = \\lVert y \\rVert^2 = \\lVert z \\rVert^2$を満たし、かつ正の実数$\\alpha, \\alpha' > 0$に対して$(\\alpha + \\alpha')y = \\alpha x + \\alpha' z$が成り立つならば、$x = y = z$である。

**証明.** **(1)** 各成分$k \\in \\{0, \\dots, n - 1\\}$について、

$$
\\begin{aligned}
&(\\alpha + \\alpha')(\\alpha x_k^2 + \\alpha' z_k^2) - (\\alpha x_k + \\alpha' z_k)^2 \\\\
&\\qquad = \\alpha^2 x_k^2 + \\alpha\\alpha'(x_k^2 + z_k^2) + (\\alpha')^2 z_k^2 \\\\
&\\qquad \\quad - \\bigl(\\alpha^2 x_k^2 + 2\\alpha\\alpha' x_k z_k + (\\alpha')^2 z_k^2\\bigr) \\\\
&\\qquad = \\alpha\\alpha'(x_k - z_k)^2
\\end{aligned}
$$

が成り立つ。$k = 0, \\dots, n - 1$について和をとれば式\`(68.1)\`を得る。

**(2)** 共通の二乗半径を$M := \\lVert x \\rVert^2 = \\lVert y \\rVert^2 = \\lVert z \\rVert^2$とおき、仮定$\\alpha x + \\alpha' z = (\\alpha + \\alpha')y$のノルム平方をとる。すると

$$
\\begin{aligned}
\\lVert \\alpha x + \\alpha' z \\rVert^2
&= (\\alpha + \\alpha')^2 \\lVert y \\rVert^2 = (\\alpha + \\alpha')^2 M, \\\\
(\\alpha + \\alpha')\\bigl(\\alpha\\lVert x \\rVert^2 + \\alpha'\\lVert z \\rVert^2\\bigr)
&= (\\alpha + \\alpha')(\\alpha M + \\alpha' M) = (\\alpha + \\alpha')^2 M
\\end{aligned}
$$

となり、式\`(68.1)\`の左辺は$0$に等しい。よって$\\alpha\\alpha'\\lVert x - z \\rVert^2 = 0$を得る。$\\alpha\\alpha' > 0$より$\\lVert x - z \\rVert^2 = 0$すなわち$x = z$であり、$(\\alpha + \\alpha')y = (\\alpha + \\alpha')x$を$\\alpha + \\alpha' > 0$で割って$y = x$を得る。$\\blacksquare$

### 位取り記数法による符号化の落とし穴

補題 68.1は$\\mathbb{R}^n$の球面上の格子点に対する性質であり、私たちが欲しいのは整数区間$\\{0, 1, \\dots, o - 1\\}$における合同式の制御である。そこで正整数重みの和の上限$R \\in \\mathbb{N}$（$R \\ge 2$、とくに$3$項等差数列$e_1 + e_3 = 2e_2$すなわち中点関係$\\alpha = \\alpha' = 1$では$R = 2$）を定め、$n$次元箱$\\mathcal{B} := \\{0, 1, \\dots, H - 1\\}^n$の整数ベクトル$x = (x_0, \\dots, x_{n-1})$を基数$B \\ge H$の位取り記数法

$$
\\iota(x) := \\sum_{k=0}^{n-1} x_k B^k
$$

によって整数へ符号化しよう。

ここで「$B = H$にすれば相異なるベクトルは異なる整数に写るのだから、$R = 2$でもそのまま$3$項等差数列を避けられるのではないか」と考えたくなる。しかし$B = H$だけでは**桁の繰り上がり**によって等差関係が生じ得るし、繰り上がりを防いで$B = RH$に広げても、法$o$が$(RH)^n$より小さいと**法をまたいだ折り返し**によって合同式が成立し得る。これらを確実に避けるための**十分条件**が$B = RH$および$(RH)^n \\le o$である。

この$2$つの落とし穴を実例で確かめよう。平面$n = 2$、$H = 3$では、箱$\\{0, 1, 2\\}^2$の範囲内では平方$0, 1, 4$の$2$つの和が$0, 1, 2, 4, 5, 8$とすべて異なるため、各円周$x_0^2 + x_1^2 = M$には箱内の点が$(0, 1), (1, 0)$のように高々$2$点しか載らない。そこで$n = 3$、$H = 3$の箱$\\{0, 1, 2\\}^3$における球面$x_0^2 + x_1^2 + x_2^2 = 5$上の格子点を使って調べる。

1. **例1（基数不足による繰り上がり）**
   $n = 3$、$H = 3$、$R = 2$に対し、基数を$B = H = 3$にとる。同じ球面$x_0^2 + x_1^2 + x_2^2 = 5$上の相異なる$3$点

   $$
   \\begin{aligned}
   x &= (1, 2, 0), \\\\
   y &= (2, 0, 1), \\\\
   z &= (0, 2, 1)
   \\end{aligned}
   $$

   はすべて$\\{0, 1, 2\\}^3$に属し、$3$進法での符号化は

   $$
   \\begin{aligned}
   \\iota(x) &= 1 + 2 \\cdot 3 + 0 \\cdot 9 = 7, \\\\
   \\iota(y) &= 2 + 0 \\cdot 3 + 1 \\cdot 9 = 11, \\\\
   \\iota(z) &= 0 + 2 \\cdot 3 + 1 \\cdot 9 = 15
   \\end{aligned}
   $$

   となる。ベクトルとしては$x + z = (1, 4, 1) \\ne (4, 0, 2) = 2y$であるのに、整数としては$\\iota(x) + \\iota(z) = 7 + 15 = 22 = 2 \\cdot 11 = 2\\iota(y)$が成り立つ。これは第$0$桁の$x_0 + z_0 = 1$と$y_0$を二回足した$2y_0 = 4 = 1 + 3$の繰り上がりが第$1$桁へ$+1$を送り、その差が第$1$桁の和$2 + 2 = 4$および第$2$桁への繰り上がりによって吸収されるためである。
2. **例2（法$o < (RH)^n$による法またぎ）**
   繰り上がりを防ぐため基数を$B = RH = 6$に広げる一方、法を$o = 90 < 6^3 = 216$に縮めてみる。同じ球面$x_0^2 + x_1^2 + x_2^2 = 5$上の相異なる$3$点

   $$
   \\begin{aligned}
   x' &= (2, 1, 0), \\\\
   y' &= (1, 0, 2), \\\\
   z' &= (0, 2, 1)
   \\end{aligned}
   $$

   を$6$進法で符号化すると、

   $$
   \\begin{aligned}
   \\iota(x') &= 2 + 1 \\cdot 6 + 0 \\cdot 36 = 8, \\\\
   \\iota(y') &= 1 + 0 \\cdot 6 + 2 \\cdot 36 = 73, \\\\
   \\iota(z') &= 0 + 2 \\cdot 6 + 1 \\cdot 36 = 48
   \\end{aligned}
   $$

   となり、すべて$[0, 90)$に入る。ベクトルとしても$x' + z' = (2, 3, 1) \\ne (2, 0, 4) = 2y'$、整数の和としても$8 + 48 = 56 \\ne 146 = 2 \\cdot 73$だが、法$o = 90$で還元すると$146 = 90 + 56 \\equiv 8 + 48 \\pmod{90}$が成り立つ。

上の$2$例は基数や法が不足すると繰り上がりや法またぎが実際に起こる失敗例であり、$B = RH$かつ$(RH)^n \\le o$とすれば両者を一般に同時排除できること（十分条件であること）の証明は次の定理 68.1で行う（基数を緩められる限度については<!--ex:behrend-iwasawa-tower#exr-68-1|問題 {n}.1-->[問題 68.1](../exercises/ex68.md#exr-68-1)<!--/ex--> (2)参照）。

### 球面からの重み付き等差数列回避

以下の定理は、**ルーク・サーナウ**（Luke Sernau）[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の補題\`exists_three_term_free\`に対応する命題である。また、ある種の線形方程式系についてベーレント型構成を研究した先行結果として**アサフ・シャピラ**（Asaf Shapira）[\`[Shapira06]\`](../references/bibliography.md#bib-shapira06)がある。

<a id="thm-68-1"></a>
> **定理 68.1（法$o$の重み付き線形関係を避ける球面構成）**
> 正整数$H, n, R, o \\in \\mathbb{N}$が$H \\ge 1$、$n \\ge 1$、$R \\ge 2$、および
>
> $$
> (RH)^n \\le o
> $$
>
> を満たすとする。このとき、部分集合$S \\subseteq \\{0, 1, \\dots, o - 1\\}$が存在して次を満たす：
>
> 1. 要素数の下界：
>
>    $$
>    \\#S \\ge \\frac{H^n}{n H^2}.
>    $$
>
> 2. 重み付き線形関係の排除：$\\alpha + \\alpha' \\le R$を満たす任意の正整数$\\alpha, \\alpha' \\in \\mathbb{N}$と、任意の$e_1, e_2, e_3 \\in S$（相異を仮定しない）に対して、
>
>    $$
>    (\\alpha + \\alpha')e_2 \\equiv \\alpha e_1 + \\alpha' e_3 \\pmod o \\implies e_1 = e_2 = e_3. \\tag{68.2}
>    $$

**証明.** **(1) 鳩の巣原理による球面の選択.**
箱$\\mathcal{B} := \\{0, 1, \\dots, H - 1\\}^n$は要素数$\\#\\mathcal{B} = H^n$をもつ。任意の$x \\in \\mathcal{B}$で$0 \\le x_k \\le H - 1$ゆえ$0 \\le \\lVert x \\rVert^2 \\le n(H - 1)^2$であり、$\\lVert x \\rVert^2$のとり得る整数値は高々$n(H - 1)^2 + 1$個である。ここで$H \\ge 1,\\ n \\ge 1$より$2H - 1 \\ge 1$ゆえ、

$$
n(H - 1)^2 + 1 = n H^2 - n(2H - 1) + 1 \\le n H^2
$$

となる。こうして二乗和の取り得る個数の上界が定まる<!--mn:mn-68-1-->。よって鳩の巣原理により、ある$M_0 \\in \\{0, 1, \\dots, n(H - 1)^2\\}$が存在して、$\\mathcal{B}_{M_0} := \\{x \\in \\mathcal{B} : \\lVert x \\rVert^2 = M_0\\}$が$\\#\\mathcal{B}_{M_0} \\ge H^n / (n H^2)$を満たす。

::: margin mn-68-1 | 等号が成り立つ場合 | 二乗和の取り得る個数の上界
$n(H - 1)^2 + 1 = n H^2$すなわち$n(2H - 1) = 1$となるのは$n = H = 1$のときだけです。$H = 1$かつ$n \\ge 2$では$1 < n$、$H \\ge 2$では$n(2H - 1) \\ge 3 > 1$となるため、それ以外ではすべて$n(H - 1)^2 + 1 < n H^2$と真に小さくなります。
:::

**(2) 基数$B := RH$による符号化の単射性.**
$B := RH \\ge 2$とおき、$\\iota(x) := \\sum_{k=0}^{n-1} x_k B^k$と定める。各桁で$0 \\le x_k \\le H - 1 \\le B - 1$より

$$
0 \\le \\iota(x) \\le (B - 1)\\sum_{k=0}^{n-1} B^k = B^n - 1 < (RH)^n \\le o
$$

となり、像は$\\{0, 1, \\dots, o - 1\\}$に収まる。また$x, x' \\in \\mathcal{B}$が$x \\ne x'$かつ$\\iota(x) = \\iota(x')$を満たすと仮定し、$x_k \\ne x'_k$となる最小の添字$k_0 \\in \\{0, \\dots, n - 1\\}$をとると、

$$
0 = \\iota(x) - \\iota(x') = B^{k_0}\\sum_{k=k_0}^{n-1}(x_k - x'_k)B^{k - k_0}
$$

から$x_{k_0} - x'_{k_0} \\equiv 0 \\pmod B$を強いるが、$1 \\le \\lvert x_{k_0} - x'_{k_0}\\rvert \\le H - 1 < B$ゆえ矛盾する。よって$\\iota$は単射であり、$S := \\iota(\\mathcal{B}_{M_0})$とおけば$\\#S = \\#\\mathcal{B}_{M_0} \\ge H^n/(n H^2)$を得る。

**(3) 法またぎと繰り上がりの同時排除.**
$\\alpha + \\alpha' \\le R$を満たす$\\alpha, \\alpha' \\in \\mathbb{N}$と$e_1 = \\iota(x),\\ e_2 = \\iota(y),\\ e_3 = \\iota(z)$（$x, y, z \\in \\mathcal{B}_{M_0}$）が$(\\alpha + \\alpha')e_2 \\equiv \\alpha e_1 + \\alpha' e_3 \\pmod o$を満たすとする。各$k \\in \\{0, \\dots, n - 1\\}$で

$$
\\begin{aligned}
0 &\\le (\\alpha + \\alpha')y_k \\le R(H - 1) \\le B - 2 < B, \\\\
0 &\\le \\alpha x_k + \\alpha' z_k \\le (\\alpha + \\alpha')(H - 1) \\le B - 2 < B
\\end{aligned}
$$

となるため、$(\\alpha + \\alpha')e_2$と$\\alpha e_1 + \\alpha' e_3$は全桁の係数が$\\{0, 1, \\dots, B - 1\\}$に収まり、どちらも$[0, B^n - 1] \\subseteq [0, o - 1]$に属する。区間$[0, o - 1]$内の$2$数が法$o$で合同なら整数として等しいから、

$$
\\sum_{k=0}^{n-1}\\bigl((\\alpha + \\alpha')y_k\\bigr)B^k = \\sum_{k=0}^{n-1}(\\alpha x_k + \\alpha' z_k)B^k
$$

を得る。$B$-進展開の一意性（(2)と同様の最小不一致桁の比較）より全成分で$(\\alpha + \\alpha')y_k = \\alpha x_k + \\alpha' z_k$、すなわち$(\\alpha + \\alpha')y = \\alpha x + \\alpha' z$が成り立つ。$\\lVert x \\rVert^2 = \\lVert y \\rVert^2 = \\lVert z \\rVert^2 = M_0$ゆえ<!--ref:behrend-iwasawa-tower#lem-68-1|補題 {n}.1-->[補題 68.1](#lem-68-1)<!--/ref--> (2)より$x = y = z$、したがって$e_1 = e_2 = e_3$を得る。$\\blacksquare$

### $3$項等差数列を含まない集合のベーレント下界

定理 68.1で$R = 2$、$o = N$、$\\alpha = \\alpha' = 1$とおくと、ベーレント[\`[Beh1946]\`](../references/bibliography.md#bib-beh1946)の元来の問題に対する下界が得られる。

<a id="cor-68-1"></a>
> **系 68.1（$3$項等差数列を含まない集合のベーレント下界）**
> 任意の自然数$N \\in \\mathbb{N}$に対して、部分集合$A \\subseteq \\{1, 2, \\dots, N\\}$が存在して次を満たす：
>
> 1. $a_1, a_2, a_3 \\in A$が$a_1 + a_3 = 2a_2$を満たすならば$a_1 = a_2 = a_3$である。
> 2. 要素数は
>
>    $$
>    \\#A \\ge N \\exp\\bigl(-7\\sqrt{\\log N}\\bigr)
>    $$
>
>    を満たす。

**証明.** $1 \\le N < e^4$（$0 \\le \\sqrt{\\log N} < 2$）のときは$A := \\{1\\} \\subseteq \\{1, \\dots, N\\}$をとればよい。条件(1)は明らかであり、$\\log N = \\sqrt{\\log N}\\cdot\\sqrt{\\log N} \\le 2\\sqrt{\\log N} \\le 7\\sqrt{\\log N}$より$N\\exp(-7\\sqrt{\\log N}) \\le 1 = \\#A$（$N = 1$では両辺とも$1$）が成り立つ。

以下$N \\ge e^4$（$\\sqrt{\\log N} \\ge 2$）とし、

$$
\\begin{aligned}
n &:= \\bigl\\lfloor \\sqrt{\\log N} \\bigr\\rfloor, \\\\
H &:= \\left\\lfloor \\frac{1}{2}N^{1/n} \\right\\rfloor
\\end{aligned}
$$

と定める。$\\sqrt{\\log N} \\ge 2$より$n \\ge 2$かつ$\\frac{1}{2}\\sqrt{\\log N} \\le \\sqrt{\\log N} - 1 < n \\le \\sqrt{\\log N}$である。また$u := \\frac{1}{2}N^{1/n}$とおくと$\\frac{\\log N}{n} \\ge \\sqrt{\\log N} \\ge 2$より$u \\ge \\frac{e^2}{2} > \\frac{7}{2} > 2$となるため、$H = \\lfloor u \\rfloor \\ge 3$は正整数であり$\\frac{1}{4}N^{1/n} = \\frac{u}{2} \\le H \\le \\frac{1}{2}N^{1/n}$を満たす。

よって$(2H)^n \\le N$が成り立つから、$R = 2,\\ o = N$として<!--ref:behrend-iwasawa-tower#thm-68-1|定理 {n}.1-->[定理 68.1](#thm-68-1)<!--/ref-->を適用し、得られた$S \\subseteq \\{0, \\dots, N - 1\\}$を平行移動して$A := \\{e + 1 : e \\in S\\} \\subseteq \\{1, \\dots, N\\}$とおく。$a_1 + a_3 = 2a_2$なら$2e_2 \\equiv e_1 + e_3 \\pmod N$より$e_1 = e_2 = e_3$、すなわち$a_1 = a_2 = a_3$である。また$n \\ge 2$と$H \\ge \\frac{1}{4}N^{1/n}$から、

$$
\\#A = \\#S \\ge \\frac{H^{n-2}}{n} \\ge \\frac{1}{n}\\left(\\frac{1}{4}N^{1/n}\\right)^{n-2} = \\frac{16}{n}\\,4^{-n} N^{1 - 2/n}
$$

を得る。ここで$n \\le \\sqrt{\\log N}$と$t > 0 \\implies e^t > t$より$\\frac{16}{n} > \\frac{1}{\\sqrt{\\log N}} > \\exp(-\\sqrt{\\log N})$、さらに$4^{-n} \\ge \\exp\\bigl(-(\\log 4)\\sqrt{\\log N}\\bigr)$、および$n > \\frac{1}{2}\\sqrt{\\log N}$より$N^{-2/n} > \\exp(-4\\sqrt{\\log N})$が成り立つ。$4 < e^2$すなわち$\\log 4 + 4 + 1 < 7$ゆえ、

$$
\\#A \\ge N \\exp\\bigl(-(\\log 4 + 4 + 1)\\sqrt{\\log N}\\bigr) \\ge N \\exp\\bigl(-7\\sqrt{\\log N}\\bigr)
$$

を得る。$\\blacksquare$

定数$7$は本書のこの簡明な再構成から得られる定数であり、1946年のベーレントの原論文[\`[Beh1946]\`](../references/bibliography.md#bib-beh1946)（pp. 331–332）では桁数と座標幅の選び方が異なるため定数も異なる。

---

<a id="sec-68-2"></a>
## §68.2 円分CM体と疎な無限素点

::: prereq
### 単元群の還元写像とオイラー関数 | <!--ref:dirichlet-characters#lem-44-2|第{n}章 補題 {n}.2-->[第44章 補題 44.2](./ch44-dirichlet-characters-and-l-functions.md#lem-44-2)<!--/ref-->
互いに素な法に対する中国剰余定理、および倍数法から約数法への単元群還元写像$U_{q_1} \\to U_{q_0}$の全射性。

### 補助法$18480 \\mid q_0$と虚$2$次体の素数分解 | <!--ref:prime-splitting-quadratic#thm-54-2|第{n}章 定理 {n}.2-->[第54章 定理 54.2](./ch54-prime-splitting-and-quadratic-laws.md#thm-54-2)<!--/ref-->・<!--ref:prime-splitting-quadratic#cor-54-1|系 {n}.1-->[系 54.1](./ch54-prime-splitting-and-quadratic-laws.md#cor-54-1)<!--/ref-->
虚$2$次体$K = \\mathbb{Q}(\\sqrt{-d})$（素数$d \\equiv q_0/2 - 1 \\pmod{q_0}$）の分解法則と、$p \\mid q_0$の完全分解。

### CM体・内在的複素共役と円分体の分解法則 | <!--ref:cm-fields-inert-primes#sec-55-1|第{n}章 §{n}.1-->[第55章 §55.1](./ch55-cm-fields-and-inert-primes.md#sec-55-1)<!--/ref-->・<!--ref:cm-fields-inert-primes#prop-55-1|命題 {n}.1-->[命題 55.1](./ch55-cm-fields-and-inert-primes.md#prop-55-1)<!--/ref-->・<!--ref:cm-fields-inert-primes#thm-55-1|定理 {n}.1-->[定理 55.1](./ch55-cm-fields-and-inert-primes.md#thm-55-1)<!--/ref-->
拡大体への複素埋め込みの延長、CM体の内在的複素共役$\\tau_E$の特徴づけ、および円分体における素数の分岐条件。

### CM型と不活性素数での損失付き付値下界 | <!--ref:cm-theta-behrend#def-66-1|第{n}章 定義 {n}.1-->[第66章 定義 66.1](./ch66-cm-theta-and-inert-divisibility.md#def-66-1)<!--/ref-->・<!--ref:cm-theta-behrend#sec-66-1|§{n}.1-->[§66.1](./ch66-cm-theta-and-inert-divisibility.md#sec-66-1)<!--/ref-->・<!--ref:inert-prime-divisibility#prop-67-2|第{n}章 命題 {n}.2-->[第67章 命題 67.2](./ch67-cm-normal-form-and-inert-divisibility.md#prop-67-2)<!--/ref-->
補助組$P = (q_0, d)$、円分CM体$E$（$\\sqrt{-d} \\notin \\mathbb{Q}(e(1/q_1))$）、CM型$\\Phi$、および不活性素数での主和。
:::

舞台を$\\{0, \\dots, o - 1\\}$から円分CM体$E = K(e(1/q_1))$のCM型$\\Phi = (\\mathbb{Z}/q_1\\mathbb{Z})^\\times$へと移そう。<!--ref:prime-splitting-quadratic#cor-54-1|第{n}章 系 {n}.1-->[第54章 系 54.1](./ch54-prime-splitting-and-quadratic-laws.md#cor-54-1)<!--/ref-->の条件$18480 \\mid q_0$より$2 \\mid q_0$かつ$3 \\mid q_0$であるから、$q_0$に$2$冪と$3$冪の積$D_s = 3\\ell_0 2^s$を掛けてレベルを$q_1 = D_s q_0$へ上げても素因数は増えない。$q_1$を割る素数は$q_0$を割る素数と一致し、後者はすべて$K$で分解する（逆に$K$の分解素数がすべて$q_0$を割るわけではない）。したがって$K$の不活性素数と分岐素数$d$はいずれも$q_1$と互いに素になる。

### 円分CM体のレベル構造と繊維

<a id="def-68-1"></a>
> **定義 68.1（円分CM体$E$の尺度$\\ell_0, D_s, q_1$と繊維$\\Phi_\\pm$）**
> 補助組$P = (q_0, d)$は$q_0 \\in \\mathbb{N}$、$18480 \\mid q_0$、$d \\equiv q_0/2 - 1 \\pmod{q_0}$を満たす素数とし、虚$2$次体を$K := \\mathbb{Q}(\\sqrt{-d})$、$\\iota_K\\colon K \\hookrightarrow \\mathbb{C}$を$\\iota_K(\\sqrt{-d}) := i\\sqrt{d}$と固定する。各整数$s \\in \\mathbb{N}$に対し、尺度$\\ell_0, D_s, q_1 \\in \\mathbb{N}$を
>
> $$
> \\begin{aligned}
> \\ell_0 &:= 3^{\\lfloor \\log_3 s \\rfloor + 4}, \\\\
> D_s &:= 3\\ell_0 2^s, \\\\
> q_1 &:= D_s q_0
> \\end{aligned}
> $$
>
> と定め、円分CM体$E := K\\bigl(e(1/q_1)\\bigr)$をとる。ここで$\\log_3 s := \\frac{\\log s}{\\log 3}$である。
>
> 1. 既約剰余類$\\sigma \\in \\Phi := (\\mathbb{Z}/q_1\\mathbb{Z})^\\times$に対し、$E$の複素埋め込み$\\iota_\\sigma\\colon E \\hookrightarrow \\mathbb{C}$を$\\iota_\\sigma|_K = \\iota_K$および$\\iota_\\sigma\\bigl(e(1/q_1)\\bigr) := e(\\sigma/q_1)$で定め、$\\Phi$を$E$のCM型と同一視する。
> 2. 法$q_0$への還元写像$\\Phi \\to (\\mathbb{Z}/q_0\\mathbb{Z})^\\times$における$+1$と$-1$の繊維をそれぞれ
>
>    $$
>    \\begin{aligned}
>    \\Phi_+ &:= \\bigl\\{\\sigma \\in \\Phi : \\sigma \\equiv 1 \\pmod{q_0}\\bigr\\}, \\\\
>    \\Phi_- &:= \\bigl\\{\\sigma \\in \\Phi : \\sigma \\equiv -1 \\pmod{q_0}\\bigr\\}
>    \\end{aligned}
>    $$
>
>    と定義する。

指数$\\lfloor\\log_3 s\\rfloor + 4$は$\\ell_0 \\ge 3^4 = 81$を保ちつつ$\\ell_0$を$s$の線形オーダーに押さえる。体$E$と繊維$\\Phi_\\pm$の基本構造を次の命題にまとめよう。

<a id="prop-68-1"></a>
> **命題 68.1（尺度評価・素因数一致・CM構造・繊維の個数）**
> 定義 68.1の記号と仮定のもとで、任意の$s \\in \\mathbb{N}$に対し次がすべて成り立つ。
>
> 1. **$\\ell_0$の線形範囲**：定義 68.1より$\\ell_0 \\ge 81$であり、さらに$27 s < \\ell_0 \\le 81 s$が成り立つ。
> 2. **素因数集合の一致と非分解素数の非整除性**：$q_1$を割り切る素数全体の集合は$q_0$を割り切る素数全体の集合に一致し、そのすべてが$K$で分解する。よって分岐素数$d$は$\\gcd(d, q_1) = 1$を満たし、$K$で不活性な任意の素数$p$も$\\gcd(p, q_1) = 1$を満たす。
> 3. **円分CM体$E$の次数とCM型$\\Phi$**：$K \\cap \\mathbb{Q}\\bigl(e(1/q_1)\\bigr) = \\mathbb{Q}$であり、$[E : \\mathbb{Q}] = 2\\varphi(q_1)$が成り立つ。$E$はCM体であり、各$\\sigma \\in \\Phi$に対する埋め込み$\\iota_\\sigma$とその複素共役$\\overline{\\iota_\\sigma} = \\iota_\\sigma \\circ \\tau_E$の全体が、$E$の複素埋め込み全体$2\\varphi(q_1)$個を漏れなく重複なく尽くす。
> 4. **繊維が交わらないことと要素数**：$\\Phi_+ \\cap \\Phi_- = \\emptyset$であり、
>
>    $$
>    \\begin{aligned}
>    \\#\\Phi_+ = \\#\\Phi_- &= D_s, \\\\
>    \\#\\Phi = \\varphi(q_1) &= D_s\\,\\varphi(q_0)
>    \\end{aligned}
>    $$
>
>    が成り立つ。

**証明.** **(1)** $s \\in \\mathbb{N}$より$\\lfloor \\log_3 s \\rfloor \\ge 0$ゆえ定義 68.1から$\\ell_0 = 3^{\\lfloor \\log_3 s \\rfloor + 4} \\ge 3^4 = 81$であり、また$\\log_3 s - 1 < \\lfloor \\log_3 s \\rfloor \\le \\log_3 s$より$3$を底に指数をとれば$27 s < \\ell_0 \\le 81 s$を得る。

**(2)** $18480 \\mid q_0$より$2 \\mid q_0$かつ$3 \\mid q_0$であり、$D_s = 3\\ell_0 2^s$は$2$と$3$のみの積ゆえ$q_1 = D_s q_0$と$q_0$の素因数集合は一致する。<!--ref:prime-splitting-quadratic#cor-54-1|第{n}章 系 {n}.1-->[第54章 系 54.1](./ch54-prime-splitting-and-quadratic-laws.md#cor-54-1)<!--/ref--> (2)より$q_0$の素因数はすべて$K$で分解するため、分岐素数$d$と任意の不活性素数$p$は$q_1$を割らず$\\gcd(d, q_1) = \\gcd(p, q_1) = 1$となる。

**(3)** 円分体$K_{q_1} := \\mathbb{Q}\\bigl(e(1/q_1)\\bigr)$については、**ジェームズ・ミルン**（James S. Milne）の講義録[\`[Milne20]\`](../references/bibliography.md#bib-milne20) Theorem 6.4 により$[K_{q_1} : \\mathbb{Q}] = \\varphi(q_1)$であり、原始$q_1$乗根$e(1/q_1)$の$\\mathbb{Q}$上の最小多項式は円分多項式$\\Phi_{q_1}(T) \\in \\mathbb{Z}[T]$である（本書<!--ref:cm-fields-inert-primes#sec-55-2|第{n}章 §{n}.2-->[第55章 §55.2](./ch55-cm-fields-and-inert-primes.md#sec-55-2)<!--/ref-->参照）。また<!--ref:cm-fields-inert-primes#thm-55-1|第{n}章 定理 {n}.1-->[第55章 定理 55.1](./ch55-cm-fields-and-inert-primes.md#thm-55-1)<!--/ref--> (2)より$d \\nmid q_1$は$K_{q_1}$で不分岐であるのに対し、$K$では$d$が分岐指数$2$をもつことから（<!--ref:prime-splitting-quadratic#thm-54-2|第{n}章 定理 {n}.2-->[第54章 定理 54.2](./ch54-prime-splitting-and-quadratic-laws.md#thm-54-2)<!--/ref--> (3)）、<!--ref:cm-theta-behrend#sec-66-1|第{n}章 §{n}.1-->[第66章 §66.1](./ch66-cm-theta-and-inert-divisibility.md#sec-66-1)<!--/ref-->で$\\sqrt{-d}$がこの円分体に入らないことを示した非分岐性の証明により、$K \\subseteq K_{q_1}$とはなり得ない。$[K : \\mathbb{Q}] = 2$ゆえ$K \\cap K_{q_1} = \\mathbb{Q}$である。

もし$\\Phi_{q_1}(T)$が$K[T]$で非自明なモニック因子$g(T) \\mid \\Phi_{q_1}(T)$をもてば、$g$の複素根はすべて$K_{q_1}$に属するから$g$の各係数も$K_{q_1}$に入り、よって$K \\cap K_{q_1} = \\mathbb{Q}$に落ちて$\\Phi_{q_1}$の$\\mathbb{Q}$上既約性に反する。ゆえに$[E : K] = \\deg\\Phi_{q_1} = \\varphi(q_1)$、すなわち$[E : \\mathbb{Q}] = 2\\varphi(q_1)$となる。

各$\\sigma \\in \\Phi$に対し$\\Phi_{q_1}(e(\\sigma/q_1)) = 0$ゆえ、$\\iota_\\sigma\\colon E \\hookrightarrow \\mathbb{C}$は$\\iota_K$を保つ全$\\varphi(q_1)$個の異なる埋め込みを与える。ここで$E$の自己同型$\\tau_E$を$\\tau_E(e(1/q_1)) = e(-1/q_1)$、$\\tau_E(\\sqrt{-d}) = -\\sqrt{-d}$で定めると、任意の複素埋め込み$\\iota\\colon E \\hookrightarrow \\mathbb{C}$において$\\iota(e(1/q_1))$は絶対値$1$で$\\iota(\\sqrt{-d}) = \\pm i\\sqrt{d}$は純虚数ゆえ、$\\tau_E$は全埋め込みで通常の複素共役と$\\iota \\circ \\tau_E = \\overline{\\iota}$のように可換になる。したがって固定体$F := E^+ = \\operatorname{Fix}_E(\\tau_E)$のすべての複素埋め込みは$E$へ延長できること（<!--ref:cm-fields-inert-primes#sec-55-1|第{n}章 §{n}.1-->[第55章 §55.1](./ch55-cm-fields-and-inert-primes.md#sec-55-1)<!--/ref-->）から、$E^+$の元はどの複素埋め込みでも実数へ写り$E^+$は総実体である。一方、$E$のどの複素埋め込みでも$\\sqrt{-d}$の像は実数でないため$E$は総虚体であり、<!--ref:cm-fields-inert-primes#prop-55-1|第{n}章 命題 {n}.1-->[第55章 命題 55.1](./ch55-cm-fields-and-inert-primes.md#prop-55-1)<!--/ref--> (2)より$E$はCM体をなす。そして$\\overline{\\iota_\\sigma} = \\iota_\\sigma \\circ \\tau_E$は$K$上で$\\overline{\\iota_K} \\ne \\iota_K$に一致するため、$\\{\\iota_\\sigma\\}$と$\\{\\overline{\\iota_\\sigma}\\}$は交わらず全$2\\varphi(q_1)$個の埋め込みを尽くす。

**(4)** $q_0 \\ge 18480 > 2$ゆえ$1 \\not\\equiv -1 \\pmod{q_0}$であり、$\\Phi_+ \\cap \\Phi_- = \\emptyset$である。還元準同型$\\pi\\colon (\\mathbb{Z}/q_1\\mathbb{Z})^\\times \\to (\\mathbb{Z}/q_0\\mathbb{Z})^\\times$は<!--ref:dirichlet-characters#lem-44-2|第{n}章 補題 {n}.2-->[第44章 補題 44.2](./ch44-dirichlet-characters-and-l-functions.md#lem-44-2)<!--/ref--> (2)より全射であり、また(2)から任意の整数$a$で$\\gcd(a, q_1) = 1 \\iff \\gcd(a, q_0) = 1$が成り立つ。したがって$a_0 \\equiv \\pm 1 \\pmod{q_0}$の法$q_1$の代表元$a_0 + k q_0$（$0 \\le k < D_s$）はすべて$(\\mathbb{Z}/q_1\\mathbb{Z})^\\times$に入り、$\\#\\Phi_+ = \\#\\Phi_- = \\#\\ker\\pi = D_s$および$\\varphi(q_1) = D_s\\,\\varphi(q_0)$を得る。$\\blacksquare$

なお<!--ch:inert-prime-divisibility-->[第67章](./ch67-cm-normal-form-and-inert-divisibility.md)<!--/ch-->の相手座標$-p^e\\tau$は、不活性素数$p$（$\\gcd(p, q_1) = 1$）に対応する算術フロベニウス作用（$e(1/q_1) \\mapsto e(p/q_1),\\ \\sqrt{-d} \\mapsto -\\sqrt{-d}$）の正奇数$e$乗と内在的複素共役$\\tau_E$の合成が$K$を固定して$\\iota_K$を保ちつつ$e(1/q_1) \\mapsto e(-p^e/q_1)$へ写すことから、$\\Phi$上に$\\tau \\mapsto -p^e\\tau \\pmod{q_1}$として誘導される。

### 疎な集合の定義と衝突回数の制御

「長さ$\\ell_0$の有限軌道区間に$T$の元が$3$時刻同時には入れない」という条件を定式化しよう。サーナウ[\`[Ser26]\`](../references/bibliography.md#bib-ser26)では厳密には条件(2)のみを\`New.Parameters.IsSparse\`と呼び、条件(1)の$T \\subseteq \\Phi_-$は\`New.Data.placeClass_of_mem_bPlaces\`という別条件として与えられるが、本書では記述を簡潔にするためこの両条件を合わせて「疎」と呼ぶ。

<a id="def-68-2"></a>
> **定義 68.2（上限$L$までの疎集合）**
> 定義 68.1の記号のもとで、各素数$\\ell \\in \\mathcal{P}$に対し$q_1$から$\\ell$冪部分をすべて取り除いた正整数を
>
> $$
> q_1^{(\\ell)} := \\frac{q_1}{\\ell^{\\nu_\\ell(q_1)}}
> $$
>
> と定める。部分集合$T \\subseteq \\Phi$と非負整数$L \\in \\mathbb{Z}_{\\ge 0}$に対し、$T$が**上限$L$まで疎**（$L$-sparse）であるとは、次の$2$条件をともに満たすことをいう：
>
> 1. **繊維条件**：$T \\subseteq \\Phi_-$である（任意の$\\sigma \\in T$が$\\sigma \\equiv -1 \\pmod{q_0}$を満たす）。
> 2. **軌道衝突排除**：$L$以下のすべての素数$\\ell \\le L$、$0 < i < j < \\ell_0$を満たすすべての整数$i, j$、相異なるとは限らない任意の$3$元$\\sigma, \\tau, \\rho \\in T$、および独立に選んだ任意の複号$\\varepsilon_1, \\varepsilon_2 \\in \\{+1, -1\\}$に対して、次の$2$つの合同式
>
>    $$
>    \\begin{aligned}
>    \\tau\\sigma^{-1} &\\equiv \\varepsilon_1 \\ell^i \\pmod{q_1^{(\\ell)}}, \\\\
>    \\rho\\sigma^{-1} &\\equiv \\varepsilon_2 \\ell^j \\pmod{q_1^{(\\ell)}}
>    \\end{aligned} \\tag{68.3}
>    $$
>
>    が**同時には成り立たない**。

この定義では$\\ell \\le L$のすべての素数に条件(2)を課しているが、$q_1^{(\\ell)}$で$\\ell$冪部分を除いてあるため$\\ell \\mid q_1$でも$\\gcd(\\ell, q_1^{(\\ell)}) = 1$となり$\\ell^i$は法$q_1^{(\\ell)}$の単元になる。一方、$K$の不活性素数$p$は命題 68.1 (2)より$p \\nmid q_1$すなわち$\\nu_p(q_1) = 0$であるから、$q_1^{(p)} = q_1$となり元の法を一切削らずに済む<!--mn:mn-68-2-->。

::: margin mn-68-2 | 法から素数の冪を取り除く理由 | 元の法を一切削らずに済む
不活性素数$p$では$q_1^{(p)} = q_1$ですが、$\\ell \\mid q_1$となる素数にも同じ定義を当てはめておくと、$\\ell = 2$では奇数因子$3\\ell_0$が、$\\ell = 3, 5, \\dots$では$2$冪因子$2^{s + \\nu_2(q_0)}$が$q_1^{(\\ell)}$にそのまま残り、次節の位数評価を全素数$\\ell \\le L$へ適用できます。
:::

また$\\sigma, \\tau, \\rho \\in T$は相異を要求せず、$\\varepsilon_1, \\varepsilon_2 \\in \\{\\pm 1\\}$も独立に選べる点に注意しよう。この条件から不活性素数の衝突回数がどう制御されるかを確かめる。

<a id="lem-68-2"></a>
> **補題 68.2（不活性素数軌道における衝突回数の制御）**
> 定義 68.1および定義 68.2の記号のもとで、$T \\subseteq \\Phi_-$が上限$L$まで疎であるとする。さらに$p \\le L$を$K$で不活性な素数とする（命題 68.1 (2)より$\\gcd(p, q_1) = 1$である）。
>
> 1. もし$p \\equiv 1 \\pmod{q_0}$ならば、すべての$e \\in \\mathbb{N}$とすべての$\\tau \\in T$に対して$-p^e\\tau \\in \\Phi_+$（よって$-p^e\\tau \\notin T$）が成り立ち、衝突は$1$つも起きない。
> 2. 各$\\sigma \\in T$に対して$1 \\le i < \\ell_0$かつ$-p^i\\sigma \\in T$となる整数$i$は高々$1$個に限られる。とくに、正奇数$1 \\le e < \\ell_0$にわたる衝突対の総数は
>
>    $$
>    \\sum_{\\substack{1 \\le e < \\ell_0 \\\\ 2 \\nmid e}} \\#\\bigl\\{\\tau \\in T : -p^e\\tau \\in T\\bigr\\} \\le \\#T
>    $$
>
>    を満たす。
> 3. 任意の正奇数$e$で$1 \\le e < \\ell_0/2$を満たすものを固定すると、集合$A_1 := \\{\\tau \\in T : -p^e\\tau \\in T\\}$は$\\#A_1 \\le \\lfloor \\#T / 2 \\rfloor$を満たす。したがって少なくとも$\\lceil \\#T / 2 \\rceil$個の座標$\\tau \\in T$において相手$-p^e\\tau$は$T$の外にある。

**証明.** **(1)** $\\tau \\in T \\subseteq \\Phi_-$と$p \\equiv 1 \\pmod{q_0}$より$-p^e\\tau \\equiv -(1)^e(-1) = +1 \\pmod{q_0}$、すなわち$-p^e\\tau \\in \\Phi_+$である。命題 68.1 (4)の$\\Phi_+ \\cap \\Phi_- = \\emptyset$より$-p^e\\tau \\notin T$となる。

**(2)** $p \\nmid q_1$より$q_1^{(p)} = q_1$である。ある$\\sigma \\in T$と$1 \\le i < j < \\ell_0$が$-p^i\\sigma \\in T$かつ$-p^j\\sigma \\in T$を満たしたとすれば、$\\tau := -p^i\\sigma \\in T$、$\\rho := -p^j\\sigma \\in T$とおいて

$$
\\begin{aligned}
\\tau\\sigma^{-1} &\\equiv -p^i \\pmod{q_1}, \\\\
\\rho\\sigma^{-1} &\\equiv -p^j \\pmod{q_1}
\\end{aligned}
$$

が（$\\varepsilon_1 = \\varepsilon_2 = -1$で）同時に成り立ち、定義 68.2 (2)に反する。ゆえに各$\\sigma \\in T$ごとに$-p^i\\sigma \\in T$となる$1 \\le i < \\ell_0$は高々$1$個しかなく、和の順序を入れ替えて

$$
\\sum_{\\substack{1 \\le e < \\ell_0 \\\\ 2 \\nmid e}} \\#\\bigl\\{\\tau \\in T : -p^e\\tau \\in T\\bigr\\} = \\sum_{\\tau \\in T} \\#\\bigl\\{1 \\le e < \\ell_0 : 2 \\nmid e,\\ -p^e\\tau \\in T\\bigr\\} \\le \\#T
$$

を得る。

**(3)** $1 \\le e < \\ell_0/2$とし、$A_1 := \\{\\tau \\in T : -p^e\\tau \\in T\\}$、$A_2 := \\{-p^e\\tau : \\tau \\in A_1\\} \\subseteq T$とおく。$\\tau \\mapsto -p^e\\tau$は$\\Phi$上の全単射ゆえ$\\#A_2 = \\#A_1$である。もし$\\sigma \\in A_1 \\cap A_2$ならばある$\\tau_0 \\in A_1 \\subseteq T$で$\\sigma = -p^e\\tau_0$と書け、さらに$\\rho := -p^e\\sigma = p^{2e}\\tau_0 \\in T$となる。このとき$i := e$、$j := 2e$は$0 < i < j < \\ell_0$を満たし、

$$
\\begin{aligned}
\\sigma\\tau_0^{-1} &\\equiv -p^i \\pmod{q_1}, \\\\
\\rho\\tau_0^{-1} &\\equiv +p^j \\pmod{q_1}
\\end{aligned}
$$

が$\\varepsilon_1 = -1,\\ \\varepsilon_2 = +1$として同時に成立し、定義 68.2 (2)が課す軌道衝突排除の条件に反する<!--mn:mn-68-3-->。よって$A_1 \\cap A_2 = \\emptyset$であり、$2\\#A_1 = \\#A_1 + \\#A_2 \\le \\#T$より$\\#A_1 \\le \\lfloor \\#T / 2 \\rfloor$、$\\#(T \\setminus A_1) \\ge \\lceil \\#T / 2 \\rceil$を得る。$\\blacksquare$

::: margin mn-68-3 | 符号独立性の役割 | 軌道衝突排除の条件に反する
補題 68.2 (3)の証明では$\\sigma\\tau_0^{-1} \\equiv -p^e$と$\\rho\\tau_0^{-1} \\equiv +p^{2e}$のように符号が逆転します。定義 68.2で$\\varepsilon_1, \\varepsilon_2 \\in \\{\\pm 1\\}$を独立に許しておいたおかげで、$-p^e$の$2$回適用による$+p^{2e}$への衝突も排除できます。
:::

これで冒頭で見た衝突の扱いも整理できた。$p = 23$は$5 \\mid q_0$で正奇数冪が$-1$にならず$\\Phi_-$への制限だけで衝突が消える一方、正奇数$e$で$p^e \\equiv -1 \\pmod{q_0}$となって$-p^e\\tau \\in \\Phi_-$に戻る不活性素数$p \\le L$に対しても（<!--ex:behrend-iwasawa-tower#exr-68-2|問題 {n}.2-->[問題 68.2](../exercises/ex68.md#exr-68-2)<!--/ex-->参照）、補題 68.2により$2e < \\ell_0$での衝突座標数は$\\#T$の半数以下に抑えられる。

---

<a id="sec-68-3"></a>
## §68.3 疎な無限素点集合の明示構成

::: prereq
### 算術の基本定理と$p$-進付値$\\nu_p(n)$ | <!--ref:arithmetic-abel#thm-2-1|第{n}章 定理 {n}.1-->[第2章 定理 2.1](./ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->
整数の素因数分解の一意性と$p$-進付値$\\nu_p$の加法性$\\nu_p(mn) = \\nu_p(m) + \\nu_p(n)$。

### 乗法位数と中国剰余定理 | <!--ref:dirichlet-characters#lem-44-1|第{n}章 補題 {n}.1-->[第44章 補題 44.1](./ch44-dirichlet-characters-and-l-functions.md#lem-44-1)<!--/ref-->・<!--ref:dirichlet-characters#lem-44-2|補題 {n}.2-->[補題 44.2](./ch44-dirichlet-characters-and-l-functions.md#lem-44-2)<!--/ref-->
単元群の乗法位数$d = \\operatorname{ord}(g)$の性質（$g^m = 1 \\iff d \\mid m$）と中国剰余定理。

### 重み付き線形関係を避ける球面構成 | <!--ref:behrend-iwasawa-tower#thm-68-1|定理 {n}.1-->[定理 68.1](#thm-68-1)<!--/ref-->
$(RH)^n \\le o$のもとで大きさ$\\ge H^n/(n H^2)$の集合$S \\subseteq \\{0, \\dots, o - 1\\}$を構成する定理。

### 円分レベル$q_1$と疎性条件 | <!--ref:behrend-iwasawa-tower#prop-68-1|命題 {n}.1-->[命題 68.1](#prop-68-1)<!--/ref-->・<!--ref:behrend-iwasawa-tower#def-68-2|定義 {n}.2-->[定義 68.2](#def-68-2)<!--/ref-->
$q_1 = 3\\ell_0 2^s q_0$の構造、繊維$\\Phi_-$、および法$q_1^{(\\ell)}$での疎性条件。
:::

次に、定義 68.2を満たす大きな集合$T \\subseteq \\Phi_-$を明示的に構成しよう。定理 68.1が与える指数集合$S$を$(\\mathbb{Z}/q_1\\mathbb{Z})^\\times$の部分集合$T$へ移すには、繊維$\\Phi_+$に属する元$g \\in \\Phi_+$（一般に単元群$(\\mathbb{Z}/q_1\\mathbb{Z})^\\times$全体の生成元とは限らない）をひとつ選び、マイナスを付けて

$$
T := \\bigl\\{-g^e \\bmod q_1 : e \\in S\\bigr\\} \\subseteq \\Phi_-
$$

と配置すればよい。

この$g$に課したい条件は$3$つある。第$1$に、$T \\subseteq \\Phi_-$のため$g \\equiv 1 \\pmod{q_0}$であること。第$2$に、$\\ell = 2$の法$q_1^{(2)}$に$3\\ell_0$が残るから、$g \\equiv 1 \\pmod{3\\ell_0}$であること。第$3$に、奇数$\\ell \\ge 3$の法$q_1^{(\\ell)}$には$2^s \\cdot 2^{\\nu_2(q_0)}$が残るから、そこで$g$がちょうど位数$2^s$をもつこと。この$3$条件に合う一例が

$$
g := 1 + 3\\ell_0 q_0
$$

である。

### $2$進および$3$進の冪乗付値公式

元$g = 1 + 3\\ell_0 q_0$の乗法位数と、$\\ell = 2$および奇数$\\ell \\ge 3$に対する疎性排除で使う付値公式を証明しよう。

<a id="lem-68-3"></a>
> **補題 68.3（$2$進および$3$進の冪乗付値公式と乗法位数）**
>
> 1. **$\\nu_2(y - 1) \\ge 2$のときの$2$-進付値（LTE の $p = 2$ 版）**
>    整数$y > 1$が$\\nu_2(y - 1) \\ge 2$（すなわち$y \\equiv 1 \\pmod 4$）を満たすとき、すべての自然数$m \\in \\mathbb{N}$に対して
>
>    $$
>    \\nu_2(y^m - 1) = \\nu_2(y - 1) + \\nu_2(m)
>    $$
>
>    が成り立つ。とくに定義 68.1の$q_0$（$v := \\nu_2(q_0) \\ge 4$）と$g := 1 + 3\\ell_0 q_0$に対して、$\\nu_2(g - 1) = v$、$g \\bmod 2^{s+v}$および$g \\bmod q_1$の乗法位数はともにちょうど$2^s$であり、任意の整数$e, e' \\in \\mathbb{Z}_{\\ge 0}$に対し
>
>    $$
>    g^e \\equiv g^{e'} \\pmod{2^{s+v}} \\iff e \\equiv e' \\pmod{2^s}.
>    $$
>
> 2. **奇数$\\ell \\ge 3$での$\\nu_2(\\ell^{2i} - 1)$の分解**
>    任意の奇数$\\ell \\ge 3$と任意の自然数$i \\in \\mathbb{N}$に対して、
>
>    $$
>    \\nu_2(\\ell^{2i} - 1) = \\nu_2(\\ell - 1) + \\nu_2(\\ell + 1) + \\nu_2(i)
>    $$
>
>    が成り立ち、さらに$2^{\\nu_2(\\ell^{2i} - 1)} \\le 2i(\\ell + 1)$を満たす。
>
> 3. **$\\nu_3(4^m - 1)$と法$3\\ell_0$での$4$の位数**
>    すべての自然数$m \\in \\mathbb{N}$に対して$\\nu_3(4^m - 1) = 1 + \\nu_3(m)$が成り立つ。したがって$\\ell_0 = 3^a$（$a := \\lfloor\\log_3 s\\rfloor + 4 \\ge 4$）に対し、$4 \\bmod 3\\ell_0$の乗法位数はちょうど$\\ell_0$である（$4^i \\equiv 1 \\pmod{3\\ell_0} \\iff \\ell_0 \\mid i$）。

**証明.** **(1)** まず$\\nu_2(z - 1) = h \\ge 2$の整数$z > 1$（$z = 1 + 2^h u$、$u$は奇数）を$2$乗すると、

$$
z^2 - 1 = (z - 1)(z + 1) = 2^{h+1} u(1 + 2^{h-1}u)
$$

となる。$h \\ge 2$より$1 + 2^{h-1}u$は奇数ゆえ$\\nu_2(z^2 - 1) = \\nu_2(z - 1) + 1$を得る。このように二乗のたびに二進付値がひとつ増える<!--mn:mn-68-4-->。また奇数$c \\in \\mathbb{N}$に対しては$z^c - 1 = (z - 1)\\sum_{r=0}^{c-1} z^r$で$\\sum_{r=0}^{c-1} z^r \\equiv c \\equiv 1 \\pmod 2$ゆえ$\\nu_2(z^c - 1) = \\nu_2(z - 1)$となる。

::: margin mn-68-4 | 二乗で付値が増える条件 | 二乗のたびに二進付値がひとつ増える
$y = 3$（$\\nu_2(3 - 1) = 1$）のとき、$3 + 1 = 4 = 2^2$となるため$3^2 - 1 = 8$は付値が$2$も跳ね上がります。$\\nu_2(y - 1) \\ge 2$なら$y + 1 \\equiv 2 \\pmod 4$に固定されるため、二乗のたびに$2$-進付値が正確に$1$だけ増えます。
:::

任意の$m \\in \\mathbb{N}$を$m = 2^t c$（$t = \\nu_2(m)$、$c$は奇数）と書けば、

$$
\\nu_2(y^m - 1) = \\nu_2\\bigl((y^{2^t})^c - 1\\bigr) = \\nu_2(y^{2^t} - 1) = \\nu_2(y - 1) + t = \\nu_2(y - 1) + \\nu_2(m)
$$

を得る（$t$に関する帰納法）。$g = 1 + 3\\ell_0 q_0$では$3\\ell_0$が奇数で$v = \\nu_2(q_0) \\ge 4$ゆえ$\\nu_2(g - 1) = v \\ge 4 \\ge 2$となり、任意の$m \\in \\mathbb{N}$で

$$
g^m \\equiv 1 \\pmod{2^{s+v}} \\iff v + \\nu_2(m) \\ge s + v \\iff 2^s \\mid m
$$

が成り立つ。よって$\\operatorname{ord}_{(\\mathbb{Z}/2^{s+v}\\mathbb{Z})^\\times}(g) = 2^s$である。さらに$q_1 = 2^{s+v} q_{\\mathrm{odd}}$（$q_{\\mathrm{odd}} := 3\\ell_0 (q_0 / 2^v)$は奇数）と分解すると、$g \\equiv 1 \\pmod{q_{\\mathrm{odd}}}$ゆえ法$q_{\\mathrm{odd}}$での位数は$1$であり、中国剰余定理（<!--ref:dirichlet-characters#lem-44-2|第{n}章 補題 {n}.2-->[第44章 補題 44.2](./ch44-dirichlet-characters-and-l-functions.md#lem-44-2)<!--/ref--> (1)）から$g \\bmod q_1$の乗法位数も正確に$2^s$になる。また$e, e' \\in \\mathbb{Z}_{\\ge 0}$については対称性より$e \\ge e'$としてよく、$e = e'$は自明、$e > e'$では$g^e - g^{e'} = g^{e'}(g^{e - e'} - 1)$と$\\gcd(g, 2) = 1$および<!--ref:dirichlet-characters#lem-44-1|第{n}章 補題 {n}.1-->[第44章 補題 44.1](./ch44-dirichlet-characters-and-l-functions.md#lem-44-1)<!--/ref--> (1)より$g^e \\equiv g^{e'} \\pmod{2^{s+v}} \\iff e \\equiv e' \\pmod{2^s}$が従う。

**(2)** 奇数$\\ell \\ge 3$では連続する正偶数$\\ell - 1,\\ \\ell + 1$の片方の$2$-進付値が$1$、他方が$2$以上ゆえ$\\nu_2(\\ell^2 - 1) = \\nu_2(\\ell - 1) + \\nu_2(\\ell + 1) \\ge 3 \\ge 2$となる。よって(1)を$y = \\ell^2,\\ m = i$に適用すれば

$$
\\nu_2(\\ell^{2i} - 1) = \\nu_2(\\ell - 1) + \\nu_2(\\ell + 1) + \\nu_2(i)
$$

を得る。さらに連続偶数の片方の$2$-部分は$2$、他方の$2$-部分は$\\ell + 1$以下、$2^{\\nu_2(i)} \\le i$であるから、$2^{\\nu_2(\\ell^{2i} - 1)} \\le 2(\\ell + 1)i = 2i(\\ell + 1)$となる。

**(3)** $\\nu_3(z - 1) = h \\ge 1$の整数$z > 1$（$z = 1 + 3^h u$、$3 \\nmid u$）を$3$乗すると$z^3 - 1 = 3^{h+1} u(1 + 3^h u + 3^{2h-1} u^2)$となり、$2h - 1 \\ge 1$より$\\nu_3(z^3 - 1) = \\nu_3(z - 1) + 1$を得る。また$3 \\nmid c$では$\\sum_{r=0}^{c-1} z^r \\equiv c \\not\\equiv 0 \\pmod 3$ゆえ$\\nu_3(z^c - 1) = \\nu_3(z - 1)$である。$m = 3^t c$（$t = \\nu_3(m),\\ 3 \\nmid c$）と$z = 4$（$\\nu_3(4 - 1) = 1$）から$\\nu_3(4^m - 1) = 1 + \\nu_3(m)$となり、$3\\ell_0 = 3^{a+1}$より$4 \\bmod 3\\ell_0$の位数は$\\ell_0$である。$\\blacksquare$

### 疎集合の明示構成定理と有限パラメータでの検算

次の定理はサーナウ[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`Parameters.exists_large_isSparse\`に該当する。

<a id="thm-68-2"></a>
> **定理 68.2（疎な無限素点集合の明示構成）**
> 定義 68.1の補助組$P = (q_0, d)$（$v := \\nu_2(q_0) \\ge 4$）のもとで、$H, n, s \\in \\mathbb{N}$および$L \\in \\mathbb{Z}_{\\ge 0}$が$2$つの条件
>
> $$
> (2\\ell_0 H)^n \\le 2^s \\qquad \\text{かつ} \\qquad 2\\ell_0(L + 1) < 2^s \\tag{68.4}
> $$
>
> を満たすとする。$R := 2\\ell_0 \\ge 2$、$o := 2^s$として定理 68.1が与える集合$S \\subseteq \\{0, 1, \\dots, 2^s - 1\\}$をとり、$g := 1 + 3\\ell_0 q_0$を用いて
>
> $$
> T := \\bigl\\{-g^e \\bmod q_1 : e \\in S\\bigr\\} \\subseteq \\Phi
> $$
>
> と定める。このとき$T$は上限$L$まで疎であり、かつ要素数の下界
>
> $$
> \\#T = \\#S \\ge \\frac{H^n}{n H^2}
> $$
>
> を満たす。

**証明.** **(1) 繊維条件$T \\subseteq \\Phi_-$と単射性.**
$g \\equiv 1 \\pmod{q_0}$より$\\gcd(g, q_0) = 1$、命題 68.1 (2)より$\\gcd(g, q_1) = 1$であるから、$e \\in S$に対し$-g^e \\bmod q_1 \\in \\Phi$かつ$-g^e \\equiv -1 \\pmod{q_0}$すなわち$T \\subseteq \\Phi_-$が成り立つ。さらに$2^{s+v} \\mid q_1$であるから、$e, e' \\in S \\subseteq \\{0, \\dots, 2^s - 1\\}$で$-g^e \\equiv -g^{e'} \\pmod{q_1}$なら$g^e \\equiv g^{e'} \\pmod{2^{s+v}}$、補題 68.3 (1)より$e \\equiv e' \\pmod{2^s}$すなわち$e = e'$となる。よって$e \\mapsto -g^e \\bmod q_1$は単射であり、<!--ref:behrend-iwasawa-tower#thm-68-1|定理 {n}.1-->[定理 68.1](#thm-68-1)<!--/ref--> (1)から$\\#T = \\#S \\ge H^n/(n H^2)$を得る。

**(2) 軌道衝突の排除.**
背理法により、ある素数$\\ell \\le L$、$0 < i < j < \\ell_0$、元$\\sigma = -g^{e_1},\\ \\tau = -g^{e_2},\\ \\rho = -g^{e_3} \\in T$（$e_1, e_2, e_3 \\in S$）、および複号$\\varepsilon_1, \\varepsilon_2 \\in \\{\\pm 1\\}$に対して式\`(68.3)\`が同時に成り立つと仮定する。$\\gcd(g, q_1) = 1$かつ$q_1^{(\\ell)} \\mid q_1$より$g \\bmod q_1^{(\\ell)}$は法$q_1^{(\\ell)}$の単元であるから、負の整数$m < 0$に対しても法$q_1^{(\\ell)}$での乗法逆元$g^{-1}$を用いて$g^m := (g^{-1})^{-m} \\bmod q_1^{(\\ell)}$と定めれば、

$$
\\begin{aligned}
g^{e_2 - e_1} &\\equiv \\varepsilon_1 \\ell^i \\pmod{q_1^{(\\ell)}}, \\\\
g^{e_3 - e_1} &\\equiv \\varepsilon_2 \\ell^j \\pmod{q_1^{(\\ell)}}
\\end{aligned}
$$

が成り立つ。素数$\\ell$の偶奇で分ける。

- **場合1：$\\ell = 2$のとき.**
  $3\\ell_0 \\mid q_1^{(2)}$かつ$g \\equiv 1 \\pmod{3\\ell_0}$であるから、第$1$式より$1 \\equiv \\varepsilon_1 2^i \\pmod{3\\ell_0}$、両辺を$2$乗して$4^i \\equiv 1 \\pmod{3\\ell_0}$を得る。補題 68.3 (3)より$\\ell_0 \\mid i$となり、$0 < i < \\ell_0$に矛盾する。
- **場合2：奇素数$\\ell \\ge 3$のとき.**
  $2^{s+v} \\mid q_1^{(\\ell)}$であるから、上の$2$式を法$2^{s+v}$へ落として整理すると

  $$
  \\begin{aligned}
  g^{e_2} &\\equiv \\varepsilon_1 \\ell^i g^{e_1} \\pmod{2^{s+v}}, \\\\
  g^{e_3} &\\equiv \\varepsilon_2 \\ell^j g^{e_1} \\pmod{2^{s+v}}
  \\end{aligned}
  $$

  を得る。第$1$式を$2j$乗、第$2$式を$2i$乗すると符号$\\varepsilon_1^{2j} = \\varepsilon_2^{2i} = 1$が消え、

  $$
  \\begin{aligned}
  g^{2j e_2} &\\equiv \\ell^{2ij} g^{2j e_1} \\pmod{2^{s+v}}, \\\\
  g^{2i e_3} &\\equiv \\ell^{2ij} g^{2i e_1} \\pmod{2^{s+v}}
  \\end{aligned}
  $$

  となる。第$1$式に$g^{2i e_1}$、第$2$式に$g^{2j e_1}$を掛けると右辺がともに$\\ell^{2ij} g^{2(i + j)e_1}$となって一致し、$g^{2j e_2 + 2i e_1} \\equiv g^{2j e_1 + 2i e_3} \\pmod{2^{s+v}}$を得る。$g^{2i e_1}$を約して$g^{2j e_2} \\equiv g^{2(j - i)e_1 + 2i e_3} \\pmod{2^{s+v}}$となり、補題 68.3 (1)より

  $$
  2j\\,e_2 \\equiv 2(j - i)e_1 + 2i\\,e_3 \\pmod{2^s}
  $$

  を得る。こうして指数の重み付き合同式に帰着できる<!--mn:mn-68-5-->。係数$\\alpha := 2(j - i)$、$\\alpha' := 2i$とおけば$0 < i < j < \\ell_0$より$\\alpha, \\alpha' \\in \\mathbb{N}$かつ$\\alpha + \\alpha' = 2j < 2\\ell_0 = R$であるから、<!--ref:behrend-iwasawa-tower#thm-68-1|定理 {n}.1-->[定理 68.1](#thm-68-1)<!--/ref--> (2)より$e_1 = e_2 = e_3$が従う。

  ::: margin mn-68-5 | 符号と素数冪の消去 | 指数の重み付き合同式に帰着できる
  $2j$乗と$2i$乗の組を選ぶことで、複号$\\varepsilon_1, \\varepsilon_2$を偶数乗で$+1$へ消去すると同時に、$\\ell^{2ij}$のべきを一致させて消去しています。この操作で$e_1, e_2, e_3$の指数関係が定理 68.1の形に落ちます。
  :::

  この値を第$1$の合同式$\\pmod{2^{s+v}}$へ戻すと$\\varepsilon_1 \\ell^i \\equiv 1 \\pmod{2^{s+v}}$、$2$乗して（$2^{s+1} \\mid 2^{s+v}$より）$\\ell^{2i} \\equiv 1 \\pmod{2^{s+1}}$、すなわち$\\nu_2(\\ell^{2i} - 1) \\ge s + 1$となる。しかし補題 68.3 (2)と$i < \\ell_0,\\ \\ell \\le L$、および式\`(68.4)\`の後半$2\\ell_0(L + 1) < 2^s$から

  $$
  2^s < 2^{s+1} \\le 2^{\\nu_2(\\ell^{2i} - 1)} \\le 2i(\\ell + 1) < 2\\ell_0(L + 1) < 2^s
  $$

  となり矛盾する。

以上により$T$は上限$L$まで疎である。$\\blacksquare$

### 有限パラメータでの検算

次章（<!--ch:admissible-data-scales-->[第69章](./ch69-admissible-data-and-scale-parameters.md)<!--/ch-->）で定める尺度式（$m$は$\\sqrt{x}$以上最小の$2$冪、$r$は$x^5$以上最小の$3$冪、$2^s = m^{22}$、$k = r + 1 - m$、$t = 5r$、$L = kt$）に$x = 5$を入れて条件\`(68.4)\`を検算してみよう。$\\sqrt{5} \\approx 2.236$以上最小の$2$冪は$m = 4 = 2^2$、$5^5 = 3125$以上最小の$3$冪は$r = 3^8 = 6561$であるから、

$$
\\begin{aligned}
2^s &= m^{22} = 2^{44} = 17592186044416, \\\\
s &= 44, \\\\
\\ell_0 &= 3^{\\lfloor \\log_3 44 \\rfloor + 4} = 3^7 = 2187, \\\\
k &= r + 1 - m = 6558, \\\\
t &= 5r = 32805, \\\\
L &= kt = 215135190
\\end{aligned}
$$

となる。条件\`(68.4)\`の後半は

$$
2\\ell_0(L + 1) = 4374 \\cdot 215135191 = 941001325434 < 2^{44}
$$

と約$18.7$倍（$2^{44}/941001325434 = 18.695\\dots$）の余裕をもって成り立ち、$n = 3,\\ H = 5$をとれば$(2\\ell_0 H)^3 = 21870^3 = 10460353203000 < 2^{44}$となって前半も満たされ、上限$L = 215135190$まで疎な集合$T \\subseteq \\Phi_-$（$\\#T \\ge 2$）が存在する。この$x = 5$の検算で確かめられたのは、条件\`(68.4)\`が矛盾なく満たされ、箱$\\{0, \\dots, 4\\}^3$（大きさ$5^3 = 125$）内の球面上の格子点を基数$2\\ell_0 H$で指数集合$S \\subseteq \\{0, \\dots, 2^{44} - 1\\}$へ符号化し、その像$T = \\{-g^e \\bmod q_1 : e \\in S\\} \\subseteq \\Phi_-$として非自明な疎集合（$\\#T = \\#S \\ge 2$）を実際に構成できるという構造上の整合性である。

一方で、この箱内の球面から指数を経て写した像$T$は$\\#T = \\#S \\le 125$にとどまるのに対し、<!--ref:behrend-iwasawa-tower#def-68-1|定義 {n}.1-->[定義 68.1](#def-68-1)<!--/ref-->の$D_s = 3\\ell_0 2^s$は$x = 5$で$6561 \\cdot 2^{44} = 115422332637413376$となる（$q_0$に比例するのは$q_1 = D_s q_0$である）。小さい$x$で次章の<!--ref:admissible-data-scales#def-69-1|第{n}章 定義 {n}.1-->[第69章 定義 69.1](./ch69-admissible-data-and-scale-parameters.md#def-69-1)<!--/ref-->にある窓\`(69.1)\`（$\\log b \\in [x^\\varepsilon, x^\\varepsilon + 1]$）自体が実現できるとは限らないが、仮にこの窓まで要求すれば$0 < \\varepsilon < 1/100$より$0 < \\log b \\le 5^\\varepsilon + 1 < 3$ゆえ$\\#T \\log b < 375 < D_s$となり、個数条件$\\#T \\log b \\ge D_s$とは同時には満たせない。次章では$x$とともに$n$と$H$を同時に動かすのではなく、先に$\\varepsilon \\in (0, 1/100)$を固定して次元$n = \\lfloor 22/\\varepsilon \\rfloor + 1$も固定し、$x$とともに$H$だけを増やす。$2^s \\asymp x^{11}$のもとで箱から球面を切り出す下界$H^{n-2}/n$に生じる$(2^s)^{2/n}$由来の損が、対数因子を除いて$x^{22/n}$程度であるため、$n > 22/\\varepsilon$にとれば十分大きな$x$で$\\log b \\sim x^\\varepsilon$がその損を埋めて$\\#T \\log b \\ge D_s$を実現する。

---

<a id="sec-68-4"></a>
## §68.4 演習問題

---

<a id="col-68-01"></a>
::: info 章末余白コラム：$3$進法の$\\{0, 1\\}$桁集合と高次元球面の逆転
非自明な$3$項等差数列$a + c = 2b$（$a \\ne c$）を含まない整数集合の最大個数は、$1936$年にエルデシュとトゥラーン[\`[ET36]\`](../references/bibliography.md#bib-et36)が問うた問題であり、そこでは$3$進展開の各桁に$\\{0, 1\\}$しか使わない非負整数を集める初等的な方法も扱われている。この集合の元$a, b, c$が$a + c = 2b$を満たせば、各桁で$0 \\le a_i + c_i \\le 2$かつ$2b_i \\in \\{0, 2\\}$となって繰り上がりが起きないため$a_i + c_i = 2b_i$が成り立ち、$a_i, c_i \\in \\{0, 1\\}$から$a_i = b_i = c_i$すなわち$a = b = c$に限られる。たとえば$N = 729 = 3^6 = 9^3$として区間$\\{0, 1, \\dots, 728\\}$をとると、$0, 1$だけを許す$3$進法$6$桁の整数全体（$0$から$111111_3 = 364$まで）がこの区間に収まり、$2^6 = 64$個の点を与える。

同じ区間$\\{0, 1, \\dots, 728\\}$で、通常の$3$項等差数列に限って$(H, n) = (5, 3)$の球面側を比べる。箱$\\{0, 1, 2, 3, 4\\}^3$の$5^3 = 125$点を平方和$x^2 + y^2 + z^2$の値$0$から$3 \\cdot 4^2 = 48$までの$49$通りに分けると、鳩の巣原理により少なくとも$\\lceil 125/49 \\rceil = 3$点が同じ層に入る。実際に平方和$17$の層$x^2 + y^2 + z^2 = 17$を手で追うと、最大座標が$4$なら残り$2$つの平方和が$1$となって$(0, 1, 4)$の並べ替え$6$通り、最大座標が$3$なら残り$2$つの平方和が$8$となって$(2, 2, 3)$の並べ替え$3$通り（最大座標$2$以下では平方和は高々$12$）が得られ、この層には$9$点がある。これらを<!--ex:behrend-iwasawa-tower#exr-68-1|問題 {n}.1-->[問題 68.1](../exercises/ex68.md#exr-68-1)<!--/ex--> (2)の通り緩めた基数$B' = 2(5 - 1) + 1 = 9$による$9$進法$x + 9y + 81z$（$0 \\le x, y, z \\le 4$）で符号化すれば、値はいずれも$0$以上$4 + 9 \\cdot 4 + 81 \\cdot 4 = 364$以下となって同じ区間$\\{0, 1, \\dots, 728\\}$に単射で入る。各桁の$2$数の和も$2$倍も$8$以下で繰り上がらないため、整数の等差関係$a + c = 2b$は座標ごとの等差関係$u + w = 2v$に帰着し、球面上の異なる$2$点$u \\ne w$の中点$\\frac{1}{2}(u + w)$は球の内部に来る（<!--ref:behrend-iwasawa-tower#lem-68-1|補題 {n}.1-->[補題 68.1](#lem-68-1)<!--/ref-->）ことから非自明な$3$項等差数列は生じない。

$N = 729$でのこの$2$例では$64$個対$9$個と$3$進法側のほうが多いが（小さな$N$のすべてでいずれかの構成が最適になるわけではない）、$N$を大きくすると立場が逆転する。$0, 1$桁の$3$進集合の個数は、長さ$N = 3^m$の区間$\\{0, \\dots, 3^m - 1\\}$で$2^m = N^{\\log 2 / \\log 3}$（$\\frac{\\log 2}{\\log 3} \\approx 0.6309$）であり、一般の$N$でも$3^m \\le N < 3^{m+1}$との比較から$N^{\\log 2 / \\log 3}$と同程度の大きさ（定数倍の範囲）にとどまる。一方、通常の$3$項等差数列に対するベーレント[\`[Beh1946]\`](../references/bibliography.md#bib-beh1946)の構成（<!--ref:behrend-iwasawa-tower#cor-68-1|系 {n}.1-->[系 68.1](#cor-68-1)<!--/ref-->）は、次元と座標幅の双方を$N$とともに増やすことで、$N \\ge 2$における個数の下界$N \\exp\\bigl(-C\\sqrt{\\log N}\\bigr) = N^{1 - C/\\sqrt{\\log N}}$（定数$C > 0$）、すなわち$N$で割った密度の下界$\\exp\\bigl(-C\\sqrt{\\log N}\\bigr)$を与える。$N \\to \\infty$で$C/\\sqrt{\\log N} \\to 0$ゆえ、任意の固定した$\\delta \\in (0, 1)$に対するべき$N^{1 - \\delta}$よりも漸近的に多くの元を残せる（なお<!--ch:admissible-data-scales-->[第69章](./ch69-admissible-data-and-scale-parameters.md)<!--/ch-->では任意の$\\delta > 0$を抜く必要はなく、固定した$\\varepsilon$に対する損$x^{22/n}$を$\\log b \\sim x^\\varepsilon$で埋めれば足りるため、このように次元まで増やす方法とは区別して次元$n$を固定し$H$のみを増やす）。

もう一つ本質的な差がある。$\\{0, 1, 3, 4\\}$は非自明な$3$項等差数列$a + c = 2b$を持たないが、重みを変えた線形関係$(\\alpha, \\alpha') = (1, 2)$では$1 \\cdot 1 + 2 \\cdot 4 = 9 = (1 + 2) \\cdot 3$と衝突する。他方、球面$\\lVert u \\rVert^2 = M$上の点集合には狭義凸性があるため、任意の正の重み$(\\alpha, \\alpha')$による加重平均$\\frac{\\alpha u + \\alpha' w}{\\alpha + \\alpha'}$も球面上の異なる$2$点$u \\ne w$では必ず球の内部に落ちて同じ球面に乗れない。ただし上の$9$進法は通常の$3$項等差数列（$R = 2$、$\\alpha = \\alpha' = 1$）に合わせた基数であり、<!--ref:behrend-iwasawa-tower#thm-68-2|定理 {n}.2-->[定理 68.2](#thm-68-2)<!--/ref-->のように$\\alpha + \\alpha' \\le 2\\ell_0$にわたる許容重みの衝突まで一斉に避けるには、<!--ex:behrend-iwasawa-tower#exr-68-1|問題 {n}.1-->[問題 68.1](../exercises/ex68.md#exr-68-1)<!--/ex--> (2)の通り基数を$2\\ell_0(H - 1) + 1$以上にとればよく、$2\\ell_0 H$はその簡明な十分条件を与えている。高次元球面の狭義凸性とべき損失の圧縮にこの十分条件の基数を組み合わせることが、<!--ref:behrend-iwasawa-tower#thm-68-2|定理 {n}.2-->[定理 68.2](#thm-68-2)<!--/ref-->の疎配置を支えている。
:::
`,t$=`# 第<!--chnum:behrend-iwasawa-tower-->68<!--/chnum-->章 演習問題

<a id="exr-68-1"></a>
### 問題 68.1（計算・証明｜★★☆）
重み付き線形関係を避ける球面構成（<!--ref:behrend-iwasawa-tower#thm-68-1|第{n}章 定理 {n}.1-->[第68章 定理 68.1](../chapters/ch68-behrend-sphere-and-iwasawa-tower.md#thm-68-1)<!--/ref-->）について、具体例の構成と基数下限の鋭さを確かめよ。

1. $n = 3$、$H = 3$、$R = 2$、$o = 216$（基数$B = RH = 6$）に対して、箱$\\mathcal{B} = \\{0, 1, 2\\}^3$のすべての点$x = (x_0, x_1, x_2)$を二乗和$M := x_0^2 + x_1^2 + x_2^2$ごとに分類して各球面上の点数を求めよ。最も多くの格子点を含む球面$M_0$から写像$\\iota(x) := x_0 + 6x_1 + 36x_2$によって得られる集合$S \\subseteq \\{0, 1, \\dots, 215\\}$を具体的に列挙し、非自明な法$216$の$3$項等差数列$2e_2 \\equiv e_1 + e_3 \\pmod{216}$を含まないことを直接検算せよ。
2. $H \\ge 2$のとき、<!--ref:behrend-iwasawa-tower#thm-68-1|第{n}章 定理 {n}.1-->[第68章 定理 68.1](../chapters/ch68-behrend-sphere-and-iwasawa-tower.md#thm-68-1)<!--/ref-->において基数$B = RH$および条件$(RH)^n \\le o$を、より緩い基数$B' := R(H - 1) + 1$と条件$(B')^n \\le o$に置き換えても同じ結論が成り立つことを証明せよ。一方、$n = 4$、$H = 2$、$R = 3$に対してさらに基数を$B'' := R(H - 1) = 3$まで下げると、球面$\\lVert u \\rVert^2 = 2$上の相異なる$3$点$x = (1, 0, 0, 1)$、$y = (0, 1, 1, 0)$、$z = (1, 1, 0, 0)$が$\\alpha = 1,\\ \\alpha' = 2$（$\\alpha + \\alpha' = 3 = R$）のもとでこの$B''$-進符号化が成立しない例を与えることを確かめよ（集合$S$そのものの存在を否定する反例ではない）。

::: details ヒント
1. $0 \\le x_k \\le 2$の対称性を使って、順列で同じ二乗和になる組をまとめると全$27$点が漏れなく分類できます。
2. 各桁の係数が$0$以上$B' - 1$以下に収まれば$B'$-進展開の一意性がそのまま働きますが、$B'' = R(H - 1)$では係数$B''$の桁で繰り上がりが起きます。
:::

::: details 解答
1. 箱$\\mathcal{B} = \\{0, 1, 2\\}^3$（要素数$3^3 = 27$）の各点$x = (x_0, x_1, x_2)$について、座標の並べ替えで値が変わらないため、$0 \\le a \\le b \\le c \\le 2$となる非減少組ごとに二乗和$M = a^2 + b^2 + c^2$と並べ替えの個数を数えると次表になる：

   | 代表組 $(a, b, c)$ | $M = a^2 + b^2 + c^2$ | 格子点の個数 |
   | :--- | :--- | :--- |
   | $(0, 0, 0)$ | $0$ | $1$ |
   | $(0, 0, 1)$ | $1$ | $3$ |
   | $(0, 1, 1)$ | $2$ | $3$ |
   | $(1, 1, 1)$ | $3$ | $1$ |
   | $(0, 0, 2)$ | $4$ | $3$ |
   | $(0, 1, 2)$ | $5$ | $6$ |
   | $(1, 1, 2)$ | $6$ | $3$ |
   | $(0, 2, 2)$ | $8$ | $3$ |
   | $(1, 2, 2)$ | $9$ | $3$ |
   | $(2, 2, 2)$ | $12$ | $1$ |

   合計は$1 + 3 + 3 + 1 + 3 + 6 + 3 + 3 + 3 + 1 = 27$であり、最大の個数を与える球面は$M_0 = 5$（$6$点 $\\ge \\frac{3^3}{3 \\cdot 3^2} = 1$）である。

   $M_0 = 5$の$6$点すべてを$\\iota(x) = x_0 + 6x_1 + 36x_2$で写すと、
   $$
   \\begin{aligned}
   \\iota(2, 1, 0) &= 2 + 6 + 0 = 8, \\\\
   \\iota(1, 2, 0) &= 1 + 12 + 0 = 13, \\\\
   \\iota(2, 0, 1) &= 2 + 0 + 36 = 38, \\\\
   \\iota(0, 2, 1) &= 0 + 12 + 36 = 48, \\\\
   \\iota(1, 0, 2) &= 1 + 0 + 72 = 73, \\\\
   \\iota(0, 1, 2) &= 0 + 6 + 72 = 78
   \\end{aligned}
   $$
   となるから、$S = \\{8, 13, 38, 48, 73, 78\\}$である。

   $S$の要素はすべて$\\le 78$であるから、任意の$e_1, e_2, e_3 \\in S$に対し$2e_2 \\in [16, 156] \\subset [0, 215]$および$e_1 + e_3 \\in [16, 156] \\subset [0, 215]$となり、合同式$2e_2 \\equiv e_1 + e_3 \\pmod{216}$は整数の等式$2e_2 = e_1 + e_3$と同値である。相異なる$e_1 < e_3$で和$e_1 + e_3$が偶数になるのは、偶数の組$\\{8, 38, 48, 78\\}$の$6$対と奇数の組$\\{13, 73\\}$の$1$対だけである。それぞれの平均$\\frac{e_1 + e_3}{2}$を計算すると、
   $$
   \\begin{aligned}
   \\frac{8 + 38}{2} &= 23, & \\frac{8 + 48}{2} &= 28, \\\\
   \\frac{8 + 78}{2} &= 43, & \\frac{38 + 48}{2} &= 43, \\\\
   \\frac{38 + 78}{2} &= 58, & \\frac{48 + 78}{2} &= 63, \\\\
   \\frac{13 + 73}{2} &= 43 &&
   \\end{aligned}
   $$
   となり、いずれも$S$に含まれない。よって$S$は非自明な法$216$の$3$項等差数列を含まない。

2. **基数$B' = R(H - 1) + 1$での成立**：$H \\ge 2$かつ$R \\ge 2$より$B' \\ge 3$であり、$H - 1 \\le B' - 1$が成り立つ。定理 68.1の証明と同様に、$\\mathcal{B} = \\{0, \\dots, H - 1\\}^n$において$M_0$をとり、$\\iota'(x) := \\sum_{k=0}^{n-1} x_k (B')^k$とおくと、各桁で$0 \\le x_k \\le H - 1 < B'$より$\\iota'$は単射であり、
   $$
   0 \\le \\iota'(x) \\le (B' - 1)\\sum_{k=0}^{n-1} (B')^k = (B')^n - 1 < o
   $$
   となるから$S' := \\iota'(\\mathcal{B}_{M_0}) \\subseteq \\{0, \\dots, o - 1\\}$は$\\#S' \\ge H^n/(n H^2)$を満たす。

   次に$\\alpha, \\alpha' \\in \\mathbb{N}$が$\\alpha + \\alpha' \\le R$を満たし、$e_1 = \\iota'(x),\\ e_2 = \\iota'(y),\\ e_3 = \\iota'(z)$（$x, y, z \\in \\mathcal{B}_{M_0}$）が$(\\alpha + \\alpha')e_2 \\equiv \\alpha e_1 + \\alpha' e_3 \\pmod o$を満たすとする。各桁$k$で$0 \\le x_k, y_k, z_k \\le H - 1$であるから、
   $$
   \\begin{aligned}
   0 \\le (\\alpha + \\alpha')y_k &\\le R(H - 1) = B' - 1, \\\\
   0 \\le \\alpha x_k + \\alpha' z_k &\\le (\\alpha + \\alpha')(H - 1) \\le R(H - 1) = B' - 1
   \\end{aligned}
   $$
   が成り立つ。したがって$(\\alpha + \\alpha')e_2$と$\\alpha e_1 + \\alpha' e_3$の各桁係数はすべて$\\{0, 1, \\dots, B' - 1\\}$に収まり、両方の値とも$[0, (B')^n - 1] \\subseteq [0, o - 1]$に入る。ゆえに法$o$の合同式は整数の等式になり、$B'$-進展開の一意性から全桁で$(\\alpha + \\alpha')y_k = \\alpha x_k + \\alpha' z_k$が従い、<!--ref:behrend-iwasawa-tower#lem-68-1|第{n}章 補題 {n}.1-->[第68章 補題 68.1](../chapters/ch68-behrend-sphere-and-iwasawa-tower.md#lem-68-1)<!--/ref--> (2)より$e_1 = e_2 = e_3$が確定する。

   **$B'' = R(H - 1)$で符号化が破綻する例**：$n = 4,\\ H = 2,\\ R = 3$のとき$B'' = 3(2 - 1) = 3$である。$x = (1, 0, 0, 1)$、$y = (0, 1, 1, 0)$、$z = (1, 1, 0, 0)$はすべて$\\{0, 1\\}^4$に属し、二乗和は
   $$
   \\begin{aligned}
   \\lVert x \\rVert^2 &= 1^2 + 0 + 0 + 1^2 = 2, \\\\
   \\lVert y \\rVert^2 &= 0 + 1^2 + 1^2 + 0 = 2, \\\\
   \\lVert z \\rVert^2 &= 1^2 + 1^2 + 0 + 0 = 2
   \\end{aligned}
   $$
   で一致する。$3$進法での符号化は
   $$
   \\begin{aligned}
   \\iota''(x) &= 1 + 0 \\cdot 3 + 0 \\cdot 9 + 1 \\cdot 27 = 28, \\\\
   \\iota''(y) &= 0 + 1 \\cdot 3 + 1 \\cdot 9 + 0 \\cdot 27 = 12, \\\\
   \\iota''(z) &= 1 + 1 \\cdot 3 + 0 \\cdot 9 + 0 \\cdot 27 = 4
   \\end{aligned}
   $$
   となり、$\\alpha = 1,\\ \\alpha' = 2$（$\\alpha + \\alpha' = 3 \\le R$）とおくと
   $$
   \\alpha\\,\\iota''(x) + \\alpha'\\,\\iota''(z) = 1 \\cdot 28 + 2 \\cdot 4 = 36 = 3 \\cdot 12 = (\\alpha + \\alpha')\\iota''(y)
   $$
   が成り立つ（これは符号化$\\iota''$が$B'' = R(H - 1)$では重み付き線形関係を排除できなくなる例であり、条件を満たす集合$S$の存在そのものを否定するものではない）。ベクトルとしては$x + 2z = (3, 2, 0, 1) \\ne (0, 3, 3, 0) = 3y$であり、第$0$成分の$1 + 2 \\cdot 1 = 3 = B''$から生じた繰り上がりが$e_1, e_2, e_3$の重み付き等式を作ってしまっている。$\\blacksquare$
:::

---

<a id="exr-68-2"></a>
### 問題 68.2（計算・証明｜★★☆）
<!--ref:behrend-iwasawa-tower#def-68-1|第{n}章 §{n}.2 定義 {n}.1-->[第68章 §68.2 定義 68.1](../chapters/ch68-behrend-sphere-and-iwasawa-tower.md#def-68-1)<!--/ref-->・<!--ref:behrend-iwasawa-tower#def-68-2|定義 {n}.2-->[定義 68.2](../chapters/ch68-behrend-sphere-and-iwasawa-tower.md#def-68-2)<!--/ref-->の補助組$P = (q_0, d)$（$18480 \\mid q_0$、素数$d \\equiv \\frac{q_0}{2} - 1 \\pmod{q_0}$、$K = \\mathbb{Q}(\\sqrt{-d})$）、尺度$q_1 = 3\\ell_0 2^s q_0$、および繊維$\\Phi_\\pm$について、次の各問に答えよ。

1. $T \\subseteq \\Phi_-$とする。任意の$\\tau \\in \\Phi_-$、$p \\equiv 1 \\pmod{q_0}$を満たす任意の不活性素数$p$、および任意の正整数$e \\in \\mathbb{N}$に対して$-p^e\\tau \\in \\Phi_+$となる一方、$p \\equiv -1 \\pmod{q_0}$を満たす$K$の不活性素数$p$は無限個存在し、そのような$p$では任意の正奇数$e \\in \\mathbb{N}$と$\\tau \\in \\Phi_-$に対し$-p^e\\tau \\in \\Phi_-$（同じ繊維）に戻ることを証明せよ。
2. $T \\subseteq \\Phi_-$が上限$L$まで疎であるとし、上限$L$以下の不活性素数$p \\le L$を固定する。$b > 0$および$0 \\le g_{\\mathrm{out}} \\le \\frac{b}{p}$を満たす実数をとり、各座標$\\tau \\in \\Phi$に重み
   $$
   g_\\tau := \\begin{cases} b & (\\tau \\in T), \\\\ g_{\\mathrm{out}} & (\\tau \\in \\Phi \\setminus T) \\end{cases}
   $$
   を割り当てる。<!--ref:inert-prime-divisibility#prop-67-2|第{n}章 命題 {n}.2-->[第67章 命題 67.2](../chapters/ch67-cm-normal-form-and-inert-divisibility.md#prop-67-2)<!--/ref-->に現れる主和の固定した$e$の分と同じ式を実数の重みに拡張し、<!--ref:behrend-iwasawa-tower#lem-68-2|第{n}章 補題 {n}.2-->[第68章 補題 68.2](../chapters/ch68-behrend-sphere-and-iwasawa-tower.md#lem-68-2)<!--/ref--> (3)を用いて、任意の正奇数$1 \\le e < \\frac{\\ell_0}{2}$に対しこの正部分の式が
   $$
   \\sum_{\\tau \\in \\Phi} \\left(\\frac{g_\\tau}{p^e} - g_{-p^e\\tau}\\right)_+ \\ge \\frac{\\#T}{2}\\left(\\frac{b}{p^e} - g_{\\mathrm{out}}\\right)
   $$
   を満たすことを証明せよ（ただし$u_+ := \\max(u, 0)$とし、微分階数ではなくこの正部分の式のみの評価として示す）。

::: details ヒント
1. $\\gcd(q_0, d) = 1$より、中国剰余定理とディリクレの算術級数定理を使って「$p \\equiv -1 \\pmod{q_0}$」と「$p \\equiv a \\pmod d$（平方非剰余$a$）」を同時に課せます。
2. 和を$\\tau \\in T \\setminus A_1$（ただし$A_1 := \\{\\tau \\in T : -p^e\\tau \\in T\\}$）に制限し、<!--ref:behrend-iwasawa-tower#lem-68-2|補題 {n}.2-->[補題 68.2](../chapters/ch68-behrend-sphere-and-iwasawa-tower.md#lem-68-2)<!--/ref--> (3)から$\\#(T \\setminus A_1) \\ge \\frac{\\#T}{2}$を使います。
:::

::: details 解答
1. **前半**：$\\tau \\in \\Phi_-$より$\\tau \\equiv -1 \\pmod{q_0}$である。$p \\equiv 1 \\pmod{q_0}$ならば任意の$e \\in \\mathbb{N}$で
   $$
   -p^e\\tau \\equiv -(1)^e(-1) = +1 \\pmod{q_0}
   $$
   となる。また<!--ref:behrend-iwasawa-tower#prop-68-1|第{n}章 命題 {n}.1-->[第68章 命題 68.1](../chapters/ch68-behrend-sphere-and-iwasawa-tower.md#prop-68-1)<!--/ref--> (2)より不活性素数$p$は$\\gcd(p, q_1) = 1$を満たすから$-p^e\\tau \\bmod q_1 \\in \\Phi$であり、定義より$-p^e\\tau \\in \\Phi_+$である。

   **後半**：$d$は奇素数（$d \\equiv 7 \\pmod 8$）ゆえ、法$d$の平方非剰余$a \\in \\{1, \\dots, d - 1\\}$（$\\left(\\frac{a}{d}\\right) = -1$、よって$a \\not\\equiv 0 \\pmod d$かつ$\\gcd(a, d) = 1$）が存在する。また$d \\equiv \\frac{q_0}{2} - 1 \\pmod{q_0}$より$\\gcd(d, q_0) = 1$である（<!--ref:prime-splitting-quadratic#cor-54-1|第{n}章 系 {n}.1-->[第54章 系 54.1](../chapters/ch54-prime-splitting-and-quadratic-laws.md#cor-54-1)<!--/ref--> (2)）。よって中国剰余定理（<!--ref:dirichlet-characters#lem-44-2|第{n}章 補題 {n}.2-->[第44章 補題 44.2](../chapters/ch44-dirichlet-characters-and-l-functions.md#lem-44-2)<!--/ref--> (1)）により、連立合同式
   $$
   x_0 \\equiv -1 \\pmod{q_0}, \\qquad x_0 \\equiv a \\pmod d
   $$
   を満たす整数$x_0 \\in \\mathbb{Z}$が存在し、$\\gcd(x_0, q_0 d) = 1$である。

   ディリクレの算術級数定理（<!--ref:primes-in-progressions#thm-47-1|第{n}章 定理 {n}.1-->[第47章 定理 47.1](../chapters/ch47-nonvanishing-l1-and-dirichlet-theorem.md#thm-47-1)<!--/ref--> (3)）より$p \\equiv x_0 \\pmod{q_0 d}$を満たす素数$p \\in \\mathcal{P}$は無限個存在する。$q_0$は偶数ゆえ$p \\equiv -1 \\pmod{q_0}$から$p > 2$（奇素数）であり、かつ$p \\equiv a \\pmod d$および$a \\not\\equiv 0 \\pmod d$より$p \\ne d$である。よって<!--ref:prime-splitting-quadratic#cor-54-1|第{n}章 系 {n}.1-->[第54章 系 54.1](../chapters/ch54-prime-splitting-and-quadratic-laws.md#cor-54-1)<!--/ref--> (1)から
   $$
   \\chi_{-d}(p) = \\left(\\frac{p}{d}\\right) = \\left(\\frac{a}{d}\\right) = -1
   $$
   となり、$p$は$K$で不活性かつ$p \\equiv -1 \\pmod{q_0}$を満たす。このとき任意の正奇数$e$（$e = 2m + 1$）と任意の$\\tau \\in \\Phi_-$に対して
   $$
   -p^e\\tau \\equiv -(-1)^e(-1) = -(-1)(-1) = -1 \\pmod{q_0}
   $$
   となり、$\\gcd(p, q_1) = 1$と合わせて$-p^e\\tau \\in \\Phi_-$に戻る。

2. $p \\le L$を$K$で不活性な素数とし、$1 \\le e < \\frac{\\ell_0}{2}$を正奇数とする。各項$\\bigl(\\frac{g_\\tau}{p^e} - g_{-p^e\\tau}\\bigr)_+$は常に非負であるから、部分集合$T \\setminus A_1$（ただし$A_1 := \\{\\tau \\in T : -p^e\\tau \\in T\\}$）だけの和は全体の和以下である：
   $$
   \\sum_{\\tau \\in \\Phi} \\left(\\frac{g_\\tau}{p^e} - g_{-p^e\\tau}\\right)_+ \\ge \\sum_{\\tau \\in T \\setminus A_1} \\left(\\frac{g_\\tau}{p^e} - g_{-p^e\\tau}\\right)_+.
   $$
   $\\tau \\in T \\setminus A_1$では$\\tau \\in T$より$g_\\tau = b$であり、$-p^e\\tau \\in \\Phi \\setminus T$より$g_{-p^e\\tau} = g_{\\mathrm{out}}$である。さらに<!--ref:behrend-iwasawa-tower#lem-68-2|第{n}章 補題 {n}.2-->[第68章 補題 68.2](../chapters/ch68-behrend-sphere-and-iwasawa-tower.md#lem-68-2)<!--/ref--> (3)から$\\#(T \\setminus A_1) \\ge \\lceil \\#T/2 \\rceil \\ge \\frac{\\#T}{2}$であり、正部分$\\bigl(\\frac{b}{p^e} - g_{\\mathrm{out}}\\bigr)_+ \\ge 0$は非負、かつ$\\bigl(\\frac{b}{p^e} - g_{\\mathrm{out}}\\bigr)_+ \\ge \\frac{b}{p^e} - g_{\\mathrm{out}}$（右辺が負なら左辺$\\ge 0$より自明）であるから、
   $$
   \\begin{aligned}
   \\sum_{\\tau \\in \\Phi} \\left(\\frac{g_\\tau}{p^e} - g_{-p^e\\tau}\\right)_+
   &\\ge \\#(T \\setminus A_1)\\left(\\frac{b}{p^e} - g_{\\mathrm{out}}\\right)_+ \\\\
   &\\ge \\frac{\\#T}{2}\\left(\\frac{b}{p^e} - g_{\\mathrm{out}}\\right)_+ \\\\
   &\\ge \\frac{\\#T}{2}\\left(\\frac{b}{p^e} - g_{\\mathrm{out}}\\right)
   \\end{aligned}
   $$
   を得る。$\\blacksquare$
:::

---

<a id="exr-68-3"></a>
### 問題 68.3（計算・証明｜★★★）
$2$-進付値公式と、<!--ref:behrend-iwasawa-tower#thm-68-2|第{n}章 定理 {n}.2-->[第68章 定理 68.2](../chapters/ch68-behrend-sphere-and-iwasawa-tower.md#thm-68-2)<!--/ref-->による有限パラメータでの疎集合の具体的構成について、次の各問に答えよ。

1. $\\nu_2(y - 1) = 1$（すなわち$y \\equiv 3 \\pmod 4$）を満たす整数$y > 1$と自然数$m \\in \\mathbb{N}$に対して、
   $$
   \\nu_2(y^m - 1) = \\begin{cases}
   1 & (2 \\nmid m), \\\\
   \\nu_2(y + 1) + \\nu_2(m) & (2 \\mid m)
   \\end{cases}
   $$
   が成り立つことを証明せよ。さらにこの公式と<!--ref:behrend-iwasawa-tower#lem-68-3|第{n}章 補題 {n}.3-->[第68章 補題 68.3](../chapters/ch68-behrend-sphere-and-iwasawa-tower.md#lem-68-3)<!--/ref--> (1)を合わせて、$\\ell \\equiv 1 \\pmod 4$と$\\ell \\equiv 3 \\pmod 4$のそれぞれの場合から補題 68.3 (2)の等式$\\nu_2(\\ell^{2i} - 1) = \\nu_2(\\ell - 1) + \\nu_2(\\ell + 1) + \\nu_2(i)$（$i \\in \\mathbb{N}$）を別証せよ。
2. パラメータ$s = 30$、$L = 10^5$、$n = 2$を固定する。このとき<!--ref:behrend-iwasawa-tower#def-68-1|第{n}章 定義 {n}.1-->[第68章 定義 68.1](../chapters/ch68-behrend-sphere-and-iwasawa-tower.md#def-68-1)<!--/ref-->の$\\ell_0$の値と、<!--ref:behrend-iwasawa-tower#thm-68-2|定理 {n}.2-->[定理 68.2](../chapters/ch68-behrend-sphere-and-iwasawa-tower.md#thm-68-2)<!--/ref-->の条件\`(68.4)\`（$(2\\ell_0 H)^2 \\le 2^{30}$および$2\\ell_0(L + 1) < 2^{30}$）を満たす最大の正整数$H$を求めよ。さらにその$H$と$n = 2$に対して箱$\\{0, \\dots, H - 1\\}^2$上で最大の格子点数を与える円周$x_0^2 + x_1^2 = M_0$を決定し、<!--ref:behrend-iwasawa-tower#thm-68-1|定理 {n}.1-->[定理 68.1](../chapters/ch68-behrend-sphere-and-iwasawa-tower.md#thm-68-1)<!--/ref-->の構成（$R = 2\\ell_0,\\ o = 2^{30}$）が与える具体的な指数集合$S \\subseteq \\{0, \\dots, 2^{30} - 1\\}$をすべて列挙せよ。

::: details ヒント
1. 奇数$m$のときは$y^m - 1 = (y - 1)\\sum_{r=0}^{m-1} y^r$の和の偶奇を確認し、偶数$m = 2k$のときは$y^2 \\equiv 1 \\pmod 8$なので$\\nu_2(y^2 - 1) \\ge 3$となり、補題 68.3 (1)が使えます。
2. $2^{15} = 32768$を$2\\ell_0$で割って最大の$H$を決めたのち、$0 \\le a \\le b \\le H - 1$に対する平方和$a^2 + b^2$の重複を探します。
:::

::: details 解答
1. **公式の証明**：$y \\equiv 3 \\pmod 4$より$y$は奇数かつ$\\nu_2(y - 1) = 1$、さらに$y + 1 \\equiv 0 \\pmod 4$ゆえ$\\nu_2(y + 1) \\ge 2$である。

   - **$m$が奇数のとき**：$y^m - 1 = (y - 1)\\sum_{r=0}^{m-1} y^r$において、各項$y^r \\equiv 1 \\pmod 2$ゆえ$\\sum_{r=0}^{m-1} y^r \\equiv m \\equiv 1 \\pmod 2$（奇数）である。したがって$\\nu_2(y^m - 1) = \\nu_2(y - 1) = 1$となる。
   - **$m$が偶数のとき**：$m = 2k$（$k \\in \\mathbb{N}$）とおく。$y^2 - 1 = (y - 1)(y + 1)$において$\\nu_2(y - 1) = 1$かつ$\\nu_2(y + 1) \\ge 2$ゆえ、
     $$
     \\nu_2(y^2 - 1) = \\nu_2(y - 1) + \\nu_2(y + 1) = 1 + \\nu_2(y + 1) \\ge 3 \\ge 2.
     $$
     したがって$y^2$は<!--ref:behrend-iwasawa-tower#lem-68-3|第{n}章 補題 {n}.3-->[第68章 補題 68.3](../chapters/ch68-behrend-sphere-and-iwasawa-tower.md#lem-68-3)<!--/ref--> (1)の仮定を満たし、$m = 2k$に対し$\\nu_2(k) = \\nu_2(m) - 1$ゆえ、
     $$
     \\begin{aligned}
     \\nu_2(y^m - 1) &= \\nu_2\\bigl((y^2)^k - 1\\bigr) \\\\
     &= \\nu_2(y^2 - 1) + \\nu_2(k) \\\\
     &= 1 + \\nu_2(y + 1) + \\bigl(\\nu_2(m) - 1\\bigr) \\\\
     &= \\nu_2(y + 1) + \\nu_2(m)
     \\end{aligned}
     $$
     を得る。

   **補題 68.3 (2)の別証**：奇数$\\ell \\ge 3$は$\\ell \\equiv 1 \\pmod 4$または$\\ell \\equiv 3 \\pmod 4$のいずれかである。
   - $\\ell \\equiv 1 \\pmod 4$のとき：$\\nu_2(\\ell - 1) \\ge 2$かつ$\\nu_2(\\ell + 1) = 1$である。よって<!--ref:behrend-iwasawa-tower#lem-68-3|補題 {n}.3-->[補題 68.3](../chapters/ch68-behrend-sphere-and-iwasawa-tower.md#lem-68-3)<!--/ref--> (1)を$y = \\ell,\\ m = 2i$に適用すると、
     $$
     \\begin{aligned}
     \\nu_2(\\ell^{2i} - 1)
     &= \\nu_2(\\ell - 1) + \\nu_2(2i) \\\\
     &= \\nu_2(\\ell - 1) + 1 + \\nu_2(i) \\\\
     &= \\nu_2(\\ell - 1) + \\nu_2(\\ell + 1) + \\nu_2(i).
     \\end{aligned}
     $$
   - $\\ell \\equiv 3 \\pmod 4$のとき：$\\nu_2(\\ell - 1) = 1$かつ$\\nu_2(\\ell + 1) \\ge 2$である。同じ小問1の前半で示した公式（偶数$m = 2i$の場合）を用いると、
     $$
     \\begin{aligned}
     \\nu_2(\\ell^{2i} - 1)
     &= \\nu_2(\\ell + 1) + \\nu_2(2i) \\\\
     &= \\nu_2(\\ell + 1) + 1 + \\nu_2(i) \\\\
     &= \\nu_2(\\ell - 1) + \\nu_2(\\ell + 1) + \\nu_2(i).
     \\end{aligned}
     $$
   いずれの場合も一致する。

2. $s = 30$に対して$3^3 = 27 \\le 30 < 81 = 3^4$であるから$\\lfloor \\log_3 30 \\rfloor = 3$、よって
   $$
   \\ell_0 = 3^{3 + 4} = 3^7 = 2187
   $$
   である。$2^{30} = (2^{10})^3 = 1024^3 = 1073741824$および$2\\ell_0 = 4374$であり、$L = 10^5$に対して
   $$
   2\\ell_0(L + 1) = 4374 \\times 100001 = 437404374 < 1073741824 = 2^{30}
   $$
   ゆえ条件\`(68.4)\`の後半は成り立つ。一方、前半の条件$(2\\ell_0 H)^2 \\le 2^{30}$は$2\\ell_0 H \\le 2^{15} = 32768$と同値である。$4374 \\times 7 = 30618 \\le 32768$、$4374 \\times 8 = 34992 > 32768$であるため、条件を満たす最大の正整数は
   $$
   H = 7
   $$
   である。

   次に箱$\\{0, 1, 2, 3, 4, 5, 6\\}^2$（$49$点）上で円周$x_0^2 + x_1^2 = M$の格子点数を調べる。$0 \\le a \\le b \\le 6$に対する$a^2 + b^2$をすべて書き出すと次のようになる：
   - $a = 0$：$0, 1, 4, 9, 16, 25, 36$
   - $a = 1$：$2, 5, 10, 17, 26, 37$
   - $a = 2$：$8, 13, 20, 29, 40$
   - $a = 3$：$18, 25, 34, 45$
   - $a = 4$：$32, 41, 52$
   - $a = 5$：$50, 61$
   - $a = 6$：$72$

   各対$(a, b)$は$a = b$で$1$点、$a < b$で$2$点$(a, b), (b, a)$を与える。上の表の中で値が重複するのは$25 = 0^2 + 5^2 = 3^2 + 4^2$のみであり（$50 = 5^2 + 5^2$は$1^2 + 7^2$の$7$が範囲外のため単独）、したがって最大の格子点数$4$点を与える唯一の球面は$M_0 = 25$である（$\\#S = 4 \\ge \\frac{7^2}{2 \\cdot 7^2} = \\frac{1}{2}$）。

   $R = 2\\ell_0 = 4374$より基数は$B = RH = 2\\ell_0 H = 4374 \\times 7 = 30618$となる。$M_0 = 25$上の$4$点$(5, 0),\\ (4, 3),\\ (3, 4),\\ (0, 5)$を$\\iota(x_0, x_1) = x_0 + 30618\\,x_1$で写すと、
   $$
   \\begin{aligned}
   \\iota(5, 0) &= 5 + 0 = 5, \\\\
   \\iota(4, 3) &= 4 + 3 \\cdot 30618 = 91858, \\\\
   \\iota(3, 4) &= 3 + 4 \\cdot 30618 = 122475, \\\\
   \\iota(0, 5) &= 0 + 5 \\cdot 30618 = 153090
   \\end{aligned}
   $$
   となり、$S = \\{5, 91858, 122475, 153090\\}$を得る。$\\blacksquare$
:::
`,s$={"fig-68-01":n$};export{s$ as figures,t$ as rawExerciseMarkdown,r$ as rawMarkdown};
