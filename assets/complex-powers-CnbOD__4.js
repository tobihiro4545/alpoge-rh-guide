import{r as j,j as e,M as $}from"./index-Ckdvc-NH.js";import{c as Je}from"./complexZeta-Bx_Ih30y.js";import"./katex-Dc8nsIP1.js";const Ce=200,Ue=1e12,ze=1e-12,en=1/Math.LN2,le=(()=>{const t=new Float64Array(Ce+1);for(let a=1;a<=Ce;a+=1)t[a]=Math.log(a);return t})(),nn=[{label:"収束 1.20 + 14.1i",sigma:1.2,t:14.1},{label:"実軸 1.50 + 0i",sigma:1.5,t:0},{label:"極 s = 1",sigma:1,t:0},{label:"第1零点付近 0.50 + 14.1i",sigma:.5,t:14.1},{label:"境界 1.00 + 14.1i",sigma:1,t:14.1}],an=[10,40,100,200],Oe=[1.5,3,6,10],tn=[5,10,20,40,80],de=[{id:"z",shortLabel:"z",texLabel:"f(z) = z",varName:"z",badgeText:"整関数・原点 z = 0 に1位零点",badgeTone:"ok",defaultPoint:{x:1,y:.6},samples:[{label:"z = 0（零点）",x:0,y:0},{label:"z = 1",x:1,y:0},{label:"z = i",x:0,y:1},{label:"z = −1",x:-1,y:0}]},{id:"z2m1",shortLabel:"z² − 1",texLabel:"f(z) = z^2 - 1",varName:"z",badgeText:"整関数・z = ±1 に1位零点",badgeTone:"ok",defaultPoint:{x:1,y:0},samples:[{label:"z = −1（零点）",x:-1,y:0},{label:"z = 1（零点）",x:1,y:0},{label:"z = 0",x:0,y:0},{label:"z = 1 + i",x:1,y:1}]},{id:"exp",shortLabel:"exp(z)",texLabel:"f(z) = e^z",varName:"z",badgeText:"整関数・零点なし・虚軸周期 2π",badgeTone:"info",defaultPoint:{x:.5,y:1.2},samples:[{label:"z = 0",x:0,y:0},{label:"z = iπ",x:0,y:Math.PI},{label:"z = 1 + i",x:1,y:1},{label:"z = −2 + 0.5i",x:-2,y:.5}]},{id:"log",shortLabel:"Log z（主値）",texLabel:"f(z) = \\operatorname{Log} z",varName:"z",badgeText:"分岐切断 (−∞, 0]・z = 1 に零点",badgeTone:"amber",defaultPoint:{x:-1.2,y:.2},samples:[{label:"z = 1（零点）",x:1,y:0},{label:"z = 0（分岐点）",x:0,y:0},{label:"z = −1（切断上）",x:-1,y:0},{label:"−1 + 0.1i（切断直上）",x:-1,y:.1},{label:"−1 − 0.1i（切断直下）",x:-1,y:-.1}]},{id:"zetaN",shortLabel:"有限和 ζN(s)",texLabel:"f(s) = \\zeta_N(s)",varName:"s",badgeText:"有限和 = 整関数（極はない）",badgeTone:"info",defaultPoint:{x:1,y:0},samples:[{label:"s = 1（極なし・有限値）",x:1,y:0},{label:"s = 2",x:2,y:0},{label:"s = 0.5 + 2i",x:.5,y:2},{label:"s = −1 + 2i",x:-1,y:2}]}];function _e(t){let a=((t+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;return a<=-Math.PI&&(a=Math.PI),a}function je(t){return(t/(2*Math.PI)*360+360)%360}function rn(t,a,r){const l=(t%1+1)%1,i=(1-Math.abs(2*r-1))*a,o=l*6,c=i*(1-Math.abs(o%2-1));let h=0,g=0,x=0;o<1?(h=i,g=c):o<2?(h=c,g=i):o<3?(g=i,x=c):o<4?(g=c,x=i):o<5?(h=c,x=i):(h=i,x=c);const d=r-i*.5;return[Math.round((h+d)*255),Math.round((g+d)*255),Math.round((x+d)*255)]}function Se(t,a,r,l,i,o){if(!Number.isFinite(t)||!Number.isFinite(a))return((r>>2)+(l>>2)&1)===0?[122,128,138]:[164,170,180];const c=Math.hypot(t,a);if(!Number.isFinite(c)||c>Ue)return(r+l>>2&1)===0?[250,250,252]:[220,224,232];if(c<ze)return[12,14,18];const h=Math.atan2(a,t),g=(h/(2*Math.PI)+1)%1,x=Math.log(c);let d=.5+.39*(2/Math.PI)*Math.atan(.45*x);if(i){const u=x*en,m=u-Math.floor(u);d*=.89+.14*m;const _=Math.min(m,1-m);if(_<.045){const R=1-(.045-_)/.045;d*=.62+.38*R}}if(o){const u=Math.PI/4,m=(h/u%1+1)%1;Math.min(m,1-m)<.04&&(d*=.8)}const v=Math.max(.06,Math.min(.95,d));return rn(g,.86,v)}function $n(t,a,r){let l=1,i=0;for(let o=2;o<=r;o+=1){const c=le[o],h=Math.exp(-t*c);if(!Number.isFinite(h))return{re:Number.POSITIVE_INFINITY,im:Number.POSITIVE_INFINITY};const g=a*c;l+=h*Math.cos(g),i-=h*Math.sin(g)}return{re:l,im:i}}function sn(t,a,r,l){if(t==="log"){if(a===0&&r===0)return{status:"branch-point",value:null,abs:null,phaseRep:null};if(a<0&&r===0){const m=Math.log(-a);return{status:"branch-cut",value:null,abs:null,phaseRep:null,branchLimits:{upperIm:Math.PI,lowerIm:-Math.PI,realPart:m}}}const g=Math.hypot(a,r),x=Math.log(g),d=Math.atan2(r,a),v=Math.hypot(x,d);if(v===0)return{status:"zero",value:{re:0,im:0},abs:0,phaseRep:null};const u=x<0&&d===0;return{status:v<ze?"near-zero":"normal",value:{re:x,im:d},abs:v,phaseRep:u?Math.PI:_e(Math.atan2(d,x)),isNegativeRealValue:u}}let i=0,o=0;switch(t){case"z":i=a,o=r;break;case"z2m1":i=a*a-r*r-1,o=2*a*r;break;case"exp":{if(a>30)return{status:"overflow",value:null,abs:null,phaseRep:null};const g=Math.exp(a);i=g*Math.cos(r),o=g*Math.sin(r);break}case"zetaN":{const g=$n(a,r,l);i=g.re,o=g.im;break}}if(!Number.isFinite(i)||!Number.isFinite(o))return{status:"overflow",value:null,abs:null,phaseRep:null};const c=Math.hypot(i,o);if(!Number.isFinite(c)||c>Ue)return{status:"overflow",value:null,abs:null,phaseRep:null};if(c===0)return{status:"zero",value:{re:0,im:0},abs:0,phaseRep:null};const h=i<0&&o===0;return{status:c<ze?"near-zero":"normal",value:{re:i,im:o},abs:c,phaseRep:h?Math.PI:_e(Math.atan2(o,i)),isNegativeRealValue:h}}function Pe(t,a,r){const l=a-t;if(l<=0||!Number.isFinite(l))return[0];const i=l/Math.max(2,r-1),o=Math.pow(10,Math.floor(Math.log10(i))),c=i/o;let h;c<=1.2?h=1*o:c<=2.2?h=2*o:c<=3.5?h=2.5*o:c<=7?h=5*o:h=10*o;const g=Math.ceil(t/h-1e-9)*h,x=[];for(let d=g;d<=a+h*1e-6;d+=h){const v=Math.abs(d)<h*1e-6?0:Number(d.toFixed(6));x.push(v)}return x}function Ie(t){if(Math.abs(t)<1e-9)return"0";const a=t<0?"−":"",r=Math.abs(t);return Math.abs(r-Math.round(r))<1e-6?`${a}${Math.round(r)}`:Math.abs(r*10-Math.round(r*10))<1e-5?`${a}${r.toFixed(1)}`:`${a}${r.toFixed(2)}`}const ln={"-":"⁻",0:"⁰",1:"¹",2:"²",3:"³",4:"⁴",5:"⁵",6:"⁶",7:"⁷",8:"⁸",9:"⁹"};function on(t){return String(t).split("").map(a=>ln[a]??a).join("")}function ne(t,a=4){if(!Number.isFinite(t))return"—";const r=Math.abs(t);if(r===0)return 0 .toFixed(a);const l=t<0?"−":"";if(r>=1e5||r>0&&r<1e-4){const i=Math.floor(Math.log10(r)),o=(r/Math.pow(10,i)).toFixed(2);return`${l}${o} × 10${on(i)}`}return`${l}${r.toFixed(a)}`}function se(t,a,r=4,l=!0){if(!Number.isFinite(t)||!Number.isFinite(a))return"—";const i=l&&Math.abs(t)<5e-13?0:t,o=l&&Math.abs(a)<5e-13?0:a,c=ne(i,r),h=o<0?" − ":" + ",g=ne(Math.abs(o),r);return`${c}${h}${g}i`}function Ne(t){const a=t*180/Math.PI,r=t<0?"−":"",l=a<0?"−":"";return`${r}${Math.abs(t).toFixed(3)} rad（${l}${Math.abs(a).toFixed(1)}°）`}function cn(t){const[a,r]=j.useState(()=>typeof window<"u"?window.innerWidth<500:!1);return j.useEffect(()=>{const l=t.current;if(!l)return;const i=c=>{c>0&&r(c<480)};if(i(l.getBoundingClientRect().width),typeof ResizeObserver>"u"){const c=()=>i(l.getBoundingClientRect().width);return window.addEventListener("resize",c),()=>window.removeEventListener("resize",c)}const o=new ResizeObserver(c=>{for(const h of c)i(h.contentRect.width)});return o.observe(l),()=>o.disconnect()},[t]),a}function pn(){const[t,a]=j.useState(()=>typeof document<"u"?document.documentElement.dataset.theme==="dark":!1);return j.useEffect(()=>{if(typeof document>"u"||typeof MutationObserver>"u")return;const r=document.documentElement,l=()=>a(r.dataset.theme==="dark");l();const i=new MutationObserver(l);return i.observe(r,{attributes:!0,attributeFilter:["data-theme"]}),()=>i.disconnect()},[]),t}function mn(t,a=12){const l=Math.ceil(a*.92);if(t==="origin"){const c=Math.ceil(a*.85),h=Math.ceil(a*.25);return{markerRadius:4.5,width:c+4,height:l+h+4,textOffsetX:2,textOffsetY:l+2,preferredDir:{x:-Math.SQRT1_2,y:Math.SQRT1_2}}}if(t==="sumEnd"){const c=Math.ceil(a*1.55),h=Math.ceil(a*.25)+4;return{markerRadius:5.2,width:c+4,height:l+h+4,textOffsetX:2,textOffsetY:l+2,preferredDir:{x:Math.SQRT1_2,y:-Math.SQRT1_2}}}const i=Math.ceil(a*2.45),o=Math.ceil(a*.34);return{markerRadius:6.5,width:i+4,height:l+o+4,textOffsetX:2,textOffsetY:l+2,preferredDir:{x:Math.SQRT1_2,y:Math.SQRT1_2}}}function qe(t,a,r){return a>=r?(a+r)*.5:Math.max(a,Math.min(r,t))}function hn(t,a,r,l,i){const o=qe(t,i.left,i.right-r),c=qe(a,i.top,i.bottom-l);return{left:o,top:c,right:o+r,bottom:c+l}}function We(t,a,r){return{x:Math.max(r.left,Math.min(r.right,t)),y:Math.max(r.top,Math.min(r.bottom,a))}}function Ee(t,a){const r=Math.max(t.left-a.right,a.left-t.right),l=Math.max(t.top-a.bottom,a.top-t.bottom);return r<0&&l<0?Math.max(r,l):r>0&&l>0?Math.hypot(r,l):Math.max(r,l)}function Ye(t,a){const r=Math.max(0,Math.min(t.right,a.right)-Math.max(t.left,a.left)),l=Math.max(0,Math.min(t.bottom,a.bottom)-Math.max(t.top,a.top));return r*l}function ge(t,a,r,l,i,o){return(r-t)*(o-a)-(l-a)*(i-t)}function ue(t,a,r,l,i,o){return t>=Math.min(r,i)-1e-6&&t<=Math.max(r,i)+1e-6&&a>=Math.min(l,o)-1e-6&&a<=Math.max(l,o)+1e-6}function oe(t,a,r,l,i,o,c,h){if(Math.max(t,r)<Math.min(i,c)-1e-6||Math.max(i,c)<Math.min(t,r)-1e-6||Math.max(a,l)<Math.min(o,h)-1e-6||Math.max(o,h)<Math.min(a,l)-1e-6)return!1;const g=ge(t,a,r,l,i,o),x=ge(t,a,r,l,c,h),d=ge(i,o,c,h,t,a),v=ge(i,o,c,h,r,l);return!!((g>0&&x<0||g<0&&x>0)&&(d>0&&v<0||d<0&&v>0)||Math.abs(g)<1e-6&&ue(i,o,t,a,r,l)||Math.abs(x)<1e-6&&ue(c,h,t,a,r,l)||Math.abs(d)<1e-6&&ue(t,a,i,o,c,h)||Math.abs(v)<1e-6&&ue(r,l,i,o,c,h))}function Te(t,a){const{x1:r,y1:l,x2:i,y2:o}=t,c=(h,g)=>h>=a.left&&h<=a.right&&g>=a.top&&g<=a.bottom;return c(r,l)||c(i,o)?!0:oe(r,l,i,o,a.left,a.top,a.right,a.top)||oe(r,l,i,o,a.right,a.top,a.right,a.bottom)||oe(r,l,i,o,a.right,a.bottom,a.left,a.bottom)||oe(r,l,i,o,a.left,a.bottom,a.left,a.top)}function fn(t,a,r,l,i){const o=We(t,a,l),c=o.x-t,h=o.y-a,g=Math.hypot(c,h);if(g<=r+i||g<1e-6)return null;const x=r+2,d=2;if(g<=x+d+2)return null;const v=c/g,u=h/g;return{x1:t+v*x,y1:a+u*x,x2:o.x-v*d,y2:o.y-u*d}}const we=[[1,-1],[1,1],[-1,-1],[-1,1],[1,0],[-1,0],[0,-1],[0,1]],xn=[[1,0],[-1,0],[0,-1],[0,1]];function Ae(t,a,r,l,i,o){const h=[{extraGap:0,dirs:we},{extraGap:16,dirs:we},{extraGap:34,dirs:we},{extraGap:54,dirs:xn}],g=new Set,x=[],d=(v,u)=>{const m=hn(v,u,t.width,t.height,r),_=`${Math.round(m.left*2)},${Math.round(m.top*2)}`;if(g.has(_))return;g.add(_);const R=Math.hypot(m.left-v,m.top-u),k=(m.left+m.right)*.5,P=(m.top+m.bottom)*.5,w=Math.hypot(k-t.anchorX,P-t.anchorY),ce=fn(t.anchorX,t.anchorY,t.markerRadius,m,i);let b=w*1.35+R*.45;if(ce!==null&&(b+=12),w>1e-6){const Z=(k-t.anchorX)/w,Y=(P-t.anchorY)/w,Q=Z*t.preferredDir.x+Y*t.preferredDir.y;b+=(1-Q)*4}for(const Z of a){const Y=We(Z.anchorX,Z.anchorY,m),Q=Math.hypot(Y.x-Z.anchorX,Y.y-Z.anchorY),ae=Z.markerRadius+2.5;Q<ae&&(b+=600+(ae-Q)*80)}for(const Z of l){const Y=Ee(m,Z);if(Y<3){const Q=Ye(m,Z);b+=800+Q*4+(3-Y)*40}}x.push({rect:m,leaderLine:ce,singleCost:b})};for(const v of h){const u=t.markerRadius+4+v.extraGap;for(const[m,_]of v.dirs){const R=m!==0&&_!==0?u*Math.SQRT1_2:u,k=m>0?t.anchorX+R:m<0?t.anchorX-R-t.width:t.anchorX-t.width*.5,P=_>0?t.anchorY+R:_<0?t.anchorY-R-t.height:t.anchorY-t.height*.5;d(k,P)}}if(o){const m=Math.max(0,r.right-r.left-t.width),_=Math.max(0,r.bottom-r.top-t.height);for(let R=0;R<5;R+=1){const k=R/4;for(let P=0;P<5;P+=1){const w=P/4;d(r.left+w*m,r.top+k*_)}}}return x.sort((v,u)=>v.singleCost-u.singleCost),x}function ke(t,a,r){const l=t.length;if(l===0)return[];let i=Number.POSITIVE_INFINITY,o=null;const c=new Array(l),h=(x,d)=>{const v=Ee(x.rect,d.rect);if(!r&&v<a)return Number.POSITIVE_INFINITY;let u=0;if(v<a){const m=Ye(x.rect,d.rect);u+=1e4+m*200+(a-v)*500}else v<a+6&&(u+=(a+6-v)*2);return x.leaderLine&&Te(x.leaderLine,d.rect)&&(u+=300),d.leaderLine&&Te(d.leaderLine,x.rect)&&(u+=300),x.leaderLine&&d.leaderLine&&oe(x.leaderLine.x1,x.leaderLine.y1,x.leaderLine.x2,x.leaderLine.y2,d.leaderLine.x1,d.leaderLine.y1,d.leaderLine.x2,d.leaderLine.y2)&&(u+=250),u},g=(x,d)=>{if(d>=i)return;if(x===l){i=d,o=c.slice();return}const v=t[x];for(let u=0;u<v.length;u+=1){const m=v[u];let _=d+m.singleCost;if(_>=i)break;let R=!0;for(let k=0;k<x;k+=1){const P=h(c[k],m);if(!Number.isFinite(P)){R=!1;break}if(_+=P,_>=i){R=!1;break}}R&&(c[x]=m,g(x+1,_))}};return g(0,0),o}function dn(t,a,r={}){if(t.length===0)return[];const l=r.fontSize??12,i=r.minGap??6,o=r.leaderThreshold??10,c=r.edgePad??4,h=r.obstacles??[],g={left:a.left+c,top:a.top+c,right:a.right-c,bottom:a.bottom-c},x=t.map(m=>{const _=mn(m.id,l),R=m.preferredDir??_.preferredDir,k=Math.hypot(R.x,R.y);return{id:m.id,anchorX:m.anchorX,anchorY:m.anchorY,markerRadius:m.markerRadius??_.markerRadius,width:m.width??_.width,height:m.height??_.height,textOffsetX:m.textOffsetX??_.textOffsetX,textOffsetY:m.textOffsetY??_.textOffsetY,preferredDir:k>1e-6?{x:R.x/k,y:R.y/k}:{x:1,y:0}}}),d=x.map(m=>Ae(m,x,g,h,o,!1)),v=ke(d,i,!1),u=(()=>{if(v)return v;const m=x.map(_=>Ae(_,x,g,h,o,!0));return ke(m,i,!1)??ke(m,i,!0)??m.map(_=>_[0])})();return x.map((m,_)=>{const R=u[_];return{id:m.id,anchorX:m.anchorX,anchorY:m.anchorY,x:R.rect.left+m.textOffsetX,y:R.rect.top+m.textOffsetY,rect:R.rect,leaderLine:R.leaderLine}})}function gn(){const t=j.useId(),a=j.useRef(null),r=j.useRef(null),l=j.useRef(null),i=cn(a),o=pn(),[c,h]=j.useState("spiral"),[g,x]=j.useState(1.2),[d,v]=j.useState(14.1),[u,m]=j.useState(40),[_,R]=j.useState(!0),k=j.useMemo(()=>Math.round(g*100)/100,[g]),P=j.useMemo(()=>Math.round(d*10)/10,[d]),[w,ce]=j.useState("z"),[b,Z]=j.useState(3),[Y,Q]=j.useState(20),[ae,Xe]=j.useState(!0),[pe,Ve]=j.useState(!1),[ee,Ze]=j.useState(!0),[B,me]=j.useState({x:1,y:.6}),[he,fe]=j.useState(!1),J=j.useMemo(()=>de.find(n=>n.id===w)??de[0],[w]),He=j.useCallback(n=>{ce(n);const s=de.find(z=>z.id===n);s&&(me(s.defaultPoint),fe(!1))},[]),p=j.useMemo(()=>{const n=[{re:0,im:0}],s=[];let z=0,y=0;for(let W=1;W<=u;W+=1){const O=le[W],C=Math.exp(-k*O),G=-P*O,be=C*Math.cos(G),ve=C*Math.sin(G);z+=be,y+=ve,n.push({re:z,im:y}),s.push(G)}const D=n[n.length-1],S=Math.hypot(D.re,D.im),H=S>0&&S<ze,K=S===0?null:D.re<0&&D.im===0?Math.PI:_e(Math.atan2(D.im,D.re)),X=Math.exp(-k*le[u]),L=-P*le[u],V=_e(L),A=Math.abs(k-1)<1e-9&&Math.abs(P)<1e-9,F=A?null:Je(k,P),I=F!==null&&Number.isFinite(F.re)&&Number.isFinite(F.im)?F:null,q=A||F===null,U=k>1+1e-9,E=U?1/((k-1)*Math.pow(u,k-1)):null,T=U&&I!==null?Math.hypot(I.re-D.re,I.im-D.im):null;return{points:n,stepAngles:s,sumEnd:D,sumAbs:S,sumNearZero:H,sumPhaseRep:K,lastLen:X,lastPhaseRaw:L,lastPhaseRep:V,zetaVal:I,isPole:q,converges:U,tailBound:E,actualDiff:T}},[k,P,u]),f=i?{W:320,H:280,padL:44,padR:16,padT:18,padB:38,tickFs:11.5,labelFs:12.5}:{W:580,H:360,padL:54,padR:22,padT:22,padB:42,tickFs:12,labelFs:13},$e=f.W-f.padL-f.padR,te=f.H-f.padT-f.padB,N=j.useMemo(()=>{let n=0,s=0,z=0,y=0;for(const C of p.points)C.re<n&&(n=C.re),C.re>s&&(s=C.re),C.im<z&&(z=C.im),C.im>y&&(y=C.im);if(_&&p.zetaVal!==null){const C=p.zetaVal.re,G=p.zetaVal.im;C<n&&(n=C),C>s&&(s=C),G<z&&(z=G),G>y&&(y=G)}const D=(n+s)*.5,S=(z+y)*.5,H=Math.max(s-n,.35),K=Math.max(y-z,.35),X=1.28,L=Math.min($e/(H*X),te/(K*X)),V=$e/(2*L),A=te/(2*L),F=D-V,I=D+V,q=S-A,U=S+A,E=C=>f.padL+(C-F)*L,T=C=>f.padT+(U-C)*L,W=Pe(F,I,i?5:7),O=Pe(q,U,i?5:6);return{viewMinX:F,viewMaxX:I,viewMinY:q,viewMaxY:U,scale:L,mapX:E,mapY:T,xTicks:W,yTicks:O}},[p.points,p.zetaVal,_,$e,te,f.padL,f.padT,i]),Me=j.useMemo(()=>{const n=p.points;if(n.length<2)return null;const s=n[n.length-2],z=n[n.length-1],y=N.mapX(s.re),D=N.mapY(s.im),S=N.mapX(z.re),H=N.mapY(z.im),K=S-y,X=H-D,L=Math.hypot(K,X);if(L<9)return null;const V=K/L,A=X/L,F=Math.min(9,L*.42),I=F*.45,q=S-V*F,U=H-A*F,E=q-A*I,T=U+V*I,W=q+A*I,O=U-V*I;return`${S.toFixed(1)},${H.toFixed(1)} ${E.toFixed(1)},${T.toFixed(1)} ${W.toFixed(1)},${O.toFixed(1)}`},[p.points,N]);j.useEffect(()=>{if(c!=="coloring")return;const n=r.current;if(!n)return;const s=n.getContext("2d");if(!s)return;const z=window.requestAnimationFrame(()=>{const y=w==="zetaN"?220:280;(n.width!==y||n.height!==y)&&(n.width=y,n.height=y);const D=s.createImageData(y,y),S=D.data,H=-b,K=b,X=2*b/y;if(w==="zetaN"){const L=Y,V=new Float64Array(L+1),A=new Float64Array(L+1),F=new Float64Array(L+1),I=new Float64Array(L+1),q=new Float64Array(L+1),U=H+X*.5;for(let T=2;T<=L;T+=1){const W=le[T];F[T]=Math.exp(-X*W),I[T]=Math.exp(-U*W)}let E=0;for(let T=0;T<y;T+=1){const W=K-(T+.5)*X;for(let O=2;O<=L;O+=1){const C=W*le[O];V[O]=Math.cos(C),A[O]=Math.sin(C),q[O]=I[O]}for(let O=0;O<y;O+=1){let C=1,G=0;for(let re=2;re<=L;re+=1){const ye=q[re];C+=ye*V[re],G-=ye*A[re],q[re]=ye*F[re]}const[be,ve,Qe]=Se(C,G,O,T,ae,pe);S[E]=be,S[E+1]=ve,S[E+2]=Qe,S[E+3]=255,E+=4}}}else{let L=0;const V=X*.65;for(let A=0;A<y;A+=1){const F=K-(A+.5)*X;for(let I=0;I<y;I+=1){const q=H+(I+.5)*X;let U=0,E=0,T=!1;switch(w){case"z":U=q,E=F;break;case"z2m1":U=q*q-F*F-1,E=2*q*F;break;case"exp":{const O=Math.exp(q);U=O*Math.cos(F),E=O*Math.sin(F);break}case"log":{const O=Math.hypot(q,F);O<=V||q<=0&&Math.abs(F)<=V*.5?T=!0:(U=Math.log(O),E=Math.atan2(F,q));break}}let W;T?W=((I>>2)+(A>>2)&1)===0?[122,128,138]:[164,170,180]:W=Se(U,E,I,A,ae,pe),S[L]=W[0],S[L+1]=W[1],S[L+2]=W[2],S[L+3]=255,L+=4}}}s.putImageData(D,0,0)});return()=>window.cancelAnimationFrame(z)},[c,w,b,Y,ae,pe]);const xe=j.useCallback((n,s)=>{const z=l.current;if(!z)return null;const y=z.getBoundingClientRect();if(y.width<=0||y.height<=0)return null;const D=Math.max(0,Math.min(1,(n-y.left)/y.width)),S=Math.max(0,Math.min(1,(s-y.top)/y.height)),H=-b+D*2*b,K=b-S*2*b;return{x:H,y:K}},[b]),Be=j.useCallback(n=>{if(n.pointerType!=="mouse"||he)return;const s=xe(n.clientX,n.clientY);s&&me(s)},[he,xe]),Ke=j.useCallback(n=>{const s=xe(n.clientX,n.clientY);s&&(me(s),fe(!0))},[xe]),M=j.useMemo(()=>{const n=sn(w,B.x,B.y,Y),s=Math.max(-b,Math.min(b,B.x)),z=Math.max(-b,Math.min(b,B.y)),y=Math.abs(B.x)<=b+1e-9&&Math.abs(B.y)<=b+1e-9;return{res:n,clampedX:s,clampedY:z,inView:y}},[w,B,Y,b]),ie=j.useCallback(n=>(n+b)/(2*b)*400,[b]),Re=j.useCallback(n=>(b-n)/(2*b)*400,[b]),Le=j.useMemo(()=>p.isPole?{tone:"is-warn",text:"s = 1：1位の極（定義されない）・部分和は N → ∞ で発散"}:p.converges?{tone:"is-ok",text:`σ = ${k.toFixed(2)} > 1：ディリクレ級数は絶対収束`}:{tone:"is-amber",text:`σ = ${k.toFixed(2)} ≤ 1：級数は発散・解析接続値を別に表示`},[p.isPole,p.converges,k]),Ge=j.useMemo(()=>{const n=[{id:"origin",anchorX:N.mapX(0),anchorY:N.mapY(0)},{id:"sumEnd",anchorX:N.mapX(p.sumEnd.re),anchorY:N.mapY(p.sumEnd.im)}];_&&p.zetaVal!==null&&n.push({id:"zeta",anchorX:N.mapX(p.zetaVal.re),anchorY:N.mapY(p.zetaVal.im)});const s=p.isPole?[{left:f.padL+8,top:f.padT+8,right:f.padL+8+(i?206:244),bottom:f.padT+8+24}]:[];return dn(n,{left:f.padL,top:f.padT,right:f.W-f.padR,bottom:f.H-f.padB},{fontSize:f.tickFs,minGap:6,obstacles:s})},[N,p.sumEnd,p.zetaVal,p.isPole,_,f,i]),De=`${t}-spiral-clip`,Fe=o?65:40;return e.jsxs("section",{ref:a,className:"cpf-fig","aria-label":"対話型図解 6.1：n のマイナス s 乗の回転ベクトルと Domain Coloring 入門",children:[e.jsxs("div",{className:"cpf-fig-head",children:[e.jsxs("h4",{className:"cpf-fig-title",children:["対話型図解 6.1：",e.jsx($,{tex:"n^{-\\sigma - it}"})," の回転ベクトルと Domain Coloring 入門"]}),e.jsxs("p",{className:"cpf-fig-sub",children:["複素べき ",e.jsx($,{tex:"n^{-s} = n^{-\\sigma}e^{-it\\log n}"})," では、実部"," ",e.jsx($,{tex:"\\sigma"})," が各項の伸縮を、虚部 ",e.jsx($,{tex:"t"})," が対数角"," ",e.jsx($,{tex:"-t\\log n"})," の回転を担います。2つのモードを切り替えて、 部分和 ",e.jsx($,{tex:"S_N(s) = \\sum_{n=1}^{N} n^{-s}"})," のベクトル連鎖と、 複素関数の値の位相代表角 ",e.jsx($,{tex:"\\theta \\in (-\\pi, \\pi]"})," を色相で可視化する Domain Coloring の仕組みを体験できます。"]})]}),e.jsxs("div",{className:"cpf-toolbar",children:[e.jsxs("div",{className:"cpf-segmented",role:"tablist","aria-label":"可視化モードの切り替え",children:[e.jsx("button",{type:"button",role:"tab","aria-selected":c==="spiral",className:`cpf-segmented-btn${c==="spiral"?" is-active":""}`,onClick:()=>h("spiral"),children:"回転ベクトル部分和"}),e.jsx("button",{type:"button",role:"tab","aria-selected":c==="coloring",className:`cpf-segmented-btn${c==="coloring"?" is-active":""}`,onClick:()=>h("coloring"),children:"Domain Coloring 入門"})]}),c==="spiral"?e.jsx("span",{className:`cpf-status-pill ${Le.tone}`,children:Le.text}):e.jsx("span",{className:`cpf-status-pill is-${J.badgeTone}`,children:J.badgeText})]}),c==="spiral"?e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"cpf-plot-card",children:[e.jsxs("div",{className:"cpf-plot-caption-row",children:[e.jsxs("span",{className:"cpf-plot-heading",children:["複素平面上の部分和連鎖 ",e.jsx($,{tex:"S_N(s) = \\sum_{n=1}^{N} n^{-s}"})]}),e.jsxs("span",{className:"cpf-plot-note",children:["1:1 縮尺・全点自動フィット（",e.jsx($,{tex:`s = ${k.toFixed(2)} + ${P.toFixed(1)}i,\\ N = ${u}`}),"）"]})]}),e.jsx("div",{className:"cpf-svg-wrap",children:e.jsxs("svg",{className:"cpf-svg",viewBox:`0 0 ${f.W} ${f.H}`,role:"img","aria-label":`s = ${k.toFixed(2)} + ${P.toFixed(1)}i、項数 ${u} に対する複素平面上の部分和ベクトル連鎖`,children:[e.jsx("defs",{children:e.jsx("clipPath",{id:De,children:e.jsx("rect",{x:f.padL,y:f.padT,width:$e,height:te})})}),e.jsx("rect",{x:"0",y:"0",width:f.W,height:f.H,rx:"6",fill:"var(--bg-main)"}),N.xTicks.map(n=>{const s=N.mapX(n);if(s<f.padL-1||s>f.W-f.padR+1)return null;const z=Math.abs(n)<1e-9;return e.jsxs("g",{children:[e.jsx("line",{x1:s,y1:f.padT,x2:s,y2:f.H-f.padB,stroke:z?"var(--cpf-axis)":"var(--cpf-grid)",strokeWidth:z?"1.3":"1"}),e.jsx("text",{x:s,y:f.H-f.padB+15,textAnchor:"middle",fontSize:f.tickFs,fill:"var(--text-sub)",children:Ie(n)})]},`sx-${n}`)}),N.yTicks.map(n=>{const s=N.mapY(n);if(s<f.padT-1||s>f.H-f.padB+1)return null;const z=Math.abs(n)<1e-9;return e.jsxs("g",{children:[e.jsx("line",{x1:f.padL,y1:s,x2:f.W-f.padR,y2:s,stroke:z?"var(--cpf-axis)":"var(--cpf-grid)",strokeWidth:z?"1.3":"1"}),e.jsx("text",{x:f.padL-7,y:s+4,textAnchor:"end",fontSize:f.tickFs,fill:"var(--text-sub)",children:Ie(n)})]},`sy-${n}`)}),e.jsx("rect",{x:f.padL,y:f.padT,width:$e,height:te,fill:"none",stroke:"var(--border)",strokeWidth:"1.2"}),e.jsx("text",{x:f.padL+$e/2,y:f.H-6,textAnchor:"middle",fontSize:f.labelFs,fill:"var(--text-sub)",children:"実部 Re"}),e.jsx("text",{x:14,y:f.padT+te/2,textAnchor:"middle",fontSize:f.labelFs,fill:"var(--text-sub)",transform:`rotate(-90, 14, ${f.padT+te/2})`,children:"虚部 Im"}),e.jsxs("g",{clipPath:`url(#${De})`,children:[e.jsx("line",{x1:N.mapX(0),y1:N.mapY(0),x2:N.mapX(p.sumEnd.re),y2:N.mapY(p.sumEnd.im),stroke:"var(--text-sub)",strokeOpacity:"0.45",strokeWidth:"1.3",strokeDasharray:"4,4"}),_&&p.converges&&p.zetaVal!==null&&e.jsx("line",{x1:N.mapX(p.sumEnd.re),y1:N.mapY(p.sumEnd.im),x2:N.mapX(p.zetaVal.re),y2:N.mapY(p.zetaVal.im),stroke:"var(--critical-line-stroke)",strokeWidth:"1.5",strokeDasharray:"3,3"}),p.stepAngles.map((n,s)=>{const z=p.points[s],y=p.points[s+1],D=s===p.stepAngles.length-1,S=je(n);return e.jsx("line",{x1:N.mapX(z.re),y1:N.mapY(z.im),x2:N.mapX(y.re),y2:N.mapY(y.im),stroke:`hsl(${S.toFixed(0)}, 80%, ${Fe}%)`,strokeWidth:D?"3.1":s===0?"2.4":"1.9",strokeLinecap:"round"},s)}),Me&&e.jsx("polygon",{points:Me,fill:`hsl(${je(p.lastPhaseRaw).toFixed(0)}, 82%, ${Fe}%)`}),u<=55&&p.points.slice(1,-1).map((n,s)=>e.jsx("circle",{cx:N.mapX(n.re),cy:N.mapY(n.im),r:"2.1",fill:"var(--bg-main)",stroke:"var(--text-sub)",strokeOpacity:"0.65",strokeWidth:"1"},s)),e.jsx("circle",{cx:N.mapX(0),cy:N.mapY(0),r:"4.5",fill:"var(--bg-main)",stroke:"var(--text-main)",strokeWidth:"2"}),_&&p.zetaVal!==null&&(()=>{const n=N.mapX(p.zetaVal.re),s=N.mapY(p.zetaVal.im);return e.jsxs("g",{children:[e.jsx("circle",{cx:n,cy:s,r:"9",fill:"none",stroke:"var(--critical-line-stroke)",strokeOpacity:"0.38",strokeWidth:"1.5"}),e.jsx("polygon",{points:`${n},${s-5.5} ${n+5.5},${s} ${n},${s+5.5} ${n-5.5},${s}`,fill:"var(--critical-line-stroke)",stroke:"var(--bg-main)",strokeWidth:"1.4"})]})})(),e.jsx("circle",{cx:N.mapX(p.sumEnd.re),cy:N.mapY(p.sumEnd.im),r:"5.2",fill:"var(--accent)",stroke:"var(--bg-main)",strokeWidth:"1.8"})]}),e.jsx("g",{fontWeight:"700",fontSize:f.tickFs,children:Ge.map(n=>{const s=n.id==="origin"?"var(--text-main)":n.id==="sumEnd"?"var(--accent)":"var(--critical-line-stroke)";return e.jsxs("g",{"data-spiral-label":n.id,children:[n.leaderLine&&e.jsxs(e.Fragment,{children:[e.jsx("line",{x1:n.leaderLine.x1,y1:n.leaderLine.y1,x2:n.leaderLine.x2,y2:n.leaderLine.y2,stroke:"var(--bg-main)",strokeWidth:"2.8",strokeOpacity:"0.85",strokeLinecap:"round"}),e.jsx("line",{x1:n.leaderLine.x1,y1:n.leaderLine.y1,x2:n.leaderLine.x2,y2:n.leaderLine.y2,stroke:s,strokeWidth:"1.2",strokeOpacity:"0.78",strokeLinecap:"round"})]}),e.jsx("text",{x:n.x,y:n.y,fill:s,stroke:"var(--bg-main)",strokeWidth:"3.5",strokeLinejoin:"round",paintOrder:"stroke",children:n.id==="origin"?"0":n.id==="sumEnd"?e.jsxs(e.Fragment,{children:["S",e.jsx("tspan",{dy:"3",fontSize:"9.5",children:"N"})]}):"ζ(s)"})]},n.id)})}),p.isPole&&e.jsxs("g",{children:[e.jsx("rect",{x:f.padL+8,y:f.padT+8,width:i?206:244,height:"24",rx:"4",fill:"var(--cpf-badge-warn-bg)",stroke:"var(--cpf-badge-warn-border)",strokeWidth:"1"}),e.jsx("text",{x:f.padL+16,y:f.padT+24,fontSize:f.tickFs,fontWeight:"700",fill:"var(--cpf-badge-warn-text)",children:"s = 1 は極：ζ(1) は定義されない"})]})]})}),e.jsxs("div",{className:"cpf-legend","aria-label":"回転ベクトル図の凡例",children:[e.jsxs("span",{className:"cpf-legend-item",children:[e.jsx("span",{className:"cpf-swatch cpf-swatch-origin","aria-hidden":"true"}),e.jsxs("span",{children:["始点 ",e.jsx($,{tex:"0"})]})]}),e.jsxs("span",{className:"cpf-legend-item",children:[e.jsx("span",{className:"cpf-swatch cpf-swatch-hue","aria-hidden":"true"}),e.jsxs("span",{children:["各項ベクトル ",e.jsx($,{tex:"n^{-s}"}),"（位相で色分け）"]})]}),e.jsxs("span",{className:"cpf-legend-item",children:[e.jsx("span",{className:"cpf-swatch cpf-swatch-end","aria-hidden":"true"}),e.jsxs("span",{children:["終点 ",e.jsx($,{tex:"S_N(s)"})]})]}),_&&!p.isPole&&e.jsxs("span",{className:"cpf-legend-item",children:[e.jsx("span",{className:"cpf-swatch cpf-swatch-zeta","aria-hidden":"true"}),e.jsxs("span",{children:["解析接続値 ",e.jsx($,{tex:"\\zeta(s)"}),"（近似点）"]})]})]})]}),e.jsxs("div",{className:"cpf-bottom-grid",children:[e.jsxs("div",{className:"cpf-card",children:[e.jsx("h5",{className:"cpf-card-title",children:"パラメータ操作"}),e.jsxs("div",{className:"cpf-control-group",children:[e.jsxs("span",{className:"cpf-group-label",children:["観察プリセット（",e.jsx($,{tex:"s = \\sigma + it"}),"）"]}),e.jsx("div",{className:"cpf-preset-row",children:nn.map(n=>{const s=Math.abs(k-n.sigma)<1e-6&&Math.abs(P-n.t)<1e-6;return e.jsx("button",{type:"button",className:`cpf-chip-btn is-sm${s?" is-active":""}`,onClick:()=>{x(n.sigma),v(n.t)},children:n.label},n.label)})})]}),e.jsxs("div",{className:"cpf-slider-block",children:[e.jsxs("label",{className:"cpf-slider-label",htmlFor:`${t}-sigma`,children:[e.jsxs("span",{children:["実部 ",e.jsx($,{tex:"\\sigma"}),"（減衰の強さ）"]}),e.jsxs("span",{className:"cpf-mono",children:["σ = ",k.toFixed(2)]})]}),e.jsx("input",{id:`${t}-sigma`,className:"cpf-slider",type:"range",min:.2,max:2.5,step:.05,value:k,onChange:n=>x(Number(n.target.value))})]}),e.jsxs("div",{className:"cpf-slider-block",children:[e.jsxs("label",{className:"cpf-slider-label",htmlFor:`${t}-t`,children:[e.jsxs("span",{children:["虚部 ",e.jsx($,{tex:"t"}),"（回転の速さ）"]}),e.jsxs("span",{className:"cpf-mono",children:["t = ",P.toFixed(1)]})]}),e.jsx("input",{id:`${t}-t`,className:"cpf-slider",type:"range",min:0,max:30,step:.1,value:P,onChange:n=>v(Number(n.target.value))})]}),e.jsxs("div",{className:"cpf-slider-block",children:[e.jsxs("label",{className:"cpf-slider-label",htmlFor:`${t}-n`,children:[e.jsxs("span",{children:["項数 ",e.jsx($,{tex:"N"})]}),e.jsxs("span",{className:"cpf-mono",children:["N = ",u]})]}),e.jsx("input",{id:`${t}-n`,className:"cpf-slider",type:"range",min:5,max:200,step:1,value:u,onChange:n=>m(Number(n.target.value))}),e.jsx("div",{className:"cpf-preset-row",children:an.map(n=>e.jsxs("button",{type:"button",className:`cpf-chip-btn is-sm${u===n?" is-active":""}`,onClick:()=>m(n),children:["N = ",n]},n))})]}),e.jsx("div",{className:"cpf-toggles",children:e.jsxs("label",{className:"cpf-toggle-row",children:[e.jsx("input",{type:"checkbox",checked:_,onChange:n=>R(n.target.checked)}),e.jsxs("span",{children:["解析接続値 ",e.jsx($,{tex:"\\zeta(s)"})," の近似点を表示（",e.jsx($,{tex:"s \\ne 1"}),"）"]})]})})]}),e.jsxs("div",{className:"cpf-card",children:[e.jsxs("h5",{className:"cpf-card-title",children:["数値読み取り（",e.jsx($,{tex:"s = \\sigma + it"}),"）"]}),e.jsxs("dl",{className:"cpf-readout-list",children:[e.jsxs("div",{className:"cpf-readout-row",children:[e.jsxs("dt",{className:"cpf-readout-key",children:["複素変数 ",e.jsx($,{tex:"s"})]}),e.jsxs("dd",{className:"cpf-readout-val",children:[k.toFixed(2)," + ",P.toFixed(1),"i"]})]}),e.jsxs("div",{className:"cpf-readout-row",children:[e.jsxs("dt",{className:"cpf-readout-key",children:["始点 → 終点 ",e.jsx($,{tex:"S_N(s)"})]}),e.jsx("dd",{className:"cpf-readout-val is-accent",children:se(p.sumEnd.re,p.sumEnd.im,4)})]}),e.jsxs("div",{className:"cpf-readout-row",children:[e.jsxs("dt",{className:"cpf-readout-key",children:["部分和の大きさ・代表角 ",e.jsx($,{tex:"\\lvert S_N(s)\\rvert,\\ \\theta"})]}),e.jsxs("dd",{className:"cpf-readout-val",children:[ne(p.sumAbs,4),p.sumNearZero?"（零点付近）":"",p.sumPhaseRep!==null?` / ${Ne(p.sumPhaseRep)}`:""]})]}),e.jsxs("div",{className:"cpf-readout-row",children:[e.jsxs("dt",{className:"cpf-readout-key",children:["最終項の長さ ",e.jsx($,{tex:"\\lvert N^{-s}\\rvert = N^{-\\sigma}"})]}),e.jsx("dd",{className:"cpf-readout-val is-teal",children:ne(p.lastLen,5)})]}),e.jsxs("div",{className:"cpf-readout-row",children:[e.jsxs("dt",{className:"cpf-readout-key",children:["最終項の位相 ",e.jsx($,{tex:"-t\\log N"}),"（",e.jsx($,{tex:"(-\\pi, \\pi]"})," 代表角）"]}),e.jsxs("dd",{className:"cpf-readout-val",children:[ne(p.lastPhaseRaw,3)," rad（代表角"," ",Ne(p.lastPhaseRep),"）"]})]}),e.jsxs("div",{className:"cpf-readout-row",children:[e.jsxs("dt",{className:"cpf-readout-key",children:["解析接続値 ",e.jsx($,{tex:"\\zeta(s)"}),"（近似）"]}),e.jsx("dd",{className:`cpf-readout-val ${p.isPole?"is-pole":"is-amber"}`,children:p.isPole||p.zetaVal===null?"1位の極（定義されない）":se(p.zetaVal.re,p.zetaVal.im,4)})]}),p.converges&&p.actualDiff!==null&&e.jsxs("div",{className:"cpf-readout-row",children:[e.jsxs("dt",{className:"cpf-readout-key",children:["実誤差（数値近似） ",e.jsx($,{tex:"\\lvert \\zeta(s) - S_N(s)\\rvert"})]}),e.jsx("dd",{className:"cpf-readout-val",children:ne(p.actualDiff,5)})]}),e.jsxs("div",{className:"cpf-readout-row",children:[e.jsxs("dt",{className:"cpf-readout-key",children:["尾部上界 ",e.jsx($,{tex:"\\frac{1}{(\\sigma - 1)N^{\\sigma - 1}}"})]}),e.jsx("dd",{className:"cpf-readout-val",children:p.tailBound!==null?ne(p.tailBound,5):"適用外（σ ≤ 1 で級数発散）"})]})]}),e.jsx("div",{className:`cpf-insight-box${p.converges?"":" is-warn"}`,children:p.isPole?e.jsxs(e.Fragment,{children:[e.jsxs("strong",{children:["注意（",e.jsx($,{tex:"s = 1"})," は極）："]}),e.jsx($,{tex:"s = 1"})," は ",e.jsx($,{tex:"\\zeta(s)"})," の1位の極であり、解析接続しても値は定義されません。 有限和 ",e.jsx($,{tex:"S_N(1) = \\sum_{n=1}^{N} 1/n"})," はどの有限の ",e.jsx($,{tex:"N"})," でも有限値ですが、",e.jsx($,{tex:"N \\to \\infty"})," で実軸正方向へ際限なく発散します。"]}):p.converges?e.jsxs(e.Fragment,{children:[e.jsxs("strong",{children:["観察ポイント（",e.jsx($,{tex:"\\sigma > 1"}),"）："]}),"各項の長さ ",e.jsx($,{tex:"n^{-\\sigma}"})," が十分に速く縮むため級数は絶対収束し、 渦巻きは解析接続点 ",e.jsx($,{tex:"\\zeta(s)"})," へ吸い込まれます。 理論上の実誤差は常に尾部上界 ",e.jsx($,{tex:"\\frac{1}{(\\sigma - 1)N^{\\sigma - 1}}"})," 以下に収まります（上表の実誤差欄は"," ",e.jsx($,{tex:"\\zeta(s)"})," の数値近似値を用いた近似計算です）。"]}):e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"重要（有限和と解析接続値の区別）："}),e.jsx($,{tex:"\\sigma \\le 1"})," ではディリクレ級数 ",e.jsx($,{tex:"\\sum_{n=1}^{\\infty} n^{-s}"})," ","は収束しません。したがって部分和 ",e.jsx($,{tex:"S_N(s)"})," は"," ",e.jsx($,{tex:"N \\to \\infty"})," で解析接続値 ",e.jsx($,{tex:"\\zeta(s)"})," へ収束せず、 振動・発散し続けます。図中のひし形マーカーは級数和ではなく、",e.jsx($,{tex:"\\operatorname{Re}(s) > 1"})," から解析接続された ",e.jsx($,{tex:"\\zeta(s)"})," の近似点です。"]})})]})]})]}):e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"cpf-fn-bar",role:"group","aria-label":"表示する複素関数の選択",children:de.map(n=>e.jsx("button",{type:"button","aria-pressed":w===n.id,className:`cpf-chip-btn${w===n.id?" is-active":""}`,onClick:()=>He(n.id),children:e.jsx($,{tex:n.texLabel})},n.id))}),e.jsxs("div",{className:"cpf-plot-card",children:[e.jsxs("div",{className:"cpf-plot-caption-row",children:[e.jsxs("span",{className:"cpf-plot-heading",children:[e.jsx($,{tex:J.texLabel}),w==="zetaN"?e.jsxs(e.Fragment,{children:[" ","（",e.jsx($,{tex:`N = ${Y}`})," の有限和・整関数）"]}):null]}),e.jsxs("span",{className:"cpf-plot-note",children:["表示領域：",e.jsx($,{tex:`[-${b}, ${b}]^2`})]})]}),e.jsxs("div",{className:"cpf-dc-layout",children:[e.jsxs("div",{ref:l,className:"cpf-dc-stage",onPointerMove:Be,onPointerDown:Ke,role:"img","aria-label":`${J.shortLabel} の Domain Coloring 表示（範囲 −${b} から +${b}）。タップまたはマウス移動で複素座標と関数値を読み取れます`,children:[e.jsx("canvas",{ref:r,className:"cpf-dc-canvas"}),e.jsxs("svg",{className:"cpf-dc-overlay",viewBox:"0 0 400 400","aria-hidden":"true",children:[e.jsx("line",{x1:"0",y1:"200",x2:"400",y2:"200",stroke:"rgba(0,0,0,0.55)",strokeWidth:"2.4"}),e.jsx("line",{x1:"0",y1:"200",x2:"400",y2:"200",stroke:"rgba(255,255,255,0.75)",strokeWidth:"1"}),e.jsx("line",{x1:"200",y1:"0",x2:"200",y2:"400",stroke:"rgba(0,0,0,0.55)",strokeWidth:"2.4"}),e.jsx("line",{x1:"200",y1:"0",x2:"200",y2:"400",stroke:"rgba(255,255,255,0.75)",strokeWidth:"1"}),w==="log"&&e.jsxs("g",{children:[e.jsx("line",{x1:"0",y1:"200",x2:"200",y2:"200",stroke:"#FFFFFF",strokeWidth:"4.6",strokeOpacity:"0.9"}),e.jsx("line",{x1:"0",y1:"200",x2:"200",y2:"200",stroke:"#DC2626",strokeWidth:"3",strokeDasharray:"8,5"}),ee&&e.jsxs("g",{children:[e.jsx("rect",{x:"12",y:"209",width:"156",height:"22",rx:"4",fill:"var(--cpf-overlay-pill-bg)",stroke:"var(--cpf-pole)",strokeWidth:"1"}),e.jsx("text",{x:"90",y:"224",textAnchor:"middle",fontSize:"11.5",fontWeight:"700",fill:"var(--cpf-pole)",children:"負実軸の分岐切断 (−∞, 0]"})]})]}),w==="exp"&&ee&&b>=3.2&&e.jsx("g",{children:[Math.PI,-Math.PI].map(n=>{const s=Re(n);return e.jsxs("g",{children:[e.jsx("line",{x1:"0",y1:s,x2:"400",y2:s,stroke:"rgba(255,255,255,0.72)",strokeWidth:"1.2",strokeDasharray:"5,5"}),e.jsx("rect",{x:"206",y:s-11,width:"44",height:"18",rx:"3",fill:"var(--cpf-overlay-pill-bg)",stroke:"var(--cpf-overlay-pill-border)"}),e.jsx("text",{x:"228",y:s+2,textAnchor:"middle",fontSize:"11",fontWeight:"700",fill:"var(--cpf-overlay-pill-text)",children:n>0?"+iπ":"−iπ"})]},n)})}),w==="zetaN"&&(()=>{const n=ie(1);return n<0||n>400?null:e.jsxs("g",{children:[e.jsx("line",{x1:n,y1:"0",x2:n,y2:"400",stroke:"rgba(255,255,255,0.8)",strokeWidth:"1.5",strokeDasharray:"5,4"}),e.jsx("rect",{x:n-5.5,y:200-5.5,width:"11",height:"11",fill:"#FFFFFF",stroke:"#111827",strokeWidth:"2"}),ee&&e.jsxs("g",{children:[e.jsx("rect",{x:Math.min(252,n+9),y:"174",width:"136",height:"21",rx:"4",fill:"var(--cpf-overlay-pill-bg)",stroke:"var(--cpf-overlay-pill-border)"}),e.jsx("text",{x:Math.min(252,n+9)+68,y:"188",textAnchor:"middle",fontSize:"11",fontWeight:"700",fill:"var(--cpf-overlay-pill-text)",children:"s = 1（有限値・極なし）"})]})]})})(),w==="log"?e.jsxs("g",{children:[e.jsx("circle",{cx:"200",cy:"200",r:"6.5",fill:"#DC2626",stroke:"#FFFFFF",strokeWidth:"2"}),e.jsxs("g",{stroke:"#FFFFFF",strokeWidth:"1.8",strokeLinecap:"round",children:[e.jsx("line",{x1:"196.5",y1:"196.5",x2:"203.5",y2:"203.5"}),e.jsx("line",{x1:"203.5",y1:"196.5",x2:"196.5",y2:"203.5"})]})]}):w==="z"?e.jsx("circle",{cx:"200",cy:"200",r:"7",fill:"#111827",stroke:"#FFFFFF",strokeWidth:"2"}):e.jsxs("g",{children:[e.jsx("circle",{cx:"200",cy:"200",r:"4.5",fill:"#FFFFFF",stroke:"#111827",strokeWidth:"2"}),ee&&e.jsxs(e.Fragment,{children:[e.jsx("rect",{x:"208",y:"206",width:"40",height:"18",rx:"3",fill:"var(--cpf-overlay-pill-bg)",stroke:"var(--cpf-overlay-pill-border)"}),e.jsx("text",{x:"228",y:"219",textAnchor:"middle",fontSize:"10.5",fontWeight:"700",fill:"var(--cpf-overlay-pill-text)",children:"原点 0"})]})]}),ee&&w==="z"&&e.jsxs("g",{children:[e.jsx("rect",{x:"210",y:"175",width:"82",height:"20",rx:"4",fill:"var(--cpf-overlay-pill-bg)",stroke:"var(--cpf-overlay-pill-border)"}),e.jsx("text",{x:"251",y:"189",textAnchor:"middle",fontSize:"11",fontWeight:"700",fill:"var(--cpf-overlay-pill-text)",children:"原点 0（零点）"})]}),ee&&w==="z2m1"&&(()=>{const n=ie(1)-ie(-1)<64;return[-1,1].map(s=>{const z=ie(s);if(z<6||z>394)return null;const y=n&&s<0,D=y?145:171;return e.jsxs("g",{children:[y&&e.jsxs(e.Fragment,{children:[e.jsx("line",{x1:z,y1:D+20,x2:z,y2:"193",stroke:"rgba(0,0,0,0.65)",strokeWidth:"2.4"}),e.jsx("line",{x1:z,y1:D+20,x2:z,y2:"193",stroke:"#FFFFFF",strokeWidth:"1.2"})]}),e.jsx("circle",{cx:z,cy:"200",r:"7",fill:"#111827",stroke:"#FFFFFF",strokeWidth:"2"}),e.jsx("rect",{x:z-28,y:D,width:"56",height:"20",rx:"4",fill:"var(--cpf-overlay-pill-bg)",stroke:"var(--cpf-overlay-pill-border)"}),e.jsx("text",{x:z,y:D+14,textAnchor:"middle",fontSize:"11",fontWeight:"700",fill:"var(--cpf-overlay-pill-text)",children:s<0?"−1 零点":"+1 零点"})]},s)})})(),ee&&w==="log"&&(()=>{const n=ie(1);return n<6||n>394?null:e.jsxs("g",{children:[e.jsx("circle",{cx:n,cy:"200",r:"7",fill:"#111827",stroke:"#FFFFFF",strokeWidth:"2"}),e.jsx("rect",{x:Math.min(338,n-28),y:"171",width:"56",height:"20",rx:"4",fill:"var(--cpf-overlay-pill-bg)",stroke:"var(--cpf-overlay-pill-border)"}),e.jsx("text",{x:Math.min(338,n-28)+28,y:"185",textAnchor:"middle",fontSize:"11",fontWeight:"700",fill:"var(--cpf-overlay-pill-text)",children:"1（零点）"})]})})(),e.jsxs("g",{fontSize:"11.5",fontWeight:"700",children:[e.jsx("rect",{x:"336",y:"177",width:"58",height:"19",rx:"4",fill:"var(--cpf-overlay-pill-bg)"}),e.jsxs("text",{x:"365",y:"191",textAnchor:"middle",fill:"var(--cpf-overlay-pill-text)",children:["Re +",b]}),e.jsx("rect",{x:"6",y:"177",width:"58",height:"19",rx:"4",fill:"var(--cpf-overlay-pill-bg)"}),e.jsxs("text",{x:"35",y:"191",textAnchor:"middle",fill:"var(--cpf-overlay-pill-text)",children:["Re −",b]}),e.jsx("rect",{x:"206",y:"6",width:"56",height:"19",rx:"4",fill:"var(--cpf-overlay-pill-bg)"}),e.jsxs("text",{x:"234",y:"20",textAnchor:"middle",fill:"var(--cpf-overlay-pill-text)",children:["Im +",b]}),e.jsx("rect",{x:"206",y:"375",width:"56",height:"19",rx:"4",fill:"var(--cpf-overlay-pill-bg)"}),e.jsxs("text",{x:"234",y:"389",textAnchor:"middle",fill:"var(--cpf-overlay-pill-text)",children:["Im −",b]})]}),M.inView&&(()=>{const n=ie(M.clampedX),s=Re(M.clampedY);return e.jsxs("g",{children:[e.jsx("line",{x1:n-14,y1:s,x2:n+14,y2:s,stroke:"#000000",strokeWidth:"3"}),e.jsx("line",{x1:n,y1:s-14,x2:n,y2:s+14,stroke:"#000000",strokeWidth:"3"}),e.jsx("line",{x1:n-14,y1:s,x2:n+14,y2:s,stroke:"#FFFFFF",strokeWidth:"1.5"}),e.jsx("line",{x1:n,y1:s-14,x2:n,y2:s+14,stroke:"#FFFFFF",strokeWidth:"1.5"}),e.jsx("circle",{cx:n,cy:s,r:"5.5",fill:"none",stroke:"#000000",strokeWidth:"3"}),e.jsx("circle",{cx:n,cy:s,r:"5.5",fill:"none",stroke:"#FFFFFF",strokeWidth:"1.5"})]})})()]})]}),e.jsxs("div",{className:"cpf-dc-hint-row",children:[e.jsx("span",{children:he?"読み取り点を固定中（図上の別位置をタップ／クリックで移動）":"図上をホバーまたはタップして座標と値を読み取れます"}),he&&e.jsx("button",{type:"button",className:"cpf-chip-btn is-sm",onClick:()=>fe(!1),children:"固定を解除"})]})]}),e.jsxs("div",{className:"cpf-hue-legend","aria-label":"位相代表角と色相の対応",children:[e.jsxs("div",{className:"cpf-hue-legend-title",children:["色相用の位相代表角 ",e.jsx($,{tex:"\\theta \\in (-\\pi, \\pi]"}),"（負の実軸上は ",e.jsx($,{tex:"\\theta = \\pi"}),"；本書の主値 ",e.jsx($,{tex:"\\operatorname{Arg}"})," は負の実軸を除き ",e.jsx($,{tex:"(-\\pi, \\pi)"}),"）"]}),e.jsx("div",{className:"cpf-hue-bar",role:"img","aria-label":"マイナスπ極限がシアン、マイナスπ/2が青紫、0が赤、プラスπ/2が黄緑、プラスπ（負実軸）がシアンに対応する色相バー"}),e.jsxs("div",{className:"cpf-hue-ticks",children:[e.jsx("span",{children:"−π+0"}),e.jsx("span",{children:"−π/2"}),e.jsx("span",{children:"0（正実軸）"}),e.jsx("span",{children:"+π/2"}),e.jsx("span",{children:"+π（負実軸）"})]})]}),e.jsxs("div",{className:"cpf-legend","aria-label":"Domain Coloring 記号凡例",children:[e.jsxs("span",{className:"cpf-legend-item",children:[e.jsx("span",{className:"cpf-swatch cpf-swatch-origin","aria-hidden":"true"}),e.jsxs("span",{children:["白丸：原点 ",e.jsx($,{tex:"0"})]})]}),e.jsxs("span",{className:"cpf-legend-item",children:[e.jsx("span",{className:"cpf-swatch cpf-swatch-zero","aria-hidden":"true"}),e.jsxs("span",{children:["黒・暗部：",e.jsx($,{tex:"\\lvert f\\rvert \\to 0"}),"（零点・零点付近）"]})]}),e.jsxs("span",{className:"cpf-legend-item",children:[e.jsx("span",{className:"cpf-swatch cpf-swatch-high","aria-hidden":"true"}),e.jsxs("span",{children:["白・明部：",e.jsx($,{tex:"\\lvert f\\rvert \\to \\infty"}),"（増大）"]})]}),e.jsxs("span",{className:"cpf-legend-item",children:[e.jsx("span",{className:"cpf-swatch cpf-swatch-contour","aria-hidden":"true"}),e.jsxs("span",{children:["等高線：",e.jsx($,{tex:"\\lvert f\\rvert = 2^k"})]})]}),e.jsxs("span",{className:"cpf-legend-item",children:[e.jsx("span",{className:"cpf-swatch cpf-swatch-cut","aria-hidden":"true"}),e.jsx("span",{children:"赤破線：負実軸の分岐切断"})]}),e.jsxs("span",{className:"cpf-legend-item",children:[e.jsx("span",{className:"cpf-swatch cpf-swatch-invalid","aria-hidden":"true"}),e.jsx("span",{children:"市松：定義域外・無効値"})]}),e.jsxs("span",{className:"cpf-legend-item",children:[e.jsx("span",{className:"cpf-swatch cpf-swatch-overflow","aria-hidden":"true"}),e.jsxs("span",{children:["白斜線：超過（",e.jsx($,{tex:"\\lvert f\\rvert > 10^{12}"}),"）"]})]})]})]}),e.jsxs("div",{className:"cpf-bottom-grid",children:[e.jsxs("div",{className:"cpf-card",children:[e.jsx("h5",{className:"cpf-card-title",children:"表示・ズーム・注目点"}),e.jsxs("div",{className:"cpf-control-group",children:[e.jsx("span",{className:"cpf-group-label",children:"表示範囲（ズーム）"}),e.jsx("div",{className:"cpf-preset-row",role:"group","aria-label":"表示範囲のズーム選択",children:Oe.map(n=>e.jsxs("button",{type:"button",className:`cpf-chip-btn is-sm${b===n?" is-active":""}`,onClick:()=>Z(n),children:["[−",n,", ",n,"]²"]},n))})]}),w==="zetaN"&&e.jsxs("div",{className:"cpf-slider-block",children:[e.jsxs("label",{className:"cpf-slider-label",htmlFor:`${t}-dc-n`,children:[e.jsxs("span",{children:["有限和の項数 ",e.jsx($,{tex:"N"}),"（",e.jsx($,{tex:"\\zeta_N(s) = \\sum_{n=1}^{N} n^{-s}"}),"）"]}),e.jsxs("span",{className:"cpf-mono",children:["N = ",Y]})]}),e.jsx("input",{id:`${t}-dc-n`,className:"cpf-slider",type:"range",min:2,max:80,step:1,value:Y,onChange:n=>Q(Number(n.target.value))}),e.jsx("div",{className:"cpf-preset-row",children:tn.map(n=>e.jsxs("button",{type:"button",className:`cpf-chip-btn is-sm${Y===n?" is-active":""}`,onClick:()=>Q(n),children:["N = ",n]},n))})]}),e.jsxs("div",{className:"cpf-control-group",children:[e.jsx("span",{className:"cpf-group-label",children:"注目点へジャンプ（タップ／キーボード対応）"}),e.jsx("div",{className:"cpf-preset-row",children:J.samples.map(n=>e.jsx("button",{type:"button",className:"cpf-chip-btn is-sm",onClick:()=>{if(me({x:n.x,y:n.y}),fe(!0),Math.max(Math.abs(n.x),Math.abs(n.y))>b){const s=Oe.find(z=>z>=Math.max(Math.abs(n.x),Math.abs(n.y))+.5)??10;Z(s)}},children:n.label},n.label))})]}),e.jsxs("div",{className:"cpf-toggles",children:[e.jsxs("label",{className:"cpf-toggle-row",children:[e.jsx("input",{type:"checkbox",checked:ae,onChange:n=>Xe(n.target.checked)}),e.jsxs("span",{children:["絶対値の等高線（",e.jsx($,{tex:"\\lvert f\\rvert = 2^k"}),"）を表示"]})]}),e.jsxs("label",{className:"cpf-toggle-row",children:[e.jsx("input",{type:"checkbox",checked:pe,onChange:n=>Ve(n.target.checked)}),e.jsxs("span",{children:["等位相線（位相代表角 ",e.jsx($,{tex:"\\theta = \\frac{\\pi k}{4}"}),"、",e.jsx($,{tex:"\\theta \\in (-\\pi, \\pi]"}),"）を重ねる"]})]}),e.jsxs("label",{className:"cpf-toggle-row",children:[e.jsx("input",{type:"checkbox",checked:ee,onChange:n=>Ze(n.target.checked)}),e.jsx("span",{children:"零点・分岐切断・基準点の注記を表示"})]})]})]}),e.jsxs("div",{className:"cpf-card",children:[e.jsxs("h5",{className:"cpf-card-title",children:["カーソル／タップ読み取り（",e.jsx($,{tex:J.varName})," 平面）"]}),e.jsxs("dl",{className:"cpf-readout-list",children:[e.jsxs("div",{className:"cpf-readout-row",children:[e.jsxs("dt",{className:"cpf-readout-key",children:["入力座標 ",e.jsx($,{tex:J.varName})]}),e.jsx("dd",{className:"cpf-readout-val",children:se(B.x,B.y,3)})]}),e.jsxs("div",{className:"cpf-readout-row",children:[e.jsx("dt",{className:"cpf-readout-key",children:"点の状態"}),e.jsx("dd",{className:`cpf-readout-val ${M.res.status==="branch-cut"||M.res.status==="branch-point"||M.res.status==="undefined"?"is-pole":M.res.status==="zero"||M.res.status==="near-zero"?"is-accent":M.res.status==="overflow"?"is-amber":"is-teal"}`,children:M.res.status==="zero"?"零点（f = 0）":M.res.status==="near-zero"?"零点付近（|f| < 10⁻¹²）":M.res.status==="branch-point"?"原点（分岐点・定義域外）":M.res.status==="branch-cut"?"負実軸の分岐切断上（定義域外）":M.res.status==="overflow"?"オーバーフロー（|f| > 10¹²）":M.res.status==="undefined"?"未定義（無効値）":w==="zetaN"&&Math.abs(B.x-1)<.03&&Math.abs(B.y)<.03?"正則点（s = 1 でも有限値・極なし）":"正則点（通常値）"})]}),e.jsxs("div",{className:"cpf-readout-row",children:[e.jsxs("dt",{className:"cpf-readout-key",children:["関数値 ",e.jsx($,{tex:`f(${J.varName})`})]}),e.jsx("dd",{className:"cpf-readout-val is-accent",children:M.res.value!==null?se(M.res.value.re,M.res.value.im,4,M.res.status!=="near-zero"):M.res.status==="overflow"?"計算範囲超過（> 10¹²）":"未定義"})]}),e.jsxs("div",{className:"cpf-readout-row",children:[e.jsxs("dt",{className:"cpf-readout-key",children:["絶対値 ",e.jsx($,{tex:`\\lvert f(${J.varName})\\rvert`})]}),e.jsx("dd",{className:"cpf-readout-val",children:M.res.abs!==null?ne(M.res.abs,4):"—"})]}),e.jsxs("div",{className:"cpf-readout-row",children:[e.jsxs("dt",{className:"cpf-readout-key",children:["位相代表角 ",e.jsx($,{tex:"\\theta \\in (-\\pi, \\pi]"})]}),e.jsx("dd",{className:"cpf-readout-val",children:M.res.phaseRep!==null?e.jsxs(e.Fragment,{children:[e.jsx("span",{style:{display:"inline-block",width:10,height:10,borderRadius:"50%",marginRight:6,verticalAlign:"middle",backgroundColor:`hsl(${je(M.res.phaseRep).toFixed(0)}, 86%, 50%)`,border:"1px solid var(--border)"},"aria-hidden":"true"}),Ne(M.res.phaseRep),M.res.isNegativeRealValue?"（負実軸：θ = π）":""]}):M.res.status==="zero"?"零点のため不定":"—"})]}),M.res.branchLimits&&e.jsxs("div",{className:"cpf-readout-row",children:[e.jsx("dt",{className:"cpf-readout-key",children:"切断上下からの極限"}),e.jsxs("dd",{className:"cpf-readout-val is-pole",children:["上側：",se(M.res.branchLimits.realPart,M.res.branchLimits.upperIm,3)," ","／ 下側：",se(M.res.branchLimits.realPart,M.res.branchLimits.lowerIm,3)]})]})]}),e.jsxs("div",{className:`cpf-insight-box${w==="log"?" is-warn":""}`,children:[w==="z"&&e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"観察ポイント："}),"原点 ",e.jsx($,{tex:"z = 0"})," の周囲を反時計回りに 1 周すると、色相が赤→黄→緑→シアン→青→マゼンタ→赤とちょうど 1 周します。これが「1位の零点」の基本模様です。"]}),w==="z2m1"&&e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"観察ポイント："}),"2つの零点 ",e.jsx($,{tex:"z = \\pm 1"})," の各周囲では色が 1 周し、両者を大きく囲む外側の円周上では ",e.jsx($,{tex:"z^2"})," が支配的なため色が 2 周します。"]}),w==="exp"&&e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"観察ポイント："}),e.jsx($,{tex:"e^z = e^x(\\cos y + i\\sin y)"})," はどこにも零点（黒い点）を持たず、 縦方向に周期 ",e.jsx($,{tex:"2\\pi"})," で同じ色が繰り返され、左へ行くほど暗く右へ行くほど明るくなります。"]}),w==="log"&&e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"観察ポイント（分岐切断）："}),"主値 ",e.jsx($,{tex:"\\operatorname{Log} z"})," はスリット平面"," ",e.jsx($,{tex:"\\mathbb{C} \\setminus (-\\infty, 0]"})," 上で正則です。 負の実軸を上からまたぐと虚部が ",e.jsx($,{tex:"+\\pi"})," から"," ",e.jsx($,{tex:"-\\pi"})," へ ",e.jsx($,{tex:"2\\pi"})," だけ跳ぶため、色相の鋭い不連続線（分岐切断）が現れます。"]}),w==="zetaN"&&e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"重要（有限和に極はない）："}),"有限和 ",e.jsx($,{tex:"\\zeta_N(s) = \\sum_{n=1}^{N} n^{-s}"})," は整関数の有限和なので"," ",e.jsx($,{tex:"\\mathbb{C}"})," 全平面で正則な",e.jsx("strong",{children:"整関数"}),"であり、",e.jsx($,{tex:"s = 1"})," にも極を持ちません（有限値 ",e.jsx($,{tex:"H_N = \\sum_{n=1}^{N} 1/n"})," をとります）。 部分和の極限 ",e.jsx($,{tex:"\\lim_{N \\to \\infty} \\zeta_N(s)"})," は"," ",e.jsx($,{tex:"\\operatorname{Re}(s) > 1"})," のみで ",e.jsx($,{tex:"\\zeta(s)"})," を与え、 その正則関数を解析接続して初めて ",e.jsx($,{tex:"s = 1"})," の極が見えます。"]})]})]})]})]}),e.jsxs("p",{className:"cpf-disclaimer",children:["※ 本図解が表示する有限部分和・解析接続値の数値近似（オイラー・マクローリン公式：補正の分割点はスライダーの項数"," ",e.jsx($,{tex:"N"})," とは別の固定値 ",e.jsx($,{tex:"40"}),"、ベルヌーイ数 ",e.jsx($,{tex:"B_{16}"})," まで）・色分け描画は直感的理解のための数値実験であり、厳密な数学的証明を代替しません。 複素対数の枝と複素べきの性質は本文の定理 6.4 および命題 6.3 に、",e.jsx($,{tex:"\\zeta(s)"})," の解析接続の厳密な証明は後の章に拠ります。"]})]})}const bn=`# 第<!--chnum:complex-powers-->6<!--/chnum-->章 虚数の次元へ漕ぎ出す——複素微分・べき級数と「波」を生む複素べき$n^{-s}$

<!--ch:zeta-euler..zeta-wall-->[第4章](./ch04-zeta-and-euler-product.md)〜[第5章](./ch05-log-derivative-and-real-wall.md)<!--/ch-->で私たちは、実変数$s > 1$のゼータ関数$\\zeta(s) = \\sum_{n=1}^\\infty n^{-s}$がオイラー積によって素数の掛け算を映し出し、$\\zeta(2) = \\frac{\\pi^2}{6}$のような特殊値を与えることを見た。しかし<!--ref:zeta-wall#sec-5-4|第{n}章 §{n}.4-->[第5章 §5.4](./ch05-log-derivative-and-real-wall.md#sec-5-4)<!--/ref-->の最後に確かめたとおり、ここまでの実軸上の手順だけでは先へ進めない**2つの限界**があった。

第1の限界は、いま得た$s \\to 1+$という一つの重み付き平均の極限だけでは比$\\frac{\\psi(x)}{x}$の個々の振動を排除できず、また固定した実数$s > 1$の重み$n^{-s}$は正の単調減少列としてすべての項を同じ向きに足し合わせるため、そのままでは誤差$\\psi(x) - x$の振動成分を直接取り出しにくいことであった。実際、たとえば$n = 2, 4$の2項をとると、実軸上では$2^{-\\sigma} + 4^{-\\sigma}$と正の数が並ぶだけだが、虚部$t = \\frac{\\pi}{\\log 2}$を乗せて$s = \\sigma + it$へずらせば、項の符号が反転・回転して互いに打ち消し合う成分が現れる。第2の限界は、1次元の実直線上では$s = 1$の発散が左右を分断するうえ、実軸上で単に滑らか（$C^\\infty$級）という条件だけを課したのでは、$s > 1$の値を変えずに$s < 1$側を書き換えた**無数の延長**が作れてしまい、延長を一意に定められないことであった。

変数$s$を**複素数$s = \\sigma + it\\ (\\sigma, t \\in \\mathbb{R})$の2次元平面**へ広げると、$n^{-s} = n^{-\\sigma} e^{-it\\log n}$に虚部$t$による**回転（波）**が宿る。また平面上では実軸の$s = 1$を回り込む道が描けるものの、迂回路があるだけでは元の級数が収束しない領域へ関数を延ばせるとは限らない。特定の表示式に頼らず複素関数を領域上の局所的な微分可能性（正則性）で捉えるという、リーマンが1851年の学位論文（[\`[Rie1851]\`](../references/bibliography.md#bib-rie1851)）で打ち出した視点に立つことで、初めて延長の存在と一意性を厳密に問えるようになる。

本章から始まる第II部（<!--ch:complex-powers..infinite-products-->[第6章](./ch06-holomorphic-and-complex-powers.md)〜[第11章](./ch11-infinite-products-and-sine.md)<!--/ch-->）では、大学初年次の微分積分学・線形代数・集合と位相だけを出発点として、複素解析の基礎を一から組み上げる。本章ではまず複素微分とコーシー＝リーマンの方程式を確立し、べき級数から複素指数関数・オイラーの公式を厳密に定義して、複素対数の枝の扱いと複素べき$n^{-s} = n^{-\\sigma}e^{-it\\log n}$が虚部によって「波」を生む仕組みを確かめる。その上で、後の章へかけて$\\zeta(s)$をまず$\\operatorname{Re}(s) > 0$（$s = 1$の単純極を除く）へ一意に延長し、実数$t \\ne 0$での$\\zeta(1 + it) \\ne 0$へ迫る舞台を整えていく。

---

<a id="sec-6-1"></a>
## §6.1 複素平面の領域と複素微分——全方向からの極限が一致する条件

::: prereq
### 定義 2.4（漸近記号） | <!--ref:arithmetic-abel#def-2-4|第{n}章 §{n}.3 定義 {n}.4-->[第2章 §2.3 定義 2.4](./ch02-arithmetic-and-abel-summation.md#def-2-4)<!--/ref-->
十分大きい変数または指定された極限点の近傍におけるランダウの記号$O(\\cdot), o(\\cdot)$の定義。本節では$h \\to 0$における$o(\\lvert h\\rvert)$の記法を用いる。
:::

複素平面$\\mathbb{C} = \\{x + iy : x, y \\in \\mathbb{R}\\}$をユークリッド距離$\\lvert z_1 - z_2\\rvert$を備えた距離空間とみなし、まずは関数の舞台となる開集合・連結性・領域という言葉を正確に揃えておこう。たとえば閉円板$\\{z \\in \\mathbb{C} : \\lvert z\\rvert \\le 1\\}$では境界点$z = 1$から外側へ近づく余地がなくなり、また互いに交わらない2つの円板の合併$\\{z : \\lvert z + 2\\rvert < 1\\} \\cup \\{z : \\lvert z - 2\\rvert < 1\\}$では左側で値$0$・右側で値$1$と選んでもどこでも局所的には定数で微分が$0$になるため、全体の振る舞いを1つに繋げない。こうした不便を避けるために「開いていて、ひとつながり」である領域を定義する。

<a id="def-6-1"></a>
> **定義 6.1（開円板・開集合・領域）**
> 1. 中心$z_0 \\in \\mathbb{C}$、半径$r > 0$の**開円板**（open disk）および**閉円板**（closed disk）をそれぞれ
>
>    $$
>    \\begin{aligned}
>    D(z_0, r) &:= \\{z \\in \\mathbb{C} : \\lvert z - z_0\\rvert < r\\}, \\\\
>    \\overline{D(z_0, r)} &:= \\{z \\in \\mathbb{C} : \\lvert z - z_0\\rvert \\le r\\}
>    \\end{aligned}
>    $$
>
>    と定める。
> 2. 部分集合$\\Omega \\subset \\mathbb{C}$の各点$z_0 \\in \\Omega$に対して、ある半径$r > 0$が存在して$D(z_0, r) \\subset \\Omega$となるとき、$\\Omega$を**開集合**（open set）という。
> 3. 空でない開集合$\\Omega \\subset \\mathbb{C}$が**連結**（connected）であるとは、$\\Omega = U \\cup V$、$U \\cap V = \\emptyset$を満たす2つの開集合$U, V \\subset \\mathbb{C}$が存在するならば必ず$U = \\emptyset$または$V = \\emptyset$となることをいう。空でない連結開集合$\\Omega \\subset \\mathbb{C}$を**領域**（domain）という<!--mn:mn-6-1-->。
>
> ::: margin mn-6-1 | 用語の補足 | 領域
> 一般の位相空間論で単に「領域（region）」というときは連結な集合や開集合全般を指すこともありますが、複素解析の本書では標準的な慣例に従い、**空でない連結開集合**を「領域」と定義します。
>
> 連結性のおかげで、領域の内部で局所的に決まった性質を連鎖的に全体へ波及させることができます（後の<!--ref:complex-powers#prop-6-1|命題 {n}.1-->[命題 6.1](#prop-6-1)<!--/ref-->や<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）。
> :::

空でない連結開集合（領域）が複素解析で扱いやすい理由の1つは、$\\Omega$内の任意の2点を$\\Omega$からはみ出さない有限本の折れ線で結べるという幾何学的性質にある。まずこれを位相の基礎だけから証明しておこう。

<a id="lem-6-1"></a>
> **補題 6.1（領域の折れ線連結性）**
> 領域$\\Omega \\subset \\mathbb{C}$の任意の2点$a, b \\in \\Omega$に対して、$\\Omega$内に完全に含まれる有限本の線分の連結（**折れ線**、polygonal path）であって始点が$a$、終点が$b$であるものが存在する。さらに各線分を実軸または虚軸に平行な線分だけから選ぶこともできる。

**証明.** 始点$a \\in \\Omega$を固定し、$\\Omega$内の点であって$a$から実軸または虚軸に平行な線分のみからなる$\\Omega$内の折れ線で到達できる点全体の集合を$U$とおき、その補集合を$V := \\Omega \\setminus U$とおく。$a$自身は長さ$0$の折れ線で到達できるため$a \\in U$、すなわち$U \\ne \\emptyset$である。

ここで$U$と$V$がともに開集合であることを示そう。任意の点$z_0 \\in \\Omega$をとると、$\\Omega$が開集合ゆえ、ある$r > 0$に対して$D(z_0, r) \\subset \\Omega$が成り立つ。開円板$D(z_0, r)$内の任意の点$z = x + iy$と中心$z_0 = x_0 + iy_0$に対して、中間点$w := x + iy_0$とおけば、
$$
\\lvert w - z_0\\rvert = \\lvert x - x_0\\rvert \\le \\lvert z - z_0\\rvert < r
$$
となるため$w \\in D(z_0, r) \\subset \\Omega$である。しかも$D(z_0, r)$の凸性より、水平線分$[z_0, w]$と垂直線分$[w, z]$はともに$D(z_0, r) \\subset \\Omega$に含まれる<!--mn:mn-6-2-->。

::: margin mn-6-2 | 幾何学的確認 | 水平線分$[z_0, w]$と垂直線分$[w, z]$はともに$D(z_0, r) \\subset \\Omega$に含まれる
$z_0, w$は円板$D(z_0, r)$に属するので、$t \\in [0, 1]$に対し$\\lvert (1-t)z_0 + tw - z_0\\rvert = t\\lvert w - z_0\\rvert < r$となり$[z_0, w] \\subset D(z_0, r)$です。

同様に$[w, z]$上の点$w + t(z - w) = x + i\\bigl((1-t)y_0 + ty\\bigr)$についても、$\\lvert x - x_0\\rvert^2 + \\bigl((1-t)y_0 + ty - y_0\\bigr)^2 = (x-x_0)^2 + t^2(y-y_0)^2 \\le \\lvert z - z_0\\rvert^2 < r^2$ゆえ$[w, z] \\subset D(z_0, r)$となります。
:::

したがって、もし$z_0 \\in U$ならば、$a$から$z_0$への折れ線の後ろに$[z_0, w]$と$[w, z]$を繋ぐことで$z \\in U$となり、$D(z_0, r) \\subset U$、すなわち$U$は開集合である。一方、もし$z_0 \\in V$のとき$D(z_0, r)$内に$z \\in U$なる点があったと仮定すると、$a$から$z$への折れ線の後ろに$[z, w]$と$[w, z_0]$を繋ぐことで$z_0 \\in U$となってしまい矛盾する。よって$D(z_0, r) \\subset V$、すなわち$V$も開集合である。

以上により$\\Omega = U \\cup V$、$U \\cap V = \\emptyset$かつ$U, V$は開集合であり、$a \\in U \\ne \\emptyset$である。$\\Omega$は連結であるから$V = \\emptyset$、すなわち$U = \\Omega$が従う。$\\blacksquare$

---

いよいよ複素解析の主役である「複素微分」と「正則関数」を定義する。見かけは実数の微分の定義とそっくりだが、複素平面の上では$h \\to 0$の近づき方が「右から・左から」の2方向だけでなく**360度あらゆる方向（さらには渦を巻く曲線に沿って）**に広がっている点が決定的な違いを生む。

<a id="def-6-2"></a>
> **定義 6.2（複素微分可能性・正則関数・整関数）**
> 開集合$\\Omega \\subset \\mathbb{C}$上で定義された複素数値関数$f\\colon \\Omega \\to \\mathbb{C}$を考える。
>
> 1. 点$z_0 \\in \\Omega$において、極限
>
>    $$
>    f'(z_0) := \\lim_{h \\to 0} \\frac{f(z_0 + h) - f(z_0)}{h} \\qquad (h \\in \\mathbb{C} \\setminus \\{0\\},\\ z_0 + h \\in \\Omega)
>    $$
>
>    が有限の複素数として存在するとき、$f$は$z_0$で**複素微分可能**（complex differentiable）であるといい、極限値$f'(z_0)$を$z_0$における$f$の**微分係数**（derivative）という。
> 2. $f$が開集合$\\Omega$のすべての点$z_0 \\in \\Omega$で複素微分可能であるとき、$f$は$\\Omega$上で**正則**（holomorphic）であるといい、$\\Omega$上の**正則関数**（holomorphic function）という<!--mn:mn-6-3-->。とくに$\\Omega = \\mathbb{C}$全域で正則な関数を**整関数**（entire function）という。
>
> ::: margin mn-6-3 | 用語の整理 | $\\Omega$上の正則関数
> 1点$z_0$だけで複素微分可能でも、その周囲で複素微分可能でなければ正則とは呼びません（直後の例 $f(z) = \\lvert z\\rvert^2$ 参照）。ある開集合$\\Omega$の**すべての点**で複素微分可能であることが「正則」の条件です。
>
> なお、文脈によっては「$z_0$で正則」を「$z_0$のある開近傍で正則」という意味で使うこともあります。また本書では実数や多項式と同じく$\\frac{df}{dz}$の記法も併用します。
> :::

定義から直ちに分かる基本性質を確認しておこう。$f$が$z_0$で複素微分可能であることは、ある複素数$c = f'(z_0) \\in \\mathbb{C}$と$\\lim_{h \\to 0}\\eta(h) = 0$を満たす関数$\\eta$が存在して、$z_0$の十分小さな近傍で
$$
\\begin{aligned}
f(z_0 + h) &= f(z_0) + c h + \\eta(h) h \\\\
&\\qquad \\bigl(\\text{すなわち } f(z_0 + h) = f(z_0) + c h + o(\\lvert h\\rvert)\\bigr)
\\end{aligned}
$$
が成り立つことと同値である。この式で$h \\to 0$とすれば$f(z_0 + h) \\to f(z_0)$となるから、**複素微分可能な関数は必ず連続である**。さらに実微分と同様の差商の計算により、次の微分法則が成り立つ：

- **線形性・積・逆数・商の微分法則**：$f, g$が$z_0$で複素微分可能ならば、極限の線形性より$\\alpha f + \\beta g\\ (\\alpha, \\beta \\in \\mathbb{C})$も$z_0$で複素微分可能で$(\\alpha f + \\beta g)'(z_0) = \\alpha f'(z_0) + \\beta g'(z_0)$が成り立つ。積$fg$についても、$g$の$z_0$での連続性$\\lim_{h \\to 0}g(z_0 + h) = g(z_0)$を用いると
  $$
  \\begin{aligned}
  \\frac{f(z_0 + h)g(z_0 + h) - f(z_0)g(z_0)}{h}
  &= \\frac{f(z_0 + h) - f(z_0)}{h}\\,g(z_0 + h) \\\\
  &\\qquad + f(z_0)\\frac{g(z_0 + h) - g(z_0)}{h} \\\\
  &\\xrightarrow{h \\to 0} f'(z_0)g(z_0) + f(z_0)g'(z_0)
  \\end{aligned}
  $$
  となり、$(fg)'(z_0) = f'(z_0)g(z_0) + f(z_0)g'(z_0)$を得る。さらに$g(z_0) \\ne 0$ならば、$g$の連続性より$z_0$の十分小さな近傍で$g(z_0 + h) \\ne 0$であり、逆数$1/g$の差商は
  $$
  \\begin{aligned}
  \\frac{\\frac{1}{g(z_0 + h)} - \\frac{1}{g(z_0)}}{h}
  &= -\\frac{g(z_0 + h) - g(z_0)}{h}\\cdot\\frac{1}{g(z_0 + h)g(z_0)} \\\\
  &\\xrightarrow{h \\to 0} -\\frac{g'(z_0)}{g(z_0)^2}
  \\end{aligned}
  $$
  となるから$(1/g)'(z_0) = -\\frac{g'(z_0)}{g(z_0)^2}$である。これに積の微分法則を合わせれば$f/g = f \\cdot (1/g)$も$z_0$で複素微分可能であり、$(f/g)'(z_0) = \\frac{f'(z_0)g(z_0) - f(z_0)g'(z_0)}{g(z_0)^2}$を満たす。とくにすべての多項式は整関数、すべての有理関数は分母の零点を除いた開集合上で正則である。
- **合成関数の微分法則（連鎖律）**：$f\\colon \\Omega \\to \\mathbb{C}$が$z_0 \\in \\Omega$で複素微分可能、$g\\colon U \\to \\mathbb{C}$が$f(\\Omega) \\subset U$を満たし$w_0 = f(z_0)$で複素微分可能ならば、合成関数$g \\circ f$は$z_0$で複素微分可能で$(g \\circ f)'(z_0) = g'\\bigl(f(z_0)\\bigr)f'(z_0)$を満たす。実際、$k(h) := f(z_0 + h) - f(z_0)$とおくと$\\lim_{h\\to 0}k(h) = 0$であり、$g(w_0 + k) - g(w_0) = \\bigl(g'(w_0) + \\eta_g(k)\\bigr)k$（$\\eta_g(0) := 0$と定めれば$\\lim_{k\\to 0}\\eta_g(k) = 0$）が$k = 0$の場合も含めて成立するため、$h \\ne 0$に対して
  $$
  \\begin{aligned}
  \\frac{g(f(z_0 + h)) - g(f(z_0))}{h}
  &= \\bigl(g'(w_0) + \\eta_g(k(h))\\bigr)\\frac{f(z_0 + h) - f(z_0)}{h} \\\\
  &\\xrightarrow{h \\to 0} g'(w_0)f'(z_0)
  \\end{aligned}
  $$
  となる（$k(h) = 0$となり得る点でも$k(h)$で割らずにそのまま扱える）。

ここで、複素微分可能性が実関数の微分可能性と比べていかに厳しい条件であるかを、2つの身近な具体例で体感しよう。

1. **共役写像$f(z) = \\overline{z}$はどの点でも複素微分可能でない**

   点$z_0 \\in \\mathbb{C}$を任意にとる。実数$t \\in \\mathbb{R} \\setminus \\{0\\}$に対して$h = t$（実軸方向）から$0$へ近づけると$\\frac{\\overline{z_0 + t} - \\overline{z_0}}{t} = \\frac{t}{t} = 1$となる。一方、$h = it$（虚軸方向）から$0$へ近づけると$\\frac{\\overline{z_0 + it} - \\overline{z_0}}{it} = \\frac{-it}{it} = -1$となる。$1 \\ne -1$であるから極限は存在しない。
2. **絶対値の2乗$f(z) = \\lvert z\\rvert^2 = z\\overline{z}$は$z_0 = 0$でのみ複素微分可能で、どこでも正則でない**

   $z_0 = 0$では$\\frac{\\lvert h\\rvert^2 - 0}{h} = \\overline{h} \\xrightarrow{h \\to 0} 0$なので$f'(0) = 0$である。しかし$z_0 \\ne 0$では、$\\frac{\\lvert z_0 + h\\rvert^2 - \\lvert z_0\\rvert^2}{h} = \\overline{z_0} + \\overline{h} + z_0\\frac{\\overline{h}}{h}$となり、$h = t \\to 0$で$\\overline{z_0} + z_0$、$h = it \\to 0$で$\\overline{z_0} - z_0$へ近づくため、$z_0 \\ne 0$では極限が存在しない。したがって$f(z) = \\lvert z\\rvert^2$は空でないどの開集合上でも正則ではない。

---

<a id="sec-6-2"></a>
## §6.2 コーシー＝リーマンの方程式——正則性を偏微分で捉える

::: prereq
### 定義 6.1（開円板・開集合・領域） | <!--ref:complex-powers#def-6-1|第{n}章 §{n}.1 定義 {n}.1-->[第6章 §6.1 定義 6.1](#def-6-1)<!--/ref-->
開円板・開集合および空でない連結開集合としての領域の定義。

### 補題 6.1（領域の折れ線連結性） | <!--ref:complex-powers#lem-6-1|第{n}章 §{n}.1 補題 {n}.1-->[第6章 §6.1 補題 6.1](#lem-6-1)<!--/ref-->
領域内の任意の2点が実軸・虚軸に平行な折れ線で結べること。

### 定義 6.2（複素微分可能性と正則関数） | <!--ref:complex-powers#def-6-2|第{n}章 §{n}.1 定義 {n}.2-->[第6章 §6.1 定義 6.2](#def-6-2)<!--/ref-->
複素微分可能性、開集合上の正則関数、整関数、および微分法則。
:::

実座標$(x, y)$で書けば$\\overline{z} = x - iy$も$\\lvert z\\rvert^2 = x^2 + y^2$も無限回微分可能な滑らかさを持っているのに、どちらも空でない開集合で正則にはならない。その理由は、複素微分が**「1次近似が複素数$f'(z_0)$の掛け算$h \\mapsto f'(z_0)h$になること」**を要求しているからである。$f'(z_0) \\ne 0$のときこの複素数倍は拡大と回転のみの相似変換（向きを保つ等角な線形写像）となり、$f'(z_0) = 0$のときは零写像となる。

ただし偏微分係数と「1次近似が定まること」の間には1つ落とし穴がある。たとえば原点で$0$、それ以外で$f(x + iy) := \\frac{xy}{x^2 + y^2}$と定めると、$x$軸上と$y$軸上では恒等的に$0$ゆえ$(0, 0)$での実部・虚部の4つの偏微分係数はすべて$0$となり、複素微分可能なら成り立つ偏微分の等式（直後のコーシー＝リーマンの方程式）は満たしている。しかし斜めの直線$y = x$に沿って近づくと$f(x + ix) = \\frac{1}{2}$のまま$0$へ収束せず、原点で連続ですらない。したがって偏微分の関係式だけでなく、$\\mathbb{R}^2$上の線形写像による1次近似（全微分可能性）そのものを条件に含めておく必要がある。この幾何学的条件を実部$u(x, y)$と虚部$v(x, y)$で書き下したものが、次の基本定理である。

<a id="thm-6-1"></a>
> **定理 6.1（コーシー＝リーマンの方程式）**
> 開集合$\\Omega \\subset \\mathbb{C}$上で定義された関数$f\\colon \\Omega \\to \\mathbb{C}$を、実部$u(x, y) := \\operatorname{Re} f(x + iy)$と虚部$v(x, y) := \\operatorname{Im} f(x + iy)$に分けて$f(x + iy) = u(x, y) + i v(x, y)$と表す。また点$z_0 = x_0 + iy_0 \\in \\Omega$をとる。
>
> 1. **複素微分可能性の必要十分条件**：$f$が$z_0$で複素微分可能であるための必要十分条件は、実2変数関数$u, v$がともに$(x_0, y_0)$で$\\mathbb{R}^2$の意味で**全微分可能**（totally differentiable）であり、かつ**コーシー＝リーマンの方程式**（Cauchy–Riemann equations）
>
>    $$
>    \\begin{aligned}
>    \\frac{\\partial u}{\\partial x}(x_0, y_0) &= \\frac{\\partial v}{\\partial y}(x_0, y_0), \\\\
>    \\frac{\\partial u}{\\partial y}(x_0, y_0) &= -\\frac{\\partial v}{\\partial x}(x_0, y_0)
>    \\end{aligned}
>    $$
>
>    を満たすことである。このとき微分係数は
>
>    $$
>    \\begin{aligned}
>    f'(z_0)
>    &= \\frac{\\partial u}{\\partial x}(x_0, y_0) + i\\frac{\\partial v}{\\partial x}(x_0, y_0) \\\\
>    &= \\frac{\\partial v}{\\partial y}(x_0, y_0) - i\\frac{\\partial u}{\\partial y}(x_0, y_0)
>    \\end{aligned}
>    $$
>
>    で与えられる。
> 2. **実$C^1$級からの十分条件**：とくに$(x_0, y_0)$のある近傍で偏導関数$\\frac{\\partial u}{\\partial x}, \\frac{\\partial u}{\\partial y}, \\frac{\\partial v}{\\partial x}, \\frac{\\partial v}{\\partial y}$がすべて存在して$(x_0, y_0)$で連続であり、かつ$(x_0, y_0)$でコーシー＝リーマンの方程式が成り立つならば、$f$は$z_0$で複素微分可能である<!--mn:mn-6-4-->。
>
> ::: margin mn-6-4 | 落とし穴への注意 | 実$C^1$級からの十分条件
> 単に「点$(x_0, y_0)$で偏導関数が存在し、コーシー＝リーマンの方程式を満たす」というだけでは、全微分可能性どころか連続性すら保証されず、したがって複素微分可能になるとは限りません。
>
> 具体的な反例は<!--ex:complex-powers#exr-6-1|問題 {n}.1-->[問題 6.1](../exercises/ex06.md#exr-6-1)<!--/ex--> (3)で確かめます。だからこそ<!--ref:complex-powers#thm-6-1|定理 {n}.1-->[定理 6.1](#thm-6-1)<!--/ref--> (1)では「全微分可能性」を、また(2)では「偏導関数の連続性」を明示しています。
> :::

**証明.** **(1)** まず$f$が$z_0 = x_0 + iy_0$で複素微分可能であり、$f'(z_0) = a + ib\\ (a, b \\in \\mathbb{R})$であるとする。$h = \\Delta x + i\\Delta y\\ (\\Delta x, \\Delta y \\in \\mathbb{R})$とおくと、
$$
(a + ib)(\\Delta x + i\\Delta y) = (a\\Delta x - b\\Delta y) + i(b\\Delta x + a\\Delta y)
$$
である。複素微分可能性の定義より、$z_0 + h \\in \\Omega$に対して$f(z_0 + h) - f(z_0) - f'(z_0)h = o(\\lvert h\\rvert)\\ (h \\to 0)$が成り立つ。これの実部と虚部を取り出すと、$\\lvert h\\rvert = \\sqrt{(\\Delta x)^2 + (\\Delta y)^2}$に対して
$$
\\begin{aligned}
u(x_0 + \\Delta x, y_0 + \\Delta y) - u(x_0, y_0) - (a\\Delta x - b\\Delta y)
&= o\\bigl(\\sqrt{(\\Delta x)^2 + (\\Delta y)^2}\\bigr), \\\\
v(x_0 + \\Delta x, y_0 + \\Delta y) - v(x_0, y_0) - (b\\Delta x + a\\Delta y)
&= o\\bigl(\\sqrt{(\\Delta x)^2 + (\\Delta y)^2}\\bigr)
\\end{aligned}
$$
が得られる。これはまさに$u, v$が$(x_0, y_0)$で全微分可能であり、偏微分係数が$\\frac{\\partial u}{\\partial x}(x_0, y_0) = a$, $\\frac{\\partial u}{\\partial y}(x_0, y_0) = -b$, $\\frac{\\partial v}{\\partial x}(x_0, y_0) = b$, $\\frac{\\partial v}{\\partial y}(x_0, y_0) = a$であることを示している。したがって$\\frac{\\partial u}{\\partial x} = \\frac{\\partial v}{\\partial y}$、$\\frac{\\partial u}{\\partial y} = -\\frac{\\partial v}{\\partial x}$、および$f'(z_0) = a + ib = \\frac{\\partial u}{\\partial x} + i\\frac{\\partial v}{\\partial x}$が成り立つ。

逆に、$u, v$が$(x_0, y_0)$で全微分可能であり、コーシー＝リーマンの方程式を満たすとする。ここで$a := \\frac{\\partial u}{\\partial x}(x_0, y_0) = \\frac{\\partial v}{\\partial y}(x_0, y_0)$、$b := \\frac{\\partial v}{\\partial x}(x_0, y_0) = -\\frac{\\partial u}{\\partial y}(x_0, y_0)$とおけば、全微分可能性の定義より
$$
\\begin{aligned}
u(x_0 + \\Delta x, y_0 + \\Delta y) - u(x_0, y_0) &= a\\Delta x - b\\Delta y + o\\bigl(\\lvert h\\rvert\\bigr), \\\\
v(x_0 + \\Delta x, y_0 + \\Delta y) - v(x_0, y_0) &= b\\Delta x + a\\Delta y + o\\bigl(\\lvert h\\rvert\\bigr)
\\end{aligned}
$$
が成り立つ。第2式に$i$を掛けて第1式に加えると、
$$
\\begin{aligned}
f(z_0 + h) - f(z_0)
&= (a + ib)(\\Delta x + i\\Delta y) + o(\\lvert h\\rvert) \\\\
&= (a + ib)h + o(\\lvert h\\rvert) \\qquad (h \\to 0)
\\end{aligned}
$$
となるから、$h \\ne 0$で割って$h \\to 0$とすれば$f'(z_0) = a + ib$が存在する。

**(2)** $(x_0, y_0)$の開円板近傍で$u, v$の偏導関数が存在して$(x_0, y_0)$で連続であるとする。その円板内の$(x_0 + \\Delta x, y_0 + \\Delta y)$に対して、$\\Delta x \\ne 0$のときは$x$方向に1変数の平均値の定理を適用して$x_0$と$x_0 + \\Delta x$の間の中間点$\\xi$をとり（$\\Delta x = 0$のときは端点$\\xi := x_0$とする）、同様に$\\Delta y \\ne 0$のときは$y$方向に平均値の定理を適用して$y_0$と$y_0 + \\Delta y$の間の中間点$\\eta$をとる（$\\Delta y = 0$のときは端点$\\eta := y_0$とする）。するといずれの場合も
$$
\\begin{aligned}
u(x_0 + \\Delta x, y_0 + \\Delta y) - u(x_0, y_0)
&= \\bigl(u(x_0 + \\Delta x, y_0 + \\Delta y) - u(x_0, y_0 + \\Delta y)\\bigr) \\\\
&\\qquad + \\bigl(u(x_0, y_0 + \\Delta y) - u(x_0, y_0)\\bigr) \\\\
&= \\frac{\\partial u}{\\partial x}(\\xi, y_0 + \\Delta y)\\Delta x + \\frac{\\partial u}{\\partial y}(x_0, \\eta)\\Delta y
\\end{aligned}
$$
が成り立つ。ここで$a := \\frac{\\partial u}{\\partial x}(x_0, y_0)$、$c := \\frac{\\partial u}{\\partial y}(x_0, y_0)$とおき、$\\lvert \\Delta x\\rvert \\le \\lvert h\\rvert$、$\\lvert \\Delta y\\rvert \\le \\lvert h\\rvert$を用いると、
$$
\\begin{aligned}
&\\left\\lvert u(x_0 + \\Delta x, y_0 + \\Delta y) - u(x_0, y_0) - (a\\Delta x + c\\Delta y)\\right\\rvert \\\\
&\\qquad \\le \\left(\\left\\lvert \\frac{\\partial u}{\\partial x}(\\xi, y_0 + \\Delta y) - a\\right\\rvert + \\left\\lvert \\frac{\\partial u}{\\partial y}(x_0, \\eta) - c\\right\\rvert\\right)\\lvert h\\rvert
\\end{aligned}
$$
となる。偏導関数の$(x_0, y_0)$での連続性により括弧内は$h \\to 0$で$0$へ収束するから、$u$は$(x_0, y_0)$で全微分可能である。$v$も全く同様に全微分可能となり、(1)より$f$は$z_0$で複素微分可能である。$\\blacksquare$

コーシー＝リーマンの方程式の威力をさっそく味わうため、領域上で正則な関数について「導関数が消えていること」「実部・虚部・絶対値が一定であること」から関数自体が定数に潰れることを示しておこう。

<a id="prop-6-1"></a>
> **命題 6.1（導関数が零の正則関数と定数判定）**
> 領域$\\Omega \\subset \\mathbb{C}$上で正則な関数$f = u + iv$を考える。
>
> 1. $\\Omega$上のすべての点$z$で$f'(z) = 0$であるならば、$f$は$\\Omega$上で定数関数である。
> 2. $u$、$v$、または絶対値$\\lvert f\\rvert$のいずれかが$\\Omega$上で定数であるならば、$f$は$\\Omega$上で定数関数である。

**証明.** **(1)** <!--ref:complex-powers#thm-6-1|定理 {n}.1-->[定理 6.1](#thm-6-1)<!--/ref--> (1)より、$\\Omega$上のすべての点$(x, y)$において$\\frac{\\partial u}{\\partial x} = \\frac{\\partial v}{\\partial x} = \\frac{\\partial u}{\\partial y} = \\frac{\\partial v}{\\partial y} = 0$が成り立つ。したがって$\\Omega$に含まれる任意の水平線分上では$y$を固定した$x$の1変数関数として$u, v$の導関数が恒等的に$0$であり、任意の垂直線分上でも$x$を固定した$y$の1変数関数として$u, v$の導関数が恒等的に$0$である。平均値の定理により、$u, v$は水平線分上でも垂直線分上でも定数である。ここで1点$a \\in \\Omega$を固定し、任意の$b \\in \\Omega$をとると、<!--ref:complex-powers#lem-6-1|補題 {n}.1-->[補題 6.1](#lem-6-1)<!--/ref-->によって$a$と$b$を結ぶ水平・垂直線分のみからなる$\\Omega$内の折れ線が存在する。折れ線の各線分上で$f = u + iv$の値は変わらないため$f(b) = f(a)$となり、$f$は$\\Omega$上で定数である。

**(2)** まず$u$が定数$C$ならば$\\frac{\\partial u}{\\partial x} = \\frac{\\partial u}{\\partial y} = 0$であるから、コーシー＝リーマンの方程式により$\\frac{\\partial v}{\\partial y} = \\frac{\\partial v}{\\partial x} = 0$、よって$f'(z) = \\frac{\\partial u}{\\partial x} + i\\frac{\\partial v}{\\partial x} = 0$となる。(1)から$f$は定数である。$v$が定数の場合も全く同様である。

次に$\\lvert f(z)\\rvert = R$が$\\Omega$上で定数であるとする。$R = 0$なら$f \\equiv 0$なので明らかである。$R > 0$のときは$u^2 + v^2 = R^2$の両辺を$x$および$y$で偏微分すると（$u, v$は全微分可能ゆえ偏微分可能である）、
$$
\\begin{aligned}
2u\\frac{\\partial u}{\\partial x} + 2v\\frac{\\partial v}{\\partial x} &= 0, \\\\
2u\\frac{\\partial u}{\\partial y} + 2v\\frac{\\partial v}{\\partial y} &= 0
\\end{aligned}
$$
を得る。コーシー＝リーマンの方程式$\\frac{\\partial u}{\\partial y} = -\\frac{\\partial v}{\\partial x}$、$\\frac{\\partial v}{\\partial y} = \\frac{\\partial u}{\\partial x}$を第2式に代入して整理すると、$\\Omega$の各点で次の連立1次方程式が成り立つ：
$$
\\begin{aligned}
u\\frac{\\partial u}{\\partial x} + v\\frac{\\partial v}{\\partial x} &= 0, \\\\
-v\\frac{\\partial u}{\\partial x} + u\\frac{\\partial v}{\\partial x} &= 0.
\\end{aligned}
$$
この係数行列の行列式は$u^2 + v^2 = R^2 > 0$であるため、唯一の解$\\frac{\\partial u}{\\partial x} = \\frac{\\partial v}{\\partial x} = 0$を得る。したがって$\\Omega$上で$f'(z) = \\frac{\\partial u}{\\partial x} + i\\frac{\\partial v}{\\partial x} = 0$となり、(1)によって$f$は定数関数である。$\\blacksquare$

---

<a id="sec-6-3"></a>
## §6.3 べき級数の正則性と複素指数関数——オイラーの公式を厳密に築く

::: prereq
### 定義 2.4（漸近記号・上極限と下極限） | <!--ref:arithmetic-abel#def-2-4|第{n}章 §{n}.3 定義 {n}.4-->[第2章 §2.3 定義 2.4](./ch02-arithmetic-and-abel-summation.md#def-2-4)<!--/ref-->
実数列の上極限$\\limsup_{n\\to\\infty}$の考え方。

### 定理 4.1（一様収束とワイエルシュトラスのM判定法） | <!--ref:zeta-euler#thm-4-1|第{n}章 §{n}.1 定理 {n}.1-->[第4章 §4.1 定理 4.1](./ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref-->
M判定法による絶対一様収束および一様収束による連続性の保存（これらは複素平面の部分集合にも同様に成立する；項別積分は有界閉区間上の結果）。

### 定義 6.2（複素微分可能性と正則関数） | <!--ref:complex-powers#def-6-2|第{n}章 §{n}.1 定義 {n}.2-->[第6章 §6.1 定義 6.2](#def-6-2)<!--/ref-->
複素微分可能性、開集合上の正則関数、整関数、および積・合成関数の微分法則。

### 定理 6.1（コーシー＝リーマンの方程式） | <!--ref:complex-powers#thm-6-1|第{n}章 §{n}.2 定理 {n}.1-->[第6章 §6.2 定理 6.1](#thm-6-1)<!--/ref-->
複素微分可能性と実部・虚部の全微分可能性およびコーシー＝リーマンの方程式との同値性。

### 命題 6.1（導関数が零の正則関数と定数判定） | <!--ref:complex-powers#prop-6-1|第{n}章 §{n}.2 命題 {n}.1-->[第6章 §6.2 命題 6.1](#prop-6-1)<!--/ref-->
領域上の正則関数について、$f' \\equiv 0$ならば定数関数になること。
:::

実数$s > 1$のディリクレ級数の各項$n^{-s}$を複素数$s \\in \\mathbb{C}$へ拡張するには、正の底$a > 0$に限れば実自然対数$\\log a$を用いて$a^s := e^{s\\log a}$と定められるため、まずはその土台となる**複素指数関数$e^z$**を厳密に定義する必要がある（一般の複素底のべきや複素対数の枝は次節<!--ref:complex-powers#sec-6-4|§{n}.4-->[§6.4](#sec-6-4)<!--/ref-->で扱う）。その最も確実な出発点が、複素数係数の**べき級数**（power series）である。

複素平面上の空でない部分集合$E \\subset \\mathbb{C}$における関数級数$\\sum_{n=0}^\\infty u_n(z)$に対しても、ワイエルシュトラスのM判定法（<!--ref:zeta-euler#thm-4-1|第{n}章 定理 {n}.1-->[第4章 定理 4.1](./ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref--> (1)）は絶対値と三角不等式のみに基づくため、任意の距離空間・複素平面の部分集合$E$上で全く同じ形で成り立つ。すなわち$\\sup_{z \\in E}\\lvert u_n(z)\\rvert \\le M_n$かつ$\\sum_{n=0}^\\infty M_n < \\infty$ならば級数は$E$上で絶対かつ一様に収束する。また同定理(2)の帰結のうち、**連続性の保存**（各項$u_n$が$E$上で連続ならば極限関数も$E$上で連続であること）も距離構造だけで同様に成立する一方、**項別積分**は実数の有界閉区間$[a, b]$（あるいは<!--ch:cauchy-integral-->[第7章](./ch07-cauchy-integral-and-analyticity.md)<!--/ch-->の線積分）など積分が定義された場面に限って適用される。

もっとも、同じべき級数でも係数$c_n$の増え方次第で収束する範囲は大きく変わる。たとえば$\\sum_{n=0}^\\infty n!\\,z^n$は$z \\ne 0$ならば$n!\\lvert z\\rvert^n \\to \\infty$ゆえ$z = 0$の一点でしか収束せず、等比級数$\\sum_{n=0}^\\infty z^n$は$\\lvert z\\rvert < 1$の開円板でのみ収束して$\\lvert z\\rvert \\ge 1$では発散する一方、$\\sum_{n=0}^\\infty \\frac{z^n}{n!}$は任意の$z \\in \\mathbb{C}$に対して$\\lvert z\\rvert^n / n!$が急速に縮むため全平面で収束する。一般にべき級数には収束と発散を分ける半径$R \\in [0, +\\infty]$が定まり、$R > 0$なら開円板$\\lvert z - z_0\\rvert < R$（$R = +\\infty$のときは全平面$\\mathbb{C}$）の内部で絶対収束し、$R < +\\infty$なら外側$\\lvert z - z_0\\rvert > R$で発散する（$R = 0$のときは中心$z = z_0$のみで収束する）。ただし$0 < R < +\\infty$の境界円周$\\lvert z - z_0\\rvert = R$上の収束・発散は別問題であり、たとえば同じ$R = 1$でも$z = 1$において$\\sum_{n=1}^\\infty \\frac{z^n}{n^2}$は収束し$\\sum_{n=0}^\\infty z^n$は発散する。この半径$R$を係数から直接読み取る公式が、次のコーシー＝アダマールの公式である。

<a id="thm-6-2"></a>
> **定理 6.2（べき級数の収束半径とコーシー＝アダマールの公式）**
> 複素数列$\\{c_n\\}_{n=0}^\\infty \\subset \\mathbb{C}$と中心$z_0 \\in \\mathbb{C}$に対して、べき級数$\\sum_{n=0}^\\infty c_n(z - z_0)^n$を考える（$z = z_0$における定数項は$c_0(z - z_0)^0 := c_0$と規約する）。$n \\ge 1$に対する非負数列$\\{\\lvert c_n\\rvert^{1/n}\\}_{n=1}^\\infty$の上極限
>
> $$
> \\alpha := \\limsup_{n \\to \\infty} \\lvert c_n\\rvert^{1/n} \\in [0, +\\infty]
> $$
>
> を用いて、**収束半径**（radius of convergence）$R \\in [0, +\\infty]$を
>
> $$
> R := \\begin{cases} +\\infty & (\\alpha = 0), \\\\ \\dfrac{1}{\\alpha} & (0 < \\alpha < +\\infty), \\\\ 0 & (\\alpha = +\\infty) \\end{cases}
> $$
>
> と定める（**コーシー＝アダマールの公式**、Cauchy–Hadamard formula）。また$R = +\\infty$のときは$D(z_0, +\\infty) := \\mathbb{C}$と表す。このとき次が成り立つ：
>
> 1. $R > 0$のとき、$\\lvert z - z_0\\rvert < R$を満たすすべての点$z \\in D(z_0, R)$（$R = +\\infty$ならば全平面$\\mathbb{C}$）において、級数$\\sum_{n=0}^\\infty c_n(z - z_0)^n$は絶対収束する。さらに任意の$0 < r < R$に対して、閉円板$\\overline{D(z_0, r)}$上で級数は絶対かつ一様に収束し、その和関数は$D(z_0, R)$上で連続である。なお$R = 0$の場合でも中心$z = z_0$では値$c_0$に収束する。
> 2. $R < +\\infty$のとき、$\\lvert z - z_0\\rvert > R$を満たすすべての点$z$において、級数$\\sum_{n=0}^\\infty c_n(z - z_0)^n$は発散する（有限の正の収束半径$0 < R < +\\infty$に対する境界円周$\\lvert z - z_0\\rvert = R$上の収束・発散は級数ごとに異なり、一般には別途判定する必要がある）。

**証明.** まず$w := z - z_0$とおけば$z_0 = 0$の場合に帰着する。

**(1)** $R = 0$のときは$z = z_0$（すなわち$w = 0$）で定数項$c_0$のみが残るため明らかに収束する。以下$R > 0$とし、任意の$r \\in (0, R)$をとる。定義により$\\alpha < \\frac{1}{r}$であるから、ある$\\rho \\in (\\alpha, \\frac{1}{r})$を選べる（$\\alpha = 0$なら$\\rho := \\frac{1}{2r}$とする）。上極限の性質より、ある番号$N \\in \\mathbb{N}$が存在して、すべての$n \\ge N$で$\\lvert c_n\\rvert^{1/n} \\le \\rho$、すなわち$\\lvert c_n\\rvert \\le \\rho^n$が成り立つ。したがって$z \\in \\overline{D(0, r)}$（すなわち$\\lvert z\\rvert \\le r$）と$n \\ge N$に対して、
$$
\\lvert c_n z^n\\rvert \\le (\\rho r)^n =: M_n
$$
が成り立つ。ここで$0 \\le \\rho r < 1$ゆえ等比級数$\\sum_{n=N}^\\infty (\\rho r)^n$は収束し、M判定法によって$\\sum_{n=0}^\\infty c_n z^n$は$\\overline{D(0, r)}$上で絶対かつ一様に収束する。また各項$c_n z^n$は連続なので、和関数は$\\overline{D(0, r)}$上で連続であり、$0 < r < R$の任意性から開円板$D(0, R)$全体で連続かつ各点絶対収束する。

**(2)** $R < +\\infty$かつ$\\lvert z\\rvert > R$とする。すると$\\frac{1}{\\lvert z\\rvert} < \\frac{1}{R} = \\alpha$（$R = 0$の場合は$\\frac{1}{\\lvert z\\rvert} < +\\infty = \\alpha$）である。したがって上極限$\\alpha = \\limsup_{n\\to\\infty}\\lvert c_n\\rvert^{1/n}$の性質により、無限に多くの$n \\ge 1$に対して$\\lvert c_n\\rvert^{1/n} > \\frac{1}{\\lvert z\\rvert}$、すなわち$\\lvert c_n z^n\\rvert > 1$が成り立つ。一般項$c_n z^n$が$n \\to \\infty$で$0$に収束しないため、級数$\\sum_{n=0}^\\infty c_n z^n$は発散する。$\\blacksquare$

続いて、べき級数の和が収束円板内で自動的に正則になり、しかも何度でも項別微分できることを示そう。ここでも線積分はまだ使わず、初等的な代数恒等式だけで完全に証明できる。

<a id="thm-6-3"></a>
> **定理 6.3（べき級数の正則性と項別微分）**
> べき級数$f(z) = \\sum_{n=0}^\\infty c_n(z - z_0)^n$の収束半径を$R > 0$とする。
>
> 1. 項別微分して得られるべき級数$g(z) := \\sum_{n=1}^\\infty n c_n (z - z_0)^{n-1}$の収束半径もまた$R$に等しい。
> 2. $f$は開円板$D(z_0, R)$上で正則であり、すべての$z \\in D(z_0, R)$で$f'(z) = g(z) = \\sum_{n=1}^\\infty n c_n(z - z_0)^{n-1}$が成り立つ。
> 3. 帰納的に$f$は$D(z_0, R)$上で無限回複素微分可能であり、各$k \\in \\mathbb{Z}_{\\ge 0}$に対して$f^{(k)}(z)$は正則で、とくに中心$z_0$において係数公式
>
>    $$
>    c_k = \\frac{f^{(k)}(z_0)}{k!} \\qquad (k = 0, 1, 2, \\dots)
>    $$
>
>    が成り立つ。

**証明.** 平行移動して$z_0 = 0$としてよい。

**(1)** 導級数$g(z) = \\sum_{n=1}^\\infty n c_n z^{n-1}$の収束半径を$R' \\in [0, +\\infty]$とおき、$R' \\ge R$と$R' \\le R$を直接比較で示す。

まず任意の$r$（$0 < r < R$）をとり、$r < \\rho < R$を満たす実数$\\rho$を選ぶ（$R = +\\infty$のときは$\\rho := r + 1$とすればよい）。$q := \\frac{r}{\\rho} \\in (0, 1)$および$q_1 := \\frac{1 + q}{2} \\in (q, 1)$とおき、正の数列$a_n := n q^{n-1}\\ (n \\ge 1)$を考える。隣り合う項の比は
$$
\\frac{a_{n+1}}{a_n} = \\left(1 + \\frac{1}{n}\\right)q
$$
であるから、$N \\in \\mathbb{N}$を$N \\ge \\frac{2q}{1 - q}$となるように選べば、すべての$n \\ge N$に対して$\\left(1 + \\frac{1}{n}\\right)q \\le q + \\frac{1 - q}{2} = q_1 < 1$が成り立つ。帰納的に$n \\ge N$では$a_n \\le a_N q_1^{n-N} \\le a_N$となるため、$M := \\max\\{a_1, a_2, \\dots, a_N\\} < \\infty$とおけば、すべての$n \\ge 1$で$n(r/\\rho)^{n-1} \\le M$が成り立つ。したがって
$$
\\begin{aligned}
n\\lvert c_n\\rvert r^{n-1}
&= \\frac{1}{\\rho}\\cdot n\\left(\\frac{r}{\\rho}\\right)^{n-1}\\lvert c_n\\rvert \\rho^n \\\\
&\\le \\frac{M}{\\rho}\\lvert c_n\\rvert \\rho^n \\qquad (n \\ge 1)
\\end{aligned}
$$
を得る。$0 < \\rho < R$より<!--ref:complex-powers#thm-6-2|定理 {n}.2-->[定理 6.2](#thm-6-2)<!--/ref--> (1)から$\\sum_{n=1}^\\infty \\lvert c_n\\rvert \\rho^n < \\infty$であるから、比較判定法によって$\\sum_{n=1}^\\infty n\\lvert c_n\\rvert r^{n-1} < \\infty$となり、$g(z)$は$z = r$で絶対収束する。<!--ref:complex-powers#thm-6-2|定理 {n}.2-->[定理 6.2](#thm-6-2)<!--/ref--> (2)より$R' \\ge r$でなければならず、$0 < r < R$の任意性から$R' \\ge R$が従う（$R = +\\infty$のときも任意の$r > 0$で$R' \\ge r$ゆえ$R' = +\\infty$である）。

逆に、任意の$r$（$0 < r < R'$）をとると、<!--ref:complex-powers#thm-6-2|定理 {n}.2-->[定理 6.2](#thm-6-2)<!--/ref--> (1)より導級数$g(z)$は$z = r$で絶対収束し、$\\sum_{n=1}^\\infty n\\lvert c_n\\rvert r^{n-1} < \\infty$が成り立つ。すべての$n \\ge 1$について
$$
\\lvert c_n\\rvert r^n \\le r \\cdot n\\lvert c_n\\rvert r^{n-1}
$$
が成り立つから、$\\sum_{n=1}^\\infty \\lvert c_n\\rvert r^n \\le r\\sum_{n=1}^\\infty n\\lvert c_n\\rvert r^{n-1} < \\infty$となり、元のべき級数$f(z)$も$z = r$で絶対収束する。再び<!--ref:complex-powers#thm-6-2|定理 {n}.2-->[定理 6.2](#thm-6-2)<!--/ref--> (2)より$R \\ge r$であり、$0 < r < R'$の任意性から$R \\ge R'$が従う（$R' = +\\infty$のときも$R = +\\infty$となる）。以上により、$R = +\\infty$の場合も含めて$g(z)$の収束半径も$R$に等しい<!--mn:mn-6-5-->。

::: margin mn-6-5 | 証明方針の補足 | $R = +\\infty$の場合も含めて$g(z)$の収束半径も$R$に等しい
項別微分で現れる因子$n$は線形に増大するだけですが、$0 < r < \\rho < R$となる半径をとると生じる幾何的減衰$\\left(\\frac{r}{\\rho}\\right)^{n-1}$の方がはるかに速く、積$n\\left(\\frac{r}{\\rho}\\right)^{n-1}$はすべての$n \\ge 1$で有界に抑えられます。

この競争で幾何的減衰が勝つため収束円板の内側での絶対収束は保たれ、<!--ref:complex-powers#thm-6-2|定理 {n}.2-->[定理 6.2](#thm-6-2)<!--/ref-->の「$r < R$で絶対収束・$r > R$で発散」という特徴づけとの直接比較により、$R = +\\infty$の場合も含めて$R' = R$が従います。
:::

**(2)** ここでの難所は、有限和と違って「各項の微分$\\frac{d}{dz}(c_n z^n) = n c_n z^{n-1}$が極限と交換できること」を一挙に示す点にある。そのために差商と候補$g(a)$の差から因子$(b - a)$を括り出し、残りの係数を収束級数で一括して抑えよう。任意の点$a \\in D(0, R)$を固定し、$\\lvert a\\rvert < r < R$となる半径$r$を選ぶ。$b \\in D(0, r) \\setminus \\{a\\}$をとると、$f(a), f(b), g(a)$はいずれも収束級数であり、定数項（$n = 0$）は差$f(b) - f(a)$で打ち消し合い、1次の項（$n = 1$）の差商$c_1\\frac{b - a}{b - a} = c_1$は$g(a) = c_1 + \\sum_{n=2}^\\infty n c_n a^{n-1}$の先頭項$c_1$と打ち消し合う。したがって$n = 0, 1$の項を先に除くと
$$
\\frac{f(b) - f(a)}{b - a} - g(a) = \\sum_{n=2}^\\infty c_n\\left(\\frac{b^n - a^n}{b - a} - n a^{n-1}\\right)
$$
が成り立つ（以下はすべて$n \\ge 2$のみを扱うため、$a = 0$でも$a^{n-1}$に負べきは現れない）。各$n \\ge 2$に対して次の代数恒等式が成り立つ：
$$
\\begin{aligned}
\\frac{b^n - a^n}{b - a} - n a^{n-1}
&= \\sum_{j=0}^{n-1} b^j a^{n-1-j} - \\sum_{j=0}^{n-1} a^{n-1} \\\\
&= \\sum_{j=1}^{n-1} a^{n-1-j}(b^j - a^j) \\\\
&= (b - a)\\sum_{j=1}^{n-1} a^{n-1-j}\\sum_{l=0}^{j-1} b^l a^{j-1-l}.
\\end{aligned}
$$
ここで$\\lvert a\\rvert \\le r$かつ$\\lvert b\\rvert \\le r$であるから、内側の和の各項は$\\lvert a^{n-1-j} b^l a^{j-1-l}\\rvert \\le r^{n-2}$で抑えられ、項の総数は$\\sum_{j=1}^{n-1} j = \\frac{n(n-1)}{2}$である。よって
$$
\\left\\lvert \\frac{b^n - a^n}{b - a} - n a^{n-1}\\right\\rvert \\le \\frac{n(n-1)}{2} r^{n-2} \\lvert b - a\\rvert \\qquad (n \\ge 2)
$$
が成り立つ。したがって
$$
\\begin{aligned}
\\left\\lvert \\frac{f(b) - f(a)}{b - a} - g(a)\\right\\rvert
&= \\left\\lvert \\sum_{n=2}^\\infty c_n\\left(\\frac{b^n - a^n}{b - a} - n a^{n-1}\\right)\\right\\rvert \\\\
&\\le \\lvert b - a\\rvert \\sum_{n=2}^\\infty \\frac{n(n-1)}{2}\\lvert c_n\\rvert r^{n-2}
\\end{aligned}
$$
を得る。(1)を2回適用すれば$\\sum_{n=2}^\\infty n(n-1)c_n z^{n-2}$の収束半径も$R > r$であるから、右辺の級数$S := \\sum_{n=2}^\\infty \\frac{n(n-1)}{2}\\lvert c_n\\rvert r^{n-2}$は有限値に収束する。ゆえに$b \\to a$のとき右辺は$S\\lvert b - a\\rvert \\to 0$となり、$f'(a) = g(a)$が証明された。

**(3)** (1)と(2)を$f', f'', \\dots$に繰り返し適用すれば、$f$は$D(0, R)$上で何回でも複素微分可能であり、
$$
f^{(k)}(z) = \\sum_{n=k}^\\infty n(n-1)\\cdots(n-k+1) c_n z^{n-k} \\qquad (z \\in D(0, R))
$$
が成り立つ。$z = 0$を代入すると$n = k$の項だけが残り、$f^{(k)}(0) = k!\\, c_k$、すなわち$c_k = \\frac{f^{(k)}(0)}{k!}$を得る。$\\blacksquare$

<!--ref:complex-powers#thm-6-3|定理 {n}.3-->[定理 6.3](#thm-6-3)<!--/ref-->を手に入れた今、複素指数関数と複素三角関数をべき級数によって定義し、その基本性質を一挙に確立することができる。

<a id="def-6-3"></a>
> **定義 6.3（複素指数関数と複素三角関数）**
> すべての複素数$z \\in \\mathbb{C}$に対して収束半径が$+\\infty$であるべき級数として、**複素指数関数**（complex exponential function）、**複素余弦関数**（complex cosine）、**複素正弦関数**（complex sine）をそれぞれ次のように定める：
>
> $$
> \\begin{aligned}
> \\exp(z) &:= \\sum_{n=0}^\\infty \\frac{z^n}{n!}, \\\\
> \\cos z &:= \\sum_{n=0}^\\infty \\frac{(-1)^n}{(2n)!}z^{2n}, \\\\
> \\sin z &:= \\sum_{n=0}^\\infty \\frac{(-1)^n}{(2n + 1)!}z^{2n+1}.
> \\end{aligned}
> $$
>
> （$e^z := \\exp(z)$とも書く。実数$x \\in \\mathbb{R}$に対しては微積分学で学んだ通常の実関数$e^x, \\cos x, \\sin x$のテイラー展開に一致する。）

これらのべき級数が実際に収束半径$+\\infty$を持つことは、次のように初等的に確かめられる。任意の自然数$K \\in \\mathbb{N}$と$n \\ge K$に対して$n! \\ge K!\\,K^{n-K} \\ge K^{n-K}$ゆえ$\\left(\\frac{1}{n!}\\right)^{1/n} \\le K^{K/n - 1} \\xrightarrow{n \\to \\infty} \\frac{1}{K}$が成り立つ。したがって$\\limsup_{n\\to\\infty}\\left(\\frac{1}{n!}\\right)^{1/n} \\le \\frac{1}{K}$であり、$K \\to \\infty$とすれば上極限が$0$となり、<!--ref:complex-powers#thm-6-2|定理 {n}.2-->[定理 6.2](#thm-6-2)<!--/ref-->より収束半径$R = +\\infty$を得る（$\\cos z, \\sin z$も各係数の絶対値が$\\frac{1}{n!}$以下なので同様である）。よって<!--ref:complex-powers#thm-6-3|定理 {n}.3-->[定理 6.3](#thm-6-3)<!--/ref-->により$\\exp(z), \\cos z, \\sin z$はいずれも**整関数**であり、項別微分によって
$$
\\begin{aligned}
\\frac{d}{dz}\\exp(z) &= \\exp(z), \\\\
\\frac{d}{dz}\\cos z &= -\\sin z, \\qquad \\frac{d}{dz}\\sin z = \\cos z
\\end{aligned}
$$
を満たす。ここから<!--ref:complex-powers#prop-6-1|命題 {n}.1-->[命題 6.1](#prop-6-1)<!--/ref-->を使うと、複素指数関数の最も重要な性質である加法定理と無零点性が驚くほど鮮やかに証明できる。

<a id="prop-6-2"></a>
> **命題 6.2（複素指数関数の基本性質とオイラーの公式）**
> すべての複素数$z, w \\in \\mathbb{C}$および$x, y \\in \\mathbb{R}$に対して、次が成り立つ：
>
> 1. **指数法則と無零点性**：$\\exp(z + w) = \\exp(z)\\exp(w)$、$\\exp(0) = 1$、$\\exp(-z) = \\frac{1}{\\exp(z)}$、および$\\exp(z) \\ne 0$。
> 2. **オイラーの公式**（Euler's formula）：$\\exp(iz) = \\cos z + i\\sin z$、および$\\cos z = \\frac{e^{iz} + e^{-iz}}{2}$、$\\sin z = \\frac{e^{iz} - e^{-iz}}{2i}$。とくに$z = x + iy$に対して
>
>    $$
>    \\begin{aligned}
>    e^{x + iy} &= e^x(\\cos y + i\\sin y), \\\\
>    \\lvert e^{x+iy}\\rvert &= e^x.
>    \\end{aligned}
>    $$
>
> 3. **周期性**：$\\exp(z) = 1 \\iff z = 2\\pi i k\\ (k \\in \\mathbb{Z})$。したがって$\\exp(z) = \\exp(w) \\iff z - w \\in 2\\pi i\\mathbb{Z}$。

**証明.** **(1)** 任意の複素定数$c \\in \\mathbb{C}$を固定し、整関数$h(z) := \\exp(z)\\exp(c - z)$を考える。積の微分法則と連鎖律から
$$
h'(z) = \\exp(z)\\exp(c - z) + \\exp(z)\\bigl(-\\exp(c - z)\\bigr) = 0 \\qquad (\\forall z \\in \\mathbb{C})
$$
となる。$\\mathbb{C}$は領域であるから<!--ref:complex-powers#prop-6-1|命題 {n}.1-->[命題 6.1](#prop-6-1)<!--/ref--> (1)により$h$は定数関数であり、$h(z) = h(0) = \\exp(0)\\exp(c) = \\exp(c)$がすべての$z \\in \\mathbb{C}$で成り立つ。ここで$c = z + w$とおけば$\\exp(z)\\exp(w) = \\exp(z + w)$が得られ、$w = -z$とおけば$\\exp(z)\\exp(-z) = \\exp(0) = 1$となるため$\\exp(z) \\ne 0$かつ$\\exp(-z) = 1/\\exp(z)$が従う。

**(2)** $\\exp(iz)$のべき級数は$\\mathbb{C}$全域で絶対収束するので、偶数番目の項と奇数番目の項に分けることができる。$i^{2n} = (-1)^n$、$i^{2n+1} = i(-1)^n$であるから、
$$
\\begin{aligned}
\\exp(iz)
&= \\sum_{n=0}^\\infty \\frac{(-1)^n}{(2n)!}z^{2n} + i\\sum_{n=0}^\\infty \\frac{(-1)^n}{(2n+1)!}z^{2n+1} \\\\
&= \\cos z + i\\sin z
\\end{aligned}
$$
がすべての$z \\in \\mathbb{C}$で成り立つ。$z$を$-z$に置き換えて$\\cos(-z) = \\cos z$、$\\sin(-z) = -\\sin z$を用いれば$\\exp(-iz) = \\cos z - i\\sin z$となり、辺々を足し引きして$\\cos z = \\frac{e^{iz} + e^{-iz}}{2}$、$\\sin z = \\frac{e^{iz} - e^{-iz}}{2i}$を得る。また$z = x + iy\\ (x, y \\in \\mathbb{R})$では(1)より$e^{x+iy} = e^x e^{iy} = e^x(\\cos y + i\\sin y)$であり、$e^x > 0$と$\\cos^2 y + \\sin^2 y = 1$から$\\lvert e^{x+iy}\\rvert = e^x$である。

**(3)** $\\exp(x + iy) = 1$ならば$\\lvert e^{x+iy}\\rvert = e^x = 1$より$x = 0$である。さらに$e^{iy} = \\cos y + i\\sin y = 1$より$\\cos y = 1$かつ$\\sin y = 0$、すなわち実数の三角関数の周期性から$y = 2\\pi k\\ (k \\in \\mathbb{Z})$、ゆえに$z = 2\\pi i k$を得る。逆も明らかである。最後の主張は$\\exp(z) = \\exp(w) \\iff \\exp(z - w) = 1$から直ちに従う。$\\blacksquare$

---

<a id="sec-6-4"></a>
## §6.4 複素対数の枝と複素べき$n^{-s}$——虚数が「波」を生む瞬間

::: prereq
### 定理 6.3（べき級数の正則性と項別微分） | <!--ref:complex-powers#thm-6-3|第{n}章 §{n}.3 定理 {n}.3-->[第6章 §6.3 定理 6.3](#thm-6-3)<!--/ref-->
べき級数の収束円板内での正則性と項別微分。

### 命題 6.2（複素指数関数の基本性質とオイラーの公式） | <!--ref:complex-powers#prop-6-2|第{n}章 §{n}.3 命題 {n}.2-->[第6章 §6.3 命題 6.2](#prop-6-2)<!--/ref-->
$\\exp(z)$の指数法則、無零点性、オイラーの公式、および周期性$2\\pi i\\mathbb{Z}$。
:::

ディリクレ級数の各項$n^{-s}$を定めるだけなら、底$n$は正の自然数なので実対数$\\log n$を用いた$\\exp(-s\\log n)$だけで足りる。それでもここで複素指数関数$w = e^z$の逆にあたる一般の**複素対数**を扱うのは、後の章で複素平面上の積分路に沿って複素底のべきを動かしたり、零点の周りで関数の偏角の変化を追ったりする必要が生じるからである。ところが複素平面では、実数にはなかった現象が現れる。実数では$e^x = y\\ (y > 0)$の解$x = \\log y$はただ1つだったが、複素平面では<!--ref:complex-powers#prop-6-2|命題 {n}.2-->[命題 6.2](#prop-6-2)<!--/ref--> (3)のとおり$e^{w + 2\\pi i k} = e^w$であるため、$e^w = z\\ (z \\ne 0)$を満たす$w$は$2\\pi i$の整数倍だけずれて無限個存在する。そこで、開集合上で連続（実は自動的に正則）になるようにその中から1つの値を一貫して選び取ったものを、複素対数の**枝**（branch）と呼ぶ。

<a id="def-6-4"></a>
> **定義 6.4（複素対数の枝と主値）**
> 1. 領域$U \\subset \\mathbb{C} \\setminus \\{0\\}$上の連続関数$g\\colon U \\to \\mathbb{C}$が、すべての$z \\in U$に対して
>
>    $$
>    \\exp\\bigl(g(z)\\bigr) = z
>    $$
>
>    を満たすとき、$g$を$U$上の**複素対数の枝**（branch of the complex logarithm）という。
> 2. 負の実軸と原点を除いた開集合$U_0 := \\mathbb{C} \\setminus (-\\infty, 0]$を**スリット平面**（slit plane）という。任意の$z \\in U_0$は極座標表示$z = \\lvert z\\rvert e^{i\\theta}$において$\\theta \\in (-\\pi, \\pi)$をただ1つ持つ（これを$z$の**偏角の主値**といい、$\\operatorname{Arg} z$と書く）。このとき
>
>    $$
>    \\operatorname{Log} z := \\log\\lvert z\\rvert + i\\operatorname{Arg} z \\qquad (z \\in \\mathbb{C} \\setminus (-\\infty, 0])
>    $$
>
>    と定め、これを複素対数の**主値**（principal branch of the logarithm）という（ただし$\\log\\lvert z\\rvert$は正の実数$\\lvert z\\rvert > 0$に対する実自然対数である）。

ここで正の実数$a > 0$の実対数$\\log a \\in \\mathbb{R}$との決定的違いを、負の実軸の周りで確かめておこう。実軸の正の部分では$\\operatorname{Arg} a = 0$ゆえ$\\operatorname{Log} a = \\log a$だが、負の実数$-r\\ (r > 0)$へ上側（虚部$> 0$）から近づく点$-r + i\\varepsilon\\ (\\varepsilon > 0)$では$\\operatorname{Arg}(-r + i\\varepsilon) \\to +\\pi$となるため極限が$\\log r + i\\pi$であるのに対し、下側（虚部$< 0$）から$-r - i\\varepsilon$で近づく極限は$\\log r - i\\pi$となり、負の実軸を挟んで値が$2\\pi i$だけ跳ぶ。たとえば<!--ch:continuation-->[第13章](./ch13-hankel-continuation-and-trivial-zeros.md)<!--/ch-->で$\\zeta(s)$を全平面へ延長する際には、正の実軸を切り開いた領域で$\\operatorname{Log}(-z)$を使うことで、$z$の正の実軸$r > 0$の上岸$r + i\\varepsilon$と下岸$r - i\\varepsilon$が$-z$の負の実軸の下側$-r - i\\varepsilon$と上側$-r + i\\varepsilon$に映り、偏角の境界値が$-\\pi$と$+\\pi$に分かれることが必要になる（詳しい導出は同章に委ねる）。こうした観察を踏まえて、重要な疑問が3つ湧く。「そもそも$\\mathbb{C} \\setminus \\{0\\}$全体で連続な枝は作れないのか」「連続な枝はいつでも正則になるのか」「2つの枝はどこまで異なるのか」。次の定理がすべてに答える。

<a id="thm-6-4"></a>
> **定理 6.4（複素対数の枝の存在・正則性・一意性）**
> 1. 原点を除いた全平面$\\mathbb{C} \\setminus \\{0\\}$全体の上で定義された複素対数の枝は存在しない。
> 2. 領域$U \\subset \\mathbb{C} \\setminus \\{0\\}$上の任意の連続な複素対数の枝$g\\colon U \\to \\mathbb{C}$は、自動的に$U$上で正則であり、$g'(z) = \\frac{1}{z}$を満たす。さらに同じ領域$U$上の2つの複素対数の枝$g_1, g_2$の差は、ある整数$k \\in \\mathbb{Z}$に対して定数$2\\pi i k$に等しい。
> 3. スリット平面$U_0 = \\mathbb{C} \\setminus (-\\infty, 0]$上の主値$\\operatorname{Log} z$は$U_0$上の正則な複素対数の枝であり、$(\\operatorname{Log} z)' = \\frac{1}{z}$および$\\lvert w\\rvert < 1$でのべき級数展開
>
>    $$
>    \\operatorname{Log}(1 + w) = \\sum_{n=1}^\\infty \\frac{(-1)^{n-1}}{n} w^n
>    $$
>
>    を満たす。同様に、任意の角$\\alpha \\in \\mathbb{R}$に対して半直線$L_\\alpha := \\{r e^{i\\alpha} : r \\ge 0\\}$を除いた領域$\\mathbb{C} \\setminus L_\\alpha$上にも正則な複素対数の枝が存在する<!--mn:mn-6-6-->。
>
> ::: margin mn-6-6 | 予告 | 領域$\\mathbb{C} \\setminus L_\\alpha$上にも正則な複素対数の枝が存在する
> さらに一般に、原点$0$を含まない「穴の開いていない領域（単連結領域$U \\subset \\mathbb{C} \\setminus \\{0\\}$）」に対しても常に正則な複素対数の枝が作れることは、<!--ref:cauchy-integral#cor-7-1|第{n}章 §{n}.2 系 {n}.1-->[第7章 §7.2 系 7.1](./ch07-cauchy-integral-and-analyticity.md#cor-7-1)<!--/ref-->で完全に証明します。
> :::

**証明.** **(2)** 先に一般性質(2)を示す。$g$は$U$上で連続かつ$\\exp(g(z)) = z$を満たす。任意の$z_0 \\in U$を固定し、$z \\in U \\setminus \\{z_0\\}$をとって$k := g(z) - g(z_0)$とおくと、$g$の連続性より$z \\to z_0$で$k \\to 0$である。またもし$k = 0$なら$\\exp(g(z)) = \\exp(g(z_0))$より$z = z_0$となって反するため、$z \\ne z_0$では常に$k \\ne 0$である。さらに
$$
\\begin{aligned}
\\frac{z - z_0}{g(z) - g(z_0)}
&= \\frac{\\exp\\bigl(g(z_0) + k\\bigr) - \\exp\\bigl(g(z_0)\\bigr)}{k} \\\\
&\\xrightarrow{z \\to z_0} \\exp'\\bigl(g(z_0)\\bigr) = \\exp\\bigl(g(z_0)\\bigr) = z_0 \\ne 0
\\end{aligned}
$$
が成り立つ（$\\exp$の微分可能性と$k \\to 0$の合成）。両辺の逆数をとれば$\\lim_{z \\to z_0}\\frac{g(z) - g(z_0)}{z - z_0} = \\frac{1}{z_0}$が存在する。よって$g$は$U$上で正則で$g'(z) = \\frac{1}{z}$である。

また2つの枝$g_1, g_2$について、$\\exp(g_1(z)) = z = \\exp(g_2(z))$ゆえ<!--ref:complex-powers#prop-6-2|命題 {n}.2-->[命題 6.2](#prop-6-2)<!--/ref--> (3)から、各$z \\in U$に対してある整数$k(z) \\in \\mathbb{Z}$が存在し$\\frac{g_1(z) - g_2(z)}{2\\pi i} = k(z)$となる。あるいは正則性から$(g_1 - g_2)'(z) = \\frac{1}{z} - \\frac{1}{z} = 0$であるから、<!--ref:complex-powers#prop-6-1|命題 {n}.1-->[命題 6.1](#prop-6-1)<!--/ref--> (1)により$g_1 - g_2$は領域$U$上で定数であり、その定数は$2\\pi i k\\ (k \\in \\mathbb{Z})$の形をとる。

**(3)** $z = x + iy \\in U_0 = \\mathbb{C} \\setminus (-\\infty, 0]$とおくと、$r := \\lvert z\\rvert = \\sqrt{x^2 + y^2} > 0$かつ$z \\notin (-\\infty, 0]$ゆえ$r + x > 0$である（$x \\le 0$でも$y \\ne 0$なので$\\sqrt{x^2+y^2} > \\lvert x\\rvert = -x$）。ここで半角の正接公式$\\tan\\frac{\\theta}{2} = \\frac{\\sin\\theta}{1 + \\cos\\theta}\\ (\\theta \\in (-\\pi, \\pi))$を用いると、$\\cos\\theta = \\frac{x}{r}$、$\\sin\\theta = \\frac{y}{r}$に対して
$$
\\operatorname{Arg}(x + iy) = 2\\arctan\\left(\\frac{y}{\\sqrt{x^2 + y^2} + x}\\right) \\in (-\\pi, \\pi)
$$
と明示的に表される。右辺は$\\sqrt{x^2 + y^2} + x > 0$上での初等関数の合成ゆえ$U_0$上で連続であり、$\\log\\lvert z\\rvert = \\frac{1}{2}\\log(x^2 + y^2)$も連続であるから、$\\operatorname{Log} z$は$U_0$上で連続である。さらに$\\exp(\\operatorname{Log} z) = \\lvert z\\rvert(\\cos\\operatorname{Arg} z + i\\sin\\operatorname{Arg} z) = z$が成り立つため、$\\operatorname{Log} z$は$U_0$上の複素対数の枝であり、(2)により正則で$(\\operatorname{Log} z)' = \\frac{1}{z}$を満たす。

べき級数展開については、開円板$D(0, 1)$上で$L(w) := \\sum_{n=1}^\\infty \\frac{(-1)^{n-1}}{n}w^n$を考える。収束半径は、$\\frac{\\log n}{n} \\to 0$より$n^{1/n} = \\exp\\bigl(\\frac{\\log n}{n}\\bigr) \\to 1$（ゆえに$\\limsup_{n\\to\\infty} n^{-1/n} = \\lim_{n\\to\\infty} n^{-1/n} = 1$）であるから$R = 1$である。<!--ref:complex-powers#thm-6-3|定理 {n}.3-->[定理 6.3](#thm-6-3)<!--/ref-->から$L(w)$は$D(0, 1)$上で正則かつ$L'(w) = \\sum_{n=1}^\\infty (-1)^{n-1}w^{n-1} = \\frac{1}{1+w}$となる。一方、$\\lvert w\\rvert < 1$のとき$\\operatorname{Re}(1 + w) > 0$ゆえ$1 + w \\in U_0$であり、$w \\mapsto \\operatorname{Log}(1 + w)$も$D(0, 1)$上で正則かつ導関数は$\\frac{1}{1+w}$である。したがって$D(0, 1)$上で$\\bigl(\\operatorname{Log}(1+w) - L(w)\\bigr)' = 0$となり、<!--ref:complex-powers#prop-6-1|命題 {n}.1-->[命題 6.1](#prop-6-1)<!--/ref--> (1)と$w = 0$での値$\\operatorname{Log} 1 = 0 = L(0)$から$\\operatorname{Log}(1+w) = L(w)$が従う。

一般の半直線$L_\\alpha$に対しては、回転$z \\mapsto e^{i(\\pi - \\alpha)}z$が$\\mathbb{C} \\setminus L_\\alpha$を$U_0$へ移すことに着目して$g_\\alpha(z) := \\operatorname{Log}\\bigl(e^{i(\\pi - \\alpha)}z\\bigr) - i(\\pi - \\alpha)$とおけば、$g_\\alpha$は$\\mathbb{C} \\setminus L_\\alpha$上で連続（かつ正則）であり、$\\exp(g_\\alpha(z)) = e^{i(\\pi - \\alpha)}z \\cdot e^{-i(\\pi - \\alpha)} = z$を満たす。

**(1)** もし$\\mathbb{C} \\setminus \\{0\\}$全体に連続な枝$g$が存在したと仮定する。$U_0 = \\mathbb{C} \\setminus (-\\infty, 0]$は、任意の点$z \\in U_0$と点$1$を結ぶ線分$\\{(1 - t) + tz : t \\in [0, 1]\\}$がすべて$U_0$に含まれるため（$\\operatorname{Im} z \\ne 0$ならば$t > 0$で虚部が非零、$\\operatorname{Im} z = 0$ならば$z > 0$ゆえ実部が正）、連結な領域である。任意の$\\theta \\in (-\\pi, \\pi)$について$e^{i\\theta} \\in U_0$ゆえ、連結な領域$U_0$上で(2)を$g$と$\\operatorname{Log}$に適用すると、ある定数$k \\in \\mathbb{Z}$が存在して$g(e^{i\\theta}) = i\\theta + 2\\pi i k\\ (\\forall \\theta \\in (-\\pi, \\pi))$となる。$g$の点$-1 \\in \\mathbb{C} \\setminus \\{0\\}$における連続性から、$\\theta \\to \\pi - 0$の極限は$i\\pi + 2\\pi i k$に、$\\theta \\to -\\pi + 0$の極限は$-i\\pi + 2\\pi i k$に一致しなければならず、$g(-1) = i\\pi + 2\\pi i k = -i\\pi + 2\\pi i k$となって$2\\pi i = 0$という矛盾が生じる。$\\blacksquare$

これで、実軸から複素平面へ漕ぎ出すための核心である**複素べき**$a^s$（特に$n^{-s}$）を、一点の曖昧さもなく定義できる。

<a id="def-6-5"></a>
> **定義 6.5（複素べき$a^s$および$z^s$）**
> 1. 正の実数$a > 0$と任意の複素数$s \\in \\mathbb{C}$に対して、**複素べき**（complex power）を
>
>    $$
>    a^s := \\exp(s \\log a)
>    $$
>
>    と定義する（ただし$\\log a \\in \\mathbb{R}$は正の実数に対する標準的な実自然対数であり、$\\operatorname{Log} a = \\log a$に等しい）。
> 2. より一般に、領域$U \\subset \\mathbb{C} \\setminus \\{0\\}$上で複素対数の枝$g(z)$を選んだとき、$z \\in U$と$s \\in \\mathbb{C}$に対して枝$g$に基づく複素べきを$z^s := \\exp(s g(z))$と定義する（とくに断りのない限り、$z \\in \\mathbb{C} \\setminus (-\\infty, 0]$上で主値$\\operatorname{Log} z$を用いた$z^s = \\exp(s\\operatorname{Log} z)$を**主値**という）。

<a id="prop-6-3"></a>
> **命題 6.3（正底の複素べき$a^s$とディリクレ項$n^{-s}$の性質）**
> 任意の正の実数$a, b > 0$および複素数$s, s_1, s_2 \\in \\mathbb{C}$（$s = \\sigma + it,\\ \\sigma, t \\in \\mathbb{R}$）に対して、次が成り立つ：
>
> 1. **整関数性と導関数**：写像$s \\mapsto a^s$は$\\mathbb{C}$上の整関数であり、$\\frac{d}{ds}(a^s) = (\\log a) a^s$を満たす。
> 2. **指数法則**：$a^{s_1 + s_2} = a^{s_1}a^{s_2}$、$a^{-s} = \\frac{1}{a^s}$、$(ab)^s = a^s b^s$が成り立つ。また$(a^{s_1})^{s_2}$は一般の複素数$s_1$については枝の選択に依存し得るが、実数$r \\in \\mathbb{R}$に対しては$a^r > 0$となるため、正底の規約（<!--ref:complex-powers#def-6-5|定義 {n}.5-->[定義 6.5](#def-6-5)<!--/ref--> (1)）のもとで$(a^r)^s = a^{rs}$が常に成り立つ。
> 3. **振幅と回転の分離**：$a^s = a^\\sigma e^{it\\log a} = a^\\sigma\\bigl(\\cos(t\\log a) + i\\sin(t\\log a)\\bigr)$であり、とくに絶対値は
>
>    $$
>    \\lvert a^s\\rvert = a^\\sigma = a^{\\operatorname{Re}(s)}
>    $$
>
>    を満たす。ゆえにゼータ級数の各項は$n^{-s} = n^{-\\sigma} e^{-it\\log n}$、$\\lvert n^{-s}\\rvert = n^{-\\operatorname{Re}(s)}$となる。

**証明.** **(1)** $s \\mapsto s\\log a$は整関数であり、$\\exp$も整関数であるから、合成関数$s \\mapsto \\exp(s\\log a)$は連鎖律により整関数で、導関数は$\\exp'(s\\log a) \\cdot \\log a = (\\log a)a^s$である。

**(2)** <!--ref:complex-powers#prop-6-2|命題 {n}.2-->[命題 6.2](#prop-6-2)<!--/ref--> (1)より、
$$
\\begin{aligned}
a^{s_1 + s_2}
&= \\exp\\bigl((s_1 + s_2)\\log a\\bigr) = \\exp(s_1\\log a + s_2\\log a) \\\\
&= \\exp(s_1\\log a)\\exp(s_2\\log a) = a^{s_1}a^{s_2}, \\\\
(ab)^s
&= \\exp\\bigl(s\\log(ab)\\bigr) = \\exp(s\\log a + s\\log b) \\\\
&= \\exp(s\\log a)\\exp(s\\log b) = a^s b^s
\\end{aligned}
$$
が成り立つ。$s_1 = s,\\ s_2 = -s$とおけば$a^{-s} = \\frac{1}{a^s}$である。さらに$r \\in \\mathbb{R}$なら$a^r = \\exp(r\\log a) > 0$ゆえ、正底の規約（<!--ref:complex-powers#def-6-5|定義 {n}.5-->[定義 6.5](#def-6-5)<!--/ref--> (1)）のもとで実対数$\\log(a^r) = r\\log a$がそのまま使え、$(a^r)^s = \\exp(s\\log(a^r)) = \\exp(rs\\log a) = a^{rs}$となる（一般の複素底$z_1, z_2$に対する主値では、$\\operatorname{Log}(z_1 z_2) - \\operatorname{Log} z_1 - \\operatorname{Log} z_2$が$\\pm 2\\pi i$だけずれ得るため$(z_1 z_2)^s = z_1^s z_2^s$が破れることがある。具体例は<!--ex:complex-powers#exr-6-2|問題 {n}.2-->[問題 6.2](../exercises/ex06.md#exr-6-2)<!--/ex-->で調べる）。

**(3)** $s = \\sigma + it$に対して

$$
\\begin{aligned}
a^s
&= \\exp(\\sigma\\log a + it\\log a) = e^{\\sigma\\log a}e^{it\\log a} \\\\
&= a^\\sigma\\bigl(\\cos(t\\log a) + i\\sin(t\\log a)\\bigr)
\\end{aligned}
$$

であり、<!--ref:complex-powers#prop-6-2|命題 {n}.2-->[命題 6.2](#prop-6-2)<!--/ref--> (2)より$\\lvert a^s\\rvert = e^{\\sigma\\log a} = a^\\sigma$を得る。$a = n$、$s$を$-s = -\\sigma - it$に置き換えれば$n^{-s} = n^{-\\sigma}e^{-it\\log n}$および$\\lvert n^{-s}\\rvert = n^{-\\sigma}$が得られる。$\\blacksquare$

ここで立ち止まって、この式$n^{-s} = n^{-\\sigma}e^{-it\\log n}$の仕組みを具体的な数で確かめておこう。実部$\\sigma$はベクトルの長さ$n^{-\\sigma}$だけを決め（$\\sigma > 0$のときに限り$n$の増大とともに長さが縮む）、虚部$t$は回転角$-t\\log n$を与えて指数因子$e^{-it\\log n}$という長さ$1$の単位ベクトル（対数軸上の波の位相）だけを決める。たとえば$n = 2$と$n = 4$の2項をとって比べると、実軸上（$t = 0$）では$2^{-\\sigma}$も$4^{-\\sigma}$も正の実軸方向を向いた矢印として同じ向きに足されるだけである。ところが虚部を$t = \\frac{\\pi}{\\log 2}$に動かして$s = \\sigma + i\\frac{\\pi}{\\log 2}$とおくと、$t\\log 2 = \\pi$かつ$t\\log 4 = 2\\pi$より

$$
\\begin{aligned}
2^{-s} &= 2^{-\\sigma}e^{-i\\pi} = -2^{-\\sigma}, \\\\
4^{-s} &= 4^{-\\sigma}e^{-2\\pi i} = +4^{-\\sigma}
\\end{aligned}
$$

となり、$n = 2$と$n = 4$の矢印はそれぞれ負と正の向きを向いて互いを弱め合う（もっとも$\\sigma > 0$では$2^{-\\sigma} > 4^{-\\sigma}$ゆえ完全な相殺ではなく、たとえば$\\sigma = 2$で$n = 1, 2, 4$の3つの項だけをとれば$1 - \\frac{1}{4} + \\frac{1}{16} = \\frac{13}{16}$となる）。$n = 1, 2, 3, \\dots$と足し合わせる操作は複素平面上で矢印を次々に繋いでいく作業であり、$t \\ne 0$では向きが次々に回転し、とくに$\\sigma > 0$かつ$t \\ne 0$の領域では長さが縮みながら渦を巻いて、実変数のときには絶対に起きなかった**位相による干渉**を生み出すのである。

もっとも、矢印が縮みながら回転しても、普通の部分和列$S_N := \\sum_{n=1}^N n^{-s}$が収束するのは$\\sigma > 1$に限られる。実際、$\\sigma > 1$では各項の長さ$\\lvert n^{-s}\\rvert = n^{-\\sigma}$の和が収束する（<!--ref:zeta-euler#lem-4-1|第{n}章 補題 {n}.1-->[第4章 補題 4.1](./ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref--> (1)）ため、実部・虚部とも$n^{-\\sigma}$との絶対値比較から収束する。一方、$\\sigma \\le 1$では実数$t$を固定し、$\\lvert t\\rvert\\log\\lambda \\le \\frac{\\pi}{3}$を満たす$1 < \\lambda \\le 2$（$t = 0$なら$\\lambda = 2$、$t \\ne 0$なら$\\lambda = \\min\\bigl(2, \\exp(\\frac{\\pi}{3\\lvert t\\rvert})\\bigr)$）をとると、回転角$-t\\log n$の進み方が遅いため、連続した区間$N < n \\le \\lambda N$の矢印は向きのずれ$\\lvert t\\rvert\\log(n/N)$がすべて$\\frac{\\pi}{3}$以内に揃う。この区間の和$S_{\\lfloor\\lambda N\\rfloor} - S_N$に長さ$1$の$e^{it\\log N}$を掛けて基準の向きへ戻せば、各$n$（$1 \\le N < n \\le \\lambda N$）で$\\cos\\bigl(t\\log(n/N)\\bigr) \\ge \\frac{1}{2}$かつ$\\sigma \\le 1$より$n^{-\\sigma} \\ge n^{-1} \\ge \\frac{1}{\\lambda N}$であるから、各項の実部は$\\frac{n^{-\\sigma}}{2} \\ge \\frac{1}{2\\lambda N}$以上となり、項数は$\\lfloor\\lambda N\\rfloor - N > (\\lambda - 1)N - 1$個ある。したがって$(\\lambda - 1)N \\ge 2$なるすべての自然数$N$で

$$
\\begin{aligned}
\\bigl\\lvert S_{\\lfloor\\lambda N\\rfloor} - S_N\\bigr\\rvert
&\\ge \\sum_{N < n \\le \\lambda N} \\operatorname{Re}\\bigl(e^{it\\log N} n^{-s}\\bigr) \\\\
&\\ge \\frac{\\lfloor\\lambda N\\rfloor - N}{2\\lambda N}
> \\frac{\\lambda - 1}{4\\lambda} > 0
\\end{aligned}
$$

となり、連続した区間の和が$N \\to \\infty$で$0$に近づかないため$S_N$の収束に矛盾する。ゆえに有限部分和の動きだけで無限級数の収束や零点は判定できず、$\\sigma \\le 1$での有限部分和は後の章で解析接続により定める$\\zeta(s)$とは明確に区別しなければならない。

<a id="fig-06-01"></a>
::: figure fig-06-01 対話型図解 6.1：$n^{-\\sigma - it}$の回転ベクトルとDomain Coloring入門
実部$\\sigma$と虚部$t$のスライダーを動かしながら、$n = 1, 2, 3, \\dots$に対応するベクトル$n^{-\\sigma - it}$が長さ$n^{-\\sigma}$・回転角$-t\\log n$で折れ曲がりつつ有限部分和$\\sum_{n=1}^N n^{-s}$を描く様子と、複素関数の偏角を色相・絶対値を明度で可視化するDomain Coloringの仕組みを体験する図解。なお有限和$\\sum_{n=1}^N n^{-s}$が$\\zeta(s)$へ収束するのは$\\sigma > 1$に限られ、$\\sigma \\le 1$における有限和の軌跡は後の章で定義する解析接続後の$\\zeta(s)$の値そのものとは区別して見る必要がある。
:::
実部$\\sigma$は矢印の長さ$n^{-\\sigma}$を、虚部$t$は回転角$-t\\log n$を決める、というこの役割分担は後半のすべてを支配する構造である。

::: tip ここを覚えておこう（後の章への伏線）：位相$-t\\log n$が素数の波と零点を生む仕組み
<!--ref:complex-powers#prop-6-3|命題 {n}.3-->[命題 6.3](#prop-6-3)<!--/ref--> (3)で得た$n^{-s} = n^{-\\sigma}e^{-it\\log n}$は、複素変数$s = \\sigma + it$の虚部$t$が**自然数$n$の対数スケール$\\log n$の上を走る周波数**として働くことを告げています。

異なる素数の対数$\\log 2, \\log 3, \\log 5, \\dots$は、有限個の有理係数一次関係の分母を払って指数に戻せば素因数分解の一意性からすべての係数が$0$に限られるため、$\\mathbb{Q}$上一次独立です。たとえば$\\frac{\\log 3}{\\log 2} \\notin \\mathbb{Q}$なので、任意の実数$t \\ne 0$に対して$2^{-it}$と$3^{-it}$の位相を両方同時に$1$へ揃えることはできません（両方$1$なら$t\\log 2, t\\log 3 \\in 2\\pi\\mathbb{Z}$で矛盾します）。この位相の不一致は直感的な背景を照らしますが、直線$\\operatorname{Re}(s) = 1$上の零点非存在$\\zeta(1 + it) \\ne 0$（$t \\ne 0$）の本証明には、<!--ch:pnt-->[第30章](./ch30-pnt-and-classical-wall.md)<!--/ch-->で対数展開・対数微分や三角多項式の非負性などの解析的評価を別途組み立てる必要があり、こうして示される$\\zeta(1 + it) \\ne 0$が素数定理の証明における決定的な要となります。さらに<!--ch:explicit-formula-->[第27章](./ch27-explicit-formula-and-spectrum.md)<!--/ch-->の明示公式では、非自明零点$\\rho = \\beta + i\\gamma$が$-\\frac{x^\\rho}{\\rho} = -\\frac{x^\\beta}{\\rho}e^{i\\gamma\\log x}$という項を生みます。$0 < \\beta < 1$のとき、分子$x^\\rho$の絶対値は$x^\\beta$（主項$x$で割った比は$x^{\\beta - 1}$）であり、項$-\\frac{x^\\rho}{\\rho}$全体の絶対値は$x^\\beta/\\lvert\\rho\\rvert$と増大する一方で、主項$x$で割った相対振幅は$x^{\\beta - 1}/\\lvert\\rho\\rvert$と減衰し、零点$\\rho$の虚部$\\gamma$が対数軸$\\log x$上の角周波数として素数の揺らぎ$\\psi(x) - x$に姿を現します。
:::

これで複素微分・べき級数・複素指数関数・複素対数の枝、そしてディリクレ項$n^{-s} = n^{-\\sigma}e^{-it\\log n}$の土台が揃った。しかし実軸の$s = 1$の壁を越えて$\\zeta(s)$を複素平面側へ一意に延長するには、ある領域で正則な関数が別の円の近傍までどう繋がり、なぜ局所の値だけで領域全体が縛られるのかを示す道具がまだ足りない。続く<!--ch:cauchy-integral-->[第7章](./ch07-cauchy-integral-and-analyticity.md)<!--/ch-->では複素線積分とコーシーの積分定理・積分公式を築き、「開集合の全点で1回複素微分可能である（正則である）だけで、なぜ自動的に無限回微分可能かつ局所べき級数展開可能になるのか」を証明する。そのうえで<!--ch:identity-continuation-->[第8章](./ch08-identity-theorem-and-zeta-extension.md)<!--/ch-->において一致の定理を確立し、ついに$\\zeta(s)$を$s = 1$の壁の向こうへただ一通りに延長する。

---

<a id="sec-6-5"></a>
## §6.5 演習問題

---

<a id="col-06-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――複素平面の発見からリーマン1851年学位論文の幾何学的視点へ
#### 1. 「想像上の数」から2次元の幾何学へ

18世紀のオイラーは$e^{ix} = \\cos x + i\\sin x$という驚異の公式を見出したものの、当時の多くの数学者にとって複素数$x + iy$は依然として「代数計算の途中で便宜的に現れる記号」に近かった。この見方を一変させ、複素数を「横軸が実部、縦軸が虚部の2次元平面上の点・ベクトル」として幾何学的に捉えたのが、1797年に学会発表（1799年刊行）を行った**カスパー・ヴェッセル**（Caspar Wessel）、1806年の**ジャン＝ロベール・アルガン**（Jean-Robert Argand）、そして1831年に「複素平面」を数学界に広く定着させた**カール・フリードリヒ・ガウス**（Carl Friedrich Gauss）であった。

複素数が2次元平面上の点になった瞬間、$f'(z_0) \\ne 0$における掛け算$w \\mapsto f'(z_0)w$は「拡大と回転の合成（相似変換）」という鮮やかな幾何学的意味を帯びた（$f'(z_0) = 0$では零写像になる）。そして全微分可能性のもとで成り立つコーシー＝リーマンの方程式（単に1点で偏微分係数が方程式を満たすだけでは不十分であることは<!--ex:complex-powers#exr-6-1|問題 {n}.1-->[問題 6.1](../exercises/ex06.md#exr-6-1)<!--/ex-->で確かめる）は、$f'(z_0) \\ne 0$の点において「写像が局所的に向きと角度を保つ（向きを保つ等角性）」という幾何学的条件そのものとして姿を現したのである。

#### 2. 25歳のリーマンが学位論文（1851年）で起こした思想の転換

この幾何学的視点を複素関数論の根幹に据え直したのが、当時25歳（1826年9月17日生まれ）のリーマンであった。1851年12月のゲッティンゲン大学学位論文『複素変数の関数の一般理論の基礎』（[\`[Rie1851]\`](../references/bibliography.md#bib-rie1851)）は、関数の捉え方を根底から書き換えるものであった。

それまでの数学では、関数とはまず「$x$の多項式やべき級数など、明示的な式で書かれたもの」と考えられがちだった。これに対してリーマンは、具体的な表示式そのものではなく、領域上で複素微分可能であること（現代の言葉で整理すれば、全微分可能性とコーシー＝リーマンの方程式に支えられた局所的な幾何学的条件）を出発点に関数論を組み立てる立場を前面に打ち出した。さらにリーマンは、<!--ref:complex-powers#sec-6-4|§{n}.4-->[§6.4](#sec-6-4)<!--/ref-->で見たようにスリット平面上の1価の主値$\\operatorname{Log} z$だけでは原点の周りを連続的に$1$周できず、$e^w = z$の解を原点の周りで反時計回りに連続的に追うと$1$周ごとに値が$+2\\pi i$だけずれていく対数のような多価的現象を自然に扱うため、複素平面を何枚も切り貼りして繋ぐ舞台（後の**リーマン面**）の構想までこの学位論文で打ち出している。8年後の1859年論文（[\`[Rie1859]\`](../references/bibliography.md#bib-rie1859)）でリーマンがゼータ関数を複素平面全域へ解き放てたのは、25歳の学位論文で鍛え上げたこの幾何学的視野があったからこそであった。
:::
`,vn=`# 第<!--chnum:complex-powers-->6<!--/chnum-->章 演習問題

以下の各問題は、<!--ref:preface#sec-1-1|{label}-->[第1章](../chapters/ch01-preface.md#sec-1-1)<!--/ref-->〜<!--ref:complex-powers#sec-6-1|{label}（§{n}.1〜§{n}.4）-->[第6章（§6.1〜§6.4）](../chapters/ch06-holomorphic-and-complex-powers.md#sec-6-1)<!--/ref-->で導入した定義・補題・命題・定理および大学初年次の微分積分学・線形代数・集合と位相のみを用いて解くことができる。

---

<a id="exr-6-1"></a>
### 問題 6.1（計算・証明｜★★☆）
コーシー＝リーマンの方程式の幾何学的・解析的意味および境界的な反例を次の3問で確かめよ。

1. 領域$\\Omega \\subset \\mathbb{C}$上の正則関数$f(x + iy) = u(x, y) + i v(x, y)$について、実部$u$と虚部$v$が$\\Omega$上で$C^2$級であると仮定する（後の<!--ch:cauchy-integral-->[第7章](../chapters/ch07-cauchy-integral-and-analyticity.md)<!--/ch-->で、実はすべての正則関数が自動的に$C^\\infty$級であることが証明される）。このとき$u, v$はともに**ラプラス方程式**（Laplace's equation）
   $$
   \\Delta u := \\frac{\\partial^2 u}{\\partial x^2} + \\frac{\\partial^2 u}{\\partial y^2} = 0, \\qquad \\Delta v := \\frac{\\partial^2 v}{\\partial x^2} + \\frac{\\partial^2 v}{\\partial y^2} = 0
   $$
   を満たす（すなわち**調和関数**、harmonic function である）ことを証明せよ。
2. 実2変数関数$u(x, y) := x^3 - 3xy^2 + 2x$が$\\mathbb{R}^2$上で調和関数であることを確かめ、$f(0) = i$を満たす整関数$f(x + iy) = u(x, y) + iv(x, y)$を1つ決定し、それを$z = x + iy$の多項式として表せ。
3. 関数$f\\colon \\mathbb{C} \\to \\mathbb{C}$を
   $$
   f(x + iy) := \\begin{cases} \\dfrac{xy}{x^2 + y^2} & \\bigl((x, y) \\ne (0, 0)\\bigr), \\\\[1ex] 0 & \\bigl((x, y) = (0, 0)\\bigr) \\end{cases}
   $$
   （虚部$v \\equiv 0$）と定める。このとき原点$(0, 0)$において4つの偏微分係数$\\frac{\\partial u}{\\partial x}(0, 0), \\frac{\\partial u}{\\partial y}(0, 0), \\frac{\\partial v}{\\partial x}(0, 0), \\frac{\\partial v}{\\partial y}(0, 0)$がすべて存在し、かつコーシー＝リーマンの方程式を満たすにもかかわらず、$f$は$z = 0$で連続ですらなく複素微分可能でもないことを示せ。

::: details ヒント
1. <!--ref:complex-powers#thm-6-1|定理 {n}.1-->[定理 6.1](../chapters/ch06-holomorphic-and-complex-powers.md#thm-6-1)<!--/ref-->の2式をさらに偏微分し、シュワルツの定理を用いる。
2. コーシー＝リーマンの方程式の一方を積分して未定関数を置き、もう一方と$f(0) = i$で確定する。
3. 偏微分係数は座標軸上の値から定義通りに求め、不連続性は斜めの直線に沿って原点へ近づけて確かめる。
:::

::: details 解答
1. <!--ref:complex-powers#thm-6-1|定理 {n}.1-->[定理 6.1](../chapters/ch06-holomorphic-and-complex-powers.md#thm-6-1)<!--/ref-->により、$\\Omega$上でコーシー＝リーマンの方程式$\\frac{\\partial u}{\\partial x} = \\frac{\\partial v}{\\partial y}$、$\\frac{\\partial u}{\\partial y} = -\\frac{\\partial v}{\\partial x}$が成り立つ。$u, v$は$C^2$級であるから、シュワルツの定理により混合偏微分の順序を交換できる：$\\frac{\\partial^2 v}{\\partial x \\partial y} = \\frac{\\partial^2 v}{\\partial y \\partial x}$および$\\frac{\\partial^2 u}{\\partial x \\partial y} = \\frac{\\partial^2 u}{\\partial y \\partial x}$。第1式を$x$で、第2式を$y$で偏微分して足し合わせると、
   $$
   \\frac{\\partial^2 u}{\\partial x^2} + \\frac{\\partial^2 u}{\\partial y^2} = \\frac{\\partial^2 v}{\\partial x \\partial y} - \\frac{\\partial^2 v}{\\partial y \\partial x} = 0
   $$
   を得る。同様に第1式を$y$で、第2式を$x$で偏微分して引けば、
   $$
   \\frac{\\partial^2 v}{\\partial x^2} + \\frac{\\partial^2 v}{\\partial y^2} = \\frac{\\partial^2 u}{\\partial y \\partial x} - \\frac{\\partial^2 u}{\\partial x \\partial y} = 0
   $$
   が証明された。

2. $u(x, y) = x^3 - 3xy^2 + 2x$の2階偏導関数を計算すると、
   $$
   \\begin{aligned}
   \\frac{\\partial u}{\\partial x} &= 3x^2 - 3y^2 + 2, \\qquad \\frac{\\partial^2 u}{\\partial x^2} = 6x, \\\\
   \\frac{\\partial u}{\\partial y} &= -6xy, \\qquad \\frac{\\partial^2 u}{\\partial y^2} = -6x
   \\end{aligned}
   $$
   となるため、$\\Delta u = 6x - 6x = 0$であり確かに調和関数である。

   コーシー＝リーマンの方程式の第1式$\\frac{\\partial v}{\\partial y} = \\frac{\\partial u}{\\partial x} = 3x^2 - 3y^2 + 2$を$y$で積分すると、$x$のみの$C^1$級関数$C(x)$により
   $$
   v(x, y) = 3x^2 y - y^3 + 2y + C(x)
   $$
   と書ける。これを$x$で偏微分して第2式$-\\frac{\\partial u}{\\partial y} = 6xy$と等置すると、
   $$
   \\frac{\\partial v}{\\partial x} = 6xy + C'(x) = 6xy \\implies C'(x) = 0
   $$
   となり、$C(x) = c_0$（実定数）と定まる。条件$f(0) = u(0, 0) + iv(0, 0) = i c_0 = i$より$c_0 = 1$である。よって$v(x, y) = 3x^2 y - y^3 + 2y + 1$となる。$u, v$は多項式ゆえ$C^1$級であり、コーシー＝リーマンの方程式を満たすため<!--ref:complex-powers#thm-6-1|定理 {n}.1-->[定理 6.1](../chapters/ch06-holomorphic-and-complex-powers.md#thm-6-1)<!--/ref--> (2)より$f = u + iv$は整関数である（<!--ref:complex-powers#prop-6-1|命題 {n}.1-->[命題 6.1](../chapters/ch06-holomorphic-and-complex-powers.md#prop-6-1)<!--/ref--> (2)より虚部が定数差を除き一意ゆえ、条件$f(0)=i$で一意に決まる）。$z = x + iy$で整理すると、$z^3 = (x + iy)^3 = (x^3 - 3xy^2) + i(3x^2y - y^3)$であるから、
   $$
   f(z) = (x^3 - 3xy^2 + 2x) + i(3x^2y - y^3 + 2y + 1) = z^3 + 2z + i.
   $$

3. 座標軸上で$u(x, 0) = u(0, y) = 0$であり、また$v \\equiv 0$である。したがって原点$(0, 0)$における各偏微分係数は、定義より
   $$
   \\begin{aligned}
   \\frac{\\partial u}{\\partial x}(0, 0) &= \\lim_{t \\to 0} \\frac{u(t, 0) - u(0, 0)}{t} = \\lim_{t \\to 0} \\frac{0 - 0}{t} = 0, \\\\
   \\frac{\\partial u}{\\partial y}(0, 0) &= \\lim_{t \\to 0} \\frac{u(0, t) - u(0, 0)}{t} = \\lim_{t \\to 0} \\frac{0 - 0}{t} = 0, \\\\
   \\frac{\\partial v}{\\partial x}(0, 0) &= 0, \\qquad \\frac{\\partial v}{\\partial y}(0, 0) = 0
   \\end{aligned}
   $$
   としてすべて存在し、$\\frac{\\partial u}{\\partial x}(0, 0) = \\frac{\\partial v}{\\partial y}(0, 0) = 0$および$\\frac{\\partial u}{\\partial y}(0, 0) = -\\frac{\\partial v}{\\partial x}(0, 0) = 0$が成り立つ。

   しかし直線$y = x$（$x \\ne 0$）に沿って$z = x + ix \\to 0$とすると、
   $$
   \\lim_{x \\to 0} f(x + ix) = \\lim_{x \\to 0} \\frac{x^2}{x^2 + x^2} = \\frac{1}{2} \\ne 0 = f(0)
   $$
   となる。ゆえに$f$は$z = 0$で連続ですらなく、複素微分可能でもない。$\\blacksquare$
:::

---

<a id="exr-6-2"></a>
### 問題 6.2（計算・証明｜★★☆）
スリット平面$U_0 := \\mathbb{C} \\setminus (-\\infty, 0]$上の複素対数の主値$\\operatorname{Log} z = \\log\\lvert z\\rvert + i\\operatorname{Arg} z\\ (\\operatorname{Arg} z \\in (-\\pi, \\pi))$および複素べきの主値$z^s := \\exp(s\\operatorname{Log} z)$について、指数法則が成り立つ範囲と破れる仕組みを調べよ。

1. 任意の$z \\in U_0$と任意の$s_1, s_2 \\in \\mathbb{C}$に対して、$z^{s_1 + s_2} = z^{s_1}z^{s_2}$が常に成り立つことを示せ。
2. $z_1, z_2 \\in U_0$かつ積$z_1 z_2 \\in U_0$となる2数に対し、差$\\operatorname{Log}(z_1 z_2) - \\operatorname{Log} z_1 - \\operatorname{Log} z_2$がとり得る値は$-2\\pi i, 0, +2\\pi i$の3つに限られることを証明せよ。さらに$\\operatorname{Arg} z_1 + \\operatorname{Arg} z_2$の範囲で場合分けし、どのときに$0$、$+2\\pi i$、$-2\\pi i$になるか決定せよ。
3. 上の結果を用いて、主値では$(z_1 z_2)^s \\ne z_1^s z_2^s$および$(z^{s_1})^{s_2} \\ne z^{s_1 s_2}$となる具体的な複素数$z, z_1, z_2 \\in U_0$および$s, s_1, s_2 \\in \\mathbb{C}$の例をそれぞれ1組ずつ挙げ、両辺の値を実際に計算して確かめよ。
4. 一方、正の実数$a, b > 0$と任意の$s \\in \\mathbb{C}$に対しては常に$(ab)^s = a^s b^s$および$a^{-s}b^{-s} = (ab)^{-s}$が成り立つこと（とくに<!--ch:zeta-euler-->[第4章](../chapters/ch04-zeta-and-euler-product.md)<!--/ch-->・<!--ch:complex-powers-->[第6章](../chapters/ch06-holomorphic-and-complex-powers.md)<!--/ch-->で扱う$m^{-s}n^{-s} = (mn)^{-s}$に一切の例外がないこと）を確認せよ。

::: details ヒント
1. 定義$z^s = \\exp(s\\operatorname{Log} z)$と<!--ref:complex-powers#prop-6-2|命題 {n}.2-->[命題 6.2](../chapters/ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref--> (1)を使う。
2. $\\exp$をとって差が$2\\pi i k\\ (k \\in \\mathbb{Z})$の形であることを導き、実部が$0$であることと$\\operatorname{Arg} z_1, \\operatorname{Arg} z_2 \\in (-\\pi, \\pi)$を用いて$k$の範囲を絞る。
3. たとえば$z_1 = z_2 = e^{2\\pi i/3}$、$s = \\frac{1}{2}$や、$z = e^{2\\pi i/3}$、$s_1 = 2, s_2 = \\frac{1}{2}$などを試してみる。
:::

::: details 解答
1. <!--ref:complex-powers#prop-6-2|命題 {n}.2-->[命題 6.2](../chapters/ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref--> (1)より
   $$
   \\begin{aligned}
   z^{s_1 + s_2}
   &= \\exp\\bigl((s_1 + s_2)\\operatorname{Log} z\\bigr) \\\\
   &= \\exp(s_1\\operatorname{Log} z + s_2\\operatorname{Log} z) \\\\
   &= \\exp(s_1\\operatorname{Log} z)\\exp(s_2\\operatorname{Log} z) = z^{s_1}z^{s_2}.
   \\end{aligned}
   $$

2. $\\operatorname{Log}$の定義より$\\exp\\bigl(\\operatorname{Log}(z_1 z_2)\\bigr) = z_1 z_2 = \\exp(\\operatorname{Log} z_1)\\exp(\\operatorname{Log} z_2) = \\exp(\\operatorname{Log} z_1 + \\operatorname{Log} z_2)$である。よって<!--ref:complex-powers#prop-6-2|命題 {n}.2-->[命題 6.2](../chapters/ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref--> (3)から、ある整数$k \\in \\mathbb{Z}$が存在して
   $$
   \\operatorname{Log}(z_1 z_2) - \\operatorname{Log} z_1 - \\operatorname{Log} z_2 = 2\\pi i k
   $$
   となる。両辺の実部は$\\log\\lvert z_1 z_2\\rvert - \\log\\lvert z_1\\rvert - \\log\\lvert z_2\\rvert = 0$であるから、虚部を比べて
   $$
   \\operatorname{Arg}(z_1 z_2) - (\\operatorname{Arg} z_1 + \\operatorname{Arg} z_2) = 2\\pi k
   $$
   を得る。$\\theta_j := \\operatorname{Arg} z_j \\in (-\\pi, \\pi)\\ (j = 1, 2)$とおくと、$\\theta_1 + \\theta_2 \\in (-2\\pi, 2\\pi)$かつ$\\operatorname{Arg}(z_1 z_2) \\in (-\\pi, \\pi)$であるから、左辺$2\\pi k$は$(-3\\pi, 3\\pi)$に含まれる。よって整数$k$は$k \\in \\{-1, 0, 1\\}$に限られ、差は$-2\\pi i, 0, +2\\pi i$のいずれかである。

   さらに$z_1 z_2 \\notin (-\\infty, 0]$より$\\theta_1 + \\theta_2 \\ne \\pm \\pi$であり、$\\theta_1 + \\theta_2 + 2\\pi k \\in (-\\pi, \\pi)$から差$\\Delta := \\operatorname{Log}(z_1 z_2) - \\operatorname{Log} z_1 - \\operatorname{Log} z_2 = 2\\pi i k$は各場合で一意に定まる：
   - $-\\pi < \\theta_1 + \\theta_2 < \\pi$のとき：$k = 0$（$\\Delta = 0$）。
   - $\\pi < \\theta_1 + \\theta_2 < 2\\pi$のとき：$k = -1$（$\\Delta = -2\\pi i$）。
   - $-2\\pi < \\theta_1 + \\theta_2 < -\\pi$のとき：$k = 1$（$\\Delta = +2\\pi i$）。

3. **例1（$(z_1 z_2)^s \\ne z_1^s z_2^s$）**：$z_1 = z_2 := e^{2\\pi i/3} \\in U_0$、$s := \\frac{1}{2}$とおく。このとき$z_1 z_2 = e^{4\\pi i/3} = e^{-2\\pi i/3} \\in U_0$であり、$\\operatorname{Log} z_1 = \\operatorname{Log} z_2 = \\frac{2\\pi i}{3}$、$\\operatorname{Log}(z_1 z_2) = -\\frac{2\\pi i}{3}$である（ちょうど上の第2の場合、差は$-2\\pi i$となる）。したがって
   $$
   (z_1 z_2)^{1/2} = \\exp\\left(\\frac{1}{2}\\cdot\\left(-\\frac{2\\pi i}{3}\\right)\\right) = e^{-\\pi i/3} = \\frac{1 - i\\sqrt{3}}{2}
   $$
   である一方、
   $$
   \\begin{aligned}
   z_1^{1/2} z_2^{1/2}
   &= \\exp\\left(\\frac{1}{2}\\cdot\\frac{2\\pi i}{3}\\right)\\cdot \\exp\\left(\\frac{1}{2}\\cdot\\frac{2\\pi i}{3}\\right) \\\\
   &= e^{\\pi i/3}e^{\\pi i/3} = e^{2\\pi i/3} = \\frac{-1 + i\\sqrt{3}}{2}
   \\end{aligned}
   $$
   となり、$(z_1 z_2)^{1/2} = - z_1^{1/2}z_2^{1/2} \\ne z_1^{1/2}z_2^{1/2}$である。

   **例2（$(z^{s_1})^{s_2} \\ne z^{s_1 s_2}$）**：$z := e^{2\\pi i/3} \\in U_0$、$s_1 := 2$、$s_2 := \\frac{1}{2}$とおく。すると$z^{s_1} = e^{4\\pi i/3} = e^{-2\\pi i/3} \\in U_0$なので、
   $$
   \\begin{aligned}
   (z^2)^{1/2}
   &= \\exp\\left(\\frac{1}{2}\\operatorname{Log}\\bigl(e^{-2\\pi i/3}\\bigr)\\right) \\\\
   &= e^{-\\pi i/3} \\ne e^{2\\pi i/3} = z^{2 \\cdot (1/2)} = z.
   \\end{aligned}
   $$

4. 正の実数$a, b > 0$に対しては$\\operatorname{Arg} a = \\operatorname{Arg} b = 0$ゆえ(2)の$k = 0$の場合となり$\\operatorname{Log}(ab) = \\log a + \\log b$が成り立つ。よって任意の$s \\in \\mathbb{C}$で$(ab)^s = \\exp\\bigl(s(\\log a + \\log b)\\bigr) = a^s b^s$、さらに$s$を$-s$に置き換えて$a^{-s}b^{-s} = (ab)^{-s}$（特に$m^{-s}n^{-s} = (mn)^{-s}$）が例外なく成り立つ。$\\blacksquare$
:::

---

<a id="exr-6-3"></a>
### 問題 6.3（計算・証明｜★★☆）
べき級数$L(z) := \\sum_{n=1}^\\infty \\frac{z^n}{n}$と複素対数$\\operatorname{Log}(1 - z)$の関係について、次を証明せよ。

1. べき級数$L(z) = \\sum_{n=1}^\\infty \\frac{z^n}{n}$の収束半径が$R = 1$であることを<!--ref:complex-powers#thm-6-2|定理 {n}.2-->[定理 6.2](../chapters/ch06-holomorphic-and-complex-powers.md#thm-6-2)<!--/ref-->から示し、開円板$D(0, 1)$上で$L$が正則であり$L'(z) = \\frac{1}{1 - z}$を満たすことを示せ。
2. 任意の$z \\in D(0, 1)$に対して$1 - z$がスリット平面$U_0 = \\mathbb{C} \\setminus (-\\infty, 0]$に属することを確かめ、<!--ref:complex-powers#prop-6-1|命題 {n}.1-->[命題 6.1](../chapters/ch06-holomorphic-and-complex-powers.md#prop-6-1)<!--/ref--> (1)を用いてすべての$z \\in D(0, 1)$で
   $$
   -\\operatorname{Log}(1 - z) = \\sum_{n=1}^\\infty \\frac{z^n}{n}
   $$
   が成り立つことを導け（<!--ref:complex-powers#thm-6-4|定理 {n}.4-->[定理 6.4](../chapters/ch06-holomorphic-and-complex-powers.md#thm-6-4)<!--/ref--> (3)で$w = -z$とした場合の直接検証）。
3. 収束円周上の点$z = -1$および$z = i$で級数$\\sum_{n=1}^\\infty \\frac{z^n}{n}$がどう振る舞うかを調べ、特に$z = -1$では交代調和級数$\\sum_{n=1}^\\infty \\frac{(-1)^n}{n} = -\\log 2 = -\\operatorname{Log}(1 - (-1))$が成り立つ一方、$z = 1$では発散することを確認せよ。

::: details ヒント
1. $n^{1/n} \\to 1$を示して収束半径を求め、<!--ref:complex-powers#thm-6-3|定理 {n}.3-->[定理 6.3](../chapters/ch06-holomorphic-and-complex-powers.md#thm-6-3)<!--/ref-->の項別微分を用いる。
2. $\\operatorname{Re}(1 - z) > 0$から$1 - z \\in U_0$を確かめ、$h(z) := L(z) + \\operatorname{Log}(1 - z)$の導関数と$h(0)$を調べる。
3. $z = -1$は<!--ex:zeta-wall#exr-5-1|第{n}章 問題 {n}.1-->[第5章 問題 5.1](./ex05.md#exr-5-1)<!--/ex--> (3)を用いる。$z = i$は部分和を実部・虚部に分けて調べ、虚部の和は$\\frac{1}{1+x^2}$の有限等比展開を$[0, 1]$で積分して求める。
:::

::: details 解答
1. $c_0 = 0,\\ c_n = \\frac{1}{n}\\ (n \\ge 1)$とおくと、$\\lim_{n\\to\\infty}\\frac{\\log n}{n} = 0$と指数関数の連続性より$\\lim_{n\\to\\infty} n^{1/n} = \\lim_{n\\to\\infty}\\exp\\bigl(\\frac{\\log n}{n}\\bigr) = e^0 = 1$であるから、
   $$
   \\alpha = \\limsup_{n \\to \\infty} \\lvert c_n\\rvert^{1/n} = \\lim_{n \\to \\infty} n^{-1/n} = 1.
   $$
   よって<!--ref:complex-powers#thm-6-2|定理 {n}.2-->[定理 6.2](../chapters/ch06-holomorphic-and-complex-powers.md#thm-6-2)<!--/ref-->（コーシー＝アダマールの公式）より収束半径は$R = \\frac{1}{1} = 1$である。したがって<!--ref:complex-powers#thm-6-3|定理 {n}.3-->[定理 6.3](../chapters/ch06-holomorphic-and-complex-powers.md#thm-6-3)<!--/ref--> (2)により$L(z)$は$D(0, 1)$上で正則であり、すべての$z \\in D(0, 1)$に対して項別微分
   $$
   L'(z) = \\sum_{n=1}^\\infty n\\cdot \\frac{z^{n-1}}{n} = \\sum_{n=0}^\\infty z^n = \\frac{1}{1 - z}
   $$
   が成り立つ。
2. 任意の$z \\in D(0, 1)$について$\\operatorname{Re}(z) \\le \\lvert z\\rvert < 1$であるから、$\\operatorname{Re}(1 - z) = 1 - \\operatorname{Re}(z) > 0$となり、とくに$1 - z \\notin (-\\infty, 0]$、すなわち$1 - z \\in U_0$である。<!--ref:complex-powers#thm-6-4|定理 {n}.4-->[定理 6.4](../chapters/ch06-holomorphic-and-complex-powers.md#thm-6-4)<!--/ref--> (3)と合成関数の微分法則により、$D(0, 1)$上で$z \\mapsto \\operatorname{Log}(1 - z)$は正則であり、導関数は$\\frac{1}{1 - z}\\cdot (-1) = -\\frac{1}{1 - z}$に等しい。

   よって$h(z) := L(z) + \\operatorname{Log}(1 - z)$は領域$D(0, 1)$上で正則かつ$h'(z) = \\frac{1}{1 - z} - \\frac{1}{1 - z} = 0$を満たす。<!--ref:complex-powers#prop-6-1|命題 {n}.1-->[命題 6.1](../chapters/ch06-holomorphic-and-complex-powers.md#prop-6-1)<!--/ref--> (1)より$h$は定数関数であり、$h(z) = h(0) = L(0) + \\operatorname{Log} 1 = 0 + 0 = 0$であるから、すべての$z \\in D(0, 1)$に対して$-\\operatorname{Log}(1 - z) = L(z) = \\sum_{n=1}^\\infty \\frac{z^n}{n}$が成り立つ。
3. $z = 1$では調和級数$\\sum_{n=1}^\\infty \\frac{1}{n}$となり発散する（<!--ref:zeta-euler#lem-4-1|第{n}章 補題 {n}.1-->[第4章 補題 4.1](../chapters/ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref--> (1)）。また$\\lvert z\\rvert = 1$では$\\left\\lvert \\frac{z^n}{n}\\right\\rvert = \\frac{1}{n}$ゆえ、$z = -1, i$のいずれでも絶対収束しない。

   一方、$z = -1$のときは交代調和級数として条件収束し、<!--ex:zeta-wall#exr-5-1|第{n}章 問題 {n}.1-->[第5章 問題 5.1](./ex05.md#exr-5-1)<!--/ex--> (3)より
   $$
   \\begin{aligned}
   \\sum_{n=1}^\\infty \\frac{(-1)^n}{n}
   &= -\\sum_{n=1}^\\infty \\frac{(-1)^{n-1}}{n} \\\\
   &= -\\log 2 \\\\
   &= -\\operatorname{Log}\\bigl(1 - (-1)\\bigr)
   \\end{aligned}
   $$
   が成り立つ。

   次に$z = i$のとき、$N \\ge 2$に対する部分和$S_N := \\sum_{n=1}^N \\frac{i^n}{n}$を偶数項（$i^{2m} = (-1)^m$）と奇数項（$i^{2m+1} = i(-1)^m$）に分けると、
   $$
   \\begin{aligned}
   \\operatorname{Re} S_N &= \\sum_{m=1}^{\\lfloor N/2\\rfloor} \\frac{(-1)^m}{2m}, \\\\
   \\operatorname{Im} S_N &= \\sum_{m=0}^{\\lfloor (N-1)/2\\rfloor} \\frac{(-1)^m}{2m + 1}
   \\end{aligned}
   $$
   となる。$N \\to \\infty$で実部は$\\frac{1}{2}\\sum_{m=1}^\\infty \\frac{(-1)^m}{m} = -\\frac{1}{2}\\log 2$に収束する。虚部については、任意の$M \\in \\mathbb{Z}_{\\ge 0}$と$x \\in [0, 1]$に対する有限等比展開
   $$
   \\frac{1}{1 + x^2} = \\sum_{m=0}^M (-1)^m x^{2m} + \\frac{(-1)^{M+1} x^{2M+2}}{1 + x^2}
   $$
   を$[0, 1]$で積分すると$\\int_0^1 \\frac{dx}{1 + x^2} = [\\arctan x]_0^1 = \\frac{\\pi}{4}$ゆえ、剰余は
   $$
   \\begin{aligned}
   \\left\\lvert \\frac{\\pi}{4} - \\sum_{m=0}^M \\frac{(-1)^m}{2m + 1}\\right\\rvert
   &= \\int_0^1 \\frac{x^{2M+2}}{1 + x^2}\\,dx \\\\
   &\\le \\int_0^1 x^{2M+2}\\,dx = \\frac{1}{2M + 3}
   \\end{aligned}
   $$
   と評価される。$M \\to \\infty$として$\\lim_{N \\to \\infty}\\operatorname{Im} S_N = \\sum_{m=0}^\\infty \\frac{(-1)^m}{2m + 1} = \\frac{\\pi}{4}$が従うため、級数$\\sum_{n=1}^\\infty \\frac{i^n}{n}$は条件収束して
   $$
   \\sum_{n=1}^\\infty \\frac{i^n}{n} = -\\frac{1}{2}\\log 2 + i\\frac{\\pi}{4} = -\\operatorname{Log}(1 - i)
   $$
   となる（$\\lvert 1 - i\\rvert = \\sqrt{2}$、$\\operatorname{Arg}(1 - i) = -\\frac{\\pi}{4}$）。$\\blacksquare$
:::

---

<a id="exr-6-4"></a>
### 問題 6.4（証明｜★★★）
複素ディリクレ多項式$D_N(s) := \\sum_{n=1}^N n^{-s}\\ (s = \\sigma + it,\\ \\sigma, t \\in \\mathbb{R})$の振動と絶対値について、<!--ref:complex-powers#prop-6-3|命題 {n}.3-->[命題 6.3](../chapters/ch06-holomorphic-and-complex-powers.md#prop-6-3)<!--/ref--> (3)を用いて次を証明せよ（この等号条件の分析は、$N \\ge 3$かつ実数$t \\ne 0$では各項$n^{-it} = e^{-it\\log n}$の位相が揃いきらないことを三角関数で比べる直感を与えるものである。なお有限ディリクレ多項式の狭義不等式だけでは極限の非消滅は導けず、実数$t \\ne 0$に対する$\\zeta(1 + it) \\ne 0$の本証明は<!--ch:pnt-->[第30章](../chapters/ch30-pnt-and-classical-wall.md)<!--/ch-->で別の解析的評価により行う）。

1. 任意の$N \\in \\mathbb{N}$と$s = \\sigma + it$に対して、実部$\\operatorname{Re} D_N(\\sigma + it) = \\sum_{n=1}^N n^{-\\sigma}\\cos(t\\log n)$を確かめ、さらにすべての$N \\ge 1$と$\\sigma, t \\in \\mathbb{R}$に対して
   $$
   \\lvert D_N(\\sigma + it)\\rvert \\le D_N(\\sigma)
   $$
   が成り立つことを示せ。
2. 等号$\\lvert D_N(\\sigma + it)\\rvert = D_N(\\sigma)$が成り立つ$t \\in \\mathbb{R}$を調べよ。$N = 2$のときは$t \\ne 0$の解が存在する一方、$N \\ge 3$のときは等号成立の必要十分条件が$t = 0$に限られることを<!--ref:arithmetic-abel#thm-2-1|第{n}章 定理 {n}.1-->[第2章 定理 2.1](../chapters/ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->（算術の基本定理）を用いて証明せよ。

::: details ヒント
1. <!--ref:complex-powers#prop-6-3|命題 {n}.3-->[命題 6.3](../chapters/ch06-holomorphic-and-complex-powers.md#prop-6-3)<!--/ref--> (3)で$n^{-\\sigma - it}$を極形式・三角関数で表し、三角不等式を適用する。
2. 等号が成り立つとき$z := D_N(\\sigma + it)$は$\\lvert z\\rvert = D_N(\\sigma) \\ge 1$より$z \\ne 0$であるから、単位複素数$\\alpha := \\overline{z}/\\lvert z\\rvert$を掛けて$\\operatorname{Re}(\\alpha z)$を比較し、各項の位相$e^{-it\\log n}$の条件へ帰着させる。$N \\ge 3$では$n = 2, 3$の条件と算術の基本定理で背理法を用いる。
:::

::: details 解答
1. <!--ref:complex-powers#prop-6-3|命題 {n}.3-->[命題 6.3](../chapters/ch06-holomorphic-and-complex-powers.md#prop-6-3)<!--/ref--> (3)より$n^{-\\sigma - it} = n^{-\\sigma}e^{-it\\log n} = n^{-\\sigma}\\bigl(\\cos(t\\log n) - i\\sin(t\\log n)\\bigr)$であるから、
   $$
   \\operatorname{Re} D_N(\\sigma + it) = \\sum_{n=1}^N n^{-\\sigma}\\cos(t\\log n)
   $$
   である。また三角不等式と$\\lvert n^{-\\sigma - it}\\rvert = n^{-\\sigma}$より、
   $$
   \\begin{aligned}
   \\lvert D_N(\\sigma + it)\\rvert
   &= \\left\\lvert \\sum_{n=1}^N n^{-\\sigma - it}\\right\\rvert \\\\
   &\\le \\sum_{n=1}^N \\lvert n^{-\\sigma - it}\\rvert = \\sum_{n=1}^N n^{-\\sigma} = D_N(\\sigma)
   \\end{aligned}
   $$
   が成り立つ。
2. まず任意の$N \\ge 1$と$\\sigma, t \\in \\mathbb{R}$に対し、$\\lvert D_N(\\sigma + it)\\rvert = D_N(\\sigma)$と「すべての$n \\in \\{1, \\dots, N\\}$で$e^{-it\\log n} = 1$」が同値であることを示す。

   **十分性**：すべての$n \\in \\{1, \\dots, N\\}$で$e^{-it\\log n} = 1$ならば、$D_N(\\sigma + it) = \\sum_{n=1}^N n^{-\\sigma} = D_N(\\sigma) > 0$より等号が成り立つ。

   **必要性**：$\\lvert D_N(\\sigma + it)\\rvert = D_N(\\sigma)$と仮定する。$z := D_N(\\sigma + it)$とおくと$\\lvert z\\rvert = D_N(\\sigma) \\ge 1 > 0$ゆえ$z \\ne 0$であり、単位複素数$\\alpha := \\frac{\\overline{z}}{\\lvert z\\rvert}$を掛けると$\\alpha z = \\lvert z\\rvert = D_N(\\sigma)$となる。実部をとると
   $$
   \\begin{aligned}
   \\sum_{n=1}^N n^{-\\sigma}
   &= \\lvert z\\rvert = \\operatorname{Re}(\\alpha z) \\\\
   &= \\sum_{n=1}^N n^{-\\sigma} \\operatorname{Re}\\bigl(\\alpha e^{-it\\log n}\\bigr)
   \\end{aligned}
   $$
   を得る。各$n \\in \\{1, \\dots, N\\}$について$\\operatorname{Re}(\\alpha e^{-it\\log n}) \\le \\lvert \\alpha e^{-it\\log n}\\rvert = 1$であり、重み$n^{-\\sigma} > 0$であるから、すべての$n \\in \\{1, \\dots, N\\}$で$\\operatorname{Re}(\\alpha e^{-it\\log n}) = 1$でなければならない。単位円上の複素数で実部が$1$となるのは$1$に限られるため、すべての$n \\in \\{1, \\dots, N\\}$で$\\alpha e^{-it\\log n} = 1$となる。特に$n = 1$より$\\alpha \\cdot 1 = 1$、よって$\\alpha = 1$であり、すべての$n \\in \\{1, \\dots, N\\}$で$e^{-it\\log n} = 1$が従う。

   この必要十分条件を$N$の値ごとに調べる：
   - **$N = 1$のとき**：条件は$e^{-it\\log 1} = 1$のみゆえ、必要十分条件は$t \\in \\mathbb{R}$である。
   - **$N = 2$のとき**：$n = 1$は自動的ゆえ$e^{-it\\log 2} = 1$のみに帰着する。<!--ref:complex-powers#prop-6-2|命題 {n}.2-->[命題 6.2](../chapters/ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref--> (3)より、必要十分条件は$t = \\frac{2\\pi k}{\\log 2}\\ (k \\in \\mathbb{Z})$である（特に$k \\ne 0$で$t \\ne 0$の解が存在する）。
   - **$N \\ge 3$のとき**：$t = 0$ならばすべての$n$で$e^{-i\\cdot 0\\cdot \\log n} = 1$ゆえ等号が成り立つ。逆に等号が成り立つとし、背理法のため$t \\ne 0$と仮定する。$n = 2, 3$の条件$e^{-it\\log 2} = e^{-it\\log 3} = 1$より、<!--ref:complex-powers#prop-6-2|命題 {n}.2-->[命題 6.2](../chapters/ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref--> (3)から整数$k, \\ell \\in \\mathbb{Z}$が存在して
     $$
     \\begin{aligned}
     t\\log 2 &= 2\\pi k, \\\\
     t\\log 3 &= 2\\pi \\ell
     \\end{aligned}
     $$
     を満たす。$t \\ne 0$かつ$\\log 2, \\log 3 > 0$ゆえ$k \\ne 0$かつ$\\ell \\ne 0$であり、$2\\pi k\\ell = t\\ell\\log 2 = tk\\log 3$を$t$で割って両辺の絶対値をとると$\\lvert \\ell\\rvert \\log 2 = \\lvert k\\rvert \\log 3$、すなわち$2^{\\lvert \\ell\\rvert} = 3^{\\lvert k\\rvert}$を得る。しかし$\\lvert \\ell\\rvert, \\lvert k\\rvert \\ge 1$のもとで左辺は偶数、右辺は奇数であり、<!--ref:arithmetic-abel#thm-2-1|第{n}章 定理 {n}.1-->[第2章 定理 2.1](../chapters/ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->（算術の基本定理）の素因数分解の一意性に矛盾する。ゆえに$N \\ge 3$で等号が成り立つための必要十分条件は$t = 0$に限られる。$\\blacksquare$
:::
`,yn={"fig-06-01":gn};export{yn as figures,vn as rawExerciseMarkdown,bn as rawMarkdown};
