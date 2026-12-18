import{r as Z,j as $,M as s}from"./index-Ckdvc-NH.js";import{u as k,P as S}from"./PartThreePlot-DpGwYOsV.js";import"./katex-Dc8nsIP1.js";const e={upper:"var(--p3-primary)",upperSoft:"var(--p3-primary-soft)",lower:"var(--p3-amber)",lowerSoft:"var(--p3-amber-soft)",end:"var(--p3-rose)",endSoft:"var(--p3-rose-soft)"},A={neutral:{fill:"var(--bg-main)",stroke:"var(--border)",text:"var(--text-main)"},upper:{fill:e.upperSoft,stroke:e.upper,text:e.upper,strokeOpacity:.6},lower:{fill:e.lowerSoft,stroke:e.lower,text:e.lower,strokeOpacity:.8},end:{fill:e.endSoft,stroke:e.end,text:e.end,strokeOpacity:.75}};function f(a){return a.toFixed(2)}function V(a,t,r,n,l=9.2){const c=Math.hypot(r,n);if(c<1e-9)return"";const h=r/c,i=n/c,_=-i,b=h,o=l,d=l*.48,x=l*.72,u=a-h*o+_*d,v=t-i*o+b*d,y=a-h*x,P=t-i*x,w=a-h*o-_*d,Y=t-i*o-b*d;return`${f(a)},${f(t)} ${f(u)},${f(v)} ${f(y)},${f(P)} ${f(w)},${f(Y)}`}function p({cx:a,cy:t,width:r,height:n,symbol:l,sub:c,subItalic:h=!1,tone:i,fontSize:_,subFontSize:b}){const o=a-r/2,d=t-n/2,x=i==="end",u=i==="end"?e.end:i==="upper"?e.upper:i==="lower"?e.lower:"var(--text-main)",v=x?e.endSoft:"var(--bg-main)",y=x?2.4:i==="start"?2.1:1.75;return $.jsxs("g",{children:[x?$.jsx("rect",{x:o-5,y:d-5,width:r+10,height:n+10,rx:14,fill:e.endSoft,fillOpacity:.55,stroke:e.end,strokeWidth:1.3,strokeOpacity:.65}):null,$.jsx("rect",{x:o,y:d,width:r,height:n,rx:10,fill:v,stroke:u,strokeWidth:y}),$.jsxs("text",{x:a,y:t+_*.28,textAnchor:"middle",fontSize:_,fontWeight:700,fill:x?e.end:"var(--text-main)",children:[$.jsx("tspan",{className:"ssc-svg-math-it",children:l}),$.jsx("tspan",{className:h?"ssc-svg-math-it":"ssc-svg-math",dy:b*.32,fontSize:b,children:c})]})]})}function m({x1:a,y1:t,x2:r,y2:n,color:l,dashed:c=!1,strokeWidth:h=2.8,headSize:i=9.2,dashPattern:_="7 4"}){const b=r-a,o=n-t,d=Math.hypot(b,o);if(d<1e-6)return null;const x=b/d,u=o/d,v=r-x*(i*.65),y=n-u*(i*.65);return $.jsxs("g",{children:[$.jsx("line",{x1:a,y1:t,x2:v,y2:y,stroke:l,strokeWidth:h,strokeDasharray:c?_:void 0,strokeLinecap:"round"}),$.jsx("polygon",{points:V(r,n,b,o,i),fill:l})]})}function g({x:a,y:t,width:r,height:n,tone:l,dashed:c=!1,fontSize:h=14,children:i}){const _=A[l];return $.jsxs("g",{children:[$.jsx("rect",{x:a,y:t,width:r,height:n,rx:n/2,fill:_.fill,stroke:_.stroke,strokeWidth:1.25,strokeDasharray:c?"5 3":void 0,strokeOpacity:_.strokeOpacity}),$.jsx("text",{x:a+r/2,y:t+n/2+h*.34,textAnchor:"middle",fontSize:h,fontWeight:700,fill:_.text,className:"ssc-svg-text",children:i})]})}function j({color:a,dashed:t=!1}){return $.jsxs("svg",{className:"ssc-swatch-svg",viewBox:"0 0 28 16","aria-hidden":"true",focusable:"false",children:[$.jsx("line",{x1:"2",y1:"8",x2:"21",y2:"8",stroke:a,strokeWidth:"2.6",strokeDasharray:t?"4.8 3":void 0,strokeLinecap:"round"}),$.jsx("polygon",{points:"26,8 19,4.2 21,8 19,11.8",fill:a})]})}function z({ariaLabel:a}){return $.jsxs("svg",{className:"ssc-svg",viewBox:"0 0 740 326",preserveAspectRatio:"xMidYMid meet",role:"img","aria-label":a,children:[$.jsx("rect",{x:6,y:6,width:728,height:314,rx:10,fill:"var(--bg-sub)"}),$.jsxs(g,{x:64,y:16,width:96,height:28,tone:"neutral",children:[$.jsx("tspan",{children:"出発 "}),$.jsx("tspan",{className:"ssc-svg-math-it",fontSize:15.5,children:"φ"})]}),$.jsx("line",{x1:112,y1:44,x2:112,y2:86,stroke:"var(--text-sub)",strokeWidth:1.3,strokeDasharray:"3 3"}),$.jsx("circle",{cx:112,cy:86,r:2.8,fill:"var(--text-sub)"}),$.jsx(g,{x:496,y:16,width:216,height:28,tone:"upper",children:"上の道（総正定値）"}),$.jsxs("g",{children:[$.jsx("path",{d:"M 142,87 L 142,74 Q 142,68 148,68 L 398,68 Q 404,68 404,74 L 404,87",fill:"none",stroke:e.upper,strokeWidth:1.5,strokeDasharray:"4 3",strokeOpacity:.85}),$.jsx("text",{x:273,y:58,textAnchor:"middle",fontSize:14,fontWeight:700,fill:e.upper,className:"ssc-svg-text ssc-svg-halo",children:"2段ずつ組にする"})]}),$.jsx(m,{x1:156,y1:114,x2:213,y2:114,color:e.upper}),$.jsx(m,{x1:302,y1:114,x2:359,y2:114,color:e.upper}),$.jsx(m,{x1:448,y1:114,x2:492,y2:114,color:e.upper}),$.jsx("text",{x:512,y:120,textAnchor:"middle",fontSize:22,fontWeight:700,fill:e.upper,className:"ssc-svg-math",children:"…"}),$.jsx(m,{x1:532,y1:114,x2:575,y2:114,color:e.upper}),$.jsx(m,{x1:112,y1:142,x2:112,y2:213,color:e.lower,dashed:!0}),$.jsx("text",{x:130,y:184,textAnchor:"start",fontSize:22,fontWeight:700,fill:e.lower,className:"ssc-svg-math ssc-svg-halo",children:"Π"}),$.jsx(m,{x1:620,y1:142,x2:620,y2:206,color:e.upper}),$.jsx("text",{x:636,y:182,textAnchor:"start",fontSize:16.5,fontWeight:700,fill:e.upper,className:"ssc-svg-text ssc-svg-halo",children:"制限"}),$.jsx(m,{x1:156,y1:242,x2:213,y2:242,color:e.lower,dashed:!0}),$.jsx(m,{x1:302,y1:242,x2:416,y2:242,color:e.lower,dashed:!0}),$.jsx("text",{x:438,y:248,textAnchor:"middle",fontSize:22,fontWeight:700,fill:e.lower,className:"ssc-svg-math",children:"…"}),$.jsx(m,{x1:460,y1:242,x2:566,y2:242,color:e.lower,dashed:!0}),$.jsxs("text",{x:438,y:217,textAnchor:"middle",fontSize:20,fontWeight:700,fill:e.lower,className:"ssc-svg-halo",children:[$.jsx("tspan",{className:"ssc-svg-math-it",children:"ι"}),$.jsx("tspan",{className:"ssc-svg-math-it",dy:"3.8",fontSize:14,children:"ξ"})]}),$.jsx(p,{cx:112,cy:114,width:80,height:48,symbol:"X",sub:"0",tone:"start",fontSize:22,subFontSize:14.5}),$.jsx(p,{cx:258,cy:114,width:80,height:48,symbol:"X",sub:"1",tone:"upper",fontSize:22,subFontSize:14.5}),$.jsx(p,{cx:404,cy:114,width:80,height:48,symbol:"X",sub:"2",tone:"upper",fontSize:22,subFontSize:14.5}),$.jsx(p,{cx:620,cy:114,width:80,height:48,symbol:"X",sub:"m",subItalic:!0,tone:"upper",fontSize:22,subFontSize:14.5}),$.jsx(p,{cx:112,cy:242,width:80,height:48,symbol:"Y",sub:"0",tone:"lower",fontSize:22,subFontSize:14.5}),$.jsx(p,{cx:258,cy:242,width:80,height:48,symbol:"Y",sub:"1",tone:"lower",fontSize:22,subFontSize:14.5}),$.jsx(p,{cx:620,cy:242,width:88,height:52,symbol:"Y",sub:"m",subItalic:!0,tone:"end",fontSize:23,subFontSize:15}),$.jsx("text",{x:112,y:300,textAnchor:"middle",fontSize:13.5,fontWeight:600,fill:"var(--text-sub)",className:"ssc-svg-text",children:"不定値"}),$.jsx(g,{x:302,y:282,width:136,height:28,tone:"lower",dashed:!0,children:"下の道"}),$.jsx(g,{x:522,y:282,width:196,height:28,tone:"end",fontSize:13.5,children:"共通の終点（標準正定値）"})]})}function X({ariaLabel:a}){return $.jsxs("svg",{className:"ssc-svg",viewBox:"0 0 280 268",preserveAspectRatio:"xMidYMid meet",role:"img","aria-label":a,children:[$.jsx("rect",{x:3,y:3,width:274,height:262,rx:10,fill:"var(--bg-sub)"}),$.jsxs(g,{x:12,y:12,width:90,height:26,tone:"neutral",fontSize:14,children:[$.jsx("tspan",{children:"出発 "}),$.jsx("tspan",{className:"ssc-svg-math-it",fontSize:15,children:"φ"})]}),$.jsx(g,{x:152,y:12,width:116,height:26,tone:"upper",fontSize:14,children:"上の道"}),$.jsx("text",{x:140,y:58,textAnchor:"middle",fontSize:14,fontWeight:700,fill:e.upper,className:"ssc-svg-text",children:"総正定値・2段ずつの組"}),$.jsx(m,{x1:91,y1:92,x2:125,y2:92,color:e.upper,strokeWidth:2.7,headSize:8.4}),$.jsx("text",{x:140,y:98,textAnchor:"middle",fontSize:20,fontWeight:700,fill:e.upper,className:"ssc-svg-math",children:"…"}),$.jsx(m,{x1:155,y1:92,x2:186,y2:92,color:e.upper,strokeWidth:2.7,headSize:8.4}),$.jsx(m,{x1:54,y1:117,x2:54,y2:173,color:e.lower,dashed:!0,strokeWidth:2.7,headSize:8.4,dashPattern:"6 3.5"}),$.jsx("text",{x:68,y:151,textAnchor:"start",fontSize:20,fontWeight:700,fill:e.lower,className:"ssc-svg-math ssc-svg-halo",children:"Π"}),$.jsx(m,{x1:224,y1:117,x2:224,y2:167,color:e.upper,strokeWidth:2.7,headSize:8.4}),$.jsx("text",{x:210,y:150,textAnchor:"end",fontSize:16,fontWeight:700,fill:e.upper,className:"ssc-svg-text ssc-svg-halo",children:"制限"}),$.jsx(m,{x1:91,y1:198,x2:125,y2:198,color:e.lower,dashed:!0,strokeWidth:2.7,headSize:8.4,dashPattern:"6 3.5"}),$.jsx("text",{x:140,y:204,textAnchor:"middle",fontSize:20,fontWeight:700,fill:e.lower,className:"ssc-svg-math",children:"…"}),$.jsx(m,{x1:155,y1:198,x2:180,y2:198,color:e.lower,dashed:!0,strokeWidth:2.7,headSize:8.4,dashPattern:"6 3.5"}),$.jsxs("text",{x:140,y:179,textAnchor:"middle",fontSize:19,fontWeight:700,fill:e.lower,className:"ssc-svg-halo",children:[$.jsx("tspan",{className:"ssc-svg-math-it",children:"ι"}),$.jsx("tspan",{className:"ssc-svg-math-it",dy:"3.4",fontSize:13,children:"ξ"})]}),$.jsx(p,{cx:54,cy:92,width:68,height:44,symbol:"X",sub:"0",tone:"start",fontSize:21,subFontSize:14}),$.jsx(p,{cx:224,cy:92,width:68,height:44,symbol:"X",sub:"m",subItalic:!0,tone:"upper",fontSize:21,subFontSize:14}),$.jsx(p,{cx:54,cy:198,width:68,height:44,symbol:"Y",sub:"0",tone:"lower",fontSize:21,subFontSize:14}),$.jsx(p,{cx:224,cy:198,width:72,height:46,symbol:"Y",sub:"m",subItalic:!0,tone:"end",fontSize:21.5,subFontSize:14}),$.jsx(g,{x:12,y:234,width:114,height:26,tone:"lower",dashed:!0,fontSize:14,children:"下の道"}),$.jsx(g,{x:136,y:234,width:132,height:26,tone:"end",fontSize:14,children:"共通の終点"})]})}function C(){const a=Z.useRef(null),r=k(a,680)<600,n="分岐出発形式 φ の出発点 X0 から共通の終点 Ym へ向かう二本の道の比較図。実線の上の道は総正定値の上段 X0→…→Xm（2段ずつ組にする）を進み右端で Ym へ制限する。破線の下の道は左端 Π で X0 から Y0 へ降り、下段 Y0→…→Ym を ι_ξ で進む。";return $.jsx(S,{ariaLabel:"静止図 71.1 二本のテータリフト鎖と終点での比較",title:"静止図 71.1　二本のテータリフト鎖と終点での比較",subtitle:$.jsxs($.Fragment,{children:["分岐出発形式 ",$.jsx(s,{tex:"\\varphi"})," から二本の道をたどり、共通の終点"," ",$.jsx(s,{tex:"Y_m"})," で比べます（",$.jsx(s,{tex:"X_j, Y_j"})," は対応する形式空間の略記）。"]}),disclaimer:"二本の道の構成を比較するための模式図です。",children:$.jsxs("div",{ref:a,className:"ssc-wrap",children:[$.jsx("div",{className:"ssc-panel",children:r?$.jsx(X,{ariaLabel:n}):$.jsx(z,{ariaLabel:n})}),$.jsxs("div",{className:"ssc-summary",children:[$.jsxs("ul",{className:"ssc-legend-list",children:[$.jsxs("li",{className:"ssc-legend-item",children:[$.jsx(j,{color:e.upper}),$.jsxs("span",{className:"ssc-legend-body",children:[$.jsxs("span",{className:"ssc-legend-strong",children:["上の道 ",$.jsx(s,{tex:"B_{\\xi,\\Psi_\\xi}"}),"（実線）："]}),"上段を進んで右端で制限します。",$.jsx(s,{tex:"\\Psi_\\xi"})," は上の鎖全体で使う係数です。"]})]}),$.jsxs("li",{className:"ssc-legend-item",children:[$.jsx(j,{color:e.lower,dashed:!0}),$.jsxs("span",{className:"ssc-legend-body",children:[$.jsx("span",{className:"ssc-legend-strong",children:"下の道（破線）："}),"左端 ",$.jsx(s,{tex:"\\Pi = \\Pi_{g,t_0}"})," で ",$.jsx(s,{tex:"X_0 \\to Y_0"})," ","へ降り、下段を ",$.jsx(s,{tex:"\\iota_\\xi"})," で ",$.jsx(s,{tex:"Y_0 \\to \\dots \\to Y_m"})," ","へ進みます。"]})]})]}),$.jsxs("div",{className:"ssc-compare-box",children:[$.jsxs("div",{className:"ssc-compare-eq",children:[$.jsx("span",{className:"ssc-eq-term is-lower",children:$.jsx(s,{tex:"\\iota_\\xi(\\Pi_{g,t_0}\\varphi)"})}),$.jsx("span",{className:"ssc-eq-op",children:$.jsx(s,{tex:"="})}),$.jsx("span",{className:"ssc-eq-term is-upper",children:$.jsx(s,{tex:"c_{\\mathrm{ss}}\\,B_{\\xi,\\Psi_\\xi}\\varphi"})})]}),$.jsxs("p",{className:"ssc-compare-cond",children:["定理 71.1：",$.jsx(s,{tex:"\\xi"})," を固定した ",$.jsx(s,{tex:"Y_m"})," の形式空間で比較し、",$.jsx(s,{tex:"g, t_0"})," を固定すると定数 ",$.jsx(s,{tex:"c_{\\mathrm{ss}} \\neq 0"})," ","は ",$.jsx(s,{tex:"\\xi, \\varphi"})," に依りません。"]})]})]})]})})}const B=`# 第<!--chnum:seesaw-theta-chains-->71<!--/chnum-->章 二本のテータリフト鎖と保型シーソー恒等式——ベッセル周期とポアンカレ写像

<!--ch:theta-kernels-seesaw-->[第70章](./ch70-theta-kernels-and-seesaw-duality.md)<!--/ch-->では、重み付き有限集合の上で順方向と逆向きのリフトが部分空間への制限を介して内積で釣り合うこと（<!--ref:theta-kernels-seesaw#prop-70-1|第{n}章 命題 {n}.1-->[第70章 命題 70.1](./ch70-theta-kernels-and-seesaw-duality.md#prop-70-1)<!--/ref-->）を示し、二つのユニタリ群を同じ空間に載せるシンプレクティック双対対を定式化した。しかし有限模型だけでは、連続変数をもつ商空間上の周期積分が収束するかどうかも、総定値側と不定値側をどの段数・どの制限位置で繋げば終点の同じ空間で比較できるかもまだ決まっていない。

比較する二本の写像の始域・終域と制限の位置を先に確かめよう。<!--ref:admissible-data-scales#thm-69-1|第{n}章 定理 {n}.1-->[第69章 定理 69.1](./ch69-admissible-data-and-scale-parameters.md#thm-69-1)<!--/ref-->で固定する許容データ$D$のもとで、二本の鎖はともに**左端の分岐出発形式空間$\\mathcal{A}_0^{\\mathrm{ram}}(X_0)$（総正定値エルミート空間$X_0$上の代数的保型形式の部分空間）を始域**とし、捻り指標$\\xi$に依らない**右端の総正定値空間$Y_m$上の（固定した重みの）滑らかな代数的保型形式全体の空間$\\mathcal{A}(Y_m)$を共通の終域**とする（許容される各捻り指標$\\xi$ごとに、両者の像は$\\xi$に応じたレベル等の条件を満たす部分空間に入る）。全体の配置は<!--ref:seesaw-theta-chains#sec-71-3|§{n}.3-->[§71.3](#sec-71-3)<!--/ref-->の<!--ref:seesaw-theta-chains#fig-71-01|静止図 {n}.1-->[静止図 71.1](#fig-71-01)<!--/ref-->も先に見られる：

- **上の道（$B_{\\xi, \\Psi_\\xi}\\colon \\mathcal{A}_0^{\\mathrm{ram}}(X_0) \\to \\mathcal{A}(Y_m)$）**：全段が総正定値な空間列$X_0 \\to X_1 \\to \\cdots \\to X_m$を各固定レベルの有限類集合上の重み付き和で進み、右端$X_m$に到達したあと**最後に階数が$1$小さい$Y_m$のユニタリ群へ制限**して$\\mathcal{A}(Y_m)$に入る。
- **下の道（$\\iota_\\xi \\circ \\Pi_{g, t_0}\\colon \\mathcal{A}_0^{\\mathrm{ram}}(X_0) \\to \\mathcal{A}(Y_m)$）**：まず左端でベッセル周期と有限次元空間のリース表現から作る**ポアンカレ写像$\\Pi_{g, t_0}\\colon \\mathcal{A}_0(X_0) \\to \\mathcal{P}(Y_0)$**によって、$X_0$上の形式を不定値空間$Y_0$上の離散系列空間$\\mathcal{P}(Y_0)$へ移し、そこから$Y_0 \\to Y_1 \\to \\cdots \\to Y_m$の$m$段のテータリフト合成$\\iota_\\xi\\colon \\mathcal{P}(Y_0) \\to \\mathcal{A}(Y_m)$で同じ終点へ届く。

そこで本章では、この配置を支える$X_j, Y_j$の階数差・符号変化と出発形式の平均射影を整えたうえで（§71.1）、原典のベッセル部分群と収束保証のもとで周期積分から$\\Pi_{g, t_0}$をリース表現により構成し（§71.2）、終点で二本の鎖を比較する保型シーソー恒等式(71.4)を文献から受け取って非零定数$c_{\\mathrm{ss}} \\ne 0$を一度だけ吸収し、すべての許容捻り指標$\\xi$とすべての分岐出発形式$\\varphi$で成り立つ一斉等式$\\iota_\\xi(z_\\varphi) = B_{\\xi, \\Psi_\\xi}\\varphi$を導く（§71.3）。

---

<a id="sec-71-1"></a>
## §71.1 階数・符号と分岐出発形式

::: prereq
### 有限体の乗法群の巡回性 | <!--ref:finite-fields#thm-33-1|第{n}章 定理 {n}.1-->[第33章 定理 33.1](./ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref-->
有限体$F$の単元群$F^\\times$が位数$\\#F - 1$の巡回群であること。

### CM体の内在的複素共役と標準エルミート空間 | <!--ref:cm-fields-inert-primes#prop-55-1|第{n}章 命題 {n}.1-->[第55章 命題 55.1](./ch55-cm-fields-and-inert-primes.md#prop-55-1)<!--/ref-->・<!--ref:cm-theta-behrend#def-66-1|第{n}章 定義 {n}.1-->[第66章 定義 66.1](./ch66-cm-theta-and-inert-divisibility.md#def-66-1)<!--/ref-->
CM拡大$E/F$の内在的複素共役$\\tau_E$、CM型$\\Phi$、および総正定値な標準エルミート空間の設定。

### 総定値ユニタリ群のコンパクト性と代数的保型形式 | <!--ref:algebraic-automorphic-forms#thm-64-1|第{n}章 定理 {n}.1-->[第64章 定理 64.1](./ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-1)<!--/ref-->・<!--ref:algebraic-automorphic-forms#def-64-2|定義 {n}.2-->[定義 64.2](./ch64-definite-unitary-and-algebraic-modular-forms.md#def-64-2)<!--/ref-->
実素点でのコンパクト性、二重剰余類の有限性、および代数的保型形式空間の定義。

### 許容データの存在と尺度・分解素数 | <!--ref:admissible-data-scales#def-69-1|第{n}章 定義 {n}.1-->[第69章 定義 69.1](./ch69-admissible-data-and-scale-parameters.md#def-69-1)<!--/ref-->・<!--ref:admissible-data-scales#lem-69-1|補題 {n}.1-->[補題 69.1](./ch69-admissible-data-and-scale-parameters.md#lem-69-1)<!--/ref-->・<!--ref:admissible-data-scales#thm-69-1|定理 {n}.1-->[定理 69.1](./ch69-admissible-data-and-scale-parameters.md#thm-69-1)<!--/ref-->
十分大きな自然数$x$に対する許容データ$D$の存在と、尺度$m, r, k, t, a = xb$および分解$M = p_0 p_1 = \\alpha\\overline{\\alpha},\\ N = \\beta\\overline{\\beta}$。
:::

### 許容データと空間列 $X_j, Y_j$ の階数・符号

ここからは有限集合の模型を離れ、実際の証明に使う二本の鎖の空間列を固定する。**ルーク・サーナウ**（Luke Sernau [\`[Ser26]\`](../references/bibliography.md#bib-ser26)）の\`New.eventually_exists_data\`にあたり、**マイケル・ルビンスタイン**（Michael Rubinstein [\`[Rub26]\`](../references/bibliography.md#bib-rub26)）の短縮版解説 Step 11 とも照合した<!--ref:admissible-data-scales#thm-69-1|第{n}章 定理 {n}.1-->[第69章 定理 69.1](./ch69-admissible-data-and-scale-parameters.md#thm-69-1)<!--/ref-->により、固定した補助組$P = (q_0, d)$と$0 < \\varepsilon < \\frac{1}{100}$に対し、十分大きな自然数$x$において具体的な尺度で選んだ許容データ一式$D$（\`New.Data\`）を$1$つ固定する。

一般の\`New.Data\`自体に最小の$2$冪・$3$冪が定義されているわけではないが、<!--ref:admissible-data-scales#thm-69-1|第{n}章 定理 {n}.1-->[第69章 定理 69.1](./ch69-admissible-data-and-scale-parameters.md#thm-69-1)<!--/ref-->に従って具体的な尺度で選んだこの$D$では、$m$が$\\sqrt{x}$以上の最小の$2$冪（$x \\ge 2$より$m$は正の偶数）、$r$が$x^5$以上の最小の$3$冪であり、$k := r + 1 - m > 0$、$t := 5r$が定まっている。また円分CM体$E$（最大総実部分体$F = E^+$）とそのCM型$\\Phi$（$f := \\#\\Phi$）、および相異なる完全分解素数$p_0, p_1, N$の分解$M := p_0 p_1 = \\alpha\\overline{\\alpha}$、$N = \\beta\\overline{\\beta}$も組として固定されている。ここで<!--ch:admissible-data-scales-->[第69章](./ch69-admissible-data-and-scale-parameters.md)<!--/ch-->から引き継ぐ$\\alpha \\in \\mathcal{O}_K$は[\`[Ser26]\`](../references/bibliography.md#bib-ser26)では\`D.piMBar\` $= \\alpha$にあたり、主レベルを定める元は$\\alpha$を$\\mathcal{O}_E$に写してから内在的複素共役をとった$\\pi_M = \\mathrm{D.piM} = \\overline{\\alpha}$（したがって$\\overline{\\pi_M} = \\alpha$）、また$\\pi_N = \\mathrm{D.piN} = \\beta$である。

[\`[Ser26]\`](../references/bibliography.md#bib-ser26)（\`X\`, \`RowIndex\`, \`Y\`, \`signsY\`, \`isStd_spaceY_of_le\`）の空間設定に従い、上段と下段のエルミート空間を定めよう。ここでも「エルミート空間」と「そのユニタリ群上の保型形式空間」を明確に区別する。各添字$j \\in \\{0, 1, \\dots, m\\}$に対し、上段の$E$上エルミート空間$X_j$は階数

$$
n_j := \\operatorname{rank}_E(X_j) = k + j(t + 1) \\qquad (0 \\le j \\le m) \\tag{71.1}
$$

をもち、すべての段$0 \\le j \\le m$で総正定値（標準正定値）である。一方、下段の$E$上エルミート空間$Y_j$は階数$\\operatorname{rank}_E(Y_j) = r + jt$をもち、両者の階数差は

$$
n_j - (r + jt) = 1 - m + j \\qquad (0 \\le j \\le m)
$$

となるため、$j = 0$の$1 - m < 0$から$j = m - 1$の$0$を経て、終点$j = m$では$+1$（$Y_m$の階数は$X_m$より$1$小さい$n_m - 1$）へと途中で符号を反転させる。この階数差の反転は、章冒頭で見た両端の包含と写像の向きに整合している：左端$j = 0$では$X_0$の階数$k$が$Y_0$の階数$r = k + m - 1$より小さく、右端$j = m$では逆に$Y_m$の階数が$X_m$より$1$小さい。ただし、階数差だけから部分群や写像が自動的に決まるわけではなく、左端でベッセル部分群と周期写像$\\Pi_{g, t_0}\\colon \\mathcal{A}_0(X_0) \\to \\mathcal{P}(Y_0)$を定め、右端で$X_m$から$Y_m$への制限付き写像を組んで終域$\\mathcal{A}(Y_m)$に揃える構成は、具体的なエルミート形式の選び方と[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の定義による。

さらに$Y_j$のエルミート形式の符号（無限素点での対角符号、実埋め込みごとに共通）は、最初の$r$個の基底番号$u \\in \\{0, 1, \\dots, r - 1\\}$について$A(u) := \\max(u + 1 - k, 0)$とおくとき

$$
\\varepsilon_{j, u} := (-1)^{A(u) + \\min(A(u),\\, j)} \\qquad (0 \\le u \\le r - 1) \\tag{71.2}
$$

と定められ、段$j$に応じて追加される残りの$jt$個の基底の符号はすべて$+1$である。

この式を手で分解すると構造が見える。$0 \\le u \\le k - 1$では$A(u) = 0$ゆえ全段で$\\varepsilon_{j, u} = +1$である。一方$k \\le u \\le r - 1$では（重み尺度$a = xb$と区別して）$c := A(u) = u + 1 - k$とおくと、$c$は$1$から$r - k = m - 1$までを動き、$c \\le j$となる項では指数が$2c$（偶数）になって符号$+1$へ切り替わり、$c > j$となる項では$(-1)^{c + j}$が交互に$\\pm 1$をとる（一般の負符号数$\\lfloor (m - j)/2\\rfloor$は<!--ex:seesaw-theta-chains#exr-71-1|問題 {n}.1-->[問題 71.1](../exercises/ex71.md#exr-71-1)<!--/ex--> (2)）。とくに$j = 0$では負符号がちょうど$m/2 \\ge 1$個現れて$Y_0$は不定値空間になり、$j = m - 1, m$ではすべての符号が$+1$となって$Y_{m-1}, Y_m$はともに標準正定値空間である。

尺度の式だけを確認するため、<!--ref:behrend-iwasawa-tower#sec-68-3|第{n}章 §{n}.3-->[第68章 §68.3](./ch68-behrend-sphere-and-iwasawa-tower.md#sec-68-3)<!--/ref-->末の検算と同じ$x = 5$に<!--ref:admissible-data-scales#def-69-1|第{n}章 定義 {n}.1-->[第69章 定義 69.1](./ch69-admissible-data-and-scale-parameters.md#def-69-1)<!--/ref-->の尺度式を当てはめると（許容データの存在条件ではなく単なる尺度代入の例）、$m = 4,\\ r = 6561,\\ k = 6558,\\ t = 32805$となり、負符号の個数は$j = 0, 1, 2, 3, 4$で順に$2, 1, 1, 0, 0$となる。

| 段$j$ | $c = 1$ | $c = 2$ | $c = 3$ | $Y_j$の負符号数 | 空間の定値性 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $0$ | $-1$ | $+1$ | $-1$ | $2$ | 不定値 |
| $1$ | $+1$ | $-1$ | $+1$ | $1$ | 不定値 |
| $2$ | $+1$ | $+1$ | $-1$ | $1$ | 不定値 |
| $3$ | $+1$ | $+1$ | $+1$ | $0$ | 標準正定値 |
| $4$ | $+1$ | $+1$ | $+1$ | $0$ | 標準正定値 |

総正定値な$X_j$（および終点$Y_m$）では、<!--ref:algebraic-automorphic-forms#thm-64-1|第{n}章 定理 {n}.1-->[第64章 定理 64.1](./ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-1)<!--/ref-->の通り無限素点のユニタリ群がコンパクトであるため、固定レベルの代数的保型形式は有限個の二重剰余類の代表元における値（安定化群不変ベクトルの組）に帰着し、内積もその固定レベルでの有限類和で計算できる。これに対し不定値空間$Y_0$では、具体的なエルミート形式の選択（次節のベッセル部分群の構成もこの具体的な形式に基づく）を実素点で見ると、符号$+1$の基底（$u = 0$）と符号$-1$の基底（$u = k,\\ c = 1$）が張るグラム行列$I_{1, 1} = \\operatorname{diag}(1, -1)$の$2$次元部分空間上で、任意の実数$\\eta \\in \\mathbb{R}$に対して双曲線ブロック

$$
B(\\eta) := \\begin{pmatrix} \\cosh\\eta & \\sinh\\eta \\\\ \\sinh\\eta & \\cosh\\eta \\end{pmatrix}
$$

が$B(\\eta)^* I_{1, 1} B(\\eta) = I_{1, 1}$を満たす（残りの座標を恒等写像で延長すれば$\\mathrm{U}(Y_0)_\\infty$の元になり、$\\eta \\to +\\infty$で$\\cosh\\eta$が非有界となるため、無限素点の群$\\mathrm{U}(Y_0)_\\infty$は非コンパクトである）。

そのため次節で導入する$Y_0$上の離散系列空間は、指定レベルと無限素点の離散系列型条件に対する[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の定理によって$\\mathbb{C}$上有限次元に抑えられるものの、各元は連続変数の商空間上の関数<!--mn:mn-71-1-->であり、内積や周期は商空間上の連続積分として測られる。

::: margin mn-71-1 | 空間の有限次元性と定義域の違い | 各元は連続変数の商空間上の関数
ベクトル空間として有限次元であることと、有限集合上の重み付き和で表せることとは別です。$Y_0$上の空間は指定レベルと無限素点の離散系列型条件により[\`[Ser26]\`](../references/bibliography.md#bib-ser26)で有限次元であることが示されますが、関数自体は連続変数の商空間上で定義されるため、内積や周期には連続積分が必要です。
:::

### 出発形式空間と中心作用の平均射影

次に鎖の左端（$j = 0$）の$X_0$側における出発形式の空間を定めよう。[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`New.Data.SourceForm\`（これを$\\mathcal{A}_0(X_0)$と記す）は、$X_0$上でレベル\`levelX 0\`（$\\pi_M = \\overline{\\alpha}$に関する主レベル\`chosenLevel\`に属し、さらに最終行が法$\\pi_N = \\beta$で$(0, \\dots, 0, 1)$に合同という条件を課したコンパクト開部分群）をもち、無限素点群$\\mathrm{U}(X_0)_\\infty$の指定された群作用（重み表現）$\\rho$を備えた値空間$W_0$に値をとる代数的保型形式全体の空間である。

ここで$\\zeta := e(1/q_1)$とおくと、<!--ref:admissible-data-scales#sec-69-2|第{n}章 §{n}.2-->[第69章 §69.2](./ch69-admissible-data-and-scale-parameters.md#sec-69-2)<!--/ref-->で構成した$E = K(\\zeta)$の$\\mathbb{Q}$-基底$\\mathcal{E}$（$n_E := [E : \\mathbb{Q}] = 2\\varphi(q_1)$個の積単項式$\\zeta^a(\\sqrt{-d})^b$）は、$\\Phi_{q_1}(\\zeta) = 0$と$(\\sqrt{-d})^2 + d = 0$により$\\mathcal{O}_E$の部分環$R := \\mathbb{Z}[\\zeta, \\sqrt{-d}] \\subseteq \\mathcal{O}_E$の$\\mathbb{Z}$-基底をなす。<!--ref:admissible-data-scales#lem-69-1|第{n}章 補題 {n}.1-->[第69章 補題 69.1](./ch69-admissible-data-and-scale-parameters.md#lem-69-1)<!--/ref--> (1)の条件$p \\equiv 1 \\pmod{q_2^2}$を満たす各素数$p \\in \\{N, p_0, p_1\\}$では、$q_1 \\mid p - 1$、$K$での分解、および$p \\nmid 2d$（$2d \\mid q_2$）により、円分多項式$\\Phi_{q_1}(X)$と$Y^2 + d$は法$p$でともに相異なる一次因子の積へ分解する（<!--ref:cm-fields-inert-primes#thm-55-1|第{n}章 定理 {n}.1-->[第55章 定理 55.1](./ch55-cm-fields-and-inert-primes.md#thm-55-1)<!--/ref--> (2)・<!--ref:prime-splitting-quadratic#thm-54-2|第{n}章 定理 {n}.2-->[第54章 定理 54.2](./ch54-prime-splitting-and-quadratic-laws.md#thm-54-2)<!--/ref--> (1)）。したがって積基底に関する$\\mathbb{F}_p$-次元$n_E$の比較と各一次因子への中国剰余定理（<!--ref:prime-ideal-factorization#prop-53-1|第{n}章 命題 {n}.1-->[第53章 命題 53.1](./ch53-ideals-and-prime-ideal-factorization.md#prop-53-1)<!--/ref--> (1)）から、$\\mathbb{F}_p$-代数の同型

$$
R/pR \\cong \\mathbb{F}_p[X, Y]/\\bigl(\\overline{\\Phi}_{q_1}(X),\\, Y^2 + \\overline{d}\\bigr) \\cong \\mathbb{F}_p^{n_E}
$$

が成り立つ。この直積代数$\\mathbb{F}_p^{n_E}$上で乗法表現行列のトレースによる双線形形式$(x, y) \\mapsto \\sum_{l=1}^{n_E} x_l y_l$は各成分の積の和となって非退化であり、これは$R$の$\\mathbb{Z}$-基底$\\mathcal{E}$に関する乗法表現行列を法$p$へ還元したトレース対に等しいから、$p$は$R$の判別式$\\operatorname{disc}(\\mathcal{E})$を割らない。ゆえに<!--ref:admissible-data-scales#sec-69-2|第{n}章 §{n}.2-->[第69章 §69.2](./ch69-admissible-data-and-scale-parameters.md#sec-69-2)<!--/ref-->の$\\mathcal{O}_E$の整基底からの変換行列式$\\det P$（$\\operatorname{disc}(\\mathcal{E}) = (\\det P)^2 d_E$）は法$p$で可逆となり、包含が誘導する$R/pR \\to \\mathcal{O}_E/p\\mathcal{O}_E$も同型となって$\\mathcal{O}_E/p\\mathcal{O}_E \\cong \\mathbb{F}_p^{n_E}$を与える。各成分への射影の核から$p\\mathcal{O}_E$を含む剰余次数$1$の相異なる極大イデアルが$n_E$個得られるため、<!--ref:prime-splitting-quadratic#thm-54-1|第{n}章 定理 {n}.1-->[第54章 定理 54.1](./ch54-prime-splitting-and-quadratic-laws.md#thm-54-1)<!--/ref--> (1)より素数$N$（ならびに同条件のもとで<!--ch:second-moment-preimage-->[第72章](./ch72-second-moment-and-preimage-dimension.md)<!--/ch-->が用いる$p_0, p_1$）は合成体$E$でも完全分解する。

したがって$p = N = \\beta\\overline{\\beta}$において$\\beta$を割る各素点$w \\mid \\beta$の剰余体は位数$N$をもち、その単元群は位数$N - 1$の巡回群である（<!--ref:finite-fields#thm-33-1|第{n}章 定理 {n}.1-->[第33章 定理 33.1](./ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref--> (2)）。[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`scalingGenerator\`は、$w$（およびユニタリ条件に対応する共役$\\overline{w}$）にこの剰余単元生成元から定まる成分を置き、$w$と$\\overline{w}$以外のすべての素点では成分が$1$となる有限アデール中心元である。これが中心表現\`centralRep\`を通じて$\\mathcal{A}_0(X_0)$上に定める線形作用素を$Z_w$と書くと、同文献の\`centralRep_scalingGenerator_pow_eq_one\`より

$$
Z_w^{N - 1} = \\operatorname{id}
$$

が成り立つ。

そして\`ramifiedSourceForms\`（これを$\\mathcal{A}_0^{\\mathrm{ram}}(X_0)$と記す）は、$\\mathcal{A}_0(X_0)$のうち各素点$w \\mid \\beta$について

$$
\\sum_{i=0}^{N-2} Z_w^i \\varphi = 0
$$

を満たす部分空間（指定された各平均作用の核の共通部分）である。たとえば最小の非自明な位数$d = 2$の例として$\\mathbb{C}^2$上の対合$Z(v_0, v_1) = (v_0, -v_1)$を試すと、平均条件$v + Zv = (2v_0, 0) = (0, 0)$は第$1$成分が$v_0 = 0$であるという条件にあたり、$Z$-不変な第$1$座標方向$\\{(v_0, 0)\\}$を取り除いて、$Z$で符号が反転する第$2$座標方向$\\{(0, v_1)\\}$の空間を残す。一般の有限位数作用素でも$1$つの平均条件が取り除くのは$Z_w$の自明成分（不変部分空間）にほかならず、複数の素点$w \\mid \\beta$にわたって課すときはそれらの核の共通部分をとることになる。なお、中心作用の自明成分かどうかということと、より大きな群に関する不変性とは区別する。たとえば中心作用が自明であることだけから形式の$w$における不分岐性は言えない。

<a id="lem-71-1"></a>
> **補題 71.1（有限位数作用の平均射影と分岐部分空間の分解）**
> 複素ベクトル空間$V$上の線形作用素$Z\\colon V \\to V$が、正整数$d \\in \\mathbb{N}$に対して$Z^d = \\operatorname{id}_V$を満たすとする。平均作用素$P_Z := \\frac{1}{d}\\sum_{i=0}^{d-1} Z^i$について次が成り立つ。
>
> 1. **べき等性と不変空間への射影**
>    $Z P_Z = P_Z Z = P_Z$かつ$P_Z^2 = P_Z$が成り立ち、$\\operatorname{Im}(P_Z) = V^Z := \\{v \\in V : Zv = v\\}$である。
> 2. **固定部分空間と零和部分空間への直和分解**
>    $\\ker(P_Z) = \\bigl\\{v \\in V : \\sum_{i=0}^{d-1} Z^i v = 0\\bigr\\}$であり、空間全体は
>
>    $$
>    V = V^Z \\oplus \\ker(P_Z)
>    $$
>
>    と直和分解される。さらに$V$が正定値エルミート内積$\\langle \\cdot, \\cdot\\rangle_V$をもち$Z$がユニタリ作用素（$\\langle Z u, Z v\\rangle_V = \\langle u, v\\rangle_V$）ならば、この直和分解は直交直和である。

**証明.** **(1)** $Z^d = \\operatorname{id}_V$より、和の添字を$j = i + 1 \\bmod d$と移せば

$$
Z P_Z = \\frac{1}{d}\\sum_{i=0}^{d-1} Z^{i+1} = \\frac{1}{d}\\sum_{j=0}^{d-1} Z^j = P_Z = P_Z Z
$$

を得る。したがって任意の$v \\in V$で

$$
P_Z(P_Z v)
= \\frac{1}{d}\\sum_{i=0}^{d-1} Z^i(P_Z v)
= \\frac{1}{d}\\sum_{i=0}^{d-1} P_Z v
= P_Z v
$$

となり$P_Z^2 = P_Z$が成り立つ。また$Z(P_Z v) = P_Z v$より$\\operatorname{Im}(P_Z) \\subseteq V^Z$であり、逆に$v \\in V^Z$なら$P_Z v = \\frac{1}{d}\\sum_{i=0}^{d-1} v = v$ゆえ$V^Z \\subseteq \\operatorname{Im}(P_Z)$となる。

**(2)** $d \\ge 1$より$P_Z v = 0 \\iff \\sum_{i=0}^{d-1} Z^i v = 0$である。任意の$v \\in V$は$v = P_Z v + (v - P_Z v)$と分解され、$P_Z v \\in \\operatorname{Im}(P_Z) = V^Z$かつ$P_Z(v - P_Z v) = P_Z v - P_Z^2 v = 0$より$v - P_Z v \\in \\ker(P_Z)$である。

さらに$v \\in V^Z \\cap \\ker(P_Z)$なら$v = P_Z v = 0$となるので直和分解$V = V^Z \\oplus \\ker(P_Z)$が従う。$Z$がユニタリなら$Z^{-1} = Z^*$より$\\langle Z^i u, v\\rangle_V = \\langle u, Z^{-i} v\\rangle_V$ゆえ$P_Z^* = \\frac{1}{d}\\sum_{i=0}^{d-1} Z^{d-i} = P_Z$となり、$u \\in V^Z,\\ w \\in \\ker(P_Z)$に対して$\\langle u, w\\rangle_V = \\langle P_Z u, w\\rangle_V = \\langle u, P_Z w\\rangle_V = 0$を得る。$\\blacksquare$

補題 71.1 を$d = N - 1$の各中心作用$Z_w$（$w \\mid \\beta$）に適用すると、個々の$\\sum_{i=0}^{N-2} Z_w^i \\varphi = 0$は$Z_w$の自明成分（不変部分空間$V^{Z_w}$）を取り除いて核$\\ker(P_{Z_w})$へ落とす条件であり、$\\mathcal{A}_0^{\\mathrm{ram}}(X_0)$はすべての$w \\mid \\beta$にわたるそれらの核の共通部分$\\bigcap_{w \\mid \\beta}\\ker(P_{Z_w})$であることが分かる（巡回固有空間への詳しい直交分解は<!--ex:seesaw-theta-chains#exr-71-2|問題 {n}.2-->[問題 71.2](../exercises/ex71.md#exr-71-2)<!--/ex--> (1)）。

---

<a id="sec-71-2"></a>
## §71.2 ベッセル周期とポアンカレ写像

::: prereq
### 有限次元正定値エルミート空間のリース表現 | <!--ref:theta-kernels-seesaw#thm-70-1|第{n}章 §{n}.1 定理 {n}.1-->[第70章 §70.1 定理 70.1](./ch70-theta-kernels-and-seesaw-duality.md#thm-70-1)<!--/ref-->
有限次元正定値エルミート内積空間上の反線形汎関数を表現する元の一意存在。

### 二本の鎖の空間列と出発形式空間 | <!--ref:seesaw-theta-chains#sec-71-1|§{n}.1-->[§71.1](#sec-71-1)<!--/ref-->
許容データ$D$、エルミート空間$X_0, Y_0$、および無限素点側の群作用$\\rho$を備えた値空間$W_0$の出発形式空間$\\mathcal{A}_0(X_0)$。
:::

### 主レベル離散系列空間とベッセル周期

左端の空間$X_0$と$Y_0$は前節で定めたが、不定値空間$Y_0$上の空間$\\mathcal{P}(Y_0)$は有限集合の重み付き和ではなく連続商空間上の関数空間である。そのため出発形式$\\varphi \\in \\mathcal{A}_0(X_0)$を$Y_0$側の元へ移すには、商空間上の周期積分が絶対収束することと、<!--ref:theta-kernels-seesaw#thm-70-1|第{n}章 定理 {n}.1-->[第70章 定理 70.1](./ch70-theta-kernels-and-seesaw-duality.md#thm-70-1)<!--/ref--> (3)（有限次元のリース表現定理）を適用できるだけの正定値内積と有限次元性が備わっていることの両方を押さえる必要がある。

[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`principalForms\`は、$Y_0$上で指定された離散系列型——非コンパクトな無限素点群$\\mathrm{U}(Y_0)_\\infty$の作用のもとで二乗可積分な既約表現に由来する無限素点側の表現の種類（変換型）を指定する条件——をもち、有限素点側では$\\pi_M$に関する主レベルの部分群で右不変な保型形式からなる空間$\\mathcal{P}(Y_0)$である。同文献において$\\mathcal{P}(Y_0)$は、商空間上の積分による正定値エルミート内積$\\langle \\cdot, \\cdot\\rangle_{Y_0}$（本書の規約に従い第$1$変数反線形・第$2$変数線形）をもち、しかも**$\\mathbb{C}$上有限次元である**ことが証明されている。

では、総正定値空間$X_0$上の出発形式$\\varphi \\in \\mathcal{A}_0(X_0)$を用いて、連続商空間上の形式$y \\in \\mathcal{P}(Y_0)$のどの成分をどう測ればよいだろうか。<!--ch:algebraic-automorphic-forms-->[第64章](./ch64-definite-unitary-and-algebraic-modular-forms.md)<!--/ch-->では有限素点側だけを束ねた有限アデールを扱ったが、不定値空間$Y_0$上の$y$は実素点にも連続変数をもつため、ここでは基礎体$F$の無限素点側と有限素点側を合わせたアデール環$\\mathbb{A}_F$上の群を舞台にとる。[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`besselPeriod\`および\`inner_poincareAt\`では、$\\mathrm{U}(Y_0)$内のベッセル部分群$R_0 = U_0 \\rtimes H_0$上で周期積分を定める。ここで$U_0$はユニポテント部分群、$\\psi_{U_0}$はその上の**非退化な指標**（generic character）、$H_0$は$\\mathrm{U}(X_0)$に対応する部分群であり、**半直積**（semidirect product）の記号$\\rtimes$は、各元$r \\in R_0$が$r = uh$（$u \\in U_0,\\ h \\in H_0$）と一意に書け、$H_0$が共役$huh^{-1} \\in U_0$によって$U_0$を保つ積構造を表す（$u$と$h$は一般には可換でない）。

$H_0(\\mathbb{A}_F)$の元$h$を無限素点成分$h_\\infty$と有限素点成分$h_f$に分け、値空間$W_0$（無限素点群の表現を$\\rho$とする）上の線形汎関数$t_0\\colon W_0 \\to \\mathbb{C}$と無限成分$g \\in \\mathrm{U}(Y_0)_\\infty$を固定する。元$r = uh \\in R_0(\\mathbb{A}_F)$と出発形式$\\varphi \\in \\mathcal{A}_0(X_0)$に対し、$U_0$方向には指標$\\psi_{U_0}(u)$を掛け、$H_0$方向には有限素点側の値$\\varphi(h_f) \\in W_0$を$\\rho(h_\\infty^{-1})$でアデール群上へ引き上げて$t_0$で複素数値に読み出したテスト重み関数

$$
W_\\varphi(uh) := \\psi_{U_0}(u)\\,t_0\\bigl(\\rho(h_\\infty^{-1})\\varphi(h_f)\\bigr)
$$

を定める（総定値群について無限素点側と有限素点側を合わせたアデール群の構成、および$\\rho(h_\\infty^{-1})\\varphi(h_f)$による引き上げと線形汎関数でのスカラー化は<!--ref:appendix#sec-A-5|{label} §{n}.5-->[巻末補遺 §A.5](./appendix.md#sec-A-5)<!--/ref-->で確認できる）。左からの大域有理点$R_0(F)$の移動で移り合う点を同一視して基本周期ごとに一度ずつ測る商空間$R_0(F) \\backslash R_0(\\mathbb{A}_F)$の上で、この$W_\\varphi(r)$と、無限素点成分だけを右から$g$（有限素点側は単位元$1$）で動かした$y\\bigl(r(g, 1)\\bigr)$の複素共役を掛けて積分することで、$y$の$U_0$方向の$\\psi_{U_0}$-振動成分と$H_0$方向の$\\varphi$成分を同時に測る**ベッセル周期**

$$
\\Lambda_{g, t_0, \\varphi}(y)
:= \\int_{R_0(F) \\backslash R_0(\\mathbb{A}_F)} W_\\varphi(r)\\,\\overline{y\\bigl(r(g, 1)\\bigr)}\\,dr
$$

が定まる。なお、不定値群$\\mathrm{U}(Y_0)$内における$R_0$と$\\psi_{U_0}$の厳密な群設定、および任意の$y \\in \\mathcal{P}(Y_0)$に対するこの積分の絶対収束は[\`[Ser26]\`](../references/bibliography.md#bib-ser26)からの入力である。

### リース表現によるポアンカレ写像と選んだ組での級数表示

ここで、通常のフーリエ係数抽出$\\int_0^1 y(x)e(-x)\\,dx$とは複素共役を掛ける向きが逆になっていることを、区間$[0, 1]$上の最小例で確かめておこう。$y(x) = a_0 + a_1 e(x)$に対して重み$W(x) = c\\,e(x)$（$a_0, a_1, c \\in \\mathbb{C}$）をとり、$W(x)$と$\\overline{y(x)} = \\overline{a_0} + \\overline{a_1}\\,e(-x)$を掛けて積分すると、$\\int_0^1 e(x)\\,dx = 0$と$e(x)e(-x) = 1$より

$$
\\begin{aligned}
\\int_0^1 W(x)\\,\\overline{y(x)}\\,dx
&= c\\,\\overline{a_0}\\int_0^1 e(x)\\,dx + c\\,\\overline{a_1}\\int_0^1 1\\,dx \\\\
&= c\\,\\overline{a_1}
\\end{aligned}
$$

となる。重み側の係数$c$（$\\varphi$に対応）はそのまま線形に出る一方、測られる$y$の係数$a_1$には複素共役$\\overline{a_1}$が付く。これと同じく上のベッセル周期でも、$W_\\varphi(r)$は$\\varphi$について線形、被積分関数の$y$には複素共役$\\overline{y(r(g, 1))}$が掛かり、絶対収束により線形結合と積分を交換できるため、$(y, \\varphi) \\mapsto \\Lambda_{g, t_0, \\varphi}(y)$は**測られる$y \\in \\mathcal{P}(Y_0)$に関して反線形**、**$\\varphi \\in \\mathcal{A}_0(X_0)$に関して$\\mathbb{C}$-線形**な汎関数になる。

本書のエルミート内積$\\langle \\cdot, \\cdot\\rangle_{Y_0}$は第$1$変数反線形・第$2$変数線形であり、しかも$\\mathcal{P}(Y_0)$は有限次元正定値エルミート内積空間であるから（無限次元の連続性議論を借りることなく）、この$y$に関する反線形性によって<!--ref:theta-kernels-seesaw#thm-70-1|第{n}章 定理 {n}.1-->[第70章 定理 70.1](./ch70-theta-kernels-and-seesaw-duality.md#thm-70-1)<!--/ref--> (3)を各$\\varphi \\in \\mathcal{A}_0(X_0)$ごとの汎関数$y \\mapsto \\Lambda_{g, t_0, \\varphi}(y)$へそのまま適用できる。よって、すべての$y \\in \\mathcal{P}(Y_0)$に対して

$$
\\langle y, \\Pi_{g, t_0}\\varphi\\rangle_{Y_0}
= \\Lambda_{g, t_0, \\varphi}(y) \\tag{71.3}
$$

を満たす元$\\Pi_{g, t_0}\\varphi \\in \\mathcal{P}(Y_0)$が**ただ$1$つ存在**する。一意性と$\\Lambda_{g, t_0, \\varphi}$の$\\varphi$に関する線形性により、任意の$a, b \\in \\mathbb{C}$と$\\varphi_1, \\varphi_2 \\in \\mathcal{A}_0(X_0)$に対して

$$
\\begin{aligned}
\\bigl\\langle y,\\, \\Pi_{g, t_0}(a\\varphi_1 + b\\varphi_2)\\bigr\\rangle_{Y_0}
&= a\\,\\Lambda_{g, t_0, \\varphi_1}(y) + b\\,\\Lambda_{g, t_0, \\varphi_2}(y) \\\\
&= \\bigl\\langle y,\\, a\\,\\Pi_{g, t_0}\\varphi_1 + b\\,\\Pi_{g, t_0}\\varphi_2\\bigr\\rangle_{Y_0}
\\end{aligned}
$$

となるから、$\\Pi_{g, t_0}(a\\varphi_1 + b\\varphi_2) = a\\,\\Pi_{g, t_0}\\varphi_1 + b\\,\\Pi_{g, t_0}\\varphi_2$（$\\mathbb{C}$-線形性）も直ちに成り立つ。

さらに[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`poincare_eq_poincareMap_comp\`は、許容データ$D$から定まる選んだ組$(t_0, g) = (\\mathrm{D.besselForm}, \\mathrm{D.besselPoint})$に対してのみ、$\\Pi_{g, t_0}\\varphi$が中心平行移動後の類座標を用いたベッセル関数の**ポアンカレ級数**表示に一致することを示している（一般の$(t_0, g)$すべてで同様の級数表示になるとは主張しない）。以下ではこの選んだ組$(t_0, g)$に対する写像を単に$\\Pi\\colon \\mathcal{A}_0(X_0) \\to \\mathcal{P}(Y_0)$と略記する。

---

<a id="sec-71-3"></a>
## §71.3 合成を比べる恒等式

::: prereq
### 滑らかな代数的保型形式と質量重み付き内積 | <!--ref:algebraic-automorphic-forms#def-64-2|第{n}章 定義 {n}.2-->[第64章 定義 64.2](./ch64-definite-unitary-and-algebraic-modular-forms.md#def-64-2)<!--/ref-->・<!--ref:mass-inner-product-theta#def-65-1|第{n}章 定義 {n}.1-->[第65章 定義 65.1](./ch65-mass-inner-product-and-genus-theta.md#def-65-1)<!--/ref-->・<!--ref:mass-inner-product-theta#thm-65-1|定理 {n}.1-->[定理 65.1](./ch65-mass-inner-product-and-genus-theta.md#thm-65-1)<!--/ref-->
固定した重みに対する滑らかな代数的保型形式全体の空間と、固定レベルにおける体積因子・安定化群位数逆数を重みとする有限類和の内積。

### $\\mathbb{C}_\\ell$上の付値と$\\ell$整性 | <!--ref:cm-theta-behrend#def-66-2|第{n}章 定義 {n}.2-->[第66章 定義 66.2](./ch66-cm-theta-and-inert-divisibility.md#def-66-2)<!--/ref-->
単位的環準同型$\\iota\\colon \\mathbb{C} \\to \\mathbb{C}_\\ell$と$\\ell$進絶対値による$\\ell$整性の定義。

### 有限重み付きリフト・多段合成と有限シーソー恒等式 | <!--ref:theta-kernels-seesaw#thm-70-1|第{n}章 §{n}.1 定理 {n}.1-->[第70章 §70.1 定理 70.1](./ch70-theta-kernels-and-seesaw-duality.md#thm-70-1)<!--/ref-->・<!--ref:theta-kernels-seesaw#prop-70-1|§{n}.2 命題 {n}.1-->[§70.2 命題 70.1](./ch70-theta-kernels-and-seesaw-duality.md#prop-70-1)<!--/ref-->
$2$変数核による順逆リフトと多段合成の随伴順序反転、および制限を伴うシーソー恒等式。

### 空間列・分岐出発形式とポアンカレ写像 | <!--ref:seesaw-theta-chains#sec-71-1|§{n}.1-->[§71.1](#sec-71-1)<!--/ref-->・<!--ref:seesaw-theta-chains#sec-71-2|§{n}.2-->[§71.2](#sec-71-2)<!--/ref-->
空間列$X_j, Y_j$（$0 \\le j \\le m$）、分岐出発形式空間$\\mathcal{A}_0^{\\mathrm{ram}}(X_0)$、およびポアンカレ写像$\\Pi_{g, t_0},\\ \\Pi$。
:::

### 捻り指標と二本のテータリフト鎖

左端$X_0$と$Y_0$をポアンカレ写像$\\Pi_{g, t_0}$で結んだので、次は$X_0 \\to \\cdots \\to X_m$の上の鎖と$Y_0 \\to \\cdots \\to Y_m$の下の鎖を定め、終点$Y_m$の空間で両者を比較する。後の<!--ch:doubling-rallis..chain-determinant-hecke-ratios-->[第76章](./ch76-doubling-method-and-rallis-formula.md)〜[第77章](./ch77-comparison-lifts-and-hecke-ratios.md)<!--/ch-->・<!--ch:height-product-formula..arithmetic-lower-bound-->[第78章](./ch78-basis-completion-and-product-formula.md)〜[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->では、下の鎖を制限する出発側部分空間全体の同じ基底を、$\\xi = 1$で何も変えずに送る無捻りの鎖と、各段に指標$\\xi$のべきを掛けて捻った鎖の双方に通して像のグラム行列式を比べる。この比較が、後に選んだ独立列で、無捻り像の座標を複素数体の各自己同型で移したグラム行列式に共通の対数上界と、分母を払う費用の合計に下限をつける材料になる。その比較で動かす**捻り指標**を[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`Twist\`に沿って先に押さえよう。

ここで**$\\mathrm{U}(1)$保型指標**とは、相対ノルム$\\tau_E(x)x = 1$で定まる$1$次元ユニタリ群$\\mathrm{U}(1)$のアデール点$\\mathrm{U}(1)(\\mathbb{A}_F)$上で定義され、大域点$\\mathrm{U}(1)(F) = \\{x \\in E^\\times : \\tau_E(x)x = 1\\}$上で自明となる連続指標（大域点上で$1$をとる連続な乗法的準同型）をいう。データ$D$に許容される**捻り指標**（\`Twist\`）とは、$\\mathrm{U}(1)$保型指標$\\xi$、$E$の有限素点の有限集合$Q$、および$Q$の各素点$w \\in Q$に指定された局所剰余指標の族からなる組であって、次の$3$条件を満たすものである：

1. $Q$とその内在的複素共役$\\overline{Q}$は交わらず（$Q \\cap \\overline{Q} = \\emptyset$、すなわち共役対$\\{w, \\overline{w}\\}$の片方のみで指定する）、ノルム積$q := \\prod_{w \\in Q}\\mathrm{N}(w)$（$Q = \\emptyset$では$q = 1$）は$\\gcd(q, MN) = 1$を満たす。
2. $Q$で指定された各局所剰余指標はいずれも非自明である。
3. $\\xi$は重み$0$条件（\`TameChar.hasWeight 0\`）を満たす。すなわち無限素点成分が重み$0$であり、有限部分が局所整単元からなる元の上では$\\xi$が$Q$の指定剰余指標の積によって記述される（したがって$Q \\cup \\overline{Q}$の外の局所整単元上では自明になる）。

ここで$Q = \\emptyset$（$q = 1$）のとき、指定剰余指標に関する条件は空条件として満たされるため自明指標$\\xi = 1$はこの族に含まれるが、逆に$Q = \\emptyset$であっても整単元上で自明な大域的非自明指標が存在し得るため、$\\xi$が大域的に自明であるとは限らない。また鎖の各段$j \\in \\{1, \\dots, m\\}$の捻りには、固定された基準指標$\\mu_j^0$に冪$\\xi^j$を掛けた指標（[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`chainChar\`）を用いる。そのため後で使う\`MFoldTwist\`は「各$w \\in Q$において、その指定剰余指標のすべての冪（$1$乗から$m$乗まで）が非自明である」という条件を課す（$Q = \\emptyset$なら空条件により\`MFoldTwist\`にも含まれる）。本章の定理は一般の\`Twist\`全体で成り立つ。

ここで終域の空間と捻り$\\xi$ごとの部分空間を明確に区別しておこう。[\`[Ser26]\`](../references/bibliography.md#bib-ser26)において、下の鎖\`lowerChain\`と上の合成リフト\`compositeLift\`が共通の終域にとる空間$\\mathcal{A}(Y_m)$（形式証明の\`AlgForm\`、同様に上段右端の$\\mathcal{A}(X_m)$）は、終点$Y_m$（または$X_m$）上で**固定した重み表現に対する滑らかな代数的保型形式全体の空間**（<!--ref:algebraic-automorphic-forms#def-64-2|第{n}章 定義 {n}.2-->[第64章 定義 64.2](./ch64-definite-unitary-and-algebraic-modular-forms.md#def-64-2)<!--/ref--> (2)）であり、この終域自体は捻り指標$\\xi$に依存しない。これに対し、各段および終点におけるレベルや中心指標などの条件は$\\xi$を固定するごとに定まり、下の鎖・上の鎖の像はいずれも$\\mathcal{A}(Y_m)$の中でその$\\xi$に応じたレベル等の条件を満たす部分空間に入る。

許容される捻り指標$\\xi$ごとに、二本の鎖は次のように定義される（[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`liftY\`, \`lowerChain\`, \`IsChainDatum\`, \`compositeLift\`, \`restrictToY\`）。

- **下の鎖$\\iota_\\xi$（\`liftY\`と\`lowerChain\`）**
  各段$j \\to j + 1$（$0 \\le j \\le m - 1$）では、$\\mathrm{U}(Y_j) \\times \\mathrm{U}(Y_{j+1})$上の指定テータ核（第$j + 1$段の指標$\\mu_{j+1}^0\\xi^{j+1}$を伴う）に対し、<!--ref:theta-kernels-seesaw#def-70-1|第{n}章 定義 {n}.1-->[第70章 定義 70.1](./ch70-theta-kernels-and-seesaw-duality.md#def-70-1)<!--/ref-->の順方向リフトで入力側の添字$i$について和をとったのと同じ構造で、入力形式の変数（$\\mathrm{U}(Y_j)$の商空間上の変数）について積分して$\\mathrm{U}(Y_{j+1})$側の変数を残し、レベル指数倍を掛けた線形リフト\`liftY\`を定める。これを$Y_0$から$Y_m$まで$m$段合成した写像\`lowerChain\`を$\\iota_\\xi\\colon \\mathcal{P}(Y_0) \\to \\mathcal{A}(Y_m)$とおく。終点$Y_m$は標準正定値ゆえ、$\\mathcal{A}(Y_m)$全体ではなく各固定レベルの部分空間へ絞ったときに有限二重剰余類上の代数的保型形式となり、内積も固定レベルでの有限類和として計算される。
- **上の鎖と制限込み合成リフト$B_{\\xi, \\Psi}$（\`compositeLift\`）**
  上段$X_0 \\to \\cdots \\to X_m$は全段が総正定値であるため、各固定レベルでのリフトは連続積分ではなく、<!--ref:theta-kernels-seesaw#def-70-1|第{n}章 定義 {n}.1-->[第70章 定義 70.1](./ch70-theta-kernels-and-seesaw-duality.md#def-70-1)<!--/ref-->の$(Lf)_j = \\sum_i \\mu_i K_{ji} f_i$と同様に二重剰余類の代表元にわたる安定化群重み付きの有限類和になる。正の偶数$m$に対しては、各段$1$個ずつの有限アデール平行移動をまとめた組$z$から連続する$2$段ずつを貼り合わせてテンソル$T(z)$を作り、上の鎖全体で使う有限台の係数関数$\\Psi$（[\`[Ser26]\`](../references/bibliography.md#bib-ser26)で係数関数に課される条件が\`IsChainDatum\`である）により一次結合$\\sum_z \\Psi(z)\\,T(z)$を組んで、固定レベルの入力側の類変数を足し上げて$\\mathrm{U}(X_m)$側の変数を残すことで$\\mathcal{A}(X_m)$へリフトする（$\\Psi$はこの和自体ではなく係数関数を表す）。さらに\`compositeLift\`は$X_m$（階数$n_m$）に到達した後に\`restrictToY\`——部分群埋め込み$h \\mapsto \\operatorname{diag}(h, 1)$への制限、値空間の分岐写像、およびスカラー因子$\\prod_{\\tau \\in \\Phi} \\tau(\\overline{\\beta})^{-\\mathrm{branchExponent}(\\tau)}$の乗算——を内部に含んだ合成写像であり、これを$B_{\\xi, \\Psi}\\colon \\mathcal{A}_0(X_0) \\to \\mathcal{A}(Y_m)$と記す。

二つの鎖の配置と終点での比較を次の静止図に整理する。

<a id="fig-71-01"></a>
::: figure fig-71-01 静止図 71.1：二本のテータリフト鎖と終点での比較
縦の矢印が左端の$\\Pi$（図における$\\Pi_{g, t_0}$の略記）と右端の制限の両端だけにあること、実線の上の道$B_{\\xi, \\Psi_\\xi}$と破線の下の道が共通の終点$Y_m$の形式空間で定数$c_{\\mathrm{ss}}$倍を介して一致することを確認しよう。
:::

### 保型シーソー恒等式と定数の一斉吸収

二本の鎖を結びつける中心定理が、**レヴェント・アルポゲ**（Levent Alpöge）らの原版形式証明[\`[Alp26]\`](../references/bibliography.md#bib-alp26)の戦略を再構成したサーナウ短縮版[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の定理\`New.Data.seesaw_identity\`（ルビンスタインの解説[\`[Rub26]\`](../references/bibliography.md#bib-rub26)短縮版 Step 11 も参照；定理自体の証明は[\`[Ser26]\`](../references/bibliography.md#bib-ser26)による）で確立されている次の**保型シーソー恒等式**である。ここでは同定理の正確な量化順序と係数関数の整性・上界を整理したうえで、直後の定理 71.2 を本書で証明する。

<a id="thm-71-1"></a>
> **定理 71.1（二本の鎖の保型シーソー恒等式）**
> 許容データ$D$、値空間$W_0$上の線形汎関数$t_0$、および無限成分$g \\in \\mathrm{U}(Y_0)_\\infty$を固定する。このとき、捻り指標$\\xi$にも出発形式$\\varphi$にも依存しない非零複素定数$c_{\\mathrm{ss}} \\in \\mathbb{C}^\\times$が存在して、$D$に許容される**任意の**捻り指標$\\xi$（分岐素点集合$Q$、ノルム積$q$、$\\gcd(q, MN) = 1$）に対して、各段$1$個ずつの有限アデール平行移動をまとめた組$z$上の有限台の係数関数$\\Psi_\\xi$（[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の条件\`IsChainDatum\`を満たし、$\\xi$には依存し得るが$\\varphi$には依存しない）が存在し、次が成り立つ。
>
> 1. **終点$Y_m$における二つの鎖の一致**
>    すべての分岐出発形式$\\varphi \\in \\mathcal{A}_0^{\\mathrm{ram}}(X_0)$（\`ramifiedSourceForms\`）に対して
>
>    $$
>    \\iota_\\xi(\\Pi_{g, t_0}\\varphi) = c_{\\mathrm{ss}}\\,B_{\\xi, \\Psi_\\xi}\\varphi \\tag{71.4}
>    $$
>
>    が$\\mathcal{A}(Y_m)$において成り立つ。
> 2. **係数関数$\\Psi_\\xi$の台・整性・レベル不変性と係数和上界**
>    - $\\Psi_\\xi$の台に現れる平行移動の組$z$は、$Mq$と互いに素なすべての有限素点で$0$であり、$\\overline{\\pi_M} = \\alpha$を掛ければ$q$と互いに素なすべての有限素点で整になる。
>    - 各係数$\\Psi_\\xi(z) \\in \\mathbb{C}$は$q$の外で整（\`integralAway\`、すなわち$\\ell \\nmid q$なるすべての素数$\\ell \\in \\mathcal{P}$とすべての単位的環準同型$\\iota\\colon \\mathbb{C} \\to \\mathbb{C}_\\ell$に対して$\\bigl\\lvert\\iota\\bigl(\\Psi_\\xi(z)\\bigr)\\bigr\\rvert_\\ell \\le 1$）である。さらに$2$段ずつ貼り合わせたテンソル$T(z)$の一次結合$\\sum_z \\Psi_\\xi(z)\\,T(z)$は、作用をとる際に終点$X_m$の成分へ単位元$1$を入れ、$X_0$から$X_{m-1}$までの各成分をそれぞれのレベル内で動かした同時作用のもとで不変である。
>    - とくに$Q = \\emptyset$（したがって$q = 1$）のとき、$f := \\#\\Phi$として、任意の体自己同型$\\sigma\\colon \\mathbb{C} \\to \\mathbb{C}$に対して
>
>      $$
>      \\sum_{z} \\bigl\\lvert\\sigma\\bigl(\\Psi_\\xi(z)\\bigr)\\bigr\\rvert \\le M^{3 f m n_m^2} \\tag{71.5}
>      $$
>
>      が成り立つ。

定理 71.1 の証明の骨格は、<!--ref:theta-kernels-seesaw#sec-70-1|第{n}章 §{n}.1-->[第70章 §70.1](./ch70-theta-kernels-and-seesaw-duality.md#sec-70-1)<!--/ref-->〜<!--ref:theta-kernels-seesaw#sec-70-2|§{n}.2-->[§70.2](./ch70-theta-kernels-and-seesaw-duality.md#sec-70-2)<!--/ref-->で組んだ有限模型の仕組みを保型積分へ押し広げたものである。終点$\\mathcal{A}(Y_m)$の試験形式との内積をとり、下の鎖$\\iota_\\xi$を<!--ref:theta-kernels-seesaw#thm-70-1|第{n}章 定理 {n}.1-->[第70章 定理 70.1](./ch70-theta-kernels-and-seesaw-duality.md#thm-70-1)<!--/ref--> (2)と同様に逆順の随伴で$Y_0$へ戻したうえでベッセル周期(71.3)と組み合わせ、各段を開展すると、無限素点側の積分や局所因子からまず比例係数$c_0$が切り出され、有限素点側の固定レベルにおける安定化群重み$\\operatorname{vol}(K)/\\#\\Gamma_i$（<!--ref:mass-inner-product-theta#thm-65-1|第{n}章 定理 {n}.1-->[第65章 定理 65.1](./ch65-mass-inner-product-and-genus-theta.md#thm-65-1)<!--/ref-->）を伴う有限類和が$2$段ずつ貼り合わせたテンソル$T(z)$の一次結合によるリフトへ集約される。このとき非零定数が積分から直接出るとは限らないため、原典[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`seesaw_identity\`の証明では初めの比例係数$c_0$に非零性を要求せず、有限台の係数関数との間で改めて規格化（\`normUnit\`により、対象のスカラーが$0$のときは$1$を選んで零を係数関数$\\Psi_\\xi$側に持たせる操作）を施すことで最終的な定数$c_{\\mathrm{ss}} \\in \\mathbb{C}^\\times$を非零としている。

ただし実際の証明では、無限和や連続積分の操作を有限和から安易に類推してはならない。非コンパクトな無限素点群$\\mathrm{U}(Y_j)_\\infty$（$j < m - 1$）とアデール商空間の性質を区別しつつ多段テータ積分の絶対収束と順序交換を保証し、$2$段ずつの貼り合わせに現れる平行移動$z$の分母と各係数$\\Psi_\\xi(z)$の\`integralAway\`整性を制御し、さらに$Q = \\emptyset$のときに任意の体自己同型$\\sigma$のもとで係数絶対和を$M^{3 f m n_m^2}$以下に抑える緻密な評価が必要になる。

ここで量化子の順序に注目しよう。定理 71.1 では非零定数$c_{\\mathrm{ss}}$が捻り指標にも出発形式にも依存しない<!--mn:mn-71-2-->ため、$\\xi$に依存しない$1$個の元$z_\\varphi \\in \\mathcal{P}(Y_0)$によって、すべての許容捻り指標$\\xi$に対する等式を一斉に成り立たせることができる。

::: margin mn-71-2 | 一斉正規化を支える量化順序 | 捻り指標にも出発形式にも依存しないため
$\\exists c_{\\mathrm{ss}} \\in \\mathbb{C}^\\times\\ \\forall \\xi\\ \\exists \\Psi_\\xi\\ \\forall \\varphi$という量化順序が鍵です。$c_{\\mathrm{ss}}$が$\\xi$より前に固定されているからこそ、$\\xi$に依存しない$1$個のベクトル$z_\\varphi := c_{\\mathrm{ss}}^{-1}\\Pi\\varphi$を定められます。
:::

この量化順序と$c_{\\mathrm{ss}} \\ne 0$を用いて、[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`exists_lowerChain_poincare_eq\`にあたる次の一斉等式を定理 71.1 から導こう。

<a id="thm-71-2"></a>
> **定理 71.2（定数吸収によるポアンカレ像の一斉等式）**
> 許容データ$D$および選んだ組$(t_0, g) = (\\mathrm{D.besselForm}, \\mathrm{D.besselPoint})$を固定し、対応するポアンカレ写像を$\\Pi := \\Pi_{g, t_0}$、定理 71.1 で定まる非零定数を$c_{\\mathrm{ss}} \\in \\mathbb{C}^\\times$とする。各分岐出発形式$\\varphi \\in \\mathcal{A}_0^{\\mathrm{ram}}(X_0)$に対して
>
> $$
> z_\\varphi := c_{\\mathrm{ss}}^{-1}\\,\\Pi\\varphi \\in \\mathcal{P}(Y_0)
> $$
>
> と定めると、$z_\\varphi$は捻り指標$\\xi$に依存せず定まり、写像$\\varphi \\mapsto z_\\varphi$は$\\mathbb{C}$-線形写像である。さらに許容される**すべての**捻り指標$\\xi$と**すべての**$\\varphi \\in \\mathcal{A}_0^{\\mathrm{ram}}(X_0)$に対して、$\\xi$に応じて選ばれる係数関数$\\Psi_\\xi$（定理 71.1 (2)の整性と上界を満たす）を伴って一斉に
>
> $$
> \\iota_\\xi(z_\\varphi) = B_{\\xi, \\Psi_\\xi}\\varphi \\tag{71.6}
> $$
>
> が成り立つ。

**証明.** 定理 71.1 で固定された定数$c_{\\mathrm{ss}} \\in \\mathbb{C}^\\times$は$\\xi$にも$\\varphi$にも依存しない非零複素数であるから、$c_{\\mathrm{ss}}^{-1}$もまた$\\xi, \\varphi$から独立に定まる。$\\Pi$の$\\mathbb{C}$-線形性（<!--ref:seesaw-theta-chains#sec-71-2|§{n}.2-->[§71.2](#sec-71-2)<!--/ref-->）より$\\varphi \\mapsto z_\\varphi = c_{\\mathrm{ss}}^{-1}\\Pi\\varphi$は$\\mathcal{A}_0^{\\mathrm{ram}}(X_0) \\to \\mathcal{P}(Y_0)$の$\\mathbb{C}$-線形写像である。さらに任意の許容捻り指標$\\xi$に対して下の鎖$\\iota_\\xi\\colon \\mathcal{P}(Y_0) \\to \\mathcal{A}(Y_m)$は$\\mathbb{C}$-線形であり、定理 71.1 (1)を$(t_0, g) = (\\mathrm{D.besselForm}, \\mathrm{D.besselPoint})$に適用すれば$\\iota_\\xi(\\Pi\\varphi) = c_{\\mathrm{ss}}\\,B_{\\xi, \\Psi_\\xi}\\varphi$となるから、

$$
\\begin{aligned}
\\iota_\\xi(z_\\varphi)
&= \\iota_\\xi\\bigl(c_{\\mathrm{ss}}^{-1}\\,\\Pi\\varphi\\bigr) \\\\
&= c_{\\mathrm{ss}}^{-1}\\,\\iota_\\xi(\\Pi\\varphi) \\\\
&= c_{\\mathrm{ss}}^{-1}\\bigl(c_{\\mathrm{ss}}\\,B_{\\xi, \\Psi_\\xi}\\varphi\\bigr) \\\\
&= B_{\\xi, \\Psi_\\xi}\\varphi
\\end{aligned}
$$

がすべての$\\xi$と$\\varphi \\in \\mathcal{A}_0^{\\mathrm{ram}}(X_0)$について同時に成立する。$\\blacksquare$

定理 71.2 では、下の鎖$\\iota_\\xi$や上の鎖の写像$B_{\\xi, \\Psi_\\xi}$および係数関数$\\Psi_\\xi$がいずれも捻り指標$\\xi$に依存するのに対し、左端のベクトル$z_\\varphi = c_{\\mathrm{ss}}^{-1}\\Pi\\varphi \\in \\mathcal{P}(Y_0)$がすべての許容捻り指標$\\xi$に**共通**にとれることが後の計算で決定的に効く。後の比較では$z_\\varphi$をそのまま使うのではなく、有限群による平行移動と良い型への射影および有理正規化因子倍（さらに不足方向への補助形式の補充）を経て$Y_0$上のベクトル列を作るが、<!--ch:doubling-rallis..arithmetic-lower-bound-->[第76章](./ch76-doubling-method-and-rallis-formula.md)〜[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->で無捻りのグラム行列式と捻り$\\xi$付きグラム行列式の比をとるとき、この同じ$Y_0$上の列を異なる$\\iota_\\xi$で送って比較できるのは、出発点となる$z_\\varphi$が$\\xi$に依らず共通に定まっているおかげである。

しかし同時に、定理 71.1 と定理 71.2 が単独では解いていない問題も明確に見ておく必要がある。$c_{\\mathrm{ss}} \\ne 0$のもとで等式(71.4)や(71.6)が成り立っても、$\\Pi\\varphi = 0$や$\\iota_\\xi(z_\\varphi) = 0$のときは両辺がともに$0$で一致する。たとえば$\\mathbb{C}^2$上の有限次元模型として$\\Pi\\begin{pmatrix} x_1 \\\\ x_2 \\end{pmatrix} = \\begin{pmatrix} x_1 \\\\ 0 \\end{pmatrix},\\ \\iota\\begin{pmatrix} y_1 \\\\ y_2 \\end{pmatrix} = \\begin{pmatrix} 0 \\\\ y_2 \\end{pmatrix},\\ B = 0$とおけば、$c_{\\mathrm{ss}} = 3 \\ne 0$でもすべての$\\varphi$で$\\iota(c_{\\mathrm{ss}}^{-1}\\Pi\\varphi) = 0 = B\\varphi$が成り立ってしまう（<!--ex:seesaw-theta-chains#exr-71-2|問題 {n}.2-->[問題 71.2](../exercises/ex71.md#exr-71-2)<!--/ex--> (2)）。したがって、この等式単独からは各像の非零性も$\\Pi, \\iota_\\xi$の単射性も出ない（下の鎖$\\iota_\\xi$を良い型の目標部分空間へ制限した写像の単射性は、後に<!--ch:chain-determinant-hecke-ratios-->[第77章](./ch77-comparison-lifts-and-hecke-ratios.md)<!--/ch-->で鎖のグラム行列式の正値性から別途得る）。

まず直後に取り組むべき課題は、$Y_0$側のポアンカレ像を有限群の作用で平行移動し良い型へ射影したとき、その像が$0$や狭い部分空間へ集中せずに目標空間の大部分を張るだけの一次独立な列を取り出せるか、である。次章（<!--ch:second-moment-preimage-->[第72章](./ch72-second-moment-and-preimage-dimension.md)<!--/ch-->）ではトレースと二次モーメント評価を用いて「逆像空間の次元の上界」を確立し、それが<!--ch:theta-lifts-->[第73章](./ch73-chained-theta-lifts-and-second-moment.md)<!--/ch-->の独立列抽出（定理B）へと繋がる。

---

<a id="sec-71-4"></a>
## §71.4 演習問題

---

<a id="col-71-01"></a>
::: info 章末余白コラム：双対対のシーソー原理——難しさはどこへ移ったのか
二つの空間を結ぶテータ核の内積公式は、ヴェイユの1964年論文[\`[Weil1964]\`](../references/bibliography.md#bib-weil1964)でメタプレクティック群上のユニタリ表現（ヴェイユ表現）が定式化され、ハウの1979年論文[\`[How79]\`](../references/bibliography.md#bib-how79)で「互いに中心化群となる簡約部分群の組」すなわち双対対の概念が整備されたことで現代的な枠組みを得た。

この枠組みの中で「制限」と「テータリフト」を内積で入れ替える原理を**シーソー**（seesaw）と名づけて整理したのがクドラの論文[\`[Kud84]\`](../references/bibliography.md#bib-kud84)である（p. 249 の脚注では、交互に上下する遊具の辞書的意味も添えて命名の由来に触れている）。同論文の序文（p. 244）が明記している通り、図式を見つければ恒等式自体は形式的に従う一方、両辺を解釈して具体的に計算・評価する段階に本来の困難が集まり、尖点条件の先を扱う際にも（p. 250 で言及される通り）固有の難題が残る。

2026年の証明（[\`[Alp26]\`](../references/bibliography.md#bib-alp26)、[\`[Ser26]\`](../references/bibliography.md#bib-ser26)）では、その「移った先の難しさ」が二本の長い鎖の上で分担されている。上段$X_0 \\to \\cdots \\to X_m$の側には、$2$段ずつ貼り合わせたテンソル$T(z)$の和$\\sum_z \\Psi_\\xi(z)\\,T(z)$で用いる上段全体の係数関数$\\Psi_\\xi$の分母・\`integralAway\`整性と、$Q = \\emptyset$における係数絶対和上界$M^{3 f m n_m^2}$を制御する算術的課題が集まる。一方、下段$Y_0 \\to \\cdots \\to Y_m$の側には、左端のポアンカレ像$\\Pi\\varphi$に平行移動と射影を施した族から多数の線形独立な元を取り出す二次モーメントの解析的課題が集まる。どれほど強い整性や可除性を示してもベクトルが従属でグラム行列式が$0$に潰れては下界が得られず、逆に独立な族を作れても整性と上界がなければ算術的矛盾を引き出せない。本章の恒等式(71.6)は、上段の整性と下段の独立性という二つの要素を同じ終点空間の上で同時に効かせるための蝶番なのである。
:::
`,W=`# 第<!--chnum:seesaw-theta-chains-->71<!--/chnum-->章 演習問題

<a id="exr-71-1"></a>
### 問題 71.1（計算・証明｜★★★）
<!--ref:theta-kernels-seesaw#def-70-2|第{n}章 §{n}.3 定義 {n}.2-->[第70章 §70.3 定義 70.2](../chapters/ch70-theta-kernels-and-seesaw-duality.md#def-70-2)<!--/ref-->のシンプレクティック群・双対対および<!--ref:seesaw-theta-chains#sec-71-1|§{n}.1-->[§71.1](../chapters/ch71-theta-lifts-and-seesaw-duality.md#sec-71-1)<!--/ref-->の空間列$Y_j$の符号について、次の各問に答えよ。

1. $\\mathbb{C}^n$上の標準エルミート内積$(u, v) := \\sum_{s=1}^n \\overline{u_s}v_s$を考える。$\\mathbb{C}^n$を実線形同型$u = x + iy \\leftrightarrow \\begin{pmatrix} x \\\\ y \\end{pmatrix}$（$x, y \\in \\mathbb{R}^n$）により$\\mathbb{R}^{2n}$と同一視し、$\\omega(u, v) := \\operatorname{Im}(u, v)$とおく。$\\omega$が表現行列$J_{2n} = \\begin{pmatrix} 0 & I_n \\\\ -I_n & 0 \\end{pmatrix}$をもつ$\\mathbb{R}^{2n}$上のシンプレクティック形式であることを証明せよ。さらに$n = 1$の場合に、$\\mathrm{U}(1) = \\{e^{i\\theta} : \\theta \\in \\mathbb{R}\\}$の実表現群$G = \\mathrm{SO}(2) \\subset \\mathrm{Sp}_2(\\mathbb{R}) = \\mathrm{SL}_2(\\mathbb{R})$の中心化群$Z_{\\mathrm{SL}_2(\\mathbb{R})}(\\mathrm{SO}(2))$が$\\mathrm{SO}(2)$自身に一致し、$(\\mathrm{U}(1), \\mathrm{U}(1))$が$\\mathrm{Sp}_2(\\mathbb{R})$内の双対対をなすことを直接の行列計算と簡約性の確認により示せ。
2. 正の偶数$m = 2\\ell$（$\\ell \\in \\mathbb{N}$）と$k = r + 1 - m > 0$をとり、<!--ref:seesaw-theta-chains#sec-71-1|§{n}.1-->[§71.1](../chapters/ch71-theta-lifts-and-seesaw-duality.md#sec-71-1)<!--/ref-->の符号式(71.2)：

   $$
   \\varepsilon_{j, u} = (-1)^{A(u) + \\min(A(u),\\, j)} \\qquad \\bigl(A(u) = \\max(u + 1 - k, 0),\\ 0 \\le u \\le r - 1\\bigr)
   $$

   を考える（残りの$jt$個の基底符号は$+1$）。任意の$0 \\le j \\le m$に対して、$Y_j$の負符号の個数$\\nu_-(Y_j) := \\#\\{0 \\le u \\le r - 1 : \\varepsilon_{j, u} = -1\\}$が

   $$
   \\nu_-(Y_j) = \\left\\lfloor \\frac{m - j}{2} \\right\\rfloor
   $$

   で与えられることを証明せよ（とくに$Y_0$は負符号を$\\ell = m/2 \\ge 1$個もつ不定値空間であり、$Y_{m-1}$と$Y_m$はともに負符号$0$個の標準正定値空間である）。さらに$m = 4$および$m = 8$のとき各段$0 \\le j \\le m$の$\\nu_-(Y_j)$を列挙せよ。

::: details ヒント
1. $\\operatorname{Im}\\bigl({}^t(x_1 - iy_1)(x_2 + iy_2)\\bigr)$を展開して表現行列$J_{2n}$を出し、中心化群では$\\theta = \\pi/2$での可換条件と$\\det A = 1$、簡約性では$\\mathbb{C}^2$上の同時対角化を考えます。
2. $k \\le u \\le r - 1$を$c := A(u) \\in \\{1, \\dots, m - 1\\}$に言い換え、$c \\le j$の項の指数が偶数になることと$c > j$の区間の偶奇を数えます。
:::

::: details 解答
1. **シンプレクティック形式の確認**：$u_1 = x_1 + iy_1,\\ u_2 = x_2 + iy_2$（$x_1, x_2, y_1, y_2 \\in \\mathbb{R}^n$）とおくと、標準エルミート内積は

   $$
   \\begin{aligned}
   (u_1, u_2)
   &= {}^t(x_1 - iy_1)(x_2 + iy_2) \\\\
   &= \\bigl({}^t x_1 x_2 + {}^t y_1 y_2\\bigr) + i\\bigl({}^t x_1 y_2 - {}^t y_1 x_2\\bigr)
   \\end{aligned}
   $$

   となるため、$\\mathbb{R}$-双線形形式$\\omega(u_1, u_2) = \\operatorname{Im}(u_1, u_2)$は

   $$
   \\omega(u_1, u_2) = {}^t x_1 y_2 - {}^t y_1 x_2
   = \\begin{pmatrix} {}^t x_1 & {}^t y_1 \\end{pmatrix}
   \\begin{pmatrix} 0 & I_n \\\\ -I_n & 0 \\end{pmatrix}
   \\begin{pmatrix} x_2 \\\\ y_2 \\end{pmatrix}
   $$

   と表され、表現行列は$J_{2n}$である。明らかに$\\omega(u, u) = {}^t x y - {}^t y x = 0$（交代的）であり、さらに$J_{2n}(-J_{2n}) = I_{2n}$ゆえ$J_{2n}$は正則である（実際、任意の非零$u = x + iy$に対し$\\omega(u, iu) = \\operatorname{Im}(i(u, u)) = (u, u) > 0$）。よって$(\\mathbb{R}^{2n}, \\omega)$はシンプレクティック空間をなす。

   **$n = 1$での双対対$(\\mathrm{U}(1), \\mathrm{U}(1))$と$\\mathrm{SO}(2)$の簡約性**：$\\zeta = e^{i\\theta}$を$\\begin{pmatrix} x \\\\ y \\end{pmatrix}$に掛けると$\\begin{pmatrix} x\\cos\\theta - y\\sin\\theta \\\\ x\\sin\\theta + y\\cos\\theta \\end{pmatrix}$となるので、$\\mathrm{U}(1)$の$\\mathbb{R}^2$上の表現は$R(\\theta) = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix} \\in \\mathrm{SO}(2) \\subset \\mathrm{SL}_2(\\mathbb{R})$である。

   $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} \\in \\mathrm{SL}_2(\\mathbb{R})$がすべての$\\theta \\in \\mathbb{R}$で$A R(\\theta) = R(\\theta) A$を満たすとする。とくに$\\theta = \\frac{\\pi}{2}$のとき$R(\\pi/2) = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$であり、

   $$
   \\begin{aligned}
   A R(\\pi/2) &= \\begin{pmatrix} b & -a \\\\ d & -c \\end{pmatrix}, &
   R(\\pi/2) A &= \\begin{pmatrix} -c & -d \\\\ a & b \\end{pmatrix}
   \\end{aligned}
   $$

   の比較から$b = -c$かつ$a = d$が導かれる。さらに$\\det A = ad - bc = a^2 + c^2 = 1$となるため、ある$\\phi \\in \\mathbb{R}$で$a = \\cos\\phi,\\ c = \\sin\\phi$と表せて$A = R(\\phi) \\in \\mathrm{SO}(2)$を得る。逆に$\\mathrm{SO}(2)$は可換群ゆえすべての$R(\\phi)$が全$R(\\theta)$と可換である。よって$Z_{\\mathrm{SL}_2(\\mathbb{R})}(\\mathrm{SO}(2)) = \\mathrm{SO}(2)$が成り立つ。

   最後に$\\mathrm{SO}(2)$の簡約性を確かめよう。複素化した群$\\mathrm{SO}(2)_{\\mathbb{C}} = \\left\\{\\begin{pmatrix} a & -c \\\\ c & a \\end{pmatrix} : a, c \\in \\mathbb{C},\\ a^2 + c^2 = 1\\right\\}$は、固有ベクトル$\\begin{pmatrix} 1 \\\\ -i \\end{pmatrix}, \\begin{pmatrix} 1 \\\\ i \\end{pmatrix}$を基底にとるとすべての回転行列が一斉に$\\operatorname{diag}(a + ic,\\, a - ic)$（$(a + ic)(a - ic) = 1$）と対角化される$1$次元トーラス（$\\cong \\mathbb{C}^\\times$）である。したがって連結正規なユニポテント部分群は単位行列のみであり、$\\mathrm{SO}(2)$は簡約部分群であって$(\\mathrm{U}(1), \\mathrm{U}(1))$は双対対をなす。

2. **負符号数の閉じた式**：$0 \\le u \\le k - 1$では$u + 1 - k \\le 0$ゆえ$A(u) = 0$であり、$\\varepsilon_{j, u} = (-1)^0 = +1$である。次に$k \\le u \\le r - 1$の範囲では$c := u + 1 - k$とおくと、$r - k = m - 1$より$c$は$\\{1, 2, \\dots, m - 1\\}$を過不足なく$1$度ずつ動く。各$c \\in \\{1, \\dots, m - 1\\}$における指数$c + \\min(c, j)$は：
   - $1 \\le c \\le \\min(j, m - 1)$のとき：$\\min(c, j) = c$ゆえ$c + c = 2c$は偶数であり、$(-1)^{2c} = +1$。
   - $\\min(j, m - 1) < c \\le m - 1$のとき（この範囲が空でないのは$j \\le m - 2$に限る）：$\\min(c, j) = j$ゆえ$(-1)^{c + j}$となる。

   $j \\in \\{m - 1, m\\}$では$c \\le m - 1 \\le j$により第$2$の場合が空となり、全基底の符号が$+1$ゆえ$\\nu_-(Y_{m-1}) = \\nu_-(Y_m) = 0 = \\lfloor \\frac{m - j}{2}\\rfloor$となる。一方$0 \\le j \\le m - 2$では、$c$は$j + 1$から$m - 1$までの連続する$m - 1 - j$個の整数を動くため、$c + j$は$2j + 1$から$m + j - 1$までの連続する$m - 1 - j$個の整数（最初が奇数）を動く。この区間の奇数の個数を数えると：
   - $m - 1 - j$が偶数（$m - j$が奇数）なら、奇数はちょうど$\\frac{m - 1 - j}{2} = \\bigl\\lfloor\\frac{m - j}{2}\\bigr\\rfloor$個。
   - $m - 1 - j$が奇数（$m - j$が偶数）なら、最初の数が奇数ゆえ奇数は$\\frac{(m - 1 - j) + 1}{2} = \\frac{m - j}{2} = \\bigl\\lfloor\\frac{m - j}{2}\\bigr\\rfloor$個。

   よってすべての$0 \\le j \\le m$で$\\nu_-(Y_j) = \\bigl\\lfloor\\frac{m - j}{2}\\bigr\\rfloor$が成り立つ。とくに$j = 0$では$m = 2\\ell$より$\\nu_-(Y_0) = \\ell \\ge 1$（$Y_0$は不定値）となる。

   **具体値の列挙**：
   - $m = 4$（$j = 0, 1, 2, 3, 4$）：$\\nu_-(Y_j) = 2, 1, 1, 0, 0$。
   - $m = 8$（$j = 0, 1, \\dots, 8$）：$\\nu_-(Y_j) = 4, 3, 3, 2, 2, 1, 1, 0, 0$。$\\blacksquare$
:::

---

<a id="exr-71-2"></a>
### 問題 71.2（証明・計算｜★★★）
<!--ref:seesaw-theta-chains#lem-71-1|第{n}章 §{n}.1 補題 {n}.1-->[第71章 §71.1 補題 71.1](../chapters/ch71-theta-lifts-and-seesaw-duality.md#lem-71-1)<!--/ref-->の巡回作用分解および<!--ref:seesaw-theta-chains#thm-71-2|§{n}.3 定理 {n}.2-->[§71.3 定理 71.2](../chapters/ch71-theta-lifts-and-seesaw-duality.md#thm-71-2)<!--/ref-->の線形性と落とし穴について、次の各問に答えよ。

1. $V$を有限次元正定値エルミート内積空間とし、$Z\\colon V \\to V$をある整数$d \\ge 2$に対して$Z^d = \\operatorname{id}_V$を満たすユニタリ作用素とする。各$a \\in \\{0, 1, \\dots, d - 1\\}$に対して

   $$
   P_a := \\frac{1}{d}\\sum_{i=0}^{d-1} e\\!\\left(-\\frac{ai}{d}\\right) Z^i \\qquad \\left(e(x) := e^{2\\pi i x}\\right)
   $$

   と定め、$V_a := \\bigl\\{v \\in V : Zv = e\\bigl(\\frac{a}{d}\\bigr)v\\bigr\\}$とおく。$P_a$が$V_a$への直交射影系をなすこと（すなわち$P_a^2 = P_a = P_a^*$、$a \\ne b$で$P_a P_b = 0$、$\\sum_{a=0}^{d-1} P_a = \\operatorname{id}_V$、$\\operatorname{Im}(P_a) = V_a$）、および$\\ker(P_0) = \\bigl\\{v \\in V : \\sum_{i=0}^{d-1} Z^i v = 0\\bigr\\}$が直交直和$\\bigoplus_{a=1}^{d-1} V_a$に一致することを証明せよ。さらに本編の許容データ$D$が課す窓・合同条件とは別の簡単な数値模型として、$N = 5$（$d = N - 1 = 4$）、$V = \\mathbb{C}^4$、$Z(v_0, v_1, v_2, v_3) := (v_0, iv_1, -v_2, -iv_3)$のとき$P_0$と$\\ker(P_0)$を決定せよ。
2. 有限次元正定値エルミート空間$V_X, V_Y, V_{\\mathrm{end}}$（内積はすべて第$1$変数反線形・第$2$変数線形）と、半双線形写像$\\beta\\colon V_X \\times V_Y \\to \\mathbb{C}$（第$1$引数$\\varphi$で$\\mathbb{C}$-線形、第$2$引数$y$で反線形）を考える。各$\\varphi \\in V_X$に対し、$\\langle y, \\Pi\\varphi\\rangle_{V_Y} = \\beta(\\varphi, y)$（$\\forall y \\in V_Y$）で定まる写像$\\Pi\\colon V_X \\to V_Y$が$\\mathbb{C}$-線形であり、さらに$\\Pi\\varphi = 0 \\iff \\forall y \\in V_Y,\\ \\beta(\\varphi, y) = 0$となることを示せ。また、$V_X = V_Y = V_{\\mathrm{end}} = \\mathbb{C}^2$と定数$c_{\\mathrm{ss}} = 3 \\ne 0$の上で線形写像$\\Pi\\colon \\mathbb{C}^2 \\to \\mathbb{C}^2$、$\\iota\\colon \\mathbb{C}^2 \\to \\mathbb{C}^2$、$B\\colon \\mathbb{C}^2 \\to \\mathbb{C}^2$を構成し、すべての$\\varphi \\in \\mathbb{C}^2$で$\\iota(\\Pi\\varphi) = c_{\\mathrm{ss}} B\\varphi$が成り立つにもかかわらず、(a) $\\Pi\\varphi_1 \\ne 0$かつ$\\iota(\\Pi\\varphi_1) = 0$となる$\\varphi_1 \\in \\mathbb{C}^2$と、(b) $\\varphi_2 \\ne 0$かつ$\\Pi\\varphi_2 = 0$となる$\\varphi_2 \\in \\mathbb{C}^2$がともに存在する具体例を$1$組作れ。

::: details ヒント
1. $Z P_a = e(a/d) P_a$から$P_a P_b$を等比和で計算し、$P_a^*$には$Z^* = Z^{d-1}$を用います。
2. リース表現の一意性から$\\Pi$の線形性を導き、具体例では核空間が互いにずれる退化した$2$つの射影を組み合わせます。
:::

::: details 解答
1. **固有空間関係と直交射影性**：$Z^d = \\operatorname{id}_V$より、添字$j \\equiv i + 1 \\pmod d$の巡回置換を行うと$e\\bigl(-a(j - 1)/d\\bigr) = e(a/d)e(-aj/d)$ゆえ、

   $$
   \\begin{aligned}
   Z P_a
   &= \\frac{1}{d}\\sum_{i=0}^{d-1} e\\!\\left(-\\frac{ai}{d}\\right) Z^{i+1} \\\\
   &= e\\!\\left(\\frac{a}{d}\\right) \\frac{1}{d}\\sum_{j=0}^{d-1} e\\!\\left(-\\frac{aj}{d}\\right) Z^j \\\\
   &= e\\!\\left(\\frac{a}{d}\\right) P_a
   \\end{aligned}
   $$

   を得る。同様に$P_a Z = e(a/d) P_a$であり、帰納的に$Z^i P_a = e(ai/d) P_a$がすべての整数$i \\ge 0$で成り立つ。したがって任意の$a, b \\in \\{0, \\dots, d - 1\\}$に対し、

   $$
   \\begin{aligned}
   P_a P_b
   &= \\frac{1}{d}\\sum_{i=0}^{d-1} e\\!\\left(-\\frac{ai}{d}\\right) Z^i P_b \\\\
   &= \\left(\\frac{1}{d}\\sum_{i=0}^{d-1} e\\!\\left(\\frac{(b - a)i}{d}\\right)\\right) P_b \\\\
   &= \\delta_{a, b}\\,P_b
   \\end{aligned}
   $$

   が成り立つ（$b - a \\in \\{-(d - 1), \\dots, d - 1\\}$より$b = a$のとき和は$d$、$b \\ne a$のとき$1 - e((b - a)/d) \\ne 0$ゆえ和は$0$）。よって$P_a^2 = P_a$かつ$a \\ne b$で$P_a P_b = 0$である。

   次に随伴$P_a^*$を求める。$Z$がユニタリゆえ$(Z^i)^* = Z^{-i} = Z^{d-i}$であり、$k \\equiv d - i \\pmod d$と置き換えると$\\overline{e(-ai/d)} = e(ai/d) = e(-ak/d)$となるため、

   $$
   \\begin{aligned}
   P_a^*
   &= \\frac{1}{d}\\sum_{i=0}^{d-1} e\\!\\left(\\frac{ai}{d}\\right) Z^{d-i} \\\\
   &= \\frac{1}{d}\\sum_{k=0}^{d-1} e\\!\\left(-\\frac{ak}{d}\\right) Z^k
   = P_a
   \\end{aligned}
   $$

   となる。また

   $$
   \\sum_{a=0}^{d-1} P_a
   = \\frac{1}{d}\\sum_{i=0}^{d-1}\\left(\\sum_{a=0}^{d-1} e\\!\\left(-\\frac{ai}{d}\\right)\\right) Z^i
   = Z^0
   = \\operatorname{id}_V
   $$

   である（$i = 0$で和$d$、$1 \\le i \\le d - 1$で$0$）。

   $Z P_a = e(a/d) P_a$より$\\operatorname{Im}(P_a) \\subseteq V_a$であり、逆に$v \\in V_a$ならば$Z^i v = e(ai/d) v$ゆえ$P_a v = \\frac{1}{d}\\sum_{i=0}^{d-1} 1\\cdot v = v$となり$V_a \\subseteq \\operatorname{Im}(P_a)$、すなわち$\\operatorname{Im}(P_a) = V_a$を得る。$a \\ne b$のとき$v_a \\in V_a,\\ v_b \\in V_b$に対し$\\langle v_a, v_b\\rangle_V = \\langle P_a v_a, P_b v_b\\rangle_V = \\langle v_a, P_a P_b v_b\\rangle_V = 0$ゆえ$V_a \\perp V_b$であり、$V = \\bigoplus_{a=0}^{d-1} V_a$（直交直和）が成り立つ。さらに$v = \\sum_{a=0}^{d-1} P_a v$で$P_0 v = 0$となることは$v \\in \\bigoplus_{a=1}^{d-1} V_a$と同値ゆえ、$\\ker(P_0) = \\bigoplus_{a=1}^{d-1} V_a$である。

   **$N = 5$（$d = 4$）の模型での計算**：$Z = \\operatorname{diag}(1, i, -1, -i)$ゆえ$P_0 = \\frac{1}{4}(I + Z + Z^2 + Z^3) = \\operatorname{diag}(1, 0, 0, 0)$となる。よって$\\ker(P_0) = \\{(0, v_1, v_2, v_3) : v_1, v_2, v_3 \\in \\mathbb{C}\\} = V_1 \\oplus V_2 \\oplus V_3$である。

2. **線形性と消滅条件**：<!--ref:theta-kernels-seesaw#thm-70-1|第{n}章 定理 {n}.1-->[第70章 定理 70.1](../chapters/ch70-theta-kernels-and-seesaw-duality.md#thm-70-1)<!--/ref--> (3)より各$\\varphi \\in V_X$に対して$\\Pi\\varphi \\in V_Y$は一意に定まる。任意の$c_1, c_2 \\in \\mathbb{C},\\ \\varphi_1, \\varphi_2 \\in V_X$とすべての$y \\in V_Y$に対して

   $$
   \\begin{aligned}
   \\bigl\\langle y,\\, \\Pi(c_1\\varphi_1 + c_2\\varphi_2)\\bigr\\rangle_{V_Y}
   &= \\beta(c_1\\varphi_1 + c_2\\varphi_2,\\, y) \\\\
   &= c_1\\beta(\\varphi_1, y) + c_2\\beta(\\varphi_2, y) \\\\
   &= c_1\\langle y, \\Pi\\varphi_1\\rangle_{V_Y} + c_2\\langle y, \\Pi\\varphi_2\\rangle_{V_Y} \\\\
   &= \\langle y,\\, c_1\\Pi\\varphi_1 + c_2\\Pi\\varphi_2\\rangle_{V_Y}
   \\end{aligned}
   $$

   となるため、表現元の一意性から$\\Pi(c_1\\varphi_1 + c_2\\varphi_2) = c_1\\Pi\\varphi_1 + c_2\\Pi\\varphi_2$（$\\mathbb{C}$-線形）を得る。また$\\Pi\\varphi = 0 \\implies \\forall y,\\ \\beta(\\varphi, y) = \\langle y, 0\\rangle_{V_Y} = 0$は明らかであり、逆に全$y \\in V_Y$で$\\beta(\\varphi, y) = 0$なら$y = \\Pi\\varphi$を代入して$\\langle \\Pi\\varphi, \\Pi\\varphi\\rangle_{V_Y} = 0$、正定値性より$\\Pi\\varphi = 0$を得る。

   **反例（$c_{\\mathrm{ss}} \\ne 0$でも非零性・単射性が従わない例）**：$V_X = V_Y = V_{\\mathrm{end}} = \\mathbb{C}^2$上で

   $$
   \\begin{aligned}
   \\Pi\\begin{pmatrix} x_1 \\\\ x_2 \\end{pmatrix} &:= \\begin{pmatrix} x_1 \\\\ 0 \\end{pmatrix}, &
   \\iota\\begin{pmatrix} y_1 \\\\ y_2 \\end{pmatrix} &:= \\begin{pmatrix} 0 \\\\ y_2 \\end{pmatrix}, &
   B &:= 0
   \\end{aligned}
   $$

   と定めると、$c_{\\mathrm{ss}} = 3 \\ne 0$に対しすべての$\\varphi = {}^t(x_1, x_2) \\in \\mathbb{C}^2$で$\\iota(\\Pi\\varphi) = {}^t(0, 0) = 3 B\\varphi$が成り立つ。しかも$\\varphi_1 = {}^t(1, 0)$では(a) $\\Pi\\varphi_1 = {}^t(1, 0) \\ne 0$かつ$\\iota(\\Pi\\varphi_1) = 0$であり、$\\varphi_2 = {}^t(0, 1)$では(b) $\\varphi_2 \\ne 0$かつ$\\Pi\\varphi_2 = 0$となる。$\\blacksquare$
:::
`,F={"fig-71-01":C};export{F as figures,W as rawExerciseMarkdown,B as rawMarkdown};
