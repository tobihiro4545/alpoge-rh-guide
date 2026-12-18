import{r as v,j as r,M as e}from"./index-Ckdvc-NH.js";import{f as re,g as E,P as ee,a as Wr,b as Er,C as Xr,d as ae}from"./PartThreePlot-DpGwYOsV.js";import{p as ne,Z as gr,a as Or}from"./explicitFormulaMath-CgjILAZy.js";import"./katex-Dc8nsIP1.js";const dr=50,Gr=15,Ar="short",Rr="psi",Lr=!1,Cr=.72,Pr=14.13,te=[0,1,5,15,30,50],$e=[2,5,10,30,100,300,1e3].map(l=>Math.log(l)),ie=[2,5,10,15,20,25,30,35],oe=Math.log(2*Math.PI);function $r(l,$=.5){const u=Math.max($,Number.isFinite(l)?l:$),i=Math.pow(10,Math.floor(Math.log10(u))),f=u/i;return f<=1?1*i:f<=1.25?1.25*i:f<=1.5?1.5*i:f<=2?2*i:f<=2.5?2.5*i:f<=3?3*i:f<=4?4*i:f<=5?5*i:f<=6?6*i:f<=8?8*i:10*i}function Br(l,$,u=4){const i=Number.isFinite(l)?l:0,j=((Number.isFinite($)&&$>i?$:i+1)-i)/u,T=[];for(let n=0;n<=u;n+=1){const z=i+j*n;T.push(Math.abs(z)<1e-10?0:Number(z.toFixed(6)))}return T}function se(l,$,u,i,f,j){const T=[],n=[],z=c=>i?Math.log(c):c,m=(c,o)=>f?(o-c)/Math.sqrt(c):o;let K=Number.POSITIVE_INFINITY,d=Number.NEGATIVE_INFINITY;const X=c=>{c<K&&(K=c),c>d&&(d=c)};let M=0,a=0;for(;a<l.length&&l[a].n<$-1e-11;)M+=l[a].lambda,a+=1;if(a<l.length&&Math.abs(l[a].n-$)<=1e-11){const c=M+.5*l[a].lambda,o=m($,c);X(o),j&&n.push({id:`mid-${l[a].n}`,x:z($),y:o,color:"muted",kind:"dot",radius:2.7}),M+=l[a].lambda,a+=1}let t=$;for(;t<u-1e-11;){const c=a<l.length&&l[a].n<=u+1e-11,o=c?Math.min(l[a].n,u):u;if(o>t+1e-12)if(f){const _=Math.log(t),O=Math.log(o),S=Math.max(2,Math.min(12,Math.ceil((O-_)/.035)));for(let q=0;q<=S;q+=1){const L=Math.exp(_+(O-_)*q/S),J=m(L,M);X(J),T.push([z(L),J])}T.push(null)}else{const _=M;X(_),T.push([z(t),_],[z(o),_],null)}if(c){const _=l[a].n,O=M+.5*l[a].lambda,S=m(_,O);X(S),j&&n.push({id:`mid-${_}`,x:z(_),y:S,color:"muted",kind:"dot",radius:2.7}),M+=l[a].lambda,t=_,a+=1}else break}return(!Number.isFinite(K)||!Number.isFinite(d))&&(K=0,d=1),{points:T,markers:n,minY:K,maxY:d}}function le(){const l=v.useId(),[$,u]=v.useState(Gr),[i,f]=v.useState(Ar),[j,T]=v.useState(Rr),[n,z]=v.useState(Lr),[m,K]=v.useState(Cr),[d,X]=v.useState(Pr),M=v.useCallback(()=>{u(Gr),f(Ar),T(Rr),z(Lr),K(Cr),X(Pr)},[]),a=v.useMemo(()=>{const y=i==="short"?35:1e3,C=i==="wide",F=i==="short"?1e3:1800,p=F+1,rr=Math.log(2),ir=Math.log(y),N=ne(y),er=new Float64Array(p),ar=new Float64Array(p),nr=new Float64Array(p),P=new Float64Array(p),Q=new Float64Array(p),B=new Float64Array((dr+1)*p),Z=new Float64Array(p),U=new Float64Array(p),V=new Float64Array(p);let k=0,G=0;for(let x=0;x<p;x+=1){const D=rr+(ir-rr)*x/F,g=x===0?2:x===F?y:Math.exp(D);for(er[x]=g,ar[x]=C?D:g,nr[x]=Math.sqrt(g);k<N.length&&N[k].n<g-1e-11;)G+=N[k].lambda,k+=1;k<N.length&&Math.abs(N[k].n-g)<=1e-11?P[x]=G+.5*N[k].lambda:P[x]=G,Q[x]=-oe-.5*Math.log(1-1/(g*g));let w=0;B[x]=0;for(let b=1;b<=dr;b+=1){const A=Or(g,.5,gr[b-1]);b===1?Z[x]=A:b===2?U[x]=A:b===3&&(V[x]=A),w+=A,B[b*p+x]=w}}return{xMin:2,xMax:y,useLogX:C,sampleCount:p,powers:N,xs:er,plotXs:ar,sqrtXs:nr,psi0Grid:P,baseGrid:Q,cumWaves:B,w1:Z,w2:U,w3:V}},[i]),t=j==="normalized",c=v.useMemo(()=>se(a.powers,a.xMin,a.xMax,a.useLogX,t,i==="short"),[a,t,i]),o=v.useMemo(()=>{const{sampleCount:s,xs:y,plotXs:C,sqrtXs:F,psi0Grid:p,baseGrid:rr,cumWaves:ir,w1:N,w2:er,w3:ar}=a,nr=$*s,P=new Array(s),Q=n?new Array(s):[],B=new Array(s),Z=new Array(s),U=new Array(s),V=n?new Array(s):[],k=new Array(s),G=new Array(s),x=Math.hypot(.5,gr[0]),D=Math.hypot(m,d);let g=c.minY,w=c.maxY,b=0,A=0,or=0,vr=a.xMin,Tr=0,sr=0,zr=a.xMin;for(let h=0;h<s;h+=1){const Y=y[h],I=C[h],H=t?1/F[h]:1,wr=rr[h]+ir[nr+h],W=t?wr*H:Y+wr;P[h]=[I,W],W<g&&(g=W),W>w&&(w=W);const Mr=t?(p[h]-Y)*H:p[h],hr=W-Mr,qr=Math.abs(hr);A+=hr*hr,qr>or&&(or=qr,vr=Y);let R=W;if(n){const tr=Or(Y,m,d)*H;R=W+tr,Q[h]=[I,R],V[h]=[I,tr],R<g&&(g=R),R>w&&(w=R),Math.abs(tr)>b&&(b=Math.abs(tr))}const xr=R-Mr,Nr=Math.abs(xr);Tr+=xr*xr,Nr>sr&&(sr=Nr,zr=Y);const Kr=N[h]*H,Sr=er[h]*H,Fr=ar[h]*H;B[h]=[I,Kr],Z[h]=[I,Sr],U[h]=[I,Fr];const fr=n?2*Math.pow(Y,t?m-.5:m)/D:2*(t?1:F[h])/x;k[h]=[I,fr],G[h]=[I,-fr];const Ir=Math.max(Math.abs(Kr),Math.abs(Sr),Math.abs(Fr),fr);Ir>b&&(b=Ir)}const Hr=Math.max(1e-6,w-g),yr=$r(Math.max(Math.abs(g),Math.abs(w))*1.12,.5),lr=t?[-yr,yr]:[g<0?-$r(Math.abs(g)*1.15,2):0,$r(w+Hr*.08,10)],kr=$r(b*1.12,t?.2:.5),mr=[-kr,kr],jr=[{id:"psi0-exact",points:c.points,color:"muted",strokeWidth:2},{id:"psi-k",points:P,color:"primary",strokeWidth:2}];n&&jr.push({id:"psi-k-anom",points:Q,color:"amber",strokeWidth:2,dash:"5 3"});const cr=[{id:"wave-3",points:U,color:"violet",strokeWidth:1.4,opacity:n?.52:.8},{id:"wave-2",points:Z,color:"secondary",strokeWidth:1.5,opacity:n?.56:.85},{id:"wave-1",points:B,color:"primary",strokeWidth:n?1.5:1.9,opacity:n?.65:.95}];n?cr.push({id:"wave-star",points:V,color:"amber",strokeWidth:2.1},{id:"env-star-pos",points:k,color:"rose",strokeWidth:1.5,dash:"5 3",opacity:.9},{id:"env-star-neg",points:G,color:"rose",strokeWidth:1.5,dash:"5 3",opacity:.9}):cr.push({id:"env-1-pos",points:k,color:"primary",strokeWidth:1.4,dash:"5 3",opacity:.78},{id:"env-1-neg",points:G,color:"primary",strokeWidth:1.4,dash:"5 3",opacity:.78});const Qr=Math.sqrt(A/s),Zr=Math.sqrt(Tr/s),Ur=Math.pow(a.xMax,m-.5),Vr=2*Math.pow(a.xMax,t?m-.5:m)/D,Jr=2*(t?1:Math.sqrt(a.xMax))/x;return{leftSeries:jr,leftYDomain:lr,leftYTicks:Br(lr[0],lr[1],4),rightSeries:cr,rightYDomain:mr,rightYTicks:Br(mr[0],mr[1],4),baseRms:Qr,baseMaxErr:or,baseMaxX:vr,activeRms:Zr,activeMaxErr:sr,activeMaxX:zr,rhoStarAbs:D,growthFactor:Ur,envAtMax:Vr,envRh1AtMax:Jr}},[a,c,$,t,n,m,d]),_=a.useLogX?[Math.log(a.xMin),Math.log(a.xMax)]:[a.xMin,a.xMax],O=a.useLogX?$e:ie,S=v.useCallback(s=>a.useLogX?String(Math.round(Math.exp(s))):re(s),[a.useLogX]),q=$>0?gr[$-1]:null,L=t?"(ψ₀(x) − x)/√x":"ψ₀(x)",J=[{id:"lg-psi0",kind:"line",color:"muted",label:t?r.jsxs(r.Fragment,{children:["真の誤差 ",r.jsx(e,{tex:"(\\psi_0(x)-x)/\\sqrt{x}"}),"（跳び切断）"]}):r.jsxs(r.Fragment,{children:["真の階段 ",r.jsx(e,{tex:"\\psi_0(x)"}),"（跳び切断）"]})},...i==="short"?[{id:"lg-mid",kind:"dot",color:"muted",label:r.jsxs(r.Fragment,{children:["素数冪 ",r.jsx(e,{tex:"x=p^k"})," の中点値"]})}]:[],{id:"lg-psik",kind:"line",color:"primary",label:t?r.jsxs(r.Fragment,{children:[r.jsx(e,{tex:`(S_{${$}}(x)-x)/\\sqrt{x}`}),"（",$," 対）"]}):r.jsxs(r.Fragment,{children:[r.jsx(e,{tex:`S_{${$}}(x)`}),"（",$===0?"0 対：主項・定数・自明零点項":`${$} 対の和`,"）"]})},...n?[{id:"lg-anom",kind:"dashed",color:"amber",label:t?r.jsxs(r.Fragment,{children:["仮想1対追加 ",r.jsx(e,{tex:"(S_K+W_{\\rho_*}-x)/\\sqrt{x}"})]}):r.jsxs(r.Fragment,{children:["仮想1対追加 ",r.jsx(e,{tex:"S_K(x)+W_{\\rho_*}(x)"})]})}]:[]],Dr=[{id:"lg-w1",kind:"line",color:"primary",label:t?r.jsx(r.Fragment,{children:r.jsx(e,{tex:"W_{\\rho_1}(x)/\\sqrt{x}"})}):r.jsx(e,{tex:"W_{\\rho_1}(x)"})},{id:"lg-w2",kind:"line",color:"secondary",label:t?r.jsx(r.Fragment,{children:r.jsx(e,{tex:"W_{\\rho_2}(x)/\\sqrt{x}"})}):r.jsx(e,{tex:"W_{\\rho_2}(x)"})},{id:"lg-w3",kind:"line",color:"violet",label:t?r.jsx(r.Fragment,{children:r.jsx(e,{tex:"W_{\\rho_3}(x)/\\sqrt{x}"})}):r.jsx(e,{tex:"W_{\\rho_3}(x)"})},...n?[{id:"lg-wstar",kind:"line",color:"amber",label:t?r.jsxs(r.Fragment,{children:["仮想1対波 ",r.jsx(e,{tex:"W_{\\rho_*}(x)/\\sqrt{x}"})]}):r.jsxs(r.Fragment,{children:["仮想1対波 ",r.jsx(e,{tex:"W_{\\rho_*}(x)"})]})},{id:"lg-env-star",kind:"dashed",color:"rose",label:t?r.jsxs(r.Fragment,{children:["仮想波 ",r.jsx(e,{tex:"W_{\\rho_*}/\\sqrt{x}"})," の包絡線"," ",r.jsx(e,{tex:"\\pm 2 x^{\\beta_*-1/2}/|\\rho_*|"})]}):r.jsxs(r.Fragment,{children:["仮想波 ",r.jsx(e,{tex:"W_{\\rho_*}"})," の包絡線"," ",r.jsx(e,{tex:"\\pm 2 x^{\\beta_*}/|\\rho_*|"})]})}]:[{id:"lg-env-1",kind:"dashed",color:"primary",label:t?r.jsxs(r.Fragment,{children:["第1零点波 ",r.jsx(e,{tex:"W_{\\rho_1}/\\sqrt{x}"})," の包絡線"," ",r.jsx(e,{tex:"\\pm 2/|\\rho_1|"}),"（定数振幅）"]}):r.jsxs(r.Fragment,{children:["第1零点波 ",r.jsx(e,{tex:"W_{\\rho_1}"})," の包絡線"," ",r.jsx(e,{tex:"\\pm 2\\sqrt{x}/|\\rho_1|"})]})}]],_r=`${l}-k`,pr=`${l}-anom`,ur=`${l}-beta`,br=`${l}-gamma`,Yr=v.useMemo(()=>{const s=t?"正規化誤差 (ψ₀(x)−x)/√x モード":"ψ₀(x) 本体モード",y=i==="short"?"区間 x ∈ [2, 35]":"区間 x ∈ [2, 1000]（対数 x 軸）",C=n?`仮想1対波あり（β* = ${m.toFixed(2)}, γ* = ${d.toFixed(2)}）`:"仮想1対波なし",F=q!==null?`最大虚部 γ_${$} = ${q.toFixed(2)}`:"零点波未使用";return`${s}、${y}、使用零点対 K = ${$}（${F}）、${C}。離散標本 ${a.sampleCount} 点上の RMS 誤差 = ${E(o.activeRms,4)}、最大誤差 = ${E(o.activeMaxErr,4)}。`},[t,i,$,q,n,m,d,a.sampleCount,o.activeRms,o.activeMaxErr]);return r.jsxs(ee,{ariaLabel:"対話型図解 27.1：非自明零点の波形重ね合わせと (β, γ) のスペクトル解剖",title:"対話型図解 27.1：非自明零点の波形重ね合わせと (β, γ) のスペクトル解剖",subtitle:r.jsxs(r.Fragment,{children:["フォン・マンゴルトの明示公式（定理 27.1・命題 27.1）の各共役零点ペアの波形"," ",r.jsx(e,{tex:"W_\\rho(x) = -\\frac{2x^\\beta}{|\\rho|}\\sin(\\gamma\\log x + \\arctan(\\beta/\\gamma))"})," ","を重ね合わせ、素数冪の跳びが浮かび上がる機構と、実部 ",r.jsx(e,{tex:"\\beta"}),"（振幅包絡線）および虚部"," ",r.jsx(e,{tex:"\\gamma"}),"（対数軸上の角周波数）の役割を観察します。"]}),toolbar:r.jsxs("div",{className:"p3-toolbar",children:[r.jsxs("div",{className:"p3-toolbar-top",children:[r.jsx("span",{className:"p3-toolbar-label",children:"表示モード・区間"}),r.jsxs("div",{className:"p3-toolbar-actions",children:[r.jsx("span",{className:`p3-status-pill ${n?"is-amber":"is-ok"}`,children:n?`仮想1対波追加中（β* = ${m.toFixed(2)}, γ* = ${d.toFixed(2)}）`:`臨界線上 β = 1/2 の ${$} 対のみ`}),r.jsx("button",{type:"button",className:"p3-chip-btn is-reset","aria-label":"パラメータを初期値へ戻す",onClick:M,children:"初期値へ戻す"})]})]}),r.jsxs("div",{className:"p3-toolbar-actions",children:[r.jsxs("div",{className:"p3-segmented",role:"group","aria-label":"表示モード切替",children:[r.jsxs("button",{type:"button",className:`p3-segmented-btn${j==="psi"?" is-active":""}`,"aria-pressed":j==="psi","aria-label":"ψ₀(x) 本体と比較モードを選択",onClick:()=>T("psi"),children:[r.jsx(e,{tex:"\\psi_0(x)"})," 本体と比較"]}),r.jsxs("button",{type:"button",className:`p3-segmented-btn${j==="normalized"?" is-active":""}`,"aria-pressed":j==="normalized","aria-label":"誤差成分 (ψ₀(x)−x)/√x を拡大比較モードを選択",onClick:()=>T("normalized"),children:["誤差成分 ",r.jsx(e,{tex:"(\\psi_0(x)-x)/\\sqrt{x}"})," を拡大比較"]})]}),r.jsxs("div",{className:"p3-segmented",role:"group","aria-label":"表示区間選択",children:[r.jsxs("button",{type:"button",className:`p3-segmented-btn${i==="short"?" is-active":""}`,"aria-pressed":i==="short","aria-label":"区間 x ∈ [2, 35] を選択",onClick:()=>f("short"),children:[r.jsx(e,{tex:"x \\in [2, 35]"}),"（線形軸）"]}),r.jsxs("button",{type:"button",className:`p3-segmented-btn${i==="wide"?" is-active":""}`,"aria-pressed":i==="wide","aria-label":"区間 x ∈ [2, 1000]（対数軸）を選択",onClick:()=>f("wide"),children:[r.jsx(e,{tex:"x \\in [2, 1000]"}),"（対数軸）"]})]})]})]}),questions:[r.jsxs(r.Fragment,{children:["区間 ",r.jsx(e,{tex:"x \\in [2, 35]"})," で ",r.jsx(e,{tex:"K"})," を"," ",r.jsx(e,{tex:"0 \\to 1 \\to 5 \\to 15 \\to 50"})," と増やし、素数"," ",r.jsx(e,{tex:"2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31"})," や素数冪"," ",r.jsx(e,{tex:"4, 8, 9, 16, 25, 27, 32"})," の付近での立ち上がりと中点への近づき方を比較しましょう。"]}),r.jsxs(r.Fragment,{children:[r.jsxs("strong",{children:["誤差成分 ",r.jsx(e,{tex:"(\\psi_0(x)-x)/\\sqrt{x}"})]})," ","と ",r.jsx(e,{tex:"x \\in [2, 1000]"}),"（対数軸）へ切り替え、右パネルの最初の 3 基本波"," ",r.jsx(e,{tex:"W_{\\rho_k}(x)/\\sqrt{x}"})," が対数軸上で一定振幅の正弦波に揃うことを確かめましょう。"]}),r.jsxs(r.Fragment,{children:[r.jsxs("strong",{children:["異常零点 ",r.jsx(e,{tex:"\\rho_* = \\beta_* + i\\gamma_*"})," を 1 対混ぜる"]}),"をオンにし、",r.jsx(e,{tex:"\\beta_*"})," を ",r.jsx(e,{tex:"0.50"})," から ",r.jsx(e,{tex:"0.80"})," ","へ上げると単一波の包絡線 ",r.jsx(e,{tex:"\\pm 2x^{\\beta_*-1/2}/|\\rho_*|"})," が増大する一方、",r.jsx(e,{tex:"\\gamma_*"})," は振動の細かさ（角周波数）と単一対の振幅係数 ",r.jsx(e,{tex:"2/|\\rho_*|"})," を変えることを確認しましょう。"]})],disclaimer:r.jsxs(r.Fragment,{children:[r.jsx("strong",{children:"数値計算・仮想模型と証明の区別："}),"本図解は LMFDB 準拠の上半平面で虚部の小さい順に最初の 50 個の非自明零点"," ",r.jsx(e,{tex:"\\rho_k = \\frac{1}{2} + i\\gamma_k"}),"（",r.jsx(e,{tex:"\\gamma_1,\\dots,\\gamma_{50}"}),"）と各々の共役からなる最大 50 対を用いた有限近似 ",r.jsx(e,{tex:"S_K(x)"}),"（",r.jsx(e,{tex:"0 \\le K \\le 50"}),"；",r.jsx(e,{tex:"K=0"})," でも主項・定数項・自明零点項を含む）の可視化です。仮想異常零点のトグルは単一波形 ",r.jsx(e,{tex:"W_{\\rho_*}(x)"})," ","だけを追加する教育用の簡易模型であり、実際の ",r.jsx(e,{tex:"\\zeta(s)"})," の対称な 4 つ組"," ",r.jsx(e,{tex:"\\{\\rho_*, \\overline{\\rho_*}, 1-\\rho_*, 1-\\overline{\\rho_*}\\}"})," ","を構成するものではありません。また離散標本上の数値誤差は直感的確認のための指標であり、定理 27.1・命題 27.1 やリーマン予想の厳密な証明を代替しません。"]}),children:[r.jsxs(Wr,{placement:"top",ratio:"1:1",children:[r.jsx(Er,{heading:t?r.jsxs(r.Fragment,{children:["空間領域：正規化誤差 ",r.jsx(e,{tex:"(\\psi_0(x)-x)/\\sqrt{x}"})," 対"," ",r.jsx(e,{tex:`(S_{${$}}(x)-x)/\\sqrt{x}`})]}):r.jsxs(r.Fragment,{children:["空間領域：階段関数 ",r.jsx(e,{tex:"\\psi_0(x)"})," 対 有限近似"," ",r.jsx(e,{tex:`S_{${$}}(x)`})]}),note:i==="short"?"中点規約（各素数冪で跳び切断・丸印が中点値）":"対数 x 軸（各素数冪で跳び切断・1801 点高解像）",legend:J,children:r.jsx(Xr,{ariaLabel:`${t?`正規化誤差 (ψ₀(x)−x)/√x と有限近似 (S_${$}(x)−x)/√x`:`チェビシェフ階段関数 ψ₀(x) と有限近似 S_${$}(x)`}（${$} 対の零点波の重ね合わせ）の比較（区間 x ∈ [${a.xMin}, ${a.xMax}]、${n?`仮想1対波あり β* = ${m.toFixed(2)}, γ* = ${d.toFixed(2)}`:"仮想波なし"}）。`,xDomain:_,yDomain:o.leftYDomain,xTicks:O,yTicks:o.leftYTicks,formatXTick:S,xLabel:a.useLogX?"x（対数軸 u = log x）":"x",yLabel:t?"(ψ₀ − x)/√x":"ψ₀(x)",series:o.leftSeries,markers:i==="short"?c.markers:void 0})}),r.jsx(Er,{heading:t?r.jsxs(r.Fragment,{children:["スペクトル成分波（",r.jsx(e,{tex:"W_\\rho/\\sqrt{x}"}),"）と",n?r.jsxs(r.Fragment,{children:["仮想波 ",r.jsx(e,{tex:"W_{\\rho_*}/\\sqrt{x}"})," の包絡線"]}):r.jsxs(r.Fragment,{children:["第1零点波 ",r.jsx(e,{tex:"W_{\\rho_1}/\\sqrt{x}"})," の包絡線"]})]}):r.jsxs(r.Fragment,{children:["スペクトル成分波（",r.jsx(e,{tex:"W_\\rho"}),"）と",n?r.jsxs(r.Fragment,{children:["仮想波 ",r.jsx(e,{tex:"W_{\\rho_*}"})," の包絡線"]}):r.jsxs(r.Fragment,{children:["第1零点波 ",r.jsx(e,{tex:"W_{\\rho_1}"})," の包絡線"]})]}),note:t?"正規化モード：表示中の全波形を √x で除算":n?`包絡線は仮想波 W_{ρ*}（±2x^${m.toFixed(2)}/|ρ*|）`:"包絡線は第1零点波 W_{ρ₁}（±2√x/|ρ₁|）",legend:Dr,children:r.jsx(Xr,{ariaLabel:`最初の3個の基本零点波 ${t?"W_{ρ_k}/√x":"W_{ρ_k}"} と${n?`仮想1対波 ${t?"W_{ρ*}/√x":"W_{ρ*}"} およびその包絡線`:`第1零点波 ${t?"W_{ρ_1}/√x":"W_{ρ_1}"} の包絡線`}のグラフ（区間 x ∈ [${a.xMin}, ${a.xMax}]）。`,xDomain:_,yDomain:o.rightYDomain,xTicks:O,yTicks:o.rightYTicks,formatXTick:S,xLabel:a.useLogX?"x（対数軸 u = log x）":"x",yLabel:t?"W_ρ(x) / √x":"W_ρ(x)",series:o.rightSeries})})]}),r.jsxs(Wr,{placement:"bottom",ratio:"1:1",children:[r.jsxs("div",{className:"p3-card",children:[r.jsx("h5",{className:"p3-card-title",children:"操作コントロール"}),r.jsxs("div",{className:"p3-control-block",children:[r.jsxs("label",{className:"p3-control-label",htmlFor:_r,children:[r.jsxs("span",{children:["重ね合わせる零点対数 ",r.jsx(e,{tex:"K"})]}),r.jsxs("span",{className:"p3-mono",children:["K = ",$," 対（零点 ",2*$," 個）"]})]}),r.jsx("input",{id:_r,type:"range",className:"p3-slider","aria-label":"重ね合わせる共役零点対の個数 K",min:0,max:dr,step:1,value:$,onChange:s=>u(Number(s.target.value))}),r.jsxs("div",{className:"p3-slider-scale",children:[r.jsx("span",{children:"0"}),r.jsx("span",{children:"10"}),r.jsx("span",{children:"25"}),r.jsx("span",{children:"40"}),r.jsx("span",{children:"50"})]}),r.jsx("div",{className:"p3-btn-row",role:"group","aria-label":"零点対数 K のプリセット",children:te.map(s=>{const y=$===s;return r.jsxs("button",{type:"button",className:`p3-chip-btn is-sm${y?" is-active":""}`,"aria-pressed":y,"aria-label":`零点対数 K を ${s} に設定`,onClick:()=>u(s),children:["K = ",s]},s)})})]}),r.jsxs("div",{className:"p3-control-block",children:[r.jsx("span",{className:"p3-control-label",children:"仮想異常零点（What-if 波形実験）"}),r.jsxs("label",{className:`p3-toggle-label${n?" is-checked":""}`,htmlFor:pr,children:[r.jsx("input",{id:pr,type:"checkbox",className:"p3-toggle-input","aria-label":"仮想的な異常零点 ρ* = β* + iγ* を1対混ぜる",checked:n,onChange:s=>z(s.target.checked)}),r.jsxs("span",{children:["異常零点 ",r.jsx(e,{tex:"\\rho_* = \\beta_* + i\\gamma_*"})," を 1 対混ぜる"]})]}),r.jsxs("p",{className:"p3-help-note",children:[r.jsx("strong",{children:"注意："}),"この仮想 1 対は単一波形 ",r.jsx(e,{tex:"W_{\\rho_*}(x)"})," の振幅成長だけを追加して観察する簡易例であり、実際の"," ",r.jsx(e,{tex:"\\zeta(s)"})," の関数等式が要請する対称な 4 つ組"," ",r.jsx(e,{tex:"\\{\\rho_*, \\overline{\\rho_*}, 1-\\rho_*, 1-\\overline{\\rho_*}\\}"})," ではありません。"]})]}),r.jsxs("div",{className:"p3-control-block",children:[r.jsxs("label",{className:"p3-control-label",htmlFor:ur,children:[r.jsxs("span",{children:["仮想零点の実部 ",r.jsx(e,{tex:"\\beta_*"})]}),r.jsxs("span",{className:"p3-mono",children:["β* = ",m.toFixed(2),"（RH との差 ",(m-.5).toFixed(2),"）"]})]}),r.jsx("input",{id:ur,type:"range",className:"p3-slider","aria-label":"仮想異常零点の実部 β*",min:.5,max:.9,step:.01,value:m,onChange:s=>K(Number(s.target.value))}),r.jsxs("div",{className:"p3-slider-scale",children:[r.jsx("span",{children:"0.50 (RH)"}),r.jsx("span",{children:"0.70"}),r.jsx("span",{children:"0.90"})]})]}),r.jsxs("div",{className:"p3-control-block",children:[r.jsxs("label",{className:"p3-control-label",htmlFor:br,children:[r.jsxs("span",{children:["仮想零点の虚部 ",r.jsx(e,{tex:"\\gamma_*"}),"（角周波数）"]}),r.jsxs("span",{className:"p3-mono",children:["γ* = ",d.toFixed(2)]})]}),r.jsx("input",{id:br,type:"range",className:"p3-slider","aria-label":"仮想異常零点の虚部 γ*",min:5,max:50,step:.01,value:d,onChange:s=>X(Number(s.target.value))}),r.jsxs("div",{className:"p3-slider-scale",children:[r.jsx("span",{children:"5.00"}),r.jsx("span",{children:"14.13 (≈γ₁)"}),r.jsx("span",{children:"30.00"}),r.jsx("span",{children:"50.00"})]})]})]}),r.jsxs("div",{className:"p3-card","aria-live":"polite","aria-atomic":"false",children:[r.jsx("h5",{className:"p3-card-title",children:"スペクトル・離散標本誤差の読み取り"}),r.jsxs("div",{className:"p3-subhead",children:[r.jsxs("span",{children:["使用零点と離散標本上の誤差（",L,"）"]}),r.jsx("span",{className:`p3-kind-tag ${n?"is-amber":"is-exact"}`,children:n?"仮想1対波あり":"仮想波なし"})]}),r.jsxs("dl",{className:"p3-readout-list",children:[r.jsxs("div",{className:"p3-readout-row",children:[r.jsxs("dt",{className:"p3-readout-key",children:["使用零点対数 ",r.jsx(e,{tex:"K"})," ／ 最大虚部 ",r.jsx(e,{tex:"\\gamma_K"})]}),r.jsxs("dd",{className:"p3-readout-val is-primary",children:["K = ",$,"（",q!==null?`γ_${$} = ${q.toFixed(4)}`:"未使用","）"]}),r.jsxs("dd",{className:"p3-readout-sub",children:["表示区間 x ∈ [",a.xMin,", ",a.xMax,"] ／ 評価点：",a.sampleCount," 点（対数等間隔標本）"]})]}),r.jsxs("div",{className:"p3-readout-row is-highlight",children:[r.jsxs("dt",{className:"p3-readout-key",children:["離散標本上の RMS 誤差（",r.jsx(e,{tex:"L^2"})," 標本・",n?"仮想波あり":"仮想波なし","）"]}),r.jsx("dd",{className:`p3-readout-val ${n?"is-amber":"is-primary"}`,children:E(o.activeRms,4)}),r.jsx("dd",{className:"p3-readout-sub",children:n?`仮想波なしの基準 RMS = ${E(o.baseRms,4)}（スケール：${L}）`:`連続 L² ノルムではなく ${a.sampleCount} 離散標本点上の RMS（スケール：${L}）`})]}),r.jsxs("div",{className:"p3-readout-row is-highlight",children:[r.jsxs("dt",{className:"p3-readout-key",children:["離散標本上の最大誤差（",n?"仮想波あり":"仮想波なし","）"]}),r.jsx("dd",{className:`p3-readout-val ${n?"is-warn":"is-secondary"}`,children:E(o.activeMaxErr,4)}),r.jsxs("dd",{className:"p3-readout-sub",children:["最大点 x ≈ ",o.activeMaxX.toFixed(2),n?` ／ 仮想波なしの最大誤差 = ${E(o.baseMaxErr,4)}（x ≈ ${o.baseMaxX.toFixed(2)}）`:""]})]})]}),r.jsxs("div",{className:"p3-subhead",children:[r.jsxs("span",{children:["仮想波 ",r.jsx(e,{tex:"\\rho_* = \\beta_* + i\\gamma_*"})," の包絡線成長"]}),r.jsx("span",{className:`p3-kind-tag ${n?"is-amber":"is-approx"}`,children:n?"グラフに反映中":"参考値（オフ）"})]}),r.jsxs("dl",{className:"p3-readout-list",children:[r.jsxs("div",{className:"p3-readout-row",children:[r.jsxs("dt",{className:"p3-readout-key",children:[r.jsx(e,{tex:"\\beta_*"})," による成長倍率 ",r.jsx(e,{tex:"x_{\\max}^{\\beta_* - 1/2}"}),"（",r.jsx(e,{tex:`x_{\\max}=${a.xMax}`}),"）"]}),r.jsx("dd",{className:`p3-readout-val ${m>.5?"is-amber":"is-secondary"}`,children:o.growthFactor>=100?`${ae(o.growthFactor,2)} 倍`:`${o.growthFactor.toFixed(3)} 倍`}),r.jsx("dd",{className:"p3-readout-sub",children:m<=.5+1e-9?"β* = 0.50 のため臨界線上と同じ定数振幅（成長なし）":`RH（β = 1/2）基準の振幅に対する右端 x = ${a.xMax} での倍率`})]}),r.jsxs("div",{className:"p3-readout-row",children:[r.jsxs("dt",{className:"p3-readout-key",children:["右端 ",r.jsx(e,{tex:`x=${a.xMax}`})," での包絡線振幅"]}),r.jsxs("dd",{className:"p3-readout-val is-rose",children:["±",E(o.envAtMax,4)]}),r.jsxs("dd",{className:"p3-readout-sub",children:["仮想波 |ρ*| = ",o.rhoStarAbs.toFixed(3),"（参考：第1零点波の包絡振幅 ±",E(o.envRh1AtMax,4),"）"]})]})]}),r.jsxs("div",{className:`p3-insight-box ${n?"is-amber":"is-info"}`,children:[r.jsx("strong",{children:"観察のまとめ："}),Yr,n?r.jsxs(r.Fragment,{children:[" ","なお、ここでの仮想 1 対 ",r.jsx(e,{tex:"W_{\\rho_*}(x)"})," は単一波の包絡成長を示すための仮設であり、対称な 4 つ組ではありません。"]}):r.jsxs(r.Fragment,{children:[" ","すべての零点が ",r.jsx(e,{tex:"\\beta = 1/2"})," 上にあるとき、正規化後の単一波"," ",r.jsx(e,{tex:"W_{\\rho_k}(x)/\\sqrt{x}"})," は一定振幅 ",r.jsx(e,{tex:"2/|\\rho_k|"})," に収まります。"]})]})]})]})]})}const ge=`# 第<!--chnum:explicit-formula-->27<!--/chnum-->章 素数が奏でるスペクトル——フォン・マンゴルトの明示公式と零点波形の重ね合わせ

<!--ch:perron-distributions-->[第26章](./ch26-perron-formula-and-horizontal-contours.md)<!--/ch-->の最後で、私たちは任意の打ち切り高さ$T \\ge 2$に対してチェビシェフ階段$\\psi_0(x)$を非自明零点の有限和と誤差項$O_x\\!\\left(\\frac{(\\log T)^2}{T}\\right)$で表す**打ち切り明示公式**（<!--ref:perron-distributions#thm-26-3|第{n}章 定理 {n}.3-->[第26章 定理 26.3](./ch26-perron-formula-and-horizontal-contours.md#thm-26-3)<!--/ref-->）を完成させた。

この打ち切り公式の(2)において固定した$x > 1$のもとで極限$T \\to \\infty$をとれば、誤差項$O_x\\!\\left(\\frac{(\\log T)^2}{T}\\right)$は消えて**フォン・マンゴルトの明示公式**（von Mangoldt's explicit formula）

$$
\\psi_0(x)
= x - \\sum_{\\rho} \\frac{x^\\rho}{\\rho} - \\log(2\\pi) - \\frac{1}{2}\\log(1 - x^{-2})
$$

（$x > 1$）が得られる。もっとも、<!--ref:perron-distributions#thm-26-3|第{n}章 定理 {n}.3-->[第26章 定理 26.3](./ch26-perron-formula-and-horizontal-contours.md#thm-26-3)<!--/ref-->の段階でも打ち切り余りや自明零点項$-\\frac{1}{2}\\log(1 - x^{-2})$、高さ対称な打ち切り、および$\\frac{\\zeta'(0)}{\\zeta(0)} = \\log(2\\pi)$への言及はすでに現れているが、この公式の成り立ちと意味を読み解くには次の$3$点を掘り下げる必要がある。第$1$に、原点留数$-\\frac{\\zeta'(0)}{\\zeta(0)}$が$-\\log(2\\pi)$になる値の由来を部分分数展開と関数等式の両面から導き、自明零点の留数和$\\sum_{k=1}^\\infty \\frac{x^{-2k}}{2k} = -\\frac{1}{2}\\log(1 - x^{-2})$の収束と$x \\to 1+$での振る舞いを確かめることである。第$2$に、対称極限$\\lim_{T \\to \\infty}\\sum_{\\lvert\\gamma\\rvert \\le T}\\frac{x^\\rho}{\\rho}$は項の絶対値和をとると**発散**するため項を自由には並べ替えられず、なぜ対称打ち切りの極限で素数冪$x = p^k$の跳びの中点値が再現され、素数冪を外した閉区間と跳びを含む区間とで収束の性質がどう変わるのか、その理由を解明することである。第$3$に、共役対$\\rho = \\beta + i\\gamma$と$\\overline{\\rho} = \\beta - i\\gamma$を実関数にまとめると、$1$対の零点は対数座標$u = \\log x$に沿って振動する包絡線付きの正弦波

$$
-\\frac{2 x^\\beta}{\\sqrt{\\beta^2 + \\gamma^2}} \\sin\\!\\left(\\gamma\\log x + \\arctan\\!\\left(\\frac{\\beta}{\\gamma}\\right)\\right)
$$

になるが、単一波の包絡線$x^\\beta$の見かけの大きさと無限和全体の誤差評価とをどこまで区別できるかを整理する必要がある。本章ではこれら$3$点を順に解き明かし、素数分布の揺らぎと零点スペクトルの関係を定量的に捉えよう。

---

<a id="sec-27-1"></a>
## §27.1 自明零点の留数和と定数項$-\\log(2\\pi)$の確認

::: prereq
### オイラー定数・$\\zeta(s)$の複素延長・$\\Gamma$の無限積と$\\zeta(0)$ | <!--ref:zeta-wall#thm-5-3|第{n}章 §{n}.3 定理 {n}.3-->[第5章 §5.3 定理 5.3](./ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref-->・<!--ref:identity-continuation#thm-8-5|第{n}章 §{n}.4 定理 {n}.5-->[第8章 §8.4 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->・<!--ref:gamma-function#thm-12-2|第{n}章 §{n}.2 定理 {n}.2-->[第12章 §12.2 定理 12.2](./ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref-->・<!--ref:continuation#thm-13-2|第{n}章 §{n}.3 定理 {n}.2-->[第13章 §13.3 定理 13.2](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-2)<!--/ref-->
実軸上の$\\gamma_{\\mathrm{E}} = 1 - I(1)$、$\\operatorname{Re}(s) > 0$へ正則に延びる$(s - 1)\\zeta(s) = s - s(s - 1)I(s)$、$\\Gamma'(1)/\\Gamma(1) = -\\gamma_{\\mathrm{E}}$、および$\\zeta(0) = -\\frac{1}{2}$。
### 関数等式と$\\zeta'/\\zeta$の部分分数展開 | <!--ref:functional-equation#thm-14-1|第{n}章 §{n}.1 定理 {n}.1-->[第14章 §14.1 定理 14.1](./ch14-functional-equation-and-xi.md#thm-14-1)<!--/ref-->・<!--ref:zeros#thm-17-2|第{n}章 §{n}.2 定理 {n}.2-->[第17章 §17.2 定理 17.2](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref-->
非対称形関数等式と$\\zeta'(s)/\\zeta(s)$の大域部分分数展開。
:::

明示公式の右辺に現れる2つの低次項（原点$s = 0$での留数$-\\frac{\\zeta'(0)}{\\zeta(0)}$と自明零点の寄与$\\sum_{k=1}^\\infty \\frac{x^{-2k}}{2k}$）をまず整理しよう。<!--ref:zeros#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref-->の部分分数展開からも、また関数等式の直接微分からも、まったく同じ値が2通りの美しい計算で確認できる<!--mn:mn-27-1-->。

::: margin mn-27-1 | 原点の値$\\zeta'(0)$とゼータ正規化 | 2通りの美しい計算で確認
$\\zeta(0) = -\\frac{1}{2}$かつ$\\frac{\\zeta'(0)}{\\zeta(0)} = \\log(2\\pi)$ですから、ただちに$\\zeta'(0) = -\\frac{1}{2}\\log(2\\pi)$も得られます。$\\operatorname{Re}(s) > 1$における$\\zeta'(s) = -\\sum_{n=1}^\\infty (\\log n)n^{-s}$との形式的な対応から、符号を反転した$-\\zeta'(0) = \\frac{1}{2}\\log(2\\pi)$は「すべての正の整数の対数の和$\\sum_{n=1}^\\infty \\log n$のゼータ正規化値」として数理物理学（カシミール効果や行列式正規化）にも登場する有名な定数です。
:::

<a id="lem-27-1"></a>
> **補題 27.1（原点定数$-\\frac{\\zeta'(0)}{\\zeta(0)} = -\\log(2\\pi)$と自明零点の留数和）**
> 1. **原点の対数微分と導関数値**
>
>    $$
>    \\begin{aligned}
>    \\frac{\\zeta'(0)}{\\zeta(0)} &= \\log(2\\pi), \\\\
>    \\zeta'(0) &= -\\frac{1}{2}\\log(2\\pi).
>    \\end{aligned}
>    $$
>
> 2. **自明零点の無限和の閉形式**
>    すべての$x > 1$に対して、級数$\\sum_{k = 1}^\\infty \\frac{x^{-2k}}{2k}$は絶対収束し（任意の$a > 1$に対し$[a, \\infty)$上で一様収束）、厳密に
>
>    $$
>    \\sum_{k = 1}^{\\infty} \\frac{x^{-2k}}{2k}
>    = -\\frac{1}{2}\\log(1 - x^{-2})
>    > 0
>    $$
>
>    に等しい。

**証明.** **(1) 証明1（部分分数展開からの直接代入）.** <!--ref:zeros#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref--> (3)の第2式によれば、領域$\\Omega_\\zeta = \\mathbb{C} \\setminus (\\{1\\} \\cup \\{-2n : n \\in \\mathbb{N}\\} \\cup Z_\\xi)$上のすべての点$s$において

$$
\\begin{aligned}
\\frac{\\zeta'(s)}{\\zeta(s)}
&= \\log(2\\pi) - 1 - \\frac{1}{s - 1} \\\\
&\\quad + \\sum_{n = 1}^{\\infty} \\left(\\frac{1}{s + 2n} - \\frac{1}{2n}\\right) \\\\
&\\quad + \\sum_{\\rho} \\left(\\frac{1}{s - \\rho} + \\frac{1}{\\rho}\\right)
\\end{aligned}
$$

が成り立つ。$s = 0$は極でも零点でもない（$\\zeta(0) = -\\frac{1}{2} \\ne 0$ゆえ$0 \\in \\Omega_\\zeta$）から、直接$s = 0$を代入することができる。すると$-1 - \\frac{1}{0 - 1} = 0$、およびすべての項で$\\frac{1}{0 + 2n} - \\frac{1}{2n} = 0$、$\\frac{1}{0 - \\rho} + \\frac{1}{\\rho} = 0$が消え去り、ただ一行で

$$
\\frac{\\zeta'(0)}{\\zeta(0)} = \\log(2\\pi)
$$

を得る。さらに<!--ref:continuation#thm-13-2|第{n}章 定理 {n}.2-->[第13章 定理 13.2](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-2)<!--/ref-->より$\\zeta(0) = -\\frac{1}{2}$ゆえ、$\\zeta'(0) = -\\frac{1}{2}\\log(2\\pi)$である。

**証明2（関数等式による独立確認）.** <!--ref:functional-equation#thm-14-1|第{n}章 定理 {n}.1-->[第14章 定理 14.1](./ch14-functional-equation-and-xi.md#thm-14-1)<!--/ref--> (1)の非対称形関数等式において$s = 1 - w$とおくと、$\\sin\\!\\left(\\frac{\\pi(1 - w)}{2}\\right) = \\cos\\!\\left(\\frac{\\pi w}{2}\\right)$より$w = 1$の穿孔近傍$0 < \\lvert w - 1\\rvert < 1$で

$$
\\zeta(1 - w)
= 2^{1 - w}\\pi^{-w}\\,\\Gamma(w)\\,\\cos\\!\\left(\\frac{\\pi w}{2}\\right)\\zeta(w)
$$

が成り立つ。ここで<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (3)より、$g(w) := (w - 1)\\zeta(w) = w - w(w - 1)I(w)$は開半平面$\\operatorname{Re}(w) > 0$全体で正則であり、$g(1) = 1$かつ$g'(1) = 1 - I(1)$を満たす。さらに実軸上の値$I(1) = 1 - \\gamma_{\\mathrm{E}}$を与える<!--ref:zeta-wall#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](./ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref--> (2)（同定理自体は実数$s > 0$の主張であり、複素近傍での正則延長は直前の<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (3)による）を合わせれば$g'(1) = \\gamma_{\\mathrm{E}}$であるから、正則関数$g(w)$の$w = 1$まわりのテイラー展開は

$$
\\begin{aligned}
g(w)
&= (w - 1)\\zeta(w) \\\\
&= 1 + \\gamma_{\\mathrm{E}}(w - 1) + O\\bigl((w - 1)^2\\bigr)
\\end{aligned}
$$

となる。一方、$\\cos\\!\\left(\\frac{\\pi w}{2}\\right) = \\sin\\!\\left(\\frac{\\pi(1 - w)}{2}\\right) = -\\frac{\\pi}{2}(w - 1) + O\\bigl((w - 1)^3\\bigr)$ゆえ、積$P(w) := \\cos\\!\\left(\\frac{\\pi w}{2}\\right)\\zeta(w) = \\frac{\\sin(\\frac{\\pi(1 - w)}{2})}{w - 1}\\,g(w)$は$w = 1$で正則に補完できて

$$
P(w)
= -\\frac{\\pi}{2}\\Bigl(1 + \\gamma_{\\mathrm{E}}(w - 1) + O\\bigl((w - 1)^2\\bigr)\\Bigr)
$$

となり、$P'(1)/P(1) = +\\gamma_{\\mathrm{E}}$を得る。残りの因子$Q(w) := 2^{1 - w}\\pi^{-w}\\Gamma(w)$の$w = 1$における対数微分は、<!--ref:gamma-function#thm-12-2|第{n}章 定理 {n}.2-->[第12章 定理 12.2](./ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref--> (3)の$\\frac{\\Gamma'(1)}{\\Gamma(1)} = -\\gamma_{\\mathrm{E}}$を用いると

$$
\\begin{aligned}
\\frac{Q'(1)}{Q(1)}
&= -\\log 2 - \\log\\pi + \\frac{\\Gamma'(1)}{\\Gamma(1)} \\\\
&= -\\log(2\\pi) - \\gamma_{\\mathrm{E}}
\\end{aligned}
$$

となる。$\\zeta(1 - w) = Q(w)P(w)$を$w = 1$で対数微分すると$-\\frac{\\zeta'(0)}{\\zeta(0)} = \\frac{Q'(1)}{Q(1)} + \\frac{P'(1)}{P(1)} = -\\log(2\\pi)$、すなわち$\\frac{\\zeta'(0)}{\\zeta(0)} = \\log(2\\pi)$が再び確認される。

**(2)** 任意の$x > 1$に対して$u := x^{-2} \\in (0, 1)$である。対数級数$-\\log(1 - u) = \\sum_{k=1}^\\infty \\frac{u^k}{k}$（$\\lvert u\\rvert < 1$で絶対収束、$\\lvert u\\rvert \\le a^{-2} < 1$で一様収束）の両辺を$2$で割れば、

$$
\\begin{aligned}
\\sum_{k = 1}^{\\infty} \\frac{x^{-2k}}{2k}
&= \\frac{1}{2}\\sum_{k = 1}^{\\infty} \\frac{(x^{-2})^k}{k} \\\\
&= -\\frac{1}{2}\\log(1 - x^{-2})
\\end{aligned}
$$

となる。$0 < 1 - x^{-2} < 1$ゆえ$-\\frac{1}{2}\\log(1 - x^{-2}) > 0$である。$\\blacksquare$

ここで各項の大きさと役割を整理しておこう。$x \\ge 2$の範囲では自明零点の寄与$-\\frac{1}{2}\\log(1 - x^{-2})$は$0$と$\\frac{1}{2}\\log(4/3) \\approx 0.144$の間に収まり、$x$が大きくなると$\\frac{1}{2x^2} + O(x^{-4})$として急速に小さくなる（$x$の大きい領域では有界かつ微小な補正である）。同様に$-\\log(2\\pi) \\approx -1.837877$も不変の小さな定数オフセットにすぎない。ところが$x \\to 1+$に近づくにつれて自明零点項$-\\frac{1}{2}\\log(1 - x^{-2})$は対数的に$+\\infty$へ駆け上がる。この特異性が明示公式の中でどのように相殺されているのかは<!--ex:explicit-formula#exr-27-1|問題 {n}.1-->[問題 27.1](../exercises/ex27.md#exr-27-1)<!--/ex--> (1)で詳しく確かめることになる。

また、上の補題によって<!--ref:perron-distributions#thm-26-3|第{n}章 定理 {n}.3-->[第26章 定理 26.3](./ch26-perron-formula-and-horizontal-contours.md#thm-26-3)<!--/ref-->で$-\\frac{\\zeta'(0)}{\\zeta(0)}$のまま置いていた原点留数が厳密に$-\\log(2\\pi)$として整理された。なお、台が$(0, \\infty)$内のコンパクト集合に収まる滑らかな窓関数$w \\in C_c^\\infty((0, \\infty))$を用いる平滑化明示公式（<!--ref:weil-explicit-formula#thm-25-1|第{n}章 定理 {n}.1-->[第25章 定理 25.1](./ch25-weil-smoothed-explicit-formula.md#thm-25-1)<!--/ref-->）では、メリン変換$\\widetilde{w}(s)$が整関数であり$-\\frac{\\zeta'(s)}{\\zeta(s)}$も$s = 0$で正則（$\\zeta(0) = -\\frac{1}{2} \\ne 0$）であるため、被積分関数に原点$s = 0$の極は生じない。これに対して本章では、不連続な階段を切り出すために核$\\frac{1}{s}$を乗じているため、$s = 0$に1位の極が現れて原点留数$-\\frac{\\zeta'(0)}{\\zeta(0)} = -\\log(2\\pi)$が寄与するという違いがある。

---

<a id="sec-27-2"></a>
## §27.2 フォン・マンゴルトの明示公式と条件収束の本質

::: prereq
### 打ち切り明示公式（局所一様形） | <!--ref:perron-distributions#thm-26-3|第{n}章 §{n}.3 定理 {n}.3-->[第26章 §26.3 定理 26.3](./ch26-perron-formula-and-horizontal-contours.md#thm-26-3)<!--/ref-->
固定$x > 1$および素数冪不含$[a, b] \\subset (1, \\infty)$上の打ち切り誤差$O((\\log T)^2 / T)$。
### 非自明零点の閉帯閉じ込めと零点個数公式 | <!--ref:zeros#thm-17-1|第{n}章 §{n}.1 定理 {n}.1-->[第17章 §17.1 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref-->・<!--ref:zeros#thm-17-3|§{n}.4 定理 {n}.3-->[§17.4 定理 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref-->
閉帯$0 \\le \\beta \\le 1$、$\\gamma \\ne 0$、共役対称性、$N(T) = \\frac{T}{2\\pi}\\log\\frac{T}{2\\pi e} + O(\\log T)$、および単位閉区間内の零点総数$O(\\log T)$。
:::

たとえば素数冪$8 = 2^3$に重み$\\frac{1}{3}$を付け、そこに$\\log 8$を掛けると$\\frac{1}{3}\\log(2^3) = \\log 2$となる。一般に素数冪$p^k$でも$\\frac{\\log(p^k)}{k} = \\log p$が成り立つ。リーマンは1859年の[\`[Rie1859]\`](../references/bibliography.md#bib-rie1859)で素数冪$p^k$に重み$\\frac{1}{k}$を付けた公式を提示し、**ハンス・フォン・マンゴルト**（Hans von Mangoldt）は1895年に[\`[Man1895]\`](../references/bibliography.md#bib-man1895)で対数微分の重み$\\log p$による$\\psi$の明示公式を厳密に証明した。本書ではこの$\\psi$に対する明示公式を先に証明する。

ただし非自明零点にわたる級数は**高さについて対称な極限$\\lim_{T \\to \\infty}\\sum_{\\lvert\\gamma\\rvert \\le T}\\frac{x^\\rho}{\\rho}$**として定義する必要があり、絶対収束しないため**項を無条件に並べ替えることはできない**。

実際の跳びの姿を小さな数値で確かめておこう。$x = 8 = 2^3$では、$7$までの素数冪の和が$\\psi(8-) = 2\\log 2 + \\log 3 + \\log 5 + \\log 7 = \\log 420$、$x = 8$で$\\Lambda(8) = \\log 2$だけ跳んで$\\psi(8) = \\log 840$となるため、中点値は$\\psi_0(8) = \\log 420 + \\frac{1}{2}\\log 2$である——これに対し素数冪でない合成数$x = 6$の前後では平らな定数$\\log 60$のまま動かない——。ところが右辺に並ぶ$x$、$-\\frac{x^\\rho}{\\rho}$、$-\\frac{1}{2}\\log(1 - x^{-2})$はすべて$x > 1$上で無限回微分可能な滑らかな関数である。滑らかな関数の重ね合わせが不連続な跳びとその中点値を正確に作り出す一方で、一様収束する閉区間と非一様な区間がどう分かれ、なぜ絶対収束が破綻するのかを次の定理でまとめて証明しよう。

<a id="thm-27-1"></a>
> **定理 27.1（フォン・マンゴルトの明示公式と条件収束性）**
> 1. **すべての$x > 1$に対する明示公式**
>    任意の実数$x > 1$に対して、対称和の極限$\\lim_{T \\to \\infty}\\sum_{\\lvert\\gamma\\rvert \\le T}\\frac{x^\\rho}{\\rho}$が存在し、次の**フォン・マンゴルトの明示公式**が成立する（和は非自明零点$\\rho = \\beta + i\\gamma$を重複度込みでわたる）：
>
>    $$
>    \\begin{aligned}
>    \\psi_0(x)
>    &= x - \\lim_{T \\to \\infty}\\sum_{\\lvert\\gamma\\rvert \\le T} \\frac{x^\\rho}{\\rho} \\\\
>    &\\quad - \\log(2\\pi) - \\frac{1}{2}\\log(1 - x^{-2}).
>    \\end{aligned}
>    $$
>
>    なお$\\rho$と$\\overline{\\rho}$は常に組で$\\lvert\\gamma\\rvert \\le T$に含まれるため、各部分和$\\sum_{\\lvert\\gamma\\rvert \\le T}\\frac{x^\\rho}{\\rho}$は実数値をとる。
> 2. **素数冪を含まないコンパクト区間上の一様収束と跳び点での非一様性**
>    素数冪を1つも含まない任意の有界閉区間$[a, b] \\subset (1, \\infty)$上では、$T \\to \\infty$のとき
>
>    $$
>    \\begin{aligned}
>    &\\sup_{x \\in [a, b]} \\biggl\\lvert \\psi(x) - \\biggl(x - \\sum_{\\lvert\\gamma\\rvert \\le T} \\frac{x^\\rho}{\\rho} \\\\
>    &\\qquad\\qquad - \\log(2\\pi) - \\frac{1}{2}\\log(1 - x^{-2})\\biggr)\\biggr\\rvert \\\\
>    &\\quad = O_{a, b}\\!\\left(\\frac{(\\log T)^2}{T}\\right) \\xrightarrow{T \\to \\infty} 0
>    \\end{aligned}
>    $$
>
>    と一様に収束する。一方、素数冪を含む任意の非退化区間$I \\subset (1, \\infty)$上では、部分和は$\\psi_0$に一様収束しない。
> 3. **非絶対収束（条件収束）**
>    任意の$x > 1$に対して、絶対値の級数は発散する：
>
>    $$
>    \\sum_{\\rho} \\left\\lvert \\frac{x^\\rho}{\\rho}\\right\\rvert = +\\infty.
>    $$
>
>    したがって(1)の零点和$\\sum_\\rho \\frac{x^\\rho}{\\rho}$は絶対収束しない条件収束級数であり、項を無条件に並べ替えることはできない（本書では高さについて対称な打ち切り$\\lvert\\gamma\\rvert \\le T$の極限を採用する）。

**証明.** **(1) および (2)** <!--ref:perron-distributions#thm-26-3|第{n}章 定理 {n}.3-->[第26章 定理 26.3](./ch26-perron-formula-and-horizontal-contours.md#thm-26-3)<!--/ref--> (2)と<!--ref:explicit-formula#lem-27-1|補題 {n}.1-->[補題 27.1](#lem-27-1)<!--/ref--> (1)を組み合わせよう。任意の固定$x > 1$に対して、すべての$T \\ge 2$で

$$
\\begin{aligned}
&\\biggl\\lvert \\psi_0(x) - \\biggl(x - \\sum_{\\lvert\\gamma\\rvert \\le T} \\frac{x^\\rho}{\\rho} \\\\
&\\qquad - \\log(2\\pi) - \\frac{1}{2}\\log(1 - x^{-2})\\biggr)\\biggr\\rvert \\\\
&\\quad \\le C_x\\,\\frac{(\\log T)^2}{T}
\\end{aligned}
$$

が成り立つ。$T \\to \\infty$で$\\frac{(\\log T)^2}{T} \\to 0$ゆえ、(1)の対称極限の存在と等式がすべての$x > 1$について直ちに従う（<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (3)の共役対称性より$\\rho$が重複度$m_\\rho$の零点なら$\\overline{\\rho}$も同じ条件$\\lvert\\gamma\\rvert \\le T$に同じ重複度で入り、$\\frac{x^\\rho}{\\rho} + \\frac{x^{\\overline{\\rho}}}{\\overline{\\rho}} = 2\\operatorname{Re}\\bigl(\\frac{x^\\rho}{\\rho}\\bigr) \\in \\mathbb{R}$となる）。

同様に、素数冪を1つも含まない任意の有界閉区間$[a, b] \\subset (1, \\infty)$上ではすべての$x \\in [a, b]$で$\\psi_0(x) = \\psi(x)$かつ<!--ref:perron-distributions#thm-26-3|第{n}章 定理 {n}.3-->[第26章 定理 26.3](./ch26-perron-formula-and-horizontal-contours.md#thm-26-3)<!--/ref--> (2)の定数$C_{a, b}$を$x \\in [a, b]$に依らず一様にとれるため、(2)前半の一様収束が直ちに従う。

逆に、素数冪$q = p^k$を含む任意の非退化区間$I \\subset (1, \\infty)$（開・半開・閉のいずれでもよく、$q$が端点であってもよい）を考える。各$T \\ge 2$に対し部分和

$$
\\begin{aligned}
F_T(x)
&:= x - \\sum_{\\lvert\\gamma\\rvert \\le T} \\frac{x^\\rho}{\\rho} \\\\
&\\quad - \\log(2\\pi) - \\frac{1}{2}\\log(1 - x^{-2})
\\end{aligned}
$$

は$(1, \\infty)$上で連続である。もし$F_T$が$I$上で$\\psi_0$に一様収束するならば、一様収束する連続関数列の極限は連続であるから（<!--ref:zeta-euler#thm-4-1|第{n}章 定理 {n}.1-->[第4章 定理 4.1](./ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref-->）、制限$\\psi_0|_I$は$I$上で連続でなければならない。ところが$I$は非退化区間ゆえ、$q$が$I$の左端でなければ$q$の左側が$I$に含まれて$\\lim_{x \\to q-,\\, x \\in I}\\psi_0(x) = \\psi(q-) = \\psi_0(q) - \\frac{1}{2}\\log p \\ne \\psi_0(q)$となり、$q$が$I$の左端であれば右端ではないため$q$の右側が$I$に含まれて$\\lim_{x \\to q+,\\, x \\in I}\\psi_0(x) = \\psi(q+) = \\psi_0(q) + \\frac{1}{2}\\log p \\ne \\psi_0(q)$となる。いずれの場合も$\\psi_0|_I$は$x = q$で不連続となり矛盾する。よって$I$上では一様収束しない。

**(3)** 任意の$x > 1$を固定する。非自明零点$\\rho = \\beta + i\\gamma$はすべて閉帯$0 \\le \\beta \\le 1$に属するため（<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (2)；境界$\\beta = 0, 1$上の無零点性は<!--ch:pnt-->[第30章](./ch30-pnt-and-classical-wall.md)<!--/ch-->で示す）、$x^\\beta \\ge 1$が成り立つ。

任意の整数$k \\ge 2$に対し、半開区間$(2^{k - 1}, 2^k]$に含まれる非自明零点の重複度込み実個数を（相異なる零点の集合$Z_\\xi$にわたって位数を加え、重複度を二重計数しないように）

$$
M_k := \\sum_{\\substack{\\rho \\in Z_\\xi \\\\ 2^{k - 1} < \\gamma \\le 2^k}} \\operatorname{ord}_\\rho(\\xi)
$$

とおく。<!--ref:zeros#def-17-1|第{n}章 定義 {n}.1-->[第17章 定義 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-1)<!--/ref--> (2)の中点規約では、高さ$t$上にある相異なる零点の重複度和を$m(t) := \\sum_{\\rho \\in Z_\\xi,\\ \\gamma = t}\\operatorname{ord}_\\rho(\\xi)$とおくと$N(t+) - N(t) = \\frac{1}{2}m(t)$であるから、

$$
\\begin{aligned}
M_k
&= N(2^k+) - N(2^{k - 1}+) \\\\
&= \\bigl(N(2^k) - N(2^{k - 1})\\bigr) \\\\
&\\quad + \\frac{1}{2}m(2^k) - \\frac{1}{2}m(2^{k - 1})
\\end{aligned}
$$

が成り立つ。ここで<!--ref:zeros#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref--> (3)（両端を含む単位閉区間内の零点個数上界）より$0 \\le m(2^k) \\le \\sum_{\\rho \\in Z_\\xi,\\ 2^k \\le \\gamma \\le 2^k + 1}\\operatorname{ord}_\\rho(\\xi) = O(\\log 2^k) = O(k)$、同様に$m(2^{k - 1}) = O(k)$であるから、両端の補正は$O(k)$に収まる。さらに同定理(2)（リーマン＝フォン・マンゴルトの公式）の$N(T) = \\frac{T}{2\\pi}\\log\\frac{T}{2\\pi e} + O(\\log T)$を合わせると、十分大きいすべての整数$k \\ge k_0$に対して

$$
\\begin{aligned}
M_k
&= N(2^k) - N(2^{k - 1}) + O(k) \\\\
&= \\frac{2^k}{2\\pi}\\log\\frac{2^k}{2\\pi e} \\\\
&\\quad - \\frac{2^{k - 1}}{2\\pi}\\log\\frac{2^{k - 1}}{2\\pi e} + O(k) \\\\
&= \\frac{2^{k - 1}}{2\\pi}\\log\\frac{2^k}{2\\pi e} \\\\
&\\quad + \\frac{2^{k - 1}\\log 2}{2\\pi} + O(k) \\\\
&\\ge c_1\\,k\\,2^{k - 1}
\\end{aligned}
$$

（ある正定数$c_1 > 0$について）と下から抑えられる。この区間内のすべての零点$\\rho = \\beta + i\\gamma$（$2^{k - 1} < \\gamma \\le 2^k$）に対して$\\lvert\\rho\\rvert = \\sqrt{\\beta^2 + \\gamma^2} \\le \\sqrt{1 + 2^{2k}} \\le 2^{k + 1}$であるから、

$$
\\begin{aligned}
\\sum_{2^{k - 1} < \\gamma \\le 2^k} \\left\\lvert\\frac{x^\\rho}{\\rho}\\right\\rvert
&\\ge \\sum_{2^{k - 1} < \\gamma \\le 2^k} \\frac{1}{2^{k + 1}} \\\\
&= \\frac{M_k}{2^{k + 1}} \\\\
&\\ge \\frac{c_1\\,k\\,2^{k - 1}}{2^{k + 1}} \\\\
&= \\frac{c_1}{4}\\,k
\\end{aligned}
$$

となる。ゆえに$k \\ge k_0$について足し上げれば部分和は限りなく増大し、$\\sum_\\rho \\left\\lvert\\frac{x^\\rho}{\\rho}\\right\\rvert = +\\infty$が完全に証明された<!--mn:mn-27-2-->。$\\blacksquare$

::: margin mn-27-2 | 1点での絶対収束すら不可能な理由 | $\\sum_\\rho \\left\\lvert\\frac{x^\\rho}{\\rho}\\right\\rvert = +\\infty$が完全に証明された
明示公式そのものからも、零点和$\\sum_\\rho \\frac{x^\\rho}{\\rho}$が**ただ1点$x_0 > 1$で絶対収束することすら不可能**だと分かります。もしある$x_0 > 1$で$\\sum_\\rho \\lvert x_0^\\rho/\\rho\\rvert < \\infty$なら、$0 \\le \\beta \\le 1$より$x_0^\\beta \\ge 1$ゆえ$\\sum_\\rho \\frac{1}{\\lvert\\rho\\rvert} < \\infty$が従います。すると任意の有界閉区間$[a, b] \\subset (1, \\infty)$上で$\\lvert x^\\rho/\\rho\\rvert \\le b/\\lvert\\rho\\rvert$となるため、ワイエルシュトラスのM判定法から級数$\\sum_\\rho \\frac{x^\\rho}{\\rho}$は$(1, \\infty)$内のすべてのコンパクト区間上で一様収束し、連続関数の和として$(1, \\infty)$上連続になってしまいます。これはすべての素数冪$x = 2, 3, 4, 5, 7, \\dots$で不連続に跳ぶ左辺$\\psi_0(x)$と矛盾します。
:::

ここで、上の証明で置いた高さ$T$までの右辺全体$F_T(x) = x - \\sum_{\\lvert\\gamma\\rvert \\le T}\\frac{x^\\rho}{\\rho} - \\log(2\\pi) - \\frac{1}{2}\\log(1 - x^{-2})$（主項$x$・定数項$-\\log(2\\pi)$・自明零点項をすべて含む連続関数）を使って、<!--ref:explicit-formula#thm-27-1|定理 {n}.1-->[定理 27.1](#thm-27-1)<!--/ref-->の動きを$x = 8$と$x = 12$で検算しておこう。$x = 8 = 2^3$では、まず$T$を固定して$x \\to 8+$を先に取ると$F_T$の連続性から$F_T(8)$となり、続いて$T \\to \\infty$を取れば(1)より中点値$\\psi_0(8) = \\log 420 + \\frac{1}{2}\\log 2$が得られる。

ところが順序を逆にし、素数冪のない$8 < x < 9$の各点で先に$T \\to \\infty$を取ると(1)より$F_T(x) \\to \\psi(8) = \\log 840$となり、その後$x \\to 8+$を取れば$\\log 840$となって、先ほどの値とちょうど$\\frac{1}{2}\\log 2$だけ食い違う（左からの$x \\to 8-$でも同様に$\\log 420$となり、左右の極限差$\\log 2$が現れる）。各有限和$F_T$は連続であるから、もし$[8, 8.5]$上で一様収束すれば極限も$x = 8$で右連続となり、$T \\to \\infty$と$x \\to 8+$の順序を交換できるはずである。<!--ch:improper-integrals-fubini-->[第18章](./ch18-improper-integrals-and-fubini.md)<!--/ch-->で極限操作の順序交換により値が変わる実例を見た通り、$x = 8$で交換できないことは、(2)の通り跳びを含む区間で一様収束しないことを示している（なお零点和は(3)の通り絶対収束もしないため、(1)では高さ対称の打ち切り$\\lvert\\gamma\\rvert \\le T$の順序を固定している）。

これに対し、異なる素因数を$2$つ持つ$x = 12 = 2^2 \\cdot 3$では跳びが起きない。前後の素数冪$11$と$13$を避けた閉区間$[11.5, 12.5]$をとれば、(2)により$F_T(x)$は平らな定数$\\psi(12) = \\log 27720$へ$O((\\log T)^2 / T)$の速さで一様に収束し、$x \\to 12+$と$T \\to \\infty$のどちらを先に取っても同じ$\\log 27720$に一致する。一般に素数冪を外した閉区間$[a, b]$上では$F_T(x)$が$\\psi(x)$へ$O_{a, b}((\\log T)^2 / T)$で一様収束する一方、$x$自体を大きく動かして素数分布の漸近評価（<!--ch:pnt-->[第30章](./ch30-pnt-and-classical-wall.md)<!--/ch-->）を導く場面では、先に$T \\to \\infty$を取るのではなく前章<!--ref:perron-distributions#thm-26-3|第{n}章 定理 {n}.3-->[第26章 定理 26.3](./ch26-perron-formula-and-horizontal-contours.md#thm-26-3)<!--/ref--> (1)の有限打ち切りへ戻り、$x$に合わせて選んだ高さ$T = T(x)$で零点の個数・実部の上界と打ち切り誤差を釣り合わせることになる。

---

<a id="sec-27-3"></a>
## §27.3 零点のスペクトル解剖——実部$\\beta$は包絡線、虚部$\\gamma$は角周波数

::: prereq
### 実軸$(0, 1)$の無零点性 | <!--ref:zeta-wall#thm-5-3|第{n}章 §{n}.3 定理 {n}.3-->[第5章 §5.3 定理 5.3](./ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref-->
$(0, 1)$上で$\\zeta(s) < 0$。
### 閉帯への閉じ込めと共役・4つ組対称性 | <!--ref:functional-equation#thm-14-2|第{n}章 §{n}.2 定理 {n}.2-->[第14章 §14.2 定理 14.2](./ch14-functional-equation-and-xi.md#thm-14-2)<!--/ref-->・<!--ref:zeros#thm-17-1|第{n}章 §{n}.1 定理 {n}.1-->[第17章 §17.1 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref-->
すべての非自明零点が$0 \\le \\beta \\le 1$かつ$\\gamma \\ne 0$を満たすこと、および$s \\mapsto 1 - s$と$s \\mapsto \\overline{s}$に関する対称性。
### フォン・マンゴルトの明示公式 | <!--ref:explicit-formula#thm-27-1|§{n}.2 定理 {n}.1-->[§27.2 定理 27.1](#thm-27-1)<!--/ref-->
素数の階段$\\psi_0(x) - x$を支配する零点級数$-\\sum_\\rho \\frac{x^\\rho}{\\rho}$。
:::

<!--ref:explicit-formula#thm-27-1|定理 {n}.1-->[定理 27.1](#thm-27-1)<!--/ref-->の公式には複素数$\\rho$のべき$x^\\rho$が並んでいるが、実際には$\\psi_0(x)$も$x$も実数である。<!--ref:complex-powers#sec-6-4|第{n}章 §{n}.4-->[第6章 §6.4](./ch06-holomorphic-and-complex-powers.md#sec-6-4)<!--/ref-->で見たように、複素べき$x^{\\beta + i\\gamma} = x^\\beta e^{i\\gamma\\log x}$は実部$\\beta$が「大きさ」を、虚部$\\gamma$が「回転」を担っている。そこで共役対$\\rho = \\beta + i\\gamma$と$\\overline{\\rho} = \\beta - i\\gamma$をペアにして実数関数へ書き下すと、素数分布を「波のスペクトル分解」として眺める驚くべき風景が開ける。

<a id="prop-27-1"></a>
> **命題 27.1（共役零点ペアの実振動波形とスペクトル分解）**
> 1. **実零点の不在と上半平面ペアの分解**
>    <!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (2), (3)（および$(0, 1)$上で$\\zeta(\\sigma) < 0$を与える<!--ref:zeta-wall#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](./ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref--> (3)）より、すべての非自明零点$\\rho = \\beta + i\\gamma$は$0 \\le \\beta \\le 1$かつ$\\gamma \\ne 0$を満たし、共役対$\\{\\rho, \\overline{\\rho}\\}$は同じ重複度で現れる。したがって非自明零点の和は上半平面$\\gamma > 0$の零点ペア$\\{\\rho, \\overline{\\rho}\\}$ごとにまとめられ、1つのペアが素数の階段$\\psi_0(x) - x$へ寄与する実数値波形は
>
>    $$
>    \\begin{aligned}
>    W_\\rho(x)
>    &:= -\\left(\\frac{x^\\rho}{\\rho} + \\frac{x^{\\overline{\\rho}}}{\\overline{\\rho}}\\right) \\\\
>    &= -\\frac{2 x^\\beta}{\\sqrt{\\beta^2 + \\gamma^2}} \\sin\\!\\left(\\gamma\\log x + \\arctan\\!\\left(\\frac{\\beta}{\\gamma}\\right)\\right)
>    \\end{aligned}
>    $$
>
>    と表される。対数変数$u = \\log x$で見ると、これは包絡線$\\frac{2 e^{\\beta u}}{\\lvert\\rho\\rvert}$と角周波数$\\gamma$を持つ振動波である。
> 2. **対数スケールにおける各波の役割とリーマン予想の見通し**
>    すべての$x > 1$に対して、定数項$-\\log(2\\pi)$および自明零点項$-\\frac{1}{2}\\log(1 - x^{-2})$（$x \\ge 2$で有界な低次項）と零点波の和を分けた表示
>
>    $$
>    \\begin{aligned}
>    \\psi_0(x) - x
>    &= \\lim_{T \\to \\infty} \\sum_{0 < \\gamma \\le T} W_\\rho(x) \\\\
>    &\\quad - \\log(2\\pi) - \\frac{1}{2}\\log(1 - x^{-2})
>    \\end{aligned}
>    $$
>
>    が成り立つ（和は$\\gamma > 0$の非自明零点を重複度込みでわたる）。各波形$W_\\rho(e^u)$において、
>    - 虚部$\\gamma > 0$は対数軸$u = \\log x$上の**角周波数**（周期$2\\pi/\\gamma$）を決め、
>    - 実部$\\beta \\in [0, 1]$は$x$の増加に対する**包絡線（振幅の増大率）$x^\\beta = e^{\\beta u}$**を決める。
>
>    とくに$\\sqrt{x} = e^{u/2}$で割って正規化した各ペアの波形
>
>    $$
>    \\frac{W_\\rho(e^u)}{e^{u/2}}
>    = -\\frac{2 e^{(\\beta - 1/2)u}}{\\sqrt{\\beta^2 + \\gamma^2}} \\sin\\!\\left(\\gamma u + \\arctan\\!\\left(\\frac{\\beta}{\\gamma}\\right)\\right)
>    $$
>
>    において、リーマン予想（すべての$\\rho$で$\\beta = \\frac{1}{2}$）は、すべての単一波の振幅がそれぞれ$u$に依存しない定数$\\frac{2}{\\lvert\\rho\\rvert}$（各対ごとに異なる一定値）に保たれ、$\\beta > \\frac{1}{2}$によって指数増大する単一波が1つも現れないことに対応する。

**証明.** **(1)** 非自明零点$\\rho = \\beta + i\\gamma$は<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (2), (3)より$0 \\le \\beta \\le 1$かつ$\\gamma \\ne 0$を満たし、共役対称性$\\zeta(\\overline{s}) = \\overline{\\zeta(s)}$より$\\rho$（$\\gamma > 0$）が重複度$m_\\rho$の零点であれば$\\overline{\\rho} = \\beta - i\\gamma$も同じ重複度$m_\\rho$の零点となる。

そこで$\\rho = \\beta + i\\gamma$（$\\beta \\ge 0,\\ \\gamma > 0$）に対して$\\frac{x^\\rho}{\\rho} + \\frac{x^{\\overline{\\rho}}}{\\overline{\\rho}} = 2\\operatorname{Re}\\!\\left(\\frac{x^{\\beta + i\\gamma}}{\\beta + i\\gamma}\\right)$を計算する。$x^{\\beta + i\\gamma} = x^\\beta\\bigl(\\cos(\\gamma\\log x) + i\\sin(\\gamma\\log x)\\bigr)$および$\\frac{1}{\\beta + i\\gamma} = \\frac{\\beta - i\\gamma}{\\beta^2 + \\gamma^2}$を掛けて実部を取り出すと、

$$
\\begin{aligned}
W_\\rho(x)
&= -\\frac{2 x^\\beta}{\\beta^2 + \\gamma^2}\\operatorname{Re}\\Bigl((\\beta - i\\gamma) \\\\
&\\qquad \\times \\bigl(\\cos(\\gamma\\log x) + i\\sin(\\gamma\\log x)\\bigr)\\Bigr) \\\\
&= -\\frac{2 x^\\beta}{\\beta^2 + \\gamma^2}\\Bigl(\\beta\\cos(\\gamma\\log x) + \\gamma\\sin(\\gamma\\log x)\\Bigr).
\\end{aligned}
$$

ここで$\\alpha := \\arctan\\!\\left(\\frac{\\beta}{\\gamma}\\right) \\in \\bigl[0, \\frac{\\pi}{2}\\bigr)$とおくと、$\\beta \\ge 0,\\ \\gamma > 0$ゆえ$\\sin\\alpha = \\frac{\\beta}{\\sqrt{\\beta^2 + \\gamma^2}} \\ge 0$かつ$\\cos\\alpha = \\frac{\\gamma}{\\sqrt{\\beta^2 + \\gamma^2}} > 0$である。よって三角関数の合成公式から

$$
W_\\rho(x)
= -\\frac{2 x^\\beta}{\\sqrt{\\beta^2 + \\gamma^2}} \\sin\\!\\left(\\gamma\\log x + \\arctan\\!\\left(\\frac{\\beta}{\\gamma}\\right)\\right)
$$

が得られる。

**(2)** <!--ref:explicit-formula#thm-27-1|定理 {n}.1-->[定理 27.1](#thm-27-1)<!--/ref--> (1)の対称和$\\sum_{\\lvert\\gamma\\rvert \\le T}\\frac{x^\\rho}{\\rho}$において$\\gamma > 0$と$\\gamma < 0$の項を共役対$\\{\\rho, \\overline{\\rho}\\}$ごとにまとめれば$-\\sum_{\\lvert\\gamma\\rvert \\le T}\\frac{x^\\rho}{\\rho} = \\sum_{0 < \\gamma \\le T} W_\\rho(x)$となるため、最初の表示が直ちに従う。対数座標$u = \\log x$（$x = e^u$）で両辺を$e^{u/2} = \\sqrt{x}$で割ると、定数項$-\\log(2\\pi)$および自明零点項$-\\frac{1}{2}\\log(1 - e^{-2u})$は$x \\ge 2$で有界ゆえ$O(e^{-u/2}) \\to 0$となる一方、各零点ペアの寄与は

$$
\\frac{W_\\rho(e^u)}{e^{u/2}}
= -\\frac{2 e^{(\\beta - 1/2)u}}{\\sqrt{\\beta^2 + \\gamma^2}} \\sin\\!\\left(\\gamma u + \\arctan\\!\\left(\\frac{\\beta}{\\gamma}\\right)\\right)
$$

となる。すべての零点で$\\beta = \\frac{1}{2}$なら各単一波の振幅は定数$\\frac{2}{\\lvert\\rho\\rvert}$に保たれ、逆に$\\beta > \\frac{1}{2}$の零点があればその単一波の包絡線は$e^{(\\beta - 1/2)u}$と指数的に増大する。もっとも、実際の誤差$\\psi_0(x) - x$は無数の波の無限和であり、他の波との打ち消し合いを排除して単一波の増大から誤差全体の大きさを直ちに断定することはできない（特殊な仮定のもとで例外4つ組1組の寄与が他の零点和を上回る機構は<!--ex:explicit-formula#exr-27-4|問題 {n}.4-->[問題 27.4](../exercises/ex27.md#exr-27-4)<!--/ex-->で、より一般的な零点配置と誤差評価の関係は<!--ch:zero-free-classical-wall-->[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->以降で扱う）。$\\blacksquare$

ここで不連続な階段関数$\\psi_0(x)$と直線$x$との差である誤差$\\psi_0(x) - x$を「波の重ね合わせ」として眺めてみよう。各$u = \\log x > 0$（$x = e^u > 1$）において$e^{u/2}$で割って正規化した誤差$\\frac{\\psi_0(e^u) - e^u}{e^{u/2}}$は、まず高さについて対称な極限$\\lim_{T \\to \\infty}\\sum_{0 < \\gamma \\le T}\\frac{W_\\rho(e^u)}{e^{u/2}}$をとった非自明零点の項と、定数項および自明零点項$-\\bigl(\\log(2\\pi) + \\frac{1}{2}\\log(1 - e^{-2u})\\bigr)e^{-u/2}$とに分かれる。そのうえで$x \\ge 2$（$u \\ge \\log 2$）の範囲で$u \\to \\infty$と大きくすると、定数項と自明零点項の寄与は$O(e^{-u/2})$で減衰する一方、非自明零点の対称極限は実部$\\beta$で増減が決まる正規化包絡線$\\frac{2 e^{(\\beta - 1/2)u}}{\\sqrt{\\beta^2 + \\gamma^2}}$を持ち、虚部$\\gamma > 0$（[\`[LMFDB]\`](../references/bibliography.md#bib-lmfdb-zeta)の数値では$\\gamma_1 \\approx 14.1347,\\ \\gamma_2 \\approx 21.0220,\\ \\gamma_3 \\approx 25.0109, \\dots$）を角周波数とする振動波の重ね合わせとなる<!--mn:mn-27-3-->。たとえば<!--ref:zeros#sec-17-4|第{n}章 §{n}.4-->[第17章 §17.4](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#sec-17-4)<!--/ref-->で同じ高さ$\\gamma > 0$に置いた仮想の鏡映対$\\beta + i\\gamma,\\ 1 - \\beta + i\\gamma$（$\\frac{1}{2} < \\beta < 1$）を振り返ると、各々と複素共役の対が生む$2$つの波は同じ正の角周波数$\\gamma$を持つため周波数だけでは区別できないが、正規化後の包絡線に現れる指数は$+\\bigl(\\beta - \\frac{1}{2}\\bigr)u$と$-\\bigl(\\beta - \\frac{1}{2}\\bigr)u$のように反対の符号となって増大と減衰に分かれる。虚部$\\gamma$と実部$\\beta$がこの$2$つの役割を分担する構造こそが、素数分布の揺らぎとゼータ零点の配置を結びつけるスペクトル的な見取り図である。

::: margin mn-27-3 | 素数の音楽と零点スペクトル | 角周波数とする振動波の重ね合わせ
素数分布の誤差を零点由来の振動波の和として捉える視点は、しばしば「素数の音楽（Music of the Primes）」と呼ばれます。実際に有限区間の素数データに滑らかな窓関数を掛けてフーリエ解析を行うと、<!--ch:weil-explicit-formula-->[第25章](./ch25-weil-smoothed-explicit-formula.md)<!--/ch-->のヴェイユ型明示公式の双対構造を反映して、低位の零点高さ$\\gamma_k$の付近にスペクトルの山が現れる様子を数値実験で観察できます（ただし山の鋭さや分解能はデータの範囲と窓関数の選び方に依存します）。
:::

ただし図を動かす前に、$1$点だけ重要な注意を置いておきたい。単一の共役零点対を動かして包絡線$\\pm\\frac{2 x^{\\beta_*}}{\\lvert\\rho_*\\rvert}$が大きく見えたとしても、実際の明示公式では無限個の零点波のあいだの相殺がまだ評価されていないため、視覚的な波形観察だけでリーマン予想の真偽や誤差の上下界を判定することはできない。既存の部分和に仮想零点対を$1$対だけ足す下の図解による直観的観察と、例外的な$4$つ組$1$組を仮定して孤立周波数を抜き出す<!--ex:explicit-formula#exr-27-4|問題 {n}.4-->[問題 27.4](../exercises/ex27.md#exr-27-4)<!--/ex-->（発展演習であり本論の進級条件ではない）、および任意の零点配置に対して無零点半平面とべき乗誤差の厳密な同値性を証明する<!--ch:zero-free-classical-wall-->[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->は、それぞれ役割が異なる。

直後の<!--ref:explicit-formula#fig-27-01|対話型図解 {n}.1-->[対話型図解 27.1](#fig-27-01)<!--/ref-->では、[\`[LMFDB]\`](../references/bibliography.md#bib-lmfdb-zeta)のリーマンゼータ零点表から虚部正の小さい順に最初の$K$対の非自明零点$\\rho_k = \\frac{1}{2} + i\\gamma_k,\\ \\overline{\\rho_k} = \\frac{1}{2} - i\\gamma_k$（$0 \\le K \\le 50$）のデータを用いて有限和$S_K(x)$を描いている。スライダー$K$を$0$から$50$へ増やしながら、$x = 2, 3, 4, 5, 7, 8, 9$などの素数冪——とりわけ$x = 8$の跳びの中点付近——で急峻な段差が立ち上がる一方、$x = 6, 10, 12$など素数冪でない合成数の周りでは波が打ち消し合って平坦に近づく様子を試してみよう。また仮想零点対$\\beta_* \\pm i\\gamma_*$のトグルを入れて$\\beta_*$や$\\gamma_*$を動かせば、実部$\\beta_*$が包絡線の増大率を、虚部$\\gamma_*$が対数軸上の角周波数を決める働きを直接見比べられる。

<a id="fig-27-01"></a>
::: figure fig-27-01 対話型図解 27.1：非自明零点の波形重ね合わせと$(\\beta, \\gamma)$のスペクトル解剖
1. 上半平面で虚部の小さい順に最初の$K$個の非自明零点$\\rho_k = \\frac{1}{2} + i\\gamma_k$と各々の共役$\\overline{\\rho_k}$からなる$K$対（$0 \\le K \\le 50$）を重ね合わせ、有限近似$S_K(x) = x - \\log(2\\pi) - \\frac{1}{2}\\log(1 - x^{-2}) + \\sum_{k=1}^K W_{\\rho_k}(x)$（$K = 0$でも主項・定数項・自明零点項を含む$S_0(x) = x - \\log(2\\pi) - \\frac{1}{2}\\log(1 - x^{-2})$）を、短区間$x \\in [2, 35]$（線形軸）および長区間$x \\in [2, 1000]$（対数軸）で真のチェビシェフ階段$\\psi_0(x)$と比較しよう（正規化時は$(S_K(x) - x)/\\sqrt{x}$と$(\\psi_0(x) - x)/\\sqrt{x}$を比較する）。$K$を増やすにつれて素数冪の位置に急峻な立ち上がりと段差の輪郭が浮かび上がる様子、および対数等間隔標本（1001点／1801点）上の離散RMS・最大誤差の推移を観察できる（ただし有限個の連続波の和は常に連続関数であり、正確な中点値や垂直の跳びを再現するわけではない）。
2. さらに仮想零点対$\\rho_* = \\beta_* + i\\gamma_*,\\ \\overline{\\rho_*}$を1対だけ追加するトグルとスライダー（$\\beta_* \\in [0.50, 0.90],\\ \\gamma_* \\in [5, 50]$）を操作し、$\\beta_* > \\frac{1}{2}$の単一波形$W_{\\rho_*}(x)$が生む包絡線$\\pm\\frac{2 x^{\\beta_*}}{\\lvert\\rho_*\\rvert}$（正規化時は$\\pm\\frac{2 x^{\\beta_* - 1/2}}{\\lvert\\rho_*\\rvert}$）の増大と、$\\gamma_*$による角周波数の変化を観察しよう（既存の$K$対に単一対を追加する教育用の簡易模型であり、実際の$\\zeta(s)$の臨界線外零点が従う4つ組対称性$\\{\\rho_*, 1 - \\rho_*, \\overline{\\rho_*}, 1 - \\overline{\\rho_*}\\}$とは異なる点、また数値実験は厳密な証明に代わらない点に注意）。
:::

こうして$\\psi_0(x)$に関する明示公式と零点スペクトルの構造が揃った。しかしここから本来の素数計数関数$\\pi_0(x)$へ戻るには、まず素数冪$n = p^k$での跳びの重み$\\log p$を$\\log n = k\\log p$で割って重み$\\frac{1}{k}$の素数冪計数関数$\\Pi_0(x)$（1859年の原論文でリーマン自身が主役に据えた関数）を取り出し、さらに$k \\ge 2$の高い素数冪の寄与を取り除く翻訳が必要になる。次章<!--ch:riemann-1859-->[第28章](./ch28-reading-riemann-1859.md)<!--/ch-->からその翻訳と原論文の読解へ進もう。

---

<a id="sec-27-4"></a>
## §27.4 演習問題

---

<a id="col-27-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――ハンス・フォン・マンゴルトの1895年の突破口
#### 1. リーマンの1859年論文から36年後の証明

1859年のリーマンの原論文（[\`[Rie1859]\`](../references/bibliography.md#bib-rie1859)）には、素数冪$p^k$に重み$\\frac{1}{k}$を付けた計数関数$\\Pi_0(x) = \\sum'_{p^k \\le x}\\frac{1}{k}$を非自明零点に由来する項で表す明示公式が提示されていた。この原論文の通読は<!--ch:riemann-1859..riemann-prime-formula-->[第28章](./ch28-reading-riemann-1859.md)〜[第29章](./ch29-riemann-explicit-formula-and-gram-series.md)<!--/ch-->で行い、とくに素数冪計数関数の明示公式そのものは<!--ref:riemann-prime-formula#sec-29-2|第{n}章 §{n}.2-->[第29章 §29.2](./ch29-riemann-explicit-formula-and-gram-series.md#sec-29-2)<!--/ref-->で現代的な手順により厳密に証明する。しかし原論文の記述はきわめて簡潔であり、$\\xi(s)$の無限積表示や零点にわたる無限和の収束、対数積分項の扱いなど、完全な正当化は後の世代の課題として残された（[\`[Edw74]\`](../references/bibliography.md#bib-edw74)）。

このうち明示公式の厳密化に決定的な突破口を開き、1895年に$\\psi$の明示公式を証明したのが、ドイツの数学者ハンス・フォン・マンゴルトの論文 *Zu Riemanns Abhandlung "Ueber die Anzahl der Primzahlen unter einer gegebenen Grösse"*（*Journal für die reine und angewandte Mathematik* 第114巻、[\`[Man1895]\`](../references/bibliography.md#bib-man1895)；解説は[\`[Edw74]\`](../references/bibliography.md#bib-edw74)参照）である。

#### 2. 主役を$\\Pi_0(x)$から$\\psi_0(x)$へ移した着眼

フォン・マンゴルトの重要な転回は、素数冪$p^k$に重み$\\frac{1}{k}$を付けた$\\Pi_0(x)$と多価になり得る$\\log\\zeta(s)$を直接扱う代わりに、チェビシェフの階段関数$\\psi_0(x)$と対数微分$-\\frac{\\zeta'(s)}{\\zeta(s)}$を**主役**に据えたことにあった。対数$\\log\\zeta(s)$が零点で分岐点を持つのに対し、対数微分$-\\frac{\\zeta'(s)}{\\zeta(s)}$は$\\mathbb{C}$上の一価有理型関数であり、$\\zeta(s)$の重複度$m$の零点はすべて1位の極（留数$-m$）として現れる。

1893年に**ジャック・アダマール**（Jacques Hadamard）が整関数の因数分解理論を確立した（[\`[Had1893]\`](../references/bibliography.md#bib-had1893)、<!--ch:hadamard-product-->[第16章](./ch16-borel-caratheodory-and-hadamard-product.md)<!--/ch-->）ことを受け、フォン・マンゴルトは1895年論文（[\`[Man1895]\`](../references/bibliography.md#bib-man1895)）で$-\\frac{\\zeta'(s)}{\\zeta(s)}$の部分分数展開を用いて$\\psi_0(x)$の明示公式を証明し、そこからリーマンの$\\Pi_0(x)$に対する公式へも厳密な基礎を与えた（[\`[Edw74]\`](../references/bibliography.md#bib-edw74)）。なお、非自明零点の個数公式$N(T)$に対する誤差評価$O(\\log T)$の厳密証明は、その10年後の1905年論文（[\`[Man1905]\`](../references/bibliography.md#bib-man1905)）で与えられている。また1896年には、アダマール（[\`[Had1896]\`](../references/bibliography.md#bib-had1896)）とド・ラ・ヴァレ・プーサン（[\`[dlVP1896]\`](../references/bibliography.md#bib-dlvp1896)）がそれぞれ独立に直線$\\operatorname{Re}(s) = 1$上の無零点性を示して素数定理を証明した。
:::
`,de=`# 第<!--chnum:explicit-formula-->27<!--/chnum-->章 演習問題

<a id="exr-27-1"></a>
### 問題 27.1（計算・証明｜★★☆）
<!--ref:explicit-formula#thm-27-1|第{n}章 定理 {n}.1-->[第27章 定理 27.1](../chapters/ch27-explicit-formula-and-spectrum.md#thm-27-1)<!--/ref-->は$x > 1$を仮定していた。まず$x > 1$の側から境界$x \\to 1+$へ近づくときの特異性の相殺を確かめ、続いて発展として定義域外$0 < x \\le 1$では何が起こるのかを調べよう。小問1が<!--ref:explicit-formula#sec-27-1|第{n}章 §{n}.1-->[第27章 §27.1](../chapters/ch27-explicit-formula-and-spectrum.md#sec-27-1)<!--/ref-->に対応する基礎検算であり、ここで区切って先へ進んでよい。定義域外$0 < x \\le 1$を扱う小問2・3は後続章の進級条件ではない発展演習であり、小問3も（a）と（b）の間で中断・再開できる。以下、$T \\ge 2$に対して

$$
\\begin{aligned}
S_T(x) &:= \\sum_{\\lvert\\gamma\\rvert \\le T} \\frac{x^\\rho}{\\rho}, \\\\
I_{-1/2}(T) &:= \\frac{1}{2\\pi i}\\int_{-1/2 - iT}^{-1/2 + iT} \\left(-\\frac{\\zeta'(s)}{\\zeta(s)}\\right)\\frac{x^s}{s}\\,ds
\\end{aligned}
$$

とおく。

1. $x \\to 1+$のとき、明示公式（<!--ref:explicit-formula#thm-27-1|第{n}章 定理 {n}.1-->[第27章 定理 27.1](../chapters/ch27-explicit-formula-and-spectrum.md#thm-27-1)<!--/ref-->）の左辺は$\\psi_0(x) = 0$（$1 < x < 2$）と有界である一方、右辺の$-\\frac{1}{2}\\log(1 - x^{-2})$は$+\\infty$へ発散する。この発散を打ち消しているのは右辺のどの項か、また任意の$\\delta > 0$に対して区間$(1, 1 + \\delta)$上で$S_T(x)$が一様収束しないことを証明せよ。
2. （以降の小問2・3は発展・進級非必須）任意の$x \\in (0, 1]$に対して、打ち切りペロン積分（$c = 2$）の極限

   $$
   \\lim_{T \\to \\infty} \\frac{1}{2\\pi i}\\int_{2 - iT}^{2 + iT} \\left(-\\frac{\\zeta'(s)}{\\zeta(s)}\\right)\\frac{x^s}{s}\\,ds = 0
   $$

   が成り立つことを、<!--ref:perron-distributions#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](../chapters/ch26-perron-formula-and-horizontal-contours.md#thm-26-1)<!--/ref--> (1)を用いて厳密に証明せよ。
3. 任意の$x \\in (0, 1]$に対して次を示せ：
   - （a）$0 < x < 1$のとき$y := 1/x > 1$とおくと、対称性$\\rho \\mapsto 1 - \\rho$（<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (3)）から任意の$T \\ge 2$で

     $$
     S_T(x)
     = x\\left(\\sum_{\\lvert\\gamma\\rvert \\le T} \\frac{y^\\rho}{\\rho(1 - \\rho)} - S_T(y)\\right)
     $$

     が厳密に成り立つことを示し、右辺第1項の絶対収束（<!--ref:zeros#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref--> (1)）と第2項の収束（<!--ref:explicit-formula#thm-27-1|第{n}章 定理 {n}.1-->[第27章 定理 27.1](../chapters/ch27-explicit-formula-and-spectrum.md#thm-27-1)<!--/ref--> (1)）から極限$\\lim_{T \\to \\infty} S_T(x)$が存在することを証明せよ。また$x = 1$では共役ペアにまとめた和$S_T(1) = \\sum_{0 < \\gamma \\le T}\\frac{2\\beta}{\\beta^2 + \\gamma^2}$が絶対収束することから$\\lim_{T \\to \\infty} S_T(1)$の存在を別途示せ。
   - （b）$0 < x \\le 1$では自明零点の留数和$\\sum_{k=1}^\\infty \\frac{x^{-2k}}{2k}$が発散するため、積分路を$\\operatorname{Re}(s) = -(2K + 1) \\to -\\infty$へ押し切って自明零点級数展開を得ることはできない。その代わりに有限長方形$[-\\frac{1}{2}, 2] \\times [-T_*, T_*]$（$T_* \\in (T, T + 1)$は<!--ref:perron-distributions#thm-26-2|第{n}章 定理 {n}.2-->[第26章 定理 26.2](../chapters/ch26-perron-formula-and-horizontal-contours.md#thm-26-2)<!--/ref--> (2)の良い高さ）に留数定理を適用して、すべての$T \\ge 2$に対し

     $$
     S_T(x)
     = x - \\log(2\\pi) + I_{-1/2}(T) + O_x\\!\\left(\\frac{(\\log T)^2}{T}\\right)
     $$

     が成り立つことを導き、（a）と合わせて対称極限$\\lim_{T \\to \\infty} I_{-1/2}(T)$の存在および等式

     $$
     \\lim_{T \\to \\infty} S_T(x)
     = x - \\log(2\\pi) + \\lim_{T \\to \\infty} I_{-1/2}(T)
     $$

     を証明せよ。

::: details ヒント
1. $S(x) := \\lim_{T \\to \\infty} S_T(x)$は$x \\to 1+$で$+\\infty$へ発散する。もしある$\\delta > 0$に対し$(1, 1 + \\delta)$上で$S_T \\to S$が一様収束すれば、ある固定$T_0$で$\\sup_{x \\in (1, 1 + \\delta)}\\lvert S(x) - S_{T_0}(x)\\rvert \\le 1$となり、$(1, 1 + \\delta)$上で有界な有限和$S_{T_0}$と合わせて$S$も有界になって矛盾する。
2. $0 < x \\le 1$かつ$n \\ge 2$のとき$x/n \\le 1/2 < 1$ゆえ$\\lvert\\log(x/n)\\rvert \\ge \\log 2$がすべての$n \\ge 2$で同時に成り立つ（また$x = 1$でも$\\Lambda(1) = 0$）。したがって<!--ref:perron-distributions#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](../chapters/ch26-perron-formula-and-horizontal-contours.md#thm-26-1)<!--/ref--> (1)より積分は$\\le \\frac{x^2}{\\pi T\\log 2}\\sum_{n=2}^\\infty \\frac{\\Lambda(n)}{n^2} \\to 0$。
3. （a）$\\rho \\mapsto 1 - \\rho$は$\\lvert\\gamma\\rvert \\le T$を保ち、$\\frac{x^{1 - \\rho}}{1 - \\rho} = x\\frac{y^\\rho}{1 - \\rho}$と恒等式$\\frac{1}{1 - \\rho} = \\frac{1}{\\rho(1 - \\rho)} - \\frac{1}{\\rho}$を使う。$x = 1$は元の級数$\\sum_\\rho \\frac{1}{\\rho}$が絶対収束するのではなく、共役対$\\frac{1}{\\rho} + \\frac{1}{\\overline{\\rho}} = \\frac{2\\beta}{\\beta^2 + \\gamma^2}$にまとめた後に$0 \\le \\frac{2\\beta}{\\beta^2 + \\gamma^2} \\le \\frac{2}{\\lvert\\rho\\rvert^2}$で絶対収束する。
   （b）長方形$[-\\frac{1}{2}, 2] \\times [-T_*, T_*]$内部の極は$s = 1$（留数$x$）、$s = 0$（留数$-\\log(2\\pi)$）、非自明零点$\\rho$（重複度$m_\\rho$の零点での留数は$-m_\\rho x^\\rho/\\rho$、和では重複度込みで$-x^\\rho/\\rho$ずつ寄与する）。水平辺上は$x^\\sigma$が有界（$x^\\sigma \\le x^{-1/2}$）ゆえ$O_x((\\log T)^2/T)$、左垂直辺の$T_*$と$T$の差は<!--ref:weil-explicit-formula#thm-25-1|第{n}章 定理 {n}.1-->[第25章 定理 25.1](../chapters/ch25-weil-smoothed-explicit-formula.md#thm-25-1)<!--/ref-->の証明で示した直線$\\operatorname{Re}(s) = -\\frac{1}{2}$上の評価$\\lvert\\zeta'(-\\frac{1}{2} + it)/\\zeta(-\\frac{1}{2} + it)\\rvert \\ll \\log(\\lvert t\\rvert + 2)$から$O_x(\\log T / T)$と抑えられる。
:::

::: details 解答
1. 任意の$\\delta > 0$を固定し、$\\delta' := \\min(\\delta, 1)$とおく。$x \\in (1, 1 + \\delta') \\subset (1, 2)$では$\\psi_0(x) = 0$であるから、<!--ref:explicit-formula#thm-27-1|第{n}章 定理 {n}.1-->[第27章 定理 27.1](../chapters/ch27-explicit-formula-and-spectrum.md#thm-27-1)<!--/ref--> (1)より

   $$
   \\begin{aligned}
   S(x)
   &:= \\lim_{T \\to \\infty} S_T(x) \\\\
   &= x - \\log(2\\pi) - \\frac{1}{2}\\log(1 - x^{-2})
   \\end{aligned}
   $$

   が成り立つ。$x \\to 1+$のとき$x - \\log(2\\pi) \\to 1 - \\log(2\\pi)$は有限値に留まる一方、自明零点項$-\\frac{1}{2}\\log(1 - x^{-2})$は$+\\infty$へ発散する。したがって等式を保つために、零点級数項$-S(x)$が$-\\infty$へ発散して（すなわち$S(x) \\to +\\infty$となって）自明零点項の発散をちょうど打ち消している。

   もし区間$(1, 1 + \\delta)$上で$S_T(x)$が$S(x)$に一様収束すると仮定すると、ある$T_0 \\ge 2$が存在して、すべての$x \\in (1, 1 + \\delta)$で$\\lvert S(x) - S_{T_0}(x)\\rvert \\le 1$が成り立つ。ところが$S_{T_0}(x) = \\sum_{\\lvert\\gamma\\rvert \\le T_0}\\frac{x^\\rho}{\\rho}$は有限和ゆえ閉区間$[1, 1 + \\delta]$上で連続、したがって$(1, 1 + \\delta)$上で有界である（ある$M > 0$で$\\lvert S_{T_0}(x)\\rvert \\le M$）。するとすべての$x \\in (1, 1 + \\delta)$で$\\lvert S(x)\\rvert \\le M + 1$となり、$x \\to 1+$で$S(x) \\to +\\infty$であることに矛盾する。よって任意の$\\delta > 0$に対し、$(1, 1 + \\delta)$上で$S_T(x)$は一様収束しない。

2. $0 < x \\le 1$のとき、$\\Lambda(1) = 0$であり$n \\ge 2$は$n > x$を満たすため、$\\sum'_{n \\le x}\\Lambda(n) = 0$（また$x = 1$でも$a_x = \\Lambda(1) = 0$）である。さらにすべての$n \\ge 2$に対して$\\frac{x}{n} \\le \\frac{1}{2} < 1$ゆえ$\\lvert\\log(x/n)\\rvert = \\log(n/x) \\ge \\log 2$が成り立つ。よって<!--ref:perron-distributions#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](../chapters/ch26-perron-formula-and-horizontal-contours.md#thm-26-1)<!--/ref--> (1)（$c = 2,\\ a_n = \\Lambda(n)$）より、

   $$
   \\begin{aligned}
   &\\left\\lvert \\frac{1}{2\\pi i}\\int_{2 - iT}^{2 + iT} \\left(-\\frac{\\zeta'(s)}{\\zeta(s)}\\right)\\frac{x^s}{s}\\,ds \\right\\rvert \\\\
   &\\quad \\le \\sum_{n = 2}^{\\infty} \\Lambda(n)\\left(\\frac{x}{n}\\right)^2 \\frac{1}{\\pi T\\log 2} \\\\
   &\\quad = \\frac{x^2}{\\pi T\\log 2}\\left(-\\frac{\\zeta'(2)}{\\zeta(2)}\\right)
   \\xrightarrow{T \\to \\infty} 0
   \\end{aligned}
   $$

   を得る。

3. **（a）対称和$S_T(x)$の極限の存在.**
   まず$0 < x < 1$とし、$y := 1/x > 1$とおく。<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (3)より、非自明零点の集合（重複度込み）は写像$\\rho \\mapsto 1 - \\rho$によって不変であり、$\\operatorname{Im}(1 - \\rho) = -\\operatorname{Im}(\\rho)$ゆえ条件$\\lvert\\gamma\\rvert \\le T$も保存される。よって任意の$T \\ge 2$に対して置換$\\rho \\mapsto 1 - \\rho$と恒等式$\\frac{1}{1 - \\rho} = \\frac{1}{\\rho(1 - \\rho)} - \\frac{1}{\\rho}$を用いれば、

   $$
   \\begin{aligned}
   S_T(x)
   &= \\sum_{\\lvert\\gamma\\rvert \\le T} \\frac{x^{1 - \\rho}}{1 - \\rho} \\\\
   &= x\\sum_{\\lvert\\gamma\\rvert \\le T} \\frac{y^\\rho}{1 - \\rho} \\\\
   &= x\\left(\\sum_{\\lvert\\gamma\\rvert \\le T} \\frac{y^\\rho}{\\rho(1 - \\rho)} - S_T(y)\\right)
   \\end{aligned}
   $$

   が厳密に成り立つ。右辺第1項について、<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (2)よりすべての非自明零点は$0 \\le \\beta \\le 1,\\ \\gamma \\ne 0$を満たすから、$y > 1$に対し$\\lvert y^\\rho\\rvert = y^\\beta \\le y$である。また$\\lvert\\rho\\rvert \\ge 2$の零点では$\\lvert 1 - \\rho\\rvert \\ge \\lvert\\rho\\rvert - 1 \\ge \\frac{1}{2}\\lvert\\rho\\rvert$ゆえ$\\left\\lvert\\frac{y^\\rho}{\\rho(1 - \\rho)}\\right\\rvert \\le \\frac{2y}{\\lvert\\rho\\rvert^2}$であり、$\\lvert\\rho\\rvert < 2$の零点は有限個しかない。よって<!--ref:zeros#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref--> (1)（$\\tau = 2$での$\\sum_\\rho \\lvert\\rho\\rvert^{-2} < \\infty$）より、級数$\\sum_\\rho \\frac{y^\\rho}{\\rho(1 - \\rho)}$は絶対収束する。一方、右辺第2項は$y > 1$ゆえ<!--ref:explicit-formula#thm-27-1|第{n}章 定理 {n}.1-->[第27章 定理 27.1](../chapters/ch27-explicit-formula-and-spectrum.md#thm-27-1)<!--/ref--> (1)より$T \\to \\infty$で有限極限$\\lim_{T \\to \\infty} S_T(y)$を持つ。したがって$0 < x < 1$に対して$\\lim_{T \\to \\infty} S_T(x)$が存在する。

   次に$x = 1$の場合を別途示す。<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (2), (3)より$\\gamma \\ne 0$かつ$\\rho = \\beta + i\\gamma$（$\\gamma > 0$）と$\\overline{\\rho} = \\beta - i\\gamma$は同じ重複度で現れるから、共役ペアにまとめると

   $$
   \\begin{aligned}
   S_T(1)
   &= \\sum_{0 < \\gamma \\le T} \\left(\\frac{1}{\\rho} + \\frac{1}{\\overline{\\rho}}\\right) \\\\
   &= \\sum_{0 < \\gamma \\le T} \\frac{2\\beta}{\\beta^2 + \\gamma^2}
   \\end{aligned}
   $$

   となる。$0 \\le \\beta \\le 1$ゆえ$0 \\le \\frac{2\\beta}{\\beta^2 + \\gamma^2} \\le \\frac{2}{\\lvert\\rho\\rvert^2}$であり、<!--ref:zeros#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref--> (1)（$\\sum_\\rho \\lvert\\rho\\rvert^{-2} < \\infty$）より、ペアにまとめた後の級数$\\sum_{\\gamma > 0}\\frac{2\\beta}{\\beta^2 + \\gamma^2}$は絶対収束する（元の級数$\\sum_\\rho \\frac{1}{\\rho}$自体は$\\sum_\\rho \\lvert\\rho\\rvert^{-1} = +\\infty$のため絶対収束せず、共役ペアにまとめて初めて絶対収束することに注意）。よって$\\lim_{T \\to \\infty} S_T(1)$も有限値として存在する。

   **（b）有限長方形による線積分$I_{-1/2}(T)$との関係と対称極限の存在.**
   $0 < x \\le 1$に対しては、自明零点$s = -2k$（$k \\in \\mathbb{N}$）の留数和が$\\sum_{k = 1}^\\infty \\frac{x^{-2k}}{2k} \\ge \\sum_{k = 1}^\\infty \\frac{1}{2k} = +\\infty$と発散する（さらに$0 < x < 1$では$\\sigma = -(2K + 1)$上で$\\lvert x^s\\rvert = x^{-(2K + 1)} \\to +\\infty$ともなる）ため、$K \\to \\infty$で自明零点級数展開を得ることはできない。

   そこで$x \\in (0, 1]$と$T \\ge 2$を固定し、<!--ref:perron-distributions#thm-26-2|第{n}章 定理 {n}.2-->[第26章 定理 26.2](../chapters/ch26-perron-formula-and-horizontal-contours.md#thm-26-2)<!--/ref--> (2)による良い高さ$T_* \\in (T, T + 1)$をとって、長方形$\\Gamma_{T_*} := [-\\frac{1}{2}, 2] \\times [-T_*, T_*]$の正の向き境界上で$F(s) := \\bigl(-\\frac{\\zeta'(s)}{\\zeta(s)}\\bigr)\\frac{x^s}{s}$に留数定理（<!--ref:residues#thm-9-3|第{n}章 定理 {n}.3-->[第9章 定理 9.3](../chapters/ch09-laurent-series-and-residues.md#thm-9-3)<!--/ref-->）を適用する。$\\Gamma_{T_*}$の境界上に極はなく、内部の1位の極は$s = 1$（留数$x$）、$s = 0$（留数$-\\frac{\\zeta'(0)}{\\zeta(0)} = -\\log(2\\pi)$、<!--ref:explicit-formula#lem-27-1|第{n}章 補題 {n}.1-->[第27章 補題 27.1](../chapters/ch27-explicit-formula-and-spectrum.md#lem-27-1)<!--/ref--> (1)）、および非自明零点$\\rho$（$\\lvert\\gamma\\rvert < T_*$；重複度$m_\\rho$の零点での留数は$-m_\\rho x^\\rho/\\rho$であり、和では重複度込みで$-x^\\rho/\\rho$ずつ寄与する）のみである。よって

   $$
   \\begin{aligned}
   \\sum_{\\lvert\\gamma\\rvert < T_*} \\frac{x^\\rho}{\\rho}
   &= x - \\log(2\\pi) + I_{-1/2}(T_*) \\\\
   &\\quad - \\frac{1}{2\\pi i}\\int_{2 - iT_*}^{2 + iT_*} F(s)\\,ds \\\\
   &\\quad - \\frac{1}{2\\pi i}\\left(\\int_{2 + iT_*}^{-1/2 + iT_*} + \\int_{-1/2 - iT_*}^{2 - iT_*}\\right) F(s)\\,ds
   \\end{aligned}
   $$

   が成り立つ。右辺の誤差項と$T_*$から$T$への置き換えを順に評価しよう：
   - **右垂直辺**
     (2)の不等式より$O_x(1/T_*) = O_x(1/T)$。
   - **上下水平辺**
     区間$\\sigma \\in [-\\frac{1}{2}, 2]$上で$0 < x \\le 1$ゆえ$x^\\sigma \\le x^{-1/2}$（有界）であり、<!--ref:perron-distributions#thm-26-2|第{n}章 定理 {n}.2-->[第26章 定理 26.2](../chapters/ch26-perron-formula-and-horizontal-contours.md#thm-26-2)<!--/ref--> (2)より$\\lvert\\zeta'(\\sigma \\pm iT_*)/\\zeta(\\sigma \\pm iT_*)\\rvert \\le C_1(\\log T)^2$、さらに$\\lvert s\\rvert \\ge T_* > T$ゆえ、上下水平辺積分の絶対値は$O_x\\!\\left(\\frac{(\\log T)^2}{T}\\right)$で抑えられる。
   - **零点和の差**
     $T < \\lvert\\gamma\\rvert < T_* < T + 1$の非自明零点個数は<!--ref:zeros#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref--> (3)より$O(\\log T)$個であり、各零点で$0 \\le \\beta \\le 1$ゆえ$\\lvert x^\\rho\\rvert = x^\\beta \\le 1$、かつ$\\lvert\\rho\\rvert > T$ゆえ$\\left\\lvert\\sum_{T < \\lvert\\gamma\\rvert < T_*} \\frac{x^\\rho}{\\rho}\\right\\rvert = O\\!\\left(\\frac{\\log T}{T}\\right)$。
   - **左垂直辺の$T_*$と$T$の差**
     <!--ref:weil-explicit-formula#thm-25-1|第{n}章 定理 {n}.1-->[第25章 定理 25.1](../chapters/ch25-weil-smoothed-explicit-formula.md#thm-25-1)<!--/ref-->の証明で関数等式の対数微分とスターリング評価から示した通り、直線$s = -\\frac{1}{2} + it$（$t \\in \\mathbb{R}$）上では一様に$\\bigl\\lvert\\zeta'(-\\frac{1}{2} + it)/\\zeta(-\\frac{1}{2} + it)\\bigr\\rvert \\ll \\log(\\lvert t\\rvert + 2)$（とくに$\\lvert t\\rvert \\ge 2$で$\\ll \\log\\lvert t\\rvert$）が成り立つ。したがって$T \\le \\lvert t\\rvert \\le T_* < T + 1$の2区間（各長さ$< 1$）では$\\lvert x^{-1/2 + it}\\rvert = x^{-1/2}$および$\\lvert s\\rvert \\ge T \\ge 2$より$\\bigl\\lvert I_{-1/2}(T_*) - I_{-1/2}(T)\\bigr\\rvert = O_x\\!\\left(\\frac{\\log T}{T}\\right)$となる。

   以上をすべて合算すれば、すべての$x \\in (0, 1]$と$T \\ge 2$に対して

   $$
   S_T(x)
   = x - \\log(2\\pi) + I_{-1/2}(T) + O_x\\!\\left(\\frac{(\\log T)^2}{T}\\right)
   $$

   が成り立つ。移項して$I_{-1/2}(T) = S_T(x) - x + \\log(2\\pi) + O_x\\!\\left(\\frac{(\\log T)^2}{T}\\right)$と書き、すでに（a）で示した$\\lim_{T \\to \\infty} S_T(x)$の存在を用いれば、対称極限$\\lim_{T \\to \\infty} I_{-1/2}(T)$も存在し、

   $$
   \\lim_{T \\to \\infty} S_T(x)
   = x - \\log(2\\pi) + \\lim_{T \\to \\infty} I_{-1/2}(T)
   $$

   が成立する。$\\blacksquare$
:::

---

<a id="exr-27-2"></a>
### 問題 27.2（証明｜★★☆）
チェビシェフ関数の1回積分（チェザロ平滑化関数）を$\\psi_1(x) := \\int_0^x \\psi(t)\\,dt$（$x > 1$）とおく。<!--ex:perron-distributions#exr-26-1|第{n}章 問題 {n}.1-->[第26章 問題 26.1](./ex26.md#exr-26-1)<!--/ex--> (3)で得た絶対収束積分表示

$$
\\psi_1(x)
= \\frac{1}{2\\pi i}\\int_{(2)} \\left(-\\frac{\\zeta'(s)}{\\zeta(s)}\\right)\\frac{x^{s + 1}}{s(s + 1)}\\,ds
$$

を出発点として、次を証明せよ：

1. <!--ref:perron-distributions#thm-26-2|第{n}章 定理 {n}.2-->[第26章 定理 26.2](../chapters/ch26-perron-formula-and-horizontal-contours.md#thm-26-2)<!--/ref--> (2)の良い高さ$T_* \\in (T, T + 1)$と<!--ref:perron-distributions#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](../chapters/ch26-perron-formula-and-horizontal-contours.md#lem-26-2)<!--/ref-->（および<!--ref:weil-explicit-formula#lem-25-1|第{n}章 補題 {n}.1-->[第25章 補題 25.1](../chapters/ch25-weil-smoothed-explicit-formula.md#lem-25-1)<!--/ref--> (2)）の奇負整数ライン$\\sigma = -(2K + 1)$・左水平線の評価を用いて、長方形$[-(2K + 1), 2] \\times [-T_*, T_*]$へ留数定理を適用し、$T \\to \\infty,\\ K \\to \\infty$で水平辺・左垂直辺がすべて$0$に消えることを示せ（注意：分母に$s(s + 1)$があるため、$s = -1$の1位の極から$+\\frac{\\zeta'(-1)}{\\zeta(-1)}$が新たに現れる）。
2. すべての$x > 1$に対して、絶対収束する零点展開公式

   $$
   \\begin{aligned}
   \\psi_1(x)
   &= \\frac{x^2}{2} - \\sum_{\\rho} \\frac{x^{\\rho + 1}}{\\rho(\\rho + 1)} - x\\log(2\\pi) \\\\
   &\\quad + \\frac{\\zeta'(-1)}{\\zeta(-1)} - \\sum_{k = 1}^{\\infty} \\frac{x^{1 - 2k}}{2k(2k - 1)}
   \\end{aligned}
   $$

   が成り立つことを証明し、非自明零点の和$\\sum_\\rho \\left\\lvert\\frac{x^{\\rho + 1}}{\\rho(\\rho + 1)}\\right\\rvert < \\infty$が**絶対収束**することを確認せよ。

::: details ヒント
1. 水平辺$\\operatorname{Im}(s) = \\pm T_*$上では$\\lvert s(s + 1)\\rvert \\ge T_*^2 > T^2$ゆえ、$[-1, 2] \\pm iT_*$上は$O_x((\\log T)^2 / T^2) \\to 0$、$[-(2K + 1), -1] \\pm iT_*$上は$K$に依らず$O_x(\\log T / T^2) \\to 0$となる。左垂直辺$s = -(2K + 1) + it$（$K \\in \\mathbb{N}$）では$2K \\ge \\frac{2}{3}(2K + 1)$より$\\lvert s + 1\\rvert \\ge \\frac{2}{3}\\lvert s\\rvert$を用い、置換$t = (2K + 1)v$で積分を評価する。
2. 内部の極と留数は次の5種類である：
   - $s = 1$：$\\frac{x^2}{1 \\cdot 2} = \\frac{x^2}{2}$。
   - 非自明零点$s = \\rho$：$-\\frac{x^{\\rho + 1}}{\\rho(\\rho + 1)}$（重複度込み）。
   - $s = 0$：$\\bigl(-\\frac{\\zeta'(0)}{\\zeta(0)}\\bigr)\\frac{x^1}{1} = -x\\log(2\\pi)$。
   - $s = -1$：$\\zeta(-1) = -\\frac{1}{12} \\ne 0$ゆえ$\\bigl(-\\frac{\\zeta'(-1)}{\\zeta(-1)}\\bigr)\\frac{x^0}{-1} = +\\frac{\\zeta'(-1)}{\\zeta(-1)}$。
   - 自明零点$s = -2k$（$k \\ge 1$）：$-\\frac{\\zeta'}{\\zeta}$の留数が$-1$、分母が$(-2k)(-2k + 1) = +2k(2k - 1) > 0$ゆえ留数は$-\\frac{x^{1 - 2k}}{2k(2k - 1)}$。
   また$0 \\le \\beta \\le 1$より$\\lvert\\rho + 1\\rvert \\ge \\lvert\\rho\\rvert$ゆえ$\\left\\lvert\\frac{x^{\\rho + 1}}{\\rho(\\rho + 1)}\\right\\rvert \\le \\frac{x^2}{\\lvert\\rho\\rvert^2}$となる。
:::

::: details 解答
1. $x > 1$を固定し、<!--ref:perron-distributions#thm-26-2|第{n}章 定理 {n}.2-->[第26章 定理 26.2](../chapters/ch26-perron-formula-and-horizontal-contours.md#thm-26-2)<!--/ref--> (2)による良い高さ$T_* \\in (T, T + 1)$（$T \\ge 2$）と自然数$K \\in \\mathbb{N}$に対し、長方形$\\Gamma_{K, T_*} := [-(2K + 1), 2] \\times [-T_*, T_*]$の境界上で被積分関数$G(s) := \\bigl(-\\frac{\\zeta'(s)}{\\zeta(s)}\\bigr)\\frac{x^{s + 1}}{s(s + 1)}$を考える。水平辺$\\operatorname{Im}(s) = \\pm T_*$上では$\\lvert s\\rvert \\ge T_* > T$かつ$\\lvert s + 1\\rvert \\ge T_* > T$ゆえ$\\lvert s(s + 1)\\rvert > T^2$である。<!--ref:perron-distributions#thm-26-2|第{n}章 定理 {n}.2-->[第26章 定理 26.2](../chapters/ch26-perron-formula-and-horizontal-contours.md#thm-26-2)<!--/ref--> (2)および<!--ref:perron-distributions#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](../chapters/ch26-perron-formula-and-horizontal-contours.md#lem-26-2)<!--/ref-->の証明における$\\lvert\\zeta'(s)/\\zeta(s)\\rvert \\le C_2\\log(\\lvert s\\rvert + 2)$を適用すると：
   - **水平辺$[-1, 2] \\pm iT_*$上**

     $$
     \\begin{aligned}
     &\\left\\lvert\\frac{1}{2\\pi i}\\int_{-1 \\pm iT_*}^{2 \\pm iT_*} G(s)\\,ds\\right\\rvert \\\\
     &\\quad \\ll \\frac{(\\log T)^2}{T^2}\\int_{-1}^{2} x^{\\sigma + 1}\\,d\\sigma \\\\
     &\\quad \\ll_x \\frac{(\\log T)^2}{T^2}
     \\xrightarrow{T \\to \\infty} 0.
     \\end{aligned}
     $$

   - **左水平辺$[-(2K + 1), -1] \\pm iT_*$上**
     置換$u = -\\sigma \\ge 1$より、$K$に依らず一様に

     $$
     \\begin{aligned}
     &\\left\\lvert\\frac{1}{2\\pi i}\\int_{-(2K + 1) \\pm iT_*}^{-1 \\pm iT_*} G(s)\\,ds\\right\\rvert \\\\
     &\\quad \\ll \\frac{1}{T^2}\\int_{1}^{\\infty} \\log(T + 3 + u)\\,x^{1 - u}\\,du \\\\
     &\\quad \\ll_x \\frac{\\log T}{T^2}
     \\xrightarrow{T \\to \\infty} 0.
     \\end{aligned}
     $$

   - **左垂直辺$\\sigma = -(2K + 1)$上**
     $s = -(2K + 1) + it$（$K \\in \\mathbb{N}$）に対し$s + 1 = -2K + it$であり、$2K \\ge \\frac{2}{3}(2K + 1)$より

     $$
     \\begin{aligned}
     \\lvert s + 1\\rvert^2
     &= (2K)^2 + t^2 \\\\
     &\\ge \\frac{4}{9}\\bigl((2K + 1)^2 + t^2\\bigr) \\\\
     &= \\frac{4}{9}\\lvert s\\rvert^2,
     \\end{aligned}
     $$

     すなわち$\\lvert s + 1\\rvert \\ge \\frac{2}{3}\\lvert s\\rvert$が成り立つ。よって$\\lvert s(s + 1)\\rvert \\ge \\frac{2}{3}\\bigl((2K + 1)^2 + t^2\\bigr)$であり、$\\lvert\\zeta'(s)/\\zeta(s)\\rvert \\le C_2\\log(2K + 3 + \\lvert t\\rvert)$と$\\lvert x^{s + 1}\\rvert = x^{-2K}$を合わせて、置換$t = (2K + 1)v$（$2K + 3 + (2K + 1)v \\le (2K + 3)(1 + v)$）を行うと、$T_*$に依らず一様に

     $$
     \\begin{aligned}
     &\\left\\lvert\\frac{1}{2\\pi i}\\int_{-(2K + 1) - iT_*}^{-(2K + 1) + iT_*} G(s)\\,ds\\right\\rvert \\\\
     &\\quad \\le \\frac{3 C_2}{2\\pi} x^{-2K}\\int_{0}^{\\infty} \\frac{\\log(2K + 3 + t)}{(2K + 1)^2 + t^2}\\,dt \\\\
     &\\quad = \\frac{3 C_2}{2\\pi}\\frac{x^{-2K}}{2K + 1}\\int_{0}^{\\infty} \\frac{\\log\\bigl(2K + 3 + (2K + 1)v\\bigr)}{1 + v^2}\\,dv \\\\
     &\\quad \\le \\frac{3 C_2}{2\\pi}\\frac{x^{-2K}}{2K + 1}\\biggl(\\frac{\\pi}{2}\\log(2K + 3) \\\\
     &\\qquad\\qquad + \\int_{0}^{\\infty}\\frac{\\log(1 + v)}{1 + v^2}\\,dv\\biggr) \\\\
     &\\quad \\ll \\frac{\\log(2K + 3)}{2K + 1}\\,x^{-2K}
     \\xrightarrow{K \\to \\infty} 0
     \\end{aligned}
     $$

     となる（$v \\ge 1$で$\\log(1 + v) \\le 2\\sqrt{v}$ゆえ$\\int_0^\\infty \\frac{\\log(1 + v)}{1 + v^2}\\,dv < \\infty$）。

2. 長方形$\\Gamma_{K, T_*}$内の極がすべて1位の極であることを確かめておこう。$\\zeta(0) = -\\frac{1}{2} \\ne 0$であり、また<!--ref:continuation#thm-13-2|第{n}章 定理 {n}.2-->[第13章 定理 13.2](../chapters/ch13-hankel-continuation-and-trivial-zeros.md#thm-13-2)<!--/ref-->より$\\zeta(-1) = -\\frac{B_2}{2} = -\\frac{1}{12} \\ne 0$ゆえ$s = -1$でも$-\\frac{\\zeta'}{\\zeta}$は正則である。さらに<!--ref:functional-equation#thm-14-1|第{n}章 定理 {n}.1-->[第14章 定理 14.1](../chapters/ch14-functional-equation-and-xi.md#thm-14-1)<!--/ref--> (1)の関数等式の対数微分に$s = -1$を代入すると、$\\cot(-\\frac{\\pi}{2}) = 0$、$\\frac{\\Gamma'(2)}{\\Gamma(2)} = 1 + \\frac{\\Gamma'(1)}{\\Gamma(1)} = 1 - \\gamma_{\\mathrm{E}}$（<!--ref:gamma-function#thm-12-2|第{n}章 定理 {n}.2-->[第12章 定理 12.2](../chapters/ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref--> (3)）、および$-\\frac{\\zeta'(2)}{\\zeta(2)} = \\sum_{n = 2}^\\infty \\frac{\\Lambda(n)}{n^2} > 0$より$\\frac{\\zeta'(-1)}{\\zeta(-1)} = \\log(2\\pi) - 1 + \\gamma_{\\mathrm{E}} - \\frac{\\zeta'(2)}{\\zeta(2)} > 0$となるため、$s = -1$も除去可能特異点ではなく1位の極である。それぞれの留数は次の通りである：
   - $s = 1$：$\\frac{x^{1 + 1}}{1 \\cdot 2} = \\frac{x^2}{2}$。
   - 非自明零点$s = \\rho$（$\\lvert\\gamma\\rvert < T_*$）：$-\\frac{x^{\\rho + 1}}{\\rho(\\rho + 1)}$（重複度込み）。
   - $s = 0$：$\\bigl(-\\frac{\\zeta'(0)}{\\zeta(0)}\\bigr)\\frac{x^{0 + 1}}{0 + 1} = -x\\log(2\\pi)$（<!--ref:explicit-formula#lem-27-1|第{n}章 補題 {n}.1-->[第27章 補題 27.1](../chapters/ch27-explicit-formula-and-spectrum.md#lem-27-1)<!--/ref--> (1)）。
   - $s = -1$：$\\bigl(-\\frac{\\zeta'(-1)}{\\zeta(-1)}\\bigr)\\frac{x^0}{-1} = +\\frac{\\zeta'(-1)}{\\zeta(-1)}$。
   - 自明零点$s = -2k$（$1 \\le k \\le K$）：$-\\frac{\\zeta'(s)}{\\zeta(s)} = -\\frac{1}{s + 2k} + O(1)$と$(-2k)(-2k + 1) = 2k(2k - 1)$より、留数は$-\\frac{x^{1 - 2k}}{2k(2k - 1)}$。

   非自明零点$\\rho = \\beta + i\\gamma$は<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (2)より$0 \\le \\beta \\le 1$を満たすから、$\\lvert\\rho + 1\\rvert^2 = (\\beta + 1)^2 + \\gamma^2 \\ge \\beta^2 + \\gamma^2 = \\lvert\\rho\\rvert^2$すなわち$\\lvert\\rho + 1\\rvert \\ge \\lvert\\rho\\rvert$、かつ$x > 1$より$\\lvert x^{\\rho + 1}\\rvert = x^{\\beta + 1} \\le x^2$が成り立つ。したがって

   $$
   \\left\\lvert\\frac{x^{\\rho + 1}}{\\rho(\\rho + 1)}\\right\\rvert
   \\le \\frac{x^2}{\\lvert\\rho\\rvert^2}
   $$

   であり、<!--ref:zeros#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref--> (1)（$\\sum_\\rho \\lvert\\rho\\rvert^{-2} < \\infty$）から零点和$\\sum_\\rho \\frac{x^{\\rho + 1}}{\\rho(\\rho + 1)}$は直接に**絶対収束**する（また自明零点和$\\sum_{k=1}^\\infty \\frac{x^{1 - 2k}}{2k(2k - 1)}$も$x > 1$で絶対収束する）。留数定理の等式において、まず$T$を固定して$K \\to \\infty$、続けて$T \\to \\infty$をとれば（右垂直辺の$\\frac{1}{2\\pi i}\\int_{2 - iT_*}^{2 + iT_*} G(s)\\,ds$は絶対収束積分$\\psi_1(x)$へ収束するため）、求める絶対収束展開公式が完全に証明される。$\\blacksquare$
:::

---

<a id="exr-27-3"></a>
### 問題 27.3（計算｜★★☆）
<!--ref:zeros#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref--> (3)の部分分数展開を用いて、非自明零点にわたる有名な収束級数$\\sum_{\\rho} \\frac{1}{\\rho(1 - \\rho)}$の厳密値と$\\frac{\\xi'(1)}{\\xi(1)} = -B$を計算せよ。

1. <!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (2)と<!--ref:zeros#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref--> (1)（$\\sum_\\rho \\lvert\\rho\\rvert^{-2} < \\infty$）より、級数$\\sum_\\rho \\frac{1}{\\rho(1 - \\rho)}$が絶対収束することを確かめ、さらに$s = 1$を中心とする十分小さい閉円板上で零点級数

   $$
   \\sum_{\\rho} \\left(\\frac{1}{s - \\rho} + \\frac{1}{\\rho}\\right)
   $$

   が正規収束することを明示して、$s \\to 1$における極限が$\\sum_\\rho \\frac{1}{\\rho(1 - \\rho)}$に一致することを確認せよ。
2. <!--ref:explicit-formula#lem-27-1|第{n}章 補題 {n}.1-->[第27章 補題 27.1](../chapters/ch27-explicit-formula-and-spectrum.md#lem-27-1)<!--/ref--> (1)の証明2で示した$g(s) := (s - 1)\\zeta(s)$の$s = 1$での性質から$\\lim_{s \\to 1} \\bigl(\\frac{\\zeta'(s)}{\\zeta(s)} + \\frac{1}{s - 1}\\bigr) = \\gamma_{\\mathrm{E}}$を確認し、また<!--ref:gamma-function#thm-12-3|第{n}章 定理 {n}.3-->[第12章 定理 12.3](../chapters/ch12-gamma-function-and-reflection.md#thm-12-3)<!--/ref--> (3)（ルジャンドルの倍数公式）と<!--ref:gamma-function#thm-12-2|第{n}章 定理 {n}.2-->[第12章 定理 12.2](../chapters/ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref--> (3)（$\\Gamma'(1)/\\Gamma(1) = -\\gamma_{\\mathrm{E}}$）から$\\frac{\\Gamma'(3/2)}{\\Gamma(3/2)} = 2 - \\gamma_{\\mathrm{E}} - 2\\log 2$を導け。両者を<!--ref:zeros#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref--> (3)の$\\zeta'/\\zeta$第1式へ代入して

   $$
   \\sum_{\\rho} \\frac{1}{\\rho(1 - \\rho)}
   = 2 + \\gamma_{\\mathrm{E}} - \\log(4\\pi)
   $$

   を示し、さらに$\\xi(1 - s) = \\xi(s)$と$\\xi'/\\xi$の展開から

   $$
   \\begin{aligned}
   \\frac{\\xi'(1)}{\\xi(1)}
   &= -B \\\\
   &= \\frac{1}{2}\\sum_{\\rho} \\frac{1}{\\rho(1 - \\rho)} \\\\
   &= 1 + \\frac{\\gamma_{\\mathrm{E}}}{2} - \\frac{1}{2}\\log(4\\pi)
   \\end{aligned}
   $$

   となることも証明せよ。

::: details ヒント
1. $\\lvert\\rho\\rvert \\ge 2$で$\\lvert 1 - \\rho\\rvert \\ge \\frac{1}{2}\\lvert\\rho\\rvert$ゆえ$\\left\\lvert\\frac{1}{\\rho(1 - \\rho)}\\right\\rvert \\le \\frac{2}{\\lvert\\rho\\rvert^2}$。$s = 1$は$\\xi$の零点でないから閉円板$K = \\overline{D(1, r)}$（$0 < r \\le \\frac{1}{2}$）が零点を含まないようにとれ、$\\lvert\\rho\\rvert \\ge 4$で$\\sup_{s \\in K}\\left\\lvert\\frac{1}{s - \\rho} + \\frac{1}{\\rho}\\right\\rvert = \\sup_{s \\in K}\\frac{\\lvert s\\rvert}{\\lvert\\rho\\rvert\\,\\lvert s - \\rho\\rvert} \\le \\frac{4}{\\lvert\\rho\\rvert^2}$となる。
2. <!--ref:explicit-formula#lem-27-1|第{n}章 補題 {n}.1-->[第27章 補題 27.1](../chapters/ch27-explicit-formula-and-spectrum.md#lem-27-1)<!--/ref--> (1)の証明2より$g(s) := (s - 1)\\zeta(s)$は$\\operatorname{Re}(s) > 0$上正則で$g(1) = 1,\\ g'(1) = \\gamma_{\\mathrm{E}}$ゆえ、$s = 1$の穿孔近傍で$\\frac{\\zeta'(s)}{\\zeta(s)} + \\frac{1}{s - 1} = \\frac{g'(s)}{g(s)} \\to \\gamma_{\\mathrm{E}}$。また$B = -\\frac{\\gamma_{\\mathrm{E}}}{2} - 1 + \\frac{1}{2}\\log(4\\pi)$は<!--ref:zeros#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref--> (2)に与えられており、$\\xi(1 - s) = \\xi(s)$を$s = 0$で微分すれば$\\frac{\\xi'(1)}{\\xi(1)} = -\\frac{\\xi'(0)}{\\xi(0)} = -B$を得る。
:::

::: details 解答
1. <!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (2)より非自明零点はすべて$\\operatorname{Re}(\\rho) \\in [0, 1]$かつ$\\operatorname{Im}(\\rho) \\ne 0$（とくに$\\rho \\ne 0, 1$）を満たす。$\\lvert\\rho\\rvert \\ge 2$なる零点では$\\lvert 1 - \\rho\\rvert \\ge \\lvert\\rho\\rvert - 1 \\ge \\frac{1}{2}\\lvert\\rho\\rvert$ゆえ$\\left\\lvert\\frac{1}{\\rho(1 - \\rho)}\\right\\rvert \\le \\frac{2}{\\lvert\\rho\\rvert^2}$であり、$\\lvert\\rho\\rvert < 2$の零点は有限個であるから、<!--ref:zeros#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref--> (1)（$\\sum_\\rho \\lvert\\rho\\rvert^{-2} < \\infty$）より$\\sum_\\rho \\frac{1}{\\rho(1 - \\rho)}$は絶対収束する。

   次に$s = 1$近傍での正規収束を確かめる。$\\xi(1) = \\frac{1}{2} \\ne 0$と零点の孤立性より、ある$r \\in (0, \\frac{1}{2}]$が存在して閉円板$K := \\overline{D(1, r)}$は非自明零点を1つも含まない。$K$上の任意の点$s$で$\\lvert s\\rvert \\le 1 + r \\le 2$であるから、$\\lvert\\rho\\rvert \\ge 4$なるすべての零点に対して$\\lvert s - \\rho\\rvert \\ge \\lvert\\rho\\rvert - \\lvert s\\rvert \\ge \\frac{1}{2}\\lvert\\rho\\rvert$となり、

   $$
   \\begin{aligned}
   \\sup_{s \\in K}\\left\\lvert\\frac{1}{s - \\rho} + \\frac{1}{\\rho}\\right\\rvert
   &= \\sup_{s \\in K}\\frac{\\lvert s\\rvert}{\\lvert\\rho\\rvert\\,\\lvert s - \\rho\\rvert} \\\\
   &\\le \\frac{4}{\\lvert\\rho\\rvert^2}
   \\end{aligned}
   $$

   が成り立つ。$\\lvert\\rho\\rvert < 4$の零点は有限個かつ$K$外にあるため各項は$K$上で有界である。よって$\\sum_\\rho \\lvert\\rho\\rvert^{-2} < \\infty$より

   $$
   \\sum_{\\rho} \\sup_{s \\in K}\\left\\lvert\\frac{1}{s - \\rho} + \\frac{1}{\\rho}\\right\\rvert < \\infty
   $$

   （$K$上での**正規収束**）が従い、級数は$K$上で一様収束して連続関数を定める。したがって<!--ref:zeros#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref--> (3)の$\\zeta'/\\zeta$第1式を$K \\setminus \\{1\\}$上で移項した

   $$
   \\begin{aligned}
   \\frac{\\zeta'(s)}{\\zeta(s)} + \\frac{1}{s - 1}
   &= B + \\frac{1}{2}\\log\\pi - \\frac{1}{2}\\frac{\\Gamma'(\\frac{s}{2} + 1)}{\\Gamma(\\frac{s}{2} + 1)} \\\\
   &\\quad + \\sum_{\\rho} \\left(\\frac{1}{s - \\rho} + \\frac{1}{\\rho}\\right)
   \\end{aligned}
   $$

   において$s \\to 1$の極限と和を交換でき、零点項の極限は$\\sum_\\rho \\bigl(\\frac{1}{1 - \\rho} + \\frac{1}{\\rho}\\bigr) = \\sum_\\rho \\frac{1}{\\rho(1 - \\rho)}$に一致する。

2. <!--ref:explicit-formula#lem-27-1|第{n}章 補題 {n}.1-->[第27章 補題 27.1](../chapters/ch27-explicit-formula-and-spectrum.md#lem-27-1)<!--/ref--> (1)の証明2で示した通り、関数$g(s) := (s - 1)\\zeta(s)$は$\\operatorname{Re}(s) > 0$上で正則かつ$g(1) = 1,\\ g'(1) = \\gamma_{\\mathrm{E}}$を満たすから、$s = 1$の穿孔近傍での恒等式$\\frac{\\zeta'(s)}{\\zeta(s)} + \\frac{1}{s - 1} = \\frac{g'(s)}{g(s)}$より$\\lim_{s \\to 1} \\bigl(\\frac{\\zeta'(s)}{\\zeta(s)} + \\frac{1}{s - 1}\\bigr) = \\frac{g'(1)}{g(1)} = \\gamma_{\\mathrm{E}}$を得る。

   次に$\\frac{\\Gamma'(3/2)}{\\Gamma(3/2)}$を計算する。<!--ref:gamma-function#thm-12-3|第{n}章 定理 {n}.3-->[第12章 定理 12.3](../chapters/ch12-gamma-function-and-reflection.md#thm-12-3)<!--/ref--> (3)（ルジャンドルの倍数公式）$\\Gamma(z)\\Gamma(z + \\frac{1}{2}) = 2^{1 - 2z}\\sqrt{\\pi}\\,\\Gamma(2z)$の両辺を$z = \\frac{1}{2}$で対数微分すると、<!--ref:gamma-function#thm-12-2|第{n}章 定理 {n}.2-->[第12章 定理 12.2](../chapters/ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref--> (3)の$\\frac{\\Gamma'(1)}{\\Gamma(1)} = -\\gamma_{\\mathrm{E}}$より

   $$
   \\begin{aligned}
   \\frac{\\Gamma'(1/2)}{\\Gamma(1/2)} + \\frac{\\Gamma'(1)}{\\Gamma(1)}
   &= -2\\log 2 + 2\\frac{\\Gamma'(1)}{\\Gamma(1)}, \\\\
   \\frac{\\Gamma'(1/2)}{\\Gamma(1/2)}
   &= -\\gamma_{\\mathrm{E}} - 2\\log 2
   \\end{aligned}
   $$

   となる。さらに漸化式$\\Gamma(z + 1) = z\\Gamma(z)$を$z = \\frac{1}{2}$で対数微分すれば$\\frac{\\Gamma'(3/2)}{\\Gamma(3/2)} = 2 + \\frac{\\Gamma'(1/2)}{\\Gamma(1/2)} = 2 - \\gamma_{\\mathrm{E}} - 2\\log 2$を得る。

   これらと<!--ref:zeros#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref--> (2)の明示値$B = -\\frac{\\gamma_{\\mathrm{E}}}{2} - 1 + \\frac{1}{2}\\log(4\\pi)$を(1)の$s \\to 1$の極限等式へ代入すると、$\\frac{1}{2}\\log(4\\pi) + \\frac{1}{2}\\log\\pi + \\log 2 = \\log(4\\pi)$より

   $$
   \\begin{aligned}
   \\gamma_{\\mathrm{E}}
   &= \\left(-\\frac{\\gamma_{\\mathrm{E}}}{2} - 1 + \\frac{1}{2}\\log(4\\pi)\\right) + \\frac{1}{2}\\log\\pi \\\\
   &\\quad - \\frac{1}{2}(2 - \\gamma_{\\mathrm{E}} - 2\\log 2) + \\sum_{\\rho}\\frac{1}{\\rho(1 - \\rho)} \\\\
   &= -2 + \\log(4\\pi) + \\sum_{\\rho} \\frac{1}{\\rho(1 - \\rho)}
   \\end{aligned}
   $$

   が得られ、移項して$\\sum_\\rho \\frac{1}{\\rho(1 - \\rho)} = 2 + \\gamma_{\\mathrm{E}} - \\log(4\\pi)$が証明された。

   最後に$\\frac{\\xi'(1)}{\\xi(1)} = -B$を示す。<!--ref:functional-equation#thm-14-2|第{n}章 定理 {n}.2-->[第14章 定理 14.2](../chapters/ch14-functional-equation-and-xi.md#thm-14-2)<!--/ref--> (1)の対称形関数等式$\\xi(1 - s) = \\xi(s)$を微分すると$-\\xi'(1 - s) = \\xi'(s)$となり、$s = 0$を代入すれば$\\xi'(0) = -\\xi'(1)$を得る。$\\xi(0) = \\xi(1) = \\frac{1}{2} \\ne 0$かつ<!--ref:zeros#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref--> (3)の$\\frac{\\xi'(s)}{\\xi(s)} = B + \\sum_\\rho\\bigl(\\frac{1}{s - \\rho} + \\frac{1}{\\rho}\\bigr)$に$s = 0$を代入して得られる$\\frac{\\xi'(0)}{\\xi(0)} = B$から、

   $$
   \\begin{aligned}
   \\frac{\\xi'(1)}{\\xi(1)}
   &= -\\frac{\\xi'(0)}{\\xi(0)} \\\\
   &= -B \\\\
   &= 1 + \\frac{\\gamma_{\\mathrm{E}}}{2} - \\frac{1}{2}\\log(4\\pi)
   \\end{aligned}
   $$

   となる。他方、同じ展開式に$s = 1$を代入すると$\\frac{\\xi'(1)}{\\xi(1)} = B + \\sum_\\rho \\frac{1}{\\rho(1 - \\rho)}$ゆえ、$-B = B + \\sum_\\rho \\frac{1}{\\rho(1 - \\rho)}$から$\\frac{\\xi'(1)}{\\xi(1)} = -B = \\frac{1}{2}\\sum_\\rho \\frac{1}{\\rho(1 - \\rho)}$も直ちに確認される。$\\blacksquare$
:::

---

<a id="exr-27-4"></a>
### 問題 27.4（評価・応用｜★★★）
<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (3)の4つ組対称性と整合する仮想的な状況として、もし仮に$\\zeta(s)$が実部$\\beta_0 \\in (\\frac{1}{2}, 1)$を持つ単純な例外4つ組

$$
\\mathcal{Q}_0 := \\{\\rho_0,\\, \\overline{\\rho_0},\\, 1 - \\rho_0,\\, 1 - \\overline{\\rho_0}\\}
$$

（$\\rho_0 = \\beta_0 + i\\gamma_0,\\ \\gamma_0 > 0$）をただ1組だけ持ち、それ以外のすべての非自明零点は臨界線$\\operatorname{Re}(\\rho) = \\frac{1}{2}$上にあると仮定しよう（本問は<!--ref:explicit-formula#sec-27-3|第{n}章 §{n}.3-->[第27章 §27.3](../chapters/ch27-explicit-formula-and-spectrum.md#sec-27-3)<!--/ref-->の注意に対応する、本論の進級条件ではない発展演習である。途中で区切る場合は小問1の背景誤差評価までで一度中断し、小問2の振動抽出から再開できる）。ここで<!--ref:explicit-formula#prop-27-1|第{n}章 命題 {n}.1-->[第27章 命題 27.1](../chapters/ch27-explicit-formula-and-spectrum.md#prop-27-1)<!--/ref--> (1)に従い、共役対$\\{\\rho_0, \\overline{\\rho_0}\\}$の実波形を

$$
\\begin{aligned}
W_{\\rho_0}(x)
&:= -\\left(\\frac{x^{\\rho_0}}{\\rho_0} + \\frac{x^{\\overline{\\rho_0}}}{\\overline{\\rho_0}}\\right) \\\\
&= -\\frac{2 x^{\\beta_0}}{\\lvert\\rho_0\\rvert}\\sin\\!\\left(\\gamma_0\\log x + \\arctan\\!\\left(\\frac{\\beta_0}{\\gamma_0}\\right)\\right)
\\end{aligned}
$$

とおく。<!--ref:perron-distributions#thm-26-3|第{n}章 定理 {n}.3-->[第26章 定理 26.3](../chapters/ch26-perron-formula-and-horizontal-contours.md#thm-26-3)<!--/ref--> (1)の打ち切り明示公式を用いて次を示せ。

1. まず<!--ref:zeros#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref--> (3)（両端を含む単位閉区間$[n, n + 1]$内の零点個数上界）を用いて、すべての$T \\ge 2$に対し$\\sum_{0 < \\gamma \\le T}\\frac{1}{\\lvert\\rho\\rvert} \\ll (\\log T)^2$を示せ。次に半整数点$x = N + \\frac{1}{2} \\ge \\max(2, \\gamma_0)$（とくに$x \\ge \\gamma_0$）に対して$T := x$とおいて<!--ref:perron-distributions#thm-26-3|第{n}章 定理 {n}.3-->[第26章 定理 26.3](../chapters/ch26-perron-formula-and-horizontal-contours.md#thm-26-3)<!--/ref--> (1)を適用し、左側鏡映対$\\{1 - \\rho_0, 1 - \\overline{\\rho_0}\\}$の寄与$O_{\\rho_0}(x^{1 - \\beta_0})$、臨界線$\\operatorname{Re}(\\rho) = \\frac{1}{2}$上の零点和、および打ち切り誤差・低次項をすべて背景誤差へまとめると、$\\rho_0$に依存してよい定数$C_2 > 0$により

   $$
   \\bigl\\lvert\\psi(x) - x - W_{\\rho_0}(x)\\bigr\\rvert
   \\le C_2\\,x^{1/2}(\\log x)^2
   $$

   と抑えられることを確かめよ。
2. 十分大きい$X_0 \\ge \\max(2, \\gamma_0)$を選べば、任意の$X \\ge X_0$に対して区間$[X, X e^{2\\pi/\\gamma_0}]$の中に

   $$
   \\begin{aligned}
   \\psi(x_+) - x_+ &\\ge \\frac{1}{2\\lvert\\rho_0\\rvert}\\,x_+^{\\beta_0}, \\\\
   \\psi(x_-) - x_- &\\le -\\frac{1}{2\\lvert\\rho_0\\rvert}\\,x_-^{\\beta_0}
   \\end{aligned}
   $$

   を満たす2点$x_+, x_- \\in [X, X e^{2\\pi/\\gamma_0}]$が必ず存在することを証明せよ。これにより、この特殊な仮想状況（例外4つ組がただ1組の場合）において、素数階段$\\psi(x) - x$が正負両側に$x^{\\beta_0}$規模の大きな振動を繰り返すことが確かめられる。

::: details ヒント
1. $0 < \\gamma < 2$の零点は有限個ゆえ和は$O(1)$である。残る$2 \\le \\gamma \\le T$を閉区間$[n, n + 1]$（$2 \\le n \\le \\lfloor T\\rfloor$）で覆うと、各閉区間内の零点数は<!--ref:zeros#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref--> (3)より$O(\\log n)$個、各零点で$\\lvert\\rho\\rvert \\ge n$ゆえ$\\sum_{n = 2}^{\\lfloor T\\rfloor}\\frac{\\log n}{n} \\ll (\\log T)^2$となる（$N(t)$は中点規約ゆえそのまま部分和分するのではなく、両端を含む単位閉区間の個数上界を使う）。左側鏡映対は$\\operatorname{Re}(1 - \\rho_0) = 1 - \\beta_0 < \\frac{1}{2}$ゆえ$O_{\\rho_0}(x^{1 - \\beta_0}) = O_{\\rho_0}(x^{1/2}(\\log x)^2)$に吸収される。
2. $I_X := [X, X e^{2\\pi/\\gamma_0}]$上で位相$\\theta(x) := \\gamma_0\\log x + \\alpha_0$はちょうど幅$2\\pi$を動くため、$\\sin\\theta(y_+) = -1$および$\\sin\\theta(y_-) = +1$なる$y_\\pm \\in I_X$が存在する。$X_0$を十分大きくとって$I_X$の長さを$2$以上にしておけば、$[y_\\pm - 1, y_\\pm]$と$[y_\\pm, y_\\pm + 1]$のうち少なくとも一方が丸ごと$I_X$に含まれるため、その長さ$1$の閉区間内から半整数$x_\\pm \\in I_X$を選ぶことで区間外に出さずに$\\lvert x_\\pm - y_\\pm\\rvert \\le 1$を保てる。
:::

::: details 解答
1. まず$T \\ge 2$に対して$\\sum_{0 < \\gamma \\le T}\\frac{1}{\\lvert\\rho\\rvert} \\ll (\\log T)^2$を示す。閉領域$[0, 1] \\times [0, 2]$内の非自明零点は孤立性とコンパクト性から有限個であり（<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (2)より$\\gamma \\ne 0$）、よって$\\sum_{0 < \\gamma < 2}\\frac{1}{\\lvert\\rho\\rvert} = O(1)$である。残る$2 \\le \\gamma \\le T$の範囲を単位閉区間$[n, n + 1]$（$n = 2, 3, \\dots, \\lfloor T\\rfloor$）で覆うと、各$[n, n + 1]$上の零点は$\\lvert\\rho\\rvert \\ge \\gamma \\ge n$を満たし、両端を含む重複度込みの零点個数は<!--ref:zeros#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref--> (3)より$O(\\log n)$であるから、

   $$
   \\begin{aligned}
   \\sum_{2 \\le \\gamma \\le T} \\frac{1}{\\lvert\\rho\\rvert}
   &\\le \\sum_{n = 2}^{\\lfloor T\\rfloor} \\sum_{n \\le \\gamma \\le n + 1} \\frac{1}{\\lvert\\rho\\rvert} \\\\
   &\\ll \\sum_{n = 2}^{\\lfloor T\\rfloor} \\frac{\\log n}{n} \\\\
   &\\le (\\log T)\\sum_{n = 2}^{\\lfloor T\\rfloor} \\frac{1}{n} \\\\
   &\\ll (\\log T)^2
   \\end{aligned}
   $$

   となる（$\\sum_{n = 2}^{\\lfloor T\\rfloor}\\frac{1}{n} \\le \\int_1^T \\frac{dt}{t} = \\log T$）。$T \\ge 2$では$O(1)$も$O((\\log T)^2)$に吸収され、$\\sum_{0 < \\gamma \\le T}\\frac{1}{\\lvert\\rho\\rvert} \\ll (\\log T)^2$が成り立つ。

   次に半整数$x = N + \\frac{1}{2} \\ge \\max(2, \\gamma_0)$に対して$T := x$を選ぶ。$x \\ge \\gamma_0$ゆえ例外4つ組$\\mathcal{Q}_0 = \\{\\rho_0, \\overline{\\rho_0}, 1 - \\rho_0, 1 - \\overline{\\rho_0}\\}$はすべて$\\lvert\\gamma\\rvert \\le x$に含まれる。<!--ref:perron-distributions#thm-26-3|第{n}章 定理 {n}.3-->[第26章 定理 26.3](../chapters/ch26-perron-formula-and-horizontal-contours.md#thm-26-3)<!--/ref--> (1)（半整数ゆえ$\\psi(x) = \\psi_0(x),\\ \\langle x\\rangle = \\frac{1}{2}$）を適用し、低次項$-\\frac{\\zeta'(0)}{\\zeta(0)} - \\frac{1}{2}\\log(1 - x^{-2}) = O(1)$と打ち切り誤差$O\\!\\left(\\frac{x(\\log(x^2))^2}{x}\\right) = O\\bigl((\\log x)^2\\bigr)$をまとめると、

   $$
   \\begin{aligned}
   \\psi(x) - x
   &= W_{\\rho_0}(x) - \\left(\\frac{x^{1 - \\rho_0}}{1 - \\rho_0} + \\frac{x^{1 - \\overline{\\rho_0}}}{1 - \\overline{\\rho_0}}\\right) \\\\
   &\\quad - \\sum_{\\substack{\\lvert\\gamma\\rvert \\le x \\\\ \\rho \\notin \\mathcal{Q}_0}} \\frac{x^\\rho}{\\rho} + O\\bigl((\\log x)^2\\bigr)
   \\end{aligned}
   $$

   となる。右側2つの零点項をそれぞれ評価しよう：
   - **左側鏡映対$\\{1 - \\rho_0, 1 - \\overline{\\rho_0}\\}$**
     $\\operatorname{Re}(1 - \\rho_0) = 1 - \\beta_0 \\in (0, \\frac{1}{2})$かつ$\\lvert 1 - \\rho_0\\rvert \\ge \\gamma_0 > 0$ゆえ、

     $$
     \\begin{aligned}
     \\left\\lvert\\frac{x^{1 - \\rho_0}}{1 - \\rho_0} + \\frac{x^{1 - \\overline{\\rho_0}}}{1 - \\overline{\\rho_0}}\\right\\rvert
     &\\le \\frac{2 x^{1 - \\beta_0}}{\\lvert 1 - \\rho_0\\rvert} \\\\
     &= O_{\\rho_0}\\!\\left(x^{1 - \\beta_0}\\right) \\\\
     &= O_{\\rho_0}\\!\\left(x^{1/2}(\\log x)^2\\right).
     \\end{aligned}
     $$

   - **臨界線上の零点和（$\\rho \\notin \\mathcal{Q}_0$）**
     仮定よりすべて$\\operatorname{Re}(\\rho) = \\frac{1}{2}$ゆえ$\\lvert x^\\rho\\rvert = x^{1/2}$であり、

     $$
     \\begin{aligned}
     \\left\\lvert \\sum_{\\substack{\\lvert\\gamma\\rvert \\le x \\\\ \\rho \\notin \\mathcal{Q}_0}} \\frac{x^\\rho}{\\rho}\\right\\rvert
     &\\le 2 x^{1/2}\\sum_{0 < \\gamma \\le x} \\frac{1}{\\lvert\\rho\\rvert} \\\\
     &\\le C_1\\,x^{1/2}(\\log x)^2.
     \\end{aligned}
     $$

   これらと$O((\\log x)^2)$を合算すれば、$\\rho_0$に依存してよい定数$C_2 > 0$が存在して、すべての半整数$x = N + \\frac{1}{2} \\ge \\max(2, \\gamma_0)$に対して

   $$
   \\bigl\\lvert\\psi(x) - x - W_{\\rho_0}(x)\\bigr\\rvert
   \\le C_2\\,x^{1/2}(\\log x)^2
   $$

   が成り立つ。

2. $W_{\\rho_0}(x) = -\\frac{2 x^{\\beta_0}}{\\lvert\\rho_0\\rvert}\\sin\\theta(x)$（ただし$\\theta(x) := \\gamma_0\\log x + \\alpha_0,\\ \\alpha_0 := \\arctan(\\beta_0/\\gamma_0)$）とおく。$\\beta_0 > \\frac{1}{2}$および$e^{2\\pi/\\gamma_0} - 1 > 0$より、十分大きい$X_0 \\ge \\max(2, \\gamma_0)$をとれば、次の3条件が同時に成り立つ：

   $$
   \\begin{aligned}
   C_2\\,x^{1/2}(\\log x)^2 &\\le \\frac{1}{2\\lvert\\rho_0\\rvert}\\,x^{\\beta_0} \\qquad (\\forall x \\ge X_0), \\\\
   \\frac{\\gamma_0}{X_0} &< \\frac{\\pi}{6}, \\\\
   X_0\\bigl(e^{2\\pi/\\gamma_0} - 1\\bigr) &\\ge 2.
   \\end{aligned}
   $$

   任意の$X \\ge X_0$をとる。区間$I_X := [X, X e^{2\\pi/\\gamma_0}]$の長さは$X(e^{2\\pi/\\gamma_0} - 1) \\ge 2$であり、$x$が$I_X$を動く間に位相$\\theta(x)$は幅$2\\pi$を連続に走るから、$\\sin\\theta(y_+) = -1$となる$y_+ \\in I_X$および$\\sin\\theta(y_-) = +1$となる$y_- \\in I_X$が存在する。

   $I_X$の長さが$2$以上であるため、$y_+$に対しては$y_+ - X \\ge 1$または$X e^{2\\pi/\\gamma_0} - y_+ \\ge 1$の少なくとも一方が成り立つ。前者のとき$[y_+ - 1, y_+] \\subset I_X$、後者のとき$[y_+, y_+ + 1] \\subset I_X$であり、いずれの長さ$1$の閉区間にも半整数が少なくとも1つ含まれる。その半整数を$x_+ \\in I_X$と選ぶと、$x_+ \\ge X \\ge \\max(2, \\gamma_0)$かつ$\\lvert x_+ - y_+\\rvert \\le 1$を満たす（$y_-$に対してもまったく同様に半整数$x_- \\in I_X$で$\\lvert x_- - y_-\\rvert \\le 1$なるものを選ぶ）。

   $x_\\pm, y_\\pm \\ge X \\ge X_0$ゆえ、平均値の定理より$\\lvert\\log x_\\pm - \\log y_\\pm\\rvert \\le \\frac{\\lvert x_\\pm - y_\\pm\\rvert}{X} \\le \\frac{1}{X_0}$、したがって

   $$
   \\bigl\\lvert\\theta(x_\\pm) - \\theta(y_\\pm)\\bigr\\rvert
   \\le \\frac{\\gamma_0}{X_0}
   < \\frac{\\pi}{6}
   $$

   となる。よって$\\sin\\theta(x_+) = -\\cos\\bigl(\\theta(x_+) - \\theta(y_+)\\bigr) \\le -\\cos(\\frac{\\pi}{6}) = -\\frac{\\sqrt{3}}{2} < -\\frac{3}{4}$かつ$\\sin\\theta(x_-) = \\cos\\bigl(\\theta(x_-) - \\theta(y_-)\\bigr) \\ge \\frac{\\sqrt{3}}{2} > \\frac{3}{4}$が成り立ち、

   $$
   \\begin{aligned}
   W_{\\rho_0}(x_+) &> \\frac{3}{2\\lvert\\rho_0\\rvert}\\,x_+^{\\beta_0}, \\\\
   W_{\\rho_0}(x_-) &< -\\frac{3}{2\\lvert\\rho_0\\rvert}\\,x_-^{\\beta_0}
   \\end{aligned}
   $$

   を得る。(1)の背景誤差評価（$x_\\pm \\ge X_0$）と合わせれば、

   $$
   \\begin{aligned}
   \\psi(x_+) - x_+
   &\\ge \\frac{3}{2\\lvert\\rho_0\\rvert}\\,x_+^{\\beta_0} - \\frac{1}{2\\lvert\\rho_0\\rvert}\\,x_+^{\\beta_0} \\\\
   &= \\frac{1}{\\lvert\\rho_0\\rvert}\\,x_+^{\\beta_0} \\\\
   &\\ge \\frac{1}{2\\lvert\\rho_0\\rvert}\\,x_+^{\\beta_0}, \\\\
   \\psi(x_-) - x_-
   &\\le -\\frac{3}{2\\lvert\\rho_0\\rvert}\\,x_-^{\\beta_0} + \\frac{1}{2\\lvert\\rho_0\\rvert}\\,x_-^{\\beta_0} \\\\
   &= -\\frac{1}{\\lvert\\rho_0\\rvert}\\,x_-^{\\beta_0} \\\\
   &\\le -\\frac{1}{2\\lvert\\rho_0\\rvert}\\,x_-^{\\beta_0}
   \\end{aligned}
   $$

   が成り立ち、例外4つ組を1組だけ持つこの仮想的な状況において、区間$[X, X e^{2\\pi/\\gamma_0}]$内で正負両側へ$x^{\\beta_0}$規模の大きな振動が生じることが証明された。$\\blacksquare$
:::
`,_e={"fig-27-01":le};export{_e as figures,de as rawExerciseMarkdown,ge as rawMarkdown};
