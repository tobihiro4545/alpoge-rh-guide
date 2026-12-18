import{r as S,j as a,M as i}from"./index-Ckdvc-NH.js";import{e as U,t as B,P as Ia,b as Fa}from"./PartThreePlot-DpGwYOsV.js";import"./katex-Dc8nsIP1.js";const Q=[{id:"F4_F2",chipLabel:"F₄/F₂ (ω²=ω+1)",shortName:"F₄ / F₂",p:2,q:2,n:2,m:2,size:4,modulus:[1,1,1],varText:"ω",varTex:"\\omega",relTex:"\\omega^2 = \\omega + 1",primId:2,primText:"ω",primTex:"\\omega",primBaseTex:"\\omega",defaultElemId:2,isF16:!1},{id:"F9_F3",chipLabel:"F₉/F₃ (j²=−1)",shortName:"F₉ / F₃",p:3,q:3,n:2,m:2,size:9,modulus:[1,0,1],varText:"j",varTex:"j",relTex:"j^2 = -1",primId:4,primText:"(1+j)",primTex:"(1+j)",primBaseTex:"1 + j",defaultElemId:3,isF16:!1},{id:"F8_F2",chipLabel:"F₈/F₂ (α³=α+1)",shortName:"F₈ / F₂",p:2,q:2,n:3,m:3,size:8,modulus:[1,1,0,1],varText:"α",varTex:"\\alpha",relTex:"\\alpha^3 = \\alpha + 1",primId:2,primText:"α",primTex:"\\alpha",primBaseTex:"\\alpha",defaultElemId:2,isF16:!1},{id:"F16_F2",chipLabel:"F₁₆/F₂ (β⁴=β+1)",shortName:"F₁₆ / F₂",p:2,q:2,n:4,m:4,size:16,modulus:[1,1,0,0,1],varText:"β",varTex:"\\beta",relTex:"\\beta^4 = \\beta + 1,\\; \\omega = \\beta^5",primId:2,primText:"β",primTex:"\\beta",primBaseTex:"\\beta",defaultElemId:2,isF16:!0},{id:"F16_F4",chipLabel:"F₁₆/F₄ (β⁴=β+1, ω=β⁵)",shortName:"F₁₆ / F₄",p:2,q:4,n:2,m:4,size:16,modulus:[1,1,0,0,1],varText:"β",varTex:"\\beta",relTex:"\\beta^4 = \\beta + 1,\\; \\omega = \\beta^5",primId:2,primText:"β",primTex:"\\beta",primBaseTex:"\\beta",defaultElemId:2,isF16:!0}],ca="F16_F2",ua=1,Pa={0:"₀",1:"₁",2:"₂",3:"₃",4:"₄",5:"₅",6:"₆",7:"₇",8:"₈",9:"₉"};function ma(n){return String(n).split("").map(o=>Pa[o]??o).join("")}function aa(n,o){const s=n%o;return s<0?s+o:s}function Ma(n,o){let s=Math.abs(n),F=Math.abs(o);for(;F!==0;){const m=s%F;s=F,F=m}return s}function La(n){const o=[];for(let s=1;s<=n;s+=1)n%s===0&&o.push(s);return o}function Z(n,o,s){const F=new Array(s);let m=n;for(let p=0;p<s;p+=1)F[p]=m%o,m=Math.floor(m/o);return F}function ga(n,o){let s=0,F=1;for(let m=0;m<n.length;m+=1)s+=aa(n[m],o)*F,F*=o;return s}function _a(n,o,s){const F=Z(n,s.p,s.m),m=Z(o,s.p,s.m),p=new Array(s.m);for(let d=0;d<s.m;d+=1)p[d]=aa(F[d]+m[d],s.p);return ga(p,s.p)}function Aa(n,o,s){const F=Z(n,s.p,s.m),m=Z(o,s.p,s.m),p=new Array(s.m);for(let d=0;d<s.m;d+=1)p[d]=aa(F[d]-m[d],s.p);return ga(p,s.p)}function J(n,o,s){if(n===0||o===0)return 0;const F=Z(n,s.p,s.m),m=Z(o,s.p,s.m),p=new Array(s.m*2-1).fill(0);for(let d=0;d<s.m;d+=1)if(F[d]!==0)for(let e=0;e<s.m;e+=1)p[d+e]=aa(p[d+e]+F[d]*m[e],s.p);for(let d=p.length-1;d>=s.m;d-=1){const e=p[d];if(e===0)continue;const l=d-s.m;for(let j=0;j<=s.m;j+=1)p[l+j]=aa(p[l+j]-e*s.modulus[j],s.p)}return ga(p.slice(0,s.m),s.p)}function Xa(n,o,s){if(o===0)return 1;if(n===0)return 0;let F=1,m=n,p=o;for(;p>0;)(p&1)===1&&(F=J(F,m,s)),m=J(m,m,s),p>>=1;return F}function qa(n,o,s,F=!1){const m=[],p=o==="j",d=[];if(p)for(let e=0;e<n.length;e+=1)d.push(e);else for(let e=n.length-1;e>=0;e-=1)d.push(e);for(const e of d){const l=n[e];if(l!==0)if(e===0)m.push(String(l));else if(e===1)m.push(l===1?o:`${l}${o}`);else{const j=s?`${o}^{${e}}`:`${o}${B(e)}`;m.push(l===1?j:`${l}${j}`)}}return m.length===0?"0":m.join(F?"+":" + ")}function xa(n,o,s,F){if(n===0)return{text:"0",tex:"0",isMultiTerm:!1};if(n===1)return{text:"1",tex:"1",isMultiTerm:!1};if(o.q===4&&s!==null&&F!==null){if(n===s)return{text:"ω",tex:"\\omega",isMultiTerm:!1};if(n===F)return{text:"ω+1",tex:"\\omega + 1",isMultiTerm:!0}}const m=n%o.p;return{text:String(m),tex:String(m),isMultiTerm:!1}}function za(n,o,s,F){const m=[],p=[];for(let h=n.length-1;h>=0;h-=1){const T=n[h];if(T===0)continue;const X=xa(T,o,s,F);if(h===0)X.isMultiTerm&&m.length>0?(m.push(`(${X.tex})`),p.push(`(${X.text})`)):(m.push(X.tex),p.push(X.text));else if(h===1)T===1?(m.push("X"),p.push("X")):X.isMultiTerm?(m.push(`(${X.tex})X`),p.push(`(${X.text})X`)):(m.push(`${X.tex} X`),p.push(`${X.text}X`));else{const _=`X^{${h}}`,x=`X${B(h)}`;T===1?(m.push(_),p.push(x)):X.isMultiTerm?(m.push(`(${X.tex})${_}`),p.push(`(${X.text})${x}`)):(m.push(`${X.tex} ${_}`),p.push(`${X.text}${x}`))}}const d=m.length===0?"0":m.join(" + "),e=p.length===0?"0":p.join(" + "),l=m.length>=2?`(${d})`:d,j=m.length===0?["0"]:m;return{tex:d,factorTex:l,text:e,termTexs:j}}function Sa(n,o){return n===1?"amber":n===o?"primary":"violet"}function Wa(n){const o=n.isF16?Xa(2,5,n):null,s=o!==null?_a(o,1,n):null,F=new Map;let m=1;for(let t=0;t<n.size-1;t+=1)F.set(m,t),m=J(m,n.primId,n);const p=new Array(n.size);for(let t=0;t<n.size;t+=1)p[t]=t===0?0:Xa(t,n.q,n);let d=!0;for(let t=0;t<n.size;t+=1){let u=t;for(let g=0;g<n.n;g+=1)u=p[u];if(u!==t){d=!1;break}}const e=new Map;if(n.q===4&&o!==null&&s!==null){const t=[0,1,o,s];for(const u of t)for(const g of t){const E=_a(u,J(g,2,n),n),w=xa(u,n,o,s),K=xa(g,n,o,s);let k;if(g===0)k=w.tex;else{const v=g===1?"\\beta":K.isMultiTerm?`(${K.tex})\\beta`:`${K.tex}\\beta`;u===0?k=v:k=`${w.tex} + ${v}`}e.set(E,k)}}const l=new Array(n.size);for(let t=0;t<n.size;t+=1){const u=Z(t,n.p,n.m),g=F.get(t)??null,E=qa(u,n.varTex,!0,!1),w=qa(u,n.varText,!1,!0),K=o!==null&&t===o,k=s!==null&&t===s;let v,M;t===0?(v="0",M="0"):t===1?(v="1",M="1"):n.id==="F4_F2"||n.id==="F9_F3"?(v=w,M=E):K?(v="ω",M="\\omega"):k?(v="ω+1",M="\\omega + 1"):g!==null?(v=g===1?n.varText:`${n.varText}${B(g)}`,M=g===1?n.varTex:`${n.varTex}^{${g}}`):(v=w,M=E);let G=null,V=null;g!==null&&(G=`${n.primTex}^{${g}}`,V=`${n.primText}${B(g)}`);const $a=K?"\\omega":k?"\\omega + 1":null,oa=n.q===4?e.get(t)??null:null;l[t]={id:t,frobId:p[t],powerExp:g,nodeLabel:v,shortTex:M,primeBasisTex:E,primeBasisText:w,f4BasisTex:oa,f4AliasTex:$a,powerTex:G,powerText:V}}const j=new Set,h=[];for(let t=0;t<n.size;t+=1){if(j.has(t))continue;const u=[];let g=t;for(;!j.has(g);)j.add(g),u.push(g),g=p[g];h.push(u)}const T=t=>t===0?-3:t===1?-2:n.id==="F9_F3"?t:o!==null&&t===o?-1:s!==null&&t===s?0:l[t].powerExp??t+100,X=h.map(t=>{let u=0,g=T(t[0]);for(let E=1;E<t.length;E+=1){const w=T(t[E]);w<g&&(g=w,u=E)}return[...t.slice(u),...t.slice(0,u)]});X.sort((t,u)=>t.length!==u.length?t.length-u.length:T(t[0])-T(u[0]));const _=new Array(n.size).fill(0),x=X.map((t,u)=>{for(const K of t)_[K]=u;let g=[1];for(const K of t){const k=new Array(g.length+1).fill(0);for(let v=0;v<g.length;v+=1){k[v+1]=_a(k[v+1],g[v],n);const M=J(K,g[v],n);k[v]=Aa(k[v],M,n)}g=k}const E=za(g,n,o,s),w=t.map(K=>{if(K===0)return"X";const k=l[K];return`(X - ${k.shortTex.includes("+")?`(${k.shortTex})`:k.shortTex})`});return{index:u,ids:t,length:t.length,minPolyCoeffs:g,minPolyTex:E.tex,minPolyFactorTex:E.factorTex,minPolyText:E.text,minPolyTermTexs:E.termTexs,rootProductTex:w.join(""),rootFactorTexs:w}}),N=l.map(t=>({...t,orbitIndex:_[t.id]})),y=La(n.n),I=y.map(t=>{const u=x.filter(g=>g.length===t).length;return{d:t,orbitCount:u,elemCount:t*u,color:Sa(t,n.n)}}),Y=I.reduce((t,u)=>t+u.elemCount,0);return{spec:n,elements:N,orbits:x,divisors:y,degreeStats:I,totalElemsFromSum:Y,sigmaNIsIdentity:d}}function Ya(n,o){const m=new Map,p=[];let d={x:16,y:38,w:408,h:124},e=!1;const l=j=>n.orbits.filter(h=>h.length===j);if(n.spec.id==="F4_F2"){const j=l(1),h=l(2);p.push({id:"z1",label:"長さ d=1（基礎体 F₂ の固定点）",x:20,y:42,w:400,h:120},{id:"z2",label:"長さ d=2（軌道 1 本）",x:20,y:182,w:400,h:170});const T=[150,290];j.forEach((X,_)=>m.set(X.ids[0],{id:X.ids[0],x:T[_],y:116,r:20})),h[0]&&(m.set(h[0].ids[0],{id:h[0].ids[0],x:150,y:274,r:22}),m.set(h[0].ids[1],{id:h[0].ids[1],x:290,y:274,r:22})),d=o===1?{x:16,y:38,w:408,h:128}:{x:16,y:38,w:408,h:318}}else if(n.spec.id==="F9_F3"){e=!0;const j=l(1),h=l(2);p.push({id:"z1",label:"長さ d=1（基礎体 F₃ の固定点）",x:20,y:42,w:400,h:120},{id:"z2",label:"長さ d=2（軌道 3 本）",x:20,y:180,w:400,h:178});const T=[100,220,340];j.forEach((_,x)=>m.set(_.ids[0],{id:_.ids[0],x:T[x],y:116,r:19}));const X=[88,220,352];h.forEach((_,x)=>{const N=X[x];m.set(_.ids[0],{id:_.ids[0],x:N,y:234,r:19}),m.set(_.ids[1],{id:_.ids[1],x:N,y:318,r:19})}),d=o===1?{x:16,y:38,w:408,h:128}:{x:16,y:38,w:408,h:324}}else if(n.spec.id==="F8_F2"){const j=l(1),h=l(3);p.push({id:"z1",label:"長さ d=1（基礎体 F₂ の固定点）",x:20,y:42,w:400,h:114},{id:"z3",label:"長さ d=3（軌道 2 本）",x:20,y:174,w:400,h:184});const T=[150,290];j.forEach((y,I)=>m.set(y.ids[0],{id:y.ids[0],x:T[I],y:112,r:19}));const X=[122,318],_=284,x=48,N=[-Math.PI/2,Math.PI/6,5*Math.PI/6];h.forEach((y,I)=>{const Y=X[I];y.ids.forEach((t,u)=>{const g=N[u];m.set(t,{id:t,x:Y+x*Math.cos(g),y:_+x*Math.sin(g),r:19})})}),d=o===1?{x:16,y:38,w:408,h:122}:{x:16,y:38,w:408,h:324}}else if(n.spec.id==="F16_F2"){const j=l(1),h=l(2),T=l(4);p.push({id:"z1",label:"d=1（F₂）",x:20,y:42,w:190,h:114},{id:"z2",label:"d=2（F₄ \\ F₂）",x:222,y:42,w:198,h:114},{id:"z4",label:"長さ d=4（軌道 3 本：F₁₆ \\ F₄）",x:20,y:172,w:400,h:186});const X=[72,158];j.forEach((Y,t)=>m.set(Y.ids[0],{id:Y.ids[0],x:X[t],y:112,r:17.5})),h[0]&&(m.set(h[0].ids[0],{id:h[0].ids[0],x:274,y:108,r:17.5}),m.set(h[0].ids[1],{id:h[0].ids[1],x:368,y:108,r:17.5}));const _=[88,220,352],x=276,N=34,y=34,I=[[-N,-y],[N,-y],[N,y],[-N,y]];T.forEach((Y,t)=>{const u=_[t];Y.ids.forEach((g,E)=>{const[w,K]=I[E];m.set(g,{id:g,x:u+w,y:x+K,r:16.5})})}),o===1?d={x:16,y:38,w:198,h:122}:o===2?d={x:16,y:38,w:408,h:122}:d={x:16,y:38,w:408,h:324}}else{const j=l(1),h=l(2);p.push({id:"z1",label:"長さ d=1（基礎体 F₄ の固定点 4 元）",x:20,y:42,w:400,h:108},{id:"z2",label:"長さ d=2（軌道 6 本：F₁₆ \\ F₄）",x:20,y:164,w:400,h:194});const T=[72,170,268,366];j.forEach((x,N)=>m.set(x.ids[0],{id:x.ids[0],x:T[N],y:108,r:17.5}));const X=[88,220,352],_=[224,314];h.forEach((x,N)=>{const y=X[N%3],I=_[Math.floor(N/3)];m.set(x.ids[0],{id:x.ids[0],x:y-33,y:I,r:16.5}),m.set(x.ids[1],{id:x.ids[1],x:y+33,y:I,r:16.5})}),d=o===1?{x:16,y:38,w:408,h:116}:{x:16,y:38,w:408,h:324}}return{W:440,H:376,nodeMap:m,zones:p,fixFrame:d,twoCycleVertical:e}}function ja(n,o){(n.key==="Enter"||n.key===" ")&&(n.preventDefault(),o())}const Ta={primary:"var(--p3-primary)",secondary:"var(--p3-secondary)",rose:"var(--p3-rose)",amber:"var(--p3-amber)",violet:"var(--p3-violet)",warn:"var(--p3-warn)",muted:"var(--p3-muted)"},Ca={primary:"var(--p3-primary-soft)",secondary:"var(--p3-secondary-soft)",rose:"var(--p3-rose-soft)",amber:"var(--p3-amber-soft)",violet:"var(--p3-violet-soft)",warn:"var(--p3-rose-soft)",muted:"var(--p3-muted-soft)"};function Ba(){const n=S.useId(),[o,s]=S.useState(ca),[F,m]=S.useState(2),[p,d]=S.useState(ua),e=S.useMemo(()=>Q.find($=>$.id===o)??Q[0],[o]),l=S.useMemo(()=>Wa(e),[e]),j=S.useMemo(()=>Number.isInteger(F)&&F>=0&&F<e.size?F:e.defaultElemId,[F,e.size,e.defaultElemId]),h=U(Math.round(Number.isFinite(p)?p:1),1,e.n),T=Ma(h,e.n),X=S.useMemo(()=>{const $=new Set;for(const r of l.elements){let c=r.id;for(let f=0;f<h;f+=1)c=l.elements[c].frobId;c===r.id&&$.add(r.id)}return $},[l.elements,h]),_=l.elements[j],x=l.orbits[_.orbitIndex],N=l.elements[_.frobId],y=X.size,I=Math.pow(e.q,x.length),Y=S.useMemo(()=>{const $=x.ids.indexOf(_.id),r=$>=0?$:0,c=[];for(let f=0;f<x.length;f+=1){const b=x.ids[(r+f)%x.length];c.push(l.elements[b])}return c},[x,_.id,l.elements]),t=S.useMemo(()=>Ya(l,T),[l,T]),u=$=>{const r=Q.find(f=>f.id===$);if(!r)return;const c=e.isF16&&r.isF16;s($),c||m(r.defaultElemId),d(1)},g=$=>{Number.isInteger($)&&m(U($,0,e.size-1))},E=$=>{const r=Number($);Number.isInteger(r)&&g(r)},w=$=>{const r=Number($);Number.isFinite(r)&&d(U(Math.round(r),1,e.n))},K=()=>{m(_.frobId)},k=()=>{const $=Q.find(r=>r.id===ca)??Q[0];s(ca),m($.defaultElemId),d(ua)},v=`${n}-arr-muted`,M=`${n}-arr-orbit`,G=`${n}-arr-next`,V=`${n}-k-slider`,$a=`${n}-elem-select`,oa=[{id:"lg-sel",kind:"dot",color:"secondary",label:"選択中の元 x"},{id:"lg-orb",kind:"line",color:"primary",label:"選択中の軌道（σ）"},{id:"lg-nxt",kind:"line",color:"rose",label:"次の1歩 x → σ(x)"},{id:"lg-fix",kind:"band",color:"amber",label:`σ${B(h)} の固定点（${y} 個）`}],ya=[{id:"rg-fix",kind:"band",color:"amber",label:`固定体 Fix(σ${B(h)})`},{id:"rg-gen",kind:"dot",color:"secondary",label:"選択元の生成体・最小多項式"}],R=S.useMemo(()=>{const c=l.divisors,f=c.length,b=122,q=f===3?32:36,A=112,z=f===3?[138,82,26]:[124,42];return{W:440,H:162,items:c.map((P,W)=>({d:P,order:Math.pow(e.q,P),cx:A,cy:z[W],x:A-b/2,y:z[W]-q/2,w:b,h:q,isFixed:P===T,isGenerated:P===x.length,stepRatio:W>0?P/c[W-1]:null}))}},[l.divisors,e.q,T,x.length]),L=S.useMemo(()=>{let z=0;return{W:440,H:72,padL:14,barW:412,barY:22,barH:26,segments:l.degreeStats.map(P=>{const W=z;z+=P.elemCount;const na=14+W/e.size*412,ta=P.elemCount/e.size*412;return{...P,start:W,end:z,x:na,w:ta}})}},[l.degreeStats,e.size]),ea=S.useMemo(()=>{const $=`${e.q}^{${e.n}}`,r=l.degreeStats.map((b,q)=>q===0?`${b.d}\\cdot I_{${e.q}}(${b.d})`:`{}+ ${b.d}\\cdot I_{${e.q}}(${b.d})`),c=l.degreeStats.map((b,q)=>q===0?`${b.d}\\cdot ${b.orbitCount}`:`{}+ ${b.d}\\cdot ${b.orbitCount}`),f=String(l.totalElemsFromSum);return{lhsTex:$,symbolicTerms:r,numericTerms:c,totalTex:f}},[l.degreeStats,l.totalElemsFromSum,e.q,e.n]);return a.jsxs(Ia,{ariaLabel:"対話型図解 34.1：フロベニウス写像の軌道分解、固定体と部分体束、および最小多項式の対応",title:a.jsxs(a.Fragment,{children:["対話型図解 34.1：フロベニウス写像 ",a.jsx(i,{tex:"\\sigma(x)=x^q"})," の軌道・固定体・最小多項式"]}),subtitle:a.jsxs(a.Fragment,{children:["拡大体 ",a.jsx(i,{tex:`\\mathbb{F}_{${e.size}}/\\mathbb{F}_{${e.q}}`}),"（拡大次数"," ",a.jsx(i,{tex:`n = ${e.n}`}),"、関係式 ",a.jsx(i,{tex:e.relTex}),"）において、 フロベニウス写像 ",a.jsx(i,{tex:`\\sigma(x)=x^{${e.q}}`})," の各軌道がモニック既約多項式と 1 対 1 に対応し、",a.jsx(i,{tex:`\\sigma^{${h}}`})," の固定点が部分体"," ",a.jsx(i,{tex:`\\mathbb{F}_{${y}}`})," を成す様子を観察します。"]}),questions:[a.jsxs(a.Fragment,{children:[a.jsx(i,{tex:"\\mathbb{F}_{16}/\\mathbb{F}_2"})," でスライダー ",a.jsx(i,{tex:"k"})," を"," ",a.jsx(i,{tex:"1 \\to 2 \\to 3 \\to 4"})," と動かし、",a.jsx(i,{tex:"\\gcd(k, 4)"})," に応じて固定体が"," ",a.jsx(i,{tex:"\\mathbb{F}_2 \\to \\mathbb{F}_4 \\to \\mathbb{F}_2 \\to \\mathbb{F}_{16}"})," と切り替わり、",a.jsx(i,{tex:"k=4"})," で ",a.jsx(i,{tex:"\\sigma^4=\\mathrm{id}"})," となることを確かめましょう。"]}),a.jsxs(a.Fragment,{children:[a.jsx(i,{tex:"\\mathbb{F}_{16}"})," で元 ",a.jsx(i,{tex:"\\beta"})," を選んだまま写像を"," ",a.jsx(i,{tex:"x\\mapsto x^2"})," から ",a.jsx(i,{tex:"x\\mapsto x^4"})," へ切り替え、長さ 4 の軌道が長さ 2 の 2 軌道へ分裂し、",a.jsx(i,{tex:"\\mathbb{F}_2"})," 上の 4 次既約多項式 ",a.jsx(i,{tex:"X^4+X+1"})," が"," ",a.jsx(i,{tex:"\\mathbb{F}_4"})," 上で ",a.jsx(i,{tex:"(X^2+X+\\omega)(X^2+X+\\omega+1)"})," に分解される様子を見比べましょう。"]}),a.jsxs(a.Fragment,{children:["各モデルで右の既約因子をクリックして軌道長 ",a.jsx(i,{tex:"d"})," と次数 ",a.jsx(i,{tex:"\\deg m_x"})," の一致を確認し、 全因子の次数和が必ず ",a.jsx(i,{tex:"q^n = \\sum_{d\\mid n} d\\, I_q(d)"})," となることを確かめましょう。"]})],disclaimer:"注記：本図解は 5 つの小規模有限体拡大に対する厳密な有限体演算の結果を可視化した直感補助であり、フロベニウス自己同型による部分体対応や既約多項式の個数公式などの一般証明の代わりにはなりません。",children:[a.jsxs("div",{className:"frob-grid is-top",children:[a.jsx(Fa,{heading:a.jsxs(a.Fragment,{children:["フロベニウス軌道 ",a.jsx(i,{tex:`\\sigma(x)=x^{${e.q}}`})]}),note:"全ノードクリック可（自己ループ＝固定点）",legend:oa,children:a.jsx("div",{className:"p3-svg-wrap",children:a.jsxs("svg",{className:"p3-svg",viewBox:`0 0 ${t.W} ${t.H}`,role:"img","aria-label":`${e.shortName} のフロベニウス写像 σ(x)=x^${e.q} の有向グラフ。選択元 ${_.nodeLabel}、軌道長 ${x.length}、k=${h} の固定点数 ${y}`,children:[a.jsxs("defs",{children:[a.jsx("marker",{id:v,viewBox:"0 0 10 10",refX:"8.4",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto",children:a.jsx("path",{d:"M 0 1.4 L 9 5 L 0 8.6 z",fill:"var(--p3-muted)"})}),a.jsx("marker",{id:M,viewBox:"0 0 10 10",refX:"8.4",refY:"5",markerWidth:"6.6",markerHeight:"6.6",orient:"auto",children:a.jsx("path",{d:"M 0 1.2 L 9 5 L 0 8.8 z",fill:"var(--p3-primary)"})}),a.jsx("marker",{id:G,viewBox:"0 0 10 10",refX:"8.4",refY:"5",markerWidth:"7",markerHeight:"7",orient:"auto",children:a.jsx("path",{d:"M 0 1.2 L 9 5 L 0 8.8 z",fill:"var(--p3-rose)"})})]}),a.jsx("rect",{x:2,y:2,width:t.W-4,height:t.H-4,rx:6,fill:"var(--bg-sub)",stroke:"var(--border)",strokeWidth:1}),a.jsxs("g",{pointerEvents:"none",children:[a.jsxs("text",{x:14,y:22,textAnchor:"start",fontSize:11.5,fontWeight:700,fill:"var(--text-main)",className:"p3-svg-math",children:["σ(x) = x",B(e.q),"（",e.shortName,", n=",e.n,"）"]}),a.jsxs("text",{x:t.W-14,y:22,textAnchor:"end",fontSize:11,fontWeight:700,fill:"var(--p3-amber)",className:"p3-svg-math",children:["Fix(σ",B(h),") = F",ma(y),"（",y,"元）"]})]}),t.zones.map($=>a.jsxs("g",{pointerEvents:"none",children:[a.jsx("rect",{x:$.x,y:$.y,width:$.w,height:$.h,rx:7,fill:"var(--bg-main)",stroke:"var(--border-subtle)",strokeWidth:1}),a.jsx("text",{x:$.x+10,y:$.y+15,textAnchor:"start",fontSize:10.2,fontWeight:600,fill:"var(--text-sub)",children:$.label})]},$.id)),a.jsx("rect",{x:t.fixFrame.x,y:t.fixFrame.y,width:t.fixFrame.w,height:t.fixFrame.h,rx:9,fill:"var(--p3-amber-soft)",fillOpacity:.32,stroke:"var(--p3-amber)",strokeWidth:2,strokeDasharray:"6 3.5",pointerEvents:"none"}),l.orbits.map($=>{const r=$.index===x.index;return $.ids.map(c=>{const f=l.elements[c].frobId,b=t.nodeMap.get(c),q=t.nodeMap.get(f);if(!b||!q)return null;const A=c===_.id,z=A?"var(--p3-rose)":r?"var(--p3-primary)":"var(--p3-muted)",O=A?`url(#${G})`:r?`url(#${M})`:`url(#${v})`,P=A?2.5:r?2.1:1.35,W=A||r?1:.72;if(c===f){const C=b.r,ha=b.x-C*.52,ia=b.y-C*.85,H=b.x+C*.64,D=b.y-C*.94,ra=b.x-C*1.32,sa=b.y-C*2.42,da=b.x+C*1.32,pa=b.y-C*2.42;return a.jsx("path",{d:`M ${ha.toFixed(1)},${ia.toFixed(1)} C ${ra.toFixed(1)},${sa.toFixed(1)} ${da.toFixed(1)},${pa.toFixed(1)} ${H.toFixed(1)},${D.toFixed(1)}`,fill:"none",stroke:z,strokeWidth:P,opacity:W,markerEnd:O},`e-${c}`)}const na=q.x-b.x,ta=q.y-b.y,fa=Math.hypot(na,ta)||1,ba=na/fa,la=ta/fa;if($.length===2){const C=la,ha=-ba,ia=e.id==="F4_F2"?42:t.twoCycleVertical?28:e.id==="F16_F2"?26:24,H=(b.x+q.x)*.5+C*ia,D=(b.y+q.y)*.5+ha*ia,ra=Math.hypot(H-b.x,D-b.y)||1,sa=Math.hypot(q.x-H,q.y-D)||1,da=b.x+(H-b.x)/ra*(b.r+1.5),pa=b.y+(D-b.y)/ra*(b.r+1.5),Ka=q.x-(q.x-H)/sa*(q.r+5),wa=q.y-(q.y-D)/sa*(q.r+5);return a.jsx("path",{d:`M ${da.toFixed(1)},${pa.toFixed(1)} Q ${H.toFixed(1)},${D.toFixed(1)} ${Ka.toFixed(1)},${wa.toFixed(1)}`,fill:"none",stroke:z,strokeWidth:P,opacity:W,markerEnd:O},`e-${c}`)}const va=b.x+ba*(b.r+1.5),Ea=b.y+la*(b.r+1.5),ka=q.x-ba*(q.r+5),Na=q.y-la*(q.r+5);return a.jsx("line",{x1:va,y1:Ea,x2:ka,y2:Na,stroke:z,strokeWidth:P,opacity:W,markerEnd:O},`e-${c}`)})}),l.elements.map($=>{const r=t.nodeMap.get($.id);if(!r)return null;const c=$.id===_.id,f=$.orbitIndex===x.index,b=X.has($.id),q=c?"var(--p3-secondary)":f?"var(--p3-primary-soft)":"var(--bg-main)",A=c?"var(--p3-secondary)":f?"var(--p3-primary)":b?"var(--p3-amber)":"var(--border)",z=c?"var(--bg-main)":"var(--text-main)",O=$.nodeLabel.length>=4?10.2:$.nodeLabel.length===3?10.8:12;return a.jsxs("g",{className:"frob-svg-interactive",role:"button",tabIndex:0,"aria-label":`元 ${$.nodeLabel}（軌道長 ${l.orbits[$.orbitIndex].length}${b?`、σの${h}乗の固定点`:""}）を選択`,"aria-pressed":c,onClick:()=>g($.id),onKeyDown:P=>ja(P,()=>g($.id)),children:[a.jsx("circle",{className:"frob-svg-focus-ring",cx:r.x,cy:r.y,r:r.r+5.5,fill:"none",stroke:"var(--accent)",strokeWidth:2}),b?a.jsx("circle",{cx:r.x,cy:r.y,r:r.r+3,fill:"none",stroke:"var(--p3-amber)",strokeWidth:1.3,strokeDasharray:"2.5 2"}):null,a.jsx("circle",{cx:r.x,cy:r.y,r:r.r,fill:q,stroke:A,strokeWidth:c||f?2.1:1.4}),a.jsx("text",{x:r.x,y:r.y+4,textAnchor:"middle",fontSize:O,fontWeight:c||f?700:600,fill:z,className:"p3-svg-math",children:$.nodeLabel})]},`n-${$.id}`)})]})})}),a.jsxs(Fa,{heading:"部分体の包含図・次数内訳・既約因子",note:"部分体・因子クリック連動",legend:ya,children:[a.jsxs("div",{className:"frob-section-head",children:[a.jsxs("span",{children:["基礎体を含む部分体の包含図（",a.jsx(i,{tex:`d \\mid ${e.n}`}),"）"]}),a.jsx("span",{className:"frob-section-sub",children:"クリックで固定体切替"})]}),a.jsx("div",{className:"p3-svg-wrap",children:a.jsxs("svg",{className:"p3-svg",viewBox:`0 0 ${R.W} ${R.H}`,role:"img","aria-label":`${e.shortName} の基礎体を含む部分体の包含図。固定体は F_${y}、選択元の生成体は F_${I}`,children:[a.jsx("rect",{x:2,y:2,width:R.W-4,height:R.H-4,rx:6,fill:"var(--bg-sub)",stroke:"var(--border)",strokeWidth:1}),R.items.map(($,r)=>{if(r===0)return null;const c=R.items[r-1],f=$.y+$.h,b=c.y,q=(f+b)*.5;return a.jsxs("g",{pointerEvents:"none",children:[a.jsx("line",{x1:$.cx,y1:b,x2:$.cx,y2:f,stroke:"var(--p3-axis)",strokeWidth:1.8}),$.stepRatio!==null?a.jsxs("text",{x:$.cx-10,y:q+4,textAnchor:"end",fontSize:10.5,fontWeight:600,fill:"var(--text-sub)",className:"p3-svg-math",children:["次数 ",$.stepRatio]}):null]},`sub-edge-${$.d}`)}),R.items.map($=>{const r=$.isGenerated?"var(--p3-secondary-soft)":"var(--bg-main)",c=$.isGenerated?"var(--p3-secondary)":"var(--border)",f=$.x+$.w+14,b=f+60,q=$.isFixed?b+86:f+60;return a.jsxs("g",{className:"frob-svg-interactive",role:"button",tabIndex:0,"aria-label":`部分体 F_${$.order}（拡大次数 d=${$.d}、位数 ${$.order}${$.isFixed?"、現在の固定体":""}${$.isGenerated?"、選択元の生成部分体":""}）。クリックで k=${$.d} に切替`,"aria-pressed":$.isFixed,onClick:()=>d($.d),onKeyDown:A=>ja(A,()=>d($.d)),children:[a.jsx("rect",{className:"frob-svg-focus-ring",x:$.x-6,y:$.y-6,width:$.w+12,height:$.h+12,rx:9,fill:"none",stroke:"var(--accent)",strokeWidth:2}),$.isFixed?a.jsx("rect",{x:$.x-4,y:$.y-4,width:$.w+8,height:$.h+8,rx:8,fill:"var(--p3-amber-soft)",fillOpacity:.35,stroke:"var(--p3-amber)",strokeWidth:2,strokeDasharray:"5 3"}):null,a.jsx("rect",{x:$.x,y:$.y,width:$.w,height:$.h,rx:6,fill:r,stroke:c,strokeWidth:$.isGenerated?2:1.3}),a.jsxs("text",{x:$.cx,y:$.cy+4.5,textAnchor:"middle",fontSize:12.2,fontWeight:700,fill:$.isGenerated?"var(--p3-secondary)":"var(--text-main)",className:"p3-svg-math",children:["F",ma($.order),"（d=",$.d,"）"]}),a.jsxs("text",{x:f,y:$.cy+4,textAnchor:"start",fontSize:11,fontWeight:600,fill:"var(--text-sub)",children:[$.order," 元"]}),$.isFixed?a.jsxs("g",{pointerEvents:"none",children:[a.jsx("rect",{x:b,y:$.cy-10,width:78,height:20,rx:10,fill:"var(--p3-badge-amber-bg)",stroke:"var(--p3-badge-amber-border)",strokeWidth:1}),a.jsxs("text",{x:b+39,y:$.cy+3.8,textAnchor:"middle",fontSize:10,fontWeight:700,fill:"var(--p3-badge-amber-text)",children:["Fix(σ",B(h),")"]})]}):null,$.isGenerated?a.jsxs("g",{pointerEvents:"none",children:[a.jsx("rect",{x:q,y:$.cy-10,width:84,height:20,rx:10,fill:"var(--p3-badge-ok-bg)",stroke:"var(--p3-badge-ok-border)",strokeWidth:1}),a.jsxs("text",{x:q+42,y:$.cy+3.8,textAnchor:"middle",fontSize:10,fontWeight:700,fill:"var(--p3-badge-ok-text)",children:["生成体 F",ma(e.q),"(x)"]})]}):null]},`sub-${$.d}`)})]})}),a.jsxs("div",{className:"frob-section-head",children:[a.jsxs("span",{children:["次数内訳の帯グラフ（",a.jsx(i,{tex:"q^n = \\sum_{d\\mid n} d\\,I_q(d)"}),"）"]}),a.jsxs("span",{className:"frob-section-sub",children:["計 ",e.size," 元"]})]}),a.jsx("div",{className:"p3-svg-wrap",children:a.jsxs("svg",{className:"p3-svg",viewBox:`0 0 ${L.W} ${L.H}`,role:"img","aria-label":`次数内訳の帯グラフ：合計 ${e.size} 元`,children:[a.jsx("text",{x:L.padL,y:14,textAnchor:"start",fontSize:10.2,fill:"var(--text-sub)",children:"0"}),L.segments.map(($,r)=>{const c=r===L.segments.length-1,f=$.x+$.w;return a.jsxs("g",{children:[a.jsx("line",{x1:f,y1:17,x2:f,y2:L.barY+L.barH+4,stroke:"var(--p3-grid)",strokeWidth:1}),a.jsx("text",{x:f,y:14,textAnchor:c?"end":"middle",fontSize:10.2,fontWeight:c?700:500,fill:"var(--text-sub)",children:$.end})]},`tick-${$.d}`)}),L.segments.map($=>{const r=$.d===x.length,c=Ta[$.color],f=Ca[$.color],b=$.w>=96?`d=${$.d}（${$.d}×${$.orbitCount}=${$.elemCount}）`:$.w>=40?`d=${$.d}`:"";return a.jsxs("g",{children:[a.jsx("rect",{x:$.x+1,y:L.barY,width:Math.max(2,$.w-2),height:L.barH,rx:4,fill:r?c:f,stroke:r?"var(--p3-secondary)":c,strokeWidth:r?2.2:1.3}),b?a.jsx("text",{x:$.x+$.w*.5,y:L.barY+L.barH*.5+4,textAnchor:"middle",fontSize:10.8,fontWeight:700,fill:r?"var(--bg-main)":"var(--text-main)",children:b}):null]},`seg-${$.d}`)}),a.jsxs("text",{x:L.W*.5,y:L.H-7,textAnchor:"middle",fontSize:10,fill:"var(--text-sub)",children:["各次数の既約因子が占める元の個数 d·I",ma(e.q),"(d)（合計 ",e.size,"）"]})]})}),a.jsx("div",{className:"frob-band-chips","aria-label":"次数ごとの内訳",children:l.degreeStats.map($=>{const r=$.d===x.length;return a.jsxs("span",{className:`frob-band-chip${r?" is-current":""}`,children:[a.jsx("span",{className:"p3-swatch-bar",style:{backgroundColor:Ta[$.color]}}),a.jsxs("span",{children:["d=",$.d,": ",$.d,"×",$.orbitCount,"=",$.elemCount,"（I=",$.orbitCount,"）"]})]},$.d)})}),a.jsxs("div",{className:"frob-section-head",children:[a.jsxs("span",{children:["既約因子一覧（",a.jsx(i,{tex:`\\mathbb{F}_{${e.q}}[X]`}),"、計 ",l.orbits.length," 個）"]}),a.jsx("span",{className:"frob-section-sub",children:"軌道と 1 対 1 対応"})]}),a.jsx("div",{className:"frob-factor-grid",role:"group","aria-label":"最小多項式（既約因子）の一覧",children:l.orbits.map($=>{const r=$.index===x.index,c=$.ids.every(f=>X.has(f));return a.jsxs("button",{type:"button",className:`frob-factor-btn${r?" is-active":""}${c?" is-fixed":""}`,"aria-pressed":r,"aria-label":`次数 ${$.length} の既約因子 ${$.minPolyText}${c?"（固定体に含まれる）":""}を選択`,onClick:()=>g($.ids[0]),children:[a.jsxs("span",{className:"frob-deg-tag",children:["d=",$.length]}),a.jsx(i,{tex:$.minPolyTex})]},$.index)})})]})]}),a.jsxs("div",{className:"frob-grid is-bottom",children:[a.jsxs("div",{className:"p3-card",children:[a.jsxs("h5",{className:"p3-card-title",children:["操作：モデル・写像・反復回数 ",a.jsx(i,{tex:"k"}),"・元 ",a.jsx(i,{tex:"x"})]}),a.jsxs("div",{className:"p3-control-block",children:[a.jsxs("div",{className:"p3-control-label",children:[a.jsxs("span",{children:["拡大モデル ",a.jsx(i,{tex:"\\mathbb{F}_{q^n}/\\mathbb{F}_q"})]}),a.jsxs("span",{className:"p3-mono",children:["q=",e.q,", n=",e.n]})]}),a.jsx("div",{className:"p3-btn-row",role:"group","aria-label":"拡大モデル選択",children:Q.map($=>{const r=$.id===e.id;return a.jsx("button",{type:"button",className:`p3-chip-btn is-sm${r?" is-active":""}`,"aria-pressed":r,onClick:()=>u($.id),children:$.chipLabel},$.id)})})]}),e.isF16?a.jsxs("div",{className:"p3-control-block",children:[a.jsx("div",{className:"p3-control-label",children:a.jsxs("span",{children:[a.jsx(i,{tex:"\\mathbb{F}_{16}"})," のフロベニウス写像切替（選択元を維持）"]})}),a.jsxs("div",{className:"p3-segmented",role:"group","aria-label":"F16の写像切替",children:[a.jsx("button",{type:"button",className:`p3-segmented-btn${e.id==="F16_F2"?" is-active":""}`,"aria-pressed":e.id==="F16_F2",onClick:()=>u("F16_F2"),children:"x → x²（F₁₆/F₂, n=4）"}),a.jsx("button",{type:"button",className:`p3-segmented-btn${e.id==="F16_F4"?" is-active":""}`,"aria-pressed":e.id==="F16_F4",onClick:()=>u("F16_F4"),children:"x → x⁴（F₁₆/F₄, n=2）"})]}),a.jsxs("p",{className:"p3-help-note",children:["同じ元 ",a.jsx(i,{tex:_.shortTex})," を保ったまま、基礎体を"," ",a.jsx(i,{tex:"\\mathbb{F}_2"})," と ",a.jsx(i,{tex:"\\mathbb{F}_4"})," で切り替えられます。"]})]}):null,a.jsxs("div",{className:"p3-control-block",children:[a.jsxs("label",{htmlFor:V,className:"p3-control-label",children:[a.jsxs("span",{children:["反復回数 ",a.jsx(i,{tex:"k"}),"（",a.jsx(i,{tex:"\\sigma^k"})," の固定点と固定体）"]}),a.jsxs("span",{className:"p3-mono",children:["k = ",h," / ",e.n,"（gcd=",T,", ",y," 個）"]})]}),a.jsx("input",{id:V,type:"range",className:"p3-slider",min:1,max:e.n,step:1,value:h,onChange:$=>w($.target.value)}),a.jsx("div",{className:"p3-slider-scale",children:Array.from({length:e.n},($,r)=>r+1).map($=>a.jsx("span",{children:$===e.n?`${$} (id)`:String($)},$))}),a.jsxs("div",{className:"p3-btn-row",children:[a.jsx("button",{type:"button",className:"p3-chip-btn is-sm",disabled:h<=1,onClick:()=>d(U(h-1,1,e.n)),children:"k − 1"}),a.jsx("button",{type:"button",className:"p3-chip-btn is-sm",disabled:h>=e.n,onClick:()=>d(U(h+1,1,e.n)),children:"k + 1"}),a.jsxs("button",{type:"button",className:`p3-chip-btn is-sm${h===e.n?" is-active":""}`,onClick:()=>d(e.n),children:["k = n（σ",B(e.n)," = id）"]})]})]}),a.jsxs("div",{className:"p3-control-block",children:[a.jsxs("label",{htmlFor:$a,className:"p3-control-label",children:[a.jsxs("span",{children:["注目する元 ",a.jsx(i,{tex:`x \\in \\mathbb{F}_{${e.size}}`})]}),a.jsxs("span",{className:"p3-mono",children:["x = ",_.nodeLabel]})]}),a.jsx("select",{id:$a,className:"frob-select",value:String(_.id),onChange:$=>E($.target.value),children:l.elements.map($=>{const r=l.orbits[$.orbitIndex].length,c=$.powerText?`べき ${$.powerText}`:"零元・べき表示なし";return a.jsxs("option",{value:String($.id),children:[$.nodeLabel,"（基底: ",$.primeBasisText,"／",c,"／軌道長 ",r,"）"]},$.id)})}),a.jsxs("div",{className:"p3-btn-row",children:[a.jsxs("button",{type:"button",className:"p3-chip-btn is-active",onClick:K,children:["1ステップ進む（x → σ(x) = ",N.nodeLabel,"）"]}),a.jsx("button",{type:"button",className:"p3-chip-btn is-reset",onClick:k,children:"リセット"})]}),a.jsx("p",{className:"p3-help-note",children:"左図の全ノードまたは右の既約因子をクリック（Enter / Space）しても選択できます。"})]})]}),a.jsxs("div",{className:"p3-card",children:[a.jsxs("div",{className:"p3-subhead",children:[a.jsx("span",{children:"選択元と最小多項式の読取"}),x.length===1?a.jsx("span",{className:"p3-kind-tag is-amber",children:"固定点（d = 1）"}):X.has(_.id)?a.jsxs("span",{className:"p3-kind-tag is-amber",children:[a.jsx(i,{tex:`\\sigma^{${h}}`})," の固定点（d = ",x.length,"）"]}):a.jsxs("span",{className:"p3-kind-tag is-exact",children:["軌道長 d = ",x.length]})]}),a.jsxs("dl",{className:"p3-readout-list",children:[a.jsxs("div",{className:"p3-readout-row is-highlight",children:[a.jsx("dt",{className:"p3-readout-key",children:"基底表示・べき表示"}),a.jsx("dd",{className:"p3-readout-val is-secondary",children:e.q===4&&_.f4BasisTex!==null?a.jsx(i,{tex:`x = ${_.f4BasisTex}`}):a.jsx(i,{tex:`x = ${_.primeBasisTex}`})}),a.jsxs("dd",{className:"p3-readout-sub",children:[e.q===4&&_.f4BasisTex!==null?a.jsxs(a.Fragment,{children:[a.jsx(i,{tex:"\\mathbb{F}_4"}),"-基底 ",a.jsx(i,{tex:"\\{1,\\beta\\}"})," 表示／",a.jsx(i,{tex:"\\mathbb{F}_2"}),"-基底：",a.jsx(i,{tex:_.primeBasisTex}),_.f4AliasTex?a.jsxs(a.Fragment,{children:["（",a.jsx(i,{tex:`= ${_.f4AliasTex} \\in \\mathbb{F}_4`}),"）"]}):null,a.jsx("br",{})]}):_.f4AliasTex?a.jsxs(a.Fragment,{children:["中間体 ",a.jsx(i,{tex:"\\mathbb{F}_4"})," の元：",a.jsx(i,{tex:`${_.f4AliasTex} = ${_.primeBasisTex}`}),a.jsx("br",{})]}):null,"べき表示：",_.powerTex!==null?a.jsxs(a.Fragment,{children:[a.jsx(i,{tex:`x = ${_.powerTex}`}),"（原始元"," ",a.jsx(i,{tex:e.primBaseTex}),"）"]}):a.jsxs(a.Fragment,{children:[a.jsx(i,{tex:"0"})," は乗法群"," ",a.jsx(i,{tex:`\\mathbb{F}_{${e.size}}^{\\times}`})," 外（べき表示対象外）"]})]})]}),a.jsxs("div",{className:"p3-readout-row",children:[a.jsxs("dt",{className:"p3-readout-key",children:["フロベニウス軌道列（",a.jsx(i,{tex:`\\sigma(x)=x^{${e.q}}`}),"）"]}),a.jsx("dd",{className:"p3-readout-sub",style:{textAlign:"left"},children:a.jsxs("div",{className:"frob-orbit-seq","aria-label":"選択元のフロベニウス軌道列",children:[Y.map(($,r)=>a.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:"4px"},children:[a.jsx("span",{className:`frob-orbit-chip${r===0?" is-current":r===1?" is-next":""}`,children:a.jsx(i,{tex:$.shortTex})}),a.jsx("span",{className:"frob-orbit-arrow",children:"→"})]},`oc-${$.id}`)),a.jsx("span",{className:"frob-orbit-chip is-current",children:a.jsx(i,{tex:_.shortTex})})]})})]}),a.jsxs("div",{className:"p3-readout-row",children:[a.jsx("dt",{className:"p3-readout-key",children:"軌道長・生成部分体"}),a.jsx("dd",{className:"p3-readout-val is-primary",children:a.jsx(i,{tex:`d = ${x.length},\\; |\\mathbb{F}_{${e.q}}(x)| = ${e.q}^{${x.length}} = ${I}`})}),a.jsxs("dd",{className:"p3-readout-sub",children:[a.jsx(i,{tex:`d = ${x.length} \\mid n = ${e.n}`}),"、生成部分体 ",a.jsx(i,{tex:`\\mathbb{F}_{${e.q}}(x) = \\mathbb{F}_{${I}}`})]})]}),a.jsxs("div",{className:"p3-readout-row",children:[a.jsxs("dt",{className:"p3-readout-key",children:["最小多項式（",a.jsx(i,{tex:`\\mathbb{F}_{${e.q}}[X]`})," 上）"]}),a.jsxs("dd",{className:"p3-readout-val is-secondary frob-poly-val",children:[a.jsx(i,{tex:"m_x(X)"}),x.minPolyTermTexs.map(($,r)=>a.jsx(i,{tex:r===0?`{}= ${$}`:`{}+ ${$}`},`mval-${r}`))]}),a.jsxs("dd",{className:"p3-readout-sub frob-root-expand",children:[a.jsx("div",{className:"frob-root-expand-label",children:"軌道上の共役根展開："}),a.jsxs("div",{className:"frob-root-expand-body",children:[a.jsx("div",{className:"frob-root-product",children:x.rootFactorTexs.map(($,r)=>a.jsx(i,{tex:$},`rf-${r}`))}),a.jsxs("div",{className:"frob-root-minpoly",children:[a.jsx("span",{className:"frob-eq-op",children:a.jsx(i,{tex:"="})}),a.jsx("div",{className:"frob-poly-terms",children:x.minPolyTermTexs.map(($,r)=>a.jsx(i,{tex:r===0?$:`{}+ ${$}`},`mp-${r}`))})]})]})]})]}),a.jsxs("div",{className:"p3-readout-row",children:[a.jsxs("dt",{className:"p3-readout-key",children:[a.jsx(i,{tex:`\\sigma^{${h}}`})," の固定体と ",a.jsx(i,{tex:`\\sigma^{${e.n}}=\\mathrm{id}`})]}),a.jsx("dd",{className:"p3-readout-val is-amber",children:a.jsx(i,{tex:`|\\operatorname{Fix}(\\sigma^{${h}})| = ${e.q}^{\\gcd(${h},${e.n})} = ${e.q}^{${T}} = ${y}`})}),a.jsxs("dd",{className:"p3-readout-sub",children:["固定体 ",a.jsx(i,{tex:`\\operatorname{Fix}(\\sigma^{${h}}) = \\mathbb{F}_{${y}}`}),"。拡大次数 ",a.jsx(i,{tex:`n = [\\mathbb{F}_{${e.size}}:\\mathbb{F}_{${e.q}}] = ${e.n}`})," で常に"," ",a.jsx(i,{tex:`\\sigma^{${e.n}} = \\mathrm{id}`}),l.sigmaNIsIdentity?"（全元で検証済）":"","。"]})]})]}),a.jsx("div",{className:"p3-subhead",children:a.jsxs("span",{children:["全因子の和と ",a.jsx(i,{tex:`X^{${e.size}} - X`})," の既約因子分解"]})}),a.jsxs("div",{className:"p3-insight-box",style:{marginTop:0},children:[a.jsxs("div",{className:"frob-sum-identity",children:[a.jsxs("div",{className:"frob-sum-head",children:[a.jsx("strong",{children:"個数恒等式："}),a.jsx(i,{tex:ea.lhsTex})]}),a.jsxs("div",{className:"frob-sum-steps","aria-label":"個数恒等式の展開",children:[a.jsxs("div",{className:"frob-sum-step",children:[a.jsx("span",{className:"frob-eq-op",children:a.jsx(i,{tex:"="})}),a.jsx("div",{className:"frob-poly-terms",children:ea.symbolicTerms.map(($,r)=>a.jsx(i,{tex:$},`sym-${r}`))})]}),a.jsxs("div",{className:"frob-sum-step",children:[a.jsx("span",{className:"frob-eq-op",children:a.jsx(i,{tex:"="})}),a.jsx("div",{className:"frob-poly-terms",children:ea.numericTerms.map(($,r)=>a.jsx(i,{tex:$},`num-${r}`))})]}),a.jsxs("div",{className:"frob-sum-step",children:[a.jsx("span",{className:"frob-eq-op",children:a.jsx(i,{tex:"="})}),a.jsx("div",{className:"frob-poly-terms",children:a.jsx(i,{tex:ea.totalTex})})]})]})]}),a.jsxs("div",{className:"frob-factor-eq","aria-label":`Xの${e.size}乗引くXの既約因子分解`,children:[a.jsx(i,{tex:`X^{${e.size}} - X =`}),l.orbits.map($=>{const r=$.index===x.index,c=$.minPolyTermTexs;return a.jsx("span",{className:`frob-factor-term${r?" is-active":""}`,children:c.length>=2?c.map((f,b)=>{const q=b===0,A=b===c.length-1,z=q?`(${f}`:A?`{}+ ${f})`:`{}+ ${f}`;return a.jsx(i,{tex:z},`ft-${b}`)}):a.jsx(i,{tex:$.minPolyFactorTex})},`feq-${$.index}`)})]})]})]})]})]})}const Da=`# 第<!--chnum:frobenius-orbits-->34<!--/chnum-->章 標数$p$のフロベニウス写像——固定体・軌道と$X^{q^n}-X$の既約分解

<!--ch:polynomial-rings-->[第32章](./ch32-ideals-and-polynomial-rings.md)<!--/ch-->と<!--ch:finite-fields-->[第33章](./ch33-polynomial-rings-and-finite-fields.md)<!--/ch-->では、多項式環の一意分解と分解体を土台にして素数冪位数$q = p^r$の有限体$\\mathbb{F}_q$の存在と一意性を確立し、その**乗法群$\\mathbb{F}_q^\\times$が巡回群になる**ことを証明した。しかし<!--ref:finite-fields#sec-33-3|第{n}章 §{n}.3-->[第33章 §33.3](./ch33-polynomial-rings-and-finite-fields.md#sec-33-3)<!--/ref-->の$\\mathbb{F}_9 = \\mathbb{F}_3[T]/(T^2 + 1)$で見た通り、原始元$\\gamma = 1 + \\omega$を掛ける写像$L(x) = \\gamma x$は加法を保つ一方で$L(1) = \\gamma \\ne 1$、$L(1 \\cdot 1) = \\gamma \\ne \\gamma^2 = L(1)L(1)$より乗法を保たず（乗法は保つが一般には加法を保たない<!--ref:frobenius-orbits#sec-34-1|§{n}.1-->[§34.1](#sec-34-1)<!--/ref-->の冪写像$x \\mapsto x^m$とも異なる）、その反復による$1$つの巡回順では$\\omega$と$2\\omega$（$T^2 + 1$の根）や$1 + \\omega$と$1 + 2\\omega$（$T^2 + T + 2$の根）のように既約因子ごとへ軌道が分かれない。これに対し$x \\mapsto x^3$は加法と乗法の両方を保ち、$\\mathbb{F}_3$を各点固定しつつこれら$2$組も分ける。

そこで第VI部の第$3$章となる本章では、**加法と乗法の両方を同時に保つ対称性（体自己同型）**が有限体の部分体や多項式$X^{q^n} - X$の既約分解をどこまで決定するのかを解き明かす。その鍵を握るのが、標数$p$の二項公式$(x + y)^p = x^p + y^p$から生まれる**フロベニウス写像**である。本章ではまず、無限体を含む標数$p$の任意の体で$p$乗写像$\\varphi_p(x) = x^p$とその反復$\\varphi_p^k(x) = x^{p^k}$（$\\mathbb{F}_q$の拡大体上では$q$乗写像$\\mathrm{Frob}_q(x) = x^q$）が単射な体準同型となり、有限体上では自動的に全単射（体自己同型）となる一方、無限体$\\mathbb{F}_p(T)$では$\\varphi_p$が全射にならないことを証明する（<!--ref:frobenius-orbits#sec-34-1|§{n}.1-->[§34.1](#sec-34-1)<!--/ref-->）。続いて拡大体$E = \\mathbb{F}_{q^n}$上の$\\sigma = \\mathrm{Frob}_q$に対し、$\\mathbb{F}_q$を含む$E$の部分体が正の約数$d \\mid n$ごとに$\\sigma^d$の**固定体**としてただ$1$つに決まること、さらに$E$内の$\\sigma$による**フロベニウス軌道**が$\\mathbb{F}_q[X]$の次数$d$が$n$を割るモニック既約多項式と$1$対$1$に対応して$X^{q^n} - X$の既約分解と次数恒等式$q^n = \\sum_{d \\mid n} d\\,I_q(d)$を与えることを証明する（<!--ref:frobenius-orbits#sec-34-2|§{n}.2-->[§34.2](#sec-34-2)<!--/ref-->）。そして<!--ref:frobenius-orbits#sec-34-3|§{n}.3-->[§34.3](#sec-34-3)<!--/ref-->では、小さな体$\\mathbb{F}_4, \\mathbb{F}_9$を素体上の拡大体として軌道分解する計算と、それら自身を基礎体にとった$2$次モニック既約多項式$6$個・$36$個の手計算を実行する。

本章の軌道分解が与える次数恒等式$q^n = \\sum_{d \\mid n} d\\,I_q(d)$は、次章（<!--ch:frobenius-function-field-->[第35章](./ch35-frobenius-and-polynomial-zeta.md)<!--/ch-->）で導入する多項式環$\\mathbb{F}_q[T]$のゼータ関数の対数微分からも同じ形として現れ、メビウス反転を通じて既約多項式の個数と平方根誤差を導く土台になる。さらに軌道$1$本を$1$つの素因子と見る視点は、第VII部（<!--ch:curve-models-zeta..stepanov-->[第36章](./ch36-curves-and-closed-points.md)〜[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->）で代数曲線の閉点と合同ゼータ関数を動かし、第X部（<!--ch:prime-splitting-quadratic..cm-fields-inert-primes-->[第54章](./ch54-prime-splitting-and-quadratic-laws.md)〜[第55章](./ch55-cm-fields-and-inert-primes.md)<!--/ch-->）で数体の素イデアル上の剰余体に現れる冪写像とも呼応する。

---

<a id="sec-34-1"></a>
## §34.1 $p$乗と$q$乗・単射と全射

::: prereq
### 多項式環の次数・一意分解・剰余体と有理関数体 | <!--ref:polynomial-rings#prop-32-1|第{n}章 §{n}.2 命題 {n}.1-->[第32章 §32.2 命題 32.1](./ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref-->・<!--ref:polynomial-rings#lem-32-2|§{n}.3 補題 {n}.2-->[§32.3 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref-->・<!--ref:polynomial-rings#thm-32-1|§{n}.4 定理 {n}.1-->[§32.4 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref-->
体$\\mathbb{F}$上の多項式環$\\mathbb{F}[T]$における次数公式・整域性と商体（有理関数体）$\\mathbb{F}(T)$、既約多項式$P$による剰余体$\\mathbb{F}[T]/(P)$の構成と一意分解。

### 標数$p$の二項べき公式と有限体$\\mathbb{F}_q$の構成 | <!--ref:finite-fields#prop-33-1|第{n}章 §{n}.1 命題 {n}.1-->[第33章 §33.1 命題 33.1](./ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref-->・<!--ref:finite-fields#lem-33-1|補題 {n}.1-->[補題 33.1](./ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref-->・<!--ref:finite-fields#thm-33-1|§{n}.3 定理 {n}.1-->[§33.3 定理 33.1](./ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref-->
標数$p$の可換環での$(x + y)^{p^m} = x^{p^m} + y^{p^m}$、有限体$\\mathbb{F}_q$上の$a^q = a$、および位数$q = p^r$の有限体の存在・同型を除く一意性・巡回乗法群・任意次数既約多項式の存在。
:::

まず<!--ch:finite-fields-->[第33章](./ch33-polynomial-rings-and-finite-fields.md)<!--/ch-->で構成した有限体の仕組みを、本章の計算でそのまま使える形に確認しておこう。素数$p$に対して素体$\\mathbb{F}_p := \\mathbb{Z}/p\\mathbb{Z}$上の$r$次モニック既約多項式$P_0(T) \\in \\mathbb{F}_p[T]$（<!--ref:finite-fields#thm-33-1|第{n}章 定理 {n}.1-->[第33章 定理 33.1](./ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref--> (4)により常に存在する）を選べば、<!--ref:polynomial-rings#thm-32-1|第{n}章 定理 {n}.1-->[第32章 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (1)から剰余環$\\mathbb{F}_p[T]/(P_0(T))$は体となる。剰余類$t := T + (P_0(T))$を用いて各元は$c_0 + c_1 t + \\cdots + c_{r-1} t^{r-1}$（$c_k \\in \\mathbb{F}_p$）とただ一通りに表せるため、これは$\\mathbb{F}_p$上の$r$次元ベクトル空間であり、元の総数は$q := p^r$である。同型の意味で一意な位数$q$の有限体を$\\mathbb{F}_q$と記す（<!--ref:finite-fields#thm-33-1|第{n}章 定理 {n}.1-->[第33章 定理 33.1](./ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref--> (1), (3)）。同様に、$\\mathbb{F}_q$上の$n$次モニック既約多項式$Q_0(X) \\in \\mathbb{F}_q[X]$から剰余体$E := \\mathbb{F}_q[X]/(Q_0(X))$を作れば、$E$は$\\mathbb{F}_q$を部分体に含む$n$次元ベクトル空間となり、元の総数は$q^n$であるから$E \\cong \\mathbb{F}_{q^n}$が得られる。

本節以降で具体的な手計算の舞台にするため、小さな$2$次拡大の例を$2$つ（$\\mathbb{F}_4$と$\\mathbb{F}_9$）明示的に組んでおこう：

- **$\\mathbb{F}_4$（$p = 2, r = 2$）**
  $\\mathbb{F}_2[X]$の2次多項式$X^2 + X + 1$は$X = 0, 1$でともに値$1 \\ne 0$をとるため既約である。次節で一般の元に$\\alpha$を用いるため、前章までの$\\mathbb{F}_4$で$\\alpha$と呼んだ根の剰余類を本章では$\\omega := X + (X^2 + X + 1)$とおくと（前章および本章冒頭における$\\mathbb{F}_9$の$\\omega$とは別である）、$\\omega^2 + \\omega + 1 = 0$、すなわち標数$2$では$-1 = 1$より$\\omega^2 = \\omega + 1$および$\\omega^3 = \\omega(\\omega + 1) = \\omega^2 + \\omega = 1$が成り立つ。全4元は$\\mathbb{F}_4 = \\{0, 1, \\omega, \\omega + 1\\}$であり、乗法群$\\mathbb{F}_4^\\times = \\{1, \\omega, \\omega^2\\}$は$\\omega$を原始元とする位数$3$の巡回群である。
- **$\\mathbb{F}_9$（$p = 3, r = 2$）**
  $\\mathbb{F}_3[X]$の2次多項式$X^2 + 1$は$0^2 + 1 = 1,\\ 1^2 + 1 = 2,\\ 2^2 + 1 = 2$といずれも$0$にならないため既約である。本書では複素虚数単位に$i \\in \\mathbb{C}$を用い、また本章では上の$\\mathbb{F}_4$に$\\omega$をあてたため、前章および本章冒頭の$\\mathbb{F}_9$で$\\omega$と呼んだ根の剰余類を本章では$j := X + (X^2 + 1)$と記す（$j^2 = -1 = 2 \\in \\mathbb{F}_3$）。全9元は$\\mathbb{F}_9 = \\{a + bj : a, b \\in \\mathbb{F}_3\\}$である。ここで$j$自身は$j^2 = 2,\\ j^3 = 2j,\\ j^4 = 1$と位数$4$であって位数$8$の乗法群$\\mathbb{F}_9^\\times$を生成しない。一方$\\gamma := 1 + j$をとると$\\gamma^2 = 1 + 2j + j^2 = 2j$、$\\gamma^4 = (2j)^2 = 4j^2 = 2 = -1 \\ne 1$、$\\gamma^8 = 1$となり、$\\gamma$は$\\mathbb{F}_9^\\times$の原始元（位数$8$）である。

ここで標数$p$の世界に特有の対称性を導入する。<!--ref:finite-fields#lem-33-1|第{n}章 補題 {n}.1-->[第33章 補題 33.1](./ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref--> (3)で見た「二項展開の中間項がすべて$p$で割れて消える」現象を、体から体への準同型写像として捉え直そう。

<a id="def-34-1"></a>
> **定義 34.1（絶対フロベニウス準同型と$q$乗フロベニウス準同型）**
> $p$を素数、$K$を標数$p$の体（すなわち素体$\\mathbb{F}_p$を部分体に含む可換体）とする。
> 1. **絶対フロベニウス準同型**（absolute Frobenius endomorphism）$\\varphi_p\\colon K \\to K$を
>
>    $$
>    \\varphi_p(x) := x^p \\qquad (x \\in K)
>    $$
>
>    で定める。
> 2. $q = p^r$（$r \\in \\mathbb{N}$）とし、$K$が有限体$\\mathbb{F}_q$を部分体に含む（すなわち$K$が$\\mathbb{F}_q$の拡大体である）とする。このとき$\\varphi_p$の$r$回合成$\\mathrm{Frob}_q := \\varphi_p^r\\colon K \\to K$、すなわち
>
>    $$
>    \\mathrm{Frob}_q(x) := x^q \\qquad (x \\in K)
>    $$
>
>    を、本章では$\\mathbb{F}_q$を固定する**$q$乗フロベニウス準同型**と呼ぶ（代数幾何におけるスキーム間の相対フロベニウス射との混同を避けるため、本書では「相対フロベニウス」の語を用いずこの名称を用いる）。

ここで$p$乗写像$\\varphi_p$と$q$乗写像$\\mathrm{Frob}_q$の区別を、最初の注意点も含めて明確にしておこう<!--mn:mn-34-1-->。

::: margin mn-34-1 | 基礎体を固定するかどうか | $p$乗写像$\\varphi_p$と$q$乗写像$\\mathrm{Frob}_q$の区別
$\\mathbb{F}_q$（$q = p^r,\\ r \\ge 2$）の拡大体$K$を基礎体$\\mathbb{F}_q$上の線形空間として見るとき、$c^p \\ne c$となる$c \\in \\mathbb{F}_q$が存在する（$X^p - X$の根は高々$p$個で$q > p$）ため、そのような$c$に対して$\\varphi_p(c \\cdot 1) = c^p \\ne c\\,\\varphi_p(1)$となり$\\varphi_p$は$\\mathbb{F}_q$-線形になりません。$r$回合成した$\\mathrm{Frob}_q(cx) = c^q x^q = c\\,\\mathrm{Frob}_q(x)$は$\\mathbb{F}_q$の元をすべて固定し、$\\mathbb{F}_q$-線形かつ体準同型になります。
:::

まず標数$p$の体$K$上の2変数多項式環$K[X, Y] = (K[X])[Y]$において、**形式的多項式の等式**$(X + Y)^m = X^m + Y^m$（$m \\in \\mathbb{N}$）が成り立つのは、指数$m$が$p$のべき乗$m = p^k$（$k \\in \\mathbb{Z}_{\\ge 0}$）のときに限られる。実際、$m = p^k$のときは<!--ref:finite-fields#lem-33-1|第{n}章 補題 {n}.1-->[第33章 補題 33.1](./ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref--> (3)を可換環$K[X, Y]$に適用して$(X + Y)^{p^k} = X^{p^k} + Y^{p^k}$が成り立つ。逆に$m$が$p$のべきでないとすると、$m = p^k u$（$k \\in \\mathbb{Z}_{\\ge 0},\\ p \\nmid u,\\ u > 1$）と書け、二項展開すると

$$
\\begin{aligned}
(X + Y)^m
&= \\bigl((X + Y)^{p^k}\\bigr)^u
= \\bigl(X^{p^k} + Y^{p^k}\\bigr)^u \\\\
&= X^m + u\\,X^{p^k(u - 1)}Y^{p^k} + \\cdots + Y^m
\\end{aligned}
$$

となる。$u > 1$より$p^k(u - 1) \\ge 1$かつ$p^k \\ge 1$であるから混合項$X^{p^k(u - 1)}Y^{p^k}$が$X^m + Y^m$と重なることはなく、その係数$u$は$p \\nmid u$ゆえ$K$において$0$でないため、$(X + Y)^m \\ne X^m + Y^m$である（有限体上の写像として見るときは、たとえば$\\mathbb{F}_2$上で$x^3 = x$が恒等写像になって加法を保つことがある一方、$\\mathbb{F}_4$上で$m = 3$に対して$(\\omega + 1)^3 = (\\omega^2)^3 = 1 \\ne 0 = \\omega^3 + 1^3$のように一般には加法を保たない）。$m = p^k$ではさらに$(xy)^{p^k} = x^{p^k} y^{p^k}$と$1^{p^k} = 1$が成り立つから、$\\varphi_p$および$\\mathrm{Frob}_q = \\varphi_p^r$はいずれも体準同型である。

しかし$r \\ge 2$のとき、$\\varphi_p$と$\\mathrm{Frob}_q$の振る舞いは大きく異なる。$\\mathbb{F}_4$上で基礎体$\\mathbb{F}_4$の元$c = \\omega$と$x = 1$をとると、$\\varphi_2(\\omega \\cdot 1) = \\omega^2 = \\omega + 1 \\ne \\omega = \\omega\\,\\varphi_2(1)$となり、$\\varphi_2$は$\\mathbb{F}_4$を動かしてしまい$\\mathbb{F}_4$-線形ではない。一方、$q = 4$乗の$\\mathrm{Frob}_4(x) = x^4$は<!--ref:finite-fields#prop-33-1|第{n}章 命題 {n}.1-->[第33章 命題 33.1](./ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref--> (3)によってすべての$c \\in \\mathbb{F}_4$で$c^4 = c$を満たすため、$\\mathbb{F}_{4^n}$上で$\\mathrm{Frob}_4(cx) = c^4 x^4 = c\\,\\mathrm{Frob}_4(x)$となって$\\mathbb{F}_4$-線形になる。まとめると、$q = p^r$の拡大体$\\mathbb{F}_{q^n}$の上では、**$p$乗写像$\\varphi_p$が固定するのは素体$\\mathbb{F}_p$、$q$乗写像$\\mathrm{Frob}_q = \\varphi_p^r$が固定するのは基礎体$\\mathbb{F}_q$、さらに$q^n$乗写像$\\mathrm{Frob}_q^n = \\varphi_p^{rn}$は拡大体$\\mathbb{F}_{q^n}$のすべての元を固定して恒等写像になる**というように、べきの段階ごとに対象がはっきりと分かれる。

さらに重要な問いを立てよう。体準同型$\\varphi_p\\colon K \\to K$には**逆写像が存在するだろうか**。言い換えれば、標数$p$の体では任意の元$y \\in K$が$p$乗根$y = x^p$を持つだろうか。実は、有限体では必ず逆写像が存在するのに対し、無限体になると一般には存在しない。この違いが有限体の剛性を生む。さらに標数$p$では通常の微分で$p$乗の情報が消えるため、後の章（<!--ch:hasse-derivatives-->[第39章](./ch39-character-sums-and-hasse-derivatives.md)<!--/ch-->）では微分に細工が要ることになる。

<a id="prop-34-1"></a>
> **命題 34.1（フロベニウス準同型の単射性・有限体での可逆性と無限体$\\mathbb{F}_p(T)$での反例）**
> $p$を素数、$q = p^r$（$r \\in \\mathbb{N}$）とする。
> 1. **単射性**
>    標数$p$の任意の体$K$に対して、$\\varphi_p\\colon K \\to K$および任意の$k \\in \\mathbb{N}$に対する反復$\\varphi_p^k(x) = x^{p^k}$は単射な体準同型である。
> 2. **有限体上の逆写像（フロベニウス自己同型）**
>    $K = \\mathbb{F}_{q^n}$（とくに$n = 1$として$K = \\mathbb{F}_q$）が有限体であるとき、$\\varphi_p$と$\\mathrm{Frob}_q$はともに全単射、すなわち体自己同型である。さらに逆写像は明示的に多項式写像として
>
>    $$
>    \\begin{aligned}
>    \\varphi_p^{-1}(x) &= x^{p^{rn - 1}} \\qquad (x \\in \\mathbb{F}_{q^n}), \\\\
>    \\mathrm{Frob}_q^{-1}(x) &= x^{q^{n - 1}} \\qquad (x \\in \\mathbb{F}_{q^n})
>    \\end{aligned}
>    $$
>
>    で与えられる（$n = 1$のとき$\\mathrm{Frob}_q = \\operatorname{id}_{\\mathbb{F}_q}$、$r = n = 1$のとき$\\varphi_p = \\operatorname{id}_{\\mathbb{F}_p}$である）。
> 3. **無限体$\\mathbb{F}_p(T)$における反例**
>    有理関数体$K = \\mathbb{F}_p(T)$（すなわち多項式環$\\mathbb{F}_p[T]$の商体）上では、$\\varphi_p$の像は真部分体$\\mathbb{F}_p(T^p) \\subsetneq \\mathbb{F}_p(T)$に等しい。とくに不定元$T$は$\\varphi_p(\\mathbb{F}_p(T))$に含まれず、$\\varphi_p\\colon \\mathbb{F}_p(T) \\to \\mathbb{F}_p(T)$は全射でも自己同型でもなく、逆写像を持たない。

**証明.** **(1)** 任意の$x, y \\in K$に対して恒等式$x = y + (x - y)$の両辺に$\\varphi_p$を適用すると、<!--ref:finite-fields#lem-33-1|第{n}章 補題 {n}.1-->[第33章 補題 33.1](./ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref--> (3)より$x^p = y^p + (x - y)^p$となる（移項した形を使えば$p = 2$と奇素数$p$の場合分けをせずに済む）。もし$\\varphi_p(x) = \\varphi_p(y)$ならば$(x - y)^p = 0$であり、体には零因子がないため$x - y = 0$、すなわち$x = y$が従う。$(xy)^p = x^p y^p$と$1^p = 1$と合わせて$\\varphi_p$は単射な体準同型であり、単射準同型の$k$回合成$\\varphi_p^k$も単射な体準同型である。

**(2)** 有限体$\\mathbb{F}_{q^n}$（位数$p^{rn}$）からそれ自身への単射写像$\\varphi_p$および$\\mathrm{Frob}_q = \\varphi_p^r$は、有限集合の鳩の巣原理により自動的に全射となり、全単射な体準同型すなわち体自己同型である。逆写像の具体形は<!--ref:finite-fields#prop-33-1|第{n}章 命題 {n}.1-->[第33章 命題 33.1](./ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref--> (3)からも直接構成できる。実際、$\\mathbb{F}_{q^n}$のすべての元$x$は$x^{p^{rn}} = x^{q^n} = x$を満たすため、$\\varphi_p^{rn} = \\operatorname{id}_{\\mathbb{F}_{q^n}}$および$\\mathrm{Frob}_q^n = \\operatorname{id}_{\\mathbb{F}_{q^n}}$が成り立つ。$rn - 1 \\ge 0$および$n - 1 \\ge 0$に注意すれば、

$$
\\begin{aligned}
\\varphi_p \\circ \\varphi_p^{rn - 1}
&= \\varphi_p^{rn - 1} \\circ \\varphi_p = \\operatorname{id}_{\\mathbb{F}_{q^n}}, \\\\
\\mathrm{Frob}_q \\circ \\mathrm{Frob}_q^{n - 1}
&= \\mathrm{Frob}_q^{n - 1} \\circ \\mathrm{Frob}_q = \\operatorname{id}_{\\mathbb{F}_{q^n}}
\\end{aligned}
$$

となり、逆写像が多項式写像$x \\mapsto x^{p^{rn - 1}}$および$x \\mapsto x^{q^{n - 1}}$で与えられる。

**(3)** 有理関数体$K = \\mathbb{F}_p(T)$の任意の元$R(T) = f(T)/g(T)$（$f, g \\in \\mathbb{F}_p[T],\\ g \\ne 0$）に対し、$f(T) = \\sum_{k=0}^m a_k T^k$と展開すれば各係数$a_k \\in \\mathbb{F}_p$で$a_k^p = a_k$ゆえ、準同型性から$\\varphi_p(f(T)) = \\sum_{k=0}^m a_k^p (T^p)^k = f(T^p)$である。同様に$\\varphi_p(g(T)) = g(T^p) \\ne 0$となるため、$\\varphi_p(R(T)) = f(T^p)/g(T^p) \\in \\mathbb{F}_p(T^p)$が得られる。逆に$f(T^p)/g(T^p)$は$f(T)/g(T)$の$\\varphi_p$による像であるから、$\\varphi_p(\\mathbb{F}_p(T)) = \\mathbb{F}_p(T^p)$が成り立つ。

ここで$T \\in \\mathbb{F}_p(T^p)$と仮定すると、ある$f, g \\in \\mathbb{F}_p[T]$（$g \\ne 0$）が存在して$f(T)^p / g(T)^p = T$、すなわち多項式環$\\mathbb{F}_p[T]$において

$$
f(T)^p = T\\,g(T)^p
$$

が成り立つ。$g \\ne 0$ゆえ$f \\ne 0$であり、両辺の次数を比べると左辺は$p\\deg f$、右辺は$1 + p\\deg g$となる。よって$p(\\deg f - \\deg g) = 1$を得るが、左辺は素数$p \\ge 2$の倍数であるのに対し右辺は$1$であるため矛盾する（あるいは<!--ref:polynomial-rings#thm-32-1|第{n}章 定理 {n}.1-->[第32章 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (2)の一意分解により$T$の指数が左辺で$p$の倍数、右辺で$1 \\bmod p$となることからも矛盾する）。ゆえに$T \\notin \\varphi_p(\\mathbb{F}_p(T))$であり、$\\varphi_p$は$\\mathbb{F}_p(T)$上で逆写像を持たない。$\\blacksquare$

---

<a id="sec-34-2"></a>
## §34.2 固定体と既約分解

::: prereq
### 整数のベズーの等式 | <!--ref:arithmetic-abel#lem-2-1|第{n}章 §{n}.1 補題 {n}.1-->[第2章 §2.1 補題 2.1](./ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref-->
整数$m, n$の最大公約数$g = \\gcd(m, n)$に対するベズーの等式$g = um + vn$（$u, v \\in \\mathbb{Z}$）の存在。

### 準同型定理・根の個数上界・剰余体と$X^q - X$の分解 | <!--ref:polynomial-rings#prop-32-1|第{n}章 §{n}.2 命題 {n}.1-->[第32章 §32.2 命題 32.1](./ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref-->・<!--ref:polynomial-rings#lem-32-2|§{n}.3 補題 {n}.2-->[§32.3 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref-->・<!--ref:polynomial-rings#thm-32-1|§{n}.4 定理 {n}.1-->[§32.4 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref-->・<!--ref:finite-fields#prop-33-1|第{n}章 §{n}.1 命題 {n}.1-->[第33章 §33.1 命題 33.1](./ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref-->
環の準同型定理、体上の$d$次多項式の根の個数上界、既約多項式による剰余体と一意分解、および$X^q - X = \\prod_{a \\in \\mathbb{F}_q}(X - a)$。

### $p$乗・$q$乗フロベニウスと有限体上の自己同型性 | <!--ref:frobenius-orbits#def-34-1|§{n}.1 定義 {n}.1-->[§34.1 定義 34.1](#def-34-1)<!--/ref-->・<!--ref:frobenius-orbits#prop-34-1|命題 {n}.1-->[命題 34.1](#prop-34-1)<!--/ref-->
$\\varphi_p, \\mathrm{Frob}_q$の体準同型性と、$\\mathbb{F}_{q^n}$上での全単射性および$\\mathrm{Frob}_q^n = \\operatorname{id}_{\\mathbb{F}_{q^n}}$。
:::

有限体上では単射が自動的に全射になる（すなわちすべての元が$p$乗根を持つ**完全体**になる）ため、フロベニウス写像は逆向きにも辿れる**体自己同型**として振る舞う。では、この有限体上の$q$乗フロベニウス自己同型$\\sigma := \\mathrm{Frob}_q$は、拡大体$E = \\mathbb{F}_{q^n}$の内部構造をどこまで決定するのだろうか。

まず$\\mathbb{F}_4 = \\{0, 1, \\omega, \\omega + 1\\}$（$\\omega^2 = \\omega + 1$）の上で$2$乗写像$\\varphi_2(x) = x^2$が何をするか見てみよう。$0^2 = 0$と$1^2 = 1$は動かないため固定点の全体は素体$\\mathbb{F}_2 = \\{0, 1\\}$を切り出し、残る$2$元は$\\omega^2 = \\omega + 1$と$(\\omega + 1)^2 = \\omega^2 + 1 = \\omega$と互いに入れ替わって長さ$2$の軌道をなし、その$2$元から作った積$(X - \\omega)(X - (\\omega + 1)) = X^2 + X + 1 \\in \\mathbb{F}_2[X]$がちょうど既約$2$次多項式を与える。これと同じ仕組みが、たとえば$\\mathbb{F}_{16}$（位数$2^4$）の内部にある部分体の配置や、一般の拡大体$E = \\mathbb{F}_{q^n}$における多項式$X^{q^n} - X$の既約分解まで統一的に決定する。次の主定理がこの事実を証明する。

<a id="thm-34-1"></a>
> **定理 34.1（無条件：フロベニウス固定点・部分体の一意性・軌道と$X^{q^n} - X$の分解）**
> $q = p^r$を素数冪、$n \\in \\mathbb{N}$とし、$E := \\mathbb{F}_{q^n}$を$\\mathbb{F}_q$の$n$次拡大体、$\\sigma := \\mathrm{Frob}_q\\colon E \\to E$（$\\sigma(x) = x^q$）を$\\mathbb{F}_q$を固定する$q$乗フロベニウス自己同型とする。
> 1. **固定体による基礎体の特徴づけ**
>    任意の$m \\in \\mathbb{N}$に対して固定点集合
>
>    $$
>    \\begin{aligned}
>    \\operatorname{Fix}_E(\\sigma^m)
>    &:= \\{\\alpha \\in E : \\sigma^m(\\alpha) = \\alpha\\} \\\\
>    &= \\{\\alpha \\in E : \\alpha^{q^m} = \\alpha\\}
>    \\end{aligned}
>    $$
>
>    は$\\mathbb{F}_q$を含む$E$の部分体である。とくに$m = 1$のとき$\\operatorname{Fix}_E(\\sigma) = \\mathbb{F}_q$、また絶対フロベニウス$\\varphi_p$について$\\operatorname{Fix}_E(\\varphi_p) = \\mathbb{F}_p$が成り立つ。
> 2. **部分体の存在条件と一意性**
>    $\\mathbb{F}_q$を含む$E$の任意の部分体$K$に対して、線形空間としての次元$d := [K : \\mathbb{F}_q]$は$n$の約数（$d \\mid n$）である。逆に、$n$の任意の正の約数$d \\mid n$に対して、$E$の内部には$\\mathbb{F}_q$上の次数が$d$（すなわち位数$q^d$）の部分体が**ただ1つだけ**存在し、それは
>
>    $$
>    K = \\operatorname{Fix}_E(\\sigma^d) = \\{\\alpha \\in E : \\alpha^{q^d} = \\alpha\\}
>    $$
>
>    で与えられる。さらに$d_1, d_2 \\mid n$に対して$\\operatorname{Fix}_E(\\sigma^{d_1}) \\subseteq \\operatorname{Fix}_E(\\sigma^{d_2}) \\iff d_1 \\mid d_2$が成り立ち、一般の$m \\in \\mathbb{N}$についても$\\operatorname{Fix}_E(\\sigma^m) = \\operatorname{Fix}_E(\\sigma^{\\gcd(m, n)})$である（$q = p,\\ n = N$ととれば、$\\mathbb{F}_{p^N}$のすべての部分体は$d \\mid N$に対する$\\operatorname{Fix}_{\\mathbb{F}_{p^N}}(\\varphi_p^d)$で尽くされる）。
> 3. **フロベニウス軌道長と最小多項式**
>    任意の元$\\alpha \\in E$に対し、列$\\alpha, \\sigma(\\alpha), \\sigma^2(\\alpha), \\dots$は周期的であり、最小周期
>
>    $$
>    d(\\alpha) := \\min\\{k \\in \\mathbb{N} : \\sigma^k(\\alpha) = \\alpha\\}
>    $$
>
>    を$\\alpha$の$\\mathrm{Frob}_q$-**軌道長**と呼ぶと、$d := d(\\alpha)$は$n$を割り切り（$d \\mid n$）、軌道$\\mathcal{O}_q(\\alpha) := \\{\\alpha, \\sigma(\\alpha), \\dots, \\sigma^{d-1}(\\alpha)\\}$の元は相異なる$d$個の元である。さらに
>
>    $$
>    P_\\alpha(X) := \\prod_{j=0}^{d-1} \\bigl(X - \\sigma^j(\\alpha)\\bigr)
>    $$
>
>    とおくと、$P_\\alpha(X)$は基礎体$\\mathbb{F}_q$の係数を持つモニック**既約**多項式（すなわち$\\alpha$の$\\mathbb{F}_q$上の**最小多項式**）であって次数$\\deg P_\\alpha = d$を満たし、$\\alpha$で生成される部分体$\\mathbb{F}_q(\\alpha) \\subseteq E$は$\\operatorname{Fix}_E(\\sigma^d)$に一致する（とくに$[\\mathbb{F}_q(\\alpha) : \\mathbb{F}_q] = d(\\alpha)$）。
> 4. **$X^{q^n} - X$の既約分解と次数公式**
>    $\\mathbb{F}_q[X]$内の次数$d$のモニック既約多項式全体の集合を$\\mathcal{I}_q(d)$、その個数を$I_q(d) := \\#\\mathcal{I}_q(d)$とおくと、$\\mathbb{F}_q[X]$において次の既約分解および個数恒等式が成り立つ：
>
>    $$
>    \\begin{aligned}
>    X^{q^n} - X &= \\prod_{d \\mid n} \\prod_{P \\in \\mathcal{I}_q(d)} P(X), \\\\
>    q^n &= \\sum_{d \\mid n} d\\,I_q(d).
>    \\end{aligned}
>    $$

**証明.** *前半の(1)と(2)では、$\\sigma^m$の固定点集合が基礎体や約数$d \\mid n$ごとの部分体をただ$1$つに確定させることを、根の個数比較によって証明する。*

**(1)** $\\sigma^m\\colon E \\to E$は<!--ref:frobenius-orbits#prop-34-1|命題 {n}.1-->[命題 34.1](#prop-34-1)<!--/ref--> (1)より体準同型であるから、$0, 1 \\in \\operatorname{Fix}_E(\\sigma^m)$、さらに任意の$x, y \\in \\operatorname{Fix}_E(\\sigma^m)$に対して$\\sigma^m(x - y) = x - y$、$\\sigma^m(xy) = xy$、また$x \\ne 0$ならば$\\sigma^m(x^{-1}) = x^{-1}$となる。よって$\\operatorname{Fix}_E(\\sigma^m)$は$E$の部分体である。

$\\mathbb{F}_q$のすべての元$c$は<!--ref:finite-fields#prop-33-1|第{n}章 命題 {n}.1-->[第33章 命題 33.1](./ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref--> (3)より$c^q = c$を満たすため$\\sigma^m(c) = c$となり、$\\mathbb{F}_q \\subseteq \\operatorname{Fix}_E(\\sigma^m)$が従う。とくに$m = 1$では$\\operatorname{Fix}_E(\\sigma)$の元はすべて$X^q - X$の根であるから、<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)より$\\#\\operatorname{Fix}_E(\\sigma) \\le q = \\#\\mathbb{F}_q$となり、$\\operatorname{Fix}_E(\\sigma) = \\mathbb{F}_q$を得る。同じ議論を$\\varphi_p$（$X^p - X$の根は高々$p$個）に適用すれば$\\operatorname{Fix}_E(\\varphi_p) = \\mathbb{F}_p$も従う。

**(2)** まず$\\mathbb{F}_q \\subseteq K \\subseteq E$なる任意の部分体$K$をとる。$K$は$\\mathbb{F}_q$上の有限次元ベクトル空間なので、基底$v_1, \\dots, v_d \\in K$（$d = [K : \\mathbb{F}_q]$）により各元は$\\sum_{j=1}^d c_j v_j$（$c_j \\in \\mathbb{F}_q$）と一意に書け、$\\#K = q^d$となる。同様に$E$は$K$上の有限次元ベクトル空間（次元$e := [E : K] \\ge 1$）であるから$q^n = \\#E = (\\#K)^e = q^{de}$が成り立ち（次数公式$[E : \\mathbb{F}_q] = [E : K][K : \\mathbb{F}_q]$の直接的な確認でもある）、よって$d \\mid n$である。さらに$K$は位数$q^d$の有限体ゆえ<!--ref:finite-fields#prop-33-1|第{n}章 命題 {n}.1-->[第33章 命題 33.1](./ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref--> (3)よりすべての$\\alpha \\in K$で$\\alpha^{q^d} = \\alpha$となり、$K \\subseteq \\operatorname{Fix}_E(\\sigma^d)$が従う。

あとは任意の約数$d \\mid n$に対して$\\#\\operatorname{Fix}_E(\\sigma^d) = q^d$を示せば、位数$q^d$の部分体$K$は$\\operatorname{Fix}_E(\\sigma^d)$と元の個数が等しくなるため$K = \\operatorname{Fix}_E(\\sigma^d)$とただ1つに確定し、同時に存在も証明される。そこで$n = de$とおき、$Z := X^{q^d - 1}$と$M := \\frac{q^n - 1}{q^d - 1} = \\sum_{k=0}^{e-1} q^{kd} \\in \\mathbb{N}$を導入する。多項式恒等式$Z^M - 1 = (Z - 1)\\sum_{k=0}^{M - 1} Z^k$の両辺に$X$を掛けると、$X Z = X^{q^d}$かつ$X Z^M = X^{q^n}$より、$\\mathbb{F}_q[X]$における厳密な恒等式

$$
\\begin{aligned}
X^{q^n} - X &= (X^{q^d} - X)\\,Q(X), \\\\
Q(X) &:= \\sum_{k=0}^{M - 1} X^{k(q^d - 1)} \\in \\mathbb{F}_q[X]
\\end{aligned}
$$

（$d = n$では$M = 1$ゆえ$Q(X) = 1$）が得られる。$\\deg Q = (M - 1)(q^d - 1) = q^n - q^d$である。ここで<!--ref:finite-fields#prop-33-1|第{n}章 命題 {n}.1-->[第33章 命題 33.1](./ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref--> (3)より$X^{q^n} - X$は$E$のすべての元$q^n$個を根に持つ。一方、<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)より$X^{q^d} - X$の$E$内の根は高々$q^d$個、$Q(X)$の$E$内の根は高々$q^n - q^d$個であり、すべての$\\alpha \\in E$はいずれかの根になるため

$$
\\begin{aligned}
q^n = \\#E
&\\le \\#\\operatorname{Fix}_E(\\sigma^d) + \\#\\{\\alpha \\in E : Q(\\alpha) = 0\\} \\\\
&\\le q^d + (q^n - q^d) \\\\
&= q^n
\\end{aligned}
$$

が成り立つ。等号が強制されるため$\\#\\operatorname{Fix}_E(\\sigma^d) = q^d$が得られ、よって$K = \\operatorname{Fix}_E(\\sigma^d)$の存在と一意性が完全に証明された<!--mn:mn-34-2-->。

::: margin mn-34-2 | 根の個数の挟み撃ち | 存在と一意性が完全に証明された
$E$の$q^n$個の元を$X^{q^d} - X$の根と$Q(X)$の根が分け合い、それぞれの根数が次数以下であるため、両者ともちょうど次数に等しい個数の根を$E$内に持たねばなりません。多項式の次数比較だけで部分体の存在と一意性が同時に決まります。
:::

包含関係については、もし$d_1 \\mid d_2$ならば上の恒等式と同様に$X^{q^{d_1}} - X$が$X^{q^{d_2}} - X$を割り切るため$\\operatorname{Fix}_E(\\sigma^{d_1}) \\subseteq \\operatorname{Fix}_E(\\sigma^{d_2})$である。逆に$\\operatorname{Fix}_E(\\sigma^{d_1}) \\subseteq \\operatorname{Fix}_E(\\sigma^{d_2})$ならば、前者は後者の部分体ゆえ上で証明した次数条件により$d_1 \\mid d_2$でなければならない。最後に一般の$m \\in \\mathbb{N}$に対して$g := \\gcd(m, n)$とおくと、$g = um + vn$（$u, v \\in \\mathbb{Z}$；<!--ref:arithmetic-abel#lem-2-1|第{n}章 補題 {n}.1-->[第2章 補題 2.1](./ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref-->）と書け、$E$上$\\sigma^n = \\operatorname{id}_E$かつ$\\sigma$は可逆ゆえ、任意の$\\alpha \\in \\operatorname{Fix}_E(\\sigma^m)$に対し$\\sigma^g(\\alpha) = (\\sigma^m)^u((\\sigma^n)^v(\\alpha)) = \\alpha$となる。逆に$g \\mid m$より$\\operatorname{Fix}_E(\\sigma^g) \\subseteq \\operatorname{Fix}_E(\\sigma^m)$が直ちに従うため、$\\operatorname{Fix}_E(\\sigma^m) = \\operatorname{Fix}_E(\\sigma^{\\gcd(m, n)})$を得る。

*後半の(3)と(4)では、視点を「固定点全体」から「個々の元$\\alpha \\in E$が$\\sigma$で戻ってくる周期（軌道）」へ切り替え、$E$の軌道分割が$\\mathbb{F}_q[X]$の既約分解と$1$対$1$に対応することを証明する。*

**(3)** <!--ref:frobenius-orbits#prop-34-1|命題 {n}.1-->[命題 34.1](#prop-34-1)<!--/ref--> (2)より$\\sigma^n = \\operatorname{id}_E$ゆえ、任意の$\\alpha \\in E$に対して$\\sigma^n(\\alpha) = \\alpha$であり、集合$\\{k \\in \\mathbb{N} : \\sigma^k(\\alpha) = \\alpha\\}$は$n$を含むため空でなく、最小元$d := d(\\alpha) \\ge 1$が存在する。$n$を$d$で割って$n = q_0 d + r_0$（$0 \\le r_0 < d$）とおくと、$\\alpha = \\sigma^n(\\alpha) = \\sigma^{r_0}((\\sigma^d)^{q_0}(\\alpha)) = \\sigma^{r_0}(\\alpha)$となるが、$d$の最小性から$r_0 = 0$、すなわち$d \\mid n$でなければならない。また$0 \\le j_1 < j_2 < d$に対してもし$\\sigma^{j_1}(\\alpha) = \\sigma^{j_2}(\\alpha)$なら、単射自己同型$\\sigma^{j_1}$の逆を掛けて$\\alpha = \\sigma^{j_2 - j_1}(\\alpha)$となり、$1 \\le j_2 - j_1 < d$が$d$の最小性に反する。よって軌道$\\mathcal{O}_q(\\alpha) = \\{\\alpha, \\sigma(\\alpha), \\dots, \\sigma^{d-1}(\\alpha)\\}$は相異なる$d$個の元から成る。

次に$P_\\alpha(X) = \\prod_{j=0}^{d-1}(X - \\sigma^j(\\alpha)) \\in E[X]$の各係数に$\\sigma$を作用させよう。体自己同型$\\sigma$を多項式環$E[X]$の各係数に作用させた写像を$\\tilde{\\sigma}$と書くと（すなわち$\\tilde{\\sigma}(\\sum c_k X^k) := \\sum \\sigma(c_k)X^k$）、これは環準同型であり、$\\sigma^d(\\alpha) = \\alpha$より

$$
\\begin{aligned}
\\tilde{\\sigma}(P_\\alpha)(X)
&= \\prod_{j=0}^{d-1}\\bigl(X - \\sigma^{j+1}(\\alpha)\\bigr) \\\\
&= (X - \\alpha)\\prod_{j=1}^{d-1}\\bigl(X - \\sigma^j(\\alpha)\\bigr) = P_\\alpha(X)
\\end{aligned}
$$

となる。したがって$P_\\alpha(X)$のすべての係数は$\\operatorname{Fix}_E(\\sigma)$に属し、(1)より$\\operatorname{Fix}_E(\\sigma) = \\mathbb{F}_q$ゆえ$P_\\alpha(X) \\in \\mathbb{F}_q[X]$である。モニック性および$\\deg P_\\alpha = d$は定義から明らかである。

$P_\\alpha(X)$の$\\mathbb{F}_q[X]$における既約性を示そう。もし$P_\\alpha(X) = A(X)B(X)$（$A, B \\in \\mathbb{F}_q[X],\\ \\deg A \\ge 1,\\ \\deg B \\ge 1$）と分解したと仮定する。$P_\\alpha(\\alpha) = 0$より$A(\\alpha) = 0$または$B(\\alpha) = 0$であり、一般性を失わず$A(\\alpha) = 0$とする。すると$A$の係数は$\\mathbb{F}_q$に属するため$\\sigma$で不変であり、各$j \\ge 0$に対して

$$
0 = \\sigma^j\\bigl(A(\\alpha)\\bigr) = A\\bigl(\\sigma^j(\\alpha)\\bigr)
$$

が成り立つ。すなわち$A$は軌道$\\mathcal{O}_q(\\alpha)$の相異なる$d$個の元をすべて根に持つ。<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)より$\\deg A \\ge d$となるが、$\\deg A + \\deg B = d$かつ$\\deg B \\ge 1$なので矛盾する。ゆえに$P_\\alpha(X)$は$\\mathbb{F}_q[X]$で既約である。さらに$\\alpha$を根に持つ任意の非零多項式$g(X) \\in \\mathbb{F}_q[X]$は、$\\mathbb{F}_q[X]$で$P_\\alpha$により割り算して$g = P_\\alpha Q + R$（$\\deg R < d$）とすれば、同じ議論から$R$も$\\mathcal{O}_q(\\alpha)$の$d$個の元を根に持つため$R = 0$すなわち$P_\\alpha \\mid g$が従い、$P_\\alpha$は$\\alpha$の最小多項式である。

最後に生成される部分体$\\mathbb{F}_q(\\alpha) \\subseteq E$を特定する。代入環準同型$\\mathrm{ev}_\\alpha\\colon \\mathbb{F}_q[X] \\to E$（$f(X) \\mapsto f(\\alpha)$）を考えると、いま示した最小多項式の性質から核は$\\ker(\\mathrm{ev}_\\alpha) = (P_\\alpha(X))$である。よって準同型定理（<!--ref:polynomial-rings#prop-32-1|第{n}章 命題 {n}.1-->[第32章 命題 32.1](./ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref--> (1)）により、商からの誘導写像$\\overline{\\mathrm{ev}}_\\alpha\\colon \\mathbb{F}_q[X]/(P_\\alpha(X)) \\to E$の核は$(0)$（すなわち単射）であり、その像$\\mathbb{F}_q[\\alpha] := \\{f(\\alpha) : f \\in \\mathbb{F}_q[X]\\} \\subseteq E$は剰余体$\\mathbb{F}_q[X]/(P_\\alpha(X))$と同型な体（<!--ref:polynomial-rings#thm-32-1|第{n}章 定理 {n}.1-->[第32章 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (1)より位数$q^{\\deg P_\\alpha} = q^d$）になる。体$\\mathbb{F}_q[\\alpha]$はすでに$\\mathbb{F}_q$と$\\alpha$を含む$E$の部分体であり、逆に$\\mathbb{F}_q$と$\\alpha$を含む$E$の任意の部分体はすべての多項式値$f(\\alpha)$を含むため、生成部分体$\\mathbb{F}_q(\\alpha)$の最小性から像は$\\mathbb{F}_q(\\alpha)$全体に一致する。したがって$\\#\\mathbb{F}_q(\\alpha) = q^d$であり、すでに(2)で位数$q^d$の部分体は$\\operatorname{Fix}_E(\\sigma^d)$ただ1つと証明したため、$\\mathbb{F}_q(\\alpha) = \\operatorname{Fix}_E(\\sigma^d)$が確定する。

**(4)** $\\sigma$の反復は集合$E$上に同値関係「$\\alpha \\sim \\beta \\iff \\exists k \\in \\mathbb{Z}_{\\ge 0},\\ \\beta = \\sigma^k(\\alpha)$」を定め（$\\sigma^n = \\operatorname{id}_E$なので前に進むだけで元に戻れるため対称律も成り立つ）、$E$は互いに交わらない軌道$\\mathcal{O}_q(\\alpha)$の非交和に分割される。(3)より長さ$d$の軌道ごとに$d \\mid n$であり、各軌道$\\mathcal{O}$に対して積$\\prod_{\\beta \\in \\mathcal{O}}(X - \\beta)$はただ1つの$P \\in \\mathcal{I}_q(d)$に等しい。さらに異なる軌道が同じ$P \\in \\mathcal{I}_q(d)$を与えることはなく（$P$の$E$内の根の集合がちょうど$1$本の軌道であるため）、<!--ref:finite-fields#prop-33-1|第{n}章 命題 {n}.1-->[第33章 命題 33.1](./ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref--> (3)の$X^{q^n} - X = \\prod_{\\alpha \\in E}(X - \\alpha)$を軌道ごとにまとめれば、$X^{q^n} - X$が「$d \\mid n$を満たし、かつ$E$に根を持つ$P \\in \\mathcal{I}_q(d)$全体」の積に等しいことが直ちに出る。

あとは**$d \\mid n$を満たす任意のモニック既約多項式$P \\in \\mathcal{I}_q(d)$が必ず$X^{q^n} - X$を割り切る（したがって$E$内に根を持つ）**ことを示せばよい。そこで$F := \\mathbb{F}_q[Y]/(P(Y))$とおくと、<!--ref:polynomial-rings#thm-32-1|第{n}章 定理 {n}.1-->[第32章 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (1)より$F$は位数$q^d$の有限体であり、剰余類$\\overline{Y} := Y + (P(Y)) \\in F$は<!--ref:finite-fields#prop-33-1|第{n}章 命題 {n}.1-->[第33章 命題 33.1](./ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref--> (3)から$\\overline{Y}^{q^d} - \\overline{Y} = 0$を満たす。すなわち自然な射影$\\mathbb{F}_q[X] \\to F$（$X \\mapsto \\overline{Y}$、核は単項イデアル$(P(X))$）のもとで多項式$X^{q^d} - X$の像は$0$であり、$\\mathbb{F}_q[X]$において$P(X) \\mid (X^{q^d} - X)$が成り立つ。さらに(2)で示した多項式恒等式より$d \\mid n \\implies (X^{q^d} - X) \\mid (X^{q^n} - X)$ゆえ、$P(X) \\mid (X^{q^n} - X)$が従う。<!--ref:polynomial-rings#thm-32-1|第{n}章 定理 {n}.1-->[第32章 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (2)の一意分解により$E$内の軌道と$\\bigsqcup_{d \\mid n}\\mathcal{I}_q(d)$は1対1に対応し、

$$
X^{q^n} - X = \\prod_{d \\mid n} \\prod_{P \\in \\mathcal{I}_q(d)} P(X)
$$

が成立する。両辺の次数を比べれば$q^n = \\sum_{d \\mid n} d\\,I_q(d)$が得られる。$\\blacksquare$

<a id="fig-34-01"></a>
::: figure fig-34-01 対話型図解 34.1：有限体上のフロベニウス軌道・固定体と$X^{q^n} - X$の既約分解
既定の$\\mathbb{F}_{16}$（$\\beta^4 = \\beta + 1$）で基礎体を$\\mathbb{F}_2$（$x \\mapsto x^2$）から$\\mathbb{F}_4$（$x \\mapsto x^4$）へ切り替えたとき、同じ元$\\beta$の軌道が長さ$4$の$\\{\\beta, \\beta^2, \\beta^4, \\beta^8\\}$から長さ$2$の$\\{\\beta, \\beta^4\\}$へ変わり、対応する最小多項式の次数も$4$から$2$へ変わる様子を観察しよう。
:::

---

<a id="sec-34-3"></a>
## §34.3 既約多項式を手で数える

::: prereq
### $2$次・$3$次多項式の既約判定・一意分解と乗法群の巡回性 | <!--ref:polynomial-rings#lem-32-2|第{n}章 §{n}.3 補題 {n}.2-->[第32章 §32.3 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref-->・<!--ref:polynomial-rings#thm-32-1|§{n}.4 定理 {n}.1-->[§32.4 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref-->・<!--ref:finite-fields#lem-33-2|第{n}章 §{n}.2 補題 {n}.2-->[第33章 §33.2 補題 33.2](./ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref-->・<!--ref:finite-fields#thm-33-1|§{n}.3 定理 {n}.1-->[§33.3 定理 33.1](./ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref-->
体上の$2$次・$3$次多項式が既約であるための必要十分条件（基礎体に根を持たないこと）、モニック既約分解の一意性、および乗法群$\\mathbb{F}_q^\\times$の巡回性による非零平方元の数え上げ。

### フロベニウス自己同型と軌道による$X^{q^n} - X$の既約分解 | <!--ref:frobenius-orbits#prop-34-1|§{n}.1 命題 {n}.1-->[§34.1 命題 34.1](#prop-34-1)<!--/ref-->・<!--ref:frobenius-orbits#thm-34-1|§{n}.2 定理 {n}.1-->[§34.2 定理 34.1](#thm-34-1)<!--/ref-->
$\\mathbb{F}_4$上の$2$乗写像の全単射性、ならびにフロベニウス軌道と最小多項式の$1$対$1$対応による$X^{q^n} - X$の既約分解と次数恒等式$q^n = \\sum_{d \\mid n} d\\,I_q(d)$。
:::

<!--ref:frobenius-orbits#thm-34-1|定理 {n}.1-->[定理 34.1](#thm-34-1)<!--/ref-->の軌道分解と次数恒等式を手で確かめるため、<!--ref:frobenius-orbits#sec-34-1|§{n}.1-->[§34.1](#sec-34-1)<!--/ref-->で用意した2つの小さな有限体$\\mathbb{F}_4$と$\\mathbb{F}_9$を、「素体上の拡大体として見る計算」と「それ自身を基礎体にとる計算」の2つの立場から比較しよう。まず$\\mathbb{F}_4, \\mathbb{F}_9$を基礎体である素体$\\mathbb{F}_2, \\mathbb{F}_3$上の$2$次拡大体（$n = 2$）として扱い、<!--ref:frobenius-orbits#thm-34-1|定理 {n}.1-->[定理 34.1](#thm-34-1)<!--/ref--> (3), (4)の軌道積$P_\\alpha(X) = \\prod_{j=0}^{d-1}(X - \\sigma^j(\\alpha))$から基礎体上の既約分解を導く。

**計算例 1（$\\mathbb{F}_4 / \\mathbb{F}_2$ の軌道分解：$q = 2, n = 2$）.**
$\\mathbb{F}_4 = \\{0, 1, \\omega, \\omega + 1\\}$（$\\omega^2 = \\omega + 1$）に絶対フロベニウス$\\varphi_2(x) = x^2$を作用させると、$\\varphi_2(0) = 0$、$\\varphi_2(1) = 1$、$\\varphi_2(\\omega) = \\omega^2 = \\omega + 1$、$\\varphi_2(\\omega + 1) = \\omega^2 + 1 = \\omega$となる。したがって基礎体$\\mathbb{F}_2$の上で軌道と最小多項式は次の$3$組に分かれる：
- 長さ$1$の軌道（$\\operatorname{Fix}_{\\mathbb{F}_4}(\\varphi_2) = \\mathbb{F}_2$）：$\\{0\\}$（最小多項式$X$）、$\\{1\\}$（最小多項式$X - 1 = X + 1$）。
- 長さ$2$の軌道：$\\{\\omega, \\omega + 1\\}$（$\\omega \\mapsto \\omega^2 = \\omega + 1 \\mapsto \\omega$という$2$周期の共役根$2$個から、ただ$1$本の既約$2$次式$(X - \\omega)(X - \\omega - 1) = X^2 + X + 1 \\in \\mathbb{F}_2[X]$ができる）。

ここで基礎体を$\\mathbb{F}_2$から$\\mathbb{F}_4$自身に替えると、フロベニウス写像は$\\mathrm{Frob}_4(x) = x^4$に切り替わり、$\\omega^4 = (\\omega + 1)^2 = \\omega$および$(\\omega + 1)^4 = \\omega + 1$となって$4$個の各点がすべて固定点（長さ$1$の軌道$4$本）になる点を見比べておこう。もとの基礎体$\\mathbb{F}_2$に戻って積をとると$\\mathbb{F}_2[X]$（$1 = -1$）において

$$
\\begin{aligned}
X(X + 1)(X^2 + X + 1)
&= (X^2 + X)(X^2 + X + 1) \\\\
&= X^4 + X = X^4 - X
\\end{aligned}
$$

となり、<!--ref:frobenius-orbits#thm-34-1|定理 {n}.1-->[定理 34.1](#thm-34-1)<!--/ref--> (4)の通り基礎体$\\mathbb{F}_2$上の次数$1, 2$のモニック既約多項式が$\\mathcal{I}_2(1) = \\{X, X + 1\\}$、$\\mathcal{I}_2(2) = \\{X^2 + X + 1\\}$で尽くされる。また全$4$元の軌道サイズ分解$4 = 1 + 1 + 2$をそのまま既約因子の次数の和として読めば、$2^2 = 1 \\cdot I_2(1) + 2 \\cdot I_2(2) = 1 \\cdot 2 + 2 \\cdot 1 = 4$と次数恒等式$\\sum_{d \\mid n} d\\,I_q(d) = q^n$が目の前に現れる。

**計算例 2（$\\mathbb{F}_9 / \\mathbb{F}_3$ の軌道分解：$q = 3, n = 2$）.**
$\\mathbb{F}_9 = \\{a + bj : a, b \\in \\mathbb{F}_3\\}$（$j^2 = -1 = 2$）に$\\varphi_3(x) = x^3$を作用させる。$a, b \\in \\mathbb{F}_3$に対して$a^3 = a,\\ b^3 = b$であり、$j^3 = j^2 \\cdot j = -j = 2j$ゆえ、

$$
\\varphi_3(a + bj) = a^3 + b^3 j^3 = a - bj = a + 2bj
$$

となる。これより長さ$1$の軌道は$\\operatorname{Fix}_{\\mathbb{F}_9}(\\varphi_3) = \\mathbb{F}_3$の3点$\\{0\\}, \\{1\\}, \\{2\\}$、長さ$2$の軌道は残る6元からなる次の3対であり、それぞれの最小多項式は$\\mathbb{F}_3[X]$で次のように計算できる：
- $\\{j, 2j\\}$：$P_j(X) = (X - j)(X + j) = X^2 - j^2 = X^2 + 1$（$j$の乗法位数は$4$）。
- $\\{1 + j, 1 + 2j\\}$：$P_{1+j}(X) = (X - 1 - j)(X - 1 + j) = (X - 1)^2 - j^2 = X^2 + X + 2$（原始元$\\gamma = 1 + j$）。
- $\\{2 + j, 2 + 2j\\}$：$P_{2+j}(X) = (X - 2 - j)(X - 2 + j) = (X - 2)^2 - j^2 = X^2 + 2X + 2$（同じく原始元$\\gamma^5 = 2 + 2j,\\ \\gamma^7 = 2 + j$）。

実際に$\\mathbb{F}_3[X]$で積を計算しよう。$(X^2 + X + 2)(X^2 + 2X + 2) = (X^2 + 2)^2 - X^2 = X^4 + 3X^2 + 4 = X^4 + 1$であり、$X(X - 1)(X - 2) = X^3 - X$であるから、

$$
\\begin{aligned}
(X^3 - X)(X^2 + 1)(X^4 + 1)
&= (X^3 - X)(X^6 + X^4 + X^2 + 1) \\\\
&= X^9 - X
\\end{aligned}
$$

となり、$3^2 = 1 \\cdot 3 + 2 \\cdot 3 = 9$と合わせて$\\mathbb{F}_9/\\mathbb{F}_3$における<!--ref:frobenius-orbits#thm-34-1|定理 {n}.1-->[定理 34.1](#thm-34-1)<!--/ref--> (4)の分解式と次数恒等式が確かめられる。

次に視点を切り替え、いま拡大体として調べた小さな体$\\mathbb{F}_4, \\mathbb{F}_9$を今度は**基礎体**にとり、$\\mathbb{F}_4[T]$と$\\mathbb{F}_9[T]$の次数$d = 2$のモニック既約多項式（それぞれさらに上の拡大体$\\mathbb{F}_{16}/\\mathbb{F}_4,\\ \\mathbb{F}_{81}/\\mathbb{F}_9$の長さ$2$の$\\mathrm{Frob}_q$-軌道に対応する）を、可約なモニック$2$次式の個数を差し引く直接計数と具体的な構成の両面から決定しよう。

**手計算による検証 1（$\\mathbb{F}_4[T]$ の $d = 2$：$q = 4$）.**
$\\mathbb{F}_4[T]$のモニック$2$次多項式$T^2 + aT + b$（$a, b \\in \\mathbb{F}_4$）は全部で$4^2 = 16$個ある。<!--ref:polynomial-rings#thm-32-1|第{n}章 定理 {n}.1-->[第32章 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (2)の一意分解により、可約なモニック$2$次式は同じ$1$次式の平方$(T - u)^2$が$4$個、相異なる$1$次式の積$(T - u)(T - v)$が$\\binom{4}{2} = 6$個の計$4 + 6 = 10$個に限られるから、それらを差し引いて既約多項式の個数は$I_4(2) = 16 - 10 = 6$と直接求まる（<!--ref:frobenius-orbits#thm-34-1|定理 {n}.1-->[定理 34.1](#thm-34-1)<!--/ref--> (4)の次数恒等式$4^2 = 1 \\cdot 4 + 2\\,I_4(2)$からも$I_4(2) = 6$と一致する）。

さらに6個すべてを具体的に書き出そう。$T^2 + aT + b \\in \\mathbb{F}_4[T]$が可約であるのは$\\mathbb{F}_4$内に根を持つときに限る。$b = 0$なら$T = 0$が根ゆえ可約である。$b \\in \\mathbb{F}_4^\\times$のとき、$\\mathbb{F}_4$上の2乗写像$\\varphi_2$は全単射（<!--ref:frobenius-orbits#prop-34-1|命題 {n}.1-->[命題 34.1](#prop-34-1)<!--/ref--> (2)）ゆえ$b = u^2$となる$u \\in \\mathbb{F}_4^\\times$がただ1つ定まる（$1 = 1^2,\\ \\omega = (\\omega + 1)^2,\\ \\omega + 1 = \\omega^2$）。$T = uY$と変数変換すると$T^2 + aT + b = u^2(Y^2 + cY + 1)$（$c := a/u$）となる。ここで$\\mathbb{F}_4$の各元$c$を調べよう：
- $c = 0$では$Y^2 + 1 = (Y + 1)^2$で可約。
- **$c = 1$では$Y^2 + Y + 1 = (Y - \\omega)(Y - \\omega - 1)$となり可約**（$\\mathbb{F}_2$上では既約だった多項式が、拡大体$\\mathbb{F}_4$へ移ると分解する例である）。
- $c = \\omega$のとき$Y^2 + \\omega Y + 1$に$Y = 0, 1, \\omega, \\omega + 1$を順に代入すると、値は$1,\\ \\omega,\\ 1,\\ \\omega$となりすべて非零である（$\\omega^2 = \\omega + 1$および$(\\omega + 1)^2 = \\omega$に注意）。よって既約である。
- $c = \\omega + 1$のとき$Y^2 + (\\omega + 1)Y + 1$に$Y = 0, 1, \\omega, \\omega + 1$を順に代入すると、値は$1,\\ \\omega + 1,\\ \\omega + 1,\\ 1$となりすべて非零である。よって既約である。

各$b \\in \\{1, \\omega, \\omega + 1\\}$（3通り）について$a = u c$（$c \\in \\{\\omega, \\omega + 1\\}$の2通り）を計算すると、ちょうど$3 \\times 2 = 6$個のモニック既約多項式

$$
\\begin{aligned}
T^2 + \\omega T + 1, &\\qquad T^2 + (\\omega + 1)T + 1, \\\\
T^2 + T + \\omega, &\\qquad T^2 + \\omega T + \\omega, \\\\
T^2 + (\\omega + 1)T + (\\omega + 1), &\\qquad T^2 + T + (\\omega + 1)
\\end{aligned}
$$

が得られる。なお、$\\mathbb{F}_2[X]$上の次数$4$のモニック既約多項式3個を<!--ex:frobenius-orbits#exr-34-1|問題 {n}.1-->[問題 34.1](../exercises/ex34.md#exr-34-1)<!--/ex-->で手で決定し、それらを$\\mathbb{F}_4[X]$上で分解するとちょうど上記6個の2次既約多項式が得られることも同問で確かめる。

**手計算による検証 2（$\\mathbb{F}_9[T]$ の $d = 2$：$q = 9$）.**
$\\mathbb{F}_9[T]$のモニック$2$次多項式は全部で$9^2 = 81$個あり、そのうち可約なものは$1$次式の平方$(T - u)^2$が$9$個、相異なる$1$次式の積$(T - u)(T - v)$が$\\binom{9}{2} = 36$個の計$9 + 36 = 45$個である。これを差し引けば、既約多項式の個数は$I_9(2) = 81 - 45 = 36$と直接求まる（<!--ref:frobenius-orbits#thm-34-1|定理 {n}.1-->[定理 34.1](#thm-34-1)<!--/ref--> (4)の$9^2 = 1 \\cdot 9 + 2\\,I_9(2)$とも一致する）。標数$3$では$2^{-1} = 2 = -1$なので、モニック2次多項式を平方完成すると

$$
T^2 + aT + b = (T - a)^2 - (a^2 - b) \\qquad (a, b \\in \\mathbb{F}_9)
$$

となる（展開すれば$(T - a)^2 = T^2 - 2aT + a^2 = T^2 + aT + a^2$ゆえ恒等式である）。したがって$T^2 + aT + b$が$\\mathbb{F}_9[T]$で既約であるための必要十分条件は、判別式$\\Delta := a^2 - b$が$\\mathbb{F}_9$内の平方元でないことである。巡回群$\\mathbb{F}_9^\\times = \\langle \\gamma\\rangle$（位数$8$、$\\gamma = 1 + j$）では、非零平方元が偶数冪$1, \\gamma^2, \\gamma^4, \\gamma^6$の4個、非平方元が奇数冪$\\gamma = 1 + j,\\ \\gamma^3 = 1 + 2j,\\ \\gamma^5 = 2 + 2j,\\ \\gamma^7 = 2 + j$の4個であり、これに$0 = 0^2$を加えた$\\mathbb{F}_9$の平方元は5個である。よって各$a \\in \\mathbb{F}_9$（9通り）に対し$b = a^2 - \\Delta$を決める$\\mathbb{F}_9$の非平方元$\\Delta$が4通りずつ存在し、計$9 \\times 4 = 36$個の既約多項式がすべて尽くされる。

以上の手計算では、次数$d = 2$に対してモニック$2$次多項式全体$q^2$個から可約なモニック$2$次式$q + \\binom{q}{2}$個を直接差し引くことで$I_q(2) = \\frac{q^2 - q}{2}$を得た。一般の合成数次数$n$になると約数ごとの軌道の差し引きは複雑になるが、本章で得た「長さ$d$のフロベニウス軌道$1$個を次数$d$の$1$つの素因子と見る」読み方こそが、次章（<!--ch:frobenius-function-field-->[第35章](./ch35-frobenius-and-polynomial-zeta.md)<!--/ch-->）の多項式環および第VII部の<!--ch:closed-points-euler-product-->[第37章](./ch37-rational-points-and-congruence-euler-product.md)<!--/ch-->の代数曲線におけるオイラー積の正体になる。そして拡大体$\\mathbb{F}_{q^n}$の元の軌道分割から得た等式$q^n = \\sum_{d \\mid n} d\\,I_q(d)$が、次章ではゼータ関数の対数微分という級数側からも同じ形として現れる。この「二度数える一致」から、メビウス反転（<!--ref:arithmetic-abel#thm-2-2|第{n}章 定理 {n}.2-->[第2章 定理 2.2](./ch02-arithmetic-and-abel-summation.md#thm-2-2)<!--/ref-->）によって任意の次数$d$に対する既約多項式の個数公式$I_q(d)$と平方根誤差を導くのが次章の主題である。

---

<a id="sec-34-4"></a>
## §34.4 演習問題

---

<a id="col-34-01"></a>
::: info 章末余白コラム：1880年の置換と1896年の素イデアル研究――素イデアルの上の冪写像と小さい体の軌道
#### 1. 1880年の置換の考察と1896年の公刊研究

本章で学んだ冪写像$x \\mapsto x^p$および$x \\mapsto x^q$には、ドイツの数学者**フェルディナント・ゲオルク・フロベニウス**（Ferdinand Georg Frobenius）の名が冠されている。もっとも、<!--ch:finite-fields-->[第33章](./ch33-polynomial-rings-and-finite-fields.md)<!--/ch-->の章末コラムで見た通り、素数冪位数の有限体においてすべての元が$x^{p^\\nu} = x$を満たす事実自体は1830年のガロアの論文（[\`[Gal1830]\`](../references/bibliography.md#bib-gal1830)）にすでに現れている。そのため、有限体上の冪自己同型そのものの最初の発見や、それをフロベニウス写像と呼ぶ現代の名称の最初の命名までを単一の時点に帰して断定することはできない。

では、フロベニウス自身の仕事はどこにあったのか。ステーフェンハーヘンとレンストラの歴史解説（[\`[SL96]\`](../references/bibliography.md#bib-sl96) pp. 14, 16, 文献[17]）によれば、1880年の段階での考察と1896年に公刊された研究、そして素イデアルの上での冪写像の役割は次のように区別される。フロベニウスはすでに1880年の時点で、整数係数方程式を素数$p$を法として分解したときの既約因子の次数構成と、方程式のガロア群における根の**置換**の巡回型・分布との関係に到達していたが、その研究が論文として公刊されたのは1896年であった。この1896年の論文では、代数体の**素イデアル**とガロア群の置換との関係が主題として定式化され、分岐しない有理素数$p$に対してガロア拡大内でその上にある素イデアルを$1$つ固定したとき、その素イデアルを保ち剰余類（有限体）の上で**冪写像**として働く作用を通じて、対応するガロア群の置換が取り出されたのである。

#### 2. 小さい有限体の軌道との結びつき

この「素イデアルを法とした剰余体の上の冪写像が、根の置換の巡回軌道をつくる」という仕組みは、まさに本章で手を動かして確かめた小さい有限体の計算例そのものである。たとえば整数係数の多項式$X^2 + 1 \\in \\mathbb{Z}[X]$を素数$p = 3$を法として還元すると、<!--ref:frobenius-orbits#sec-34-3|§{n}.3-->[§34.3](#sec-34-3)<!--/ref-->の計算例2で扱った$\\mathbb{F}_3[X]$の既約多項式$X^2 + 1$が得られる。その剰余体$\\mathbb{F}_9 = \\mathbb{F}_3[X]/(X^2 + 1)$の上で$3$乗写像$\\varphi_3(x) = x^3$を作用させると、$2$つの根$j$と$2j = -j$は$j \\leftrightarrow 2j$と互いに入れ替わって長さ$2$の軌道をなし、その軌道長$2$が$\\bmod\\,3$での既約因子の次数$2$と一致する。

同様に、<!--ex:frobenius-orbits#exr-34-3|問題 {n}.3-->[問題 34.3](../exercises/ex34.md#exr-34-3)<!--/ex-->で扱う$X^3 - X - 1$を$\\bmod\\,3$で考えれば、剰余体$\\mathbb{F}_{27} = \\mathbb{F}_3[X]/(X^3 - X - 1)$の上で$3$乗写像が$\\alpha \\mapsto \\alpha + 1 \\mapsto \\alpha + 2 \\mapsto \\alpha$という長さ$3$の巡回軌道を描き、また<!--ref:frobenius-orbits#sec-34-3|§{n}.3-->[§34.3](#sec-34-3)<!--/ref-->と<!--ex:frobenius-orbits#exr-34-1|問題 {n}.1-->[問題 34.1](../exercises/ex34.md#exr-34-1)<!--/ex-->の$\\mathbb{F}_{16}$では、基礎体を$\\mathbb{F}_2$から$\\mathbb{F}_4$へ広げて写像を$x \\mapsto x^2$からその$2$回合成$x \\mapsto x^4$へ切り替えると、長さ$4$の軌道が長さ$2$の$2$軌道へ分裂して$4$次既約式が$2$つの$2$次既約式へ分解する。<!--ref:frobenius-orbits#thm-34-1|定理 {n}.1-->[定理 34.1](#thm-34-1)<!--/ref-->で証明した軌道と既約分解の対応は、第X部（<!--ch:prime-splitting-quadratic-->[第54章](./ch54-prime-splitting-and-quadratic-laws.md)<!--/ch-->）で数体の素イデアルの分解法則と不活性素数を学ぶとき、数体と有限体を結ぶ橋として再び姿を現すことになる。
:::
`,Za=`# 第<!--chnum:frobenius-orbits-->34<!--/chnum-->章 演習問題

<a id="exr-34-1"></a>
### 問題 34.1（計算・構成｜★★☆）
1. 多項式$X^3 + X + 1 \\in \\mathbb{F}_2[X]$が$\\mathbb{F}_2$上既約であることを確かめ、その根$\\alpha := X + (X^3 + X + 1)$を用いて$\\mathbb{F}_8 = \\mathbb{F}_2(\\alpha)$の非零元$7$個を$\\alpha$のべき乗で表せ（$0$と合わせて全$8$元を確定せよ）。さらに絶対フロベニウス$\\varphi_2(x) = x^2$による全軌道を列挙し、固定点$0, 1$を含む各軌道の最小多項式を計算して$X^8 - X$の既約分解を直接確かめよ。
2. 拡大次数$[\\mathbb{F}_{16} : \\mathbb{F}_2] = 4$の正の約数から<!--ref:frobenius-orbits#thm-34-1|第{n}章 定理 {n}.1-->[第34章 定理 34.1](../chapters/ch34-frobenius-orbits.md#thm-34-1)<!--/ref--> (2)により$\\mathbb{F}_{16}$のすべての部分体（$\\mathbb{F}_2$を含むもの）を決定し、$\\mathbb{F}_4$に属さない$12$元の$\\varphi_2$-軌道長から$I_2(4) = 3$を導いたうえで、$\\mathbb{F}_2[X]$上の$4$次モニック既約多項式$3$個をすべて決定せよ。また$\\mathbb{F}_{16} = \\mathbb{F}_2(\\beta)$（$\\beta^4 + \\beta + 1 = 0$）において、$\\omega := \\beta^5$が$\\omega^2 + \\omega + 1 = 0$を満たすこと（よって$\\mathbb{F}_4 = \\{0, 1, \\omega, \\omega + 1\\} \\subsetneq \\mathbb{F}_{16}$）を確認し、$\\varphi_2$-軌道$\\{\\beta, \\beta^2, \\beta^4, \\beta^8\\}$へ$\\mathbb{F}_4$を固定する$4$乗フロベニウス$\\mathrm{Frob}_4 = \\varphi_2^2$を作用させると2本の軌道へ分裂すること、さらに$\\mathbb{F}_{16} \\setminus \\mathbb{F}_4$の3本の$\\varphi_2$-軌道全体から計6本の軌道が生じて<!--ref:frobenius-orbits#sec-34-3|§{n}.3-->[§34.3](../chapters/ch34-frobenius-orbits.md#sec-34-3)<!--/ref-->で求めた$\\mathbb{F}_4[X]$上の2次既約多項式6個と1対1に対応することを確かめよ。

::: details ヒント
1. $3$次式が可約なら基礎体に根を持つため$X = 0, 1$を代入して既約性を判定し、$\\alpha^3 = \\alpha + 1$を繰り返して非零元$7$個のべき表示と$\\varphi_2$-軌道を求めます。
2. $\\mathbb{F}_{16} \\setminus \\mathbb{F}_4$の$12$元がすべて長さ$4$の$\\varphi_2$-軌道に属することから軌道数$I_2(4) = 3$を導き、$1$次因子を持たず$(T^2 + T + 1)^2$でもないモニック$4$次式を選びます。軌道分裂は$\\omega = \\beta^5 = \\beta^2 + \\beta$を確かめたうえで、$3$本の$4$次軌道の各$2$元部分組について和と積を計算します。
:::

::: details 解答
1. $Q_0(X) := X^3 + X + 1 \\in \\mathbb{F}_2[X]$は$Q_0(0) = 1 \\ne 0$かつ$Q_0(1) = 1 + 1 + 1 = 1 \\ne 0$である。<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](../chapters/ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)より3次多項式が基礎体に根を持たなければ既約であるため、$Q_0(X)$は$\\mathbb{F}_2[X]$で既約である。<!--ref:polynomial-rings#thm-32-1|第{n}章 定理 {n}.1-->[第32章 定理 32.1](../chapters/ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (1)より$\\mathbb{F}_8 := \\mathbb{F}_2[X]/(Q_0(X)) = \\mathbb{F}_2(\\alpha)$は位数$8$の体となり、$\\alpha^3 = \\alpha + 1$（標数$2$ゆえ$-1 = +1$）を用いて$\\alpha$のべき乗を計算すると非零元$7$個が次のように表される（$0$は乗法群$\\mathbb{F}_8^\\times$の外にあり、$\\alpha$のべき乗では表されない）：

   $$
   \\begin{aligned}
   \\alpha^0 &= 1, & \\alpha^1 &= \\alpha, \\\\
   \\alpha^2 &= \\alpha^2, & \\alpha^3 &= \\alpha + 1, \\\\
   \\alpha^4 &= \\alpha^2 + \\alpha, & \\alpha^5 &= \\alpha^2 + \\alpha + 1, \\\\
   \\alpha^6 &= \\alpha^2 + 1, & \\alpha^7 &= 1.
   \\end{aligned}
   $$

   右辺の$1, \\alpha, \\alpha^2$の係数が$(0, 0, 0)$を除いた$7$通りすべてを尽くしているため、$\\mathbb{F}_8 = \\{0\\} \\cup \\{1, \\alpha, \\alpha^2, \\dots, \\alpha^6\\}$である。

   $\\varphi_2(x) = x^2$を作用させると、固定点集合$\\operatorname{Fix}_{\\mathbb{F}_8}(\\varphi_2) = \\mathbb{F}_2 = \\{0, 1\\}$からは長さ$1$の軌道$\\{0\\}$と$\\{1\\}$が得られ、それらの最小多項式はそれぞれ
   - $\\{0\\}$：$P_0(X) = X$、
   - $\\{1\\}$：$P_1(X) = X - 1 = X + 1$
   である。残る$6$元は$\\alpha \\mapsto \\alpha^2 \\mapsto \\alpha^4 \\mapsto \\alpha^8 = \\alpha$および$\\alpha^3 \\mapsto \\alpha^6 \\mapsto \\alpha^{12} = \\alpha^5 \\mapsto \\alpha^{10} = \\alpha^3$と長さ$3$の2軌道に分かれる。
   - 軌道$\\{\\alpha, \\alpha^2, \\alpha^4\\}$の最小多項式は$P_\\alpha(X) = X^3 + X + 1$である。
   - 軌道$\\{\\alpha^3, \\alpha^6, \\alpha^5\\}$の最小多項式$P_{\\alpha^3}(X) = (X - \\alpha^3)(X - \\alpha^6)(X - \\alpha^5)$は、対称式（標数$2$で符号なし）を計算すると

     $$
     \\begin{aligned}
     e_1 &= \\alpha^3 + \\alpha^6 + \\alpha^5 \\\\
         &= (\\alpha + 1) + (\\alpha^2 + 1) + (\\alpha^2 + \\alpha + 1) = 1, \\\\
     e_2 &= \\alpha^3\\alpha^6 + \\alpha^6\\alpha^5 + \\alpha^5\\alpha^3 \\\\
         &= \\alpha^9 + \\alpha^{11} + \\alpha^8 \\\\
         &= \\alpha^2 + (\\alpha^2 + \\alpha) + \\alpha = 0, \\\\
     e_3 &= \\alpha^{14} = (\\alpha^7)^2 = 1
     \\end{aligned}
     $$

     となるから、$P_{\\alpha^3}(X) = X^3 + X^2 + 1$を得る。積を展開すると、$\\mathbb{F}_2[X]$で

     $$
     \\begin{aligned}
     (X^3 + X + 1)(X^3 + X^2 + 1)
     &= X^6 + X^5 + X^4 + X^3 + X^2 + X + 1, \\\\
     X(X + 1)(X^3 + X + 1)(X^3 + X^2 + 1)
     &= X(X + 1)\\sum_{k=0}^6 X^k \\\\
     &= X(X^7 - 1) = X^8 - X
     \\end{aligned}
     $$

     となり、<!--ref:frobenius-orbits#thm-34-1|第{n}章 定理 {n}.1-->[第34章 定理 34.1](../chapters/ch34-frobenius-orbits.md#thm-34-1)<!--/ref--> (4)の分解および次数公式$8 = 1 \\cdot 2 + 3 \\cdot 2$が確かめられた。

2. 拡大次数$[\\mathbb{F}_{16} : \\mathbb{F}_2] = 4$の正の約数は$d = 1, 2, 4$に限られる。したがって<!--ref:frobenius-orbits#thm-34-1|第{n}章 定理 {n}.1-->[第34章 定理 34.1](../chapters/ch34-frobenius-orbits.md#thm-34-1)<!--/ref--> (2)より、$\\mathbb{F}_{16}$の部分体は$\\mathbb{F}_2 = \\operatorname{Fix}_{\\mathbb{F}_{16}}(\\varphi_2)$、$\\mathbb{F}_4 = \\operatorname{Fix}_{\\mathbb{F}_{16}}(\\varphi_2^2)$、および$\\mathbb{F}_{16} = \\operatorname{Fix}_{\\mathbb{F}_{16}}(\\varphi_2^4)$の3つのみであり、包含鎖$\\mathbb{F}_2 \\subsetneq \\mathbb{F}_4 \\subsetneq \\mathbb{F}_{16}$をなす（とくに$\\mathbb{F}_8$は$3 \\nmid 4$ゆえ部分体に含まれない）。

   <!--ref:frobenius-orbits#thm-34-1|第{n}章 定理 {n}.1-->[第34章 定理 34.1](../chapters/ch34-frobenius-orbits.md#thm-34-1)<!--/ref--> (3)より、任意の元$\\gamma \\in \\mathbb{F}_{16}$の$\\varphi_2$-軌道長$d(\\gamma)$は$4$の正の約数$1, 2, 4$のいずれかであり、$d(\\gamma) \\in \\{1, 2\\} \\iff \\varphi_2^2(\\gamma) = \\gamma \\iff \\gamma \\in \\operatorname{Fix}_{\\mathbb{F}_{16}}(\\varphi_2^2) = \\mathbb{F}_4$が成り立つ。したがって$\\mathbb{F}_4$の$4$元を除く$\\mathbb{F}_{16} \\setminus \\mathbb{F}_4$の$16 - 4 = 12$個の元はすべて長さ$4$の$\\varphi_2$-軌道に属し、互いに交わらない長さ$4$の軌道はちょうど$12 / 4 = 3$本ある。<!--ref:frobenius-orbits#thm-34-1|第{n}章 定理 {n}.1-->[第34章 定理 34.1](../chapters/ch34-frobenius-orbits.md#thm-34-1)<!--/ref--> (3), (4)により長さ$4$の$\\varphi_2$-軌道と$\\mathcal{I}_2(4)$は$1$対$1$に対応するから、$I_2(4) = 3$が従う。$\\mathbb{F}_2[T]$上のモニック4次多項式$f(T) = T^4 + aT^3 + bT^2 + cT + d$（$a, b, c, d \\in \\mathbb{F}_2$）が$1$次因子を持たない条件は$f(0) = d = 1$かつ$f(1) = 1 + a + b + c + 1 = a + b + c = 1$（すなわち$(a, b, c)$のうち$1$個または$3$個が$1$）である。これに当てはまるのは次の4個である：

   $$
   T^4 + T + 1, \\quad T^4 + T^3 + 1, \\quad T^4 + T^2 + 1, \\quad T^4 + T^3 + T^2 + T + 1.
   $$

   このうち$1$次因子を持たずに可約となる4次式は、$\\mathbb{F}_2[T]$の唯一の2次既約多項式$T^2 + T + 1$の2個の積に限られる。$(T^2 + T + 1)^2 = T^4 + T^2 + 1$であるから、この1個だけが可約であり、残る3個

   $$
   T^4 + T + 1, \\qquad T^4 + T^3 + 1, \\qquad T^4 + T^3 + T^2 + T + 1
   $$

   が$\\mathcal{I}_2(4)$の全要素である。

   実際に$\\mathbb{F}_2[X]$でこれら3個の積を展開すると、

   $$
   \\begin{aligned}
   &(X^4 + X + 1)(X^4 + X^3 + 1) \\\\
   &\\quad \\times (X^4 + X^3 + X^2 + X + 1) \\\\
   &= X^{12} + X^9 + X^6 + X^3 + 1 \\\\
   &= \\frac{X^{15} - 1}{X^3 - 1} = \\frac{X^{16} - X}{X^4 - X}
   \\end{aligned}
   $$

   と一致する。

   次に$\\beta^4 = \\beta + 1$を満たす$\\mathbb{F}_{16} = \\mathbb{F}_2(\\beta)$（$\\beta^{15} = 1$）において$\\beta$のべき乗を計算すると、$\\beta^5 = \\beta(\\beta + 1) = \\beta^2 + \\beta$、$\\beta^6 = \\beta^3 + \\beta^2$、$\\beta^7 = \\beta^3 + \\beta + 1$、$\\beta^8 = \\beta^2 + 1$、$\\beta^9 = \\beta^3 + \\beta$、$\\beta^{10} = \\beta^2 + \\beta + 1$、$\\beta^{11} = \\beta^3 + \\beta^2 + \\beta$、$\\beta^{12} = \\beta^3 + \\beta^2 + \\beta + 1$、$\\beta^{13} = \\beta^3 + \\beta^2 + 1$、$\\beta^{14} = \\beta^3 + 1$となる。とくに$\\omega := \\beta^5$とおくと$\\omega^2 = \\beta^{10} = \\beta^2 + \\beta + 1 = \\omega + 1$ゆえ$\\omega^2 + \\omega + 1 = 0$（および$\\omega^4 = \\omega$）が成り立ち、$\\mathbb{F}_4 = \\{0, 1, \\omega, \\omega + 1\\}$が$\\mathbb{F}_{16}$内に実現される。

   $\\mathbb{F}_{16} \\setminus \\mathbb{F}_4$の12元は、上の3個の4次既約多項式の根からなる3本の長さ$4$の$\\varphi_2$-軌道に分かれる。それぞれの軌道へ$\\mathrm{Frob}_4 = \\varphi_2^2$を作用させて分裂を調べよう。
   - **軌道 1（$\\{\\beta, \\beta^2, \\beta^4, \\beta^8\\}$、$X^4 + X + 1$の根）**：
     $\\mathrm{Frob}_4(\\beta) = \\beta^4$、$\\mathrm{Frob}_4(\\beta^4) = \\beta^{16} = \\beta$、および$\\mathrm{Frob}_4(\\beta^2) = \\beta^8$、$\\mathrm{Frob}_4(\\beta^8) = \\beta^{32} = \\beta^2$ゆえ、2本の長さ$2$の軌道$\\{\\beta, \\beta^4\\}$と$\\{\\beta^2, \\beta^8\\}$に分裂する。$\\beta + \\beta^4 = 1,\\ \\beta\\cdot\\beta^4 = \\beta^5 = \\omega$、および$\\beta^2 + \\beta^8 = 1,\\ \\beta^2\\cdot\\beta^8 = \\beta^{10} = \\omega + 1$より、それぞれの最小多項式は

     $$
     \\begin{aligned}
     (X - \\beta)(X - \\beta^4) &= X^2 + X + \\omega, \\\\
     (X - \\beta^2)(X - \\beta^8) &= X^2 + X + (\\omega + 1)
     \\end{aligned}
     $$

     となり、積は$X^4 + X + 1$に一致する。
   - **軌道 2（$\\{\\beta^7, \\beta^{14}, \\beta^{13}, \\beta^{11}\\}$、$X^4 + X^3 + 1$の根）**：
     $\\beta^4 + \\beta + 1 = 0$を$\\beta^4$で割れば$(\\beta^{-1})^4 + (\\beta^{-1})^3 + 1 = 0$より$\\beta^{-1} = \\beta^{14}$は$X^4 + X^3 + 1$の根であり、その$2$乗軌道で$\\beta^7 = (\\beta^{-1})^8$も根である。この軌道は$\\mathrm{Frob}_4$により$\\{\\beta^7, \\beta^{13}\\}$と$\\{\\beta^{14}, \\beta^{11}\\}$に分裂する。$\\beta^7 + \\beta^{13} = \\beta^2 + \\beta = \\omega$、$\\beta^7\\cdot\\beta^{13} = \\beta^{20} = \\beta^5 = \\omega$、および$\\beta^{14} + \\beta^{11} = \\beta^2 + \\beta + 1 = \\omega + 1$、$\\beta^{14}\\cdot\\beta^{11} = \\beta^{25} = \\beta^{10} = \\omega + 1$より、最小多項式は

     $$
     \\begin{aligned}
     (X - \\beta^7)(X - \\beta^{13}) &= X^2 + \\omega X + \\omega, \\\\
     (X - \\beta^{14})(X - \\beta^{11}) &= X^2 + (\\omega + 1)X + (\\omega + 1)
     \\end{aligned}
     $$

     となり、積は$X^4 + X^3 + 1$に一致する。
   - **軌道 3（$\\{\\beta^3, \\beta^6, \\beta^{12}, \\beta^9\\}$、$X^4 + X^3 + X^2 + X + 1$の根）**：
     $(\\beta^3)^5 = \\beta^{15} = 1$（$\\beta^3 \\ne 1$）より$\\frac{X^5 - 1}{X - 1} = X^4 + X^3 + X^2 + X + 1$の根であり、$\\mathrm{Frob}_4$により$\\{\\beta^3, \\beta^{12}\\}$と$\\{\\beta^6, \\beta^9\\}$に分裂する。$\\beta^3 + \\beta^{12} = \\omega + 1,\\ \\beta^3\\cdot\\beta^{12} = \\beta^{15} = 1$、および$\\beta^6 + \\beta^9 = \\omega,\\ \\beta^6\\cdot\\beta^9 = 1$より、最小多項式は

     $$
     \\begin{aligned}
     (X - \\beta^3)(X - \\beta^{12}) &= X^2 + (\\omega + 1)X + 1, \\\\
     (X - \\beta^6)(X - \\beta^9) &= X^2 + \\omega X + 1
     \\end{aligned}
     $$

     となり、積は$X^4 + X^3 + X^2 + X + 1$に一致する。

   以上3本の$\\varphi_2$-軌道が$\\mathrm{Frob}_4$によって2本ずつ計6本の長さ$2$の軌道へ分裂し、それらの最小多項式は<!--ref:frobenius-orbits#sec-34-3|§{n}.3-->[§34.3](../chapters/ch34-frobenius-orbits.md#sec-34-3)<!--/ref-->の手計算検証1で求めた$\\mathcal{I}_4(2)$の6個に過不足なく1対1対応する。
:::

---

<a id="exr-34-2"></a>
### 問題 34.2（証明・反例｜★★☆）
1. $q = p^r$を素数冪、$n \\in \\mathbb{N}$、$E = \\mathbb{F}_{q^n}$とし、$\\sigma := \\mathrm{Frob}_q$とする。$E$から$E$への**トレース写像**$\\operatorname{Tr}_{E/\\mathbb{F}_q}$および**ノルム写像**$\\mathrm{N}_{E/\\mathbb{F}_q}$を次で定義する：

   $$
   \\begin{aligned}
   \\operatorname{Tr}_{E/\\mathbb{F}_q}(\\alpha) &:= \\sum_{j=0}^{n-1} \\sigma^j(\\alpha) = \\sum_{j=0}^{n-1} \\alpha^{q^j}, \\\\
   \\mathrm{N}_{E/\\mathbb{F}_q}(\\alpha) &:= \\prod_{j=0}^{n-1} \\sigma^j(\\alpha) = \\alpha^{\\frac{q^n - 1}{q - 1}}.
   \\end{aligned}
   $$

   このとき任意の$\\alpha \\in E$に対して$\\operatorname{Tr}_{E/\\mathbb{F}_q}(\\alpha) \\in \\mathbb{F}_q$および$\\mathrm{N}_{E/\\mathbb{F}_q}(\\alpha) \\in \\mathbb{F}_q$が成り立つことを<!--ref:frobenius-orbits#thm-34-1|第{n}章 定理 {n}.1-->[第34章 定理 34.1](../chapters/ch34-frobenius-orbits.md#thm-34-1)<!--/ref--> (1)から示し、さらに$\\operatorname{Tr}_{E/\\mathbb{F}_q}\\colon E \\to \\mathbb{F}_q$が**全射な$\\mathbb{F}_q$-線形写像**であり、制限$\\mathrm{N}_{E/\\mathbb{F}_q}\\colon E^\\times \\to \\mathbb{F}_q^\\times$が**全射な群準同型**であることを証明せよ。
2. 一方、無限体$K := \\mathbb{F}_p(T)$上の絶対フロベニウス準同型$\\varphi_p(R) = R^p$について、固定体$\\operatorname{Fix}_K(\\varphi_p) := \\{R \\in \\mathbb{F}_p(T) : R^p = R\\}$は素体$\\mathbb{F}_p$に限ること、また像$L := \\varphi_p(K) = \\mathbb{F}_p(T^p)$に対して$K$が$L$上の$p$次元ベクトル空間（すなわち拡大次数$[K : L] = p$、基底$1, T, \\dots, T^{p-1}$）となることを証明せよ。さらに$F(X) := X^p - T^p \\in L[X]$が$L[X]$で既約である一方、$K[X]$では$F(X) = (X - T)^p$と$p$重根に分解し、かつ$L[X]$上の形式導関数$F'(X)$が恒等的に$0$となることを確かめよ。

::: details ヒント
1. $\\sigma$による不変性から値が$\\operatorname{Fix}_E(\\sigma) = \\mathbb{F}_q$に入ることを示し、トレースの全射性は多項式$X + X^q + \\cdots + X^{q^{n-1}}$の根の個数上界（<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](../chapters/ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)）、ノルムの全射性は原始元$\\gamma \\in E^\\times$（<!--ref:finite-fields#thm-33-1|第{n}章 定理 {n}.1-->[第33章 定理 33.1](../chapters/ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref--> (2)）の像の位数から導きます。
2. $\\operatorname{Fix}_K(\\varphi_p)$の元が$K[X]$の$p$次式$X^p - X$の根であることから固定体を定め、任意の分数の分母分子に$g(T)^{p-1}$を掛けて分母を$g(T^p) \\in L^\\times$へ揃えて分子の指数を$\\bmod\\,p$で分類することで$[K : L] = p$を示します。$F(X) = X^p - T^p$がもし$L[X]$で可約なら、次数$p - 1$以下の因子が$X = T$で消えて基底の$1$次独立性に反します。
:::

::: details 解答
1. 任意の$\\alpha \\in E$に対し、$\\sigma$は体準同型かつ$\\sigma^n = \\operatorname{id}_E$（<!--ref:frobenius-orbits#prop-34-1|第{n}章 命題 {n}.1-->[第34章 命題 34.1](../chapters/ch34-frobenius-orbits.md#prop-34-1)<!--/ref--> (2)）であるから、

   $$
   \\begin{aligned}
   \\sigma\\bigl(\\operatorname{Tr}_{E/\\mathbb{F}_q}(\\alpha)\\bigr)
   &= \\sum_{j=0}^{n-1} \\sigma^{j+1}(\\alpha) \\\\
   &= \\sigma^n(\\alpha) + \\sum_{j=1}^{n-1} \\sigma^j(\\alpha) \\\\
   &= \\operatorname{Tr}_{E/\\mathbb{F}_q}(\\alpha)
   \\end{aligned}
   $$

   となり、同様に$\\sigma\\bigl(\\mathrm{N}_{E/\\mathbb{F}_q}(\\alpha)\\bigr) = \\prod_{j=0}^{n-1}\\sigma^{j+1}(\\alpha) = \\mathrm{N}_{E/\\mathbb{F}_q}(\\alpha)$が成り立つ。したがって<!--ref:frobenius-orbits#thm-34-1|第{n}章 定理 {n}.1-->[第34章 定理 34.1](../chapters/ch34-frobenius-orbits.md#thm-34-1)<!--/ref--> (1)より両方の値は$\\operatorname{Fix}_E(\\sigma) = \\mathbb{F}_q$に属する。なお$\\sum_{j=0}^{n-1} q^j = \\frac{q^n - 1}{q - 1}$ゆえ、$n \\ge 1$では$\\alpha = 0$でも$\\alpha \\ne 0$でも$\\prod_{j=0}^{n-1}\\alpha^{q^j} = \\alpha^{\\frac{q^n - 1}{q - 1}}$である。

   次にトレース$\\operatorname{Tr}_{E/\\mathbb{F}_q}\\colon E \\to \\mathbb{F}_q$について、$\\sigma$の加法性および任意の$c \\in \\mathbb{F}_q$に対する$\\sigma(c) = c$から、すべての$c \\in \\mathbb{F}_q$と$\\alpha, \\beta \\in E$で$\\operatorname{Tr}_{E/\\mathbb{F}_q}(c\\alpha + \\beta) = c\\operatorname{Tr}_{E/\\mathbb{F}_q}(\\alpha) + \\operatorname{Tr}_{E/\\mathbb{F}_q}(\\beta)$が成り立つ。すなわち$\\mathbb{F}_q$-線形写像であり、その像は$1$次元ベクトル空間$\\mathbb{F}_q$の部分空間ゆえ$\\{0\\}$または$\\mathbb{F}_q$全体に限られる。一方、多項式$T_0(X) := X + X^q + \\cdots + X^{q^{n-1}} \\in \\mathbb{F}_q[X]$は最高次項$X^{q^{n-1}}$の係数が$1 \\ne 0$の非零多項式であり、次数は$q^{n-1} < q^n = \\#E$である。<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](../chapters/ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)より$T_0(X)$は$E$内に高々$q^{n-1}$個しか根を持たないため、少なくとも$q^n - q^{n-1} > 0$個の元$\\alpha_0 \\in E$において$\\operatorname{Tr}_{E/\\mathbb{F}_q}(\\alpha_0) = T_0(\\alpha_0) \\ne 0$となる。よって像は$\\{0\\}$ではなく、$\\operatorname{Tr}_{E/\\mathbb{F}_q}$は全射である。

   続いてノルムについて、任意の$\\alpha, \\beta \\in E^\\times$に対し$\\mathrm{N}_{E/\\mathbb{F}_q}(\\alpha\\beta) = (\\alpha\\beta)^{\\frac{q^n - 1}{q - 1}} = \\mathrm{N}_{E/\\mathbb{F}_q}(\\alpha)\\mathrm{N}_{E/\\mathbb{F}_q}(\\beta) \\in \\mathbb{F}_q^\\times$（もし$0$なら$\\alpha\\beta = 0$となり矛盾）ゆえ群準同型である。<!--ref:finite-fields#thm-33-1|第{n}章 定理 {n}.1-->[第33章 定理 33.1](../chapters/ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref--> (2)より$E^\\times$は巡回群なので位数$q^n - 1$の原始元$\\gamma \\in E^\\times$が存在する。$\\gamma^k = 1 \\iff (q^n - 1) \\mid k$であるから、$\\mathrm{N}_{E/\\mathbb{F}_q}(\\gamma) = \\gamma^{\\frac{q^n - 1}{q - 1}}$の$\\mathbb{F}_q^\\times$における位数はちょうど$q - 1$に等しい（実際$1 \\le m < q - 1$なら$0 < m\\frac{q^n - 1}{q - 1} < q^n - 1$ゆえ$1$にならず、$m = q - 1$で$\\gamma^{q^n - 1} = 1$）。したがって像$\\operatorname{Im}(\\mathrm{N}_{E/\\mathbb{F}_q})$は少なくとも$q - 1$個の元を含み、$\\#\\mathbb{F}_q^\\times = q - 1$ゆえ全射である。

2. まず$K = \\mathbb{F}_p(T)$上の$\\varphi_p$の固定体$\\operatorname{Fix}_K(\\varphi_p) = \\{R \\in K : R^p = R\\}$を求める。任意の$R \\in \\operatorname{Fix}_K(\\varphi_p)$は、体$K$係数の$p$次非零多項式$X^p - X \\in K[X]$の$K$内の根である。<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](../chapters/ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)より$X^p - X$が体$K$内に持つ根は高々$p$個であり、したがって$\\#\\operatorname{Fix}_K(\\varphi_p) \\le p$である。一方、素体$\\mathbb{F}_p \\subseteq K$の$p$個の元はすべて$a^p = a$を満たして$\\operatorname{Fix}_K(\\varphi_p)$に属するため、$\\operatorname{Fix}_K(\\varphi_p) = \\mathbb{F}_p$が確定する。

   次に$L = \\mathbb{F}_p(T^p)$とおき、$\\{1, T, \\dots, T^{p-1}\\}$が$K$の$L$上の基底であることを示す。まず任意の元$f(T)/g(T) \\in K$（$f, g \\in \\mathbb{F}_p[T],\\ g \\ne 0$）に対して、分母・分子に$g(T)^{p-1}$を掛けると

   $$
   \\frac{f(T)}{g(T)}
   = \\frac{f(T)\\,g(T)^{p-1}}{g(T)^p}
   = \\frac{f(T)\\,g(T)^{p-1}}{g(T^p)}
   $$

   となる。ここで分子の多項式$H(T) := f(T)g(T)^{p-1} = \\sum_{m=0}^M c_m T^m$の各指数を$m = p q_m + r_m$（$q_m \\in \\mathbb{Z}_{\\ge 0},\\ 0 \\le r_m \\le p - 1$）と割って$r := r_m$ごとにまとめれば、$H(T) = \\sum_{r=0}^{p-1} H_r(T^p) T^r$（$H_r \\in \\mathbb{F}_p[X]$）と書ける。よって$f(T)/g(T) = \\sum_{r=0}^{p-1} \\frac{H_r(T^p)}{g(T^p)} T^r$となり、$\\{1, T, \\dots, T^{p-1}\\}$は$K$を$L$上生成する。次に$L$上の1次結合$\\sum_{r=0}^{p-1} R_r(T^p) T^r = 0$（$R_r \\in \\mathbb{F}_p(X)$）を仮定し、共通分母$D(T^p) \\ne 0$を払うと$\\sum_{r=0}^{p-1} A_r(T^p) T^r = 0$（$A_r \\in \\mathbb{F}_p[X]$）を得る。各非零項$A_r(T^p) T^r$（$A_r \\ne 0$）の$T$に関する次数は$p\\deg A_r + r \\equiv r \\pmod p$であり、異なる$r \\in \\{0, \\dots, p-1\\}$について互いに相異なるため、最高次の項が打ち消し合うことができない。よってすべての$A_r = 0$すなわち$R_r = 0$となり1次独立性が示され、$[K : L] = p$が確定する。

   最後に多項式$F(X) := X^p - T^p \\in L[X]$を考える（$T^p = \\varphi_p(T) \\in L$であることに注意）。$K[X]$においては標数$p$の二項公式（<!--ref:finite-fields#lem-33-1|第{n}章 補題 {n}.1-->[第33章 補題 33.1](../chapters/ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref--> (3)）より

   $$
   (X - T)^p = X^p + (-T)^p = X^p - T^p = F(X)
   $$

   と分解し、$X = T \\in K$が$p$重根になる。これとすでに示した基底の1次独立性から$L[X]$における$F(X)$の既約性も従う：もし$F(X) = A(X)B(X)$（$A, B \\in L[X],\\ \\deg A \\ge 1,\\ \\deg B \\ge 1$）と分解されたなら、$1 \\le \\deg A, \\deg B \\le p - 1$である。$K$の元$X = T$を代入すると$A(T)B(T) = F(T) = T^p - T^p = 0$となり、$K$は体ゆえ$A(T) = 0$または$B(T) = 0$でなければならない。したがって次数$1 \\le k \\le p - 1$の非零多項式$C(X) = \\sum_{r=0}^k c_r X^r \\in L[X]$（$c_k \\ne 0$）が$C(T) = \\sum_{r=0}^k c_r T^r = 0$を満たすことになるが、これは上で証明した基底$\\{1, T, \\dots, T^{p-1}\\}$の$L$上の1次独立性（$T$に$p - 1$次以下の非自明な消去式が存在しないこと）に矛盾する。したがって$F(X) = X^p - T^p$は$L[X]$上で既約である。さらに$F(X)$の定数項$-T^p \\in L$は$X$によらず微分すると$0$になるから、$X$に関する形式導関数をとると標数$p$により

   $$
   F'(X) = p X^{p - 1} + 0 = 0
   $$

   となり、$F'(X)$は恒等的に$0$である。
:::

---

<a id="exr-34-3"></a>
### 問題 34.3（計算｜★☆☆）
多項式$P(X) := X^3 - X - 1 \\in \\mathbb{F}_3[X]$が$\\mathbb{F}_3$上で既約であることを確かめ、剰余体$\\mathbb{F}_{27} := \\mathbb{F}_3[X]/(P(X))$において$\\alpha := X + (P(X))$（すなわち$\\alpha^3 - \\alpha - 1 = 0$）とおく。$3$乗フロベニウス自己同型$\\sigma := \\varphi_3\\colon \\mathbb{F}_{27} \\to \\mathbb{F}_{27}$（$\\sigma(x) = x^3$）に対して$\\sigma(\\alpha) = \\alpha + 1$が成り立つことを用い、$\\alpha$の$\\sigma$-軌道$\\mathcal{O}_3(\\alpha)$を具体的に求めて$\\prod_{j=0}^2 (X - \\sigma^j(\\alpha)) = P(X)$を直接確かめよ。さらに$\\mathbb{F}_{27}$における長さ$3$の$\\sigma$-軌道の総数を求め、$\\mathbb{F}_3[X]$のモニック$3$次既約多項式の個数$I_3(3)$を決定せよ。

::: details ヒント
$3$次式$P(X)$に$\\mathbb{F}_3 = \\{0, 1, 2\\}$の各元を代入して根を持たないことから既約性を示し、$\\sigma(\\alpha) = \\alpha + 1$と準同型性$\\sigma(x + c) = \\sigma(x) + c$（$c \\in \\mathbb{F}_3$）を反復して軌道を計算します。軌道総数は、拡大次数$n = 3$の正の約数が$1$と$3$に限られることから$\\mathbb{F}_{27} \\setminus \\mathbb{F}_3$の元の個数を数えて導きます。
:::

::: details 解答
$\\mathbb{F}_3 = \\{0, 1, 2\\}$（標数$3$ゆえ$-1 = 2$）の各元を$P(X) = X^3 - X - 1$に代入すると、

$$
\\begin{aligned}
P(0) &= -1 = 2 \\ne 0, \\\\
P(1) &= 1 - 1 - 1 = 2 \\ne 0, \\\\
P(2) &= 8 - 2 - 1 = 5 = 2 \\ne 0
\\end{aligned}
$$

となり、いずれも$0$にならない。<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](../chapters/ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)より$3$次多項式が基礎体に根を持たなければ既約であるから、$P(X)$は$\\mathbb{F}_3[X]$で既約である。したがって<!--ref:polynomial-rings#thm-32-1|第{n}章 定理 {n}.1-->[第32章 定理 32.1](../chapters/ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (1)より剰余環$\\mathbb{F}_{27} = \\mathbb{F}_3[X]/(P(X)) = \\mathbb{F}_3(\\alpha)$は位数$3^3 = 27$の有限体であり、$\\alpha^3 - \\alpha - 1 = 0$すなわち$\\alpha^3 = \\alpha + 1$を満たす。

$\\sigma(x) = x^3$は$\\mathbb{F}_3$を固定する体自己同型（<!--ref:frobenius-orbits#prop-34-1|第{n}章 命題 {n}.1-->[第34章 命題 34.1](../chapters/ch34-frobenius-orbits.md#prop-34-1)<!--/ref--> (2)および<!--ref:frobenius-orbits#thm-34-1|定理 {n}.1-->[定理 34.1](../chapters/ch34-frobenius-orbits.md#thm-34-1)<!--/ref--> (1)）であるから、$\\sigma(\\alpha) = \\alpha^3 = \\alpha + 1$に続けて$\\sigma$を作用させると、標数$3$で$3 = 0$であることにより

$$
\\begin{aligned}
\\sigma(\\alpha) &= \\alpha + 1, \\\\
\\sigma^2(\\alpha) &= \\sigma(\\alpha + 1) = \\sigma(\\alpha) + 1 = \\alpha + 2, \\\\
\\sigma^3(\\alpha) &= \\sigma(\\alpha + 2) = \\sigma(\\alpha) + 2 = \\alpha + 3 = \\alpha
\\end{aligned}
$$

を得る。$\\mathbb{F}_3$において$0, 1, 2$は互いに異なるため$\\alpha, \\alpha + 1, \\alpha + 2$は相異なる$3$元であり、$\\alpha$の$\\sigma$-軌道は長さ$3$の$\\mathcal{O}_3(\\alpha) = \\{\\alpha, \\alpha + 1, \\alpha + 2\\}$である。標数$3$では$\\alpha + 2 = \\alpha - 1$ゆえ$X - (\\alpha + 2) = (X - \\alpha) + 1$であり、<!--ref:finite-fields#lem-33-1|第{n}章 補題 {n}.1-->[第33章 補題 33.1](../chapters/ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref--> (3)の$(X - \\alpha)^3 = X^3 - \\alpha^3$を用いると、$\\mathbb{F}_{27}[X]$において

$$
\\begin{aligned}
\\prod_{j=0}^2 \\bigl(X - \\sigma^j(\\alpha)\\bigr)
&= (X - \\alpha)\\bigl((X - \\alpha) - 1\\bigr)\\bigl((X - \\alpha) + 1\\bigr) \\\\
&= (X - \\alpha)\\bigl((X - \\alpha)^2 - 1\\bigr) \\\\
&= (X - \\alpha)^3 - (X - \\alpha) \\\\
&= X^3 - \\alpha^3 - X + \\alpha \\\\
&= X^3 - X - (\\alpha^3 - \\alpha) = X^3 - X - 1 = P(X)
\\end{aligned}
$$

となり、<!--ref:frobenius-orbits#thm-34-1|第{n}章 定理 {n}.1-->[第34章 定理 34.1](../chapters/ch34-frobenius-orbits.md#thm-34-1)<!--/ref--> (3)の通り最小多項式$P(X)$に一致する。

最後に拡大$\\mathbb{F}_{27}/\\mathbb{F}_3$（$q = 3, n = 3$）では、<!--ref:frobenius-orbits#thm-34-1|第{n}章 定理 {n}.1-->[第34章 定理 34.1](../chapters/ch34-frobenius-orbits.md#thm-34-1)<!--/ref--> (3)より各元$x \\in \\mathbb{F}_{27}$の$\\sigma$-軌道長$d(x)$は素数$3$の正の約数、すなわち$1$または$3$に限られる。軌道長$1$の元全体は固定体$\\operatorname{Fix}_{\\mathbb{F}_{27}}(\\sigma) = \\mathbb{F}_3 = \\{0, 1, 2\\}$の$3$元（<!--ref:frobenius-orbits#thm-34-1|第{n}章 定理 {n}.1-->[第34章 定理 34.1](../chapters/ch34-frobenius-orbits.md#thm-34-1)<!--/ref--> (1)）であるから、残る$\\mathbb{F}_{27} \\setminus \\mathbb{F}_3$の$27 - 3 = 24$個の元はすべて長さ$3$の$\\sigma$-軌道に属する。よって$\\mathbb{F}_{27}$内の長さ$3$の$\\sigma$-軌道の総数は$24 / 3 = 8$本であり、<!--ref:frobenius-orbits#thm-34-1|第{n}章 定理 {n}.1-->[第34章 定理 34.1](../chapters/ch34-frobenius-orbits.md#thm-34-1)<!--/ref--> (4)の$1$対$1$対応により$I_3(3) = 8$と定まる。
:::

---

<a id="exr-34-4"></a>
### 問題 34.4（証明・判定｜★☆☆）
拡大体$E := \\mathbb{F}_{2^{12}}$上の絶対フロベニウス自己同型を$\\sigma := \\varphi_2$（$\\sigma(x) = x^2$）とし、$12$の各正の約数$d \\mid 12$に対して位数$2^d$の一意な部分体を$K_d := \\operatorname{Fix}_E(\\sigma^d)$とおく（<!--ref:frobenius-orbits#thm-34-1|第{n}章 定理 {n}.1-->[第34章 定理 34.1](../chapters/ch34-frobenius-orbits.md#thm-34-1)<!--/ref--> (2)）。任意の正の約数$d_1, d_2 \\mid 12$に対して、交わり$K_{d_1} \\cap K_{d_2}$は$E$の部分体であって

$$
K_{d_1} \\cap K_{d_2} = K_{\\gcd(d_1, d_2)}
$$

を満たすことを証明せよ。さらにこれと<!--ref:frobenius-orbits#thm-34-1|第{n}章 定理 {n}.1-->[第34章 定理 34.1](../chapters/ch34-frobenius-orbits.md#thm-34-1)<!--/ref--> (2)の包含条件を用いて、$E$内の部分体の組$(K_4, K_6)$、$(K_3, K_6)$、$(K_3, K_4)$のそれぞれについて、一方から他方への包含関係の有無を判定し、交わりの部分体とその元の個数を求めよ。

::: details ヒント
$g := \\gcd(d_1, d_2)$とおくと$g \\mid d_1, d_2$から$K_g \\subseteq K_{d_1} \\cap K_{d_2}$が従い、逆向きはベズーの等式$g = u d_1 + v d_2$（<!--ref:arithmetic-abel#lem-2-1|第{n}章 補題 {n}.1-->[第2章 補題 2.1](../chapters/ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref-->）と自己同型$\\sigma$の可逆性から$\\sigma^g(\\alpha) = \\alpha$を導きます。具体例の$3$組は$d_1 \\mid d_2$の成否と$\\gcd(d_1, d_2)$を計算して判定します。
:::

::: details 解答
まず$K_{d_1}, K_{d_2}$はいずれも$E$の部分体であるから、$0, 1 \\in K_{d_1} \\cap K_{d_2}$であり、任意の$x, y \\in K_{d_1} \\cap K_{d_2}$に対して$x - y,\\ xy \\in K_{d_1} \\cap K_{d_2}$、さらに$x \\ne 0$ならば$x^{-1} \\in K_{d_1} \\cap K_{d_2}$が成り立つ。よって$K_{d_1} \\cap K_{d_2}$は$E$の部分体である。

$g := \\gcd(d_1, d_2)$とおくと、$g$も$12$の正の約数であり$g \\mid d_1$かつ$g \\mid d_2$を満たすから、<!--ref:frobenius-orbits#thm-34-1|第{n}章 定理 {n}.1-->[第34章 定理 34.1](../chapters/ch34-frobenius-orbits.md#thm-34-1)<!--/ref--> (2)より$K_g \\subseteq K_{d_1}$かつ$K_g \\subseteq K_{d_2}$、したがって$K_g \\subseteq K_{d_1} \\cap K_{d_2}$が成り立つ。逆に任意の$\\alpha \\in K_{d_1} \\cap K_{d_2}$をとると、$\\sigma^{d_1}(\\alpha) = \\alpha$かつ$\\sigma^{d_2}(\\alpha) = \\alpha$である。<!--ref:frobenius-orbits#prop-34-1|第{n}章 命題 {n}.1-->[第34章 命題 34.1](../chapters/ch34-frobenius-orbits.md#prop-34-1)<!--/ref--> (2)より$\\sigma$は$E$上の全単射ゆえ逆写像でも不変となり、任意の整数$u, v \\in \\mathbb{Z}$に対して$(\\sigma^{d_1})^u(\\alpha) = \\alpha$かつ$(\\sigma^{d_2})^v(\\alpha) = \\alpha$が成り立つ。ここで<!--ref:arithmetic-abel#lem-2-1|第{n}章 補題 {n}.1-->[第2章 補題 2.1](../chapters/ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref-->のベズーの等式より$g = u d_1 + v d_2$を満たす$u, v \\in \\mathbb{Z}$をとれば、

$$
\\begin{aligned}
\\sigma^g(\\alpha)
&= \\sigma^{u d_1 + v d_2}(\\alpha) \\\\
&= (\\sigma^{d_1})^u\\bigl((\\sigma^{d_2})^v(\\alpha)\\bigr) \\\\
&= (\\sigma^{d_1})^u(\\alpha) = \\alpha
\\end{aligned}
$$

となり、$\\alpha \\in \\operatorname{Fix}_E(\\sigma^g) = K_g$を得る。ゆえに$K_{d_1} \\cap K_{d_2} = K_{\\gcd(d_1, d_2)}$が証明された。

続いて<!--ref:frobenius-orbits#thm-34-1|第{n}章 定理 {n}.1-->[第34章 定理 34.1](../chapters/ch34-frobenius-orbits.md#thm-34-1)<!--/ref--> (2)の包含条件$K_{d_1} \\subseteq K_{d_2} \\iff d_1 \\mid d_2$および$\\#K_d = 2^d$を各組に適用する。

- **組 $(K_4, K_6)$（位数$16$と位数$64$）**
  $4 \\nmid 6$かつ$6 \\nmid 4$であるため$K_4 \\not\\subseteq K_6$かつ$K_6 \\not\\subseteq K_4$であり、どちらの包含関係も成り立たない。交わりは$\\gcd(4, 6) = 2$より$K_4 \\cap K_6 = K_2$であり、元の個数は$2^2 = 4$である。
- **組 $(K_3, K_6)$（位数$8$と位数$64$）**
  $3 \\mid 6$かつ$6 \\nmid 3$であるため真の包含関係$K_3 \\subsetneq K_6$が成り立つ。交わりは$\\gcd(3, 6) = 3$より$K_3 \\cap K_6 = K_3$であり、元の個数は$2^3 = 8$である。
- **組 $(K_3, K_4)$（位数$8$と位数$16$）**
  $3 \\nmid 4$かつ$4 \\nmid 3$であるためどちらの包含関係も成り立たない。交わりは$\\gcd(3, 4) = 1$より素体$K_3 \\cap K_4 = K_1 = \\mathbb{F}_2$のみであり、元の個数は$2^1 = 2$である。
:::
`,Qa={"fig-34-01":Ba};export{Qa as figures,Za as rawExerciseMarkdown,Da as rawMarkdown};
