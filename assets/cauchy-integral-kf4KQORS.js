import{r as x,j as e,M as s}from"./index-Ckdvc-NH.js";import"./katex-Dc8nsIP1.js";const X=2*Math.PI,ke=14,Ee=.35,De=.01,Me=.001,He=1e-13,Fe=.08,J=.2;function Oe(n){return n<Me-He?"blocked":n<=De+He?"warning":"safe"}const ze=[{node:-.9602898564975362,weight:.10122853629037626},{node:-.7966664774136267,weight:.22238103445337448},{node:-.525532409916329,weight:.31370664587788727},{node:-.1834346424956498,weight:.362683783378362},{node:.1834346424956498,weight:.362683783378362},{node:.525532409916329,weight:.31370664587788727},{node:.7966664774136267,weight:.22238103445337448},{node:.9602898564975362,weight:.10122853629037626}],se=[{id:"inv-z",shortLabel:"1/z",buttonTex:"\\frac{1}{z}",tex:"f(z) = \\frac{1}{z}",singularities:[{point:{re:0,im:0},label:"z = 0"}],hasGlobalPrimitiveOffPoles:!1},{id:"two-poles",shortLabel:"1/(z−1) + 1/(z+1)",buttonTex:"\\frac{1}{z - 1} + \\frac{1}{z + 1}",tex:"f(z) = \\frac{1}{z - 1} + \\frac{1}{z + 1}",singularities:[{point:{re:-1,im:0},label:"z = −1"},{point:{re:1,im:0},label:"z = +1"}],hasGlobalPrimitiveOffPoles:!1},{id:"gauss",shortLabel:"exp(−z²)",buttonTex:"e^{-z^2}",tex:"f(z) = e^{-z^2}",singularities:[],hasGlobalPrimitiveOffPoles:!0},{id:"inv-z2",shortLabel:"1/z²",buttonTex:"\\frac{1}{z^2}",tex:"f(z) = \\frac{1}{z^2}",singularities:[{point:{re:0,im:0},label:"z = 0"}],hasGlobalPrimitiveOffPoles:!0}];function Je(n){switch(n){case"inv-z":return se[0];case"two-poles":return se[1];case"gauss":return se[2];case"inv-z2":return se[3]}}function en(n,t){const $=t.re,i=t.im;switch(n){case"inv-z":{const r=$*$+i*i;return{re:$/r,im:-i/r}}case"two-poles":{const r=$-1,m=r*r+i*i,c=$+1,o=c*c+i*i;return{re:r/m+c/o,im:-i/m-i/o}}case"gauss":{const r=Math.exp(i*i-$*$),m=-2*$*i;return{re:r*Math.cos(m),im:r*Math.sin(m)}}case"inv-z2":{const r=$*$+i*i,m=$/r,c=-i/r;return{re:m*m-c*c,im:2*m*c}}}}function nn(n,t,$){const i=$.re-t.re,r=$.im-t.im,m=i*i+r*r;if(m===0)return Math.hypot(n.re-t.re,n.im-t.im);const c=n.re-t.re,o=n.im-t.im,h=Math.max(0,Math.min(1,(c*i+o*r)/m)),_=t.re+h*i,f=t.im+h*r;return Math.hypot(n.re-_,n.im-f)}function Ie(n,t,$,i,r){const m=t.re+$*Math.cos(i),c=t.im+$*Math.sin(i),o=t.re+$*Math.cos(r),h=t.im+$*Math.sin(r);let _=Math.min(Math.hypot(n.re-m,n.im-c),Math.hypot(n.re-o,n.im-h));const f=n.re-t.re,p=n.im-t.im,u=Math.hypot(f,p);if(u<1e-15)return $;const b=Math.min(i,r),j=Math.max(i,r)-b;return j>=X-1e-12?Math.abs(u-$):(((Math.atan2(p,f)-b)%X+X)%X<=j+1e-12&&(_=Math.min(_,Math.abs(u-$))),_)}function un(n,t){return t.kind==="line"?nn(n,t.from,t.to):Ie(n,t.center,t.radius,t.startAngle,t.endAngle)}function tn(n,t){if(t.length===0||n.length===0)return{minDistance:Number.POSITIVE_INFINITY,nearestSingularity:null};let $=Number.POSITIVE_INFINITY,i=null;for(const r of t)for(const m of n){const c=un(r,m);c<$&&($=c,i=r)}return{minDistance:$,nearestSingularity:i}}function B(n,t,$,i,r,m,c){const o=Math.max($,Fe+.05);let h=Math.max(o,Math.min(i,n)),_=Math.max(r,Math.min(m,t));if(c==="r")h>_-J+1e-9&&(_=Math.min(m,h+J),h=Math.min(h,_-J));else{_<o+J-1e-9&&(_=Math.min(m,o+J));const f=Math.min(i,_-J);h=Math.max(o,Math.min(f,h))}return{r:Math.round(h*100)/100,R:Math.round(_*100)/100}}function qe(n){const t=n.length,$=[];for(let r=0;r<t;r+=1)$.push({kind:"line",from:n[r],to:n[(r+1)%t]});const i=n[0]??{re:0,im:0};return{segments:$,isClosed:!0,startPoint:i,endPoint:i,branchCut:"none"}}function We(n,t){const $=Math.max(.1,n),i={re:-$,im:0},r={re:$,im:0},m={re:$,im:t},c={re:-$,im:t};return{segments:[{kind:"line",from:i,to:r},{kind:"line",from:r,to:m},{kind:"line",from:m,to:c},{kind:"line",from:c,to:i}],isClosed:!0,startPoint:i,endPoint:i,branchCut:"none"}}function Ve(n,t){const{r:$,R:i}=B(n,t,.25,1.8,.6,2.2,"r"),r=Math.min(Fe,$*.45),m=Math.asin(r/i),c=Math.asin(r/$),o=-Math.sqrt(i*i-r*r),h=-Math.sqrt($*$-r*r),_={re:o,im:-r},f={re:o,im:r},p={re:h,im:r},u={re:h,im:-r};return{segments:[{kind:"arc",center:{re:0,im:0},radius:i,startAngle:-Math.PI+m,endAngle:Math.PI-m},{kind:"line",from:f,to:p},{kind:"arc",center:{re:0,im:0},radius:$,startAngle:Math.PI-c,endAngle:-Math.PI+c},{kind:"line",from:u,to:_}],isClosed:!0,startPoint:_,endPoint:_,branchCut:"neg-real"}}function Be(n,t){const{r:$,R:i}=B(n,t,.25,1.8,.6,2.8,"R"),r=Fe,m=Math.asin(r/$),c=Math.sqrt($*$-r*r),o={re:i,im:r},h={re:c,im:r},_={re:c,im:-r},f={re:i,im:-r};return{segments:[{kind:"line",from:o,to:h},{kind:"arc",center:{re:0,im:0},radius:$,startAngle:m,endAngle:X-m},{kind:"line",from:_,to:f}],isClosed:!1,startPoint:o,endPoint:f,branchCut:"pos-real"}}function ue(n,t,$,i,r,m){const c=.5*(r+m),o=.5*(m-r);let h=0,_=0;for(let f=0;f<ze.length;f+=1){const{node:p,weight:u}=ze[f],b=c+o*p,z=en(n,{re:t.re+b*$,im:t.im+b*i}),j=z.re*$-z.im*i,R=z.re*i+z.im*$;h+=u*j,_+=u*R}return{re:h*o,im:_*o}}function pe(n,t,$,i,r){const m=.5*(i+r),c=.5*(r-i);let o=0,h=0;for(let _=0;_<ze.length;_+=1){const{node:f,weight:p}=ze[_],u=m+c*f,b=Math.cos(u),z=Math.sin(u),j=en(n,{re:t.re+$*b,im:t.im+$*z}),R=-$*z,k=$*b,C=j.re*R-j.im*k,O=j.re*k+j.im*R;o+=p*C,h+=p*O}return{re:o*c,im:h*c}}function pn(n,t,$){if(t.kind==="line"){const f=t.to.re-t.from.re,p=t.to.im-t.from.im,u=Math.hypot(f,p);if(u===0)return{re:0,im:0};const b=(C,O)=>{if($.length===0)return Number.POSITIVE_INFINITY;const L={re:t.from.re+C*f,im:t.from.im+C*p},A={re:t.from.re+O*f,im:t.from.im+O*p};let N=Number.POSITIVE_INFINITY;for(const q of $){const D=nn(q,L,A);D<N&&(N=D)}return N},z=(C,O,L,A)=>{const N=.5*(C+O),q=ue(n,t.from,f,p,C,N),D=ue(n,t.from,f,p,N,O),E=q.re+D.re,S=q.im+D.im,Z=u*(O-C),W=b(C,O),ae=W<Number.POSITIVE_INFINITY&&Z>.45*W,re=Math.hypot(E-L.re,S-L.im),G=1e-11*(1+Math.hypot(E,S));if((ae||re>G)&&A<ke){const w=z(C,N,q,A+1),Y=z(N,O,D,A+1);return{re:w.re+Y.re,im:w.im+Y.im}}return{re:E,im:S}},j=Math.max(4,Math.min(32,Math.ceil(u/Ee)));let R=0,k=0;for(let C=0;C<j;C+=1){const O=C/j,L=(C+1)/j,A=ue(n,t.from,f,p,O,L),N=z(O,L,A,0);R+=N.re,k+=N.im}return{re:R,im:k}}const i=t.endAngle-t.startAngle,r=t.radius*Math.abs(i);if(r===0)return{re:0,im:0};const m=(f,p)=>{if($.length===0)return Number.POSITIVE_INFINITY;let u=Number.POSITIVE_INFINITY;for(const b of $){const z=Ie(b,t.center,t.radius,f,p);z<u&&(u=z)}return u},c=(f,p,u,b)=>{const z=.5*(f+p),j=pe(n,t.center,t.radius,f,z),R=pe(n,t.center,t.radius,z,p),k=j.re+R.re,C=j.im+R.im,O=t.radius*Math.abs(p-f),L=m(f,p),A=L<Number.POSITIVE_INFINITY&&O>.45*L,N=Math.hypot(k-u.re,C-u.im),q=1e-11*(1+Math.hypot(k,C));if((A||N>q)&&b<ke){const D=c(f,z,j,b+1),E=c(z,p,R,b+1);return{re:D.re+E.re,im:D.im+E.im}}return{re:k,im:C}},o=Math.max(8,Math.min(48,Math.ceil(r/Ee)));let h=0,_=0;for(let f=0;f<o;f+=1){const p=t.startAngle+i*f/o,u=t.startAngle+i*(f+1)/o,b=pe(n,t.center,t.radius,p,u),z=c(p,u,b,0);h+=z.re,_+=z.im}return{re:h,im:_}}function xn(n,t,$){let i=0,r=0;for(const m of t){const c=pn(n,m,$);i+=c.re,r+=c.im}return{re:i,im:r}}function bn(n){return{re:n.im/X,im:-n.re/X}}function Ne(n,t,$,i,r,m){const c=Math.abs(i-$),o=t*c,h=Ie(r,n,t,$,i);if((c>Math.PI/4||o>.4*h)&&m<ke){const b=.5*($+i);return Ne(n,t,$,b,r,m+1)+Ne(n,t,b,i,r,m+1)}const _=n.re+t*Math.cos($)-r.re,f=n.im+t*Math.sin($)-r.im,p=n.re+t*Math.cos(i)-r.re,u=n.im+t*Math.sin(i)-r.im;return Math.atan2(_*u-f*p,_*p+f*u)}function yn(n,t){let $=0;for(const r of n)if(r.kind==="line"){const m=r.from.re-t.re,c=r.from.im-t.im,o=r.to.re-t.re,h=r.to.im-t.im;$+=Math.atan2(m*h-c*o,m*o+c*h)}else $+=Ne(r.center,r.radius,r.startAngle,r.endAngle,t,0);const i=Math.round($/X);return i===0?0:i}function Ge(n,t){const $=Je(n),i=$.singularities.map(f=>f.point),{minDistance:r,nearestSingularity:m}=tn(t.segments,i),c=Oe(r);if(c==="blocked")return{isClosed:t.isClosed,startPoint:t.startPoint,endPoint:t.endPoint,minDistance:r,nearestSingularity:m,status:c,integral:null,normalized:null,windingNumbers:t.isClosed?$.singularities.map(f=>({singularity:f.point,label:f.label,winding:null})):null};const o=xn(n,t.segments,i),h=bn(o),_=t.isClosed?$.singularities.map(f=>({singularity:f.point,label:f.label,winding:yn(t.segments,f.point)})):null;return{isClosed:t.isClosed,startPoint:t.startPoint,endPoint:t.endPoint,minDistance:r,nearestSingularity:m,status:c,integral:o,normalized:h,windingNumbers:_}}const vn={"-":"⁻",0:"⁰",1:"¹",2:"²",3:"³",4:"⁴",5:"⁵",6:"⁶",7:"⁷",8:"⁸",9:"⁹"};function jn(n){return String(n).split("").map(t=>vn[t]??t).join("")}function an(n,t){if(!Number.isFinite(n))return"—";const $=Math.abs(n)<.5*Math.pow(10,-t)?0:n;return`${$<0?"−":""}${Math.abs($).toFixed(t)}`}function de(n,t=8){if(!Number.isFinite(n.re)||!Number.isFinite(n.im))return"—";const $=.5*Math.pow(10,-t),i=Math.abs(n.re)<$?0:n.re,r=Math.abs(n.im)<$?0:n.im,m=`${i<0?"−":""}${Math.abs(i).toFixed(t)}`,c=r<0?" − ":" + ",o=`${Math.abs(r).toFixed(t)}i`;return`${m}${c}${o}`}function fe(n){const t=an(n.re,2),$=Math.abs(n.im)<.005?0:n.im,i=$<0?" − ":" + ";return`${t}${i}${Math.abs($).toFixed(2)}i`}function rn(n){if(!Number.isFinite(n))return"—";if(n===0)return"0";if(n>=.001&&n<1e3)return n.toFixed(8);let t=Math.floor(Math.log10(n)),$=n/Math.pow(10,t);return Number($.toFixed(2))>=10&&($/=10,t+=1),`${$.toFixed(2)} × 10${jn(t)}`}function $n(n){return Math.min(De,Math.max(Me,n)).toFixed(5)}function wn(n){if(!Number.isFinite(n))return"特異点なし";const t=Oe(n);if(t==="blocked"){if(n===0)return"0（< 0.001）";if(n<1e-4)return`${rn(n)}（< 0.001）`;let i=5;for(;i<14&&Number(n.toFixed(i))>=Me;)i+=1;return`${n.toFixed(i)}（< 0.001）`}if(t==="warning")return $n(n);let $=4;for(;$<14&&Number(n.toFixed($))<=De;)$+=1;return n.toFixed($)}function U(n){return n===null?"未定義":n>0?`+${n}`:n<0?`−${Math.abs(n)}`:"0"}function Ye(n,t,$,i,r){const m=[];for(let c=0;c<n.length;c+=1){const o=n[c];if(o.kind==="line"){const h=t(o.from.re),_=$(o.from.im),f=t(o.to.re),p=$(o.to.im);c===0&&m.push(`M ${h.toFixed(2)} ${_.toFixed(2)}`),m.push(`L ${f.toFixed(2)} ${p.toFixed(2)}`)}else{const h=o.endAngle-o.startAngle,_=h>=0?0:1,f=o.radius*i,p=t(o.center.re+o.radius*Math.cos(o.startAngle)),u=$(o.center.im+o.radius*Math.sin(o.startAngle));c===0&&m.push(`M ${p.toFixed(2)} ${u.toFixed(2)}`);const b=Math.abs(h)>Math.PI?2:1;for(let z=1;z<=b;z+=1){const j=o.startAngle+h*z/b,R=t(o.center.re+o.radius*Math.cos(j)),k=$(o.center.im+o.radius*Math.sin(j));m.push(`A ${f.toFixed(2)} ${f.toFixed(2)} 0 0 ${_} ${R.toFixed(2)} ${k.toFixed(2)}`)}}}return r&&m.length>0&&m.push("Z"),m.join(" ")}function Ke(n,t,$,i,r){const m=n+r*1.15*$,c=t+r*1.15*i,o=n-r*.9*$,h=t-r*.9*i,_=r*.78,f=o-_*i,p=h+_*$,u=o+_*i,b=h-_*$;return`${m.toFixed(1)},${c.toFixed(1)} ${f.toFixed(1)},${p.toFixed(1)} ${u.toFixed(1)},${b.toFixed(1)}`}function Rn(n,t,$,i,r){const m=[];return n.forEach((c,o)=>{if(c.kind==="line"){const h=t(c.from.re),_=$(c.from.im),f=t(c.to.re),p=$(c.to.im),u=f-h,b=p-_,z=Math.hypot(u,b);if(z<16)return;const j=u/z,R=b/z;m.push({key:`line-${o}`,points:Ke(.5*(h+f),.5*(_+p),j,R,r)})}else{const h=c.endAngle-c.startAngle;if(c.radius*Math.abs(h)*i<20)return;const f=h>=0?1:-1;(Math.abs(h)>Math.PI?[.25,.5,.75]:[.5]).forEach((u,b)=>{const z=c.startAngle+h*u,j=t(c.center.re+c.radius*Math.cos(z)),R=$(c.center.im+c.radius*Math.sin(z)),k=-f*Math.sin(z),C=-f*Math.cos(z);m.push({key:`arc-${o}-${b}`,points:Ke(j,R,k,C,r)})})}}),m}function Cn(n){const[t,$]=x.useState(()=>typeof window<"u"?window.innerWidth<500:!1);return x.useEffect(()=>{const i=n.current;if(!i)return;const r=c=>{c>0&&$(c<460)};if(r(i.getBoundingClientRect().width),typeof ResizeObserver>"u"){const c=()=>r(i.getBoundingClientRect().width);return window.addEventListener("resize",c),()=>window.removeEventListener("resize",c)}const m=new ResizeObserver(c=>{for(const o of c)r(o.contentRect.width)});return m.observe(i),()=>m.disconnect()},[n]),t}const $e=-3.2,xe=3.2,he=-2.4,Ue=2.4,Xe=3,Ze=2.2,te=[{re:1.8,im:0},{re:.9,im:1.3},{re:-.9,im:1.3},{re:-1.8,im:0},{re:-.9,im:-1.3},{re:.9,im:-1.3}],kn=[{label:"初期形（0・±1を囲む）",vertices:te},{label:"原点のみ囲む",vertices:[{re:.72,im:0},{re:.36,im:.62},{re:-.36,im:.62},{re:-.72,im:0},{re:-.36,im:-.62},{re:.36,im:-.62}]},{label:"z = +1 のみ囲む",vertices:[{re:1.65,im:0},{re:1.35,im:.62},{re:.65,im:.62},{re:.35,im:0},{re:.65,im:-.62},{re:1.35,im:-.62}]},{label:"極の外側（上半分）",vertices:[{re:.7,im:1.35},{re:.35,im:1.95},{re:-.35,im:1.95},{re:-.7,im:1.35},{re:-.35,im:.75},{re:.35,im:.75}]}],be=2,ye=1,ve=.45,je=1.9,we=.45,Re=2.4,Qe=[{id:"free",label:"自由閉折れ線"},{id:"rectangle",label:"長方形路"},{id:"keyhole",label:"鍵穴路"},{id:"hankel",label:"打切りハンケル路"}];function Ce(n){return n.map(t=>({re:t.re,im:t.im}))}function _e(n){return{re:Math.round(Math.max(-Xe,Math.min(Xe,n.re))*1e3)/1e3,im:Math.round(Math.max(-Ze,Math.min(Ze,n.im))*1e3)/1e3}}function Nn(){var Te,Ae;const n=x.useId(),t=x.useRef(null),$=x.useRef(null),i=Cn(t),[r,m]=x.useState("free"),[c,o]=x.useState("inv-z"),[h,_]=x.useState(!0),[f,p]=x.useState(0),[u,b]=x.useState(()=>Ce(te)),[z,j]=x.useState(0),[R,k]=x.useState(null),[C,O]=x.useState(!1),[L,A]=x.useState(be),[N,q]=x.useState(ye),[D,E]=x.useState({r:ve,R:je}),[S,Z]=x.useState({r:we,R:Re}),W=x.useRef(null),[ae,re]=x.useState(null),G=x.useMemo(()=>Je(c),[c]),w=x.useMemo(()=>{switch(r){case"free":return qe(u);case"rectangle":return We(L,N);case"keyhole":return Ve(D.r,D.R);case"hankel":return Be(S.r,S.R)}},[r,u,L,N,D,S]),Y=x.useMemo(()=>{switch(r){case"free":return qe(te);case"rectangle":return We(be,ye);case"keyhole":return Ve(ve,je);case"hankel":return Be(we,Re)}},[r]),y=x.useMemo(()=>Ge(c,w),[c,w]),H=x.useMemo(()=>Ge(c,Y),[c,Y]),Q=`${r}:${c}:${f}`;x.useEffect(()=>{if(!y.isClosed||y.status==="blocked"||!y.windingNumbers||y.windingNumbers.length===0){W.current&&W.current.key!==Q&&(W.current=null,re(null));return}const a=y.windingNumbers.map(v=>v.winding??0);if(!W.current||W.current.key!==Q){W.current={key:Q,windings:a},re(null);return}const l=W.current.windings,g=[];for(let v=0;v<a.length;v+=1)l[v]!==a[v]&&g.push({label:y.windingNumbers[v].label,prev:l[v],next:a[v]});g.length>0&&(re({contextKey:Q,changes:g}),W.current={key:Q,windings:a})},[Q,y]);const sn=x.useCallback(a=>{m(a),k(null),a==="rectangle"&&o("gauss")},[]),cn=x.useCallback(()=>{switch(k(null),r){case"free":b(Ce(te)),j(0);break;case"rectangle":A(be),q(ye);break;case"keyhole":E({r:ve,R:je});break;case"hankel":Z({r:we,R:Re});break}p(a=>a+1)},[r]),d=i?{W:336,H:280,padL:34,padT:16,plotW:288,plotH:216,scale:45,tickFs:11,labelFs:11.5,arrowSize:4.6}:{W:544,H:432,padL:44,padT:18,plotW:480,plotH:360,scale:75,tickFs:12,labelFs:12.5,arrowSize:5.5},I=x.useCallback(a=>d.padL+(a-$e)/(xe-$e)*d.plotW,[d.padL,d.plotW]),M=x.useCallback(a=>d.padT+(1-(a-he)/(Ue-he))*d.plotH,[d.padT,d.plotH]),ce=x.useCallback((a,l)=>{const g=$.current;if(!g)return null;const v=g.getBoundingClientRect();if(v.width<=0||v.height<=0)return null;const P=(a-v.left)/v.width*d.W,F=(l-v.top)/v.height*d.H,T=$e+(P-d.padL)/d.plotW*(xe-$e),ge=he+(1-(F-d.padT)/d.plotH)*(Ue-he);return _e({re:T,im:ge})},[d.W,d.H,d.padL,d.padT,d.plotW,d.plotH]),ee=x.useCallback((a,l)=>{const g=_e(l);b(v=>v.map((P,F)=>F===a?g:P))},[]),le=x.useCallback((a,l)=>{b(g=>g.map((v,P)=>P===z?_e({re:v.re+a,im:v.im+l}):v))},[z]),ln=x.useCallback((a,l)=>{l.preventDefault(),l.stopPropagation(),j(a),k(a);try{l.currentTarget.setPointerCapture(l.pointerId)}catch{}const g=ce(l.clientX,l.clientY);g&&ee(a,g)},[ce,ee]),mn=x.useCallback((a,l)=>{if(R!==a)return;l.preventDefault();const g=ce(l.clientX,l.clientY);g&&ee(a,g)},[R,ce,ee]),Pe=x.useCallback((a,l)=>{if(R===a){k(null);try{l.currentTarget.hasPointerCapture(l.pointerId)&&l.currentTarget.releasePointerCapture(l.pointerId)}catch{}}},[R]),on=x.useCallback((a,l)=>{const g=l.shiftKey?.02:.1;let v=0,P=0;switch(l.key){case"ArrowLeft":v=-g;break;case"ArrowRight":v=g;break;case"ArrowUp":P=g;break;case"ArrowDown":P=-g;break;case"Home":{l.preventDefault();const F=te[a];F&&ee(a,F);return}default:return}l.preventDefault(),j(a),b(F=>F.map((T,ge)=>ge===a?_e({re:T.re+v,im:T.im+P}):T))},[ee]),dn=x.useMemo(()=>Ye(w.segments,I,M,d.scale,w.isClosed),[w,I,M,d.scale]),fn=x.useMemo(()=>Ye(Y.segments,I,M,d.scale,Y.isClosed),[Y,I,M,d.scale]),hn=x.useMemo(()=>Rn(w.segments,I,M,d.scale,d.arrowSize),[w.segments,I,M,d.scale,d.arrowSize]),V=x.useMemo(()=>!y.integral||!H.integral?null:Math.hypot(y.integral.re-H.integral.re,y.integral.im-H.integral.im),[y.integral,H.integral]),ne=y.status==="blocked"?"var(--cdf-pole)":y.status==="warning"?"var(--cdf-cut)":"var(--accent)",Le=x.useMemo(()=>y.status==="blocked"?{tone:"is-danger",content:e.jsxs(e.Fragment,{children:["特異点に極近接（",e.jsx(s,{tex:"d_{\\min} < 0.001"}),"）：積分値を非表示"]})}:y.status==="warning"?{tone:"is-warn",content:e.jsxs(e.Fragment,{children:["特異点に接近中（",e.jsx(s,{tex:`d_{\\min} = ${$n(y.minDistance)} \\le 0.01`}),"）"]})}:y.isClosed?V===null?{tone:"is-info",content:e.jsx(e.Fragment,{children:"閉路・計算完了（基準路は特異点近接のため比較不可）"})}:V<1e-8?{tone:"is-ok",content:e.jsx(e.Fragment,{children:"閉路・基準路と一致（実測差 < 10⁻⁸）"})}:{tone:"is-info",content:e.jsx(e.Fragment,{children:"閉路・基準路から値が変化"})}:{tone:"is-info",content:e.jsx(e.Fragment,{children:"有向の開路（r のみ変更で端点固定・巻き数なし）"})},[y,V]),_n=[-3,-2,-1,0,1,2,3],zn=[-2,-1,0,1,2],Se=`${n}-plane-clip`,me=ae&&ae.contextKey===Q?ae:null,ie=me?me.changes.reduce((a,l)=>a+(l.next-l.prev),0):0,oe=Math.round(Math.min(1.8,S.R-J)*100)/100,gn=u[z]??te[0],K=C?.02:.1;return e.jsxs("section",{className:"cdf-fig","aria-label":"対話型図解 7.1：正則な領域内での積分路の連続変形",children:[e.jsxs("div",{className:"cdf-fig-head",children:[e.jsx("h4",{className:"cdf-fig-title",children:"対話型図解 7.1：正則な領域内での積分路の連続変形"}),e.jsxs("p",{className:"cdf-fig-sub",children:["複素平面上の積分路 ",e.jsx(s,{tex:"\\gamma"})," を変形しながら、被積分関数"," ",e.jsx(s,{tex:"f(z)"})," の複素線積分"," ",e.jsx(s,{tex:"\\int_\\gamma f(z)\\,dz"})," と"," ",e.jsx(s,{tex:"\\frac{1}{2\\pi i}\\int_\\gamma f(z)\\,dz"})," ","の数値挙動を確かめます。被積分関数が正則な開集合の内部で、閉曲線を保ったまま（または開路では始点・終点を固定して）連続変形する限り積分値は不変に保たれます。長方形路・鍵穴路・打切りハンケル路の形状や開閉・向きの違いも比較できます。"]})]}),e.jsxs("div",{className:"cdf-toolbar",children:[e.jsx("div",{className:"cdf-segmented",role:"tablist","aria-label":"積分路テンプレートの選択",children:Qe.map(a=>e.jsx("button",{type:"button",role:"tab","aria-selected":r===a.id,className:`cdf-segmented-btn${r===a.id?" is-active":""}`,onClick:()=>sn(a.id),children:a.label},a.id))}),e.jsx("span",{className:`cdf-status-pill ${Le.tone}`,role:"status",children:Le.content})]}),e.jsxs("div",{className:"cdf-fn-bar",role:"group","aria-label":"被積分関数の選択",children:[e.jsxs("span",{className:"cdf-fn-bar-label",children:["被積分関数 ",e.jsx(s,{tex:"f(z)"}),"："]}),se.map(a=>e.jsx("button",{type:"button","aria-pressed":c===a.id,className:`cdf-chip-btn${c===a.id?" is-active":""}`,onClick:()=>o(a.id),children:e.jsx(s,{tex:a.buttonTex})},a.id))]}),e.jsxs("div",{className:"cdf-plot-card",children:[e.jsxs("div",{className:"cdf-plot-caption-row",children:[e.jsxs("span",{className:"cdf-plot-heading",children:["複素平面 ",e.jsx(s,{tex:"\\mathbb{C}"})," 上の積分路"," ",e.jsx(s,{tex:"\\gamma"}),"（",e.jsx(s,{tex:G.tex}),"）"]}),e.jsxs("span",{className:"cdf-plot-note",children:[r==="free"&&"各頂点をドラッグ、またはフォーカスして矢印キー（Shift+矢印で微調整）で変形できます",r==="rectangle"&&"実軸区間 [−R, R] から高さ y（正負どちらも可）へ伸びる閉じた長方形路",r==="keyhole"&&"負の実軸 (−∞, 0] を避け、外円反時計回り・内円時計回りで一周する閉路",r==="hankel"&&"正の実軸上岸 R+0.08i 出発 → 小円反時計回り → 下岸 R−0.08i へ戻る有向の開路"]})]}),e.jsx("div",{className:"cdf-svg-wrap",ref:t,children:e.jsxs("svg",{ref:$,className:"cdf-svg",viewBox:`0 0 ${d.W} ${d.H}`,role:"img","aria-label":`複素平面上の${((Te=Qe.find(a=>a.id===r))==null?void 0:Te.label)??""}と被積分関数 ${G.shortLabel} の特異点配置`,children:[e.jsx("defs",{children:e.jsx("clipPath",{id:Se,children:e.jsx("rect",{x:d.padL,y:d.padT,width:d.plotW,height:d.plotH})})}),e.jsx("rect",{x:"0",y:"0",width:d.W,height:d.H,rx:"6",fill:"var(--bg-main)"}),_n.map(a=>{const l=I(a),g=a===0;return e.jsxs("g",{children:[e.jsx("line",{x1:l,y1:d.padT,x2:l,y2:d.padT+d.plotH,stroke:g?"var(--cdf-axis)":"var(--cdf-grid)",strokeWidth:g?"1.3":"1"}),e.jsx("text",{x:l,y:d.padT+d.plotH+15,textAnchor:"middle",fontSize:d.tickFs,fill:"var(--text-sub)",children:a<0?`−${Math.abs(a)}`:String(a)})]},`gx-${a}`)}),zn.map(a=>{const l=M(a),g=a===0;return e.jsxs("g",{children:[e.jsx("line",{x1:d.padL,y1:l,x2:d.padL+d.plotW,y2:l,stroke:g?"var(--cdf-axis)":"var(--cdf-grid)",strokeWidth:g?"1.3":"1"}),e.jsx("text",{x:d.padL-7,y:l+4,textAnchor:"end",fontSize:d.tickFs,fill:"var(--text-sub)",children:a===0?"0":a<0?`−${Math.abs(a)}i`:`${a}i`})]},`gy-${a}`)}),e.jsx("rect",{x:d.padL,y:d.padT,width:d.plotW,height:d.plotH,fill:"none",stroke:"var(--border)",strokeWidth:"1"}),e.jsx("text",{x:d.padL+d.plotW-2,y:d.H-(i?9:10),textAnchor:"end",fontSize:d.labelFs,fill:"var(--text-sub)",children:"Re(z)"}),e.jsx("text",{x:d.padL+6,y:d.padT+13,textAnchor:"start",fontSize:d.labelFs,fill:"var(--text-sub)",children:"Im(z)"}),e.jsxs("g",{clipPath:`url(#${Se})`,children:[w.branchCut==="neg-real"&&e.jsxs("g",{children:[e.jsx("line",{x1:I($e),y1:M(0),x2:I(0),y2:M(0),stroke:"var(--cdf-cut)",strokeWidth:"2.4",strokeDasharray:"6,4"}),e.jsx("text",{x:d.padL+6,y:M(0)-(i?16:20),textAnchor:"start",fontSize:i?10:11.5,fontWeight:"bold",fill:"var(--cdf-cut)",children:"切断 (−∞, 0]（形状用）"})]}),w.branchCut==="pos-real"&&e.jsxs("g",{children:[e.jsx("line",{x1:I(0),y1:M(0),x2:I(xe),y2:M(0),stroke:"var(--cdf-cut)",strokeWidth:"2.4",strokeDasharray:"6,4"}),e.jsx("text",{x:d.padL+d.plotW-6,y:M(0)-(i?24:28),textAnchor:"end",fontSize:i?10:11.5,fontWeight:"bold",fill:"var(--cdf-cut)",children:"切断 [0, +∞)（形状用）"})]}),h&&e.jsx("path",{d:fn,fill:"none",stroke:"var(--cdf-ref)",strokeWidth:"1.8",strokeDasharray:"5,4",opacity:"0.72"}),e.jsx("path",{d:dn,fill:"none",stroke:ne,strokeWidth:"2.6",strokeLinejoin:"round",strokeLinecap:"round"}),hn.map(a=>e.jsx("polygon",{points:a.points,fill:ne},a.key)),!w.isClosed&&e.jsxs("g",{children:[e.jsx("circle",{cx:I(w.startPoint.re),cy:M(w.startPoint.im),r:i?4.2:5,fill:"var(--cdf-start)",stroke:"var(--bg-main)",strokeWidth:"1.6"}),e.jsx("text",{x:Math.min(d.padL+d.plotW-14,I(w.startPoint.re)+8),y:M(w.startPoint.im)-7,textAnchor:"start",fontSize:i?10.5:11.5,fontWeight:"bold",fill:"var(--cdf-start)",children:"始"}),e.jsx("rect",{x:I(w.endPoint.re)-(i?3.8:4.5),y:M(w.endPoint.im)-(i?3.8:4.5),width:i?7.6:9,height:i?7.6:9,rx:"1.5",fill:"var(--cdf-end)",stroke:"var(--bg-main)",strokeWidth:"1.5"}),e.jsx("text",{x:Math.min(d.padL+d.plotW-14,I(w.endPoint.re)+8),y:M(w.endPoint.im)+15,textAnchor:"start",fontSize:i?10.5:11.5,fontWeight:"bold",fill:"var(--cdf-end)",children:"終"})]}),G.singularities.map(a=>{const l=I(a.point.re),g=M(a.point.im),v=tn(w.segments,[a.point]).minDistance,P=Oe(v)!=="safe",F=i?5.2:6.2;return e.jsxs("g",{children:[P&&e.jsx("circle",{cx:l,cy:g,r:i?13:16,fill:"var(--cdf-pole-halo)",stroke:"var(--cdf-pole)",strokeWidth:"1.4",strokeDasharray:"3,2"}),e.jsx("line",{x1:l-F,y1:g-F,x2:l+F,y2:g+F,stroke:"var(--cdf-pole)",strokeWidth:"2.4",strokeLinecap:"round"}),e.jsx("line",{x1:l-F,y1:g+F,x2:l+F,y2:g-F,stroke:"var(--cdf-pole)",strokeWidth:"2.4",strokeLinecap:"round"}),e.jsx("text",{x:l,y:g+(i?17:20),textAnchor:"middle",fontSize:i?10.5:11.5,fontWeight:"bold",fill:"var(--cdf-pole)",children:a.point.re===0?"0":a.point.re>0?"+1":"−1"})]},a.label)}),r==="free"&&u.map((a,l)=>{const g=I(a.re),v=M(a.im),P=z===l,F=R===l;return e.jsxs("g",{className:`cdf-vertex-handle${F?" is-dragging":""}`,tabIndex:0,role:"button","aria-label":`頂点 P${l+1}（現在 ${fe(a)}）：ドラッグまたは矢印キーで移動、Shift+矢印で微調整、Homeで初期位置`,onPointerDown:T=>ln(l,T),onPointerMove:T=>mn(l,T),onPointerUp:T=>Pe(l,T),onPointerCancel:T=>Pe(l,T),onFocus:()=>j(l),onKeyDown:T=>on(l,T),children:[e.jsx("circle",{cx:g,cy:v,r:i?18:16,fill:"transparent"}),P&&e.jsx("circle",{cx:g,cy:v,r:i?9.5:10.5,fill:"none",stroke:ne,strokeWidth:"1.6",strokeDasharray:"2.5,2"}),e.jsx("circle",{cx:g,cy:v,r:i?5.2:5.8,fill:P?ne:"var(--bg-main)",stroke:ne,strokeWidth:"2.2"})]},`v-${l}`)})]})]})}),e.jsxs("div",{className:"cdf-legend","aria-label":"グラフ凡例",children:[e.jsxs("span",{className:"cdf-legend-item",children:[e.jsx("span",{className:"cdf-swatch cdf-swatch-solid",style:{backgroundColor:ne},"aria-hidden":"true"}),e.jsxs("span",{children:["現在の積分路 ",e.jsx(s,{tex:"\\gamma"}),"（矢印＝向き）"]})]}),h&&e.jsxs("span",{className:"cdf-legend-item",children:[e.jsx("span",{className:"cdf-swatch cdf-swatch-dashed",style:{color:"var(--cdf-ref)"},"aria-hidden":"true"}),e.jsxs("span",{children:["初期の基準路 ",e.jsx(s,{tex:"\\gamma_0"})]})]}),G.singularities.length>0&&e.jsxs("span",{className:"cdf-legend-item",children:[e.jsx("span",{className:"cdf-swatch-x","aria-hidden":"true",children:"×"}),e.jsx("span",{children:"特異点（極）"})]}),w.branchCut!=="none"&&e.jsxs("span",{className:"cdf-legend-item",children:[e.jsx("span",{className:"cdf-swatch cdf-swatch-dashed",style:{color:"var(--cdf-cut)"},"aria-hidden":"true"}),e.jsxs("span",{children:["切断"," ",e.jsx(s,{tex:w.branchCut==="neg-real"?"( -\\infty, 0 ]":"[ 0, +\\infty )"}),"（経路形状の説明用）"]})]}),!w.isClosed&&e.jsxs(e.Fragment,{children:[e.jsxs("span",{className:"cdf-legend-item",children:[e.jsx("span",{className:"cdf-swatch-dot",style:{backgroundColor:"var(--cdf-start)"},"aria-hidden":"true"}),e.jsx("span",{children:"始点"})]}),e.jsxs("span",{className:"cdf-legend-item",children:[e.jsx("span",{className:"cdf-swatch-dot",style:{backgroundColor:"var(--cdf-end)",borderRadius:"2px"},"aria-hidden":"true"}),e.jsx("span",{children:"終点"})]})]})]})]}),e.jsxs("div",{className:"cdf-bottom-grid",children:[e.jsxs("div",{className:"cdf-card",children:[e.jsx("h5",{className:"cdf-card-title",children:"積分路コントロール"}),r==="free"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"cdf-slider-block",children:[e.jsx("span",{className:"cdf-slider-label",children:e.jsx("span",{children:"形状プリセット（クリックで配置変更）"})}),e.jsx("div",{className:"cdf-preset-row",children:kn.map(a=>e.jsx("button",{type:"button",className:"cdf-chip-btn is-sm",onClick:()=>b(Ce(a.vertices)),children:a.label},a.label))})]}),e.jsxs("div",{className:"cdf-vertex-box",children:[e.jsxs("div",{className:"cdf-vertex-box-head",children:[e.jsx("span",{children:"選択中の頂点（スマホ・キーボード微調整）"}),e.jsxs("span",{className:"cdf-mono",children:["P",z+1," = ",fe(gn)]})]}),e.jsx("div",{className:"cdf-preset-row",role:"group","aria-label":"調整する頂点の選択",children:u.map((a,l)=>e.jsxs("button",{type:"button","aria-pressed":z===l,className:`cdf-chip-btn is-sm${z===l?" is-active":""}`,onClick:()=>j(l),children:["P",l+1]},`pick-${l}`))}),e.jsxs("div",{className:"cdf-nudge-row",children:[e.jsx("button",{type:"button",className:"cdf-nudge-btn","aria-label":`頂点 P${z+1} を左へ ${K} 移動`,onClick:()=>le(-K,0),children:"←"}),e.jsx("button",{type:"button",className:"cdf-nudge-btn","aria-label":`頂点 P${z+1} を上へ ${K} 移動`,onClick:()=>le(0,K),children:"↑"}),e.jsx("button",{type:"button",className:"cdf-nudge-btn","aria-label":`頂点 P${z+1} を下へ ${K} 移動`,onClick:()=>le(0,-K),children:"↓"}),e.jsx("button",{type:"button",className:"cdf-nudge-btn","aria-label":`頂点 P${z+1} を右へ ${K} 移動`,onClick:()=>le(K,0),children:"→"}),e.jsxs("label",{className:"cdf-toggle-row",htmlFor:`${n}-fine-nudge`,style:{marginLeft:"auto"},children:[e.jsx("input",{id:`${n}-fine-nudge`,type:"checkbox",checked:C,onChange:a=>O(a.target.checked)}),e.jsx("span",{children:"微調整（0.02刻み）"})]})]})]})]}),r==="rectangle"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"cdf-slider-block",children:[e.jsxs("label",{className:"cdf-slider-label",htmlFor:`${n}-rect-r`,children:[e.jsxs("span",{children:["横幅の半分 ",e.jsx(s,{tex:"R"}),"（",e.jsx(s,{tex:"0.40 \\le R \\le 2.60"}),"）"]}),e.jsxs("span",{className:"cdf-mono",children:["R = ",L.toFixed(2)]})]}),e.jsx("input",{id:`${n}-rect-r`,className:"cdf-slider",type:"range",min:.4,max:2.6,step:.05,value:L,onChange:a=>A(Number(a.target.value))}),e.jsx("div",{className:"cdf-preset-row",children:[.6,1.2,2,2.6].map(a=>e.jsxs("button",{type:"button",className:`cdf-chip-btn is-sm${Math.abs(L-a)<1e-6?" is-active":""}`,onClick:()=>A(a),children:["R = ",a.toFixed(1)]},a))})]}),e.jsxs("div",{className:"cdf-slider-block",children:[e.jsxs("label",{className:"cdf-slider-label",htmlFor:`${n}-rect-y`,children:[e.jsxs("span",{children:["高さ ",e.jsx(s,{tex:"y"}),"（",e.jsx(s,{tex:"-1.80 \\le y \\le 1.80"}),"）"]}),e.jsxs("span",{className:"cdf-mono",children:["y = ",an(N,2)]})]}),e.jsx("input",{id:`${n}-rect-y`,className:"cdf-slider",type:"range",min:-1.8,max:1.8,step:.05,value:N,onChange:a=>q(Number(a.target.value))}),e.jsx("div",{className:"cdf-preset-row",children:[-1.2,-.5,.5,1,1.6].map(a=>e.jsxs("button",{type:"button",className:`cdf-chip-btn is-sm${Math.abs(N-a)<1e-6?" is-active":""}`,onClick:()=>q(a),children:["y = ",a<0?`−${Math.abs(a).toFixed(1)}`:`+${a.toFixed(1)}`]},a))})]}),e.jsxs("div",{className:"cdf-insight-box",children:["下辺が実軸上の区間 ",e.jsx(s,{tex:"[-R, R]"})," に乗るため、初期例には極のない整関数"," ",e.jsx(s,{tex:"e^{-z^2}"}),"（問題 7.1 の ",e.jsx(s,{tex:"e^{-\\pi z^2}"})," から"," ",e.jsx(s,{tex:"\\pi"})," 係数を省いた簡明な例）を選んでいます。実軸上に極をもつ関数を選ぶと、極が下辺上に乗るため近接ガードが働きます。"]})]}),r==="keyhole"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"cdf-slider-block",children:[e.jsxs("label",{className:"cdf-slider-label",htmlFor:`${n}-kh-r`,children:[e.jsxs("span",{children:["内円半径 ",e.jsx(s,{tex:"r"}),"（時計回り・",e.jsx(s,{tex:"0 < r < R"}),"）"]}),e.jsxs("span",{className:"cdf-mono",children:["r = ",D.r.toFixed(2)]})]}),e.jsx("input",{id:`${n}-kh-r`,className:"cdf-slider",type:"range",min:.25,max:1.8,step:.01,value:D.r,onChange:a=>E(l=>B(Number(a.target.value),l.R,.25,1.8,.6,2.2,"r"))}),e.jsx("div",{className:"cdf-preset-row",children:[.3,.45,.8,1.3].map(a=>e.jsxs("button",{type:"button",className:`cdf-chip-btn is-sm${Math.abs(D.r-a)<1e-6?" is-active":""}`,onClick:()=>E(l=>B(a,l.R,.25,1.8,.6,2.2,"r")),children:["r = ",a.toFixed(2)]},a))})]}),e.jsxs("div",{className:"cdf-slider-block",children:[e.jsxs("label",{className:"cdf-slider-label",htmlFor:`${n}-kh-big-r`,children:[e.jsxs("span",{children:["外円半径 ",e.jsx(s,{tex:"R"}),"（反時計回り・",e.jsx(s,{tex:"0 < r < R"}),"）"]}),e.jsxs("span",{className:"cdf-mono",children:["R = ",D.R.toFixed(2)]})]}),e.jsx("input",{id:`${n}-kh-big-r`,className:"cdf-slider",type:"range",min:.6,max:2.2,step:.01,value:D.R,onChange:a=>E(l=>B(l.r,Number(a.target.value),.25,1.8,.6,2.2,"R"))}),e.jsx("div",{className:"cdf-preset-row",children:[.85,1.4,1.9,2.2].map(a=>e.jsxs("button",{type:"button",className:`cdf-chip-btn is-sm${Math.abs(D.R-a)<1e-6?" is-active":""}`,onClick:()=>E(l=>B(l.r,a,.25,1.8,.6,2.2,"R")),children:["R = ",a.toFixed(2)]},a))})]}),e.jsxs("div",{className:"cdf-insight-box",children:["常に ",e.jsx(s,{tex:"0 < r < R"}),"（間隔 ",e.jsx(s,{tex:"\\ge 0.20"}),"）を保ちます。原点"," ",e.jsx(s,{tex:"0"})," と負の実軸上の点（たとえば ",e.jsx(s,{tex:"z = -1"}),"）は鍵穴の外側に置かれ、正の実軸上の"," ",e.jsx(s,{tex:"r < x < R"})," にある極だけが内側に囲まれます。"]})]}),r==="hankel"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"cdf-slider-block",children:[e.jsxs("label",{className:"cdf-slider-label",htmlFor:`${n}-hk-r`,children:[e.jsxs("span",{children:["小円半径 ",e.jsx(s,{tex:"r"}),"（",e.jsx(s,{tex:`0.25 \\le r \\le ${oe.toFixed(2)}`}),"・端点固定）"]}),e.jsxs("span",{className:"cdf-mono",children:["r = ",S.r.toFixed(2)]})]}),e.jsx("input",{id:`${n}-hk-r`,className:"cdf-slider",type:"range",min:.25,max:oe,step:.01,value:S.r,onChange:a=>Z(l=>B(Number(a.target.value),l.R,.25,1.8,.6,2.8,"R"))}),e.jsx("div",{className:"cdf-preset-row",children:[.3,.45,.85,1.35].map(a=>{const l=a>oe+1e-9;return e.jsxs("button",{type:"button",disabled:l,title:l?`現在の R = ${S.R.toFixed(2)} では上限 r ≤ ${oe.toFixed(2)} を超えるため選択できません`:void 0,className:`cdf-chip-btn is-sm${Math.abs(S.r-a)<1e-6?" is-active":""}`,onClick:()=>Z(g=>B(a,g.R,.25,1.8,.6,2.8,"R")),children:["r = ",a.toFixed(2)]},a)})})]}),e.jsxs("div",{className:"cdf-slider-block",children:[e.jsxs("label",{className:"cdf-slider-label",htmlFor:`${n}-hk-big-r`,children:[e.jsxs("span",{children:["打切り位置 ",e.jsx(s,{tex:"R"}),"（始点・終点の位置も変化）"]}),e.jsxs("span",{className:"cdf-mono",children:["R = ",S.R.toFixed(2)]})]}),e.jsx("input",{id:`${n}-hk-big-r`,className:"cdf-slider",type:"range",min:.6,max:2.8,step:.01,value:S.R,onChange:a=>Z(l=>B(l.r,Number(a.target.value),.25,1.8,.6,2.8,"R"))}),e.jsx("div",{className:"cdf-preset-row",children:[.9,1.5,2.4,2.8].map(a=>e.jsxs("button",{type:"button",className:`cdf-chip-btn is-sm${Math.abs(S.R-a)<1e-6?" is-active":""}`,onClick:()=>Z(l=>B(l.r,a,.25,1.8,.6,2.8,"R")),children:["R = ",a.toFixed(2)]},a))})]}),e.jsxs("div",{className:"cdf-insight-box",children:[e.jsx("strong",{children:"開路の注意点："}),e.jsx(s,{tex:"R"})," を固定したまま ",e.jsx(s,{tex:"r"})," だけを"," ",e.jsx(s,{tex:"0.25 \\le r \\le \\min(1.80, R - 0.20)"})," の範囲で変えるときは始点・終点（",e.jsx(s,{tex:"R \\pm 0.08i"}),"）が厳密に固定されるため、正則な開集合内で特異点を跨がない限り積分値は不変です。一方"," ",e.jsx(s,{tex:"R"})," を変えると始点・終点自体が移動するため積分値は一般に不変ではありません（",e.jsx(s,{tex:"R"})," を縮めるときのみ必要に応じて ",e.jsx(s,{tex:"r \\le R - 0.20"})," へ縮みます）。"]})]}),e.jsxs("div",{className:"cdf-actions-bar",children:[e.jsx("button",{type:"button",className:"cdf-action-btn",onClick:cn,children:"積分路を初期位置へリセット"}),e.jsxs("label",{className:"cdf-toggle-row",htmlFor:`${n}-compare-ref`,children:[e.jsx("input",{id:`${n}-compare-ref`,type:"checkbox",checked:h,onChange:a=>_(a.target.checked)}),e.jsxs("span",{children:["基準路 ",e.jsx(s,{tex:"\\gamma_0"})," と積分値を並べて比較する"]})]})]})]}),e.jsxs("div",{className:"cdf-card",children:[e.jsxs("h5",{className:"cdf-card-title",children:["数値読み取り（",e.jsx(s,{tex:G.tex}),"）"]}),e.jsxs("dl",{className:"cdf-readout-list",children:[e.jsxs("div",{className:"cdf-readout-row",children:[e.jsx("dt",{className:"cdf-readout-key",children:"経路種別"}),e.jsx("dd",{className:"cdf-readout-val",children:y.isClosed?"閉路（始点＝終点）":"有向の開路（始点≠終点）"})]}),!y.isClosed&&e.jsxs("div",{className:"cdf-readout-row",children:[e.jsx("dt",{className:"cdf-readout-key",children:"経路の始点 → 終点"}),e.jsxs("dd",{className:"cdf-readout-val",children:[fe(y.startPoint)," → ",fe(y.endPoint)]})]}),e.jsxs("div",{className:"cdf-readout-row",children:[e.jsxs("dt",{className:"cdf-readout-key",children:["特異点までの最小距離 ",e.jsx(s,{tex:"d_{\\min}"})]}),e.jsx("dd",{className:`cdf-readout-val${y.status==="blocked"?" is-danger":y.status==="warning"?" is-warn":""}`,children:wn(y.minDistance)})]}),e.jsxs("div",{className:"cdf-readout-row",children:[e.jsxs("dt",{className:"cdf-readout-key",children:["複素線積分 ",e.jsx(s,{tex:"\\int_\\gamma f(z)\\,dz"})]}),e.jsx("dd",{className:`cdf-readout-val ${y.integral?"is-accent":"is-danger"}`,children:y.integral?de(y.integral,8):e.jsxs(e.Fragment,{children:["非表示（",e.jsx(s,{tex:"d_{\\min} < 0.001"}),"）"]})})]}),e.jsxs("div",{className:"cdf-readout-row",children:[e.jsx("dt",{className:"cdf-readout-key",children:y.isClosed?e.jsxs(e.Fragment,{children:["正規化値 ",e.jsx(s,{tex:"\\frac{1}{2\\pi i}\\int_\\gamma f(z)\\,dz"})]}):e.jsxs(e.Fragment,{children:["参考（",e.jsx(s,{tex:"2\\pi i"})," 割り・開路）"," ",e.jsx(s,{tex:"\\frac{1}{2\\pi i}\\int_\\gamma f(z)\\,dz"})]})}),e.jsx("dd",{className:`cdf-readout-val ${y.normalized?"is-ok":"is-danger"}`,children:y.normalized?de(y.normalized,8):e.jsxs(e.Fragment,{children:["非表示（",e.jsx(s,{tex:"d_{\\min} < 0.001"}),"）"]})})]}),e.jsxs("div",{className:"cdf-readout-row",children:[e.jsx("dt",{className:"cdf-readout-key",children:y.isClosed?"特異点周りの巻き数":"巻き数"}),e.jsx("dd",{className:"cdf-readout-val",children:y.isClosed?G.singularities.length===0?"特異点なし（整関数）":(Ae=y.windingNumbers)==null?void 0:Ae.map((a,l)=>{var P;const g=h&&H.windingNumbers?(P=H.windingNumbers[l])==null?void 0:P.winding:void 0,v=g!=null?`（基準 ${U(g)}）`:"";return`${a.label}: ${U(a.winding)}${v}`}).join(" ／ "):"なし（開路のため未定義）"})]})]}),y.status==="blocked"&&e.jsxs("div",{className:"cdf-alert-box is-danger",role:"alert",children:[e.jsxs("strong",{children:["特異点に極近接（",e.jsx(s,{tex:"d_{\\min} < 0.001"}),"）："]}),"経路が特異点上または極めて近い位置にあるため、数値発散を避けて積分値と"," ",e.jsx(s,{tex:"2\\pi i"})," での正規化値を非表示にしています。頂点やパラメータを少し動かして特異点から離してください。"]}),y.status==="warning"&&e.jsxs("div",{className:"cdf-alert-box is-warn",role:"alert",children:[e.jsxs("strong",{children:["特異点に接近中（",e.jsx(s,{tex:"0.001 \\le d_{\\min} \\le 0.01"}),"）："]}),"特異点近傍を再帰細分して高精度に計算していますが、さらに近づくと（",e.jsx(s,{tex:"d_{\\min} < 0.001"}),"）数値計算を停止します。"]}),me&&e.jsxs("div",{className:"cdf-alert-box is-info",role:"status",children:[e.jsx("strong",{children:"特異点通過による巻き数の変化："}),me.changes.map(a=>`${a.label}（${U(a.prev)} → ${U(a.next)}）`).join("、"),"。",c==="inv-z2"?e.jsxs(e.Fragment,{children:["巻き数は変化しましたが、",e.jsx(s,{tex:"1/z^2"})," は"," ",e.jsx(s,{tex:"\\mathbb{C} \\setminus \\{0\\}"})," 上に原始関数"," ",e.jsx(s,{tex:"-1/z"})," をもつため、極を通らない閉路の積分は ",e.jsx(s,{tex:"0"})," ","のまま変わりません（なお、経路が極上を通過している間は積分は未定義です）。"]}):ie===0?e.jsxs(e.Fragment,{children:["個別の極周りの巻き数は変化しましたが、巻き数の変化量の和が ",e.jsx(s,{tex:"0"})," ","であるため、この関数では積分値は変化していません。"]}):c==="two-poles"?e.jsxs(e.Fragment,{children:["2つの極の巻き数の変化量の和（",U(ie),"）に応じて、正規化値も"," ",U(ie)," だけ変化しています（和が ",e.jsx(s,{tex:"0"})," ","になる乗り換えでは積分値は変わりません）。"]}):e.jsxs(e.Fragment,{children:["巻き数の変化量（",U(ie),"）に応じて、この関数では正規化値も"," ",U(ie)," だけ変化しています（ただし"," ",e.jsx(s,{tex:"1/z^2"})," のように原始関数をもつ場合は、巻き数が変わっても閉路積分は跳びません）。"]})]}),h&&e.jsxs("div",{className:"cdf-ref-box",children:[e.jsxs("div",{className:"cdf-ref-box-head",children:[e.jsxs("span",{children:["基準路 ",e.jsx(s,{tex:"\\gamma_0"})," との実測比較"]}),V!==null&&e.jsx("span",{className:`cdf-status-pill ${V<1e-8?"is-ok":"is-warn"}`,children:V<1e-8?"一致（差 < 10⁻⁸）":"値が変化"})]}),H.status==="blocked"?e.jsxs("p",{className:"cdf-disclaimer",style:{marginTop:0},children:["基準路 ",e.jsx(s,{tex:"\\gamma_0"})," も特異点に極近接（",e.jsx(s,{tex:"d_{\\min} < 0.001"}),"）のため、基準の積分値・正規化値・差を非表示にしています。"]}):e.jsxs("dl",{className:"cdf-readout-list",children:[e.jsxs("div",{className:"cdf-readout-row",children:[e.jsxs("dt",{className:"cdf-readout-key",children:["基準積分 ",e.jsx(s,{tex:"\\int_{\\gamma_0} f(z)\\,dz"})]}),e.jsx("dd",{className:"cdf-readout-val",children:H.integral?de(H.integral,8):"—"})]}),e.jsxs("div",{className:"cdf-readout-row",children:[e.jsx("dt",{className:"cdf-readout-key",children:H.isClosed?e.jsxs(e.Fragment,{children:["基準正規化値 ",e.jsx(s,{tex:"\\frac{1}{2\\pi i}\\int_{\\gamma_0} f(z)\\,dz"})]}):e.jsxs(e.Fragment,{children:["基準の ",e.jsx(s,{tex:"2\\pi i"})," 割り（開路）"]})}),e.jsx("dd",{className:"cdf-readout-val",children:H.normalized?de(H.normalized,8):"—"})]}),e.jsxs("div",{className:"cdf-readout-row",children:[e.jsxs("dt",{className:"cdf-readout-key",children:["実測差 ",e.jsx(s,{tex:"\\lvert \\int_\\gamma f - \\int_{\\gamma_0} f \\rvert"})]}),e.jsx("dd",{className:`cdf-readout-val ${V===null?"is-danger":V<1e-8?"is-ok":"is-warn"}`,children:V!==null?rn(V):"比較不可（現在路が近接）"})]})]})]}),e.jsxs("div",{className:"cdf-insight-box",children:[c==="inv-z"&&e.jsxs(e.Fragment,{children:[e.jsxs("strong",{children:[e.jsx(s,{tex:"f(z) = 1/z"})," の見どころ："]}),"閉路が原点 ",e.jsx(s,{tex:"0"})," を反時計回りに 1 周する限り形をどれだけ変えても積分値は"," ",e.jsx(s,{tex:"2\\pi i"}),"（正規化値 ",e.jsx(s,{tex:"1"}),"）に一致します。鍵穴路は原点を外すため"," ",e.jsx(s,{tex:"0"})," になり、打切りハンケル路（開路）は ",e.jsx(s,{tex:"R"})," を固定して"," ",e.jsx(s,{tex:"r"})," だけ（",e.jsx(s,{tex:"0.25 \\le r \\le \\min(1.80, R - 0.20)"}),"）を変えても一定ですが、",e.jsx(s,{tex:"R"})," を変えると端点が動き値も変わります。"]}),c==="two-poles"&&e.jsxs(e.Fragment,{children:[e.jsxs("strong",{children:[e.jsx(s,{tex:"f(z) = \\frac{1}{z-1} + \\frac{1}{z+1}"})," の見どころ："]}),"2つの極 ",e.jsx(s,{tex:"z = \\pm 1"})," を通らない閉路では、各極に対する巻き数の合計"," ",e.jsx(s,{tex:"n(\\gamma, -1) + n(\\gamma, +1)"})," が正規化値に現れます。たとえば反時計回りに各 1 周で両極を囲むと"," ",e.jsx(s,{tex:"2"}),"、片方だけ囲むと ",e.jsx(s,{tex:"1"}),"、両方外すと ",e.jsx(s,{tex:"0"})," ","になり、時計回り（逆向き）に回れば負の値になります（打切りハンケル路のような開路では巻き数は定義されません）。鍵穴路では"," ",e.jsx(s,{tex:"r < 1 < R"})," のとき ",e.jsx(s,{tex:"z = +1"})," だけが内側に残ります。"]}),c==="gauss"&&e.jsxs(e.Fragment,{children:[e.jsxs("strong",{children:[e.jsx(s,{tex:"f(z) = e^{-z^2}"})," の見どころ："]}),"複素平面全体で正則（整関数）なので、任意の閉路（自由閉折れ線・長方形路・鍵穴路）に沿う積分は数値誤差の範囲内で"," ",e.jsx(s,{tex:"0"})," になります。長方形路で ",e.jsx(s,{tex:"R"})," や ",e.jsx(s,{tex:"y"})," ","（正負どちらも）を動かして確認してみてください。"]}),c==="inv-z2"&&e.jsxs(e.Fragment,{children:[e.jsxs("strong",{children:[e.jsx(s,{tex:"f(z) = 1/z^2"})," の見どころ（対比）："]}),"原点に特異点があるにもかかわらず、",e.jsx(s,{tex:"\\mathbb{C} \\setminus \\{0\\}"})," 上に原始関数"," ",e.jsx(s,{tex:"-1/z"})," をもつため、原点を通らない閉路であれば囲んでも囲まなくても積分値は"," ",e.jsx(s,{tex:"0"})," のままです（なお、経路が極 ",e.jsx(s,{tex:"z = 0"})," を通過している間は積分は未定義です）。特異点を跨ぐと巻き数が変わることがありますが、閉路積分が必ず跳ぶわけではない好例です。"]})]})]})]}),e.jsxs("p",{className:"cdf-disclaimer",children:["注記：本図解の複素線積分は、各線分・円弧の厳密なパラメータ表示に対して8点ガウス＝ルジャンドル求積法（特異点近傍での再帰細分付き）を適用した数値実験であり、閉路の巻き数も各線分・適応細分円弧の近似偏角増分の和を"," ",e.jsx(s,{tex:"2\\pi"})," で割って最近接整数を得る数値処理により求めています。また、特異点までの最小距離"," ",e.jsx(s,{tex:"d_{\\min}"})," の警告（",e.jsx(s,{tex:"\\le 0.01"}),"）・計算停止（",e.jsx(s,{tex:"< 0.001"}),"）の判定では、浮動小数演算の誤差（",e.jsx(s,{tex:"10^{-13}"})," 程度）を境界上とみなしています。いずれもホモトピー不変性やコーシーの積分定理（定理 7.2・定理 7.3）の幾何学的挙動を体感するための補助であり、厳密な数学的証明を代替するものではありません。"]})]})}const Fn=`# 第<!--chnum:cauchy-integral-->7<!--/chnum-->章 複素線積分とコーシーの積分公式——特異点を避けて積分路を自由に動かす

<!--ch:complex-powers-->[第6章](./ch06-holomorphic-and-complex-powers.md)<!--/ch-->では、複素微分可能性とコーシー＝リーマンの方程式を定義し、べき級数と複素べき$n^{-s}$を手に入れた。しかし実変数の微分積分では、$f(x) = x\\lvert x\\rvert$のように開区間の各点で1回微分できても2回微分できない関数が普通に存在する。なぜ複素解析では「領域の各点で1回複素微分可能（正則）」なだけで無限回微分可能性やべき級数展開が従い、$\\zeta(s)$を$s = 1$の壁の向こうへ一意に運ぶ道具になるのか。

その鍵を握るのが**複素平面の曲線に沿った積分**である。1次元の区間積分では道が1通りしかなく、また複素平面でも正則でない関数$\\overline{z}$では円周$C(0, 1)$を1周した積分が$0$にならない。ところが被積分関数が開集合$\\Omega$上で正則である限り、$\\Omega$の内部で閉曲線を保ったまま（開いた曲線なら始点と終点を固定したまま）連続変形しても積分の値は一切変わらない。ただし$\\frac{1}{z}$のように点$z = 0$を定義域から除いた関数では、原点$0$を跨いで積分路を動かすことはできず、そこに複素平面特有の「穴の障害」が現れる。この不変性から境界円周上の値だけで内部を再現する**コーシーの積分公式**を導き、「正則関数は必ず局所べき級数で表され、何回でも微分できる」という定理を証明する。

---

<a id="sec-7-1"></a>
## §7.1 複素線積分とグルサの補題——三角形の周回積分はなぜゼロになるのか

::: prereq
### 定義 6.1（開円板・開集合・領域） | <!--ref:complex-powers#def-6-1|第{n}章 §{n}.1 定義 {n}.1-->[第6章 §6.1 定義 6.1](./ch06-holomorphic-and-complex-powers.md#def-6-1)<!--/ref-->
開円板・開集合・連結性および領域の定義。

### 定義 6.2（複素微分可能性と正則関数） | <!--ref:complex-powers#def-6-2|第{n}章 §{n}.1 定義 {n}.2-->[第6章 §6.1 定義 6.2](./ch06-holomorphic-and-complex-powers.md#def-6-2)<!--/ref-->
複素微分可能性および開集合の各点で複素微分可能である正則関数の定義。

### 命題 6.2（複素指数関数の基本性質とオイラーの公式） | <!--ref:complex-powers#prop-6-2|第{n}章 §{n}.3 命題 {n}.2-->[第6章 §6.3 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->
オイラーの公式$e^{it} = \\cos t + i\\sin t$、指数法則、および周期性$2\\pi i\\mathbb{Z}$。
:::

実数上のリーマン積分を複素平面の曲線上に拡張しよう。実変数$t \\in [a, b]$の複素数値関数$\\phi(t) = u(t) + iv(t)$（$u, v$は区間$[a, b]$上で区分的連続な実数値関数）の積分は、実部と虚部を別々に積分して
$$
\\int_a^b \\phi(t)\\,dt := \\int_a^b u(t)\\,dt + i\\int_a^b v(t)\\,dt
$$
と定義する。すると積分の線形性に加え、次の基本不等式（複素積分の三角不等式）が成り立つ：
$$
\\left\\lvert \\int_a^b \\phi(t)\\,dt\\right\\rvert \\le \\int_a^b \\lvert \\phi(t)\\rvert\\,dt.
$$
念のため1行で確かめておこう。$I := \\int_a^b \\phi(t)\\,dt$とおくとき、$I = 0$なら自明であり、$I \\ne 0$なら偏角を揃える単位複素数$\\alpha := \\frac{\\overline{I}}{\\lvert I\\rvert}$（$\\lvert \\alpha\\rvert = 1$かつ$\\alpha I = \\lvert I\\rvert \\in \\mathbb{R}$）を掛けて実部をとると、
$$
\\begin{aligned}
\\left\\lvert \\int_a^b \\phi(t)\\,dt\\right\\rvert
&= \\alpha \\int_a^b \\phi(t)\\,dt = \\operatorname{Re}\\int_a^b \\alpha\\phi(t)\\,dt \\\\
&= \\int_a^b \\operatorname{Re}\\bigl(\\alpha\\phi(t)\\bigr)\\,dt \\le \\int_a^b \\lvert \\alpha\\phi(t)\\rvert\\,dt = \\int_a^b \\lvert \\phi(t)\\rvert\\,dt
\\end{aligned}
$$
となる。この「偏角を回転させて実部へ落とす」技巧は複素解析で頻繁に使うので覚えておくとよい。

<a id="def-7-1"></a>
> **定義 7.1（区分的$C^1$級曲線・弧長・複素線積分）**
> 1. 有界閉区間$[a, b]\\ (a < b)$上の連続写像$\\gamma\\colon [a, b] \\to \\mathbb{C}$について、分割$a = t_0 < t_1 < \\cdots < t_m = b$が存在し、各小区間$[t_{j-1}, t_j]$上で$\\gamma$の制限が$C^1$級（両端点では片側導関数が存在し連続）であるとき、$\\gamma$を**区分的$C^1$級曲線**（piecewise $C^1$ curve）という。このとき$\\gamma$の**弧長**（arc length）を
>
>    $$
>    L(\\gamma) := \\int_a^b \\lvert \\gamma'(t)\\rvert\\,dt = \\sum_{j=1}^m \\int_{t_{j-1}}^{t_j} \\lvert \\gamma'(t)\\rvert\\,dt
>    $$
>
>    と定める。さらに$\\gamma(a) = \\gamma(b)$のとき$\\gamma$を**閉曲線**（closed curve）または**周回路**（closed contour）という。
> 2. 区分的$C^1$級曲線$\\gamma\\colon [a, b] \\to \\mathbb{C}$の像（集合$\\gamma([a, b])$）を含む集合上で定義された連続関数$f$に対して、$\\gamma$に沿う$f$の**複素線積分**（complex line integral）を
>
>    $$
>    \\begin{aligned}
>    \\int_\\gamma f(z)\\,dz
>    &:= \\int_a^b f\\bigl(\\gamma(t)\\bigr)\\gamma'(t)\\,dt \\\\
>    &= \\sum_{j=1}^m \\int_{t_{j-1}}^{t_j} f\\bigl(\\gamma(t)\\bigr)\\gamma'(t)\\,dt
>    \\end{aligned}
>    $$
>
>    と定義する。
> 3. 代表的な曲線として、$z_1, z_2 \\in \\mathbb{C}$を結ぶ線分$[z_1, z_2]$（$\\gamma(t) = (1-t)z_1 + t z_2,\\ t \\in [0, 1]$）、正の向き（反時計回り）の円周$C(z_0, r)$（$\\gamma(t) = z_0 + r e^{it},\\ t \\in [0, 2\\pi]$）、および3頂点$z_1, z_2, z_3$の張る閉三角形$\\Delta$（3頂点が同一直線上にないときは反時計回りに並べておく）の正の向きの境界$\\partial\\Delta := [z_1, z_2] + [z_2, z_3] + [z_3, z_1]$をよく用いる（3頂点が同一直線上にある退化した場合は、重なり合う線分が逆向きに相殺して$\\int_{\\partial\\Delta} f(z)\\,dz = 0$となる）<!--mn:mn-7-1-->。
>
> ::: margin mn-7-1 | 記法の補足 | 境界$\\partial\\Delta := [z_1, z_2] + [z_2, z_3] + [z_3, z_1]$
> 2つの曲線$\\gamma_1\\colon [a_1, b_1] \\to \\mathbb{C}$と$\\gamma_2\\colon [a_2, b_2] \\to \\mathbb{C}$が$\\gamma_1(b_1) = \\gamma_2(a_2)$を満たすとき、順に辿る連結曲線を$\\gamma_1 + \\gamma_2$と書き、向きを逆にした曲線を$-\\gamma$（パラメータ$t \\mapsto \\gamma(a+b-t)$）と書きます。
>
> また実数の置換積分で微分因子が掛かるのと同じく、複素線積分$\\int_\\gamma f(z)\\,dz$では弧長積分$\\int_a^b f(\\gamma(t))\\lvert \\gamma'(t)\\rvert\\,dt$とは異なり、向きと速さを含む複素数の重み$\\gamma'(t)\\,dt$が掛かっています（1形式の積分です）。
> :::

この定義をさっそく正則でない具体例で試してみよう。正の向きの単位円周$C(0, 1)$（$\\gamma(t) = e^{it},\\ t \\in [0, 2\\pi]$）に沿って$f(z) = \\overline{z}$を積分すると、$\\gamma'(t) = i e^{it}$かつ$\\overline{\\gamma(t)} = e^{-it}$であるから、
$$
\\int_{C(0, 1)} \\overline{z}\\,dz = \\int_0^{2\\pi} e^{-it}\\,(i e^{it})\\,dt = \\int_0^{2\\pi} i\\,dt = 2\\pi i \\ne 0
$$
となる。正則でない関数では、閉曲線を1周しても線積分は一般には$0$にならないのである。ではどのような関数なら閉曲線の積分が$0$になるのか。まず基本となる計算規則とべき乗の積分を整理しておこう。

<a id="lem-7-1"></a>
> **補題 7.1（複素線積分の基本性質・原始関数・ML評価）**
> 区分的$C^1$級曲線$\\gamma\\colon [a, b] \\to \\mathbb{C}$とその像の上で連続な関数$f, g$に対して、次が成り立つ。
>
> 1. **線形性・連結・逆向き・パラメータ変換不変性**：任意の$\\alpha, \\beta \\in \\mathbb{C}$に対して$\\int_\\gamma (\\alpha f + \\beta g)\\,dz = \\alpha\\int_\\gamma f\\,dz + \\beta\\int_\\gamma g\\,dz$が成り立つ。また終点と始点が一致する区分的$C^1$級曲線$\\gamma_1, \\gamma_2$の像の和集合上で$f$が連続ならば$\\int_{\\gamma_1 + \\gamma_2} f\\,dz = \\int_{\\gamma_1} f\\,dz + \\int_{\\gamma_2} f\\,dz$、さらに$\\int_{-\\gamma} f\\,dz = -\\int_\\gamma f\\,dz$であり、向きを保つ$C^1$級全単射$\\tau\\colon [c, d] \\to [a, b]$（すべての$u \\in [c, d]$で$\\tau'(u) > 0$）によるパラメータ付け替え$\\widetilde{\\gamma} = \\gamma \\circ \\tau$に対して$\\widetilde{\\gamma}$も区分的$C^1$級であり$\\int_{\\widetilde{\\gamma}} f\\,dz = \\int_\\gamma f\\,dz$である。
> 2. **原始関数による微積分学の基本定理**：開集合$\\Omega \\supset \\gamma([a, b])$上で定義され$\\gamma([a, b])$上で連続な関数$f$に対して、$\\Omega$上で正則な関数$F$が$F'(z) = f(z)\\ (\\forall z \\in \\Omega)$を満たすとき（このような$F$を$f$の**原始関数**、antiderivativeという）、
>
>    $$
>    \\int_\\gamma f(z)\\,dz = F\\bigl(\\gamma(b)\\bigr) - F\\bigl(\\gamma(a)\\bigr)
>    $$
>
>    が成り立つ。とくに$\\gamma$が閉曲線ならば$\\int_\\gamma f(z)\\,dz = 0$である。
> 3. **円周上のべき積分**：任意の$z_0 \\in \\mathbb{C}$、$r > 0$、および整数$n \\in \\mathbb{Z}$に対して、正の向きの円周$C(z_0, r)$上で
>
>    $$
>    \\int_{C(z_0, r)} (z - z_0)^n\\,dz = \\begin{cases} 2\\pi i & (n = -1), \\\\ 0 & (n \\in \\mathbb{Z} \\setminus \\{-1\\}). \\end{cases}
>    $$
>
> 4. **ML評価（M-L inequality）**：曲線$\\gamma$上のすべての点$z \\in \\gamma([a, b])$で$\\lvert f(z)\\rvert \\le M$が成り立つならば、
>
>    $$
>    \\left\\lvert \\int_\\gamma f(z)\\,dz\\right\\rvert \\le M L(\\gamma)
>    $$
>
>    が成り立つ。とくに連続関数列$\\{f_n\\}$が像$\\gamma([a, b])$上で$f$に一様収束するならば、$\\lim_{n\\to\\infty}\\int_\\gamma f_n(z)\\,dz = \\int_\\gamma f(z)\\,dz$（項別積分）が成り立つ。

**証明.** **(1)** 線形性は定義から直ちに従う。連結$\\gamma_1 + \\gamma_2$（$\\gamma_1\\colon [a_1, b_1] \\to \\mathbb{C},\\ \\gamma_2\\colon [a_2, b_2] \\to \\mathbb{C}$）は区間$[a_1, b_1 + b_2 - a_2]$上で、$[a_1, b_1]$上は$\\gamma_1(t)$、$[b_1, b_1 + b_2 - a_2]$上は$\\gamma_2(t - b_1 + a_2)$と定義される。点$b_1$で積分を分割し、$[b_1, b_1 + b_2 - a_2]$上で平行移動$s = t - b_1 + a_2$を行えば$\\int_{\\gamma_1 + \\gamma_2} f\\,dz = \\int_{\\gamma_1} f\\,dz + \\int_{\\gamma_2} f\\,dz$となる。

逆向き曲線$(-\\gamma)(u) = \\gamma(a + b - u)\\ (u \\in [a, b])$は各小区間$[a + b - t_j, a + b - t_{j-1}]$上で$C^1$級であり、導関数は$(-\\gamma)'(u) = -\\gamma'(a + b - u)$である。各小区間で置換$t = a + b - u$（$dt = -du$）を行うと積分の上下端が入れ替わって$-\\int_{t_{j-1}}^{t_j} f(\\gamma(t))\\gamma'(t)\\,dt$となるから、和をとって$\\int_{-\\gamma} f\\,dz = -\\int_\\gamma f\\,dz$を得る。

向きを保つ$C^1$級全単射$\\tau\\colon [c, d] \\to [a, b]$（$\\tau' > 0$）は狭義単調増加で$\\tau(c) = a,\\ \\tau(d) = b$を満たすため、分割点$u_j := \\tau^{-1}(t_j)$は$c = u_0 < u_1 < \\cdots < u_m = d$をなす。各$[u_{j-1}, u_j]$上で$\\widetilde{\\gamma} = \\gamma \\circ \\tau$は$C^1$級かつ$\\widetilde{\\gamma}'(u) = \\gamma'(\\tau(u))\\tau'(u)$であるから、置換積分$t = \\tau(u)$を適用し和をとれば$\\int_{\\widetilde{\\gamma}} f\\,dz = \\int_\\gamma f\\,dz$が従う。

**(2)** 各小区間$[t_{j-1}, t_j]$上で$\\gamma$は$C^1$級（両端点では片側微分）ゆえ$\\gamma(t+h) - \\gamma(t) = O(\\lvert h\\rvert)$（$h \\to 0,\\ t+h \\in [t_{j-1}, t_j]$）が成り立つ。$F$の点$\\gamma(t)$での複素微分可能性により$F(\\gamma(t+h)) - F(\\gamma(t)) = F'(\\gamma(t))\\bigl(\\gamma(t+h) - \\gamma(t)\\bigr) + o\\bigl(\\lvert \\gamma(t+h) - \\gamma(t)\\rvert\\bigr)$であるが、$\\gamma(t+h) - \\gamma(t) = O(\\lvert h\\rvert)$から誤差項は$o(\\lvert h\\rvert)$となる。よって$h \\ne 0$で割って$h \\to 0$とすれば、合成関数$t \\mapsto F(\\gamma(t))$は$[t_{j-1}, t_j]$上で微分可能であり、その導関数は$F'(\\gamma(t))\\gamma'(t) = f(\\gamma(t))\\gamma'(t)$（連続関数）に等しい。したがって微積分学の基本定理を実部・虚部ごとに適用して$\\int_{t_{j-1}}^{t_j} f(\\gamma(t))\\gamma'(t)\\,dt = F(\\gamma(t_j)) - F(\\gamma(t_{j-1}))$を得、$j = 1, \\dots, m$について足し合わせると中間項が打ち消し合って$F(\\gamma(b)) - F(\\gamma(a))$となる。

**(3)** $\\gamma(t) = z_0 + re^{it}\\ (t \\in [0, 2\\pi])$とおくと$\\gamma'(t) = ire^{it}$である。$n \\ne -1$のときは$(z - z_0)^n$の原始関数$\\frac{(z - z_0)^{n+1}}{n+1}$が$\\mathbb{C} \\setminus \\{z_0\\}$全体で存在するため(2)より積分は$0$になる（直接$\\int_0^{2\\pi} r^n e^{int} \\cdot ire^{it}\\,dt = \\left[\\frac{r^{n+1}e^{i(n+1)t}}{n+1}\\right]_0^{2\\pi} = 0$と計算してもよい）。$n = -1$のときは
$$
\\int_{C(z_0, r)} \\frac{dz}{z - z_0} = \\int_0^{2\\pi} \\frac{ire^{it}}{re^{it}}\\,dt = i\\int_0^{2\\pi} dt = 2\\pi i
$$
となる。

**(4)** 上で証明した複素積分の三角不等式を各小区間$[t_{j-1}, t_j]$に適用すると、
$$
\\begin{aligned}
\\left\\lvert \\int_\\gamma f(z)\\,dz\\right\\rvert
&\\le \\sum_{j=1}^m \\left\\lvert \\int_{t_{j-1}}^{t_j} f(\\gamma(t))\\gamma'(t)\\,dt\\right\\rvert \\\\
&\\le \\sum_{j=1}^m \\int_{t_{j-1}}^{t_j} \\lvert f(\\gamma(t))\\rvert\\lvert \\gamma'(t)\\rvert\\,dt \\\\
&\\le M\\sum_{j=1}^m \\int_{t_{j-1}}^{t_j} \\lvert \\gamma'(t)\\rvert\\,dt = M L(\\gamma)
\\end{aligned}
$$
を得る。また$\\varepsilon_n := \\sup_{z \\in \\gamma([a, b])}\\lvert f_n(z) - f(z)\\rvert \\to 0$ならば$\\left\\lvert \\int_\\gamma f_n\\,dz - \\int_\\gamma f\\,dz\\right\\rvert \\le \\varepsilon_n L(\\gamma) \\to 0$となる。$\\blacksquare$

<!--ref:cauchy-integral#lem-7-1|補題 {n}.1-->[補題 7.1](#lem-7-1)<!--/ref--> (3)から、同じ正の向きの単位円$C(0, 1)$上でも、$1/z$の積分は$2\\pi i \\ne 0$になる一方、同じく原点に特異点を持つ$1/z^2$は$\\mathbb{C} \\setminus \\{0\\}$上に原始関数$-1/z$を持つため積分は$0$になる。つまり「特異点を囲めば必ず積分が$0$にならない」わけではないが、$1/z$のように正則でない点を取り囲む閉曲線では積分が$0$にならないことが起こり得る。では逆に、関数が正則な開集合の中で、閉曲線が穴を囲まず一点に縮められるような場合（たとえば閉三角形や星形領域・単連結領域の内部）には、どんな閉曲線で積分しても必ず$0$になるのではないか？——これが複素解析最大の柱である**コーシーの積分定理**である。

導関数$f'(z)$の連続性を仮定すれば、グリーンの定理（線積分を2重積分へ変換する公式）とコーシー＝リーマンの方程式を組み合わせて周回積分が$0$になることを示す標準的な別証があり、**オーギュスタン＝ルイ・コーシー**（Augustin-Louis Cauchy）自身も初期の理論では導関数の連続性に相当する条件を用いていた。しかし後に**エドゥアール・グルサ**（Édouard Goursat）は、領域を小さな正方形へ分割していく議論によって**「$f'(z)$の連続性」を一切仮定せず複素微分可能性だけから**定理が成り立つことを示した（[\`[Gou1900]\`](../references/bibliography.md#bib-gou1900)）。ここではその着想をさらに簡明に整理した三角形の4等分縮小法を用いて、正則関数の定義だけから次の基本補題を証明しよう。さらに後のコーシーの積分公式のために、「ただ1点$a_*$を除いて正則で、点$a_*$では連続である」という場合にも成り立つ拡張版を一緒に証明しておく。

<a id="thm-7-1"></a>
> **定理 7.1（グルサの補題と1点例外版）**
> 1. **グルサの補題**（Goursat's lemma）：開集合$\\Omega \\subset \\mathbb{C}$上で正則な関数$f\\colon \\Omega \\to \\mathbb{C}$と、閉三角形$\\Delta$（3頂点$z_1, z_2, z_3$の凸包）であって$\\Delta \\subset \\Omega$を満たすものに対して、
>
>    $$
>    \\int_{\\partial\\Delta} f(z)\\,dz = 0
>    $$
>
>    が成り立つ。
> 2. **1点例外版**：開集合$\\Omega$内のある点$a_* \\in \\Omega$に対して、$f$が$\\Omega$上で連続であり、かつ$\\Omega \\setminus \\{a_*\\}$上で正則であるとする。このときも$\\Delta \\subset \\Omega$を満たすすべての閉三角形$\\Delta$に対して$\\int_{\\partial\\Delta} f(z)\\,dz = 0$が成り立つ。

**証明.** **(1)** 三角形$\\Delta_0 := \\Delta$の周長を$L_0 := L(\\partial\\Delta_0)$とおき、$I_0 := \\int_{\\partial\\Delta_0} f(z)\\,dz$とおく。$\\Delta_0$の3辺の中点を結んで4つの合同な小三角形$\\Delta_0^{(1)}, \\Delta_0^{(2)}, \\Delta_0^{(3)}, \\Delta_0^{(4)}$に分割すると、内部に追加された3本の中点線分はいずれも隣り合う小三角形の境界で逆向きに2回ずつ辿られて相殺するため、
$$
I_0 = \\sum_{j=1}^4 \\int_{\\partial\\Delta_0^{(j)}} f(z)\\,dz
$$
が成り立つ。よって三角不等式から、4つの小三角形の中に少なくとも1つ、$\\left\\lvert \\int_{\\partial\\Delta_0^{(j)}} f(z)\\,dz\\right\\rvert \\ge \\frac{\\lvert I_0\\rvert}{4}$を満たすものが存在する。これを$\\Delta_1$と名づける。この操作を帰納的に繰り返すと、減少列$\\Delta_0 \\supset \\Delta_1 \\supset \\Delta_2 \\supset \\cdots$であって、各$n \\ge 0$に対し
$$
\\begin{aligned}
L(\\partial\\Delta_n) &= \\frac{L_0}{2^n}, \\qquad \\operatorname{diam}(\\Delta_n) = \\frac{\\operatorname{diam}(\\Delta_0)}{2^n}, \\\\
\\left\\lvert \\int_{\\partial\\Delta_n} f(z)\\,dz\\right\\rvert &\\ge \\frac{\\lvert I_0\\rvert}{4^n}
\\end{aligned}
$$
を満たすものが得られる（$\\operatorname{diam}(\\Delta_n) := \\sup_{z, w \\in \\Delta_n}\\lvert z - w\\rvert$は最大辺の長さである）。

各$\\Delta_n$は空でない有界閉集合（コンパクト集合）であり、直径が$0$へ収束しながら入れ子になっているため、共通部分$\\bigcap_{n=0}^\\infty \\Delta_n$はただ1つの点$z_* \\in \\Delta_0 \\subset \\Omega$を含む<!--mn:mn-7-2-->。$f$は$z_*$で複素微分可能であるから、$z \\in \\Omega \\setminus \\{z_*\\}$に対して$\\eta(z) := \\frac{f(z) - f(z_*)}{z - z_*} - f'(z_*)$とおき、さらに$\\eta(z_*) := 0$と定めれば、すべての$z \\in \\Omega$で$f(z) = f(z_*) + f'(z_*)(z - z_*) + \\eta(z)(z - z_*)$かつ$\\lim_{z \\to z_*}\\eta(z) = 0 = \\eta(z_*)$が成り立つ。任意の$\\varepsilon > 0$をとると、ある$\\delta > 0$が存在して$\\lvert z - z_*\\rvert < \\delta$（$z \\in \\Omega$）ならば$\\lvert \\eta(z)\\rvert < \\varepsilon$となる。十分大きい$n$を選んで$\\operatorname{diam}(\\Delta_n) < \\delta$とすれば、すべての$z \\in \\Delta_n$に対して$\\lvert z - z_*\\rvert \\le \\operatorname{diam}(\\Delta_n) < \\delta$ゆえ$\\lvert \\eta(z)\\rvert < \\varepsilon$が成り立つ。

::: margin mn-7-2 | 位相の補足 | 共通部分$\\bigcap_{n=0}^\\infty \\Delta_n$はただ1つの点$z_* \\in \\Delta_0 \\subset \\Omega$を含む
各$\\Delta_n$から1点$a_n \\in \\Delta_n$を選ぶと、$\\Delta_0$は有界閉集合ゆえボルツァーノ＝ワイエルシュトラスの定理から収束部分列$a_{n_k} \\to z_* \\in \\Delta_0$がとれます。

任意の$m$に対し$k$が十分大きければ$a_{n_k} \\in \\Delta_m$であり$\\Delta_m$は閉集合なので、極限$z_* \\in \\Delta_m$となります。しかも$z, w \\in \\bigcap \\Delta_n$なら$\\lvert z - w\\rvert \\le \\operatorname{diam}(\\Delta_n) \\to 0$ゆえ一点のみです。
:::

ここで重要な転換点に入る。三角形を4等分するだけでは1小片の周長も直径も$\\frac{1}{2}$にしかならないが、$z_*$における複素微分可能性が展開する1次近似のうち定数項と1次項の積分は閉曲線上で厳密に相殺し、残る誤差項が$\\varepsilon \\cdot \\operatorname{diam}(\\Delta_n)$で抑えられるため、周長との積によって全体が$4^{-n}$より速く縮み、下からの評価とぶつかって$I_0 = 0$が強制される。定数関数$1$と1次関数$z$の原始関数はそれぞれ$z$と$\\frac{z^2}{2}$であるため、<!--ref:cauchy-integral#lem-7-1|補題 {n}.1-->[補題 7.1](#lem-7-1)<!--/ref--> (2)より$\\int_{\\partial\\Delta_n} f(z_*)\\,dz = 0$および$\\int_{\\partial\\Delta_n} f'(z_*)(z - z_*)\\,dz = 0$である。したがって誤差項のみが残り、<!--ref:cauchy-integral#lem-7-1|補題 {n}.1-->[補題 7.1](#lem-7-1)<!--/ref--> (4)のML評価から
$$
\\begin{aligned}
\\frac{\\lvert I_0\\rvert}{4^n}
&\\le \\left\\lvert \\int_{\\partial\\Delta_n} f(z)\\,dz\\right\\rvert = \\left\\lvert \\int_{\\partial\\Delta_n} \\eta(z)(z - z_*)\\,dz\\right\\rvert \\\\
&\\le \\varepsilon \\cdot \\operatorname{diam}(\\Delta_n) \\cdot L(\\partial\\Delta_n) = \\varepsilon \\cdot \\frac{\\operatorname{diam}(\\Delta_0) L_0}{4^n}
\\end{aligned}
$$
を得る。両辺に$4^n$を掛けると$\\lvert I_0\\rvert \\le \\varepsilon\\,\\operatorname{diam}(\\Delta_0)L_0$となるが、$\\varepsilon > 0$は任意であるため$I_0 = 0$が証明された。

**(2)** $\\Delta$が線分に退化しているときは<!--ref:cauchy-integral#def-7-1|定義 {n}.1-->[定義 7.1](#def-7-1)<!--/ref--> (3)のとおり積分は$0$であるから、以下3頂点は同一直線上にないとする。まず$a_* \\notin \\Delta$ならば、$\\Delta \\subset \\Omega \\setminus \\{a_*\\}$上では$f$は正則であるから(1)より直ちに$\\int_{\\partial\\Delta} f(z)\\,dz = 0$となる。次に$a_* \\in \\Delta$の場合を考える。閉三角形$\\Delta$は有界閉集合ゆえ連続関数$f$は$\\Delta$上で有界であり、$M := \\sup_{z \\in \\Delta}\\lvert f(z)\\rvert < \\infty$とおける。まず$a_*$が$\\Delta$の頂点$z_1$に一致するとしよう（$a_*$が辺上にあるなら対角頂点と$a_*$を結び$\\Delta$を2つの小三角形に、内部にあるなら3頂点と$a_*$を結んで3つの小三角形に分割すれば、いずれも境界の内部辺が逆向きに相殺し頂点に$a_*$を持つ場合へ帰着する）。任意の縮小率$\\lambda \\in (0, 1)$に対して、辺上の点$z_2' := (1-\\lambda)z_1 + \\lambda z_2$および$z_3' := (1-\\lambda)z_1 + \\lambda z_3$をとり、$\\Delta$を小三角形$\\widetilde{\\Delta} := \\operatorname{conv}\\{z_1, z_2', z_3'\\}$、および$a_* = z_1$を含まない2つの三角形$\\Delta' := \\operatorname{conv}\\{z_2', z_2, z_3\\}$と$\\Delta'' := \\operatorname{conv}\\{z_2', z_3, z_3'\\}$に分割する。すると内部の分割線分は相殺し、$\\Delta', \\Delta'' \\subset \\Omega \\setminus \\{a_*\\}$上では(1)により積分が$0$になるため、
$$
\\left\\lvert \\int_{\\partial\\Delta} f(z)\\,dz\\right\\rvert = \\left\\lvert \\int_{\\partial\\widetilde{\\Delta}} f(z)\\,dz\\right\\rvert \\le M L(\\partial\\widetilde{\\Delta}) = M \\lambda L(\\partial\\Delta)
$$
を得る。$\\lambda \\in (0, 1)$は任意であるため$\\lambda \\to 0+$として$\\int_{\\partial\\Delta} f(z)\\,dz = 0$が従う。$\\blacksquare$

---

<a id="sec-7-2"></a>
## §7.2 星形領域におけるコーシーの積分定理と周回路の連続変形

::: prereq
### 補題 6.1（領域の折れ線連結性） | <!--ref:complex-powers#lem-6-1|第{n}章 §{n}.1 補題 {n}.1-->[第6章 §6.1 補題 6.1](./ch06-holomorphic-and-complex-powers.md#lem-6-1)<!--/ref-->
領域内の任意の2点は、実軸または虚軸に平行な折れ線で結べる。

### 命題 6.1（導関数が零の正則関数と定数判定） | <!--ref:complex-powers#prop-6-1|第{n}章 §{n}.2 命題 {n}.1-->[第6章 §6.2 命題 6.1](./ch06-holomorphic-and-complex-powers.md#prop-6-1)<!--/ref-->
領域上で$f' \\equiv 0$となる正則関数は定数関数に限ること。

### 定理 6.4（複素対数の枝） | <!--ref:complex-powers#thm-6-4|第{n}章 §{n}.4 定理 {n}.4-->[第6章 §6.4 定理 6.4](./ch06-holomorphic-and-complex-powers.md#thm-6-4)<!--/ref-->
複素対数の枝の正則性・一意性とスリット平面上の主値$\\operatorname{Log} z$。

### 定義 7.1（区分的$C^1$級曲線・複素線積分） | <!--ref:cauchy-integral#def-7-1|第{n}章 §{n}.1 定義 {n}.1-->[第7章 §7.1 定義 7.1](#def-7-1)<!--/ref-->
区分的$C^1$級曲線、閉曲線、線分・閉三角形の境界、および複素線積分の定義。

### 補題 7.1（複素線積分の基本性質・原始関数・ML評価） | <!--ref:cauchy-integral#lem-7-1|第{n}章 §{n}.1 補題 {n}.1-->[第7章 §7.1 補題 7.1](#lem-7-1)<!--/ref-->
原始関数による微積分学の基本定理とML評価。

### 定理 7.1（グルサの補題と1点例外版） | <!--ref:cauchy-integral#thm-7-1|第{n}章 §{n}.1 定理 {n}.1-->[第7章 §7.1 定理 7.1](#thm-7-1)<!--/ref-->
閉三角形の境界に沿う周回積分が$0$になること（1点例外版を含む）。
:::

グルサの補題が手に入ると、幾何学的に見通しの良い「星形領域」の上で正則関数が必ず原始関数を持つことが直ちに導かれ、**コーシーの積分定理**が確立される。

<a id="thm-7-2"></a>
> **定理 7.2（星形領域における原始関数の存在とコーシーの積分定理）**
> 領域$\\Omega \\subset \\mathbb{C}$が**星形領域**（star-shaped domain）であるとは、ある中心点$c \\in \\Omega$が存在して、任意の$z \\in \\Omega$に対して線分$[c, z]$全体が$\\Omega$に含まれることをいう（とくに開円板・半平面・開長方形・垂直帯などの凸領域はすべて星形領域であり、スリット平面$\\mathbb{C} \\setminus (-\\infty, 0]$も$c = 1$を中心とする星形領域である）。
>
> 星形領域$\\Omega$上で正則な関数$f$（あるいは1点$a_* \\in \\Omega$を除き正則で$\\Omega$上で連続な関数$f$）に対して、次が成り立つ：
>
> 1. $\\Omega$上に$f$の原始関数$F$が存在する（すなわち$F$は$\\Omega$上で正則であり$F'(z) = f(z)$を満たす）。
> 2. **コーシーの積分定理**（Cauchy's integral theorem）：$\\Omega$内の任意の区分的$C^1$級閉曲線$\\gamma$に対して、
>
>    $$
>    \\int_\\gamma f(z)\\,dz = 0.
>    $$

**証明.** **(1)** 星形の中心$c \\in \\Omega$を固定し、各$z \\in \\Omega$に対して
$$
F(z) := \\int_{[c, z]} f(w)\\,dw
$$
と定義する。任意の$z_0 \\in \\Omega$をとり、$D(z_0, r) \\subset \\Omega$となる半径$r > 0$を選ぶ。任意の$z \\in D(z_0, r)$に対し、線分$[z_0, z]$は円板$D(z_0, r) \\subset \\Omega$に含まれ、さらに星形性より$[c, z_0]$も$[c, z]$も$\\Omega$に含まれる。もっと強く、$[z_0, z]$上のすべての点$w$に対して線分$[c, w]$が$\\Omega$に含まれるため、3頂点$c, z_0, z$が張る閉三角形$\\Delta$全体が$\\Omega$にすっぽり含まれる<!--mn:mn-7-3-->。

::: margin mn-7-3 | 幾何学的確認 | 3頂点$c, z_0, z$が張る閉三角形$\\Delta$全体が$\\Omega$にすっぽり含まれる
閉三角形$\\Delta$の任意の点は、$t \\in [0, 1]$と$w \\in [z_0, z]$を用いて$(1-t)c + t w$と表されます。

$[z_0, z] \\subset D(z_0, r) \\subset \\Omega$ゆえ$w \\in \\Omega$であり、$c$を中心とする星形性から線分$[c, w]$全体が$\\Omega$に含まれるため、$\\Delta \\subset \\Omega$が保証されます（$c, z_0, z$が同一直線上にある退化した場合も線分積分の相殺から同じく$0$です）。
:::

したがって<!--ref:cauchy-integral#thm-7-1|定理 {n}.1-->[定理 7.1](#thm-7-1)<!--/ref-->（通常版または1点例外版）を$\\Delta$に適用すると、
$$
F(z) - F(z_0) = \\int_{[c, z]} f(w)\\,dw - \\int_{[c, z_0]} f(w)\\,dw = \\int_{[z_0, z]} f(w)\\,dw
$$
が得られる。$z \\ne z_0$として両辺から$f(z_0)(z - z_0) = \\int_{[z_0, z]} f(z_0)\\,dw$を引き、$z - z_0$で割って<!--ref:cauchy-integral#lem-7-1|補題 {n}.1-->[補題 7.1](#lem-7-1)<!--/ref--> (4)のML評価を適用すると、
$$
\\begin{aligned}
\\left\\lvert \\frac{F(z) - F(z_0)}{z - z_0} - f(z_0)\\right\\rvert
&= \\frac{1}{\\lvert z - z_0\\rvert}\\left\\lvert \\int_{[z_0, z]} \\bigl(f(w) - f(z_0)\\bigr)\\,dw\\right\\rvert \\\\
&\\le \\sup_{w \\in [z_0, z]} \\lvert f(w) - f(z_0)\\rvert
\\end{aligned}
$$
となる。$f$は$z_0$で連続であるため、右辺は$z \\to z_0$で$0$に収束する。よって$F'(z_0) = f(z_0)$がすべての$z_0 \\in \\Omega$で成り立つ。

**(2)** (1)で得られた原始関数$F$に<!--ref:cauchy-integral#lem-7-1|補題 {n}.1-->[補題 7.1](#lem-7-1)<!--/ref--> (2)を適用すれば、任意の閉曲線$\\gamma$に対して$\\int_\\gamma f(z)\\,dz = F(\\gamma(b)) - F(\\gamma(a)) = 0$が直ちに従う。$\\blacksquare$

ここで重要な確認をしておこう。スリット平面$\\mathbb{C} \\setminus (-\\infty, 0]$は$c = 1$を中心とする星形領域であった。実際、任意の$z \\in \\mathbb{C} \\setminus (-\\infty, 0]$に対して、もし線分$[1, z]$上の点$(1-t) + tz$（$t \\in (0, 1]$）が$(-\\infty, 0]$に入ったとすれば、虚部が$0$ゆえ$\\operatorname{Im}(z) = 0$、よって$z > 0$となり矛盾するからである。

### 周回路の連続変形と単連結領域

<!--ref:cauchy-integral#thm-7-2|定理 {n}.2-->[定理 7.2](#thm-7-2)<!--/ref-->により開円板やスリット平面などの星形領域では原始関数から閉曲線積分が$0$になることが分かったが、特異点を除いた領域のように全体としては星形でない一般の開集合$\\Omega$でも、$\\Omega$の内部で積分路を動かす限り積分値は変わらないだろうか。

本書では、第II部後半の留数計算や偏角の原理（<!--ch:residues-->[第9章](./ch09-laurent-series-and-residues.md)<!--/ch-->・<!--ch:argument-products-->[第10章](./ch10-argument-principle-and-rouche.md)<!--/ch-->）、第III部のハンケル積分路や零点の計数（<!--ch:continuation-->[第13章](./ch13-hankel-continuation-and-trivial-zeros.md)<!--/ch-->・<!--ch:zeros-->[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->）、そして第IV部・第V部の明示公式を通じて「長方形の積分路を横や縦にずらす」「分岐切断の周りを鍵穴型の路で回り込む」「大きな円弧やハンケル路を縮めたり膨らませたりする」といった**積分路の連続変形**を縦横無尽に使いこなす。その際、折れ角を持つ曲線どうしでも間に$C^2$級や$C^1$級の滑らかなホモトピーを仮定せずに済むよう、単に**連続写像によるホモトピー**のもとで線積分の不変性を証明しておこう。

<a id="thm-7-3"></a>
> **定理 7.3（周回路の連続変形定理と単連結領域）**
> 開集合$\\Omega \\subset \\mathbb{C}$上で正則な関数$f\\colon \\Omega \\to \\mathbb{C}$を考える。
>
> 1. **ホモトピー不変性（閉曲線版）**：2つの区分的$C^1$級閉曲線$\\gamma_0, \\gamma_1\\colon [0, 1] \\to \\Omega$の間に、連続写像$H\\colon [0, 1] \\times [0, 1] \\to \\Omega$が存在して、すべての$t, s \\in [0, 1]$に対し
>
>    $$
>    H(t, 0) = \\gamma_0(t), \\qquad H(t, 1) = \\gamma_1(t), \\qquad H(0, s) = H(1, s)
>    $$
>
>    を満たすとする（すなわち$\\gamma_0$と$\\gamma_1$は$\\Omega$内の閉曲線として**自由ホモトープ**、freely homotopicである）。このとき
>
>    $$
>    \\int_{\\gamma_0} f(z)\\,dz = \\int_{\\gamma_1} f(z)\\,dz
>    $$
>
>    が成り立つ。
> 2. **端点固定ホモトピー不変性**：2つの区分的$C^1$級曲線$\\gamma_0, \\gamma_1\\colon [0, 1] \\to \\Omega$が同じ始点$z_0$と終点$z_1$を持ち、連続写像$H\\colon [0, 1]^2 \\to \\Omega$が$H(t, 0) = \\gamma_0(t)$、$H(t, 1) = \\gamma_1(t)$、$H(0, s) = z_0$、$H(1, s) = z_1$を満たすときも、$\\int_{\\gamma_0} f(z)\\,dz = \\int_{\\gamma_1} f(z)\\,dz$が成り立つ。
> 3. **単連結領域**（simply connected domain）：領域$\\Omega$内の任意の連続な閉曲線$\\gamma\\colon [0, 1] \\to \\Omega$が$\\Omega$内で一点$c \\in \\Omega$（定数曲線$t \\mapsto c$）に自由ホモトープであるとき、$\\Omega$を**単連結領域**という。単連結領域$\\Omega$上の任意の正則関数$f$に対して、$\\Omega$内のすべての区分的$C^1$級閉曲線$\\gamma$上で$\\int_\\gamma f(z)\\,dz = 0$が成り立ち、したがって$\\Omega$上には$f$の原始関数$F$が存在する。

**証明.** **(1)および(2)** まず写像$H\\colon [0, 1]^2 \\to \\Omega$の像$K := H([0, 1]^2)$は、有界閉集合$[0, 1]^2$の連続像ゆえ$\\Omega$内のコンパクト集合である。したがって$K$と$\\mathbb{C} \\setminus \\Omega$の距離は正であり（もし$\\Omega = \\mathbb{C}$なら任意の$\\delta_0 > 0$をとれる、そうでなければ連続関数$z \\mapsto \\inf_{w \\in \\mathbb{C} \\setminus \\Omega}\\lvert z - w\\rvert$が$K$上で最小値$\\delta_0 > 0$をとる）、すべての点$z \\in K$に対して$D(z, \\delta_0) \\subset \\Omega$が成り立つ。

ここでの難所は、連続写像$H$しか仮定していないため、途中の中間曲線$t \\mapsto H(t, s)$が区分的$C^1$級とは限らず、そのままでは中間曲線に沿う線積分が定義されない点にある。そこで未定義の中間曲線の積分は使わず、$[0, 1]^2$を十分細かく格子分割して各小正方形の像を1つの開円板（星形領域）に閉じ込め、区分的$C^1$級である両端$\\gamma_0, \\gamma_1$の各小片だけを原始関数で線分に置き換えたうえで、途中は線分からなる折れ線どうしを比較して繋ごう。$H$はコンパクト集合$[0, 1]^2$上で連続ゆえ一様連続であるから、十分大きな自然数$N \\in \\mathbb{N}$を選べば、$\\lvert t - t'\\rvert \\le \\frac{1}{N}$かつ$\\lvert s - s'\\rvert \\le \\frac{1}{N}$なる任意の2点$(t, s), (t', s') \\in [0, 1]^2$に対して$\\lvert H(t, s) - H(t', s')\\rvert < \\delta_0$となる。格子点$t_j := \\frac{j}{N},\\ s_k := \\frac{k}{N}\\ (0 \\le j, k \\le N)$とおき、各格子点での像を$z_{j, k} := H(t_j, s_k)$と書く。

すると各小正方形$Q_{j, k} := [t_{j-1}, t_j] \\times [s_{k-1}, s_k]$の像$H(Q_{j, k})$は、その左下の点の像$z_{j-1, k-1}$を中心とする開円板$D_{j, k} := D(z_{j-1, k-1}, \\delta_0) \\subset \\Omega$に完全に含まれる。開円板$D_{j, k}$は凸ゆえ星形領域であるから、<!--ref:cauchy-integral#thm-7-2|定理 {n}.2-->[定理 7.2](#thm-7-2)<!--/ref--> (1)によって$D_{j, k}$上には$f$の原始関数$F_{j, k}$が存在する。これにより、同じ円板$D_{j, k}$内に含まれ始点と終点を共有する任意の2つの区分的$C^1$級曲線は、線積分の値が等しい。

まず各段$k \\in \\{0, 1, \\dots, N\\}$の横方向の折れ線$P_k := \\sum_{j=1}^N [z_{j-1, k}, z_{j, k}]$を考えよう。

- $k = 0$と$\\gamma_0$の比較：各区間$[t_{j-1}, t_j]$に沿う$\\gamma_0$の部分曲線$\\gamma_0|_{[t_{j-1}, t_j]}$と線分$[z_{j-1, 0}, z_{j, 0}]$はともに円板$D_{j, 1}$（$j=1,\\dots,N$）に含まれ、始点$z_{j-1, 0}$と終点$z_{j, 0}$を共有するため、<!--ref:cauchy-integral#lem-7-1|補題 {n}.1-->[補題 7.1](#lem-7-1)<!--/ref--> (2)を$F_{j, 1}$に適用して積分値が等しい。全区間を足し合わせれば$\\int_{\\gamma_0} f\\,dz = \\int_{P_0} f\\,dz$である。同様に$k = N$でも各小片が$D_{j, N}$に収まるため$\\int_{\\gamma_1} f\\,dz = \\int_{P_N} f\\,dz$である。
- $P_{k-1}$と$P_k$の比較：各$1 \\le k \\le N$、$1 \\le j \\le N$に対し、4頂点$z_{j-1, k-1}, z_{j, k-1}, z_{j, k}, z_{j-1, k}$を結ぶ閉折れ線$\\square_{j, k}$は$D_{j, k} \\subset \\Omega$に含まれるので、<!--ref:cauchy-integral#thm-7-2|定理 {n}.2-->[定理 7.2](#thm-7-2)<!--/ref--> (2)より$\\int_{\\square_{j, k}} f\\,dz = 0$である。ここで$j = 1, \\dots, N$について$\\sum_{j=1}^N \\int_{\\square_{j, k}} f\\,dz = 0$を足し合わせると、隣り合う正方形の内側の縦線分$[z_{j, k-1}, z_{j, k}]\\ (1 \\le j \\le N-1)$は逆向きに相殺し、

  $$
  \\begin{aligned}
  \\int_{P_{k-1}} f\\,dz - \\int_{P_k} f\\,dz
  + \\int_{[z_{N, k-1}, z_{N, k}]} f\\,dz - \\int_{[z_{0, k-1}, z_{0, k}]} f\\,dz = 0
  \\end{aligned}
  $$

  を得る。ここで(1)の閉曲線ホモトピーでは各整数$k \\in \\{0, 1, \\dots, N\\}$に対し$z_{0, k} = H(0, s_k) = H(1, s_k) = z_{N, k}$ゆえ両端の縦線分$[z_{N, k-1}, z_{N, k}]$と$[z_{0, k-1}, z_{0, k}]$が一致して相殺し、(2)の端点固定ホモトピーでは$z_{0, k-1} = z_{0, k} = z_0$かつ$z_{N, k-1} = z_{N, k} = z_1$ゆえ両端の縦線分は長さ$0$で積分が$0$になる。いずれの場合も$\\int_{P_{k-1}} f\\,dz = \\int_{P_k} f\\,dz$がすべての$1 \\le k \\le N$で成り立つ。

以上を$k = 1, \\dots, N$まで連鎖させれば、$\\int_{\\gamma_0} f\\,dz = \\int_{P_0} f\\,dz = \\int_{P_N} f\\,dz = \\int_{\\gamma_1} f\\,dz$が証明された。

**(3)** 定数曲線$\\gamma_1(t) = c$に対する積分は$\\gamma_1'(t) = 0$より$0$であるため、(1)から$\\Omega$内の任意の区分的$C^1$級閉曲線$\\gamma$について$\\int_\\gamma f(z)\\,dz = 0$が成り立つ。そこで基点$a \\in \\Omega$を固定し、任意の$z \\in \\Omega$に対して、<!--ref:complex-powers#lem-6-1|第{n}章 補題 {n}.1-->[第6章 補題 6.1](./ch06-holomorphic-and-complex-powers.md#lem-6-1)<!--/ref-->により$a$と$z$を結ぶ$\\Omega$内の折れ線（区分的$C^1$級曲線）$\\alpha_z$を選んで$F(z) := \\int_{\\alpha_z} f(w)\\,dw$と定義する。同じ2点を結ぶ別の区分的$C^1$級曲線$\\widetilde{\\alpha}_z$を選ぶと$\\alpha_z + (-\\widetilde{\\alpha}_z)$は区分的$C^1$級閉曲線ゆえ積分が$0$になり、$F(z)$の値は経路の選び方によらない。いま任意の点$z_0 \\in \\Omega$をとり、$D(z_0, r) \\subset \\Omega$となる半径$r > 0$を選ぶ。任意の$z \\in D(z_0, r)$に対し、$a$から$z_0$への曲線$\\alpha_{z_0}$の後ろに線分$[z_0, z] \\subset D(z_0, r) \\subset \\Omega$を継ぎ足した曲線$\\alpha_{z_0} + [z_0, z]$は$a$と$z$を結ぶ$\\Omega$内の区分的$C^1$級曲線であるから、経路独立性より$F(z) = \\int_{\\alpha_{z_0}} f(w)\\,dw + \\int_{[z_0, z]} f(w)\\,dw = F(z_0) + \\int_{[z_0, z]} f(w)\\,dw$、すなわち$F(z) - F(z_0) = \\int_{[z_0, z]} f(w)\\,dw$を得る。したがって<!--ref:cauchy-integral#thm-7-2|定理 {n}.2-->[定理 7.2](#thm-7-2)<!--/ref--> (1)の後半と全く同じ評価で$F'(z_0) = f(z_0)$がすべての$z_0 \\in \\Omega$について示される。$\\blacksquare$

ここで、<!--ref:cauchy-integral#thm-7-3|定理 {n}.3-->[定理 7.3](#thm-7-3)<!--/ref-->の仮定「変形全体が$f$の正則域$\\Omega$の**内部**に収まること」がなぜ絶対に欠かせないのかを、具体的な反例で確認しておこう。正則域が$\\Omega := \\mathbb{C} \\setminus \\{0\\}$である関数$f(z) = \\frac{1}{z}$と正の向きの単位円周$C(0, 1)$を考えると、<!--ref:cauchy-integral#lem-7-1|補題 {n}.1-->[補題 7.1](#lem-7-1)<!--/ref--> (3)から
$$
\\int_{C(0, 1)} \\frac{dz}{z} = 2\\pi i \\ne 0
$$
である。一方、中心を$z_0 = 2$に移した円周$C(2, 1)$は$0$を含まない凸円板$D(2, \\frac{3}{2}) \\subset \\Omega$に収まり、その円板の全体で$\\frac{1}{z}$が正則であるため、<!--ref:cauchy-integral#thm-7-2|定理 {n}.2-->[定理 7.2](#thm-7-2)<!--/ref--> (2)により$\\int_{C(2, 1)} \\frac{dz}{z} = 0$となる。もし$C(0, 1)$を$\\Omega = \\mathbb{C} \\setminus \\{0\\}$から出ることなく一点$1$へ、あるいは$C(2, 1)$へ連続変形できると仮定すると、<!--ref:cauchy-integral#thm-7-3|定理 {n}.3-->[定理 7.3](#thm-7-3)<!--/ref--> (1)から$2\\pi i = 0$となって矛盾が生じる。つまり、経路の連続変形で積分値の不変性が保証されるのは正則な領域の内側に限られ、特異点を跨いで積分路を変形したときには積分値が変わりうる（$\\frac{1}{z^2}$のように特異点$z = 0$を跨いでも積分値が$0$のまま変わらない例もあり、特異点を跨いだときの差を一般に決定するのが<!--ch:residues-->[第9章](./ch09-laurent-series-and-residues.md)<!--/ch-->の留数定理である）。

ここで<!--ref:complex-powers#thm-6-4|第{n}章 定理 {n}.4-->[第6章 定理 6.4](./ch06-holomorphic-and-complex-powers.md#thm-6-4)<!--/ref-->で予告していた「原点を含まない一般の単連結領域における複素対数の枝の構成」が、たった数行の系として完結する。

<a id="cor-7-1"></a>
> **系 7.1（単連結領域における複素対数の枝と複素べきの存在）**
> $\\Omega \\subset \\mathbb{C} \\setminus \\{0\\}$を原点を含まない単連結領域とする。点$z_0 \\in \\Omega$と$e^{w_0} = z_0$を満たす$w_0 \\in \\mathbb{C}$を1つ選んで固定するとき、$\\Omega$上にただ1つの正則な複素対数の枝$g\\colon \\Omega \\to \\mathbb{C}$であって$g(z_0) = w_0$を満たすものが存在し、
>
> $$
> g(z) = w_0 + \\int_{z_0}^z \\frac{dw}{w}
> $$
>
> で与えられる（積分は$z_0$から$z$への$\\Omega$内の任意の区分的$C^1$級曲線に沿う線積分）。したがって任意の複素数$s \\in \\mathbb{C}$に対して$\\Omega$上で正則な複素べき$z^s = \\exp(s g(z))$が定まる。

**証明.** 関数$f(w) := \\frac{1}{w}$は$\\Omega \\subset \\mathbb{C} \\setminus \\{0\\}$上で正則であるから、<!--ref:cauchy-integral#thm-7-3|定理 {n}.3-->[定理 7.3](#thm-7-3)<!--/ref--> (3)によって$g(z) := w_0 + \\int_{z_0}^z \\frac{dw}{w}$は経路に依らずに定まり、$\\Omega$上で正則で$g'(z) = \\frac{1}{z}$および$g(z_0) = w_0$を満たす。ここで関数$h(z) := z \\exp\\bigl(-g(z)\\bigr)$を微分すると、
$$
\\begin{aligned}
h'(z)
&= \\exp\\bigl(-g(z)\\bigr) + z\\bigl(-g'(z)\\bigr)\\exp\\bigl(-g(z)\\bigr) \\\\
&= \\exp\\bigl(-g(z)\\bigr)\\left(1 - z\\cdot\\frac{1}{z}\\right) = 0
\\end{aligned}
$$
となる。<!--ref:complex-powers#prop-6-1|第{n}章 命題 {n}.1-->[第6章 命題 6.1](./ch06-holomorphic-and-complex-powers.md#prop-6-1)<!--/ref--> (1)より$h$は$\\Omega$上で定数であり、$h(z) = h(z_0) = z_0 e^{-w_0} = 1$、すなわち$\\exp(g(z)) = z$がすべての$z \\in \\Omega$で成り立つ。一意性は<!--ref:complex-powers#thm-6-4|第{n}章 定理 {n}.4-->[第6章 定理 6.4](./ch06-holomorphic-and-complex-powers.md#thm-6-4)<!--/ref--> (2)と$g(z_0) = w_0$から従う。$\\blacksquare$

::: tip ここを覚えておこう（後の章への伏線）：本書を貫く3つの積分路——長方形路・鍵穴路・ハンケル路
<!--ref:cauchy-integral#thm-7-3|定理 {n}.3-->[定理 7.3](#thm-7-3)<!--/ref-->が保証する「被積分関数が正則な開集合の内部で、閉曲線を保ったまま（あるいは開いた曲線なら端点を固定して）連続変形する限り積分値は変わらない」という原理は、本書でこれから登場するほぼすべての複素積分の計算を支えます。とくに次の**3つの標準的な積分路**は、あとの章で何度も主役になるため、いま名前のイメージを掴んでおきましょう。

1. **長方形周回路（rectangle contour）**

   実軸の区間$[-R, R]$と高さ$y$の対応する線分を2本の垂直辺で結んだ長方形（あるいは垂直帯$\\sigma_1 \\le \\operatorname{Re}(s) \\le \\sigma_2$の左右2本の垂直線分を2本の水平辺で結んだ長方形）です。<!--ch:improper-schwartz-->[第19章](./ch19-improper-integrals-and-schwartz-space.md)<!--/ch-->のガウス自己双対性（<!--ex:cauchy-integral#exr-7-1|問題 {n}.1-->[問題 7.1](../exercises/ex07.md#exr-7-1)<!--/ex-->で先取りします）や<!--ch:explicit-formula-->[第27章](./ch27-explicit-formula-and-spectrum.md)<!--/ch-->の明示公式では、辺上に特異点がない長方形周回路をとり、内部で正則ならば積分が$0$になること、また内部に有限個の極を持ち、それらを除いて正則な場合は、正の向きの周回積分は$2\\pi i$と留数和の積になること（<!--ch:residues-->[第9章](./ch09-laurent-series-and-residues.md)<!--/ch-->の留数定理で証明します）を使って、上下または左右の辺を無限遠へ飛ばして積分路を平行移動します。
2. **鍵穴周回路（keyhole contour）**

   本書の主値$\\operatorname{Log} z$は負の実軸および$0$すなわち$(-\\infty, 0]$を除いたスリット平面上で定義されます。こうした主値$\\operatorname{Log} z$や分岐切断を持つ複素べきを扱うとき、切断をわずかに避ける上下2本の線分を、原点周りの小円弧（半径$\\varepsilon$）と大円弧（半径$R$）で繋いだ「鍵穴型」の閉曲線をとります。たとえば$(-\\infty, 0]$を切断とするスリット平面内で、反時計回りに大円弧を回り、負の実軸の上側を原点側へ進み、小円弧を時計回りに回って下側を遠方へ戻ると、閉曲線全体が切断と交わらず正則な領域内に収まります。その後、2本の線分を切断へ近づける極限をとることで、逆向きに走る上下の積分の和から境界値の差（主値$\\operatorname{Log} z$なら負の実軸上で上岸の極限値$-$下岸の極限値$= 2\\pi i$）を取り出せるため、<!--ch:residues-->[第9章](./ch09-laurent-series-and-residues.md)<!--/ch-->のオイラーの反射積分などで活躍します（これに対し次のハンケル路では<!--ref:residues#sec-9-4|第{n}章 §{n}.4-->[第9章 §9.4](./ch09-laurent-series-and-residues.md#sec-9-4)<!--/ref-->や<!--ch:continuation-->[第13章](./ch13-hankel-continuation-and-trivial-zeros.md)<!--/ch-->のように切断を正の実軸$[0, +\\infty)$へ移し、上岸$\\arg z = 0$と下岸$\\arg z = 2\\pi$の位相差を取り出します）。
3. **ハンケル路（Hankel contour）**

   19世紀の数学者**ヘルマン・ハンケル**（Hermann Hankel）に名をちなむ、主値$\\operatorname{Log} z$の切断$(-\\infty, 0]$とは区別して正の実軸$[0, +\\infty)$に切断を入れた領域で、$+\\infty$側から正の実軸の上側を原点付近へ進み、原点周りを小さな半径$r$の円弧で反時計回りに回って正の実軸の下側を再び$+\\infty$側へ戻る**開いた積分路**$\\mathcal{H}$です。これは<!--ch:continuation-->[第13章](./ch13-hankel-continuation-and-trivial-zeros.md)<!--/ch-->でリーマンゼータ関数$\\zeta(s)$を$s = 1$の壁を越えて全平面へ解析接続し、さらに<!--ch:riemann-1859..riemann-prime-formula-->[第28章](./ch28-reading-riemann-1859.md)〜[第29章](./ch29-riemann-explicit-formula-and-gram-series.md)<!--/ch-->でリーマンの1859年論文を読み解く際の決定的な道具になります。

   ハンケル路は閉路や有限長方形ではなく無限長の開路であり、厳密にはまず$0 < r < R$で打ち切り、正の実軸の上側と下側に遠方端点を固定した**打ち切り開路**として扱います。被積分関数が正則な開集合（切断$[0, +\\infty)$と他の特異点を除いた領域）の中で端点を固定して連続変形すれば、<!--ref:cauchy-integral#thm-7-3|定理 {n}.3-->[定理 7.3](#thm-7-3)<!--/ref--> (2)により半径$r$を変えても打ち切り開路の積分値は不変に保たれます。そのうえで$R \\to +\\infty$の極限の存在や無限遠での挙動は、被積分関数の減衰評価によって別途正当化します。
:::

<a id="fig-07-01"></a>
::: figure fig-07-01 対話型図解 7.1：正則な領域内での積分路の連続変形
複素平面上に特異点（極）や分岐切断を配置し、積分路$\\gamma$の制御点をドラッグして正則な領域内にとどめたまま、閉路または端点を固定した開路として連続変形しながら、線積分$\\int_\\gamma f(z)\\,dz$の数値近似（実部・虚部）が数値誤差の範囲内で不変に保たれる様子を実験的に観察できる図解。あわせて、閉曲線である長方形路・鍵穴路と、打ち切り開路として扱うハンケル路の形状プリセットを比較できる（表示される積分値は数値求積による近似実験であり、数学的証明は<!--ref:cauchy-integral#thm-7-2|定理 {n}.2-->[定理 7.2](#thm-7-2)<!--/ref-->および<!--ref:cauchy-integral#thm-7-3|定理 {n}.3-->[定理 7.3](#thm-7-3)<!--/ref-->による）。
:::

---

<a id="sec-7-3"></a>
## §7.3 コーシーの積分公式——境界の1周が内部のすべての値を決定する

::: prereq
### 補題 7.1（円周上のべき積分と項別積分） | <!--ref:cauchy-integral#lem-7-1|第{n}章 §{n}.1 補題 {n}.1-->[第7章 §7.1 補題 7.1](#lem-7-1)<!--/ref-->
$\\int_{C(z_0, r)}(z - z_0)^{-1}\\,dz = 2\\pi i$、および一様収束関数列の項別積分。

### 定理 7.2（星形領域におけるコーシーの積分定理） | <!--ref:cauchy-integral#thm-7-2|第{n}章 §{n}.2 定理 {n}.2-->[第7章 §7.2 定理 7.2](#thm-7-2)<!--/ref-->
1点例外を含む星形領域上のコーシーの積分定理。
:::

コーシーの積分定理が「星形領域や単連結領域の中で閉曲線を一周すると$0$になる」定理だとすれば、次の**コーシーの積分公式**は**「閉円板が定義域に含まれるとき、その境界円周を一周する値を知るだけで、内側の任意の点の値が完全に再現できてしまう」**という魔法のような再現公式である。ここから、正則関数の「無限回微分可能性」「べき級数展開可能性」「一致の定理」が怒涛のように流れ出す。

なぜ境界の一周だけで内側の値$f(z)$が決まるのか、仕組みを見ておこう。$w \\ne z$に対して被積分関数を

$$
\\frac{f(w)}{w - z} = \\frac{f(z)}{w - z} + \\frac{f(w) - f(z)}{w - z}
$$

と分解すると、第2項の差分商は$w \\to z$で$f'(z)$に収束して$w = z$まで連続に延ばせるため周回積分が消え、第1項$\\frac{f(z)}{w - z}$の積分$2\\pi i\\,f(z)$だけがそのまま残る。幾何学的にも、$\\frac{f(w)}{w - z}$は$w = z$を除いた円板内で正則ゆえ、積分路を境界円周$C(z_0, r)$から点$z$を囲む微小な円$C(z, \\varepsilon)$へ連続変形しても積分値は変わらず<!--mn:mn-7-4-->、微小円上では$f(w) \\approx f(z)$とみなせるため、$\\frac{1}{2\\pi i}\\int_{C(z, \\varepsilon)}\\frac{f(w)}{w - z}\\,dw$が$f(z)$そのものを取り出すのである。たとえば$f(w) = w^2$、$z_0 = 0$、$\\lvert a\\rvert < r$に対して実際に$w^2$を$w - a$で割り進めると

$$
\\frac{w^2}{w - a} = w + a + \\frac{a^2}{w - a}
$$

となり、$w$と$a$の円周積分は$0$、最後の項の周回積分は$2\\pi i\\,a^2$となるため、確かに$\\frac{1}{2\\pi i}\\int_{C(0, r)}\\frac{w^2}{w - a}\\,dw = a^2$が再現される。実数の世界では境界の2点$f(a), f(b)$の値だけから区間$(a, b)$の内部の値は決まらないことを思えば、正則性が持つ驚異的な硬直性が際立つ。

::: margin mn-7-4 | 直感の補足 | 積分路を境界円周$C(z_0, r)$から点$z$を囲む微小な円$C(z, \\varepsilon)$へ連続変形しても積分値は変わらず
この「境界から内部への再構成核」$\\frac{1}{w - z}$は、正則関数に対する一種の**光学的拡大鏡**として働きます。

下の証明では$\\frac{f(w) - f(z)}{w - z}$の$w = z$における穴を連続性で塞ぎ、1点例外版グルサの補題（<!--ref:cauchy-integral#thm-7-1|定理 {n}.1-->[定理 7.1](#thm-7-1)<!--/ref--> (2)）に基づく<!--ref:cauchy-integral#thm-7-2|定理 {n}.2-->[定理 7.2](#thm-7-2)<!--/ref--> (2)を直接適用してこの再現公式を一撃で導きます。
:::

<a id="thm-7-4"></a>
> **定理 7.4（コーシーの積分公式）**
> 開集合$\\Omega \\subset \\mathbb{C}$上で正則な関数$f\\colon \\Omega \\to \\mathbb{C}$と、閉円板$\\overline{D(z_0, r)} \\subset \\Omega$（$r > 0$）をとる。このとき開円板内部の任意の点$z \\in D(z_0, r)$に対して、**コーシーの積分公式**（Cauchy's integral formula）
>
> $$
> f(z) = \\frac{1}{2\\pi i}\\int_{C(z_0, r)} \\frac{f(w)}{w - z}\\,dw
> $$
>
> が成り立つ（$C(z_0, r)$は正の向きの円周）。とくに$z = z_0$とおけば**平均値の性質**<!--mn:mn-7-5-->（mean value property）
>
> $$
> f(z_0) = \\frac{1}{2\\pi}\\int_0^{2\\pi} f\\bigl(z_0 + re^{i\\theta}\\bigr)\\,d\\theta
> $$
>
> が得られる。
>
> ::: margin mn-7-5 | 幾何的・物理的意味 | 平均値の性質
> $z_0$での値$f(z_0)$が、周囲のどんな円周上の値の単純平均にも等しいという性質です。実部$\\operatorname{Re}(f)$と虚部$\\operatorname{Im}(f)$はそれぞれ2次元調和関数であり、定常状態の温度分布や、小さい傾きで線形近似した張りつめた膜の高さのように「周りに比べ真ん中だけが飛び抜けて高い・低い山や谷」を作れません。この性質が次章の最大値の原理に直結します。
> :::

**証明.** 点$z \\in D(z_0, r)$を固定する。$\\overline{D(z_0, r)}$はコンパクト集合であり$\\Omega$は開集合であるから、ある$R > r$が存在して$D(z_0, R) \\subset \\Omega$となる。そこで補助関数$g\\colon D(z_0, R) \\to \\mathbb{C}$を
$$
g(w) := \\begin{cases} \\dfrac{f(w) - f(z)}{w - z} & (w \\ne z), \\\\[1ex] f'(z) & (w = z) \\end{cases}
$$
と定義しよう。すると$g$は$D(z_0, R) \\setminus \\{z\\}$上で商の法則により正則であり、さらに$f$の点$z$での複素微分可能性$\\lim_{w \\to z}\\frac{f(w) - f(z)}{w - z} = f'(z)$により点$z$でも連続である。すなわち$g$は**1点$z$を除いて正則かつ$D(z_0, R)$全体で連続**である！

開円板$D(z_0, R)$は星形領域であるから、1点例外版グルサの補題に基づく<!--ref:cauchy-integral#thm-7-2|定理 {n}.2-->[定理 7.2](#thm-7-2)<!--/ref--> (2)を$D(z_0, R)$上の$g$と閉曲線$C(z_0, r) \\subset D(z_0, R)$に適用すると、
$$
\\begin{aligned}
0 = \\int_{C(z_0, r)} g(w)\\,dw
&= \\int_{C(z_0, r)} \\frac{f(w)}{w - z}\\,dw - f(z)\\int_{C(z_0, r)} \\frac{dw}{w - z}
\\end{aligned}
$$
を得る。ここで$\\int_{C(z_0, r)} \\frac{dw}{w - z}$を計算しよう。$z \\in D(z_0, r)$なので、$\\lvert w - z_0\\rvert = r$上では$\\left\\lvert \\frac{z - z_0}{w - z_0}\\right\\rvert = \\frac{\\lvert z - z_0\\rvert}{r} < 1$ゆえ等比級数
$$
\\frac{1}{w - z} = \\frac{1}{(w - z_0)\\left(1 - \\frac{z - z_0}{w - z_0}\\right)} = \\sum_{n=0}^\\infty \\frac{(z - z_0)^n}{(w - z_0)^{n+1}}
$$
が$w \\in C(z_0, r)$上で一様に収束する！ したがって<!--ref:cauchy-integral#lem-7-1|補題 {n}.1-->[補題 7.1](#lem-7-1)<!--/ref--> (4)の項別積分と(3)の円周上のべき積分により、
$$
\\int_{C(z_0, r)} \\frac{dw}{w - z} = \\sum_{n=0}^\\infty (z - z_0)^n \\int_{C(z_0, r)} \\frac{dw}{(w - z_0)^{n+1}} = 2\\pi i
$$
となる。これを上の式に代入すれば$2\\pi i f(z) = \\int_{C(z_0, r)} \\frac{f(w)}{w - z}\\,dw$が得られる。$z = z_0$とおき$w = z_0 + re^{i\\theta},\\ dw = ire^{i\\theta}\\,d\\theta$を代入すれば平均値の性質も直ちに従う。$\\blacksquare$

---

<a id="sec-7-4"></a>
## §7.4 正則関数のべき級数展開とリウヴィルの定理——開集合の各点で1回複素微分できれば無限回微分できる

::: prereq
### 命題 6.1（導関数が零の正則関数と定数判定） | <!--ref:complex-powers#prop-6-1|第{n}章 §{n}.2 命題 {n}.1-->[第6章 §6.2 命題 6.1](./ch06-holomorphic-and-complex-powers.md#prop-6-1)<!--/ref-->
領域上で$f' \\equiv 0$となる正則関数が定数関数に限ること。

### 定理 6.3（べき級数の正則性と項別微分） | <!--ref:complex-powers#thm-6-3|第{n}章 §{n}.3 定理 {n}.3-->[第6章 §6.3 定理 6.3](./ch06-holomorphic-and-complex-powers.md#thm-6-3)<!--/ref-->
収束べき級数が収束円板内で無限回複素微分可能であり、係数が$c_n = \\frac{f^{(n)}(z_0)}{n!}$に一致すること。

### 補題 7.1（複素線積分の基本性質・ML評価） | <!--ref:cauchy-integral#lem-7-1|第{n}章 §{n}.1 補題 {n}.1-->[第7章 §7.1 補題 7.1](#lem-7-1)<!--/ref-->
パラメータ付け替え不変性、ML評価、および一様収束関数列の項別積分。

### 定理 7.3（周回路の連続変形定理） | <!--ref:cauchy-integral#thm-7-3|第{n}章 §{n}.2 定理 {n}.3-->[第7章 §7.2 定理 7.3](#thm-7-3)<!--/ref-->
正則な開集合内での閉曲線の自由ホモトピーによる積分値の不変性。

### 定理 7.4（コーシーの積分公式） | <!--ref:cauchy-integral#thm-7-4|第{n}章 §{n}.3 定理 {n}.4-->[第7章 §7.3 定理 7.4](#thm-7-4)<!--/ref-->
閉円板$\\overline{D(z_0, r)} \\subset \\Omega$の内部の値を境界円周上の積分で表す公式。
:::

いまの証明の最後の等比級数展開を$\\frac{1}{w - z}$だけでなく$\\frac{f(w)}{w - z}$全体に適用すれば、**「開集合の各点でたった1回複素微分可能な（すなわち正則な）関数は、実は自動的に局所的なべき級数で表され（解析的であり）、したがって無限回複素微分可能である」**という複素解析最大の奇跡が証明される。実解析の世界では開区間の各点で$1$回微分可能でも$2$回微分できない関数が山ほどあることを思えば<!--mn:mn-7-6-->、これは驚異的な飛躍である。

::: margin mn-7-6 | 実解析との決定的違い | 開区間の各点で$1$回微分可能でも$2$回微分できない関数が山ほどあることを思えば
たとえば実関数$f(x) = x\\lvert x\\rvert$は$\\mathbb{R}$全体で連続的微分可能（$f'(x) = 2\\lvert x\\rvert$）ですが、導関数$f'$が原点$x = 0$で角を作って折れているため$2$回微分できません。

これに対し複素平面の開集合上で$1$回微分可能であることは「縦横どの向きから近づいても同じ複素倍率で拡大・回転する」という2次元的な制約を全近傍で課すため、コーシーの積分公式の滑らかな核$\\frac{1}{w-z}$を通じて任意の階数の導関数が自動的に生み出されます。
:::

<a id="thm-7-5"></a>
> **定理 7.5（正則関数の解析性・高階導関数の積分公式・コーシーの評価式）**
> 開集合$\\Omega \\subset \\mathbb{C}$上で正則な関数$f\\colon \\Omega \\to \\mathbb{C}$と、$D(z_0, R) \\subset \\Omega$（$R > 0$）を満たす任意の開円板をとる。
>
> 1. **べき級数展開可能性（解析性、analyticity）**：$f$は$D(z_0, R)$全体において収束するべき級数
>
>    $$
>    f(z) = \\sum_{n=0}^\\infty c_n(z - z_0)^n \\qquad \\bigl(z \\in D(z_0, R)\\bigr)
>    $$
>
>    として一意に表される。したがって$f$は$\\Omega$上で無限回複素微分可能であり、すべての導関数$f^{(n)}$もまた$\\Omega$上で正則である。
> 2. **高階導関数の積分公式**：任意の$0 < r < R$（したがって$\\overline{D(z_0, r)} \\subset D(z_0, R) \\subset \\Omega$）と非負整数$n \\in \\mathbb{Z}_{\\ge 0}$に対して、
>
>    $$
>    c_n = \\frac{f^{(n)}(z_0)}{n!} = \\frac{1}{2\\pi i}\\int_{C(z_0, r)} \\frac{f(w)}{(w - z_0)^{n+1}}\\,dw.
>    $$
>
>    さらに円周内の任意の点$z \\in D(z_0, r)$に対しても$f^{(n)}(z) = \\frac{n!}{2\\pi i}\\int_{C(z_0, r)} \\frac{f(w)}{(w - z)^{n+1}}\\,dw$が成り立つ。
> 3. **コーシーの評価式**（Cauchy's estimate）：$M(r) := \\sup_{\\lvert w - z_0\\rvert = r}\\lvert f(w)\\rvert$とおくと、すべての$n \\in \\mathbb{Z}_{\\ge 0}$に対して
>
>    $$
>    \\lvert f^{(n)}(z_0)\\rvert \\le \\frac{n!\\, M(r)}{r^n}.
>    $$

**証明.** **(1)および(2)** まず任意の$r \\in (0, R)$をとると$\\overline{D(z_0, r)} \\subset D(z_0, R) \\subset \\Omega$である。点$z \\in D(z_0, r)$を固定し、$\\rho := \\lvert z - z_0\\rvert < r$とおく。円周$w \\in C(z_0, r)$上の点に対しては$\\left\\lvert \\frac{z - z_0}{w - z_0}\\right\\rvert = \\frac{\\rho}{r} < 1$であり、また連続関数$f$はコンパクト集合$C(z_0, r)$上で有界ゆえ$M(r) := \\sup_{\\lvert w - z_0\\rvert = r}\\lvert f(w)\\rvert < \\infty$である。したがって
$$
\\begin{aligned}
\\frac{f(w)}{w - z}
&= \\frac{f(w)}{w - z_0}\\cdot\\frac{1}{1 - \\frac{z - z_0}{w - z_0}} \\\\
&= \\sum_{n=0}^\\infty \\frac{f(w)}{(w - z_0)^{n+1}}(z - z_0)^n
\\end{aligned}
$$
の各項の大きさは$\\frac{M(r)}{r}\\left(\\frac{\\rho}{r}\\right)^n$で抑えられ、この右辺の和は$\\frac{\\rho}{r} < 1$より収束するから、上の級数は$w \\in C(z_0, r)$に関して一様に収束する。よって<!--ref:cauchy-integral#thm-7-4|定理 {n}.4-->[定理 7.4](#thm-7-4)<!--/ref-->（コーシーの積分公式）と<!--ref:cauchy-integral#lem-7-1|補題 {n}.1-->[補題 7.1](#lem-7-1)<!--/ref--> (4)の項別積分により、
$$
\\begin{aligned}
f(z)
&= \\frac{1}{2\\pi i}\\int_{C(z_0, r)} \\frac{f(w)}{w - z}\\,dw \\\\
&= \\sum_{n=0}^\\infty \\left(\\frac{1}{2\\pi i}\\int_{C(z_0, r)} \\frac{f(w)}{(w - z_0)^{n+1}}\\,dw\\right)(z - z_0)^n
\\end{aligned}
$$
を得る。ここで括弧内の係数$c_n(r) := \\frac{1}{2\\pi i}\\int_{C(z_0, r)} \\frac{f(w)}{(w - z_0)^{n+1}}\\,dw$は$z$に依存しない。しかも<!--ref:complex-powers#thm-6-3|第{n}章 定理 {n}.3-->[第6章 定理 6.3](./ch06-holomorphic-and-complex-powers.md#thm-6-3)<!--/ref--> (3)によって$D(z_0, r)$上で収束するこのべき級数の係数は$c_n(r) = \\frac{f^{(n)}(z_0)}{n!}$に一意に定まり、実は$r$の選び方にも依存しないことが直ちに分かる。したがってべき級数$\\sum_{n=0}^\\infty c_n(z - z_0)^n$（$c_n := \\frac{f^{(n)}(z_0)}{n!}$）は、$0 < r < R$を満たすすべての開円板$D(z_0, r)$の和集合$D(z_0, R) = \\bigcup_{0 < r < R} D(z_0, r)$全体で収束して$f(z)$に一意に一致する。また開集合$\\Omega$の任意の点$z_0 \\in \\Omega$に対してある$R > 0$で$D(z_0, R) \\subset \\Omega$がとれ、<!--ref:complex-powers#thm-6-3|第{n}章 定理 {n}.3-->[第6章 定理 6.3](./ch06-holomorphic-and-complex-powers.md#thm-6-3)<!--/ref--> (3)により$f$は$D(z_0, R)$上で無限回複素微分可能かつすべての導関数$f^{(n)}$も正則であるから、中心$z_0 \\in \\Omega$の任意性によって$f$は$\\Omega$全体で無限回複素微分可能であり、すべての導関数$f^{(n)}$もまた$\\Omega$上で正則である。

また$z \\in D(z_0, r)$に対する$f^{(n)}(z)$の公式については、$\\varepsilon := \\frac{r - \\lvert z - z_0\\rvert}{2} > 0$とおく。円周$C(z, \\varepsilon)$と$C(z_0, r)$のパラメータ区間$[0, 2\\pi]$を線形な$C^1$級全単射$t \\mapsto 2\\pi t$で$[0, 1]$へ再パラメータ化しておけば（<!--ref:cauchy-integral#lem-7-1|補題 {n}.1-->[補題 7.1](#lem-7-1)<!--/ref--> (1)により線積分の値は変わらない）、2つの円周を結ぶ連続な自由ホモトピー$H\\colon [0, 1] \\times [0, 1] \\to \\mathbb{C}$を$H(t, s) := (1-s)(z + \\varepsilon e^{2\\pi i t}) + s(z_0 + r e^{2\\pi i t})\\ (t, s \\in [0, 1])$と定義できる。この像はすべて$\\overline{D(z_0, r)} \\subset \\Omega$に収まり、しかも$H(t, s) - z = \\bigl((1-s)\\varepsilon + sr\\bigr)e^{2\\pi i t} + s(z_0 - z)$であるから、三角不等式より
$$
\\lvert H(t, s) - z\\rvert \\ge (1-s)\\varepsilon + sr - s\\lvert z - z_0\\rvert = (1-s)\\varepsilon + 2s\\varepsilon \\ge \\varepsilon > 0
$$
がすべての$(t, s) \\in [0, 1]^2$で成り立つ。したがって$H([0, 1]^2) \\subset \\Omega \\setminus \\{z\\}$であり、被積分関数$w \\mapsto \\frac{f(w)}{(w - z)^{n+1}}$は$\\Omega \\setminus \\{z\\}$上で正則であるから、<!--ref:cauchy-integral#thm-7-3|定理 {n}.3-->[定理 7.3](#thm-7-3)<!--/ref--> (1)により積分路を$C(z_0, r)$から$C(z, \\varepsilon)$へ移して、上の$z_0 \\mapsto z$の場合を適用すれば直ちに$f^{(n)}(z) = \\frac{n!}{2\\pi i}\\int_{C(z_0, r)}\\frac{f(w)}{(w - z)^{n+1}}\\,dw$が得られる。

**(3)** (2)の式に<!--ref:cauchy-integral#lem-7-1|補題 {n}.1-->[補題 7.1](#lem-7-1)<!--/ref--> (4)のML評価を適用する。円周$C(z_0, r)$上で$\\left\\lvert \\frac{f(w)}{(w - z_0)^{n+1}}\\right\\rvert \\le \\frac{M(r)}{r^{n+1}}$であり、弧長は$L(C(z_0, r)) = 2\\pi r$であるから、
$$
\\lvert f^{(n)}(z_0)\\rvert \\le \\frac{n!}{2\\pi}\\cdot \\frac{M(r)}{r^{n+1}}\\cdot 2\\pi r = \\frac{n!\\,M(r)}{r^n}
$$
が証明された。$\\blacksquare$

コーシーの評価式を$n = 1$として使うと、フランスの数学者**ジョゼフ・リウヴィル**（Joseph Liouville）による驚くべき定理——$\\sin x$や$\\cos x$のように実軸上では有界だった関数も複素平面全体では決して有界ではいられない（定数でない限り、絶対値がいくらでも大きくなる）——が一瞬で導かれる<!--mn:mn-7-7-->。

::: margin mn-7-7 | 具体例での確認 | $\\sin x$や$\\cos x$のように実軸上では有界だった関数も複素平面全体では決して有界ではいられない
実際に実軸上で$\\lvert \\sin x\\rvert \\le 1$と有界な$\\sin z$を虚軸$z = iy$に沿って動かすと、$\\sin(iy) = i\\sinh y = i\\frac{e^y - e^{-y}}{2}$となり、$\\lvert y\\rvert \\to \\infty$で指数関数的に無限大へ発散します。

コーシーの評価式$\\lvert f'(z_0)\\rvert \\le \\frac{M(r)}{r}$は、「大きな円周で値の振れ幅$M(r)$が一定以下に抑えられるほど、中心の傾き$f'(z_0)$も強制的に平らになる」という遠隔からの拘束を表しています。
:::

<a id="cor-7-2"></a>
> **系 7.2（リウヴィルの定理）**
> 複素平面$\\mathbb{C}$全体で有界な整関数は定数関数に限る。すなわち、整関数$f\\colon \\mathbb{C} \\to \\mathbb{C}$に対して定数$M > 0$が存在してすべての$z \\in \\mathbb{C}$で$\\lvert f(z)\\rvert \\le M$が成り立つならば、$f$は定数である。

**証明.** 任意の点$z_0 \\in \\mathbb{C}$を固定する。$f$は整関数ゆえ任意の半径$r > 0$に対して$\\overline{D(z_0, r)} \\subset \\mathbb{C}$上で<!--ref:cauchy-integral#thm-7-5|定理 {n}.5-->[定理 7.5](#thm-7-5)<!--/ref--> (3)（$n = 1$）を適用でき、
$$
\\lvert f'(z_0)\\rvert \\le \\frac{M}{r}
$$
を得る。$r \\to +\\infty$とすれば右辺は$0$に収束するため$f'(z_0) = 0$である。$z_0 \\in \\mathbb{C}$は任意であり、$\\mathbb{C}$は領域であるため、<!--ref:complex-powers#prop-6-1|第{n}章 命題 {n}.1-->[第6章 命題 6.1](./ch06-holomorphic-and-complex-powers.md#prop-6-1)<!--/ref--> (1)により$f$は$\\mathbb{C}$上で定数関数である。$\\blacksquare$


これで、<!--ref:complex-powers#thm-6-3|第{n}章 定理 {n}.3-->[第6章 定理 6.3](./ch06-holomorphic-and-complex-powers.md#thm-6-3)<!--/ref-->の「べき級数$\\implies$正則」と<!--ref:cauchy-integral#thm-7-5|定理 {n}.5-->[定理 7.5](#thm-7-5)<!--/ref-->の「正則$\\implies$局所べき級数展開可能」がつながり、「開集合上で1回複素微分可能であること」と「各点の周りで収束べき級数に展開できること」が完全に等価であると確かめられた。

この仕組みを具体例$f(z) = \\frac{1}{1 - z}$（正則域$\\mathbb{C} \\setminus \\{1\\}$）で見直してみよう。中心を$z_0 = 0$にとると特異点$z = 1$までの距離が$1$なので、展開$\\frac{1}{1-z} = \\sum_{n=0}^\\infty z^n$は開円板$D(0, 1)$上でのみ収束して止まる。そこで$D(0, 1)$の内部に新しい中心$z_1 = -\\frac{1}{2}$を選び、$z + \\frac{1}{2}$のべきで展開し直すと、特異点$1$までの距離は$\\frac{3}{2}$になり、

$$
\\begin{aligned}
\\frac{1}{1 - z}
&= \\frac{1}{\\frac{3}{2} - \\left(z + \\frac{1}{2}\\right)} \\\\
&= \\frac{2}{3}\\sum_{n=0}^\\infty \\left(\\frac{2}{3}\\right)^n \\left(z + \\frac{1}{2}\\right)^n
\\end{aligned}
$$

は収束半径$\\frac{3}{2}$の開円板$D\\!\\left(-\\frac{1}{2}, \\frac{3}{2}\\right)$まで収束し、共通域$D(0, 1) \\cap D\\!\\left(-\\frac{1}{2}, \\frac{3}{2}\\right) = D(0, 1)$では元の級数と同じ$\\frac{1}{1 - z}$に一致する。実際、元の円板の外側にある点$z = -\\frac{3}{2}$をとると、$\\lvert z\\rvert = \\frac{3}{2} > 1$ゆえ元の級数$\\sum_{n=0}^\\infty \\left(-\\frac{3}{2}\\right)^n$は発散する一方、新中心からの距離は$\\left\\lvert -\\frac{3}{2} + \\frac{1}{2}\\right\\rvert = 1 < \\frac{3}{2}$で新円板に収まるため新級数は$\\frac{2}{3}\\sum_{n=0}^\\infty \\left(-\\frac{2}{3}\\right)^n = \\frac{2/3}{1 + 2/3} = \\frac{2}{5}$に収束し、大域的な式から直接計算した$f\\!\\left(-\\frac{3}{2}\\right) = \\frac{1}{1 - (-3/2)} = \\frac{2}{5}$とも両方の観点から一致が確認できる。もっとも、この例では最初から$\\mathbb{C} \\setminus \\{1\\}$上の式$\\frac{1}{1 - z}$が見えていたが、$\\operatorname{Re}(s) > 1$の級数$\\sum_{n=1}^\\infty n^{-s}$しか手元にない場面では、「元の収束域を越えた領域へ正則な**延長が存在するか**」と「異なる式や円板から延ばした2つの正則関数が**共通の連結領域上で必ず一致するか（一意性）**」を明確に区別して示さなければならない。続く<!--ch:identity-continuation-->[第8章](./ch08-identity-theorem-and-zeta-extension.md)<!--/ch-->では、共通連結領域での一意性を保証する**一致の定理**と、延長の存在を支える**パラメータ付き広義積分の正則性**を順に確立し、リーマンゼータ関数$\\zeta(s)$を$s = 1$の壁を越えて右半平面$\\operatorname{Re}(s) > 0$（$s = 1$を除く）へただ一通りに解析接続する。

---

<a id="sec-7-5"></a>
## §7.5 演習問題

---

<a id="col-07-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――コーシーの「積分路の自由」（1825年）とグルサの純化（1900年）
#### 1. 形式的な複素置換から生まれたコーシーの積分定理（1825年）

18世紀のオイラーや19世紀初頭のラプラスは、実数の難しい定積分を計算するとき、積分変数へ複素数や虚数を形式的に代入して実部・虚部を見比べるという大胆な計算を行っていた。現代の感覚でその雰囲気を例えるなら、<!--ex:cauchy-integral#exr-7-1|問題 {n}.1-->[問題 7.1](../exercises/ex07.md#exr-7-1)<!--/ex-->で扱う複素ガウス積分$\\int_{-\\infty}^\\infty e^{-\\pi(x+iy)^2}\\,dx = \\int_{-\\infty}^\\infty e^{-\\pi x^2}\\,dx$のような「積分変数の平行移動」が分かりやすい例にあたる（これは現代の説明であり、オイラーやラプラス本人が同じ例を用いたという意味ではない）。当時はこうした変形がいつ許されるのかを保証する一般的な理論がまだ整っていなかった。

この計算術を厳密な解析学へと引き上げたのが、フランスのコーシーだった。コーシーは1825年に刊行した小冊子『虚数の限界の間に取られた定積分に関する論文』（[\`[Cau1825]\`](../references/bibliography.md#bib-cau1825)）において、複素平面内の曲線に沿う線積分を体系的に扱い、被積分関数が特異点を持たず適切に振る舞う領域内で端点を固定して積分路を連続的に変形しても定積分の値が保たれるという**積分路の自由**の原型を打ち立てた。現代の定式化では、これは開集合の各点で複素微分可能（正則）であるという条件のもとでのホモトピー不変性（<!--ref:cauchy-integral#thm-7-3|定理 {n}.3-->[定理 7.3](#thm-7-3)<!--/ref-->）として厳密に表現される。実軸から離れた複素平面へ踏み出すことで、実数の定積分が幾何学的な経路の問題へと姿を変えたのである。

#### 2. 75年後に不要な仮定を取り払ったグルサの純化（1900年）

もっとも、コーシーの1825年の議論では変分的な計算の中で導関数の連続性に相当する条件が用いられており、その後の多くの教科書でも、導関数$f'(z)$の連続性を仮定したうえでグリーンの定理から積分定理を示す方法が標準的な証明として広まった。

この導関数の連続性という仮定が実は不要であり、各点での複素微分可能性だけからコーシーの積分定理が従うことを簡潔な形で示したのは、約75年後の1900年にグルサが発表したわずか3ページの論文（[\`[Gou1900]\`](../references/bibliography.md#bib-gou1900)）であった（グルサはこれに先立つ1884年の別論文でも同様の問題に取り組んでおり、1900年の論文でさらに洗練された証明を与えている）。1900年の原論文でグルサが用いたのは、領域を小さな正方形（および境界に沿う小片）へ分割していく議論であった。私たちが<!--ref:cauchy-integral#sec-7-1|§{n}.1-->[§7.1](#sec-7-1)<!--/ref-->で追った閉三角形の4等分縮小法は、そのグルサの着想を現代の標準的な形へさらに簡明に整理した証明であり、導関数の連続性を仮定せずにコーシーの積分公式と無限回微分可能性（<!--ref:cauchy-integral#thm-7-5|定理 {n}.5-->[定理 7.5](#thm-7-5)<!--/ref-->）を導く、現代の純化された論理構造を支えている。
:::
`,On=`# 第<!--chnum:cauchy-integral-->7<!--/chnum-->章 演習問題

以下の各問題は、<!--ref:preface#sec-1-1|{label}-->[第1章](../chapters/ch01-preface.md#sec-1-1)<!--/ref-->〜<!--ref:cauchy-integral#sec-7-1|{label}（§{n}.1〜§{n}.4）-->[第7章（§7.1〜§7.4）](../chapters/ch07-cauchy-integral-and-analyticity.md#sec-7-1)<!--/ref-->で導入した定義・補題・命題・定理および大学初年次の微分積分学・線形代数・集合と位相のみを用いて解くことができる。

---

<a id="exr-7-1"></a>
### 問題 7.1（証明｜★★★）
<!--ch:improper-schwartz-->[第19章](../chapters/ch19-improper-integrals-and-schwartz-space.md)<!--/ch-->のフーリエ変換で中心的役割を果たす「ガウス関数$e^{-\\pi x^2}$のフーリエ自己双対性」を、実数のガウス積分・コーシーの積分定理（長方形周回路）・ML評価を用いて次のように完全証明せよ。

1. まず実数のガウス積分$\\displaystyle \\int_{-\\infty}^\\infty e^{-\\pi x^2}\\,dx = 1$を証明せよ（たとえば原点中心の閉円板$B(\\rho) := \\{(x, y) \\in \\mathbb{R}^2 : x^2 + y^2 \\le \\rho^2\\}$による2重積分の領域比較$B(R) \\subset [-R, R]^2 \\subset B(\\sqrt{2}R)$と極座標変換を用いてよい）。
2. 任意の実数$y \\in \\mathbb{R}$を固定する（$y > 0$から始めてもよい）。整関数$f(z) := e^{-\\pi z^2}$に対して、4頂点$-R, R, R + iy, -R + iy\\ (R > 0)$を結ぶ長方形周回路$\\Gamma_R$に<!--ref:cauchy-integral#thm-7-2|定理 {n}.2-->[定理 7.2](../chapters/ch07-cauchy-integral-and-analyticity.md#thm-7-2)<!--/ref-->（コーシーの積分定理）を適用せよ。
3. 長方形の左右の垂直辺に沿う積分の絶対値が$R \\to \\infty$で$0$へ収束することを、<!--ref:cauchy-integral#lem-7-1|補題 {n}.1-->[補題 7.1](../chapters/ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref--> (4)のML評価によって示し、
   $$
   \\int_{-\\infty}^\\infty e^{-\\pi x^2} e^{-2\\pi i xy}\\,dx = e^{-\\pi y^2} \\qquad (\\forall y \\in \\mathbb{R})
   $$
   を導け。

::: details ヒント
1. $I_R := \\int_{-R}^R e^{-\\pi x^2}\\,dx$とおき、$I_R^2 = \\iint_{[-R, R]^2} e^{-\\pi(x^2 + y^2)}\\,dx\\,dy$を半径$R$と半径$\\sqrt{2}R$の閉円板上の積分$\\iint_{B(\\rho)} e^{-\\pi(x^2+y^2)}\\,dx\\,dy = 1 - e^{-\\pi\\rho^2}$で挟み撃ちにする。最後に被積分関数の偶性から両側の片側広義積分が各$\\frac{1}{2}$に収束することを確認する。
2. $f(z) = e^{-\\pi z^2}$は整関数なので、星形領域$\\mathbb{C}$全体で<!--ref:cauchy-integral#thm-7-2|定理 {n}.2-->[定理 7.2](../chapters/ch07-cauchy-integral-and-analyticity.md#thm-7-2)<!--/ref-->（コーシーの積分定理）が使え、$\\int_{\\Gamma_R} e^{-\\pi z^2}\\,dz = 0$となる。実軸側の辺$-R \\to R$と高さ$y$の辺$R + iy \\to -R + iy$のうち、後者は$z = x + iy$と置いて変数$x$で書き直すと$\\exp(-\\pi(x+iy)^2) = e^{\\pi y^2} e^{-\\pi x^2} e^{-2\\pi i xy}$が現れる。
3. 垂直辺$z = \\pm R + it$（$t$は$0$と$y$の間）上では、$\\lvert e^{-\\pi z^2}\\rvert = e^{-\\pi(R^2 - t^2)} \\le e^{\\pi y^2} e^{-\\pi R^2}$と評価できる。
:::

::: details 解答
1. $R > 0$に対して$I_R := \\int_{-R}^R e^{-\\pi x^2}\\,dx$とおく。被積分関数は連続かつ正であるから、2重積分の累次積分の公式より
   $$
   \\begin{aligned}
   I_R^2
   &= \\left(\\int_{-R}^R e^{-\\pi x^2}\\,dx\\right)\\left(\\int_{-R}^R e^{-\\pi y^2}\\,dy\\right) \\\\
   &= \\iint_{[-R, R]^2} e^{-\\pi(x^2 + y^2)}\\,dx\\,dy
   \\end{aligned}
   $$
   となる。ここで原点中心の閉円板$B(\\rho) = \\{(x, y) \\in \\mathbb{R}^2 : x^2 + y^2 \\le \\rho^2\\}$を考えると、集合の包含関係$B(R) \\subset [-R, R]^2 \\subset B(\\sqrt{2}R)$が成り立ち、被積分関数$e^{-\\pi(x^2+y^2)} > 0$ゆえ
   $$
   \\iint_{B(R)} e^{-\\pi(x^2 + y^2)}\\,dx\\,dy \\le I_R^2 \\le \\iint_{B(\\sqrt{2}R)} e^{-\\pi(x^2 + y^2)}\\,dx\\,dy
   $$
   である。極座標$x = r\\cos\\theta,\\ y = r\\sin\\theta$（ヤコビアン$r$）へ変数変換すると、任意の$\\rho > 0$に対して
   $$
   \\begin{aligned}
   \\iint_{B(\\rho)} e^{-\\pi(x^2 + y^2)}\\,dx\\,dy
   &= \\int_0^{2\\pi} \\left(\\int_0^\\rho r e^{-\\pi r^2}\\,dr\\right)d\\theta \\\\
   &= 2\\pi \\left[-\\frac{e^{-\\pi r^2}}{2\\pi}\\right]_0^\\rho = 1 - e^{-\\pi \\rho^2}
   \\end{aligned}
   $$
   となる。よって$1 - e^{-\\pi R^2} \\le I_R^2 \\le 1 - e^{-2\\pi R^2}$が得られ、$R \\to \\infty$で両端が$1$へ収束するからはさみうちの原理より$\\lim_{R \\to \\infty} I_R^2 = 1$、かつ$I_R > 0$ゆえ$\\lim_{R \\to \\infty} I_R = 1$である。ここで被積分関数$e^{-\\pi x^2}$は偶関数であるため、任意の$R > 0$に対して
   $$
   \\int_{-R}^0 e^{-\\pi x^2}\\,dx = \\int_0^R e^{-\\pi x^2}\\,dx = \\frac{1}{2}I_R
   $$
   が成り立つ。$R \\to \\infty$の極限をとれば、2つの片側広義積分$\\int_{-\\infty}^0 e^{-\\pi x^2}\\,dx$および$\\int_0^\\infty e^{-\\pi x^2}\\,dx$がいずれも$\\frac{1}{2}$に収束し、したがって
   $$
   \\begin{aligned}
   \\int_{-\\infty}^\\infty e^{-\\pi x^2}\\,dx
   &= \\int_{-\\infty}^0 e^{-\\pi x^2}\\,dx + \\int_0^\\infty e^{-\\pi x^2}\\,dx \\\\
   &= \\frac{1}{2} + \\frac{1}{2} = 1
   \\end{aligned}
   $$
   が証明された。

2. $y = 0$のときは(1)そのものである。$y \\in \\mathbb{R} \\setminus \\{0\\}$を固定する。$f(z) := \\exp(-\\pi z^2)$は整関数であるから、星形領域$\\mathbb{C}$上で<!--ref:cauchy-integral#thm-7-2|定理 {n}.2-->[定理 7.2](../chapters/ch07-cauchy-integral-and-analyticity.md#thm-7-2)<!--/ref--> (2)を適用でき、任意の$R > 0$に対して長方形周回路$\\Gamma_R := [-R, R] + [R, R + iy] + [R + iy, -R + iy] + [-R + iy, -R]$上の積分は$0$になる：
   $$
   \\begin{aligned}
   &\\int_{[-R, R]} f(z)\\,dz + \\int_{[R, R+iy]} f(z)\\,dz \\\\
   &\\qquad + \\int_{[R+iy, -R+iy]} f(z)\\,dz + \\int_{[-R+iy, -R]} f(z)\\,dz = 0.
   \\end{aligned}
   $$
   4つの辺の積分をそれぞれ実変数で書き下そう。
   - 実軸側の辺$[-R, R]$（$z = x,\\ x \\in [-R, R]$）：$\\int_{-R}^R e^{-\\pi x^2}\\,dx$。
   - 高さ$y$の辺$[R + iy, -R + iy]$（逆向きを$z = x + iy,\\ x \\in [-R, R]$で表す）：
     $$
     \\begin{aligned}
     \\int_{[R+iy, -R+iy]} f(z)\\,dz
     &= -\\int_{-R}^R e^{-\\pi(x + iy)^2}\\,dx \\\\
     &= -\\int_{-R}^R e^{-\\pi(x^2 + 2ixy - y^2)}\\,dx \\\\
     &= -e^{\\pi y^2}\\int_{-R}^R e^{-\\pi x^2} e^{-2\\pi i xy}\\,dx.
     \\end{aligned}
     $$
   - 右垂直辺$[R, R+iy]$および左垂直辺$[-R+iy, -R]$：それぞれ$V_R^+ := \\int_{[R, R+iy]} e^{-\\pi z^2}\\,dz$、$V_R^- := \\int_{[-R+iy, -R]} e^{-\\pi z^2}\\,dz$とおく。

   以上をまとめると、すべての$R > 0$に対して
   $$
   e^{\\pi y^2}\\int_{-R}^R e^{-\\pi x^2} e^{-2\\pi i xy}\\,dx = \\int_{-R}^R e^{-\\pi x^2}\\,dx + V_R^+ + V_R^-
   $$
   が成り立つ。

3. 垂直辺$[R, R+iy]$および$[-R+iy, -R]$上の点$z = \\pm R + it$（$t$は$0$と$y$の間にある実数、よって$t^2 \\le y^2$）において、<!--ref:complex-powers#prop-6-2|第{n}章 命題 {n}.2-->[第6章 命題 6.2](../chapters/ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref--> (2)から
   $$
   \\begin{aligned}
   \\lvert e^{-\\pi(\\pm R + it)^2}\\rvert
   &= \\lvert e^{-\\pi(R^2 - t^2) \\mp 2\\pi i R t}\\rvert \\\\
   &= e^{-\\pi(R^2 - t^2)} \\le e^{\\pi y^2} e^{-\\pi R^2}
   \\end{aligned}
   $$
   が成り立つ。各垂直辺の弧長は$\\lvert y\\rvert$であるから、<!--ref:cauchy-integral#lem-7-1|補題 {n}.1-->[補題 7.1](../chapters/ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref--> (4)（ML評価）により
   $$
   \\lvert V_R^\\pm\\rvert \\le \\lvert y\\rvert e^{\\pi y^2} e^{-\\pi R^2} \\xrightarrow{R \\to \\infty} 0
   $$
   を得る。ここで、すべての$x \\in \\mathbb{R}$に対して$\\lvert e^{-\\pi x^2} e^{-2\\pi i xy}\\rvert = e^{-\\pi x^2}$であり、(1)より$\\int_{-\\infty}^\\infty e^{-\\pi x^2}\\,dx = 1 < \\infty$であるから、実部・虚部それぞれの両側広義積分は比較判定法により絶対収束し、広義積分$\\int_{-\\infty}^\\infty e^{-\\pi x^2} e^{-2\\pi i xy}\\,dx$が存在して対称切断の極限$\\lim_{R \\to \\infty}\\int_{-R}^R e^{-\\pi x^2} e^{-2\\pi i xy}\\,dx$に一致する。したがって(2)の等式で$R \\to \\infty$の極限をとると、右辺は(1)と上の評価より$1 + 0 + 0 = 1$に収束するため、
   $$
   \\begin{aligned}
   e^{\\pi y^2}\\int_{-\\infty}^\\infty e^{-\\pi x^2} e^{-2\\pi i xy}\\,dx &= 1 \\\\
   &\\implies \\int_{-\\infty}^\\infty e^{-\\pi x^2} e^{-2\\pi i xy}\\,dx = e^{-\\pi y^2}
   \\end{aligned}
   $$
   が証明された。$\\blacksquare$
:::

---

<a id="exr-7-2"></a>
### 問題 7.2（計算・証明｜★☆☆）
コーシーの積分公式（<!--ref:cauchy-integral#thm-7-4|定理 {n}.4-->[定理 7.4](../chapters/ch07-cauchy-integral-and-analyticity.md#thm-7-4)<!--/ref-->）および高階導関数の積分公式（<!--ref:cauchy-integral#thm-7-5|定理 {n}.5-->[定理 7.5](../chapters/ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref--> (2)）を用いて、次の正の向きの円周に沿う複素線積分を計算せよ。

1. $\\displaystyle \\int_{C(0, 2)} \\frac{e^{3z}}{z - 1}\\,dz$。
2. $\\displaystyle \\int_{C(1, 1)} \\frac{\\cos(\\pi z)}{(z - 1)^3}\\,dz$。
3. $\\displaystyle \\int_{C(0, 2)} \\frac{e^z}{z(z - 1)}\\,dz$（部分分数分解を用いて2つの円周積分の差に分けて計算せよ）。

::: details ヒント
1. $f(z) = e^{3z}$は整関数であり、点$z_0 = 1$は円板$D(0, 2)$の内部にあります。
2. $f(z) = \\cos(\\pi z)$に$n = 2$の高階導関数公式$f''(1) = \\frac{2!}{2\\pi i}\\int_{C(1, 1)}\\frac{f(w)}{(w - 1)^3}\\,dw$を適用します。
3. $\\frac{1}{z(z - 1)} = \\frac{1}{z - 1} - \\frac{1}{z}$と分解すると、$D(0, 2)$内にそれぞれ1点だけ特異点を持つ2つの積分に分けられ、どちらにもそのまま<!--ref:cauchy-integral#thm-7-4|定理 {n}.4-->[定理 7.4](../chapters/ch07-cauchy-integral-and-analyticity.md#thm-7-4)<!--/ref-->が使えます。
:::

::: details 解答
1. $f(z) := e^{3z}$は$\\mathbb{C}$全体で正則な整関数であり、$1 \\in D(0, 2)$である。よって$\\overline{D(0, 2)} \\subset \\mathbb{C}$上で<!--ref:cauchy-integral#thm-7-4|定理 {n}.4-->[定理 7.4](../chapters/ch07-cauchy-integral-and-analyticity.md#thm-7-4)<!--/ref-->を適用すると、
   $$
   \\int_{C(0, 2)} \\frac{e^{3z}}{z - 1}\\,dz = 2\\pi i \\cdot f(1) = 2\\pi i e^3.
   $$
2. $f(z) := \\cos(\\pi z)$は整関数であり、$f'(z) = -\\pi\\sin(\\pi z)$、$f''(z) = -\\pi^2\\cos(\\pi z)$を満たす。$n = 2$として<!--ref:cauchy-integral#thm-7-5|定理 {n}.5-->[定理 7.5](../chapters/ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref--> (2)を$\\overline{D(1, 1)} \\subset \\mathbb{C}$上で適用すると、
   $$
   \\begin{aligned}
   \\int_{C(1, 1)} \\frac{\\cos(\\pi z)}{(z - 1)^3}\\,dz
   &= \\frac{2\\pi i}{2!} f''(1) \\\\
   &= \\pi i\\bigl(-\\pi^2\\cos\\pi\\bigr) = \\pi^3 i.
   \\end{aligned}
   $$
3. $z \\notin \\{0, 1\\}$に対して恒等式$\\frac{1}{z(z - 1)} = \\frac{1}{z - 1} - \\frac{1}{z}$が成り立つから、線積分の線形性より
   $$
   \\int_{C(0, 2)} \\frac{e^z}{z(z - 1)}\\,dz = \\int_{C(0, 2)} \\frac{e^z}{z - 1}\\,dz - \\int_{C(0, 2)} \\frac{e^z}{z}\\,dz
   $$
   となる。整関数$f(z) = e^z$と$0, 1 \\in D(0, 2)$に対してそれぞれ<!--ref:cauchy-integral#thm-7-4|定理 {n}.4-->[定理 7.4](../chapters/ch07-cauchy-integral-and-analyticity.md#thm-7-4)<!--/ref-->を適用すれば、
   $$
   \\int_{C(0, 2)} \\frac{e^z}{z(z - 1)}\\,dz = 2\\pi i\\, e^1 - 2\\pi i\\, e^0 = 2\\pi i(e - 1).
   $$
   （これは、<!--ch:residues-->[第9章](../chapters/ch09-laurent-series-and-residues.md)<!--/ch-->で学ぶ留数定理において$z = 0$の留数$-1$と$z = 1$の留数$e$を足して$2\\pi i$を掛ける計算の原型になっている。）$\\blacksquare$
:::

---

<a id="exr-7-3"></a>
### 問題 7.3（証明｜★★☆）
リウヴィルの定理（<!--ref:cauchy-integral#cor-7-2|系 {n}.2-->[系 7.2](../chapters/ch07-cauchy-integral-and-analyticity.md#cor-7-2)<!--/ref-->）およびコーシーの評価式（<!--ref:cauchy-integral#thm-7-5|定理 {n}.5-->[定理 7.5](../chapters/ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref--> (3)）を用いて、次の2つの基本定理を証明せよ。

1. **代数学の基本定理**：次数$n \\ge 1$の複素係数多項式$P(z) = a_n z^n + a_{n-1} z^{n-1} + \\dots + a_0\\ (a_n \\ne 0)$は、複素平面$\\mathbb{C}$内に少なくとも1つの根（$P(z_0) = 0$となる$z_0 \\in \\mathbb{C}$）を持つ。
2. **多項式増大する整関数の判定**：整関数$f\\colon \\mathbb{C} \\to \\mathbb{C}$に対して、ある非負整数$m \\in \\mathbb{Z}_{\\ge 0}$と定数$C > 0$が存在し、すべての$z \\in \\mathbb{C}$で$\\lvert f(z)\\rvert \\le C(1 + \\lvert z\\rvert^m)$が成り立つとする（$m = 0$では$0^0 := 1$とする定数項の規約を採る）。このとき$f$は次数$m$以下の多項式であることを証明せよ（$m = 0$がリウヴィルの定理に相当する）。

::: details ヒント
1. もし$\\mathbb{C}$全体に根がないならば$f(z) := \\frac{1}{P(z)}$は整関数となる。$\\lvert z\\rvert \\to \\infty$で$\\lvert P(z)\\rvert \\to \\infty$を示し、$f$が$\\mathbb{C}$全体で有界になることから<!--ref:cauchy-integral#cor-7-2|系 {n}.2-->[系 7.2](../chapters/ch07-cauchy-integral-and-analyticity.md#cor-7-2)<!--/ref-->（リウヴィルの定理）で矛盾を導く。
2. <!--ref:cauchy-integral#thm-7-5|定理 {n}.5-->[定理 7.5](../chapters/ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref--> (1)の展開$f(z) = \\sum_{n=0}^\\infty c_n z^n$において、$n > m$に対する係数$c_n = \\frac{f^{(n)}(0)}{n!}$を円周$C(0, r)$上のコーシーの評価式（$r \\to \\infty$）で抑えます。
:::

::: details 解答
1. 背理法により、すべての$z \\in \\mathbb{C}$で$P(z) \\ne 0$と仮定する。すると$f(z) := \\frac{1}{P(z)}$は$\\mathbb{C}$上の整関数となる。$z \\ne 0$に対して
   $$
   \\lvert P(z)\\rvert = \\lvert a_n\\rvert \\lvert z\\rvert^n \\left\\lvert 1 + \\sum_{k=0}^{n-1}\\frac{a_k}{a_n z^{n-k}}\\right\\rvert
   $$
   と表せる。$\\lvert z\\rvert \\to \\infty$で低次項比の絶対値和$\\sum_{k=0}^{n-1}\\frac{\\lvert a_k\\rvert}{\\lvert a_n\\rvert \\lvert z\\rvert^{n-k}} \\to 0$かつ$\\lvert a_n\\rvert \\lvert z\\rvert^n \\to \\infty$であるから、十分大きい$R > 0$を選ぶと、$\\lvert z\\rvert \\ge R$なるすべての$z$に対して
   $$
   \\sum_{k=0}^{n-1}\\frac{\\lvert a_k\\rvert}{\\lvert a_n\\rvert \\lvert z\\rvert^{n-k}} \\le \\frac{1}{2}
   $$
   かつ$\\lvert a_n\\rvert \\lvert z\\rvert^n \\ge 2$が成り立つ。したがって逆三角不等式と三角不等式により、括弧内の絶対値は
   $$
   \\begin{aligned}
   \\left\\lvert 1 + \\sum_{k=0}^{n-1}\\frac{a_k}{a_n z^{n-k}}\\right\\rvert
   &\\ge 1 - \\left\\lvert \\sum_{k=0}^{n-1}\\frac{a_k}{a_n z^{n-k}}\\right\\rvert \\\\
   &\\ge 1 - \\sum_{k=0}^{n-1}\\frac{\\lvert a_k\\rvert}{\\lvert a_n\\rvert \\lvert z\\rvert^{n-k}} \\\\
   &\\ge \\frac{1}{2}
   \\end{aligned}
   $$
   を満たし、$\\lvert P(z)\\rvert \\ge 2 \\cdot \\frac{1}{2} = 1$、よって$\\lvert f(z)\\rvert \\le 1$が成り立つ。一方、閉円板$\\overline{D(0, R)}$はコンパクト集合であり連続関数$\\lvert f(z)\\rvert$はそこで最大値$M_0 < \\infty$をとる。したがってすべての$z \\in \\mathbb{C}$で$\\lvert f(z)\\rvert \\le \\max(1, M_0)$となり、$f$は有界な整関数である。<!--ref:cauchy-integral#cor-7-2|系 {n}.2-->[系 7.2](../chapters/ch07-cauchy-integral-and-analyticity.md#cor-7-2)<!--/ref-->（リウヴィルの定理）より$f$は定数関数でなければならず、$P(z) = 1/f(z)$も定数となって$\\deg P = n \\ge 1$（$a_n \\ne 0$）に矛盾する。よって$P(z_0) = 0$となる$z_0 \\in \\mathbb{C}$が存在する。

2. $f$は整関数（$\\Omega = \\mathbb{C}$）であるから、任意の有限半径$R > 0$に対して$D(0, R) \\subset \\mathbb{C}$上で<!--ref:cauchy-integral#thm-7-5|定理 {n}.5-->[定理 7.5](../chapters/ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref--> (1)(2)を適用できる。得られる展開の係数$c_n = \\frac{f^{(n)}(0)}{n!}$は半径$R$に依らず同一であり、任意の点$z \\in \\mathbb{C}$は$R > \\lvert z\\rvert$を満たす$D(0, R)$に属するため、複素平面$\\mathbb{C}$全体で（定数項では$0^0 := 1$とする規約のもと）収束べき級数展開
   $$
   f(z) = \\sum_{n=0}^\\infty c_n z^n, \\qquad c_n = \\frac{f^{(n)}(0)}{n!}
   $$
   が成り立つ。$n > m$となる任意の整数$n$を固定し、任意の半径$r \\ge 1$に対してコーシーの評価式（<!--ref:cauchy-integral#thm-7-5|定理 {n}.5-->[定理 7.5](../chapters/ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref--> (3)）を適用すると、円周$\\lvert w\\rvert = r$上で$M(r) = \\sup_{\\lvert w\\rvert = r}\\lvert f(w)\\rvert \\le C(1 + r^m) \\le 2Cr^m$であるから、
   $$
   \\lvert c_n\\rvert = \\frac{\\lvert f^{(n)}(0)\\rvert}{n!} \\le \\frac{M(r)}{r^n} \\le \\frac{2Cr^m}{r^n} = \\frac{2C}{r^{n - m}}
   $$
   が得られる。$n - m \\ge 1 > 0$であるから、$r \\to +\\infty$の極限をとると右辺は$0$へ収束し、$c_n = 0$が従う。したがって$n > m$の係数はすべて$0$となり、$f(z) = \\sum_{n=0}^m c_n z^n$（定数項では$0^0 := 1$とし、$m = 0$のときは定数$c_0$）は次数$m$以下の多項式である。$\\blacksquare$
:::

---

<a id="exr-7-4"></a>
### 問題 7.4（証明・計算｜★☆☆）
正則関数の**平均値の性質**（<!--ref:cauchy-integral#thm-7-4|定理 {n}.4-->[定理 7.4](../chapters/ch07-cauchy-integral-and-analyticity.md#thm-7-4)<!--/ref-->）から導かれる次の性質を確かめよ（<!--ch:identity-continuation-->[第8章](../chapters/ch08-identity-theorem-and-zeta-extension.md)<!--/ch-->の最大値の原理の直接の土台である）。

1. 開集合$\\Omega \\subset \\mathbb{C}$上で正則な関数$f = u + iv$と、点$z_0 = x_0 + iy_0 \\in \\Omega$（$x_0, y_0 \\in \\mathbb{R}$）を中心とし$\\overline{D(z_0, R)} \\subset \\Omega$（$R > 0$）を満たす閉円板を考える。このとき、実部$u$と虚部$v$はそれぞれ**調和関数の平均値性質**（円周平均）
   $$
   \\begin{aligned}
   u(x_0, y_0) &= \\frac{1}{2\\pi}\\int_0^{2\\pi} u(x_0 + r\\cos\\theta, y_0 + r\\sin\\theta)\\,d\\theta, \\\\
   v(x_0, y_0) &= \\frac{1}{2\\pi}\\int_0^{2\\pi} v(x_0 + r\\cos\\theta, y_0 + r\\sin\\theta)\\,d\\theta
   \\end{aligned}
   $$
   （$0 < r \\le R$）を満たし、また$f$は**面積平均性質**
   $$
   f(z_0) = \\frac{1}{\\pi R^2}\\iint_{D(z_0, R)} f(x + iy)\\,dx\\,dy
   $$
   を満たすことを証明せよ。
2. $f(z) = z^2 + 3z$、$z_0 = 1 + i$、$R = 2$について、上の面積平均公式の右辺を極座標積分で直接計算し、確かに$f(1 + i)$と一致することを確かめよ。

::: details ヒント
1. <!--ref:cauchy-integral#thm-7-4|定理 {n}.4-->[定理 7.4](../chapters/ch07-cauchy-integral-and-analyticity.md#thm-7-4)<!--/ref-->の平均値の性質$f(z_0) = \\frac{1}{2\\pi}\\int_0^{2\\pi} f(z_0 + r e^{i\\theta})\\,d\\theta$の実部・虚部をとると円周平均の2式が得られます。面積平均の式は両辺に$r\\,dr$を掛けて$r \\in [0, R]$で積分し、極座標のヤコビアン$r\\,dr\\,d\\theta = dx\\,dy$と対応させます。
2. $z = z_0 + re^{i\\theta}$とおくと$(z_0 + re^{i\\theta})^2 + 3(z_0 + re^{i\\theta}) = f(z_0) + (2z_0 + 3)re^{i\\theta} + r^2 e^{2i\\theta}$であり、任意の正整数$k \\in \\mathbb{N}$に対して$\\int_0^{2\\pi} e^{ik\\theta}\\,d\\theta = 0$となります。
:::

::: details 解答
1. $0 < r \\le R$に対して<!--ref:cauchy-integral#thm-7-4|定理 {n}.4-->[定理 7.4](../chapters/ch07-cauchy-integral-and-analyticity.md#thm-7-4)<!--/ref-->の平均値の性質を適用すると、
   $$
   \\begin{aligned}
   u(x_0, y_0) + i v(x_0, y_0) = f(z_0)
   &= \\frac{1}{2\\pi}\\int_0^{2\\pi} \\Bigl(u(x_0 + r\\cos\\theta, y_0 + r\\sin\\theta) \\\\
   &\\qquad + i v(x_0 + r\\cos\\theta, y_0 + r\\sin\\theta)\\Bigr)\\,d\\theta
   \\end{aligned}
   $$
   が成り立つ。両辺の実部・虚部を比較すれば、$u$と$v$それぞれに対する円周平均の式を得る。

   次に上の等式（$2\\pi r\\,f(z_0) = r\\int_0^{2\\pi} f(z_0 + re^{i\\theta})\\,d\\theta$）の両辺を$r$に関して$[0, R]$上で積分すると、右辺は連続関数に対する2重積分の極座標変換（$x = x_0 + r\\cos\\theta,\\ y = y_0 + r\\sin\\theta,\\ dx\\,dy = r\\,dr\\,d\\theta$）に等しく、
   $$
   \\begin{aligned}
   2\\pi f(z_0)\\int_0^R r\\,dr
   &= \\int_0^R\\left(\\int_0^{2\\pi} f(z_0 + re^{i\\theta})r\\,d\\theta\\right)dr \\\\
   &= \\iint_{D(z_0, R)} f(x + iy)\\,dx\\,dy
   \\end{aligned}
   $$
   となる。左辺は$2\\pi f(z_0)\\cdot \\frac{R^2}{2} = \\pi R^2 f(z_0)$であるため、両辺を$\\pi R^2$で割って$f(z_0) = \\frac{1}{\\pi R^2}\\iint_{D(z_0, R)} f(x + iy)\\,dx\\,dy$を得る。
2. $z = z_0 + re^{i\\theta}$とおくと、$f(z_0) = z_0^2 + 3z_0$であるから、
   $$
   \\begin{aligned}
   &f(z_0 + re^{i\\theta}) \\\\
   &\\quad = (z_0 + re^{i\\theta})^2 + 3(z_0 + re^{i\\theta}) \\\\
   &\\quad = f(z_0) + (2z_0 + 3)re^{i\\theta} + r^2 e^{2i\\theta}
   \\end{aligned}
   $$
   となる。ここで、各$r \\in [0, 2]$に対して角度の積分
   $$
   A(r) := \\int_0^{2\\pi} f(z_0 + re^{i\\theta})\\,d\\theta
   $$
   をおく。$\\int_0^{2\\pi} e^{i\\theta}\\,d\\theta = 0$および$\\int_0^{2\\pi} e^{2i\\theta}\\,d\\theta = 0$であるから、積分の線形性より
   $$
   \\begin{aligned}
   A(r)
   &= f(z_0)\\int_0^{2\\pi} 1\\,d\\theta \\\\
   &\\quad + (2z_0 + 3)r\\int_0^{2\\pi} e^{i\\theta}\\,d\\theta \\\\
   &\\quad + r^2\\int_0^{2\\pi} e^{2i\\theta}\\,d\\theta \\\\
   &= 2\\pi f(z_0) + 0 + 0 = 2\\pi f(z_0)
   \\end{aligned}
   $$
   が得られる。したがって、$R = 2$に対する面積平均を極座標（$dx\\,dy = r\\,dr\\,d\\theta$）で計算すると、
   $$
   \\begin{aligned}
   &\\frac{1}{\\pi R^2}\\iint_{D(z_0, R)} f(x + iy)\\,dx\\,dy \\\\
   &\\quad = \\frac{1}{4\\pi}\\int_0^2 r\\,A(r)\\,dr \\\\
   &\\quad = \\frac{1}{4\\pi}\\int_0^2 r\\cdot 2\\pi f(z_0)\\,dr \\\\
   &\\quad = \\frac{f(z_0)}{2}\\left[\\frac{r^2}{2}\\right]_0^2 = f(z_0)
   \\end{aligned}
   $$
   となり、実際$f(1 + i) = (1 + i)^2 + 3(1 + i) = 2i + 3 + 3i = 3 + 5i$と完全に一致する。$\\blacksquare$
:::
`,In={"fig-07-01":Nn};export{In as figures,On as rawExerciseMarkdown,Fn as rawMarkdown};
