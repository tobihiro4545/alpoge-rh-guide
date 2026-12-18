import{r as p,j as e,M as i}from"./index-Ckdvc-NH.js";import{c as He,r as en}from"./complexZeta-Bx_Ih30y.js";import"./katex-Dc8nsIP1.js";const Ne=150,tn=1e-5,Kt=new Float64Array(Ne);for(let n=0;n<Ne;n+=1)Kt[n]=Math.log(n+1);const Fe=new Float64Array(Ne),Oe=new Float64Array(Ne);function Et(n,c){return Number.isFinite(n)&&Number.isFinite(c)}function nn(n,c,r,$){if(Math.abs(r)>=Math.abs($)){const o=$/r,l=r+$*o;return{re:(n+c*o)/l,im:(c-n*o)/l}}const m=r/$,s=$+r*m;return{re:(n*m+c)/s,im:(c*m-n)/s}}function Ht(n,c){return!Number.isFinite(n)||!Number.isFinite(c)?null:{re:n===0?0:n,im:c===0?0:c}}function an(n,c){if(!Et(n,c))return null;Fe[0]=1,Oe[0]=0;for(let o=1;o<Ne;o+=1){const l=Kt[o],z=Math.exp(-n*l);if(!Number.isFinite(z))return null;const j=-c*l;Fe[o]=z*Math.cos(j),Oe[o]=z*Math.sin(j)}let r=0,$=0,m=0,s=0;for(let o=0;o<Ne;o+=1){const l=.5*Fe[0],z=r+l;Math.abs(r)>=Math.abs(l)?$+=r-z+l:$+=l-z+r,r=z;const j=.5*Oe[0],k=m+j;Math.abs(m)>=Math.abs(j)?s+=m-k+j:s+=j-k+m,m=k;const F=Ne-1-o;for(let I=0;I<F;I+=1)Fe[I]=.5*(Fe[I]-Fe[I+1]),Oe[I]=.5*(Oe[I]-Oe[I+1])}return Ht(r+$,m+s)}function sn(n,c){if(!Et(n,c))return null;const r=(1-n)*Math.LN2,$=c*Math.LN2,m=Math.exp(r);if(!Number.isFinite(m))return null;const s=Math.sin(.5*$),o=-Math.expm1(r)+2*m*s*s,l=m*Math.sin($),z=Math.hypot(o,l);if(!Number.isFinite(z)||z<tn)return null;const j=an(n,c);if(j===null)return null;const k=nn(j.re,j.im,o,l);return Ht(k.re,k.im)}const Qe=.06,Je=1.5,et=-30,tt=30,he=1.5,Tt=.28,Ct=.02,gt=1e-6,rn=1/Math.LN2,ut=2*Math.PI/Math.LN2,Dt=[{id:"near",label:"s = 1 周辺（|t| ≤ 2.5）",tLimit:2.5},{id:"mid",label:"中域（|t| ≤ 16）",tLimit:16},{id:"wide",label:"広域（|t| ≤ 30）",tLimit:30}],cn=[{id:"crit-real",label:"臨界線上 0.5 + 0i",sigma:.5,t:0,note:"実軸と臨界線の交点。半円迂回で s = 1 の左側へ渡る基本例"},{id:"strip-near",label:"臨界帯 0.5 + 1.2i",sigma:.5,t:1.2,note:"臨界線上の複素点。上側・下側迂回の両経路が同じ値へ到達"},{id:"pole",label:"極 s = 1（t = 0）",sigma:1,t:0,note:"1 位の極。ζ(1) は未定義だが (s − 1)ζ(s) → 1 は連続"},{id:"boundary",label:"境界 1 + 2i",sigma:1,t:2,note:"収束境界 Re(s) = 1 上の正則点"},{id:"eta-indet-1",label:"η商不定点 k = 1",sigma:1,t:ut,note:"s = 1 + 2πi / log 2。1 − 2^(1−s) = 0 だが ζ(s) は正則"},{id:"eta-indet-2",label:"η商不定点 k = 2",sigma:1,t:2*ut,note:"s = 1 + 4πi / log 2。交代ゼータ商の可除特異点"},{id:"zero-1",label:"第1零点 0.5 + 14.135i",sigma:.5,t:14.1347251417,note:"最初の非自明零点付近"},{id:"real-start",label:"実軸 1.5 + 0i",sigma:1.5,t:0,note:"出発点 s₀ = 1.5（ディリクレ級数の絶対収束域）"}],nt=[{index:1,label:"γ₁",t:14.1347251417},{index:2,label:"γ₂",t:21.0220396388},{index:3,label:"γ₃",t:25.0108575801}],ln=[{label:"t = 0",t:0},{label:"γ₁ ≈ 14.1347",t:14.1347251417},{label:"極大付近 17.85",t:17.85},{label:"γ₂ ≈ 21.0220",t:21.0220396388},{label:"γ₃ ≈ 25.0109",t:25.0108575801},{label:"γ₄ ≈ 30.4249",t:30.4248761259},{label:"γ₅ ≈ 32.9351",t:32.9350615877}];function Zt(n){const c=[{step:0,label:"D₀",re:1.5,im:0,radius:.44},{step:1,label:n>0?"D₁⁺":"D₁⁻",re:1.3,im:n*.35,radius:.4},{step:2,label:n>0?"D₂⁺":"D₂⁻",re:1,im:n*.52,radius:.45},{step:3,label:n>0?"D₃⁺":"D₃⁻",re:.68,im:n*.34,radius:.41},{step:4,label:"D₄",re:.5,im:0,radius:.43}];return c.map((r,$)=>{const m=Math.min(r.re,Math.hypot(r.re-1,r.im)),s=$>0?c[$-1]:null,o=s?Math.hypot(r.re-s.re,r.im-s.im):null;return{...r,safeLimit:m,distFromPrev:o,prevRadius:s?s.radius:null}})}const Ie=Zt(1),We=Zt(-1),$n=[1,2,3,4,5,6,8,12].map(n=>1.5+.35/n),pt=0,Pt=2.16,on=-1.08,St=1.08;function at(n,c){const r=en(n,c);if(!r)return null;const $=n-1;return{re:1+($*r.re-c*r.im),im:$*r.im+c*r.re}}function mn(n,c){const r=Math.exp((1-n)*Math.LN2),$=-c*Math.LN2,m=1-r*Math.cos($),s=-r*Math.sin($);return Math.hypot(m,s)}function Te(n,c){const r=Math.hypot(n-1,c)<gt,$=mn(n,c),m=r?null:He(n,c),s=at(n,c),o=r?null:sn(n,c),l=n-1,z=o!==null?{re:l*o.re-c*o.im,im:l*o.im+c*o.re}:null,j=m!==null&&o!==null?Math.hypot(m.re-o.re,m.im-o.im):null,k=s!==null&&z!==null?Math.hypot(s.re-z.re,s.im-z.im):null;let F="none";return r?F="pole":o===null&&(F="removable"),{sigma:n,t:c,isPole:r,denomAbs:$,emZeta:m,emRemoved:s,etaZeta:o,etaRemoved:z,diffZeta:j,diffRemoved:k,etaUnavailableReason:F}}function dn(n,c,r){const $=(n%1+1)%1,m=(1-Math.abs(2*r-1))*c,s=$*6,o=m*(1-Math.abs(s%2-1));let l=0,z=0,j=0;s<1?(l=m,z=o):s<2?(l=o,z=m):s<3?(z=m,j=o):s<4?(z=o,j=m):s<5?(l=o,j=m):(l=m,j=o);const k=r-m*.5;return[Math.round((l+k)*255),Math.round((z+k)*255),Math.round((j+k)*255)]}function Lt(n,c,r){if(!Number.isFinite(n)||!Number.isFinite(c))return[246,246,248];const $=Math.hypot(n,c);if(!Number.isFinite($)||$>1e6)return[252,252,254];if($<1e-12)return[14,18,26];const m=Math.log($),s=m*rn,o=s-Math.floor(s),l=Math.min(o,1-o);if(r==="logabs"){const I=Math.max(0,Math.min(1,.5+.48*(2/Math.PI)*Math.atan(.55*m))),D=[[0,16,21,34],[.28,30,78,140],[.55,15,118,110],[.8,234,179,8],[1,250,250,249]];let A=250,E=250,ce=249;for(let Y=0;Y<D.length-1;Y+=1){const y=D[Y],N=D[Y+1];if(I>=y[0]&&I<=N[0]){const ne=(I-y[0])/(N[0]-y[0]);A=y[1]+(N[1]-y[1])*ne,E=y[2]+(N[2]-y[2])*ne,ce=y[3]+(N[3]-y[3])*ne;break}}let K=.92+.1*o;if(l<.055){const Y=1-(.055-l)/.055;K*=.62+.38*Y}return[Math.max(0,Math.min(255,Math.round(A*K))),Math.max(0,Math.min(255,Math.round(E*K))),Math.max(0,Math.min(255,Math.round(ce*K)))]}const j=(Math.atan2(c,n)/(2*Math.PI)+1)%1;let k=.5+.38*(2/Math.PI)*Math.atan(.45*m);if(k*=.9+.13*o,l<.048){const I=1-(.048-l)/.048;k*=.64+.36*I}const F=Math.max(.07,Math.min(.95,k));return dn(j,.84,F)}const It=new Map;function Wt(n,c,r,$,m,s){const o=It.get(n);if(o)return o;const l=c*c,z=new Float64Array(l),j=new Float64Array(l),k=new Float64Array(l),F=new Float64Array(l),I=($-r)/c,D=(s-m)/c;let A=0;for(let ce=0;ce<c;ce+=1){const K=s-(ce+.5)*D;for(let Y=0;Y<c;Y+=1){const y=r+(Y+.5)*I,N=y-1,J=N*N+K*K<4e-4?null:He(y,K);if(J)z[A]=J.re,j[A]=J.im,k[A]=N*J.re-K*J.im,F[A]=N*J.im+K*J.re;else{const fe=He(y,K);fe?(z[A]=fe.re,j[A]=fe.im):(z[A]=Number.POSITIVE_INFINITY,j[A]=Number.POSITIVE_INFINITY);const v=at(y,K);v?(k[A]=v.re,F[A]=v.im):(k[A]=Number.NaN,F[A]=Number.NaN)}A+=1}}const E={size:c,sigmaMin:r,sigmaMax:$,tMin:m,tMax:s,re:z,im:j,regRe:k,regIm:F};return It.set(n,E),E}function hn(n,c,r){const $=n-1,m=Math.hypot($,c),s=r==="upper"?1:-1;if(m<gt){const y=Tt,N=[],ne=26;for(let v=0;v<=ne;v+=1){const pe=v/ne;N.push({re:he+pe*(1+y-he),im:0})}const J=54;for(let v=1;v<=J;v+=1){const pe=s*Math.PI*.5*v/J;N.push({re:1+y*Math.cos(pe),im:y*Math.sin(pe)})}const fe=44;for(let v=1;v<=fe;v+=1){const pe=v/fe,O=s*(y*(1-pe)+Ct*pe);N.push({re:1,im:O})}return{samples:N,stoppedBeforePole:!0,minDistToPole:Ct}}if(Math.abs(c)<1e-9&&n>1){const N=[];for(let ne=0;ne<=90;ne+=1){const J=ne/90;N.push({re:he+J*(n-he),im:0})}return{samples:N,stoppedBeforePole:!1,minDistToPole:Math.min(he-1,n-1)}}const o=Math.min(Tt,m),l=Math.atan2(c,$);let z;r==="upper"?Math.abs(c)<1e-9&&$<0?z=Math.PI:l>0?z=l:z=l+2*Math.PI:Math.abs(c)<1e-9&&$<0?z=-Math.PI:l<0?z=l:z=l-2*Math.PI;const j=[],k=Math.abs(he-(1+o)),F=o*Math.abs(z),I=Math.max(0,m-o),D=Math.max(1e-9,k+F+I),A=k>1e-9?Math.max(12,Math.round(k/D*140)):0,E=F>1e-9?Math.max(36,Math.round(F/D*140)):0,ce=I>1e-9?Math.max(24,Math.round(I/D*140)):0;j.push({re:he,im:0});for(let y=1;y<=A;y+=1){const N=y/A;j.push({re:he+N*(1+o-he),im:0})}for(let y=1;y<=E;y+=1){const N=z*y/E;j.push({re:1+o*Math.cos(N),im:o*Math.sin(N)})}const K=1+o*Math.cos(z),Y=o*Math.sin(z);for(let y=1;y<=ce;y+=1){const N=y/ce;j.push({re:K+N*(n-K),im:Y+N*(c-Y)})}return{samples:j,stoppedBeforePole:!1,minDistToPole:o}}let xt=null;function fn(){if(xt)return xt;const n=[],c=700;for(let m=0;m<=c;m+=1)n.push(35*m/c);const r=[14.1347251417,21.0220396388,25.0108575801,30.4248761259,32.9350615877];for(const m of r)n.push(m);n.sort((m,s)=>m-s);const $=[];for(let m=0;m<n.length;m+=1){if(m>0&&Math.abs(n[m]-n[m-1])<1e-7)continue;const s=n[m],o=He(.5,s),l=at(.5,s);!o&&!l||$.push({t:s,zeta:o,removed:l,absZeta:o?Math.hypot(o.re,o.im):null,absRemoved:l?Math.hypot(l.re,l.im):null})}return xt=$,$}const pn={"-":"⁻",0:"⁰",1:"¹",2:"²",3:"³",4:"⁴",5:"⁵",6:"⁶",7:"⁷",8:"⁸",9:"⁹"};function qt(n){return String(n).split("").map(c=>pn[c]??c).join("")}function Ee(n,c=5){if(!Number.isFinite(n))return"—";const r=Math.abs(n);if(r===0)return 0 .toFixed(c);const $=n<0?"−":"";if(r>=1e5||r>0&&r<1e-4){const m=Math.floor(Math.log10(r)),s=(r/Math.pow(10,m)).toFixed(2);return`${$}${s} × 10${qt(m)}`}return`${$}${r.toFixed(c)}`}function me(n,c=5){if(!n||!Number.isFinite(n.re)||!Number.isFinite(n.im))return"—";const r=Math.abs(n.re)<5e-13?0:n.re,$=Math.abs(n.im)<5e-13?0:n.im,m=Ee(r,c),s=$<0?" − ":" + ",o=Ee(Math.abs($),c);return`${m}${s}${o}i`}function Ae(n){if(n===null||!Number.isFinite(n))return"—";if(n===0)return"0（倍精度で一致）";if(n<1e-4){const c=Math.floor(Math.log10(n));return`${(n/Math.pow(10,c)).toFixed(2)} × 10${qt(c)}`}return n.toFixed(6)}function At(n){if(!n)return"—";if(Math.hypot(n.re,n.im)<1e-9)return"未定義扱い（|w| < 10⁻⁹；零点そのものでは偏角は定義不可）";const r=Math.atan2(n.im,n.re),$=r*180/Math.PI,m=r<0?"−":"",s=$<0?"−":"";return`${m}${Math.abs(r).toFixed(3)} rad（${s}${Math.abs($).toFixed(1)}°）`}function ze(n){if(Math.abs(n)<1e-9)return"0";const c=n<0?"−":"",r=Math.abs(n);return Math.abs(r-Math.round(r))<1e-6?`${c}${Math.round(r)}`:Math.abs(r*10-Math.round(r*10))<1e-5?`${c}${r.toFixed(1)}`:`${c}${r.toFixed(2)}`}function Ke(n,c,r){const $=c-n;if($<=0||!Number.isFinite($))return[0];const m=$/Math.max(2,r-1),s=Math.pow(10,Math.floor(Math.log10(m))),o=m/s;let l;o<=1.2?l=1*s:o<=2.2?l=2*s:o<=3.5?l=2.5*s:o<=7?l=5*s:l=10*s;const z=Math.ceil(n/l-1e-9)*l,j=[];for(let k=z;k<=c+l*1e-6;k+=l){const F=Math.abs(k)<l*1e-6?0:Number(k.toFixed(6));j.push(F)}return j}function ue(n,c,r){if(n.length===0)return"";const $=[];let m=!1;for(let s=0;s<n.length;s+=1){const o=n[s];if(!Number.isFinite(o.x)||!Number.isFinite(o.y)){m=!1;continue}const l=c(o.x),z=r(o.y);if(!Number.isFinite(l)||!Number.isFinite(z)){m=!1;continue}$.push(`${m?"L":"M"} ${l.toFixed(1)} ${z.toFixed(1)}`),m=!0}return $.join(" ")}function xn(n){const[c,r]=p.useState(()=>typeof window<"u"?window.innerWidth<500:!1);return p.useEffect(()=>{const $=n.current;if(!$)return;const m=o=>{o>0&&r(o<460)};if(m($.getBoundingClientRect().width),typeof ResizeObserver>"u"){const o=()=>m($.getBoundingClientRect().width);return window.addEventListener("resize",o),()=>window.removeEventListener("resize",o)}const s=new ResizeObserver(o=>{for(const l of o)m(l.contentRect.width)});return s.observe($),()=>s.disconnect()},[n]),c}function te(n,c,r){return Math.max(c,Math.min(r,n))}function un(){const n=p.useId(),c=p.useRef(null),r=xn(c),[$,m]=p.useState("detour"),[s,o]=p.useState("zeta"),[l,z]=p.useState("phase"),[j,k]=p.useState(!0),[F,I]=p.useState(.5),[D,A]=p.useState(0),[E,ce]=p.useState("upper"),[K,Y]=p.useState("near"),[y,N]=p.useState(1),ne=p.useRef(null),J=p.useRef(null),fe=p.useRef(!1),[v,pe]=p.useState(4),[O,st]=p.useState("both"),zt=p.useRef(null),[B,Ze]=p.useState(14.1347251417),_t=p.useRef(null),rt=p.useRef(!1),it=p.useCallback(t=>{const a=Math.abs(t);Y(d=>a>15.8?"wide":a>2.4&&d==="near"?"mid":d)},[]),qe=p.useCallback((t,a,d)=>{const g=te(t,Qe,Je),_=te(a,et,tt);I(g),A(_),N(1),d?Y(d):it(_)},[it]),H=p.useMemo(()=>{var t;return((t=Dt.find(a=>a.id===K))==null?void 0:t.tLimit)??2.5},[K]),h=p.useMemo(()=>r?{W:320,H:280,padL:46,padR:14,padT:24,padB:42,tickFs:11,labelFs:11.5}:{W:440,H:360,padL:54,padR:18,padT:26,padB:44,tickFs:11.5,labelFs:12},[r]),se=h.W-h.padL-h.padR,q=h.H-h.padT-h.padB,Ce=0,ct=1.65,T=p.useCallback(t=>h.padL+(t-Ce)/(ct-Ce)*se,[h.padL,se]),U=p.useCallback(t=>h.padT+(H-t)/(2*H)*q,[h.padT,q,H]);p.useEffect(()=>{if($!=="detour"||l==="none")return;const t=ne.current;if(!t)return;const a=t.getContext("2d");if(!a)return;const d=window.requestAnimationFrame(()=>{(t.width!==128||t.height!==128)&&(t.width=128,t.height=128);const _=Wt(`detour-${K}`,128,Ce,ct,-H,H),M=a.createImageData(128,128),P=M.data,R=s==="zeta"?_.re:_.regRe,S=s==="zeta"?_.im:_.regIm;let W=0;for(let G=0;G<16384;G+=1){const[L,oe,xe]=Lt(R[G],S[G],l);P[W]=L,P[W+1]=oe,P[W+2]=xe,P[W+3]=255,W+=4}a.putImageData(M,0,0)});return()=>window.cancelAnimationFrame(d)},[$,l,K,H,s]);const Be=p.useCallback((t,a)=>{const d=J.current;if(!d)return;const g=d.getBoundingClientRect();if(g.width<=0||g.height<=0)return;const _=(t-g.left)/g.width*h.W,M=(a-g.top)/g.height*h.H,P=te((_-h.padL)/se,0,1),R=te((M-h.padT)/q,0,1),S=Ce+P*(ct-Ce),W=H-R*(2*H),G=te(Math.round(S*100)/100,Qe,Je),L=H<=3?.05:.1,oe=te(Math.round(W/L)*L,et,tt);I(G),A(Number(oe.toFixed(4))),N(1)},[h.W,h.H,h.padL,h.padT,se,q,H]),Bt=p.useCallback(t=>{fe.current=!0,t.currentTarget.setPointerCapture(t.pointerId),Be(t.clientX,t.clientY)},[Be]),Xt=p.useCallback(t=>{fe.current&&Be(t.clientX,t.clientY)},[Be]),bt=p.useCallback(t=>{fe.current=!1,t.currentTarget.hasPointerCapture(t.pointerId)&&t.currentTarget.releasePointerCapture(t.pointerId)},[]),V=p.useMemo(()=>hn(F,D,E),[F,D,E]),ve=p.useMemo(()=>{const t=V.samples.length-1;return te(Math.round(y*t),0,t)},[V.samples.length,y]),Z=p.useMemo(()=>V.samples[ve]??{re:he,im:0},[V.samples,ve]),lt=V.stoppedBeforePole&&ve===V.samples.length-1,Gt=Math.abs(D)>H+1e-9,ee=p.useMemo(()=>Te(Z.re,Z.im),[Z.re,Z.im]),x=p.useMemo(()=>{const t=V.samples.map(w=>s==="zeta"?Math.hypot(w.re-1,w.im)<gt?null:He(w.re,w.im):at(w.re,w.im)),a=s==="zeta"?ee.emZeta:ee.emRemoved;let d=0,g=0,_=0,M=0,P=!1;const R=(w,Le)=>{!Number.isFinite(w)||!Number.isFinite(Le)||(P=!0,w<d&&(d=w),w>g&&(g=w),Le<_&&(_=Le),Le>M&&(M=Le))};for(const w of t)w&&R(w.re,w.im);a&&R(a.re,a.im),s==="removed"&&V.stoppedBeforePole&&R(1,0),P||(d=-3,g=3,_=-3,M=3);const S=.5*(d+g),W=.5*(_+M),G=Math.max(g-d,M-_,1.4)*1.24,L=r?{W:320,H:280,padL:48,padR:14,padT:22,padB:42,tickFs:11,labelFs:11.5}:{W:380,H:360,padL:52,padR:18,padT:24,padB:44,tickFs:11.5,labelFs:12},oe=L.W-L.padL-L.padR,xe=L.H-L.padT-L.padB,Re=Math.min(oe,xe)/G,je=oe/(2*Re),Pe=xe/(2*Re),Se=S-je,Ue=S+je,ft=W-Pe,Ve=W+Pe,we=w=>L.padL+(w-Se)*Re,be=w=>L.padT+(Ve-w)*Re,ye=t.map(w=>w&&Number.isFinite(w.re)&&Number.isFinite(w.im)?{x:w.re,y:w.im}:{x:Number.NaN,y:Number.NaN}),ae=ye.slice(0,ve+1),ke=Ke(Se,Ue,r?4:5),ie=Ke(ft,Ve,r?4:5);return{dims:L,plotW:oe,plotH:xe,mapX:we,mapY:be,fullPath:ue(ye,we,be),reachedPath:ue(ae,we,be),startVal:t[0]??null,activeVal:a,xTicks:ke,yTicks:ie}},[V,s,ee,ve,r]),vt=p.useMemo(()=>{const t=[];for(let a=-3;a<=3;a+=1){if(a===0)continue;const d=a*ut;Math.abs(d)<=H-.15&&t.push({k:a,t:d})}return t},[H]),f=p.useMemo(()=>{if(r)return{W:306,H:308,padL:44,padR:16,padT:22,padB:40,plotSize:246,tickFs:11,labelFs:11.5};const t=336,a=52,d=20,g=24,_=44;return{W:a+t+d,H:g+t+_,padL:a,padR:d,padT:g,padB:_,plotSize:t,tickFs:11.5,labelFs:12}},[r]),Me=f.plotSize/(Pt-pt),C=p.useCallback(t=>f.padL+(t-pt)*Me,[f.padL,Me]),X=p.useCallback(t=>f.padT+(St-t)*Me,[f.padT,Me]);p.useEffect(()=>{if($!=="chain"||l==="none")return;const t=zt.current;if(!t)return;const a=t.getContext("2d");if(!a)return;const d=window.requestAnimationFrame(()=>{(t.width!==128||t.height!==128)&&(t.width=128,t.height=128);const _=Wt("chain-zoom",128,pt,Pt,on,St),M=a.createImageData(128,128),P=M.data,R=s==="zeta"?_.re:_.regRe,S=s==="zeta"?_.im:_.regIm;let W=0;for(let G=0;G<16384;G+=1){const[L,oe,xe]=Lt(R[G],S[G],l);P[W]=L,P[W+1]=oe,P[W+2]=xe,P[W+3]=255,W+=4}a.putImageData(M,0,0)});return()=>window.cancelAnimationFrame(d)},[$,l,s]);const Q=Ie[v],le=We[v],_e=p.useMemo(()=>Te(Q.re,Q.im),[Q.re,Q.im]),Xe=p.useMemo(()=>Te(le.re,le.im),[le.re,le.im]),Ge=p.useMemo(()=>Te(.5,0),[]),De=p.useMemo(()=>fn(),[]),re=p.useMemo(()=>Te(.5,B),[B]),Yt=p.useMemo(()=>nt.map(t=>({...t,evalRes:Te(.5,t.t)})),[]),b=p.useMemo(()=>r?{W:320,H:248,padL:44,padR:14,padT:26,padB:40,tickFs:11,labelFs:11.5}:{W:440,H:310,padL:52,padR:18,padT:28,padB:44,tickFs:11.5,labelFs:12},[r]),ge=b.W-b.padL-b.padR,de=b.H-b.padT-b.padB,$e=p.useMemo(()=>{let t=1;for(const R of De){const S=s==="zeta"?R.absZeta:R.absRemoved;S!==null&&Number.isFinite(S)&&S>t&&(t=S)}const a=Math.ceil(t*1.12/(s==="zeta"?1:20))*(s==="zeta"?1:20),d=R=>b.padL+R/35*ge,g=R=>b.padT+(1-R/a)*de,_=De.map(R=>{const S=s==="zeta"?R.absZeta:R.absRemoved;return S!==null&&Number.isFinite(S)?{x:R.t,y:S}:{x:R.t,y:Number.NaN}}),M=r?[0,10,20,30]:[0,5,10,15,20,25,30,35],P=Ke(0,a,r?4:5);return{yMax:a,mapX:d,mapY:g,curvePath:ue(_,d,g),xTicks:M,yTicks:P}},[De,s,b.padL,b.padT,ge,de,r]),Ye=p.useCallback(t=>{const a=_t.current;if(!a)return;const d=a.getBoundingClientRect();if(d.width<=0)return;const g=(t-d.left)/d.width*b.W,_=te((g-b.padL)/ge,0,1),M=Math.round(_*35*20)/20;Ze(te(M,0,35))},[b.W,b.padL,ge]),Ut=p.useCallback(t=>{rt.current=!0,t.currentTarget.setPointerCapture(t.pointerId),Ye(t.clientX)},[Ye]),Vt=p.useCallback(t=>{rt.current&&Ye(t.clientX)},[Ye]),jt=p.useCallback(t=>{rt.current=!1,t.currentTarget.hasPointerCapture(t.pointerId)&&t.currentTarget.releasePointerCapture(t.pointerId)},[]),u=p.useMemo(()=>{const t=r?{W:320,H:256,padL:46,padR:14,padT:22,padB:40,tickFs:11,labelFs:11.5}:{W:380,H:310,padL:52,padR:18,padT:24,padB:44,tickFs:11.5,labelFs:12},a=t.W-t.padL-t.padR,d=t.H-t.padT-t.padB,g=[],_=[],M=[];let P=0,R=0,S=0,W=0;const G=Math.max(0,B-5);for(const ae of De){const ke=s==="zeta"?ae.zeta:ae.removed;if(!ke||!Number.isFinite(ke.re)||!Number.isFinite(ke.im)){const w={x:Number.NaN,y:Number.NaN};g.push(w),ae.t<=B+1e-6&&_.push(w),ae.t>=G&&ae.t<=B+1e-6&&M.push(w);continue}const ie={x:ke.re,y:ke.im};g.push(ie),ae.t<=B+1e-6&&_.push(ie),ae.t>=G&&ae.t<=B+1e-6&&M.push(ie),ie.x<P&&(P=ie.x),ie.x>R&&(R=ie.x),ie.y<S&&(S=ie.y),ie.y>W&&(W=ie.y)}const L=s==="zeta"?re.emZeta:re.emRemoved;L&&Number.isFinite(L.re)&&Number.isFinite(L.im)&&(_.push({x:L.re,y:L.im}),M.push({x:L.re,y:L.im}));const oe=.5*(P+R),xe=.5*(S+W),Re=Math.max(R-P,W-S,2)*1.16,je=Math.min(a,d)/Re,Pe=a/(2*je),Se=d/(2*je),Ue=oe-Pe,ft=oe+Pe,Ve=xe-Se,we=xe+Se,be=ae=>t.padL+(ae-Ue)*je,ye=ae=>t.padT+(we-ae)*je;return{dims:t,plotW:a,plotH:d,mapX:be,mapY:ye,allPath:ue(g,be,ye),upToPath:ue(_,be,ye),recentPath:ue(M,be,ye),activeVal:L,xTicks:Ke(Ue,ft,r?4:5),yTicks:Ke(Ve,we,r?4:5)}},[De,B,s,re,r]),yt=p.useMemo(()=>{if($==="detour")return ee.isPole?{tone:"is-warn",text:s==="zeta"?"s = 1：1 位の極（ζ(1) は未定義・発散）":"s = 1：除去可能特異点 (s − 1)ζ(s) → 1"}:lt?{tone:"is-warn",text:s==="zeta"?"目標 s = 1（極）の手前 0.02 で停止：実測点 γ(1) の有限値を表示中（ζ(1) は未定義）":"目標 s = 1（極）の手前 0.02 で停止：実測点 γ(1) を表示中（s = 1 での延長値は 1）"}:ee.etaUnavailableReason==="removable"?{tone:"is-amber",text:"分母 |1 − 2¹⁻ˢ| < 10⁻⁵：η 商の除算を保留・ζ(s) は正則（EM 評価のみ）"}:Math.abs(Z.re-1)<1e-6?{tone:"is-info",text:"Re(s) = 1：収束境界線上（s ≠ 1 は正則）"}:Math.abs(Z.re-.5)<1e-6?{tone:"is-info",text:"Re(s) = 1/2：臨界線上（一意的解析接続）"}:Z.re>1?{tone:"is-ok",text:"Re(s) > 1：ディリクレ級数収束域"}:{tone:"is-info",text:"0 < Re(s) < 1：臨界帯内部"};if($==="chain")return{tone:v===4?"is-ok":"is-info",text:v===4?"ステップ 4/4：上下の円板鎖が臨界線上の点 s = 0.5 で合流":`ステップ ${v}/4：全円板 r < min(σ, |c − 1|) で Ω₊ 内に保持`};const t=nt.find(a=>Math.abs(B-a.t)<.03);return t?{tone:"is-ok",text:`第 ${t.index} 非自明零点付近（t ≈ ${t.t.toFixed(4)}）：原点近傍を観測中`}:{tone:"is-info",text:`臨界線上の点 s = 0.5 + ${B.toFixed(2)}i を観測中`}},[$,ee,lt,s,Z,v,B]),$t=p.useMemo(()=>v===0?{evalObj:_e,desc:"出発円板の中心 D₀（s = 1.50）"}:v===4?{evalObj:Ge,desc:"合流終点 D₄（s = 0.50）"}:O==="lower"?{evalObj:Xe,desc:`現在ステップ下側中心 ${le.label}（${le.re.toFixed(2)} − ${Math.abs(le.im).toFixed(2)}i）`}:O==="upper"?{evalObj:_e,desc:`現在ステップ上側中心 ${Q.label}（${Q.re.toFixed(2)} + ${Q.im.toFixed(2)}i）`}:{evalObj:_e,desc:`現在ステップ上側中心 ${Q.label}（${Q.re.toFixed(2)} + ${Q.im.toFixed(2)}i；下側中心は共役）`},[v,O,_e,Xe,Ge,Q,le]),ot=p.useMemo(()=>$==="detour"?ee:$==="chain"?$t.evalObj:re,[$,ee,$t.evalObj,re]),kt=`${n}-detour-clip`,Nt=`${n}-traj-clip`,Mt=`${n}-chain-clip`,Rt=`${n}-crit-left-clip`,wt=`${n}-crit-right-clip`,Qt=[0,.5,1,1.5],Ft=p.useMemo(()=>H<=3?[-2,-1,0,1,2]:H<=16?r?[-15,-7.5,0,7.5,15]:[-15,-10,-5,0,5,10,15]:r?[-30,-15,0,15,30]:[-30,-20,-10,0,10,20,30],[H,r]),Ot=p.useMemo(()=>ue(V.samples.map(t=>({x:t.re,y:t.im})),T,U),[V.samples,T,U]),Jt=p.useMemo(()=>ue(V.samples.slice(0,ve+1).map(t=>({x:t.re,y:t.im})),T,U),[V.samples,ve,T,U]),mt=p.useMemo(()=>`s = ${Z.re.toFixed(2)}${Z.im<0?"−":"+"}${Math.abs(Z.im).toFixed(2)}i`,[Z]),dt=p.useMemo(()=>{const t=T(Z.re),a=U(Z.im),d=Math.ceil(mt.length*h.tickFs*.68)+8,g=h.padL+6,_=h.padL+se-6,M=_-(t+10),P=t-10-g,R=M>=d?!1:P>=d?!0:P>M,S=a<h.padT+30,W=R?te(t-10,Math.min(_,g+d),_):te(t+10,g,Math.max(g,_-d)),G=te(S?a+18:a-10,h.padT+14,h.padT+q-8);return{lx:W,ly:G,anchor:R?"end":"start"}},[Z,mt,T,U,h.padL,h.padT,h.tickFs,se,q]),ht=(t,a)=>{if(!j)return null;const d=s==="removed",g=d?t.emRemoved:t.emZeta,_=d?t.etaRemoved:t.etaZeta,M=d?t.diffRemoved:t.diffZeta;return e.jsxs("div",{className:"zcf-compare-box",role:"region","aria-label":"2通りの表示の独立数値比較",children:[e.jsxs("h5",{className:"zcf-compare-title",children:["2通りの解析接続表示の独立比較（",a,"）"]}),e.jsxs("p",{className:"zcf-compare-note",children:["積分表示"," ",e.jsx(i,{tex:"\\frac{s}{s-1} - s\\int_1^\\infty \\frac{\\{x\\}}{x^{s+1}}\\,dx"})," ","に対応する値は、同じ解析接続を",e.jsx("strong",{children:"オイラー＝マクローリン（EM）型"}),"で高精度評価した値（単純な積分の打ち切りではない）を用い、独立した交代ゼータ商"," ",e.jsx(i,{tex:"\\frac{\\eta(s)}{1 - 2^{1-s}}"})," と数値比較しています。",d&&e.jsxs(e.Fragment,{children:[" ","除去可能特異点版では正則部"," ",e.jsx(i,{tex:"g(s) = \\zeta(s) - \\frac{1}{s-1}"})," を用いて"," ",e.jsx(i,{tex:"(s - 1)\\zeta(s) = 1 + (s - 1)g(s)"})," を評価しています。"]})]}),e.jsxs("dl",{className:"zcf-readout-list",children:[e.jsxs("div",{className:"zcf-readout-row",children:[e.jsx("dt",{className:"zcf-readout-key",children:d?e.jsxs(e.Fragment,{children:["EM 評価による ",e.jsx(i,{tex:"(s - 1)\\zeta(s) = 1 + (s - 1)g(s)"})]}):e.jsxs(e.Fragment,{children:["EM 評価による ",e.jsx(i,{tex:"\\zeta(s)"})]})}),e.jsx("dd",{className:`zcf-readout-val${t.isPole&&!d?" is-pole":" is-accent"}`,children:t.isPole&&!d?"未定義（1 位の極・発散）":me(g,6)})]}),e.jsxs("div",{className:"zcf-readout-row",children:[e.jsx("dt",{className:"zcf-readout-key",children:d?e.jsxs(e.Fragment,{children:["交代ゼータ商による ",e.jsx(i,{tex:"(s - 1)\\frac{\\eta(s)}{1 - 2^{1-s}}"})]}):e.jsxs(e.Fragment,{children:["交代ゼータ商 ",e.jsx(i,{tex:"\\frac{\\eta(s)}{1 - 2^{1-s}}"})]})}),e.jsx("dd",{className:`zcf-readout-val${t.etaUnavailableReason!=="none"?" is-amber":" is-teal"}`,children:t.etaUnavailableReason==="pole"?"未定義（s = 1 は極・分母 0）":t.etaUnavailableReason==="removable"?e.jsxs(e.Fragment,{children:["除算保留（",e.jsx(i,{tex:"\\lvert 1 - 2^{1-s}\\rvert < 10^{-5}"}),"）"]}):me(_,6)})]}),e.jsxs("div",{className:"zcf-readout-row",children:[e.jsx("dt",{className:"zcf-readout-key",children:"両表示の絶対差"}),e.jsx("dd",{className:"zcf-readout-val",children:t.etaUnavailableReason==="pole"?"—（極のため比較対象外）":t.etaUnavailableReason==="removable"?"—（η 商の除算保留のため比較対象外）":Ae(M)})]})]}),t.etaUnavailableReason==="removable"&&e.jsxs("div",{className:"zcf-insight-box is-amber",children:[e.jsx("strong",{children:"見かけの特異点付近での除算保留："}),"交代ゼータ商が厳密に ",e.jsx(i,{tex:"0/0"})," の不定形となるのは点"," ",e.jsx(i,{tex:"s = 1 + \\frac{2\\pi i k}{\\log 2}\\ (k \\ne 0)"})," ","そのものだけです。現在の点では分母"," ",e.jsx(i,{tex:"\\lvert 1 - 2^{1-s}\\rvert \\approx"})," ",e.jsx("span",{className:"zcf-mono",children:Ae(t.denomAbs)}),"（",e.jsx(i,{tex:"< 10^{-5}"}),"）と極めて小さいため、数値桁落ちを避けて交代ゼータ商の除算を保留しています。",e.jsx(i,{tex:"\\zeta(s)"})," 自体は正則で有限値をとるため、オイラー＝マクローリン（EM）評価のみを表示しています。"]})]})};return e.jsxs("section",{ref:c,className:"zcf-fig","aria-label":"対話型図解 8.1：特異点 s = 1 の迂回と半平面 Re(s) > 0 への ζ(s) の一意的解析接続",children:[e.jsxs("div",{className:"zcf-fig-head",children:[e.jsxs("h4",{className:"zcf-fig-title",children:["対話型図解 8.1：特異点 ",e.jsx(i,{tex:"s = 1"})," の迂回と半平面"," ",e.jsx(i,{tex:"\\operatorname{Re}(s) > 0"})," への ",e.jsx(i,{tex:"\\zeta(s)"})," の一意的解析接続"]}),e.jsxs("p",{className:"zcf-fig-sub",children:["実軸上では ",e.jsx(i,{tex:"s = 1"})," の極に分断されていた"," ",e.jsx(i,{tex:"\\zeta(s)"})," が、穿孔半平面"," ",e.jsx(i,{tex:"\\Omega_+ = \\{\\operatorname{Re}(s) > 0\\} \\setminus \\{1\\}"})," ","では 1 点の穴を迂回して連続に繋がり、一致の定理によって臨界帯"," ",e.jsx(i,{tex:"0 < \\operatorname{Re}(s) < 1"})," 上の値がただ 1 通りに確定する仕組みを 3 つの視点から観察できます。"]})]}),e.jsxs("div",{className:"zcf-toolbar",children:[e.jsxs("div",{className:"zcf-segmented",role:"tablist","aria-label":"観察モードの切り替え",children:[e.jsx("button",{type:"button",role:"tab","aria-selected":$==="detour",className:`zcf-segmented-btn${$==="detour"?" is-active":""}`,onClick:()=>m("detour"),children:"特異点迂回パス"}),e.jsx("button",{type:"button",role:"tab","aria-selected":$==="chain",className:`zcf-segmented-btn${$==="chain"?" is-active":""}`,onClick:()=>m("chain"),children:"小円板の鎖（一致の定理）"}),e.jsx("button",{type:"button",role:"tab","aria-selected":$==="critical",className:`zcf-segmented-btn${$==="critical"?" is-active":""}`,onClick:()=>m("critical"),children:"臨界線プロファイル"})]}),e.jsx("span",{className:`zcf-status-pill ${yt.tone}`,children:yt.text})]}),e.jsxs("div",{className:"zcf-option-bar",children:[e.jsxs("div",{className:"zcf-option-group",role:"group","aria-label":"表示する関数の切り替え",children:[e.jsx("span",{className:"zcf-option-label",children:"表示関数："}),e.jsx("button",{type:"button",className:`zcf-chip-btn${s==="zeta"?" is-active":""}`,"aria-pressed":s==="zeta",onClick:()=>o("zeta"),children:e.jsx(i,{tex:"\\zeta(s)"})}),e.jsxs("button",{type:"button",className:`zcf-chip-btn${s==="removed"?" is-active":""}`,"aria-pressed":s==="removed",onClick:()=>o("removed"),children:["除去可能特異点版 ",e.jsx(i,{tex:"(s - 1)\\zeta(s)"})]})]}),$!=="critical"&&e.jsxs("div",{className:"zcf-option-group",role:"group","aria-label":"複素平面の背景マップ切り替え",children:[e.jsx("span",{className:"zcf-option-label",children:"背景："}),e.jsx("button",{type:"button",className:`zcf-chip-btn is-sm${l==="phase"?" is-active":""}`,"aria-pressed":l==="phase",onClick:()=>z("phase"),children:"色相＋等高線"}),e.jsxs("button",{type:"button",className:`zcf-chip-btn is-sm${l==="logabs"?" is-active":""}`,"aria-pressed":l==="logabs",onClick:()=>z("logabs"),children:["絶対値 ",e.jsx(i,{tex:"\\log\\lvert f\\rvert"})]}),e.jsx("button",{type:"button",className:`zcf-chip-btn is-sm${l==="none"?" is-active":""}`,"aria-pressed":l==="none",onClick:()=>z("none"),children:"オフ"})]}),e.jsxs("label",{className:"zcf-toggle-row",htmlFor:`${n}-compare-toggle`,children:[e.jsx("input",{id:`${n}-compare-toggle`,type:"checkbox",className:"zcf-toggle-check",checked:j,onChange:t=>k(t.target.checked)}),e.jsxs("span",{children:[e.jsx(i,{tex:"\\eta(s)"})," 商とオイラー＝マクローリン（EM）評価を比較表示"]})]})]}),$==="detour"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"zcf-panels-grid",children:[e.jsxs("div",{className:"zcf-plot-card",children:[e.jsxs("div",{className:"zcf-plot-head",children:[e.jsxs("span",{className:"zcf-plot-heading",children:["複素 ",e.jsx(i,{tex:"s"})," 平面（",e.jsx(i,{tex:"\\Omega_+"}),"：タップ・ドラッグで目標点設定）"]}),e.jsxs("span",{className:"zcf-plot-note",children:[E==="upper"?"上側から回る（反時計回り）":"下側から回る（時計回り）","・",e.jsx(i,{tex:"s_0 = 1.5"})," 出発"]})]}),e.jsxs("div",{className:"zcf-stage-wrap",children:[l!=="none"&&e.jsx("canvas",{ref:ne,className:"zcf-stage-canvas",style:{left:`${h.padL/h.W*100}%`,top:`${h.padT/h.H*100}%`,width:`${se/h.W*100}%`,height:`${q/h.H*100}%`},"aria-hidden":"true"}),e.jsxs("svg",{ref:J,className:"zcf-svg is-interactive",viewBox:`0 0 ${h.W} ${h.H}`,role:"img","aria-label":"複素 s 平面上の領域 Ω₊、臨界帯、臨界線、極 s = 1、および特異点迂回パス。タップまたはドラッグで目標点を設定できます",onPointerDown:Bt,onPointerMove:Xt,onPointerUp:bt,onPointerCancel:bt,children:[e.jsx("defs",{children:e.jsx("clipPath",{id:kt,children:e.jsx("rect",{x:h.padL,y:h.padT,width:se,height:q})})}),l==="none"&&e.jsx("rect",{x:h.padL,y:h.padT,width:se,height:q,fill:"var(--bg-sub)"}),e.jsxs("g",{clipPath:`url(#${kt})`,children:[l==="none"&&e.jsx("rect",{x:T(0),y:h.padT,width:T(1)-T(0),height:q,fill:"var(--zcf-strip-tint)"}),l==="none"&&Ft.map(t=>e.jsx("line",{x1:h.padL,y1:U(t),x2:h.padL+se,y2:U(t),stroke:"var(--zcf-grid)",strokeWidth:"1"},`dyg-${t}`)),e.jsx("line",{x1:h.padL,y1:U(0),x2:h.padL+se,y2:U(0),stroke:l==="none"?"var(--zcf-axis)":"rgba(255,255,255,0.75)",strokeWidth:"1.2"}),e.jsx("line",{x1:T(.5),y1:h.padT,x2:T(.5),y2:h.padT+q,stroke:"rgba(255,255,255,0.72)",strokeWidth:"3.2",strokeDasharray:"6,4"}),e.jsx("line",{x1:T(.5),y1:h.padT,x2:T(.5),y2:h.padT+q,stroke:"var(--zcf-critical)",strokeWidth:"1.8",strokeDasharray:"6,4"}),e.jsx("line",{x1:T(1),y1:h.padT,x2:T(1),y2:h.padT+q,stroke:"rgba(255,255,255,0.78)",strokeWidth:"3.2"}),e.jsx("line",{x1:T(1),y1:h.padT,x2:T(1),y2:h.padT+q,stroke:"var(--zcf-boundary)",strokeWidth:"1.7",strokeDasharray:"4,3"}),vt.map(t=>{const a=T(1),d=U(t.t);return e.jsx("g",{children:e.jsx("polygon",{points:`${a},${d-5} ${a+5},${d} ${a},${d+5} ${a-5},${d}`,fill:"var(--zcf-critical)",stroke:"#FFFFFF",strokeWidth:"1.3"})},`indet-${t.k}`)}),e.jsx("path",{d:Ot,fill:"none",stroke:"rgba(255,255,255,0.88)",strokeWidth:"4.6",strokeLinecap:"round",strokeLinejoin:"round"}),e.jsx("path",{d:Ot,fill:"none",stroke:E==="upper"?"var(--zcf-upper)":"var(--zcf-lower)",strokeWidth:"2.2",strokeDasharray:"5,4",strokeLinecap:"round",strokeLinejoin:"round"}),e.jsx("path",{d:Jt,fill:"none",stroke:E==="upper"?"var(--zcf-upper)":"var(--zcf-lower)",strokeWidth:"2.8",strokeLinecap:"round",strokeLinejoin:"round"}),e.jsxs("g",{transform:`translate(${T(1)}, ${U(0)})`,children:[e.jsx("circle",{r:"7",fill:"var(--zcf-pole-halo)",stroke:"#FFFFFF",strokeWidth:"1.2"}),e.jsx("line",{x1:"-4.5",y1:"-4.5",x2:"4.5",y2:"4.5",stroke:"var(--zcf-pole)",strokeWidth:"2.4",strokeLinecap:"round"}),e.jsx("line",{x1:"4.5",y1:"-4.5",x2:"-4.5",y2:"4.5",stroke:"var(--zcf-pole)",strokeWidth:"2.4",strokeLinecap:"round"})]}),e.jsx("circle",{cx:T(he),cy:U(0),r:"4.8",fill:"var(--zcf-lower)",stroke:"#FFFFFF",strokeWidth:"1.8"}),Math.abs(D)<=H&&e.jsx("circle",{cx:T(F),cy:U(D),r:"5.6",fill:"none",stroke:"#FFFFFF",strokeWidth:"2.6"}),Math.abs(D)<=H&&e.jsx("circle",{cx:T(F),cy:U(D),r:"5.6",fill:"none",stroke:"var(--zcf-upper)",strokeWidth:"1.6"}),Math.abs(Z.im)<=H&&e.jsx("circle",{cx:T(Z.re),cy:U(Z.im),r:"5.5",fill:ee.isPole?"var(--zcf-pole)":"var(--accent)",stroke:"#FFFFFF",strokeWidth:"2"}),Math.abs(Z.im)<=H&&e.jsx("text",{x:dt.lx,y:dt.ly,textAnchor:dt.anchor,fontSize:h.tickFs,fontWeight:"700",fill:"var(--text-main)",stroke:"var(--bg-main)",strokeWidth:"3.4",paintOrder:"stroke",children:mt})]}),e.jsx("rect",{x:h.padL,y:h.padT,width:se,height:q,fill:"none",stroke:"var(--text-sub)",strokeWidth:"1.2"}),e.jsx("line",{x1:T(0),y1:h.padT-2,x2:T(1),y2:h.padT-2,stroke:"var(--accent)",strokeWidth:"3"}),e.jsx("text",{x:T(.5),y:h.padT-8,textAnchor:"middle",fontSize:h.tickFs-.5,fontWeight:"700",fill:"var(--zcf-critical)",children:"臨界帯・臨界線 1/2"}),e.jsx("text",{x:T(1),y:h.padT-8,textAnchor:"start",dx:"3",fontSize:h.tickFs-.5,fontWeight:"700",fill:"var(--zcf-boundary)",children:"Re=1"}),Qt.map(t=>{const a=T(t);return e.jsxs("g",{children:[e.jsx("line",{x1:a,y1:h.padT+q,x2:a,y2:h.padT+q+4,stroke:"var(--text-sub)",strokeWidth:"1.1"}),e.jsx("text",{x:a,y:h.padT+q+17,textAnchor:"middle",fontSize:h.tickFs,fill:"var(--text-sub)",children:ze(t)})]},`dxt-${t}`)}),Ft.map(t=>{const a=U(t);return e.jsxs("g",{children:[e.jsx("line",{x1:h.padL-4,y1:a,x2:h.padL,y2:a,stroke:"var(--text-sub)",strokeWidth:"1.1"}),e.jsx("text",{x:h.padL-7,y:a+4,textAnchor:"end",fontSize:h.tickFs,fill:"var(--text-sub)",children:ze(t)})]},`dyt-${t}`)}),e.jsx("text",{x:h.padL+se*.5,y:h.H-6,textAnchor:"middle",fontSize:h.labelFs,fill:"var(--text-sub)",children:"実部 σ = Re(s)"}),e.jsx("text",{x:14,y:h.padT+q*.5,textAnchor:"middle",fontSize:h.labelFs,fill:"var(--text-sub)",transform:`rotate(-90 14 ${h.padT+q*.5})`,children:"虚部 t = Im(s)"})]})]}),e.jsx("div",{className:"zcf-preset-row",style:{marginTop:8},children:Dt.map(t=>e.jsx("button",{type:"button",className:`zcf-chip-btn is-sm${K===t.id?" is-active":""}`,"aria-pressed":K===t.id,onClick:()=>Y(t.id),children:t.label},t.id))}),Gt&&e.jsxs("div",{className:"zcf-insight-box is-amber",style:{marginTop:8},children:["目標点（",e.jsxs("span",{className:"zcf-mono",children:["t = ",Ee(D,4)]}),"）は現在の表示枠（",e.jsx(i,{tex:`\\lvert t\\rvert \\le ${H}`}),"）の",D>0?"上側":"下側","枠外にあります。全体を見るにはズームを広げてください。"]}),l!=="none"&&e.jsx("div",{className:"zcf-color-legend","aria-label":"背景の色相と明度の凡例",children:l==="phase"?e.jsxs("div",{className:"zcf-bar-block",children:[e.jsxs("div",{className:"zcf-bar-label-row",children:[e.jsx("span",{children:"色相：偏角 arg f(s)"}),e.jsx("span",{children:"明度：暗 = 零点・白 = 極・等高線 = 2倍刻み"})]}),e.jsx("div",{className:"zcf-hue-bar"}),e.jsxs("div",{className:"zcf-bar-ticks",children:[e.jsx("span",{children:"0 (+実軸)"}),e.jsx("span",{children:"+π/2"}),e.jsx("span",{children:"±π (−実軸)"}),e.jsx("span",{children:"−π/2"}),e.jsx("span",{children:"0"})]})]}):e.jsxs("div",{className:"zcf-bar-block",children:[e.jsxs("div",{className:"zcf-bar-label-row",children:[e.jsx("span",{children:"明度：対数絶対値 log₂|f(s)|"}),e.jsx("span",{children:"等高線 = |f| が 2 倍ごとの輪"})]}),e.jsx("div",{className:"zcf-mag-bar"}),e.jsxs("div",{className:"zcf-bar-ticks",children:[e.jsx("span",{children:"零点 |f| → 0"}),e.jsx("span",{children:"|f| ≈ 1"}),e.jsx("span",{children:"極 |f| → ∞"})]})]})}),e.jsxs("div",{className:"zcf-legend",children:[e.jsxs("span",{className:"zcf-legend-item",children:[e.jsx("span",{className:"zcf-swatch-pole","aria-hidden":"true",children:"×"}),e.jsx("span",{children:"極 s = 1"})]}),e.jsxs("span",{className:"zcf-legend-item",children:[e.jsx("span",{className:"zcf-swatch-band","aria-hidden":"true"}),e.jsx("span",{children:"臨界帯 0 < Re < 1"})]}),e.jsxs("span",{className:"zcf-legend-item",children:[e.jsx("span",{className:"zcf-swatch-dashed",style:{color:"var(--zcf-critical)"},"aria-hidden":"true"}),e.jsx("span",{children:"臨界線 Re = 1/2"})]}),e.jsxs("span",{className:"zcf-legend-item",children:[e.jsx("span",{className:"zcf-swatch-dashed",style:{color:"var(--zcf-boundary)"},"aria-hidden":"true"}),e.jsx("span",{children:"収束境界 Re = 1"})]}),e.jsxs("span",{className:"zcf-legend-item",children:[e.jsx("span",{className:"zcf-swatch-dot",style:{backgroundColor:"var(--zcf-lower)"},"aria-hidden":"true"}),e.jsx("span",{children:"出発点 s₀ = 1.5"})]}),vt.length>0&&e.jsxs("span",{className:"zcf-legend-item",children:[e.jsx("span",{className:"zcf-swatch-dot",style:{backgroundColor:"var(--zcf-critical)",transform:"rotate(45deg)",borderRadius:1},"aria-hidden":"true"}),e.jsx("span",{children:"η 商不定点（可除）"})]})]})]}),e.jsxs("div",{className:"zcf-plot-card",children:[e.jsxs("div",{className:"zcf-plot-head",children:[e.jsxs("span",{className:"zcf-plot-heading",children:["経路に沿った"," ",s==="zeta"?e.jsx(i,{tex:"\\zeta(\\gamma(u))"}):e.jsx(i,{tex:"(\\gamma(u) - 1)\\zeta(\\gamma(u))"})," ","の複素軌跡"]}),e.jsx("span",{className:"zcf-plot-note",children:"縦横 1:1 スケール"})]}),e.jsxs("svg",{className:"zcf-svg",viewBox:`0 0 ${x.dims.W} ${x.dims.H}`,role:"img","aria-label":"迂回経路に沿った関数値の複素平面上の軌跡",children:[e.jsx("defs",{children:e.jsx("clipPath",{id:Nt,children:e.jsx("rect",{x:x.dims.padL,y:x.dims.padT,width:x.plotW,height:x.plotH})})}),e.jsx("rect",{x:x.dims.padL,y:x.dims.padT,width:x.plotW,height:x.plotH,fill:"var(--bg-sub)"}),x.xTicks.map(t=>{const a=x.mapX(t);return e.jsxs("g",{children:[e.jsx("line",{x1:a,y1:x.dims.padT,x2:a,y2:x.dims.padT+x.plotH,stroke:Math.abs(t)<1e-9?"var(--zcf-axis)":"var(--zcf-grid)",strokeWidth:Math.abs(t)<1e-9?1.2:1}),e.jsx("text",{x:a,y:x.dims.padT+x.plotH+17,textAnchor:"middle",fontSize:x.dims.tickFs,fill:"var(--text-sub)",children:ze(t)})]},`tx-${t}`)}),x.yTicks.map(t=>{const a=x.mapY(t);return e.jsxs("g",{children:[e.jsx("line",{x1:x.dims.padL,y1:a,x2:x.dims.padL+x.plotW,y2:a,stroke:Math.abs(t)<1e-9?"var(--zcf-axis)":"var(--zcf-grid)",strokeWidth:Math.abs(t)<1e-9?1.2:1}),e.jsx("text",{x:x.dims.padL-7,y:a+4,textAnchor:"end",fontSize:x.dims.tickFs,fill:"var(--text-sub)",children:ze(t)})]},`ty-${t}`)}),e.jsxs("g",{clipPath:`url(#${Nt})`,children:[e.jsx("circle",{cx:x.mapX(0),cy:x.mapY(0),r:"3.2",fill:"none",stroke:"var(--text-sub)",strokeWidth:"1.4"}),s==="removed"&&e.jsx("circle",{cx:x.mapX(1),cy:x.mapY(0),r:"4.5",fill:"none",stroke:"var(--zcf-pole)",strokeWidth:"1.6",strokeDasharray:"2,2"}),e.jsx("path",{d:x.fullPath,fill:"none",stroke:"var(--text-sub)",strokeOpacity:"0.4",strokeWidth:"1.6",strokeDasharray:"4,3"}),e.jsx("path",{d:x.reachedPath,fill:"none",stroke:E==="upper"?"var(--zcf-upper)":"var(--zcf-lower)",strokeWidth:"2.5",strokeLinejoin:"round"}),x.startVal&&e.jsx("circle",{cx:x.mapX(x.startVal.re),cy:x.mapY(x.startVal.im),r:"4.5",fill:"var(--zcf-lower)",stroke:"var(--bg-main)",strokeWidth:"1.5"}),x.activeVal&&e.jsx("circle",{cx:x.mapX(x.activeVal.re),cy:x.mapY(x.activeVal.im),r:"5.6",fill:"var(--accent)",stroke:"var(--bg-main)",strokeWidth:"1.8"})]}),e.jsx("rect",{x:x.dims.padL,y:x.dims.padT,width:x.plotW,height:x.plotH,fill:"none",stroke:"var(--text-sub)",strokeWidth:"1.2"}),e.jsx("text",{x:x.dims.padL+x.plotW*.5,y:x.dims.H-6,textAnchor:"middle",fontSize:x.dims.labelFs,fill:"var(--text-sub)",children:s==="zeta"?"Re ζ(γ(u))":"Re ((γ(u)−1)ζ(γ(u)))"}),e.jsx("text",{x:14,y:x.dims.padT+x.plotH*.5,textAnchor:"middle",fontSize:x.dims.labelFs,fill:"var(--text-sub)",transform:`rotate(-90 14 ${x.dims.padT+x.plotH*.5})`,children:s==="zeta"?"Im ζ(γ(u))":"Im ((γ(u)−1)ζ(γ(u)))"})]}),e.jsxs("div",{className:"zcf-legend",children:[e.jsxs("span",{className:"zcf-legend-item",children:[e.jsx("span",{className:"zcf-swatch-dot",style:{backgroundColor:"var(--zcf-lower)"},"aria-hidden":"true"}),e.jsx("span",{children:"出発点 f(1.5)"})]}),e.jsxs("span",{className:"zcf-legend-item",children:[e.jsx("span",{className:"zcf-swatch-dot",style:{backgroundColor:"var(--accent)"},"aria-hidden":"true"}),e.jsx("span",{children:"現在点 f(γ(u))"})]}),s==="removed"&&e.jsxs("span",{className:"zcf-legend-item",children:[e.jsx("span",{className:"zcf-swatch-dot",style:{backgroundColor:"transparent",border:"2px dashed var(--zcf-pole)"},"aria-hidden":"true"}),e.jsx("span",{children:"極限 1 + 0i (s → 1)"})]})]}),V.stoppedBeforePole&&e.jsxs("div",{className:"zcf-insight-box is-warn",children:[e.jsx("strong",{children:"極の手前での停止："}),"目標点 ",e.jsx(i,{tex:"s = 1"})," は 1 位の極のため領域"," ",e.jsx(i,{tex:"\\Omega_+"})," に含まれません。経路と上の軌跡は極の手前の実測点"," ",e.jsx(i,{tex:`\\gamma(1) = 1 ${E==="upper"?"+":"-"} 0.02i`}),"（",e.jsx(i,{tex:"\\lvert s - 1\\rvert = 0.02"}),"）で停止します。 軌跡・読み取り欄の有限値はあくまで実測点 ",e.jsx(i,{tex:"\\gamma(u)"})," の値であり、",e.jsx(i,{tex:"\\zeta(1)"})," の値ではありません（",e.jsx(i,{tex:"\\zeta(1)"})," は未定義・発散、正則に延長した"," ",e.jsx(i,{tex:"(s - 1)\\zeta(s)"})," の ",e.jsx(i,{tex:"s = 1"})," での値は参照マーカーの"," ",e.jsx(i,{tex:"1 + 0i"}),"）。"]})]})]}),e.jsxs("div",{className:"zcf-bottom-grid",children:[e.jsxs("div",{className:"zcf-card",children:[e.jsx("h5",{className:"zcf-card-title",children:"迂回パスと目標点の操作"}),e.jsxs("div",{className:"zcf-control-group",children:[e.jsxs("div",{className:"zcf-option-group",role:"group","aria-label":"迂回方向の選択",children:[e.jsx("span",{className:"zcf-option-label",children:"迂回方向："}),e.jsx("button",{type:"button",className:`zcf-chip-btn${E==="upper"?" is-active":""}`,"aria-pressed":E==="upper",onClick:()=>ce("upper"),children:"上側から回る（反時計回り）"}),e.jsx("button",{type:"button",className:`zcf-chip-btn${E==="lower"?" is-active":""}`,"aria-pressed":E==="lower",onClick:()=>ce("lower"),children:"下側から回る（時計回り）"})]}),e.jsxs("p",{className:"zcf-compare-note",style:{marginTop:4,marginBottom:0},children:["実軸右側（",e.jsx(i,{tex:"t = 0,\\ \\sigma > 1"}),"）は実軸上を直進、左側実軸（",e.jsx(i,{tex:"t = 0,\\ \\sigma < 1"}),"）は半円迂回、複素目標点（",e.jsx(i,{tex:"t \\ne 0"}),"）は中心 ",e.jsx(i,{tex:"1"}),"・半径"," ",e.jsx(i,{tex:"r = \\min(0.28, \\lvert s - 1\\rvert)"})," の円弧と動径線分の組合せで結びます（目標位置によっては上下両半平面を通過）。"]})]}),e.jsxs("div",{className:"zcf-slider-block",children:[e.jsxs("label",{className:"zcf-slider-label",htmlFor:`${n}-sigma-slider`,children:[e.jsxs("span",{children:["目標点の実部 ",e.jsx(i,{tex:"\\sigma \\in [0.06, 1.50]"})]}),e.jsxs("span",{className:"zcf-slider-quick",children:[e.jsxs("span",{className:"zcf-mono",children:["σ = ",F.toFixed(2)]}),e.jsx("button",{type:"button",className:`zcf-chip-btn is-sm${Math.abs(F-.5)<1e-6?" is-active":""}`,onClick:()=>qe(.5,D),children:"σ = 0.5"}),e.jsx("button",{type:"button",className:`zcf-chip-btn is-sm${Math.abs(F-1)<1e-6?" is-active":""}`,onClick:()=>qe(1,D),children:"σ = 1"})]})]}),e.jsx("input",{id:`${n}-sigma-slider`,type:"range",className:"zcf-slider",min:Qe,max:Je,step:"any",value:F,onChange:t=>{const a=Math.round(Number(t.target.value)*100)/100;I(te(a,Qe,Je)),N(1)}})]}),e.jsxs("div",{className:"zcf-slider-block",children:[e.jsxs("label",{className:"zcf-slider-label",htmlFor:`${n}-t-slider`,children:[e.jsxs("span",{children:["目標点の虚部 ",e.jsx(i,{tex:"t \\in [-30, 30]"})]}),e.jsxs("span",{className:"zcf-slider-quick",children:[e.jsxs("span",{className:"zcf-mono",children:["t = ",Ee(D,4)]}),e.jsx("button",{type:"button",className:`zcf-chip-btn is-sm${Math.abs(D)<1e-9?" is-active":""}`,onClick:()=>qe(F,0),children:"t = 0"})]})]}),e.jsx("input",{id:`${n}-t-slider`,type:"range",className:"zcf-slider",min:et,max:tt,step:"any",value:D,onChange:t=>{const a=Number(t.target.value),d=Math.round(a*20)/20,g=te(d,et,tt);A(g),N(1),it(g)}})]}),e.jsxs("div",{className:"zcf-slider-block",children:[e.jsxs("label",{className:"zcf-slider-label",htmlFor:`${n}-progress-slider`,children:[e.jsxs("span",{children:["経路パラメータ ",e.jsx(i,{tex:"u \\in [0, 1]"}),"（出発点 →"," ",V.stoppedBeforePole?"極手前の終点":"目標点","）"]}),e.jsxs("span",{className:"zcf-mono",children:["u = ",y.toFixed(2)]})]}),e.jsx("input",{id:`${n}-progress-slider`,type:"range",className:"zcf-slider",min:0,max:1,step:.01,value:y,onChange:t=>N(Number(t.target.value))})]}),e.jsxs("div",{className:"zcf-control-group",children:[e.jsx("span",{className:"zcf-option-label",children:"見本プリセット（極・境界・η 商不定点・零点）："}),e.jsx("div",{className:"zcf-preset-row",children:cn.map(t=>{const a=Math.abs(F-t.sigma)<1e-5&&Math.abs(D-t.t)<1e-4;return e.jsx("button",{type:"button",className:`zcf-chip-btn is-sm${a?" is-active":""}`,title:t.note,onClick:()=>{const d=Math.abs(t.t)<=2.3?"near":Math.abs(t.t)<=15.5?"mid":"wide";qe(t.sigma,t.t,d)},children:t.label},t.id)})})]})]}),e.jsxs("div",{className:"zcf-card",children:[e.jsxs("h5",{className:"zcf-card-title",children:["経路上の実測点 ",e.jsx(i,{tex:"\\gamma(u)"})," の数値読み取り"]}),e.jsxs("dl",{className:"zcf-readout-list",children:[e.jsxs("div",{className:"zcf-readout-row",children:[e.jsxs("dt",{className:"zcf-readout-key",children:["実測点 ",e.jsx(i,{tex:"s = \\gamma(u)"})]}),e.jsxs("dd",{className:"zcf-readout-val",children:[me(Z,5),lt?"（極 s = 1 の手前 0.02 で停止）":""]})]}),e.jsxs("div",{className:"zcf-readout-row",children:[e.jsxs("dt",{className:"zcf-readout-key",children:["理論経路上の極 ",e.jsx(i,{tex:"s = 1"})," からの最小距離"]}),e.jsxs("dd",{className:"zcf-readout-val is-teal",children:[V.minDistToPole.toFixed(3),"（常に正）"]})]}),e.jsxs("div",{className:"zcf-readout-row",children:[e.jsxs("dt",{className:"zcf-readout-key",children:["実測点での ",e.jsx(i,{tex:"\\zeta(\\gamma(u))"}),"（EM 評価）"]}),e.jsx("dd",{className:`zcf-readout-val${ee.isPole?" is-pole":" is-accent"}`,children:ee.isPole?"未定義（1 位の極・発散）":me(ee.emZeta,6)})]}),e.jsxs("div",{className:"zcf-readout-row",children:[e.jsxs("dt",{className:"zcf-readout-key",children:["実測点での ",e.jsx(i,{tex:"(\\gamma(u) - 1)\\zeta(\\gamma(u))"})]}),e.jsx("dd",{className:"zcf-readout-val is-teal",children:me(ee.emRemoved,6)})]}),e.jsxs("div",{className:"zcf-readout-row",children:[e.jsxs("dt",{className:"zcf-readout-key",children:["絶対値・偏角（",s==="zeta"?e.jsx(i,{tex:"\\zeta(\\gamma(u))"}):e.jsx(i,{tex:"(\\gamma(u)-1)\\zeta(\\gamma(u))"}),"）"]}),e.jsx("dd",{className:"zcf-readout-val",children:(()=>{const t=s==="zeta"?ee.emZeta:ee.emRemoved;return t?`|w| = ${Ee(Math.hypot(t.re,t.im),5)} ／ ${At(t)}`:"発散（∞）"})()})]})]}),V.stoppedBeforePole&&e.jsxs("div",{className:"zcf-compare-box",role:"region","aria-label":"目標点 s = 1 における極と正則延長の分離表示",children:[e.jsxs("h5",{className:"zcf-compare-title",children:["目標点 ",e.jsx(i,{tex:"s = 1"})," の値（上の実測点 ",e.jsx(i,{tex:"\\gamma(u)"})," とは別）"]}),e.jsxs("p",{className:"zcf-compare-note",children:["上の欄に表示している有限値はあくまで極手前の実測点"," ",e.jsx(i,{tex:"\\gamma(u)"}),"（終点"," ",e.jsx(i,{tex:`1 ${E==="upper"?"+":"-"} 0.02i`}),"）での値であり、",e.jsx(i,{tex:"\\zeta(1)"})," の値ではありません。"]}),e.jsxs("dl",{className:"zcf-readout-list",children:[e.jsxs("div",{className:"zcf-readout-row",children:[e.jsxs("dt",{className:"zcf-readout-key",children:["目標点 ",e.jsx(i,{tex:"s = 1"})," での ",e.jsx(i,{tex:"\\zeta(1)"})]}),e.jsx("dd",{className:"zcf-readout-val is-pole",children:"未定義（1 位の極・発散）"})]}),e.jsxs("div",{className:"zcf-readout-row",children:[e.jsxs("dt",{className:"zcf-readout-key",children:["正則に延長した ",e.jsx(i,{tex:"(s - 1)\\zeta(s)"})," の ",e.jsx(i,{tex:"s = 1"})," での値"]}),e.jsxs("dd",{className:"zcf-readout-val is-teal",children:["1 + 0i（極限 ",e.jsx(i,{tex:"\\lim_{s\\to 1}(s - 1)\\zeta(s) = 1"}),"）"]})]})]})]}),ht(ot,`実測点 γ(u) = ${me(Z,4)}`)]})]})]}),$==="chain"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"zcf-panels-grid",children:[e.jsxs("div",{className:"zcf-plot-card",children:[e.jsxs("div",{className:"zcf-plot-head",children:[e.jsxs("span",{className:"zcf-plot-heading",children:[e.jsx(i,{tex:"s = 1"})," 周辺の拡大図（縦横 1:1・真円の鎖）"]}),e.jsx("span",{className:"zcf-plot-note",children:e.jsx(i,{tex:"s_0 = 1.5 \\to s_{\\mathrm{end}} = 0.5"})})]}),e.jsxs("div",{className:"zcf-stage-wrap",children:[l!=="none"&&e.jsx("canvas",{ref:zt,className:"zcf-stage-canvas",style:{left:`${f.padL/f.W*100}%`,top:`${f.padT/f.H*100}%`,width:`${f.plotSize/f.W*100}%`,height:`${f.plotSize/f.H*100}%`},"aria-hidden":"true"}),e.jsxs("svg",{className:"zcf-svg",viewBox:`0 0 ${f.W} ${f.H}`,role:"img","aria-label":"実軸区間 (1, 2) 内の集積点列から出発し、極 s = 1 の上下を重なり合う小円板の鎖で回り込んで臨界線上の点 s = 0.5 で合流する縦横等倍図",children:[e.jsx("defs",{children:e.jsx("clipPath",{id:Mt,children:e.jsx("rect",{x:f.padL,y:f.padT,width:f.plotSize,height:f.plotSize})})}),l==="none"&&e.jsx("rect",{x:f.padL,y:f.padT,width:f.plotSize,height:f.plotSize,fill:"var(--bg-sub)"}),e.jsxs("g",{clipPath:`url(#${Mt})`,children:[l==="none"&&e.jsx("rect",{x:C(0),y:f.padT,width:C(1)-C(0),height:f.plotSize,fill:"var(--zcf-strip-tint)"}),e.jsx("line",{x1:f.padL,y1:X(0),x2:f.padL+f.plotSize,y2:X(0),stroke:l==="none"?"var(--zcf-axis)":"rgba(255,255,255,0.72)",strokeWidth:"1.2"}),e.jsx("line",{x1:C(.5),y1:f.padT,x2:C(.5),y2:f.padT+f.plotSize,stroke:"var(--zcf-critical)",strokeWidth:"1.6",strokeDasharray:"5,4"}),e.jsx("line",{x1:C(1),y1:f.padT,x2:C(1),y2:f.padT+f.plotSize,stroke:"var(--zcf-boundary)",strokeWidth:"1.6",strokeDasharray:"4,3"}),e.jsx("line",{x1:C(1.03),y1:X(0),x2:C(1.98),y2:X(0),stroke:"var(--zcf-critical)",strokeWidth:"3.2",strokeOpacity:"0.7"}),(O==="both"||O==="lower")&&We.slice(0,v+1).map(t=>{const a=C(t.re),d=X(t.im),g=t.radius*Me,_=t.step===v;return e.jsxs("g",{children:[e.jsx("circle",{cx:a,cy:d,r:g,fill:"rgba(15, 118, 110, 0.17)",stroke:"#FFFFFF",strokeWidth:_?3.8:2.6}),e.jsx("circle",{cx:a,cy:d,r:g,fill:"none",stroke:"var(--zcf-lower)",strokeWidth:_?2.4:1.5}),e.jsx("circle",{cx:a,cy:d,r:"3.4",fill:"var(--zcf-lower)",stroke:"#FFFFFF",strokeWidth:"1.2"})]},`low-${t.step}`)}),(O==="both"||O==="upper")&&Ie.slice(0,v+1).map(t=>{const a=C(t.re),d=X(t.im),g=t.radius*Me,_=t.step===v;return e.jsxs("g",{children:[e.jsx("circle",{cx:a,cy:d,r:g,fill:"rgba(30, 78, 140, 0.17)",stroke:"#FFFFFF",strokeWidth:_?3.8:2.6}),e.jsx("circle",{cx:a,cy:d,r:g,fill:"none",stroke:"var(--zcf-upper)",strokeWidth:_?2.4:1.5}),e.jsx("circle",{cx:a,cy:d,r:"3.4",fill:"var(--zcf-upper)",stroke:"#FFFFFF",strokeWidth:"1.2"})]},`up-${t.step}`)}),(O==="both"||O==="upper")&&v>=1&&e.jsx("path",{d:ue(Ie.slice(0,v+1).map(t=>({x:t.re,y:t.im})),C,X),fill:"none",stroke:"var(--zcf-upper)",strokeWidth:"1.8",strokeDasharray:"4,3"}),(O==="both"||O==="lower")&&v>=1&&e.jsx("path",{d:ue(We.slice(0,v+1).map(t=>({x:t.re,y:t.im})),C,X),fill:"none",stroke:"var(--zcf-lower)",strokeWidth:"1.8",strokeDasharray:"4,3"}),$n.map((t,a)=>e.jsx("circle",{cx:C(t),cy:X(0),r:"2.8",fill:"var(--zcf-critical)",stroke:"#FFFFFF",strokeWidth:"1"},`acc-${a}`)),e.jsx("circle",{cx:C(1.5),cy:X(0),r:"4.6",fill:"var(--zcf-critical)",stroke:"#FFFFFF",strokeWidth:"1.6"}),e.jsx("text",{x:f.padL+f.plotSize-6,y:X(0)-10,textAnchor:"end",fontSize:f.tickFs-.5,fontWeight:"700",fill:"var(--text-main)",stroke:"var(--bg-main)",strokeWidth:"3.2",paintOrder:"stroke",children:"集積点 1.5 (D₀)"}),v===4&&e.jsxs("g",{children:[e.jsx("circle",{cx:C(.5),cy:X(0),r:"5",fill:"var(--accent)",stroke:"#FFFFFF",strokeWidth:"1.8"}),e.jsx("text",{x:C(.5),y:X(0)+17,textAnchor:"middle",fontSize:f.tickFs-.5,fontWeight:"700",fill:"var(--text-main)",stroke:"var(--bg-main)",strokeWidth:"3.2",paintOrder:"stroke",children:"合流点 0.5 (D₄)"})]}),e.jsxs("g",{transform:`translate(${C(1)}, ${X(0)})`,children:[e.jsx("circle",{r:"6.5",fill:"var(--zcf-pole-halo)",stroke:"#FFFFFF",strokeWidth:"1.2"}),e.jsx("line",{x1:"-4",y1:"-4",x2:"4",y2:"4",stroke:"var(--zcf-pole)",strokeWidth:"2.3",strokeLinecap:"round"}),e.jsx("line",{x1:"4",y1:"-4",x2:"-4",y2:"4",stroke:"var(--zcf-pole)",strokeWidth:"2.3",strokeLinecap:"round"})]}),e.jsxs("g",{children:[(O==="both"||O==="lower")&&We.slice(0,v+1).filter(t=>t.step>=1&&t.step<=3).map(t=>e.jsx("text",{x:C(t.re),y:X(t.im-.22),textAnchor:"middle",dominantBaseline:"central",fontSize:f.tickFs,fontWeight:"700",fill:"var(--zcf-lower)",stroke:"var(--bg-main)",strokeWidth:"3.6",strokeLinejoin:"round",paintOrder:"stroke",children:t.label},`low-label-${t.step}`)),(O==="both"||O==="upper")&&Ie.slice(0,v+1).filter(t=>t.step>=1&&t.step<=3).map(t=>e.jsx("text",{x:C(t.re),y:X(t.im+.22),textAnchor:"middle",dominantBaseline:"central",fontSize:f.tickFs,fontWeight:"700",fill:"var(--zcf-upper)",stroke:"var(--bg-main)",strokeWidth:"3.6",strokeLinejoin:"round",paintOrder:"stroke",children:t.label},`up-label-${t.step}`))]})]}),e.jsx("rect",{x:f.padL,y:f.padT,width:f.plotSize,height:f.plotSize,fill:"none",stroke:"var(--text-sub)",strokeWidth:"1.2"}),e.jsx("line",{x1:C(0),y1:f.padT-2,x2:C(1),y2:f.padT-2,stroke:"var(--accent)",strokeWidth:"3"}),e.jsx("text",{x:C(.5),y:f.padT-7,textAnchor:"middle",fontSize:f.tickFs-.5,fontWeight:"700",fill:"var(--zcf-critical)",children:"Re=1/2"}),e.jsx("text",{x:C(1),y:f.padT-7,textAnchor:"start",dx:"3",fontSize:f.tickFs-.5,fontWeight:"700",fill:"var(--zcf-boundary)",children:"Re=1"}),[0,.5,1,1.5,2].map(t=>e.jsxs("g",{children:[e.jsx("line",{x1:C(t),y1:f.padT+f.plotSize,x2:C(t),y2:f.padT+f.plotSize+4,stroke:"var(--text-sub)"}),e.jsx("text",{x:C(t),y:f.padT+f.plotSize+17,textAnchor:"middle",fontSize:f.tickFs,fill:"var(--text-sub)",children:ze(t)})]},`cxt-${t}`)),[-1,-.5,0,.5,1].map(t=>e.jsxs("g",{children:[e.jsx("line",{x1:f.padL-4,y1:X(t),x2:f.padL,y2:X(t),stroke:"var(--text-sub)"}),e.jsx("text",{x:f.padL-7,y:X(t)+4,textAnchor:"end",fontSize:f.tickFs,fill:"var(--text-sub)",children:ze(t)})]},`cyt-${t}`)),e.jsx("text",{x:f.padL+f.plotSize*.5,y:f.H-6,textAnchor:"middle",fontSize:f.labelFs,fill:"var(--text-sub)",children:"実部 σ = Re(s)"}),e.jsx("text",{x:13,y:f.padT+f.plotSize*.5,textAnchor:"middle",fontSize:f.labelFs,fill:"var(--text-sub)",transform:`rotate(-90 13 ${f.padT+f.plotSize*.5})`,children:"虚部 t = Im(s)"})]})]}),l!=="none"&&e.jsx("div",{className:"zcf-color-legend","aria-label":"背景の色相と明度の凡例",children:l==="phase"?e.jsxs("div",{className:"zcf-bar-block",children:[e.jsxs("div",{className:"zcf-bar-label-row",children:[e.jsx("span",{children:"色相：偏角 arg f(s)"}),e.jsx("span",{children:"明度：暗 = 零点・白 = 極"})]}),e.jsx("div",{className:"zcf-hue-bar"})]}):e.jsxs("div",{className:"zcf-bar-block",children:[e.jsx("div",{className:"zcf-bar-label-row",children:e.jsx("span",{children:"明度：対数絶対値 log₂|f(s)|（2倍刻み等高線）"})}),e.jsx("div",{className:"zcf-mag-bar"})]})}),e.jsxs("div",{className:"zcf-legend",children:[e.jsxs("span",{className:"zcf-legend-item",children:[e.jsx("span",{className:"zcf-swatch-line",style:{backgroundColor:"var(--zcf-upper)"},"aria-hidden":"true"}),e.jsx("span",{children:"上側円板鎖"})]}),e.jsxs("span",{className:"zcf-legend-item",children:[e.jsx("span",{className:"zcf-swatch-line",style:{backgroundColor:"var(--zcf-lower)"},"aria-hidden":"true"}),e.jsx("span",{children:"下側円板鎖"})]}),e.jsxs("span",{className:"zcf-legend-item",children:[e.jsx("span",{className:"zcf-swatch-dot",style:{backgroundColor:"var(--zcf-critical)"},"aria-hidden":"true"}),e.jsx("span",{children:"(1, 2) 内の集積点列 aₙ → 1.5"})]}),e.jsxs("span",{className:"zcf-legend-item",children:[e.jsx("span",{className:"zcf-swatch-pole","aria-hidden":"true",children:"×"}),e.jsx("span",{children:"極 s = 1"})]})]})]}),e.jsxs("div",{className:"zcf-plot-card",children:[e.jsxs("div",{className:"zcf-plot-head",children:[e.jsx("span",{className:"zcf-plot-heading",children:"各円板の安全半径と隣接重なりの確認"}),e.jsxs("span",{className:"zcf-plot-note",children:["常に ",e.jsx(i,{tex:"r_k < \\min(\\sigma_k, \\lvert c_k - 1\\rvert)"})]})]}),e.jsx("div",{className:"zcf-mini-table",children:Ie.map((t,a)=>{const d=We[a],g=a===v,_=a===0||a===4||O==="upper"?t.label:O==="lower"?d.label:`${t.label} / ${d.label}`,M=a===0||a===4?"":O==="upper"?`+ ${t.im.toFixed(2)}i`:O==="lower"?`− ${Math.abs(d.im).toFixed(2)}i`:`± ${t.im.toFixed(2)}i`;return e.jsxs("div",{className:`zcf-mini-row${g?" is-active":""}`,children:[e.jsxs("span",{children:[e.jsxs("strong",{children:["Step ",a,"（",_,"）"]}),"：中心"," ",e.jsxs("span",{className:"zcf-mono",children:[t.re.toFixed(2)," ",M]})]}),e.jsxs("span",{className:"zcf-mono",children:["r = ",t.radius.toFixed(2)," < ",t.safeLimit.toFixed(3),t.distFromPrev!==null&&t.prevRadius!==null?` ／ 間隔 ${t.distFromPrev.toFixed(3)} < r前(${t.prevRadius.toFixed(2)})`:""]})]},`chain-row-${a}`)})}),e.jsxs("div",{className:"zcf-insight-box",children:[e.jsxs("strong",{children:["区間 ",e.jsx(i,{tex:"(1, 2)"})," 内の集積点の意味（定理 8.1）："]}),"実軸区間 ",e.jsx(i,{tex:"(1, 2)"})," 上の点列"," ",e.jsx(i,{tex:"a_n = 1.5 + \\frac{0.35}{n}"})," は円板"," ",e.jsx(i,{tex:"D_0"})," の内点 ",e.jsx(i,{tex:"s_0 = 1.5"})," に集積します。 この点列上で一致する 2 つの正則関数は、一致の定理によりまず"," ",e.jsx(i,{tex:"D_0"})," 全体で一致し、次に重なり領域"," ",e.jsx(i,{tex:"D_k \\cap D_{k+1}"}),"（空でない開集合ゆえ集積点を含む）を通じて鎖の先端まで必然的に一致します。"]}),e.jsxs("div",{className:"zcf-insight-box is-amber",children:[e.jsx("strong",{children:"数値参照についての明記："}),"本図で上下の両経路の終点 ",e.jsx(i,{tex:"s = 0.5"})," に表示される値は、",e.jsx(i,{tex:"\\Omega_+"})," 上で既に一価正則であることが定理 8.5 で保証された",e.jsx("strong",{children:"同一の関数"}),"（オイラー＝マクローリン評価および"," ",e.jsx(i,{tex:"\\eta"})," 商）を参照したものです。各円板ごとに独立してべき級数を数値接続したものではありません。"]})]})]}),e.jsxs("div",{className:"zcf-bottom-grid",children:[e.jsxs("div",{className:"zcf-card",children:[e.jsx("h5",{className:"zcf-card-title",children:"円板の鎖のステップ操作"}),e.jsxs("div",{className:"zcf-slider-block",children:[e.jsxs("label",{className:"zcf-slider-label",htmlFor:`${n}-chain-step`,children:[e.jsx("span",{children:"鎖の進行ステップ（ステップ番号 0〜4）"}),e.jsxs("span",{className:"zcf-mono",children:["Step ",v," / 4"]})]}),e.jsx("input",{id:`${n}-chain-step`,type:"range",className:"zcf-slider",min:0,max:4,step:1,value:v,onChange:t=>pe(Number(t.target.value))}),e.jsx("div",{className:"zcf-preset-row",children:[0,1,2,3,4].map(t=>e.jsx("button",{type:"button",className:`zcf-chip-btn is-sm${v===t?" is-active":""}`,onClick:()=>pe(t),children:t===0?"Step 0（D₀）":t===4?"Step 4（合流）":`Step ${t}`},`st-btn-${t}`))})]}),e.jsxs("div",{className:"zcf-control-group",children:[e.jsx("span",{className:"zcf-option-label",children:"表示する鎖："}),e.jsxs("div",{className:"zcf-preset-row",children:[e.jsx("button",{type:"button",className:`zcf-chip-btn is-sm${O==="both"?" is-active":""}`,onClick:()=>st("both"),children:"上下の両経路"}),e.jsx("button",{type:"button",className:`zcf-chip-btn is-sm${O==="upper"?" is-active":""}`,onClick:()=>st("upper"),children:"上側経路のみ"}),e.jsx("button",{type:"button",className:`zcf-chip-btn is-sm${O==="lower"?" is-active":""}`,onClick:()=>st("lower"),children:"下側経路のみ"})]})]})]}),e.jsxs("div",{className:"zcf-card",children:[e.jsxs("h5",{className:"zcf-card-title",children:["現在ステップの中心値と終点 ",e.jsx(i,{tex:"s = 0.5"})," の参照値"]}),e.jsxs("dl",{className:"zcf-readout-list",children:[v===0||v===4?e.jsxs("div",{className:"zcf-readout-row",children:[e.jsxs("dt",{className:"zcf-readout-key",children:["現在ステップ中心 ",Q.label,"（",e.jsxs("span",{className:"zcf-mono",children:[Q.re.toFixed(2)," + 0.00i"]}),"）"]}),e.jsx("dd",{className:"zcf-readout-val is-accent",children:me(s==="zeta"?_e.emZeta:_e.emRemoved,6)})]}):e.jsxs(e.Fragment,{children:[(O==="both"||O==="upper")&&e.jsxs("div",{className:"zcf-readout-row",children:[e.jsxs("dt",{className:"zcf-readout-key",children:["上側中心 ",Q.label,"（",e.jsxs("span",{className:"zcf-mono",children:[Q.re.toFixed(2)," + ",Q.im.toFixed(2),"i"]}),"）"]}),e.jsx("dd",{className:"zcf-readout-val is-accent",children:me(s==="zeta"?_e.emZeta:_e.emRemoved,6)})]}),(O==="both"||O==="lower")&&e.jsxs("div",{className:"zcf-readout-row",children:[e.jsxs("dt",{className:"zcf-readout-key",children:["下側中心 ",le.label,"（",e.jsxs("span",{className:"zcf-mono",children:[le.re.toFixed(2)," ",le.im<0?"−":"+"," ",Math.abs(le.im).toFixed(2),"i"]}),"）"]}),e.jsx("dd",{className:"zcf-readout-val is-teal",children:me(s==="zeta"?Xe.emZeta:Xe.emRemoved,6)})]})]}),e.jsxs("div",{className:"zcf-readout-row",children:[e.jsxs("dt",{className:"zcf-readout-key",children:["合流終点 ",e.jsx(i,{tex:"s = 0.5"})," の同一一価関数値"]}),e.jsx("dd",{className:"zcf-readout-val",children:me(s==="zeta"?Ge.emZeta:Ge.emRemoved,6)})]})]}),ht(ot,$t.desc)]})]})]}),$==="critical"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"zcf-panels-grid",children:[e.jsxs("div",{className:"zcf-plot-card",children:[e.jsxs("div",{className:"zcf-plot-head",children:[e.jsxs("span",{className:"zcf-plot-heading",children:["臨界線上の絶対値"," ",s==="zeta"?e.jsx(i,{tex:"\\lvert\\zeta(\\frac{1}{2} + it)\\rvert"}):e.jsx(i,{tex:"\\lvert(s - 1)\\zeta(\\frac{1}{2} + it)\\rvert"})," ","（",e.jsx(i,{tex:"t \\in [0, 35]"}),"）"]}),e.jsx("span",{className:"zcf-plot-note",children:"タップ・ドラッグで t を移動"})]}),e.jsxs("svg",{ref:_t,className:"zcf-svg is-interactive",viewBox:`0 0 ${b.W} ${b.H}`,role:"img","aria-label":"臨界線 s = 1/2 + it（t は 0 から 35）上の絶対値曲線と最初の 3 つの非自明零点の位置",onPointerDown:Ut,onPointerMove:Vt,onPointerUp:jt,onPointerCancel:jt,children:[e.jsx("defs",{children:e.jsx("clipPath",{id:Rt,children:e.jsx("rect",{x:b.padL,y:b.padT,width:ge,height:de})})}),e.jsx("rect",{x:b.padL,y:b.padT,width:ge,height:de,fill:"var(--bg-sub)"}),$e.yTicks.map(t=>{const a=$e.mapY(t);return e.jsxs("g",{children:[e.jsx("line",{x1:b.padL,y1:a,x2:b.padL+ge,y2:a,stroke:"var(--zcf-grid)"}),e.jsx("text",{x:b.padL-7,y:a+4,textAnchor:"end",fontSize:b.tickFs,fill:"var(--text-sub)",children:ze(t)})]},`cly-${t}`)}),$e.xTicks.map(t=>{const a=$e.mapX(t);return e.jsxs("g",{children:[e.jsx("line",{x1:a,y1:b.padT,x2:a,y2:b.padT+de,stroke:"var(--zcf-grid)"}),e.jsx("text",{x:a,y:b.padT+de+17,textAnchor:"middle",fontSize:b.tickFs,fill:"var(--text-sub)",children:t})]},`clx-${t}`)}),nt.map((t,a)=>{const d=$e.mapX(t.t),g=r&&a===1?b.padT-13:b.padT-6;return e.jsxs("g",{children:[e.jsx("line",{x1:d,y1:b.padT,x2:d,y2:b.padT+de,stroke:"var(--zcf-critical)",strokeWidth:"1.3",strokeDasharray:"4,3"}),e.jsx("text",{x:d,y:g,textAnchor:"middle",fontSize:b.tickFs-.5,fontWeight:"700",fill:"var(--zcf-critical)",children:t.label})]},`cz-${t.index}`)}),e.jsxs("g",{clipPath:`url(#${Rt})`,children:[e.jsx("path",{d:$e.curvePath,fill:"none",stroke:"var(--accent)",strokeWidth:"2.1",strokeLinejoin:"round"}),nt.map(t=>e.jsx("circle",{cx:$e.mapX(t.t),cy:$e.mapY(0),r:"3.8",fill:"var(--zcf-critical)",stroke:"var(--bg-main)",strokeWidth:"1.2"},`cz-dot-${t.index}`)),e.jsx("line",{x1:$e.mapX(B),y1:b.padT,x2:$e.mapX(B),y2:b.padT+de,stroke:"var(--zcf-pole)",strokeWidth:"1.5",strokeOpacity:"0.8"}),(()=>{const t=s==="zeta"?re.emZeta:re.emRemoved;if(!t||!Number.isFinite(t.re)||!Number.isFinite(t.im))return null;const a=Math.hypot(t.re,t.im);return e.jsx("circle",{cx:$e.mapX(B),cy:$e.mapY(a),r:"5.2",fill:"var(--zcf-pole)",stroke:"var(--bg-main)",strokeWidth:"1.8"})})()]}),e.jsx("rect",{x:b.padL,y:b.padT,width:ge,height:de,fill:"none",stroke:"var(--text-sub)",strokeWidth:"1.2"}),e.jsx("text",{x:b.padL+ge*.5,y:b.H-6,textAnchor:"middle",fontSize:b.labelFs,fill:"var(--text-sub)",children:"虚部 t（s = 1/2 + it）"}),e.jsx("text",{x:14,y:b.padT+de*.5,textAnchor:"middle",fontSize:b.labelFs,fill:"var(--text-sub)",transform:`rotate(-90 14 ${b.padT+de*.5})`,children:s==="zeta"?"|ζ(1/2 + it)|":"|(s − 1)ζ(1/2 + it)|"})]}),e.jsxs("div",{className:"zcf-legend",children:[e.jsxs("span",{className:"zcf-legend-item",children:[e.jsx("span",{className:"zcf-swatch-line",style:{backgroundColor:"var(--accent)"},"aria-hidden":"true"}),e.jsx("span",{children:"絶対値曲線"})]}),e.jsxs("span",{className:"zcf-legend-item",children:[e.jsx("span",{className:"zcf-swatch-dashed",style:{color:"var(--zcf-critical)"},"aria-hidden":"true"}),e.jsx("span",{children:"最初の 3 非自明零点 γ₁, γ₂, γ₃"})]}),e.jsxs("span",{className:"zcf-legend-item",children:[e.jsx("span",{className:"zcf-swatch-dot",style:{backgroundColor:"var(--zcf-pole)"},"aria-hidden":"true"}),e.jsx("span",{children:"現在の観測点 t"})]})]})]}),e.jsxs("div",{className:"zcf-plot-card",children:[e.jsxs("div",{className:"zcf-plot-head",children:[e.jsxs("span",{className:"zcf-plot-heading",children:["複素平面上の軌跡"," ",s==="zeta"?e.jsx(i,{tex:"\\zeta(\\frac{1}{2} + i\\tau)"}):e.jsx(i,{tex:"(s - 1)\\zeta(\\frac{1}{2} + i\\tau)"})]}),e.jsx("span",{className:"zcf-plot-note",children:"零点で原点 0 を通過"})]}),e.jsxs("svg",{className:"zcf-svg",viewBox:`0 0 ${u.dims.W} ${u.dims.H}`,role:"img","aria-label":"臨界線に沿った複素値軌跡。非自明零点で原点 0 を通過します",children:[e.jsx("defs",{children:e.jsx("clipPath",{id:wt,children:e.jsx("rect",{x:u.dims.padL,y:u.dims.padT,width:u.plotW,height:u.plotH})})}),e.jsx("rect",{x:u.dims.padL,y:u.dims.padT,width:u.plotW,height:u.plotH,fill:"var(--bg-sub)"}),u.xTicks.map(t=>{const a=u.mapX(t);return e.jsxs("g",{children:[e.jsx("line",{x1:a,y1:u.dims.padT,x2:a,y2:u.dims.padT+u.plotH,stroke:Math.abs(t)<1e-9?"var(--zcf-axis)":"var(--zcf-grid)"}),e.jsx("text",{x:a,y:u.dims.padT+u.plotH+17,textAnchor:"middle",fontSize:u.dims.tickFs,fill:"var(--text-sub)",children:ze(t)})]},`crx-${t}`)}),u.yTicks.map(t=>{const a=u.mapY(t);return e.jsxs("g",{children:[e.jsx("line",{x1:u.dims.padL,y1:a,x2:u.dims.padL+u.plotW,y2:a,stroke:Math.abs(t)<1e-9?"var(--zcf-axis)":"var(--zcf-grid)"}),e.jsx("text",{x:u.dims.padL-7,y:a+4,textAnchor:"end",fontSize:u.dims.tickFs,fill:"var(--text-sub)",children:ze(t)})]},`cry-${t}`)}),e.jsxs("g",{clipPath:`url(#${wt})`,children:[e.jsx("path",{d:u.allPath,fill:"none",stroke:"var(--text-sub)",strokeOpacity:"0.22",strokeWidth:"1.2"}),e.jsx("path",{d:u.upToPath,fill:"none",stroke:"var(--accent)",strokeOpacity:"0.52",strokeWidth:"1.6"}),e.jsx("path",{d:u.recentPath,fill:"none",stroke:"var(--zcf-lower)",strokeWidth:"2.6",strokeLinejoin:"round"}),e.jsx("circle",{cx:u.mapX(0),cy:u.mapY(0),r:"4.5",fill:"none",stroke:"var(--zcf-critical)",strokeWidth:"2"}),u.activeVal&&e.jsx("circle",{cx:u.mapX(u.activeVal.re),cy:u.mapY(u.activeVal.im),r:"5.5",fill:"var(--zcf-pole)",stroke:"var(--bg-main)",strokeWidth:"1.8"})]}),e.jsx("rect",{x:u.dims.padL,y:u.dims.padT,width:u.plotW,height:u.plotH,fill:"none",stroke:"var(--text-sub)",strokeWidth:"1.2"}),e.jsx("text",{x:u.dims.padL+u.plotW*.5,y:u.dims.H-6,textAnchor:"middle",fontSize:u.dims.labelFs,fill:"var(--text-sub)",children:s==="zeta"?"Re ζ(1/2 + iτ)":"Re ((s−1)ζ(1/2 + iτ))"}),e.jsx("text",{x:14,y:u.dims.padT+u.plotH*.5,textAnchor:"middle",fontSize:u.dims.labelFs,fill:"var(--text-sub)",transform:`rotate(-90 14 ${u.dims.padT+u.plotH*.5})`,children:s==="zeta"?"Im ζ(1/2 + iτ)":"Im ((s−1)ζ(1/2 + iτ))"})]}),e.jsxs("div",{className:"zcf-legend",children:[e.jsxs("span",{className:"zcf-legend-item",children:[e.jsx("span",{className:"zcf-swatch-line",style:{backgroundColor:"var(--zcf-lower)"},"aria-hidden":"true"}),e.jsx("span",{children:"直近軌跡（幅 Δt = 5）"})]}),e.jsxs("span",{className:"zcf-legend-item",children:[e.jsx("span",{className:"zcf-swatch-dot",style:{backgroundColor:"transparent",border:"2px solid var(--zcf-critical)"},"aria-hidden":"true"}),e.jsx("span",{children:"原点 0 + 0i（零点）"})]})]})]})]}),e.jsxs("div",{className:"zcf-bottom-grid",children:[e.jsxs("div",{className:"zcf-card",children:[e.jsx("h5",{className:"zcf-card-title",children:"臨界線上の観測点と最初の 3 零点"}),e.jsxs("div",{className:"zcf-slider-block",children:[e.jsxs("label",{className:"zcf-slider-label",htmlFor:`${n}-crit-t-slider`,children:[e.jsxs("span",{children:["虚部 ",e.jsx(i,{tex:"t \\in [0, 35]"}),"（",e.jsx(i,{tex:"s = \\frac{1}{2} + it"}),"）"]}),e.jsxs("span",{className:"zcf-mono",children:["t = ",B.toFixed(6)]})]}),e.jsx("input",{id:`${n}-crit-t-slider`,type:"range",className:"zcf-slider",min:0,max:35,step:"any",value:B,onChange:t=>{const a=Math.round(Number(t.target.value)*20)/20;Ze(te(a,0,35))}}),e.jsx("div",{className:"zcf-preset-row",children:ln.map(t=>e.jsx("button",{type:"button",className:`zcf-chip-btn is-sm${Math.abs(B-t.t)<1e-4?" is-active":""}`,onClick:()=>Ze(t.t),children:t.label},t.label))})]}),e.jsxs("div",{className:"zcf-control-group",children:[e.jsx("span",{className:"zcf-option-label",children:"最初の 3 つの非自明零点位置での数値計算："}),e.jsx("div",{className:"zcf-mini-table",children:Yt.map(t=>{const a=t.evalRes.emZeta?Math.hypot(t.evalRes.emZeta.re,t.evalRes.emZeta.im):null,d=Math.abs(B-t.t)<1e-4;return e.jsxs("div",{className:`zcf-mini-row${d?" is-active":""}`,children:[e.jsxs("button",{type:"button",className:`zcf-chip-btn is-sm${d?" is-active":""}`,onClick:()=>Ze(t.t),children:[t.label," ≈ ",t.t.toFixed(10)]}),e.jsxs("span",{className:"zcf-mono",children:["|ζ| ≈ ",Ae(a),j?` ／ |EM−η商| = ${Ae(t.evalRes.diffZeta)}`:""]})]},`zrow-${t.index}`)})})]})]}),e.jsxs("div",{className:"zcf-card",children:[e.jsxs("h5",{className:"zcf-card-title",children:["臨界線上の観測点 ",e.jsx(i,{tex:"s = \\frac{1}{2} + it"})," の数値読み取り"]}),e.jsxs("dl",{className:"zcf-readout-list",children:[e.jsxs("div",{className:"zcf-readout-row",children:[e.jsx("dt",{className:"zcf-readout-key",children:"観測点"}),e.jsxs("dd",{className:"zcf-readout-val",children:["0.50000 + ",B.toFixed(6),"i"]})]}),e.jsxs("div",{className:"zcf-readout-row",children:[e.jsxs("dt",{className:"zcf-readout-key",children:[e.jsx(i,{tex:"\\zeta(\\frac{1}{2} + it)"}),"（EM 評価）"]}),e.jsx("dd",{className:"zcf-readout-val is-accent",children:me(re.emZeta,6)})]}),e.jsxs("div",{className:"zcf-readout-row",children:[e.jsx("dt",{className:"zcf-readout-key",children:e.jsx(i,{tex:"\\lvert\\zeta(\\frac{1}{2} + it)\\rvert"})}),e.jsx("dd",{className:"zcf-readout-val is-amber",children:re.emZeta?Ae(Math.hypot(re.emZeta.re,re.emZeta.im)):"—"})]}),e.jsxs("div",{className:"zcf-readout-row",children:[e.jsx("dt",{className:"zcf-readout-key",children:e.jsx(i,{tex:"(s - 1)\\zeta(\\frac{1}{2} + it)"})}),e.jsx("dd",{className:"zcf-readout-val is-teal",children:me(re.emRemoved,6)})]}),e.jsxs("div",{className:"zcf-readout-row",children:[e.jsxs("dt",{className:"zcf-readout-key",children:["偏角 ",e.jsx(i,{tex:"\\arg\\zeta(\\frac{1}{2} + it)"})]}),e.jsx("dd",{className:"zcf-readout-val",children:At(re.emZeta)})]})]}),e.jsxs("p",{className:"zcf-compare-note",style:{marginTop:8,marginBottom:0},children:["※ 厳密な零点 ",e.jsx(i,{tex:"\\zeta(s) = 0"})," そのものでは偏角"," ",e.jsx(i,{tex:"\\arg\\zeta(s)"})," は定義できません。零点付近で表示される偏角は零点からわずかにずれた点での値です。"]}),ht(ot,"現在の臨界線上の観測点")]})]})]}),e.jsxs("p",{className:"zcf-disclaimer",children:["※ 本図解が表示する ",e.jsx(i,{tex:"\\zeta(s)"}),"・",e.jsx(i,{tex:"(s - 1)\\zeta(s)"}),"・",e.jsx(i,{tex:"\\eta(s)/(1 - 2^{1-s})"})," ","の数値および色相地図・曲線は、倍精度浮動小数点数による有限打ち切り近似（オイラー＝マクローリン公式および交代ゼータ商）を用いた数値実験であり、一致の定理（定理 8.1）、解析接続の正則性・一意性（定理 8.5）、および非自明零点の存在・位置の厳密な数学的証明を代替するものではありません。"]})]})}const bn=`# 第<!--chnum:identity-continuation-->8<!--/chnum-->章 一致の定理とパラメータ積分——局所が全体を縛り上げ、$\\zeta(s)$が壁を越える

<!--ch:cauchy-integral-->[第7章](./ch07-cauchy-integral-and-analyticity.md)<!--/ch-->では、正則関数が任意の点の周りで収束べき級数に展開できることを証明した（<!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref-->）。他方、実変数だけで戦っていた<!--ref:zeta-wall#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](./ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref-->では、$s > 1$の級数$\\sum_{n=1}^\\infty n^{-s}$を積分表示$\\frac{s}{s - 1} - s\\int_1^\\infty \\{x\\}x^{-s-1}\\,dx$へ書き換える式までは得られたものの、元の級数が発散する$0 < s < 1$側で「この別の式を関数とみなしてよいのか」「別の書き換えをすれば違う値を作れてしまうのではないか」という問いには答えられなかった。

この問いを断ち切るのが、局所べき級数展開から直ちに従う**一致の定理**である。実の$C^\\infty$級関数とは異なり、共通の連結な領域$\\Omega$上で正則な2つの関数は、$\\Omega$の内部に1つでも集積点を持つ点集合上で値が一致すれば$\\Omega$全体で**完全に一致する**（ただし一致の定理が保証するのは「共通の連結領域上に一価正則な延長が存在するときの一意性」であり、延長の存在自体や多価な解析接続の経路独立性までは保証しない）。そこで後半ではモレラの定理とパラメータ付き広義積分の正則性を証明し、実積分表示によって$\\zeta(s)$を臨界帯$0 < \\operatorname{Re}(s) < 1$を含む半平面へただ一通りに延長できることを確立する。

---

<a id="sec-8-1"></a>
## §8.1 一致の定理と最大値の原理——解析接続が「ただ一通り」に決まる理由

::: prereq
### 定義 6.1（開円板・開集合・領域） | <!--ref:complex-powers#def-6-1|第{n}章 §{n}.1 定義 {n}.1-->[第6章 §6.1 定義 6.1](./ch06-holomorphic-and-complex-powers.md#def-6-1)<!--/ref-->
開円板・開集合、および空でない連結開集合としての領域の定義。

### 命題 6.1（導関数が零の正則関数と定数判定） | <!--ref:complex-powers#prop-6-1|第{n}章 §{n}.2 命題 {n}.1-->[第6章 §6.2 命題 6.1](./ch06-holomorphic-and-complex-powers.md#prop-6-1)<!--/ref-->
領域上で正則な関数について、絶対値$\\lvert f\\rvert$が定数ならば$f$自身が定数になること。

### 定理 6.2（べき級数の収束半径と連続性） | <!--ref:complex-powers#thm-6-2|第{n}章 §{n}.3 定理 {n}.2-->[第6章 §6.3 定理 6.2](./ch06-holomorphic-and-complex-powers.md#thm-6-2)<!--/ref-->
収束半径による絶対収束・発散の判定、および収束開円板内での和関数の連続性。

### 定理 7.4（コーシーの積分公式と平均値の性質） | <!--ref:cauchy-integral#thm-7-4|第{n}章 §{n}.3 定理 {n}.4-->[第7章 §7.3 定理 7.4](./ch07-cauchy-integral-and-analyticity.md#thm-7-4)<!--/ref-->
コーシーの積分公式から従う円周平均公式$f(z_0) = \\frac{1}{2\\pi}\\int_0^{2\\pi} f(z_0 + re^{i\\theta})\\,d\\theta$。

### 定理 7.5（正則関数の解析性） | <!--ref:cauchy-integral#thm-7-5|第{n}章 §{n}.4 定理 {n}.5-->[第7章 §7.4 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref-->
正則関数の開円板内でのべき級数展開可能性と、全階導関数の正則性。
:::

さて、いよいよ本章でゼータ関数にとって最も重要な定理——**一致の定理**——に到達する。実数の世界では「$(1, \\infty)$上で同じ値でも$(0, 1)$上で違う$C^\\infty$級関数」がいくらでも作れたが、正則関数の世界ではそのような継ぎ接ぎは一切許されない。

もっとも、正則関数であっても飛び飛びの点で一致するだけでは足りない。たとえば整関数$\\sin(\\pi z)$と定数関数$0$はすべての整数$z \\in \\mathbb{Z}$で値が一致するが、$z = \\frac{1}{2}$では$\\sin\\frac{\\pi}{2} = 1 \\ne 0$となって一致しない（$\\mathbb{Z}$は$\\mathbb{C}$内に集積点を持たないため、直後の一致の定理の仮定を満たさない）。これに対して点列$z_n = 2 + \\frac{1}{n}\\ (n \\in \\mathbb{N})$のように領域の内点$a = 2$へ集積する点列上で一致していれば、$a$の周りのテイラー係数がすべて縛られ、全体が完全に一致してしまう。この「集積点1つから領域全体への拘束」を定式化したものが次の定理である。

<a id="thm-8-1"></a>
> **定理 8.1（一致の定理と零点の孤立性）**
> 領域$\\Omega \\subset \\mathbb{C}$上で正則な2つの関数$f, g\\colon \\Omega \\to \\mathbb{C}$を考える。一致集合$Z := \\{z \\in \\Omega : f(z) = g(z)\\}$に対して、次の3条件は互いに同値である：
>
> 1. $\\Omega$全体で$f(z) = g(z)$が成り立つ（すなわち$Z = \\Omega$）。
> 2. $Z$は$\\Omega$の内部に少なくとも1つの**集積点**（accumulation point）を持つ。すなわち、ある点$a \\in \\Omega$と点列$\\{z_n\\}_{n=1}^\\infty \\subset Z \\setminus \\{a\\}$が存在して$\\lim_{n \\to \\infty} z_n = a$が成り立つ。
> 3. ある点$a \\in \\Omega$において、すべての非負整数$k \\in \\mathbb{Z}_{\\ge 0}$に対し$f^{(k)}(a) = g^{(k)}(a)$が成り立つ。
>
> とくに、領域$\\Omega$上で恒等的には$0$でない正則関数$h$の零点集合$\\{z \\in \\Omega : h(z) = 0\\}$は、$\\Omega$内に集積点を持たない（各零点$z_0 \\in \\Omega$の十分小さな近傍には他の零点が含まれないという意味で、零点は$\\Omega$内で**孤立**している）。

**証明.** 差$h := f - g$を考えることで$g \\equiv 0$の場合に帰着する（$Z = \\{z \\in \\Omega : h(z) = 0\\}$）。

- **(1) $\\implies$ (2)**：$\\Omega$は空でない開集合なので任意の点$a \\in \\Omega$の開円板$D(a, r) \\subset \\Omega$から$z_n := a + \\frac{r}{n+1} \\in Z \\setminus \\{a\\}$をとれば$z_n \\to a$となる。
- **(2) $\\implies$ (3)**：$a \\in \\Omega$を$Z$の集積点とする（$z_n \\in Z \\setminus \\{a\\},\\ z_n \\to a$）。$D(a, R) \\subset \\Omega$となる半径$R > 0$を1つ選んで固定すると、<!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref--> (1)により$D(a, R)$上でべき級数展開$h(z) = \\sum_{k=0}^\\infty c_k(z - a)^k$（$c_k = \\frac{h^{(k)}(a)}{k!}$）が成り立つ。まず$h$は$\\Omega$上で正則ゆえ連続であり、$h(z_n) = 0$かつ$z_n \\to a$から$c_0 = h(a) = \\lim_{n \\to \\infty} h(z_n) = 0$を得る。

  もしすべての$k \\ge 0$について$c_k = 0$であるという結論が成り立たないと仮定しよう（背理法）。すでに$c_0 = 0$なので、$c_k \\ne 0$となる最小の整数$m \\ge 1$が存在する。ここで任意の$r \\in (0, R)$に対し、$h$のべき級数は$D(a, R)$内で絶対収束するため$\\sum_{k=0}^\\infty \\lvert c_k\\rvert r^k < \\infty$であり、尾部を$r^m > 0$で割ることで
  $$
  \\sum_{j=0}^\\infty \\lvert c_{m+j}\\rvert r^j = \\frac{1}{r^m}\\sum_{k=m}^\\infty \\lvert c_k\\rvert r^k < \\infty
  $$
  を得る。したがってべき級数
  $$
  h_1(z) := \\sum_{j=0}^\\infty c_{m+j}(z - a)^j
  $$
  は任意の$r \\in (0, R)$に対し$z = a + r$で絶対収束するため、<!--ref:complex-powers#thm-6-2|第{n}章 定理 {n}.2-->[第6章 定理 6.2](./ch06-holomorphic-and-complex-powers.md#thm-6-2)<!--/ref--> (2)よりその収束半径は$R$以上であり、同定理(1)より$h_1$は$D(a, R)$上で連続である。しかも$c_0 = \\cdots = c_{m-1} = 0$ゆえ、すべての$z \\in D(a, R)$で
  $$
  h(z) = (z - a)^m h_1(z)
  $$
  と括り出せ、$h_1(a) = c_m \\ne 0$である。したがって連続性からある$\\delta \\in (0, R)$が存在し、すべての$z \\in D(a, \\delta)$で$\\lvert h_1(z)\\rvert \\ge \\frac{\\lvert c_m\\rvert}{2} > 0$となる。ところが$z_n \\to a$かつ$z_n \\ne a$ゆえ十分大きい$n$をとると$z_n \\in D(a, \\delta) \\setminus \\{a\\}$となり、$0 = h(z_n) = (z_n - a)^m h_1(z_n) \\ne 0$という矛盾が生じる。よってすべての$k \\ge 0$で$c_k = 0$、すなわち$h^{(k)}(a) = 0$でなければならない。
- **(3) $\\implies$ (1)**：集合
  $$
  U := \\bigl\\{z \\in \\Omega : \\text{すべての } k \\in \\mathbb{Z}_{\\ge 0} \\text{ に対し } h^{(k)}(z) = 0\\bigr\\}
  $$
  およびその補集合$V := \\Omega \\setminus U$を定義する。仮定(3)より$a \\in U$、すなわち$U \\ne \\emptyset$である。

  まず$U$が開集合であることを示す。任意の$z_0 \\in U$に対し$D(z_0, R) \\subset \\Omega$をとると、<!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref--> (1)の展開$h(z) = \\sum_{k=0}^\\infty \\frac{h^{(k)}(z_0)}{k!}(z - z_0)^k$の各係数がすべて$0$であるから、$D(z_0, R)$全体で$h(z) = 0$となる。したがってその開円板内のすべての点$z \\in D(z_0, R)$でも全階導関数$h^{(k)}(z)$は$0$となり、$D(z_0, R) \\subset U$である。

  次に$V$も開集合であることを示す。任意の$w_0 \\in V$をとると、ある$k \\in \\mathbb{Z}_{\\ge 0}$が存在して$h^{(k)}(w_0) \\ne 0$である。$h^{(k)}$は$\\Omega$上で正則ゆえ連続であるため、ある$r > 0$が存在して$D(w_0, r) \\subset \\Omega$かつすべての$z \\in D(w_0, r)$で$h^{(k)}(z) \\ne 0$となる。よって$D(w_0, r) \\subset V$である。

  以上より$\\Omega = U \\cup V$は2つの交わらない開集合に分割され、$U \\ne \\emptyset$かつ$\\Omega$は連結であるから、$V = \\emptyset$すなわち$U = \\Omega$となる。とくに$k = 0$として$\\Omega$全体で$h(z) = 0$が成り立つ。

最後の零点の孤立性は、(1)$\\iff$(2)の対偶「$h \\not\\equiv 0$ならば零点集合$Z$は$\\Omega$内に集積点を持たない」そのものである。$\\blacksquare$

一致の定理について、仮定を外した場合の反例を2つ確認しておこう。第1に、**「$\\Omega$の連結性」を外すと成り立たない**：たとえば$\\Omega = D(0, 1) \\cup D(3, 1)$の上で$f$を$D(0, 1)$では$0$、$D(3, 1)$では$1$とおけば正則だが、$D(0, 1)$上で$0$に一致しても全体では$0$にならない。第2に、**「集積点$a$が境界点ではなく$\\Omega$の内部に属する」という仮定を外すと成り立たない**：たとえば領域$\\Omega = \\mathbb{C} \\setminus \\{0\\}$上の正則関数$h(z) = \\sin(\\pi/z)$は、$z_n = 1/n \\in \\Omega\\ (n \\in \\mathbb{N})$で$h(z_n) = 0$となり、点列$\\{z_n\\}$は$0$に収束する。しかし$0 \\notin \\Omega$であるため一致の定理は適用できず、実際$h$は恒等的に$0$ではない。さらに実解析との対比も見逃せない<!--mn:mn-8-1-->。

::: margin mn-8-1 | 実解析との対比 | 実解析との対比も見逃せない
実数の世界では、無限回微分可能（$C^\\infty$級）であっても原点で全階導関数が$0$になる非零関数が存在します。たとえば$g(x) = e^{-1/x^2}$（$x > 0$）、$g(x) = 0$（$x \\le 0$）は$\\mathbb{R}$上で$C^\\infty$級かつ負の半直線全体で$0$ですが恒等的には$0$でありません（原点でのテイラー展開が$0$に潰れ、元の関数を復元できない）。

正則関数がこうした「局所的なゼロからの勝手な立ち上がり」を許さないのは、開集合上で複素微分可能なら必ず正の半径のべき級数に展開できる（<!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref-->）という強力な解析性に裏打ちされているからです。
:::

::: tip ここを覚えておこう（後の章への伏線）：一致の定理が保証する「解析接続の絶対的一意性」
実軸上の開区間$(1, \\infty)$全体の上で、あるいは点列$s = 2 + \\frac{1}{n}\\ (n \\in \\mathbb{N})$のように共通の連結な領域$\\Omega \\supset (1, \\infty)$の内部に集積点を持つ点列上で一致する2つの関数が、ともに$\\Omega$上で正則であるならば、<!--ref:identity-continuation#thm-8-1|定理 {n}.1-->[定理 8.1](#thm-8-1)<!--/ref-->によって$\\Omega$全体で完全に一致します（たとえば整数点列$s = 2, 3, 4, \\dots$だけでは$\\Omega$の内部に集積点を持たないため不十分であり、実際に整関数$0$と$\\sin(\\pi s)$はすべての整数で一致しても恒等的には等しくありません）。なお、一致の定理が保証するのは「共通の連結領域上に一価正則な延長が存在するときの一意性」であり、延長そのものの存在や多価関数に対する経路独立性までは保証しない点にも留意してください。

つまり、**実数$s > 1$における全自然数にわたるゼータ級数$\\sum_{n=1}^\\infty n^{-s}$という「たった1本の半直線上の情報」から、共通の連結領域への正則延長が存在しさえすれば、その値は最初からただ1通りに運命づけられている**のです。実際、本章<!--ref:identity-continuation#sec-8-4|§{n}.4-->[§8.4](#sec-8-4)<!--/ref-->では臨界帯$0 < \\operatorname{Re}(s) < 1$を含む穿孔半平面$\\Omega_+ = \\{\\operatorname{Re}(s) > 0\\} \\setminus \\{1\\}$への延長を構成し、さらに後の<!--ch:continuation-->[第13章](./ch13-hankel-continuation-and-trivial-zeros.md)<!--/ch-->では虚軸と実部が負の領域$\\operatorname{Re}(s) \\le 0$（負の整数点を含む）にまで延ばして$\\mathbb{C} \\setminus \\{1\\}$全体への解析接続を確立しますが、どの領域においても非自明零点の位置を含め延長の値は一意に定まります。この意味で、第II部後半から第III部（<!--ch:gamma-function..zeros-->[第12章](./ch12-gamma-function-and-reflection.md)〜[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->）の解析接続と零点計数、さらには第IV部・第V部以降の明示公式と素数分布の主役は「私たちが都合よく作った延長」ではなく、素数の世界がもともと内包している唯一無二の関数$\\zeta(s)$です。
:::

次に、内部の各点での関数値がすべては分からず、周囲の境界上での大きさ$\\lvert f(z)\\rvert$の上界だけが分かっている場面を考えよう。実関数なら$1 - x^2$が端点$x = \\pm 1$で$0$でも内点$x = 0$で$1$へ膨らむように、境界だけを抑えても内側でそれ以上に大きくなる心配がある。ところが正則関数では、平均値の性質と一致の定理を組み合わせることで、領域上の**非定数**正則関数の絶対値は内点で極大値も最大値もとれないという**最大値の原理**が得られる。

<a id="thm-8-2"></a>
> **定理 8.2（最大値の原理）**
> 領域$\\Omega \\subset \\mathbb{C}$上の正則関数$f\\colon \\Omega \\to \\mathbb{C}$について、もし$\\lvert f(z)\\rvert$がある内点$z_0 \\in \\Omega$において$\\Omega$全体での最大値（あるいは局所最大値、すなわちある$\\delta > 0$に対し$z \\in D(z_0, \\delta) \\subset \\Omega$で$\\lvert f(z)\\rvert \\le \\lvert f(z_0)\\rvert$）をとるならば、$f$は$\\Omega$上で定数関数である。

**証明.** 局所最大値をとる点$z_0 \\in \\Omega$と$D(z_0, \\delta) \\subset \\Omega$をとる。任意の$r \\in (0, \\delta)$に対して<!--ref:cauchy-integral#thm-7-4|第{n}章 定理 {n}.4-->[第7章 定理 7.4](./ch07-cauchy-integral-and-analyticity.md#thm-7-4)<!--/ref-->の平均値の性質を用いると、
$$
\\begin{aligned}
\\lvert f(z_0)\\rvert
&= \\left\\lvert \\frac{1}{2\\pi}\\int_0^{2\\pi} f(z_0 + re^{i\\theta})\\,d\\theta\\right\\rvert \\\\
&\\le \\frac{1}{2\\pi}\\int_0^{2\\pi} \\lvert f(z_0 + re^{i\\theta})\\rvert\\,d\\theta \\le \\lvert f(z_0)\\rvert
\\end{aligned}
$$
となる。したがって$\\int_0^{2\\pi} \\bigl(\\lvert f(z_0)\\rvert - \\lvert f(z_0 + re^{i\\theta})\\rvert\\bigr)\\,d\\theta = 0$である。被積分関数は連続かつ非負であるから、すべての$\\theta \\in [0, 2\\pi]$で$\\lvert f(z_0 + re^{i\\theta})\\rvert = \\lvert f(z_0)\\rvert$が成り立つ。$r \\in (0, \\delta)$は任意ゆえ開円板$D(z_0, \\delta)$全体で$\\lvert f(z)\\rvert = \\lvert f(z_0)\\rvert$（定数）となり、<!--ref:complex-powers#prop-6-1|第{n}章 命題 {n}.1-->[第6章 命題 6.1](./ch06-holomorphic-and-complex-powers.md#prop-6-1)<!--/ref--> (2)により$f$は$D(z_0, \\delta)$上で定数関数$c := f(z_0)$である。よって$f$と定数関数$c$は領域$\\Omega$内の開円板$D(z_0, \\delta)$上で一致し、<!--ref:identity-continuation#thm-8-1|定理 {n}.1-->[定理 8.1](#thm-8-1)<!--/ref-->（一致の定理）により$f$は$\\Omega$全体で定数$c$に等しい。$\\blacksquare$

とくに、閉円板$\\overline{D(a, r)}$（$r > 0$）を含む開集合上で$f$が正則であれば、コンパクト集合$\\overline{D(a, r)}$上の連続関数$\\lvert f\\rvert$は最大値をとり、もしそれが開円板$D(a, r)$の内点で達成されれば<!--ref:identity-continuation#thm-8-2|定理 {n}.2-->[定理 8.2](#thm-8-2)<!--/ref-->と連続性により$f$は$\\overline{D(a, r)}$全体で定数となるから、いずれにせよ$\\overline{D(a, r)}$上の$\\lvert f(z)\\rvert$の最大値は必ず円周$\\lvert z - a\\rvert = r$上で達成される。

たとえば$a = 0$かつ$f(0) = 0$のとき、原点周りのべき級数から$z$を括り出した商を$z \\ne 0$で$g(z) := f(z)/z$、$g(0) := f'(0)$と補えば、$g$も$\\overline{D(0, r)}$を含む開集合上で正則になる。したがって上の結論を$g$に適用すると、閉円板$\\overline{D(0, r)}$全体で絶対値$\\lvert g(z)\\rvert$について$\\lvert g(z)\\rvert \\le \\max_{\\lvert w\\rvert = r}\\lvert g(w)\\rvert = \\frac{1}{r}\\max_{\\lvert w\\rvert = r}\\lvert f(w)\\rvert$が成り立つ。この$\\lvert g(z)\\rvert$の評価は、<!--ex:identity-continuation#exr-8-4|問題 {n}.4-->[問題 8.4](../exercises/ex08.md#exr-8-4)<!--/ex-->で$\\lvert f(z)\\rvert \\le \\lvert z\\rvert$を導く計算に使うほか、<!--ch:hadamard-product-->[第16章](./ch16-borel-caratheodory-and-hadamard-product.md)<!--/ch--><!--ref:hadamard-product#sec-16-1|§{n}.1-->[§16.1](./ch16-borel-caratheodory-and-hadamard-product.md#sec-16-1)<!--/ref-->でもまず同じ$\\lvert f(z)\\rvert \\le \\lvert z\\rvert$を証明し、さらにそれを用いて無零点因子を制御する応用へ進む。

---

<a id="sec-8-2"></a>
## §8.2 モレラの定理とワイエルシュトラスの収束定理——正則関数の一様極限はなぜ正則なのか

::: prereq
### 補題 7.1（複素線積分の基本性質と項別積分） | <!--ref:cauchy-integral#lem-7-1|第{n}章 §{n}.1 補題 {n}.1-->[第7章 §7.1 補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref-->
曲線像上で一様収束する連続関数列に対する項別積分。

### 定理 7.1（グルサの補題） | <!--ref:cauchy-integral#thm-7-1|第{n}章 §{n}.1 定理 {n}.1-->[第7章 §7.1 定理 7.1](./ch07-cauchy-integral-and-analyticity.md#thm-7-1)<!--/ref-->
開集合上で正則な関数について、内部に含まれる閉三角形の境界に沿う周回積分が$0$になること。

### 定理 7.2（星形領域における原始関数の存在） | <!--ref:cauchy-integral#thm-7-2|第{n}章 §{n}.2 定理 {n}.2-->[第7章 §7.2 定理 7.2](./ch07-cauchy-integral-and-analyticity.md#thm-7-2)<!--/ref-->
閉三角形の周回積分が$0$となる連続関数に対する、星形領域上の原始関数$F(z) = \\int_{[z_0, z]} f(w)\\,dw$の構成。

### 定理 7.5（正則関数の高階微分・コーシーの評価式） | <!--ref:cauchy-integral#thm-7-5|第{n}章 §{n}.4 定理 {n}.5-->[第7章 §7.4 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref-->
正則関数の導関数もまた正則であること、および円周上の上界$M(r)$による$\\lvert f^{(k)}(z_0)\\rvert$の評価。
:::

実解析の世界では、連続関数や無限回微分可能な関数の列が一様収束しても、その極限が微分可能になるとは限らない（たとえば$C^\\infty$級関数$\\sqrt{x^2 + 1/n}$は、すべての$x \\in \\mathbb{R}$で$0 \\le \\sqrt{x^2 + 1/n} - \\lvert x\\rvert \\le \\frac{1}{\\sqrt{n}}$を満たすため$n \\to \\infty$で$\\mathbb{R}$上において一様に$\\lvert x\\rvert$へ収束するが、極限$\\lvert x\\rvert$は$x = 0$で尖っていて微分できない）。ところが正則関数の世界では、コーシーの積分定理の逆ともいえる**モレラの定理**によって、「各コンパクト集合上での一様極限が再び正則になり、しかも全階導関数まで各コンパクト集合上で一様収束する」という強力な安定性が成り立つ<!--mn:mn-8-2-->。

::: margin mn-8-2 | なぜ導関数まで一様収束するのか | 全階導関数まで各コンパクト集合上で一様収束する
実関数では$\\frac{\\sin(nx)}{n} \\to 0$のように関数自体は一様収束しても、導関数$\\cos(nx)$はたとえば$x = \\pi$で$(-1)^n$と振動して収束しないことが珍しくありません。正則関数でこれが起きない理由は、<!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref--> (3)のコーシーの評価式$\\lvert f_n^{(k)}(z) - f^{(k)}(z)\\rvert \\le \\frac{k!}{r_{\\min}^k}\\sup_{w \\in K'}\\lvert f_n(w) - f(w)\\rvert$にあります。

点$z$での微分のズレは周囲の小さな円周上の値$f_n - f$だけで抑えられるため、$f_n$自身が一様収束すれば、微分の操作さえ積分が肩代わりして自動的に全階導関数を一様収束へ引き上げるのです。
:::

次に、積分や極限で新しい正則関数を次々と作り出すための3つの基本定理——**モレラの定理**、**ワイエルシュトラスの収束定理**、そして**パラメータ付き広義積分の正則性**——を確立しよう。これが手に入れば、ディリクレ級数もガンマ関数もゼータの積分表示もすべて自由に正則関数として扱えるようになる。

<a id="thm-8-3"></a>
> **定理 8.3（モレラの定理とワイエルシュトラスの収束定理）**
> 1. **モレラの定理**（Morera's theorem）：開集合$\\Omega \\subset \\mathbb{C}$上の連続関数$f\\colon \\Omega \\to \\mathbb{C}$が、$\\Omega$に含まれるすべての閉三角形$\\Delta \\subset \\Omega$に対して$\\int_{\\partial\\Delta} f(z)\\,dz = 0$を満たすならば、$f$は$\\Omega$上で正則である。
> 2. **ワイエルシュトラスの収束定理**（Weierstrass's convergence theorem）：開集合$\\Omega \\subset \\mathbb{C}$上で正則な関数の列$\\{f_n\\}_{n=1}^\\infty$が、$\\Omega$内の任意のコンパクト集合（とくに任意の閉円板$\\overline{D(z_0, r)} \\subset \\Omega$）上で関数$f$に一様収束する（この収束を$\\Omega$上の**広義一様収束**、compact uniform convergenceという）とする。このとき極限関数$f$は$\\Omega$上で正則であり、さらに任意の$k \\in \\mathbb{N}$に対して導関数の列$\\{f_n^{(k)}\\}_{n=1}^\\infty$もまた$\\Omega$上で$f^{(k)}$に広義一様収束する。

**証明.** **(1)** **ジャチント・モレラ**（Giacinto Morera）の名を冠するこの定理は局所的な性質なので、任意の$z_0 \\in \\Omega$に対してある開円板$D(z_0, r) \\subset \\Omega$上で$f$が正則であることを示せばよい。<!--ref:cauchy-integral#thm-7-2|第{n}章 定理 {n}.2-->[第7章 定理 7.2](./ch07-cauchy-integral-and-analyticity.md#thm-7-2)<!--/ref--> (1)の証明は、実は「星形領域$D(z_0, r)$上で$f$が連続であり、$D(z_0, r)$内のすべての閉三角形$\\Delta$で$\\int_{\\partial\\Delta} f(w)\\,dw = 0$であること」しか使っていない。したがって$F(z) := \\int_{[z_0, z]} f(w)\\,dw$は$D(z_0, r)$上で正則かつ$F'(z) = f(z)$を満たす。ここで<!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref--> (1)により正則関数$F$の導関数$f = F'$もまた$D(z_0, r)$上で正則である。

**(2)** 各コンパクト集合上の一様収束から、$f$は$\\Omega$上で連続である。$\\Omega$内の任意の閉三角形$\\Delta \\subset \\Omega$をとると、境界$\\partial\\Delta$はコンパクト集合ゆえ$\\{f_n\\}$は$\\partial\\Delta$上で$f$に一様収束する。各$f_n$は$\\Omega$上で正則であるため<!--ref:cauchy-integral#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-cauchy-integral-and-analyticity.md#thm-7-1)<!--/ref--> (1)より$\\int_{\\partial\\Delta} f_n(z)\\,dz = 0$であり、<!--ref:cauchy-integral#lem-7-1|第{n}章 補題 {n}.1-->[第7章 補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref--> (4)の項別積分によって$\\int_{\\partial\\Delta} f(z)\\,dz = \\lim_{n\\to\\infty}\\int_{\\partial\\Delta} f_n(z)\\,dz = 0$となる。ゆえに(1)のモレラの定理から$f$は$\\Omega$上で正則である。

次に任意のコンパクト集合$K \\subset \\Omega$と階数$k \\in \\mathbb{N}$に対し、$\\{f_n^{(k)}\\}$が$K$上で$f^{(k)}$に一様収束することを示す。$K = \\emptyset$のときは空集合上の一様収束は自明ゆえ、以下$K \\ne \\emptyset$として$\\sup_{z \\in K}\\lvert f_n^{(k)}(z) - f^{(k)}(z)\\rvert \\to 0$を確かめればよい。$K$の各点$z \\in K$に対し$\\overline{D(z, 2r_z)} \\subset \\Omega$となる半径$r_z > 0$をとると、開被覆$\\{D(z, r_z)\\}_{z \\in K}$から有限部分被覆$D(z_1, r_1), \\dots, D(z_m, r_m)$（$m \\ge 1,\\ r_j := r_{z_j}$）を選べる。そこで$r_{\\min} := \\min_{1 \\le j \\le m} r_j > 0$とおき、合併集合$K' := \\bigcup_{j=1}^m \\overline{D(z_j, 2r_j)} \\subset \\Omega$を考えると、$K'$は有限個の閉円板の和集合ゆえコンパクト集合である。しかも任意の$z \\in K$に対してある$j$が存在して$z \\in D(z_j, r_j)$（すなわち$\\lvert z - z_j\\rvert < r_j$）であり、半径を$R_z := 2r_j - \\lvert z - z_j\\rvert$とおくと$R_z > r_j \\ge r_{\\min} > 0$を満たし、任意の$w \\in D(z, R_z)$について$\\lvert w - z_j\\rvert \\le \\lvert w - z\\rvert + \\lvert z - z_j\\rvert < 2r_j$となる。したがって$\\overline{D(z, r_{\\min})} \\subset D(z, R_z) \\subset D(z_j, 2r_j) \\subset K' \\subset \\Omega$が成り立ち、$r_{\\min}$より真に大きい半径$R_z$の開円板$D(z, R_z)$が$\\Omega$に収まる。よって$f_n - f$に開円板$D(z, R_z) \\subset \\Omega$と半径$r_{\\min} \\in (0, R_z)$で<!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref--> (3)（コーシーの評価式）を適用すると、
$$
\\begin{aligned}
\\sup_{z \\in K} \\lvert f_n^{(k)}(z) - f^{(k)}(z)\\rvert
&\\le \\frac{k!}{r_{\\min}^k} \\sup_{w \\in K'} \\lvert f_n(w) - f(w)\\rvert \\\\
&\\xrightarrow{n \\to \\infty} 0
\\end{aligned}
$$
となる。よって$f_n^{(k)}$は$\\Omega$上で$f^{(k)}$に広義一様収束する。$\\blacksquare$

---

<a id="sec-8-3"></a>
## §8.3 パラメータ付き広義積分の正則性——ルベーグ積分なしで極限交換を正当化する

::: prereq
### 定理 7.1（グルサの補題） | <!--ref:cauchy-integral#thm-7-1|第{n}章 §{n}.1 定理 {n}.1-->[第7章 §7.1 定理 7.1](./ch07-cauchy-integral-and-analyticity.md#thm-7-1)<!--/ref-->
正則関数の閉三角形の境界に沿う周回積分が$0$になること。

### 定理 7.5（高階導関数の積分公式とコーシーの評価式） | <!--ref:cauchy-integral#thm-7-5|第{n}章 §{n}.4 定理 {n}.5-->[第7章 §7.4 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref-->
円周積分による高階導関数の表示公式および$\\lvert \\partial_s^k f(s_0, t)\\rvert$を抑えるコーシーの評価式。

### 定理 8.3（モレラの定理とワイエルシュトラスの収束定理） | <!--ref:identity-continuation#thm-8-3|第{n}章 §{n}.2 定理 {n}.3-->[第8章 §8.2 定理 8.3](#thm-8-3)<!--/ref-->
三角形周回積分が零であることから正則性を判定するモレラの定理と、広義一様収束極限の正則性・項別微分。
:::

<!--ref:identity-continuation#thm-8-3|定理 {n}.3-->[定理 8.3](#thm-8-3)<!--/ref-->を用いると、ゼータ関数やガンマ関数の積分表示の正則性を保証する**パラメータ付き広義積分の正則性定理**が、ルベーグ積分を一切仮定せずに次のように完全に証明できる<!--mn:mn-8-3-->。ここで見据えている典型例は、次節のゼータ積分$\\int_1^\\infty \\{x\\}x^{-s-1}\\,dx$である。被積分関数$\\{x\\}x^{-s-1}$は各整数点$x = n$で不連続に跳ぶため連続関数だけを前提にすると扱いにくく、しかも$\\operatorname{Re}(s) > 0$全体で一様な可積分優関数はとれない（$\\operatorname{Re}(s) \\to 0+$で積分の収束が悪化するため）。そこで下の定理では、このゼータ積分にそのまま使える十分条件として、有界閉区間ごとの「区分的連続性と片側極限の一様性」およびコンパクト集合$K$ごとの優関数$M_K(t)$を仮定に据える。

::: margin mn-8-3 | 証明の見取り図 | ルベーグ積分を一切仮定せずに次のように完全に証明できる
証明は2段階の極限の橋渡しで進みます。まず有限区間$[c_n, d_n]$上の積分$F_n(s)$では、仮定(2)の区分的連続性に従って$[c_n, d_n]$を有限個の部分閉区間に分割し、各端点の値を片側極限で補って閉区間ごとに同時連続にしたうえで、線積分とパラメータ積分の順序交換（リーマン積分のフビニの定理）を適用します。これにより、三角形周回積分とモレラの定理から$F_n(s)$の正則性が、円周積分とコーシーの高階導関数の積分公式から$F_n^{(k)}(s)$の微分公式が得られます。

次に$[c_n, d_n] \\to (a, b)$へ広げるとき、コンパクト集合$K$上のすべての$s$を一括して抑える優関数$M_K(t)$（$\\int_a^b M_K(t)\\,dt < \\infty$）があるおかげで、$F_n \\to F$が$K$上一様収束に昇格し、ワイエルシュトラスの収束定理によって正則性と全階微分がそのまま$F$へ受け継がれます。
:::

<a id="thm-8-4"></a>
> **定理 8.4（パラメータ付き広義積分の正則性と積分記号下の微分）**
> $\\Omega \\subset \\mathbb{C}$を開集合、$I = (a, b)$（$-\\infty \\le a < b \\le +\\infty$）を開区間とする。関数$f\\colon \\Omega \\times I \\to \\mathbb{C}$が次の3条件を満たすと仮定する：
>
> 1. 任意の固定した$t \\in I$に対して、写像$s \\mapsto f(s, t)$は$\\Omega$上で正則である。
> 2. $I$内の任意の有界閉区間$[c, d] \\subset I$（$c < d$）に対して、$t$の有限個の分割点$c = t_0 < t_1 < \\cdots < t_m = d$が存在し、各$\\Omega \\times (t_{j-1}, t_j)$上で$f(s, t)$は連続、かつ各端点の極限$\\lim_{t \\to t_{j-1}+}f(s, t)$および$\\lim_{t \\to t_j-}f(s, t)$が$\\Omega$の任意のコンパクト集合上で一様に存在する（とくに$f$が$\\Omega \\times I$全体で連続な場合や、$\\{t\\}$のように$t \\in \\mathbb{N}$のみで跳ぶ区分的連続な重みを含む場合をカバーする）。
> 3. **$I$全体で可積分な優関数**：$\\Omega$内の任意のコンパクト集合$K \\subset \\Omega$に対して、$I = (a, b)$内の各有限閉区間上で区分的連続かつ$I$全体で広義可積分な非負関数$M_K\\colon I \\to [0, \\infty)$が存在して、
>
>    $$
>    \\begin{aligned}
>    \\lvert f(s, t)\\rvert &\\le M_K(t) \\qquad (\\forall (s, t) \\in K \\times I), \\\\
>    \\int_a^b M_K(t)\\,dt &< \\infty
>    \\end{aligned}
>    $$
>
>    が成り立つ。
>
> このとき広義リーマン積分<!--mn:mn-8-4-->
>
> $$
> F(s) := \\int_a^b f(s, t)\\,dt = \\lim_{\\substack{c \\to a+ \\\\ d \\to b-}} \\int_c^d f(s, t)\\,dt
> $$
>
> は$\\Omega$上で収束して正則関数を定め、任意の$k \\in \\mathbb{N}$と$s \\in \\Omega$に対して積分記号下の微分
>
> $$
> F^{(k)}(s) = \\int_a^b \\frac{\\partial^k f}{\\partial s^k}(s, t)\\,dt
> $$
>
> が成り立ち、右辺の広義積分もまた絶対収束する。
>
> ::: margin mn-8-4 | 補遺との接続 | 広義リーマン積分
> 実変数に対する広義リーマン積分の一般の極限交換定理は<!--ch:improper-integrals-fubini-->[第18章](./ch18-improper-integrals-and-fubini.md)<!--/ch-->冒頭で正面から証明し、ルベーグ積分への橋渡しは<!--ref:appendix#sec-A-1|{label} §{n}.1-->[巻末補遺 §A.1](./appendix.md#sec-A-1)<!--/ref-->で体系的に扱います。
>
> なお<!--ref:identity-continuation#thm-8-4|定理 {n}.4-->[定理 8.4](#thm-8-4)<!--/ref-->自体は、下の証明のとおり、有界閉区間上のリーマン積分の基本性質と既出の複素解析の基本定理（<!--ref:cauchy-integral#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-cauchy-integral-and-analyticity.md#thm-7-1)<!--/ref-->、<!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref-->、<!--ref:identity-continuation#thm-8-3|定理 {n}.3-->[定理 8.3](#thm-8-3)<!--/ref-->）から自己完結に証明されます。
> :::

**証明.** まず単調な列$c_n \\downarrow a$と$d_n \\uparrow b$（$a < c_n < d_n < b$）を選び、有界閉区間上の積分
$$
F_n(s) := \\int_{c_n}^{d_n} f(s, t)\\,dt
$$
を考える。

**ステップ1：$F_n(s)$が$\\Omega$上で正則であり、$F_n^{(k)}(s) = \\int_{c_n}^{d_n}\\frac{\\partial^k f}{\\partial s^k}(s, t)\\,dt$であること。**
$n$を固定する。条件(2)により$[c_n, d_n]$を有限個の部分閉区間$[t_{j-1}, t_j]$（$c_n = t_0 < t_1 < \\cdots < t_m = d_n$）に分ける。各$j = 1, \\dots, m$に対して関数$g_j\\colon \\Omega \\times [t_{j-1}, t_j] \\to \\mathbb{C}$を、$t \\in (t_{j-1}, t_j)$では$g_j(s, t) := f(s, t)$、両端点では条件(2)の片側極限
$$
\\begin{aligned}
g_j(s, t_{j-1}) &:= \\lim_{t \\to t_{j-1}+} f(s, t), \\\\
g_j(s, t_j) &:= \\lim_{t \\to t_j-} f(s, t)
\\end{aligned}
$$
で定める。まず、開区間$(t_{j-1}, t_j)$内から端点へ近づく点列$\\tau_\\ell \\to t_{j-1}+$（あるいは$\\tau_\\ell \\to t_j-$）をとると、条件(1)より各$s \\mapsto f(s, \\tau_\\ell)$は$\\Omega$上で正則であり、条件(2)より$\\Omega$の任意のコンパクト集合上で$g_j(\\cdot, t_{j-1})$（あるいは$g_j(\\cdot, t_j)$）に一様収束する。したがって<!--ref:identity-continuation#thm-8-3|定理 {n}.3-->[定理 8.3](#thm-8-3)<!--/ref--> (2)（ワイエルシュトラスの収束定理）により、両端点でも$s \\mapsto g_j(s, t_{j-1})$および$s \\mapsto g_j(s, t_j)$は$\\Omega$上で正則（とくに連続）であり、ゆえにすべての$t \\in [t_{j-1}, t_j]$について$s \\mapsto g_j(s, t)$は$\\Omega$上で正則である。

さらに$g_j$は端点を含めて$\\Omega \\times [t_{j-1}, t_j]$上で同時連続である。実際、任意の$s_0 \\in \\Omega$に対してコンパクト近傍$K_0 := \\overline{D(s_0, \\rho)} \\subset \\Omega$（$\\rho > 0$）をとると、$t \\to t_{j-1}+$の極限は$K_0$上で一様であり、かつ$s \\mapsto g_j(s, t_{j-1})$は$s_0$で連続であるから、任意の$\\varepsilon > 0$に対し十分小さい$\\delta_1 > 0$と$\\delta_2 \\in (0, \\rho]$を選ぶことで、$\\lvert s - s_0\\rvert < \\delta_2$かつ$t \\in [t_{j-1}, t_{j-1} + \\delta_1) \\cap [t_{j-1}, t_j]$のとき
$$
\\begin{aligned}
\\lvert g_j(s, t) - g_j(s_0, t_{j-1})\\rvert
&\\le \\lvert g_j(s, t) - g_j(s, t_{j-1})\\rvert \\\\
&\\qquad + \\lvert g_j(s, t_{j-1}) - g_j(s_0, t_{j-1})\\rvert \\\\
&< \\frac{\\varepsilon}{2} + \\frac{\\varepsilon}{2} = \\varepsilon
\\end{aligned}
$$
が成り立つ（右端点$t = t_j$でも同様、内点$t \\in (t_{j-1}, t_j)$では条件(2)より連続）。

ここで各部分区間の積分を
$$
G_j(s) := \\int_{t_{j-1}}^{t_j} g_j(s, t)\\,dt \\qquad (j = 1, \\dots, m)
$$
とおくと、$g_j(s, t)$と$f(s, t)$は両端点でのみ値が異なり得るためリーマン積分は一致し、$F_n(s) = \\sum_{j=1}^m G_j(s)$となる。いま$j$を固定し、$[\\alpha, \\beta] := [t_{j-1}, t_j]$、$g := g_j$と略記する。任意の点$s_0 \\in \\Omega$に対し$s_0$を内点に含む閉円板$K := \\overline{D(s_0, \\rho)} \\subset \\Omega$（$\\rho > 0$）をとると、$g$はコンパクト集合$K \\times [\\alpha, \\beta]$上で連続ゆえ一様連続である。よって$s' \\to s_0$（$s' \\in K$）のとき$\\sup_{t \\in [\\alpha, \\beta]}\\lvert g(s', t) - g(s_0, t)\\rvert \\to 0$となり、$\\lvert G_j(s') - G_j(s_0)\\rvert \\le (\\beta - \\alpha)\\sup_{t \\in [\\alpha, \\beta]}\\lvert g(s', t) - g(s_0, t)\\rvert \\to 0$から$G_j$は$\\Omega$上で連続である。

次に$\\Omega$内の任意の閉三角形$\\Delta \\subset \\Omega$をとると、境界$\\partial\\Delta$の各辺のパラメータ表示上で$(u, t) \\mapsto g(\\gamma(u), t)\\gamma'(u)$は有界閉長方形上の連続関数であるから、リーマン積分のフビニの定理（有界閉長方形上の連続関数の反復積分順序交換、実部・虚部ごとに各辺へ適用）とすべての$t \\in [\\alpha, \\beta]$に対する$s \\mapsto g(s, t)$の正則性（<!--ref:cauchy-integral#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-cauchy-integral-and-analyticity.md#thm-7-1)<!--/ref--> (1)）により、
$$
\\begin{aligned}
\\int_{\\partial\\Delta} G_j(s)\\,ds
&= \\int_{\\partial\\Delta}\\left(\\int_\\alpha^\\beta g(s, t)\\,dt\\right)ds \\\\
&= \\int_\\alpha^\\beta \\left(\\int_{\\partial\\Delta} g(s, t)\\,ds\\right)dt = \\int_\\alpha^\\beta 0\\,dt = 0
\\end{aligned}
$$
が成り立つ。よって<!--ref:identity-continuation#thm-8-3|定理 {n}.3-->[定理 8.3](#thm-8-3)<!--/ref--> (1)（モレラの定理）により各$G_j$は$\\Omega$上で正則であり、その有限和$F_n = \\sum_{j=1}^m G_j$も$\\Omega$上で正則である。

さらに任意の$s_0 \\in \\Omega$と$D(s_0, R) \\subset \\Omega$（$0 < r < R$）に対し、円周$C(s_0, r)$のパラメータ区間$[0, 2\\pi]$と$[\\alpha, \\beta]$の積上で被積分関数は連続であるから、同様に積分順序を交換して<!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref--> (2)を適用すれば、
$$
\\begin{aligned}
G_j^{(k)}(s_0)
&= \\frac{k!}{2\\pi i}\\int_{C(s_0, r)}\\frac{G_j(s)}{(s - s_0)^{k+1}}\\,ds \\\\
&= \\int_\\alpha^\\beta \\left(\\frac{k!}{2\\pi i}\\int_{C(s_0, r)}\\frac{g(s, t)}{(s - s_0)^{k+1}}\\,ds\\right)dt \\\\
&= \\int_\\alpha^\\beta \\frac{\\partial^k g}{\\partial s^k}(s_0, t)\\,dt
\\end{aligned}
$$
が成り立つ。ここで$g$はコンパクト集合$C(s_0, r) \\times [\\alpha, \\beta]$上で一様連続であるため、高階導関数の円周積分表示と<!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref--> (3)により、任意の$t, t' \\in [\\alpha, \\beta]$に対して
$$
\\begin{aligned}
\\left\\lvert \\frac{\\partial^k g}{\\partial s^k}(s_0, t') - \\frac{\\partial^k g}{\\partial s^k}(s_0, t)\\right\\rvert
&\\le \\frac{k!}{r^k}\\sup_{s \\in C(s_0, r)}\\lvert g(s, t') - g(s, t)\\rvert \\\\
&\\xrightarrow{t' \\to t} 0
\\end{aligned}
$$
となる。すなわち$t \\mapsto \\frac{\\partial^k g_j}{\\partial s^k}(s_0, t)$は両端点を含め閉区間$[t_{j-1}, t_j]$上で連続である。開区間$(t_{j-1}, t_j)$上では$\\frac{\\partial^k f}{\\partial s^k}(s_0, t) = \\frac{\\partial^k g_j}{\\partial s^k}(s_0, t)$であるから、元の関数$t \\mapsto \\frac{\\partial^k f}{\\partial s^k}(s_0, t)$は$[c_n, d_n]$上で（同じ議論により$I$内の任意の有限閉区間$[c, d] \\subset I$上でも）区分的連続であり、有限個の分割点での値を変えてもリーマン積分は不変である。したがって$j = 1, \\dots, m$について和をとれば
$$
\\begin{aligned}
F_n^{(k)}(s_0)
&= \\sum_{j=1}^m G_j^{(k)}(s_0) \\\\
&= \\sum_{j=1}^m \\int_{t_{j-1}}^{t_j} \\frac{\\partial^k f}{\\partial s^k}(s_0, t)\\,dt \\\\
&= \\int_{c_n}^{d_n} \\frac{\\partial^k f}{\\partial s^k}(s_0, t)\\,dt
\\end{aligned}
$$
が得られる。

**ステップ2：$F_n(s)$が広義一様収束し、$F$が正則であること。**
任意のコンパクト集合$K \\subset \\Omega$をとると、条件(3)の優関数$M_K(t)$により任意の$s \\in K$と$c \\in (a, c_n],\\ d \\in [d_n, b)$に対して
$$
\\begin{aligned}
\\left\\lvert \\int_c^d f(s, t)\\,dt - \\int_{c_n}^{d_n} f(s, t)\\,dt\\right\\rvert
&\\le \\int_c^{c_n} M_K(t)\\,dt + \\int_{d_n}^d M_K(t)\\,dt \\\\
&\\xrightarrow{n \\to \\infty} 0
\\end{aligned}
$$
が成り立つ（$\\int_a^b M_K(t)\\,dt < \\infty$ゆえ広義積分のコーシー判定条件が$s \\in K$に依らず一様に成り立つ）。したがって$F(s) = \\int_a^b f(s, t)\\,dt$は各点で絶対収束し、かつ$F_n(s)$は$K$上で$F(s)$に一様収束する。<!--ref:identity-continuation#thm-8-3|定理 {n}.3-->[定理 8.3](#thm-8-3)<!--/ref--> (2)（ワイエルシュトラスの収束定理）により、$F$は$\\Omega$上で正則であり、任意の$k \\in \\mathbb{N}$に対して$F_n^{(k)}$も$\\Omega$上で$F^{(k)}$に広義一様収束する。

**ステップ3：$\\frac{\\partial^k f}{\\partial s^k}(s, t)$に対する広義積分の収束と一致。**
任意の点$s_0 \\in \\Omega$を固定する。ステップ1の最後で確認したとおり、$t \\mapsto \\frac{\\partial^k f}{\\partial s^k}(s_0, t)$は$I$内の任意の有限閉区間$[c, d] \\subset I$上で区分的連続ゆえリーマン積分可能である。いま$D(s_0, R) \\subset \\Omega$なる$R > 0$と$0 < r < R$を選び、コンパクト集合$K_r := \\overline{D(s_0, r)} \\subset D(s_0, R) \\subset \\Omega$に対する条件(3)の優関数$M_{K_r}(t)$をとる。任意の$t \\in I$について$s \\mapsto f(s, t)$は$D(s_0, R)$上で正則ゆえ、<!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref--> (3)（コーシーの評価式）から
$$
\\begin{aligned}
\\left\\lvert \\frac{\\partial^k f}{\\partial s^k}(s_0, t)\\right\\rvert
&\\le \\frac{k!}{r^k}\\sup_{w \\in C(s_0, r)} \\lvert f(w, t)\\rvert \\\\
&\\le \\frac{k!}{r^k} M_{K_r}(t) \\qquad (\\forall t \\in I)
\\end{aligned}
$$
が得られる。右辺は$I = (a, b)$全体で広義可積分であるから、広義リーマン積分$\\int_a^b \\frac{\\partial^k f}{\\partial s^k}(s_0, t)\\,dt$は絶対収束し、その値は$c_n \\downarrow a,\\ d_n \\uparrow b$に沿った極限に一致する。ゆえにステップ1・2と合わせて
$$
\\begin{aligned}
\\int_a^b \\frac{\\partial^k f}{\\partial s^k}(s_0, t)\\,dt
&= \\lim_{n \\to \\infty}\\int_{c_n}^{d_n} \\frac{\\partial^k f}{\\partial s^k}(s_0, t)\\,dt \\\\
&= \\lim_{n \\to \\infty} F_n^{(k)}(s_0) = F^{(k)}(s_0)
\\end{aligned}
$$
が成り立つ。$\\blacksquare$

---

<a id="sec-8-4"></a>
## §8.4 ディリクレ級数の正則性と$\\zeta(s)$の$\\operatorname{Re}(s) > 0$への一意的解析接続

::: prereq
### 定理 2.1（算術の基本定理） | <!--ref:arithmetic-abel#thm-2-1|第{n}章 §{n}.1 定理 {n}.1-->[第2章 §2.1 定理 2.1](./ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->
任意の自然数$n \\in \\mathbb{N}$の素因数分解の存在と一意性。

### 補題 4.1（ゼータ級数と対数重み付き級数の収束） | <!--ref:zeta-euler#lem-4-1|第{n}章 §{n}.1 補題 {n}.1-->[第4章 §4.1 補題 4.1](./ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref-->
$\\sigma_1 > 1$、$k \\in \\mathbb{Z}_{\\ge 0}$に対する$\\sum_{n=1}^\\infty n^{-\\sigma_1} < \\infty$と$\\sum_{n=1}^\\infty (\\log n)^k n^{-\\sigma_1} < \\infty$。

### 定理 4.3（実変数ゼータ関数のオイラー積表示） | <!--ref:zeta-euler#thm-4-3|第{n}章 §{n}.3 定理 {n}.3-->[第4章 §4.3 定理 4.3](./ch04-zeta-and-euler-product.md#thm-4-3)<!--/ref-->
集合$\\mathcal{N}_P, \\mathcal{N}_{P, K}$を用いたオイラー積の有限展開の仕組み。

### 定理 5.1（実数$s > 1$における$\\zeta(s)$の逆数と対数微分） | <!--ref:zeta-wall#thm-5-1|第{n}章 §{n}.1 定理 {n}.1-->[第5章 §5.1 定理 5.1](./ch05-log-derivative-and-real-wall.md#thm-5-1)<!--/ref-->
実数$s > 1$に対する$1/\\zeta(s) = \\sum_{n=1}^\\infty \\mu(n)n^{-s}$および$-\\zeta'(s)/\\zeta(s) = \\sum_{n=1}^\\infty \\Lambda(n)n^{-s}$。

### 定理 5.3（実数$s > 1$での$\\zeta(s)$の積分表示） | <!--ref:zeta-wall#thm-5-3|第{n}章 §{n}.3 定理 {n}.3-->[第5章 §5.3 定理 5.3](./ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref-->
すべての実数$s > 1$に対する表示$\\zeta(s) = \\frac{s}{s-1} - s\\int_1^\\infty \\frac{\\{x\\}}{x^{s+1}}\\,dx$。

### 定義 6.2（複素微分可能性と正則関数） | <!--ref:complex-powers#def-6-2|第{n}章 §{n}.1 定義 {n}.2-->[第6章 §6.1 定義 6.2](./ch06-holomorphic-and-complex-powers.md#def-6-2)<!--/ref-->
複素微分係数の定義（増分を実軸方向に制限すれば実微分係数に一致すること）。

### 命題 6.3（正底の複素べき$a^s$とディリクレ項$n^{-s}$の性質） | <!--ref:complex-powers#prop-6-3|第{n}章 §{n}.4 命題 {n}.3-->[第6章 §6.4 命題 6.3](./ch06-holomorphic-and-complex-powers.md#prop-6-3)<!--/ref-->
単項$s \\mapsto n^{-s}$の整関数性、微分$\\frac{d}{ds}(n^{-s}) = -(\\log n)n^{-s}$、および$\\lvert n^{-s}\\rvert = n^{-\\operatorname{Re}(s)}$。

### 定理 8.1（一致の定理） | <!--ref:identity-continuation#thm-8-1|第{n}章 §{n}.1 定理 {n}.1-->[第8章 §8.1 定理 8.1](#thm-8-1)<!--/ref-->
共通の連結領域内に一致集合の集積点があれば2つの正則関数が一致すること。

### 定理 8.3（ワイエルシュトラスの収束定理） | <!--ref:identity-continuation#thm-8-3|第{n}章 §{n}.2 定理 {n}.3-->[第8章 §8.2 定理 8.3](#thm-8-3)<!--/ref-->
広義一様収束する正則関数列の極限の正則性と、級数全体の項別微分。

### 定理 8.4（パラメータ付き広義積分の正則性） | <!--ref:identity-continuation#thm-8-4|第{n}章 §{n}.3 定理 {n}.4-->[第8章 §8.3 定理 8.4](#thm-8-4)<!--/ref-->
区分的連続な被積分関数と$I$全体で可積分な優関数のもとでの広義積分の正則性。
:::

いよいよ<!--ch:complex-powers..identity-continuation-->[第6章](./ch06-holomorphic-and-complex-powers.md)〜[第8章](./ch08-identity-theorem-and-zeta-extension.md)<!--/ch-->で築き上げたすべての武器——複素べき$n^{-s}$、ワイエルシュトラスの収束定理、一致の定理、パラメータ付き広義積分の正則性——を総動員して、**ゼータ関数を実数の壁$s = 1$の向こう側へ、すなわち臨界帯$0 < \\operatorname{Re}(s) < 1$へと解き放つ**。

<a id="thm-8-5"></a>
> **定理 8.5（ディリクレ級数の正則性と$\\zeta(s)$の$\\operatorname{Re}(s) > 0$への一意的解析接続）**
> 1. **ディリクレ級数の正則性**：数論的関数$f\\colon \\mathbb{N} \\to \\mathbb{C}$のディリクレ級数$F(s) = \\sum_{n=1}^\\infty \\frac{f(n)}{n^s}$がある実数$\\sigma_1 \\in \\mathbb{R}$で絶対収束するとき、$F(s)$は開半平面$\\operatorname{Re}(s) > \\sigma_1$上で絶対かつ広義一様収束して正則関数を定め、任意の$k \\in \\mathbb{N}$に対し項別微分$F^{(k)}(s) = (-1)^k \\sum_{n=1}^\\infty \\frac{f(n)(\\log n)^k}{n^s}$が成り立つ。
> 2. **$\\operatorname{Re}(s) > 1$の複素ゼータ関数・オイラー積・無零点性**：$\\zeta(s) = \\sum_{n=1}^\\infty \\frac{1}{n^s}$は$\\operatorname{Re}(s) > 1$上で正則で、絶対収束する積・級数表示
>
>    $$
>    \\begin{aligned}
>    \\zeta(s) &= \\prod_{p \\in \\mathcal{P}} \\frac{1}{1 - p^{-s}}, \\\\
>    \\frac{1}{\\zeta(s)} &= \\sum_{n=1}^\\infty \\frac{\\mu(n)}{n^s}, \\\\
>    -\\frac{\\zeta'(s)}{\\zeta(s)} &= \\sum_{n=1}^\\infty \\frac{\\Lambda(n)}{n^s}
>    \\end{aligned}
>    $$
>
>    が成り立つ。とくに$\\operatorname{Re}(s) > 1$上で$\\zeta(s) \\ne 0$である。
> 3. **$\\operatorname{Re}(s) > 0$への一意的解析接続と$s = 1$の単純極**：穿孔領域$\\Omega_+ := \\{s \\in \\mathbb{C} : \\operatorname{Re}(s) > 0\\} \\setminus \\{1\\}$上で次を定義する：
>
>    $$
>    \\begin{aligned}
>    I(s) &:= \\int_1^\\infty \\frac{\\{x\\}}{x^{s+1}}\\,dx \\qquad (\\operatorname{Re}(s) > 0), \\\\
>    \\zeta(s) &:= \\frac{s}{s - 1} - s I(s) \\qquad (s \\in \\Omega_+).
>    \\end{aligned}
>    $$
>
>    このとき$I(s)$は$\\operatorname{Re}(s) > 0$全体で正則であり、$\\zeta(s)$は$\\Omega_+$上で正則かつ$\\operatorname{Re}(s) > 1$上で(2)の級数と一致する。さらに$(s - 1)\\zeta(s) = s - s(s - 1)I(s)$は$\\operatorname{Re}(s) > 0$へ正則に延長でき、$s = 1$での値は$1$である（よって複素極限$\\lim_{s \\to 1}(s - 1)\\zeta(s) = 1$が成り立ち、$s = 1$は単純極である）。しかも<!--ref:identity-continuation#thm-8-1|定理 {n}.1-->[定理 8.1](#thm-8-1)<!--/ref-->より、$\\Omega_+$上の正則関数として$(1, \\infty)$（あるいは$\\operatorname{Re}(s) > 1$）上で$\\sum_{n=1}^\\infty n^{-s}$と一致する延長はこの関数に限られる。

**証明.** **(1)** <!--ref:complex-powers#prop-6-3|第{n}章 命題 {n}.3-->[第6章 命題 6.3](./ch06-holomorphic-and-complex-powers.md#prop-6-3)<!--/ref--> (1), (3)より、$u_n(s) := f(n)n^{-s}$は整関数で$u_n'(s) = -f(n)(\\log n)n^{-s}$、かつ$\\operatorname{Re}(s) \\ge \\sigma_1$で$\\lvert u_n(s)\\rvert = \\lvert f(n)\\rvert n^{-\\operatorname{Re}(s)} \\le \\lvert f(n)\\rvert n^{-\\sigma_1}$を満たす。$\\sum_{n=1}^\\infty \\lvert f(n)\\rvert n^{-\\sigma_1} < \\infty$より$\\sum_{n=1}^\\infty u_n(s)$は$\\operatorname{Re}(s) \\ge \\sigma_1$で絶対かつ一様収束（とくに$\\operatorname{Re}(s) > \\sigma_1$で広義一様収束）する。よって<!--ref:identity-continuation#thm-8-3|定理 {n}.3-->[定理 8.3](#thm-8-3)<!--/ref--> (2)から$F(s)$は$\\operatorname{Re}(s) > \\sigma_1$で正則であり、任意の$k \\in \\mathbb{N}$に対し$F^{(k)}(s) = \\sum_{n=1}^\\infty u_n^{(k)}(s) = (-1)^k \\sum_{n=1}^\\infty \\frac{f(n)(\\log n)^k}{n^s}$となる。

**(2)** 任意の$\\sigma_1 > 1$に対し、<!--ref:zeta-euler#lem-4-1|第{n}章 補題 {n}.1-->[第4章 補題 4.1](./ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref--> (1), (2)と$\\lvert \\mu(n)\\rvert \\le 1$、$0 \\le \\Lambda(n) \\le \\log n$により、$\\zeta(s)$、$M_0(s) := \\sum_{n=1}^\\infty \\frac{\\mu(n)}{n^s}$、$L_0(s) := \\sum_{n=1}^\\infty \\frac{\\Lambda(n)}{n^s}$は$s = \\sigma_1$で絶対収束する。よって(1)と$\\sigma_1 > 1$の任意性から、これらは$\\operatorname{Re}(s) > 1$で正則である。また複素微分（<!--ref:complex-powers#def-6-2|第{n}章 定義 {n}.2-->[第6章 定義 6.2](./ch06-holomorphic-and-complex-powers.md#def-6-2)<!--/ref-->）で増分を実数$h \\in \\mathbb{R} \\setminus \\{0\\}$に限れば、$(1, \\infty)$上の複素導関数$\\zeta'(s)$は<!--ch:zeta-euler..zeta-wall-->[第4章](./ch04-zeta-and-euler-product.md)〜[第5章](./ch05-log-derivative-and-real-wall.md)<!--/ch-->の実導関数に一致する。すると関数$M_0(s)\\zeta(s) - 1$と$\\zeta(s)L_0(s) + \\zeta'(s)$は$\\operatorname{Re}(s) > 1$で正則かつ<!--ref:zeta-wall#thm-5-1|第{n}章 定理 {n}.1-->[第5章 定理 5.1](./ch05-log-derivative-and-real-wall.md#thm-5-1)<!--/ref--> (1), (2)より$(1, \\infty)$上で$0$となる。$(1, \\infty)$は連結開半平面$\\{\\operatorname{Re}(s) > 1\\}$内に集積点を持つため、<!--ref:identity-continuation#thm-8-1|定理 {n}.1-->[定理 8.1](#thm-8-1)<!--/ref-->より$\\operatorname{Re}(s) > 1$全体で
$$
\\begin{aligned}
M_0(s)\\zeta(s) &= 1, \\\\
\\zeta(s)L_0(s) &= -\\zeta'(s)
\\end{aligned}
$$
が成り立つ。第1式より$\\zeta(s) \\ne 0$が従い、$\\zeta(s)$で割れば$\\frac{1}{\\zeta(s)} = M_0(s)$、$-\\frac{\\zeta'(s)}{\\zeta(s)} = L_0(s)$を得る。

次にオイラー積を示す。以下、$p$は素数を表す。$\\sigma := \\operatorname{Re}(s) > 1$なる$s \\in \\mathbb{C}$を固定し、実数$P \\ge 2$に対して$P$以下の素因数しか持たない自然数の集合（$1$は空積として含む）を
$$
\\mathcal{N}_P := \\{n \\in \\mathbb{N} : p \\mid n \\Rightarrow p \\le P\\ (\\forall p)\\}
$$
とし、$K \\in \\mathbb{N}$に対し$\\mathcal{N}_{P, K} := \\{n \\in \\mathcal{N}_P : \\nu_p(n) \\le K\\ (\\forall p \\le P)\\}$とおく。$P$以下の素数を$p_1 < \\cdots < p_r$と並べると、$\\lvert p_j^{-s}\\rvert = p_j^{-\\sigma} \\le 2^{-\\sigma} < 1$ゆえ、等比級数$\\sum_{k=0}^\\infty p_j^{-ks}$は$(1 - p_j^{-s})^{-1}$に絶対収束する。一方、<!--ref:arithmetic-abel#thm-2-1|第{n}章 定理 {n}.1-->[第2章 定理 2.1](./ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->により<!--ref:zeta-euler#thm-4-3|第{n}章 定理 {n}.3-->[第4章 定理 4.3](./ch04-zeta-and-euler-product.md#thm-4-3)<!--/ref-->と同様に有限積を展開して
$$
\\prod_{j=1}^r \\left(\\sum_{k=0}^K \\frac{1}{p_j^{ks}}\\right) = \\sum_{n \\in \\mathcal{N}_{P, K}} \\frac{1}{n^s}
$$
を得る。$\\sum_{n=1}^\\infty n^{-s}$の絶対収束から部分級数$\\sum_{n \\in \\mathcal{N}_P} n^{-s}$も絶対収束し、$n \\in \\mathcal{N}_P \\setminus \\mathcal{N}_{P, K}$では$n \\ge 2^{K+1}$ゆえ、
$$
\\begin{aligned}
&\\left\\lvert \\sum_{n \\in \\mathcal{N}_P} \\frac{1}{n^s} - \\sum_{n \\in \\mathcal{N}_{P, K}} \\frac{1}{n^s}\\right\\rvert \\\\
&\\quad \\le \\sum_{n = 2^{K+1}}^\\infty \\frac{1}{n^\\sigma} \\xrightarrow{K \\to \\infty} 0
\\end{aligned}
$$
となる。有限個の積で$K \\to \\infty$とすれば$E_P(s) := \\prod_{p \\le P} (1 - p^{-s})^{-1} = \\sum_{n \\in \\mathcal{N}_P} n^{-s}$を得る。さらに$\\{1, \\dots, \\lfloor P\\rfloor\\} \\subseteq \\mathcal{N}_P$より
$$
\\begin{aligned}
\\lvert \\zeta(s) - E_P(s)\\rvert
&= \\left\\lvert \\sum_{n \\in \\mathbb{N} \\setminus \\mathcal{N}_P} \\frac{1}{n^s}\\right\\rvert \\\\
&\\le \\sum_{n > P} \\frac{1}{n^\\sigma} \\xrightarrow{P \\to \\infty} 0
\\end{aligned}
$$
が従い、$\\zeta(s) = \\lim_{P \\to \\infty} E_P(s) = \\prod_{p \\in \\mathcal{P}} (1 - p^{-s})^{-1}$が成り立つ。また任意の素数$p$で$\\lvert 1 - p^{-s}\\rvert \\ge 1 - p^{-\\sigma} \\ge 1 - 2^{-\\sigma} > 0$より
$$
\\left\\lvert \\frac{1}{1 - p^{-s}} - 1\\right\\rvert = \\frac{\\lvert p^{-s}\\rvert}{\\lvert 1 - p^{-s}\\rvert} \\le \\frac{p^{-\\sigma}}{1 - 2^{-\\sigma}}
$$
であり、$\\sum_{p \\in \\mathcal{P}} p^{-\\sigma} \\le \\sum_{n=1}^\\infty n^{-\\sigma} < \\infty$から$\\sum_{p \\in \\mathcal{P}} \\lvert (1 - p^{-s})^{-1} - 1\\rvert < \\infty$となって無限積は絶対収束する（一般論は<!--ch:infinite-products-->[第11章](./ch11-infinite-products-and-sine.md)<!--/ch-->）。

**(3)** $\\Omega := \\{s \\in \\mathbb{C} : \\operatorname{Re}(s) > 0\\}$上で$I(s) := \\int_1^\\infty \\{x\\} x^{-s-1}\\,dx$の正則性を示すため、$f(s, x) := \\{x\\} x^{-s-1}$と$I = (1, \\infty)$に<!--ref:identity-continuation#thm-8-4|定理 {n}.4-->[定理 8.4](#thm-8-4)<!--/ref-->を適用する。

**条件(1)**：固定した$x > 1$に対し$s \\mapsto \\{x\\}x^{-s-1}$は整関数ゆえ$\\Omega$上で正則である。

**条件(2)**：小数部分$\\{x\\} = x - \\lfloor x\\rfloor$が跳ぶのは整数点$x = n \\in \\mathbb{N}$だけである。各区間$(n, n+1)$では、被積分関数$f(s, x) = \\{x\\}x^{-s-1}$は$\\Omega \\times [n, n+1]$全体で同時連続な$h_n(s, x) := (x - n)x^{-s-1}$に一致する。空集合上の一様収束は自明であり、任意の非空コンパクト集合$K \\subset \\Omega$では$h_n$が$K \\times [n, n+1]$上で一様連続ゆえ、$f(s, x) = h_n(s, x)$は$x \\to n+$で$h_n(s, n) = 0$へ、$x \\to (n+1)-$で$h_n(s, n+1) = (n+1)^{-s-1}$へそれぞれ$K$上一様に収束する。任意の有界閉区間$[c, d] \\subset (1, \\infty)$（$c < d$）は内部の有限個の整数点で区切って各$[n, n+1]$へ収められるため、条件(2)が成り立つ。

**条件(3)**：任意のコンパクト集合$K \\subset \\Omega$について、$K = \\emptyset$なら$M_\\emptyset(x) := 0$ととればよい。以下$K \\ne \\emptyset$とする。このとき$s \\mapsto \\operatorname{Re}(s)$は$K$上で最小値$\\sigma_0 := \\min_{s \\in K}\\operatorname{Re}(s) > 0$をとり、すべての$(s, x) \\in K \\times (1, \\infty)$に対し
$$
\\begin{aligned}
\\lvert \\{x\\} x^{-s-1}\\rvert &\\le x^{-\\operatorname{Re}(s)-1} \\le x^{-\\sigma_0 - 1} =: M_K(x), \\\\
\\int_1^\\infty M_K(x)\\,dx &= \\frac{1}{\\sigma_0} < \\infty
\\end{aligned}
$$
が成り立つ。以上により<!--ref:identity-continuation#thm-8-4|定理 {n}.4-->[定理 8.4](#thm-8-4)<!--/ref-->から、$I(s)$は$\\Omega$全体で正則である。

これより$\\zeta_+(s) := \\frac{s}{s - 1} - s I(s)$は$\\Omega_+ = \\Omega \\setminus \\{1\\}$で正則である。また$s \\in \\Omega_+$で$(s - 1)\\zeta_+(s) = s - s(s - 1)I(s)$であり、右辺は$I(s)$の正則性から$\\Omega$全体へ正則に延長され、$s = 1$での値は$1 - 0 = 1 \\ne 0$となる。よって$\\lim_{s \\to 1}(s - 1)\\zeta_+(s) = 1$であり、$s = 1$は単純極である（極と留数の一般論は<!--ch:residues-->[第9章](./ch09-laurent-series-and-residues.md)<!--/ch-->）。

一方、<!--ref:zeta-wall#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](./ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref--> (1)より$(1, \\infty)$上で$\\zeta_+(s) = \\sum_{n=1}^\\infty n^{-s}$が成り立つため、まず半平面$\\{\\operatorname{Re}(s) > 1\\}$上で一致の定理（<!--ref:identity-continuation#thm-8-1|定理 {n}.1-->[定理 8.1](#thm-8-1)<!--/ref-->）を適用すると$\\operatorname{Re}(s) > 1$全体でも$\\zeta_+(s) = \\sum_{n=1}^\\infty n^{-s}$と一致する。次に定義域を$\\Omega_+ = \\Omega \\setminus \\{1\\}$へ広げるが、その際$\\Omega_+$が連結開集合（領域）であることが不可欠になる。実際、任意の2点$z_1, z_2 \\in \\Omega_+$は、線分$[z_1, z_2]$が$1$を通らなければそのまま、通るなら$\\varepsilon \\in \\bigl(0, \\min(1, \\lvert z_1 - 1\\rvert, \\lvert z_2 - 1\\rvert)\\bigr)$をとり$D(1, \\varepsilon)$内の部分を半径$\\varepsilon$の小半円で迂回する連続曲線で$\\Omega_+$内に結べる（弧状連結な開集合が2つの交わらない非空開集合に分割されると、曲線による引き戻しが$[0, 1]$の連結性に反するため、$\\Omega_+$は連結である）。そして半直線$(1, \\infty)$（あるいは$\\{\\operatorname{Re}(s) > 1\\}$）は$\\Omega_+$の内部に集積点を持つため、もう一度<!--ref:identity-continuation#thm-8-1|定理 {n}.1-->[定理 8.1](#thm-8-1)<!--/ref-->を適用すれば、$\\Omega_+$上の正則関数として$(1, \\infty)$（または$\\operatorname{Re}(s) > 1$）上で$\\sum_{n=1}^\\infty n^{-s}$と一致する延長は$\\zeta_+(s)$に限られることが従う。$\\blacksquare$

ここで、3つの表示・関数の有効範囲と性質の違いをはっきり区別しておこう。本書で元のディリクレ級数$\\sum_{n=1}^\\infty n^{-s}$とオイラー積の両方について絶対収束による$\\zeta(s)$の表示を保証した範囲は$\\operatorname{Re}(s) > 1$であり、他方で積分$I(s) = \\int_1^\\infty \\{x\\}x^{-s-1}\\,dx$自体は$\\operatorname{Re}(s) > 0$の全域で正則であるが、$\\zeta_+(s) = \\frac{s}{s - 1} - sI(s)$の右辺第1項には$s = 1$に単純極が残るため、延長$\\zeta_+(s)$が正則である舞台は$\\Omega_+ = \\{\\operatorname{Re}(s) > 0\\} \\setminus \\{1\\}$となる（さらに虚軸や負の実部$\\operatorname{Re}(s) \\le 0$まで延びた$\\mathbb{C} \\setminus \\{1\\}$全域の解析接続は<!--ch:continuation-->[第13章](./ch13-hankel-continuation-and-trivial-zeros.md)<!--/ch-->でハンケル積分を用いて構成する）。

小数部分$\\{x\\}$の積分表示と一致の定理により、実軸を分断していた$s = 1$は平面上で回り込んで反対側へ渡れるたった1つの穴となった<!--mn:mn-8-5-->。これにより臨界帯$0 < \\operatorname{Re}(s) < 1$も定義域に入り、元の級数$\\sum_{n=1}^\\infty n^{-s}$が正の項ばかりで$+\\infty$へ発散する$s = \\frac{1}{2}$でも、一意な延長$\\zeta_+(s)$に代入すれば
$$
\\zeta_+\\!\\left(\\frac{1}{2}\\right) = \\frac{\\frac{1}{2}}{\\frac{1}{2} - 1} - \\frac{1}{2}\\int_1^\\infty \\{x\\}x^{-3/2}\\,dx = -1 - \\frac{1}{2}I\\!\\left(\\frac{1}{2}\\right) < -1 < 0
$$
と有限かつ負の値がただ1つに確定する（臨界帯の実軸区間で$\\zeta(s) < 0$が保たれることと、実際に$s = \\frac{3}{4}$のような臨界帯内の点が形式検証でも解析接続の具体例になることは<!--ref:zeros#sec-17-1|第{n}章 §{n}.1-->[第17章 §17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#sec-17-1)<!--/ref-->および<!--ref:lean-verification#sec-84-2|第{n}章 §{n}.2-->[第84章 §84.2](./ch84-lean-formal-verification.md#sec-84-2)<!--/ref-->でも振り返る）。

::: margin mn-8-5 | 具体値の確認 | 回り込んで反対側へ渡れるたった1つの穴
実際に得られた延長$\\zeta_+(s) = \\frac{1}{s-1} + 1 - s\\int_1^\\infty \\{x\\}x^{-s-1}\\,dx$から$s = 1$の極を取り除いて極限をとると、
$$
\\lim_{s \\to 1}\\left(\\zeta_+(s) - \\frac{1}{s - 1}\\right) = 1 - \\int_1^\\infty \\frac{\\{x\\}}{x^2}\\,dx
$$
となります。区間$[k, k+1]$ごとに積分すると$\\sum_{k=1}^{N-1}\\bigl(\\log\\frac{k+1}{k} - \\frac{1}{k+1}\\bigr) = \\log N - H_N + 1$となるため、極限はオイラー＝マスケローニ定数$\\gamma_{\\mathrm{E}} = \\lim_{N\\to\\infty}(H_N - \\log N) \\approx 0.577216$に一致します。

つまり$\\zeta(s)$は$s = 1$の周りで$\\frac{1}{s-1} + \\gamma_{\\mathrm{E}} + O(s-1)$と振る舞います。
:::

これで$\\zeta(s)$は$\\operatorname{Re}(s) > 0$（$s \\ne 1$）上で正則かつ$s = 1$に1位の極を持つ関数として壁を越えたが、同時に新しい問いも生まれる——「極$s = 1$のように穴が空いた点の周りを積分路が一周するとき、積分はどれだけの量を拾い上げるのか。また今後出会う$\\zeta(s)$の零点では$\\zeta(s)$自身は正則ゆえ、そのまま周回積分しても$0$になって零点の情報は出てこないが、どうすれば積分で零点を捉えられるのか？」。実はそのためにこそ、後で導関数を関数自身で割った**対数微分$\\frac{\\zeta'(s)}{\\zeta(s)}$**をとり、零点を極の留数として浮かび上がらせる発想が鍵になる。続く<!--ch:residues..infinite-products-->[第9章](./ch09-laurent-series-and-residues.md)〜[第11章](./ch11-infinite-products-and-sine.md)<!--/ch-->では、孤立特異点の寄与を測る**留数定理**、対数微分の境界一周積分から内部の零点と極の個数差を数える**偏角原理**、そして零点から関数を組み立てる**無限積**の理論を築き、<!--ch:gamma-function..functional-equation-->[第12章](./ch12-gamma-function-and-reflection.md)〜[第14章](./ch14-functional-equation-and-xi.md)<!--/ch-->で$\\zeta(s)$を$\\mathbb{C} \\setminus \\{1\\}$全域の有理型関数へと解き放つ準備を整える。


<a id="fig-08-01"></a>
::: figure fig-08-01 対話型図解 8.1：特異点$s = 1$の迂回と半平面$\\operatorname{Re}(s) > 0$への$\\zeta(s)$の一意的解析接続
実軸上で$s = 1$の極により分断されていた$\\zeta(s)$が、$\\Omega_+ = \\{\\operatorname{Re}(s) > 0\\} \\setminus \\{1\\}$上では$s = 1$を迂回して繋がり、臨界帯$0 < \\operatorname{Re}(s) < 1$の値が$(1, \\infty)$から一意に定まる様子を、$(s - 1)\\zeta(s)$の$s = 1$での延長値$1$とともに観察する図解。
:::

---

<a id="sec-8-5"></a>
## §8.5 演習問題

---

<a id="col-08-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――ワイエルシュトラスの「円板の鎖」による解析接続とリーマン1859年の飛躍
#### 1. 「1つの数式」と「1つの関数」が切り離された日

18世紀の解析学では、関数はしばしば「$\\sum n^{-s}$」のような特定の解析的表現（数式）と強く結びつけて捉えられていた。オイラー自身は発散級数の形式的操作などを通じて負の整数や$s = 0$における$\\zeta(s)$の値に相当する関係を見出していたものの、級数が収束しない領域で「関数そのもの」をどう厳密に定義し正当化するかという基礎はまだ整っていなかった。

この見方を刷新し、現代的な**解析接続**（analytic continuation）の考え方を確立したのが、ドイツの数学者**カール・ワイエルシュトラス**（Karl Weierstrass）とリーマンであった。ワイエルシュトラスは、正則関数が常に局所的なべき級数（円板）で書けることを足がかりに、ある収束円板の縁近くの点を中心として級数を展開し直すと、新しい収束円板が元の円板の外側へはみ出し得ることに着目した。こうして円板を数珠繋ぎの鎖（chain of disks）のように経路に沿って連ねていくことで、元の数式の収束半径を越えた先へ関数を伸ばしていく手法を体系化したのである（ただし円板の鎖による継続は一般には辿る経路に依存し、対数関数のように特異点の周りを一周すると元の値と食い違う多価性を生じ得る）。さらにワイエルシュトラスは、本章の<!--ref:identity-continuation#thm-8-3|定理 {n}.3-->[定理 8.3](#thm-8-3)<!--/ref-->（ワイエルシュトラスの収束定理）によって「各部分和や切断積分が正則であるとき、その広義一様収束が正則性をそのまま極限へ運ぶ」ことを保証した。

#### 2. 一致の定理が支える一価延長の一意性と1859年のリーマン

これに対して<!--ref:identity-continuation#thm-8-1|定理 {n}.1-->[定理 8.1](#thm-8-1)<!--/ref-->の**一致の定理**が保証するのは、円板の鎖による経路ごとの継続とは区別されるべき「あらかじめ**同じ連結な領域の上に一価の正則関数として延長できたときの一意性**」である。たとえば、ある人が本章<!--ref:identity-continuation#sec-8-4|§{n}.4-->[§8.4](#sec-8-4)<!--/ref-->の「積分表示」を用いて穿孔領域$\\Omega_+ = \\{\\operatorname{Re}(s) > 0\\} \\setminus \\{1\\}$上の正則関数を作り、別の人が「交代級数の商$\\eta(s)/(1 - 2^{1-s})$」（<!--ex:identity-continuation#exr-8-2|問題 {n}.2-->[問題 8.2](../exercises/ex08.md#exr-8-2)<!--/ex-->）や後章の「ハンケル路」を使って延長したとしても、両者がともに正則となる共通の連結な領域の上で実軸$(1, \\infty)$での値が一致している限り、その共通領域全体で**必然的にまったく同じ1つの関数になる**（なお商$\\eta(s)/(1 - 2^{1-s})$がそのまま定義されるのは分母が零にならない$\\{\\operatorname{Re}(s) > 0\\} \\setminus \\{1 + \\frac{2\\pi i k}{\\log 2} : k \\in \\mathbb{Z}\\}$の範囲であり、$s = 1$以外の分母の零点$s_k = 1 + \\frac{2\\pi i k}{\\log 2}\\ (k \\in \\mathbb{Z} \\setminus \\{0\\})$については、<!--ref:identity-continuation#thm-8-5|定理 {n}.5-->[定理 8.5](#thm-8-5)<!--/ref--> (3)の延長との一致から$\\eta(s_k) = 0$が従い、見かけ上の特異点を除いて$\\Omega_+$全体で正則に繋がることが<!--ex:identity-continuation#exr-8-2|問題 {n}.2-->[問題 8.2](../exercises/ex08.md#exr-8-2)<!--/ex-->で確認される）。

1859年論文（[\`[Rie1859]\`](../references/bibliography.md#bib-rie1859)）の冒頭でリーマンは、級数$\\sum_{n=1}^\\infty n^{-s}$とオイラー積が$\\operatorname{Re}(s) > 1$で収束することを述べた直後に、複素積分表示を導入して、$s = 1$に1位の極を持つことを除けばすべての複素数$s \\in \\mathbb{C} \\setminus \\{1\\}$に対して有効な一価正則関数（全平面$\\mathbb{C}$上の有理型関数）として$\\zeta(s)$を定義し直した。1851年の学位論文（[\`[Rie1851]\`](../references/bibliography.md#bib-rie1851)）をはじめとする19世紀半ばの複素関数論において、正則関数の局所的な振る舞いが共通の連結領域全体での値を一意に決めるという構造が明確になっていたからこそ、表示式を差し替えて定義域を押し広げるこの手法が厳密な数学的基盤を持つことになったのである。
:::
`,vn=`# 第<!--chnum:identity-continuation-->8<!--/chnum-->章 演習問題

以下の各問題は、<!--ref:preface#sec-1-1|{label}-->[第1章](../chapters/ch01-preface.md#sec-1-1)<!--/ref-->〜<!--ref:identity-continuation#sec-8-1|{label}（§{n}.1〜§{n}.4）-->[第8章（§8.1〜§8.4）](../chapters/ch08-identity-theorem-and-zeta-extension.md#sec-8-1)<!--/ref-->で導入した定義・補題・命題・定理および大学初年次の微分積分学・線形代数・集合と位相のみを用いて解くことができる。

---

<a id="exr-8-1"></a>
### 問題 8.1（証明｜★★☆）
一致の定理（<!--ref:identity-continuation#thm-8-1|定理 {n}.1-->[定理 8.1](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）の威力と、仮定の重要性を確かめよ。

1. **一致の定理による恒等式の拡張**：実数$x, y \\in \\mathbb{R}$に対して成り立つ加法定理$\\sin(x + y) = \\sin x \\cos y + \\cos x \\sin y$および$\\cos^2 x + \\sin^2 x = 1$のみを出発点とし、一致の定理を2段階で適用することで、すべての複素数$z, w \\in \\mathbb{C}$に対しても$\\sin(z + w) = \\sin z \\cos w + \\cos z \\sin w$および$\\cos^2 z + \\sin^2 z = 1$が成り立つことを示せ（<!--ref:complex-powers#def-6-3|第{n}章 定義 {n}.3-->[第6章 定義 6.3](../chapters/ch06-holomorphic-and-complex-powers.md#def-6-3)<!--/ref-->の級数表示から直接証明することもできるが、ここでは一致の定理の威力を体験することが目的である）。
2. 一致の定理における「集積点$a$は領域$\\Omega$の**内部**に属さなければならない」という仮定を外すと主張が破綻することを、$h(z) := \\sin\\left(\\frac{\\pi}{z}\\right)$（$\\Omega = \\mathbb{C} \\setminus \\{0\\}$）について零点列$z_n = \\frac{1}{n}\\ (n \\in \\mathbb{N})$と点$w = 2$での値$h(2)$を実際に計算して確認せよ。

::: details ヒント
1. まず$y = x_0 \\in \\mathbb{R}$を固定して$z$の整関数$\\sin(z + x_0) - \\sin z\\cos x_0 - \\cos z\\sin x_0$に一致の定理を使い、次に任意の$z = z_0 \\in \\mathbb{C}$を固定して$w$の整関数に一致の定理を使う。
2. $h$は$\\mathbb{C} \\setminus \\{0\\}$上で正則であり、$z_n = 1/n \\to 0$ですが、極限点$0$は$\\Omega$に含まれていません。
:::

::: details 解答
1. 第1に$\\cos^2 z + \\sin^2 z - 1$は整関数であり、実軸$\\mathbb{R} \\subset \\mathbb{C}$上で恒等的に$0$である（$\\mathbb{R}$は$\\mathbb{C}$内に集積点を持つ）。したがって<!--ref:identity-continuation#thm-8-1|定理 {n}.1-->[定理 8.1](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->（一致の定理）により、すべての$z \\in \\mathbb{C}$で$\\cos^2 z + \\sin^2 z = 1$が成り立つ。

   第2に、まず実数$y = x_0 \\in \\mathbb{R}$を任意に固定し、$z$の整関数
   $$
   \\Phi_{x_0}(z) := \\sin(z + x_0) - \\sin z \\cos x_0 - \\cos z \\sin x_0
   $$
   を考える。実軸$z \\in \\mathbb{R}$上で$\\Phi_{x_0}(z) = 0$であるため、一致の定理によりすべての$z \\in \\mathbb{C}$で$\\Phi_{x_0}(z) = 0$が成り立つ。次に複素数$z = z_0 \\in \\mathbb{C}$を任意に固定し、$w$の整関数
   $$
   \\Psi_{z_0}(w) := \\sin(z_0 + w) - \\sin z_0 \\cos w - \\cos z_0 \\sin w
   $$
   を考える。今示したばかりの結果により、すべての実数$w = x_0 \\in \\mathbb{R}$に対して$\\Psi_{z_0}(x_0) = \\Phi_{x_0}(z_0) = 0$である。再び一致の定理を$w \\in \\mathbb{C}$に適用すれば、すべての$w \\in \\mathbb{C}$で$\\Psi_{z_0}(w) = 0$となる。$z_0, w \\in \\mathbb{C}$は任意なので、複素平面全体で加法定理が成り立つ。
2. $\\Omega = \\mathbb{C} \\setminus \\{0\\}$は領域（空でない連結開集合）であり、合成関数$h(z) = \\sin(\\pi/z)$は$\\Omega$上で正則である。任意の$n \\in \\mathbb{N}$に対して$z_n := \\frac{1}{n} \\in \\Omega$は互いに異なる点であり、$h(z_n) = \\sin(n\\pi) = 0$を満たし、かつ$\\lim_{n\\to\\infty} z_n = 0$である。しかし極限点$0$は$\\Omega$の境界点であって$\\Omega$の内部には属さない（$0 \\notin \\Omega$）ため、この零点列での一致だけでは一致の定理を適用できない。実際、$w = 2 \\in \\Omega$で$h(2) = \\sin\\left(\\frac{\\pi}{2}\\right) = 1 \\ne 0$となるため$h$は恒等的に$0$ではなく、「集積点が$\\Omega$の内部に属する」という仮定を外すと主張が破綻する（さらに$h \\not\\equiv 0$であるから、一致の定理の対偶より$h$の零点集合全体にも$\\Omega$内の集積点は存在しない）。$\\blacksquare$
:::

---

<a id="exr-8-2"></a>
### 問題 8.2（証明｜★★★）
1. **交代ゼータ関数$\\eta(s)$と臨界帯の接続**：実変数$s > 0$で考えていたディリクレの交代級数（<!--ex:zeta-wall#exr-5-1|第{n}章 問題 {n}.1-->[第5章 問題 5.1](./ex05.md#exr-5-1)<!--/ex-->）を複素数へ拡張した$\\eta(s) := \\sum_{n=1}^\\infty \\frac{(-1)^{n-1}}{n^s}$を考える。<!--ref:zeta-wall#thm-5-2|第{n}章 定理 {n}.2-->[第5章 定理 5.2](../chapters/ch05-log-derivative-and-real-wall.md#thm-5-2)<!--/ref-->の積分表示の複素版（用いる場合は自力で示せ）、または部分和分と<!--ref:identity-continuation#thm-8-3|定理 {n}.3-->[定理 8.3](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-3)<!--/ref--> (2)（ワイエルシュトラスの収束定理）を用いて、$\\eta(s)$が開半平面$\\operatorname{Re}(s) > 0$上で収束して正則関数を定めることを証明し、さらにすべての$s \\in \\{\\operatorname{Re}(s) > 0\\} \\setminus \\{1\\}$で恒等式
   $$
   \\eta(s) = (1 - 2^{1-s})\\zeta(s)
   $$
   が成り立つことを、<!--ref:identity-continuation#thm-8-5|定理 {n}.5-->[定理 8.5](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (3)と一致の定理から証明せよ。
2. 得られた関係式$\\eta(s) = (1 - 2^{1-s})\\zeta(s)$と<!--ex:zeta-wall#exr-5-1|第{n}章 問題 {n}.1-->[第5章 問題 5.1](./ex05.md#exr-5-1)<!--/ex--> (3)の$\\eta(1) = \\log 2$を用いて、複素平面上でも$\\lim_{s \\to 1}(s - 1)\\zeta(s) = 1$が成り立つことを別ルートから確かめよ（さらに$(1 - 2^{1-s})$の零点$s = 1 + \\frac{2\\pi i k}{\\log 2}\\ (k \\in \\mathbb{Z} \\setminus \\{0\\})$において、なぜ$\\zeta(s)$が極を持たず$\\eta(s) = 0$でなければならないかを説明せよ）。

::: details ヒント
1. $S_N(s) := \\sum_{n=1}^N (-1)^{n-1}n^{-s}$（$S_0(s) := 0$）および$A(t) := \\sum_{1 \\le n \\le t} (-1)^{n-1} \\in \\{0, 1\\}$（$t < 1$では空和で$A(t) = 0$、とくに$A(0) = 0$）とおく。整数$1 \\le M \\le N$に対し有限和の差分を部分和分で整理すると、$S_N(s) - S_{M-1}(s) = \\frac{A(N)}{N^s} - \\frac{A(M-1)}{M^s} + s\\int_M^N \\frac{A(t)}{t^{s+1}}\\,dt$となる（$M = N$の単項尾部も含む）。空でないコンパクト集合$K \\subset \\{\\operatorname{Re}(s) > 0\\}$上では$\\operatorname{Re}(s) \\ge \\sigma_0 > 0$かつ$\\lvert s\\rvert \\le R_0$なので、この尾部が一様に$0$へ収束する。
2. $s \\to 1$で$1 - 2^{1-s} = 1 - e^{-(s-1)\\log 2} = (s-1)\\log 2 + O(\\lvert s-1\\rvert^2)$となります。また$s_k = 1 + \\frac{2\\pi i k}{\\log 2}\\ (k \\ne 0)$は$\\Omega_+$に属するため<!--ref:identity-continuation#thm-8-5|定理 {n}.5-->[定理 8.5](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (3)より$\\zeta(s_k)$は有限値です。
:::

::: details 解答
1. 任意の非負整数$N \\in \\mathbb{Z}_{\\ge 0}$に対して第$N$部分和$S_N(s) := \\sum_{n=1}^N (-1)^{n-1} n^{-s}$（$S_0(s) := 0$）を考えると、各$S_N(s)$は<!--ref:complex-powers#prop-6-3|第{n}章 命題 {n}.3-->[第6章 命題 6.3](../chapters/ch06-holomorphic-and-complex-powers.md#prop-6-3)<!--/ref--> (1)より整関数（とくに$\\Omega := \\{\\operatorname{Re}(s) > 0\\}$上で正則）である。ここで$A(t) := \\sum_{1 \\le n \\le t} (-1)^{n-1}$（$t < 1$では空和で$A(t) = 0$、とくに$A(0) = 0$）とおくと、$A(t)$は常に$0$または$1$のみをとる（とくに$0 \\le A(t) \\le 1$）。また$s = \\sigma + i\\tau\\ (\\sigma, \\tau \\in \\mathbb{R})$に対し$t > 0$の関数$t^{-s} = t^{-\\sigma}\\bigl(\\cos(\\tau\\log t) - i\\sin(\\tau\\log t)\\bigr)$を実部・虚部ごとに$t$で微分すると$\\frac{d}{dt}(t^{-s}) = -s t^{-s-1}$となるから、各$n \\in \\mathbb{N}$に対し$s\\int_n^{n+1} t^{-s-1}\\,dt = \\bigl[-t^{-s}\\bigr]_n^{n+1} = n^{-s} - (n+1)^{-s}$である。したがって任意の整数$1 \\le M \\le N$に対して、$(-1)^{n-1} = A(n) - A(n-1)$を用いて有限和の差分を直接整理すると（$M = N$の単項尾部では途中の和と積分をそれぞれ空和$0$・零区間積分$0$とみなす）、
   $$
   \\begin{aligned}
   S_N(s) - S_{M-1}(s)
   &= \\sum_{n=M}^N \\bigl(A(n) - A(n - 1)\\bigr) n^{-s} \\\\
   &= \\frac{A(N)}{N^s} - \\frac{A(M - 1)}{M^s} + \\sum_{n=M}^{N-1} A(n)\\bigl(n^{-s} - (n+1)^{-s}\\bigr) \\\\
   &= \\frac{A(N)}{N^s} - \\frac{A(M - 1)}{M^s} + s\\int_M^N \\frac{A(t)}{t^{s+1}}\\,dt
   \\end{aligned}
   $$
   が成り立つ（各$[n, n+1)$で$A(t) = A(n)$を用いた）。

   空集合上の一様収束は自明なので、$\\Omega = \\{\\operatorname{Re}(s) > 0\\}$内の任意の空でないコンパクト集合$K$をとる。$K$は空でない有界閉集合ゆえ$\\sigma_0 := \\min_{s \\in K}\\operatorname{Re}(s) > 0$および$R_0 := \\max_{s \\in K}\\lvert s\\rvert < \\infty$が存在する。したがって$s \\in K$と$1 \\le M \\le N$に対して、$\\lvert t^{-s}\\rvert = t^{-\\operatorname{Re}(s)} \\le t^{-\\sigma_0}\\ (t \\ge 1)$より
   $$
   \\begin{aligned}
   \\lvert S_N(s) - S_{M-1}(s)\\rvert
   &\\le \\frac{1}{N^{\\sigma_0}} + \\frac{1}{M^{\\sigma_0}} + R_0 \\int_M^N \\frac{dt}{t^{\\sigma_0 + 1}} \\\\
   &\\le \\frac{2}{M^{\\sigma_0}} + \\frac{R_0}{\\sigma_0 M^{\\sigma_0}} \\xrightarrow{M \\to \\infty} 0
   \\end{aligned}
   $$
   となる。右辺は$s \\in K$および$N \\ge M$に依らないため、コーシーの収束判定条件により$\\{S_N(s)\\}$は$K$上で一様に収束する。よって$\\eta(s) = \\lim_{N \\to \\infty} S_N(s)$は$\\Omega$上で広義一様収束し、<!--ref:identity-continuation#thm-8-3|定理 {n}.3-->[定理 8.3](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-3)<!--/ref--> (2)（ワイエルシュトラスの収束定理）により$\\eta(s)$は開半平面$\\operatorname{Re}(s) > 0$上で正則である。

   さらに$\\operatorname{Re}(s) > 1$においては、$\\sum_{n=1}^\\infty n^{-s}$が絶対収束するため偶数項と奇数項を分けて再配列でき、
   $$
   \\begin{aligned}
   (1 - 2^{1-s})\\zeta(s)
   &= \\sum_{n=1}^\\infty \\frac{1}{n^s} - 2\\sum_{m=1}^\\infty \\frac{1}{(2m)^s} \\\\
   &= \\sum_{n=1}^\\infty \\frac{(-1)^{n-1}}{n^s} = \\eta(s)
   \\end{aligned}
   $$
   が成り立つ。ここで領域$\\Omega_+ := \\{\\operatorname{Re}(s) > 0\\} \\setminus \\{1\\}$上で、両辺$\\eta(s)$および$(1 - 2^{1-s})\\zeta(s)$はいずれも正則であり（<!--ref:identity-continuation#thm-8-5|定理 {n}.5-->[定理 8.5](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (3)）、$\\operatorname{Re}(s) > 1$上で一致している。したがって<!--ref:identity-continuation#thm-8-1|定理 {n}.1-->[定理 8.1](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->（一致の定理）により、すべての$s \\in \\{\\operatorname{Re}(s) > 0\\} \\setminus \\{1\\}$において$\\eta(s) = (1 - 2^{1-s})\\zeta(s)$が成り立つ。
2. <!--ref:identity-continuation#thm-8-5|定理 {n}.5-->[定理 8.5](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (3)より$\\Omega_+ = \\{\\operatorname{Re}(s) > 0\\} \\setminus \\{1\\}$上で$\\zeta(s)$は正則であり、$\\eta(s)$は$\\operatorname{Re}(s) > 0$全体で正則（とくに$s = 1$で連続）である。ここで$h(s) := 1 - 2^{1-s} = 1 - e^{-(s-1)\\log 2}$とおくと、整関数$h(s)$は$h(1) = 0$かつ$h'(1) = \\log 2 \\ne 0$を満たすから、$\\lim_{s\\to 1}\\frac{h(s)}{s - 1} = \\log 2 \\ne 0$である。したがって$s = 1$に十分近い$s \\ne 1$（かつ$s \\in \\Omega_+$）では$\\frac{h(s)}{s - 1} \\ne 0$ゆえ$h(s) = 1 - 2^{1-s} \\ne 0$となり、(1)の等式の両辺を$h(s)$で割って$(s - 1)\\zeta(s) = \\frac{s - 1}{h(s)}\\eta(s)$と表せる。また実軸上の交代調和級数（<!--ex:zeta-wall#exr-5-1|第{n}章 問題 {n}.1-->[第5章 問題 5.1](./ex05.md#exr-5-1)<!--/ex--> (3)）より$\\eta(1) = \\sum_{n=1}^\\infty \\frac{(-1)^{n-1}}{n} = \\log 2$であるから、
   $$
   \\begin{aligned}
   \\lim_{s \\to 1} (s - 1)\\zeta(s)
   &= \\lim_{s \\to 1} \\frac{s - 1}{1 - 2^{1-s}} \\eta(s) \\\\
   &= \\frac{1}{\\log 2} \\cdot \\log 2 = 1
   \\end{aligned}
   $$
   を得る（<!--ref:zeta-wall#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](../chapters/ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref--> (2)の実軸極限の複素版確認である）。

   さらに$k \\in \\mathbb{Z} \\setminus \\{0\\}$に対して$s_k := 1 + \\frac{2\\pi i k}{\\log 2}$とおくと、$2^{1-s_k} = e^{-2\\pi i k} = 1$ゆえ$h(s_k) = 1 - 2^{1-s_k} = 0$となるため、$s = s_k$では比$\\frac{\\eta(s)}{1 - 2^{1-s}}$へそのまま代入することはできない。しかし$s_k \\ne 1$かつ$\\operatorname{Re}(s_k) = 1 > 0$であるため$s_k \\in \\Omega_+$であり、<!--ref:identity-continuation#thm-8-5|定理 {n}.5-->[定理 8.5](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (3)によって$\\zeta(s)$は$s = s_k$の近傍を含め$\\Omega_+$全体で正則であるから、$\\zeta(s)$は$s_k$に極を持たず有限の複素数値$\\zeta(s_k)$をとる。したがって、分母を払った(1)の積の等式$\\eta(s) = (1 - 2^{1-s})\\zeta(s)$に$s = s_k$を代入すれば$\\eta(s_k) = 0 \\cdot \\zeta(s_k) = 0$が得られ、$\\eta(s)$はこれらの点$s_k$をすべて零点として持たなければならない（なお$h'(s_k) = (\\log 2)2^{1-s_k} = \\log 2 \\ne 0$より$s_k$に十分近い$s \\ne s_k$では$h(s) \\ne 0$であり、比$\\frac{\\eta(s)}{1 - 2^{1-s}} = \\zeta(s)$は$s \\to s_k$で有限極限$\\zeta(s_k)$へ収束する）。$\\blacksquare$
:::

---

<a id="exr-8-3"></a>
### 問題 8.3（証明｜★★★）
<!--ch:gamma-function..functional-equation-->[第12章](../chapters/ch12-gamma-function-and-reflection.md)〜[第14章](../chapters/ch14-functional-equation-and-xi.md)<!--/ch-->でゼータ関数の関数等式を証明する際の必須の相棒となる**ガンマ関数**（Gamma function）を、複素数$s \\in \\mathbb{C}$で$\\operatorname{Re}(s) > 0$に対して
$$
\\Gamma(s) := \\int_0^\\infty e^{-t} t^{s-1}\\,dt
$$
と定義する（ただし$t > 0$に対し$t^{s-1} = \\exp\\bigl((s - 1)\\log t\\bigr)$）。

1. 開半平面$\\Omega := \\{s \\in \\mathbb{C} : \\operatorname{Re}(s) > 0\\}$内の任意の空でないコンパクト集合$K \\subset \\Omega$に対して、$\\sigma_1 := \\min_{s \\in K}\\operatorname{Re}(s) > 0$と$\\sigma_2 := \\max_{s \\in K}\\operatorname{Re}(s)$をおき、関数
   $$
   M_K(t) := \\begin{cases} t^{\\sigma_1 - 1} & (0 < t \\le 1), \\\\ e^{-t} t^{\\sigma_2 - 1} & (t > 1) \\end{cases}
   $$
   が$(s, t) \\in K \\times (0, \\infty)$で$\\lvert e^{-t}t^{s-1}\\rvert \\le M_K(t)$を満たし、かつ$\\int_0^\\infty M_K(t)\\,dt < \\infty$であることを証明せよ（$t > 1$の側は$e^{t/2}$のべき級数展開から指数関数とべきを直接比較して評価できる）。
2. <!--ref:identity-continuation#thm-8-4|定理 {n}.4-->[定理 8.4](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->を適用することにより、$\\Gamma(s)$は開半平面$\\operatorname{Re}(s) > 0$上で正則であり、すべての$k \\in \\mathbb{N}$に対して
   $$
   \\Gamma^{(k)}(s) = \\int_0^\\infty e^{-t} t^{s-1} (\\log t)^k\\,dt \\qquad (\\operatorname{Re}(s) > 0)
   $$
   が成り立つことを示せ。
3. 有界閉区間$[\\varepsilon, R]\\ (0 < \\varepsilon < R)$上の部分積分と極限$\\varepsilon \\to 0+,\\ R \\to \\infty$により、すべての$\\operatorname{Re}(s) > 0$で関数等式$\\Gamma(s + 1) = s\\Gamma(s)$を証明し、とくに任意の非負整数$n \\in \\mathbb{Z}_{\\ge 0}$に対して$\\Gamma(n + 1) = n!$が成り立つことを示せ。

::: details ヒント
1. $0 < t \\le 1$のとき$\\log t \\le 0$なので$t^{\\operatorname{Re}(s)-1} \\le t^{\\sigma_1 - 1}$であり、$t > 1$のとき$\\log t > 0$なので$t^{\\operatorname{Re}(s)-1} \\le t^{\\sigma_2 - 1}$である。$t > 1$で$e^{-t/2} t^{\\sigma_2 - 1}$が有界であることを、自然数$m \\ge \\sigma_2$に対して$e^{t/2} > \\frac{(t/2)^m}{m!}$となることから示せば$\\int_1^\\infty e^{-t} t^{\\sigma_2 - 1}\\,dt \\ll_K \\int_1^\\infty e^{-t/2}\\,dt < \\infty$と評価できる。
2. $\\frac{\\partial^k}{\\partial s^k}(e^{-t}t^{s-1}) = e^{-t}\\frac{\\partial^k}{\\partial s^k}\\exp\\bigl((s-1)\\log t\\bigr) = e^{-t}(\\log t)^k t^{s-1}$を用いる。
3. $\\int_\\varepsilon^R e^{-t} t^s\\,dt = \\left[-e^{-t} t^s\\right]_\\varepsilon^R + s\\int_\\varepsilon^R e^{-t} t^{s-1}\\,dt$を計算し、$\\lvert e^{-t}t^s\\rvert = e^{-t}t^{\\operatorname{Re}(s)}$が$\\operatorname{Re}(s) > 0$のもとで$t \\to 0+$および$t \\to +\\infty$の双方で$0$に収束することを確かめる。
:::

::: details 解答
1. $K \\subset \\Omega = \\{\\operatorname{Re}(s) > 0\\}$は空でないコンパクト集合であり写像$s \\mapsto \\operatorname{Re}(s)$は連続であるから、最小値$\\sigma_1 := \\min_{s \\in K}\\operatorname{Re}(s) > 0$と最大値$\\sigma_2 := \\max_{s \\in K}\\operatorname{Re}(s)$が存在する。<!--ref:complex-powers#prop-6-3|第{n}章 命題 {n}.3-->[第6章 命題 6.3](../chapters/ch06-holomorphic-and-complex-powers.md#prop-6-3)<!--/ref--> (3)より$\\lvert e^{-t} t^{s-1}\\rvert = e^{-t} t^{\\operatorname{Re}(s) - 1}$である。
   - $0 < t \\le 1$のとき：$e^{-t} \\le 1$かつ$\\log t \\le 0$なので、$\\operatorname{Re}(s) \\ge \\sigma_1$より$t^{\\operatorname{Re}(s) - 1} \\le t^{\\sigma_1 - 1}$、ゆえに$\\lvert e^{-t}t^{s-1}\\rvert \\le t^{\\sigma_1 - 1} = M_K(t)$。
   - $t > 1$のとき：$\\log t > 0$なので、$\\operatorname{Re}(s) \\le \\sigma_2$より$t^{\\operatorname{Re}(s) - 1} \\le t^{\\sigma_2 - 1}$、ゆえに$\\lvert e^{-t}t^{s-1}\\rvert \\le e^{-t} t^{\\sigma_2 - 1} = M_K(t)$。

   次に$\\int_0^\\infty M_K(t)\\,dt < \\infty$を確かめる。$M_K(t)$は$(0, 1)$および$(1, \\infty)$で連続（$t = 1$での左右極限も存在）であり、$\\sigma_1 > 0$より
   $$
   \\begin{aligned}
   \\int_0^1 M_K(t)\\,dt
   &= \\lim_{\\varepsilon \\to 0+}\\int_\\varepsilon^1 t^{\\sigma_1 - 1}\\,dt \\\\
   &= \\lim_{\\varepsilon \\to 0+}\\frac{1 - \\varepsilon^{\\sigma_1}}{\\sigma_1} = \\frac{1}{\\sigma_1} < \\infty.
   \\end{aligned}
   $$
   また$t > 1$の側については、$\\sigma_2 - 1 \\le m$となる自然数$m \\in \\mathbb{N}$を1つ固定すると、$e^{t/2} = \\sum_{k=0}^\\infty \\frac{(t/2)^k}{k!} > \\frac{t^m}{2^m m!}\\ (t > 0)$が成り立つから、すべての$t > 1$で
   $$
   e^{-t} t^{\\sigma_2 - 1} \\le e^{-t} t^m = e^{-t/2} \\cdot \\frac{t^m}{e^{t/2}} \\le 2^m m!\\, e^{-t/2}
   $$
   となる。したがって任意の$R > 1$に対して
   $$
   \\begin{aligned}
   \\int_1^R M_K(t)\\,dt
   &\\le 2^m m! \\int_1^R e^{-t/2}\\,dt \\\\
   &= 2^{m+1} m!\\bigl(e^{-1/2} - e^{-R/2}\\bigr) \\le 2^{m+1} m!\\,e^{-1/2} < \\infty
   \\end{aligned}
   $$
   となり、$\\int_1^\\infty M_K(t)\\,dt < \\infty$である。よって$\\int_0^\\infty M_K(t)\\,dt < \\infty$が示された。

2. 被積分関数$f(s, t) := e^{-t} t^{s-1} = e^{-t}\\exp\\bigl((s - 1)\\log t\\bigr)$を$\\Omega \\times (0, \\infty)$上で考える。各$t > 0$を固定すると<!--ref:complex-powers#prop-6-3|第{n}章 命題 {n}.3-->[第6章 命題 6.3](../chapters/ch06-holomorphic-and-complex-powers.md#prop-6-3)<!--/ref--> (1)より$s \\mapsto f(s, t)$は整関数ゆえ$\\Omega$上で正則であり、$\\Omega \\times (0, \\infty)$上で連続である（よって<!--ref:identity-continuation#thm-8-4|定理 {n}.4-->[定理 8.4](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->の条件(1), (2)を満たす）。さらに(1)で条件(3)の$I = (0, \\infty)$全体で可積分な優関数$M_K(t)$の存在が確かめられたから（$K = \\emptyset$のときは$M_\\emptyset(t) := 0$とすればよい）、<!--ref:identity-continuation#thm-8-4|定理 {n}.4-->[定理 8.4](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->により$\\Gamma(s) = \\int_0^\\infty f(s, t)\\,dt$は$\\Omega = \\{\\operatorname{Re}(s) > 0\\}$上で正則であり、任意の$k \\in \\mathbb{N}$に対して
   $$
   \\begin{aligned}
   \\Gamma^{(k)}(s)
   &= \\int_0^\\infty \\frac{\\partial^k}{\\partial s^k}\\bigl(e^{-t}\\exp((s - 1)\\log t)\\bigr)\\,dt \\\\
   &= \\int_0^\\infty e^{-t} t^{s-1}(\\log t)^k\\,dt
   \\end{aligned}
   $$
   が成り立つ。

3. $\\operatorname{Re}(s) > 0$なる複素数$s$と$0 < \\varepsilon < R$をとり、$\\frac{d}{dt}(t^s) = s t^{s-1}$（実部・虚部ごとに微分すれば$\\frac{d}{dt}e^{s\\log t} = \\frac{s}{t}e^{s\\log t} = s t^{s-1}$）を用いて有界閉区間$[\\varepsilon, R]$上で部分積分すると、
   $$
   \\begin{aligned}
   \\int_\\varepsilon^R e^{-t} t^s\\,dt
   &= \\Bigl[-e^{-t} t^s\\Bigr]_\\varepsilon^R + s\\int_\\varepsilon^R e^{-t} t^{s-1}\\,dt \\\\
   &= -e^{-R} R^s + e^{-\\varepsilon} \\varepsilon^s + s\\int_\\varepsilon^R e^{-t} t^{s-1}\\,dt
   \\end{aligned}
   $$
   となる。ここで$\\sigma := \\operatorname{Re}(s) > 0$に対して、$\\lvert e^{-\\varepsilon} \\varepsilon^s\\rvert = e^{-\\varepsilon}\\varepsilon^\\sigma \\xrightarrow{\\varepsilon \\to 0+} 0$であり、また(1)と同様の評価から$\\lvert e^{-R} R^s\\rvert = e^{-R} R^\\sigma \\xrightarrow{R \\to \\infty} 0$である。さらに$\\operatorname{Re}(s + 1) = \\sigma + 1 > 0$ゆえ左辺は$\\varepsilon \\to 0+,\\ R \\to \\infty$で$\\Gamma(s + 1)$に収束し、右辺第3項は$s\\Gamma(s)$に収束する。したがってすべての$\\operatorname{Re}(s) > 0$で
   $$
   \\Gamma(s + 1) = s\\Gamma(s)
   $$
   が成り立つ。

   とくに$n = 0$のときは$\\Gamma(1) = \\int_0^\\infty e^{-t}\\,dt = \\lim_{R \\to \\infty}(1 - e^{-R}) = 1 = 0!$が成り立つ。これを初期値とし、任意の$n \\ge 1$に対して$\\Gamma(n) = (n - 1)!$を仮定すると、$s = n > 0$に上の関数等式を適用して$\\Gamma(n + 1) = n\\Gamma(n) = n \\cdot (n - 1)! = n!$を得る。よって数学的帰納法により、すべての非負整数$n \\in \\mathbb{Z}_{\\ge 0}$に対して$\\Gamma(n + 1) = n!$が成り立つ。$\\blacksquare$
:::

---

<a id="exr-8-4"></a>
### 問題 8.4（証明｜★★★）
最大値の原理（<!--ref:identity-continuation#thm-8-2|定理 {n}.2-->[定理 8.2](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-2)<!--/ref-->）と正則関数のべき級数展開（<!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](../chapters/ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref-->）を組み合わせて、複素解析の幾何学的基礎定理である**シュワルツの補題**（Schwarz's lemma）を証明せよ。

単位開円板$D := D(0, 1) = \\{z \\in \\mathbb{C} : \\lvert z\\rvert < 1\\}$上の正則関数$f\\colon D \\to D$（すなわちすべての$z \\in D$で$\\lvert f(z)\\rvert < 1$）が$f(0) = 0$を満たすとする。このとき次を証明せよ：

1. すべての$z \\in D$に対して$\\lvert f(z)\\rvert \\le \\lvert z\\rvert$が成り立ち、さらに$\\lvert f'(0)\\rvert \\le 1$である。
2. もしある点$z_0 \\in D \\setminus \\{0\\}$で等号$\\lvert f(z_0)\\rvert = \\lvert z_0\\rvert$が成り立つか、または$\\lvert f'(0)\\rvert = 1$が成り立つならば、ある絶対値$1$の複素定数$c$（$\\lvert c\\rvert = 1$）が存在して、すべての$z \\in D$で$f(z) = cz$が成り立つ。

::: details ヒント
1. <!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](../chapters/ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref--> (1)と$f(0) = 0$から$f(z) = \\sum_{n=1}^\\infty c_n z^n$と書けるため、$g(z) := \\sum_{n=1}^\\infty c_n z^{n-1}$は$D$全体で正則（$z \\ne 0$で$g(z) = f(z)/z$、$g(0) = f'(0)$）です。任意の$r \\in (0, 1)$に対して円周$\\lvert z\\rvert = r$上で$\\lvert g(z)\\rvert < 1/r$を示し、最大値の原理で閉円板$\\overline{D(0, r)}$内部へ押し込み、$r \\to 1-$の極限をとります。
2. もし$\\lvert g(z_0)\\rvert = 1$または$\\lvert g(0)\\rvert = 1$ならば、$g$の絶対値が領域$D$の内点で最大値$1$をとることになり、<!--ref:identity-continuation#thm-8-2|定理 {n}.2-->[定理 8.2](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-2)<!--/ref-->（最大値の原理）から$g$が定数$c$に潰れます。
:::

::: details 解答
1. $f$は$D(0, 1)$上で正則であり$f(0) = 0$であるから、<!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](../chapters/ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref--> (1)により$D(0, 1)$全体で収束するべき級数展開
   $$
   f(z) = \\sum_{n=1}^\\infty c_n z^n \\qquad (c_1 = f'(0))
   $$
   を持つ（<!--ref:complex-powers#thm-6-2|第{n}章 定理 {n}.2-->[第6章 定理 6.2](../chapters/ch06-holomorphic-and-complex-powers.md#thm-6-2)<!--/ref--> (2)よりこの級数の収束半径は$1$以上である）。そこで$g(z) := \\sum_{n=1}^\\infty c_n z^{n-1} = \\sum_{m=0}^\\infty c_{m+1} z^m$と定義する。任意の$r \\in (0, 1)$に対して<!--ref:complex-powers#thm-6-2|第{n}章 定理 {n}.2-->[第6章 定理 6.2](../chapters/ch06-holomorphic-and-complex-powers.md#thm-6-2)<!--/ref--> (1)より$\\sum_{n=1}^\\infty \\lvert c_n\\rvert r^n < \\infty$であるから、
   $$
   \\sum_{n=1}^\\infty \\lvert c_n\\rvert r^{n-1} = r^{-1}\\sum_{n=1}^\\infty \\lvert c_n\\rvert r^n < \\infty
   $$
   が成り立つ。よって$g(z)$は$z = r$で絶対収束し、<!--ref:complex-powers#thm-6-2|第{n}章 定理 {n}.2-->[第6章 定理 6.2](../chapters/ch06-holomorphic-and-complex-powers.md#thm-6-2)<!--/ref--> (2)と$0 < r < 1$の任意性から$g$の収束半径は$1$以上である。したがって<!--ref:complex-powers#thm-6-3|第{n}章 定理 {n}.3-->[第6章 定理 6.3](../chapters/ch06-holomorphic-and-complex-powers.md#thm-6-3)<!--/ref--> (2)により$g$は$D$上で正則であり、$g(0) = c_1 = f'(0)$、かつ$z \\in D \\setminus \\{0\\}$に対して$g(z) = \\frac{f(z)}{z}$を満たす。

   任意の$z \\in D$を固定し、$\\lvert z\\rvert < r < 1$となる任意の半径$r$をとる。有界閉集合（コンパクト集合）$\\overline{D(0, r)}$上の連続関数$\\lvert g(w)\\rvert$は最大値をとり、もしそれが内部$D(0, r)$内の点で達成されるならば<!--ref:identity-continuation#thm-8-2|定理 {n}.2-->[定理 8.2](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-2)<!--/ref-->より$g$が定数関数となり境界$C(0, r)$上でも同じ最大値をとる。したがっていずれにせよ、円周$C(0, r)$上の点では$\\lvert f(w)\\rvert < 1$より$\\lvert g(w)\\rvert = \\frac{\\lvert f(w)\\rvert}{r} < \\frac{1}{r}$であるから、
   $$
   \\lvert g(z)\\rvert \\le \\sup_{\\lvert w\\rvert = r} \\lvert g(w)\\rvert \\le \\frac{1}{r}
   $$
   が成り立つ。ここで$r \\to 1-$の極限をとれば、すべての$z \\in D$に対して$\\lvert g(z)\\rvert \\le 1$を得る。とくに$z \\ne 0$では$\\lvert f(z)\\rvert \\le \\lvert z\\rvert$（$z = 0$でも$0 \\le 0$で成立）、$z = 0$では$\\lvert f'(0)\\rvert = \\lvert g(0)\\rvert \\le 1$である。
2. 仮に、ある$z_0 \\in D \\setminus \\{0\\}$で$\\lvert f(z_0)\\rvert = \\lvert z_0\\rvert$（すなわち$\\lvert g(z_0)\\rvert = 1$）が成り立つか、または$\\lvert f'(0)\\rvert = \\lvert g(0)\\rvert = 1$が成り立つとする。すると(1)より$D$上のすべての点で$\\lvert g(z)\\rvert \\le 1$であるため、$\\lvert g\\rvert$は領域$D$の内点（$z_0$または$0$）で最大値$1$をとることになる。<!--ref:identity-continuation#thm-8-2|定理 {n}.2-->[定理 8.2](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-2)<!--/ref-->（最大値の原理）により、$g$は$D$上で定数関数$c$でなければならず、$\\lvert c\\rvert = 1$である。ゆえにすべての$z \\in D$で$f(z) = z g(z) = cz$が成り立つ。$\\blacksquare$
:::
`,jn={"fig-08-01":un};export{jn as figures,vn as rawExerciseMarkdown,bn as rawMarkdown};
