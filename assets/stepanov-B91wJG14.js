import{r as w,j as e,M as n}from"./index-Ckdvc-NH.js";import{e as T,P as Fe,a as G,b as J,C as V}from"./PartThreePlot-DpGwYOsV.js";import"./katex-Dc8nsIP1.js";const we=[11,31,101,229,1009,4001,10007,65537],Te=[1,2,3,4,5,6,7,8],S=1009,M=3,B=a=>Math.floor(Math.sqrt(a)),k=(a,s)=>Math.ceil(a/2)+2*s+2,Pe=a=>2*Math.floor(Math.sqrt(a)),ee=(a,s)=>a+4*s+8,ne=(a,s,$,i)=>{const t=Number.parseInt(a,10);return Number.isFinite(t)?T(Math.trunc(t),$,i):T(Math.trunc(s),$,i)};function p(a){if(!Number.isFinite(a))return"—";const s=Math.trunc(a),$=Math.abs(s).toString().replace(/\B(?=(\d{3})+(?!\d))/g,",");return s<0?`−${$}`:$}const $e=a=>{if(!Number.isFinite(a))return"—";const s=Math.trunc(a);return s===0?"0":s>0?`+${p(s)}`:p(s)};function f(a){if(!Number.isFinite(a))return"\\text{—}";const s=Math.trunc(a),$=Math.abs(s).toString().replace(/\B(?=(\d{3})+(?!\d))/g,"{,}");return s<0?`-${$}`:$}const R=a=>{if(!Number.isFinite(a))return"\\text{—}";const s=Math.trunc(a);return s===0?"0":s>0?`+${f(s)}`:f(s)};function ae(a){if(!Number.isFinite(a))return"";if(Math.abs(a)<1e-9)return"0";const s=a<0?"−":"",$=Math.abs(a);if($>=1e6){const i=$/1e6;return`${s}${Math.abs(i-Math.round(i))<1e-6?Math.round(i):Number(i.toFixed(1))}M`}if($>=1e3){const i=$/1e3;return`${s}${Math.abs(i-Math.round(i))<1e-6?Math.round(i):Number(i.toFixed(1))}k`}return`${s}${Math.round($)}`}function te(a){const s=Math.max(1,Number.isFinite(a)?a:1),$=s/4,i=Math.pow(10,Math.floor(Math.log10($))),t=$/i,u=(t<=1?1:t<=2?2:t<=2.5?2.5:t<=5?5:10)*i,q=Math.ceil(s/u)*u,X=[];for(let b=0;b<=q+u*1e-6;b+=u)X.push(Math.round(b*1e6)/1e6);return{yDomain:[0,q],yTicks:X}}function Be(a){const $=[1,2,5,10,20,25,50,100,150,200].find(t=>t>=a/4.8)??200,i=[1];for(let t=$;t<=a;t+=$)t-1>=$*.6&&i.push(t);return a-i[i.length-1]>=$*.6&&i.push(a),i}const re=new Map;function Se(a,s){const $=`${a}:${s}`,i=re.get($);if(i)return i;const t=new Uint8Array(a),x=(a-1)/2;for(let _=1;_<=x;_+=1)t[_*_%a]=1;let u=0,q=0,X=0;for(let _=0;_<a;_+=1){let y=1;for(let m=0;m<s;m+=1)y=y*_%a;const h=(y+1)%a;h===0?X+=1:t[h]===1?u+=1:q+=1}const b=u-q,N={sum:b,absSum:Math.abs(b),nPlus:u,nMinus:q,zRoots:X};return re.set($,N),N}function se(a,s,$,i){const t=Math.max(1,$),x=(a-1)/2,u=2*x*i,q=t*(x+i-1)+(s-1)*t*(t-1)/2,X=u-q,b=x-1+a*(i-1)+x*s,N=Math.floor(b/t),_=2*N-a+s;return{a:x,U:u,E:q,diff:X,feasible:u>q,D:b,floorDByM:N,B:_,bOverSqrtQ:_/Math.sqrt(a),exceedsTrivial:_>a}}function ke(){const a=w.useId(),s=w.useId(),[$,i]=w.useState(S),[t,x]=w.useState(M),[u,q]=w.useState(()=>B(S)),[X,b]=w.useState(()=>k(B(S),M)),N=Math.sqrt($),_=Math.floor(N),y=Pe($),h=T(Math.trunc(u),1,y),m=ee(h,t),o=T(Math.trunc(X),1,m),C=B($),I=k(C,t),c=w.useMemo(()=>Se($,t),[$,t]),r=w.useMemo(()=>se($,t,h,o),[$,t,h,o]),ie=l=>{const v=B(l);i(l),q(v),b(k(v,t))},le=l=>{const v=B($);x(l),q(v),b(k(v,l))},de=l=>{const v=T(Math.trunc(l),1,y);q(v),b(z=>T(Math.trunc(z),1,ee(v,t)))},K=l=>b(T(Math.trunc(l),1,m)),me=()=>{q(C),b(I)},ce=()=>{const l=B(S);i(S),x(M),q(l),b(k(l,M))},d=w.useMemo(()=>{const l=($-1)/2,v=[],z=[],P=[];let D=null,A=0,Z=0,Y=0;for(let g=1;g<=m;g+=1){const j=se($,t,h,g);v.push([g,j.U]),z.push([g,j.E]),j.U>A&&(A=j.U),j.E>Z&&(Z=j.E),j.feasible&&(D===null&&(D=g),P.push([g,j.B]),j.B>Y&&(Y=j.B))}const Q=2*l-h,_e=h*(l-1)+(t-1)*h*(h-1)/2,ge=Q>0?_e/Q:Number.POSITIVE_INFINITY,H=Math.max(.6,(m-1)*.03),F=[Math.max(.4,1-H),m+H],xe=Be(m),E=[];if(D===null)E.push({id:"zone-fail",x0:F[0],x1:F[1],color:"rose"});else{const g=T(ge,F[0],F[1]);g>F[0]&&E.push({id:"zone-fail",x0:F[0],x1:g,color:"rose"}),F[1]>g&&E.push({id:"zone-ok",x0:g,x1:F[1],color:"secondary"})}const ve=te(Math.max(A,Z,10)*1.1),ye=[{id:"u-line",points:v,color:"primary",strokeWidth:2.3},{id:"e-line",points:z,color:"rose",strokeWidth:2.1,dash:"6 3"}],O=te(Math.max(Y,c.absSum,$,10)*1.12),W=O.yDomain[1],je=$/W<=.84&&($-c.absSum)/W>=.14,Xe=P.length>=2?[{id:"b-curve",points:P,color:"primary",strokeWidth:2.3}]:[],Ne=[{id:"abs-s",value:c.absSum,color:"violet",strokeWidth:1.85,dash:"6 3",opacity:.92,label:`|S|=${p(c.absSum)}`},{id:"trivial-q",value:$,color:"muted",strokeWidth:1.3,dash:"2.5 3",opacity:.8,...je?{label:`q=${p($)}`}:{}}];return{minFeasibleB:D,feasibleCount:P.length,singleFeasiblePt:P.length===1?P[0]:null,xDomain:F,xTicks:xe,bands:E,leftScale:ve,leftSeries:ye,rightScale:O,rightSeries:Xe,rightHLines:Ne}},[$,t,h,m,c.absSum]),oe=[{id:"sel-b-l",value:o,color:"amber",strokeWidth:1.5,dash:"4 3",label:`b=${o}`}],he=[{id:"sel-b-r",value:o,color:"amber",strokeWidth:1.5,dash:"4 3",label:`b=${o}`}],fe=[{id:"u-cur",x:o,y:r.U,color:"primary",kind:"dot",radius:4.5},{id:"e-cur",x:o,y:r.E,color:"rose",kind:"ring",radius:4.5}],U=[];d.singleFeasiblePt&&d.singleFeasiblePt[0]!==o&&U.push({id:"b-single",x:d.singleFeasiblePt[0],y:d.singleFeasiblePt[1],color:"primary",kind:"dot",radius:4.5}),r.feasible&&U.push({id:"b-cur",x:o,y:r.B,color:r.exceedsTrivial?"amber":"primary",kind:"diamond",radius:4.8});const qe=[{id:"u",kind:"line",color:"primary",label:e.jsx(n,{tex:"U = 2ab"})},{id:"e",kind:"dashed",color:"rose",label:e.jsxs(e.Fragment,{children:["方程式上限 ",e.jsx(n,{tex:"E"})]})},{id:"ok",kind:"band",color:"secondary",label:e.jsxs(e.Fragment,{children:["成立域 ",e.jsx(n,{tex:"U > E"})]})},{id:"ng",kind:"band",color:"rose",label:e.jsxs(e.Fragment,{children:["非成立域 ",e.jsx(n,{tex:"U \\le E"})]})},{id:"cur",kind:"dashed",color:"amber",label:e.jsxs(e.Fragment,{children:["選択 ",e.jsx(n,{tex:`b = ${o}`})]})}],be=[{id:"b",kind:"line",color:"primary",label:e.jsxs(e.Fragment,{children:["上界 ",e.jsx(n,{tex:"B(b)"}),"（成立域のみ）"]})},{id:"s",kind:"dashed",color:"violet",label:e.jsxs(e.Fragment,{children:["実測 ",e.jsx(n,{tex:`|S| = ${f(c.absSum)}`})]})},{id:"q",kind:"dotted",color:"muted",label:e.jsxs(e.Fragment,{children:["自明界 ",e.jsx(n,{tex:`q = ${f($)}`})]})},{id:"ok",kind:"band",color:"secondary",label:e.jsxs(e.Fragment,{children:["成立域 ",e.jsx(n,{tex:"U > E"})]})},{id:"ng",kind:"band",color:"rose",label:e.jsxs(e.Fragment,{children:["保証なし ",e.jsx(n,{tex:"U \\le E"})]})}],L=r.bOverSqrtQ.toFixed(2),pe=(c.absSum/N).toFixed(2),ue=N.toFixed(2);return e.jsxs(Fe,{ariaLabel:"図41.1 ステパノフ法のパラメータの釣り合い対話図解",title:e.jsxs(e.Fragment,{children:["図 41.1　ステパノフ法のパラメータの釣り合い（",e.jsx(n,{tex:`\\mathbb{F}_{${$}},\\; f(X)=X^{${t}}+1`}),"）"]}),subtitle:e.jsxs(e.Fragment,{children:["奇素数 ",e.jsx(n,{tex:`q = ${$}`}),"・無平方多項式 ",e.jsx(n,{tex:`f(X) = X^{${t}} + 1`}),"（",e.jsx(n,{tex:`a = e = ${r.a}`})," 固定）で重複度 ",e.jsx(n,{tex:"m"})," と次数パラメータ ",e.jsx(n,{tex:"b"})," を動かし、線形系の存在条件 ",e.jsx(n,{tex:"U > E"})," と指標和の上界 ",e.jsx(n,{tex:"B"})," の釣り合いを実測値 ",e.jsx(n,{tex:"|S|"})," と比較します。"]}),toolbar:e.jsx("div",{className:"p3-toolbar",children:e.jsxs("div",{className:"p3-toolbar-top",children:[e.jsxs("span",{className:"p3-toolbar-label",children:["現在：",e.jsx(n,{tex:`q = ${$},\\; d = ${t},\\; m = ${h},\\; b = ${o}`})]}),e.jsx("div",{className:"p3-toolbar-actions",children:r.feasible?r.exceedsTrivial?e.jsx("span",{className:"p3-status-pill is-amber",children:"U > E 成立・ただし B > q（自明界超え）"}):e.jsx("span",{className:"p3-status-pill is-ok",children:"U > E 成立・自明界以下（B ≤ q）"}):e.jsx("span",{className:"p3-status-pill is-warn",children:"U ≤ E（この方法では非零解の保証なし）"})})]})}),disclaimer:"注意：本図は有限個の奇素数 q と f(X) = X^d + 1（1 ≤ d ≤ 8）に対する具体例の数値確認であり、一般的な証明の代わりにはなりません。厳密な証明は本文の定理 40.2・定理 41.1 を参照してください。",children:[e.jsxs(G,{placement:"top",ratio:"1:1",children:[e.jsxs(J,{heading:e.jsxs(e.Fragment,{children:["未知数 ",e.jsx(n,{tex:"U"})," と方程式上限 ",e.jsx(n,{tex:"E"}),"（横軸 ",e.jsx(n,{tex:"b"}),"）"]}),note:d.minFeasibleB!==null?`成立域：b = ${d.minFeasibleB}..${m}（${d.feasibleCount} 点）`:`1..${m} 内に成立点なし`,legend:qe,children:[e.jsx(V,{ariaLabel:`横軸 b（1 から ${m}）に対する未知数 U と方程式上限 E の直線比較`,xDomain:d.xDomain,yDomain:d.leftScale.yDomain,xTicks:d.xTicks,yTicks:d.leftScale.yTicks,formatYTick:ae,xLabel:`次数パラメータ b（1 .. ${m}）`,yLabel:"個数 U, E",bands:d.bands,vLines:oe,series:d.leftSeries,markers:fe}),e.jsxs("div",{className:"st-inspect-bar","aria-live":"polite",children:[e.jsxs("span",{className:"p3-mono",children:["b=",o,"：U=",p(r.U)," / E=",p(r.E)]}),e.jsx("span",{className:`st-inspect-detail ${r.feasible?"is-ok":"is-warn"}`,children:r.feasible?`U−E = ${$e(r.diff)}（成立）`:`U−E = ${$e(r.diff)}（保証なし）`})]})]}),e.jsxs(J,{heading:e.jsxs(e.Fragment,{children:["指標和の上界 ",e.jsx(n,{tex:"B"})," と実測 ",e.jsx(n,{tex:"|S|"}),"（横軸 ",e.jsx(n,{tex:"b"}),"）"]}),note:d.feasibleCount===0?"表示域内に成立点なし（B 未描画）":d.feasibleCount===1?`成立点は b = ${d.minFeasibleB} の 1 点のみ`:`B は成立域 b ≥ ${d.minFeasibleB} のみ描画`,legend:be,children:[e.jsx(V,{ariaLabel:`横軸 b（1 から ${m}）に対する指標和の上界 B（成立域のみ）と実測 |S| および自明界 q の比較`,xDomain:d.xDomain,yDomain:d.rightScale.yDomain,xTicks:d.xTicks,yTicks:d.rightScale.yTicks,formatYTick:ae,xLabel:`次数パラメータ b（1 .. ${m}）`,yLabel:"値 B, |S|, q",bands:d.bands,hLines:d.rightHLines,vLines:he,series:d.rightSeries,markers:U}),e.jsxs("div",{className:"st-inspect-bar","aria-live":"polite",children:[e.jsx("span",{className:"p3-mono",children:r.feasible?`b=${o}：B=${p(r.B)}（|S|=${p(c.absSum)}）`:`b=${o}：U ≤ E のため B 未適用`}),e.jsx("span",{className:`st-inspect-detail ${r.feasible?r.exceedsTrivial?"is-amber":"is-ok":"is-warn"}`,children:r.feasible?r.exceedsTrivial?"B > q（自明界超え）":`|S| ≤ B ≤ q（B/√q ≈ ${L}）`:"この方法では保証なし"})]})]})]}),e.jsxs(G,{placement:"bottom",ratio:"1:1",children:[e.jsxs("div",{className:"p3-card",children:[e.jsxs("h5",{className:"p3-card-title",children:["操作：奇素数 ",e.jsx(n,{tex:"q"}),"・次数 ",e.jsx(n,{tex:"d"}),"・パラメータ ",e.jsx(n,{tex:"m, b"})]}),e.jsxs("div",{className:"p3-control-block",children:[e.jsxs("div",{className:"p3-control-label",children:[e.jsxs("span",{children:["奇素数 ",e.jsx(n,{tex:"q"}),"（",e.jsx(n,{tex:`a = e = (q-1)/2 = ${r.a}`}),"）"]}),e.jsxs("span",{className:"p3-mono",children:["q = ",p($)]})]}),e.jsx("div",{className:"p3-btn-row",role:"group","aria-label":"奇素数 q の選択",children:we.map(l=>e.jsx("button",{type:"button",className:`p3-chip-btn is-sm${l===$?" is-active":""}`,"aria-pressed":l===$,onClick:()=>ie(l),children:l},l))})]}),e.jsxs("div",{className:"p3-control-block",children:[e.jsxs("div",{className:"p3-control-label",children:[e.jsxs("span",{children:["多項式 ",e.jsx(n,{tex:"f(X) = X^d + 1"})," の次数 ",e.jsx(n,{tex:"d"}),"（",e.jsx(n,{tex:"d < q"})," で無平方）"]}),e.jsxs("span",{className:"p3-mono",children:["d = ",t]})]}),e.jsx("div",{className:"p3-btn-row",role:"group","aria-label":"次数 d の選択",children:Te.map(l=>e.jsxs("button",{type:"button",className:`p3-chip-btn is-sm${l===t?" is-active":""}`,"aria-pressed":l===t,onClick:()=>le(l),children:["d=",l]},l))})]}),e.jsxs("div",{className:"p3-control-block",children:[e.jsxs("label",{htmlFor:a,className:"p3-control-label",children:[e.jsxs("span",{children:["重複度 ",e.jsx(n,{tex:"m"}),"（",e.jsx(n,{tex:`1 \\le m \\le 2\\lfloor\\sqrt{q}\\rfloor = ${y}`}),"）"]}),e.jsxs("span",{className:"p3-mono",children:["m = ",h]})]}),e.jsx("input",{id:a,type:"range",className:"p3-slider",min:1,max:y,step:1,value:h,onChange:l=>de(ne(l.target.value,h,1,y))}),e.jsxs("div",{className:"p3-slider-scale",children:[e.jsx("span",{children:"1"}),e.jsxs("span",{children:["推奨 ",C]}),e.jsx("span",{children:y})]})]}),e.jsxs("div",{className:"p3-control-block",children:[e.jsxs("label",{htmlFor:s,className:"p3-control-label",children:[e.jsxs("span",{children:["次数パラメータ ",e.jsx(n,{tex:"b"}),"（",e.jsx(n,{tex:`1 \\le b \\le m+4d+8 = ${m}`}),"）"]}),e.jsxs("span",{className:"p3-mono",children:["b = ",o]})]}),e.jsx("input",{id:s,type:"range",className:"p3-slider",min:1,max:m,step:1,value:o,onChange:l=>K(ne(l.target.value,o,1,m))}),e.jsxs("div",{className:"p3-slider-scale",children:[e.jsx("span",{children:"1"}),e.jsxs("span",{children:["最小成立 ",d.minFeasibleB??"なし"]}),e.jsx("span",{children:m})]})]}),e.jsx("div",{className:"p3-control-block",children:e.jsxs("div",{className:"p3-btn-row",children:[e.jsxs("button",{type:"button",className:"p3-chip-btn is-sm",onClick:me,children:["推奨値へ戻す（m=",C,", b=",I,"）"]}),e.jsxs("button",{type:"button",className:"p3-chip-btn is-sm st-action-btn",disabled:d.minFeasibleB===null,onClick:()=>{d.minFeasibleB!==null&&K(d.minFeasibleB)},children:["最小成立 b へ移動（",d.minFeasibleB!==null?`b=${d.minFeasibleB}`:"範囲外","）"]}),e.jsx("button",{type:"button",className:"p3-chip-btn is-sm is-reset",onClick:ce,children:"既定例（q=1009, d=3）"})]})}),e.jsxs("p",{className:"p3-help-note",children:[e.jsx(n,{tex:"q, d"})," を変えると推奨値 ",e.jsx(n,{tex:"m = \\lfloor\\sqrt{q}\\rfloor"}),"・",e.jsx(n,{tex:"b = \\lceil m/2\\rceil + 2d + 2"})," に戻り、",e.jsx(n,{tex:"m"})," を変えると ",e.jsx(n,{tex:"b"})," は有効範囲内に保たれます。"]})]}),e.jsxs("div",{className:"p3-card",children:[e.jsxs("div",{className:"p3-subhead",children:[e.jsx("span",{children:"線形系・次数上界の読取"}),e.jsx("span",{className:`p3-kind-tag ${r.feasible?r.exceedsTrivial?"is-amber":"is-exact":"is-warn"}`,children:r.feasible?r.exceedsTrivial?"成立（B > q）":"成立（B ≤ q）":"U ≤ E 保証なし"})]}),e.jsxs("dl",{className:"p3-readout-list",children:[e.jsxs("div",{className:"p3-readout-row",children:[e.jsx("dt",{className:"p3-readout-key",children:"固定値・基準"}),e.jsxs("dd",{className:"st-math-flow",children:[e.jsx(n,{tex:"a = e"}),e.jsx(n,{tex:"= (q-1)/2"}),e.jsx(n,{tex:`= ${f(r.a)},`}),e.jsx(n,{tex:`\\lfloor\\sqrt{q}\\rfloor = ${_}`})]})]}),e.jsxs("div",{className:"p3-readout-row",children:[e.jsxs("dt",{className:"p3-readout-key",children:["未知数 ",e.jsx(n,{tex:"U"})," と方程式上限 ",e.jsx(n,{tex:"E"})]}),e.jsxs("dd",{className:"st-math-flow is-primary",children:[e.jsx(n,{tex:"U = 2ab"}),e.jsx(n,{tex:`= ${f(r.U)}`})]}),e.jsxs("dd",{className:"st-math-flow",children:[e.jsx(n,{tex:"E = m(a+b-1)"}),e.jsx(n,{tex:"+ (d-1)m(m-1)/2"}),e.jsx(n,{tex:`= ${f(r.E)}`})]}),e.jsxs("dd",{className:`st-math-flow ${r.feasible?"is-secondary":"is-warn"}`,children:[e.jsx(n,{tex:"U - E"}),e.jsx(n,{tex:`= ${R(r.diff)}`})]}),e.jsx("dd",{className:"p3-readout-sub",children:r.feasible?"次元比較で非零の係数組が存在します。本文の不消滅の証明と合わせて補助多項式も非零と分かります。":"U ≤ E です。非零多項式が不存在とは言えませんが、この方法の次元比較だけでは存在を保証できません。"})]}),e.jsxs("div",{className:"p3-readout-row",children:[e.jsxs("dt",{className:"p3-readout-key",children:["多項式の次数上界 ",e.jsx(n,{tex:"D"})]}),e.jsxs("dd",{className:"st-math-flow",children:[e.jsx(n,{tex:"D = a-1"}),e.jsx(n,{tex:"+ q(b-1)"}),e.jsx(n,{tex:"+ ed"}),e.jsx(n,{tex:`= ${f(r.D)}`})]}),e.jsxs("dd",{className:"p3-readout-sub",children:[e.jsx(n,{tex:`\\lfloor D/m\\rfloor = ${f(r.floorDByM)}`}),"（",e.jsx(n,{tex:`m = ${h}`}),"）"]})]}),e.jsxs("div",{className:"p3-readout-row is-highlight",children:[e.jsxs("dt",{className:"p3-readout-key",children:["指標和の上界 ",e.jsx(n,{tex:"B"})," と ",e.jsx(n,{tex:"B/\\sqrt{q}"})]}),r.feasible?e.jsxs(e.Fragment,{children:[e.jsxs("dd",{className:`st-math-flow ${r.exceedsTrivial?"is-amber":"is-secondary"}`,children:[e.jsx(n,{tex:"B = 2\\lfloor D/m\\rfloor"}),e.jsx(n,{tex:"- q + d"}),e.jsx(n,{tex:`= ${f(r.B)},`}),e.jsx(n,{tex:"B/\\sqrt{q}"}),e.jsx(n,{tex:`\\approx ${L}`})]}),e.jsx("dd",{className:"p3-readout-sub",children:r.exceedsTrivial?`選択中の組で B = ${p(r.B)} > q = ${p($)}（自明界超え）。m を固定すると、条件を満たす最小の b で B が最小になります。それでも q を超える場合があります。`:`選択中の組で |S| = ${p(c.absSum)} ≤ B = ${p(r.B)} ≤ q = ${p($)}（自明界 q 以下）。`})]}):e.jsxs(e.Fragment,{children:[e.jsx("dd",{className:"p3-readout-val is-warn",children:"保証なし（U ≤ E）"}),e.jsxs("dd",{className:"p3-readout-sub",children:["U ≤ E のため上界 B は適用できません（参考式値 2⌊D/m⌋−q+d = ",p(r.B),"）。"]})]})]})]}),e.jsxs("div",{className:"p3-subhead",children:[e.jsxs("span",{children:[e.jsx(n,{tex:`\\mathbb{F}_{${$}}`})," 上の直接計算（",e.jsx(n,{tex:`f(X)=X^{${t}}+1`}),"）"]}),e.jsxs("span",{className:"p3-kind-tag is-approx",children:["全 ",p($)," 元で精確算出"]})]}),e.jsxs("dl",{className:"p3-readout-list",children:[e.jsxs("div",{className:"p3-readout-row is-highlight",children:[e.jsxs("dt",{className:"p3-readout-key",children:["真の指標和 ",e.jsx(n,{tex:"S"})," と ",e.jsx(n,{tex:"|S|"})]}),e.jsxs("dd",{className:"st-math-flow is-primary",children:[e.jsx(n,{tex:`S = \\sum_{x\\in\\mathbb{F}_{${$}}}`}),e.jsx(n,{tex:`\\chi_2(x^{${t}}+1)`}),e.jsx(n,{tex:`= ${R(c.sum)}`}),e.jsx(n,{tex:`(|S| = ${f(c.absSum)})`})]}),e.jsxs("dd",{className:"p3-readout-sub",children:[e.jsx(n,{tex:`|S|/\\sqrt{q} \\approx ${pe}`}),"（",e.jsx(n,{tex:`\\sqrt{q} \\approx ${ue}`}),"）"]})]}),e.jsxs("div",{className:"p3-readout-row",children:[e.jsxs("dt",{className:"p3-readout-key",children:["内訳（平方 ",e.jsx(n,{tex:"N_+"}),"・非平方 ",e.jsx(n,{tex:"N_-"}),"・根数 ",e.jsx(n,{tex:"Z"}),"）"]}),e.jsxs("dd",{className:"st-math-flow",children:[e.jsx(n,{tex:`N_+ = ${f(c.nPlus)},`}),e.jsx(n,{tex:`N_- = ${f(c.nMinus)},`}),e.jsx(n,{tex:`Z = ${f(c.zRoots)}`})]}),e.jsxs("dd",{className:"st-math-flow",children:[e.jsx(n,{tex:"N_+ + N_- + Z"}),e.jsx(n,{tex:`= ${f(c.nPlus+c.nMinus+c.zRoots)}`}),e.jsx(n,{tex:"= q,"}),e.jsx(n,{tex:"N_+ - N_-"}),e.jsx(n,{tex:`= ${R(c.nPlus-c.nMinus)}`}),e.jsx(n,{tex:"= S"})]}),e.jsxs("dd",{className:"p3-readout-sub",children:["表示中の組 ",e.jsx(n,{tex:`(q, d) = (${$}, ${t})`})," の検算",r.feasible?e.jsxs(e.Fragment,{children:["・選択 ",e.jsx(n,{tex:`(m, b) = (${h}, ${o})`})," で"," ",e.jsx(n,{tex:`|S| = ${f(c.absSum)}`})," ",e.jsx(n,{tex:`\\le B = ${f(r.B)}`})]}):null]})]})]})]})]})]})}const Ee=`# 第<!--chnum:stepanov-->41<!--/chnum-->章 ステパノフ法の完結——単根での非零性・拡大体増幅と数体への壁

ヴェイユが曲線で証明したリーマン予想に、今度は多項式で挑もう。**第VII部「曲線で平方根誤差を作る」**（<!--ch:curve-models-zeta..stepanov-->[第36章](./ch36-curves-and-closed-points.md)〜[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->）を締めくくる本章では、奇素数冪$q = p^r \\ge 3$（$p \\ge 3,\\ r \\in \\mathbb{N}$）と次数$d \\ge 1$の無平方多項式$f \\in \\mathbb{F}_q[X]$が定める二重被覆$y^2 = f(x)$の滑らかな射影モデルに対し、**ヴェイユ予想の特別な場合**である曲線版リーマン予想とハッセ＝ヴェイユ境界を証明する（標数$2$や一般の代数曲線全体まで証明するものではない）。

前章（<!--ch:quadratic-twists-auxiliary-->[第40章](./ch40-quadratic-twists-and-auxiliary-polynomials.md)<!--/ch-->）では、整数値二次指標$\\chi_2\\colon \\mathbb{F}_q \\to \\{-1, 0, 1\\} \\subset \\mathbb{Z}$（<!--ref:quadratic-twists-auxiliary#def-40-1|第{n}章 §{n}.1 定義 {n}.1-->[第40章 §40.1 定義 40.1](./ch40-quadratic-twists-and-auxiliary-polynomials.md#def-40-1)<!--/ref-->）と$e := \\frac{q - 1}{2}$を用い、基礎体$\\mathbb{F}_q$を$\\mathcal{X}_0 = \\{x \\in \\mathbb{F}_q : f(x) = 0\\}$、$\\mathcal{X}_+ = \\{x \\in \\mathbb{F}_q : \\chi_2(f(x)) = +1\\}$、$\\mathcal{X}_- = \\{x \\in \\mathbb{F}_q : \\chi_2(f(x)) = -1\\}$の3集合へ分割した。それぞれの要素数は$Z := \\#\\mathcal{X}_0 = R_0$、$N_+ := \\#\\mathcal{X}_+ = R_+$、$N_- := \\#\\mathcal{X}_- = R_-$であり、二次指標和は$S_1(f) = N_+ - N_-$と書ける。

さらに$a = e = \\frac{q - 1}{2}$、$b \\ge 1$、$1 \\le m \\le q$が次元条件$U = 2ab > E = m(a + b - 1) + (d - 1)\\frac{m(m - 1)}{2}$を満たすとき、各符号$\\sigma \\in \\{+1, -1\\}$に対して$\\mathcal{X}_\\sigma$の全点で$(X - x)^m \\mid P(X)$を満たす2ブロック補助多項式$P(X) = A(X, X^q) + f(X)^e B_0(X, X^q)$の非零係数組$(A, B_0) \\ne (0, 0)$を構成した（<!--ref:quadratic-twists-auxiliary#thm-40-2|第{n}章 §{n}.5 定理 {n}.2-->[第40章 §40.5 定理 40.2](./ch40-quadratic-twists-and-auxiliary-polynomials.md#thm-40-2)<!--/ref-->）。

しかし、係数組として$(A, B_0) \\ne (0, 0)$が保証されても、$Y = X^q$を代入した1変数多項式$P(X)$自体が打ち消し合って恒等零$P(X) = 0$になり得るのではないか、という疑問が残っている。さらに、こうして得た平方根評価の粗い定数をどうやって鋭い$2g$へ縮めるのか、そして**セルゲイ・ステパノフ**（Sergei Stepanov）に始まるこの多項式論法（[\`[Ste1969]\`](../references/bibliography.md#bib-ste1969)）をなぜそのまま整数環$\\mathbb{Z}$上の$\\zeta(s)$へ移植できないのかを突き止めなければならない。

まず<!--ref:stepanov#sec-41-1|§{n}.1-->[§41.1](#sec-41-1)<!--/ref-->では単根展開の$\\bmod\\, q$次数分離によって$P(X) \\ne 0$と$\\deg P \\le D$を示し（<!--ref:stepanov#lem-41-1|補題 {n}.1-->[補題 41.1](#lem-41-1)<!--/ref-->）、<!--ref:stepanov#sec-41-2|§{n}.2-->[§41.2](#sec-41-2)<!--/ref-->で初等的な一様評価$\\lvert S_1(f)\\rvert \\le (8d + 6)\\sqrt{q}$を導く（<!--ref:stepanov#thm-41-1|定理 {n}.1-->[定理 41.1](#thm-41-1)<!--/ref-->）。ここまでは射影曲線モデルや合同ゼータ関数を使わず、多項式の計算だけで完結する。

続く<!--ref:stepanov#sec-41-3|§{n}.3-->[§41.3](#sec-41-3)<!--/ref-->では<!--ch:curve-models-zeta-->[第36章](./ch36-curves-and-closed-points.md)<!--/ch-->の滑らかな射影モデル（[\`[Poo06]\`](../references/bibliography.md#bib-poo06)）と<!--ref:congruence-zeta#sec-38-1|第{n}章 §{n}.1-->[第38章 §38.1](./ch38-congruence-zeta-and-weil-rh.md#sec-38-1)<!--/ref-->の有理性・関数等式（[\`[Han96]\`](../references/bibliography.md#bib-han96) Theorem 2.4）のもとで全拡大体$\\mathbb{F}_{q^n}$の評価を増幅し、曲線版リーマン予想とハッセ＝ヴェイユ境界を完結させる（<!--ref:stepanov#thm-41-2|定理 {n}.2-->[定理 41.2](#thm-41-2)<!--/ref-->）。最後に<!--ref:stepanov#sec-41-4|§{n}.4-->[§41.4](#sec-41-4)<!--/ref-->で整数$\\mathbb{Z}$への移植を阻む壁を整理し、第VIII部（<!--ch:landau-positivity..primes-in-progressions-->[第42章](./ch42-landau-positivity-and-oscillation.md)〜[第47章](./ch47-nonvanishing-l1-and-dirichlet-theorem.md)<!--/ch-->）以降の戦略へ橋を渡す。

---

<a id="sec-41-1"></a>
## §41.1 単根での展開と非零性

::: prereq
### 多項式環のベズーの等式・既約分解と剰余体による拡大 | <!--ref:polynomial-rings#lem-32-2|第{n}章 §{n}.3 補題 {n}.2-->[第32章 §32.3 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref-->・<!--ref:polynomial-rings#thm-32-1|§{n}.4 定理 {n}.1-->[§32.4 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref-->
$\\mathbb{F}_q[X]$におけるベズーの等式（<!--ref:polynomial-rings#lem-32-2|補題 {n}.2-->[補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (3)）、既約分解の存在（<!--ref:polynomial-rings#thm-32-1|定理 {n}.1-->[定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (2)）、および既約多項式$g(X)$による剰余体$K = \\mathbb{F}_q[X]/(g(X))$の構成（<!--ref:polynomial-rings#thm-32-1|定理 {n}.1-->[定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (1)）。

### 形式微分による単純根判定と標数$p$の$q$乗加法性 | <!--ref:finite-fields#lem-33-1|第{n}章 §{n}.1 補題 {n}.1-->[第33章 §33.1 補題 33.1](./ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref-->
形式微分による単純根判定（<!--ref:finite-fields#lem-33-1|補題 {n}.1-->[補題 33.1](./ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref--> (2)）、および標数$p$の任意の可換環（とくに$K[T]$）で$(\\alpha + T)^q = \\alpha^q + T^q$（$q = p^r$）が成り立つこと（<!--ref:finite-fields#lem-33-1|補題 {n}.1-->[補題 33.1](./ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref--> (3)）。

### 無平方多項式の微分判定 | <!--ref:curve-models-zeta#lem-36-1|第{n}章 §{n}.1 補題 {n}.1-->[第36章 §36.1 補題 36.1](./ch36-curves-and-closed-points.md#lem-36-1)<!--/ref-->
多項式$f \\in \\mathbb{F}_q[X]$が無平方であることと$\\gcd(f, f') = 1$が同値であること（補題 36.1 (1)）。

### 根の個数不等式の非零前提と補助多項式の構成 | <!--ref:hasse-derivatives#thm-39-2|第{n}章 §{n}.3 定理 {n}.2-->[第39章 §39.3 定理 39.2](./ch39-character-sums-and-hasse-derivatives.md#thm-39-2)<!--/ref-->・<!--ref:quadratic-twists-auxiliary#sec-40-3|第{n}章 §{n}.3-->[第40章 §40.3](./ch40-quadratic-twists-and-auxiliary-polynomials.md#sec-40-3)<!--/ref-->・<!--ref:quadratic-twists-auxiliary#thm-40-2|§{n}.5 定理 {n}.2-->[§40.5 定理 40.2](./ch40-quadratic-twists-and-auxiliary-polynomials.md#thm-40-2)<!--/ref-->
$F \\ne 0$の前提のもとでの重複度込み根の個数不等式（<!--ref:hasse-derivatives#thm-39-2|第{n}章 定理 {n}.2-->[第39章 定理 39.2](./ch39-character-sums-and-hasse-derivatives.md#thm-39-2)<!--/ref--> (3)）、および高い重複度を持つ$P(X)$の係数組$(A, B_0) \\ne (0, 0)$の構成。
:::

前章（<!--ref:quadratic-twists-auxiliary#thm-40-2|第{n}章 定理 {n}.2-->[第40章 定理 40.2](./ch40-quadratic-twists-and-auxiliary-polynomials.md#thm-40-2)<!--/ref-->）で構成した係数組$(A, B_0) \\ne (0, 0)$（各$F \\in \\{A, B_0\\}$は$F = 0$または$\\deg_X F < a,\\ \\deg_Y F < b$）から作った1変数多項式$P(X) = A(X, X^q) + f(X)^e B_0(X, X^q)$が、もし恒等零$P(X) = 0$になってしまったら、$\\mathcal{X}_\\sigma$（要素数$N_\\sigma = \\#\\mathcal{X}_\\sigma$）のすべての点$x$で$(X - x)^m \\mid 0$が自明に成り立つため、根の個数不等式$m N_\\sigma \\le \\deg P$（<!--ref:hasse-derivatives#thm-39-2|第{n}章 定理 {n}.2-->[第39章 定理 39.2](./ch39-character-sums-and-hasse-derivatives.md#thm-39-2)<!--/ref--> (3)）は適用できない。

実際、**$f(X)$が単根を持たない場合にはこの破綻が起こりうる**（恒等零になる例がある）。たとえば奇素数冪$q \\ge 5$（よって$a = e = (q - 1)/2 \\ge 2$）と$b \\ge 2$に対し、平方因子を持つ$f(X) = X^2$をとってみよう。このとき$A(X, Y) := Y \\ne 0$（$\\deg_X A = 0 < a,\\ \\deg_Y A = 1 < b$）と$B_0(X, Y) := -X \\ne 0$（$\\deg_X B_0 = 1 < a,\\ \\deg_Y B_0 = 0 < b$）はどちらも非零で次数条件を満たすが、

$$
P(X) = X^q + (X^2)^{(q - 1)/2}(-X) = X^q - X^q = 0
$$

と打ち消し合って恒等零になる。ここで区別しておくべき点が1つある。$f(X)$が無平方（$d = \\deg f \\ge 1$）であれば拡大体における**すべての根が単根**になるが、以下の$P(X) \\ne 0$の証明自体は**拡大体に単根が1個あれば十分**である。たとえば$f(X) = X^2(X - 1)$は無平方ではないものの$X = 1$という単根を持つため非零性の論法自体は成立する（ただし曲線$y^2 = f(x)$の滑らかさのためにも、一般定理では無平方性を仮定し、単根を1つも持たない$f(X) = X^2$のような反例を除外する）。

では、拡大体に単根$\\alpha$があるとき、なぜ$P(X) \\ne 0$が保証されるのだろうか。<!--ref:quadratic-twists-auxiliary#sec-40-3|第{n}章 §{n}.3-->[第40章 §40.3](./ch40-quadratic-twists-and-auxiliary-polynomials.md#sec-40-3)<!--/ref-->で作った$q = 5,\\ f(X) = X,\\ P(X) = (2X + 2X^5) + X^2 \\cdot X$では、単根$\\alpha = 0$の周りで第1項の指数$1, 5$の$5$で割った余りが$\\{0, 1\\}$、第2項の指数$3$の余りが$3 \\in \\{2, 3\\}$に属して重ならなかった。

一般には$\\alpha$は基礎体$\\mathbb{F}_q$に入るとは限らない。たとえば$f(X) = X^2 + 2 \\in \\mathbb{F}_5[X]$は$\\mathbb{F}_5$に根を持たない既約多項式である。しかし拡大体$K = \\mathbb{F}_5[X]/(X^2 + 2)$に移れば根$\\alpha$（$\\alpha^2 = 3 \\in \\mathbb{F}_5$）が見つかり、新変数$T := X - \\alpha$で$X = \\alpha + T$とおくと

$$
\\begin{aligned}
X^5
&= (\\alpha + T)^5 \\\\
&= \\alpha^5 + T^5 = 4\\alpha + T^5
\\end{aligned}
$$

のように標数$5$の加法性で$\\alpha$と$T$が分離する。さらに$f(\\alpha + T) = (\\alpha + T)^2 + 2 = T(2\\alpha + T)$となるため、$f(\\alpha + T)^2 = T^2(2\\alpha + T)^2$を**$T^2$で割った商$(2\\alpha + T)^2$の定数項$4\\alpha^2 = 2 \\ne 0$が消えない**（すなわち$f(\\alpha + T)^2$の$T = 0$における消滅次数はちょうど$2$である）。その結果、$A(\\alpha + T, \\alpha^5 + T^5)$が非零なら最小次数項の指数は$5$を法として$\\{0, 1\\}$に、第2項$f(\\alpha + T)^2 B_0(\\alpha + T, \\alpha^5 + T^5)$が非零なら最小次数項の指数は$5$を法として$\\{2, 3\\}$に属し、互いに相殺できない。これを一般の$q,\\ d$で定式化したのが次の補題である。

<a id="lem-41-1"></a>
> **補題 41.1（無平方多項式に対する補助多項式の非恒等零性）**
> 奇素数冪$q \\ge 3$、$a = e := \\frac{q - 1}{2}$、$b \\ge 1$、および次数$d \\ge 1$の無平方多項式$f \\in \\mathbb{F}_q[X]$を考える。2変数多項式$A, B_0 \\in \\mathbb{F}_q[X, Y]$において、各$F \\in \\{A, B_0\\}$は$F = 0$または$\\deg_X F < a$かつ$\\deg_Y F < b$を満たし、さらに$(A, B_0) \\ne (0, 0)$であるならば、
>
> $$
> P(X) := A(X, X^q) + f(X)^e B_0(X, X^q) \\in \\mathbb{F}_q[X]
> $$
>
> は零多項式ではなく（$P(X) \\ne 0$）、その次数は
>
> $$
> \\deg P \\le D := a - 1 + q(b - 1) + ed
> $$
>
> を満たす。

**証明.** **ステップ1（拡大体における$f$の単根$\\alpha$の存在）.** $d = \\deg f \\ge 1$と既約分解の一意性（<!--ref:polynomial-rings#thm-32-1|第{n}章 定理 {n}.1-->[第32章 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (2)）により、$f$は$\\mathbb{F}_q[X]$においてモニックな既約因子$g(X)$（$\\deg g \\ge 1$）を持つ。<!--ref:polynomial-rings#thm-32-1|第{n}章 定理 {n}.1-->[第32章 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (1)で構成した剰余体$K := \\mathbb{F}_q[X]/(g(X))$（$\\mathbb{F}_q$の有限拡大体）において、剰余類$\\alpha := X + (g(X)) \\in K$は$g(\\alpha) = 0$したがって$f(\\alpha) = 0$を満たす。

さらに$f$は無平方なので<!--ref:curve-models-zeta#lem-36-1|第{n}章 補題 {n}.1-->[第36章 補題 36.1](./ch36-curves-and-closed-points.md#lem-36-1)<!--/ref--> (1)より$\\gcd(f, f') = 1$であり、多項式環のベズーの等式（<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (3)）から$u(X)f(X) + v(X)f'(X) = 1$を満たす$u, v \\in \\mathbb{F}_q[X]$が存在する。$K$で$X = \\alpha$を代入すれば$v(\\alpha)f'(\\alpha) = 1$となるため、$f'(\\alpha) \\ne 0$すなわち$\\alpha$は$f$の単根である（<!--ref:finite-fields#lem-33-1|第{n}章 補題 {n}.1-->[第33章 補題 33.1](./ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref--> (2)）。

新しい不定元$T$に対し$X = \\alpha + T$とおき、多項式$f(\\alpha + T) \\in K[T]$を$T$のべきで展開すると、$f(\\alpha) = 0$かつ$T$の1次係数が$f'(\\alpha) \\ne 0$であるから、ある多項式$h(T) \\in K[T]$を用いて

$$
\\begin{aligned}
f(\\alpha + T) &= T\\,h(T), \\\\
h(0) &= f'(\\alpha) \\ne 0
\\end{aligned}
$$

と書ける。よって$e$乗すると$f(\\alpha + T)^e = T^e h(T)^e$であり、$K$は体ゆえ$h(0)^e = f'(\\alpha)^e \\ne 0$が成り立つ。

**ステップ2（平行移動と指数$i + qj$の分離）.** $K$は標数$p$の体かつ$q = p^r$なので、標数$p$の可換環$K[T]$に対する二項べき公式（<!--ref:finite-fields#lem-33-1|第{n}章 補題 {n}.1-->[第33章 補題 33.1](./ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref--> (3)）により$(\\alpha + T)^q = \\alpha^q + T^q$が成り立つ。そこで2変数多項式環$K[T, Y_1]$において

$$
\\begin{aligned}
\\widetilde{A}(T, Y_1) &:= A(\\alpha + T,\\ \\alpha^q + Y_1), \\\\
\\widetilde{B}_0(T, Y_1) &:= B_0(\\alpha + T,\\ \\alpha^q + Y_1)
\\end{aligned}
$$

を定義する。係数体を$K$へ拡大して$A, B_0 \\in \\mathbb{F}_q[X, Y] \\subset K[X, Y]$とみなせば、代入写像$K[X, Y] \\to K[T, Y_1]$（$X \\mapsto \\alpha + T,\\ Y \\mapsto \\alpha^q + Y_1$）は逆写像$T \\mapsto X - \\alpha,\\ Y_1 \\mapsto Y - \\alpha^q$を持つ環同型であり、単項式$X^i Y^j \\mapsto (\\alpha + T)^i(\\alpha^q + Y_1)^j$の展開から次数上界も保たれる。よって$(\\widetilde{A}, \\widetilde{B}_0) \\ne (0, 0)$であり、各$\\widetilde{F} \\in \\{\\widetilde{A}, \\widetilde{B}_0\\}$は$\\widetilde{F} = 0$または$\\deg_T \\widetilde{F} < a$かつ$\\deg_{Y_1} \\widetilde{F} < b$を満たす。

ここで$\\widetilde{A}(T, Y_1) = \\sum_{i=0}^{a-1}\\sum_{j=0}^{b-1} \\tilde{c}_{i,j} T^i Y_1^j$と書き、$Y_1 = T^q$を代入すると

$$
\\widetilde{A}(T, T^q) = \\sum_{i=0}^{a - 1}\\sum_{j=0}^{b - 1} \\tilde{c}_{i,j} T^{i + qj} \\in K[T]
$$

を得る。この和に現れる指数$i + qj$（$0 \\le i \\le a - 1,\\ 0 \\le j \\le b - 1$）を見ると、$0 \\le i < a = \\frac{q - 1}{2} < q$ゆえ、整数$i + qj$を$q$で割った商$j$と余り$i$はただ1通りに定まる。すなわち相異なる組$(i, j)$から得られる指数$i + qj$はすべて相異なる。したがって$\\widetilde{A} \\ne 0$ならば非零係数$\\tilde{c}_{i,j}$を持つ項同士が同類項として相殺することはなく、$\\widetilde{A}(T, T^q) \\ne 0$である。さらに$T = 0$における消滅次数（最小次数項の指数）を$v_A := \\operatorname{ord}_T\\bigl(\\widetilde{A}(T, T^q)\\bigr)$とおけば、ある$0 \\le i_A \\le a - 1$により$v_A \\equiv i_A \\pmod q$となる。

まったく同様に、もし$\\widetilde{B}_0 \\ne 0$ならば$\\widetilde{B}_0(T, T^q) \\ne 0$であり、その$T = 0$における消滅次数$v_{B_0}$は$v_{B_0} \\equiv i_B \\pmod q$（$0 \\le i_B \\le a - 1$）を満たす。

**ステップ3（$\\bmod\\, q$での消滅次数の非重複と次数上界）.** 平行移動$X = \\alpha + T$のもとで

$$
P(\\alpha + T) = \\widetilde{A}(T, T^q) + T^e h(T)^e \\widetilde{B}_0(T, T^q) \\in K[T]
$$

が成り立つ。$(\\widetilde{A}, \\widetilde{B}_0) \\ne (0, 0)$よりまず片方が零の場合を確認する：$\\widetilde{A} = 0$かつ$\\widetilde{B}_0 \\ne 0$のときは整域$K[T]$で$T^e h(T)^e \\ne 0$かつ$\\widetilde{B}_0(T, T^q) \\ne 0$ゆえ$P(\\alpha + T) \\ne 0$であり、$\\widetilde{A} \\ne 0$かつ$\\widetilde{B}_0 = 0$のときは$P(\\alpha + T) = \\widetilde{A}(T, T^q) \\ne 0$である。

$\\widetilde{A} \\ne 0$かつ$\\widetilde{B}_0 \\ne 0$のときは、$h(0)^e \\ne 0$より第2項$T^e h(T)^e \\widetilde{B}_0(T, T^q)$も零ではなく、$T = 0$における消滅次数は$v_2 := e + v_{B_0}$となる。ところが$e = a = \\frac{q - 1}{2}$および$0 \\le i_B \\le a - 1$より$e \\le e + i_B \\le e + a - 1 = q - 2 < q$であるから、$v_2$を$q$で割った余りは$I_2 := \\{e, e + 1, \\dots, e + a - 1\\}$に属する。一方$v_A$を$q$で割った余り$i_A$は$I_1 := \\{0, 1, \\dots, a - 1\\}$に属し、$a - 1 < e$ゆえ2つの剰余集合$I_1, I_2$は互いに素である<!--mn:mn-41-1-->。したがって$v_A \\ne v_2$であり、$P(\\alpha + T)$における$T^{\\min(v_A, v_2)}$の係数は打ち消し合わず非零となるため、$P(\\alpha + T) \\ne 0$すなわち$P(X) \\ne 0$が従う。

::: margin mn-41-1 | なぜ$a = e = (q - 1)/2$を選んだか | 2つの剰余集合$I_1, I_2$は互いに素である
$X = \\alpha + T$とおいたあと、$\\widetilde{A}(T, T^q)$と$f(\\alpha + T)^e \\widetilde{B}_0(T, T^q)$がそれぞれ非零の場合に限り消滅次数が定まり、その$q$で割った余りが重ならない2つの区間$I_1 = \\{0, \\dots, a - 1\\}$と$I_2 = \\{e, \\dots, e + a - 1\\}$に属します（$h(T)^e$の高次項があるため、$f(\\alpha + T)^e \\widetilde{B}_0(T, T^q)$のすべての項の指数がこの範囲に収まるわけではありません）。$\\{0, \\dots, q - 1\\}$の中で$I_1$と$I_2$が重ならない最大幅の選択が$a = e = (q - 1)/2$（$a + e = q - 1$）です。
:::

最後に次数の上界は、$A(X, X^q) = \\sum_{j=0}^{b-1} A_j(X) X^{qj}$の各非零項が次数$(a - 1) + q(b - 1)$以下、$f(X)^e B_0(X, X^q)$の各非零項が次数$ed + (a - 1) + q(b - 1)$以下であることから、$\\deg P \\le a - 1 + q(b - 1) + ed = D$を得る。$\\blacksquare$

ここまでで、$a = e = \\frac{q - 1}{2}$および$A, B_0$のうち零でないものそれぞれに対する$\\deg_X < a,\\ \\deg_Y < b$という<!--ref:stepanov#lem-41-1|補題 {n}.1-->[補題 41.1](#lem-41-1)<!--/ref-->の次数制限のもとでは、$f$の無平方性と$(A, B_0) \\ne (0, 0)$から常に$1$変数多項式$P(X) \\ne 0$および次数上界$\\deg P \\le D$が従うことが証明できた。次節ではこれを<!--ref:hasse-derivatives#thm-39-2|第{n}章 §{n}.3 定理 {n}.2-->[第39章 §39.3 定理 39.2](./ch39-character-sums-and-hasse-derivatives.md#thm-39-2)<!--/ref--> (3)の根の個数不等式へ代入し、二次指標和の平方根評価を導く。

---

<a id="sec-41-2"></a>
## §41.2 二次指標和の平方根評価

::: prereq
### 二次指標和表示と根の個数不等式 | <!--ref:hasse-derivatives#thm-39-2|第{n}章 §{n}.3 定理 {n}.2-->[第39章 §39.3 定理 39.2](./ch39-character-sums-and-hasse-derivatives.md#thm-39-2)<!--/ref-->・<!--ref:quadratic-twists-auxiliary#def-40-1|第{n}章 §{n}.1 定義 {n}.1-->[第40章 §40.1 定義 40.1](./ch40-quadratic-twists-and-auxiliary-polynomials.md#def-40-1)<!--/ref-->・<!--ref:quadratic-twists-auxiliary#thm-40-1|§{n}.2 定理 {n}.1-->[§40.2 定理 40.1](./ch40-quadratic-twists-and-auxiliary-polynomials.md#thm-40-1)<!--/ref-->
整数値二次指標$\\chi_2$、$N_1^{\\mathrm{aff}} = q + S_1(f)$の表示、および非零多項式に対する重複度込み根の個数不等式（<!--ref:hasse-derivatives#thm-39-2|第{n}章 定理 {n}.2-->[第39章 定理 39.2](./ch39-character-sums-and-hasse-derivatives.md#thm-39-2)<!--/ref--> (3)）。

### 補助多項式の構成・非零性と次数上界 | <!--ref:quadratic-twists-auxiliary#sec-40-2|第{n}章 §{n}.2-->[第40章 §40.2](./ch40-quadratic-twists-and-auxiliary-polynomials.md#sec-40-2)<!--/ref-->・<!--ref:quadratic-twists-auxiliary#sec-40-3|§{n}.3-->[§40.3](./ch40-quadratic-twists-and-auxiliary-polynomials.md#sec-40-3)<!--/ref-->・<!--ref:quadratic-twists-auxiliary#thm-40-2|§{n}.5 定理 {n}.2-->[§40.5 定理 40.2](./ch40-quadratic-twists-and-auxiliary-polynomials.md#thm-40-2)<!--/ref-->・<!--ref:stepanov#lem-41-1|§{n}.1 補題 {n}.1-->[§41.1 補題 41.1](#lem-41-1)<!--/ref-->
点集合$\\mathcal{X}_0, \\mathcal{X}_+, \\mathcal{X}_-$の要素数$Z, N_+, N_-$と恒等式$\\sigma S_1(f) = 2N_\\sigma - q + Z$、条件$U > E$のもとでの高い重複度を持つ補助多項式の構成、および無平方条件のもとでの$P(X) \\ne 0$と$\\deg P \\le D$。
:::

いよいよ<!--ref:quadratic-twists-auxiliary#thm-40-2|第{n}章 定理 {n}.2-->[第40章 定理 40.2](./ch40-quadratic-twists-and-auxiliary-polynomials.md#thm-40-2)<!--/ref-->（重複度の存在）と<!--ref:stepanov#lem-41-1|補題 {n}.1-->[補題 41.1](#lem-41-1)<!--/ref-->（非零性と次数上界）を合わせて、奇標数の二重被覆に対する初等的な平方根評価を導こう。符号$\\sigma = +1$と$\\sigma = -1$に対して補助多項式$P_+(X),\\ P_-(X)$を別々に構成すること、そして$q \\in \\{3, 5, 7\\}$の小素数冪を自明評価で漏らさず処理することが要点である。

<a id="thm-41-1"></a>
> **定理 41.1（無条件：二次指標和とアフィン有理点個数の平方根評価）**
> 任意の奇素数冪$q \\ge 3$と、次数$d \\ge 1$の任意の無平方多項式$f \\in \\mathbb{F}_q[X]$に対して、二次指標和$S(f) := S_1(f) = \\sum_{x \\in \\mathbb{F}_q} \\chi_2(f(x))$および曲線$y^2 = f(x)$の$\\mathbb{F}_q$-アフィン有理点個数$N_1^{\\mathrm{aff}} = q + S_1(f)$（<!--ref:quadratic-twists-auxiliary#thm-40-1|第{n}章 定理 {n}.1-->[第40章 定理 40.1](./ch40-quadratic-twists-and-auxiliary-polynomials.md#thm-40-1)<!--/ref--> (1)）は次を満たす：
>
> 1. **一般の釣り合い評価**
>    $a = e := \\frac{q - 1}{2}$のもとで、整数$1 \\le m \\le q$と$b \\ge 1$が<!--ref:quadratic-twists-auxiliary#thm-40-2|第{n}章 定理 {n}.2-->[第40章 定理 40.2](./ch40-quadratic-twists-and-auxiliary-polynomials.md#thm-40-2)<!--/ref-->の条件$U = 2ab > E = m(a + b - 1) + (d - 1)\\frac{m(m - 1)}{2}$を満たすとき、$D := a - 1 + q(b - 1) + ed$、$B := 2\\lfloor D/m\\rfloor - q + d$、および$\\mathbb{F}_q$内の$f$の根の個数$Z := R_0 = \\#\\{x \\in \\mathbb{F}_q : f(x) = 0\\} \\le d$に対し、
>
>    $$
>    \\begin{aligned}
>    \\lvert S_1(f)\\rvert
>    &\\le 2\\left\\lfloor \\frac{D}{m}\\right\\rfloor - q + Z \\\\
>    &\\le B = 2\\left\\lfloor \\frac{D}{m}\\right\\rfloor - q + d \\\\
>    &\\le \\frac{2D}{m} - q + d.
>    \\end{aligned}
>    $$
>
> 2. **一様な明示的平方根評価**
>    すべての奇素数冪$q \\ge 3$と次数$d \\ge 1$に対して一様に
>
>    $$
>    \\bigl\\lvert N_1^{\\mathrm{aff}} - q\\bigr\\rvert = \\lvert S_1(f)\\rvert \\le (8d + 6)\\sqrt{q}
>    $$
>
>    が成り立つ。

**証明.** **(1)** <!--ref:quadratic-twists-auxiliary#sec-40-2|第{n}章 §{n}.2-->[第40章 §40.2](./ch40-quadratic-twists-and-auxiliary-polynomials.md#sec-40-2)<!--/ref-->で定めた分割$\\mathbb{F}_q = \\mathcal{X}_0 \\sqcup \\mathcal{X}_+ \\sqcup \\mathcal{X}_-$の要素数$Z = R_0$、$N_+ = R_+$、$N_- = R_-$は$Z + N_+ + N_- = q$かつ$S_1(f) = N_+ - N_-$を満たすため、各符号$\\sigma \\in \\{+1, -1\\}$について$\\sigma S_1(f) = 2N_\\sigma - q + Z$が成り立つ。

そこで各符号$\\sigma \\in \\{+1, -1\\}$を固定するごとに、**$\\sigma = +1$と$\\sigma = -1$に対して別々に**<!--ref:quadratic-twists-auxiliary#thm-40-2|第{n}章 定理 {n}.2-->[第40章 定理 40.2](./ch40-quadratic-twists-and-auxiliary-polynomials.md#thm-40-2)<!--/ref-->と<!--ref:stepanov#lem-41-1|補題 {n}.1-->[補題 41.1](#lem-41-1)<!--/ref-->を適用する。これにより、すべての$x \\in \\mathcal{X}_\\sigma$において$(X - x)^m \\mid P_\\sigma(X)$を満たし、しかも$P_\\sigma(X) \\ne 0$かつ$\\deg P_\\sigma \\le D$である多項式$P_\\sigma(X) \\in \\mathbb{F}_q[X]$がそれぞれ構成される。非零多項式の重複度込み根の個数不等式（<!--ref:hasse-derivatives#thm-39-2|第{n}章 定理 {n}.2-->[第39章 定理 39.2](./ch39-character-sums-and-hasse-derivatives.md#thm-39-2)<!--/ref--> (3)）により、

$$
m N_\\sigma \\le \\deg P_\\sigma \\le D
$$

が成り立つ。$N_\\sigma \\in \\mathbb{Z}_{\\ge 0}$かつ$m \\ge 1$ゆえ$N_\\sigma \\le \\lfloor D/m\\rfloor$である。また$f \\ne 0$（$\\deg f = d$）に同じく<!--ref:hasse-derivatives#thm-39-2|第{n}章 定理 {n}.2-->[第39章 定理 39.2](./ch39-character-sums-and-hasse-derivatives.md#thm-39-2)<!--/ref--> (3)を適用すれば$Z \\le d$となるから、

$$
\\begin{aligned}
\\sigma S_1(f)
&= 2N_\\sigma - q + Z \\\\
&\\le 2\\left\\lfloor \\frac{D}{m}\\right\\rfloor - q + Z \\\\
&\\le 2\\left\\lfloor \\frac{D}{m}\\right\\rfloor - q + d = B
\\end{aligned}
$$

を得る。$\\lvert S_1(f)\\rvert = \\max(S_1(f), -S_1(f))$および$\\lfloor D/m\\rfloor \\le D/m$より(1)の不等式がすべて示された。

**(2)** まず**$q \\ge 9$の場合**を示す。<!--ref:quadratic-twists-auxiliary#thm-40-2|第{n}章 定理 {n}.2-->[第40章 定理 40.2](./ch40-quadratic-twists-and-auxiliary-polynomials.md#thm-40-2)<!--/ref-->の指定パラメータ$m = \\lfloor\\sqrt{q}\\rfloor$、$a = e = \\frac{q-1}{2}$、$b = \\lceil m/2\\rceil + 2d + 2$をとると$1 \\le m < q$かつ$U > E$が満たされるから、(1)が適用できる。$\\delta := b - \\frac{m}{2}$とおくと、$m$が偶数のとき$\\delta = 2d + 2$、奇数のとき$\\delta = 2d + \\frac{5}{2}$ゆえ$\\delta \\in [2d + 2, 2d + \\frac{5}{2}]$である。この$\\delta$を用いて$2D$を展開しよう：

$$
\\begin{aligned}
2D
&= 2(a - 1) + 2q(b - 1) + 2ed \\\\
&= (q - 3) + q(m + 2\\delta - 2) + (q - 1)d \\\\
&= qm + (2\\delta + d - 1)q - (d + 3).
\\end{aligned}
$$

両辺を$m > 0$で割って$q$を引くと、

$$
\\frac{2D}{m} - q = (2\\delta + d - 1)\\frac{q}{m} - \\frac{d + 3}{m}
$$

を得る。ここで$q \\ge 9$より$\\sqrt{q} \\ge 3$（よって$1 \\le \\frac{1}{3}\\sqrt{q}$）であるから、

$$
\\begin{aligned}
m
&= \\lfloor\\sqrt{q}\\rfloor > \\sqrt{q} - 1 \\\\
&\\ge \\sqrt{q} - \\frac{1}{3}\\sqrt{q} = \\frac{2}{3}\\sqrt{q},
\\end{aligned}
$$

すなわち$\\frac{q}{m} < \\frac{3}{2}\\sqrt{q}$が成り立つ。さらに$\\delta \\le 2d + \\frac{5}{2}$より$2\\delta + d - 1 \\le 5d + 4$、また$d \\le \\frac{d}{3}\\sqrt{q}$であり、$-\\frac{d+3}{m} < 0$を落とすと、(1)の右辺から

$$
\\begin{aligned}
\\lvert S_1(f)\\rvert
&\\le \\frac{2D}{m} - q + d \\\\
&< (5d + 4)\\frac{3}{2}\\sqrt{q} + \\frac{d}{3}\\sqrt{q} \\\\
&= \\left(\\frac{47}{6}d + 6\\right)\\sqrt{q} \\le (8d + 6)\\sqrt{q}
\\end{aligned}
$$

が得られる。

次に**$q \\in \\{3, 5, 7\\}$の場合**を確かめる。この範囲では三角不等式による自明評価$\\lvert S_1(f)\\rvert \\le \\sum_{x \\in \\mathbb{F}_q} \\lvert\\chi_2(f(x))\\rvert = q - Z \\le q$を用いるだけでよい。実際$q \\le 7$かつ$d \\ge 1$より

$$
\\begin{aligned}
\\lvert S_1(f)\\rvert
&\\le q = \\sqrt{q}\\cdot\\sqrt{q} \\le \\sqrt{7}\\sqrt{q} \\\\
&< 3\\sqrt{q} < 14\\sqrt{q} \\le (8d + 6)\\sqrt{q}
\\end{aligned}
$$

となるため、すべての奇素数冪$q \\ge 3$と次数$d \\ge 1$に対して結論が成立する。$\\blacksquare$

ここで具体的な数値例を手で追って、<!--ref:stepanov#thm-41-1|定理 {n}.1-->[定理 41.1](#thm-41-1)<!--/ref--> (1)のパラメータが実際にどう釣り合うかを確かめよう。素数$q = 1009$と次数$d = 3$の無平方多項式$f(X) = X^3 + 1 \\in \\mathbb{F}_{1009}[X]$をとる。推奨パラメータに従うと$a = e = 504$、$m = \\lfloor\\sqrt{1009}\\rfloor = 31$、$b = \\lceil 31/2\\rceil + 2\\cdot 3 + 2 = 24$となり、

$$
\\begin{aligned}
U &= 2 \\cdot 504 \\cdot 24 = 24192, \\\\
E &= 31(504 + 24 - 1) + (3 - 1)\\frac{31 \\cdot 30}{2} = 17267
\\end{aligned}
$$

から$U - E = 6925 > 0$となる。このとき多項式次数の上界は$D = 503 + 1009 \\cdot 23 + 504 \\cdot 3 = 25222$であり、<!--ref:stepanov#thm-41-1|定理 {n}.1-->[定理 41.1](#thm-41-1)<!--/ref--> (1)の指標和上界は

$$
\\begin{aligned}
B
&= 2\\left\\lfloor\\frac{25222}{31}\\right\\rfloor - 1009 + 3 \\\\
&= 2 \\cdot 813 - 1009 + 3 = 620
\\end{aligned}
$$

となる（$B/\\sqrt{1009} \\approx 19.52$であり、自明界$q = 1009$を下回る；一方、小さい$q$や広い$b$では$B > q$となることもある）。同じ$q = 1009,\\ f(X) = X^3 + 1$に対する実際の二次指標和の値を直接数えると$Z = 3,\\ N_+ = 472,\\ N_- = 534,\\ S_1 = -62$となり、確かに$\\lvert S_1\\rvert = 62 \\le 620$に収まっている。

さらに$m = 31$を固定したまま、条件$U > E$が崩れないぎりぎりの最小値$b = 17$へ動かしてみよう。すると$U = 2 \\cdot 504 \\cdot 17 = 17136$、$E = 31(504 + 17 - 1) + 930 = 17050$となって$U - E = 86 > 0$が保たれ、次数上界は$D = 503 + 1009 \\cdot 16 + 504 \\cdot 3 = 18159$に下がる。その結果、指標和上界は

$$
\\begin{aligned}
B
&= 2\\left\\lfloor\\frac{18159}{31}\\right\\rfloor - 1009 + 3 \\\\
&= 2 \\cdot 585 - 1009 + 3 = 164
\\end{aligned}
$$

（$B/\\sqrt{1009} \\approx 5.16$）まで大きく縮む。

このように$m$と$b$を動かしたとき、成立域$U > E$と指標和上界$B$がどう釣り合うかを次の対話型図解で確かめよう。

<a id="fig-41-01"></a>
::: figure fig-41-01 対話型図解 41.1：ステパノフ法のパラメータの釣り合い
既定設定（$q = 1009,\\ d = 3,\\ m = 31,\\ b = 24$）から成立域$U > E$の最小側（$b = 17$や$m = 26,\\ b = 14$）へ動かすと上界$B$が縮む一方で、$B/\\sqrt{q}$は種数由来の$2g = 2$より大きく残り、$U \\le E$側ではこの方法の次元比較による保証が外れる様子を観察しよう（有限個の例に対する数値確認であり、一般の証明は<!--ref:quadratic-twists-auxiliary#thm-40-2|第{n}章 定理 {n}.2-->[第40章 定理 40.2](./ch40-quadratic-twists-and-auxiliary-polynomials.md#thm-40-2)<!--/ref-->・<!--ref:stepanov#thm-41-1|定理 {n}.1-->[定理 41.1](#thm-41-1)<!--/ref-->による）。
:::

ここまでで、任意の奇素数冪$q$と無平方多項式$f$に対して一様な粗い平方根評価$\\lvert S_1(f)\\rvert \\le (8d + 6)\\sqrt{q}$が得られた。次節ではこれをすべての拡大体$\\mathbb{F}_{q^n}$へ増幅し、粗い定数$8d + 7$を鋭い種数定数$2g$へ研ぎ澄ませて曲線版リーマン予想を完結させる。

---

<a id="sec-41-3"></a>
## §41.3 ヴェイユ予想の特別な場合を証明する——拡大体での評価から鋭い境界へ

::: prereq
### べき級数の収束半径・一致の定理と極の留数 | <!--ref:complex-powers#thm-6-2|第{n}章 §{n}.3 定理 {n}.2-->[第6章 §6.3 定理 6.2](./ch06-holomorphic-and-complex-powers.md#thm-6-2)<!--/ref-->・<!--ref:complex-powers#thm-6-3|定理 {n}.3-->[定理 6.3](./ch06-holomorphic-and-complex-powers.md#thm-6-3)<!--/ref-->・<!--ref:identity-continuation#thm-8-1|第{n}章 §{n}.1 定理 {n}.1-->[第8章 §8.1 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->・<!--ref:residues#thm-9-2|第{n}章 §{n}.2 定理 {n}.2-->[第9章 §9.2 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->・<!--ref:argument-products#lem-10-1|第{n}章 §{n}.1 補題 {n}.1-->[第10章 §10.1 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->
コーシー＝アダマールの公式による収束円板上の正則性、一致の定理、極における発散、および穿孔領域の連結性と有理型関数の対数微分$P_C'/P_C$が零点で非零の留数を持つこと。

### ベズーの等式と拡大体$\\mathbb{F}_{q^n}$の存在 | <!--ref:polynomial-rings#lem-32-2|第{n}章 §{n}.3 補題 {n}.2-->[第32章 §32.3 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref-->・<!--ref:finite-fields#thm-33-1|第{n}章 §{n}.3 定理 {n}.1-->[第33章 §33.3 定理 33.1](./ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref-->
多項式環のベズーの等式（補題 32.2 (3)）と、任意の拡大体$\\mathbb{F}_{q^n}$の存在一意性（定理 33.1 (1), (3)）。

### 二重被覆の射影モデル・無限遠点と合同ゼータ関数 | <!--ref:curve-models-zeta#lem-36-1|第{n}章 §{n}.1 補題 {n}.1-->[第36章 §36.1 補題 36.1](./ch36-curves-and-closed-points.md#lem-36-1)<!--/ref-->・<!--ref:curve-models-zeta#def-36-1|§{n}.2 定義 {n}.1-->[§36.2 定義 36.1](./ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->・<!--ref:curve-models-zeta#prop-36-1|§{n}.3 命題 {n}.1-->[§36.3 命題 36.1](./ch36-curves-and-closed-points.md#prop-36-1)<!--/ref-->・<!--ref:congruence-zeta#thm-38-1|第{n}章 §{n}.1 定理 {n}.1-->[第38章 §38.1 定理 38.1](./ch38-congruence-zeta-and-weil-rh.md#thm-38-1)<!--/ref-->・<!--ref:congruence-zeta#thm-38-2|§{n}.3 定理 {n}.2-->[§38.3 定理 38.2](./ch38-congruence-zeta-and-weil-rh.md#thm-38-2)<!--/ref-->
$y^2 = f(x)$の滑らかな射影モデル$C$（[\`[Poo06]\`](../references/bibliography.md#bib-poo06)、種数$g = \\lfloor(d - 1)/2\\rfloor$）、無限遠点個数$N_n^\\infty$、合同ゼータ関数$Z(C, u) = \\frac{P_C(u)}{(1 - u)(1 - qu)}$の有理性と関数等式（[\`[Han96]\`](../references/bibliography.md#bib-han96) Theorem 2.4）および<!--ref:congruence-zeta#thm-38-1|第{n}章 §{n}.1 定理 {n}.1-->[第38章 §38.1 定理 38.1](./ch38-congruence-zeta-and-weil-rh.md#thm-38-1)<!--/ref--> (4)のべき和表示、ならびに定数倍平方根評価と曲線版RHの同値性（<!--ref:congruence-zeta#thm-38-2|第{n}章 §{n}.3 定理 {n}.2-->[第38章 §38.3 定理 38.2](./ch38-congruence-zeta-and-weil-rh.md#thm-38-2)<!--/ref-->）。

### 拡大体の二次指標和と初等平方根評価 | <!--ref:quadratic-twists-auxiliary#thm-40-1|第{n}章 §{n}.2 定理 {n}.1-->[第40章 §40.2 定理 40.1](./ch40-quadratic-twists-and-auxiliary-polynomials.md#thm-40-1)<!--/ref-->・<!--ref:stepanov#thm-41-1|§{n}.2 定理 {n}.1-->[§41.2 定理 41.1](#thm-41-1)<!--/ref-->
$N_n = q^n + S_n(f) + N_n^\\infty$、および任意の奇素数冪上の無平方多項式に対する$\\lvert S_1(f)\\rvert \\le (8d + 6)\\sqrt{q}$。
:::

前節で得た評価$\\lvert S_1(f)\\rvert \\le (8d + 6)\\sqrt{q}$は、すでに平方根オーダー$\\sqrt{q}$を捉えている。しかし$d = 3$（種数$g = 1$）の場合を見ても、定数$8d + 6 = 30$はハッセ＝ヴェイユ境界の鋭い定数$2g = 2$よりかなり大きい。実際、固定した$d \\ge 3$に対して基礎体$\\mathbb{F}_q$上で条件$U > E$と<!--ref:stepanov#thm-41-1|定理 {n}.1-->[定理 41.1](#thm-41-1)<!--/ref--> (1)の粗い次数上界$D$をそのまま使う方法では、$q \\to \\infty$における一般評価の先頭定数を鋭い$2g$まで下げることはできない（<!--ex:stepanov#exr-41-2|問題 {n}.2-->[問題 41.2](../exercises/ex41.md#exr-41-2)<!--/ex-->）。

さらにアフィン点から射影曲線モデル$C$の有理点個数$N_n = q^n + S_n(f) + N_n^\\infty$へ移ると、無限遠点の個数$N_n^\\infty \\in \\{0, 1, 2\\}$（<!--ref:curve-models-zeta#prop-36-1|第{n}章 命題 {n}.1-->[第36章 命題 36.1](./ch36-curves-and-closed-points.md#prop-36-1)<!--/ref-->）が加わるため、$\\lvert N_n^\\infty - 1\\rvert \\le 1 \\le q^{n/2}$だけの補正が生じる。その結果、指標和の定数$8d + 6$に無限遠点補正の$1$が足され、$\\lvert N_n - (q^n + 1)\\rvert \\le (8d + 7)q^{n/2}$という粗い定数$8d + 7$が現れる。

では、どうしてこの粗い定数$8d + 7$をただの$2g$へ研ぎ澄ませるのだろうか。$d = 3,\\ g = 1$（$8d + 7 = 31$）で仕組みを見てみよう。このとき<!--ref:congruence-zeta#thm-38-1|第{n}章 §{n}.1 定理 {n}.1-->[第38章 §38.1 定理 38.1](./ch38-congruence-zeta-and-weil-rh.md#thm-38-1)<!--/ref--> (3), (4)より$N_n - (q^n + 1) = -(\\alpha_1^n + \\alpha_2^n)$（$\\alpha_1\\alpha_2 = q$）と書ける。もし$n = 1$の評価$\\lvert\\alpha_1 + \\alpha_2\\rvert \\le 31\\sqrt{q}$だけしかなければ、たとえば$\\lvert\\alpha_1\\rvert = 2\\sqrt{q}$という「$\\sqrt{q}$からの2倍のズレ」を否定できない。しかし<!--ref:stepanov#thm-41-1|定理 {n}.1-->[定理 41.1](#thm-41-1)<!--/ref-->の定数$8d + 6$は**有限体の位数$q$に依らず、$f$の次数$d$のみに依存する**ため、各拡大体$\\mathbb{F}_{q^n}$上でも同じ定数で$\\lvert\\alpha_1^n + \\alpha_2^n\\rvert \\le 31 q^{n/2}$が成り立つ。すると仮に$\\lvert\\alpha_1\\rvert = 2\\sqrt{q}$なら$n = 6$の時点で

$$
\\lvert\\alpha_1^6 + \\alpha_2^6\\rvert \\ge \\bigl(2^6 - 2^{-6}\\bigr)q^3 > 63\\,q^3 > 31\\,q^3
$$

となって矛盾してしまう（一般の$\\alpha\\beta = q$に対する増幅計算は<!--ex:stepanov#exr-41-4|問題 {n}.4-->[問題 41.4](../exercises/ex41.md#exr-41-4)<!--/ex-->で追う）。一般の種数$g \\ge 1$では複数の複素数$\\alpha_1^n, \\dots, \\alpha_{2g}^n$が互いに位相を打ち消し合う可能性もあるが、誤差を係数とするべき級数の収束半径と対数微分$R(u) = u P_C'(u)/P_C(u)$の極（分子$P_C(u)$の零点）の位置を比較し、さらに関数等式を合わせれば、どのような打ち消し合いがあってもすべての逆根を$\\lvert\\alpha_j\\rvert = \\sqrt{q}$へ閉じ込めることができる<!--mn:mn-41-2-->。

::: margin mn-41-2 | 拡大体での増幅の仕組み | すべての逆根を$\\lvert\\alpha_j\\rvert = \\sqrt{q}$へ閉じ込めることができる
すべての拡大次数$n \\in \\mathbb{N}$に対する一様評価$\\lvert N_n - (q^n + 1)\\rvert \\le (8d + 7)q^{n/2}$に$n$乗根をとると、定数因子が$(8d + 7)^{1/n} \\to 1$（$n \\to \\infty$）と消え去り、誤差の母関数の収束半径が$q^{-1/2}$以上であることが従います。これを有理関数$R(u) = u P_C'(u)/P_C(u)$の極（合同ゼータ関数の分子$P_C(u)$の零点）と突き合わせて上界$\\lvert\\alpha_j\\rvert \\le \\sqrt{q}$を導き、さらに関数等式から下界$\\lvert\\alpha_j\\rvert \\ge \\sqrt{q}$も得ることで、定数$8d + 7$が$2g$へ圧縮されます。
:::

以下、<!--ch:congruence-zeta-->[第38章](./ch38-congruence-zeta-and-weil-rh.md)<!--/ch-->の分子多項式$P(u)$は補助多項式$P(X)$と区別して$P_C(u)$と記す（また本節の$R(u) = u P_C'(u)/P_C(u)$は$N_n - (q^n + 1) = -S_n$の母関数$F(u)$に対応する有理関数であり、<!--ref:congruence-zeta#thm-38-2|第{n}章 §{n}.3 定理 {n}.2-->[第38章 §38.3 定理 38.2](./ch38-congruence-zeta-and-weil-rh.md#thm-38-2)<!--/ref-->で$S_n$から定めた$G(u) = -F(u)$および$H(u) = -u P_C'(u)/P_C(u)$とは符号が逆になる）。

<a id="thm-41-2"></a>
> **定理 41.2（奇標数の二重被覆に対する曲線版リーマン予想とハッセ＝ヴェイユ境界）**
> 奇素数冪$q \\ge 3$と次数$d \\ge 1$の無平方多項式$f \\in \\mathbb{F}_q[X]$が定める滑らかな射影曲線モデル$C/\\mathbb{F}_q$（<!--ref:curve-models-zeta#def-36-1|第{n}章 定義 {n}.1-->[第36章 定義 36.1](./ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->、[\`[Poo06]\`](../references/bibliography.md#bib-poo06)、種数$g = \\lfloor(d - 1)/2\\rfloor$）について、次が成り立つ：
>
> 1. **全拡大体上の一様な平方根評価（<!--ref:congruence-zeta#thm-38-1|第{n}章 §{n}.1 定理 {n}.1-->[第38章 §38.1 定理 38.1](./ch38-congruence-zeta-and-weil-rh.md#thm-38-1)<!--/ref-->非依存）**
>    すべての$n \\in \\mathbb{N}$に対して$f$は$\\mathbb{F}_{q^n}[X]$においても次数$d$の無平方多項式であり、
>
>    $$
>    \\begin{aligned}
>    \\bigl\\lvert S_n(f)\\bigr\\rvert &\\le (8d + 6)q^{n/2}, \\\\
>    \\bigl\\lvert N_n - (q^n + 1)\\bigr\\rvert &\\le (8d + 7)q^{n/2}
>    \\end{aligned}
>    $$
>
>    が成り立つ。
> 2. **曲線版リーマン予想と鋭いハッセ＝ヴェイユ境界（<!--ref:congruence-zeta#thm-38-1|第{n}章 §{n}.1 定理 {n}.1-->[第38章 §38.1 定理 38.1](./ch38-congruence-zeta-and-weil-rh.md#thm-38-1)<!--/ref-->・[\`[Han96]\`](../references/bibliography.md#bib-han96)に依存）**
>    合同ゼータ関数$Z(C, u) = \\frac{P_C(u)}{(1 - u)(1 - qu)}$の分子$P_C(u) = \\prod_{j=1}^{2g}(1 - \\alpha_j u)$（$g = 0$のときは$P_C(u) = 1$）の各逆根$\\alpha_j \\in \\mathbb{C}$はすべて
>
>    $$
>    \\lvert\\alpha_j\\rvert = \\sqrt{q} \\qquad (1 \\le j \\le 2g)
>    $$
>
>    を満たす。したがってすべての$n \\in \\mathbb{N}$に対して
>
>    $$
>    \\bigl\\lvert N_n - (q^n + 1)\\bigr\\rvert \\le 2g\\,q^{n/2}
>    $$
>
>    （とくに$n = 1$で$\\lvert N_1 - (q + 1)\\rvert \\le 2g\\sqrt{q}$）が成り立ち、さらに二次指標和についても、奇数$d = 2g + 1$のときは$\\lvert S_n(f)\\rvert \\le (d - 1)q^{n/2}$、偶数$d = 2g + 2$のときは$\\lvert S_n(f)\\rvert \\le (d - 2)q^{n/2} + 1$（いずれの場合も$\\lvert S_n(f)\\rvert \\le (d - 1)q^{n/2}$）が成り立つ。

**証明.** **(1) 拡大体への無平方性の遺伝と一様な粗い評価（合同ゼータ非依存）.** 任意の自然数$n \\in \\mathbb{N}$をとる。$f \\in \\mathbb{F}_q[X]$は$\\mathbb{F}_q$上無平方ゆえ<!--ref:curve-models-zeta#lem-36-1|第{n}章 補題 {n}.1-->[第36章 補題 36.1](./ch36-curves-and-closed-points.md#lem-36-1)<!--/ref--> (1)より$\\gcd(f, f') = 1$であり、ベズーの等式（<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (3)）から$u(X)f(X) + v(X)f'(X) = 1$を満たす$u, v \\in \\mathbb{F}_q[X] \\subset \\mathbb{F}_{q^n}[X]$が存在する。したがって$f$と$f'$は拡大体上の多項式環$\\mathbb{F}_{q^n}[X]$においても次数1以上の共通因子を持てず（もし$h^2 \\mid f$かつ$\\deg h \\ge 1$なら$h \\mid f$かつ$h \\mid f'$より$h \\mid 1$となって矛盾）、$f$はやはり次数$d$の無平方多項式である。$Q := q^n \\ge 3$は奇素数冪であるから、$(\\mathbb{F}_Q, f)$に対して<!--ref:stepanov#thm-41-1|定理 {n}.1-->[定理 41.1](#thm-41-1)<!--/ref--> (2)をそのまま適用でき、

$$
\\bigl\\lvert S_n(f)\\bigr\\rvert \\le (8d + 6)\\sqrt{Q} = (8d + 6)q^{n/2}
$$

を得る（この二次指標和の評価までは<!--ch:curve-models-zeta-->[第36章](./ch36-curves-and-closed-points.md)<!--/ch-->の射影曲線モデルや<!--ch:congruence-zeta-->[第38章](./ch38-congruence-zeta-and-weil-rh.md)<!--/ch-->の合同ゼータ関数に依らず成立する）。さらに<!--ref:curve-models-zeta#def-36-1|第{n}章 定義 {n}.1-->[第36章 定義 36.1](./ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->と<!--ref:quadratic-twists-auxiliary#thm-40-1|第{n}章 定理 {n}.1-->[第40章 定理 40.1](./ch40-quadratic-twists-and-auxiliary-polynomials.md#thm-40-1)<!--/ref--> (1), (2)より$N_n = q^n + S_n(f) + N_n^\\infty$であり、<!--ref:curve-models-zeta#prop-36-1|第{n}章 命題 {n}.1-->[第36章 命題 36.1](./ch36-curves-and-closed-points.md#prop-36-1)<!--/ref-->から$N_n^\\infty \\in \\{0, 1, 2\\}$すなわち$\\lvert N_n^\\infty - 1\\rvert \\le 1 \\le q^{n/2}$が成り立つ。ゆえに三角不等式より

$$
\\begin{aligned}
\\bigl\\lvert N_n - (q^n + 1)\\bigr\\rvert
&= \\bigl\\lvert S_n(f) + (N_n^\\infty - 1)\\bigr\\rvert \\\\
&\\le (8d + 6)q^{n/2} + 1 \\\\
&\\le (8d + 7)q^{n/2}
\\end{aligned}
$$

がすべての$n \\in \\mathbb{N}$について成立する。

**(2) 有理性と関数等式による逆根の確定（<!--ch:congruence-zeta-->[第38章](./ch38-congruence-zeta-and-weil-rh.md)<!--/ch-->を使用）.** **ステップ2-1（低次数$d = 1, 2$すなわち$g = 0$の場合）.** $g = \\lfloor(d - 1)/2\\rfloor = 0$のときは$P_C(u) = 1$（逆根は存在しない）であり、<!--ref:congruence-zeta#thm-38-1|第{n}章 §{n}.1 定理 {n}.1-->[第38章 §38.1 定理 38.1](./ch38-congruence-zeta-and-weil-rh.md#thm-38-1)<!--/ref--> (4)より$N_n = q^n + 1$、すなわち$\\lvert N_n - (q^n + 1)\\rvert = 0 = 2g\\,q^{n/2}$が直ちに成り立つ。このとき$S_n(f) = -(N_n^\\infty - 1)$となり、$d = 1$なら<!--ref:curve-models-zeta#prop-36-1|第{n}章 命題 {n}.1-->[第36章 命題 36.1](./ch36-curves-and-closed-points.md#prop-36-1)<!--/ref-->より$N_n^\\infty = 1$ゆえ$S_n(f) = 0$（$\\le (1 - 1)q^{n/2}$）、$d = 2$なら$N_n^\\infty \\in \\{0, 2\\}$ゆえ$\\lvert S_n(f)\\rvert = 1 \\le (2 - 2)q^{n/2} + 1 \\le q^{n/2}$が成り立つ。

**ステップ2-2（$d \\ge 3$すなわち$g \\ge 1$：母関数の収束半径と有理関数の極による上界$\\lvert\\alpha_j\\rvert \\le \\sqrt{q}$）.** (1)の評価はすべての$n \\in \\mathbb{N}$で$\\lvert N_n - (q^n + 1)\\rvert \\le (8d + 7)q^{n/2}$を与えるから、<!--ref:congruence-zeta#thm-38-2|第{n}章 §{n}.3 定理 {n}.2-->[第38章 §38.3 定理 38.2](./ch38-congruence-zeta-and-weil-rh.md#thm-38-2)<!--/ref-->の同値条件をそのまま適用することもできるが、ここで有理関数の極を通じた機構を直接書き下しておこう。

複素変数$u \\in \\mathbb{C}$に対してべき級数

$$
F(u) := \\sum_{n=1}^{\\infty} \\bigl(N_n - (q^n + 1)\\bigr)u^n
$$

を考える。(1)の評価より$n \\ge 1$に対して係数は$\\lvert N_n - (q^n + 1)\\rvert^{1/n} \\le (8d + 7)^{1/n}\\sqrt{q}$を満たし、$\\lim_{n \\to \\infty}(8d + 7)^{1/n} = 1$であるから、上極限は$\\limsup_{n \\to \\infty}\\lvert N_n - (q^n + 1)\\rvert^{1/n} \\le \\sqrt{q}$となる。したがってコーシー＝アダマールの公式とべき級数の正則性（<!--ref:complex-powers#thm-6-2|第{n}章 定理 {n}.2-->[第6章 定理 6.2](./ch06-holomorphic-and-complex-powers.md#thm-6-2)<!--/ref-->、<!--ref:complex-powers#thm-6-3|定理 {n}.3-->[定理 6.3](./ch06-holomorphic-and-complex-powers.md#thm-6-3)<!--/ref-->）により、$F(u)$の収束半径は少なくとも$q^{-1/2}$以上であり、開円板$D(0, q^{-1/2})$上で正則関数を定める。

一方、<!--ref:congruence-zeta#thm-38-1|第{n}章 定理 {n}.1-->[第38章 定理 38.1](./ch38-congruence-zeta-and-weil-rh.md#thm-38-1)<!--/ref--> (1), (3)より$P_C(0) = 1$かつ$\\deg P_C = 2g$（最高次係数$q^g \\ne 0$）であるため、$P_C(u) = \\prod_{j=1}^{2g}(1 - \\alpha_j u)$の逆根$\\alpha_1, \\dots, \\alpha_{2g}$および$P_C(u)$の零点はすべて$0$ではない。そこで$P_C(u)$の相異なる零点を$u_1, \\dots, u_s \\in \\mathbb{C}^\\times$、各$u_i$の重複度を$m_i \\in \\mathbb{N}$（$\\sum_{i=1}^s m_i = 2g$）とおき、$r_0 := \\min\\bigl(q^{-1/2},\\, \\min_{1 \\le i \\le s}\\lvert u_i\\rvert\\bigr) > 0$と定める。<!--ref:congruence-zeta#thm-38-1|第{n}章 定理 {n}.1-->[第38章 定理 38.1](./ch38-congruence-zeta-and-weil-rh.md#thm-38-1)<!--/ref--> (4)より$N_n - (q^n + 1) = -\\sum_{j=1}^{2g}\\alpha_j^n = -\\sum_{i=1}^s m_i u_i^{-n}$が成り立つから、開円板$D(0, r_0)$上で各幾何級数を項別に加えて

$$
\\begin{aligned}
F(u)
&= -\\sum_{n=1}^{\\infty}\\left(\\sum_{i=1}^{s} m_i u_i^{-n} u^n\\right) \\\\
&= -\\sum_{i=1}^{s} \\frac{m_i u_i^{-1} u}{1 - u_i^{-1} u} \\\\
&= u\\frac{P_C'(u)}{P_C(u)} =: R(u)
\\end{aligned}
$$

が成り立つ。右辺の有理型関数$R(u) = u\\frac{P_C'(u)}{P_C(u)}$について、<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref--> (2)より各零点$u_i$において$P_C'/P_C$は留数$m_i$の1位の極を持ち、したがって$R(u)$は$u_i$において**留数$m_i u_i \\ne 0$の1位の極**を持つ（相異なる零点のあいだで極が相殺することはない）。

今$F(u)$は$D(0, q^{-1/2})$上で正則であり、空でない開円板$D(0, r_0) \\subset D(0, q^{-1/2})$上で$R(u)$と一致している。もし$D(0, q^{-1/2})$内に$R(u)$の極$u_i$が存在すれば、有限個の点を除いた穿孔領域$D(0, q^{-1/2}) \\setminus \\{u_1, \\dots, u_s\\}$は<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref--> (1)により連結であり、その上で一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）から$F(u) = R(u)$が保たれ、<!--ref:residues#thm-9-2|第{n}章 定理 {n}.2-->[第9章 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref--> (2)より$u \\to u_i$で$\\lvert F(u)\\rvert = \\lvert R(u)\\rvert \\to +\\infty$となって$F$の$u_i$での正則性に矛盾する。ゆえにすべての$1 \\le i \\le s$に対して$\\lvert u_i\\rvert \\ge q^{-1/2}$、すなわち各逆根$\\alpha_j$（$1 \\le j \\le 2g$）に対して

$$
\\lvert\\alpha_j\\rvert \\le \\sqrt{q} \\qquad (1 \\le j \\le 2g)
$$

が従う。

**ステップ2-3（関数等式の対称性による下界$\\lvert\\alpha_j\\rvert \\ge \\sqrt{q}$と鋭い境界$2g\\,q^{n/2}$）.** さらに<!--ref:congruence-zeta#thm-38-1|第{n}章 定理 {n}.1-->[第38章 定理 38.1](./ch38-congruence-zeta-and-weil-rh.md#thm-38-1)<!--/ref--> (3)の関数等式による逆根の対称性から、各$\\alpha_j$に対して$q/\\alpha_j$も再び逆根の集合$\\{\\alpha_1, \\dots, \\alpha_{2g}\\}$に属する。したがって$q/\\alpha_j$にも同じ上界$\\lvert q/\\alpha_j\\rvert \\le \\sqrt{q}$が適用でき、$\\lvert\\alpha_j\\rvert \\ge \\sqrt{q}$を得る。上下の不等式を合わせて、すべての$1 \\le j \\le 2g$で$\\lvert\\alpha_j\\rvert = \\sqrt{q}$が確定する。

これを$N_n - (q^n + 1) = -\\sum_{j=1}^{2g}\\alpha_j^n$に代入して三角不等式をとれば、

$$
\\begin{aligned}
\\bigl\\lvert N_n - (q^n + 1)\\bigr\\rvert
&\\le \\sum_{j=1}^{2g} \\lvert\\alpha_j\\rvert^n \\\\
&= 2g\\,q^{n/2}
\\end{aligned}
$$

が得られる。最後に$S_n(f) = \\bigl(N_n - (q^n + 1)\\bigr) - (N_n^\\infty - 1)$を用いると、奇数$d = 2g + 1$のときは<!--ref:curve-models-zeta#prop-36-1|第{n}章 命題 {n}.1-->[第36章 命題 36.1](./ch36-curves-and-closed-points.md#prop-36-1)<!--/ref-->より$N_n^\\infty = 1$ゆえ

$$
\\bigl\\lvert S_n(f)\\bigr\\rvert = \\bigl\\lvert N_n - (q^n + 1)\\bigr\\rvert \\le 2g\\,q^{n/2} = (d - 1)q^{n/2}
$$

であり、偶数$d = 2g + 2$のときは$\\lvert N_n^\\infty - 1\\rvert = 1$ゆえ

$$
\\begin{aligned}
\\bigl\\lvert S_n(f)\\bigr\\rvert
&\\le 2g\\,q^{n/2} + 1 \\\\
&= (d - 2)q^{n/2} + 1 \\le (d - 1)q^{n/2}
\\end{aligned}
$$

となる。$\\blacksquare$

これで、奇標数の有限体上で無平方多項式$f$（次数$d \\ge 1$）が定める二重被覆$y^2 = f(x)$の滑らかな射影モデルに対し、**ヴェイユ予想の特別な場合**（曲線版リーマン予想とハッセ＝ヴェイユ境界）の証明が完結した（<!--ch:curve-models-zeta-->[第36章](./ch36-curves-and-closed-points.md)<!--/ch-->・[\`[Poo06]\`](../references/bibliography.md#bib-poo06) のモデル構成と<!--ref:congruence-zeta#sec-38-1|第{n}章 §{n}.1-->[第38章 §38.1](./ch38-congruence-zeta-and-weil-rh.md#sec-38-1)<!--/ref-->・[\`[Han96]\`](../references/bibliography.md#bib-han96) の有理性・関数等式に基づく）。

ヴェイユ自身は高次元へ予想を広げる前に、標数$2$も含む有限体上の**任意の種数の滑らかな射影幾何学的既約曲線**に対するリーマン予想をすでに証明していた（[\`[Poo17]\`](../references/bibliography.md#bib-poo17) §7.5.1）。手計算の出発点だった$\\mathbb{F}_5$上の$y^2 = x^3 + x + 1$に戻ってその発想をなぞってみると、無限遠点込みで数えた$9$点は、拡大体まで含めた曲線上の点のうち座標を$5$乗するフロベニウス写像$F$で動かない$F(P) = P$の点、すなわち直積上でグラフ$(P, F(P))$が対角線$(P, P)$と出会う$9$か所にほかならない。一般の曲線$C/\\mathbb{F}_q$でも、$F^n(P) = P$の個数$N_n$を直積$C \\times C$上のグラフと対角線の交わりとして捉えたのがヴェイユの証明であったのに対し、本章のステパノフ法は奇標数の二重被覆に絞る代わりに対象の偏りを$1$変数補助多項式の高い重複度と次数比較だけで処理した。一般曲線へ補助多項式法を広げるには関数体のリーマン＝ロッホ空間へ置き換える（章末余白コラムおよび[\`[Bom1973]\`](../references/bibliography.md#bib-bom1973)参照）。

一方、高次元の滑らかな射影多様体に対するヴェイユ予想（ドリーニュによってリーマン予想部分が証明されて完結し、プーネンの[\`[Poo17]\`](../references/bibliography.md#bib-poo17) Theorem 7.4.1・§7.5.7 に整理されている；本書の証明には使わない）では事情が変わる。まず射影平面$\\mathbb{P}^2$の$\\mathbb{F}_{q^n}$-有理点数を手で数えてみると、アフィン平面の$q^{2n}$点と無限遠直線$\\mathbb{P}^1$の$q^n + 1$点の和から$N_n = q^{2n} + q^n + 1$となり、$1$（$i = 0$）と$q^{2n}$（$i = 4$）のあいだに中間スケールの層$q^n$（$i = 2$）がすでに現れる。

一般に高次元では、ゼータ関数は偶数番号$i$の多項式因子を分母、奇数番号$i$の多項式因子を分子に持ち、各層の逆根の目標絶対値は$q^{i/2}$と段階ごとに分かれる。そのため有理点数$N_n$は各層の逆根の$n$乗和に符号$(-1)^i$を付けた交代和となり、単一の上界で残差を抑えるだけでは、一般に異なる層や異符号の相殺を切り分けて各層の大きさを定めることはできない。

---

<a id="sec-41-4"></a>
## §41.4 なぜ有限体の式を整数へ移植できないのか

::: prereq
### 完備化ゼータ関数$\\xi(s)$・リーマン予想と素数誤差の同値性 | <!--ref:functional-equation#thm-14-2|第{n}章 §{n}.2 定理 {n}.2-->[第14章 §14.2 定理 14.2](./ch14-functional-equation-and-xi.md#thm-14-2)<!--/ref-->・<!--ref:zeros#def-17-3|第{n}章 §{n}.5 定義 {n}.3-->[第17章 §17.5 定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->・<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 §{n}.1 定理 {n}.1-->[第31章 §31.1 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->
整関数$\\xi(s)$の対称関数等式、$\\zeta(s)$の非自明零点が無限個存在し臨界帯に分布すること、および両側誤差評価と無零点半平面の同値性。

### 拡大体の包含条件と関数体の積公式・関数等式 | <!--ref:finite-fields#prop-33-1|第{n}章 §{n}.1 命題 {n}.1-->[第33章 §33.1 命題 33.1](./ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref-->・<!--ref:finite-fields#lem-33-1|補題 {n}.1-->[補題 33.1](./ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref-->・<!--ref:frobenius-orbits#thm-34-1|第{n}章 §{n}.2 定理 {n}.1-->[第34章 §34.2 定理 34.1](./ch34-frobenius-orbits.md#thm-34-1)<!--/ref-->・<!--ref:frobenius-function-field#prop-35-1|第{n}章 命題 {n}.1-->[第35章 命題 35.1](./ch35-frobenius-and-polynomial-zeta.md#prop-35-1)<!--/ref-->
有限体上の$x^q = x$、標数$p$の$q$乗加法性、部分体の包含条件$\\mathbb{F}_{q^n} \\subseteq \\mathbb{F}_{q^m} \\iff n \\mid m$、および関数体側の積公式と有理型ゼータ関数。

### ステパノフ法の3段階と二次ひねり | <!--ref:congruence-zeta#thm-38-1|第{n}章 §{n}.1 定理 {n}.1-->[第38章 §38.1 定理 38.1](./ch38-congruence-zeta-and-weil-rh.md#thm-38-1)<!--/ref-->・<!--ref:hasse-derivatives#thm-39-2|第{n}章 §{n}.3 定理 {n}.2-->[第39章 §39.3 定理 39.2](./ch39-character-sums-and-hasse-derivatives.md#thm-39-2)<!--/ref-->・<!--ref:quadratic-twists-auxiliary#thm-40-1|第{n}章 §{n}.2 定理 {n}.1-->[第40章 §40.2 定理 40.1](./ch40-quadratic-twists-and-auxiliary-polynomials.md#thm-40-1)<!--/ref-->・<!--ref:quadratic-twists-auxiliary#thm-40-2|§{n}.5 定理 {n}.2-->[§40.5 定理 40.2](./ch40-quadratic-twists-and-auxiliary-polynomials.md#thm-40-2)<!--/ref-->・<!--ref:stepanov#lem-41-1|§{n}.1 補題 {n}.1-->[§41.1 補題 41.1](#lem-41-1)<!--/ref-->・<!--ref:stepanov#thm-41-1|§{n}.2 定理 {n}.1-->[§41.2 定理 41.1](#thm-41-1)<!--/ref-->・<!--ref:stepanov#thm-41-2|§{n}.3 定理 {n}.2-->[§41.3 定理 41.2](#thm-41-2)<!--/ref-->
合同ゼータ関数の分子多項式と逆根の対、重複度の判定と根の個数不等式、二次ひねりの符号反転条件、次元比較$U > E$による補助構成、単根展開の非零性、および全拡大体での増幅。
:::

ここで本書が高次元を含むヴェイユ予想の一般論へ進まず整数$\\mathbb{Z}$へ戻るのは、有限体上の一般論を広げても整数上のリーマン予想が自動的に解けるわけではなく、むしろこの先の数体側へ持ち込むべき「高い消失・非零性・上下界の比較」という骨格が、二重被覆の証明ですでに揃っているからである。実際、<!--ref:quadratic-twists-auxiliary#thm-40-2|第{n}章 定理 {n}.2-->[第40章 定理 40.2](./ch40-quadratic-twists-and-auxiliary-polynomials.md#thm-40-2)<!--/ref-->から<!--ref:stepanov#thm-41-2|定理 {n}.2-->[定理 41.2](#thm-41-2)<!--/ref-->では、粗い平方根評価までは初等的な仕組みで完結し、次の$3$段階の役割が独立に見えている。

1. **高い重複度を持つ補助構成**
   線形代数の次元比較$U > E$によって非自明な係数組$(A, B_0) \\ne (0, 0)$を選び、そこから$Y = X^q$を代入して得る$1$変数多項式$P(X) = A(X, X^q) + f(X)^e B_0(X, X^q)$が、対象集合$\\mathcal{X}_\\sigma$の全点で重複度$m$以上（$m \\approx \\sqrt{q}$）で消えるようにする。
2. **非恒等零性の独立な保証**
   組$(A, B_0) \\ne (0, 0)$だけでは代入後の$P(X)$が打ち消し合って恒等零になる余地が残るため、消失条件とは独立に、標数$p$の$q$乗加法性と無平方多項式$f$の単根展開による$\\bmod\\, q$次数分離で$P(X) \\ne 0$を保証する。
3. **上下界の比較と拡大体での増幅**
   $P(X) \\ne 0$のもとで根の個数不等式$m N_\\sigma \\le \\deg P$から消失下界と次数上界を比べて粗い平方根評価までは初等的に導き、そこから定数を$2g$へ絞る段階では<!--ref:congruence-zeta#thm-38-1|第{n}章 §{n}.1 定理 {n}.1-->[第38章 §38.1 定理 38.1](./ch38-congruence-zeta-and-weil-rh.md#thm-38-1)<!--/ref-->を要し、全拡大体$\\mathbb{F}_{q^n}$の評価を$R(u) = u P_C'(u)/P_C(u)$の極と逆根の対に結びつける。

とはいえ、本章の多項式$A(X, X^q) + f(X)^e B_0(X, X^q)$の議論をそのまま整数$\\mathbb{Z}$上の$\\zeta(s)$へ持ち込むことはできない。**有限体上の多項式環$\\mathbb{F}_q[X]$や$\\bmod\\, p$の式を大域的な整数環$\\mathbb{Z}$へ直接移植できない**主な障壁は、次の4点にある。

<a id="table-41-1"></a>

| 比較項目 | 有限体上の多項式環（$\\mathbb{F}_q[X]$） | 整数の世界（$\\mathbb{Z}$・$\\mathbb{Q}$） | 整数上での構造的障壁 |
| :--- | :--- | :--- | :--- |
| 基礎の対称性 | $q$乗写像$x \\mapsto x^q$（$(u + v)^q = u^q + v^q$かつ基礎体上で$x^q = x$） | 数体の有限ガロア拡大で上の素点を選べば不分岐素点のフロベニウス元は定まるが、$q > 1$で整数環の$q$乗写像は加法的でない | 整数環での$q$乗の加法性と有限体の点の一律な関係式$x^q = x$が失われる |
| 高い重複度の作り方 | すべての$0 \\le k < m$でのハッセ微分$D^{(k)}P(x) = 0$と$(X - x)^m \\mid P$ | 標数$0$の多項式にも微分はあるが素数の集まりを1つの多項式次数で束ねられない | 多項式次数ではなく素イデアル冪による可除性等の別機構が必要 |
| 非零性と下界の保証 | 単根$\\alpha$での$(\\alpha + T)^q = \\alpha^q + T^q$と$\\bmod\\, q$次数分離で$P \\ne 0$を保証 | 標数$0$の環では$q$乗の分離恒等式が成立しない | 非零性（線形独立性）の根拠と、算術的可除性に基づく大きさの下界が別途必要 |
| ゼータ関数の形 | 多項式分子$P_C(u)$（有限次数$2g$）と拡大体族$\\mathbb{F}_{q^n}$（共通の代数閉包内で$n \\mid m$のとき入れ子） | 超越的整関数$\\xi(s)$（無限個の非自明零点） | 種数固定のまま基礎体を拡大して$R(u)$の極（$P_C$の零点）と関数等式で挟む仕組みがない |

標数$0$の多項式にも微分は存在し、数体の有限ガロア拡大でも不分岐素点の上の素点を選べばフロベニウス元が定まる。それにもかかわらず整数環$\\mathbb{Z}$上で同じ手法が動かないのは、まず$q > 1$のとき$\\mathbb{Z}$では$(1 + 1)^q = 2^q \\ne 2 = 1^q + 1^q$となるように**整数環の$q$乗写像が加法的でなく、有限体の全点が満たす$x^q = x$という一律の関係も失われる**ためである。

また多項式環$\\mathbb{F}_q[X]$では単根展開の非重複性が$P \\ne 0$（非零性）を導き、次数上界との比較が点数評価へ直結したのに対し、整数上の構成では対象が零でないことと、素数冪の整除性など算術的可除性から導かれる大きさの下界とを混同せずに別立てで証明する必要がある。

さらに共通の代数閉包の中で考えた$\\mathbb{F}_{q^n}$は、$n \\mid m$のときに限り$\\mathbb{F}_{q^n} \\subseteq \\mathbb{F}_{q^m}$と入れ子になる拡大体族であり、固定した種数$g$の曲線に対して全$n \\in \\mathbb{N}$の評価を$R(u) = u P_C'(u)/P_C(u)$の極（分子$P_C(u)$の零点）と比較して上界を得て、さらに関数等式で下界も導く<!--ref:stepanov#thm-41-2|定理 {n}.2-->[定理 41.2](#thm-41-2)<!--/ref--> (2)の増幅機構は、$\\mathbb{Q}$上の$\\zeta(s)$にはそのままの対応物がない。

それでも、「高い可除性を備えた有限次元の補助構成を作り、解析的な上界と算術的な非零・下界を組み合わせて平方根スケールの評価を引き出す」という設計思想自体は形を変えて後続の章へ引き継がれる（なお閉点とフロベニウスの対応については<!--ch:appendix-->[巻末補遺](./appendix.md)<!--/ch-->で案内する）。

もう1つ、次章への橋渡しとして確かめておきたいのが「片側評価」の扱いである。<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 §{n}.1 定理 {n}.1-->[第31章 §31.1 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->では、$x \\ge 2$での**両側からの絶対値評価**$\\lvert\\psi(x) - x\\rvert \\le C x^{\\Theta_0}(\\log x)^2$を仮定して無零点半平面$\\operatorname{Re}(s) > \\Theta_0$を導いた。有限体でも一つの補助多項式が直接与えたのは片側の上界だったが、<!--ref:stepanov#thm-41-1|定理 {n}.1-->[定理 41.1](#thm-41-1)<!--/ref-->の証明では$\\sigma = +1, -1$それぞれで別の補助多項式を構成し、各符号の集合に別々に上界を当てたことで両側評価を得ている。なお基礎体で一つ固定した非平方元$c \\in \\mathbb{F}_q$では$S_n(cf) = (-1)^n S_n(f)$（<!--ref:quadratic-twists-auxiliary#thm-40-1|第{n}章 §{n}.2 定理 {n}.1-->[第40章 §40.2 定理 40.1](./ch40-quadratic-twists-and-auxiliary-polynomials.md#thm-40-1)<!--/ref--> (3)）となって奇数次拡大でしか符号が反転しないものの、各拡大体$\\mathbb{F}_{q^n}$ごとに非平方元$c_n$を選び直して$f$と$c_n f$の平方元集合を比べるのは、数学的にはこの符号の入れ替えと同じ見方である。

これに対し、整数環$\\mathbb{Z}$上の素数誤差には符号を丸ごと裏返す対称性がなく、後半の議論が直接与えるのも和の**上側からの片側評価**だけである。しかし十分大きな$x$で$\\psi(x) - x \\le C x^\\theta$（$C > 0,\\ 0 < \\theta < 1$）と上から抑えただけでは、反対側にどれほど大きな負の値が現れても不等式自体は破れない。大きな負の値がいくらあってもよい情報だけで、本当に零点の位置を縛り切れるのだろうか。

そこで定数$C_1 > 0$を取り直した**差の非負性**$C_1 x^\\theta - (\\psi(x) - x) \\ge 0$（$x \\ge 1$）に注目する。非負関数のメリン積分や非負係数ディリクレ級数は、**有限な収束軸$\\sigma_c$を持つとき実境界点$s = \\sigma_c$を越えて正則延長できない**（その実境界点で値が発散するとは限らず、また実軸区間$(\\theta, \\infty)$上に極がないことは別に確かめる必要がある）。次章<!--ch:landau-positivity-->[第42章](./ch42-landau-positivity-and-oscillation.md)<!--/ch-->ではこの**ランダウの正値性定理**を証明し、実軸上の確認と合わせて半平面$\\operatorname{Re}(s) > \\theta$の零点を排除する道を開く。

::: tip ここを覚えておこう（後の章への伏線）：片側評価の理由から目標条件とその達成へ
$\\mathbb{F}_5$上の$P(X) = 2X(X - 1)^2(X - 4)^2$（<!--ref:quadratic-twists-auxiliary#sec-40-3|第{n}章 §{n}.3-->[第40章 §40.3](./ch40-quadratic-twists-and-auxiliary-polynomials.md#sec-40-3)<!--/ref-->）で確かめた「高い消失・$0$に潰れない保証・上界との比較」という骨格は、この先の整数の議論では次の$3$つの節目へとつながります（以下は予告であり、各結論の証明は該当章で行います）。

1. **片側だけで足りる理由を探る（<!--ch:landau-positivity-->[第42章](./ch42-landau-positivity-and-oscillation.md)<!--/ch-->）**
   素数の誤差は正負の両側に揺れますが、次章<!--ch:landau-positivity-->[第42章](./ch42-landau-positivity-and-oscillation.md)<!--/ch-->ではランダウの正値性定理により、上からの片側評価だけで零点の位置を縛れる理由を証明します。続く<!--ch:smoothed-reduction-->[第43章](./ch43-landau-theorem-and-smoothed-reduction.md)<!--/ch-->では長い窓区間$[Y, Y^{3/2}]$上の平滑化残差による別経路の片側帰着（[\`[Rub26]\`](../references/bibliography.md#bib-rub26)）も確かめます。
2. **一般化リーマン予想をひねった素数冪和の片側条件へ帰着する（<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->）**
   割り算の余りごとの素数を扱うディリクレ指標と関数等式を整えたうえで、<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->では短縮版（[\`[Ser26]\`](../references/bibliography.md#bib-ser26)）に沿って、ディリクレ$L$関数の一般化リーマン予想（および法$1$の自明指標にあたる$\\zeta(s)$のリーマン予想）を、特定の合同類と実二次指標でひねった素数冪残差$R_{q_0}(x)$の片側上界条件へと帰着します。
3. **独立性と上限・下限から条件を満たして導く（<!--ch:grh-rh-completion-->[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->）**
   数体で割れないまま残る素数の可除性と格子の保型形式を舞台に、原版の形式証明・概説ノート（[\`[Alp26]\`](../references/bibliography.md#bib-alp26)）および短縮版（[\`[Ser26]\`](../references/bibliography.md#bib-ser26)）の諸評価を入力として用い、十分な本数の一次独立な組を確保します。

   さらにその組を送った先で体積を測り、どの測り方にも通用する上界と分母を払うための費用を合わせた量を上下から挟むことで、<!--ch:grh-rh-completion-->[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->で<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->の片側条件を満たし、ディリクレ$L$関数の一般化リーマン予想と$\\zeta(s)$のリーマン予想を導きます。
:::

---

<a id="sec-41-5"></a>
## §41.5 演習問題

---

<a id="col-41-01"></a>
::: info 章末余白コラム：ステパノフとボンビエリ——補助多項式による初等的証明の展開
#### 1. 補助多項式法とステパノフの1969年論文

多数の条件を満たす補助多項式を作り、消滅の度合いと次数の上界を比べる手法は、本書では実数の有理数近似を扱うディオファントス近似と共通する発想の比較対象として理解できる。

1969年、セルゲイ・ステパノフは、代数幾何の高度なコホモロジー理論を用いることなく、多項式環と微分操作だけを用いて**有限素体$\\mathbb{F}_p$**上の超楕円曲線型の方程式$y^2 = f(x)$に対する有理点個数の平方根評価を与えた（[\`[Ste1969]\`](../references/bibliography.md#bib-ste1969)）。その後、高階微分によるこの発想は**ヴォルフガング・シュミット**（Wolfgang Schmidt）によって一般の曲線へ拡張された。

#### 2. ボンビエリの1973年ブルバキ講演と本章の再構成

続いて1973年6月に講演され、1974年に刊行された**エンリコ・ボンビエリ**（Enrico Bombieri）のブルバキ・セミナー講演録（Exposé 430、[\`[Bom1973]\`](../references/bibliography.md#bib-bom1973), pp. 234–235）は、ステパノフの特殊例とシュミットによる一般の場合を紹介したうえで、同じ補助構成の発想を用いながらも微分や高階微分を避け、関数体上のリーマン＝ロッホ空間によって一般の有限体$\\mathbb{F}_q$上の滑らかな射影曲線に対するハッセ＝ヴェイユ境界を簡潔に証明した。

このように歴史的には微分を用いる先行手法（ステパノフ、シュミット）と、微分を避けるボンビエリの講演での議論が区別される。前章の<!--ref:quadratic-twists-auxiliary#thm-40-2|第{n}章 §{n}.5 定理 {n}.2-->[第40章 §40.5 定理 40.2](./ch40-quadratic-twists-and-auxiliary-polynomials.md#thm-40-2)<!--/ref-->および本章の<!--ref:stepanov#lem-41-1|§{n}.1 補題 {n}.1-->[§41.1 補題 41.1](#lem-41-1)<!--/ref-->・<!--ref:stepanov#thm-41-1|§{n}.2 定理 {n}.1-->[§41.2 定理 41.1](#thm-41-1)<!--/ref-->で扱った2ブロック形$P(X) = A(X, X^q) + f(X)^e B_0(X, X^q)$と明示パラメータ$b = \\lceil m/2\\rceil + 2d + 2$、一様定数$(8d + 6)\\sqrt{q}$までの定式化は、リーマン＝ロッホの定理を仮定せず学部線形代数と1変数多項式のハッセ微分だけで完結するように組んだ**本書の初等的再構成**である。一方、定数を$2g$へ精密化する<!--ref:stepanov#thm-41-2|定理 {n}.2-->[定理 41.2](#thm-41-2)<!--/ref--> (2)では、<!--ch:curve-models-zeta-->[第36章](./ch36-curves-and-closed-points.md)<!--/ch-->の滑らかな射影曲線モデル（[\`[Poo06]\`](../references/bibliography.md#bib-poo06)）および<!--ref:congruence-zeta#sec-38-1|第{n}章 §{n}.1-->[第38章 §38.1](./ch38-congruence-zeta-and-weil-rh.md#sec-38-1)<!--/ref-->の合同ゼータ関数の有理性・関数等式（<!--ref:congruence-zeta#thm-38-1|定理 {n}.1-->[定理 38.1](./ch38-congruence-zeta-and-weil-rh.md#thm-38-1)<!--/ref-->、[\`[Han96]\`](../references/bibliography.md#bib-han96)）を組み合わせて結論を導いている。
:::
`,Me=`# 第<!--chnum:stepanov-->41<!--/chnum-->章 演習問題

<a id="exr-41-1"></a>
### 問題 41.1（証明・反例｜★★☆）
<!--ref:stepanov#lem-41-1|第{n}章 補題 {n}.1-->[第41章 補題 41.1](../chapters/ch41-stepanov-method-proof.md#lem-41-1)<!--/ref-->および<!--ref:stepanov#thm-41-1|第{n}章 定理 {n}.1-->[第41章 定理 41.1](../chapters/ch41-stepanov-method-proof.md#thm-41-1)<!--/ref-->において、多項式$f$が**無平方**（squarefree）である仮定を外すと何が起きるかを確かめよう。奇素数冪$q \\ge 5$（よって$a = e = \\frac{q-1}{2} \\ge 2$）に対し、モニック多項式$g \\in \\mathbb{F}_q[X]$（次数$r := \\deg g$が$1 \\le r < a$を満たすとする）を用いて$f(X) := g(X)^2$（次数$d = 2r$）とおく。

1. $\\mathbb{F}_q$内の$g$の根の個数を$Z := \\#\\{x \\in \\mathbb{F}_q : g(x) = 0\\}$とするとき、二次指標和$S_1(f) = \\sum_{x \\in \\mathbb{F}_q}\\chi_2(f(x))$が$S_1(f) = q - Z \\ge q - r$に等しいことを示し、固定した$d = 2r$に対して$q \\to \\infty$としたとき$S_1(f) = O_d(\\sqrt{q})$型の評価は成り立たないことを確かめよ。
2. $b := r + 1$とおくとき、$\\mathbb{F}_q[X]$において恒等式$g(X)^q = g(X^q)$が成り立つことを示せ。さらにこれを用いて、$A, B_0$のそれぞれが零多項式であるか$\\deg_X < a$、$\\deg_Y < b$を満たし、かつ$(A, B_0) \\ne (0, 0)$でありながら、1変数化すると$P(X) = A(X, X^q) + f(X)^e B_0(X, X^q) = 0$（恒等零）となる組$(A, B_0)$を具体的に1つ構成し、<!--ref:stepanov#lem-41-1|第{n}章 補題 {n}.1-->[第41章 補題 41.1](../chapters/ch41-stepanov-method-proof.md#lem-41-1)<!--/ref-->の証明のどの段階が破綻しているかを説明せよ。

::: details ヒント
1. $g(x) \\ne 0$となる$x \\in \\mathbb{F}_q$では$f(x) = g(x)^2$が非零平方元になることと、$Z \\le \\deg g = r$を使って$S_1(f)$を下から評価する。
2. $g(X)$を展開し、標数$p$の可換環における$q$乗の加法性（<!--ref:finite-fields#lem-33-1|第{n}章 補題 {n}.1-->[第33章 補題 33.1](../chapters/ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref--> (3)）と係数$c_k \\in \\mathbb{F}_q$の性質（<!--ref:finite-fields#prop-33-1|第{n}章 命題 {n}.1-->[第33章 命題 33.1](../chapters/ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref--> (3)）から$g(X)^q = g(X^q)$を導く。次に$f(X)^e = g(X)^{q - 1}$と$g(X^q)$が打ち消し合う組$(A, B_0)$を選ぶ。破綻箇所の解析では拡大体$K$上の根$\\alpha$周りで$X = \\alpha + T$とおき、$g(\\alpha^q + T^q) = g(\\alpha + T)^q$を用いる。
:::

::: details 解答
1. 任意の$x \\in \\mathbb{F}_q$について、$f(x) = 0 \\iff g(x)^2 = 0 \\iff g(x) = 0$であり、$\\chi_2(0) = 0$である。一方$g(x) \\ne 0$なる$x \\in \\mathbb{F}_q$に対しては$f(x) = g(x)^2 \\in (\\mathbb{F}_q^\\times)^2$ゆえ<!--ref:quadratic-twists-auxiliary#def-40-1|第{n}章 定義 {n}.1-->[第40章 定義 40.1](../chapters/ch40-quadratic-twists-and-auxiliary-polynomials.md#def-40-1)<!--/ref-->および<!--ex:finite-fields#exr-33-2|第{n}章 問題 {n}.2-->[第33章 問題 33.2](./ex33.md#exr-33-2)<!--/ex-->より$\\chi_2(f(x)) = +1$となる。非零点の個数は$q - Z$個であり、<!--ref:hasse-derivatives#thm-39-2|第{n}章 定理 {n}.2-->[第39章 定理 39.2](../chapters/ch39-character-sums-and-hasse-derivatives.md#thm-39-2)<!--/ref--> (3)より$Z \\le \\deg g = r$なので、

   $$
   S_1(f) = \\sum_{\\substack{x \\in \\mathbb{F}_q \\\\ g(x) \\ne 0}} (+1) = q - Z \\ge q - r.
   $$

   固定した$d = 2r$に対して$q \\to \\infty$とすれば$S_1(f) / \\sqrt{q} \\ge \\sqrt{q} - r/\\sqrt{q} \\to \\infty$となるため、$O_d(\\sqrt{q})$型の評価は成り立たず主項$q$と同オーダーに増大する。

2. $g(X) = \\sum_{k=0}^r c_k X^k$（$c_k \\in \\mathbb{F}_q$）とおく。<!--ref:finite-fields#lem-33-1|第{n}章 補題 {n}.1-->[第33章 補題 33.1](../chapters/ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref--> (3)より標数$p$の可換環$\\mathbb{F}_q[X]$上で$q$乗写像$h \\mapsto h^q$は和と積を保ち、かつ係数$c_k \\in \\mathbb{F}_q$は<!--ref:finite-fields#prop-33-1|第{n}章 命題 {n}.1-->[第33章 命題 33.1](../chapters/ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref--> (3)より$c_k^q = c_k$を満たすため、

   $$
   \\begin{aligned}
   g(X)^q
   &= \\sum_{k=0}^{r} c_k^q (X^k)^q \\\\
   &= \\sum_{k=0}^{r} c_k (X^q)^k = g(X^q)
   \\end{aligned}
   $$

   が$\\mathbb{F}_q[X]$の恒等式として成り立つ。

   ここで$A(X, Y) := g(Y)$、$B_0(X, Y) := -g(X)$と定める。すると$\\deg_X A = 0 < a$、$\\deg_Y A = r < b = r + 1$、$\\deg_X B_0 = r < a$、$\\deg_Y B_0 = 0 < b$であり、$g$はモニックゆえ$(A, B_0) \\ne (0, 0)$である。ところが$f(X)^e = g(X)^{2e} = g(X)^{q - 1}$を代入すると、

   $$
   \\begin{aligned}
   P(X)
   &= A(X, X^q) + f(X)^e B_0(X, X^q) \\\\
   &= g(X^q) - g(X)^{q - 1}g(X) \\\\
   &= g(X^q) - g(X)^q = 0
   \\end{aligned}
   $$

   となって$P(X)$は恒等的に零多項式へ潰れてしまう。

   **破綻箇所の説明**：<!--ref:stepanov#lem-41-1|第{n}章 補題 {n}.1-->[第41章 補題 41.1](../chapters/ch41-stepanov-method-proof.md#lem-41-1)<!--/ref-->のステップ1・3では、$f$が無平方であることから拡大体$K$内の$f$の根$\\alpha$が**単根**となり、$f(\\alpha + T)^e = T^e h(T)^e$の消滅次数がちょうど$e = \\frac{q-1}{2}$となって第1項と第2項の消滅次数が$\\bmod\\, q$で分離されていた。これに対し$f = g^2$では、拡大体$K$における$g$の任意の根$\\alpha$の重複度を$s \\ge 1$とおくと、$K[T]$において$g(\\alpha + T) = T^s h(T)$（$h(0) \\ne 0$）と書け、$\\alpha$は$f$の$2s$重根（$2s \\ge 2$）となる。前半で示した$\\mathbb{F}_q[X]$の恒等式$g(X^q) = g(X)^q$に$X = \\alpha + T \\in K[T]$を代入し、<!--ref:finite-fields#lem-33-1|第{n}章 補題 {n}.1-->[第33章 補題 33.1](../chapters/ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref--> (3)の$(\\alpha + T)^q = \\alpha^q + T^q$を用いれば、第1項は

   $$
   \\begin{aligned}
   \\widetilde{A}(T, T^q)
   &= g(\\alpha^q + T^q) \\\\
   &= g\\bigl((\\alpha + T)^q\\bigr) \\\\
   &= g(\\alpha + T)^q = T^{sq}h(T)^q
   \\end{aligned}
   $$

   となり、第2項$f(\\alpha + T)^e \\widetilde{B}_0(T, T^q) = g(\\alpha + T)^{q - 1}\\bigl(-g(\\alpha + T)\\bigr) = -T^{sq}h(T)^q$はその負となる。$h(0)^q \\ne 0$ゆえ両者の$T = 0$における消滅次数はともに$sq$（$\\equiv 0 \\pmod q$）であり、$\\bmod\\, q$での分離が成り立たず打ち消し合ってしまう。$\\blacksquare$
:::

---

<a id="exr-41-2"></a>
### 問題 41.2（評価・構造解析｜★★★）
次数$d \\ge 3$（種数$g = \\lfloor(d-1)/2\\rfloor \\ge 1$）を固定したとき、基礎体$\\mathbb{F}_q$上で次元条件$U > E$と<!--ref:stepanov#thm-41-1|第{n}章 定理 {n}.1-->[第41章 定理 41.1](../chapters/ch41-stepanov-method-proof.md#thm-41-1)<!--/ref--> (1)（$a = e = \\frac{q-1}{2}$）の粗い次数上界$D$をそのまま用いる方法では、パラメータ$m, b \\in \\mathbb{N}$をいかに調整しても$q \\to \\infty$における一般評価の先頭定数を鋭い$2g$まで下げられないことを検証しよう。

1. $1 \\le m \\le q$と$b \\ge 1$が次元条件$U > E$を満たすとする。まず$m = q - 1$および$m = q$では$U - E \\le 0$となるため自動的に$1 \\le m < q - 1$であることを確かめよ。次に$\\delta := b - \\frac{m}{2}$とおき、<!--ref:quadratic-twists-auxiliary#thm-40-2|第{n}章 定理 {n}.2-->[第40章 定理 40.2](../chapters/ch40-quadratic-twists-and-auxiliary-polynomials.md#thm-40-2)<!--/ref-->の証明で得た恒等式

   $$
   U - E = (q - 1 - m)\\delta - \\frac{d m^2}{2} + \\frac{(d + 1)m}{2} > 0
   $$

   および<!--ref:stepanov#thm-41-1|第{n}章 定理 {n}.1-->[第41章 定理 41.1](../chapters/ch41-stepanov-method-proof.md#thm-41-1)<!--/ref-->の$\\frac{2D}{m} - q = (2\\delta + d - 1)\\frac{q}{m} - \\frac{d + 3}{m}$を用いて、$\\delta$を消去し相加平均・相乗平均の不等式を適用することにより、

   $$
   \\frac{2D}{m} - q > 2\\sqrt{d(d - 1)}\\,\\sqrt{q} - (d + 1) - \\frac{d + 3}{m}
   $$

   が成り立つことを証明せよ。
2. 床関数と$Z \\ge 0$を入れたより鋭い中間上界$2\\lfloor D/m\\rfloor - q + Z$に対しても$2\\lfloor D/m\\rfloor - q + Z > (\\frac{2D}{m} - q) - 2$が成り立ち（射影曲線への無限遠補正も$1$以下）、したがって下極限について

   $$
   \\begin{aligned}
   \\liminf_{q \\to \\infty} \\min_{\\substack{1 \\le m < q,\\, b \\ge 1 \\\\ U > E}} \\frac{2\\lfloor D/m\\rfloor - q + Z}{\\sqrt{q}}
   &\\ge 2\\sqrt{d(d - 1)} \\\\
   &> 2(d - 1) \\ge 4g > 2g
   \\end{aligned}
   $$

   となること（とくに$d = 3,\\ g = 1$のとき$2\\sqrt{6} \\approx 4.90 > 2$）を示せ。このことから<!--ref:stepanov#sec-41-3|第{n}章 §{n}.3-->[第41章 §41.3](../chapters/ch41-stepanov-method-proof.md#sec-41-3)<!--/ref-->の拡大体$\\mathbb{F}_{q^n}$への増幅段階がなぜ必要になるかを説明せよ。さらに、上の下界定数$2\\sqrt{d(d - 1)}$は単なる下限にとどまらず、$b \\approx \\frac{m + d - 1}{2},\\ m \\approx \\sqrt{\\frac{d - 1}{d}q}$の選択によって漸近的に近づけることも確かめよ。

::: details ヒント
1. $m \\in \\{q - 1, q\\}$を$U - E = (q - 1 - m)b - m(a - 1) - (d - 1)\\frac{m(m - 1)}{2}$へ代入して符号を見る。次に$1 \\le m < q - 1$では$q - 1 - m > 0$から$2\\delta$を下から抑え、分母$q - 1 - m$を$q$に置き換える際、分子が非負となる$m \\ge 2$と$m = 1$に分けて扱う。
2. 床関数の両側の不等式$x - 1 < \\lfloor x\\rfloor \\le x$と$0 \\le Z \\le d$から$2\\lfloor D/m\\rfloor - q + Z$と$\\frac{2D}{m} - q$の差が定数で抑えられること（とくに下からの評価$2\\lfloor D/m\\rfloor - q + Z > (\\frac{2D}{m} - q) - 2$）、さらに射影補正は$\\lvert N_1^\\infty - 1\\rvert \\le 1$であることを用いる。漸近到達の補足では、$m$を$\\sqrt{(d - 1)q/d}$以下で$d - 1$と同じ偶奇の最大整数、$b = (m + d - 1)/2$とおいて$2(U - E)$を計算する。
:::

::: details 解答
1. まず$U - E$を展開した元の式（$2a = q - 1$）は

   $$
   U - E = (q - 1 - m)b - m(a - 1) - (d - 1)\\frac{m(m - 1)}{2}
   $$

   である。$q \\ge 3$（よって$a = \\frac{q - 1}{2} \\ge 1$）、$d \\ge 3$、$b \\ge 1$のもとで$m \\in \\{q - 1, q\\}$を代入すると、$q - 1 - m \\le 0$、$-m(a - 1) \\le 0$、および$m \\ge 2$より$-(d - 1)\\frac{m(m - 1)}{2} < 0$となるため、$U - E < 0$となって仮定$U > E$に反する。したがって条件$1 \\le m \\le q$と$U > E$から自動的に$1 \\le m < q - 1$が従う。

   よって$q - 1 - m > 0$であるから、$U - E > 0$の両辺を$q - 1 - m$で割って整理すると

   $$
   2\\delta > \\frac{d m^2 - (d + 1)m}{q - 1 - m}
   $$

   を得る。

   - **$m \\ge 2$の場合**
     $d \\ge 3$ゆえ$dm - (d + 1) \\ge 2d - d - 1 = d - 1 > 0$となり、分子$d m^2 - (d + 1)m$は正である。また$0 < q - 1 - m < q$より分母を大きくすると値が小さくなるから、

     $$
     2\\delta > \\frac{d m^2 - (d + 1)m}{q - 1 - m} > \\frac{d m^2 - (d + 1)m}{q}
     $$

     が成り立つ。これに$d - 1$を加えて$\\frac{q}{m}$を掛けると、

     $$
     \\begin{aligned}
     (2\\delta + d - 1)\\frac{q}{m}
     &> \\left(\\frac{d m^2 - (d + 1)m}{q} + d - 1\\right)\\frac{q}{m} \\\\
     &= dm + (d - 1)\\frac{q}{m} - (d + 1)
     \\end{aligned}
     $$

     を得る。

   - **$m = 1$の場合**
     $b \\ge 1$より$\\delta = b - \\frac{1}{2} \\ge \\frac{1}{2}$なので$2\\delta + d - 1 \\ge d$であり、$(d - 1)q - 1 < dq$（$q \\ge 3$）より

     $$
     \\begin{aligned}
     (2\\delta + d - 1)\\frac{q}{m}
     &\\ge dq \\\\
     &> d + (d - 1)q - (d + 1) \\\\
     &= dm + (d - 1)\\frac{q}{m} - (d + 1)
     \\end{aligned}
     $$

     が$m = 1$でも成り立つ。

   したがってすべての$1 \\le m < q - 1$について、正の数$dm > 0$と$(d - 1)\\frac{q}{m} > 0$に相加平均・相乗平均の不等式$x + y \\ge 2\\sqrt{xy}$を適用すれば、

   $$
   \\begin{aligned}
   \\frac{2D}{m} - q
   &= (2\\delta + d - 1)\\frac{q}{m} - \\frac{d + 3}{m} \\\\
   &> dm + (d - 1)\\frac{q}{m} - (d + 1) - \\frac{d + 3}{m} \\\\
   &\\ge 2\\sqrt{d(d - 1)}\\,\\sqrt{q} - (d + 1) - \\frac{d + 3}{m}
   \\end{aligned}
   $$

   が得られる。

2. 床関数の性質$\\lfloor D/m\\rfloor > \\frac{D}{m} - 1$および$Z \\ge 0$を用いると、<!--ref:stepanov#thm-41-1|第{n}章 定理 {n}.1-->[第41章 定理 41.1](../chapters/ch41-stepanov-method-proof.md#thm-41-1)<!--/ref--> (1)のより鋭い中間上界（$B = 2\\lfloor D/m\\rfloor - q + d$はこれ以上である）についても

   $$
   2\\left\\lfloor \\frac{D}{m}\\right\\rfloor - q + Z
   > 2\\left(\\frac{D}{m} - 1\\right) - q + 0
   = \\left(\\frac{2D}{m} - q\\right) - 2
   $$

   が成り立つ（上からも$\\lfloor D/m\\rfloor \\le D/m$と$0 \\le Z \\le d$により$(\\frac{2D}{m} - q) + d$以下なので、床関数と$Z$を入れても$\\frac{2D}{m} - q$との差は$O_d(1)$にすぎず、さらに無限遠点の補正$\\lvert N_1^\\infty - 1\\rvert \\le 1$を射影有理点個数の誤差へ加えても$O_d(1)$しか変わらない）。ここに(1)の下界を代入し、$m \\ge 1$ゆえ$(d + 1) + \\frac{d + 3}{m} + 2 \\le 2d + 6 = O_d(1)$を用いると、すべての許容対$(m, b)$に対して一様に

   $$
   \\frac{2\\lfloor D/m\\rfloor - q + Z}{\\sqrt{q}}
   > 2\\sqrt{d(d - 1)} - \\frac{2d + 6}{\\sqrt{q}}
   $$

   が成立する。$q \\to \\infty$で第2項は$0$に収束するため、

   $$
   \\liminf_{q \\to \\infty} \\min_{\\substack{1 \\le m < q,\\, b \\ge 1 \\\\ U > E}} \\frac{2\\lfloor D/m\\rfloor - q + Z}{\\sqrt{q}} \\ge 2\\sqrt{d(d - 1)}
   $$

   を得る。さらに$d \\ge 3$より$d > d - 1 > 0$、および$g = \\lfloor(d - 1)/2\\rfloor \\le \\frac{d - 1}{2}$すなわち$2(d - 1) \\ge 4g \\ge 4 > 0$であるから、

   $$
   \\begin{aligned}
   2\\sqrt{d(d - 1)}
   &> 2\\sqrt{(d - 1)^2} \\\\
   &= 2(d - 1) \\ge 4g > 2g
   \\end{aligned}
   $$

   がすべての$d \\ge 3$で成り立つ（$d = 3,\\ g = 1$では$2\\sqrt{6} \\approx 4.90 > 2$）。したがって基礎体$\\mathbb{F}_q$上で次元条件$U > E$と<!--ref:stepanov#thm-41-1|第{n}章 定理 {n}.1-->[第41章 定理 41.1](../chapters/ch41-stepanov-method-proof.md#thm-41-1)<!--/ref--> (1)の粗い次数上界$D$をそのまま用いる枠組みでは、$q \\to \\infty$の一般上界の先頭定数を$2g$まで落とすことはできない（なおこれはこの方法での粗い上界に関する限界であり、別の証明法や個々の$q$での一致を否定するものではない）。そのため鋭い境界$\\lvert N_1 - (q + 1)\\rvert \\le 2g\\sqrt{q}$へ到達するには、<!--ref:stepanov#sec-41-3|第{n}章 §{n}.3-->[第41章 §41.3](../chapters/ch41-stepanov-method-proof.md#sec-41-3)<!--/ref-->のように拡大体$\\mathbb{F}_{q^n}$全体へ一様評価を移し、対数微分$R(u) = u P_C'(u)/P_C(u)$の極（合同ゼータ関数の分子$P_C(u)$の零点）と関数等式を通じて定数因子を削ぎ落とす増幅手順が必要となる。

   **漸近到達の補足**：上の限界定数$2\\sqrt{d(d - 1)}$は、単にこれ以上下がらないだけでなく漸近的に近づくこともできる。固定した$d \\ge 3$と十分大きい奇素数冪$q$に対して、$m$を$\\sqrt{(d - 1)q/d}$以下で$d - 1$と同じ偶奇を持つ最大の整数とし、$b := \\frac{m + d - 1}{2} \\in \\mathbb{N}$と選ぼう。このとき$2\\delta = 2b - m = d - 1$であり、$dm^2 \\le (d - 1)q$ゆえ

   $$
   2(U - E) = (q - 1)(d - 1) - d m^2 + 2m \\ge 2m - (d - 1) > 0
   $$

   となって$U > E$（および$1 \\le m < q$）が成り立つ。$q \\to \\infty$で$m/\\sqrt{q} \\to \\sqrt{(d - 1)/d}$、かつ$2\\delta + d - 1 = 2(d - 1)$であるから、

   $$
   \\frac{B}{\\sqrt{q}} \\sim 2(d - 1)\\frac{\\sqrt{q}}{m} \\to 2\\sqrt{d(d - 1)}
   $$

   となる。ただしこれはこのパラメータ族における粗い上界$B$の先頭定数の限界であって$\\lvert S_1(f)\\rvert$そのものの大きさの主張ではなく、またこの漸近候補が個々の$q$で最適になるとも限らない。実際、<!--ref:stepanov#fig-41-01|第{n}章 対話型図解 {n}.1-->[第41章 対話型図解 41.1](../chapters/ch41-stepanov-method-proof.md#fig-41-01)<!--/ref-->の操作範囲内にある$q = 1009,\\ d = 3$では上の候補は$m = 24,\\ b = 13$で$B = 170$を与える一方、$m = 26,\\ b = 14$をとると$U - E = 20 > 0$かつ$B = 158$まで下がる。$\\blacksquare$
:::

---

<a id="exr-41-3"></a>
### 問題 41.3（計算・応用｜★★☆）
$q \\equiv 2 \\pmod 3$を満たす奇素数冪$q$（たとえば<!--ref:stepanov#fig-41-01|第{n}章 対話型図解 {n}.1-->[第41章 対話型図解 41.1](../chapters/ch41-stepanov-method-proof.md#fig-41-01)<!--/ref-->に現れる$q \\in \\{11, 101, 4001, 10007, 65537\\}$）と、$f(X) = X^3 + 1 \\in \\mathbb{F}_q[X]$が定める滑らかな射影曲線$C\\colon y^2 = x^3 + 1$（$d = 3,\\ g = 1$）を考える。

1. 乗法群$\\mathbb{F}_q^\\times$の巡回性（<!--ref:finite-fields#lem-33-2|第{n}章 補題 {n}.2-->[第33章 補題 33.2](../chapters/ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref-->）を用いて、写像$\\varphi\\colon \\mathbb{F}_q \\to \\mathbb{F}_q$、$\\varphi(x) := x^3 + 1$が全単射であることを証明せよ。さらにこれを用いて、基礎体$\\mathbb{F}_q$上の$f$の根の個数$Z$、非零平方元・非平方元の個数$N_+, N_-$、二次指標和$S_1(f)$、および射影有理点個数$N_1$を求めよ。
2. <!--ref:congruence-zeta#thm-38-1|第{n}章 §{n}.1 定理 {n}.1-->[第38章 §38.1 定理 38.1](../chapters/ch38-congruence-zeta-and-weil-rh.md#thm-38-1)<!--/ref-->（$g = 1$のとき$P_C(u) = (1 - \\alpha_1 u)(1 - \\alpha_2 u) \\in \\mathbb{Z}[u]$、かつ$N_n = q^n + 1 - (\\alpha_1^n + \\alpha_2^n)$）を用いて、$P_C(u) = 1 + q u^2$（$\\{\\alpha_1, \\alpha_2\\} = \\{i\\sqrt{q}, -i\\sqrt{q}\\}$）となることを示し、2次拡大体$\\mathbb{F}_{q^2}$上の有理点個数$N_2 = (q + 1)^2$を導いて<!--ref:stepanov#thm-41-2|第{n}章 定理 {n}.2-->[第41章 定理 41.2](../chapters/ch41-stepanov-method-proof.md#thm-41-2)<!--/ref-->のハッセ＝ヴェイユ境界で等号が達成されることを確かめよ。

::: details ヒント
1. $\\gcd(3, q - 1) = 1$より$3k \\equiv 1 \\pmod{q - 1}$となる正の整数$k > 0$を選べば、すべての$x \\in \\mathbb{F}_q$で$(x^3)^k = x$となることから逆写像が作れる。全単射性から$S_1(f)$が定まり、これに$d = 3$の無限遠点個数$N_1^\\infty$を加える。
2. $N_1 = q + 1$と点個数公式から逆根の和$\\alpha_1 + \\alpha_2$が定まり、<!--ref:congruence-zeta#thm-38-1|第{n}章 定理 {n}.1-->[第38章 定理 38.1](../chapters/ch38-congruence-zeta-and-weil-rh.md#thm-38-1)<!--/ref--> (1)における$u^2$の係数から積$\\alpha_1\\alpha_2$が求まる。和と積から二乗和$\\alpha_1^2 + \\alpha_2^2$を計算しよう。
:::

::: details 解答
1. $q \\equiv 2 \\pmod 3$より$q - 1 \\equiv 1 \\pmod 3$、すなわち$\\gcd(3, q - 1) = 1$である。よって$3k \\equiv 1 \\pmod{q - 1}$を満たす正の整数$k > 0$が存在する。<!--ref:finite-fields#lem-33-2|第{n}章 補題 {n}.2-->[第33章 補題 33.2](../chapters/ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref-->（または$\\mathbb{F}_q^\\times$の位数$q - 1$）より任意の$x \\in \\mathbb{F}_q^\\times$は$x^{q - 1} = 1$を満たすから、$(x^3)^k = x^{3k} = x$が成り立つ。$x = 0$のときも$k > 0$ゆえ$0^{3k} = 0$であり、すべての$x \\in \\mathbb{F}_q$に対して$(x^3)^k = x$である。

   したがって写像$\\psi(y) := (y - 1)^k$は$\\psi(\\varphi(x)) = (x^3)^k = x$および$\\varphi(\\psi(y)) = ((y - 1)^k)^3 + 1 = (y - 1)^{3k} + 1 = y$を満たし、$\\varphi(x) = x^3 + 1$の逆写像を与えるため、$\\varphi\\colon \\mathbb{F}_q \\to \\mathbb{F}_q$は全単射である。

   $\\varphi$が全単射ゆえ$f(x) = x^3 + 1$は$\\mathbb{F}_q$のすべての元をちょうど1回ずつとる。$0$をとる点がただ1つ（$x = -1$）ゆえ$Z = 1$であり、$\\mathbb{F}_q^\\times$の元をそれぞれ1回ずつとることから$N_+ = N_- = \\frac{q - 1}{2}$である。よって二次指標和は

   $$
   S_1(f) = \\sum_{x \\in \\mathbb{F}_q} \\chi_2(x^3 + 1) = \\sum_{y \\in \\mathbb{F}_q} \\chi_2(y) = N_+ - N_- = 0
   $$

   となる。さらに<!--ref:curve-models-zeta#prop-36-1|第{n}章 命題 {n}.1-->[第36章 命題 36.1](../chapters/ch36-curves-and-closed-points.md#prop-36-1)<!--/ref-->および<!--ref:quadratic-twists-auxiliary#thm-40-1|第{n}章 定理 {n}.1-->[第40章 定理 40.1](../chapters/ch40-quadratic-twists-and-auxiliary-polynomials.md#thm-40-1)<!--/ref--> (1), (2)より$d = 3$（奇数）の無限遠点は$N_1^\\infty = 1$であるため、

   $$
   N_1 = q + S_1(f) + N_1^\\infty = q + 0 + 1 = q + 1
   $$

   を得る。

2. $f(X) = X^3 + 1$は無平方であり（$q \\equiv 2 \\pmod 3$より$\\operatorname{char}(\\mathbb{F}_q) = p \\ne 3$が成り立ち$\\gcd(X^3 + 1,\\, 3X^2) = 1$）、種数は$g = \\lfloor(3 - 1)/2\\rfloor = 1$である。<!--ref:congruence-zeta#thm-38-1|第{n}章 §{n}.1 定理 {n}.1-->[第38章 §38.1 定理 38.1](../chapters/ch38-congruence-zeta-and-weil-rh.md#thm-38-1)<!--/ref--> (1), (3), (4)より

   $$
   P_C(u) = (1 - \\alpha_1 u)(1 - \\alpha_2 u) = 1 - (\\alpha_1 + \\alpha_2)u + \\alpha_1\\alpha_2 u^2
   $$

   と因数分解され、すべての$n \\ge 1$で$N_n = q^n + 1 - (\\alpha_1^n + \\alpha_2^n)$が成り立つ。

   まず$n = 1$と(1)の結果$N_1 = q + 1$を比べれば、$\\alpha_1 + \\alpha_2 = 0$を得る。一方<!--ref:congruence-zeta#thm-38-1|第{n}章 定理 {n}.1-->[第38章 定理 38.1](../chapters/ch38-congruence-zeta-and-weil-rh.md#thm-38-1)<!--/ref--> (1)より$P_C(u)$の$u^{2g} = u^2$の係数は$c_2 = q^g = q$に等しいから、$u^2$の係数を比較して$\\alpha_1\\alpha_2 = q$がただちに定まる。

   したがって$P_C(u) = 1 + q u^2$であり、$1 + q u^2 = (1 - i\\sqrt{q}\\,u)(1 + i\\sqrt{q}\\,u)$より$\\{\\alpha_1, \\alpha_2\\} = \\{i\\sqrt{q}, -i\\sqrt{q}\\}$である（実際$q^2 \\equiv 1 \\pmod 3$なので2次拡大体$\\mathbb{F}_{q^2}$では状況が一変する）。この和と積から二乗和は

   $$
   \\alpha_1^2 + \\alpha_2^2 = (\\alpha_1 + \\alpha_2)^2 - 2\\alpha_1\\alpha_2 = -2q
   $$

   となるため、$n = 2$の公式へ代入すると

   $$
   N_2 = q^2 + 1 - (-2q) = q^2 + 2q + 1 = (q + 1)^2
   $$

   を得る。よって

   $$
   \\bigl\\lvert N_2 - (q^2 + 1)\\bigr\\rvert = 2q = 2g\\,q^{2/2}
   $$

   となり、<!--ref:stepanov#thm-41-2|第{n}章 定理 {n}.2-->[第41章 定理 41.2](../chapters/ch41-stepanov-method-proof.md#thm-41-2)<!--/ref--> (2)のハッセ＝ヴェイユ境界において等号が達成される。$\\blacksquare$
:::

---

<a id="exr-41-4"></a>
### 問題 41.4（評価・証明｜★☆☆）
<!--ref:stepanov#thm-41-2|第{n}章 §{n}.3 定理 {n}.2-->[第41章 §41.3 定理 41.2](../chapters/ch41-stepanov-method-proof.md#thm-41-2)<!--/ref--> (1)により、拡大次数$n$に依らない定数$C_0 := 8d + 7 > 0$を用いて、すべての$n \\in \\mathbb{N}$に対して$\\lvert N_n - (q^n + 1)\\rvert \\le C_0\\,q^{n/2}$が成り立っているとする。なぜこの一様な粗い評価を全拡大体$\\mathbb{F}_{q^n}$へ適用すると定数を鋭い$2g$へ圧縮できるのかを、種数$g = 1$（たとえば$d = 3,\\ C_0 = 31$）の2逆根モデルで追ってみよう。<!--ref:congruence-zeta#thm-38-1|第{n}章 §{n}.1 定理 {n}.1-->[第38章 §38.1 定理 38.1](../chapters/ch38-congruence-zeta-and-weil-rh.md#thm-38-1)<!--/ref--> (3), (4)により、$\\alpha\\beta = q$を満たす2つの逆根$\\alpha, \\beta \\in \\mathbb{C}^\\times$を用いてすべての$n \\in \\mathbb{N}$で$N_n - (q^n + 1) = -(\\alpha^n + \\beta^n)$と書けるとする。

1. 片方の逆根が$\\sqrt{q}$を超えたと仮定し（$\\lvert\\alpha\\rvert > \\sqrt{q}$とし、$\\lambda := \\lvert\\alpha\\rvert/\\sqrt{q} > 1$とおく）、$\\lvert\\beta\\rvert = \\sqrt{q}/\\lambda < \\sqrt{q}$および任意の$n \\in \\mathbb{N}$に対する下界

   $$
   \\frac{\\lvert\\alpha^n + \\beta^n\\rvert}{q^{n/2}} \\ge \\lambda^n - \\lambda^{-n}
   $$

   を示せ。さらに$\\lambda = 1 + \\eta$（$\\eta > 0$）とおくとき、$\\beta^n$による相殺は$n \\to \\infty$で指数的に無力になり、十分大きい$n$（たとえば$n > C_0/\\eta$）で仮定$\\lvert\\alpha^n + \\beta^n\\rvert \\le C_0\\,q^{n/2}$に矛盾することを証明せよ。あわせて$d = 3$（$C_0 = 31$）、$\\lambda = \\sqrt{2}$のとき、$n = 10$で$\\lambda^{10} - \\lambda^{-10} > 31$となって矛盾が起きることを計算で確かめよ。
2. (1)を$\\beta$にも同様に適用して$\\lvert\\alpha\\rvert = \\lvert\\beta\\rvert = \\sqrt{q}$を結論し、すべての$n \\in \\mathbb{N}$に対する鋭い境界$\\lvert N_n - (q^n + 1)\\rvert \\le 2\\,q^{n/2}$を導け。また一般の種数$g \\ge 2$（$2g$個の逆根$\\alpha_1, \\dots, \\alpha_{2g}$）ではなぜ(1)の逆三角不等式だけでは完結せず、<!--ref:stepanov#thm-41-2|定理 {n}.2-->[定理 41.2](../chapters/ch41-stepanov-method-proof.md#thm-41-2)<!--/ref--> (2)（および<!--ref:congruence-zeta#thm-38-2|第{n}章 §{n}.3 定理 {n}.2-->[第38章 §38.3 定理 38.2](../chapters/ch38-congruence-zeta-and-weil-rh.md#thm-38-2)<!--/ref-->）で母関数$R(u) = u P_C'(u)/P_C(u)$の極に接続するのかを簡潔に説明せよ。

::: details ヒント
1. $\\alpha\\beta = q$から$\\lvert\\beta\\rvert$を$\\lambda$で表し、逆三角不等式$\\lvert\\alpha^n + \\beta^n\\rvert \\ge \\lvert\\alpha\\rvert^n - \\lvert\\beta\\rvert^n$を$q^{n/2}$で割る。$\\lambda^n = (1 + \\eta)^n \\ge 1 + n\\eta$と$\\lambda^{-n} < 1$を合わせれば$n > C_0/\\eta$で矛盾が出る。
2. 対称性から$\\lvert\\beta\\rvert \\le \\sqrt{q}$も従うので$\\lvert\\alpha\\rvert = q/\\lvert\\beta\\rvert \\ge \\sqrt{q}$と合わせて等号を得る。種数$g \\ge 2$では最大絶対値を持つ複数の逆根が偏角で打ち消し合い得る一方、母関数$R(u) = u P_C'(u)/P_C(u)$は同一零点に正の重複度$m_i \\ge 1$が束ねられる点に注目する。
:::

::: details 解答
1. $\\alpha\\beta = q$かつ$\\lvert\\alpha\\rvert = \\lambda\\sqrt{q}$（$\\lambda > 1$）より、

   $$
   \\lvert\\beta\\rvert = \\frac{q}{\\lvert\\alpha\\rvert} = \\frac{q}{\\lambda\\sqrt{q}} = \\frac{\\sqrt{q}}{\\lambda} < \\sqrt{q}
   $$

   となる。したがって任意の$n \\in \\mathbb{N}$に対して逆三角不等式を用いると、

   $$
   \\begin{aligned}
   \\lvert\\alpha^n + \\beta^n\\rvert
   &\\ge \\lvert\\alpha\\rvert^n - \\lvert\\beta\\rvert^n \\\\
   &= \\bigl(\\lambda^n - \\lambda^{-n}\\bigr)q^{n/2}
   \\end{aligned}
   $$

   が成り立ち、両辺を$q^{n/2}$で割れば$\\frac{\\lvert\\alpha^n + \\beta^n\\rvert}{q^{n/2}} \\ge \\lambda^n - \\lambda^{-n}$を得る。

   ここで$\\eta := \\lambda - 1 > 0$とおく。$\\lambda > 1$ゆえ$0 < \\lambda^{-n} < 1$（$n \\to \\infty$で$\\lambda^{-n} \\to 0$と指数的に減衰し、$\\beta^n$による相殺は急速に無力になる）。一方、二項展開（またはベルヌーイの不等式）によりすべての$n \\in \\mathbb{N}$で

   $$
   \\lambda^n = (1 + \\eta)^n = \\sum_{k=0}^{n}\\binom{n}{k}\\eta^k \\ge 1 + n\\eta
   $$

   が成り立つ。両者を合わせると、

   $$
   \\frac{\\lvert\\alpha^n + \\beta^n\\rvert}{q^{n/2}} \\ge \\lambda^n - \\lambda^{-n} > (1 + n\\eta) - 1 = n\\eta
   $$

   となる。よって$n > \\frac{C_0}{\\eta}$を満たす自然数$n \\in \\mathbb{N}$をとれば$\\lvert N_n - (q^n + 1)\\rvert = \\lvert\\alpha^n + \\beta^n\\rvert > C_0\\,q^{n/2}$となり、すべての$n$に対する仮定$\\lvert N_n - (q^n + 1)\\rvert \\le C_0\\,q^{n/2}$に矛盾する。

   実際、$d = 3$（$C_0 = 8\\cdot 3 + 7 = 31$）、$\\lambda = \\sqrt{2}$のとき$n = 10$を計算すると、$\\lambda^{10} = (\\sqrt{2})^{10} = 2^5 = 32$かつ$\\lambda^{-10} = 2^{-5} = \\frac{1}{32}$であるから、

   $$
   \\lambda^{10} - \\lambda^{-10} = 32 - \\frac{1}{32} = \\frac{1023}{32} > 31 = C_0
   $$

   となり、$n = 10$の時点で仮定が破綻する（$1 + n\\eta$による一次の粗い下界ではなく、実際の指数成長$\\lambda^n$によってより早い段階で矛盾が起きる）。

2. (1)より$\\lvert\\alpha\\rvert > \\sqrt{q}$はあり得ないため$\\lvert\\alpha\\rvert \\le \\sqrt{q}$が従う。$\\alpha$と$\\beta$の条件は対称ゆえ$\\beta$に対しても同様に$\\lvert\\beta\\rvert \\le \\sqrt{q}$が成り立つ。すると$\\alpha\\beta = q$から

   $$
   \\lvert\\alpha\\rvert = \\frac{q}{\\lvert\\beta\\rvert} \\ge \\frac{q}{\\sqrt{q}} = \\sqrt{q}
   $$

   となり、上下を合わせて$\\lvert\\alpha\\rvert = \\sqrt{q}$および$\\lvert\\beta\\rvert = \\frac{q}{\\sqrt{q}} = \\sqrt{q}$が確定する。したがって三角不等式により、すべての$n \\in \\mathbb{N}$に対して

   $$
   \\begin{aligned}
   \\bigl\\lvert N_n - (q^n + 1)\\bigr\\rvert
   &= \\lvert\\alpha^n + \\beta^n\\rvert \\\\
   &\\le \\lvert\\alpha\\rvert^n + \\lvert\\beta\\rvert^n = 2\\,q^{n/2}
   \\end{aligned}
   $$

   が得られ、粗い定数$C_0$が鋭い定数$2g = 2$へ縮む。

   **一般の種数$g \\ge 2$と母関数への接続**：$g \\ge 2$では$2g$個の逆根$\\alpha_1, \\dots, \\alpha_{2g}$があり、最大絶対値$\\max_j \\lvert\\alpha_j\\rvert$を実現する逆根が複数個（重複根や、同じ絶対値で偏角の異なる複数の逆根）現れ得る。その場合、和$\\sum_{j=1}^{2g}\\alpha_j^n$の中で最大絶対値の項同士が位相によって部分的に打ち消し合い、単純な逆三角不等式では1個の主項$\\lvert\\alpha_1\\rvert^n$を他の項から分離できない。これに対し<!--ref:stepanov#thm-41-2|第{n}章 定理 {n}.2-->[第41章 定理 41.2](../chapters/ch41-stepanov-method-proof.md#thm-41-2)<!--/ref--> (2)（および<!--ref:congruence-zeta#thm-38-2|第{n}章 §{n}.3 定理 {n}.2-->[第38章 §38.3 定理 38.2](../chapters/ch38-congruence-zeta-and-weil-rh.md#thm-38-2)<!--/ref-->）では、誤差を係数とする母関数$F(u) = \\sum_{n=1}^\\infty (N_n - (q^n + 1))u^n$が一様評価$\\lvert N_n - (q^n + 1)\\rvert \\le C_0\\,q^{n/2}$から収束半径$q^{-1/2}$以上を持つことを示し、対数微分$R(u) = u P_C'(u)/P_C(u)$へ解析接続して比較する。$R(u)$では相異なる零点$u_i$ごとに正の重複度$m_i \\in \\mathbb{N}$（$\\sum m_i = 2g$）がまとまり、$u_i$での留数$m_i u_i \\ne 0$は偏角の違いによっても相殺しないため、どのような位相の打ち消し合いがあってもすべての極が$\\lvert u_i\\rvert \\ge q^{-1/2}$すなわち$\\lvert\\alpha_j\\rvert \\le \\sqrt{q}$に閉じ込められる。$\\blacksquare$
:::
`,Ue={"fig-41-01":ke};export{Ue as figures,Me as rawExerciseMarkdown,Ee as rawMarkdown};
