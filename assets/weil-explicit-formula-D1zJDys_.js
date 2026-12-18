import{r as w,j as e,M as t}from"./index-Ckdvc-NH.js";import{g as u,d as N,P as be,a as ie,b as Z,C as se,t as ye,e as $e,u as ze,f as ke}from"./PartThreePlot-DpGwYOsV.js";import{w as je,Z as Y,p as Te,a as Re}from"./explicitFormulaMath-CgjILAZy.js";import"./katex-Dc8nsIP1.js";const oe="gaussian",ce=2,he=.45,fe=20,Pe=[0,5,20,50,100],de=Y.length,Ge=Math.log(2*Math.PI),I=-14,X=6,Ne=1e-12;function xe(l,i=.5){const f=Math.max(i,Number.isFinite(l)?l:i),n=Math.pow(10,Math.floor(Math.log10(f))),c=f/n;return c<=1?1*n:c<=1.25?1.25*n:c<=1.5?1.5*n:c<=2?2*n:c<=2.5?2.5*n:c<=3?3*n:c<=4?4*n:c<=5?5*n:c<=6?6*n:c<=8?8*n:10*n}function pe(l,i,f=4){const n=Number.isFinite(l)?l:0,s=((Number.isFinite(i)&&i>n?i:n+1)-n)/f,M=[];for(let r=0;r<=f;r+=1){const x=n+s*r;M.push(Math.abs(x)<1e-11?0:Number(x.toFixed(6)))}return M}function ge(l){if(l<=0)return{domain:[0,5],ticks:[0,1,2,3,4,5]};if(l===1)return{domain:[0,2],ticks:[0,1,2]};if(l<=5){const n=[];for(let c=0;c<=l;c+=1)n.push(c);return{domain:[0,l],ticks:n}}let i=1;l<=12?i=2:l<=25?i=5:l<=60?i=10:i=20;const f=[0];for(let n=i;n<l;n+=i)f.push(n);return l-f[f.length-1]<i*.45&&f.length>1?f[f.length-1]=l:f.push(l),{domain:[0,l],ticks:f}}function ue(l,i,f,n){const c=(n-i)/Math.max(f,1e-9);if(l==="gaussian")return Math.exp(-c*c);const s=c*c;return s>=1?0:Math.exp(-1/(1-s))}function Me(l,i){if(!(l>0)||!Number.isFinite(l))return 0;let f=0;for(let n=0;n<i.length;n+=1){const{n:c,lambda:s}=i[n];if(c<l-1e-11)f+=s;else if(Math.abs(c-l)<=1e-11){f+=.5*s;break}else break}return f}const Fe={primary:"var(--p3-primary)",secondary:"var(--p3-secondary)",rose:"var(--p3-rose)",amber:"var(--p3-amber)",violet:"var(--p3-violet)",warn:"var(--p3-warn)",muted:"var(--p3-muted)"};function Le({ariaLabel:l,items:i}){const f=w.useRef(null),c=ze(f,420)<340,s=w.useMemo(()=>{const x=c?310:450,y=c?42:40,z=12,b=12,A=10,H=26,a=A+i.length*y+H,p=x-z-b;let S=0;for(const O of i)if(Number.isFinite(O.value)){const V=Math.abs(O.value);V>S&&(S=V)}const m=S<1e-12?1:xe(S*1.12,.1),k=i.some(O=>O.value<-1e-12),T=k?-m:0,d=m,J=Math.max(1e-12,d-T),Q=O=>z+($e(O,T,d)-T)/J*p,ee=k?[-m,-m/2,0,m/2,m]:[0,m/4,m/2,3*m/4,m];return{W:x,H:a,rowH:y,padL:z,padR:b,padT:A,padB:H,plotW:p,lo:T,hi:d,mapX:Q,ticks:ee,labelFs:c?10.4:11.2,valFs:c?10.2:11,tickFs:c?9.8:10.4}},[c,i]),M=s.mapX(0),r=s.padT+i.length*s.rowH+4;return e.jsx("div",{ref:f,className:"p3-svg-wrap",children:e.jsxs("svg",{className:"p3-svg",viewBox:`0 0 ${s.W} ${s.H}`,role:"img","aria-label":l,children:[e.jsx("rect",{x:0,y:0,width:s.W,height:s.H,fill:"var(--bg-sub)"}),s.ticks.map((x,y)=>{const z=s.mapX(x),b=Math.abs(x)<1e-10;return e.jsxs("g",{children:[e.jsx("line",{x1:z,y1:s.padT,x2:z,y2:r,stroke:b?"var(--p3-axis)":"var(--p3-grid)",strokeWidth:b?1.3:1,strokeDasharray:b?void 0:"2 3"}),e.jsx("text",{x:z,y:r+14,textAnchor:y===0?"start":y===s.ticks.length-1?"end":"middle",fontSize:s.tickFs,fill:"var(--text-sub)",children:ke(x)})]},`bg-${y}`)}),i.map((x,y)=>{const z=s.padT+y*s.rowH,b=z+20,A=12,H=s.mapX(x.value),a=Math.min(M,H),p=Math.abs(H-M),S=Fe[x.color];return e.jsxs("g",{children:[e.jsx("text",{x:s.padL,y:z+13,textAnchor:"start",fontSize:s.labelFs,fontWeight:600,fill:"var(--text-main)",children:x.label}),e.jsx("text",{x:s.W-s.padR,y:z+13,textAnchor:"end",fontSize:s.valFs,fontWeight:700,fill:S,className:"p3-mono",children:u(x.value,5)}),e.jsx("rect",{x:s.padL,y:b,width:s.plotW,height:A,rx:3,fill:"var(--bg-main)",stroke:"var(--border)",strokeWidth:.8}),p>.4?e.jsx("rect",{x:a,y:b+1,width:Math.max(1.5,p),height:A-2,rx:2,fill:S,opacity:.88}):null]},x.id)}),e.jsx("line",{x1:M,y1:s.padT,x2:M,y2:r,stroke:"var(--p3-axis)",strokeWidth:1.35})]})})}function Ke(){const l=w.useId(),[i,f]=w.useState(oe),[n,c]=w.useState(ce),[s,M]=w.useState(he),[r,x]=w.useState(fe),[y,z]=w.useState(!1),[b,A]=w.useState(!1),H=w.useCallback(()=>{f(oe),c(ce),M(he),x(fe),z(!1),A(!1)},[]),a=w.useMemo(()=>je(i,n,s),[i,n,s]),p=Math.exp(n),S=1/(s*s),m=w.useMemo(()=>{const o=a.partial[r];let R=0;for(let G=0;G<r;G+=1)R+=a.waves[G];const g=Math.abs(a.prime-o),P=Math.abs(a.prime)>Ne?g/Math.abs(a.prime):null,F=r>0?Y[r-1]:null,L=r<de?Math.abs(a.waves[r]):null;return{rhsK:o,zeroSumK:R,absError:g,relError:P,gammaMax:F,nextWaveMag:L}},[a,r]),k=w.useMemo(()=>{const o=[];let g=0;for(let $=0;$<=320;$+=1){const h=X*$/320,_=ue(i,n,s,h)+ue(i,n,s,-h);o.push([h,_]),_>g&&(g=_)}const P=[],F=[],L=[];let G=0,K=0,q=0;for(let $=0;$<a.spikes.length;$+=1){const h=a.spikes[$],_=Math.log(h.n);if(_>X)continue;P.push([_,0],[_,h.weight],null),h.weight>G&&(G=h.weight);const B=h.weight*h.window;B>1e-6&&(q+=1,F.push([_,0],[_,B],null),B>K&&(K=B))}const D=K>0?K*.08:1;let E=0;for(let $=0;$<a.spikes.length&&E<28;$+=1){const h=a.spikes[$],_=Math.log(h.n);if(_>X)continue;const B=h.weight*h.window;B>=D&&(L.push({id:`sp-${h.n}`,x:_,y:B,color:"rose",kind:"dot",radius:3.1}),E+=1)}const C=xe(Math.max(g,G,K,.5)*1.14,.5),j=[{id:"raw-spikes",points:P,color:"muted",strokeWidth:1.1,opacity:.52},{id:"window-curve",points:o,color:"secondary",strokeWidth:2,areaToZero:!0}];F.length>0&&j.push({id:"weighted-spikes",points:F,color:"rose",strokeWidth:2.3});const v=[];if(i==="bump"){const $=$e(n-s,0,X),h=$e(n+s,0,X);h>$&&v.push({id:"bump-support",x0:$,x1:h,color:"secondary"})}const W=[{id:"u0-line",value:n,color:"amber",dash:"4 3",strokeWidth:1.25,label:`u₀ = ${n.toFixed(2)}`}];let U=!1;if(i==="bump")for(let $=0;$<a.spikes.length;$+=1){const h=Math.log(a.spikes[$].n);if(Math.abs(h-n)<s||Math.abs(-h-n)<s){U=!0;break}}const ae=i==="bump"&&!U,ne=a.cutoff>Math.floor(Math.exp(X));return{series:j,bands:v,vLines:W,markers:L,yDomain:[0,C],yTicks:pe(0,C,4),activeSpikeCount:q,hasNoPrimeInBump:ae,truncatedOutsideView:ne}},[i,n,s,a]),T=w.useMemo(()=>{const o=ge(r),R=[];let g=a.prime,P=a.prime;for(let v=0;v<=r;v+=1){const W=a.partial[v];R.push([v,W]),W<g&&(g=W),W>P&&(P=W)}const F=P-g,L=Math.max(Math.abs(a.prime),Math.abs(a.partial[0]),.1),G=Math.max(L*.012,.004),K=Math.max(F*.18,G),q=g-K,D=P+K,E=r>=1?[{id:"rhs-partial",points:R,color:"primary",strokeWidth:2.2}]:[],C=[{id:"lhs-truth",value:a.prime,color:"rose",dash:"5 3",strokeWidth:1.4,label:`左辺 = ${u(a.prime,4)}`}],j=[{id:"rhs-current",x:r,y:a.partial[r],color:"primary",kind:"dot",radius:4.3}];return r>0&&j.push({id:"rhs-zero",x:0,y:a.partial[0],color:"violet",kind:"ring",radius:3.6}),{xDomain:o.domain,xTicks:o.ticks,yDomain:[q,D],yTicks:pe(q,D,4),series:E,hLines:C,markers:j}},[a,r]),d=w.useMemo(()=>{const o=ge(r),R=n<=1e-9||p<=1+1e-9,g=[];for(let $=0;$<=r;$+=1){const h=Math.abs(a.prime-a.partial[$]),_=Math.max(I,Math.log10(Math.max(h,1e-16)));g.push([$,_])}if(R){const $=r>=1?[{id:"weil-err-only",points:g,color:"primary",strokeWidth:2.2}]:[],h=[{id:"weil-err-pt",x:r,y:g[r][1],color:"primary",kind:"dot",radius:4.1}];return{isOutOfDomain:!0,xDomain:o.domain,xTicks:o.ticks,yDomain:[I,2],yTicks:[-14,-10,-6,-2,2],series:$,markers:h,psi0Exact:null,rawFluctExact:null,rawApproxK:null,rawAbsErrorK:null,isBelowTwo:!0}}const P=Te(Math.ceil(p)+1),F=Me(p,P),L=F-p,G=-Math.expm1(-2*n),K=-Ge-.5*Math.log(G),q=[];let D=K,E=Math.abs(L-D),C=Math.max(g[0][1],Math.max(I,Math.log10(Math.max(E,1e-16))));q.push([0,Math.max(I,Math.log10(Math.max(E,1e-16)))]);for(let $=1;$<=r;$+=1){D+=Re(p,.5,Y[$-1]);const h=Math.abs(L-D),_=Math.max(I,Math.log10(Math.max(h,1e-16)));q.push([$,_]),_>C&&(C=_),g[$][1]>C&&(C=g[$][1]),$===r&&(E=h)}const j=Math.max(2,Math.ceil(C+.6)),v=[],U=j-I>16?5:4;for(let $=I;$<=j;$+=U)v.push($);j-v[v.length-1]<U*.45&&v.length>1?v[v.length-1]=j:v[v.length-1]!==j&&v.push(j);const ae=r>=1?[{id:"raw-err-curve",points:q,color:"amber",strokeWidth:2,dash:"5 3"},{id:"weil-err-curve",points:g,color:"primary",strokeWidth:2.2}]:[],ne=[{id:"raw-err-cur",x:r,y:q[r][1],color:"amber",kind:"diamond",radius:4.1},{id:"weil-err-cur",x:r,y:g[r][1],color:"primary",kind:"dot",radius:4.1}];return{isOutOfDomain:!1,xDomain:o.domain,xTicks:o.ticks,yDomain:[I,j],yTicks:v,series:ae,markers:ne,psi0Exact:F,rawFluctExact:L,rawApproxK:D,rawAbsErrorK:E,isBelowTwo:p<2}},[a,n,p,r]),J=w.useMemo(()=>[{id:"lhs",label:"左辺（素数冪和）",value:a.prime,color:"rose"},{id:"poles",label:"極項 Φ(1) + Φ(0)",value:a.poles,color:"secondary"},{id:"zeros",label:`零点寄与（${r} 対）`,value:m.zeroSumK,color:"primary"},{id:"gamma",label:"ガンマ項 I_Γ(h)",value:a.gamma,color:"violet"},{id:"rhs",label:`右辺合計 RHS_${r}`,value:m.rhsK,color:"amber"}],[a.prime,a.poles,a.gamma,m.zeroSumK,m.rhsK,r]),Q=[{id:"lg-win",kind:"line",color:"secondary",label:e.jsx(t,{tex:"h(u) + h(-u)"})},{id:"lg-raw",kind:"bar",color:"muted",label:e.jsxs(e.Fragment,{children:["素数冪の重み ",e.jsx(t,{tex:"\\frac{\\Lambda(n)}{\\sqrt{n}}"})]})},{id:"lg-prod",kind:"dot",color:"rose",label:e.jsxs(e.Fragment,{children:["窓との積 ",e.jsx(t,{tex:"\\frac{\\Lambda(n)}{\\sqrt{n}}(h(\\log n)+h(-\\log n))"})]})},...i==="bump"?[{id:"lg-supp",kind:"band",color:"secondary",label:e.jsxs(e.Fragment,{children:["コンパクト台 ",e.jsx(t,{tex:"[u_0 - w,\\, u_0 + w]"})]})}]:[]],ee=[{id:"lg-lhs",kind:"dashed",color:"rose",label:"左辺（素数冪和）"},{id:"lg-rhs",kind:"line",color:"primary",label:e.jsxs(e.Fragment,{children:["右辺部分和 ",e.jsx(t,{tex:"\\mathrm{RHS}_k"}),"（極＋ガンマ＋",e.jsx(t,{tex:"k"})," 対の零点）"]})},...r>0?[{id:"lg-k0",kind:"ring",color:"violet",label:e.jsxs(e.Fragment,{children:[e.jsx(t,{tex:"k = 0"}),"（極項＋ガンマ項のみ）"]})}]:[]],me=[{id:"lg-sm-err",kind:"line",color:"primary",label:e.jsxs(e.Fragment,{children:["ヴェイユ平滑化の絶対誤差 ",e.jsx(t,{tex:"|\\mathrm{LHS}-\\mathrm{RHS}_k|"})]})},...d.isOutOfDomain?[]:[{id:"lg-raw-err",kind:"dashed",color:"amber",label:e.jsxs(e.Fragment,{children:["生の階段 ",e.jsx(t,{tex:"\\psi_0(x)-x"})," の ",e.jsx(t,{tex:"k"})," 対打切り絶対誤差"]})}]],re=`${l}-u0`,te=`${l}-w`,O=`${l}-k`,V=`${l}-breakdown`,le=`${l}-rawcomp`,ve=y&&b,_e=y||b,we=w.useMemo(()=>{const o=[`窓種別 ${i==="gaussian"?"ガウス窓":"コンパクト台バンプ窓"}`,`中心 u0 = ${n.toFixed(2)}（x = ${p.toFixed(2)}）`,`窓幅 w = ${s.toFixed(2)}`,`使用零点対 K = ${r}`,`左辺 = ${u(a.prime,6)}`,`右辺 = ${u(m.rhsK,6)}`,`絶対誤差 = ${N(m.absError,2)}`];return m.relError!==null&&o.push(`相対誤差 = ${N(m.relError,2)}`),o.join("、")+"。"},[i,n,p,s,r,a.prime,m]);return e.jsxs(be,{ariaLabel:"対話型図解 25.1：ヴェイユ型平滑化明示公式の両辺数値一致とスペクトル収束",title:"対話型図解 25.1：ヴェイユ型平滑化明示公式の両辺数値一致とスペクトル収束",subtitle:e.jsxs(e.Fragment,{children:["試験窓関数 ",e.jsx(t,{tex:"h"})," を用いたヴェイユ型明示公式（定理 25.2・問題 25.1）",e.jsx(t,{tex:"\\sum_{n\\ge 2}\\frac{\\Lambda(n)}{\\sqrt{n}}(h(\\log n)+h(-\\log n)) = \\Phi(1)+\\Phi(0)-\\sum_{\\rho}\\Phi(\\rho)+I_\\Gamma(h)"})," ","の両辺を独立に計算し、上半平面の最初の ",e.jsx(t,{tex:"K"})," 個とその共役からなる"," ",e.jsx(t,{tex:"K"})," 対の非自明零点"," ",e.jsx(t,{tex:"\\frac{1}{2}\\pm i\\gamma_k"})," の和が急速に素数側の和へ収束する様子を観察します。"]}),toolbar:e.jsxs("div",{className:"p3-toolbar",children:[e.jsxs("div",{className:"p3-toolbar-top",children:[e.jsx("span",{className:"p3-toolbar-label",children:"試験窓関数タイプ"}),e.jsxs("div",{className:"p3-toolbar-actions",children:[e.jsx("span",{className:`p3-status-pill ${i==="bump"?"is-ok":"is-info"}`,children:i==="bump"?`コンパクト台・有限素数和（n ≤ ${a.cutoff.toLocaleString()}）`:`ガウス窓・無限和を n ≤ ${a.cutoff.toLocaleString()} で数値打切り`}),e.jsx("button",{type:"button",className:"p3-chip-btn is-reset","aria-label":"パラメータを初期値へ戻す",onClick:H,children:"初期値へ戻す"})]})]}),e.jsxs("div",{className:"p3-btn-row",role:"group","aria-label":"窓関数タイプ切替",children:[e.jsxs("button",{type:"button",className:`p3-chip-btn${i==="gaussian"?" is-active":""}`,"aria-pressed":i==="gaussian","aria-label":"ガウス窓を選択",onClick:()=>f("gaussian"),children:["ガウス窓 ",e.jsx(t,{tex:"h(u)=e^{-a(u-u_0)^2}"})]}),e.jsxs("button",{type:"button",className:`p3-chip-btn${i==="bump"?" is-active":""}`,"aria-pressed":i==="bump","aria-label":"コンパクト台バンプ窓を選択",onClick:()=>f("bump"),children:["コンパクト台バンプ窓 ",e.jsx(t,{tex:"h(u)=\\beta((u-u_0)/w)"})]})]})]}),questions:[e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"ガウス窓とバンプ窓"}),"を切り替え、窓幅 ",e.jsx(t,{tex:"w"})," を小さく（",e.jsx(t,{tex:"w = 0.15"})," 付近へ）すると空間側が鋭く局在する一方、周波数側の減衰が遅くなって一致に必要な零点対数"," ",e.jsx(t,{tex:"K"})," が増える不確定性関係を観察しましょう。"]}),e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"生の階段と平滑化誤差の対比表示"}),"をオンにし、両者は対象と尺度の異なる 2 量である点に留意しつつ、同じ零点対数"," ",e.jsx(t,{tex:"K"})," でヴェイユ平滑化の絶対誤差と生の階段"," ",e.jsx(t,{tex:"\\psi_0(x)-x"})," の打切り誤差（ギブズ振動が残る緩慢な収束）の桁の減衰傾向を比べましょう。"]}),e.jsxs(e.Fragment,{children:["バンプ窓で ",e.jsx(t,{tex:"u_0 = 0.0,\\; w = 0.15"})," のように台に素数冪が 1 つも含まれない設定（左辺"," ",e.jsx(t,{tex:"= 0"}),"）にしても、極項・ガンマ項・零点波の総和が互いに打ち消し合って"," ",e.jsx(t,{tex:"0"})," へ近づくことを確かめましょう。"]})],disclaimer:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"数値計算と証明の区別："}),"本図解は LMFDB 準拠の上半平面の最初の 100 個の非自明零点虚部（",e.jsx(t,{tex:"\\gamma_1,\\dots,\\gamma_{100}"}),"）とその共役からなる 100 対と、有限桁の数値求積・打切り和を用いた探索的実験です。ガウス窓では左辺の無限素数冪和を"," ",e.jsx(t,{tex:"n \\le \\lfloor e^{|u_0|+6w}\\rfloor"})," で打ち切り、ガンマ項"," ",e.jsx(t,{tex:"I_\\Gamma(h)"})," を 32 点 Gauss-Legendre 求積等の数値積分で近似しています（バンプ窓では"," ",e.jsx(t,{tex:"\\Phi"})," も複合 Gauss-Legendre 求積で近似）。また生の階段"," ",e.jsx(t,{tex:"\\psi_0(x)-x"})," との対比は対象関数・尺度の異なる 2 量の絶対誤差を並べた参考比較であり、部分和の誤差は"," ",e.jsx(t,{tex:"K"})," に対して必ずしも単調に減少しません。数値の一致は直感的理解のための確認であり、定理 25.2 の厳密な証明や精度保証を代替するものではありません。"]}),children:[e.jsxs(ie,{placement:"top",ratio:"1:1",children:[e.jsx(Z,{heading:e.jsxs(e.Fragment,{children:["素数側スパイクと窓 ",e.jsx(t,{tex:"h(\\log n)+h(-\\log n)"})]}),note:k.hasNoPrimeInBump?"窓の非零域に素数冪なし（左辺 = 0）":k.truncatedOutsideView?`描画 u ∈ [0, 6]（和の打切り n ≤ ${a.cutoff.toLocaleString()}）`:`描画 u ∈ [0, 6]（積 > 10⁻⁶ のスパイク ${k.activeSpikeCount} 本）`,legend:Q,children:e.jsx(se,{ariaLabel:`素数冪スパイク Λ(n)/√n と対称窓 h(u)+h(-u) の配置（u0 = ${n.toFixed(2)}, w = ${s.toFixed(2)}）。積が 10⁻⁶ を超えるスパイクは ${k.activeSpikeCount} 本、左辺合計は ${u(a.prime,4)}。`,xDomain:[0,X],yDomain:k.yDomain,xTicks:[0,1,2,3,4,5,6],yTicks:k.yTicks,xLabel:"対数座標 u = log n",yLabel:"重み / 窓値",bands:k.bands,vLines:k.vLines,series:k.series,markers:k.markers})}),e.jsx(Z,{heading:e.jsxs(e.Fragment,{children:["スペクトル収束：部分和 ",e.jsx(t,{tex:"\\mathrm{RHS}_k"})," の推移"]}),note:r===0?"K = 0（極項＋ガンマ項のみ）":`k = 0 〜 ${r} 対（γ_${r} ≈ ${Y[r-1].toFixed(2)}）`,legend:ee,children:e.jsx(se,{ariaLabel:`ヴェイユ明示公式の右辺部分和 RHS_k の収束グラフ（k = 0 から ${r}）。左辺 ${u(a.prime,5)} に対し RHS_${r} = ${u(m.rhsK,5)}、絶対誤差 ${N(m.absError,2)}。`,xDomain:T.xDomain,yDomain:T.yDomain,xTicks:T.xTicks,yTicks:T.yTicks,xLabel:"使用した共役零点対の個数 k",yLabel:"RHS_k",series:T.series,hLines:T.hLines,markers:T.markers})})]}),_e?e.jsxs(ie,{placement:"top",ratio:ve?"1:1":"1:0",children:[y?e.jsx(Z,{heading:e.jsxs(e.Fragment,{children:["各項の内訳比較（",e.jsx(t,{tex:"\\Phi(1)+\\Phi(0)"})," / 零点寄与 / ガンマ項）"]}),note:`K = ${r} 対使用（極項 + 零点寄与 + ガンマ項 = RHS_${r}）`,children:e.jsx(Le,{ariaLabel:`ヴェイユ明示公式の各項内訳棒グラフ。左辺 ${u(a.prime,4)}、極項 ${u(a.poles,4)}、零点寄与 ${u(m.zeroSumK,4)}、ガンマ項 ${u(a.gamma,4)}、右辺合計 ${u(m.rhsK,4)}。`,items:J})}):null,b?e.jsxs(Z,{heading:"生の階段と平滑化誤差の対比（絶対誤差の常用対数）",note:d.isOutOfDomain?"x = e^{u₀} = 1 は生公式対象外":`同一の ${r} 対で尺度の異なる2量の誤差減衰を対比（x = e^{u₀} ≈ ${p.toFixed(2)}）`,legend:me,children:[d.isOutOfDomain?e.jsxs("div",{className:"p3-insight-box is-amber",style:{marginTop:0,marginBottom:10},children:[e.jsx("strong",{children:"生の明示公式の対象外（x = 1）："}),e.jsx(t,{tex:"u_0 = 0"}),"（",e.jsx(t,{tex:"x = e^{u_0} = 1"}),"）では自明零点項"," ",e.jsx(t,{tex:"-\\frac{1}{2}\\log(1-x^{-2})"})," が発散するため、生の階段"," ",e.jsx(t,{tex:"\\psi_0(x)-x"})," の明示公式（",e.jsx(t,{tex:"x > 1"}),"）は定義されません。",e.jsx(t,{tex:"u_0 > 0"})," へ動かすと比較曲線が表示されます（下図は平滑化誤差のみ表示）。"]}):null,e.jsx(se,{ariaLabel:d.isOutOfDomain?`u0 = 0（x = 1）のため生公式は対象外。ヴェイユ平滑化の絶対誤差推移のみ表示（K = ${r}、絶対誤差 ${N(m.absError,2)}）。`:`x = ${p.toFixed(2)} におけるヴェイユ平滑化誤差（${N(m.absError,2)}）と生の階段 ψ₀(x)−x の K = ${r} 対打切り誤差（${N(d.rawAbsErrorK,2)}）の常用対数比較。`,xDomain:d.xDomain,yDomain:d.yDomain,xTicks:d.xTicks,yTicks:d.yTicks,formatYTick:o=>`10${ye(Math.round(o))}`,xLabel:"使用した共役零点対の個数 k",yLabel:"絶対誤差（対数）",height:224,series:d.series,markers:d.markers})]}):null]}):null,e.jsxs(ie,{placement:"bottom",ratio:"1:1",children:[e.jsxs("div",{className:"p3-card",children:[e.jsx("h5",{className:"p3-card-title",children:"操作コントロール"}),e.jsxs("div",{className:"p3-control-block",children:[e.jsxs("label",{className:"p3-control-label",htmlFor:re,children:[e.jsxs("span",{children:["中心位置 ",e.jsx(t,{tex:"u_0 = \\log x"})]}),e.jsxs("span",{className:"p3-mono",children:["u₀ = ",n.toFixed(2),"（x ≈ ",p.toFixed(2),"）"]})]}),e.jsx("input",{id:re,type:"range",className:"p3-slider","aria-label":"窓の中心位置 u0",min:0,max:4.5,step:.05,value:n,onChange:o=>c(Number(o.target.value))}),e.jsxs("div",{className:"p3-slider-scale",children:[e.jsx("span",{children:"0.0 (x=1)"}),e.jsx("span",{children:"2.0 (x≈7.4)"}),e.jsx("span",{children:"4.5 (x≈90)"})]})]}),e.jsxs("div",{className:"p3-control-block",children:[e.jsxs("label",{className:"p3-control-label",htmlFor:te,children:[e.jsxs("span",{children:["窓幅 ",e.jsx(t,{tex:i==="gaussian"?"w = 1/\\sqrt{a}":"w"})]}),e.jsxs("span",{className:"p3-mono",children:["w = ",s.toFixed(2),i==="gaussian"?`（a ≈ ${S.toFixed(2)}）`:""]})]}),e.jsx("input",{id:te,type:"range",className:"p3-slider","aria-label":"窓幅パラメータ w",min:.15,max:1.5,step:.05,value:s,onChange:o=>M(Number(o.target.value))}),e.jsxs("div",{className:"p3-slider-scale",children:[e.jsx("span",{children:"0.15"}),e.jsx("span",{children:"0.45"}),e.jsx("span",{children:"1.00"}),e.jsx("span",{children:"1.50"})]}),e.jsx("p",{className:"p3-help-note",children:i==="gaussian"?"ガウス窓では h(u) = exp(−((u−u₀)/w)²) を用い、w が大きいほど Φ(1/2+iγ) の縦方向減衰が急峻になります。":"コンパクト台バンプ窓では |u−u₀| < w の内部のみで非零（β(v) = exp(−1/(1−v²))）となり、左辺は理論上有限和です（数値計算は倍精度）。"})]}),e.jsxs("div",{className:"p3-control-block",children:[e.jsxs("label",{className:"p3-control-label",htmlFor:O,children:[e.jsxs("span",{children:["使用する共役零点対数 ",e.jsx(t,{tex:"K"})]}),e.jsxs("span",{className:"p3-mono",children:["K = ",r," 対（零点 ",2*r," 個）"]})]}),e.jsx("input",{id:O,type:"range",className:"p3-slider","aria-label":"上半平面の最初の K 個とその共役からなる共役零点対の個数 K",min:0,max:de,step:1,value:r,onChange:o=>x(Number(o.target.value))}),e.jsxs("div",{className:"p3-slider-scale",children:[e.jsx("span",{children:"0"}),e.jsx("span",{children:"25"}),e.jsx("span",{children:"50"}),e.jsx("span",{children:"75"}),e.jsx("span",{children:"100"})]}),e.jsx("div",{className:"p3-btn-row",role:"group","aria-label":"零点対数 K のプリセット",children:Pe.map(o=>{const R=r===o;return e.jsxs("button",{type:"button",className:`p3-chip-btn is-sm${R?" is-active":""}`,"aria-pressed":R,"aria-label":`零点対数 K を ${o} に設定`,onClick:()=>x(o),children:["K = ",o]},o)})})]}),e.jsxs("div",{className:"p3-control-block",children:[e.jsx("span",{className:"p3-control-label",children:"表示オプション"}),e.jsxs("label",{className:`p3-toggle-label${y?" is-checked":""}`,htmlFor:V,children:[e.jsx("input",{id:V,type:"checkbox",className:"p3-toggle-input","aria-label":"各項の内訳を棒グラフで比較",checked:y,onChange:o=>z(o.target.checked)}),e.jsxs("span",{children:["各項の内訳（",e.jsx(t,{tex:"\\Phi(1)+\\Phi(0)"})," / 零点寄与 / ガンマ項）を棒グラフで比較"]})]}),e.jsxs("label",{className:`p3-toggle-label${b?" is-checked":""}`,htmlFor:le,children:[e.jsx("input",{id:le,type:"checkbox",className:"p3-toggle-input","aria-label":"生の階段と平滑化誤差の対比表示",checked:b,onChange:o=>A(o.target.checked)}),e.jsx("span",{children:"生の階段と平滑化誤差の対比表示"})]})]})]}),e.jsxs("div",{className:"p3-card","aria-live":"polite","aria-atomic":"false",children:[e.jsx("h5",{className:"p3-card-title",children:"両辺数値と寄与内訳の読み取り"}),e.jsxs("div",{className:"p3-subhead",children:[e.jsx("span",{children:"両辺の一致度（絶対誤差優先）"}),e.jsx("span",{className:`p3-kind-tag ${i==="bump"?"is-exact":"is-approx"}`,children:i==="bump"?"有限台和":"無限和打切り"})]}),e.jsxs("dl",{className:"p3-readout-list",children:[e.jsxs("div",{className:"p3-readout-row",children:[e.jsx("dt",{className:"p3-readout-key",children:"左辺合計値（素数冪和）"}),e.jsx("dd",{className:"p3-readout-val is-rose",children:u(a.prime,6)}),e.jsx("dd",{className:"p3-readout-sub",children:i==="gaussian"?`無限和の数値打切り上限：n ≤ ${a.cutoff.toLocaleString()}（⌊e^(|u₀|+6w)⌋）`:k.hasNoPrimeInBump?`台内上限 n ≤ ${a.cutoff.toLocaleString()}（窓の非零域に素数冪なし・左辺 = 0）`:a.prime===0?`有限台の上限：n ≤ ${a.cutoff.toLocaleString()}（非零域端付近で倍精度アンダーフロー）`:`有限台の上限：n ≤ ${a.cutoff.toLocaleString()}（有限台の素数冪和）`})]}),e.jsxs("div",{className:"p3-readout-row",children:[e.jsxs("dt",{className:"p3-readout-key",children:["右辺合計値 ",e.jsx(t,{tex:`\\mathrm{RHS}_{${r}}`}),"（",r," 対使用）"]}),e.jsx("dd",{className:"p3-readout-val is-primary",children:u(m.rhsK,6)}),e.jsx("dd",{className:"p3-readout-sub",children:m.gammaMax!==null?`最大使用虚部 γ_${r} = ${m.gammaMax.toFixed(4)}（共役対 ${r} 組 = 零点 ${2*r} 個）`:"零点波未使用（極項＋ガンマ項のみ）"})]}),e.jsxs("div",{className:"p3-readout-row is-highlight",children:[e.jsxs("dt",{className:"p3-readout-key",children:["絶対誤差 ",e.jsx(t,{tex:`|\\mathrm{LHS} - \\mathrm{RHS}_{${r}}|`})]}),e.jsx("dd",{className:"p3-readout-val is-primary",children:N(m.absError,3)}),e.jsxs("dd",{className:"p3-readout-sub",children:[m.relError!==null?`参考・相対誤差：${N(m.relError,2)}`:"左辺の絶対値が 10⁻¹² 以下のため相対誤差は非表示",m.nextWaveMag!==null?` ／ 次項 |−2 Re Φ(ρ_${r+1})| ≈ ${N(m.nextWaveMag,2)}`:""]})]})]}),e.jsxs("div",{className:"p3-subhead",children:[e.jsx("span",{children:"右辺の寄与別内訳"}),e.jsx("span",{className:"p3-kind-tag is-approx",children:"独立評価"})]}),e.jsxs("dl",{className:"p3-readout-list",children:[e.jsxs("div",{className:"p3-readout-row",children:[e.jsxs("dt",{className:"p3-readout-key",children:["極項 ",e.jsx(t,{tex:"\\Phi(1) + \\Phi(0)"})]}),e.jsx("dd",{className:"p3-readout-val is-secondary",children:u(a.poles,6)})]}),e.jsxs("div",{className:"p3-readout-row",children:[e.jsxs("dt",{className:"p3-readout-key",children:["零点寄与 ",e.jsx(t,{tex:`-\\sum_{k=1}^{${r}}(\\Phi(\\rho_k)+\\Phi(\\overline{\\rho_k}))`})]}),e.jsx("dd",{className:"p3-readout-val is-primary",children:u(m.zeroSumK,6)})]}),e.jsxs("div",{className:"p3-readout-row",children:[e.jsxs("dt",{className:"p3-readout-key",children:["ガンマ項 ",e.jsx(t,{tex:"I_\\Gamma(h)"})]}),e.jsx("dd",{className:"p3-readout-val",children:u(a.gamma,6)})]})]}),b?e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"p3-subhead",children:[e.jsxs("span",{children:["生の階段 ",e.jsx(t,{tex:"\\psi_0(x)-x"}),"（",e.jsx(t,{tex:`x = e^{${n.toFixed(2)}}`}),"）との比較"]}),e.jsx("span",{className:`p3-kind-tag ${d.isOutOfDomain?"is-amber":"is-approx"}`,children:d.isOutOfDomain?"対象外":`同一 K = ${r} 対`})]}),d.isOutOfDomain?e.jsxs("p",{className:"p3-help-note",children:[e.jsx(t,{tex:"x = e^{u_0} = 1"})," は生の明示公式（",e.jsx(t,{tex:"x > 1"}),"）の対象外です。"]}):e.jsxs("dl",{className:"p3-readout-list",children:[e.jsxs("div",{className:"p3-readout-row",children:[e.jsxs("dt",{className:"p3-readout-key",children:["正確な ",e.jsx(t,{tex:"\\psi_0(x)-x"})]}),e.jsx("dd",{className:"p3-readout-val",children:u(d.rawFluctExact,5)}),e.jsx("dd",{className:"p3-readout-sub",children:d.isBelowTwo?`x ≈ ${p.toFixed(3)} < 2 のため素数冪なし（ψ₀(x) = 0）`:`正確な ψ₀(${p.toFixed(3)}) = ${u(d.psi0Exact,5)}`})]}),e.jsxs("div",{className:"p3-readout-row",children:[e.jsxs("dt",{className:"p3-readout-key",children:["生公式の ",e.jsx(t,{tex:`K = ${r}`})," 対打切り絶対誤差"]}),e.jsx("dd",{className:"p3-readout-val is-amber",children:N(d.rawAbsErrorK,3)}),e.jsxs("dd",{className:"p3-readout-sub",children:["打切り値：",u(d.rawApproxK,5),"（平滑化誤差"," ",N(m.absError,2)," とは対象・尺度が異なる参考対比）"]})]})]})]}):null,e.jsxs("div",{className:"p3-insight-box is-info",children:[e.jsx("strong",{children:"読み取りの要点："}),we," 零点対を増やしても誤差は各 ",e.jsx(t,{tex:"K"})," で単調には減りませんが、滑らかな窓"," ",e.jsx(t,{tex:"h"})," により高周波成分 ",e.jsx(t,{tex:"\\Phi(\\rho_k)"})," が急減衰するため、ギブズ振動を起こさず少ない対数で両辺が急接近します。"]})]})]})]})}const De=`# 第<!--chnum:weil-explicit-formula-->25<!--/chnum-->章 零点回避路とヴェイユ型平滑化明示公式——素数と零点を結ぶ双対等式

<!--ch:mollifiers-smoothed-primes..distributions-weil-->[第23章](./ch23-mollifiers-and-smoothed-prime-sums.md)〜[第24章](./ch24-distributions-and-weil-explicit-formula.md)<!--/ch-->で私たちは、コンパクト台窓関数$w \\in C_c^\\infty((0, \\infty))$に対して素数階段の超関数導関数$T_\\psi'$を当てた量$\\langle T_\\psi', w(\\cdot/x)\\rangle$が、直線$\\operatorname{Re}(s) = c > 1$上の絶対収束ペロン積分で書けることまで突き止めた：

$$
\\langle T_\\psi', w(\\cdot / x)\\rangle
= \\sum_{n = 2}^{\\infty} \\Lambda(n)\\,w\\!\\left(\\frac{n}{x}\\right)
= \\frac{1}{2\\pi i}\\int_{(c)} \\left(-\\frac{\\zeta'(s)}{\\zeta(s)}\\right)\\widetilde{w}(s)\\,x^s\\,ds.
$$

しかし、超関数の言葉でこの表示の意味を定式化しただけでは、右辺の直線の左側にある$s = 1$の極や非自明零点$\\rho$の留数をまだ取り出せない。ここで<!--ch:infinite-products-->[第11章](./ch11-infinite-products-and-sine.md)<!--/ch-->で$\\pi\\cot(\\pi z)$を積分したときとの違いに目を向けよう。$\\pi\\cot(\\pi z)$では極が整数点$z = n$とあらかじめ分かっていたため、半整数を通る正方形路を迷わず取ることができた。ところが$-\\frac{\\zeta'(s)}{\\zeta(s)}$の臨界帯$0 \\le \\operatorname{Re}(s) \\le 1$には**位置が未知である非自明零点$\\rho = \\beta + i\\gamma$が無限に並び、高さが上がるにつれて広い区間での平均間隔は詰まっていく**（一方、各単位区間$[T, T + 1]$内の重複度込み個数について定理が与える$O(\\log T)$は上限であり、各区間ごとに単調に密になることまでは含意しない；<!--ref:zeros#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref-->）。

したがって本章の問いはこう定まる。未知の非自明零点の隙間を縫って水平辺上で$-\\frac{\\zeta'(s)}{\\zeta(s)}$を定量的に抑える高さ列$T_m$をどう構成し、積分路を左へ移動して折り返すことで、素数冪の和とゼータ零点のスペクトル和を結ぶ**ヴェイユ型平滑化明示公式**を絶対収束のままどう証明するか。

---

<a id="sec-25-1"></a>
## §25.1 零点を避ける高さ列$T_m$と水平線上の$\\zeta'/\\zeta$評価

::: prereq
### $\\operatorname{Re}(s) > 1$における$\\zeta'/\\zeta$のディリクレ級数 | <!--ref:identity-continuation#thm-8-5|第{n}章 §{n}.4 定理 {n}.5-->[第8章 §8.4 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->
基準点$s_0 = 2 + iT_m$での$-\\zeta'(s_0)/\\zeta(s_0)$と、$\\operatorname{Re}(s) \\le -1$に対する右側$\\operatorname{Re}(1 - s) \\ge 2$での$-\\zeta'(1 - s)/\\zeta(1 - s)$を一様有界に抑える絶対収束表示。
### 非対称形関数等式と$\\Gamma'/\\Gamma$の評価 | <!--ref:functional-equation#thm-14-1|第{n}章 §{n}.1 定理 {n}.1-->[第14章 §14.1 定理 14.1](./ch14-functional-equation-and-xi.md#thm-14-1)<!--/ref-->・<!--ref:stirling-jensen#thm-15-1|第{n}章 §{n}.2 定理 {n}.1-->[第15章 §15.2 定理 15.1](./ch15-stirling-formula-and-jensen.md#thm-15-1)<!--/ref-->
$\\zeta(s)$の関数等式と角領域における$\\Gamma'(s)/\\Gamma(s) = \\operatorname{Log}s + O_\\delta(\\lvert s\\rvert^{-1})$。
### 非自明零点の配置・部分分数展開・局所密度 | <!--ref:zeros#thm-17-1|第{n}章 §{n}.1 定理 {n}.1-->[第17章 §17.1 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref-->・<!--ref:zeros#thm-17-2|§{n}.2 定理 {n}.2-->[§17.2 定理 17.2](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref-->・<!--ref:zeros#thm-17-3|§{n}.4 定理 {n}.3-->[§17.4 定理 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref-->
閉帯$0 \\le \\beta \\le 1$と共役対称性、$\\sum_\\rho\\lvert\\rho\\rvert^{-2} < \\infty$と$\\zeta'/\\zeta$の部分分数展開、および単位高さ区間の零点個数上界$O(\\log T)$。
:::

まず具体的な数字で鳩の巣原理の働き方を確かめよう。長さ$1$の区間$[m, m + 1]$の中に非自明零点の虚部$\\gamma$が仮に高々$9$個しか入らなければ、両端点$m, m + 1$を加えて区間は高々$10$個の小区間に分かれるため、少なくとも$1$つは長さ$\\frac{1}{10}$以上の無零点区間が残る。その中点を$T_m$に選べば、どの零点の虚部からも距離$\\frac{1}{20}$以上離すことができる。一般の高さ$m$でも単位区間内の零点個数が$O(\\log m)$個で抑えられるため、$\\gamma$との距離が$\\gg \\frac{1}{\\log m}$になる高さ$T_m$を必ず見つけられる。

一方、積分路を左半平面の奥へ移す場面では、関数等式に由来する因子$\\cot\\!\\left(\\frac{\\pi s}{2}\\right)$が自明零点$s = -2k$（$k \\in \\mathbb{N}$）に極を持つため、垂直境界を偶負整数ではなく**奇負整数$\\operatorname{Re}(s) = -(2K + 1)$**にとることで極を正確に跨ぎ、辺上の一様評価を確保する。これを以下の補題にまとめよう。

<a id="lem-25-1"></a>
> **補題 25.1（零点を避ける水平高さ$T_m$の構成と矩形境界上の$\\zeta'/\\zeta$評価）**
> 1. **零点から離れた水平高さと臨界帯周辺の評価**
>    絶対定数$C_1, c_0 > 0$が存在し、すべての整数$m \\ge 3$に対して区間$[m, m + 1]$の内部に高さ$T_m \\in (m, m + 1)$が存在して次を満たす：
>    - すべての非自明零点$\\rho = \\beta + i\\gamma$に対して$\\lvert T_m - \\gamma\\rvert \\ge \\frac{c_0}{\\log m}$。
>    - 水平線分$-1 \\le \\sigma \\le 2$上のすべての点$s = \\sigma \\pm i T_m$で
>
>      $$
>      \\left\\lvert \\frac{\\zeta'(\\sigma \\pm i T_m)}{\\zeta(\\sigma \\pm i T_m)}\\right\\rvert
>      \\le C_1 (\\log T_m)^2.
>      $$
>
> 2. **左半平面の安全な境界上の対数評価**
>    絶対定数$C_2 > 0$が存在し、任意の整数$K \\in \\mathbb{N}$に対する奇負整数直線$\\operatorname{Re}(s) = -(2K + 1)$上全域、および任意の$m \\ge 3$の水平線分$-(2K + 1) \\le \\sigma \\le -1,\\ t = \\pm T_m$上で一様に
>
>    $$
>    \\left\\lvert \\frac{\\zeta'(s)}{\\zeta(s)}\\right\\rvert
>    \\le C_2 \\log(\\lvert s\\rvert + 2)
>    $$
>
>    が成り立つ。

**証明.** **(1)** <!--ref:zeros#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref--> (3)より、任意の$t \\ge 2$に対して区間$[t, t + 1]$内の重複度込みの非自明零点個数は高々$A \\log(t + 2)$個（$A > 0$は絶対定数）である。$\\zeta(\\bar{s}) = \\overline{\\zeta(s)}$より零点は実軸対称であるため、$t = \\pm T_m$の両方を同時に避けるには$T_m \\in (m, m + 1)$で$\\gamma \\in [m, m + 1]$を避ければ十分である（$\\gamma < 0$の零点とは距離$\\ge m$だけ離れている）。区間$[m, m + 1]$にある異なる零点虚部（高々$\\lfloor A\\log(m + 2)\\rfloor$個）に両端点を加えると、$[m, m + 1]$は高々$M_m := \\lfloor A\\log(m + 2)\\rfloor + 1$個の小区間に分割される。よって鳩の巣原理により少なくとも1つは長さ$\\frac{1}{M_m}$以上の無零点区間が存在し、その中点を$T_m$とおけば、すべての非自明零点$\\rho = \\beta + i\\gamma$に対して$\\lvert T_m - \\gamma\\rvert \\ge \\frac{1}{2M_m} \\ge \\frac{c_0}{\\log m}$（$m \\ge 3$）となる。

次に$-1 \\le \\sigma \\le 2$と$s = \\sigma + iT_m$（共役対称性より$t = -T_m$も同値）に対して、基準点$s_0 := 2 + iT_m$をとり<!--ref:zeros#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref--> (3)第1式を$s$と$s_0$で引き算すると、定数$B$と$\\frac{1}{\\rho}$の項が打ち消し合い、

$$
\\begin{aligned}
\\frac{\\zeta'(s)}{\\zeta(s)} - \\frac{\\zeta'(s_0)}{\\zeta(s_0)}
&= \\left(\\frac{1}{s_0 - 1} - \\frac{1}{s - 1}\\right) \\\\
&\\quad + \\frac{1}{2}\\left(\\frac{\\Gamma'(\\frac{s_0}{2} + 1)}{\\Gamma(\\frac{s_0}{2} + 1)} - \\frac{\\Gamma'(\\frac{s}{2} + 1)}{\\Gamma(\\frac{s}{2} + 1)}\\right) \\\\
&\\quad + \\sum_{\\rho} \\left(\\frac{1}{s - \\rho} - \\frac{1}{s_0 - \\rho}\\right)
\\end{aligned}
$$

を得る（和は絶対収束列を項別に引き算しているため無条件収束する）。各項を順に評価しよう：
- 基準点の値は<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->より$\\lvert\\zeta'(2 + iT_m)/\\zeta(2 + iT_m)\\rvert \\le \\sum_{n=2}^\\infty \\Lambda(n)n^{-2} = O(1)$。また$\\lvert s - 1\\rvert \\ge T_m \\ge 3$ゆえ極項も$O(1)$。
- ガンマ対数微分項は$\\operatorname{Re}(\\frac{s}{2} + 1) \\ge \\frac{1}{2} > 0$ゆえ右半平面（$\\lvert\\arg z\\rvert < \\frac{\\pi}{2}$）に収まり、<!--ref:stirling-jensen#thm-15-1|第{n}章 定理 {n}.1-->[第15章 定理 15.1](./ch15-stirling-formula-and-jensen.md#thm-15-1)<!--/ref--> (3)より$O(\\log T_m)$。
- 零点和を$\\lvert T_m - \\gamma\\rvert \\le 1$と$\\lvert T_m - \\gamma\\rvert > 1$に分ける。<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (2)よりすべての非自明零点は$0 \\le \\beta \\le 1$を満たすから、$\\lvert s_0 - \\rho\\rvert \\ge 2 - \\beta \\ge 1$である。近傍$\\lvert T_m - \\gamma\\rvert \\le 1$（すなわち$[T_m - 1, T_m] \\cup [T_m, T_m + 1]$、ただし$T_m - 1 > 2$）内の零点は多くとも$2A\\log(T_m + 2)$個しかなく、各々で$\\lvert s - \\rho\\rvert \\ge \\lvert T_m - \\gamma\\rvert \\ge \\frac{c_0}{\\log m} \\gg (\\log T_m)^{-1}$かつ$\\lvert s_0 - \\rho\\rvert \\ge 1$ゆえ、その寄与の和は$O\\bigl((\\log T_m)^2\\bigr)$である。一方、遠方$\\lvert T_m - \\gamma\\rvert > 1$では$\\lvert s - s_0\\rvert = 2 - \\sigma \\le 3$より

$$
\\begin{aligned}
\\left\\lvert\\frac{1}{s - \\rho} - \\frac{1}{s_0 - \\rho}\\right\\rvert
&= \\frac{\\lvert s - s_0\\rvert}{\\lvert s - \\rho\\rvert\\,\\lvert s_0 - \\rho\\rvert} \\\\
&\\le \\frac{3}{(T_m - \\gamma)^2}.
\\end{aligned}
$$

ここで任意の実数$u \\in \\mathbb{R}$に対する単位区間$[u, u + 1]$内の重複度込み零点個数を一括で抑えておこう：$u \\ge 2$では<!--ref:zeros#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref--> (3)より高々$A\\log(\\lvert u\\rvert + 2)$個、$u \\le -3$では$-(u + 1) \\ge 2$ゆえ共役対称性$\\rho \\leftrightarrow \\bar{\\rho}$（<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (3)）により$[-(u + 1), -u]$へ折り返して高々$A\\log(\\lvert u\\rvert + 2)$個、また低い範囲$-3 < u < 2$では$[u, u + 1] \\subset [-3, 3]$であり、有界閉領域$[0, 1] \\times [-3, 3]$内の$\\xi$の零点総数は有限個（$N_0 < \\infty$）ゆえ高々$\\frac{N_0}{\\log 2}\\log(\\lvert u\\rvert + 2)$個である。よって絶対定数$A' := \\max\\bigl(A, \\frac{N_0}{\\log 2}\\bigr)$をとれば、すべての$u \\in \\mathbb{R}$に対して$[u, u + 1]$内の零点個数は高々$A'\\log(\\lvert u\\rvert + 2)$個である。各$k \\in \\mathbb{N}$に対し$k \\le \\lvert T_m - \\gamma\\rvert < k + 1$は2つの単位区間$[T_m + k, T_m + k + 1]$と$[T_m - k - 1, T_m - k]$に覆われるから、その中の零点個数は高々$2A'\\log(T_m + k + 3) \\ll \\log T_m + \\log(k + 1)$であり、

$$
\\begin{aligned}
\\sum_{\\lvert T_m - \\gamma\\rvert > 1} \\frac{3}{(T_m - \\gamma)^2}
&\\ll \\sum_{k = 1}^{\\infty} \\frac{\\log T_m + \\log(k + 1)}{k^2} \\\\
&\\ll \\log T_m.
\\end{aligned}
$$

すべて合算すれば$\\lvert\\zeta'(s)/\\zeta(s)\\rvert \\le C_1(\\log T_m)^2$が得られる。

**(2)** <!--ref:functional-equation#thm-14-1|第{n}章 定理 {n}.1-->[第14章 定理 14.1](./ch14-functional-equation-and-xi.md#thm-14-1)<!--/ref-->の関数等式$\\zeta(s) = 2^s \\pi^{s - 1}\\sin(\\frac{\\pi s}{2})\\Gamma(1 - s)\\zeta(1 - s)$を正則・非零な共通領域上で対数微分（<!--ref:complex-powers#sec-6-1|第{n}章 §{n}.1-->[第6章 §6.1](./ch06-holomorphic-and-complex-powers.md#sec-6-1)<!--/ref-->の<!--ref:complex-powers#def-6-2|定義 {n}.2-->[定義 6.2](./ch06-holomorphic-and-complex-powers.md#def-6-2)<!--/ref-->直後の積の微分法則と連鎖律により、両辺を微分して元の式で割る操作なので大域の対数を選ばない）すると、

$$
\\begin{aligned}
\\frac{\\zeta'(s)}{\\zeta(s)}
&= \\log(2\\pi) + \\frac{\\pi}{2}\\cot\\!\\left(\\frac{\\pi s}{2}\\right) \\\\
&\\quad - \\frac{\\Gamma'(1 - s)}{\\Gamma(1 - s)} - \\frac{\\zeta'(1 - s)}{\\zeta(1 - s)}
\\end{aligned}
$$

が成り立つ。$\\operatorname{Re}(s) \\le -1$では$\\operatorname{Re}(1 - s) \\ge 2$であるから、第4項は$\\lvert\\zeta'(1 - s)/\\zeta(1 - s)\\rvert \\le -\\frac{\\zeta'(2)}{\\zeta(2)} = O(1)$、第3項も$\\lvert\\arg(1 - s)\\rvert < \\frac{\\pi}{2}$ゆえ<!--ref:stirling-jensen#thm-15-1|第{n}章 定理 {n}.1-->[第15章 定理 15.1](./ch15-stirling-formula-and-jensen.md#thm-15-1)<!--/ref--> (3)より$O(\\log(\\lvert s\\rvert + 2))$となる。

残る$\\cot(\\frac{\\pi s}{2}) = i\\frac{e^{i\\pi s} + 1}{e^{i\\pi s} - 1}$について：まず垂直線$s = -(2K + 1) + it$では$e^{i\\pi s} = -e^{-\\pi t}$ゆえ$\\lvert\\cot(\\frac{\\pi s}{2})\\rvert = \\lvert\\tanh(\\frac{\\pi t}{2})\\rvert \\le 1$となる。また水平線$\\operatorname{Im}(s) = \\pm T_m$（$T_m \\ge 3$）では$\\lvert e^{i\\pi s}\\rvert = e^{\\mp \\pi T_m}$に対し$e^{\\pi T_m} \\ge e^{3\\pi} > 10^4$ゆえ$\\lvert\\cot(\\frac{\\pi s}{2})\\rvert \\le \\frac{e^{\\pi T_m} + 1}{e^{\\pi T_m} - 1} < 2$と一様に抑えられる。よって指定された両境界上で$\\lvert\\zeta'(s)/\\zeta(s)\\rvert \\le C_2\\log(\\lvert s\\rvert + 2)$が成立する。$\\blacksquare$

---

<a id="sec-25-2"></a>
## §25.2 乗法窓の平滑化明示公式と台の下端条件

::: prereq
### 留数定理 | <!--ref:residues#thm-9-3|第{n}章 §{n}.3 定理 {n}.3-->[第9章 §9.3 定理 9.3](./ch09-laurent-series-and-residues.md#thm-9-3)<!--/ref-->
長方形周回路の内部に含まれる孤立特異点（極）の留数和公式。
### $\\zeta(0)$と自明な零点・非対称形関数等式・$\\Gamma'/\\Gamma$の評価 | <!--ref:continuation#thm-13-2|第{n}章 §{n}.3 定理 {n}.2-->[第13章 §13.3 定理 13.2](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-2)<!--/ref-->・<!--ref:functional-equation#thm-14-1|第{n}章 §{n}.1 定理 {n}.1-->[第14章 §14.1 定理 14.1](./ch14-functional-equation-and-xi.md#thm-14-1)<!--/ref-->・<!--ref:stirling-jensen#thm-15-1|第{n}章 §{n}.2 定理 {n}.1-->[第15章 §15.2 定理 15.1](./ch15-stirling-formula-and-jensen.md#thm-15-1)<!--/ref-->
$\\zeta(0) = -\\frac{1}{2}$と自明な零点$s = -2k$の単純性、非対称形関数等式の対数微分と$\\Gamma'(s)/\\Gamma(s)$の対数評価。
### 非自明零点の閉じ込めと$\\sum\\lvert\\rho\\rvert^{-2} < \\infty$ | <!--ref:zeros#thm-17-1|第{n}章 §{n}.1 定理 {n}.1-->[第17章 §17.1 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref-->・<!--ref:zeros#thm-17-2|§{n}.2 定理 {n}.2-->[§17.2 定理 17.2](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref-->
閉帯$0 \\le \\beta \\le 1$と重複度込みの非自明零点和$\\sum_\\rho\\lvert\\rho\\rvert^{-2} < \\infty$の収束性。
### 平滑化素数冪和とメリン急減衰 | <!--ref:mollifiers-smoothed-primes#thm-23-2|第{n}章 §{n}.3 定理 {n}.2-->[第23章 §23.3 定理 23.2](./ch23-mollifiers-and-smoothed-prime-sums.md#thm-23-2)<!--/ref-->
コンパクト台滑らか窓$w \\in C_c^\\infty((0, \\infty))$の$\\widetilde{w}(\\sigma + it) \\ll (1 + \\lvert t\\rvert)^{-N}$急減衰と平滑化ペロン表示。
### 零点回避高さと矩形境界評価 | <!--ref:weil-explicit-formula#lem-25-1|§{n}.1 補題 {n}.1-->[§25.1 補題 25.1](#lem-25-1)<!--/ref-->
水平辺$t = \\pm T_m$および奇負整数直線$\\operatorname{Re}(s) = -(2K + 1)$上の$-\\zeta'(s)/\\zeta(s)$の上界。
:::

<!--ref:weil-explicit-formula#lem-25-1|§{n}.1 補題 {n}.1-->[§25.1 補題 25.1](#lem-25-1)<!--/ref-->によって、非自明零点を避ける水平高さ$T_m$と左半平面の奇負整数直線$\\operatorname{Re}(s) = -(2K + 1)$上の$-\\zeta'(s)/\\zeta(s)$の上界が手に入った。これで、$\\operatorname{Re}(s) = \\frac{3}{2}$上の平滑化ペロン積分を左へ動かし、$s = 1$の極と非自明零点$\\rho$の留数を一挙に拾い出す準備が整った。ここで問うべきは次の点である。左へ移した積分路はどこで止めるべきか、そしていつ左半平面の無限遠まで押し切って自明零点$s = -2k$の無限和へ展開しきれるのか。

小さな例で確かめてみよう。台が$[0.9, 1.1]$に含まれ$w \\ge 0,\\ w(1) = 1$を満たすバンプ窓$w \\in C_c^\\infty((0, \\infty))$を選ぶ。もし$x = 8$なら$n/8 \\in [0.9, 1.1]$に入る素数冪は$n = 8 = 2^3$だけゆえ左辺の素数冪和は$\\log 2$となり、台を含む区間$[a, b] = [0.9, 1.1]$の下端も$ax = 0.9 \\times 8 = 7.2 > 1$である。このため自明零点$s = -2k$における因子$(ax)^{-2k} = 7.2^{-2k}$は$k \\to \\infty$で急速に$0$へ潰れ、積分路を$\\operatorname{Re}(s) = -(2K + 1)$（$K \\to \\infty$）に沿って左半平面の無限遠へ押し出して自明零点の和$-\\sum_{k=1}^\\infty \\widetilde{w}(-2k)x^{-2k}$に展開しきることができる。ところが同じ窓のまま$x = 1$とすると、左辺は$0$になり、$ax = 0.9 < 1$となる結果$\\widetilde{w}(-2k) = \\int_{0.9}^{1.1} w(v)v^{-2k - 1}\\,dv$の積分範囲に$v < 1$（$v^{-2k}$が$k \\to \\infty$で増大する領域）が入り込む。したがって一般の$x > 0$に対して台の下端条件を置かず無条件に簡明な等式を得るには、まず直線$\\operatorname{Re}(s) = -\\frac{1}{2}$で積分路を止めるのが自然である。

**アンドレ・ヴェイユ**（André Weil）は有限体上の曲線のリーマン予想を証明したほか（[\`[Poo17]\`](../references/bibliography.md#bib-poo17) §7.5.1）、1952年には[\`[Wei1952]\`](../references/bibliography.md#bib-wei1952)で超関数と試験関数による明示公式の統一的枠組みを論じた。以下ではまず乗法窓$w \\in C_c^\\infty((0, \\infty))$に対するヴェイユ型平滑化明示公式を証明し（明示公式を確立しただけで$\\zeta(s)$のリーマン予想が直ちに従うわけではない点は引き続き留意しておこう）、続く<!--ref:weil-explicit-formula#sec-25-3|§{n}.3-->[§25.3](#sec-25-3)<!--/ref-->で反射窓を組み合わせて対称フーリエ形を導く。

<a id="thm-25-1"></a>
> **定理 25.1（乗法窓関数によるヴェイユ型平滑化明示公式）**
> 任意の滑らかな窓関数$w \\in C_c^\\infty((0, \\infty))$（台$\\operatorname{supp}(w) \\subset [a, b] \\subset (0, \\infty)$）と任意の実数$x > 0$に対して、非自明零点の和$\\sum_\\rho \\widetilde{w}(\\rho) x^\\rho$は絶対収束し、まず無条件に
>
> $$
> \\begin{aligned}
> \\sum_{n = 2}^{\\infty} \\Lambda(n)\\,w\\!\\left(\\frac{n}{x}\\right)
> &= \\widetilde{w}(1)\\,x - \\sum_{\\rho} \\widetilde{w}(\\rho)\\,x^\\rho \\\\
> &\\quad + \\frac{1}{2\\pi i}\\int_{(-1/2)} \\left(-\\frac{\\zeta'(s)}{\\zeta(s)}\\right)\\widetilde{w}(s)\\,x^s\\,ds
> \\end{aligned}
> $$
>
> が成り立つ。さらに十分条件$ax > 1$（すなわち台を含む区間$[a, b] \\subset (0, \\infty)$の下端$a$が$x^{-1}$を超えるスケール）のもとでは、自明零点の和$\\sum_{k=1}^\\infty \\widetilde{w}(-2k) x^{-2k}$も絶対収束して完全な展開式
>
> $$
> \\begin{aligned}
> \\sum_{n = 2}^{\\infty} \\Lambda(n)\\,w\\!\\left(\\frac{n}{x}\\right)
> &= \\widetilde{w}(1)\\,x - \\sum_{\\rho} \\widetilde{w}(\\rho)\\,x^\\rho \\\\
> &\\quad - \\sum_{k = 1}^{\\infty} \\widetilde{w}(-2k)\\,x^{-2k}
> \\end{aligned}
> $$
>
> が得られる（$\\zeta(0) = -\\frac{1}{2} \\ne 0$かつ$\\widetilde{w}(s)$は整関数であるため被積分関数は$s = 0$で正則であり、$s = 0$の留数は現れない。これは積分核に$\\frac{1}{s}$の極を持つ<!--ref:perron-distributions#thm-26-3|第{n}章 定理 {n}.3-->[第26章 定理 26.3](./ch26-perron-formula-and-horizontal-contours.md#thm-26-3)<!--/ref-->の打ち切り明示公式やその極限である<!--ch:explicit-formula-->[第27章](./ch27-explicit-formula-and-spectrum.md)<!--/ch-->の明示公式などで$-\\frac{\\zeta'(0)}{\\zeta(0)} = -\\log(2\\pi)$が現れる場合と明確に区別される）。

**証明.** $c := \\frac{3}{2}$と固定し、<!--ref:mollifiers-smoothed-primes#thm-23-2|第{n}章 定理 {n}.2-->[第23章 定理 23.2](./ch23-mollifiers-and-smoothed-prime-sums.md#thm-23-2)<!--/ref--> (3)より出発する：

$$
\\sum_{n = 2}^{\\infty} \\Lambda(n)\\,w\\!\\left(\\frac{n}{x}\\right)
= \\frac{1}{2\\pi i}\\int_{(3/2)} \\left(-\\frac{\\zeta'(s)}{\\zeta(s)}\\right)\\widetilde{w}(s)\\,x^s\\,ds.
$$

$\\operatorname{supp}(w) \\subset [a, b] \\subset (0, \\infty)$とおき、まず非自明零点和の収束性を確かめる。<!--ref:mollifiers-smoothed-primes#thm-23-2|第{n}章 定理 {n}.2-->[第23章 定理 23.2](./ch23-mollifiers-and-smoothed-prime-sums.md#thm-23-2)<!--/ref--> (1)（$N = 3$）より閉帯領域$-\\frac{1}{2} \\le \\operatorname{Re}(s) \\le \\frac{3}{2}$内で$\\lvert\\widetilde{w}(\\sigma + it)\\rvert \\le C_{w, 3}(1 + \\lvert t\\rvert)^{-3}$であり、<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (2)よりすべての非自明零点$\\rho = \\beta + i\\gamma$は$0 \\le \\beta \\le 1$を満たすため、$\\sum_\\rho \\lvert\\widetilde{w}(\\rho)x^\\rho\\rvert \\le \\max(1, x) \\sum_\\rho \\lvert\\widetilde{w}(\\rho)\\rvert \\ll_w \\max(1, x) \\sum_\\rho (1 + \\lvert\\gamma\\rvert)^{-3} < \\infty$（<!--ref:zeros#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref--> (1)による）。

他方、$s = -2k$での値には変数変換$v = xu$（$u = v/x,\\ du = dv/x$）を施した表示$\\widetilde{w}(s)x^s = \\int_{ax}^{bx} w(v/x) v^{s-1}\\,dv$が有効となる<!--mn:mn-25-1-->。もし$ax > 1$ならば、区間$[ax, bx]$上で$v \\ge ax > 1$ゆえ$\\lvert\\widetilde{w}(-2k) x^{-2k}\\rvert \\le (ax)^{-2k}\\int_a^b \\frac{\\lvert w(u)\\rvert}{u}\\,du$と幾何級数的に減衰し、$\\sum_{k=1}^\\infty \\lvert\\widetilde{w}(-2k) x^{-2k}\\rvert < \\infty$が保証される（なお$ax > 1$はあくまで十分条件である。実際、後述の2回の部分積分の評価は$ax = 1$でもそのまま成り立ち、$\\lvert\\widetilde{w}(-2k) x^{-2k}\\rvert \\ll_w k^{-2}$となって自明零点級数は絶対収束する。また$ax < 1$でも$w$の実際の台次第では収束し得るため、$ax \\le 1$だからといって発散するとは限らない。ただし一般の$x > 0$に対して簡明かつ無条件に成立させるには、左端を$\\operatorname{Re}(s) = -\\frac{1}{2}$に留めるのが自然である）。

::: margin mn-25-1 | 台の下端と自明零点和の収束域 | 変数変換$v = xu$（$u = v/x,\\ du = dv/x$）を施した表示
$\\widetilde{w}(-2k)x^{-2k} = \\int_{ax}^{bx} w(v/x)v^{-2k - 1}\\,dv$であるため、台を含む区間$[ax, bx]$が$1$より真に右（$ax > 1$）にあれば$v^{-2k}$は$(ax)^{-2k}$として幾何級数的に$0$へ潰れます。なお$ax = 1$でも部分積分2回で$O(k^{-2})$となり自明零点級数は収束し、$ax < 1$でも$w$の実際の台の取り方に依存するため一概に発散とは言えません。一方、積分路を直線$\\operatorname{Re}(s) = -\\frac{1}{2}$で止める第1式は、台の下端条件を一切置かず任意の$w \\in C_c^\\infty((0, \\infty))$とすべての$x > 0$に対して無条件に成り立ちます。
:::

まず固定した$m \\ge 3$に対して、右辺$\\frac{3}{2}$と左辺$-\\frac{1}{2}$、上下$\\pm iT_m$（<!--ref:weil-explicit-formula#lem-25-1|補題 {n}.1-->[補題 25.1](#lem-25-1)<!--/ref--> (1)の高さ$T_m$）からなる長方形の正の向きの境界$\\Gamma_m$を考える。被積分関数$F(s) := \\bigl(-\\frac{\\zeta'(s)}{\\zeta(s)}\\bigr)\\widetilde{w}(s)x^s$は$\\Gamma_m$上に特異点を持たず、内部の孤立特異点（極の候補）は次の点に限られる（$\\widetilde{w}(s)$がそこで$0$となる場合は単純極が相殺されて除去可能特異点となるが、以下の留数表示もそのまま$0$を与える）：
- $s = 1$：$\\zeta'(s)/\\zeta(s)$の主要部が$-\\frac{1}{s - 1}$ゆえ$-\\frac{\\zeta'(s)}{\\zeta(s)} = \\frac{1}{s - 1} + O(1)$、よって留数は$+\\widetilde{w}(1)x$。
- 非自明零点$\\rho = \\beta + i\\gamma$（$\\lvert\\gamma\\rvert < T_m$）：重複度$m_\\rho$に対し$-\\frac{\\zeta'(s)}{\\zeta(s)} = -\\frac{m_\\rho}{s - \\rho} + O(1)$ゆえ、重複度込みで書いた留数和は$-\\sum_{\\lvert\\gamma\\rvert < T_m} \\widetilde{w}(\\rho) x^\\rho$。

よって留数定理（<!--ref:residues#thm-9-3|第{n}章 定理 {n}.3-->[第9章 定理 9.3](./ch09-laurent-series-and-residues.md#thm-9-3)<!--/ref-->）より

$$
\\frac{1}{2\\pi i}\\int_{\\Gamma_m} F(s)\\,ds
= \\widetilde{w}(1)x - \\sum_{\\lvert\\gamma\\rvert < T_m} \\widetilde{w}(\\rho) x^\\rho.
$$

両垂直辺を下から上（$\\int_{(c)}$と同じ上向き）、水平辺を左から右の$I_m^\\pm := \\frac{1}{2\\pi i}\\int_{-1/2 \\pm iT_m}^{3/2 \\pm iT_m} F(s)\\,ds$にそろえると、正向き境界$\\Gamma_m$では左垂直辺が下向き、上水平辺が右から左向きゆえ、$\\frac{1}{2\\pi i}\\int_{\\Gamma_m} F(s)\\,ds$は上向き垂直積分の差（右$-$左）に$-I_m^+ + I_m^-$を加えたものになる。まず$I_m^\\pm$を評価する。<!--ref:weil-explicit-formula#lem-25-1|補題 {n}.1-->[補題 25.1](#lem-25-1)<!--/ref--> (1)と<!--ref:mollifiers-smoothed-primes#thm-23-2|第{n}章 定理 {n}.2-->[第23章 定理 23.2](./ch23-mollifiers-and-smoothed-prime-sums.md#thm-23-2)<!--/ref--> (1)（$N = 2$）より、水平辺長$2$上で$\\lvert F(\\sigma \\pm iT_m)\\rvert \\ll_w \\max(x^{-1/2}, x^{3/2}) (\\log T_m)^2 (1 + T_m)^{-2} \\xrightarrow{m \\to \\infty} 0$。また右垂直辺$\\sigma = \\frac{3}{2}$上では$\\lvert\\zeta'(\\frac{3}{2}+it)/\\zeta(\\frac{3}{2}+it)\\rvert = O(1)$、左垂直辺$s = -\\frac{1}{2} + it$（$t \\in \\mathbb{R}$）上でも<!--ref:weil-explicit-formula#lem-25-1|補題 {n}.1-->[補題 25.1](#lem-25-1)<!--/ref--> (2)の証明で導いた<!--ref:functional-equation#thm-14-1|第{n}章 定理 {n}.1-->[第14章 定理 14.1](./ch14-functional-equation-and-xi.md#thm-14-1)<!--/ref-->の関数等式の対数微分を用いると、$\\operatorname{Re}(1 - s) = \\frac{3}{2}$より$\\lvert\\zeta'(1 - s)/\\zeta(1 - s)\\rvert \\le -\\frac{\\zeta'(3/2)}{\\zeta(3/2)} = O(1)$、<!--ref:stirling-jensen#thm-15-1|第{n}章 定理 {n}.1-->[第15章 定理 15.1](./ch15-stirling-formula-and-jensen.md#thm-15-1)<!--/ref--> (3)より$\\lvert\\Gamma'(1 - s)/\\Gamma(1 - s)\\rvert \\ll \\log(\\lvert t\\rvert + 2)$、さらに$e^{i\\pi s} = e^{-i\\pi/2}e^{-\\pi t} = -i e^{-\\pi t}$より$\\bigl\\lvert\\cot\\bigl(\\frac{\\pi s}{2}\\bigr)\\bigr\\rvert = \\bigl\\lvert\\frac{1 - ie^{-\\pi t}}{-1 - ie^{-\\pi t}}\\bigr\\rvert = 1$と一様有界であるため、すべての$t \\in \\mathbb{R}$で$\\bigl\\lvert\\zeta'(-\\frac{1}{2} + it)/\\zeta(-\\frac{1}{2} + it)\\bigr\\rvert \\ll \\log(\\lvert t\\rvert + 2)$が成り立つ。これと$\\lvert\\widetilde{w}(\\sigma + it)\\rvert \\ll_w (1 + \\lvert t\\rvert)^{-3}$により両垂直辺上の$F$は絶対可積分であり、$m \\to \\infty$で$\\frac{1}{2\\pi i}\\int_{\\Gamma_m} F(s)\\,ds$は右$-$左の差$\\frac{1}{2\\pi i}\\int_{(3/2)} F(s)\\,ds - \\frac{1}{2\\pi i}\\int_{(-1/2)} F(s)\\,ds$へ収束する。左垂直辺の項を移項すれば、すべての$x > 0$で

$$
\\begin{aligned}
\\sum_{n = 2}^{\\infty} \\Lambda(n)\\,w\\!\\left(\\frac{n}{x}\\right)
&= \\widetilde{w}(1)x - \\sum_{\\rho} \\widetilde{w}(\\rho)x^\\rho \\\\
&\\quad + \\frac{1}{2\\pi i}\\int_{(-1/2)} \\left(-\\frac{\\zeta'(s)}{\\zeta(s)}\\right)\\widetilde{w}(s)x^s\\,ds
\\end{aligned}
$$

が成立する。

さらに$ax > 1$のときは、左辺を$\\sigma = -(2K + 1)$（$K \\in \\mathbb{N}$）まで押し出すことができる：帯領域$-(2K + 1) \\le \\operatorname{Re}(s) \\le -\\frac{1}{2}$では、任意の$v \\in [ax, bx]$で$v \\ge ax > 1$かつ$\\lvert s\\rvert^2 = \\sigma^2 + t^2 \\ge \\frac{1}{4}(1 + t^2)$であるから、<!--ref:mollifiers-smoothed-primes#thm-23-2|第{n}章 定理 {n}.2-->[第23章 定理 23.2](./ch23-mollifiers-and-smoothed-prime-sums.md#thm-23-2)<!--/ref--> (1)の2回の部分積分と$v = xu$の置換により

$$
\\begin{aligned}
\\bigl\\lvert \\widetilde{w}(\\sigma + it) x^{\\sigma + it}\\bigr\\rvert
&= \\left\\lvert \\frac{1}{s^2}\\int_{ax}^{bx} (\\theta_u^2 w)\\!\\left(\\frac{v}{x}\\right) v^{\\sigma + it - 1}\\,dv \\right\\rvert \\\\
&\\le \\frac{C_w\\,(ax)^{\\sigma}}{1 + t^2}
\\end{aligned}
$$

が得られる（ただし$C_w := 4\\int_a^b \\lvert(\\theta_u^2 w)(u)\\rvert u^{-1}\\,du$）。いま$K \\in \\mathbb{N}$を固定し、右辺$-\\frac{1}{2}$、左辺$-(2K + 1)$、上下$\\pm iT_m$からなる長方形の正向き境界（上と同じく両垂直辺を下から上にそろえれば右$-$左に、上辺は右から左・下辺は左から右の水平2辺を加えた形）に留数定理を適用する。上下の水平線分$[-(2K + 1), -\\frac{1}{2}] \\pm iT_m$は$[-(2K + 1), -1] \\pm iT_m$と$[-1, -\\frac{1}{2}] \\pm iT_m$に分けて絶対値を評価する：前者では<!--ref:weil-explicit-formula#lem-25-1|補題 {n}.1-->[補題 25.1](#lem-25-1)<!--/ref--> (2)より$\\lvert\\zeta'(s)/\\zeta(s)\\rvert \\le C_2\\log(2K + T_m + 3)$、後者では<!--ref:weil-explicit-formula#lem-25-1|補題 {n}.1-->[補題 25.1](#lem-25-1)<!--/ref--> (1)より$\\lvert\\zeta'(s)/\\zeta(s)\\rvert \\le C_1(\\log T_m)^2$が成り立ち、さらに$(ax)^\\sigma \\le (ax)^{-1/2}$と$(1 + T_m^2)^{-1}$ゆえ、固定した$K$に対し水平辺積分はいずれも$m \\to \\infty$で$0$に消える。一方、<!--ref:continuation#thm-13-2|第{n}章 定理 {n}.2-->[第13章 定理 13.2](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-2)<!--/ref-->より$\\zeta(0) = -\\frac{1}{2} \\ne 0$かつ$\\widetilde{w}(s)$は整関数ゆえ$F(s)$は$s = 0$で正則であり、<!--ref:functional-equation#thm-14-1|第{n}章 定理 {n}.1-->[第14章 定理 14.1](./ch14-functional-equation-and-xi.md#thm-14-1)<!--/ref--> (2)より長方形内部$-(2K + 1) < \\operatorname{Re}(s) < -\\frac{1}{2}$に新たに拾われる極の候補は自明零点$s = -2k$（$1 \\le k \\le K$、留数$-\\widetilde{w}(-2k)x^{-2k}$、ただし$\\widetilde{w}(-2k) = 0$なら相殺されて$0$）のみである。したがってまず$K$を固定して$m \\to \\infty$をとり、上向き垂直積分の差$\\frac{1}{2\\pi i}\\int_{(-1/2)} F(s)\\,ds - \\frac{1}{2\\pi i}\\int_{(-(2K + 1))} F(s)\\,ds$から左垂直辺の項を移項すると、

$$
\\begin{aligned}
\\frac{1}{2\\pi i}\\int_{(-1/2)} F(s)\\,ds
&= -\\sum_{k = 1}^{K} \\widetilde{w}(-2k)\\,x^{-2k} \\\\
&\\quad + \\frac{1}{2\\pi i}\\int_{(-(2K + 1))} F(s)\\,ds
\\end{aligned}
$$

を得る。最後に$K \\to \\infty$をとる。垂直線$s = -(2K + 1) + it$上では$\\lvert s\\rvert + 2 \\le (2K + 3)(1 + \\lvert t\\rvert)$より$\\log(\\lvert s\\rvert + 2) \\le \\log(2K + 3) + \\log(1 + \\lvert t\\rvert)$ゆえ、<!--ref:weil-explicit-formula#lem-25-1|補題 {n}.1-->[補題 25.1](#lem-25-1)<!--/ref--> (2)より左垂直辺の積分は

$$
\\begin{aligned}
\\left\\lvert\\frac{1}{2\\pi i}\\int_{(-(2K + 1))} F(s)\\,ds\\right\\rvert
&\\le \\frac{C_2 C_w}{2\\pi}(ax)^{-(2K + 1)} \\int_{-\\infty}^{\\infty} \\frac{\\log(2K + 3) + \\log(1 + \\lvert t\\rvert)}{1 + t^2}\\,dt \\\\
&\\ll_w (ax)^{-(2K + 1)} \\log(2K + 3) \\xrightarrow{K \\to \\infty} 0
\\end{aligned}
$$

となるため、$ax > 1$のもとで完全な展開式が証明される。$\\blacksquare$

証明を終えたところで、節頭のバンプ窓$w \\in C_c^\\infty((0, \\infty))$（$w \\ge 0,\\ \\operatorname{supp}(w) \\subset [0.9, 1.1],\\ w(1) = 1$）へ戻って2つの場合を検算しよう。$x = 8$では$[a, b] = [0.9, 1.1]$の下端について$ax = 7.2 > 1$ゆえ<!--ref:weil-explicit-formula#thm-25-1|定理 {n}.1-->[定理 25.1](#thm-25-1)<!--/ref-->の第2式がそのまま使え、

$$
\\log 2
= 8\\widetilde{w}(1) - \\sum_{\\rho} \\widetilde{w}(\\rho)\\,8^\\rho - \\sum_{k = 1}^{\\infty} \\widetilde{w}(-2k)\\,8^{-2k}
$$

となる（自明零点項の係数には$(ax)^{-2k} = 7.2^{-2k}$の減衰が効き、$k = 1$の時点で既に$7.2^{-2} = \\frac{1}{51.84} < 0.02$である）。これに対して$x = 1$では、連続性と$w(1) = 1,\\ w \\ge 0$よりある$\\delta \\in (0, 0.1)$が存在して区間$[1 - \\delta, 1]$上で$w(v) \\ge \\frac{1}{2}$となるため、

$$
\\begin{aligned}
\\widetilde{w}(-2k)
&\\ge \\int_{1 - \\delta}^{1 - \\delta/2} \\frac{1}{2}v^{-2k - 1}\\,dv \\\\
&\\ge \\frac{\\delta}{4}\\left(1 - \\frac{\\delta}{2}\\right)^{-2k - 1}
\\xrightarrow{k \\to \\infty} +\\infty
\\end{aligned}
$$

と実際に発散し、第2式は使えない（単に$ax < 1$というだけでは実際の台が$(1, \\infty)$内に偏っていれば収束する余地もあるが、この例のように$w \\ge 0$かつある$v < 1$で$w(v) > 0$となる設定では発散が生じる）。それでも第1式は無条件に

$$
0
= \\widetilde{w}(1) - \\sum_{\\rho} \\widetilde{w}(\\rho) + \\frac{1}{2\\pi i}\\int_{(-1/2)} \\left(-\\frac{\\zeta'(s)}{\\zeta(s)}\\right)\\widetilde{w}(s)\\,ds
$$

として厳密に成り立つ。ただし右辺の残余積分にはまだ$-\\zeta'(s)/\\zeta(s)$が残っているため、次節<!--ref:weil-explicit-formula#sec-25-3|§{n}.3-->[§25.3](#sec-25-3)<!--/ref-->では反射窓を組み合わせて台の下端条件なしにゼータ因子を消し去ろう。

---

<a id="sec-25-3"></a>
## §25.3 反射窓の結合と対称フーリエ形（ヴェイユの明示公式）

::: prereq
### 留数定理とガンマ関数の極・共役対称性 | <!--ref:residues#thm-9-3|第{n}章 §{n}.3 定理 {n}.3-->[第9章 §9.3 定理 9.3](./ch09-laurent-series-and-residues.md#thm-9-3)<!--/ref-->・<!--ref:gamma-function#thm-12-1|第{n}章 §{n}.1 定理 {n}.1-->[第12章 §12.1 定理 12.1](./ch12-gamma-function-and-reflection.md#thm-12-1)<!--/ref-->・<!--ref:gamma-function#thm-12-2|§{n}.2 定理 {n}.2-->[§12.2 定理 12.2](./ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref-->
長方形周回路の留数定理、ならびに$\\Gamma(z)$の非正整数における単純極（$z = 0$での留数$1$）、無零点性、および$\\Gamma(\\bar{z}) = \\overline{\\Gamma(z)}$。
### 完備化ゼータの対称形関数等式と$\\Gamma'/\\Gamma$の評価 | <!--ref:functional-equation#thm-14-2|第{n}章 §{n}.2 定理 {n}.2-->[第14章 §14.2 定理 14.2](./ch14-functional-equation-and-xi.md#thm-14-2)<!--/ref-->・<!--ref:stirling-jensen#thm-15-1|第{n}章 §{n}.2 定理 {n}.1-->[第15章 §15.2 定理 15.1](./ch15-stirling-formula-and-jensen.md#thm-15-1)<!--/ref-->
対称形関数等式$\\xi(w) = \\xi(1 - w)$および垂直線・水平線上の$\\Gamma'(z)/\\Gamma(z)$の対数評価。
### 広義積分の項別交換・メリン反転と平滑化素数冪和 | <!--ref:improper-integrals-fubini#cor-18-1|第{n}章 §{n}.3 系 {n}.1-->[第18章 §18.3 系 18.1](./ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->・<!--ref:mellin#thm-22-1|第{n}章 §{n}.2 定理 {n}.1-->[第22章 §22.2 定理 22.1](./ch22-mellin-transform-and-smoothing.md#thm-22-1)<!--/ref-->・<!--ref:mollifiers-smoothed-primes#thm-23-2|第{n}章 §{n}.3 定理 {n}.2-->[第23章 §23.3 定理 23.2](./ch23-mollifiers-and-smoothed-prime-sums.md#thm-23-2)<!--/ref-->
級数と広義積分の交換、メリン反転公式、および$C_c^\\infty((0, \\infty))$窓の急減衰と平滑化ペロン表示。
### 試験関数空間$\\mathcal{D}(\\mathbb{R})$ | <!--ref:distributions-weil#def-24-1|第{n}章 §{n}.1 定義 {n}.1-->[第24章 §24.1 定義 24.1](./ch24-distributions-and-weil-explicit-formula.md#def-24-1)<!--/ref-->
コンパクト台$C^\\infty$級試験関数空間$\\mathcal{D}(\\mathbb{R}) = C_c^\\infty(\\mathbb{R})$。
### 乗法窓関数による平滑化明示公式 | <!--ref:weil-explicit-formula#thm-25-1|§{n}.2 定理 {n}.1-->[§25.2 定理 25.1](#thm-25-1)<!--/ref-->
$x = 1$における無条件形（$\\operatorname{Re}(s) = -\\frac{1}{2}$上の残余積分表示）および$ax > 1$での自明零点展開。
:::

前節の<!--ref:weil-explicit-formula#thm-25-1|定理 {n}.1-->[定理 25.1](#thm-25-1)<!--/ref-->により、任意の$w \\in C_c^\\infty((0, \\infty))$に対して$x = 1$における無条件等式——主項$\\widetilde{w}(1)$、非自明零点和$-\\sum_\\rho \\widetilde{w}(\\rho)$、および直線$\\operatorname{Re}(s) = -\\frac{1}{2}$上の残余積分——が手に入った。しかし対数座標$u = \\log y \\in \\mathbb{R}$上で一般の試験関数$h \\in \\mathcal{D}(\\mathbb{R})$をとると、$h$の台が原点$u = 0$（すなわち$y = 1$）の左側$u < 0$に掛かれば十分条件$ax > 1$に頼れず、一般には自明零点級数へ展開できない（前節の$x = 1$の例のように$h \\ge 0$がある$u < 0$で正となれば発散する）ため、残余積分に$-\\zeta'(s)/\\zeta(s)$が残ってしまう。

この壁を越える一手は、対数軸の順方向の窓$w_+(y) := y^{-1/2}h(\\log y)$を$x = 1$で<!--ref:weil-explicit-formula#thm-25-1|定理 {n}.1-->[定理 25.1](#thm-25-1)<!--/ref-->の無条件形へ入れて残る$\\frac{1}{2\\pi i}\\int_{(-1/2)}(-\\zeta'(s)/\\zeta(s))\\Phi(s)\\,ds$を、変数変換$s = 1 - w$で右側の直線$\\operatorname{Re}(w) = \\frac{3}{2}$上の$-\\frac{\\zeta'(1 - w)}{\\zeta(1 - w)}\\Phi(1 - w)$へ移し、そこへ対数軸を反転した反射窓$w_-(y) := y^{-1/2}h(-\\log y)$（メリン像$\\Phi(1 - w)$）の$\\operatorname{Re}(w) = \\frac{3}{2}$上のペロン積分を重ね合わせることである。すると対称形関数等式$\\xi(w) = \\xi(1 - w)$によってゼータ対数微分の和がそっくり消え去り、$\\Gamma$因子だけが残るため、<!--ref:weil-explicit-formula#lem-25-1|§{n}.1 補題 {n}.1-->[§25.1 補題 25.1](#lem-25-1)<!--/ref-->の零点回避列$T_m$を再び用いることなく、$\\Gamma(\\frac{1 - w}{2})$の$w = 1$の極だけを拾って$\\operatorname{Re}(w) = \\frac{3}{2}$から臨界線$\\operatorname{Re}(w) = \\frac{1}{2}$へ積分路を移すことができる！ あとはこの設計通りに**ヴェイユの明示公式**の対称フーリエ形を確立しよう。

<a id="thm-25-2"></a>
> **定理 25.2（対称フーリエ形：ヴェイユの明示公式）**
> 任意の試験関数$h \\in \\mathcal{D}(\\mathbb{R}) = C_c^\\infty(\\mathbb{R})$に対し、すべての$s \\in \\mathbb{C}$でその双対変換（対数メリン変換）を
>
> $$
> \\Phi(s) := \\int_{-\\infty}^{\\infty} h(u)\\,e^{(s - 1/2)u}\\,du
> $$
>
> と定める（すなわち$s = \\frac{1}{2} + it$上では$\\Phi(\\frac{1}{2} + it) = \\widehat{h}(-\\frac{t}{2\\pi})$となる）。このとき非自明零点の和$\\sum_\\rho \\Phi(\\rho)$は絶対収束し、右辺の積分も絶対収束して、
>
> $$
> \\begin{aligned}
> \\sum_{n = 2}^{\\infty} \\frac{\\Lambda(n)}{\\sqrt{n}}\\Bigl(h(\\log n) + h(-\\log n)\\Bigr)
> &= \\Phi(1) + \\Phi(0) - \\sum_{\\rho} \\Phi(\\rho) \\\\
> &\\quad + \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} \\Phi\\!\\left(\\frac{1}{2} - it\\right)\\left(\\operatorname{Re}\\frac{\\Gamma'}{\\Gamma}\\!\\left(\\frac{1}{4} + \\frac{it}{2}\\right) - \\log\\pi\\right)dt
> \\end{aligned}
> $$
>
> が成り立つ。

**証明.** 試験関数$h \\in \\mathcal{D}(\\mathbb{R})$に対し$w_+(y) := y^{-1/2}h(\\log y)$および$w_-(y) := y^{-1/2}h(-\\log y)$（$y > 0$）とおくと、$w_\\pm \\in C_c^\\infty((0, \\infty))$であり、変数変換$y = e^u$（または$y = e^{-u}$）より

$$
\\begin{aligned}
\\widetilde{w_+}(s) &= \\int_{-\\infty}^{\\infty} h(u)\\,e^{(s - 1/2)u}\\,du = \\Phi(s), \\\\
\\widetilde{w_-}(s) &= \\int_{-\\infty}^{\\infty} h(u)\\,e^{(1/2 - s)u}\\,du = \\Phi(1 - s)
\\end{aligned}
$$

となる。$x = 1$で<!--ref:weil-explicit-formula#thm-25-1|定理 {n}.1-->[定理 25.1](#thm-25-1)<!--/ref-->の無条件形（第1式）を$w_+$へ適用すると、$\\sum_\\rho \\Phi(\\rho) = \\sum_\\rho \\widetilde{w_+}(\\rho)$の絶対収束とともに

$$
\\begin{aligned}
\\sum_{n = 2}^{\\infty} \\frac{\\Lambda(n)}{\\sqrt{n}}\\,h(\\log n)
&= \\Phi(1) - \\sum_{\\rho} \\Phi(\\rho) \\\\
&\\quad + \\frac{1}{2\\pi i}\\int_{(-1/2)} \\left(-\\frac{\\zeta'(s)}{\\zeta(s)}\\right)\\Phi(s)\\,ds
\\end{aligned}
$$

が得られる。また$w_-$には出発点（<!--ref:mollifiers-smoothed-primes#thm-23-2|第{n}章 定理 {n}.2-->[第23章 定理 23.2](./ch23-mollifiers-and-smoothed-prime-sums.md#thm-23-2)<!--/ref--> (3)）そのものを$c = \\frac{3}{2},\\ x = 1$で適用すると、

$$
\\sum_{n = 2}^{\\infty} \\frac{\\Lambda(n)}{\\sqrt{n}}\\,h(-\\log n)
= \\frac{1}{2\\pi i}\\int_{(3/2)} \\left(-\\frac{\\zeta'(w)}{\\zeta(w)}\\right)\\Phi(1 - w)\\,dw.
$$

ここで第1式の$\\int_{(-1/2)}$において$s = 1 - w$（すなわち$w = 1 - s$）と変数変換する。$s = -\\frac{1}{2} + it$のとき$w = \\frac{3}{2} - it$であり、虚部$u = -t$で下から上（$u \\colon -\\infty \\to +\\infty$）へ積分し直すと向きが反転して元の向きと一致し、

$$
\\begin{aligned}
&\\frac{1}{2\\pi i}\\int_{(-1/2)} \\left(-\\frac{\\zeta'(s)}{\\zeta(s)}\\right)\\Phi(s)\\,ds \\\\
&\\quad = \\frac{1}{2\\pi i}\\int_{(3/2)} \\left(-\\frac{\\zeta'(1 - w)}{\\zeta(1 - w)}\\right)\\Phi(1 - w)\\,dw
\\end{aligned}
$$

となる！ すると2つの$\\int_{(3/2)}$の被積分関数はどちらも$\\Phi(1 - w)$を共通因子に持つため、素直に足し合わせることができる：

$$
\\left(-\\frac{\\zeta'(1 - w)}{\\zeta(1 - w)}\\right) + \\left(-\\frac{\\zeta'(w)}{\\zeta(w)}\\right).
$$

**関数等式によるゼータ因子の消去**

ここまでで補助窓$w_\\pm$の役割は終わり、左辺の対称素数冪和は、確定済みの$\\Phi(1) - \\sum_\\rho \\Phi(\\rho)$と、直線$\\operatorname{Re}(w) = \\frac{3}{2}$上で上式の和に$\\Phi(1 - w)$を掛けて積分する1本の項とに集約された。残る課題はこの結合積分から$\\Phi(0)$と臨界線上のガンマ積分項を取り出すことである。そのためにまず<!--ref:functional-equation#thm-14-2|第{n}章 定理 {n}.2-->[第14章 定理 14.2](./ch14-functional-equation-and-xi.md#thm-14-2)<!--/ref-->の対称形関数等式$\\xi(w) = \\xi(1 - w)$（ただし$\\xi(w) = \\frac{1}{2}w(w - 1)\\pi^{-w/2}\\Gamma(\\frac{w}{2})\\zeta(w)$）を対数微分して上式の和を書き換えよう。$\\xi'(w)/\\xi(w) + \\xi'(1 - w)/\\xi(1 - w) = 0$であり、かつ$\\frac{1}{w} + \\frac{1}{w - 1} + \\frac{1}{1 - w} + \\frac{1}{-w} = 0$とちょうど打ち消し合うため、各対数微分が定義されるすべての点$w$（$w$および$1 - w$が$0, 1$でも$\\Gamma(\\frac{\\cdot}{2})$の極でも$\\zeta$の零点でもない点、とくに直線$\\operatorname{Re}(w) = \\frac{3}{2}$上の全点）で

$$
\\begin{aligned}
-\\frac{\\zeta'(1 - w)}{\\zeta(1 - w)} - \\frac{\\zeta'(w)}{\\zeta(w)}
&= \\frac{1}{2}\\frac{\\Gamma'\\!\\left(\\frac{w}{2}\\right)}{\\Gamma\\!\\left(\\frac{w}{2}\\right)} \\\\
&\\quad + \\frac{1}{2}\\frac{\\Gamma'\\!\\left(\\frac{1 - w}{2}\\right)}{\\Gamma\\!\\left(\\frac{1 - w}{2}\\right)} - \\log\\pi
\\end{aligned}
$$

という驚くほど簡潔な恒等式が成り立つ（$\\operatorname{Re}(w) = \\frac{3}{2}$上で被積分関数をこの右辺へ置き換えれば、以後は非自明零点でも正則な右辺の有理型延長で議論できる）！

**臨界線への経路移動と$\\Phi(0)$・ガンマ積分項の抽出**

これで被積分関数から$\\zeta$が消え、残余項はガンマ対数微分の和に$\\Phi(1 - w)$を掛けた$\\operatorname{Re}(w) = \\frac{3}{2}$上の線積分に帰着された。あとはこの積分路を臨界線$\\operatorname{Re}(w) = \\frac{1}{2}$へ左へ移し、未回収であった主項$\\Phi(0)$と臨界線上の実部積分およびその絶対収束を取り出せば証明が完結する。<!--ref:gamma-function#thm-12-1|第{n}章 定理 {n}.1-->[第12章 定理 12.1](./ch12-gamma-function-and-reflection.md#thm-12-1)<!--/ref--> (1)および<!--ref:gamma-function#thm-12-2|定理 {n}.2-->[定理 12.2](./ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref-->より$\\Gamma(z)$は非零かつ極が$\\mathbb{Z}_{\\le 0}$の単純極に限られるため、帯領域$\\frac{1}{2} \\le \\operatorname{Re}(w) \\le \\frac{3}{2}$内にある被積分関数の極の候補は$\\Gamma(\\frac{1 - w}{2})$の$\\frac{1 - w}{2} = 0 \\iff w = 1$のみである！ $w \\to 1$で$\\frac{1}{2}\\frac{\\Gamma'(\\frac{1 - w}{2})}{\\Gamma(\\frac{1 - w}{2})} = \\frac{1}{w - 1} + O(1)$ゆえ、この点における留数は$+\\Phi(1 - 1) = +\\Phi(0)$である（$\\Phi(0) = 0$なら相殺されて$0$）。さらに上下の水平辺$[\\frac{1}{2}, \\frac{3}{2}] \\pm iT$上では<!--ref:stirling-jensen#thm-15-1|第{n}章 定理 {n}.1-->[第15章 定理 15.1](./ch15-stirling-formula-and-jensen.md#thm-15-1)<!--/ref--> (3)より$\\frac{\\Gamma'}{\\Gamma} \\ll \\log T$かつ<!--ref:mollifiers-smoothed-primes#thm-23-2|第{n}章 定理 {n}.2-->[第23章 定理 23.2](./ch23-mollifiers-and-smoothed-prime-sums.md#thm-23-2)<!--/ref--> (1)より$\\Phi(1 - w) = \\widetilde{w_-}(w) \\ll_h (1 + T)^{-2}$ゆえ$T \\to \\infty$で$0$に消えるため、長方形周回路の留数定理（<!--ref:residues#thm-9-3|第{n}章 定理 {n}.3-->[第9章 定理 9.3](./ch09-laurent-series-and-residues.md#thm-9-3)<!--/ref-->）によって$\\operatorname{Re}(w) = \\frac{1}{2}$へ移せる。

したがって$\\operatorname{Re}(w) = \\frac{1}{2}$上で$w = \\frac{1}{2} + it$（$dw = i\\,dt$）とおけば、$\\Gamma(\\bar{z}) = \\overline{\\Gamma(z)}$（<!--ref:gamma-function#thm-12-1|第{n}章 定理 {n}.1-->[第12章 定理 12.1](./ch12-gamma-function-and-reflection.md#thm-12-1)<!--/ref--> (3)）より$\\frac{\\Gamma'}{\\Gamma}(\\frac{1}{4} - \\frac{it}{2}) = \\overline{\\frac{\\Gamma'}{\\Gamma}(\\frac{1}{4} + \\frac{it}{2})}$であるから、

$$
\\begin{aligned}
&\\frac{1}{2}\\frac{\\Gamma'\\!\\left(\\frac{1}{4} + \\frac{it}{2}\\right)}{\\Gamma\\!\\left(\\frac{1}{4} + \\frac{it}{2}\\right)}
+ \\frac{1}{2}\\frac{\\Gamma'\\!\\left(\\frac{1}{4} - \\frac{it}{2}\\right)}{\\Gamma\\!\\left(\\frac{1}{4} - \\frac{it}{2}\\right)} - \\log\\pi \\\\
&\\quad = \\operatorname{Re}\\frac{\\Gamma'}{\\Gamma}\\!\\left(\\frac{1}{4} + \\frac{it}{2}\\right) - \\log\\pi
\\end{aligned}
$$

となり、求めるヴェイユの明示公式（$\\Phi(1)$、$\\Phi(0)$、$-\\sum_\\rho \\Phi(\\rho)$、およびガンマ積分項）が一点の曇りもなく導かれた！ なお、このガンマ積分項の被積分関数は有界区間（頭部）では連続ゆえ有界であり、尾部（$\\lvert t\\rvert \\to \\infty$）でも$\\Phi\\!\\left(\\frac{1}{2} - it\\right) \\ll_h (1 + \\lvert t\\rvert)^{-2}$と$\\frac{\\Gamma'}{\\Gamma}\\!\\left(\\frac{1}{4} + \\frac{it}{2}\\right) \\ll \\log(\\lvert t\\rvert + 2)$（<!--ref:stirling-jensen#thm-15-1|第{n}章 定理 {n}.1-->[第15章 定理 15.1](./ch15-stirling-formula-and-jensen.md#thm-15-1)<!--/ref--> (3)）により積分可能であるため、右辺の積分も絶対収束する。$\\blacksquare$

いま証明した2つの公式の働きを、再び小さな具体例$h \\in \\mathcal{D}(\\mathbb{R})$に当てはめて確かめよう。
1. **正の側に局在した小窓**
   $\\operatorname{supp}(h) \\subset [\\log 8 - 0.1,\\, \\log 8 + 0.1] \\subset (0, \\infty)$かつ$h(\\log 8) = 1$とする。すべての$n \\ge 2$で$-\\log n < 0$は台の外にあるため<!--ref:weil-explicit-formula#thm-25-2|定理 {n}.2-->[定理 25.2](#thm-25-2)<!--/ref-->の左辺では$h(-\\log n) = 0$が落ち、$n = 8 = 2^3$の単一項$\\frac{\\log 2}{2\\sqrt{2}}$だけが残る。一方、$w_+(y) = y^{-1/2}h(\\log y)$の台は区間$[a, b] = [8 e^{-0.1}, 8 e^{0.1}]$に含まれ、下端$a = e^{\\log 8 - 0.1} = 8 e^{-0.1} > 1$は$x = 1$でも<!--ref:weil-explicit-formula#thm-25-1|定理 {n}.1-->[定理 25.1](#thm-25-1)<!--/ref-->の十分条件$ax > 1$を満たしているため、<!--ref:weil-explicit-formula#thm-25-2|定理 {n}.2-->[定理 25.2](#thm-25-2)<!--/ref-->の$\\Phi(0)$とガンマ積分項の和がちょうど<!--ref:weil-explicit-formula#thm-25-1|定理 {n}.1-->[定理 25.1](#thm-25-1)<!--/ref-->の自明零点和$-\\sum_{k=1}^\\infty \\Phi(-2k)$と一致している。
2. **原点近傍だけの小窓**
   $\\operatorname{supp}(h) \\subset [-0.15, 0.15]$（ただし$h \\ge 0,\\ \\int h = 1$）とすると、最小の素数対数$\\log 2 \\approx 0.693$より内側にあるためすべての$n \\ge 2$で$h(\\pm\\log n) = 0$となり、<!--ref:weil-explicit-formula#thm-25-2|定理 {n}.2-->[定理 25.2](#thm-25-2)<!--/ref-->の左辺は厳密に$0$になる。一方、右辺の主項は$e^{u/2} + e^{-u/2} \\ge 2$より$\\Phi(1) + \\Phi(0) \\ge 2$と確実に正であり（ガンマ項単独が常に非零とは断定しない）、主項とガンマ項の和に非自明零点の和$-\\sum_\\rho \\Phi(\\rho)$が加わって右辺全体が正確に打ち消し合い$0$を返す。このように素数冪の対数$\\pm\\log n$が台に入らない試験関数であっても零点和に制約が掛かる様子を、続く<!--ref:weil-explicit-formula#fig-25-01|対話型図解 {n}.1-->[対話型図解 25.1](#fig-25-01)<!--/ref-->（たとえば$u_0 = 0,\\ w = 0.15$付近；なお図解のバンプ窓$\\beta(u/0.15)$は単位積分に正規化していないが、窓の定数倍では両辺とも同じ倍率になる）で直接観察できる。

なお、<!--ref:weil-explicit-formula#fig-25-01|対話型図解 {n}.1-->[対話型図解 25.1](#fig-25-01)<!--/ref-->ではコンパクト台バンプ窓に加えてガウス窓$h(u) = e^{-(u - u_0)^2/w^2}$も比較できる。ガウス窓は台が有界でないため$h \\notin \\mathcal{D}(\\mathbb{R})$であり<!--ref:weil-explicit-formula#thm-25-2|定理 {n}.2-->[定理 25.2](#thm-25-2)<!--/ref-->をそのままの形では使えないが、平方完成によって任意の有界閉帯領域$c_1 \\le \\sigma \\le c_2$上で$\\Phi(\\sigma + it) \\ll_{w, u_0, c_1, c_2} e^{-w^2 t^2 / 4}$と急減衰し、空間側でも$u \\to \\pm\\infty$の$e^{\\pm u/2}$を抑え込むため、$\\operatorname{Re}(s) = \\frac{3}{2}$上のメリン反転（<!--ref:mellin#thm-22-1|第{n}章 定理 {n}.1-->[第22章 定理 22.1](./ch22-mellin-transform-and-smoothing.md#thm-22-1)<!--/ref--> (2)）と項別交換（<!--ref:improper-integrals-fubini#cor-18-1|第{n}章 系 {n}.1-->[第18章 系 18.1](./ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->）によって同一のヴェイユ明示公式が成立する（証明は<!--ex:weil-explicit-formula#exr-25-1|問題 {n}.1-->[問題 25.1](../exercises/ex25.md#exr-25-1)<!--/ex-->で行う）。

::: tip ここを覚えておこう（後の章への伏線：ヴェイユの正値性判定法）
<!--ref:weil-explicit-formula#thm-25-2|定理 {n}.2-->[定理 25.2](#thm-25-2)<!--/ref-->はなぜ**一般化リーマン予想（GRH）と現代数論**で特別な地位を占めるのでしょうか？ 関数$g \\in \\mathcal{D}(\\mathbb{R})$に対して畳み込み$h(u) := (g \\star \\widetilde{g})(u) = \\int_{-\\infty}^\\infty g(v)\\overline{g(v - u)}\\,dv$を入れると（<!--ex:weil-explicit-formula#exr-25-2|問題 {n}.2-->[問題 25.2](../exercises/ex25.md#exr-25-2)<!--/ex-->）、臨界線$s = \\frac{1}{2} + it$上では$\\Phi(\\frac{1}{2} + it) = \\lvert\\widehat{g}(-\\frac{t}{2\\pi})\\rvert^2 \\ge 0$と**非負**になります！ 本章では<!--ex:weil-explicit-formula#exr-25-2|問題 {n}.2-->[問題 25.2](../exercises/ex25.md#exr-25-2)<!--/ex-->で順方向（「リーマン予想$\\implies$すべての$g \\in \\mathcal{D}(\\mathbb{R})$から作る$h = g \\star \\widetilde{g}$に対して零点和$\\sum_\\rho \\Phi(\\rho)$が非負」）のみを証明し、逆向きはここでは証明しませんが、逆向きも含めた同値性（ヴェイユの正値性判定法）については、ヴェイユの1952年論文（[\`[Wei1952]\`](../references/bibliography.md#bib-wei1952)）の結果をこの節の正規化に翻訳した紹介にとどめます。後の第VIII部（<!--ch:smoothed-reduction-->[第43章](./ch43-landau-theorem-and-smoothed-reduction.md)<!--/ch-->）や第IX部（<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->）では本章までの平滑化とメリン解析の視点を前提に別の実重みによる片側帰着を整え、さらに第X部〜第XV部（<!--ch:number-fields..grh-rh-completion-->[第52章](./ch52-number-fields-and-inert-primes.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->）では数体と二つの保型形式を経由して連鎖テータリフトによるアプローチへと進んでいきます（原版経路との比較は第XVI部の<!--ch:original-main-inequality-cells..long-window-comparison-->[第82章](./ch82-original-main-inequality-and-cell-expansion.md)〜[第83章](./ch83-long-window-comparison.md)<!--/ch-->で扱います）。
:::

<a id="fig-25-01"></a>
::: figure fig-25-01 対話型図解 25.1：ヴェイユ型平滑化明示公式の両辺数値一致とスペクトル収束
1. ガウス窓$h(u) = e^{-a(u - u_0)^2}$（幅パラメータ$w$に統一して$a = 1/w^2$、左辺の無限素数冪和を$n \\le \\lfloor e^{\\lvert u_0\\rvert + 6w}\\rfloor$で有限打切り）またはコンパクト台$C_c^\\infty$バンプ窓$h(u) = \\beta((u - u_0)/w)$（左辺が有限素数冪和）の中心位置$u_0 = \\log x$と窓幅$w$を動かし、右辺で上半平面の最初の$K$個の非自明零点$\\frac{1}{2} + i\\gamma_k$と各々の共役$\\frac{1}{2} - i\\gamma_k$からなる$K$対（$0 \\le K \\le 100$、計$2K$個）の和をとったとき、両辺の値がどのように近づくかを確認しよう。
2. 零点対の個数$K$（プリセット$0, 5, 20, 50, 100$を含む）や窓幅$w$を変え、さらに各項の内訳棒グラフ比較や生の階段$\\psi_0(x) - x$の打切り誤差との対比表示（$u_0 > 0$）を切り替えて観察しよう。有限個の零点対では打切り誤差と浮動小数点丸め誤差が残るため両辺が厳密に一致するわけではなく、誤差は個々の$K$で単調に減るとも限らない。また窓幅$w$を小さくすると周波数側の減衰が遅くなるため常に少ない$K$で高速に収束するとは言えないが、適切な幅の滑らかな窓では高周波成分が急減衰し、<!--ch:perron-distributions-->[第26章](./ch26-perron-formula-and-horizontal-contours.md)<!--/ch-->の生の階段$\\psi_0(x)$のギブズ振動と対照的な収束挙動を観察できる（数値計算は直感的確認であり、証明の代わりにはならない）。
:::

以上によって、第IV部（<!--ch:improper-integrals-fubini..weil-explicit-formula-->[第18章](./ch18-improper-integrals-and-fubini.md)〜[第25章](./ch25-weil-smoothed-explicit-formula.md)<!--/ch-->）の目標——滑らかな試験関数のもとで絶対収束を保ったまま素数冪の和とゼータ零点の和を等号で結ぶこと——が完結した（なお、コンパクト台ではないが$\\Gamma(s)$の指数減衰を持つ指数窓$e^{-n/x}$に対する経路移動と無零点性$\\beta < 1$の自己完結な証明は<!--ex:weil-explicit-formula#exr-25-3|問題 {n}.3-->[問題 25.3](../exercises/ex25.md#exr-25-3)<!--/ex-->で独立に確認する）。

しかし、いよいよ第V部（<!--ch:perron-distributions..zero-free-classical-wall-->[第26章](./ch26-perron-formula-and-horizontal-contours.md)〜[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->）で滑らかな窓を外し、生の素数階段$\\psi_0(x)$や素数定理そのものを取り戻そうとすると、新たな難関が現れる。窓を指示関数$\\mathbf{1}_{(0, 1]}$に戻すとメリン核が急減衰の$\\widetilde{w}(s)$から$1/s$へ戻り、無限鉛直積分の絶対収束が失われるのである。有限高さ$T$で打ち切った長方形の上で、どうやって水平辺を定量的に抑えて$\\psi_0(x)$の打ち切り明示公式（<!--ch:perron-distributions-->[第26章](./ch26-perron-formula-and-horizontal-contours.md)<!--/ch-->）を導き、さらに$T \\to \\infty$の極限をとった明示公式（<!--ch:explicit-formula-->[第27章](./ch27-explicit-formula-and-spectrum.md)<!--/ch-->）へ到達するか——それが次章からの主題となる。

---

<a id="sec-25-4"></a>
## §25.4 演習問題

---

<a id="col-25-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――ローラン・シュワルツの超関数とアンドレ・ヴェイユの1952年論文
#### 1. 「ディラックのデルタ関数」に厳密な市民権を与えた超関数論

物理学者**ポール・ディラック**（Paul Dirac）は1920年代の量子力学の計算で「原点で無限大、それ以外で$0$、全積分で$1$」のように振る舞う$\\delta(x)$を形式的に用いていたが、それは通常の点ごとの関数としては厳密に定義できない対象であった。階段関数の微分やデルタ分布を厳密に扱うための汎関数的な枠組みは、1930年代の**セルゲイ・ソボレフ**（Sergei Sobolev）らの先行研究によって切り拓かれ、フランスの数学者**ローラン・シュワルツ**（Laurent Schwartz）によって**試験関数との双対（連続線形汎関数）**を基礎とする体系的な超関数論へとまとめ上げられた。

シュワルツは1945年以降に超関数論に関する発表を重ね、1950年にはこの分野の業績によりフィールズ賞を受賞した。また1950–1951年には、その理論を集成した大著『超関数の理論』（*Théorie des distributions*、[\`[Sch50]\`](../references/bibliography.md#bib-sch50)）を刊行した。

#### 2. ヴェイユの1952年論文と数論の「統一場理論」

シュワルツの理論が数学界に広まった直後の1952年、**アンドレ・ヴェイユ**（André Weil）は論文 *Sur les « formules explicites » de la théorie des nombres premiers*（[\`[Wei1952]\`](../references/bibliography.md#bib-wei1952)）を発表した。原著は、個別のディリクレ指標やデデキント・ゼータ関数を超えてより一般の$L$関数を扱い、明示公式を超関数と試験関数の視点から統一的に捉え直したものである。本章で扱った形は、その枠組みを有理数体上のリーマン・ゼータ関数$\\zeta(s)$に特殊化した現代的な定式化であり、具体的な変数設定や証明手順自体は本章の記述による整理である。

このような視点に立つと、素数冪の和（有限素点$p$）とガンマ因子$\\Gamma'/\\Gamma$の積分（無限素点$\\infty$）が対等な足し算の相棒として並び、さらに本章の記号で畳み込み試験関数$h = g \\star \\widetilde{g}$に対する超関数汎関数の正値性がリーマン予想と同値になるという見通しが得られる（本章では<!--ex:weil-explicit-formula#exr-25-2|問題 {n}.2-->[問題 25.2](../exercises/ex25.md#exr-25-2)<!--/ex-->で順方向のみを示し、逆向きも含めた同値性はヴェイユの1952年論文[\`[Wei1952]\`](../references/bibliography.md#bib-wei1952)の結果を本章の正規化に翻訳した紹介にとどめる；現代的解説として[\`[IK04]\`](../references/bibliography.md#bib-ik04), [\`[MV06]\`](../references/bibliography.md#bib-mv06)も参照）。
:::
`,Ee=`# 第<!--chnum:weil-explicit-formula-->25<!--/chnum-->章 演習問題

<a id="exr-25-1"></a>
### 問題 25.1（証明・応用｜★★☆）
対称フーリエ形のヴェイユ明示公式（<!--ref:weil-explicit-formula#thm-25-2|第{n}章 定理 {n}.2-->[第25章 定理 25.2](../chapters/ch25-weil-smoothed-explicit-formula.md#thm-25-2)<!--/ref-->）の試験関数を、コンパクト台空間$\\mathcal{D}(\\mathbb{R})$からより広いガウス型急減衰関数へと拡張しよう。

$a > 0$と中心シフト$u_0 \\in \\mathbb{R}$を固定し、ガウス関数（$u \\in \\mathbb{R}$）

$$
h(u) := e^{-a(u - u_0)^2}
$$

および$\\Phi(s) := \\int_{-\\infty}^\\infty h(u)e^{(s - 1/2)u}\\,du$を定める。

1. $\\Phi(s)$は$\\mathbb{C}$全体の整関数であり、平方完成によって陽に

   $$
   \\Phi(s)
   = \\sqrt{\\frac{\\pi}{a}}\\,\\exp\\!\\left(\\left(s - \\frac{1}{2}\\right) u_0 + \\frac{(s - 1/2)^2}{4a}\\right)
   $$

   と表されることを、実軸上での<!--ref:improper-schwartz#lem-19-1|第{n}章 補題 {n}.1-->[第19章 補題 19.1](../chapters/ch19-improper-integrals-and-schwartz-space.md#lem-19-1)<!--/ref-->と一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）を用いて証明せよ。
2. 任意の有界閉帯領域$c_1 \\le \\operatorname{Re}(s) \\le c_2$上で、$\\Phi(\\sigma + it)$が$\\lvert t\\rvert \\to \\infty$のとき$e^{-t^2 / (4a)}$の速さで**ガウス急減衰**することを確かめ、<!--ref:weil-explicit-formula#thm-25-1|第{n}章 定理 {n}.1-->[第25章 定理 25.1](../chapters/ch25-weil-smoothed-explicit-formula.md#thm-25-1)<!--/ref-->の無条件形（$w_+$に対する$\\operatorname{Re}(s) = \\frac{3}{2} \\to -\\frac{1}{2}$の移動）および<!--ref:weil-explicit-formula#thm-25-2|定理 {n}.2-->[定理 25.2](../chapters/ch25-weil-smoothed-explicit-formula.md#thm-25-2)<!--/ref-->（$w_-$との結合と$\\operatorname{Re}(w) = \\frac{3}{2} \\to \\frac{1}{2}$への移動）と同じ手順により、この$h$に対してもヴェイユ明示公式の等式がそのまま成立することを証明せよ。

::: details ヒント
1. まず実数$s = \\sigma \\in \\mathbb{R}$に対して$u = u_0 + v$とおくと、$\\int_{-\\infty}^\\infty e^{-av^2 + (\\sigma - 1/2)v}\\,dv = e^{(\\sigma - 1/2)^2 / (4a)} \\int_{-\\infty}^\\infty e^{-a(v - (\\sigma - 1/2)/(2a))^2}\\,dv$となり、ガウス積分$\\sqrt{\\pi/a}$が求まる！ その後<!--ref:identity-continuation#thm-8-4|第{n}章 定理 {n}.4-->[第8章 定理 8.4](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->（正則性）と一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）で複素平面全体へ一発で延長できる。
2. $(s - \\frac{1}{2})^2 = (\\sigma - \\frac{1}{2})^2 - t^2 + 2it(\\sigma - \\frac{1}{2})$の実部は$(\\sigma - \\frac{1}{2})^2 - t^2$ゆえ、$\\lvert\\Phi(\\sigma + it)\\rvert$は$c_1 \\le \\sigma \\le c_2$で一様に$O_{a, u_0, c_1, c_2}(e^{-t^2/(4a)})$となり、<!--ref:weil-explicit-formula#thm-25-1|定理 {n}.1-->[定理 25.1](../chapters/ch25-weil-smoothed-explicit-formula.md#thm-25-1)<!--/ref-->・<!--ref:weil-explicit-formula#thm-25-2|定理 {n}.2-->[定理 25.2](../chapters/ch25-weil-smoothed-explicit-formula.md#thm-25-2)<!--/ref-->に必要な急減衰条件と$c = \\frac{3}{2}$での項別交換（$\\sum_{n=2}^\\infty \\frac{\\Lambda(n)}{n^{3/2}} < \\infty$と$\\Phi(\\frac{3}{2} + it),\\ \\Phi(-\\frac{1}{2} - it)$の絶対可積分性）がすべて成り立つ！
:::

::: details 解答
1. 任意の閉帯領域$c_1 \\le \\operatorname{Re}(s) \\le c_2$上で$\\lvert h(u) e^{(s - 1/2)u}\\rvert \\le e^{-a(u - u_0)^2 + M\\lvert u\\rvert}$（$M := \\max(\\lvert c_1 - \\frac{1}{2}\\rvert, \\lvert c_2 - \\frac{1}{2}\\rvert)$）であり、$\\int_{-\\infty}^\\infty e^{-a(u - u_0)^2 + M\\lvert u\\rvert}\\,du < \\infty$ゆえ、<!--ref:identity-continuation#thm-8-4|第{n}章 定理 {n}.4-->[第8章 定理 8.4](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->より$\\Phi(s)$は$\\mathbb{C}$全体で正則（整関数）である。

   実数$s = \\sigma \\in \\mathbb{R}$を固定し、$u = u_0 + v$と置換したうえで指数部分を平方完成すると、

   $$
   \\begin{aligned}
   \\Phi(\\sigma)
   &= e^{(\\sigma - 1/2)u_0} \\int_{-\\infty}^{\\infty} e^{-a v^2 + (\\sigma - 1/2)v}\\,dv \\\\
   &= \\exp\\!\\left(\\left(\\sigma - \\frac{1}{2}\\right)u_0 + \\frac{(\\sigma - 1/2)^2}{4a}\\right) \\\\
   &\\quad \\times \\int_{-\\infty}^{\\infty} \\exp\\!\\left(-a\\left(v - \\frac{\\sigma - 1/2}{2a}\\right)^2\\right)dv.
   \\end{aligned}
   $$

   ここで$y := \\sqrt{\\frac{a}{\\pi}}\\bigl(v - \\frac{\\sigma - 1/2}{2a}\\bigr)$とおけば$dv = \\sqrt{\\frac{\\pi}{a}}\\,dy$であり、<!--ref:improper-schwartz#lem-19-1|第{n}章 補題 {n}.1-->[第19章 補題 19.1](../chapters/ch19-improper-integrals-and-schwartz-space.md#lem-19-1)<!--/ref-->より$\\int_{-\\infty}^\\infty e^{-\\pi y^2}\\,dy = 1$ゆえ、すべての実数$s = \\sigma \\in \\mathbb{R}$で目標の閉形式が成り立つ。右辺も整関数であり、実軸$\\mathbb{R}$上で一致するため、一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）によりすべての$s \\in \\mathbb{C}$で成り立つ。

2. $s = \\sigma + it$（$c_1 \\le \\sigma \\le c_2$）に対して(1)の絶対値をとると、$\\operatorname{Re}\\bigl((s - \\frac{1}{2})^2\\bigr) = (\\sigma - \\frac{1}{2})^2 - t^2$であるから、定数$M_{a, u_0, c_1, c_2} > 0$が存在して

   $$
   \\begin{aligned}
   \\lvert\\Phi(\\sigma + it)\\rvert
   &= \\sqrt{\\frac{\\pi}{a}}\\exp\\!\\left(\\left(\\sigma - \\frac{1}{2}\\right)u_0 + \\frac{(\\sigma - 1/2)^2}{4a}\\right) \\\\
   &\\quad \\times e^{-t^2 / (4a)} \\\\
   &\\le M_{a, u_0, c_1, c_2}\\,e^{-t^2 / (4a)}
   \\end{aligned}
   $$

   と急減衰する。いま$w_\\pm(y) := y^{-1/2}h(\\pm\\log y)$（$y > 0$）とおくと、$\\widetilde{w_+}(s) = \\Phi(s)$および$\\widetilde{w_-}(s) = \\Phi(1 - s)$である。直線$\\operatorname{Re}(s) = \\frac{3}{2}$上では、$G_{3/2}(u) = e^{u - a(\\pm u - u_0)^2}$は$\\mathbb{R}$上で連続有界かつ可積分であり、さらにメリン像は$w_+$で$\\widetilde{w_+}(\\frac{3}{2} + it) = \\Phi(\\frac{3}{2} + it)$、$w_-$で$\\widetilde{w_-}(\\frac{3}{2} + it) = \\Phi(-\\frac{1}{2} - it)$となるため、上のガウス減衰評価から$\\int_{-\\infty}^\\infty \\lvert\\widetilde{w_\\pm}(\\frac{3}{2} + it)\\rvert\\,dt < \\infty$が成り立つ。よって<!--ref:mellin#thm-22-1|第{n}章 定理 {n}.1-->[第22章 定理 22.1](../chapters/ch22-mellin-transform-and-smoothing.md#thm-22-1)<!--/ref--> (2)（メリン反転公式）により各$n \\ge 2$で$w_\\pm(n) = \\frac{1}{2\\pi}\\int_{-\\infty}^\\infty \\widetilde{w_\\pm}(\\frac{3}{2} + it)n^{-3/2 - it}\\,dt$が成り立つ。

   ここで連続関数列$u_n(t) := \\frac{1}{2\\pi}\\Lambda(n)\\widetilde{w_\\pm}(\\frac{3}{2} + it)n^{-3/2 - it}$（$n \\ge 2$）を考えると、$\\sum_{n=2}^\\infty \\frac{\\Lambda(n)}{n^{3/2}} < \\infty$より絶対積分の総和が

   $$
   \\begin{aligned}
   \\sum_{n = 2}^{\\infty} \\int_{-\\infty}^{\\infty} \\lvert u_n(t)\\rvert\\,dt
   &= \\left(\\sum_{n = 2}^{\\infty} \\frac{\\Lambda(n)}{n^{3/2}}\\right) \\\\
   &\\quad \\times \\left(\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} \\left\\lvert\\widetilde{w_\\pm}\\!\\left(\\frac{3}{2} + it\\right)\\right\\rvert dt\\right) \\\\
   &< \\infty
   \\end{aligned}
   $$

   と有限であり、さらに$\\sup_{t \\in \\mathbb{R}}\\lvert u_n(t)\\rvert \\le \\frac{1}{2\\pi}\\bigl(\\sup_{\\tau \\in \\mathbb{R}}\\lvert\\widetilde{w_\\pm}(\\frac{3}{2} + i\\tau)\\rvert\\bigr)\\frac{\\Lambda(n)}{n^{3/2}}$より級数$\\sum_{n=2}^\\infty u_n(t)$は$\\mathbb{R}$全体で（したがって任意の有界閉区間上で局所一様に）連続関数$\\frac{1}{2\\pi}\\bigl(-\\frac{\\zeta'(3/2 + it)}{\\zeta(3/2 + it)}\\bigr)\\widetilde{w_\\pm}(\\frac{3}{2} + it)$へ一様収束する。よって<!--ref:improper-integrals-fubini#cor-18-1|第{n}章 系 {n}.1-->[第18章 系 18.1](../chapters/ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->を適用すれば、

   $$
   \\begin{aligned}
   \\sum_{n = 2}^{\\infty} \\frac{\\Lambda(n)}{\\sqrt{n}}\\,h(\\log n)
   &= \\frac{1}{2\\pi i}\\int_{(3/2)} \\left(-\\frac{\\zeta'(s)}{\\zeta(s)}\\right)\\Phi(s)\\,ds, \\\\
   \\sum_{n = 2}^{\\infty} \\frac{\\Lambda(n)}{\\sqrt{n}}\\,h(-\\log n)
   &= \\frac{1}{2\\pi i}\\int_{(3/2)} \\left(-\\frac{\\zeta'(s)}{\\zeta(s)}\\right)\\Phi(1 - s)\\,ds
   \\end{aligned}
   $$

   が出発式として得られる。後は$w_+$に対する$\\operatorname{Re}(s) = \\frac{3}{2} \\to -\\frac{1}{2}$の経路移動（<!--ref:weil-explicit-formula#thm-25-1|第{n}章 定理 {n}.1-->[第25章 定理 25.1](../chapters/ch25-weil-smoothed-explicit-formula.md#thm-25-1)<!--/ref-->の無条件形の証明）と、$w_-$との結合および$\\operatorname{Re}(w) = \\frac{3}{2} \\to \\frac{1}{2}$への経路移動（<!--ref:weil-explicit-formula#thm-25-2|定理 {n}.2-->[定理 25.2](../chapters/ch25-weil-smoothed-explicit-formula.md#thm-25-2)<!--/ref-->の証明）において$\\widetilde{w}(\\sigma + it) \\ll (1 + \\lvert t\\rvert)^{-3}$や$\\Phi(1 - w) \\ll (1 + T)^{-2}$を用いた箇所をすべてガウス減衰$O(e^{-t^2/(4a)})$に置き換えるだけで、水平路積分（$T_m \\to \\infty$および$T \\to \\infty$）の消滅、非自明零点の和$\\sum_\\rho \\lvert\\Phi(\\rho)\\rvert < \\infty$、およびガンマ項の絶対収束がすべて成立し、同一のヴェイユ明示公式が得られる。$\\blacksquare$
:::

---

<a id="exr-25-2"></a>
### 問題 25.2（証明｜★★★）
ヴェイユの正値性判定法の基礎となる畳み込み試験関数を構成する。任意の$g \\in \\mathcal{D}(\\mathbb{R}) = C_c^\\infty(\\mathbb{R})$に対し、共役反転$\\widetilde{g}(v) := \\overline{g(-v)}$との畳み込み（$u \\in \\mathbb{R}$）

$$
h(u) := (g \\star \\widetilde{g})(u) = \\int_{-\\infty}^{\\infty} g(v)\\,\\overline{g(v - u)}\\,dv
$$

を考える（<!--ref:weil-explicit-formula#thm-25-2|第{n}章 定理 {n}.2-->[第25章 定理 25.2](../chapters/ch25-weil-smoothed-explicit-formula.md#thm-25-2)<!--/ref-->の記号$\\Phi(s) := \\int_{-\\infty}^\\infty h(u)e^{(s - 1/2)u}\\,du$を用いる）。

1. $h \\in \\mathcal{D}(\\mathbb{R})$かつ$h(-u) = \\overline{h(u)}$であることを示せ。
2. 任意の$s \\in \\mathbb{C}$に対して$\\Phi(s)$が$\\Phi_g(s) := \\int_{-\\infty}^\\infty g(v)e^{(s - 1/2)v}\\,dv$を用いて

   $$
   \\Phi(s) = \\Phi_g(s)\\,\\overline{\\Phi_g(1 - \\bar{s})}
   $$

   と分解されることを証明せよ。とくに臨界線$s = \\frac{1}{2} + it$（$t \\in \\mathbb{R}$）上では

   $$
   \\Phi\\!\\left(\\frac{1}{2} + it\\right) = \\left\\lvert \\Phi_g\\!\\left(\\frac{1}{2} + it\\right)\\right\\rvert^2 \\ge 0
   $$

   となることを確かめよ。
3. リーマン予想（すべての非自明零点$\\rho$が$\\operatorname{Re}(\\rho) = \\frac{1}{2}$を満たす）を仮定するとき、この型の任意の$h = g \\star \\widetilde{g}$に対して$\\sum_\\rho \\Phi(\\rho) \\ge 0$が成り立ち、したがってヴェイユ明示公式の左辺の素数和と右辺のガンマ項との間に次の不等式

   $$
   \\begin{aligned}
   &\\Phi(1) + \\Phi(0) - \\sum_{n = 2}^{\\infty} \\frac{\\Lambda(n)}{\\sqrt{n}}\\Bigl(h(\\log n) + h(-\\log n)\\Bigr) \\\\
   &\\quad + \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} \\left\\lvert\\widehat{g}\\!\\left(-\\frac{t}{2\\pi}\\right)\\right\\rvert^2 \\left(\\operatorname{Re}\\frac{\\Gamma'}{\\Gamma}\\!\\left(\\frac{1}{4} + \\frac{it}{2}\\right) - \\log\\pi\\right)dt
   \\ge 0
   \\end{aligned}
   $$

   が従うことを証明せよ。

::: details ヒント
1. $\\operatorname{supp}(g) \\subset [-R, R]$なら$\\lvert u\\rvert > 2R$で$v$と$v - u$は同時に$[-R, R]$に入れず$h(u) = 0$。また$h^{(k)}(u) = (-1)^k \\int_{-\\infty}^\\infty g(v)\\overline{g^{(k)}(v - u)}\\,dv$より$h \\in C_c^\\infty(\\mathbb{R})$。
2. $\\Phi(s) = \\int_{-\\infty}^\\infty\\int_{-\\infty}^\\infty g(v)\\overline{g(v - u)}e^{(s - 1/2)u}\\,dv\\,du$で$w = v - u$（よって$u = v - w$）とおき、$e^{(s - 1/2)(v - w)} = e^{(s - 1/2)v}\\overline{e^{(1/2 - \\bar{s})w}}$と分けると、$1 - \\bar{s} - \\frac{1}{2} = \\frac{1}{2} - \\bar{s}$ゆえ積$\\Phi_g(s)\\overline{\\Phi_g(1 - \\bar{s})}$にぴったり分解する！
3. $s = \\frac{1}{2} + i\\gamma$のとき$1 - \\bar{s} = 1 - (\\frac{1}{2} - i\\gamma) = \\frac{1}{2} + i\\gamma = s$となるため、$\\Phi(\\rho) = \\lvert\\Phi_g(\\rho)\\rvert^2 \\ge 0$である！
:::

::: details 解答
1. $\\operatorname{supp}(g) \\subset [-R, R]$とすると、$\\lvert u\\rvert > 2R$のとき任意の$v \\in [-R, R]$で$\\lvert v - u\\rvert \\ge \\lvert u\\rvert - R > R$ゆえ$g(v - u) = 0$となり、したがって$h(u) = 0$（$\\operatorname{supp}(h) \\subset [-2R, 2R]$）。さらに$g \\in C^\\infty$で台が有界ゆえ<!--ref:mollifiers-smoothed-primes#thm-23-1|第{n}章 定理 {n}.1-->[第23章 定理 23.1](../chapters/ch23-mollifiers-and-smoothed-prime-sums.md#thm-23-1)<!--/ref--> (1)と同様の一様評価により$u$微分の記号下移動が何度でも許されて$h \\in C_c^\\infty(\\mathbb{R}) = \\mathcal{D}(\\mathbb{R})$となる。また$w = v + u$（$v = w - u,\\ dv = dw$）とおけば

   $$
   \\begin{aligned}
   h(-u)
   &= \\int_{-\\infty}^{\\infty} g(v)\\,\\overline{g(v + u)}\\,dv \\\\
   &= \\int_{-\\infty}^{\\infty} g(w - u)\\,\\overline{g(w)}\\,dw \\\\
   &= \\overline{\\int_{-\\infty}^{\\infty} g(w)\\,\\overline{g(w - u)}\\,dw} \\\\
   &= \\overline{h(u)}.
   \\end{aligned}
   $$

2. $\\Phi(s)$の積分に$h(u) = \\int_{-R}^R g(v)\\overline{g(v - u)}\\,dv$を代入すると、変数$(u, v)$の被積分関数はコンパクト領域$[-2R, 2R] \\times [-R, R]$外で$0$となる連続関数である。よって有界閉長方形上の反復積分順序交換（<!--ref:improper-integrals-fubini#lem-18-1|第{n}章 補題 {n}.1-->[第18章 補題 18.1](../chapters/ch18-improper-integrals-and-fubini.md#lem-18-1)<!--/ref-->）と変数変換$w = v - u$（$u = v - w$）を適用すると、$\\overline{(1 - \\bar{s}) - \\frac{1}{2}} = \\frac{1}{2} - s$に注意して

   $$
   \\begin{aligned}
   \\Phi(s)
   &= \\int_{-\\infty}^{\\infty} g(v) \\left(\\int_{-\\infty}^{\\infty} \\overline{g(w)}\\,e^{(s - 1/2)(v - w)}\\,dw\\right)dv \\\\
   &= \\left(\\int_{-\\infty}^{\\infty} g(v)\\,e^{(s - 1/2)v}\\,dv\\right) \\\\
   &\\quad \\times \\overline{\\left(\\int_{-\\infty}^{\\infty} g(w)\\,e^{((1 - \\bar{s}) - 1/2)w}\\,dw\\right)} \\\\
   &= \\Phi_g(s)\\,\\overline{\\Phi_g(1 - \\bar{s})}.
   \\end{aligned}
   $$

   とくに$s = \\frac{1}{2} + it$（$t \\in \\mathbb{R}$）では$1 - \\bar{s} = 1 - (\\frac{1}{2} - it) = \\frac{1}{2} + it = s$となるため、

   $$
   \\begin{aligned}
   \\Phi\\!\\left(\\frac{1}{2} + it\\right)
   &= \\left\\lvert\\Phi_g\\!\\left(\\frac{1}{2} + it\\right)\\right\\rvert^2 \\\\
   &= \\left\\lvert\\widehat{g}\\!\\left(-\\frac{t}{2\\pi}\\right)\\right\\rvert^2 \\\\
   &\\ge 0
   \\end{aligned}
   $$

   が得られる。

3. リーマン予想のもとではすべての非自明零点が$\\rho = \\frac{1}{2} + i\\gamma$（$\\gamma \\in \\mathbb{R}$）と書けるため、(2)より各項が$\\Phi(\\rho) = \\lvert\\Phi_g(\\rho)\\rvert^2 \\ge 0$となり、したがって無限和も$\\sum_\\rho \\Phi(\\rho) \\ge 0$である。これを<!--ref:weil-explicit-formula#thm-25-2|第{n}章 定理 {n}.2-->[第25章 定理 25.2](../chapters/ch25-weil-smoothed-explicit-formula.md#thm-25-2)<!--/ref-->へ代入して$\\sum_\\rho \\Phi(\\rho)$を左辺へ移し、かつ$\\Phi(\\frac{1}{2} - it) = \\lvert\\widehat{g}(\\frac{t}{2\\pi})\\rvert^2$に対して$t \\mapsto -t$（ガンマ積分因子$\\operatorname{Re}\\frac{\\Gamma'}{\\Gamma}(\\frac{1}{4} + \\frac{it}{2})$は$t$の偶関数）を用いれば、求める非負不等式が直ちに従う（なお逆に任意の$g \\in \\mathcal{D}(\\mathbb{R})$でこの非負性が成り立てばリーマン予想が導かれることがヴェイユの1952年論文で示されているが、ここでは紹介にとどめる）。$\\blacksquare$
:::

---

<a id="exr-25-3"></a>
### 問題 25.3（発展・証明｜★★★）
本問は後続の本論（<!--ch:perron-distributions..zero-free-classical-wall-->[第26章](../chapters/ch26-perron-formula-and-horizontal-contours.md)〜[第31章](../chapters/ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->以降）が依存しない、**本論の進級条件ではない発展問題**である。小問1・2だけで<!--ch:weil-explicit-formula-->[第25章](../chapters/ch25-weil-smoothed-explicit-formula.md)<!--/ch-->の経路移動の検算は完結しており、小問3は<!--ref:pnt#sec-30-1|第{n}章 §{n}.1-->[第30章 §30.1](../chapters/ch30-pnt-and-classical-wall.md#sec-30-1)<!--/ref-->〜<!--ref:pnt#sec-30-2|§{n}.2-->[§30.2](../chapters/ch30-pnt-and-classical-wall.md#sec-30-2)<!--/ref-->の先取りにあたるため<!--ch:pnt-->[第30章](../chapters/ch30-pnt-and-classical-wall.md)<!--/ch-->の読了後に回してもよい。

<!--ex:mellin#exr-22-1|第{n}章 問題 {n}.1-->[第22章 問題 22.1](./ex22.md#exr-22-1)<!--/ex--> (2) で導いた指数減衰窓$w_0(y) = e^{-y}$（$k = 0$）に対する絶対収束積分表示

$$
\\sum_{n = 2}^{\\infty} \\Lambda(n) e^{-n / x}
= \\frac{1}{2\\pi i}\\int_{(c)} \\left(-\\frac{\\zeta'(s)}{\\zeta(s)}\\right)\\Gamma(s)\\,x^s\\,ds
\\qquad (c > 1,\\ x > 0)
$$

から出発する（$e^{-y}$はコンパクト台を持たないため<!--ref:weil-explicit-formula#thm-25-1|第{n}章 定理 {n}.1-->[第25章 定理 25.1](../chapters/ch25-weil-smoothed-explicit-formula.md#thm-25-1)<!--/ref-->の直接の適用対象ではないが、$\\Gamma(s)$の指数減衰によって同じ経路移動が実行できる）。固定した$c > 1$と任意の$x > 0$に対し、次の3段階を順に示せ。

1. **帯領域での一様スターリング評価と$\\sum_\\rho \\Gamma(\\rho)x^\\rho$の絶対収束**
   複素スターリングの公式（<!--ref:stirling-jensen#thm-15-1|第{n}章 定理 {n}.1-->[第15章 定理 15.1](../chapters/ch15-stirling-formula-and-jensen.md#thm-15-1)<!--/ref-->）を用いて、帯領域$-\\frac{1}{2} \\le \\sigma \\le c,\\ \\lvert t\\rvert \\ge 1$上で一様に$\\lvert\\Gamma(\\sigma + it)\\rvert \\ll_c \\lvert t\\rvert^{\\sigma - 1/2}e^{-\\frac{\\pi}{2}\\lvert t\\rvert}$が成り立つことを示せ。さらに<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref-->・<!--ref:zeros#thm-17-2|定理 {n}.2-->[定理 17.2](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref--> (1) を用いて、重複度込みの非自明零点和$\\sum_\\rho \\Gamma(\\rho) x^\\rho$が任意の$x > 0$で**絶対収束**することを証明せよ。
2. **<!--ref:weil-explicit-formula#lem-25-1|補題 {n}.1-->[補題 25.1](../chapters/ch25-weil-smoothed-explicit-formula.md#lem-25-1)<!--/ref-->を用いた$\\operatorname{Re}(s) = -\\frac{1}{2}$への経路移動と留数計算**
   <!--ref:weil-explicit-formula#lem-25-1|第{n}章 補題 {n}.1-->[第25章 補題 25.1](../chapters/ch25-weil-smoothed-explicit-formula.md#lem-25-1)<!--/ref--> (1) の高さ列$T_m$と水平線評価（$c > 2$の場合は区間$[2, c] \\pm iT_m$をディリクレ級数の$O(1)$評価で補う）および左垂直線$\\operatorname{Re}(s) = -\\frac{1}{2}$上の評価を用いて、積分路を$\\operatorname{Re}(s) = c$から$\\operatorname{Re}(s) = -\\frac{1}{2}$へ移動することを正当化し、内部のすべての極（$s = 1$、$\\Gamma(s)$の極$s = 0$、およびすべての非自明零点$\\rho$）の留数を計算して、任意の$x > 0$に対し

   $$
   \\begin{aligned}
   &\\sum_{n = 2}^{\\infty} \\Lambda(n) e^{-n / x} \\\\
   &\\quad = x - \\sum_\\rho \\Gamma(\\rho) x^\\rho - \\log(2\\pi) + O(x^{-1/2})
   \\end{aligned}
   $$

   が成り立つことを証明せよ。
3. **$\\beta < 1$と主要項$x + o(x)$の導出**
   （<!--ref:pnt#sec-30-1|第{n}章 §{n}.1-->[第30章 §30.1](../chapters/ch30-pnt-and-classical-wall.md#sec-30-1)<!--/ref-->〜<!--ref:pnt#sec-30-2|§{n}.2-->[§30.2](../chapters/ch30-pnt-and-classical-wall.md#sec-30-2)<!--/ref-->の先取りであり、<!--ch:pnt-->[第30章](../chapters/ch30-pnt-and-classical-wall.md)<!--/ch-->読了後に回してもよい。）後の無零点領域定理を前提にせず、不等式$3 + 4\\cos\\theta + \\cos(2\\theta) \\ge 0$からすべての非自明零点$\\rho = \\beta + i\\gamma$が$\\beta < 1$を満たすことを独立に示し、$\\sum_\\rho \\Gamma(\\rho) x^\\rho = o(x)$（$x \\to +\\infty$）を導くことで、$\\sum_{n=2}^\\infty \\Lambda(n) e^{-n/x} = x + o(x)$（$x \\to +\\infty$）すなわち$\\Gamma(1)x = x$が漸近主要項であることを確かめよ。

::: details ヒント
1. 固定幅の帯$-\\frac{1}{2} \\le \\sigma \\le c$（$\\lvert t\\rvert \\ge 1$）では主値偏角の絶対値が$\\frac{3\\pi}{4}$未満になるため、<!--ref:stirling-jensen#thm-15-1|第{n}章 定理 {n}.1-->[第15章 定理 15.1](../chapters/ch15-stirling-formula-and-jensen.md#thm-15-1)<!--/ref-->（$\\delta = \\frac{\\pi}{4}$）を一様に適用できる。非自明零点は<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (2) より$0 \\le \\beta \\le 1,\\ \\gamma \\ne 0$を満たすので、$\\lvert\\gamma\\rvert < 1$の零点が有限個であることに注意し、$\\lvert\\gamma\\rvert \\ge 1$では$\\lvert x^\\rho\\rvert = x^\\beta \\le \\max(1, x)$、および$\\lvert\\gamma\\rvert^{\\beta - 1/2} \\le \\lvert\\gamma\\rvert^{1/2}$を伴っても成り立つ$\\lvert\\gamma\\rvert^{1/2}e^{-\\frac{\\pi}{2}\\lvert\\gamma\\rvert} \\ll \\lvert\\rho\\rvert^{-2}$と$\\sum_\\rho \\lvert\\rho\\rvert^{-2} < \\infty$を組み合わせる。
2. <!--ref:weil-explicit-formula#lem-25-1|補題 {n}.1-->[補題 25.1](../chapters/ch25-weil-smoothed-explicit-formula.md#lem-25-1)<!--/ref--> (1) は各整数$m \\ge 3$に対し$[m, m + 1]$内に$\\lvert T_m - \\gamma\\rvert \\ge \\frac{c_0}{\\log m}$なる高さ$T_m$をとり、**閉帯$-1 \\le \\sigma \\le 2$**上で$\\lvert\\zeta'(\\sigma \\pm i T_m)/\\zeta(\\sigma \\pm i T_m)\\rvert \\le C_1(\\log T_m)^2$を与える。$1 < c \\le 2$なら水平辺$[-\\frac{1}{2}, c] \\pm iT_m$全体がそのまま覆われ、$c > 2$の場合でも残る区間$[2, c] \\pm iT_m$では絶対収束級数（<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->）より$\\lvert\\zeta'(s)/\\zeta(s)\\rvert \\le -\\zeta'(2)/\\zeta(2) = O(1)$で補える。また$s = 0$では$\\zeta(0) = -\\frac{1}{2} \\ne 0$かつ<!--ref:zeros#thm-17-2|定理 {n}.2-->[定理 17.2](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref--> (3) 第2式に$s = 0$を代入して$\\frac{\\zeta'(0)}{\\zeta(0)} = \\log(2\\pi)$を得るため、$\\Gamma(s)$の1位の極から留数$-\\log(2\\pi)$が出る。
3. $\\sigma > 1$で$3\\bigl(-\\frac{\\zeta'(\\sigma)}{\\zeta(\\sigma)}\\bigr) + 4\\operatorname{Re}\\bigl(-\\frac{\\zeta'(\\sigma + i\\gamma)}{\\zeta(\\sigma + i\\gamma)}\\bigr) + \\operatorname{Re}\\bigl(-\\frac{\\zeta'(\\sigma + 2i\\gamma)}{\\zeta(\\sigma + 2i\\gamma)}\\bigr) \\ge 0$に$\\sigma - 1$を掛けて$\\sigma \\downarrow 1$とすれば$\\beta < 1$が得られ、$\\frac{1}{x}\\sum_\\rho \\Gamma(\\rho)x^\\rho$を有限部$\\lvert\\gamma\\rvert \\le R$と一様に小さい尾部$\\lvert\\gamma\\rvert > R$へ分けて$o(1)$を示す。
:::

::: details 解答
被積分関数は$F(s) := \\bigl(-\\frac{\\zeta'(s)}{\\zeta(s)}\\bigr)\\Gamma(s)x^s$である。以下$c > 1$と$x > 0$を固定し、<!--ex:mellin#exr-22-1|第{n}章 問題 {n}.1-->[第22章 問題 22.1](./ex22.md#exr-22-1)<!--/ex--> (2) の線積分表示から出発して各小問を順に証明する。

1. **帯領域での一様スターリング評価と$\\sum_\\rho \\Gamma(\\rho)x^\\rho$の絶対収束**
   帯領域$B_c := \\{s = \\sigma + it : -\\frac{1}{2} \\le \\sigma \\le c,\\ \\lvert t\\rvert \\ge 1\\}$上の任意の$s = \\sigma + it$に対して、$\\frac{\\sigma}{\\lvert t\\rvert} \\ge -\\frac{1}{2}$ゆえ主値偏角は

   $$
   \\operatorname{Arg}(\\sigma + it)
   = \\operatorname{sgn}(t)\\left(\\frac{\\pi}{2} - \\arctan\\!\\left(\\frac{\\sigma}{\\lvert t\\rvert}\\right)\\right)
   $$

   を満たし、$\\lvert\\operatorname{Arg} s\\rvert \\le \\frac{\\pi}{2} + \\arctan\\frac{1}{2} < \\frac{3\\pi}{4} = \\pi - \\frac{\\pi}{4}$となるから$B_c \\subset S_{\\pi/4}$である。さらに$\\lvert t\\rvert \\le \\lvert s\\rvert \\le \\sqrt{c^2 + 1}\\,\\lvert t\\rvert$かつ$\\lvert\\lvert t\\rvert\\arctan(\\sigma/\\lvert t\\rvert)\\rvert \\le \\lvert\\sigma\\rvert \\le c$である。複素スターリング公式（<!--ref:stirling-jensen#thm-15-1|第{n}章 定理 {n}.1-->[第15章 定理 15.1](../chapters/ch15-stirling-formula-and-jensen.md#thm-15-1)<!--/ref--> (1)、$\\delta = \\frac{\\pi}{4}$）で$\\lvert R(s)\\rvert \\le \\frac{1}{8\\sin^2(\\pi/8)\\lvert s\\rvert} = O(1)$とし実部をとれば、$B_c$上で一様に

   $$
   \\begin{aligned}
   \\log\\lvert\\Gamma(\\sigma + it)\\rvert
   &= \\left(\\sigma - \\frac{1}{2}\\right)\\log\\lvert s\\rvert - t\\operatorname{Arg}(\\sigma + it) - \\sigma \\\\
   &\\quad + \\frac{1}{2}\\log(2\\pi) + \\operatorname{Re} R(s) \\\\
   &\\le \\left(\\sigma - \\frac{1}{2}\\right)\\log\\lvert t\\rvert - \\frac{\\pi}{2}\\lvert t\\rvert + O_c(1)
   \\end{aligned}
   $$

   が成り立つ。すなわち$-\\frac{1}{2} \\le \\sigma \\le c,\\ \\lvert t\\rvert \\ge 1$で一様に

   $$
   \\begin{aligned}
   \\lvert\\Gamma(\\sigma + it)\\rvert
   &\\ll_c \\lvert t\\rvert^{\\sigma - 1/2} e^{-\\frac{\\pi}{2}\\lvert t\\rvert} \\\\
   &\\le \\lvert t\\rvert^{c - 1/2} e^{-\\frac{\\pi}{2}\\lvert t\\rvert}
   \\end{aligned}
   $$

   を得る（とくに$\\sigma = -\\frac{1}{2}$では、$\\lvert t\\rvert \\le 1$上の連続有界性も合わせて全$t \\in \\mathbb{R}$で$\\lvert\\Gamma(-\\frac{1}{2} + it)\\rvert \\ll (1 + \\lvert t\\rvert)^{-1} e^{-\\frac{\\pi}{2}\\lvert t\\rvert}$）。

   一方、<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (2) よりすべての非自明零点$\\rho = \\beta + i\\gamma \\in Z_\\xi$は$0 \\le \\beta \\le 1$かつ$\\gamma \\ne 0$を満たす。コンパクト領域$[0, 1] \\times [-1, 1]$内の零点は孤立性より有限個（かつ$\\gamma \\ne 0$より$\\rho \\notin \\mathbb{Z}_{\\le 0}$で$\\Gamma(\\rho)$は有限）であり、$\\lvert\\gamma\\rvert \\ge 1$の零点では上の一様評価から$\\lvert\\Gamma(\\rho)\\rvert \\ll \\lvert\\gamma\\rvert^{\\beta - 1/2}e^{-\\frac{\\pi}{2}\\lvert\\gamma\\rvert} \\le \\lvert\\gamma\\rvert^{1/2}e^{-\\frac{\\pi}{2}\\lvert\\gamma\\rvert} \\ll \\lvert\\rho\\rvert^{-2}$が成り立つ。<!--ref:zeros#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref--> (1) の$\\sum_\\rho \\lvert\\rho\\rvert^{-2} < \\infty$（重複度込み）および$0 \\le \\beta \\le 1$からの$\\lvert x^\\rho\\rvert = x^\\beta \\le \\max(1, x)$を合わせれば、重複度込みの零点和について

   $$
   \\begin{aligned}
   \\sum_\\rho \\bigl\\lvert \\Gamma(\\rho) x^\\rho\\bigr\\rvert
   &\\le \\max(1, x) \\sum_\\rho \\lvert\\Gamma(\\rho)\\rvert \\\\
   &< \\infty
   \\end{aligned}
   $$

   が任意の$x > 0$で成り立ち、$\\sum_\\rho \\Gamma(\\rho)x^\\rho$は重複度込みで**絶対収束**する。

2. **<!--ref:weil-explicit-formula#lem-25-1|補題 {n}.1-->[補題 25.1](../chapters/ch25-weil-smoothed-explicit-formula.md#lem-25-1)<!--/ref-->を用いた$\\operatorname{Re}(s) = -\\frac{1}{2}$への経路移動と留数計算**
   <!--ref:weil-explicit-formula#lem-25-1|第{n}章 補題 {n}.1-->[第25章 補題 25.1](../chapters/ch25-weil-smoothed-explicit-formula.md#lem-25-1)<!--/ref--> (1) は各整数$m \\ge 3$に対して$T_m \\in (m, m + 1)$（$\\lvert T_m - \\gamma\\rvert \\ge \\frac{c_0}{\\log m}$）を与え、閉帯$-1 \\le \\sigma \\le 2$上で$\\lvert\\zeta'(\\sigma \\pm i T_m)/\\zeta(\\sigma \\pm i T_m)\\rvert \\le C_1(\\log T_m)^2$を保証している。したがって：
   - $1 < c \\le 2$の場合には、水平辺$[-\\frac{1}{2}, c] \\pm i T_m$全体が閉帯$-1 \\le \\sigma \\le 2$に収まるため、<!--ref:weil-explicit-formula#lem-25-1|補題 {n}.1-->[補題 25.1](../chapters/ch25-weil-smoothed-explicit-formula.md#lem-25-1)<!--/ref--> (1) がそのまま適用できる。
   - $c > 2$の場合にも、$[-\\frac{1}{2}, 2] \\pm i T_m$には同補題 (1) が使え、残る区間$[2, c] \\pm i T_m$では絶対収束ディリクレ級数（<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->）により$\\lvert\\zeta'(\\sigma \\pm i T_m)/\\zeta(\\sigma \\pm i T_m)\\rvert \\le \\sum_{n=2}^\\infty \\Lambda(n)n^{-2} = -\\frac{\\zeta'(2)}{\\zeta(2)} = O(1)$が成り立つため、水平辺全体で$\\lvert\\zeta'(\\sigma \\pm i T_m)/\\zeta(\\sigma \\pm i T_m)\\rvert \\ll (\\log T_m)^2$が従う。

   また左垂直線$s = -\\frac{1}{2} + it$（$t \\in \\mathbb{R}$）上では、<!--ref:weil-explicit-formula#thm-25-1|定理 {n}.1-->[定理 25.1](../chapters/ch25-weil-smoothed-explicit-formula.md#thm-25-1)<!--/ref-->の証明（<!--ref:functional-equation#thm-14-1|第{n}章 定理 {n}.1-->[第14章 定理 14.1](../chapters/ch14-functional-equation-and-xi.md#thm-14-1)<!--/ref-->の関数等式の対数微分と<!--ref:stirling-jensen#thm-15-1|第{n}章 定理 {n}.1-->[第15章 定理 15.1](../chapters/ch15-stirling-formula-and-jensen.md#thm-15-1)<!--/ref--> (3)）の通り、すべての$t \\in \\mathbb{R}$で

   $$
   \\left\\lvert\\frac{\\zeta'(-\\frac{1}{2} + it)}{\\zeta(-\\frac{1}{2} + it)}\\right\\rvert
   \\ll \\log(\\lvert t\\rvert + 2)
   $$

   が成り立つ。

   そこで各$m \\ge 3$に対し、4頂点$c - iT_m \\to c + iT_m \\to -\\frac{1}{2} + iT_m \\to -\\frac{1}{2} - iT_m \\to c - iT_m$を正向きに辿る長方形周回路$\\Gamma_m$をとる。$\\Gamma_m$上に$F(s)$の特異点はなく、内部の特異点はすべて1位の極であり、次の3種類に限られる（自明零点$-2n$や$\\Gamma$の他の極$-1, -2, \\dots$はいずれも$\\operatorname{Re}(s) \\le -1 < -\\frac{1}{2}$にあり長方形外）：
   - $s = 1$：$-\\frac{\\zeta'(s)}{\\zeta(s)}$の留数$1$と$\\Gamma(1)x^1 = x$の積で$\\operatorname{Res}_{s=1} F(s) = x$。
   - $s = 0$：$\\zeta(0) = -\\frac{1}{2} \\ne 0$ゆえ$-\\frac{\\zeta'(s)}{\\zeta(s)}$は$s = 0$で正則であり、$\\Gamma(s)$が留数$1$の1位の極を持つ。<!--ref:zeros#thm-17-2|定理 {n}.2-->[定理 17.2](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref--> (3) の第2式に$s = 0$を代入すると2つの無限和が項ごとに消えて$\\frac{\\zeta'(0)}{\\zeta(0)} = \\log(2\\pi)$を得るため、$\\operatorname{Res}_{s=0} F(s) = -\\frac{\\zeta'(0)}{\\zeta(0)}\\cdot 1 \\cdot x^0 = -\\log(2\\pi)$。
   - $\\lvert\\gamma\\rvert < T_m$を満たす各非自明零点$\\rho$（重複度$m_\\rho = \\operatorname{ord}_\\rho(\\zeta)$）：$\\operatorname{Res}_{s=\\rho} F(s) = -m_\\rho \\Gamma(\\rho) x^\\rho$。

   よって留数定理（<!--ref:residues#thm-9-3|第{n}章 定理 {n}.3-->[第9章 定理 9.3](../chapters/ch09-laurent-series-and-residues.md#thm-9-3)<!--/ref-->・<!--ref:residues#prop-9-2|命題 {n}.2-->[命題 9.2](../chapters/ch09-laurent-series-and-residues.md#prop-9-2)<!--/ref-->）より、重複度込みの和として

   $$
   \\frac{1}{2\\pi i}\\int_{\\Gamma_m} F(s)\\,ds
   = x - \\log(2\\pi) - \\sum_{\\lvert\\gamma\\rvert < T_m} \\Gamma(\\rho) x^\\rho.
   $$

   $\\Gamma_m$を4辺に分解すると、上下の水平辺（長さ$c + \\frac{1}{2}$）上では$\\lvert x^s\\rvert \\le \\max(x^{-1/2}, x^c)$と小問1・上の$\\zeta'/\\zeta$評価から、ML評価（<!--ref:cauchy-integral#lem-7-1|第{n}章 補題 {n}.1-->[第7章 補題 7.1](../chapters/ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref-->）により

   $$
   \\begin{aligned}
   \\left\\lvert \\frac{1}{2\\pi i}\\int_{-1/2 \\pm i T_m}^{c \\pm i T_m} F(s)\\,ds\\right\\rvert
   &\\ll_{c, x} T_m^{c - 1/2}(\\log T_m)^2\\,e^{-\\frac{\\pi}{2}T_m} \\\\
   &\\xrightarrow{m \\to \\infty} 0
   \\end{aligned}
   $$

   と消滅する（上水平辺は右から左向きだが絶対値は同じ）。一方、左辺$\\operatorname{Re}(s) = -\\frac{1}{2}$上では小問1より$\\lvert F(-\\frac{1}{2} + it)\\rvert \\ll x^{-1/2}(1 + \\lvert t\\rvert)^{-1}\\log(\\lvert t\\rvert + 2)e^{-\\frac{\\pi}{2}\\lvert t\\rvert}$が$\\mathbb{R}$上絶対可積分である。ここで$\\int_{(-1/2)} := \\int_{-1/2 - i\\infty}^{-1/2 + i\\infty}$は下から上向きの直線積分を表す一方、正向き長方形$\\Gamma_m$の左辺$-\\frac{1}{2} + iT_m \\to -\\frac{1}{2} - iT_m$は下向きであるため、$m \\to \\infty$で左辺の積分は上向き直線積分の負$-\\frac{1}{2\\pi i}\\int_{(-1/2)} F(s)\\,ds$に収束する。これを等式の反対側へ移項すれば正の$+\\frac{1}{2\\pi i}\\int_{(-1/2)} F(s)\\,ds$となり、その大きさは

   $$
   \\begin{aligned}
   \\left\\lvert \\frac{1}{2\\pi i}\\int_{(-1/2)} F(s)\\,ds\\right\\rvert
   &\\le \\frac{x^{-1/2}}{2\\pi}\\int_{-\\infty}^{\\infty} \\left\\lvert\\frac{\\zeta'(-\\frac{1}{2} + it)}{\\zeta(-\\frac{1}{2} + it)}\\Gamma\\!\\left(-\\frac{1}{2} + it\\right)\\right\\rvert dt \\\\
   &= O(x^{-1/2})
   \\end{aligned}
   $$

   となる（暗黙定数は$x$に依らない絶対定数）。右垂直辺$c - iT_m \\to c + iT_m$（上向き）の積分も<!--ex:mellin#exr-22-1|第{n}章 問題 {n}.1-->[第22章 問題 22.1](./ex22.md#exr-22-1)<!--/ex--> (2) より$\\sum_{n=2}^\\infty \\Lambda(n)e^{-n/x}$に収束し、零点和も小問1の絶対収束より$\\sum_{\\lvert\\gamma\\rvert < T_m}\\Gamma(\\rho)x^\\rho \\to \\sum_\\rho \\Gamma(\\rho)x^\\rho$である。したがって$m \\to \\infty$をとることで、任意の$x > 0$に対し

   $$
   \\begin{aligned}
   &\\sum_{n = 2}^{\\infty} \\Lambda(n) e^{-n / x} \\\\
   &\\quad = x - \\sum_\\rho \\Gamma(\\rho) x^\\rho - \\log(2\\pi) + O(x^{-1/2})
   \\end{aligned}
   $$

   が完全に証明された（ここまでで<!--ch:weil-explicit-formula-->[第25章](../chapters/ch25-weil-smoothed-explicit-formula.md)<!--/ch-->の経路移動の検算は完結している）。

3. **$\\beta < 1$と主要項$x + o(x)$の導出**
   （<!--ref:pnt#sec-30-1|第{n}章 §{n}.1-->[第30章 §30.1](../chapters/ch30-pnt-and-classical-wall.md#sec-30-1)<!--/ref-->〜<!--ref:pnt#sec-30-2|§{n}.2-->[§30.2](../chapters/ch30-pnt-and-classical-wall.md#sec-30-2)<!--/ref-->の自己完結な先取り証明である。）すべての実数$\\theta$で$3 + 4\\cos\\theta + \\cos(2\\theta) = 2(1 + \\cos\\theta)^2 \\ge 0$である。任意の$\\sigma > 1$と$\\gamma \\in \\mathbb{R}$に対し、$-\\frac{\\zeta'(s)}{\\zeta(s)} = \\sum_{n=1}^\\infty \\Lambda(n)n^{-s}$（<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (2)）と$\\Lambda(n) \\ge 0$から

   $$
   \\begin{aligned}
   &3\\left(-\\frac{\\zeta'(\\sigma)}{\\zeta(\\sigma)}\\right)
   + 4\\operatorname{Re}\\!\\left(-\\frac{\\zeta'(\\sigma + i\\gamma)}{\\zeta(\\sigma + i\\gamma)}\\right) \\\\
   &\\quad + \\operatorname{Re}\\!\\left(-\\frac{\\zeta'(\\sigma + 2i\\gamma)}{\\zeta(\\sigma + 2i\\gamma)}\\right) \\\\
   &= \\sum_{n = 1}^{\\infty} \\frac{\\Lambda(n)}{n^\\sigma}\\Bigl(3 + 4\\cos(\\gamma\\log n) + \\cos(2\\gamma\\log n)\\Bigr)
   \\ge 0.
   \\end{aligned}
   $$

   いま、ある$\\gamma \\in \\mathbb{R} \\setminus \\{0\\}$で$\\zeta(1 + i\\gamma) = 0$（重複度$m \\ge 1$）と仮定し、$1 + 2i\\gamma \\ne 1$における$\\zeta$の零点位数を$m_2 := \\operatorname{ord}_{1 + 2i\\gamma}(\\zeta) \\ge 0$とおく。$\\sigma \\downarrow 1$で$(\\sigma - 1)\\bigl(-\\frac{\\zeta'(\\sigma)}{\\zeta(\\sigma)}\\bigr) \\to 1$、$(\\sigma - 1)\\operatorname{Re}\\bigl(-\\frac{\\zeta'(\\sigma + i\\gamma)}{\\zeta(\\sigma + i\\gamma)}\\bigr) \\to -m$、$(\\sigma - 1)\\operatorname{Re}\\bigl(-\\frac{\\zeta'(\\sigma + 2i\\gamma)}{\\zeta(\\sigma + 2i\\gamma)}\\bigr) \\to -m_2$であるから、上の不等式に$\\sigma - 1 > 0$を掛けて$\\sigma \\downarrow 1$をとると

   $$
   0 \\le 3 - 4m - m_2 \\le 3 - 4 = -1 < 0
   $$

   という矛盾が生じる。よってすべての非自明零点$\\rho = \\beta + i\\gamma$は$\\beta < 1$を満たす。

   最後に任意の$\\varepsilon > 0$をとる。小問1の$\\sum_\\rho \\lvert\\Gamma(\\rho)\\rvert < \\infty$より、十分大きい$R > 0$を選べば$\\sum_{\\lvert\\gamma\\rvert > R}\\lvert\\Gamma(\\rho)\\rvert < \\frac{\\varepsilon}{2}$とできる。$x \\ge 1$ではすべての零点で$\\beta < 1$ゆえ$x^{\\beta - 1} \\le 1$であり、尾部は$x \\ge 1$に関して一様に

   $$
   \\begin{aligned}
   \\left\\lvert \\frac{1}{x}\\sum_{\\lvert\\gamma\\rvert > R} \\Gamma(\\rho) x^\\rho\\right\\rvert
   &\\le \\sum_{\\lvert\\gamma\\rvert > R} \\lvert\\Gamma(\\rho)\\rvert x^{\\beta - 1} \\\\
   &\\le \\sum_{\\lvert\\gamma\\rvert > R} \\lvert\\Gamma(\\rho)\\rvert
   < \\frac{\\varepsilon}{2}
   \\end{aligned}
   $$

   と抑えられる。一方、残る有限和$\\lvert\\gamma\\rvert \\le R$に含まれる零点は有限個ゆえ、空集合でないときは$\\beta_R := \\max_{\\lvert\\gamma\\rvert \\le R}\\beta < 1$、空集合のときは$\\beta_R := 0$（このとき和自体も$0$）と定めればいずれにせよ$\\beta_R < 1$（すなわち$1 - \\beta_R > 0$）であり、

   $$
   \\begin{aligned}
   \\left\\lvert \\frac{1}{x}\\sum_{\\lvert\\gamma\\rvert \\le R} \\Gamma(\\rho) x^\\rho\\right\\rvert
   &\\le x^{\\beta_R - 1}\\sum_{\\lvert\\gamma\\rvert \\le R} \\lvert\\Gamma(\\rho)\\rvert \\\\
   &\\xrightarrow{x \\to +\\infty} 0
   \\end{aligned}
   $$

   となる。したがって十分大きい$x$で$\\frac{1}{x}\\lvert\\sum_\\rho \\Gamma(\\rho)x^\\rho\\rvert < \\varepsilon$、すなわち$\\sum_\\rho \\Gamma(\\rho)x^\\rho = o(x)$（$x \\to +\\infty$）が従う。以上と小問2の等式より$\\sum_{n=2}^\\infty \\Lambda(n)e^{-n/x} = x + o(x)$（$x \\to +\\infty$）となり、$\\Gamma(1)x = x$が漸近主要項であることが確定した。$\\blacksquare$

注記：小問2では<!--ref:weil-explicit-formula#lem-25-1|補題 {n}.1-->[補題 25.1](../chapters/ch25-weil-smoothed-explicit-formula.md#lem-25-1)<!--/ref-->を用いたが、同補題を経由せずに<!--ref:zeros#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref--> (3) の局所密度から距離$\\gg \\frac{1}{\\log m}$の$T_m$を選び、<!--ref:zeros#thm-17-2|定理 {n}.2-->[定理 17.2](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref--> (3) 第2式の和$\\sum_\\rho \\frac{s}{\\rho(s - \\rho)}$を$\\lvert\\rho\\rvert > 2\\lvert s\\rvert$と$\\lvert\\rho\\rvert \\le 2\\lvert s\\rvert$に分けて$\\sum_\\rho \\lvert\\rho\\rvert^{-2} < \\infty$で直接評価しても、水平辺上で$O_c\\bigl((1 + T_m)^2\\log T_m\\bigr)$、左垂直辺上で$O\\bigl((1 + \\lvert t\\rvert)^2\\bigr)$の多項式対数増大に収まるため、小問1の指数減衰$e^{-\\frac{\\pi}{2}\\lvert t\\rvert}$により同じ極限が正当化できる。
:::
`,Ae={"fig-25-01":Ke};export{Ae as figures,Ee as rawExerciseMarkdown,De as rawMarkdown};
