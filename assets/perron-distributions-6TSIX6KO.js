import{r as o,j as e,M as r}from"./index-Ckdvc-NH.js";import{P as pe,a as ae,b as $e,C as te,f as he,d as L,t as Te}from"./PartThreePlot-DpGwYOsV.js";import{i as _e,j as W,k as be,P as H,b as ue,f as ve,l as X,g as ye,m as ie,n as le,o as B,S as z,s as ze}from"./mellinPerronMath-BlA8Evnn.js";import"./katex-Dc8nsIP1.js";const se=35,ce=1.3,je=1.05,Ne=2.5,ke=.05,Oe=1200,oe=-4,ge=1.2,Le=[1.5,16.4],Pe=[11.5,14.5],qe=1/Math.abs(Math.log(13.02/13)),me=[{x:12.5,label:"x = 12.5",role:"連続・半整数点"},{x:13,label:"x = 13.0",role:"素数跳び点（中点収束）"},{x:13.02,label:"x = 13.02",role:"跳び直近点（上界が緩い）"}];function Re(m){const $=Math.round(m);return Math.abs(m-$)>1e-6?"":`10${Te($)}`}function we(m){const $=Math.max(.4,m),P=$/4,l=Math.pow(10,Math.floor(Math.log10(P))),v=P/l;let i=l;v>5?i=10*l:v>2?i=5*l:v>1&&(i=2*l);const _=Math.ceil($/i)*i,a=[],R=Math.round(_/i);for(let g=0;g<=R;g+=1)a.push(Math.round(g*i*1e6)/1e6);return{domain:[0,_],ticks:a}}function Me(m,$,P){const v=Math.max(1e-6,$-m)/P,i=Math.pow(10,Math.floor(Math.log10(v))),_=v/i;let a=i;_>5?a=10*i:_>2.5?a=5*i:_>1.2&&(a=2*i);const R=Math.ceil(m/a)*a,g=[];for(let w=R;w<=$+a*1e-6;w+=a)g.push(Math.round(w*1e6)/1e6);return g}function Ce(){var Z;const m=o.useId(),[$,P]=o.useState(se),[l,v]=o.useState(ce),[i,_]=o.useState("wide"),[a,R]=o.useState(13),[g,w]=o.useState(!0),[j,Y]=o.useState(!1),[f,V]=o.useState("linear"),M=o.useMemo(()=>_e(l),[l]),t=o.useMemo(()=>({x125:W(M,12.5,z),x13:W(M,13,z),x1302:W(M,13.02,z)}),[M]),q=i==="wide"?Le:Pe,K=o.useMemo(()=>be(M,q[0],q[1],Oe,$),[M,q,$]),fe=Math.max(0,Math.min(t.x13.tValues.length-1,Math.round($/H)-1)),U=(a===12.5?t.x125:a===13?t.x13:t.x1302).pValues[fe],b=o.useMemo(()=>{const[n,y]=q,E=ue(n,y,z),N=[];let x=Number.POSITIVE_INFINITY,u=Number.NEGATIVE_INFINITY;for(let s=0;s<K.xs.length;s+=1){const d=K.xs[s],T=K.ys[s];N.push([d,T]),T<x&&(x=T),T>u&&(u=T)}let k,O;i==="wide"?(k=Math.floor(Math.min(-.8,x-.5)),O=Math.ceil(Math.max(14.5,u+.7))):(k=Math.floor(Math.min(9.6,x-.35)*2)/2,O=Math.ceil(Math.max(13.6,u+.35)*2)/2);const C=[];let S=!1;if(j){const s=[],d=[];for(let J=0;J<=240;J+=1){const F=n+(y-n)*J/240,Q=ve(F,z),ee=X(F,l,$,z,B).total,re=Q+ee,ne=Q-ee;(re>O||ne<k)&&(S=!0),s.push([F,re]),d.push([F,ne])}C.push({id:"bound-upper",points:s,color:"amber",strokeWidth:1.35,dash:"4 3",opacity:.85},{id:"bound-lower",points:d,color:"amber",strokeWidth:1.35,dash:"4 3",opacity:.85})}g&&C.push({id:"psi0-staircase",points:E,color:"muted",strokeWidth:1.75}),C.push({id:"perron-pt",points:N,color:"primary",strokeWidth:2.15});const I=[];if(g){const s=ye(n,y,z);for(const d of s)I.push({id:`jump-${d.n}`,x:d.n,y:d.psiMid,color:"rose",kind:"dot",radius:i==="wide"?3.5:4.2})}I.push({id:"probe-pt",x:a,y:U,color:"violet",kind:"diamond",radius:4.5});const G=[{id:"probe-x-line",value:a,color:"violet",dash:"3 3",strokeWidth:1.15,opacity:.82,label:`x₀ = ${a}`}],D=i==="wide"?[2,4,6,8,10,12,14,16]:[11.5,12,12.5,13,13.5,14,14.5],A=Me(k,O,5),c=[{id:"lp-pt",kind:"line",color:"primary",label:e.jsx(r,{tex:"P_T(x)"})}];return g&&c.push({id:"lp-psi",kind:"line",color:"muted",label:e.jsx(r,{tex:"\\psi_0(x)"})},{id:"lp-mid",kind:"dot",color:"rose",label:e.jsxs(e.Fragment,{children:["跳び中点 ",e.jsx(r,{tex:"\\psi_0(p^k)"})]})}),j&&c.push({id:"lp-env",kind:"dashed",color:"amber",label:e.jsx(r,{tex:"\\psi_0(x) \\pm B_\\Lambda(x, T)"})}),c.push({id:"lp-probe",kind:"dot",color:"violet",label:e.jsx(r,{tex:`x_0 = ${a}`})}),{xDomain:[n,y],yDomain:[k,O],xTicks:D,yTicks:A,series:C,markers:I,vLines:G,legend:c,envelopeClipped:S}},[q,K,i,g,j,l,$,U,a]),p=o.useMemo(()=>{const n=Math.max(0,Math.min(t.x13.tValues.length-1,Math.round($/H)-1)),E=[...t.x125.absErrors,...t.x13.absErrors,...t.x1302.absErrors].reduce((c,s)=>s>c?s:c,.5),N=we(E*1.1),x=c=>f==="log"?ze(c,oe-.6):c,u=(c,s)=>c.map((d,T)=>[d,x(s[T])]),k=[{id:"err-125",points:u(t.x125.tValues,t.x125.absErrors),color:"secondary",strokeWidth:1.95},{id:"err-13",points:u(t.x13.tValues,t.x13.absErrors),color:"primary",strokeWidth:2.1},{id:"err-1302",points:u(t.x1302.tValues,t.x1302.absErrors),color:"rose",strokeWidth:2}];let O=!1;const C=f==="log"?ge:N.domain[1];if(j){const c=t.x13.tValues.map(s=>{const d=X(a,l,s,z,B).total,T=x(d);return T>C&&(O=!0),[s,T]});k.push({id:"err-bound",points:c,color:"amber",strokeWidth:1.55,dash:"5 3",opacity:.9})}const S=[{id:"current-t",value:$,color:"muted",dash:"4 3",strokeWidth:1.25,label:`T = ${$}`}],I=[{id:"cur-125",x:$,y:x(t.x125.absErrors[n]),color:"secondary",kind:"dot",radius:3.8},{id:"cur-13",x:$,y:x(t.x13.absErrors[n]),color:"primary",kind:"dot",radius:4},{id:"cur-1302",x:$,y:x(t.x1302.absErrors[n]),color:"rose",kind:"dot",radius:3.8}],G=f==="log"?[oe,ge]:N.domain,D=f==="log"?[-4,-3,-2,-1,0,1]:N.ticks,A=[{id:"r-125",kind:"line",color:"secondary",label:e.jsx(r,{tex:"x = 12.5"})},{id:"r-13",kind:"line",color:"primary",label:e.jsx(r,{tex:"x = 13.0"})},{id:"r-1302",kind:"line",color:"rose",label:e.jsx(r,{tex:"x = 13.02"})}];return j&&A.push({id:"r-bound",kind:"dashed",color:"amber",label:e.jsxs(e.Fragment,{children:["理論上界 ",e.jsx(r,{tex:`B_\\Lambda(${a}, T)`})]})}),{xDomain:[ie,le],yDomain:G,xTicks:[5,50,100,150,200,250],yTicks:D,series:k,vLines:S,markers:I,legend:A,tIdx:n,boundClipped:O}},[t,$,f,j,a,l]),h=o.useMemo(()=>{const n=p.tIdx,y=a===12.5?t.x125:a===13?t.x13:t.x1302,E=y.pValues[n],N=y.psiMid,x=y.absErrors[n],u=X(a,l,$,z,B);return{pVal:E,psiVal:N,absErr:x,bound:u,err125:t.x125.absErrors[n],err13:t.x13.absErrors[n],err1302:t.x1302.absErrors[n]}},[p.tIdx,a,t,l,$]),xe=()=>{P(se),v(ce),_("wide"),R(13),w(!0),Y(!1),V("linear")},de=e.jsxs("div",{className:"p3-toolbar",children:[e.jsxs("div",{className:"p3-toolbar-top",children:[e.jsx("span",{className:"p3-toolbar-label",children:"表示区間プリセット"}),e.jsxs("span",{className:"p3-status-pill is-info",children:[e.jsxs("span",{className:"p3-mono",children:["T = ",$]}),e.jsx("span",{children:"・"}),e.jsxs("span",{className:"p3-mono",children:["c = ",l.toFixed(2)]}),e.jsx("span",{children:"・"}),e.jsxs("span",{className:"p3-mono",children:["x₀ = ",a]})]})]}),e.jsxs("div",{className:"p3-toolbar-actions",role:"group","aria-label":"表示区間プリセット",children:[e.jsx("button",{type:"button",className:`p3-chip-btn${i==="wide"?" is-active":""}`,"aria-pressed":i==="wide","aria-label":"低域の跳び拡大（x ∈ [1.5, 16.4]、2 から 16 の素数冪ジャンプを観察）",onClick:()=>_("wide"),children:"低域の跳び拡大（x ∈ [1.5, 16.4]）"}),e.jsx("button",{type:"button",className:`p3-chip-btn${i==="zoom13"?" is-active":""}`,"aria-pressed":i==="zoom13","aria-label":"連続点 x = 12.5 とジャンプ点 x = 13.0 および近傍 13.02 の比較拡大",onClick:()=>_("zoom13"),children:"連続点 12.5 vs 跳び点 13.0（＋13.02）"}),e.jsx("button",{type:"button",className:"p3-chip-btn is-reset","aria-label":"図 26.1 の設定を初期値に戻す",onClick:xe,children:"初期値に戻す"})]})]});return e.jsxs(pe,{ariaLabel:"対話型図解 26.1：打ち切りペロン積分の高さ T による振動とギブズ現象",title:e.jsxs(e.Fragment,{children:["対話型図解 26.1：打ち切りペロン積分の高さ ",e.jsx(r,{tex:"T"})," による振動とギブズ現象"]}),subtitle:e.jsxs(e.Fragment,{children:["複素線積分"," ",e.jsx(r,{tex:"P_T(x) = \\frac{1}{2\\pi i}\\int_{c-iT}^{c+iT}\\!\\left(-\\frac{\\zeta'(s)}{\\zeta(s)}\\right)\\frac{x^s}{s}\\,ds"})," ","を直接数値求積し、素数冪ジャンプ（",e.jsx(r,{tex:"2,3,4,5,7,8,9,11,13,16"}),"）近傍のギブズ振動（左）と"," ",e.jsx(r,{tex:"x = 12.5,\\, 13.0,\\, 13.02"})," の ",e.jsx(r,{tex:"T"})," 依存実誤差（右）を比較します。"]}),toolbar:de,questions:[e.jsxs(e.Fragment,{children:[e.jsx(r,{tex:"T"})," を ",e.jsx("span",{className:"p3-mono",children:"15 → 80 → 250"})," と上げたとき、 跳び点 ",e.jsx(r,{tex:"x = 13.0"}),"（および ",e.jsx(r,{tex:"x = 16 = 2^4"}),"）の直前・直後で オーバーシュートが幅を縮めながらも高さが消えない（ギブズ現象）様子を確認しよう。"]}),e.jsxs(e.Fragment,{children:["右パネルで ",e.jsx(r,{tex:"x = 12.5"})," と ",e.jsx(r,{tex:"x = 13.0"})," の実誤差が非単調に振動しながら"," ",e.jsx(r,{tex:"O(1/T)"})," 規模へ沈む一方、",e.jsx(r,{tex:"x = 13.02"})," は跳びに近く上界が緩い違いを比べよう。 なお ",e.jsx(r,{tex:"1/\\lvert\\log(13.02/13)\\rvert \\approx 650.5"})," は振動の尺度であり（定理 26.1(1) の"," ",e.jsx(r,{tex:"\\min"})," 切替自体は ",e.jsx(r,{tex:"1/(\\pi\\lvert\\log(13.02/13)\\rvert) \\approx 207"}),"）、 実誤差は非単調で ",e.jsx(r,{tex:"c = 2.3,\\, T = 15"})," のように約 ",e.jsx("span",{className:"p3-mono",children:"0.039"})," まで小さくなる設定もある。"]}),e.jsxs(e.Fragment,{children:["横座標 ",e.jsx(r,{tex:"c"})," を ",e.jsx("span",{className:"p3-mono",children:"1.05"})," と"," ",e.jsx("span",{className:"p3-mono",children:"2.0"})," で動かし、積分値 ",e.jsx(r,{tex:"P_T(x)"})," 自体の振る舞いと、 定理 26.1(1) の理論上界の尾部項（",e.jsx(r,{tex:"1/(c - 1)"})," を含む）の変化を対比しよう。"]})],disclaimer:e.jsxs(e.Fragment,{children:["※ ",e.jsx("strong",{children:"数値計算・上界表示と証明の区別"}),"：本図の ",e.jsx(r,{tex:"P_T(x)"})," は Euler-Maclaurin 公式（",e.jsx(r,{tex:"N=120,\\, B_2\\text{–}B_{18}"}),"）と Gauss-Legendre 求積による直接数値積分であり、定理 26.1(1) の"," ",e.jsx(r,{tex:"\\lvert E_\\Lambda(x, T)\\rvert"})," を上から抑える理論上界"," ",e.jsx(r,{tex:"B_\\Lambda(x, T)"})," は ",e.jsx(r,{tex:"n \\le 128"})," の有限和と"," ",e.jsx(r,{tex:"n > 128"})," の積分尾部上界を浮動小数点で近似表示したものです （区間演算等による検証済み保証ではなく、厳密な数学的証明を代替しません）。"]}),children:[e.jsxs(ae,{placement:"top",ratio:"1:1",children:[e.jsx($e,{heading:e.jsxs(e.Fragment,{children:["空間側：",e.jsx(r,{tex:"P_T(x)"})," と階段 ",e.jsx(r,{tex:"\\psi_0(x)"})]}),note:i==="wide"?b.envelopeClipped?"x ∈ [1.5, 16.4]（16=2⁴ 跳び含む・上界は主曲線優先でクリップ）":"x ∈ [1.5, 16.4]（2,3,4,5,7,8,9,11,13,16 の跳び）":b.envelopeClipped?"x = 13 近傍拡大（上界は主曲線優先でクリップ）":"x = 13 近傍拡大（12.5, 13.0, 13.02 を対比）",legend:b.legend,children:e.jsx(te,{ariaLabel:`空間側グラフ：T=${$}, c=${l.toFixed(2)} での打ち切りペロン積分 P_T(x) と階段関数 ψ₀(x)（区間 [${q[0]}, ${q[1]}]）`,xDomain:b.xDomain,yDomain:b.yDomain,xTicks:b.xTicks,yTicks:b.yTicks,xLabel:"x",yLabel:"ψ₀(x), PT(x)",vLines:b.vLines,series:b.series,markers:b.markers})}),e.jsx($e,{heading:e.jsxs(e.Fragment,{children:[e.jsx(r,{tex:"T"})," 依存性：実誤差 ",e.jsx(r,{tex:"\\lvert P_T(x) - \\psi_0(x)\\rvert"})]}),note:p.boundClipped?"非単調振動・13.02 の振動尺度 ≈ 650.5 は T ≤ 250 の外（上界は一部クリップ）":"非単調振動・13.02 の振動尺度 1/|log(13.02/13)| ≈ 650.5 は範囲外",legend:p.legend,children:e.jsx(te,{ariaLabel:`T 依存性グラフ：T ∈ [5, 250], c=${l.toFixed(2)} における x = 12.5, 13.0, 13.02 の実誤差 |P_T(x) − ψ₀(x)|（${f==="log"?"対数軸":"線形軸"}）`,xDomain:p.xDomain,yDomain:p.yDomain,xTicks:p.xTicks,yTicks:p.yTicks,formatYTick:f==="log"?Re:he,xLabel:"打ち切り高さ T",yLabel:f==="log"?"|PT(x)−ψ₀(x)|（対数）":"|PT(x) − ψ₀(x)|",vLines:p.vLines,series:p.series,markers:p.markers})})]}),e.jsxs(ae,{placement:"bottom",ratio:"1:1",children:[e.jsxs("div",{className:"p3-card",children:[e.jsx("h5",{className:"p3-card-title",children:"パラメータ操作"}),e.jsxs("div",{className:"p3-control-block",children:[e.jsxs("label",{className:"p3-control-label",htmlFor:`${m}-t`,children:[e.jsxs("span",{children:["打ち切り高さ ",e.jsx(r,{tex:"T"})]}),e.jsxs("span",{className:"p3-mono",children:["T = ",$]})]}),e.jsx("input",{id:`${m}-t`,className:"p3-slider",type:"range",min:ie,max:le,step:H,value:$,"aria-label":"打ち切り高さ T（5 から 250、刻み 5）","aria-valuetext":`T = ${$}`,onChange:n=>P(Number(n.target.value))}),e.jsxs("div",{className:"p3-slider-scale","aria-hidden":"true",children:[e.jsx("span",{children:"5"}),e.jsx("span",{children:"125"}),e.jsx("span",{children:"250"})]})]}),e.jsxs("div",{className:"p3-control-block",children:[e.jsxs("label",{className:"p3-control-label",htmlFor:`${m}-c`,children:[e.jsxs("span",{children:["積分路の横座標 ",e.jsx(r,{tex:"c = \\operatorname{Re}(s)"})]}),e.jsxs("span",{className:"p3-mono",children:["c = ",l.toFixed(2)]})]}),e.jsx("input",{id:`${m}-c`,className:"p3-slider",type:"range",min:je,max:Ne,step:ke,value:l,"aria-label":"積分路の横座標 c（1.05 から 2.50、刻み 0.05）","aria-valuetext":`c = ${l.toFixed(2)}`,onChange:n=>v(Math.round(Number(n.target.value)*100)/100)}),e.jsxs("div",{className:"p3-slider-scale","aria-hidden":"true",children:[e.jsx("span",{children:"1.05"}),e.jsx("span",{children:"1.75"}),e.jsx("span",{children:"2.50"})]}),e.jsxs("p",{className:"p3-help-note",children:["低い ",e.jsx(r,{tex:"c = 1.05"})," でも ",e.jsx(r,{tex:"\\zeta,\\zeta'"})," の Euler-Maclaurin 評価により ",e.jsx(r,{tex:"P_T(x)"})," を直接数値積分しています。"]})]}),e.jsxs("div",{className:"p3-control-block",children:[e.jsxs("span",{className:"p3-control-label",children:["読み取り・上界評価点 ",e.jsx(r,{tex:"x_0"})]}),e.jsx("div",{className:"p3-segmented",role:"group","aria-label":"読み取り対象点 x₀ の切替",children:me.map(n=>e.jsx("button",{type:"button",className:`p3-segmented-btn${a===n.x?" is-active":""}`,"aria-pressed":a===n.x,"aria-label":`${n.label}（${n.role}）を選択`,onClick:()=>R(n.x),children:n.label},n.x))})]}),e.jsxs("div",{className:"p3-control-block",children:[e.jsx("span",{className:"p3-control-label",children:"右パネル縦軸スケール"}),e.jsxs("div",{className:"p3-segmented",role:"group","aria-label":"右パネルの縦軸スケール切替",children:[e.jsx("button",{type:"button",className:`p3-segmented-btn${f==="linear"?" is-active":""}`,"aria-pressed":f==="linear","aria-label":"右パネルの縦軸を線形表示にする",onClick:()=>V("linear"),children:"線形（非単調振動を直視）"}),e.jsx("button",{type:"button",className:`p3-segmented-btn${f==="log"?" is-active":""}`,"aria-pressed":f==="log","aria-label":"右パネルの縦軸を対数表示にする",onClick:()=>V("log"),children:"対数（log₁₀）"})]})]}),e.jsxs("div",{className:"p3-control-block",children:[e.jsxs("label",{className:`p3-toggle-label${g?" is-checked":""}`,children:[e.jsx("input",{type:"checkbox",className:"p3-toggle-input",checked:g,"aria-label":"真の階段 ψ₀(x)（跳び点の中点ドット付き）を表示",onChange:n=>w(n.target.checked)}),e.jsxs("span",{children:["真の階段 ",e.jsx(r,{tex:"\\psi_0(x)"}),"（跳び点の中点ドット付き）を表示"]})]}),e.jsxs("label",{className:`p3-toggle-label${j?" is-checked":""}`,children:[e.jsx("input",{type:"checkbox",className:"p3-toggle-input",checked:j,"aria-label":"補題 26.1・定理 26.1(1) の理論誤差包絡線 ±B_Λ(x, T) を表示",onChange:n=>Y(n.target.checked)}),e.jsxs("span",{children:["補題 26.1・定理 26.1(1) の理論誤差包絡線"," ",e.jsx(r,{tex:"\\pm B_\\Lambda(x, T)"})," を表示"]})]})]})]}),e.jsxs("div",{className:"p3-card","aria-live":"polite",children:[e.jsx("h5",{className:"p3-card-title",children:"数値読み取り"}),e.jsxs("div",{className:"p3-subhead",children:[e.jsxs("span",{children:["選択点 ",e.jsx(r,{tex:`x_0 = ${a}`}),"（",(Z=me.find(n=>n.x===a))==null?void 0:Z.role,"）"]}),e.jsx("span",{className:"p3-kind-tag is-approx",children:"直接求積"})]}),e.jsxs("dl",{className:"p3-readout-list",children:[e.jsxs("div",{className:"p3-readout-row",children:[e.jsxs("dt",{className:"p3-readout-key",children:["パラメータ (",e.jsx(r,{tex:"T,\\, c"}),")"]}),e.jsxs("dd",{className:"p3-readout-val",children:["T = ",$,", c = ",l.toFixed(2)]})]}),e.jsxs("div",{className:"p3-readout-row",children:[e.jsxs("dt",{className:"p3-readout-key",children:["打ち切り積分 ",e.jsx(r,{tex:`P_T(${a})`})," ／ 真値"," ",e.jsx(r,{tex:`\\psi_0(${a})`})]}),e.jsxs("dd",{className:"p3-readout-val is-primary",children:[h.pVal.toFixed(5)," ／ ",h.psiVal.toFixed(5)]})]}),e.jsxs("div",{className:"p3-readout-row is-highlight",children:[e.jsxs("dt",{className:"p3-readout-key",children:["実誤差 ",e.jsx(r,{tex:"\\lvert P_T(x_0) - \\psi_0(x_0)\\rvert"})]}),e.jsx("dd",{className:"p3-readout-val is-rose",children:L(h.absErr,3)})]}),e.jsxs("div",{className:"p3-readout-row",children:[e.jsxs("dt",{className:"p3-readout-key",children:["定理 26.1(1) 理論上界 ",e.jsx(r,{tex:"B_\\Lambda(x_0, T)"}),"（浮動小数点近似）"]}),e.jsx("dd",{className:"p3-readout-val is-amber",children:L(h.bound.total,3)}),e.jsxs("p",{className:"p3-readout-sub",children:["内訳：",e.jsx(r,{tex:`n \\le ${B}`})," 和"," ",L(h.bound.finiteSum,2),h.bound.atXTerm>0?` + (n=x₀項 ${L(h.bound.atXTerm,2)})`:""," ","+ 尾部上界 ",L(h.bound.tailBound,2),"（近似表示・非保証）"]})]})]}),e.jsxs("div",{className:"p3-subhead",children:[e.jsxs("span",{children:["3 点の同時誤差比較（現在 T = ",$,"）"]}),e.jsx("span",{className:"p3-kind-tag is-amber",children:"非単調"})]}),e.jsxs("dl",{className:"p3-readout-list",children:[e.jsxs("div",{className:"p3-readout-row",children:[e.jsxs("dt",{className:"p3-readout-key",children:[e.jsx(r,{tex:"x = 12.5"}),"（連続・半整数点）"]}),e.jsx("dd",{className:"p3-readout-val is-secondary",children:L(h.err125,3)})]}),e.jsxs("div",{className:"p3-readout-row",children:[e.jsxs("dt",{className:"p3-readout-key",children:[e.jsx(r,{tex:"x = 13.0"}),"（跳び点・中点規約）"]}),e.jsx("dd",{className:"p3-readout-val is-primary",children:L(h.err13,3)})]}),e.jsxs("div",{className:"p3-readout-row",children:[e.jsxs("dt",{className:"p3-readout-key",children:[e.jsx(r,{tex:"x = 13.02"}),"（跳びに近く上界が緩い）"]}),e.jsx("dd",{className:"p3-readout-val is-rose",children:L(h.err1302,3)}),e.jsxs("p",{className:"p3-readout-sub",children:["振動の尺度 ",e.jsx(r,{tex:"1/\\lvert\\log(13.02/13)\\rvert"})," ≈"," ",qe.toFixed(1),"（定理 26.1(1) の ",e.jsx(r,{tex:"\\min"})," 切替は"," ",e.jsx(r,{tex:"1/(\\pi\\lvert\\log(13.02/13)\\rvert) \\approx 207"}),"）"]})]})]}),e.jsxs("div",{className:"p3-insight-box is-amber",children:[e.jsx("strong",{children:"収束と上界の観察："}),"3 曲線はいずれも ",e.jsx(r,{tex:"T"})," に対して単調減少ではなく振動しながら収束します。",e.jsx(r,{tex:"x = 13.02"})," は跳び ",e.jsx(r,{tex:"x = 13"})," に近く理論上界が緩くなりますが、",e.jsx(r,{tex:"1/\\lvert\\log(13.02/13)\\rvert \\approx 650.5"})," は振動の尺度であり（定理 26.1(1) の"," ",e.jsx(r,{tex:"\\min"})," 切替自体は ",e.jsx(r,{tex:"1/(\\pi\\lvert\\log(13.02/13)\\rvert) \\approx 207"}),"）、 実誤差は非単調で ",e.jsx(r,{tex:"c = 2.3,\\, T = 15"})," のように約 0.039 まで小さくなる設定もあります。 なお上界トグルをオンにしても、主曲線が見やすい縦軸範囲を保ったまま包絡線を表示します。"]})]})]})]})}const Fe=`# 第<!--chnum:perron-distributions-->26<!--/chnum-->章 鋭い階段を切り出す複素積分——打ち切りペロン公式と零点を避ける水平路評価

<!--ch:weil-explicit-formula-->[第25章](./ch25-weil-smoothed-explicit-formula.md)<!--/ch-->では、滑らかな試験関数$w \\in C_c^\\infty((0, \\infty))$を用いることで、メリン変換$\\widetilde{w}(s)$の急減衰$O(\\lvert t\\rvert^{-A})$に支えられた絶対収束のもとで明示公式（<!--ref:weil-explicit-formula#thm-25-1|第{n}章 定理 {n}.1-->[第25章 定理 25.1](./ch25-weil-smoothed-explicit-formula.md#thm-25-1)<!--/ref-->）を証明した。一方、生の計数関数$\\psi(x) = \\sum_{n \\le x}\\Lambda(n)$については、<!--ref:zeta-wall#thm-5-2|第{n}章 定理 {n}.2-->[第5章 定理 5.2](./ch05-log-derivative-and-real-wall.md#thm-5-2)<!--/ref-->で実数$s > 1$に対する積分変換$-\\frac{\\zeta'(s)}{\\zeta(s)} = s\\int_1^\\infty \\psi(t)t^{-s-1}\\,dt$を確かめたものの（同じ部分和分と$\\psi(t) = O(t)$により$\\operatorname{Re}(s) > 1$でも成立）、滑らかな窓を介さず生の核でこれを直接反転し、打ち切り誤差まで定量的に評価する手段はまだ得ていなかった。

ここから始まる第V部「鋭い階段と古典論の到達点」では、滑らかな窓を外して生の素数階段$\\psi_0(x) = \\sum_{n \\le x}' \\Lambda(n)$（素数冪の位置で垂直に跳び、跳びの点では左右極限の平均をとる関数）そのものを扱い、明示公式の完成から無条件の素数定理、さらにリーマン予想と同値な誤差評価の定式化までを進む。

ところが、積分核を急減少する$\\widetilde{w}(s)$から生の階段を切り出す$\\frac{1}{s}$へ取り替えると、前の道具だけでは直ちに壁にぶつかる。被積分関数$F_x(s) := \\bigl(-\\frac{\\zeta'(s)}{\\zeta(s)}\\bigr)\\frac{x^s}{s}$の極における留数——たとえば$s = 1$での留数$x$や、重複度$m_\\rho$の非自明零点$s = \\rho$での留数$-m_\\rho\\frac{x^\\rho}{\\rho}$——自体は<!--ref:residues#thm-9-3|第{n}章 定理 {n}.3-->[第9章 定理 9.3](./ch09-laurent-series-and-residues.md#thm-9-3)<!--/ref-->で既に計算できる（<!--ref:zeta-wall#thm-5-2|第{n}章 定理 {n}.2-->[第5章 定理 5.2](./ch05-log-derivative-and-real-wall.md#thm-5-2)<!--/ref-->で主項を取り除くために$\\frac{s}{s - 1}$を引いた操作とは異なり、ここでは$F_x(s)$自身の極の留数を拾う）。実際、任意の実数$y > 0$と$c > 0$に対し、高さについて対称な極限

$$
\\lim_{T \\to \\infty}\\frac{1}{2\\pi i}\\int_{c - iT}^{c + iT} \\frac{y^s}{s}\\,ds
= \\begin{cases}
1 & (y > 1), \\\\
\\frac{1}{2} & (y = 1), \\\\
0 & (0 < y < 1)
\\end{cases}
$$

は美しい不連続階段を切り出すが、$\\lvert s\\rvert^{-1} = (c^2 + t^2)^{-1/2}$は縦方向に**絶対可積分ではない**（$\\int_{-\\infty}^\\infty \\frac{dt}{\\sqrt{c^2 + t^2}} = \\infty$）。したがって$\\widetilde{w}(s)$の急減衰も、無限区間での項別積分交換を与える<!--ref:improper-integrals-fubini#cor-18-1|第{n}章 系 {n}.1-->[第18章 系 18.1](./ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->も、そのままでは使えない。

そこで本章で解く問いは明確である：**垂直線上の積分を有限の高さ$T$で打ち切ったとき、生のディリクレ級数の逆変換と零点を避ける水平積分路の誤差を$x$と$T$の明示的な関数としてどこまで定量的に抑えられるか。**まず有限区間$[-T, T]$の上で**打ち切りペロン公式**（truncated Perron formula）を確立し、続いて任意の実高さ$T \\ge 2$の近くで非自明零点を避ける水平路と左半平面の寄与を押さえて、次章以降へ直結する**打ち切り明示公式**を証明しよう。

---

<a id="sec-26-1"></a>
## §26.1 不連続積分と打ち切りペロン公式の完全証明

::: prereq
### 一様収束と項別積分 | <!--ref:zeta-euler#thm-4-1|第{n}章 §{n}.1 定理 {n}.1-->[第4章 §4.1 定理 4.1](./ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref-->
有限閉区間上の広義ではない一様収束級数の項別積分可能性（ワイエルシュトラスのM判定法）。
### 留数定理とコーシーの積分定理 | <!--ref:cauchy-integral#thm-7-2|第{n}章 §{n}.2 定理 {n}.2-->[第7章 §7.2 定理 7.2](./ch07-cauchy-integral-and-analyticity.md#thm-7-2)<!--/ref-->・<!--ref:residues#thm-9-3|第{n}章 §{n}.3 定理 {n}.3-->[第9章 §9.3 定理 9.3](./ch09-laurent-series-and-residues.md#thm-9-3)<!--/ref-->
単一閉曲線・区分的滑らか路上の積分路変形と$s = 0$の留数計算。
### チェビシェフの不等式と$\\zeta'/\\zeta$の級数 | <!--ref:prime-map#thm-3-2|第{n}章 §{n}.2 定理 {n}.2-->[第3章 §3.2 定理 3.2](./ch03-chebyshev-and-prime-error.md#thm-3-2)<!--/ref-->・<!--ref:identity-continuation#thm-8-5|第{n}章 §{n}.4 定理 {n}.5-->[第8章 §8.4 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (2)
$\\psi(x) \\asymp x$と$\\operatorname{Re}(s) > 1$上の$-\\zeta'(s)/\\zeta(s) = \\sum_{n=1}^\\infty \\Lambda(n)n^{-s}$。
:::

抽象記号に入る前に、たとえば$c = 2$を固定し、$x = 8.01$と$T = 100$を置いて比$y = x/n$の振る舞いを2つ比べてみよう。$n = 2$では$y = 4.005$と$1$から離れているため$\\log y \\approx 1.388$となり、被積分関数の位相因子$y^{it} = e^{it\\log y}$が区間$[-100, 100]$で何十周も回転して相殺するため、長方形で閉じて得る誤差上界$\\frac{y^c}{\\pi T\\lvert\\log y\\rvert} \\approx \\frac{16.04}{100\\pi \\times 1.388} \\approx 0.037$が十分に小さく効く。ところが$n = 8$のように$x$のすぐ隣に来ると$y = 8.01/8 = 1.00125$より$\\log y \\approx 0.00125$と分母が極端に縮み、$T = 100$の範囲では位相が$1$ラジアンも回らず相殺が起きない（$\\frac{1}{\\pi T\\log y} > 2.5$となって$1$を超えるため、長方形評価$\\frac{y^c}{\\pi T\\log y}$も円弧評価$y^c \\approx 1.0025$を上回る）。さらにちょうど跳びの点$x = 8, n = 8$（$y = 1$）では振動自体が消え、$s = c + it$に沿う積分の虚部は奇関数となって消えるが、下の<!--ref:perron-distributions#lem-26-1|補題 {n}.1-->[補題 26.1](#lem-26-1)<!--/ref--> (3)の通り$c > 0$を固定した有限の高さ$T$では$I(1; c, T) = \\frac{1}{\\pi}\\arctan(T/c) < \\frac{1}{2}$（$c = 2, T = 100$なら約$0.494$）であり、$T \\to \\infty$で初めて中点$\\frac{1}{2}$に近づく。とくに$x = n = 8$では重み$\\Lambda(8) = \\log 2$を掛けたこの一段の寄与が極限で半分$\\frac{\\log 2}{2}$となり、<!--ch:distributions-weil-->[第24章](./ch24-distributions-and-weil-explicit-formula.md)<!--/ch-->の超関数微分が一段の跳び全体$\\log 2$を拾い出したのに対し、ここでは<!--ch:mollifiers-smoothed-primes-->[第23章](./ch23-mollifiers-and-smoothed-prime-sums.md)<!--/ch-->の対称軟化子と同じく中点値に対する半分の増分を与える。

まず核となる単一の項$\\frac{1}{2\\pi i}\\int_{c - iT}^{c + iT} \\frac{y^s}{s}\\,ds$が、$y > 1,\\ y = 1,\\ 0 < y < 1$のそれぞれで真の値$1,\\ \\frac{1}{2},\\ 0$にどれだけの誤差で近づくかを完全に押さえよう。上の数値例で見た「$y$が$1$から遠いときは$y^c$の係数$\\frac{1}{\\pi T\\lvert\\log y\\rvert}$で抑え、近いときは円弧評価の係数$1$で頭打ちにする」という切り替えが、誤差上界$y^c\\min\\!\\left(1,\\, \\frac{1}{\\pi T\\lvert\\log y\\rvert}\\right)$としてそのまま現れる<!--mn:mn-26-1-->。

::: margin mn-26-1 | 円弧と長方形の使い分け | $y^c\\min\\!\\left(1,\\, \\frac{1}{\\pi T\\lvert\\log y\\rvert}\\right)$
直線分$[c - iT, c + iT]$を「長方形」で閉じると水平辺の長さは無限ですが分母$\\lvert\\sigma \\pm iT\\rvert \\ge T$を得て$\\frac{y^c}{\\pi T\\lvert\\log y\\rvert}$の評価が出ます。一方「半径$R = \\sqrt{c^2 + T^2}$の円弧」で閉じると、$y$が$1$にどれほど近くても分子が$\\lvert y^s\\rvert \\le y^c$、被積分関数が$\\lvert y^s/s\\rvert \\le \\frac{y^c}{R}$に抑えられるため、弧長高々$2\\pi R$との積を$2\\pi$で割って$y^c$（すなわち因子$1$）で抑えられるのです。
:::

<a id="lem-26-1"></a>
> **補題 26.1（打ち切り不連続積分の厳密誤差評価）**
> 実数$c > 0,\\ T > 0$および$y > 0$に対し、
>
> $$
> \\begin{aligned}
> I(y; c, T) &:= \\frac{1}{2\\pi i}\\int_{c - iT}^{c + iT} \\frac{y^s}{s}\\,ds, \\\\
> \\delta(y) &:= \\begin{cases}
> 1 & (y > 1), \\\\
> \\frac{1}{2} & (y = 1), \\\\
> 0 & (0 < y < 1)
> \\end{cases}
> \\end{aligned}
> $$
>
> とおく。このとき次が成り立つ：
>
> 1. $y > 1$のとき
>
>    $$
>    \\bigl\\lvert I(y; c, T) - 1\\bigr\\rvert
>    \\le y^c \\min\\!\\left(1,\\, \\frac{1}{\\pi T\\log y}\\right).
>    $$
>
> 2. $0 < y < 1$のとき
>
>    $$
>    \\bigl\\lvert I(y; c, T)\\bigr\\rvert
>    \\le y^c \\min\\!\\left(1,\\, \\frac{1}{\\pi T\\lvert\\log y\\rvert}\\right).
>    $$
>
> 3. $y = 1$のとき$I(1; c, T) = \\frac{1}{\\pi}\\arctan\\!\\left(\\frac{T}{c}\\right)$であり、
>
>    $$
>    \\begin{aligned}
>    \\left\\lvert I(1; c, T) - \\frac{1}{2}\\right\\rvert
>    &= \\frac{1}{\\pi}\\arctan\\!\\left(\\frac{c}{T}\\right) \\\\
>    &\\le \\min\\!\\left(\\frac{1}{2},\\, \\frac{c}{\\pi T}\\right).
>    \\end{aligned}
>    $$

**証明.** **(1) $y > 1$の場合.** まず$\\frac{y^c}{\\pi T\\log y}$の上界を示す。任意の$\\sigma_0 > 0$をとり、右辺$c$、左辺$-\\sigma_0$、上下$\\pm iT$の長方形の正の向きの境界を$\\Gamma_{\\sigma_0}$とすると、内部には$s = 0$の$1$位の極（$\\frac{y^s}{s}$の留数は$y^0 = 1$）のみが含まれるため、留数定理（<!--ref:residues#thm-9-3|第{n}章 定理 {n}.3-->[第9章 定理 9.3](./ch09-laurent-series-and-residues.md#thm-9-3)<!--/ref-->）より

$$
\\begin{aligned}
I(y; c, T) - 1
&= -\\frac{1}{2\\pi i}\\int_{c + iT}^{-\\sigma_0 + iT} \\frac{y^s}{s}\\,ds \\\\
&\\quad - \\frac{1}{2\\pi i}\\int_{-\\sigma_0 + iT}^{-\\sigma_0 - iT} \\frac{y^s}{s}\\,ds \\\\
&\\quad - \\frac{1}{2\\pi i}\\int_{-\\sigma_0 - iT}^{c - iT} \\frac{y^s}{s}\\,ds.
\\end{aligned}
$$

上下$2$つの水平辺上では$\\lvert\\sigma \\pm iT\\rvert \\ge T$かつ$\\lvert y^{\\sigma \\pm iT}\\rvert = y^\\sigma$であるから、各水平辺積分の絶対値は

$$
\\begin{aligned}
\\frac{1}{2\\pi T}\\int_{-\\sigma_0}^{c} y^\\sigma\\,d\\sigma
&= \\frac{y^c - y^{-\\sigma_0}}{2\\pi T\\log y} \\\\
&\\le \\frac{y^c}{2\\pi T\\log y}
\\end{aligned}
$$

で抑えられる。一方、左辺の垂直積分は区間長$2T$上で$\\lvert s\\rvert \\ge \\sigma_0$より絶対値高々$\\frac{2T}{2\\pi\\sigma_0} y^{-\\sigma_0}$となり、$y > 1$ゆえ$\\sigma_0 \\to +\\infty$で$0$に収束する。$2$つの水平辺を合わせれば$\\lvert I(y; c, T) - 1\\rvert \\le \\frac{y^c}{\\pi T\\log y}$を得る。

次に$y^c$の上界を示す。原点中心で両端点$c \\pm iT$を通る円（半径$R := \\sqrt{c^2 + T^2}$）の左側の円弧$\\mathcal{C}_L := \\{R e^{i\\theta} : \\theta_0 \\le \\theta \\le 2\\pi - \\theta_0\\}$（ただし$c + iT = R e^{i\\theta_0},\\ \\theta_0 \\in (0, \\frac{\\pi}{2})$）を考え、線分$[c - iT, c + iT]$と$\\mathcal{C}_L$で囲まれた正の向きの閉曲線に留数定理を適用する。円弧の左内部に$s = 0$が入るので、

$$
I(y; c, T) - 1
= -\\frac{1}{2\\pi i}\\int_{\\mathcal{C}_L} \\frac{y^s}{s}\\,ds.
$$

$\\mathcal{C}_L$上で$s = R e^{i\\theta}$の実部は$R\\cos\\theta \\le R\\cos\\theta_0 = c$（$\\theta \\in [\\theta_0, 2\\pi - \\theta_0]$より）、$y > 1$ゆえ$\\lvert y^s\\rvert = y^{R\\cos\\theta} \\le y^c$であり、$\\lvert y^s/s\\rvert \\le \\frac{y^c}{R}$と$ds = i R e^{i\\theta}\\,d\\theta$より

$$
\\begin{aligned}
\\bigl\\lvert I(y; c, T) - 1\\bigr\\rvert
&\\le \\frac{1}{2\\pi}\\int_{\\theta_0}^{2\\pi - \\theta_0} y^c\\,d\\theta \\\\
&= \\frac{2\\pi - 2\\theta_0}{2\\pi}\\,y^c \\\\
&\\le y^c.
\\end{aligned}
$$

両者を合わせれば(1)が成立する。

**(2) $0 < y < 1$の場合.** まったく同様に右半平面側へ変形する（極$s = 0$は外部にあるため留数項は$0$）。右辺$\\sigma_0 > c$の長方形では上下水平辺の絶対値がそれぞれ$\\frac{1}{2\\pi T}\\int_c^{\\sigma_0} y^\\sigma\\,d\\sigma \\le \\frac{y^c}{2\\pi T\\lvert\\log y\\rvert}$以下（$\\log y < 0$より）、右垂直辺の絶対値が$\\frac{T}{\\pi\\sigma_0} y^{\\sigma_0}$以下（$\\sigma_0 \\to \\infty$で$0$）となるため$\\lvert I(y; c, T)\\rvert \\le \\frac{y^c}{\\pi T\\lvert\\log y\\rvert}$。また右側円弧$\\mathcal{C}_R := \\{R e^{i\\theta} : -\\theta_0 \\le \\theta \\le \\theta_0\\}$（$\\operatorname{Re}(s) = R\\cos\\theta \\ge c$ゆえ$0 < y < 1$で$\\lvert y^s\\rvert \\le y^c$、$\\lvert y^s/s\\rvert \\le \\frac{y^c}{R}$）上へコーシーの積分定理（<!--ref:cauchy-integral#thm-7-2|第{n}章 定理 {n}.2-->[第7章 定理 7.2](./ch07-cauchy-integral-and-analyticity.md#thm-7-2)<!--/ref-->）で移せば$\\lvert I(y; c, T)\\rvert \\le \\frac{2\\theta_0}{2\\pi}y^c \\le \\frac{1}{2}y^c \\le y^c$となる。よって(2)が成り立つ。

**(3) $y = 1$の場合.** $s = c + it$（$-T \\le t \\le T,\\ ds = i\\,dt$）を直接代入すると、奇関数$\\frac{t}{c^2 + t^2}$の積分が消えて

$$
\\begin{aligned}
I(1; c, T)
&= \\frac{1}{2\\pi}\\int_{-T}^{T} \\frac{1}{c + it}\\,dt \\\\
&= \\frac{1}{2\\pi}\\int_{-T}^{T} \\frac{c - it}{c^2 + t^2}\\,dt \\\\
&= \\frac{1}{\\pi}\\int_{0}^{T} \\frac{c}{c^2 + t^2}\\,dt \\\\
&= \\frac{1}{\\pi}\\arctan\\!\\left(\\frac{T}{c}\\right).
\\end{aligned}
$$

$u := \\frac{T}{c} > 0$に対し$\\frac{\\pi}{2} - \\arctan u = \\arctan\\!\\left(\\frac{1}{u}\\right) = \\arctan\\!\\left(\\frac{c}{T}\\right) \\le \\min\\!\\left(\\frac{\\pi}{2},\\, \\frac{c}{T}\\right)$（$x \\ge 0$で$\\arctan x \\le x$）ゆえ、$\\lvert I(1; c, T) - \\frac{1}{2}\\rvert = \\frac{1}{\\pi}\\arctan\\!\\left(\\frac{c}{T}\\right) \\le \\min\\!\\left(\\frac{1}{2},\\, \\frac{c}{\\pi T}\\right)$となる。$\\blacksquare$

### ディリクレ級数への総和と打ち切りペロン公式

単一の比$y = x/n$に対する打ち切り誤差が$y^c\\min\\!\\bigl(1, \\frac{1}{\\pi T\\lvert\\log y\\rvert}\\bigr)$（$y = 1$では$\\min\\!\\bigl(\\frac{1}{2}, \\frac{c}{\\pi T}\\bigr)$）で抑えられたいま、これに係数$a_n$や$\\Lambda(n)$を掛けてすべての$n \\ge 1$にわたり足し上げたとき、分母$\\lvert\\log(x/n)\\rvert$が縮む$n \\approx x$の近傍と無限和の尾部を合わせた総誤差はどう評価できるだろうか。

いま証明した<!--ref:perron-distributions#lem-26-1|補題 {n}.1-->[補題 26.1](#lem-26-1)<!--/ref-->を一般の絶対収束ディリクレ級数と$-\\frac{\\zeta'(s)}{\\zeta(s)}$へ流し込めば、**打ち切りペロン公式**が「任意の範囲で一様な定量評価」と「固定点・素数冪不含コンパクト区間上の精密評価」の両面で直ちに得られる！

<a id="thm-26-1"></a>
> **定理 26.1（打ち切りペロン公式）**
> 1. **一般ディリクレ級数版**
>    複素数列$(a_n)_{n \\ge 1}$のディリクレ級数$F(s) := \\sum_{n=1}^\\infty a_n n^{-s}$が実数$c > 0$において絶対収束する（$\\sum_{n=1}^\\infty \\lvert a_n\\rvert n^{-c} < \\infty$）とする。このとき任意の$x > 0,\\ T > 0$に対して
>
>    $$
>    \\sum_{n \\le x}' a_n
>    = \\frac{1}{2\\pi i}\\int_{c - iT}^{c + iT} F(s)\\,\\frac{x^s}{s}\\,ds + E_F(x, T)
>    $$
>
>    が成り立ち、誤差$E_F(x, T)$は次のように上から抑えられる（ただし$x \\in \\mathbb{N}$で$a_x$、$x \\notin \\mathbb{N}$で$a_x := 0$とする）：
>
>    $$
>    \\begin{aligned}
>    \\bigl\\lvert E_F(x, T)\\bigr\\rvert
>    &\\le \\sum_{\\substack{n \\ge 1 \\\\ n \\ne x}} \\lvert a_n\\rvert \\left(\\frac{x}{n}\\right)^c \\min\\!\\left(1,\\, \\frac{1}{\\pi T\\lvert\\log(x/n)\\rvert}\\right) \\\\
>    &\\quad + \\lvert a_x\\rvert\\min\\!\\left(\\frac{1}{2},\\, \\frac{c}{\\pi T}\\right).
>    \\end{aligned}
>    $$
>
> 2. **チェビシェフ関数$\\psi_0(x)$の打ち切りペロン表示（一様形および局所形）**
>    - **(A) 全領域$(x \\ge 2,\\ T \\ge 2)$における一様評価**
>      $c := 1 + \\frac{1}{\\log x}$とおくと、すべての$x \\ge 2$と$T \\ge 2$に対して一様に
>
>      $$
>      \\begin{aligned}
>      \\psi_0(x)
>      &= \\frac{1}{2\\pi i}\\int_{c - iT}^{c + iT} \\left(-\\frac{\\zeta'(s)}{\\zeta(s)}\\right)\\frac{x^s}{s}\\,ds \\\\
>      &\\quad + O\\!\\left(\\frac{x(\\log x)^2}{T} + (\\log x)\\min\\!\\left(1,\\, \\frac{x}{T\\langle x\\rangle}\\right)\\right)
>      \\end{aligned}
>      $$
>
>      が成り立つ（ただし$\\langle x\\rangle := \\min\\{\\lvert x - n\\rvert : n \\in \\mathbb{N}_{\\ge 2},\\ n \\ne x\\}$とし、特に半整数$x = N + \\frac{1}{2}$では$\\langle x\\rangle = \\frac{1}{2}$ゆえ誤差は$O\\!\\left(\\frac{x(\\log x)^2}{T}\\right)$となる）。
>    - **(B) 固定$x > 1$および素数冪を含まないコンパクト区間上の評価**
>      任意の固定された$c > 1$に対して、まず個別の$x > 1$を固定すると$T \\ge 2$で誤差$\\psi_0(x) - \\frac{1}{2\\pi i}\\int_{c - iT}^{c + iT}\\bigl(-\\frac{\\zeta'(s)}{\\zeta(s)}\\bigr)\\frac{x^s}{s}\\,ds$は$O_{x, c}(1/T)$となる。さらに素数冪を$1$つも含まない任意の有界閉区間$[a, b] \\subset (1, \\infty)$上では、$x \\in [a, b]$に関して一様に
>
>      $$
>      \\begin{aligned}
>      \\psi_0(x)
>      &= \\frac{1}{2\\pi i}\\int_{c - iT}^{c + iT} \\left(-\\frac{\\zeta'(s)}{\\zeta(s)}\\right)\\frac{x^s}{s}\\,ds \\\\
>      &\\quad + O_{a, b, c}\\!\\left(\\frac{1}{T}\\right)
>      \\end{aligned}
>      $$
>
>      が成り立つ。

**証明.** **(1)** 線分$s = c + it$（$t \\in [-T, T]$）上で各$n \\ge 1$に対して$\\lvert a_n n^{-s} \\frac{x^s}{s}\\rvert \\le \\frac{x^c}{c}\\frac{\\lvert a_n\\rvert}{n^c}$であり、$\\sum_{n=1}^\\infty \\frac{\\lvert a_n\\rvert}{n^c} < \\infty$ゆえ、級数$\\sum_{n=1}^\\infty a_n \\frac{(x/n)^s}{s}$は有界閉区間$t \\in [-T, T]$上で絶対かつ一様収束する。よってワイエルシュトラスの項別積分定理（<!--ref:zeta-euler#thm-4-1|第{n}章 定理 {n}.1-->[第4章 定理 4.1](./ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref--> (2)）により積分と無限和を交換でき、

$$
\\frac{1}{2\\pi i}\\int_{c - iT}^{c + iT} F(s)\\,\\frac{x^s}{s}\\,ds
= \\sum_{n = 1}^{\\infty} a_n\\,I\\!\\left(\\frac{x}{n}; c, T\\right).
$$

ここで中点規約$\\sum_{n \\le x}' a_n = \\sum_{n = 1}^\\infty a_n \\delta(x/n)$との差をとって<!--ref:perron-distributions#lem-26-1|補題 {n}.1-->[補題 26.1](#lem-26-1)<!--/ref-->を各項$y = x/n$に適用すれば、求める上界が直ちに従う。

**(2)** <!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (2)より$a_n = \\Lambda(n)$のディリクレ級数は$F(s) = -\\frac{\\zeta'(s)}{\\zeta(s)}$（$\\operatorname{Re}(s) > 1$で絶対収束）である。

まず**(A)**を証明するため$x \\ge 2,\\ T \\ge 2$と$c = 1 + \\frac{1}{\\log x}$をとる。ここで$c = 1 + \\frac{1}{\\log x}$と選ぶのは、級数側の発散因子$(c - 1)^{-1}$と$x^c$の積$\\frac{x^c}{c - 1}$（$c > 1$）が導関数$\\frac{d}{dc}\\bigl(\\frac{x^c}{c - 1}\\bigr) = \\frac{x^c((c - 1)\\log x - 1)}{(c - 1)^2}$よりちょうど$c = 1 + \\frac{1}{\\log x}$で最小値$e\\,x\\log x$をとるためである（他方、次の第2段で$x$に最も近い整数$n_0 \\ne x$だけを1個抜き出すのは、その項だけ$\\lvert\\log(x/n_0)\\rvert$が小さくなり得る一方、残りの整数は$\\lvert x - n\\rvert \\ge \\frac{1}{2}$だけ離れて調和和にまとまるという別の理由による）。実際、$x^c = e\\,x$かつ$1 < c \\le 1 + \\frac{1}{\\log 2}$である。さらに<!--ref:prime-map#thm-3-2|第{n}章 定理 {n}.2-->[第3章 定理 3.2](./ch03-chebyshev-and-prime-error.md#thm-3-2)<!--/ref-->の$\\psi(t) \\le C t$に部分和分を適用すると、$\\sum_{n=2}^\\infty \\frac{\\Lambda(n)}{n^c} = O(\\log x)$が得られる<!--mn:mn-26-2-->。

::: margin mn-26-2 | $-\\zeta'(c)/\\zeta(c) = O(\\log x)$の初等的導出 | $\\sum_{n=2}^\\infty \\frac{\\Lambda(n)}{n^c} = O(\\log x)$
任意の整数$N \\ge 2$に対する部分和分$\\sum_{n=2}^N \\frac{\\Lambda(n)}{n^c} = \\frac{\\psi(N)}{N^c} + c\\int_2^N \\frac{\\psi(t)}{t^{c+1}}\\,dt$で$N \\to \\infty$をとると、<!--ref:prime-map#thm-3-2|第{n}章 定理 {n}.2-->[第3章 定理 3.2](./ch03-chebyshev-and-prime-error.md#thm-3-2)<!--/ref-->の$\\psi(t) \\le C t$より$\\frac{\\psi(N)}{N^c} \\le C N^{1 - c} \\to 0$であり、$\\sum_{n=2}^\\infty \\frac{\\Lambda(n)}{n^c} = c\\int_2^\\infty \\frac{\\psi(t)}{t^{c+1}}\\,dt \\le Cc\\int_1^\\infty t^{-c}\\,dt = \\frac{Cc}{c - 1}$となります。$c = 1 + \\frac{1}{\\log x} \\le 1 + \\frac{1}{\\log 2}$から直ちに$O(\\log x)$が得られます。
:::

そこで(1)の誤差上界（$\\Lambda(1) = 0$ゆえ和は$n \\ge 2$のみ）を次の$3$つに分解する：

1. **$n \\le \\frac{x}{2}$または$n \\ge 2x$の範囲**
   このとき$\\lvert\\log(x/n)\\rvert \\ge \\log 2$ゆえ、寄与の和は

   $$
   \\begin{aligned}
   &\\sum_{\\substack{n \\le x/2 \\\\ \\text{or } n \\ge 2x}} \\frac{\\Lambda(n)}{\\pi T\\log 2}\\left(\\frac{x}{n}\\right)^c \\\\
   &\\qquad \\le \\frac{e\\,x}{\\pi T\\log 2}\\sum_{n = 2}^{\\infty} \\frac{\\Lambda(n)}{n^c} \\\\
   &\\qquad \\ll \\frac{x\\log x}{T}.
   \\end{aligned}
   $$

2. **$\\frac{x}{2} < n < 2x$（ただし$n \\ne x$）の範囲**
   この範囲の任意の整数$n$に対して$\\lvert\\log(x/n)\\rvert \\ge \\frac{\\lvert x - n\\rvert}{2x}$が成り立つ（実際、$n < x$では$u := \\frac{x - n}{x} \\in (0, \\frac{1}{2})$に対し$\\log(x/n) = -\\log(1 - u) \\ge u = \\frac{x - n}{x}$であり、$n > x$では$v := \\frac{n - x}{x} \\in (0, 1)$に対し$\\log(n/x) = \\log(1 + v) = \\int_0^v \\frac{dt}{1 + t} \\ge \\frac{v}{2} = \\frac{n - x}{2x}$である）。また$c \\le 1 + \\frac{1}{\\log 2}$と$n < 2x$より、この範囲のすべての$n$で

   $$
   \\begin{aligned}
   \\Lambda(n)\\left(\\frac{x}{n}\\right)^c
   &\\le 2^{1 + 1/\\log 2}\\log(2x) \\\\
   &\\ll \\log x
   \\end{aligned}
   $$

   が成り立つ。

   まず$x$に最も近い整数$n_0 \\in \\mathbb{N}_{\\ge 2}$（$n_0 \\ne x,\\ \\lvert x - n_0\\rvert = \\langle x\\rangle$）を$1$個だけ取り出す（$x \\ge 2$より$\\langle x\\rangle \\le 1$ゆえ常に$\\frac{x}{2} < n_0 < 2x$である）。すると$\\lvert\\log(x/n_0)\\rvert \\ge \\frac{\\langle x\\rangle}{2x}$より、$n_0$の寄与は

   $$
   \\ll (\\log x)\\min\\!\\left(1,\\, \\frac{x}{T\\langle x\\rangle}\\right)
   $$

   で抑えられる。

   残りの$\\frac{x}{2} < n < 2x$（$n \\ne x,\\ n \\ne n_0$）を満たす整数$n$を考える。$x \\in \\mathbb{N}$なら任意の$n \\ne x$で$\\lvert x - n\\rvert \\ge 1 \\ge \\frac{1}{2}$であり、$x \\notin \\mathbb{N}$なら$\\lfloor x\\rfloor \\ge 2$ゆえ$n_0$は全整数の中で$x$に最も近く、したがって$2\\lvert x - n\\rvert \\ge \\lvert x - n\\rvert + \\lvert x - n_0\\rvert \\ge \\lvert n - n_0\\rvert \\ge 1$、すなわち$\\lvert x - n\\rvert \\ge \\frac{1}{2}$が常に成り立つ。そこで$r := \\lceil\\lvert x - n\\rvert\\rceil$とおくと、すべての残りの$n$で$r \\ge 1$かつ$r \\le \\lceil x\\rceil \\le 2x$となる。さらに各$r \\ge 1$に対して$r - 1 < \\lvert x - n\\rvert \\le r$を満たす整数$n$は$x$の左右に高々$1$個ずつ合計高々$2$個しか存在せず、$r = 1$では$\\lvert x - n\\rvert \\ge \\frac{1}{2} = \\frac{r}{2}$、$r \\ge 2$では$\\lvert x - n\\rvert > r - 1 \\ge \\frac{r}{2}$より常に$\\lvert x - n\\rvert \\ge \\frac{r}{2}$、ゆえに$\\lvert\\log(x/n)\\rvert \\ge \\frac{r}{4x}$が成り立つ。調和和から

   $$
   \\begin{aligned}
   &\\sum_{\\substack{x/2 < n < 2x \\\\ n \\ne x, n_0}} \\Lambda(n)\\left(\\frac{x}{n}\\right)^c \\frac{1}{\\pi T\\lvert\\log(x/n)\\rvert} \\\\
   &\\qquad \\ll \\frac{x\\log x}{T}\\sum_{1 \\le r \\le \\lceil x\\rceil} \\frac{1}{r} \\\\
   &\\qquad \\ll \\frac{x(\\log x)^2}{T}
   \\end{aligned}
   $$

   を得る。

3. **$n = x$の項（$x \\in \\mathbb{N}$の場合）**
   $x \\notin \\mathbb{N}$ならこの項は$0$であり、$x \\in \\mathbb{N}_{\\ge 2}$のときも$c \\le 1 + \\frac{1}{\\log 2}$と$\\Lambda(x) \\le \\log x$から

   $$
   \\begin{aligned}
   \\Lambda(x)\\min\\!\\left(\\frac{1}{2},\\, \\frac{c}{\\pi T}\\right)
   &\\le \\frac{c\\log x}{\\pi T} \\\\
   &\\ll \\frac{\\log x}{T} \\\\
   &\\ll \\frac{x(\\log x)^2}{T}
   \\end{aligned}
   $$

   となって主誤差に吸収される。

以上$1, 2, 3$を合算すれば(A)が完全に証明された！

最後に**(B)**を確かめる。任意の$c > 1$を固定する。まず$x > 1$を$1$つ固定すると、集合$\\{\\lvert\\log(x/n)\\rvert : n \\ge 2,\\ n \\ne x\\}$には正の最小値$\\delta_x > 0$（$\\min_{n \\ne x}\\lvert\\log(x/n)\\rvert > 0$）が存在するから、(1)の右辺は$x = p^k$のときの項$\\Lambda(x)\\frac{c}{\\pi T}$も含めて$\\le \\frac{x^c}{\\pi T\\delta_x}\\sum_{n=2}^\\infty \\frac{\\Lambda(n)}{n^c} + \\frac{c\\log x}{\\pi T} = O_{x, c}(1/T)$となる。さらに$[a, b] \\subset (1, \\infty)$が素数冪を$1$つも含まないとき、素数冪でない$n$では$\\Lambda(n) = 0$ゆえ和は素数冪集合$\\mathcal{P}_{\\mathrm{pow}} = \\{p^k : p\\text{は素数},\\ k \\ge 1\\}$のみにわたる。離散閉集合$\\mathcal{P}_{\\mathrm{pow}}$とコンパクト集合$[a, b]$の距離は正の定数$d_{a, b} > 0$以上であり、$a \\le x \\le b$より$\\lvert\\log(x/n)\\rvert$も$(x, n) \\in [a, b] \\times \\mathcal{P}_{\\mathrm{pow}}$上一様に正定数$\\eta_{a, b} > 0$以上となる。しかも$[a, b]$上で$\\Lambda(x) = 0$であるから、すべての$x \\in [a, b]$で一様に

$$
\\begin{aligned}
\\bigl\\lvert E_\\Lambda(x, T)\\bigr\\rvert
&\\le \\frac{b^c}{\\pi T\\eta_{a, b}}\\sum_{n = 2}^{\\infty} \\frac{\\Lambda(n)}{n^c} \\\\
&= O_{a, b, c}\\!\\left(\\frac{1}{T}\\right)
\\end{aligned}
$$

が成り立つ。$\\blacksquare$

<a id="fig-26-01"></a>
::: figure fig-26-01 対話型図解 26.1：打ち切りペロン積分の高さ$T$による振動とギブズ現象
1. 打ち切り高さ$T \\in [5, 250]$と積分路の横座標$c \\in [1.05, 2.50]$を自由に動かし（$c$可変で<!--ref:perron-distributions#lem-26-1|補題 {n}.1-->[補題 26.1](#lem-26-1)<!--/ref-->・<!--ref:perron-distributions#thm-26-1|定理 {n}.1-->[定理 26.1](#thm-26-1)<!--/ref--> (1)を直接観察する構成であり、<!--ref:perron-distributions#thm-26-1|定理 {n}.1-->[定理 26.1](#thm-26-1)<!--/ref--> (2)の$c(x) = 1 + \\frac{1}{\\log x}$固定とは区別される）、左パネルで直接数値求積した複素線積分$P_T(x) = \\frac{1}{2\\pi i}\\int_{c - iT}^{c + iT}\\bigl(-\\frac{\\zeta'(s)}{\\zeta(s)}\\bigr)\\frac{x^s}{s}\\,ds$が素数冪$2, 3, 4, 5, 7, 8, 9, 11, 13, 16$の前後でギブズ振動（オーバーシュート）を起こしつつ、跳び点$x = 13$では中点$\\psi_0(13) = \\psi(13-) + \\frac{1}{2}\\log 13$へ近づく様子と、理論誤差包絡線$\\psi_0(x) \\pm B_\\Lambda(x, T)$を比較しよう。ここで$B_\\Lambda(x, T)$は<!--ref:perron-distributions#thm-26-1|定理 {n}.1-->[定理 26.1](#thm-26-1)<!--/ref--> (1)（$a_n = \\Lambda(n)$）の符号付き誤差$E_\\Lambda(x, T) = \\psi_0(x) - P_T(x)$に対する右辺の上界であり、$\\lvert E_\\Lambda(x, T)\\rvert \\le B_\\Lambda(x, T)$より$P_T(x)$は帯$\\psi_0(x) \\pm B_\\Lambda(x, T)$に収まる。
2. 右パネル（線形・対数軸切替）で$x = 12.5$（連続・半整数点）、$x = 13.0$（素数跳び点・中点規約）、$x = 13.02$（跳び直近点）における実誤差$\\lvert P_T(x) - \\psi_0(x)\\rvert$の$T$依存性を比べよう。$3$曲線はいずれも単調減少ではなく振動しながら変化し、$x = 13.02$では振動の尺度$1/\\lvert\\log(13.02/13)\\rvert \\approx 650.5$が描画範囲$T \\le 250$の外にある一方、<!--ref:perron-distributions#thm-26-1|定理 {n}.1-->[定理 26.1](#thm-26-1)<!--/ref--> (1)の$\\min$の切り替え自体は$n = 13$で$T = 1/(\\pi\\lvert\\log(13.02/13)\\rvert) \\approx 207$（描画範囲内）であることも数値読み取りと併せて確認できる（描画範囲の傾向や振動の尺度だけで実誤差が一律に大きいとは断定できず、数値実験は厳密な証明に代わらない）。
:::

---

<a id="sec-26-2"></a>
## §26.2 零点の隙間を通る「良い高さ$T_*$」と水平路上の$-\\zeta'/\\zeta$評価

::: prereq
### $\\zeta'/\\zeta$の部分分数展開と局所密度 | <!--ref:zeros#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref-->・<!--ref:zeros#thm-17-3|定理 {n}.3-->[定理 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref-->
$-\\frac{\\zeta'(s)}{\\zeta(s)}$の部分分数展開と、閉区間$[T, T + 1]$内の重複度込み非自明零点個数上界$\\sum_{T \\le \\gamma \\le T + 1}\\operatorname{ord}_\\rho(\\xi) = O(\\log T)$（中点規約の差$N(T + 1) - N(T)$とは区別される両端込みの閉区間個数評価）。
### 複素スターリング公式と$\\Gamma'/\\Gamma$ | <!--ref:stirling-jensen#thm-15-1|第{n}章 定理 {n}.1-->[第15章 定理 15.1](./ch15-stirling-formula-and-jensen.md#thm-15-1)<!--/ref-->
角領域$\\lvert\\arg s\\rvert \\le \\pi - \\delta$上での$\\Gamma'(s)/\\Gamma(s) = \\operatorname{Log}s + O_\\delta(\\lvert s\\rvert^{-1})$。
:::

打ち切りペロン公式で切り出した線積分$\\frac{1}{2\\pi i}\\int_{c - iT}^{c + iT}\\bigl(-\\frac{\\zeta'(s)}{\\zeta(s)}\\bigr)\\frac{x^s}{s}\\,ds$の積分路を左半平面へ押し出し、$s = 1$や非自明零点$\\rho$の留数を拾い上げるには、上下の水平辺$[-1, c] \\pm iT_*$上での積分が$T \\to \\infty$で十分小さく抑えられることを示さねばならない。

任意の高さ$T$で水平線を引くと、ちょうど非自明零点の真横をかすめて$-\\frac{\\zeta'}{\\zeta}$が巨大化する危険がある。これに対し<!--ref:infinite-products#lem-11-2|第{n}章 補題 {n}.2-->[第11章 補題 11.2](./ch11-infinite-products-and-sine.md#lem-11-2)<!--/ref-->の$\\pi\\cot(\\pi w)$では極$w \\in \\mathbb{Z}$の位置が既知だったため半整数$m + \\frac{1}{2}$を最初から選べたが、ゼータの非自明零点では正確な虚部$\\gamma$が分からない。また、<!--ref:weil-explicit-formula#lem-25-1|第{n}章 補題 {n}.1-->[第25章 補題 25.1](./ch25-weil-smoothed-explicit-formula.md#lem-25-1)<!--/ref-->では極限用に整数$m$で添字付けた実数列$T_m \\in (m, m+1)$だけを拾えば足りたのに対し、ここでは後の<!--ch:pnt..zero-free-classical-wall-->[第30章](./ch30-pnt-and-classical-wall.md)〜[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->で$x$に応じた連続的な高さ$T = T(x)$を最適に選ぶ必要があるため、任意の実数$T \\ge 2$に対して$(T, T + 1)$内に「良い高さ$T_*$」が存在することと$x$依存の水平評価を示さねばならない。幸い、<!--ref:zeros#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref--> (3)が与える単位区間内の個数上界$O(\\log T)$さえあれば、零点の精密な位置を知らなくても鳩の巣原理で最大の隙間の中点$T_*$を取り出し、**ランダウの局所部分分数展開**を経て水平積分評価を一気に完成できる。

<a id="thm-26-2"></a>
> **定理 26.2（ランダウの局所部分分数表示と水平積分路の評価）**
> 1. **ランダウの局所部分分数展開**
>    $-1 \\le \\sigma \\le 2$かつ$\\lvert t\\rvert \\ge 2$を満たす点$s = \\sigma + it$がゼータの零点でないとき、一様に
>
>    $$
>    \\frac{\\zeta'(\\sigma + it)}{\\zeta(\\sigma + it)}
>    = \\sum_{\\lvert t - \\gamma\\rvert \\le 1} \\frac{1}{s - \\rho} + O\\bigl(\\log\\lvert t\\rvert\\bigr)
>    $$
>
>    が成り立つ（和は$\\lvert t - \\gamma\\rvert \\le 1$を満たす非自明零点$\\rho = \\beta + i\\gamma$を重複度込みでわたり、暗黙定数は絶対定数である）。
> 2. **「良い高さ$T_*$」の存在と臨界帯横断評価**
>    絶対定数$C_1, c_0 > 0$が存在し、任意の実数$T \\ge 2$に対して区間$(T, T + 1)$の中に高さ$T_*$が存在して次を満たす：
>    - すべての非自明零点$\\rho = \\beta + i\\gamma$に対して$\\lvert T_* - \\gamma\\rvert \\ge \\frac{c_0}{\\log T}$。
>    - 水平線分$-1 \\le \\sigma \\le 2$上のすべての点$s = \\sigma \\pm i T_*$で
>
>      $$
>      \\left\\lvert \\frac{\\zeta'(\\sigma \\pm i T_*)}{\\zeta(\\sigma \\pm i T_*)}\\right\\rvert
>      \\le C_1 (\\log T)^2.
>      $$
>
> 3. **水平線分$[-1, c] \\pm i T_*$上の積分評価**
>    - $x \\ge 2,\\ T \\ge 2$で$c = 1 + \\frac{1}{\\log x}$ととるとき（$c \\le 2$となる範囲、すなわち$x \\ge e$の範囲では常に$-1 \\le \\sigma \\le c \\le 2$であり、$2 \\le x < e$でも$-\\frac{\\zeta'}{\\zeta}$は$\\sigma \\in [2, c]$上有界ゆえ同様に成立）、
>
>      $$
>      \\begin{aligned}
>      &\\left\\lvert \\frac{1}{2\\pi i}\\int_{-1 \\pm i T_*}^{c \\pm i T_*} \\left(-\\frac{\\zeta'(s)}{\\zeta(s)}\\right)\\frac{x^s}{s}\\,ds \\right\\rvert \\\\
>      &\\qquad \\ll \\frac{x(\\log T)^2}{T\\log x}.
>      \\end{aligned}
>      $$
>
>    - 任意の固定された$c \\in (1, 2]$とコンパクト区間$[a, b] \\subset (1, \\infty)$に対しては、すべての$x \\in [a, b]$と$T \\ge 2$で一様に
>
>      $$
>      \\begin{aligned}
>      &\\left\\lvert \\frac{1}{2\\pi i}\\int_{-1 \\pm i T_*}^{c \\pm i T_*} \\left(-\\frac{\\zeta'(s)}{\\zeta(s)}\\right)\\frac{x^s}{s}\\,ds \\right\\rvert \\\\
>      &\\qquad \\ll_{a, b, c} \\frac{(\\log T)^2}{T}
>      \\end{aligned}
>      $$
>
>      が成り立つ。

**証明.** **(1)** $\\zeta(\\overline{s}) = \\overline{\\zeta(s)}$より$t \\ge 2$について示せば十分である。$s = \\sigma + it$（$-1 \\le \\sigma \\le 2,\\ t \\ge 2$）に対し基準点$s_0 := 2 + it$をとる。<!--ref:zeros#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref--> (3)第$1$式を$s$と$s_0$で差し引くと、

$$
\\begin{aligned}
\\frac{\\zeta'(s)}{\\zeta(s)}
&= \\frac{\\zeta'(s_0)}{\\zeta(s_0)} + \\left(\\frac{1}{s_0 - 1} - \\frac{1}{s - 1}\\right) \\\\
&\\quad + \\frac{1}{2}\\left(\\frac{\\Gamma'(\\frac{s_0}{2} + 1)}{\\Gamma(\\frac{s_0}{2} + 1)} - \\frac{\\Gamma'(\\frac{s}{2} + 1)}{\\Gamma(\\frac{s}{2} + 1)}\\right) \\\\
&\\quad + \\sum_{\\rho} \\left(\\frac{1}{s - \\rho} - \\frac{1}{s_0 - \\rho}\\right).
\\end{aligned}
$$

右辺第$1$項から第$3$項までは<!--ref:weil-explicit-formula#lem-25-1|第{n}章 補題 {n}.1-->[第25章 補題 25.1](./ch25-weil-smoothed-explicit-formula.md#lem-25-1)<!--/ref--> (1)とまったく同じく$O(\\log t)$で抑えられる（$\\lvert\\zeta'(2+it)/\\zeta(2+it)\\rvert = O(1),\\ \\lvert s-1\\rvert \\ge t \\ge 2,\\ \\operatorname{Re}(\\frac{s}{2}+1) \\ge \\frac{1}{2}$より<!--ref:stirling-jensen#thm-15-1|第{n}章 定理 {n}.1-->[第15章 定理 15.1](./ch15-stirling-formula-and-jensen.md#thm-15-1)<!--/ref--> (3)で$O(\\log t)$）。

ここで任意の単位閉区間$[u, u + 1]$（$u \\in \\mathbb{R}$）に含まれる非自明零点の重複度込み個数を確認しておく。$u \\ge 2$では<!--ref:zeros#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref--> (3)より$O(\\log u)$個であり、負の高さ側$u \\le -3$（すなわち$u + 1 \\le -2$）でも共役対称性（<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (3)）から同じ上界$O(\\log\\lvert u + 1\\rvert)$に従う。さらに残る低い区間$-3 < u < 2$では$[u, u + 1] \\subset [-3, 3]$であり、閉長方形$[0, 1] \\times [-3, 3]$のコンパクト性と恒等的に零でない整関数$\\xi$の零点の孤立性（<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref--> (1)）から$[0, 1] \\times [-3, 3]$内の非自明零点は重複度込みで有限個しかない。したがって、すべての実数$u \\in \\mathbb{R}$に対し閉区間$[u, u + 1]$内の非自明零点個数は一様に$O(\\log(\\lvert u\\rvert + 2))$個以下である。

第$4$項の零点和を$\\lvert t - \\gamma\\rvert \\le 1$と$\\lvert t - \\gamma\\rvert > 1$に分ける。<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (2)よりすべての非自明零点は$0 \\le \\beta \\le 1$を満たすから、$2 - \\beta \\ge 1$である。まず$\\lvert t - \\gamma\\rvert > 1$の部分では$\\lvert s - s_0\\rvert = 2 - \\sigma \\le 3$、$\\lvert s - \\rho\\rvert \\ge \\lvert t - \\gamma\\rvert$、$\\lvert s_0 - \\rho\\rvert \\ge \\max(2 - \\beta, \\lvert t - \\gamma\\rvert) \\ge \\lvert t - \\gamma\\rvert$ゆえ$\\lvert\\frac{1}{s-\\rho} - \\frac{1}{s_0-\\rho}\\rvert \\le \\frac{3}{(t - \\gamma)^2}$となり、各$k \\in \\mathbb{N}$に対する$k \\le \\lvert t - \\gamma\\rvert < k + 1$の個数上界$O(\\log(t + k + 2))$と$\\sum_{k=1}^\\infty \\frac{\\log(t + k + 2)}{k^2} \\ll \\log t$により$O(\\log t)$で抑えられる。一方$\\lvert t - \\gamma\\rvert \\le 1$の部分では$\\lvert s_0 - \\rho\\rvert \\ge 2 - \\beta \\ge 1$であり、区間$[t - 1, t + 1]$の零点個数が高々$O(\\log t)$個ゆえ$\\sum_{\\lvert t - \\gamma\\rvert \\le 1} \\frac{1}{\\lvert s_0 - \\rho\\rvert} \\ll \\log t$となる。したがって$\\sum_{\\lvert t - \\gamma\\rvert \\le 1} \\frac{1}{s - \\rho}$だけを残して他はすべて$O(\\log t)$に吸収される！

**(2)** 任意の実数$T \\ge 2$に対し、閉区間$[T, T + 1]$内の非自明零点の重複度込み個数は<!--ref:zeros#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref--> (3)より高々$A\\log(T + 2)$個（$A > 0$は絶対定数）である。$[T, T + 1]$をそれら異なる虚部と両端点$T, T + 1$で細分して最大の無零点区間の中点を$T_* \\in (T, T + 1)$ととれば、鳩の巣原理によりすべての非自明零点の虚部$\\gamma$に対し$\\lvert T_* - \\gamma\\rvert \\ge \\frac{1}{2(\\lfloor A\\log(T+2)\\rfloor + 1)} \\ge \\frac{c_0}{\\log T}$が成り立つ。

この$T_*$に対してまず上側$s = \\sigma + iT_*$（$-1 \\le \\sigma \\le 2$）に(1)を適用すると、和$\\sum_{\\lvert T_* - \\gamma\\rvert \\le 1}$の項数は（$T_* \\ge 2$ゆえ(1)で確認した単位区間個数評価から）高々$O(\\log T)$個、各項は$\\lvert\\sigma + iT_* - \\rho\\rvert^{-1} \\le \\lvert T_* - \\gamma\\rvert^{-1} \\le \\frac{\\log T}{c_0}$で抑えられるため、

$$
\\begin{aligned}
\\left\\lvert \\frac{\\zeta'(\\sigma + i T_*)}{\\zeta(\\sigma + i T_*)}\\right\\rvert
&\\ll (\\log T)\\cdot\\frac{\\log T}{c_0} + \\log T \\\\
&\\ll (\\log T)^2
\\end{aligned}
$$

が$-1 \\le \\sigma \\le 2$上一様に成立する。下側$s = \\sigma - iT_*$についても共役対称性$\\frac{\\zeta'(\\overline{s})}{\\zeta(\\overline{s})} = \\overline{\\frac{\\zeta'(s)}{\\zeta(s)}}$からただちに同じ上界が従う。

**(3)** $x \\ge 2,\\ T \\ge 2,\\ c = 1 + \\frac{1}{\\log x}$の場合を示す。もし$2 \\le x < e$なら$2 < c \\le 1 + \\frac{1}{\\log 2}$となるが、$\\sigma \\in [2, c]$の区間では$\\lvert\\zeta'(\\sigma \\pm iT_*)/\\zeta(\\sigma \\pm iT_*)\\rvert \\le -\\frac{\\zeta'(2)}{\\zeta(2)} = O(1)$ゆえ、結局$-1 \\le \\sigma \\le c$全体で$\\lvert\\zeta'(s)/\\zeta(s)\\rvert \\ll (\\log T)^2$、さらに$\\lvert s\\rvert \\ge T_* > T$であるから

$$
\\begin{aligned}
&\\left\\lvert \\frac{1}{2\\pi i}\\int_{-1 \\pm i T_*}^{c \\pm i T_*} \\left(-\\frac{\\zeta'(s)}{\\zeta(s)}\\right)\\frac{x^s}{s}\\,ds \\right\\rvert \\\\
&\\qquad \\ll \\frac{(\\log T)^2}{T}\\int_{-1}^{c} x^\\sigma\\,d\\sigma \\\\
&\\qquad = \\frac{(\\log T)^2}{T}\\frac{x^c - x^{-1}}{\\log x} \\\\
&\\qquad \\ll \\frac{x(\\log T)^2}{T\\log x}
\\end{aligned}
$$

が得られる（$x^c = e\\,x$を用いた）。まったく同様に、固定$c \\in (1, 2]$と$[a, b] \\subset (1, \\infty)$では$\\int_{-1}^c x^\\sigma\\,d\\sigma \\le \\frac{b^c}{\\log a} = O_{a, b, c}(1)$より$O_{a, b, c}\\!\\left(\\frac{(\\log T)^2}{T}\\right)$を得る。$\\blacksquare$

---

<a id="sec-26-3"></a>
## §26.3 左垂直線上の積分評価と打ち切り明示公式

::: prereq
### 安全な境界上の対数評価 | <!--ref:weil-explicit-formula#lem-25-1|第{n}章 §{n}.1 補題 {n}.1-->[第25章 §25.1 補題 25.1](./ch25-weil-smoothed-explicit-formula.md#lem-25-1)<!--/ref-->
$\\operatorname{Re}(s) = -(2K + 1)$および左半平面の水平線上での$\\zeta'/\\zeta$の対数評価。
### 打ち切りペロン公式と水平評価 | <!--ref:perron-distributions#thm-26-1|§{n}.1 定理 {n}.1-->[§26.1 定理 26.1](#thm-26-1)<!--/ref-->・<!--ref:perron-distributions#thm-26-2|§{n}.2 定理 {n}.2-->[§26.2 定理 26.2](#thm-26-2)<!--/ref-->
$\\psi_0(x)$の打ち切りペロン積分表示と良い高さ$T_* \\in (T, T + 1)$での水平積分評価。
:::

長方形の残る辺、すなわち左半平面$\\operatorname{Re}(s) \\le -1$に張り出した部分（奇負整数垂線$\\sigma = -(2K + 1)$と左水平区間$[-(2K + 1), -1] \\pm i T_*$）の寄与を評価し、$K \\to \\infty$で極限をとれば、いよいよ任意の高さ$T \\ge 2$に対する**打ち切り明示公式**が完成する！

<a id="lem-26-2"></a>
> **補題 26.2（左半平面の水平辺・垂直辺積分の評価と$K \\to \\infty$極限）**
> 任意の$x > 1$、任意の実数$T \\ge 2$に対して<!--ref:perron-distributions#thm-26-2|定理 {n}.2-->[定理 26.2](#thm-26-2)<!--/ref--> (2)で選んだ高さ$T_* \\in (T, T + 1)$、および任意の自然数$K \\in \\mathbb{N}$をとる。このとき：
>
> 1. **左垂直辺の消滅**
>
>    $$
>    \\begin{aligned}
>    &\\lim_{K \\to \\infty} \\frac{1}{2\\pi i}\\int_{-(2K + 1) - i T_*}^{-(2K + 1) + i T_*} \\left(-\\frac{\\zeta'(s)}{\\zeta(s)}\\right)\\frac{x^s}{s}\\,ds \\\\
>    &\\qquad = 0.
>    \\end{aligned}
>    $$
>
> 2. **左水平区間の定量的上界**
>    $x \\ge 2$のとき$K$に依らず一様に
>
>    $$
>    \\begin{aligned}
>    &\\left\\lvert \\frac{1}{2\\pi i}\\int_{-(2K + 1) \\pm i T_*}^{-1 \\pm i T_*} \\left(-\\frac{\\zeta'(s)}{\\zeta(s)}\\right)\\frac{x^s}{s}\\,ds \\right\\rvert \\\\
>    &\\qquad \\ll \\frac{\\log T}{x\\,T\\log x} + \\frac{1}{x\\,T(\\log x)^2} \\\\
>    &\\qquad \\ll \\frac{\\log T}{x\\,T}
>    \\end{aligned}
>    $$
>
>    が成り立つ。また固定した$x > 1$に対しては$K$に依らず$O_x\\!\\left(\\frac{\\log T}{T}\\right)$、任意の有界閉区間$[a, b] \\subset (1, \\infty)$上では$x \\in [a, b]$と$K$に関して一様に$O_a\\!\\left(\\frac{\\log T}{T}\\right)$が成り立つ。

**証明.** <!--ref:weil-explicit-formula#lem-25-1|第{n}章 補題 {n}.1-->[第25章 補題 25.1](./ch25-weil-smoothed-explicit-formula.md#lem-25-1)<!--/ref--> (2)と同じ計算（<!--ref:functional-equation#thm-14-1|第{n}章 定理 {n}.1-->[第14章 定理 14.1](./ch14-functional-equation-and-xi.md#thm-14-1)<!--/ref-->の対数微分と$T_* > 2$での$\\lvert\\cot(\\frac{\\pi s}{2})\\rvert \\le \\coth\\pi < 2$、$\\sigma = -(2K + 1)$での$\\lvert\\cot(\\frac{\\pi s}{2})\\rvert \\le 1$）により、左垂直辺$\\sigma = -(2K + 1)$上および左水平辺$[-(2K + 1), -1] \\pm i T_*$上で一様に

$$
\\left\\lvert \\frac{\\zeta'(s)}{\\zeta(s)}\\right\\rvert
\\le C_2 \\log(\\lvert s\\rvert + 2)
$$

が成り立つ。

**(1)** 左垂直辺$s = -(2K + 1) + it$（$-T_* \\le t \\le T_*$）上では$\\lvert s\\rvert \\ge 2K + 1$かつ$\\lvert s\\rvert \\le 2K + 1 + T_*$であるから、区間の長さ$2T_*$上で被積分関数の絶対値は$\\le C_2\\frac{\\log(2K + 3 + T_*)}{2K + 1}x^{-(2K + 1)}$である。$x > 1$より$\\lim_{K \\to \\infty} x^{-(2K + 1)}\\log(2K + 3 + T_*) = 0$ゆえ、積分は$0$に収束する。

**(2)** 水平線分$s = \\sigma \\pm i T_*$（$-(2K + 1) \\le \\sigma \\le -1$）上では$\\lvert s\\rvert \\ge T_* > T$かつ$\\lvert s\\rvert + 2 \\le T + 3 + \\lvert\\sigma\\rvert$ゆえ、置換$u = -\\sigma \\ge 1$を行えば

$$
\\begin{aligned}
&\\left\\lvert \\frac{1}{2\\pi i}\\int_{-(2K + 1) \\pm i T_*}^{-1 \\pm i T_*} \\left(-\\frac{\\zeta'(s)}{\\zeta(s)}\\right)\\frac{x^s}{s}\\,ds \\right\\rvert \\\\
&\\qquad \\le \\frac{C_2}{2\\pi T}\\int_{1}^{\\infty} \\log(T + 3 + u)\\,x^{-u}\\,du.
\\end{aligned}
$$

ここで$u \\ge 1,\\ T \\ge 2$に対して$T + 3 + u \\le 3T(u + 1)$より$\\log(T + 3 + u) \\le \\log(3T) + u$を用いると、部分積分$\\int_1^\\infty x^{-u}\\,du = \\frac{1}{x\\log x}$および$\\int_1^\\infty u x^{-u}\\,du = \\frac{1}{x\\log x} + \\frac{1}{x(\\log x)^2}$より、任意の$x > 1$に対して上界は$\\ll \\frac{\\log T}{x\\,T\\log x} + \\frac{1}{x\\,T(\\log x)^2}$となる。よって$x \\ge 2$では$\\log x \\ge \\log 2$ゆえ一様に$\\ll \\frac{\\log T}{x\\,T}$が得られ、固定した$x > 1$に対しては$O_x\\!\\left(\\frac{\\log T}{T}\\right)$、またコンパクト区間$[a, b] \\subset (1, \\infty)$上では$x^{-u} \\le a^{-u}$と$\\log a > 0$より$x \\in [a, b]$と$K$に関し一様に$O_a\\!\\left(\\frac{\\log T}{T}\\right)$を得る。$\\blacksquare$

いま、打ち切りペロン公式（<!--ref:perron-distributions#thm-26-1|定理 {n}.1-->[定理 26.1](#thm-26-1)<!--/ref-->）、水平路評価（<!--ref:perron-distributions#thm-26-2|定理 {n}.2-->[定理 26.2](#thm-26-2)<!--/ref-->）、左半平面評価（<!--ref:perron-distributions#lem-26-2|補題 {n}.2-->[補題 26.2](#lem-26-2)<!--/ref-->）のすべてが$1$つの大定理へ合流する。特に注目すべきは、**「良い高さ$T_*$」から元の任意の実数$T \\ge 2$へ戻すときの誤差も$O\\!\\left(\\frac{x\\log T}{T}\\right)$に過ぎず、全領域の主誤差$O\\!\\left(\\frac{x(\\log(xT))^2}{T}\\right)$の中に跡形もなく吸収される**という美しい事実である！

<a id="thm-26-3"></a>
> **定理 26.3（打ち切り明示公式）**
> 1. **全領域$(x \\ge 2,\\ T \\ge 2)$における一様形**
>    すべての$x \\ge 2$と任意の実数$T \\ge 2$に対して、次の**打ち切り明示公式**が一様に成り立つ（ただし$\\langle x\\rangle := \\min\\{\\lvert x - n\\rvert : n \\in \\mathbb{N}_{\\ge 2},\\ n \\ne x\\}$）：
>
>    $$
>    \\begin{aligned}
>    \\psi_0(x)
>    &= x - \\sum_{\\lvert\\gamma\\rvert \\le T} \\frac{x^\\rho}{\\rho} - \\frac{\\zeta'(0)}{\\zeta(0)} - \\frac{1}{2}\\log(1 - x^{-2}) \\\\
>    &\\quad + O\\!\\left(\\frac{x(\\log(xT))^2}{T} + (\\log x)\\min\\!\\left(1,\\, \\frac{x}{T\\langle x\\rangle}\\right)\\right).
>    \\end{aligned}
>    $$
>
>    とくに半整数$x = N + \\frac{1}{2}$では$\\langle x\\rangle = \\frac{1}{2}$ゆえ、誤差項は単に$O\\!\\left(\\frac{x(\\log(xT))^2}{T}\\right)$となる（なお$x \\ge 2$で$-\\frac{\\zeta'(0)}{\\zeta(0)} - \\frac{1}{2}\\log(1 - x^{-2}) = O(1)$であり、$\\frac{\\zeta'(0)}{\\zeta(0)} = \\log(2\\pi)$は<!--ref:zeros#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref--> (3)第$2$式の$s = 0$からも直ちに得られ、<!--ch:explicit-formula-->[第27章](./ch27-explicit-formula-and-spectrum.md)<!--/ch-->でも別途導出する）。
> 2. **固定$x > 1$および素数冪を含まないコンパクト区間上の局所一様形**
>    任意の$x > 1$を$1$つ固定するとき（$x$が素数冪であっても構わない）、すべての$T \\ge 2$に対して
>
>    $$
>    \\begin{aligned}
>    \\psi_0(x)
>    &= x - \\sum_{\\lvert\\gamma\\rvert \\le T} \\frac{x^\\rho}{\\rho} - \\frac{\\zeta'(0)}{\\zeta(0)} - \\frac{1}{2}\\log(1 - x^{-2}) \\\\
>    &\\quad + O_x\\!\\left(\\frac{(\\log T)^2}{T}\\right)
>    \\end{aligned}
>    $$
>
>    が成り立つ。さらに素数冪を$1$つも含まない任意の有界閉区間$[a, b] \\subset (1, \\infty)$上では、誤差項$O_{a, b}\\!\\left(\\frac{(\\log T)^2}{T}\\right)$が$x \\in [a, b]$に関して一様に成り立つ。

**証明.** まず与えられた$T \\ge 2$に対して<!--ref:perron-distributions#thm-26-2|定理 {n}.2-->[定理 26.2](#thm-26-2)<!--/ref--> (2)の良い高さ$T_* \\in (T, T + 1)$をとる。

**(1)** $x \\ge 2$と$c := 1 + \\frac{1}{\\log x}$をとる。<!--ref:perron-distributions#thm-26-1|定理 {n}.1-->[定理 26.1](#thm-26-1)<!--/ref--> (2)(A)を高さ$T_*$に対して適用すると（$T_* \\asymp T$ゆえ誤差項の$T_*$は$T$と同値である）、

$$
\\begin{aligned}
\\psi_0(x)
&= \\frac{1}{2\\pi i}\\int_{c - i T_*}^{c + i T_*} \\left(-\\frac{\\zeta'(s)}{\\zeta(s)}\\right)\\frac{x^s}{s}\\,ds \\\\
&\\quad + O\\!\\left(\\frac{x(\\log x)^2}{T} + (\\log x)\\min\\!\\left(1,\\, \\frac{x}{T\\langle x\\rangle}\\right)\\right).
\\end{aligned}
$$

ここで任意の自然数$K \\in \\mathbb{N}$をとり、右辺$c$、左辺$-(2K + 1)$、上下$\\pm i T_*$で囲まれた長方形$\\Gamma_{K, T_*}$を考える。境界上には極が存在せず、内部の$1$位の極とその留数はそれぞれ次の通りである：
- $s = 1$：$\\zeta'/\\zeta$の主要部$-\\frac{1}{s - 1}$より留数$+\\frac{x^1}{1} = x$。
- 非自明零点$\\rho = \\beta + i\\gamma$（$\\lvert\\gamma\\rvert < T_*$）：重複度を$m_\\rho := \\operatorname{ord}_\\rho(\\zeta) \\ge 1$とすると$-\\frac{\\zeta'(s)}{\\zeta(s)} = -\\frac{m_\\rho}{s - \\rho} + O(1)$より留数は厳密には$-m_\\rho\\frac{x^\\rho}{\\rho}$であり、以下の和$\\sum_{\\lvert\\gamma\\rvert < T_*} \\frac{x^\\rho}{\\rho}$では同じ零点$\\rho$を重複度$m_\\rho$回ずつ数える規約により$-\\sum_{\\lvert\\gamma\\rvert < T_*} \\frac{x^\\rho}{\\rho}$とまとめる。
- $s = 0$：$\\frac{x^s}{s}$の$1$位の極と、<!--ref:continuation#thm-13-2|第{n}章 定理 {n}.2-->[第13章 定理 13.2](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-2)<!--/ref--> (1)の$\\zeta(0) = -\\frac{1}{2} \\ne 0$による正則値$-\\frac{\\zeta'(0)}{\\zeta(0)}$から留数$-\\frac{\\zeta'(0)}{\\zeta(0)}$。
- 自明零点$s = -2k$（$1 \\le k \\le K$）：<!--ref:functional-equation#thm-14-1|第{n}章 定理 {n}.1-->[第14章 定理 14.1](./ch14-functional-equation-and-xi.md#thm-14-1)<!--/ref-->より単純零点ゆえ$-\\frac{\\zeta'(s)}{\\zeta(s)} = -\\frac{1}{s + 2k} + O(1)$であり、留数は$-\\frac{x^{-2k}}{-2k} = +\\frac{x^{-2k}}{2k}$<!--mn:mn-26-3-->。

  ::: margin mn-26-3 | 自明零点留数和の符号と対数公式 | 留数は$-\\frac{x^{-2k}}{-2k} = +\\frac{x^{-2k}}{2k}$
  マイナス符号が$2$つ打ち消し合うため、各$s = -2k$の留数は正の項$+\\frac{x^{-2k}}{2k}$になります。したがって$K \\to \\infty$の極限は$+\\frac{1}{2}\\sum_{k=1}^\\infty \\frac{(x^{-2})^k}{k} = -\\frac{1}{2}\\log(1 - x^{-2}) > 0$（正の値）に収束します。
  :::

留数定理（<!--ref:residues#thm-9-3|第{n}章 定理 {n}.3-->[第9章 定理 9.3](./ch09-laurent-series-and-residues.md#thm-9-3)<!--/ref-->）より$\\frac{1}{2\\pi i}\\int_{\\Gamma_{K, T_*}} \\bigl(-\\frac{\\zeta'(s)}{\\zeta(s)}\\bigr)\\frac{x^s}{s}\\,ds$は上の留数の総和に等しい。<!--ref:perron-distributions#thm-26-2|定理 {n}.2-->[定理 26.2](#thm-26-2)<!--/ref--> (3)と<!--ref:perron-distributions#lem-26-2|補題 {n}.2-->[補題 26.2](#lem-26-2)<!--/ref--> (1), (2)により、$K \\to \\infty$をとると左垂直辺が$0$に消え、上下の水平辺は$K$に依らず一様に

$$
\\begin{aligned}
&\\left\\lvert \\frac{1}{2\\pi i}\\int_{-(2K + 1) \\pm i T_*}^{c \\pm i T_*} \\left(-\\frac{\\zeta'(s)}{\\zeta(s)}\\right)\\frac{x^s}{s}\\,ds \\right\\rvert \\\\
&\\qquad \\ll \\frac{x(\\log T)^2}{T\\log x} + \\frac{\\log T}{x T} \\\\
&\\qquad \\ll \\frac{x(\\log(xT))^2}{T}
\\end{aligned}
$$

で抑えられる。自明零点の和も$x > 1$で$\\sum_{k=1}^\\infty \\frac{x^{-2k}}{2k} = -\\frac{1}{2}\\log(1 - x^{-2})$へ収束するため、高さ$T_*$に関する表現

$$
\\begin{aligned}
\\psi_0(x)
&= x - \\sum_{\\lvert\\gamma\\rvert < T_*} \\frac{x^\\rho}{\\rho} - \\frac{\\zeta'(0)}{\\zeta(0)} - \\frac{1}{2}\\log(1 - x^{-2}) \\\\
&\\quad + O\\!\\left(\\frac{x(\\log(xT))^2}{T} + (\\log x)\\min\\!\\left(1,\\, \\frac{x}{T\\langle x\\rangle}\\right)\\right)
\\end{aligned}
$$

を得る（ここで$(\\log x)^2 \\le (\\log(xT))^2$および$\\frac{(\\log T)^2}{\\log x} \\ll (\\log(xT))^2$ゆえ、ペロン誤差の$\\frac{x(\\log x)^2}{T}$と水平積分誤差を$1$つの項$O\\!\\left(\\frac{x(\\log(xT))^2}{T}\\right)$にまとめた）。

最後に、和の範囲を$\\lvert\\gamma\\rvert < T_*$から任意の$\\lvert\\gamma\\rvert \\le T$へ戻すための差を見積もろう。$T < \\lvert\\gamma\\rvert < T_* < T + 1$に入る非自明零点の個数は、正の高さ側に対する<!--ref:zeros#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref--> (3)と負の高さ側の共役対称性（<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (3)）より$O(\\log T)$個以下である。また各零点$\\rho = \\beta + i\\gamma$について<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (2)の$0 \\le \\beta \\le 1$より$\\lvert x^\\rho\\rvert = x^\\beta \\le x$、かつ$\\lvert\\rho\\rvert \\ge \\lvert\\gamma\\rvert > T$ゆえ、

$$
\\begin{aligned}
\\left\\lvert \\sum_{T < \\lvert\\gamma\\rvert < T_*} \\frac{x^\\rho}{\\rho} \\right\\rvert
&\\le \\sum_{T < \\lvert\\gamma\\rvert < T + 1} \\frac{x}{T} \\\\
&\\ll \\frac{x\\log T}{T}
\\end{aligned}
$$

となり、これも$O\\!\\left(\\frac{x(\\log(xT))^2}{T}\\right)$に完全に吸収される。

**(2)** $c = 2$と固定する。固定$x > 1$、あるいは素数冪を含まないコンパクト区間$[a, b] \\subset (1, \\infty)$上では、<!--ref:perron-distributions#thm-26-1|定理 {n}.1-->[定理 26.1](#thm-26-1)<!--/ref--> (2)(B)よりペロン誤差が$O_x(1/T)$（または$[a, b]$上一様に$O_{a, b}(1/T)$）、<!--ref:perron-distributions#thm-26-2|定理 {n}.2-->[定理 26.2](#thm-26-2)<!--/ref--> (3)と<!--ref:perron-distributions#lem-26-2|補題 {n}.2-->[補題 26.2](#lem-26-2)<!--/ref--> (2)より水平路誤差が$O_x\\!\\left(\\frac{(\\log T)^2}{T}\\right)$（または$[a, b]$上一様に$O_{a, b}\\!\\left(\\frac{(\\log T)^2}{T}\\right)$）、さらに$T < \\lvert\\gamma\\rvert < T_*$の寄与も$O_x\\!\\left(\\frac{\\log T}{T}\\right)$（または$[a, b]$上一様に$O_b\\!\\left(\\frac{\\log T}{T}\\right)$）となるため、まったく同じ長方形計算から(2)の両主張が直ちに証明される。$\\blacksquare$

ここで最初の$2$つの具体例に立ち返って、<!--ref:perron-distributions#thm-26-3|定理 {n}.3-->[定理 26.3](#thm-26-3)<!--/ref-->が切り開いた$2$つの使い方を見比べよう。まず素数冪の跳び点$x = 8 = 2^3$では、$7$までの素数冪の和$\\psi(7) = 2\\log 2 + \\log 3 + \\log 5 + \\log 7 = \\log 420$に端点$8$での半分の重み$\\frac{1}{2}\\Lambda(8) = \\frac{1}{2}\\log 2$が加わって$\\psi_0(8) = \\log 420 + \\frac{1}{2}\\log 2$となる。ここで$x$を固定して(2)を適用し$T \\to \\infty$をとれば、打ち切り誤差$O_x\\!\\left(\\frac{(\\log T)^2}{T}\\right)$が消えて厳密な無限級数表示が得られる。一方、$8$の直後の半整数$x_* = 8.5$をとれば$\\psi_0(8.5) = \\psi(8)$であり、しかも$\\langle 8.5\\rangle = \\frac{1}{2}$に固定されるため(1)の$\\langle x\\rangle$による悪化項が現れず、後に<!--ch:pnt..zero-free-classical-wall-->[第30章](./ch30-pnt-and-classical-wall.md)〜[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->で$x$に応じて$T = T(x)$を最適化する道が開ける。

ただし、$T \\to \\infty$の極限をとって素数の階段$\\psi_0(x)$を零点の波として完成させる前には、まだ$2$つの問いが残っている。第$1$に、定数項$-\\frac{\\zeta'(0)}{\\zeta(0)}$の値と自明零点和$-\\frac{1}{2}\\log(1 - x^{-2})$の成り立ちを確かめること、第$2$に、$T \\to \\infty$で生じる零点級数$\\sum_\\rho \\frac{x^\\rho}{\\rho}$が絶対収束しないままいかにして跳びの中点値を再現するかを見極めることである。次の<!--ch:explicit-formula-->[第27章](./ch27-explicit-formula-and-spectrum.md)<!--/ch-->ではこの$2$つの問いに答え、フォン・マンゴルトの明示公式と零点スペクトルの構造を確立する。

---

<a id="sec-26-4"></a>
## §26.4 演習問題

---

<a id="col-26-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――ペロン（1908年）の積分公式とランダウ（1909年）の教科書、そして現代の標準証明
#### 1. オスカー・ペロン（1908年）の著作と現代的な打ち切りペロン公式

「ディリクレ級数$\\sum a_n n^{-s}$の係数和$\\sum_{n \\le x} a_n$を複素線積分で取り出す」という発想自体は、1859年のリーマン（[\`[Rie1859]\`](../references/bibliography.md#bib-rie1859)）をはじめ、カエン（[\`[Cah1894]\`](../references/bibliography.md#bib-cah1894)）やフォン・マンゴルト（[\`[Man1895]\`](../references/bibliography.md#bib-man1895)）の論考など19世紀末の数論的積分表示にすでに現れていた。ドイツの数学者**オスカー・ペロン**（Oskar Perron、連分数論やペロン＝フロベニウスの定理でも知られる）は1908年の論文*Zur Theorie der Dirichletschen Reihen*（[\`[Per1908]\`](../references/bibliography.md#bib-per1908)）において一般ディリクレ級数の係数和に関する積分表示を論じ、この種の逆変換公式がのちにペロン公式と呼ばれるようになった。

もっとも、本章<!--ref:perron-distributions#lem-26-1|補題 {n}.1-->[補題 26.1](#lem-26-1)<!--/ref-->・<!--ref:perron-distributions#thm-26-1|定理 {n}.1-->[定理 26.1](#thm-26-1)<!--/ref-->で採用した、長方形と円弧を組み合わせて$\\min\\!\\left(1,\\, \\frac{1}{\\pi T\\lvert\\log y\\rvert}\\right)$の定量的誤差評価を引き出す定式化は、現代の標準教科書（[\`[Dav00]\`](../references/bibliography.md#bib-dav00), [\`[MV06]\`](../references/bibliography.md#bib-mv06), [\`[Tit86]\`](../references/bibliography.md#bib-tit86)）で整理された構成であり、1908年論文そのものの証明手順や細部の歴史的優先権とは区別して理解する必要がある。

#### 2. エドムント・ランダウ（1909年）の教科書と水平路評価の現代的整理

一方、臨界帯を横切る水平積分路を非自明零点から離して評価し、素数分布論の解析的道具立てを体系化した代表的な古典が、ドイツの数学者**エドムント・ランダウ**（Edmund Landau）による1909年の大著*Handbuch der Lehre von der Verteilung der Primzahlen*（[\`[Lan1909]\`](../references/bibliography.md#bib-lan1909)）である。

本章<!--ref:perron-distributions#sec-26-2|§{n}.2-->[§26.2](#sec-26-2)<!--/ref-->〜<!--ref:perron-distributions#sec-26-3|§{n}.3-->[§26.3](#sec-26-3)<!--/ref-->で組んだ「単位区間の零点個数評価$O(\\log T)$と鳩の巣原理による良い高さ$T_*$の選択、局所部分分数展開$\\sum_{\\lvert t - \\gamma\\rvert \\le 1} \\frac{1}{s - \\rho} + O(\\log\\lvert t\\rvert)$、そして定量誤差$O\\!\\left(\\frac{x(\\log(xT))^2}{T}\\right)$を伴う打ち切り明示公式」もまた、ランダウ以来の伝統を現代の教科書（[\`[Dav00]\`](../references/bibliography.md#bib-dav00), [\`[Tit86]\`](../references/bibliography.md#bib-tit86), [\`[MV06]\`](../references/bibliography.md#bib-mv06)）が簡明に再構成した標準証明である。このただ$1$本の定理（<!--ref:perron-distributions#thm-26-3|定理 {n}.3-->[定理 26.3](#thm-26-3)<!--/ref-->）を土台として、次の<!--ch:explicit-formula-->[第27章](./ch27-explicit-formula-and-spectrum.md)<!--/ch-->の明示公式も<!--ch:pnt-->[第30章](./ch30-pnt-and-classical-wall.md)<!--/ch-->の素数定理も一気に導き出されるのである。
:::
`,Be=`# 第<!--chnum:perron-distributions-->26<!--/chnum-->章 演習問題

<a id="exr-26-1"></a>
### 問題 26.1（計算・証明｜★★☆）
実数$c > 0$と$y > 0$に対し、次の絶対収束する垂線積分（リース第$1$次平均の核）を考える：

$$
J(y) := \\frac{1}{2\\pi i}\\int_{(c)} \\frac{y^s}{s(s + 1)}\\,ds.
$$

1. $\\operatorname{Re}(s) = c > 0$上で$\\lvert y^s / (s(s + 1))\\rvert \\le \\frac{y^c}{c^2 + t^2}$ゆえ$J(y)$が絶対収束し、$c > 0$の取り方に依らないことを示せ。
2. 任意の$y > 0$に対して、閉曲線（長方形の極限）の留数計算により

   $$
   J(y) = \\max\\!\\left(0,\\, 1 - \\frac{1}{y}\\right) = \\left(1 - \\frac{1}{y}\\right)_+
   $$

   が成り立つことを厳密に証明せよ（$0 < y \\le 1$と$y > 1$に分けて示せ）。
3. <!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (2)と<!--ref:improper-integrals-fubini#cor-18-1|第{n}章 系 {n}.1-->[第18章 系 18.1](../chapters/ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->を用いて和と積分を交換することにより、任意の$c > 1$と$x > 0$に対してチェビシェフ階段の積分$\\psi_1(x) := \\int_0^x \\psi(t)\\,dt$が

   $$
   \\begin{aligned}
   \\psi_1(x)
   &= \\sum_{n \\le x} \\Lambda(n)(x - n) \\\\
   &= \\frac{1}{2\\pi i}\\int_{(c)} \\left(-\\frac{\\zeta'(s)}{\\zeta(s)}\\right)\\frac{x^{s + 1}}{s(s + 1)}\\,ds
   \\end{aligned}
   $$

   と表せることを証明せよ。

::: details ヒント
1. $s = c + it$で$\\lvert s(s + 1)\\rvert = \\sqrt{c^2 + t^2}\\sqrt{(c + 1)^2 + t^2} \\ge c^2 + t^2$ゆえ$\\int_{-\\infty}^\\infty \\frac{dt}{c^2 + t^2} = \\frac{\\pi}{c} < \\infty$。$c$の独立性は長方形$[c_1, c_2] \\times [-T, T]$に極がないことからコーシーの積分定理で示せる。
2. $0 < y \\le 1$では右側の長方形$[c, \\sigma_0] \\times [-T, T]$（$\\sigma_0 > c$）をとり、**まず幅$\\sigma_0$を固定したまま$T \\to \\infty$をとって**水平辺（$O_{\\sigma_0, y}(T^{-2})$）を消してから、続いて$\\sigma_0 \\to +\\infty$と幅を広げると右垂直辺も$\\le \\frac{y^c}{2\\sigma_0} \\to 0$となって$J(y) = 0$を得る！一方$y > 1$では左側の長方形$[-R, c] \\times [-T, T]$（$R > 1$）をとると、内部に$2$つの$1$位の極$s = 0$（留数$1$）と$s = -1$（留数$-y^{-1}$）が入り、同様に**まず$R$を固定して$T \\to \\infty$で水平辺を消してから**$R \\to +\\infty$と幅を広げる！
3. $\\int_0^x \\psi(t)\\,dt = \\sum_{n \\le x} \\Lambda(n)\\int_n^x dt = \\sum_{n \\le x} \\Lambda(n)(x - n) = x\\sum_{n = 2}^\\infty \\Lambda(n)(1 - n/x)_+$となるから、(2)の$y = x/n$に$x$を掛け、各項の絶対積分和の収束と有界閉区間上の一様収束（M判定法）を確認して<!--ref:improper-integrals-fubini#cor-18-1|第{n}章 系 {n}.1-->[第18章 系 18.1](../chapters/ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->を当てれば終わり！
:::

::: details 解答
1. $s = c + it$（$c > 0,\\ t \\in \\mathbb{R}$）では$\\lvert s\\rvert = \\sqrt{c^2 + t^2}$かつ$\\lvert s + 1\\rvert = \\sqrt{(c + 1)^2 + t^2} > \\sqrt{c^2 + t^2}$ゆえ、$\\lvert y^s / (s(s + 1))\\rvert \\le \\frac{y^c}{c^2 + t^2}$が成り立つ。$\\int_{-\\infty}^\\infty \\frac{y^c}{c^2 + t^2}\\,dt = \\frac{\\pi y^c}{c} < \\infty$ゆえ$J(y)$は絶対収束する。また$0 < c_1 < c_2$に対して長方形$[c_1, c_2] \\times [-T, T]$内には被積分関数の極が存在しないため、<!--ref:cauchy-integral#thm-7-2|第{n}章 定理 {n}.2-->[第7章 定理 7.2](../chapters/ch07-cauchy-integral-and-analyticity.md#thm-7-2)<!--/ref-->（コーシーの積分定理）と水平辺$t = \\pm T$上の上界$\\frac{1}{2\\pi T^2}\\int_{c_1}^{c_2} y^\\sigma\\,d\\sigma \\xrightarrow{T \\to \\infty} 0$から$J(y)$は$c > 0$に依らない。

2. まず$0 < y \\le 1$とする。$\\sigma_0 > c$と$T > 0$に対し長方形$[c, \\sigma_0] \\times [-T, T]$内には極がないため、

   $$
   \\begin{aligned}
   \\frac{1}{2\\pi i}\\int_{c - iT}^{c + iT} \\frac{y^s}{s(s + 1)}\\,ds
   &= \\frac{1}{2\\pi i}\\int_{\\sigma_0 - iT}^{\\sigma_0 + iT} \\frac{y^s}{s(s + 1)}\\,ds \\\\
   &\\quad + \\text{（上下水平辺積分）}.
   \\end{aligned}
   $$

   $0 < y \\le 1$より$\\sigma \\ge c$で$y^\\sigma \\le y^c$であり、上下水平辺の絶対値はそれぞれ$\\le \\frac{1}{2\\pi T^2}\\int_c^{\\sigma_0} y^\\sigma\\,d\\sigma \\le \\frac{(\\sigma_0 - c)y^c}{2\\pi T^2}$となる（まず$\\sigma_0$を固定して$T \\to \\infty$をとれば消滅する）。さらに右辺の垂直積分は$\\frac{1}{2\\pi}\\int_{-T}^T \\frac{y^{\\sigma_0}}{\\sigma_0^2 + t^2}\\,dt \\le \\frac{y^c}{2\\pi}\\cdot\\frac{\\pi}{\\sigma_0} = \\frac{y^c}{2\\sigma_0}$で抑えられる。よって先に$T \\to \\infty$をとって$\\lvert J(y)\\rvert \\le \\frac{y^c}{2\\sigma_0}$を得て、続いて$\\sigma_0 \\to +\\infty$と幅を広げれば$J(y) = 0$が証明される。

   次に$y > 1$とする。$R > 1$に対して左半平面側の長方形$[-R, c] \\times [-T, T]$を考えると、内部の極は$s = 0$（$1$位、留数$\\frac{y^0}{0 + 1} = 1$）と$s = -1$（$1$位、留数$\\frac{y^{-1}}{-1} = -\\frac{1}{y}$）の$2$点のみである。留数定理（<!--ref:residues#thm-9-3|第{n}章 定理 {n}.3-->[第9章 定理 9.3](../chapters/ch09-laurent-series-and-residues.md#thm-9-3)<!--/ref-->）より、長方形積分の留数和$1 - \\frac{1}{y}$と$\\frac{1}{2\\pi i}\\int_{c - iT}^{c + iT} \\frac{y^s}{s(s + 1)}\\,ds$の差は上下水平辺と左垂直辺の積分に等しい。水平辺では$\\lvert y^s\\rvert = y^\\sigma \\le y^c$かつ$\\lvert s(s + 1)\\rvert \\ge T^2$ゆえ各水平辺の絶対値は$\\le \\frac{(c + R)y^c}{2\\pi T^2} = O_{R, y}(T^{-2})$であり、$R$を固定して$T \\to \\infty$とすると$0$に消える。一方、左垂直辺$s = -R + it$では$\\lvert s\\rvert = \\sqrt{R^2 + t^2} \\ge \\sqrt{(R - 1)^2 + t^2}$および$\\lvert s + 1\\rvert = \\sqrt{(R - 1)^2 + t^2}$より$\\lvert s(s + 1)\\rvert \\ge (R - 1)^2 + t^2$となるから、左垂直辺の絶対値は

   $$
   \\begin{aligned}
   \\frac{y^{-R}}{2\\pi}\\int_{-T}^{T} \\frac{dt}{(R - 1)^2 + t^2}
   &\\le \\frac{y^{-R}}{2\\pi}\\cdot\\frac{\\pi}{R - 1} \\\\
   &= \\frac{y^{-R}}{2(R - 1)}
   \\end{aligned}
   $$

   で抑えられる。よって先に$T \\to \\infty$をとって$\\lvert J(y) - (1 - \\frac{1}{y})\\rvert \\le \\frac{y^{-R}}{2(R - 1)}$を得て、続いて$R \\to +\\infty$とすれば$y > 1$ゆえ$J(y) = 1 - \\frac{1}{y}$が得られる。両者を合わせて$J(y) = (1 - 1/y)_+$である。

3. $\\psi(t) = \\sum_{n \\le t} \\Lambda(n)$を$[0, x]$上で積分すると、区間$[n, x]$上での和から$\\psi_1(x) = \\sum_{n \\le x} \\Lambda(n)(x - n) = x\\sum_{n = 2}^\\infty \\Lambda(n)(1 - n/x)_+$となる。$s = c + it$（$t \\in \\mathbb{R}$）とおき、各項を$u_n(t) := \\frac{1}{2\\pi}\\Lambda(n)\\frac{x^{c + 1 + it} n^{-(c + it)}}{(c + it)(c + 1 + it)}$（$n \\ge 2$）とすれば、すべての$t \\in \\mathbb{R}$で

   $$
   \\begin{aligned}
   \\lvert u_n(t)\\rvert
   &\\le \\frac{x^{c + 1}}{2\\pi(c^2 + t^2)}\\frac{\\Lambda(n)}{n^c} \\\\
   &\\le \\frac{x^{c + 1}}{2\\pi c^2}\\frac{\\Lambda(n)}{n^c}
   \\end{aligned}
   $$

   が成り立つ。<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (2)より$\\sum_{n=2}^\\infty \\frac{\\Lambda(n)}{n^c} < \\infty$であるから、ワイエルシュトラスのM判定法により級数$\\sum_{n=2}^\\infty u_n(t)$は$\\mathbb{R}$上の任意の有界閉区間上で一様収束（局所一様収束、実際には$\\mathbb{R}$全体で一様収束）して連続関数$\\frac{1}{2\\pi}\\bigl(-\\frac{\\zeta'(c + it)}{\\zeta(c + it)}\\bigr)\\frac{x^{c + 1 + it}}{(c + it)(c + 1 + it)}$に一致する。さらに$\\int_{-\\infty}^\\infty \\frac{dt}{c^2 + t^2} = \\frac{\\pi}{c} < \\infty$より$\\sum_{n=2}^\\infty \\int_{-\\infty}^\\infty \\lvert u_n(t)\\rvert\\,dt \\le \\frac{x^{c+1}}{2c}\\sum_{n=2}^\\infty \\frac{\\Lambda(n)}{n^c} < \\infty$も成り立つため、<!--ref:improper-integrals-fubini#cor-18-1|第{n}章 系 {n}.1-->[第18章 系 18.1](../chapters/ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->により無限和と広義積分を交換でき、(2)の$y = x/n$と合わせて求める積分表示$\\psi_1(x) = \\frac{1}{2\\pi i}\\int_{(c)}\\bigl(-\\frac{\\zeta'(s)}{\\zeta(s)}\\bigr)\\frac{x^{s+1}}{s(s+1)}\\,ds$が得られる。$\\blacksquare$
:::

---

<a id="exr-26-2"></a>
### 問題 26.2（計算・評価｜★★☆）
<!--ref:perron-distributions#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](../chapters/ch26-perron-formula-and-horizontal-contours.md#thm-26-1)<!--/ref--> (2)(A)の打ち切りペロン誤差項

$$
R(x, T) := \\frac{x(\\log x)^2}{T} + (\\log x)\\min\\!\\left(1,\\, \\frac{x}{T\\langle x\\rangle}\\right)
$$

（ただし$x \\ge 2,\\ T \\ge 2,\\ \\langle x\\rangle := \\min\\{\\lvert x - n\\rvert : n \\in \\mathbb{N}_{\\ge 2},\\ n \\ne x\\}$）が$x$の素数への近さによってどう変化するか、また実際の打ち切り誤差が素数の極限近傍でどのように振る舞うかを調べよ。

1. $x = N + \\frac{1}{2}$（$N \\in \\mathbb{N}_{\\ge 2}$、半整数点）のとき、$\\langle x\\rangle = \\frac{1}{2}$となり第$2$項が第$1$項に吸収されて$R(x, T) \\ll \\frac{x(\\log x)^2}{T}$となることを示せ。
2. 固定された素数$p$に対し$x = p + \\delta$（$0 < \\delta < \\frac{1}{2}$）を考える。
   - このとき$\\langle x\\rangle = \\delta$であり、$\\min\\!\\left(1,\\, \\frac{x}{T\\langle x\\rangle}\\right) = 1$（すなわち$R(x, T)$の第$2$項が$\\log x$になること）は条件$\\delta \\le \\frac{x}{T}$（$T \\ge 2$では同値に$\\delta \\le \\frac{p}{T - 1}$）と必要十分であることを確かめよ。
   - さらに$c(x) := 1 + \\frac{1}{\\log x}$とおいた打ち切りペロン積分

     $$
     P_T(x)
     := \\frac{1}{2\\pi i}\\int_{c(x) - iT}^{c(x) + iT} \\left(-\\frac{\\zeta'(s)}{\\zeta(s)}\\right)\\frac{x^s}{s}\\,ds
     $$

     に対し、固定した$T \\ge 2$での$x \\mapsto P_T(x)$の連続性と<!--ref:perron-distributions#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](../chapters/ch26-perron-formula-and-horizontal-contours.md#thm-26-1)<!--/ref--> (2)(B)を用いて、$\\delta \\to 0+$の後に$T \\to \\infty$をとる反復極限で実際の打ち切り誤差が

     $$
     \\lim_{T \\to \\infty}\\lim_{\\delta \\to 0+} \\bigl(\\psi_0(p + \\delta) - P_T(p + \\delta)\\bigr)
     = \\frac{1}{2}\\log p
     $$

     となることを証明せよ（また、単一の固定$T$や$\\delta \\ll 1/T$という条件だけでは実誤差が$\\frac{1}{2}\\log p$に近いと断定できない理由も述べよ）。
3. 任意の$x \\ge 2$に対して、半整数$x_* := \\lfloor x\\rfloor + \\frac{1}{2}$を用いると$\\psi(x) = \\psi_0(x_*)$かつ$\\lvert\\psi_0(x) - \\psi_0(x_*)\\rvert \\le \\frac{1}{2}\\log x$しか違わないことを利用して、実用的には「いつでも半整数点$x_*$で打ち切りペロン公式を使うことで$\\langle x\\rangle$の項を完全に回避できる」ことを確かめよ（これが<!--ch:pnt-->[第30章](../chapters/ch30-pnt-and-classical-wall.md)<!--/ch-->の素数定理の証明で使われる鮮やかな工夫である！）。

::: details ヒント
1. $\\langle N + \\frac{1}{2}\\rangle = \\frac{1}{2}$ゆえ$(\\log x)\\frac{x}{T\\langle x\\rangle} = \\frac{2x\\log x}{T} \\le \\frac{2}{\\log 2}\\frac{x(\\log x)^2}{T}$。
2. 前半は$0 < \\delta < \\frac{1}{2}$で$p + \\delta$に最も近い整数が$p$であることから$\\langle p + \\delta\\rangle = \\delta$となり、$\\frac{x}{T\\delta} \\ge 1 \\iff \\delta \\le \\frac{x}{T}$を得る。後半では$s = c(x) + it$と変数変換すると、$x \\in [p, p + \\frac{1}{2}]$で$c(x) \\in [c(p + \\frac{1}{2}), c(p)] \\subset (1, \\infty)$となるため被積分関数は$[p, p + \\frac{1}{2}] \\times [-T, T]$上で同時連続であり、各固定$T$で$\\lim_{\\delta \\to 0+} P_T(p + \\delta) = P_T(p)$が成り立つ。一方$0 < \\delta < \\frac{1}{2}$では$\\psi_0(p + \\delta) = \\psi_0(p) + \\frac{1}{2}\\log p$である。最後に固定点$x = p$・固定$c = c(p) > 1$に<!--ref:perron-distributions#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](../chapters/ch26-perron-formula-and-horizontal-contours.md#thm-26-1)<!--/ref--> (2)(B)を適用して$T \\to \\infty$をとれば$\\psi_0(p) - P_T(p) = O_p(1/T) \\to 0$となる！なお固定$T$では$\\psi_0(p) - P_T(p)$が残り、$\\delta = p/T$（$T > 2p$）ととれば<!--ref:perron-distributions#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](../chapters/ch26-perron-formula-and-horizontal-contours.md#thm-26-1)<!--/ref--> (1)の上界から実誤差の絶対値の上極限が$\\frac{\\log p}{\\pi} < \\frac{1}{2}\\log p$に抑えられる。
3. 整数でない任意の半整数$x_*$では$\\psi_0(x_*) = \\psi(x_*) = \\psi(\\lfloor x\\rfloor)$であるから、$\\psi(x) = \\psi(\\lfloor x\\rfloor) = \\psi_0(x_*)$と完全に一致する！
:::

::: details 解答
1. $x = N + \\frac{1}{2}$（$N \\ge 2$）では最も近い整数は$N$と$N + 1$であり、距離は$\\langle x\\rangle = \\frac{1}{2}$である。したがって第$2$項は

   $$
   \\begin{aligned}
   (\\log x)\\min\\!\\left(1,\\, \\frac{x}{T\\langle x\\rangle}\\right)
   &\\le (\\log x)\\frac{2x}{T} \\\\
   &\\le \\frac{2}{\\log 2}\\frac{x(\\log x)^2}{T}
   \\end{aligned}
   $$

   となり（$x \\ge 2$で$\\log x \\ge \\log 2$を用いた）、$R(x, T) \\le \\bigl(1 + \\frac{2}{\\log 2}\\bigr)\\frac{x(\\log x)^2}{T} \\ll \\frac{x(\\log x)^2}{T}$となる。

2. まず$x = p + \\delta$（$p \\ge 2$は固定素数、$0 < \\delta < \\frac{1}{2}$）では、$p \\in \\mathbb{N}_{\\ge 2}$との距離が$\\delta < \\frac{1}{2}$、他の任意の整数$n \\ne p$との距離は$1 - \\delta > \\frac{1}{2}$以上であるから$\\langle x\\rangle = \\delta$である。したがって

   $$
   \\begin{aligned}
   \\min\\!\\left(1,\\, \\frac{x}{T\\langle x\\rangle}\\right) = 1
   &\\iff \\frac{x}{T\\delta} \\ge 1 \\\\
   &\\iff \\delta \\le \\frac{x}{T}
   \\end{aligned}
   $$

   となる（$x = p + \\delta$と$T \\ge 2$より$T\\delta \\le p + \\delta \\iff (T - 1)\\delta \\le p \\iff \\delta \\le \\frac{p}{T - 1}$と同値）。この範囲では$R(x, T)$の第$2$項は$\\log x$となる。

   次に実際の打ち切り誤差の反復極限を求める。$T \\ge 2$を$1$つ固定し、積分変数$s = c(x) + it$（$t \\in [-T, T]$）へ書き換えると

   $$
   \\begin{aligned}
   P_T(x)
   &= \\frac{1}{2\\pi}\\int_{-T}^{T} \\left(-\\frac{\\zeta'(c(x) + it)}{\\zeta(c(x) + it)}\\right) \\\\
   &\\quad \\times \\frac{x^{c(x) + it}}{c(x) + it}\\,dt
   \\end{aligned}
   $$

   となる。$x$が有界閉区間$[p, p + \\frac{1}{2}]$を動くとき、$c(x) = 1 + \\frac{1}{\\log x}$は連続で閉区間$[c(p + \\frac{1}{2}), c(p)] \\subset (1, \\infty)$に収まる。$-\\frac{\\zeta'(s)}{\\zeta(s)}$は$\\operatorname{Re}(s) > 1$で正則ゆえ連続であるから、上の被積分関数はコンパクト集合$[p, p + \\frac{1}{2}] \\times [-T, T]$上で同時連続（したがって一様連続）である。よって$x \\mapsto P_T(x)$は$[p, p + \\frac{1}{2}]$上で連続であり、任意の固定した$T \\ge 2$に対して

   $$
   \\lim_{\\delta \\to 0+} P_T(p + \\delta) = P_T(p)
   $$

   が成り立つ。一方、$0 < \\delta < \\frac{1}{2}$では$p + \\delta$は非整数かつ$p$と$p + \\delta$の間に他の整数が存在しないため、中点規約より$\\psi_0(p + \\delta) = \\psi(p) = \\psi_0(p) + \\frac{1}{2}\\Lambda(p) = \\psi_0(p) + \\frac{1}{2}\\log p$である。よって各固定$T \\ge 2$について

   $$
   \\lim_{\\delta \\to 0+} \\bigl(\\psi_0(p + \\delta) - P_T(p + \\delta)\\bigr)
   = \\bigl(\\psi_0(p) - P_T(p)\\bigr) + \\frac{1}{2}\\log p.
   $$

   ここで固定点$x = p > 1$と固定横座標$c := c(p) = 1 + \\frac{1}{\\log p} > 1$に対して<!--ref:perron-distributions#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](../chapters/ch26-perron-formula-and-horizontal-contours.md#thm-26-1)<!--/ref--> (2)(B)を適用すれば$\\psi_0(p) - P_T(p) = O_p(1/T) \\xrightarrow{T \\to \\infty} 0$となるから、続けて$T \\to \\infty$をとることで

   $$
   \\lim_{T \\to \\infty}\\lim_{\\delta \\to 0+} \\bigl(\\psi_0(p + \\delta) - P_T(p + \\delta)\\bigr)
   = \\frac{1}{2}\\log p
   $$

   が証明される。

   一方、単一の固定された$T \\ge 2$では$\\lim_{\\delta \\to 0+}\\bigl(\\psi_0(p + \\delta) - P_T(p + \\delta)\\bigr) = \\bigl(\\psi_0(p) - P_T(p)\\bigr) + \\frac{1}{2}\\log p$に有限高さでの差$\\psi_0(p) - P_T(p)$が残るため、固定$T$だけでは実誤差が$\\frac{1}{2}\\log p$に近いとはいえない。また$T \\to \\infty$としても、$\\delta \\ll 1/T$という条件だけでは実誤差が$\\frac{1}{2}\\log p$に近づくとは限らない。実際、固定素数$p$に対し$T > 2p$で$\\delta := \\frac{p}{T} \\in \\bigl(0, \\frac{1}{2}\\bigr)$とおけば$x = p + \\delta = p\\bigl(1 + \\frac{1}{T}\\bigr) \\notin \\mathbb{N}$かつ$\\delta < \\frac{x}{T}$を満たすが、<!--ref:perron-distributions#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](../chapters/ch26-perron-formula-and-horizontal-contours.md#thm-26-1)<!--/ref--> (1)（$a_n = \\Lambda(n),\\ c = c(x)$）の上界のうち$\\frac{1}{\\pi T\\lvert\\log(x/n)\\rvert}$の側を使うと、$n = p$の寄与の絶対値は

   $$
   (\\log p)\\frac{\\bigl(1 + \\frac{1}{T}\\bigr)^{c(x)}}{\\pi T\\log\\bigl(1 + \\frac{1}{T}\\bigr)}
   \\xrightarrow{T \\to \\infty} \\frac{\\log p}{\\pi}
   $$

   で抑えられる。残りの$n \\ge 2,\\ n \\ne p$は$x \\in \\bigl(p, p + \\frac{1}{2}\\bigr)$から離れているため他の整数までの距離がすべて$\\lvert x - n\\rvert \\ge \\frac{1}{2}$となり、$\\lvert\\log(x/n)\\rvert$も一様な正の下限$\\eta_p := \\log\\!\\bigl(\\frac{p + 1}{p + 1/2}\\bigr) > 0$をもつ（$n \\ge p + 1$では$\\frac{n}{x} > \\frac{p + 1}{p + 1/2}$、また$p \\ge 3$かつ$2 \\le n \\le p - 1$でも$\\frac{x}{n} > \\frac{p}{p - 1} > \\frac{p + 1}{p + 1/2}$）。さらに$c(x) \\in \\bigl[c(p + \\frac{1}{2}), c(p)\\bigr] \\subset (1, \\infty)$は$1$から離れた有界域に収まり$x^{c(x)} = e\\,x \\le e\\bigl(p + \\frac{1}{2}\\bigr)$ゆえ、<!--ref:perron-distributions#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](../chapters/ch26-perron-formula-and-horizontal-contours.md#thm-26-1)<!--/ref--> (1)の和から$T > 2p$に関し一様に

   $$
   \\begin{aligned}
   &\\sum_{\\substack{n \\ge 2 \\\\ n \\ne p}} \\Lambda(n)\\left(\\frac{x}{n}\\right)^{c(x)}\\frac{1}{\\pi T\\lvert\\log(x/n)\\rvert} \\\\
   &\\quad \\le \\frac{e(p + \\frac{1}{2})}{\\pi T\\eta_p}\\sum_{n = 2}^{\\infty}\\frac{\\Lambda(n)}{n^{c(p + 1/2)}} \\\\
   &\\quad = O_p\\!\\left(\\frac{1}{T}\\right)
   \\end{aligned}
   $$

   となる。したがって$\\limsup_{T \\to \\infty}\\bigl\\lvert\\psi_0(p + p/T) - P_T(p + p/T)\\bigr\\rvert \\le \\frac{\\log p}{\\pi} < \\frac{1}{2}\\log p$となり、実誤差が$\\frac{1}{2}\\log p$に近づかない具体例が得られる。このように有限の$T$での極限や$\\delta \\ll 1/T$という条件のみの場合と、各$T$で$\\delta \\to 0+$をとった後に$T \\to \\infty$をとる反復極限とは区別する必要がある。

3. 任意の$x \\ge 2$に対して$x_* := \\lfloor x\\rfloor + \\frac{1}{2}$とおくと、$x$と$x_*$の間に整数は存在しないか、あるいは$x = \\lfloor x\\rfloor$自身が整数点である。よって$\\psi(x)$については常に$\\psi(x) = \\psi(\\lfloor x\\rfloor) = \\psi_0(x_*)$と厳密に等しく、また$\\psi_0(x)$についても$\\lvert\\psi_0(x) - \\psi_0(x_*)\\rvert \\le \\frac{1}{2}\\Lambda(\\lfloor x\\rfloor) \\le \\frac{1}{2}\\log x$しか違わない。一方$x_*$は半整数ゆえ$\\langle x_*\\rangle = \\frac{1}{2}$であり、(1)より打ち切りペロン誤差に$\\langle x_*\\rangle$に由来する$(\\log x)$の悪化項が一切現れず、$\\psi(x) = \\psi_0(x_*)$をそのまま$O\\!\\left(\\frac{x(\\log x)^2}{T}\\right)$の誤差で計算できる。$\\blacksquare$
:::

---

<a id="exr-26-3"></a>
### 問題 26.3（証明・応用｜★★☆）
メビウス関数$\\mu(n)$の部分和（メルテンス関数）を中点規約で$M_0(x) := \\sum_{n \\le x}' \\mu(n)$とおく。<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (2)より、$\\operatorname{Re}(s) > 1$において$\\frac{1}{\\zeta(s)} = \\sum_{n=1}^\\infty \\frac{\\mu(n)}{n^s}$が絶対収束することを用いて、次の打ち切りペロン公式を証明せよ。

任意の$x \\ge 2$と$T \\ge 2$に対して$c := 1 + \\frac{1}{\\log x}$とおくとき（一般の$x \\ge 2$で示し、次に半整数点$x = N + \\frac{1}{2}$の式を書け）、一様に

$$
\\begin{aligned}
M_0(x)
&= \\frac{1}{2\\pi i}\\int_{c - iT}^{c + iT} \\frac{1}{\\zeta(s)}\\frac{x^s}{s}\\,ds \\\\
&\\quad + O\\!\\left(\\frac{x\\log x}{T} + \\min\\!\\left(1,\\, \\frac{x}{T\\langle x\\rangle}\\right)\\right)
\\end{aligned}
$$

（したがってより緩い$O\\!\\left(\\frac{x(\\log x)^2}{T} + \\min\\!\\left(1,\\, \\frac{x}{T\\langle x\\rangle}\\right)\\right)$も当然成り立つ）が成り立ち、とくに半整数$x = N + \\frac{1}{2}$では誤差が$O\\!\\left(\\frac{x\\log x}{T}\\right)$となることを証明せよ。

::: details ヒント
<!--ref:perron-distributions#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](../chapters/ch26-perron-formula-and-horizontal-contours.md#thm-26-1)<!--/ref--> (1)を$a_n = \\mu(n)$（$\\lvert\\mu(n)\\rvert \\le 1$）と$c = 1 + \\frac{1}{\\log x}$に適用する。$\\Lambda(n)$の場合は近傍$\\frac{x}{2} < n < 2x$で$\\Lambda(n) \\le \\log(2x)$の因子が掛かり調和和と合わせて$(\\log x)^2$が付いたが、今回はすべての$n$で$\\lvert\\mu(n)\\rvert \\le 1$であり、かつ$\\sum_{n=1}^\\infty n^{-c} \\le 1 + \\int_1^\\infty t^{-c}\\,dt = 1 + \\log x \\ll \\log x$ゆえ、近傍和も遠方和も$O\\!\\left(\\frac{x\\log x}{T}\\right)$で抑えられ、全体の誤差から$\\log x$が$1$つ消えて$O\\!\\left(\\frac{x\\log x}{T} + \\min\\!\\left(1,\\, \\frac{x}{T\\langle x\\rangle}\\right)\\right)$になる！
:::

::: details 解答
$a_n := \\mu(n)$（$n \\ge 1$）とおくと、$c = 1 + \\frac{1}{\\log x} > 1$上で$\\sum_{n=1}^\\infty \\frac{\\lvert\\mu(n)\\rvert}{n^c} \\le \\zeta(c) < \\infty$ゆえ<!--ref:perron-distributions#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](../chapters/ch26-perron-formula-and-horizontal-contours.md#thm-26-1)<!--/ref--> (1)が適用でき、誤差項$E_\\mu(x, T)$は

$$
\\begin{aligned}
\\bigl\\lvert E_\\mu(x, T)\\bigr\\rvert
&\\le \\sum_{\\substack{n \\ge 1 \\\\ n \\ne x}} \\left(\\frac{x}{n}\\right)^c \\min\\!\\left(1,\\, \\frac{1}{\\pi T\\lvert\\log(x/n)\\rvert}\\right) \\\\
&\\quad + \\min\\!\\left(\\frac{1}{2},\\, \\frac{c}{\\pi T}\\right)
\\end{aligned}
$$

で抑えられる。ここで$\\zeta(c) \\le 1 + \\int_1^\\infty t^{-c}\\,dt = 1 + \\frac{1}{c - 1} = 1 + \\log x \\ll \\log x$、$x^c = e\\,x$、および$x \\ge 2$での$c \\le 1 + \\frac{1}{\\log 2}$を用い、右辺を次の$3$つに分割しよう：

1. **$n \\le \\frac{x}{2}$または$n \\ge 2x$の範囲**
   $\\lvert\\log(x/n)\\rvert \\ge \\log 2$より

   $$
   \\begin{aligned}
   &\\sum_{\\substack{n \\le x/2 \\\\ \\text{or } n \\ge 2x}} \\frac{1}{\\pi T\\log 2}\\left(\\frac{x}{n}\\right)^c \\\\
   &\\qquad \\le \\frac{e\\,x}{\\pi T\\log 2}\\zeta(c) \\\\
   &\\qquad \\ll \\frac{x\\log x}{T}.
   \\end{aligned}
   $$

2. **$\\frac{x}{2} < n < 2x$（$n \\ne x$）の範囲**
   $x \\ge 2$よりこの範囲の整数$n$はすべて$n \\ge 2$であり、$\\left(\\frac{x}{n}\\right)^c \\le 2^c \\le 2^{1 + 1/\\log 2}$および$\\lvert\\log(x/n)\\rvert \\ge \\frac{\\lvert x - n\\rvert}{2x}$が成り立つ。まず$x$に最も近い整数$n_0 \\in \\mathbb{N}_{\\ge 2}$（$n_0 \\ne x,\\ \\lvert x - n_0\\rvert = \\langle x\\rangle$）を$1$個取り出すと、その寄与は$\\le 2^{1 + 1/\\log 2}\\min\\!\\left(1,\\, \\frac{2x}{\\pi T\\langle x\\rangle}\\right) \\ll \\min\\!\\left(1,\\, \\frac{x}{T\\langle x\\rangle}\\right)$で抑えられる。

   残りの整数$n \\in (\\frac{x}{2}, 2x)$（$n \\ne x,\\ n \\ne n_0$）は、本文<!--ref:perron-distributions#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](../chapters/ch26-perron-formula-and-horizontal-contours.md#thm-26-1)<!--/ref--> (2)(A)の証明とまったく同様に$\\lvert x - n\\rvert \\ge \\frac{1}{2}$を満たす。そこで$r := \\lceil\\lvert x - n\\rvert\\rceil \\ge 1$とおくと、各$r$に対して該当する整数は高々$2$個しかなく、$\\lvert x - n\\rvert \\ge \\frac{r}{2}$ゆえ$\\lvert\\log(x/n)\\rvert \\ge \\frac{r}{4x}$、また$1 \\le r \\le \\lceil x\\rceil \\le 2x$となる。よって

   $$
   \\begin{aligned}
   &\\sum_{\\substack{x/2 < n < 2x \\\\ n \\ne x, n_0}} \\left(\\frac{x}{n}\\right)^c \\frac{1}{\\pi T\\lvert\\log(x/n)\\rvert} \\\\
   &\\qquad \\le \\sum_{1 \\le r \\le \\lceil x\\rceil} 2\\cdot\\frac{2^{1 + 1/\\log 2}}{\\pi T\\cdot (r / (4x))} \\\\
   &\\qquad \\ll \\frac{x}{T}\\sum_{1 \\le r \\le \\lceil x\\rceil} \\frac{1}{r} \\\\
   &\\qquad \\ll \\frac{x\\log x}{T}.
   \\end{aligned}
   $$

3. **$n = x$の項（$x \\in \\mathbb{N}$の場合）**
   $c \\le 1 + \\frac{1}{\\log 2}$より$\\min\\!\\left(\\frac{1}{2},\\, \\frac{c}{\\pi T}\\right) \\le \\frac{1 + 1/\\log 2}{\\pi T} \\ll \\frac{1}{T} \\ll \\frac{x\\log x}{T}$となる。

以上$1, 2, 3$を合算すれば$E_\\mu(x, T) = O\\!\\left(\\frac{x\\log x}{T} + \\min\\!\\left(1,\\, \\frac{x}{T\\langle x\\rangle}\\right)\\right)$となり、特に半整数$x = N + \\frac{1}{2}$では$\\langle x\\rangle = \\frac{1}{2}$ゆえ誤差は$O\\!\\left(\\frac{x\\log x}{T}\\right)$となる。$\\blacksquare$
:::

---

<a id="exr-26-4"></a>
### 問題 26.4（証明｜★★★）
<!--ref:perron-distributions#thm-26-2|第{n}章 定理 {n}.2-->[第26章 定理 26.2](../chapters/ch26-perron-formula-and-horizontal-contours.md#thm-26-2)<!--/ref--> (1)のランダウの局所部分分数展開を用いて、水平線の高さ$T \\ge 2$と非自明零点の虚部との距離が$-\\zeta'/\\zeta$の上界をどう支配するか、および単位区間$[T, T + 1]$の中に「良い高さ$T_*$」がどれほど豊富に存在するかを調べよう。

1. $T \\ge 2$と$d \\in (0, 1]$が与えられ、すべての非自明零点$\\rho = \\beta + i\\gamma$に対して$\\lvert T - \\gamma\\rvert \\ge d$が成り立つと仮定する。このとき$-1 \\le \\sigma \\le 2$上のすべての点$s = \\sigma \\pm i T$に対して、絶対定数$C > 0$が存在して

   $$
   \\left\\lvert \\frac{\\zeta'(\\sigma \\pm i T)}{\\zeta(\\sigma \\pm i T)}\\right\\rvert
   \\le C\\,\\frac{\\log T}{d}
   $$

   が成り立つことを証明せよ。
2. 固定された$\\sigma$が零点$\\rho = \\beta + i\\gamma$（$\\gamma \\in [T, T + 1]$）の実部$\\sigma = \\beta$に一致すると、$\\frac{\\zeta'(\\sigma + it)}{\\zeta(\\sigma + it)}$は$t = \\gamma$に$1$位の極を持つため絶対値の積分$\\int_T^{T + 1} \\lvert\\zeta'(\\sigma + it)/\\zeta(\\sigma + it)\\rvert\\,dt$は対数発散してしまう。その代わりに、区間$[T, T + 1]$の中で「いずれかの零点の虚部$\\gamma$に近づきすぎる悪い点の集合」の長さの総和を上から抑えることで、絶対定数$c_1 > 0$が存在して、任意の$T \\ge 2$に対し区間$[T, T + 1]$の中に**合計の長さ$0.99$以上（99%以上）**の有限個の閉区間の和集合が存在し、そのすべての点$T_*$が次の$2$条件を同時に満たすことを証明せよ：
   - すべての非自明零点$\\rho = \\beta + i\\gamma$に対し$\\lvert T_* - \\gamma\\rvert \\ge \\frac{c_1}{\\log T}$。
   - $-1 \\le \\sigma \\le 2$上で一様に$\\lvert\\zeta'(\\sigma \\pm i T_*)/\\zeta(\\sigma \\pm i T_*)\\rvert \\ll (\\log T)^2$。

::: details ヒント
1. <!--ref:perron-distributions#thm-26-2|第{n}章 定理 {n}.2-->[第26章 定理 26.2](../chapters/ch26-perron-formula-and-horizontal-contours.md#thm-26-2)<!--/ref--> (1)をまず上側$s = \\sigma + iT$に適用し、和$\\sum_{\\lvert T - \\gamma\\rvert \\le 1} \\frac{1}{s - \\rho}$に項数の上界$O(\\log T)$（<!--ref:zeros#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref--> (3)と低い区間の有限性）と各項の上界$\\lvert s - \\rho\\rvert^{-1} \\le d^{-1}$を当て、残りの$O(\\log T)$も$d \\le 1$ゆえ$\\le \\frac{\\log T}{d}$に吸収すればよい。下側$s = \\sigma - iT$は共役対称性から従う。
2. 閉区間$[T - 1, T + 2]$（長さ$3$）にある非自明零点の虚部$\\gamma$の重複度込み総数は$M \\le A_1\\log T$個で抑えられる。各$\\gamma \\in [T - 1, T + 2]$を中心とする幅$2\\delta$の「危険区間」$(\\gamma - \\delta, \\gamma + \\delta)$の長さの和は高々$2M\\delta \\le 2A_1(\\log T)\\delta$である！この合計長さが$0.01$以下になるように$\\delta := \\min\\!\\left(\\frac{1}{2},\\, \\frac{1}{200 A_1 \\log T}\\right)$と選べば、$[T, T + 1]$からこれら危険区間を除いた残りは長さ$0.99$以上の有限個の閉区間の和集合となり、そのすべての点$T_*$が全零点から$\\delta \\ge \\frac{c_1}{\\log T}$以上離れている！
:::

::: details 解答
1. 共役対称性$\\frac{\\zeta'(\\overline{s})}{\\zeta(\\overline{s})} = \\overline{\\frac{\\zeta'(s)}{\\zeta(s)}}$より上側$t = +T$を示せば十分である。$s = \\sigma + iT$（$-1 \\le \\sigma \\le 2$）に対して<!--ref:perron-distributions#thm-26-2|第{n}章 定理 {n}.2-->[第26章 定理 26.2](../chapters/ch26-perron-formula-and-horizontal-contours.md#thm-26-2)<!--/ref--> (1)を適用すると、

   $$
   \\left\\lvert \\frac{\\zeta'(\\sigma + iT)}{\\zeta(\\sigma + iT)}\\right\\rvert
   \\le \\sum_{\\lvert T - \\gamma\\rvert \\le 1} \\frac{1}{\\lvert \\sigma + iT - \\rho\\rvert} + C_0\\log T
   $$

   となる（$T \\ge 2$より$O(\\log T)$）。和の範囲$\\lvert T - \\gamma\\rvert \\le 1$（すなわち閉区間$[T - 1, T + 1]$）に属する非自明零点の重複度込み個数は、<!--ref:zeros#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref--> (3)（および$2 \\le T < 3$における$[1, 2]$上の零点の有限性）より多くとも$C_1\\log T$個であり、また各零点$\\rho = \\beta + i\\gamma$に対して仮定より$\\lvert\\sigma + iT - \\rho\\rvert \\ge \\lvert T - \\gamma\\rvert \\ge d$が成り立つ。したがって$0 < d \\le 1$により$1 \\le \\frac{1}{d}$ゆえ、

   $$
   \\begin{aligned}
   \\left\\lvert \\frac{\\zeta'(\\sigma + iT)}{\\zeta(\\sigma + iT)}\\right\\rvert
   &\\le \\frac{C_1\\log T}{d} + C_0\\log T \\\\
   &\\le (C_1 + C_0)\\frac{\\log T}{d}
   \\end{aligned}
   $$

   がすべての$-1 \\le \\sigma \\le 2$に対して成立する。

2. 実数$T \\ge 2$に対し、閉区間$[T - 1, T + 2]$（長さ$3$）に含まれる非自明零点$\\rho = \\beta + i\\gamma$の重複度込みの総数を$M$とする。<!--ref:zeros#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref--> (3)を単位区間$[T - 1, T],\\ [T, T + 1],\\ [T + 1, T + 2]$に適用し（$2 \\le T < 3$で$T - 1 < 2$となる場合はコンパクト閉長方形$[0, 1] \\times [0, 2]$内の零点有限性も合わせて）、$\\log T \\ge \\log 2$を用いると絶対定数$A_1 > 0$で$M \\le A_1\\log T$と抑えられる。

   ここで

   $$
   \\delta := \\min\\!\\left(\\frac{1}{2},\\, \\frac{1}{200 A_1 \\log T}\\right)
   $$

   とおくと、$c_1 := \\min\\!\\left(\\frac{\\log 2}{2},\\, \\frac{1}{200 A_1}\\right) > 0$として常に$\\frac{c_1}{\\log T} \\le \\delta \\le \\frac{1}{2}$が成り立つ。$\\gamma \\notin [T - 1, T + 2]$なる零点に対しては、任意の$t \\in [T, T + 1]$で$\\lvert t - \\gamma\\rvert \\ge 1 > \\delta$が自動的に成り立つ。したがって$t \\in [T, T + 1]$のうちいずれかの$\\gamma$と距離$\\delta$未満になってしまう「危険集合」は、$\\gamma \\in [T - 1, T + 2]$を中心とする開区間$I_\\gamma := (\\gamma - \\delta, \\gamma + \\delta)$の有限和集合$U := \\bigcup_{\\gamma \\in [T - 1, T + 2]} I_\\gamma$に含まれる。この各開区間の長さは$2\\delta$ゆえ、$U \\cap [T, T + 1]$（有限個の区間の和）の長さの総和は高々

   $$
   \\begin{aligned}
   M\\cdot 2\\delta
   &\\le (A_1\\log T)\\cdot\\frac{2}{200 A_1\\log T} \\\\
   &= 0.01
   \\end{aligned}
   $$

   である。よって補集合$[T, T + 1] \\setminus U$は有限個の閉区間（孤立点を含み得る）の和集合であってその長さの総和は$1 - 0.01 = 0.99$以上であり、ここに属するすべての点$T_*$に対して、すべての非自明零点$\\rho = \\beta + i\\gamma$との距離$\\lvert T_* - \\gamma\\rvert \\ge \\delta \\ge \\frac{c_1}{\\log T}$が同時に成り立つ。したがって(1)（$d = \\delta \\in (0, 1]$）により、$-1 \\le \\sigma \\le 2$上で一様に$\\lvert\\zeta'(\\sigma \\pm i T_*)/\\zeta(\\sigma \\pm i T_*)\\rvert \\le C\\frac{\\log T}{\\delta} \\ll (\\log T)^2$が$[T, T + 1]$の99%以上の長さの集合上で成立する。$\\blacksquare$
:::
`,Ve={"fig-26-01":Ce};export{Ve as figures,Be as rawExerciseMarkdown,Fe as rawMarkdown};
