import{r as y,j as e,M as r}from"./index-Ckdvc-NH.js";import"./katex-Dc8nsIP1.js";const Ee=2,Me=60,Ce=20,we=1.5,Ne=10,Fe=.05,Pe=3,Oe="gamma-inv",Ge="E1",hn={re:.5},mn=.5772156649015329,fn=Math.log(Math.sqrt(Math.PI)/2),pn=-.5*mn-fn,xn=Math.log(2/Math.PI),gn=Math.log(2*Math.SQRT2/Math.PI),ze=1e-12,un=[5,10,20,40,60],_n=[1.5,2,3,5,8,10],Ae={"gamma-inv":{id:"gamma-inv",shortLabel:"1/Γ型 (-n)",title:"1/Γ 型（a_n = −n）",groupSize:1,orderLabel:"位数 1",isOrderLe1:!0,zerosTex:"a_n = -n\\quad (n = 1, \\dots, N)",groupedProductTex:"P_N(z) = \\prod_{n=1}^{N} E_j\\!\\left(-\\frac{z}{n}\\right)",limitAtHalfLogAbs:pn,limitAtHalfFormulaTex:"\\log\\frac{e^{-\\gamma_{\\mathrm{E}}/2}}{\\Gamma(3/2)}",e0GroupedConverges:!1,e1FactorAbsConverges:!0},sine:{id:"sine",shortLabel:"正弦型 (±n)",title:"正弦型（a = ±n）",groupSize:2,orderLabel:"位数 1",isOrderLe1:!0,zerosTex:"a_{n,\\pm} = \\pm n\\quad (n = 1, \\dots, N)",groupedProductTex:"P_N(z) = \\prod_{n=1}^{N} E_j\\!\\left(\\frac{z}{n}\\right)E_j\\!\\left(-\\frac{z}{n}\\right) = \\prod_{n=1}^{N}\\left(1 - \\frac{z^2}{n^2}\\right)",limitAtHalfLogAbs:xn,limitAtHalfFormulaTex:"\\log\\frac{\\sin(\\pi/2)}{\\pi/2} = \\log\\frac{2}{\\pi}",e0GroupedConverges:!0,e1FactorAbsConverges:!0},order2:{id:"order2",shortLabel:"位数2 (±√n, ±i√n)",title:"位数 2 モデル（±√n, ±i√n の 4 点組）",groupSize:4,orderLabel:"位数 2",isOrderLe1:!1,zerosTex:"a_{n,\\varepsilon} = \\varepsilon\\sqrt{n}\\quad (\\varepsilon \\in \\{\\pm 1, \\pm i\\},\\; n = 1, \\dots, N)",groupedProductTex:"P_N(z) = \\prod_{n=1}^{N}\\prod_{\\varepsilon \\in \\{\\pm 1,\\pm i\\}} E_j\\!\\left(\\frac{z}{\\varepsilon\\sqrt{n}}\\right) = \\prod_{n=1}^{N}\\left(1 - \\frac{z^4}{n^2}\\right)",limitAtHalfLogAbs:gn,limitAtHalfFormulaTex:"\\log\\frac{\\sin(\\pi/4)}{\\pi/4} = \\log\\frac{2\\sqrt{2}}{\\pi}",e0GroupedConverges:!0,e1FactorAbsConverges:!1}},bn=["gamma-inv","sine","order2"],zn=[{id:"gamma-e1",label:"1/Γ型・E₁（基本）",model:"gamma-inv",factor:"E1",N:20,R:3},{id:"gamma-e0",label:"1/Γ型・E₀（発散比較）",model:"gamma-inv",factor:"E0",N:20,R:3},{id:"sine-e0",label:"正弦型・E₀（対称組は収束）",model:"sine",factor:"E0",N:20,R:3},{id:"ord2-small",label:"位数2・E₁（R = 2.0）",model:"order2",factor:"E1",N:25,R:2},{id:"ord2-large",label:"位数2・E₁（N = 60, R = 6.0）",model:"order2",factor:"E1",N:60,R:6}];function ve(a,g,i){return Math.max(g,Math.min(i,a))}function je(a){const g=Number.isFinite(a)?a:Ce;return ve(Math.round(g),Ee,Me)}function ge(a,g=Fe){const i=Number.isFinite(a)?ve(a,we,Ne):Pe,o=Math.round(i/g)*g;return ve(Number(o.toFixed(2)),we,Ne)}function ye(a){return Math.hypot(a.re,a.im)}function ue(a){const g=Math.hypot(a.re,a.im);if(g===0)return 0;if(g<=.6){let $=0,N=0,l=a.re*a.re-a.im*a.im,E=2*a.re*a.im,h=2;for(let k=2;k<=28;k+=1){const C=(k-1)/h,j=C*l,W=C*E;$-=j,N-=W;const P=Math.hypot(j,W),R=Math.hypot($,N);if(P<=1e-18*Math.max(1e-30,R))break;const H=l*a.re-E*a.im,v=l*a.im+E*a.re;l=H,E=v,h*=k+1}return Math.hypot($,N)}const i=Math.exp(a.re);if(!Number.isFinite(i))return Number.POSITIVE_INFINITY;const o=Math.cos(a.im),f=Math.sin(a.im),p=1-a.re,_=-a.im,u=i*(p*o-_*f)-1,d=i*(p*f+_*o);return Math.hypot(u,d)}function jn(a){const g=Math.hypot(1-a.re,-0);if(g<=ze)return null;const i=Math.hypot(a.re,a.im);return i===0?0:i<=.5?.5*Math.log1p(-2*a.re+a.re*a.re+a.im*a.im):Math.log(g)}function vn(a){const g=Math.hypot(1-a.re,-0);if(g<=ze)return null;const i=Math.hypot(a.re,a.im);if(i===0)return 0;if(i<=.5){let o=0,f=a.re*a.re-a.im*a.im,p=2*a.re*a.im;for(let _=2;_<=52&&(o-=f/_,!(Math.hypot(f,p)/_<=1e-18*Math.max(1e-30,Math.abs(o))));_+=1){const d=f*a.re-p*a.im,$=f*a.im+p*a.re;f=d,p=$}return o}return Math.log(g)+a.re}function Qe(a){const g=Math.abs(1-a);return g<=ze?null:a>=-.5&&a<=.5?Math.log1p(-a):Math.log(g)}function Ue(a,g,i,o){const f=g==="E0"?ye:ue;if(a==="gamma-inv")return f({re:-o/i,im:0});if(a==="sine")return f({re:o/i,im:0})+f({re:-o/i,im:0});const p=Math.sqrt(i);return f({re:o/p,im:0})+f({re:-o/p,im:0})+f({re:0,im:-o/p})+f({re:0,im:o/p})}function Le(a,g,i,o){if(a==="gamma-inv"){if(Math.abs(o+i)<=ze)return null;const _={re:-o/i,im:0};return g==="E0"?jn(_):vn(_)}if(a==="sine")return Math.abs(Math.abs(o)-i)<=ze?null:Qe(o*o/(i*i));const f=Math.sqrt(i);if(Math.abs(Math.abs(o)-f)<=ze)return null;const p=o*o;return Qe(p*p/(i*i))}function Je(a,g,i,o){if(!Number.isFinite(o)||o<0)return null;let f=0;for(let p=1;p<=i;p+=1){const _=Le(a,g,p,-o);if(_===null||!Number.isFinite(_))return null;f+=_}return Number.isFinite(f)?f:null}function kn(a,g){const i=[];let o=0,f=0,p=0,_=0;const u=hn.re;for(let d=1;d<=g;d+=1){o+=Ue(a,"E0",d,u),f+=Ue(a,"E1",d,u);const $=Le(a,"E0",d,u),N=Le(a,"E1",d,u);$!==null&&(p+=$),N!==null&&(_+=N),i.push({n:d,devSumE0:o,devSumE1:f,logProdE0:p,logProdE1:_})}return i}function Rn(a,g){const i=ge(g),o=2*i,f=Ae[a],p=1e-11,_=[];let u=0;if(a==="gamma-inv"||a==="sine"){const j=Math.max(1,Math.ceil(i-p)),W=Math.floor(o+p);for(let P=j;P<=W;P+=1)P>=i-p&&P<=o+p&&_.push(P);u=Math.floor(o+p)*f.groupSize}else{const j=Math.max(1,Math.ceil(i*i-1e-9)),W=Math.floor(o*o+1e-9);for(let P=j;P<=W;P+=1){const R=Math.sqrt(P);R>=i-p&&R<=o+p&&_.push(R)}u=Math.floor(o*o+1e-9)*f.groupSize}const d=[i];for(const j of _)j>i+p&&j<o-p&&d.push(j);d.push(o);let $=d[0],N=d[1],l=N-$;for(let j=1;j<d.length-1;j+=1){const W=d[j+1]-d[j];W>l+1e-12&&(l=W,$=d[j],N=d[j+1])}const E=.5*($+N);let h,k;if(a==="gamma-inv"||a==="sine"){const j=Math.max(1,Math.floor(E)),W=Math.max(1,Math.ceil(E)),P=Math.abs(E-j),R=Math.abs(E-W);P<=R?(h=j,k=P):(h=W,k=R)}else{const j=Math.max(1,Math.floor(E*E)),W=Math.max(1,Math.ceil(E*E)),P=Math.sqrt(j),R=Math.sqrt(W),H=Math.abs(E-P),v=Math.abs(E-R);H<=v?(h=P,k=H):(h=R,k=v)}const C=1/(i*i);return{R:i,r:E,gapStart:$,gapEnd:N,gapWidth:l,zeroRadiiInInterval:_,distinctRadiiInInterval:_.length,totalZerosInInterval:_.length*f.groupSize,totalZerosUpTo2R:u,nearestZeroDist:k,nearestZeroRadius:h,thresholdRInv2:C,meetsThresholdNumerically:k>=C-1e-12,isOrderLe1Model:f.isOrderLe1}}function yn(a,g,i,o){const f=[];if(a==="gamma-inv"||a==="sine"){const p=Math.max(1,Math.ceil(i-1e-9)),_=Math.min(g,Math.floor(o+1e-9));for(let u=p;u<=_;u+=1)f.push(u)}else{const p=Math.max(1,Math.ceil(i*i-1e-9)),_=Math.min(g,Math.floor(o*o+1e-9));for(let u=p;u<=_;u+=1){const d=Math.sqrt(u);d>=i-1e-9&&d<=o+1e-9&&f.push(d)}}return f}function wn(a,g,i,o){const f=[];if(a==="gamma-inv"||a==="sine"){const p=Math.max(g+1,Math.ceil(i-1e-9)),_=Math.floor(o+1e-9);for(let u=p;u<=_;u+=1)f.push(u)}else{const p=Math.max(g+1,Math.ceil(i*i-1e-9)),_=Math.floor(o*o+1e-9);for(let u=p;u<=_;u+=1){const d=Math.sqrt(u);d>=i-1e-9&&d<=o+1e-9&&f.push(d)}}return f}function Nn(a,g,i,o,f,p){const _=yn(a,i,o,f),u=wn(a,i,o,f),d=[o];for(const h of _)h>o+1e-7&&h<f-1e-7&&d.push(h);d.push(f);const $=[],N=[],l=[1e-7,1e-6,5e-6,2e-5,1e-4,5e-4,.002,.007,.02,.055,.12],E=Math.max(8,Math.min(26,Math.round(220/Math.max(1,d.length-1))));for(let h=0;h<d.length-1;h+=1){const k=d[h],C=d[h+1],j=C-k;if(j<=1e-6)continue;const W=_.some(v=>Math.abs(v-k)<1e-6),P=_.some(v=>Math.abs(v-C)<1e-6),R=[];W||R.push(k),P||R.push(C);for(let v=1;v<E;v+=1)R.push(k+j*v/E);if(W)for(const v of l)R.push(k+j*v);if(P)for(const v of l)R.push(C-j*v);p>k+1e-6&&p<C-1e-6&&R.push(p),R.sort((v,G)=>v-G);let H=[];for(let v=0;v<R.length;v+=1){if(v>0&&R[v]-R[v-1]<1e-9)continue;const G=R[v];if(_.some(U=>Math.abs(U-G)<1e-10)){H.length>=2&&$.push(H),H=[];continue}const M=Je(a,g,i,G);if(M===null||!Number.isFinite(M)){H.length>=2&&$.push(H),H=[];continue}H.push({x:G,y:M});const ce=!W||G-k>=j*.05,ie=!P||C-G>=j*.05;ce&&ie&&N.push(M)}H.length>=2&&$.push(H)}return{branches:$,trueZeros:_,truncatedRadii:u,finiteSamples:N}}function En(a,g,i,o,f){const p=[],_=[];for(const d of a){let $=!1;for(let N=0;N<d.length-1;N+=1){const l=d[N],E=d[N+1];if(!Number.isFinite(l.x)||!Number.isFinite(l.y)||!Number.isFinite(E.x)||!Number.isFinite(E.y)){$=!1;continue}const h=E.y-l.y;let k=0,C=1;if(Math.abs(h)<1e-15){if(l.y<g||l.y>i){$=!1;continue}}else{const ce=(g-l.y)/h,ie=(i-l.y)/h,U=Math.min(ce,ie),ne=Math.max(ce,ie);if(k=Math.max(0,U),C=Math.min(1,ne),k>C){$=!1;continue}}const j=l.x+k*(E.x-l.x),W=l.y+k*h,P=l.x+C*(E.x-l.x),R=l.y+C*h;l.y<g&&E.y>=g?(_.push(j),$=!1):l.y>=g&&E.y<g?_.push(P):k>0&&($=!1);const H=o(j),v=f(W),G=o(P),M=f(R);if(!Number.isFinite(H)||!Number.isFinite(v)||!Number.isFinite(G)||!Number.isFinite(M)){$=!1;continue}$||p.push(`M ${H.toFixed(2)} ${v.toFixed(2)}`),p.push(`L ${G.toFixed(2)} ${M.toFixed(2)}`),$=C>=1-1e-12}}const u=[];for(const d of _){const $=o(d);Number.isFinite($)&&u.every(N=>Math.abs(o(N)-$)>=9)&&u.push(d)}return{pathD:p.join(" "),bottomExits:u}}function le(a,g=4){if(a===null||!Number.isFinite(a))return"—";const i=.5*Math.pow(10,-g),o=Math.abs(a)<i?0:a;return`${o<0?"−":""}${Math.abs(o).toFixed(g)}`}function be(a){if(!Number.isFinite(a))return"";if(Math.abs(a)<1e-9)return"0";const g=a<0?"−":"",i=Math.abs(a);return i>=100?`${g}${Math.round(i)}`:Math.abs(i-Math.round(i))<1e-6?`${g}${Math.round(i)}`:i<.1?`${g}${i.toFixed(2)}`:`${g}${i.toFixed(1)}`}function pe(a,g,i){const o=g-a;if(o<=0||!Number.isFinite(o))return[0];const f=o/Math.max(2,i-1),p=Math.pow(10,Math.floor(Math.log10(f))),_=f/p;let u;_<=1.2?u=1*p:_<=2.2?u=2*p:_<=3.5?u=2.5*p:_<=7?u=5*p:u=10*p;const d=Math.ceil(a/u-1e-9)*u,$=[];for(let N=d;N<=g+u*1e-6;N+=u)$.push(Math.abs(N)<u*1e-6?0:Number(N.toFixed(6)));return $}function xe(a,g,i,o,f){const p=a.filter(d=>{const $=g(d);return Number.isFinite($)&&$>=o&&$<=f}),_=[],u=p.find(d=>Math.abs(d)<1e-9);u!==void 0&&_.push(u);for(const d of p){if(u!==void 0&&Math.abs(d)<1e-9)continue;const $=g(d);_.every(N=>Math.abs(g(N)-$)>=i)&&_.push(d)}return _.sort((d,$)=>d-$),_}function Ve(a,g){const[i,o]=y.useState(g);return y.useEffect(()=>{const f=a.current;if(!f)return;const p=u=>{u>0&&o(u)};if(p(f.getBoundingClientRect().width),typeof ResizeObserver>"u"){const u=()=>p(f.getBoundingClientRect().width);return window.addEventListener("resize",u),()=>window.removeEventListener("resize",u)}const _=new ResizeObserver(u=>{for(const d of u)p(d.contentRect.width)});return _.observe(f),()=>_.disconnect()},[a]),i}function Mn(){const a=y.useId(),g=y.useRef(null),i=y.useRef(null),o=y.useRef(null),f=y.useRef(null),p=Ve(g,360),_=Ve(i,360),u=p<360,d=_<360,[$,N]=y.useState(Oe),[l,E]=y.useState(Ge),[h,k]=y.useState(Ce),[C,j]=y.useState(Pe),[W,P]=y.useState(null),[R,H]=y.useState("convergence"),[v,G]=y.useState("valley"),M=Ae[$],ce=h*M.groupSize,ie=$==="order2"?Math.sqrt(h):h,U=y.useMemo(()=>kn($,h),[$,h]),ne=U[U.length-1],x=y.useMemo(()=>Rn($,C),[$,C]),B=y.useMemo(()=>Je($,l,h,x.r),[$,l,h,x.r]),Q=y.useMemo(()=>{const n=$==="gamma-inv"?{re:-.5,im:0}:{re:.5,im:0},s=$==="gamma-inv"?"w_1 = -\\tfrac{1}{2}":"w_1 = \\tfrac{1}{2}",b=$==="order2"?Math.sqrt(h):h,w={re:$==="gamma-inv"?-.5/b:.5/b,im:0},S=$==="gamma-inv"?`w_{${h}} = -\\tfrac{1}{${2*h}}`:$==="sine"?`w_{${h}} = \\tfrac{1}{${2*h}}`:`w_{${h}} = \\tfrac{1}{2\\sqrt{${h}}}`,D=[{label:"第1組",wTex:s,absW:Math.hypot(n.re,n.im),devE0:ye(n),devE1:ue(n),boundW2:n.re*n.re+n.im*n.im}];if($==="order2"){const q={re:0,im:-.5};D.push({label:"第1組（虚軸）",wTex:"w_{1,i} = -\\tfrac{i}{2}",absW:.5,devE0:ye(q),devE1:ue(q),boundW2:.25})}return D.push({label:`第${h}組`,wTex:S,absW:Math.hypot(w.re,w.im),devE0:ye(w),devE1:ue(w),boundW2:w.re*w.re+w.im*w.im}),D},[$,h]),_e=y.useCallback(()=>{f.current=null,P(null)},[]);y.useEffect(()=>{v!=="plane"&&_e()},[v,_e]);const en=y.useCallback(()=>{_e(),N(Oe),E(Ge),k(Ce),j(Pe),H("convergence"),G("valley")},[_e]),nn=y.useCallback(n=>{_e(),N(n.model),E(n.factor),k(n.N),j(n.R)},[_e]),rn=y.useCallback(n=>$===n.model&&l===n.factor&&h===n.N&&Math.abs(C-n.R)<1e-6,[$,l,h,C]),c=y.useMemo(()=>{const n=u?{W:300,H:292,padL:44,padR:12,padT:22,gapY:32,padB:32,tickFs:10,labelFs:10.5}:{W:396,H:326,padL:50,padR:16,padT:22,gapY:34,padB:34,tickFs:11,labelFs:11.5},s=n.W-n.padL-n.padR,b=n.H-n.padT-n.gapY-n.padB,T=Math.floor(b*.5),w=b-T,S=n.padT,D=n.padT+T+n.gapY,q=F=>n.padL+(h>1?(F-1)/(h-1)*s:.5*s);let V=.6;for(const F of U)F.devSumE0>V&&(V=F.devSumE0),F.devSumE1>V&&(V=F.devSumE1);const ee=0,K=V*1.12,Y=F=>S+(K-F)/(K-ee)*T;let O=Number.POSITIVE_INFINITY,L=Number.NEGATIVE_INFINITY;for(const F of U)O=Math.min(O,F.logProdE0,F.logProdE1),L=Math.max(L,F.logProdE0,F.logProdE1);M.limitAtHalfLogAbs!==null&&(O=Math.min(O,M.limitAtHalfLogAbs),L=Math.max(L,M.limitAtHalfLogAbs)),(!Number.isFinite(O)||!Number.isFinite(L))&&(O=-1,L=1);const X=Math.max(.4,L-O),J=O-X*.14,Z=L+X*.14,te=F=>D+(Z-F)/(Z-J)*w,A=pe(1,h,u?5:6).filter(F=>F>=1&&F<=h);A.includes(1)||A.unshift(1),A.includes(h)||A.push(h);const I=xe(A,q,u?34:44,n.padL,n.padL+s),oe=xe(pe(ee,K,4),Y,22,S+6,S+T-4),re=xe(pe(J,Z,4),te,22,D+6,D+w-4),me=U.map((F,fe)=>`${fe===0?"M":"L"} ${q(F.n).toFixed(2)} ${Y(F.devSumE0).toFixed(2)}`).join(" "),se=U.map((F,fe)=>`${fe===0?"M":"L"} ${q(F.n).toFixed(2)} ${Y(F.devSumE1).toFixed(2)}`).join(" "),ae=U.map((F,fe)=>`${fe===0?"M":"L"} ${q(F.n).toFixed(2)} ${te(F.logProdE0).toFixed(2)}`).join(" "),$e=U.map((F,fe)=>`${fe===0?"M":"L"} ${q(F.n).toFixed(2)} ${te(F.logProdE1).toFixed(2)}`).join(" ");return{dims:n,plotW:s,topH:T,botH:w,topY0:S,botY0:D,mapX:q,mapTopY:Y,mapBotY:te,xTicks:I,topYTicks:oe,botYTicks:re,pathDevE0:me,pathDevE1:se,pathLogE0:ae,pathLogE1:$e}},[u,U,h,M.limitAtHalfLogAbs]),z=y.useMemo(()=>{const n=u?{W:300,H:292,padL:42,padR:14,padT:20,padB:36,tickFs:10.5,labelFs:11}:{W:396,H:326,padL:48,padR:16,padT:20,padB:40,tickFs:11,labelFs:11.5},s=n.W-n.padL-n.padR,b=n.H-n.padT-n.padB,T=L=>n.padL+L*s,w=L=>n.padT+(1.06-L)/1.06*b,S=80,D=[],q=[],V=[],ee=[],K=[];for(let L=0;L<=S;L+=1){const X=L/S,J=T(X).toFixed(2),Z=L===0?"M":"L";D.push(`${Z} ${J} ${w(X).toFixed(2)}`),q.push(`${Z} ${J} ${w(X*X).toFixed(2)}`),V.push(`${Z} ${J} ${w(ue({re:X,im:0})).toFixed(2)}`),ee.push(`${Z} ${J} ${w(ue({re:-X,im:0})).toFixed(2)}`),K.push(`${Z} ${J} ${w(ue({re:0,im:X})).toFixed(2)}`)}return{dims:n,plotW:s,plotH:b,mapX:T,mapY:w,xTicks:[0,.25,.5,.75,1],yTicks:[0,.25,.5,.75,1],pathE0:D.join(" "),pathW2:q.join(" "),pathE1Pos:V.join(" "),pathE1Neg:ee.join(" "),pathE1Imag:K.join(" ")}},[u]),t=y.useMemo(()=>{const n=d?{W:300,H:292,padL:55,padR:12,padT:20,padB:36,tickFs:10,labelFs:10.5}:{W:396,H:326,padL:58,padR:16,padT:20,padB:40,tickFs:11,labelFs:11.5},s=n.W-n.padL-n.padR,b=n.H-n.padT-n.padB,T=Math.max(.35,.1*C),w=Math.max(.2,Number((C-T).toFixed(3))),S=Number((2*C+T).toFixed(3)),{branches:D,trueZeros:q,truncatedRadii:V,finiteSamples:ee}=Nn($,l,h,w,S,x.r);let K=-10,Y=4;if(ee.length>0){const A=[...ee].sort((ae,$e)=>ae-$e),I=A[A.length-1],oe=A[Math.floor(A.length*.25)],re=A[Math.floor(A.length*.05)],me=B!==null&&Number.isFinite(B)?Math.max(I,B):I,se=B!==null&&Number.isFinite(B)?Math.min(oe,B):oe;if(q.length>0){const ae=Math.max(4,me-se);Y=me+Math.max(1.2,ae*.16),K=Math.min(se-Math.max(4.5,ae*.65),re-1);const $e=Math.max(18,ae*2.4+8);Y-K>$e&&(K=Y-$e),B!==null&&Number.isFinite(B)&&B-2<K&&(K=B-2)}else{const ae=A[0],$e=Math.max(3,I-ae);Y=I+$e*.15,K=ae-$e*.15}}const O=A=>n.padL+(A-w)/(S-w)*s,L=A=>n.padT+(Y-A)/(Y-K)*b,X=xe(pe(w,S,d?5:6),O,d?38:46,n.padL+6,n.padL+s-6),J=xe(pe(K,Y,d?5:6),L,26,n.padT+8,n.padT+b-8),{pathD:Z,bottomExits:te}=En(D,K,Y,O,L);return{dims:n,plotW:s,plotH:b,tMin:w,tMax:S,yMin:K,yMax:Y,mapX:O,mapY:L,xTicks:X,yTicks:J,pathD:Z,bottomExits:te,trueZeros:q,truncatedRadii:V}},[d,$,l,h,C,x.r,B]),Te=W??C,m=y.useMemo(()=>{const n=d?{W:300,H:292,padL:40,padR:12,padT:18,padB:36,tickFs:10.5,labelFs:11}:{W:396,H:326,padL:46,padR:16,padT:18,padB:40,tickFs:11,labelFs:11.5},s=n.W-n.padL-n.padR,b=n.H-n.padT-n.padB,T=Math.max(3.6,2*Te+.75),w=Math.min(s,b)/(2*T),S=s/(2*w),D=b/(2*w),q=-S,V=D,ee=A=>n.padL+(A-q)*w,K=A=>n.padT+(V-A)*w,Y=xe(pe(-S,S,d?5:7),ee,d?38:44,n.padL+8,n.padL+s-8),O=xe(pe(-D,D,d?5:7),K,28,n.padT+8,n.padT+b-8),L=[],X=[],J=4/w,Z=S+J,te=D+J;if($==="gamma-inv"){const A=Math.min(500,Math.floor(Z));for(let I=1;I<=A;I+=1)(I<=h?L:X).push({re:-I,im:0})}else if($==="sine"){const A=Math.min(500,Math.floor(Z));for(let I=1;I<=A;I+=1)(I<=h?L:X).push({re:I,im:0},{re:-I,im:0})}else{const A=Math.min(2e3,Math.floor(Z*Z)),I=Math.min(2e3,Math.floor(te*te)),oe=Math.max(A,I);for(let re=1;re<=oe;re+=1){const me=re<=h?L:X,se=Math.sqrt(re);re<=A&&me.push({re:se,im:0},{re:-se,im:0}),re<=I&&me.push({re:0,im:se},{re:0,im:-se})}}return{dims:n,plotW:s,plotH:b,minX:q,maxY:V,scale:w,mapX:ee,mapY:K,xTicks:Y,yTicks:O,cx:ee(0),cy:K(0),inPNZeros:L,beyondPNZeros:X}},[d,$,h,Te]),ke=y.useCallback((n,s,b)=>{if(n.rectWidth<=0||n.rectHeight<=0)return;const T=(s-n.rectLeft)/n.rectWidth*n.viewW,w=(b-n.rectTop)/n.rectHeight*n.viewH,S=n.minX+(T-n.padL)/n.scale,D=n.maxY-(w-n.padT)/n.scale;j(ge(Math.hypot(S,D),Fe))},[]),an=y.useCallback(n=>{if(n.pointerType==="mouse"&&n.button!==0||f.current!==null)return;const b=(o.current??n.currentTarget).getBoundingClientRect();if(b.width<=0||b.height<=0)return;const T={pointerId:n.pointerId,rectLeft:b.left,rectTop:b.top,rectWidth:b.width,rectHeight:b.height,viewW:m.dims.W,viewH:m.dims.H,padL:m.dims.padL,padT:m.dims.padT,minX:m.minX,maxY:m.maxY,scale:m.scale,lastClientX:n.clientX,lastClientY:n.clientY};f.current=T,P(C);try{typeof n.currentTarget.setPointerCapture=="function"&&n.currentTarget.setPointerCapture(n.pointerId)}catch{}ke(T,n.clientX,n.clientY)},[C,m,ke]),tn=y.useCallback(n=>{const s=f.current;!s||s.pointerId!==n.pointerId||n.clientX===s.lastClientX&&n.clientY===s.lastClientY||(s.lastClientX=n.clientX,s.lastClientY=n.clientY,ke(s,n.clientX,n.clientY))},[ke]),Re=y.useCallback((n,s)=>{const b=f.current;if(!(!b||b.pointerId!==n.pointerId)&&(f.current=null,P(null),s))try{typeof n.currentTarget.hasPointerCapture=="function"&&n.currentTarget.hasPointerCapture(n.pointerId)&&n.currentTarget.releasePointerCapture(n.pointerId)}catch{}},[]),We=y.useCallback(n=>{Re(n,!0)},[Re]),sn=y.useCallback(n=>{Re(n,!1)},[Re]),He=y.useCallback(n=>{const s=n.shiftKey?.05:.25;n.key==="ArrowRight"||n.key==="ArrowUp"?(n.preventDefault(),j(b=>ge(b+s))):n.key==="ArrowLeft"||n.key==="ArrowDown"?(n.preventDefault(),j(b=>ge(b-s))):n.key==="PageUp"?(n.preventDefault(),j(b=>ge(b+1))):n.key==="PageDown"?(n.preventDefault(),j(b=>ge(b-1))):n.key==="Home"?(n.preventDefault(),j(we)):n.key==="End"&&(n.preventDefault(),j(Ne))},[]),$n=y.useCallback(n=>{const s=n.shiftKey?5:1;n.key==="ArrowRight"||n.key==="ArrowUp"?(n.preventDefault(),k(b=>je(b+s))):n.key==="ArrowLeft"||n.key==="ArrowDown"?(n.preventDefault(),k(b=>je(b-s))):n.key==="PageUp"?(n.preventDefault(),k(b=>je(b+10))):n.key==="PageDown"?(n.preventDefault(),k(b=>je(b-10))):n.key==="Home"?(n.preventDefault(),k(Ee)):n.key==="End"&&(n.preventDefault(),k(Me))},[]),Se=`${a}-hf-conv-top`,Ke=`${a}-hf-conv-bot`,De=`${a}-hf-cancel`,Ie=`${a}-hf-valley`,qe=`${a}-hf-plane`,Be=`${a}-hf-n`,Ye=`${a}-hf-r`,de=l==="E1"&&M.e1FactorAbsConverges,he=l==="E1"?!0:M.e0GroupedConverges,on=de?"is-ok":he?"is-amber":"is-warn",ln=de?`${M.shortLabel}・E₁：因子別絶対収束`:he?`${M.shortLabel}・${l==="E0"?"E₀":"E₁"}：偏差和発散／組ごとの積は収束`:`${M.shortLabel}・E₀：偏差和・部分積列とも発散`,Xe=l==="E0"?ne.devSumE0:ne.devSumE1,cn=l==="E0"?ne.devSumE1:ne.devSumE0,Ze=l==="E0"?ne.logProdE0:ne.logProdE1,dn=l==="E0"?ne.logProdE1:ne.logProdE0;return e.jsxs("section",{className:"hf-fig","aria-label":"対話型図解 16.1：一次標準因子 E_1(w) とアダマール標準積の収束・下界挙動",children:[e.jsxs("div",{className:"hf-head",children:[e.jsxs("h4",{className:"hf-title",children:["対話型図解 16.1：一次標準因子 ",e.jsx(r,{tex:"E_1(w)"})," とアダマール標準積の収束・下界挙動"]}),e.jsxs("p",{className:"hf-sub",children:["単純因子 ",e.jsx(r,{tex:"E_0(w) = 1 - w"})," と一次標準因子"," ",e.jsx(r,{tex:"E_1(w) = (1 - w)e^w"})," を比べながら、3 種類の零点モデルで「因子ごとの偏差の絶対値の累積和"," ",e.jsx(r,{tex:"\\sum\\lvert E_j(z/a) - 1\\rvert"}),"」と「組単位の有限積の対数絶対値"," ",e.jsx(r,{tex:"\\log\\lvert P_N(z)\\rvert"}),"」の違い、および区間"," ",e.jsx(r,{tex:"[R, 2R]"})," における零点回避半径 ",e.jsx(r,{tex:"r"})," と負の実軸上の対数的な谷を観察します（打ち切り"," ",e.jsx(r,{tex:"N"})," は各 ",e.jsx(r,{tex:"n"})," の",e.jsx("strong",{children:"組単位"}),"です）。"]})]}),e.jsxs("div",{className:"hf-toolbar",children:[e.jsxs("div",{className:"hf-toolbar-top",children:[e.jsx("span",{className:"hf-toolbar-label",children:"代表設定（すぐ試せる比較）"}),e.jsxs("div",{className:"hf-toolbar-actions",children:[e.jsx("span",{className:`hf-status-pill ${on}`,children:ln}),e.jsx("button",{type:"button",className:"hf-chip-btn is-reset",onClick:en,children:"初期値へ戻す"})]})]}),e.jsx("div",{className:"hf-btn-row",role:"group","aria-label":"アダマール標準積の代表プリセット",children:zn.map(n=>{const s=rn(n);return e.jsx("button",{type:"button",className:`hf-chip-btn${s?" is-active":""}`,"aria-pressed":s,onClick:()=>nn(n),children:n.label},n.id)})})]}),e.jsxs("div",{className:"hf-panels-grid",children:[e.jsxs("div",{className:"hf-plot-card",children:[e.jsxs("div",{className:"hf-plot-head",children:[e.jsx("span",{className:"hf-plot-heading",children:R==="convergence"?e.jsxs(e.Fragment,{children:["固定点 ",e.jsx(r,{tex:"z = \\tfrac{1}{2}"})," での偏差和と有限積"]}):e.jsxs(e.Fragment,{children:["1 次打消し（",e.jsx(r,{tex:"\\lvert w\\rvert \\le 1"}),"）の比較"]})}),e.jsxs("div",{className:"hf-segmented",role:"group","aria-label":"左グラフの表示切替",children:[e.jsx("button",{type:"button",className:`hf-segmented-btn${R==="convergence"?" is-active":""}`,"aria-pressed":R==="convergence",onClick:()=>H("convergence"),children:"収束比較"}),e.jsx("button",{type:"button",className:`hf-segmented-btn${R==="cancel"?" is-active":""}`,"aria-pressed":R==="cancel",onClick:()=>H("cancel"),children:"1次打消し"})]})]}),e.jsx("div",{ref:g,className:"hf-svg-wrap",children:R==="convergence"?e.jsxs("svg",{className:"hf-svg",viewBox:`0 0 ${c.dims.W} ${c.dims.H}`,tabIndex:0,role:"application","aria-label":`固定点 z = 1/2 における ${M.title} の組数 n = 1 から ${h} までの比較グラフ。上段は因子ごとの偏差の絶対値の累積和、下段は組単位の有限積の対数絶対値です。矢印キーで組数 N を変更できます。`,onKeyDown:$n,children:[e.jsxs("defs",{children:[e.jsx("clipPath",{id:Se,children:e.jsx("rect",{x:c.dims.padL,y:c.topY0,width:c.plotW,height:c.topH})}),e.jsx("clipPath",{id:Ke,children:e.jsx("rect",{x:c.dims.padL,y:c.botY0,width:c.plotW,height:c.botH})})]}),e.jsx("text",{x:c.dims.padL,y:c.topY0-7,fontSize:c.dims.labelFs-.5,fontWeight:"700",fill:"var(--text-main)",children:"上：因子別偏差の累積和 Σ|Eⱼ(z/a) − 1|"}),e.jsx("rect",{x:c.dims.padL,y:c.topY0,width:c.plotW,height:c.topH,fill:"var(--bg-sub)"}),e.jsx("text",{x:c.dims.padL,y:c.botY0-7,fontSize:c.dims.labelFs-.5,fontWeight:"700",fill:"var(--text-main)",children:"下：組単位の部分積の対数 log|Pₙ(1/2)|"}),e.jsx("rect",{x:c.dims.padL,y:c.botY0,width:c.plotW,height:c.botH,fill:"var(--bg-sub)"}),c.xTicks.map(n=>{const s=c.mapX(n);return e.jsxs("g",{children:[e.jsx("line",{x1:s,y1:c.topY0,x2:s,y2:c.topY0+c.topH,stroke:"var(--hf-grid)",strokeWidth:"1"}),e.jsx("line",{x1:s,y1:c.botY0,x2:s,y2:c.botY0+c.botH,stroke:"var(--hf-grid)",strokeWidth:"1"}),e.jsx("text",{x:s,y:c.botY0+c.botH+14,textAnchor:"middle",fontSize:c.dims.tickFs,className:"hf-svg-math",fill:"var(--text-sub)",children:Math.round(n)})]},`cx-${n}`)}),c.topYTicks.map(n=>{const s=c.mapTopY(n);return e.jsxs("g",{children:[e.jsx("line",{x1:c.dims.padL,y1:s,x2:c.dims.padL+c.plotW,y2:s,stroke:n===0?"var(--hf-axis)":"var(--hf-grid)",strokeWidth:n===0?"1.1":"1"}),e.jsx("text",{x:c.dims.padL-6,y:s+3.5,textAnchor:"end",fontSize:c.dims.tickFs,className:"hf-svg-math",fill:"var(--text-sub)",children:be(n)})]},`cty-${n}`)}),c.botYTicks.map(n=>{const s=c.mapBotY(n);return e.jsxs("g",{children:[e.jsx("line",{x1:c.dims.padL,y1:s,x2:c.dims.padL+c.plotW,y2:s,stroke:n===0?"var(--hf-axis)":"var(--hf-grid)",strokeWidth:n===0?"1.1":"1"}),e.jsx("text",{x:c.dims.padL-6,y:s+3.5,textAnchor:"end",fontSize:c.dims.tickFs,className:"hf-svg-math",fill:"var(--text-sub)",children:be(n)})]},`cby-${n}`)}),e.jsxs("g",{clipPath:`url(#${Se})`,children:[e.jsx("path",{d:c.pathDevE0,fill:"none",stroke:"var(--hf-rose)",strokeWidth:l==="E0"?"2.4":"1.6",strokeDasharray:l==="E0"?void 0:"5,3",opacity:l==="E0"?"1":"0.8"}),e.jsx("path",{d:c.pathDevE1,fill:"none",stroke:"var(--hf-secondary)",strokeWidth:l==="E1"?"2.4":"1.6",strokeDasharray:l==="E1"?void 0:"5,3",opacity:l==="E1"?"1":"0.8"}),e.jsx("circle",{cx:c.mapX(h),cy:c.mapTopY(Xe),r:"4",fill:l==="E0"?"var(--hf-rose)":"var(--hf-secondary)",stroke:"var(--bg-main)",strokeWidth:"1.4"})]}),e.jsxs("g",{clipPath:`url(#${Ke})`,children:[M.limitAtHalfLogAbs!==null&&e.jsx("line",{x1:c.dims.padL,y1:c.mapBotY(M.limitAtHalfLogAbs),x2:c.dims.padL+c.plotW,y2:c.mapBotY(M.limitAtHalfLogAbs),stroke:"var(--hf-muted)",strokeWidth:"1.4",strokeDasharray:"3,3"}),e.jsx("path",{d:c.pathLogE0,fill:"none",stroke:"var(--hf-rose)",strokeWidth:l==="E0"?"2.4":"1.6",strokeDasharray:l==="E0"?void 0:"5,3",opacity:l==="E0"?"1":"0.8"}),e.jsx("path",{d:c.pathLogE1,fill:"none",stroke:"var(--hf-secondary)",strokeWidth:l==="E1"?"2.4":"1.6",strokeDasharray:$!=="gamma-inv"?"6,3":l==="E1"?void 0:"5,3",opacity:l==="E1"?"1":"0.85"}),e.jsx("circle",{cx:c.mapX(h),cy:c.mapBotY(Ze),r:"4",fill:l==="E0"?"var(--hf-rose)":"var(--hf-secondary)",stroke:"var(--bg-main)",strokeWidth:"1.4"})]}),e.jsx("rect",{x:c.dims.padL,y:c.topY0,width:c.plotW,height:c.topH,fill:"none",stroke:"var(--text-sub)",strokeWidth:"1.1"}),e.jsx("rect",{x:c.dims.padL,y:c.botY0,width:c.plotW,height:c.botH,fill:"none",stroke:"var(--text-sub)",strokeWidth:"1.1"}),e.jsxs("text",{x:c.dims.padL+c.plotW*.5,y:c.dims.H-4,textAnchor:"middle",fontSize:c.dims.labelFs,className:"hf-svg-math",fill:"var(--text-sub)",children:["組数 n（1 組 = ",M.groupSize," 因子）"]})]}):e.jsxs("svg",{className:"hf-svg",viewBox:`0 0 ${z.dims.W} ${z.dims.H}`,role:"img","aria-label":"絶対値 |w| が 1 以下の範囲における |E_0(w) - 1| = |w|、上界 |w|^2、および |E_1(w) - 1| の比較グラフ。",children:[e.jsx("defs",{children:e.jsx("clipPath",{id:De,children:e.jsx("rect",{x:z.dims.padL,y:z.dims.padT,width:z.plotW,height:z.plotH})})}),e.jsx("rect",{x:z.dims.padL,y:z.dims.padT,width:z.plotW,height:z.plotH,fill:"var(--bg-sub)"}),z.xTicks.map(n=>{const s=z.mapX(n);return e.jsxs("g",{children:[e.jsx("line",{x1:s,y1:z.dims.padT,x2:s,y2:z.dims.padT+z.plotH,stroke:n===0?"var(--hf-axis)":"var(--hf-grid)",strokeWidth:n===0?"1.1":"1"}),e.jsx("text",{x:s,y:z.dims.padT+z.plotH+15,textAnchor:"middle",fontSize:z.dims.tickFs,className:"hf-svg-math",fill:"var(--text-sub)",children:n===0||n===1?String(n):n.toFixed(2)})]},`kx-${n}`)}),z.yTicks.map(n=>{const s=z.mapY(n);return e.jsxs("g",{children:[e.jsx("line",{x1:z.dims.padL,y1:s,x2:z.dims.padL+z.plotW,y2:s,stroke:n===0?"var(--hf-axis)":"var(--hf-grid)",strokeWidth:n===0?"1.1":"1"}),e.jsx("text",{x:z.dims.padL-6,y:s+4,textAnchor:"end",fontSize:z.dims.tickFs,className:"hf-svg-math",fill:"var(--text-sub)",children:n===0||n===1?String(n):n.toFixed(2)})]},`ky-${n}`)}),e.jsxs("g",{clipPath:`url(#${De})`,children:[e.jsx("path",{d:z.pathE0,fill:"none",stroke:"var(--hf-rose)",strokeWidth:"2",strokeDasharray:"6,4"}),e.jsx("path",{d:z.pathW2,fill:"none",stroke:"var(--hf-amber)",strokeWidth:"1.9",strokeDasharray:"3,3"}),e.jsx("path",{d:z.pathE1Pos,fill:"none",stroke:"var(--hf-secondary)",strokeWidth:"2.4"}),e.jsx("path",{d:z.pathE1Neg,fill:"none",stroke:"var(--hf-primary)",strokeWidth:"2"}),e.jsx("path",{d:z.pathE1Imag,fill:"none",stroke:"var(--hf-muted)",strokeWidth:"1.6",strokeDasharray:"4,2"}),Q.map(n=>e.jsxs("g",{children:[e.jsx("circle",{cx:z.mapX(n.absW),cy:z.mapY(n.devE0),r:"3.8",fill:"var(--bg-main)",stroke:"var(--hf-rose)",strokeWidth:"1.8"}),e.jsx("circle",{cx:z.mapX(n.absW),cy:z.mapY(n.devE1),r:"4.2",fill:"var(--hf-secondary)",stroke:"var(--bg-main)",strokeWidth:"1.3"})]},n.label))]}),e.jsx("rect",{x:z.dims.padL,y:z.dims.padT,width:z.plotW,height:z.plotH,fill:"none",stroke:"var(--text-sub)",strokeWidth:"1.1"}),e.jsx("text",{x:z.dims.padL+z.plotW*.5,y:z.dims.H-4,textAnchor:"middle",fontSize:z.dims.labelFs,className:"hf-svg-math",fill:"var(--text-sub)",children:"|w|（範囲 |w| ≤ 1）"}),e.jsx("text",{x:12,y:z.dims.padT+z.plotH*.5,textAnchor:"middle",fontSize:z.dims.labelFs,className:"hf-svg-math",fill:"var(--text-sub)",transform:`rotate(-90 12 ${z.dims.padT+z.plotH*.5})`,children:"|Eⱼ(w) − 1|"})]})}),e.jsx("p",{className:`hf-mini-hint${R==="cancel"?" is-info":de?" is-ok":he?"":" is-warn"}`,children:R==="cancel"?e.jsxs(e.Fragment,{children:[e.jsx(r,{tex:"\\lvert w\\rvert \\le 1"})," に限れば ",e.jsx(r,{tex:"\\lvert E_1(w) - 1\\rvert \\le \\lvert w\\rvert^2"}),"（補題 16.2 (3)）がすべての偏角で成り立ち、",e.jsx(r,{tex:"w \\to 0"})," で ",e.jsx(r,{tex:"\\lvert E_0(w) - 1\\rvert = \\lvert w\\rvert"})," より速く 2 次で 0 へ潰れます。",e.jsx(r,{tex:"\\lvert w\\rvert > 1"})," では一般には成り立ちません（例：",e.jsx(r,{tex:"w = 2"})," で ",e.jsx(r,{tex:"\\lvert E_1(2) - 1\\rvert = e^2 + 1 \\approx 8.39 > 4"}),"）。"]}):$==="gamma-inv"?e.jsxs(e.Fragment,{children:[e.jsx(r,{tex:"1/\\Gamma"})," 型では ",e.jsx(r,{tex:"N \\to \\infty"})," で ",e.jsx(r,{tex:"E_0"})," の偏差の絶対値和も部分積列 ",e.jsx(r,{tex:"P_N(1/2)"}),"（および ",e.jsx(r,{tex:"\\log\\lvert P_N(1/2)\\rvert"}),"）も発散しますが、",e.jsx(r,{tex:"E_1"})," では 1 次打消しにより偏差の絶対値和が収束し、部分積列の対数絶対値 ",e.jsx(r,{tex:"\\log\\lvert P_N(1/2)\\rvert"})," も極限 ",e.jsx(r,{tex:"\\log\\lvert P(1/2)\\rvert \\approx -0.1678"})," へ収束します。"]}):$==="sine"?e.jsxs(e.Fragment,{children:["正弦型（",e.jsx(r,{tex:"\\pm n"}),"）では ",e.jsx(r,{tex:"E_0"})," の",e.jsx("strong",{children:"因子別偏差の絶対値和"}),"は ",e.jsx(r,{tex:"N \\to \\infty"})," で発散しますが、",e.jsx(r,{tex:"\\pm n"})," を組にすると ",e.jsx(r,{tex:"1 - z^2/n^2"})," となり、",e.jsx("strong",{children:"組単位の部分積列"}),"の対数絶対値 ",e.jsx(r,{tex:"\\log\\lvert P_N(1/2)\\rvert"})," は ",e.jsx(r,{tex:"E_0,\\ E_1"})," ともに一致して ",e.jsx(r,{tex:"\\log(2/\\pi) \\approx -0.4516"})," へ収束します。"]}):e.jsxs(e.Fragment,{children:["4 点組（位数 2）では ",e.jsx(r,{tex:"E_1(w) - 1 = -w^2/2 + O(\\lvert w\\rvert^3)"})," より ",e.jsx(r,{tex:"z = 1/2"})," で 1 因子当たり ",e.jsx(r,{tex:"\\sim 1/(8n)"}),"（各組 ",e.jsx(r,{tex:"\\sim 1/(2n)"}),"）となるため、",e.jsxs("strong",{children:[e.jsx(r,{tex:"E_1"})," でも因子別偏差の絶対値和が対数的に発散"]}),"します（",e.jsx(r,{tex:"E_0"})," は各組 ",e.jsx(r,{tex:"2/\\sqrt{n}"})," でより速く増大）。一方、4 点群化した組単位の部分積列の対数絶対値 ",e.jsx(r,{tex:"\\log\\lvert P_N(1/2)\\rvert"})," は組ごとの積が ",e.jsx(r,{tex:"1 - z^4/n^2"})," となるため ",e.jsx(r,{tex:"N \\to \\infty"})," で ",e.jsx(r,{tex:"E_0,\\ E_1"})," ともに ",e.jsx(r,{tex:"\\log(2\\sqrt{2}/\\pi) \\approx -0.1050"})," へ収束します。"]})}),e.jsx("div",{className:"hf-legend","aria-label":"左グラフの凡例",children:R==="convergence"?e.jsxs(e.Fragment,{children:[e.jsxs("span",{className:"hf-legend-item",children:[e.jsx("span",{className:l==="E1"?"hf-swatch-line":"hf-swatch-dashed",style:l==="E1"?{backgroundColor:"var(--hf-secondary)"}:{color:"var(--hf-secondary)"},"aria-hidden":"true"}),e.jsxs("span",{children:[e.jsx(r,{tex:"E_1"})," 因子（",l==="E1"?"選択中":"比較用","）"]})]}),e.jsxs("span",{className:"hf-legend-item",children:[e.jsx("span",{className:l==="E0"?"hf-swatch-line":"hf-swatch-dashed",style:l==="E0"?{backgroundColor:"var(--hf-rose)"}:{color:"var(--hf-rose)"},"aria-hidden":"true"}),e.jsxs("span",{children:[e.jsx(r,{tex:"E_0"})," 因子（",l==="E0"?"選択中":"比較用","）"]})]}),M.limitAtHalfLogAbs!==null&&e.jsxs("span",{className:"hf-legend-item",children:[e.jsx("span",{className:"hf-swatch-dotted",style:{color:"var(--hf-muted)"},"aria-hidden":"true"}),e.jsx("span",{children:$==="gamma-inv"?"E₁ 部分積列の対数絶対値の極限":"組単位部分積列の対数絶対値の極限（E₀, E₁ 共通）"})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("span",{className:"hf-legend-item",children:[e.jsx("span",{className:"hf-swatch-dashed",style:{color:"var(--hf-rose)"},"aria-hidden":"true"}),e.jsx("span",{children:e.jsx(r,{tex:"\\lvert E_0(w) - 1\\rvert = \\lvert w\\rvert"})})]}),e.jsxs("span",{className:"hf-legend-item",children:[e.jsx("span",{className:"hf-swatch-dotted",style:{color:"var(--hf-amber)"},"aria-hidden":"true"}),e.jsxs("span",{children:["上界 ",e.jsx(r,{tex:"\\lvert w\\rvert^2"}),"（",e.jsx(r,{tex:"\\lvert w\\rvert \\le 1"}),"）"]})]}),e.jsxs("span",{className:"hf-legend-item",children:[e.jsx("span",{className:"hf-swatch-line",style:{backgroundColor:"var(--hf-secondary)"},"aria-hidden":"true"}),e.jsx("span",{children:e.jsx(r,{tex:"\\lvert E_1(+\\lvert w\\rvert) - 1\\rvert"})})]}),e.jsxs("span",{className:"hf-legend-item",children:[e.jsx("span",{className:"hf-swatch-line",style:{backgroundColor:"var(--hf-primary)"},"aria-hidden":"true"}),e.jsx("span",{children:e.jsx(r,{tex:"\\lvert E_1(-\\lvert w\\rvert) - 1\\rvert"})})]}),e.jsxs("span",{className:"hf-legend-item",children:[e.jsx("span",{className:"hf-swatch-dashed",style:{color:"var(--hf-muted)"},"aria-hidden":"true"}),e.jsx("span",{children:e.jsx(r,{tex:"\\lvert E_1(i\\lvert w\\rvert) - 1\\rvert"})})]})]})})]}),e.jsxs("div",{className:"hf-plot-card",children:[e.jsxs("div",{className:"hf-plot-head",children:[e.jsx("span",{className:"hf-plot-heading",children:v==="valley"?e.jsxs(e.Fragment,{children:["負の実軸 ",e.jsx(r,{tex:"\\log\\lvert P_N(-t)\\rvert"})," と回避半径 ",e.jsx(r,{tex:"r"})]}):e.jsxs(e.Fragment,{children:["複素 ",e.jsx(r,{tex:"z"})," 平面：区間 ",e.jsx(r,{tex:"[R, 2R]"})," と円周 ",e.jsx(r,{tex:"\\lvert z\\rvert = r"})]})}),e.jsxs("div",{className:"hf-segmented",role:"group","aria-label":"右グラフの表示切替",children:[e.jsx("button",{type:"button",className:`hf-segmented-btn${v==="valley"?" is-active":""}`,"aria-pressed":v==="valley",onClick:()=>G("valley"),children:"負の実軸の谷"}),e.jsx("button",{type:"button",className:`hf-segmented-btn${v==="plane"?" is-active":""}`,"aria-pressed":v==="plane",onClick:()=>G("plane"),children:"複素 z 平面"})]})]}),e.jsx("div",{ref:i,className:"hf-svg-wrap",children:v==="valley"?e.jsxs("svg",{className:"hf-svg",viewBox:`0 0 ${t.dims.W} ${t.dims.H}`,tabIndex:0,role:"application","aria-label":`負の実軸 z = -t 上における有限積 log|P_N(-t)| のグラフ。評価区間 [${x.R.toFixed(2)}, ${(2*x.R).toFixed(2)}] における全零点半径の最大隙間の中点は r = ${x.r.toFixed(4)}、全零点への最近距離は ${x.nearestZeroDist.toFixed(4)} です。矢印キーで半径 R を変更できます。`,onKeyDown:He,children:[e.jsx("defs",{children:e.jsx("clipPath",{id:Ie,children:e.jsx("rect",{x:t.dims.padL,y:t.dims.padT,width:t.plotW,height:t.plotH})})}),e.jsx("rect",{x:t.dims.padL,y:t.dims.padT,width:t.plotW,height:t.plotH,fill:"var(--bg-sub)"}),t.xTicks.map(n=>{const s=t.mapX(n);return e.jsxs("g",{children:[e.jsx("line",{x1:s,y1:t.dims.padT,x2:s,y2:t.dims.padT+t.plotH,stroke:"var(--hf-grid)",strokeWidth:"1"}),e.jsx("text",{x:s,y:t.dims.padT+t.plotH+15,textAnchor:"middle",fontSize:t.dims.tickFs,className:"hf-svg-math",fill:"var(--text-sub)",children:be(n)})]},`vx-${n}`)}),t.yTicks.map(n=>{const s=t.mapY(n);return e.jsxs("g",{children:[e.jsx("line",{x1:t.dims.padL,y1:s,x2:t.dims.padL+t.plotW,y2:s,stroke:n===0?"var(--hf-axis)":"var(--hf-grid)",strokeWidth:n===0?"1.1":"1"}),e.jsx("text",{x:t.dims.padL-6,y:s+4,textAnchor:"end",fontSize:t.dims.tickFs,className:"hf-svg-math",fill:"var(--text-sub)",children:be(n)})]},`vy-${n}`)}),e.jsxs("g",{clipPath:`url(#${Ie})`,children:[e.jsx("rect",{x:t.mapX(x.R),y:t.dims.padT,width:Math.max(0,t.mapX(2*x.R)-t.mapX(x.R)),height:t.plotH,fill:"var(--hf-primary-soft)"}),e.jsx("rect",{x:t.mapX(x.gapStart),y:t.dims.padT,width:Math.max(0,t.mapX(x.gapEnd)-t.mapX(x.gapStart)),height:t.plotH,fill:"var(--hf-secondary-soft)"}),e.jsx("line",{x1:t.mapX(x.R),y1:t.dims.padT,x2:t.mapX(x.R),y2:t.dims.padT+t.plotH,stroke:"var(--hf-primary)",strokeWidth:"1.3",strokeDasharray:"4,3"}),e.jsx("line",{x1:t.mapX(2*x.R),y1:t.dims.padT,x2:t.mapX(2*x.R),y2:t.dims.padT+t.plotH,stroke:"var(--hf-primary)",strokeWidth:"1.3",strokeDasharray:"4,3"}),t.trueZeros.map(n=>{const s=t.mapX(n);return e.jsx("line",{x1:s,y1:t.dims.padT,x2:s,y2:t.dims.padT+t.plotH,stroke:"var(--hf-warn)",strokeWidth:"1",strokeDasharray:"2,3",opacity:"0.65"},`tz-${n.toFixed(5)}`)}),t.truncatedRadii.map(n=>{const s=t.mapX(n);return e.jsx("line",{x1:s,y1:t.dims.padT,x2:s,y2:t.dims.padT+9,stroke:"var(--hf-muted)",strokeWidth:"1.3",opacity:"0.85"},`tr-${n.toFixed(5)}`)}),t.pathD&&e.jsx("path",{d:t.pathD,fill:"none",stroke:"var(--hf-primary)",strokeWidth:"2.1"}),t.bottomExits.map((n,s)=>{const b=t.mapX(n),T=t.dims.padT+t.plotH-2;return e.jsx("polygon",{points:`${b.toFixed(1)},${T.toFixed(1)} ${(b-4).toFixed(1)},${(T-6.5).toFixed(1)} ${(b+4).toFixed(1)},${(T-6.5).toFixed(1)}`,fill:"var(--hf-warn)"},`vex-${s}`)}),e.jsx("line",{x1:t.mapX(x.r),y1:t.dims.padT,x2:t.mapX(x.r),y2:t.dims.padT+t.plotH,stroke:"var(--hf-secondary)",strokeWidth:"1.9"}),B!==null&&Number.isFinite(B)&&B>=t.yMin&&B<=t.yMax&&e.jsx("circle",{cx:t.mapX(x.r),cy:t.mapY(B),r:"4.8",fill:"var(--hf-secondary)",stroke:"var(--bg-main)",strokeWidth:"1.6"})]}),e.jsx("rect",{x:t.dims.padL,y:t.dims.padT,width:t.plotW,height:t.plotH,fill:"none",stroke:"var(--text-sub)",strokeWidth:"1.1"}),e.jsx("text",{x:ve(t.mapX(x.R),t.dims.padL+10,t.dims.padL+t.plotW-22),y:t.dims.padT-5,textAnchor:"middle",fontSize:"10.5",fontWeight:"700",className:"hf-svg-math",fill:"var(--hf-primary)",children:"R"}),e.jsx("text",{x:ve(t.mapX(2*x.R),t.dims.padL+20,t.dims.padL+t.plotW-10),y:t.dims.padT-5,textAnchor:"middle",fontSize:"10.5",fontWeight:"700",className:"hf-svg-math",fill:"var(--hf-primary)",children:"2R"}),Math.abs(t.mapX(x.r)-t.mapX(x.R))>16&&Math.abs(t.mapX(x.r)-t.mapX(2*x.R))>16&&e.jsx("text",{x:t.mapX(x.r),y:t.dims.padT-5,textAnchor:"middle",fontSize:"10.5",fontWeight:"700",className:"hf-svg-math",fill:"var(--hf-secondary)",children:"r"}),e.jsx("text",{x:t.dims.padL+t.plotW*.5,y:t.dims.H-4,textAnchor:"middle",fontSize:t.dims.labelFs,className:"hf-svg-math",fill:"var(--text-sub)",children:"負の実軸 z = −t の位置 t"}),e.jsx("text",{x:d?11:12,y:t.dims.padT+t.plotH*.5,textAnchor:"middle",fontSize:t.dims.labelFs,className:"hf-svg-math",fill:"var(--text-sub)",transform:`rotate(-90 ${d?11:12} ${t.dims.padT+t.plotH*.5})`,children:"log |Pₙ(−t)|"})]}):e.jsxs("svg",{ref:o,className:"hf-svg is-interactive",viewBox:`0 0 ${m.dims.W} ${m.dims.H}`,tabIndex:0,role:"application","aria-label":`複素 z 平面上の零点配置と評価帯 [${x.R.toFixed(2)}, ${(2*x.R).toFixed(2)}]、回避円周 |z| = ${x.r.toFixed(4)}。ドラッグまたは矢印キーで半径 R を変更できます。`,onPointerDown:an,onPointerMove:tn,onPointerUp:We,onPointerCancel:We,onLostPointerCapture:sn,onKeyDown:He,children:[e.jsx("defs",{children:e.jsx("clipPath",{id:qe,children:e.jsx("rect",{x:m.dims.padL,y:m.dims.padT,width:m.plotW,height:m.plotH})})}),e.jsx("rect",{x:m.dims.padL,y:m.dims.padT,width:m.plotW,height:m.plotH,fill:"var(--bg-sub)"}),m.xTicks.map(n=>{const s=m.mapX(n);return e.jsxs("g",{children:[e.jsx("line",{x1:s,y1:m.dims.padT,x2:s,y2:m.dims.padT+m.plotH,stroke:n===0?"var(--hf-axis)":"var(--hf-grid)",strokeWidth:n===0?"1.1":"1"}),e.jsx("text",{x:s,y:m.dims.padT+m.plotH+15,textAnchor:"middle",fontSize:m.dims.tickFs,className:"hf-svg-math",fill:"var(--text-sub)",children:be(n)})]},`px-${n}`)}),m.yTicks.map(n=>{const s=m.mapY(n);return e.jsxs("g",{children:[e.jsx("line",{x1:m.dims.padL,y1:s,x2:m.dims.padL+m.plotW,y2:s,stroke:n===0?"var(--hf-axis)":"var(--hf-grid)",strokeWidth:n===0?"1.1":"1"}),e.jsx("text",{x:m.dims.padL-6,y:s+4,textAnchor:"end",fontSize:m.dims.tickFs,className:"hf-svg-math",fill:"var(--text-sub)",children:be(n)})]},`py-${n}`)}),e.jsxs("g",{clipPath:`url(#${qe})`,children:[e.jsx("circle",{cx:m.cx,cy:m.cy,r:2*x.R*m.scale,fill:"var(--hf-primary-soft)",stroke:"var(--hf-primary)",strokeWidth:"1.2",strokeDasharray:"4,3"}),e.jsx("circle",{cx:m.cx,cy:m.cy,r:x.R*m.scale,fill:"var(--bg-sub)",stroke:"var(--hf-primary)",strokeWidth:"1.2",strokeDasharray:"4,3"}),e.jsx("circle",{cx:m.cx,cy:m.cy,r:x.r*m.scale,fill:"none",stroke:"var(--hf-secondary)",strokeWidth:"2.2"}),e.jsx("line",{x1:m.mapX(-2*x.R),y1:m.cy,x2:m.mapX(-x.R),y2:m.cy,stroke:"var(--hf-amber)",strokeWidth:"2.4",opacity:"0.7"}),m.beyondPNZeros.map((n,s)=>e.jsx("circle",{cx:m.mapX(n.re),cy:m.mapY(n.im),r:"2.4",fill:"var(--bg-main)",stroke:"var(--hf-muted)",strokeWidth:"1.1",opacity:"0.8"},`bz-${s}`)),m.inPNZeros.map((n,s)=>e.jsx("circle",{cx:m.mapX(n.re),cy:m.mapY(n.im),r:$==="order2"&&h>25?"2.4":"3.1",fill:"var(--hf-rose)",stroke:"var(--bg-main)",strokeWidth:"0.8"},`iz-${s}`)),e.jsx("rect",{x:m.mapX(.5)-3.5,y:m.cy-3.5,width:"7",height:"7",fill:"var(--hf-amber)",stroke:"var(--bg-main)",strokeWidth:"1.2"})]}),e.jsx("rect",{x:m.dims.padL,y:m.dims.padT,width:m.plotW,height:m.plotH,fill:"none",stroke:"var(--text-sub)",strokeWidth:"1.1"}),e.jsx("text",{x:m.dims.padL+m.plotW*.5,y:m.dims.H-4,textAnchor:"middle",fontSize:m.dims.labelFs,className:"hf-svg-math",fill:"var(--text-sub)",children:"Re(z)（ドラッグ／矢印キーで R 調整）"}),e.jsx("text",{x:12,y:m.dims.padT+m.plotH*.5,textAnchor:"middle",fontSize:m.dims.labelFs,className:"hf-svg-math",fill:"var(--text-sub)",transform:`rotate(-90 12 ${m.dims.padT+m.plotH*.5})`,children:"Im(z)"})]})}),e.jsx("p",{className:`hf-mini-hint${x.isOrderLe1Model?" is-info":x.meetsThresholdNumerically?"":" is-warn"}`,children:v==="valley"?e.jsxs(e.Fragment,{children:["真の零点（",$==="order2"?e.jsx(r,{tex:"t = \\sqrt{n}"}):e.jsx(r,{tex:"t = n"}),"）では ",e.jsx(r,{tex:"\\log\\lvert P_N(-t)\\rvert \\to -\\infty"})," のため線を切断しています。",t.truncatedRadii.length>0&&e.jsxs(e.Fragment,{children:[" ","現在の ",e.jsx(r,{tex:"P_N"}),"（第 ",e.jsx(r,{tex:`N = ${h}`})," 組まで・最大零点半径 ",e.jsx(r,{tex:ie.toFixed(2)}),"）に未収録な ",e.jsx(r,{tex:"n > N"})," の全零点列の半径は上端目盛りで示し、回避半径 ",e.jsx(r,{tex:"r"})," は ",e.jsx(r,{tex:"N"})," と独立に全零点列から決定しています。"]}),!x.isOrderLe1Model&&!x.meetsThresholdNumerically&&e.jsxs(e.Fragment,{children:[" ","現在の位数 2 モデル・",e.jsx(r,{tex:`R = ${x.R.toFixed(2)}`})," では最近距離 ",e.jsx(r,{tex:x.nearestZeroDist.toFixed(4)})," が ",e.jsx(r,{tex:`R^{-2} = ${x.thresholdRInv2.toFixed(4)}`})," を下回ります。"]})]}):e.jsxs(e.Fragment,{children:["水色の円環が ",e.jsx(r,{tex:"R \\le \\lvert z\\rvert \\le 2R"}),"、緑の実線円が最大隙間の中点円周 ",e.jsx(r,{tex:`\\lvert z\\rvert = r \\approx ${x.r.toFixed(3)}`}),"、橙の四角が固定比較点 ",e.jsx(r,{tex:"z = 1/2"})," です。ドラッグまたは矢印キーで ",e.jsx(r,{tex:"R"})," を変更できます。"]})}),e.jsx("div",{className:"hf-legend","aria-label":"右グラフの凡例",children:v==="valley"?e.jsxs(e.Fragment,{children:[e.jsxs("span",{className:"hf-legend-item",children:[e.jsx("span",{className:"hf-swatch-line",style:{backgroundColor:"var(--hf-primary)"},"aria-hidden":"true"}),e.jsx("span",{children:e.jsx(r,{tex:"\\log\\lvert P_N(-t)\\rvert"})})]}),e.jsxs("span",{className:"hf-legend-item",children:[e.jsx("span",{className:"hf-swatch-line",style:{backgroundColor:"var(--hf-secondary)"},"aria-hidden":"true"}),e.jsxs("span",{children:["回避半径 ",e.jsx(r,{tex:"r"})]})]}),e.jsxs("span",{className:"hf-legend-item",children:[e.jsx("span",{className:"hf-swatch-band","aria-hidden":"true"}),e.jsxs("span",{children:["区間 ",e.jsx(r,{tex:"[R, 2R]"})]})]}),e.jsxs("span",{className:"hf-legend-item",children:[e.jsx("span",{className:"hf-swatch-tri",style:{color:"var(--hf-warn)"},"aria-hidden":"true",children:"▼"}),e.jsxs("span",{children:["真の零点の谷（",e.jsx(r,{tex:"-\\infty"}),"・切断）"]})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("span",{className:"hf-legend-item",children:[e.jsx("span",{className:"hf-swatch-line",style:{backgroundColor:"var(--hf-secondary)"},"aria-hidden":"true"}),e.jsxs("span",{children:["回避円周 ",e.jsx(r,{tex:"\\lvert z\\rvert = r"})]})]}),e.jsxs("span",{className:"hf-legend-item",children:[e.jsx("span",{className:"hf-swatch-dot",style:{backgroundColor:"var(--hf-rose)"},"aria-hidden":"true"}),e.jsxs("span",{children:[e.jsx(r,{tex:"P_N"})," の零点（",e.jsx(r,{tex:"n \\le N"}),"）"]})]}),e.jsxs("span",{className:"hf-legend-item",children:[e.jsx("span",{className:"hf-swatch-ring",style:{color:"var(--hf-muted)"},"aria-hidden":"true"}),e.jsxs("span",{children:["全列の零点（",e.jsx(r,{tex:"n > N"}),"）"]})]}),e.jsxs("span",{className:"hf-legend-item",children:[e.jsx("span",{className:"hf-swatch-band","aria-hidden":"true"}),e.jsxs("span",{children:["評価円環 ",e.jsx(r,{tex:"[R, 2R]"})]})]})]})})]})]}),e.jsxs("div",{className:"hf-bottom-grid",children:[e.jsxs("div",{className:"hf-card",children:[e.jsx("h5",{className:"hf-card-title",children:"パラメータ操作とモデル仕様"}),e.jsxs("div",{className:"hf-control-block",children:[e.jsxs("div",{className:"hf-control-label",children:[e.jsx("span",{children:"零点モデル（3 種）"}),e.jsxs("span",{className:"hf-mono",children:[M.orderLabel,"・1 組 ",M.groupSize," 個"]})]}),e.jsx("div",{className:"hf-segmented",role:"group","aria-label":"零点モデルの選択",children:bn.map(n=>e.jsx("button",{type:"button",className:`hf-segmented-btn${$===n?" is-active":""}`,"aria-pressed":$===n,onClick:()=>N(n),children:Ae[n].shortLabel},n))})]}),e.jsxs("div",{className:"hf-control-block",children:[e.jsxs("div",{className:"hf-control-label",children:[e.jsx("span",{children:"標準因子タイプ"}),e.jsx("span",{className:"hf-mono",children:l==="E0"?"E₀(w) = 1 − w":"E₁(w) = (1 − w)e^w"})]}),e.jsxs("div",{className:"hf-segmented",role:"group","aria-label":"標準因子タイプの切替",children:[e.jsx("button",{type:"button",className:`hf-segmented-btn${l==="E0"?" is-active":""}`,"aria-pressed":l==="E0",onClick:()=>E("E0"),children:"E₀(w) = 1 − w"}),e.jsx("button",{type:"button",className:`hf-segmented-btn${l==="E1"?" is-active":""}`,"aria-pressed":l==="E1",onClick:()=>E("E1"),children:"E₁(w) = (1 − w)e^w"})]})]}),e.jsxs("div",{className:"hf-control-block",children:[e.jsxs("label",{htmlFor:Be,className:"hf-control-label",children:[e.jsxs("span",{children:["打ち切り組数 ",e.jsx(r,{tex:"N"}),"（各 ",e.jsx(r,{tex:"n"})," の組単位）"]}),e.jsxs("span",{className:"hf-mono",children:["N = ",h," 組（因子 ",ce," 個）"]})]}),e.jsx("input",{id:Be,type:"range",className:"hf-slider",min:Ee,max:Me,step:1,value:h,onChange:n=>k(je(Number(n.target.value)))}),e.jsx("div",{className:"hf-btn-row",role:"group","aria-label":"打ち切り組数 N のクイック選択",children:un.map(n=>e.jsxs("button",{type:"button",className:`hf-chip-btn is-sm${h===n?" is-active":""}`,"aria-pressed":h===n,onClick:()=>k(n),children:["N = ",n]},n))})]}),e.jsxs("div",{className:"hf-control-block",children:[e.jsxs("label",{htmlFor:Ye,className:"hf-control-label",children:[e.jsxs("span",{children:["評価半径 ",e.jsx(r,{tex:"R"}),"（区間 ",e.jsx(r,{tex:"[R, 2R]"}),"）"]}),e.jsxs("span",{className:"hf-mono",children:["R = ",x.R.toFixed(2),"（[",x.R.toFixed(2),", ",(2*x.R).toFixed(2),"]）"]})]}),e.jsx("input",{id:Ye,type:"range",className:"hf-slider",min:we,max:Ne,step:Fe,value:x.R,onChange:n=>j(ge(Number(n.target.value)))}),e.jsx("div",{className:"hf-btn-row",role:"group","aria-label":"評価半径 R のクイック選択",children:_n.map(n=>e.jsx("button",{type:"button",className:`hf-chip-btn is-sm${Math.abs(x.R-n)<1e-6?" is-active":""}`,"aria-pressed":Math.abs(x.R-n)<1e-6,onClick:()=>j(n),children:n.toFixed(1)},n))})]}),e.jsxs("div",{className:"hf-formula-box",children:[e.jsxs("div",{className:"hf-formula-label",children:["選択中のモデル（",M.title,"・",l==="E0"?"j = 0":"j = 1","）"]}),e.jsxs("div",{className:"hf-formula-body",children:[e.jsx(r,{tex:M.zerosTex}),e.jsx("br",{}),e.jsx(r,{tex:M.groupedProductTex})]}),e.jsx("p",{className:"hf-formula-note",children:$==="gamma-inv"?e.jsxs(e.Fragment,{children:["各組 ",e.jsx(r,{tex:"n"})," に零点 ",e.jsx(r,{tex:"-n"})," が 1 個。指数因子が相殺しないため、",e.jsx(r,{tex:"E_0"})," と ",e.jsx(r,{tex:"E_1"})," で部分積列 ",e.jsx(r,{tex:"P_N(z)"})," の挙動が大きく異なります。"]}):$==="sine"?e.jsxs(e.Fragment,{children:["各組 ",e.jsx(r,{tex:"n"})," に ",e.jsx(r,{tex:"\\pm n"})," の 2 個の零点。組内で指数因子どうしが打ち消し合い ",e.jsx(r,{tex:"e^{z/n}e^{-z/n} = 1"})," となるため、組単位の有限積は ",e.jsx(r,{tex:"E_0,\\ E_1"})," ともに ",e.jsx(r,{tex:"\\prod_{n=1}^N (1 - z^2/n^2)"})," に一致します。"]}):e.jsxs(e.Fragment,{children:["各組 ",e.jsx(r,{tex:"n"})," に ",e.jsx(r,{tex:"\\pm\\sqrt{n},\\ \\pm i\\sqrt{n}"})," の 4 点組。組内で指数の和が ",e.jsx(r,{tex:"0"})," で指数因子の積が ",e.jsx(r,{tex:"1"})," になるため、4 点ずつ組にした部分積列は ",e.jsx(r,{tex:"E_0,\\ E_1"})," ともに ",e.jsx(r,{tex:"\\prod_{n=1}^N (1 - z^4/n^2)"})," に一致し ",e.jsx(r,{tex:"N \\to \\infty"})," で収束します（一方、固定した ",e.jsx(r,{tex:"z \\neq 0"})," に対する因子別の偏差の絶対値和は ",e.jsx(r,{tex:"E_1"})," でも発散します）。"]})})]})]}),e.jsxs("div",{className:"hf-card",children:[e.jsx("h5",{className:"hf-card-title",children:"数値読み取りと理論の区別"}),e.jsxs("div",{className:"hf-subhead",children:[e.jsxs("span",{children:["固定点 ",e.jsx(r,{tex:"z = \\tfrac{1}{2}"})," での収束比較（",h," 組・",ce," 因子）"]}),e.jsx("span",{className:`hf-kind-tag ${de?"is-ok":he?"is-amber":"is-warn"}`,children:de?"因子別絶対収束":he?"偏差和発散・組ごとの積は収束":"偏差和・部分積列とも発散"})]}),e.jsxs("dl",{className:"hf-readout-list",children:[e.jsxs("div",{className:"hf-readout-row",children:[e.jsxs("dt",{className:"hf-readout-key",children:["1 次打消しの実例（",e.jsx(r,{tex:"\\lvert w\\rvert \\le 1"}),"・第 1 組／第 ",h," 組）"]}),e.jsxs("dd",{className:"hf-readout-val is-secondary",children:[le(Q[0].devE1,5)," / ",le(Q[Q.length-1].devE1,6)]}),e.jsxs("dd",{className:"hf-readout-sub",children:["第 1 組（",e.jsx(r,{tex:Q[0].wTex}),"）：",e.jsx(r,{tex:"\\lvert E_0 - 1\\rvert"})," = ",e.jsx("span",{className:"hf-mono",children:Q[0].devE0.toFixed(5)}),"、",e.jsx(r,{tex:"\\lvert E_1 - 1\\rvert"})," = ",e.jsx("span",{className:"hf-mono",children:Q[0].devE1.toFixed(5)})," ","≤ ",e.jsx(r,{tex:"\\lvert w\\rvert^2"})," = ",e.jsx("span",{className:"hf-mono",children:Q[0].boundW2.toFixed(5)}),"。第 ",h," 組（",e.jsx(r,{tex:`\\lvert w_{${h}}\\rvert = ${Q[Q.length-1].absW.toFixed(4)}`}),"）：",e.jsx(r,{tex:"\\lvert E_0 - 1\\rvert"})," = ",e.jsx("span",{className:"hf-mono",children:Q[Q.length-1].devE0.toFixed(5)})," vs"," ",e.jsx(r,{tex:"\\lvert E_1 - 1\\rvert"})," = ",e.jsx("span",{className:"hf-mono",children:Q[Q.length-1].devE1.toFixed(6)})]})]}),e.jsxs("div",{className:"hf-readout-row is-highlight",children:[e.jsxs("dt",{className:"hf-readout-key",children:["因子別偏差の累積和 ",e.jsx(r,{tex:"\\sum \\lvert E_j(\\frac{1}{2a}) - 1\\rvert"}),"（選択：",l==="E0"?"E₀":"E₁","）"]}),e.jsx("dd",{className:`hf-readout-val ${de?"is-secondary":"is-warn"}`,children:le(Xe,5)}),e.jsxs("dd",{className:"hf-readout-sub",children:["比較（",l==="E0"?"E₁":"E₀","）：",e.jsx("span",{className:"hf-mono",children:le(cn,5)}),$==="order2"?e.jsxs(e.Fragment,{children:["（位数 2 モデルでは ",e.jsx(r,{tex:"E_1(w) - 1 = -w^2/2 + O(\\lvert w\\rvert^3)"})," より ",e.jsx(r,{tex:"z = 1/2"})," で 1 因子当たり ",e.jsx(r,{tex:"\\sim 1/(8n)"})," となり ",e.jsx(r,{tex:"E_1"})," の偏差和は対数発散、",e.jsx(r,{tex:"E_0"})," は各組 ",e.jsx(r,{tex:"2/\\sqrt{n}"})," でより速く増大）"]}):e.jsxs(e.Fragment,{children:["（この図の位数 1 の 2 例では ",e.jsx(r,{tex:"N \\to \\infty"})," で ",e.jsx(r,{tex:"E_0"})," の偏差和は発散、",e.jsx(r,{tex:"E_1"})," の偏差和は収束）"]})]})]}),e.jsxs("div",{className:"hf-readout-row",children:[e.jsxs("dt",{className:"hf-readout-key",children:["組単位の部分積の対数絶対値 ",e.jsx(r,{tex:"\\log\\lvert P_N(\\tfrac{1}{2})\\rvert"}),"（選択：",l==="E0"?"E₀":"E₁","）"]}),e.jsx("dd",{className:`hf-readout-val ${he?"is-primary":"is-warn"}`,children:le(Ze,5)}),e.jsxs("dd",{className:"hf-readout-sub",children:["比較（",l==="E0"?"E₁":"E₀","）：",e.jsx("span",{className:"hf-mono",children:le(dn,5)}),$==="gamma-inv"&&l==="E0"?e.jsxs(e.Fragment,{children:["（",e.jsx(r,{tex:"N \\to \\infty"})," で ",e.jsx(r,{tex:"E_0"})," の部分積列 ",e.jsx(r,{tex:"P_N(\\tfrac{1}{2})"}),"・",e.jsx(r,{tex:"\\log\\lvert P_N(\\tfrac{1}{2})\\rvert"})," ともに ",e.jsx(r,{tex:"+\\infty"})," へ発散）"]}):e.jsxs(e.Fragment,{children:["・",e.jsx(r,{tex:"N \\to \\infty"})," での",$==="gamma-inv"?" E₁ 部分積列の対数絶対値の極限":"組単位部分積列の対数絶対値の極限"," ",e.jsx(r,{tex:M.limitAtHalfFormulaTex})," ≈"," ",e.jsx("span",{className:"hf-mono",children:le(M.limitAtHalfLogAbs,5)})]})]})]})]}),e.jsxs("div",{className:"hf-subhead",children:[e.jsxs("span",{children:["区間 ",e.jsx(r,{tex:"[R, 2R]"})," の回避半径 ",e.jsx(r,{tex:"r"})," と最近距離"]}),e.jsx("span",{className:"hf-kind-tag is-info",children:"全零点列（N 非依存）"})]}),e.jsxs("dl",{className:"hf-readout-list",children:[e.jsxs("div",{className:"hf-readout-row",children:[e.jsxs("dt",{className:"hf-readout-key",children:["最大隙間と中点半径 ",e.jsx(r,{tex:"r \\in [R, 2R]"})]}),e.jsxs("dd",{className:"hf-readout-val is-secondary",children:["r = ",x.r.toFixed(4)]}),e.jsxs("dd",{className:"hf-readout-sub",children:["隙間 [",x.gapStart.toFixed(4),", ",x.gapEnd.toFixed(4),"]（幅"," ",e.jsx("span",{className:"hf-mono",children:x.gapWidth.toFixed(4)}),"）・区間内の全零点"," ",e.jsx("span",{className:"hf-mono",children:x.totalZerosInInterval})," 個（異なる半径"," ",e.jsx("span",{className:"hf-mono",children:x.distinctRadiiInInterval})," 個、",e.jsx(r,{tex:"\\lvert a\\rvert \\le 2R"})," 計"," ",e.jsx("span",{className:"hf-mono",children:x.totalZerosUpTo2R})," 個）"]})]}),e.jsxs("div",{className:"hf-readout-row is-highlight",children:[e.jsxs("dt",{className:"hf-readout-key",children:["全零点列への最近距離 ",e.jsx(r,{tex:"d_{\\min}(r)"})," vs ",e.jsx(r,{tex:"R^{-2}"})]}),e.jsxs("dd",{className:`hf-readout-val ${x.meetsThresholdNumerically?"is-secondary":"is-warn"}`,children:[x.nearestZeroDist.toFixed(4)," ",x.meetsThresholdNumerically?"≥":"<"," ",x.thresholdRInv2.toFixed(4)]}),e.jsxs("dd",{className:"hf-readout-sub",children:["最近零点半径 ",e.jsx(r,{tex:`\\rho_{\\text{near}} = ${x.nearestZeroRadius.toFixed(4)}`}),"（区間上下端の外側も含めて判定）。",x.isOrderLe1Model?"定理 16.1 の R⁻² 下界保証は位数 1 以下かつ十分大きい R で成立（小さい R では無条件保証ではない）。":"位数 2 モデルでは定理 16.1 のステップ 2 保証の対象外（数値観察と証明を区別）。"]})]}),e.jsxs("div",{className:"hf-readout-row",children:[e.jsxs("dt",{className:"hf-readout-key",children:["回避点 ",e.jsx(r,{tex:"z = -r"})," での値 ",e.jsx(r,{tex:"\\log\\lvert P_N(-r)\\rvert"})]}),e.jsx("dd",{className:"hf-readout-val is-primary",children:le(B,4)}),e.jsxs("dd",{className:"hf-readout-sub",children:["現在の ",e.jsx(r,{tex:"P_N"}),"（第 ",e.jsx(r,{tex:`N = ${h}`})," 組まで）の最大零点半径は"," ",e.jsx("span",{className:"hf-mono",children:ie.toFixed(3)}),x.r>ie?e.jsxs(e.Fragment,{children:["（",e.jsx(r,{tex:"n > N"})," の零点は有限積 ",e.jsx(r,{tex:"P_N"})," に未収録）"]}):"（真の零点の対数谷から離れた有限値）"]})]})]}),e.jsx("div",{className:`hf-insight-box${de?"":he?" is-amber":" is-warn"}`,children:$==="gamma-inv"&&l==="E1"?e.jsxs(e.Fragment,{children:[e.jsxs("strong",{children:["1/Γ 型 × ",e.jsx(r,{tex:"E_1"}),"（定理 16.1 の標準状況）："]}),e.jsx(r,{tex:"\\sum \\lvert a_n\\rvert^{-1} = \\sum 1/n = \\infty"})," でも、任意のコンパクト集合 ",e.jsx(r,{tex:"\\lvert z\\rvert \\le M"})," 上では ",e.jsx(r,{tex:"n \\ge \\max(1, M)"})," で ",e.jsx(r,{tex:"\\lvert -z/n\\rvert \\le 1"})," となり、1 次打消し ",e.jsx(r,{tex:"\\lvert E_1(w) - 1\\rvert \\le \\lvert w\\rvert^2"}),"（",e.jsx(r,{tex:"\\lvert w\\rvert \\le 1"}),"）から尾部の各項が ",e.jsx(r,{tex:"\\lvert E_1(-z/n) - 1\\rvert \\le M^2/n^2"})," で抑えられ ",e.jsx(r,{tex:"\\sum M^2/n^2 < \\infty"})," となるため、標準積は絶対・広義一様収束します。"]}):$==="gamma-inv"&&l==="E0"?e.jsxs(e.Fragment,{children:[e.jsxs("strong",{children:["1/Γ 型 × ",e.jsx(r,{tex:"E_0"}),"（指数調整なしの破綻）："]}),"零点が負の実軸の片側だけに並ぶため 1 次項が相殺せず、",e.jsx(r,{tex:"z = 1/2"})," では ",e.jsx(r,{tex:"N \\to \\infty"})," で因子別偏差の絶対値和 ",e.jsx(r,{tex:"\\sum_{n=1}^{N} \\frac{1}{2n}"})," も部分積列 ",e.jsx(r,{tex:"P_N(\\tfrac{1}{2}) = \\prod_{n=1}^{N} (1 + \\frac{1}{2n})"}),"（および対数絶対値 ",e.jsx(r,{tex:"\\log\\lvert P_N(\\tfrac{1}{2})\\rvert"}),"）もともに ",e.jsx(r,{tex:"+\\infty"})," へ発散します。"]}):$==="sine"&&l==="E0"?e.jsxs(e.Fragment,{children:[e.jsxs("strong",{children:["正弦型 × ",e.jsx(r,{tex:"E_0"}),"（偏差和の発散と組にした部分積の収束の違い）："]}),"固定された ",e.jsx(r,{tex:"z \\neq 0"})," に対し、因子ごとの偏差の絶対値和 ",e.jsx(r,{tex:"\\sum_{n=1}^{N} (\\lvert \\frac{z}{n}\\rvert + \\lvert -\\frac{z}{n}\\rvert) = 2\\lvert z\\rvert H_N"})," は ",e.jsx(r,{tex:"N \\to \\infty"})," で発散し絶対収束しません。しかし ",e.jsx(r,{tex:"\\pm n"})," を組で掛けると ",e.jsx(r,{tex:"1 - z^2/n^2"})," となるため、組単位の部分積列 ",e.jsx(r,{tex:"P_N(z)"})," は ",e.jsx(r,{tex:"N \\to \\infty"})," で ",e.jsx(r,{tex:"\\sin(\\pi z)/(\\pi z)"})," へ収束します（固定比較点 ",e.jsx(r,{tex:"z = 1/2"})," では対数絶対値が ",e.jsx(r,{tex:"\\log(2/\\pi)"})," へ収束。位数 1 以下で対称な組に頼らず因子ごとの絶対収束を保証するには ",e.jsx(r,{tex:"E_1"})," を使えます）。"]}):$==="sine"&&l==="E1"?e.jsxs(e.Fragment,{children:[e.jsxs("strong",{children:["正弦型 × ",e.jsx(r,{tex:"E_1"}),"（対称な組での一致と絶対収束）："]}),e.jsx(r,{tex:"E_1"})," により因子ごとの偏差の絶対値和も収束し、標準積は絶対収束します（並べ替えても極限が変わらない）。各組 ",e.jsx(r,{tex:"\\pm n"})," では指数因子どうしが打ち消し合い ",e.jsx(r,{tex:"e^{z/n}e^{-z/n} = 1"})," となるため、各 ",e.jsx(r,{tex:"N"})," での組単位の部分積 ",e.jsx(r,{tex:"P_N(z)"})," の値は ",e.jsx(r,{tex:"E_0"})," と一致します。"]}):e.jsxs(e.Fragment,{children:[e.jsxs("strong",{children:["位数 2 の 4 点組（",e.jsx(r,{tex:"\\pm\\sqrt{n},\\ \\pm i\\sqrt{n}"}),"）："]}),e.jsx(r,{tex:"E_1(w) - 1 = -w^2/2 + O(\\lvert w\\rvert^3)"})," より ",e.jsx(r,{tex:"z = 1/2"})," では 1 因子当たり ",e.jsx(r,{tex:"\\sim 1/(8n)"}),"（各組 ",e.jsx(r,{tex:"\\sim 1/(2n)"}),"）となるため、",e.jsxs("strong",{children:[e.jsx(r,{tex:"E_1"})," でも因子別偏差の絶対値和は ",e.jsx(r,{tex:"N \\to \\infty"})," で対数的に発散"]}),"します（",e.jsx(r,{tex:"E_0"})," は各組 ",e.jsx(r,{tex:"2/\\sqrt{n}"})," でより速く増大）。一方で各 ",e.jsx(r,{tex:"n"})," の 4 点を組にして掛けると指数の和が ",e.jsx(r,{tex:"0"}),"（指数因子の積が ",e.jsx(r,{tex:"1"}),"）となって ",e.jsx(r,{tex:"j = 0, 1"})," に対し ",e.jsx(r,{tex:"\\prod_{\\varepsilon \\in \\{\\pm 1, \\pm i\\}} E_j(z/(\\varepsilon\\sqrt{n})) = 1 - z^4/n^2"})," を満たすため、組単位の部分積列 ",e.jsx(r,{tex:"P_N(z)"})," は ",e.jsx(r,{tex:"N \\to \\infty"})," で ",e.jsx(r,{tex:"E_0,\\ E_1"})," ともに ",e.jsx(r,{tex:"\\sin(\\pi z^2)/(\\pi z^2)"}),"（",e.jsx(r,{tex:"z = 0"})," では値 ",e.jsx(r,{tex:"1"})," に延長）へ収束します（固定比較点 ",e.jsx(r,{tex:"z = 1/2"})," では対数絶対値が ",e.jsx(r,{tex:"\\log(2\\sqrt{2}/\\pi)"})," へ収束）。また半径 ",e.jsx(r,{tex:"R"})," 以下の零点数 ",e.jsx(r,{tex:"4\\lfloor R^2\\rfloor"})," は補題 16.2 の位数 1 以下での上界 ",e.jsx(r,{tex:"O(R^{3/2})"})," と両立しないため、定理 16.1 の位数 1 以下を仮定する下界・回避証明は適用できません。"]})})]})]}),e.jsxs("div",{className:"hf-questions-box",children:[e.jsx("p",{className:"hf-questions-title",children:"観察の問い（数式との対応を確かめる）"}),e.jsxs("ol",{className:"hf-questions-list",children:[e.jsxs("li",{children:["「1/Γ型」で ",e.jsx(r,{tex:"E_0"})," と ",e.jsx(r,{tex:"E_1"})," を切り替え、さらに左パネルの「1次打消し」タブで ",e.jsx(r,{tex:"\\lvert w\\rvert \\le 1"})," における ",e.jsx(r,{tex:"\\lvert E_1(w) - 1\\rvert \\le \\lvert w\\rvert^2"})," と ",e.jsx(r,{tex:"\\lvert E_0(w) - 1\\rvert = \\lvert w\\rvert"})," の差を確かめてください。"]}),e.jsxs("li",{children:["「正弦型・",e.jsx(r,{tex:"E_0"}),"」と「位数2・",e.jsx(r,{tex:"E_1"}),"」で、上段の",e.jsx("strong",{children:"因子別偏差の累積和"}),"は ",e.jsx(r,{tex:"N"})," とともに増え続けるのに、下段の",e.jsx("strong",{children:"組単位の部分積列の対数絶対値"}),"は ",e.jsx(r,{tex:"N \\to \\infty"})," で収束する理由を、組ごとの積 ",e.jsx(r,{tex:"1 - z^2/n^2"})," および ",e.jsx(r,{tex:"1 - z^4/n^2"})," と結びつけて確かめてください。"]}),e.jsxs("li",{children:["「位数2」モデルで ",e.jsx(r,{tex:"R = 1.5,\\ 2.0,\\ 3.0,\\ 6.0"})," と動かし、区間 ",e.jsx(r,{tex:"[R, 2R]"})," の最大隙間の中点 ",e.jsx(r,{tex:"r"})," の最近距離 ",e.jsx(r,{tex:"d_{\\min}(r)"})," が小さい ",e.jsx(r,{tex:"R"})," では ",e.jsx(r,{tex:"R^{-2}"})," を下回ること、そして定理 16.1 の結論が「位数 1 以下かつ十分大きい ",e.jsx(r,{tex:"R"}),"」でのみ保証されることを確認してください。"]})]})]}),e.jsxs("p",{className:"hf-disclaimer",children:["※ 本図解のグラフと読み取り値は、有限組数 ",e.jsx(r,{tex:"N \\in [2, 60]"}),"・評価半径 ",e.jsx(r,{tex:"R \\in [1.5, 10.0]"})," に対する倍精度浮動小数点演算（小引数領域での級数展開・",e.jsx(r,{tex:"\\operatorname{log1p}"})," を用いた安定計算）による",e.jsx("strong",{children:"有限の数値観察"}),"です。区間 ",e.jsx(r,{tex:"[R, 2R]"})," の隙間中点 ",e.jsx(r,{tex:"r"})," と最近距離 ",e.jsx(r,{tex:"d_{\\min}(r)"})," は打切り ",e.jsx(r,{tex:"N"})," と独立に全無限零点列と区間端点（および区間上下端の外側）から算出しています。特定の有限例や対称配置で ",e.jsx(r,{tex:"d_{\\min}(r) \\ge R^{-2}"})," や群化積の収束が観察されても、それは一般の位数 1 以下整関数に対する補題 16.2・定理 16.1（位数 1 以下かつ十分大きい ",e.jsx(r,{tex:"R"})," での零点回避と標準積の下界・分解）の厳密な証明を代替するものではありません。"]})]})}const Pn=`# 第<!--chnum:hadamard-product-->16<!--/chnum-->章 整関数を零点から組み立てる——ボレル＝カラテオドリの補題とアダマール分解定理

<!--ch:stirling-jensen-->[第15章](./ch15-stirling-formula-and-jensen.md)<!--/ch-->で複素スターリング公式とイェンセンの公式を手に入れ、関数の増大度から零点の個数を縛る用意が整った。しかし前章の最後に残った通り、イェンセンの公式だけでは零点を持たない因子$e^{g(z)}$が$e^{z^2}$のように勝手に暴れる可能性をまだ排除できない。いよいよ本章では、複素解析における最も美しい因数分解定理――**ジャック・アダマール**（Jacques Hadamard）の**アダマール分解定理**（Hadamard factorization theorem）を証明してこの壁を突破する。

零でない多項式は、重複度込みの根$a_1, \\dots, a_n$が分かれば定数倍$c$を除いて$c\\prod_{k=1}^n (z - a_k)$と一意に復元できる。では整関数$\\xi(s)$をすべての非自明零点$\\rho$から同じように無限積で組み上げたいとき、何が立ちはだかるのだろうか。

壁は$2$つある。第$1$に、多項式と違って整関数には「零点を$1$つも持たないが定数でもない関数」$e^{g(z)}$を掛ける自由度がある（たとえば$e^z$や$e^{z^2}$は$\\mathbb{C}$のどこでも$0$にならない）。$\\xi(s)$を標準積$P(s)$で割った商$e^{g(s)}$を上から抑えるには、$\\xi(s)$の増大上界だけでなく分母$P(s)$の下界も必要になる。そして両者から大きな円周上で得られるのは$|e^{g(s)}| = e^{\\operatorname{Re} g(s)}$の評価、すなわち**$g(s)$の絶対値ではなく、半径の$2$乗より小さいオーダーの実部$\\operatorname{Re} g(s)$の増大上界だけ**である。虚部$\\operatorname{Im} g(s)$が激しく振動して$|g(s)|$が暴れるのを防ぎ、この実部の増大上界からコーシーの評価と組み合わせて高階導関数を抑え、$g(s) = A + Bs$（定数も含む高々$1$次式）を確定させる道具が**ボレル＝カラテオドリの補題**である。

第$2$に、無限個の零点$a_1, a_2, \\dots$を並べたとき、$\\sum |a_k|^{-1} = \\infty$では任意の固定$z \\ne 0$に対して個別の$1$次因子$1 - z/a_k$の絶対収束条件$\\sum_k |z/a_k| < \\infty$が破れる。零点$a = \\pm n$を組にまとめた正弦型$\\prod_{n=1}^\\infty (1 - z^2/n^2)$のように順序や組の取り方次第で収束する場合もあるが、素朴な無限積$\\prod_k (1 - z/a_k)$は収束が保証されない（たとえば<!--ch:gamma-function-->[第12章](./ch12-gamma-function-and-reflection.md)<!--/ch-->の$1/\\Gamma(z)$に対応する$a_k = -k$では、$z = \\frac{1}{2}$のとき$\\prod_{k=1}^N \\bigl(1 + \\frac{1}{2k}\\bigr) \\ge 1 + \\frac{1}{2}\\sum_{k=1}^N \\frac{1}{k} \\to +\\infty$と発散する）。そこで各因子に収束調整$e^{z/a_k}$を掛けて$1$次の項を相殺する**一次標準因子**$E_1(w) = (1 - w)e^w$を導入すれば、**位数$1$以下**の整関数に対してイェンセンの公式が保証する零点密度のもとで無限積は必ず各コンパクト集合上で因子別に絶対収束かつ広義一様収束し、しかも零点から離れた「安全な円周」の上では下からも評価できる。

この$2$つの壁を突破して得られるアダマール分解定理は、次章（<!--ch:zeros-->[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->）で$\\xi(s)$の無限積表示と$\\zeta'(s)/\\zeta(s)$の部分分数展開（負号をつけて$-\\zeta'(s)/\\zeta(s)$として素数和と結びつける展開）を導き、さらに第IV部〜第V部の**明示公式**（素数の分布とゼータ零点を直接結ぶ公式；<!--ch:weil-explicit-formula-->[第25章](./ch25-weil-smoothed-explicit-formula.md)<!--/ch-->・<!--ch:explicit-formula-->[第27章](./ch27-explicit-formula-and-spectrum.md)<!--/ch-->）へと直結する。<!--ref:hadamard-product#sec-16-1|§{n}.1-->[§16.1](#sec-16-1)<!--/ref-->で**シュワルツの補題**とボレル＝カラテオドリの補題を、<!--ref:hadamard-product#sec-16-2|§{n}.2-->[§16.2](#sec-16-2)<!--/ref-->で整関数の**位数**と標準積を、<!--ref:hadamard-product#sec-16-3|§{n}.3-->[§16.3](#sec-16-3)<!--/ref-->で位数$1$以下の整関数に対するアダマール分解定理を完全証明する。

---

<a id="sec-16-1"></a>
## §16.1 シュワルツの補題とボレル＝カラテオドリの補題

::: prereq
### 定数判定と指数関数 | <!--ref:complex-powers#prop-6-2|第{n}章 §{n}.3 命題 {n}.2-->[第6章 §6.3 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->
導関数が零の正則関数の定数性（<!--ref:complex-powers#prop-6-1|命題 {n}.1-->[命題 6.1](./ch06-holomorphic-and-complex-powers.md#prop-6-1)<!--/ref-->）と$|e^w| = e^{\\operatorname{Re} w}$。

### 円周平均の性質とコーシーの評価式 | <!--ref:cauchy-integral#thm-7-5|第{n}章 §{n}.4 定理 {n}.5-->[第7章 §7.4 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref-->
円周平均公式（<!--ref:cauchy-integral#thm-7-4|定理 {n}.4-->[定理 7.4](./ch07-cauchy-integral-and-analyticity.md#thm-7-4)<!--/ref-->）、べき級数展開とコーシーの評価式。

### 最大値の原理 | <!--ref:identity-continuation#thm-8-2|第{n}章 §{n}.1 定理 {n}.2-->[第8章 §8.1 定理 8.2](./ch08-identity-theorem-and-zeta-extension.md#thm-8-2)<!--/ref-->
最大値の原理。
:::

まず、中心での値$f(0)$と円周上の実部の上界$A_f(R) := \\max_{|z| = R}\\operatorname{Re} f(z)$から、内側の円板上で関数全体の絶対値と高階導関数を縛る仕組みを直感的に掴もう。たとえば<!--ch:infinite-products-->[第11章](./ch11-infinite-products-and-sine.md)<!--/ch-->で比較した$e^{z^2}\\sin(\\pi z)$（位数$2$）と$e^{az + b}\\sin(\\pi z)$（位数$1$）はまったく同じ零点集合$\\mathbb{Z}$を持つが、零点のない因子を指数関数$e^{g(z)}$で書いたとき$|e^{g(z)}| = e^{\\operatorname{Re} g(z)}$となるため、増大度の上界から直接得られるのは「$|g(z)|$ではなく実部$\\operatorname{Re} g(z)$の上界」だけである。

では、実部の上界だけで$g(z)$そのものを縛れるのか。実関数なら、$\\cos(e^{t^2})$のように値が$[-1, 1]$に有界であっても、振動がどれほど速くても構わないから導関数の増大は何も縛られない。一方、**正則関数**$f = u + iv$でも、定数関数$f(z) \\equiv iM$（$M \\in \\mathbb{R}$）を考えれば$A_f(R) = 0$のまま$|f(z)| = |M|$をいくらでも大きくできるため、実部の上界$A_f(R)$だけでは$|f(z)|$自体は抑えられない。しかし$u$と$v$はコーシー＝リーマンの方程式$\\partial_x u = \\partial_y v,\\ \\partial_y u = -\\partial_x v$で固く結ばれているため、中心値$f(0)$と実部の上界$A_f(R)$を合わせれば、原点からのズレ$f(z) - f(0)$の虚部だけが勝手に大きく揺れることはできず、内側の円板$|z| \\le r < R$上の$|f(z)|$とすべての高階導関数が制御される<!--mn:mn-16-1-->。

::: margin mn-16-1 | 中心値と実部の上界が要る理由 | 中心値$f(0)$と実部の上界$A_f(R)$を合わせれば
純虚数の定数$f(z) \\equiv iM$は$\\operatorname{Re} f \\equiv 0$ゆえ$A_f(R) = 0$ですが、$|f(z)| = |M|$は任意に大きくなり得ます。そのため絶対値$|f(z)|$を抑えるには$A_f(R)$だけでなく中心値$f(0)$の情報も不可欠です。一方、$g(z) := f(z) - f(0)$と中心で値を差し引くと$g(0) = 0$かつ$\\operatorname{Re} g \\le A_f(R) - \\operatorname{Re} f(0)$となり、下の補助写像とシュワルツの補題によって、内側の円板$|z| \\le r < R$上での$|g(z)|$の変動幅と高階導関数が一斉に抑えられます。
:::

これを精密に不等式へ落とす準備が**ヘルマン・アマンデュス・シュワルツ**（Hermann Amandus Schwarz）の補題――「単位円板を単位円板へ移し原点を固定する正則写像は、原点からの距離を縮小する（または回転になる）しかない」という幾何学的な剛性定理である。

<a id="lem-16-1"></a>
> **補題 16.1（シュワルツの補題）**
> $f$が$D(0, 1)$上正則、$f(0) = 0$かつすべての$z \\in D(0, 1)$で$|f(z)| \\le 1$とする。このとき：
>
> 1. すべての$z \\in D(0, 1)$で$|f(z)| \\le |z|$、かつ$|f'(0)| \\le 1$。
> 2. ある$z_0 \\in D(0, 1) \\setminus \\{0\\}$で$|f(z_0)| = |z_0|$、または$|f'(0)| = 1$ならば、ある定数$c$（$|c| = 1$）で$f(z) = cz$（$\\forall z \\in D(0, 1)$）。

**証明.** **(1)** べき級数展開$f(z) = \\sum_{n=1}^\\infty c_n z^n$（$c_1 = f'(0)$）より、$g(z) := f(z)/z$（$z \\ne 0$）、$g(0) := f'(0)$は$D(0, 1)$上正則である。任意の$z \\in D(0, 1)$と$|z| < r < 1$に対し、最大値の原理より
$$
|g(z)| \\le \\max_{|w| = r}|g(w)|
= \\max_{|w| = r}\\frac{|f(w)|}{r}
\\le \\frac{1}{r}.
$$
$r \\to 1-$として$|g(z)| \\le 1$、すなわち(1)を得る。

**(2)** 仮定はある内点$z_0 \\in D(0, 1)$で$|g(z_0)| = 1$と同値であり、(1)と最大値の原理より$g(z) \\equiv c$（$|c| = 1$）、よって$f(z) = cz$。$\\blacksquare$

では、単位円板の条件$|f| \\le 1$を「半平面$\\operatorname{Re} g \\le K$（$K > 0$）」へ翻訳するにはどうすればよいか。**エミール・ボレル**（Émile Borel）と**コンスタンティン・カラテオドリ**（Constantin Carathéodory）の名に由来する次の**ボレル＝カラテオドリの補題**の証明では、幾何学的な変換
$$
\\zeta \\longmapsto \\frac{\\zeta}{2K - \\zeta}
$$
を用いる。点$\\zeta = u + iv$が$\\operatorname{Re}\\zeta = u \\le K$を動くとき、$|2K - \\zeta| = |\\zeta - 2K|$は$\\zeta$と点$2K$の距離、$|\\zeta|$は$\\zeta$と原点$0$の距離であり、垂直線$u = K$が$0$と$2K$の垂直二等分線であることから前者は後者以上（$|2K - \\zeta| \\ge |\\zeta|$）となり、ちょうど$u = K$のとき等号$|2K - \\zeta| = |\\zeta|$が成立する。つまりこの一次分数変換（メビウス変換）は半平面$\\{\\operatorname{Re}\\zeta \\le K\\}$を単位閉円板$\\{|w| \\le 1\\}$内へ写し（開半平面$\\{u < K\\}$は単位開円板へ写り、境界直線$u = K$の像は有限点について単位円周上にある）、しかも原点$0$を$0$へ移す<!--mn:mn-16-2-->。あとは$g(z) := f(z) - f(0)$および$K := A_f(R) - \\operatorname{Re} f(0)$とおき、$K > 0$のときは単位円板上の補助写像$\\varphi(w) := \\frac{g(Rw)}{2K - g(Rw)}$へシュワルツの補題を適用して$g(Rw)$について解けば（$K = 0$は定数の場合）、中心値$f(0)$と実部の上界$A_f(R) = \\max_{|z|=R}\\operatorname{Re} f(z)$から、内側の円板$|z| \\le r < R$上の絶対値$|f(z)|$とすべての高階導関数$|f^{(k)}(z)|$が制御される。

::: margin mn-16-2 | 補助写像の幾何学的意味 | 一次分数変換
複素平面で垂直線$u = K$は原点$0$と点$2K$の垂直二等分線です。ゆえに$\\operatorname{Re}\\zeta < K$の点は必ず$2K$より$0$に近く、$|\\zeta/(2K - \\zeta)| < 1$となります。また境界$u = K$上の点は$0$と$2K$から等距離にあるため単位円周上へ写ります。この垂直二等分線の幾何だけで、実部の片側評価がシュワルツの補題の仮定「単位円板への有界写像」へ即座に変換されます。
:::

<a id="prop-16-1"></a>
> **命題 16.1（ボレル＝カラテオドリの補題）**
> $R > 0$とし、$f$は閉円板$\\overline{D(0, R)}$を含む開集合上で正則とする。$A_f(R) := \\max_{|z| = R}\\operatorname{Re} f(z)$とおけば$A_f(R) \\ge \\operatorname{Re} f(0)$であり、任意の$r \\in [0, R)$に対し次が成り立つ：
>
> 1. $\\max_{|z| = r}|f(z)| \\le \\frac{2r}{R - r}A_f(R) + \\frac{R + r}{R - r}|f(0)|$。
> 2. すべての$k \\in \\mathbb{N}$と$|z| \\le r$に対して
>
>    $$
>    \\begin{aligned}
>    |f^{(k)}(0)|
>    &\\le \\frac{2^{k + 1} k!}{R^k}\\bigl(A_f(R) - \\operatorname{Re} f(0)\\bigr), \\\\
>    |f^{(k)}(z)|
>    &\\le \\frac{2^{k + 2} k!\\, R}{(R - r)^{k + 1}}\\bigl(A_f(R) - \\operatorname{Re} f(0)\\bigr).
>    \\end{aligned}
>    $$

**証明.** 円周平均公式の実部から$\\operatorname{Re} f(0) \\le A_f(R)$ゆえ$K := A_f(R) - \\operatorname{Re} f(0) \\ge 0$。また$|e^{f(z)}| = e^{\\operatorname{Re} f(z)}$への最大値の原理より$\\overline{D(0, R)}$上で$\\operatorname{Re} f(z) \\le A_f(R)$である。

**臨界ケース（$K = 0$）.** 連結領域$D(0, R)$上で正則な$e^{f(z)}$は$|e^{f(z)}| \\le e^{A_f(R)} = |e^{f(0)}|$を満たし内点$0$で最大値をとる。最大値の原理より$e^{f(z)}$は$D(0, R)$上定数、微分して$f'(z)e^{f(z)} = 0$ゆえ$f$は$D(0, R)$（連続性により$\\overline{D(0, R)}$）上で定数$f(0)$に等しい。$A_f(R) = \\operatorname{Re} f(0) \\ge -|f(0)|$より$\\frac{2r}{R - r}A_f(R) + \\frac{R + r}{R - r}|f(0)| \\ge |f(0)|$、かつ$D(0, R)$上で$f^{(k)} \\equiv 0$（$k \\in \\mathbb{N}$）ゆえ(1), (2)は成り立つ。

**一般ケース（$K > 0$）.** $g(z) := f(z) - f(0)$とおくと$g(0) = 0$かつ$\\overline{D(0, R)}$上で$\\operatorname{Re} g(z) \\le K$ゆえ$\\operatorname{Re}(2K - g(z)) \\ge K > 0$（$2K - g(z) \\ne 0$）である。単位開円板$D(0, 1)$上の補助写像$\\varphi(w) := \\frac{g(Rw)}{2K - g(Rw)}$は正則で$\\varphi(0) = 0$を満たす。$u + iv := g(Rw)$とおくと$u \\le K$より
$$
\\begin{aligned}
|2K - g(Rw)|^2 - |g(Rw)|^2
&= (2K - u)^2 + v^2 - (u^2 + v^2) \\\\
&= 4K(K - u) \\ge 0
\\end{aligned}
$$
ゆえ$D(0, 1)$上で$|\\varphi(w)| \\le 1$。<!--ref:hadamard-product#lem-16-1|補題 {n}.1-->[補題 16.1](#lem-16-1)<!--/ref-->（シュワルツの補題）より$|\\varphi(w)| \\le |w|$。定義を解いた$g(Rw) = \\frac{2K\\varphi(w)}{1 + \\varphi(w)}$（$1 + \\varphi(w) = \\frac{2K}{2K - g(Rw)} \\ne 0$）に$w := z/R$（$|z| \\le r < R$）を代入すれば$|1 + \\varphi(w)| \\ge 1 - r/R > 0$ゆえ
$$
|g(z)|
\\le \\frac{2K(r/R)}{1 - r/R}
= \\frac{2r}{R - r}K.
$$

**(1)** 三角不等式と$-\\operatorname{Re} f(0) \\le |f(0)|$より$|z| = r$上で
$$
\\begin{aligned}
|f(z)|
&\\le |g(z)| + |f(0)| \\\\
&\\le \\frac{2r}{R - r}\\bigl(A_f(R) + |f(0)|\\bigr) + |f(0)| \\\\
&= \\frac{2r}{R - r}A_f(R) + \\frac{R + r}{R - r}|f(0)|.
\\end{aligned}
$$

**(2)** 上の$|g|$評価で$r = R/2$とすれば$|w| = R/2$上で$|g(w)| \\le 2K$ゆえ、半径$R/2$のコーシーの評価式より
$$
|f^{(k)}(0)|
= |g^{(k)}(0)|
\\le \\frac{k!\\cdot 2K}{(R/2)^k}
= \\frac{2^{k + 1} k!}{R^k}K.
$$
また$|z| \\le r < R$に対し、$z$中心・半径$\\rho := \\frac{R - r}{2}$の閉円板は$|w| \\le \\frac{R + r}{2} < R$に収まり$|g(w)| \\le \\frac{2(R + r)}{R - r}K \\le \\frac{4R}{R - r}K$ゆえ、半径$\\rho$のコーシーの評価式から
$$
|f^{(k)}(z)|
\\le \\frac{k!}{\\rho^k}\\cdot \\frac{4R}{R - r}K
= \\frac{2^{k + 2} k!\\, R}{(R - r)^{k + 1}}K
$$
を得る。$\\blacksquare$

たとえばボレル＝カラテオドリの補題を使うと、複素平面全体で正則な関数について「実部$\\operatorname{Re} f(z)$が定数で上から抑えられているだけでも$f$は定数にならざるを得ない」（リウヴィルの定理の精密化、<!--ex:hadamard-product#exr-16-1|問題 {n}.1-->[問題 16.1](../exercises/ex16.md#exr-16-1)<!--/ex--> (2)）ことや、$\\operatorname{Re} f(z) \\le C(1 + |z|)$なら$f$は定数も含む高々$1$次式$A + Bz$にしかなれないこと（<!--ex:hadamard-product#exr-16-1|問題 {n}.1-->[問題 16.1](../exercises/ex16.md#exr-16-1)<!--/ex--> (1)の$d = 1$）が直ちに従う。これがそのまま無零点・位数$1$以下の整関数（<!--ex:hadamard-product#exr-16-2|問題 {n}.2-->[問題 16.2](../exercises/ex16.md#exr-16-2)<!--/ex-->）や次のアダマール分解で、指数$g(z)$を定数も含む高々$1$次式へ押し込める鍵になる。

---

<a id="sec-16-2"></a>
## §16.2 整関数の位数と標準積の構成

::: prereq
### 主値対数の線形近似と正則関数の無限積 | <!--ref:infinite-products#thm-11-1|第{n}章 §{n}.1 定理 {n}.1-->[第11章 §11.1 定理 11.1](./ch11-infinite-products-and-sine.md#thm-11-1)<!--/ref-->
$|w| \\le \\frac{1}{2}$で$|\\operatorname{Log}(1 + w) - w| \\le |w|^2$（<!--ref:infinite-products#lem-11-1|補題 {n}.1-->[補題 11.1](./ch11-infinite-products-and-sine.md#lem-11-1)<!--/ref-->）、無限積の収束・重複度・項別対数微分。

### 局所因数分解と零点の孤立性 | <!--ref:argument-products#lem-10-1|第{n}章 §{n}.1 補題 {n}.1-->[第10章 §10.1 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->
局所因数分解$f(z) = (z - a)^m h(z)$とコンパクト集合内の零点有限性。

### イェンセンの公式による零点個数上界 | <!--ref:stirling-jensen#thm-15-2|第{n}章 §{n}.3 定理 {n}.2-->[第15章 §15.3 定理 15.2](./ch15-stirling-formula-and-jensen.md#thm-15-2)<!--/ref-->
$f(0) \\ne 0$かつ$0 < r < R$のもとでの$n_f(r)\\log\\frac{R}{r} \\le \\log\\frac{M_f(R)}{|f(0)|}$。
:::

半径$r$の円周上での最大絶対値$M_f(r) := \\max_{|z| = r}|f(z)|$を$r \\to \\infty$で比べよう。次数$d$の多項式では$r^d$（すなわち$\\exp(d\\log r)$）の規模でゆっくり増大する一方、整関数$e^z$では$\\exp(r^1)$、$e^{z^2}$では$\\exp(r^2)$、二重指数関数$e^{e^z}$では$\\exp(e^r)$のように急激に大きくなる。このように最大絶対値$M_f(r)$の増大の速さを$\\exp(r^\\alpha)$の肩のべき指数$\\alpha$で測るのが**位数**（order）である。

<a id="def-16-1"></a>
> **定義 16.1（整関数の位数）**
> 整関数$f$に対し$M_f(r) := \\max_{|z| = r}|f(z)|$（$r \\ge 0$）とおく。ある$\\alpha \\ge 0$と$C > 0$が存在してすべての$r \\ge 1$で$M_f(r) \\le C\\exp(r^\\alpha)$を満たすとき、$f$は**有限位数**（finite order）を持つといい、
>
> $$
> \\begin{aligned}
> \\kappa(f) := \\inf\\bigl\\{\\alpha \\ge 0 :\\;
> &\\exists C > 0,\\ \\forall r \\ge 1, \\\\
> &M_f(r) \\le C\\exp(r^\\alpha)\\bigr\\}
> \\end{aligned}
> $$
>
> を$f$の**位数**（order）という（該当する$\\alpha$がなければ$+\\infty$）。
>
> $r \\ge 1$では$\\alpha < \\beta$なら$r^\\alpha \\le r^\\beta$ゆえ、許される$\\alpha$があれば、それより大きいすべての値も許される。下限の定義から、$f$が**位数$1$以下**（$\\kappa(f) \\le 1$）であるとは、任意の$\\varepsilon > 0$に対し定数$C_\\varepsilon > 0$が存在してすべての$r \\ge 1$で$M_f(r) \\le C_\\varepsilon \\exp(r^{1 + \\varepsilon})$が成り立つことと同値である。

この定義で$r \\ge 1$に限るのは、$r = 0$での$0^0$の曖昧さを避けるためであり、定数関数や多項式も有限位数$0$を持つ<!--mn:mn-16-3-->。なお次章（<!--ref:zeros#lem-17-1|第{n}章 補題 {n}.1-->[第17章 補題 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#lem-17-1)<!--/ref-->）で確かめる通り$\\xi(s)$の位数はちょうど$1$であり、実際の上界は$M_\\xi(r) \\le C_0\\exp(6r\\log r)$（$r \\ge 2$）という「指数の肩が$r\\log r$の定数倍で抑えられる」型になる。そこで本節・次節では**恒等的に零でない位数$1$以下の整関数**に的を絞って完全証明する。

::: margin mn-16-3 | 定数関数と具体例の位数 | 定数関数や多項式も有限位数$0$を持つ
定数関数$f \\equiv c$（$c = 0$を含む）は$\\alpha = 0,\\ C = |c| + 1$で成り立つため位数$0$、すべての多項式も位数$0$です。$e^{az}$（$a \\ne 0$）、$\\sin(\\pi z)$、$1/\\Gamma(z)$はいずれも位数$1$（上界だけでなく下からの評価も必要であり、$\\sin(\\pi z)$と$1/\\Gamma(z)$がちょうど位数$1$であることは<!--ref:hadamard-product#sec-16-3|§{n}.3-->[§16.3](#sec-16-3)<!--/ref-->で確かめます）、$e^{z^2}$や$\\sin(\\pi z^2)$は位数$2$、$e^{e^z}$は位数$+\\infty$です。なお$f \\equiv 0$は零点が孤立しないため、以下では恒等的に零でないと仮定します。
:::

さて、位数$1$以下の整関数$f$の非零零点$a_1, a_2, \\dots$を集めたとしよう。イェンセンの公式によって$n_f(r) = O_{f, \\varepsilon}(r^{1 + \\varepsilon})$（暗黙定数は$f, \\varepsilon$に依存する）が従うため、逆数べき和$\\sum_k |a_k|^{-\\tau}$はすべての$\\tau > 1$（とくに$\\tau = 2$）で必ず収束する。しかし$\\tau = 1$の和$\\sum_k |a_k|^{-1}$自体は発散しても構わない。実際、$1/\\Gamma(z)$では$a_k = -k$で$\\sum k^{-1} = \\infty$となり、次章の先取りとして述べると$\\xi(s)$でも非自明零点の逆数和$\\sum |\\rho|^{-1}$が発散する（<!--ex:zeros#exr-17-2|第{n}章 問題 {n}.2-->[第17章 問題 17.2](../exercises/ex17.md#exr-17-2)<!--/ex-->で示す）。

そこで登場するのが、**カール・ワイエルシュトラス**（Karl Weierstrass）の**一次標準因子**（primary factor of genus $1$）
$$
E_1(w) := (1 - w)e^w
$$
である<!--mn:mn-16-4-->。素朴な因子$1 - w$は$w \\to 0$で$1$からのずれが$-w$（$1$次の大きさ）残るが、$e^w = 1 + w + \\frac{w^2}{2} + \\dots$を掛けておくと
$$
E_1(w) = (1 - w)\\left(1 + w + \\frac{w^2}{2} + \\dots\\right) = 1 - \\frac{w^2}{2} - \\dots
$$
となって**$1$次の項$-w$と$+w$がきれいに打ち消し合う**。そのおかげで$|E_1(w) - 1| \\le |w|^2$（$|w| \\le 1$）が成り立ち、$\\sum |a_k|^{-1} = \\infty$であっても$\\sum |a_k|^{-2} < \\infty$から無限積$\\prod_k E_1(z/a_k)$が絶対かつ広義一様収束する！

::: margin mn-16-4 | 1次キャンセルが収束と下界の両方を生む | 一次標準因子
$E_1(w) = (1 - w)e^w$の働きは「絶対収束させる」だけではありません。次節の証明では$|E_1(z/a_k)|$を「下から」評価する場面で、$|w| \\le \\frac{1}{2}$のとき$\\log|E_1(w)| = \\operatorname{Re}(\\operatorname{Log}(1 - w) + w) \\ge -|w|^2$という評価が再び$\\sum |a_k|^{-2} < \\infty$に噛み合います。$E_1(w)$が上界・下界の双方で$1$次項を消すからこそ、遠くの零点からの積が一斉に制御できるのです。
:::

さらに$E_1$以外にも、より高次のべきを消す$E_2(w) = (1 - w)e^{w + w^2/2}$も同様に構成できる（<!--ex:hadamard-product#exr-16-3|問題 {n}.3-->[問題 16.3](../exercises/ex16.md#exr-16-3)<!--/ex-->）。

<a id="lem-16-2"></a>
> **補題 16.2（零点計数・収束指数と標準積）**
> $f$を恒等的に零でない位数$1$以下の整関数とする。$p := \\operatorname{ord}_0(f) \\in \\mathbb{Z}_{\\ge 0}$とおき、原点以外の零点を重複度だけ並べて絶対値の非減少順に$a_1, a_2, \\dots$と書く（空または有限個でもよい）。重複度込みの零点個数を$n_f(r) := p + \\#\\{k : |a_k| \\le r\\}$とする。このとき：
>
> 1. 任意の$\\varepsilon > 0$に対し定数$K_\\varepsilon > 0$（$f, \\varepsilon$のみに依存）が存在し、すべての$r \\ge 1$で$n_f(r) \\le K_\\varepsilon r^{1 + \\varepsilon}$。
> 2. すべての$\\tau > 1$（とくに$\\tau = 2$）に対して$\\sum_k |a_k|^{-\\tau} < \\infty$。
> 3. $E_1(w) := (1 - w)e^w$は$|w| \\le 1$で$|E_1(w) - 1| \\le |w|^2$、$|w| \\le \\frac{1}{2}$で$\\log|E_1(w)| \\ge -|w|^2$を満たす。したがって**標準積**（canonical product）
>
>    $$
>    P(z) := \\prod_k E_1\\left(\\frac{z}{a_k}\\right)
>    = \\prod_k \\left(1 - \\frac{z}{a_k}\\right)e^{z/a_k}
>    $$
>
>    （空なら$P \\equiv 1$）は$\\mathbb{C}$上で広義一様収束する整関数で、零点と重複度は$a_1, a_2, \\dots$に一致する（とくに$P(0) = 1,\\ P'(0) = 0$）。

**証明.** **(1)** $h(z) := z^{-p} f(z)$（$h(0) = \\frac{f^{(p)}(0)}{p!} \\ne 0$）は整関数で$n_f(r) = p + n_h(r)$。任意の$\\varepsilon > 0$と$r \\ge 1$で$M_h(r) = r^{-p} M_f(r) \\le C_\\varepsilon \\exp(r^{1 + \\varepsilon})$ゆえ、イェンセンの公式の個数上界（<!--ref:stirling-jensen#thm-15-2|第{n}章 定理 {n}.2-->[第15章 定理 15.2](./ch15-stirling-formula-and-jensen.md#thm-15-2)<!--/ref--> (3)）を$h$と半径$r,\\ 2r$へ適用すると
$$
\\begin{aligned}
n_h(r)
&\\le \\frac{1}{\\log 2}\\log\\frac{M_h(2r)}{|h(0)|} \\\\
&\\le \\frac{1}{\\log 2}\\left(\\log\\frac{C_\\varepsilon}{|h(0)|} + (2r)^{1 + \\varepsilon}\\right).
\\end{aligned}
$$
$K_\\varepsilon := p + \\frac{1}{\\log 2}\\max\\bigl(0, \\log\\frac{C_\\varepsilon}{|h(0)|}\\bigr) + \\frac{2^{1 + \\varepsilon}}{\\log 2}$とおけば$n_f(r) \\le K_\\varepsilon r^{1 + \\varepsilon}$。

**(2)** 無限個の場合に$|a_k| \\ge 1$の和の収束を示せばよい。$\\tau > 1$に$\\varepsilon := \\frac{\\tau - 1}{2} > 0$をとり、二進分割$2^j \\le |a_k| < 2^{j + 1}$（$j \\in \\mathbb{Z}_{\\ge 0}$）と(1)から
$$
\\begin{aligned}
\\sum_{|a_k| \\ge 1} \\frac{1}{|a_k|^\\tau}
&\\le \\sum_{j=0}^\\infty \\frac{n_f(2^{j + 1})}{2^{j\\tau}} \\\\
&\\le K_\\varepsilon 2^{1 + \\varepsilon}\\sum_{j=0}^\\infty 2^{-j(\\tau - 1 - \\varepsilon)}
< \\infty
\\end{aligned}
$$
（$\\tau - 1 - \\varepsilon = \\frac{\\tau - 1}{2} > 0$）。

**(3)** $|w| \\le 1$で
$$
\\begin{aligned}
E_1(w) - 1
&= (1 - w)\\sum_{m=0}^\\infty \\frac{w^m}{m!} - 1 \\\\
&= -\\sum_{m=2}^\\infty \\frac{m - 1}{m!}w^m
\\end{aligned}
$$
と望遠鏡和$\\sum_{m=2}^\\infty \\frac{m - 1}{m!} = \\sum_{m=2}^\\infty \\bigl(\\frac{1}{(m - 1)!} - \\frac{1}{m!}\\bigr) = 1$より$|E_1(w) - 1| \\le |w|^2$。また$|w| \\le \\frac{1}{2}$で$1 - w \\in U_0$ゆえ$E_1(w) = \\exp(\\operatorname{Log}(1 - w) + w)$であり、主値対数の線形近似評価（$w \\mapsto -w$）から
$$
\\begin{aligned}
\\log|E_1(w)|
&= \\operatorname{Re}\\bigl(\\operatorname{Log}(1 - w) + w\\bigr) \\\\
&\\ge -|\\operatorname{Log}(1 - w) + w| \\\\
&\\ge -|w|^2.
\\end{aligned}
$$
零点が空または有限個なら主張は自明である（$E_1(0) = 1,\\ E_1'(0) = 0$ゆえ$P(0) = 1,\\ P'(0) = 0$）。無限個なら零点の孤立性より$|a_k| \\to \\infty$。任意の非空コンパクト集合$K \\subset \\mathbb{C}$で$M := \\max_{z \\in K}|z|$とおくと、十分大きい$k$で$|a_k| \\ge M$かつ$|E_1(z/a_k) - 1| \\le \\frac{M^2}{|a_k|^2}$が$K$上一様に成り立つ。(2)の$\\tau = 2$より$\\sum_k \\sup_{z \\in K}|E_1(z/a_k) - 1| < \\infty$ゆえ、正則関数の無限積の定理から$P$は$\\mathbb{C}$上で広義一様収束する整関数で零点と重複度は$a_1, a_2, \\dots$に一致し、項別対数微分により$\\frac{P'(0)}{P(0)} = \\sum_k \\bigl(\\frac{1}{-a_k} + \\frac{1}{a_k}\\bigr) = 0$ゆえ$P'(0) = 0$。$\\blacksquare$

<a id="fig-16-01"></a>
::: figure fig-16-01 対話型図解 16.1：一次標準因子$E_1(w)$とアダマール標準積の収束・下界挙動
1. 単純因子$E_0(w) = 1 - w$と一次標準因子$E_1(w) = (1 - w)e^w$で$1$からのずれ$|E_j(w) - 1|$（$|w| \\le 1$では$|E_1(w) - 1| \\le |w|^2$）や因子ごとの偏差の累積和$\\sum |E_j(z/a_k) - 1|$を比べ、$1/\\Gamma$型・正弦型・位数$2$モデルでの因子別絶対収束と組単位の有限積の違いを確かめよう。
2. 評価区間$[R, 2R]$内で全零点半径の最大隙間の中点$r$を選び、負の実軸上の対数的な谷を避けた点$z = -r$で$\\log|P_N(-r)|$が下から抑えられる様子（定理 16.1 では位数$1$以下かつ十分大きい$R$で距離$\\ge R^{-2}$を保証）を観察しよう。
:::

---

<a id="sec-16-3"></a>
## §16.3 位数1以下のアダマール分解定理と対数微分

::: prereq
### 星形領域の原始関数と全平面テイラー展開 | <!--ref:cauchy-integral#thm-7-5|第{n}章 §{n}.4 定理 {n}.5-->[第7章 §7.4 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref-->
$\\mathbb{C}$上の原始関数（<!--ref:cauchy-integral#thm-7-2|定理 {n}.2-->[定理 7.2](./ch07-cauchy-integral-and-analyticity.md#thm-7-2)<!--/ref-->）と整関数の全平面テイラー展開。

### 除去可能特異点定理 | <!--ref:residues#thm-9-2|第{n}章 §{n}.2 定理 {n}.2-->[第9章 §9.2 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->
零点が相殺した商の正則な補完。

### ボレル＝カラテオドリの補題 | <!--ref:hadamard-product#prop-16-1|§{n}.1 命題 {n}.1-->[§16.1 命題 16.1](#prop-16-1)<!--/ref-->
実部の上界$A_g(r)$からの原点高階導関数評価$|g^{(k)}(0)| \\le \\frac{2^{k+1} k!}{r^k}(A_g(r) - \\operatorname{Re} g(0))$。

### 零点計数と標準積 | <!--ref:hadamard-product#lem-16-2|§{n}.2 補題 {n}.2-->[§16.2 補題 16.2](#lem-16-2)<!--/ref-->
零点個数上界$n_f(r) \\le K_\\varepsilon r^{1+\\varepsilon}$と標準積$P(z)$の整関数性・下界$\\log|E_1(w)| \\ge -|w|^2$。
:::

いよいよアダマールの定理を組み立てよう。ここまでの部品を並べて証明の全体像を先に俯瞰しておく。

<!--ref:hadamard-product#lem-16-2|補題 {n}.2-->[補題 16.2](#lem-16-2)<!--/ref-->の標準積$P(z)$を作ると、$f(z)$と$z^p P(z)$はすべての点$a \\in \\mathbb{C}$で同じ重複度の零点を持つ。したがって商$Q(z) := \\frac{f(z)}{z^p P(z)}$は$\\mathbb{C}$上正則で**どこにも零点を持たない**整関数となり、星形領域$\\mathbb{C}$上で$Q'/Q$を積分して$Q(z) = e^{g(z)}$と書ける。

残る問いは「整関数$g(z)$が本当に$A + Bz$（定数も含む高々$1$次式）か」の一点である。もし$\\operatorname{Re} g(z)$が$|z| = r$上で$O(r^{3/2})$のように**$r^2$より遅く増大する**なら、ボレル＝カラテオドリの補題から$k \\ge 2$で
$$
|g^{(k)}(0)| \\le \\frac{2^{k+1} k!}{r^k}\\bigl(C r^{3/2} - \\operatorname{Re} g(0)\\bigr) \\xrightarrow{r \\to \\infty} 0
$$
となり、$2$階以上のテイラー係数がすべて$0$で$g(z) = A + Bz$（定数も含む高々$1$次式）が確定する！

ところがここに最後の技術的な山がある。$\\operatorname{Re} g(z) = \\log|f(z)| - p\\log|z| - \\log|P(z)|$を上から抑えるために分子を$\\log|f(z)| \\le \\log M_f(r)$と別々に評価しようとすると、引く側である$\\log|P(z)|$を下から抑えなければならない<!--mn:mn-16-5-->。もちろん$f(z)$と$z^p P(z)$の零点は同じ重複度で相殺するため、商$Q(z) = e^{g(z)}$自体は零点の近くでも正則かつ非零であり、$\\operatorname{Re} g(z)$が零点の近くで跳ね上がるわけではない。しかし円周$|z| = r$がどこかの零点$a_k$のすぐ近く（あるいは真上）を通ると、$|1 - z/a_k| \\approx 0$のせいで$-\\log|P(z)|$が非常に大きくなり、分子の$\\log|f(z)|$との相殺を無視して分子・分母を別々に粗く評価する手が役立たなくなる。そこで十分大きい$R$に対し、半径区間$[R, 2R]$の中に落ちる零点の半径$|a_k|$が高々$n_f(2R) = O(R^{5/4})$個しかないこと（イェンセンの公式の帰結！）に着目し、**鳩の巣原理**によってすべての零点から$R^{-2}$以上離れた「隙間の中点半径$r \\in [R, 2R]$」を選ぶ<!--mn:mn-16-6-->。この安全な円周$|z| = r$上で標準積$P$を近い零点$P_1$（$|a_k| \\le 4R$）と遠い零点$P_2$（$|a_k| > 4R$）へ割れば、$P_2$は$E_1$の下界から、$P_1$は距離$\\ge R^{-2}$から$\\log|P(z)| \\ge -C_3 R^{3/2}$に収まり、みごと証明が完結する！

::: margin mn-16-5 | 分子と分母を別々に評価するために下界が要る | 引く側である$\\log|P(z)|$を下から抑えなければならない
商$Q(z) = f(z)/(z^p P(z)) = e^{g(z)}$では分子と分母の零点が同じ重複度で相殺するため、$Q$や$g$自体は零点の近くでも正則であり、$\\operatorname{Re} g(z)$が跳ね上がるわけではありません。しかし証明では$\\log|f(z)| \\le \\log M_f(r)$と$-\\log|P(z)|$を別々に上から評価するため、$|P(z)|$が$0$に近づく円周上では$-\\log|P(z)|$が大きくなりすぎてその粗い評価が役立たなくなります。十分大きい$R$に対して零点を避ける半径$r \\in [R, 2R]$を選ぶのは、$\\log|P(z)| \\ge -C_3 R^{3/2}$の下界を確保するための工夫です。
:::

::: margin mn-16-6 | 鳩の巣原理による零点回避 | すべての零点から$R^{-2}$以上離れた「隙間の中点半径$r \\in [R, 2R]$」
十分大きい$R$をとると、区間$[R, 2R]$（長さ$R$）に落ちる零点半径$|a_k|$は高々$n_f(2R) \\le n_f(4R) \\le 4^{5/4} K R^{5/4}$個なので、端点$R, 2R$とともに並べた隣接区間のうち少なくとも$1$つは幅が$\\ge \\frac{R}{4^{5/4} K R^{5/4} + 1}$になります。その中点$r$をとれば、十分大きい$R$で$\\frac{R}{2(4^{5/4} K R^{5/4} + 1)} \\ge R^{-2}$が成り立つため、区間外の零点も含めすべての零点$a_k$に対して$|z - a_k| \\ge |r - |a_k|| \\ge R^{-2}$が円周$|z| = r$上で保証されます。
:::

<a id="thm-16-1"></a>
> **定理 16.1（アダマール分解定理）**
> $f$を恒等的に零でない位数$1$以下の整関数とする。$p := \\operatorname{ord}_0(f) \\in \\mathbb{Z}_{\\ge 0}$とおき、原点以外の零点を重複度だけ並べて絶対値の非減少順に$a_1, a_2, \\dots$とする（空または有限個でもよい）。このとき定数$A, B \\in \\mathbb{C}$が存在してすべての$z \\in \\mathbb{C}$で
>
> $$
> f(z) = z^p e^{A + Bz}
> \\prod_k \\left(1 - \\frac{z}{a_k}\\right)e^{z/a_k}
> $$
>
> が成り立つ（積は$\\mathbb{C}$上で広義一様収束し、空積は$1$）。
>
> さらに$h(z) := z^{-p} f(z)$（$h(0) = \\frac{f^{(p)}(0)}{p!} \\ne 0$）とおけば、$e^A = h(0)$と$B = \\frac{h'(0)}{h(0)}$が一意に定まる（$A$自体は$2\\pi i\\mathbb{Z}$の差を除き一意）。また零点集合$Z_f$を除く$\\mathbb{C} \\setminus Z_f$上で、括弧ごとの級数として対数微分
>
> $$
> \\frac{f'(z)}{f(z)}
> = \\frac{p}{z} + B + \\sum_k \\left(\\frac{1}{z - a_k} + \\frac{1}{a_k}\\right)
> $$
>
> が広義一様かつ各コンパクト集合上で絶対収束する（$p = 0$のとき$\\frac{p}{z}$は$z = 0$を含め恒等的に$0$とみなし、$z = 0 \\notin Z_f$でも成立する）。

**証明.** **ステップ1（$f(z) = z^p e^{g(z)} P(z)$の表示）.** <!--ref:hadamard-product#lem-16-2|補題 {n}.2-->[補題 16.2](#lem-16-2)<!--/ref--> (3)の標準積$P$をとるとすべての$a \\in \\mathbb{C}$で$\\operatorname{ord}_a(f) = \\operatorname{ord}_a(z^p P)$ゆえ、局所因数分解と除去可能特異点定理より商$Q(z) := \\frac{f(z)}{z^p P(z)}$は$\\mathbb{C}$上正則かつ非零に補完される。$e^{w_0} = Q(0)$なる$w_0$を選び星形領域$\\mathbb{C}$上の原始関数$g(z) := w_0 + \\int_{[0, z]}\\frac{Q'(w)}{Q(w)}\\,dw$を定めれば、$(Q e^{-g})' = 0$と$Q(0)e^{-g(0)} = 1$より$f(z) = z^p e^{g(z)} P(z)$。

**ステップ2（良い半径$r \\in [R, 2R]$の選択）.** $\\varepsilon := \\frac{1}{4}$を固定すると、位数$1$以下の条件と零点個数の評価より定数$C_0, K > 0$が存在し、すべての$r \\ge 1$で
$$
\\begin{aligned}
M_f(r) &\\le C_0 \\exp\\bigl(r^{5/4}\\bigr), \\\\
n_f(r) &\\le K r^{5/4}.
\\end{aligned}
$$
$R \\ge 2$を$2(4^{5/4} K R^{5/4} + 1) \\le R^3$を満たすほど大きくとる（例：$R \\ge \\max\\{2,\\ (2 \\cdot 4^{5/4} K + 2)^{4/7}\\}$）。$[R, 2R]$の端点と$[R, 2R]$内のすべての$|a_k|$を昇順に$R = x_0 \\le x_1 \\le \\cdots \\le x_M = 2R$と並べると、$M \\le n_f(2R) + 1 \\le n_f(4R) + 1$かつ$\\sum_{j=1}^M (x_j - x_{j - 1}) = R$である。鳩の巣原理よりある$j$で
$$
x_j - x_{j - 1}
\\ge \\frac{R}{n_f(4R) + 1}
\\ge \\frac{R}{4^{5/4} K R^{5/4} + 1}.
$$
その中点$r := \\frac{x_{j - 1} + x_j}{2} \\in [R, 2R]$をとれば、すべての零点$a_k$（$|a_k| < R$や$|a_k| > 2R$も含む）に対し
$$
\\begin{aligned}
\\bigl|r - |a_k|\\bigr|
&\\ge \\frac{x_j - x_{j - 1}}{2} \\\\
&\\ge \\frac{R}{2(4^{5/4} K R^{5/4} + 1)} \\\\
&\\ge \\frac{1}{R^2}.
\\end{aligned}
$$
こうしてすべての零点$a_k$から円周$|z| = r$が$R^{-2}$以上離れる半径$r \\in [R, 2R]$を得た。

**ステップ3（$\\log|P(z)|$の下界）.** $|z| = r \\in [R, 2R]$を固定し、$P(z) = P_1(z)P_2(z)$を近い零点（$0 < |a_k| \\le 4R$）の有限積$P_1$と遠い零点（$|a_k| > 4R$）の積$P_2$に分ける（空積は$1$）。

まず**遠い因子$P_2$**について、任意の有限部分積$P_{2, N}(z) := \\prod_{k \\le N,\\, |a_k| > 4R} E_1(z/a_k)$では$|z/a_k| < \\frac{1}{2}$ゆえ一次標準因子の下界より
$$
\\begin{aligned}
\\log|P_{2, N}(z)|
&= \\sum_{\\substack{k \\le N \\\\ |a_k| > 4R}} \\log\\left|E_1\\left(\\frac{z}{a_k}\\right)\\right| \\\\
&\\ge -\\sum_{|a_k| > 4R} \\frac{|z|^2}{|a_k|^2}.
\\end{aligned}
$$
$P_{2, N}(z) \\to P_2(z) \\ne 0$と対数の連続性より極限へ移行し、二進分割$2^{j + 2} R < |a_k| \\le 2^{j + 3} R$（$j \\in \\mathbb{Z}_{\\ge 0}$）で束ねると、
$$
\\begin{aligned}
\\log|P_2(z)|
&\\ge -4R^2 \\sum_{j=0}^\\infty \\frac{n_f(2^{j + 3} R)}{(2^{j + 2} R)^2} \\\\
&\\ge -2^{7/4} K R^{5/4}\\sum_{j=0}^\\infty 2^{-3j/4} \\\\
&= -C_2 R^{5/4}
\\end{aligned}
$$
（$C_2 := \\frac{2^{7/4} K}{1 - 2^{-3/4}}$）。

次に**近い因子$P_1$**について、ステップ2より$|z - a_k| \\ge R^{-2}$かつ$|a_k| \\le 4R$ゆえ
$$
\\begin{aligned}
\\log\\left|E_1\\left(\\frac{z}{a_k}\\right)\\right|
&= \\log\\frac{|z - a_k|}{|a_k|} + \\operatorname{Re}\\left(\\frac{z}{a_k}\\right) \\\\
&\\ge -\\log(4R^3) - \\frac{2R}{|a_k|}.
\\end{aligned}
$$
総和をとれば
$$
\\begin{aligned}
\\log|P_1(z)|
&\\ge -n_f(4R)\\log(4R^3) \\\\
&\\quad - 2R\\sum_{0 < |a_k| \\le 4R} \\frac{1}{|a_k|}.
\\end{aligned}
$$
第$1$項は$R \\ge 2$で$4R^3 \\le R^5$かつ$\\log R = 4\\log(R^{1/4}) \\le 4 R^{1/4}$より$\\log(4R^3) \\le 20 R^{1/4}$ゆえ$n_f(4R)\\log(4R^3) \\le 20 \\cdot 4^{5/4} K R^{3/2}$。第$2$項は有限和$S_0 := \\sum_{0 < |a_k| < 1} |a_k|^{-1}$と$1 \\le |a_k| \\le 4R$に分ける。$2^{J - 1} \\le 4R < 2^J$なる$J \\in \\mathbb{N}$（よって$2^J \\le 8R$）をとり二進分割$2^j \\le |a_k| < 2^{j + 1}$（$0 \\le j \\le J - 1$）を用いると、
$$
\\begin{aligned}
\\sum_{1 \\le |a_k| \\le 4R} \\frac{1}{|a_k|}
&\\le \\sum_{j=0}^{J - 1} \\frac{n_f(2^{j + 1})}{2^j} \\\\
&\\le 2^{5/4} K \\sum_{j=0}^{J - 1} 2^{j/4} \\\\
&\\le \\frac{2^{5/4} K}{2^{1/4} - 1}(8R)^{1/4}
=: C_1 R^{1/4}.
\\end{aligned}
$$
ゆえに$2R\\sum_{0 < |a_k| \\le 4R}|a_k|^{-1} \\le 2S_0 R + 2C_1 R^{5/4}$。$R \\ge 2$で$R \\le R^{5/4} \\le R^{3/2}$ゆえ、$P_1, P_2$を合わせて$f$のみに依存する定数$C_3 > 0$に対し$|z| = r$上で$\\log|P(z)| \\ge -C_3 R^{3/2}$を得る。

**ステップ4（$g(z) = A + Bz$の確定）.** 円周$|z| = r$上で$|f(z)| > 0,\\ |P(z)| > 0$かつ$r \\ge 2$より$p\\log r \\ge 0$ゆえ、$C_4 := \\max(0, \\log C_0) + 2^{5/4} + C_3$とおけば
$$
\\begin{aligned}
\\operatorname{Re} g(z)
&= \\log|f(z)| - p\\log r - \\log|P(z)| \\\\
&\\le \\log C_0 + (2R)^{5/4} + C_3 R^{3/2} \\\\
&\\le C_4 R^{3/2}
\\le C_4 r^{3/2}.
\\end{aligned}
$$
すなわち$A_g(r) \\le C_4 r^{3/2}$。ボレル＝カラテオドリの補題の原点高階導関数評価を$g$と半径$r$へ適用すると、任意の整数$k \\ge 2$で
$$
|g^{(k)}(0)|
\\le \\frac{2^{k + 1} k!}{r^k}\\bigl(C_4 r^{3/2} - \\operatorname{Re} g(0)\\bigr).
$$
$R \\to \\infty$（$r \\ge R \\to \\infty$）で右辺は$0$へ収束するため$g^{(k)}(0) = 0$（$k \\ge 2$）。整関数の全平面テイラー展開から$A := g(0),\\ B := g'(0)$として$g(z) = A + Bz$が確定する。

**ステップ5（一意性と対数微分）.** $h(z) = e^{A + Bz} P(z)$で$P(0) = 1,\\ P'(0) = 0$ゆえ、$z = 0$での値と対数微分から$e^A = h(0)$と$B = \\frac{h'(0)}{h(0)}$が一意に定まる（$A$自体は$2\\pi i$の整数倍だけ任意）。$\\mathbb{C} \\setminus Z_f$上で$f(z) = z^p e^{A + Bz} P(z)$を対数微分し、正則関数の無限積の定理による項別対数微分を$P$へ適用すれば、$\\frac{E_1'(z/a_k)}{a_k E_1(z/a_k)} = \\frac{1}{z - a_k} + \\frac{1}{a_k}$より括弧ごとの級数として主張の展開を得る（$p = 0$では$f = h$ゆえ$\\frac{p}{z}$は$z = 0$を含め恒等的に$0$とみなし$z = 0$でも成り立つ）。$\\blacksquare$

前に苦労して個別に求めた$2$つの無限積を<!--ref:hadamard-product#thm-16-1|定理 {n}.1-->[定理 16.1](#thm-16-1)<!--/ref-->の目で眺めると、それらが同じ$1$本の原理から瞬時に再現されることが見える：
- **$f(z) = \\sin(\\pi z)$**
  指数表示$\\sin(\\pi z) = \\frac{e^{i\\pi z} - e^{-i\\pi z}}{2i}$より$|z| = r$で$|\\sin(\\pi z)| \\le e^{\\pi r}$、一方$z = ir$（$r \\ge 1$）で$|\\sin(i\\pi r)| = \\frac{e^{\\pi r} - e^{-\\pi r}}{2} \\ge \\frac{1}{4}e^{\\pi r}$。$\\alpha > 1$なら十分大きい$r$で$\\pi r \\le r^\\alpha$（残る有界区間は定数に吸収）、$\\alpha < 1$なら$\\pi r - r^\\alpha \\to +\\infty$ゆえ$\\kappa(\\sin(\\pi z)) = 1$。$p = 1$、$h(z) = \\frac{\\sin(\\pi z)}{z}$は偶関数ゆえ$e^A = \\pi,\\ B = 0$。零点$\\pm n$を組にすると指数因子が打ち消し合って$e^{z/n}e^{-z/n} = 1$となり、<!--ref:infinite-products#thm-11-2|第{n}章 定理 {n}.2-->[第11章 定理 11.2](./ch11-infinite-products-and-sine.md#thm-11-2)<!--/ref-->の積表示が再現される。
- **$f(z) = 1/\\Gamma(z)$**
  まず位数$\\le 1$を確かめる。$W(z) := 1/\\Gamma(z)$のワイエルシュトラス無限積（<!--ref:gamma-function#thm-12-2|第{n}章 定理 {n}.2-->[第12章 定理 12.2](./ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref-->）を$|z| = r \\ge 2$で分割する。$n \\le 2r$では$\\bigl|(1 + \\frac{z}{n})e^{-z/n}\\bigr| \\le (1 + \\frac{r}{n})e^{r/n} \\le e^{2r/n}$ゆえ積は$\\exp\\bigl(2r(1 + \\log(2r))\\bigr)$以下、$n > 2r$では$|z/n| < \\frac{1}{2}$ゆえ主値対数の線形近似評価より$\\log\\bigl|(1 + \\frac{z}{n})e^{-z/n}\\bigr| \\le \\frac{r^2}{n^2}$であり、総和は
  $$
  \\begin{aligned}
  r^2\\sum_{n > 2r}\\frac{1}{n^2}
  &\\le r^2\\sum_{n = \\lfloor 2r\\rfloor + 1}^\\infty\\left(\\frac{1}{n - 1} - \\frac{1}{n}\\right) \\\\
  &= \\frac{r^2}{\\lfloor 2r\\rfloor}
  \\le r
  \\end{aligned}
  $$
  に収まる（$r \\ge 2$で$\\lfloor 2r\\rfloor \\ge 2r - 1 \\ge r$）。$|z e^{\\gamma_{\\mathrm{E}} z}| \\le r e^{\\gamma_{\\mathrm{E}} r}$と合わせて$M_W(r) \\le \\exp(C r\\log r)$（$r \\ge 2$）を得る。任意の$\\varepsilon > 0$に対し$\\log r \\le \\frac{2}{\\varepsilon}r^{\\varepsilon/2}$なので、十分大きい$r$で$C r\\log r \\le r^{1 + \\varepsilon}$。残る有界区間は連続性により定数に吸収でき、$\\kappa(W) \\le 1$。さらに下界から$\\kappa(W) = 1$も従う。実際、$h(z) := W(z)/z = 1/\\Gamma(z + 1)$は$h(0) = 1$かつ$-n$（$n \\in \\mathbb{N}$）を零点に持つため、仮に$\\kappa(W) < 1$ならある$\\alpha \\in [0, 1)$と$C > 0$で全$r \\ge 1$に対し$M_W(r) \\le C\\exp(r^\\alpha)$が成り立ち、$M_h(2r) = (2r)^{-1}M_W(2r) \\le C\\exp((2r)^\\alpha)$へイェンセンの不等式（<!--ref:stirling-jensen#thm-15-2|第{n}章 定理 {n}.2-->[第15章 定理 15.2](./ch15-stirling-formula-and-jensen.md#thm-15-2)<!--/ref--> (3)）を適用すれば$\\lfloor r \\rfloor\\log 2 \\le \\log M_h(2r) \\le \\log C + (2r)^\\alpha$、すなわち$\\lfloor r \\rfloor = O_{C, \\alpha}(1 + r^\\alpha)$となって$\\alpha < 1$に矛盾する。ここで$p = 1$、$a_n = -n$、$h(0) = 1,\\ h'(0) = -\\Gamma'(1) = \\gamma_{\\mathrm{E}}$ゆえ$e^A = 1,\\ B = \\gamma_{\\mathrm{E}}$となり、<!--ch:gamma-function-->[第12章](./ch12-gamma-function-and-reflection.md)<!--/ch-->の積表示と一致する。

なお**位数$1$以下の仮定を外すと定理の結論は保てない**。位数$2$の$e^{z^2}$は零点を持たないのに$e^{A + Bz}$の形に書けない。また位数$2$の$\\sin(\\pi z^2)$は非零零点が$\\pm\\sqrt{n}, \\pm i\\sqrt{n}$（$n \\in \\mathbb{N}$）で$\\sum |a_k|^{-2} = 4\\sum_{n=1}^\\infty \\frac{1}{n}$が発散する。このとき$w \\to 0$で$E_1(w) - 1 = -\\frac{w^2}{2} + O(|w|^3)$なので、固定した$z \\ne 0$に対し$w = z/a_k$で$\\sum_k |E_1(z/a_k) - 1| = \\infty$となり、$1$次標準積は**絶対収束しない**（一方、各$n$の$4$個の$E_1$を組にすると$\\prod_{\\varepsilon \\in \\{\\pm 1, \\pm i\\}} E_1\\bigl(\\frac{z}{\\varepsilon\\sqrt{n}}\\bigr) = 1 - \\frac{z^4}{n^2}$となり、この順に群にすれば収束する）。すなわち位数$2$では逆数$2$乗和の収束（標準積の絶対収束）や指数多項式が$1$次以下となる保証が失われる（<!--ex:hadamard-product#exr-16-4|問題 {n}.4-->[問題 16.4](../exercises/ex16.md#exr-16-4)<!--/ex-->）。

逆に言えば、定理の証明で「位数$\\le 1$」という増大度の仮定が効いたのはちょうど次の$2$か所である。第$1$に、イェンセンの不等式から零点個数を$n_f(r) \\le K r^{5/4}$と抑え、標準積$P(z)$の絶対収束と安全な円周上の下界を得た点。第$2$に、商$e^{g(z)}$の実部増大$\\operatorname{Re} g(z) \\le C_4 r^{3/2}$へボレル＝カラテオドリの補題を適用し、$r \\to \\infty$で$k \\ge 2$の高階導関数$g^{(k)}(0) = 0$を導いて指数因子を$e^{A + Bz}$に閉じ込めた点である。さらにこの因子分解の対数微分$f'/f$をとると定数$A$は消えて、原点の$p$重零点から出る$\\frac{p}{z}$、$1$次係数$B$、および非零零点の和$\\sum_k \\bigl(\\frac{1}{z - a_k} + \\frac{1}{a_k}\\bigr)$だけが残る――次章ではいよいよこの分解定理を$\\xi(0) = \\frac{1}{2} \\ne 0$（したがって$p = 0$で原点項のない）$\\xi(s)$に適用し、非自明零点たちの無限積と個数公式へ進む。

::: tip ここを覚えておこう（後の章への伏線）：$\\xi(s)$のアダマール積と明示公式への橋渡し
<!--ref:hadamard-product#thm-16-1|定理 {n}.1-->[定理 16.1](#thm-16-1)<!--/ref-->は、1859年のリーマン原論文（[\`[Rie1859]\`](../references/bibliography.md#bib-rie1859)）で対称な零点を組にした積表示が詳しい証明なしに用いられた箇所へ現代的な裏付けを与えます。次章（<!--ch:zeros-->[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->）では、オイラー積分による初等的な上下評価と関数等式を用いて$\\xi(s)$の位数が$1$であることを示し（<!--ref:zeros#lem-17-1|補題 {n}.1-->[補題 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#lem-17-1)<!--/ref-->；前章のスターリング公式は増大度の直観と零点個数公式$N(T)$の主部導出に用います）、$\\xi(s) = e^{A + Bs}\\prod_\\rho\\bigl(1 - \\frac{s}{\\rho}\\bigr)e^{s/\\rho}$と$\\frac{\\zeta'(s)}{\\zeta(s)}$の部分分数展開を導きます。この展開へ負号をつけた$-\\frac{\\zeta'(s)}{\\zeta(s)}$が、第IV部の平滑化明示公式（<!--ch:weil-explicit-formula-->[第25章](./ch25-weil-smoothed-explicit-formula.md)<!--/ch-->）や第V部の古典的明示公式・素数定理（<!--ch:explicit-formula..pnt-->[第27章](./ch27-explicit-formula-and-spectrum.md)〜[第30章](./ch30-pnt-and-classical-wall.md)<!--/ch-->）の出発点になります。
:::

---

<a id="sec-16-4"></a>
## §16.4 演習問題

---

<a id="col-16-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――1893年アダマールの整関数論文と「多項式の因数分解」の無限化
#### 1. 1859年リーマン論文と、アダマールの1892年・1893年の仕事

1859年のリーマン原論文（[\`[Rie1859]\`](../references/bibliography.md#bib-rie1859)）には、完備化関数$\\xi$について対称な零点を組にした無限積表示が詳しい証明を省いて書かれていた（本章の一般定理や個別の一次標準因子$E_1$による表示そのものではなく、$\\xi$の対称性を活かした形である）。整関数には零点だけでなく$e^{g(s)}$という指数因子が潜むため、リーマンの主張へ厳密な基礎が与えられるまで34年を要した。

これを解決したアダマールの論文は、混同されやすい$2$編を区別しておくべきである。博士学位を取得した**1892年の学位論文**『テイラー展開によって与えられる関数の研究試論』（[\`[Had1892]\`](../references/bibliography.md#bib-had1892)）はべき級数の係数と特異点・収束性の研究であり、有限位数の整関数の積分解を確立してリーマンの$\\xi(s)$へ厳密な基礎を与えたのは翌年の**1893年の論文**『整関数の性質、とくにリーマンが考察したある関数についての研究』（[\`[Had1893]\`](../references/bibliography.md#bib-had1893)）である。

#### 2. 1893年原論文と現代的再構成

1893年論文でアダマールはテイラー係数の減衰度と整関数の増大度・種数を直接結ぶ解析を展開した。一方、本章および前章で辿った道筋（イェンセンの公式で$n_f(r)$を抑え、標準積を下から評価し、ボレル＝カラテオドリの補題で指数多項式の次数を確定させる証明）は後に整えられた**現代的な再構成**である（[\`[Tit86]\`](../references/bibliography.md#bib-tit86)、[\`[SS03-CA]\`](../references/bibliography.md#bib-ss03-ca)、[\`[Dav00]\`](../references/bibliography.md#bib-dav00)等）。

1893年の厳密化は、$3$年後の1896年にアダマール自身と**シャルル＝ジャン・ド・ラ・ヴァレ・プーサン**（Charles-Jean de La Vallée Poussin）が独立に**素数定理**を証明する際の土台となった（[\`[Had1896]\`](../references/bibliography.md#bib-had1896)、[\`[dlVP1896]\`](../references/bibliography.md#bib-dlvp1896)）。
:::
`,An=`# 第<!--chnum:hadamard-product-->16<!--/chnum-->章 演習問題

以下の各問題は、<!--ref:preface#sec-1-1|{label}-->[第1章](../chapters/ch01-preface.md#sec-1-1)<!--/ref-->〜<!--ref:hadamard-product#sec-16-1|{label}（§{n}.1〜§{n}.3）-->[第16章（§16.1〜§16.3）](../chapters/ch16-borel-caratheodory-and-hadamard-product.md#sec-16-1)<!--/ref-->の定義・補題・命題・定理および大学初年次の微分積分学・線形代数・集合と位相のみで解くことができる。

---

<a id="exr-16-1"></a>
### 問題 16.1（証明｜★★☆）
ボレル＝カラテオドリの補題（<!--ref:hadamard-product#prop-16-1|命題 {n}.1-->[命題 16.1](../chapters/ch16-borel-caratheodory-and-hadamard-product.md#prop-16-1)<!--/ref-->）を用いて、リウヴィルの定理（<!--ref:cauchy-integral#cor-7-2|第{n}章 系 {n}.2-->[第7章 系 7.2](../chapters/ch07-cauchy-integral-and-analyticity.md#cor-7-2)<!--/ref-->）を実部の片側評価のみによる形へ精密化せよ。

1. 整関数$f\\colon \\mathbb{C} \\to \\mathbb{C}$に対し、ある非負整数$d \\in \\mathbb{Z}_{\\ge 0}$と定数$C > 0$が存在して、すべての$z \\in \\mathbb{C}$で
   $$
   \\operatorname{Re} f(z) \\le C(1 + |z|^d)
   $$
   が成り立つとする（$d = 0$のときは$z = 0$を含め$|z|^0 := 1$と規約する）。このとき$f$は次数高々$d$の多項式（零多項式を含む）であることを証明せよ。
2. 整関数$f$が定数でないならば、$\\operatorname{Re} f(\\mathbb{C}) \\subset \\mathbb{R}$は上にも下にも有界でない（すなわち$\\sup_{z \\in \\mathbb{C}}\\operatorname{Re} f(z) = +\\infty$かつ$\\inf_{z \\in \\mathbb{C}}\\operatorname{Re} f(z) = -\\infty$）ことを証明せよ。また、実軸上では有界な整関数$f(z) = \\cos z$について、$\\operatorname{Re} f(iy)$および$\\operatorname{Re} f(\\pi + iy)$（$y \\in \\mathbb{R}$）を計算し、実際に上にも下にも非有界であることを確かめよ。

::: details ヒント
1. 任意の$R > 0$で$A_f(R) \\le C(1 + R^d)$。ボレル＝カラテオドリの補題の原点高階導関数評価を$k \\ge d + 1$へ適用して$R \\to \\infty$とし、整関数の全平面テイラー展開へ戻す。
2. 上に有界なら(1)の$d = 0$を適用し、下に有界なら$-f$へ(1)の$d = 0$を適用する。$\\cos z = \\frac{e^{iz} + e^{-iz}}{2}$に$z = iy$と$z = \\pi + iy$を代入する。
:::

::: details 解答
1. 仮定より任意の$R > 0$に対し、
   $$
   \\begin{aligned}
   A_f(R)
   &= \\max_{|z| = R}\\operatorname{Re} f(z) \\\\
   &\\le C(1 + R^d).
   \\end{aligned}
   $$
   <!--ref:hadamard-product#prop-16-1|命題 {n}.1-->[命題 16.1](../chapters/ch16-borel-caratheodory-and-hadamard-product.md#prop-16-1)<!--/ref--> (2)により、任意の整数$k \\ge d + 1$と任意の$R > 0$に対して
   $$
   \\begin{aligned}
   |f^{(k)}(0)|
   &\\le \\frac{2^{k + 1} k!}{R^k}\\bigl(A_f(R) - \\operatorname{Re} f(0)\\bigr) \\\\
   &\\le \\frac{2^{k + 1} k!}{R^k}\\bigl(C + C R^d - \\operatorname{Re} f(0)\\bigr).
   \\end{aligned}
   $$
   $k \\ge d + 1$より$R \\to +\\infty$のとき$R^{d - k} \\le R^{-1} \\to 0$かつ$R^{-k} \\to 0$であるから、すべての$k \\ge d + 1$に対して$f^{(k)}(0) = 0$を得る。

   $f$は整関数ゆえ<!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](../chapters/ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref--> (1)の原点周りのテイラー展開が$\\mathbb{C}$全域で収束し、すべての$z \\in \\mathbb{C}$に対して
   $$
   \\begin{aligned}
   f(z)
   &= \\sum_{k=0}^\\infty \\frac{f^{(k)}(0)}{k!}z^k \\\\
   &= \\sum_{k=0}^d \\frac{f^{(k)}(0)}{k!}z^k
   \\end{aligned}
   $$
   となる。よって$f$は次数高々$d$の多項式（すべての係数が$0$なら零多項式）である。

2. 対偶を示す。まず$\\operatorname{Re} f(\\mathbb{C})$が上に有界であれば、ある実定数$M \\in \\mathbb{R}$ですべての$z \\in \\mathbb{C}$に対し
   $$
   \\begin{aligned}
   \\operatorname{Re} f(z)
   &\\le M \\\\
   &\\le (|M| + 1)(1 + |z|^0)
   \\end{aligned}
   $$
   が成り立つ（$|z|^0 = 1$の規約による）。(1)を$d = 0$で適用すると$f$は次数高々$0$の多項式（零多項式を含む）、すなわち定数関数である。次に$\\operatorname{Re} f(\\mathbb{C})$が下に有界であれば、ある$m \\in \\mathbb{R}$で$\\operatorname{Re} f(z) \\ge m$ゆえ、整関数$-f$に対し$\\operatorname{Re}(-f(z)) \\le -m$（上に有界）となり、同じく$-f$、したがって$f$が定数関数となる。ゆえに非定数整関数$f$の像$\\operatorname{Re} f(\\mathbb{C})$は上にも下にも有界でない。

   具体例$f(z) = \\cos z$について、<!--ref:complex-powers#prop-6-2|第{n}章 命題 {n}.2-->[第6章 命題 6.2](../chapters/ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref--> (2)より$y \\in \\mathbb{R}$に対して
   $$
   \\begin{aligned}
   \\cos(iy)
   &= \\frac{e^{-y} + e^y}{2} \\\\
   &= \\cosh y \\in \\mathbb{R}, \\\\
   \\cos(\\pi + iy)
   &= -\\cos(iy) \\\\
   &= -\\cosh y \\in \\mathbb{R}.
   \\end{aligned}
   $$
   したがって$y \\to +\\infty$のとき$\\operatorname{Re}(\\cos(iy)) = \\cosh y \\to +\\infty$、かつ$\\operatorname{Re}(\\cos(\\pi + iy)) = -\\cosh y \\to -\\infty$となり、確かに上にも下にも非有界である。$\\blacksquare$
:::

---

<a id="exr-16-2"></a>
### 問題 16.2（証明｜★★☆）
零点を持たない整関数$f$が有限位数を持つとき、指数因子$e^{g(z)}$がどう決まるかを直接証明によって確かめよ（アダマール分解定理の「零点がない特別な場合」の独立検証）。

1. $f$が$\\mathbb{C}$上で零点を持たない整関数であるとき、星形領域$\\mathbb{C}$上の線積分を用いて整関数$g$で$f(z) = e^{g(z)}$（$\\forall z \\in \\mathbb{C}$）を満たすものが存在することを示せ。
2. さらに$f$が位数$1$以下であるならば、ある定数$A, B \\in \\mathbb{C}$が存在して$f(z) = e^{A + Bz}$となることを、問題 16.1 の証明の発想にならいボレル＝カラテオドリの補題の原点高階導関数評価（<!--ref:hadamard-product#prop-16-1|命題 {n}.1-->[命題 16.1](../chapters/ch16-borel-caratheodory-and-hadamard-product.md#prop-16-1)<!--/ref--> (2)）から直接証明せよ。また、一般の有限位数$\\kappa(f) \\le \\rho$（$\\rho \\ge 0$）であれば$g$は次数高々$\\lfloor \\rho \\rfloor$の多項式になることも示せ。

::: details ヒント
1. $f'/f$は$\\mathbb{C}$上正則ゆえ、$e^{w_0} = f(0)$なる$w_0$を選び$g(z) := w_0 + \\int_{[0, z]}\\frac{f'(w)}{f(w)}\\,dw$とおいて$(f e^{-g})' = 0$を確かめる。
2. $\\kappa(f) \\le 1$より$\\varepsilon = \\frac{1}{2}$として$|f(z)| \\le C\\exp(|z|^{3/2})$（$|z| \\ge 1$）、よって$\\operatorname{Re} g(z) = \\log|f(z)| \\le \\log C + |z|^{3/2}$。ボレル＝カラテオドリの補題で$k \\ge 2$のとき$g^{(k)}(0) = 0$となる。位数$\\le \\rho$のときは$\\varepsilon \\in (0, 1)$を十分小さく取り、$k \\ge \\lfloor \\rho \\rfloor + 1$に対して$\\rho + \\varepsilon < k$となるように選ぶ。
:::

::: details 解答
1. $f$は$\\mathbb{C}$上で零点を持たないため$f'/f$は全平面$\\mathbb{C}$（中心$0$の星形領域）上で正則である。$f(0) \\ne 0$を極形式で$f(0) = |f(0)|e^{i\\theta}$（$\\theta \\in \\mathbb{R}$）と表す任意の偏角$\\theta$を選び、$w_0 := \\log|f(0)| + i\\theta$とおけば、$e^{w_0} = f(0)$を満たす$w_0 \\in \\mathbb{C}$がとれる。星形領域の原始関数（<!--ref:cauchy-integral#thm-7-2|第{n}章 定理 {n}.2-->[第7章 定理 7.2](../chapters/ch07-cauchy-integral-and-analyticity.md#thm-7-2)<!--/ref-->）より
   $$
   g(z) := w_0 + \\int_{[0, z]} \\frac{f'(w)}{f(w)}\\,dw
   $$
   は整関数で$g(0) = w_0$かつ$g'(z) = \\frac{f'(z)}{f(z)}$を満たす。$H(z) := f(z)e^{-g(z)}$とおけば、
   $$
   H'(z) = \\left(f'(z) - f(z)g'(z)\\right)e^{-g(z)} = 0
   $$
   ゆえ定数判定（<!--ref:complex-powers#prop-6-1|第{n}章 命題 {n}.1-->[第6章 命題 6.1](../chapters/ch06-holomorphic-and-complex-powers.md#prop-6-1)<!--/ref-->）より$H(z) \\equiv H(0) = f(0)e^{-w_0} = 1$、すなわちすべての$z \\in \\mathbb{C}$で$f(z) = e^{g(z)}$。

2. $f$が位数$\\kappa(f) \\le \\rho$のとき、任意の$\\varepsilon > 0$に対し定数$C_\\varepsilon > 0$が存在して、すべての$r \\ge 1$で$\\max_{|z| = r}|f(z)| \\le C_\\varepsilon \\exp(r^{\\rho + \\varepsilon})$が成り立つ。両辺の対数をとれば、$|e^{g(z)}| = e^{\\operatorname{Re} g(z)}$ゆえ$|z| = r \\ge 1$上で
   $$
   \\operatorname{Re} g(z) = \\log|f(z)| \\le \\log C_\\varepsilon + r^{\\rho + \\varepsilon}.
   $$
   したがって$A_g(r) := \\max_{|z| = r}\\operatorname{Re} g(z) \\le \\log C_\\varepsilon + r^{\\rho + \\varepsilon}$。整数$k \\ge \\lfloor \\rho \\rfloor + 1$に対しては$k > \\rho$であるから、$\\varepsilon := \\frac{k - \\rho}{2} > 0$を選べば$\\rho + \\varepsilon < k$となる。<!--ref:hadamard-product#prop-16-1|命題 {n}.1-->[命題 16.1](../chapters/ch16-borel-caratheodory-and-hadamard-product.md#prop-16-1)<!--/ref--> (2)よりすべての$r \\ge 1$で
   $$
   |g^{(k)}(0)|
   \\le \\frac{2^{k + 1} k!}{r^k}\\bigl(\\log C_\\varepsilon + r^{\\rho + \\varepsilon} - \\operatorname{Re} g(0)\\bigr)
   \\xrightarrow{r \\to +\\infty} 0
   $$
   となり、$g^{(k)}(0) = 0$。整関数のテイラー展開より$g(z) = \\sum_{j=0}^{\\lfloor \\rho \\rfloor} \\frac{g^{(j)}(0)}{j!}z^j$（次数高々$\\lfloor \\rho \\rfloor$の多項式）が従う。とくに位数$1$以下（$\\rho = 1$）のとき$\\lfloor \\rho \\rfloor = 1$ゆえ$A := g(0),\\ B := g'(0)$とおけば$f(z) = e^{A + Bz}$を得る。$\\blacksquare$
:::

---

<a id="exr-16-3"></a>
### 問題 16.3（計算・証明｜★★☆）
一次標準因子$E_1(w) = (1 - w)e^w$と、位数$2$以下向けに使われる$2$次標準因子$E_2(w) := (1 - w)e^{w + w^2/2}$を比較し、指数因子が標準積の収束を速める仕組みを確かめよ。

1. $w = x \\in [-\\frac{1}{2}, \\frac{1}{2}]$のときに$E_1(x)$が$1$にどれほど近いか、級数表示（<!--ref:hadamard-product#lem-16-2|補題 {n}.2-->[補題 16.2](../chapters/ch16-borel-caratheodory-and-hadamard-product.md#lem-16-2)<!--/ref--> (3)）を用いて具体的な数値上界$|E_1(\\frac{1}{2}) - 1| \\le \\frac{1}{4}$と正確なテイラー展開の最初の$3$項$E_1(w) = 1 - \\frac{w^2}{2} - \\frac{w^3}{3} - \\dots$を求めよ。
2. 複素数$|w| \\le 1$に対し、$E_2(w) = (1 - w)\\exp\\bigl(w + \\frac{w^2}{2}\\bigr)$のべき級数展開$E_2(w) = 1 + \\sum_{m=1}^\\infty c_m w^m$において$c_1 = c_2 = 0$、さらにすべての$m \\ge 3$で$c_m \\le 0$（実数かつ非正）であることを証明せよ。このことから、$|w| \\le 1$で$|E_2(w) - 1| \\le |w|^3$が成り立つことを導け。

::: details ヒント
1. $(1 - w)e^w = \\sum_{m=0}^\\infty \\frac{w^m}{m!} - \\sum_{m=1}^\\infty \\frac{w^m}{(m-1)!}$の係数を読む。
2. $\\phi(w) := E_2(w)$とその導関数$\\phi'(w) = -w^2\\exp(w + w^2/2)$を比較する手がある！ $\\exp(w + w^2/2) = e^w e^{w^2/2} = \\sum_{n=0}^\\infty b_n w^n$とおけばすべての係数$b_n$は非負実数であり、$\\phi'(w) = \\sum_{m=1}^\\infty m c_m w^{m-1} = -\\sum_{n=0}^\\infty b_n w^{n+2}$を項別に比べる。$\\sum_{m=3}^\\infty (-c_m)$は$w = 1$を代入して$1 - E_2(1) = 1$から即座に出る！
:::

::: details 解答
1. $E_1(w) = (1 - w)\\sum_{m=0}^\\infty \\frac{w^m}{m!} = 1 - \\sum_{m=2}^\\infty \\frac{m - 1}{m!}w^m$ゆえ、$m = 2, 3, 4$を計算すると
   $$
   E_1(w) = 1 - \\frac{w^2}{2} - \\frac{w^3}{3} - \\frac{w^4}{8} - \\dots
   $$
   となる（$1$次の項が消えて$2$次の項から始まる）。また<!--ref:hadamard-product#lem-16-2|補題 {n}.2-->[補題 16.2](../chapters/ch16-borel-caratheodory-and-hadamard-product.md#lem-16-2)<!--/ref--> (3)より$|w| \\le 1$で$|E_1(w) - 1| \\le |w|^2$であり、$w = \\frac{1}{2}$では$|E_1(\\frac{1}{2}) - 1| \\le \\frac{1}{4}$を得る（実際$E_1(\\frac{1}{2}) = \\frac{1}{2}\\sqrt{e} \\approx 0.82436$なので$|E_1(\\frac{1}{2}) - 1| \\approx 0.1756 < 0.25$）。

2. $E_2(w) = (1 - w)\\exp\\bigl(w + \\frac{w^2}{2}\\bigr)$は整関数で、$E_2(0) = 1$かつ全平面で収束するべき級数$E_2(w) = 1 + \\sum_{m=1}^\\infty c_m w^m$を持つ。これを項別微分すると
   $$
   \\begin{aligned}
   E_2'(w)
   &= \\left(-1 + (1 - w)(1 + w)\\right)\\exp\\left(w + \\frac{w^2}{2}\\right) \\\\
   &= -w^2 \\exp\\left(w + \\frac{w^2}{2}\\right).
   \\end{aligned}
   $$
   ここで$\\exp\\bigl(w + \\frac{w^2}{2}\\bigr) = e^w e^{w^2/2}$は全平面で絶対収束する$2$つのべき級数$e^w = \\sum_{j=0}^\\infty \\frac{w^j}{j!}$と$e^{w^2/2} = \\sum_{k=0}^\\infty \\frac{w^{2k}}{2^k k!}$の積ゆえ、コーシー積により$\\exp\\bigl(w + \\frac{w^2}{2}\\bigr) = \\sum_{n=0}^\\infty b_n w^n$の係数は有限和
   $$
   b_n = \\sum_{k=0}^{\\lfloor n/2 \\rfloor} \\frac{1}{(n - 2k)!\\, 2^k k!}
   $$
   で与えられ、すべての$n \\ge 0$に対して$b_n \\ge 0$である（実際$b_0 = 1$）。よって項別微分の級数$\\sum_{m=1}^\\infty m c_m w^{m - 1} = -\\sum_{n=0}^\\infty b_n w^{n + 2}$の係数を比較すれば、$c_1 = c_2 = 0$であり、すべての$m \\ge 3$で
   $$
   c_m = -\\frac{b_{m - 3}}{m} \\le 0
   $$
   を得る。とくに$w = 1$を代入すると$E_2(1) = (1 - 1)e^{3/2} = 0$ゆえ、
   $$
   1 + \\sum_{m=3}^\\infty c_m = 0 \\implies \\sum_{m=3}^\\infty |c_m| = \\sum_{m=3}^\\infty (-c_m) = 1.
   $$
   したがって任意の$|w| \\le 1$に対し$|w|^m \\le |w|^3$（$m \\ge 3$）ゆえ、
   $$
   |E_2(w) - 1|
   = \\left|\\sum_{m=3}^\\infty c_m w^m\\right|
   \\le \\sum_{m=3}^\\infty |c_m|\\cdot |w|^m
   \\le |w|^3\\sum_{m=3}^\\infty |c_m|
   = |w|^3
   $$
   が成り立つ。このように指数多項式の次数を$2$次に上げることで誤差のべきが$|w|^2$から$|w|^3$へ改善する。恒等的に零でない位数$2$以下の整関数$f$の原点を除く零点（重複度込み）$a_1, a_2, \\dots$に対しては、<!--ref:hadamard-product#lem-16-2|補題 {n}.2-->[補題 16.2](../chapters/ch16-borel-caratheodory-and-hadamard-product.md#lem-16-2)<!--/ref--> (1), (2)と同じ議論を指数$\\frac{5}{2}$で進め（イェンセンの不等式から$n_f(r) \\le K r^{5/2}$を得て二進分割$2^j \\le |a_k| < 2^{j + 1}$を適用すれば$\\sum_{|a_k| \\ge 1} |a_k|^{-3} \\le K 2^{5/2}\\sum_{j=0}^\\infty 2^{-j/2} < \\infty$）、$\\sum_k |a_k|^{-3} < \\infty$が従うため、$E_2$を用いた標準積$\\prod_k E_2(z/a_k)$が構成できる。$\\blacksquare$
:::

---

<a id="exr-16-4"></a>
### 問題 16.4（計算・証明｜★★★）
アダマール分解定理（<!--ref:hadamard-product#thm-16-1|定理 {n}.1-->[定理 16.1](../chapters/ch16-borel-caratheodory-and-hadamard-product.md#thm-16-1)<!--/ref-->）を具体的な整関数へ適用し、さらに「位数$1$以下」の仮定を外した反例を検証せよ。

1. $f(z) = \\cos(\\pi z)$が位数$1$以下の整関数であることを示し、アダマール分解定理から$\\mathbb{C}$上で広義一様収束する無限積表示
   $$
   \\cos(\\pi z) = \\prod_{n=1}^\\infty \\left(1 - \\frac{4z^2}{(2n - 1)^2}\\right)
   $$
   を導け。
2. 整関数$g(z) := \\frac{e^z - 1}{z}$（$z = 0$は$g(0) := 1$と補完）が位数$1$以下であることを示し、アダマール分解定理からすべての$z \\in \\mathbb{C}$で
   $$
   \\frac{e^z - 1}{z}
   = e^{z/2}\\prod_{n=1}^\\infty \\left(1 + \\frac{z^2}{4\\pi^2 n^2}\\right)
   $$
   が成り立つことを証明せよ。
3. 整関数$h_1(z) := e^{z^2}$と$h_2(z) := \\sin(\\pi z^2)$がともに位数$2$であることを確かめたうえで、次の$2$点を証明せよ：
   - $h_1$は零点を持たないが、いかなる定数$A, B \\in \\mathbb{C}$に対しても$h_1(z) = e^{A + Bz}$と書けない。
   - $h_2$の原点以外の零点全体にわたる逆数$2$乗和$\\sum_k |a_k|^{-2}$は$+\\infty$へ発散する。

::: details ヒント
1. 零点は$a = \\pm\\frac{2n - 1}{2}$（$n \\in \\mathbb{N}$）で単純零点、$f(0) = 1,\\ f'(0) = 0$ゆえ$e^A = 1,\\ B = 0$。偶数番目の部分積$P_{2N}(z)$で$\\pm a$の対を掛けると指数因子が相殺する。
2. $g(z) = \\sum_{m=0}^\\infty \\frac{z^m}{(m + 1)!}$より$g(0) = 1,\\ g'(0) = \\frac{1}{2}$。零点は$z = \\pm 2\\pi i n$（$n \\in \\mathbb{N}$）で単純零点。同様に偶数番目の部分積で対を束ねる。
3. $h_2$の増大の下界は半直線$\\operatorname{Arg} z = \\frac{\\pi}{4}$（$z = r e^{i\\pi/4}$）上で見る。$h_1(z) = e^{A + Bz}$なら$z^2 - Bz - A \\in 2\\pi i\\mathbb{Z}$が連続性から定数となって矛盾。$h_2(z) = 0 \\iff z^2 \\in \\mathbb{Z}$ゆえ各$n \\in \\mathbb{N}$に絶対値$\\sqrt{n}$の零点が$4$個（$\\pm\\sqrt{n},\\ \\pm i\\sqrt{n}$）現れる。
:::

::: details 解答
以下では指数関数・三角関数の性質（<!--ref:complex-powers#prop-6-2|第{n}章 命題 {n}.2-->[第6章 命題 6.2](../chapters/ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->）を用いる。また一次標準因子$E_1(w) := (1 - w)e^w$（<!--ref:hadamard-product#lem-16-2|補題 {n}.2-->[補題 16.2](../chapters/ch16-borel-caratheodory-and-hadamard-product.md#lem-16-2)<!--/ref--> (3)）は、任意の$a \\in \\mathbb{C} \\setminus \\{0\\}$と$z \\in \\mathbb{C}$で指数因子$e^{z/a}e^{-z/a} = 1$が相殺し、
$$
\\begin{aligned}
E_1\\left(\\frac{z}{a}\\right)E_1\\left(-\\frac{z}{a}\\right)
&= \\left(1 - \\frac{z}{a}\\right)\\left(1 + \\frac{z}{a}\\right) \\\\
&= 1 - \\frac{z^2}{a^2}
\\end{aligned}
$$
を満たす。

1. $f(z) = \\cos(\\pi z) = \\frac{e^{i\\pi z} + e^{-i\\pi z}}{2}$は整関数で、$|z| = r$で$|f(z)| \\le \\frac{e^{\\pi r} + e^{\\pi r}}{2} = e^{\\pi r}$を満たす。任意の$\\varepsilon > 0$に対し$r_0 := \\pi^{1/\\varepsilon} > 1$とおくと、$r \\ge r_0$で$\\pi r \\le r^{1 + \\varepsilon}$、$1 \\le r < r_0$で$\\pi r \\le \\pi r_0$ゆえ、全$r \\ge 1$で$M_f(r) \\le e^{\\pi r_0}\\exp(r^{1 + \\varepsilon})$。よって$f$は位数$1$以下である。

   零点は$e^{2\\pi i z} = -1$すなわち$2\\pi i z - i\\pi \\in 2\\pi i\\mathbb{Z}$より$z = \\pm\\frac{2n - 1}{2}$（$n \\in \\mathbb{N}$）であり、各零点$a$で$f'(a) = -\\pi\\sin(\\pi a) = \\pm\\pi \\ne 0$ゆえすべて単純零点である。また$f(0) = 1 \\ne 0$（$p = 0$）、$f'(0) = 0$からアダマール分解定理より$e^A = 1,\\ B = \\frac{f'(0)}{f(0)} = 0$。零点を絶対値昇順に$a_{2n - 1} := \\frac{2n - 1}{2},\\ a_{2n} := -\\frac{2n - 1}{2}$（$n \\in \\mathbb{N}$）と並べると、冒頭の対の積から偶数番目の部分積$P_{2N}(z) := \\prod_{k=1}^{2N} E_1(z/a_k)$は
   $$
   P_{2N}(z) = \\prod_{n=1}^N \\left(1 - \\frac{4z^2}{(2n - 1)^2}\\right)
   $$
   となり、部分積の偶数部分列として$N \\to \\infty$で$\\mathbb{C}$上$\\cos(\\pi z)$へ広義一様収束する。よって主張の無限積表示を得る。

2. $z \\ne 0$で$g(z) = \\frac{e^z - 1}{z} = \\sum_{m=0}^\\infty \\frac{z^m}{(m + 1)!}$かつ$g(0) = 1$と補完されているため、このべき級数は収束半径$+\\infty$で全平面にわたり$g(z)$と一致する。ゆえに$g$は整関数で$g(0) = 1 \\ne 0$（$p = 0$）、$g'(0) = \\frac{1}{2}$。$|z| = r \\ge 1$では$|g(z)| \\le \\frac{e^r + 1}{r} \\le 2 e^r$であり、任意の$\\varepsilon > 0$と$r \\ge 1$で$r \\le r^{1 + \\varepsilon}$ゆえ$M_g(r) \\le 2\\exp(r^{1 + \\varepsilon})$。したがって$g$は位数$1$以下である。

   零点は$e^z = 1$（$z \\ne 0$）より$z = 2\\pi i k$（$k \\in \\mathbb{Z} \\setminus \\{0\\}$）であり、各零点$a$で$g'(a) = \\frac{a e^a - (e^a - 1)}{a^2} = \\frac{1}{a} \\ne 0$ゆえすべて単純零点である。アダマール分解定理より$e^A = g(0) = 1,\\ B = \\frac{g'(0)}{g(0)} = \\frac{1}{2}$。零点を絶対値昇順に$a_{2n - 1} := 2\\pi i n,\\ a_{2n} := -2\\pi i n$（$n \\in \\mathbb{N}$）と並べ、冒頭の対の積（$a^2 = -4\\pi^2 n^2$）を用いると、偶数番目の部分積は
   $$
   P_{2N}(z) = \\prod_{n=1}^N \\left(1 + \\frac{z^2}{4\\pi^2 n^2}\\right)
   $$
   となる。$N \\to \\infty$で$e^{z/2}P_{2N}(z)$は$\\mathbb{C}$上$g(z)$へ広義一様収束し、すべての$z \\in \\mathbb{C}$で主張の無限積表示を得る。

3. まず$h_1, h_2$の位数がともに$2$であることを同時に確かめる。$|z| = r \\ge 1$に対し、$h_1(z) = e^{z^2}$は$|h_1(z)| = e^{\\operatorname{Re}(z^2)} \\le e^{r^2}$を満たし、正の実軸上の点$z = r$で等号を達成するため$M_{h_1}(r) = e^{r^2}$である。一方$h_2(z) = \\sin(\\pi z^2)$は
   $$
   \\begin{aligned}
   |h_2(z)|
   &= \\left|\\frac{e^{i\\pi z^2} - e^{-i\\pi z^2}}{2i}\\right| \\\\
   &\\le \\frac{e^{\\pi r^2} + e^{\\pi r^2}}{2} \\\\
   &= e^{\\pi r^2}
   \\end{aligned}
   $$
   より$M_{h_2}(r) \\le e^{\\pi r^2}$を満たす。下界は、実軸・虚軸上では$z^2 \\in \\mathbb{R}$ゆえ$|\\sin(\\pi z^2)| \\le 1$に留まるため、半直線$\\operatorname{Arg} z = \\frac{\\pi}{4}$上の点$z = r e^{i\\pi/4}$で見る。$z^2 = i r^2$より$h_2(z) = \\sin(i\\pi r^2) = i\\sinh(\\pi r^2)$、$r \\ge 1$で$e^{-2\\pi r^2} \\le e^{-2\\pi} < \\frac{1}{2}$ゆえ
   $$
   \\begin{aligned}
   M_{h_2}(r)
   &\\ge \\sinh(\\pi r^2) \\\\
   &= \\frac{e^{\\pi r^2}}{2}\\bigl(1 - e^{-2\\pi r^2}\\bigr) \\\\
   &\\ge \\frac{1}{4}e^{\\pi r^2}.
   \\end{aligned}
   $$
   よって$j = 1, 2$の双方ですべての$r \\ge 1$に対し
   $$
   \\frac{1}{4}e^{r^2} \\le M_{h_j}(r) \\le e^{\\pi r^2}
   $$
   が成り立つ。<!--ref:hadamard-product#def-16-1|定義 {n}.1-->[定義 16.1](../chapters/ch16-borel-caratheodory-and-hadamard-product.md#def-16-1)<!--/ref-->より、任意の$\\alpha > 2$に対し$r_0 := \\pi^{1/(\\alpha - 2)} > 1$とおけば、$r \\ge r_0$で$\\pi r^2 \\le r^\\alpha$、$1 \\le r < r_0$で$\\pi r^2 \\le \\pi r_0^2$ゆえ、全$r \\ge 1$で$M_{h_j}(r) \\le e^{\\pi r_0^2}\\exp(r^\\alpha)$となり$\\kappa(h_j) \\le 2$。逆に任意の$\\alpha \\in [0, 2)$と$C > 0$に対しては、$r \\to +\\infty$で$r^2 - r^\\alpha = r^2(1 - r^{\\alpha - 2}) \\to +\\infty$ゆえ
   $$
   \\begin{aligned}
   \\frac{M_{h_j}(r)}{\\exp(r^\\alpha)}
   &\\ge \\frac{1}{4}\\exp(r^2 - r^\\alpha) \\\\
   &\\xrightarrow{r \\to +\\infty} +\\infty
   \\end{aligned}
   $$
   となり、十分大きい$r$で$M_{h_j}(r) > C\\exp(r^\\alpha)$、ゆえに$\\kappa(h_j) \\ge 2$。以上より$h_1, h_2$の位数はともにちょうど$2$である。

   次に主張の$2$点を示す。$h_1(z) = e^{z^2}$は全平面で非零である。もしある$A, B \\in \\mathbb{C}$で$e^{z^2} = e^{A + Bz}$（$\\forall z \\in \\mathbb{C}$）なら、全$z \\in \\mathbb{C}$で
   $$
   q(z) := \\frac{z^2 - Bz - A}{2\\pi i} \\in \\mathbb{Z}.
   $$
   連結空間$\\mathbb{C}$上の連続関数$q$が離散集合$\\mathbb{Z}$に値をとるため$q$は定数となり、$q'(z) = \\frac{2z - B}{2\\pi i} \\equiv 0$となって矛盾する。よって$h_1$はいかなる$e^{A + Bz}$とも一致しない。

   また$h_2$の零点は$z^2 \\in \\mathbb{Z}$ゆえ、原点以外は各$n \\in \\mathbb{N}$に$z = \\pm\\sqrt{n},\\ \\pm i\\sqrt{n}$の$4$個ずつ現れる（非零零点では$h_2'(z) = 2\\pi z\\cos(\\pi z^2) \\ne 0$ゆえ単純零点、絶対値はすべて$\\sqrt{n}$）。各$N \\in \\mathbb{N}$の部分和は
   $$
   \\begin{aligned}
   \\sum_{0 < |a_k| \\le \\sqrt{N}} \\frac{1}{|a_k|^2}
   &= \\sum_{n=1}^N \\frac{4}{(\\sqrt{n})^2} \\\\
   &= 4 H_N
   \\end{aligned}
   $$
   となり、$N \\to \\infty$で$H_N \\to +\\infty$ゆえ$\\sum_k |a_k|^{-2} = +\\infty$。このように「位数$1$以下」の仮定を外すと、<!--ref:hadamard-product#lem-16-2|補題 {n}.2-->[補題 16.2](../chapters/ch16-borel-caratheodory-and-hadamard-product.md#lem-16-2)<!--/ref--> (2)およびアダマール分解定理の結論は一般には保証されない。

   **注意（$\\sum_k |a_k|^{-2}$の発散と積の収束性の区別）.**
   $\\sum_k |a_k|^{-2} = +\\infty$であることと、$E_1(z/a_k)$を用いた**積そのものの収束・発散は同一ではない**。$h_2(z) = \\sin(\\pi z^2)$では次の$2$点が両立する：
   - **個別因子の絶対収束条件は満たされない**
     <!--ref:hadamard-product#lem-16-2|補題 {n}.2-->[補題 16.2](../chapters/ch16-borel-caratheodory-and-hadamard-product.md#lem-16-2)<!--/ref--> (3)の証明中の展開
     $$
     E_1(w) - 1 = -\\frac{w^2}{2} - \\sum_{m=3}^\\infty \\frac{m - 1}{m!}w^m
     $$
     で$\\frac{m - 1}{m!} = \\frac{1}{(m - 1)!} - \\frac{1}{m!}$の望遠鏡和より$\\sum_{m=3}^\\infty \\frac{m - 1}{m!} = \\frac{1}{2}$ゆえ、$|w| \\le 1$で$\\left|E_1(w) - 1 + \\frac{w^2}{2}\\right| \\le \\frac{|w|^3}{2}$。とくに$|w| \\le \\frac{1}{2}$では
     $$
     \\begin{aligned}
     |E_1(w) - 1|
     &\\ge \\frac{|w|^2}{2} - \\frac{|w|^3}{2} \\\\
     &\\ge \\frac{|w|^2}{4}.
     \\end{aligned}
     $$
     任意の固定$z \\ne 0$に対し$|a_k| \\to \\infty$ゆえ十分大きい$k$で$|z/a_k| \\le \\frac{1}{2}$となり、$|E_1(z/a_k) - 1| \\ge \\frac{|z|^2}{4|a_k|^2}$。したがって$\\sum_k |a_k|^{-2} = +\\infty$より$\\sum_k |E_1(z/a_k) - 1| = +\\infty$となり、個別因子では<!--ref:infinite-products#thm-11-1|第{n}章 定理 {n}.1-->[第11章 定理 11.1](../chapters/ch11-infinite-products-and-sine.md#thm-11-1)<!--/ref-->の絶対収束条件を満たさない。
   - **$4$個ずつまとめた組の積は広義一様収束する**
     各$n \\in \\mathbb{N}$の$a \\in \\{\\pm\\sqrt{n},\\ \\pm i\\sqrt{n}\\}$に冒頭の対の積を$2$度用いると
     $$
     \\begin{aligned}
     \\prod_{a \\in \\{\\pm\\sqrt{n},\\,\\pm i\\sqrt{n}\\}} E_1\\left(\\frac{z}{a}\\right)
     &= \\left(1 - \\frac{z^2}{n}\\right)\\left(1 + \\frac{z^2}{n}\\right) \\\\
     &= 1 - \\frac{z^4}{n^2}.
     \\end{aligned}
     $$
     正弦関数の無限積（<!--ref:infinite-products#thm-11-2|第{n}章 定理 {n}.2-->[第11章 定理 11.2](../chapters/ch11-infinite-products-and-sine.md#thm-11-2)<!--/ref-->）に$z^2$を代入すれば、すべての$z \\in \\mathbb{C}$で
     $$
     \\sin(\\pi z^2)
     = \\pi z^2 \\prod_{n=1}^\\infty \\left(1 - \\frac{z^4}{n^2}\\right)
     $$
     が成り立つ。任意のコンパクト集合$K \\subset \\mathbb{C}$上で$\\sum_{n=1}^\\infty \\sup_{z \\in K}|z^4/n^2| < \\infty$ゆえ、正則関数の無限積の定理により群ごとの積$\\prod_{n=1}^\\infty \\bigl(1 - \\frac{z^4}{n^2}\\bigr)$は$\\mathbb{C}$上で$\\frac{\\sin(\\pi z^2)}{\\pi z^2}$（$z = 0$は値$1$で補完）へ広義一様収束する。$\\blacksquare$
:::
`,Ln={"fig-16-01":Mn};export{Ln as figures,An as rawExerciseMarkdown,Pn as rawMarkdown};
