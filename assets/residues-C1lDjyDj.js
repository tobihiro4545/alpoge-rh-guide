import{r as w,j as e,M as a}from"./index-Ckdvc-NH.js";import"./katex-Dc8nsIP1.js";const vn=.2,Rn=.8,jn=.02,wn=.8,Nn=1.25,Cn=20,Mn=.01,Fn=1,Gn=.3,ce={s:.5,r:.35,R:3.2,delta:.22},be=.12,dn=.005,X=2*Math.PI,je=-6,on=6,Jn=.72,Qn=[{id:"default",label:"基本（s = 0.50）",params:ce,progress:.12,zoom:"full"},{id:"stage1",label:"① δ → 0+（両岸を閉じる）",params:{s:.35,r:.35,R:3.2,delta:.01},progress:.62,zoom:"full"},{id:"stage2",label:"② 両端極限（r 小・R 大）",params:{s:.5,r:.02,R:20,delta:.01},progress:.12,zoom:"full"},{id:"slow-r",label:"s = 0.20（小 r の消失が遅い）",params:{s:.2,r:.02,R:12,delta:.02},progress:.875,zoom:"inner"},{id:"slow-R",label:"s = 0.80（大 R の減衰が遅い）",params:{s:.8,r:.08,R:20,delta:.02},progress:.375,zoom:"full"},{id:"near-pole",label:"極に近づける（r = 0.78, R = 1.28）",params:{s:.5,r:.78,R:1.28,delta:.16},progress:.375,zoom:"pole"}],et={up:{badge:"① 上岸",tex:"L_+(\\delta)",direction:"r → R（外向き）",colorVar:"var(--krf-up)"},out:{badge:"② 外円",tex:"C_R(\\delta)",direction:"δ → 2π − δ（反時計回り）",colorVar:"var(--krf-out)"},down:{badge:"③ 下岸",tex:"L_-(\\delta)",direction:"R → r（内向き）",colorVar:"var(--krf-down)"},in:{badge:"④ 内円",tex:"C_r(\\delta)",direction:"2π − δ → δ（時計回り）",colorVar:"var(--krf-in)"}};function B(r,s,$){return Math.max(s,Math.min($,r))}function ye(r,s){return Number.isFinite(r)?r:s}function we(r){const s=B(ye(r,be),0,1);return Number((Math.round(s/dn)*dn).toFixed(3))}function Ce(r){return{s:B(ye(r.s,ce.s),vn,Rn),r:B(ye(r.r,ce.r),jn,wn),R:B(ye(r.R,ce.R),Nn,Cn),delta:B(ye(r.delta,ce.delta),Mn,Fn)}}function de(r,s){return{re:r.re+s.re,im:r.im+s.im}}function zn(r,s){return{re:r.re-s.re,im:r.im-s.im}}function In(r,s){const $=s.re*s.re+s.im*s.im;return!Number.isFinite($)||$<=0?{re:Number.NaN,im:Number.NaN}:{re:(r.re*s.re+r.im*s.im)/$,im:(r.im*s.re-r.re*s.im)/$}}function Ze(r){return Math.hypot(r.re,r.im)}function Ne(r,s,$,c){if(r===s)return{re:0,im:0};const m=Math.max(2,$%2===0?$:$+1),f=(s-r)/m,p=c(r),d=c(s);let _=p.re+d.re,i=p.im+d.im;for(let g=1;g<m;g+=1){const R=c(r+g*f),y=g%2===0?2:4;_+=y*R.re,i+=y*R.im}return{re:_*f/3,im:i*f/3}}function ln(r,s,$,c){if(r===s)return 0;const m=Math.max(2,$%2===0?$:$+1),f=(s-r)/m;let p=c(r)+c(s);for(let d=1;d<m;d+=1)p+=(d%2===0?2:4)*c(r+d*f);return p*f/3}function Ee(r,s){if(s>=0){const c=Math.exp(-s);return Math.exp((r-1)*s)/(1+c)}const $=Math.exp(s);return Math.exp(r*s)/(1+$)}function kn(r,s,$,c){const m=Math.cos(c),f=Math.sin(c),p=Math.cos(r*c),d=Math.sin(r*c),_=Math.log(s),i=Math.log($),g=k=>{const b=Math.exp(k),N=Math.exp(r*k),D=N*p,x=N*d,v=1+b*m,P=b*f,Q=v*v+P*P;return{re:(D*v+x*P)/Q,im:(x*v-D*P)/Q}},R=Ne(_,0,320,g),y=Ne(0,i,320,g);return de(R,y)}function yn(r,s,$){const c=Math.pow(s,r),m=k=>{const b=r*k,N=-c*Math.sin(b),D=c*Math.cos(b),x=1+s*Math.cos(k),v=s*Math.sin(k),P=x*x+v*v;return{re:(N*x+D*v)/P,im:(D*x-N*v)/P}},f=Math.abs(1-s),p=Math.min(1,Math.max(.16,2.5*f)),d=Math.PI-p,_=Math.PI+p,i=X-$,g=Ne($,d,256,m),R=Ne(d,_,512,m),y=Ne(_,i,256,m);return de(de(g,R),y)}function nt(r){const s=Ce(r),{s:$,r:c,R:m,delta:f}=s,p=kn($,c,m,f),d=yn($,m,f),_=kn($,c,m,X-f),i={re:-_.re,im:-_.im},g=yn($,c,f),R={re:-g.re,im:-g.im},y=de(p,i),k=de(y,de(d,R)),b=Math.cos(Math.PI*$),N=Math.sin(Math.PI*$),D={re:-b,im:-N},x={re:X*N,im:-X*b},v=Ze(zn(k,x)),P={re:Math.cos(X*$),im:Math.sin(X*$)},Q={re:1-P.re,im:-P.im},Be=Math.log(c),Ke=Math.log(m),t=ln(Be,0,320,ne=>Ee($,ne))+ln(0,Ke,320,ne=>Ee($,ne)),se={re:Q.re*t,im:Q.im*t},Ue=Ze(zn(y,se)),Ge=In(y,Q),me=Math.PI/N,Je=Math.max(0,me-t),o=Math.pow(c,$)/$*ln(0,1,256,ne=>ne<=0?1:1/(1+c*Math.pow(ne,1/$))),l=B(o/me,0,1),ee=X-2*f,Z=ee*Math.pow(m,$)/(m-1),Me=ee*Math.pow(c,$)/(1-c),Fe=Math.min(1-c,m-1);return{params:s,integralUp:p,integralOut:d,integralDown:i,integralIn:R,closedSum:k,exactResidue:D,exactTwoPiIRes:x,closedResidualError:v,phaseFactor:P,bankFactor:Q,bankSum:y,bankLimitDeltaZero:se,bankDeltaGap:Ue,bankQuotient:Ge,finiteRealIntegral:t,exactFullRealIntegral:me,realTailGap:Je,innerTailRatio:l,mlBoundOut:Z,mlBoundIn:Me,minDistToPole:Fe}}function tt(r,s){const{s:$,r:c,R:m,delta:f}=Ce(r),p=B(ye(s,be),0,1),d=X-2*f;let _,i,g;if(p<.25){_="up";const D=p/.25;i=c+(m-c)*D,g=f}else if(p<.5){_="out";const D=(p-.25)/.25;i=m,g=f+d*D}else if(p<.75){_="down";const D=(p-.5)/.25;i=m-(m-c)*D,g=X-f}else{_="in";const D=(p-.75)/.25;i=c,g=X-f-d*D}const R={re:i*Math.cos(g),im:i*Math.sin(g)},y=Math.pow(i,$-1),k=($-1)*g,b={re:y*Math.cos(k),im:y*Math.sin(k)},N=In(b,{re:1+R.re,im:R.im});return{segment:_,progress:p,z:R,radius:i,arg:g,powerVal:b,integrandVal:N}}function at(r,s,$){const{r:c,R:m,delta:f}=Ce(r);if(!Number.isFinite(s)||!Number.isFinite($))return be;const p=Math.cos(f),d=Math.sin(f),_=X-2*f;let i=Number.POSITIVE_INFINITY,g=be;{const b=B(s*p+$*d,c,m),N=Math.hypot(s-b*p,$-b*d);N<i&&(i=N,g=.25*((b-c)/(m-c)))}{const b=B(s*p-$*d,c,m),N=Math.hypot(s-b*p,$+b*d);N<i&&(i=N,g=.5+.25*((m-b)/(m-c)))}const R=Math.atan2($,s),y=R<0?R+X:R,k=B(y,f,X-f);{const b=Math.hypot(s-m*Math.cos(k),$-m*Math.sin(k));b<i&&(i=b,g=.25+.25*((k-f)/_))}{const b=Math.hypot(s-c*Math.cos(k),$-c*Math.sin(k));b<i&&(i=b,g=.75+.25*((X-f-k)/_))}return B(g,0,1)}const rt={"-":"⁻",0:"⁰",1:"¹",2:"²",3:"³",4:"⁴",5:"⁵",6:"⁶",7:"⁷",8:"⁸",9:"⁹"};function it(r){return String(r).split("").map(s=>rt[s]??s).join("")}function cn(r,s=4){if(!Number.isFinite(r))return"—";const $=.5*Math.pow(10,-s),c=Math.abs(r)<$?0:r;return`${c<0?"−":""}${Math.abs(c).toFixed(s)}`}function q(r,s=4){if(!Number.isFinite(r.re)||!Number.isFinite(r.im))return"—";const $=.5*Math.pow(10,-s),c=Math.abs(r.re)<$?0:r.re,m=Math.abs(r.im)<$?0:r.im,f=`${c<0?"−":""}${Math.abs(c).toFixed(s)}`,p=m<0?" − ":" + ",d=`${Math.abs(m).toFixed(s)}i`;return`${f}${p}${d}`}function qe(r){if(!Number.isFinite(r))return"—";if(r<1e-13)return"< 10⁻¹³";if(r<1e-4){const s=Math.floor(Math.log10(r));return`${(r/Math.pow(10,s)).toFixed(1)} × 10${it(s)}`}return r.toFixed(4)}function Xe(r){if(!Number.isFinite(r))return"—";const s=r*180/Math.PI;return`${r.toFixed(2)} rad（${s.toFixed(1)}°）`}function ze(r){if(Math.abs(r)<1e-9)return"0";const s=r<0?"−":"",$=Math.abs(r);return Math.abs($-Math.round($))<1e-6?`${s}${Math.round($)}`:Math.abs($*10-Math.round($*10))<1e-5?`${s}${$.toFixed(1)}`:`${s}${$.toFixed(2)}`}function Ve(r,s,$){const c=s-r;if(c<=0||!Number.isFinite(c))return[0];const m=c/Math.max(2,$-1),f=Math.pow(10,Math.floor(Math.log10(m))),p=m/f;let d;p<=1.2?d=1*f:p<=2.2?d=2*f:p<=3.5?d=2.5*f:p<=7?d=5*f:d=10*f;const _=Math.ceil(r/d-1e-9)*d,i=[];for(let g=_;g<=s+d*1e-6;g+=d){const R=Math.abs(g)<d*1e-6?0:Number(g.toFixed(6));i.push(R)}return i}function Ye(r,s,$,c,m){const f=r.filter(_=>{const i=s(_);return Number.isFinite(i)&&i>=c&&i<=m}),p=[],d=f.find(_=>Math.abs(_)<1e-9);d!==void 0&&p.push(d);for(const _ of f){if(d!==void 0&&Math.abs(_)<1e-9)continue;const i=s(_);p.every(g=>Math.abs(s(g)-i)>=$)&&p.push(_)}return p.sort((_,i)=>_-i),p}function ke(r,s,$,c,m=8.5,f=4.2){const p=r-$*m,d=s-c*m,_=-c,i=$,g=p+_*f,R=d+i*f,y=p-_*f,k=d-i*f;return`${r.toFixed(2)},${s.toFixed(2)} ${g.toFixed(2)},${R.toFixed(2)} ${y.toFixed(2)},${k.toFixed(2)}`}function bn(r,s){const[$,c]=w.useState(s);return w.useEffect(()=>{const m=r.current;if(!m)return;const f=d=>{d>0&&c(d)};if(f(m.getBoundingClientRect().width),typeof ResizeObserver>"u"){const d=()=>f(m.getBoundingClientRect().width);return window.addEventListener("resize",d),()=>window.removeEventListener("resize",d)}const p=new ResizeObserver(d=>{for(const _ of d)f(_.contentRect.width)});return p.observe(m),()=>p.disconnect()},[r]),$}function st(){const r=w.useId(),s=w.useRef(null),$=w.useRef(null),c=w.useRef(null),m=w.useRef(!1),f=bn(s,360),p=bn($,360),d=f<380,_=p<380,[i,g]=w.useState(ce),[R,y]=w.useState(be),[k,b]=w.useState("full"),[N,D]=w.useState("vectors"),x=w.useMemo(()=>nt(i),[i]),v=w.useMemo(()=>tt(i,R),[i,R]),P=w.useCallback((n,h)=>{g(u=>Ce({...u,[n]:h}))},[]),Q=w.useCallback(()=>{g(ce),y(be),b("full"),D("vectors")},[]),Be=w.useCallback(n=>{g(Ce(n.params)),y(n.progress),n.zoom&&b(n.zoom)},[]),Ke=w.useCallback(n=>Math.abs(i.s-n.params.s)<1e-4&&Math.abs(i.r-n.params.r)<1e-4&&Math.abs(i.R-n.params.R)<1e-4&&Math.abs(i.delta-n.params.delta)<1e-4,[i]),t=w.useMemo(()=>{const n=d?{W:300,H:276,padL:42,padR:14,padT:20,padB:38,tickFs:11,labelFs:11.5}:{W:420,H:356,padL:48,padR:16,padT:22,padB:42,tickFs:11.5,labelFs:12},h=n.W-n.padL-n.padR,u=n.H-n.padT-n.padB;let C=0,O;k==="full"?(C=0,O=i.R*1.18):k==="pole"?(C=-.22,O=1.42):(C=0,O=Math.max(.06,i.r*2.45));const j=Math.min(h,u)/(2*O),V=h/(2*j),U=u/(2*j),W=C-V,E=C+V,K=-U,H=U,M=S=>n.padL+(S-W)*j,z=S=>n.padT+(H-S)*j,Y=Ye(Ve(W,E,d?5:6),M,d?42:48,n.padL+10,n.padL+h-10),te=Ye(Ve(K,H,d?5:6),z,26,n.padT+10,n.padT+u-10),{r:L,R:I,delta:G}=i,A=Math.cos(G),T=Math.sin(G),$e={x:M(L*A),y:z(L*T)},fe={x:M(I*A),y:z(I*T)},Ie={x:M(-I),y:z(0)},oe={x:M(I*A),y:z(-I*T)},J={x:M(L*A),y:z(-L*T)},re={x:M(-L),y:z(0)},ae=L*j,ie=I*j,Qe=`M ${$e.x.toFixed(3)} ${$e.y.toFixed(3)} L ${fe.x.toFixed(3)} ${fe.y.toFixed(3)}`,he=`M ${fe.x.toFixed(3)} ${fe.y.toFixed(3)} A ${ie.toFixed(3)} ${ie.toFixed(3)} 0 0 0 ${Ie.x.toFixed(3)} ${Ie.y.toFixed(3)} A ${ie.toFixed(3)} ${ie.toFixed(3)} 0 0 0 ${oe.x.toFixed(3)} ${oe.y.toFixed(3)}`,Pe=`M ${oe.x.toFixed(3)} ${oe.y.toFixed(3)} L ${J.x.toFixed(3)} ${J.y.toFixed(3)}`,Le=`M ${J.x.toFixed(3)} ${J.y.toFixed(3)} A ${ae.toFixed(3)} ${ae.toFixed(3)} 0 0 1 ${re.x.toFixed(3)} ${re.y.toFixed(3)} A ${ae.toFixed(3)} ${ae.toFixed(3)} 0 0 1 ${$e.x.toFixed(3)} ${$e.y.toFixed(3)}`,pe=9/j,De=W+pe,en=E-pe,F=K+pe,xe=H-pe,_e=Math.max(L,De/A,F/T),ue=Math.min(I,en/A,xe/T),le=Math.max(0,ue-_e),ve=le*j>=24,Ae=_e+le*.42,fn=Math.max(L,De/A,-xe/T),Pn=Math.min(I,en/A,-F/T),hn=Math.max(0,Pn-fn),Ln=hn*j>=24,pn=fn+hn*.68,Dn=ve?ke(M(Ae*A),z(Ae*T),A,-T):null,An=Ln?ke(M(pn*A),z(-pn*T),-A,-T):null,xn=9/j,ge=5.5/j,nn=0>=W+xn&&0<=E-xn,Tn=ie>=18&&nn&&I>=K+ge&&I<=H-ge,Sn=ie>=18&&nn&&-I>=K+ge&&-I<=H-ge,On=Tn?ke(M(0),z(I),-1,0):null,Wn=Sn?ke(M(0),z(-I),1,0):null,Hn=ae>=13&&nn&&L>=K+ge&&L<=H-ge?ke(M(0),z(L),1,0,7.5,3.6):null,Te=M(v.z.re),Se=z(v.z.im),Oe=6.7,qn=k!=="full"&&(Te<n.padL-Oe||Te>n.padL+h+Oe||Se<n.padT-Oe||Se>n.padT+u+Oe),_n=Math.hypot(Te-M(0),Se-z(0));let tn="";if(_n>=20){const S=Math.min(20,_n*.48),We=M(0),He=z(0),un=We+S,gn=He,Re=v.arg;if(Re<=Math.PI){const sn=We+S*Math.cos(Re),$n=He-S*Math.sin(Re);tn=`M ${un.toFixed(2)} ${gn.toFixed(2)} A ${S.toFixed(2)} ${S.toFixed(2)} 0 0 0 ${sn.toFixed(2)} ${$n.toFixed(2)}`}else{const sn=We-S,$n=He,Kn=We+S*Math.cos(Re),Un=He-S*Math.sin(Re);tn=`M ${un.toFixed(2)} ${gn.toFixed(2)} A ${S.toFixed(2)} ${S.toFixed(2)} 0 0 0 ${sn.toFixed(2)} ${$n.toFixed(2)} A ${S.toFixed(2)} ${S.toFixed(2)} 0 0 0 ${Kn.toFixed(2)} ${Un.toFixed(2)}`}}const Xn=-1>=W-.02&&-1<=E+.02,an=1*j,Vn=k==="full"&&ae<4,Yn=k==="full"&&an<16,Zn=k==="full"&&an<11,rn=Math.min(I,Math.max(0,E)/A,Math.max(0,H)/T),En=rn>L?rn*T*j:0,Bn=rn>L&&En<3.5;return{dims:n,plotW:h,plotH:u,minX:W,maxX:E,minY:K,maxY:H,scale:j,mapX:M,mapY:z,xTicks:Y,yTicks:te,pathUp:Qe,pathOut:he,pathDown:Pe,pathIn:Le,arrowUp:Dn,arrowDown:An,arrowOutTop:On,arrowOutBottom:Wn,arrowInTop:Hn,curX:Te,curY:Se,isCurrentPointOutOfView:qn,argArcPath:tn,poleVisible:Xn,unitCircleRadiusPx:an,rPx:ae,isInnerTiny:Vn,isPoleOriginCrowded:Yn,isPoleOriginVeryCrowded:Zn,isBanksCrowded:Bn}},[d,k,i,v]),se=w.useCallback((n,h)=>{const u=c.current;if(!u)return;const C=u.getBoundingClientRect();if(C.width<=0||C.height<=0)return;const O=(n-C.left)/C.width*t.dims.W,j=(h-C.top)/C.height*t.dims.H,V=t.minX+(O-t.dims.padL)/t.scale,U=t.maxY-(j-t.dims.padT)/t.scale;y(we(at(i,V,U)))},[t,i]),Ue=w.useCallback(n=>{m.current=!0,n.currentTarget.setPointerCapture(n.pointerId),se(n.clientX,n.clientY)},[se]),Ge=w.useCallback(n=>{m.current&&se(n.clientX,n.clientY)},[se]),me=w.useCallback(n=>{m.current=!1,n.currentTarget.hasPointerCapture(n.pointerId)&&n.currentTarget.releasePointerCapture(n.pointerId)},[]),Je=w.useCallback(n=>{const h=n.shiftKey?dn:.01;n.key==="ArrowRight"||n.key==="ArrowUp"?(n.preventDefault(),y(u=>we(((u+h)%1+1)%1))):n.key==="ArrowLeft"||n.key==="ArrowDown"?(n.preventDefault(),y(u=>we(((u-h)%1+1)%1))):n.key==="PageUp"?(n.preventDefault(),y(u=>we(((u+.125)%1+1)%1))):n.key==="PageDown"?(n.preventDefault(),y(u=>we(((u-.125)%1+1)%1))):n.key==="Home"?(n.preventDefault(),y(0)):n.key==="End"&&(n.preventDefault(),y(1))},[]),o=w.useMemo(()=>{const n=_?{W:300,H:276,padL:44,padR:14,padT:20,padB:38,tickFs:11,labelFs:11.5}:{W:420,H:356,padL:50,padR:16,padT:22,padB:42,tickFs:11.5,labelFs:12},h=n.W-n.padL-n.padR,u=n.H-n.padT-n.padB,C={re:0,im:0},O=x.integralUp,j=x.bankSum,V=de(j,x.integralOut),U=x.closedSum,W=x.exactTwoPiIRes,E=x.bankLimitDeltaZero,K=[C,O,j,V,U,W,E];let H=0,M=0,z=0,Y=0;for(const F of K)!Number.isFinite(F.re)||!Number.isFinite(F.im)||(F.re<H&&(H=F.re),F.re>M&&(M=F.re),F.im<z&&(z=F.im),F.im>Y&&(Y=F.im));const te=.5*(H+M),L=.5*(z+Y),I=Math.max(M-H,Y-z,2.4)*1.28,G=Math.min(h,u)/I,A=h/(2*G),T=u/(2*G),$e=te-A,fe=te+A,Ie=L-T,oe=L+T,J=F=>n.padL+(F-$e)*G,re=F=>n.padT+(oe-F)*G,ae=Ye(Ve($e,fe,_?4:5),J,_?42:48,n.padL+10,n.padL+h-10),ie=Ye(Ve(Ie,oe,_?4:5),re,26,n.padT+10,n.padT+u-10),Qe=[{id:"up",from:C,to:O,colorVar:"var(--krf-up)"},{id:"down",from:O,to:j,colorVar:"var(--krf-down)"},{id:"out",from:j,to:V,colorVar:"var(--krf-out)"},{id:"in",from:V,to:U,colorVar:"var(--krf-in)"}].map(F=>{const xe=J(F.from.re),_e=re(F.from.im),ue=J(F.to.re),le=re(F.to.im),ve=Math.hypot(ue-xe,le-_e),Ae=ve>=10?ke(ue,le,(ue-xe)/ve,(le-_e)/ve,8,3.8):null;return{...F,sx1:xe,sy1:_e,sx2:ue,sy2:le,arrow:Ae}}),he=J(W.re),Pe=re(W.im),Le=he>n.padL+h*.62,pe=Le?he-9:he+9,De=B(Pe-9,n.padT+15,n.padT+u-8);return{dims:n,plotW:h,plotH:u,mapX:J,mapY:re,xTicks:ae,yTicks:ie,vectors:Qe,p2:j,bankLim:E,target:W,tx:he,ty:Pe,targetLabelX:pe,targetLabelY:De,targetLabelAnchor:Le?"end":"start"}},[_,x]),l=w.useMemo(()=>{const n=_?{W:300,H:276,padL:44,padR:14,padT:24,padB:38,tickFs:11,labelFs:11.5}:{W:420,H:356,padL:50,padR:16,padT:26,padB:42,tickFs:11.5,labelFs:12},h=n.W-n.padL-n.padR,u=n.H-n.padT-n.padB,C=z=>n.padL+(z-je)/(on-je)*h,O=z=>n.padT+(1-z/Jn)*u,j=Math.log(i.r),V=Math.log(i.R),U=O(0),W=(z,Y,te)=>{if(Y<=z)return"";const L=[`M ${C(z).toFixed(2)} ${U.toFixed(2)}`];for(let I=0;I<=te;I+=1){const G=z+(Y-z)*I/te,A=Ee(i.s,G);L.push(`L ${C(G).toFixed(2)} ${O(A).toFixed(2)}`)}return L.push(`L ${C(Y).toFixed(2)} ${U.toFixed(2)} Z`),L.join(" ")},E=[],K=180;for(let z=0;z<=K;z+=1){const Y=je+(on-je)*z/K,te=Ee(i.s,Y);E.push(`${z===0?"M":"L"} ${C(Y).toFixed(2)} ${O(te).toFixed(2)}`)}const H=_?[-6,-3,0,3,6]:[-6,-4,-2,0,2,4,6],M=[0,.2,.4,.6];return{dims:n,plotW:h,plotH:u,mapX:C,mapY:O,uIn:j,uOut:V,xIn:C(j),xOut:C(V),leftAreaPath:W(je,j,48),midAreaPath:W(j,V,96),rightAreaPath:W(V,on,48),curvePath:E.join(" "),xTicks:H,yTicks:M}},[_,i.s,i.r,i.R]),ee=x.minDistToPole<=Gn+1e-9,Z=et[v.segment],Me=w.useMemo(()=>ee?{warn:!0,node:e.jsxs(e.Fragment,{children:["極 ",e.jsx(a,{tex:"z = -1"})," までの最小距離が"," ",e.jsx("span",{className:"krf-mono",children:x.minDistToPole.toFixed(2)})," ","まで縮まり、円弧の ML 上界の分母が小さくなって評価が緩みます。それでも極を囲む限り、4 区間の複素積分の和は厳密値"," ",e.jsx(a,{tex:"2\\pi i\\operatorname{Res}_{z=-1} f(z)"})," に一致し続けます。"]})}:i.s<=.3&&i.r<=.08?{warn:!1,node:e.jsxs(e.Fragment,{children:[e.jsx(a,{tex:`r = ${i.r.toFixed(2)}`})," は見た目にはごく小さいのに、",e.jsx(a,{tex:`s = ${i.s.toFixed(2)}`})," では"," ",e.jsx(a,{tex:`r^s \\approx ${Math.pow(i.r,i.s).toFixed(3)}`})," ","の減衰が緩やかなため内円積分 ",e.jsx(a,{tex:"I_{\\mathrm{in}}"})," と左裾野（全体の約"," ",e.jsxs("span",{className:"krf-mono",children:[(x.innerTailRatio*100).toFixed(0),"%"]}),"）が大きく残ります。"]})}:i.s>=.7&&i.R>=10?{warn:!1,node:e.jsxs(e.Fragment,{children:[e.jsx(a,{tex:`s = ${i.s.toFixed(2)}`})," では"," ",e.jsx(a,{tex:`R^{s-1} \\approx ${Math.pow(i.R,i.s-1).toFixed(3)}`})," ","の減衰が遅いため、",e.jsx(a,{tex:`R = ${i.R.toFixed(2)}`})," でも外円積分"," ",e.jsx(a,{tex:"I_{\\mathrm{out}}"})," と右裾野がはっきりと残ります。"]})}:i.delta<=.03?{warn:!1,node:e.jsxs(e.Fragment,{children:["第 1 段階（固定した ",e.jsx(a,{tex:"r, R"})," で"," ",e.jsx(a,{tex:"\\delta \\to 0+"}),"）に近づいています。両岸の和"," ",e.jsx(a,{tex:"I_{\\mathrm{up}} + I_{\\mathrm{down}}"})," は"," ",e.jsx(a,{tex:"(1 - e^{2\\pi i s})\\int_r^R \\frac{x^{s-1}}{1+x}\\,dx"})," ","に近づきますが、有限の ",e.jsx(a,{tex:"\\delta > 0"})," ではまだ両岸の極限値とのずれがあります。両岸の和と留数定理で得る閉路全体の和との差は、内円"," ",e.jsx(a,{tex:"I_{\\mathrm{in}}"})," と外円 ",e.jsx(a,{tex:"I_{\\mathrm{out}}"})," ","の 2 本の円弧の寄与が埋めており、全区間実積分との差である両裾野は第 2 段階の"," ",e.jsx(a,{tex:"r \\to 0+,\\ R \\to \\infty"})," で縮みます。"]})}:{warn:!1,node:e.jsxs(e.Fragment,{children:["まず ",e.jsx(a,{tex:"r, R"})," を固定したまま ",e.jsx(a,{tex:"\\delta"})," ","を小さくすると両岸が ",e.jsx(a,{tex:"(1 - e^{2\\pi i s})\\int_r^R \\frac{x^{s-1}}{1+x}\\,dx"})," ","に収束し（第 1 段階）、続いて ",e.jsx(a,{tex:"r"})," を小さく・",e.jsx(a,{tex:"R"})," を大きくすると両円弧が ",e.jsx(a,{tex:"0"})," ","へ縮んで全区間公式 ",e.jsx(a,{tex:"\\frac{\\pi}{\\sin\\pi s}"})," が現れます（第 2 段階）。"]})},[ee,x.minDistToPole,x.innerTailRatio,i.s,i.r,i.R,i.delta]),Fe=`${r}-left-clip`,ne=`${r}-rvec-clip`,mn=`${r}-rreal-clip`;return e.jsxs("section",{className:"krf-fig","aria-label":"対話型図解 9.1：鍵穴周回路と極の留数",children:[e.jsxs("div",{className:"krf-fig-head",children:[e.jsxs("h4",{className:"krf-fig-title",children:["対話型図解 9.1：鍵穴周回路と極 ",e.jsx(a,{tex:"z = -1"})," の留数"]}),e.jsxs("p",{className:"krf-fig-sub",children:["正実軸 ",e.jsx(a,{tex:"[0, +\\infty)"})," を切断して"," ",e.jsx(a,{tex:"0 < \\arg z < 2\\pi"})," の枝を選び、4 区間の複素積分を実測して留数定理と実積分公式"," ",e.jsx(a,{tex:"\\int_0^\\infty \\frac{x^{s-1}}{1+x}\\,dx = \\frac{\\pi}{\\sin\\pi s}"})," ","の繋がりを確かめます（定理は ",e.jsx(a,{tex:"0 < \\operatorname{Re}(s) < 1"})," ","の複素 ",e.jsx(a,{tex:"s"})," で成り立ち、本図では実数"," ",e.jsx(a,{tex:"s \\in [0.20, 0.80]"})," を動かします）。"]})]}),e.jsxs("div",{className:"krf-toolbar",children:[e.jsxs("div",{className:"krf-toolbar-top",children:[e.jsx("span",{className:"krf-toolbar-label",children:"観察プリセット（予想 → 操作）"}),e.jsxs("div",{className:"krf-toolbar-actions",children:[e.jsx("span",{className:`krf-status-pill ${ee?"is-amber":"is-ok"}`,role:"status","aria-live":"polite",children:ee?`極 −1 に接近（最小距離 ${x.minDistToPole.toFixed(2)}）`:`閉路和と 2πi Res の差 ${qe(x.closedResidualError)}`}),e.jsx("button",{type:"button",className:"krf-chip-btn is-sm is-reset",onClick:Q,children:"リセット"})]})]}),e.jsx("div",{className:"krf-preset-row",role:"group","aria-label":"観察プリセット",children:Qn.map(n=>{const h=Ke(n);return e.jsx("button",{type:"button",className:`krf-chip-btn is-sm${h?" is-active":""}`,"aria-pressed":h,onClick:()=>Be(n),children:n.label},n.id)})})]}),e.jsxs("div",{className:"krf-panels-grid",children:[e.jsxs("div",{className:"krf-plot-card",children:[e.jsxs("div",{className:"krf-plot-head",children:[e.jsxs("span",{className:"krf-plot-heading",children:["複素 ",e.jsx(a,{tex:"z"})," 平面：鍵穴周回路"," ",e.jsx(a,{tex:"\\Gamma_{r,R,\\delta}"})]}),e.jsx("span",{className:"krf-plot-note",children:"縦横 1:1・ドラッグ／矢印キーで巡回"})]}),e.jsx("div",{ref:s,className:"krf-svg-wrap",children:e.jsxs("svg",{ref:c,className:"krf-svg is-interactive",viewBox:`0 0 ${t.dims.W} ${t.dims.H}`,tabIndex:0,role:"application","aria-label":`鍵穴周回路の複素平面図。現在 ${Z.badge}、半径 ${v.radius.toFixed(2)}、偏角 ${Xe(v.arg)}。${t.isCurrentPointOutOfView?"現在点は拡大表示範囲の外にあります。":""}ドラッグまたは矢印キー（Shift併用で微調整、PageUp・PageDown、Home・End）で巡回位置を移動できます。`,onPointerDown:Ue,onPointerMove:Ge,onPointerUp:me,onPointerCancel:me,onKeyDown:Je,children:[e.jsx("defs",{children:e.jsx("clipPath",{id:Fe,children:e.jsx("rect",{x:t.dims.padL,y:t.dims.padT,width:t.plotW,height:t.plotH})})}),e.jsx("rect",{x:t.dims.padL,y:t.dims.padT,width:t.plotW,height:t.plotH,fill:"var(--bg-sub)"}),t.xTicks.map(n=>{const h=t.mapX(n),u=Math.abs(n)<1e-9;return e.jsxs("g",{children:[e.jsx("line",{x1:h,y1:t.dims.padT,x2:h,y2:t.dims.padT+t.plotH,stroke:u?"var(--krf-axis)":"var(--krf-grid)",strokeWidth:u?"1.2":"1"}),e.jsx("text",{x:h,y:t.dims.padT+t.plotH+16,textAnchor:"middle",fontSize:t.dims.tickFs,className:"krf-svg-math",fill:"var(--text-sub)",children:ze(n)})]},`lx-${n}`)}),t.yTicks.map(n=>{const h=t.mapY(n),u=Math.abs(n)<1e-9;return e.jsxs("g",{children:[e.jsx("line",{x1:t.dims.padL,y1:h,x2:t.dims.padL+t.plotW,y2:h,stroke:u?"var(--krf-axis)":"var(--krf-grid)",strokeWidth:u?"1.2":"1"}),e.jsx("text",{x:t.dims.padL-7,y:h+4,textAnchor:"end",fontSize:t.dims.tickFs,className:"krf-svg-math",fill:"var(--text-sub)",children:ze(n)})]},`ly-${n}`)}),e.jsxs("g",{clipPath:`url(#${Fe})`,children:[t.unitCircleRadiusPx>=8&&t.unitCircleRadiusPx<=t.plotW*2.5&&e.jsx("circle",{cx:t.mapX(0),cy:t.mapY(0),r:t.unitCircleRadiusPx,fill:"none",stroke:"var(--text-sub)",strokeOpacity:"0.28",strokeWidth:"1",strokeDasharray:"3,3"}),e.jsx("line",{x1:t.mapX(0),y1:t.mapY(0),x2:t.dims.padL+t.plotW,y2:t.mapY(0),stroke:"var(--krf-cut)",strokeWidth:t.isBanksCrowded?"1.6":"2.4",strokeDasharray:"6,4"}),t.isInnerTiny&&!t.isPoleOriginCrowded&&e.jsx("circle",{cx:t.mapX(0),cy:t.mapY(0),r:"6.5",fill:"none",stroke:"var(--krf-in)",strokeWidth:"1.3",strokeDasharray:"2,2",opacity:"0.85"}),e.jsx("path",{d:t.pathOut,fill:"none",stroke:"var(--krf-out)",strokeWidth:v.segment==="out"?"3.4":"2.3",strokeLinecap:"round"}),e.jsx("path",{d:t.pathUp,fill:"none",stroke:"var(--krf-up)",strokeWidth:v.segment==="up"?"3.4":"2.3",strokeLinecap:"round"}),e.jsx("path",{d:t.pathDown,fill:"none",stroke:"var(--krf-down)",strokeWidth:v.segment==="down"?"3.4":"2.3",strokeLinecap:"round"}),e.jsx("path",{d:t.pathIn,fill:"none",stroke:"var(--krf-in)",strokeWidth:v.segment==="in"?"3.4":"2.3",strokeLinecap:"round"}),t.arrowUp&&e.jsx("polygon",{points:t.arrowUp,fill:"var(--krf-up)"}),t.arrowOutTop&&e.jsx("polygon",{points:t.arrowOutTop,fill:"var(--krf-out)"}),t.arrowOutBottom&&e.jsx("polygon",{points:t.arrowOutBottom,fill:"var(--krf-out)"}),t.arrowDown&&e.jsx("polygon",{points:t.arrowDown,fill:"var(--krf-down)"}),t.arrowInTop&&e.jsx("polygon",{points:t.arrowInTop,fill:"var(--krf-in)"}),e.jsx("line",{x1:t.mapX(0),y1:t.mapY(0),x2:t.curX,y2:t.curY,stroke:Z.colorVar,strokeWidth:"1.2",strokeDasharray:"3,2.5",opacity:"0.72"}),t.argArcPath&&e.jsx("path",{d:t.argArcPath,fill:"none",stroke:Z.colorVar,strokeWidth:"1.5",opacity:"0.88"}),e.jsx("circle",{cx:t.mapX(0),cy:t.mapY(0),r:t.isPoleOriginVeryCrowded?"1.2":t.isPoleOriginCrowded?"1.9":"2.8",fill:t.isPoleOriginVeryCrowded?"var(--krf-cut)":"var(--bg-main)",stroke:t.isPoleOriginVeryCrowded?"none":"var(--krf-cut)",strokeWidth:t.isPoleOriginCrowded?"1.2":"1.6"}),t.poleVisible&&e.jsxs("g",{transform:`translate(${t.mapX(-1).toFixed(2)}, ${t.mapY(0).toFixed(2)})`,children:[e.jsx("circle",{r:t.isPoleOriginVeryCrowded?"4.2":ee?"11.5":"7.5",fill:"var(--krf-pole-halo)",stroke:ee?"var(--krf-pole)":"none",strokeWidth:"1.2",strokeDasharray:"2.5,2"}),e.jsx("line",{x1:t.isPoleOriginVeryCrowded?"-2.6":"-4.8",y1:t.isPoleOriginVeryCrowded?"-2.6":"-4.8",x2:t.isPoleOriginVeryCrowded?"2.6":"4.8",y2:t.isPoleOriginVeryCrowded?"2.6":"4.8",stroke:"var(--krf-pole)",strokeWidth:t.isPoleOriginVeryCrowded?"1.8":"2.3",strokeLinecap:"round"}),e.jsx("line",{x1:t.isPoleOriginVeryCrowded?"2.6":"4.8",y1:t.isPoleOriginVeryCrowded?"-2.6":"-4.8",x2:t.isPoleOriginVeryCrowded?"-2.6":"-4.8",y2:t.isPoleOriginVeryCrowded?"2.6":"4.8",stroke:"var(--krf-pole)",strokeWidth:t.isPoleOriginVeryCrowded?"1.8":"2.3",strokeLinecap:"round"}),e.jsx("text",{x:t.isPoleOriginVeryCrowded?"-5":"-7",y:t.isPoleOriginVeryCrowded?"15":"17",textAnchor:"end",fontSize:t.dims.tickFs,fontWeight:"700",className:"krf-svg-math",fill:"var(--krf-pole)",stroke:"var(--bg-sub)",strokeWidth:"3.2",paintOrder:"stroke",children:"−1"})]}),e.jsx("circle",{cx:t.curX,cy:t.curY,r:"5.6",fill:Z.colorVar,stroke:"var(--bg-main)",strokeWidth:"2.1"})]}),e.jsx("rect",{x:t.dims.padL,y:t.dims.padT,width:t.plotW,height:t.plotH,fill:"none",stroke:"var(--text-sub)",strokeWidth:"1.1"}),e.jsxs("text",{x:t.dims.padL+t.plotW*.5,y:t.dims.H-6,textAnchor:"middle",fontSize:t.dims.labelFs,className:"krf-svg-math",fill:"var(--text-sub)",children:["Re(",e.jsx("tspan",{className:"krf-svg-math-it",children:"z"}),")"]}),e.jsxs("text",{x:13,y:t.dims.padT+t.plotH*.5,textAnchor:"middle",fontSize:t.dims.labelFs,className:"krf-svg-math",fill:"var(--text-sub)",transform:`rotate(-90 13 ${t.dims.padT+t.plotH*.5})`,children:["Im(",e.jsx("tspan",{className:"krf-svg-math-it",children:"z"}),")"]})]})}),e.jsx("div",{className:"krf-plot-subbar",children:e.jsx("div",{className:"krf-segmented",role:"group","aria-label":"複素平面の表示範囲",children:[{id:"full",label:"全体表示"},{id:"pole",label:"極 −1・内円"},{id:"inner",label:"原点・内円拡大"}].map(n=>e.jsx("button",{type:"button",className:`krf-segmented-btn${k===n.id?" is-active":""}`,"aria-pressed":k===n.id,onClick:()=>b(n.id),children:n.label},n.id))})}),t.isCurrentPointOutOfView&&e.jsxs("div",{className:"krf-mini-hint is-info krf-mini-hint-row",role:"status",children:[e.jsxs("span",{children:["拡大表示中のため、現在の巡回点 ",e.jsx(a,{tex:"z(p)"}),"（",Z.badge,"・",e.jsx(a,{tex:`\\lvert z\\rvert = ${v.radius.toFixed(2)}`}),"）は表示範囲の外にあります。「全体表示」へ切り替えると現在点を確認できます。"]}),e.jsx("button",{type:"button",className:"krf-chip-btn is-sm",onClick:()=>b("full"),children:"全体表示へ"})]}),(t.isInnerTiny||t.isPoleOriginCrowded||t.isBanksCrowded)&&e.jsxs("p",{className:"krf-mini-hint",children:["座標は真値のまま描画しているため、現在の縮尺では",t.isPoleOriginCrowded?e.jsxs(e.Fragment,{children:["原点・内円 ",e.jsx(a,{tex:"C_r"}),"（半径 ",i.r.toFixed(2),"）と極"," ",e.jsx(a,{tex:"z = -1"})," が近接",t.isBanksCrowded?e.jsxs(e.Fragment,{children:["し、角 ",e.jsx(a,{tex:`\\delta = ${i.delta.toFixed(2)}`})," rad の上下岸"," ",e.jsx(a,{tex:"L_\\pm"})," が切断と重なって見えます。上の「極 −1・内円」で極と内円の分離を、「原点・内円拡大」や"," ",e.jsx(a,{tex:"\\delta"})," を広げる操作で内円の向きと上下岸の開きを確認できます。"]}):e.jsxs(e.Fragment,{children:["して見えます。上の「極 −1・内円」で極と内円の分離を、「原点・内円拡大」で内円の向きと角"," ",e.jsx(a,{tex:"\\delta"})," を確認できます。"]})]}):t.isInnerTiny?e.jsxs(e.Fragment,{children:["内円 ",e.jsx(a,{tex:"C_r"}),"（半径 ",i.r.toFixed(2),"）が原点周りの点線位置に小さく収まり",t.isBanksCrowded?e.jsxs(e.Fragment,{children:["、角 ",e.jsx(a,{tex:`\\delta = ${i.delta.toFixed(2)}`})," rad の上下岸"," ",e.jsx(a,{tex:"L_\\pm"})," も切断と重なって見えます。上の「原点・内円拡大」や"," ",e.jsx(a,{tex:"\\delta"})," を広げる操作で内円の向きと上下岸の開きを確認できます。"]}):e.jsxs(e.Fragment,{children:["ます。上の「原点・内円拡大」で時計回りの向きと角 ",e.jsx(a,{tex:"\\delta"})," ","を拡大確認できます。"]})]}):e.jsxs(e.Fragment,{children:["角 ",e.jsx(a,{tex:`\\delta = ${i.delta.toFixed(2)}`})," rad の上下岸"," ",e.jsx(a,{tex:"L_\\pm"})," が切断 ",e.jsx(a,{tex:"[0, +\\infty)"})," ","に重なって見えます。",k==="inner"?e.jsxs(e.Fragment,{children:[e.jsx(a,{tex:"\\delta"})," を少し広げると上下岸と切断の分離を確認できます。"]}):e.jsxs(e.Fragment,{children:["上の「原点・内円拡大」や ",e.jsx(a,{tex:"\\delta"})," ","を広げる操作で上下岸と切断の分離を確認できます。"]})]})]}),e.jsxs("div",{className:"krf-legend","aria-label":"鍵穴周回路の凡例",children:[e.jsxs("span",{className:"krf-legend-item",children:[e.jsx("span",{className:"krf-swatch-line",style:{backgroundColor:"var(--krf-up)"},"aria-hidden":"true"}),e.jsxs("span",{children:["① 上岸 ",e.jsx(a,{tex:"L_+"}),"（外向き）"]})]}),e.jsxs("span",{className:"krf-legend-item",children:[e.jsx("span",{className:"krf-swatch-line",style:{backgroundColor:"var(--krf-out)"},"aria-hidden":"true"}),e.jsxs("span",{children:["② 外円 ",e.jsx(a,{tex:"C_R"}),"（反時計）"]})]}),e.jsxs("span",{className:"krf-legend-item",children:[e.jsx("span",{className:"krf-swatch-line",style:{backgroundColor:"var(--krf-down)"},"aria-hidden":"true"}),e.jsxs("span",{children:["③ 下岸 ",e.jsx(a,{tex:"L_-"}),"（内向き）"]})]}),e.jsxs("span",{className:"krf-legend-item",children:[e.jsx("span",{className:"krf-swatch-line",style:{backgroundColor:"var(--krf-in)"},"aria-hidden":"true"}),e.jsxs("span",{children:["④ 内円 ",e.jsx(a,{tex:"C_r"}),"（時計）"]})]}),e.jsxs("span",{className:"krf-legend-item",children:[e.jsx("span",{className:"krf-swatch-pole","aria-hidden":"true",children:"×"}),e.jsxs("span",{children:["極 ",e.jsx(a,{tex:"z = -1"})]})]}),e.jsxs("span",{className:"krf-legend-item",children:[e.jsx("span",{className:"krf-swatch-dashed",style:{color:"var(--krf-cut)"},"aria-hidden":"true"}),e.jsxs("span",{children:["切断 ",e.jsx(a,{tex:"[0, +\\infty)"})]})]})]})]}),e.jsxs("div",{className:"krf-plot-card",children:[e.jsxs("div",{className:"krf-plot-head",children:[e.jsx("span",{className:"krf-plot-heading",children:N==="vectors"?e.jsx(e.Fragment,{children:"4 区間の複素積分ベクトル和"}):e.jsxs(e.Fragment,{children:["実積分の密度 ",e.jsx(a,{tex:"\\frac{e^{su}}{1+e^u}"}),"（",e.jsx(a,{tex:"u = \\log x"}),"）"]})}),e.jsxs("div",{className:"krf-segmented",role:"group","aria-label":"右パネルの表示切替",children:[e.jsx("button",{type:"button",className:`krf-segmented-btn${N==="vectors"?" is-active":""}`,"aria-pressed":N==="vectors",onClick:()=>D("vectors"),children:"積分ベクトル和"}),e.jsx("button",{type:"button",className:`krf-segmented-btn${N==="real-tail"?" is-active":""}`,"aria-pressed":N==="real-tail",onClick:()=>D("real-tail"),children:"実積分と裾野"})]})]}),e.jsx("div",{ref:$,className:"krf-svg-wrap",children:N==="vectors"?e.jsxs("svg",{className:"krf-svg",viewBox:`0 0 ${o.dims.W} ${o.dims.H}`,role:"img","aria-label":`4 区間の複素積分ベクトルを原点から繋いだ図。数値近似の閉路和の終点が厳密値 2πi Res = ${q(x.exactTwoPiIRes,4)} に重なっています（絶対差 ${qe(x.closedResidualError)}）。`,children:[e.jsx("defs",{children:e.jsx("clipPath",{id:ne,children:e.jsx("rect",{x:o.dims.padL,y:o.dims.padT,width:o.plotW,height:o.plotH})})}),e.jsx("rect",{x:o.dims.padL,y:o.dims.padT,width:o.plotW,height:o.plotH,fill:"var(--bg-sub)"}),o.xTicks.map(n=>{const h=o.mapX(n),u=Math.abs(n)<1e-9;return e.jsxs("g",{children:[e.jsx("line",{x1:h,y1:o.dims.padT,x2:h,y2:o.dims.padT+o.plotH,stroke:u?"var(--krf-axis)":"var(--krf-grid)",strokeWidth:u?"1.2":"1"}),e.jsx("text",{x:h,y:o.dims.padT+o.plotH+16,textAnchor:"middle",fontSize:o.dims.tickFs,className:"krf-svg-math",fill:"var(--text-sub)",children:ze(n)})]},`vx-${n}`)}),o.yTicks.map(n=>{const h=o.mapY(n),u=Math.abs(n)<1e-9;return e.jsxs("g",{children:[e.jsx("line",{x1:o.dims.padL,y1:h,x2:o.dims.padL+o.plotW,y2:h,stroke:u?"var(--krf-axis)":"var(--krf-grid)",strokeWidth:u?"1.2":"1"}),e.jsx("text",{x:o.dims.padL-7,y:h+4,textAnchor:"end",fontSize:o.dims.tickFs,className:"krf-svg-math",fill:"var(--text-sub)",children:ze(n)})]},`vy-${n}`)}),e.jsxs("g",{clipPath:`url(#${ne})`,children:[e.jsx("line",{x1:o.mapX(0),y1:o.mapY(0),x2:o.mapX(o.p2.re),y2:o.mapY(o.p2.im),stroke:"var(--krf-limit)",strokeWidth:"1.2",strokeDasharray:"4,3",opacity:"0.7"}),o.vectors.map(n=>{const h=v.segment===n.id;return e.jsxs("g",{children:[e.jsx("line",{x1:n.sx1,y1:n.sy1,x2:n.sx2,y2:n.sy2,stroke:n.colorVar,strokeWidth:h?"3.4":"2.4",strokeLinecap:"round"}),n.arrow&&e.jsx("polygon",{points:n.arrow,fill:n.colorVar})]},n.id)}),e.jsx("circle",{cx:o.mapX(0),cy:o.mapY(0),r:"3.2",fill:"var(--bg-main)",stroke:"var(--text-main)",strokeWidth:"1.5"}),e.jsx("circle",{cx:o.mapX(o.bankLim.re),cy:o.mapY(o.bankLim.im),r:"5.2",fill:"none",stroke:"var(--krf-limit)",strokeWidth:"2"}),e.jsx("polygon",{points:`${o.tx.toFixed(2)},${(o.ty-6.5).toFixed(2)} ${(o.tx+6.5).toFixed(2)},${o.ty.toFixed(2)} ${o.tx.toFixed(2)},${(o.ty+6.5).toFixed(2)} ${(o.tx-6.5).toFixed(2)},${o.ty.toFixed(2)}`,fill:"var(--krf-pole)",stroke:"var(--bg-main)",strokeWidth:"1.5"}),e.jsx("text",{x:o.targetLabelX,y:o.targetLabelY,textAnchor:o.targetLabelAnchor,fontSize:o.dims.tickFs,fontWeight:"700",className:"krf-svg-math",fill:"var(--krf-pole)",stroke:"var(--bg-sub)",strokeWidth:"3.4",paintOrder:"stroke",children:"2πi Res"})]}),e.jsx("rect",{x:o.dims.padL,y:o.dims.padT,width:o.plotW,height:o.plotH,fill:"none",stroke:"var(--text-sub)",strokeWidth:"1.1"}),e.jsx("text",{x:o.dims.padL+o.plotW*.5,y:o.dims.H-6,textAnchor:"middle",fontSize:o.dims.labelFs,className:"krf-svg-math",fill:"var(--text-sub)",children:"Re(∫)"}),e.jsx("text",{x:13,y:o.dims.padT+o.plotH*.5,textAnchor:"middle",fontSize:o.dims.labelFs,className:"krf-svg-math",fill:"var(--text-sub)",transform:`rotate(-90 13 ${o.dims.padT+o.plotH*.5})`,children:"Im(∫)"})]}):e.jsxs("svg",{className:"krf-svg",viewBox:`0 0 ${l.dims.W} ${l.dims.H}`,role:"img","aria-label":"対数座標 u = log x の表示窓 [-6, 6] 上の実被積分関数 e^(su)/(1+e^u) のグラフ。有限区間 u ∈ [log r, log R]（x ∈ [r, R]）と表示窓内の左右の裾野を色分け表示しています。裾野は図外（u < -6, u > 6）にも続いており、全区間 (-∞, +∞) の面積が厳密値 π/sin(πs) に一致します。",children:[e.jsx("defs",{children:e.jsx("clipPath",{id:mn,children:e.jsx("rect",{x:l.dims.padL,y:l.dims.padT,width:l.plotW,height:l.plotH})})}),e.jsx("rect",{x:l.dims.padL,y:l.dims.padT,width:l.plotW,height:l.plotH,fill:"var(--bg-sub)"}),l.xTicks.map(n=>{const h=l.mapX(n),u=n===0;return e.jsxs("g",{children:[e.jsx("line",{x1:h,y1:l.dims.padT,x2:h,y2:l.dims.padT+l.plotH,stroke:u?"var(--krf-axis)":"var(--krf-grid)",strokeWidth:u?"1.1":"1"}),e.jsx("text",{x:h,y:l.dims.padT+l.plotH+16,textAnchor:"middle",fontSize:l.dims.tickFs,className:"krf-svg-math",fill:"var(--text-sub)",children:ze(n)})]},`rx-${n}`)}),l.yTicks.map(n=>{const h=l.mapY(n);return e.jsxs("g",{children:[e.jsx("line",{x1:l.dims.padL,y1:h,x2:l.dims.padL+l.plotW,y2:h,stroke:"var(--krf-grid)"}),e.jsx("text",{x:l.dims.padL-7,y:h+4,textAnchor:"end",fontSize:l.dims.tickFs,className:"krf-svg-math",fill:"var(--text-sub)",children:ze(n)})]},`ry-${n}`)}),e.jsxs("g",{clipPath:`url(#${mn})`,children:[e.jsx("path",{d:l.leftAreaPath,fill:"var(--krf-area-in)"}),e.jsx("path",{d:l.midAreaPath,fill:"var(--krf-area-mid)"}),e.jsx("path",{d:l.rightAreaPath,fill:"var(--krf-area-out)"}),e.jsx("path",{d:l.curvePath,fill:"none",stroke:"var(--text-main)",strokeWidth:"2",strokeLinejoin:"round"}),e.jsx("line",{x1:l.xIn,y1:l.dims.padT,x2:l.xIn,y2:l.dims.padT+l.plotH,stroke:"var(--krf-in)",strokeWidth:"1.8",strokeDasharray:"4,3"}),e.jsx("line",{x1:l.xOut,y1:l.dims.padT,x2:l.xOut,y2:l.dims.padT+l.plotH,stroke:"var(--krf-out)",strokeWidth:"1.8",strokeDasharray:"4,3"})]}),e.jsxs("text",{x:Math.max(l.dims.padL+30,l.xIn-4),y:l.dims.padT-6,textAnchor:"end",fontSize:l.dims.tickFs-.5,fontWeight:"700",className:"krf-svg-math",fill:"var(--krf-in)",children:["log ",e.jsx("tspan",{className:"krf-svg-math-it",children:"r"})]}),e.jsxs("text",{x:Math.min(l.dims.padL+l.plotW-30,l.xOut+4),y:l.dims.padT-6,textAnchor:"start",fontSize:l.dims.tickFs-.5,fontWeight:"700",className:"krf-svg-math",fill:"var(--krf-out)",children:["log ",e.jsx("tspan",{className:"krf-svg-math-it",children:"R"})]}),e.jsx("rect",{x:l.dims.padL,y:l.dims.padT,width:l.plotW,height:l.plotH,fill:"none",stroke:"var(--text-sub)",strokeWidth:"1.1"}),e.jsxs("text",{x:l.dims.padL+l.plotW*.5,y:l.dims.H-6,textAnchor:"middle",fontSize:l.dims.labelFs,className:"krf-svg-math",fill:"var(--text-sub)",children:[e.jsx("tspan",{className:"krf-svg-math-it",children:"u"})," = log"," ",e.jsx("tspan",{className:"krf-svg-math-it",children:"x"})]}),e.jsx("text",{x:13,y:l.dims.padT+l.plotH*.5,textAnchor:"middle",fontSize:l.dims.labelFs,className:"krf-svg-math",fill:"var(--text-sub)",transform:`rotate(-90 13 ${l.dims.padT+l.plotH*.5})`,children:"密度"})]})}),N==="vectors"?e.jsxs("div",{className:"krf-legend","aria-label":"積分ベクトル和の凡例",children:[e.jsxs("span",{className:"krf-legend-item",children:[e.jsx("span",{className:"krf-swatch-line",style:{backgroundColor:"var(--krf-up)"},"aria-hidden":"true"}),e.jsx("span",{children:e.jsx(a,{tex:"I_{\\mathrm{up}}"})})]}),e.jsxs("span",{className:"krf-legend-item",children:[e.jsx("span",{className:"krf-swatch-line",style:{backgroundColor:"var(--krf-down)"},"aria-hidden":"true"}),e.jsx("span",{children:e.jsx(a,{tex:"I_{\\mathrm{down}}"})})]}),e.jsxs("span",{className:"krf-legend-item",children:[e.jsx("span",{className:"krf-swatch-line",style:{backgroundColor:"var(--krf-out)"},"aria-hidden":"true"}),e.jsx("span",{children:e.jsx(a,{tex:"I_{\\mathrm{out}}"})})]}),e.jsxs("span",{className:"krf-legend-item",children:[e.jsx("span",{className:"krf-swatch-line",style:{backgroundColor:"var(--krf-in)"},"aria-hidden":"true"}),e.jsx("span",{children:e.jsx(a,{tex:"I_{\\mathrm{in}}"})})]}),e.jsxs("span",{className:"krf-legend-item",children:[e.jsx("span",{className:"krf-swatch-ring",style:{color:"var(--krf-limit)"},"aria-hidden":"true"}),e.jsxs("span",{children:["両岸極限（",e.jsx(a,{tex:"\\delta \\to 0+"}),"）"]})]}),e.jsxs("span",{className:"krf-legend-item",children:[e.jsx("span",{className:"krf-swatch-diamond",style:{backgroundColor:"var(--krf-pole)"},"aria-hidden":"true"}),e.jsxs("span",{children:["厳密値 ",e.jsx(a,{tex:"2\\pi i\\operatorname{Res}"})]})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"krf-legend","aria-label":"実積分と裾野の凡例",children:[e.jsxs("span",{className:"krf-legend-item",children:[e.jsx("span",{className:"krf-swatch-box",style:{backgroundColor:"var(--krf-area-mid)",color:"var(--krf-up)"},"aria-hidden":"true"}),e.jsxs("span",{children:["有限区間 ",e.jsx(a,{tex:"u \\in [\\log r, \\log R]"}),"（",e.jsx(a,{tex:"x \\in [r, R]"}),"）"]})]}),e.jsxs("span",{className:"krf-legend-item",children:[e.jsx("span",{className:"krf-swatch-box",style:{backgroundColor:"var(--krf-area-in)",color:"var(--krf-in)"},"aria-hidden":"true"}),e.jsxs("span",{children:["左裾野（図内 ",e.jsx(a,{tex:"u \\in [-6, \\log r]"}),"、全体"," ",e.jsx(a,{tex:"x \\in (0, r]"}),"）"]})]}),e.jsxs("span",{className:"krf-legend-item",children:[e.jsx("span",{className:"krf-swatch-box",style:{backgroundColor:"var(--krf-area-out)",color:"var(--krf-out)"},"aria-hidden":"true"}),e.jsxs("span",{children:["右裾野（図内 ",e.jsx(a,{tex:"u \\in [\\log R, 6]"}),"、全体"," ",e.jsx(a,{tex:"x \\in [R, \\infty)"}),"）"]})]})]}),e.jsxs("p",{className:"krf-plot-caption-note",children:["※ 着色は表示窓 ",e.jsx(a,{tex:"u \\in [-6, 6]"})," 内のみです。裾野は図外（",e.jsx(a,{tex:"u < -6,\\ u > 6"}),"）にも続き、全区間公式"," ",e.jsx(a,{tex:"\\frac{\\pi}{\\sin\\pi s}"})," および数値欄の裾野の残りは図外を含む"," ",e.jsx(a,{tex:"u \\in (-\\infty, \\infty)"}),"（",e.jsx(a,{tex:"x \\in (0, \\infty)"}),"）上の積分値です。"]})]})]})]}),e.jsxs("div",{className:"krf-bottom-grid",children:[e.jsxs("div",{className:"krf-card",children:[e.jsx("h5",{className:"krf-card-title",children:"パラメータと巡回位置の操作"}),e.jsxs("div",{className:"krf-slider-block",children:[e.jsxs("label",{className:"krf-slider-label",htmlFor:`${r}-s`,children:[e.jsxs("span",{children:["実指数 ",e.jsx(a,{tex:"s \\in [0.20, 0.80]"})]}),e.jsxs("span",{className:"krf-mono",children:["s = ",i.s.toFixed(2)]})]}),e.jsx("input",{id:`${r}-s`,type:"range",className:"krf-slider",min:vn,max:Rn,step:.01,value:i.s,"aria-valuetext":`s = ${i.s.toFixed(2)}`,onChange:n=>P("s",Number(n.target.value))}),e.jsx("div",{className:"krf-preset-row",children:[.2,.35,.5,.65,.8].map(n=>e.jsx("button",{type:"button",className:`krf-chip-btn is-sm${Math.abs(i.s-n)<1e-5?" is-active":""}`,onClick:()=>P("s",n),children:n.toFixed(2)},n))})]}),e.jsxs("div",{className:"krf-slider-block",children:[e.jsxs("label",{className:"krf-slider-label",htmlFor:`${r}-r`,children:[e.jsxs("span",{children:["内円半径 ",e.jsx(a,{tex:"r \\in [0.02, 0.80]"}),"（",e.jsx(a,{tex:"r < 1"}),"）"]}),e.jsxs("span",{className:"krf-mono",children:["r = ",i.r.toFixed(2)]})]}),e.jsx("input",{id:`${r}-r`,type:"range",className:"krf-slider",min:jn,max:wn,step:.01,value:i.r,"aria-valuetext":`内円半径 r = ${i.r.toFixed(2)}`,onChange:n=>P("r",Number(n.target.value))}),e.jsx("div",{className:"krf-preset-row",children:[.02,.1,.35,.75].map(n=>e.jsxs("button",{type:"button",className:`krf-chip-btn is-sm${Math.abs(i.r-n)<1e-5?" is-active":""}`,onClick:()=>P("r",n),children:["r = ",n.toFixed(2)]},n))})]}),e.jsxs("div",{className:"krf-slider-block",children:[e.jsxs("label",{className:"krf-slider-label",htmlFor:`${r}-big-r`,children:[e.jsxs("span",{children:["外円半径 ",e.jsx(a,{tex:"R \\in [1.25, 20.00]"}),"（",e.jsx(a,{tex:"R > 1"}),"）"]}),e.jsxs("span",{className:"krf-mono",children:["R = ",i.R.toFixed(2)]})]}),e.jsx("input",{id:`${r}-big-r`,type:"range",className:"krf-slider",min:Nn,max:Cn,step:.01,value:i.R,"aria-valuetext":`外円半径 R = ${i.R.toFixed(2)}`,onChange:n=>P("R",Number(n.target.value))}),e.jsx("div",{className:"krf-preset-row",children:[1.3,3.2,8,20].map(n=>e.jsxs("button",{type:"button",className:`krf-chip-btn is-sm${Math.abs(i.R-n)<1e-5?" is-active":""}`,onClick:()=>P("R",n),children:["R = ",n.toFixed(1)]},n))})]}),e.jsxs("div",{className:"krf-slider-block",children:[e.jsxs("label",{className:"krf-slider-label",htmlFor:`${r}-delta`,children:[e.jsxs("span",{children:["切れ込み半開角 ",e.jsx(a,{tex:"\\delta \\in [0.01, 1.00]"})]}),e.jsx("span",{className:"krf-mono",children:Xe(i.delta)})]}),e.jsx("input",{id:`${r}-delta`,type:"range",className:"krf-slider",min:Mn,max:Fn,step:.01,value:i.delta,"aria-valuetext":`切れ込み角 δ = ${Xe(i.delta)}`,onChange:n=>P("delta",Number(n.target.value))}),e.jsx("div",{className:"krf-preset-row",children:[.01,.05,.22,.6].map(n=>e.jsxs("button",{type:"button",className:`krf-chip-btn is-sm${Math.abs(i.delta-n)<1e-5?" is-active":""}`,onClick:()=>P("delta",n),children:["δ = ",n.toFixed(2)]},n))})]}),e.jsxs("div",{className:"krf-slider-block",children:[e.jsxs("label",{className:"krf-slider-label",htmlFor:`${r}-pos`,children:[e.jsx("span",{children:"巡回位置（1 周を 4 区間均等割）"}),e.jsxs("span",{className:"krf-mono",children:[(R*100).toFixed(1),"%"]})]}),e.jsx("input",{id:`${r}-pos`,type:"range",className:"krf-slider",min:0,max:1,step:.005,value:R,"aria-valuetext":`巡回位置 ${(R*100).toFixed(1)}%、${Z.badge}`,onChange:n=>y(Number(n.target.value))}),e.jsx("div",{className:"krf-preset-row",children:[{label:"上岸中点",p:.125},{label:"外円 θ=π",p:.375},{label:"下岸対向",p:.625},{label:"内円 θ=π",p:.875}].map(n=>e.jsx("button",{type:"button",className:`krf-chip-btn is-sm${Math.abs(R-n.p)<.0025?" is-active":""}`,onClick:()=>y(n.p),children:n.label},n.label))})]}),e.jsxs("div",{className:"krf-branch-box",children:[e.jsxs("div",{className:"krf-branch-head",children:[e.jsxs("span",{className:"krf-branch-title",children:["現在点の枝（",e.jsx(a,{tex:"0 < \\arg z < 2\\pi"}),"）"]}),e.jsxs("span",{className:"krf-seg-tag",children:[e.jsx("span",{className:"krf-swatch-dot",style:{backgroundColor:Z.colorVar},"aria-hidden":"true"}),e.jsxs("span",{children:[Z.badge," ",e.jsx(a,{tex:Z.tex})]})]})]}),e.jsxs("dl",{className:"krf-readout-list",children:[e.jsxs("div",{className:"krf-readout-row",children:[e.jsx("dt",{className:"krf-readout-key",children:"向き・位置"}),e.jsx("dd",{className:"krf-readout-val",children:Z.direction})]}),e.jsxs("div",{className:"krf-readout-row",children:[e.jsxs("dt",{className:"krf-readout-key",children:["極座標（",e.jsx(a,{tex:"\\lvert z\\rvert,\\ \\arg z"}),"）"]}),e.jsxs("dd",{className:"krf-readout-val",children:[v.radius.toFixed(2),"、",Xe(v.arg)]})]}),e.jsxs("div",{className:"krf-readout-row",children:[e.jsxs("dt",{className:"krf-readout-key",children:["枝の値 ",e.jsx(a,{tex:"z^{s-1}"})]}),e.jsx("dd",{className:"krf-readout-val",children:q(v.powerVal,3)})]}),e.jsxs("div",{className:"krf-readout-row",children:[e.jsxs("dt",{className:"krf-readout-key",children:["被積分関数 ",e.jsx(a,{tex:"f(z) = \\frac{z^{s-1}}{1+z}"})]}),e.jsx("dd",{className:"krf-readout-val",children:q(v.integrandVal,3)})]})]})]})]}),e.jsxs("div",{className:"krf-card",children:[e.jsx("h5",{className:"krf-card-title",children:"有限路の数値積分と厳密式の比較"}),e.jsxs("div",{className:"krf-section-subhead",children:[e.jsx("span",{children:"4 区間の複素積分と留数定理"}),e.jsx("span",{className:"krf-kind-tag is-approx",children:"複合 Simpson 近似"})]}),e.jsxs("dl",{className:"krf-readout-list",children:[e.jsxs("div",{className:"krf-readout-row",children:[e.jsxs("dt",{className:"krf-readout-key",children:["① 上岸 ",e.jsx(a,{tex:"I_{\\mathrm{up}}"})]}),e.jsx("dd",{className:"krf-readout-val is-up",children:q(x.integralUp,4)})]}),e.jsxs("div",{className:"krf-readout-row",children:[e.jsxs("dt",{className:"krf-readout-key",children:["② 外円 ",e.jsx(a,{tex:"I_{\\mathrm{out}}"})]}),e.jsx("dd",{className:"krf-readout-val is-out",children:q(x.integralOut,4)}),e.jsxs("dd",{className:"krf-readout-sub",children:[e.jsx(a,{tex:"\\lvert I_{\\mathrm{out}}\\rvert"})," ≈"," ",Ze(x.integralOut).toFixed(3)," ≤ ",x.mlBoundOut.toFixed(3),"（ML 上界）"]})]}),e.jsxs("div",{className:"krf-readout-row",children:[e.jsxs("dt",{className:"krf-readout-key",children:["③ 下岸 ",e.jsx(a,{tex:"I_{\\mathrm{down}}"})]}),e.jsx("dd",{className:"krf-readout-val is-down",children:q(x.integralDown,4)})]}),e.jsxs("div",{className:"krf-readout-row",children:[e.jsxs("dt",{className:"krf-readout-key",children:["④ 内円 ",e.jsx(a,{tex:"I_{\\mathrm{in}}"})]}),e.jsx("dd",{className:"krf-readout-val is-in",children:q(x.integralIn,4)}),e.jsxs("dd",{className:"krf-readout-sub",children:[e.jsx(a,{tex:"\\lvert I_{\\mathrm{in}}\\rvert"})," ≈"," ",Ze(x.integralIn).toFixed(3)," ≤ ",x.mlBoundIn.toFixed(3),"（ML 上界）"]})]}),e.jsxs("div",{className:"krf-readout-row is-highlight",children:[e.jsxs("dt",{className:"krf-readout-key",children:["閉路の和 ",e.jsx(a,{tex:"I_{\\mathrm{total}}"}),e.jsx("span",{className:"krf-kind-tag is-approx",children:"数値近似"})]}),e.jsx("dd",{className:"krf-readout-val",children:q(x.closedSum,4)})]}),e.jsxs("div",{className:"krf-readout-row is-highlight",children:[e.jsxs("dt",{className:"krf-readout-key",children:[e.jsx(a,{tex:"2\\pi i\\operatorname{Res}_{z=-1} f(z) = -2\\pi i e^{i\\pi s}"}),e.jsx("span",{className:"krf-kind-tag is-exact",children:"厳密式"})]}),e.jsx("dd",{className:"krf-readout-val is-exact",children:q(x.exactTwoPiIRes,4)})]}),e.jsxs("div",{className:"krf-readout-row",children:[e.jsxs("dt",{className:"krf-readout-key",children:["絶対差 ",e.jsx(a,{tex:"\\lvert I_{\\mathrm{total}} - 2\\pi i\\operatorname{Res}\\rvert"})]}),e.jsx("dd",{className:"krf-readout-val",children:qe(x.closedResidualError)})]})]}),e.jsxs("div",{className:"krf-section-subhead",children:[e.jsxs("span",{children:["両岸の極限（",e.jsx(a,{tex:"\\delta \\to 0+"}),"）と全区間実積分"]}),e.jsx("span",{className:"krf-kind-tag is-exact",children:"厳密式と対比"})]}),e.jsxs("dl",{className:"krf-readout-list",children:[e.jsxs("div",{className:"krf-readout-row",children:[e.jsxs("dt",{className:"krf-readout-key",children:["周回因子 ",e.jsx(a,{tex:"e^{2\\pi i s}"}),"・係数 ",e.jsx(a,{tex:"1 - e^{2\\pi i s}"}),e.jsx("span",{className:"krf-kind-tag is-exact",children:"厳密式"})]}),e.jsx("dd",{className:"krf-readout-val",children:q(x.bankFactor,4)}),e.jsxs("dd",{className:"krf-readout-sub",children:[e.jsx(a,{tex:"e^{2\\pi i s}"})," = ",q(x.phaseFactor,4)]})]}),e.jsxs("div",{className:"krf-readout-row",children:[e.jsxs("dt",{className:"krf-readout-key",children:["両岸の和 ",e.jsx(a,{tex:"I_{\\mathrm{up}} + I_{\\mathrm{down}}"}),e.jsx("span",{className:"krf-kind-tag is-approx",children:"数値近似"})]}),e.jsx("dd",{className:"krf-readout-val",children:q(x.bankSum,4)}),e.jsxs("dd",{className:"krf-readout-sub",children:[e.jsx(a,{tex:"\\delta \\to 0+"})," 極限"," ",e.jsx(a,{tex:"(1 - e^{2\\pi i s})\\int_r^R \\frac{x^{s-1}}{1+x}\\,dx"})," ≈"," ",q(x.bankLimitDeltaZero,4),"（差"," ",qe(x.bankDeltaGap),"）"]})]}),e.jsxs("div",{className:"krf-readout-row",children:[e.jsxs("dt",{className:"krf-readout-key",children:["両岸の商 ",e.jsx(a,{tex:"\\frac{I_{\\mathrm{up}} + I_{\\mathrm{down}}}{1 - e^{2\\pi i s}}"}),e.jsx("span",{className:"krf-kind-tag is-approx",children:"数値近似"})]}),e.jsx("dd",{className:"krf-readout-val",children:q(x.bankQuotient,4)})]}),e.jsxs("div",{className:"krf-readout-row",children:[e.jsxs("dt",{className:"krf-readout-key",children:["有限実積分 ",e.jsx(a,{tex:"I_{\\mathrm{real}}(r, R) := \\int_r^R \\frac{x^{s-1}}{1+x}\\,dx"}),e.jsx("span",{className:"krf-kind-tag is-approx",children:"数値近似"})]}),e.jsx("dd",{className:"krf-readout-val is-up",children:cn(x.finiteRealIntegral,4)})]}),e.jsxs("div",{className:"krf-readout-row is-highlight",children:[e.jsxs("dt",{className:"krf-readout-key",children:["全区間公式 ",e.jsx(a,{tex:"\\frac{\\pi}{\\sin\\pi s}"}),e.jsx("span",{className:"krf-kind-tag is-exact",children:"厳密式"})]}),e.jsx("dd",{className:"krf-readout-val is-exact",children:cn(x.exactFullRealIntegral,4)}),e.jsxs("dd",{className:"krf-readout-sub",children:["両裾野の残り ",e.jsx(a,{tex:"\\frac{\\pi}{\\sin\\pi s} - I_{\\mathrm{real}}(r, R)"})," ≈"," ",cn(x.realTailGap,4)]})]})]}),e.jsxs("div",{className:`krf-insight-box${Me.warn?" is-amber":""}`,children:[e.jsx("strong",{children:"いま起きていること："}),Me.node]})]})]}),e.jsxs("p",{className:"krf-disclaimer",children:["※ 4 区間の複素積分および有限実積分 ",e.jsx(a,{tex:"I_{\\mathrm{real}}(r, R) = \\int_r^R \\frac{x^{s-1}}{1+x}\\,dx"})," は、倍精度浮動小数点による複合 Simpson 求積（放射部は ",e.jsx(a,{tex:"u = \\log x"}),"、円弧部は偏角 ",e.jsx(a,{tex:"\\theta"})," で分割）を用いた数値近似です。厳密式 ",e.jsx(a,{tex:"-2\\pi i e^{i\\pi s}"}),"・",e.jsx(a,{tex:"\\frac{\\pi}{\\sin\\pi s}"})," も小数第 4 位までの表示値であり、本図の数値検証は留数定理と 2 段階極限（",e.jsx(a,{tex:"\\delta \\to 0+"})," の後に ",e.jsx(a,{tex:"r \\to 0+,\\ R \\to \\infty"}),"）による厳密な証明を代替するものではありません。"]})]})}const lt=`# 第<!--chnum:residues-->9<!--/chnum-->章 特異点を回り、留数を拾う——ローラン展開・留数定理と実積分の計算

<!--ch:cauchy-integral-->[第7章](./ch07-cauchy-integral-and-analyticity.md)<!--/ch-->のコーシーの積分定理は、単連結領域上で正則な関数の周回積分が常に$0$になる一方、点$z = 0$のような特異点を跨いで積分路を動かすと積分値が跳び得ることを教えた。続く<!--ch:identity-continuation-->[第8章](./ch08-identity-theorem-and-zeta-extension.md)<!--/ch-->では、$\\zeta(s)$を$s = 1$に特異点を持つ領域$\\Omega_+ = \\{\\operatorname{Re}(s) > 0\\} \\setminus \\{1\\}$へただ一通りに延長した。

ここで2つの具体的な問いが生じる。第1に、**特異点を跨いで積分路を動かしたとき、その差は何で決まるのか**。$\\mathbb{C} \\setminus \\{0\\}$で単位円$C(0, 1)$を一周すると$\\frac{1}{z}$の積分は$2\\pi i$だけ跳ぶのに、$\\frac{1}{z^2}$や$\\frac{1}{z^3}$の周回積分は$0$のまま変わらないのはなぜか。第2に、広義積分$\\int_0^\\infty \\frac{x^{s-1}}{1 + x}\\,dx$は、$s = \\frac{1}{2}$なら置換$t = \\sqrt{x}$により$\\int_0^\\infty \\frac{2\\,dt}{1 + t^2} = [2\\arctan t]_0^\\infty = \\pi$と初等的に求まるが、**一般の$0 < s < 1$（さらには$0 < \\operatorname{Re}(s) < 1$）に対し、なぜ複素平面の穴をひと回りするだけで統一公式$\\frac{\\pi}{\\sin\\pi s}$が得られてしまうのか**。

この謎を解くため、まず円環領域上の**ローラン展開**を証明して正べきと負べきの両側展開を手に入れ、負べきの性質から孤立特異点を3つの型へ分類して$-1$次の係数である**留数**の計算法を確立する。続いて閉曲線が特異点を何回回るかを数える**巻き数**を導入して**留数定理**を証明し、最後に鍵穴周回路によって上記の積分公式を導出する。

---

<a id="sec-9-1"></a>
## §9.1 円環領域のローラン展開——負べきの項が特異点の正体を暴く

::: prereq
### 定理 4.1（M判定法） | <!--ref:zeta-euler#thm-4-1|第{n}章 §{n}.1 定理 {n}.1-->[第4章 §4.1 定理 4.1](./ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref-->
優級数による絶対・一様収束判定。

### 定理 6.2（べき級数の収束半径） | <!--ref:complex-powers#thm-6-2|第{n}章 §{n}.3 定理 {n}.2-->[第6章 §6.3 定理 6.2](./ch06-holomorphic-and-complex-powers.md#thm-6-2)<!--/ref-->
内側の閉円板上での絶対・一様収束。

### 定理 6.3（べき級数の正則性） | <!--ref:complex-powers#thm-6-3|第{n}章 §{n}.3 定理 {n}.3-->[第6章 §6.3 定理 6.3](./ch06-holomorphic-and-complex-powers.md#thm-6-3)<!--/ref-->
収束開円板上での正則性。

### 補題 7.1（複素線積分の基本性質） | <!--ref:cauchy-integral#lem-7-1|第{n}章 §{n}.1 補題 {n}.1-->[第7章 §7.1 補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref-->
パラメータ変換、円周べき積分、ML評価、項別積分。

### 定理 7.2（星形領域の積分定理） | <!--ref:cauchy-integral#thm-7-2|第{n}章 §{n}.2 定理 {n}.2-->[第7章 §7.2 定理 7.2](./ch07-cauchy-integral-and-analyticity.md#thm-7-2)<!--/ref-->
開円板など星形領域上の閉曲線積分の消滅。

### 定理 7.3（周回路の連続変形定理） | <!--ref:cauchy-integral#thm-7-3|第{n}章 §{n}.2 定理 {n}.3-->[第7章 §7.2 定理 7.3](./ch07-cauchy-integral-and-analyticity.md#thm-7-3)<!--/ref-->
自由ホモトープな閉曲線積分の不変性。

### 定理 7.4（コーシーの積分公式） | <!--ref:cauchy-integral#thm-7-4|第{n}章 §{n}.3 定理 {n}.4-->[第7章 §7.3 定理 7.4](./ch07-cauchy-integral-and-analyticity.md#thm-7-4)<!--/ref-->
閉円板内部の値を境界円周上の積分で表す公式。

### 定理 7.5（正則関数の解析性） | <!--ref:cauchy-integral#thm-7-5|第{n}章 §{n}.4 定理 {n}.5-->[第7章 §7.4 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref-->
開円板上でのべき級数展開可能性。
:::

<!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref-->は、開円板$D(z_0, R)$の全点で正則な関数が非負べきの級数$\\sum_{n=0}^\\infty c_n(z - z_0)^n$に展開できることを示した。しかし中心$z_0$に穴が開いていたり、半径$R_1$の円板の内側をくり抜いたドーナツ型の領域でだけ正則であったりすると、中心へ正則延長できる特別な場合を除き、通常のテイラー展開は保証できない。こうした領域で**負べきの項$(z - z_0)^{-k}\\ (k \\ge 1)$まで許す展開**が、**ピエール・アルフォンス・ローラン**（Pierre Alphonse Laurent）の名を冠する**ローラン展開**（Laurent expansion）である。

<a id="def-9-1"></a>
> **定義 9.1（円環領域とローラン級数の収束）**
> 1. 中心$z_0 \\in \\mathbb{C}$と$0 \\le R_1 < R_2 \\le +\\infty$に対し、
>
>    $$
>    A(z_0; R_1, R_2) := \\{z \\in \\mathbb{C} : R_1 < \\lvert z - z_0\\rvert < R_2\\}
>    $$
>
>    を**円環領域**（annulus）という（開集合であり、任意の2点が同じ半径上の円弧と動径線分で結べるため弧状連結、よって領域である）。とくに$R_1 = 0,\\ R_2 < +\\infty$では**穿孔開円板**（punctured open disk）$D^*(z_0, R_2) := D(z_0, R_2) \\setminus \\{z_0\\}$、$R_1 > 0,\\ R_2 = +\\infty$では$\\{\\lvert z - z_0\\rvert > R_1\\}$、$R_1 = 0,\\ R_2 = +\\infty$では$\\mathbb{C} \\setminus \\{z_0\\}$を表す。
> 2. 複素数の両側列$\\{c_n\\}_{n \\in \\mathbb{Z}}$に対する形式的な両側級数$\\sum_{n=-\\infty}^\\infty c_n(z - z_0)^n$を**ローラン級数**（Laurent series）といい、$\\sum_{n=0}^\\infty c_n(z - z_0)^n$を**正則部**（regular part）、$\\sum_{k=1}^\\infty c_{-k}(z - z_0)^{-k}$を**主要部**（principal part）という。点$z \\in \\mathbb{C} \\setminus \\{z_0\\}$でこの級数が**収束する**とは、正則部と主要部が**それぞれ独立に収束する**ことをいい、その和を
>
>    $$
>    \\begin{aligned}
>    \\sum_{n=-\\infty}^\\infty c_n(z - z_0)^n
>    &:= \\sum_{n=0}^\\infty c_n(z - z_0)^n \\\\
>    &\\quad + \\sum_{k=1}^\\infty c_{-k}(z - z_0)^{-k}
>    \\end{aligned}
>    $$
>
>    と定める<!--mn:mn-9-1-->。集合$E \\subset \\mathbb{C} \\setminus \\{z_0\\}$上で絶対（または一様）収束するとは、正則部と主要部がともに$E$上で絶対（または一様）収束することをいう。
>
>    ::: margin mn-9-1 | 収束の定義への注意 | 正則部と主要部が**それぞれ独立に収束する**
>    対称部分和$\\lim_{N\\to\\infty}\\sum_{n=-N}^N c_n(z-z_0)^n$だけで収束を定めると、両側が発散しながら相殺する例が混ざります。正則部・主要部それぞれの項順を保ったまま独立に収束させることで、$\\lim_{M, N \\to \\infty}\\sum_{n=-M}^{N} c_n(z - z_0)^n$のように正負の打ち切り幅$M, N$の取り方に依らず和が定まります（これは任意の並べ替え不変性とは別ですが、<!--ref:residues#thm-9-1|定理 {n}.1-->[定理 9.1](#thm-9-1)<!--/ref-->によって正則関数のローラン展開は円環内で絶対収束します）。
>    :::

ここで証明の工夫に注目しよう。未証明の「多重連結版コーシーの積分公式」は一切使わない。固定点$z \\in A$に対し差分商$g_z(w) := \\frac{f(w) - f(z)}{w - z}$の$w = z$の穴を<!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref-->で埋めれば、$g_z$は円環$A$全体で正則となり、内円と外円を<!--ref:cauchy-integral#thm-7-3|第{n}章 定理 {n}.3-->[第7章 定理 7.3](./ch07-cauchy-integral-and-analyticity.md#thm-7-3)<!--/ref-->の自由ホモトピーでそのまま結べるのである<!--mn:mn-9-2-->。

::: margin mn-9-2 | 具体例での確認 | 固定点$z \\in A$に対し差分商$g_z(w) := \\frac{f(w) - f(z)}{w - z}$
同じ関数$f(z) = \\frac{1}{z(1 - z)} = \\frac{1}{z} + \\frac{1}{1 - z}$であっても、展開する円環によって姿がまったく変わります。

原点中心の円環$0 < \\lvert z\\rvert < 1$では$\\frac{1}{1 - z} = \\sum_{n=0}^\\infty z^n$ゆえ$f(z) = \\frac{1}{z} + 1 + z + z^2 + \\cdots$となり（負べきは$\\frac{1}{z}$だけ）、一方外側の円環$\\lvert z\\rvert > 1$では$\\frac{1}{1 - z} = -\\sum_{k=1}^\\infty z^{-k}$ゆえ$f(z) = -\\sum_{k=2}^\\infty z^{-k}$となります。ローラン展開は「どのドーナツ型円環の上で見ているか」まで含めて一意に定まります。
:::

<a id="thm-9-1"></a>
> **定理 9.1（円環領域上のローラン展開の存在と一意性）**
> $z_0 \\in \\mathbb{C}$および$0 \\le R_1 < R_2 \\le +\\infty$とし、関数$f$は円環領域$A := A(z_0; R_1, R_2)$上で正則であるとする。このとき次が成り立つ：
>
> 1. **存在・係数公式・半径独立性**：各$n \\in \\mathbb{Z}$と各$r \\in (R_1, R_2)$に対し、
>
>    $$
>    c_n := \\frac{1}{2\\pi i}\\int_{C(z_0, r)} \\frac{f(w)}{(w - z_0)^{n+1}}\\,dw
>    $$
>
>    は$r \\in (R_1, R_2)$に依存しない。さらに正則部$\\sum_{n=0}^\\infty c_n(z - z_0)^n$は$D(z_0, R_2)$（$R_2 = +\\infty$なら$\\mathbb{C}$）内の任意のコンパクト集合上で、主要部$\\sum_{k=1}^\\infty c_{-k}(z - z_0)^{-k}$は$\\{\\lvert z - z_0\\rvert > R_1\\}$内の任意のコンパクト集合上でそれぞれ絶対かつ一様に収束し、すべての$z \\in A$で
>
>    $$
>    f(z) = \\sum_{n=-\\infty}^\\infty c_n(z - z_0)^n
>    $$
>
>    が成り立つ（とくに$A$内の任意のコンパクト集合上で絶対かつ一様に収束する）。
> 2. **コーシー型評価**：任意の$r \\in (R_1, R_2)$で$M(r) := \\sup_{\\lvert w - z_0\\rvert = r}\\lvert f(w)\\rvert < \\infty$とおくと、すべての$n \\in \\mathbb{Z}$で$\\lvert c_n\\rvert \\le M(r)r^{-n}$が成り立つ。
> 3. **一意性**：ある数列$\\{a_n\\}_{n \\in \\mathbb{Z}}$に対し$\\sum_{n=-\\infty}^\\infty a_n(z - z_0)^n$が$A$内の少なくとも1つの円周$C(z_0, r)$上で一様収束して$f(z)$に一致するならば（とくに$A$の各点で収束して$f(z)$に一致するならば）、すべての$n \\in \\mathbb{Z}$で$a_n = c_n$である。

**証明.** 以下、$C_r := C(z_0, r)$と略記する。

**ステップ1（半径独立性とコーシー型評価）.** $n \\in \\mathbb{Z}$と$r_1, r_2 \\in (R_1, R_2)$を固定する。$w \\mapsto \\frac{f(w)}{(w - z_0)^{n+1}}$は$A$上で正則である。円周のパラメータ区間を$t \\mapsto 2\\pi t$で$[0, 1]$へ付け替えても線積分は変わらず（<!--ref:cauchy-integral#lem-7-1|第{n}章 補題 {n}.1-->[第7章 補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref--> (1)）、連続写像
$$
H(t, u) := z_0 + \\bigl((1 - u)r_1 + u r_2\\bigr)e^{2\\pi i t}
$$
（$(t, u) \\in [0, 1]^2$）は$\\lvert H(t, u) - z_0\\rvert \\in [\\min(r_1, r_2), \\max(r_1, r_2)] \\subset (R_1, R_2)$を満たすため、$C_{r_1}$と$C_{r_2}$を結ぶ$A$内の自由ホモトピーである。よって<!--ref:cauchy-integral#thm-7-3|第{n}章 定理 {n}.3-->[第7章 定理 7.3](./ch07-cauchy-integral-and-analyticity.md#thm-7-3)<!--/ref--> (1)より$c_n$は$r$に依らない。また$C_r$の弧長は$2\\pi r$ゆえ、<!--ref:cauchy-integral#lem-7-1|補題 {n}.1-->[補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref--> (4)のML評価から
$$
\\begin{aligned}
\\lvert c_n\\rvert
&\\le \\frac{1}{2\\pi}\\cdot\\frac{M(r)}{r^{n+1}}\\cdot 2\\pi r \\\\
&= \\frac{M(r)}{r^n}
\\end{aligned}
$$
となり(2)を得る。

**ステップ2（固定点$z \\in A$での二円表示）.** 点$z \\in A$を固定し、$R_1 < r_1 < \\lvert z - z_0\\rvert < r_2 < R_2$となる$r_1, r_2$を選ぶ。関数$g_z\\colon A \\to \\mathbb{C}$を
$$
g_z(w) := \\begin{cases}
\\dfrac{f(w) - f(z)}{w - z} & (w \\in A \\setminus \\{z\\}), \\\\[1.2ex]
f'(z) & (w = z)
\\end{cases}
$$
とおく。$A \\setminus \\{z\\}$では商の微分法則から正則である。一方、$D(z, \\rho) \\subset A$なる$\\rho > 0$をとると、<!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref--> (1)より$a_m := \\frac{f^{(m)}(z)}{m!}$として$D(z, \\rho)$上で$f(w) = \\sum_{m=0}^\\infty a_m(w - z)^m$と展開できる。よって$w \\in D(z, \\rho) \\setminus \\{z\\}$では
$$
\\begin{aligned}
\\frac{f(w) - f(z)}{w - z}
&= \\sum_{m=1}^\\infty a_m(w - z)^{m-1} \\\\
&= \\sum_{j=0}^\\infty a_{j+1}(w - z)^j.
\\end{aligned}
$$
任意の$\\tau \\in (0, \\rho)$で$\\sum_{j=0}^\\infty \\lvert a_{j+1}\\rvert\\tau^j = \\frac{1}{\\tau}\\sum_{m=1}^\\infty \\lvert a_m\\rvert\\tau^m < \\infty$ゆえ、<!--ref:complex-powers#thm-6-2|第{n}章 定理 {n}.2-->[第6章 定理 6.2](./ch06-holomorphic-and-complex-powers.md#thm-6-2)<!--/ref-->と<!--ref:complex-powers#thm-6-3|第{n}章 定理 {n}.3-->[第6章 定理 6.3](./ch06-holomorphic-and-complex-powers.md#thm-6-3)<!--/ref-->より右辺のべき級数は$D(z, \\rho)$上正則かつ$w = z$での値は$a_1 = f'(z) = g_z(z)$に一致する。ゆえに$g_z$は$A$全体で正則である。

ステップ1と同じ自由ホモトピー$H$を$g_z$に適用すれば$\\int_{C_{r_2}} g_z(w)\\,dw = \\int_{C_{r_1}} g_z(w)\\,dw$を得る。両円周上$w \\ne z$ゆえ移項すると、
$$
\\begin{aligned}
&\\int_{C_{r_2}} \\frac{f(w)}{w - z}\\,dw
- \\int_{C_{r_1}} \\frac{f(w)}{w - z}\\,dw \\\\
&\\quad = f(z)\\left(\\int_{C_{r_2}} \\frac{dw}{w - z}
- \\int_{C_{r_1}} \\frac{dw}{w - z}\\right).
\\end{aligned}
$$
右辺は、$z \\in D(z_0, r_2)$ゆえ定数関数$1$への<!--ref:cauchy-integral#thm-7-4|第{n}章 定理 {n}.4-->[第7章 定理 7.4](./ch07-cauchy-integral-and-analyticity.md#thm-7-4)<!--/ref-->により$\\int_{C_{r_2}} \\frac{dw}{w - z} = 2\\pi i$、一方$\\overline{D(z_0, r_1)} \\subset D(z_0, \\lvert z - z_0\\rvert)$上で$w \\mapsto \\frac{1}{w - z}$が正則ゆえ<!--ref:cauchy-integral#thm-7-2|第{n}章 定理 {n}.2-->[第7章 定理 7.2](./ch07-cauchy-integral-and-analyticity.md#thm-7-2)<!--/ref--> (2)により$\\int_{C_{r_1}} \\frac{dw}{w - z} = 0$となる。両辺を$2\\pi i$で割れば、
$$
\\begin{aligned}
f(z)
&= \\frac{1}{2\\pi i}\\int_{C_{r_2}} \\frac{f(w)}{w - z}\\,dw \\\\
&\\quad - \\frac{1}{2\\pi i}\\int_{C_{r_1}} \\frac{f(w)}{w - z}\\,dw
\\end{aligned}
$$
が導かれる。

**ステップ3（幾何展開と両側の広義一様絶対収束）.** 外円$w \\in C_{r_2}$上では$q_2 := \\frac{\\lvert z - z_0\\rvert}{r_2} < 1$ゆえ、
$$
\\begin{aligned}
\\frac{f(w)}{w - z}
&= \\frac{f(w)}{(w - z_0)\\left(1 - \\dfrac{z - z_0}{w - z_0}\\right)} \\\\
&= \\sum_{n=0}^\\infty \\frac{f(w)}{(w - z_0)^{n+1}}(z - z_0)^n
\\end{aligned}
$$
の各項は$\\frac{M(r_2)}{r_2}q_2^n$で抑えられ、M判定法（<!--ref:zeta-euler#thm-4-1|第{n}章 定理 {n}.1-->[第4章 定理 4.1](./ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref--> (1)）により$C_{r_2}$上一様収束する。<!--ref:cauchy-integral#lem-7-1|補題 {n}.1-->[補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref--> (4)の項別積分から、$\\frac{1}{2\\pi i}$を掛けた外円の寄与$\\frac{1}{2\\pi i}\\int_{C_{r_2}}\\frac{f(w)}{w-z}\\,dw$は$\\sum_{n=0}^\\infty c_n(z - z_0)^n$に等しい。

一方、内円$w \\in C_{r_1}$上では$q_1 := \\frac{r_1}{\\lvert z - z_0\\rvert} < 1$ゆえ、
$$
\\begin{aligned}
-\\frac{f(w)}{w - z}
&= \\frac{f(w)}{(z - z_0)\\left(1 - \\dfrac{w - z_0}{z - z_0}\\right)} \\\\
&= \\sum_{k=1}^\\infty f(w)(w - z_0)^{k-1}(z - z_0)^{-k}
\\end{aligned}
$$
の各項は$\\frac{M(r_1)}{\\lvert z - z_0\\rvert}q_1^{k-1}$で抑えられて$C_{r_1}$上一様収束する。再び項別積分から、$\\frac{1}{2\\pi i}$を含む内円の寄与$-\\frac{1}{2\\pi i}\\int_{C_{r_1}}\\frac{f(w)}{w-z}\\,dw$は$\\sum_{k=1}^\\infty c_{-k}(z - z_0)^{-k}$に等しく、ステップ2より$f(z) = \\sum_{n=-\\infty}^\\infty c_n(z - z_0)^n$を得る。

次に両側の広義一様絶対収束をステップ1の評価$\\lvert c_n\\rvert \\le M(r)r^{-n}$から示す（空集合上は自明ゆえ以下非空とする）。
- **正則部**

  任意の非空コンパクト集合$K_+ \\subset D(z_0, R_2)$上で$\\rho_2 := \\max_{z \\in K_+}\\lvert z - z_0\\rvert < R_2$をとり、$\\max(R_1, \\rho_2) < r_2 < R_2$を選ぶと、$K_+$上の全$z$と$n \\ge 0$で$\\lvert c_n(z - z_0)^n\\rvert \\le M(r_2)\\left(\\frac{\\rho_2}{r_2}\\right)^n$。$\\frac{\\rho_2}{r_2} < 1$ゆえM判定法により$K_+$上絶対・一様収束する。
- **主要部**

  任意の非空コンパクト集合$K_- \\subset \\{\\lvert z - z_0\\rvert > R_1\\}$上で$\\rho_1 := \\min_{z \\in K_-}\\lvert z - z_0\\rvert > R_1$をとり、$R_1 < r_1 < \\min(R_2, \\rho_1)$を選ぶと、$K_-$上の全$z$と$k \\ge 1$で$\\lvert c_{-k}(z - z_0)^{-k}\\rvert \\le M(r_1)\\left(\\frac{r_1}{\\rho_1}\\right)^k$。$\\frac{r_1}{\\rho_1} < 1$ゆえM判定法により$K_-$上絶対・一様収束する。

**ステップ4（一意性）.** ある$r \\in (R_1, R_2)$の$C_r$上で$\\sum_{n=0}^\\infty a_n(w - z_0)^n$と$\\sum_{k=1}^\\infty a_{-k}(w - z_0)^{-k}$が一様収束して和が$f(w)$に一致するとする。任意の$m \\in \\mathbb{Z}$に対し$C_r$上で$\\lvert (w - z_0)^{-m-1}\\rvert = r^{-m-1}$は一定ゆえ一様収束が保たれる。<!--ref:cauchy-integral#lem-7-1|補題 {n}.1-->[補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref--> (3), (4)の項別積分と円周べき積分（$\\int_{C_r}(w - z_0)^j\\,dw = 2\\pi i\\,\\delta_{j, -1}$、ここに$\\delta_{j, -1}$は$j = -1$で$1$、$j \\ne -1$で$0$）より、
$$
\\begin{aligned}
c_m
&= \\frac{1}{2\\pi i}\\int_{C_r} \\frac{f(w)}{(w - z_0)^{m+1}}\\,dw \\\\
&= \\sum_{n=0}^\\infty \\frac{a_n}{2\\pi i}\\int_{C_r} (w - z_0)^{n-m-1}\\,dw \\\\
&\\quad + \\sum_{k=1}^\\infty \\frac{a_{-k}}{2\\pi i}\\int_{C_r} (w - z_0)^{-k-m-1}\\,dw \\\\
&= a_m
\\end{aligned}
$$
を得る。$A$全体での各点収束のみを仮定した場合も、任意の$R_1 < r' < r < r'' < R_2$をとれば、正則部は$z_0 + r''$での収束と<!--ref:complex-powers#thm-6-2|第{n}章 定理 {n}.2-->[第6章 定理 6.2](./ch06-holomorphic-and-complex-powers.md#thm-6-2)<!--/ref-->から、主要部も$u := (z - z_0)^{-1}$のべき級数が$u = 1/r'$で収束することから、ともに$C_r$上一様収束し、上の場合に帰着して$a_m = c_m$となる。$\\blacksquare$

ここで重要な誤解を1つ解いておこう。**「同じ関数・同じ中心でも、円環領域が異なればローラン展開は異なり得る」**という事実である。たとえば$f(z) = \\frac{1}{z(1 - z)}$は$z_0 = 0$の周りに2つの円環$A_1 = \\{0 < \\lvert z\\rvert < 1\\}$と$A_2 = \\{\\lvert z\\rvert > 1\\}$を持ち、等比級数と一意性（<!--ref:residues#thm-9-1|定理 {n}.1-->[定理 9.1](#thm-9-1)<!--/ref--> (3)）から異なる展開になる（多円環の例は<!--ex:residues#exr-9-1|問題 {n}.1-->[問題 9.1](../exercises/ex09.md#exr-9-1)<!--/ex-->）：
$$
\\begin{aligned}
f(z) &= \\frac{1}{z} + 1 + z + z^2 + \\cdots
\\quad (0 < \\lvert z\\rvert < 1), \\\\
f(z) &= -\\frac{1}{z^2} - \\frac{1}{z^3} - \\frac{1}{z^4} - \\cdots
\\quad (\\lvert z\\rvert > 1).
\\end{aligned}
$$
$A_1$（内半径$0$の穿孔近傍）では$c_{-1} = 1$が$z = 0$単独の寄与（次節で定める$z = 0$での留数）を表すのに対し、外の円環$A_2$での$c_{-1} = 0$は$C(0, 2)$が$z = 0$と$z = 1$の両方を囲んで寄与が打ち消し合った和であり、$z = 0$での留数と同じ意味ではない。

::: tip ここを覚えておこう（後の章への伏線）：係数$c_{-1}$だけが周回積分で生き残る理由
<!--ref:residues#thm-9-1|定理 {n}.1-->[定理 9.1](#thm-9-1)<!--/ref--> (1)で$n = -1$とおくと$\\int_{C(z_0, r)} f(w)\\,dw = 2\\pi i\\, c_{-1}$となります。$n \\ne -1$の単項$(w - z_0)^n$は円環$A$上に原始関数$\\frac{(w - z_0)^{n+1}}{n+1}$を持つため一周積分で$0$になり、原始関数が一価に閉じない$(w - z_0)^{-1}$の係数$c_{-1}$だけが残ります。とくに**孤立特異点の穿孔近傍（内半径$R_1 = 0$）での展開**の$c_{-1}$が次節で定義する中心$z_0$での**留数**であり、<!--ch:argument-products-->[第10章](./ch10-argument-principle-and-rouche.md)<!--/ch-->や<!--ch:explicit-formula-->[第27章](./ch27-explicit-formula-and-spectrum.md)<!--/ch-->の心臓部になります。
:::

---

<a id="sec-9-2"></a>
## §9.2 孤立特異点の分類と極の位数——除去可能特異点・極・真性特異点

::: prereq
### 定理 6.2（べき級数の収束半径） | <!--ref:complex-powers#thm-6-2|第{n}章 §{n}.3 定理 {n}.2-->[第6章 §6.3 定理 6.2](./ch06-holomorphic-and-complex-powers.md#thm-6-2)<!--/ref-->
収束円板内での絶対収束と連続性。

### 定理 6.3（べき級数の正則性） | <!--ref:complex-powers#thm-6-3|第{n}章 §{n}.3 定理 {n}.3-->[第6章 §6.3 定理 6.3](./ch06-holomorphic-and-complex-powers.md#thm-6-3)<!--/ref-->
正則性とテイラー係数$c_k = \\frac{f^{(k)}(z_0)}{k!}$。

### 補題 7.1（ML評価） | <!--ref:cauchy-integral#lem-7-1|第{n}章 §{n}.1 補題 {n}.1-->[第7章 §7.1 補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref-->
円周上の複素線積分の大きさの評価。

### 定理 7.5（正則関数の解析性） | <!--ref:cauchy-integral#thm-7-5|第{n}章 §{n}.4 定理 {n}.5-->[第7章 §7.4 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref-->
局所べき級数展開と全階導関数の正則性。

### 定理 8.5（$\\zeta(s)$の解析接続） | <!--ref:identity-continuation#thm-8-5|第{n}章 §{n}.4 定理 {n}.5-->[第8章 §8.4 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->
$\\Omega_+$上の正則性と$\\lim_{s \\to 1}(s - 1)\\zeta(s) = 1$。

### 定理 9.1（ローラン展開） | <!--ref:residues#thm-9-1|第{n}章 §{n}.1 定理 {n}.1-->[第9章 §9.1 定理 9.1](#thm-9-1)<!--/ref-->
$D^*(a, R)$上の展開、半径独立性、一意性。
:::

実数関数では1点の周りに無数の不連続・発散の型が現れるが、複素正則関数が孤立した1点の周りでとり得る振る舞いは、ローラン展開の主要部の形によって**ちょうど3種類**に完全分類される。実際、点$z = 0$の周りの次の3つの典型例を見比べると違いは一目瞭然である：
- $\\frac{\\sin z}{z} = 1 - \\frac{z^2}{3!} + \\frac{z^4}{5!} - \\cdots$は負べきの項を1つも持たず、$z = 0$に値$1$を補うだけで整関数に直る（留数は$c_{-1} = 0$）。
- $\\frac{1}{z^2}$は負べきが$-2$次で止まり、$z \\to 0$で絶対値が$\\infty$へ発散する（これも$z^{-1}$の項はないため留数は$0$）。
- $e^{1/z} = \\sum_{n=0}^\\infty \\frac{1}{n!\\,z^n} = 1 + \\frac{1}{z} + \\frac{1}{2!z^2} + \\cdots$は負べきが無限に続き、$z = +r \\to 0$で$+\\infty$へ発散する一方、$z = -r \\to 0$で$0$へ近づき、虚軸上では絶対値$1$のまま激しく回転する（留数は$c_{-1} = 1$）。

この3つの違いを正確に定式化しよう。

<a id="def-9-2"></a>
> **定義 9.2（孤立特異点の3分類と留数）**
> 1. 関数$f$の定義域から点$a$が除かれており、ある半径$R > 0$の穿孔開円板$D^*(a, R) = D(a, R) \\setminus \\{a\\}$上で$f$が正則であるとき、$a$を$f$の**孤立特異点**（isolated singularity）という<!--mn:mn-9-3-->。なお、$a$での値が既に与えられている関数であっても、$a$を取り除いた$D^*(a, R)$への制限について以下の分類や留数を考えることはできるが、元の定義域上で正則な点そのものを特異点と呼ぶわけではない。
>
>    ::: margin mn-9-3 | 孤立しない特異点の反例 | $a$を$f$の**孤立特異点**（isolated singularity）という
>    $\\operatorname{Log} z$の原点$0$は負の実軸$(-\\infty, 0]$上の分岐切断に接しており、また$\\frac{1}{\\sin(\\pi/z)}$の原点$0$には極$z_n = \\frac{1}{n}\\ (n \\in \\mathbb{Z} \\setminus \\{0\\})$が集積しているため、いずれも孤立特異点ではありません。
>    :::
>
> 2. $D^*(a, R)$上のローラン展開$f(z) = \\sum_{n=-\\infty}^\\infty c_n(z - a)^n$の主要部$\\sum_{k=1}^\\infty c_{-k}(z - a)^{-k}$により、$a$を次の3つに分類する（<!--ref:residues#thm-9-1|定理 {n}.1-->[定理 9.1](#thm-9-1)<!--/ref-->の半径独立性より$R$に依らない）：
>    - **除去可能特異点**（removable singularity）
>
>      すべての$k \\in \\mathbb{N}$に対して$c_{-k} = 0$であるとき。
>    - **$m$位の極**（pole of order $m$）
>
>      ある$m \\in \\mathbb{N}$に対し$c_{-m} \\ne 0$かつすべての$k > m$で$c_{-k} = 0$であるとき。とくに$m = 1$のとき**単純極**（simple pole）という。
>    - **真性特異点**（essential singularity）
>
>      無限に多くの$k \\in \\mathbb{N}$に対し$c_{-k} \\ne 0$であるとき。
> 3. 係数$c_{-1}$を点$a$における$f$の**留数**（residue）といい、
>
>    $$
>    \\begin{aligned}
>    \\operatorname{Res}_{z=a} f(z)
>    &:= c_{-1} \\\\
>    &= \\frac{1}{2\\pi i}\\int_{C(a, r)} f(w)\\,dw
>    \\quad (0 < r < R)
>    \\end{aligned}
>    $$
>
>    と表す。

驚くべきことに、ローラン展開を求めずとも、点$a$の近くでの$\\lvert f(z)\\rvert$の挙動を見るだけで3つの型を完全に判定できる。とくに「有界なら穴を正則に埋められる」というリーマンの定理と、真性特異点の近くでの像の稠密性を示す**フェリーチェ・カゾラーティ**（Felice Casorati）およびワイエルシュトラスの定理をまとめて確立しよう。

<a id="thm-9-2"></a>
> **定理 9.2（リーマンの除去可能特異点定理と孤立特異点の特徴づけ）**
> 点$a \\in \\mathbb{C}$を$f\\colon D^*(a, R) \\to \\mathbb{C}$の孤立特異点とし、ローラン展開を$f(z) = \\sum_{n=-\\infty}^\\infty c_n(z - a)^n$とする。
>
> 1. **リーマンの除去可能特異点定理**（Riemann's removable singularity theorem）：次の4条件は互いに同値である。
>    - (a) $a$は除去可能特異点である（$\\forall k \\in \\mathbb{N},\\ c_{-k} = 0$）。
>    - (b) $D(a, R)$上で正則な$\\widetilde{f}$が存在し、$D^*(a, R)$上で$\\widetilde{f} = f$（このとき$\\widetilde{f}(a) = c_0 = \\lim_{z \\to a} f(z)$）。
>    - (c) ある$\\delta \\in (0, R)$と$M > 0$が存在して、$D^*(a, \\delta)$上で$\\lvert f(z)\\rvert \\le M$（穿孔近傍で有界）。
>    - (d) $\\lim_{z \\to a}(z - a)f(z) = 0$。
> 2. **極の位数・因数分解・発散の同値性**：$m \\in \\mathbb{N}$に対し、次が同値である。
>    - (a) $a$は$f$の$m$位の極である。
>    - (b) $D(a, R)$上で正則かつ$h(a) \\ne 0$なる関数$h$が存在して、$D^*(a, R)$上で$f(z) = \\frac{h(z)}{(z - a)^m}$。
>
>    さらに、$a$が$f$の極であることと$\\lim_{z \\to a}\\lvert f(z)\\rvert = +\\infty$であることは同値である。
> 3. **真性特異点とカゾラーティ＝ワイエルシュトラスの定理**（Casorati–Weierstrass theorem）：$a$が真性特異点であることは、$z \\to a$で$\\lvert f(z)\\rvert$が有限値にも$+\\infty$にも収束しないことと同値である。さらにこのとき、任意の$r \\in (0, R)$に対し像$f(D^*(a, r))$は$\\mathbb{C}$で稠密である（任意の$w_0 \\in \\mathbb{C}$と$\\varepsilon > 0$に対し、ある$z \\in D^*(a, r)$で$\\lvert f(z) - w_0\\rvert < \\varepsilon$）。

**証明.** **(1)** (a)$\\implies$(b)$\\implies$(c)$\\implies$(d)$\\implies$(a)の順に示す。

- **(a) $\\implies$ (b)**

  $\\widetilde{f}(z) := \\sum_{n=0}^\\infty c_n(z - a)^n$は<!--ref:residues#thm-9-1|定理 {n}.1-->[定理 9.1](#thm-9-1)<!--/ref--> (1)より$D(a, R)$で収束するため<!--ref:complex-powers#thm-6-2|第{n}章 定理 {n}.2-->[第6章 定理 6.2](./ch06-holomorphic-and-complex-powers.md#thm-6-2)<!--/ref-->・<!--ref:complex-powers#thm-6-3|第{n}章 定理 {n}.3-->[第6章 定理 6.3](./ch06-holomorphic-and-complex-powers.md#thm-6-3)<!--/ref-->により$D(a, R)$上で正則であり、$D^*(a, R)$上で$f$に一致し、$\\widetilde{f}(a) = c_0$である。
- **(b) $\\implies$ (c)**

  実数値関数$\\lvert\\widetilde{f}\\rvert$はコンパクト集合$\\overline{D(a, R/2)}$上で連続ゆえ最大値をとる。その最大値に$1$を加えた値を$M > 0$、$\\delta := R/2$とすればよい。
- **(c) $\\implies$ (d)**

  $z \\in D^*(a, \\delta)$で$\\lvert (z - a)f(z)\\rvert \\le M\\lvert z - a\\rvert \\to 0$（$z \\to a$）。
- **(d) $\\implies$ (a)**

  任意の$k \\in \\mathbb{N}$と$\\varepsilon > 0$に対し、ある$r \\in (0, \\min(R, 1))$が存在して$\\lvert w - a\\rvert = r$上で$\\lvert (w - a)f(w)\\rvert \\le \\varepsilon$となる。<!--ref:residues#thm-9-1|定理 {n}.1-->[定理 9.1](#thm-9-1)<!--/ref--> (1)と<!--ref:cauchy-integral#lem-7-1|第{n}章 補題 {n}.1-->[第7章 補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref--> (4)のML評価から、$r^{k-1} \\le 1$ゆえ
  $$
  \\begin{aligned}
  \\lvert c_{-k}\\rvert
  &= \\frac{1}{2\\pi}\\left\\lvert \\int_{C(a, r)} (w - a)^{k-1}f(w)\\,dw\\right\\rvert \\\\
  &\\le \\frac{1}{2\\pi}\\cdot \\varepsilon r^{k-2}\\cdot 2\\pi r \\\\
  &= \\varepsilon r^{k-1} \\le \\varepsilon.
  \\end{aligned}
  $$
  $\\varepsilon > 0$の任意性より$c_{-k} = 0$である。

**(2)** まず(a)$\\iff$(b)を示す。(a)$\\implies$(b)では$h(z) := \\sum_{j=0}^{m-1} c_{j-m}(z - a)^j + (z - a)^m\\sum_{n=0}^\\infty c_n(z - a)^n$とおけば、正則部が$D(a, R)$で正則ゆえ$h$も$D(a, R)$で正則、$h(a) = c_{-m} \\ne 0$、かつ$D^*(a, R)$で$f(z) = h(z)/(z - a)^m$となる。逆に(b)$\\implies$(a)では<!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref--> (1)により$h(z) = \\sum_{j=0}^\\infty b_j(z - a)^j$（$b_0 = h(a) \\ne 0$）と展開し$(z - a)^m$で割れば$D^*(a, R)$上のローラン展開が得られ、<!--ref:residues#thm-9-1|定理 {n}.1-->[定理 9.1](#thm-9-1)<!--/ref--> (3)の一意性より$c_{-m} = b_0 \\ne 0$かつ$k > m$で$c_{-k} = 0$となる。

次に極と$\\lim_{z \\to a}\\lvert f(z)\\rvert = +\\infty$の同値性を示す。($\\implies$) $a$が$m$位の極なら$f(z) = h(z)/(z - a)^m$で$h$の連続性と$h(a) \\ne 0$よりある$\\delta \\in (0, R)$で$\\lvert h(z)\\rvert \\ge \\frac{1}{2}\\lvert h(a)\\rvert$、よって$\\lvert f(z)\\rvert \\ge \\frac{\\lvert h(a)\\rvert}{2\\lvert z - a\\rvert^m} \\to +\\infty$。

($\\Longleftarrow$) $\\lim_{z \\to a}\\lvert f(z)\\rvert = +\\infty$と仮定すると、ある$\\delta \\in (0, R)$で$z \\in D^*(a, \\delta)$のとき$\\lvert f(z)\\rvert \\ge 1$である。ゆえに$g(z) := 1/f(z)$は$D^*(a, \\delta)$上で正則かつ$\\lvert g(z)\\rvert \\le 1$であり、(1)から$D(a, \\delta)$上の正則関数$\\widetilde{g}$へ延長され$\\widetilde{g}(a) = 0$となる。$g$は$D^*(a, \\delta)$で非零ゆえ$\\widetilde{g} \\not\\equiv 0$であるから、展開$\\widetilde{g}(z) = \\sum_{n=0}^\\infty d_n(z - a)^n$において$d_0 = 0$かつ$d_m \\ne 0$となる最小の$m \\in \\mathbb{N}$が存在する。$g_1(z) := \\sum_{j=0}^\\infty d_{m+j}(z - a)^j$は任意の$r \\in (0, \\delta)$で$\\sum_{j=0}^\\infty \\lvert d_{m+j}\\rvert r^j = r^{-m}\\sum_{n=m}^\\infty \\lvert d_n\\rvert r^n < \\infty$ゆえ$D(a, \\delta)$上で正則、$\\widetilde{g}(z) = (z - a)^m g_1(z)$かつ$g_1(a) = d_m \\ne 0$を満たす。連続性よりある$\\delta_1 \\in (0, \\delta]$に対して$D(a, \\delta_1)$上で$g_1(z) \\ne 0$ゆえ、$D^*(a, \\delta_1)$上で$f(z) = \\frac{1/g_1(z)}{(z - a)^m}$となり、$h_1 := 1/g_1$は$D(a, \\delta_1)$で正則かつ$h_1(a) \\ne 0$である。よって(b)$\\implies$(a)とローラン係数の半径独立性より$a$は$f$の$m$位の極である。

**(3)** 除去可能なら$\\lim_{z\\to a}\\lvert f(z)\\rvert = \\lvert c_0\\rvert < \\infty$、極なら$+\\infty$、逆に有限極限なら近傍で有界ゆえ(1)より除去可能、$+\\infty$なら(2)より極であるから、3分類の排反性より真性特異点と「有限にも$+\\infty$にも収束しないこと」は同値である。

後半を背理法で示す。ある$r \\in (0, R)$、$w_0 \\in \\mathbb{C}$、$\\varepsilon > 0$に対し$D^*(a, r)$全体で$\\lvert f(z) - w_0\\rvert \\ge \\varepsilon$と仮定すると、$g(z) := \\frac{1}{f(z) - w_0}$は$D^*(a, r)$上で正則かつ$\\lvert g(z)\\rvert \\le \\frac{1}{\\varepsilon}$ゆえ(1)より$D(a, r)$上の正則関数$\\widetilde{g}$へ延長される。もし$\\widetilde{g}(a) \\ne 0$なら$f(z) = w_0 + 1/g(z) \\to w_0 + 1/\\widetilde{g}(a)$となり(1)から除去可能特異点になって矛盾する。もし$\\widetilde{g}(a) = 0$なら$z \\in D^*(a, r)$で$g(z) \\ne 0$かつ$g(z) \\to 0$ゆえ$\\lvert f(z) - w_0\\rvert = 1/\\lvert g(z)\\rvert \\to +\\infty$、三角不等式より$\\lvert f(z)\\rvert \\to +\\infty$となって(2)から極になり矛盾する。ゆえに$f(D^*(a, r))$は$\\mathbb{C}$で稠密である。$\\blacksquare$

<a id="prop-9-1"></a>
> **命題 9.1（孤立特異点における留数の計算公式）**
> 点$a \\in \\mathbb{C}$を$f\\colon D^*(a, R) \\to \\mathbb{C}$の孤立特異点とする。
>
> 1. **除去可能特異点**：$a$が除去可能特異点ならば$\\operatorname{Res}_{z=a} f(z) = 0$である。
> 2. **高々$m$位の極の公式**：$m \\in \\mathbb{N}$に対し、$a$が除去可能特異点または位数$m$以下の極であるとする（すなわち$(z - a)^m f(z)$が$D(a, R)$上の正則関数$h$へ延長できる）。このとき
>
>    $$
>    \\begin{aligned}
>    \\operatorname{Res}_{z=a} f(z)
>    &= \\frac{h^{(m-1)}(a)}{(m - 1)!} \\\\
>    &= \\frac{1}{(m - 1)!}\\lim_{z \\to a}\\frac{d^{m-1}}{dz^{m-1}}\\Bigl((z - a)^m f(z)\\Bigr)
>    \\end{aligned}
>    $$
>
>    が成り立つ。とくに$m = 1$では$\\operatorname{Res}_{z=a} f(z) = \\lim_{z \\to a}(z - a)f(z)$である。
> 3. **商$g(z)/h(z)$の単純極公式**：$g, h$が$D(a, R)$上で正則であり、$h(a) = 0$かつ$h'(a) \\ne 0$を満たすとする。このときある$\\delta \\in (0, R]$が存在して$D^*(a, \\delta)$上で$h(z) \\ne 0$となり、$a$は$g/h$の孤立特異点（$g(a) \\ne 0$なら単純極、$g(a) = 0$なら除去可能特異点）であって、
>
>    $$
>    \\operatorname{Res}_{z=a}\\frac{g(z)}{h(z)} = \\frac{g(a)}{h'(a)}
>    $$
>
>    が成り立つ。

**証明.** **(1)** 定義よりすべての$k \\ge 1$で$c_{-k} = 0$ゆえ$c_{-1} = 0$である。

**(2)** $D^*(a, R)$上で$f(z) = \\sum_{n=-m}^\\infty c_n(z - a)^n$（低位極等では先頭係数が$0$でよい）ゆえ、$h(z) := \\sum_{j=0}^\\infty c_{j-m}(z - a)^j$は$D(a, R)$で正則かつ$D^*(a, R)$で$h(z) = (z - a)^m f(z)$を満たす。<!--ref:complex-powers#thm-6-3|第{n}章 定理 {n}.3-->[第6章 定理 6.3](./ch06-holomorphic-and-complex-powers.md#thm-6-3)<!--/ref--> (3)から$c_{-1} = c_{(m-1)-m} = \\frac{h^{(m-1)}(a)}{(m - 1)!}$であり、$h^{(m-1)}$の$a$での連続性（<!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref--> (1)）から極限表示も従う。

**(3)** $h(a) = 0$かつ$h'(a) \\ne 0$より、展開$h(z) = (z - a)h_1(z)$において$h_1(z) := \\sum_{j=0}^\\infty \\frac{h^{(j+1)}(a)}{(j+1)!}(z - a)^j$は$D(a, R)$で正則かつ$h_1(a) = h'(a) \\ne 0$である（収束半径が$R$以上であることは<!--ref:residues#thm-9-1|定理 {n}.1-->[定理 9.1](#thm-9-1)<!--/ref-->ステップ2と同様）。連続性よりある$\\delta \\in (0, R]$の$D(a, \\delta)$上で$h_1(z) \\ne 0$となり、$D^*(a, \\delta)$上で$h(z) \\ne 0$かつ$(z - a)\\frac{g(z)}{h(z)} = \\frac{g(z)}{h_1(z)}$が$D(a, \\delta)$上の正則関数に一致する。ゆえに<!--ref:residues#thm-9-2|定理 {n}.2-->[定理 9.2](#thm-9-2)<!--/ref--> (1), (2)より$g(a) \\ne 0$なら単純極、$g(a) = 0$なら除去可能特異点であり、いずれも(2)（$m = 1$）から$\\operatorname{Res}_{z=a}\\frac{g(z)}{h(z)} = \\frac{g(a)}{h_1(a)} = \\frac{g(a)}{h'(a)}$を得る。$\\blacksquare$

具体例と典型的な誤解を確認しておこう。
1. **除去可能特異点と単純極・2位の極**

   $\\frac{\\sin z}{z} = 1 - \\frac{z^2}{3!} + \\cdots$の$z = 0$は除去可能特異点（留数$0$）である。<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (3)の$\\lim_{s \\to 1}(s - 1)\\zeta(s) = 1$より、$h(s) := (s - 1)\\zeta(s)$は$s = 1$の穿孔近傍で有界となり、<!--ref:residues#thm-9-2|定理 {n}.2-->[定理 9.2](#thm-9-2)<!--/ref--> (1)で$h(1) = 1 \\ne 0$なる正則関数へ延長される。よって同定理(2)と<!--ref:residues#prop-9-1|命題 {n}.1-->[命題 9.1](#prop-9-1)<!--/ref--> (2)から、**$s = 1$は$\\zeta(s)$の単純極であり$\\operatorname{Res}_{s=1}\\zeta(s) = 1$**と確定する。また$f(z) = \\frac{e^z}{z^2(z - 1)}$は$z = 0$に2位の極を持ち、同命題(2)（$m = 2$）より
   $$
   \\begin{aligned}
   \\operatorname{Res}_{z=0}\\frac{e^z}{z^2(z - 1)}
   &= \\left.\\frac{d}{dz}\\left(\\frac{e^z}{z - 1}\\right)\\right|_{z=0} \\\\
   &= \\left.\\frac{e^z(z - 2)}{(z - 1)^2}\\right|_{z=0} \\\\
   &= -2
   \\end{aligned}
   $$
   を得る。
2. **真性特異点と誤解例**

   $e^{1/z} = 1 + \\frac{1}{z} + \\frac{1}{2!z^2} + \\cdots$と$\\cos(1/z) = 1 - \\frac{1}{2!z^2} + \\cdots$はともに$z = 0$に真性特異点を持ち、留数はそれぞれ$1$と$0$である。ここから大切な誤解への警告が見える：**「$\\operatorname{Res}_{z=a} f(z) = 0$だからといって$a$が除去可能特異点とは限らない」**（反例：$1/z^2$は2位の極、$\\cos(1/z)$は真性特異点だがともに留数$0$）。また2位以上の極に$m = 1$の公式を誤用すると発散して破綻する一方、実際の位数以上の$m$を使えば同命題(2)は常に正しい値を与える（練習は<!--ex:residues#exr-9-2|問題 {n}.2-->[問題 9.2](../exercises/ex09.md#exr-9-2)<!--/ex-->で行う）。

---

<a id="sec-9-3"></a>
## §9.3 巻き数と留数定理

::: prereq
### 命題 6.2（複素指数関数） | <!--ref:complex-powers#prop-6-2|第{n}章 §{n}.3 命題 {n}.2-->[第6章 §6.3 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->
$\\exp(z) = 1 \\iff z \\in 2\\pi i\\mathbb{Z}$。

### 補題 7.1（複素線積分） | <!--ref:cauchy-integral#lem-7-1|第{n}章 §{n}.1 補題 {n}.1-->[第7章 §7.1 補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref-->
原始関数、ML評価、項別積分。

### 定理 7.2（星形領域の積分定理） | <!--ref:cauchy-integral#thm-7-2|第{n}章 §{n}.2 定理 {n}.2-->[第7章 §7.2 定理 7.2](./ch07-cauchy-integral-and-analyticity.md#thm-7-2)<!--/ref-->
開円板など星形領域上の閉曲線積分消滅。

### 定理 7.3（単連結領域の積分定理） | <!--ref:cauchy-integral#thm-7-3|第{n}章 §{n}.2 定理 {n}.3-->[第7章 §7.2 定理 7.3](./ch07-cauchy-integral-and-analyticity.md#thm-7-3)<!--/ref-->
単連結領域上の原始関数と閉曲線積分消滅。

### 定理 8.3（収束定理） | <!--ref:identity-continuation#thm-8-3|第{n}章 §{n}.2 定理 {n}.3-->[第8章 §8.2 定理 8.3](./ch08-identity-theorem-and-zeta-extension.md#thm-8-3)<!--/ref-->
広義一様収束極限の正則性。

### 定理 9.1（ローラン展開） | <!--ref:residues#thm-9-1|第{n}章 §{n}.1 定理 {n}.1-->[第9章 §9.1 定理 9.1](#thm-9-1)<!--/ref-->
内半径$0$の主要部の広義一様絶対収束。

### 定理 9.2（除去可能特異点） | <!--ref:residues#thm-9-2|第{n}章 §{n}.2 定理 {n}.2-->[第9章 §9.2 定理 9.2](#thm-9-2)<!--/ref-->
正則延長可能な特異点の除去可能性。
:::

単連結領域に有限個の孤立特異点があるときの閉曲線積分を留数で表す鍵が、回転回数を測る**巻き数**である。たとえば点$a$の周りを反時計回りに$k \\in \\mathbb{Z}$周する円周$\\gamma_k(t) = a + r e^{2\\pi i k t}\\ (t \\in [0, 1])$に沿って積分すると、
$$
\\frac{1}{2\\pi i}\\int_{\\gamma_k} \\frac{dz}{z - a} = \\frac{1}{2\\pi i}\\int_0^1 \\frac{2\\pi i k r e^{2\\pi i k t}}{r e^{2\\pi i k t}}\\,dt = k
$$
となり、線積分がそのまま回転回数$k$を取り出す。これを一般の区分的$C^1$級閉曲線へ拡張しよう。

<a id="def-9-3"></a>
> **定義 9.3（閉曲線の巻き数）**
> 区分的$C^1$級閉曲線$\\gamma\\colon [t_0, t_1] \\to \\mathbb{C}$と$a \\notin \\gamma([t_0, t_1])$に対し、$\\gamma$の点$a$の周りの**巻き数**（winding number / index）を
>
> $$
> \\operatorname{Ind}(\\gamma, a) := \\frac{1}{2\\pi i}\\int_\\gamma \\frac{dz}{z - a}
> $$
>
> と定める。

<a id="lem-9-1"></a>
> **補題 9.1（巻き数の整数性・偏角の持ち上げ・連続性）**
> 区分的$C^1$級閉曲線$\\gamma\\colon [t_0, t_1] \\to \\mathbb{C}$と像$K := \\gamma([t_0, t_1])$に対し：
>
> 1. 任意の$a \\in \\mathbb{C} \\setminus K$で$\\operatorname{Ind}(\\gamma, a) \\in \\mathbb{Z}$。
> 2. 任意の$a \\in \\mathbb{C} \\setminus K$に対し連続かつ区分的$C^1$級な$\\theta\\colon [t_0, t_1] \\to \\mathbb{R}$が存在し、$\\gamma(t) - a = \\lvert \\gamma(t) - a\\rvert e^{i\\theta(t)}$（$2\\pi\\mathbb{Z}$差を除き一意）と$\\operatorname{Ind}(\\gamma, a) = \\frac{\\theta(t_1) - \\theta(t_0)}{2\\pi}$を満たす。
> 3. $a \\mapsto \\operatorname{Ind}(\\gamma, a)$は$\\mathbb{C} \\setminus K$上連続（各連結成分上定数）で、$M := \\sup_{t}\\lvert \\gamma(t)\\rvert$に対し$\\lvert a\\rvert > M$で$\\operatorname{Ind}(\\gamma, a) = 0$。

**証明.** **(1)(2)** $w(t) := \\gamma(t) - a$、$h(t) := \\int_{t_0}^t \\frac{w'(u)}{w(u)}\\,du$とおく。各$C^1$小区間で$h' = w'/w$ゆえ$\\Phi := we^{-h}$は$\\Phi' = 0$、連続性より定数$w(t_0)$に等しく$w(t) = w(t_0)e^{h(t)}$。$w(t_1) = w(t_0) \\ne 0$より$e^{h(t_1)} = 1$、<!--ref:complex-powers#prop-6-2|第{n}章 命題 {n}.2-->[第6章 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref--> (3)から$h(t_1) = 2\\pi ik\\ (k \\in \\mathbb{Z})$ゆえ$\\operatorname{Ind}(\\gamma, a) = k \\in \\mathbb{Z}$。

また$w(t_0) = \\lvert w(t_0)\\rvert e^{i\\theta_0}$、$\\theta(t) := \\theta_0 + \\operatorname{Im}(h(t))$とおけば$w(t) = \\lvert w(t)\\rvert e^{i\\theta(t)}$かつ$\\theta(t_1) - \\theta(t_0) = \\operatorname{Im}(h(t_1)) = 2\\pi\\operatorname{Ind}(\\gamma, a)$。別の連続な持ち上げ$\\widetilde{\\theta}$との差$\\frac{\\widetilde{\\theta} - \\theta}{2\\pi}$は区間上の連続な整数値関数ゆえ定数整数。

**(3)** $I(a) := \\operatorname{Ind}(\\gamma, a)$とおく。$a_0 \\notin K$に対し$d := \\min_{z \\in K}\\lvert z - a_0\\rvert > 0$。$\\lvert a - a_0\\rvert < \\frac{d}{2}$では$K$上$\\lvert z - a\\rvert > \\frac{d}{2}$ゆえ<!--ref:cauchy-integral#lem-7-1|第{n}章 補題 {n}.1-->[第7章 補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref--> (4)より
$$
\\begin{aligned}
\\lvert I(a) - I(a_0)\\rvert
&= \\frac{1}{2\\pi}\\left\\lvert \\int_\\gamma \\frac{a - a_0}{(z - a)(z - a_0)}\\,dz\\right\\rvert \\\\
&\\le \\frac{\\lvert a - a_0\\rvert L(\\gamma)}{\\pi d^2}.
\\end{aligned}
$$
$a \\to a_0$で$0$ゆえ連続で、整数値連続関数は各連結成分上定数である。また$\\lvert a\\rvert > M$なる各$a$では$K \\subset D(0, \\lvert a\\rvert)$かつ$z \\mapsto \\frac{1}{z - a}$が星形領域$D(0, \\lvert a\\rvert)$上正則ゆえ、<!--ref:cauchy-integral#thm-7-2|第{n}章 定理 {n}.2-->[第7章 定理 7.2](./ch07-cauchy-integral-and-analyticity.md#thm-7-2)<!--/ref--> (2)より$I(a) = 0$。$\\blacksquare$

<a id="prop-9-2"></a>
> **命題 9.2（半直線の横断符号による巻き数の計算法）**
> 区分的$C^1$級閉曲線$\\gamma\\colon [t_0, t_1] \\to \\mathbb{C}$、$a \\notin \\gamma([t_0, t_1])$、$\\alpha \\in \\mathbb{R}$に対し、開半直線$R_{a, \\alpha} := \\{a + \\rho e^{i\\alpha} : \\rho > 0\\}$と$\\widetilde{\\gamma}(t) := e^{-i\\alpha}(\\gamma(t) - a) = u(t) + iv(t)$（実数値$u, v$）を考える。次を仮定する：
>
> 1. **始点・終点回避**：$\\gamma(t_0) = \\gamma(t_1) \\notin R_{a, \\alpha}$。
> 2. **頂点回避と有限交差**：$S := \\{t \\in (t_0, t_1) : \\gamma(t) \\in R_{a, \\alpha}\\}$は有限集合で、各$t_* \\in S$は$\\gamma$の$C^1$分割点（折れ角）でなく開近傍で$C^1$級である<!--mn:mn-9-4-->。
>
>    ::: margin mn-9-4 | 自己交差の扱い | $S := \\{t \\in (t_0, t_1) : \\gamma(t) \\in R_{a, \\alpha}\\}$は有限集合で
>    同一点を別時刻に通る**自己交差**でも、各時刻で条件(2)・(3)を満たせば別個に数えて成立します。頂点や接点は除外されますが、$\\alpha$を少しずらせば通常回避できます。
>    :::
>
> 3. **横断性（接点回避）**：各$t_* \\in S$で$v'(t_*) = \\operatorname{Im}(e^{-i\\alpha}\\gamma'(t_*)) \\ne 0$。
>
> このとき$\\varepsilon(t_*) := \\operatorname{sgn}(v'(t_*)) \\in \\{+1, -1\\}$に対し$\\operatorname{Ind}(\\gamma, a) = \\sum_{t_* \\in S}\\varepsilon(t_*)$（$S = \\emptyset$なら$0$）。

**証明.** $\\frac{\\widetilde{\\gamma}'}{\\widetilde{\\gamma}} = \\frac{\\gamma'}{\\gamma - a}$より$\\operatorname{Ind}(\\gamma, a) = \\operatorname{Ind}(\\widetilde{\\gamma}, 0)$。<!--ref:residues#lem-9-1|補題 {n}.1-->[補題 9.1](#lem-9-1)<!--/ref--> (2)による連続かつ区分的$C^1$級な偏角$\\theta$をとると、$\\gamma(t) \\in R_{a, \\alpha} \\iff \\widetilde{\\gamma}(t) \\in (0, +\\infty) \\iff \\theta(t) \\in 2\\pi\\mathbb{Z}$。各$t_* \\in S$は$C^1$分割点でないため開近傍で$C^1$級であり、$\\theta(t_*) \\in 2\\pi\\mathbb{Z}$かつ$u(t_*) = \\lvert\\widetilde{\\gamma}(t_*)\\rvert > 0$ゆえ$v = \\lvert\\widetilde{\\gamma}\\rvert\\sin\\theta$の微分から$v'(t_*) = \\lvert\\widetilde{\\gamma}(t_*)\\rvert\\theta'(t_*)$、すなわち$\\operatorname{sgn}(\\theta'(t_*)) = \\varepsilon(t_*)$。

床関数$N(t) := \\lfloor\\theta(t)/(2\\pi)\\rfloor$は$\\theta(t) \\notin 2\\pi\\mathbb{Z}$の各開区間で連続な整数値ゆえ定数であり、条件(1)より$t_0, t_1 \\notin S$。各$t_* \\in S$で$\\theta$は$2\\pi\\mathbb{Z}$を$\\varepsilon(t_*)$の向きに横切るため、$N$は$t_*$の前後で$\\varepsilon(t_*)$だけ変化する（$S = \\emptyset$なら定数）。よって$N(t_1) - N(t_0) = \\sum_{t_* \\in S}\\varepsilon(t_*)$。一方、同補題(1), (2)より$\\theta(t_1) = \\theta(t_0) + 2\\pi k$（$k := \\operatorname{Ind}(\\gamma, a) \\in \\mathbb{Z}$）ゆえ$\\lfloor y + k\\rfloor = \\lfloor y\\rfloor + k$から$N(t_1) - N(t_0) = k$を得る。$\\blacksquare$

<!--ref:residues#prop-9-2|命題 {n}.2-->[命題 9.2](#prop-9-2)<!--/ref-->から2つの標準周回路の巻き数が$1$と確定する：
1. **正向き長方形$\\gamma_{\\mathrm{rect}}$の内点$a = x_0 + iy_0$**

   4頂点$x_1 + iy_1 \\to x_2 + iy_1 \\to x_2 + iy_2 \\to x_1 + iy_2 \\to x_1 + iy_1$（$x_1 < x_0 < x_2,\\ y_1 < y_0 < y_2$）で、右辺を$z = x_2 + it$（$t$は$y_1$から$y_2$）とパラメータ表示すると、$R_{a, 0}$は右辺の内点$t_* = y_0$のみと1回交わり、$v'(t_*) = +1$ゆえ$\\operatorname{Ind}(\\gamma_{\\mathrm{rect}}, a) = 1$。
2. **鍵穴周回路$\\Gamma_{r, R, \\delta}$の点$a = -1$**

   $0 < r < 1 < R,\\ 0 < \\delta < \\frac{\\pi}{2}$に対し、上岸$\\gamma_+$（$te^{i\\delta},\\ r \\to R$）、外円弧$C_R$（$Re^{i\\theta},\\ \\delta \\to 2\\pi - \\delta$）、下岸$\\gamma_-$（$te^{i(2\\pi-\\delta)},\\ R \\to r$）、内円弧$C_r^-$（$re^{i\\theta},\\ 2\\pi-\\delta \\to \\delta$）を繋ぐ。$R_{-1, \\pi} = (-\\infty, -1)$は外円弧$C_R$の内点$\\theta_* = \\pi$のみと1回交わり、$C_R'(\\pi) = -iR$と$e^{-i\\pi} = -1$より$v'(\\pi) = R > 0$ゆえ$\\operatorname{Ind}(\\Gamma_{r, R, \\delta}, -1) = 1$。

<a id="thm-9-3"></a>
> **定理 9.3（留数定理）**
> 単連結領域$\\Omega \\subset \\mathbb{C}$内の相異なる有限個の点$S = \\{a_1, \\dots, a_N\\} \\subset \\Omega$（$N \\ge 0$）を除いた$\\Omega \\setminus S$上正則な関数$f$と、$\\Omega \\setminus S$内の任意の区分的$C^1$級閉曲線$\\gamma$に対し、
>
> $$
> \\int_\\gamma f(z)\\,dz
> = 2\\pi i \\sum_{j=1}^N \\operatorname{Ind}(\\gamma, a_j)\\operatorname{Res}_{z=a_j} f(z)
> $$
>
> が成り立つ（$S = \\emptyset$のとき右辺は$0$）。

**証明.** $S = \\emptyset$なら単連結領域の積分定理（<!--ref:cauchy-integral#thm-7-3|第{n}章 定理 {n}.3-->[第7章 定理 7.3](./ch07-cauchy-integral-and-analyticity.md#thm-7-3)<!--/ref--> (3)）より自明。以下$N \\ge 1$とする。

各$j$に$D^*(a_j, d_j) \\subset \\Omega \\setminus S$なる半径$d_j > 0$をとる（$j \\ne m$なら$a_j \\notin D(a_m, d_m)$）。<!--ref:residues#thm-9-1|定理 {n}.1-->[定理 9.1](#thm-9-1)<!--/ref--> (1)（内半径$R_1 = 0$）より$D^*(a_j, d_j)$上$f - P_j$は正則部に一致し、主要部$P_j(z) := \\sum_{k=1}^\\infty c_{j, -k}(z - a_j)^{-k}$は$\\mathbb{C} \\setminus \\{a_j\\}$全域で広義一様絶対収束するため<!--ref:identity-continuation#thm-8-3|第{n}章 定理 {n}.3-->[第8章 定理 8.3](./ch08-identity-theorem-and-zeta-extension.md#thm-8-3)<!--/ref--> (2)から$\\mathbb{C} \\setminus \\{a_j\\}$上正則。

$g := f - \\sum_{j=1}^N P_j$とおくと、各$D^*(a_m, d_m)$上で$f - P_m$および$j \\ne m$の各$P_j$（$a_j \\notin D(a_m, d_m)$）はいずれも$D(a_m, d_m)$上の正則関数に一致する。ゆえに<!--ref:residues#thm-9-2|定理 {n}.2-->[定理 9.2](#thm-9-2)<!--/ref--> (1)より各$a_m$は除去可能特異点であり、$g$は$\\Omega$上正則な$\\widetilde{g}$へ延長される。単連結領域上の積分定理より$\\int_\\gamma g\\,dz = 0$ゆえ$\\int_\\gamma f\\,dz = \\sum_{j=1}^N \\int_\\gamma P_j\\,dz$。$\\gamma$の像は$\\mathbb{C} \\setminus \\{a_j\\}$のコンパクト集合ゆえ$P_j$が一様収束し、<!--ref:cauchy-integral#lem-7-1|第{n}章 補題 {n}.1-->[第7章 補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref--> (4)で項別積分できる：
$$
\\int_\\gamma P_j(z)\\,dz
= \\sum_{k=1}^\\infty c_{j, -k}\\int_\\gamma (z - a_j)^{-k}\\,dz.
$$
$k \\ge 2$の項は$\\mathbb{C} \\setminus \\{a_j\\}$に原始関数$\\frac{(z - a_j)^{1-k}}{1 - k}$を持つため同補題(2)で$0$になり、$k = 1$の項$c_{j, -1}\\int_\\gamma \\frac{dz}{z - a_j} = 2\\pi i\\operatorname{Ind}(\\gamma, a_j)\\operatorname{Res}_{z=a_j} f(z)$のみ残る。$\\blacksquare$

単連結性を外すと反例がある：$\\Omega = A(0; \\frac{1}{2}, 2)$、$S = \\emptyset$、$f(z) = \\frac{1}{z}$、$\\gamma = C(0, 1)$では右辺$0$に対し左辺$2\\pi i$。

また<!--ref:residues#thm-9-3|定理 {n}.3-->[定理 9.3](#thm-9-3)<!--/ref-->は、同じ関数でも**「何周回るか」**や**「特異点を跨いで道をどう動かしたか」**によって積分値がどう変わるかを正確に教えてくれる。たとえば点$a$に1位の極を持つ関数$f$の留数を$c_{-1} = \\operatorname{Res}_{z=a} f(z)$とすると、$D^*(a, R)$内の円周を反時計回りに$1$周した積分は$2\\pi i c_{-1}$、同じ円周を$2$周する閉曲線$\\gamma_2$では$\\operatorname{Ind}(\\gamma_2, a) = 2$ゆえ$4\\pi i c_{-1}$、逆向き（時計回り）の円周$-C(a, r)$では$-2\\pi i c_{-1}$になる。さらに、始点$p$から終点$q$へ向かう2本の曲線$\\sigma_{\\mathrm{L}}$（$a$の左側を通る）と$\\sigma_{\\mathrm{R}}$（$a$の右側を通る）が、差$\\sigma_{\\mathrm{R}} - \\sigma_{\\mathrm{L}}$として点$a$を反時計回りに1回だけ囲み他の特異点を囲まないならば、
$$
\\int_{\\sigma_{\\mathrm{R}}} f(z)\\,dz - \\int_{\\sigma_{\\mathrm{L}}} f(z)\\,dz = \\int_{\\sigma_{\\mathrm{R}} - \\sigma_{\\mathrm{L}}} f(z)\\,dz = 2\\pi i\\operatorname{Res}_{z=a} f(z)
$$
が成り立つ。これが<!--ch:cauchy-integral-->[第7章](./ch07-cauchy-integral-and-analyticity.md)<!--/ch-->で残していた「特異点を跨いで積分路を変形したときに積分値がどれだけ跳ぶか」という問いへの完全な答えである。

<!--ref:residues#thm-9-3|定理 {n}.3-->[定理 9.3](#thm-9-3)<!--/ref-->の威力をすぐ次の鍵穴路へ進む前に、半円周回路によるウォームアップで体感しておこう。$f(z) = \\frac{1}{1 + z^2}$を上半平面と実軸で囲まれる半円盤の境界$\\gamma_R$（区間$[-R, R]$と上半円弧$C_R^+$、$R > 1$）に沿って反時計回りに積分すると、$f$の孤立特異点は$1$位の極$z = \\pm i$の2点である。<!--ref:residues#prop-9-2|命題 {n}.2-->[命題 9.2](#prop-9-2)<!--/ref-->により、$i$から上向き半直線$R_{i, \\pi/2}$は円弧$C_R^+$（$z = R e^{i\\theta},\\ \\theta \\in [0, \\pi]$）を内点$\\theta_* = \\frac{\\pi}{2}$で$v'(\\frac{\\pi}{2}) = R > 0$の正符号に1回だけ横切るため$\\operatorname{Ind}(\\gamma_R, i) = 1$、$-i$から下向き半直線$R_{-i, -\\pi/2}$は$\\gamma_R$と交わらず$\\operatorname{Ind}(\\gamma_R, -i) = 0$である。<!--ref:residues#prop-9-1|命題 {n}.1-->[命題 9.1](#prop-9-1)<!--/ref-->より$\\operatorname{Res}_{z=i}\\frac{1}{1 + z^2} = \\frac{1}{2i}$であるから、$\\int_{\\gamma_R}\\frac{dz}{1 + z^2} = 2\\pi i \\cdot \\frac{1}{2i} = \\pi$となる。上半円弧$C_R^+$上の積分はML評価により$\\left\\lvert\\int_{C_R^+}\\frac{dz}{1 + z^2}\\right\\rvert \\le \\frac{\\pi R}{R^2 - 1} \\xrightarrow{R \\to \\infty} 0$と消えるため<!--mn:mn-9-5-->、対称極限$\\lim_{R \\to \\infty}\\int_{-R}^R \\frac{dx}{1 + x^2} = \\pi$を得る。さらに$\\lvert x\\rvert \\ge 1$で$0 < \\frac{1}{1 + x^2} \\le \\frac{1}{x^2}$より両側の広義積分$\\int_{-\\infty}^0$と$\\int_0^\\infty$がいずれも収束するから、広義実積分$\\int_{-\\infty}^\\infty \\frac{dx}{1 + x^2} = \\pi$が極の留数計算一発で復元される。

::: margin mn-9-5 | 留数積分の見取り図 | 上半円弧$C_R^+$上の積分はML評価により$\\left\\lvert\\int_{C_R^+}\\frac{dz}{1 + z^2}\\right\\rvert \\le \\frac{\\pi R}{R^2 - 1} \\xrightarrow{R \\to \\infty} 0$と消えるため
$\\frac{1}{1 + x^2}$の原始関数$\\arctan x$を知っていれば容易なこの積分も、複素平面で見ると「$R \\to \\infty$で消える補助円弧を足して閉曲線を作り、内部の極の留数和へ変換する」という普遍的な型として統一されます。

同じ型でより複雑な積分$\\int_{-\\infty}^\\infty \\frac{dx}{(1 + x^2)^3}$や、次節の多価関数を含む$\\int_0^\\infty \\frac{x^{s-1}}{1 + x}\\,dx$（$0 < \\operatorname{Re}(s) < 1$）も同じ仕組みで機械的に解けます。
:::

---

<a id="sec-9-4"></a>
## §9.4 鍵穴周回路による実積分の計算

::: prereq
### 命題 6.2（複素指数関数） | <!--ref:complex-powers#prop-6-2|第{n}章 §{n}.3 命題 {n}.2-->[第6章 §6.3 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->
$\\exp(z) = 1 \\iff z \\in 2\\pi i\\mathbb{Z}$と$\\sin z$の表示。

### 定理 6.4（複素対数の枝） | <!--ref:complex-powers#thm-6-4|第{n}章 §{n}.4 定理 {n}.4-->[第6章 §6.4 定理 6.4](./ch06-holomorphic-and-complex-powers.md#thm-6-4)<!--/ref-->
スリット平面上の主値対数$\\operatorname{Log} z$の正則性。

### 命題 6.3（正底の複素べき） | <!--ref:complex-powers#prop-6-3|第{n}章 §{n}.4 命題 {n}.3-->[第6章 §6.4 命題 6.3](./ch06-holomorphic-and-complex-powers.md#prop-6-3)<!--/ref-->
$a > 0$で$\\lvert a^s\\rvert = a^{\\operatorname{Re}(s)}$。

### 命題 9.1（留数公式） | <!--ref:residues#prop-9-1|第{n}章 §{n}.2 命題 {n}.1-->[第9章 §9.2 命題 9.1](#prop-9-1)<!--/ref-->
単純極での$\\operatorname{Res}_{z=a}\\frac{g}{h} = \\frac{g(a)}{h'(a)}$。

### 命題 9.2（巻き数の横断計算法） | <!--ref:residues#prop-9-2|第{n}章 §{n}.3 命題 {n}.2-->[第9章 §9.3 命題 9.2](#prop-9-2)<!--/ref-->
鍵穴周回路$\\Gamma_{r, R, \\delta}$の点$-1$の周りの巻き数が$1$であること。

### 定理 9.3（留数定理） | <!--ref:residues#thm-9-3|第{n}章 §{n}.3 定理 {n}.3-->[第9章 §9.3 定理 9.3](#thm-9-3)<!--/ref-->
単連結領域内の有限個特異点を除く閉曲線積分の留数和表示。
:::

前節で用意した鍵穴周回路$\\Gamma_{r, R, \\delta}$へ立ち戻り、章頭の第2の問いである広義積分$\\int_0^\\infty \\frac{x^{s-1}}{1 + x}\\,dx$を計算しよう。なぜ本章の締めくくりにこの積分を扱うかといえば、この積分の値$\\frac{\\pi}{\\sin\\pi s}$が<!--ch:gamma-function-->[第12章](./ch12-gamma-function-and-reflection.md)<!--/ch-->で無限積から独立に証明するガンマ関数の積$\\Gamma(s)\\Gamma(1 - s)$と同じ値として再び姿を現すうえ、<!--ch:continuation-->[第13章](./ch13-hankel-continuation-and-trivial-zeros.md)<!--/ch-->で$\\zeta(s)$を全平面へ延ばす積分式を作る際にも、切断の上下両岸の差から積分を取り出すこの手法をそのまま使うからである。

複素べき$z^{s-1}$を一価正則に保つため正実軸$[0, +\\infty)$を切断したうえで、まず$r, R$を固定して$\\delta \\to 0+$とする。すると、上岸$\\gamma_+$と下岸$\\gamma_-$が同じ正実数$t \\in [r, R]$へ近づく境界値で初めて、複素べきの下側の値が上側の$e^{2\\pi i s}$倍となる<!--mn:mn-9-6-->。しかも下岸$\\gamma_-$は逆向きに進むため、両岸の積分和の極限は相殺せず、係数$(1 - e^{2\\pi i s})$と区間$[r, R]$上の積分の積となる。また、外円弧$C_R$と内円弧$C_r^-$は$\\delta \\to 0+$をとるあいだ原点と無限遠を避けて閉路を保ち、その極限のあと$r \\to 0+,\\ R \\to +\\infty$とすると、区間$[r, R]$上の積分が目的の広義積分へ収束する一方、これら2つの円弧に沿った積分の寄与は$0$へ消える。この2つの岸と2つの円弧の役割分担を順に確かめよう。

::: margin mn-9-6 | 分岐切断をまたぐ仕組み | 複素べきの下側の値が上側の$e^{2\\pi i s}$倍となる
なぜ正実軸の上岸と下岸を逆に辿ると打ち消し合わないのでしょうか。もし$z^{s-1}$が一価関数（$s \\in \\mathbb{Z}$のときなど）なら上岸と下岸の値は等しく、往復の積分はぴったり相殺して$0$になってしまいます。

ここでは$s \\notin \\mathbb{Z}$なので、原点を反時計回りに1周して下岸へ到達すると対数の虚部が$0$から$2\\pi$へ増え、$z^{s-1}$には$e^{2\\pi i(s-1)} = e^{2\\pi i s} = e^{-2\\pi\\operatorname{Im}(s)}e^{2\\pi i\\operatorname{Re}(s)}$という複素倍率が掛かります（複素$s$では一般には$\\lvert e^{2\\pi i s}\\rvert = e^{-2\\pi\\operatorname{Im}(s)} \\ne 1$であり、位相差だけでなく大きさの倍率も変わります）。この相殺の失敗そのものが$(1 - e^{2\\pi i s})$を生む源泉であり、同じ仕掛けが<!--ch:continuation-->[第13章](./ch13-hankel-continuation-and-trivial-zeros.md)<!--/ch-->のハンケル路でも再登場します。
:::

<a id="thm-9-4"></a>
> **定理 9.4（鍵穴周回路によるオイラーの反射積分）**
> $0 < \\operatorname{Re}(s) < 1$を満たす任意の複素数$s \\in \\mathbb{C}$に対して、広義リーマン積分$\\int_0^\\infty \\frac{x^{s-1}}{1 + x}\\,dx$は絶対収束し、次の等式が成り立つ：
>
> $$
> \\int_0^\\infty \\frac{x^{s-1}}{1 + x}\\,dx = \\frac{\\pi}{\\sin\\pi s}.
> $$

**証明.** $s = \\sigma + i\\tau$（$0 < \\sigma < 1,\\ \\tau \\in \\mathbb{R}$）、$g(x) := \\frac{x^{s-1}}{1 + x}$、$J_{r, R} := \\int_r^R g(t)\\,dt$とおく。

**ステップ1（絶対収束と分母の非零性）.** <!--ref:complex-powers#prop-6-3|第{n}章 命題 {n}.3-->[第6章 命題 6.3](./ch06-holomorphic-and-complex-powers.md#prop-6-3)<!--/ref--> (3)より$x > 0$で$\\lvert g(x)\\rvert = \\frac{x^{\\sigma - 1}}{1 + x}$は$(0, 1]$で$x^{\\sigma - 1}$以下、$[1, \\infty)$で$x^{\\sigma - 2}$以下ゆえ、$0 < \\sigma < 1$から$\\int_0^\\infty g(x)\\,dx$は絶対収束する。また$2\\pi\\sigma \\in (0, 2\\pi)$ゆえ<!--ref:complex-powers#prop-6-2|第{n}章 命題 {n}.2-->[第6章 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref--> (2), (3)より$e^{2\\pi i s} \\ne 1$かつ
$$
\\begin{aligned}
1 - e^{2\\pi i s}
&= -e^{i\\pi s}\\bigl(e^{i\\pi s} - e^{-i\\pi s}\\bigr) \\\\
&= -2i e^{i\\pi s}\\sin\\pi s \\ne 0.
\\end{aligned}
$$

**ステップ2（対数枝と留数定理）.** $\\Omega := \\mathbb{C} \\setminus [0, +\\infty)$は$-1$中心の星形領域（$t \\in (0, 1]$で$(1-t)(-1)+tz \\in [0, +\\infty)$なら虚部$0$かつ$tz \\ge 1 - t \\ge 0$より$z \\ge 0$で矛盾）ゆえ単連結（各閉曲線が$H(t, u) = (1-u)\\gamma(t) - u$で$-1$へ縮む）。ここで切断$[0, +\\infty)$の上岸極限では$\\arg z \\to 0+$、反時計回りに1周した下岸極限では$\\arg z \\to 2\\pi-$となるように、対数枝を$\\ell(z) := \\log\\lvert z\\rvert + i\\arg z = \\operatorname{Log}(-z) + i\\pi$（$0 < \\arg z < 2\\pi$）と定める（<!--ref:complex-powers#thm-6-4|第{n}章 定理 {n}.4-->[第6章 定理 6.4](./ch06-holomorphic-and-complex-powers.md#thm-6-4)<!--/ref--> (3)より$\\Omega$上正則）。ゆえに$f(z) := \\frac{\\exp((s - 1)\\ell(z))}{1 + z}$は$\\Omega \\setminus \\{-1\\}$上正則で、$\\ell(-1) = i\\pi$と<!--ref:residues#prop-9-1|命題 {n}.1-->[命題 9.1](#prop-9-1)<!--/ref--> (3)より$\\operatorname{Res}_{z=-1} f(z) = \\exp\\bigl((s - 1)i\\pi\\bigr) = -e^{i\\pi s}$。$\\Gamma_{r, R, \\delta} \\subset \\Omega \\setminus \\{-1\\}$へ$\\operatorname{Ind}(\\Gamma_{r, R, \\delta}, -1) = 1$と<!--ref:residues#thm-9-3|定理 {n}.3-->[定理 9.3](#thm-9-3)<!--/ref-->を適用すると、
$$
\\begin{aligned}
&\\int_{\\gamma_+} f\\,dz + \\int_{C_R} f\\,dz \\\\
&\\quad + \\int_{\\gamma_-} f\\,dz + \\int_{C_r^-} f\\,dz
= -2\\pi i e^{i\\pi s}.
\\end{aligned}
$$

**ステップ3（固定した$r, R$のもとで$\\delta \\to 0+$）.**
- **両岸$\\gamma_+, \\gamma_-$**

  上岸$\\gamma_+$（$z = te^{i\\delta}$、$t$は外向きに$r \\to R$、$\\arg z = \\delta \\to 0+$）では指数因子$e^{is\\delta}$が現れる。一方、下岸$\\gamma_-$（$z = te^{i(2\\pi-\\delta)}$、$t$は原点側へ逆向きに$R \\to r$、$\\arg z = 2\\pi - \\delta \\to 2\\pi-$）では、進路の逆転による負符号と偏角$2\\pi$分の倍率$e^{2\\pi i(s - 1)} = e^{2\\pi i s}$に加え$e^{-is\\delta}$が現れる：
  $$
  \\begin{aligned}
  \\int_{\\gamma_+} f\\,dz
  &= e^{is\\delta}\\int_r^R \\frac{t^{s-1}}{1 + t e^{i\\delta}}\\,dt, \\\\
  \\int_{\\gamma_-} f\\,dz
  &= -e^{2\\pi i s}e^{-is\\delta}\\int_r^R \\frac{t^{s-1}}{1 + t e^{-i\\delta}}\\,dt.
  \\end{aligned}
  $$
  コンパクト集合$[r, R] \\times [0, \\frac{\\pi}{4}]$上で$\\operatorname{Re}(1 + te^{\\pm i\\delta}) \\ge 1$ゆえ分母は非零であり、被積分関数$(t, \\delta) \\mapsto \\frac{t^{s-1}}{1 + te^{\\pm i\\delta}}$は連続かつ一様連続である。よって$\\delta \\to 0+$で$t \\in [r, R]$に関し$g(t)$へ一様収束し、上岸と下岸の極限はそれぞれ$+J_{r, R}$、$-e^{2\\pi i s}J_{r, R}$となって、合わせた極限に因子$1 - e^{2\\pi i s}$がそのまま現れる。
- **外円弧$C_R$と内円弧$C_r^-$**

  $z = \\rho e^{i\\theta}$（$\\rho = R, r$）では$e^{(s-1)\\ell(z)}dz = i\\rho^s e^{is\\theta}\\,d\\theta$、分母も$\\lvert 1 + Re^{i\\theta}\\rvert \\ge R - 1 > 0$・$\\lvert 1 + re^{i\\theta}\\rvert \\ge 1 - r > 0$より$[0, 2\\pi]$上連続。時計回り$C_r^-$の負符号に注意すると、$\\delta \\to 0+$の極限$I_R := \\lim_{\\delta\\to 0+}\\int_{C_R} f\\,dz$、$I_r := \\lim_{\\delta\\to 0+}\\int_{C_r^-} f\\,dz$は
  $$
  \\begin{aligned}
  I_R &= i R^s \\int_0^{2\\pi} \\frac{e^{is\\theta}}{1 + R e^{i\\theta}}\\,d\\theta, \\\\
  I_r &= -i r^s \\int_0^{2\\pi} \\frac{e^{is\\theta}}{1 + r e^{i\\theta}}\\,d\\theta
  \\end{aligned}
  $$
  となる。以上より$(1 - e^{2\\pi i s})J_{r, R} + I_R + I_r = -2\\pi i e^{i\\pi s}$。

**ステップ4（$r \\to 0+,\\ R \\to +\\infty$）.** $\\theta \\in [0, 2\\pi]$で$\\lvert e^{is\\theta}\\rvert = e^{-\\tau\\theta} \\le e^{2\\pi\\lvert\\tau\\rvert}$、$\\lvert \\rho^s\\rvert = \\rho^\\sigma$ゆえ、
$$
\\begin{aligned}
\\lvert I_R\\rvert
&\\le 2\\pi e^{2\\pi\\lvert\\tau\\rvert}\\frac{R^\\sigma}{R - 1}, \\\\
\\lvert I_r\\rvert
&\\le 2\\pi e^{2\\pi\\lvert\\tau\\rvert}\\frac{r^\\sigma}{1 - r}.
\\end{aligned}
$$
$0 < \\sigma < 1$より$R \\to +\\infty$で$I_R \\to 0$、$r \\to 0+$で$I_r \\to 0$となり、両辺を$1 - e^{2\\pi i s} = -2i e^{i\\pi s}\\sin\\pi s \\ne 0$で割って
$$
\\begin{aligned}
\\int_0^\\infty g(x)\\,dx
&= \\frac{-2\\pi i e^{i\\pi s}}{-2i e^{i\\pi s}\\sin\\pi s} \\\\
&= \\frac{\\pi}{\\sin\\pi s}
\\end{aligned}
$$
を得る。$\\blacksquare$

冒頭に挙げた$s = \\frac{1}{2}$で検算してみよう。$1 - e^{2\\pi i(1/2)} = 1 - e^{i\\pi} = 2$であり、右辺の留数寄与は$-2\\pi i e^{i\\pi/2} = 2\\pi$であるから、商は$\\frac{2\\pi}{2} = \\pi = \\frac{\\pi}{\\sin(\\pi/2)}$となり、実置換で求めた値と完全に一致する。

::: tip ここを覚えておこう（後の章への伏線）：留数定理の2つの主戦場と分岐符号の注意
留数定理が本書後半で担う役割は、大きく次の**2つの使い方**に分かれます。
1. **零点・極の計数（$f'/f$の留数）**：対数微分$\\frac{f'(z)}{f(z)}$を周回積分すると、重複度$m$の零点は留数$+m$、$m$位の極は留数$-m$として現れるため、境界一周の積分で内部の個数差を数えられます（次章<!--ch:argument-products-->[第10章](./ch10-argument-principle-and-rouche.md)<!--/ch-->の偏角の原理、および<!--ch:zeros-->[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->の零点計数関数$N(T)$）。
2. **正則因子を掛けた積と明示公式（$-\\frac{\\zeta'(s)}{\\zeta(s)}H(s)$の留数）**：第1項の規則から、符号を反転した$-\\frac{\\zeta'(s)}{\\zeta(s)}$は$\\zeta(s)$の単純極$s = 1$と重複度$m_\\rho$の零点$s = \\rho$にそれぞれ留数$1$と$-m_\\rho$の単純極を持ち、そこで正則な$H(s)$を掛ければ$-1$次の係数（留数）は$H(1)$と$-m_\\rho H(\\rho)$になります（$H$がそこで$0$なら留数も$0$）。たとえば$H(s) = \\frac{x^s}{s}$（$x > 0,\\ s \\ne 0$）では$s = 1$から主項$x$、非自明零点$\\rho \\ne 0$から波の項$-m_\\rho\\frac{x^\\rho}{\\rho}$が現れて<!--ch:perron-distributions,explicit-formula-->[第26章](./ch26-perron-formula-and-horizontal-contours.md)・[第27章](./ch27-explicit-formula-and-spectrum.md)<!--/ch-->の素数階段の明示公式につながり、滑らかな重みを使う<!--ch:weil-explicit-formula-->[第25章](./ch25-weil-smoothed-explicit-formula.md)<!--/ch-->では重みに応じて$H(s)$と各留数が変わります。

また分岐切断を含む積分では、本章の鍵穴路が$z^{s-1}$から$1 - e^{2\\pi i s}$を生む一方、<!--ch:continuation-->[第13章](./ch13-hankel-continuation-and-trivial-zeros.md)<!--/ch-->のハンケル路では被積分関数に$(-z)^{s-1}$を採り、上岸$\\infty \\to r$・下岸$r \\to \\infty$という逆向きの経路と合わせて$-2i\\sin(\\pi s)$が生じます。符号や因子を結果だけ暗記するのではなく、「切断の置き方・上岸下岸の偏角・積分路の向き」の3点から毎回その場で組み立てる習慣を付けておきましょう。
:::

<a id="fig-09-01"></a>
::: figure fig-09-01 対話型図解 9.1：鍵穴周回路と極の留数
$s \\in [0.20, 0.80]$と$\\Gamma_{r, R, \\delta}$のパラメータ（$r \\in [0.02, 0.80]$、$R \\in [1.25, 20]$、$\\delta \\in [0.01, 1]$ラジアン）を動かし、外円弧$C_R$が$-1$より左を通って閉路$\\Gamma_{r, R, \\delta}$全体が極$z = -1$を反時計回りに1周する幾何配置と、4区間の数値積分和が理論値$-2\\pi i e^{i\\pi s}$に近い値を保つ様子を観察する図解。

**読者への操作と問い**

まず$r, R$を固定して$\\delta$を$0.01$へ近づけ、両岸の積分の和が相殺せず$(1 - e^{2\\pi i s})J_{r, R}$に近づく傾向を確かめよう。次に$r$を小さく$R$を大きくしながら$s$を$0.20$と$0.80$付近で変え、両円弧の減衰を$r^\\sigma/(1-r)$・$R^\\sigma/(R-1)$と見比べてみよう（数値表示は実験的確認、証明は<!--ref:residues#thm-9-4|定理 {n}.4-->[定理 9.4](#thm-9-4)<!--/ref-->による）。
:::

これで孤立特異点周りの局所解析（ローラン展開と留数定理）が完成した。では、$1$つの関数の零点や極そのものを直接数え上げるにはどうすればよいだろうか。続く<!--ch:argument-products-->[第10章](./ch10-argument-principle-and-rouche.md)<!--/ch-->では、上の1つ目の道へ踏み込み、対数微分$f'/f$へ留数定理を適用することで「境界を1周するだけで内部の零点と極の個数差を読み取る」**偏角の原理**と**ルーシェの定理**を確立する。

---

<a id="sec-9-5"></a>
## §9.5 演習問題

---

<a id="col-09-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――コーシーの留数計算（1826年）と実積分の変貌
#### 1. 1825年の「経路変形」から1826年の「留数計算」へ

<!--ch:cauchy-integral-->[第7章](./ch07-cauchy-integral-and-analyticity.md)<!--/ch-->で触れた1825年の論文『虚数の限界の間に取られた定積分に関する論文』（[\`[Cau1825]\`](../references/bibliography.md#bib-cau1825)）は、複素線積分の経路不変性と実定積分の複素解析的評価を体系化した出発点であった。

これとは区別される翌1826年の論考「微分積分学に類似した新しい計算について」（『数学演習』所収、[\`[Cau1826]\`](../references/bibliography.md#bib-cau1826)）において、コーシーは**留数**の概念と**留数計算**を微分積分学に類比的な新たな計算法として導入・考察した。1825年論文が複素線積分の経路不変性の開拓であったのに対し、1826年論文は留数そのものを独立した計算法の核へ据えた節目にあたる。

#### 2. 史実と現代の再構成の区別

本章では、ローラン展開（<!--ref:residues#sec-9-1|§{n}.1-->[§9.1](#sec-9-1)<!--/ref-->）と孤立特異点の3分類（<!--ref:residues#sec-9-2|§{n}.2-->[§9.2](#sec-9-2)<!--/ref-->）から出発し、単連結領域と巻き数による留数定理（<!--ref:residues#sec-9-3|§{n}.3-->[§9.3](#sec-9-3)<!--/ref-->）を経て、鍵穴周回路でオイラーの反射積分$\\int_0^\\infty \\frac{x^{s-1}}{1+x}\\,dx = \\frac{\\pi}{\\sin\\pi s}$を導いた（<!--ref:residues#sec-9-4|§{n}.4-->[§9.4](#sec-9-4)<!--/ref-->）。これらのローラン展開による留数定理の体系化や、巻き数・鍵穴周回路による反射積分の計算は、コーシー以後の複素関数論で整備された**現代的な再構成**であり、コーシーの1825年・1826年論文に帰するものではない。それでも、実積分の難問を複素平面の「穴拾い」へ変貌させた着想の源流は、1825〜1826年のコーシーの開拓にある。
:::
`,ct=`# 第<!--chnum:residues-->9<!--/chnum-->章 演習問題

以下の各問題は、<!--ref:preface#sec-1-1|{label}-->[第1章](../chapters/ch01-preface.md#sec-1-1)<!--/ref-->〜<!--ref:residues#sec-9-1|{label}（§{n}.1〜§{n}.4）-->[第9章（§9.1〜§9.4）](../chapters/ch09-laurent-series-and-residues.md#sec-9-1)<!--/ref-->で導入した定義・補題・命題・定理および大学初年次の微分積分学・線形代数・集合と位相のみを用いて解くことができる。

---

<a id="exr-9-1"></a>
### 問題 9.1（計算・証明｜★★☆）
有理関数$f(z) := \\frac{1}{(z - 1)(z - 2)}$について、中心$z_0 = 0$の周りの異なる円環領域におけるローラン展開と一意性を調べよ。

1. $f(z)$を部分分数分解し、次の3つの円環領域
   $$
   \\begin{aligned}
   A_1 &:= \\{z \\in \\mathbb{C} : 0 < \\lvert z\\rvert < 1\\}, \\\\
   A_2 &:= \\{z \\in \\mathbb{C} : 1 < \\lvert z\\rvert < 2\\}, \\\\
   A_3 &:= \\{z \\in \\mathbb{C} : 2 < \\lvert z\\rvert < \\infty\\}
   \\end{aligned}
   $$
   上でそれぞれ中心$0$のローラン展開を求め、<!--ref:residues#thm-9-1|定理 {n}.1-->[定理 9.1](../chapters/ch09-laurent-series-and-residues.md#thm-9-1)<!--/ref-->の一意性からそれらが唯一の展開であることを確認せよ。
2. 同じ中心でも3通りの係数列が現れることが同定理の一意性と矛盾しない理由を説明し、係数積分$c_n(r) := \\frac{1}{2\\pi i}\\int_{C(0, r)} \\frac{f(w)}{w^{n+1}}\\,dw$（とくに$c_{-1}(r)$の跳び$0 \\to -1 \\to 0$）が極$z = 1, 2$を跨ぐ際にどう変化するかを、ホモトピー不変性と留数定理の観点から説明せよ。

::: details ヒント
1. 部分分数分解ののち、各$A_j$で公比の絶対値が$1$未満になる向きへ等比級数展開を適用する。
2. 一意性は固定した正則円環ごとの主張である。$g_n(w) := f(w)/w^{n+1}$に留数定理を適用し、$n \\ge 0$では原点の極の寄与が$r$に依らず差で消えることに着目する。
:::

::: details 解答
1. $z \\in \\mathbb{C} \\setminus \\{1, 2\\}$で$f(z) = \\frac{1}{z - 2} - \\frac{1}{z - 1}$と分解できる。$\\lvert q\\rvert < 1$の絶対収束級数$\\frac{1}{1 - q} = \\sum_{k=0}^\\infty q^k$を$\\frac{1}{1 - z}$、$-\\frac{1}{z(1 - 1/z)}$、$-\\frac{1}{2(1 - z/2)}$、$\\frac{1}{z(1 - 2/z)}$へ適用すると、各領域で絶対収束する次式を得る：
   $$
   \\begin{aligned}
   -\\frac{1}{z - 1} &= \\sum_{n=0}^\\infty z^n && (\\lvert z\\rvert < 1), \\\\
   -\\frac{1}{z - 1} &= -\\sum_{m=1}^\\infty z^{-m} && (\\lvert z\\rvert > 1), \\\\
   \\frac{1}{z - 2} &= -\\sum_{n=0}^\\infty 2^{-n-1} z^n && (\\lvert z\\rvert < 2), \\\\
   \\frac{1}{z - 2} &= \\sum_{m=1}^\\infty 2^{m-1} z^{-m} && (\\lvert z\\rvert > 2).
   \\end{aligned}
   $$
   これらを組み合わせて項別和をとると、各$A_j$上で絶対収束する展開を得る：

   - **円環領域$A_1 = \\{0 < \\lvert z\\rvert < 1\\}$**

     $f(z) = \\sum_{n=0}^\\infty \\bigl(1 - 2^{-n-1}\\bigr) z^n$（$D(0, 1)$全域で収束）。係数は$n \\ge 0$で$c_n^{(1)} = 1 - 2^{-n-1}$、$n \\le -1$で$c_n^{(1)} = 0$。

   - **円環領域$A_2 = \\{1 < \\lvert z\\rvert < 2\\}$**

     $f(z) = -\\sum_{m=1}^\\infty z^{-m} - \\sum_{n=0}^\\infty 2^{-n-1} z^n$。係数は$n \\le -1$で$c_n^{(2)} = -1$、$n \\ge 0$で$c_n^{(2)} = -2^{-n-1}$。

   - **円環領域$A_3 = \\{2 < \\lvert z\\rvert < \\infty\\}$**

     $f(z) = \\sum_{m=1}^\\infty \\bigl(2^{m-1} - 1\\bigr) z^{-m}$。係数は$n \\le -1$で$c_n^{(3)} = 2^{-n-1} - 1$（とくに$c_{-1}^{(3)} = 0$）、$n \\ge 0$で$c_n^{(3)} = 0$。

   各$A_j$上で$f$は正則であり、上の両側級数は各点絶対収束して$f(z)$に一致するから、ローラン展開の一意性より各$A_j$上で唯一の展開である。

2. ローラン展開の一意性は「$f$が正則な1つの固定円環$A(0; R_1, R_2)$上」の主張である。同一円環内の$r, r'$では直線ホモトピー$H(t, u) := \\bigl((1 - u)r + u r'\\bigr)e^{2\\pi i t}$により$C(0, r)$と$C(0, r')$が$A(0; R_1, R_2)$内で自由ホモトープとなり、<!--ref:cauchy-integral#thm-7-3|第{n}章 定理 {n}.3-->[第7章 定理 7.3](../chapters/ch07-cauchy-integral-and-analyticity.md#thm-7-3)<!--/ref--> (1)から$c_n(r)$は一定である。一方$z = 1, 2$に極があるため、極の半径$\\lvert z\\rvert = 1, 2$を跨ぐ共通の正則円環は存在せず、係数列が異なっても一意性と矛盾しない。さらに、異なる$A_j$に属する円周どうしでは次段で求める極$a \\in \\{1, 2\\}$の周りの巻き数（$\\mathbb{C} \\setminus \\{1, 2\\}$上で正則な$\\frac{1}{2\\pi i(w - a)}$の積分）のいずれかが異なるため、同定理(1)より$\\mathbb{C} \\setminus \\{1, 2\\}$内に自由ホモトピーも存在しない。

   実際、$r \\in (0, \\infty) \\setminus \\{1, 2\\}$と$a \\in \\{0, 1, 2\\}$に対する巻き数$W_a(r) := \\operatorname{Ind}(C(0, r), a)$は、$\\lvert a\\rvert < r$なら定数$1$への<!--ref:cauchy-integral#thm-7-4|第{n}章 定理 {n}.4-->[第7章 定理 7.4](../chapters/ch07-cauchy-integral-and-analyticity.md#thm-7-4)<!--/ref-->より$1$、$\\lvert a\\rvert > r$なら星形領域$D(0, \\lvert a\\rvert)$上の<!--ref:cauchy-integral#thm-7-2|第{n}章 定理 {n}.2-->[第7章 定理 7.2](../chapters/ch07-cauchy-integral-and-analyticity.md#thm-7-2)<!--/ref--> (2)より$0$である（とくにすべての$r > 0$で$W_0(r) = 1$）。また$g_n(w) := \\frac{f(w)}{w^{n+1}}$は$w = 1, 2$に単純極を持ち、さらに$f(0) = \\frac{1}{2} \\ne 0$ゆえ**$n \\ge 0$では原点$w = 0$にも$(n + 1)$位の極を持つ**（$n \\le -1$では$w = 0$で正則ゆえ$\\operatorname{Res}_{w=0} g_n(w) = 0$）。$w = 1, 2$の留数は<!--ref:residues#prop-9-1|命題 {n}.1-->[命題 9.1](../chapters/ch09-laurent-series-and-residues.md#prop-9-1)<!--/ref--> (2)より$\\operatorname{Res}_{w=1} g_n(w) = -1$、$\\operatorname{Res}_{w=2} g_n(w) = 2^{-n-1}$である。単連結領域$\\mathbb{C}$で<!--ref:residues#thm-9-3|定理 {n}.3-->[定理 9.3](../chapters/ch09-laurent-series-and-residues.md#thm-9-3)<!--/ref-->を適用すると、$W_0(r) = 1$より
   $$
   \\begin{aligned}
   c_n(r)
   &= \\operatorname{Res}_{w=0} g_n(w) \\\\
   &\\quad - W_1(r) + 2^{-n-1} W_2(r)
   \\end{aligned}
   $$
   となる。原点の極の寄与$W_0(r)\\operatorname{Res}_{w=0} g_n(w) = \\operatorname{Res}_{w=0} g_n(w)$は$r > 0$で不変（$r \\in (0, 1)$での値$c_n^{(1)}$）であるため、異なる円環間の差をとると消える。ゆえにすべての$n \\in \\mathbb{Z}$で$c_n^{(2)} - c_n^{(1)} = -1$、$c_n^{(3)} - c_n^{(2)} = 2^{-n-1}$となり(1)と一致する。とくに$n = -1$では$g_{-1} = f$が原点で正則ゆえ、$c_{-1}(r) = -W_1(r) + W_2(r)$は$0 \\to -1 \\to (-1) + 1 = 0$と跳ぶ。$\\blacksquare$
:::

---

<a id="exr-9-2"></a>
### 問題 9.2（分類・計算｜★★☆）
次の4つの関数について、指定された点$z_0$が孤立特異点であることを確かめ、<!--ref:residues#thm-9-2|定理 {n}.2-->[定理 9.2](../chapters/ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->により除去可能特異点・極（位数も明記せよ）・真性特異点のいずれかを判定し、留数$\\operatorname{Res}_{z = z_0} f_j(z)$を求めよ。

1. $f_1(z) := \\dfrac{1 - \\cos z}{z^2}$、$z_0 = 0$（除去可能特異点ならば補完値も求めよ）。
2. $f_2(z) := \\dfrac{z^2 + 1}{\\sin(\\pi z)}$、$z_0 = 1$。
3. $f_3(z) := \\dfrac{1}{z^2 \\sin z}$、$z_0 = 0$。
4. $f_4(z) := z^2 \\exp\\left(\\dfrac{1}{z}\\right)$、$z_0 = 0$（さらに$x > 0$として$z = x \\to 0+$と$z = -x \\to 0-$の2つの極限を比較せよ）。

::: details ヒント
1. $\\cos z$のべき級数展開から$f_1$のローラン展開を求め、主要部の有無と$z \\to 0$の極限を確かめる。
2. $\\sin(\\pi z)$の零点集合を調べて孤立性を確認し、単純極の商の留数公式を用いる。
3. $\\sin z = z g(z)$（$g(0) = 1$）と因数分解して極の位数を定め、高位の極の留数公式を適用する。
4. $\\exp(1/z)$の級数展開から$f_4$のローラン展開を得て、一意性により主要部と$z^{-1}$の係数を読み取る。
:::

::: details 解答
1. $1 - \\cos z$と$z^2$は整関数で$z \\ne 0$のとき分母は$0$でないから、$f_1$は$\\mathbb{C} \\setminus \\{0\\}$上で正則であり$z_0 = 0$は孤立特異点である。<!--ref:complex-powers#def-6-3|第{n}章 定義 {n}.3-->[第6章 定義 6.3](../chapters/ch06-holomorphic-and-complex-powers.md#def-6-3)<!--/ref-->より、$z \\ne 0$で
   $$
   \\begin{aligned}
   f_1(z)
   &= \\frac{1}{z^2}\\sum_{k=1}^\\infty \\frac{(-1)^{k-1}}{(2k)!} z^{2k} \\\\
   &= \\sum_{k=1}^\\infty \\frac{(-1)^{k-1}}{(2k)!} z^{2k - 2}
   = \\frac{1}{2} - \\frac{z^2}{24} + \\cdots
   \\end{aligned}
   $$
   が絶対収束する（各項の絶対値は$\\frac{\\lvert z\\rvert^{2k-2}}{(2k-2)!}$以下ゆえ収束半径は$+\\infty$）。ローラン展開の一意性からこれが$0 < \\lvert z\\rvert < \\infty$上の展開であり、主要部が$0$ゆえ分類定理(1)より$z_0 = 0$は**除去可能特異点**、留数は$\\operatorname{Res}_{z=0} f_1(z) = 0$、補完値は$\\lim_{z \\to 0} f_1(z) = \\frac{1}{2}$である。

2. <!--ref:complex-powers#prop-6-2|第{n}章 命題 {n}.2-->[第6章 命題 6.2](../chapters/ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref--> (1)–(3)より$\\sin(\\pi z) = 0 \\iff e^{2\\pi i z} = 1 \\iff z \\in \\mathbb{Z}$である。ゆえに$g(z) := z^2 + 1,\\ h(z) := \\sin(\\pi z)$とおくと$f_2 = g/h$は$0 < \\lvert z - 1\\rvert < 1$上で正則であり$z_0 = 1$は孤立特異点である。$g(1) = 2 \\ne 0$、$h(1) = 0$、$h'(1) = \\pi\\cos\\pi = -\\pi \\ne 0$ゆえ、分類定理および<!--ref:residues#prop-9-1|命題 {n}.1-->[命題 9.1](../chapters/ch09-laurent-series-and-residues.md#prop-9-1)<!--/ref--> (3)（単純極の商の公式）より、$z_0 = 1$は**$1$位の極（単純極）**であり、
   $$
   \\operatorname{Res}_{z = 1} f_2(z) = \\frac{g(1)}{h'(1)} = -\\frac{2}{\\pi}
   $$
   を得る。

3. (2)と同様に$\\sin z = 0 \\iff z \\in \\pi\\mathbb{Z}$ゆえ、$f_3$は$0 < \\lvert z\\rvert < \\pi$上で正則であり$z_0 = 0$は孤立特異点である。$\\sin z$の級数展開から
   $$
   g(z) := \\sum_{k=0}^\\infty \\frac{(-1)^k}{(2k + 1)!} z^{2k}
   = 1 - \\frac{z^2}{6} + \\cdots
   $$
   とおくと、収束半径は$+\\infty$で<!--ref:complex-powers#thm-6-3|第{n}章 定理 {n}.3-->[第6章 定理 6.3](../chapters/ch06-holomorphic-and-complex-powers.md#thm-6-3)<!--/ref-->より$g$は整関数、$\\sin z = z g(z)$かつ$D(0, \\pi)$上で$g(z) \\ne 0$である。したがって$h(z) := 1/g(z)$は$D(0, \\pi)$上で正則かつ$h(0) = 1 \\ne 0$であり、$0 < \\lvert z\\rvert < \\pi$で$f_3(z) = \\frac{h(z)}{z^3}$と書けるため、分類定理(2)より$z_0 = 0$は**$3$位の極**である。

   項別微分より$g(0) = 1,\\ g'(0) = 0,\\ g''(0) = -\\frac{1}{3}$であり、$h = 1/g$を2回微分すると
   $$
   \\begin{aligned}
   h'(z) &= -\\frac{g'(z)}{g(z)^2}, \\\\
   h''(z) &= \\frac{2\\bigl(g'(z)\\bigr)^2 - g''(z)g(z)}{g(z)^3}
   \\end{aligned}
   $$
   より$h''(0) = \\frac{1}{3}$となる。よって同命題(2)（$m = 3$の高位極公式）から
   $$
   \\operatorname{Res}_{z = 0} f_3(z) = \\frac{h''(0)}{2!} = \\frac{1}{6}
   $$
   を得る。

4. $f_4$は$\\mathbb{C} \\setminus \\{0\\}$で正則ゆえ$z_0 = 0$は孤立特異点である。$\\exp(w) = \\sum_{n=0}^\\infty \\frac{w^n}{n!}$は$\\mathbb{C}$全域で絶対収束するので、$z \\ne 0$で$w = 1/z$を代入し$z^2$を掛けると（$n \\ge 3$で$m := n - 2$）、
   $$
   f_4(z)
   = z^2 + z + \\frac{1}{2}
   + \\sum_{m=1}^\\infty \\frac{1}{(m + 2)!}\\, z^{-m}
   $$
   が$0 < \\lvert z\\rvert < \\infty$で絶対収束する。ローラン展開の一意性よりすべての$m \\ge 1$で$c_{-m} = \\frac{1}{(m + 2)!} \\ne 0$と主要部が無限項を持つから、分類定理(3)より$z_0 = 0$は**真性特異点**、留数は$c_{-1} = \\frac{1}{3!} = \\frac{1}{6}$である。さらに$x > 0$では正項級数より$e^{1/x} > \\frac{1}{6x^3}$かつ$e^{1/x} > 1$ゆえ、
   $$
   \\begin{aligned}
   f_4(x) &= x^2 e^{1/x} > \\frac{1}{6x} \\xrightarrow{x \\to 0+} +\\infty, \\\\
   0 < f_4(-x) &= \\frac{x^2}{e^{1/x}} < x^2 \\xrightarrow{x \\to 0+} 0
   \\end{aligned}
   $$
   となり、近づき方で$+\\infty$と$0$に分かれるため、$0$が除去可能特異点でも極でもないことが直接確かめられる。$\\blacksquare$
:::

---

<a id="exr-9-3"></a>
### 問題 9.3（計算・証明｜★★☆）
上半平面の半円周回路と留数定理（<!--ref:residues#thm-9-3|定理 {n}.3-->[定理 9.3](../chapters/ch09-laurent-series-and-residues.md#thm-9-3)<!--/ref-->）を用いて、全実軸上の実積分
$$
\\int_{-\\infty}^\\infty \\frac{dx}{1 + x^4} = \\frac{\\pi}{\\sqrt{2}}
$$
を次の手順で証明せよ。

1. 広義積分$\\int_{-\\infty}^\\infty \\frac{dx}{1 + x^4}$の収束を確かめよ。また有理関数$f(z) := \\frac{1}{1 + z^4}$の全孤立特異点と極の位数を求め、4つの極を偏角$0$から反時計回りの順に$z_0, z_1, z_2, z_3$とおいて、上半平面$\\operatorname{Im}(z) > 0$の極における留数を計算せよ。
2. $R > 1$に対し、線分$L_R\\colon x \\mapsto x\\ (x \\in [-R, R])$と上半円弧$C_R^+\\colon \\theta \\mapsto R e^{i\\theta}\\ (\\theta \\in [0, \\pi])$の連結$\\gamma_R := L_R + C_R^+$を考える。各極に対する巻き数$\\operatorname{Ind}(\\gamma_R, z_k)$を根拠付きで決定し、留数定理から$\\int_{\\gamma_R} f(z)\\,dz = \\frac{\\pi}{\\sqrt{2}}$を導け。
3. 上半円弧$C_R^+$上の積分が$R \\to \\infty$で$0$へ収束することをML評価（<!--ref:cauchy-integral#lem-7-1|第{n}章 補題 {n}.1-->[第7章 補題 7.1](../chapters/ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref--> (4)）で示し、$\\int_{-\\infty}^\\infty \\frac{dx}{1 + x^4} = \\frac{\\pi}{\\sqrt{2}}$を結論せよ。

::: details ヒント
1. 偶性と$x \\ge 1$での比較から収束を示し、$z^4 = -1$の4解を極形式で求めて単純極の留数を計算する。
2. 下半平面の極には星形領域上の積分定理、上半平面の極には上向き半直線に対する半直線横断法を適用する。
3. $C_R^+$上で逆三角不等式により$\\lvert 1 + z^4\\rvert$を下から抑え、弧長$\\pi R$と合わせてML評価する。
:::

::: details 解答
1. $\\frac{1}{1 + x^4}$は$\\mathbb{R}$上で連続かつ正の偶関数で、$x \\ge 1$で$(1 + x^4)^{-1} \\le x^{-4}$を満たす。任意の$R > 1$に対し
   $$
   \\begin{aligned}
   \\int_0^R \\frac{dx}{1 + x^4}
   &\\le 1 + \\int_1^R \\frac{dx}{x^4} \\\\
   &= \\frac{4}{3} - \\frac{1}{3R^3} < \\frac{4}{3}
   \\end{aligned}
   $$
   ゆえ単調有界性から$\\int_0^\\infty \\frac{dx}{1 + x^4}$が収束し、偶性より$\\int_{-\\infty}^\\infty \\frac{dx}{1 + x^4} = \\lim_{R \\to \\infty}\\int_{-R}^R \\frac{dx}{1 + x^4}$も収束する。

   次に$h(z) := 1 + z^4 = 0$を極形式$z = \\rho e^{i\\theta}\\ (\\rho > 0,\\ \\theta \\in \\mathbb{R})$で解くと、$\\rho^4 e^{4i\\theta} = e^{i\\pi}$と指数関数の周期性から$\\rho = 1$、$4\\theta = \\pi + 2\\pi k\\ (k \\in \\mathbb{Z})$を得る。よって全孤立特異点は次の4点に限られる：
   $$
   z_k := e^{i(2k + 1)\\pi/4} \\qquad (k = 0, 1, 2, 3),
   $$
   すなわち$z_0 = \\frac{1 + i}{\\sqrt{2}}$、$z_1 = \\frac{-1 + i}{\\sqrt{2}}$、$z_2 = \\frac{-1 - i}{\\sqrt{2}}$、$z_3 = \\frac{1 - i}{\\sqrt{2}}$である。各点で$h'(z_k) = 4z_k^3 \\ne 0$ゆえ、単純極の商の公式より4点はいずれも**$1$位の極（単純極）**である。上半平面$\\operatorname{Im}(z) > 0$の極は$z_0, z_1$であり、$z_k^4 = -1$から$\\operatorname{Res}_{z=z_k} f(z) = \\frac{1}{4z_k^3} = -\\frac{z_k}{4}$となるため、$\\operatorname{Res}_{z=z_0} f(z) = -\\frac{1 + i}{4\\sqrt{2}}$、$\\operatorname{Res}_{z=z_1} f(z) = \\frac{1 - i}{4\\sqrt{2}}$を得る。

2. $R > 1$を固定する。$L_R$上では$\\operatorname{Im}(z) = 0$、$C_R^+$上では$\\lvert z\\rvert = R > 1 = \\lvert z_k\\rvert$ゆえ、$\\gamma_R$はいずれの極も通らない。

   - **下半平面の極$z_2, z_3$**

     $\\gamma_R$は凸（したがって星形）な開半平面$H := \\{\\operatorname{Im}(z) > -\\frac{1}{2}\\}$に含まれ、$\\operatorname{Im}(z_2) = \\operatorname{Im}(z_3) = -\\frac{1}{\\sqrt{2}} < -\\frac{1}{2}$より$z \\mapsto \\frac{1}{z - z_k}\\ (k = 2, 3)$は$H$上で正則である。星形領域上のコーシーの積分定理より$\\operatorname{Ind}(\\gamma_R, z_2) = \\operatorname{Ind}(\\gamma_R, z_3) = 0$。

   - **上半平面の極$z_0, z_1$**

     $a = x_a + i y_a \\in \\{z_0, z_1\\}$（$x_a = \\pm\\frac{1}{\\sqrt{2}},\\ y_a = \\frac{1}{\\sqrt{2}}$）に対し、上向き開半直線$R_{a, \\pi/2} := \\{a + i\\rho : \\rho > 0\\}$（角$\\alpha = \\frac{\\pi}{2}$）をとって<!--ref:residues#prop-9-2|命題 {n}.2-->[命題 9.2](../chapters/ch09-laurent-series-and-residues.md#prop-9-2)<!--/ref-->の3条件を確かめる。始点・終点$-R$および$L_R$全体は$\\operatorname{Im}(z) = 0 < y_a$ゆえ$R_{a, \\pi/2}$と交わらない。$C_R^+(\\theta) = R e^{i\\theta}\\ (\\theta \\in [0, \\pi])$では$\\lvert x_a\\rvert < 1 < R$より$R\\cos\\theta = x_a$の解は$\\theta_* := \\arccos(x_a / R) \\in (0, \\pi)$のみで、$x_a^2 + y_a^2 = 1 < R^2$より$R\\sin\\theta_* = \\sqrt{R^2 - x_a^2} > y_a$を満たす。ゆえに交差パラメータは$S = \\{\\theta_*\\}$の1点のみで、$\\theta_*$は弧のパラメータ区間$[0, \\pi]$の内点であって開近傍で$\\gamma_R$は$C^1$級であり、交点$C_R^+(\\theta_*)$は折れ角$\\pm R$に当たらない。さらに$e^{-i\\pi/2} = -i$と$(C_R^+)'(\\theta_*) = i R e^{i\\theta_*}$より、横断符号を決める虚部導関数は
     $$
     \\begin{aligned}
     v'(\\theta_*)
     &= \\operatorname{Im}\\bigl(e^{-i\\pi/2}(C_R^+)'(\\theta_*)\\bigr) \\\\
     &= \\operatorname{Im}\\bigl(R e^{i\\theta_*}\\bigr) = R\\sin\\theta_* > 0
     \\end{aligned}
     $$
     となる。よって$\\varepsilon(\\theta_*) = +1$であり、同命題より$\\operatorname{Ind}(\\gamma_R, z_0) = \\operatorname{Ind}(\\gamma_R, z_1) = 1$である。

   単連結領域$\\mathbb{C}$で留数定理を適用すれば、
   $$
   \\begin{aligned}
   \\int_{\\gamma_R} \\frac{dz}{1 + z^4}
   &= 2\\pi i\\left(-\\frac{1 + i}{4\\sqrt{2}} + \\frac{1 - i}{4\\sqrt{2}}\\right) \\\\
   &= 2\\pi i\\left(-\\frac{i}{2\\sqrt{2}}\\right) = \\frac{\\pi}{\\sqrt{2}}.
   \\end{aligned}
   $$

3. $C_R^+$（$\\lvert z\\rvert = R > 1$）上では逆三角不等式より$\\lvert 1 + z^4\\rvert \\ge R^4 - 1 > 0$、弧長は$L(C_R^+) = \\pi R$である。ML評価より
   $$
   \\left\\lvert \\int_{C_R^+} \\frac{dz}{1 + z^4}\\right\\rvert
   \\le \\frac{\\pi R}{R^4 - 1} \\xrightarrow{R \\to \\infty} 0.
   $$
   (2)より$\\int_{-R}^R \\frac{dx}{1 + x^4} = \\frac{\\pi}{\\sqrt{2}} - \\int_{C_R^+} \\frac{dz}{1 + z^4}$であるから、(1)と合わせて$R \\to \\infty$とすれば$\\int_{-\\infty}^\\infty \\frac{dx}{1 + x^4} = \\frac{\\pi}{\\sqrt{2}}$を得る。$\\blacksquare$
:::

---

<a id="exr-9-4"></a>
### 問題 9.4（証明・計算｜★★★）
<!--ref:residues#sec-9-4|§{n}.4-->[§9.4](../chapters/ch09-laurent-series-and-residues.md#sec-9-4)<!--/ref-->の鍵穴周回路を二重極を持つ関数へ応用し、$0 < \\operatorname{Re}(s) < 2$を満たす複素数$s$に対し
$$
I(s) := \\int_0^\\infty \\frac{x^{s - 1}}{(1 + x)^2}\\,dx
$$
（$x > 0$で$x^{s-1} = \\exp\\bigl((s - 1)\\log x\\bigr)$）の値を次の手順で求めよ。

1. $0 < \\operatorname{Re}(s) < 2$なるすべての複素数$s$で$I(s)$が絶対収束することを証明し、$I(1)$を直接計算せよ。
2. スリット領域$\\Omega := \\mathbb{C} \\setminus [0, +\\infty)$上で偏角が$(0, 2\\pi)$をとる対数の枝$\\ell(z) := \\operatorname{Log}(-z) + i\\pi$をとり、$\\Omega$から$-1$を除いた領域$\\Omega \\setminus \\{-1\\}$上で$f_s(z) := \\frac{\\exp\\bigl((s - 1)\\ell(z)\\bigr)}{(1 + z)^2}$と定める。$z = -1$が$f_s$の$2$位の極であることを示し、$\\operatorname{Res}_{z = -1} f_s(z) = (s - 1)e^{i\\pi s}$を計算せよ。
3. $0 < r < 1 < R,\\ 0 < \\delta < \\frac{\\pi}{2}$に対し、鍵穴周回路$\\Gamma_{r, R, \\delta} = \\gamma_+ + C_R + \\gamma_- + C_r^-$上で<!--ref:residues#thm-9-3|定理 {n}.3-->[定理 9.3](../chapters/ch09-laurent-series-and-residues.md#thm-9-3)<!--/ref-->を適用せよ。固定した$r, R$で$\\delta \\to 0+$としたのち$r \\to 0+,\\ R \\to \\infty$とすることで、すべての$0 < \\operatorname{Re}(s) < 2$に対し
   $$
   \\bigl(1 - e^{2\\pi i s}\\bigr) I(s) = 2\\pi i (s - 1) e^{i\\pi s}
   $$
   を証明せよ。
4. 帯状領域$0 < \\operatorname{Re}(s) < 2$での$1 - e^{2\\pi i s} = 0$の解が$s = 1$のみであることを示し、
   $$
   I(s) = \\begin{cases} \\dfrac{\\pi(1 - s)}{\\sin(\\pi s)} & (s \\ne 1), \\\\[1.8ex] 1 & (s = 1) \\end{cases}
   $$
   を導け。さらに複素極限$\\lim_{s \\to 1}\\frac{\\pi(1 - s)}{\\sin(\\pi s)}$を計算して$I(1) = 1$と一致することを確かめよ。

::: details ヒント
1. $\\sigma := \\operatorname{Re}(s) \\in (0, 2)$とおき、$(0, 1]$と$[1, \\infty)$に分けてべき関数で絶対値を抑える。
2. $g_s(z) := \\exp\\bigl((s - 1)\\ell(z)\\bigr)$の正則性と$g_s(-1) \\ne 0$を確認し、$m = 2$の留数公式と$\\ell'(z) = 1/z$を使う。
3. $C_R, C_r^-$を$\\delta$に依らない上界でML評価し、上岸$\\gamma_+$と下岸$\\gamma_-$は$[r, R] \\times [0, \\frac{\\pi}{4}]$上の一様連続性で$\\delta \\to 0+$を積分内へ入れた後、$r \\to 0+,\\ R \\to \\infty$をとる。
4. $w := s - 1$とおいて$\\sin(\\pi s) = -\\sin(\\pi w)$を用い、$\\sin'(0) = 1$へ帰着させる。
:::

::: details 解答
1. $s = \\sigma + i\\tau$（$0 < \\sigma < 2,\\ \\tau \\in \\mathbb{R}$）とおく。<!--ref:complex-powers#prop-6-3|第{n}章 命題 {n}.3-->[第6章 命題 6.3](../chapters/ch06-holomorphic-and-complex-powers.md#prop-6-3)<!--/ref--> (3)より$\\left\\lvert \\frac{x^{s-1}}{(1 + x)^2}\\right\\rvert = \\frac{x^{\\sigma - 1}}{(1 + x)^2}$である。$0 < x \\le 1$では$(1 + x)^2 > 1$より$x^{\\sigma - 1}$以下であり、$\\sigma > 0$ゆえ$\\int_0^1 x^{\\sigma - 1}\\,dx = \\frac{1}{\\sigma} < \\infty$。$x \\ge 1$では$(1 + x)^2 > x^2$より$x^{\\sigma - 3}$以下であり、$2 - \\sigma > 0$ゆえ$\\int_1^\\infty x^{\\sigma - 3}\\,dx = \\frac{1}{2 - \\sigma} < \\infty$。よって$I(s)$は$0 < \\operatorname{Re}(s) < 2$全域で絶対収束し、$I_{r, R}(s) := \\int_r^R \\frac{x^{s-1}}{(1 + x)^2}\\,dx$は$r \\to 0+,\\ R \\to \\infty$で$I(s)$へ収束する。また$s = 1$では$x^0 = 1$ゆえ直接計算できて、$I(1) = \\lim_{R \\to \\infty}\\left[-\\frac{1}{1 + x}\\right]_0^R = 1$である。

2. 本編で示したとおり、$\\Omega = \\mathbb{C} \\setminus [0, +\\infty)$は$-1$中心の星形（ゆえに単連結）領域であり、<!--ref:complex-powers#thm-6-4|第{n}章 定理 {n}.4-->[第6章 定理 6.4](../chapters/ch06-holomorphic-and-complex-powers.md#thm-6-4)<!--/ref--> (2), (3)より$\\ell(z) = \\operatorname{Log}(-z) + i\\pi$は$\\Omega$上で正則な対数の枝（$z = \\rho e^{i\\theta},\\ \\theta \\in (0, 2\\pi)$で$\\ell(z) = \\log\\rho + i\\theta$）かつ$\\ell'(z) = \\frac{1}{z}$を満たす。ゆえに$g_s(z) := \\exp\\bigl((s - 1)\\ell(z)\\bigr)$は$\\Omega$上で正則、$g_s(-1) = e^{i\\pi(s - 1)} = -e^{i\\pi s} \\ne 0$であり、$f_s(z) = \\frac{g_s(z)}{(z + 1)^2}$は$\\Omega \\setminus \\{-1\\}$で正則となる。よって極の因数分解の特徴づけより$z = -1$は**$2$位の極**であり、高位の極の留数公式（$m = 2$）と連鎖律から
   $$
   \\begin{aligned}
   \\operatorname{Res}_{z = -1} f_s(z)
   &= g_s'(-1)
   = \\left.\\frac{s - 1}{z}\\, g_s(z)\\right|_{z = -1} \\\\
   &= \\frac{s - 1}{-1}\\bigl(-e^{i\\pi s}\\bigr) = (s - 1)e^{i\\pi s}.
   \\end{aligned}
   $$

3. $0 < r < 1 < R,\\ 0 < \\delta < \\frac{\\pi}{2}$をとる。本編の鍵穴周回路$\\Gamma_{r, R, \\delta} = \\gamma_+ + C_R + \\gamma_- + C_r^-$は$\\Omega \\setminus \\{-1\\}$に収まり、本編の半直線横断法により$\\operatorname{Ind}(\\Gamma_{r, R, \\delta}, -1) = 1$である。$J_\\delta := \\int_{\\gamma_+} f_s(z)\\,dz + \\int_{\\gamma_-} f_s(z)\\,dz$とおくと、単連結領域$\\Omega$上の留数定理と(2)から$J_\\delta - 2\\pi i(s - 1)e^{i\\pi s} = -\\int_{C_R} f_s(z)\\,dz - \\int_{C_r^-} f_s(z)\\,dz$となる。

   まず$C_R, C_r^-$を$\\delta$に依らずML評価する。$z = \\rho e^{i\\theta}\\ (\\theta \\in (0, 2\\pi))$で$\\lvert g_s(z)\\rvert = \\rho^{\\sigma - 1} e^{-\\tau\\theta} \\le \\rho^{\\sigma - 1} e^{2\\pi\\lvert\\tau\\rvert}$が成り立つ。$C_R$上では$\\lvert 1 + z\\rvert \\ge R - 1 > 0$かつ$L(C_R) \\le 2\\pi R$、$C_r^-$上では$\\lvert 1 + z\\rvert \\ge 1 - r > 0$かつ$L(C_r^-) \\le 2\\pi r$ゆえ、$C_\\tau := 2\\pi e^{2\\pi\\lvert\\tau\\rvert}$とおけば、すべての$\\delta \\in (0, \\frac{\\pi}{2})$で
   $$
   \\begin{aligned}
   &\\bigl\\lvert J_\\delta - 2\\pi i(s - 1)e^{i\\pi s}\\bigr\\rvert \\\\
   &\\quad \\le C_\\tau\\left(\\frac{R^\\sigma}{(R - 1)^2} + \\frac{r^\\sigma}{(1 - r)^2}\\right).
   \\end{aligned}
   $$

   次に$r, R$を固定して$\\delta \\to 0+$をとる。上岸$\\gamma_+$（$z = t e^{i\\delta},\\ r \\to R$）と下岸$\\gamma_-$（$z = t e^{i(2\\pi - \\delta)},\\ R \\to r$、逆向きゆえ負符号）では、$\\ell(t e^{i\\delta}) = \\log t + i\\delta$、$\\ell(t e^{i(2\\pi - \\delta)}) = \\log t + i(2\\pi - \\delta)$および$e^{i(2\\pi - \\delta)} = e^{-i\\delta}$より、
   $$
   \\begin{aligned}
   \\int_{\\gamma_+} f_s(z)\\,dz
   &= e^{is\\delta}\\int_r^R \\frac{t^{s - 1}}{(1 + t e^{i\\delta})^2}\\,dt, \\\\
   \\int_{\\gamma_-} f_s(z)\\,dz
   &= -e^{2\\pi i s} e^{-is\\delta}\\int_r^R \\frac{t^{s - 1}}{(1 + t e^{-i\\delta})^2}\\,dt.
   \\end{aligned}
   $$
   $(t, \\delta) \\in [r, R] \\times [0, \\frac{\\pi}{4}]$（$\\delta = 0$を連続に補った有界閉長方形）上で$\\operatorname{Re}(1 + t e^{\\pm i\\delta}) = 1 + t\\cos\\delta \\ge 1$ゆえ分母は$0$にならず、被積分関数はコンパクト集合上で一様連続である。よって$\\delta \\to 0+$で$[r, R]$上$\\frac{t^{s - 1}}{(1 + t)^2}$へ一様収束し、極限を積分内へ入れて$\\lim_{\\delta \\to 0+} J_\\delta = (1 - e^{2\\pi i s})I_{r, R}(s)$を得る。上の不等式で$\\delta \\to 0+$としたのち$r \\to 0+,\\ R \\to \\infty$をとれば、$0 < \\sigma < 2$より$\\frac{r^\\sigma}{(1 - r)^2} \\to 0$、$\\frac{R^\\sigma}{(R - 1)^2} = \\frac{1}{R^{2 - \\sigma}(1 - R^{-1})^2} \\to 0$、および(1)の$I_{r, R}(s) \\to I(s)$から$(1 - e^{2\\pi i s})I(s) = 2\\pi i(s - 1)e^{i\\pi s}$が従う。

4. 指数関数の周期性より$1 - e^{2\\pi i s} = 0 \\iff e^{2\\pi i s} = 1 \\iff s \\in \\mathbb{Z}$であり、$0 < \\operatorname{Re}(s) < 2$に属する整数は$s = 1$のみである。$s \\ne 1$では$1 - e^{2\\pi i s} = -2i e^{i\\pi s}\\sin(\\pi s) \\ne 0$ゆえ、(3)の両辺を割って
   $$
   I(s)
   = \\frac{2\\pi i(s - 1)e^{i\\pi s}}{-2i e^{i\\pi s}\\sin(\\pi s)}
   = \\frac{\\pi(1 - s)}{\\sin(\\pi s)}
   $$
   を得る。$s = 1$では(3)が$0 = 0$となるが、(1)より直接$I(1) = 1$が確定している。

   最後に$w := s - 1 \\ne 0$とおくと、$e^{\\pm i\\pi} = -1$より$\\sin(\\pi s) = -\\sin(\\pi w)$であるから、
   $$
   \\frac{\\sin(\\pi s)}{\\pi(1 - s)}
   = \\frac{\\sin(\\pi w) - \\sin 0}{\\pi w}
   \\xrightarrow{w \\to 0} \\sin'(0) = 1.
   $$
   逆数をとれば$\\lim_{s \\to 1}\\frac{\\pi(1 - s)}{\\sin(\\pi s)} = 1 = I(1)$を得る。すなわち右辺の商$q(s) := \\frac{\\pi(1 - s)}{\\sin(\\pi s)}$にとって$s = 1$は除去可能特異点であり、$q(1) := 1$と補えば積分$I(s)$と一致する。なお$I(s)$自体は$s = 1$に特異点を持たず、任意の空でないコンパクト集合$K \\subset \\{0 < \\operatorname{Re}(s) < 2\\}$上で$a := \\min_K \\operatorname{Re}(s),\\ b := \\max_K \\operatorname{Re}(s)$（$0 < a \\le \\operatorname{Re}(s) \\le b < 2$）とおくと、共通可積分上界$M_K(x) := x^{a - 1}\\ (0 < x \\le 1),\\ x^{b - 3}\\ (x > 1)$（$\\int_0^\\infty M_K(x)\\,dx = \\frac{1}{a} + \\frac{1}{2 - b} < \\infty$）および被積分関数の正則性・同時連続性より、<!--ref:identity-continuation#thm-8-4|第{n}章 定理 {n}.4-->[第8章 定理 8.4](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->から$0 < \\operatorname{Re}(s) < 2$全域で正則である。$\\blacksquare$
:::
`,dt={"fig-09-01":st};export{dt as figures,ct as rawExerciseMarkdown,lt as rawMarkdown};
