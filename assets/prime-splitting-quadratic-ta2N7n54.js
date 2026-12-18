import{r as q,j as a,M as s}from"./index-Ckdvc-NH.js";import{P as ia,a as U,b as H,e as na}from"./PartThreePlot-DpGwYOsV.js";import"./katex-Dc8nsIP1.js";const V=[2,3,5,7,11,13,17,19,23,29,31,37,41],L=5;function ra(n){for(const m of V)if(n===m)return m;return L}function J(n,m){return`${n},${m}`}function ma(n,m){const c=n<0?`−${Math.abs(n)}`:String(n);if(m===0)return c;const h=Math.abs(m),p=h===1?"i":`${h}i`;return n===0?m<0?`−${p}`:p:`${c}${m<0?"−":"+"}${p}`}function sa(n,m){if(m===0)return String(n);const c=Math.abs(m),h=c===1?"i":`${c}i`;return n===0?m<0?`-${h}`:h:`${n}${m<0?"-":"+"}${h}`}function E(n){return n===0?"i":`i-${n}`}function ha(n){const m=[];for(let c=0;c<n;c+=1){const h=(c*c+1)%n;m.push({t:c,value:h,isRoot:h===0})}return m}function la(n){const m=Math.floor(Math.sqrt(n)),c=[];for(let h=-m;h<=m;h+=1){const p=n-h*h;if(p<0)continue;const l=Math.round(Math.sqrt(p));l*l===p&&(l===0?c.push({x:h,y:0}):(c.push({x:h,y:l}),c.push({x:h,y:-l})))}return c.sort((h,p)=>{const l=(Math.atan2(h.y,h.x)+2*Math.PI)%(2*Math.PI),f=(Math.atan2(p.y,p.x)+2*Math.PI)%(2*Math.PI);return l-f}),c}function W(n,m,c){for(let h=0;h<c;h+=1){if((h*h+1)%c!==0)continue;if(((n+h*m)%c+c)%c===0)return h}return null}function C(n){const m=ra(n),c=ha(m),h=c.filter(e=>e.isRoot).map(e=>e.t),p=la(m),l=h.length===2?"split":h.length===1?"ramified":"inert",f=l==="ramified"?2:1,o=l==="inert"?2:1,x=l==="split"?2:1,t=f*o*x,d=p.find(e=>e.x>=e.y&&e.y>=0)??null,u=d?W(d.x,d.y,m):null,O=l==="split"&&d?W(d.x,-d.y,m):null,k=new Map;l==="ramified"&&u!==null?k.set(u,"ramified"):l==="split"&&u!==null&&O!==null&&(k.set(u,"primary"),k.set(O,"conjugate"));const g=[];for(const e of p){const $=W(e.x,e.y,m);if($===null)continue;const b=k.get($)??"primary",_=d!==null&&e.x===d.x&&e.y===d.y,F=l==="split"&&d!==null&&e.x===d.x&&e.y===-d.y,K=_||F;g.push({key:J(e.x,e.y),x:e.x,y:e.y,angle:(Math.atan2(e.y,e.x)+2*Math.PI)%(2*Math.PI),norm:e.x*e.x+e.y*e.y,rootT:$,orbitId:b,isOrbitRep:K,isNonNegRep:_,plainLabel:ma(e.x,e.y),texLabel:sa(e.x,e.y)})}const j=[],z=l==="split"?["primary","conjugate"]:l==="ramified"?["ramified"]:[];for(const e of z){const $=g.filter(_=>_.orbitId===e);if($.length===0)continue;const b=$.find(_=>_.isOrbitRep)??$[0];j.push({orbitId:e,rootT:b.rootT,rep:b,points:$})}const R=c.map(e=>({t:e.t,value:e.value,isRoot:e.isRoot,orbitId:e.isRoot?k.get(e.t)??null:null})),i=g.find(e=>e.isNonNegRep)??null,r=l==="split"?g.find(e=>e.orbitId==="conjugate"&&e.isOrbitRep)??null:null;return{p:m,kind:l,e:f,f:o,g:x,efgSum:t,radius:Math.sqrt(m),residues:R,roots:h,circlePoints:g,orbits:j,primaryRep:i,conjugateRep:r,circleEmptyMatchesInert:p.length===0==(l==="inert")}}function Y(n){return n.primaryRep?{selectedPointKey:n.primaryRep.key,selectedT:n.primaryRep.rootT}:{selectedPointKey:null,selectedT:0}}function ca(n,m,c){const h=(Math.trunc(m)%n.p+n.p)%n.p,p=n.residues[h];if(!p||!p.isRoot||p.orbitId===null)return{selectedPointKey:null,selectedT:h};const l=c?n.circlePoints.find(o=>o.key===c)??null:null;if(l&&l.rootT===h)return{selectedPointKey:l.key,selectedT:h};const f=n.orbits.find(o=>o.rootT===h)??null;return{selectedPointKey:f?f.rep.key:null,selectedT:h}}function oa(n){const m=n<=7?1:n<=13?2:n<=23?5:10,c=[];for(let h=0;h<n;h+=m)c.push(h);return c}function da(n){const m=n<=3?1:2,c=[],h=Math.floor(n/m)*m;for(let p=-h;p<=h;p+=m)c.push(p);return c}function N(n){return n==="primary"?"var(--p3-primary)":n==="conjugate"?"var(--p3-rose)":"var(--p3-amber)"}function aa({orbitId:n,cx:m,cy:c,size:h,fill:p,stroke:l="var(--bg-main)",strokeWidth:f=1.3}){if(n==="conjugate"){const o=h+.9;return a.jsx("polygon",{points:`${m},${c-o} ${m+o},${c} ${m},${c+o} ${m-o},${c}`,fill:p,stroke:l,strokeWidth:f})}if(n==="ramified"){const o=h*.92;return a.jsx("rect",{x:m-o,y:c-o,width:o*2,height:o*2,rx:1.1,fill:p,stroke:l,strokeWidth:f})}return a.jsx("circle",{cx:m,cy:c,r:h,fill:p,stroke:l,strokeWidth:f})}function Z({kind:n,color:m}){return a.jsx("svg",{className:"gp-swatch-svg",viewBox:"0 0 14 12","aria-hidden":"true",children:n==="circle"?a.jsx("circle",{cx:"7",cy:"6",r:"3.8",fill:m}):n==="diamond"?a.jsx("polygon",{points:"7,1.5 11.5,6 7,10.5 2.5,6",fill:m}):n==="square"?a.jsx("rect",{x:"3.2",y:"2.2",width:"7.6",height:"7.6",rx:"1",fill:m}):n==="ring"?a.jsx("circle",{cx:"7",cy:"6",r:"4.2",fill:"none",stroke:m,strokeWidth:"1.7"}):a.jsx("line",{x1:"1",y1:"6",x2:"13",y2:"6",stroke:m,strokeWidth:"1.8",strokeDasharray:"3.5 2.2"})})}const X=300,Q=300,v=36,pa=16,y=18,ba=36,D=X-v-pa,P=Q-y-ba,T=Math.min(D,P),w=v+(D-T)/2,I=y,A=w+T/2,G=I+T/2;function fa({analysis:n,selectedPoint:m,activeOrbitId:c,onSelectPoint:h}){var R;const p=`${q.useId()}-gp-lat-clip`,l=q.useRef(new Map),f=Math.max(2,Math.ceil(n.radius)),o=f+.55,x=T/(2*o),t=i=>A+i*x,d=i=>G-i*x,u=q.useMemo(()=>da(f),[f]),O=q.useMemo(()=>{const i=new Set(n.circlePoints.map(e=>e.key)),r=[];for(let e=-f;e<=f;e+=1)for(let $=-f;$<=f;$+=1)i.has(J(e,$))||r.push({x:e,y:$});return r},[f,n.circlePoints]),k=f<=3?2.1:f<=5?1.75:1.4,g=(i,r)=>{var b;const e=n.circlePoints.length;if(e===0)return;if(i.key==="Enter"||i.key===" "){i.preventDefault(),h(n.circlePoints[r]);return}let $=null;if(i.key==="ArrowRight"||i.key==="ArrowUp"?$=(r+1)%e:i.key==="ArrowLeft"||i.key==="ArrowDown"?$=(r-1+e)%e:i.key==="Home"?$=0:i.key==="End"&&($=e-1),$!==null){i.preventDefault();const _=n.circlePoints[$];h(_),(b=l.current.get(_.key))==null||b.focus()}},j=m&&n.circlePoints.some(i=>i.key===m.key)?m.key:((R=n.circlePoints[0])==null?void 0:R.key)??null,z=n.kind==="inert"?`ガウス整数格子と半径 √${n.p} の円（円上に格子点なし・不活性）`:`ガウス整数格子と半径 √${n.p} の円（円上の格子点 ${n.circlePoints.length} 個、矢印キーと Enter で選択可能）`;return a.jsx("div",{className:"p3-svg-wrap",children:a.jsxs("svg",{className:"p3-svg",viewBox:`0 0 ${X} ${Q}`,role:"group","aria-label":z,children:[a.jsx("defs",{children:a.jsx("clipPath",{id:p,children:a.jsx("rect",{x:w,y:I,width:T,height:T})})}),a.jsx("rect",{x:w,y:I,width:T,height:T,fill:"var(--bg-sub)"}),u.map(i=>{const r=t(i),e=d(i),$=i===0,b=i<0?`−${Math.abs(i)}`:String(i),_=i===0?"0":i===1?"i":i===-1?"−i":i<0?`−${Math.abs(i)}i`:`${i}i`;return a.jsxs("g",{children:[a.jsx("line",{x1:r,y1:I,x2:r,y2:I+T,stroke:$?"var(--p3-axis)":"var(--p3-grid)",strokeWidth:$?1.2:.85}),a.jsx("line",{x1:w,y1:e,x2:w+T,y2:e,stroke:$?"var(--p3-axis)":"var(--p3-grid)",strokeWidth:$?1.2:.85}),a.jsx("text",{x:r,y:I+T+15,textAnchor:"middle",fontSize:9.8,fill:"var(--text-sub)",children:b}),a.jsx("text",{x:w-6,y:e+3.4,textAnchor:"end",fontSize:9.8,fill:"var(--text-sub)",children:_})]},`gt-${i}`)}),a.jsxs("g",{clipPath:`url(#${p})`,children:[a.jsxs("g",{pointerEvents:"none",children:[O.map(i=>a.jsx("circle",{cx:t(i.x),cy:d(i.y),r:i.x===0&&i.y===0?k+.9:k,fill:i.x===0&&i.y===0?"var(--bg-main)":"var(--p3-muted)",stroke:i.x===0&&i.y===0?"var(--p3-axis)":"none",strokeWidth:i.x===0&&i.y===0?1.4:0,opacity:i.x===0&&i.y===0?1:.42},`bg-${i.x}-${i.y}`)),a.jsx("circle",{cx:A,cy:G,r:n.radius*x,fill:"none",stroke:n.kind==="inert"?"var(--p3-secondary)":"var(--p3-axis)",strokeWidth:n.kind==="inert"?1.65:1.35,strokeDasharray:n.kind==="inert"?"5 3":"4 3",opacity:.92}),n.orbits.map(i=>{const r=c===i.orbitId,e=i.points.map($=>`${t($.x).toFixed(2)},${d($.y).toFixed(2)}`).join(" ");return a.jsx("polygon",{points:e,fill:"none",stroke:N(i.orbitId),strokeWidth:r?1.45:1,strokeDasharray:"3 2.5",opacity:c===null?.45:r?.72:.24},`orb-${i.orbitId}`)}),m?a.jsxs(a.Fragment,{children:[a.jsx("line",{x1:A,y1:G,x2:t(m.x),y2:d(m.y),stroke:N(m.orbitId),strokeWidth:1.65,opacity:.78}),a.jsx("circle",{cx:t(m.x),cy:d(m.y),r:8.4,fill:"none",stroke:N(m.orbitId),strokeWidth:1.7,opacity:.88})]}):null]}),n.circlePoints.map((i,r)=>{const e=t(i.x),$=d(i.y),b=(m==null?void 0:m.key)===i.key,_=c===i.orbitId,F=N(i.orbitId),K=b?5.1:_?4.3:3.7,S=c===null?.88:_?1:.52,ea=i.orbitId==="primary"?"代表軌道":i.orbitId==="conjugate"?"共役軌道":"分岐軌道";return a.jsxs("g",{ref:M=>{M?l.current.set(i.key,M):l.current.delete(i.key)},className:"gp-svg-hit",role:"button",tabIndex:i.key===j?0:-1,"aria-label":`格子点 ${i.plainLabel}（${ea}、対応根 t=${i.rootT}）`,"aria-pressed":b,onClick:()=>h(i),onKeyDown:M=>g(M,r),children:[a.jsx("title",{children:`${i.plainLabel}（t=${i.rootT}）`}),a.jsx("circle",{cx:e,cy:$,r:10,fill:"transparent"}),a.jsx("circle",{className:"gp-focus-ring",cx:e,cy:$,r:10.5,fill:"none",stroke:"var(--accent)",strokeWidth:2,pointerEvents:"none"}),a.jsx("g",{opacity:S,children:a.jsx(aa,{orbitId:i.orbitId,cx:e,cy:$,size:K,fill:F})})]},i.key)})]}),a.jsx("rect",{x:w,y:I,width:T,height:T,fill:"none",stroke:"var(--border)",strokeWidth:1}),a.jsx("text",{x:A,y:Q-5,textAnchor:"middle",fontSize:10.4,fill:"var(--text-sub)",className:"p3-svg-math",children:"Re"}),a.jsx("text",{x:w+4,y:I-5,textAnchor:"start",fontSize:10.4,fill:"var(--text-sub)",className:"p3-svg-math",children:"Im"})]})})}const ta=14,B=D-ta*2,$a=15,_a=28,ua=P-$a-_a;function ga({analysis:n,selectedT:m,onSelectT:c}){const h=`${q.useId()}-gp-res-clip`,p=q.useRef(new Map),l=n.p,f=Math.max(1,l-1),o=r=>v+ta+r/f*B,x=r=>y+$a+(f-r)/f*ua,t=q.useMemo(()=>oa(l),[l]),d=B/f,u=Math.min(11,d*.49),O=l<=13?3.5:l<=23?2.8:2.15,k=l<=17?5:4.4,g=x(0),j=m>=0&&m<l?m:0,z=(r,e)=>{var b;if(r.key==="Enter"||r.key===" "){r.preventDefault(),c(e);return}let $=null;r.key==="ArrowRight"||r.key==="ArrowUp"?$=(e+1)%l:r.key==="ArrowLeft"||r.key==="ArrowDown"?$=(e-1+l)%l:r.key==="Home"?$=0:r.key==="End"&&($=l-1),$!==null&&(r.preventDefault(),c($),(b=p.current.get($))==null||b.focus())},R=q.useMemo(()=>n.residues.filter(e=>e.isRoot&&e.orbitId!==null).map(e=>{const $=o(e.t),b=`t=${e.t}`,_=b.length*2.9+3,F=na($,v+_+2,v+D-_-2);return{t:e.t,x:F,y:g+21,text:b,color:N(e.orbitId)}}),[n.residues,f,g]),i=n.residues[m];return a.jsx("div",{className:"p3-svg-wrap",children:a.jsxs("svg",{className:"p3-svg",viewBox:`0 0 ${X} ${Q}`,role:"group","aria-label":`F_${l} 上の t ↦ (t² + 1) mod ${l} の全 ${l} 点グラフ（クリックおよび矢印キーで t を選択可能）`,children:[a.jsx("defs",{children:a.jsx("clipPath",{id:h,children:a.jsx("rect",{x:v,y,width:D,height:P})})}),a.jsx("rect",{x:v,y,width:D,height:P,fill:"var(--bg-sub)"}),t.map(r=>{const e=o(r),$=x(r),b=r===0;return a.jsxs("g",{pointerEvents:"none",children:[a.jsx("line",{x1:e,y1:y,x2:e,y2:y+P,stroke:"var(--p3-grid)",strokeWidth:.85}),b?null:a.jsx("line",{x1:v,y1:$,x2:v+D,y2:$,stroke:"var(--p3-grid)",strokeWidth:.85}),a.jsx("text",{x:e,y:y+P+15,textAnchor:"middle",fontSize:9.8,fill:"var(--text-sub)",children:r}),a.jsx("text",{x:v-6,y:$+3.4,textAnchor:"end",fontSize:9.8,fontWeight:b?700:400,fill:b?"var(--text-main)":"var(--text-sub)",children:r})]},`rt-${r}`)}),a.jsxs("g",{clipPath:`url(#${h})`,children:[a.jsx("line",{x1:v,y1:g,x2:v+D,y2:g,stroke:"var(--text-sub)",strokeWidth:1.85,opacity:.82,pointerEvents:"none"}),a.jsxs("g",{pointerEvents:"none",children:[a.jsx("line",{x1:o(m),y1:y,x2:o(m),y2:y+P,stroke:i&&i.orbitId?N(i.orbitId):"var(--p3-violet)",strokeWidth:1.35,strokeDasharray:"3.5 3",opacity:.78}),l<=23?n.residues.map(r=>{if(r.isRoot)return null;const e=o(r.t);return a.jsx("line",{x1:e,y1:g,x2:e,y2:x(r.value),stroke:"var(--p3-muted)",strokeWidth:.85,opacity:r.t===m?.55:.22},`st-${r.t}`)}):null,i?a.jsx("circle",{cx:o(i.t),cy:x(i.value),r:i.isRoot?7.8:l>23?6.2:7.5,fill:"none",stroke:i.orbitId?N(i.orbitId):"var(--p3-violet)",strokeWidth:1.65,opacity:.88}):null]}),n.residues.map(r=>{const e=o(r.t),$=x(r.value),b=r.t===m,_=r.orbitId?N(r.orbitId):b?"var(--p3-violet)":"var(--p3-muted)",F=r.isRoot?"根（≡ 0）":`非根（≡ ${r.value}）`;return a.jsxs("g",{ref:K=>{K?p.current.set(r.t,K):p.current.delete(r.t)},className:"gp-svg-hit",role:"button",tabIndex:r.t===j?0:-1,"aria-label":`t=${r.t}、t²+1 ≡ ${r.value} (mod ${l})、${F}`,"aria-pressed":b,onClick:()=>c(r.t),onKeyDown:K=>z(K,r.t),children:[a.jsx("title",{children:`t=${r.t}: t²+1 ≡ ${r.value} (mod ${l})`}),a.jsx("rect",{x:e-u,y:Math.min($,g)-10,width:u*2,height:Math.max(20,Math.abs(g-$)+20),fill:"transparent"}),a.jsx("circle",{className:"gp-focus-ring",cx:e,cy:$,r:9.2,fill:"none",stroke:"var(--accent)",strokeWidth:1.9,pointerEvents:"none"}),r.isRoot&&r.orbitId?a.jsx(aa,{orbitId:r.orbitId,cx:e,cy:$,size:b?k+.5:k,fill:_}):a.jsx("circle",{cx:e,cy:$,r:b?O+.9:O,fill:_,stroke:"var(--bg-main)",strokeWidth:b?1.2:.75,opacity:b?1:.8})]},`res-${r.t}`)}),R.map(r=>a.jsx("text",{x:r.x,y:r.y,textAnchor:"middle",fontSize:9.2,fontWeight:700,fill:r.color,className:"gp-svg-label p3-svg-math",pointerEvents:"none",children:r.text},`rl-${r.t}`))]}),a.jsx("rect",{x:v,y,width:D,height:P,fill:"none",stroke:"var(--border)",strokeWidth:1}),a.jsx("text",{x:v+D/2,y:Q-5,textAnchor:"middle",fontSize:10.2,fill:"var(--text-sub)",className:"p3-svg-math",children:"t ∈ {0,…,p−1}"}),a.jsx("text",{x:v+4,y:y-5,textAnchor:"start",fontSize:10,fill:"var(--text-sub)",className:"p3-svg-math",children:"(t²+1) mod p"})]})})}function xa(){const n=q.useId(),[m,c]=q.useState(L),h=q.useMemo(()=>C(L),[]),p=q.useMemo(()=>Y(h),[h]),[l,f]=q.useState(p.selectedPointKey),[o,x]=q.useState(p.selectedT),t=q.useMemo(()=>C(m),[m]),d=q.useMemo(()=>l?t.circlePoints.find($=>$.key===l)??null:null,[t.circlePoints,l]),u=t.residues[o]??t.residues[0],O=d?d.orbitId:u.orbitId,k=$=>{c($);const b=C($),_=Y(b);f(_.selectedPointKey),x(_.selectedT)},g=$=>{f($.key),x($.rootT)},j=$=>{const b=ca(t,$,l);f(b.selectedPointKey),x(b.selectedT)},z=()=>{c(L),f(p.selectedPointKey),x(p.selectedT)},R=t.kind==="split"?"分解":t.kind==="ramified"?"分岐":"不活性",i=t.kind==="split"?"is-exact":t.kind==="ramified"?"is-amber":"is-approx",r=O?t.orbits.find($=>$.orbitId===O)??null:null,e=d?d.x+o*d.y:null;return a.jsx("div",{className:"gp-root",children:a.jsxs(ia,{ariaLabel:"図 54.1 ガウス整数で素数はどう分かれるか",title:a.jsxs(a.Fragment,{children:["図 54.1　ガウス整数で素数はどう分かれるか（",a.jsx(s,{tex:`p=${t.p}`}),"）"]}),subtitle:"点を選ぶと、対応する根と単元倍の4点が一緒に光ります。",toolbar:a.jsxs("div",{className:"p3-toolbar",children:[a.jsxs("div",{className:"p3-toolbar-top",children:[a.jsxs("span",{className:"p3-toolbar-label",children:["素数 ",a.jsx(s,{tex:"p"})]}),a.jsxs("div",{className:"p3-toolbar-actions",children:[a.jsx("span",{className:`p3-kind-tag ${i}`,children:R}),a.jsx("button",{type:"button",className:"p3-chip-btn is-sm is-reset","aria-label":"リセット（p=5, 2+i, t=3）",title:"初期状態（p=5, 2+i, t=3）に戻す",onClick:z,children:"リセット"})]})]}),a.jsx("div",{className:"p3-btn-row",role:"group","aria-label":"素数 p の選択",children:V.map($=>a.jsx("button",{type:"button",className:`p3-chip-btn is-sm${t.p===$?" is-active":""}`,"aria-pressed":t.p===$,onClick:()=>k($),children:$},$))})]}),disclaimer:a.jsxs(a.Fragment,{children:["注記：本図は ",a.jsx(s,{tex:"p\\le 41"})," の具体計算の観察であり、証明の代わりにはなりません（分解法則の証明は本文 §54.1〜54.3）。ここで円上の点がないときに不活性といえるのは、ガウス整数環 ",a.jsx(s,{tex:"\\mathbb{Z}[i]"})," のイデアルがすべて単項だからです。一方、",a.jsx(s,{tex:"\\mathbb{Z}[\\sqrt{-5}]"})," では ",a.jsx(s,{tex:"3"})," は分解しますが、ノルム ",a.jsx(s,{tex:"3"})," の元はありません（本文 §54.3）。"]}),children:[a.jsxs(U,{placement:"top",ratio:"1:1",children:[a.jsxs(H,{heading:a.jsxs(a.Fragment,{children:["格子 ",a.jsx(s,{tex:"\\mathbb{Z}[i]"})," と円 ",a.jsx(s,{tex:`x^2+y^2=${t.p}`})]}),note:`同縮尺・${t.circlePoints.length} 点`,children:[a.jsx(fa,{analysis:t,selectedPoint:d,activeOrbitId:O,onSelectPoint:g}),a.jsx("div",{className:"gp-inspect-bar","aria-live":"polite",children:d?a.jsxs(a.Fragment,{children:[a.jsxs("span",{className:"p3-mono",children:["選択：",d.plainLabel,"（N=",d.norm,"）"]}),a.jsxs("span",{className:`gp-inspect-detail ${d.orbitId==="primary"?"is-primary":d.orbitId==="conjugate"?"is-rose":"is-amber"}`,children:["対応根 t=",d.rootT]})]}):a.jsxs(a.Fragment,{children:[a.jsx("span",{className:"p3-mono",children:"格子点：未選択"}),a.jsx("span",{className:"gp-inspect-detail is-violet",children:t.kind==="inert"?`x²+y²=${t.p} の整数解なし`:`t=${o} は非根`})]})}),a.jsxs("div",{className:"gp-legend-custom","aria-label":"左図の凡例",children:[t.kind==="split"&&t.primaryRep&&t.conjugateRep?a.jsxs(a.Fragment,{children:[a.jsxs("span",{className:"gp-legend-item",children:[a.jsx(Z,{kind:"circle",color:"var(--p3-primary)"}),a.jsxs("span",{children:[a.jsx(s,{tex:t.primaryRep.texLabel})," 系（4点）"]})]}),a.jsxs("span",{className:"gp-legend-item",children:[a.jsx(Z,{kind:"diamond",color:"var(--p3-rose)"}),a.jsxs("span",{children:[a.jsx(s,{tex:t.conjugateRep.texLabel})," 系（4点）"]})]})]}):t.kind==="ramified"?a.jsxs("span",{className:"gp-legend-item",children:[a.jsx(Z,{kind:"square",color:"var(--p3-amber)"}),a.jsxs("span",{children:[a.jsx(s,{tex:"1+i"})," 系（4点）"]})]}):a.jsxs("span",{className:"gp-legend-item",children:[a.jsx(Z,{kind:"circle",color:"var(--p3-muted)"}),a.jsxs("span",{children:[a.jsx(s,{tex:"\\mathbb{Z}[i]"})," の格子点"]})]}),a.jsxs("span",{className:"gp-legend-item",children:[a.jsx(Z,{kind:"dashed",color:t.kind==="inert"?"var(--p3-secondary)":"var(--p3-axis)"}),a.jsxs("span",{children:["円 ",a.jsx(s,{tex:`|z|=\\sqrt{${t.p}}`})]})]})]})]}),a.jsxs(H,{heading:a.jsxs(a.Fragment,{children:[a.jsx(s,{tex:`\\mathbb{F}_{${t.p}}`})," 上の ",a.jsx(s,{tex:`t\\mapsto t^2+1\\bmod ${t.p}`})]}),note:t.roots.length===2?"2 根":t.roots.length===1?"重根 1 つ":"根なし",children:[a.jsx(ga,{analysis:t,selectedT:o,onSelectT:j}),a.jsxs("div",{className:"gp-inspect-bar","aria-live":"polite",children:[a.jsxs("span",{className:"p3-mono",children:["t=",o,"：",o,"²+1 ≡ ",u.value," (mod ",t.p,")"]}),a.jsx("span",{className:`gp-inspect-detail ${u.orbitId==="primary"?"is-primary":u.orbitId==="conjugate"?"is-rose":u.orbitId==="ramified"?"is-amber":"is-violet"}`,children:u.isRoot?"根（≡ 0）":"非根（≠ 0）"})]}),a.jsxs("div",{className:"gp-legend-custom","aria-label":"右図の凡例",children:[t.kind==="split"&&t.primaryRep&&t.conjugateRep?a.jsxs(a.Fragment,{children:[a.jsxs("span",{className:"gp-legend-item",children:[a.jsx(Z,{kind:"circle",color:"var(--p3-primary)"}),a.jsxs("span",{children:["根 ",a.jsx(s,{tex:`t=${t.primaryRep.rootT}`})]})]}),a.jsxs("span",{className:"gp-legend-item",children:[a.jsx(Z,{kind:"diamond",color:"var(--p3-rose)"}),a.jsxs("span",{children:["根 ",a.jsx(s,{tex:`t=${t.conjugateRep.rootT}`})]})]})]}):t.kind==="ramified"?a.jsxs("span",{className:"gp-legend-item",children:[a.jsx(Z,{kind:"square",color:"var(--p3-amber)"}),a.jsxs("span",{children:["重根 ",a.jsx(s,{tex:"t=1"})]})]}):null,a.jsxs("span",{className:"gp-legend-item",children:[a.jsx(Z,{kind:"circle",color:"var(--p3-muted)"}),a.jsx("span",{children:"非根"})]}),a.jsxs("span",{className:"gp-legend-item",children:[a.jsx(Z,{kind:"ring",color:u.orbitId?N(u.orbitId):"var(--p3-violet)"}),a.jsx("span",{children:"選択中"})]})]})]})]}),a.jsxs(U,{placement:"bottom",ratio:"1:1",children:[a.jsxs("div",{className:"p3-card",children:[a.jsx("div",{className:"p3-subhead",children:a.jsxs("span",{children:["格子点と剰余 ",a.jsx(s,{tex:"t"})," の選択"]})}),a.jsxs("div",{className:"p3-control-block",children:[a.jsxs("div",{className:"p3-control-label",children:[a.jsx("span",{children:"円上の格子点"}),a.jsx("span",{className:"p3-mono",children:d?d.plainLabel:"未選択"})]}),t.orbits.length>0?t.orbits.map($=>{const b=$.orbitId==="primary"?"gp-chip-primary":$.orbitId==="conjugate"?"gp-chip-rose":"gp-chip-amber",_=$.orbitId==="primary"?"is-primary":$.orbitId==="conjugate"?"is-rose":"is-amber",F=$.orbitId==="primary"?"circle":$.orbitId==="conjugate"?"diamond":"square";return a.jsxs("div",{className:"gp-orbit-group",children:[a.jsxs("span",{className:`gp-orbit-label ${_}`,children:[a.jsx(Z,{kind:F,color:N($.orbitId)}),a.jsxs("span",{children:["t=",$.rootT]})]}),a.jsx("div",{className:"p3-btn-row",role:"group","aria-label":`軌道 ${$.rep.plainLabel} の格子点選択`,children:$.points.map(K=>{const S=(d==null?void 0:d.key)===K.key;return a.jsx("button",{type:"button",className:`p3-chip-btn is-sm ${b}${S?" is-active":""}`,"aria-pressed":S,onClick:()=>g(K),children:K.plainLabel},K.key)})})]},$.orbitId)}):a.jsxs("p",{className:"p3-help-note",children:[a.jsx(s,{tex:`x^2+y^2=${t.p}`})," の整数格子点はありません（0 点）。"]})]}),a.jsxs("div",{className:"p3-control-block",children:[a.jsxs("label",{htmlFor:n,className:"p3-control-label",children:[a.jsxs("span",{children:["剰余 ",a.jsx(s,{tex:`t\\in\\{0,\\dots,${t.p-1}\\}`})]}),a.jsxs("span",{className:"p3-mono",children:["t = ",o,"（",u.isRoot?"根":"非根","）"]})]}),a.jsx("input",{id:n,type:"range",className:"p3-slider",min:0,max:t.p-1,step:1,value:o,onChange:$=>j(Number.parseInt($.target.value,10))}),a.jsxs("div",{className:"p3-btn-row",role:"group","aria-label":"剰余 t の増減と代表選択",children:[a.jsx("button",{type:"button",className:"p3-chip-btn is-sm gp-action-btn",disabled:o<=0,"aria-label":"t を 1 減らす",onClick:()=>j(o-1),children:"−1"}),a.jsx("button",{type:"button",className:"p3-chip-btn is-sm gp-action-btn",disabled:o>=t.p-1,"aria-label":"t を 1 増やす",onClick:()=>j(o+1),children:"+1"}),a.jsx("button",{type:"button",className:`p3-chip-btn is-sm${o===0?" is-active":""}`,"aria-pressed":o===0,onClick:()=>j(0),children:"t=0（非根）"}),t.orbits.map($=>{const b=$.orbitId==="primary"?"gp-chip-primary":$.orbitId==="conjugate"?"gp-chip-rose":"gp-chip-amber";return a.jsxs("button",{type:"button",className:`p3-chip-btn is-sm ${b}${o===$.rootT?" is-active":""}`,"aria-pressed":o===$.rootT,onClick:()=>j($.rootT),children:["t=",$.rootT,"（",t.kind==="ramified"?"重根":"根","）"]},`rtbtn-${$.rootT}`)})]})]})]}),a.jsxs("div",{className:"p3-card",children:[a.jsxs("div",{className:"p3-subhead",children:[a.jsxs("span",{children:["分解結果（",a.jsx(s,{tex:"R=\\mathbb{Z}[i]"}),"）"]}),a.jsx("span",{className:`p3-kind-tag ${i}`,children:R})]}),a.jsxs("dl",{className:"p3-readout-list",children:[a.jsxs("div",{className:"p3-readout-row",children:[a.jsxs("dt",{className:"p3-readout-key",children:["指数と個数 ",a.jsx(s,{tex:"(e,f,g)"})]}),a.jsxs("dd",{className:"gp-math-flow",children:[a.jsx(s,{tex:`(e,f,g)=(${t.e},${t.f},${t.g}),`}),t.kind==="split"?a.jsxs(a.Fragment,{children:[a.jsx(s,{tex:"\\sum_{i=1}^{2}e_i f_i"}),a.jsx(s,{tex:`=1\\cdot 1+1\\cdot 1=${t.efgSum}`})]}):a.jsxs(a.Fragment,{children:[a.jsx(s,{tex:"\\sum_{i=1}^{1}e_i f_i"}),a.jsx(s,{tex:`=${t.e}\\cdot ${t.f}=${t.efgSum}`})]})]})]}),a.jsxs("div",{className:"p3-readout-row",children:[a.jsx("dt",{className:"p3-readout-key",children:"剰余環の分解"}),t.kind==="split"?a.jsxs("dd",{className:"gp-math-flow",children:[a.jsx(s,{tex:`\\mathbb{Z}[i]/${t.p}\\mathbb{Z}[i]`}),a.jsx(s,{tex:`\\cong \\mathbb{F}_{${t.p}}[T]/(T^2+1)`}),a.jsx(s,{tex:`\\cong \\mathbb{F}_{${t.p}}\\times\\mathbb{F}_{${t.p}}`})]}):t.kind==="ramified"?a.jsxs("dd",{className:"gp-math-flow is-amber",children:[a.jsx(s,{tex:"\\mathbb{Z}[i]/2\\mathbb{Z}[i]"}),a.jsx(s,{tex:"\\cong \\mathbb{F}_2[T]/((T-1)^2)"}),a.jsx(s,{tex:"\\cong \\mathbb{F}_2[\\varepsilon]/(\\varepsilon^2)"})]}):a.jsxs("dd",{className:"gp-math-flow",children:[a.jsx(s,{tex:`\\mathbb{Z}[i]/${t.p}\\mathbb{Z}[i]`}),a.jsx(s,{tex:`\\cong \\mathbb{F}_{${t.p}}[T]/(T^2+1)`}),a.jsx(s,{tex:`\\cong \\mathbb{F}_{${t.p}^2}`})]})]}),a.jsxs("div",{className:"p3-readout-row",children:[a.jsx("dt",{className:"p3-readout-key",children:"イデアル・元・ノルム"}),t.kind==="split"&&t.primaryRep&&t.conjugateRep?a.jsxs(a.Fragment,{children:[a.jsxs("dd",{className:"gp-math-flow",children:[a.jsx(s,{tex:`${t.p}R=(${t.primaryRep.texLabel})R`}),a.jsx(s,{tex:`\\cdot(${t.conjugateRep.texLabel})R`})]}),a.jsxs("dd",{className:"gp-math-flow",children:[a.jsx(s,{tex:`${t.p}=(${t.primaryRep.texLabel})(${t.conjugateRep.texLabel}),`}),a.jsx(s,{tex:`\\mathrm{N}(${t.p}R)=${t.p*t.p},`}),a.jsx(s,{tex:`\\mathrm{N}(\\mathfrak{p}_i)=${t.p}`})]})]}):t.kind==="ramified"?a.jsxs(a.Fragment,{children:[a.jsx("dd",{className:"gp-math-flow is-amber",children:a.jsx(s,{tex:"2R=\\bigl((1+i)R\\bigr)^2"})}),a.jsxs("dd",{className:"gp-math-flow",children:[a.jsx(s,{tex:"2=-i(1+i)^2,"}),a.jsx(s,{tex:"\\mathrm{N}(2R)=4,"}),a.jsx(s,{tex:"\\mathrm{N}\\bigl((1+i)R\\bigr)=2"})]}),a.jsxs("dd",{className:"gp-readout-note",children:["イデアルの等式では単元が吸収されますが、元の分解には単元 ",a.jsx(s,{tex:"-i"})," が付きます。"]})]}):a.jsxs(a.Fragment,{children:[a.jsxs("dd",{className:"gp-math-flow",children:[a.jsx(s,{tex:`${t.p}R`}),a.jsxs("span",{children:["は素イデアル（",a.jsx(s,{tex:`${t.p}`})," は素元）"]})]}),a.jsx("dd",{className:"gp-math-flow",children:a.jsx(s,{tex:`\\mathrm{N}(${t.p}R)=${t.p}^2=${t.p*t.p}`})})]})]}),a.jsxs("div",{className:"p3-readout-row is-highlight",children:[a.jsxs("dt",{className:"p3-readout-key",children:["選択中の対応 ",a.jsx(s,{tex:`(${t.p},${E(o)})`})]}),d&&r?a.jsxs(a.Fragment,{children:[a.jsxs("dd",{className:`gp-math-flow ${r.orbitId==="primary"?"is-primary":r.orbitId==="conjugate"?"is-rose":"is-amber"}`,children:[a.jsx(s,{tex:`${d.x}+${o}\\cdot${d.y<0?`(${d.y})`:d.y}=${e}`}),a.jsx(s,{tex:`\\equiv 0\\pmod{${t.p}}`})]}),a.jsxs("dd",{className:"gp-math-flow",children:[a.jsx(s,{tex:`\\mathfrak{p}_{${o}}=(${t.p},${E(o)})`}),a.jsx(s,{tex:`=(${d.texLabel})`}),d.key!==r.rep.key?a.jsx(s,{tex:`=(${r.rep.texLabel})`}):null]}),a.jsxs("dd",{className:"gp-readout-note",children:["対応代表 ",a.jsx(s,{tex:r.rep.texLabel}),"。",a.jsx(s,{tex:`i\\equiv ${o}`})," が成り立つのは素イデアル ",a.jsx(s,{tex:`\\mathfrak{p}_{${o}}`})," の剰余体 ",a.jsx(s,{tex:`R/\\mathfrak{p}_{${o}}\\cong\\mathbb{F}_{${t.p}}`})," です。"]})]}):a.jsxs(a.Fragment,{children:[a.jsxs("dd",{className:"gp-math-flow is-violet",children:[a.jsx(s,{tex:`(${t.p},${E(o)})`}),a.jsxs("span",{children:["は単位イデアル ",a.jsx(s,{tex:"R"})," です。"]})]}),t.kind==="inert"?a.jsxs("dd",{className:"gp-readout-note",children:["不活性な素イデアル ",a.jsx(s,{tex:`(${t.p})`})," とは異なります。"]}):null]})]})]})]})]})]})})}const ja=`# 第<!--chnum:prime-splitting-quadratic-->54<!--/chnum-->章 素イデアルの分岐・惰性と分解法則——2次体の分解条件と補助法$18480$

<!--ch:prime-ideal-factorization-->[第53章](./ch53-ideals-and-prime-ideal-factorization.md)<!--/ch-->では、代数体$K$の整数環$\\mathcal{O}_K$において任意の非零真イデアルが素イデアルの積へ順序を除き一意に分解されること（<!--ref:prime-ideal-factorization#thm-53-1|第{n}章 §{n}.2 定理 {n}.1-->[第53章 §53.2 定理 53.1](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-1)<!--/ref--> (1)）と、絶対ノルムの乗法性（<!--ref:prime-ideal-factorization#thm-53-2|§{n}.3 定理 {n}.2-->[§53.3 定理 53.2](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref--> (1)）を確立した。

では、ガウス整数環$\\mathbb{Z}[i]$で有理素数$p$が生成するイデアル$p\\mathbb{Z}[i]$はどう振る舞うだろうか。$3\\mathbb{Z}[i]$は素イデアルのまま残り、$5 = (2 + i)(2 - i)$に対する$5\\mathbb{Z}[i]$は相異なる$2$つの素イデアル$(2 + i)\\mathbb{Z}[i],\\ (2 - i)\\mathbb{Z}[i]$の積へ割れ、$2 = -i(1 + i)^2$に対する$2\\mathbb{Z}[i]$は単一の素イデアル$(1 + i)\\mathbb{Z}[i]$の平方になる。しかもこの違いは、合同式$T^2 + 1 \\equiv 0 \\pmod p$が法$p$で「根を持たない」「相異なる$2$根を持つ」「重根を持つ」という姿そのままに読み取れる。

$2$次体（$[K : \\mathbb{Q}] = 2$）ではこの$3$通り（不活性・分解・分岐）で尽きるが、一般の$n$次代数体では素因子の個数$g$・分岐指数$e_i$・剰余次数$f_i$が基本等式$\\sum_{i=1}^g e_i f_i = n$を満たす範囲で多様な分解を取り、$n \\ge 3$では同じ$p$の上に異なる$(e_i, f_i)$を持つ素イデアルも共存し得る。本章の問いは、この分解法則から一般の$2$次体$\\mathbb{Q}(\\sqrt{D})$における素数の振る舞いを決定したうえで、<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->の残差$R_{q_0}(x)$にどの素数冪の重みが生き残るかを特定することである。まず<!--ref:prime-splitting-quadratic#sec-54-1|§{n}.1-->[§54.1](#sec-54-1)<!--/ref-->で$\\mathbb{Z}[i]$の$p = 5, 3, 2$を手計算し、<!--ref:prime-splitting-quadratic#sec-54-2|§{n}.2-->[§54.2](#sec-54-2)<!--/ref-->で基本等式と単生成整数環$\\mathcal{O}_K = \\mathbb{Z}[\\theta]$の法$p$分解定理を証明する。続いて<!--ref:prime-splitting-quadratic#sec-54-3|§{n}.3-->[§54.3](#sec-54-3)<!--/ref-->で一般の$2$次体$\\mathbb{Q}(\\sqrt{D})$の分解法則を基本判別式$\\Delta$の記号$\\chi_\\Delta$によって決定し、<!--ref:prime-splitting-quadratic#sec-54-4|§{n}.4-->[§54.4](#sec-54-4)<!--/ref-->で素数$d \\equiv 7 \\pmod 8$の虚$2$次体$\\mathbb{Q}(\\sqrt{-d})$と補助法$q_0 = 18480 q'$（一般に$18480 \\mid q_0$）の合同条件が二次ひねり残差$R_{q_0}(x)$にどの素数冪を残すかを導く。ここで定める**不活性素数**と$1 - \\chi_{-d}(p^k)$の選別則は、第XIII部（<!--ch:inert-prime-divisibility-->[第67章](./ch67-cm-normal-form-and-inert-divisibility.md)<!--/ch-->・<!--ch:admissible-data-scales-->[第69章](./ch69-admissible-data-and-scale-parameters.md)<!--/ch-->）の付値下界および第XV部（<!--ch:main-inequality-->[第80章](./ch80-main-inequality-and-completion.md)<!--/ch-->）の残差計算へ直結する。

---

<a id="sec-54-1"></a>
## §54.1 ガウス整数環$\\mathbb{Z}[i]$における素数$5, 3, 2$の分解実験

::: prereq
### 準同型定理・極大イデアルと剰余環の体性 | <!--ref:polynomial-rings#prop-32-1|第{n}章 §{n}.2 命題 {n}.1-->[第32章 §32.2 命題 32.1](./ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref-->・<!--ref:polynomial-rings#lem-32-1|補題 {n}.1-->[補題 32.1](./ch32-ideals-and-polynomial-rings.md#lem-32-1)<!--/ref-->
環準同型の第一同型定理$R/\\ker\\varphi \\cong \\operatorname{Im}\\varphi$、および$R/I$が体であることと$I$が極大イデアルであることの同値性。

### 多項式環の一意分解と剰余環の要素数 | <!--ref:polynomial-rings#lem-32-2|第{n}章 §{n}.3 補題 {n}.2-->[第32章 §32.3 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref-->・<!--ref:polynomial-rings#thm-32-1|§{n}.4 定理 {n}.1-->[§32.4 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref-->
体上の$1$変数多項式環$\\mathbb{F}[T]$のベズーの等式・一意分解、および$\\mathbb{F}_p[T]/(P(T))$の要素数$p^{\\deg P}$。

### 有限体の素数べき位数と同型一意性 | <!--ref:finite-fields#prop-33-1|第{n}章 §{n}.1 命題 {n}.1-->[第33章 §33.1 命題 33.1](./ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref-->・<!--ref:finite-fields#thm-33-1|§{n}.3 定理 {n}.1-->[§33.3 定理 33.1](./ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref-->
有限体$F$が素数標数$p$と位数$p^r$を持ち、同じ位数$p^r$の有限体がすべて互いに同型であること。

### 整基底・素イデアル分解・中国剰余定理と絶対ノルム | <!--ref:number-fields#prop-52-1|第{n}章 §{n}.2 命題 {n}.1-->[第52章 §52.2 命題 52.1](./ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref-->・<!--ref:number-fields#thm-52-1|§{n}.3 定理 {n}.1-->[§52.3 定理 52.1](./ch52-number-fields-and-inert-primes.md#thm-52-1)<!--/ref-->・<!--ref:prime-ideal-factorization#thm-53-1|第{n}章 §{n}.2 定理 {n}.1-->[第53章 §53.2 定理 53.1](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-1)<!--/ref-->・<!--ref:prime-ideal-factorization#prop-53-1|命題 {n}.1-->[命題 53.1](./ch53-ideals-and-prime-ideal-factorization.md#prop-53-1)<!--/ref-->・<!--ref:prime-ideal-factorization#thm-53-2|§{n}.3 定理 {n}.2-->[§53.3 定理 53.2](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref-->
整数環$\\mathcal{O}_K$の自由$\\mathbb{Z}$-基底と$\\mathbb{Z}[i]$の単生成表示、素イデアル一意分解、中国剰余定理、および絶対ノルム$\\mathrm{N}(\\mathfrak{a}) = \\#(\\mathcal{O}_K/\\mathfrak{a})$の乗法性と単項イデアルのノルム公式。
:::

### ガウス整数環$\\mathbb{Z}[i]$における$p = 5, 3, 2$の手計算

$K = \\mathbb{Q}(i)$（$D = -1,\\ \\Delta = -4$）の整数環$\\mathcal{O}_K = \\mathbb{Z}[i] = \\{a + bi : a, b \\in \\mathbb{Z}\\}$（<!--ref:number-fields#thm-52-1|第{n}章 定理 {n}.1-->[第52章 定理 52.1](./ch52-number-fields-and-inert-primes.md#thm-52-1)<!--/ref-->）で$p = 5, 3, 2$を確かめよう。$\\mathbb{Z}[i]$の単元群は$\\mathbb{Z}[i]^\\times = \\{\\pm 1, \\pm i\\}$である（<!--ref:number-fields#prop-52-1|第{n}章 命題 {n}.1-->[第52章 命題 52.1](./ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref-->）。

任意の素数$p$について、$\\mathbb{Z}[i]/p\\mathbb{Z}[i]$と多項式剰余環$\\mathbb{F}_p[T]/(T^2 + 1)$の対応を直接確かめておく。写像

$$
\\begin{aligned}
\\psi_p\\colon \\mathbb{Z}[i] &\\to \\mathbb{F}_p[T]/(T^2 + 1), \\\\
\\psi_p(a + bi) &:= (\\overline{a} + \\overline{b}T) + (T^2 + 1)
\\end{aligned}
$$

は（$1, i$の表現の一意性から良定義であり）加法と単位元を保ち、$T^2 \\equiv -1 \\pmod{T^2 + 1}$より

$$
\\begin{aligned}
\\psi_p\\bigl((a + bi)(c + di)\\bigr)
&= \\bigl(\\overline{ac - bd} + \\overline{ad + bc}\\,T\\bigr) + (T^2 + 1) \\\\
&= (\\overline{a} + \\overline{b}T)(\\overline{c} + \\overline{d}T) + (T^2 + 1)
\\end{aligned}
$$

となって環準同型をなし、$T^2 + 1$で割った余りとして各剰余類に$1$次以下の代表$\\overline{a} + \\overline{b}T$が必ず取れるため全射である。また$\\deg(\\overline{a} + \\overline{b}T) < 2 = \\deg(T^2 + 1)$ゆえ$\\psi_p(a + bi) = 0 \\iff p \\mid a \\text{ かつ } p \\mid b \\iff a + bi \\in p\\mathbb{Z}[i]$となるから、<!--ref:polynomial-rings#prop-32-1|第{n}章 命題 {n}.1-->[第32章 命題 32.1](./ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref--> (1)より

$$
\\mathbb{Z}[i]/p\\mathbb{Z}[i] \\cong \\mathbb{F}_p[T]/(T^2 + 1)
$$

が成り立つ。それでは$p = 5, 3, 2$での挙動を比べよう。

1. **素数$p = 5$（分解と合同式の符号）**
   $5 = 2^2 + 1^2 = (2 + i)(2 - i)$より、単項イデアル$\\mathfrak{p}_1 := (2 + i)\\mathbb{Z}[i]$と$\\mathfrak{p}_2 := (2 - i)\\mathbb{Z}[i]$を考える。<!--ref:prime-ideal-factorization#thm-53-2|第{n}章 §{n}.3 定理 {n}.2-->[第53章 §53.3 定理 53.2](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref--> (2)から$\\mathrm{N}(\\mathfrak{p}_1) = \\mathrm{N}(\\mathfrak{p}_2) = 5$であり、素数位数の剰余環$\\mathbb{Z}[i]/\\mathfrak{p}_j \\cong \\mathbb{F}_5$は体ゆえ$\\mathfrak{p}_1, \\mathfrak{p}_2$は素イデアルである。さらに$(2 + i) + (2 - i) = 4$と$5$より$1 \\in \\mathfrak{p}_1 + \\mathfrak{p}_2$（互いに素）だから、中国剰余定理から$\\mathbb{Z}[i]/5\\mathbb{Z}[i] \\cong \\mathbb{F}_5 \\times \\mathbb{F}_5$および$5\\mathbb{Z}[i] = \\mathfrak{p}_1 \\mathfrak{p}_2$を得る。

   一方、$\\mathbb{F}_5[T]$で$T^2 + 1 = (T - 2)(T - 3)$と分解する。根$t = 2, 3$が$\\mathfrak{p}_1, \\mathfrak{p}_2$のどちらに対応するかを見ると、$i - 2 = -(2 - i)$かつ$i - 3 = (2 + i)(-1 + i)$、$2 + i = 5 + (i - 3)$であるから、

   $$
   \\begin{aligned}
   5\\mathbb{Z}[i] + (i - 2)\\mathbb{Z}[i] &= (2 - i)\\mathbb{Z}[i] = \\mathfrak{p}_2, \\\\
   5\\mathbb{Z}[i] + (i - 3)\\mathbb{Z}[i] &= (2 + i)\\mathbb{Z}[i] = \\mathfrak{p}_1
   \\end{aligned}
   $$

   となる<!--mn:mn-54-1-->。$i$の像が$t \\in \\mathbb{F}_5$に一致するのは、直積環$\\mathbb{Z}[i]/5\\mathbb{Z}[i]$全体ではなく、素イデアルごとの剰余体$\\mathbb{Z}[i]/(5, i - t) \\cong \\mathbb{F}_5$においてである。

   ::: margin mn-54-1 | 符号の向きと剰余体の区別 | 素イデアルごとの剰余体
   奇素数$p$が$p = (x_0 + iy_0)(x_0 - iy_0)$と分解する場合（$x_0, y_0 \\in \\mathbb{Z},\\ p \\nmid y_0$）、剰余体$\\mathbb{Z}[i]/(x_0 - iy_0) \\cong \\mathbb{F}_p$で$i$の像が$x_0 y_0^{-1} \\bmod p$に、剰余体$\\mathbb{Z}[i]/(x_0 + iy_0) \\cong \\mathbb{F}_p$で$-x_0 y_0^{-1} \\bmod p$に一致します。直積環$\\mathbb{Z}[i]/p\\mathbb{Z}[i]$全体では$i$がスカラー合同にはならず、各成分の剰余体での像を別々に表しています。
   :::

2. **素数$p = 3$（不活性）**
   $\\mathbb{F}_3[T]$で$T^2 + 1$は$T = 0, 1, 2$で値$1, 2, 2 \\ne 0$をとるため、<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)より$\\mathbb{F}_3$上既約である。したがって先に導いた同型$\\psi_3$から$\\mathbb{Z}[i]/3\\mathbb{Z}[i] \\cong \\mathbb{F}_3[T]/(T^2 + 1) \\cong \\mathbb{F}_9$は体となり、<!--ref:polynomial-rings#lem-32-1|第{n}章 補題 {n}.1-->[第32章 補題 32.1](./ch32-ideals-and-polynomial-rings.md#lem-32-1)<!--/ref--> (2)より$3\\mathbb{Z}[i]$自身が極大イデアル（よって素イデアル）で$\\mathrm{N}(3\\mathbb{Z}[i]) = 9$となる。

   幾何学的に見ると、$x^2 + y^2 = 3$に整数格子点が存在しないことと$3$の不活性が対応しているが、「不活性ならばノルム$\\pm p$の元が存在しない」ことは一般の$2$次体で成り立つ一方、この例で逆向きの「ノルム$3$の元が存在しないならば（分岐もしないため）不活性になる」と言える方向に、$\\mathbb{Z}[i]$のすべてのイデアルが単項イデアルであるという特殊な性質（<!--ch:dedekind-hecke-->[第56章](./ch56-dedekind-zeta-and-hecke-l-functions.md)<!--/ch-->で証明する）を使っている。実際、<!--ref:prime-splitting-quadratic#sec-54-3|§{n}.3-->[§54.3](#sec-54-3)<!--/ref-->で見る$\\mathbb{Z}[\\sqrt{-5}]$では$x^2 + 5y^2 = 3$に整数解がないにもかかわらず$3$は非単項素イデアルの積へ分解する。

3. **素数$p = 2$（分岐）**
   $2 = (1 + i)(1 - i)$において$1 - i = -i(1 + i)$と単元$-i \\in \\mathbb{Z}[i]^\\times$で結ばれるため、元としての分解は単元を伴う$2 = -i(1 + i)^2$である一方、イデアルとしては単元が吸収されて

   $$
   2\\mathbb{Z}[i] = \\bigl((1 + i)\\mathbb{Z}[i]\\bigr)^2
   $$

   となる（$\\mathrm{N}\\bigl((1 + i)\\mathbb{Z}[i]\\bigr) = 2$より$(1 + i)\\mathbb{Z}[i]$は素イデアル）。対応して$\\mathbb{F}_2[T]$で$T^2 + 1 = (T - 1)^2$は重根$t = 1$を持ち、$\\mathbb{Z}[i]/2\\mathbb{Z}[i] \\cong \\mathbb{F}_2[T]/((T - 1)^2) \\cong \\mathbb{F}_2[\\varepsilon]/(\\varepsilon^2)$（$\\varepsilon = (1 + i) + 2\\mathbb{Z}[i] \\ne 0,\\ \\varepsilon^2 = 0$）は零因子を含む。

<a id="fig-54-01"></a>
::: figure fig-54-01 対話型図解 54.1：ガウス整数で素数はどう分かれるか
素数$p \\le 41$を切り替え、左図のノルム円$x^2 + y^2 = p$上の単元倍$4$点軌道と、右図の$t \\mapsto (t^2 + 1) \\bmod p$の根の個数（$2$根・重根$1$つ・根なし）がどう連動するかを観察しよう。点や剰余$t$を選ぶと、根$t$に対応する$(p, i - t)$は対応軌道の素イデアルに一致し、非根の$t$では単位イデアル$\\mathbb{Z}[i]$になることが下の分解結果で確認できる。
:::

---

<a id="sec-54-2"></a>
## §54.2 分岐指数・剰余次数の基本等式と単生成整環の分解定理

::: prereq
### 準同型定理と多項式環のベズーの等式・剰余体の位数 | <!--ref:polynomial-rings#prop-32-1|第{n}章 §{n}.2 命題 {n}.1-->[第32章 §32.2 命題 32.1](./ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref-->・<!--ref:polynomial-rings#lem-32-1|補題 {n}.1-->[補題 32.1](./ch32-ideals-and-polynomial-rings.md#lem-32-1)<!--/ref-->・<!--ref:polynomial-rings#lem-32-2|§{n}.3 補題 {n}.2-->[§32.3 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref-->・<!--ref:polynomial-rings#thm-32-1|§{n}.4 定理 {n}.1-->[§32.4 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref-->
第一同型定理、剰余環の体性と極大イデアルの同値性、$\\mathbb{F}_p[T]$のベズーの等式、および$\\mathbb{F}_p[T]/(\\overline{P}(T))$の要素数$p^{\\deg\\overline{P}}$。

### 有限体の標数と同位数有限体の一意性 | <!--ref:finite-fields#prop-33-1|第{n}章 §{n}.1 命題 {n}.1-->[第33章 §33.1 命題 33.1](./ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref-->・<!--ref:finite-fields#thm-33-1|§{n}.3 定理 {n}.1-->[§33.3 定理 33.1](./ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref-->
有限体の素数標数$p$と、同じ要素数$p^d$をもつ有限体の同型一意性$\\mathbb{F}_{p^d}$。

### 代数的整数の最小多項式・整基底と素イデアル分解・絶対ノルム | <!--ref:number-fields#lem-52-1|第{n}章 §{n}.1 補題 {n}.1-->[第52章 §52.1 補題 52.1](./ch52-number-fields-and-inert-primes.md#lem-52-1)<!--/ref-->・<!--ref:number-fields#prop-52-1|§{n}.2 命題 {n}.1-->[§52.2 命題 52.1](./ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref-->・<!--ref:prime-ideal-factorization#lem-53-1|第{n}章 §{n}.1 補題 {n}.1-->[第53章 §53.1 補題 53.1](./ch53-ideals-and-prime-ideal-factorization.md#lem-53-1)<!--/ref-->・<!--ref:prime-ideal-factorization#thm-53-1|§{n}.2 定理 {n}.1-->[§53.2 定理 53.1](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-1)<!--/ref-->・<!--ref:prime-ideal-factorization#thm-53-2|§{n}.3 定理 {n}.2-->[§53.3 定理 53.2](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref-->
$m_\\theta(T) \\in \\mathbb{Z}[T]$、加法群としての$\\mathcal{O}_K \\cong \\mathbb{Z}^n$、非零素イデアルの極大性、素イデアル一意分解および絶対ノルムの乗法性。
:::

前節で計算した$\\mathbb{Z}[i]$の$3$つの素数$p = 5, 3, 2$を並べてみよう。$p = 5$はノルム$5^1$の相異なる素イデアル$2$個へ割れ（$1 \\cdot 1 + 1 \\cdot 1 = 2$）、$p = 3$はノルム$3^2$の素イデアル$1$個のまま残り（$1 \\cdot 2 = 2$）、$p = 2$はノルム$2^1$の素イデアルの$2$乗になった（$2 \\cdot 1 = 2$）。どの素数でも「各素因子の重複度$\\times$剰余体の次数」の総和が$[\\mathbb{Q}(i) : \\mathbb{Q}] = 2$に揃っている。この$2$つの不変量を一般の$n$次代数体で定式化しよう。

<a id="def-54-1"></a>
> **定義 54.1（素数上の素イデアル・分岐指数・剰余次数・分解・不活性・分岐）**
> $n := [K : \\mathbb{Q}]$次の代数体$K$とその整数環$\\mathcal{O}_K$、および有理素数$p \\in \\mathcal{P}$を考える。
>
> 1. **非零素イデアルの下への交わりと「上にある」関係**
>    $\\mathcal{O}_K$の非零素イデアル$\\mathfrak{p}$に対して、有限体$\\mathcal{O}_K/\\mathfrak{p}$の標数（<!--ref:finite-fields#prop-33-1|第{n}章 命題 {n}.1-->[第33章 命題 33.1](./ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref--> (2)）は唯一の素数$p$に定まり、$\\mathfrak{p} \\cap \\mathbb{Z} = p\\mathbb{Z}$が成り立つ。このとき「$\\mathfrak{p}$は$p$の**上にある**（lie above $p$）」または「$p$は$\\mathfrak{p}$の下にある」という。これは$p\\mathcal{O}_K \\subseteq \\mathfrak{p}$（つまり$p\\mathcal{O}_K$の素因子に$\\mathfrak{p}$が現れること）と同値である。
> 2. **分岐指数と剰余次数**
>    非零真イデアル$p\\mathcal{O}_K$の素イデアル分解（<!--ref:prime-ideal-factorization#thm-53-1|第{n}章 §{n}.2 定理 {n}.1-->[第53章 §53.2 定理 53.1](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-1)<!--/ref--> (1)）を
>
>    $$
>    p\\mathcal{O}_K = \\mathfrak{p}_1^{e_1} \\mathfrak{p}_2^{e_2} \\cdots \\mathfrak{p}_g^{e_g} \\qquad (g \\ge 1,\\ e_i \\in \\mathbb{N})
>    $$
>
>    と表す（$\\mathfrak{p}_1, \\dots, \\mathfrak{p}_g$は相異なる素イデアル）。各$i \\in \\{1, \\dots, g\\}$に対して、指数$e(\\mathfrak{p}_i/p) := e_i \\in \\mathbb{N}$を**分岐指数**（ramification index）、剰余体$\\mathcal{O}_K/\\mathfrak{p}_i$の素体$\\mathbb{F}_p$上の拡大次数
>
>    $$
>    f(\\mathfrak{p}_i/p) := f_i := [\\mathcal{O}_K/\\mathfrak{p}_i : \\mathbb{F}_p] \\in \\mathbb{N}
>    $$
>
>    （すなわち$\\mathrm{N}(\\mathfrak{p}_i) = \\#(\\mathcal{O}_K/\\mathfrak{p}_i) = p^{f_i}$）を**剰余次数**（または**惰性次数**、inertia degree）という。
> 3. **分岐・不分岐・完全分解・不活性**
>    素数$p$（およびイデアル$p\\mathcal{O}_K$）の代表的な振る舞いを次のように定める。$n = 2$の$2$次体では分岐・完全分解・不活性の$3$通りで尽くされるが、$n \\ge 3$の高次代数体では、不分岐でも完全分解・不活性以外の部分的な分解があり得るほか、分岐に含まれる中でも$e_i = 1$の素因子と$e_i \\ge 2$の素因子の混在があり得る。
>    - **分岐**（ramified）：ある$i$で$e_i \\ge 2$となるときをいう（すべての$e_i = 1$のとき**不分岐** unramified という）。
>    - **完全分解**（split completely）：$g = n$かつすべての$i$で$e_i = f_i = 1$となるときをいう（$2$次体では単に**分解する** split という）。
>    - **不活性**（inert）：$g = 1$、$e_1 = 1$、かつ$f_1 = n$となるとき、すなわち**分岐せずに$p\\mathcal{O}_K$が素イデアルのまま残る**ときをいう。

$p\\mathcal{O}_K$が常に非零真イデアルであることは、もし$p\\mathcal{O}_K = \\mathcal{O}_K$なら$p \\in \\mathcal{O}_K^\\times$となって<!--ref:number-fields#prop-52-1|第{n}章 命題 {n}.1-->[第52章 命題 52.1](./ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref--> (1)の$\\mathrm{N}_{K/\\mathbb{Q}}(p) = p^n = \\pm 1$に反することから従う。また$\\mathfrak{p} \\cap \\mathbb{Z} = p\\mathbb{Z} \\implies p\\mathcal{O}_K \\subseteq \\mathfrak{p}$は明らかであり、逆に$p\\mathcal{O}_K \\subseteq \\mathfrak{p}$なら$p \\in \\mathfrak{p} \\cap \\mathbb{Z} \\subsetneq \\mathbb{Z}$（$1 \\notin \\mathfrak{p}$）から極大イデアル$p\\mathbb{Z}$と一致して$\\mathfrak{p} \\cap \\mathbb{Z} = p\\mathbb{Z}$となる。さらに$\\mathfrak{p}_1^{e_1}\\cdots\\mathfrak{p}_g^{e_g} = p\\mathcal{O}_K \\subseteq \\mathfrak{p}$のとき$\\mathfrak{p}$の素イデアル性からある$\\mathfrak{p}_i \\subseteq \\mathfrak{p}$が存在し、<!--ref:prime-ideal-factorization#lem-53-1|第{n}章 補題 {n}.1-->[第53章 補題 53.1](./ch53-ideals-and-prime-ideal-factorization.md#lem-53-1)<!--/ref--> (2)の極大性から$\\mathfrak{p}_i = \\mathfrak{p}$が従う。

なお、**惰性次数**（剰余次数）$f_i$は分解や分岐を含むどの素因子$\\mathfrak{p}_i$にも定まる拡大次数の**数**（$f_i \\in \\mathbb{N}$）であるのに対し、**不活性**（inert）は$g = 1,\\ e_1 = 1$でその数が$f_1 = n$をとる（$p\\mathcal{O}_K$が素イデアルのまま残る）という分解の**場合**を指す。また、相異なる素イデアルの個数$g$だけを見て不活性と分岐を混同してはならない<!--mn:mn-54-2-->。$2$次体の$\\mathbb{Z}[i]$で$p = 3$と$p = 2$はどちらも$g = 1$だが、前者は$(e, f) = (1, 2)$（不活性）、後者は$(e, f) = (2, 1)$（分岐）である。

::: margin mn-54-2 | 個数だけでは区別できない | 不活性と分岐を混同してはならない
不活性は「$g = 1$」ではなく「$e_1 = 1$かつ$f_1 = n$」、つまり分岐せず素イデアルのまま残ることを指します。分岐指数$e_i$はイデアル分解の重複度、剰余次数$f_i$は剰余体の拡大次数を測る不変量です。
:::

---

### 基本等式と単生成整数環の分解定理

整数環が$1$つの元$\\theta$の多項式で$\\mathcal{O}_K = \\mathbb{Z}[\\theta]$と書けるとき（**単生成** monogenic という）、素数$p$の分解は最小多項式の法$p$での因数分解に完全に翻訳される。これはクンマーの円分整数の仕事とデデキントのイデアル論（[\`[IdealHist]\`](../references/bibliography.md#bib-idealhist)）を現代の商環の言葉で定式化した**デデキント＝クンマーの分解定理**であり、ミルンの講義録[\`[Milne20]\`](../references/bibliography.md#bib-milne20) Theorem 3.41 に対応する結果をここで完全証明する。

<a id="thm-54-1"></a>
> **定理 54.1（基本等式$\\sum e_i f_i = [K : \\mathbb{Q}]$と単生成整数環の分解定理）**
> $K$を拡大次数$n := [K : \\mathbb{Q}]$の代数体、$\\mathcal{O}_K$をその整数環、$p \\in \\mathcal{P}$を素数とする。
>
> 1. **基本等式（任意の代数体）**
>    $p\\mathcal{O}_K = \\mathfrak{p}_1^{e_1} \\cdots \\mathfrak{p}_g^{e_g}$を素イデアル分解、$f_i := [\\mathcal{O}_K/\\mathfrak{p}_i : \\mathbb{F}_p]$を剰余次数とするとき、
>
>    $$
>    \\sum_{i=1}^g e_i f_i = [K : \\mathbb{Q}] = n
>    $$
>
>    が成り立つ。
> 2. **単生成整数環の分解定理（$\\mathcal{O}_K = \\mathbb{Z}[\\theta]$のもとで）**
>    ある元$\\theta \\in \\mathcal{O}_K$が存在して$\\mathcal{O}_K = \\mathbb{Z}[\\theta]$と書けるとし、$\\theta$の$\\mathbb{Q}$上のモニック最小多項式を$f(T) \\in \\mathbb{Z}[T]$（$\\deg f = n$）とおく。$f(T)$を法$p$へ還元した多項式$\\overline{f}(T) \\in \\mathbb{F}_p[T]$の相異なるモニック既約因子分解を
>
>    $$
>    \\overline{f}(T) = \\overline{P}_1(T)^{\\varepsilon_1} \\overline{P}_2(T)^{\\varepsilon_2} \\cdots \\overline{P}_r(T)^{\\varepsilon_r} \\qquad (\\varepsilon_i \\in \\mathbb{N})
>    $$
>
>    とし、$d_i := \\deg \\overline{P}_i$とおく。各$\\overline{P}_i(T)$をモニック多項式$P_i(T) \\in \\mathbb{Z}[T]$に持ち上げてイデアル
>
>    $$
>    \\mathfrak{p}_i := p\\mathcal{O}_K + P_i(\\theta)\\mathcal{O}_K
>    $$
>
>    を定めると、次がすべて成り立つ。
>    - (a) 環同型$\\mathcal{O}_K/p\\mathcal{O}_K \\cong \\mathbb{F}_p[T]/(\\overline{f}(T))$が成り立つ。
>    - (b) 各$\\mathfrak{p}_i$は$P_i$の選び方に依らない$\\mathcal{O}_K$の非零素イデアルで、$\\mathfrak{p}_1, \\dots, \\mathfrak{p}_r$は互いに相異なる。また$\\mathcal{O}_K/\\mathfrak{p}_i \\cong \\mathbb{F}_p[T]/(\\overline{P}_i(T)) \\cong \\mathbb{F}_{p^{d_i}}$ゆえ$f_i = d_i$かつ$\\mathrm{N}(\\mathfrak{p}_i) = p^{d_i}$である。
>    - (c) $p\\mathcal{O}_K = \\mathfrak{p}_1^{\\varepsilon_1} \\mathfrak{p}_2^{\\varepsilon_2} \\cdots \\mathfrak{p}_r^{\\varepsilon_r}$が成り立ち、$g = r$および$e_i = \\varepsilon_i$である。

**証明.** **(1)** <!--ref:number-fields#prop-52-1|第{n}章 命題 {n}.1-->[第52章 命題 52.1](./ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref--> (3)より加法群として$\\mathcal{O}_K \\cong \\mathbb{Z}^n$であり$p\\mathcal{O}_K$が$(p\\mathbb{Z})^n$に対応するから、$\\mathrm{N}(p\\mathcal{O}_K) = p^n$である。一方<!--ref:prime-ideal-factorization#thm-53-2|第{n}章 §{n}.3 定理 {n}.2-->[第53章 §53.3 定理 53.2](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref--> (1)の絶対ノルムの乗法性と$\\mathrm{N}(\\mathfrak{p}_i) = p^{f_i}$より

$$
\\begin{aligned}
p^n &= \\mathrm{N}(p\\mathcal{O}_K) \\\\
&= \\prod_{i=1}^g \\mathrm{N}(\\mathfrak{p}_i)^{e_i} \\\\
&= \\prod_{i=1}^g \\bigl(p^{f_i}\\bigr)^{e_i} = p^{\\sum_{i=1}^g e_i f_i}
\\end{aligned}
$$

となり、$p \\ge 2$のべき指数を比較して$\\sum_{i=1}^g e_i f_i = n$を得る。

**(2)** <!--ref:number-fields#lem-52-1|第{n}章 補題 {n}.1-->[第52章 補題 52.1](./ch52-number-fields-and-inert-primes.md#lem-52-1)<!--/ref--> (2)の分母払いから$K$は$\\mathcal{O}_K$の$\\mathbb{Q}$-線形包であるため、$\\mathcal{O}_K = \\mathbb{Z}[\\theta]$より$K = \\mathbb{Q}(\\theta)$が従う。また$\\theta \\in \\mathcal{O}_K$ゆえ同補題(3)から最小多項式$f(T)$は$f(T) \\in \\mathbb{Z}[T]$であり、<!--ref:number-fields#sec-52-1|第{n}章 §{n}.1-->[第52章 §52.1](./ch52-number-fields-and-inert-primes.md#sec-52-1)<!--/ref-->の$\\mathbb{Q}$-基底$(1, \\theta, \\dots, \\theta^{\\deg f - 1})$より$\\deg f = [K : \\mathbb{Q}] = n$である。

**(a) 商環の同型.**
代入準同型$\\mathrm{ev}_\\theta\\colon \\mathbb{Z}[T] \\to \\mathcal{O}_K$（$g(T) \\mapsto g(\\theta)$）は仮定$\\mathcal{O}_K = \\mathbb{Z}[\\theta]$より全射である。任意の$u \\in \\mathbb{Z}[T]$を$f \\in \\mathbb{Z}[T]$で割るとき、$f$はモニックなので最高次項を消す際に先頭係数で割っても分母が出ず、$u = qf + r$（$q, r \\in \\mathbb{Z}[T],\\ \\deg r < n$）と書け、$u(\\theta) = 0 \\implies r(\\theta) = 0 \\implies r = 0$（$f$の最小性）より$\\ker(\\mathrm{ev}_\\theta) = f(T)\\mathbb{Z}[T]$となる。したがって射影との合成$\\phi\\colon \\mathbb{Z}[T] \\twoheadrightarrow \\mathcal{O}_K/p\\mathcal{O}_K$は核$\\ker\\phi = p\\mathbb{Z}[T] + f(T)\\mathbb{Z}[T]$を持つ。係数還元$\\mathbb{Z}[T] \\twoheadrightarrow \\mathbb{F}_p[T]/(\\overline{f}(T))$も同じ核を持つため、<!--ref:polynomial-rings#prop-32-1|第{n}章 命題 {n}.1-->[第32章 命題 32.1](./ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref--> (1)から環同型

$$
\\begin{aligned}
\\Phi\\colon \\mathcal{O}_K/p\\mathcal{O}_K &\\xrightarrow{\\sim} \\mathbb{F}_p[T]/(\\overline{f}(T)), \\\\
\\Phi\\bigl(g(\\theta) + p\\mathcal{O}_K\\bigr) &:= \\overline{g}(T) + (\\overline{f}(T))
\\end{aligned}
$$

を得る。

**(b) 素イデアル性・次数・相異性.**
同型$\\Phi$は商イデアル$\\mathfrak{p}_i / p\\mathcal{O}_K$を$\\overline{P}_i(T) + (\\overline{f}(T))$が生成するイデアルへ写すため、$\\mathfrak{p}_i$は持ち上げ$P_i$に依らない。$\\overline{P}_i \\mid \\overline{f}$より合成全射$\\mathcal{O}_K \\twoheadrightarrow \\mathbb{F}_p[T]/(\\overline{f}(T)) \\twoheadrightarrow \\mathbb{F}_p[T]/(\\overline{P}_i(T))$の核は$\\mathfrak{p}_i$であり、準同型定理から$\\mathcal{O}_K/\\mathfrak{p}_i \\cong \\mathbb{F}_p[T]/(\\overline{P}_i(T))$を得る。$\\overline{P}_i$は既約ゆえ$\\mathbb{F}_p[T]/(\\overline{P}_i(T))$は体（よって<!--ref:polynomial-rings#lem-32-1|第{n}章 補題 {n}.1-->[第32章 補題 32.1](./ch32-ideals-and-polynomial-rings.md#lem-32-1)<!--/ref--> (2)より$\\mathfrak{p}_i$は極大イデアル、とくに非零素イデアル）であり、<!--ref:polynomial-rings#thm-32-1|第{n}章 定理 {n}.1-->[第32章 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (1)から元の個数は$\\#\\bigl(\\mathbb{F}_p[T]/(\\overline{P}_i(T))\\bigr) = p^{d_i}$となる。さらに<!--ref:finite-fields#thm-33-1|第{n}章 定理 {n}.1-->[第33章 定理 33.1](./ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref--> (3)の同位数有限体の一意性より$\\mathcal{O}_K/\\mathfrak{p}_i \\cong \\mathbb{F}_p[T]/(\\overline{P}_i(T)) \\cong \\mathbb{F}_{p^{d_i}}$となり、$f_i = d_i$かつ$\\mathrm{N}(\\mathfrak{p}_i) = p^{d_i}$である。

$i \\ne j$のとき$\\gcd(\\overline{P}_i, \\overline{P}_j) = 1$ゆえ<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (3)のベズーの等式より$\\overline{A}\\overline{P}_i + \\overline{B}\\overline{P}_j = 1$が成り立つ。$\\Phi^{-1}$で$\\mathcal{O}_K/p\\mathcal{O}_K$へ戻して$1$の代表元を比較すれば$1 \\in A(\\theta)P_i(\\theta) + B(\\theta)P_j(\\theta) + p\\mathcal{O}_K \\subseteq \\mathfrak{p}_i + \\mathfrak{p}_j$となり、$\\mathfrak{p}_i + \\mathfrak{p}_j = \\mathcal{O}_K$とくに$\\mathfrak{p}_i \\ne \\mathfrak{p}_j$を得る。

**(c) 積の包含と指数の一致.**
$\\mathfrak{b} := \\prod_{i=1}^r \\mathfrak{p}_i^{\\varepsilon_i}$とおく。各$\\mathfrak{p}_i = p\\mathcal{O}_K + P_i(\\theta)\\mathcal{O}_K$の積を展開すると、因子$p$を$1$つ以上含む項は$p\\mathcal{O}_K$に属する。残る$\\prod_{i=1}^r P_i(\\theta)^{\\varepsilon_i}$も、$\\overline{f} = \\prod_{i=1}^r \\overline{P}_i^{\\varepsilon_i}$より$\\prod_{i=1}^r P_i(T)^{\\varepsilon_i} - f(T) \\in p\\mathbb{Z}[T]$へ$T = \\theta$を代入して$f(\\theta) = 0$を使えば$p\\mathcal{O}_K$に属するから、$\\mathfrak{b} \\subseteq p\\mathcal{O}_K$である。

一方、<!--ref:prime-ideal-factorization#thm-53-2|第{n}章 §{n}.3 定理 {n}.2-->[第53章 §53.3 定理 53.2](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref--> (1)の絶対ノルムの乗法性と$\\sum_{i=1}^r \\varepsilon_i d_i = \\deg \\overline{f} = n$より、

$$
\\begin{aligned}
\\mathrm{N}(\\mathfrak{b})
&= \\prod_{i=1}^r \\mathrm{N}(\\mathfrak{p}_i)^{\\varepsilon_i} \\\\
&= \\prod_{i=1}^r p^{d_i \\varepsilon_i} \\\\
&= p^{\\sum_{i=1}^r \\varepsilon_i d_i} = p^n = \\mathrm{N}(p\\mathcal{O}_K)
\\end{aligned}
$$

が成り立つ<!--mn:mn-54-3-->。包含$\\mathfrak{b} \\subseteq p\\mathcal{O}_K$が誘導する全射写像$\\mathcal{O}_K/\\mathfrak{b} \\twoheadrightarrow \\mathcal{O}_K/p\\mathcal{O}_K$は要素数が等しい有限集合間の全射であるため全単射となり、$\\mathfrak{b} = p\\mathcal{O}_K$を得る。素イデアル一意分解から$g = r$かつ$e_i = \\varepsilon_i$が確定する。$\\blacksquare$

::: margin mn-54-3 | 有限商の要素数比較 | 要素数が等しい有限集合間の全射
逆包含$p\\mathcal{O}_K \\subseteq \\mathfrak{b}$を多項式から直接示す代わりに、絶対ノルム（商の元の個数）がともに$p^n$で一致することを用いると、$\\mathfrak{b} \\subseteq p\\mathcal{O}_K$から直ちに$\\mathfrak{b} = p\\mathcal{O}_K$が得られます。
:::

単生成仮定$\\mathcal{O}_K = \\mathbb{Z}[\\theta]$の役割に注意しよう。選んだ元$\\theta \\in \\mathcal{O}_K$（$K = \\mathbb{Q}(\\theta)$）が整数環全体を生成しないとき、指数$[\\mathcal{O}_K : \\mathbb{Z}[\\theta]]$を素数$p$が割り切るならば、最小多項式の法$p$分解が$p\\mathcal{O}_K$の素イデアル分解を与えるとは保証されない（前章<!--ex:prime-ideal-factorization#exr-53-2|第{n}章 問題 {n}.2-->[第53章 問題 53.2](../exercises/ex53.md#exr-53-2)<!--/ex-->や本章<!--ex:prime-splitting-quadratic#exr-54-2|問題 {n}.2-->[問題 54.2](../exercises/ex54.md#exr-54-2)<!--/ex--> (2)でそのずれを直接確かめる）。幸い、次節のすべての$2$次体（<!--ref:number-fields#thm-52-1|第{n}章 定理 {n}.1-->[第52章 定理 52.1](./ch52-number-fields-and-inert-primes.md#thm-52-1)<!--/ref-->）と<!--ref:cm-fields-inert-primes#sec-55-2|第{n}章 §{n}.2-->[第55章 §55.2](./ch55-cm-fields-and-inert-primes.md#sec-55-2)<!--/ref-->の円分体では整数環が単生成になり、定理 54.1 (2)をそのまま適用できる。

---

<a id="sec-54-3"></a>
## §54.3 基本判別式$\\Delta$と2次体の分解法則

::: prereq
### 2次多項式の既約判定 | <!--ref:polynomial-rings#lem-32-2|第{n}章 §{n}.3 補題 {n}.2-->[第32章 §32.3 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref-->
体上の$2$次多項式が既約であることと体内に根を持たないことの同値性。

### ルジャンドル記号の定義と相互法則 | <!--ref:gauss-sums-functional-eq#def-48-2|第{n}章 §{n}.2 定義 {n}.2-->[第48章 §48.2 定義 48.2](./ch48-gauss-sums-and-functional-equation.md#def-48-2)<!--/ref-->・<!--ref:gauss-sums-functional-eq#thm-48-2|定理 {n}.2-->[定理 48.2](./ch48-gauss-sums-and-functional-equation.md#thm-48-2)<!--/ref-->
奇素数法におけるルジャンドル記号$\\left(\\frac{a}{p}\\right)$の定義（定理 54.2 で使用）と、例$\\mathbb{Q}(\\sqrt{-3})$の検算で用いる補充法則・相互法則。

### 2次体の整数環と素イデアル分解・中国剰余定理 | <!--ref:number-fields#thm-52-1|第{n}章 §{n}.3 定理 {n}.1-->[第52章 §52.3 定理 52.1](./ch52-number-fields-and-inert-primes.md#thm-52-1)<!--/ref-->・<!--ref:prime-ideal-factorization#thm-53-1|第{n}章 §{n}.2 定理 {n}.1-->[第53章 §53.2 定理 53.1](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-1)<!--/ref-->・<!--ref:prime-ideal-factorization#prop-53-1|命題 {n}.1-->[命題 53.1](./ch53-ideals-and-prime-ideal-factorization.md#prop-53-1)<!--/ref-->
無平方整数$D$と基本判別式$\\Delta$による$\\mathcal{O}_{\\mathbb{Q}(\\sqrt{D})} = \\mathbb{Z}[\\omega]$の単生成表示、素イデアル分解の一意性、および中国剰余定理。

### 単生成整数環の分解定理 | <!--ref:prime-splitting-quadratic#thm-54-1|§{n}.2 定理 {n}.1-->[§54.2 定理 54.1](#thm-54-1)<!--/ref-->
$\\mathcal{O}_K = \\mathbb{Z}[\\theta]$において最小多項式の法$p$既約分解から$p\\mathcal{O}_K$の素イデアル分解と剰余環を決定する定理。
:::

前節の<!--ref:prime-splitting-quadratic#thm-54-1|定理 {n}.1-->[定理 54.1](#thm-54-1)<!--/ref--> (2)により、整数環が単生成$\\mathcal{O}_K = \\mathbb{Z}[\\theta]$であれば、素数$p$の分解は$\\theta$の最小多項式を法$p$で既約分解するだけで決定できることが分かった。無平方整数$D \\in \\mathbb{Z} \\setminus \\{0, 1\\}$に対する$2$次体$K := \\mathbb{Q}(\\sqrt{D})$はすべて単生成整数環$\\mathcal{O}_K = \\mathbb{Z}[\\omega]$を持つが、<!--ref:number-fields#thm-52-1|第{n}章 定理 {n}.1-->[第52章 定理 52.1](./ch52-number-fields-and-inert-primes.md#thm-52-1)<!--/ref--> (2)で見た通り生成元$\\omega$と基本判別式$\\Delta$は$D \\bmod 4$に応じて

$$
\\begin{aligned}
D \\equiv 1 \\pmod 4 &\\implies \\omega = \\frac{1 + \\sqrt{D}}{2},\\quad \\Delta = D, \\\\
D \\equiv 2, 3 \\pmod 4 &\\implies \\omega = \\sqrt{D},\\quad \\Delta = 4D
\\end{aligned}
$$

と$2$通りの形に切り替わり、さらに法$2$では平方完成で$2$の逆元を取る操作も使えない。この$2$通りの最小多項式と奇素数・偶素数$p = 2$の双方を、基本判別式$\\Delta$という単一の不変量で統一的に判定するにはどう定式化すればよいだろうか。素数$p = 2$の分岐も$D$の偶奇ではなく$\\Delta$（とくに$D = -1$で$\\Delta = -4$）に支配されるため、$D$と$\\Delta$を厳格に区別する。

<a id="def-54-2"></a>
> **定義 54.2（基本判別式$\\Delta$に対応する記号$\\chi_\\Delta$）**
> 無平方整数$D \\in \\mathbb{Z} \\setminus \\{0, 1\\}$に対する$2$次体$\\mathbb{Q}(\\sqrt{D})$の基本判別式を$\\Delta$とする。各素数$p \\in \\mathcal{P}$に対して$\\chi_\\Delta(p) \\in \\{-1, 0, 1\\}$を次のように定める。
>
> 1. **奇素数$p \\ge 3$**：ルジャンドル記号（<!--ref:gauss-sums-functional-eq#def-48-2|第{n}章 定義 {n}.2-->[第48章 定義 48.2](./ch48-gauss-sums-and-functional-equation.md#def-48-2)<!--/ref-->）を用いて
>
>    $$
>    \\chi_\\Delta(p) := \\left(\\frac{\\Delta}{p}\\right) = \\left(\\frac{D}{p}\\right)
>    $$
>
>    と定める（$p \\ge 3$ゆえ$\\left(\\frac{4}{p}\\right) = 1$より両者は一致する）。
> 2. **素数$p = 2$**：
>
>    $$
>    \\chi_\\Delta(2) :=
>    \\begin{cases}
>    0 & (2 \\mid \\Delta,\\ \\text{すなわち } D \\equiv 2, 3 \\pmod 4), \\\\
>    +1 & (\\Delta \\equiv 1 \\pmod 8,\\ \\text{すなわち } D \\equiv 1 \\pmod 8), \\\\
>    -1 & (\\Delta \\equiv 5 \\pmod 8,\\ \\text{すなわち } D \\equiv 5 \\pmod 8).
>    \\end{cases}
>    $$
>
> さらに任意の正整数$n \\in \\mathbb{N}$に対し、$n$を割る素因数のみを動く積として
>
> $$
> \\chi_\\Delta(n) := \\prod_{\\substack{p \\in \\mathcal{P} \\\\ p \\mid n}} \\chi_\\Delta(p)^{\\nu_p(n)}
> $$
>
> （$n = 1$では空積$1$）と完全乗法的に拡張する。

すべての$\\Delta$で$\\chi_\\Delta$が法$\\lvert\\Delta\\rvert$の原始実ディリクレ指標を与えることは<!--ch:dedekind-hecke-->[第56章](./ch56-dedekind-zeta-and-hecke-l-functions.md)<!--/ch-->で示す<!--mn:mn-54-4-->。本節の分解法則で使うのは各素数$p$での定義値$\\chi_\\Delta(p)$だけであり、完全乗法的拡張と指標性は次節<!--ref:prime-splitting-quadratic#sec-54-4|§{n}.4-->[§54.4](#sec-54-4)<!--/ref-->（<!--ref:gauss-sums-functional-eq#cor-48-1|第{n}章 系 {n}.1-->[第48章 系 48.1](./ch48-gauss-sums-and-functional-equation.md#cor-48-1)<!--/ref-->で証明済みの素数$d \\equiv 7 \\pmod 8$に対する$\\chi_{-d}$のみ）および<!--ch:dedekind-hecke-->[第56章](./ch56-dedekind-zeta-and-hecke-l-functions.md)<!--/ch-->で用いる。

::: margin mn-54-4 | 今ここで証明することの境界 | 原始実ディリクレ指標を与えること
この段階では、一般の$\\Delta$について$\\chi_\\Delta$が法$\\lvert\\Delta\\rvert$の周期性を持つディリクレ指標であることまでは主張しません。素数ごとの値$\\chi_\\Delta(p)$の定義だけで、定理 54.2 の分解法則は完全に証明できます。完全乗法的拡張と指標性は<!--ref:prime-splitting-quadratic#sec-54-4|§{n}.4-->[§54.4](#sec-54-4)<!--/ref-->（<!--ref:gauss-sums-functional-eq#cor-48-1|第{n}章 系 {n}.1-->[第48章 系 48.1](./ch48-gauss-sums-and-functional-equation.md#cor-48-1)<!--/ref-->で証明済みの素数$d \\equiv 7 \\pmod 8$のみ）および<!--ch:dedekind-hecke-->[第56章](./ch56-dedekind-zeta-and-hecke-l-functions.md)<!--/ch-->で用います。
:::

<a id="thm-54-2"></a>
> **定理 54.2（$2$次体$\\mathbb{Q}(\\sqrt{D})$における素数の分解法則）**
> $D \\in \\mathbb{Z} \\setminus \\{0, 1\\}$を無平方整数、$K := \\mathbb{Q}(\\sqrt{D})$、$\\Delta$を基本判別式とし、$\\sigma \\in \\operatorname{Aut}(K)$を$\\sigma(a + b\\sqrt{D}) := a - b\\sqrt{D}$とする。任意の素数$p \\in \\mathcal{P}$の$p\\mathcal{O}_K$の分解は$\\chi_\\Delta(p)$により次のように定まる。
>
> 1. **$\\chi_\\Delta(p) = +1$（分解）**：$p\\mathcal{O}_K = \\mathfrak{p}_1 \\mathfrak{p}_2$（$\\mathfrak{p}_1 \\ne \\mathfrak{p}_2,\\ \\mathfrak{p}_2 = \\sigma(\\mathfrak{p}_1)$）、$(e_1, f_1) = (e_2, f_2) = (1, 1)$（$g = 2$）、$\\mathrm{N}(\\mathfrak{p}_1) = \\mathrm{N}(\\mathfrak{p}_2) = p$、および$\\mathcal{O}_K/p\\mathcal{O}_K \\cong \\mathbb{F}_p \\times \\mathbb{F}_p$。
> 2. **$\\chi_\\Delta(p) = -1$（不活性）**：$p\\mathcal{O}_K$自身が素イデアルのまま残り、$(e_1, f_1) = (1, 2)$（$g = 1$）、$\\mathrm{N}(p\\mathcal{O}_K) = p^2$、および$\\mathcal{O}_K/p\\mathcal{O}_K \\cong \\mathbb{F}_{p^2}$。
> 3. **$\\chi_\\Delta(p) = 0$（分岐、すなわち$p \\mid \\Delta$）**：$p\\mathcal{O}_K = \\mathfrak{p}^2$（$\\sigma(\\mathfrak{p}) = \\mathfrak{p}$）、$(e_1, f_1) = (2, 1)$（$g = 1$）、$\\mathrm{N}(\\mathfrak{p}) = p$、および$\\mathcal{O}_K/p\\mathcal{O}_K \\cong \\mathbb{F}_p[\\varepsilon]/(\\varepsilon^2)$。

**証明.** <!--ref:number-fields#thm-52-1|第{n}章 定理 {n}.1-->[第52章 定理 52.1](./ch52-number-fields-and-inert-primes.md#thm-52-1)<!--/ref-->より$\\mathcal{O}_K = \\mathbb{Z}[\\omega]$であり、$u \\in \\{0, 1\\}$を用いて$\\omega$の最小多項式は統一的に

$$
f(T) = T^2 - uT + v \\in \\mathbb{Z}[T]
$$

（$D \\equiv 2, 3 \\pmod 4$では$u = 0,\\ v = -D,\\ \\Delta = 4D$；$D \\equiv 1 \\pmod 4$では$u = 1,\\ v = \\frac{1 - D}{4},\\ \\Delta = D$）と書ける。このとき$\\sigma(\\omega) = u - \\omega$および多項式恒等式

$$
(2T - u)^2 - \\Delta = 4f(T)
$$

が成り立つ。以下、<!--ref:prime-splitting-quadratic#thm-54-1|定理 {n}.1-->[定理 54.1](#thm-54-1)<!--/ref--> (2)を$\\overline{f}(T) \\in \\mathbb{F}_p[T]$へ適用する。

**場合1：奇素数$p \\ge 3$のとき.**
$2$が$\\mathbb{F}_p$で可逆なので$U := 2T - \\overline{u}$と変数変換すれば、$\\overline{f}(T)$の根と重複度は$U^2 - \\overline{\\Delta}$に$1$対$1$に対応する。

- **$\\chi_\\Delta(p) = \\left(\\frac{\\Delta}{p}\\right) = +1$**：$U^2 = \\overline{\\Delta} \\ne 0$が相異なる$2$根を持つため$\\overline{f}(T) = (T - \\overline{t}_1)(T - \\overline{t}_2)$（$\\overline{t}_1 \\ne \\overline{t}_2$、和は$\\overline{t}_1 + \\overline{t}_2 = \\overline{u}$）と分解し、定理 54.1 (2)より$p\\mathcal{O}_K = \\mathfrak{p}_1 \\mathfrak{p}_2$（$\\mathfrak{p}_j = p\\mathcal{O}_K + (\\omega - t_j)\\mathcal{O}_K$）を得る。$u - t_1 \\equiv t_2 \\pmod p$と$\\sigma(\\omega) = u - \\omega$から$\\sigma(\\omega - t_1) = u - t_1 - \\omega \\equiv -(\\omega - t_2) \\pmod{p\\mathcal{O}_K}$となるため、$\\sigma(\\mathfrak{p}_1) = \\mathfrak{p}_2$である。また$\\mathfrak{p}_1 + \\mathfrak{p}_2 = \\mathcal{O}_K$への中国剰余定理（<!--ref:prime-ideal-factorization#prop-53-1|第{n}章 §{n}.2 命題 {n}.1-->[第53章 §53.2 命題 53.1](./ch53-ideals-and-prime-ideal-factorization.md#prop-53-1)<!--/ref--> (1)）より$\\mathcal{O}_K/p\\mathcal{O}_K \\cong \\mathbb{F}_p \\times \\mathbb{F}_p$となる。
- **$\\chi_\\Delta(p) = -1$**：$\\overline{f}(T)$は$\\mathbb{F}_p$に根を持たず<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)より既約ゆえ、$p\\mathcal{O}_K$は不活性で$\\mathcal{O}_K/p\\mathcal{O}_K \\cong \\mathbb{F}_{p^2}$である。
- **$\\chi_\\Delta(p) = 0$（$p \\mid \\Delta$）**：$4\\overline{f}(T) = (2T - \\overline{u})^2$より$\\overline{f}(T) = (T - r)^2$（重根$r := 2^{-1}\\overline{u} \\in \\mathbb{F}_p$）となるため$p\\mathcal{O}_K = \\mathfrak{p}^2$である。$\\sigma(p\\mathcal{O}_K) = p\\mathcal{O}_K$と素イデアル一意分解より$\\sigma(\\mathfrak{p}) = \\mathfrak{p}$が従い、$\\varepsilon := (T - r) + ((T - r)^2)$とおけば$\\mathcal{O}_K/p\\mathcal{O}_K \\cong \\mathbb{F}_p[T]/((T - r)^2) \\cong \\mathbb{F}_p[\\varepsilon]/(\\varepsilon^2)$を得る。

**場合2：素数$p = 2$のとき.**
無平方整数$D$は$4 \\nmid D$ゆえ$D \\bmod 8$は$1, 2, 3, 5, 6, 7$の$6$剰余をとり、$2, 6 \\pmod 8$と$3, 7 \\pmod 8$をそれぞれまとめた次の$4$場合で尽きる。$2 = 0$の$\\mathbb{F}_2[T]$では各場合ごとに直接$\\overline{f}(T)$を計算する。

| $D$の剰余類 | $\\Delta$ | $\\chi_\\Delta(2)$ | $\\overline{f}(T) \\in \\mathbb{F}_2[T]$ | $2\\mathcal{O}_K$の分解と剰余環 |
| :--- | :--- | :--- | :--- | :--- |
| $D \\equiv 2 \\pmod 4$ | $4D$ | $0$ | $T^2$（重根$0$） | $\\mathfrak{p}^2,\\ \\mathfrak{p} = (2, \\sqrt{D}),\\ \\mathbb{F}_2[\\varepsilon]/(\\varepsilon^2)$ |
| $D \\equiv 3 \\pmod 4$ | $4D$ | $0$ | $(T - 1)^2$（重根$1$） | $\\mathfrak{p}^2,\\ \\mathfrak{p} = (2, 1 + \\sqrt{D}),\\ \\mathbb{F}_2[\\varepsilon]/(\\varepsilon^2)$ |
| $D \\equiv 1 \\pmod 8$ | $D$ | $+1$ | $T(T - 1)$（$2$単根） | $\\mathfrak{p}_1\\mathfrak{p}_2,\\ \\mathfrak{p}_1 = (2, \\omega),\\ \\mathfrak{p}_2 = (2, 1 - \\omega),\\ \\mathbb{F}_2 \\times \\mathbb{F}_2$ |
| $D \\equiv 5 \\pmod 8$ | $D$ | $-1$ | $T^2 + T + 1$（既約） | $2\\mathcal{O}_K$は素イデアル（不活性）、$\\mathbb{F}_4$ |

$2 \\mid \\Delta$の分岐では奇素数と同様に一意性から$\\sigma(\\mathfrak{p}) = \\mathfrak{p}$、$D \\equiv 1 \\pmod 8$では$\\sigma(\\omega) = 1 - \\omega$より$\\sigma(\\mathfrak{p}_1) = \\mathfrak{p}_2$となる。$\\blacksquare$

定理 54.2 を$2$つの具体例で確かめよう。$\\mathbb{Q}(\\sqrt{-3})$（$D = -3 \\equiv 5 \\pmod 8,\\ \\Delta = -3$）では$\\chi_{-3}(2) = -1$より$2$は不活性、$\\chi_{-3}(3) = 0$より$3$は分岐する（元としては$(\\sqrt{-3})^2 = -3$だが、イデアルとしては単元$-1$が吸収されて$3\\mathcal{O}_K = (\\sqrt{-3}\\,\\mathcal{O}_K)^2$となる）。奇素数$p \\ge 5$では$\\left(\\frac{-3}{p}\\right) = \\left(\\frac{p}{3}\\right)$（<!--ref:gauss-sums-functional-eq#thm-48-2|第{n}章 定理 {n}.2-->[第48章 定理 48.2](./ch48-gauss-sums-and-functional-equation.md#thm-48-2)<!--/ref-->）より$p \\equiv 1 \\pmod 3$で分解、$p \\equiv 2 \\pmod 3$で不活性である。

一方、前章<!--ex:prime-ideal-factorization#exr-53-1|第{n}章 問題 {n}.1-->[第53章 問題 53.1](../exercises/ex53.md#exr-53-1)<!--/ex-->の$K = \\mathbb{Q}(\\sqrt{-5})$（$D = -5 \\equiv 3 \\pmod 4,\\ \\Delta = -20,\\ \\mathcal{O}_K = \\mathbb{Z}[\\sqrt{-5}]$）では$2, 5 \\mid \\Delta$ゆえ$p = 2, 5$が分岐する。$p = 3$では$\\chi_{-20}(3) = \\left(\\frac{-5}{3}\\right) = \\left(\\frac{1}{3}\\right) = +1$ゆえ$3\\mathcal{O}_K = \\mathfrak{p}_3\\mathfrak{p}_3'$（$\\mathfrak{p}_3 = (3, \\sqrt{-5} + 1),\\ \\mathfrak{p}_3' = (3, \\sqrt{-5} - 1)$、各ノルム$3$）と**分解する**にもかかわらず、$a^2 + 5b^2 = 3$に整数解がないため$\\mathbb{Z}[\\sqrt{-5}]$にはノルム$3$の元自体が存在しない（非単項素イデアルへの分解；<!--ex:prime-splitting-quadratic#exr-54-1|問題 {n}.1-->[問題 54.1](../exercises/ex54.md#exr-54-1)<!--/ex--> (2)）。これで任意の$2$次体$\\mathbb{Q}(\\sqrt{D})$における素数の振る舞いが$\\chi_\\Delta(p)$だけで判定できるようになった。次節ではこの一般法則を<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->で選んだ素数$d \\equiv 7 \\pmod 8$の虚$2$次体$\\mathbb{Q}(\\sqrt{-d})$へ適用し、補助法$q_0 = 18480 q'$の合同条件がどの素数冪を残すかを決定しよう。

---

<a id="sec-54-4"></a>
## §54.4 素数$d \\equiv 7 \\pmod 8$の虚2次体と補助法$18480$の素数選別

::: prereq
### 中国剰余定理とディリクレの算術級数定理 | <!--ref:dirichlet-characters#lem-44-2|第{n}章 §{n}.3 補題 {n}.2-->[第44章 §44.3 補題 44.2](./ch44-dirichlet-characters-and-l-functions.md#lem-44-2)<!--/ref-->・<!--ref:primes-in-progressions#thm-47-1|第{n}章 §{n}.1 定理 {n}.1-->[第47章 §47.1 定理 47.1](./ch47-nonvanishing-l1-and-dirichlet-theorem.md#thm-47-1)<!--/ref-->
互いに素な法に対する単元群の中国剰余定理とオイラー関数公式、および既約剰余類$p \\equiv a \\pmod q$（$\\gcd(a, q) = 1$）に属する素数$p$の無限性。

### 平方剰余の相互法則と素数$d \\equiv 7 \\pmod 8$の原始実奇指標$\\chi_{-d}$ | <!--ref:gauss-sums-functional-eq#thm-48-2|第{n}章 §{n}.2 定理 {n}.2-->[第48章 §48.2 定理 48.2](./ch48-gauss-sums-and-functional-equation.md#thm-48-2)<!--/ref-->・<!--ref:gauss-sums-functional-eq#cor-48-1|§{n}.3 系 {n}.1-->[§48.3 系 48.1](./ch48-gauss-sums-and-functional-equation.md#cor-48-1)<!--/ref-->
補充法則・相互法則、および素数$d \\equiv 7 \\pmod 8$に対する$\\chi_{-d}(n) = \\left(\\frac{n}{d}\\right)$が法$d$の原始実奇指標であり、$\\chi_{-d}(2) = +1$かつ全奇素数$p$で$\\left(\\frac{-d}{p}\\right) = \\left(\\frac{p}{d}\\right)$を満たすこと。

### 二次ひねり残差$R_{q_0}(x)$と補助法$q_0 = 18480 q'$への片側帰着 | <!--ref:quadratic-twist-reduction#def-51-1|第{n}章 §{n}.1 定義 {n}.1-->[第51章 §51.1 定義 51.1](./ch51-quadratic-twist-one-sided-reduction.md#def-51-1)<!--/ref-->・<!--ref:quadratic-twist-reduction#thm-51-2|§{n}.3 定理 {n}.2-->[§51.3 定理 51.2](./ch51-quadratic-twist-one-sided-reduction.md#thm-51-2)<!--/ref-->・<!--ref:quadratic-twist-reduction#cor-51-1|§{n}.4 系 {n}.1-->[§51.4 系 51.1](./ch51-quadratic-twist-one-sided-reduction.md#cor-51-1)<!--/ref-->
重み$\\lambda(n) = \\Lambda(n)\\bigl(1 - \\chi_{-d}(n)\\bigr)\\mathbf{1}_{n \\equiv 1 \\pmod{q_0}}$と残差$R_{q_0}(x)$の定義、および任意の対象法$q' \\in \\mathbb{N}$に対する補助法$q_0 = 18480 q'$・素数$d \\equiv \\frac{q_0}{2} - 1 \\pmod{q_0}$ごとの片側評価帰着。

### 基本判別式指標$\\chi_\\Delta$と2次体の分解法則 | <!--ref:prime-splitting-quadratic#def-54-2|§{n}.3 定義 {n}.2-->[§54.3 定義 54.2](#def-54-2)<!--/ref-->・<!--ref:prime-splitting-quadratic#thm-54-2|定理 {n}.2-->[定理 54.2](#thm-54-2)<!--/ref-->
基本判別式$\\Delta$に対する$\\chi_\\Delta(n)$の完全乗法的定義と、$\\chi_\\Delta(p) \\in \\{+1, -1, 0\\}$による分解・不活性・分岐の判定。
:::

前節の<!--ref:prime-splitting-quadratic#thm-54-2|定理 {n}.2-->[定理 54.2](#thm-54-2)<!--/ref-->で一般の$2$次体の分解法則が揃った。ここで<!--ref:quadratic-twist-reduction#thm-51-2|第{n}章 §{n}.3 定理 {n}.2-->[第51章 §51.3 定理 51.2](./ch51-quadratic-twist-one-sided-reduction.md#thm-51-2)<!--/ref-->および<!--ref:quadratic-twist-reduction#cor-51-1|§{n}.4 系 {n}.1-->[§51.4 系 51.1](./ch51-quadratic-twist-one-sided-reduction.md#cor-51-1)<!--/ref-->の本流へ戻ろう。そこでは任意の対象法$q' \\in \\mathbb{N}$（$q' = 1$の$\\zeta(s)$を含む）に対して補助法$q_0 = 18480 q'$（よって$18480 \\mid q_0$）と基準剰余類$d_0 = \\frac{q_0}{2} - 1$を設定し、素数$d \\equiv d_0 \\pmod{q_0}$に対する二次ひねり残差$R_{q_0}(x)$（<!--ref:quadratic-twist-reduction#def-51-1|第{n}章 §{n}.1 定義 {n}.1-->[第51章 §51.1 定義 51.1](./ch51-quadratic-twist-one-sided-reduction.md#def-51-1)<!--/ref-->）の片側評価へディリクレGRHを帰着させた。では、$R_{q_0}(x)$の各項に掛かる二重フィルタ重み$\\lambda(n) = \\Lambda(n)\\bigl(1 - \\chi_{-d}(n)\\bigr)\\mathbf{1}_{n \\equiv 1 \\pmod{q_0}}$を虚$2$次体$K = \\mathbb{Q}(\\sqrt{-d})$の素イデアル分解で読み直したとき、補助法$q_0$の素因数や分岐素数$p = d$自身とその平方$d^2$はどう扱われ、**補助法の合同条件はどの素数冪を残すのだろうか**。さらに、不活性素数そのものだけでなく、合同条件$p \\equiv 1 \\pmod{q_0}$を通過して実際に重み$\\lambda(p) = 2\\log p$を供給する不活性素数も枯渇せず無数に存在することはどう保証されるだろうか。これらを次の系として証明しよう。

<a id="cor-54-1"></a>
> **系 54.1（素数$d \\equiv 7 \\pmod 8$の虚$2$次体と補助法$18480 \\mid q_0$の素数冪選別）**
>
> 1. **素数$d \\equiv 7 \\pmod 8$での分解法則**
>    $d \\equiv 7 \\pmod 8$を満たす素数$d$に対し、$K = \\mathbb{Q}(\\sqrt{-d})$の基本判別式は$\\Delta = -d \\equiv 1 \\pmod 8$であり、すべての正整数$n \\in \\mathbb{N}$に対して<!--ref:prime-splitting-quadratic#def-54-2|定義 {n}.2-->[定義 54.2](#def-54-2)<!--/ref-->の$\\chi_{-d}(n)$は<!--ref:gauss-sums-functional-eq#cor-48-1|第{n}章 系 {n}.1-->[第48章 系 48.1](./ch48-gauss-sums-and-functional-equation.md#cor-48-1)<!--/ref-->の原始実奇指標$\\chi_{-d}(n) = \\left(\\frac{n}{d}\\right)$と一致する。よって$p = 2$は分解、$p = d$は分岐、奇素数$p \\notin \\{2, d\\}$は$\\left(\\frac{p}{d}\\right) = +1$で分解、$\\left(\\frac{p}{d}\\right) = -1$で不活性である。
> 2. **補助法$18480 \\mid q_0$と$d \\equiv \\frac{q_0}{2} - 1 \\pmod{q_0}$**
>    $18480 = 2^4 \\cdot 3 \\cdot 5 \\cdot 7 \\cdot 11$の任意の正の倍数$q_0 \\in \\mathbb{N}$（とくに任意の対象法$q' \\in \\mathbb{N}$に対する$q_0 = 18480 q'$）に対し、$d \\equiv \\frac{q_0}{2} - 1 \\pmod{q_0}$を満たす素数$d$をとる。このとき$d \\equiv 7 \\pmod 8$かつ$\\gcd(q_0, d) = 1$が成り立ち、さらに$q_0$を割るすべての素数$p \\mid q_0$（とくに$2, 3, 5, 7, 11$）は$\\mathbb{Q}(\\sqrt{-d})$で分解する。
> 3. **二次ひねり残差$R_{q_0}(x)$における素数冪選別則**
>    (2)の$18480 \\mid q_0$（とくに$4 \\mid q_0$かつ$q_0 > 4$）と素数$d \\equiv \\frac{q_0}{2} - 1 \\pmod{q_0}$のもとで、<!--ref:quadratic-twist-reduction#def-51-1|第{n}章 定義 {n}.1-->[第51章 定義 51.1](./ch51-quadratic-twist-one-sided-reduction.md#def-51-1)<!--/ref-->の重み$\\lambda(n) = \\Lambda(n)\\bigl(1 - \\chi_{-d}(n)\\bigr)\\mathbf{1}_{n \\equiv 1 \\pmod{q_0}}$は素数冪$n = p^k$（$p \\in \\mathcal{P},\\ k \\in \\mathbb{N}$）に対して次のように定まる。
>    - (a) **分解素数**（$\\chi_{-d}(p) = +1$、とくにすべての$p \\mid q_0$）：すべての$k \\ge 1$で$1 - \\chi_{-d}(p^k) = 0$ゆえ$\\lambda(p^k) = 0$。
>    - (b) **不活性素数**（$\\chi_{-d}(p) = -1$）：偶数冪$k = 2m$では$1 - \\chi_{-d}(p^{2m}) = 0$ゆえ$\\lambda(p^{2m}) = 0$となり、奇数冪$k = 2m - 1$では$1 - \\chi_{-d}(p^{2m - 1}) = 2$となって、合同条件$p^{2m - 1} \\equiv 1 \\pmod{q_0}$を満たすとき$\\lambda(p^{2m - 1}) = 2\\log p$、満たさないとき$\\lambda(p^{2m - 1}) = 0$。
>    - (c) **分岐素数**（$p = d,\\ \\chi_{-d}(d) = 0$）：すべての$k \\ge 1$で$1 - \\chi_{-d}(d^k) = 1$であるが、$d$自身は$d \\equiv \\frac{q_0}{2} - 1 \\not\\equiv 1 \\pmod{q_0}$である一方、平方では$d^2 \\equiv 1 \\pmod{q_0}$が成り立つ。したがって奇数冪$k = 2m - 1$では$d^{2m - 1} \\not\\equiv 1 \\pmod{q_0}$より$\\lambda(d^{2m - 1}) = 0$、偶数冪$k = 2m$では$d^{2m} \\equiv 1 \\pmod{q_0}$より$\\lambda(d^{2m}) = \\log d$。
> 4. **不活性素数の無限性**
>    任意の素数$d \\equiv 7 \\pmod 8$に対し、$\\mathbb{Q}(\\sqrt{-d})$で不活性となる素数$p$（$\\chi_{-d}(p) = -1$）は無数に存在する。

**証明.** **(1)** $-d \\equiv 1 \\pmod 8$かつ$d$は素数ゆえ無平方であり、基本判別式は$\\Delta = -d$である。<!--ref:prime-splitting-quadratic#def-54-2|定義 {n}.2-->[定義 54.2](#def-54-2)<!--/ref-->と<!--ref:gauss-sums-functional-eq#cor-48-1|第{n}章 系 {n}.1-->[第48章 系 48.1](./ch48-gauss-sums-and-functional-equation.md#cor-48-1)<!--/ref-->より、$p = 2$では$\\chi_{-d}(2) = +1 = \\left(\\frac{2}{d}\\right)$、奇素数$p \\ge 3$では$\\chi_{-d}(p) = \\left(\\frac{-d}{p}\\right) = \\left(\\frac{p}{d}\\right)$となって全素数で両者が一致する。双方の完全乗法性からすべての$n \\in \\mathbb{N}$で$\\chi_{-d}(n) = \\left(\\frac{n}{d}\\right)$が従い、<!--ref:prime-splitting-quadratic#thm-54-2|定理 {n}.2-->[定理 54.2](#thm-54-2)<!--/ref-->から分解・不活性・分岐の分類を得る。

**(2)** $16 \\mid q_0$より$\\frac{q_0}{2}$は$8$の倍数ゆえ$d \\equiv -1 \\equiv 7 \\pmod 8$であり、(1)から$p = 2$は分解する。また$q_0 - 2\\bigl(\\frac{q_0}{2} - 1\\bigr) = 2$かつ$d$は奇数ゆえ$\\gcd(q_0, d) = 1$である。さらに任意の奇素数$p \\mid q_0$に対し$p \\mid \\frac{q_0}{2}$ゆえ$d \\equiv -1 \\pmod p$、すなわち$-d \\equiv 1 \\pmod p$（$p \\ne d$）となるため、$\\chi_{-d}(p) = \\left(\\frac{-d}{p}\\right) = \\left(\\frac{1}{p}\\right) = +1$となり定理 54.2 (1)より分解する。

**(3)** 定義 54.2 の完全乗法性$\\chi_{-d}(p^k) = \\chi_{-d}(p)^k$と$\\Lambda(p^k) = \\log p$を用いる。

- (a) $\\chi_{-d}(p) = +1$（(2)よりすべての$p \\mid q_0$を含む）ならば、全$k \\ge 1$で$\\chi_{-d}(p^k) = 1$ゆえ$1 - \\chi_{-d}(p^k) = 0$、よって$\\lambda(p^k) = 0$である。
- (b) $\\chi_{-d}(p) = -1$ならば$\\chi_{-d}(p^k) = (-1)^k$である。偶数冪$k = 2m$では$1 - (-1)^{2m} = 0$ゆえ$\\lambda(p^{2m}) = 0$、奇数冪$k = 2m - 1$では$1 - (-1)^{2m - 1} = 2$ゆえ$\\mathbf{1}_{p^{2m - 1} \\equiv 1 \\pmod{q_0}}$に応じて$2\\log p$または$0$になる。
- (c) $p = d$のとき$\\chi_{-d}(d^k) = 0$（$k \\ge 1$）ゆえ$1 - \\chi_{-d}(d^k) = 1$である。前提$18480 \\mid q_0$より$4 \\mid q_0$かつ$q_0 > 4$が成り立つ。まず$0 < \\frac{q_0}{2} - 2 < q_0$より$\\bigl(\\frac{q_0}{2} - 1\\bigr) - 1 = \\frac{q_0}{2} - 2$は$q_0$で割り切れないため、$d \\equiv \\frac{q_0}{2} - 1 \\not\\equiv 1 \\pmod{q_0}$である。他方、$\\frac{q_0}{4} \\in \\mathbb{Z}$を用いて平方を計算すると

$$
d^2 \\equiv \\left(\\frac{q_0}{2} - 1\\right)^2 = \\frac{q_0^2}{4} - q_0 + 1 = q_0\\left(\\frac{q_0}{4} - 1\\right) + 1 \\equiv 1 \\pmod{q_0}
$$

が成り立つ。したがって偶数冪$k = 2m$では$d^{2m} = (d^2)^m \\equiv 1 \\pmod{q_0}$ゆえ$\\lambda(d^{2m}) = \\log d$、奇数冪$k = 2m - 1$では$d^{2m - 1} = (d^2)^{m - 1} d \\equiv d \\not\\equiv 1 \\pmod{q_0}$ゆえ$\\lambda(d^{2m - 1}) = 0$となる。

**(4)** $d$は奇素数ゆえ法$d$の平方非剰余$a \\in \\{1, \\dots, d - 1\\}$（$\\left(\\frac{a}{d}\\right) = -1$、したがって$\\gcd(a, d) = 1$）が存在する。ディリクレの算術級数定理（<!--ref:primes-in-progressions#thm-47-1|第{n}章 定理 {n}.1-->[第47章 定理 47.1](./ch47-nonvanishing-l1-and-dirichlet-theorem.md#thm-47-1)<!--/ref--> (3)）より$p \\equiv a \\pmod d$を満たす奇素数$p \\notin \\{2, d\\}$は無数に存在し、(1)よりそのすべてで$\\chi_{-d}(p) = \\left(\\frac{p}{d}\\right) = \\left(\\frac{a}{d}\\right) = -1$（不活性）となる。さらに(2)のもとでは$\\gcd(q_0, d) = 1$ゆえ、法$d$の非剰余$a$に対する$p \\equiv a \\pmod d$と$p \\equiv 1 \\pmod{q_0}$の同時合同も中国剰余定理（<!--ref:dirichlet-characters#lem-44-2|第{n}章 補題 {n}.2-->[第44章 補題 44.2](./ch44-dirichlet-characters-and-l-functions.md#lem-44-2)<!--/ref--> (1)）より法$q_0 d$の既約剰余類を定め、算術級数定理より$\\lambda(p) = 2\\log p$となる素数$p$も無数に存在する。$\\blacksquare$

<!--ref:prime-splitting-quadratic#cor-54-1|系 {n}.1-->[系 54.1](#cor-54-1)<!--/ref--> (3)の選別則がなぜ後の証明で効くのかを確かめておこう。第1に、(a)により$q_0$の素因数$p \\mid q_0$は$K = \\mathbb{Q}(\\sqrt{-d})$ですべて分解するため、$q_0$と共通因子を持つ素数冪が$1 - \\chi_{-d}(p^k) = 0$で自動的に落ちる仕組みが、後の第XV部（<!--ch:main-inequality-->[第80章](./ch80-main-inequality-and-completion.md)<!--/ch-->）の切り捨て和翻訳を支える。第2に、(b)で$R_{q_0}(x)$に重み$2\\log p$を運ぶのは不活性素数の奇数冪のうち合同条件$p^{2m - 1} \\equiv 1 \\pmod{q_0}$に入るものに限られ、(c)で分岐素数$p = d$自身は$d \\not\\equiv 1 \\pmod{q_0}$のため落ちる一方、平方$d^2 \\equiv 1 \\pmod{q_0}$以降の偶数冪だけが重み$\\log d$で残る。

$q' = 1,\\ q_0 = 18480$の具体例で手計算を確かめよう。$\\frac{18480}{2} - 1 = 9239$について、$9240 = 2^3 \\cdot 3 \\cdot 5 \\cdot 7 \\cdot 11$より$p \\in \\{2, 3, 5, 7, 11\\}$では$9239 \\equiv -1 \\not\\equiv 0 \\pmod p$であり、$\\lfloor\\sqrt{9239}\\rfloor = 96$以下の残り$19$素数での余りは次の通りすべて非零ゆえ$d = 9239$は素数（$9239 \\equiv 7 \\pmod 8$）である。

| $p$ | $9239 \\bmod p$ | $p$ | $9239 \\bmod p$ | $p$ | $9239 \\bmod p$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $13$ | $9$ | $37$ | $26$ | $67$ | $60$ |
| $17$ | $8$ | $41$ | $14$ | $71$ | $9$ |
| $19$ | $5$ | $43$ | $37$ | $73$ | $41$ |
| $23$ | $16$ | $47$ | $27$ | $79$ | $75$ |
| $29$ | $17$ | $53$ | $17$ | $83$ | $26$ |
| $31$ | $1$ | $59$ | $35$ | $89$ | $72$ |
| | | $61$ | $28$ | | |

系 54.1 (2)より$2, 3, 5, 7, 11$は$K = \\mathbb{Q}(\\sqrt{-9239})$で分解し、さらに$-9239 \\equiv 4 \\pmod{13},\\ \\equiv 9 \\pmod{17}$から$13, 17$も分解するため、これらの素数冪では$1 - \\chi_{-9239}(p^k) = 0$となる。一方、$p = 19, 23, 29, 31$では相互法則（<!--ref:gauss-sums-functional-eq#thm-48-2|第{n}章 定理 {n}.2-->[第48章 定理 48.2](./ch48-gauss-sums-and-functional-equation.md#thm-48-2)<!--/ref-->）より$\\left(\\frac{-5}{19}\\right) = -1$、$\\left(\\frac{-16}{23}\\right) = -1$、$\\left(\\frac{-17}{29}\\right) = -1$、$\\left(\\frac{-1}{31}\\right) = -1$となってすべて不活性になり、奇数冪に$1 - \\chi_{-9239}(p^k) = 2$が立つ（ただし$R_{18480}(x)$に実際に入るには$p^k \\equiv 1 \\pmod{18480}$が必要であり、$16 \\mid 18480$かつ単元群$(\\mathbb{Z}/16\\mathbb{Z})^\\times$の位数は$8$であるため、いずれも$p \\not\\equiv 1 \\pmod{16}$である$19, 23, 29, 31$は$k = 1$どころか$\\gcd(k, 8) = 1$となるすべての奇数冪$k$で$p^k \\not\\equiv 1 \\pmod{16}$となって落ちる）。

対照として、同じ$q' = 1,\\ q_0 = 18480,\\ d = 9239$で両方の条件を通る素数を$1$つ確かめよう。$p := 258721 = 14 \\times 18480 + 1$とおくと、$508^2 = 258064 < p < 259081 = 509^2$（$\\sqrt{p} < 509$）であり、$2$から$508$までのどの整数（とくに$508$以下の素数）でも割り切れないことから$p$は素数である。$18480 = 2 \\cdot 9239 + 2$より$p \\equiv 14 \\cdot 2 + 1 = 29 \\pmod{9239}$であり、$29 \\equiv 1 \\pmod 4$に対する相互法則と上の表の$9239 \\equiv 17 \\pmod{29}$から$\\chi_{-9239}(p) = \\left(\\frac{29}{9239}\\right) = \\left(\\frac{9239}{29}\\right) = \\left(\\frac{17}{29}\\right) = -1$を得る（$1$から$14$までの平方を$29$で割った余りに$17$は現れない）。

したがって$p = 258721$は$K$で不活性かつ$p \\equiv 1 \\pmod{18480}$を満たして$\\lambda(p) = 2\\log p$となり、実数$u \\ge p$に対する$R_{18480}(u)$の$n = p$の項$2(\\log p)\\bigl(\\frac{1}{p} - \\frac{1}{u}\\bigr)$は、境界$u = p$では$0$、$u > p$では正の値を与える。

また分岐素数である$d = 9239$自身は$9239 \\not\\equiv 1 \\pmod{18480}$ゆえ$\\lambda(9239) = 0$であるが、平方では$9239^2 = 18480 \\cdot 4619 + 1 \\equiv 1 \\pmod{18480}$より$\\lambda(9239^2) = \\log 9239$として残る。

ただし、この固定例$d = 9239$と一般証明のパラメータ依存を混同してはならない<!--mn:mn-54-5-->。任意の対象法$q' \\in \\mathbb{N}$（補助法$q_0 = 18480 q'$）と$\\beta \\in (\\frac{1}{2}, 1)$に対し、供給側である<!--ch:grh-rh-completion-->[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->は（零点の高さとは無関係に）条件$d \\equiv \\frac{q_0}{2} - 1 \\pmod{q_0}$を満たすすべての対象素数$d$の各々について、ある閾値$X_d \\ge 1$以上の全実数$x \\ge X_d$に対する上界$R_{q_0}(x) \\le x^{\\beta - 1}$を示す（各$d$を固定した証明の中で$x$に応じて動かすのは第XIII部・<!--ch:admissible-data-scales-->[第69章](./ch69-admissible-data-and-scale-parameters.md)<!--/ch-->で選ぶ許容データであり、$d$ではない）。一方、<!--ref:quadratic-twist-reduction#thm-51-2|第{n}章 §{n}.3 定理 {n}.2-->[第51章 §51.3 定理 51.2](./ch51-quadratic-twist-one-sided-reduction.md#thm-51-2)<!--/ref-->・<!--ref:quadratic-twist-reduction#cor-51-1|§{n}.4 系 {n}.1-->[§51.4 系 51.1](./ch51-quadratic-twist-one-sided-reduction.md#cor-51-1)<!--/ref-->の適用時には、目標零点候補の高さに応じて同時非消滅を満たす素数$d \\equiv \\frac{q_0}{2} - 1 \\pmod{q_0}$を$1$つ選び、その$d$に対する上界を用いる。

::: margin mn-54-5 | 具体例と証明構造の区別 | パラメータ依存を混同してはならない
$d = 9239$は$q' = 1,\\ q_0 = 18480$に対する最小の具体例です。一般証明では、<!--ch:grh-rh-completion-->[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->が対象剰余類$d \\equiv \\frac{q_0}{2} - 1 \\pmod{q_0}$のすべての素数$d$の各々に対して十分大きい全$x \\ge X_d$での片側上界を示し、帰着の適用時に零点候補の高さに応じた$1$つの$d$を選んで当てはめます。
:::

ここまでで$2$次体$\\mathbb{Q}(\\sqrt{-d})$の不活性素数と$R_{q_0}(x)$の重みが結ばれた。しかし$2$次体$K/\\mathbb{Q}$では拡大次数が$2$に固定されているため、第XIII部の<!--ch:inert-prime-divisibility..behrend-iwasawa-tower-->[第67章](./ch67-cm-normal-form-and-inert-divisibility.md)〜[第68章](./ch68-behrend-sphere-and-iwasawa-tower.md)<!--/ch-->で不活性素数の可除性を保ちつつ、選んだ座標の中へ戻って損をする回数を抑えながら多くの座標を選ぶには自由度が足りない。そこで次章<!--ch:cm-fields-inert-primes-->[第55章](./ch55-cm-fields-and-inert-primes.md)<!--/ch-->では、$1$の冪根を付け加えた高次の**CM体**と円分体へ舞台を移し、基礎体が$\\mathbb{Q}$から総実体$F$へ広がったとき「複素共役」と「不活性」の関係がどう変わるかを調べる。

---

<a id="sec-54-5"></a>
## §54.5 演習問題

---

<a id="col-54-01"></a>
::: info 章末余白コラム：$n^2 - n + 41$が$41$個続けて素数を出す理由と$\\mathbb{Q}(\\sqrt{-163})$の不活性素数
$2$次式$f(T) := T^2 - T + 41$に$n = 0, 1, 2, 3, 4, \\dots$を順に入れると、$41, 41, 43, 47, 53, \\dots$と$n = 40$（$1601$）まで$41$個続けて素数が現れ、$n = 41$で初めて$41^2$となって合成数に落ちる。この現象は、実は本章の<!--ref:prime-splitting-quadratic#thm-54-2|定理 {n}.2-->[定理 54.2](#thm-54-2)<!--/ref-->（$2$次体の分解法則）そのままの帰結である。

証明中の恒等式$(2T - 1)^2 - (-163) = 4(T^2 - T + 41)$を見れば、$f(T)$は虚$2$次体$K := \\mathbb{Q}(\\sqrt{-163})$（$D = -163 \\equiv 5 \\pmod 8,\\ \\Delta = -163$）の整基底生成元$\\omega := \\frac{1 + \\sqrt{-163}}{2}$の最小多項式にほかならない。したがって素数$p$が「ある整数$n$で$p \\mid (n^2 - n + 41)$を満たすこと」は、「$\\overline{f}(T) \\in \\mathbb{F}_p[T]$が$\\mathbb{F}_p$に根を持つこと」、すなわち<!--ref:prime-splitting-quadratic#thm-54-1|定理 {n}.1-->[定理 54.1](#thm-54-1)<!--/ref--> (2)および<!--ref:prime-splitting-quadratic#thm-54-2|定理 {n}.2-->[定理 54.2](#thm-54-2)<!--/ref-->より「$p$が$\\mathbb{Q}(\\sqrt{-163})$で**不活性ではない**（$\\chi_{-163}(p) \\ne -1$）」ことと同値になる。

実際に$41$未満の$12$個の素数で$\\chi_{-163}(p)$を手計算しよう。まず$p = 2$では$\\Delta = -163 \\equiv 5 \\pmod 8$より$\\chi_{-163}(2) = -1$である。奇素数$p \\in \\{3, 5, \\dots, 37\\}$では平方剰余の相互法則から$\\chi_{-163}(p) = \\left(\\frac{-163}{p}\\right)$を計算すると：
- $p = 3$：$-163 \\equiv 2 \\pmod 3$ゆえ$-1$。
- $p = 5$：$-163 \\equiv 2 \\pmod 5$ゆえ$-1$。
- $p = 7$：$-163 \\equiv 5 \\pmod 7$ゆえ$-1$。
- $p = 11$：$-163 \\equiv 2 \\pmod{11}$ゆえ$-1$。
- $p = 13$：$-163 \\equiv 6 \\pmod{13}$、$6 \\equiv 2 \\cdot 3$で$\\left(\\frac{2}{13}\\right) = -1,\\ \\left(\\frac{3}{13}\\right) = +1$ゆえ$-1$。
- $p = 17$：$-163 \\equiv 7 \\pmod{17}$、$\\left(\\frac{7}{17}\\right) = \\left(\\frac{17}{7}\\right) = \\left(\\frac{3}{7}\\right) = -1$。

同じように$p = 19, 23, 29, 31, 37$もすべて$-1$になる（読者も$-163 \\bmod p$から確かめられる）。すなわち$41$未満の素数は$12$個すべてが$\\mathbb{Q}(\\sqrt{-163})$で**不活性**であり、どの整数$n$を入れても$n^2 - n + 41$は$41$未満の素数で割り切れない。$0 \\le n \\le 40$の範囲では$41 \\le n^2 - n + 41 \\le 1601 < 41^2$であるから、$41$未満に素因数を持たない以上すべて素数にならざるを得ないのである。そして$-163 = -4 \\cdot 41 + 1 \\equiv 1 \\pmod{41}$より$p = 41$が$\\mathbb{Q}(\\sqrt{-163})$で**最小の分解素数**となり、$n = 41$のとき$41\\mathcal{O}_K = \\omega\\mathcal{O}_K(1 - \\omega)\\mathcal{O}_K$が姿を現す。
:::
`,Ka=`# 第<!--chnum:prime-splitting-quadratic-->54<!--/chnum-->章 演習問題

<a id="exr-54-1"></a>
### 問題 54.1（計算・証明｜★★☆）
ガウス整数環$\\mathbb{Z}[i]$と非単項イデアルが現れる環$\\mathbb{Z}[\\sqrt{-5}]$について、次の各問に答えよ。

1. $K = \\mathbb{Q}(i)$（$\\mathcal{O}_K = \\mathbb{Z}[i]$）において素数$p = 13$と$p = 19$がそれぞれ分解・不活性・分岐のいずれになるかを<!--ref:prime-splitting-quadratic#thm-54-2|第{n}章 §{n}.3 定理 {n}.2-->[第54章 §54.3 定理 54.2](../chapters/ch54-prime-splitting-and-quadratic-laws.md#thm-54-2)<!--/ref-->で判定し、$(e, f, g)$、剰余環$\\mathbb{Z}[i]/p\\mathbb{Z}[i]$、および$p\\mathbb{Z}[i]$の素イデアル分解を求めよ。とくに$p = 13$では、$x^2 + y^2 = 13$を満たす非負代表$x \\ge y \\ge 0$の単元同伴軌道と、$t^2 + 1 \\equiv 0 \\pmod{13}$の$2$根$t = 5, 8$がそれぞれ素イデアル$13\\mathbb{Z}[i] + (i - t)\\mathbb{Z}[i]$としてどちらの共役素イデアルに対応するかを、具体的なイデアル等式で確かめよ。
2. $K = \\mathbb{Q}(\\sqrt{-5})$（基本判別式$\\Delta = -20$）において素数$p = 2, 3, 7, 11$の$(e, f, g)$と$p\\mathcal{O}_K$の素イデアル分解（<!--ref:prime-splitting-quadratic#thm-54-1|第{n}章 §{n}.2 定理 {n}.1-->[第54章 §54.2 定理 54.1](../chapters/ch54-prime-splitting-and-quadratic-laws.md#thm-54-1)<!--/ref--> (2)による生成元表示）を求めよ。さらに$p = 3$の上に現れる素イデアル$\\mathfrak{p}_3$が単項イデアルではないこと（したがって$x^2 + 5y^2 = 3$に整数解がないにもかかわらず$3$は不活性にならないこと）を証明せよ。

::: details ヒント
1. $p = 13$では$13 = 3^2 + 2^2 = (3 + 2i)(3 - 2i)$を使い、剰余体$\\mathbb{Z}[i]/(3 - 2i) \\cong \\mathbb{F}_{13}$における$i$の像と$2 \\cdot 8 \\equiv 3 \\pmod{13}$から$3 - 2i$と$i - 8$の関係を確かめます。
2. $D = -5 \\equiv 3 \\pmod 4$より$\\mathcal{O}_K = \\mathbb{Z}[\\sqrt{-5}]$で最小多項式は$T^2 + 5$です。$\\mathfrak{p}_3 = (\\alpha)$と仮定して<!--ref:prime-ideal-factorization#thm-53-2|第{n}章 §{n}.3 定理 {n}.2-->[第53章 §53.3 定理 53.2](../chapters/ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref--> (2)の絶対ノルムを取ります。
:::

::: details 解答
1. $K = \\mathbb{Q}(i)$では$D = -1 \\equiv 3 \\pmod 4$ゆえ基本判別式は$\\Delta = -4$、$\\mathcal{O}_K = \\mathbb{Z}[i]$である。

   - **$p = 13$**：奇素数$13 \\equiv 1 \\pmod 4$より$\\chi_{-4}(13) = \\left(\\frac{-1}{13}\\right) = +1$であるから、<!--ref:prime-splitting-quadratic#thm-54-2|第{n}章 定理 {n}.2-->[第54章 定理 54.2](../chapters/ch54-prime-splitting-and-quadratic-laws.md#thm-54-2)<!--/ref--> (1)より$13$は分解し、$(e_1, f_1) = (e_2, f_2) = (1, 1)$（$g = 2$）、$\\mathbb{Z}[i]/13\\mathbb{Z}[i] \\cong \\mathbb{F}_{13} \\times \\mathbb{F}_{13}$となる。
     $x^2 + y^2 = 13$の非負整数解で$x \\ge y \\ge 0$を満たすものは$x_0 = 3,\\ y_0 = 2$のみであり、$13 = (3 + 2i)(3 - 2i)$と分解する。単元群$\\mathbb{Z}[i]^\\times = \\{\\pm 1, \\pm i\\}$より円上の全$8$格子点は$z_0 = 3 + 2i$の同伴軌道$\\{3 + 2i, -2 + 3i, -3 - 2i, 2 - 3i\\}$（素イデアル$\\mathfrak{p}_1 := (3 + 2i)\\mathbb{Z}[i]$）と、$\\overline{z_0} = 3 - 2i$の同伴軌道$\\{3 - 2i, 2 + 3i, -3 + 2i, -2 - 3i\\}$（素イデアル$\\mathfrak{p}_2 := (3 - 2i)\\mathbb{Z}[i]$）に分かれる。

     一方$T^2 + 1 \\equiv 0 \\pmod{13}$の根は$5^2 + 1 = 26 \\equiv 0$と$8^2 + 1 = 65 \\equiv 0$の$t = 5, 8$である（$\\mathbb{F}_{13}[T]$で$T^2 + 1 = (T - 5)(T - 8)$）。符号の向きを検算すると、剰余体$\\mathbb{Z}[i]/\\mathfrak{p}_2 \\cong \\mathbb{F}_{13}$では$3 - 2i \\equiv 0$かつ$2 \\cdot 8 = 16 \\equiv 3 \\pmod{13}$より$i$の像が$8 \\in \\mathbb{F}_{13}$に一致する。実際、$\\mathbb{Z}[i]$で

     $$
     \\begin{aligned}
     i - 8 &= (3 - 2i)(-2 - i), \\\\
     3 - 2i &= -13 - 2(i - 8)
     \\end{aligned}
     $$

     となるため、$13\\mathbb{Z}[i] + (i - 8)\\mathbb{Z}[i] = (3 - 2i)\\mathbb{Z}[i] = \\mathfrak{p}_2$である。同様に$\\mathbb{Z}[i]/\\mathfrak{p}_1 \\cong \\mathbb{F}_{13}$では$i$の像が$5 \\equiv -8 \\pmod{13}$に一致し、

     $$
     \\begin{aligned}
     i - 5 &= (3 + 2i)(-1 + i), \\\\
     3 + 2i &= 13 + 2(i - 5)
     \\end{aligned}
     $$

     より$13\\mathbb{Z}[i] + (i - 5)\\mathbb{Z}[i] = (3 + 2i)\\mathbb{Z}[i] = \\mathfrak{p}_1$となり、$13\\mathbb{Z}[i] = \\mathfrak{p}_1 \\mathfrak{p}_2$と確定する。

   - **$p = 19$**：$19 \\equiv 3 \\pmod 4$より$\\chi_{-4}(19) = \\left(\\frac{-1}{19}\\right) = -1$であるから、<!--ref:prime-splitting-quadratic#thm-54-2|第{n}章 定理 {n}.2-->[第54章 定理 54.2](../chapters/ch54-prime-splitting-and-quadratic-laws.md#thm-54-2)<!--/ref--> (2)より$19$は不活性である。したがって$19\\mathbb{Z}[i]$自身が素イデアルであり、$(e_1, f_1) = (1, 2)$（$g = 1$）、$\\mathrm{N}(19\\mathbb{Z}[i]) = 19^2 = 361$、および$\\mathbb{Z}[i]/19\\mathbb{Z}[i] \\cong \\mathbb{F}_{19}[T]/(T^2 + 1) \\cong \\mathbb{F}_{361}$となる。

2. $K = \\mathbb{Q}(\\sqrt{-5})$では$D = -5 \\equiv 3 \\pmod 4$ゆえ<!--ref:number-fields#thm-52-1|第{n}章 定理 {n}.1-->[第52章 定理 52.1](../chapters/ch52-number-fields-and-inert-primes.md#thm-52-1)<!--/ref-->より$\\mathcal{O}_K = \\mathbb{Z}[\\sqrt{-5}]$、基本判別式は$\\Delta = 4(-5) = -20$、最小多項式は$f(T) = T^2 + 5$である。<!--ref:prime-splitting-quadratic#thm-54-1|第{n}章 定理 {n}.1-->[第54章 定理 54.1](../chapters/ch54-prime-splitting-and-quadratic-laws.md#thm-54-1)<!--/ref--> (2)と<!--ref:prime-splitting-quadratic#thm-54-2|定理 {n}.2-->[定理 54.2](../chapters/ch54-prime-splitting-and-quadratic-laws.md#thm-54-2)<!--/ref-->を各素数へ適用する。

   - **$p = 2$**：$2 \\mid \\Delta$より$\\chi_{-20}(2) = 0$であり分岐する。$T^2 + 5 \\equiv T^2 + 1 = (T + 1)^2 \\pmod 2$ゆえ$2\\mathcal{O}_K = \\mathfrak{p}_2^2$、$\\mathfrak{p}_2 = 2\\mathcal{O}_K + (1 + \\sqrt{-5})\\mathcal{O}_K$、$(e, f, g) = (2, 1, 1)$、$\\mathrm{N}(\\mathfrak{p}_2) = 2$である。
   - **$p = 3$**：$\\chi_{-20}(3) = \\left(\\frac{-5}{3}\\right) = \\left(\\frac{1}{3}\\right) = +1$であり分解する。$T^2 + 5 \\equiv T^2 - 1 = (T + 1)(T - 1) \\pmod 3$ゆえ$3\\mathcal{O}_K = \\mathfrak{p}_3 \\mathfrak{p}_3'$（$\\mathfrak{p}_3 = 3\\mathcal{O}_K + (\\sqrt{-5} + 1)\\mathcal{O}_K$、$\\mathfrak{p}_3' = 3\\mathcal{O}_K + (\\sqrt{-5} - 1)\\mathcal{O}_K$）、$(e_1, f_1) = (e_2, f_2) = (1, 1)$（$g = 2$）、$\\mathrm{N}(\\mathfrak{p}_3) = \\mathrm{N}(\\mathfrak{p}_3') = 3$である。
   - **$p = 7$**：$7 \\equiv 7 \\pmod 8$より<!--ref:gauss-sums-functional-eq#thm-48-2|第{n}章 定理 {n}.2-->[第48章 定理 48.2](../chapters/ch48-gauss-sums-and-functional-equation.md#thm-48-2)<!--/ref--> (2)（第2補充法則）を用いて$\\chi_{-20}(7) = \\left(\\frac{-5}{7}\\right) = \\left(\\frac{2}{7}\\right) = +1$であり分解する。$T^2 + 5 \\equiv T^2 - 2 \\equiv T^2 - 9 = (T - 3)(T + 3) \\pmod 7$ゆえ$7\\mathcal{O}_K = \\mathfrak{p}_7 \\mathfrak{p}_7'$（$\\mathfrak{p}_7 = 7\\mathcal{O}_K + (\\sqrt{-5} - 3)\\mathcal{O}_K$、$\\mathfrak{p}_7' = 7\\mathcal{O}_K + (\\sqrt{-5} + 3)\\mathcal{O}_K$）、$(e_1, f_1) = (e_2, f_2) = (1, 1)$（$g = 2$）、$\\mathrm{N}(\\mathfrak{p}_7) = \\mathrm{N}(\\mathfrak{p}_7') = 7$である。
   - **$p = 11$**：$\\chi_{-20}(11) = \\left(\\frac{-5}{11}\\right) = \\left(\\frac{-1}{11}\\right)\\left(\\frac{5}{11}\\right) = (-1)\\left(\\frac{11}{5}\\right) = (-1)\\left(\\frac{1}{5}\\right) = -1$ゆえ不活性である。したがって$11\\mathcal{O}_K$が素イデアルのまま残り、$(e, f, g) = (1, 2, 1)$、$\\mathrm{N}(11\\mathcal{O}_K) = 121$である。

   最後に$\\mathfrak{p}_3$が非単項であることを背理法で示す。もし$\\mathfrak{p}_3 = \\alpha\\mathcal{O}_K$となる元$\\alpha = a + b\\sqrt{-5} \\in \\mathcal{O}_K$（$a, b \\in \\mathbb{Z}$）が存在したと仮定すると、<!--ref:prime-ideal-factorization#thm-53-2|第{n}章 §{n}.3 定理 {n}.2-->[第53章 §53.3 定理 53.2](../chapters/ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref--> (2)より

   $$
   3 = \\mathrm{N}(\\mathfrak{p}_3) = \\bigl\\lvert\\mathrm{N}_{K/\\mathbb{Q}}(a + b\\sqrt{-5})\\bigr\\rvert = a^2 + 5b^2
   $$

   が成り立つ。$b \\ne 0$なら$a^2 + 5b^2 \\ge 5 > 3$であり、$b = 0$なら$a^2 = 3$となって整数解を持たないため矛盾する。ゆえに$\\mathfrak{p}_3$は単項イデアルではなく（$\\mathfrak{p}_3'$も同様）、$x^2 + 5y^2 = 3$に整数解がないにもかかわらず$3\\mathcal{O}_K = \\mathfrak{p}_3 \\mathfrak{p}_3'$と分解する。$\\blacksquare$
:::

---

<a id="exr-54-2"></a>
### 問題 54.2（計算・証明｜★★☆）
$2$次体の基本判別式$\\Delta$による分解法則と、選んだ元が整数環全体を生成しない場合の挙動について次を解け。

1. $3$つの$2$次体$\\mathbb{Q}(\\sqrt{-7})$、$\\mathbb{Q}(\\sqrt{-11})$、$\\mathbb{Q}(\\sqrt{2})$それぞれについて、基本判別式$\\Delta$と整基底$(1, \\omega)$（$\\mathcal{O}_K = \\mathbb{Z}[\\omega]$）を書いたうえで、素数$p = 2, 3$における$\\chi_\\Delta(p)$、$(e, f, g)$、および剰余環$\\mathcal{O}_K/p\\mathcal{O}_K$の同型類を決定せよ。
2. $K = \\mathbb{Q}(i)$の整数環$\\mathcal{O}_K = \\mathbb{Z}[i]$と、生成元に$\\theta := 3i \\in \\mathcal{O}_K$を選んだ部分環$R := \\mathbb{Z}[3i]$を比較する。指数$[\\mathcal{O}_K : R] = 3$を確かめたうえで、$p = 3$と$p = 5$のそれぞれについて包含$R \\hookrightarrow \\mathcal{O}_K$が誘導する自然な環準同型

   $$
   \\iota_p\\colon R/pR \\to \\mathcal{O}_K/p\\mathcal{O}_K, \\qquad x + pR \\mapsto x + p\\mathcal{O}_K
   $$

   が同型であるか否かを判定せよ。とくに$p = 3$では$R/3R$と$\\mathcal{O}_K/3\\mathcal{O}_K$の同型類、および$\\iota_3$の核と像を決定し、<!--ref:prime-splitting-quadratic#thm-54-1|第{n}章 §{n}.2 定理 {n}.1-->[第54章 §54.2 定理 54.1](../chapters/ch54-prime-splitting-and-quadratic-laws.md#thm-54-1)<!--/ref--> (2)の法$p$判定で生成元$\\theta$の選び方がどこで問題になるかを説明せよ。

::: details ヒント
1. $D \\equiv 1 \\pmod 4$では$D \\bmod 8$で$p = 2$の分解（$\\equiv 1 \\pmod 8$）と不活性（$\\equiv 5 \\pmod 8$）が分かれ、$D \\equiv 2, 3 \\pmod 4$では$2 \\mid \\Delta$ゆえ分岐します。
2. $R = \\mathbb{Z} \\oplus 3\\mathbb{Z}i$と$\\mathcal{O}_K = \\mathbb{Z} \\oplus \\mathbb{Z}i$を比べ、$\\theta = 3i$の最小多項式$g(T) = T^2 + 9$を法$3$と法$5$へ還元します。$p = 5$では$3$が法$5$で可逆であることから単射性と全射性を確かめます。
:::

::: details 解答
1. <!--ref:number-fields#thm-52-1|第{n}章 定理 {n}.1-->[第52章 定理 52.1](../chapters/ch52-number-fields-and-inert-primes.md#thm-52-1)<!--/ref-->、<!--ref:prime-splitting-quadratic#def-54-2|第{n}章 §{n}.3 定義 {n}.2-->[第54章 §54.3 定義 54.2](../chapters/ch54-prime-splitting-and-quadratic-laws.md#def-54-2)<!--/ref-->、および<!--ref:prime-splitting-quadratic#thm-54-2|定理 {n}.2-->[定理 54.2](../chapters/ch54-prime-splitting-and-quadratic-laws.md#thm-54-2)<!--/ref-->を順に適用する。

   - **$K = \\mathbb{Q}(\\sqrt{-7})$**：$D = -7 \\equiv 1 \\pmod 8$ゆえ$\\Delta = -7$、$\\omega = \\frac{1 + \\sqrt{-7}}{2}$、$\\mathcal{O}_K = \\mathbb{Z}[\\omega]$（最小多項式$T^2 - T + 2$）。
     - $p = 2$：$\\Delta \\equiv 1 \\pmod 8$より$\\chi_{-7}(2) = +1$（分解）。$(e, f, g) = (1, 1, 2)$、$\\mathcal{O}_K/2\\mathcal{O}_K \\cong \\mathbb{F}_2 \\times \\mathbb{F}_2$。
     - $p = 3$：$\\chi_{-7}(3) = \\left(\\frac{-7}{3}\\right) = \\left(\\frac{2}{3}\\right) = -1$（不活性）。$(e, f, g) = (1, 2, 1)$、$\\mathcal{O}_K/3\\mathcal{O}_K \\cong \\mathbb{F}_9$。
   - **$K = \\mathbb{Q}(\\sqrt{-11})$**：$D = -11 \\equiv 5 \\pmod 8$ゆえ$\\Delta = -11$、$\\omega = \\frac{1 + \\sqrt{-11}}{2}$、$\\mathcal{O}_K = \\mathbb{Z}[\\omega]$（最小多項式$T^2 - T + 3$）。
     - $p = 2$：$\\Delta \\equiv 5 \\pmod 8$より$\\chi_{-11}(2) = -1$（不活性）。$(e, f, g) = (1, 2, 1)$、$\\mathcal{O}_K/2\\mathcal{O}_K \\cong \\mathbb{F}_4$。
     - $p = 3$：$\\chi_{-11}(3) = \\left(\\frac{-11}{3}\\right) = \\left(\\frac{1}{3}\\right) = +1$（分解）。$(e, f, g) = (1, 1, 2)$、$\\mathcal{O}_K/3\\mathcal{O}_K \\cong \\mathbb{F}_3 \\times \\mathbb{F}_3$。
   - **$K = \\mathbb{Q}(\\sqrt{2})$**：$D = 2 \\equiv 2 \\pmod 4$ゆえ$\\Delta = 8$、$\\omega = \\sqrt{2}$、$\\mathcal{O}_K = \\mathbb{Z}[\\sqrt{2}]$（最小多項式$T^2 - 2$）。
     - $p = 2$：$2 \\mid \\Delta$より$\\chi_8(2) = 0$（分岐）。$(e, f, g) = (2, 1, 1)$、$\\mathcal{O}_K/2\\mathcal{O}_K \\cong \\mathbb{F}_2[\\varepsilon]/(\\varepsilon^2)$。
     - $p = 3$：$\\chi_8(3) = \\left(\\frac{2}{3}\\right) = -1$（不活性）。$(e, f, g) = (1, 2, 1)$、$\\mathcal{O}_K/3\\mathcal{O}_K \\cong \\mathbb{F}_9$。

2. $\\theta = 3i$に対して$(3i)^2 = -9 \\in \\mathbb{Z}$であるため、部分環$R = \\mathbb{Z}[3i]$は自由$\\mathbb{Z}$-加群として

   $$
   R = \\mathbb{Z} \\oplus 3\\mathbb{Z}i = \\{a + 3bi : a, b \\in \\mathbb{Z}\\} \\subsetneq \\mathcal{O}_K = \\mathbb{Z} \\oplus \\mathbb{Z}i
   $$

   となる。商加法群$\\mathcal{O}_K/R \\cong (\\mathbb{Z}/3\\mathbb{Z})i$は位数$3$を持つため、指数は$[\\mathcal{O}_K : R] = 3$である。また$\\theta = 3i$の$\\mathbb{Q}$上最小多項式は$g(T) = T^2 + 9 \\in \\mathbb{Z}[T]$であり、全射準同型$\\mathbb{Z}[T] \\twoheadrightarrow R/pR$（$h(T) \\mapsto h(3i) + pR$）の核は$p\\mathbb{Z}[T] + (T^2 + 9)\\mathbb{Z}[T]$ゆえ、

   $$
   R/pR \\cong \\mathbb{F}_p[T]/\\bigl(\\overline{g}(T)\\bigr)
   $$

   が成り立つ（$\\overline{T} \\leftrightarrow 3i + pR$）。$p = 3$と$p = 5$で$\\iota_p$を比べよう。

   - **$p = 3$の場合（同型でない）**：
     $\\overline{g}(T) = T^2 \\in \\mathbb{F}_3[T]$ゆえ$R/3R \\cong \\mathbb{F}_3[T]/(T^2)$である。一方$\\mathcal{O}_K = \\mathbb{Z}[i]$では$T^2 + 1$が$\\mathbb{F}_3[T]$で既約なため、$\\mathcal{O}_K/3\\mathcal{O}_K \\cong \\mathbb{F}_3[T]/(T^2 + 1) \\cong \\mathbb{F}_9$（$3\\mathcal{O}_K$は不活性）である。
     自然な準同型$\\iota_3\\colon R/3R \\to \\mathcal{O}_K/3\\mathcal{O}_K$は$a + 3bi + 3R \\mapsto a + 3bi + 3\\mathcal{O}_K = a + 3\\mathcal{O}_K$（$3bi \\in 3\\mathcal{O}_K$ゆえ）となる。したがって：
     - **核**：$a + 3bi + 3R \\in \\ker\\iota_3 \\iff 3 \\mid a$ゆえ、$\\ker\\iota_3 = (3i + 3R)(R/3R)$（すなわち$\\mathbb{F}_3[T]/(T^2)$において非零冪零元$\\overline{T}$が生成する位数$3$のイデアル）。
     - **像**：$\\operatorname{Im}\\iota_3 = \\{a + 3\\mathcal{O}_K : a \\in \\mathbb{Z}\\} \\cong \\mathbb{F}_3 \\subsetneq \\mathbb{F}_9$（位数$3$の素体）。
     よって$\\iota_3$は単射でも全射でもなく同型ではない。$\\overline{g}(T) = T^2$が法$3$で重根を持っても、真の整数環$\\mathcal{O}_K$での$3$は分岐せず不活性のままである。

   - **$p = 5$の場合（同型である）**：
     $5 \\nmid 3$であり$3 \\cdot 2 \\equiv 1 \\pmod 5$（$3$が法$5$で可逆）を用いる。まず$a + 3bi \\in R \\cap 5\\mathcal{O}_K$なら$5 \\mid a$かつ$5 \\mid 3b$、$\\gcd(3, 5) = 1$より$5 \\mid b$ゆえ$a + 3bi \\in 5R$となり$\\iota_5$は単射である。さらに任意の$c + di \\in \\mathcal{O}_K$に対して$c + 3(2d)i \\in R$をとれば$(c + 3(2d)i) - (c + di) = 5di \\in 5\\mathcal{O}_K$となるため、$\\iota_5$は全射でもある（位数$25$の有限環の間の同型$R/5R \\xrightarrow{\\sim} \\mathcal{O}_K/5\\mathcal{O}_K$）。実際、法$5$で$T^2 + 9 \\equiv T^2 - 1 = (T - 1)(T + 1)$は$T^2 + 1 = (T - 2)(T - 3)$と同様に相異なる$2$個の$1$次式に分解し、ともに$\\mathbb{F}_5 \\times \\mathbb{F}_5$を与える。

   以上より、整数環$\\mathcal{O}_K = \\mathbb{Z}[i]$自体は単生成であっても、$\\mathcal{O}_K$全体を生成しない元$\\theta = 3i \\in \\mathcal{O}_K$を選んだこの例では、指数$[\\mathcal{O}_K : \\mathbb{Z}[\\theta]] = 3$を割り切る$p = 3$で自然な準同型$\\iota_3\\colon R/3R \\to \\mathcal{O}_K/3\\mathcal{O}_K$が同型にならず、最小多項式の法$3$分解と$3\\mathcal{O}_K$の素イデアル分解は一致しなかった。一般に$K = \\mathbb{Q}(\\theta)$かつ$\\theta \\in \\mathcal{O}_K$（$n := [K : \\mathbb{Q}]$）のとき、$\\mathbb{Z}[\\theta]$の$\\mathbb{Z}$-基底$(1, \\theta, \\dots, \\theta^{n-1})$を$\\mathcal{O}_K$の整基底で表す変換行列$A \\in M_n(\\mathbb{Z})$をとると、<!--ref:prime-ideal-factorization#thm-53-2|第{n}章 §{n}.3 定理 {n}.2-->[第53章 §53.3 定理 53.2](../chapters/ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref--> (2)の証明と同じ格子計算から指数は$[\\mathcal{O}_K : \\mathbb{Z}[\\theta]] = \\lvert\\det A\\rvert$となり、$\\iota_p\\colon \\mathbb{Z}[\\theta]/p\\mathbb{Z}[\\theta] \\to \\mathcal{O}_K/p\\mathcal{O}_K$は$\\mathbb{F}_p^n$上の線形写像として$A \\bmod p$で表されるため、$\\iota_p$が同型（$A \\bmod p$が可逆）であることと$p \\nmid [\\mathcal{O}_K : \\mathbb{Z}[\\theta]]$は同値になる。したがって$p \\mid [\\mathcal{O}_K : \\mathbb{Z}[\\theta]]$のときは$\\iota_p$が同型にならず最小多項式の法$p$分解と$p\\mathcal{O}_K$の素イデアル分解の一致は保証されない一方、$p \\nmid [\\mathcal{O}_K : \\mathbb{Z}[\\theta]]$（上の$p = 5$など）では同型が保たれる（別の環$\\mathbb{Z}[\\sqrt{-3}] \\subset \\mathcal{O}_{\\mathbb{Q}(\\sqrt{-3})}$での$p = 2$の例は<!--ex:prime-ideal-factorization#exr-53-2|第{n}章 問題 {n}.2-->[第53章 問題 53.2](./ex53.md#exr-53-2)<!--/ex-->で扱った）。$\\blacksquare$
:::
`,Ta={"fig-54-01":xa};export{Ta as figures,Ka as rawExerciseMarkdown,ja as rawMarkdown};
