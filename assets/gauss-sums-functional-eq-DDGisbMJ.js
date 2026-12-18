import{r as w,j as e,M as c}from"./index-Ckdvc-NH.js";import{P as ke,a as de,b as pe,t as O,u as qe,f as me,e as H}from"./PartThreePlot-DpGwYOsV.js";import"./katex-Dc8nsIP1.js";const be=[3,5,7,11,13,17],V=5,ie=1,re=1,Me="₀₁₂₃₄₅₆₇₈₉",U=n=>String(Math.trunc(n)).split("").map(s=>s>="0"&&s<="9"?Me[Number(s)]:s).join(""),Y=(n,s,a,r)=>Number.isFinite(n)?H(Math.trunc(n),s,a):H(Math.trunc(r),s,a);function Se(n){for(const s of be)if(n===s)return s;return V}function Fe(n,s){let a=Math.abs(Math.trunc(n)),r=Math.abs(Math.trunc(s));for(;r!==0;){const i=a%r;a=r,r=i}return a}function we(n,s,a){let r=1%a,i=(n%a+a)%a;for(let l=s;l>0;l>>>=1)(l&1)===1&&(r=r*i%a),i=i*i%a;return r}function Ne(n){const s=n-1,a=[];let r=s;for(let i=2;i*i<=r;i+=1)if(r%i===0)for(a.push(i);r%i===0;)r=Math.trunc(r/i);r>1&&a.push(r);for(let i=2;i<n;i+=1)if(a.every(l=>we(i,s/l,n)!==1))return i;return 1}function se(n,s){if(!Number.isFinite(n)||!Number.isFinite(s)||s<=0)return null;const a=(n%s+s)%s;return a===0?"1":2*a===s?"-1":4*a===s?"i":4*a===3*s?"-i":null}function ne(n,s){if(!Number.isFinite(n)||!Number.isFinite(s)||s<=0)return{re:1,im:0};const a=(n%s+s)%s;if(a===0)return{re:1,im:0};if(2*a===s)return{re:-1,im:0};if(4*a===s)return{re:0,im:1};if(4*a===3*s)return{re:0,im:-1};const r=2*Math.PI*a/s;return{re:Math.cos(r),im:Math.sin(r)}}const fe=(n,s)=>({re:n.re+s.re,im:n.im+s.im}),W=(n,s)=>({re:n.re-s.re,im:n.im-s.im}),ue=(n,s)=>({re:n.re*s.re-n.im*s.im,im:n.re*s.im+n.im*s.re}),L=n=>Math.hypot(n.re,n.im),le=(n,s)=>Number.isFinite(n)?Math.abs(n)<.5*Math.pow(10,-s)?0:n:Number.NaN;function A(n,s,a){if(!Number.isFinite(n))return a?"\\text{—}":"—";const r=le(n,s);return r<0?`${a?"-":"−"}${Math.abs(r).toFixed(s)}`:r.toFixed(s)}function X(n,s,a){if(!Number.isFinite(n.re)||!Number.isFinite(n.im))return a?"\\text{—}":"—";const r=le(n.re,s),i=le(n.im,s),l=r<0?`${a?"-":"−"}${Math.abs(r).toFixed(s)}`:r.toFixed(s),u=a?i<0?"-":"+":i<0?" − ":" + ";return`${l}${u}${Math.abs(i).toFixed(s)}i`}function J(n,s=2){if(!Number.isFinite(n))return"\\text{—}";const a=Math.abs(n);if(a===0)return"0";let r=Math.floor(Math.log10(a)),i=a/Math.pow(10,r);return Number(i.toFixed(s))>=10&&(i/=10,r+=1),`${n<0?"-":""}${i.toFixed(s)}\\times 10^{${r}}`}function Ce(n,s,a,r){const i=Se(n),l=i-1,u=Ne(i),d=Y(s,0,i-2,ie),t=Y(a,0,i-1,re),p=Y(r,0,i-1,i-1),x=new Int32Array(i);x[0]=-1;for(let f=0,g=1;f<l;f+=1,g=g*u%i)x[g]=f;const k=[],_=[{re:0,im:0}];let b={re:0,im:0},S={re:0,im:0};const $=l*i;for(let f=1;f<i;f+=1){const g=x[f],o=d*g,m=ne(o,l),j=se(o,l),y=j?j.replace("-","−"):X(m,4,!1),C=ne(d*g*i+f*t*l,$);b=fe(b,C),_.push(b),k.push({a:f,k:g,chi:m,chiShortPlain:y,chiTurns:(o%l+l)%l/l,term:C,partialAfter:b}),S=fe(S,ne(d*g*i+f*l,$))}const v=d===0,q=_[p],G=_[i-1],N=L(G),F=Math.sqrt(i);let h=null;if(t!==0){const f=x[t],g=ne(d*f,l),o={re:g.re,im:g.im===0?0:-g.im},m=Math.abs(g.im)<1e-12,j=ue(o,S),y=m?{re:-j.re,im:-j.im}:ue(g,S);h={kt:f,chiT:g,chiTExactTex:se(d*f,l),conjChiT:o,conjChiTExactTex:se(-d*f,l),chiTIsReal:m,predictedGt:j,conjResidual:L(W(G,j)),altResidual:L(W(G,y))}}return{q:i,g:u,j:d,t,M:p,isPrincipal:v,isQuadratic:2*d===l,charOrder:l/Fe(d,l),rows:k,partialSums:_,currentPartial:q,currentPartialAbs:L(q),selectedRow:p>=1?k[p-1]:null,fullSum:G,fullSumAbs:N,g1:S,g1Abs:L(S),sqrtQ:F,sqrtCircleApplies:!v&&t!==0,tCheck:h,absSqrtDiff:Math.abs(N-F),partialToFullDiff:L(W(q,G))}}function _e(n,s,a){const r=n?310:450,i=n?264:284,l=n?38:44,u=18,d=r-l-(n?14:18),t=i-u-40,p=u+t/2;return{W:r,H:i,padL:l,padT:u,plotW:d,plotH:t,pxPerUnit:s,originX:a,originY:p,fs:n?9.8:10.6,mapX:x=>a+x*s,mapY:x=>p-x*s}}function Te(n,s,a){let r=0;for(const i of n)i===" "?r+=.34:i==="i"||i==="l"||i==="1"||i==="|"||i===","||i==="."?r+=.44:i==="×"||i==="="||i==="√"||i==="χ"?r+=.72:i>="₀"&&i<="₉"?r+=.56:i>="A"&&i<="Z"?r+=.76:r+=.64;return r*s*(a?1.08:1)+8}function Pe(n,s,a,r,i,l=2.5){const u=i.x0-l,d=i.y0-l,t=i.x1+l,p=i.y1+l,x=a-n,k=r-s;let _=0,b=1;const S=[[-x,n-u],[x,t-n],[-k,s-d],[k,p-s]];for(const[$,v]of S)if(Math.abs($)<1e-9){if(v<0)return!1}else{const q=v/$;if($<0){if(q>b)return!1;q>_&&(_=q)}else{if(q<_)return!1;q<b&&(b=q)}}return _<=b}function Ee(n,s,a,r){const i=H(n,r.x0,r.x1),l=H(s,r.y0,r.y1),u=n-i,d=s-l;return u*u+d*d<=a*a}function Re(n,s,a,r,i){const l=H(n,i.x0,i.x1),u=H(s,i.y0,i.y1);return Math.hypot(n-l,s-u)>a+r?!1:Math.max(Math.hypot(n-i.x0,s-i.y0),Math.hypot(n-i.x1,s-i.y0),Math.hypot(n-i.x0,s-i.y1),Math.hypot(n-i.x1,s-i.y1))>=Math.max(0,a-r)}function $e(n,s,a,r,i,l,u,d,t){const p=Te(a,r,i),x=r+4,k=l==="start"?n:l==="end"?n-p:n-p/2,_={x0:k,y0:s-x*.78,x1:k+p,y1:s+x*.28};if(_.x0<d.x0||_.x1>d.x1||_.y0<d.y0||_.y1>d.y1)return null;for(const b of u)if(_.x0<b.x1+2.5&&_.x1>b.x0-2.5&&_.y0<b.y1+2.5&&_.y1>b.y0-2.5)return null;for(const b of t.points)if(Ee(b.cx,b.cy,b.r,_))return null;for(const b of t.rings)if(Re(b.cx,b.cy,b.r,b.tol,_))return null;for(const b of t.segments)if(Pe(b.x1,b.y1,b.x2,b.y2,_))return null;return u.push(_),{x:n,y:s,anchor:l}}function xe(n,s,a){const r=Math.max(1e-6,s-n),i=[.5,1,2,4,5].find(u=>r/u<=a)??5,l=[];for(let u=Math.ceil((n+1e-6)/i)*i;u<=s-1e-6;u+=i)l.push(Math.abs(u)<1e-9?0:Math.round(u*1e6)/1e6);return l}function je({ariaLabel:n,geom:s,xTicks:a,yTicks:r,onSvgClick:i,children:l}){const u=`${w.useId()}-clip`;return e.jsxs("svg",{className:"p3-svg",viewBox:`0 0 ${s.W} ${s.H}`,role:"img","aria-label":n,onClick:i,children:[e.jsx("defs",{children:e.jsx("clipPath",{id:u,children:e.jsx("rect",{x:s.padL,y:s.padT,width:s.plotW,height:s.plotH})})}),e.jsx("rect",{x:s.padL,y:s.padT,width:s.plotW,height:s.plotH,fill:"var(--bg-sub)"}),a.map((d,t)=>{const p=s.mapX(d),x=Math.abs(d)<1e-9;return e.jsxs("g",{children:[e.jsx("line",{x1:p,y1:s.padT,x2:p,y2:s.padT+s.plotH,stroke:x?"var(--p3-axis)":"var(--p3-grid)",strokeWidth:x?1.25:1}),e.jsx("text",{x:p,y:s.padT+s.plotH+17,textAnchor:"middle",fontSize:s.fs,fill:"var(--text-sub)",children:me(d)})]},`x-${t}`)}),r.map((d,t)=>{const p=s.mapY(d),x=Math.abs(d)<1e-9;return e.jsxs("g",{children:[e.jsx("line",{x1:s.padL,y1:p,x2:s.padL+s.plotW,y2:p,stroke:x?"var(--p3-axis)":"var(--p3-grid)",strokeWidth:x?1.25:1}),e.jsx("text",{x:s.padL-6,y:p+3.5,textAnchor:"end",fontSize:s.fs,fill:"var(--text-sub)",children:me(d)})]},`y-${t}`)}),e.jsx("g",{clipPath:`url(#${u})`,children:l}),e.jsx("rect",{x:s.padL,y:s.padT,width:s.plotW,height:s.plotH,fill:"none",stroke:"var(--border)",strokeWidth:1}),e.jsx("text",{x:s.padL+s.plotW/2,y:s.H-6,textAnchor:"middle",fontSize:s.fs+.4,fill:"var(--text-sub)",className:"p3-svg-math",children:"Re"}),e.jsx("text",{x:s.padL+6,y:s.padT-5,textAnchor:"start",fontSize:s.fs+.2,fill:"var(--text-sub)",className:"p3-svg-math",children:"Im"})]})}function ae({label:n,valueText:s,min:a,max:r,value:i,decLabel:l,incLabel:u,groupLabel:d,onChange:t,extraButtons:p}){const x=w.useId();return e.jsxs("div",{className:"p3-control-block",children:[e.jsxs("label",{htmlFor:x,className:"p3-control-label",children:[e.jsx("span",{children:n}),e.jsx("span",{className:"p3-mono",children:s})]}),e.jsx("input",{id:x,type:"range",className:"p3-slider",min:a,max:r,step:1,value:i,onChange:k=>t(Y(Number.parseInt(k.target.value,10),a,r,i))}),e.jsxs("div",{className:"p3-btn-row",role:"group","aria-label":d,children:[e.jsx("button",{type:"button",className:"p3-chip-btn is-sm gs-action-btn",disabled:i<=a,"aria-label":l,onClick:()=>t(Y(i-1,a,r,i)),children:"−1"}),e.jsx("button",{type:"button",className:"p3-chip-btn is-sm gs-action-btn",disabled:i>=r,"aria-label":u,onClick:()=>t(Y(i+1,a,r,i)),children:"+1"}),p]})]})}function ge(n,s,a,r){const i=new Map;for(const l of n){const u=s(l),d=a(l),t=i.get(d);t?t.items.push(l):i.set(d,{pos:u,items:[l]})}return Array.from(i.entries()).map(([l,{pos:u,items:d}])=>({key:l,pos:u,items:d,hasSelected:r>=1&&d.some(t=>t.a===r),hasIncluded:r>=1&&d.some(t=>t.a<=r)}))}function Xe({data:n,onSelectM:s}){const a=w.useRef(null),r=qe(a,420)<330,i=w.useMemo(()=>{const $=r?38:44,v=(r?310:450)-$-(r?14:18),q=(r?264:284)-58;return _e(r,Math.min(q,v)/(2*1.48),$+v/2)},[r]),l=n.q-1,u=l*n.q,d=w.useMemo(()=>ge(n.rows,$=>$.chi,$=>String((n.j*$.k%l+l)%l),n.M),[n.rows,n.j,l,n.M]),t=w.useMemo(()=>ge(n.rows,$=>$.term,$=>String(((n.j*$.k*n.q+$.a*n.t*l)%u+u)%u),n.M),[n.rows,n.j,n.q,n.t,l,u,n.M]),p=n.selectedRow,x=w.useMemo(()=>[...d.filter($=>!$.hasSelected),...d.filter($=>$.hasSelected)],[d]),k=w.useMemo(()=>[...t.filter($=>!$.hasSelected),...t.filter($=>$.hasSelected)],[t]),_=$=>{const v=$.currentTarget;let q,G;const N=v.getScreenCTM();if(N)try{const o=N.inverse();q=o.a*$.clientX+o.c*$.clientY+o.e,G=o.b*$.clientX+o.d*$.clientY+o.f}catch{const o=v.getBoundingClientRect();if(o.width<=0||o.height<=0)return;q=($.clientX-o.left)/o.width*i.W,G=($.clientY-o.top)/o.height*i.H}else{const o=v.getBoundingClientRect();if(o.width<=0||o.height<=0)return;q=($.clientX-o.left)/o.width*i.W,G=($.clientY-o.top)/o.height*i.H}let F=null,h=18;for(const o of t){const m=Math.hypot(q-i.mapX(o.pos.re),G-i.mapY(o.pos.im));m<h&&(h=m,F=o)}if(!F)return;if(F.items.length===1){s(F.items[0].a);return}const f=F.items.findIndex(o=>o.a===n.M),g=F.items[f>=0?(f+1)%F.items.length:0];s(g.a)},b=w.useMemo(()=>{var F;const $=[],v=[],q={x0:i.padL+3,y0:i.padT+3,x1:i.padL+i.plotW-3,y1:i.padT+i.plotH-3},G={points:[...t.map(h=>({cx:i.mapX(h.pos.re),cy:i.mapY(h.pos.im),r:h.hasSelected?12.5:7.5})),...d.map(h=>({cx:i.mapX(h.pos.re),cy:i.mapY(h.pos.im),r:h.hasSelected?10.5:8}))],rings:[{cx:i.originX,cy:i.originY,r:i.pxPerUnit,tol:3.5}],segments:p?[{x1:i.originX,y1:i.originY,x2:i.mapX(p.term.re),y2:i.mapY(p.term.im)},{x1:i.originX,y1:i.originY,x2:i.mapX(p.chi.re),y2:i.mapY(p.chi.im)}]:[]},N=(h,f,g,o,m=!1)=>{const j=Math.atan2(f.im,f.re),y=[[1.22,0],[1.29,0],[1.36,0],[1.24,.24],[1.24,-.24],[1.31,.38],[1.31,-.38],[1.34,.56],[1.34,-.56]];for(const[C,R]of y){const M=j+R,T=Math.cos(M)>.35?"start":Math.cos(M)<-.35?"end":"middle",E=$e(i.originX+Math.cos(M)*C*i.pxPerUnit,i.originY-Math.sin(M)*C*i.pxPerUnit+(i.fs+4)*.25,g,i.fs,m,T,v,q,G);if(E){$.push({id:h,...E,text:g,color:o,bold:m});return}}if(Math.abs(f.re)>.55){const C=f.re>0?q.x1-2:q.x0+2,R=f.re>0?"end":"start",M=i.mapY(f.im);for(const T of[-28,-38,-46,28,38,46]){const E=$e(C,M+T,g,i.fs,m,R,v,q,G);if(E){$.push({id:h,...E,text:g,color:o,bold:m});return}}}};if(p){const h=((F=t.find(g=>g.hasSelected))==null?void 0:F.items.length)??1,f=h>1?`a=${p.a} (×${h})`:`a=${p.a}`;N("sel-z",p.term,f,"var(--p3-amber)",!0)}for(const h of t)h.hasSelected||h.items.length<=1||N(`z-${h.key}`,h.pos,`×${h.items.length}`,h.hasIncluded?"var(--p3-primary)":"var(--p3-muted)");for(const h of t)h.hasSelected||h.items.length>1||N(`z-${h.key}`,h.pos,`${h.items[0].a}`,h.hasIncluded?"var(--p3-primary)":"var(--p3-muted)");return $},[i,p,t,d]),S=w.useMemo(()=>{if(!p||n.t===0)return null;const $=p.a*n.t%n.q/n.q;if($<=1e-6||$>=1-1e-6)return null;const v=.36*i.pxPerUnit,q=2*Math.PI*p.chiTurns,G=q+2*Math.PI*$;return`M${(i.originX+v*Math.cos(q)).toFixed(2)},${(i.originY-v*Math.sin(q)).toFixed(2)} A${v.toFixed(2)},${v.toFixed(2)} 0 ${$>.5?1:0} 0 ${(i.originX+v*Math.cos(G)).toFixed(2)},${(i.originY-v*Math.sin(G)).toFixed(2)}`},[p,n.t,n.q,i]);return e.jsx("div",{ref:a,className:"p3-svg-wrap",children:e.jsxs(je,{ariaLabel:`法 ${n.q}、j=${n.j}、t=${n.t} の単位円上の χ_j(a) と χ_j(a)e(at/q) の比較図`,geom:i,xTicks:[-1,0,1],yTicks:[-1,0,1],onSvgClick:_,children:[e.jsx("circle",{cx:i.originX,cy:i.originY,r:i.pxPerUnit,fill:"none",stroke:"var(--p3-axis)",strokeWidth:1.15,strokeDasharray:"4 3",pointerEvents:"none"}),p?e.jsxs("g",{pointerEvents:"none",children:[e.jsx("line",{x1:i.originX,y1:i.originY,x2:i.mapX(p.chi.re),y2:i.mapY(p.chi.im),stroke:"var(--p3-secondary)",strokeWidth:1.35,strokeDasharray:"3 3",opacity:.78}),S?e.jsx("path",{d:S,fill:"none",stroke:"var(--p3-amber)",strokeWidth:1.55,opacity:.85}):null,e.jsx("line",{x1:i.originX,y1:i.originY,x2:i.mapX(p.term.re),y2:i.mapY(p.term.im),stroke:"var(--p3-amber)",strokeWidth:2.2})]}):null,x.map($=>e.jsx("circle",{cx:i.mapX($.pos.re),cy:i.mapY($.pos.im),r:$.hasSelected?7.2:$.items.length>1?6.2:5.4,fill:"none",stroke:"var(--p3-secondary)",strokeWidth:$.hasSelected?2.4:1.65,pointerEvents:"none"},`cr-${$.key}`)),k.map($=>{const v=i.mapX($.pos.re),q=i.mapY($.pos.im),G=$.hasSelected?"var(--p3-amber)":$.hasIncluded?"var(--p3-primary)":"var(--p3-muted)",N=$.items.length>1?`a=${$.items.map(F=>F.a).join(",")}（×${$.items.length}・クリックで巡回選択）`:`a=${$.items[0].a}（クリックで M=${$.items[0].a}）`;return e.jsxs("g",{className:"gs-svg-hit",children:[e.jsx("title",{children:N}),$.hasSelected?e.jsx("circle",{cx:v,cy:q,r:8.6,fill:"none",stroke:"var(--p3-amber)",strokeWidth:1.5,opacity:.75}):null,e.jsx("circle",{cx:v,cy:q,r:$.hasSelected?4.8:$.hasIncluded?3.8:3.2,fill:G,stroke:"var(--bg-main)",strokeWidth:1.3,opacity:$.hasSelected||$.hasIncluded?1:.65})]},`td-${$.key}`)}),b.map($=>e.jsx("text",{x:$.x,y:$.y,textAnchor:$.anchor,fontSize:i.fs,fontWeight:$.bold?700:600,fill:$.color,className:"gs-svg-label",pointerEvents:"none",children:$.text},$.id))]})})}function Ae({data:n}){var F;const s=w.useRef(null),a=qe(s,420)<330,{geom:r,xTicks:i,yTicks:l}=w.useMemo(()=>{const h=a?38:44,f=(a?310:450)-h-(a?14:18),g=(a?264:284)-58;let o,m;if(n.isPrincipal&&n.t===0)o=Math.min(f/(n.q+1.5),g/4.2),m=h+1.1*o;else{let y=1.35;n.sqrtCircleApplies&&(y=Math.max(y,n.sqrtQ)),n.t!==0&&(y=Math.max(y,n.g1Abs));for(const C of n.partialSums)y=Math.max(y,Math.abs(C.re),Math.abs(C.im));o=Math.min(f,g)/(2*y*1.24),m=h+f/2}const j=_e(a,o,m);return{geom:j,xTicks:xe((j.padL-m)/o,(j.padL+f-m)/o,a?5:7),yTicks:xe((j.originY-(j.padT+g))/o,(j.originY-j.padT)/o,a?4:5)}},[a,n.isPrincipal,n.t,n.q,n.sqrtCircleApplies,n.sqrtQ,n.g1Abs,n.partialSums]),u=h=>h.map((f,g)=>`${g===0?"M":"L"}${r.mapX(f.re).toFixed(2)},${r.mapY(f.im).toFixed(2)}`).join(" "),d=n.M>=1?u(n.partialSums.slice(0,n.M+1)):"",t=n.M<n.q-1?u(n.partialSums.slice(n.M)):"",p=w.useMemo(()=>{if(n.M<1)return null;const h=r.mapX(n.partialSums[n.M-1].re),f=r.mapY(n.partialSums[n.M-1].im),g=r.mapX(n.partialSums[n.M].re),o=r.mapY(n.partialSums[n.M].im),m=Math.hypot(g-h,o-f);if(m<10)return{x1:h,y1:f,x2:g,y2:o,head:null};const j=(g-h)/m,y=(o-f)/m,C=g-j*5.2,R=o-y*5.2,M=C-j*7.5,T=R-y*7.5;return{x1:h,y1:f,x2:g,y2:o,head:`${C.toFixed(2)},${R.toFixed(2)} ${(M-y*3.8).toFixed(2)},${(T+j*3.8).toFixed(2)} ${(M+y*3.8).toFixed(2)},${(T-j*3.8).toFixed(2)}`}},[n.partialSums,n.M,r]),x=!n.isPrincipal&&n.t>=2,k=x&&((F=n.tCheck)==null?void 0:F.chiTExactTex)==="1",_=x&&L(W(n.g1,n.currentPartial))<=1e-4,b=n.M===n.q-1,S=U(n.M),$=U(n.t),v=w.useMemo(()=>{const h=[],f=[],g={x0:r.padL+4,y0:r.padT+4,x1:r.padL+r.plotW-4,y1:r.padT+r.plotH-4},o=[{cx:r.originX,cy:r.originY,r:7},...n.partialSums.slice(1,n.M).map(M=>({cx:r.mapX(M.re),cy:r.mapY(M.im),r:6})),{cx:r.mapX(n.currentPartial.re),cy:r.mapY(n.currentPartial.im),r:b?13:10}];b||o.push({cx:r.mapX(n.fullSum.re),cy:r.mapY(n.fullSum.im),r:10}),x&&o.push({cx:r.mapX(n.g1.re),cy:r.mapY(n.g1.im),r:k||_?13:9});const m=[];for(let M=0;M<n.partialSums.length-1;M+=1){const T=n.partialSums[M],E=n.partialSums[M+1];m.push({x1:r.mapX(T.re),y1:r.mapY(T.im),x2:r.mapX(E.re),y2:r.mapY(E.im)})}x&&m.push({x1:r.originX,y1:r.originY,x2:r.mapX(n.g1.re),y2:r.mapY(n.g1.im)});const j={points:o,rings:n.sqrtCircleApplies?[{cx:r.originX,cy:r.originY,r:n.sqrtQ*r.pxPerUnit,tol:3.5}]:[],segments:m},y=(M,T,E,K,ee=!1)=>{const D=r.mapX(T.re),z=r.mapY(T.im),Z=r.fs+4,P=T.re>=0?1:-1,I=T.im>=0?-1:1,ce=[[P,I,P>0?"start":"end"],[P,-I,P>0?"start":"end"],[0,1,"middle"],[0,-1,"middle"],[-P,I,P>0?"end":"start"],[-P,-I,P>0?"end":"start"],[P,0,P>0?"start":"end"],[-P,0,P>0?"end":"start"]];for(const te of E)for(const B of[14,20,26])for(const[Q,he,ve]of ce){const Ge=Q===0?D:D+Q*B,ye=he===0?z+Z*.25:he>0?z+B+Z*.78:z-B-Z*.28,oe=$e(Ge,ye,te,r.fs,ee,ve,f,g,j);if(oe){h.push({id:M,...oe,text:te,color:K,bold:ee});return}}},C=L(W(n.fullSum,n.currentPartial))<=1e-4,R=n.M===0?C?[`S₀=G${$}=0`,"S₀=0"]:["S₀=0"]:b?k?[`S${S}=G${$}=G₁`,`S${S}=G${$}`]:[`S${S}=G${$}`]:[`S${S}`];if(y("sm",n.currentPartial,R,n.M===0?"var(--p3-muted)":"var(--p3-amber)",!0),!b&&!C&&y("gt",n.fullSum,k?[`G${$}=G₁`,`G${$}`]:[`G${$}`],"var(--p3-rose)",!0),x&&!k&&!_&&y("g1",n.g1,["G₁"],"var(--p3-violet)"),n.sqrtCircleApplies){const M=n.sqrtQ*r.pxPerUnit,T=r.fs-.3,E=T+4,K=`|z|=√${n.q}`,ee=[Math.PI/4,3*Math.PI/4,-Math.PI/4,-3*Math.PI/4,.35,Math.PI-.35,-.35,-Math.PI+.35];let D=!1;for(const z of[10,16]){if(D)break;for(const Z of ee){const P=Math.cos(Z),I=-Math.sin(Z),ce=P>.3?"start":P<-.3?"end":"middle",te=r.originX+P*(M+z),B=r.originY+I*(M+z)+(I>0?E*.72:I<0?-E*.22:E*.25),Q=$e(te,B,K,T,!0,ce,f,g,j);if(Q){h.push({id:"sqrt-r",...Q,text:K,color:"var(--p3-secondary)",bold:!0}),D=!0;break}}}}return h},[r,n.M,n.q,n.partialSums,n.currentPartial,n.fullSum,n.g1,n.sqrtCircleApplies,n.sqrtQ,b,x,k,_,S,$]),q=r.mapX(n.g1.re),G=r.mapY(n.g1.im),N=b||_?10.6:8.6;return e.jsx("div",{ref:s,className:"p3-svg-wrap",children:e.jsxs(je,{ariaLabel:`法 ${n.q}、j=${n.j}、t=${n.t} の部分和折れ線 S_0 から S_${n.M} および全和 G_${n.t} の複素平面図`,geom:r,xTicks:i,yTicks:l,children:[n.sqrtCircleApplies?e.jsx("circle",{cx:r.originX,cy:r.originY,r:n.sqrtQ*r.pxPerUnit,fill:"none",stroke:"var(--p3-secondary)",strokeWidth:1.45,strokeDasharray:"5 3",opacity:.9}):null,x?e.jsxs(e.Fragment,{children:[e.jsx("line",{x1:r.originX,y1:r.originY,x2:q,y2:G,stroke:"var(--p3-violet)",strokeWidth:1.15,strokeDasharray:"2.5 3",opacity:.75}),!k&&!_?e.jsx("polygon",{points:`${q},${G-4.8} ${q+4.8},${G} ${q},${G+4.8} ${q-4.8},${G}`,fill:"var(--p3-violet)",stroke:"var(--bg-main)",strokeWidth:1.2}):null]}):null,t?e.jsx("path",{d:t,fill:"none",stroke:"var(--p3-muted)",strokeWidth:1.45,strokeDasharray:"4 3",opacity:.58}):null,d?e.jsx("path",{d,fill:"none",stroke:"var(--p3-primary)",strokeWidth:2.2,strokeLinejoin:"round",strokeLinecap:"round"}):null,n.partialSums.slice(1,n.M).map((h,f)=>e.jsx("circle",{cx:r.mapX(h.re),cy:r.mapY(h.im),r:2.6,fill:"var(--p3-primary)",stroke:"var(--bg-main)",strokeWidth:1},`v-${f+1}`)),p?e.jsxs(e.Fragment,{children:[e.jsx("line",{x1:p.x1,y1:p.y1,x2:p.x2,y2:p.y2,stroke:"var(--p3-amber)",strokeWidth:2.7,strokeLinecap:"round"}),p.head?e.jsx("polygon",{points:p.head,fill:"var(--p3-amber)"}):null]}):null,e.jsx("circle",{cx:r.originX,cy:r.originY,r:3.4,fill:"var(--bg-main)",stroke:"var(--p3-axis)",strokeWidth:1.6}),b?null:e.jsx("circle",{cx:r.mapX(n.fullSum.re),cy:r.mapY(n.fullSum.im),r:5.2,fill:"var(--bg-main)",stroke:"var(--p3-rose)",strokeWidth:2}),b?e.jsx("circle",{cx:r.mapX(n.currentPartial.re),cy:r.mapY(n.currentPartial.im),r:7.8,fill:"none",stroke:"var(--p3-rose)",strokeWidth:1.7}):null,e.jsx("circle",{cx:r.mapX(n.currentPartial.re),cy:r.mapY(n.currentPartial.im),r:5,fill:n.M===0?"var(--p3-muted)":"var(--p3-amber)",stroke:"var(--bg-main)",strokeWidth:1.5}),x&&(k||_)?e.jsx("polygon",{points:`${q},${G-N} ${q+N},${G} ${q},${G+N} ${q-N},${G}`,fill:"none",stroke:"var(--p3-violet)",strokeWidth:1.85,pointerEvents:"none"}):null,v.map(h=>e.jsx("text",{x:h.x,y:h.y,textAnchor:h.anchor,fontSize:r.fs,fontWeight:h.bold?700:600,fill:h.color,className:"gs-svg-label",pointerEvents:"none",children:h.text},h.id))]})})}function Le(){var g,o;const[n,s]=w.useState(V),[a,r]=w.useState(ie),[i,l]=w.useState(re),[u,d]=w.useState(V-1),t=w.useMemo(()=>Ce(n,a,i,u),[n,a,i,u]),p=(t.q-1)/2,x=t.M===t.q-1,k=U(t.M),_=U(t.t),S=t.selectedRow!==null&&se(t.j*t.selectedRow.k,t.q-1)!==null?"=":"≈",$=!t.isPrincipal&&t.t>=2&&((g=t.tCheck)==null?void 0:g.chiTExactTex)==="1",v=w.useMemo(()=>{if(!t.selectedRow)return 0;const m=t.q-1,j=m*t.q,y=R=>((t.j*R.k*t.q+R.a*t.t*m)%j+j)%j,C=y(t.selectedRow);return t.rows.filter(R=>y(R)===C).length},[t.selectedRow,t.rows,t.j,t.q,t.t]),q=m=>{s(m),r(j=>Y(j,0,m-2,ie)),l(j=>Y(j,0,m-1,re)),d(j=>j===t.q-1?m-1:Y(j,0,m-1,m-1))},G=()=>{s(V),r(ie),l(re),d(V-1)},N=t.isPrincipal?{cls:"is-amber",text:t.t===0?`主指標（非原始）・t=0 → G₀=${t.q-1}`:"主指標（非原始）・t≠0 → Gₜ=−1"}:t.t===0?{cls:"is-info",text:"非主指標（原始）・t=0 → G₀=0"}:{cls:"is-ok",text:`原始・t≠0 → |G${_}|=|G₁|=√${t.q}`},F=t.isPrincipal?"主指標・非原始":t.isQuadratic?"二次指標・原始（実）":`非主・原始（位数 ${t.charOrder}）`,h=[{id:"chi",kind:"ring",color:"secondary",label:e.jsx(c,{tex:"\\chi_j(a)"})},{id:"in",kind:"dot",color:"primary",label:e.jsxs(e.Fragment,{children:[e.jsx(c,{tex:"\\chi_j(a)e(at/q)"}),"（",e.jsx(c,{tex:"a\\le M"}),"）"]})},{id:"out",kind:"dot",color:"muted",label:e.jsxs(e.Fragment,{children:["未加算（",e.jsx(c,{tex:"a>M"}),"）"]})},{id:"sel",kind:"dot",color:"amber",label:t.M===0?"未選択（M=0）":e.jsxs(e.Fragment,{children:["選択項 ",e.jsx(c,{tex:`a=${t.M}`})]})}],f=[{id:"path",kind:"line",color:"primary",label:e.jsxs(e.Fragment,{children:["部分和 ",e.jsx(c,{tex:`S_0\\to S_{${t.M}}`})]})},{id:"step",kind:"line",color:"amber",label:t.M===0?e.jsxs(e.Fragment,{children:["空和 ",e.jsx(c,{tex:"S_0=0"})]}):e.jsxs(e.Fragment,{children:["最終項 ",e.jsx(c,{tex:`z_{${t.M}}`})]})},{id:"full",kind:"ring",color:"rose",label:e.jsxs(e.Fragment,{children:["全和 ",e.jsx(c,{tex:`G_{${t.t}}`})]})},...t.sqrtCircleApplies?[{id:"sqrt",kind:"dashed",color:"secondary",label:e.jsxs(e.Fragment,{children:["半径 ",e.jsx(c,{tex:`\\sqrt{${t.q}}`})," 円"]})}]:[],...!t.isPrincipal&&t.t>=2?[{id:"g1",kind:"dot",color:"violet",label:$?e.jsxs(e.Fragment,{children:["基準 ",e.jsx(c,{tex:"G_1"}),"（",e.jsx(c,{tex:`\\chi_{${t.j}}(${t.t})=1`})," のため ",e.jsx(c,{tex:`G_{${t.t}}`})," と共通点）"]}):e.jsxs(e.Fragment,{children:["基準 ",e.jsx(c,{tex:"G_1"})]})}]:[]];return e.jsxs(ke,{ariaLabel:"図48.1 ガウス和を複素平面で足す",title:e.jsxs(e.Fragment,{children:["図 48.1　ガウス和を複素平面で足す（奇素数法 ",e.jsx(c,{tex:`q=${t.q}`}),"）"]}),subtitle:e.jsxs(e.Fragment,{children:["最小の正の原始根 ",e.jsx(c,{tex:`g=${t.g}`})," から ",e.jsx(c,{tex:"\\chi_j(g^k)=e(jk/(q-1))"}),"（",e.jsx(c,{tex:"\\chi_j(0)=0"}),"）を作り、単位円上の各項と部分和"," ",e.jsx(c,{tex:"S_M=\\sum_{a=1}^{M}\\chi_j(a)e(at/q)"}),"、全和 ",e.jsx(c,{tex:"G_t=S_{q-1}"})," を連動表示します。"]}),toolbar:e.jsx("div",{className:"p3-toolbar",children:e.jsxs("div",{className:"p3-toolbar-top",children:[e.jsxs("span",{className:"p3-toolbar-label",children:["現在：",e.jsx(c,{tex:`q=${t.q}`}),"（",e.jsx(c,{tex:`g=${t.g}`}),"）・",e.jsx(c,{tex:`j=${t.j}`}),"・",e.jsx(c,{tex:`t=${t.t}`}),"・",e.jsx(c,{tex:`M=${t.M}`}),"/",t.q-1]}),e.jsxs("div",{className:"p3-toolbar-actions",children:[e.jsx("span",{className:`p3-status-pill ${N.cls}`,children:N.text}),e.jsx("span",{className:`p3-status-pill ${x?"is-ok":"is-amber"}`,children:t.M===0?"M=0（未選択・空和）":x?`全和到達 (M=${t.q-1})`:`途中部分和 (M<${t.q-1})`})]})]})}),disclaimer:e.jsxs(e.Fragment,{children:["注意：本図は表示範囲の奇素数法 ",e.jsx(c,{tex:"q\\in\\{3,5,7,11,13,17\\}"})," に対する倍精度近似の観察であり、すべての法や指標に対する一般の証明の代わりにはなりません。厳密な証明は本文の定理 48.1 を参照してください。"]}),children:[e.jsxs(de,{placement:"top",ratio:"1:1",children:[e.jsxs(pe,{heading:e.jsxs(e.Fragment,{children:["単位円上の ",e.jsx(c,{tex:"\\chi_j(a)"})," と ",e.jsx(c,{tex:"\\chi_j(a)e(at/q)"})]}),note:t.M===0?"M=0：項未選択":`選択 a=${t.M}（${t.g}${O(((o=t.selectedRow)==null?void 0:o.k)??0)} ≡ ${t.M} (mod ${t.q})）`,legend:h,children:[e.jsx(Xe,{data:t,onSelectM:d}),e.jsx("div",{className:"gs-inspect-bar","aria-live":"polite",children:t.selectedRow?e.jsxs(e.Fragment,{children:[e.jsxs("span",{className:"p3-mono",children:["a=",t.selectedRow.a," ≡ ",t.g,O(t.selectedRow.k)," (mod ",t.q,"): χ ",S," ",t.selectedRow.chiShortPlain,v>1?`（×${v}）`:""]}),e.jsxs("span",{className:"gs-inspect-detail is-amber",children:["z",U(t.selectedRow.a)," ≈ ",X(t.selectedRow.term,4,!1)]})]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"p3-mono",children:"M = 0（項未選択）"}),e.jsx("span",{className:"gs-inspect-detail",children:"M を増やすか表の a を押すと選択項を強調"})]})}),e.jsx("p",{className:"gs-legend-note",children:"同位置の複数項は ×個数 表示（クリックで巡回選択）。密集時は選択項を優先し、全項は下の表で確認できます。"})]}),e.jsxs(pe,{heading:e.jsxs(e.Fragment,{children:["部分和折れ線 ",e.jsx(c,{tex:"S_M"})," と全和 ",e.jsx(c,{tex:`G_{${t.t}}`})]}),note:t.sqrtCircleApplies?`同縮尺・半径 √${t.q} ≈ ${A(t.sqrtQ,4,!1)}`:"同縮尺・√q 円は適用外",legend:f,children:[e.jsx(Ae,{data:t}),e.jsxs("div",{className:"gs-inspect-bar","aria-live":"polite",children:[e.jsx("span",{className:"p3-mono",children:t.M===0?"S₀ = 0":`S${k} ≈ ${X(t.currentPartial,4,!1)}`}),e.jsx("span",{className:`gs-inspect-detail ${x?"is-secondary":"is-rose"}`,children:x?`|G${_}| ≈ ${A(t.fullSumAbs,5,!1)}${$?`（G${_}=G₁）`:""}`:t.M===0?"|S₀| = 0（空和）":`|S${k}| ≈ ${A(t.currentPartialAbs,4,!1)}・途中（${t.M}項）`})]})]})]}),e.jsxs(de,{placement:"bottom",ratio:"1:1",children:[e.jsxs("div",{className:"p3-card",children:[e.jsxs("h5",{className:"p3-card-title",children:["操作と各項一覧（",e.jsx(c,{tex:"q,j,t,M"}),"）"]}),e.jsxs("div",{className:"p3-control-block",children:[e.jsxs("div",{className:"p3-control-label",children:[e.jsxs("span",{children:["奇素数法 ",e.jsx(c,{tex:"q"})]}),e.jsxs("span",{className:"p3-mono",children:["最小原始根 g = ",t.g,"（φ(",t.q,") = ",t.q-1,"）"]})]}),e.jsx("div",{className:"p3-btn-row",role:"group","aria-label":"奇素数法 q の選択",children:be.map(m=>e.jsxs("button",{type:"button",className:`p3-chip-btn is-sm${t.q===m?" is-active":""}`,"aria-pressed":t.q===m,onClick:()=>q(m),children:["q = ",m]},m))})]}),e.jsx(ae,{label:e.jsxs(e.Fragment,{children:["指標番号 ",e.jsx(c,{tex:`j\\in\\{0,\\dots,${t.q-2}\\}`})]}),valueText:`j = ${t.j}（${F}）`,min:0,max:t.q-2,value:t.j,decLabel:"j を 1 減らす",incLabel:"j を 1 増やす",groupLabel:"指標 j の切替",onChange:r,extraButtons:e.jsxs(e.Fragment,{children:[e.jsx("button",{type:"button",className:`p3-chip-btn is-sm${t.isPrincipal?" is-active":""}`,"aria-pressed":t.isPrincipal,onClick:()=>r(0),children:"主指標 (j=0)"}),e.jsxs("button",{type:"button",className:`p3-chip-btn is-sm${t.isQuadratic?" is-active":""}`,"aria-pressed":t.isQuadratic,onClick:()=>r(p),children:["二次指標 (j=",p,")"]}),e.jsx("button",{type:"button",className:"p3-chip-btn is-sm is-reset",onClick:G,children:"既定"})]})}),e.jsx(ae,{label:e.jsxs(e.Fragment,{children:["周波数 ",e.jsx(c,{tex:`t\\in\\{0,\\dots,${t.q-1}\\}`})]}),valueText:`t = ${t.t}${t.tCheck?`（${t.g}${O(t.tCheck.kt)} ≡ ${t.t} (mod ${t.q})）`:"（零周波数）"}`,min:0,max:t.q-1,value:t.t,decLabel:"t を 1 減らす",incLabel:"t を 1 増やす",groupLabel:"周波数 t の切替",onChange:l,extraButtons:e.jsxs(e.Fragment,{children:[e.jsx("button",{type:"button",className:`p3-chip-btn is-sm${t.t===0?" is-active":""}`,"aria-pressed":t.t===0,onClick:()=>l(0),children:"t = 0"}),e.jsx("button",{type:"button",className:`p3-chip-btn is-sm${t.t===1?" is-active":""}`,"aria-pressed":t.t===1,onClick:()=>l(1),children:"t = 1"}),e.jsxs("button",{type:"button",className:`p3-chip-btn is-sm${t.t===t.g?" is-active":""}`,"aria-pressed":t.t===t.g,onClick:()=>l(t.g),children:["t = g (",t.g,")"]})]})}),e.jsx(ae,{label:e.jsxs(e.Fragment,{children:["部分和の終端 ",e.jsx(c,{tex:`M\\in\\{0,\\dots,${t.q-1}\\}`})]}),valueText:`M = ${t.M}${t.M===0?"（未選択・空和）":x?"（全和）":"（部分和）"}`,min:0,max:t.q-1,value:t.M,decLabel:"M を 1 減らす",incLabel:"M を 1 増やす",groupLabel:"部分和終端 M の切替",onChange:d,extraButtons:e.jsxs(e.Fragment,{children:[e.jsx("button",{type:"button",className:`p3-chip-btn is-sm${t.M===0?" is-active":""}`,"aria-pressed":t.M===0,onClick:()=>d(0),children:"M = 0 (空和)"}),e.jsxs("button",{type:"button",className:`p3-chip-btn is-sm${x?" is-active":""}`,"aria-pressed":x,onClick:()=>d(t.q-1),children:["M = ",t.q-1," (全和)"]})]})}),e.jsxs("div",{className:"p3-subhead",children:[e.jsx("span",{children:"各項の追跡（行の a 押下で M を移動）"}),e.jsxs("span",{className:"p3-kind-tag is-approx",children:["a = 1..",t.q-1]})]}),e.jsx("div",{className:"gs-table-wrap",role:"region","aria-label":`法 ${t.q}、j=${t.j}、t=${t.t} における各項と部分和の一覧表`,children:e.jsxs("table",{className:"gs-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{scope:"col",children:"a"}),e.jsxs("th",{scope:"col",children:[t.g,"ᵏ (mod ",t.q,")"]}),e.jsx("th",{scope:"col",children:"χⱼ(a)"}),e.jsx("th",{scope:"col",children:"χⱼ(a)e(at/q)"}),e.jsx("th",{scope:"col",children:"Sₐ"})]})}),e.jsx("tbody",{children:t.rows.map(m=>e.jsxs("tr",{className:m.a===t.M?"is-active":m.a>t.M?"is-after":void 0,children:[e.jsx("td",{children:e.jsx("button",{type:"button",className:"gs-row-btn",onClick:()=>d(m.a),"aria-label":`部分和終端 M を ${m.a} に設定`,children:m.a})}),e.jsxs("td",{children:[t.g,O(m.k)]}),e.jsx("td",{className:"gs-cell-secondary",children:m.chiShortPlain}),e.jsx("td",{className:"gs-cell-primary",children:X(m.term,4,!1)}),e.jsx("td",{children:X(m.partialAfter,4,!1)})]},m.a))})]})})]}),e.jsxs("div",{className:"p3-card",children:[e.jsxs("div",{className:"p3-subhead",children:[e.jsx("span",{children:"数値読取・定理 48.1 の照合"}),e.jsx("span",{className:"p3-kind-tag is-approx",children:"倍精度近似"})]}),e.jsxs("dl",{className:"p3-readout-list",children:[e.jsxs("div",{className:"p3-readout-row",children:[e.jsx("dt",{className:"p3-readout-key",children:"条件区分（原始性・周波数）"}),e.jsxs("dd",{className:"gs-math-flow",children:[e.jsx(c,{tex:`q=${t.q},`}),e.jsx(c,{tex:`g=${t.g},`}),e.jsx(c,{tex:`j=${t.j},`}),e.jsx(c,{tex:`t=${t.t},`}),e.jsx(c,{tex:"\\chi_j(0)=0"})]}),e.jsx("dd",{className:"p3-readout-sub",children:t.isPrincipal?t.t===0?`主指標 χ₀ は非原始・t=0 のため全和 G₀ = q−1 = ${t.q-1}（|G₁|=√q は対象外）。`:`主指標 χ₀ は非原始・t≠0 のため全和 G${_} = −1（|G${_}|=1 ≠ √${t.q}、原始条件外）。`:t.t===0?"非主指標 χⱼ は原始ですが t=0 のため直交性で全和 G₀ = 0（|Gₜ|=√q は t≠0 の主張）。":`非主指標 χⱼ は原始かつ t≠0 のため定理 48.1 より全和で |G${_}| = |G₁| = √${t.q}。`})]}),e.jsxs("div",{className:"p3-readout-row",children:[e.jsxs("dt",{className:"p3-readout-key",children:["現在の部分和 ",e.jsx(c,{tex:`S_{${t.M}}`}),"（",t.M===0?"空和・未選択":x?"全和と一致":"途中経過","）"]}),t.M===0?e.jsxs("dd",{className:"gs-math-flow",children:[e.jsx(c,{tex:"S_0=0,"}),e.jsx(c,{tex:"|S_0|=0"})]}):e.jsxs(e.Fragment,{children:[e.jsxs("dd",{className:"gs-math-flow is-amber",children:[e.jsx(c,{tex:`S_{${t.M}}`}),e.jsx(c,{tex:`\\approx ${X(t.currentPartial,6,!0)}`})]}),e.jsxs("dd",{className:"gs-math-flow",children:[e.jsx(c,{tex:`|S_{${t.M}}|`}),e.jsx(c,{tex:`\\approx ${A(t.currentPartialAbs,6,!0)}`}),x?null:e.jsxs(e.Fragment,{children:[e.jsx(c,{tex:`,\\; |S_{${t.M}}-G_{${t.t}}|`}),e.jsx(c,{tex:`\\approx ${A(t.partialToFullDiff,6,!0)}`})]})]})]}),e.jsx("dd",{className:"p3-readout-sub",children:t.selectedRow?`選択項 a=${t.selectedRow.a} ≡ ${t.g}${O(t.selectedRow.k)} (mod ${t.q})（指数 k=${t.selectedRow.k}）: χⱼ(${t.selectedRow.a}) ${S} ${t.selectedRow.chiShortPlain}、z${U(t.selectedRow.a)} ≈ ${X(t.selectedRow.term,4,!1)}。`:"M=0（空和）のため各項は未選択。全和 Gₜ は a=1..q−1 すべての和です。"})]}),e.jsxs("div",{className:"p3-readout-row is-highlight",children:[e.jsxs("dt",{className:"p3-readout-key",children:["全和 ",e.jsx(c,{tex:`G_{${t.t}}=S_{${t.q-1}}`})," と絶対値の照合"]}),e.jsxs("dd",{className:"gs-math-flow is-rose",children:[e.jsx(c,{tex:`G_{${t.t}}`}),e.jsx(c,{tex:`\\approx ${X(t.fullSum,6,!0)}`})]}),e.jsxs("dd",{className:"gs-math-flow",children:[e.jsx(c,{tex:`|G_{${t.t}}|`}),e.jsx(c,{tex:`\\approx ${A(t.fullSumAbs,6,!0)}`})]}),t.sqrtCircleApplies?e.jsxs(e.Fragment,{children:[e.jsxs("dd",{className:"gs-math-flow is-secondary",children:[e.jsx(c,{tex:"|G_1|"}),e.jsx(c,{tex:`=|G_{${t.t}}|`}),e.jsx(c,{tex:`=\\sqrt{${t.q}}`}),e.jsx(c,{tex:`\\approx ${A(t.sqrtQ,6,!0)}`})]}),e.jsxs("dd",{className:"gs-math-flow",children:[e.jsx(c,{tex:`\\bigl||G_{${t.t}}|-\\sqrt{${t.q}}\\bigr|`}),e.jsx(c,{tex:`\\approx ${J(t.absSqrtDiff,2)}`})]})]}):e.jsx("dd",{className:"gs-math-flow is-secondary",children:t.isPrincipal?t.t===0?e.jsxs(e.Fragment,{children:[e.jsx("span",{children:"理論"}),e.jsx(c,{tex:"G_0"}),e.jsx(c,{tex:`=q-1=${t.q-1},`}),e.jsx(c,{tex:"|G_0-(q-1)|"}),e.jsx(c,{tex:`\\approx ${J(L(W(t.fullSum,{re:t.q-1,im:0})),2)}`})]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{children:"理論"}),e.jsx(c,{tex:`G_{${t.t}}=-1,`}),e.jsx(c,{tex:`|G_{${t.t}}+1|`}),e.jsx(c,{tex:`\\approx ${J(L(W(t.fullSum,{re:-1,im:0})),2)}`})]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{children:"理論"}),e.jsx(c,{tex:"G_0=0,"}),e.jsx(c,{tex:"|G_0|"}),e.jsx(c,{tex:`\\approx ${J(t.fullSumAbs,2)}`})]})}),e.jsxs("dd",{className:"p3-readout-sub",children:[x?"M=q−1 のため部分和終点と全和が一致（理論値は =、倍精度の丸め値は ≈ で表記）。":t.M===0?"M=0（空和）で M<q−1 なので、まだ全項を足していません。値が全和と一致する場合もあります。定理48.1は全和の性質です。":"M<q−1 なので、まだ全項を足していません。値が全和と一致する場合もあります。定理48.1は全和の性質です。",t.sqrtCircleApplies?" |Gₜ|−√q などの残差は数学上厳密に 0 であり、約 10⁻¹⁵ などは計算機の丸め誤差です。":" 理論値との残差は数学上厳密に 0 であり、約 10⁻¹⁵ などは計算機の丸め誤差です。"]})]}),e.jsxs("div",{className:"p3-readout-row",children:[e.jsxs("dt",{className:"p3-readout-key",children:["共役変換 ",e.jsx(c,{tex:"G_t=\\overline{\\chi_j(t)}\\,G_1"}),"（",e.jsx(c,{tex:"t\\neq 0"}),"）と符号照合"]}),t.tCheck?e.jsxs(e.Fragment,{children:[e.jsxs("dd",{className:"gs-math-flow",children:[e.jsx(c,{tex:`\\chi_{${t.j}}(${t.t})`}),e.jsx(c,{tex:t.tCheck.chiTExactTex?`=${t.tCheck.chiTExactTex},`:`\\approx ${X(t.tCheck.chiT,6,!0)},`}),e.jsx(c,{tex:`\\overline{\\chi_{${t.j}}(${t.t})}`}),e.jsx(c,{tex:t.tCheck.conjChiTExactTex?`=${t.tCheck.conjChiTExactTex}`:`\\approx ${X(t.tCheck.conjChiT,6,!0)}`})]}),e.jsxs("dd",{className:"gs-math-flow",children:[e.jsx(c,{tex:"G_1"}),e.jsx(c,{tex:`\\approx ${X(t.g1,6,!0)}`})]}),e.jsxs("dd",{className:"gs-math-flow is-primary",children:[e.jsx(c,{tex:`\\overline{\\chi_{${t.j}}(${t.t})}\\,G_1`}),e.jsx(c,{tex:`\\approx ${X(t.tCheck.predictedGt,6,!0)}`})]}),e.jsxs("dd",{className:"gs-math-flow",children:[e.jsx(c,{tex:`|G_{${t.t}}-\\overline{\\chi_{${t.j}}(${t.t})}G_1|`}),e.jsx(c,{tex:`\\approx ${J(t.tCheck.conjResidual,2)}`})]}),e.jsxs("dd",{className:"gs-math-flow is-amber",children:[e.jsx(c,{tex:t.tCheck.chiTIsReal?`|G_{${t.t}}-(-\\chi_{${t.j}}(${t.t}))G_1|`:`|G_{${t.t}}-\\chi_{${t.j}}(${t.t})G_1|`}),e.jsx(c,{tex:`\\approx ${A(t.tCheck.altResidual,6,!0)}`})]}),e.jsxs("dd",{className:"p3-readout-sub",children:[t.tCheck.chiTIsReal?`χⱼ(${t.t}) は実数値（${t.tCheck.chiT.re>0?"+1":"−1"}）のため非共役 χⱼ(${t.t})G₁ も共役 χ̄ⱼ(${t.t})G₁ と同じ。別比較として反対符号 (−χⱼ(${t.t}))G₁ とは差 ${A(t.tCheck.altResidual,4,!1)}。`:`虚部の符号が反転した共役 χ̄ⱼ(${t.t}) が一致（誤った非共役 χⱼ(${t.t})G₁ とは差 ${A(t.tCheck.altResidual,4,!1)}）。`," Gₜ−χ̄ⱼ(t)G₁ の残差は数学上厳密に 0 であり、約 10⁻¹⁵ などは計算機の丸め誤差です。"]})]}):e.jsx("dd",{className:"p3-readout-sub",children:"非主指標では G₀=0=χ̄ⱼ(0)G₁ も成立（直交性）。主指標では G₀=q−1 となり、この等式は成立しない。"})]})]})]})]})]})}const ze=`# 第<!--chnum:gauss-sums-functional-eq-->48<!--/chnum-->章 ガウス和と平方剰余の相互法則——二次指標$\\chi_{-d}$の構成

第VIII部の後半（<!--ch:dirichlet-characters..primes-in-progressions-->[第44章](./ch44-dirichlet-characters-and-l-functions.md)〜[第47章](./ch47-nonvanishing-l1-and-dirichlet-theorem.md)<!--/ch-->）では、ディリクレ$L$関数$L(s, \\chi)$を$\\operatorname{Re}(s) > 0$（主指標では単純極$s = 1$を除く）へ解析接続して境界$\\operatorname{Re}(s) = 1$上の非消滅を示し、ディリクレの算術級数定理とディリクレ密度を確立した。しかし実軸$s \\to 1+$の解析だけでは、臨界帯$0 < \\operatorname{Re}(s) < 1$内の零点がどこに位置するかを縛ることができない。第VIII部の前半（<!--ch:landau-positivity..smoothed-reduction-->[第42章](./ch42-landau-positivity-and-oscillation.md)〜[第43章](./ch43-landau-theorem-and-smoothed-reduction.md)<!--/ch-->）で見た通り、素数冪和の残差の片側上界から作る非負な差のメリン変換は、ランダウの正値性定理により有限な収束軸をもてばその上の実点が特異点となるため、実軸での正則性と組み合わせて右半平面の零点を排除できた。そこで本第IX部（<!--ch:gauss-sums-functional-eq..quadratic-twist-reduction-->[第48章](./ch48-gauss-sums-and-functional-equation.md)〜[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->）では、関数等式によって臨界線$\\operatorname{Re}(s) = \\frac{1}{2}$を挟む対称性を築き、ディリクレ$L$関数の一般化リーマン予想（GRH）を実数値残差の片側評価へと移し替える。

<!--ch:riemann-1859-->[第28章](./ch28-reading-riemann-1859.md)<!--/ch-->で見たリーマンの第2証明では、<!--ch:poisson-theta-->[第21章](./ch21-fourier-series-poisson-and-theta.md)<!--/ch-->のポアソン和公式からテータ反転公式を導き、$\\xi(s) = \\xi(1 - s)$を得た。同じ筋道を法$q$の指標$\\chi$に適用して和を剰余類$n = mq + a$（$1 \\le a \\le q$）に分けると、シフト$a/q$によるポアソン和公式から加法指数因子$e(ak/q) := e^{2\\pi i a k/q}$が現れ、乗法的な指標値$\\chi(a)$と絡み合った有限和——**ガウス和**$G(k, \\chi) = \\sum_{a=1}^q \\chi(a)e(ak/q)$——が双対側の係数に現れる。

双対側の和を再び$L$関数のテータ級数へまとめるには、**すべての整数$k \\in \\mathbb{Z}$に対して$G(k, \\chi) = \\overline{\\chi(k)}\\,G(\\chi)$と分離し、さらに大きさが$\\lvert G(\\chi)\\rvert = \\sqrt{q}$となること**が不可欠になる。それはどの指標で成り立ち、どの指標で崩れるのか——これが本章の問いである。まず<!--ref:gauss-sums-functional-eq#sec-48-1|§{n}.1-->[§48.1](#sec-48-1)<!--/ref-->で単元では置換だけで済むのに非単元$k$の消滅に**原始性**が要る理由を見極めて分離公式と$\\lvert G(\\chi)\\rvert = \\sqrt{q}$を証明する。続く<!--ref:gauss-sums-functional-eq#sec-48-2|§{n}.2-->[§48.2](#sec-48-2)<!--/ref-->・<!--ref:gauss-sums-functional-eq#sec-48-3|§{n}.3-->[§48.3](#sec-48-3)<!--/ref-->では、二次ガウス和自体の平方と有限体版ガウス和から奇素数の平方剰余の相互法則を導き、GRHの片側帰着で素数を篩う二次指標$\\chi_{-d}$（$d \\equiv 7 \\pmod 8$）の構成へ繋ぐ。そのうえで次章（<!--ch:twisted-theta-functional-eq-->[第49章](./ch49-twisted-theta-and-dirichlet-functional-equation.md)<!--/ch-->）で指標付きテータ反転と完備化$L$関数の関数等式を完成させる。

---

<a id="sec-48-1"></a>
## §48.1 ガウス和の分離公式と絶対値$\\lvert G(\\chi)\\rvert = \\sqrt{q}$

::: prereq
### ベズーの等式と互いに素 | <!--ref:arithmetic-abel#lem-2-1|第{n}章 §{n}.1 補題 {n}.1-->[第2章 §2.1 補題 2.1](./ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref-->
互いに素な整数$t, q$での逆元の存在と$a \\mapsto ta \\pmod q$の全単射性。

### 複素指数関数と$1$の冪根 | <!--ref:complex-powers#prop-6-2|第{n}章 §{n}.3 命題 {n}.2-->[第6章 §6.3 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->
$e(x) = e^{2\\pi i x}$が加法を乗法に移す性質$e(x + y) = e(x)e(y)$と、実数$x \\in \\mathbb{R}$での共役$\\overline{e(x)} = e(-x)$。

### ラグランジュの定理・ディリクレ指標と第1直交関係 | <!--ref:dirichlet-characters#lem-44-1|第{n}章 §{n}.1 補題 {n}.1-->[第44章 §44.1 補題 44.1](./ch44-dirichlet-characters-and-l-functions.md#lem-44-1)<!--/ref-->・<!--ref:dirichlet-characters#def-44-2|§{n}.2 定義 {n}.2-->[§44.2 定義 44.2](./ch44-dirichlet-characters-and-l-functions.md#def-44-2)<!--/ref-->・<!--ref:dirichlet-characters#thm-44-1|定理 {n}.1-->[定理 44.1](./ch44-dirichlet-characters-and-l-functions.md#thm-44-1)<!--/ref-->
剰余類分割の位数公式、ディリクレ指標の周期性・完全乗法性・第1直交関係。

### 単元群射影の全射性と導手・原始指標 | <!--ref:dirichlet-characters#lem-44-2|第{n}章 §{n}.3 補題 {n}.2-->[第44章 §44.3 補題 44.2](./ch44-dirichlet-characters-and-l-functions.md#lem-44-2)<!--/ref-->・<!--ref:dirichlet-characters#def-44-3|定義 {n}.3-->[定義 44.3](./ch44-dirichlet-characters-and-l-functions.md#def-44-3)<!--/ref-->・<!--ref:dirichlet-characters#thm-44-2|定理 {n}.2-->[定理 44.2](./ch44-dirichlet-characters-and-l-functions.md#thm-44-2)<!--/ref-->
単元群射影$\\pi_{q, d}\\colon U_q \\to U_d$の全射性と導手$f$による誘導の同値条件。
:::

法$q$の指標$\\chi$は乗法を、複素指数$e(at/q) = e^{2\\pi i a t/q}$は加法を保つ。**カール・フリードリヒ・ガウス**（Carl Friedrich Gauss）に起源をもつ次の有限和は、有限群上のフーリエ変換である。

<a id="def-48-1"></a>
> **定義 48.1（ガウス和$G(t, \\chi)$と$G(\\chi)$）**
> 正整数$q \\in \\mathbb{N}$、法$q$のディリクレ指標$\\chi \\bmod q$、および任意の整数$t \\in \\mathbb{Z}$に対して、有限和
>
> $$
> G(t, \\chi) := \\sum_{a=1}^q \\chi(a)\\,e\\!\\left(\\frac{at}{q}\\right)
> $$
>
> を$t$を周波数とする$\\chi$の**ガウス和**（Gauss sum）と呼ぶ（$e(x) := e^{2\\pi i x}$）。とくに$t = 1$の場合を
>
> $$
> G(\\chi) := G(1, \\chi) = \\sum_{a=1}^q \\chi(a)\\,e\\!\\left(\\frac{a}{q}\\right)
> $$
>
> と略記する。また指標$\\chi$を固定して周波数$t$の動きを見る文脈では$G_t := G(t, \\chi)$とも記す。

$\\chi(a)$と$e(at/q)$はともに$a$について周期$q$をもつため、和の範囲は任意の$\\bmod\\,q$の完全代表系に置き換えられる。$q \\ge 2$では$\\gcd(a, q) > 1$の項が消えて$\\varphi(q)$項の和となる一方、$q = 1$の自明指標$\\chi_{0, 1} \\equiv 1$（導手$f = 1$の原始指標）では、すべての$t \\in \\mathbb{Z}$に対し$G(t, \\chi_{0, 1}) = 1 = \\overline{\\chi_{0, 1}(t)}\\,G(\\chi_{0, 1})$かつ$\\lvert G(\\chi_{0, 1})\\rvert = 1 = \\sqrt{1}$が成り立つ。

小さな法で、原始指標と非原始指標の振る舞いを見比べよう。

1. **法$q = 4$の原始指標$\\chi_4$**
   $\\chi_4(1) = 1,\\ \\chi_4(3) = -1,\\ \\chi_4(2) = \\chi_4(4) = 0$より基準値は

   $$
   G(\\chi_4) = e\\!\\left(\\frac{1}{4}\\right) - e\\!\\left(\\frac{3}{4}\\right) = i - (-i) = 2i
   $$

   となり、$\\lvert G(\\chi_4)\\rvert = 2 = \\sqrt{4}$を満たす。各周波数$t = 0, 1, 2, 3$を計算すると、

   $$
   \\begin{aligned}
   G_0 &= 1 - 1 = 0, \\\\
   G_1 &= 2i, \\\\
   G_2 &= -1 - (-1) = 0, \\\\
   G_3 &= -i - i = -2i = \\overline{\\chi_4(3)}\\,G_1
   \\end{aligned}
   $$

   となり、非単元$t = 0, 2$で$0$になるため全$t \\in \\mathbb{Z}$で$G_t = \\overline{\\chi_4(t)}\\,G_1$が成り立つ。
2. **法$q = 6$の非原始指標$\\chi^{(3)} := \\chi_{0, 6}\\chi_3$（破綻の例）**
   法$3$の原始指標$\\chi_3$（$\\chi_3(1) = 1,\\ \\chi_3(2) = -1,\\ \\chi_3(3) = 0$）は$G(\\chi_3) = e(1/3) - e(2/3) = i\\sqrt{3}$、$\\lvert G(\\chi_3)\\rvert = \\sqrt{3}$をもつ。これを法$6$へ誘導した$\\chi^{(3)}$は$\\chi^{(3)}(1) = 1,\\ \\chi^{(3)}(5) = -1$、他で$0$（導手$f = 3 < 6$）であり、

   $$
   \\begin{aligned}
   G(1, \\chi^{(3)}) &= e\\!\\left(\\frac{1}{6}\\right) - e\\!\\left(\\frac{5}{6}\\right) = i\\sqrt{3}, \\\\
   G(2, \\chi^{(3)}) &= e\\!\\left(\\frac{1}{3}\\right) - e\\!\\left(\\frac{2}{3}\\right) = i\\sqrt{3} \\ne 0
   \\end{aligned}
   $$

   となり、$\\lvert G(1, \\chi^{(3)})\\rvert = \\sqrt{3} \\ne \\sqrt{6}$である。ところが同じ$\\chi^{(3)}$でも、**単元**$t = 5$（$\\gcd(5, 6) = 1$）では$\\chi^{(3)}(5) = -1$かつ$a \\mapsto 5a \\pmod 6$が$1$と$5$を入れ替える置換になるため、

   $$
   G(5, \\chi^{(3)}) = e\\!\\left(\\frac{5}{6}\\right) - e\\!\\left(\\frac{1}{6}\\right) = -i\\sqrt{3} = \\overline{\\chi^{(3)}(5)}\\,G(1, \\chi^{(3)})
   $$

   と分離公式が成り立つ。崩れるのは$\\gcd(t, 6) > 1$の**非単元**$t = 2$（$\\overline{\\chi^{(3)}(2)} = 0$なのに$G(2, \\chi^{(3)}) = i\\sqrt{3} \\ne 0$）であり、主指標$\\chi_{0, q}$でも$q > 1$の非単元$t = 0$で$G(0, \\chi_{0, q}) = \\varphi(q) \\ne 0$と崩れる。

この対比が示す仕組みは一般の法$q$でも同じである。$\\gcd(t, q) = 1$の単元$t$では、$\\chi$が原始的であろうとなかろうと$a \\mapsto ta \\pmod q$が完全代表系の上の全単射置換となるため、和の順序を入れ替えるだけで$G(t, \\chi) = \\overline{\\chi(t)}\\,G(\\chi)$が自動的に成り立つ。これに対し$\\gcd(t, q) > 1$の非単元$t$では$a \\mapsto ta \\pmod q$が全単射にならず、しかも右辺では$\\chi(t) = 0$となるため、全整数$t \\in \\mathbb{Z}$で分離公式が成立するかどうかは「すべての非単元$t$で和$G(t, \\chi)$が$0$に打ち消し合うか」——すなわち$\\chi$の**原始性**——が分ける境界であることが読み取れる<!--mn:mn-48-1-->。まず絶対値計算の土台となる加法指数の直交関係を用意しよう。

::: margin mn-48-1 | 原始性が効く場所 | 境界であることが読み取れる
$\\gcd(t, q) = 1$のときは、非原始指標であっても$a \\mapsto at \\pmod q$の置換だけで$G(t, \\chi) = \\overline{\\chi(t)}G(\\chi)$が成り立ちます。原始性が本質的に必要になるのは、$\\gcd(t, q) > 1$の非単元$t$で和が$0$へ潰れる箇所だけです。
:::

<a id="lem-48-1"></a>
> **補題 48.1（加法指数和の直交関係）**
> 正整数$q \\in \\mathbb{N}$と任意の整数$m \\in \\mathbb{Z}$に対して、
>
> $$
> \\sum_{t=1}^q e\\!\\left(\\frac{mt}{q}\\right)
> = \\begin{cases}
> q & (q \\mid m), \\\\
> 0 & (q \\nmid m)
> \\end{cases}
> $$
>
> が成り立つ。

**証明.** $\\zeta := e(m/q)$とおくと、<!--ref:complex-powers#prop-6-2|第{n}章 命題 {n}.2-->[第6章 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref--> (3)より$\\zeta^q = e(m) = 1$であり、$\\zeta = 1 \\iff q \\mid m$である。$q \\mid m$なら各項が$1$ゆえ和は$q$である。$q \\nmid m$なら$\\zeta \\ne 1$であり、等比数列の和公式より

$$
(1 - \\zeta)\\sum_{t=1}^q \\zeta^t = \\zeta(1 - \\zeta^q) = 0
$$

となるから、$1 - \\zeta \\ne 0$で割って$\\sum_{t=1}^q \\zeta^t = 0$を得る。$\\blacksquare$

<a id="thm-48-1"></a>
> **定理 48.1（ガウス和の分離公式・絶対値$\\lvert G(\\chi)\\rvert = \\sqrt{q}$と共役関係）**
> $q \\in \\mathbb{N}$とし、$\\chi \\bmod q$を法$q$のディリクレ指標とする。
>
> 1. **単元での分離公式と複素共役関係**
>    $\\gcd(t, q) = 1$を満たす任意の整数$t \\in \\mathbb{Z}$に対して
>
>    $$
>    G(t, \\chi) = \\overline{\\chi(t)}\\,G(\\chi)
>    $$
>
>    が成り立つ。また複素共役をとると
>
>    $$
>    \\overline{G(\\chi)} = \\chi(-1)\\,G(\\overline{\\chi})
>    $$
>
>    が成り立つ。
> 2. **原始指標における全整数$t \\in \\mathbb{Z}$での分離公式**
>    $\\chi \\bmod q$が**原始指標**（導手$f = q$）であるならば、$\\gcd(t, q) > 1$を満たすすべての整数$t \\in \\mathbb{Z}$に対して$G(t, \\chi) = 0$が成り立つ。したがって(1)と合わせて、**すべての整数$t \\in \\mathbb{Z}$**に対して
>
>    $$
>    G(t, \\chi) = \\overline{\\chi(t)}\\,G(\\chi)
>    $$
>
>    が成り立つ（$q = 1$および合成数の法$q$を含む）。
> 3. **原始指標のガウス和の絶対値と共役積**
>    $\\chi \\bmod q$が原始指標ならば、$\\overline{\\chi} \\bmod q$も法$q$の原始指標であり、
>
>    $$
>    \\begin{aligned}
>    \\lvert G(\\chi)\\rvert &= \\sqrt{q}, \\\\
>    G(\\chi)\\,G(\\overline{\\chi}) &= \\chi(-1)\\,q
>    \\end{aligned}
>    $$
>
>    が成り立つ（とくに実原始指標$\\overline{\\chi} = \\chi$に対しては$G(\\chi)^2 = \\chi(-1)\\,q$となる）。

**証明.** **(1)** $\\gcd(t, q) = 1$ゆえ<!--ref:arithmetic-abel#lem-2-1|第{n}章 補題 {n}.1-->[第2章 補題 2.1](./ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref-->より$t t' \\equiv 1 \\pmod q$なる$t' \\in \\mathbb{Z}$がとれる。$a \\equiv b t' \\pmod q$は完全代表系上の全単射ゆえ、周期性と完全乗法性より

$$
\\begin{aligned}
G(t, \\chi)
&= \\sum_{b=1}^q \\chi(b t')\\,e\\!\\left(\\frac{b t' t}{q}\\right) \\\\
&= \\chi(t') \\sum_{b=1}^q \\chi(b)\\,e\\!\\left(\\frac{b}{q}\\right) \\\\
&= \\chi(t')\\,G(\\chi)
\\end{aligned}
$$

となる。$\\chi(t)\\chi(t') = 1$かつ$\\lvert\\chi(t)\\rvert = 1$より$\\chi(t') = \\overline{\\chi(t)}$ゆえ$G(t, \\chi) = \\overline{\\chi(t)}\\,G(\\chi)$を得る。

また$\\overline{e(a/q)} = e(-a/q)$と$\\gcd(-1, q) = 1$より前段を$\\overline{\\chi},\\ t = -1$に適用すると、

$$
\\begin{aligned}
\\overline{G(\\chi)}
&= \\sum_{a=1}^q \\overline{\\chi(a)}\\,e\\!\\left(-\\frac{a}{q}\\right) \\\\
&= G(-1, \\overline{\\chi}) \\\\
&= \\overline{\\overline{\\chi(-1)}}\\,G(\\overline{\\chi}) \\\\
&= \\chi(-1)\\,G(\\overline{\\chi})
\\end{aligned}
$$

が従う。

**(2)** $q = 1$では全整数$t$で$\\gcd(t, 1) = 1$ゆえ(1)に含まれる。以下$q \\ge 2$、$g := \\gcd(t, q) > 1$とする。

$d := \\frac{q}{g}$、$t_1 := \\frac{t}{g} \\in \\mathbb{Z}$とおくと$d \\mid q,\\ 1 \\le d < q$である。<!--ref:dirichlet-characters#lem-44-2|第{n}章 補題 {n}.2-->[第44章 補題 44.2](./ch44-dirichlet-characters-and-l-functions.md#lem-44-2)<!--/ref--> (2)より射影$\\pi_{q, d}\\colon U_q \\to U_d$は全射準同型であり、もし$\\ker(\\pi_{q, d}) \\subseteq \\ker(\\widetilde{\\chi})$なら<!--ref:dirichlet-characters#thm-44-2|第{n}章 定理 {n}.2-->[第44章 定理 44.2](./ch44-dirichlet-characters-and-l-functions.md#thm-44-2)<!--/ref--> (1)より導手$f$が$f \\mid d$（$f \\le d < q$）となり$f = q$に反する（$d = 1$でも$\\ker(\\pi_{q, 1}) = U_q \\subseteq \\ker(\\widetilde{\\chi})$は$\\chi = \\chi_{0, q}$を意味し原始性に反する<!--mn:mn-48-2-->）。

::: margin mn-48-2 | 零周波数での別見解 | 原始性に反する
$t \\equiv 0 \\pmod q$（$d = 1$）では$e(at/q) = 1$ゆえ$G(t, \\chi) = \\sum_{a=1}^q \\chi(a)$そのものです。法$q \\ge 2$の原始指標は主指標でないため、<!--ref:dirichlet-characters#thm-44-1|第{n}章 定理 {n}.1-->[第44章 定理 44.1](./ch44-dirichlet-characters-and-l-functions.md#thm-44-1)<!--/ref--> (2)の第1直交関係から直ちに$G(0, \\chi) = 0$が従います。本文の証明はこの$d = 1$も一般の約数$d < q$として一括で処理しています。
:::

よって$c + q\\mathbb{Z} \\in \\ker(\\pi_{q, d}) \\setminus \\ker(\\widetilde{\\chi})$の代表元$c \\in \\mathbb{Z}$がとれ、$\\gcd(c, q) = 1$、$c \\equiv 1 \\pmod d$、$\\chi(c) \\ne 1$を満たす。$c - 1 = k d$（$k \\in \\mathbb{Z}$）と書けば任意の$a \\in \\mathbb{Z}$で

$$
\\frac{c a t}{q} - \\frac{a t}{q} = \\frac{(c - 1)a \\cdot g t_1}{d g} = a k t_1 \\in \\mathbb{Z}
$$

となり、$e(cat/q) = e(at/q)$が保たれる。$\\gcd(c, q) = 1$より$a \\mapsto c a \\pmod q$は完全代表系上の全単射であるから、

$$
\\begin{aligned}
G(t, \\chi)
&= \\sum_{a=1}^q \\chi(c a)\\,e\\!\\left(\\frac{c a t}{q}\\right) \\\\
&= \\chi(c) \\sum_{a=1}^q \\chi(a)\\,e\\!\\left(\\frac{a t}{q}\\right) \\\\
&= \\chi(c)\\,G(t, \\chi)
\\end{aligned}
$$

を得る。$\\chi(c) - 1 \\ne 0$で割って$G(t, \\chi) = 0$となり、$\\gcd(t, q) > 1$では$\\overline{\\chi(t)} = 0$ゆえ全整数$t \\in \\mathbb{Z}$で$G(t, \\chi) = \\overline{\\chi(t)}\\,G(\\chi)$が成り立つ。

**(3)** $\\ker(\\widetilde{\\overline{\\chi}}) = \\ker(\\widetilde{\\chi})$より、<!--ref:dirichlet-characters#thm-44-2|第{n}章 定理 {n}.2-->[第44章 定理 44.2](./ch44-dirichlet-characters-and-l-functions.md#thm-44-2)<!--/ref--> (1)から$\\overline{\\chi}$も導手$q$の原始指標である。

次に$S := \\sum_{t=1}^q \\lvert G(t, \\chi)\\rvert^2$を$2$通りに計算する。一方では(2)の分離公式より

$$
S = \\sum_{t=1}^q \\lvert\\overline{\\chi(t)}\\rvert^2\\,\\lvert G(\\chi)\\rvert^2 = \\varphi(q)\\,\\lvert G(\\chi)\\rvert^2
$$

となる。他方では和の順序を交換し、<!--ref:gauss-sums-functional-eq#lem-48-1|補題 {n}.1-->[補題 48.1](#lem-48-1)<!--/ref-->を$m = a - b$へ適用すると（$1 \\le a, b \\le q$では$q \\mid (a - b) \\iff a = b$）、

$$
\\begin{aligned}
S
&= \\sum_{t=1}^q \\left(\\sum_{a=1}^q \\chi(a)\\,e\\!\\left(\\frac{at}{q}\\right)\\right)\\left(\\sum_{b=1}^q \\overline{\\chi(b)}\\,e\\!\\left(-\\frac{bt}{q}\\right)\\right) \\\\
&= \\sum_{a=1}^q \\sum_{b=1}^q \\chi(a)\\overline{\\chi(b)} \\sum_{t=1}^q e\\!\\left(\\frac{(a - b)t}{q}\\right) \\\\
&= q \\sum_{a=1}^q \\lvert\\chi(a)\\rvert^2 \\\\
&= q\\,\\varphi(q)
\\end{aligned}
$$

を得る。$\\varphi(q) \\ge 1$で割れば$\\lvert G(\\chi)\\rvert = \\sqrt{q}$となり、さらに(1)から

$$
\\begin{aligned}
G(\\chi)\\,G(\\overline{\\chi})
&= \\chi(-1)\\,G(\\chi)\\,\\overline{G(\\chi)} \\\\
&= \\chi(-1)\\,\\lvert G(\\chi)\\rvert^2 \\\\
&= \\chi(-1)\\,q
\\end{aligned}
$$

が従う（$\\overline{\\chi} = \\chi$では$G(\\chi)^2 = \\chi(-1)\\,q$）。$\\blacksquare$

では逆に、**非原始指標ではなぜ必ず非単元周波数で分離公式が崩れるのか**を確かめよう。$\\chi \\bmod q$を導手$f < q$（$f \\mid q,\\ 1 \\le f < q$、主指標$\\chi_{0, q}$を含む）とし、誘導元の原始指標を$\\chi^* \\bmod f$とおく。非単元周波数$t := \\frac{q}{f} \\in \\mathbb{N}$をとると$t > 1,\\ t \\mid q$ゆえ$\\gcd(t, q) = t > 1$、したがって$\\chi(t) = 0$である。

一方、<!--ref:dirichlet-characters#lem-44-2|第{n}章 補題 {n}.2-->[第44章 補題 44.2](./ch44-dirichlet-characters-and-l-functions.md#lem-44-2)<!--/ref--> (2)により射影$\\pi_{q, f}\\colon U_q \\to U_f$は全射準同型ゆえ、任意の$v \\in U_f$に対し$\\pi_{q, f}(u_0) = v$なる$u_0 \\in U_q$をとれば$\\pi_{q, f}(u) = v \\iff u_0^{-1}u \\in \\ker(\\pi_{q, f})$から逆像$\\pi_{q, f}^{-1}(\\{v\\}) = u_0\\ker(\\pi_{q, f})$は核の剰余類となる。<!--ref:dirichlet-characters#lem-44-1|第{n}章 補題 {n}.1-->[第44章 補題 44.1](./ch44-dirichlet-characters-and-l-functions.md#lem-44-1)<!--/ref--> (1)よりこれら$\\lvert U_f\\rvert = \\varphi(f)$個の互いに素な逆像はすべて同じ濃度$\\lvert\\ker(\\pi_{q, f})\\rvert$をもち全体で$U_q$（位数$\\varphi(q)$）をなすから、各逆像の濃度は$\\frac{\\varphi(q)}{\\varphi(f)}$に等しい（$f = 1$でも$\\varphi(1) = 1$で成立）。$\\gcd(a, q) = 1$では$\\chi(a) = \\chi^*(a)$かつ$e(at/q) = e(a/f)$は$a \\bmod f$のみで決まるため、繊維ごとにまとめると

$$
\\begin{aligned}
G\\!\\left(\\frac{q}{f}, \\chi\\right)
&= \\sum_{\\substack{1 \\le a \\le q \\\\ \\gcd(a, q) = 1}} \\chi^*(a)\\,e\\!\\left(\\frac{a}{f}\\right) \\\\
&= \\frac{\\varphi(q)}{\\varphi(f)}\\,G(\\chi^*)
\\end{aligned}
$$

を得る。$\\chi^* \\bmod f$は原始指標なので<!--ref:gauss-sums-functional-eq#thm-48-1|定理 {n}.1-->[定理 48.1](#thm-48-1)<!--/ref--> (3)より$\\lvert G(\\chi^*)\\rvert = \\sqrt{f} \\ge 1$、よって$G(q/f, \\chi) \\ne 0 = \\overline{\\chi(q/f)}\\,G(\\chi)$となり分離公式が崩れる。

さらに$\\sum_{t=1}^q \\lvert G(t, \\chi)\\rvert^2 = q\\varphi(q)$は任意の指標で成り立つから、単元和$\\varphi(q)\\lvert G(\\chi)\\rvert^2$を引けば、非単元項$\\lvert G(q/f, \\chi)\\rvert^2 > 0$の分だけ$\\lvert G(\\chi)\\rvert < \\sqrt{q}$となる（法$12$の例と$G(\\chi_{0, q}) = \\mu(q)$は<!--ex:gauss-sums-functional-eq#exr-48-1|問題 {n}.1-->[問題 48.1](../exercises/ex48.md#exr-48-1)<!--/ex-->）。

なお、図解および<!--ex:twisted-theta-functional-eq#exr-49-1|第{n}章 問題 {n}.1-->[第49章 問題 49.1](../exercises/ex49.md#exr-49-1)<!--/ex-->では、奇素数法$q$の最小正原始根$g$による指標番号$j \\in \\{0, \\dots, q - 2\\}$を用いて$\\chi_j(g^k) = e(jk/(q - 1))$（$\\chi_j(0) = 0$）と記す（法を添字にする$\\chi_3, \\chi_4$や次節の$\\chi_p$とは添字の意味が異なる）。

<a id="fig-48-01"></a>
::: figure fig-48-01 対話型図解 48.1：ガウス和を複素平面で足す
奇素数法$q$・指標番号$j \\in \\{0, \\dots, q - 2\\}$・周波数$t \\in \\{0, \\dots, q - 1\\}$を選び、部分和折れ線$S_M = \\sum_{a=1}^M \\chi_j(a)e(at/q)$と最終端の全和$G_t = S_{q-1}$を複素平面上で比べよう。原始指標（$j \\ne 0$）では$t \\ne 0$で全和$G_t = \\overline{\\chi_j(t)}\\,G_1$が半径$\\sqrt{q}$の円周上に乗り、たとえば$q = 5, j = 2, t = 0$で$M = 2, 3, 4$を追うと、途中の$S_2 = 0$から$S_3 = -1$を経て全和$S_4 = G_0 = 0$へ戻るため途中部分和$S_M$と全和$G_t$の違いを観察できる。一方、主指標$j = 0$では非零の$t$（単元）に対して分離公式$G_t = \\overline{\\chi_0(t)}\\,G_1$（$= -1$）は成立するものの、$t = 0$の分離公式（$G_0 = q - 1 \\ne 0$）と$\\lvert G_1\\rvert = \\sqrt{q}$の結論は成り立たない。
:::

---

<a id="sec-48-2"></a>
## §48.2 二次ガウス和と平方剰余の相互法則

::: prereq
### 整数の素体$\\mathbb{F}_p$と多項式の根の個数 | <!--ref:polynomial-rings#lem-32-1|第{n}章 §{n}.2 補題 {n}.1-->[第32章 §32.2 補題 32.1](./ch32-ideals-and-polynomial-rings.md#lem-32-1)<!--/ref-->・<!--ref:polynomial-rings#lem-32-2|§{n}.3 補題 {n}.2-->[§32.3 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref-->
$\\mathbb{F}_p = \\mathbb{Z}/p\\mathbb{Z}$の体構造と$d$次多項式の根は高々$d$個であること。

### 有限体$\\mathbb{F}_q$の性質・二項公式と巡回乗法群 | <!--ref:finite-fields#prop-33-1|第{n}章 §{n}.1 命題 {n}.1-->[第33章 §33.1 命題 33.1](./ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref-->・<!--ref:finite-fields#lem-33-1|補題 {n}.1-->[補題 33.1](./ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref-->・<!--ref:finite-fields#lem-33-2|§{n}.2 補題 {n}.2-->[§33.2 補題 33.2](./ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref-->・<!--ref:finite-fields#thm-33-1|§{n}.3 定理 {n}.1-->[§33.3 定理 33.1](./ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref-->
フェルマーの小定理、$(x + y)^p = x^p + y^p$、$\\mathbb{F}_{p^r}$の存在、巡回群$\\mathbb{F}_q^\\times$での位数$d$の元の存在。

### 標数$p$のフロベニウス準同型 | <!--ref:frobenius-orbits#def-34-1|第{n}章 §{n}.1 定義 {n}.1-->[第34章 §34.1 定義 34.1](./ch34-frobenius-orbits.md#def-34-1)<!--/ref-->・<!--ref:frobenius-orbits#prop-34-1|命題 {n}.1-->[命題 34.1](./ch34-frobenius-orbits.md#prop-34-1)<!--/ref-->
フロベニウス写像$\\varphi_p(x) = x^p$の体準同型性と素体$\\mathbb{F}_p$の固定。

### 有限体上の二次指標とオイラーの規準 | <!--ref:quadratic-twists-auxiliary#def-40-1|第{n}章 §{n}.1 定義 {n}.1-->[第40章 §40.1 定義 40.1](./ch40-quadratic-twists-and-auxiliary-polynomials.md#def-40-1)<!--/ref-->・<!--ref:quadratic-twists-auxiliary#lem-40-1|補題 {n}.1-->[補題 40.1](./ch40-quadratic-twists-and-auxiliary-polynomials.md#lem-40-1)<!--/ref-->
オイラーの規準$a^{(p-1)/2} = \\chi_2(a)\\cdot 1_{\\mathbb{F}_p}$、完全乗法性、$\\sum_{a \\in \\mathbb{F}_p} \\chi_2(a) = 0$。

### 原始指標のガウス和の二乗 | <!--ref:gauss-sums-functional-eq#thm-48-1|§{n}.1 定理 {n}.1-->[§48.1 定理 48.1](#thm-48-1)<!--/ref-->
実原始指標に対する$G(\\chi)^2 = \\chi(-1)\\,q$および分離公式。
:::

<!--ref:gauss-sums-functional-eq#thm-48-1|§{n}.1 定理 {n}.1-->[§48.1 定理 48.1](#thm-48-1)<!--/ref-->の応用として、奇素数$p$の二次ガウス和から**平方剰余の相互法則**と第$1$・第$2$補充法則を導く。<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->や第X部の<!--ch:prime-splitting-quadratic-->[第54章](./ch54-prime-splitting-and-quadratic-laws.md)<!--/ch-->で素数$p$の分解・不活性を判定する基盤もここにある。

奇素数$p \\ge 3$では$\\mathbb{Z}/p\\mathbb{Z} = \\mathbb{F}_p$ゆえ、<!--ref:quadratic-twists-auxiliary#def-40-1|第{n}章 定義 {n}.1-->[第40章 定義 40.1](./ch40-quadratic-twists-and-auxiliary-polynomials.md#def-40-1)<!--/ref-->の$\\chi_2$を$\\mathbb{Z}$へ引き戻してルジャンドル記号を定める。

<a id="def-48-2"></a>
> **定義 48.2（ルジャンドル記号と奇素数法の二次ディリクレ指標）**
> 奇素数$p \\ge 3$と任意の整数$a \\in \\mathbb{Z}$に対し、**ルジャンドル記号**（Legendre symbol）$\\left(\\frac{a}{p}\\right) \\in \\{-1, 0, 1\\} \\subset \\mathbb{Z}$を
>
> $$
> \\left(\\frac{a}{p}\\right) := \\begin{cases}
> 0 & (p \\mid a), \\\\
> 1 & (p \\nmid a\\text{ かつ } x^2 \\equiv a \\pmod p\\text{ が整数解 }x\\text{ をもつ}), \\\\
> -1 & (p \\nmid a\\text{ かつ } x^2 \\equiv a \\pmod p\\text{ が整数解をもたない})
> \\end{cases}
> $$
>
> で定義する。このとき$\\chi_p(a) := \\left(\\frac{a}{p}\\right)$は法$p$の実原始ディリクレ指標（導手$p$）を定める（添字$p$は奇素数の法を表し、図 48.1の指標番号添字$\\chi_j$とは区別する）。

<!--ref:quadratic-twists-auxiliary#lem-40-1|第{n}章 補題 {n}.1-->[第40章 補題 40.1](./ch40-quadratic-twists-and-auxiliary-polynomials.md#lem-40-1)<!--/ref-->より、すべての$a \\in \\mathbb{Z}$で**オイラーの規準**

$$
a^{(p - 1)/2} \\equiv \\left(\\frac{a}{p}\\right) \\pmod p
$$

および完全乗法性$\\left(\\frac{ab}{p}\\right) = \\left(\\frac{a}{p}\\right)\\left(\\frac{b}{p}\\right)$、和の相殺$\\sum_{a=1}^{p-1}\\left(\\frac{a}{p}\\right) = 0$が成り立つ。非平方元が$\\frac{p - 1}{2} \\ge 1$個あるため$\\chi_p \\ne \\chi_{0, p}$であり、素数法ゆえ原始指標となる。

小さな奇素数の組で、$2$つのルジャンドル記号の積を確かめよう。

- **$p = 3,\\ \\ell = 5$（同符号の例）**
  $\\bmod\\,5$の非零平方は$1, 4$ゆえ$\\left(\\frac{3}{5}\\right) = -1$、$\\bmod\\,3$では$5 \\equiv 2$が非平方ゆえ$\\left(\\frac{5}{3}\\right) = -1$となり、積$\\left(\\frac{3}{5}\\right)\\left(\\frac{5}{3}\\right) = +1$は$(-1)^{\\frac{3-1}{2}\\cdot\\frac{5-1}{2}} = (-1)^{1 \\cdot 2} = +1$と一致する。
- **$p = 3,\\ \\ell = 7$（符号反転の例）**
  $\\bmod\\,7$の非零平方は$1, 2, 4$ゆえ$\\left(\\frac{3}{7}\\right) = -1$、$\\bmod\\,3$では$7 \\equiv 1$が平方ゆえ$\\left(\\frac{7}{3}\\right) = +1$となり、積$\\left(\\frac{3}{7}\\right)\\left(\\frac{7}{3}\\right) = -1$は$(-1)^{\\frac{3-1}{2}\\cdot\\frac{7-1}{2}} = (-1)^{1 \\cdot 3} = -1$と一致する。

複素数上では<!--ref:gauss-sums-functional-eq#thm-48-1|定理 {n}.1-->[定理 48.1](#thm-48-1)<!--/ref--> (3)から$G(\\chi_p)^2 = \\left(\\frac{-1}{p}\\right)p$となるが、複素数としての等式をそのまま法$\\ell$へ移す操作は定義されない。ここでは<!--ch:finite-fields..frobenius-orbits-->[第33章](./ch33-polynomial-rings-and-finite-fields.md)〜[第34章](./ch34-frobenius-orbits.md)<!--/ch-->で確立した標数$\\ell$の有限体$E$に位数$p$の元$\\zeta$をとり、有限体の中で同じ計算を組み立て直す<!--mn:mn-48-3-->。

::: margin mn-48-3 | 有限体での直接構成 | 有限体の中で同じ計算を組み立て直す
<!--ch:number-fields..prime-ideal-factorization-->[第52章](./ch52-number-fields-and-inert-primes.md)〜[第53章](./ch53-ideals-and-prime-ideal-factorization.md)<!--/ch-->の代数的整数環と素イデアルを経由して還元を定式化する方法もありますが、標数$\\ell$の有限体の中に位数$p$の元$\\zeta$を直接用意すれば、すべての計算が有限体内の演算だけで完結します。
:::

<a id="thm-48-2"></a>
> **定理 48.2（奇素数の平方剰余の補充法則と相互法則）**
> 1. **第1補充法則**
>    任意の奇素数$p \\ge 3$に対して、
>
>    $$
>    \\left(\\frac{-1}{p}\\right) = (-1)^{(p - 1)/2}
>    = \\begin{cases}
>    1 & (p \\equiv 1 \\pmod 4), \\\\
>    -1 & (p \\equiv 3 \\pmod 4).
>    \\end{cases}
>    $$
>
> 2. **第2補充法則**
>    任意の奇素数$p \\ge 3$に対して、
>
>    $$
>    \\left(\\frac{2}{p}\\right) = (-1)^{(p^2 - 1)/8}
>    = \\begin{cases}
>    1 & (p \\equiv 1, 7 \\pmod 8), \\\\
>    -1 & (p \\equiv 3, 5 \\pmod 8).
>    \\end{cases}
>    $$
>
> 3. **平方剰余の相互法則**
>    相異なる任意の奇素数$p, \\ell \\ge 3$（$p \\ne \\ell$）に対して、
>
>    $$
>    \\left(\\frac{p}{\\ell}\\right)\\left(\\frac{\\ell}{p}\\right) = (-1)^{\\frac{p - 1}{2}\\cdot\\frac{\\ell - 1}{2}}.
>    $$
>
>    すなわち$p \\equiv 1 \\pmod 4$または$\\ell \\equiv 1 \\pmod 4$ならば$\\left(\\frac{p}{\\ell}\\right) = \\left(\\frac{\\ell}{p}\\right)$であり、$p \\equiv \\ell \\equiv 3 \\pmod 4$ならば$\\left(\\frac{p}{\\ell}\\right) = -\\left(\\frac{\\ell}{p}\\right)$である。

**証明.** **(1)** オイラーの規準で$a = -1$とおくと$\\mathbb{F}_p$内で$(-1_{\\mathbb{F}_p})^{(p - 1)/2} = \\left(\\frac{-1}{p}\\right)\\cdot 1_{\\mathbb{F}_p}$となり、$1_{\\mathbb{F}_p} \\ne -1_{\\mathbb{F}_p}$（$p \\ge 3$）より$\\left(\\frac{-1}{p}\\right) = (-1)^{(p - 1)/2}$を得る。

**(2)** 奇素数$p \\ge 3$では$8 \\mid (p^2 - 1)$である。<!--ref:finite-fields#thm-33-1|第{n}章 定理 {n}.1-->[第33章 定理 33.1](./ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref--> (1)の$F := \\mathbb{F}_{p^2}$に対し、<!--ref:finite-fields#lem-33-2|第{n}章 補題 {n}.2-->[第33章 補題 33.2](./ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref--> (2)から$F^\\times$（位数$p^2 - 1$）に位数$8$の元$\\alpha$をとれる。

位数$8$より$\\alpha^4 \\ne 1_F$かつ$(\\alpha^4)^2 = \\alpha^8 = 1_F$ゆえ$(\\alpha^4 - 1_F)(\\alpha^4 + 1_F) = 0_F$から$\\alpha^4 = -1_F$となり、$\\alpha^2 + \\alpha^{-2} = 0_F$なので、$\\tau := \\alpha + \\alpha^{-1} \\in F$とおくと$\\tau^2 = 2\\cdot 1_F \\ne 0_F$（とくに$\\tau \\ne 0_F$）となる。$\\mathbb{F}_p$上のオイラーの規準から

$$
\\tau^p = (\\tau^2)^{(p - 1)/2}\\tau = (2\\cdot 1_F)^{(p - 1)/2}\\tau = \\left(\\frac{2}{p}\\right)\\tau
$$

である一方、$\\operatorname{char}(F) = p$より<!--ref:finite-fields#lem-33-1|第{n}章 補題 {n}.1-->[第33章 補題 33.1](./ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref--> (3)から$\\tau^p = \\alpha^p + \\alpha^{-p}$となる。$\\alpha^8 = 1_F,\\ \\alpha^4 = -1_F$ゆえ、$p \\equiv 1, 7 \\pmod 8$で$\\tau$、$p \\equiv 3, 5 \\pmod 8$で$\\alpha^{\\pm 3} = -\\alpha^{\\mp 1},\\ \\alpha^{\\pm 5} = -\\alpha^{\\pm 1}$より$-\\tau$となる。ここで$k \\in \\mathbb{Z}$を用いて$p = 8k \\pm 1$なら$\\frac{p^2 - 1}{8} = 8k^2 \\pm 2k$は偶数、$p = 8k \\pm 3$なら$\\frac{p^2 - 1}{8} = 8k^2 \\pm 6k + 1$は奇数であるから、常に

$$
\\tau^p = (-1)^{(p^2 - 1)/8}\\tau
$$

が成り立つ。$\\tau \\ne 0_F$と$1_F \\ne -1_F$より$\\left(\\frac{2}{p}\\right) = (-1)^{(p^2 - 1)/8}$を得る。

**(3)** 相異なる奇素数$p \\ne \\ell$に対し、フェルマーの小定理（<!--ref:finite-fields#prop-33-1|第{n}章 命題 {n}.1-->[第33章 命題 33.1](./ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref--> (3)）より$p \\mid (Q - 1)$（$Q := \\ell^{p - 1}$）である。有限体$E := \\mathbb{F}_Q$（<!--ref:finite-fields#thm-33-1|第{n}章 定理 {n}.1-->[第33章 定理 33.1](./ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref--> (1)）の乗法群$E^\\times$には<!--ref:finite-fields#lem-33-2|第{n}章 補題 {n}.2-->[第33章 補題 33.2](./ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref--> (2)より位数$p$の元$\\zeta$（$\\zeta^p = 1_E,\\ \\zeta \\ne 1_E$）がとれる。

任意の$m \\in \\mathbb{Z}$に対し、$p \\nmid m$なら$\\zeta^m \\ne 1_E$かつ$(1_E - \\zeta^m)\\sum_{t=1}^p \\zeta^{mt} = \\zeta^m(1_E - \\zeta^{mp}) = 0_E$ゆえ、

$$
\\sum_{t=1}^p \\zeta^{mt}
= \\begin{cases}
p\\cdot 1_E & (p \\mid m), \\\\
0_E & (p \\nmid m)
\\end{cases}
$$

が成り立つ。係数$\\left(\\frac{a}{p}\\right) \\in \\{\\pm 1\\}$を素体$\\mathbb{F}_\\ell \\subseteq E$の元$\\pm 1_E$とみて、有限体版ガウス和を

$$
\\begin{aligned}
\\mathcal{G}_t &:= \\sum_{a=1}^{p-1} \\left(\\frac{a}{p}\\right) \\zeta^{at} \\in E \\qquad (t \\in \\mathbb{Z}), \\\\
\\mathcal{G} &:= \\mathcal{G}_1
\\end{aligned}
$$

と定める。$p \\mid t$なら$\\sum_{a=1}^{p-1}\\left(\\frac{a}{p}\\right) = 0$から$\\mathcal{G}_t = 0_E$、$p \\nmid t$なら$b \\equiv at \\pmod p$と置換して$\\mathcal{G}_t = \\left(\\frac{t}{p}\\right)\\mathcal{G}$となるため、すべての$t \\in \\mathbb{Z}$で$\\mathcal{G}_t = \\left(\\frac{t}{p}\\right)\\mathcal{G}$が成り立つ。

次に$E$内で$\\mathcal{G}^2$を直接計算する。各$a$ごとに$b \\equiv ac \\pmod p$で置換すると$\\left(\\frac{ab}{p}\\right) = \\left(\\frac{c}{p}\\right)$かつ$\\zeta^{a+b} = \\zeta^{a(1+c)}$ゆえ

$$
\\begin{aligned}
\\mathcal{G}^2
&= \\sum_{a=1}^{p-1}\\sum_{b=1}^{p-1} \\left(\\frac{ab}{p}\\right)\\zeta^{a + b} \\\\
&= \\sum_{c=1}^{p-1} \\left(\\frac{c}{p}\\right)\\sum_{a=1}^{p-1} \\zeta^{a(1 + c)}
\\end{aligned}
$$

となる。直交関係から$a = p$の項$1_E$を引くと内側和は$c = p - 1$で$(p - 1)\\cdot 1_E$、$1 \\le c \\le p - 2$で$-1_E$ゆえ、$\\sum_{c=1}^{p-1}\\left(\\frac{c}{p}\\right) = 0$と(1)より

$$
\\begin{aligned}
\\mathcal{G}^2
&= \\left(\\frac{p - 1}{p}\\right)(p\\cdot 1_E) - \\left(\\sum_{c=1}^{p-1}\\left(\\frac{c}{p}\\right)\\right)\\cdot 1_E \\\\
&= (-1)^{(p - 1)/2}p\\cdot 1_E
\\end{aligned}
$$

を得る。$p^* := (-1)^{(p - 1)/2} p \\in \\mathbb{Z}$とおくと$\\ell \\ne p$より$p^*\\cdot 1_E \\ne 0_E$、よって$\\mathcal{G} \\ne 0_E$である。この計算は$E$内で$p - 1$で割らずに済む点が要点である<!--mn:mn-48-4-->。

::: margin mn-48-4 | 割らずに直接計算する理由 | 割らずに済む点が要点である
定理 48.1 (3)では$(p - 1)\\lvert G\\rvert^2 = p(p - 1)$を$p - 1$で割りましたが、標数$\\ell$の有限体$E$では$\\ell \\mid (p - 1)$のとき$(p - 1)\\cdot 1_E = 0_E$となるため$p - 1$で割れません。$b \\equiv ac \\pmod p$の置換による直接計算は除算を要しないため、$\\ell \\mid (p - 1)$を含めすべての奇素数$\\ell \\ne p$で成立します。
:::

最後に$\\mathcal{G}^\\ell \\in E$を$2$通りに計算する。まず$\\mathcal{G}^2 = p^*\\cdot 1_E \\in \\mathbb{F}_\\ell$へのオイラーの規準より

$$
\\begin{aligned}
\\mathcal{G}^\\ell
&= (\\mathcal{G}^2)^{(\\ell - 1)/2}\\mathcal{G} \\\\
&= (p^*\\cdot 1_E)^{(\\ell - 1)/2}\\mathcal{G} \\\\
&= \\left(\\frac{p^*}{\\ell}\\right)\\mathcal{G}
\\end{aligned}
$$

となる。一方、$\\operatorname{char}(E) = \\ell$より絶対フロベニウス写像$x \\mapsto x^\\ell$（<!--ref:frobenius-orbits#prop-34-1|第{n}章 命題 {n}.1-->[第34章 命題 34.1](./ch34-frobenius-orbits.md#prop-34-1)<!--/ref--> (1)）は素体$\\mathbb{F}_\\ell$の元$\\pm 1_E$を固定するため、

$$
\\begin{aligned}
\\mathcal{G}^\\ell
&= \\left(\\sum_{a=1}^{p-1}\\left(\\frac{a}{p}\\right)\\zeta^a\\right)^\\ell \\\\
&= \\sum_{a=1}^{p-1}\\left(\\frac{a}{p}\\right)\\zeta^{a\\ell} \\\\
&= \\mathcal{G}_\\ell = \\left(\\frac{\\ell}{p}\\right)\\mathcal{G}
\\end{aligned}
$$

が成り立つ。$\\mathcal{G} \\ne 0_E$で割り、$\\ell \\ge 3$（$1_E \\ne -1_E$）を用いれば整数として$\\left(\\frac{p^*}{\\ell}\\right) = \\left(\\frac{\\ell}{p}\\right)$が得られる。

$p^* = (-1)^{(p - 1)/2} p$に完全乗法性と(1)を適用すると、

$$
\\begin{aligned}
\\left(\\frac{\\ell}{p}\\right)
&= \\left(\\frac{-1}{\\ell}\\right)^{(p - 1)/2}\\left(\\frac{p}{\\ell}\\right) \\\\
&= (-1)^{\\frac{p - 1}{2}\\cdot\\frac{\\ell - 1}{2}}\\left(\\frac{p}{\\ell}\\right)
\\end{aligned}
$$

となり、両辺に$\\left(\\frac{p}{\\ell}\\right) \\in \\{\\pm 1\\}$を掛けて相互法則を得る。$\\blacksquare$

---

<a id="sec-48-3"></a>
## §48.3 素数$d \\equiv 7 \\pmod 8$に対する実奇指標$\\chi_{-d}$と二次ひねり

::: prereq
### ルジャンドル記号と奇素数法の二次ディリクレ指標 | <!--ref:gauss-sums-functional-eq#def-48-2|§{n}.2 定義 {n}.2-->[§48.2 定義 48.2](#def-48-2)<!--/ref-->
奇素数$d \\ge 3$に対するルジャンドル記号$\\left(\\frac{n}{d}\\right)$の完全乗法性と、$\\chi_d(n) = \\left(\\frac{n}{d}\\right)$が法$d$の原始実ディリクレ指標を定めること。

### 奇素数の平方剰余の補充法則と相互法則 | <!--ref:gauss-sums-functional-eq#thm-48-2|§{n}.2 定理 {n}.2-->[§48.2 定理 48.2](#thm-48-2)<!--/ref-->
第$1$補充法則$\\left(\\frac{-1}{p}\\right) = (-1)^{(p - 1)/2}$、第$2$補充法則$\\left(\\frac{2}{p}\\right) = (-1)^{(p^2 - 1)/8}$、および相異なる奇素数$p \\ne \\ell$に対する相互法則$\\left(\\frac{p}{\\ell}\\right)\\left(\\frac{\\ell}{p}\\right) = (-1)^{\\frac{p - 1}{2}\\cdot\\frac{\\ell - 1}{2}}$。
:::

<!--ref:gauss-sums-functional-eq#sec-48-2|§{n}.2-->[§48.2](#sec-48-2)<!--/ref-->の相互法則そのものは、複素ガウス和をそのまま剰余へ移すのではなく、有限体版ガウス和$\\mathcal{G}$の$2$乗とフロベニウス写像による$\\mathcal{G}^\\ell$を比較することで和の符号に立ち入らずに証明できた。しかし、$1$の$p$乗根を規約の$e(1/p) = e^{2\\pi i/p}$に固定した複素ガウス和$G(\\chi_p)$では、たとえば$p = 5$で平方が$5$になるとき$G(\\chi_5)$は$+\\sqrt{5}$と$-\\sqrt{5}$のどちらかという符号の問いがなお残る。本書では一般の奇素数に対する符号決定までは証明しないが、ガウスがその証明を見出したのは1805年、刊行したのは1811年の[\`[Gau1811]\`](../references/bibliography.md#bib-gau1811)である。

本部の<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->や第X部の<!--ch:prime-splitting-quadratic-->[第54章](./ch54-prime-splitting-and-quadratic-laws.md)<!--/ch-->で用いる系を導こう（計算練習は<!--ex:gauss-sums-functional-eq#exr-48-2|問題 {n}.2-->[問題 48.2](../exercises/ex48.md#exr-48-2)<!--/ex-->で扱う）。後の章では、指標$\\chi(p)$と虚$2$次体$\\mathbb{Q}(\\sqrt{-d})$の素数分解法則$\\left(\\frac{-d}{p}\\right)$を符号のずれなく一致させ、さらに$\\chi(-1) = -1$かつ偶素数で$\\chi(2) = +1$となる素数$d$を選ぶ必要がある。小さな奇素数を試すと、$d = 5 \\equiv 1 \\pmod 4$では$\\left(\\frac{-1}{5}\\right) = +1$の偶指標になるうえ$\\left(\\frac{-5}{p}\\right) = (-1)^{(p - 1)/2}\\left(\\frac{p}{5}\\right)$に$p \\bmod 4$の符号因子が残り、また$d = 3 \\equiv 3 \\pmod 8$では奇指標で$\\left(\\frac{-3}{p}\\right) = \\left(\\frac{p}{3}\\right)$にはなるものの$\\left(\\frac{2}{3}\\right) = -1$となってしまう。$3$つの条件がすべて揃うのが**$d \\equiv 7 \\pmod 8$**の素数である。

<a id="cor-48-1"></a>
> **系 48.1（素数$d \\equiv 7 \\pmod 8$に対する指標$\\chi_{-d}$と$\\left(\\frac{-d}{p}\\right) = \\left(\\frac{p}{d}\\right)$）**
> $d \\equiv 7 \\pmod 8$を満たす素数$d$に対して、$\\chi_{-d}(n) := \\left(\\frac{n}{d}\\right)$（$n \\in \\mathbb{Z}$）とおく。このとき次が成り立つ。
>
> 1. $\\chi_{-d}$は法$d$の原始実奇指標（$\\chi_{-d}(-1) = -1$）であり、さらに$\\chi_{-d}(2) = +1$を満たす。
> 2. **$p = d$の場合も含む**すべての奇素数$p \\ge 3$に対して、
>
>    $$
>    \\left(\\frac{-d}{p}\\right) = \\left(\\frac{p}{d}\\right) = \\chi_{-d}(p)
>    $$
>
>    が成り立つ。

**証明.** **(1)** <!--ref:gauss-sums-functional-eq#def-48-2|定義 {n}.2-->[定義 48.2](#def-48-2)<!--/ref-->より$\\chi_{-d}$は法$d$の原始実指標である。$d \\equiv 7 \\pmod 8$ゆえ$d \\equiv 3 \\pmod 4$であり、$\\frac{d - 1}{2}$は奇数、また$8 \\mid (d + 1)$より$\\frac{d^2 - 1}{8} = \\frac{(d - 1)(d + 1)}{8}$は偶数である。したがって<!--ref:gauss-sums-functional-eq#thm-48-2|定理 {n}.2-->[定理 48.2](#thm-48-2)<!--/ref--> (1), (2)より$\\chi_{-d}(-1) = \\left(\\frac{-1}{d}\\right) = -1$かつ$\\chi_{-d}(2) = \\left(\\frac{2}{d}\\right) = +1$である。

**(2)** $p = d$のときは両辺とも$0$で等しい。$p \\ne d$を奇素数とすると、<!--ref:gauss-sums-functional-eq#thm-48-2|定理 {n}.2-->[定理 48.2](#thm-48-2)<!--/ref--> (1), (3)と$1 + \\frac{d - 1}{2} = \\frac{d + 1}{2}$が偶数であることから、

$$
\\begin{aligned}
\\left(\\frac{-d}{p}\\right)
&= \\left(\\frac{-1}{p}\\right)\\left(\\frac{d}{p}\\right) \\\\
&= (-1)^{\\frac{p - 1}{2}}\\cdot (-1)^{\\frac{p - 1}{2}\\cdot\\frac{d - 1}{2}}\\left(\\frac{p}{d}\\right) \\\\
&= (-1)^{\\frac{p - 1}{2}\\left(1 + \\frac{d - 1}{2}\\right)}\\left(\\frac{p}{d}\\right) \\\\
&= \\left(\\frac{p}{d}\\right) = \\chi_{-d}(p)
\\end{aligned}
$$

が成り立つ。$\\blacksquare$

最小の素数$d = 7 \\equiv 7 \\pmod 8$（後半本番の補助法$q_0 = 18480 q'$では$7 \\mid 18480$のため採れない、符号確認用の練習例）で具体的に確かめてみよう。$\\bmod\\,7$の非零平方剰余は$1^2 \\equiv 1,\\ 2^2 \\equiv 4,\\ 3^2 \\equiv 2$の$3$個のみであり、$3, 5, 6$は平方非剰余である。よって**$p = 2$では$\\chi_{-7}(2) = \\left(\\frac{2}{7}\\right) = +1$**となる一方、**$p = 3$では$\\chi_{-7}(3) = \\left(\\frac{3}{7}\\right) = -1 = \\left(\\frac{-7}{3}\\right)$**となり、$p = 2$と$p = 3$で符号が逆転する（$p = 11 \\equiv 4 \\pmod 7$でも$\\left(\\frac{-7}{11}\\right) = \\left(\\frac{11}{7}\\right) = +1$が一致する）。後に<!--ref:quadratic-twist-reduction#sec-51-1|第{n}章 §{n}.1-->[第51章 §51.1](./ch51-quadratic-twist-one-sided-reduction.md#sec-51-1)<!--/ref-->で合同条件$\\mathbf{1}_{n \\equiv 1 \\pmod q}$と組む二重フィルタ$\\lambda(n) = \\Lambda(n)\\bigl(1 - \\chi_{-d}(n)\\bigr)\\mathbf{1}_{n \\equiv 1 \\pmod q}$のうち、一方のひねり因子$1 - \\chi_{-7}(n)$にこの$2$と$3$を入れてみると、$p = 2$の冪は$1 - (+1) = 0$で消えるのに対し、$p = 3$の$1$乗では$1 - \\chi_{-7}(3) = 2$となり、さらに平方$9 = 3^2 \\equiv 2 \\pmod 7$では$1 - \\chi_{-7}(9) = 0$と消える（なお同節の練習例$(d, q) = (7, 4)$で合同条件$n \\equiv 1 \\pmod 4$も課した二重フィルタ全体では、$3 \\not\\equiv 1 \\pmod 4$ゆえ$\\lambda(3) = 0$となって$3$自身は残らない）。

::: tip ここを覚えておこう（後の章への伏線）：二次ひねり$\\chi_{-d}$と不活性素数
<!--ref:gauss-sums-functional-eq#cor-48-1|系 {n}.1-->[系 48.1](#cor-48-1)<!--/ref-->の$\\chi_{-d}$（$d \\equiv 7 \\pmod 8$）は、<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->で$\\chi_{-d}(2) = +1$と$L(s, \\chi_{-d})$の関数等式（<!--ref:twisted-theta-functional-eq#sec-49-3|第{n}章 §{n}.3-->[第49章 §49.3](./ch49-twisted-theta-and-dirichlet-functional-equation.md#sec-49-3)<!--/ref-->・<!--ref:twisted-theta-functional-eq#thm-49-1|定理 {n}.1-->[定理 49.1](./ch49-twisted-theta-and-dirichlet-functional-equation.md#thm-49-1)<!--/ref-->）を通じたGRHの片側帰着に使われ、第X部の<!--ch:prime-splitting-quadratic-->[第54章](./ch54-prime-splitting-and-quadratic-laws.md)<!--/ch-->および第XIII〜XV部（<!--ch:cm-theta-behrend..grh-rh-completion-->[第66章](./ch66-cm-theta-and-inert-divisibility.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->）では$\\mathbb{Q}(\\sqrt{-d})$の不活性素数（$\\chi_{-d}(p) = -1$）の判定基準となります。
:::

これで原始指標に対するガウス和の分離公式$G(t, \\chi) = \\overline{\\chi(t)}\\,G(\\chi)$（全$t \\in \\mathbb{Z}$）と二次指標$\\chi_{-d}$の構成が揃った。しかし、次章で$\\chi_4$やいま作った$\\chi_{-7}$のような**奇指標**（$\\chi(-1) = -1$）の関数等式をポアソン和公式から導こうとすると、素朴な和$\\sum_{n \\in \\mathbb{Z}} \\chi(n)e^{-\\pi n^2 t/q}$では$n$と$-n$がすべて打ち消し合って$0$に潰れてしまう。この障害をどう乗り越え、$q = 1$の$\\zeta(s)$と$q > 1$の原始指標$L(s, \\chi)$で何が違うのかを次章（<!--ch:twisted-theta-functional-eq-->[第49章](./ch49-twisted-theta-and-dirichlet-functional-equation.md)<!--/ch-->）で解き明かそう。

---

<a id="sec-48-4"></a>
## §48.4 演習問題

---

<a id="col-48-01"></a>
::: info 章末余白コラム：二次ガウス和の符号決定の初期史
#### 1. 平方から符号を決める難しさ
<!--ref:gauss-sums-functional-eq#sec-48-1|§{n}.1-->[§48.1](#sec-48-1)<!--/ref-->・<!--ref:gauss-sums-functional-eq#sec-48-2|§{n}.2-->[§48.2](#sec-48-2)<!--/ref-->で見た通り、相互法則は複素ガウス和をそのまま剰余へ移すのではなく、有限体版ガウス和$\\mathcal{G}$の$2$乗$\\mathcal{G}^2 = (-1)^{(p - 1)/2}p\\cdot 1_E$とフロベニウス写像による$\\mathcal{G}^\\ell$を比較することで、和の符号を決めずに到達できた。一方、複素ガウス和$G(\\chi_p)$も直交関係から$G(\\chi_p)^2 = (-1)^{(p - 1)/2} p$までは定まるものの、$G(\\chi_p)$自身には$p \\equiv 1 \\pmod 4$で$\\pm\\sqrt{p}$、$p \\equiv 3 \\pmod 4$で$\\pm i\\sqrt{p}$の$2$通りがあり、$2$乗の等式だけでは符号（根数$\\varepsilon(\\chi_p) = \\pm 1$）を決めることができない。

$e(1/p) = \\cos\\frac{2\\pi}{p} + i\\sin\\frac{2\\pi}{p}$は$X^{p - 1} + \\cdots + X + 1 = 0$の代数的には対等な根の$1$つだが、偏角$\\frac{2\\pi}{p}$を固定して初めて符号が決まる（$q = 5$の例は<!--ex:twisted-theta-functional-eq#exr-49-1|第{n}章 問題 {n}.1-->[第49章 問題 49.1](../exercises/ex49.md#exr-49-1)<!--/ex-->）。この根の選び方のもとで、どの奇素数でも$\\varepsilon(\\chi_p) = +1$となることを示すのが符号決定の問題である。

#### 2. 1801年から1811年に至る符号決定の年次
一次論文[\`[Gau1811]\`](../references/bibliography.md#bib-gau1811)および併記された**サミュエル・ジェームズ・パターソン**（Samuel James Patterson）の解説 *Gauß Sums*（Oberwolfach Report No. 26/2001, p. 8）では、次の段階が区別されている。
1. **1801年（予想の提示）**
   主著『算術研究』（*Disquisitiones Arithmeticae*）第356条の時点では予想にとどまっていた。
2. **1805年8月30日（証明の発見）**
   ガウスが符号決定の証明を発見した。
3. **1808年（提出）および1811年（刊行）**
   ゲッティンゲンで提出され、[\`[Gau1811]\`](../references/bibliography.md#bib-gau1811)として刊行された。
:::
`,Ze=`# 第<!--chnum:gauss-sums-functional-eq-->48<!--/chnum-->章 演習問題

<a id="exr-48-1"></a>
### 問題 48.1（計算・証明｜★★☆）
<!--ref:gauss-sums-functional-eq#thm-48-1|第{n}章 §{n}.1 定理 {n}.1-->[第48章 §48.1 定理 48.1](../chapters/ch48-gauss-sums-and-functional-equation.md#thm-48-1)<!--/ref-->（ガウス和の分離公式と絶対値$\\lvert G(\\chi)\\rvert = \\sqrt{q}$）が原始指標を仮定する理由を、非原始指標の具体計算と主指標の一般公式から確かめよ。

1. 法$q = 12$において、<!--ex:dirichlet-characters#exr-44-2|第{n}章 問題 {n}.2-->[第44章 問題 44.2](./ex44.md#exr-44-2)<!--/ex-->で調べた非原始指標$\\chi^{(4)} := \\chi_{0, 12}\\chi_4$（導手$f = 4$）と原始指標$\\chi^{(12)} := \\chi_4\\chi_3$（導手$f = 12$）のそれぞれに対し、ガウス和$G(1, \\chi)$、$\\lvert G(1, \\chi)\\rvert$、および非単元$t = 3$における$G(3, \\chi)$を直接計算し、定理 48.1 (2), (3)の成否を比較せよ。
2. 任意の正整数$q \\in \\mathbb{N}$の主指標$\\chi_{0, q}$に対して、<!--ref:arithmetic-abel#prop-2-1|第{n}章 §{n}.2 命題 {n}.1-->[第2章 §2.2 命題 2.1](../chapters/ch02-arithmetic-and-abel-summation.md#prop-2-1)<!--/ref--> (2)（$\\sum_{d \\mid n}\\mu(d) = \\delta_1(n)$）および<!--ref:gauss-sums-functional-eq#lem-48-1|第{n}章 §{n}.1 補題 {n}.1-->[第48章 §48.1 補題 48.1](../chapters/ch48-gauss-sums-and-functional-equation.md#lem-48-1)<!--/ref-->を用いて

   $$
   G(\\chi_{0, q}) = \\mu(q)
   $$

   を証明せよ。さらに$\\lvert G(\\chi_{0, q})\\rvert = \\sqrt{q}$が成り立つ正整数$q$は$q = 1$のみであることを確かめよ。

::: details ヒント
1. $U_{12}$の$4$元$a = 1, 5, 7, 11$のみが和に残り、$e(7/12) = -e(1/12),\\ e(11/12) = -e(5/12)$を用いて和や差を三角関数でまとめます。
2. $\\chi_{0, q}(a) = \\sum_{d \\mid \\gcd(a, q)} \\mu(d)$と書き直して二重和の順序を入れ替え、内側の和に補題 48.1 を適用します。
:::

::: details 解答
1. $1 \\le a \\le 12$のうち$\\gcd(a, 12) = 1$となるのは$a = 1, 5, 7, 11$の$4$個であり、これ以外の$a$では$\\chi^{(4)}(a) = \\chi^{(12)}(a) = 0$である。各値列は次の通りである。
   - $\\chi^{(4)}$：$a = 1, 5, 7, 11$でそれぞれ$+1, +1, -1, -1$。
   - $\\chi^{(12)}$：$a = 1, 5, 7, 11$でそれぞれ$+1, -1, -1, +1$。

   $e(7/12) = -e(1/12),\\ e(11/12) = -e(5/12)$、および$e(5/12) = -e(-1/12) = -\\overline{e(1/12)}$より

   $$
   \\begin{aligned}
   e\\!\\left(\\frac{1}{12}\\right) + e\\!\\left(\\frac{5}{12}\\right)
   &= e\\!\\left(\\frac{1}{12}\\right) - \\overline{e\\!\\left(\\frac{1}{12}\\right)} \\\\
   &= 2i\\sin\\frac{\\pi}{6} \\\\
   &= i, \\\\
   e\\!\\left(\\frac{1}{12}\\right) - e\\!\\left(\\frac{5}{12}\\right)
   &= e\\!\\left(\\frac{1}{12}\\right) + \\overline{e\\!\\left(\\frac{1}{12}\\right)} \\\\
   &= 2\\cos\\frac{\\pi}{6} \\\\
   &= \\sqrt{3}
   \\end{aligned}
   $$

   が成り立つ。まず**非原始指標$\\chi^{(4)}$**（導手$f = 4 < 12$）について計算すると、

   $$
   \\begin{aligned}
   G(1, \\chi^{(4)})
   &= e\\!\\left(\\frac{1}{12}\\right) + e\\!\\left(\\frac{5}{12}\\right) - e\\!\\left(\\frac{7}{12}\\right) - e\\!\\left(\\frac{11}{12}\\right) \\\\
   &= 2\\Bigl(e\\!\\left(\\frac{1}{12}\\right) + e\\!\\left(\\frac{5}{12}\\right)\\Bigr) \\\\
   &= 2i
   \\end{aligned}
   $$

   となり、$\\lvert G(1, \\chi^{(4)})\\rvert = 2 \\ne \\sqrt{12}$ゆえ定理 48.1 (3)の絶対値公式は成り立たない。さらに非単元$t = 3$（$\\overline{\\chi^{(4)}(3)} = 0$）では、$e(3/12) = i,\\ e(15/12) = i,\\ e(21/12) = -i,\\ e(33/12) = -i$より

   $$
   G(3, \\chi^{(4)}) = i + i - (-i) - (-i) = 4i \\ne 0 = \\overline{\\chi^{(4)}(3)}\\,G(1, \\chi^{(4)})
   $$

   となり、定理 48.1 (2)の分離公式も破綻する。

   次に**原始指標$\\chi^{(12)}$**（導手$f = 12$）について計算すると、

   $$
   \\begin{aligned}
   G(1, \\chi^{(12)})
   &= e\\!\\left(\\frac{1}{12}\\right) - e\\!\\left(\\frac{5}{12}\\right) - e\\!\\left(\\frac{7}{12}\\right) + e\\!\\left(\\frac{11}{12}\\right) \\\\
   &= 2\\Bigl(e\\!\\left(\\frac{1}{12}\\right) - e\\!\\left(\\frac{5}{12}\\right)\\Bigr) \\\\
   &= 2\\sqrt{3}
   \\end{aligned}
   $$

   となって$\\lvert G(1, \\chi^{(12)})\\rvert = 2\\sqrt{3} = \\sqrt{12}$が成り立つ。また非単元$t = 3$では

   $$
   G(3, \\chi^{(12)}) = i - i - (-i) + (-i) = 0 = \\overline{\\chi^{(12)}(3)}\\,G(1, \\chi^{(12)})
   $$

   となり、定理 48.1 (2), (3)がともに成り立つ。

2. すべての整数$a \\in \\mathbb{Z}$に対し$\\chi_{0, q}(a) = \\delta_1(\\gcd(a, q))$であるから、<!--ref:arithmetic-abel#prop-2-1|第{n}章 命題 {n}.1-->[第2章 命題 2.1](../chapters/ch02-arithmetic-and-abel-summation.md#prop-2-1)<!--/ref--> (2)より

   $$
   \\chi_{0, q}(a) = \\sum_{d \\mid \\gcd(a, q)} \\mu(d) = \\sum_{\\substack{d \\mid q \\\\ d \\mid a}} \\mu(d)
   $$

   が成り立つ。これを$G(\\chi_{0, q})$に代入して有限和の順序を交換すると、

   $$
   \\begin{aligned}
   G(\\chi_{0, q})
   &= \\sum_{a=1}^q \\left(\\sum_{\\substack{d \\mid q \\\\ d \\mid a}} \\mu(d)\\right) e\\!\\left(\\frac{a}{q}\\right) \\\\
   &= \\sum_{d \\mid q} \\mu(d) \\sum_{\\substack{1 \\le a \\le q \\\\ d \\mid a}} e\\!\\left(\\frac{a}{q}\\right)
   \\end{aligned}
   $$

   となる。各約数$d \\mid q$に対し$q_d := q/d \\in \\mathbb{N}$とおけば、$1 \\le a \\le q,\\ d \\mid a$なる$a$は$a = md$（$1 \\le m \\le q_d$）と$1$対$1$に対応し$e(a/q) = e(m/q_d)$である。<!--ref:gauss-sums-functional-eq#lem-48-1|第{n}章 補題 {n}.1-->[第48章 補題 48.1](../chapters/ch48-gauss-sums-and-functional-equation.md#lem-48-1)<!--/ref-->を法$q_d$と$m_0 = 1$に適用すると、

   $$
   \\sum_{m=1}^{q_d} e\\!\\left(\\frac{m}{q_d}\\right)
   = \\begin{cases}
   1 & (q_d = 1,\\text{ すなわち } d = q), \\\\
   0 & (q_d \\ge 2,\\text{ すなわち } d < q)
   \\end{cases}
   $$

   となるから、和には$d = q$の項のみが残り、$G(\\chi_{0, q}) = \\mu(q)$が得られる。

   さらに$\\lvert G(\\chi_{0, q})\\rvert = \\lvert\\mu(q)\\rvert \\in \\{0, 1\\}$であるから、$\\lvert G(\\chi_{0, q})\\rvert = \\sqrt{q}$を満たす$q \\in \\mathbb{N}$は$\\sqrt{q} \\le 1$すなわち$q = 1$に限られ、実際$q = 1$では$\\mu(1) = 1 = \\sqrt{1}$が成り立つ。$\\blacksquare$
:::

---

<a id="exr-48-2"></a>
### 問題 48.2（計算・証明｜★★☆）
<!--ref:gauss-sums-functional-eq#thm-48-2|第{n}章 §{n}.2 定理 {n}.2-->[第48章 §48.2 定理 48.2](../chapters/ch48-gauss-sums-and-functional-equation.md#thm-48-2)<!--/ref-->（平方剰余の相互法則・第1補充法則・第2補充法則）を用いて、具体的なルジャンドル記号と$2$次合同式の可解性を決定せよ。

1. $97$および$79$が素数であることを確かめたうえで、整数の初等計算（素数判定・素因数分解・剰余計算）のもと、平方剰余の総当たりを行わずにルジャンドル記号の完全乗法性・周期性（および$\\left(\\frac{1}{p}\\right) = 1$）と定理 48.2 のみを用いて

   $$
   \\left(\\frac{-42}{97}\\right) \\qquad \\text{および} \\qquad \\left(\\frac{37}{79}\\right)
   $$

   の値を求めよ。
2. 任意の奇素数$p \\ne 3$に対して$\\left(\\frac{-3}{p}\\right) = \\left(\\frac{p}{3}\\right)$を定理 48.2 から証明せよ。これを用いて、すべての奇素数$p \\ge 3$（$p = 3$を含む）に対して合同式

   $$
   x^2 + x + 1 \\equiv 0 \\pmod p
   $$

   が整数解$x \\in \\mathbb{Z}$をもつための必要十分条件が「$p = 3$または$p \\equiv 1 \\pmod 3$」であることを示せ。さらに<!--ref:primes-in-progressions#thm-47-1|第{n}章 §{n}.1 定理 {n}.1-->[第47章 §47.1 定理 47.1](../chapters/ch47-nonvanishing-l1-and-dirichlet-theorem.md#thm-47-1)<!--/ref-->（ディリクレの算術級数定理）より、この合同式が解をもつ素数$p$も解をもたない素数$p$もともに無数に存在することを確かめよ。

::: details ヒント
1. $97, 79 < 10^2$ゆえ$2, 3, 5, 7$で割り切れないことを確かめれば素数です。$-42 = -1 \\cdot 2 \\cdot 3 \\cdot 7$と分解し、定理 48.2 の補充法則と相互法則だけで符号を順に決めます。
2. $p \\ge 3$では$\\gcd(4, p) = 1$ゆえ平方完成$(2x + 1)^2 \\equiv -3 \\pmod p$と同値になり、$\\left(\\frac{-3}{p}\\right) = \\left(\\frac{p}{3}\\right)$と算術級数定理を組み合わせます。
:::

::: details 解答
1. $97 < 10^2$および$79 < 10^2$ゆえ、$10$以下の素数$2, 3, 5, 7$による剰余を計算すると、$97 \\equiv 1 \\pmod 2,\\ 1 \\pmod 3,\\ 2 \\pmod 5,\\ 6 \\pmod 7$、$79 \\equiv 1 \\pmod 2,\\ 1 \\pmod 3,\\ 4 \\pmod 5,\\ 2 \\pmod 7$であり、いずれも割り切れないため$97, 79$は奇素数である。

   まず$\\left(\\frac{-42}{97}\\right)$を求める。$-42 = (-1)\\cdot 2\\cdot 3\\cdot 7$と素因数分解し、完全乗法性より

   $$
   \\left(\\frac{-42}{97}\\right) = \\left(\\frac{-1}{97}\\right)\\left(\\frac{2}{97}\\right)\\left(\\frac{3}{97}\\right)\\left(\\frac{7}{97}\\right)
   $$

   とする。$97 \\equiv 1 \\pmod 8$（ゆえに$97 \\equiv 1 \\pmod 4$）であるから、定理 48.2 (1), (2)より$\\left(\\frac{-1}{97}\\right) = 1$かつ$\\left(\\frac{2}{97}\\right) = 1$である。さらに$97 \\equiv 1 \\pmod 4$より定理 48.2 (3)で符号反転は起きず、

   $$
   \\begin{aligned}
   \\left(\\frac{3}{97}\\right) &= \\left(\\frac{97}{3}\\right) = \\left(\\frac{1}{3}\\right) = 1, \\\\
   \\left(\\frac{7}{97}\\right) &= \\left(\\frac{97}{7}\\right) = \\left(\\frac{6}{7}\\right) = \\left(\\frac{-1}{7}\\right) = -1
   \\end{aligned}
   $$

   となる（最後は$7 \\equiv 3 \\pmod 4$に対する定理 48.2 (1)による）。以上を掛けて$\\left(\\frac{-42}{97}\\right) = 1\\cdot 1\\cdot 1\\cdot (-1) = -1$を得る。

   次に$\\left(\\frac{37}{79}\\right)$を求める。$37$は$2, 3, 5$で割り切れず$37 < 7^2$ゆえ素数であり、$37 \\equiv 1 \\pmod 4$であるから定理 48.2 (3)より符号反転はなく、$79 = 2\\cdot 37 + 5$と周期性から

   $$
   \\left(\\frac{37}{79}\\right) = \\left(\\frac{79}{37}\\right) = \\left(\\frac{5}{37}\\right)
   $$

   となる。続いて$5 \\equiv 1 \\pmod 4$ゆえ再び定理 48.2 (3)を適用し、最後に$5 \\equiv 5 \\pmod 8$に対する定理 48.2 (2)（第2補充法則）を用いて

   $$
   \\left(\\frac{5}{37}\\right) = \\left(\\frac{37}{5}\\right) = \\left(\\frac{2}{5}\\right) = -1
   $$

   を得る。したがって$\\left(\\frac{37}{79}\\right) = -1$である。

2. $p \\ne 3$を奇素数とする。定理 48.2 (1), (3)を適用すると、$\\frac{3 - 1}{2} = 1$より

   $$
   \\begin{aligned}
   \\left(\\frac{-3}{p}\\right)
   &= \\left(\\frac{-1}{p}\\right)\\left(\\frac{3}{p}\\right) \\\\
   &= (-1)^{\\frac{p - 1}{2}} \\cdot (-1)^{\\frac{p - 1}{2}\\cdot 1}\\left(\\frac{p}{3}\\right) \\\\
   &= (-1)^{p - 1}\\left(\\frac{p}{3}\\right) \\\\
   &= \\left(\\frac{p}{3}\\right)
   \\end{aligned}
   $$

   が成り立つ（$p - 1$は偶数ゆえ$(-1)^{p - 1} = 1$）。

   次に奇素数$p \\ge 3$に対し、$\\gcd(4, p) = 1$より$x^2 + x + 1 \\equiv 0 \\pmod p$は両辺を$4$倍した平方完成$(2x + 1)^2 \\equiv -3 \\pmod p$と同値であり、さらに$\\gcd(2, p) = 1$ゆえ$x \\mapsto 2x + 1 \\pmod p$の全単射性から$y^2 \\equiv -3 \\pmod p$が解をもつことと同値である。
   - $p = 3$のとき：$y \\equiv 0 \\pmod 3$（$x \\equiv 1 \\pmod 3$）が解であり成立する。
   - $p \\ne 3$のとき：$p \\nmid (-3)$ゆえ$y^2 \\equiv -3 \\pmod p$の可解性は$\\left(\\frac{-3}{p}\\right) = 1$と同値であり、上で示した$\\left(\\frac{-3}{p}\\right) = \\left(\\frac{p}{3}\\right)$より、これは$p \\equiv 1 \\pmod 3$で$+1$、$p \\equiv 2 \\pmod 3$で$-1$である。

   よって奇素数$p \\ge 3$で解をもつ必要十分条件は「$p = 3$または$p \\equiv 1 \\pmod 3$」である。$\\gcd(1, 3) = \\gcd(2, 3) = 1$ゆえ<!--ref:primes-in-progressions#thm-47-1|第{n}章 §{n}.1 定理 {n}.1-->[第47章 §47.1 定理 47.1](../chapters/ch47-nonvanishing-l1-and-dirichlet-theorem.md#thm-47-1)<!--/ref--> (3)（算術級数定理）により、$p \\equiv 1 \\pmod 3$なる素数（すべて奇素数ゆえ解をもつ素数）も$p \\equiv 2 \\pmod 3$なる素数もともに無数に存在し、後者から素数$2$を除いても$p \\equiv 2 \\pmod 3$を満たす奇素数（解をもたない奇素数、したがって解をもたない素数）が無数に存在する。$\\blacksquare$
:::
`,Ue={"fig-48-01":Le};export{Ue as figures,Ze as rawExerciseMarkdown,ze as rawMarkdown};
