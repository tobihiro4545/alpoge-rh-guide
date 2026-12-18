import{r as y,j as e,M as t}from"./index-Ckdvc-NH.js";import"./katex-Dc8nsIP1.js";const W=.2,E=4,de=.01,K=2,$e=2,_e=2,A=Math.log(_e),S=2*Math.PI,V=1e-12,be=.015,J=4096,Re=720,ye=360,ve=-4.5,Ne=[{id:"default",label:"基本（R = 2.00, m = 2）",R:K,m:2},{id:"no-zeros",label:"零点なし（R = 0.50）",R:.5,m:2},{id:"before-dup",label:"a₂ の手前（R = 1.20）",R:1.2,m:2},{id:"on-a2",label:"重複零点上（R = 1.50）",R:1.5,m:2},{id:"near-a2",label:"重複零点直後（R = 1.51）",R:1.51,m:2},{id:"high-mult",label:"3重零点と増大（R = 3.50, m = 3）",R:3.5,m:3}],ke=[{label:"0.50",value:.5},{label:"0.80（|a₁|）",value:.8,isZeroRadius:!0},{label:"1.20",value:1.2},{label:"1.50（|a₂|）",value:1.5,isZeroRadius:!0},{label:"2.00",value:2},{label:"2.50（|a₃|）",value:2.5,isZeroRadius:!0},{label:"3.50",value:3.5}],we={"-":"⁻",0:"⁰",1:"¹",2:"²",3:"³",4:"⁴",5:"⁵",6:"⁶",7:"⁷",8:"⁸",9:"⁹"};function ze(o){return String(o).split("").map(r=>we[r]??r).join("")}function le(o,r,f){return Math.max(r,Math.min(f,o))}function D(o,r=de){const f=Number.isFinite(o)?le(o,W,E):K,l=Math.round(f/r)*r;return le(Number(l.toFixed(2)),W,E)}function Q(o){const r=Math.atan2(1.2,-.9);return[{id:"a1",symbol:"a₁",symbolTex:"a_1",coordTex:"0.8",re:.8,im:0,abs:.8,arg:0,argTex:"= 0",multiplicity:1},{id:"a2",symbol:"a₂",symbolTex:"a_2",coordTex:"-0.9 + 1.2i",re:-.9,im:1.2,abs:1.5,arg:r,argTex:"\\approx 2.21",multiplicity:o},{id:"a3",symbol:"a₃",symbolTex:"a_3",coordTex:"2.5i",re:0,im:2.5,abs:2.5,arg:Math.PI*.5,argTex:"= \\pi/2",multiplicity:1}]}function ae(o,r,f){const l=o*Math.cos(r),j=o*Math.sin(r);let u=A;for(const g of f){const m=Math.hypot(g.re-l,g.im-j);if(m<=1e-14)return null;u+=g.multiplicity*Math.log(m/g.abs)}return u}function fe(o,r,f){let l=Number.NEGATIVE_INFINITY;for(let j=0;j<f;j+=1){const u=S*j/f,g=ae(o,u,r);g!==null&&g>l&&(l=g)}return Number.isFinite(l)?l-A:0}function Le(o,r){let f=0;for(let l=0;l<J;l+=1){const j=S*l/J,u=ae(o,j,r);if(u===null||!Number.isFinite(u))return null;f+=u}return f/J}function ee(o,r){let f=0;for(const l of r)o>l.abs+V&&(f+=l.multiplicity*Math.log(o/l.abs));return f}function Te(o,r){const f=D(o),l=Q(r);let j=null,u=null,g=Number.POSITIVE_INFINITY;for(const w of l){const F=Math.abs(f-w.abs);F<g&&(g=F),F<V?j=w:F<be&&u===null&&(u=w)}let m=0,p=0;const _=[];for(const w of l){const F=f-w.abs;Math.abs(F)<V?(p+=w.multiplicity,_.push({spec:w,relation:"on",contribution:null})):F>0?(m+=w.multiplicity,p+=w.multiplicity,_.push({spec:w,relation:"inside",contribution:w.multiplicity*Math.log(f/w.abs)})):_.push({spec:w,relation:"outside",contribution:0})}const h=ee(f,l),x=fe(f,l,Re);if(j!==null)return{R:f,m:r,zeros:l,logAbsF0:A,hitZero:j,nearZeroPause:null,distToNearestZeroRadius:g,enclosedCount:null,analyticLogSum:null,analyticMean:null,leftLimitCount:m,rightLimitCount:p,continuousLimitLogSum:h,numericMean:null,numericLhs:null,numericGap:null,maxModExcess:x,contributions:_};const k=m,b=h,G=A+b;if(u!==null)return{R:f,m:r,zeros:l,logAbsF0:A,hitZero:null,nearZeroPause:u,distToNearestZeroRadius:g,enclosedCount:k,analyticLogSum:b,analyticMean:G,leftLimitCount:m,rightLimitCount:p,continuousLimitLogSum:h,numericMean:null,numericLhs:null,numericGap:null,maxModExcess:x,contributions:_};const a=Le(f,l),C=a!==null?a-A:null,H=C!==null?Math.abs(C-b):null;return{R:f,m:r,zeros:l,logAbsF0:A,hitZero:null,nearZeroPause:null,distToNearestZeroRadius:g,enclosedCount:k,analyticLogSum:b,analyticMean:G,leftLimitCount:m,rightLimitCount:p,continuousLimitLogSum:h,numericMean:a,numericLhs:C,numericGap:H,maxModExcess:x,contributions:_}}function Ge(o){const r=Q(o),f=Q(1),l=[],j=95;for(let g=0;g<=j;g+=1)l.push(Number((W+(E-W)*g/j).toFixed(4)));for(const g of[.8,1.5,2.5])l.push(g);l.sort((g,m)=>g-m);const u=[];for(let g=0;g<l.length;g+=1){if(g>0&&l[g]-l[g-1]<1e-4)continue;const m=l[g];u.push({R:m,jensenExact:ee(m,r),jensenBaseM1:ee(m,f),maxModExcess:fe(m,r,ye)})}return u}function Me(o,r,f){const l=[];for(let h=0;h<=240;h+=1)l.push(S*h/240);const u=[8e-4,.002,.005,.012,.028,.06,.12];for(const h of r){const x=h.arg===0?[0,S]:[h.arg];for(const k of x){l.push(k);for(const b of u)k-b>0&&k-b<S&&l.push(k-b),k+b>0&&k+b<S&&l.push(k+b)}}l.sort((h,x)=>h-x);const g=f===null?[]:f.arg===0?[0,S]:[f.arg],m=[];let p=[],_=A+1.5;for(let h=0;h<l.length;h+=1){if(h>0&&l[h]-l[h-1]<1e-6)continue;const x=l[h];if(g.some(G=>Math.abs(x-G)<5e-4)){p.length>=2&&m.push(p),p=[];continue}const b=ae(o,x,r);if(b===null||!Number.isFinite(b)){p.length>=2&&m.push(p),p=[];continue}b>_&&(_=b),p.push({x,y:b})}return p.length>=2&&m.push(p),{branches:m,rawMax:_}}function Ce(o,r,f,l){const j=[],u=[];for(const m of o){let p=!1;for(let _=0;_<m.length-1;_+=1){const h=m[_],x=m[_+1],k=h.y>=r,b=x.y>=r;if(!k&&!b){p=!1;continue}let G=h,a=x;if(!k&&b){const $=(r-h.y)/(x.y-h.y);G={x:h.x+$*(x.x-h.x),y:r},u.push(G.x),p=!1}else if(k&&!b){const $=(r-h.y)/(x.y-h.y);a={x:h.x+$*(x.x-h.x),y:r},u.push(a.x)}const C=f(G.x),H=l(G.y),w=f(a.x),F=l(a.y);p||j.push(`M ${C.toFixed(2)} ${H.toFixed(2)}`),j.push(`L ${w.toFixed(2)} ${F.toFixed(2)}`),p=b}}const g=[];for(const m of u){const p=f(m);g.every(_=>Math.abs(f(_)-p)>=10)&&g.push(m)}return{pathD:j.join(" "),bottomExits:g}}function M(o,r=5){if(!Number.isFinite(o))return"—";const f=.5*Math.pow(10,-r),l=Math.abs(o)<f?0:o;return`${l<0?"−":""}${Math.abs(l).toFixed(r)}`}function Fe(o){if(!Number.isFinite(o))return"—";if(o===0)return"0";if(o<1e-14)return"< 10⁻¹⁴";if(o<1e-4){const r=Math.floor(Math.log10(o));return`${(o/Math.pow(10,r)).toFixed(2)} × 10${ze(r)}`}return o.toFixed(5)}function U(o){if(Math.abs(o)<1e-9)return"0";const r=o<0?"−":"",f=Math.abs(o);return Math.abs(f-Math.round(f))<1e-6?`${r}${Math.round(f)}`:`${r}${f.toFixed(1)}`}function oe(o){const r=o*180/Math.PI;return Math.abs(r-Math.round(r))<1e-6?`${Math.round(r)}°`:`${r.toFixed(1)}°`}function me(o,r,f){const l=r-o;if(l<=0||!Number.isFinite(l))return[0];const j=l/Math.max(2,f-1),u=Math.pow(10,Math.floor(Math.log10(j))),g=j/u;let m;g<=1.2?m=1*u:g<=2.2?m=2*u:g<=3.5?m=2.5*u:g<=7?m=5*u:m=10*u;const p=Math.ceil(o/m-1e-9)*m,_=[];for(let h=p;h<=r+m*1e-6;h+=m)_.push(Math.abs(h)<m*1e-6?0:Number(h.toFixed(6)));return _}function X(o,r,f,l,j){const u=o.filter(p=>{const _=r(p);return Number.isFinite(_)&&_>=l&&_<=j}),g=[],m=u.find(p=>Math.abs(p)<1e-9);m!==void 0&&g.push(m);for(const p of u){if(m!==void 0&&Math.abs(p)<1e-9)continue;const _=r(p);g.every(h=>Math.abs(r(h)-_)>=f)&&g.push(p)}return g.sort((p,_)=>p-_),g}function ce(o,r){const[f,l]=y.useState(r);return y.useEffect(()=>{const j=o.current;if(!j)return;const u=m=>{m>0&&l(m)};if(u(j.getBoundingClientRect().width),typeof ResizeObserver>"u"){const m=()=>u(j.getBoundingClientRect().width);return window.addEventListener("resize",m),()=>window.removeEventListener("resize",m)}const g=new ResizeObserver(m=>{for(const p of m)u(p.contentRect.width)});return g.observe(j),()=>g.disconnect()},[o]),f}function Ze(){const o=y.useId(),r=y.useRef(null),f=y.useRef(null),l=y.useRef(null),j=y.useRef(!1),u=ce(r,360),g=ce(f,360),m=u<360,p=g<360,[_,h]=y.useState(K),[x,k]=y.useState($e),[b,G]=y.useState("growth"),a=y.useMemo(()=>Te(_,x),[_,x]),C=y.useMemo(()=>Ge(x),[x]),H=y.useCallback(()=>{h(K),k($e),G("growth")},[]),w=y.useCallback(n=>{h(n.R),k(n.m)},[]),F=y.useCallback(n=>Math.abs(_-n.R)<1e-6&&x===n.m,[_,x]),$=y.useMemo(()=>{const n=m?{W:300,H:274,padL:38,padR:14,padT:16,padB:34,tickFs:11,labelFs:11.5}:{W:396,H:326,padL:44,padR:16,padT:18,padB:38,tickFs:11.5,labelFs:12},i=n.W-n.padL-n.padR,d=n.H-n.padT-n.padB,z=Math.min(i,d)/(2*4.35),L=i/(2*z),N=d/(2*z),T=-L,Z=N,P=v=>n.padL+(v-T)*z,B=v=>n.padT+(Z-v)*z,I=X([-4,-3,-2,-1,0,1,2,3,4],P,m?34:42,n.padL+8,n.padL+i-8),q=X([-4,-3,-2,-1,0,1,2,3,4],B,m?28:34,n.padT+8,n.padT+d-8);return{dims:n,plotW:i,plotH:d,minX:T,maxY:Z,scale:z,mapX:P,mapY:B,xTicks:I,yTicks:q,cx:P(0),cy:B(0),rPx:a.R*z}},[m,a.R]),Y=y.useCallback((n,i)=>{const d=l.current;if(!d)return;const R=d.getBoundingClientRect();if(R.width<=0||R.height<=0)return;const z=(n-R.left)/R.width*$.dims.W,L=(i-R.top)/R.height*$.dims.H,N=$.minX+(z-$.dims.padL)/$.scale,T=$.maxY-(L-$.dims.padT)/$.scale;h(D(Math.hypot(N,T),.02))},[$]),ge=y.useCallback(n=>{j.current=!0,n.currentTarget.setPointerCapture(n.pointerId),Y(n.clientX,n.clientY)},[Y]),he=y.useCallback(n=>{j.current&&Y(n.clientX,n.clientY)},[Y]),ne=y.useCallback(n=>{j.current=!1,n.currentTarget.hasPointerCapture(n.pointerId)&&n.currentTarget.releasePointerCapture(n.pointerId)},[]),pe=y.useCallback(n=>{const i=n.shiftKey?.01:.05;n.key==="ArrowRight"||n.key==="ArrowUp"?(n.preventDefault(),h(d=>D(d+i))):n.key==="ArrowLeft"||n.key==="ArrowDown"?(n.preventDefault(),h(d=>D(d-i))):n.key==="PageUp"?(n.preventDefault(),h(d=>D(d+.5))):n.key==="PageDown"?(n.preventDefault(),h(d=>D(d-.5))):n.key==="Home"?(n.preventDefault(),h(W)):n.key==="End"&&(n.preventDefault(),h(E))},[]),s=y.useMemo(()=>{const n=p?{W:300,H:256,padL:44,padR:14,padT:18,padB:36,tickFs:11,labelFs:11.5}:{W:396,H:310,padL:50,padR:16,padT:20,padB:40,tickFs:11.5,labelFs:12},i=n.W-n.padL-n.padR,d=n.H-n.padT-n.padB;let R=5.5;for(const v of C)v.maxModExcess>R&&(R=v.maxModExcess),v.jensenExact>R&&(R=v.jensenExact);const z=-.3,L=Math.ceil(R+.5),N=v=>n.padL+(v-W)/(E-W)*i,T=v=>n.padT+(L-v)/(L-z)*d,Z=X([.5,1,1.5,2,2.5,3,3.5,4],N,p?34:42,n.padL+6,n.padL+i-6),P=X(me(0,L,p?5:6),T,26,n.padT+8,n.padT+d-8),B=C.map((v,O)=>`${O===0?"M":"L"} ${N(v.R).toFixed(2)} ${T(v.jensenExact).toFixed(2)}`).join(" "),I=C.map((v,O)=>`${O===0?"M":"L"} ${N(v.R).toFixed(2)} ${T(v.jensenBaseM1).toFixed(2)}`).join(" "),q=C.map((v,O)=>`${O===0?"M":"L"} ${N(v.R).toFixed(2)} ${T(v.maxModExcess).toFixed(2)}`).join(" ");return{dims:n,plotW:i,plotH:d,yMin:z,yMax:L,mapX:N,mapY:T,xTicks:Z,yTicks:P,jensenPath:B,baseM1Path:I,maxModPath:q}},[p,C]),c=y.useMemo(()=>{const n=p?{W:300,H:256,padL:44,padR:14,padT:18,padB:36,tickFs:11,labelFs:11.5}:{W:396,H:310,padL:50,padR:16,padT:20,padB:40,tickFs:11.5,labelFs:12},i=n.W-n.padL-n.padR,d=n.H-n.padT-n.padB,{branches:R,rawMax:z}=Me(a.R,a.zeros,a.hitZero),L=ve,N=Math.max(3.5,Math.ceil(z+.6)),T=q=>n.padL+q/S*i,Z=q=>n.padT+(N-q)/(N-L)*d,P=X(me(L,N,p?5:6),Z,26,n.padT+8,n.padT+d-8),{pathD:B,bottomExits:I}=Ce(R,L,T,Z);return{dims:n,plotW:i,plotH:d,yMin:L,yMax:N,mapX:T,mapY:Z,yTicks:P,pathD:B,bottomExits:I}},[p,a.R,a.zeros,a.hitZero]),te=`${o}-jf-plane`,se=`${o}-jf-growth`,ie=`${o}-jf-integrand`,re=`${o}-jf-r`,xe=a.hitZero!==null?"is-warn":a.nearZeroPause!==null?"is-amber":"is-ok",ue=a.hitZero!==null?`境界上 R = ${a.hitZero.abs.toFixed(2)}（${a.hitZero.symbol} 上・一般形(2)）`:a.nearZeroPause!==null&&a.enclosedCount!==null?`${a.nearZeroPause.symbol} 近傍（数値積分休止・円内 ${a.enclosedCount} 個）`:a.enclosedCount!==null?`円内零点 ${a.enclosedCount} 個（重複度込み・通常評価）`:"計算不可",je=x===1?"f_1(z) = 2\\left(1 - \\frac{z}{0.8}\\right)\\left(1 - \\frac{z}{-0.9+1.2i}\\right)\\left(1 - \\frac{z}{2.5i}\\right)":`f_${x}(z) = 2\\left(1 - \\frac{z}{0.8}\\right)\\left(1 - \\frac{z}{-0.9+1.2i}\\right)^${x}\\left(1 - \\frac{z}{2.5i}\\right)`;return e.jsxs("section",{className:"jf-fig","aria-label":"対話型図解 15.1：イェンセンの公式と零点密度・増大度の釣り合い",children:[e.jsxs("div",{className:"jf-head",children:[e.jsx("h4",{className:"jf-title",children:"対話型図解 15.1：イェンセンの公式と零点密度・増大度の釣り合い"}),e.jsxs("p",{className:"jf-sub",children:["重複度を変更できる零点 ",e.jsx(t,{tex:"a_2"})," を持つ多項式 ",e.jsx(t,{tex:"f = f_m"}),"（",e.jsx(t,{tex:"f_m(0) = 2 \\ne 0"}),"）で、円周 ",e.jsx(t,{tex:"\\lvert z\\rvert = R"})," を広げながらイェンセンの公式（定理 15.2）と上界"," ",e.jsx(t,{tex:"\\log M(R) - \\log\\lvert f(0)\\rvert"}),"（",e.jsx(t,{tex:"M(R) = \\max_{\\lvert z\\rvert = R}\\lvert f_m(z)\\rvert"}),"）を観察します。この図では定理 15.2 の式を移項し、左辺を（円周対数平均）",e.jsx(t,{tex:"-\\log\\lvert f(0)\\rvert"}),"、右辺を円内の零点（重複度込み）の対数和"," ",e.jsx(t,{tex:"\\sum_{\\lvert a_k\\rvert < R}\\log(R/\\lvert a_k\\rvert)"})," とします。"]})]}),e.jsxs("div",{className:"jf-toolbar",children:[e.jsxs("div",{className:"jf-toolbar-top",children:[e.jsx("span",{className:"jf-toolbar-label",children:"すぐ試せる例"}),e.jsxs("div",{className:"jf-toolbar-actions",children:[e.jsx("span",{className:`jf-status-pill ${xe}`,children:ue}),e.jsx("button",{type:"button",className:"jf-chip-btn is-reset",onClick:H,children:"初期値へ戻す"})]})]}),e.jsx("div",{className:"jf-btn-row",role:"group","aria-label":"イェンセンの公式の代表例",children:Ne.map(n=>{const i=F(n);return e.jsx("button",{type:"button",className:`jf-chip-btn${i?" is-active":""}`,"aria-pressed":i,onClick:()=>w(n),children:n.label},n.id)})})]}),e.jsxs("div",{className:"jf-panels-grid",children:[e.jsxs("div",{className:"jf-plot-card",children:[e.jsxs("div",{className:"jf-plot-head",children:[e.jsxs("span",{className:"jf-plot-heading",children:["複素 ",e.jsx(t,{tex:"z"})," 平面：零点配置と円周 ",e.jsx(t,{tex:"\\lvert z\\rvert = R"})]}),e.jsx("span",{className:"jf-plot-note",children:"ドラッグ／矢印キーで半径調整"})]}),e.jsx("div",{ref:r,className:"jf-svg-wrap",children:e.jsxs("svg",{ref:l,className:"jf-svg is-interactive",viewBox:`0 0 ${$.dims.W} ${$.dims.H}`,tabIndex:0,role:"application","aria-label":`複素 z 平面上の零点配置と半径 R = ${a.R.toFixed(2)} の円周。${a.hitZero!==null?`円周が零点 ${a.hitZero.symbol}（重複度 ${a.hitZero.multiplicity}）上を通ります。基本形(1)の仮定外ですが、広義積分を用いる一般形(2)が有効です（通常の数値積分は行いません）。`:a.nearZeroPause!==null&&a.enclosedCount!==null?`零点 ${a.nearZeroPause.symbol} の近傍のため通常の数値積分のみ休止していますが、基本形(1)は有効で円内零点は重複度込みで ${a.enclosedCount} 個です。`:a.enclosedCount!==null?`円内の零点は重複度込みで ${a.enclosedCount} 個です。`:""}ドラッグまたは矢印キー（Shift で 0.01、PageUp・PageDown で 0.50、Home・End）で半径 R を変更できます。`,onPointerDown:ge,onPointerMove:he,onPointerUp:ne,onPointerCancel:ne,onKeyDown:pe,children:[e.jsx("defs",{children:e.jsx("clipPath",{id:te,children:e.jsx("rect",{x:$.dims.padL,y:$.dims.padT,width:$.plotW,height:$.plotH})})}),e.jsx("rect",{x:$.dims.padL,y:$.dims.padT,width:$.plotW,height:$.plotH,fill:"var(--bg-sub)"}),$.xTicks.map(n=>{const i=$.mapX(n),d=n===0;return e.jsxs("g",{children:[e.jsx("line",{x1:i,y1:$.dims.padT,x2:i,y2:$.dims.padT+$.plotH,stroke:d?"var(--jf-axis)":"var(--jf-grid)",strokeWidth:d?"1.2":"1"}),e.jsx("text",{x:i,y:$.dims.padT+$.plotH+15,textAnchor:"middle",fontSize:$.dims.tickFs,className:"jf-svg-math",fill:"var(--text-sub)",children:U(n)})]},`px-${n}`)}),$.yTicks.map(n=>{const i=$.mapY(n),d=n===0;return e.jsxs("g",{children:[e.jsx("line",{x1:$.dims.padL,y1:i,x2:$.dims.padL+$.plotW,y2:i,stroke:d?"var(--jf-axis)":"var(--jf-grid)",strokeWidth:d?"1.2":"1"}),e.jsx("text",{x:$.dims.padL-7,y:i+4,textAnchor:"end",fontSize:$.dims.tickFs,className:"jf-svg-math",fill:"var(--text-sub)",children:U(n)})]},`py-${n}`)}),e.jsxs("g",{clipPath:`url(#${te})`,children:[a.zeros.map(n=>e.jsx("circle",{cx:$.cx,cy:$.cy,r:n.abs*$.scale,fill:"none",stroke:"var(--jf-muted)",strokeWidth:"1",strokeDasharray:"2,3",opacity:"0.55"},`ref-${n.id}`)),e.jsx("circle",{cx:$.cx,cy:$.cy,r:$.rPx,fill:a.hitZero!==null?"var(--jf-warn-soft)":a.nearZeroPause!==null?"var(--jf-amber-soft)":"var(--jf-primary-soft)",stroke:a.hitZero!==null?"var(--jf-warn)":a.nearZeroPause!==null?"var(--jf-amber)":"var(--jf-primary)",strokeWidth:"2.3",strokeDasharray:a.hitZero!==null?"6,4":void 0}),e.jsx("circle",{cx:$.cx,cy:$.cy,r:"3.5",fill:"var(--bg-main)",stroke:"var(--text-main)",strokeWidth:"1.8"}),a.contributions.map(({spec:n,relation:i})=>{const d=$.mapX(n.re),R=$.mapY(n.im),z=n.multiplicity>=2,L=i==="on",N=i==="inside",T=n.id==="a1"?d+8:n.id==="a2"?d-11:d+10,Z=n.id==="a1"||n.id==="a2"?R-9:R+4,P=n.id==="a2"?"end":"start",B=z&&!m?`${n.symbol} (×${n.multiplicity})`:n.symbol;return e.jsxs("g",{children:[L?e.jsxs(e.Fragment,{children:[e.jsx("circle",{cx:d,cy:R,r:z?"11.5":"9.5",fill:"var(--jf-warn-soft)",stroke:"var(--jf-warn)",strokeWidth:"1.7",strokeDasharray:"3,2"}),e.jsx("line",{x1:d-4.8,y1:R-4.8,x2:d+4.8,y2:R+4.8,stroke:"var(--jf-warn)",strokeWidth:"2.3",strokeLinecap:"round"}),e.jsx("line",{x1:d-4.8,y1:R+4.8,x2:d+4.8,y2:R-4.8,stroke:"var(--jf-warn)",strokeWidth:"2.3",strokeLinecap:"round"})]}):e.jsxs(e.Fragment,{children:[z&&e.jsx("circle",{cx:d,cy:R,r:"8.5",fill:"none",stroke:N?"var(--jf-secondary)":"var(--jf-muted)",strokeWidth:N?"1.8":"1.4",strokeDasharray:n.multiplicity===3?"3,2":void 0}),e.jsx("circle",{cx:d,cy:R,r:"4.6",fill:N?"var(--jf-secondary)":"var(--bg-main)",stroke:N?"var(--jf-secondary)":"var(--jf-muted)",strokeWidth:"2"})]}),e.jsx("text",{x:T,y:Z,textAnchor:P,fontSize:m?11:11.5,fontWeight:"700",className:"jf-svg-math",fill:L?"var(--jf-warn)":N?"var(--jf-secondary)":"var(--text-sub)",children:B})]},`zero-${n.id}`)})]}),e.jsx("rect",{x:$.dims.padL,y:$.dims.padT,width:$.plotW,height:$.plotH,fill:"none",stroke:"var(--text-sub)",strokeWidth:"1.1"}),e.jsx("text",{x:$.dims.padL+$.plotW*.5,y:$.dims.H-4,textAnchor:"middle",fontSize:$.dims.labelFs,className:"jf-svg-math",fill:"var(--text-sub)",children:"Re(z)"}),e.jsx("text",{x:12,y:$.dims.padT+$.plotH*.5,textAnchor:"middle",fontSize:$.dims.labelFs,className:"jf-svg-math",fill:"var(--text-sub)",transform:`rotate(-90 12 ${$.dims.padT+$.plotH*.5})`,children:"Im(z)"})]})}),e.jsx("p",{className:`jf-mini-hint${a.hitZero!==null?" is-warn":a.nearZeroPause!==null?"":" is-info"}`,children:a.hitZero!==null?e.jsxs(e.Fragment,{children:["円周が零点 ",e.jsx(t,{tex:a.hitZero.symbolTex}),"（重複度"," ",e.jsx(t,{tex:`${a.hitZero.multiplicity}`}),"）上を通ります。基本形(1)の仮定外ですが、偏角"," ",e.jsx(t,{tex:`\\theta ${a.hitZero.argTex}`}),"（",oe(a.hitZero.arg),"）での対数特異性は可積分で、広義積分を用いる一般形(2)が有効です（通常の数値積分は行いません）。"]}):a.nearZeroPause!==null&&a.enclosedCount!==null?e.jsxs(e.Fragment,{children:["零点 ",e.jsx(t,{tex:a.nearZeroPause.symbolTex}),"（",e.jsx(t,{tex:`\\lvert ${a.nearZeroPause.symbolTex}\\rvert = ${a.nearZeroPause.abs.toFixed(2)}`}),"）に近接（差 ",e.jsx(t,{tex:a.distToNearestZeroRadius.toFixed(2)}),"）しているため、誤差を避けて通常の数値積分のみを休止しています。境界上ではないため定理 15.2 の基本形(1)はそのまま有効です。"]}):e.jsxs(e.Fragment,{children:["点線円は零点半径 ",e.jsx(t,{tex:"0.80,\\ 1.50,\\ 2.50"})," です。",e.jsx(t,{tex:"a_2 = -0.9 + 1.2i"})," は現在"," ",x>=2?e.jsxs(e.Fragment,{children:[e.jsx(t,{tex:`m = ${x}`})," 重零点（二重リング表示）"]}):e.jsxs(e.Fragment,{children:["単零点（",e.jsx(t,{tex:"m = 1"}),"）"]}),"で、原点では ",e.jsx(t,{tex:"f(0) = 2 \\ne 0"})," です。"]})}),e.jsxs("div",{className:"jf-legend","aria-label":"複素 z 平面の凡例",children:[e.jsxs("span",{className:"jf-legend-item",children:[e.jsx("span",{className:"jf-swatch-line",style:{backgroundColor:"var(--jf-primary)"},"aria-hidden":"true"}),e.jsxs("span",{children:["円周 ",e.jsx(t,{tex:"\\lvert z\\rvert = R"})]})]}),e.jsxs("span",{className:"jf-legend-item",children:[e.jsx("span",{className:"jf-swatch-dot",style:{backgroundColor:"var(--jf-secondary)"},"aria-hidden":"true"}),e.jsx("span",{children:"円内の零点"})]}),e.jsxs("span",{className:"jf-legend-item",children:[e.jsx("span",{className:"jf-swatch-double",style:{color:"var(--jf-secondary)"},"aria-hidden":"true"}),e.jsxs("span",{children:["重複零点（",e.jsx(t,{tex:"m \\ge 2"}),"）"]})]}),e.jsxs("span",{className:"jf-legend-item",children:[e.jsx("span",{className:"jf-swatch-ring",style:{color:"var(--jf-muted)"},"aria-hidden":"true"}),e.jsx("span",{children:"円外の零点"})]}),e.jsxs("span",{className:"jf-legend-item",children:[e.jsx("span",{className:"jf-swatch-cross","aria-hidden":"true",children:"×"}),e.jsx("span",{children:"円周上の零点（対数特異点）"})]})]})]}),e.jsxs("div",{className:"jf-plot-card",children:[e.jsxs("div",{className:"jf-plot-head",children:[e.jsx("span",{className:"jf-plot-heading",children:b==="growth"?e.jsxs(e.Fragment,{children:["半径 ",e.jsx(t,{tex:"R"})," と対数和・増大度の比較"]}):e.jsxs(e.Fragment,{children:["円周上の被積分関数 ",e.jsx(t,{tex:"\\log\\lvert f(Re^{i\\theta})\\rvert"})]})}),e.jsxs("div",{className:"jf-segmented",role:"group","aria-label":"右グラフの表示切替",children:[e.jsx("button",{type:"button",className:`jf-segmented-btn${b==="growth"?" is-active":""}`,"aria-pressed":b==="growth",onClick:()=>G("growth"),children:"増大と対数和"}),e.jsx("button",{type:"button",className:`jf-segmented-btn${b==="integrand"?" is-active":""}`,"aria-pressed":b==="integrand",onClick:()=>G("integrand"),children:"円周の被積分関数"})]})]}),e.jsx("div",{ref:f,className:"jf-svg-wrap",children:b==="growth"?e.jsxs("svg",{className:"jf-svg",viewBox:`0 0 ${s.dims.W} ${s.dims.H}`,role:"img","aria-label":`半径 R に対するイェンセンの公式の右辺対数和、標本最大値による対数和の上界の近似、および現在半径 R = ${a.R.toFixed(2)} の位置を示すグラフ。`,children:[e.jsx("defs",{children:e.jsx("clipPath",{id:se,children:e.jsx("rect",{x:s.dims.padL,y:s.dims.padT,width:s.plotW,height:s.plotH})})}),e.jsx("rect",{x:s.dims.padL,y:s.dims.padT,width:s.plotW,height:s.plotH,fill:"var(--bg-sub)"}),s.xTicks.map(n=>{const i=s.mapX(n);return e.jsxs("g",{children:[e.jsx("line",{x1:i,y1:s.dims.padT,x2:i,y2:s.dims.padT+s.plotH,stroke:"var(--jf-grid)",strokeWidth:"1"}),e.jsx("text",{x:i,y:s.dims.padT+s.plotH+15,textAnchor:"middle",fontSize:s.dims.tickFs,className:"jf-svg-math",fill:"var(--text-sub)",children:U(n)})]},`gx-${n}`)}),s.yTicks.map(n=>{const i=s.mapY(n),d=n===0;return e.jsxs("g",{children:[e.jsx("line",{x1:s.dims.padL,y1:i,x2:s.dims.padL+s.plotW,y2:i,stroke:d?"var(--jf-axis)":"var(--jf-grid)",strokeWidth:d?"1.2":"1"}),e.jsx("text",{x:s.dims.padL-7,y:i+4,textAnchor:"end",fontSize:s.dims.tickFs,className:"jf-svg-math",fill:"var(--text-sub)",children:U(n)})]},`gy-${n}`)}),e.jsxs("g",{clipPath:`url(#${se})`,children:[a.zeros.map(n=>{const i=s.mapX(n.abs),d=a.hitZero!==null&&a.hitZero.id===n.id;return e.jsx("line",{x1:i,y1:s.dims.padT,x2:i,y2:s.dims.padT+s.plotH,stroke:d?"var(--jf-warn)":"var(--jf-muted)",strokeWidth:d?"1.6":"1.1",strokeDasharray:"3,3",opacity:d?"0.95":"0.65"},`gz-${n.id}`)}),x>1&&e.jsx("path",{d:s.baseM1Path,fill:"none",stroke:"var(--jf-muted)",strokeWidth:"1.6",strokeDasharray:"2,3"}),e.jsx("path",{d:s.maxModPath,fill:"none",stroke:"var(--jf-primary)",strokeWidth:"2",strokeDasharray:"6,4"}),e.jsx("path",{d:s.jensenPath,fill:"none",stroke:"var(--jf-secondary)",strokeWidth:"2.5"}),e.jsx("line",{x1:s.mapX(a.R),y1:s.dims.padT,x2:s.mapX(a.R),y2:s.dims.padT+s.plotH,stroke:a.hitZero!==null?"var(--jf-warn)":a.nearZeroPause!==null?"var(--jf-amber)":"var(--jf-rose)",strokeWidth:"1.5",strokeDasharray:"4,3"}),e.jsx("rect",{x:s.mapX(a.R)-3.8,y:s.mapY(a.maxModExcess)-3.8,width:"7.6",height:"7.6",fill:"var(--bg-main)",stroke:"var(--jf-primary)",strokeWidth:"2"}),a.hitZero!==null?e.jsx("circle",{cx:s.mapX(a.R),cy:s.mapY(a.continuousLimitLogSum),r:"5.5",fill:"var(--bg-main)",stroke:"var(--jf-warn)",strokeWidth:"2.3"}):a.numericLhs!==null?e.jsx("polygon",{points:`${s.mapX(a.R)},${s.mapY(a.numericLhs)-6} ${s.mapX(a.R)+6},${s.mapY(a.numericLhs)} ${s.mapX(a.R)},${s.mapY(a.numericLhs)+6} ${s.mapX(a.R)-6},${s.mapY(a.numericLhs)}`,fill:"var(--jf-rose)",stroke:"var(--bg-main)",strokeWidth:"1.4"}):a.analyticLogSum!==null&&e.jsx("circle",{cx:s.mapX(a.R),cy:s.mapY(a.analyticLogSum),r:"4.8",fill:"var(--jf-amber)",stroke:"var(--bg-main)",strokeWidth:"1.5"})]}),e.jsx("rect",{x:s.dims.padL,y:s.dims.padT,width:s.plotW,height:s.plotH,fill:"none",stroke:"var(--text-sub)",strokeWidth:"1.1"}),e.jsx("text",{x:s.dims.padL+s.plotW*.5,y:s.dims.H-4,textAnchor:"middle",fontSize:s.dims.labelFs,className:"jf-svg-math",fill:"var(--text-sub)",children:"半径 R"}),e.jsx("text",{x:12,y:s.dims.padT+s.plotH*.5,textAnchor:"middle",fontSize:s.dims.labelFs,className:"jf-svg-math",fill:"var(--text-sub)",transform:`rotate(-90 12 ${s.dims.padT+s.plotH*.5})`,children:"対数差"})]}):e.jsxs("svg",{className:"jf-svg",viewBox:`0 0 ${c.dims.W} ${c.dims.H}`,role:"img","aria-label":`半径 R = ${a.R.toFixed(2)} の円周上における被積分関数 log|f(R e^{iθ})| と水平基準線 log|f(0)| のグラフ。${a.hitZero!==null?`零点 ${a.hitZero.symbol} の偏角で負の無限大へ発散する対数特異性がありますが、広義積分は絶対収束します（通常の数値積分は行いません）。`:a.nearZeroPause!==null?`零点 ${a.nearZeroPause.symbol} の近傍のため通常の数値積分と緑の平均線を休止しています。`:""}`,children:[e.jsx("defs",{children:e.jsx("clipPath",{id:ie,children:e.jsx("rect",{x:c.dims.padL,y:c.dims.padT,width:c.plotW,height:c.plotH})})}),e.jsx("rect",{x:c.dims.padL,y:c.dims.padT,width:c.plotW,height:c.plotH,fill:"var(--bg-sub)"}),[{val:0,label:"0"},{val:Math.PI*.5,label:"π/2"},{val:Math.PI,label:"π"},{val:Math.PI*1.5,label:"3π/2"},{val:S,label:"2π"}].map(n=>{const i=c.mapX(n.val);return e.jsxs("g",{children:[e.jsx("line",{x1:i,y1:c.dims.padT,x2:i,y2:c.dims.padT+c.plotH,stroke:"var(--jf-grid)",strokeWidth:"1"}),e.jsx("text",{x:i,y:c.dims.padT+c.plotH+15,textAnchor:"middle",fontSize:c.dims.tickFs,className:"jf-svg-math",fill:"var(--text-sub)",children:n.label})]},`tx-${n.label}`)}),c.yTicks.map(n=>{const i=c.mapY(n),d=n===0;return e.jsxs("g",{children:[e.jsx("line",{x1:c.dims.padL,y1:i,x2:c.dims.padL+c.plotW,y2:i,stroke:d?"var(--jf-axis)":"var(--jf-grid)",strokeWidth:d?"1.2":"1"}),e.jsx("text",{x:c.dims.padL-7,y:i+4,textAnchor:"end",fontSize:c.dims.tickFs,className:"jf-svg-math",fill:"var(--text-sub)",children:U(n)})]},`ty-${n}`)}),e.jsxs("g",{clipPath:`url(#${ie})`,children:[a.hitZero!==null&&(a.hitZero.arg===0?[0,S]:[a.hitZero.arg]).map((n,i)=>e.jsx("line",{x1:c.mapX(n),y1:c.dims.padT,x2:c.mapX(n),y2:c.dims.padT+c.plotH,stroke:"var(--jf-warn)",strokeWidth:"1.7",strokeDasharray:"4,3"},`sing-${i}`)),e.jsx("line",{x1:c.dims.padL,y1:c.mapY(a.logAbsF0),x2:c.dims.padL+c.plotW,y2:c.mapY(a.logAbsF0),stroke:"var(--jf-muted)",strokeWidth:"1.8",strokeDasharray:"5,4"}),a.numericMean!==null&&e.jsx("line",{x1:c.dims.padL,y1:c.mapY(a.numericMean),x2:c.dims.padL+c.plotW,y2:c.mapY(a.numericMean),stroke:"var(--jf-secondary)",strokeWidth:"2.1"}),e.jsx("path",{d:c.pathD,fill:"none",stroke:"var(--jf-primary)",strokeWidth:"2.2"}),c.bottomExits.map((n,i)=>{const d=c.mapX(n),R=c.dims.padT+c.plotH-2;return e.jsx("polygon",{points:`${d.toFixed(1)},${R.toFixed(1)} ${(d-4.5).toFixed(1)},${(R-7).toFixed(1)} ${(d+4.5).toFixed(1)},${(R-7).toFixed(1)}`,fill:"var(--jf-warn)"},`bex-${i}`)})]}),e.jsx("rect",{x:c.dims.padL,y:c.dims.padT,width:c.plotW,height:c.plotH,fill:"none",stroke:"var(--text-sub)",strokeWidth:"1.1"}),e.jsx("text",{x:c.dims.padL+c.plotW*.5,y:c.dims.H-4,textAnchor:"middle",fontSize:c.dims.labelFs,className:"jf-svg-math",fill:"var(--text-sub)",children:"偏角 θ"}),e.jsx("text",{x:12,y:c.dims.padT+c.plotH*.5,textAnchor:"middle",fontSize:c.dims.labelFs,className:"jf-svg-math",fill:"var(--text-sub)",transform:`rotate(-90 12 ${c.dims.padT+c.plotH*.5})`,children:"log |f|"})]})}),e.jsx("p",{className:`jf-mini-hint${b==="integrand"?a.hitZero!==null?" is-warn":a.nearZeroPause!==null?"":" is-info":" is-info"}`,children:b==="growth"?e.jsxs(e.Fragment,{children:["実線（解析式の対数和）の傾きは ",e.jsx(t,{tex:"R"})," 軸では ",e.jsx(t,{tex:"n/R"}),"、",e.jsx(t,{tex:"\\log R"})," に対しては円内零点数 ",e.jsx(t,{tex:"n"}),"（重複度込み、零点半径を除き閉円板と一致）です。零点半径"," ",e.jsx(t,{tex:"0.80,\\ 1.50,\\ 2.50"})," を跨ぐごとに、",e.jsx(t,{tex:"\\log R"})," での傾きが重複度（",e.jsx(t,{tex:`1,\\ ${x},\\ 1`}),"）だけ段階的に跳びます。破線は最大値による対数和の上界"," ",e.jsx(t,{tex:"\\log M(R) - \\log\\lvert f(0)\\rvert"})," の近似（360 点標本最大値）です。"]}):a.hitZero!==null?e.jsxs(e.Fragment,{children:["零点 ",e.jsx(t,{tex:a.hitZero.symbolTex})," の偏角"," ",e.jsx(t,{tex:`\\theta ${a.hitZero.argTex}`}),"（",oe(a.hitZero.arg),"）でのみ"," ",e.jsx(t,{tex:"\\log\\lvert f(Re^{i\\theta})\\rvert \\to -\\infty"})," となります（下向き三角は表示枠外）。この対数特異点は広義可積分で一般形(2)が成り立ちますが、円周上では通常の数値積分を行わず緑の平均線も非表示です。"]}):a.nearZeroPause!==null?e.jsxs(e.Fragment,{children:["零点 ",e.jsx(t,{tex:a.nearZeroPause.symbolTex})," の偏角付近に鋭い負の谷が現れています。誤差を避けて通常の数値積分を休止しているため緑の平均線も休止していますが、基本形(1)は有効で、理論上の 1 周平均と破線"," ",e.jsx(t,{tex:"\\log\\lvert f(0)\\rvert"})," の差は右辺の対数和に一致します。"]}):e.jsxs(e.Fragment,{children:["理論上、青い波の 1 周平均と破線 ",e.jsx(t,{tex:"\\log\\lvert f(0)\\rvert = \\log 2"})," ","の差が右辺の対数和に一致します。緑の実線は 4096 点台形則による円周対数平均の数値近似です。"]})}),e.jsx("div",{className:"jf-legend","aria-label":"右グラフの凡例",children:b==="growth"?e.jsxs(e.Fragment,{children:[e.jsxs("span",{className:"jf-legend-item",children:[e.jsx("span",{className:"jf-swatch-line",style:{backgroundColor:"var(--jf-secondary)"},"aria-hidden":"true"}),e.jsx("span",{children:"対数和（解析式）"})]}),e.jsxs("span",{className:"jf-legend-item",children:[e.jsx("span",{className:"jf-swatch-dashed",style:{color:"var(--jf-primary)"},"aria-hidden":"true"}),e.jsxs("span",{children:["上界の近似 ",e.jsx(t,{tex:"\\log M(R)-\\log\\lvert f(0)\\rvert"}),"（標本最大値）"]})]}),a.hitZero!==null?e.jsxs("span",{className:"jf-legend-item",children:[e.jsx("span",{className:"jf-swatch-ring",style:{color:"var(--jf-warn)"},"aria-hidden":"true"}),e.jsx("span",{children:"対数和（一般形・数値積分なし）"})]}):a.nearZeroPause!==null?e.jsxs("span",{className:"jf-legend-item",children:[e.jsx("span",{className:"jf-swatch-dot",style:{backgroundColor:"var(--jf-amber)"},"aria-hidden":"true"}),e.jsx("span",{children:"解析式（通常の数値積分を休止）"})]}):e.jsxs("span",{className:"jf-legend-item",children:[e.jsx("span",{className:"jf-swatch-diamond",style:{backgroundColor:"var(--jf-rose)"},"aria-hidden":"true"}),e.jsx("span",{children:"現在の数値積分（通常時）"})]}),x>1&&e.jsxs("span",{className:"jf-legend-item",children:[e.jsx("span",{className:"jf-swatch-dotted",style:{color:"var(--jf-muted)"},"aria-hidden":"true"}),e.jsxs("span",{children:["比較：",e.jsx(t,{tex:"m = 1"})," の対数和"]})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("span",{className:"jf-legend-item",children:[e.jsx("span",{className:"jf-swatch-line",style:{backgroundColor:"var(--jf-primary)"},"aria-hidden":"true"}),e.jsx("span",{children:e.jsx(t,{tex:"\\log\\lvert f(Re^{i\\theta})\\rvert"})})]}),e.jsxs("span",{className:"jf-legend-item",children:[e.jsx("span",{className:"jf-swatch-line",style:{backgroundColor:"var(--jf-secondary)"},"aria-hidden":"true"}),e.jsx("span",{children:"円周対数平均（数値積分・通常時）"})]}),e.jsxs("span",{className:"jf-legend-item",children:[e.jsx("span",{className:"jf-swatch-dashed",style:{color:"var(--jf-muted)"},"aria-hidden":"true"}),e.jsxs("span",{children:["基準 ",e.jsx(t,{tex:"\\log\\lvert f(0)\\rvert"})]})]}),e.jsxs("span",{className:"jf-legend-item",children:[e.jsx("span",{className:"jf-swatch-tri",style:{color:"var(--jf-warn)"},"aria-hidden":"true",children:"▼"}),e.jsxs("span",{children:["枠外（",e.jsx(t,{tex:"y < -4.5"}),"／発散）"]})]})]})})]})]}),e.jsxs("div",{className:"jf-bottom-grid",children:[e.jsxs("div",{className:"jf-card",children:[e.jsx("h5",{className:"jf-card-title",children:"パラメータ操作と零点ごとの寄与"}),e.jsxs("div",{className:"jf-control-block",children:[e.jsxs("label",{htmlFor:re,className:"jf-control-label",children:[e.jsxs("span",{children:["円周の半径 ",e.jsx(t,{tex:"R"})]}),e.jsxs("span",{className:"jf-mono",children:["R = ",a.R.toFixed(2)]})]}),e.jsx("input",{id:re,type:"range",className:"jf-slider",min:W,max:E,step:de,value:a.R,onChange:n=>h(D(Number(n.target.value)))}),e.jsx("div",{className:"jf-btn-row",role:"group","aria-label":"半径 R のクイック選択",children:ke.map(n=>{const i=Math.abs(a.R-n.value)<1e-6;return e.jsx("button",{type:"button",className:`jf-chip-btn is-sm${i?" is-active":""}${n.isZeroRadius?" is-boundary":""}`,"aria-pressed":i,onClick:()=>h(n.value),children:n.label},n.label)})})]}),e.jsxs("div",{className:"jf-control-block",children:[e.jsxs("div",{className:"jf-control-label",children:[e.jsxs("span",{children:["零点 ",e.jsx(t,{tex:"a_2 = -0.9 + 1.2i"})," の重複度 ",e.jsx(t,{tex:"m"})]}),e.jsxs("span",{className:"jf-mono",children:["m = ",x,"（総次数 ",2+x,"）"]})]}),e.jsx("div",{className:"jf-segmented",role:"group","aria-label":"零点 a2 の重複度選択",children:[1,2,3].map(n=>e.jsx("button",{type:"button",className:`jf-segmented-btn${x===n?" is-active":""}`,"aria-pressed":x===n,onClick:()=>k(n),children:n===1?"m = 1（単零点）":n===2?"m = 2（2重・標準）":"m = 3（3重）"},n))})]}),e.jsxs("div",{className:"jf-poly-box",children:[e.jsxs("div",{className:"jf-poly-label",children:["対象多項式（",e.jsx(t,{tex:"f_m(0) = 2"}),"）"]}),e.jsx("div",{className:"jf-poly-formula",children:e.jsx(t,{tex:je})})]}),e.jsx("div",{className:"jf-zero-list","aria-label":"各零点の配置と対数寄与",children:a.contributions.map(({spec:n,relation:i,contribution:d})=>e.jsxs("div",{className:`jf-zero-row${i==="on"?" is-warn":i==="inside"?" is-inside":""}`,children:[e.jsxs("div",{className:"jf-zero-meta",children:[e.jsx("span",{className:"jf-zero-name",children:e.jsx(t,{tex:`${n.symbolTex} = ${n.coordTex}`})}),e.jsxs("span",{className:"jf-zero-sub",children:[e.jsx(t,{tex:`\\lvert ${n.symbolTex}\\rvert = ${n.abs.toFixed(2)}`}),"・重複度"," ",n.multiplicity]})]}),e.jsxs("div",{className:"jf-zero-contrib",children:[e.jsx("span",{className:`jf-kind-tag ${i==="on"?"is-warn":i==="inside"?"is-exact":"is-muted"}`,children:i==="on"?"円周上":i==="inside"?"円内":"円外"}),e.jsx("span",{className:"jf-mono",children:i==="on"?"項の極限 0":d!==null?`${M(d,5)}`:"—"})]})]},`row-${n.id}`))})]}),e.jsxs("div",{className:"jf-card",children:[e.jsx("h5",{className:"jf-card-title",children:"イェンセンの公式の読み取りと検算"}),e.jsxs("div",{className:"jf-subhead",children:[e.jsxs("span",{children:["左辺の分離（円周対数平均と ",e.jsx(t,{tex:"\\log\\lvert f(0)\\rvert"}),"）"]}),e.jsx("span",{className:`jf-kind-tag ${a.hitZero!==null?"is-warn":a.nearZeroPause!==null?"is-amber":"is-approx"}`,children:a.hitZero!==null?"一般形・数値積分なし":a.nearZeroPause!==null?"通常の数値積分を休止":"4096点台形則"})]}),e.jsxs("dl",{className:"jf-readout-list",children:[e.jsxs("div",{className:"jf-readout-row",children:[e.jsxs("dt",{className:"jf-readout-key",children:["原点の対数 ",e.jsx(t,{tex:"\\log\\lvert f(0)\\rvert = \\log 2"}),"（解析式）"]}),e.jsx("dd",{className:"jf-readout-val",children:M(a.logAbsF0,5)})]}),e.jsxs("div",{className:"jf-readout-row",children:[e.jsxs("dt",{className:"jf-readout-key",children:["円周対数平均 ",e.jsx(t,{tex:"\\frac{1}{2\\pi}\\int_0^{2\\pi}\\log\\lvert f(Re^{i\\theta})\\rvert\\,d\\theta"})]}),e.jsx("dd",{className:`jf-readout-val${a.hitZero!==null?" is-warn":a.nearZeroPause!==null?" is-amber":" is-primary"}`,children:a.hitZero!==null?"未評価（広義積分）":a.nearZeroPause!==null?"休止（零点近傍）":a.numericMean!==null?M(a.numericMean,5):"—"})]}),e.jsxs("div",{className:"jf-readout-row is-highlight",children:[e.jsxs("dt",{className:"jf-readout-key",children:["左辺の差（数値積分 − ",e.jsx(t,{tex:"\\log\\lvert f(0)\\rvert"}),"）"]}),e.jsx("dd",{className:`jf-readout-val${a.hitZero!==null?" is-warn":a.nearZeroPause!==null?" is-amber":" is-rose"}`,children:a.hitZero!==null?"未評価（一般形(2)）":a.nearZeroPause!==null?"休止（零点近傍）":a.numericLhs!==null?M(a.numericLhs,5):"—"})]})]}),a.hitZero!==null?e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"jf-subhead",children:[e.jsxs("span",{children:["境界上（",e.jsx(t,{tex:`R = ${a.hitZero.abs.toFixed(2)}`}),"）の一般形(2)と左右極限"]}),e.jsx("span",{className:"jf-kind-tag is-warn",children:"境界上・一般形(2)"})]}),e.jsxs("dl",{className:"jf-readout-list",children:[e.jsxs("div",{className:"jf-readout-row",children:[e.jsxs("dt",{className:"jf-readout-key",children:["左極限（",e.jsx(t,{tex:`R \\to ${a.hitZero.abs.toFixed(2)}-`}),"）：円内零点数（重複度込み）・対数和の ",e.jsx(t,{tex:"\\log R"})," に対する傾き"]}),e.jsxs("dd",{className:"jf-readout-val",children:[a.leftLimitCount," 個（傾き ",a.leftLimitCount,"）"]})]}),e.jsxs("div",{className:"jf-readout-row",children:[e.jsxs("dt",{className:"jf-readout-key",children:["右極限（",e.jsx(t,{tex:`R \\to ${a.hitZero.abs.toFixed(2)}+`}),"）：円内零点数（重複度込み）・対数和の ",e.jsx(t,{tex:"\\log R"})," に対する傾き"]}),e.jsxs("dd",{className:"jf-readout-val is-warn",children:[a.rightLimitCount," 個（傾き ",a.rightLimitCount,"）"]})]}),e.jsxs("div",{className:"jf-readout-row",children:[e.jsx("dt",{className:"jf-readout-key",children:"一般形(2)の対数和（極限と一致）"}),e.jsx("dd",{className:"jf-readout-val is-secondary",children:M(a.continuousLimitLogSum,5)}),e.jsxs("dd",{className:"jf-readout-sub",children:["対数和に ",e.jsx(t,{tex:"\\log 2"})," を足すと、広義積分による円周対数平均"," ",e.jsx("span",{className:"jf-mono",children:M(a.logAbsF0+a.continuousLimitLogSum,5)})," ","を得ます。左右から近づけた円周対数平均の極限もこの値です。境界零点の項の寄与は極限 0 で、円周上では通常の数値積分を行いません。偏角での対数特異性とは別に広義積分は絶対収束し、対数和の"," ",e.jsx(t,{tex:"\\log R"})," に対する傾きは +",a.hitZero.multiplicity," 跳びます。"]})]})]}),e.jsxs("div",{className:"jf-subhead",children:[e.jsx("span",{children:"最大値による対数和の上界（数値近似）"}),e.jsx("span",{className:"jf-kind-tag is-approx",children:"720点標本最大値"})]}),e.jsx("dl",{className:"jf-readout-list",children:e.jsxs("div",{className:"jf-readout-row",children:[e.jsxs("dt",{className:"jf-readout-key",children:["上界の近似 ",e.jsx(t,{tex:"\\log M(R) - \\log\\lvert f(0)\\rvert"})]}),e.jsx("dd",{className:"jf-readout-val is-primary",children:M(a.maxModExcess,5)}),e.jsxs("dd",{className:"jf-readout-sub",children:["余裕幅（上界の近似値 − 一般形(2)の対数和）="," ",e.jsx("span",{className:"jf-mono",children:M(a.maxModExcess-a.continuousLimitLogSum,5)})," ","（真の最大値を使えば 0 以上）"]})]})})]}):e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"jf-subhead",children:[e.jsx("span",{children:"右辺の対数和（零点から計算する解析式）"}),e.jsx("span",{className:"jf-kind-tag is-exact",children:"解析式（厳密）"})]}),e.jsxs("dl",{className:"jf-readout-list",children:[e.jsxs("div",{className:"jf-readout-row",children:[e.jsxs("dt",{className:"jf-readout-key",children:["円内の零点個数 ",e.jsx(t,{tex:"n"}),"（重複度込み、零点半径を除き閉円板と一致）"]}),e.jsx("dd",{className:"jf-readout-val",children:a.enclosedCount!==null?`${a.enclosedCount} 個`:"—"})]}),e.jsxs("div",{className:"jf-readout-row is-highlight",children:[e.jsxs("dt",{className:"jf-readout-key",children:["右辺の対数和 ",e.jsx(t,{tex:"\\sum_{\\lvert a_k\\rvert < R}\\log(R/\\lvert a_k\\rvert)"})]}),e.jsx("dd",{className:"jf-readout-val is-secondary",children:a.analyticLogSum!==null?M(a.analyticLogSum,5):"—"}),a.analyticMean!==null&&e.jsxs("dd",{className:"jf-readout-sub",children:["理論対数平均 ",e.jsx(t,{tex:"\\log\\lvert f(0)\\rvert + \\text{右辺}"})," ="," ",e.jsx("span",{className:"jf-mono",children:M(a.analyticMean,5)})]})]}),e.jsxs("div",{className:"jf-readout-row",children:[e.jsx("dt",{className:"jf-readout-key",children:"数値積分左辺と解析式右辺の絶対差"}),e.jsx("dd",{className:"jf-readout-val",children:a.numericGap!==null?Fe(a.numericGap):"—（通常の数値積分を休止）"})]})]}),e.jsxs("div",{className:"jf-subhead",children:[e.jsx("span",{children:"最大値による対数和の上界（数値近似）"}),e.jsx("span",{className:"jf-kind-tag is-approx",children:"720点標本最大値"})]}),e.jsx("dl",{className:"jf-readout-list",children:e.jsxs("div",{className:"jf-readout-row",children:[e.jsxs("dt",{className:"jf-readout-key",children:["上界の近似 ",e.jsx(t,{tex:"\\log M(R) - \\log\\lvert f(0)\\rvert"})]}),e.jsx("dd",{className:"jf-readout-val is-primary",children:M(a.maxModExcess,5)}),a.analyticLogSum!==null&&e.jsxs("dd",{className:"jf-readout-sub",children:["余裕幅（上界の近似値 − 対数和）="," ",e.jsx("span",{className:"jf-mono",children:M(a.maxModExcess-a.analyticLogSum,5)})," ","（真の最大値を使えば 0 以上）"]})]})})]}),e.jsx("div",{className:`jf-insight-box${a.hitZero!==null?" is-warn":a.nearZeroPause!==null?" is-amber":""}`,children:a.hitZero!==null?e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"境界上での一般形(2)と対数特異性："}),"半径 ",e.jsx(t,{tex:`R = ${a.hitZero.abs.toFixed(2)}`})," の円周が零点"," ",e.jsx(t,{tex:a.hitZero.symbolTex})," を通るため基本形(1)は使えません。一般形(2)では、広義積分による円周対数平均は対数和に"," ",e.jsx(t,{tex:"\\log 2"})," を足した値です。通常の数値積分は休止します。零点の重複度だけ、円内零点数と対数和の"," ",e.jsx(t,{tex:"\\log R"})," に対する傾きは左極限 ",a.leftLimitCount," から右極限"," ",a.rightLimitCount," へ跳びます。"]}):a.nearZeroPause!==null?e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"零点近傍での数値積分休止："}),"半径 ",e.jsx(t,{tex:`R = ${a.R.toFixed(2)}`})," は境界上ではないため定理 15.2 の基本形(1)はそのまま有効であり、右辺の対数和と理論対数平均も確定しています。被積分関数の鋭い負の谷による誤差を避けるため、通常の数値積分のみを休止しています。"]}):a.R<.8?e.jsxs(e.Fragment,{children:[e.jsxs("strong",{children:["零点が円内にない領域（",e.jsx(t,{tex:"R < 0.80"}),"）："]}),"開円板内に零点がないため右辺は厳密に ",e.jsx(t,{tex:"0"})," となり、円周対数平均は"," ",e.jsx(t,{tex:"\\log\\lvert f(0)\\rvert = \\log 2"})," に一致します（調和関数の平均値性質）。"]}):a.R<1.5?e.jsxs(e.Fragment,{children:[e.jsxs("strong",{children:["零点 ",e.jsx(t,{tex:"a_2"})," の手前（",e.jsx(t,{tex:"0.80 < R < 1.50"}),"）："]}),"円内にあるのは単零点 ",e.jsx(t,{tex:"a_1"})," のみで、対数和の ",e.jsx(t,{tex:"\\log R"})," に対する傾きは"," ",e.jsx(t,{tex:"1"})," です。円外にある ",e.jsx(t,{tex:"a_2"})," の重複度"," ",e.jsx(t,{tex:"m"})," を変えても、対数和と円周対数平均は変わりません（波形自体は変化します）。"]}):a.R<2.5?e.jsxs(e.Fragment,{children:[e.jsxs("strong",{children:["零点 ",e.jsx(t,{tex:"a_2"})," を取り込んだ領域（",e.jsx(t,{tex:"1.50 < R < 2.50"}),"）："]}),e.jsx(t,{tex:"R = 1.50"})," を越えて零点 ",e.jsx(t,{tex:"a_2"}),"（重複度"," ",e.jsx(t,{tex:`m = ${x}`}),"）を取り込んだため、対数和の ",e.jsx(t,{tex:"\\log R"})," に対する傾きは"," ",e.jsx(t,{tex:"1"})," から ",a.enclosedCount!==null?`${a.enclosedCount}`:""," へ段階的に増します。この例では"," ",e.jsx(t,{tex:"m"})," を増やすと最大値による対数和の上界の近似も大きくなります。"]}):e.jsxs(e.Fragment,{children:[e.jsxs("strong",{children:["すべての零点を取り込んだ領域（",e.jsx(t,{tex:"R > 2.50"}),"）："]}),e.jsx(t,{tex:"R = 1.50"})," で零点 ",e.jsx(t,{tex:"a_2"}),"（重複度"," ",e.jsx(t,{tex:`m = ${x}`}),"）、さらに ",e.jsx(t,{tex:"R = 2.50"})," で最後の単零点"," ",e.jsx(t,{tex:"a_3"})," の寄与も加わり、対数和の ",e.jsx(t,{tex:"\\log R"})," に対する傾きは段階的に"," ",a.enclosedCount!==null?`${a.enclosedCount}`:""," となります。この例では"," ",e.jsx(t,{tex:"m"})," を増やすと、対数和とともに最大値による対数和の上界の近似も大きくなる様子が観察できます。"]})})]})]}),e.jsxs("div",{className:"jf-questions-box",children:[e.jsx("p",{className:"jf-questions-title",children:"観察の問い（数式との対応を確かめる）"}),e.jsxs("ol",{className:"jf-questions-list",children:[e.jsxs("li",{children:[e.jsx(t,{tex:"R = 1.20"}),"（",e.jsx(t,{tex:"a_2"})," の手前）のまま重複度 ",e.jsx(t,{tex:"m"})," を"," ",e.jsx(t,{tex:"1 \\to 2 \\to 3"})," と変えたとき、「円周の被積分関数」タブの波形は変化するのに、円周対数平均と右辺の対数和が変わらない理由を確かめてください。"]}),e.jsxs("li",{children:[e.jsx(t,{tex:"R = 3.50"})," で ",e.jsx(t,{tex:"m = 1, 2, 3"})," を切り替えると、対数和の"," ",e.jsx(t,{tex:"\\log R"})," に対する傾きと最大値による対数和の上界の近似"," ",e.jsx(t,{tex:"\\log M(R) - \\log\\lvert f(0)\\rvert"})," がこの例でどれだけ広がるか比較してください（零点個数が円周上の最大値で上から縛られる仕組み）。"]}),e.jsxs("li",{children:["クイックボタンで ",e.jsx(t,{tex:"R = 1.50"})," に合わせて「円周の被積分関数」タブを開き、角度"," ",e.jsx(t,{tex:"\\theta \\approx 2.21"}),"（",e.jsx(t,{tex:"126.9^\\circ"}),"）に現れる対数特異性と広義積分による一般形(2)の収束、および左右（",e.jsx(t,{tex:"1.48"})," と ",e.jsx(t,{tex:"1.52"}),"）での対数和の"," ",e.jsx(t,{tex:"\\log R"})," に対する傾きの変化を見比べてください。"]})]})]}),e.jsxs("p",{className:"jf-disclaimer",children:["※ 本図解では ",e.jsx(t,{tex:"f = f_m"}),"、",e.jsx(t,{tex:"M(R) = \\max_{\\lvert z\\rvert = R}\\lvert f_m(z)\\rvert"})," とおき、定理 15.2 の式を移項して左辺を（円周対数平均）",e.jsx(t,{tex:"-\\log\\lvert f(0)\\rvert"}),"、右辺を零点（重複度込み）の対数和としています。円周対数平均（通常時の 4096 点等間隔台形則、境界上・零点近傍では通常の数値積分を行わない）および最大値による対数和の上界の近似（グラフ曲線は 360 点、読み取り欄は 720 点の標本最大値）は、有限個の評価点と倍精度浮動小数点演算による",e.jsx("strong",{children:"数値実験"}),"であり、零点から厳密に計算する右辺の対数和（解析式）とは区別しています。標本最大値は真の最大値 ",e.jsx(t,{tex:"M(R)"})," を下回り得るため、表示値は保証された上界そのものではありません。特定多項式での数値的な一致は直感的理解のための確認であり、一般の正則関数に対するイェンセンの公式（定理 15.2）やアダマール分解定理（第16章 定理 16.1）の厳密な証明を代替するものではありません。"]})]})}const Be=`# 第<!--chnum:stirling-jensen-->15<!--/chnum-->章 ガンマ関数の漸近解析とイェンセンの公式——複素スターリング評価と零点個数の上界

<!--ch:continuation..functional-equation-->[第13章](./ch13-hankel-continuation-and-trivial-zeros.md)〜[第14章](./ch14-functional-equation-and-xi.md)<!--/ch-->で、リーマンゼータ関数$\\zeta(s)$は$\\mathbb{C}$全体へ有理型接続され、完備化関数
$$
\\xi(s) = \\frac{1}{2}s(s - 1)\\pi^{-s/2}\\Gamma\\left(\\frac{s}{2}\\right)\\zeta(s)
$$
が整関数であり、対称形関数等式$\\xi(s) = \\xi(1 - s)$を満たすことが確定した。しかし前章末の$4$点組の例で見た通り、鏡像対称性だけでは非自明零点の個数も臨界線外に外れないことも保証できない。ここまでで舞台となる関数$\\xi(s)$そのものは手に入ったが、定量的な制御はまだ始まっていないのである。

では次に何をしたいのか。目標は、$\\xi(s)$をすべての非自明零点$\\rho$の無限積へ分解し、零点たちが複素平面のどこにどれだけの密度で並んでいるかを制御することである。しかし、零点の配置や無限積を組み立てるには、互いに補い合う**$2$つの定量的な橋渡し**を同じ章で揃えておく必要がある。

第$1$は、$\\xi(s)$の部品である**$\\Gamma(s/2)$の大きさ・位相の精密な評価**である。実軸$x \\to +\\infty$での増大は$\\xi(s)$の整関数としての位数の見通しを与え、他方で高い虚部$T$まで昇ったときの$\\Gamma(\\frac{1}{4} + \\frac{iT}{2})$の位相の回転は$\\pi^{-s/2}$の寄与と合わせた偏角増分として、それとは別の役割で非自明零点の個数$N(T)$の主部を決定する。こうした精密な漸近評価を与えるのが、実軸上の階乗近似$n! \\sim \\sqrt{2\\pi n}\\,(n/e)^n$を負の実軸を除く複素平面の角領域へ広げる**複素スターリング公式**である。

第$2$は、**関数の「外側での増大度」と「内側にある零点の個数」を結びつける等式**である。零でない多項式なら、根を$1$個増やすごとに次数が$1$増え、大きな円周上の増大度と円内の零点個数がぴったり釣り合う。一般の関数$f$でも、半径$R > 0$の閉円板$\\overline{D(0, R)}$を含む開近傍上で正則かつ$f(0) \\ne 0$であれば、原点での値$|f(0)|$と円周上の対数平均$\\frac{1}{2\\pi}\\int_0^{2\\pi}\\log|f(Re^{i\\theta})|\\,d\\theta$を測ることで、円内にある零点の重み付き個数が正確に読める。これが**イェンセンの公式**である。

本章は、この$2$つの定量ツールを揃えて次章の**アダマール分解定理**と<!--ch:zeros-->[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->の**零点個数公式$N(T)$**へつなぐ要となる。<!--ref:stirling-jensen#sec-15-1|§{n}.1-->[§15.1](#sec-15-1)<!--/ref-->で対数ガンマ関数$L(s) = \\operatorname{Log}\\Gamma(s)$と**オイラー＝マクローリンの和公式**を整え、<!--ref:stirling-jensen#sec-15-2|§{n}.2-->[§15.2](#sec-15-2)<!--/ref-->で複素スターリング公式と$\\Gamma'/\\Gamma$の漸近展開を証明し、<!--ref:stirling-jensen#sec-15-3|§{n}.3-->[§15.3](#sec-15-3)<!--/ref-->で**ブラシュケ因子**による零点抜き取りからイェンセンの公式と零点個数上界を完全証明する。

---

<a id="sec-15-1"></a>
## §15.1 対数ガンマ関数とオイラー＝マクローリンの和公式

::: prereq
### 調和数と$\\gamma_{\\mathrm{E}}$ | <!--ref:zeta-wall#thm-5-3|第{n}章 §{n}.3 定理 {n}.3-->[第5章 §5.3 定理 5.3](./ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref-->
$\\lim_{N \\to \\infty}(H_N - \\log N) = \\gamma_{\\mathrm{E}}$。

### 定数判定・指数関数・主値対数 | <!--ref:complex-powers#thm-6-4|第{n}章 §{n}.4 定理 {n}.4-->[第6章 §6.4 定理 6.4](./ch06-holomorphic-and-complex-powers.md#thm-6-4)<!--/ref-->
定数判定（<!--ref:complex-powers#prop-6-1|命題 {n}.1-->[命題 6.1](./ch06-holomorphic-and-complex-powers.md#prop-6-1)<!--/ref-->）、指数関数（<!--ref:complex-powers#prop-6-2|命題 {n}.2-->[命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->）、$U_0 := \\mathbb{C} \\setminus (-\\infty, 0]$上の$\\operatorname{Log} z$。

### 項別積分と星形領域の原始関数 | <!--ref:cauchy-integral#thm-7-2|第{n}章 §{n}.2 定理 {n}.2-->[第7章 §7.2 定理 7.2](./ch07-cauchy-integral-and-analyticity.md#thm-7-2)<!--/ref-->
線積分の項別積分（<!--ref:cauchy-integral#lem-7-1|補題 {n}.1-->[補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref--> (4)）と星形領域の原始関数。

### 主値対数の線形近似評価 | <!--ref:infinite-products#lem-11-1|第{n}章 §{n}.1 補題 {n}.1-->[第11章 §11.1 補題 11.1](./ch11-infinite-products-and-sine.md#lem-11-1)<!--/ref-->
$|w| \\le \\frac{1}{2}$で$|\\operatorname{Log}(1 + w) - w| \\le |w|^2$。

### ガンマ関数の基本性質と対数微分 | <!--ref:gamma-function#thm-12-2|第{n}章 §{n}.2 定理 {n}.2-->[第12章 §12.2 定理 12.2](./ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref-->
正則性・漸化式（<!--ref:gamma-function#thm-12-1|定理 {n}.1-->[定理 12.1](./ch12-gamma-function-and-reflection.md#thm-12-1)<!--/ref-->）、無零点性・$\\Gamma'(s)/\\Gamma(s)$の部分分数展開。
:::

階乗の対数$\\log(n!) = \\sum_{k=1}^n \\log k$（<!--ch:arithmetic-abel-->[第2章](./ch02-arithmetic-and-abel-summation.md)<!--/ch-->では初等的に$n\\log n - n + O(\\log n)$を得た）を思い浮かべよう。棒グラフの面積$\\sum_{k=1}^n \\log k$を台形公式で連続積分と比べると、両端の重み$\\frac{\\log 1 + \\log n}{2} = \\frac{\\log n}{2}$が付いて
$$
\\begin{aligned}
\\sum_{k=1}^n \\log k
&\\approx \\int_1^n \\log t\\,dt + \\frac{\\log n}{2} \\\\
&= \\left(n + \\frac{1}{2}\\right)\\log n - n + 1
\\end{aligned}
$$
となり、$\\sqrt{n}$の補正が現れて$n! \\approx C\\sqrt{n}\\,(n/e)^n$が見える（たとえば$n = 10$では$10! = 3628800$に対し$\\sqrt{20\\pi}(10/e)^{10} \\approx 3598696$で、比はすでに$1.008$程度である）。この素朴な「和と積分の差」を複素変数$s$の$\\Gamma(s)$へそのまま持ち込めば、$L(s) = \\operatorname{Log}\\Gamma(s)$の漸近挙動が得られるはずである。

ところが複素領域へ踏み出すと、いきなり$1$つの落とし穴が待つ。$\\Gamma(s)$の「対数」を定義するとき、単純に主値対数を合成した$\\operatorname{Log}(\\Gamma(s))$を使ってはいけない。たとえば$s = \\frac{1}{4} + \\frac{it}{2}$を$t$を増やしながら動かすと、$\\Gamma(s)$の値は負の実軸を何度も横切り、そのたびに$\\operatorname{Arg}(\\Gamma(s))$が$2\\pi$ずつ不連続に跳んでしまう。そこで、そもそも「負の実軸を持たない」星形領域$U_0 := \\mathbb{C} \\setminus (-\\infty, 0]$上で正則で極を持たない対数微分$\\Gamma'(s)/\\Gamma(s)$を線分$[1, s]$に沿って積分し、一価正則な$\\Gamma(s)$の対数の枝を最初から構成する<!--mn:mn-15-1-->。

::: margin mn-15-1 | $\\operatorname{Log}(\\Gamma(s))$との区別 | 一価正則な$\\Gamma(s)$の対数の枝
この章では$L(s) := \\operatorname{Log}\\Gamma(s)$と略します。これは$U_0$上で$e^{L(s)} = \\Gamma(s)$かつ正の実軸で実数になる唯一の正則な枝であり、位相が連続につながっています。負の実軸を跨ぐたびに虚部が$2\\pi$跳ぶのは、値に主値対数をそのまま合成した$\\operatorname{Log}(\\Gamma(s))$の方です。
:::

<a id="def-15-1"></a>
> **定義 15.1（対数ガンマ$\\operatorname{Log}\\Gamma(s)$）**
> 星形領域$U_0 := \\mathbb{C} \\setminus (-\\infty, 0]$（中心$1$）上で、各$s \\in U_0$に対し線分$[1, s]$に沿い
>
> $$
> L(s) := \\operatorname{Log}\\Gamma(s)
> := \\int_{[1, s]} \\frac{\\Gamma'(w)}{\\Gamma(w)}\\,dw
> $$
>
> を定める（本節および次節では$L$と略す）。$L$は$U_0$上正則で次を満たす：
>
> 1. すべての$s \\in U_0$で$L'(s) = \\frac{\\Gamma'(s)}{\\Gamma(s)}$と$e^{L(s)} = \\Gamma(s)$が成り立ち、$x > 0$で$\\log\\Gamma(x)$に一致する（この条件を満たす$U_0$上の正則な枝は一意）。
> 2. すべての$s \\in U_0$で$L(s + 1) = L(s) + \\operatorname{Log} s$、および
>
>    $$
>    \\begin{aligned}
>    L(s)
>    &= \\lim_{N \\to \\infty}\\Biggl((H_N - \\gamma_{\\mathrm{E}})s \\\\
>    &\\quad + \\sum_{n=1}^N \\log n - \\sum_{n=0}^N \\operatorname{Log}(s + n)\\Biggr).
>    \\end{aligned}
>    $$

**証明.** **(1)** $\\Gamma$は$U_0$上正則かつ非零ゆえ$\\Gamma'/\\Gamma$は星形領域$U_0$上正則であり、原始関数の構成より$L$は$U_0$上正則で$L' = \\Gamma'/\\Gamma$、$L(1) = 0$。$h(s) := \\Gamma(s)e^{-L(s)}$は
$$
h'(s)
= \\left(\\Gamma'(s) - \\Gamma(s)\\frac{\\Gamma'(s)}{\\Gamma(s)}\\right)e^{-L(s)}
= 0
$$
より$U_0$上で定数$h(1) = 1$、よって$e^{L(s)} = \\Gamma(s)$。$x > 0$では$[1, x] \\subset (0, \\infty)$上で$\\Gamma > 0$ゆえ$L(x) = \\int_1^x \\frac{\\Gamma'(t)}{\\Gamma(t)}\\,dt = \\log\\Gamma(x)$であり、$(0, \\infty)$は$U_0$内に集積点を持つため一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）より枝は一意である。

**(2)** $s \\in U_0$で$s + 1 \\in U_0$であり、漸化式$\\Gamma(s + 1) = s\\Gamma(s)$の対数微分から
$$
(L(s + 1) - L(s) - \\operatorname{Log} s)'
= \\frac{\\Gamma'(s + 1)}{\\Gamma(s + 1)} - \\frac{\\Gamma'(s)}{\\Gamma(s)} - \\frac{1}{s}
= 0.
$$
$s = 1$で$L(2) - L(1) - \\operatorname{Log} 1 = \\log\\Gamma(2) - 0 - 0 = 0$ゆえ、$U_0$全体で漸化式$L(s + 1) = L(s) + \\operatorname{Log} s$を得る。

次に$s \\in U_0$を固定し、星形領域$U_1 := \\mathbb{C} \\setminus (-\\infty, -1]$（中心$0$）内の線分$[0, s]$をとる。$w \\in U_1 \\setminus \\{0\\}$では漸化式より$\\frac{\\Gamma'(w + 1)}{\\Gamma(w + 1)} = \\frac{\\Gamma'(w)}{\\Gamma(w)} + \\frac{1}{w}$が成り立つので、$\\Gamma$の対数微分展開（<!--ref:gamma-function#thm-12-2|第{n}章 定理 {n}.2-->[第12章 定理 12.2](./ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref-->）の$n = 0$項が相殺して
$$
\\frac{\\Gamma'(w + 1)}{\\Gamma(w + 1)}
= -\\gamma_{\\mathrm{E}} - \\sum_{n=1}^\\infty \\left(\\frac{1}{w + n} - \\frac{1}{n}\\right)
$$
を得る。$M := |s|$に対し$w \\in [0, s]$で$w + n \\ne 0$（$w \\in U_1$ゆえ$w \\notin (-\\infty, -1]$）、$n > 2M$で$|w + n| > n/2$ゆえ
$$
\\left|\\frac{-w}{n(w + n)}\\right| \\le \\frac{2M}{n^2}.
$$
よって級数は$[0, s]$上一様収束し、両辺の連続性から上の級数表示は$w = 0$にも延びる。さらに各$n \\in \\mathbb{N}$と$w \\in [0, s]$で$1 + w/n \\in U_0$であり、$\\operatorname{Log}(1 + w/n)$の導関数は$\\frac{1}{n + w}$ゆえ、$[0, s]$上で項別積分して（$L(1) = 0$）、
$$
L(s + 1)
= -\\gamma_{\\mathrm{E}} s - \\sum_{n=1}^\\infty \\left(\\operatorname{Log}\\left(1 + \\frac{s}{n}\\right) - \\frac{s}{n}\\right).
$$
各$n \\in \\mathbb{N}$で$\\operatorname{Arg}\\bigl(\\frac{s + n}{n}\\bigr) = \\operatorname{Arg}(s + n) \\in (-\\pi, \\pi)$ゆえ$\\operatorname{Log}\\bigl(1 + \\frac{s}{n}\\bigr) = \\operatorname{Log}(s + n) - \\log n$。これを第$N$部分和へ代入し、漸化式$L(s) = L(s + 1) - \\operatorname{Log} s$を引けば、
$$
\\begin{aligned}
L(s)
&= \\lim_{N \\to \\infty}\\Biggl(\\Biggl(\\sum_{n=1}^N \\frac{1}{n} - \\gamma_{\\mathrm{E}}\\Biggr)s \\\\
&\\quad + \\sum_{n=1}^N \\log n - \\sum_{n=0}^N \\operatorname{Log}(s + n)\\Biggr)
\\end{aligned}
$$
となり主張を得る。$\\blacksquare$

定義 15.1 (2) の右辺には離散和の差$\\sum_{n=1}^N \\log n - \\sum_{n=0}^N \\operatorname{Log}(s + n)$が現れた。この離散和を連続積分へ移して主部を取り出す装置が、**レオンハルト・オイラー**（Leonhard Euler）と**コリン・マクローリン**（Colin Maclaurin）の和公式である。ここで、正の向きに傾き$1$で上がり整数点で$-1$跳ぶ周期$1$の**のこぎり波関数**$\\widetilde{B}_1(t) := \\{t\\} - \\frac{1}{2}$と、それを積分した連続な周期$1$関数$\\widetilde{B}_2(t) := \\frac{1}{2}\\{t\\}(\\{t\\} - 1)$を用意する。$\\widetilde{B}_2$はすべての$k \\in \\mathbb{Z}$で$\\widetilde{B}_2(k) = 0$をとり、$-\\frac{1}{8} \\le \\widetilde{B}_2(t) \\le 0$を満たし、各開区間$(k, k + 1)$では$\\widetilde{B}_2'(t) = \\widetilde{B}_1(t)$なる原始関数になる<!--mn:mn-15-2-->。

::: margin mn-15-2 | 2回の部分積分が誤差を$O_\\delta(|s|^{-1})$へ鎮める | のこぎり波関数
$1$回だけの部分積分では$\\widetilde{B}_1(t)/(s + t)$が残ります。各区間$[k, k + \\frac{1}{4}]$（$k \\in \\mathbb{Z}_{\\ge 0}$）上では$|\\widetilde{B}_1(t)| \\ge \\frac{1}{4}$かつ$|s + t| \\le |s| + k + 1$となるため、絶対値の積分は$\\sum_{k=0}^\\infty \\frac{1}{16(|s| + k + 1)} = +\\infty$で下から抑えられ絶対収束しません。しかし整数点でゼロになる$\\widetilde{B}_2(t)$を使ってもう$1$回部分積分すると境界項がすべて消えて分母が$(s + t)^2$に上がるため、$t \\to \\infty$まで絶対収束する剰余$R(s)$が得られ、負の実軸を避けた角領域$S_\\delta$上で$|s|$が大きいとき$R(s) = O_\\delta(|s|^{-1})$と小さく抑えられます。
:::

<a id="lem-15-1"></a>
> **補題 15.1（オイラー＝マクローリン和公式と$L(s)$の積分表示）**
> 1. 整数$a < b$と$[a, b]$上の$C^1$級複素数値関数$f$に対し、次の**1次のオイラー＝マクローリン和公式**（Euler–Maclaurin summation formula）が成り立つ：
>
>    $$
>    \\begin{aligned}
>    \\sum_{n=a}^b f(n)
>    &= \\int_a^b f(t)\\,dt + \\frac{f(a) + f(b)}{2} \\\\
>    &\\quad + \\int_a^b \\widetilde{B}_1(t) f'(t)\\,dt.
>    \\end{aligned}
>    $$
>
> 2. ある実定数$C \\in \\mathbb{R}$が存在し、すべての$s \\in U_0$で広義リーマン積分$R(s) := -\\int_0^\\infty \\frac{\\widetilde{B}_2(t)}{(s + t)^2}\\,dt$が絶対収束して
>
>    $$
>    L(s)
>    = \\left(s - \\frac{1}{2}\\right)\\operatorname{Log} s - s + C + R(s).
>    $$

**証明.** **(1)** 各$k \\in \\{a, \\dots, b - 1\\}$で、$(k, k + 1)$上の$\\widetilde{B}_1(t) = t - k - \\frac{1}{2}$の導関数は$1$ゆえ、$[k, k + 1]$上の部分積分（端点は片側極限）より
$$
\\begin{aligned}
\\int_k^{k + 1} \\widetilde{B}_1(t) f'(t)\\,dt
&= \\left[\\left(t - k - \\frac{1}{2}\\right)f(t)\\right]_{k+}^{k+1-} \\\\
&\\quad - \\int_k^{k + 1} f(t)\\,dt \\\\
&= \\frac{f(k) + f(k + 1)}{2} - \\int_k^{k + 1} f(t)\\,dt.
\\end{aligned}
$$
$k = a, \\dots, b - 1$で総和をとり$\\sum_{k=a}^{b-1}\\frac{f(k) + f(k + 1)}{2} = \\sum_{n=a}^b f(n) - \\frac{f(a) + f(b)}{2}$を移項すればよい。

**(2)** $s \\in U_0$と整数$N > \\max(1, 2|s|)$を固定する。$f(t) := \\operatorname{Log}(s + t)$は$[0, N]$上$C^1$級で$f'(t) = \\frac{1}{s + t}$、$\\int_0^N f(t)\\,dt = (s + N)\\operatorname{Log}(s + N) - s\\operatorname{Log} s - N$である。(1)を$[0, N]$上の$f$と$[1, N]$上の$\\log t$へ適用すると、
$$
\\begin{aligned}
\\sum_{n=0}^N \\operatorname{Log}(s + n)
&= \\left(s + N + \\frac{1}{2}\\right)\\operatorname{Log}(s + N) \\\\
&\\quad - \\left(s - \\frac{1}{2}\\right)\\operatorname{Log} s - N \\\\
&\\quad + \\int_0^N \\frac{\\widetilde{B}_1(t)}{s + t}\\,dt, \\\\
\\sum_{n=1}^N \\log n
&= \\left(N + \\frac{1}{2}\\right)\\log N - N + 1 \\\\
&\\quad + \\int_1^N \\frac{\\widetilde{B}_1(t)}{t}\\,dt.
\\end{aligned}
$$
各$[k, k + 1]$上で$\\widetilde{B}_2(t) = \\frac{1}{2}(t - k)(t - k - 1)$は$C^1$級で開区間$(k, k + 1)$の導関数が$\\widetilde{B}_1(t)$に一致し、端点での値がともに$\\widetilde{B}_2(k) = \\widetilde{B}_2(k + 1) = 0$ゆえ、区間ごとに部分積分して足し合わせると境界項がすべて消え、
$$
\\begin{aligned}
\\int_0^N \\frac{\\widetilde{B}_1(t)}{s + t}\\,dt
&= \\int_0^N \\frac{\\widetilde{B}_2(t)}{(s + t)^2}\\,dt, \\\\
\\int_1^N \\frac{\\widetilde{B}_1(t)}{t}\\,dt
&= \\int_1^N \\frac{\\widetilde{B}_2(t)}{t^2}\\,dt.
\\end{aligned}
$$
$t \\ge 0$で$s + t \\ne 0$、$t \\ge 2|s|$で$|s + t| \\ge t/2$、かつ$|\\widetilde{B}_2(t)| \\le \\frac{1}{8}$ゆえ両広義積分は絶対収束する。そこで実定数$C := 1 + \\int_1^\\infty \\frac{\\widetilde{B}_2(t)}{t^2}\\,dt$をおく。

さらに$N > 2|s|$より$\\left|\\frac{s}{N}\\right| < \\frac{1}{2}$ゆえ、主値対数の線形近似評価から$\\operatorname{Log}(s + N) - \\log N = \\operatorname{Log}\\bigl(1 + \\frac{s}{N}\\bigr) = \\frac{s}{N} + O_s(N^{-2})$となり、
$$
\\begin{aligned}
&\\left(s + N + \\frac{1}{2}\\right)\\operatorname{Log}(s + N) \\\\
&\\quad - \\left(N + \\frac{1}{2}\\right)\\log N \\\\
&\\quad = s\\log N + \\left(s + N + \\frac{1}{2}\\right)\\operatorname{Log}\\left(1 + \\frac{s}{N}\\right) \\\\
&\\quad = s\\log N + s + O_s(N^{-1}).
\\end{aligned}
$$
これを<!--ref:stirling-jensen#def-15-1|定義 {n}.1-->[定義 15.1](#def-15-1)<!--/ref--> (2)へ代入すると$-N$と$+N$が相殺し、
$$
\\begin{aligned}
&(H_N - \\gamma_{\\mathrm{E}})s + \\sum_{n=1}^N \\log n \\\\
&\\quad - \\sum_{n=0}^N \\operatorname{Log}(s + n) \\\\
&\\quad = (H_N - \\log N - \\gamma_{\\mathrm{E}})s \\\\
&\\quad\\quad + \\left(s - \\frac{1}{2}\\right)\\operatorname{Log} s - s + 1 \\\\
&\\quad\\quad + \\int_1^N \\frac{\\widetilde{B}_2(t)}{t^2}\\,dt \\\\
&\\quad\\quad - \\int_0^N \\frac{\\widetilde{B}_2(t)}{(s + t)^2}\\,dt + O_s(N^{-1}).
\\end{aligned}
$$
$N \\to \\infty$で$H_N - \\log N - \\gamma_{\\mathrm{E}} \\to 0$より主張を得る。$\\blacksquare$

なお、定義中の$\\widetilde{B}_2(t) = \\frac{1}{2}\\{t\\}(\\{t\\} - 1)$は、周期化された標準の第$2$ベルヌーイ多項式$u^2 - u + \\frac{1}{6}$から定数$\\frac{1}{6}$を引いて$\\frac{1}{2}$倍したもので、端点値を$0$に揃えることで公式の形が簡潔になっている。

---

<a id="sec-15-2"></a>
## §15.2 複素スターリング公式と$\\Gamma'/\\Gamma$の漸近評価

::: prereq
### パラメータ付き広義積分の正則性と微分 | <!--ref:identity-continuation#thm-8-4|第{n}章 §{n}.3 定理 {n}.4-->[第8章 §8.3 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->
優関数によって一様支配されるパラメータ付き広義積分の正則性と積分の下の微分。

### 主値対数の線形近似評価 | <!--ref:infinite-products#lem-11-1|第{n}章 §{n}.1 補題 {n}.1-->[第11章 §11.1 補題 11.1](./ch11-infinite-products-and-sine.md#lem-11-1)<!--/ref-->
$x \\to +\\infty$における$\\log\\bigl(x + \\frac{1}{2}\\bigr) = \\log x + \\frac{1}{2x} + O(x^{-2})$の正当化。

### ルジャンドルの倍数公式 | <!--ref:gamma-function#thm-12-3|第{n}章 §{n}.3 定理 {n}.3-->[第12章 §12.3 定理 12.3](./ch12-gamma-function-and-reflection.md#thm-12-3)<!--/ref-->
$\\Gamma(s)\\Gamma\\bigl(s + \\frac{1}{2}\\bigr) = 2^{1 - 2s}\\sqrt{\\pi}\\,\\Gamma(2s)$。

### 対数ガンマとオイラー＝マクローリン表示 | <!--ref:stirling-jensen#lem-15-1|§{n}.1 補題 {n}.1-->[§15.1 補題 15.1](#lem-15-1)<!--/ref-->
$L(s) = \\operatorname{Log}\\Gamma(s) = \\bigl(s - \\frac{1}{2}\\bigr)\\operatorname{Log} s - s + C + R(s)$。
:::

<!--ref:stirling-jensen#lem-15-1|補題 {n}.1-->[補題 15.1](#lem-15-1)<!--/ref-->によって$L(s)$の主要部は姿を見せたが、まだ$2$つの仕事が残っている。$1$つは定数$C = 1 + \\int_1^\\infty \\frac{\\widetilde{B}_2(t)}{t^2}\\,dt$の正確な値$\\frac{1}{2}\\log(2\\pi)$を決定すること、もう$1$つは剰余$R(s) = -\\int_0^\\infty \\frac{\\widetilde{B}_2(t)}{(s + t)^2}\\,dt$が負の実軸から角度$\\delta > 0$だけ離れた角領域$S_\\delta$上で一様に$O_\\delta(|s|^{-1})$へ収まることを証明することである<!--mn:mn-15-3-->。

::: margin mn-15-3 | なぜ負の実軸から角度$\\delta$だけ離すのか | 角領域$S_\\delta$上で一様に$O_\\delta(|s|^{-1})$
$\\Gamma(s)$の極は非正の整数$0, -1, -2, \\dots$だけですが、$s$が負の実数$-r$（$r > 0$）へ近づくと$t = r$付近で分母$s + t$が$0$に近づくため、絶対値による積分評価$\\int_0^\\infty |\\widetilde{B}_2(t)|\\,|s + t|^{-2}\\,dt$が悪化して一様上界が得られなくなります（非整数の負実数に近づくときに$R(s)$自体が発散するとは限りません）。そこで負の実軸から角度$\\delta > 0$の楔を外した角領域$S_\\delta$をとることで、$|s + t| \\ge (|s| + t)\\sin(\\delta/2)$という一様下界が分母を支えます。
:::

定数$C$の決定には、<!--ch:gamma-function-->[第12章](./ch12-gamma-function-and-reflection.md)<!--/ch-->で示したルジャンドルの倍数公式$\\Gamma(x)\\Gamma(x + \\frac{1}{2}) = 2^{1 - 2x}\\sqrt{\\pi}\\,\\Gamma(2x)$が鮮やかに働く<!--mn:mn-15-4-->。両辺の対数をとって$\\log\\Gamma(2x)$を左辺へ移したあと<!--ref:stirling-jensen#lem-15-1|補題 {n}.1-->[補題 15.1](#lem-15-1)<!--/ref--> (2)を代入すると、左辺は$C$を$2$個足して$1$個引くため$2C - C = C$がちょうど$1$個だけ残り、右辺の$\\sqrt{\\pi}$と$2^{1 - 2x}$の対数と釣り合って$C = \\frac{1}{2}\\log(2\\pi)$がひとりでに浮かび上がる。こうして**ジェームズ・スターリング**（James Stirling）の複素公式と、その微分による$\\Gamma'(s)/\\Gamma(s)$の漸近評価が同時に得られる。

::: margin mn-15-4 | ルジャンドルの倍数公式が定数$\\sqrt{2\\pi}$を決める理由 | ルジャンドルの倍数公式
ウォリスの積から$\\sqrt{2\\pi}$を求める方法もありますが、すでに手元にある倍数公式の両辺に対数表示を代入して$x \\to +\\infty$とするだけで、$C$に関する方程式$C = \\frac{1}{2}\\log(2\\pi)$が代数的に解けます。倍数公式の$\\sqrt{\\pi}$は$\\Gamma(1/2) = \\sqrt{\\pi}$から来ており、本書の順序ではこの値は<!--ref:gamma-function#thm-12-3|第{n}章 定理 {n}.3-->[第12章 定理 12.3](./ch12-gamma-function-and-reflection.md#thm-12-3)<!--/ref-->で相補公式と正の実軸上の正値性から定まり、ガウス積分$\\int_{-\\infty}^\\infty e^{-x^2}\\,dx$もこの値に等しいことが続いて導かれます。
:::

<a id="thm-15-1"></a>
> **定理 15.1（複素スターリング公式と$\\Gamma'/\\Gamma$の評価）**
> 任意の$\\delta \\in (0, \\pi)$に対し、角領域$S_\\delta := \\{s \\in U_0 : |\\operatorname{Arg} s| \\le \\pi - \\delta\\}$を定める。このとき：
>
> 1. すべての$s \\in U_0$で
>
>    $$
>    \\begin{aligned}
>    \\operatorname{Log}\\Gamma(s)
>    &= \\left(s - \\frac{1}{2}\\right)\\operatorname{Log} s - s \\\\
>    &\\quad + \\frac{1}{2}\\log(2\\pi) + R(s)
>    \\end{aligned}
>    $$
>
>    が成り立ち、$s \\in S_\\delta$で$|R(s)| \\le \\frac{1}{8\\sin^2(\\delta/2)\\,|s|}$。
> 2. $s^{s - 1/2} := \\exp\\bigl((s - \\frac{1}{2})\\operatorname{Log} s\\bigr)$とおくと、$s \\in S_\\delta,\\ |s| \\ge 1$で一様に
>
>    $$
>    \\Gamma(s)
>    = \\sqrt{2\\pi}\\,s^{s - 1/2} e^{-s}\\left(1 + O_\\delta\\left(\\frac{1}{|s|}\\right)\\right).
>    $$
>
> 3. $R$は$U_0$上正則で、すべての$s \\in U_0$で
>
>    $$
>    \\frac{\\Gamma'(s)}{\\Gamma(s)}
>    = \\operatorname{Log} s - \\frac{1}{2s} + R'(s)
>    $$
>
>    が成り立ち、$s \\in S_\\delta$で$|R'(s)| \\le \\frac{1}{8\\sin^3(\\delta/2)\\,|s|^2}$。

**証明.** **ステップ1（$R(s)$の評価）.** $s = r e^{i\\theta} \\in S_\\delta$（$r = |s| > 0,\\ |\\theta| \\le \\pi - \\delta$）と$t \\ge 0$をとる。$\\cos\\theta \\ge -\\cos\\delta = \\sin^2\\frac{\\delta}{2} - \\cos^2\\frac{\\delta}{2}$より
$$
\\begin{aligned}
|s + t|^2
&= r^2 + 2rt\\cos\\theta + t^2 \\\\
&\\ge (r - t)^2\\cos^2\\frac{\\delta}{2} \\\\
&\\quad + (r + t)^2\\sin^2\\frac{\\delta}{2} \\\\
&\\ge (r + t)^2\\sin^2\\frac{\\delta}{2}.
\\end{aligned}
$$
$\\sin\\frac{\\delta}{2} > 0$ゆえ平方根をとれば、$s \\in S_\\delta,\\ t \\ge 0$に対し角領域$S_\\delta$上で分母の一様下界$|s + t| \\ge (|s| + t)\\sin\\frac{\\delta}{2}$を得る。よって$|\\widetilde{B}_2(t)| \\le \\frac{1}{8}$から
$$
|R(s)|
\\le \\int_0^\\infty \\frac{1/8}{(|s| + t)^2 \\sin^2(\\delta/2)}\\,dt
= \\frac{1}{8\\sin^2(\\delta/2)\\,|s|}.
$$

**ステップ2（定数$C$の決定）.** 実数$x \\ge 1$（$x \\in S_{\\pi/2}$ゆえ$|R(x)| \\le \\frac{1}{4x}$）に対し、ルジャンドルの倍数公式の対数
$$
\\begin{aligned}
&\\log\\Gamma(x) + \\log\\Gamma\\left(x + \\frac{1}{2}\\right) \\\\
&\\quad - \\log\\Gamma(2x) \\\\
&\\quad = (1 - 2x)\\log 2 + \\frac{1}{2}\\log\\pi
\\end{aligned}
$$
の左辺へ<!--ref:stirling-jensen#lem-15-1|補題 {n}.1-->[補題 15.1](#lem-15-1)<!--/ref--> (2)と、主値対数の線形近似評価（$\\frac{1}{2x} \\le \\frac{1}{2}$）による$x\\log\\bigl(x + \\frac{1}{2}\\bigr) = x\\log x + \\frac{1}{2} + O(x^{-1})$を代入すると、
$$
\\begin{aligned}
\\text{左辺}
&= \\left(x - \\frac{1}{2}\\right)\\log x - x + C \\\\
&\\quad + x\\log x + \\frac{1}{2} - \\left(x + \\frac{1}{2}\\right) + C \\\\
&\\quad - \\left(2x - \\frac{1}{2}\\right)(\\log 2 + \\log x) + 2x - C \\\\
&\\quad + O(x^{-1}) \\\\
&= C + \\left(\\frac{1}{2} - 2x\\right)\\log 2 + O(x^{-1}).
\\end{aligned}
$$
右辺$(1 - 2x)\\log 2 + \\frac{1}{2}\\log\\pi = (\\frac{1}{2} - 2x)\\log 2 + \\frac{1}{2}\\log(2\\pi)$と比べて$x \\to +\\infty$とすれば$C = \\frac{1}{2}\\log(2\\pi)$を得、(1)が従う。

**ステップ3（(2)(3)の証明）.** **(2)** $\\Gamma(s) = e^{L(s)} = \\sqrt{2\\pi}\\,s^{s - 1/2} e^{-s} e^{R(s)}$。$s \\in S_\\delta,\\ |s| \\ge 1$で$|R(s)| \\le c_\\delta := \\frac{1}{8\\sin^2(\\delta/2)}$、また$|e^w - 1| = \\left|\\sum_{m=1}^\\infty \\frac{w^m}{m!}\\right| \\le |w|e^{|w|}$ゆえ
$$
|e^{R(s)} - 1|
\\le e^{c_\\delta}|R(s)|
\\le \\frac{c_\\delta e^{c_\\delta}}{|s|}.
$$

**(3)** 固定$t > 0$に対し$s \\mapsto \\frac{\\widetilde{B}_2(t)}{(s + t)^2}$は$U_0$上正則で、$\\widetilde{B}_2$の連続性より被積分関数は$U_0 \\times (0, \\infty)$上連続である。任意の非空コンパクト集合$K \\subset U_0$はある$\\delta_K \\in (0, \\pi),\\ r_K > 0$で$K \\subset S_{\\delta_K} \\cap \\{|s| \\ge r_K\\}$に収まり、$K \\times (0, \\infty)$上で広義可積分な優関数$\\frac{1}{8\\sin^2(\\delta_K/2)\\,(r_K + t)^2}$を持つ。パラメータ付き広義積分の正則性と微分より$R$は$U_0$上正則で$R'(s) = 2\\int_0^\\infty \\frac{\\widetilde{B}_2(t)}{(s + t)^3}\\,dt$。(1)を微分すれば$\\frac{\\Gamma'(s)}{\\Gamma(s)} = \\operatorname{Log} s - \\frac{1}{2s} + R'(s)$を得、$s \\in S_\\delta$でステップ1の下界から
$$
|R'(s)|
\\le 2\\int_0^\\infty \\frac{1/8}{(|s| + t)^3 \\sin^3(\\delta/2)}\\,dt
= \\frac{1}{8\\sin^3(\\delta/2)\\,|s|^2}.
$$
以上で証明が終わる。$\\blacksquare$

この定理が実軸と垂直線上でどう働くかを見比べよう。まず正の実軸$s = x \\to +\\infty$上では$\\operatorname{Arg}(x) = 0$ゆえ$L(x) = \\bigl(x - \\frac{1}{2}\\bigr)\\log x - x + \\frac{1}{2}\\log(2\\pi) + O(x^{-1})$となり、$|\\Gamma(x)|$は階乗型の$x^{x - 1/2}e^{-x}$で急増大する。これに対し、実部$\\sigma \\in \\mathbb{R}$を固定した垂直線$s = \\sigma + it$上で$|t| \\ge 1$が大きくなるとどうなるか。$\\operatorname{Log}(\\sigma + it) = \\log|s| + i\\operatorname{Arg}(\\sigma + it)$で$\\operatorname{Arg}(\\sigma + it) = \\frac{\\pi}{2}\\operatorname{sgn}(t) - \\frac{\\sigma}{t} + O_\\sigma(|t|^{-3})$だから、$L(\\sigma + it)$の実部は$-\\frac{\\pi}{2}|t| + \\bigl(\\sigma - \\frac{1}{2}\\bigr)\\log|t| + \\frac{1}{2}\\log(2\\pi) + O_\\sigma(|t|^{-1})$となり、**$|\\Gamma(\\sigma + it)|$はべき因子$|t|^{\\sigma - 1/2}$を伴いつつ$e^{-\\frac{\\pi}{2}|t|}$の速さで急激に減衰する**（<!--ex:stirling-jensen#exr-15-1|問題 {n}.1-->[問題 15.1](../exercises/ex15.md#exr-15-1)<!--/ex-->）。一方で$L(\\sigma + it)$の虚部（すなわち位相）は$t\\log|t| - t + \\frac{\\pi}{2}\\bigl(\\sigma - \\frac{1}{2}\\bigr)\\operatorname{sgn}(t) + O_\\sigma(|t|^{-1})$と展開され、$t \\to +\\infty$では$+\\infty$へ増加する一方、$t \\to -\\infty$では逆向きに$-\\infty$へ減少する。さらに、対数微分は$|t| \\ge 1$で
$$
\\frac{\\Gamma'(\\sigma + it)}{\\Gamma(\\sigma + it)}
= \\log|t| + i\\frac{\\pi}{2}\\operatorname{sgn}(t) + O_\\sigma\\left(\\frac{1}{|t|}\\right)
$$
を満たし、その虚部が$\\pm\\frac{\\pi}{2}$へ$O_\\sigma\\bigl(\\frac{1}{|t|}\\bigr)$の誤差で張り付く（<!--ex:stirling-jensen#exr-15-2|問題 {n}.2-->[問題 15.2](../exercises/ex15.md#exr-15-2)<!--/ex-->）。

::: tip ここを覚えておこう（後の章への伏線）：スターリング公式による増大の見通しと$N(T)$の主部
<!--ref:stirling-jensen#thm-15-1|定理 {n}.1-->[定理 15.1](#thm-15-1)<!--/ref-->は<!--ch:zeros-->[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->の$2$つの話題にそれぞれ異なる形で関わります。第$1$に、正の実軸上での$\\Gamma(x/2)$の漸近挙動は$\\xi(s)$の増大度と位数$1$の明確な見通しを与えます（なお、<!--ref:zeros#lem-17-1|第{n}章 補題 {n}.1-->[第17章 補題 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#lem-17-1)<!--/ref-->の実際の証明では複素スターリング公式は使わず、オイラー積分による$\\Gamma$の初等的な上下評価、$\\zeta$の評価、関数等式$\\xi(s) = \\xi(1 - s)$の対称性などを組み合わせて位数$1$を証明します）。第$2$に、複素スターリング公式が直接使われるのが<!--ref:zeros#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref-->であり、$\\Gamma$の偏角に因子$\\pi^{-s/2}$の寄与を合わせた$\\vartheta_{\\mathrm{RS}}(T) := \\operatorname{Im} L\\bigl(\\frac{1}{4} + \\frac{iT}{2}\\bigr) - \\frac{T}{2}\\log\\pi$を評価することで、零点個数公式$N(T)$の主部$\\frac{T}{2\\pi}\\log\\frac{T}{2\\pi} - \\frac{T}{2\\pi}$が導かれます（$\\log\\pi$の項は$\\Gamma$単体の偏角からではなく、$-\\frac{T}{2}\\log\\pi$の項と合わさって現れます）。
:::

---

<a id="sec-15-3"></a>
## §15.3 ブラシュケ因子とイェンセンの公式

::: prereq
### 定数判定と指数関数 | <!--ref:complex-powers#prop-6-2|第{n}章 §{n}.3 命題 {n}.2-->[第6章 §6.3 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->
導関数が零の正則関数の定数性（<!--ref:complex-powers#prop-6-1|命題 {n}.1-->[命題 6.1](./ch06-holomorphic-and-complex-powers.md#prop-6-1)<!--/ref-->）と$|e^w| = e^{\\operatorname{Re} w}$。

### 円周平均の性質 | <!--ref:cauchy-integral#thm-7-4|第{n}章 §{n}.3 定理 {n}.4-->[第7章 §7.3 定理 7.4](./ch07-cauchy-integral-and-analyticity.md#thm-7-4)<!--/ref-->
正則関数（したがってその実部）に対する円の中心値と円周平均の一致。

### 零点の孤立性と除去可能特異点定理 | <!--ref:residues#thm-9-2|第{n}章 §{n}.2 定理 {n}.2-->[第9章 §9.2 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->
零点の孤立性（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）と、零点が相殺した商の正則な補完。

### 局所因数分解と零点の有限性 | <!--ref:argument-products#lem-10-1|第{n}章 §{n}.1 補題 {n}.1-->[第10章 §10.1 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->
局所因数分解$f(z) = (z - a)^m h(z)$とコンパクト集合内の零点の有限性。
:::

次に第$2$の橋、「関数の増大度」と「零点個数」を結ぶ公式へ移ろう。

$f$を原点を含む大きい円板上で正則とし、$f(0) \\ne 0$とする。もし$D(0, R)$とその境界$|z| = R$上に$f$の零点が$1$つもなければ、星形領域で$f'/f$を積分することで$f = e^L$と書け、実部$\\operatorname{Re} L = \\log|f|$に円周平均の性質を当てはめるだけで
$$
\\log|f(0)| = \\frac{1}{2\\pi}\\int_0^{2\\pi} \\log|f(R e^{i\\theta})|\\,d\\theta
$$
が成り立つ。では、円板$D(0, R)$の中に零点$a$（$0 < |a| < R$）が入っていたらどうなるか。たとえば$f(z) = z - 1$を$R = 2$で調べると、$|f(0)| = 1$ゆえ$\\log|f(0)| = 0$であるのに対し、円周$|z| = 2$上では$|2e^{i\\theta} - 1| = 2|1 - e^{-i\\theta}/2|$（$1$から$3$まで動く）より$\\log|2e^{i\\theta} - 1| = \\log 2 + \\operatorname{Re}\\operatorname{Log}(1 - e^{-i\\theta}/2)$となり、第$2$項は$\\theta \\mapsto 2\\pi - \\theta$によって$D(0, 2)$上正則な$\\operatorname{Log}(1 - z/2)$の単位円周平均$\\operatorname{Re}\\operatorname{Log} 1 = 0$に帰着して消えるため、対数平均は$\\log 2 > 0$となる。一方、同じ関数$f(z) = z - 1$を$R = 1$で調べると零点$b = 1$がちょうど境界$|z| = 1$上に乗り、$\\theta = 0$で$\\log|e^{i\\theta} - 1| \\to -\\infty$となるにもかかわらず、対数平均は$0 = \\log|f(0)| + \\log(1/1)$に一致する。

<!--ch:argument-products-->[第10章](./ch10-argument-principle-and-rouche.md)<!--/ch-->の偏角の原理（<!--ref:argument-products#thm-10-1|定理 {n}.1-->[定理 10.1](./ch10-argument-principle-and-rouche.md#thm-10-1)<!--/ref-->）では$f'/f$を積分するため境界上の零点が$1/(z - b)$の極を作って積分を阻み、内部の零点個数を測るにも境界の位相回転を精密に追う必要があった。これに対し、対数絶対値$\\log|f|$を用いるイェンセンの公式では境界零点が弱い対数特異性にとどまり、しかも位相を追わずに増大度の上界だけから零点個数を上から抑えられる。

この増え分をぴったり測る魔法の道具が、円周$|z| = R$上では絶対値が恒等的に$1$のまま、円の内部の零点$a$だけを正確に割り去る**ブラシュケ因子**（Blaschke factor）
$$
B_{a, R}(z) := \\frac{R(z - a)}{R^2 - \\overline{a}z}
$$
である<!--mn:mn-15-5-->。単純因子$z - a$で直接割ると円周$|z| = R$上の大きさが変わってしまうが、分母に$R^2 - \\overline{a}z$を添えることで、$|z| = R$上のすべての点で$|B_{a, R}(z)| = 1$が保たれる！ その代わり$0 < |a| < R$（とくに$a \\ne 0$）に対して原点では$|B_{a, R}(0)| = |a|/R \\in (0, 1)$だから、$f(z)$を$B_{a, R}(z)$で割った関数は円周上の大きさを$1$ミリも変えないまま原点での絶対値が$\\frac{R}{|a|}$倍に持ち上がる。この持ち上げ量$\\log\\frac{R}{|a|}$をすべての円内零点（重複度込み）について足し合わせたものが、まさに円周対数平均と$\\log|f(0)|$の差に一致する――これが**ヨハン・イェンセン**（Johan Jensen）の公式の幾何学的な仕組みである。

::: margin mn-15-5 | 単位円板のメビウス変換としての正体 | ブラシュケ因子
$w = z/R$と$\\alpha = a/R$（$|\\alpha| < 1$）に正規化すると、$B(w) := B_{a, R}(Rw) = \\frac{w - \\alpha}{1 - \\overline{\\alpha}w}$は$1 - |B(w)|^2 = \\frac{(1 - |\\alpha|^2)(1 - |w|^2)}{|1 - \\overline{\\alpha}w|^2}$を満たし、逆写像$u \\mapsto \\frac{u + \\alpha}{1 + \\overline{\\alpha}u}$を持つため、単位円板を単位円板自身へ、単位円周を単位円周へ写すメビウス自己同型です。写像$B$自身は点$\\alpha$を$0$へ写し、したがって$f(z)$を$B_{a, R}(z)$で割る操作は境界$|z| = R$上の絶対値を変えずに$f$の零点$a$を重複度$1$つ分だけ取り除きます。
:::

さらに境界$|z| = R$上に零点$b = Re^{i\\phi}$が乗っていても、$\\theta = \\phi$の周りで$|1 - e^{i(\\theta - \\phi)}| = 2|\\sin\\frac{\\theta - \\phi}{2}|$が作るのは対数的な特異性$\\log|\\theta - \\phi|$にとどまるため、広義リーマン積分$\\int_0^{2\\pi} \\log|1 - e^{i(\\theta - \\phi)}|\\,d\\theta$は絶対収束する。しかも絶対可積分性とは別に、倍角公式を用いた置換計算によってこの積分値がちょうど$0$になることも証明でき（下の<!--ref:stirling-jensen#lem-15-2|補題 {n}.2-->[補題 15.2](#lem-15-2)<!--/ref--> (3)）、公式は境界零点込みでそのまま成立する<!--mn:mn-15-6-->。

::: margin mn-15-6 | 境界に零点があるときの広義積分 | 境界零点
円周$|z| = R$上に零点があると、$\\log|f(Re^{i\\theta})|$はその偏角で$-\\infty$へ発散します。しかし$\\int_0^1 |\\log t|\\,dt = 1 < \\infty$と同じく対数の特異性は十分弱く、広義リーマン積分は絶対収束して、しかも$\\log(R/|b|) = \\log 1 = 0$と釣り合います。
:::

<a id="lem-15-2"></a>
> **補題 15.2（ブラシュケ因子と境界特異積分）**
> 1. 開円板$D(0, \\rho)$（$\\rho > 0$）上で正則で零点を持たない$g$に対し、$D(0, \\rho)$上正則で$e^{L(z)} = g(z)$を満たす$L$が存在する。とくに任意の$0 < R < \\rho$で
>
>    $$
>    \\log|g(0)| = \\frac{1}{2\\pi}\\int_0^{2\\pi} \\log|g(R e^{i\\theta})|\\,d\\theta.
>    $$
>
> 2. $R > 0$と$a \\in D(0, R)$に対し、$B_{a, R}(z)$は$a = 0$なら全平面$\\mathbb{C}$、$a \\ne 0$なら$D(0, R_a)$（$R_a := R^2/|a| > R$）上で正則であり、唯一の単純零点$a$を持ち、$|z| = R$で$|B_{a, R}(z)| = 1$、$|B_{a, R}(0)| = \\frac{|a|}{R}$。
> 3. 任意の$\\phi \\in \\mathbb{R}$に対し、広義リーマン積分$\\int_0^{2\\pi} \\log|1 - e^{i(\\theta - \\phi)}|\\,d\\theta$は絶対収束して$0$に等しい。

**証明.** **(1)** 星形領域$D(0, \\rho)$上で$g'/g$は正則ゆえ、$e^{w_0} = g(0)$なる$w_0$を選び$L(z) := w_0 + \\int_{[0, z]}\\frac{g'(w)}{g(w)}\\,dw$とすれば$(g e^{-L})' = 0$かつ$g(0)e^{-L(0)} = 1$より$e^{L} = g$。$\\operatorname{Re} L = \\log|g|$ゆえ、$L$の円周平均公式の実部をとればよい。

**(2)** $a = 0$なら$B_{0, R}(z) = z/R$で自明。$0 < |a| < R$では$|z| < R^2/|a|$で分母$R^2 - \\overline{a}z \\ne 0$ゆえ正則、零点は$a$（$1$位）のみ、$|B_{a, R}(0)| = |a|/R$。$|z| = R$では$R^2 = z\\overline{z}$より
$$
|R^2 - \\overline{a}z|
= |z\\overline{z} - \\overline{a}z|
= R\\,|z - a|,
$$
よって$|B_{a, R}(z)| = 1$である。

**(3)** 周期$2\\pi$より$\\phi = 0$で示せばよい。$\\theta \\in (0, 2\\pi)$で$|1 - e^{i\\theta}| = |e^{-i\\theta/2} - e^{i\\theta/2}| = 2\\sin\\frac{\\theta}{2} > 0$。$[0, \\frac{\\pi}{2}]$上で$\\sin u$は凹関数ゆえ弦と$u = 0$の接線から$\\frac{2}{\\pi}u \\le \\sin u \\le u$、よって$u \\in (0, \\frac{\\pi}{2}]$で$\\frac{4}{\\pi}u \\le 2\\sin u \\le 2u \\le \\pi$より$|\\log(2\\sin u)| \\le |\\log u| + \\log\\pi$。$|\\log u|$を$u = 1$で分けると原始関数$u\\log u - u$（$\\lim_{u \\to 0+} u\\log u = 0$）より
$$
\\int_0^{\\pi/2} |\\log u|\\,du
= \\int_0^1 (-\\log u)\\,du + \\int_1^{\\pi/2} \\log u\\,du
< \\infty.
$$
対称性$\\sin(\\pi - u) = \\sin u$と合わせて両端で広義可積分ゆえ$I := \\int_0^{2\\pi} \\log\\bigl(2\\sin\\frac{\\theta}{2}\\bigr)\\,d\\theta$は絶対収束する。置換$u = \\theta/2$と対称性$\\sin(\\pi - u) = \\sin u,\\ \\sin(\\frac{\\pi}{2} - u) = \\cos u$により、
$$
\\begin{aligned}
I
&= 2\\int_0^\\pi \\log(2\\sin u)\\,du \\\\
&= 4\\int_0^{\\pi/2} \\log(2\\sin u)\\,du \\\\
&= 2\\int_0^{\\pi/2} \\bigl(\\log(2\\sin u) + \\log(2\\cos u)\\bigr)\\,du \\\\
&= 2\\int_0^{\\pi/2} \\log\\bigl(2\\sin(2u)\\bigr)\\,du.
\\end{aligned}
$$
$v = 2u$と置換すると$\\int_0^\\pi \\log(2\\sin v)\\,dv = \\frac{1}{2}I$ゆえ$I = \\frac{1}{2}I$、したがって$I = 0$。$\\blacksquare$

<a id="thm-15-2"></a>
> **定理 15.2（イェンセンの公式と零点個数の上界）**
> $R > 0$とし、$f$は$D(0, R')$（$R' > R$）上正則かつ恒等的に零でないとする。
>
> 1. **基本形**（$f(0) \\ne 0$、境界$|z| = R$上に零点なし）
>    $D(0, R)$内の零点を重複度だけ並べて$a_1, \\dots, a_m$とおくと（空なら和は$0$）、
>
>    $$
>    \\log|f(0)| + \\sum_{k=1}^m \\log\\frac{R}{|a_k|}
>    = \\frac{1}{2\\pi}\\int_0^{2\\pi} \\log|f(R e^{i\\theta})|\\,d\\theta.
>    $$
>
> 2. **一般形**
>    $p := \\operatorname{ord}_0(f) \\in \\mathbb{Z}_{\\ge 0}$とおき、$D(0, R) \\setminus \\{0\\}$内の零点を重複度だけ並べて$a_1, \\dots, a_m$とする。境界零点の有無にかかわらず右辺の広義リーマン積分は絶対収束して
>
>    $$
>    \\begin{aligned}
>    &\\log\\left|\\frac{f^{(p)}(0)}{p!}\\right| + p\\log R \\\\
>    &\\quad + \\sum_{k=1}^m \\log\\frac{R}{|a_k|} \\\\
>    &\\quad = \\frac{1}{2\\pi}\\int_0^{2\\pi} \\log|f(R e^{i\\theta})|\\,d\\theta.
>    \\end{aligned}
>    $$
>
> 3. **零点計数と上界**
>    $f(0) \\ne 0$のとき、各$t \\in (0, R]$に対し$\\overline{D(0, t)}$内の零点個数（重複度込み）を$n_f(t)$とおけば、
>
>    $$
>    \\begin{aligned}
>    \\int_0^R \\frac{n_f(t)}{t}\\,dt
>    &= \\frac{1}{2\\pi}\\int_0^{2\\pi} \\log|f(R e^{i\\theta})|\\,d\\theta \\\\
>    &\\quad - \\log|f(0)|.
>    \\end{aligned}
>    $$
>
>    とくに任意の$r \\in (0, R)$と$M_f(R) := \\max_{|z| = R}|f(z)|$に対し、$n_f(r)\\log\\frac{R}{r} \\le \\log\\frac{M_f(R)}{|f(0)|}$。

**証明.** **(1)** $\\overline{D(0, (R + R')/2)}$内の零点は有限個で$|z| = R$上に零点はないから、$R < R_1 < \\frac{R + R'}{2}$を十分$R$に近く選べば、$D(0, R_1)$内の零点は$a_1, \\dots, a_m$のみで、すべての$k$で$R_1 < R^2/|a_k|$となる。$D(0, R_1) \\setminus \\{a_1, \\dots, a_m\\}$上で
$$
g(z)
:= f(z)\\prod_{k=1}^m \\frac{1}{B_{a_k, R}(z)}
= f(z)\\prod_{k=1}^m \\frac{R^2 - \\overline{a_k}z}{R(z - a_k)}
$$
とおく（$m = 0$なら$g := f$）。局所因数分解と除去可能特異点定理より$g$は$D(0, R_1)$上正則かつ非零に補完される。<!--ref:stirling-jensen#lem-15-2|補題 {n}.2-->[補題 15.2](#lem-15-2)<!--/ref--> (1), (2)より
$$
\\begin{aligned}
\\log|g(0)|
&= \\frac{1}{2\\pi}\\int_0^{2\\pi} \\log|g(R e^{i\\theta})|\\,d\\theta \\\\
&= \\frac{1}{2\\pi}\\int_0^{2\\pi} \\log|f(R e^{i\\theta})|\\,d\\theta.
\\end{aligned}
$$
$|g(0)| = |f(0)|\\prod_{k=1}^m \\frac{R}{|a_k|}$の対数をとれば(1)を得る。

**(2)** 境界$|z| = R$上の零点（重複度込み）を$b_1, \\dots, b_\\ell$（$b_j = R e^{i\\phi_j}$、空なら空積$1$）とおくと、商
$$
\\widetilde{f}(z) := \\frac{f(z)}{z^p \\prod_{j=1}^\\ell (1 - z/b_j)}
$$
は$D(0, R')$上正則に補完され、$\\widetilde{f}(0) = \\frac{f^{(p)}(0)}{p!} \\ne 0$、境界零点なし、$D(0, R)$内の零点は$a_1, \\dots, a_m$となる。(1)を$\\widetilde{f}$へ適用する。境界零点の偏角$\\theta \\equiv \\phi_j \\pmod{2\\pi}$を除いたすべての$\\theta \\in [0, 2\\pi]$で
$$
\\begin{aligned}
\\log|f(R e^{i\\theta})|
&= \\log|\\widetilde{f}(R e^{i\\theta})| + p\\log R \\\\
&\\quad + \\sum_{j=1}^\\ell \\log|1 - e^{i(\\theta - \\phi_j)}|
\\end{aligned}
$$
が成り立つ。これらの偏角を除いた広義リーマン積分として両辺を積分すれば、境界零点の対数積分は<!--ref:stirling-jensen#lem-15-2|補題 {n}.2-->[補題 15.2](#lem-15-2)<!--/ref--> (3)より絶対収束して$0$となり、(2)を得る。

**(3)** $f(0) \\ne 0$ゆえ$p = 0$であり、零点の孤立性から$0$の十分近くで$n_f(t) = 0$。$t \\in (0, R)$で$n_f(t) = \\sum_{k=1}^m \\mathbf{1}_{[|a_k|, R]}(t)$（$m = 0$なら空和$0$、境界零点は端点$t = R$のみで積分に寄与しない）。ゆえに$m = 0$で両辺$0$、$m \\ge 1$で
$$
\\int_0^R \\frac{n_f(t)}{t}\\,dt
= \\sum_{k=1}^m \\int_{|a_k|}^R \\frac{dt}{t}
= \\sum_{k=1}^m \\log\\frac{R}{|a_k|}
$$
となり(2)から等式を得る。$n_f$は非負非減少で$|f(R e^{i\\theta})| \\le M_f(R)$ゆえ、
$$
\\begin{aligned}
n_f(r)\\log\\frac{R}{r}
&= \\int_r^R \\frac{n_f(r)}{t}\\,dt \\\\
&\\le \\int_0^R \\frac{n_f(t)}{t}\\,dt \\\\
&\\le \\log\\frac{M_f(R)}{|f(0)|}.
\\end{aligned}
$$
これで証明が終わる。$\\blacksquare$

<a id="fig-15-01"></a>
::: figure fig-15-01 対話型図解 15.1：イェンセンの公式と零点密度・増大度の釣り合い
1. 半径$R$を広げるとき、内部零点の寄与$\\sum \\log(R/|a_k|)$と、円周上の対数平均から$\\log|f(0)|$を引いた差$\\frac{1}{2\\pi}\\int_0^{2\\pi}\\log|f(Re^{i\\theta})|\\,d\\theta - \\log|f(0)|$が一致する様子を確かめよう。
2. $R = 1.50$のように境界$|z| = R$上に零点が乗る半径では、<!--ref:stirling-jensen#thm-15-2|定理 {n}.2-->[定理 15.2](#thm-15-2)<!--/ref--> (1)の基本形の前提から外れるため数値積分表示が休止する一方、(2)の広義積分としては絶対収束して値が連続に保たれることを区別して確認しよう。
:::

<!--ref:stirling-jensen#thm-15-2|定理 {n}.2-->[定理 15.2](#thm-15-2)<!--/ref--> (3) の最後の不等式――とりわけ$R = 2r$とおいたときの
$$
n_f(r) \\le \\frac{1}{\\log 2}\\log\\frac{M_f(2r)}{|f(0)|}
$$
は驚くほど強力である。$f(0) \\ne 0$かつ$\\alpha > 0$のとき、半径$2r$の円周上の最大値について$M_f(2r) \\le C\\exp(A r^\\alpha)$（$r \\ge 1$）が成り立つならば、半径$r$内の零点個数は$n_f(r) = O_{f, C, A}(r^\\alpha)$に抑えられることが即座に従うからである（<!--ex:stirling-jensen#exr-15-4|問題 {n}.4-->[問題 15.4](../exercises/ex15.md#exr-15-4)<!--/ex--> (1)）。たとえば次章では、位数$1$以下の整関数に対するこの上界が零点逆数和の収束$\\sum |a_k|^{-2} < \\infty$と$1$次標準積$P(z)$の絶対収束を保証し、さらに<!--ch:zeros-->[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->では実軸上で$\\operatorname{Re}\\zeta(\\sigma + iT)$と一致する正則関数$g_T(z) = \\frac{1}{2}\\bigl(\\zeta(z + iT) + \\zeta(z - iT)\\bigr)$に中心$2$の円板上でイェンセンの公式を当てはめて$\\operatorname{Re}\\zeta(\\sigma + iT)$の零点個数を$O(\\log T)$に封じ、リーマン＝フォン・マンゴルトの公式の剰余項$S(T) = O(\\log T)$を導き出す。

ただし、ここで$1$つの問題がまだ残っている。イェンセンの公式で零点の個数$n_f(r)$を抑えて標準積$P(z)$を組めても、$f(z) = e^{g(z)}z^m P(z)$の前面に付く**零点を持たない因子$e^{g(z)}$**の正体はまだ決まらない。たとえば<!--ch:infinite-products-->[第11章](./ch11-infinite-products-and-sine.md)<!--/ch-->で見た通り$e^{z^2}$のような余計な因子を掛けても零点の位置は変わらないからである。増大度の上界だけから$g(z)$を高々$1$次の多項式$A + Bz$へ閉じ込めるにはどうすればよいか――それが次章の課題である。

::: tip ここを覚えておこう（後の章への伏線）：2つの定量的道具の合流先
<!--ref:stirling-jensen#thm-15-2|定理 {n}.2-->[定理 15.2](#thm-15-2)<!--/ref-->（イェンセンの公式）は、次章（<!--ch:hadamard-product-->[第16章](./ch16-borel-caratheodory-and-hadamard-product.md)<!--/ch-->）で**アダマール分解定理**を証明する際の直接の土台となります。続く<!--ch:zeros-->[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->では、$\\xi(s)$の位数$1$自体はオイラー積分による$\\Gamma$の初等的な上下評価・$\\zeta$の評価・$\\xi$の対称性を組み合わせて証明され、複素スターリング公式は正の実軸での増大の見通しを与える役割にとどまります（<!--ref:zeros#lem-17-1|補題 {n}.1-->[補題 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#lem-17-1)<!--/ref-->）。一方、<!--ref:stirling-jensen#thm-15-1|定理 {n}.1-->[定理 15.1](#thm-15-1)<!--/ref-->（複素スターリング公式）は<!--ref:zeros#thm-17-3|定理 {n}.3-->[定理 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref-->で$\\vartheta_{\\mathrm{RS}}(T) = \\operatorname{Im}\\bigl(\\operatorname{Log}\\Gamma(\\frac{1}{4} + \\frac{iT}{2})\\bigr) - \\frac{T}{2}\\log\\pi$を評価して$N(T)$の主部$\\frac{T}{2\\pi}\\log\\frac{T}{2\\pi} - \\frac{T}{2\\pi}$を導くために用いられ（$\\log\\pi$の項は$\\Gamma$単体の偏角からではなく$-\\frac{T}{2}\\log\\pi$と合わせて現れます）、イェンセンの公式が誤差$S(T) = O(\\log T)$を生み出します（$S(T)$の定量的評価の雛形は<!--ex:stirling-jensen#exr-15-4|問題 {n}.4-->[問題 15.4](../exercises/ex15.md#exr-15-4)<!--/ex-->）。
:::

---

<a id="sec-15-4"></a>
## §15.4 演習問題

---

<a id="col-15-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――ド・モアブルとスターリング、そしてイェンセンの「対数と零点の平衡式」
#### 1. 階乗の近似をめぐるド・モアブルとスターリング（1730年）

大きな$n$に対して階乗$n!$や二項係数の中心項を見積もる問題は、18世紀前半の確率論と解析学の交点から発展した。1730年には**アブラハム・ド・モアブル**（Abraham de Moivre）の著書『Miscellanea Analytica』およびその補遺（*Supplementum*）と、スターリングの著書『Methodus Differentialis』が相次いで刊行されており、両者は書簡や研究成果の交流を通じて今日スターリングの公式と呼ばれる漸近表示の確立に深く関わった（両者の研究・交流および補遺の関係の歴史的経緯については[\`[StirHist]\`](../references/bibliography.md#bib-stirhist)を参照）。

その後、対数ガンマ関数の複素変数への漸近展開と剰余項の評価は、**トーマス・ヤン・スティルチェス**（Thomas Jan Stieltjes）の1889年論文（[\`[Sti1889]\`](../references/bibliography.md#bib-sti1889)）などを通じて精密に研究された。本章の<!--ref:stirling-jensen#thm-15-1|定理 {n}.1-->[定理 15.1](#thm-15-1)<!--/ref-->で採用した、星形領域$U_0$上の正則対数$\\operatorname{Log}\\Gamma(s)$・周期関数$\\widetilde{B}_2(t)$によるオイラー＝マクローリン表示・ルジャンドルの倍数公式を組み合わせた証明は、古典的成果を踏まえた現代的な再構成（[\`[Tit86]\`](../references/bibliography.md#bib-tit86)、[\`[Dav00]\`](../references/bibliography.md#bib-dav00)等）である。

#### 2. イェンセンの1899年論文（全6ページ）と現代の再構成

イェンセンが今日「イェンセンの公式」と呼ばれる等式を発表したのは、*Acta Mathematica* 第22巻（1899年）pp. 359–364 の全6ページの論文（[\`[Jen1899]\`](../references/bibliography.md#bib-jen1899)）である。

年代順に注意しておくと、**ジャック・アダマール**（Jacques Hadamard）が整関数の無限積分解を確立した1893年論文（[\`[Had1893]\`](../references/bibliography.md#bib-had1893)）は、イェンセンの1899年論文より6年早い。したがってアダマール自身の原論文はイェンセンの公式に依拠していない。一方、現代の教科書や本書の<!--ch:hadamard-product-->[第16章](./ch16-borel-caratheodory-and-hadamard-product.md)<!--/ch-->では、増大度から零点個数を簡潔に制御できるイェンセンの公式を先に準備してアダマール分解定理を組み立てるという、歴史的順序とは別の現代的な再構成をとっている。
:::
`,Ae=`# 第<!--chnum:stirling-jensen-->15<!--/chnum-->章 演習問題

以下の各問題は、<!--ref:preface#sec-1-1|{label}-->[第1章](../chapters/ch01-preface.md#sec-1-1)<!--/ref-->〜<!--ref:stirling-jensen#sec-15-1|{label}（§{n}.1〜§{n}.3）-->[第15章（§15.1〜§15.3）](../chapters/ch15-stirling-formula-and-jensen.md#sec-15-1)<!--/ref-->の定義・補題・定理および大学初年次の微分積分学・線形代数・集合と位相のみで解くことができる。

---

<a id="exr-15-1"></a>
### 問題 15.1（計算・証明｜★★☆）
複素スターリング公式（<!--ref:stirling-jensen#thm-15-1|定理 {n}.1-->[定理 15.1](../chapters/ch15-stirling-formula-and-jensen.md#thm-15-1)<!--/ref-->）を用いて、自然数の階乗の漸近評価と垂直帯上の$|\\Gamma(\\sigma + it)|$の指数減衰公式を導け。

1. 剰余積分$R(s) = -\\int_0^\\infty \\frac{\\widetilde{B}_2(t)}{(s + t)^2}\\,dt$に対して、すべての実数$x > 0$で
   $$
   0 < R(x) \\le \\frac{1}{8x}
   $$
   が成り立つことを示し、すべての$n \\in \\mathbb{N}$に対する両側評価
   $$
   1 < \\frac{n!}{\\sqrt{2\\pi n}\\,(n/e)^n} \\le e^{1/(8n)}
   $$
   およびスターリングの階乗公式$n! \\sim \\sqrt{2\\pi n}\\,(n/e)^n$（$n \\to \\infty$）を導け。
2. 任意の実数$\\sigma_1 \\le \\sigma_2$を固定する。垂直帯$\\sigma_1 \\le \\sigma \\le \\sigma_2$かつ$|t| \\ge 1$を満たすすべての$s = \\sigma + it$に対して、
   $$
   \\begin{aligned}
   |\\Gamma(\\sigma + it)|
   &= \\sqrt{2\\pi}\\,|t|^{\\sigma - 1/2} e^{-\\frac{\\pi}{2}|t|} \\\\
   &\\quad \\times \\left(1 + O_{\\sigma_1, \\sigma_2}\\left(\\frac{1}{|t|}\\right)\\right)
   \\end{aligned}
   $$
   が成り立つことを証明せよ（暗黙定数は$\\sigma_1, \\sigma_2$のみに依存する）。

::: details ヒント
1. $\\widetilde{B}_2(t) = \\frac{1}{2}\\{t\\}(\\{t\\} - 1)$は各開区間$(k, k + 1)$で厳密に負であり、$-\\frac{1}{8} \\le \\widetilde{B}_2(t) \\le 0$を満たす。$n! = \\Gamma(n + 1) = n\\Gamma(n)$なので$\\log(n!) = \\log n + \\log\\Gamma(n)$に対数ガンマのスターリング公式の$s = n$を代入する。
2. 共役対称性$|\\Gamma(\\sigma - it)| = |\\Gamma(\\sigma + it)|$により$t \\ge 1$に帰着する。$M := \\max(|\\sigma_1|, |\\sigma_2|, 1)$とおけば$\\delta := \\arctan(1/M)$に対して$\\sigma + it \\in S_\\delta$。$\\log|\\Gamma(\\sigma + it)| = \\operatorname{Re}(\\operatorname{Log}\\Gamma(\\sigma + it))$において$\\operatorname{Arg}(\\sigma + it) = \\frac{\\pi}{2} - \\arctan\\frac{\\sigma}{t}$と$|\\arctan u - u| \\le \\frac{|u|^3}{3}$を使う。
:::

::: details 解答
1. 任意の実数$t \\in \\mathbb{R}$に対し$-\\frac{1}{8} \\le \\widetilde{B}_2(t) \\le 0$であり、各開区間$(k, k + 1)$上では$\\widetilde{B}_2(t) < 0$である。ゆえに正の実数$x > 0$に対して被積分関数$-\\frac{\\widetilde{B}_2(t)}{(x + t)^2}$は非負かつ区間$(0, 1)$上で厳密に正であり、
   $$
   \\begin{aligned}
   0 < R(x)
   &= \\int_0^\\infty \\frac{-\\widetilde{B}_2(t)}{(x + t)^2}\\,dt \\\\
   &\\le \\int_0^\\infty \\frac{1/8}{(x + t)^2}\\,dt \\\\
   &= \\frac{1}{8x}
   \\end{aligned}
   $$
   が成り立つ。

   $n \\in \\mathbb{N}$に対し$\\Gamma(n + 1) = n\\Gamma(n)$（<!--ref:gamma-function#thm-12-1|第{n}章 定理 {n}.1-->[第12章 定理 12.1](../chapters/ch12-gamma-function-and-reflection.md#thm-12-1)<!--/ref--> (2)）の対数をとり、<!--ref:stirling-jensen#thm-15-1|定理 {n}.1-->[定理 15.1](../chapters/ch15-stirling-formula-and-jensen.md#thm-15-1)<!--/ref--> (1)を$s = n$へ適用すると、
   $$
   \\begin{aligned}
   \\log(n!)
   &= \\log n + \\log\\Gamma(n) \\\\
   &= \\left(n + \\frac{1}{2}\\right)\\log n - n \\\\
   &\\quad + \\frac{1}{2}\\log(2\\pi) + R(n).
   \\end{aligned}
   $$
   したがって指数をとれば
   $$
   \\frac{n!}{\\sqrt{2\\pi n}\\,(n/e)^n} = e^{R(n)}
   $$
   を得る。$0 < R(n) \\le \\frac{1}{8n}$より$1 < e^{R(n)} \\le e^{1/(8n)}$がすべての$n \\in \\mathbb{N}$で成り立ち、$n \\to \\infty$で$e^{1/(8n)} \\to 1$ゆえ挟み撃ちの原理から$n! \\sim \\sqrt{2\\pi n}\\,(n/e)^n$が従う。

2. 共役対称性$\\Gamma(\\overline{s}) = \\overline{\\Gamma(s)}$（<!--ref:gamma-function#thm-12-1|第{n}章 定理 {n}.1-->[第12章 定理 12.1](../chapters/ch12-gamma-function-and-reflection.md#thm-12-1)<!--/ref--> (3)）より$|\\Gamma(\\sigma - it)| = |\\Gamma(\\sigma + it)|$ゆえ、$t \\ge 1$の場合を示せば十分である。

   $M := \\max(|\\sigma_1|, |\\sigma_2|, 1) \\ge 1$とおく。$\\sigma \\in [\\sigma_1, \\sigma_2]$かつ$t \\ge 1$のとき、$s = \\sigma + it \\in U_0$であり$\\frac{\\sigma}{t} \\ge -M$ゆえ、
   $$
   \\begin{aligned}
   \\operatorname{Arg}(\\sigma + it)
   &= \\frac{\\pi}{2} - \\arctan\\frac{\\sigma}{t} \\\\
   &\\le \\frac{\\pi}{2} + \\arctan M \\\\
   &= \\pi - \\arctan\\frac{1}{M}.
   \\end{aligned}
   $$
   ここで$\\delta := \\arctan\\frac{1}{M} \\in \\bigl(0, \\frac{\\pi}{4}\\bigr]$とおけば、$\\sigma + it \\in S_\\delta$かつ$|s| \\ge t \\ge 1$である。

   <!--ref:stirling-jensen#thm-15-1|定理 {n}.1-->[定理 15.1](../chapters/ch15-stirling-formula-and-jensen.md#thm-15-1)<!--/ref--> (1)の実部をとると、$\\log|\\Gamma(s)| = \\operatorname{Re}\\bigl(\\operatorname{Log}\\Gamma(s)\\bigr)$より
   $$
   \\begin{aligned}
   \\log|\\Gamma(\\sigma + it)|
   &= \\left(\\sigma - \\frac{1}{2}\\right)\\log|s| - t\\operatorname{Arg} s \\\\
   &\\quad - \\sigma + \\frac{1}{2}\\log(2\\pi) + \\operatorname{Re} R(s).
   \\end{aligned}
   $$
   各項を$t \\ge 1$で評価する（以下の暗黙定数は$\\sigma_1, \\sigma_2$のみに依存）：
   - $\\log|s| = \\log t + \\frac{1}{2}\\log\\bigl(1 + \\frac{\\sigma^2}{t^2}\\bigr)$であり、$u \\ge 0$で$0 \\le \\log(1 + u) \\le u$ゆえ$\\left|\\frac{1}{2}\\log\\bigl(1 + \\frac{\\sigma^2}{t^2}\\bigr)\\right| \\le \\frac{M^2}{2t^2}$。したがって
     $$
     \\begin{aligned}
     \\left(\\sigma - \\frac{1}{2}\\right)\\log|s|
     &= \\left(\\sigma - \\frac{1}{2}\\right)\\log t \\\\
     &\\quad + O_{\\sigma_1, \\sigma_2}\\left(\\frac{1}{t^2}\\right).
     \\end{aligned}
     $$
   - 任意の実数$u \\in \\mathbb{R}$に対し$\\arctan u - u = -\\int_0^u \\frac{v^2}{1 + v^2}\\,dv$ゆえ$|\\arctan u - u| \\le \\frac{|u|^3}{3}$である。よって
     $$
     \\begin{aligned}
     -t\\operatorname{Arg} s - \\sigma
     &= -\\frac{\\pi}{2}t + t\\left(\\arctan\\frac{\\sigma}{t} - \\frac{\\sigma}{t}\\right) \\\\
     &= -\\frac{\\pi}{2}t + O_{\\sigma_1, \\sigma_2}\\left(\\frac{1}{t^2}\\right).
     \\end{aligned}
     $$
   - 剰余項は$|s| \\ge t$より
     $$
     \\begin{aligned}
     |R(s)|
     &\\le \\frac{1}{8\\sin^2(\\delta/2)\\,|s|} \\\\
     &\\le \\frac{1}{8\\sin^2(\\delta/2)\\,t} \\\\
     &= O_{\\sigma_1, \\sigma_2}\\left(\\frac{1}{t}\\right)
     \\end{aligned}
     $$
     を満たす。

   以上を合算すると、ある定数$C = C(\\sigma_1, \\sigma_2) > 0$に対し$|E(\\sigma, t)| \\le \\frac{C}{t}$を満たす実関数$E(\\sigma, t)$が存在して、
   $$
   \\begin{aligned}
   \\log|\\Gamma(\\sigma + it)|
   &= \\frac{1}{2}\\log(2\\pi) + \\left(\\sigma - \\frac{1}{2}\\right)\\log t \\\\
   &\\quad - \\frac{\\pi}{2}t + E(\\sigma, t).
   \\end{aligned}
   $$
   $t \\ge 1$では$|E(\\sigma, t)| \\le C$ゆえ
   $$
   \\begin{aligned}
   |e^{E(\\sigma, t)} - 1|
   &\\le |E(\\sigma, t)| e^C \\\\
   &\\le \\frac{C e^C}{t}
   \\end{aligned}
   $$
   となり、指数をとって主張の漸近公式を得る。$\\blacksquare$
:::

---

<a id="exr-15-2"></a>
### 問題 15.2（計算・証明｜★★☆）
<!--ref:stirling-jensen#thm-15-1|定理 {n}.1-->[定理 15.1](../chapters/ch15-stirling-formula-and-jensen.md#thm-15-1)<!--/ref--> (3) を用いて、垂直帯$\\sigma_1 \\le \\sigma \\le \\sigma_2$における対数微分$\\frac{\\Gamma'}{\\Gamma}(\\sigma + it)$の漸近挙動を調べよ。

1. 任意の実数$\\sigma_1 \\le \\sigma_2$に対し、$\\sigma_1 \\le \\sigma \\le \\sigma_2$かつ$|t| \\ge 1$で一様に
   $$
   \\frac{\\Gamma'(\\sigma + it)}{\\Gamma(\\sigma + it)}
   = \\log|t| + i\\frac{\\pi}{2}\\operatorname{sgn}(t) + O_{\\sigma_1, \\sigma_2}\\left(\\frac{1}{|t|}\\right)
   $$
   が成り立つことを証明せよ（$\\operatorname{sgn}(t) = +1\\ (t > 0),\\ -1\\ (t < 0)$）。
2. とくに実部と虚部を取り出し、$t \\ge 2$のとき
   $$
   \\operatorname{Re}\\frac{\\Gamma'(s/2)}{\\Gamma(s/2)}
   = \\log t + O_{\\sigma_1, \\sigma_2}(1)
   $$
   （$s = \\sigma + it,\\ \\sigma_1 \\le \\sigma \\le \\sigma_2$）となること、および$\\sigma = \\frac{1}{2},\\ t \\ge 2$のとき$\\operatorname{Im}\\frac{\\Gamma'}{\\Gamma}\\bigl(\\frac{1}{4} + \\frac{it}{2}\\bigr) = \\frac{\\pi}{2} + O(t^{-1})$を示せ。

::: details ヒント
1. 共役対称性$\\frac{\\Gamma'(\\overline{s})}{\\Gamma(\\overline{s})} = \\overline{\\frac{\\Gamma'(s)}{\\Gamma(s)}}$により$t \\ge 1$の場合に帰着する。問題 15.1 (2) と同じ$\\delta = \\arctan(1/M)$をとり、$\\operatorname{Log}(\\sigma + it) = \\log|\\sigma + it| + i\\operatorname{Arg}(\\sigma + it)$を$\\log t + i\\frac{\\pi}{2} + O_{\\sigma_1, \\sigma_2}(t^{-1})$に展開する。残る$-\\frac{1}{2s} + R'(s)$は$|s| \\ge t$より$O_{\\sigma_1, \\sigma_2}(t^{-1})$に収まる。
2. (1)へ$s/2 = \\frac{\\sigma}{2} + i\\frac{t}{2}$を代入すれば$\\log(t/2) = \\log t - \\log 2$の差が$O(1)$に吸収される。後半は$\\sigma/2 = \\frac{1}{4}$かつ虚部$t/2 \\ge 1$として(1)の虚部をとる。
:::

::: details 解答
1. 各$s \\in U_0$で共役対称性$\\Gamma(\\overline{s}) = \\overline{\\Gamma(s)}$を差商へ用いると、
   $$
   \\begin{aligned}
   \\Gamma'(\\overline{s})
   &= \\lim_{h \\to 0}\\frac{\\Gamma(\\overline{s} + h) - \\Gamma(\\overline{s})}{h} \\\\
   &= \\lim_{h \\to 0}\\overline{\\left(\\frac{\\Gamma(s + \\overline{h}) - \\Gamma(s)}{\\overline{h}}\\right)} \\\\
   &= \\overline{\\Gamma'(s)}
   \\end{aligned}
   $$
   となり、ゆえに$\\frac{\\Gamma'(\\overline{s})}{\\Gamma(\\overline{s})} = \\overline{\\frac{\\Gamma'(s)}{\\Gamma(s)}}$が成り立つ。右辺の$\\log|t| + i\\frac{\\pi}{2}\\operatorname{sgn}(t)$も$t \\mapsto -t$で複素共役に移るため、$t \\ge 1$の場合を示せば十分である。

   $M := \\max(|\\sigma_1|, |\\sigma_2|, 1) \\ge 1$および$\\delta := \\arctan\\frac{1}{M} \\in (0, \\frac{\\pi}{4}]$とおけば、$\\sigma \\in [\\sigma_1, \\sigma_2],\\ t \\ge 1$に対し$s = \\sigma + it \\in S_\\delta$かつ$|s| \\ge t \\ge 1$である。<!--ref:stirling-jensen#thm-15-1|定理 {n}.1-->[定理 15.1](../chapters/ch15-stirling-formula-and-jensen.md#thm-15-1)<!--/ref--> (3)より
   $$
   \\frac{\\Gamma'(s)}{\\Gamma(s)}
   = \\log|s| + i\\operatorname{Arg} s - \\frac{1}{2s} + R'(s).
   $$
   各項を$t \\ge 1$で評価する：
   - $\\log|s| - \\log t = \\frac{1}{2}\\log\\bigl(1 + \\frac{\\sigma^2}{t^2}\\bigr) \\in \\bigl[0, \\frac{M^2}{2t^2}\\bigr]$より$\\log|s| = \\log t + O_{\\sigma_1, \\sigma_2}(t^{-2})$。
   - $\\operatorname{Arg} s = \\frac{\\pi}{2} - \\arctan\\frac{\\sigma}{t}$であり、$|\\arctan u| \\le |u|$ゆえ$\\left|\\operatorname{Arg} s - \\frac{\\pi}{2}\\right| \\le \\frac{M}{t}$。
   - $\\left|-\\frac{1}{2s}\\right| \\le \\frac{1}{2t}$であり、$|R'(s)| \\le \\frac{1}{8\\sin^3(\\delta/2)\\,t^2} \\le \\frac{1}{8\\sin^3(\\delta/2)\\,t}$。

   すべてを合算すれば（$t^{-2} \\le t^{-1}$）、$\\sigma \\in [\\sigma_1, \\sigma_2]$かつ$t \\ge 1$で一様に
   $$
   \\frac{\\Gamma'(\\sigma + it)}{\\Gamma(\\sigma + it)}
   = \\log t + i\\frac{\\pi}{2} + O_{\\sigma_1, \\sigma_2}\\left(\\frac{1}{t}\\right)
   $$
   を得る。

2. $s = \\sigma + it$（$\\sigma_1 \\le \\sigma \\le \\sigma_2,\\ t \\ge 2$）に対し、$w := s/2 = \\frac{\\sigma}{2} + i\\frac{t}{2}$とおけば$\\frac{\\sigma_1}{2} \\le \\operatorname{Re} w \\le \\frac{\\sigma_2}{2}$かつ$\\operatorname{Im} w = \\frac{t}{2} \\ge 1$である。(1)を区間$[\\sigma_1/2, \\sigma_2/2]$と$w$へ適用して実部をとれば、
   $$
   \\begin{aligned}
   \\operatorname{Re}\\frac{\\Gamma'(s/2)}{\\Gamma(s/2)}
   &= \\log\\frac{t}{2} + O_{\\sigma_1, \\sigma_2}\\left(\\frac{1}{t}\\right) \\\\
   &= \\log t - \\log 2 + O_{\\sigma_1, \\sigma_2}\\left(\\frac{1}{t}\\right) \\\\
   &= \\log t + O_{\\sigma_1, \\sigma_2}(1).
   \\end{aligned}
   $$
   また$\\sigma = \\frac{1}{2}$のときは$w = \\frac{1}{4} + \\frac{it}{2}$に$\\sigma_1 = \\sigma_2 = \\frac{1}{4}$として(1)の虚部をとれば直ちに$\\operatorname{Im}\\frac{\\Gamma'}{\\Gamma}\\bigl(\\frac{1}{4} + \\frac{it}{2}\\bigr) = \\frac{\\pi}{2} + O(t^{-1})$を得る。$\\blacksquare$
:::

---

<a id="exr-15-3"></a>
### 問題 15.3（計算・証明｜★★☆）
イェンセンの公式（<!--ref:stirling-jensen#thm-15-2|定理 {n}.2-->[定理 15.2](../chapters/ch15-stirling-formula-and-jensen.md#thm-15-2)<!--/ref-->）を具体的な多項式で検証し、境界零点を通過するときの円周対数平均の連続性を確かめよ。

1. 多項式$f(z) = z^2 - 1$に対して、半径$R = \\frac{1}{2},\\ 1,\\ 2$の$3$つの場合について、イェンセンの公式の左辺と右辺の円周対数平均
   $$
   J(R) := \\frac{1}{2\\pi}\\int_0^{2\\pi} \\log|R^2 e^{2i\\theta} - 1|\\,d\\theta
   $$
   をそれぞれ独立に計算し、両辺が一致することを確かめよ。
2. 任意の正の実数$\\alpha > 0$を固定するとき、$R > 0$に対する関数
   $$
   I_\\alpha(R) := \\frac{1}{2\\pi}\\int_0^{2\\pi} \\log|R e^{i\\theta} - \\alpha|\\,d\\theta
   $$
   が、すべての$R > 0$に対して
   $$
   I_\\alpha(R) = \\max(\\log R, \\log\\alpha)
   $$
   に一致することをイェンセンの公式から証明し、$R = \\alpha$（境界上に零点が乗る臨界半径）でも$I_\\alpha(R)$が連続であることを確認せよ。

::: details ヒント
1. $f(0) = -1$ゆえ$\\log|f(0)| = 0$、零点は$\\pm 1$。右辺の独立計算では、$R = \\frac{1}{2}$では$g(z) = 1 - z^2$（$D(0, 1)$上で非零）の対数に平均値の性質を適用、$R = 1$では$|e^{2i\\theta} - 1| = |1 - e^{i\\theta}|\\cdot|1 + e^{i\\theta}|$へ境界零点の対数積分公式を適用、$R = 2$では$|4e^{2i\\theta} - 1| = 4\\bigl|1 - \\frac{1}{4}e^{-2i\\theta}\\bigr|$と括り出す。
2. $f(z) = z - \\alpha$へイェンセンの公式を$0 < R < \\alpha$、$R = \\alpha$、$R > \\alpha$の$3$通りに分けて適用する。
:::

::: details 解答
1. $f(z) = z^2 - 1$は整関数で$f(0) = -1$（$\\log|f(0)| = 0$）、零点は$a = \\pm 1$（いずれも$1$位、$|a| = 1$）である。
   - **$R = \\frac{1}{2}$**
     開円板$D\\bigl(0, \\frac{1}{2}\\bigr)$内に零点はなく、境界$|z| = \\frac{1}{2}$上にも零点がないため、イェンセンの公式の左辺は$\\log|-1| = 0$である。一方右辺は、$|w| < 1$上で正則な$\\operatorname{Log}(1 - w)$が$\\operatorname{Log}(1) = 0$を満たすから、$w = z^2$として$h(z) := \\operatorname{Log}(1 - z^2)$は$D(0, 1)$上で正則かつ$h(0) = 0$である。平均値の性質（<!--ref:cauchy-integral#thm-7-4|第{n}章 定理 {n}.4-->[第7章 定理 7.4](../chapters/ch07-cauchy-integral-and-analyticity.md#thm-7-4)<!--/ref-->）の実部をとれば、
     $$
     \\begin{aligned}
     J\\left(\\frac{1}{2}\\right)
     &= \\frac{1}{2\\pi}\\int_0^{2\\pi} \\operatorname{Re} h\\left(\\frac{1}{2}e^{i\\theta}\\right)d\\theta \\\\
     &= \\operatorname{Re} h(0) \\\\
     &= 0
     \\end{aligned}
     $$
     となり左辺と一致する。
   - **$R = 1$**
     $D(0, 1)$内に零点はなく、$b = \\pm 1$は境界$|z| = 1$上の零点ゆえ、<!--ref:stirling-jensen#thm-15-2|定理 {n}.2-->[定理 15.2](../chapters/ch15-stirling-formula-and-jensen.md#thm-15-2)<!--/ref--> (2)の左辺は$\\log|-1| = 0$である。一方右辺は$|e^{2i\\theta} - 1| = |1 - e^{i\\theta}|\\cdot|1 - e^{i(\\theta - \\pi)}|$ゆえ、<!--ref:stirling-jensen#lem-15-2|補題 {n}.2-->[補題 15.2](../chapters/ch15-stirling-formula-and-jensen.md#lem-15-2)<!--/ref--> (3)（$\\phi = 0, \\pi$）より広義積分として絶対収束し、
     $$
     \\begin{aligned}
     J(1)
     &= \\frac{1}{2\\pi}\\int_0^{2\\pi} \\log|1 - e^{i\\theta}|\\,d\\theta \\\\
     &\\quad + \\frac{1}{2\\pi}\\int_0^{2\\pi} \\log|1 - e^{i(\\theta - \\pi)}|\\,d\\theta \\\\
     &= 0 + 0 \\\\
     &= 0
     \\end{aligned}
     $$
     となって一致する。
   - **$R = 2$**
     $D(0, 2)$内の零点は$\\pm 1$の$2$個（境界零点なし）ゆえ、左辺は
     $$
     \\log|-1| + \\log\\frac{2}{1} + \\log\\frac{2}{1}
     = 2\\log 2.
     $$
     右辺は$|4e^{2i\\theta} - 1| = 4\\bigl|1 - \\frac{1}{4}e^{-2i\\theta}\\bigr| = 4\\bigl|1 - \\frac{1}{4}e^{2i\\theta}\\bigr|$（共役で絶対値不変）ゆえ、$R = \\frac{1}{2}$の場合の積分$J\\bigl(\\frac{1}{2}\\bigr) = 0$を使って
     $$
     \\begin{aligned}
     J(2)
     &= \\frac{1}{2\\pi}\\int_0^{2\\pi} 2\\log 2\\,d\\theta \\\\
     &\\quad + \\frac{1}{2\\pi}\\int_0^{2\\pi} \\log\\left|1 - \\frac{1}{4}e^{2i\\theta}\\right|d\\theta \\\\
     &= 2\\log 2 + J\\left(\\frac{1}{2}\\right) \\\\
     &= 2\\log 2
     \\end{aligned}
     $$
     となり一致する。

2. 整関数$f(z) := z - \\alpha$は$f(0) = -\\alpha \\ne 0$（$\\log|f(0)| = \\log\\alpha$）かつ唯一の単純零点$z = \\alpha$を持つ。任意の$R > 0$に対して<!--ref:stirling-jensen#thm-15-2|定理 {n}.2-->[定理 15.2](../chapters/ch15-stirling-formula-and-jensen.md#thm-15-2)<!--/ref--> (1), (2)を適用する：
   - $0 < R < \\alpha$のとき：$D(0, R)$内および境界上に零点はなく、$I_\\alpha(R) = \\log\\alpha$。
   - $R = \\alpha$のとき：$D(0, \\alpha)$内に零点はなく、$z = \\alpha$は境界零点ゆえ寄与は$0$であり、広義積分として$I_\\alpha(\\alpha) = \\log\\alpha$。
   - $R > \\alpha$のとき：$D(0, R)$内の唯一の零点は$z = \\alpha$であり、
     $$
     \\begin{aligned}
     I_\\alpha(R)
     &= \\log\\alpha + \\log\\frac{R}{\\alpha} \\\\
     &= \\log R.
     \\end{aligned}
     $$
   以上$3$通りをまとめると、すべての$R > 0$に対して$I_\\alpha(R) = \\max(\\log R, \\log\\alpha)$が成り立つ。$\\log R$と定数$\\log\\alpha$はいずれも$(0, \\infty)$上の連続関数であり、$2$つの連続関数の最大値も連続ゆえ、$I_\\alpha(R)$は臨界半径$R = \\alpha$を含め$(0, \\infty)$全体で連続である（なお$R = \\alpha$で左微分係数$0$・右微分係数$1/\\alpha$と折れ角が生じる）。$\\blacksquare$
:::

---

<a id="exr-15-4"></a>
### 問題 15.4（証明・評価｜★★☆）
イェンセンの公式（<!--ref:stirling-jensen#thm-15-2|定理 {n}.2-->[定理 15.2](../chapters/ch15-stirling-formula-and-jensen.md#thm-15-2)<!--/ref--> (3)）が「関数の増大度から零点個数を縛る」様子を、次の$2$題で確かめよ。

1. $f$を$f(0) \\ne 0$なる整関数とする。ある定数$\\alpha > 0$と$C, A > 0$が存在してすべての$r \\ge 1$で$|f(z)| \\le C e^{A|z|^\\alpha}$（$|z| = r$）を満たすならば、任意の$r \\ge 1$に対し
   $$
   n_f(r) \\le \\frac{2^\\alpha A}{\\log 2} r^\\alpha + \\frac{1}{\\log 2}\\log\\frac{C}{|f(0)|}
   $$
   が成り立つことを示せ。
2. 零点の個数が理論的に精密に抑えられる例として$g(z) := \\frac{e^z - 1}{z}$（$g(0) := 1$）をとる。すべての$r \\ge 1$で$M_g(r) \\le 2 e^r$を示し、(1)（$\\alpha = 1,\\ A = 1$）から得られる$n_g(r)$の上界と、実際の零点集合$Z_g = \\{2\\pi i k : k \\in \\mathbb{Z} \\setminus \\{0\\}\\}$から数えた真の個数$n_g(r) = 2\\lfloor \\frac{r}{2\\pi}\\rfloor$を（主項$\\frac{r}{\\pi}$と比べながら）比較せよ。さらに、$0 < r < R$と$c > 0$をパラメータ$T$によらず固定し、各$T \\ge 2$に対して閉円板$|z| \\le R$の近傍で正則な関数$h_T$が$M_{h_T}(R) \\le 10 T^4$および$|h_T(0)| \\ge c$を満たすとき、すべての$T \\ge 2$に対して$n_{h_T}(r) \\le \\frac{4\\log T + \\log(10/c)}{\\log(R/r)} = O_{c, R/r}(\\log T)$が成り立つこと（<!--ch:zeros-->[第17章](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->で$S(T) = O(\\log T)$を導く際の原型）を証明せよ。

::: details ヒント
1. <!--ref:stirling-jensen#thm-15-2|定理 {n}.2-->[定理 15.2](../chapters/ch15-stirling-formula-and-jensen.md#thm-15-2)<!--/ref--> (3)において$R := 2r$とおき、$M_f(2r) \\le C e^{A (2r)^\\alpha}$を代入する。
2. $|z| = r \\ge 1$で$|g(z)| \\le \\frac{e^r + 1}{r} \\le 2e^r$。後半は、各$h_T$が閉円板$|z| \\le R$の近傍（ある$R' > R$の$D(0, R')$）で正則かつ$|h_T(0)| \\ge c > 0$（したがって$h_T(0) \\ne 0$で恒等零でない）であり<!--ref:stirling-jensen#thm-15-2|定理 {n}.2-->[定理 15.2](../chapters/ch15-stirling-formula-and-jensen.md#thm-15-2)<!--/ref--> (3)の仮定を満たすことを確かめたうえで、$M_{h_T}(R) \\le 10 T^4$と$|h_T(0)| \\ge c$を代入し、$T \\ge 2$では$\\log T \\ge \\log 2 > 0$を用いて$O_{c, R/r}(\\log T)$へまとめる。
:::

::: details 解答
1. 任意の$r \\ge 1$に対し$R := 2r > r$として<!--ref:stirling-jensen#thm-15-2|定理 {n}.2-->[定理 15.2](../chapters/ch15-stirling-formula-and-jensen.md#thm-15-2)<!--/ref--> (3)を適用すると、$\\log\\frac{R}{r} = \\log 2 > 0$かつ$M_f(2r) \\le C\\exp\\bigl(A(2r)^\\alpha\\bigr)$ゆえ、
   $$
   \\begin{aligned}
   n_f(r)
   &\\le \\frac{1}{\\log 2}\\log\\frac{M_f(2r)}{|f(0)|} \\\\
   &\\le \\frac{1}{\\log 2}\\bigl(A 2^\\alpha r^\\alpha + \\log C - \\log|f(0)|\\bigr) \\\\
   &= \\frac{2^\\alpha A}{\\log 2} r^\\alpha + \\frac{1}{\\log 2}\\log\\frac{C}{|f(0)|}.
   \\end{aligned}
   $$
   これで主張が示された。

2. $z \\ne 0$で$g(z) = \\frac{e^z - 1}{z}$、$g(0) = 1$は$\\sum_{m=0}^\\infty \\frac{z^m}{(m+1)!}$で表される整関数である。$|z| = r \\ge 1$では$|e^z| = e^{\\operatorname{Re} z} \\le e^r$および$1 \\le e^r$ゆえ
   $$
   |g(z)|
   \\le \\frac{|e^z| + 1}{r}
   \\le \\frac{2e^r}{1}
   = 2e^r.
   $$
   よって$\\alpha = 1,\\ A = 1,\\ C = 2$として(1)が適用でき（$g(0) = 1$ゆえ$\\log|g(0)| = 0$）、
   $$
   n_g(r) \\le \\frac{2}{\\log 2} r + 1 \\approx 2.885\\,r + 1
   $$
   を得る（$\\frac{\\log 2}{\\log 2} = 1$）。一方、$g(z) = 0 \\iff e^z = 1\\ (z \\ne 0) \\iff z = 2\\pi i k\\ (k \\in \\mathbb{Z} \\setminus \\{0\\})$（すべて単純零点）ゆえ、$\\overline{D(0, r)}$内の零点個数の真値は
   $$
   n_g(r)
   = 2\\left\\lfloor \\frac{r}{2\\pi} \\right\\rfloor
   \\le \\frac{1}{\\pi} r
   \\approx 0.318\\,r.
   $$
   イェンセンの公式だけから得た上界は真の個数の主項$\\frac{r}{\\pi}$の約$9$倍だが、$r$に対する線形増大度$O(r)$を正確に捉えている（$\\frac{R}{r}$の最適化で$R = e r$にすれば定数を改善できるが、それでも円周上の$\\log|g|$の平均を取らず最大値で抑えているため一定比の余裕が残る）。

   さらに後半の族$\\{h_T\\}_{T \\ge 2}$について、$0 < r < R$および$c > 0$は$T$によらず固定されている。各$T \\ge 2$に対し、$h_T$は閉円板$|z| \\le R$の近傍で正則ゆえある$R' > R$に対して$D(0, R')$上で正則であり、$|h_T(0)| \\ge c > 0$より$h_T(0) \\ne 0$（とくに$h_T$は恒等的に零でない）。したがって$h_T$は<!--ref:stirling-jensen#thm-15-2|定理 {n}.2-->[定理 15.2](../chapters/ch15-stirling-formula-and-jensen.md#thm-15-2)<!--/ref--> (3)の仮定をすべて満たす。$M_{h_T}(R) \\le 10 T^4$と$|h_T(0)| \\ge c$を代入すると、$\\log(R/r) > 0$より
   $$
   \\begin{aligned}
   n_{h_T}(r)
   &\\le \\frac{1}{\\log(R/r)}\\log\\frac{M_{h_T}(R)}{|h_T(0)|} \\\\
   &\\le \\frac{1}{\\log(R/r)}\\log\\frac{10 T^4}{c} \\\\
   &= \\frac{4\\log T + \\log(10/c)}{\\log(R/r)}
   \\end{aligned}
   $$
   を得る。$T \\ge 2$では$\\log T \\ge \\log 2 > 0$であるから、$c$と$R/r$のみに依存する定数$K := \\frac{1}{\\log(R/r)}\\bigl(4 + \\frac{\\max(0, \\log(10/c))}{\\log 2}\\bigr) > 0$をとればすべての$T \\ge 2$で$0 \\le n_{h_T}(r) \\le K\\log T$、すなわち$n_{h_T}(r) = O_{c, R/r}(\\log T)$となる。まさにこの「固定された円板上の多項式程度の増大度$T^4$と中心の正の下界$c$から零点個数を$O(\\log T)$へ変換する」機構が、<!--ch:zeros-->[第17章](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->でリーマン＝フォン・マンゴルト公式の剰余項$S(T) = O(\\log T)$を証明する切り札になる。$\\blacksquare$
:::
`,We={"fig-15-01":Ze};export{We as figures,Ae as rawExerciseMarkdown,Be as rawMarkdown};
