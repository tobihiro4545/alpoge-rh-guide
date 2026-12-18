import{r as D,j as $,M as l}from"./index-Ckdvc-NH.js";import{e as j,P as h$,a as J,b as $$,t as w}from"./PartThreePlot-DpGwYOsV.js";import"./katex-Dc8nsIP1.js";const b$=[2,3,5,7,11],Y=[{id:"pow",chip:"(X−a)ᵐ",usesA:!0,usesM:!0},{id:"pow-shift",chip:"(X−a)ᵖ(X−a−1)",usesA:!0,usesM:!1},{id:"xp",chip:"Xᵖ",usesA:!1,usesM:!1},{id:"xp-x",chip:"Xᵖ − X",usesA:!1,usesM:!1},{id:"x2p",chip:"X²ᵖ − 2Xᵖ + 1",usesA:!1,usesM:!1}],n$=3,e$="pow",i$=1,a$=3,s$=1,t$=3,X$=["₀","₁","₂","₃","₄","₅","₆","₇","₈","₉"],k$=s=>String(s).split("").map(i=>X$[Number(i)]??i).join(""),U=(s,i)=>(s%i+i)%i,f$=(s,i,r,h)=>{const o=Number.parseInt(s,10);return Number.isFinite(o)?j(Math.trunc(o),r,h):j(i,r,h)};function C(s,i){const r=s.map(h=>U(h,i));for(;r.length>0&&r[r.length-1]===0;)r.pop();return r}function V(s,i,r){if(s.length===0||i.length===0)return[];const h=new Array(s.length+i.length-1).fill(0);for(let o=0;o<s.length;o+=1)if(s[o]!==0)for(let e=0;e<i.length;e+=1)h[o+e]=(h[o+e]+s[o]*i[e])%r;return C(h,r)}function r$(s,i,r){let h=[1];for(let o=0;o<i;o+=1)h=V(h,s,r);return h}function _$(s,i,r,h){if(s==="pow")return r$([U(-r,i),1],h,i);if(s==="pow-shift")return V(r$([U(-r,i),1],i,i),[U(-r-1,i),1],i);if(s==="xp"||s==="xp-x"){const e=new Array(i+1).fill(0);return e[i]=1,s==="xp-x"&&(e[1]=U(-1,i)),C(e,i)}const o=new Array(2*i+1).fill(0);return o[2*i]=1,o[i]=U(-2,i),o[0]=1,C(o,i)}function g$(s,i,r,h){const o=[];let e=s;for(let c=0;c<=h;c+=1){let d=0;for(let k=e.length-1;k>=0;k-=1)d=U(d*i+e[k],r);if(o.push(d),e.length<=1)e=[];else{const k=new Array(e.length-1).fill(0);for(let u=1;u<e.length;u+=1)k[u-1]=U(u*e[u],r);e=C(k,r)}}return o}function p$(s,i,r,h){const o=[U(i,r),1];let e=[];for(let c=s.length-1;c>=0;c-=1)e=V(e,o,r),e.length===0?s[c]!==0&&(e=[U(s[c],r)]):e[0]=U(e[0]+s[c],r);return Array.from({length:h+1},(c,d)=>e[d]??0)}function l$(s,i,r){const h=[],o=r?0:s.length-1,e=r?s.length:-1,c=r?1:-1;for(let d=o;d!==e;d+=c){const k=s[d];if(k===0)continue;const u=d===0?String(k):d===1?k===1?i:`${k}${i}`:k===1?`${i}^{${d}}`:`${k}${i}^{${d}}`;h.push(h.length===0?u:`+ ${u}`)}return h.length===0?["0"]:h}function m$(s,i,r,h,o){return s==="pow"?o?`(X - ${r})^{${h}}`:`(X − ${r})${w(h)}`:s==="pow-shift"?o?`(X - ${r})^{${i}}(X - ${r} - 1)`:`(X − ${r})${w(i)}(X − ${r} − 1)`:s==="xp"?o?`X^{${i}}`:`X${w(i)}`:s==="xp-x"?o?`X^{${i}} - X`:`X${w(i)} − X`:o?`X^{${2*i}} - 2X^{${i}} + 1`:`X${w(2*i)} − 2X${w(i)} + 1`}function u$(s,i,r,h,o){const e=_$(s,i,r,h),c=Math.max(0,e.length-1),d=g$(e,o,i,c),k=p$(e,o,i,c),u=[];let y=1;for(let p=0;p<=c;p+=1){p>0&&(y=y*p%i);const _=y*k[p]%i;u.push({j:p,factMod:y,ordinary:d[p],hasse:k[p],rhsProd:_,matches:d[p]===_})}const x=k.findIndex(p=>p!==0),P=d.findIndex(p=>p!==0);return{p:i,deg:c,rows:u,allMatches:u.every(p=>p.matches),firstHasseNonZero:x,firstOrdNonZero:P,multiplicity:x>=0?x:0,polyTermsX:l$(e,"X",!1),shiftTermsT:l$(k,"T",!0)}}function H({id:s,label:i,valueText:r,value:h,min:o,max:e,ariaPrefix:c,onChange:d}){return $.jsxs("div",{className:"p3-control-block",children:[$.jsxs("label",{htmlFor:s,className:"p3-control-label",children:[$.jsx("span",{children:i}),$.jsx("span",{className:"p3-mono",children:r})]}),$.jsxs("div",{className:"hd-slider-row",children:[$.jsx("button",{type:"button",className:"p3-chip-btn is-sm hd-step-btn","aria-label":`${c} を 1 減らす`,disabled:h<=o,onClick:()=>d(j(h-1,o,e)),children:"−1"}),$.jsx("input",{id:s,type:"range",className:"p3-slider",min:o,max:e,step:1,value:h,onChange:k=>d(f$(k.target.value,h,o,e))}),$.jsx("button",{type:"button",className:"p3-chip-btn is-sm hd-step-btn","aria-label":`${c} を 1 増やす`,disabled:h>=e,onClick:()=>d(j(h+1,o,e)),children:"+1"})]})]})}function d$({kind:s,model:i,selectedK:r,c:h,onSelectK:o}){const e=D.useRef([]),{p:c,deg:d,rows:k,firstHasseNonZero:u,firstOrdNonZero:y}=i,x=k.length,P=420,p=266,_=42,Z=14,g=36,K=46,T=P-_-Z,b=p-g-K,t=T/Math.max(1,x),f=j(t*.56,5.5,28),v=(c-1)*1.18,q=g+b,N=n=>_+(n+.5)*t,O=n=>g+(v-n)/Math.max(1e-9,v)*b,I=D.useMemo(()=>{const n=c<=7?1:2,m=[];for(let X=0;X<c;X+=n)m.push(X);return m[m.length-1]!==c-1&&m.push(c-1),m},[c]),z=D.useMemo(()=>{const n=x<=12?1:x<=19?2:3,m=[];for(let X=0;X<=d;X+=n)m.push(X);return d-m[m.length-1]>=Math.ceil(n*.65)&&m[m.length-1]!==d&&m.push(d),m},[x,d]),S=D.useMemo(()=>{const n=new Set,m=s==="ordinary"?y:u;if(x<=13){for(const F of k)((s==="ordinary"?F.ordinary:F.hasse)!==0||F.j===r)&&n.add(F.j);return n}n.add(r),m>=0&&n.add(m);let X=-99;for(const F of k)(s==="ordinary"?F.ordinary:F.hasse)!==0&&(Math.abs(F.j-r)===1||m>=0&&Math.abs(F.j-m)===1||F.j-X>=2&&(n.add(F.j),X=F.j));return n},[x,k,s,r,y,u]),B=n=>{var X;const m=j(n,0,d);o(m),(X=e.current[m])==null||X.focus()},Q=(n,m)=>{n.key==="ArrowRight"||n.key==="ArrowUp"?(n.preventDefault(),B(m===d?0:m+1)):n.key==="ArrowLeft"||n.key==="ArrowDown"?(n.preventDefault(),B(m===0?d:m-1)):n.key==="Home"?(n.preventDefault(),B(0)):n.key==="End"?(n.preventDefault(),B(d)):(n.key==="Enter"||n.key===" ")&&(n.preventDefault(),B(m))},G=d>=c,M=_+c*t,E=s==="ordinary"?"var(--p3-primary)":"var(--p3-secondary)",W=s==="ordinary"?y:u,a=s==="ordinary"&&y<0&&u>=c;return $.jsx("div",{className:"p3-svg-wrap",children:$.jsxs("svg",{className:"p3-svg",viewBox:`0 0 ${P} ${p}`,role:"group","aria-label":s==="ordinary"?`通常の反復微分 F^{(j)}(${h}) の mod ${c} 剰余（j = 0 から ${d}）`:`ハッセ微分 D^{(j)}F(${h}) の mod ${c} 剰余（j = 0 から ${d}）`,children:[$.jsxs("text",{x:_,y:22,fontSize:10.4,fontWeight:600,fill:"var(--text-sub)",children:["剰余 0..",c-1,"（F",k$(c),"）"]}),$.jsx("text",{x:_+T,y:22,textAnchor:"end",fontSize:10.1,fontWeight:700,fill:G&&s==="ordinary"?"var(--p3-rose)":"var(--text-sub)",children:G?s==="ordinary"?`j ≥ ${c}：${c}! ≡ 0 で常に 0`:`j ≥ ${c}：ハッセは非零可`:`全次数 j < ${c}（j! ≢ 0）`}),$.jsx("rect",{x:_,y:g,width:T,height:b,fill:"var(--bg-sub)"}),G?$.jsxs("g",{children:[$.jsx("rect",{x:M,y:g,width:Math.max(0,_+T-M),height:b,fill:s==="ordinary"?"var(--p3-rose-soft)":"var(--p3-muted-soft)",opacity:s==="ordinary"?.72:.45}),$.jsx("line",{x1:M,y1:g,x2:M,y2:q,stroke:s==="ordinary"?"var(--p3-rose)":"var(--p3-muted)",strokeWidth:1.5,strokeDasharray:"4 3"})]}):null,I.map(n=>{const m=O(n);return $.jsxs("g",{children:[$.jsx("line",{x1:_,y1:m,x2:_+T,y2:m,stroke:n===0?"var(--p3-axis)":"var(--p3-grid)",strokeWidth:n===0?1.3:.9}),$.jsx("text",{x:_-8,y:m+3.5,textAnchor:"end",fontSize:10.4,fill:"var(--text-sub)",className:"p3-mono",children:n})]},`y-${n}`)}),$.jsx("rect",{x:_+r*t,y:g,width:t,height:b,fill:"var(--p3-amber-soft)"}),$.jsx("line",{x1:N(r),y1:g,x2:N(r),y2:q,stroke:"var(--p3-amber)",strokeWidth:1.2,strokeDasharray:"3 3",opacity:.8}),k.map(n=>{const m=s==="ordinary"?n.ordinary:n.hasse,X=N(n.j),F=O(m),R=n.j===r,A=n.j===W,o$=a&&n.j===u,c$=m===0?q-10:Math.max(g+11,F-(A?10:6));return $.jsxs("g",{ref:L=>{e.current[n.j]=L},className:"hd-svg-hit",role:"button",tabIndex:R?0:-1,"aria-pressed":R,"aria-label":s==="ordinary"?`次数 j = ${n.j}、通常微分 F^{(${n.j})}(${h}) = ${m} mod ${c}${n.j>=c?"（j が p 以上）":""}`:`次数 j = ${n.j}、ハッセ微分 D^{(${n.j})}F(${h}) = ${m} mod ${c}${A?"（最初の非零係数）":""}`,onClick:()=>B(n.j),onKeyDown:L=>Q(L,n.j),children:[$.jsx("rect",{x:_+n.j*t,y:g,width:t,height:b,fill:"transparent"}),m>0?$.jsx("rect",{x:X-f/2,y:F,width:f,height:Math.max(0,q-F),rx:2,fill:R?"var(--p3-amber)":E,stroke:A?"var(--p3-violet)":R?"var(--p3-amber)":"none",strokeWidth:A?1.8:R?1.2:0,opacity:R?.96:.88}):$.jsx("circle",{cx:X,cy:q,r:R?4.3:3.2,fill:"var(--bg-main)",stroke:n.j>=c&&s==="ordinary"?"var(--p3-rose)":R?"var(--p3-amber)":"var(--p3-muted)",strokeWidth:R?2:1.4}),o$?$.jsx("circle",{cx:X,cy:q,r:8,fill:"none",stroke:"var(--p3-warn)",strokeWidth:1.8,strokeDasharray:"3 2"}):null,A?$.jsx("polygon",{points:`${X},${F-5.5} ${X+5.5},${F} ${X},${F+5.5} ${X-5.5},${F}`,fill:"var(--p3-violet)",stroke:"var(--bg-main)",strokeWidth:1.4}):null,S.has(n.j)?$.jsx("text",{x:X,y:c$,textAnchor:"middle",fontSize:x>16?9.2:10.2,fontWeight:R||A?700:600,fill:A?"var(--p3-violet)":R?"var(--p3-amber)":"var(--text-main)",className:"p3-mono",children:m}):null,$.jsx("rect",{className:"hd-svg-focus-ring",x:_+n.j*t+1,y:g+1,width:Math.max(2,t-2),height:b-2,fill:"none",stroke:"var(--accent)",strokeWidth:2,rx:2})]},`col-${n.j}`)}),$.jsx("polygon",{points:`${N(r)},${q+2} ${N(r)-4},${q+8} ${N(r)+4},${q+8}`,fill:"var(--p3-amber)"}),$.jsx("rect",{x:_,y:g,width:T,height:b,fill:"none",stroke:"var(--border)",strokeWidth:1.1}),z.map(n=>$.jsx("text",{x:N(n),y:q+22,textAnchor:"middle",fontSize:10.2,fontWeight:n===r?700:400,fill:n===r?"var(--p3-amber)":"var(--text-sub)",className:"p3-mono",children:n},`x-${n}`)),$.jsxs("text",{x:_+T/2,y:p-5,textAnchor:"middle",fontSize:11,fill:"var(--text-sub)",className:"p3-svg-math",children:["微分次数 j = 0 .. ",d,"（クリック・矢印キーで k を切替）"]})]})})}function F$(){const s=D.useId(),i=D.useId(),r=D.useId(),h=D.useId(),o=D.useRef([]),[e,c]=D.useState(n$),[d,k]=D.useState(e$),[u,y]=D.useState(i$),[x,P]=D.useState(a$),[p,_]=D.useState(s$),[Z,g]=D.useState(t$),K=j(Math.trunc(u),0,e-1),T=j(Math.trunc(x),1,2*e),b=j(Math.trunc(p),0,e-1),t=D.useMemo(()=>u$(d,e,K,T,b),[d,e,K,T,b]),f=j(Math.trunc(Z),0,t.deg),v=t.rows[f]??t.rows[0],q=Y.find(a=>a.id===d)??Y[0],N=a=>{const n=d==="pow"?j(Math.trunc(x),1,2*a):a,m=d==="pow"?n:d==="pow-shift"?a+1:d==="x2p"?2*a:a;c(a),y(X=>j(Math.trunc(X),0,a-1)),_(X=>j(Math.trunc(X),0,a-1)),P(n),g(X=>j(Math.trunc(X),0,m))},O=a=>{const n=a==="pow"?T:a==="pow-shift"?e+1:a==="x2p"?2*e:e;k(a),g(m=>j(Math.trunc(m),0,n))},I=a=>{const n=j(Math.trunc(a),1,2*e);P(n),g(m=>j(Math.trunc(m),0,n))},z=()=>{c(n$),k(e$),y(i$),P(a$),_(s$),g(t$)},S=a=>{var m;const n=j(a,0,t.deg);g(n),(m=o.current[n])==null||m.focus()},B=(a,n)=>{a.key==="ArrowDown"||a.key==="ArrowRight"?(a.preventDefault(),S(n===t.deg?0:n+1)):a.key==="ArrowUp"||a.key==="ArrowLeft"?(a.preventDefault(),S(n===0?t.deg:n-1)):a.key==="Home"?(a.preventDefault(),S(0)):a.key==="End"&&(a.preventDefault(),S(t.deg))},Q=t.multiplicity>=1,G=t.firstOrdNonZero>=0,M=e===2&&d==="x2p",E=[{id:"ord",kind:"bar",color:"primary",label:"通常微分 F⁽ʲ⁾(c)"},{id:"sel",kind:"bar",color:"amber",label:`選択 k=${f}`},{id:"first",kind:"dot",color:"violet",label:"最初の非零（◆）"},...t.deg>=e?[{id:"col",kind:"band",color:"rose",label:`j≥${e}（常に 0）`}]:[],...t.firstOrdNonZero<0&&t.firstHasseNonZero>=e?[{id:"miss",kind:"ring",color:"warn",label:`重複度 r=${t.multiplicity} が 0 化`}]:[]],W=[{id:"hasse",kind:"bar",color:"secondary",label:"ハッセ微分 D⁽ʲ⁾F(c)"},{id:"sel",kind:"bar",color:"amber",label:`選択 k=${f}`},{id:"first",kind:"dot",color:"violet",label:Q?`最初の非零 = 重複度 r=${t.multiplicity}（◆）`:"最初の非零 j=0（非根・◆）"},...t.deg>=e?[{id:"hi",kind:"band",color:"muted",label:`j≥${e} も非零可`}]:[]];return $.jsxs(h$,{ariaLabel:"図39.1 通常の反復微分とハッセ微分の比較対話図解",title:$.jsxs($.Fragment,{children:["図 39.1　通常の反復微分とハッセ微分（",$.jsx(l,{tex:`\\mathbb{F}_{${e}}[X]`}),"）"]}),subtitle:$.jsxs($.Fragment,{children:["素体 ",$.jsx(l,{tex:`\\mathbb{F}_{${e}}`})," 上で多項式 ",$.jsx(l,{tex:"F(X)"})," を展開し、通常の反復微分"," ",$.jsx(l,{tex:"F^{(j)}(c)"})," とハッセ微分 ",$.jsx(l,{tex:"D^{(j)}F(c)=[T^j]F(c+T)"})," を同縮尺で比較して、定理 39.1 の関係式と定理 39.2 の重複度判定を確認します。"]}),toolbar:$.jsx("div",{className:"p3-toolbar",children:$.jsxs("div",{className:"p3-toolbar-top",children:[$.jsxs("span",{className:"p3-toolbar-label",children:["対象：",$.jsx(l,{tex:`F(X) = ${m$(d,e,K,T,!0)}`}),"、評価点"," ",$.jsx(l,{tex:`c = ${b}`}),"、選択次数 ",$.jsx(l,{tex:`k = ${f}`})]}),$.jsx("div",{className:"p3-toolbar-actions",children:Q?G?$.jsxs("span",{className:"p3-status-pill is-ok",children:["重複度 r=",t.multiplicity,"（r < p：両微分で検出）"]}):$.jsxs("span",{className:"p3-status-pill is-warn",children:["重複度 r=",t.multiplicity," ≥ p（通常微分は全 0・ハッセで検出）"]}):$.jsxs("span",{className:"p3-status-pill is-info",children:["c=",b," は根でない（重複度 0）"]})})]})}),disclaimer:"注意：本図は選択した素数 p ∈ {2, 3, 5, 7, 11}・プリセット多項式・表示次数 0 ≤ j ≤ deg F の具体例であり、定理 39.1・定理 39.2 の厳密な証明の代替にはなりません。",children:[$.jsxs(J,{placement:"top",ratio:"1:1",children:[$.jsxs($$,{heading:$.jsxs($.Fragment,{children:["通常の反復微分 ",$.jsx(l,{tex:`F^{(j)}(${b}) \\pmod{${e}}`})]}),note:G?`最初の非零 j = ${t.firstOrdNonZero}`:`全 j (0..${t.deg}) で 0`,legend:E,children:[$.jsx(d$,{kind:"ordinary",model:t,selectedK:f,c:b,onSelectK:g}),$.jsxs("div",{className:"hd-inspect-bar","aria-live":"polite",children:[$.jsx("span",{children:$.jsx(l,{tex:`F^{(${f})}(${b}) = ${v.ordinary}`})}),$.jsx("span",{className:"hd-inspect-detail",children:f>=e?`${f}! ≡ 0 (mod ${e}) により必ず 0`:`${f}! ≡ ${v.factMod} (mod ${e})`})]})]}),$.jsxs($$,{heading:$.jsxs($.Fragment,{children:["ハッセ微分 ",$.jsx(l,{tex:`D^{(j)}F(${b}) = [T^j]F(${b}+T)`})]}),note:Q?`最初の非零 j = ${t.multiplicity}（重複度）`:"j = 0 が非零（非根）",legend:W,children:[$.jsx(d$,{kind:"hasse",model:t,selectedK:f,c:b,onSelectK:g}),$.jsxs("div",{className:"hd-inspect-bar","aria-live":"polite",children:[$.jsx("span",{children:$.jsx(l,{tex:`D^{(${f})}F(${b}) = ${v.hasse}`})}),$.jsx("span",{className:"hd-inspect-detail",children:f===t.firstHasseNonZero?Q?`最初の非零係数 → 重複度 r = ${t.multiplicity}`:"定数項が非零 → c は根でない（重複度 0）":v.hasse===0?`T${w(f)} の係数は 0`:`T${w(f)} の係数は ${v.hasse} (mod ${e})`})]})]})]}),$.jsxs(J,{placement:"bottom",ratio:"1:1",children:[$.jsxs("div",{className:"p3-card",children:[$.jsxs("h5",{className:"p3-card-title",children:["操作：素数 ",$.jsx(l,{tex:"p"}),"・多項式 ",$.jsx(l,{tex:"F(X)"}),"・パラメータ ",$.jsx(l,{tex:"a, c, k"})]}),$.jsxs("div",{className:"p3-control-block",children:[$.jsxs("div",{className:"p3-control-label",children:[$.jsxs("span",{children:["素体 ",$.jsx(l,{tex:"\\mathbb{F}_p"})," の標数 ",$.jsx(l,{tex:"p"})]}),$.jsxs("span",{className:"p3-mono",children:["p = ",e]})]}),$.jsx("div",{className:"p3-btn-row",role:"group","aria-label":"素数 p の選択",children:b$.map(a=>$.jsxs("button",{type:"button",className:`p3-chip-btn is-sm${a===e?" is-active":""}`,"aria-pressed":a===e,onClick:()=>N(a),children:["p=",a]},a))})]}),$.jsxs("div",{className:"p3-control-block",children:[$.jsxs("div",{className:"p3-control-label",children:[$.jsxs("span",{children:["多項式プリセット ",$.jsx(l,{tex:"F(X)"})]}),$.jsxs("span",{className:"p3-mono",children:["deg F = ",t.deg]})]}),$.jsx("div",{className:"p3-btn-row",role:"group","aria-label":"多項式プリセットの選択",children:Y.map(a=>$.jsx("button",{type:"button",className:`p3-chip-btn is-sm${a.id===d?" is-active":""}`,"aria-pressed":a.id===d,onClick:()=>O(a.id),children:a.chip},a.id))})]}),q.usesM?$.jsx(H,{id:s,label:$.jsxs($.Fragment,{children:["指数 ",$.jsx(l,{tex:"m"}),"（",$.jsx(l,{tex:`1 \\le m \\le ${2*e}`}),"）"]}),valueText:`m = ${T}`,value:T,min:1,max:2*e,ariaPrefix:"指数 m",onChange:I}):null,$.jsx(H,{id:i,label:$.jsxs($.Fragment,{children:["パラメータ ",$.jsx(l,{tex:"a"}),"（",$.jsx(l,{tex:`0 \\le a \\le ${e-1}`}),"）",q.usesA?null:$.jsx("span",{className:"hd-note-inline",children:"（現式では不使用）"})]}),valueText:`a = ${K}`,value:K,min:0,max:e-1,ariaPrefix:"パラメータ a",onChange:y}),$.jsx(H,{id:r,label:$.jsxs($.Fragment,{children:["評価点 ",$.jsx(l,{tex:"c"}),"（",$.jsx(l,{tex:`0 \\le c \\le ${e-1}`}),"）"]}),valueText:`c = ${b}`,value:b,min:0,max:e-1,ariaPrefix:"評価点 c",onChange:_}),$.jsx("div",{className:"p3-control-block",children:$.jsxs("div",{className:"p3-btn-row",children:[$.jsxs("button",{type:"button",className:`p3-chip-btn is-sm${b===K?" is-active":""}`,"aria-pressed":b===K,onClick:()=>_(K),children:["c = a（",K,"）で検査"]}),$.jsx("button",{type:"button",className:"p3-chip-btn is-sm is-reset",onClick:z,children:"既定へ戻す（p=3, (X−1)³）"})]})}),$.jsx(H,{id:h,label:$.jsxs($.Fragment,{children:["微分次数 ",$.jsx(l,{tex:"k"}),"（",$.jsx(l,{tex:`0 \\le k \\le ${t.deg}`}),"）"]}),valueText:`k = ${f}`,value:f,min:0,max:t.deg,ariaPrefix:"微分次数 k",onChange:g}),$.jsx("p",{className:"p3-help-note",children:"上段の棒グラフの各列と右の比較表は、クリックおよびキーボード矢印キー（連打対応）でも次数 k を切り替えられます。"})]}),$.jsxs("div",{className:"p3-card",children:[$.jsxs("div",{className:"p3-subhead",children:[$.jsxs("span",{children:["選択次数 k = ",f," の読取・展開"]}),$.jsx("span",{className:`p3-kind-tag ${t.allMatches?"is-exact":"is-warn"}`,children:t.allMatches?`0≤j≤${t.deg} 照合一致`:"不一致あり"})]}),$.jsxs("dl",{className:"p3-readout-list",children:[$.jsxs("div",{className:"p3-readout-row",children:[$.jsxs("dt",{className:"p3-readout-key",children:["通常微分・ハッセ微分・階乗（k = ",f,"）"]}),$.jsxs("dd",{className:"hd-math-flow",children:[$.jsx(l,{tex:`F^{(${f})}(${b}) = ${v.ordinary},`}),$.jsx(l,{tex:`D^{(${f})}F(${b}) = ${v.hasse},`}),$.jsx(l,{tex:`${f}! \\equiv ${v.factMod}`}),$.jsx(l,{tex:`\\pmod{${e}}`})]})]}),$.jsxs("div",{className:"p3-readout-row is-highlight",children:[$.jsxs("dt",{className:"p3-readout-key",children:["定理 39.1 の関係式（k = ",f,"）"]}),$.jsxs("dd",{className:"hd-math-flow is-primary",children:[$.jsx(l,{tex:`F^{(${f})}(${b})`}),$.jsx(l,{tex:`= ${f}!\\,D^{(${f})}F(${b})`}),$.jsx(l,{tex:`\\equiv ${v.factMod} \\cdot ${v.hasse}`}),$.jsx(l,{tex:`\\equiv ${v.rhsProd}`}),$.jsx(l,{tex:`\\pmod{${e}}`})]}),$.jsxs("dd",{className:"p3-readout-sub",children:["独立計算した表示範囲 ",$.jsx(l,{tex:`0 \\le j \\le ${t.deg}`}),"（選択中の ",$.jsx(l,{tex:"p, F, c"}),"）で全項一致を確認"]})]}),$.jsxs("div",{className:"p3-readout-row",children:[$.jsxs("dt",{className:"p3-readout-key",children:[$.jsx(l,{tex:`\\mathbb{F}_{${e}}[X]`})," での展開"]}),$.jsxs("dd",{className:"hd-math-flow",children:[$.jsx(l,{tex:"F(X) ="}),t.polyTermsX.map((a,n)=>$.jsx(l,{tex:a},`fx-${n}`))]}),$.jsxs("dd",{className:"p3-readout-sub",children:["定義式：",m$(d,e,K,T,!1),M?"（p=2 では −2 ≡ 0 mod 2 のため X² の項が消えて X⁴ + 1）":""]})]}),$.jsxs("div",{className:"p3-readout-row",children:[$.jsxs("dt",{className:"p3-readout-key",children:["テイラー展開 ",$.jsx(l,{tex:`F(${b}+T)`})]}),$.jsxs("dd",{className:"hd-math-flow is-secondary",children:[$.jsx(l,{tex:`F(${b}+T) =`}),t.shiftTermsT.map((a,n)=>$.jsx(l,{tex:a},`ft-${n}`))]}),$.jsxs("dd",{className:"p3-readout-sub",children:[$.jsx(l,{tex:"T^j"})," の係数がそのまま ",$.jsx(l,{tex:`D^{(j)}F(${b})`})]})]}),$.jsxs("div",{className:"p3-readout-row is-highlight",children:[$.jsxs("dt",{className:"p3-readout-key",children:["定理 39.2：c = ",b," の根の重複度"]}),$.jsx("dd",{className:`p3-readout-val ${Q?G?"is-secondary":"is-warn":"is-primary"}`,children:Q?`重複度 r = ${t.multiplicity}`:"重複度 0（根でない）"}),$.jsx("dd",{className:"p3-readout-sub",children:Q?G?$.jsxs($.Fragment,{children:["最小非零次数 ",$.jsx(l,{tex:`r = ${t.multiplicity} < ${e}`}),"：",$.jsx(l,{tex:`D^{(${t.multiplicity})}F(${b}) = ${t.rows[t.multiplicity].hasse}`}),"、通常微分でも検出可能。"]}):$.jsxs($.Fragment,{children:["最小非零次数 ",$.jsx(l,{tex:`r = ${t.multiplicity} \\ge ${e}`}),"：通常微分は"," ",$.jsx(l,{tex:`0 \\le j \\le ${t.deg}`})," で全 0、ハッセ微分"," ",$.jsx(l,{tex:`D^{(${t.multiplicity})}F(${b}) = ${t.rows[t.multiplicity].hasse} \\ne 0`})," が重複度を特定します。"]}):$.jsxs($.Fragment,{children:[$.jsx(l,{tex:`F(${b})`})," ",$.jsx(l,{tex:`= D^{(0)}F(${b})`})," ",$.jsx(l,{tex:`= ${t.rows[0].hasse} \\ne 0`})," のため根ではありません。"]})})]})]}),$.jsx("div",{className:"p3-subhead",children:$.jsxs("span",{children:["次数 ",$.jsx(l,{tex:`j = 0 \\dots ${t.deg}`})," の比較表（",$.jsx(l,{tex:`\\bmod ${e}`}),"）"]})}),$.jsx("div",{className:"hd-table-wrap",children:$.jsxs("table",{className:"hd-table","aria-label":`次数 j = 0 から ${t.deg} の通常微分とハッセ微分の比較表`,children:[$.jsx("thead",{children:$.jsxs("tr",{children:[$.jsx("th",{scope:"col",children:"j"}),$.jsx("th",{scope:"col",children:"j!"}),$.jsx("th",{scope:"col",children:"F⁽ʲ⁾(c)"}),$.jsx("th",{scope:"col",children:"D⁽ʲ⁾F(c)"}),$.jsx("th",{scope:"col",children:"判定・注記"})]})}),$.jsx("tbody",{children:t.rows.map(a=>{const n=a.j===f,m=a.j===t.firstHasseNonZero;return $.jsxs("tr",{className:n?"is-selected":void 0,onClick:()=>g(a.j),children:[$.jsx("td",{children:$.jsx("button",{ref:X=>{o.current[a.j]=X},type:"button",className:"hd-row-btn","aria-label":`微分次数 k = ${a.j} を選択`,"aria-pressed":n,onClick:X=>{X.stopPropagation(),g(a.j)},onKeyDown:X=>B(X,a.j),children:a.j})}),$.jsx("td",{className:"p3-mono",children:a.factMod}),$.jsx("td",{className:"p3-mono",children:a.ordinary}),$.jsx("td",{className:"p3-mono",children:a.hasse}),$.jsxs("td",{children:[m?$.jsx("span",{className:"hd-tag is-mult",children:Q?`r=${a.j}`:"非根"}):null,a.j>=e?$.jsx("span",{className:"hd-tag is-collapse",children:"j≥p"}):null,$.jsx("span",{className:"p3-mono",children:a.matches?"✓":"×"})]})]},a.j)})})]})})]})]})]})}const x$=`# 第<!--chnum:hasse-derivatives-->39<!--/chnum-->章 標数$p$でも壊れない微分——ハッセ微分作用素と重複度・次数評価

第VII部「曲線で平方根誤差を作る」では、有限体上の多項式環から代数曲線へと舞台を広げてきた。前章の<!--ref:congruence-zeta#thm-38-2|第{n}章 定理 {n}.2-->[第38章 定理 38.2](./ch38-congruence-zeta-and-weil-rh.md#thm-38-2)<!--/ref-->（<!--ref:congruence-zeta#sec-38-3|第{n}章 §{n}.3-->[第38章 §38.3](./ch38-congruence-zeta-and-weil-rh.md#sec-38-3)<!--/ref-->）で見たように、位数$q$（$q$は奇素数冪）の有限体$\\mathbb{F}_q$上の無平方多項式$f(x)$（次数$d \\ge 1$）が定める奇標数の二重被覆$y^2 = f(x)$の滑らかな射影モデル$C$を考える（種数は$g = \\lfloor(d - 1)/2\\rfloor$であり、通常$g \\ge 2$を超楕円曲線と呼ぶが、ここでは$g = 0, 1$も含めて扱う）。すべての拡大次数$n \\in \\mathbb{N}$で有理点の個数$N_n$の誤差が平方根の大きさ

$$
N_n - (q^n + 1) = O_d(q^{n/2})
$$

に収まることを示せれば、曲線版のリーマン予想とハッセ＝ヴェイユ境界$\\lvert N_n - (q^n + 1)\\rvert \\le 2g\\,q^{n/2}$が導かれる。

続く<!--ch:quadratic-twists-auxiliary-->[第40章](./ch40-quadratic-twists-and-auxiliary-polynomials.md)<!--/ch-->と<!--ch:stepanov-->[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->では、この平方根誤差評価を**ステパノフ法**（Stepanov's method）と呼ばれる多項式論法で証明する。その骨格は、拡大体$\\mathbb{F}_Q$（$Q = q^n$）ごとに指定した点の集合の各点で重複度$m = \\lfloor\\sqrt{Q}\\rfloor$以上を持つ補助多項式$P(X)$を構成し、$P \\ne 0$から従う「（指定集合の点数）$\\times m \\le \\deg P$」という次数上界でその集合の点数を抑えることにある。ところが標数$p$を固定したまま$Q = q^n$を大きくし$m = \\lfloor\\sqrt{Q}\\rfloor$を使う本書の方法では、やがて$m$が$p$を超えるため、通常の$p$階以上の微分では足りなくなる。**なぜ通常の微分は標数$p$を境に高階の重複度を見落としてしまうのか、そして標数$p$を超えても壊れない重複度の測り方は何か。**

本章はこの微分の壁を越えることに専念する。まず<!--ref:hasse-derivatives#sec-39-1|§{n}.1-->[§39.1](#sec-39-1)<!--/ref-->では、形式展開$F(X + T)$の係数として**ハッセ微分作用素**（Hasse derivative）$D^{(k)}$を任意の体上で定義し、積の法則・反復合成則・標数$p$の$q$乗則を証明する。続く<!--ref:hasse-derivatives#sec-39-2|§{n}.2-->[§39.2](#sec-39-2)<!--/ref-->では形式べき級数を用いて有理関数体と局所環$\\mathcal{O}_a$へ$D^{(k)}$を拡張し、<!--ref:hasse-derivatives#sec-39-3|§{n}.3-->[§39.3](#sec-39-3)<!--/ref-->では重複度の特徴づけと根の個数不等式（<!--ref:hasse-derivatives#thm-39-2|定理 {n}.2-->[定理 39.2](#thm-39-2)<!--/ref-->）を証明する。最後に<!--ref:hasse-derivatives#sec-39-4|§{n}.4-->[§39.4](#sec-39-4)<!--/ref-->で次章の補助多項式に現れる高次べき$f(X)^e$の微分を低次多項式$U_k(X)$へ縮約する補題（<!--ref:hasse-derivatives#lem-39-2|補題 {n}.2-->[補題 39.2](#lem-39-2)<!--/ref-->）を閉じ、補助多項式の構成と非零性の証明は次章（<!--ch:quadratic-twists-auxiliary-->[第40章](./ch40-quadratic-twists-and-auxiliary-polynomials.md)<!--/ch-->）と<!--ch:stepanov-->[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->へ渡す。

---

<a id="sec-39-1"></a>
## §39.1 ハッセ微分の定義と基本法則

::: prereq
### 環準同型と多項式環の次数公式・根の重複度 | <!--ref:polynomial-rings#def-32-1|第{n}章 §{n}.1 定義 {n}.1-->[第32章 §32.1 定義 32.1](./ch32-ideals-and-polynomial-rings.md#def-32-1)<!--/ref-->・<!--ref:polynomial-rings#def-32-3|§{n}.3 定義 {n}.3-->[§32.3 定義 32.3](./ch32-ideals-and-polynomial-rings.md#def-32-3)<!--/ref-->・<!--ref:polynomial-rings#lem-32-2|補題 {n}.2-->[補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref-->
環準同型、体上の多項式環$K[X]$における形式的定義と次数公式、および$(X - a)^m \\mid F(X)$による根の重複度。

### 有限体$\\mathbb{F}_q$の存在と一意性 | <!--ref:finite-fields#thm-33-1|第{n}章 §{n}.3 定理 {n}.1-->[第33章 §33.3 定理 33.1](./ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref-->
有限体$\\mathbb{F}_q$（$q = p^r$）とその拡大体$\\mathbb{F}_{q^n}$の存在と一意性。

### 形式微分・標数$p$の二項恒等式とフロベニウス準同型 | <!--ref:finite-fields#lem-33-1|第{n}章 §{n}.1 補題 {n}.1-->[第33章 §33.1 補題 33.1](./ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref-->・<!--ref:frobenius-orbits#sec-34-1|第{n}章 §{n}.1-->[第34章 §34.1](./ch34-frobenius-orbits.md#sec-34-1)<!--/ref-->
標数$p$の可換環において$1 \\le k \\le p - 1$で$p \\mid \\binom{p}{k}$および$(A + B)^p = A^p + B^p$が成り立つこと。

### 点個数の平方根誤差と曲線版リーマン予想の同値性 | <!--ref:congruence-zeta#thm-38-2|第{n}章 §{n}.3 定理 {n}.2-->[第38章 §38.3 定理 38.2](./ch38-congruence-zeta-and-weil-rh.md#thm-38-2)<!--/ref-->
標数$p$を固定して拡大次数$n \\to \\infty$で点個数を評価する枠組み。
:::

### 通常微分の崩壊と形式展開への転換

本節から<!--ref:hasse-derivatives#sec-39-3|§{n}.3-->[§39.3](#sec-39-3)<!--/ref-->までは、標数$p = 2$や標数$0$を含む任意の体$K$上でハッセ微分の理論を展開する（多項式$F(X)$との混同を避けるため、一般の体は$K$と書く）。

続く<!--ch:quadratic-twists-auxiliary..stepanov-->[第40章](./ch40-quadratic-twists-and-auxiliary-polynomials.md)〜[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->のステパノフ法では、まず一般のサイズ$q$の有限体$\\mathbb{F}_q$上で指定集合の各点ごとに**少なくとも$m$**（$m = \\lfloor\\sqrt{q}\\rfloor$）の重複度を持つ補助多項式$P(X)$を扱い、そのうえでサイズ$q$を各拡大体の位数$Q = q^n$（$m = \\lfloor\\sqrt{Q}\\rfloor$）へ替えて適用する。「多項式$P(X)$が点$c$で重複度$m$以上を持つこと」をどうやって判定すればよいだろうか。

標数$0$の体上の多項式であれば、答えはテイラー展開

$$
P(X) = \\sum_{k=0}^{\\deg P} \\frac{P^{(k)}(c)}{k!}\\,(X - c)^k
$$

である。係数$\\frac{P^{(k)}(c)}{k!}$は通常微分の反復$P^{(k)}(c)$を$k!$で割って求まるため、$0 \\le k < m$に対して$P^{(k)}(c) = 0$を確かめれば十分であった。

ところが有限体$\\mathbb{F}_q$（標数$p$）では、この手順が壊れてしまう。たとえば$\\mathbb{F}_3[X]$上の多項式$F(X) = (X - 1)^3 = X^3 - 1$に通常の形式微分$F \\mapsto F'$を順次適用すると、$3 \\equiv 0 \\pmod 3$であるから

$$
\\begin{aligned}
F'(X) &= 3X^2 = 0, \\\\
F''(X) &= F^{(3)}(X) = 0
\\end{aligned}
$$

となる。$F(X)$は$X = 1$で重複度$3$の根を持つにもかかわらず、$1$階微分以上の導関数がすべて恒等的に零になる。ところが$X = 1 + T$を代入して展開すれば$F(1 + T) = T^3$となり、$T^3$の係数に$1 \\ne 0$が生きたまま残る（一般の$(X + T)^p = X^p + T^p$でも同様である）。

一般の標数$p > 0$の体$K$でも、任意の多項式$F(X) = \\sum_{j=0}^N c_j X^j \\in K[X]$に対して

$$
F^{(k)}(X) = \\sum_{j=k}^N j(j - 1)\\cdots(j - k + 1)\\,c_j X^{j - k}
$$

の係数は$j(j - 1)\\cdots(j - k + 1) = k!\\binom{j}{k}$であり、$k \\ge p$では$p \\mid k!$ゆえ一律に$F^{(k)}(X) = 0$となる。しかも<!--ref:congruence-zeta#thm-38-2|第{n}章 定理 {n}.2-->[第38章 定理 38.2](./ch38-congruence-zeta-and-weil-rh.md#thm-38-2)<!--/ref-->を適用するには標数$p$を固定したまま$q^n \\to \\infty$とするため、必要な重複度$m \\asymp q^{n/2}$は標数$p$を追い越してしまう。通常の反復微分では$0 \\le k < p$での消滅から重複度が少なくとも$p$であることは分かっても、$k \\ge p$で常に消滅するため$p$以上の重複度どうしを区別できない<!--mn:mn-39-1-->。

::: margin mn-39-1 | なぜ$k \\ge p$で情報が消えるのか | $p$以上の重複度どうしを区別できない
通常の反復微分では、まず$\\binom{j}{k}$に$k!$を掛けて$j(j-1)\\cdots(j-k+1)$を作り、あとから$k!$で割ろうとします。しかし標数$p$では$k \\ge p$のとき$k! \\equiv 0 \\pmod p$なので、掛けた瞬間に分子の情報が$\\bmod\\, p$で失われ、しかも$0$で割ることもできなくなります。
:::

しかし、テイラー展開に本来必要だったのは$P^{(k)}(c)$ではなく$\\frac{P^{(k)}(c)}{k!}$の方であった。単項式$X^j$に新しい変数$T$を足して展開した式

$$
(X + T)^j = \\sum_{k=0}^j \\binom{j}{k}\\,X^{j - k} T^k
$$

を見れば、**整数の段階で$j(j - 1)\\cdots(j - k + 1)$を$k!$で割った商が整数の二項係数**$\\binom{j}{k}$として最初から係数に現れている。したがって$F(X + T)$を$T$の多項式として展開したときの$T^k$の係数を取り出せば、標数$p$でも割り算なしに定義できる。

---

### ハッセ微分作用素の定義

この着想を定式化したのが、1936年に**ヘルムート・ハッセ**（Helmut Hasse）が導入した次の作用素である（[\`[Has1936]\`](../references/bibliography.md#bib-has1936)）。

<a id="def-39-1"></a>
> **定義 39.1（多項式環上のハッセ微分作用素$D^{(k)}$）**
> 任意の体$K$（標数$p = 2$、奇素数$p \\ge 3$、標数$0$を含む）上の多項式環$K[X]$を考える。不定元$T$を追加した多項式環$(K[X])[T] = K[X, T]$において、任意の多項式$F(X) = \\sum_{j=0}^N c_j X^j \\in K[X]$に$X \\mapsto X + T$を代入し、$T$のべきで整理した式を
>
> $$
> F(X + T) = \\sum_{k=0}^{\\infty} \\bigl(D^{(k)}F\\bigr)(X)\\,T^k
> $$
>
> と書く（十分大きい$k$に対して係数は$0$の有限和である）。ここで$T^k$の係数として一意に定まる多項式$(D^{(k)}F)(X) \\in K[X]$を与える写像$D^{(k)}\\colon K[X] \\to K[X]$（$k \\in \\mathbb{Z}_{\\ge 0}$）を、**第$k$ハッセ微分作用素**（$k$-th Hasse derivative）という（$D^{(k)}F$を$F$の第$k$ハッセ導関数とも呼ぶ）。

$F = 0$のときはすべての$k \\ge 0$で$D^{(k)}0 = 0$である。$F \\ne 0$（$N = \\deg F \\ge 0$）に対して二項定理を$F(X + T) = \\sum_{j=0}^N c_j (X + T)^j$に適用し$T^k$の係数を抜き出せば、

$$
\\bigl(D^{(k)}F\\bigr)(X) = \\sum_{j=k}^N \\binom{j}{k}\\,c_j X^{j - k}
$$

が得られる（$k > N$または$F = 0$のときは空和として$0$、また$\\binom{j}{k}$は整数$\\binom{j}{k} \\in \\mathbb{Z}$に$1_K$を掛けたものを意味する）。とくに単項式$X^j$に対しては

$$
D^{(k)}(X^j) =
\\begin{cases}
\\binom{j}{k} X^{j - k} & (0 \\le k \\le j), \\\\
0 & (k > j)
\\end{cases}
$$

となる。$k = 0$では$D^{(0)}F = F$（恒等作用素）、$k = 1$では$D^{(1)}F = F'$（通常の$1$階微分）に一致し、一般の$k \\ge 0$に対して通常の$k$階微分との間には

$$
F^{(k)}(X) = k!\\,\\bigl(D^{(k)}F\\bigr)(X)
$$

が成り立つ。標数$0$の体では$k! \\ne 0$なので$D^{(k)}F = \\frac{1}{k!}F^{(k)}$にほかならないが、標数$p > 0$で$k \\ge p$なら階乗$k!$が体$K$内で$0$となり、$F^{(k)} = 0$から$D^{(k)}F$を復元できない。

なお、ハッセ微分$D^{(k)}$を使っても$k \\ge p$で常に非零になるとは限らない点に注意しよう。たとえば$F(X) = X^p \\in \\mathbb{F}_p[X]$では

$$
(X + T)^p = X^p + T^p
$$

であるため、$D^{(0)}(X^p) = X^p$と$D^{(p)}(X^p) = 1$は非零だが、途中の$1 \\le k \\le p - 1$では$D^{(k)}(X^p) = 0$となる。さらに$F(X) = X^{p^2} \\in \\mathbb{F}_p[X]$であれば$(X + T)^{p^2} = X^{p^2} + T^{p^2}$より、$k = p$を含む$1 \\le k \\le p^2 - 1$でも$D^{(k)}(X^{p^2}) = 0$と消え、$k = p^2$で再び$D^{(p^2)}(X^{p^2}) = 1 \\ne 0$が現れる<!--mn:mn-39-2-->。各階$k \\ge 0$について$D^{(k)}(X^k) = 1$なので、どの階の作用素$D^{(k)}$も零写像ではない。非零多項式$F$の最初に$(D^{(k)}F)(a) \\ne 0$となる階数$k$が、<!--ref:hasse-derivatives#sec-39-3|§{n}.3-->[§39.3](#sec-39-3)<!--/ref-->の<!--ref:hasse-derivatives#thm-39-2|定理 {n}.2-->[定理 39.2](#thm-39-2)<!--/ref-->で示すように点$a$における根の重複度を捉える。

::: margin mn-39-2 | 途中の階数は消え得る | $k = p^2$で再び$D^{(p^2)}(X^{p^2}) = 1 \\ne 0$が現れる
単項式$X^j$で$D^{(k)}(X^j) \\ne 0$となる階数$k$のパターンは、$j, k$の$p$進展開の各桁の大小関係で完全に決まります（<!--ex:hasse-derivatives#exr-39-1|問題 {n}.1-->[問題 39.1](../exercises/ex39.md#exr-39-1)<!--/ex-->）。
:::

---

### ハッセ微分作用素の基本演算規則

二項係数の組合せ恒等式に帰着させず、「$F(X + T)$の展開係数」という定義に立ち返ることで、ハッセ微分の基本法則がまとめて証明できる。

<a id="thm-39-1"></a>
> **定理 39.1（ハッセ微分作用素の基本法則）**
> 任意の体$K$上の多項式環$K[X]$におけるハッセ微分作用素$D^{(k)}$（$k \\in \\mathbb{Z}_{\\ge 0}$）について、次の法則が成り立つ。
>
> 1. **$K$-線形性と次数の評価**
>    任意の$F, G \\in K[X]$と$a, b \\in K$に対して$D^{(k)}(aF + bG) = a\\,D^{(k)}F + b\\,D^{(k)}G$。また$k > \\deg F$ならば（$F = 0$のときの$\\deg 0 = -\\infty$を含め）$D^{(k)}F = 0$であり、$D^{(k)}F \\ne 0$ならば$\\deg(D^{(k)}F) \\le \\deg F - k$が成り立つ。
> 2. **積の法則（一般ライプニッツ則）**
>    任意の$F, G \\in K[X]$と$k \\in \\mathbb{Z}_{\\ge 0}$に対して、
>
>    $$
>    D^{(k)}(FG) = \\sum_{i=0}^{k} \\bigl(D^{(i)}F\\bigr)\\bigl(D^{(k - i)}G\\bigr)
>    $$
>
>    が成り立つ。一般に$r$個の多項式$F_1, \\dots, F_r \\in K[X]$の積に対しては
>
>    $$
>    D^{(k)}(F_1 F_2 \\cdots F_r) = \\sum_{\\substack{i_1 + i_2 + \\cdots + i_r = k \\\\ i_1, \\dots, i_r \\ge 0}} \\bigl(D^{(i_1)}F_1\\bigr)\\bigl(D^{(i_2)}F_2\\bigr)\\cdots\\bigl(D^{(i_r)}F_r\\bigr)
>    $$
>
>    が成り立つ。
> 3. **反復合成則**
>    すべての$k, \\ell \\in \\mathbb{Z}_{\\ge 0}$と$F \\in K[X]$に対して、
>
>    $$
>    D^{(k)}\\bigl(D^{(\\ell)}F\\bigr) = \\binom{k + \\ell}{k}\\,D^{(k + \\ell)}F = D^{(\\ell)}\\bigl(D^{(k)}F\\bigr)
>    $$
>
>    が成り立つ。とくにすべての$k \\ge 0$で$(D^{(1)})^k F = F^{(k)} = k!\\,D^{(k)}F$であり、$\\operatorname{char}(K) = p > 0$のときは$(D^{(1)})^p = p!\\,D^{(p)} = 0$である。
> 4. **合成展開・アフィン式の代入・標数$p$の$q$乗則**
>    - 任意の$F, G \\in K[X]$に対して、$F = 0$のときは$F(G(X + T)) = 0$であり、$F \\ne 0$のときは$H(X, T) := G(X + T) - G(X) \\in K[X, T]$とおくと（$G$が零多項式を含む定数多項式なら空和として$H(X, T) = 0$、$\\deg G \\ge 1$なら$H(X, T) = \\sum_{j=1}^{\\deg G} (D^{(j)}G)(X)\\,T^j$）、$K[X, T]$内で
>
>      $$
>      F\\bigl(G(X + T)\\bigr) = \\sum_{r=0}^{\\deg F} \\bigl(D^{(r)}F\\bigr)\\bigl(G(X)\\bigr)\\,H(X, T)^r
>      $$
>
>      が成り立つ（$r = 0$の項は$H^0 := 1$として$F(G(X))$と解釈する）。
>      とくにアフィン式$G(X) = \\alpha X + \\beta$（$\\alpha, \\beta \\in K$）に対しては
>
>      $$
>      D^{(k)}\\bigl(F(\\alpha X + \\beta)\\bigr) = \\alpha^k\\,\\bigl(D^{(k)}F\\bigr)(\\alpha X + \\beta)
>      $$
>
>      が成り立つ（$\\alpha = 0, k = 0$では$0^0 := 1$）。さらに単項因子$F(X) = (X - a)^m$（$a \\in K,\\ m \\in \\mathbb{Z}_{\\ge 0}$）に対しては
>
>      $$
>      D^{(k)}\\bigl((X - a)^m\\bigr) =
>      \\begin{cases}
>      \\binom{m}{k}(X - a)^{m - k} & (0 \\le k \\le m), \\\\
>      0 & (k > m)
>      \\end{cases}
>      $$
>
>      となる。
>    - 体$K$の標数が素数$p > 0$（$p = 2$も含む）であり、$q = p^r$（$r \\in \\mathbb{N}$）を素数冪とする。このとき任意の$A, B \\in K[X]$に対して$(A + B)^q = A^q + B^q$が成り立ち、$X^q$のハッセ微分は
>
>      $$
>      \\begin{aligned}
>      D^{(0)}(X^q) &= X^q, \\\\
>      D^{(q)}(X^q) &= 1, \\\\
>      D^{(k)}(X^q) &= 0 \\quad (k \\notin \\{0, q\\})
>      \\end{aligned}
>      $$
>
>      で与えられる。さらに任意の$B \\in K[X]$に対して
>
>      $$
>      D^{(k)}\\bigl(B(X)^q\\bigr) =
>      \\begin{cases}
>      \\bigl(D^{(k/q)}B(X)\\bigr)^q & \\text{（$q \\mid k$のとき）}, \\\\
>      0 & \\text{（$q \\nmid k$のとき）}
>      \\end{cases}
>      $$
>
>      が成り立ち、とくに**$0 \\le k < q$を満たすすべての$k$**に対して任意の$A, B \\in K[X]$で
>
>      $$
>      D^{(k)}\\bigl(A(X)B(X)^q\\bigr) = \\bigl(D^{(k)}A(X)\\bigr)\\,B(X)^q
>      $$
>
>      が成立する。

**証明.** **(1)** 多項式環の代入写像$H(X) \\mapsto H(X + T)$は$K$-線形環準同型であるため、$(aF + bG)(X + T) = a F(X + T) + b G(X + T)$が成り立つ。両辺の$T^k$の係数を比較すれば$D^{(k)}(aF + bG) = a D^{(k)}F + b D^{(k)}G$を得る。$F = 0$では任意の$k \\ge 0$で$D^{(k)}F = 0$であり、$F \\ne 0$では定義直後の表示式$\\sum_{j=k}^{\\deg F}\\binom{j}{k}c_j X^{j - k}$から$k > \\deg F$の消滅と次数評価が従う。

**(2)** 環準同型性から$(FG)(X + T) = F(X + T)\\,G(X + T)$が成り立つ。右辺の積を展開すると

$$
\\begin{aligned}
F(X + T)\\,G(X + T)
&= \\left(\\sum_{i=0}^{\\infty} \\bigl(D^{(i)}F\\bigr)(X)\\,T^i\\right)
\\left(\\sum_{j=0}^{\\infty} \\bigl(D^{(j)}G\\bigr)(X)\\,T^j\\right) \\\\
&= \\sum_{k=0}^{\\infty} \\left(\\sum_{i=0}^{k} \\bigl(D^{(i)}F\\bigr)(X)\\,\\bigl(D^{(k - i)}G\\bigr)(X)\\right) T^k
\\end{aligned}
$$

となり、左辺の$T^k$係数$D^{(k)}(FG)$と比較して一般ライプニッツ則を得る（通常の$k$階微分のライプニッツ則にある二項係数$\\binom{k}{i}$が現れないのは、積の展開で$T^i$と$T^{k - i}$を掛けた$T^k$の係数を直接比較するため各項の係数が$1$になるからであり、標数$0$なら階乗$k!$で割った正規化と同じになる）。$r$個の積についても代入展開を順に掛け合わせるか帰納法で得られる。

**(3)** $2$つの不定元$T, U$を導入し、多項式環$K[X, T, U]$内で$F(X + T + U)$を$2$通りに展開する。まず$X + (T + U)$と見て定義を適用し、$(T + U)^m$を二項展開すると、

$$
\\begin{aligned}
F\\bigl(X + (T + U)\\bigr)
&= \\sum_{m=0}^{\\infty} \\bigl(D^{(m)}F\\bigr)(X)\\,(T + U)^m \\\\
&= \\sum_{m=0}^{\\infty} \\bigl(D^{(m)}F\\bigr)(X) \\sum_{k + \\ell = m} \\binom{k + \\ell}{k} T^k U^\\ell
\\end{aligned}
$$

となる。一方、$(X + T) + U$と見て最初に$U$のべきに展開し、続いて各係数$(D^{(\\ell)}F)(X + T)$を$T$のべきに展開すると、

$$
\\begin{aligned}
F\\bigl((X + T) + U\\bigr)
&= \\sum_{\\ell=0}^{\\infty} \\bigl(D^{(\\ell)}F\\bigr)(X + T)\\,U^\\ell \\\\
&= \\sum_{\\ell=0}^{\\infty} \\sum_{k=0}^{\\infty} \\Bigl(D^{(k)}\\bigl(D^{(\\ell)}F\\bigr)\\Bigr)(X)\\,T^k U^\\ell
\\end{aligned}
$$

を得る。両辺の$T^k U^\\ell$の係数を比較すれば<!--mn:mn-39-3-->$D^{(k)}(D^{(\\ell)}F) = \\binom{k + \\ell}{k} D^{(k + \\ell)}F$が得られ、右辺の対称性から$D^{(\\ell)}(D^{(k)}F)$とも等しい。とくに$0$階は恒等写像$(D^{(1)})^0 F = F = F^{(0)} = 0!\\,D^{(0)}F$であり、$\\ell = 1$とした式$D^{(1)}(D^{(k)}F) = (k + 1)D^{(k + 1)}F$と$D^{(1)}H = H'$を用いて$k$について帰納すれば、すべての$k \\ge 0$で$(D^{(1)})^k F = F^{(k)} = k!\\,D^{(k)}F$を得る。したがって$\\operatorname{char}(K) = p > 0$では$p! = 0$ゆえ$(D^{(1)})^p = 0$となる。

::: margin mn-39-3 | 証明のコツ | 両辺の$T^k U^\\ell$の係数を比較すれば
加法定理$F(X + T + U)$を$X + (T + U)$と$(X + T) + U$の$2$通りに見るだけで、煩雑な和の組み替えなしに反復合成則$D^{(k)}D^{(\\ell)} = \\binom{k+\\ell}{k}D^{(k+\\ell)}$が導かれます。
:::

**(4)** 前半：$F = 0$のときは両辺とも$0$で成立する。$F \\ne 0$とし、$K[X, T]$において$G(X + T) = G(X) + H(X, T)$と書く。$G = 0$または$\\deg G = 0$なら$G(X + T) = G(X)$より$H(X, T) = 0$、$\\deg G \\ge 1$なら$H(X, T) = \\sum_{j=1}^{\\deg G} (D^{(j)}G)(X)\\,T^j$である。$F(Y + U) = \\sum_{r=0}^{\\deg F} (D^{(r)}F)(Y)\\,U^r \\in K[Y, U]$（これは$K[Y, U]$の有限多項式恒等式である）に$Y = G(X),\\ U = H(X, T)$を代入すれば、

$$
F\\bigl(G(X + T)\\bigr) = \\sum_{r=0}^{\\deg F} \\bigl(D^{(r)}F\\bigr)\\bigl(G(X)\\bigr)\\,H(X, T)^r
$$

を得る。アフィン式$G(X) = \\alpha X + \\beta$のときは$G(X + T) = (\\alpha X + \\beta) + \\alpha T$ゆえ$H(X, T) = \\alpha T$となり、$T^k$係数を比較して$D^{(k)}(F(\\alpha X + \\beta)) = \\alpha^k (D^{(k)}F)(\\alpha X + \\beta)$を得る（$\\alpha = 0$のときは$F(\\beta + 0\\cdot T) = F(\\beta)$ゆえ$k = 0$で$F(\\beta)$、$k \\ge 1$で$0$となり$0^0 := 1$の規約で一致する）。さらに$F(X) = X^m$（$m \\in \\mathbb{Z}_{\\ge 0}$）と$\\alpha = 1,\\ \\beta = -a$を代入すれば、単項因子$D^{(k)}((X - a)^m)$の公式が得られる。

後半：$\\operatorname{char}(K) = p > 0$（$p = 2$も含む）とする。<!--ref:finite-fields#lem-33-1|第{n}章 補題 {n}.1-->[第33章 補題 33.1](./ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref--> (3)（あるいは<!--ref:frobenius-orbits#sec-34-1|第{n}章 §{n}.1-->[第34章 §34.1](./ch34-frobenius-orbits.md#sec-34-1)<!--/ref-->）より、任意の$A, B \\in K[X, T]$に対して$(A + B)^p = A^p + B^p$および帰納法により$(A + B)^q = A^q + B^q$（$q = p^r$）が成り立つ。

$B = 0$（零多項式）のときは$B^q = 0$および$D^{(j)}0 = 0$より主張の式はすべての$k \\ge 0$で$0 = 0$となって成立する。以下$B \\ne 0$（$M := \\deg B \\in \\mathbb{Z}_{\\ge 0}$）とする。$B(X + T) = \\sum_{j=0}^M (D^{(j)}B)(X)\\,T^j$の両辺を$q$乗し、$q$乗の加法性を繰り返し適用すると、

$$
\\begin{aligned}
\\bigl(B(X + T)\\bigr)^q
&= \\left(\\sum_{j=0}^{M} \\bigl(D^{(j)}B\\bigr)(X)\\,T^j\\right)^{\\!q} \\\\
&= \\sum_{j=0}^{M} \\bigl(D^{(j)}B(X)\\bigr)^q\\,T^{jq}
\\end{aligned}
$$

が得られる。右辺には$q$の倍数のべき$T^{jq}$しか現れないため、$T^k$の係数は$q \\mid k$なら$(D^{(k/q)}B(X))^q$、$q \\nmid k$なら$0$である。とくに$B(X) = X$とおけば$(X + T)^q = X^q + T^q$より$D^{(k)}(X^q)$の式を得る。

最後に任意の$A, B \\in K[X]$と$0 \\le k < q$に対して、積の法則(2)の和$\\sum_{i=0}^k (D^{(i)}A)(D^{(k - i)}(B^q))$では$0 \\le k - i < q$より$k - i = 0$すなわち$i = k$の項以外はすべて消え、$D^{(0)}(B^q) = B^q$から$D^{(k)}(A B^q) = (D^{(k)}A)B^q$を得る。$\\blacksquare$

::: tip ここを覚えておこう（後の章への伏線）
最後の公式$D^{(k)}(A(X)B(X)^q) = (D^{(k)}A(X))B(X)^q$（$0 \\le k < q$）は、次章（<!--ch:quadratic-twists-auxiliary-->[第40章](./ch40-quadratic-twists-and-auxiliary-polynomials.md)<!--/ch-->）から<!--ch:stepanov-->[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->にかけて展開するステパノフ法で中心的な役割を果たす。ステパノフ法では補助多項式を$P(X) = \\sum_{j} A_j(X) X^{jq}$のような形で構成するが、階数$k$が$q$未満である限り、$q$乗因子$X^{jq}$や$f(X)^q$はハッセ微分$D^{(k)}$の外へそのまま取り出せるのである。
:::

---

### 低標数での計算例（$p = 2, 3$）

小さな標数$p = 2, 3$で具体的な計算を検算しておこう。

**例 1（$p = 2$での符号と消滅）**
$\\mathbb{F}_2$上の多項式$F(X) = X^4 - 2X^2 + 1 \\in \\mathbb{F}_2[X]$を考える。標数$2$では$-2 \\equiv 0 \\pmod 2$であるから、係数環$\\mathbb{F}_2$上では$F(X) = X^4 + 1 = (X + 1)^4$に等しい。$X \\mapsto X + T$を代入すると、定理 39.1 (4)（$q = 2^2 = 4$）より

$$
F(X + T) = (X + T)^4 + 1 = (X^4 + 1) + 1\\cdot T^4
$$

である。したがって$D^{(0)}F(X) = X^4 + 1$、$D^{(1)}F = D^{(2)}F = D^{(3)}F = 0$、そして$D^{(4)}F(X) = 1$となる。点$c = 1$で評価すると、$D^{(0)}F(1) = D^{(1)}F(1) = D^{(2)}F(1) = D^{(3)}F(1) = 0$であり、$k = 4$で初めて$D^{(4)}F(1) = 1 \\ne 0$が現れる。一方、通常の反復微分は$F'(X) = 4X^3 = 0$の時点で$1$階以降すべて消えている。

**例 2（$p = 3$での因数分解とシフト展開）**
$\\mathbb{F}_3[X]$において$F(X) = (X - 1)^3(X - 2) = (X^3 - 1)(X + 1) = X^4 + X^3 + 2X + 2$をとる。評価点$c = 1$の周りで$X = 1 + T$を代入すると、

$$
\\begin{aligned}
F(1 + T) &= T^3\\bigl((1 + T) - 2\\bigr) \\\\
&= T^3(T - 1) = 2T^3 + T^4
\\end{aligned}
$$

となる。これより$D^{(0)}F(1) = D^{(1)}F(1) = D^{(2)}F(1) = 0$、$D^{(3)}F(1) = 2 \\ne 0$、$D^{(4)}F(1) = 1$と読み取れる。他方、通常微分では$F'(X) = X^3 + 2$、$F''(X) = 0$より$F(1) = F'(1) = F''(1) = 0$となって重複度が少なくとも$3$と分かるが、$3$階以降も恒等的に消えるため通常微分の消滅だけでは重複度$3$と$4$を区別できない（同様に$\\mathbb{F}_3$上の$(X - 1)^3(X + 1)^2$と$(X - 1)^4(X + 1)$を点$X = 1$で比べ、$D^{(k)}$の積の法則で重複度$3$と$4$を見分ける計算は<!--ex:hasse-derivatives#exr-39-4|問題 {n}.4-->[問題 39.4](../exercises/ex39.md#exr-39-4)<!--/ex-->で行う）。

もし$c = 2$（単根）で評価すれば、

$$
\\begin{aligned}
F(2 + T) &= (1 + T)^3 T \\\\
&= (1 + T^3)T = T + T^4
\\end{aligned}
$$

となり、$D^{(0)}F(2) = 0,\\ D^{(1)}F(2) = F'(2) = 1 \\ne 0$（単根の重複度$1$）、$D^{(2)}F(2) = D^{(3)}F(2) = 0,\\ D^{(4)}F(2) = 1$となる。

同じ多項式でも評価点$c$を変えながら$F^{(j)}(c)$と$D^{(j)}F(c)$を並べて比べると、通常微分の消滅とハッセ微分の保存の違いが見て取れる。下の対話型図解では、素数$p$やプリセット多項式を切り替えて両者を直接比較できる。

<a id="fig-39-01"></a>
::: figure fig-39-01 対話型図解 39.1：通常の反復微分とハッセ微分
1. 標数$p = 3$では$j \\ge 3$のとき$j! \\equiv 0 \\pmod 3$となるため、$F(c + T)$における$T^3$以降の非零係数$D^{(j)}F(c)$（既定の$(X - 1)^3,\\ c = 1$では$j = 3$）が通常微分$F^{(j)}(c)$からは失われ、ハッセ微分にだけ残る。
2. $(X - a)^p(X - a - 1)$（$p = 3,\\ a = 1$）で評価点を$c = 1$と$c = 2$に切り替えると、最初の非零位置が$j = 3$（通常微分は全階$0$）と$j = 1$（両微分とも非零）へ移り変わる。
:::

ここまでで多項式環$K[X]$上のハッセ微分$D^{(k)}$と積・反復合成・標数$p$での$q$乗則が出揃った。続いて分母を含む有理関数にも同じ微分を広げるが、初読で補助多項式に絞るなら<!--ref:hasse-derivatives#sec-39-2|§{n}.2-->[§39.2](#sec-39-2)<!--/ref-->は<!--ref:hasse-derivatives#def-39-2|定義 {n}.2-->[定義 39.2](#def-39-2)<!--/ref--> (3)の多項式の重複度を押さえ、<!--ref:hasse-derivatives#thm-39-2|§{n}.3 定理 {n}.2-->[§39.3 定理 39.2](#thm-39-2)<!--/ref--> (1), (3)から<!--ref:hasse-derivatives#sec-39-4|§{n}.4-->[§39.4](#sec-39-4)<!--/ref-->（有理関数自体のハッセ微分則を必要とせず多項式の展開で済む）へ進み、有理関数の場合や<!--ex:hasse-derivatives#exr-39-3|問題 {n}.3-->[問題 39.3](../exercises/ex39.md#exr-39-3)<!--/ex-->で<!--ref:hasse-derivatives#sec-39-2|§{n}.2-->[§39.2](#sec-39-2)<!--/ref-->の詳細に戻ってもよい。

---

<a id="sec-39-2"></a>
## §39.2 有理関数の展開と正則性

::: prereq
### 単元・イデアル・準同型定理・極大イデアルと有理関数体 | <!--ref:polynomial-rings#def-32-1|第{n}章 §{n}.1 定義 {n}.1-->[第32章 §32.1 定義 32.1](./ch32-ideals-and-polynomial-rings.md#def-32-1)<!--/ref-->・<!--ref:polynomial-rings#def-32-2|定義 {n}.2-->[定義 32.2](./ch32-ideals-and-polynomial-rings.md#def-32-2)<!--/ref-->・<!--ref:polynomial-rings#prop-32-1|§{n}.2 命題 {n}.1-->[§32.2 命題 32.1](./ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref-->・<!--ref:polynomial-rings#lem-32-1|補題 {n}.1-->[補題 32.1](./ch32-ideals-and-polynomial-rings.md#lem-32-1)<!--/ref-->・<!--ref:polynomial-rings#lem-32-2|§{n}.3 補題 {n}.2-->[§32.3 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref-->
単元と環準同型、真イデアルが単元を含まないこと、環の準同型定理と極大イデアルの体性特徴づけ、および整域$K[X]$の次数公式と分数体としての有理関数体$K(X)$。

### 多項式上のハッセ微分作用素と基本法則 | <!--ref:hasse-derivatives#def-39-1|§{n}.1 定義 {n}.1-->[§39.1 定義 39.1](#def-39-1)<!--/ref-->・<!--ref:hasse-derivatives#thm-39-1|定理 {n}.1-->[定理 39.1](#thm-39-1)<!--/ref-->
形式展開$F(X + T) = \\sum_{k=0}^{\\infty} (D^{(k)}F)(X)\\,T^k$、積の法則、および反復合成則。
:::

### 具体例から有理関数へ：$\\frac{1}{X + T}$の形式展開

前節では多項式環$K[X]$上でハッセ微分$D^{(k)}$を定義した。後の<!--ref:hasse-derivatives#sec-39-4|§{n}.4-->[§39.4](#sec-39-4)<!--/ref-->では$f(X)^e$のハッセ微分に$f(X)^k$を掛けて$f(X)^e$で割った比$U_k(X)$を有理関数体内で定義し、さらに曲線の点$a$での局所的な振る舞いや極の位数を調べるときには、分母を持つ有理関数自身にもハッセ微分を適用したくなる。最も単純な有理関数$R(X) = \\frac{1}{X}$に$X \\mapsto X + T$を代入してみよう。

等比級数の公式$\\frac{1}{1 + u} = 1 - u + u^2 - u^3 + \\cdots$を形式的な文字式として使うと、

$$
\\begin{aligned}
\\frac{1}{X + T}
&= \\frac{1}{X}\\cdot\\frac{1}{1 + T/X} \\\\
&= \\frac{1}{X}\\sum_{k=0}^{\\infty} (-1)^k\\left(\\frac{T}{X}\\right)^{\\!k} \\\\
&= \\sum_{k=0}^{\\infty} (-1)^k X^{-k - 1}\\,T^k
\\end{aligned}
$$

となる。この展開は収束を考える必要がなく、$(X + T)\\sum_{k=0}^\\infty (-1)^k X^{-k - 1} T^k = 1$が成り立つという意味で純粋に代数的な等式である。

よって$T^k$の係数として$D^{(k)}(X^{-1}) = (-1)^k X^{-k - 1}$が読み取れる。他方、通常の微分を$k$回反復すると商の微分法により$(X^{-1})^{(k)} = (-1)^k k!\\,X^{-k - 1}$となるため、標数$p > 0$の体では$k \\ge p$のとき$k! \\equiv 0 \\pmod p$から$(X^{-1})^{(k)} = 0$へ消滅する。これに対し、ハッセ微分では$X = 1$を代入しても$(D^{(k)}(X^{-1}))(1) = (-1)^k \\ne 0$がすべての$k \\ge 0$で残る。

この計算を一般の有理関数へ広げるため、形式べき級数環における逆元の存在と一意性を確認しよう。

<a id="lem-39-1"></a>
> **補題 39.1（形式べき級数環$R[[T]]$の逆元）**
> $R$を単位元$1_R$を持つ可換環とし、$T$を不定元とする形式べき級数環$R[[T]]$を考える。その元は形式和$B(T) = \\sum_{k=0}^{\\infty} B_k T^k$であり、積はコーシー積
>
> $$
> \\left(\\sum_{i=0}^{\\infty} A_i T^i\\right)\\left(\\sum_{j=0}^{\\infty} B_j T^j\\right)
> := \\sum_{k=0}^{\\infty} \\left(\\sum_{i=0}^{k} A_i B_{k - i}\\right) T^k
> $$
>
> で定める。このとき次が成り立つ。
>
> 1. 形式べき級数$B(T) = \\sum_{k=0}^{\\infty} B_k T^k \\in R[[T]]$が$R[[T]]$内で積の逆元$B(T)^{-1}$を持つための必要十分条件は、定数項$B_0$が$R$の単元であること（すなわち$B_0 \\in R^\\times$）である。
> 2. $B_0 \\in R^\\times$のとき、逆元$C(T) = \\sum_{k=0}^{\\infty} C_k T^k$は一意に定まり、各係数$C_k \\in R$は漸化式
>
>    $$
>    \\begin{aligned}
>    C_0 &= B_0^{-1}, \\\\
>    C_k &= -B_0^{-1}\\sum_{i=1}^{k} B_i C_{k - i} \\quad (k \\ge 1)
>    \\end{aligned}
>    $$
>
>    によって逐次的に計算される。

**証明.** もし$B(T)C(T) = 1_R$を満たす$C(T) = \\sum_{k=0}^{\\infty} C_k T^k \\in R[[T]]$が存在すれば、両辺の定数項（$T^0$の係数）を比較して$B_0 C_0 = 1_R$、よって$B_0 \\in R^\\times$が必要である。

逆に$B_0 \\in R^\\times$と仮定すると、等式$B(T)C(T) = 1_R$は$k = 0$で$B_0 C_0 = 1_R$、$k \\ge 1$で$\\sum_{i=0}^k B_i C_{k - i} = 0$が成り立つことと同値である。$B_0 \\in R^\\times$ゆえ$k = 0$から$C_0 = B_0^{-1}$が一意に定まり、$k \\ge 1$の式を$B_0 C_k + \\sum_{i=1}^k B_i C_{k - i} = 0$と変形して$B_0^{-1}$を掛ければ、$C_0, \\dots, C_{k - 1}$から$C_k$が漸化式によりただ一通りに定まる。こうして定めた$C(T)$が$B(T)C(T) = 1_R$を満たすため、存在と一意性が示された。$\\blacksquare$

---

### 有理関数のハッセ微分と局所環$\\mathcal{O}_a$

補題 39.1 を用いれば、任意の多項式$Q(X) \\in K[X] \\setminus \\{0\\}$に対し、形式べき級数

$$
Q(X + T) = Q(X) + \\sum_{k=1}^{\\deg Q} \\bigl(D^{(k)}Q\\bigr)(X)\\,T^k \\in K(X)[[T]]
$$

の定数項は$Q(X) \\in K(X)^\\times$であるため、$K(X)[[T]]$内で逆元$Q(X + T)^{-1}$がただ一つ存在する。これを用いて有理関数体$K(X)$上のハッセ微分作用素を定義できる。

<a id="def-39-2"></a>
> **定義 39.2（有理関数体$K(X)$上のハッセ微分と点$a$での正則性・重複度）**
> 任意の体$K$上の有理関数体$K(X)$を考える。
>
> 1. **有理関数のハッセ微分**
>    任意の有理関数$R(X) = \\frac{P(X)}{Q(X)} \\in K(X)$（$P, Q \\in K[X],\\ Q \\ne 0$）に対して、$K(X)[[T]]$内の積
>
>    $$
>    R(X + T) := P(X + T)\\,Q(X + T)^{-1} = \\sum_{k=0}^{\\infty} \\bigl(D^{(k)}R\\bigr)(X)\\,T^k
>    $$
>
>    によって定まる$T^k$の係数$(D^{(k)}R)(X) \\in K(X)$を、$R$の第$k$ハッセ導関数という。これは分数表示$R = P/Q$の選び方に依らず一意に定まる。
> 2. **点$a$で正則な有理関数の環（局所環）$\\mathcal{O}_a$**
>    点$a \\in K$に対して、$a$で分母が消えない表現を持つ有理関数全体の集合を
>
>    $$
>    \\mathcal{O}_a := \\left\\{\\frac{P(X)}{Q(X)} \\in K(X) : P, Q \\in K[X],\\ Q(a) \\ne 0\\right\\}
>    $$
>
>    とおく。$R \\in \\mathcal{O}_a$に対しては、$Q(a) \\ne 0$を満たす表示$R = P/Q$（$P, Q \\in K[X]$）を用いて評価値$R(a) := \\frac{P(a)}{Q(a)} \\in K$を定めると、これは$Q(a) \\ne 0$を満たす表示の選び方に依らず一意に定まり、$\\mathcal{O}_a$は$K[X] \\subset \\mathcal{O}_a \\subset K(X)$を満たす部分環（局所環）になる。
> 3. **零点の重複度**
>    多項式$F \\in K[X]$および非負整数$m \\in \\mathbb{Z}_{\\ge 0}$に対し、$(X - a)^m \\mid F(X)$が$K[X]$内で成り立つとき、$F$は点$X = a$で**重複度$m$以上**（multiplicity at least $m$）の零点を持つという。同様に$R \\in \\mathcal{O}_a$に対し、ある$S \\in \\mathcal{O}_a$が存在して$R(X) = (X - a)^m S(X)$と書けるとき、$R$は$X = a$で重複度$m$以上の零点を持つという。なお$m = 0$の条件は$a$が根（零点）でない場合（$F(a) \\ne 0$や$R(a) \\ne 0$）も含めて常に成立する。$F \\ne 0$または$R \\ne 0$のとき、この条件を満たす最大の$m \\in \\mathbb{Z}_{\\ge 0}$を点$a$における**零点重複度**（または位数）と呼び、$\\operatorname{ord}_a(F)$（あるいは$\\operatorname{ord}_a(R)$）と書く（$F(a) \\ne 0$または$R(a) \\ne 0$のときは$\\operatorname{ord}_a = 0$である）。

定義の整合性を確認しておく。なおここで「点$a$で正則」とは極限や収束半径を使う解析的意味ではなく、「$a$で分母が消えない分数表示を持つ」という純粋に代数的な意味である。まず$R = P/Q = P_1/Q_1$（$P, Q, P_1, Q_1 \\in K[X],\\ Q, Q_1 \\ne 0$）であれば$P Q_1 = P_1 Q$であり、準同型代入$X \\mapsto X + T$で$P(X + T)Q_1(X + T) = P_1(X + T)Q(X + T)$が成り立つ。可逆元$Q(X + T)^{-1}Q_1(X + T)^{-1}$を掛ければ$P(X + T)Q(X + T)^{-1} = P_1(X + T)Q_1(X + T)^{-1}$を得るから、$D^{(k)}R$は分数表示の選び方に依存しない。

同様に$R \\in \\mathcal{O}_a$について、$Q(a) \\ne 0$かつ$Q_1(a) \\ne 0$を満たす$2$つの表示$R = P/Q = P_1/Q_1$では$P(a)Q_1(a) = P_1(a)Q(a)$より$\\frac{P(a)}{Q(a)} = \\frac{P_1(a)}{Q_1(a)}$となって$R(a)$は一意に定まる。また$Q_1(a) \\ne 0$かつ$Q_2(a) \\ne 0$なら$(Q_1 Q_2)(a) = Q_1(a)Q_2(a) \\ne 0$ゆえ$\\mathcal{O}_a$は和・積で閉じて$K[X] \\subset \\mathcal{O}_a \\subset K(X)$なる部分環をなし、点評価$\\mathrm{ev}_a\\colon \\mathcal{O}_a \\to K,\\ R \\mapsto R(a)$は環準同型になる。

さらに$\\mathcal{O}_a$が**局所環**（極大イデアルが唯一の可換環）であることも確かめよう。定数多項式$c \\in K \\subset \\mathcal{O}_a$に対して$\\mathrm{ev}_a(c) = c$ゆえ$\\mathrm{ev}_a$は全射であり、<!--ref:polynomial-rings#prop-32-1|第{n}章 命題 {n}.1-->[第32章 命題 32.1](./ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref--> (1)と<!--ref:polynomial-rings#lem-32-1|補題 {n}.1-->[補題 32.1](./ch32-ideals-and-polynomial-rings.md#lem-32-1)<!--/ref--> (2)より$\\mathcal{O}_a / \\ker(\\mathrm{ev}_a) \\cong K$（体）であるから、核$\\mathfrak{m}_a := \\ker(\\mathrm{ev}_a) = \\{R \\in \\mathcal{O}_a : R(a) = 0\\}$は$\\mathcal{O}_a$の極大イデアルである。他方、核外の元$R = P/Q \\in \\mathcal{O}_a \\setminus \\mathfrak{m}_a$（$Q(a) \\ne 0$）は$P(a) \\ne 0$ゆえ逆元$1/R = Q/P$が$\\mathcal{O}_a$内にあり単元となる。逆に単元$U \\in \\mathcal{O}_a^\\times$は$U(a)(U^{-1})(a) = 1_K \\ne 0_K$より$\\mathfrak{m}_a$に属さない。したがって$\\mathcal{O}_a$の非単元全体はちょうど核$\\mathfrak{m}_a$に一致し、真のイデアルは単元を含まない（<!--ref:polynomial-rings#def-32-2|第{n}章 定義 {n}.2-->[第32章 定義 32.2](./ch32-ideals-and-polynomial-rings.md#def-32-2)<!--/ref-->）ためすべての真イデアルが$\\mathfrak{m}_a$に含まれ、$\\mathfrak{m}_a$は$\\mathcal{O}_a$の唯一の極大イデアルとなる<!--mn:mn-39-4-->。

::: margin mn-39-4 | 記号の補足 | 唯一の極大イデアルとなる
代数学では$\\mathcal{O}_a$を多項式環$K[X]$の極大イデアル$(X - a)$における局所化環と呼びます。ここでは専門用語を前提とせず、単に「分母が点$a$で消えない表示を持つ有理関数」の環と覚えておけば十分です。なお$R = 0$に対してはすべての$m \\ge 0$で$(X - a)^m \\mid 0$が成り立つため、$\\operatorname{ord}_a(0)$は有限値として定義しません。
:::

最後に、定義 39.2 (3)における最大の$m \\in \\mathbb{Z}_{\\ge 0}$の存在を確認しておく。非零多項式$F \\in K[X] \\setminus \\{0\\}$に対しては、$(X - a)^m \\mid F(X)$から<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (1)の次数評価$m \\le \\deg F$が従うため、最大の$m$が必ず存在する。また非零有理関数$R \\in \\mathcal{O}_a \\setminus \\{0\\}$に対する最大の$m$の存在は、次節の<!--ref:hasse-derivatives#thm-39-2|定理 {n}.2-->[定理 39.2](#thm-39-2)<!--/ref--> (2)の証明の中で確認する。

<a id="prop-39-1"></a>
> **命題 39.1（有理関数上のハッセ微分の演算規則と点評価の整合性）**
> 任意の体$K$上の有理関数体$K(X)$において、次が成り立つ。
>
> 1. **基本法則の拡張**
>    任意の$R, S \\in K(X)$と$a, b \\in K$および$k, \\ell \\in \\mathbb{Z}_{\\ge 0}$に対して、
>    - 線形性：$D^{(k)}(aR + bS) = a D^{(k)}R + b D^{(k)}S$、
>    - 一般ライプニッツ則：$D^{(k)}(RS) = \\sum_{i=0}^k (D^{(i)}R)(D^{(k - i)}S)$、
>    - 反復合成則：$D^{(k)}(D^{(\\ell)}R) = \\binom{k + \\ell}{k} D^{(k + \\ell)}R$
>    が成り立つ。
> 2. **逆数漸化式と負べき単項式の公式**
>    $Q \\in K(X)^\\times$に対して$D^{(0)}(Q^{-1}) = Q^{-1}$であり、すべての$k \\ge 1$で
>
>    $$
>    D^{(k)}\\bigl(Q^{-1}\\bigr) = -Q^{-1}\\sum_{i=1}^{k} \\bigl(D^{(i)}Q\\bigr)\\,D^{(k - i)}\\bigl(Q^{-1}\\bigr)
>    $$
>
>    が成り立つ。とくに任意の$c \\in K$、$n \\in \\mathbb{N}$、$k \\in \\mathbb{Z}_{\\ge 0}$に対して、
>
>    $$
>    D^{(k)}\\bigl((X - c)^{-n}\\bigr) = (-1)^k \\binom{n + k - 1}{k}(X - c)^{-n - k}
>    $$
>
>    が成立する。
> 3. **局所環$\\mathcal{O}_a$の保存と評価の可換性**
>    $R = P/Q \\in \\mathcal{O}_a$（$P, Q \\in K[X],\\ Q(a) \\ne 0$）ならば、すべての$k \\in \\mathbb{Z}_{\\ge 0}$に対して$Q(X)^{k + 1}\\,(D^{(k)}R)(X) \\in K[X]$が成り立つ。とくに$D^{(k)}R \\in \\mathcal{O}_a$であり、評価値$(D^{(k)}R)(a) \\in K$は$K[[T]]$内の展開$P(a + T)\\,Q(a + T)^{-1}$の$T^k$の係数に一致する。

**証明.** **(1)** 定義 39.2 (1)より写像$R \\mapsto R(X + T) := P(X + T)Q(X + T)^{-1}$は$K(X) \\to K(X)[[T]]$の$K$-代数準同型である。実際、$R_1 + R_2 = \\frac{P_1 Q_2 + P_2 Q_1}{Q_1 Q_2}$の像は

$$
\\begin{aligned}
&\\bigl(P_1(X + T)Q_2(X + T) + P_2(X + T)Q_1(X + T)\\bigr) \\\\
&\\quad \\times Q_1(X + T)^{-1}Q_2(X + T)^{-1} \\\\
&= R_1(X + T) + R_2(X + T)
\\end{aligned}
$$

となり、積も同様である。したがって線形性と積の法則は$T^k$の係数比較から従う。

反復合成則を示すため、反復形式べき級数環$K(X)[[T]][[U]] := \\bigl(K(X)[[T]]\\bigr)[[U]]$を考える。まず$Q(X + T) \\in K(X)[[T]]$は定数項$Q(X) \\in K(X)^\\times$を持つため補題 39.1 より$K(X)[[T]]$の単元である。次に$R_0 := K(X)[[T]]$上のべき級数環$R_0[[U]]$において、

$$
Q(X + T + U) = \\sum_{\\ell=0}^{\\deg Q} \\bigl(D^{(\\ell)}Q\\bigr)(X + T)\\,U^\\ell
$$

の定数項（$U^0$の係数）は$Q(X + T) \\in R_0^\\times$であるから、再び補題 39.1 により$Q(X + T + U)^{-1} \\in K(X)[[T]][[U]]$がただ一つ存在する。

まず、$R(X + V) = \\sum_{m=0}^\\infty (D^{(m)}R)(X)\\,V^m \\in K(X)[[V]]$へ$V = T + U$を代入する。$(T + U)^m = \\sum_{k + \\ell = m}\\binom{k + \\ell}{k}T^k U^\\ell$の各項は総次数$k + \\ell = m$の項にしか寄与せず、各$T^k U^\\ell$（$m = k + \\ell$）ごとに係数が有限和になるため、代入写像$K(X)[[V]] \\to K(X)[[T]][[U]]$は良定義な環準同型となる。よって等式$Q(X + V)R(X + V) = P(X + V)$の像に$Q(X + T + U)^{-1}$を掛けると、

$$
\\begin{aligned}
Q(X + T + U)^{-1}P(X + T + U)
&= \\sum_{m=0}^{\\infty} \\bigl(D^{(m)}R\\bigr)(X)\\,(T + U)^m \\\\
&= \\sum_{\\ell=0}^{\\infty} \\left(\\sum_{k=0}^{\\infty} \\binom{k + \\ell}{k}\\bigl(D^{(k + \\ell)}R\\bigr)(X)\\,T^k\\right) U^\\ell
\\end{aligned}
$$

が得られる。

一方、$K(X)[[U]]$における定義式$Q(X + U)\\sum_{\\ell=0}^\\infty (D^{(\\ell)}R)(X)\\,U^\\ell = P(X + U)$に対して、$K$-代数準同型$K(X) \\to K(X)[[T]],\\ X \\mapsto X + T$を$U^\\ell$の係数ごとに適用すると、$K(X)[[T]][[U]]$内で

$$
Q(X + T + U)\\sum_{\\ell=0}^{\\infty} \\bigl(D^{(\\ell)}R\\bigr)(X + T)\\,U^\\ell = P(X + T + U)
$$

が成り立つ。ここで各$D^{(\\ell)}R \\in K(X)$を定義 39.2 (1)により$\\bigl(D^{(\\ell)}R\\bigr)(X + T) = \\sum_{k=0}^{\\infty} \\bigl(D^{(k)}(D^{(\\ell)}R)\\bigr)(X)\\,T^k$と展開し、両辺に$Q(X + T + U)^{-1}$を掛けると、

$$
\\begin{aligned}
Q(X + T + U)^{-1}P(X + T + U)
&= \\sum_{\\ell=0}^{\\infty} \\bigl(D^{(\\ell)}R\\bigr)(X + T)\\,U^\\ell \\\\
&= \\sum_{\\ell=0}^{\\infty} \\left(\\sum_{k=0}^{\\infty} \\Bigl(D^{(k)}\\bigl(D^{(\\ell)}R\\bigr)\\Bigr)(X)\\,T^k\\right) U^\\ell
\\end{aligned}
$$

を得る。

上の$2$つの表示の右辺はともに$Q(X + T + U)^{-1}P(X + T + U)$に等しいので、各$U^\\ell$の係数、続いて各$T^k$の係数を比較すれば、定理 39.1 (3)と同様に$D^{(k)}(D^{(\\ell)}R) = \\binom{k + \\ell}{k}D^{(k + \\ell)}R$が従う。

**(2)** 補題 39.1 (2)を環$K(X)$とべき級数$B(T) = Q(X + T) = \\sum_{i=0}^\\infty (D^{(i)}Q)(X) T^i$に適用すると、逆元$Q(X + T)^{-1} = \\sum_{k=0}^\\infty (D^{(k)}(Q^{-1}))(X) T^k$の各係数が漸化式そのものを与える。

負べき$(X - c)^{-n}$の公式は、まず$n = 1$の場合から確かめる。$K(X)[[T]]$内で

$$
\\begin{aligned}
\\bigl((X - c) + T\\bigr)\\sum_{k=0}^{\\infty} (-1)^k (X - c)^{-k - 1}\\,T^k
&= \\sum_{k=0}^{\\infty} (-1)^k (X - c)^{-k}\\,T^k \\\\
&\\quad + \\sum_{k=0}^{\\infty} (-1)^k (X - c)^{-k - 1}\\,T^{k + 1} \\\\
&= 1
\\end{aligned}
$$

（$k \\ge 1$の項が$(-1)^k + (-1)^{k - 1} = 0$と相殺する）となるから、逆元の一意性より$((X - c) + T)^{-1} = \\sum_{k=0}^\\infty (-1)^k (X - c)^{-k - 1} T^k$である。

一般の$n \\in \\mathbb{N}$に対しては、整数係数の形式べき級数環$\\mathbb{Z}[[u]]$において$(1 + u)^{-1} = \\sum_{m=0}^\\infty (-1)^m u^m$を$n$乗する。すると$(1 + u)^{-n}$における$u^k$の係数は、$m_1 + \\cdots + m_n = k$を満たす非負整数の組$(m_1, \\dots, m_n) \\in \\mathbb{Z}_{\\ge 0}^n$の個数に符号$(-1)^k$を付けたものになる。各組は一列に並べた$k + (n - 1)$箇所から$k$個の印と$n - 1$本の仕切りの位置を選ぶ配置と$1$対$1$に対応するため、この組の個数は$\\binom{n + k - 1}{k}$に等しい。この恒等式を体$K$の素体へ写し、$u = \\frac{T}{X - c} \\in K(X)[[T]]$を代入すれば、

$$
\\begin{aligned}
\\bigl((X - c) + T\\bigr)^{-n}
&= (X - c)^{-n}\\left(1 + \\frac{T}{X - c}\\right)^{\\!-n} \\\\
&= \\sum_{k=0}^{\\infty} (-1)^k \\binom{n + k - 1}{k}(X - c)^{-n - k}\\,T^k
\\end{aligned}
$$

を得る。$T^k$の係数を比較すれば求める式となる。

**(3)** まず$k$に関する強い帰納法で、すべての$k \\ge 0$について$Q(X)^{k + 1} D^{(k)}(Q^{-1}) \\in K[X]$を示す。$k = 0$では$Q\\cdot Q^{-1} = 1 \\in K[X]$である。ある$k \\ge 1$で$0 \\le j < k$に対して成り立つと仮定すると、(2)の漸化式に$Q^{k + 1}$を掛けて

$$
\\begin{aligned}
Q^{k + 1} D^{(k)}\\bigl(Q^{-1}\\bigr)
&= -\\sum_{i=1}^{k} \\bigl(D^{(i)}Q\\bigr)\\,Q^{i - 1} \\\\
&\\quad \\times \\Bigl(Q^{k - i + 1}\\,D^{(k - i)}\\bigl(Q^{-1}\\bigr)\\Bigr)
\\end{aligned}
$$

を得る。右辺の各因子は$i \\ge 1$ゆえ$Q^{i - 1} \\in K[X]$、また帰納法の仮定より$Q^{k - i + 1} D^{(k - i)}(Q^{-1}) \\in K[X]$であるから、全体も$K[X]$に属する。したがって$R = P\\cdot Q^{-1}$にライプニッツ則(1)を適用し$Q^{k + 1}$を掛けると、

$$
\\begin{aligned}
Q^{k + 1} D^{(k)}R
&= \\sum_{i=0}^{k} \\bigl(D^{(i)}P\\bigr)\\,Q^{i} \\\\
&\\quad \\times \\Bigl(Q^{k - i + 1}\\,D^{(k - i)}\\bigl(Q^{-1}\\bigr)\\Bigr) \\in K[X]
\\end{aligned}
$$

となる。ここで$Q(a) \\ne 0$ならば$Q(a)^{k + 1} \\ne 0$であるから、$D^{(k)}R \\in \\mathcal{O}_a$である。

最後に、評価準同型$\\mathrm{ev}_a\\colon \\mathcal{O}_a \\to K,\\ S \\mapsto S(a)$を係数ごとに拡張した環準同型$\\mathcal{O}_a[[T]] \\to K[[T]]$を考える。いま示したように$R(X + T) = \\sum_{k=0}^\\infty (D^{(k)}R)(X) T^k$は$\\mathcal{O}_a[[T]]$に属し、等式$Q(X + T)\\,R(X + T) = P(X + T)$が$\\mathcal{O}_a[[T]]$内で成り立っている。これに項別評価$\\mathrm{ev}_a$を適用すれば、$K[[T]]$内で

$$
Q(a + T)\\,\\sum_{k=0}^{\\infty} \\bigl(D^{(k)}R\\bigr)(a)\\,T^k = P(a + T)
$$

を得る。$Q(a) \\ne 0$ゆえ$Q(a + T) \\in K[[T]]^\\times$であり、両辺に$Q(a + T)^{-1}$を掛ければ$(D^{(k)}R)(a)$が$P(a + T)Q(a + T)^{-1}$の$T^k$係数に一致することが従う。$\\blacksquare$

ここまででハッセ微分は有理関数体$K(X)$および局所環$\\mathcal{O}_a$全体へ整合的に拡張された。次節ではこれを使って、標数$p$でも壊れない零点重複度の特徴づけと根の個数不等式を証明する。

---

<a id="sec-39-3"></a>
## §39.3 ハッセ微分による零点重複度の特徴づけと根の個数不等式

::: prereq
### 体の無零因子性・多項式の根の個数上界と一意分解 | <!--ref:polynomial-rings#def-32-1|第{n}章 §{n}.1 定義 {n}.1-->[第32章 §32.1 定義 32.1](./ch32-ideals-and-polynomial-rings.md#def-32-1)<!--/ref-->・<!--ref:polynomial-rings#lem-32-2|§{n}.3 補題 {n}.2-->[§32.3 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref-->・<!--ref:polynomial-rings#thm-32-1|§{n}.4 定理 {n}.1-->[§32.4 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref-->
体が零因子を持たないこと、体上の$d$次非零多項式の根は高々$d$個であること、および$K[X]$における既約多項式分解の一意性と次数の加法性。

### 有限体$\\mathbb{F}_q$における$a^{q - 1} = 1$と乗法群の巡回性 | <!--ref:finite-fields#prop-33-1|第{n}章 §{n}.1 命題 {n}.1-->[第33章 §33.1 命題 33.1](./ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref-->・<!--ref:finite-fields#lem-33-2|§{n}.2 補題 {n}.2-->[§33.2 補題 33.2](./ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref-->
有限体$\\mathbb{F}_q$の任意の元$a \\in \\mathbb{F}_q$で$a^q = a$、非零元$a \\in \\mathbb{F}_q^\\times$で$a^{q - 1} = 1$が成り立つこと、および乗法群$\\mathbb{F}_q^\\times$の巡回性。

### 多項式と有理関数上のハッセ微分・局所環$\\mathcal{O}_a$ | <!--ref:hasse-derivatives#def-39-1|§{n}.1 定義 {n}.1-->[§39.1 定義 39.1](#def-39-1)<!--/ref-->・<!--ref:hasse-derivatives#thm-39-1|定理 {n}.1-->[定理 39.1](#thm-39-1)<!--/ref-->・<!--ref:hasse-derivatives#def-39-2|§{n}.2 定義 {n}.2-->[§39.2 定義 39.2](#def-39-2)<!--/ref-->・<!--ref:hasse-derivatives#prop-39-1|命題 {n}.1-->[命題 39.1](#prop-39-1)<!--/ref-->
$D^{(k)}((X - a)^m)$の公式、標数$p$での$q$乗則、局所環$\\mathcal{O}_a$における正則性と重複度の定義、および$D^{(k)}\\mathcal{O}_a \\subset \\mathcal{O}_a$。
:::

### 重複度の特徴づけと根の個数不等式

これまでの準備を用いて、標数$p$でも成り立つ重複度の判定定理を証明する。

<a id="thm-39-2"></a>
> **定理 39.2（ハッセ微分による重複度の特徴づけと根の個数不等式）**
> 任意の体$K$、点$a \\in K$、および非負整数$m \\in \\mathbb{Z}_{\\ge 0}$に対して、次が成り立つ。
>
> 1. **多項式の有限テイラー展開と重複度同値**
>    すべての多項式$F \\in K[X]$に対して恒等式
>
>    $$
>    F(X) = \\sum_{k=0}^{\\deg F} \\bigl(D^{(k)}F\\bigr)(a)\\,(X - a)^k
>    $$
>
>    が成り立つ（$F = 0$のときは右辺を$0$とする）。したがって
>
>    $$
>    (X - a)^m \\mid F(X)
>    \\iff
>    \\forall\\, 0 \\le k < m,\\ \\bigl(D^{(k)}F\\bigr)(a) = 0
>    $$
>
>    が成り立つ（$m = 0$のときは両辺とも常に成立し、$a$が根でない場合も含む）。とくに$F \\ne 0$のとき、$\\operatorname{ord}_a(F) = m_0$であることと、「すべての$0 \\le k < m_0$で$(D^{(k)}F)(a) = 0$かつ$(D^{(m_0)}F)(a) \\ne 0$」であることは同値である。
> 2. **点$a$で正則な有理関数の重複度同値**
>    $R \\in \\mathcal{O}_a$に対しても、$R$が点$X = a$で重複度$m$以上の零点を持つこと（定義 39.2 (3)）と、すべての$0 \\le k < m$に対して$(D^{(k)}R)(a) = 0$が成り立つことは同値である。とくに$R \\ne 0$のとき、$\\operatorname{ord}_a(R)$は$(D^{(k)}R)(a) \\ne 0$となる最小の$k \\in \\mathbb{Z}_{\\ge 0}$に一致する。
> 3. **重複度込みの根の個数と次数の基本不等式**
>    多項式$F \\in K[X]$が**恒等的に零でない**（$F \\ne 0$）とし、相異なる点$a_1, \\dots, a_s \\in K$と非負整数$m_1, \\dots, m_s \\in \\mathbb{Z}_{\\ge 0}$に対して各$i \\in \\{1, \\dots, s\\}$で
>
>    $$
>    \\forall\\, 0 \\le k < m_i,\\quad \\bigl(D^{(k)}F\\bigr)(a_i) = 0
>    $$
>
>    が成り立つならば、$\\prod_{i=1}^s (X - a_i)^{m_i} \\mid F(X)$が成り立ち、とくに次数の基本不等式
>
>    $$
>    \\sum_{i=1}^{s} m_i \\le \\deg F
>    $$
>
>    が成立する。

**証明.** **(1)** $F = 0$のときは両辺$0$、かつすべての$k$で$(D^{(k)}0)(a) = 0$および$(X - a)^m \\mid 0$となるため成立する。$F \\ne 0$とし、多項式環$K[X, T]$における定義式$F(X + T) = \\sum_{k=0}^{\\deg F} (D^{(k)}F)(X)\\,T^k$に対し、準同型代入$X \\mapsto a,\\ T \\mapsto X - a$（すなわち$X + T \\mapsto X$）を施せば、

$$
F(X) = \\sum_{k=0}^{\\deg F} \\bigl(D^{(k)}F\\bigr)(a)\\,(X - a)^k
$$

という有限テイラー展開が得られる<!--mn:mn-39-5-->。ここで$m = 0$のときは条件$\\forall\\, 0 \\le k < 0$は空真であり$(X - a)^0 = 1 \\mid F$も自明なので成り立つ。$m \\ge 1$のとき、もしすべての$0 \\le k < m$で$(D^{(k)}F)(a) = 0$であれば、展開は$k \\ge m$の項のみから成るため$(X - a)^m$を括り出せて$(X - a)^m \\mid F(X)$となる。

::: margin mn-39-5 | 代入による導出 | 有限テイラー展開が得られる
定義 39.1 の等式$F(X + T) = \\sum (D^{(k)}F)(X) T^k$に$X = a,\\ T = X - a$を代入するだけで、標数$0$・標数$p$の別なく任意の体上で有限テイラー展開が得られます。
:::

逆に$(X - a)^m \\mid F(X)$ならばある$G \\in K[X]$で$F(X) = (X - a)^m G(X)$と書ける。ここで$X \\mapsto a + T$と置いて$K[T]$内で

$$
\\sum_{k=0}^{\\deg F} \\bigl(D^{(k)}F\\bigr)(a)\\,T^k = F(a + T) = T^m\\,G(a + T)
$$

の$T^k$係数を比較すれば、$0 \\le k < m$の係数はすべて$0$でなければならない。後段の$\\operatorname{ord}_a(F) = m_0$との同値性は、$m_0$が$(X - a)^m \\mid F$を満たす最大の整数（すなわち$(X - a)^{m_0} \\mid F$かつ$(X - a)^{m_0 + 1} \\nmid F$）であることから直ちに従う。

**(2)** $R = P/Q \\in \\mathcal{O}_a$（$P, Q \\in K[X],\\ Q(a) \\ne 0$）とする。もし$R$が$X = a$で重複度$m$以上の零点を持つなら、定義 39.2 (3)より$R(X) = (X - a)^m S(X)$を満たす$S \\in \\mathcal{O}_a$が存在する。$S \\in \\mathcal{O}_a$ゆえ命題 39.1 (3)よりすべての$j \\ge 0$で$D^{(j)}S \\in \\mathcal{O}_a$であり、一般ライプニッツ則（命題 39.1 (1)）を$R = (X - a)^m S$に適用して$X = a$で評価すると、$0 \\le k < m$に対しては定理 39.1 (4)より$D^{(i)}((X - a)^m)(a) = \\binom{m}{i}(a - a)^{m - i} = 0$（$0 \\le i \\le k < m$）となるため、すべての$0 \\le k < m$で$(D^{(k)}R)(a) = 0$を得る。

逆にすべての$0 \\le k < m$で$(D^{(k)}R)(a) = 0$であると仮定する。命題 39.1 (3)より、$Q(a) \\ne 0$かつ$K[[T]]$内で

$$
P(a + T) = Q(a + T)\\sum_{k=0}^{\\infty} \\bigl(D^{(k)}R\\bigr)(a)\\,T^k
$$

が成り立つ。右辺のべき級数は$0 \\le k < m$の係数がすべて$0$なので、多項式$P(a + T) \\in K[T]$も$T^m$で割り切れ、すべての$0 \\le k < m$で$(D^{(k)}P)(a) = 0$となる。よって(1)から$K[X]$内で$(X - a)^m \\mid P(X)$、すなわち$P(X) = (X - a)^m P_1(X)$（$P_1 \\in K[X]$）と書ける。そこで$S(X) := P_1(X)/Q(X) \\in \\mathcal{O}_a$とおけば$R(X) = (X - a)^m S(X)$となり、$R$は$X = a$で重複度$m$以上の零点を持つ。

また$R \\ne 0$のときは$P \\ne 0$ゆえ、$m_0 := \\operatorname{ord}_a(P) \\in \\mathbb{Z}_{\\ge 0}$とおける。任意の$m \\in \\mathbb{Z}_{\\ge 0}$に対し、「$R$が点$a$で重複度$m$以上の零点を持つこと」は「すべての$0 \\le k < m$で$(D^{(k)}R)(a) = 0$」と同値であり、上の議論よりこれは「$(X - a)^m \\mid P(X)$」とも同値である。したがって$m = m_0$では$R$は重複度$m_0$以上の零点を持ち、任意の$m > m_0$に対しては$(X - a)^m \\nmid P(X)$ゆえ$R$は重複度$m$以上を持たない。よって条件を満たす最大の$m \\in \\mathbb{Z}_{\\ge 0}$が存在して$\\operatorname{ord}_a(R) = m_0$と確定する。同時に$(D^{(k)}R)(a) = 0$（$0 \\le k < m_0$）かつ$(D^{(m_0)}R)(a) \\ne 0$が成り立ち、$\\operatorname{ord}_a(R)$は$(D^{(k)}R)(a) \\ne 0$となる最小の$k \\in \\mathbb{Z}_{\\ge 0}$に一致する。

**(3)** 各$i \\in \\{1, \\dots, s\\}$に対して(1)より$(X - a_i)^{m_i} \\mid F(X)$である。点$a_1, \\dots, a_s$は相異なるため、$1$次モニック多項式$X - a_i$は互いに相異なる既約多項式である。<!--ref:polynomial-rings#thm-32-1|第{n}章 定理 {n}.1-->[第32章 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (2)の一意分解により、$F \\ne 0$の素因数分解における各$X - a_i$の指数$\\nu_{X - a_i}(F)$は$m_i$以上となるから、積$\\prod_{i=1}^s (X - a_i)^{m_i}$も$F(X)$を割り切る。よってある非零多項式$H \\in K[X] \\setminus \\{0\\}$が存在して$F(X) = H(X)\\prod_{i=1}^s (X - a_i)^{m_i}$と書け、両辺の次数を比較すれば

$$
\\deg F = \\deg H + \\sum_{i=1}^{s} m_i \\ge \\sum_{i=1}^{s} m_i
$$

が従う。$\\blacksquare$

定理 39.2 (3)を用いる際の重要な注意は、**「$F(X) \\ne 0$（恒等的に零でない）」という仮定を外すと不等式が成り立たない**ことである。もし$F(X)$が零多項式であれば、任意の点の集合上でどれほど大きな$m_i$を与えても$(D^{(k)}F)(a_i) = 0$が自動的に成立してしまい、次数の上界から点数を抑える論法は使えない。そのため続くステパノフ法では、補助多項式が注目する各点で少なくとも$m$の重複度を持つように係数組を線形代数で構成すること（<!--ch:quadratic-twists-auxiliary-->[第40章](./ch40-quadratic-twists-and-auxiliary-polynomials.md)<!--/ch-->）と並行して、その補助多項式が多項式として恒等的に零でないことを別途証明する（<!--ch:stepanov-->[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->）。

ここまででステパノフ法に必要な「重複度判定と次数下界」の理論はすべて揃った。最後に次節で、具体的な$y^2 = f(x)$の補助多項式に現れる高次べき$f(X)^e$のハッセ微分を低次の多項式$U_k(X)$へ引き下ろす計算公式を整えよう。

---

<a id="sec-39-4"></a>
## §39.4 $f(X)^e$のハッセ微分と多項式次数上界

::: prereq
### 多項式環と有限体の基本性質 | <!--ref:polynomial-rings#def-32-1|第{n}章 §{n}.1 定義 {n}.1-->[第32章 §32.1 定義 32.1](./ch32-ideals-and-polynomial-rings.md#def-32-1)<!--/ref-->・<!--ref:polynomial-rings#lem-32-2|§{n}.3 補題 {n}.2-->[§32.3 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref-->・<!--ref:finite-fields#prop-33-1|第{n}章 §{n}.1 命題 {n}.1-->[第33章 §33.1 命題 33.1](./ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref-->・<!--ref:finite-fields#lem-33-2|§{n}.2 補題 {n}.2-->[§33.2 補題 33.2](./ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref-->
多項式環$\\mathbb{F}_q[X]$の次数公式とその分数体$\\mathbb{F}_q(X)$、$\\mathbb{F}_q$における$a^q = a$、および乗法群$\\mathbb{F}_q^\\times$の巡回性。

### ハッセ微分の基本法則・局所環展開と重複度特徴づけ | <!--ref:hasse-derivatives#def-39-1|§{n}.1 定義 {n}.1-->[§39.1 定義 39.1](#def-39-1)<!--/ref-->・<!--ref:hasse-derivatives#thm-39-1|定理 {n}.1-->[定理 39.1](#thm-39-1)<!--/ref-->・<!--ref:hasse-derivatives#thm-39-2|§{n}.3 定理 {n}.2-->[§39.3 定理 39.2](#thm-39-2)<!--/ref-->
形式展開$F(X + T)$による$D^{(k)}$の定義、ライプニッツ則・標数$p$の$q$乗則、および点$a$での重複度$m$以上とすべての$0 \\le k < m$における$(D^{(k)}F)(a) = 0$の同値性。
:::

最後に、次章（<!--ch:quadratic-twists-auxiliary-->[第40章](./ch40-quadratic-twists-and-auxiliary-polynomials.md)<!--/ch-->）でステパノフ法の補助多項式$P(X)$を構成し、高階のハッセ微分の消滅条件を低次の多項式へ縮約するために用いる補題を証明しておく。

奇素数冪$q$と$e := \\frac{q - 1}{2} \\in \\mathbb{N}$、および次数$d := \\deg f \\ge 1$の多項式$f(X) \\in \\mathbb{F}_q[X]$をとる。次章では$P(X)$の中に$f(X)^e$の因子を含めて$D^{(k)}$を作用させるため$D^{(k)}(f^e)$が現れるが、$d \\ge 1$ゆえ$f(X) \\ne 0$であるから、有理関数体$\\mathbb{F}_q(X)$内で$f(X)^k$を掛けて$f(X)^e$で割った比

$$
U_k(X) := \\frac{f(X)^k\\,D^{(k)}\\bigl(f(X)^e\\bigr)}{f(X)^e}
$$

を定義できる。たとえば$k = 1$で試すと$D^{(1)}(f^e) = e f^{e-1} f'$より$U_1(X) = e\\,f'(X)$となり、元の導関数$D^{(1)}(f^e)$で高々$ed - 1$であった次数が高々$d - 1 = 1\\cdot(d - 1)$（$U_1 = 0$を含む；標数$p$が$d$を割ると次数はさらに下がり、たとえば$f(X) = X^p - X$では$f'(X) = -1$となる）まで大きく縮む。一般の$k$でも同様に分母$f(X)^e$が約分されて$U_k(X)$は常に多項式環$\\mathbb{F}_q[X]$に属し、しかも$U_k(X) = 0$であるか、またはその次数が高々$k(d - 1)$に抑えられる。

証明の仕方を誤って「$D^{(1)}D^{(k-1)} = k D^{(k)}$を用いて$k$に関する帰納法で示そう」とすると、標数$p$では$p \\mid k$となるたびに$k$で割れなくなって証明が立ち往生する<!--mn:mn-39-6-->。ここでも定義 39.1 の形式変数$T$による展開へ直接立ち返れば、$k > e$や$p \\mid k$の場合を含めて統一的に証明できる。

::: margin mn-39-6 | 証明方法の選択 | $k$で割れなくなって証明が立ち往生する
もし標数$0$のときのように$D^{(1)}U_{k-1}$を計算し、$D^{(1)}D^{(k-1)} = k D^{(k)}$で$U_k$へ移ろうとすると、$k$が標数$p$の倍数になった瞬間に$k$で割ることができなくなります。定義$F(X + T)$から一括して$T^k$の係数を取り出す方法は、こうした標数$p$特有の障害を回避します。
:::

<a id="lem-39-2"></a>
> **補題 39.2（べき乗$f(X)^e$のハッセ微分と多項式次数上界）**
> 奇素数冪$q$、$e := \\frac{q - 1}{2} \\in \\mathbb{N}$、および次数$d := \\deg f \\ge 1$の多項式$f(X) \\in \\mathbb{F}_q[X]$を与える（以下の主張と証明は、任意の体$K$、任意の正整数$e \\in \\mathbb{N}$、および次数$d = \\deg f \\ge 1$の任意の多項式$f(X) \\in K[X]$に対してそのまま成り立つ）。任意の非負整数$k \\in \\mathbb{Z}_{\\ge 0}$に対して、有理関数体$\\mathbb{F}_q(X)$の元
>
> $$
> U_k(X) := \\frac{f(X)^k\\,D^{(k)}\\bigl(f(X)^e\\bigr)}{f(X)^e}
> $$
>
> を考える。このとき次が成り立つ。
>
> 1. **多項式性**
>    $U_k(X)$は常に多項式環$\\mathbb{F}_q[X]$に属する。すなわち$\\mathbb{F}_q[X]$内で$f(X)^e \\mid f(X)^k\\,D^{(k)}(f(X)^e)$が成り立ち、さらに明示式
>
>    $$
>    \\begin{aligned}
>    U_k(X)
>    &= \\sum_{r=0}^{\\min(e, k)} \\binom{e}{r}\\,f(X)^{k - r} \\\\
>    &\\quad \\times \\sum_{\\substack{j_1 + \\cdots + j_r = k \\\\ 1 \\le j_1, \\dots, j_r \\le d}} \\bigl(D^{(j_1)}f\\bigr)(X)\\cdots\\bigl(D^{(j_r)}f\\bigr)(X)
>    \\end{aligned}
>    $$
>
>    によって与えられる（ただし$r = 0$の項は$k = 0$のとき$1$、$k \\ge 1$のとき$0$と解釈する）。
> 2. **次数上界（恒等零の可能性を含む）**
>    上の$U_k(X)$は、$D^{(k)}(f^e) = 0$となるとき$U_k(X) = 0$であり（$e$が小さい場合や標数$p$の二項係数消滅により実際に$U_k = 0$となり得る）、また$U_k(X) \\ne 0$のときには常に次数不等式
>
>    $$
>    \\deg U_k \\le k(\\deg f - 1) = k(d - 1)
>    $$
>
>    を満たす。とくに、$U_k(X) = 0$の場合も含めて常に$\\sum_{j=0}^{k(d - 1)} u_{k, j} X^j$（$u_{k, j} \\in \\mathbb{F}_q$）の形の多項式である。

**証明.** **(1)** $k = 0$のときは$D^{(0)}(f^e) = f^e$ゆえ$U_0(X) = 1 \\in \\mathbb{F}_q[X]$であり、明示式（$r = 0$の項のみ残り$1$）も$0 = 0(d - 1)$の次数評価も成り立つ。以下$k \\ge 1$とする。

不定元$T$を用いて$\\mathbb{F}_q[X, T]$内で$f(X + T)$を展開し、$T^1$以上の項をまとめて

$$
\\begin{aligned}
f(X + T) &= f(X) + \\Delta(X, T), \\\\
\\Delta(X, T) &:= \\sum_{j=1}^{d} \\bigl(D^{(j)}f\\bigr)(X)\\,T^j
\\end{aligned}
$$

とおく。このとき$D^{(k)}(f^e)$は$f(X + T)^e = \\bigl(f(X) + \\Delta(X, T)\\bigr)^e$における$T^k$の係数にほかならない。

二項定理を$\\mathbb{F}_q[X, T]$内で適用すると（定理 39.1 (4)の合成展開でもある）、

$$
\\bigl(f(X) + \\Delta(X, T)\\bigr)^e = \\sum_{r=0}^{e} \\binom{e}{r}\\,f(X)^{e - r}\\,\\Delta(X, T)^r
$$

を得る。ここで$\\Delta(X, T)$のすべての項は$T$の$1$乗以上を含むため、$\\Delta(X, T)^r$のすべての項は$T^r$で割り切れる（$r = 0$は$T^0 = 1$、$k \\ge 1$ゆえ$T^k$の係数には寄与しない）。さらに$r > k$の項は$T^{k + 1}$以上のべきしか含まないため、$T^k$の係数に寄与する和の範囲は$1 \\le r \\le \\min(e, k)$に限られる。

$\\Delta(X, T)^r$における$T^k$の係数は、$1 \\le j_1, \\dots, j_r \\le d$かつ$j_1 + \\cdots + j_r = k$を満たす組にわたる$(D^{(j_1)}f)(X)\\cdots (D^{(j_r)}f)(X)$の和であるから、

$$
\\begin{aligned}
D^{(k)}\\bigl(f(X)^e\\bigr)
&= \\sum_{r=1}^{\\min(e, k)} \\binom{e}{r}\\,f(X)^{e - r} \\\\
&\\quad \\times \\sum_{\\substack{j_1 + \\cdots + j_r = k \\\\ 1 \\le j_1, \\dots, j_r \\le d}} \\bigl(D^{(j_1)}f\\bigr)(X)\\cdots\\bigl(D^{(j_r)}f\\bigr)(X)
\\end{aligned}
$$

が成り立つ。この両辺に$f(X)^k$を掛けて$f(X)^e$で割ると、各$r \\le \\min(e, k)$に対して$f(X)$の指数は

$$
(e - r) + k - e = k - r \\ge 0
$$

となる。たとえ$k > e$であっても和の上限が$\\min(e, k) \\le k$であるために$k - r \\ge 0$は常に非負となり、分母に$f(X)$は残らない。よって$U_k(X)$の明示式が得られ、すべての項が多項式の積と整数倍の和なので$U_k(X) \\in \\mathbb{F}_q[X]$が証明された。

**(2)** 明示式において$U_k(X) \\ne 0$であると仮定し、和の各非零項（指数$r$と組$(j_1, \\dots, j_r)$に対応するもの）の次数を評価する。定理 39.1 (1)より、各$i = 1, \\dots, r$に対して$D^{(j_i)}f \\ne 0$ならば$\\deg(D^{(j_i)}f) \\le d - j_i$が成り立つ。したがってその項の次数は

$$
\\begin{aligned}
\\deg\\!\\Bigl(f(X)^{k - r}\\bigl(D^{(j_1)}f\\bigr)(X)\\cdots\\bigl(D^{(j_r)}f\\bigr)(X)\\Bigr)
&\\le (k - r)d + \\sum_{i=1}^{r} (d - j_i) \\\\
&= kd - rd + rd - \\sum_{i=1}^{r} j_i \\\\
&= kd - k = k(d - 1)
\\end{aligned}
$$

以下である（和の添字条件$j_1 + \\cdots + j_r = k$を用いた）。多項式の和の次数は各項の次数の最大値以下であるから、$U_k(X) \\ne 0$ならば$\\deg U_k \\le k(d - 1)$が従う。

一方、$e$が小さい場合や標数$p$の二項係数$\\binom{e}{r} \\bmod p$が消滅する場合には$D^{(k)}(f^e) = 0$したがって$U_k(X) = 0$となることもあり得る。実際、$q = 3$（したがって$e = 1$）と$f(X) = X^2 + 1 \\in \\mathbb{F}_3[X]$（$d = 2$）で計算すると、$f(X + T) = (X^2 + 1) + 2X\\,T + T^2$より$D^{(1)}f = 2X,\\ D^{(2)}f = 1,\\ D^{(3)}f = 0$であり、補題の式（$e = 1$ゆえ$r = 1$のみ残る）を当てはめると次のようになる：
- $k = 1$：$U_1(X) = \\binom{1}{1} f^0 D^{(1)}f = 2X$（次数$1 \\le 1\\cdot(2 - 1)$）。
- $k = 2$：$U_2(X) = \\binom{1}{1} f^1 D^{(2)}f = X^2 + 1$（次数$2 \\le 2\\cdot(2 - 1)$）。
- $k = 3$：$j_1 = 3 > d = 2$より$D^{(3)}f = 0$となり、$U_3(X) = 0$（実際$e = 1,\\ d = 2$ゆえ$k > ed = 2$で$D^{(k)}(f^e) = 0$）。

この例の通り、補題の結論は$U_k = 0$の場合を排除しない形で用いる。$\\blacksquare$

補題 39.2 の多項式恒等式$f(X)^k\\,D^{(k)}\\bigl(f(X)^e\\bigr) = f(X)^e\\,U_k(X)$を、有限体$\\mathbb{F}_q$（$q$は奇素数冪、$e = \\frac{q - 1}{2} \\in \\mathbb{N}$）の各点$a \\in \\mathbb{F}_q$での値に適用してみよう。もし$f(a) \\ne 0_{\\mathbb{F}_q}$であれば$f(a) \\in \\mathbb{F}_q^\\times$であるから、<!--ref:finite-fields#prop-33-1|第{n}章 命題 {n}.1-->[第33章 命題 33.1](./ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref--> (3)より$f(a)^{q - 1} = 1_{\\mathbb{F}_q}$、すなわち

$$
\\bigl(f(a)^e - 1_{\\mathbb{F}_q}\\bigr)\\bigl(f(a)^e + 1_{\\mathbb{F}_q}\\bigr) = f(a)^{q - 1} - 1_{\\mathbb{F}_q} = 0_{\\mathbb{F}_q}
$$

が成り立つ。体$\\mathbb{F}_q$には零因子がない（また$2$次多項式$Y^2 - 1_{\\mathbb{F}_q}$の$\\mathbb{F}_q$内の根は<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)より高々$2$個であり、奇標数ゆえ$1_{\\mathbb{F}_q} \\ne -1_{\\mathbb{F}_q}$である）から、直ちに

$$
f(a)^e \\in \\{1_{\\mathbb{F}_q},\\ -1_{\\mathbb{F}_q}\\}
$$

が得られる。さらに$f(a) = y^2$（$y \\in \\mathbb{F}_q^\\times$）と書ける平方元では$f(a)^e = y^{q - 1} = 1_{\\mathbb{F}_q}$となる一方、$Y^e - 1_{\\mathbb{F}_q}$の根は高々$e$個であり巡回群$\\mathbb{F}_q^\\times$（<!--ref:finite-fields#lem-33-2|第{n}章 補題 {n}.2-->[第33章 補題 33.2](./ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref-->）の偶数べき全体がちょうど$e$個の平方元を与えるため、非平方元では$f(a)^e = -1_{\\mathbb{F}_q}$となる。したがって$f(a) \\ne 0_{\\mathbb{F}_q}$なる点$a \\in \\mathbb{F}_q$では両辺を$f(a)^k \\ne 0_{\\mathbb{F}_q}$で割ることができ、

$$
\\bigl(D^{(k)}(f^e)\\bigr)(a) = f(a)^e\\,f(a)^{-k}\\,U_k(a)
$$

によって、次数$ed$の大きなべき乗$f(X)^e$のハッセ微分が符号$f(a)^e = \\pm 1_{\\mathbb{F}_q}$と高々$k(d - 1)$次の多項式$U_k(X)$の評価へ置き換わる。たとえば$\\mathbb{F}_5$上の$f(X) = X^3 + X + 1$（$e = \\frac{5 - 1}{2} = 2$）では$x = 2$で$f(2)^2 = 1_{\\mathbb{F}_5}$、$x = 1$で$f(1)^2 = 3^2 = -1_{\\mathbb{F}_5}$と$2$値の符号に切り替わる。

では、体$\\mathbb{F}_q$の内部にあるこの$\\pm 1_{\\mathbb{F}_q}$という符号を、整数$\\mathbb{Z}$に値をとる曲線$y^2 = f(x)$の有理点個数とどう結びつけ、同じ符号を持つ点たちの上で高い重複度$m$を一斉に満たす補助多項式をどうやって構成すればよいのだろうか。この問いに答えるため、次章（<!--ch:quadratic-twists-auxiliary-->[第40章](./ch40-quadratic-twists-and-auxiliary-polynomials.md)<!--/ch-->）では平方元・非平方元を整数値で見分ける指標を導入して点個数と二次ひねりの公式を導き、本章の<!--ref:hasse-derivatives#thm-39-1|定理 {n}.1-->[定理 39.1](#thm-39-1)<!--/ref-->・<!--ref:hasse-derivatives#thm-39-2|定理 {n}.2-->[定理 39.2](#thm-39-2)<!--/ref-->・<!--ref:hasse-derivatives#lem-39-2|補題 {n}.2-->[補題 39.2](#lem-39-2)<!--/ref-->を線形代数と組み合わせてステパノフの補助多項式を構成する。

::: tip ここを覚えておこう（後の章への伏線）
次章（<!--ch:quadratic-twists-auxiliary-->[第40章](./ch40-quadratic-twists-and-auxiliary-polynomials.md)<!--/ch-->）では、補助多項式を

$$
P(X) = \\sum_{j} A_j(X)\\,X^{jq} + f(X)^e \\sum_{j} B_{0,j}(X)\\,X^{jq}
$$

の形で構成し、注目する各点で少なくとも$m$（$m < q$）の重複度を持たせるため$0 \\le k < m$の範囲でハッセ微分$D^{(k)}P(X)$を計算する。$0 \\le k < m < q$のときは<!--ref:hasse-derivatives#thm-39-1|定理 {n}.1-->[定理 39.1](#thm-39-1)<!--/ref--> (4)がそのまま使えて$X^{jq} = (X^j)^q$を微分$D^{(k)}$の外へ出せるうえ、任意の$B \\in \\mathbb{F}_q[X]$と$f(X)^e$の積には補題 39.2 を適用して

$$
f(X)^k\\,D^{(k)}\\bigl(B(X)f(X)^e\\bigr)
= f(X)^e \\sum_{i=0}^{k} f(X)^i \\bigl(D^{(i)}B\\bigr)(X)\\,U_{k - i}(X)
$$

と整理できる。ここで注意すべき点は、多項式環$\\mathbb{F}_q[X]$では$X^q \\ne X$であり、$a^q = a$や$f(a)^e = \\pm 1_{\\mathbb{F}_q}$（$a \\in \\mathbb{F}_q,\\ f(a) \\ne 0_{\\mathbb{F}_q}$）は点$X = a$での**評価によって初めて成り立つ等式**だということである。したがって微分$D^{(k)}$を施すより前に$X^q = X$や$f(X)^e = \\pm 1_{\\mathbb{F}_q}$を代入してはならず、まず多項式として$D^{(k)}P(X)$を計算したあとに点$X = a$を代入して評価する。

また第XIII部・第XV部（[\`[Alp26]\`](../references/bibliography.md#bib-alp26)、短縮版[\`[Ser26]\`](../references/bibliography.md#bib-ser26)）で整数の素数へ戻るときには、有限体上のハッセ微分と同じ定理を使うわけではないが、役割の分担には似た骨格が現れる。整数の世界でも、$0$はどんな正の整数でも割り切れて大きさの制約を生まないのに対し、$0$でない整数が大きな正の整数で割り切れれば絶対値は少なくともその割る数以上になる。本章の<!--ref:hasse-derivatives#thm-39-2|定理 {n}.2-->[定理 39.2](#thm-39-2)<!--/ref--> (3)で「高い重複度で割り切れること」と「$0$でないこと」を合わせて次数の下界を出したように、<!--ch:cm-theta-behrend..inert-prime-divisibility-->[第66章](./ch66-cm-theta-and-inert-divisibility.md)〜[第67章](./ch67-cm-normal-form-and-inert-divisibility.md)<!--/ch-->では原点での高階微分から素数冪による高い割り切れ方を取り出し、<!--ch:doubling-rallis..arithmetic-lower-bound-->[第76章](./ch76-doubling-method-and-rallis-formula.md)〜[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->では内積と行列式で表される量が$0$でないことと分母の評価から下界を得て、上からの評価と突き合わせる。
:::

---

<a id="sec-39-5"></a>
## §39.5 演習問題

---

<a id="col-39-01"></a>
::: info 章末余白コラム：1936年の『クレレ誌』第175巻——ハッセとタイヒミュラーの2本の高階微分論文
#### 1. 楕円曲線の証明と1936年の2本の論文

1930年代にハッセは標数$p$における楕円曲線のリーマン予想（ハッセの定理）を証明するにあたり、高階微分の行列式を必要とした（[\`[Has1936]\`](../references/bibliography.md#bib-has1936)）。同項目に併記された**ペーター・ロケッテ**（Peter Roquette）の解説 *The Riemann hypothesis in characteristic p, its origin and development, Part 3. The elliptic case*（2006年9月18日版, p. 10）にも整理されている通り、標数$p$では$k \\ge p$で$k! = 0$となるため、従来の反復微分をそのまま持ち込むことはできなかった。

1936年の『純粋・応用数学雑誌』（*Journal für die reine und angewandte Mathematik*、通称クレレ誌）第175巻には、この問題に関わる**2本の別々の論文**が掲載された（[\`[Has1936]\`](../references/bibliography.md#bib-has1936)）。

1. **ハッセの論文**（*J. reine angew. Math.* **175**, pp. 50–54）
   完全定数体上の代数関数体における高階微分の理論を定式化した。
2. **オスヴァルト・タイヒミュラー**（Oswald Teichmüller）の論文（*J. reine angew. Math.* **175**, pp. 89–99、*"Differentialrechnung bei Charakteristik $p$"*）
   同一巻の後の頁に置かれ、標数$p$における微分計算法を扱った。

続いて翌1937年には、**フリードリヒ・カール・シュミット**（Friedrich Karl Schmidt）とハッセによる一般化へと進んだ（前掲ロケッテ稿 p. 10）。

#### 2. 1969年のステパノフ法と本書の再構成

それから約30年後、1969年に**セルゲイ・ステパノフ**（Sergei Stepanov）は**有限素体$\\mathbb{F}_p$上**の超楕円曲線を対象として、各点で少なくとも$m$の重複度を持つ補助多項式の次数評価から有理点個数を評価する初等的方法を打ち出した（[\`[Ste1969]\`](../references/bibliography.md#bib-ste1969)）。その後、この補助多項式法は**エンリコ・ボンビエリ**（Enrico Bombieri）による一般の有限体上の曲線への展開（[\`[Bom1973]\`](../references/bibliography.md#bib-bom1973)）や標準的な教科書（[\`[IK04]\`](../references/bibliography.md#bib-ik04) Ch. 11 等）で発展・整理された。本章から<!--ch:quadratic-twists-auxiliary..stepanov-->[第40章](./ch40-quadratic-twists-and-auxiliary-polynomials.md)〜[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->にかけての論証はそれらを踏まえつつ、**一般の奇素数冪$q = p^r$の有限体$\\mathbb{F}_q$上の二重被覆$y^2 = f(x)$**に合わせて本書で初等的に再構成したものである。

なお<!--ch:stepanov-->[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->で得る曲線版リーマン予想は奇標数の二重被覆という制限された対象のものであり、滑らかな射影モデルの性質（<!--ch:curve-models-zeta-->[第36章](./ch36-curves-and-closed-points.md)<!--/ch-->、[\`[Poo06]\`](../references/bibliography.md#bib-poo06)）ならびに点個数の平方根誤差評価からゼータ関数の零点およびハッセ＝ヴェイユ境界へ移る際の合同ゼータ関数の有理性と関数等式（<!--ch:congruence-zeta-->[第38章](./ch38-congruence-zeta-and-weil-rh.md)<!--/ch-->、[\`[Han96]\`](../references/bibliography.md#bib-han96)）には、それぞれの文献の結果を用いている。また第XIII部・第XV部（[\`[Alp26]\`](../references/bibliography.md#bib-alp26)、短縮版[\`[Ser26]\`](../references/bibliography.md#bib-ser26)）ではハッセ微分は使わないものの、<!--ch:inert-prime-divisibility-->[第67章](./ch67-cm-normal-form-and-inert-divisibility.md)<!--/ch-->の局所計算による不活性素数での整除性と<!--ch:height-product-formula..arithmetic-lower-bound-->[第78章](./ch78-basis-completion-and-product-formula.md)〜[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->のグラム行列式の算術的下界（[\`[Ser26]\`](../references/bibliography.md#bib-ser26)）を組み合わせる点に、高い重複度と次数による制約を突き合わせる第VII部の議論との類似が見える。
:::
`,v$=`# 第<!--chnum:hasse-derivatives-->39<!--/chnum-->章 演習問題

<a id="exr-39-1"></a>
### 問題 39.1（計算・証明｜★★☆）
標数$p$の体$K$におけるハッセ微分$D^{(k)}$の消滅条件を、形式展開とリュカの合同式から決定せよ。

1. 任意の非負整数$j, k \\in \\mathbb{Z}_{\\ge 0}$に対し、$j, k$双方について必要なら上位桁を$0$埋めして共通の上限$s \\in \\mathbb{Z}_{\\ge 0}$を選び、$p$進展開を$j = \\sum_{i=0}^s j_i p^i,\\ k = \\sum_{i=0}^s k_i p^i$（$0 \\le j_i, k_i \\le p - 1$）と表す。素数$p$を標数とする体$K$上の多項式環$K[T]$において$(1 + T)^j$を$j$の$p$進展開に沿って展開することにより、**リュカの合同式**（Lucas's theorem）

   $$
   \\binom{j}{k} \\equiv \\prod_{i=0}^{s} \\binom{j_i}{k_i} \\pmod p
   $$

   を証明せよ（ただし$a < b$のとき$\\binom{a}{b} := 0$）。これを用いて、単項式$X^j$に対し$D^{(k)}(X^j) \\ne 0$となるための必要十分条件を$j, k$の$p$進表記で述べよ。
2. 多項式$F \\in K[X]$に対して、次を証明せよ。
   - $D^{(1)}F = 0$であることと、ある多項式$G \\in K[X]$が存在して$F(X) = G(X^p)$と書けることは同値である。
   - すべての$k \\ge 1$に対して$D^{(k)}F = 0$が成り立つことと、$F$が定数多項式であること（すなわち$F \\in K$）は同値である。

::: details ヒント
1. 標数$p$での等式$(1 + T)^{p^i} = 1 + T^{p^i}$を用いて$(1 + T)^j$を積に分け、$p$進展開の一意性から$T^k$の係数を比較する。
2. 前半は単項式$X^j$の$1$階微分が消える指数$j$の条件を調べ、後半は非定数多項式の最高次のハッセ微分（または<!--ref:hasse-derivatives#thm-39-2|定理 {n}.2-->[定理 39.2](../chapters/ch39-character-sums-and-hasse-derivatives.md#thm-39-2)<!--/ref--> (1)）に注目せよ。
:::

::: details 解答
1. $j, k \\in \\mathbb{Z}_{\\ge 0}$に対し、$\\max(j, k) < p^{s + 1}$となる共通の上限$s \\in \\mathbb{Z}_{\\ge 0}$を選び、$j, k$双方の上位桁に必要なら$0$を補って$j = \\sum_{i=0}^s j_i p^i,\\ k = \\sum_{i=0}^s k_i p^i$（$0 \\le j_i, k_i \\le p - 1$）と表す（$j = 0$や$k = 0$では全桁が$0$となる。またさらに上位桁に$j_i = k_i = 0$を補っても$\\binom{0}{0} = 1$ゆえ右辺の積は変わらない）。

   $K[T]$（$\\operatorname{char}(K) = p$）において、<!--ref:hasse-derivatives#thm-39-1|定理 {n}.1-->[定理 39.1](../chapters/ch39-character-sums-and-hasse-derivatives.md#thm-39-1)<!--/ref--> (4)を反復適用すると任意の$i \\ge 0$で$(1 + T)^{p^i} = 1 + T^{p^i}$が成り立つ。したがって$K[T]$内で（$m > j$では$\\binom{j}{m} = 0$として）

   $$
   \\begin{aligned}
   \\sum_{m=0}^{\\infty} \\binom{j}{m}\\,T^m
   &= (1 + T)^j \\\\
   &= \\prod_{i=0}^{s} \\bigl((1 + T)^{p^i}\\bigr)^{j_i} \\\\
   &= \\prod_{i=0}^{s} \\bigl(1 + T^{p^i}\\bigr)^{j_i} \\\\
   &= \\prod_{i=0}^{s} \\left(\\sum_{r_i = 0}^{j_i} \\binom{j_i}{r_i}\\,T^{r_i p^i}\\right)
   \\end{aligned}
   $$

   を得る（零桁$j_i = 0$の因子では$r_i = 0$の項$\\binom{0}{0}T^0 = 1$のみが現れる）。右辺を展開した各項の$T$の指数は$\\sum_{i=0}^s r_i p^i$（$0 \\le r_i \\le j_i \\le p - 1$）の形をしている。基数$p$の位取り記数法の一意性により、$0 \\le r_i \\le p - 1$の範囲で$\\sum_{i=0}^s r_i p^i = k = \\sum_{i=0}^s k_i p^i$となるのはすべての$i \\in \\{0, \\dots, s\\}$で$r_i = k_i$となるときに限られる。
   - **すべての$i$で$k_i \\le j_i$の場合**：
     $r_i = k_i$の項が各因子からただ$1$通りだけ現れ、積の$T^k$係数は$\\prod_{i=0}^s \\binom{j_i}{k_i}$となる（零桁$j_i = 0$では$k_i = 0$ゆえ$\\binom{0}{0} = 1$）。
   - **範囲外を含む、ある$i_0$で$k_{i_0} > j_{i_0}$の場合**：
     たとえば$k > j$のときは全桁で$k_i \\le j_i$なら$k \\le j$となる対偶から必ず或る桁$i_0$で$k_{i_0} > j_{i_0}$が起き、また$k \\le j$でも或る桁$i_0$で$k_{i_0} > j_{i_0}$（零桁$j_{i_0} = 0,\\ k_{i_0} \\ge 1$を含む）となることがある。このとき展開に現れる$0 \\le r_i \\le j_i$の組で$\\sum_{i=0}^s r_i p^i = k$を満たすものは存在せず、右辺の$T^k$係数は$0$（$k > j$では左辺の$(1 + T)^j$の次数も超えているので係数$\\binom{j}{k} = 0$）であり、同時に$\\binom{j_{i_0}}{k_{i_0}} = 0$から積$\\prod_{i=0}^s \\binom{j_i}{k_i}$も$0$になる。

   いずれの場合も両辺の$T^k$の係数を素体$\\mathbb{F}_p \\subseteq K$で比較すれば、

   $$
   \\binom{j}{k} \\equiv \\prod_{i=0}^{s} \\binom{j_i}{k_i} \\pmod p
   $$

   が証明された。

   ここで$D^{(k)}(X^j)$は$0 \\le k \\le j$で$\\binom{j}{k}X^{j - k}$、$k > j$で$0$である。各$i$で$0 \\le j_i, k_i \\le p - 1$ゆえ、$k_i > j_i$なら$\\binom{j_i}{k_i} = 0$であり、逆に$0 \\le k_i \\le j_i$なら$\\binom{j_i}{k_i} = \\frac{j_i!}{k_i!(j_i - k_i)!}$の分子・分母の因子がすべて$1$以上$p - 1$以下であるため$p$で割り切れず$\\binom{j_i}{k_i} \\not\\equiv 0 \\pmod p$となる。したがって、$j, k$双方を$0$埋めして共通の上限$s$をとったとき、$D^{(k)}(X^j) \\ne 0$となる必要十分条件は、**すべての桁$i \\in \\{0, \\dots, s\\}$において$k_i \\le j_i$が成り立つこと**である（このとき$k \\le j$も自動的に満たされる）。

2. $F(X) = \\sum_{j=0}^N c_j X^j \\in K[X]$とする（$F = 0$は$G = 0$かつ定数多項式として成立する）。
   - **前半**：
     $D^{(1)}F(X) = \\sum_{j=1}^N j c_j X^{j - 1}$が多項式として$0$になるのは、すべての$1 \\le j \\le N$で$j c_j = 0$（体$K$内）が成り立つとき、すなわち$c_j \\ne 0$となるすべての$j$が$p \\mid j$を満たすときに限る。このとき$j = pm$（$m \\in \\mathbb{Z}_{\\ge 0}$）の項のみが残るため、$G(Y) := \\sum_{0 \\le m \\le N/p} c_{pm} Y^m \\in K[Y]$とおけば$F(X) = G(X^p)$と書ける。逆に$F(X) = G(X^p)$ならば、$m = 0$の定数項は$D^{(1)}(1) = 0$であり、$m \\ge 1$の各単項式$(X^p)^m = X^{pm}$の$1$階微分も$pm X^{pm - 1} = 0$（$pm \\ge 1$かつ$\\operatorname{char}(K) = p$）となるから、線形性より$D^{(1)}F = 0$である。
   - **後半**：
     もし$F \\in K$が定数多項式ならば、すべての$k \\ge 1 > 0 \\ge \\deg F$で<!--ref:hasse-derivatives#thm-39-1|定理 {n}.1-->[定理 39.1](../chapters/ch39-character-sums-and-hasse-derivatives.md#thm-39-1)<!--/ref--> (1)より$D^{(k)}F = 0$となる。逆に、すべての$k \\ge 1$に対して$D^{(k)}F = 0$が成り立つと仮定する。$F = 0$なら定数多項式である。$F \\ne 0$かつもし$\\deg F = N \\ge 1$（先頭係数$c_N \\ne 0$）であったとすれば、$k = N \\ge 1$に対して$D^{(N)}F(X) = \\binom{N}{N} c_N X^0 = c_N \\ne 0$となり仮定に矛盾する（あるいは<!--ref:hasse-derivatives#thm-39-2|定理 {n}.2-->[定理 39.2](../chapters/ch39-character-sums-and-hasse-derivatives.md#thm-39-2)<!--/ref--> (1)を$a = 0$で適用して$F(X) = (D^{(0)}F)(0) + \\sum_{k=1}^N (D^{(k)}F)(0)X^k = F(0) \\in K$を得る）。ゆえに$F \\in K$に限られる。$\\blacksquare$
:::

---

<a id="exr-39-2"></a>
### 問題 39.2（証明｜★★☆）
無平方で分離的な多項式$f$のべき乗$f^m$に対して、高い階数（$m \\ge p$を含む）のハッセ微分がどのように振る舞うかを証明せよ。

$f, H \\in \\mathbb{F}_q[X]$を$\\deg f \\ge 1$、$\\gcd(f, D^{(1)}f) = 1$、かつ$\\gcd(f, H) = 1$を満たす多項式とし、$m \\in \\mathbb{N}$を任意の正整数（$m \\ge p$の場合も含む）とする。

1. <!--ref:curve-models-zeta#lem-36-1|第{n}章 補題 {n}.1-->[第36章 補題 36.1](../chapters/ch36-curves-and-closed-points.md#lem-36-1)<!--/ref-->のベズーの等式（<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](../chapters/ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (3)）を用いた議論の部分のみ（補題 36.1 は奇標数を仮定しているが、この部分は奇標数を必要とせず、本問は標数$2$を含めて成り立つ）と<!--ref:hasse-derivatives#thm-39-2|第{n}章 定理 {n}.2-->[第39章 定理 39.2](../chapters/ch39-character-sums-and-hasse-derivatives.md#thm-39-2)<!--/ref-->を用いて、任意の拡大体$\\mathbb{F}_{q^n}$（$n \\in \\mathbb{N}$）のいかなる元$a \\in \\mathbb{F}_{q^n}$に対しても$\\operatorname{ord}_a(f) \\le 1$（すなわち$f$が$\\mathbb{F}_{q^n}$上に重根を持たないこと）を証明せよ。
2. 積$F := f^m H \\in \\mathbb{F}_q[X]$を考える。<!--ref:hasse-derivatives#thm-39-1|第{n}章 定理 {n}.1-->[第39章 定理 39.1](../chapters/ch39-character-sums-and-hasse-derivatives.md#thm-39-1)<!--/ref--> (2)の一般ライプニッツ則を用いて、
   - すべての$0 \\le k < m$に対して$f^{m - k} \\mid D^{(k)}F$（とくに$f \\mid D^{(k)}F$）が成り立ち、
   - $k = m$に対しては$D^{(m)}F \\equiv (D^{(1)}f)^m H \\pmod{f}$、したがって$\\gcd(f, D^{(m)}F) = 1$が成り立つ
   ことを証明せよ。

::: details ヒント
1. $\\gcd(f, D^{(1)}f) = 1$に<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](../chapters/ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (3)のベズーの等式を適用し、<!--ref:hasse-derivatives#thm-39-2|定理 {n}.2-->[定理 39.2](../chapters/ch39-character-sums-and-hasse-derivatives.md#thm-39-2)<!--/ref--> (1)の重複度条件と組み合わせる。
2. $F = f\\cdot f\\cdots f\\cdot H$に一般ライプニッツ則を適用し、各組の微分階数のうち$0$階となる因子$f$の個数を評価せよ。
:::

::: details 解答
1. 有限体$\\mathbb{F}_q$および各拡大体$\\mathbb{F}_{q^n}$の存在（<!--ref:finite-fields#thm-33-1|第{n}章 定理 {n}.1-->[第33章 定理 33.1](../chapters/ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref-->）のもとで、多項式環$\\mathbb{F}_q[X]$における仮定$\\gcd(f, D^{(1)}f) = 1$とベズーの等式（<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](../chapters/ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (3)）から、ある多項式$A, B \\in \\mathbb{F}_q[X]$が存在して

   $$
   A(X)f(X) + B(X)\\bigl(D^{(1)}f\\bigr)(X) = 1
   $$

   が$\\mathbb{F}_q[X]$内で（したがって拡大体上の多項式環$\\mathbb{F}_{q^n}[X]$内でも）成り立つ。

   もしある$n \\in \\mathbb{N}$と$a \\in \\mathbb{F}_{q^n}$に対して$\\operatorname{ord}_a(f) \\ge 2$であったと仮定すると、<!--ref:hasse-derivatives#thm-39-2|定理 {n}.2-->[定理 39.2](../chapters/ch39-character-sums-and-hasse-derivatives.md#thm-39-2)<!--/ref--> (1)（体$K = \\mathbb{F}_{q^n}$に適用）より$f(a) = (D^{(0)}f)(a) = 0$かつ$(D^{(1)}f)(a) = 0$が成り立つ。上のベズー等式に$X = a$を代入すると左辺は$0$、右辺は$1$となって矛盾する（ここでは<!--ref:curve-models-zeta#lem-36-1|第{n}章 補題 {n}.1-->[第36章 補題 36.1](../chapters/ch36-curves-and-closed-points.md#lem-36-1)<!--/ref-->のうちベズーの等式を用いた議論の部分のみを使っており、奇標数を必要としないため標数$2$を含めて成り立つ）。ゆえにすべての$a \\in \\mathbb{F}_{q^n}$で$\\operatorname{ord}_a(f) \\le 1$である。

2. $F = f_1 f_2 \\cdots f_m H$（ただし$f_1 = \\cdots = f_m = f$）として、<!--ref:hasse-derivatives#thm-39-1|定理 {n}.1-->[定理 39.1](../chapters/ch39-character-sums-and-hasse-derivatives.md#thm-39-1)<!--/ref--> (2)の$(m + 1)$個の積に対する一般ライプニッツ則を適用すると、任意の$k \\in \\mathbb{Z}_{\\ge 0}$に対して

   $$
   D^{(k)}F = \\sum_{\\substack{i_1 + \\cdots + i_m + j = k \\\\ i_1, \\dots, i_m, j \\ge 0}} \\bigl(D^{(i_1)}f\\bigr)\\cdots\\bigl(D^{(i_m)}f\\bigr)\\bigl(D^{(j)}H\\bigr)
   $$

   が得られる。各組$(i_1, \\dots, i_m, j)$について、$i_s = 0$となる添字$s \\in \\{1, \\dots, m\\}$の個数を$z$とおく。残りの$m - z$個の添字は$i_s \\ge 1$を満たすから、非負整数$j \\ge 0$と合わせて

   $$
   m - z \\le i_1 + \\cdots + i_m \\le k \\implies z \\ge m - k
   $$

   が成り立つ。$i_s = 0$のとき$D^{(0)}f = f$であるため、この組に対応する積は必ず$f^z$で割り切れる。したがって$0 \\le k < m$のときは$z \\ge m - k \\ge 1$よりすべての項が$f^{m - k}$で割り切れ、その和である$D^{(k)}F$も$f^{m - k} \\mid D^{(k)}F$（とくに$f \\mid D^{(k)}F$）を満たす。

   次に$k = m$の場合を考える。上の和のうち$z \\ge 1$となる項（すなわち少なくとも一つの$i_s$が$0$である項）はすべて$f$の倍数であるため、法$f$で消える。残るのは$z = 0$、すなわちすべての$s \\in \\{1, \\dots, m\\}$で$i_s \\ge 1$となる項のみである。ところが$i_1, \\dots, i_m \\ge 1$かつ$j \\ge 0$のもとで$i_1 + \\cdots + i_m + j = m$を満たす組は、

   $$
   \\begin{aligned}
   i_1 = i_2 = \\cdots = i_m &= 1, \\\\
   j &= 0
   \\end{aligned}
   $$

   のただ一通りしかない。したがって$D^{(0)}H = H$より、$\\mathbb{F}_q[X]$内で

   $$
   D^{(m)}F \\equiv \\bigl(D^{(1)}f\\bigr)^m H \\pmod{f}
   $$

   が成り立つ。仮定より$\\gcd(f, D^{(1)}f) = 1$かつ$\\gcd(f, H) = 1$であるから、<!--ref:polynomial-rings#thm-32-1|第{n}章 定理 {n}.1-->[第32章 定理 32.1](../chapters/ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (2)の既約因子分解の一意性より積$(D^{(1)}f)^m H$も$f$と互いに素である（もし共通の既約因子$g$を持てば$g \\mid D^{(1)}f$または$g \\mid H$となり矛盾）。よって$\\gcd(f, D^{(m)}F) = \\gcd\\bigl(f, (D^{(1)}f)^m H\\bigr) = 1$が従う。$\\blacksquare$
:::

---

<a id="exr-39-3"></a>
### 問題 39.3（計算・応用｜★★★）
有理関数の極におけるハッセ微分の挙動と、次章で用いる<!--ref:hasse-derivatives#lem-39-2|補題 {n}.2-->[補題 39.2](../chapters/ch39-character-sums-and-hasse-derivatives.md#lem-39-2)<!--/ref-->の多項式$U_k$を具体的に計算・検算せよ。

1. 体$K$上の有理関数$R \\in K(X)$が点$a \\in K$に位数$n \\in \\mathbb{N}$の極を持つとする。すなわちある$S \\in \\mathcal{O}_a$（$S(a) \\ne 0$）が存在して$R(X) = (X - a)^{-n} S(X)$と書けるとする。このとき任意の$k \\in \\mathbb{Z}_{\\ge 0}$に対して、ある$T_k \\in \\mathcal{O}_a$が存在して

   $$
   \\begin{aligned}
   \\bigl(D^{(k)}R\\bigr)(X) &= (X - a)^{-n - k}\\,T_k(X), \\\\
   T_k(a) &= (-1)^k\\binom{n + k - 1}{k}S(a)
   \\end{aligned}
   $$

   が成り立つことを<!--ref:hasse-derivatives#prop-39-1|命題 {n}.1-->[命題 39.1](../chapters/ch39-character-sums-and-hasse-derivatives.md#prop-39-1)<!--/ref-->から証明せよ。さらに標数$p > 0$の体では、$\\binom{n + k - 1}{k} \\equiv 0 \\pmod p$のとき必ず$T_k(a) = 0$となり、したがって$D^{(k)}R$は点$a$における極の位数が$n + k$未満となるか点$a$で正則となることを示し、具体例（たとえば$\\mathbb{F}_p(X)$上の$R(X) = X^{-p} + X^{-1}$における$k = 1$）で確かめよ。
2. 奇素数冪$q$に対し、位数$q$の有限体$\\mathbb{F}_q$上の$\\deg f \\ge 1$の$f \\in \\mathbb{F}_q[X]$と$e := \\frac{q - 1}{2} \\in \\mathbb{N}$に対して、<!--ref:hasse-derivatives#lem-39-2|補題 {n}.2-->[補題 39.2](../chapters/ch39-character-sums-and-hasse-derivatives.md#lem-39-2)<!--/ref-->の多項式$U_k = \\frac{f^k D^{(k)}(f^e)}{f^e}$の$k = 1, 2$の一般公式が

   $$
   \\begin{aligned}
   U_1 &= e\\bigl(D^{(1)}f\\bigr), \\\\
   U_2 &= e f\\bigl(D^{(2)}f\\bigr) + \\binom{e}{2}\\bigl(D^{(1)}f\\bigr)^2
   \\end{aligned}
   $$

   となることを導け（$e = 1$でも$\\binom{1}{2} = 0$として成立する）。さらに$\\mathbb{F}_5$（$e = 2$）上の$f(X) = X^3 - X$に対して$U_1, U_2, U_3 \\in \\mathbb{F}_5[X]$を明示的に計算し、次数上界$\\deg U_k \\le 2k$を確認するとともに、$f(x) \\ne 0_{\\mathbb{F}_5}$なる各点$x = 2, 3 \\in \\mathbb{F}_5$で$f(x)$の平方を直接計算して$f(x)^2 = 1_{\\mathbb{F}_5}$を確かめ、等式$\\bigl(D^{(k)}(f^2)\\bigr)(x) = f(x)^{-k}\\,U_k(x)$（$k = 1, 2, 3$）を直接照合せよ。

::: details ヒント
1. $R = (X - a)^{-n} S$に<!--ref:hasse-derivatives#prop-39-1|命題 {n}.1-->[命題 39.1](../chapters/ch39-character-sums-and-hasse-derivatives.md#prop-39-1)<!--/ref--> (1), (2)を適用して$(X - a)^{-n - k}$を括り出せば、$T_k \\in \\mathcal{O}_a$および$X = a$で$i = k$の項だけが残る式$T_k(a)$が得られる。
2. <!--ref:hasse-derivatives#lem-39-2|補題 {n}.2-->[補題 39.2](../chapters/ch39-character-sums-and-hasse-derivatives.md#lem-39-2)<!--/ref--> (1)の明示式に$k = 1, 2$を代入する。具体計算では$f(X) = X^3 - X \\in \\mathbb{F}_5[X]$のシフト展開$f(X + T)$から$D^{(1)}f, D^{(2)}f, D^{(3)}f$を求めて$U_1, U_2, U_3$を$\\bmod\\, 5$で整理する。
:::

::: details 解答
1. $S \\in \\mathcal{O}_a$であるため、<!--ref:hasse-derivatives#prop-39-1|命題 {n}.1-->[命題 39.1](../chapters/ch39-character-sums-and-hasse-derivatives.md#prop-39-1)<!--/ref--> (3)よりすべての$j \\ge 0$で$D^{(j)}S \\in \\mathcal{O}_a$である。<!--ref:hasse-derivatives#prop-39-1|命題 {n}.1-->[命題 39.1](../chapters/ch39-character-sums-and-hasse-derivatives.md#prop-39-1)<!--/ref--> (1), (2)を積$R(X) = (X - a)^{-n} S(X)$に適用すると、

   $$
   \\begin{aligned}
   \\bigl(D^{(k)}R\\bigr)(X)
   &= \\sum_{i=0}^{k} D^{(i)}\\bigl((X - a)^{-n}\\bigr)\\,\\bigl(D^{(k - i)}S\\bigr)(X) \\\\
   &= \\sum_{i=0}^{k} (-1)^i \\binom{n + i - 1}{i}(X - a)^{-n - i}\\bigl(D^{(k - i)}S\\bigr)(X) \\\\
   &= (X - a)^{-n - k}\\,T_k(X)
   \\end{aligned}
   $$

   が得られる。ここで

   $$
   T_k(X) := \\sum_{i=0}^{k} (-1)^i \\binom{n + i - 1}{i}(X - a)^{k - i}\\bigl(D^{(k - i)}S\\bigr)(X)
   $$

   とおいた。各$D^{(k - i)}S \\in \\mathcal{O}_a$かつ$(X - a)^{k - i} \\in K[X] \\subset \\mathcal{O}_a$であるから$T_k \\in \\mathcal{O}_a$である。さらに$X = a$で評価すると、$0 \\le i \\le k - 1$の項はすべて$(a - a)^{k - i} = 0$となって消え、$i = k$の項のみが残って

   $$
   T_k(a) = (-1)^k \\binom{n + k - 1}{k}\\bigl(D^{(0)}S\\bigr)(a) = (-1)^k \\binom{n + k - 1}{k} S(a)
   $$

   を得る。

   標数$0$では$\\binom{n + k - 1}{k} \\ne 0$かつ$S(a) \\ne 0$ゆえ必ず$T_k(a) \\ne 0$となり、極の位数は$n + k$になる。一方、標数$p > 0$の体では$\\binom{n + k - 1}{k} \\equiv 0 \\pmod p$ならば必ず$T_k(a) = 0$となる。このとき<!--ref:hasse-derivatives#thm-39-2|定理 {n}.2-->[定理 39.2](../chapters/ch39-character-sums-and-hasse-derivatives.md#thm-39-2)<!--/ref--> (2)よりある$\\tilde{T}_k \\in \\mathcal{O}_a$で$T_k(X) = (X - a)\\tilde{T}_k(X)$と書け、$(D^{(k)}R)(X) = (X - a)^{-(n + k - 1)}\\tilde{T}_k(X)$となるため、$D^{(k)}R$は点$a$における極の位数が$n + k$未満になるか、または点$a$で正則（$D^{(k)}R \\in \\mathcal{O}_a$、たとえば$R(X) = X^{-p}$では$D^{(1)}R = 0$）になる。

   具体例として$\\mathbb{F}_p(X)$の$R(X) = X^{-p} + X^{-1} = X^{-p}(1 + X^{p - 1})$（点$a = 0$での極の位数$n = p$、$S(X) = 1 + X^{p - 1}$ゆえ$S(0) = 1 \\ne 0$、$\\binom{p + 1 - 1}{1} = p \\equiv 0 \\pmod p$）に$k = 1$のハッセ微分を施す。$D^{(1)}(X^{-p}) = -p X^{-p - 1} = 0$および$D^{(1)}(X^{-1}) = -X^{-2}$より

   $$
   \\bigl(D^{(1)}R\\bigr)(X) = -X^{-2}
   $$

   となり、原点$X = 0$における極の位数は$p + 1$ではなく$2 < p + 1$に下がる（$p \\ge 2$のとき元の極の位数$p$以下であり、とくに$p \\ge 3$では真に下がる）。

2. <!--ref:hasse-derivatives#lem-39-2|補題 {n}.2-->[補題 39.2](../chapters/ch39-character-sums-and-hasse-derivatives.md#lem-39-2)<!--/ref--> (1)の明示式に$k = 1$を代入すると、和は$r = 1$（$j_1 = 1$）のみとなるため

   $$
   U_1(X) = \\binom{e}{1} f(X)^0 \\bigl(D^{(1)}f\\bigr)(X) = e\\bigl(D^{(1)}f\\bigr)(X)
   $$

   を得る。次に$k = 2$を代入すると、$e = 1$のときは$r = 1$のみだが、$\\binom{1}{2} = 0$により$r = 2$の項を加えても変わらないため、任意の$e \\in \\mathbb{N}$に対して和を$r = 1, 2$で書ける。$r = 1$では、$d \\ge 2$のとき$j_1 = 2$より$e f(D^{(2)}f)$となり、$d = 1$のときは$1 \\le j_1 \\le d$を満たす$j_1 = 2$の組は無く内側の和は$0$だが$\\deg f = 1 < 2$ゆえ$D^{(2)}f = 0$なのでやはり$e f(D^{(2)}f) = 0$となり同一公式で扱える。また$r = 2$では$j_1 = j_2 = 1$より$\\binom{e}{2}(D^{(1)}f)^2$となるため、

   $$
   U_2(X) = e f(X)\\bigl(D^{(2)}f\\bigr)(X) + \\binom{e}{2}\\bigl(D^{(1)}f(X)\\bigr)^2
   $$

   が成り立つ。

   続いて$\\mathbb{F}_5$（$e = \\frac{5 - 1}{2} = 2$）上の$f(X) = X^3 - X$（$d = 3$、次数上界は$2k$）を計算する。まず

   $$
   \\begin{aligned}
   f(X + T)
   &= (X + T)^3 - (X + T) \\\\
   &= (X^3 - X) + (3X^2 - 1)T + 3X T^2 + T^3
   \\end{aligned}
   $$

   より、$D^{(1)}f = 3X^2 - 1,\\ D^{(2)}f = 3X,\\ D^{(3)}f = 1$、かつ$j \\ge 4$で$D^{(j)}f = 0$である。係数$e = 2$と$\\binom{2}{2} = 1$を代入して$\\mathbb{F}_5[X]$で整理すると、次のようになる。
   - $k = 1$：

     $$
     U_1(X) = 2(3X^2 - 1) = X^2 + 3 \\in \\mathbb{F}_5[X]
     $$

     であり、$\\deg U_1 = 2 \\le 2\\cdot 1 = 2$である。
   - $k = 2$：

     $$
     \\begin{aligned}
     U_2(X)
     &= 2(X^3 - X)(3X) + (3X^2 - 1)^2 \\\\
     &= (X^4 + 4X^2) + (4X^4 + 4X^2 + 1) \\\\
     &= 3X^2 + 1 \\in \\mathbb{F}_5[X]
     \\end{aligned}
     $$

     となる（$X^4$の係数が$1 + 4 = 0$と消え、$\\deg U_2 = 2 \\le 2\\cdot 2 = 4$である）。
   - $k = 3$：<!--ref:hasse-derivatives#lem-39-2|補題 {n}.2-->[補題 39.2](../chapters/ch39-character-sums-and-hasse-derivatives.md#lem-39-2)<!--/ref--> (1)で$r \\le \\min(2, 3) = 2$ゆえ$r = 1$（$j_1 = 3$）と$r = 2$（$(j_1, j_2) = (1, 2), (2, 1)$の$2$通り）を足し合わせると、

     $$
     \\begin{aligned}
     U_3(X)
     &= \\binom{2}{1}f(X)^2\\bigl(D^{(3)}f\\bigr)(X) + \\binom{2}{2}f(X)\\cdot 2\\bigl(D^{(1)}f\\bigr)(X)\\bigl(D^{(2)}f\\bigr)(X) \\\\
     &= 2(X^3 - X)^2\\cdot 1 + 2(X^3 - X)(3X^2 - 1)(3X) \\\\
     &= (2X^6 + X^4 + 2X^2) + (3X^6 + X^4 + X^2) \\\\
     &= 2X^4 + 3X^2 \\in \\mathbb{F}_5[X]
     \\end{aligned}
     $$

     となり（$X^6$の係数が$2 + 3 = 0$と相殺する）、$\\deg U_3 = 4 \\le 2\\cdot 3 = 6$を満たす。

   最後に、直接計算した$D^{(k)}(f^2)$と各点での$f(x)^{-k}\\,U_k(x)$の値を照合しよう。$\\mathbb{F}_5[X]$内で$f(X)^2 = (X^3 - X)^2 = X^6 + 3X^4 + X^2$ゆえ、

   $$
   \\begin{aligned}
   D^{(1)}(f^2) &= X^5 + 2X^3 + 2X, \\\\
   D^{(2)}(f^2) &= 3X^2 + 1, \\\\
   D^{(3)}(f^2) &= 2X
   \\end{aligned}
   $$

   である。$f(x) \\ne 0_{\\mathbb{F}_5}$なる$\\mathbb{F}_5$の点$x = 2, 3$では、$f(2) = 8 - 2 = 6 \\equiv 1_{\\mathbb{F}_5}$および$f(3) = 27 - 3 = 24 \\equiv 4_{\\mathbb{F}_5} = -1_{\\mathbb{F}_5}$であり、それぞれの平方を$\\mathbb{F}_5$で直接計算すると$f(2)^2 = 1^2 = 1_{\\mathbb{F}_5}$、$f(3)^2 = 4^2 = 16 \\equiv 1_{\\mathbb{F}_5}$といずれも$f(x)^2 = 1_{\\mathbb{F}_5}$になる。したがって<!--ref:hasse-derivatives#lem-39-2|補題 {n}.2-->[補題 39.2](../chapters/ch39-character-sums-and-hasse-derivatives.md#lem-39-2)<!--/ref-->の定義式$f(X)^k\\,D^{(k)}(f(X)^2) = f(X)^2\\,U_k(X)$から、$x = 2, 3$において$\\bigl(D^{(k)}(f^2)\\bigr)(x) = f(x)^2\\,f(x)^{-k}\\,U_k(x) = f(x)^{-k}\\,U_k(x)$が成立する。両辺を検算しよう。
   - 点$x = 2 \\in \\mathbb{F}_5$：$f(2) = 1_{\\mathbb{F}_5}$、$f(2)^2 = 1_{\\mathbb{F}_5}$。
     - $k = 1$：$(D^{(1)}(f^2))(2) = 2$（$2^5 + 2\\cdot 2^3 + 2\\cdot 2 = 52 \\equiv 2 \\pmod 5$）、右辺は$1^{-1} U_1(2) = 2$（$4 + 3 = 7 \\equiv 2 \\pmod 5$）。
     - $k = 2$：$(D^{(2)}(f^2))(2) = 3$（$3\\cdot 4 + 1 = 13 \\equiv 3 \\pmod 5$）、右辺は$1^{-2} U_2(2) = 3$。
     - $k = 3$：$(D^{(3)}(f^2))(2) = 4$、右辺は$1^{-3} U_3(2) = 4$（$2\\cdot 16 + 3\\cdot 4 = 44 \\equiv 4 \\pmod 5$）。
   - 点$x = 3 \\in \\mathbb{F}_5$：$f(3) = 4_{\\mathbb{F}_5} = -1_{\\mathbb{F}_5}$、$f(3)^2 = 1_{\\mathbb{F}_5}$。
     - $k = 1$：$(D^{(1)}(f^2))(3) = 3$（$3^5 + 2\\cdot 3^3 + 2\\cdot 3 = 303 \\equiv 3 \\pmod 5$）、右辺は$(-1)^{-1} U_1(3) = -2 = 3$（$-(9 + 3) = -12 \\equiv 3 \\pmod 5$）。
     - $k = 2$：$(D^{(2)}(f^2))(3) = 3$（$3\\cdot 9 + 1 = 28 \\equiv 3 \\pmod 5$）、右辺は$(-1)^{-2} U_2(3) = 3$。
     - $k = 3$：$(D^{(3)}(f^2))(3) = 1$（$2\\cdot 3 = 6 \\equiv 1 \\pmod 5$）、右辺は$(-1)^{-3} U_3(3) = 1$（$-(2\\cdot 81 + 3\\cdot 9) = -189 \\equiv 1 \\pmod 5$）。

   すべての組で一致した。$\\blacksquare$
:::

---

<a id="exr-39-4"></a>
### 問題 39.4（計算｜★☆☆）
標数$3$の素体$\\mathbb{F}_3$上の$2$つの多項式$F(X) := (X - 1)^3(X + 1)^2$と$G(X) := (X - 1)^4(X + 1)$（ともに$\\mathbb{F}_3[X]$の元）を点$X = 1$で比較せよ。

1. $A(X) := (X - 1)^3,\\ B(X) := (X + 1)^2$とおき、<!--ref:hasse-derivatives#thm-39-1|定理 {n}.1-->[定理 39.1](../chapters/ch39-character-sums-and-hasse-derivatives.md#thm-39-1)<!--/ref--> (2), (4)の積の法則と単項因子の公式を実際に用いて各$k \\in \\mathbb{Z}_{\\ge 0}$に対する$D^{(k)}F(X)$と$(D^{(k)}F)(1)$を求め、展開$F(1 + T)$と重複度$\\operatorname{ord}_1(F)$を定めよ。また$G(1 + T)$を直接展開して$(D^{(k)}G)(1)$と$\\operatorname{ord}_1(G)$を求めよ。
2. すべての$k \\in \\mathbb{Z}_{\\ge 0}$について、点$X = 1$での通常の反復微分値$F^{(k)}(1), G^{(k)}(1)$を求めよ。なぜ通常微分では点$X = 1$における$F$と$G$の重複度の違いを取り逃し、ハッセ微分では区別できるのかを、<!--ref:hasse-derivatives#thm-39-1|定理 {n}.1-->[定理 39.1](../chapters/ch39-character-sums-and-hasse-derivatives.md#thm-39-1)<!--/ref--> (3)の関係式$F^{(k)} = k!\\,D^{(k)}F$と<!--ref:hasse-derivatives#def-39-1|定義 {n}.1-->[定義 39.1](../chapters/ch39-character-sums-and-hasse-derivatives.md#def-39-1)<!--/ref-->から説明せよ。

::: details ヒント
1. $F = AB$では単項因子の公式から$D^{(i)}A$と$D^{(j)}B$が非零となる階数を先に絞って積の法則に当てはめ、$G$は$X = 1 + T$を代入して$\\mathbb{F}_3[T]$で展開する。
2. $F, G$それぞれの通常微分を順に計算して$X = 1$を代入し、$k \\ge 3$での$k! \\bmod 3$とハッセ微分の係数の取り出し方を対比する。
:::

::: details 解答
1. $\\mathbb{F}_3[X]$では$X + 1 = X - 2$であり、整数で計算した二項係数を$\\mathbb{F}_3$へ移すと$\\binom{3}{1} = \\binom{3}{2} = 0$、$\\binom{2}{1} = 2$である。<!--ref:hasse-derivatives#thm-39-1|定理 {n}.1-->[定理 39.1](../chapters/ch39-character-sums-and-hasse-derivatives.md#thm-39-1)<!--/ref--> (4)より、$A(X) = (X - 1)^3$と$B(X) = (X + 1)^2$のハッセ導関数は

   $$
   \\begin{aligned}
   D^{(0)}A(X) &= (X - 1)^3, \\\\
   D^{(1)}A(X) &= D^{(2)}A(X) = 0, \\\\
   D^{(3)}A(X) &= 1
   \\end{aligned}
   $$

   （$i \\ge 4$では$D^{(i)}A(X) = 0$）、および

   $$
   \\begin{aligned}
   D^{(0)}B(X) &= (X + 1)^2, \\\\
   D^{(1)}B(X) &= 2(X + 1), \\\\
   D^{(2)}B(X) &= 1
   \\end{aligned}
   $$

   （$j \\ge 3$では$D^{(j)}B(X) = 0$）となる。<!--ref:hasse-derivatives#thm-39-1|定理 {n}.1-->[定理 39.1](../chapters/ch39-character-sums-and-hasse-derivatives.md#thm-39-1)<!--/ref--> (2)の積の法則$D^{(k)}F = \\sum_{i=0}^k (D^{(i)}A)(D^{(k - i)}B)$では$i \\in \\{0, 3\\}$かつ$k - i \\in \\{0, 1, 2\\}$の項のみが残るから、$X = 1$（$1 + 1 = 2 \\in \\mathbb{F}_3$）での値と合わせて次を得る。
   - $k = 0$：$D^{(0)}F(X) = (X - 1)^3(X + 1)^2$、$(D^{(0)}F)(1) = 0$。
   - $k = 1$：$D^{(1)}F(X) = 2(X - 1)^3(X + 1)$、$(D^{(1)}F)(1) = 0$。
   - $k = 2$：$D^{(2)}F(X) = (X - 1)^3$、$(D^{(2)}F)(1) = 0$。
   - $k = 3$：$D^{(3)}F(X) = (X + 1)^2$、$(D^{(3)}F)(1) = 2^2 = 1 \\ne 0$。
   - $k = 4$：$D^{(4)}F(X) = 2(X + 1)$、$(D^{(4)}F)(1) = 2\\cdot 2 = 1$。
   - $k = 5$：$D^{(5)}F(X) = 1$、$(D^{(5)}F)(1) = 1$。
   - $k \\ge 6$：$k > \\deg F = 5$より$D^{(k)}F(X) = 0$、$(D^{(k)}F)(1) = 0$。

   よって<!--ref:hasse-derivatives#def-39-1|定義 {n}.1-->[定義 39.1](../chapters/ch39-character-sums-and-hasse-derivatives.md#def-39-1)<!--/ref-->と<!--ref:hasse-derivatives#thm-39-2|定理 {n}.2-->[定理 39.2](../chapters/ch39-character-sums-and-hasse-derivatives.md#thm-39-2)<!--/ref--> (1)より

   $$
   F(1 + T) = \\sum_{k=0}^{5} \\bigl(D^{(k)}F\\bigr)(1)\\,T^k = T^3 + T^4 + T^5
   $$

   であり、$(D^{(k)}F)(1) = 0$（$0 \\le k < 3$）かつ$(D^{(3)}F)(1) = 1 \\ne 0$から$\\operatorname{ord}_1(F) = 3$である。

   一方、$G(X) = (X - 1)^4(X + 1)$に$X = 1 + T$を代入して$\\mathbb{F}_3[T]$で展開すると

   $$
   G(1 + T) = T^4(2 + T) = 2T^4 + T^5
   $$

   となる。よって$(D^{(k)}G)(1) = 0$（$0 \\le k \\le 3$および$k \\ge 6$）、$(D^{(4)}G)(1) = 2 \\ne 0$、$(D^{(5)}G)(1) = 1$であり、<!--ref:hasse-derivatives#thm-39-2|定理 {n}.2-->[定理 39.2](../chapters/ch39-character-sums-and-hasse-derivatives.md#thm-39-2)<!--/ref--> (1)より$\\operatorname{ord}_1(G) = 4$である。

2. $\\mathbb{F}_3[X]$では$(X - 1)^3 = X^3 - 1$ゆえ$\\bigl((X - 1)^3\\bigr)' = 3X^2 = 0$である。また$(X + 1)^2 = X^2 + 2X + 1$の導関数は$2(X + 1)$、$2$階導関数は$2$であるから、通常のライプニッツ則（<!--ref:finite-fields#lem-33-1|第{n}章 補題 {n}.1-->[第33章 補題 33.1](../chapters/ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref--> (2)）により

   $$
   \\begin{aligned}
   F'(X) &= 2(X - 1)^3(X + 1), \\\\
   F''(X) &= 2(X - 1)^3, \\\\
   F^{(3)}(X) &= 0
   \\end{aligned}
   $$

   となり、$k \\ge 3$ではすべて$F^{(k)}(X) = 0$となる。同様に$G(X) = (X - 1)^3(X^2 - 1)$についても$(X^2 - 1)' = 2X$、$(X^2 - 1)'' = 2$より

   $$
   \\begin{aligned}
   G'(X) &= 2X(X - 1)^3, \\\\
   G''(X) &= 2(X - 1)^3, \\\\
   G^{(3)}(X) &= 0
   \\end{aligned}
   $$

   となり、$k \\ge 3$ではすべて$G^{(k)}(X) = 0$となる。したがって$X = 1$を代入すれば、すべての$k \\in \\mathbb{Z}_{\\ge 0}$で$F^{(k)}(1) = G^{(k)}(1) = 0$である。

   <!--ref:hasse-derivatives#thm-39-1|定理 {n}.1-->[定理 39.1](../chapters/ch39-character-sums-and-hasse-derivatives.md#thm-39-1)<!--/ref--> (3)の関係式$F^{(k)}(1) = k!\\,\\bigl(D^{(k)}F\\bigr)(1)$（$G$も同様）において、標数$3$では$k \\ge 3$のとき$k! = 0$となるため、非零値$(D^{(3)}F)(1) = 1$や$(D^{(4)}G)(1) = 2$に$k! = 0$が掛かって$F^{(3)}(1) = G^{(4)}(1) = 0$へ潰れ、通常微分だけでは重複度$3$と$4$を区別できない。これに対しハッセ微分$D^{(k)}$は展開の$T^k$の係数を直接取り出す（単項式では整数で計算した二項係数$\\binom{j}{k}$を体$\\mathbb{F}_3$へ移す）ため、$(D^{(3)}F)(1) = 1 \\ne 0$と$(D^{(3)}G)(1) = 0,\\ (D^{(4)}G)(1) = 2 \\ne 0$から重複度$3, 4$を明確に区別できる。$\\blacksquare$
:::
`,y$={"fig-39-01":F$};export{y$ as figures,v$ as rawExerciseMarkdown,x$ as rawMarkdown};
