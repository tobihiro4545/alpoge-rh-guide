import{r as Z,j as n,M as r}from"./index-Ckdvc-NH.js";import{P as $n,a as X,b as O,g as H,t as tn,e as F}from"./PartThreePlot-DpGwYOsV.js";import"./katex-Dc8nsIP1.js";const rn=[5,7,11,13,17,19,23],D=8,G=5,Y=1,Q=1,U=0,K=2,an=["₀","₁","₂","₃","₄","₅","₆","₇","₈","₉"];function J(t){return String(t).split("").map(m=>an[Number(m)]??m).join("")}function I(t,m){const h=t%m;return h<0?h+m:h}function sn(t,m,h,o){const i=Number.parseInt(t,10);return Number.isFinite(i)?F(Math.trunc(i),h,o):F(m,h,o)}function R(t){const m=t<0n,h=(m?-t:t).toString().replace(/\B(?=(\d{3})+(?!\d))/g,",");return m?`−${h}`:h}function cn(t){return t===0n?"0":t>0n?`+${R(t)}`:R(t)}function M(t){const m=t<0n,h=(m?-t:t).toString().replace(/\B(?=(\d{3})+(?!\d))/g,"{,}");return m?`-${h}`:h}function V(t,m,h){let o=h?"x^3":"x³";return t===1?o+=" + x":t>1&&(o+=` + ${t}x`),m>0&&(o+=` + ${m}`),`${h?"y^2":"y²"} = ${o}`}function ln(t,m){return`1${t===0?"":t===1?" - u":t===-1?" + u":t>0?` - ${t}u`:` + ${-t}u`} + ${m}u^2`}function on(t,m,h){const o=-16*(4*m*m*m+27*h*h),i=I(o,t),S=i!==0,u=new Map;for(let e=0;e<t;e+=1){const $=e*e%t,s=u.get($);s?s.push(e):u.set($,[e])}let k=2;for(let e=1;e<t;e+=1)if(!u.has(e)){k=e;break}const v=[],z=[],c=[];for(let e=0;e<t;e+=1){const $=I(e*e*e+m*e+h,t),s=u.get($)??[],f=!S&&$===0&&I(3*e*e+m,t)===0;f&&c.push(e),v.push({x:e,rhs:$,ys:s,isSingularX:f});for(const b of s)z.push([e,b])}const d=z.length,p=d+1;if(!S)return{p:t,a:m,b:h,rawDisc:o,discModP:i,isSmooth:!1,slices:v,affinePoints:z,singularXs:c,nAff:d,n1:p,nonSquareD:k,t:null,n2Direct:null,n2DirectMatches:!1,extensions:[],allHasseOk:!1,rootRe:null,rootIm:null};const x=new Uint8Array(t*t);for(let e=0;e<t;e+=1){const $=e*e;for(let s=0;s<t;s+=1){const f=($+k*s*s)%t,b=2*e*s%t;x[f*t+b]+=1}}let q=0;for(let e=0;e<t;e+=1){const $=e*e;for(let s=0;s<t;s+=1){const f=($+k*s*s)%t,b=2*e*s%t,P=(f*e+k*b*s)%t,A=(f*s+b*e)%t;q+=x[(P+m*e+h)%t*t+(A+m*s)%t]}}const g=q+1,N=t+1-p,w=BigInt(t),a=BigInt(N);let C=2n,_=a,y=1n;const T=[];for(let e=1;e<=D;e+=1){y*=w;const $=e===1?_:a*_-w*C;e>=2&&(C=_,_=$);const s=y+1n,f=s-$,b=-$,P=$*$,A=4n*y;T.push({n:e,origin:e===1?"direct-1":e===2?"direct-2":"recurrence",mainTerm:s,sN:$,nRecurrence:f,errFromMain:b,sNSq:P,boundSq:A,hasseOk:P<=A,normErr:Number(b)/Math.pow(t,e/2)})}const W=Math.max(0,4*t-N*N);return{p:t,a:m,b:h,rawDisc:o,discModP:i,isSmooth:!0,slices:v,affinePoints:z,singularXs:c,nAff:d,n1:p,nonSquareD:k,t:N,n2Direct:g,n2DirectMatches:BigInt(g)===T[1].nRecurrence,extensions:T,allHasseOk:T.every(e=>e.hasseOk),rootRe:N/2,rootIm:Math.sqrt(W)/2}}function mn(t){const m=t<=11?1:t<=17?2:t===19?3:4,h=[];for(let o=0;o<t;o+=m)h.push(o);return t-1-h[h.length-1]>=Math.ceil(m*.5)&&h[h.length-1]!==t-1&&h.push(t-1),h}function L({id:t,label:m,valueText:h,value:o,max:i,ariaPrefix:S,onChange:u}){return n.jsxs("div",{className:"p3-control-block",children:[n.jsxs("label",{htmlFor:t,className:"p3-control-label",children:[n.jsx("span",{children:m}),n.jsx("span",{className:"p3-mono",children:h})]}),n.jsxs("div",{className:"ec-slider-row",children:[n.jsx("button",{type:"button",className:"p3-chip-btn is-sm ec-step-btn","aria-label":`${S} を 1 減らす`,disabled:o<=0,onClick:()=>u(F(o-1,0,i)),children:"−1"}),n.jsx("input",{id:t,type:"range",className:"p3-slider",min:0,max:i,step:1,value:o,onChange:k=>u(sn(k.target.value,o,0,i))}),n.jsx("button",{type:"button",className:"p3-chip-btn is-sm ec-step-btn","aria-label":`${S} を 1 増やす`,disabled:o>=i,onClick:()=>u(F(o+1,0,i)),children:"+1"})]})]})}function hn({model:t,selectedX:m,onSelectX:h}){const{p:o,affinePoints:i,slices:S,singularXs:u}=t,k=Z.useRef([]),v=400,z=398,c=54,d=50,p=304,x=p/o,q=$=>c+($+.5)*x,g=$=>d+p-($+.5)*x,N=F(x*.27,3.3,7.2),w=Z.useMemo(()=>mn(o),[o]),a=S[m]??S[0],C=Z.useMemo(()=>new Set(u),[u]),_=`F${J(o)}`,y=$=>{var f;const s=F($,0,o-1);h(s),(f=k.current[s])==null||f.focus()},T=($,s)=>{$.key==="ArrowRight"||$.key==="ArrowUp"?($.preventDefault(),y((s+1)%o)):$.key==="ArrowLeft"||$.key==="ArrowDown"?($.preventDefault(),y((s-1+o)%o)):$.key==="Home"?($.preventDefault(),y(0)):$.key==="End"?($.preventDefault(),y(o-1)):($.key==="Enter"||$.key===" ")&&($.preventDefault(),y(s))},W=q(a.x),e=d+p-(o/2+.5)*x;return n.jsx("div",{className:"p3-svg-wrap",children:n.jsxs("svg",{className:"p3-svg",viewBox:`0 0 ${v} ${z}`,role:"group","aria-label":`素体 ${_} 上の ${V(t.a,t.b,!1)} のアフィン有理点 ${t.nAff} 個と無限遠点 O`,children:[n.jsxs("g",{"aria-label":"無限遠点 O（射影閉包の +1 点）",children:[n.jsx("rect",{x:c,y:8,width:p,height:32,rx:6,fill:"var(--bg-sub)",stroke:"var(--p3-violet)",strokeWidth:1.3,strokeDasharray:"4 3"}),n.jsx("polygon",{points:`${c+18},17 ${c+25},24 ${c+18},31 ${c+11},24`,fill:"var(--p3-violet)",stroke:"var(--bg-main)",strokeWidth:1.3}),n.jsxs("text",{x:c+33,y:28,fontSize:10.8,fontWeight:700,fill:"var(--text-main)",children:["無限遠点 O（",_,"×",_," 外：+1）"]}),n.jsxs("text",{x:c+p-9,y:28,textAnchor:"end",fontSize:10.5,fontWeight:700,fill:"var(--p3-violet)",className:"p3-mono",children:["N₁=",t.n1]})]}),n.jsx("rect",{x:c,y:d,width:p,height:p,fill:"var(--bg-sub)"}),Array.from({length:o},($,s)=>{const f=q(s),b=g(s),P=s===0?1.2:.85;return n.jsxs("g",{children:[n.jsx("line",{x1:f,y1:d,x2:f,y2:d+p,stroke:"var(--p3-grid)",strokeWidth:P}),n.jsx("line",{x1:c,y1:b,x2:c+p,y2:b,stroke:"var(--p3-grid)",strokeWidth:P})]},`g-${s}`)}),n.jsx("line",{x1:c,y1:e,x2:c+p,y2:e,stroke:"var(--p3-axis)",strokeWidth:.9,strokeDasharray:"2 4",opacity:.45}),n.jsx("rect",{x:W-x*.48,y:d,width:x*.96,height:p,fill:"var(--p3-amber-soft)"}),n.jsx("line",{x1:W,y1:d,x2:W,y2:d+p,stroke:"var(--p3-amber)",strokeWidth:1.3,strokeDasharray:"3 3",opacity:.85}),a.ys.length===2?n.jsx("line",{x1:W,y1:g(a.ys[0]),x2:W,y2:g(a.ys[1]),stroke:"var(--p3-amber)",strokeWidth:2.2,opacity:.78}):null,i.map(([$,s])=>{const f=q($),b=g(s),P=$===a.x,A=s===0&&C.has($);return n.jsxs("g",{children:[A?n.jsx("circle",{cx:f,cy:b,r:N+4.2,fill:"none",stroke:"var(--p3-warn)",strokeWidth:2,strokeDasharray:"3 2"}):null,n.jsx("circle",{cx:f,cy:b,r:P?N+1.6:N,fill:A?"var(--p3-warn)":P?"var(--p3-amber)":"var(--p3-primary)",stroke:"var(--bg-main)",strokeWidth:P?1.7:1.15})]},`pt-${$}-${s}`)}),S.map($=>{const s=$.x===a.x,f=c+$.x*x;return n.jsxs("g",{ref:b=>{k.current[$.x]=b},className:"ec-svg-hit",role:"button",tabIndex:s?0:-1,"aria-label":`x = ${$.x}、右辺 ${$.rhs} mod ${o}、解 y は ${$.ys.length} 個${$.isSingularX?`、特異点 (${$.x}, 0)`:""}`,"aria-pressed":s,onClick:()=>y($.x),onKeyDown:b=>T(b,$.x),children:[n.jsx("rect",{x:f,y:d,width:x,height:p,fill:"transparent"}),n.jsx("rect",{className:"ec-svg-focus-ring",x:f+1,y:d+1,width:Math.max(2,x-2),height:p-2,fill:"none",stroke:"var(--accent)",strokeWidth:2,rx:2})]},`hit-${$.x}`)}),n.jsx("rect",{x:c,y:d,width:p,height:p,fill:"none",stroke:"var(--border)",strokeWidth:1.1}),w.map($=>n.jsx("text",{x:c-8,y:g($)+3.6,textAnchor:"end",fontSize:10.4,fill:"var(--text-sub)",className:"p3-mono",children:$},`yt-${$}`)),w.map($=>n.jsx("text",{x:q($),y:d+p+18,textAnchor:"middle",fontSize:10.4,fontWeight:$===a.x?700:400,fill:$===a.x?"var(--p3-amber)":"var(--text-sub)",className:"p3-mono",children:$},`xt-${$}`)),n.jsxs("text",{x:c+p/2,y:z-6,textAnchor:"middle",fontSize:11.2,fill:"var(--text-sub)",className:"p3-svg-math",children:["x ∈ ",_,"（クリック・矢印で選択）"]}),n.jsxs("text",{x:14,y:d+p/2,textAnchor:"middle",fontSize:11.2,fill:"var(--text-sub)",className:"p3-svg-math",transform:`rotate(-90 14 ${d+p/2})`,children:["y ∈ ",_,"（同縮尺）"]})]})})}function dn({model:t,selectedN:m,onSelectN:h}){const o=Z.useRef({}),i=400,S=398,u=48,k=16,v=36,z=46,c=i-u-k,d=S-v-z,p=-2.55,x=2.55,q=e=>u+(e-.5)/D*c,g=e=>v+(x-F(e,p,x))/(x-p)*d,N=g(0),w=g(2),a=g(-2),C=48,_=347,y=e=>{var s;if(!t.isSmooth)return;const $=F(e,1,D);h($),(s=o.current[$])==null||s.focus()},T=(e,$)=>{t.isSmooth&&(e.key==="ArrowRight"||e.key==="ArrowUp"?(e.preventDefault(),y($===D?1:$+1)):e.key==="ArrowLeft"||e.key==="ArrowDown"?(e.preventDefault(),y($===1?D:$-1)):e.key==="Home"?(e.preventDefault(),y(1)):e.key==="End"?(e.preventDefault(),y(D)):(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),y($)))},W=t.isSmooth?t.extensions.map(e=>`${q(e.n).toFixed(1)},${g(e.normErr).toFixed(1)}`).join(" "):"";return n.jsx("div",{className:"p3-svg-wrap",children:n.jsxs("svg",{className:"p3-svg",viewBox:`0 0 ${i} ${S}`,role:t.isSmooth?"group":"img","aria-label":t.isSmooth?"拡大次数 n = 1 から 8 の正規化誤差とハッセ境界 [−2, +2]":`特異曲線（Δ ≡ 0 mod ${t.p}）のためハッセ境界と楕円曲線のゼータは適用外`,children:[n.jsx("text",{x:u,y:21,fontSize:11,fontWeight:600,fill:"var(--text-sub)",className:"p3-svg-math",children:"正規化誤差 (Nₙ − (pⁿ + 1)) / √(pⁿ)"}),n.jsx("rect",{x:u,y:v,width:c,height:d,fill:"var(--bg-sub)"}),[-2,-1,0,1,2].map(e=>{const $=g(e);return n.jsxs("g",{children:[n.jsx("line",{x1:u,y1:$,x2:u+c,y2:$,stroke:e===0?"var(--p3-axis)":"var(--p3-grid)",strokeWidth:e===0?1.3:1}),n.jsx("text",{x:u-8,y:$+3.6,textAnchor:"end",fontSize:10.5,fill:"var(--text-sub)",className:"p3-mono",children:e>0?`+${e}`:e<0?`−${-e}`:"0"})]},`hy-${e}`)}),Array.from({length:D},(e,$)=>$+1).map(e=>{const $=q(e),s=t.isSmooth&&e===m;return n.jsxs("g",{children:[n.jsx("line",{x1:$,y1:w,x2:$,y2:a,stroke:s?"var(--p3-amber)":"var(--p3-grid)",strokeWidth:s?1.4:.9,strokeDasharray:s?"3 3":void 0}),n.jsx("line",{x1:$,y1:v+d,x2:$,y2:v+d+4,stroke:s?"var(--p3-amber)":"var(--border)",strokeWidth:s?1.4:1}),n.jsx("text",{x:$,y:v+d+19,textAnchor:"middle",fontSize:10.8,fontWeight:s?700:400,fill:s?"var(--p3-amber)":"var(--text-sub)",className:"p3-mono",children:e})]},`hx-${e}`)}),t.isSmooth?n.jsxs(n.Fragment,{children:[n.jsx("rect",{x:u,y:w,width:c,height:a-w,fill:"var(--p3-secondary-soft)",opacity:.48}),n.jsx("line",{x1:u,y1:w,x2:u+c,y2:w,stroke:"var(--p3-secondary)",strokeWidth:1.6,strokeDasharray:"6 3"}),n.jsx("line",{x1:u,y1:a,x2:u+c,y2:a,stroke:"var(--p3-secondary)",strokeWidth:1.6,strokeDasharray:"6 3"}),n.jsx("text",{x:u+c-8,y:C,textAnchor:"end",fontSize:11,fontWeight:700,fill:"var(--p3-secondary)",children:"ハッセ上界 +2"}),n.jsx("text",{x:u+c-8,y:_,textAnchor:"end",fontSize:11,fontWeight:700,fill:"var(--p3-secondary)",children:"ハッセ下界 −2"}),n.jsx("polyline",{points:W,fill:"none",stroke:"var(--p3-muted)",strokeWidth:1.3,strokeDasharray:"3 3",opacity:.75}),t.extensions.map(e=>{const $=q(e.n),s=g(e.normErr),f=e.n===m,b=e.origin==="direct-1"?"var(--p3-primary)":e.origin==="direct-2"?"var(--p3-secondary)":"var(--p3-violet)";return n.jsxs("g",{ref:P=>{o.current[e.n]=P},className:"ec-svg-hit",role:"button",tabIndex:f?0:-1,"aria-label":`拡大次数 n=${e.n}、正規化誤差 ${H(e.normErr,3)}、N${J(e.n)}=${R(e.nRecurrence)}`,"aria-pressed":f,onClick:()=>y(e.n),onKeyDown:P=>T(P,e.n),children:[n.jsx("rect",{x:$-c/(D*2),y:v,width:c/D,height:d,fill:"transparent"}),n.jsx("line",{x1:$,y1:N,x2:$,y2:s,stroke:f?"var(--p3-amber)":b,strokeWidth:f?3:2,opacity:f?.95:.72}),f?n.jsx("circle",{cx:$,cy:s,r:10,fill:"none",stroke:"var(--p3-amber)",strokeWidth:2}):null,e.origin==="direct-1"?n.jsx("circle",{cx:$,cy:s,r:6,fill:b,stroke:"var(--bg-main)",strokeWidth:1.6}):e.origin==="direct-2"?n.jsx("polygon",{points:`${$},${s-7} ${$+7},${s} ${$},${s+7} ${$-7},${s}`,fill:b,stroke:"var(--bg-main)",strokeWidth:1.6}):n.jsx("circle",{cx:$,cy:s,r:5.4,fill:"var(--bg-main)",stroke:b,strokeWidth:2.2}),n.jsx("circle",{className:"ec-svg-focus-ring",cx:$,cy:s,r:13,fill:"none",stroke:"var(--accent)",strokeWidth:2})]},`ext-${e.n}`)})]}):n.jsxs("g",{children:[n.jsx("rect",{x:u+16,y:v+d/2-52,width:c-32,height:104,rx:8,fill:"var(--p3-badge-warn-bg)",stroke:"var(--p3-badge-warn-border)",strokeWidth:1.4}),n.jsxs("text",{x:u+c/2,y:v+d/2-20,textAnchor:"middle",fontSize:12.4,fontWeight:700,fill:"var(--p3-badge-warn-text)",children:["特異曲線（Δ ≡ 0 mod ",t.p,"）のため適用外"]}),n.jsx("text",{x:u+c/2,y:v+d/2+6,textAnchor:"middle",fontSize:10.8,fill:"var(--p3-badge-warn-text)",children:"楕円曲線ではないため、ハッセ境界・"}),n.jsx("text",{x:u+c/2,y:v+d/2+26,textAnchor:"middle",fontSize:10.8,fill:"var(--p3-badge-warn-text)",children:"ゼータ分子 P(u) および漸化式 Nₙ は無効です"})]}),n.jsx("rect",{x:u,y:v,width:c,height:d,fill:"none",stroke:"var(--border)",strokeWidth:1.1}),n.jsx("text",{x:u+c/2,y:S-6,textAnchor:"middle",fontSize:11.2,fill:"var(--text-sub)",className:"p3-svg-math",children:"拡大次数 n（クリック・矢印で選択）"})]})})}function un({p:t,t:m,rootRe:h,rootIm:o}){const z=Math.sqrt(t),c=72+h/z*38,d=o/z*38,p=66-d,x=66+d,q=m<0?-1:1,g=m===0?81:c+q*8,N=q<0?"end":"start",w=p-4,a=x+11,C=q<0?g-6.5:g,_=q<0?g:g+6.5;return n.jsxs("svg",{className:"ec-roots-svg",viewBox:"0 0 144 132",role:"img","aria-label":`複素平面上の半径 √${t} の円と逆根の共役対 (${H(h,3)}, ±${o.toFixed(3)})`,children:[n.jsx("line",{x1:18,y1:66,x2:124,y2:66,stroke:"var(--p3-axis)",strokeWidth:1}),n.jsx("line",{x1:72,y1:18,x2:72,y2:116,stroke:"var(--p3-axis)",strokeWidth:1}),n.jsx("text",{x:127,y:66+3.5,textAnchor:"start",fontSize:9.5,fill:"var(--text-sub)",className:"p3-svg-math-it",children:"Re"}),n.jsx("text",{x:72,y:12,textAnchor:"middle",fontSize:9.5,fill:"var(--text-sub)",className:"p3-svg-math-it",children:"Im"}),n.jsx("circle",{cx:72,cy:66,r:38,fill:"var(--p3-secondary-soft)",fillOpacity:.34,stroke:"var(--p3-secondary)",strokeWidth:1.4,strokeDasharray:"3 2"}),n.jsx("line",{x1:72,y1:66,x2:c,y2:p,stroke:"var(--p3-secondary)",strokeWidth:.95,opacity:.5}),n.jsx("line",{x1:c,y1:p,x2:c,y2:x,stroke:"var(--p3-primary)",strokeWidth:1,strokeDasharray:"2 2",opacity:.68}),n.jsx("line",{x1:c,y1:63,x2:c,y2:69,stroke:"var(--p3-primary)",strokeWidth:1.2}),n.jsx("circle",{cx:72,cy:66,r:1.8,fill:"var(--p3-axis)"}),n.jsx("circle",{cx:c,cy:p,r:3.8,fill:"var(--p3-primary)",stroke:"var(--bg-main)",strokeWidth:1.2}),n.jsx("circle",{cx:c,cy:x,r:3.8,fill:"var(--p3-primary)",stroke:"var(--bg-main)",strokeWidth:1.2}),n.jsx("text",{x:g,y:w,textAnchor:N,fontSize:10.5,fontWeight:700,fill:"var(--p3-primary)",className:"p3-svg-math-it",children:"α"}),n.jsxs("g",{children:[n.jsx("text",{x:g,y:a,textAnchor:N,fontSize:10.5,fontWeight:700,fill:"var(--p3-primary)",className:"p3-svg-math-it",children:"α"}),n.jsx("line",{x1:C,y1:a-8.2,x2:_,y2:a-8.2,stroke:"var(--p3-primary)",strokeWidth:1})]})]})}function pn(){const t=Z.useId(),m=Z.useId(),h=Z.useId(),o=Z.useRef({}),[i,S]=Z.useState(G),[u,k]=Z.useState(Y),[v,z]=Z.useState(Q),[c,d]=Z.useState(U),[p,x]=Z.useState(K),q=F(Math.trunc(u),0,i-1),g=F(Math.trunc(v),0,i-1),N=F(Math.trunc(c),0,i-1),w=F(Math.trunc(p),1,D),a=Z.useMemo(()=>on(i,q,g),[i,q,g]),C=a.slices[N]??a.slices[0],_=a.isSmooth?a.extensions[w-1]??a.extensions[0]:null,y=a.isSmooth?a.extensions[1]:null,T=l=>{S(l),k(j=>F(Math.trunc(j),0,l-1)),z(j=>F(Math.trunc(j),0,l-1)),d(j=>F(Math.trunc(j),0,l-1))},W=()=>{S(G),k(Y),z(Q),d(U),x(K)},e=l=>{var E;if(!a.isSmooth)return;const j=F(l,1,D);x(j),(E=o.current[j])==null||E.focus()},$=(l,j)=>{a.isSmooth&&(l.key==="ArrowDown"||l.key==="ArrowRight"?(l.preventDefault(),e(j===D?1:j+1)):l.key==="ArrowUp"||l.key==="ArrowLeft"?(l.preventDefault(),e(j===1?D:j-1)):l.key==="Home"?(l.preventDefault(),e(1)):l.key==="End"&&(l.preventDefault(),e(D)))},s=V(q,g,!0),f=a.t!==null?Math.max(0,4*i-a.t*a.t):0,b=a.t===null?"":a.t===0?`\\pm i\\sqrt{${i}}`:`\\frac{${a.t} \\pm i\\sqrt{${f}}}{2}`,P=[{id:"pt",kind:"dot",color:"primary",label:"アフィン有理点 (x, y)"},{id:"sel",kind:"dot",color:"amber",label:`選択 x = ${N} 上の解`},{id:"inf",kind:"dot",color:"violet",label:"無限遠点 O（◆ 別枠 +1）"},...a.isSmooth?[]:[{id:"sing",kind:"ring",color:"warn",label:"特異点 (x, 0)（f=f′=0）"}]],A=[{id:"band",kind:"band",color:"secondary",label:"ハッセ帯 [−2, +2]"},{id:"d1",kind:"dot",color:"primary",label:"n=1 直接計数"},{id:"d2",kind:"dot",color:"secondary",label:"n=2 直接計数・照合（◆）"},{id:"rec",kind:"ring",color:"violet",label:"n≥3 漸化式由来"}],nn=C.ys.length===0?"平方非剰余 → 解 y は 0 個":C.ys.length===1?C.isSingularX?`右辺 0 かつ f′(x) ≡ 0 → 特異点 (${C.x}, 0)（解は y = 0 の1個）`:"右辺 0 → 解は y = 0 の1個":`平方剰余 → 対称対 y ∈ {${C.ys[0]}, ${C.ys[1]}}（2 個、和 = ${i}）`;return n.jsxs($n,{ariaLabel:"図38.1 有限体上の楕円曲線とハッセ境界の対話型図解",title:n.jsxs(n.Fragment,{children:["図 38.1　有限体 ",n.jsx(r,{tex:`\\mathbb{F}_{${i}}`})," 上の楕円曲線とハッセ境界"]}),subtitle:n.jsxs(n.Fragment,{children:[n.jsx(r,{tex:`E: ${s}`})," の ",n.jsx(r,{tex:`\\mathbb{F}_{${i}} \\times \\mathbb{F}_{${i}}`})," アフィン点と無限遠点"," ",n.jsx(r,{tex:"\\mathcal{O}"})," を直接数え、非特異時に拡大次数 ",n.jsx(r,{tex:"n = 1 \\dots 8"})," の正規化誤差とハッセ境界"," ",n.jsx(r,{tex:"\\pm 2p^{n/2}"})," を連動観察します。"]}),toolbar:n.jsx("div",{className:"p3-toolbar",children:n.jsxs("div",{className:"p3-toolbar-top",children:[n.jsxs("span",{className:"p3-toolbar-label",children:["曲線：",n.jsx(r,{tex:`${s} \\pmod{${i}}`}),"（",n.jsx(r,{tex:`\\Delta \\equiv ${a.discModP} \\pmod{${i}}`}),"）"]}),n.jsx("div",{className:"p3-toolbar-actions",children:a.isSmooth?n.jsx("span",{className:"p3-status-pill is-ok",children:"非特異（楕円曲線：ハッセ境界・ゼータ有効）"}):n.jsx("span",{className:"p3-status-pill is-warn",children:"特異曲線（Δ ≡ 0：ハッセ境界・ゼータ適用外）"})})]})}),disclaimer:"注意：本図で扱う素数 p ∈ {5, 7, 11, 13, 17, 19, 23}・拡大次数 n ≤ 8 の小さな計算例の確認は、定理 38.1・定理 38.2 や曲線版リーマン予想の厳密な証明の代替にはなりません。",children:[n.jsxs(X,{placement:"top",ratio:"1:1",children:[n.jsxs(O,{heading:n.jsxs(n.Fragment,{children:[n.jsx(r,{tex:`\\mathbb{F}_{${i}} \\times \\mathbb{F}_{${i}}`})," のアフィン有理点と無限遠点 ",n.jsx(r,{tex:"\\mathcal{O}"})]}),note:`N_aff = ${a.nAff}、N₁ = ${a.n1}`,legend:P,children:[n.jsx(hn,{model:a,selectedX:N,onSelectX:d}),n.jsxs("div",{className:"ec-inspect-bar","aria-live":"polite",children:[n.jsxs("span",{children:[n.jsx(r,{tex:`x = ${C.x}`})," ",n.jsx(r,{tex:`\\implies y^2 \\equiv ${C.rhs} \\pmod{${i}}`})]}),n.jsx("span",{className:"ec-inspect-detail",children:nn})]})]}),n.jsxs(O,{heading:n.jsxs(n.Fragment,{children:["拡大次数 ",n.jsx(r,{tex:"n = 1 \\dots 8"})," の正規化誤差とハッセ境界"]}),note:a.isSmooth?a.allHasseOk?"n=1〜8 で sₙ² ≤ 4pⁿ（整数判定）":"境界外あり":"特異曲線のため適用外",legend:A,children:[n.jsx(dn,{model:a,selectedN:w,onSelectN:x}),a.isSmooth&&_?n.jsxs("div",{className:"ec-inspect-bar","aria-live":"polite",children:[n.jsxs("span",{children:[n.jsx(r,{tex:`n = ${_.n}`}),"：",n.jsx(r,{tex:`N_{${_.n}}`})," ",n.jsx(r,{tex:`= ${M(_.nRecurrence)}`})]}),n.jsxs("span",{className:"ec-inspect-detail",children:["誤差 ",cn(_.errFromMain),"（正規化 ",H(_.normErr,3),"）"]})]}):n.jsxs("div",{className:"ec-inspect-bar is-warn","aria-live":"polite",children:[n.jsxs("span",{children:["適用無効（Δ ≡ 0 mod ",i,"）"]}),n.jsx("span",{className:"ec-inspect-detail",children:"非特異条件を満たさないため、楕円曲線ゼータとハッセ境界は適用しません。"})]})]})]}),n.jsxs(X,{placement:"bottom",ratio:"1:1",children:[n.jsxs("div",{className:"p3-card",children:[n.jsxs("h5",{className:"p3-card-title",children:["操作：素数 ",n.jsx(r,{tex:"p"}),"・係数 ",n.jsx(r,{tex:"a, b"}),"・座標 ",n.jsx(r,{tex:"x"}),"・拡大次数 ",n.jsx(r,{tex:"n"})]}),n.jsxs("div",{className:"p3-control-block",children:[n.jsxs("div",{className:"p3-control-label",children:[n.jsxs("span",{children:["素体 ",n.jsx(r,{tex:"\\mathbb{F}_p"})," の標数 ",n.jsx(r,{tex:"p"})]}),n.jsxs("span",{className:"p3-mono",children:["p = ",i]})]}),n.jsx("div",{className:"p3-btn-row",role:"group","aria-label":"素体の標数 p の選択",children:rn.map(l=>n.jsxs("button",{type:"button",className:`p3-chip-btn is-sm${l===i?" is-active":""}`,"aria-pressed":l===i,onClick:()=>T(l),children:["p=",l]},l))})]}),n.jsx(L,{id:t,label:n.jsxs(n.Fragment,{children:["係数 ",n.jsx(r,{tex:"a"}),"（",n.jsx(r,{tex:`0 \\le a \\le ${i-1}`}),"）"]}),valueText:`a = ${q}`,value:q,max:i-1,ariaPrefix:"係数 a",onChange:k}),n.jsx(L,{id:m,label:n.jsxs(n.Fragment,{children:["係数 ",n.jsx(r,{tex:"b"}),"（",n.jsx(r,{tex:`0 \\le b \\le ${i-1}`}),"）"]}),valueText:`b = ${g}`,value:g,max:i-1,ariaPrefix:"係数 b",onChange:z}),n.jsx(L,{id:h,label:n.jsxs(n.Fragment,{children:["注目する ",n.jsx(r,{tex:"x \\in \\mathbb{F}_p"}),"（左図の縦列）"]}),valueText:`x = ${N} → f(x) ≡ ${C.rhs}`,value:N,max:i-1,ariaPrefix:"座標 x",onChange:d}),n.jsxs("div",{className:"p3-control-block",children:[n.jsxs("div",{className:"p3-control-label",children:[n.jsxs("span",{children:["拡大次数 ",n.jsx(r,{tex:"n"}),"（右図・詳細読取）"]}),n.jsx("span",{className:"p3-mono",children:a.isSmooth?`n = ${w}`:"特異時は無効"})]}),n.jsx("div",{className:"p3-btn-row",role:"group","aria-label":"拡大次数 n の選択",children:Array.from({length:D},(l,j)=>j+1).map(l=>{const j=a.isSmooth&&l===w;return n.jsxs("button",{type:"button",className:`p3-chip-btn is-sm ec-n-btn${j?" is-active":""}`,"aria-pressed":j,disabled:!a.isSmooth,onClick:()=>x(l),children:["n=",l]},l)})})]}),n.jsxs("div",{className:"p3-control-block",children:[n.jsxs("div",{className:"p3-btn-row",children:[n.jsx("button",{type:"button",className:"p3-chip-btn is-reset",onClick:W,children:"既定へ戻す（p=5, a=b=1）"}),n.jsx("button",{type:"button",className:"p3-chip-btn is-sm",onClick:()=>{k(0),z(0),d(0)},children:"特異例を確認（a=0, b=0）"}),n.jsx("button",{type:"button",className:"p3-chip-btn is-sm",onClick:()=>{S(7),k(6),z(0),d(0),x(2)},children:"問題38.1（p=7, a=6, b=0）"})]}),n.jsx("p",{className:"p3-help-note",children:"左図の縦列・右図の各点・右表の行はクリックとキーボード矢印で操作できます。"})]})]}),n.jsxs("div",{className:"p3-card",children:[n.jsxs("div",{className:"p3-subhead",children:[n.jsx("span",{children:"判別式・有理点数・ゼータ読取"}),n.jsx("span",{className:`p3-kind-tag ${a.isSmooth?"is-exact":"is-warn"}`,children:a.isSmooth?"非特異（Δ ≢ 0）":"特異（Δ ≡ 0）"})]}),n.jsxs("dl",{className:"p3-readout-list",children:[n.jsxs("div",{className:"p3-readout-row",children:[n.jsxs("dt",{className:"p3-readout-key",children:["判別式 ",n.jsx(r,{tex:"\\Delta = -16(4a^3 + 27b^2)"})]}),n.jsxs("dd",{className:`p3-readout-val ${a.isSmooth?"is-secondary":"is-warn"}`,children:[n.jsx(r,{tex:"\\Delta"})," ",n.jsx(r,{tex:`\\equiv ${a.discModP} \\pmod{${i}}`})]}),n.jsxs("dd",{className:"p3-readout-sub",children:["整数値 ",R(BigInt(a.rawDisc))," →"," ",a.isSmooth?"非零のため非特異（楕円曲線）":`0 (mod ${i}) のため特異（特異点 ${a.singularXs.map(l=>`(${l}, 0)`).join(", ")}）`]})]}),n.jsxs("div",{className:"p3-readout-row is-highlight",children:[n.jsxs("dt",{className:"p3-readout-key",children:[n.jsx(r,{tex:"\\mathbb{F}_p"})," 直接計数（アフィン / 射影）"]}),n.jsx("dd",{className:"p3-readout-val is-primary",children:n.jsxs("span",{className:"ec-eq-group",children:[n.jsxs("span",{className:"ec-eq-item",children:[n.jsx(r,{tex:"N_{\\mathrm{aff}}"})," ",n.jsx(r,{tex:`= ${a.nAff}`})]}),n.jsxs("span",{className:"ec-eq-item",children:[n.jsx(r,{tex:"N_1"})," ",n.jsx(r,{tex:`= ${a.n1}`})]})]})}),n.jsxs("dd",{className:"p3-readout-sub",children:[n.jsx(r,{tex:"N_1"})," ",n.jsx(r,{tex:"= N_{\\mathrm{aff}} + 1"})," ",n.jsx(r,{tex:`= ${a.nAff} + 1`})," ",n.jsx(r,{tex:`= ${a.n1}`}),"（無限遠点 ",n.jsx(r,{tex:"\\mathcal{O}"})," の +1 を明示区別）"]})]}),a.isSmooth&&a.t!==null&&a.rootRe!==null&&a.rootIm!==null?n.jsxs(n.Fragment,{children:[n.jsxs("div",{className:"p3-readout-row",children:[n.jsxs("dt",{className:"p3-readout-key",children:["トレース ",n.jsx(r,{tex:"t = p + 1 - N_1"}),"・",n.jsx(r,{tex:"P(u)"})]}),n.jsxs("dd",{className:"p3-readout-val is-primary",children:[n.jsx(r,{tex:"t"})," ",n.jsx(r,{tex:`= ${a.t}`})]}),n.jsxs("dd",{className:"p3-readout-sub",children:[n.jsx(r,{tex:"P(u)"})," ",n.jsx(r,{tex:"= 1 - tu + pu^2"})," ",n.jsx(r,{tex:`= ${ln(a.t,i)}`})]})]}),n.jsxs("div",{className:"p3-readout-row",children:[n.jsxs("dt",{className:"p3-readout-key",children:["逆根 ",n.jsx(r,{tex:"\\alpha, \\bar{\\alpha}"}),"（",n.jsx(r,{tex:"P(u)=(1-\\alpha u)(1-\\bar{\\alpha}u)"}),"）"]}),n.jsxs("dd",{className:"p3-readout-val is-secondary",children:[n.jsx(r,{tex:"\\alpha,\\bar{\\alpha}"})," ",n.jsx(r,{tex:`= ${b}`})]}),n.jsxs("dd",{className:"p3-readout-sub ec-roots-box",children:[n.jsx(un,{p:i,t:a.t,rootRe:a.rootRe,rootIm:a.rootIm}),n.jsxs("div",{className:"ec-roots-meta",children:[n.jsxs("div",{children:["半径 ",n.jsx(r,{tex:`\\sqrt{${i}}`})," ",n.jsx(r,{tex:`\\approx ${Math.sqrt(i).toFixed(4)}`})," の円上（同縮尺）"]}),n.jsxs("div",{children:["共役対 ",n.jsx(r,{tex:"\\left(\\tfrac{t}{2},\\,\\pm\\tfrac{\\sqrt{4p-t^2}}{2}\\right)"}),"：",n.jsxs("span",{className:"p3-mono",children:[H(a.rootRe,3)," ± ",a.rootIm.toFixed(3),"i"]})]}),n.jsxs("div",{children:[n.jsx(r,{tex:"P(u)"})," の零点は ",n.jsx(r,{tex:"|u| = p^{-1/2}"})]})]})]})]}),y&&a.n2Direct!==null?n.jsxs("div",{className:"p3-readout-row",children:[n.jsxs("dt",{className:"p3-readout-key",children:["二次拡大体 ",n.jsx(r,{tex:"\\mathbb{F}_{p^2}"})," 直接計数と漸化式の照合"]}),n.jsxs("dd",{className:"p3-readout-val is-secondary",children:["直接 ",n.jsx(r,{tex:"N_2"})," ",n.jsx(r,{tex:`= ${a.n2Direct}`}),"（",a.n2DirectMatches?"一致":"不一致","）"]}),n.jsxs("dd",{className:"p3-readout-sub",children:[n.jsx(r,{tex:"\\mathbb{F}_{p^2}"})," ",n.jsx(r,{tex:`= \\mathbb{F}_{${i}}[w]/(w^2 - ${a.nonSquareD})`}),"（最小正非平方 ",n.jsx(r,{tex:`d = ${a.nonSquareD}`}),"）の全 ",i*i," 個の"," ",n.jsx(r,{tex:"x"})," を走査 → 漸化式"," ",n.jsx(r,{tex:"p^2 + 1 - s_2"})," ",n.jsx(r,{tex:`= ${M(y.nRecurrence)}`})," と照合済"]})]}):null,_?n.jsxs("div",{className:"p3-readout-row is-highlight",children:[n.jsxs("dt",{className:"p3-readout-key",children:["選択 ",n.jsx(r,{tex:`n = ${_.n}`})," の整数判定（",n.jsx(r,{tex:"s_n^2 \\le 4p^n"}),"）"]}),n.jsx("dd",{className:`p3-readout-val ${_.hasseOk?"is-secondary":"is-warn"}`,children:_.hasseOk?"成立（境界内）":"不成立"}),n.jsxs("dd",{className:"p3-readout-sub",children:[n.jsxs("span",{className:"ec-eq-group",children:[n.jsxs("span",{className:"ec-eq-item",children:[n.jsx(r,{tex:`p^{${_.n}} + 1`})," ",n.jsx(r,{tex:`= ${M(_.mainTerm)}`})]}),n.jsxs("span",{className:"ec-eq-item",children:[n.jsx(r,{tex:`s_{${_.n}}`})," ",n.jsx(r,{tex:`= ${M(_.sN)}`})]}),n.jsxs("span",{className:"ec-eq-item",children:[n.jsx(r,{tex:`N_{${_.n}}`})," ",n.jsx(r,{tex:`= ${M(_.nRecurrence)}`})]})]}),n.jsx("br",{}),"整数比較：",R(_.sNSq)," ≤ ",R(_.boundSq),"（4×",i,tn(_.n),"）"]})]}):null]}):null]}),a.isSmooth?null:n.jsxs("div",{className:"p3-insight-box is-amber",style:{marginTop:"8px"},children:[n.jsx("strong",{children:"特異曲線のため適用外："}),n.jsx(r,{tex:`\\Delta \\equiv 0 \\pmod{${i}}`})," のため、トレース ",n.jsx(r,{tex:"t"}),"・楕円曲線ゼータ分子"," ",n.jsx(r,{tex:"P(u)"}),"・逆根・漸化式 ",n.jsx(r,{tex:"N_n = p^n + 1 - s_n"}),"・ハッセ境界判定"," ",n.jsx(r,{tex:"s_n^2 \\le 4p^n"})," は無効化しています。"]}),a.isSmooth?n.jsxs(n.Fragment,{children:[n.jsx("div",{className:"p3-subhead",children:n.jsxs("span",{children:["拡大次数 ",n.jsx(r,{tex:"n = 1 \\dots 8"}),"（",n.jsx(r,{tex:"s_0=2, s_1=t, s_n=ts_{n-1}-ps_{n-2}"}),"）"]})}),n.jsx("div",{className:"ec-table-wrap",children:n.jsxs("table",{className:"ec-table","aria-label":"拡大次数 n = 1 から 8 の有理点数とハッセ境界判定",children:[n.jsx("thead",{children:n.jsxs("tr",{children:[n.jsx("th",{scope:"col",children:"n"}),n.jsx("th",{scope:"col",children:"由来"}),n.jsx("th",{scope:"col",children:"Nₙ"}),n.jsx("th",{scope:"col",children:"pⁿ+1"}),n.jsx("th",{scope:"col",children:"sₙ"}),n.jsx("th",{scope:"col",children:"境界"})]})}),n.jsx("tbody",{children:a.extensions.map(l=>{const j=l.n===w,E=l.origin==="direct-1"?"直接":l.origin==="direct-2"?"直接・照合":"漸化式",en=l.origin==="direct-1"?"is-direct1":l.origin==="direct-2"?"is-direct2":"";return n.jsxs("tr",{className:j?"is-selected":void 0,onClick:()=>e(l.n),children:[n.jsx("td",{children:n.jsx("button",{ref:B=>{o.current[l.n]=B},type:"button",className:"ec-row-btn",tabIndex:j?0:-1,"aria-label":`拡大次数 n = ${l.n} を選択`,"aria-pressed":j,onClick:B=>{B.stopPropagation(),e(l.n)},onKeyDown:B=>$(B,l.n),children:l.n})}),n.jsx("td",{children:n.jsx("span",{className:`ec-origin-badge ${en}`,children:E})}),n.jsx("td",{className:"p3-mono",children:R(l.nRecurrence)}),n.jsx("td",{className:"p3-mono",children:R(l.mainTerm)}),n.jsx("td",{className:"p3-mono",children:R(l.sN)}),n.jsx("td",{className:"p3-mono",children:l.hasseOk?"✓":"×"})]},l.n)})})]})})]}):null]})]})]})}const xn=`# 第<!--chnum:congruence-zeta-->38<!--/chnum-->章 合同ゼータの関数等式と曲線版リーマン予想——平方根誤差との同値性

<!--ch:closed-points-euler-product-->[第37章](./ch37-rational-points-and-congruence-euler-product.md)<!--/ch-->では、$\\mathbb{F}_5$上の楕円曲線$E\\colon y^2 = x^3 + x + 1$の有理点を手で数え、$N_1 = \\#E(\\mathbb{F}_5) = 9$に続けて、$2$次拡大体$\\mathbb{F}_{25}$を構成して$N_2 = \\#E(\\mathbb{F}_{25}) = 27$を求めた。ところが基礎体$\\mathbb{F}_5$上の楕円曲線（種数$g = 1$）であることさえ分かっていれば、実はこの$27$は、拡大体を作らずに$9$だけから予言でき、その先の$N_3, N_4, \\dots$まですべて一意に定まるのである。

なぜ一般の種数$g$でも最初の$g$項だけから、すべての拡大体$\\mathbb{F}_{q^n}$上の有理点個数$N_n$が定まるのか。そして主項$q^n + 1$からの誤差$N_n - (q^n + 1)$が平方根スケール$q^{n/2}$に収まることは、なぜゼータ関数の非自明零点が臨界線$\\operatorname{Re}(s) = \\frac{1}{2}$上に並ぶことと厳密に同値になるのか。この$2$つの問いを解くことが、第VII部「曲線で平方根誤差を作る」の目標である**ヴェイユ予想の特別な場合**（曲線版リーマン予想）の証明へとつながっていく。

対象とするのは、奇素数冪$q$の有限体$\\mathbb{F}_q$上で無平方非定数多項式$f(x)$が定める二重被覆$C\\colon y^2 = f(x)$の滑らかな射影モデル（<!--ref:curve-models-zeta#def-36-1|第{n}章 §{n}.2 定義 {n}.1-->[第36章 §36.2 定義 36.1](./ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->）である。これまでに<!--ref:curve-models-zeta#prop-36-1|第{n}章 §{n}.3 命題 {n}.1-->[第36章 §36.3 命題 36.1](./ch36-curves-and-closed-points.md#prop-36-1)<!--/ref-->で無限遠点の個数分類を確立し、前章で点個数列$\\{N_n\\}_{n=1}^\\infty$を束ねる**合同ゼータ関数**$Z(C, u) := \\exp\\bigl(\\sum_{n=1}^\\infty \\frac{N_n}{n}u^n\\bigr)$（<!--ref:closed-points-euler-product#def-37-1|第{n}章 §{n}.1 定義 {n}.1-->[第37章 §37.1 定義 37.1](./ch37-rational-points-and-congruence-euler-product.md#def-37-1)<!--/ref-->）ならびに閉点の軌道分解とオイラー積（<!--ref:closed-points-euler-product#lem-37-1|§{n}.2 補題 {n}.1-->[§37.2 補題 37.1](./ch37-rational-points-and-congruence-euler-product.md#lem-37-1)<!--/ref-->・<!--ref:closed-points-euler-product#lem-37-2|§{n}.3 補題 {n}.2-->[§37.3 補題 37.2](./ch37-rational-points-and-congruence-euler-product.md#lem-37-2)<!--/ref-->）を得た。本章の<!--ref:congruence-zeta#sec-38-1|§{n}.1-->[§38.1](#sec-38-1)<!--/ref-->では、有理性と関数等式を出発点に、分子多項式$P(u)$の次数$2g$・整数係数・逆根の対とニュートンの恒等式（<!--ref:congruence-zeta#thm-38-1|定理 {n}.1-->[定理 38.1](#thm-38-1)<!--/ref-->）を証明する。

続く<!--ref:congruence-zeta#sec-38-2|§{n}.2-->[§38.2](#sec-38-2)<!--/ref-->では$E$の$N_1 = 9$から$N_2 = 27$が再現されることを検算して複素変数$s$での極・零点を$\\zeta(s)$と対照し、<!--ref:congruence-zeta#sec-38-3|§{n}.3-->[§38.3](#sec-38-3)<!--/ref-->で曲線版リーマン予想・ハッセ＝ヴェイユ境界・$n$に依らない定数$C_0$の平方根誤差という$3$条件の同値性（<!--ref:congruence-zeta#thm-38-2|定理 {n}.2-->[定理 38.2](#thm-38-2)<!--/ref-->）を証明する。この同値性により、粗い定数の平方根評価さえ全拡大体で示せば、ヴェイユ予想の特別な場合が直ちに従う。

一般の滑らかな射影幾何学的既約曲線でも、点個数による同じゼータ表示と有理性・関数等式が揃えば同値性の論法自体は同様に働くが、本書で標数$2$を含む一般論まで証明するわけではない。次章以降（<!--ch:hasse-derivatives-->[第39章](./ch39-character-sums-and-hasse-derivatives.md)<!--/ch-->のハッセ微分・<!--ch:quadratic-twists-auxiliary-->[第40章](./ch40-quadratic-twists-and-auxiliary-polynomials.md)<!--/ch-->の補助多項式・<!--ch:stepanov-->[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->のステパノフ法）で実際の誤差評価を証明する対象に奇標数の二重被覆$y^2 = f(x)$を選ぶのは、無限遠点を別に扱えば各$x \\in \\mathbb{F}_{q^n}$上のアフィン点が$0, 1, 2$個となり、$1$からのずれを二次指標$1$個で読めるからである。この仕組みにより、リーマン＝ロッホの空間を使わずに点数の評価を$1$変数補助多項式の高い消失へ直結できる。

---

<a id="sec-38-1"></a>
## §38.1 有理性・関数等式と分子多項式

::: prereq
### 正則関数の微分法則・項別微分・係数一意性と複素対数 | <!--ref:complex-powers#def-6-2|第{n}章 §{n}.1 定義 {n}.2-->[第6章 §6.1 定義 6.2](./ch06-holomorphic-and-complex-powers.md#def-6-2)<!--/ref-->・<!--ref:complex-powers#thm-6-3|§{n}.3 定理 {n}.3-->[§6.3 定理 6.3](./ch06-holomorphic-and-complex-powers.md#thm-6-3)<!--/ref-->・<!--ref:complex-powers#thm-6-4|§{n}.4 定理 {n}.4-->[§6.4 定理 6.4](./ch06-holomorphic-and-complex-powers.md#thm-6-4)<!--/ref-->
積・合成の微分法則、べき級数展開におけるテイラー係数の一意性、および複素対数のべき級数展開。

### ローラン展開の一意性と代数学の基本定理 | <!--ref:residues#thm-9-1|第{n}章 §{n}.1 定理 {n}.1-->[第9章 §9.1 定理 9.1](./ch09-laurent-series-and-residues.md#thm-9-1)<!--/ref-->・<!--ref:argument-products#thm-10-2|第{n}章 §{n}.3 定理 {n}.2-->[第10章 §10.3 定理 10.2](./ch10-argument-principle-and-rouche.md#thm-10-2)<!--/ref-->
円環領域上のローラン係数の一意性と、複素多項式の根分解。

### リーマンの対称形関数等式と射影直線のゼータ関数 | <!--ref:functional-equation#thm-14-2|第{n}章 §{n}.2 定理 {n}.2-->[第14章 §14.2 定理 14.2](./ch14-functional-equation-and-xi.md#thm-14-2)<!--/ref-->・<!--ref:frobenius-function-field#prop-35-1|第{n}章 §{n}.3 命題 {n}.1-->[第35章 §35.3 命題 35.1](./ch35-frobenius-and-polynomial-zeta.md#prop-35-1)<!--/ref-->
$\\xi(s) = \\xi(1 - s)$の鏡像対称性と、$Z_{\\mathbb{P}^1}(u) = \\frac{1}{(1 - u)(1 - qu)}$の明示式。

### 滑らかな射影モデル・合同ゼータ関数と閉点展開の整数性 | <!--ref:curve-models-zeta#def-36-1|第{n}章 §{n}.2 定義 {n}.1-->[第36章 §36.2 定義 36.1](./ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->・<!--ref:closed-points-euler-product#def-37-1|第{n}章 §{n}.1 定義 {n}.1-->[第37章 §37.1 定義 37.1](./ch37-rational-points-and-congruence-euler-product.md#def-37-1)<!--/ref-->・<!--ref:closed-points-euler-product#lem-37-2|§{n}.3 補題 {n}.2-->[§37.3 補題 37.2](./ch37-rational-points-and-congruence-euler-product.md#lem-37-2)<!--/ref-->
$C$の滑らかな射影幾何学的既約性、$Z(C, u)$の$D(0, \\frac{1}{q})$上での正則性、$Z(C, 0) = 1$、およびべき級数係数の整数性。
:::

無限級数$\\zeta(s) = \\sum_{n=1}^\\infty n^{-s}$は複素平面へ延長されたあとも超越関数であり続け、無限個の非自明零点を抱えていた（<!--ch:zeros-->[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->）。これに対し、有限体上の曲線$C/\\mathbb{F}_q$の合同ゼータ関数$Z(C, u)$は、無限個の情報$\\{N_n\\}_{n=1}^\\infty$を束ねながら**$u$の有理関数**へと閉じる。

まず種数$g = 0$の射影直線$\\mathbb{P}^1$（すべての$n \\in \\mathbb{N}$で$N_n = q^n + 1$）で確かめよう。$\\lvert u\\rvert < \\frac{1}{q}$のとき、べき級数$-\\operatorname{Log}(1 - w) = \\sum_{n=1}^\\infty \\frac{w^n}{n}$（$\\lvert w\\rvert < 1$）を用いると、

$$
\\begin{aligned}
\\sum_{n=1}^\\infty \\frac{q^n + 1}{n} u^n
&= \\sum_{n=1}^\\infty \\frac{u^n}{n} + \\sum_{n=1}^\\infty \\frac{(qu)^n}{n} \\\\
&= -\\operatorname{Log}(1 - u) - \\operatorname{Log}(1 - qu)
\\end{aligned}
$$

となるため、指数をとれば<!--ref:frobenius-function-field#prop-35-1|第{n}章 §{n}.3 命題 {n}.1-->[第35章 §35.3 命題 35.1](./ch35-frobenius-and-polynomial-zeta.md#prop-35-1)<!--/ref-->の式

$$
Z(\\mathbb{P}^1, u) = \\frac{1}{(1 - u)(1 - qu)}
$$

が再現される。この有理式に$u \\mapsto \\frac{1}{qu}$を代入すると、

$$
\\begin{aligned}
Z\\!\\left(\\mathbb{P}^1, \\frac{1}{qu}\\right)
&= \\frac{1}{\\left(1 - \\dfrac{1}{qu}\\right)\\left(1 - \\dfrac{1}{u}\\right)} \\\\
&= \\frac{q u^2}{(qu - 1)(u - 1)} \\\\
&= q u^2 Z(\\mathbb{P}^1, u)
\\end{aligned}
$$

という対称関係が成り立つ。$u = q^{-s}$と置けば変換$u \\mapsto \\frac{1}{qu}$は$q^{-s} \\mapsto q^{s - 1}$すなわち$s \\mapsto 1 - s$の反転（<!--ref:functional-equation#thm-14-2|第{n}章 §{n}.2 定理 {n}.2-->[第14章 §14.2 定理 14.2](./ch14-functional-equation-and-xi.md#thm-14-2)<!--/ref-->）に相当する。

一般の種数$g \\ge 0$を持つ滑らかな射影幾何学的既約曲線$C/\\mathbb{F}_q$では、この有理性と関数等式がリーマン＝ロッホの定理を用いて証明される。奇素数冪$q$の有限体$\\mathbb{F}_q$上の無平方非定数多項式$f(x)$に対する二重被覆$y^2 = f(x)$の射影モデル$C$（<!--ref:curve-models-zeta#def-36-1|第{n}章 §{n}.2 定義 {n}.1-->[第36章 §36.2 定義 36.1](./ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->）は、<!--ref:curve-models-zeta#sec-36-2|第{n}章 §{n}.2-->[第36章 §36.2](./ch36-curves-and-closed-points.md#sec-36-2)<!--/ref-->の定義 36.1 直後で整理・証明したとおり、種数$g = \\lfloor(\\deg f - 1)/2\\rfloor$の滑らかな射影モデル（[\`[Poo06]\`](../references/bibliography.md#bib-poo06) §2.8.1）であり、かつ任意の拡大体上で既約（幾何学的既約）であるから、この条件を満たす。本書ではリーマン＝ロッホの定理の証明には立ち入らず、**セーレン・ハーヴェ・ハンセン**（Søren Have Hansen）の解説書 *Rational Points on Curves over Finite Fields* の Theorem 2.4（[\`[Han96]\`](../references/bibliography.md#bib-han96)）をこの曲線$C$に適用して次の**$2$つの性質**を用い、曲線版リーマン予想は仮定しない。

1. **有理性**
   種数$g \\in \\mathbb{Z}_{\\ge 0}$の有限体$\\mathbb{F}_q$上の滑らかな射影幾何学的既約曲線$C$に対して、ある多項式$P(u) \\in \\mathbb{C}[u]$が存在し、$D(0, \\frac{1}{q})$上で

   $$
   Z(C, u) = \\frac{P(u)}{(1 - u)(1 - qu)}
   $$

   が成り立つ（これにより$Z(C, u)$は$\\mathbb{C}$全体上の有理関数へ有理型接続される）。
2. **関数等式**
   有理関数としての恒等式

   $$
   Z\\!\\left(C, \\frac{1}{qu}\\right) = q^{1 - g} u^{2 - 2g} Z(C, u)
   $$

   が成り立つ。

この有理性表示と関数等式さえあれば、分子$P(u)$の次数が$2g$であること、係数がすべて整数であること、逆根が積$q$の対になること、そして$N_n$と$P(u)$の係数を結ぶニュートンの恒等式は、すべて**既習の複素解析と代数の道具から直接証明できる**<!--mn:mn-38-1-->。

::: margin mn-38-1 | リーマン＝ロッホの役割と本節の証明 | 既習の複素解析と代数の道具から直接証明できる
リーマン＝ロッホの定理から有理性と関数等式を導く部分はハンセンに譲ります。一方、分子$P(u)$の諸性質や<!--ref:congruence-zeta#sec-38-3|§{n}.3-->[§38.3](#sec-38-3)<!--/ref-->の同値性は、複素解析と代数に<!--ref:closed-points-euler-product#lem-37-2|第{n}章 §{n}.3 補題 {n}.2-->[第37章 §37.3 補題 37.2](./ch37-rational-points-and-congruence-euler-product.md#lem-37-2)<!--/ref--> (3)の非負整数性を合わせて本書で証明します。
:::

実際、<!--ch:closed-points-euler-product-->[第37章](./ch37-rational-points-and-congruence-euler-product.md)<!--/ch-->の楕円曲線$E/\\mathbb{F}_5$（$q = 5,\\ g = 1$）で得た展開$Z(E, u) = 1 + 9u + 54u^2 + \\cdots$に分母$(1 - u)(1 - 5u) = 1 - 6u + 5u^2$を掛けてみると、

$$
(1 - 6u + 5u^2)(1 + 9u + 54u^2 + \\cdots) = 1 + (9 - 6)u + (54 - 54 + 5)u^2 + \\cdots = 1 + 3u + 5u^2 + \\cdots
$$

となり、定数項$1$と$u^2$の係数$q^g = 5$が現れる。なぜ高次の項がすべて消えて次数ちょうど$2g$の整数係数多項式へ閉じるのかを、一般の曲線に対して証明しよう。

<a id="thm-38-1"></a>
> **定理 38.1（分子多項式$P(u)$の次数・整数係数・逆根の対とニュートンの恒等式）**
> <!--ref:curve-models-zeta#def-36-1|第{n}章 §{n}.2 定義 {n}.1-->[第36章 §36.2 定義 36.1](./ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->の種数$g \\in \\mathbb{Z}_{\\ge 0}$の滑らかな射影幾何学的既約曲線$C/\\mathbb{F}_q$に対し、有理性$Z(C, u) = \\frac{P(u)}{(1 - u)(1 - qu)}$および関数等式$Z\\bigl(C, \\frac{1}{qu}\\bigr) = q^{1 - g} u^{2 - 2g} Z(C, u)$（曲線版リーマン予想は仮定しない）を前提とすると、分子多項式$P(u)$および点個数$N_n$について次が成り立つ。
>
> 1. **次数・最高次係数・係数の鏡像対称性**
>    $P(u) = \\sum_{k=0}^{2g} c_k u^k$は次数ちょうど$2g$の多項式であり、定数項$c_0 = P(0) = 1$、最高次係数$c_{2g} = q^g$を満たす。さらにすべての$u \\in \\mathbb{C} \\setminus \\{0\\}$で多項式関数等式
>
>    $$
>    P(u) = q^g u^{2g} P\\!\\left(\\frac{1}{qu}\\right)
>    $$
>
>    が成り立ち、係数は対称関係
>
>    $$
>    c_{2g - k} = q^{g - k} c_k \\qquad (0 \\le k \\le 2g)
>    $$
>
>    を満たす。とくに$g = 0$のときは$P(u) = 1$に確定する。
> 2. **整数係数性**
>    すべての$0 \\le k \\le 2g$に対して$c_k \\in \\mathbb{Z}$、すなわち$P(u) \\in \\mathbb{Z}[u]$である。
> 3. **逆根分解と逆根の対**
>    $g \\ge 1$のとき、$P(u)$は$0$でない複素数$\\alpha_1, \\dots, \\alpha_{2g} \\in \\mathbb{C}^\\times$（重複を許し、$P(u)$の**逆根**という）を用いて
>
>    $$
>    P(u) = \\prod_{j=1}^{2g} (1 - \\alpha_j u)
>    $$
>
>    と因数分解され、$\\prod_{j=1}^{2g}\\alpha_j = q^g$が成り立つ（$g = 0$のときは空積$1$）。さらに$2g$個の逆根は（重複度を含めて）$\\alpha_k \\alpha_{g+k} = q$（$1 \\le k \\le g$）を満たす$g$組の対へ並べ替えることができ、$P(u) \\in \\mathbb{Z}[u]$より複素共役$\\alpha \\mapsto \\overline{\\alpha}$に関しても重複度込みで閉じている。
> 4. **点個数公式とニュートンの恒等式**
>    すべての$n \\in \\mathbb{N}$に対して
>
>    $$
>    N_n = q^n + 1 - \\sum_{j=1}^{2g} \\alpha_j^n
>    $$
>
>    が成り立つ（$g = 0$のときは空和を$0$として$N_n = q^n + 1$）。またべき和$S_n := \\sum_{j=1}^{2g} \\alpha_j^n = (q^n + 1) - N_n$とおくと、$m > 2g$に対して$c_m := 0$と規約することで、すべての$m \\in \\mathbb{N}$に対して**ニュートンの恒等式**（Newton's identities）
>
>    $$
>    S_m + \\sum_{k=1}^{m - 1} c_k S_{m - k} + m c_m = 0
>    $$
>
>    が成り立つ。

**証明.** **(1)** <!--ref:closed-points-euler-product#lem-37-2|第{n}章 §{n}.3 補題 {n}.2-->[第37章 §37.3 補題 37.2](./ch37-rational-points-and-congruence-euler-product.md#lem-37-2)<!--/ref--> (1)より$Z(C, 0) = 1$であるから、有理性表示に$u = 0$を代入して$c_0 = P(0) = (1 - 0)(1 - 0)Z(C, 0) = 1$を得る。

次に関数等式$Z\\bigl(C, \\frac{1}{qu}\\bigr) = q^{1 - g} u^{2 - 2g} Z(C, u)$に有理性表示を代入する。$u \\notin \\{0, 1, \\frac{1}{q}\\}$に対して左辺の分母は

$$
\\begin{aligned}
\\left(1 - \\frac{1}{qu}\\right)\\left(1 - \\frac{1}{u}\\right)
&= \\frac{(qu - 1)(u - 1)}{q u^2} \\\\
&= \\frac{(1 - u)(1 - qu)}{q u^2}
\\end{aligned}
$$

となるため、有理関数の等式

$$
\\frac{q u^2 P\\bigl(\\frac{1}{qu}\\bigr)}{(1 - u)(1 - qu)}
= q^{1 - g} u^{2 - 2g} \\frac{P(u)}{(1 - u)(1 - qu)}
$$

を得る。両辺に$(1 - u)(1 - qu)q^{g - 1} u^{2g - 2}$を掛ければ、$\\mathbb{C} \\setminus \\{0, 1, \\frac{1}{q}\\}$上で$P(u) = q^g u^{2g} P\\bigl(\\frac{1}{qu}\\bigr)$が成り立ち、両辺は$\\mathbb{C} \\setminus \\{0\\}$上で正則（連続）なので、すべての$u \\in \\mathbb{C} \\setminus \\{0\\}$で

$$
P(u) = q^g u^{2g} P\\!\\left(\\frac{1}{qu}\\right)
$$

が成立する。

ここで$D := \\deg P \\ge 0$とおき、$P(u) = \\sum_{k=0}^D c_k u^k$（$c_D \\ne 0,\\ c_0 = 1$）を代入すると、すべての$u \\in \\mathbb{C} \\setminus \\{0\\}$に対して

$$
\\sum_{k=0}^D c_k u^k
= \\sum_{k=0}^D c_k q^{g - k} u^{2g - k}
$$

となる。両辺の$u$のべきは有限和であり、右辺には$k = 0$の項として$c_0 q^g u^{2g} = q^g u^{2g}$（係数$q^g \\ne 0$）がただ$1$つ現れる。円環$\\mathbb{C} \\setminus \\{0\\}$上のローラン展開の一意性（<!--ref:residues#thm-9-1|第{n}章 §{n}.1 定理 {n}.1-->[第9章 §9.1 定理 9.1](./ch09-laurent-series-and-residues.md#thm-9-1)<!--/ref--> (3)、あるいは両辺に$u^D$を掛けた多項式の係数比較）により、右辺に負べき（$2g - k < 0$）が残らないことと最高次数の比較から$D = 2g$が確定する。さらに$u^{2g - k}$の係数を比較すれば、すべての$0 \\le k \\le 2g$で$c_{2g - k} = q^{g - k} c_k$、とくに$k = 0$で$c_{2g} = q^g$を得る。よって$g = 0$では$D = 0$かつ$P(0) = 1$より$P(u) = 1$である。

**(2)** <!--ref:closed-points-euler-product#lem-37-2|第{n}章 §{n}.3 補題 {n}.2-->[第37章 §37.3 補題 37.2](./ch37-rational-points-and-congruence-euler-product.md#lem-37-2)<!--/ref--> (3)より、$D(0, \\frac{1}{q})$上で$Z(C, u) = \\sum_{k=0}^\\infty Z_k u^k$（$Z_k \\in \\mathbb{Z}_{\\ge 0}$）と展開できる。したがって同じ円板$D(0, \\frac{1}{q})$上で

$$
\\begin{aligned}
\\sum_{k=0}^{2g} c_k u^k
&= (1 - u)(1 - qu)\\sum_{k=0}^\\infty Z_k u^k \\\\
&= \\bigl(1 - (q + 1)u + q u^2\\bigr)\\sum_{k=0}^\\infty Z_k u^k
\\end{aligned}
$$

が成り立つ。$Z_{-1} := 0,\\ Z_{-2} := 0$と規約して右辺を$u^k$ごとに整理し、<!--ref:complex-powers#thm-6-3|第{n}章 §{n}.3 定理 {n}.3-->[第6章 §6.3 定理 6.3](./ch06-holomorphic-and-complex-powers.md#thm-6-3)<!--/ref--> (3)のべき級数係数の一意性を適用すれば、各$0 \\le k \\le 2g$に対して

$$
c_k = Z_k - (q + 1)Z_{k - 1} + q Z_{k - 2} \\in \\mathbb{Z}
$$

となり、$P(u) \\in \\mathbb{Z}[u]$が証明される。

**(3)** $g \\ge 1$とする。相反多項式

$$
Q(T) := T^{2g} P\\!\\left(\\frac{1}{T}\\right) = T^{2g} + c_1 T^{2g - 1} + \\dots + c_{2g} \\in \\mathbb{Z}[T]
$$

は$2g$次のモニック多項式である。代数学の基本定理（<!--ref:argument-products#thm-10-2|第{n}章 §{n}.3 定理 {n}.2-->[第10章 §10.3 定理 10.2](./ch10-argument-principle-and-rouche.md#thm-10-2)<!--/ref-->の応用）と因数定理を帰納的に適用すれば、複素数$\\alpha_1, \\dots, \\alpha_{2g} \\in \\mathbb{C}$を用いて$Q(T) = \\prod_{j=1}^{2g}(T - \\alpha_j)$と因数分解できる。ここで$Q(0) = c_{2g} = q^g \\ne 0$なのでどの$\\alpha_j$も$0$ではなく、定数項の比較から$\\prod_{j=1}^{2g}(-\\alpha_j) = \\prod_{j=1}^{2g}\\alpha_j = q^g$となる（$2g$は偶数）。$T = \\frac{1}{u}$を代入して$u^{2g}$を掛ければ、$P(u) = \\prod_{j=1}^{2g}(1 - \\alpha_j u)$が得られる。

次に(1)の多項式関数等式$P(u) = q^g u^{2g} P\\bigl(\\frac{1}{qu}\\bigr)$へ$u = \\frac{1}{T}$を代入すると、すべての$T \\in \\mathbb{C} \\setminus \\{0\\}$（連続性より$T = 0$も含む$\\mathbb{C}$全体）で

$$
\\begin{aligned}
Q(T)
&= q^g P\\!\\left(\\frac{T}{q}\\right) \\\\
&= q^g \\prod_{j=1}^{2g} \\left(1 - \\frac{\\alpha_j T}{q}\\right) \\\\
&= q^g \\left(\\prod_{j=1}^{2g} \\left(-\\frac{\\alpha_j}{q}\\right)\\right) \\prod_{j=1}^{2g} \\left(T - \\frac{q}{\\alpha_j}\\right) \\\\
&= \\prod_{j=1}^{2g} \\left(T - \\frac{q}{\\alpha_j}\\right)
\\end{aligned}
$$

が成り立つ（$(-1)^{2g} = 1$と$\\prod_{j=1}^{2g}\\alpha_j = q^g$より、先頭係数は$q^g \\cdot q^g / q^{2g} = 1$となる）。一意分解より、任意の$\\alpha \\in \\mathbb{C}^\\times$の$Q(T)$における重複度は$q/\\alpha$の重複度に等しい。

ここで対合$\\alpha \\mapsto q/\\alpha$の固定点は$\\alpha^2 = q$すなわち$\\alpha = \\pm\\sqrt{q}$だけである。$\\pm\\sqrt{q}$以外の根は互いに異なる対$\\{\\alpha, q/\\alpha\\}$（積$q$）として偶数個まとまるため、残る$+\\sqrt{q}$の重複度$m_+$と$-\\sqrt{q}$の重複度$m_-$の和$m_+ + m_-$は必ず偶数である。さらに全根の積$q^g > 0$は、$\\{\\alpha, q/\\alpha\\}$対の積が$q$、$(+\\sqrt{q})^{m_+}(-\\sqrt{q})^{m_-} = (-1)^{m_-} q^{(m_+ + m_-)/2}$となることから$(-1)^{m_-} > 0$を強制し、$-\\sqrt{q}$の重複度$m_-$は偶数になる<!--mn:mn-38-2-->。

::: margin mn-38-2 | 自己双対根の重複度が偶数になる理由 | $-\\sqrt{q}$の重複度$m_-$は偶数になる
関数等式の符号がマイナスになる仮想的多項式では$+\\sqrt{q}$と$-\\sqrt{q}$が奇数個ずつ残ることがあり得ますが、今は$P(0) = 1$かつ$c_{2g} = +q^g > 0$（$\\prod_{j=1}^{2g}\\alpha_j = +q^g$）が確定しているため、積の符号から$m_-$の偶奇が偶数に決まります。
:::

したがって$m_+$も偶数であり、$+\\sqrt{q}$同士、$-\\sqrt{q}$同士もそれぞれ対に組めるため、すべての根を$\\alpha_k \\alpha_{g+k} = q$（$1 \\le k \\le g$）なる$g$組の対へ分割できる。また$Q(T) \\in \\mathbb{R}[T]$より$Q(\\overline{T}) = \\overline{Q(T)}$であるから、$\\alpha$と$\\overline{\\alpha}$の重複度も等しい。

**(4)** 正の半径$r_0 \\in (0, \\frac{1}{q})$を、すべての$1 \\le j \\le 2g$で$r_0 \\lvert\\alpha_j\\rvert < 1$となるようにとる（$g = 0$のときは$r_0 := \\frac{1}{2q}$）。$D(0, r_0)$上で<!--ref:closed-points-euler-product#def-37-1|第{n}章 §{n}.1 定義 {n}.1-->[第37章 §37.1 定義 37.1](./ch37-rational-points-and-congruence-euler-product.md#def-37-1)<!--/ref-->の$Z(C, u) = \\exp(L_C(u))$を<!--ref:complex-powers#def-6-2|第{n}章 §{n}.1 定義 {n}.2-->[第6章 §6.1 定義 6.2](./ch06-holomorphic-and-complex-powers.md#def-6-2)<!--/ref-->と<!--ref:complex-powers#thm-6-3|§{n}.3 定理 {n}.3-->[§6.3 定理 6.3](./ch06-holomorphic-and-complex-powers.md#thm-6-3)<!--/ref-->で微分すると$Z'(C, u) = L_C'(u)Z(C, u)$、したがって

$$
u \\frac{Z'(C, u)}{Z(C, u)} = u L_C'(u) = \\sum_{n=1}^\\infty N_n u^n
$$

となる。一方、同じ$D(0, r_0)$上で有理式表示$Z(C, u) = (1 - u)^{-1}(1 - qu)^{-1}\\prod_{j=1}^{2g}(1 - \\alpha_j u)$の対数微分を積の微分法則で展開すると、各因子$(1 - \\beta u)$について$\\frac{\\frac{d}{du}(1 - \\beta u)}{1 - \\beta u} = \\frac{-\\beta}{1 - \\beta u}$となるから、

$$
\\begin{aligned}
u \\frac{Z'(C, u)}{Z(C, u)}
&= \\frac{u}{1 - u} + \\frac{qu}{1 - qu} - \\sum_{j=1}^{2g} \\frac{\\alpha_j u}{1 - \\alpha_j u} \\\\
&= \\sum_{n=1}^\\infty u^n + \\sum_{n=1}^\\infty q^n u^n - \\sum_{j=1}^{2g}\\sum_{n=1}^\\infty \\alpha_j^n u^n \\\\
&= \\sum_{n=1}^\\infty \\left(q^n + 1 - \\sum_{j=1}^{2g}\\alpha_j^n\\right)u^n
\\end{aligned}
$$

を得る（有限個の絶対収束級数の和ゆえ並べ替えは自由である）。<!--ref:complex-powers#thm-6-3|第{n}章 定理 {n}.3-->[第6章 定理 6.3](./ch06-holomorphic-and-complex-powers.md#thm-6-3)<!--/ref--> (3)で$u^n$の係数を比較すれば、すべての$n \\in \\mathbb{N}$で$N_n = q^n + 1 - \\sum_{j=1}^{2g}\\alpha_j^n$が成立する。

さらに$S_n := \\sum_{j=1}^{2g}\\alpha_j^n = (q^n + 1) - N_n$とおくと、上の式のうち多項式$P(u)$だけを取り出した対数微分は$D(0, r_0)$上で

$$
\\begin{aligned}
-u \\frac{P'(u)}{P(u)}
&= \\sum_{j=1}^{2g} \\frac{\\alpha_j u}{1 - \\alpha_j u} \\\\
&= \\sum_{n=1}^\\infty S_n u^n
\\end{aligned}
$$

に等しい。両辺に$P(u) = \\sum_{k=0}^{2g} c_k u^k$（$c_0 = 1$、$k > 2g$は$c_k := 0$）を掛けて左辺を$-u P'(u) = -\\sum_{m=1}^{2g} m c_m u^m$と書けば、

$$
\\begin{aligned}
-\\sum_{m=1}^\\infty m c_m u^m
&= \\left(\\sum_{k=0}^\\infty c_k u^k\\right)\\left(\\sum_{n=1}^\\infty S_n u^n\\right) \\\\
&= \\sum_{m=1}^\\infty \\left(\\sum_{k=0}^{m - 1} c_k S_{m - k}\\right) u^m
\\end{aligned}
$$

となる（$D(0, r_0)$上の多項式と絶対収束べき級数の積）。各$m \\in \\mathbb{N}$に対して$u^m$の係数を比較して移項すれば、$c_0 = 1$ゆえ$S_m + \\sum_{k=1}^{m - 1} c_k S_{m - k} + m c_m = 0$がすべての$m \\in \\mathbb{N}$で得られる。$\\blacksquare$

---

<a id="sec-38-2"></a>
## §38.2 ニュートンの恒等式で有理点を数える

::: prereq
### 複素指数関数の周期性と複素対数・複素べき | <!--ref:complex-powers#def-6-3|第{n}章 §{n}.3 定義 {n}.3-->[第6章 §6.3 定義 6.3](./ch06-holomorphic-and-complex-powers.md#def-6-3)<!--/ref-->・<!--ref:complex-powers#prop-6-2|命題 {n}.2-->[命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->・<!--ref:complex-powers#def-6-4|§{n}.4 定義 {n}.4-->[§6.4 定義 6.4](./ch06-holomorphic-and-complex-powers.md#def-6-4)<!--/ref-->・<!--ref:complex-powers#prop-6-3|命題 {n}.3-->[命題 6.3](./ch06-holomorphic-and-complex-powers.md#prop-6-3)<!--/ref-->
$\\exp$の周期$2\\pi i$、偏角の主値$\\operatorname{Arg} z$、および$q^{-s} = \\exp(-s\\log q)$の微分と絶対値。

### 完備化ゼータの極・明示公式とリーマン予想の誤差同値 | <!--ref:functional-equation#thm-14-2|第{n}章 §{n}.2 定理 {n}.2-->[第14章 §14.2 定理 14.2](./ch14-functional-equation-and-xi.md#thm-14-2)<!--/ref-->・<!--ref:zeros#def-17-3|第{n}章 §{n}.5 定義 {n}.3-->[第17章 §17.5 定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->・<!--ref:explicit-formula#thm-27-1|第{n}章 §{n}.2 定理 {n}.1-->[第27章 §27.2 定理 27.1](./ch27-explicit-formula-and-spectrum.md#thm-27-1)<!--/ref-->・<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 §{n}.1 定理 {n}.1-->[第31章 §31.1 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->
$\\pi^{-s/2}\\Gamma(s/2)\\zeta(s)$の$s = 0, 1$での単純極、$\\psi_0(x)$の対称切断明示公式、およびリーマン予想と平方根誤差の同値性。

### 既約多項式による拡大体・二重被覆の直接計数と閉点オイラー積 | <!--ref:polynomial-rings#thm-32-1|第{n}章 §{n}.4 定理 {n}.1-->[第32章 §32.4 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref-->・<!--ref:curve-models-zeta#def-36-1|第{n}章 §{n}.2 定義 {n}.1-->[第36章 §36.2 定義 36.1](./ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->・<!--ref:closed-points-euler-product#sec-37-1|第{n}章 §{n}.1-->[第37章 §37.1](./ch37-rational-points-and-congruence-euler-product.md#sec-37-1)<!--/ref-->・<!--ref:closed-points-euler-product#lem-37-1|§{n}.2 補題 {n}.1-->[§37.2 補題 37.1](./ch37-rational-points-and-congruence-euler-product.md#lem-37-1)<!--/ref-->・<!--ref:closed-points-euler-product#lem-37-2|§{n}.3 補題 {n}.2-->[§37.3 補題 37.2](./ch37-rational-points-and-congruence-euler-product.md#lem-37-2)<!--/ref-->
$2$次既約多項式による$\\mathbb{F}_{q^2}$の構成、$\\mathbb{F}_5, \\mathbb{F}_{25}$上の楕円曲線$y^2 = x^3 + x + 1$の直接計数$N_1 = 9, N_2 = 27$、フロベニウス軌道数$B_d$と閉点オイラー積および係数の非負整数性。

### 分子多項式$P(u)$の対称性・逆根とニュートンの恒等式 | <!--ref:congruence-zeta#thm-38-1|§{n}.1 定理 {n}.1-->[§38.1 定理 38.1](#thm-38-1)<!--/ref-->
$P(u)$の次数$2g$・係数対称性・逆根分解$P(u) = \\prod_{j=1}^{2g}(1 - \\alpha_j u)$と点個数公式・ニュートンの恒等式。
:::

ここで<!--ref:congruence-zeta#thm-38-1|定理 {n}.1-->[定理 38.1](#thm-38-1)<!--/ref-->の帰結を、<!--ref:closed-points-euler-product#sec-37-1|第{n}章 §{n}.1-->[第37章 §37.1](./ch37-rational-points-and-congruence-euler-product.md#sec-37-1)<!--/ref-->で直接数えた$\\mathbb{F}_5$上の楕円曲線$E\\colon y^2 = x^3 + x + 1$（$q = 5,\\ g = 1$）で確かめてみよう。

<!--ref:closed-points-euler-product#sec-37-1|第{n}章 §{n}.1-->[第37章 §37.1](./ch37-rational-points-and-congruence-euler-product.md#sec-37-1)<!--/ref-->では、<!--ref:closed-points-euler-product#table-37-1|表 {n}.1-->[表 37.1](./ch37-rational-points-and-congruence-euler-product.md#table-37-1)<!--/ref-->にアフィン点（計$N_1^{\\mathrm{aff}} = 8$個）だけを掲載し、その直下で無限遠点$N_1^\\infty = 1$を足して$\\mathbb{F}_5$上の点数$N_1 = 9$を得た。まずこの最初の体$\\mathbb{F}_5$上の$N_1 = 9$だけを使おう。定理 38.1 (1), (4)によれば、$g = 1$のとき分子多項式は$2$次式$P(u) = 1 + c_1 u + 5u^2$の形に限られ、$S_1 = (5 + 1) - N_1 = 6 - 9 = -3$および$m = 1$のニュートンの恒等式$S_1 + c_1 = 0$から$c_1 = 3$が定まる。よって

$$
\\begin{aligned}
P(u) &= 1 + 3u + 5u^2, \\\\
Z(E, u) &= \\frac{1 + 3u + 5u^2}{(1 - u)(1 - 5u)}
\\end{aligned}
$$

となる。

この$P(u)$から$N_2$を再計算してみよう。ニュートンの恒等式を$m = 2$（$S_2 + c_1 S_1 + 2 c_2 = 0$）で用いると、

$$
\\begin{aligned}
S_2 &= -c_1 S_1 - 2 c_2 = -3(-3) - 2(5) = -1, \\\\
N_2 &= (5^2 + 1) - S_2 = 26 - (-1) = 27
\\end{aligned}
$$

となり、逆根の和で見れば$\\alpha_1 + \\alpha_2 = -3$かつ$\\alpha_1\\alpha_2 = 5$から$\\alpha_1^2 + \\alpha_2^2 = (-3)^2 - 2\\cdot 5 = -1$であり、<!--ref:closed-points-euler-product#sec-37-1|第{n}章 §{n}.1-->[第37章 §37.1](./ch37-rational-points-and-congruence-euler-product.md#sec-37-1)<!--/ref-->で$\\mathbb{F}_{25} = \\mathbb{F}_5(\\theta)$の$25$個の元をノルムで数え上げて得た直接計数の結果$N_2 = 27$と一致する<!--mn:mn-38-3-->。さらに$m = 3$では$c_3 = 0$だから$S_3 + 3 S_2 + 5 S_1 = 0$となり、$S_3 = -3(-1) - 5(-3) = 18$から$\\mathbb{F}_{125}$上の全点の列挙をせずに$N_3 = (5^3 + 1) - 18 = 108$も得られる。

::: margin mn-38-3 | 最初の$g$項による点個数列の決定 | 直接計数の結果$N_2 = 27$と一致する
種数$g = 1$の楕円曲線では、未知数が$c_1$の$1$個しかないため、$\\mathbb{F}_q$上の点数$N_1$を$1$回調べるだけで$P(u)$が定まり、すべての$n \\ge 2$の点個数$N_n$まで決定されます。一般の種数$g$でも、$N_1, \\dots, N_g$という最初の$g$個を数えれば$c_1, \\dots, c_g$が決まり、残りの係数$c_{g+1}, \\dots, c_{2g}$は対称性$c_{2g-k} = q^{g-k}c_k$から決まるため、無限列$\\{N_n\\}_{n=1}^\\infty$全体が最初の$g$項だけで一意に定まります（<!--ex:congruence-zeta#exr-38-2|問題 {n}.2-->[問題 38.2](../exercises/ex38.md#exr-38-2)<!--/ex-->）。
:::

一般に種数$g = 1$の楕円曲線では$c_2 = q$かつ$c_m = 0$（$m \\ge 3$）であるから、トレース$t := -c_1 = (q + 1) - N_1 = \\alpha_1 + \\alpha_2$および$S_0 := 2$とおくと、$m = 2$の式$S_2 = t S_1 - 2q = t S_1 - q S_0$と$m \\ge 3$の式$S_m = t S_{m - 1} - q S_{m - 2}$が直前の$2$項から次の項を定める$1$本の漸化式

$$
\\begin{aligned}
S_0 &= 2, \\\\
S_1 &= t = (q + 1) - N_1, \\\\
S_n &= t S_{n - 1} - q S_{n - 2} \\qquad (n \\ge 2)
\\end{aligned}
$$

にまとまり、整数演算だけで$N_n = q^n + 1 - S_n$を次々に計算できる。たとえば上の$E/\\mathbb{F}_5$（$t = -3$）では$S_4 = (-3)\\cdot 18 - 5\\cdot(-1) = -49$から$N_4 = 5^4 + 1 - (-49) = 675$が即座に求まる（別の楕円曲線での検算は<!--ex:congruence-zeta#exr-38-4|問題 {n}.4-->[問題 38.4](../exercises/ex38.md#exr-38-4)<!--/ex-->）。

さらに、この楕円曲線$E$の相反多項式$Q(T) = T^2 + 3T + 5$に対し、$2$次方程式$Q(T) = 0$の根（$P(u)$の逆根）を解の公式で求めると、

$$
\\begin{aligned}
\\alpha_{1, 2}
&= \\frac{-3 \\pm \\sqrt{9 - 20}}{2} \\\\
&= \\frac{-3 \\pm i\\sqrt{11}}{2}
\\end{aligned}
$$

となり、その絶対値は

$$
\\begin{aligned}
\\lvert\\alpha_1\\rvert = \\lvert\\alpha_2\\rvert
&= \\sqrt{\\frac{(-3)^2 + 11}{4}} \\\\
&= \\sqrt{\\frac{20}{4}} \\\\
&= \\sqrt{5} = \\sqrt{q}
\\end{aligned}
$$

となる。なぜこの絶対値$\\lvert\\alpha_j\\rvert = \\sqrt{q}$が、曲線版リーマン予想の表現になるのかを複素変数$s$の平面に移して確かめよう。

上で確認した等式$\\lvert\\alpha_j\\rvert = \\sqrt{q}$は、幾何学の世界に現れたもう一つのリーマン予想に対応する。その意味は、変数$u$を複素変数$s = \\sigma + it \\in \\mathbb{C}$へ$u = q^{-s} := e^{-s\\log q}$で移し、

$$
\\zeta_C(s) := Z(C, q^{-s}) = \\frac{P(q^{-s})}{(1 - q^{-s})(1 - q^{1 - s})}
$$

と書き直すことで見えてくる。

まず分母$(1 - q^{-s})(1 - q^{1 - s})$が零になる点（$\\zeta_C(s)$の極の候補）は、$q^s = 1$または$q^{1 - s} = 1$の解である。$\\operatorname{Re}(s) = 0$や$\\operatorname{Re}(s) = 1$はその必要条件に過ぎず、分母の零点は$q^{-s}$の周期$\\frac{2\\pi i}{\\log q}$によって

$$
s = \\frac{2\\pi i k}{\\log q} \\quad \\text{または} \\quad s = 1 + \\frac{2\\pi i k}{\\log q} \\qquad (k \\in \\mathbb{Z})
$$

と並ぶ。そしてこれらの点が分子$P(q^{-s})$と相殺せず**実際に$\\zeta_C(s)$の極になる**こと（すなわち$P(1) \\ne 0$かつ$P(1/q) \\ne 0$）は、曲線版リーマン予想を使わずに次のように無条件で証明できる。

ここで$P(1) \\ne 0$かつ$P(1/q) \\ne 0$を確かめよう。もし$P(1) = 0$または$P(1/q) = 0$であったとすると、<!--ref:congruence-zeta#thm-38-1|§{n}.1 定理 {n}.1-->[§38.1 定理 38.1](#thm-38-1)<!--/ref--> (1)の多項式関数等式$P(1) = q^g P(1/q)$により$P(1) = P(1/q) = 0$と両方が零になる。$q \\ge 3$ゆえ$1 \\ne \\frac{1}{q}$であるから、$P(u)$は$(1 - u)(1 - qu)$で割り切れ、$Z(C, u) = \\frac{P(u)}{(1 - u)(1 - qu)}$は**多項式**になる。

なお$f$の$x = 0$での値を考えると、<!--ref:closed-points-euler-product#lem-37-1|第{n}章 §{n}.2 補題 {n}.1-->[第37章 §37.2 補題 37.1](./ch37-rational-points-and-congruence-euler-product.md#lem-37-1)<!--/ref-->の軌道分解において$C(\\mathbb{F}_{q^2})$内に最小周期$d_0 \\in \\{1, 2\\}$の軌道が存在する。実際、定数項$f(0) \\in \\mathbb{F}_q$に対し、$f(0) = 0$または$f(0) \\in (\\mathbb{F}_q^\\times)^2$ならば$C^{\\mathrm{aff}}(\\mathbb{F}_q)$に点（周期$d_0 = 1$の軌道、$B_1 \\ge 1$）が存在する。一方、$f(0) \\in \\mathbb{F}_q^\\times \\setminus (\\mathbb{F}_q^\\times)^2$（非零非平方元）のときは$Y^2 - f(0) \\in \\mathbb{F}_q[Y]$が既約ゆえ、$2$次拡大体$\\mathbb{F}_{q^2} \\cong \\mathbb{F}_q[Y]/(Y^2 - f(0))$内で根$y_0 \\in \\mathbb{F}_{q^2} \\setminus \\mathbb{F}_q$がとれて$(0, y_0) \\in C^{\\mathrm{aff}}(\\mathbb{F}_{q^2})$が周期$d_0 = 2$の軌道（$B_2 \\ge 1$）を与える。

いずれの場合も、<!--ref:closed-points-euler-product#lem-37-2|第{n}章 §{n}.3 補題 {n}.2-->[第37章 §37.3 補題 37.2](./ch37-rational-points-and-congruence-euler-product.md#lem-37-2)<!--/ref--> (2)の閉点オイラー積の中に$d_0 \\in \\{1, 2\\}$の因子$(1 - u^{d_0})^{-1} = \\sum_{m=0}^\\infty u^{m d_0}$が含まれる。同補題 (3)の有限積$\\Pi_M(u) = (1 - u^{d_0})^{-1}\\widetilde{\\Pi}_M(u)$では残りの積$\\widetilde{\\Pi}_M(u)$の係数が定数項$1$を含めすべて非負であるから、任意の$m \\in \\mathbb{N}$に対し$M := m d_0$をとれば$Z_{m d_0} \\ge 1 > 0$が従う。任意に高い次数で正の係数が現れるため$Z(C, u)$は多項式ではあり得ず、矛盾が生じる。

ゆえに$P(1) \\ne 0$かつ$P(1/q) \\ne 0$が確定する。さらに$1 \\ne \\frac{1}{q}$ゆえ分母の$2$因子$1 - q^{-s}$と$1 - q^{1 - s}$は同時に零にならず、かつ$\\frac{d}{ds}(q^{-s}) = -(\\log q)q^{-s} \\ne 0$から各因子の零点は$1$位であるため、$s = \\frac{2\\pi i k}{\\log q}$および$s = 1 + \\frac{2\\pi i k}{\\log q}$（$k \\in \\mathbb{Z}$）はすべて$\\zeta_C(s)$の$1$位の極である。これは数論側において、$\\zeta(s)$自身が$s = 0$で正則（$\\zeta(0) = -\\frac{1}{2}$）である一方、無限素点因子を掛けた$\\pi^{-s/2}\\Gamma(s/2)\\zeta(s)$が$s = 0, 1$に単純極を持つこと（<!--ref:functional-equation#thm-14-2|第{n}章 §{n}.2 定理 {n}.2-->[第14章 §14.2 定理 14.2](./ch14-functional-equation-and-xi.md#thm-14-2)<!--/ref-->）に対応する（対称形関数等式の確認は<!--ex:congruence-zeta#exr-38-3|問題 {n}.3-->[問題 38.3](../exercises/ex38.md#exr-38-3)<!--/ex-->）。

次に分子$P(q^{-s}) = \\prod_{j=1}^{2g}(1 - \\alpha_j q^{-s})$の零点を見よう。$P(u)$の逆根$\\alpha_1, \\dots, \\alpha_{2g} \\in \\mathbb{C}^\\times$は重複度込みで$2g$個ある。ある複素数$s_0$で$1 - \\alpha_j q^{-s_0} = 0$すなわち$q^{s_0} = \\alpha_j$となるとき、その解は複素対数によって

$$
s_0 = \\frac{\\log\\lvert\\alpha_j\\rvert}{\\log q} + i\\,\\frac{\\operatorname{Arg}\\alpha_j + 2\\pi k}{\\log q} \\qquad (k \\in \\mathbb{Z})
$$

と与えられ（$g \\ge 1$ならば$s$平面上で虚軸方向に周期$\\frac{2\\pi i}{\\log q}$で無限個の零点が並ぶ）、実部は常に$\\operatorname{Re}(s_0) = \\frac{\\log\\lvert\\alpha_j\\rvert}{\\log q}$を満たす。したがって「すべての複素零点$s_0$が臨界線$\\operatorname{Re}(s_0) = \\frac{1}{2}$上に乗る」という主張は、

$$
\\operatorname{Re}(s_0) = \\frac{1}{2} \\iff \\lvert\\alpha_j\\rvert = q^{1/2} = \\sqrt{q}
$$

（$u$平面では零点$u_j = \\alpha_j^{-1}$がすべて臨界円$\\lvert u\\rvert = q^{-1/2}$上に乗ること）と同値である。リーマン予想（<!--ref:zeros#def-17-3|第{n}章 §{n}.5 定義 {n}.3-->[第17章 §17.5 定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->）、フォン・マンゴルトの明示公式（<!--ref:explicit-formula#thm-27-1|第{n}章 §{n}.2 定理 {n}.1-->[第27章 §27.2 定理 27.1](./ch27-explicit-formula-and-spectrum.md#thm-27-1)<!--/ref-->）、および条件付き誤差評価（<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 §{n}.1 定理 {n}.1-->[第31章 §31.1 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->）と並べると、両世界の対応は次のように整理できる。

<a id="table-38-1"></a>

**表 <!--chnum:congruence-zeta-->38<!--/chnum-->.1　リーマンゼータ関数と合同ゼータ関数の対照**

| 比較項目 | 数論の世界（リーマンゼータ関数$\\zeta(s)$） | 幾何の世界（合同ゼータ関数$Z(C, u),\\ u = q^{-s}$） |
| :--- | :--- | :--- |
| 基本対象と数える量 | 自然数・素数とチェビシェフ階段$\\psi_0(x)$ | 曲線$C/\\mathbb{F}_q$と有理点個数$N_n = \\#C(\\mathbb{F}_{q^n})$ |
| 極の位置 | $\\zeta(s)$は$s = 1$に単純極・$s = 0$で正則、$\\pi^{-s/2}\\Gamma(s/2)\\zeta(s)$は$s = 0, 1$に単純極 | $Z(C, u)$は$u = 1, \\frac{1}{q}$に単純極、$\\zeta_C(s)$は$s = \\frac{2\\pi i k}{\\log q},\\ 1 + \\frac{2\\pi i k}{\\log q}$（$k \\in \\mathbb{Z}$）に単純極 |
| 関数等式の対称軸 | $s \\leftrightarrow 1 - s$（臨界線$\\operatorname{Re}(s) = \\frac{1}{2}$） | $u \\leftrightarrow \\frac{1}{qu}$、すなわち$s \\leftrightarrow 1 - s$ |
| 非自明零点 | 無限個の複素零点$\\rho = \\beta + i\\gamma$ | $u$平面の零点$u_j = \\alpha_j^{-1}$（逆根$\\alpha_1, \\dots, \\alpha_{2g}$）が重複度込み$2g$個、$s$平面では$g \\ge 1$で周期的に無限個 |
| 明示公式（主項と波） | $\\psi_0(x) = x - \\lim_{T \\to \\infty}\\sum_{\\lvert\\gamma\\rvert \\le T}\\dfrac{x^\\rho}{\\rho} - \\log(2\\pi) - \\frac{1}{2}\\log(1 - x^{-2})$（$x > 1$） | $N_n = q^n + 1 - \\sum_{j=1}^{2g} \\alpha_j^n$ |
| リーマン予想の形 | すべての$\\rho$で$\\operatorname{Re}(\\rho) = \\frac{1}{2}$ | すべての$\\alpha_j$で$\\lvert\\alpha_j\\rvert = \\sqrt{q}$（$\\operatorname{Re}(s_0) = \\frac{1}{2}$） |
| RHと同値な誤差評価 | $\\psi(x) - x = O\\bigl(\\sqrt{x}\\,(\\log x)^2\\bigr)$ | $\\lvert N_n - (q^n + 1)\\rvert \\le 2g\\,q^{n/2}$（すべての$n \\in \\mathbb{N}$） |

<!--ref:congruence-zeta#table-38-1|表 {n}.1-->[表 38.1](#table-38-1)<!--/ref-->で並んだ「臨界線$\\operatorname{Re}(s_0) = \\frac{1}{2}$」と「平方根誤差$\\lvert N_n - (q^n + 1)\\rvert \\le 2g\\,q^{n/2}$」は、単なる見た目の類似ではない。続く<!--ref:congruence-zeta#sec-38-3|§{n}.3-->[§38.3](#sec-38-3)<!--/ref-->では、これらが$n$に依らない定数$C_0$の平方根誤差も含めて互いに同値な命題であることを厳密に証明する。

---

<a id="sec-38-3"></a>
## §38.3 平方根誤差と曲線版リーマン予想の同値

::: prereq
### べき級数の収束半径と開円板内の正則性 | <!--ref:complex-powers#thm-6-2|第{n}章 §{n}.3 定理 {n}.2-->[第6章 §6.3 定理 6.2](./ch06-holomorphic-and-complex-powers.md#thm-6-2)<!--/ref-->・<!--ref:complex-powers#thm-6-3|定理 {n}.3-->[定理 6.3](./ch06-holomorphic-and-complex-powers.md#thm-6-3)<!--/ref-->
コーシー＝アダマールの収束半径判定と収束開円板内部での正則性。

### 一致の定理・極での発散と対数微分の留数 | <!--ref:identity-continuation#thm-8-1|第{n}章 §{n}.1 定理 {n}.1-->[第8章 §8.1 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->・<!--ref:residues#thm-9-2|第{n}章 §{n}.2 定理 {n}.2-->[第9章 §9.2 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->・<!--ref:argument-products#lem-10-1|第{n}章 §{n}.1 補題 {n}.1-->[第10章 §10.1 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->
領域上の正則関数の一致の定理、極における$\\lvert f(z)\\rvert \\to +\\infty$、および穿孔領域の連結性と$f'/f$の留数。

### リーマン予想と素数誤差の同値性 | <!--ref:zeros#def-17-3|第{n}章 §{n}.5 定義 {n}.3-->[第17章 §17.5 定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->・<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 §{n}.1 定理 {n}.1-->[第31章 §31.1 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->
リーマン予想と$\\psi(x) - x = O\\bigl(\\sqrt{x}\\,(\\log x)^2\\bigr)$の同値性。

### 分子多項式$P(u)$の逆根対・点個数公式と臨界線の翻訳 | <!--ref:curve-models-zeta#def-36-1|第{n}章 §{n}.2 定義 {n}.1-->[第36章 §36.2 定義 36.1](./ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->・<!--ref:congruence-zeta#thm-38-1|§{n}.1 定理 {n}.1-->[§38.1 定理 38.1](#thm-38-1)<!--/ref-->・<!--ref:congruence-zeta#sec-38-2|§{n}.2-->[§38.2](#sec-38-2)<!--/ref-->
$P(u) = \\prod_{j=1}^{2g}(1 - \\alpha_j u)$、逆根の対$\\alpha_k \\alpha_{g+k} = q$、$N_n = q^n + 1 - \\sum_{j=1}^{2g}\\alpha_j^n$、および$\\operatorname{Re}(s_0) = \\frac{1}{2} \\iff \\lvert\\alpha_j\\rvert = \\sqrt{q}$。
:::

数論の世界では非自明零点が無限個あるため、明示公式では対称切断で和を定め、<!--ch:zero-free-classical-wall-->[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->で示したリーマン予想からの誤差評価では$(\\log x)^2$が付いたのに対し、曲線$C/\\mathbb{F}_q$では和が$2g$個の有限和に閉じる。したがって曲線版リーマン予想が成り立つなら、すべての$n \\in \\mathbb{N}$に対して誤差評価$\\lvert N_n - (q^n + 1)\\rvert \\le 2g\\,q^{n/2}$（楕円曲線$g = 1$では**ハッセの境界**、一般種数$g$では**ハッセ＝ヴェイユ境界**）が直ちに従う。

逆に、誤差評価から曲線版リーマン予想を導く向きも成り立つ。種数$g = 1$の楕円曲線だけは特別で、$Q(T) = T^2 + c_1 T + q$（$c_1 = N_1 - (q + 1)$）となるため、$n = 1$だけの鋭い誤差境界$\\lvert N_1 - (q + 1)\\rvert \\le 2\\sqrt{q}$が分かれば$2$次方程式$Q(T) = 0$の判別式$c_1^2 - 4q \\le 0$から直ちに$\\lvert\\alpha_{1, 2}\\rvert = \\sqrt{q}$が得られる。

しかし個別の曲線で最初の$g$個$N_1, \\dots, N_g$の**正確な値**が分かれば$P(u)$を復元できること（<!--ref:congruence-zeta#sec-38-2|§{n}.2-->[§38.2](#sec-38-2)<!--/ref-->）とは異なり、一般種数$g \\ge 2$へ進むときや、未知の曲線に対する誤差の**粗い不等式**$\\lvert N_n - (q^n + 1)\\rvert \\le C_0 q^{n/2}$（$C_0 > 2g$）しか使えないときには、基礎体$\\mathbb{F}_q$を含む有限個の$n$で粗い評価を試すだけでは一般に不十分である。有限個のべき和$S_n = \\sum_{j=1}^{2g}\\alpha_j^n$の粗い上界だけでは、逆根の一部が絶対値$\\sqrt{q}$を越えて外れていても、項どうしの打ち消し合いや定数$C_0$の余裕に隠れてしまうためである。また$n$ごとに変わる係数$C_0(n)$では、たとえば$C_0(n) = n$なら$n$乗根$C_0(n)^{1/n}$が$1$へ収束して収束半径は保たれるものの、$C_0(n)$の増大に制限がなければ、この上界だけでは誤差母関数$G(u) = \\sum_{n=1}^\\infty S_n u^n$（原点近くで$-u P'(u)/P(u)$、証明中の右辺$H(u)$に一致する）の収束半径を$q^{-1/2}$以上に保証できない。

これに対し次の定理 38.2 は、**すべての拡大次数$n \\in \\mathbb{N}$**にわたって$n$に依らない定数$C_0$で$\\lvert N_n - (q^n + 1)\\rvert \\le C_0 q^{n/2}$を示せば、重複度$m_k \\ge 1$の正値性により有理式$H(u) = -u P'(u)/P(u)$の極が相殺せず全逆根が$\\lvert\\alpha_j\\rvert \\le \\sqrt{q}$に縛られ、関数等式の対$q/\\alpha_j$と挟み合って$\\lvert\\alpha_j\\rvert = \\sqrt{q}$へ確定するという無条件の同値性を与える。実際の誤差評価そのものの証明は、<!--ref:curve-models-zeta#def-36-1|第{n}章 §{n}.2 定義 {n}.1-->[第36章 §36.2 定義 36.1](./ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->で定めた奇素数冪$q$の有限体$\\mathbb{F}_q$上の二重被覆$y^2 = f(x)$の族に対し、<!--ch:hasse-derivatives..quadratic-twists-auxiliary-->[第39章](./ch39-character-sums-and-hasse-derivatives.md)〜[第40章](./ch40-quadratic-twists-and-auxiliary-polynomials.md)<!--/ch-->の準備を経て<!--ch:stepanov-->[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->で完成させる。

<a id="thm-38-2"></a>
> **定理 38.2（点個数の平方根誤差評価と曲線版リーマン予想の同値性）**
> <!--ref:congruence-zeta#thm-38-1|§{n}.1 定理 {n}.1-->[§38.1 定理 38.1](#thm-38-1)<!--/ref-->の仮定を満たす種数$g \\in \\mathbb{Z}_{\\ge 0}$の曲線$C/\\mathbb{F}_q$に対し、次の$3$つの命題は互いに同値である。
>
> 1. **曲線版リーマン予想**
>
>    分子多項式$P(u) = \\prod_{j=1}^{2g}(1 - \\alpha_j u)$のすべての逆根$\\alpha_j$（$1 \\le j \\le 2g$）が
>
>    $$
>    \\lvert\\alpha_j\\rvert = \\sqrt{q}
>    $$
>
>    を満たす（$g = 0$のときは$P(u) = 1$に逆根が存在しないため、空虚に真である）。
> 2. **ハッセ＝ヴェイユ境界（鋭い平方根誤差評価）**
>
>    すべての$n \\in \\mathbb{N}$に対して、
>
>    $$
>    \\bigl\\lvert N_n - (q^n + 1)\\bigr\\rvert \\le 2g\\,q^{n/2}
>    $$
>
>    が成り立つ。
> 3. **定数倍の平方根誤差評価**
>
>    $n$に依存しない定数$C_0 \\ge 0$が存在して、すべての$n \\in \\mathbb{N}$に対して
>
>    $$
>    \\bigl\\lvert N_n - (q^n + 1)\\bigr\\rvert \\le C_0\\,q^{n/2}
>    $$
>
>    が成り立つ。

**証明.** まず$g = 0$の場合を片付ける。<!--ref:congruence-zeta#thm-38-1|定理 {n}.1-->[定理 38.1](#thm-38-1)<!--/ref--> (1), (4)より$g = 0$では$P(u) = 1$（逆根は$0$個）かつすべての$n \\in \\mathbb{N}$で$N_n = q^n + 1$である。ゆえに(1)は逆根集合が空集合であるため真、(2)は左辺も右辺も$0$となり真、(3)も$C_0 := 0$で真である（したがって$3$命題はすべて真で互いに同値となる）。

以下、$g \\ge 1$とする。

**(1)$\\implies$(2)**
すべての$1 \\le j \\le 2g$で$\\lvert\\alpha_j\\rvert = \\sqrt{q}$と仮定する。<!--ref:congruence-zeta#thm-38-1|定理 {n}.1-->[定理 38.1](#thm-38-1)<!--/ref--> (4)の点個数公式と三角不等式により、すべての$n \\in \\mathbb{N}$で

$$
\\begin{aligned}
\\bigl\\lvert N_n - (q^n + 1)\\bigr\\rvert
&= \\left\\lvert -\\sum_{j=1}^{2g} \\alpha_j^n\\right\\rvert \\\\
&\\le \\sum_{j=1}^{2g} \\lvert\\alpha_j\\rvert^n \\\\
&= \\sum_{j=1}^{2g} q^{n/2} \\\\
&= 2g\\,q^{n/2}
\\end{aligned}
$$

を得る。

**(2)$\\implies$(3)**
(2)を仮定すれば、$n$に依らない定数として$C_0 := 2g \\ge 0$をとることで(3)が直ちに成り立つ。

**(3)$\\implies$(1)**
定数$C_0 \\ge 0$に対して、すべての$n \\in \\mathbb{N}$で$\\lvert N_n - (q^n + 1)\\rvert \\le C_0\\,q^{n/2}$が成り立つと仮定する。証明は$3$つの段階に分かれる。

**ステップ1（誤差母関数$G(u)$の開円板$D(0, q^{-1/2})$上の正則性）**

誤差を係数に並べたべき級数

$$
G(u) := \\sum_{n=1}^\\infty \\bigl((q^n + 1) - N_n\\bigr)u^n
$$

を考える。任意の点$u \\in D(0, q^{-1/2})$（すなわち$\\lvert u\\rvert < q^{-1/2}$）に対して$\\rho := q^{1/2}\\lvert u\\rvert < 1$とおくと、仮定(3)がすべての$n \\in \\mathbb{N}$で成り立つことから

$$
\\begin{aligned}
\\bigl\\lvert\\bigl((q^n + 1) - N_n\\bigr)u^n\\bigr\\rvert
&\\le C_0\\,q^{n/2}\\lvert u\\rvert^n \\\\
&= C_0\\,\\rho^n
\\end{aligned}
$$

となり、等比級数$\\sum_{n=1}^\\infty C_0 \\rho^n$との比較から$G(u)$は$D(0, q^{-1/2})$の各点で絶対収束する。したがってコーシー＝アダマールの公式（<!--ref:complex-powers#thm-6-2|第{n}章 §{n}.3 定理 {n}.2-->[第6章 §6.3 定理 6.2](./ch06-holomorphic-and-complex-powers.md#thm-6-2)<!--/ref-->）により$G(u)$の収束半径は少なくとも$q^{-1/2}$以上であり、<!--ref:complex-powers#thm-6-3|第{n}章 定理 {n}.3-->[第6章 定理 6.3](./ch06-holomorphic-and-complex-powers.md#thm-6-3)<!--/ref-->によって$G(u)$は開円板$D(0, q^{-1/2})$全体で正則である。

**ステップ2（有理関数$H(u)$との一致と、極の相殺が起きない理由）**

一方、<!--ref:congruence-zeta#thm-38-1|定理 {n}.1-->[定理 38.1](#thm-38-1)<!--/ref--> (4)より、すべての$n \\in \\mathbb{N}$で

$$
(q^n + 1) - N_n = \\sum_{j=1}^{2g} \\alpha_j^n
$$

が成り立つ。重複する逆根をまとめるため、$\\alpha_1, \\dots, \\alpha_{2g} \\in \\mathbb{C}^\\times$の値を互いに相異なる値$\\beta_1, \\dots, \\beta_r \\in \\mathbb{C}^\\times$（$1 \\le r \\le 2g$、$i \\ne k$ならば$\\beta_i \\ne \\beta_k$）に分類し、各$\\beta_i$の重複度を$m_i \\in \\mathbb{N}$（各$m_i \\ge 1$かつ$\\sum_{i=1}^r m_i = 2g$）とおく。するとすべての$n \\in \\mathbb{N}$に対して

$$
(q^n + 1) - N_n = \\sum_{i=1}^r m_i \\beta_i^n
$$

と書ける。

半径$r_1 \\in (0, q^{-1/2})$を、すべての$1 \\le i \\le r$で$r_1 \\lvert\\beta_i\\rvert < 1$となるように選ぶ。すると開円板$D(0, r_1)$上の任意の$u$に対して幾何級数を各項ごとに総和でき、

$$
\\begin{aligned}
G(u)
&= \\sum_{n=1}^\\infty \\left(\\sum_{i=1}^r m_i \\beta_i^n\\right) u^n \\\\
&= \\sum_{i=1}^r \\frac{m_i \\beta_i u}{1 - \\beta_i u} \\\\
&=: H(u)
\\end{aligned}
$$

が成り立つ。右辺の有理関数$H(u)$は有限集合$S := \\{u_1, \\dots, u_r\\}$（各$u_i := \\beta_i^{-1} \\in \\mathbb{C}^\\times$は互いに相異なる）を除く$\\mathbb{C} \\setminus S$上で正則である。

いま任意の番号$k \\in \\{1, \\dots, r\\}$を固定し、点$u_k = \\beta_k^{-1}$の近傍における$H(u)$の振る舞いを調べよう。$i \\ne k$の各項$\\frac{m_i \\beta_i u}{1 - \\beta_i u}$では、$\\beta_i \\ne \\beta_k$ゆえ$u = u_k$で分母$1 - \\beta_i u_k = 1 - \\frac{\\beta_i}{\\beta_k} \\ne 0$となるため、この項は$u_k$の開近傍で正則であり、$u \\to u_k$で有限値へ収束する。残る$i = k$の単一項を書き直すと、$\\beta_k = u_k^{-1}$より

$$
\\begin{aligned}
\\frac{m_k \\beta_k u}{1 - \\beta_k u}
&= \\frac{m_k u}{u_k - u} \\\\
&= -\\frac{m_k u_k}{u - u_k} - m_k
\\end{aligned}
$$

となる。ここでまとめた重複度$m_k \\in \\mathbb{N}$が$m_k \\ne 0$（実際$m_k \\ge 1$）であり、かつ$u_k \\ne 0$であるから、主要部の係数$-m_k u_k$は$0$にならず、他の$i \\ne k$の項は$u_k$で正則ゆえ極の相殺は起きない（<!--ref:argument-products#lem-10-1|第{n}章 §{n}.1 補題 {n}.1-->[第10章 §10.1 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref--> (2)より$H(u) = -u\\frac{P'(u)}{P(u)}$の$u = u_k$における留数も$-m_k u_k \\ne 0$である）<!--mn:mn-38-4-->。ゆえに$u_k$は$H(u)$の$1$位の極である。

::: margin mn-38-4 | 相異なる値$\\beta_i$へ束ねる意味 | 極の相殺は起きない
一般の重み付きべき和で相異なる底$\\beta_i$ごとに係数をまとめたとき、それぞれの係数が非零でありさえすれば（正である必要はありません）極は残りますが、正負の重みを許すと同一の$\\beta$を持つ項どうしが打ち消し合って係数が$0$になり、極が消える恐れがあります。今回の和$\\sum_{j=1}^{2g}\\alpha_j^n$は全項が係数$+1$であるため、同じ値をまとめることで$m_k \\ge 1$（とくに非零）が保証され、極が消滅しません。
:::

したがって<!--ref:residues#thm-9-2|第{n}章 §{n}.2 定理 {n}.2-->[第9章 §9.2 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref--> (2)により、

$$
\\lim_{u \\to u_k} \\lvert H(u)\\rvert = +\\infty
$$

が成り立つ。

**ステップ3（上界$\\lvert\\alpha_j\\rvert \\le \\sqrt{q}$と逆根の対からの等号$\\lvert\\alpha_j\\rvert = \\sqrt{q}$）**

もしある$k \\in \\{1, \\dots, r\\}$に対して$\\lvert\\beta_k\\rvert > \\sqrt{q}$であったと仮定しよう。すると$u_k = \\beta_k^{-1}$は$0 < \\lvert u_k\\rvert < q^{-1/2}$、すなわち$u_k \\in D(0, q^{-1/2})$を満たす。

ここで穿孔開円板$\\Omega := D(0, q^{-1/2}) \\setminus S$は、<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref--> (1)より連結な領域である。$\\Omega$上で$G(u)$と$H(u)$はともに正則であり、しかも$\\Omega$の空でない開部分集合$D(0, r_1) \\setminus S$上で$G(u) = H(u)$が成り立つから、一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 §{n}.1 定理 {n}.1-->[第8章 §8.1 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）によって$\\Omega$全体で$G(u) = H(u)$が成立する。

ところが点列$\\Omega \\ni u \\to u_k \\in D(0, q^{-1/2})$に沿った極限をとると、ステップ1より$G(u)$は$u_k$の近傍で正則（とくに連続）であるため$\\lim_{u \\to u_k}\\lvert G(u)\\rvert = \\lvert G(u_k)\\rvert < +\\infty$である一方、ステップ2より$\\lim_{u \\to u_k}\\lvert H(u)\\rvert = +\\infty$となり矛盾が生じる。

したがってすべての$1 \\le i \\le r$で$\\lvert\\beta_i\\rvert \\le \\sqrt{q}$、すなわちすべての$1 \\le j \\le 2g$に対して$\\lvert\\alpha_j\\rvert \\le \\sqrt{q}$が示された。

最後に<!--ref:congruence-zeta#thm-38-1|定理 {n}.1-->[定理 38.1](#thm-38-1)<!--/ref--> (3)の逆根の対を用いる。任意の$1 \\le j \\le 2g$に対して$q/\\alpha_j$もまた$P(u)$の逆根の$1$つであるから、いま証明した上界を$q/\\alpha_j$に適用して

$$
\\left\\lvert \\frac{q}{\\alpha_j}\\right\\rvert \\le \\sqrt{q}
\\implies \\lvert\\alpha_j\\rvert \\ge \\frac{q}{\\sqrt{q}} = \\sqrt{q}
$$

を得る。上界$\\lvert\\alpha_j\\rvert \\le \\sqrt{q}$と下界$\\lvert\\alpha_j\\rvert \\ge \\sqrt{q}$を合わせれば、すべての$1 \\le j \\le 2g$に対して$\\lvert\\alpha_j\\rvert = \\sqrt{q}$が従う。$\\blacksquare$

::: tip ここを覚えておこう（後の章への伏線）：「粗い定数$C_0$」を「鋭い定数$2g$」へ圧縮する仕組み
<!--ref:congruence-zeta#thm-38-2|定理 {n}.2-->[定理 38.2](#thm-38-2)<!--/ref-->の核心は、**(3)$\\implies$(1)$\\implies$(2)**の連鎖にあります。曲線版リーマン予想の直接証明では、最初から係数$2g$の鋭い境界$\\lvert N_1 - (q + 1)\\rvert \\le 2g\\sqrt{q}$を一度で示す必要はありません。

$n$に依存しない定数$C_0$（たとえば$100 d^2$のような粗い値）で、**すべての拡大体$\\mathbb{F}_{q^n}$**に対して$\\lvert N_n - (q^n + 1)\\rvert \\le C_0\\,q^{n/2}$を示せれば、定理 38.2 によって曲線版リーマン予想と係数$2g$の鋭い境界（ハッセ＝ヴェイユ境界）まで同時に従います。この仕組みが、<!--ch:hasse-derivatives-->[第39章](./ch39-character-sums-and-hasse-derivatives.md)<!--/ch-->のハッセ微分と<!--ch:quadratic-twists-auxiliary-->[第40章](./ch40-quadratic-twists-and-auxiliary-polynomials.md)<!--/ch-->の二次指標・補助多項式を経て、<!--ch:stepanov-->[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->のステパノフ法で奇標数の二重被覆に対する証明を完成させる鍵になります。また「同一の底に束ねた係数が非零であるため母関数の極が消えない」という考え方は、第VIII部「正値性と素数の分布」の冒頭である<!--ch:landau-positivity-->[第42章](./ch42-landau-positivity-and-oscillation.md)<!--/ch-->で扱う**ランダウの正値性定理**とも通じています。
:::

これで、すべての拡大体$\\mathbb{F}_{q^n}$に共通の定数$C_0$で$\\lvert N_n - (q^n + 1)\\rvert \\le C_0 q^{n/2}$を示せば曲線版リーマン予想まで閉じる道筋が見えた。ところが標数$p$を固定したまま拡大体の位数$Q = q^n$を大きくし、重複度$m = \\lfloor\\sqrt{Q}\\rfloor$で消える補助多項式を使う本書の方法では、やがて$m$が$p$を超えるため、$p$階以上で恒等的に消える通常の形式微分では足りない。この壁を越えるため、次章（<!--ch:hasse-derivatives-->[第39章](./ch39-character-sums-and-hasse-derivatives.md)<!--/ch-->）で**ハッセ微分**を導入しよう。

最後に、具体的な楕円曲線の有理点配置、正規化誤差とハッセ境界、および逆根の共役対を対話的に確かめられる図解を置く。

<a id="fig-38-01"></a>
::: figure fig-38-01 対話型図解 38.1：有限体$\\mathbb{F}_p$上の楕円曲線とハッセ境界
$\\mathbb{F}_p$上のアフィン有理点と無限遠点$\\mathcal{O}$（$+1$点）の合計$N_1$から半径$\\sqrt{p}$の円上の逆根$\\alpha, \\bar{\\alpha}$が定まり、拡大次数$n$の正規化誤差$\\bigl(N_n - (p^n + 1)\\bigr)/\\sqrt{p^n}$がハッセ境界$[-2, +2]$に収まる様子を比較する。とくに$p = 7,\\ a = 6,\\ b = 0$の例（<!--ex:congruence-zeta#exr-38-1|問題 {n}.1-->[問題 38.1](../exercises/ex38.md#exr-38-1)<!--/ex-->）では、偶数次$n$で正規化誤差が$\\pm 2$に達する。なお$n = 1$は$\\mathbb{F}_p$での直接計数、$n = 2$は$\\mathbb{F}_{p^2}$での直接計数と漸化式との検算、$n \\ge 3$は漸化式による値であり、判別式$\\Delta \\equiv 0 \\pmod p$の特異曲線にはハッセ境界・分子多項式・漸化式は適用できない。
:::

---

<a id="sec-38-4"></a>
## §38.4 演習問題

---

<a id="col-38-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――1940年3月、ルーアンのヴェイユが妹シモーヌへ書き送った「三言語の文章」の比喩
#### 1. アルティンからシュミット、ハッセへ

**エミール・アルティン**（Emil Artin）は1921年の学位論文に始まる研究を1924年に$2$編の論文（[\`[Art1924]\`](../references/bibliography.md#bib-art1924)）として公刊し、奇素数$p$を標数とする素体$\\mathbb{F}_p$上の$2$次関数体の整数環に付随するアフィン・ゼータ関数について有理性と関数等式の一般論を定式化した。同論文でアルティンは、無限遠素点を除いたことによる自明零点を除けば非自明零点がすべて臨界線$\\operatorname{Re}(s) = \\frac{1}{2}$上に乗るかを問い、小次数の約$40$例で確認した（[\`[Roq18]\`](../references/bibliography.md#bib-roq18) §3.1 の著者公開稿 pp. 41–42 に明記されている通り、アルティンは問題を提起して数値例で確かめたが、刊行論文に常に正しいと予想した記述はない）。

続いて1930年代初頭に**フリードリヒ・カール・シュミット**（Friedrich Karl Schmidt）が、無限遠素点を含めた一般の代数関数体（滑らかな射影曲線に対応）に対して合同ゼータ関数の有理性と関数等式を整えた（[\`[Roq18]\`](../references/bibliography.md#bib-roq18)）。その後**ヘルムート・ハッセ**（Helmut Hasse）は1930年代に楕円曲線（種数$g = 1$）に対するリーマン予想（点個数評価$\\lvert N_1 - (q + 1)\\rvert \\le 2\\sqrt{q}$）を証明したが、種数$g \\ge 2$の曲線には楕円曲線のような群構造がなく、新たな理論が必要であった。

#### 2. 1940年3月26日、ルーアン獄中から妹シモーヌへの書簡（[\`[Weil1940]\`](../references/bibliography.md#bib-weil1940)）

第二次世界大戦が始まった後、**アンドレ・ヴェイユ**（André Weil）はルーアンの軍事刑務所に収監され、**1940年3月26日**付で妹の哲学者**シモーヌ・ヴェイユ**（Simone Weil）に宛てて、自らの研究と数学における類比の意義を説明する手紙を送った（[\`[Weil1940]\`](../references/bibliography.md#bib-weil1940)）。

この書簡でヴェイユ自身が用いたのは、代数的整数論、リーマン面の理論、そして有限体上の代数関数体という$3$つの領域の並行関係を「**それぞれ断片の欠けた三言語の文章**」に例える比喩であった（これを「ロゼッタ・ストーン」と呼ぶ表現は、2005年の英訳者 Martin H. Krieger による解説・注記の補足である；*Notices of the AMS* **52** (2005), pp. 334, 340）。ヴェイユは書簡の中で、$3$つの領域のあいだの翻訳を通じて互いの研究を進める構想を語る一方、三つの欄の対応には、別の欄に翻訳できない部分もあると指摘している（本書<!--ref:congruence-zeta#table-38-1|表 {n}.1-->[表 38.1](#table-38-1)<!--/ref-->で整理した$\\zeta(s)$と$Z(C, u)$の項目ごとの対照は、現代の読者向けに本書が整えた比較である）。

#### 3. ヴェイユの1949年論文とステパノフ法、整数環における非対称性

この「三言語の文章」の構想ののち、ヴェイユは任意の標数の体上で代数幾何学の基礎を築き、1948年までに一般種数$g$の曲線に対するリーマン予想を証明した（[\`[Poo17]\`](../references/bibliography.md#bib-poo17) §7.5.1）。翌1949年の論文（[\`[Weil1949]\`](../references/bibliography.md#bib-weil1949) p. 507）を開くと、曲線では既知だが高次元では未証明だとヴェイユが明記した直後に、一般次元の予想式が並んでいる。

その式に次元$1$を入れてみよう。有理式は手元の$Z(C, u) = \\frac{P(u)}{(1 - u)(1 - qu)}$（本章で次数$2g$を導いた分子が$P_1 = P$）に重なり、$P_1$の逆根の絶対値が$q^{1/2}$になるという主張が、まさに本章で同値な形に直した目標そのものだと分かる。

ここから$2$つの問いが生まれた。曲線での証明をもっと初等的にできるか。対象をもっと高い次元へ広げられるか。前者では1969年に**セルゲイ・ステパノフ**（Sergei Stepanov）が**有限素体上**の超楕円曲線に対し、多項式の重複度と次数の比較だけで点個数の平方根オーダー評価を与えた（[\`[Ste1969]\`](../references/bibliography.md#bib-ste1969)）。後者では**ピエール・ドリーニュ**（Pierre Deligne）が1974年刊行の論文で、高次元の滑らかな射影多様体のリーマン予想にあたる部分を証明した（[\`[Del74]\`](../references/bibliography.md#bib-del74) 定理 (1.6)）。次にたどるのはステパノフの方法を奇標数の一般の有限体上の二重被覆へ広げた発展形であり、<!--ch:hasse-derivatives..stepanov-->[第39章](./ch39-character-sums-and-hasse-derivatives.md)〜[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->で詳しく学ぶ。

他方、有限体上の曲線の手法をそのまま有理整数環$\\mathbb{Z}$へ持ち込むことはできない。<!--ref:frobenius-function-field#sec-35-4|第{n}章 §{n}.4-->[第35章 §35.4](./ch35-frobenius-and-polynomial-zeta.md#sec-35-4)<!--/ref-->で確認した通り、標数$p$では$(x + y)^p = x^p + y^p$となるのに対し、整数環$\\mathbb{Z}$では$(1 + 1)^p \\ne 1^p + 1^p$のように$p$乗写像が加法を保たず環準同型にならないためである。したがって、第X部〜第XV部（<!--ch:number-fields..grh-rh-completion-->[第52章](./ch52-number-fields-and-inert-primes.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->）で数体と格子から上界・下界を作る数学的な仕組みを学ぶ**レヴェント・アルポゲ**（Levent Alpöge）らの2026年の証明（原版の形式証明と概説ノートは[\`[Alp26]\`](../references/bibliography.md#bib-alp26)）は、有限体上のフロベニウスやステパノフ法を整数環へ直接置き換えたものではなく、CM体の不活性素数（inert prime、分解せず素のまま残る素数）による可除性や総定値ユニタリ群上の連鎖テータリフト（定義と構成の細部は第X部〜第XV部に譲る）という異なる仕組みに基づいている。そこに高い重複度と上界の衝突との構造的な類比を見出すのは、両者を対比する本書の視点である。
:::
`,bn=`# 第<!--chnum:congruence-zeta-->38<!--/chnum-->章 演習問題

<a id="exr-38-1"></a>
### 問題 38.1（計算｜★★☆）
$q = 7$とし、$\\mathbb{F}_7$上の楕円曲線$E\\colon y^2 = x^3 - x$を考える。

1. $f(x) = x^3 - x \\in \\mathbb{F}_7[x]$が無平方（よって種数$g = 1$）であることを確認せよ。さらに$-1 \\equiv 6 \\pmod 7$が$\\mathbb{F}_7^\\times$の非平方元であることを用いて$x$と$-x$を対にすることで$N_1^{\\mathrm{aff}} = 7$および$N_1 = 8$を求め、<!--ref:congruence-zeta#thm-38-1|第{n}章 §{n}.1 定理 {n}.1-->[第38章 §38.1 定理 38.1](../chapters/ch38-congruence-zeta-and-weil-rh.md#thm-38-1)<!--/ref-->を用いて分子多項式$P(u)$、合同ゼータ関数$Z(E, u)$、および逆根$\\alpha_1, \\alpha_2$を決定せよ。
2. (1)で求めた逆根$\\alpha_1, \\alpha_2$と<!--ref:congruence-zeta#thm-38-1|定理 {n}.1-->[定理 38.1](../chapters/ch38-congruence-zeta-and-weil-rh.md#thm-38-1)<!--/ref--> (4)を用いて、すべての$n \\in \\mathbb{N}$に対する$N_n = \\#E(\\mathbb{F}_{7^n})$の閉じた公式（および$N_1, N_2, N_3, N_4$の数値）を導け。さらにすべての偶数$n = 2k$（$k \\in \\mathbb{N}$）に対して誤差$\\bigl\\lvert N_{2k} - (7^{2k} + 1)\\bigr\\rvert$がハッセ＝ヴェイユ境界$2g \\cdot 7^{n/2} = 2 \\cdot 7^k$の等号を達成することを確かめよ。

::: details ヒント
1. $x = 0, 1, 6$は$f(x) = 0$の根で各$1$点（計$3$点）を与えます。残る$x \\in \\{2, 3, 4, 5\\}$は$(x, -x)$の$2$組$\\{2, 5\\},\\ \\{3, 4\\}$に分かれ、$f(-x) = -f(x)$と$(-1)^3 = -1$から各組のちょうど一方だけが非零の平方元になります。
2. $N_1 = 8$から$S_1 = 0$、よって$c_1 = 0,\\ P(u) = 1 + 7u^2$となり、逆根は$\\alpha_{1, 2} = \\pm i\\sqrt{7}$です。これを$\\alpha_1^n + \\alpha_2^n = (i\\sqrt{7})^n + (-i\\sqrt{7})^n$へ代入して$n$の偶奇で分けましょう。
:::

::: details 解答
1. $f(x) = x^3 - x = x(x - 1)(x + 1)$の形式導関数は$f'(x) = 3x^2 - 1$であり、$f(x)$の根$x = 0, 1, -1$を代入すると$f'(0) = -1 \\ne 0,\\ f'(\\pm 1) = 2 \\ne 0$となる（あるいは$3f(x) - x f'(x) = -2x$かつ$f'(0) = -1 \\ne 0$より$\\gcd(f, f') = 1$）。<!--ref:curve-models-zeta#lem-36-1|第{n}章 §{n}.1 補題 {n}.1-->[第36章 §36.1 補題 36.1](../chapters/ch36-curves-and-closed-points.md#lem-36-1)<!--/ref-->より$f$は無平方、$d = 3$（奇数）ゆえ種数は$g = \\lfloor(3 - 1)/2\\rfloor = 1$、<!--ref:curve-models-zeta#prop-36-1|§{n}.3 命題 {n}.1-->[§36.3 命題 36.1](../chapters/ch36-curves-and-closed-points.md#prop-36-1)<!--/ref-->より全$n \\ge 1$で$N_n^\\infty = 1$である。

   $\\mathbb{F}_7^\\times = \\{1, 2, 3, 4, 5, 6\\}$の平方元は$(\\pm 1)^2 = 1,\\ (\\pm 2)^2 = 4,\\ (\\pm 3)^2 = 2$より$\\{1, 2, 4\\}$、非平方元は$\\{3, 5, 6\\}$である。とくに$-1 \\equiv 6 \\pmod 7$は非平方元であるため、任意の$a \\in \\mathbb{F}_7^\\times$に対して$a$と$-a$のちょうど一方が平方元、他方が非平方元となる（実際、$-a = (-1)a$について$(-a)^3 = (-1)^3 a^3 = -a^3$）。

   $f(x) = x^3 - x$について$x \\in \\mathbb{F}_7$ごとに解$y$の個数を調べると次の通りである：
   - $x = 0, 1, 6$（$-1$）では$f(x) = 0$となり、それぞれ$y = 0$の$1$個ずつ、計$3$点が得られる。
   - 残る組$\\{2, -2\\} = \\{2, 5\\}$と$\\{3, -3\\} = \\{3, 4\\}$では$f(-x) = (-x)^3 - (-x) = -f(x) \\ne 0$が成り立つため、各組の$f(x)$と$f(-x)$のうちちょうど一方が平方元（$y$が$2$個）、他方が非平方元（$y$が$0$個）になる。したがって$1$組あたり$2 + 0 = 2$点、$2$組で$2 \\times 2 = 4$点が得られる（具体的に$f(2) = 6,\\ f(5) = 1,\\ f(3) = 3,\\ f(4) = 4$と確認できる）。

   よって$N_1^{\\mathrm{aff}} = 3 + 4 = 7$であり、無限遠点$N_1^\\infty = 1$を加えて**$N_1 = 8$**となる。<!--ref:congruence-zeta#thm-38-1|定理 {n}.1-->[定理 38.1](../chapters/ch38-congruence-zeta-and-weil-rh.md#thm-38-1)<!--/ref--> (1), (4)を$q = 7,\\ g = 1$に適用すると、$P(u) = 1 + c_1 u + 7u^2$であり、$S_1 = (7 + 1) - N_1 = 8 - 8 = 0$、ニュートンの恒等式$S_1 + c_1 = 0$より$c_1 = 0$となる。したがって

   $$
   \\begin{aligned}
   P(u) &= 1 + 7u^2 \\\\
   &= (1 - i\\sqrt{7}\\,u)(1 + i\\sqrt{7}\\,u), \\\\
   Z(E, u) &= \\frac{1 + 7u^2}{(1 - u)(1 - 7u)}
   \\end{aligned}
   $$

   であり、逆根は$\\alpha_1 = i\\sqrt{7},\\ \\alpha_2 = -i\\sqrt{7}$に確定する。

2. <!--ref:congruence-zeta#thm-38-1|定理 {n}.1-->[定理 38.1](../chapters/ch38-congruence-zeta-and-weil-rh.md#thm-38-1)<!--/ref--> (4)より、すべての$n \\in \\mathbb{N}$に対して

   $$
   \\begin{aligned}
   N_n
   &= 7^n + 1 - \\bigl((i\\sqrt{7})^n + (-i\\sqrt{7})^n\\bigr) \\\\
   &= 7^n + 1 - 7^{n/2}\\bigl(i^n + (-i)^n\\bigr).
   \\end{aligned}
   $$

   - $n$が奇数（$n = 2k - 1$）のとき、$(-i)^n = -i^n$ゆえ$i^n + (-i)^n = 0$となり、$N_n = 7^n + 1$。
   - $n$が偶数（$n = 2k,\\ k \\in \\mathbb{N}$）のとき、$i^{2k} = (-i)^{2k} = (-1)^k$ゆえ$i^{2k} + (-i)^{2k} = 2(-1)^k$となり、$N_{2k} = 7^{2k} + 1 - 2(-7)^k$。

   最初の$4$項を計算すると、

   $$
   \\begin{aligned}
   N_1 &= 7 + 1 = 8, \\\\
   N_2 &= 49 + 1 + 14 = 64, \\\\
   N_3 &= 343 + 1 = 344, \\\\
   N_4 &= 2401 + 1 - 98 = 2304
   \\end{aligned}
   $$

   となる。とくにすべての偶数$n = 2k$（$k \\in \\mathbb{N}$）においては、誤差の絶対値が

   $$
   \\begin{aligned}
   \\bigl\\lvert N_{2k} - (7^{2k} + 1)\\bigr\\rvert
   &= \\bigl\\lvert -2(-7)^k\\bigr\\rvert \\\\
   &= 2 \\cdot 7^k \\\\
   &= 2g \\cdot 7^{n/2}
   \\end{aligned}
   $$

   となって<!--ref:congruence-zeta#thm-38-2|第{n}章 §{n}.3 定理 {n}.2-->[第38章 §38.3 定理 38.2](../chapters/ch38-congruence-zeta-and-weil-rh.md#thm-38-2)<!--/ref--> (2)のハッセ＝ヴェイユ境界の等号を達成する。よって種数$g = 1$のこの楕円曲線の例において、すべての$n \\in \\mathbb{N}$に対する上界の係数$2g = 2$をこれ以上小さくできないことが分かる。$\\blacksquare$
:::

---

<a id="exr-38-2"></a>
### 問題 38.2（計算・証明｜★★★）
$q = 5$とし、$\\mathbb{F}_5$上の超楕円曲線$C\\colon y^2 = x^5 - x$（<!--ref:curve-models-zeta#def-36-1|第{n}章 §{n}.2 定義 {n}.1-->[第36章 §36.2 定義 36.1](../chapters/ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->）を考える。

1. $f(x) = x^5 - x \\in \\mathbb{F}_5[x]$が無平方かつ種数$g = 2$であることを確認し、$N_1 = 6$を求めよ。次に$\\mathbb{F}_{25} \\setminus \\mathbb{F}_5$の任意の元$x$に対して$\\delta := x^5 - x \\in \\mathbb{F}_{25}^\\times$が$\\delta^5 = -\\delta$（したがって$\\delta^4 = -1$）を満たすことから$\\delta^{12} = -1$を導き、直接計数によって$N_2 = 6$を証明せよ。
2. $N_1 = 6,\\ N_2 = 6$と<!--ref:congruence-zeta#thm-38-1|第{n}章 §{n}.1 定理 {n}.1-->[第38章 §38.1 定理 38.1](../chapters/ch38-congruence-zeta-and-weil-rh.md#thm-38-1)<!--/ref-->を用いて$4$次分子多項式$P(u)$を決定し、その逆根が重複度$2$ずつを持つ$\\pm\\sqrt{5}$であることを確かめよ。さらに<!--ref:closed-points-euler-product#lem-37-1|第{n}章 §{n}.2 補題 {n}.1-->[第37章 §37.2 補題 37.1](../chapters/ch37-rational-points-and-congruence-euler-product.md#lem-37-1)<!--/ref--> (2)の閉点計数公式$N_n = \\sum_{d \\mid n} d\\,B_d$を用いて$N_3, N_4$および閉点個数$B_1, B_2, B_3, B_4$を求めよ。

::: details ヒント
1. 標数$5$で$f'(x) = 5x^4 - 1 = -1$です。またすべての$x \\in \\mathbb{F}_5$で$x^5 = x$ゆえ$N_1^{\\mathrm{aff}} = 5$、無限遠点$1$個を加えて$N_1 = 6$となります。$\\mathbb{F}_{25}$上の$x \\notin \\mathbb{F}_5$では$x^{25} = x$より$(x^5 - x)^5 = x^{25} - x^5 = -(x^5 - x)$が成り立ちます。
2. $g = 2,\\ q = 5$より$P(u) = 1 + c_1 u + c_2 u^2 + 5 c_1 u^3 + 25 u^4$です。$N_1, N_2$から$S_1, S_2$を出し、ニュートンの恒等式$S_1 + c_1 = 0$と$S_2 + c_1 S_1 + 2 c_2 = 0$で$c_1, c_2$を決めます。
:::

::: details 解答
1. $f(x) = x^5 - x \\in \\mathbb{F}_5[x]$の形式導関数は$5 = 0$より$f'(x) = 5x^4 - 1 = -1$である。よって$0 \\cdot f(x) + (-1) f'(x) = 1$となり$\\gcd(f, f') = 1$、<!--ref:curve-models-zeta#lem-36-1|第{n}章 §{n}.1 補題 {n}.1-->[第36章 §36.1 補題 36.1](../chapters/ch36-curves-and-closed-points.md#lem-36-1)<!--/ref-->より$f$は無平方である。また次数は$d = 5$（奇数）なので種数は$g = \\lfloor(5 - 1)/2\\rfloor = 2$であり、<!--ref:curve-models-zeta#prop-36-1|§{n}.3 命題 {n}.1-->[§36.3 命題 36.1](../chapters/ch36-curves-and-closed-points.md#prop-36-1)<!--/ref-->より第$2$チャート$U_\\infty\\colon z^2 = w - w^5$（$w = x^{-1},\\ z = y x^{-3}$）は$w = 0$にただ$1$点$(0, 0)$を持ち、すべての$n \\ge 1$で$N_n^\\infty = 1$である。

   <!--ref:frobenius-orbits#thm-34-1|第{n}章 §{n}.2 定理 {n}.1-->[第34章 §34.2 定理 34.1](../chapters/ch34-frobenius-orbits.md#thm-34-1)<!--/ref--> (1)より、すべての$x \\in \\mathbb{F}_5$は$x^5 = x$を満たすため$f(x) = x^5 - x = 0$となり、各$x \\in \\mathbb{F}_5$に対して$y = 0$の$1$点だけが存在する。ゆえに$N_1^{\\mathrm{aff}} = 5$、$N_1 = 5 + 1 = 6$である。

   次に$x \\in \\mathbb{F}_{25}$を考える。同じ固定体特徴づけより$x \\in \\mathbb{F}_5$（$5$個）に対してはやはり$f(x) = 0$で$y = 0$の$1$点ずつ（計$5$点）を得る。一方、$x \\in \\mathbb{F}_{25} \\setminus \\mathbb{F}_5$（$20$個）に対しては$x^5 \\ne x$かつ$x^{25} = x$が成り立つから、$\\delta := f(x) = x^5 - x \\ne 0$とおくと、

   $$
   \\begin{aligned}
   \\delta^5
   &= (x^5 - x)^5 \\\\
   &= x^{25} - x^5 \\\\
   &= x - x^5 = -\\delta
   \\end{aligned}
   $$

   となる。$\\delta \\ne 0$で割れば$\\delta^4 = -1$を得るため、

   $$
   \\delta^{12} = (\\delta^4)^3 = (-1)^3 = -1 \\ne 1
   $$

   となる。巡回群$\\mathbb{F}_{25}^\\times$（位数$24$）において平方元の集合は$\\{\\eta \\in \\mathbb{F}_{25}^\\times : \\eta^{12} = 1\\}$に一致するため、どの$x \\in \\mathbb{F}_{25} \\setminus \\mathbb{F}_5$についても$y^2 = \\delta$は解を持たない。したがって$N_2^{\\mathrm{aff}} = 5$であり、無限遠点$N_2^\\infty = 1$を加えて**$N_2 = 6$**が直接証明される。

2. $q = 5,\\ g = 2$より、<!--ref:congruence-zeta#thm-38-1|定理 {n}.1-->[定理 38.1](../chapters/ch38-congruence-zeta-and-weil-rh.md#thm-38-1)<!--/ref--> (1)の係数対称性$c_{4 - k} = 5^{2 - k} c_k$から$c_0 = 1,\\ c_4 = 25,\\ c_3 = 5 c_1$となり、

   $$
   P(u) = 1 + c_1 u + c_2 u^2 + 5 c_1 u^3 + 25 u^4
   $$

   と表せる。$N_1 = 6,\\ N_2 = 6$より

   $$
   \\begin{aligned}
   S_1 &= (5 + 1) - 6 = 0, \\\\
   S_2 &= (5^2 + 1) - 6 = 20
   \\end{aligned}
   $$

   である。<!--ref:congruence-zeta#thm-38-1|定理 {n}.1-->[定理 38.1](../chapters/ch38-congruence-zeta-and-weil-rh.md#thm-38-1)<!--/ref--> (4)のニュートンの恒等式に代入すると：
   - $m = 1$：$S_1 + c_1 = 0 \\implies c_1 = 0$（したがって$c_3 = 5 c_1 = 0$）。
   - $m = 2$：$S_2 + c_1 S_1 + 2 c_2 = 0 \\implies 20 + 0 + 2 c_2 = 0 \\implies c_2 = -10$。

   よって分子多項式は

   $$
   \\begin{aligned}
   P(u)
   &= 1 - 10u^2 + 25u^4 \\\\
   &= (1 - 5u^2)^2 \\\\
   &= (1 - \\sqrt{5}\\,u)^2 (1 + \\sqrt{5}\\,u)^2
   \\end{aligned}
   $$

   と定まる。その$4$個の逆根は、$\\beta_1 = +\\sqrt{5}$が重複度$m_1 = 2$、$\\beta_2 = -\\sqrt{5}$が重複度$m_2 = 2$であり、いずれも絶対値$\\sqrt{5}$の実根である（<!--ref:congruence-zeta#thm-38-2|第{n}章 §{n}.3 定理 {n}.2-->[第38章 §38.3 定理 38.2](../chapters/ch38-congruence-zeta-and-weil-rh.md#thm-38-2)<!--/ref-->の証明で相異なる値ごとに重複度$m_i \\ge 1$を束ねた操作が実際に現れる例である）。

   さらに逆根公式$N_n = 5^n + 1 - 2(\\sqrt{5})^n - 2(-\\sqrt{5})^n$より、

   $$
   \\begin{aligned}
   N_3 &= 125 + 1 - 2\\bigl(5^{3/2} - 5^{3/2}\\bigr) = 126, \\\\
   N_4 &= 625 + 1 - 2(25 + 25) = 526
   \\end{aligned}
   $$

   を得る。最後に<!--ref:closed-points-euler-product#lem-37-1|第{n}章 §{n}.2 補題 {n}.1-->[第37章 §37.2 補題 37.1](../chapters/ch37-rational-points-and-congruence-euler-product.md#lem-37-1)<!--/ref--> (2)の関係式$N_n = \\sum_{d \\mid n} d\\,B_d$から順に$B_1, B_2, B_3, B_4$を解くと、

   $$
   \\begin{aligned}
   B_1 &= N_1 = 6, \\\\
   2B_2 &= N_2 - B_1 = 6 - 6 = 0 \\implies B_2 = 0, \\\\
   3B_3 &= N_3 - B_1 = 126 - 6 = 120 \\implies B_3 = 40, \\\\
   4B_4 &= N_4 - B_1 - 2B_2 = 526 - 6 - 0 = 520 \\implies B_4 = 130
   \\end{aligned}
   $$

   となり、すべて非負整数になる（$\\mathbb{F}_5$から$\\mathbb{F}_{25}$に拡大しても新しい有理点が現れないことも$B_2 = 0$と一致している）。$\\blacksquare$
:::

---

<a id="exr-38-3"></a>
### 問題 38.3（証明｜★★★）
<!--ref:congruence-zeta#thm-38-1|第{n}章 §{n}.1 定理 {n}.1-->[第38章 §38.1 定理 38.1](../chapters/ch38-congruence-zeta-and-weil-rh.md#thm-38-1)<!--/ref-->および<!--ref:congruence-zeta#thm-38-2|§{n}.3 定理 {n}.2-->[§38.3 定理 38.2](../chapters/ch38-congruence-zeta-and-weil-rh.md#thm-38-2)<!--/ref-->の背後にある複素変数対称性と、同値証明における仮定の役割を検証せよ。

1. 複素変数$s \\in \\mathbb{C}$に対して$q^{-s} := e^{-s\\log q}$とおき、$\\zeta_C(s) := Z(C, q^{-s})$を定める。定理 38.1 の仮定のもとで、$\\zeta_C(s)$が周期$\\frac{2\\pi i}{\\log q}$の周期関数であり、極集合が曲線版リーマン予想を使わずに$\\bigl\\{\\frac{2\\pi i k}{\\log q},\\ 1 + \\frac{2\\pi i k}{\\log q} : k \\in \\mathbb{Z}\\bigr\\}$（すべて$1$位の極）に一致し、かつ対称形関数等式
   $$
   q^{(g - 1)s}\\zeta_C(s) = q^{(g - 1)(1 - s)}\\zeta_C(1 - s)
   $$
   を満たすことを証明せよ。さらに$g \\ge 1$のとき、「$P(q^{-s_0}) = 0$なるすべての複素零点$s_0$で$\\operatorname{Re}(s_0) = \\frac{1}{2}$」が「すべての逆根で$\\lvert\\alpha_j\\rvert = \\sqrt{q}$」と同値であることを示せ。
2. (a) 定理 38.2 の(3)$\\implies$(1)において、「すべての$n \\in \\mathbb{N}$」という評価範囲を「ある$n_0 \\in \\mathbb{N}$以上のすべての$n \\ge n_0$」あるいは「すべての偶数$n = 2k$（$k \\in \\mathbb{N}$）」に弱めても、依然として$\\lvert\\alpha_j\\rvert = \\sqrt{q}$（$1 \\le j \\le 2g$）が導かれることを示せ。一方、$q = 5,\\ g = 2$に対する仮想的な多項式$\\widetilde{P}(u) := (1 - 5u)(1 + 5u)(1 - u)(1 + u) = 1 - 26u^2 + 25u^4$は$\\widetilde{P}(0) = 1$および関数等式$\\widetilde{P}(u) = 5^2 u^4 \\widetilde{P}\\bigl(\\frac{1}{5u}\\bigr)$を満たし、逆根のべき和$\\widetilde{S}_n := 5^n + (-5)^n + 1^n + (-1)^n$がすべての奇数$n$で$\\lvert\\widetilde{S}_n\\rvert = 0 \\le 2g \\cdot 5^{n/2}$を満たすにもかかわらず、逆根の絶対値が$\\sqrt{5}$にならないこと、さらに$\\widetilde{N}_2 := (5^2 + 1) - \\widetilde{S}_2 < 0$ゆえ実在する曲線の分子多項式ではないことを確かめよ。
   (b) 一般の重み付きべき和$T_n := \\sum_{j=1}^M w_j \\alpha_j^n$（$w_j \\in \\mathbb{C} \\setminus \\{0\\},\\ \\alpha_j \\in \\mathbb{C}^\\times$）について、すべての$n \\in \\mathbb{N}$で$\\lvert T_n\\rvert \\le C_0\\,q^{n/2}$が成り立つとき、相異なる底$\\beta_1, \\dots, \\beta_r \\in \\mathbb{C}^\\times$ごとにまとめた係数$W_i := \\sum_{\\alpha_j = \\beta_i} w_j$がすべて非零（$W_i \\ne 0$）であれば正負の重みを含んでいても$\\lvert\\beta_i\\rvert \\le \\sqrt{q}$が導かれることを示せ。逆に同一の$\\beta$に対する重みが相殺して$W_i = 0$になるときに$\\lvert\\alpha_j\\rvert \\le \\sqrt{q}$が破綻する仮想的反例を$1$つ挙げ、定理 38.2 における重複度$m_i \\ge 1$の役割を論じよ。

::: details ヒント
1. $\\exp\\bigl(-(s + \\frac{2\\pi i}{\\log q})\\log q\\bigr) = q^{-s}$と、$P(1) \\ne 0,\\ P(1/q) \\ne 0$（<!--ref:congruence-zeta#sec-38-2|第{n}章 §{n}.2-->[第38章 §38.2](../chapters/ch38-congruence-zeta-and-weil-rh.md#sec-38-2)<!--/ref-->）を用います。関数等式には$u = q^{-s}$を代入します。
2. 有限個の項の除外は多項式の差、偶数$n = 2k$は$\\alpha_j^2$に関する母関数への帰着で扱えます。重み付き和では、相異なる底$\\beta_i$ごとに束ねた有理関数の点$u_i = \\beta_i^{-1}$での留数がいつ$0$になるかに注目してください。
:::

::: details 解答
1. 任意の$s \\in \\mathbb{C}$に対して$u(s) := q^{-s} = e^{-s\\log q}$とおくと、<!--ref:complex-powers#def-6-3|第{n}章 §{n}.3 定義 {n}.3-->[第6章 §6.3 定義 6.3](../chapters/ch06-holomorphic-and-complex-powers.md#def-6-3)<!--/ref-->および<!--ref:complex-powers#prop-6-2|命題 {n}.2-->[命題 6.2](../chapters/ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref--> (3)の指数関数の周期性より

   $$
   u\\!\\left(s + \\frac{2\\pi i}{\\log q}\\right)
   = e^{-s\\log q - 2\\pi i}
   = e^{-s\\log q}
   = u(s)
   $$

   が成り立つ。したがって有理関数$Z(C, u) = \\frac{P(u)}{(1 - u)(1 - qu)}$との合成$\\zeta_C(s) = Z(C, u(s))$も同じ周期$\\frac{2\\pi i}{\\log q}$を持つ。分母$(1 - q^{-s})(1 - q^{1 - s})$の零点は$q^s = 1$または$q^{1 - s} = 1$の解全体、すなわち$\\bigl\\{\\frac{2\\pi i k}{\\log q},\\ 1 + \\frac{2\\pi i k}{\\log q} : k \\in \\mathbb{Z}\\bigr\\}$である。一方、<!--ref:congruence-zeta#sec-38-2|第{n}章 §{n}.2-->[第38章 §38.2](../chapters/ch38-congruence-zeta-and-weil-rh.md#sec-38-2)<!--/ref-->で曲線版リーマン予想を使わずに証明した通り$P(1) \\ne 0$かつ$P(1/q) \\ne 0$（閉点オイラー積からの帰結）が成り立つため、分母と分子は共通零点を持たない。さらに$1 \\ne \\frac{1}{q}$より分母の$2$因子$1 - q^{-s}$と$1 - q^{1 - s}$は同時に零にならず、$u'(s) = -(\\log q)q^{-s} \\ne 0$から各因子の零点は$1$位であるため、これらの点が$\\zeta_C(s)$のすべての極（すべて$1$位の極）をなす。

   次に$u = q^{-s}$とすれば$\\frac{1}{qu} = q^{s - 1} = q^{-(1 - s)} = u(1 - s)$であるから、<!--ref:congruence-zeta#thm-38-1|定理 {n}.1-->[定理 38.1](../chapters/ch38-congruence-zeta-and-weil-rh.md#thm-38-1)<!--/ref-->で前提とした関数等式$Z\\bigl(C, \\frac{1}{qu}\\bigr) = q^{1 - g} u^{2 - 2g} Z(C, u)$に代入すると、

   $$
   \\begin{aligned}
   \\zeta_C(1 - s)
   &= q^{1 - g} q^{-s(2 - 2g)}\\zeta_C(s) \\\\
   &= q^{(g - 1)(2s - 1)}\\zeta_C(s)
   \\end{aligned}
   $$

   を得る。両辺に$q^{(g - 1)(1 - s)}$を掛けると、$(g - 1)(1 - s) + (g - 1)(2s - 1) = (g - 1)s$より、

   $$
   q^{(g - 1)s}\\zeta_C(s) = q^{(g - 1)(1 - s)}\\zeta_C(1 - s)
   $$

   がすべての極以外の$s \\in \\mathbb{C}$で成り立つ。

   続いて$g \\ge 1$とする。$P(q^{-s_0}) = 0$となるのは、ある$1 \\le j \\le 2g$で$1 - \\alpha_j q^{-s_0} = 0$すなわち$e^{s_0 \\log q} = \\alpha_j$となるときに限られる。各$\\alpha_j \\in \\mathbb{C}^\\times$に対して$s_0 = \\frac{\\log\\lvert\\alpha_j\\rvert}{\\log q} + i\\frac{\\operatorname{Arg}\\alpha_j + 2\\pi k}{\\log q}$（$k \\in \\mathbb{Z}$）が解を与え（したがって$s$平面では周期的に無限個の零点が並ぶ）、どの解についても$q^{\\operatorname{Re}(s_0)} = \\lvert e^{s_0 \\log q}\\rvert = \\lvert\\alpha_j\\rvert$であるから、

   $$
   \\operatorname{Re}(s_0) = \\frac{1}{2} \\iff q^{\\operatorname{Re}(s_0)} = q^{1/2} \\iff \\lvert\\alpha_j\\rvert = \\sqrt{q}
   $$

   がすべての$j$および対応する零点$s_0$について同値となる。

2. **(a)** まず、ある$n_0 \\in \\mathbb{N}$以上のすべての$n \\ge n_0$に対して$\\lvert S_n\\rvert \\le C_0\\,q^{n/2}$が成り立つと仮定する。すると誤差母関数$G(u) = \\sum_{n=1}^\\infty S_n u^n$は、多項式$\\sum_{n=1}^{n_0 - 1} S_n u^n$（$\\mathbb{C}$全体で正則）と収束半径$q^{-1/2}$以上のべき級数$\\sum_{n=n_0}^\\infty S_n u^n$の和となるため、やはり$D(0, q^{-1/2})$上で正則であり、<!--ref:congruence-zeta#thm-38-2|定理 {n}.2-->[定理 38.2](../chapters/ch38-congruence-zeta-and-weil-rh.md#thm-38-2)<!--/ref-->のステップ2・3がそのまま成立して$\\lvert\\alpha_j\\rvert = \\sqrt{q}$が従う。

   次に、すべての偶数$n = 2k$（$k \\in \\mathbb{N}$）に対して$\\lvert S_{2k}\\rvert \\le C_0\\,q^k$が成り立つと仮定しよう。平方の集合$\\{\\alpha_1^2, \\dots, \\alpha_{2g}^2\\} \\subset \\mathbb{C}^\\times$の相異なる値を$\\gamma_1, \\dots, \\gamma_{r'} \\in \\mathbb{C}^\\times$、各$\\gamma_i$の重複度を$m_i' \\in \\mathbb{N}$（$m_i' \\ge 1$）とおく。すると母関数$\\widetilde{G}(v) := \\sum_{k=1}^\\infty S_{2k} v^k$は、$\\lvert S_{2k} v^k\\rvert \\le C_0 (q\\lvert v\\rvert)^k$より$D(0, q^{-1})$上で正則である一方、小さい円板$D(0, r_2)$上では$\\widetilde{H}(v) := \\sum_{i=1}^{r'} \\frac{m_i' \\gamma_i v}{1 - \\gamma_i v}$に一致する。一致の定理と$m_i' \\ge 1$による極の非相殺からすべての$i$で$\\lvert\\gamma_i\\rvert \\le q$、すなわち$\\lvert\\alpha_j\\rvert^2 \\le q \\implies \\lvert\\alpha_j\\rvert \\le \\sqrt{q}$が従う。あとは<!--ref:congruence-zeta#thm-38-1|定理 {n}.1-->[定理 38.1](../chapters/ch38-congruence-zeta-and-weil-rh.md#thm-38-1)<!--/ref--> (3)の逆根の対$q/\\alpha_j$に同じ上界を適用すれば$\\lvert\\alpha_j\\rvert = \\sqrt{q}$が導かれる。このように「すべての$n \\in \\mathbb{N}$」は不可欠ではなく、十分大きな$n$全体や偶数全体のような適切な評価範囲で足りる。

   しかし任意の無限部分列で足りるわけではない。$q = 5,\\ g = 2$で$\\widetilde{P}(u) = (1 - 5u)(1 + 5u)(1 - u)(1 + u) = 1 - 26u^2 + 25u^4$をとると、$\\widetilde{P}(0) = 1$であり、

   $$
   \\begin{aligned}
   5^2 u^4 \\widetilde{P}\\!\\left(\\frac{1}{5u}\\right)
   &= 25 u^4 \\left(1 - \\frac{26}{25 u^2} + \\frac{25}{625 u^4}\\right) \\\\
   &= 25 u^4 - 26 u^2 + 1 \\\\
   &= \\widetilde{P}(u)
   \\end{aligned}
   $$

   を満たす。逆根は$\\widetilde{\\alpha}_{1, 2} = \\pm 5,\\ \\widetilde{\\alpha}_{3, 4} = \\pm 1$であり、奇数$n = 2k - 1$に対しては

   $$
   \\widetilde{S}_{2k - 1} = 5^{2k - 1} - 5^{2k - 1} + 1 - 1 = 0
   $$

   となってすべての奇数$n$で$\\lvert\\widetilde{S}_n\\rvert = 0 \\le 4 \\cdot 5^{n/2}$を満たすが、逆根の絶対値は$5, 1 \\ne \\sqrt{5}$である。なお$\\widetilde{S}_2 = 5^2 + (-5)^2 + 1^2 + (-1)^2 = 52$より$\\widetilde{N}_2 = (5^2 + 1) - \\widetilde{S}_2 = 26 - 52 = -26 < 0$となるため、この$\\widetilde{P}(u)$は実在する曲線の分子多項式ではあり得ない（奇数のみの反例は母関数の正則円板を$D(0, q^{-1/2})$へ広げられないことの仮想例である）。

   **(b)** 一般の重み付き和$T_n = \\sum_{j=1}^M w_j \\alpha_j^n$に対し、相異なる底$\\beta_1, \\dots, \\beta_r \\in \\mathbb{C}^\\times$ごとにまとめた係数$W_i := \\sum_{\\alpha_j = \\beta_i} w_j$を用いて$T_n = \\sum_{i=1}^r W_i \\beta_i^n$と書く。$\\lvert T_n\\rvert \\le C_0\\,q^{n/2}$（$\\forall n \\in \\mathbb{N}$）のもとで、母関数$G_T(u) := \\sum_{n=1}^\\infty T_n u^n$は$D(0, q^{-1/2})$上で正則であり、原点近傍で有理関数$H_T(u) := \\sum_{i=1}^r \\frac{W_i \\beta_i u}{1 - \\beta_i u}$に一致する。点$u_k = \\beta_k^{-1}$の近傍で$i \\ne k$の項はすべて正則であり、$i = k$の項は$-\\frac{W_k u_k}{u - u_k} - W_k$と展開されるから、**各$W_k$が非零（$W_k \\ne 0$）でありさえすれば**、$W_k$が負数や複素数を含んでいても$u_k$の留数$-W_k u_k \\ne 0$は消えず、一致の定理により$\\lvert\\beta_k\\rvert \\le \\sqrt{q}$が従う。

   これに対し、同一の底$\\beta$を持つ項の間で重みが相殺して$W_k = 0$が起きる場合、たとえば$r = 1$・$M = 2$で$\\alpha_1 = \\alpha_2 = q$（$\\lvert\\alpha_1\\rvert = q > \\sqrt{q}$）に$w_1 = +1,\\ w_2 = -1$を与えると、$W_1 = 1 + (-1) = 0$となってすべての$n \\in \\mathbb{N}$で$T_n = q^n - q^n = 0 \\le C_0\\,q^{n/2}$となり、母関数も$H_T(u) = \\frac{qu}{1 - qu} - \\frac{qu}{1 - qu} = 0$と$u = 1/q$の極が消えてしまい、$\\lvert\\alpha_j\\rvert \\le \\sqrt{q}$が導けない（あるいは$\\alpha_1 = \\alpha_2 = q,\\ w_1 = 1,\\ w_2 = -1$に$\\alpha_3 = \\sqrt{q},\\ w_3 = 1$を足した例でも同じである）。<!--ref:congruence-zeta#thm-38-2|定理 {n}.2-->[定理 38.2](../chapters/ch38-congruence-zeta-and-weil-rh.md#thm-38-2)<!--/ref-->の証明では、元の和$\\sum_{j=1}^{2g}\\alpha_j^n$の重みがすべて$+1$であるため、相異なる値$\\beta_i$にまとめ直した重複度$m_i \\in \\mathbb{N}$が必ず$m_i \\ge 1$（とくに非零）となり、同一底における重みの相殺が排除されている。$\\blacksquare$
:::

---

<a id="exr-38-4"></a>
### 問題 38.4（計算｜★☆☆）
$q = 5$とし、$\\mathbb{F}_5$上の曲線$E\\colon y^2 = x^3 - x$（$-1 \\equiv 4 \\pmod 5$より$y^2 = x^3 + 4x$）を考える。

1. $f(x) = x^3 - x \\in \\mathbb{F}_5[x]$が無平方（よって種数$g = 1$）であることを確認し、各$x \\in \\mathbb{F}_5$に対する解$y \\in \\mathbb{F}_5$を直接数えて$N_1^{\\mathrm{aff}}$と$N_1 = \\#E(\\mathbb{F}_5)$を求めよ。
2. (1)の$N_1$から<!--ref:congruence-zeta#thm-38-1|第{n}章 §{n}.1 定理 {n}.1-->[第38章 §38.1 定理 38.1](../chapters/ch38-congruence-zeta-and-weil-rh.md#thm-38-1)<!--/ref-->によって分子多項式$P(u)$を定め、逆根のべき和$S_n = \\alpha_1^n + \\alpha_2^n$の漸化式（<!--ref:congruence-zeta#sec-38-2|§{n}.2-->[§38.2](../chapters/ch38-congruence-zeta-and-weil-rh.md#sec-38-2)<!--/ref-->）から$N_2, N_3, N_4$を求めよ。

::: details ヒント
$\\mathbb{F}_5 = \\{0, 1, 2, 3, 4\\}$の平方元を列挙して各$x \\in \\mathbb{F}_5$での$y^2 = x^3 - x$の解を数え、無限遠点$N_1^\\infty = 1$を加えて$N_1$を求めます。種数$g = 1$では$t = (5 + 1) - N_1$とおけば、漸化式$S_0 = 2,\\ S_1 = t,\\ S_n = t S_{n - 1} - 5 S_{n - 2}$（$n \\ge 2$）と$N_n = 5^n + 1 - S_n$から拡大体の元を列挙せずに$N_2, N_3, N_4$が順に定まります。
:::

::: details 解答
1. $f'(x) = 3x^2 - 1 \\in \\mathbb{F}_5[x]$に対し、$f(x) = x(x - 1)(x + 1)$の根$x = 0, 1, 4$で$f'(0) = -1 \\equiv 4 \\ne 0$、$f'(1) = f'(4) = 2 \\ne 0$ゆえ共通根はなく（あるいは$2x f'(x) - f(x) = 5x^3 - x = -x$と$f'(0) = 4 \\ne 0$より$\\gcd(f, f') = 1$）、<!--ref:curve-models-zeta#lem-36-1|第{n}章 §{n}.1 補題 {n}.1-->[第36章 §36.1 補題 36.1](../chapters/ch36-curves-and-closed-points.md#lem-36-1)<!--/ref-->より$f$は無平方である。次数は$d = 3$（奇数）なので種数は$g = \\lfloor(3 - 1)/2\\rfloor = 1$、<!--ref:curve-models-zeta#prop-36-1|§{n}.3 命題 {n}.1-->[§36.3 命題 36.1](../chapters/ch36-curves-and-closed-points.md#prop-36-1)<!--/ref-->よりすべての$n \\ge 1$で$N_n^\\infty = 1$となる。

   $\\mathbb{F}_5$における平方の値は$0^2 = 0,\\ (\\pm 1)^2 = 1,\\ (\\pm 2)^2 = 4$であるから、各$x \\in \\mathbb{F}_5$について$y^2 \\equiv x^3 - x \\pmod 5$の解$y \\in \\mathbb{F}_5$を数えると次の通りである：
   - $x = 0$：$f(0) = 0 \\implies y = 0$（$1$点）
   - $x = 1$：$f(1) = 0 \\implies y = 0$（$1$点）
   - $x = 2$：$f(2) = 8 - 2 = 6 \\equiv 1 \\pmod 5 \\implies y = 1, 4$（$2$点）
   - $x = 3$：$f(3) = 27 - 3 = 24 \\equiv 4 \\pmod 5 \\implies y = 2, 3$（$2$点）
   - $x = 4$：$f(4) = 64 - 4 = 60 \\equiv 0 \\pmod 5 \\implies y = 0$（$1$点）

   よって$N_1^{\\mathrm{aff}} = 1 + 1 + 2 + 2 + 1 = 7$であり、無限遠点$N_1^\\infty = 1$を加えて**$N_1 = 8$**となる。

2. <!--ref:congruence-zeta#thm-38-1|第{n}章 §{n}.1 定理 {n}.1-->[第38章 §38.1 定理 38.1](../chapters/ch38-congruence-zeta-and-weil-rh.md#thm-38-1)<!--/ref--> (1), (4)より$P(u) = 1 + c_1 u + 5u^2$の形をとり、$S_1 = (5 + 1) - 8 = -2$およびニュートンの恒等式$S_1 + c_1 = 0$から$c_1 = 2$となる。したがって

   $$
   \\begin{aligned}
   P(u) &= 1 + 2u + 5u^2, \\\\
   \\alpha_{1, 2} &= -1 \\pm 2i
   \\end{aligned}
   $$

   を得る（$\\lvert\\alpha_{1, 2}\\rvert = \\sqrt{1 + 4} = \\sqrt{5}$）。続いて<!--ref:congruence-zeta#sec-38-2|§{n}.2-->[§38.2](../chapters/ch38-congruence-zeta-and-weil-rh.md#sec-38-2)<!--/ref-->の漸化式$S_0 = 2,\\ S_1 = t = -2,\\ S_n = -2 S_{n - 1} - 5 S_{n - 2}$（$n \\ge 2$）に順に代入すると、

   $$
   \\begin{aligned}
   S_2 &= (-2)(-2) - 5 \\cdot 2 = -6, \\\\
   S_3 &= (-2)(-6) - 5 \\cdot (-2) = 22, \\\\
   S_4 &= (-2) \\cdot 22 - 5 \\cdot (-6) = -14
   \\end{aligned}
   $$

   となり、$N_n = 5^n + 1 - S_n$から

   $$
   \\begin{aligned}
   N_2 &= 25 + 1 - (-6) = 32, \\\\
   N_3 &= 125 + 1 - 22 = 104, \\\\
   N_4 &= 625 + 1 - (-14) = 640
   \\end{aligned}
   $$

   が定まる。実際$\\lvert S_n\\rvert = 2, 6, 22, 14 \\le 2 \\cdot 5^{n/2}$（$n = 1, 2, 3, 4$）となり、ハッセ境界を満たす。$\\blacksquare$
:::
`,qn={"fig-38-01":pn};export{qn as figures,bn as rawExerciseMarkdown,xn as rawMarkdown};
