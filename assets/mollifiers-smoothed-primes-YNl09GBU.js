import{r as d,j as e,M as n}from"./index-Ckdvc-NH.js";import{f as T,P as be,a as ae,b as se,C as $e,d as W,e as A,t as ue,g as ge}from"./PartThreePlot-DpGwYOsV.js";import{b as ye,a as we,e as le,g as ke,c as O,d as je,f as Ne,h as oe,S as j,r as B,s as pe}from"./mellinPerronMath-BlA8Evnn.js";import"./katex-Dc8nsIP1.js";const E=.005,U=.25,de=.06,K=1e3,ve=Math.log(U/E),P=120,Y=-8,Fe=.6,ce=[{id:"strong",label:"強い平滑化（ε = 0.15）",eps:.15},{id:"balanced",label:"バランス（ε = 0.05）",eps:.05},{id:"sharp",label:"鋭い階段（ε = 0.01）",eps:.01}],Re=[7,13,16,25],Ce=[13,53,89,100];function Me(o){const t=A(o,E,U)/E;return Math.round(Math.log(t)/ve*K)}function Pe(o){const t=E*Math.exp(A(o,0,K)/K*ve);return A(Math.round(t*1e4)/1e4,E,U)}function Le(o){const t=Math.round(o);return Math.abs(o-t)>1e-6?"":`10${ue(t)}`}function Se(o,t){const N=Math.abs(t)<5e-5?0:t,s=N<0?"−":"+";return`${ge(o,4)} ${s} ${Math.abs(N).toFixed(4)}i`}function Ie(){var re;const o=d.useId(),[t,N]=d.useState(de),[s,Q]=d.useState("small"),[r,D]=d.useState(.5),[L,ee]=d.useState(!0),[S,ne]=d.useState(!0),[c,J]=d.useState("log"),[v,V]=d.useState("one-sided"),[me,G]=d.useState(13),b=2,m=s==="small"?30:120,a=A(me,b,m),$=1/t,g=$<=P,ie=i=>{Q(i);const h=i==="small"?30:120;G(_=>A(_,2,h))},xe=()=>{N(de),Q("small"),D(.5),ee(!0),ne(!0),J("log"),V("one-sided"),G(13)},p=d.useMemo(()=>{const h=s==="small"?30.5:121,_=ye(1.5,m,j),w=we(1.5,m,t,a,j).map(H=>[H,le(H,t,j)]),x=[{id:"psi-raw",points:_,color:"muted",strokeWidth:1.75}];s==="medium"&&x.push({id:"ref-yx",points:[[b,b],[m,m]],color:"secondary",strokeWidth:1.45,dash:"5 4",opacity:.85}),x.push({id:"psi-smooth",points:w,color:"primary",strokeWidth:2.25});const f=[];if(L){const H=ke(b,m,j),fe=s==="small"?3.5:2.5;for(const Z of H)f.push({id:`mid-${Z.n}`,x:Z.n,y:Z.psiMid,color:"rose",kind:"dot",radius:fe})}const R=le(a,t,j);f.push({id:"focus-pt",x:a,y:R,color:"amber",kind:"diamond",radius:4.4});const C=a*Math.exp(-t),M=a*Math.exp(t),k=[{id:"mollifier-band",x0:C,x1:M,color:"amber"}],I=[{id:"focus-x-line",value:a,color:"amber",dash:"3 3",strokeWidth:1.15,opacity:.8,label:`x = ${T(a)}`}],u=s==="small"?[2,5,10,15,20,25,30]:[2,20,40,60,80,100,120],q=s==="small"?[0,32]:[0,130],z=s==="small"?[0,8,16,24,32]:[0,30,60,90,120],X=[{id:"l-raw",kind:"line",color:"muted",label:e.jsx(n,{tex:"\\psi(x)"})},{id:"l-smooth",kind:"line",color:"primary",label:e.jsx(n,{tex:"\\psi_\\varepsilon(x)"})}];return s==="medium"&&X.push({id:"l-yx",kind:"dashed",color:"secondary",label:e.jsx(n,{tex:"y = x"})}),L&&X.push({id:"l-mid",kind:"dot",color:"rose",label:e.jsxs(e.Fragment,{children:["中点 ",e.jsx(n,{tex:"\\psi_0(p^k)"})]})}),X.push({id:"l-band",kind:"band",color:"amber",label:e.jsx(n,{tex:"[x e^{-\\varepsilon},\\, x e^{\\varepsilon}]"})}),{xDomain:[1.5,h],yDomain:q,xTicks:u,yTicks:z,series:x,markers:f,bands:k,vLines:I,legend:X,focusPsiEps:R,bandLo:C,bandHi:M}},[t,s,b,m,a,L]),y=d.useMemo(()=>{const i=v==="one-sided"?0:-P,h=P,_=v==="one-sided"?360:480,F=[],w=[];for(let I=0;I<=_;I+=1){const u=i+(h-i)*I/_,q=O(r,u,t).abs,z=B(r,u);c==="log"?(F.push([u,pe(q,Y-.8)]),w.push([u,pe(z,Y-.8)])):(F.push([u,q]),w.push([u,z]))}const x=[];S&&x.push({id:"raw-perron",points:w,color:"rose",strokeWidth:1.65,dash:"5 4",opacity:.9}),x.push({id:"mellin-kernel",points:F,color:"primary",strokeWidth:2.2});const f=[];g&&(f.push({id:"teff-pos",value:$,color:"amber",dash:"4 3",strokeWidth:1.35,label:"t = 1/ε"}),v==="two-sided"&&f.push({id:"teff-neg",value:-$,color:"amber",dash:"4 3",strokeWidth:1.35}));const R=v==="one-sided"?[0,20,40,60,80,100,120]:[-120,-60,0,60,120],C=c==="log"?[Y,Fe]:r===.5?[0,2.2]:[0,.8],M=c==="log"?[-8,-6,-4,-2,0]:r===.5?[0,.5,1,1.5,2]:[0,.2,.4,.6,.8],k=[{id:"f-w",kind:"line",color:"primary",label:e.jsx(n,{tex:"\\lvert\\widetilde{w_\\varepsilon}(c+it)\\rvert"})}];return S&&k.push({id:"f-raw",kind:"dashed",color:"rose",label:e.jsx(n,{tex:"1/\\lvert c+it\\rvert"})}),g&&k.push({id:"f-teff",kind:"dashed",color:"amber",label:e.jsxs(e.Fragment,{children:["指標 ",e.jsx(n,{tex:v==="two-sided"?"t = \\pm 1/\\varepsilon":"t = 1/\\varepsilon"})]})}),{xDomain:[i,h],yDomain:C,xTicks:R,yTicks:M,series:x,vLines:f,legend:k}},[t,r,c,v,S,g,$]),l=d.useMemo(()=>{const i=je(a,j),h=Ne(a,j),_=p.focusPsiEps,F=(Math.exp(t)-1)*a,w=(1-Math.exp(-t))*a,x=oe(r,$,t),f=r===.5?x:oe(.5,$,t),R=O(r,$,t),C=B(r,$),M=O(r,P,t),k=B(r,P);return{psiRight:i,psiMid:h,psiEps:_,diffFromMid:Math.abs(_-h),rightHalfWidth:F,leftHalfWidth:w,kappaAtC:x,kappaAtHalf:f,wAtC:R,rawAtC:C,wAtHigh:M,rawAtHigh:k}},[a,t,r,$,p.focusPsiEps]),te=((re=ce.find(i=>Math.abs(i.eps-t)<5e-5))==null?void 0:re.id)??null,he=s==="small"?Re:Ce,_e=e.jsxs("div",{className:"p3-toolbar",children:[e.jsxs("div",{className:"p3-toolbar-top",children:[e.jsx("span",{className:"p3-toolbar-label",children:"プリセット"}),e.jsxs("span",{className:`p3-status-pill ${g?"is-info":"is-amber"}`,children:[e.jsxs("span",{className:"p3-mono",children:["ε = ",t.toFixed(4)]}),e.jsx("span",{children:"・"}),e.jsxs("span",{className:"p3-mono",children:["T_eff = 1/ε = ",$.toFixed(1),g?"":"（t 軸外）"]})]})]}),e.jsxs("div",{className:"p3-toolbar-actions",role:"group","aria-label":"軟化子幅のプリセット",children:[ce.map(i=>e.jsx("button",{type:"button",className:`p3-chip-btn${te===i.id?" is-active":""}`,"aria-pressed":te===i.id,"aria-label":`プリセット：${i.label}`,onClick:()=>N(i.eps),children:i.label},i.id)),e.jsx("button",{type:"button",className:"p3-chip-btn is-reset","aria-label":"図 23.1 の設定を初期値に戻す",onClick:xe,children:"初期値に戻す"})]})]});return e.jsxs(be,{ariaLabel:"対話型図解 23.1：軟化子の空間バンド幅 ε とメリン像 w̃_ε(c+it) の急減衰双対",title:e.jsxs(e.Fragment,{children:["対話型図解 23.1：軟化子の空間バンド幅 ",e.jsx(n,{tex:"\\varepsilon"})," とメリン像"," ",e.jsx(n,{tex:"\\widetilde{w_\\varepsilon}(c+it)"})," の急減衰双対"]}),subtitle:e.jsxs(e.Fragment,{children:["対称な ",e.jsx(n,{tex:"C_c^\\infty"})," 級軟化子 ",e.jsx(n,{tex:"\\rho_\\varepsilon"})," ","で階段関数 ",e.jsx(n,{tex:"\\psi(x)"})," を乗法的に撫でた"," ",e.jsx(n,{tex:"\\psi_\\varepsilon(x)"}),"（左）と、そのメリン核"," ",e.jsx(n,{tex:"\\widetilde{w_\\varepsilon}(c+it) = \\widetilde{\\kappa_\\varepsilon}(c+it)/(c+it)"}),"（右）の不確定性双対を比較します。"]}),toolbar:_e,questions:[e.jsxs(e.Fragment,{children:[e.jsx(n,{tex:"\\varepsilon"})," を ",e.jsx("span",{className:"p3-mono",children:"0.15 → 0.05 → 0.01"})," ","と縮めたとき、左の ",e.jsx(n,{tex:"\\psi_\\varepsilon(x)"})," が各跳びの中点"," ",e.jsx(n,{tex:"\\psi_0(p^k)"})," へ張り付く一方、右の帯域指標"," ",e.jsx(n,{tex:"T_{\\mathrm{eff}} = 1/\\varepsilon"})," が反比例して広がる様子を確かめよう。"]}),e.jsxs(e.Fragment,{children:["右パネルを対数表示にした状態で、生のペロン核"," ",e.jsx(n,{tex:"1/\\lvert c+it\\rvert"}),"（緩やかなべき減衰）と"," ",e.jsx(n,{tex:"\\lvert\\widetilde{w_\\varepsilon}(c+it)\\rvert"}),"（",e.jsx(n,{tex:"\\lvert t\\rvert \\gg 1/\\varepsilon"})," での急落下）の開きを比較しよう。"]}),e.jsxs(e.Fragment,{children:["比較区間を ",e.jsx(n,{tex:"[2, 120]"})," に切り替え、",e.jsx(n,{tex:"\\psi_\\varepsilon(x)"})," ","が基準線 ",e.jsx(n,{tex:"y = x"})," に沿って滑らかに追従する様子を観察しよう。"]})],disclaimer:e.jsxs(e.Fragment,{children:["※ ",e.jsx("strong",{children:"数値実験と証明の区別"}),"：本図の"," ",e.jsx(n,{tex:"\\psi_\\varepsilon(x)"}),"・",e.jsx(n,{tex:"\\widetilde{\\kappa_\\varepsilon}(s)"}),"・",e.jsx(n,{tex:"\\widetilde{w_\\varepsilon}(s)"})," は 64 点 Gauss-Legendre 求積法による浮動小数点近似であり、直感的理解のための可視化です。定理 23.1・定理 23.2 の厳密な数学的証明を代替するものではありません。また対数表示では"," ",e.jsx(n,{tex:"\\log_{10} 0"})," を避けるため下限 ",e.jsx(n,{tex:"10^{-8}"})," ","未満を切り詰めて描画しています。"]}),children:[e.jsxs(ae,{placement:"top",ratio:"1:1",children:[e.jsx(se,{heading:e.jsxs(e.Fragment,{children:["空間側：階段 ",e.jsx(n,{tex:"\\psi(x)"})," と平滑化"," ",e.jsx(n,{tex:"\\psi_\\varepsilon(x)"})]}),note:s==="small"?"区間 [2, 30]（素数冪ジャンプを拡大）":"区間 [2, 120]（y = x 基準線と比較）",legend:p.legend,children:e.jsx($e,{ariaLabel:`空間側グラフ：区間 [${b}, ${m}] 上の階段関数 ψ(x) と軟化子幅 ε=${t.toFixed(4)} による平滑化 ψ_ε(x)`,xDomain:p.xDomain,yDomain:p.yDomain,xTicks:p.xTicks,yTicks:p.yTicks,xLabel:"x",yLabel:"ψ(x), ψε(x)",bands:p.bands,vLines:p.vLines,series:p.series,markers:p.markers})}),e.jsx(se,{heading:e.jsxs(e.Fragment,{children:["周波数側：メリン核 ",e.jsx(n,{tex:"\\lvert\\widetilde{w_\\varepsilon}(c+it)\\rvert"})]}),note:g?`c = ${r}・指標 T_eff = 1/ε ≈ ${$.toFixed(1)}`:`c = ${r}・指標 1/ε ≈ ${$.toFixed(1)} は t 軸外（下段参照）`,legend:y.legend,children:e.jsx($e,{ariaLabel:`周波数側グラフ：Re(s)=${r} 上のメリン核絶対値 |w̃_ε(c+it)|（${c==="log"?"対数軸":"線形軸"}、t ∈ [${v==="one-sided"?"0":"−120"}, 120]）`,xDomain:y.xDomain,yDomain:y.yDomain,xTicks:y.xTicks,yTicks:y.yTicks,formatYTick:c==="log"?Le:T,xLabel:"t = Im(s)",yLabel:c==="log"?"|w̃ε(c+it)|（対数）":"|w̃ε(c+it)|",vLines:y.vLines,series:y.series})})]}),e.jsxs(ae,{placement:"bottom",ratio:"1:1",children:[e.jsxs("div",{className:"p3-card",children:[e.jsx("h5",{className:"p3-card-title",children:"パラメータ操作"}),e.jsxs("div",{className:"p3-control-block",children:[e.jsxs("label",{className:"p3-control-label",htmlFor:`${o}-eps`,children:[e.jsxs("span",{children:["軟化子幅 ",e.jsx(n,{tex:"\\varepsilon"}),"（対数スケール）"]}),e.jsx("span",{className:"p3-mono",children:t.toFixed(4)})]}),e.jsx("input",{id:`${o}-eps`,className:"p3-slider",type:"range",min:0,max:K,step:1,value:Me(t),"aria-label":"軟化子幅 ε（0.005 から 0.25、対数ステップ）","aria-valuetext":`ε = ${t.toFixed(4)}`,onChange:i=>N(Pe(Number(i.target.value)))}),e.jsxs("div",{className:"p3-slider-scale","aria-hidden":"true",children:[e.jsx("span",{children:"0.005"}),e.jsx("span",{children:"0.035"}),e.jsx("span",{children:"0.25"})]})]}),e.jsxs("div",{className:"p3-control-block",children:[e.jsxs("label",{className:"p3-control-label",htmlFor:`${o}-x`,children:[e.jsxs("span",{children:["選択点 ",e.jsx(n,{tex:"x"}),"（網掛けバンド中心）"]}),e.jsxs("span",{className:"p3-mono",children:["x = ",T(a)]})]}),e.jsx("input",{id:`${o}-x`,className:"p3-slider",type:"range",min:b,max:m,step:.5,value:a,"aria-label":`選択点 x（${b} から ${m}）`,"aria-valuetext":`x = ${T(a)}`,onChange:i=>G(Number(i.target.value))}),e.jsx("div",{className:"p3-btn-row",role:"group","aria-label":"代表的な選択点 x へ移動",children:he.map(i=>e.jsxs("button",{type:"button",className:`p3-chip-btn is-sm${Math.abs(a-i)<1e-6?" is-active":""}`,"aria-pressed":Math.abs(a-i)<1e-6,"aria-label":`選択点を x = ${i} に設定`,onClick:()=>G(i),children:["x = ",i]},i))})]}),e.jsxs("div",{className:"p3-control-block",children:[e.jsx("span",{className:"p3-control-label",children:"比較区間"}),e.jsxs("div",{className:"p3-segmented",role:"group","aria-label":"比較区間の切替",children:[e.jsx("button",{type:"button",className:`p3-segmented-btn${s==="small"?" is-active":""}`,"aria-pressed":s==="small","aria-label":"小区間 [2, 30] を表示",onClick:()=>ie("small"),children:"小区間 [2, 30]"}),e.jsx("button",{type:"button",className:`p3-segmented-btn${s==="medium"?" is-active":""}`,"aria-pressed":s==="medium","aria-label":"中区間 [2, 120] を表示",onClick:()=>ie("medium"),children:"中区間 [2, 120]"})]})]}),e.jsxs("div",{className:"p3-control-block",children:[e.jsxs("span",{className:"p3-control-label",children:["垂直位置 ",e.jsx(n,{tex:"c = \\operatorname{Re}(s)"})]}),e.jsxs("div",{className:"p3-segmented",role:"group","aria-label":"垂直位置 c の切替",children:[e.jsx("button",{type:"button",className:`p3-segmented-btn${r===.5?" is-active":""}`,"aria-pressed":r===.5,"aria-label":"c = 0.5（臨界線）を選択",onClick:()=>D(.5),children:"c = 0.5（臨界線）"}),e.jsx("button",{type:"button",className:`p3-segmented-btn${r===1.5?" is-active":""}`,"aria-pressed":r===1.5,"aria-label":"c = 1.5（絶対収束領域）を選択",onClick:()=>D(1.5),children:"c = 1.5（絶対収束領域）"})]})]}),e.jsxs("div",{className:"p3-control-block",children:[e.jsx("span",{className:"p3-control-label",children:"右パネル軸表示"}),e.jsxs("div",{className:"p3-toolbar-actions",children:[e.jsxs("div",{className:"p3-segmented",role:"group","aria-label":"右パネル縦軸スケール切替",children:[e.jsx("button",{type:"button",className:`p3-segmented-btn${c==="log"?" is-active":""}`,"aria-pressed":c==="log","aria-label":"右パネルの縦軸を対数表示にする",onClick:()=>J("log"),children:"縦軸：対数"}),e.jsx("button",{type:"button",className:`p3-segmented-btn${c==="linear"?" is-active":""}`,"aria-pressed":c==="linear","aria-label":"右パネルの縦軸を線形表示にする",onClick:()=>J("linear"),children:"縦軸：線形"})]}),e.jsxs("div",{className:"p3-segmented",role:"group","aria-label":"右パネル横軸範囲切替",children:[e.jsx("button",{type:"button",className:`p3-segmented-btn${v==="one-sided"?" is-active":""}`,"aria-pressed":v==="one-sided","aria-label":"横軸を片側 [0, 120] にする",onClick:()=>V("one-sided"),children:"t ∈ [0, 120]"}),e.jsx("button",{type:"button",className:`p3-segmented-btn${v==="two-sided"?" is-active":""}`,"aria-pressed":v==="two-sided","aria-label":"横軸を両側 [−120, 120] にする",onClick:()=>V("two-sided"),children:"t ∈ [−120, 120]"})]})]})]}),e.jsxs("div",{className:"p3-control-block",children:[e.jsxs("label",{className:`p3-toggle-label${L?" is-checked":""}`,children:[e.jsx("input",{type:"checkbox",className:"p3-toggle-input",checked:L,"aria-label":"中点値 ψ₀(p^k) マーカーを表示",onChange:i=>ee(i.target.checked)}),e.jsxs("span",{children:["中点値 ",e.jsx(n,{tex:"\\psi_0(p^k)"})," マーカーを表示"]})]}),e.jsxs("label",{className:`p3-toggle-label${S?" is-checked":""}`,children:[e.jsx("input",{type:"checkbox",className:"p3-toggle-input",checked:S,"aria-label":"生のペロン核 1/|c+it|（非絶対収束の参照曲線）を重ねて表示",onChange:i=>ne(i.target.checked)}),e.jsxs("span",{children:["生のペロン核 ",e.jsx(n,{tex:"1/\\lvert c+it\\rvert"}),"（非絶対収束の参照曲線）を重ねて表示"]})]})]})]}),e.jsxs("div",{className:"p3-card","aria-live":"polite",children:[e.jsx("h5",{className:"p3-card-title",children:"数値読み取り"}),e.jsxs("div",{className:"p3-subhead",children:[e.jsxs("span",{children:["空間側（選択点 ",e.jsx(n,{tex:`x = ${T(a)}`}),"）"]}),e.jsx("span",{className:"p3-kind-tag is-approx",children:"64点GL評価"})]}),e.jsxs("dl",{className:"p3-readout-list",children:[e.jsxs("div",{className:"p3-readout-row",children:[e.jsxs("dt",{className:"p3-readout-key",children:["乗法バンド ",e.jsx(n,{tex:"[x e^{-\\varepsilon},\\, x e^{\\varepsilon}]"})]}),e.jsxs("dd",{className:"p3-readout-val is-amber",children:["[",p.bandLo.toFixed(3),", ",p.bandHi.toFixed(3),"]"]})]}),e.jsxs("div",{className:"p3-readout-row is-highlight",children:[e.jsxs("dt",{className:"p3-readout-key",children:["右側バンド幅 ",e.jsx(n,{tex:"(e^\\varepsilon - 1)x"})]}),e.jsx("dd",{className:"p3-readout-val is-amber",children:l.rightHalfWidth.toFixed(4)}),e.jsxs("p",{className:"p3-readout-sub",children:["空間側の片側幅（左幅 ",l.leftHalfWidth.toFixed(4),"）の指標であり、関数値誤差"," ",e.jsx(n,{tex:"\\lvert\\psi_\\varepsilon(x) - \\psi(x)\\rvert"})," の上界ではない"]})]}),e.jsxs("div",{className:"p3-readout-row",children:[e.jsxs("dt",{className:"p3-readout-key",children:[e.jsx(n,{tex:"\\psi_\\varepsilon(x)"})," ／ 中点 ",e.jsx(n,{tex:"\\psi_0(x)"})]}),e.jsxs("dd",{className:"p3-readout-val is-primary",children:[l.psiEps.toFixed(4)," ／ ",l.psiMid.toFixed(4)]}),e.jsxs("p",{className:"p3-readout-sub",children:["差 ",e.jsx(n,{tex:"\\lvert\\psi_\\varepsilon(x) - \\psi_0(x)\\rvert"})," ="," ",l.diffFromMid.toFixed(4),"（右極限"," ",e.jsx(n,{tex:"\\psi(x+)"})," = ",l.psiRight.toFixed(4),"）"]})]})]}),e.jsxs("div",{className:"p3-subhead",children:[e.jsx("span",{children:"周波数側（メリン変換の急減衰）"}),e.jsx("span",{className:"p3-kind-tag is-approx",children:"双対指標"})]}),e.jsxs("dl",{className:"p3-readout-list",children:[e.jsxs("div",{className:"p3-readout-row is-highlight",children:[e.jsxs("dt",{className:"p3-readout-key",children:["帯域幅指標 ",e.jsx(n,{tex:"T_{\\mathrm{eff}} = 1/\\varepsilon"})]}),e.jsx("dd",{className:"p3-readout-val is-amber",children:$.toFixed(2)}),e.jsx("p",{className:"p3-readout-sub",children:g?`減衰が始まる目安尺度（右パネルの縦破線 t = ${$.toFixed(1)}）`:`t 軸上限 ${P} の外側のため縦線を出さず数値のみ表示`})]}),e.jsxs("div",{className:"p3-readout-row",children:[e.jsx("dt",{className:"p3-readout-key",children:e.jsx(n,{tex:"\\widetilde{\\kappa_\\varepsilon}(1/2 + i T_{\\mathrm{eff}})"})}),e.jsx("dd",{className:"p3-readout-val is-primary",children:Se(l.kappaAtHalf.re,l.kappaAtHalf.im)}),e.jsxs("p",{className:"p3-readout-sub",children:[e.jsx(n,{tex:"1/s"})," を掛ける前の積分値（絶対値"," ",l.kappaAtHalf.abs.toFixed(4),r!==.5?`；選択中 c = ${r} では |κ̃_ε(c + i T_eff)| = ${l.kappaAtC.abs.toFixed(4)}`:"","）"]})]}),e.jsxs("div",{className:"p3-readout-row",children:[e.jsxs("dt",{className:"p3-readout-key",children:[e.jsx(n,{tex:"\\lvert\\widetilde{w_\\varepsilon}(c + i T_{\\mathrm{eff}})\\rvert"})," ","vs ",e.jsx(n,{tex:"1/\\lvert c + i T_{\\mathrm{eff}}\\rvert"})]}),e.jsxs("dd",{className:"p3-readout-val",children:[W(l.wAtC.abs,2)," ／ ",W(l.rawAtC,2)]}),e.jsxs("p",{className:"p3-readout-sub",children:["軸端 ",e.jsx(n,{tex:"t = 120"})," では"," ",e.jsx(n,{tex:"\\lvert\\widetilde{w_\\varepsilon}\\rvert"})," ≈"," ",W(l.wAtHigh.abs,2)," 対"," ",e.jsx(n,{tex:"1/\\lvert s\\rvert"})," ≈ ",W(l.rawAtHigh,2)]})]})]}),e.jsxs("div",{className:"p3-insight-box is-info",children:[e.jsx("strong",{children:"不確定性双対の読み取り："}),e.jsx(n,{tex:"\\varepsilon"})," を小さくすると左の乗法バンド"," ",e.jsx(n,{tex:"[x e^{-\\varepsilon}, x e^\\varepsilon]"})," ","が狭まって階段を鋭く追従する一方、右の"," ",e.jsx(n,{tex:"\\lvert\\widetilde{w_\\varepsilon}(c+it)\\rvert"})," ","は周波数尺度 ",e.jsx(n,{tex:"T_{\\mathrm{eff}} = 1/\\varepsilon"})," ","付近まで ",e.jsx(n,{tex:"1/\\lvert c+it\\rvert"})," に寄り添った後に急落下します。"]})]})]})]})}const qe=`# 第<!--chnum:mollifiers-smoothed-primes-->23<!--/chnum-->章 軟化子と平滑化素数冪和——乗法的畳み込みと絶対収束ペロン表示

<!--ch:mellin-->[第22章](./ch22-mellin-transform-and-smoothing.md)<!--/ch-->で確立したメリン反転公式（<!--ref:mellin#thm-22-1|第{n}章 定理 {n}.1-->[第22章 定理 22.1](./ch22-mellin-transform-and-smoothing.md#thm-22-1)<!--/ref--> (2)）は、正の実軸上の重み関数$w(y)$を鉛直積分$\\frac{1}{2\\pi i}\\int_{(c)} \\widetilde{w}(s)y^{-s}\\,ds$で絶対収束のまま復元するために、基本帯領域内の$c$に対する$G_c(u) := w(e^u)e^{cu}$の$\\mathbb{R}$上の連続性・有界性と、メリン像の縦方向可積分性$\\int_{-\\infty}^\\infty \\lvert\\widetilde{w}(c + it)\\rvert\\,dt < \\infty$を仮定した。

この要件を具体的な素数冪の点で見直してみよう。たとえば<!--ref:prime-map#sec-3-1|第{n}章 §{n}.1-->[第3章 §3.1](./ch03-chebyshev-and-prime-error.md#sec-3-1)<!--/ref-->で調べた$x = 8 = 2^3$では、チェビシェフ関数$\\psi(x) = \\sum_{n \\le x}\\Lambda(n)$が$\\psi(8-) = \\log 420$から$\\psi(8) = \\log 840$へと$\\Lambda(8) = \\log 2$だけ垂直に跳ぶ。ここで$x$以下の素数冪だけを切り出そうとして生の階段重み$\\mathbf{1}_{(0, 1]}(n/x)$を用いれば、そのメリン像$\\frac{1}{s}$は縦方向に絶対可積分にならない。反対に、<!--ch:mellin-->[第22章](./ch22-mellin-transform-and-smoothing.md)<!--/ch-->末尾で試した指数重み$e^{-n/x}$は絶対収束をもたらすものの、$n > x$の素数冪まで無限に混ぜてしまう。

では、**有限な区間の外では恒等的に$0$でありながら実数全体で無限回微分可能な窓関数と対称軟化子**を初等関数からどう構成できるだろうか。そしてそれらで階段$\\psi(x)$を撫でた平滑化関数$\\psi_\\varepsilon(x)$は跳びの点で何に収束し、メリン変換$\\widetilde{w}(s)$にどれほど速い縦方向減衰を与えて平滑化素数冪和の絶対収束表示を導くのか。本章でこれらを順に証明しよう。

---

<a id="sec-23-1"></a>
## §23.1 コンパクト台バンプ関数と対称軟化子$\\rho_\\varepsilon$の構成

::: prereq
### チェビシェフ関数$\\psi(x)$ | <!--ref:prime-map#def-3-1|第{n}章 §{n}.1 定義 {n}.1-->[第3章 §3.1 定義 3.1](./ch03-chebyshev-and-prime-error.md#def-3-1)<!--/ref-->
素数冪$x = p^k$で$\\Lambda(p^k) = \\log p$の不連続な跳びを持つ階段関数$\\psi(x) = \\sum_{n \\le x}\\Lambda(n)$。
### メリン反転公式の成立条件 | <!--ref:mellin#thm-22-1|第{n}章 §{n}.2 定理 {n}.1-->[第22章 §22.2 定理 22.1](./ch22-mellin-transform-and-smoothing.md#thm-22-1)<!--/ref-->
基本帯領域内の$c$における$G_c(u) = w(e^u)e^{cu}$の連続・有界性と縦方向可積分性$\\int_{-\\infty}^\\infty \\lvert\\widetilde{w}(c + it)\\rvert\\,dt < \\infty$による$w$の鉛直積分復元（不連続な階段重みでは破綻するため、本節でコンパクト台$C^\\infty$級窓と軟化子を構成する）。
:::

階段関数$\\psi(x)$は素数冪の点$x = p^k$で不連続な跳びを持つ。しかし、このギザギザした関数を直接いじる代わりに、微小幅$\\varepsilon > 0$の滑らかな「ブラシ（軟化子）」で階段を優しく撫でてみよう。すると階段は無限回微分可能（$C^\\infty$級）な坂道へと変わり、しかも極限$\\varepsilon \\to 0+$をとれば、**元の関数が連続な場所では元の値へ、跳びの点では左右極限の平均$\\frac{1}{2}(F(x+) + F(x-))$へと収束する**。

まず、有限区間の外で恒等的に$0$でありながら実数全体で$C^\\infty$級になる関数を作る際、なぜ多項式の貼り合わせでは駄目なのかを2つの身近な例で確かめよう。
1. 放物線$1 - t^2$を$\\lvert t\\rvert \\ge 1$で$0$に切り落とした関数$f_1(t) := \\max(0,\\, 1 - t^2)$は$\\mathbb{R}$上で連続だが、$t = \\pm 1$における片側微分係数が$\\mp 2$と$0$に食い違うため、1階微分でたちまち折れてしまう。
2. それではと$t \\le 0$で$0$、$t > 0$で$t^3$を継いだ関数$f_2(t) := \\max(0, t)^3$を作ると、$t = 0$で2階導関数$f_2''(t) = 6\\max(0, t)$までは$0$で連続につながるが、$t = 0$における片側の3階微分係数（$f_2''$の左右の片側微分係数）が左側の$0$と右側の$6$に食い違うため、$t = 0$で3階微分できない（高次の$t^m$に取り替えても$t = 0$で片側の$m$階微分係数が$0$と$m!$に食い違い、$m$階微分できない）。

このようにべき関数の貼り合わせでは有限階で片側微分係数が食い違って境界点で微分できなくなるため、有限区間の外で$0$のまま$C^\\infty$級（無限回微分可能）な**バンプ関数**（bump function）と**軟化子**（mollifier）を作るには、境界点で全階の微分係数が$0$となって滑らかに接続できる非解析的な部品が必要になる<!--mn:mn-23-1-->。以下ではまず、$t > 0$で$e^{-1/t}$、$t \\le 0$で$0$と延長した基本切断関数$\\eta(t)$が端点$t = 0$で全階の導関数$\\eta^{(k)}(0) = 0$を持って$\\mathbb{R}$上$C^\\infty$級になることを示し、それを両端に組み合わせてコンパクト台の対称バンプ関数$\\beta(t) = \\eta(1 - t^2)$を構成する。

::: margin mn-23-1 | なぜ非解析関数が必要なのか | $C^\\infty$級（無限回微分可能）
各点の近傍で収束する局所べき級数で表される実解析関数$f$が区間$(-1, 0)$上で恒等的に$0$なら、すべての導関数が$0$となる集合$\\{x \\in \\mathbb{R} : \\forall k \\ge 0,\\ f^{(k)}(x) = 0\\}$は連続性より閉集合、局所べき級数展開より開集合であり、$\\mathbb{R}$の連結性から$f$は$\\mathbb{R}$全体で$0$になってしまいます——複素正則関数の一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）と同じ原理です。したがってコンパクト台を持つ非自明な滑らか関数は必ず**非解析的な$C^\\infty$級関数**でなければなりません。直後の<!--ref:mollifiers-smoothed-primes#lem-23-1|補題 {n}.1-->[補題 23.1](#lem-23-1)<!--/ref-->では、$t > 0$の$e^{-1/t}$を$t \\le 0$で$0$へ延長して$t = 0$で各階導関数がすべて$0$になる切断関数$\\eta(t)$（台は$[0, \\infty)$）を作り、そこから$\\beta(t) = \\eta(1 - t^2)$によってコンパクト台$[-1, 1]$の$C^\\infty$級バンプ関数を構成します。
:::

<a id="lem-23-1"></a>
> **補題 23.1（コンパクト台$C^\\infty$級バンプ関数と滑らかな台形窓の構成）**
> 関数$\\eta \\colon \\mathbb{R} \\to \\mathbb{R}$を
>
> $$
> \\eta(t) := \\begin{cases} e^{-1/t} & (t > 0), \\\\ 0 & (t \\le 0) \\end{cases}
> $$
>
> と定める。このとき以下が成り立つ：
>
> 1. **基本切断関数$\\eta$の$C^\\infty$性**
>    $\\eta \\in C^\\infty(\\mathbb{R})$であり、すべての$k \\in \\mathbb{Z}_{\\ge 0}$に対して$\\eta^{(k)}(0) = 0$、および$t > 0$上で$\\eta^{(k)}(t) = P_k(1/t)e^{-1/t}$と表される（ただし$P_k$は高々$2k$次の多項式）。
> 2. **対称バンプ関数$\\rho$と単位元軟化子**
>    $\\beta(t) := \\eta(1 - t^2)$とおくと、$\\beta \\in C_c^\\infty(\\mathbb{R})$は$[-1, 1]$に台を持ち、$(-1, 1)$上で厳密に正かつ偶関数である。正規化定数$I_\\beta := \\int_{-1}^1 \\beta(u)\\,du > 0$を用いて
>
>    $$
>    \\begin{aligned}
>    \\rho(u) &:= \\frac{\\beta(u)}{I_\\beta}, \\\\
>    \\rho_\\varepsilon(u) &:= \\frac{1}{\\varepsilon}\\rho\\!\\left(\\frac{u}{\\varepsilon}\\right)
>    \\quad (\\varepsilon > 0)
>    \\end{aligned}
>    $$
>
>    とおくと、各$\\rho_\\varepsilon \\in C_c^\\infty(\\mathbb{R})$は$\\rho_\\varepsilon \\ge 0$、$\\rho_\\varepsilon(-u) = \\rho_\\varepsilon(u)$、台$\\operatorname{supp}(\\rho_\\varepsilon) = [-\\varepsilon, \\varepsilon]$、および$\\int_{-\\infty}^\\infty \\rho_\\varepsilon(u)\\,du = 1$を満たす。
> 3. **滑らかな階段・台形窓関数**
>    $S(t) := \\frac{\\eta(t)}{\\eta(t) + \\eta(1 - t)}$（$t \\in \\mathbb{R}$）とおくと、$S \\in C^\\infty(\\mathbb{R})$は$t \\le 0$で$0$、$t \\ge 1$で$1$、$0 < t < 1$で狭義単調増加（$S'(t) > 0$）であり、任意の$0 < a < b < c < d$に対して
>
>    $$
>    W(x) := S\\!\\left(\\frac{x - a}{b - a}\\right) S\\!\\left(\\frac{d - x}{d - c}\\right)
>    $$
>
>    は$W \\in C_c^\\infty((0, \\infty))$かつ$0 \\le W \\le 1$、$\\operatorname{supp}(W) \\subset [a, d]$、および平頂$[b, c]$上で$W(x) = 1$を満たす。

**証明.** **(1)** まず$t < 0$上で$\\eta(t) \\equiv 0$ゆえ任意の$k \\ge 0$で$\\eta^{(k)}(t) = 0$である。$t > 0$上での$\\eta^{(k)}(t) = P_k(1/t)e^{-1/t}$（$\\deg P_k \\le 2k$）を$k \\ge 0$に関する帰納法で示す。$k = 0$では$P_0(z) \\equiv 1$で成り立つ。$k$で成り立つと仮定して微分すると、

$$
\\begin{aligned}
\\eta^{(k + 1)}(t)
&= \\left(-t^{-2} P_k'\\!\\left(\\frac{1}{t}\\right) + t^{-2} P_k\\!\\left(\\frac{1}{t}\\right)\\right) e^{-1/t} \\\\
&= P_{k+1}\\!\\left(\\frac{1}{t}\\right) e^{-1/t}
\\end{aligned}
$$

ただし$P_{k+1}(z) := z^2(P_k(z) - P_k'(z))$は多項式で$\\deg P_{k+1} \\le 2 + 2k = 2(k + 1)$を満たす。

次に$t = 0$における各階導関数の連続性と値$\\eta^{(k)}(0) = 0$を帰納法で示す。任意の整数$m \\ge 0$に対して、指数関数のべき級数$e^{y} > \\frac{y^{m+1}}{(m+1)!}$（$y > 0$）へ$y = 1/t > 0$を代入すれば、$0 < t^{-m}e^{-1/t} < (m + 1)!\\,t \\xrightarrow{t \\to 0+} 0$であるから、任意の多項式$P$について$\\lim_{t \\to 0+} P(1/t)e^{-1/t} = 0$が成り立つ。$k = 0$のとき$\\lim_{t\\to 0+}\\eta(t) = 0 = \\eta(0) = \\lim_{t\\to 0-}\\eta(t)$ゆえ$\\eta$は$\\mathbb{R}$上連続。ある$k \\ge 0$で$\\eta^{(k)}$が$\\mathbb{R}$上存在して連続かつ$\\eta^{(k)}(0) = 0$と仮定すると、$h < 0$での差分商は$\\frac{\\eta^{(k)}(h) - 0}{h} = 0$、また$h > 0$での差分商は

$$
\\frac{\\eta^{(k)}(h) - 0}{h}
= \\frac{1}{h} P_k\\!\\left(\\frac{1}{h}\\right) e^{-1/h} \\xrightarrow{h \\to 0+} 0
$$

となるため、$\\eta^{(k+1)}(0)$が存在して$0$に等しく、さらに$\\lim_{t \\to 0+}\\eta^{(k+1)}(t) = \\lim_{t\\to 0+} P_{k+1}(1/t)e^{-1/t} = 0 = \\lim_{t\\to 0-}\\eta^{(k+1)}(t)$より$\\eta^{(k+1)}$も$\\mathbb{R}$上連続である。よって$\\eta \\in C^\\infty(\\mathbb{R})$が完全に証明された。

**(2)** 多項式$1 - t^2$と$\\eta \\in C^\\infty(\\mathbb{R})$の合成$\\beta(t) = \\eta(1 - t^2)$は連鎖律より$C^\\infty(\\mathbb{R})$に属し、$\\beta(-t) = \\beta(t)$かつ$\\beta(t) > 0 \\iff 1 - t^2 > 0 \\iff t \\in (-1, 1)$ゆえ、台$\\operatorname{supp}(\\beta) := \\overline{\\{t \\in \\mathbb{R} : \\beta(t) \\ne 0\\}} = [-1, 1]$を持つコンパクト台$C^\\infty$級関数である。とくに$I_\\beta = \\int_{-1}^1 \\beta(u)\\,du > 0$であり、$\\rho_\\varepsilon(u) = \\frac{1}{\\varepsilon}\\rho(u/\\varepsilon)$は変数変換$v = u/\\varepsilon$により$\\int_{-\\infty}^\\infty \\rho_\\varepsilon(u)\\,du = \\int_{-1}^1 \\rho(v)\\,dv = 1$および$\\operatorname{supp}(\\rho_\\varepsilon) = [-\\varepsilon, \\varepsilon]$を満たす。

**(3)** すべての$t \\in \\mathbb{R}$に対して$t > 0$か$1 - t > 0$の少なくとも一方が成り立ち、かつ$\\eta \\ge 0$であるから、分母$\\eta(t) + \\eta(1 - t)$は$\\mathbb{R}$全体で厳密に正である。したがって商$S(t) = \\frac{\\eta(t)}{\\eta(t) + \\eta(1 - t)}$は$C^\\infty(\\mathbb{R})$に属する。$t \\le 0$で$\\eta(t) = 0$より$S(t) = 0$、$t \\ge 1$で$\\eta(1 - t) = 0$より$S(t) = 1$、また$0 < t < 1$では$\\eta'(t) > 0,\\ \\eta'(1 - t) > 0$ゆえ

$$
S'(t)
= \\frac{\\eta'(t)\\eta(1 - t) + \\eta(t)\\eta'(1 - t)}{\\bigl(\\eta(t) + \\eta(1 - t)\\bigr)^2}
> 0
$$

となって狭義単調増加である。よって$W(x)$は2つの$C^\\infty$級非負関数の積として$C^\\infty(\\mathbb{R})$に属し、$x \\le a$または$x \\ge d$で$W(x) = 0$（ゆえに$\\operatorname{supp}(W) \\subset [a, d] \\subset (0, \\infty)$）、$b \\le x \\le c$で両因子とも$1$ゆえ$W(x) = 1$となる。$\\blacksquare$

---

<a id="sec-23-2"></a>
## §23.2 乗法的畳み込みによる階段関数の平滑化と中点収束

::: prereq
### チェビシェフ関数$\\psi(x)$ | <!--ref:prime-map#def-3-1|第{n}章 §{n}.1 定義 {n}.1-->[第3章 §3.1 定義 3.1](./ch03-chebyshev-and-prime-error.md#def-3-1)<!--/ref-->
素数冪の対数重みによる右連続な階段関数$\\psi(x) = \\sum_{n \\le x}\\Lambda(n)$。
### 区分的連続関数と広義リーマン積分 | <!--ref:improper-integrals-fubini#def-18-1|第{n}章 §{n}.1 定義 {n}.1-->[第18章 §18.1 定義 18.1](./ch18-improper-integrals-and-fubini.md#def-18-1)<!--/ref-->
局所区分的連続関数族$\\mathrm{PC}_{\\mathrm{loc}}((0, \\infty))$とそのリーマン積分可能性。
### 対称バンプ関数と単位元軟化子 | <!--ref:mollifiers-smoothed-primes#lem-23-1|§{n}.1 補題 {n}.1-->[§23.1 補題 23.1](#lem-23-1)<!--/ref-->
台$[-\\varepsilon, \\varepsilon]$を持つ非負偶関数$\\rho_\\varepsilon \\in C_c^\\infty(\\mathbb{R})$（$\\int_{-\\varepsilon}^\\varepsilon \\rho_\\varepsilon(u)\\,du = 1$）。
:::

いま得た対称軟化子$\\rho_\\varepsilon$を使って、今度はチェビシェフ関数$\\psi(x)$や一般の区分的連続関数$F \\colon (0, \\infty) \\to \\mathbb{C}$を「対数スケール$u = \\log x$で畳み込んで」滑らかに撫でてみよう。具体的には、**乗法的畳み込み**（multiplicative convolution）

$$
\\begin{aligned}
(F *_\\times \\widetilde{K}_\\varepsilon)(x)
&:= \\int_{-\\infty}^{\\infty} F(x e^{-u})\\,\\rho_\\varepsilon(u)\\,du \\\\
&= \\int_0^\\infty F\\!\\left(\\frac{x}{y}\\right) \\rho_\\varepsilon(\\log y)\\,\\frac{dy}{y}
\\end{aligned}
$$

を定義する（<!--ref:mollifiers-smoothed-primes#lem-23-1|補題 {n}.1-->[補題 23.1](#lem-23-1)<!--/ref-->の対称軟化子$\\rho_\\varepsilon$を対数変数へ載せた核$\\widetilde{K}_\\varepsilon(y) := \\rho_\\varepsilon(\\log y)$であり、$y \\in [e^{-\\varepsilon}, e^\\varepsilon]$以外に台を持たない）。驚くべきことに、$F$がどれほどギザギザな階段関数であっても、この乗法的軟化子を施した瞬間に$F *_\\times \\widetilde{K}_\\varepsilon$は無限回微分可能になり、しかも**跳びの点では自動的に中点規約$\\frac{1}{2}(F(x_0+) + F(x_0-))$へ収束する**。

<a id="thm-23-1"></a>
> **定理 23.1（乗法的対称軟化子の滑らかさ・一様収束と中点収束）**
> 関数$F \\colon (0, \\infty) \\to \\mathbb{C}$が任意の有界閉区間$[a, b] \\subset (0, \\infty)$上で区分的連続（$F \\in \\mathrm{PC}_{\\mathrm{loc}}((0, \\infty))$）であるとする。<!--ref:mollifiers-smoothed-primes#lem-23-1|補題 {n}.1-->[補題 23.1](#lem-23-1)<!--/ref--> (2) の対称軟化子$\\rho_\\varepsilon$（$\\varepsilon > 0$）を用いて、すべての$x > 0$に対して
>
> $$
> \\begin{aligned}
> F_\\varepsilon(x)
> &:= \\int_{-\\infty}^{\\infty} F(x e^{-u})\\,\\rho_\\varepsilon(u)\\,du \\\\
> &= \\int_{-\\varepsilon}^{\\varepsilon} F(x e^{-u})\\,\\rho_\\varepsilon(u)\\,du
> \\end{aligned}
> $$
>
> と定める。このとき以下が成り立つ：
>
> 1. **無限回微分可能性（滑らかさ）**
>    任意の$\\varepsilon > 0$に対して$F_\\varepsilon \\in C^\\infty((0, \\infty))$であり、任意の$k \\in \\mathbb{Z}_{\\ge 0}$について
>
>    $$
>    \\begin{aligned}
>    \\left(x\\frac{d}{dx}\\right)^k F_\\varepsilon(x)
>    &= \\int_{-\\varepsilon}^{\\varepsilon} F(x e^{-u})\\,\\rho_\\varepsilon^{(k)}(u)\\,du \\\\
>    &= \\int_0^\\infty F(t)\\,\\left(\\frac{d}{du}\\right)^k\\!\\left.\\rho_\\varepsilon(u)\\right\\rvert_{u = \\log(x/t)}\\,\\frac{dt}{t}
>    \\end{aligned}
>    $$
>
>    が成り立つ。とくに$0 < x < 2$で$F(x) = 0$（たとえば$F = \\psi$）ならば、$0 < x < 2 e^{-\\varepsilon}$で$F_\\varepsilon(x) = 0$である。
> 2. **連続区間上の一様収束**
>    $F$が開区間$I \\subset (0, \\infty)$上で連続ならば、任意の有界閉区間$[a, b] \\subset I$上で$\\varepsilon \\to 0+$のとき
>
>    $$
>    \\sup_{x \\in [a, b]} \\bigl\\lvert F_\\varepsilon(x) - F(x)\\bigr\\rvert
>    \\xrightarrow{\\varepsilon \\to 0+} 0
>    $$
>
>    と一様収束する。
> 3. **跳びの点における中点収束**
>    任意の点$x_0 \\in (0, \\infty)$において、片側極限$F(x_0+) := \\lim_{x \\to x_0+} F(x)$と$F(x_0-) := \\lim_{x \\to x_0-} F(x)$が存在するため（$F \\in \\mathrm{PC}_{\\mathrm{loc}}((0, \\infty))$より保証される）、$\\varepsilon \\to 0+$のとき必ず中点値へ収束する：
>
>    $$
>    \\lim_{\\varepsilon \\to 0+} F_\\varepsilon(x_0)
>    = \\frac{F(x_0+) + F(x_0-)}{2}.
>    $$

**証明.** **(1)** 変数変換$v = \\log x - u$（すなわち$t = x e^{-u} = e^v,\\ u = \\log x - v,\\ du = -dv$。積分区間の上下が反転して符号が相殺する）を行うと、

$$
\\begin{aligned}
F_\\varepsilon(x)
&= \\int_{-\\infty}^{\\infty} F(e^v)\\,\\rho_\\varepsilon(\\log x - v)\\,dv \\\\
&= \\int_{\\log x - \\varepsilon}^{\\log x + \\varepsilon} F(e^v)\\,\\rho_\\varepsilon(\\log x - v)\\,dv.
\\end{aligned}
$$

まず任意のコンパクト区間$[a, b] \\subset (0, \\infty)$を固定すると、$x \\in [a, b]$に対して$\\log x - v \\in [-\\varepsilon, \\varepsilon]$の外では$\\rho_\\varepsilon(\\log x - v) \\equiv 0$となるため、積分範囲は固定された有界閉区間$J := [\\log a - \\varepsilon, \\log b + \\varepsilon]$に完全に収まる。$v \\in J$上で$v \\mapsto F(e^v)$は区分的連続ゆえ有界（$M := \\sup_{v \\in J}\\lvert F(e^v)\\rvert < \\infty$）である<!--mn:mn-23-2-->。

::: margin mn-23-2 | 一様テイラー余項の威力 | 積分範囲は固定された有界閉区間$J := [\\log a - \\varepsilon, \\log b + \\varepsilon]$に完全に収まる
ここでは区間$J$が有限閉区間であり、かつ軟化子$\\rho_\\varepsilon$の2階導関数が有界（$\\sup\\lvert\\rho_\\varepsilon''\\rvert < \\infty$）であるため、広義積分でもルベーグ優収束定理も使わずに、初等的な不等式だけで差分商の極限と積分の交換が一撃で正当化されます。
:::

ここで$G_\\varepsilon(w) := F_\\varepsilon(e^w) = \\int_{-\\infty}^\\infty F(e^v)\\rho_\\varepsilon(w - v)\\,dv$（$w \\in \\mathbb{R}$）とおくと、$w \\in (\\log a, \\log b)$では$G_\\varepsilon(w) = \\int_J F(e^v)\\rho_\\varepsilon(w - v)\\,dv$と表せる。任意の$w_0 \\in (\\log a, \\log b)$と$w_0 + h \\in (\\log a, \\log b)$（$h \\ne 0$）に対する差分商を考えると、$\\rho_\\varepsilon \\in C_c^\\infty(\\mathbb{R})$より平均値の定理から

$$
\\begin{aligned}
&\\left\\lvert \\frac{\\rho_\\varepsilon(w_0 + h - v) - \\rho_\\varepsilon(w_0 - v)}{h} - \\rho_\\varepsilon'(w_0 - v)\\right\\rvert \\\\
&\\quad \\le \\lvert h\\rvert \\cdot \\sup_{y \\in \\mathbb{R}} \\lvert \\rho_\\varepsilon''(y)\\rvert
\\end{aligned}
$$

が$v \\in J$に関して一様に成り立つ。したがって

$$
\\begin{aligned}
&\\left\\lvert \\frac{G_\\varepsilon(w_0 + h) - G_\\varepsilon(w_0)}{h} - \\int_J F(e^v)\\rho_\\varepsilon'(w_0 - v)\\,dv\\right\\rvert \\\\
&\\quad \\le M \\lvert J\\rvert \\sup_{y\\in\\mathbb{R}}\\lvert\\rho_\\varepsilon''(y)\\rvert \\cdot \\lvert h\\rvert \\\\
&\\quad \\xrightarrow{h \\to 0} 0
\\end{aligned}
$$

となり、$G_\\varepsilon'(w) = \\int_J F(e^v)\\rho_\\varepsilon'(w - v)\\,dv = \\int_{w - \\varepsilon}^{w + \\varepsilon} F(e^v)\\rho_\\varepsilon'(w - v)\\,dv$がすべての$w \\in (\\log a, \\log b)$で成立する。まったく同じ議論を$\\rho_\\varepsilon', \\rho_\\varepsilon'', \\dots$に帰納的に繰り返せば、固定した区間$(\\log a, \\log b)$上で$G_\\varepsilon \\in C^\\infty((\\log a, \\log b))$かつすべての$k \\in \\mathbb{Z}_{\\ge 0}$で$G_\\varepsilon^{(k)}(w) = \\int_J F(e^v)\\rho_\\varepsilon^{(k)}(w - v)\\,dv = \\int_{w - \\varepsilon}^{w + \\varepsilon} F(e^v)\\rho_\\varepsilon^{(k)}(w - v)\\,dv$が成り立つ。$[a, b] \\subset (0, \\infty)$は任意ゆえ、$G_\\varepsilon \\in C^\\infty(\\mathbb{R})$かつ$G_\\varepsilon^{(k)}(w) = \\int_{w - \\varepsilon}^{w + \\varepsilon} F(e^v)\\rho_\\varepsilon^{(k)}(w - v)\\,dv$がすべての$w \\in \\mathbb{R}$で成立する。$w = \\log x$に関する微分は$\\frac{d}{dw} = x\\frac{d}{dx}$であるから、$F_\\varepsilon(x) = G_\\varepsilon(\\log x) \\in C^\\infty((0, \\infty))$かつ

$$
\\left(x\\frac{d}{dx}\\right)^k F_\\varepsilon(x)
= \\int_{-\\varepsilon}^{\\varepsilon} F(x e^{-u})\\,\\rho_\\varepsilon^{(k)}(u)\\,du
$$

を得る（$u = \\log x - v$へ戻し、$t = e^v$で書き直せば第2の等式にもなる）。さらに$0 < x < 2 e^{-\\varepsilon}$かつ$u \\in [-\\varepsilon, \\varepsilon]$のとき$0 < x e^{-u} < 2 e^{-\\varepsilon} e^{\\varepsilon} = 2$ゆえ、$0 < t < 2$で$F(t) = 0$なら$0 < x < 2 e^{-\\varepsilon}$で$F_\\varepsilon(x) = 0$である。

**(2)** $[a, b] \\subset I$を固定する。$I$は開区間なので$\\delta_0 > 0$を十分小さく選べば、閉区間$K := [a e^{-\\delta_0}, b e^{\\delta_0}] \\subset I$とできる。$F$はコンパクト区間$K$上で連続ゆえ一様連続である。よって任意の$\\eta > 0$に対し、まずある$\\gamma > 0$が存在して、$t_1, t_2 \\in K$が$\\lvert t_1 - t_2\\rvert < \\gamma$を満たせば$\\lvert F(t_1) - F(t_2)\\rvert < \\eta$となる。次に$\\delta \\in (0, \\delta_0]$を$b(e^\\delta - 1) < \\gamma$となるように選ぶ。任意の$x \\in [a, b]$と$\\lvert u\\rvert \\le \\delta$に対して$x,\\, x e^{-u} \\in K$かつ$\\lvert x e^{-u} - x\\rvert \\le b\\max(e^\\delta - 1,\\, 1 - e^{-\\delta}) = b(e^\\delta - 1) < \\gamma$が成り立つため、$\\lvert F(x e^{-u}) - F(x)\\rvert < \\eta$がすべての$x \\in [a, b]$と$\\lvert u\\rvert \\le \\delta$で成り立つ。このとき$0 < \\varepsilon \\le \\delta$に対し、$\\rho_\\varepsilon \\ge 0$かつ$\\int_{-\\varepsilon}^\\varepsilon \\rho_\\varepsilon(u)\\,du = 1$を用いれば、すべての$x \\in [a, b]$で

$$
\\begin{aligned}
\\bigl\\lvert F_\\varepsilon(x) - F(x)\\bigr\\rvert
&= \\left\\lvert \\int_{-\\varepsilon}^{\\varepsilon} \\bigl(F(x e^{-u}) - F(x)\\bigr)\\rho_\\varepsilon(u)\\,du\\right\\rvert \\\\
&\\le \\int_{-\\varepsilon}^{\\varepsilon} \\eta\\,\\rho_\\varepsilon(u)\\,du \\\\
&= \\eta
\\end{aligned}
$$

となり、一様収束が示された。

**(3)** 点$x_0 > 0$を固定し、$A := \\frac{1}{2}(F(x_0+) + F(x_0-))$とおく。軟化子$\\rho_\\varepsilon$は偶関数（$\\rho_\\varepsilon(-u) = \\rho_\\varepsilon(u)$）かつ非負で$\\int_{-\\varepsilon}^\\varepsilon \\rho_\\varepsilon(u)\\,du = 1$であるから、片側積分はちょうど半分ずつ

$$
\\int_{-\\varepsilon}^{0} \\rho_\\varepsilon(u)\\,du
= \\int_{0}^{\\varepsilon} \\rho_\\varepsilon(u)\\,du
= \\frac{1}{2}
$$

になる！ したがって$u \\in (0, \\varepsilon]$の区間で$x_0 e^{-u} < x_0$（左極限側$F(x_0-)$）、$u \\in [-\\varepsilon, 0)$の区間で$x_0 e^{-u} > x_0$（右極限側$F(x_0+)$）となることに注目し、積分を$0$の前後で2つに分けて$u \\mapsto -u$と折り返せば、

$$
\\begin{aligned}
F_\\varepsilon(x_0) - A
&= \\int_{0}^{\\varepsilon} \\bigl(F(x_0 e^{-u}) - F(x_0-)\\bigr)\\rho_\\varepsilon(u)\\,du \\\\
&\\quad + \\int_{0}^{\\varepsilon} \\bigl(F(x_0 e^{u}) - F(x_0+)\\bigr)\\rho_\\varepsilon(u)\\,du
\\end{aligned}
$$

と表せる（高々$1$点$u = 0$の値は積分値に影響しない）。$F(x_0\\pm)$の存在より、任意の$\\eta > 0$に対して$\\delta > 0$を十分小さくとれば、$0 < u \\le \\delta$のとき$\\lvert F(x_0 e^{-u}) - F(x_0-)\\rvert < \\eta$かつ$\\lvert F(x_0 e^{u}) - F(x_0+)\\rvert < \\eta$が成り立つ。よって$0 < \\varepsilon \\le \\delta$に対して

$$
\\begin{aligned}
\\bigl\\lvert F_\\varepsilon(x_0) - A\\bigr\\rvert
&\\le \\eta\\int_0^\\varepsilon \\rho_\\varepsilon(u)\\,du + \\eta\\int_0^\\varepsilon \\rho_\\varepsilon(u)\\,du \\\\
&= \\frac{\\eta}{2} + \\frac{\\eta}{2}
= \\eta
\\end{aligned}
$$

となるため、$\\lim_{\\varepsilon \\to 0+} F_\\varepsilon(x_0) = \\frac{1}{2}(F(x_0+) + F(x_0-))$が証明された。$\\blacksquare$

<!--ref:mollifiers-smoothed-primes#thm-23-1|定理 {n}.1-->[定理 23.1](#thm-23-1)<!--/ref--> (3) は、素数分布で標準的に用いる**中点正規化**

$$
\\psi_0(x) := \\frac{\\psi(x+) + \\psi(x-)}{2} = \\sum'_{n \\le x} \\Lambda(n)
$$

が単なる記号の約束ではなく、**対称な滑らか極限として解析的に必然の選択である**ことを物語っている（ここで$\\sum'_{n \\le x}$は$x \\in \\mathbb{N}$のときだけ$n = x$の項に$\\frac{1}{2}$を掛ける和を表す）。実際、これは加法側で扱った<!--ch:fourier-->[第20章](./ch20-fourier-transform-and-inversion.md)<!--/ch-->のガウス近似単位元（<!--ref:fourier#lem-20-1|補題 {n}.1-->[補題 20.1](./ch20-fourier-transform-and-inversion.md#lem-20-1)<!--/ref--> (3)）や、<!--ch:poisson-theta-->[第21章](./ch21-fourier-series-poisson-and-theta.md)<!--/ch-->のディリクレ＝ジョルダンの定理（<!--ref:poisson-theta#thm-21-1|定理 {n}.1-->[定理 21.1](./ch21-fourier-series-poisson-and-theta.md#thm-21-1)<!--/ref--> (1)）における中点収束とちょうど乗法側で対をなす事実である。

章頭で挙げた$x = 8 = 2^3$の例で具体的に検算してみよう。積分の窓$[8 e^{-\\varepsilon},\\, 8 e^{\\varepsilon}]$が隣の素数冪である$7$と$9 = 3^2$を含まない幅——すなわち$8 e^{-\\varepsilon} > 7$かつ$8 e^{\\varepsilon} < 9$ゆえ$0 < \\varepsilon < \\log(9/8) \\approx 0.1178$、たとえば$\\varepsilon = 0.05$や$\\varepsilon = 0.01$——になると、$u \\in (0, \\varepsilon]$では$8 e^{-u} \\in [8 e^{-\\varepsilon}, 8) \\subset (7, 8)$より$\\psi(8 e^{-u}) = \\log 420$、$u \\in [-\\varepsilon, 0)$では$8 e^{-u} \\in (8, 8 e^{\\varepsilon}] \\subset (8, 9)$より$\\psi(8 e^{-u}) = \\log 840 = \\log 420 + \\log 2$とそれぞれ定数になる。したがって$\\int_{-\\varepsilon}^0 \\rho_\\varepsilon(u)\\,du = \\int_0^\\varepsilon \\rho_\\varepsilon(u)\\,du = \\frac{1}{2}$より、有限の$\\varepsilon$のままですでに

$$
\\psi_\\varepsilon(8)
= \\frac{1}{2}\\log 420 + \\frac{1}{2}\\log 840
= \\log 420 + \\frac{1}{2}\\log 2
= \\psi_0(8) \\approx 6.3868
$$

が厳密に成り立つ。これに対して幅が広い$\\varepsilon = 0.15$では窓が約$[6.886,\\, 9.295]$に広がって$7$や$9$の跳びが混入するため、$\\psi_{0.15}(8)$は$\\psi_0(8)$からわずかにずれる（この違いは§23.4の対話型図解23.1で直接確かめられる）。

---

<a id="sec-23-3"></a>
## §23.3 平滑化素数和と絶対収束ペロン表示

::: prereq
### 無限級数と広義リーマン積分の項別積分交換 | <!--ref:improper-integrals-fubini#cor-18-1|第{n}章 §{n}.3 系 {n}.1-->[第18章 §18.3 系 18.1](./ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->
重み$a_n$と関数$K(n, t)$に対する和と広義積分の順序交換。
### $\\operatorname{Re}(s) > 1$における$\\zeta'/\\zeta$のディリクレ級数 | <!--ref:identity-continuation#thm-8-5|第{n}章 §{n}.4 定理 {n}.5-->[第8章 §8.4 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->
$\\operatorname{Re}(s) > 1$上の絶対収束表示$-\\frac{\\zeta'(s)}{\\zeta(s)} = \\sum_{n=1}^\\infty \\frac{\\Lambda(n)}{n^s}$。
### メリン変換と反転公式 | <!--ref:mellin#thm-22-1|第{n}章 §{n}.2 定理 {n}.1-->[第22章 §22.2 定理 22.1](./ch22-mellin-transform-and-smoothing.md#thm-22-1)<!--/ref-->
基本帯領域での正則性とメリン反転公式$w(y) = \\frac{1}{2\\pi i}\\int_{(c)} \\widetilde{w}(s)y^{-s}\\,ds$。
### 乗法的対称軟化子による平滑化 | <!--ref:mollifiers-smoothed-primes#thm-23-1|§{n}.2 定理 {n}.1-->[§23.2 定理 23.1](#thm-23-1)<!--/ref-->
平滑化チェビシェフ関数$\\psi_\\varepsilon(x) = (\\psi *_\\times \\widetilde{K}_\\varepsilon)(x)$の定義と性質。
:::

いよいよ本章のクライマックスである。滑らかなコンパクト台関数$w \\in C_c^\\infty((0, \\infty))$を用意したとき、なぜそのメリン変換$\\widetilde{w}(s)$が全複素平面の整関数になり、縦軸方向にどれほど速く減衰するのか、そしてなぜそのおかげで「平滑化素数和」が一点の収束問題も起こさずに絶対収束ペロン積分として書き表されるのかを証明しよう。

実は鍵となるのは、対数スケールでの微分作用素

$$
\\theta_x := x\\frac{d}{dx}
$$

（**オイラー作用素**または対数微分作用素と呼ばれる）に関する**部分積分公式**である！ なぜ通常の$\\frac{d}{dx}$ではなく$x\\frac{d}{dx}$を使うのか？ それは$w(x)x^{s-1}\\,dx = w(x)x^s\\,\\frac{dx}{x}$の核$x^s$が$\\frac{d}{dx}$の固有関数ではなく$x\\frac{d}{dx}(x^s) = s\\,x^s$という**固有値$s$を持つ固有関数**だからにほかならない。

<a id="thm-23-2"></a>
> **定理 23.2（コンパクト台滑らか窓のメリン急減衰と平滑化素数和の絶対収束ペロン表示）**
> 窓関数$w \\in C_c^\\infty((0, \\infty))$が区間$[a, b] \\subset (0, \\infty)$（$0 < a < b < \\infty$）内に台を持つとする。
>
> 1. **整関数性と任意のべきより速い鉛直急減衰**
>    $\\widetilde{w}(s) = \\int_0^\\infty w(x)x^{s - 1}\\,dx$は全平面$\\mathbb{C}$上の**整関数**である。また$\\theta_x := x\\frac{d}{dx}$とおくとき、任意の$N \\in \\mathbb{Z}_{\\ge 0}$とすべての$s \\in \\mathbb{C}$に対して部分積分恒等式
>
>    $$
>    \\begin{aligned}
>    s^N \\widetilde{w}(s)
>    &= (-1)^N \\widetilde{(\\theta_x^N w)}(s) \\\\
>    &= (-1)^N \\int_a^b (\\theta_x^N w)(x)\\,x^{s - 1}\\,dx
>    \\end{aligned}
>    $$
>
>    が成り立つ。したがって任意の有界閉帯領域$c_1 \\le \\operatorname{Re}(s) \\le c_2$と任意の$N \\in \\mathbb{Z}_{\\ge 0}$に対して、$w, N, c_1, c_2$のみに依存する定数$C_{w, N, c_1, c_2} > 0$が存在し、すべての$s = \\sigma + it$（$c_1 \\le \\sigma \\le c_2$）に対して
>
>    $$
>    \\bigl\\lvert \\widetilde{w}(\\sigma + it)\\bigr\\rvert
>    \\le \\frac{C_{w, N, c_1, c_2}}{(1 + \\lvert t\\rvert)^N}
>    $$
>
>    （すなわち$\\widetilde{w}(\\sigma + it) \\ll_{w, N, c_1, c_2} (1 + \\lvert t\\rvert)^{-N}$）が成り立つ。
> 2. **一般ディリクレ級数に対する平滑化ペロン表示**
>    数列$(a_n)_{n \\ge 1}$のディリクレ級数$F(s) := \\sum_{n=1}^\\infty a_n n^{-s}$がある実数$\\sigma_a$に対して$\\operatorname{Re}(s) > \\sigma_a$で絶対収束すると仮定する。このとき任意の$c > \\sigma_a$と任意の$x > 0$に対して、次の**平滑化ペロン表示**が絶対収束積分として成り立つ：
>
>    $$
>    \\sum_{n = 1}^{\\infty} a_n\\,w\\!\\left(\\frac{n}{x}\\right)
>    = \\frac{1}{2\\pi i}\\int_{(c)} F(s)\\,\\widetilde{w}(s)\\,x^s\\,ds
>    $$
>
>    （左辺は$n \\in [a x, b x]$に含まれる有限和であり、右辺の積分は$\\int_{-\\infty}^\\infty \\lvert F(c + it)\\widetilde{w}(c + it)x^c\\rvert\\,dt < \\infty$として絶対収束する）。
> 3. **平滑化素数冪和の絶対収束表示**
>    とくに$a_n = \\Lambda(n)$（<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->より$\\sigma_a = 1$）にとれば、任意の$c > 1$と任意の$x > 0$に対して
>
>    $$
>    \\sum_{n = 2}^{\\infty} \\Lambda(n)\\,w\\!\\left(\\frac{n}{x}\\right)
>    = \\frac{1}{2\\pi i}\\int_{(c)} \\left(-\\frac{\\zeta'(s)}{\\zeta(s)}\\right)\\widetilde{w}(s)\\,x^s\\,ds
>    $$
>
>    が成り立つ。また<!--ref:mollifiers-smoothed-primes#thm-23-1|定理 {n}.1-->[定理 23.1](#thm-23-1)<!--/ref-->の軟化子による平滑化チェビシェフ関数$\\psi_\\varepsilon(x) := (\\psi *_\\times \\widetilde{K}_\\varepsilon)(x)$（ただし$x > 0,\\ \\varepsilon > 0$）に対しても、同じ線積分公式が重み$w_\\varepsilon(y) := \\int_{-\\varepsilon}^\\varepsilon \\mathbf{1}_{(0, 1]}(y e^u)\\rho_\\varepsilon(u)\\,du = \\int_{-\\infty}^{-\\log y}\\rho_\\varepsilon(u)\\,du$を用いて成り立つ（ただし$\\operatorname{Re}(s) > 0$で$\\widetilde{w_\\varepsilon}(s) = \\frac{1}{s}\\int_{-\\varepsilon}^\\varepsilon \\rho_\\varepsilon(u)e^{su}\\,du$が成り立ち、任意の$0 < c_1 \\le \\sigma \\le c_2$と$N \\in \\mathbb{Z}_{\\ge 0}$に対し$\\lvert\\widetilde{w_\\varepsilon}(\\sigma + it)\\rvert \\ll_{\\varepsilon, N, c_1, c_2} (1 + \\lvert t\\rvert)^{-N}$と急減衰する）。

**証明.** **(1)** $\\operatorname{supp}(w) \\subset [a, b] \\subset (0, \\infty)$であるから、すべての$c \\in \\mathbb{R}$に対して$\\int_0^\\infty \\lvert w(x)\\rvert x^{c-1}\\,dx = \\int_a^b \\lvert w(x)\\rvert x^{c-1}\\,dx < \\infty$が成り立ち、基本帯領域は$(-\\infty, +\\infty)$、すなわち$\\mathbb{C}$全体となる。よって<!--ref:mellin#thm-22-1|第{n}章 定理 {n}.1-->[第22章 定理 22.1](./ch22-mellin-transform-and-smoothing.md#thm-22-1)<!--/ref--> (1) より$\\widetilde{w}(s)$は整関数である。

次に任意の$N \\in \\mathbb{Z}_{\\ge 0}$について部分積分公式$s^N \\widetilde{w}(s) = (-1)^N \\widetilde{(\\theta_x^N w)}(s)$を帰納法で示す。$N = 0$では両辺$\\widetilde{w}(s)$で自明。$N = 1$のとき、$w$はコンパクト台$[a, b]$上で$C^\\infty$級ゆえ$[a/2, 2b]$上で有界区間端$a/2, 2b$において$w(a/2) = w(2b) = 0$である。任意の$s \\in \\mathbb{C}$に対して部分積分を行えば、

$$
\\begin{aligned}
s\\,\\widetilde{w}(s)
&= \\int_{a/2}^{2b} w(x)\\,\\frac{d}{dx}\\bigl(x^s\\bigr)\\,dx \\\\
&= \\Bigl[w(x)x^s\\Bigr]_{a/2}^{2b} - \\int_{a/2}^{2b} w'(x)\\,x^s\\,dx \\\\
&= -\\int_{a}^{b} \\bigl(x w'(x)\\bigr)\\,x^{s - 1}\\,dx \\\\
&= -\\widetilde{(\\theta_x w)}(s)
\\end{aligned}
$$

が成り立つ。$w \\in C_c^\\infty((0, \\infty))$のとき$\\theta_x w = x w'$も同じ区間$[a, b]$内に台を持つ$C_c^\\infty((0, \\infty))$の元であるから、$N$に関する帰納法によりすべての$N \\in \\mathbb{Z}_{\\ge 0}$で同じ部分積分恒等式が成り立つ。

これより$c_1 \\le \\sigma \\le c_2$の範囲の任意の$s = \\sigma + it$に対して、$x \\in [a, b]$で単調性から$x^{\\sigma - 1} \\le \\max(x^{c_1 - 1},\\, x^{c_2 - 1}) \\le \\max\\bigl(a^{c_1 - 1},\\, a^{c_2 - 1},\\, b^{c_1 - 1},\\, b^{c_2 - 1}\\bigr) =: M_{a, b, c_1, c_2}$が成り立つから、

$$
\\begin{aligned}
\\lvert s\\rvert^N \\lvert\\widetilde{w}(\\sigma + it)\\rvert
&\\le \\int_a^b \\bigl\\lvert(\\theta_x^N w)(x)\\bigr\\rvert x^{\\sigma - 1}\\,dx \\\\
&\\le M_{a,b,c_1,c_2}\\int_a^b \\bigl\\lvert(\\theta_x^N w)(x)\\bigr\\rvert\\,dx \\\\
&=: A_N < \\infty.
\\end{aligned}
$$

まず$N = 0$により$\\lvert\\widetilde{w}(\\sigma + it)\\rvert \\le A_0$が$\\lvert t\\rvert \\le 1$上で成り立ち、$\\lvert t\\rvert \\ge 1$では$1 + \\lvert t\\rvert \\le 2\\lvert t\\rvert \\le 2\\lvert s\\rvert$ゆえ$\\lvert\\widetilde{w}(\\sigma + it)\\rvert \\le A_N \\lvert s\\rvert^{-N} \\le 2^N A_N (1 + \\lvert t\\rvert)^{-N}$を得る。したがって定数$C_{w, N, c_1, c_2} := \\max\\bigl(1,\\, 2^N A_0,\\, 2^N A_N\\bigr) > 0$をとれば（$w \\equiv 0$の場合も正定数となる）、すべての$\\sigma \\in [c_1, c_2]$と$t \\in \\mathbb{R}$で$\\lvert\\widetilde{w}(\\sigma + it)\\rvert \\le C_{w, N, c_1, c_2}(1 + \\lvert t\\rvert)^{-N}$が成り立つ。

**(2)** $c > \\sigma_a$を固定する。まず各$n \\in \\mathbb{N}$について$G_c(u) = w(e^u)e^{cu} \\in C_c^\\infty(\\mathbb{R})$であり、かつ(1)の$N = 2$より$\\int_{-\\infty}^\\infty \\lvert\\widetilde{w}(c + it)\\rvert\\,dt < \\infty$であるため、<!--ref:mellin#thm-22-1|第{n}章 定理 {n}.1-->[第22章 定理 22.1](./ch22-mellin-transform-and-smoothing.md#thm-22-1)<!--/ref--> (2)（メリン反転公式）を$y = n/x$で適用すると

$$
\\begin{aligned}
w\\!\\left(\\frac{n}{x}\\right)
&= \\frac{1}{2\\pi i}\\int_{(c)} \\widetilde{w}(s)\\left(\\frac{n}{x}\\right)^{-s}\\,ds \\\\
&= \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} \\widetilde{w}(c + it)\\,\\frac{x^{c + it}}{n^{c + it}}\\,dt
\\end{aligned}
$$

が成り立つ。一方、$c > \\sigma_a$の仮定より$\\sum_{n = 1}^\\infty \\lvert a_n\\rvert n^{-c} < \\infty$、さらに(1)の$N = 2$より$\\int_{-\\infty}^\\infty \\lvert\\widetilde{w}(c + it)\\rvert\\,dt < \\infty$ゆえ、級数・積分の全絶対値は

$$
\\begin{aligned}
&\\sum_{n = 1}^{\\infty} \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} \\left\\lvert a_n\\,\\widetilde{w}(c + it)\\,\\frac{x^{c + it}}{n^{c + it}}\\right\\rvert\\,dt \\\\
&\\quad = \\left(\\sum_{n = 1}^{\\infty} \\frac{\\lvert a_n\\rvert}{n^c}\\right)\\left(\\frac{x^c}{2\\pi}\\int_{-\\infty}^{\\infty} \\lvert\\widetilde{w}(c + it)\\rvert\\,dt\\right) \\\\
&\\quad < \\infty
\\end{aligned}
$$

となる。また各項$u_n(t) := \\frac{1}{2\\pi} a_n \\widetilde{w}(c + it) x^{c+it} n^{-c-it}$は$\\mathbb{R}$上連続であり、$\\sup_{t\\in\\mathbb{R}}\\lvert\\widetilde{w}(c+it)\\rvert =: M_w < \\infty$ゆえ任意の有界閉区間$[-R, R] \\subset \\mathbb{R}$上で$\\sum_{n=1}^\\infty \\sup_{t\\in[-R, R]}\\lvert u_n(t)\\rvert \\le \\frac{M_w x^c}{2\\pi}\\sum_{n=1}^\\infty \\frac{\\lvert a_n\\rvert}{n^c} < \\infty$が成り立つ（ワイエルシュトラスのM判定法より各コンパクト区間上で一様収束し、和関数も連続である）。よって級数と広義リーマン積分の項別積分交換定理（<!--ref:improper-integrals-fubini#cor-18-1|第{n}章 系 {n}.1-->[第18章 系 18.1](./ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->）の2条件がともに満たされ、

$$
\\begin{aligned}
\\sum_{n = 1}^{\\infty} a_n\\,w\\!\\left(\\frac{n}{x}\\right)
&= \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} \\left(\\sum_{n = 1}^{\\infty} \\frac{a_n}{n^{c + it}}\\right)\\widetilde{w}(c + it)\\,x^{c + it}\\,dt \\\\
&= \\frac{1}{2\\pi i}\\int_{(c)} F(s)\\,\\widetilde{w}(s)\\,x^s\\,ds
\\end{aligned}
$$

が得られる。なお$c > \\sigma_a$上で$\\lvert F(c + it)\\rvert \\le \\sum_{n=1}^\\infty \\lvert a_n\\rvert n^{-c}$と一様有界なので、右辺の積分も絶対収束する<!--mn:mn-23-3-->。

::: margin mn-23-3 | 項別積分交換の完全正当化 | 右辺の積分も絶対収束する
通常のディリクレ級数の教科書では「絶対収束するので和と積分を交換する」と一行で済ませがちですが、本書では<!--ch:improper-integrals-fubini-->[第18章](./ch18-improper-integrals-and-fubini.md)<!--/ch-->で広義リーマン積分に対する優収束・項別交換定理を基礎から完全証明してあるため、この和と積分の交換にも一点の論理的ギャップがありません。
:::

**(3)** 第1の等式は<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->により$a_n = \\Lambda(n)$のディリクレ級数$-\\frac{\\zeta'(s)}{\\zeta(s)} = \\sum_{n=1}^\\infty \\Lambda(n)n^{-s}$が$\\operatorname{Re}(s) > 1$で絶対収束することから、(2)の特別な場合（$\\sigma_a = 1$）として得られる。

後半の平滑化チェビシェフ関数$\\psi_\\varepsilon(x) = (\\psi *_\\times \\widetilde{K}_\\varepsilon)(x)$について確認しよう。まず定義式と$F = \\psi$（$y > 0$で$\\psi(y) = \\sum_{n \\le y}\\Lambda(n)$）を代入すると、有限和ゆえ和と積分を交換して

$$
\\begin{aligned}
\\psi_\\varepsilon(x)
&= \\int_{-\\varepsilon}^{\\varepsilon} \\left(\\sum_{n \\le x e^{-u}} \\Lambda(n)\\right)\\rho_\\varepsilon(u)\\,du \\\\
&= \\sum_{n = 2}^{\\infty} \\Lambda(n) \\int_{-\\varepsilon}^{\\varepsilon} \\mathbf{1}_{(0, 1]}\\!\\left(\\frac{n}{x} e^u\\right)\\rho_\\varepsilon(u)\\,du \\\\
&= \\sum_{n = 2}^{\\infty} \\Lambda(n)\\,w_\\varepsilon\\!\\left(\\frac{n}{x}\\right)
\\end{aligned}
$$

と書き表せる（ここで$w_\\varepsilon(y) := \\int_{-\\varepsilon}^\\varepsilon \\mathbf{1}_{(0, 1]}(y e^u)\\rho_\\varepsilon(u)\\,du = \\int_{-\\infty}^{-\\log y}\\rho_\\varepsilon(u)\\,du$であり、$y > e^\\varepsilon$ではすべての$u \\in [-\\varepsilon, \\varepsilon]$で$y e^u > 1$、また$y = e^\\varepsilon$でも$y e^u \\le 1$となるのは左端点$u = -\\varepsilon$のみで積分に寄与しないため$y \\ge e^\\varepsilon$で$w_\\varepsilon(y) = 0$、一方$0 < y \\le e^{-\\varepsilon}$ではすべての$u \\in [-\\varepsilon, \\varepsilon]$で$y e^u \\le 1$ゆえ恒等的に$w_\\varepsilon(y) = 1$である）。

このように$w_\\varepsilon$は原点近傍で定数$1$のまま留まるため、コンパクト台窓$w \\in C_c^\\infty((0, \\infty))$とは構造が異なる。$w$のメリン変換$\\widetilde{w}(s)$は全複素平面の整関数であったのに対し、$w_\\varepsilon$は$0$側を切っていないため基本帯領域が右半平面$\\operatorname{Re}(s) > 0$に限られ、次に示す通り$s = 0$に単純極$\\frac{1}{s}$を残す。$\\operatorname{Re}(s) > 0$においてメリン変換

$$
\\begin{aligned}
\\widetilde{w_\\varepsilon}(s)
&= \\int_0^\\infty w_\\varepsilon(y) y^{s - 1}\\,dy \\\\
&= \\int_0^{e^\\varepsilon} \\left(\\int_{-\\infty}^{-\\log y} \\rho_\\varepsilon(u)\\,du\\right) y^{s - 1}\\,dy
\\end{aligned}
$$

が存在し、部分積分（$w_\\varepsilon'(y) = -\\frac{1}{y}\\rho_\\varepsilon(-\\log y) = -\\frac{1}{y}\\rho_\\varepsilon(\\log y)$および$\\operatorname{Re}(s) > 0$での$\\lim_{y\\to 0+} w_\\varepsilon(y)y^s = 0$による）を行うと、$\\operatorname{Re}(s) > 0$のすべての$s$に対して

$$
\\begin{aligned}
\\widetilde{w_\\varepsilon}(s)
&= \\Bigl[w_\\varepsilon(y)\\frac{y^s}{s}\\Bigr]_{0}^{e^\\varepsilon}
- \\frac{1}{s}\\int_{e^{-\\varepsilon}}^{e^\\varepsilon} w_\\varepsilon'(y) y^s\\,dy \\\\
&= \\frac{1}{s}\\int_{e^{-\\varepsilon}}^{e^\\varepsilon} \\rho_\\varepsilon(\\log y)\\,y^{s - 1}\\,dy \\\\
&= \\frac{1}{s}\\int_{-\\varepsilon}^{\\varepsilon} \\rho_\\varepsilon(u)\\,e^{s u}\\,du
\\end{aligned}
$$

となる！ この右辺の第2因子$\\widetilde{\\kappa_\\varepsilon}(s) := \\int_{-\\varepsilon}^\\varepsilon \\rho_\\varepsilon(u)e^{su}\\,du$（ただし$u = \\log y$で見ればコンパクト台関数$\\kappa_\\varepsilon(y) := \\rho_\\varepsilon(\\log y) \\in C_c^\\infty((0, \\infty))$のメリン変換そのもの）に(1)を適用すれば、任意の$N \\in \\mathbb{Z}_{\\ge 0}$と閉帯領域$0 < c_1 \\le \\operatorname{Re}(s) \\le c_2$上で$\\lvert\\widetilde{\\kappa_\\varepsilon}(\\sigma + it)\\rvert \\ll_{\\varepsilon, N, c_1, c_2} (1 + \\lvert t\\rvert)^{-N}$かつ$\\lvert s\\rvert \\ge c_1 > 0$が成り立つため、$\\lvert\\widetilde{w_\\varepsilon}(\\sigma + it)\\rvert = \\frac{1}{\\lvert s\\rvert}\\lvert\\widetilde{\\kappa_\\varepsilon}(\\sigma + it)\\rvert \\ll_{\\varepsilon, N, c_1, c_2} (1 + \\lvert t\\rvert)^{-N}$となる。とくに$\\operatorname{Re}(s) = c > 1$上で$\\widetilde{w_\\varepsilon}(c + it)$は連続有界かつ絶対可積分であり（また$w_\\varepsilon(e^u)e^{cu}$は$\\mathbb{R}$上連続有界かつ可積分である）、さらに各項$v_n(t) := \\frac{1}{2\\pi}\\Lambda(n)\\widetilde{w_\\varepsilon}(c + it)x^{c+it}n^{-c-it}$（$n \\ge 2$）は連続かつ任意の有界閉区間$[-R, R] \\subset \\mathbb{R}$上で$\\sum_{n=2}^\\infty \\sup_{t\\in[-R, R]}\\lvert v_n(t)\\rvert \\le \\frac{x^c}{2\\pi}\\bigl(\\sup_{t\\in\\mathbb{R}}\\lvert\\widetilde{w_\\varepsilon}(c+it)\\rvert\\bigr)\\sum_{n=2}^\\infty \\frac{\\Lambda(n)}{n^c} < \\infty$（M判定法によりコンパクト上一様収束・和は連続）および$\\sum_{n=2}^\\infty \\int_{-\\infty}^\\infty \\lvert v_n(t)\\rvert\\,dt < \\infty$を満たす。よって再び<!--ref:mellin#thm-22-1|第{n}章 定理 {n}.1-->[第22章 定理 22.1](./ch22-mellin-transform-and-smoothing.md#thm-22-1)<!--/ref--> (2) と<!--ref:improper-integrals-fubini#cor-18-1|第{n}章 系 {n}.1-->[第18章 系 18.1](./ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->を適用すれば、

$$
\\begin{aligned}
\\psi_\\varepsilon(x)
&= \\sum_{n = 2}^{\\infty} \\Lambda(n)\\,w_\\varepsilon\\!\\left(\\frac{n}{x}\\right) \\\\
&= \\frac{1}{2\\pi i}\\int_{(c)} \\left(-\\frac{\\zeta'(s)}{\\zeta(s)}\\right)\\frac{\\widetilde{\\kappa_\\varepsilon}(s)}{s}\\,x^s\\,ds
\\end{aligned}
$$

が任意の$c > 1$と$x > 0$で絶対収束等式として成立する。$\\blacksquare$

---

<a id="sec-23-4"></a>
## §23.4 軟化子の空間バンド幅$\\varepsilon$とメリン急減衰の双対性

::: prereq
### 乗法的対称軟化子の平滑化と中点収束 | <!--ref:mollifiers-smoothed-primes#thm-23-1|§{n}.2 定理 {n}.1-->[§23.2 定理 23.1](#thm-23-1)<!--/ref-->
連続区間上の一様収束と跳びの点における$\\psi_\\varepsilon(x_0) \\to \\psi_0(x_0)$の中点収束。
### 平滑化素数冪和の絶対収束ペロン表示 | <!--ref:mollifiers-smoothed-primes#thm-23-2|§{n}.3 定理 {n}.2-->[§23.3 定理 23.2](#thm-23-2)<!--/ref-->
コンパクト台窓の$\\widetilde{w}$および階段軟化子の$\\widetilde{w_\\varepsilon}(s) = \\widetilde{\\kappa_\\varepsilon}(s)/s$がもたらす急減衰。
:::

<!--ref:mollifiers-smoothed-primes#thm-23-2|定理 {n}.2-->[定理 23.2](#thm-23-2)<!--/ref--> (3) の最後の式を立ち止まって眺めてみよう。平滑化前の生の階段関数$\\psi_0(x)$に対応するペロン積分核は$\\frac{1}{s}$であり、$\\lvert t\\rvert \\to \\infty$で$1/\\lvert t\\rvert$の速さでしか減らず絶対可積分にならない。ところが空間側で対数スケール幅$\\varepsilon$の軟化子と乗法的畳み込みを施す——すなわちメリン側で$\\widetilde{\\kappa_\\varepsilon}(s)$を掛ける——だけで積分核は$\\frac{\\widetilde{\\kappa_\\varepsilon}(s)}{s}$に変わり、分子の$\\widetilde{\\kappa_\\varepsilon}(s)$が任意の$N$に対して$(1 + \\lvert t\\rvert)^{-N}$の急減衰をもたらすため、線積分が絶対収束になる。

このとき「空間幅$\\varepsilon$」と「周波数側の減衰が始まる目安尺度$T_{\\mathrm{eff}} = 1/\\varepsilon$」がなぜ反比例するのかは、置換$u = \\varepsilon v$を施した表示

$$
\\widetilde{\\kappa_\\varepsilon}(\\sigma + it)
= \\int_{-1}^{1} \\rho(v)\\,e^{\\varepsilon(\\sigma + it)v}\\,dv
$$

から読み取れる。実部$\\sigma$（たとえば右パネルの$c$）を固定して$\\varepsilon > 0$を小さくとるとき、$\\lvert\\varepsilon t\\rvert$が十分小さい場合に限っては$v \\in [-1, 1]$上で$e^{\\varepsilon(\\sigma + it)v}$が$1$に近いため$\\widetilde{\\kappa_\\varepsilon}(\\sigma + it)$も$1$に近く、$\\lvert\\widetilde{w_\\varepsilon}(c + it)\\rvert$は生の核$1/\\lvert c + it\\rvert$とほぼ同じ曲線を描く。一方、目安尺度$T_{\\mathrm{eff}} = 1/\\varepsilon$（$\\lvert\\varepsilon t\\rvert = 1$）を越えて$\\lvert\\varepsilon t\\rvert$が大きくなるほど、部分積分1回ごとに掛かる因子$(\\varepsilon s)^{-1}$（絶対値は高々$\\lvert\\varepsilon t\\rvert^{-1}$）が効いて急速に減衰する。$\\varepsilon$を小さくするほど空間側の丸めは鋭くなる一方、周波数側の有効帯域の目安$1/\\varepsilon$が広がるという**空間解像度と周波数減衰の不確定性双対**を、続く<!--ref:mollifiers-smoothed-primes#fig-23-01|対話型図解 {n}.1-->[対話型図解 23.1](#fig-23-01)<!--/ref-->で次の3点に注目して照合しよう：
1. 左パネルで$x = 8$などの素数冪を選び$\\varepsilon = 0.15 \\to 0.05 \\to 0.01$と狭めるとき、近隣の素数冪が窓$[x e^{-\\varepsilon}, x e^{\\varepsilon}]$から抜けた段階で値が中点$\\psi_0(x)$へ一致する様子と、跳びを含まない有界閉区間上の一様近似。
2. 右パネルの対数縦軸で、$\\lvert\\widetilde{w_\\varepsilon}(c + it)\\rvert$の曲線が$\\lvert\\varepsilon t\\rvert$の十分小さい範囲では生の核$1/\\lvert c + it\\rvert$に沿い、目安尺度$T_{\\mathrm{eff}} = 1/\\varepsilon$の周辺から$\\lvert\\varepsilon t\\rvert$が大きくなるほど急激に下へ折れ曲がって減衰する様子。
3. スライダーで$\\varepsilon$を小さくしたときに左パネルの坂道が急峻になるのと引き換えに、右パネルの折れ曲がり位置$T_{\\mathrm{eff}} = 1/\\varepsilon$が外側へ遠ざかる連動。

::: tip ここを覚えておこう（後の章への伏線）
<!--ref:mollifiers-smoothed-primes#thm-23-2|定理 {n}.2-->[定理 23.2](#thm-23-2)<!--/ref-->の2種類の平滑化素数和、

1. コンパクト台窓関数による局所平滑化素数和$\\sum \\Lambda(n) w(n/x)$
2. 対称軟化子による階段近似$\\psi_\\varepsilon(x) = \\sum \\Lambda(n) w_\\varepsilon(n/x)$

および本章で整えた「重みを付けて素数和を平滑化しメリン変換で扱う」考え方は、後の部へ次のように引き継がれます。
- **<!--ch:distributions-weil..weil-explicit-formula-->[第24章](./ch24-distributions-and-weil-explicit-formula.md)〜[第25章](./ch25-weil-smoothed-explicit-formula.md)<!--/ch-->**
  (1)の$w \\in C_c^\\infty((0, \\infty))$が持つ急減衰と超関数の視点を用い、積分路を左へ移すことで**ヴェイユ型平滑化明示公式**を絶対収束の範囲で完全に証明します。
- **第VIII部（<!--ch:smoothed-reduction-->[第43章](./ch43-landau-theorem-and-smoothed-reduction.md)<!--/ch-->）および第IX部（<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->）**
  対称軟化子$\\psi_\\varepsilon(x)$と階段$\\psi(x)$の単調性による挟み撃ち自体は本章の<!--ex:mollifiers-smoothed-primes#exr-23-2|問題 {n}.2-->[問題 23.2](../exercises/ex23.md#exr-23-2)<!--/ex-->で扱い、第VIII部・第IX部の片側帰着では同じ$C_c^\\infty$窓や軟化子幅の最適化を使うわけではありません。その代わりに<!--ch:smoothed-reduction-->[第43章](./ch43-landau-theorem-and-smoothed-reduction.md)<!--/ch-->では重み$(x/n - 1)_+$——メリン核$\\frac{1}{s(s - 1)}$は$\\lvert t\\rvert^{-2}$の減衰で絶対収束を保ちつつ$\\mathbb{C}$上に零点を持たない点に強みがあります（[\`[Rub26]\`](../references/bibliography.md#bib-rub26)）——を、<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->では<!--ch:landau-positivity-->[第42章](./ch42-landau-positivity-and-oscillation.md)<!--/ch-->のランダウの正値性定理のもとで合同条件と二次指標因子を入れた実重み残差$R_{q_0}(x)$の片側評価への帰着（[\`[Ser26]\`](../references/bibliography.md#bib-ser26)）を確立します。
- **第XIV部〜第XVI部（<!--ch:theta-kernels-seesaw..long-window-comparison-->[第70章](./ch70-theta-kernels-and-seesaw-duality.md)〜[第83章](./ch83-long-window-comparison.md)<!--/ch-->）**
  いずれも$C_c^\\infty((0, \\infty))$の窓そのものは使いませんが、本書ではまず短縮版[\`[Ser26]\`](../references/bibliography.md#bib-ser26)に沿う主経路（<!--ch:theta-kernels-seesaw..grh-rh-completion-->[第70章](./ch70-theta-kernels-and-seesaw-duality.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->）で数体と保型形式の連鎖テータリフトおよび高さ・内積評価から二次ひねり残差$R_{q_0}(x)$を抑え、<!--ch:grh-rh-completion-->[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->で文献から受け取る定理を明示しながらディリクレGRHとリーマン予想に至る論理をたどります。一方、原版[\`[Alp26]\`](../references/bibliography.md#bib-alp26)については、[\`[Rub26]\`](../references/bibliography.md#bib-rub26)等を通して<!--ch:original-main-inequality-cells..long-window-comparison-->[第82章](./ch82-original-main-inequality-and-cell-expansion.md)〜[第83章](./ch83-long-window-comparison.md)<!--/ch-->で比較します。
:::

<a id="fig-23-01"></a>
::: figure fig-23-01 対話型図解 23.1：軟化子の空間バンド幅$\\varepsilon$とメリン像$\\widetilde{w_\\varepsilon}(c+it)$の急減衰双対
1. 左パネルでは軟化子幅$\\varepsilon \\in [0.005, 0.25]$（および3種のプリセット）と選択点$x$・比較区間（$[2, 30]$と$[2, 120]$）を操作し、鋭い階段関数$\\psi(x)$が乗法バンド$[x e^{-\\varepsilon}, x e^\\varepsilon]$上で$C^\\infty$級の滑らかな曲線$\\psi_\\varepsilon(x)$へ丸められる様子と、$\\varepsilon \\to 0+$で各跳びが中点値$\\psi_0(p^k)$へ近づく挙動を観察しよう（有限の$\\varepsilon > 0$では近傍の別の素数冪が窓に混入するため必ずしも中点値に一致せず、また数値欄の右側バンド幅$(e^\\varepsilon - 1)x$は空間側の幅の指標であって関数値誤差$\\lvert\\psi_\\varepsilon(x) - \\psi(x)\\rvert$の上界ではない）。
2. 右パネルでは垂直位置$c \\in \\{0.5, 1.5\\}$、縦軸（対数・線形）、横軸（$[0, 120]$・$[-120, 120]$）を切り替え、メリン核$\\lvert\\widetilde{w_\\varepsilon}(c + it)\\rvert$と生のペロン核$1/\\lvert c + it\\rvert$を比較しよう。なお$\\operatorname{Re}(s) > 0$ゆえ$c = 0.5$でも重み単体のメリン核は扱えるが、$-\\zeta'(s)/\\zeta(s)$を掛けた<!--ref:mollifiers-smoothed-primes#thm-23-2|定理 {n}.2-->[定理 23.2](#thm-23-2)<!--/ref--> (3) のペロン表示は$c > 1$で証明したものであり、そのまま$c = 0.5$へ移せるわけではない。減衰が始まる目安尺度$T_{\\mathrm{eff}} = 1/\\varepsilon$（$1/\\varepsilon > 120$のとき、たとえば$\\varepsilon = 0.005$では表示範囲外となるため数値欄のみ表示）が$\\varepsilon$に反比例して広がる不確定性双対を実感できる（各値は64点ガウス＝ルジャンドル求積による浮動小数点近似であり、<!--ref:mollifiers-smoothed-primes#thm-23-1|定理 {n}.1-->[定理 23.1](#thm-23-1)<!--/ref-->・<!--ref:mollifiers-smoothed-primes#thm-23-2|定理 {n}.2-->[定理 23.2](#thm-23-2)<!--/ref-->の厳密な証明に代わるものではない）。
:::

ここで冒頭の$x = 8 = 2^3$の素数冪和にもう一度戻ろう。<!--ref:mollifiers-smoothed-primes#lem-23-1|補題 {n}.1-->[補題 23.1](#lem-23-1)<!--/ref--> (3) により台が区間$\\left[\\frac{15}{16}, \\frac{17}{16}\\right]$に収まり$w(1) = 1$を満たす滑らかな局所窓$w \\in C_c^\\infty((0, \\infty))$を選ぶと、$\\frac{n}{8} \\in \\left[\\frac{15}{16}, \\frac{17}{16}\\right] \\iff 7.5 \\le n \\le 8.5$を満たす整数は$n = 8$に限られる。したがって$x = 8$のまま<!--ref:mollifiers-smoothed-primes#thm-23-2|定理 {n}.2-->[定理 23.2](#thm-23-2)<!--/ref--> (3) を適用すれば、累積階段の左右極限を軟化子で平均した<!--ref:mollifiers-smoothed-primes#sec-23-2|§{n}.2-->[§23.2](#sec-23-2)<!--/ref-->の$\\psi_\\varepsilon(8) = \\log 420 + \\frac{1}{2}\\log 2$（$0 < \\varepsilon < \\log(9/8)$）とは異なり、$8$における階段の跳びそのものが直線$\\operatorname{Re}(s) = c > 1$上の絶対収束積分

$$
\\begin{aligned}
\\sum_{n = 2}^{\\infty} \\Lambda(n)\\,w\\!\\left(\\frac{n}{8}\\right)
&= \\Lambda(8)\\,w(1) \\\\
&= \\log 2 \\\\
&= \\frac{1}{2\\pi i}\\int_{(c)} \\left(-\\frac{\\zeta'(s)}{\\zeta(s)}\\right)\\widetilde{w}(s)\\,8^s\\,ds
\\end{aligned}
$$

として対応づけられる。

残された問いは次の2つに分かれる。まず空間側で見たとき、滑らかな窓$w(\\cdot/x)$を当てて素数冪ごとの和を取り出す操作は「階段$\\psi(x)$の微分」としてどう理解でき、加法座標と対数座標では許容される試験関数の広がりがどう違うのか——これを次章（<!--ch:distributions-weil-->[第24章](./ch24-distributions-and-weil-explicit-formula.md)<!--/ch-->）で定式化する。そして複素平面側で積分路を左へ移動して極や零点の寄与を取り出したとき、素数冪の和とゼータ零点の和を結ぶ双対公式はどのような姿をとるのか——これを<!--ch:weil-explicit-formula-->[第25章](./ch25-weil-smoothed-explicit-formula.md)<!--/ch-->で証明する。

---

<a id="sec-23-5"></a>
## §23.5 演習問題

---

<a id="col-23-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――ヤルマル・メリンの変換理論と解析的整数論の「平滑化」技法
#### 1. フィンランドの解析学者メリンとカエン（19世紀末から20世紀初頭）

**ヤルマル・メリン**（Robert Hjalmar Mellin）は19世紀末から20世紀初頭にかけて、ガンマ関数や超幾何関数の研究のなかで今日「メリン変換」と呼ばれる積分変換と反転の関係を体系化し、1910年にはその成果を総括した論文（[\`[Mel1910]\`](../references/bibliography.md#bib-mel1910)）を発表した。

同じ19世紀末の1894年には、フランスの数学者**ウジェーヌ・カエン**（Eugène Cahen）が学位論文（[\`[Cah1894]\`](../references/bibliography.md#bib-cah1894)）において、現代の記法で書けば$e^{-x} = \\frac{1}{2\\pi i}\\int_{(c)}\\Gamma(s)x^{-s}\\,ds$（$x > 0,\\ c > 0$、<!--ch:mellin-->[第22章](./ch22-mellin-transform-and-smoothing.md)<!--/ch-->の「カエン＝メリン積分」）にあたる積分表示を用いて一般ディリクレ級数の和の振る舞いを解析し、整数論における積分変換の威力を示した。ただし19世紀末の当時は収束条件の厳密な扱いになお課題が残っており、一般ディリクレ級数の和や反転公式をめぐる理論は、1908年の**オスカー・ペロン**（Oskar Perron、<!--ch:perron-distributions-->[第26章](./ch26-perron-formula-and-horizontal-contours.md)<!--/ch-->）の論文（[\`[Per1908]\`](../references/bibliography.md#bib-per1908)）や、1915年の**ゴッドフレイ・ハロルド・ハーディ**（Godfrey Harold Hardy）と**マルセル・リース**（Marcel Riesz）の著書（[\`[HR1915]\`](../references/bibliography.md#bib-hr1915)）をはじめとする20世紀初頭の研究を通じて次第に整備されていった。

#### 2. 「平滑化」という現代数論の共通言語

リーマンの1859年論文（[\`[Rie1859]\`](../references/bibliography.md#bib-rie1859)）や1895年のフォン・マンゴルトの証明（[\`[Man1895]\`](../references/bibliography.md#bib-man1895)）は、鋭い階段関数$\\mathbf{1}_{(0,1)}(t) + \\tfrac{1}{2}\\mathbf{1}_{\\{1\\}}(t)$（$t > 0$、跳びでは中点規約）のまま素数を数えようとする古典的な挑戦であった。しかし20世紀後半以降の現代解析的整数論では、素数を数える多くの問題で、まず**滑らかなコンパクト台関数$w \\in C_c^\\infty((0, \\infty))$や軟化子**などの重みを使って問題を「平滑化」してから解析し、必要に応じて軟化子の幅を詰めて元の階段へ比較したり（<!--ex:mollifiers-smoothed-primes#exr-23-2|問題 {n}.2-->[問題 23.2](../exercises/ex23.md#exr-23-2)<!--/ex-->）、あるいは第VIII部（<!--ch:landau-positivity..smoothed-reduction-->[第42章](./ch42-landau-positivity-and-oscillation.md)〜[第43章](./ch43-landau-theorem-and-smoothed-reduction.md)<!--/ch-->）や第IX部（<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->）で扱うように別の実重み付き残差の片側評価からメリン変換とランダウの正値性定理で直接零点の制限を導いたりする戦術が広く用いられている。

なお、このアイデア自体は解析的整数論に限られたものではなく、1930〜1940年代にかけて偏微分方程式論や超関数論で**セルゲイ・ソボレフ**（Sergei Sobolev）、**クルト・オットー・フリードリヒス**（Kurt Otto Friedrichs）、**ローラン・シュワルツ**（Laurent Schwartz）らが弱解や超関数の滑らかな近似に体系的に活用した軟化子（今日「フリードリヒス軟化子」の名でも広く知られる）とも同じ精神を共有している。次章（<!--ch:distributions-weil-->[第24章](./ch24-distributions-and-weil-explicit-formula.md)<!--/ch-->）では、この軟化子と試験関数$C_c^\\infty$を土台にして**シュワルツ超関数**の言葉を構築し、素数の階段を「微分」したうえで<!--ch:weil-explicit-formula-->[第25章](./ch25-weil-smoothed-explicit-formula.md)<!--/ch-->のヴェイユ型明示公式へつないでいく。
:::
`,ze=`# 第<!--chnum:mollifiers-smoothed-primes-->23<!--/chnum-->章 演習問題

<a id="exr-23-1"></a>
### 問題 23.1（計算｜★★☆）
素数分布論やチェザロ＝リース平均（Cesàro–Riesz mean）で用いられる多項式型切断重み

$$
r_k(y) := (1 - y)_+^{k - 1}
= \\begin{cases} (1 - y)^{k - 1} & (0 < y < 1), \\\\ 0 & (y \\ge 1) \\end{cases}
$$

（ただし$k \\in \\mathbb{N}$、$k = 1$のときは生の階段指示関数$\\mathbf{1}_{(0, 1)}(y)$）を考える。

1. $k \\in \\mathbb{N}$と$\\operatorname{Re}(s) > 0$に対して、メリン変換$\\widetilde{r_k}(s) = \\int_0^1 (1 - y)^{k - 1} y^{s - 1}\\,dy$が閉形式

   $$
   \\begin{aligned}
   \\widetilde{r_k}(s)
   &= \\frac{(k - 1)!}{s(s + 1)\\cdots(s + k - 1)} \\\\
   &= \\frac{\\Gamma(k)\\Gamma(s)}{\\Gamma(s + k)}
   \\end{aligned}
   $$

   を持つことを部分積分（$k$に関する帰納法）で直接証明せよ。
2. $k \\ge 2$のとき、固定した$c > 1$と$x > 0$に対して$\\int_{-\\infty}^\\infty \\lvert\\widetilde{r_k}(c + it)\\rvert\\,dt < \\infty$が成り立つこと（および$k = 1$では成り立たないこと）を確かめ、<!--ref:mollifiers-smoothed-primes#thm-23-2|第{n}章 定理 {n}.2-->[第23章 定理 23.2](../chapters/ch23-mollifiers-and-smoothed-prime-sums.md#thm-23-2)<!--/ref--> (2) と同様に

   $$
   \\begin{aligned}
   &\\sum_{n < x} \\Lambda(n)\\left(1 - \\frac{n}{x}\\right)^{k - 1} \\\\
   &\\quad = \\frac{(k - 1)!}{2\\pi i}\\int_{(c)} \\left(-\\frac{\\zeta'(s)}{\\zeta(s)}\\right)\\frac{x^s}{s(s + 1)\\cdots(s + k - 1)}\\,ds
   \\end{aligned}
   $$

   が絶対収束等式として成立することを証明せよ。

::: details ヒント
1. $k = 1$では$\\int_0^1 y^{s-1}\\,dy = \\frac{1}{s}$。$k \\ge 2$で$\\operatorname{Re}(s) > 0$のとき$[(1-y)^{k-1}\\frac{y^s}{s}]_0^1 = 0$となるので、部分積分1回で$\\widetilde{r_k}(s) = \\frac{k-1}{s}\\widetilde{r_{k-1}}(s + 1)$という美しい漸化式が出る！
2. $\\lvert s(s+1)\\cdots(s+k-1)\\rvert \\ge \\max(c, \\lvert t\\rvert)^k$より、$k \\ge 2$なら分母が$\\lvert t\\rvert^k$で大きくなるため$\\int_{-\\infty}^\\infty \\lvert\\widetilde{r_k}(c+it)\\rvert\\,dt < \\infty$かつ$\\sup_{t\\in\\mathbb{R}}\\lvert\\widetilde{r_k}(c+it)\\rvert \\le (k-1)!/c^k < \\infty$が保証される（M判定法も合わせて<!--ref:improper-integrals-fubini#cor-18-1|第{n}章 系 {n}.1-->[第18章 系 18.1](../chapters/ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->を使う）。しかも$r_k \\in C((0, \\infty))$（$k \\ge 2$）ゆえ$G_c(u) = r_k(e^u)e^{cu}$は連続かつ有界である！
:::

::: details 解答
1. $k \\in \\mathbb{N}$に関する帰納法で示す。$k = 1$のとき$\\operatorname{Re}(s) > 0$に対して、$a \\to 0+$で$\\lvert a^s\\rvert = a^{\\operatorname{Re}(s)} \\to 0$より$a^s \\to 0$となるから、

   $$
   \\begin{aligned}
   \\widetilde{r_1}(s)
   &= \\int_0^1 y^{s - 1}\\,dy
   = \\frac{1}{s} \\\\
   &= \\frac{0!}{s}
   = \\frac{\\Gamma(1)\\Gamma(s)}{\\Gamma(s + 1)}
   \\end{aligned}
   $$

   で成り立つ。ある$k \\ge 1$で主張がすべての$\\operatorname{Re}(s) > 0$について成り立つと仮定し、$r_{k + 1}(y) = (1 - y)^k$（$0 < y < 1$）を考える。$\\operatorname{Re}(s) > 0$において部分積分を$[a, 1]$（$0 < a < 1$）上で実行すると、

   $$
   \\begin{aligned}
   \\int_a^1 (1 - y)^k y^{s - 1}\\,dy
   &= \\left[(1 - y)^k \\frac{y^s}{s}\\right]_a^1 + \\frac{k}{s}\\int_a^1 (1 - y)^{k - 1} y^s\\,dy \\\\
   &= -\\frac{(1 - a)^k a^s}{s} + \\frac{k}{s}\\int_a^1 (1 - y)^{k - 1} y^{(s + 1) - 1}\\,dy.
   \\end{aligned}
   $$

   $\\operatorname{Re}(s) > 0$より$a \\to 0+$で$\\lvert a^s\\rvert = a^{\\operatorname{Re}(s)} \\to 0$であるから、帰納法の仮定（$\\operatorname{Re}(s + 1) > 1 > 0$での$\\widetilde{r_k}(s + 1)$）より

   $$
   \\begin{aligned}
   \\widetilde{r_{k + 1}}(s)
   &= \\frac{k}{s}\\,\\widetilde{r_k}(s + 1) \\\\
   &= \\frac{k}{s} \\cdot \\frac{(k - 1)!}{(s + 1)(s + 2)\\cdots(s + k)} \\\\
   &= \\frac{k!}{s(s + 1)\\cdots(s + k)} \\\\
   &= \\frac{\\Gamma(k + 1)\\Gamma(s)}{\\Gamma(s + k + 1)}
   \\end{aligned}
   $$

   が得られる（最後の等式は<!--ref:gamma-function#thm-12-1|第{n}章 定理 {n}.1-->[第12章 定理 12.1](../chapters/ch12-gamma-function-and-reflection.md#thm-12-1)<!--/ref-->の$\\Gamma(s + k + 1) = (s + k)\\cdots(s)\\Gamma(s)$による）。

2. $k = 1$のときは$\\lvert \\widetilde{r_1}(c + it)\\rvert = (c^2 + t^2)^{-1/2} \\sim \\lvert t\\rvert^{-1}$ゆえ$\\int_{-\\infty}^\\infty \\lvert\\widetilde{r_1}(c + it)\\rvert\\,dt = +\\infty$となり絶対可積分ではない。

   一方$k \\ge 2$で$c > 1$のとき、基本帯領域は$(0, +\\infty)$であり、$G_c(u) = r_k(e^u)e^{cu}$は$u < 0$で$(1 - e^u)^{k - 1}e^{cu}$、$u \\ge 0$で$0$となるため、$k \\ge 2$より$u = 0$でも連続（$G_c(0) = 0$）であり、$u \\to -\\infty$で$e^{cu} \\to 0$ゆえ$\\mathbb{R}$上連続かつ有界である。さらに$\\operatorname{Re}(s) = c > 1$上で$\\lvert s + j\\rvert = \\sqrt{(c + j)^2 + t^2} \\ge \\max(c, \\lvert t\\rvert)$（$j = 0, \\dots, k - 1$）ゆえ、

   $$
   \\begin{aligned}
   \\lvert\\widetilde{r_k}(c + it)\\rvert
   &= \\frac{(k - 1)!}{\\prod_{j = 0}^{k - 1}\\lvert c + j + it\\rvert} \\\\
   &\\le \\frac{(k - 1)!}{\\max(c, \\lvert t\\rvert)^k}.
   \\end{aligned}
   $$

   $k \\ge 2$より$\\int_{-\\infty}^\\infty \\max(c, \\lvert t\\rvert)^{-k}\\,dt < \\infty$となるため、<!--ref:mellin#thm-22-1|第{n}章 定理 {n}.1-->[第22章 定理 22.1](../chapters/ch22-mellin-transform-and-smoothing.md#thm-22-1)<!--/ref--> (2) が適用でき、すべての$y > 0$に対して

   $$
   r_k(y) = \\frac{1}{2\\pi i}\\int_{(c)} \\widetilde{r_k}(s)\\,y^{-s}\\,ds
   $$

   が絶対収束積分として成り立つ。これを$y = n/x$（$n \\ge 2$）に適用し、各項$u_n(t) := \\frac{1}{2\\pi}\\Lambda(n)\\widetilde{r_k}(c + it)\\frac{x^{c + it}}{n^{c + it}}$を考える。各$u_n$は$\\mathbb{R}$上連続であり、$\\sum_{n=2}^\\infty \\frac{\\Lambda(n)}{n^c} < \\infty$と$\\int_{-\\infty}^\\infty \\lvert\\widetilde{r_k}(c+it)\\rvert\\,dt < \\infty$より

   $$
   \\begin{aligned}
   \\sum_{n = 2}^{\\infty} \\int_{-\\infty}^{\\infty} \\lvert u_n(t)\\rvert\\,dt
   &= \\left(\\sum_{n = 2}^{\\infty} \\frac{\\Lambda(n)}{n^c}\\right)\\left(\\frac{x^c}{2\\pi}\\int_{-\\infty}^{\\infty} \\lvert\\widetilde{r_k}(c + it)\\rvert\\,dt\\right) \\\\
   &< \\infty,
   \\end{aligned}
   $$

   さらに$\\sup_{t \\in \\mathbb{R}}\\lvert\\widetilde{r_k}(c + it)\\rvert \\le \\frac{(k - 1)!}{c^k}$より任意の有界閉区間$[-R, R] \\subset \\mathbb{R}$上で

   $$
   \\begin{aligned}
   \\sum_{n = 2}^{\\infty} \\sup_{t \\in [-R, R]} \\lvert u_n(t)\\rvert
   &\\le \\frac{(k - 1)! x^c}{2\\pi c^k}\\sum_{n = 2}^{\\infty} \\frac{\\Lambda(n)}{n^c} \\\\
   &< \\infty
   \\end{aligned}
   $$

   となるため、ワイエルシュトラスのM判定法より各コンパクト区間上で一様収束し和関数も連続である。したがって<!--ref:improper-integrals-fubini#cor-18-1|第{n}章 系 {n}.1-->[第18章 系 18.1](../chapters/ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->で和と積分を交換すれば、求める絶対収束等式が得られる（なお$n = x$では$r_k(1) = 0$ゆえ$n < x$としても等しい）。$\\blacksquare$
:::

---

<a id="exr-23-2"></a>
### 問題 23.2（証明・評価｜★★★）
<!--ref:mollifiers-smoothed-primes#lem-23-1|第{n}章 補題 {n}.1-->[第23章 補題 23.1](../chapters/ch23-mollifiers-and-smoothed-prime-sums.md#lem-23-1)<!--/ref-->の対称軟化子$\\rho_\\varepsilon$によって定義された平滑化チェビシェフ関数（$x > 0,\\ \\varepsilon > 0$）

$$
\\psi_\\varepsilon(x)
:= \\int_{-\\varepsilon}^{\\varepsilon} \\psi(x e^{-u})\\,\\rho_\\varepsilon(u)\\,du
$$

について、元の階段関数$\\psi(x)$との差を解析的に挟み込むための「片側・両側挟み撃ち不等式」を証明せよ。

1. $\\psi(x)$が単調非減少関数であることから、任意の$x > 0$と$\\varepsilon > 0$に対して

   $$
   \\psi(x e^{-\\varepsilon})
   \\le \\psi_\\varepsilon(x)
   \\le \\psi(x e^{\\varepsilon})
   $$

   が成り立つことを示せ。
2. 逆に、任意の$x > 0$と$\\varepsilon > 0$に対し$x_- := x e^{-\\varepsilon},\\ x_+ := x e^{\\varepsilon}$とおくと$\\psi(x) \\le \\psi_\\varepsilon(x_+)$かつ$\\psi_\\varepsilon(x_-) \\le \\psi(x)$が成り立つことを確かめ、そこから任意の$x \\ge 2$と$\\varepsilon \\in (0, 1]$に対する誤差比較不等式

   $$
   \\bigl\\lvert \\psi(x) - \\psi_\\varepsilon(x)\\bigr\\rvert
   \\le \\psi(x e^{\\varepsilon}) - \\psi(x e^{-\\varepsilon})
   $$

   を証明せよ。さらに上の単調性による挟み撃ちだけを用いて、$\\varepsilon \\in (0, 1]$のもとで「もし$\\lvert \\psi_\\varepsilon(y) - y\\rvert \\le E(y, \\varepsilon)$がすべての$y > 0$で知られたなら$\\lvert\\psi(x) - x\\rvert$も$O(\\varepsilon x + E(xe^\\varepsilon, \\varepsilon) + E(xe^{-\\varepsilon}, \\varepsilon))$（具体的には$(e - 1)\\varepsilon x + \\max\\bigl(E(xe^\\varepsilon, \\varepsilon),\\, E(xe^{-\\varepsilon}, \\varepsilon)\\bigr)$）で抑えられる」という**平滑化から生の階段への帰着公式**を導け（なお第VIII部の<!--ch:smoothed-reduction-->[第43章](../chapters/ch43-landau-theorem-and-smoothed-reduction.md)<!--/ch-->や第IX部の<!--ch:quadratic-twist-reduction-->[第51章](../chapters/ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->の片側帰着では軟化子幅$\\varepsilon$の挟み撃ちではなく別の実重みとメリン変換を用いるが、平滑化量を介して元の素数分布を制御する考え方の初等的な比較例である）。

::: details ヒント
1. $u \\in [-\\varepsilon, \\varepsilon]$のとき$x e^{-\\varepsilon} \\le x e^{-u} \\le x e^{\\varepsilon}$ゆえ、単調性より$\\psi(x e^{-\\varepsilon}) \\le \\psi(x e^{-u}) \\le \\psi(x e^{\\varepsilon})$。ここに$\\rho_\\varepsilon(u) \\ge 0$と$\\int_{-\\varepsilon}^\\varepsilon \\rho_\\varepsilon(u)\\,du = 1$を使えば一撃！
2. まず$y = x e^\\varepsilon$に(1)の左側の不等式を適用すると$\\psi(x) = \\psi(y e^{-\\varepsilon}) \\le \\psi_\\varepsilon(y) = \\psi_\\varepsilon(x e^\\varepsilon)$！ まったく同様に$z = x e^{-\\varepsilon}$に(1)の右側の不等式を適用すると$\\psi_\\varepsilon(x e^{-\\varepsilon}) \\le \\psi(z e^\\varepsilon) = \\psi(x)$が得られる。すなわち$\\psi_\\varepsilon(x e^{-\\varepsilon}) \\le \\psi(x) \\le \\psi_\\varepsilon(x e^\\varepsilon)$である！ ここに$\\psi_\\varepsilon(y) - y = (\\psi_\\varepsilon(y) - \\text{主項})$の上界と$\\varepsilon \\in (0, 1]$での$e^{\\pm\\varepsilon} = 1 + O(\\varepsilon)$を組み合わせよう。
:::

::: details 解答
1. $\\psi(t) = \\sum_{n \\le t} \\Lambda(n)$は$\\Lambda(n) \\ge 0$ゆえ$(0, \\infty)$上で単調非減少関数である。任意の$u \\in [-\\varepsilon, \\varepsilon]$に対して$-\\varepsilon \\le -u \\le \\varepsilon$であるから$x e^{-\\varepsilon} \\le x e^{-u} \\le x e^{\\varepsilon}$、したがって

   $$
   \\psi(x e^{-\\varepsilon})
   \\le \\psi(x e^{-u})
   \\le \\psi(x e^{\\varepsilon}).
   $$

   さらに$\\rho_\\varepsilon(u) \\ge 0$と$\\int_{-\\varepsilon}^\\varepsilon \\rho_\\varepsilon(u)\\,du = 1$より、この不等式の両辺に$\\rho_\\varepsilon(u)$を掛けて$[-\\varepsilon, \\varepsilon]$で積分すれば、

   $$
   \\begin{aligned}
   \\psi(x e^{-\\varepsilon})
   &= \\int_{-\\varepsilon}^{\\varepsilon} \\psi(x e^{-\\varepsilon})\\rho_\\varepsilon(u)\\,du \\\\
   &\\le \\psi_\\varepsilon(x) \\\\
   &\\le \\int_{-\\varepsilon}^{\\varepsilon} \\psi(x e^{\\varepsilon})\\rho_\\varepsilon(u)\\,du
   = \\psi(x e^{\\varepsilon})
   \\end{aligned}
   $$

   を得る。

2. いま示した(1)の右半分の不等式を$x_- := x e^{-\\varepsilon}$に対して適用し、左半分の不等式を$x_+ := x e^{\\varepsilon}$に対して適用すると、$x_- e^\\varepsilon = x$および$x_+ e^{-\\varepsilon} = x$であるから（任意の$x > 0,\\ \\varepsilon > 0$に対して）、

   $$
   \\psi_\\varepsilon(x e^{-\\varepsilon})
   \\le \\psi(x)
   \\le \\psi_\\varepsilon(x e^{\\varepsilon})
   $$

   という挟み撃ち不等式が得られる。一方で(1)より$\\psi(x e^{-\\varepsilon}) \\le \\psi_\\varepsilon(x) \\le \\psi(x e^\\varepsilon)$であり、また単調性より$\\psi(x e^{-\\varepsilon}) \\le \\psi(x) \\le \\psi(x e^\\varepsilon)$も成り立つため、2数$\\psi(x)$と$\\psi_\\varepsilon(x)$はともに区間$[\\psi(x e^{-\\varepsilon}), \\psi(x e^{\\varepsilon})]$に属する。ゆえに両者の差の絶対値は区間の長さ以下となり、

   $$
   \\bigl\\lvert \\psi(x) - \\psi_\\varepsilon(x)\\bigr\\rvert
   \\le \\psi(x e^{\\varepsilon}) - \\psi(x e^{-\\varepsilon})
   $$

   が直ちに導かれる。

   さらに、$\\varepsilon \\in (0, 1]$のもとで任意の誤差上界$\\lvert \\psi_\\varepsilon(y) - y\\rvert \\le E(y, \\varepsilon)$が利用できたとすると、上の挟み撃ち不等式$\\psi_\\varepsilon(x_-) \\le \\psi(x) \\le \\psi_\\varepsilon(x_+)$から、まず上界側として

   $$
   \\begin{aligned}
   \\psi(x) - x
   &\\le \\psi_\\varepsilon(x e^\\varepsilon) - x \\\\
   &= \\bigl(\\psi_\\varepsilon(x e^\\varepsilon) - x e^\\varepsilon\\bigr) + x(e^\\varepsilon - 1) \\\\
   &\\le E(x e^\\varepsilon, \\varepsilon) + (e - 1)\\varepsilon x
   \\end{aligned}
   $$

   （$\\varepsilon \\in (0, 1]$上の凸性より$0 < e^\\varepsilon - 1 \\le (e - 1)\\varepsilon$を用いた）、また下界側として$0 < 1 - e^{-\\varepsilon} \\le \\varepsilon$より

   $$
   \\begin{aligned}
   \\psi(x) - x
   &\\ge \\psi_\\varepsilon(x e^{-\\varepsilon}) - x \\\\
   &= \\bigl(\\psi_\\varepsilon(x e^{-\\varepsilon}) - x e^{-\\varepsilon}\\bigr) - x(1 - e^{-\\varepsilon}) \\\\
   &\\ge -E(x e^{-\\varepsilon}, \\varepsilon) - \\varepsilon x
   \\end{aligned}
   $$

   が従う。両者を合わせれば、$\\lvert \\psi(x) - x\\rvert \\le (e - 1)\\varepsilon x + \\max\\bigl(E(x e^\\varepsilon, \\varepsilon),\\, E(x e^{-\\varepsilon}, \\varepsilon)\\bigr)$という簡潔で強力な帰着公式が得られ、平滑化素数和$\\psi_\\varepsilon$の誤差評価を解くだけで自動的に元の鋭い階段関数$\\psi(x)$の誤差評価が得られることが完全に理解できる！$\\blacksquare$
:::
`,Xe={"fig-23-01":Ie};export{Xe as figures,ze as rawExerciseMarkdown,qe as rawMarkdown};
