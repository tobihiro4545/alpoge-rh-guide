import{r as u,j as e,M as n}from"./index-Ckdvc-NH.js";import{c as Ae}from"./complexZeta-Bx_Ih30y.js";import"./katex-Dc8nsIP1.js";const fe=2*Math.PI,De=Math.log(Math.PI),V=[14.134725141734695,21.022039638771556,25.01085758014569,30.424876125859512,32.93506158773919,37.586178158825675,40.9187190121475,43.327073280915,48.00515088116716,49.7738324776723],ze=V.slice(0,5),Be=["₀","₁","₂","₃","₄","₅","₆","₇","₈","₉"],Oe={"-":"⁻",0:"⁰",1:"¹",2:"²",3:"³",4:"⁴",5:"⁵",6:"⁶",7:"⁷",8:"⁸",9:"⁹"};function ee($){return String($).split("").map(h=>{const o=Number(h);return Number.isInteger(o)&&o>=0&&o<=9?Be[o]:h}).join("")}function Ve($){return String($).split("").map(h=>Oe[h]??h).join("")}function te($,h,o){return Math.max(h,Math.min(o,$))}function q($,h,o,m,v){const _=Number.isFinite($)?te($,o,m):o,l=Math.round(_/h)*h,p=te(Number(l.toFixed(v)),o,m);return Math.abs(p)<1e-12?0:p}function pe($,h=4){if(!Number.isFinite($))return"—";const o=.5*Math.pow(10,-h),m=Math.abs($)<o?0:$;return`${m<0?"−":""}${Math.abs(m).toFixed(h)}`}function Ee($,h=4){if(!Number.isFinite($))return"—";const o=.5*Math.pow(10,-h),m=Math.abs($)<o?0:$;return`${m<0?"−":m>0?"+":""}${Math.abs(m).toFixed(h)}`}function Re($){if(Math.abs($)<1e-9)return"0";const h=$<0?"−":"",o=Math.abs($);return Math.abs(o-Math.round(o))<1e-6?`${h}${Math.round(o)}`:Math.abs(o*10-Math.round(o*10))<1e-5?`${h}${o.toFixed(1)}`:`${h}${o.toFixed(2)}`}function Ye($){if(!Number.isFinite($))return"—";if($===0)return"0";if($<1e-14)return"< 10⁻¹⁴";if($<1e-4){const h=Math.floor(Math.log10($));return`${($/Math.pow(10,h)).toFixed(2)} × 10${Ve(h)}`}return $.toFixed(6)}function Ue($,h=4){if($===null||!Number.isFinite($.re)||!Number.isFinite($.im))return"—";const o=.5*Math.pow(10,-h),m=Math.abs($.re)<o?0:$.re,v=Math.abs($.im)<o?0:$.im,_=`${m<0?"−":""}${Math.abs(m).toFixed(h)}`,l=v<0?" − ":" + ",p=`${Math.abs(v).toFixed(h)}i`;return`${_}${l}${p}`}function _e($,h){const o=pe($,2),m=h<0?" − ":" + ";return`${o}${m}${Math.abs(h).toFixed(2)}i`}function ge($,h,o=!0){const[m,v]=u.useState(h);return u.useEffect(()=>{if(!o)return;const _=$.current;if(!_)return;const l=T=>{T>0&&v(T)};if(l(_.getBoundingClientRect().width),typeof ResizeObserver>"u"){const T=()=>l(_.getBoundingClientRect().width);return window.addEventListener("resize",T),()=>window.removeEventListener("resize",T)}const p=new ResizeObserver(T=>{for(const z of T)l(z.contentRect.width)});return p.observe(_),()=>p.disconnect()},[$,o]),m}const Te=0,je=1,ve=.01,ye=1,ke=20,Ne=.05,Ce=.75,Ze=12,Ke=[{id:"general",label:"仮想4つ組 (0.75, 12.0)",beta:.75,gamma:12},{id:"critical",label:"臨界線へ退化 (0.50, 12.0)",beta:.5,gamma:12},{id:"left",label:"左寄り仮想点 (0.20, 15.0)",beta:.2,gamma:15},{id:"boundary",label:"閉帯境界 (1.00, 10.0)",beta:1,gamma:10},{id:"near-line",label:"臨界線近く (0.56, 8.0)",beta:.56,gamma:8}];function Qe(){const $=u.useId(),h=u.useRef(null),o=u.useRef(null),m=u.useRef(!1),_=ge(h,560)<400,[l,p]=u.useState(Ce),[T,z]=u.useState(Ze),f=Math.abs(l-.5)<1e-9,r=Math.abs(l)<1e-9||Math.abs(l-1)<1e-9,M=Number((1-l).toFixed(4)),I=Math.abs(1-2*l),K=f?2:4,P=u.useCallback(()=>{p(Ce),z(Ze)},[]),X=u.useCallback(c=>{p(c.beta),z(c.gamma)},[]),B=u.useCallback(c=>Math.abs(l-c.beta)<1e-4&&Math.abs(T-c.gamma)<.001,[l,T]),a=u.useMemo(()=>{const c=_?{W:300,H:284,padL:42,padR:16,padT:20,padB:38,tickFs:11,labelFs:11.5}:{W:620,H:316,padL:52,padR:22,padT:22,padB:42,tickFs:11.5,labelFs:12},C=c.W-c.padL-c.padR,W=c.H-c.padT-c.padB,R=-.35,se=1.35,xe=-22,$e=22,Z=Se=>c.padL+(Se-R)/(se-R)*C,ie=Se=>c.padT+($e-Se)/($e-xe)*W,qe=_?[0,.5,1]:[-.25,0,.25,.5,.75,1,1.25],Xe=[-20,-10,0,10,20],We={x:Z(l),y:ie(T)},Ie={x:Z(1-l),y:ie(T)},Pe={x:Z(l),y:ie(-T)},Ge={x:Z(1-l),y:ie(-T)},He={x:Z(.5),y:ie(0)};return{dims:c,plotW:C,plotH:W,minX:R,maxX:se,minY:xe,maxY:$e,mapX:Z,mapY:ie,xTicks:qe,yTicks:Xe,pRho:We,pMirror:Ie,pConj:Pe,pPointSym:Ge,pCenter:He}},[_,l,T]),y=u.useCallback((c,C)=>{const W=o.current;if(!W)return;const R=W.getBoundingClientRect();if(R.width<=0||R.height<=0)return;const se=(c-R.left)/R.width*a.dims.W,xe=(C-R.top)/R.height*a.dims.H,$e=a.minX+(se-a.dims.padL)/a.plotW*(a.maxX-a.minX),Z=a.maxY-(xe-a.dims.padT)/a.plotH*(a.maxY-a.minY);p(q($e,ve,Te,je,2)),z(q(Math.abs(Z),Ne,ye,ke,2))},[a]),i=u.useCallback(c=>{m.current=!0,c.currentTarget.setPointerCapture(c.pointerId),y(c.clientX,c.clientY)},[y]),d=u.useCallback(c=>{m.current&&y(c.clientX,c.clientY)},[y]),ae=u.useCallback(c=>{m.current=!1,c.currentTarget.hasPointerCapture(c.pointerId)&&c.currentTarget.releasePointerCapture(c.pointerId)},[]),be=u.useCallback(c=>{const C=c.shiftKey?.01:.05,W=c.shiftKey?.1:.5;c.key==="ArrowRight"?(c.preventDefault(),p(R=>q(R+C,ve,Te,je,2))):c.key==="ArrowLeft"?(c.preventDefault(),p(R=>q(R-C,ve,Te,je,2))):c.key==="ArrowUp"?(c.preventDefault(),z(R=>q(R+W,Ne,ye,ke,2))):c.key==="ArrowDown"?(c.preventDefault(),z(R=>q(R-W,Ne,ye,ke,2))):c.key==="Home"&&(c.preventDefault(),p(.5))},[]),me=`${$}-quad-beta`,ce=`${$}-quad-gamma`,b=`${$}-quad-clip`,k=f?"is-ok":r?"is-amber":"is-info",g=f?"仮想点：臨界線上（2点対に退化）":r?"仮想点：閉帯境界上（開帯の外縁・4つ組）":"仮想点：臨界帯内の仮定4つ組（思考実験）",Q=l>.5,he=f||Q?"start":"end",de=f||Q?10:-10,re=Q?"end":"start",s=Q?-10:10,x=Math.abs(a.pConj.y-a.pRho.y),N=Math.abs(a.pRho.x-a.pMirror.x),L=Math.max(0,(20-x)/2),G=te(a.pRho.y+4-L,a.dims.padT+14,a.dims.padT+a.plotH-6),H=te(a.pConj.y+4+L,a.dims.padT+14,a.dims.padT+a.plotH-6),O=!f&&(I<=.06||N<18),E=!f&&(N<18||x<18),t=x<20?5:8.5,j=x<20?2.5:4.2,S=E?4.2:6.5,F=E?4.8:7,w=E?3.8:5.5,D=E?4.8:7.2,Y=E?2:3;return e.jsxs("section",{className:"ch13-fig","aria-label":"対話型図解 17.1：非自明零点の4つ組対称性と臨界線への退化",children:[e.jsxs("div",{className:"ch13-head",children:[e.jsx("h4",{className:"ch13-title",children:"対話型図解 17.1：非自明零点の4つ組対称性と臨界線への退化"}),e.jsxs("p",{className:"ch13-sub",children:["関数等式 ",e.jsx(n,{tex:"\\xi(s) = \\xi(1 - s)"})," と共役対称性"," ",e.jsx(n,{tex:"\\xi(\\overline{s}) = \\overline{\\xi(s)}"})," が課す幾何学的制約を確認する",e.jsx("strong",{children:"思考実験"}),"です。 仮想の零点候補 ",e.jsx(n,{tex:"\\rho = \\beta + i\\gamma"})," を動かして、もし臨界線外に零点があれば4つ組"," ",e.jsx(n,{tex:"\\{\\rho, 1-\\overline{\\rho}, \\overline{\\rho}, 1-\\rho\\}"})," が必ず揃うことと、",e.jsx(n,{tex:"\\beta = \\frac{1}{2}"})," で2点対へ退化する様子を観察しましょう（実在の臨界線外零点を示すものではありません）。"]})]}),e.jsxs("div",{className:"ch13-toolbar",children:[e.jsxs("div",{className:"ch13-toolbar-top",children:[e.jsx("span",{className:"ch13-toolbar-label",children:"すぐ試せる例"}),e.jsxs("div",{className:"ch13-toolbar-actions",children:[e.jsx("span",{className:`ch13-status-pill ${k}`,children:g}),e.jsx("button",{type:"button",className:"ch13-chip-btn is-reset",onClick:P,children:"初期値へ戻す"})]})]}),e.jsx("div",{className:"ch13-btn-row",role:"group","aria-label":"仮想零点配置の代表例",children:Ke.map(c=>{const C=B(c);return e.jsx("button",{type:"button",className:`ch13-chip-btn${C?" is-active":""}`,"aria-pressed":C,onClick:()=>X(c),children:c.label},c.id)})})]}),e.jsx("div",{className:"ch13-single-panel",children:e.jsxs("div",{className:"ch13-plot-card",children:[e.jsxs("div",{className:"ch13-plot-head",children:[e.jsxs("span",{className:"ch13-plot-heading",children:["複素 ",e.jsx(n,{tex:"s = \\sigma + it"})," 平面：閉帯"," ",e.jsx(n,{tex:"0 \\le \\sigma \\le 1"})," と仮想4つ組"]}),e.jsx("span",{className:"ch13-plot-note",children:"図内ドラッグ／矢印キー（Shiftで微調整・Homeで臨界線へ）"})]}),e.jsx("div",{ref:h,className:"ch13-svg-wrap",children:e.jsxs("svg",{ref:o,className:"ch13-svg is-interactive",viewBox:`0 0 ${a.dims.W} ${a.dims.H}`,tabIndex:0,role:"application","aria-label":`仮想零点候補 ρ = ${_e(l,T)} の対称配置。現在 ${K} 点（${g}）。ドラッグまたは矢印キーで実部 β と虚部 γ を変更できます。`,onPointerDown:i,onPointerMove:d,onPointerUp:ae,onPointerCancel:ae,onKeyDown:be,children:[e.jsx("defs",{children:e.jsx("clipPath",{id:b,children:e.jsx("rect",{x:a.dims.padL,y:a.dims.padT,width:a.plotW,height:a.plotH})})}),e.jsx("rect",{x:a.dims.padL,y:a.dims.padT,width:a.plotW,height:a.plotH,fill:"var(--bg-sub)"}),e.jsx("rect",{x:a.dims.padL,y:a.dims.padT,width:Math.max(0,a.mapX(0)-a.dims.padL),height:a.plotH,fill:"var(--ch13-forbid-fill)"}),e.jsx("rect",{x:a.mapX(1),y:a.dims.padT,width:Math.max(0,a.dims.padL+a.plotW-a.mapX(1)),height:a.plotH,fill:"var(--ch13-forbid-fill)"}),e.jsx("rect",{x:a.mapX(0),y:a.dims.padT,width:a.mapX(1)-a.mapX(0),height:a.plotH,fill:"var(--ch13-strip-fill)"}),a.xTicks.map(c=>{const C=a.mapX(c),W=Math.abs(c)<1e-6||Math.abs(c-1)<1e-6,R=Math.abs(c-.5)<1e-6;return e.jsxs("g",{children:[e.jsx("line",{x1:C,y1:a.dims.padT,x2:C,y2:a.dims.padT+a.plotH,stroke:R?"var(--ch13-secondary)":W?"var(--ch13-axis)":"var(--ch13-grid)",strokeWidth:R?1.8:W?1.3:1,strokeDasharray:R?"6 3":W?"4 3":void 0}),e.jsx("text",{x:C,y:a.dims.padT+a.plotH+16,textAnchor:"middle",fontSize:a.dims.tickFs,fill:R?"var(--ch13-secondary)":"var(--text-sub)",fontWeight:R?700:500,children:Re(c)})]},`x-${c}`)}),a.yTicks.map(c=>{const C=a.mapY(c),W=c===0;return e.jsxs("g",{children:[e.jsx("line",{x1:a.dims.padL,y1:C,x2:a.dims.padL+a.plotW,y2:C,stroke:W?"var(--ch13-axis)":"var(--ch13-grid)",strokeWidth:W?1.3:1}),e.jsx("text",{x:a.dims.padL-7,y:C+4,textAnchor:"end",fontSize:a.dims.tickFs,fill:"var(--text-sub)",children:c===0?"0":`${Re(c)}i`})]},`y-${c}`)}),e.jsxs("g",{clipPath:`url(#${b})`,children:[e.jsxs("g",{stroke:"var(--ch13-secondary)",strokeWidth:1.6,children:[e.jsx("line",{x1:a.pCenter.x-5,y1:a.pCenter.y,x2:a.pCenter.x+5,y2:a.pCenter.y}),e.jsx("line",{x1:a.pCenter.x,y1:a.pCenter.y-5,x2:a.pCenter.x,y2:a.pCenter.y+5})]}),f?e.jsxs(e.Fragment,{children:[e.jsx("line",{x1:a.pRho.x,y1:a.pRho.y,x2:a.pConj.x,y2:a.pConj.y,stroke:"var(--ch13-secondary)",strokeWidth:2.2}),e.jsx("circle",{cx:a.pRho.x,cy:a.pRho.y,r:t,fill:"var(--bg-main)",stroke:"var(--ch13-secondary)",strokeWidth:2.2}),e.jsx("circle",{cx:a.pRho.x,cy:a.pRho.y,r:j,fill:"var(--ch13-primary)"}),e.jsx("circle",{cx:a.pConj.x,cy:a.pConj.y,r:t,fill:"var(--bg-main)",stroke:"var(--ch13-amber)",strokeWidth:2.2}),e.jsx("circle",{cx:a.pConj.x,cy:a.pConj.y,r:j,fill:"var(--ch13-rose)"}),e.jsx("text",{x:a.pRho.x+12,y:G,textAnchor:"start",fontSize:a.dims.labelFs,fontWeight:700,fill:"var(--text-main)",className:"ch13-svg-math",children:"ρ = 1 − ρ̄"}),e.jsx("text",{x:a.pConj.x+12,y:H,textAnchor:"start",fontSize:a.dims.labelFs,fontWeight:700,fill:"var(--text-main)",className:"ch13-svg-math",children:"ρ̄ = 1 − ρ"})]}):e.jsxs(e.Fragment,{children:[e.jsx("line",{x1:a.pRho.x,y1:a.pRho.y,x2:a.pMirror.x,y2:a.pMirror.y,stroke:"var(--ch13-secondary)",strokeWidth:1.6,strokeDasharray:"5 3"}),e.jsx("line",{x1:a.pConj.x,y1:a.pConj.y,x2:a.pPointSym.x,y2:a.pPointSym.y,stroke:"var(--ch13-secondary)",strokeWidth:1.6,strokeDasharray:"5 3"}),e.jsx("line",{x1:a.pRho.x,y1:a.pRho.y,x2:a.pConj.x,y2:a.pConj.y,stroke:"var(--ch13-rose)",strokeWidth:1.5,strokeDasharray:"2 3"}),e.jsx("line",{x1:a.pMirror.x,y1:a.pMirror.y,x2:a.pPointSym.x,y2:a.pPointSym.y,stroke:"var(--ch13-rose)",strokeWidth:1.5,strokeDasharray:"2 3"}),e.jsx("line",{x1:a.pRho.x,y1:a.pRho.y,x2:a.pPointSym.x,y2:a.pPointSym.y,stroke:"var(--ch13-amber)",strokeWidth:1.5,opacity:.85}),e.jsx("line",{x1:a.pMirror.x,y1:a.pMirror.y,x2:a.pConj.x,y2:a.pConj.y,stroke:"var(--ch13-amber)",strokeWidth:1.2,opacity:.45}),e.jsx("circle",{cx:a.pRho.x,cy:a.pRho.y,r:S,fill:"var(--ch13-primary)",stroke:"var(--bg-main)",strokeWidth:1.8}),e.jsx("polygon",{points:`${a.pMirror.x},${a.pMirror.y-F} ${a.pMirror.x+F},${a.pMirror.y} ${a.pMirror.x},${a.pMirror.y+F} ${a.pMirror.x-F},${a.pMirror.y}`,fill:"var(--ch13-secondary)",stroke:"var(--bg-main)",strokeWidth:1.5}),e.jsx("rect",{x:a.pConj.x-w,y:a.pConj.y-w,width:w*2,height:w*2,fill:"var(--bg-main)",stroke:"var(--ch13-rose)",strokeWidth:2.2}),e.jsx("circle",{cx:a.pPointSym.x,cy:a.pPointSym.y,r:D,fill:"var(--bg-main)",stroke:"var(--ch13-amber)",strokeWidth:2.2}),e.jsx("circle",{cx:a.pPointSym.x,cy:a.pPointSym.y,r:Y,fill:"var(--ch13-amber)"}),e.jsx("text",{x:a.pRho.x+de,y:G,textAnchor:he,fontSize:a.dims.labelFs,fontWeight:700,fill:"var(--ch13-primary)",className:"ch13-svg-math",children:"ρ"}),e.jsx("text",{x:a.pMirror.x+s,y:G,textAnchor:re,fontSize:a.dims.labelFs,fontWeight:700,fill:"var(--ch13-secondary)",className:"ch13-svg-math",children:"1 − ρ̄"}),e.jsx("text",{x:a.pConj.x+de,y:H,textAnchor:he,fontSize:a.dims.labelFs,fontWeight:700,fill:"var(--ch13-rose)",className:"ch13-svg-math",children:"ρ̄"}),e.jsx("text",{x:a.pPointSym.x+s,y:H,textAnchor:re,fontSize:a.dims.labelFs,fontWeight:700,fill:"var(--ch13-amber)",className:"ch13-svg-math",children:"1 − ρ"})]})]}),e.jsx("rect",{x:a.dims.padL,y:a.dims.padT,width:a.plotW,height:a.plotH,fill:"none",stroke:"var(--border)"}),e.jsx("text",{x:a.dims.padL+a.plotW*.5,y:a.dims.H-6,textAnchor:"middle",fontSize:a.dims.labelFs,fill:"var(--text-sub)",children:"実部 σ = Re(s)"}),e.jsx("text",{x:14,y:a.dims.padT+a.plotH*.5,textAnchor:"middle",fontSize:a.dims.labelFs,fill:"var(--text-sub)",transform:`rotate(-90 14 ${a.dims.padT+a.plotH*.5})`,children:"虚部 t = Im(s)"})]})}),e.jsxs("div",{className:"ch13-legend",children:[e.jsxs("span",{className:"ch13-legend-item",children:[e.jsx("span",{className:"ch13-swatch-dot",style:{backgroundColor:"var(--ch13-primary)"}}),"仮想点 ",e.jsx(n,{tex:"\\rho"})]}),e.jsxs("span",{className:"ch13-legend-item",children:[e.jsx("span",{className:"ch13-swatch-diamond",style:{backgroundColor:"var(--ch13-secondary)"}}),"臨界線鏡映 ",e.jsx(n,{tex:"1 - \\overline{\\rho}"})]}),e.jsxs("span",{className:"ch13-legend-item",children:[e.jsx("span",{className:"ch13-swatch-square",style:{color:"var(--ch13-rose)"}}),"共役 ",e.jsx(n,{tex:"\\overline{\\rho}"})]}),e.jsxs("span",{className:"ch13-legend-item",children:[e.jsx("span",{className:"ch13-swatch-double",style:{color:"var(--ch13-amber)"}}),"点対称 ",e.jsx(n,{tex:"1 - \\rho"})]}),e.jsxs("span",{className:"ch13-legend-item",children:[e.jsx("span",{className:"ch13-swatch-box",style:{backgroundColor:"var(--ch13-strip-fill)",color:"var(--ch13-axis)"}}),"臨界帯（開帯 ",e.jsx(n,{tex:"0 < \\sigma < 1"}),"）"]}),e.jsxs("span",{className:"ch13-legend-item",children:[e.jsx("span",{className:"ch13-swatch-dashed",style:{color:"var(--ch13-secondary)"}}),"臨界線 ",e.jsx(n,{tex:"\\sigma = \\frac{1}{2}"})]})]}),O&&e.jsx("p",{className:"ch13-help-note",style:{marginTop:6},children:"※ 臨界線近くでは図上の記号が重なって見えても異なる4点であり、下の座標欄で正確に区別できます。"})]})}),e.jsxs("div",{className:"ch13-bottom-grid",children:[e.jsxs("div",{className:"ch13-card",children:[e.jsx("h5",{className:"ch13-card-title",children:"仮想の零点候補を動かす"}),e.jsxs("div",{className:"ch13-control-block",children:[e.jsxs("label",{htmlFor:me,className:"ch13-control-label",children:[e.jsxs("span",{children:["仮想実部 ",e.jsx(n,{tex:"\\beta = \\operatorname{Re}(\\rho)"})]}),e.jsx("span",{className:"ch13-mono",children:l.toFixed(2)})]}),e.jsx("input",{id:me,className:"ch13-slider",type:"range",min:Te,max:je,step:ve,value:l,onChange:c=>p(q(Number(c.target.value),ve,Te,je,2))}),e.jsxs("div",{className:"ch13-btn-row",children:[e.jsx("button",{type:"button",className:`ch13-chip-btn is-sm${f?" is-active":""}`,"aria-pressed":f,onClick:()=>p(.5),children:"臨界線 β = 0.50 へ揃える"}),e.jsx("button",{type:"button",className:`ch13-chip-btn is-sm${Math.abs(l)<1e-9?" is-active":""}`,"aria-pressed":Math.abs(l)<1e-9,onClick:()=>p(0),children:"境界 β = 0"}),e.jsx("button",{type:"button",className:`ch13-chip-btn is-sm${Math.abs(l-1)<1e-9?" is-active":""}`,"aria-pressed":Math.abs(l-1)<1e-9,onClick:()=>p(1),children:"境界 β = 1"})]})]}),e.jsxs("div",{className:"ch13-control-block",children:[e.jsxs("label",{htmlFor:ce,className:"ch13-control-label",children:[e.jsxs("span",{children:["仮想虚部 ",e.jsx(n,{tex:"\\gamma = \\operatorname{Im}(\\rho)"})]}),e.jsx("span",{className:"ch13-mono",children:T.toFixed(2)})]}),e.jsx("input",{id:ce,className:"ch13-slider",type:"range",min:ye,max:ke,step:Ne,value:T,onChange:c=>z(q(Number(c.target.value),Ne,ye,ke,2))}),e.jsxs("p",{className:"ch13-help-note",children:["実区間 ",e.jsx(n,{tex:"[0, 1]"})," 上には非自明零点が存在しない（",e.jsx(n,{tex:"\\xi(\\sigma) > 0"}),"）ため、仮想点は ",e.jsx(n,{tex:"\\gamma > 0"})," に限定しています。"]})]}),e.jsx("div",{className:`ch13-insight-box${r?" is-amber":""}`,children:f?e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"臨界線への退化："}),e.jsx(n,{tex:"\\beta = \\frac{1}{2}"})," では"," ",e.jsx(n,{tex:"1 - \\overline{\\rho} = \\rho"})," かつ"," ",e.jsx(n,{tex:"1 - \\rho = \\overline{\\rho}"})," となるため、4つ組が2点対に縮退します。対称変換は零点の重複度を保ちますが、臨界線上で2点に合流しても「二重零点になる」という意味ではありません。リーマン予想はすべての非自明零点がこの退化配置にあるという主張です。"]}):r?e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"開帯（臨界帯）と閉帯の区別："}),e.jsx(n,{tex:"\\sigma > 1"}),"（オイラー積）と ",e.jsx(n,{tex:"\\sigma < 0"}),"（関数等式）を除外して得られるのは閉帯"," ",e.jsx(n,{tex:"0 \\le \\sigma \\le 1"})," です。",e.jsx(n,{tex:"s = 1"})," は"," ",e.jsx(n,{tex:"\\zeta(s)"})," の極で ",e.jsx(n,{tex:"\\xi(0) = \\xi(1) = \\frac{1}{2}"})," であり、境界線"," ",e.jsx(n,{tex:"\\sigma = 0, 1"})," 上の非自明零点を除外する証明（",e.jsx(n,{tex:"t \\in \\mathbb{R} \\setminus \\{0\\}"})," に限る"," ",e.jsx(n,{tex:"\\zeta(1 + it) \\ne 0"}),"）は後章に委ねられます。"]}):e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"仮定の4つ組（思考実験）："}),"もし ",e.jsx(n,{tex:"\\beta \\ne \\frac{1}{2}"})," に零点があれば、臨界線から等距離"," ",e.jsx(n,{tex:"\\lvert\\beta - \\frac{1}{2}\\rvert"})," だけ左右に開いた4頂点がすべて同じ重複度の零点になります。これは対称性の帰結であり、臨界線外に零点が存在する証拠ではありません。"]})})]}),e.jsxs("div",{className:"ch13-card",children:[e.jsx("h5",{className:"ch13-card-title",children:"対称点の座標と退化の読み取り"}),e.jsxs("div",{className:"ch13-subhead",children:[e.jsx("span",{children:"仮想配置の要約"}),e.jsx("span",{className:`ch13-kind-tag ${f?"is-exact":"is-approx"}`,children:f?"2点対（退化）":"4点組（仮想）"})]}),e.jsxs("dl",{className:"ch13-readout-list",children:[e.jsxs("div",{className:"ch13-readout-row",children:[e.jsxs("dt",{className:"ch13-readout-key",children:["仮想点 ",e.jsx(n,{tex:"\\rho = \\beta + i\\gamma"})]}),e.jsx("dd",{className:"ch13-readout-val is-primary",children:_e(l,T)})]}),e.jsxs("div",{className:"ch13-readout-row",children:[e.jsxs("dt",{className:"ch13-readout-key",children:["臨界線鏡映 ",e.jsx(n,{tex:"1 - \\overline{\\rho}"})]}),e.jsx("dd",{className:"ch13-readout-val is-secondary",children:_e(M,T)}),f&&e.jsxs("dd",{className:"ch13-readout-sub",children:[e.jsx(n,{tex:"\\rho"})," と一致"]})]}),e.jsxs("div",{className:"ch13-readout-row",children:[e.jsxs("dt",{className:"ch13-readout-key",children:["実軸鏡映（共役） ",e.jsx(n,{tex:"\\overline{\\rho}"})]}),e.jsx("dd",{className:"ch13-readout-val is-rose",children:_e(l,-T)})]}),e.jsxs("div",{className:"ch13-readout-row",children:[e.jsxs("dt",{className:"ch13-readout-key",children:["中心点対称 ",e.jsx(n,{tex:"1 - \\rho"})]}),e.jsx("dd",{className:"ch13-readout-val is-amber",children:_e(M,-T)}),f&&e.jsxs("dd",{className:"ch13-readout-sub",children:[e.jsx(n,{tex:"\\overline{\\rho}"})," と一致"]})]}),e.jsxs("div",{className:"ch13-readout-row is-highlight",children:[e.jsx("dt",{className:"ch13-readout-key",children:"異なる点の個数・横幅"}),e.jsxs("dd",{className:"ch13-readout-val",children:[K," 点（横幅 ",e.jsx(n,{tex:"\\lvert 1 - 2\\beta\\rvert"})," ="," ",I.toFixed(2),"）"]}),O&&e.jsx("dd",{className:"ch13-readout-sub",children:"図上の点が近接して重なって見えても、上の4座標のとおり相異なる4点です"})]}),e.jsxs("div",{className:"ch13-readout-row",children:[e.jsx("dt",{className:"ch13-readout-key",children:"所属領域"}),e.jsx("dd",{className:"ch13-readout-val",children:f?"臨界線上（σ = 1/2）":r?"閉帯の境界（σ = 0 または 1）":"臨界帯（開帯 0 < σ < 1）内"})]})]})]})]}),e.jsxs("div",{className:"ch13-questions-box",children:[e.jsx("p",{className:"ch13-questions-title",children:"数式と照らし合わせて観察してみよう"}),e.jsxs("ol",{className:"ch13-questions-list",children:[e.jsxs("li",{children:[e.jsx(n,{tex:"\\beta = 0.75"})," から ",e.jsx(n,{tex:"0.50"})," へ近づけると、長方形の横幅"," ",e.jsx(n,{tex:"\\lvert 1 - 2\\beta\\rvert"})," が縮み、ちょうど"," ",e.jsx(n,{tex:"\\beta = 0.50"})," で4頂点が2点対に合流する様子を確かめよう。"]}),e.jsxs("li",{children:[e.jsx(n,{tex:"\\beta = 0.75"})," と ",e.jsx(n,{tex:"\\beta = 0.25"})," で4点全体の集合が一致すること、また関数等式（点対称"," ",e.jsx(n,{tex:"1 - \\rho"}),"）と共役対称性（",e.jsx(n,{tex:"\\overline{\\rho}"}),"）の2つが揃って初めて臨界線鏡映"," ",e.jsx(n,{tex:"1 - \\overline{\\rho}"})," が生じることを確かめよう。"]})]})]}),e.jsxs("p",{className:"ch13-disclaimer",children:["※ 本図は定理（関数等式と共役対称性による零点の対称性）の幾何学的内容を示す思考実験です。対称性は零点の重複度を保ちますが、臨界線 ",e.jsx(n,{tex:"\\beta = \\frac{1}{2}"})," 上で4点が2点に合流しても二重零点を意味するわけではありません。スライダーで臨界線外（",e.jsx(n,{tex:"\\beta \\ne \\frac{1}{2}"}),"）の点を選べるのは「仮に零点があればどう並ぶか」を可視化するためであり、臨界線外の零点の存在を示すものではありません。"]})]})}const J=.5,A=50,oe=.01,we=35;function ue($){if(!Number.isFinite($)||$<=0)return null;const h=$/fe;return h*Math.log(h)-h+.875}function Je($){const h=Number.isFinite($)?te($,0,A):we,o=V.findIndex(M=>h===M),m=o>=0?o:null;let v,_,l;if(m!==null)v=m,_=m+1,l=m+.5;else{let M=0;for(let I=0;I<V.length;I+=1)V[I]<h&&(M+=1);v=M,_=M,l=M}let p=0,T=Number.POSITIVE_INFINITY;for(let M=0;M<V.length;M+=1){const I=Math.abs(h-V[M]);I<T&&(T=I,p=M)}const z=ue(h),f=z!==null?l-z:null,r=h>0?Math.log(h/fe)/fe:null;return{T:h,matchedZeroIndex:m,nValue:l,nLeft:v,nRight:_,smoothMain:z,residual:f,mainSlope:r,nearestZeroIndex:p}}const ea=[{id:"default",label:"基本（T = 35.00）",T:we},{id:"neg-dip",label:"主部が負（T = 6.28 ≈ 2π）",T:6.28},{id:"before-z1",label:"零点手前（T = 14.13）",T:14.13},{id:"on-z1",label:"γ₁ 上（中点 0.5）",T:V[0],isExactZero:!0},{id:"on-z10",label:"γ₁₀ 上（中点 9.5）",T:V[9],isExactZero:!0},{id:"max-T",label:"上限（T = 50.00）",T:50}],aa=(()=>{const $=[{T:0,mainVal:.875}],h=[1e-4,5e-4,.002,.008,.025,.06];for(const v of h){const _=ue(v);_!==null&&$.push({T:v,mainVal:_})}const o=.12,m=250;for(let v=0;v<=m;v+=1){const _=o+(A-o)*v/m,l=ue(_);l!==null&&$.push({T:_,mainVal:l})}return $})(),na=(()=>{const $=[0,...V,A],h=[1e-4,5e-4,.002,.008,.025,.06,.12],o=[];for(let m=0;m<$.length-1;m+=1){const v=$[m],_=$[m+1],l=m,p=[];if(m===0){p.push({T:0,r:-.875});for(const f of h){const r=ue(f);r!==null&&p.push({T:f,r:l-r})}}const T=m===0?.15:v,z=Math.max(12,Math.ceil((_-T)*5));for(let f=0;f<=z;f+=1){const r=T+(_-T)*f/z,M=ue(r);M!==null&&p.push({T:r,r:l-M})}o.push(p)}return o})();function ta(){const $=u.useId(),h=u.useRef(null),o=u.useRef(null),m=u.useRef(null),v=u.useRef(!1),_=ge(h,360),l=ge(o,360),p=_<360,T=l<360,[z,f]=u.useState(we),r=u.useMemo(()=>Je(z),[z]),M=te(Number(z.toFixed(2)),J,A),I=u.useCallback(()=>{f(we)},[]),K=u.useCallback(s=>{f(s.T)},[]),P=u.useCallback(s=>s.isExactZero?z===s.T:r.matchedZeroIndex===null&&Math.abs(z-s.T)<1e-6,[z,r.matchedZeroIndex]),X=r.matchedZeroIndex!==null?r.matchedZeroIndex:r.nearestZeroIndex,B=V[X],a=te(Number((B-.05).toFixed(2)),J,A),y=te(Number((B+.05).toFixed(2)),J,A),i=u.useMemo(()=>{const s=p?{W:300,H:256,padL:40,padR:12,padT:16,padB:36,tickFs:11,labelFs:11.5}:{W:400,H:286,padL:44,padR:14,padT:18,padB:38,tickFs:11.5,labelFs:12},x=s.W-s.padL-s.padR,N=s.H-s.padT-s.padB,L=0,G=A,H=-1,O=11,E=w=>s.padL+(w-L)/(G-L)*x,t=w=>s.padT+(O-w)/(O-H)*N,j=aa.map((w,D)=>`${D===0?"M":"L"} ${E(w.T).toFixed(2)} ${t(w.mainVal).toFixed(2)}`).join(" ");return{dims:s,plotW:x,plotH:N,minX:L,maxX:G,mapX:E,mapY:t,smoothPath:j,xTicks:[0,10,20,30,40,50],yTicks:[0,2,4,6,8,10]}},[p]),d=u.useMemo(()=>{const s=T?{W:300,H:256,padL:42,padR:12,padT:16,padB:36,tickFs:11,labelFs:11.5}:{W:400,H:286,padL:46,padR:14,padT:18,padB:38,tickFs:11.5,labelFs:12},x=s.W-s.padL-s.padR,N=s.H-s.padT-s.padB,L=0,G=A,H=-1.15,O=1.15,E=w=>s.padL+(w-L)/(G-L)*x,t=w=>s.padT+(O-w)/(O-H)*N,j=na.map(w=>w.map((D,Y)=>`${Y===0?"M":"L"} ${E(D.T).toFixed(2)} ${t(D.r).toFixed(2)}`).join(" "));return{dims:s,plotW:x,plotH:N,mapX:E,mapY:t,branchPaths:j,xTicks:[0,10,20,30,40,50],yTicks:[-1,-.5,0,.5,1]}},[T]),ae=u.useCallback(s=>{const x=m.current;if(!x)return;const N=x.getBoundingClientRect();if(N.width<=0)return;const L=(s-N.left)/N.width*i.dims.W,G=i.minX+(L-i.dims.padL)/i.plotW*(i.maxX-i.minX);f(q(G,oe,J,A,2))},[i]),be=u.useCallback(s=>{v.current=!0,s.currentTarget.setPointerCapture(s.pointerId),ae(s.clientX)},[ae]),me=u.useCallback(s=>{v.current&&ae(s.clientX)},[ae]),ce=u.useCallback(s=>{v.current=!1,s.currentTarget.hasPointerCapture(s.pointerId)&&s.currentTarget.releasePointerCapture(s.pointerId)},[]),b=u.useCallback(s=>{const x=s.shiftKey?.01:.5;s.key==="ArrowRight"||s.key==="ArrowUp"?(s.preventDefault(),f(N=>q(N+x,oe,J,A,2))):s.key==="ArrowLeft"||s.key==="ArrowDown"?(s.preventDefault(),f(N=>q(N-x,oe,J,A,2))):s.key==="PageUp"?(s.preventDefault(),f(N=>q(N+5,oe,J,A,2))):s.key==="PageDown"?(s.preventDefault(),f(N=>q(N-5,oe,J,A,2))):s.key==="Home"?(s.preventDefault(),f(J)):s.key==="End"&&(s.preventDefault(),f(A))},[]),k=`${$}-count-t`,g=`${$}-count-main-clip`,Q=`${$}-count-res-clip`,he=r.matchedZeroIndex!==null?"is-amber":r.smoothMain!==null&&r.smoothMain<0?"is-info":"is-ok",de=r.matchedZeroIndex!==null?`零点の高さ γ${ee(r.matchedZeroIndex+1)}（中点規約 N = ${r.nValue.toFixed(1)}）`:r.smoothMain!==null&&r.smoothMain<0?"2π 付近（理論主部がわずかに負）":`非零点高さ（N(T) = ${r.nValue}）`,re=[0,...V,A];return e.jsxs("section",{className:"ch13-fig","aria-label":"対話型図解 17.2：零点個数 N(T) の階段と理論主部",children:[e.jsxs("div",{className:"ch13-head",children:[e.jsxs("h4",{className:"ch13-title",children:["対話型図解 17.2：零点個数 ",e.jsx(n,{tex:"N(T)"})," の階段と理論主部"]}),e.jsxs("p",{className:"ch13-sub",children:[e.jsx(n,{tex:"0 < T \\le 50"})," における実測の階段関数 ",e.jsx(n,{tex:"N(T)"})," と、リーマン＝フォン・マンゴルトの公式の滑らかな主部"," ",e.jsx(n,{tex:"\\frac{T}{2\\pi}\\log\\frac{T}{2\\pi} - \\frac{T}{2\\pi} + \\frac{7}{8}"})," を比較します。 零点の高さ ",e.jsx(n,{tex:"\\gamma_k"}),"（近似データ値）へ直接移ると中点規約"," ",e.jsx(n,{tex:"N(\\gamma_k) = \\frac{1}{2}(N(\\gamma_k-) + N(\\gamma_k+))"})," の値と前後の段差を比べられます。"]})]}),e.jsxs("div",{className:"ch13-toolbar",children:[e.jsxs("div",{className:"ch13-toolbar-top",children:[e.jsx("span",{className:"ch13-toolbar-label",children:"すぐ試せる例"}),e.jsxs("div",{className:"ch13-toolbar-actions",children:[e.jsx("span",{className:`ch13-status-pill ${he}`,children:de}),e.jsx("button",{type:"button",className:"ch13-chip-btn is-reset",onClick:I,children:"初期値へ戻す"})]})]}),e.jsx("div",{className:"ch13-btn-row",role:"group","aria-label":"高さ T の代表例",children:ea.map(s=>{const x=P(s);return e.jsx("button",{type:"button",className:`ch13-chip-btn${s.isExactZero?" is-zero":""}${x?" is-active":""}`,"aria-pressed":x,onClick:()=>K(s),children:s.label},s.id)})})]}),e.jsxs("div",{className:"ch13-panels-grid",children:[e.jsxs("div",{className:"ch13-plot-card",children:[e.jsxs("div",{className:"ch13-plot-head",children:[e.jsxs("span",{className:"ch13-plot-heading",children:["階段 ",e.jsx(n,{tex:"N(T)"})," と滑らかな主部"]}),e.jsx("span",{className:"ch13-plot-note",children:"ドラッグ／矢印キーで T を移動"})]}),e.jsx("div",{ref:h,className:"ch13-svg-wrap",children:e.jsxs("svg",{ref:m,className:"ch13-svg is-interactive",viewBox:`0 0 ${i.dims.W} ${i.dims.H}`,tabIndex:0,role:"application","aria-label":`0 < T ≤ 50 の零点個数 N(T) と理論主部。現在 T = ${r.matchedZeroIndex!==null?r.T.toFixed(6):r.T.toFixed(2)}、N(T) = ${r.nValue}。`,onPointerDown:be,onPointerMove:me,onPointerUp:ce,onPointerCancel:ce,onKeyDown:b,children:[e.jsx("defs",{children:e.jsx("clipPath",{id:g,children:e.jsx("rect",{x:i.dims.padL,y:i.dims.padT,width:i.plotW,height:i.plotH})})}),e.jsx("rect",{x:i.dims.padL,y:i.dims.padT,width:i.plotW,height:i.plotH,fill:"var(--bg-sub)"}),i.xTicks.map(s=>{const x=i.mapX(s);return e.jsxs("g",{children:[e.jsx("line",{x1:x,y1:i.dims.padT,x2:x,y2:i.dims.padT+i.plotH,stroke:"var(--ch13-grid)",strokeWidth:1}),e.jsx("text",{x,y:i.dims.padT+i.plotH+16,textAnchor:"middle",fontSize:i.dims.tickFs,fill:"var(--text-sub)",children:s})]},`mx-${s}`)}),i.yTicks.map(s=>{const x=i.mapY(s),N=s===0;return e.jsxs("g",{children:[e.jsx("line",{x1:i.dims.padL,y1:x,x2:i.dims.padL+i.plotW,y2:x,stroke:N?"var(--ch13-axis)":"var(--ch13-grid)",strokeWidth:N?1.3:1}),e.jsx("text",{x:i.dims.padL-7,y:x+4,textAnchor:"end",fontSize:i.dims.tickFs,fill:"var(--text-sub)",children:s})]},`my-${s}`)}),e.jsxs("g",{clipPath:`url(#${g})`,children:[e.jsx("line",{x1:i.mapX(fe),y1:i.dims.padT,x2:i.mapX(fe),y2:i.dims.padT+i.plotH,stroke:"var(--ch13-muted)",strokeWidth:1,strokeDasharray:"2 3"}),e.jsx("text",{x:i.mapX(fe)+4,y:i.dims.padT+14,fontSize:10.5,fill:"var(--text-sub)",className:"ch13-svg-math",children:"2π"}),e.jsx("line",{x1:i.mapX(r.T),y1:i.dims.padT,x2:i.mapX(r.T),y2:i.dims.padT+i.plotH,stroke:"var(--ch13-amber)",strokeWidth:1.5,strokeDasharray:"4 2"}),e.jsx("path",{d:i.smoothPath,fill:"none",stroke:"var(--ch13-secondary)",strokeWidth:2.2,strokeDasharray:"6 3"}),re.slice(0,-1).map((s,x)=>{const N=re[x+1],L=i.mapY(x);return e.jsx("line",{x1:i.mapX(s),y1:L,x2:i.mapX(N),y2:L,stroke:"var(--ch13-primary)",strokeWidth:2.2},`step-${x}`)})]}),e.jsx("rect",{x:i.dims.padL,y:i.dims.padT,width:i.plotW,height:i.plotH,fill:"none",stroke:"var(--border)"}),V.map((s,x)=>{const N=i.mapX(s),L=i.mapY(x),G=i.mapY(x+.5),H=i.mapY(x+1),O=r.matchedZeroIndex===x;return e.jsxs("g",{children:[e.jsx("line",{x1:N,y1:L,x2:N,y2:H,stroke:"var(--ch13-primary)",strokeWidth:1,strokeDasharray:"2 2",opacity:.55}),e.jsx("circle",{cx:N,cy:L,r:2.5,fill:"var(--bg-main)",stroke:"var(--ch13-primary)",strokeWidth:1.3}),e.jsx("circle",{cx:N,cy:H,r:2.5,fill:"var(--bg-main)",stroke:"var(--ch13-primary)",strokeWidth:1.3}),e.jsx("circle",{cx:N,cy:G,r:O?4.8:2.9,fill:O?"var(--ch13-amber)":"var(--ch13-primary)",stroke:"var(--bg-main)",strokeWidth:O?1.5:.8})]},`jmp-${x}`)}),e.jsx("circle",{cx:i.mapX(0),cy:i.mapY(0),r:2.6,fill:"var(--bg-main)",stroke:"var(--ch13-primary)",strokeWidth:1.4}),e.jsx("circle",{cx:i.mapX(0),cy:i.mapY(.875),r:2.6,fill:"var(--bg-main)",stroke:"var(--ch13-secondary)",strokeWidth:1.4}),e.jsx("circle",{cx:i.mapX(r.T),cy:i.mapY(r.nValue),r:5.2,fill:"var(--ch13-amber)",stroke:"var(--bg-main)",strokeWidth:1.6}),r.smoothMain!==null&&e.jsx("polygon",{points:`${i.mapX(r.T)},${i.mapY(r.smoothMain)-5.5} ${i.mapX(r.T)+5.5},${i.mapY(r.smoothMain)} ${i.mapX(r.T)},${i.mapY(r.smoothMain)+5.5} ${i.mapX(r.T)-5.5},${i.mapY(r.smoothMain)}`,fill:"var(--ch13-secondary)",stroke:"var(--bg-main)",strokeWidth:1.3}),e.jsx("text",{x:i.dims.padL+i.plotW*.5,y:i.dims.H-6,textAnchor:"middle",fontSize:i.dims.labelFs,fill:"var(--text-sub)",children:"高さ T（0 < T ≤ 50）"})]})}),e.jsxs("div",{className:"ch13-legend",children:[e.jsxs("span",{className:"ch13-legend-item",children:[e.jsx("span",{className:"ch13-swatch-line",style:{backgroundColor:"var(--ch13-primary)"}}),"実測階段 ",e.jsx(n,{tex:"N(T)"})]}),e.jsxs("span",{className:"ch13-legend-item",children:[e.jsx("span",{className:"ch13-swatch-dot",style:{backgroundColor:"var(--ch13-primary)"}}),"中点値（",e.jsx(n,{tex:"T = \\gamma_k"}),"）"]}),e.jsxs("span",{className:"ch13-legend-item",children:[e.jsx("span",{className:"ch13-swatch-dashed",style:{color:"var(--ch13-secondary)"}}),"理論主部"]})]})]}),e.jsxs("div",{className:"ch13-plot-card",children:[e.jsxs("div",{className:"ch13-plot-head",children:[e.jsxs("span",{className:"ch13-plot-heading",children:["差 ",e.jsx(n,{tex:"N(T) - \\bigl(\\frac{T}{2\\pi}\\log\\frac{T}{2\\pi} - \\frac{T}{2\\pi} + \\frac{7}{8}\\bigr)"})]}),e.jsxs("span",{className:"ch13-plot-note",children:[e.jsx(n,{tex:"T \\to \\infty"})," で ",e.jsx(n,{tex:"S(T) + O(T^{-1})"})]})]}),e.jsx("div",{ref:o,className:"ch13-svg-wrap",children:e.jsxs("svg",{className:"ch13-svg",viewBox:`0 0 ${d.dims.W} ${d.dims.H}`,role:"img","aria-label":"N(T) と理論主部の差のグラフ。0 を挟んでおよそ ±1 の範囲で振動します。",children:[e.jsx("defs",{children:e.jsx("clipPath",{id:Q,children:e.jsx("rect",{x:d.dims.padL,y:d.dims.padT,width:d.plotW,height:d.plotH})})}),e.jsx("rect",{x:d.dims.padL,y:d.dims.padT,width:d.plotW,height:d.plotH,fill:"var(--bg-sub)"}),d.xTicks.map(s=>{const x=d.mapX(s);return e.jsxs("g",{children:[e.jsx("line",{x1:x,y1:d.dims.padT,x2:x,y2:d.dims.padT+d.plotH,stroke:"var(--ch13-grid)",strokeWidth:1}),e.jsx("text",{x,y:d.dims.padT+d.plotH+16,textAnchor:"middle",fontSize:d.dims.tickFs,fill:"var(--text-sub)",children:s})]},`rx-${s}`)}),d.yTicks.map(s=>{const x=d.mapY(s),N=s===0;return e.jsxs("g",{children:[e.jsx("line",{x1:d.dims.padL,y1:x,x2:d.dims.padL+d.plotW,y2:x,stroke:N?"var(--ch13-axis)":"var(--ch13-grid)",strokeWidth:N?1.4:1}),e.jsx("text",{x:d.dims.padL-7,y:x+4,textAnchor:"end",fontSize:d.dims.tickFs,fill:"var(--text-sub)",children:Re(s)})]},`ry-${s}`)}),e.jsxs("g",{clipPath:`url(#${Q})`,children:[e.jsx("line",{x1:d.mapX(r.T),y1:d.dims.padT,x2:d.mapX(r.T),y2:d.dims.padT+d.plotH,stroke:"var(--ch13-amber)",strokeWidth:1.5,strokeDasharray:"4 2"}),d.branchPaths.map((s,x)=>e.jsx("path",{d:s,fill:"none",stroke:"var(--ch13-rose)",strokeWidth:2},`rbr-${x}`))]}),e.jsx("rect",{x:d.dims.padL,y:d.dims.padT,width:d.plotW,height:d.plotH,fill:"none",stroke:"var(--border)"}),V.map((s,x)=>{const N=ue(s);if(N===null)return null;const L=d.mapX(s),G=d.mapY(x+.5-N),H=r.matchedZeroIndex===x;return e.jsx("circle",{cx:L,cy:G,r:H?4.8:2.6,fill:H?"var(--ch13-amber)":"var(--ch13-rose)",stroke:"var(--bg-main)",strokeWidth:H?1.4:.8},`rmid-${x}`)}),e.jsx("circle",{cx:d.mapX(0),cy:d.mapY(-.875),r:2.6,fill:"var(--bg-main)",stroke:"var(--ch13-rose)",strokeWidth:1.4}),r.residual!==null&&e.jsx("circle",{cx:d.mapX(r.T),cy:d.mapY(r.residual),r:5,fill:"var(--ch13-amber)",stroke:"var(--bg-main)",strokeWidth:1.6}),e.jsx("text",{x:d.dims.padL+d.plotW*.5,y:d.dims.H-6,textAnchor:"middle",fontSize:d.dims.labelFs,fill:"var(--text-sub)",children:"高さ T（0 < T ≤ 50）"})]})}),e.jsxs("div",{className:"ch13-legend",children:[e.jsxs("span",{className:"ch13-legend-item",children:[e.jsx("span",{className:"ch13-swatch-line",style:{backgroundColor:"var(--ch13-rose)"}}),"差 ",e.jsx(n,{tex:"N(T)"})," − 主部"]}),e.jsxs("span",{className:"ch13-legend-item",children:[e.jsx("span",{className:"ch13-swatch-dot",style:{backgroundColor:"var(--ch13-amber)"}}),"現在点（",e.jsx(n,{tex:"T"}),"）"]})]})]})]}),e.jsxs("div",{className:"ch13-bottom-grid",children:[e.jsxs("div",{className:"ch13-card",children:[e.jsx("h5",{className:"ch13-card-title",children:"高さ T の調整と零点への移動"}),e.jsxs("div",{className:"ch13-control-block",children:[e.jsxs("label",{htmlFor:k,className:"ch13-control-label",children:[e.jsxs("span",{children:["高さ ",e.jsx(n,{tex:"T"})]}),e.jsx("span",{className:"ch13-mono",children:r.matchedZeroIndex!==null?`γ${ee(r.matchedZeroIndex+1)} ≈ ${r.T.toFixed(6)}`:r.T.toFixed(2)})]}),e.jsx("input",{id:k,className:"ch13-slider",type:"range",min:J,max:A,step:oe,value:M,onChange:s=>f(q(Number(s.target.value),oe,J,A,2))}),e.jsxs("p",{className:"ch13-help-note",children:["スライダーは 0.01 刻み（例：",e.jsx(n,{tex:"T = 14.13"})," は第1零点の高さ"," ",e.jsx(n,{tex:"\\gamma_1 \\approx 14.134725"})," より小さく一致しません）。下の零点ボタンは掲載近似データをそのまま状態に保持します。"]})]}),e.jsxs("div",{className:"ch13-control-block",children:[e.jsx("span",{className:"ch13-toolbar-label",children:"零点の高さへ直接移動（最初の10個・近似データ）"}),e.jsx("div",{className:"ch13-btn-row",role:"group","aria-label":"最初の10個の零点へ移動",children:V.map((s,x)=>{const N=r.matchedZeroIndex===x;return e.jsxs("button",{type:"button",className:`ch13-chip-btn is-sm is-zero${N?" is-active":""}`,"aria-pressed":N,onClick:()=>f(s),children:["γ",ee(x+1)]},`zero-btn-${x}`)})})]}),e.jsxs("div",{className:"ch13-control-block",children:[e.jsxs("span",{className:"ch13-toolbar-label",children:["零点の高さ γ",ee(X+1),"（≈ ",B.toFixed(4),"）の前後を比較"]}),e.jsxs("div",{className:"ch13-btn-row",role:"group","aria-label":"零点の直前・零点上・直後の比較",children:[e.jsxs("button",{type:"button",className:`ch13-chip-btn is-sm${r.matchedZeroIndex===null&&Math.abs(z-a)<1e-6?" is-active":""}`,"aria-pressed":r.matchedZeroIndex===null&&Math.abs(z-a)<1e-6,onClick:()=>f(a),children:["直前（",a.toFixed(2),"）"]}),e.jsx("button",{type:"button",className:`ch13-chip-btn is-sm is-zero${r.matchedZeroIndex===X?" is-active":""}`,"aria-pressed":r.matchedZeroIndex===X,onClick:()=>f(B),children:"零点上（中点）"}),e.jsxs("button",{type:"button",className:`ch13-chip-btn is-sm${r.matchedZeroIndex===null&&Math.abs(z-y)<1e-6?" is-active":""}`,"aria-pressed":r.matchedZeroIndex===null&&Math.abs(z-y)<1e-6,onClick:()=>f(y),children:["直後（",y.toFixed(2),"）"]})]})]})]}),e.jsxs("div",{className:"ch13-card",children:[e.jsx("h5",{className:"ch13-card-title",children:"現在高さの読み取り"}),e.jsxs("div",{className:"ch13-subhead",children:[e.jsx("span",{children:"実測階段と理論主部の照合"}),e.jsx("span",{className:`ch13-kind-tag ${r.matchedZeroIndex!==null?"is-amber":"is-approx"}`,children:r.matchedZeroIndex!==null?"中点規約・近似データ":"数値データ比較"})]}),e.jsxs("dl",{className:"ch13-readout-list",children:[e.jsxs("div",{className:"ch13-readout-row",children:[e.jsxs("dt",{className:"ch13-readout-key",children:["高さ ",e.jsx(n,{tex:"T"})]}),e.jsx("dd",{className:"ch13-readout-val",children:r.matchedZeroIndex!==null?`${r.T.toFixed(6)}（γ${ee(r.matchedZeroIndex+1)} 近似値）`:r.T.toFixed(2)}),r.matchedZeroIndex===null&&Math.abs(r.T-B)<.25&&e.jsxs("dd",{className:"ch13-readout-sub",children:["最も近い零点の高さ γ",ee(X+1)," ≈ ",B.toFixed(6)," ",r.T<B?"より小さい":"より大きい"]})]}),e.jsxs("div",{className:"ch13-readout-row is-highlight",children:[e.jsxs("dt",{className:"ch13-readout-key",children:["実測個数 ",e.jsx(n,{tex:"N(T)"})]}),e.jsx("dd",{className:"ch13-readout-val is-primary",children:r.matchedZeroIndex!==null?r.nValue.toFixed(1):String(r.nValue)}),r.matchedZeroIndex!==null&&e.jsxs("dd",{className:"ch13-readout-sub",children:["中点規約：左極限 ",r.nLeft,"・右極限 ",r.nRight," の平均"]})]}),e.jsxs("div",{className:"ch13-readout-row",children:[e.jsxs("dt",{className:"ch13-readout-key",children:["理論主部 ",e.jsx(n,{tex:"\\frac{T}{2\\pi}\\log\\frac{T}{2\\pi} - \\frac{T}{2\\pi} + \\frac{7}{8}"})]}),e.jsx("dd",{className:"ch13-readout-val is-secondary",children:r.smoothMain!==null?pe(r.smoothMain,4):"未定義（T ≤ 0）"})]}),e.jsxs("div",{className:"ch13-readout-row",children:[e.jsxs("dt",{className:"ch13-readout-key",children:["差 ",e.jsx(n,{tex:"N(T)"})," − 主部"]}),e.jsx("dd",{className:"ch13-readout-val is-rose",children:r.residual!==null?Ee(r.residual,4):"—"}),e.jsx("dd",{className:"ch13-readout-sub",children:"T → ∞ で S(T) + O(1/T)（S(T) そのものではなく O(1/T) の誤差項を含みます）"})]}),e.jsxs("div",{className:"ch13-readout-row",children:[e.jsxs("dt",{className:"ch13-readout-key",children:["主部の傾き ",e.jsx(n,{tex:"\\frac{1}{2\\pi}\\log\\frac{T}{2\\pi}"})]}),e.jsx("dd",{className:"ch13-readout-val",children:r.mainSlope!==null?pe(r.mainSlope,4):"—"}),r.mainSlope!==null&&r.mainSlope<=0&&e.jsx("dd",{className:"ch13-readout-sub",children:"0 < T < 2π で主部は減少（傾き負）、T = 2π で傾き 0・最小値 −1/8 をとります（大 T の局所密度として読む領域ではありません）"})]})]}),e.jsxs("div",{className:"ch13-insight-box",children:[e.jsx("strong",{children:"データ範囲と境界："}),"11 番目の非自明零点の高さは ",e.jsx(n,{tex:"\\gamma_{11} \\approx 52.9703"})," にあるため、本図の描画範囲"," ",e.jsx(n,{tex:"0 < T \\le 50"})," には最初の 10 個がすべて収まります。",e.jsx(n,{tex:"T = 0"})," では"," ",e.jsx(n,{tex:"\\log(T/(2\\pi))"})," が未定義のため関数値はありませんが、グラフ左端は右極限（",e.jsx(n,{tex:"M \\to \\frac{7}{8}"}),"、",e.jsx(n,{tex:"N \\to 0"}),"、差 ",e.jsx(n,{tex:"\\to -\\frac{7}{8}"}),"）を白丸で示して描画しています。"]})]})]}),e.jsxs("div",{className:"ch13-questions-box",children:[e.jsx("p",{className:"ch13-questions-title",children:"数式と照らし合わせて観察してみよう"}),e.jsxs("ol",{className:"ch13-questions-list",children:[e.jsxs("li",{children:[e.jsx(n,{tex:"T = 6.28"})," を選び、理論主部が負になる様子を見よう。主部"," ",e.jsx(n,{tex:"M(6.28) \\approx -0.12499987"})," は表示上 ",e.jsx(n,{tex:"-0.1250"})," に丸められる。最小値"," ",e.jsx(n,{tex:"-\\frac{1}{8}"})," をとるのは ",e.jsx(n,{tex:"T = 2\\pi"})," のときだけだ。",e.jsx(n,{tex:"T = 6.28"})," での傾きと"," ",e.jsx(n,{tex:"N(T)"})," はそれぞれどうなっているだろう。"]}),e.jsxs("li",{children:[e.jsx(n,{tex:"T = 14.13"}),"（",e.jsx(n,{tex:"N = 0"}),"）、第1零点の高さ ",e.jsx(n,{tex:"\\gamma_1"}),"（中点"," ",e.jsx(n,{tex:"N = 0.5"}),"）、直後 ",e.jsx(n,{tex:"T = 14.18"}),"（",e.jsx(n,{tex:"N = 1"}),"）を切り替えて、階段の跳びと中点規約を確かめよう。"]}),e.jsxs("li",{children:["右パネルで、差 ",e.jsx(n,{tex:"N(T) - M(T)"})," が ",e.jsx(n,{tex:"0"})," の周りを小さな振幅で振動していることを観察しよう（この差は"," ",e.jsx(n,{tex:"T \\to \\infty"})," で ",e.jsx(n,{tex:"S(T) + O(1/T)"})," であり、特に小さい ",e.jsx(n,{tex:"T"})," では"," ",e.jsx(n,{tex:"S(T)"})," そのものと混同しないよう注意。一般の漸近挙動の証明は本編の定理によります）。"]})]})]}),e.jsxs("p",{className:"ch13-disclaimer",children:["※ 零点の虚部データは 48 桁精度の数値計算（mpmath、参照：LMFDB）を倍精度浮動小数点数として保持した近似値であり、厳密な記号値ではありません。",e.jsx(n,{tex:"0 < T \\le 50"})," の範囲での一致は数値確認であり、リーマン＝フォン・マンゴルトの公式（",e.jsx(n,{tex:"T \\to \\infty"})," の漸近評価）の証明は本編の偏角原理による議論に基づきます。"]})]})}const ne=0,U=35,le=.01,Fe=14,Me=[1/12,-1/360,1/1260,-1/1680,1/1188,-691/360360];function ra($){const o=.5*$,m=12;let v=0;for(let X=0;X<m;X+=1)v+=Math.atan2(o,.25+X);const _=.25+m,l=_*_+o*o,p=.5*Math.log(l),T=Math.atan2(o,_);let z=(_-.5)*T+o*p-o;const f=_/l,r=-o/l,M=f*f-r*r,I=2*f*r;let K=f,P=r;for(let X=0;X<Me.length;X+=1)if(z+=Me[X]*P,X+1<Me.length){const B=K*M-P*I,a=K*I+P*M;K=B,P=a}return z-v-.5*$*De}function Le($){const h=ra($),o=Ae(.5,$);if(o===null)return{t:$,theta:h,zeta:null,zValue:null,imagResidual:null,absZeta:null};const m=Math.cos(h),v=Math.sin(h),_=m*o.re-v*o.im,l=Math.abs(v*o.re+m*o.im),p=Math.hypot(o.re,o.im);return{t:$,theta:h,zeta:o,zValue:_,imagResidual:l,absZeta:p}}function sa(){const $=[];for(let m=0;m<=350;m+=1)$.push(Number((U*m/350).toFixed(4)));for(const m of ze)$.push(m);$.sort((m,v)=>m-v);const o=[];for(let m=0;m<$.length;m+=1){if(m>0&&$[m]-$[m-1]<1e-6)continue;const v=Le($[m]);v.zValue!==null&&o.push({t:v.t,zVal:v.zValue,theta:v.theta})}return o}function $a($,h,o){const m=[],v=[],_=o(0);for(let l=0;l<$.length-1;l+=1){const p=$[l],T=$[l+1],z=h(p.t),f=h(T.t),r=o(p.zVal),M=o(T.zVal);if(p.zVal>=0&&T.zVal>=0)m.push(`M ${z.toFixed(2)} ${_.toFixed(2)} L ${z.toFixed(2)} ${r.toFixed(2)} L ${f.toFixed(2)} ${M.toFixed(2)} L ${f.toFixed(2)} ${_.toFixed(2)} Z`);else if(p.zVal<=0&&T.zVal<=0)v.push(`M ${z.toFixed(2)} ${_.toFixed(2)} L ${z.toFixed(2)} ${r.toFixed(2)} L ${f.toFixed(2)} ${M.toFixed(2)} L ${f.toFixed(2)} ${_.toFixed(2)} Z`);else{const I=p.zVal/(p.zVal-T.zVal),K=p.t+I*(T.t-p.t),P=h(K);p.zVal>0?(m.push(`M ${z.toFixed(2)} ${_.toFixed(2)} L ${z.toFixed(2)} ${r.toFixed(2)} L ${P.toFixed(2)} ${_.toFixed(2)} Z`),v.push(`M ${P.toFixed(2)} ${_.toFixed(2)} L ${f.toFixed(2)} ${M.toFixed(2)} L ${f.toFixed(2)} ${_.toFixed(2)} Z`)):(v.push(`M ${z.toFixed(2)} ${_.toFixed(2)} L ${z.toFixed(2)} ${r.toFixed(2)} L ${P.toFixed(2)} ${_.toFixed(2)} Z`),m.push(`M ${P.toFixed(2)} ${_.toFixed(2)} L ${f.toFixed(2)} ${M.toFixed(2)} L ${f.toFixed(2)} ${_.toFixed(2)} Z`))}}return{posPath:m.join(" "),negPath:v.join(" ")}}const ia=[{id:"t0",label:"t = 0（Z(0) < 0）",t:0},{id:"t14",label:"t = 14（Z < 0）",t:14},{id:"z1",label:"γ₁ 近似（≈ 14.135）",t:ze[0],isApproxZero:!0},{id:"t15",label:"t = 15（Z > 0）",t:15},{id:"t23",label:"t = 23（負の谷）",t:23},{id:"t35",label:"t = 35（右端）",t:35}];function ca(){const $=u.useId(),h=u.useRef(null),o=u.useRef(null),m=u.useRef(null),v=u.useRef(null),_=u.useRef(!1),[l,p]=u.useState(Fe),[T,z]=u.useState("z-graph"),f=T==="z-graph",r=T==="theta-rot",M=ge(h,600,f),I=ge(o,360,r),K=ge(m,360,r),P=M<400,X=I<360,B=K<360,a=u.useMemo(()=>sa(),[]),y=u.useMemo(()=>Le(l),[l]),i=ze.findIndex(t=>l===t),d=i>=0?i:null,ae=te(Number(l.toFixed(2)),ne,U),be=u.useCallback(()=>{p(Fe),z("z-graph")},[]),me=u.useCallback(t=>{p(t.t)},[]),ce=u.useCallback(t=>t.isApproxZero?l===t.t:d===null&&Math.abs(l-t.t)<1e-6,[l,d]),b=u.useMemo(()=>{const t=P?{W:300,H:248,padL:40,padR:12,padT:16,padB:36,tickFs:11,labelFs:11.5}:{W:640,H:274,padL:46,padR:18,padT:18,padB:38,tickFs:11.5,labelFs:12},j=t.W-t.padL-t.padR,S=t.H-t.padT-t.padB;let F=-2,w=3.2;for(const Z of a)Z.zVal<F&&(F=Z.zVal),Z.zVal>w&&(w=Z.zVal);const D=Math.floor((F-.35)*2)/2,Y=Math.ceil((w+.35)*2)/2,c=Z=>t.padL+Z/U*j,C=Z=>t.padT+(Y-Z)/(Y-D)*S,W=a.map((Z,ie)=>`${ie===0?"M":"L"} ${c(Z.t).toFixed(2)} ${C(Z.zVal).toFixed(2)}`).join(" "),{posPath:R,negPath:se}=$a(a,c,C),xe=P?[0,7,14,21,28,35]:[0,5,10,15,20,25,30,35],$e=[];for(let Z=Math.ceil(D);Z<=Math.floor(Y);Z+=1)$e.push(Z);return{dims:t,plotW:j,plotH:S,mapX:c,mapY:C,linePath:W,posPath:R,negPath:se,xTicks:xe,yTicks:$e}},[P,a]),k=u.useMemo(()=>{const t=X?{W:300,H:242,padL:42,padR:12,padT:16,padB:36,tickFs:11,labelFs:11.5}:{W:390,H:266,padL:46,padR:14,padT:18,padB:38,tickFs:11.5,labelFs:12},j=t.W-t.padL-t.padR,S=t.H-t.padT-t.padB;let F=-4.5,w=13;for(const R of a)R.theta<F&&(F=R.theta-.8),R.theta>w&&(w=R.theta+.8);const D=R=>t.padL+R/U*j,Y=R=>t.padT+(w-R)/(w-F)*S,c=a.map((R,se)=>`${se===0?"M":"L"} ${D(R.t).toFixed(2)} ${Y(R.theta).toFixed(2)}`).join(" ");return{dims:t,plotW:j,plotH:S,mapX:D,mapY:Y,linePath:c,xTicks:[0,7,14,21,28,35],yTicks:[-4,0,4,8,12]}},[X,a]),g=u.useMemo(()=>{const t=B?{W:300,H:242,padL:38,padR:14,padT:16,padB:36,tickFs:11,labelFs:11.5}:{W:390,H:266,padL:42,padR:14,padT:18,padB:38,tickFs:11.5,labelFs:12},j=t.W-t.padL-t.padR,S=t.H-t.padT-t.padB,w=(y.absZeta!==null?Math.max(.25,y.absZeta):1)*1.35,D=Math.min(j,S)/(2*w),Y=t.padL+j*.5,c=t.padT+S*.5;return{dims:t,plotW:j,plotH:S,cx:Y,cy:c,scale:D,mapX:R=>Y+R*D,mapY:R=>c-R*D}},[B,y.absZeta]),Q=u.useCallback(t=>{const j=v.current;if(!j)return;const S=j.getBoundingClientRect();if(S.width<=0)return;const w=((t-S.left)/S.width*b.dims.W-b.dims.padL)/b.plotW*U;p(q(w,le,ne,U,2))},[b]),he=u.useCallback(t=>{_.current=!0,t.currentTarget.setPointerCapture(t.pointerId),Q(t.clientX)},[Q]),de=u.useCallback(t=>{_.current&&Q(t.clientX)},[Q]),re=u.useCallback(t=>{_.current=!1,t.currentTarget.hasPointerCapture(t.pointerId)&&t.currentTarget.releasePointerCapture(t.pointerId)},[]),s=u.useCallback(t=>{const j=t.shiftKey?.01:.25;t.key==="ArrowRight"||t.key==="ArrowUp"?(t.preventDefault(),p(S=>q(S+j,le,ne,U,2))):t.key==="ArrowLeft"||t.key==="ArrowDown"?(t.preventDefault(),p(S=>q(S-j,le,ne,U,2))):t.key==="PageUp"?(t.preventDefault(),p(S=>q(S+2,le,ne,U,2))):t.key==="PageDown"?(t.preventDefault(),p(S=>q(S-2,le,ne,U,2))):t.key==="Home"?(t.preventDefault(),p(ne)):t.key==="End"&&(t.preventDefault(),p(U))},[]),x=`${$}-hardy-t`,N=`${$}-hardy-z-clip`,L=`${$}-hardy-neg-hatch`,G=`${$}-hardy-th-clip`,H=`${$}-hardy-rot-clip`,O=d!==null?"is-amber":y.zValue!==null&&y.zValue>0?"is-info":"is-warn",E=d!==null?`近似零点 γ${ee(d+1)}（厳密零点では Z = 0）`:y.zValue===null?"未評価":y.zValue>0?"現在点：Z(t) > 0（正）":y.zValue<0?"現在点：Z(t) < 0（負）":"現在点：数値評価 ≈ 0";return e.jsxs("section",{className:"ch13-fig","aria-label":"対話型図解 17.3：ハーディの Z(t) 関数のグラフと臨界線上の符号変化",children:[e.jsxs("div",{className:"ch13-head",children:[e.jsxs("h4",{className:"ch13-title",children:["対話型図解 17.3：ハーディの ",e.jsx(n,{tex:"Z(t)"})," 関数のグラフと臨界線上の符号変化"]}),e.jsxs("p",{className:"ch13-sub",children:[e.jsx(n,{tex:"0 \\le t \\le 35"})," における連続な実数値関数"," ",e.jsx(n,{tex:"Z(t) = e^{i\\vartheta_{\\mathrm{RS}}(t)}\\zeta(\\frac{1}{2} + it)"}),"（",e.jsx(n,{tex:"\\lvert Z(t)\\rvert = \\lvert\\zeta(\\frac{1}{2} + it)\\rvert"}),"）を数値計算して描画します。",e.jsx(n,{tex:"t = 14"})," と ",e.jsx(n,{tex:"15"})," を切り替えて、グラフが横軸を横切る場所を探しましょう。"]})]}),e.jsxs("div",{className:"ch13-toolbar",children:[e.jsxs("div",{className:"ch13-toolbar-top",children:[e.jsx("span",{className:"ch13-toolbar-label",children:"すぐ試せる例"}),e.jsxs("div",{className:"ch13-toolbar-actions",children:[e.jsx("span",{className:`ch13-status-pill ${O}`,children:E}),e.jsx("button",{type:"button",className:"ch13-chip-btn is-reset",onClick:be,children:"初期値へ戻す"})]})]}),e.jsx("div",{className:"ch13-btn-row",role:"group","aria-label":"ハーディ Z(t) の代表点",children:ia.map(t=>{const j=ce(t);return e.jsx("button",{type:"button",className:`ch13-chip-btn${t.isApproxZero?" is-zero":""}${j?" is-active":""}`,"aria-pressed":j,onClick:()=>me(t),children:t.label},t.id)})})]}),e.jsx("div",{className:"ch13-single-panel",children:e.jsxs("div",{className:"ch13-plot-card",children:[e.jsxs("div",{className:"ch13-plot-head",children:[e.jsx("span",{className:"ch13-plot-heading",children:T==="z-graph"?e.jsxs(e.Fragment,{children:["実数値関数 ",e.jsx(n,{tex:"Z(t)"})," の波形と符号（",e.jsx(n,{tex:"0 \\le t \\le 35"}),"）"]}):e.jsxs(e.Fragment,{children:["連続な位相 ",e.jsx(n,{tex:"\\vartheta_{\\mathrm{RS}}(t)"})," と実軸への回転"]})}),e.jsxs("div",{className:"ch13-segmented",role:"group","aria-label":"グラフ表示切替",children:[e.jsx("button",{type:"button",className:`ch13-segmented-btn${T==="z-graph"?" is-active":""}`,"aria-pressed":T==="z-graph",onClick:()=>z("z-graph"),children:"Z(t) グラフ"}),e.jsxs("button",{type:"button",className:`ch13-segmented-btn${T==="theta-rot"?" is-active":""}`,"aria-pressed":T==="theta-rot",onClick:()=>z("theta-rot"),children:["連続位相 ",e.jsx(n,{tex:"\\vartheta_{\\mathrm{RS}}"})," と回転"]})]})]}),T==="z-graph"?e.jsxs(e.Fragment,{children:[e.jsx("div",{ref:h,className:"ch13-svg-wrap",children:e.jsxs("svg",{ref:v,className:"ch13-svg is-interactive",viewBox:`0 0 ${b.dims.W} ${b.dims.H}`,tabIndex:0,role:"application","aria-label":`0 ≤ t ≤ 35 におけるハーディ Z(t) のグラフ。現在 t = ${d!==null?l.toFixed(6):l.toFixed(2)}、Z(t) ≈ ${y.zValue!==null?pe(y.zValue,5):"未評価"}。ドラッグまたは矢印キーで移動できます。`,onPointerDown:he,onPointerMove:de,onPointerUp:re,onPointerCancel:re,onKeyDown:s,children:[e.jsxs("defs",{children:[e.jsx("clipPath",{id:N,children:e.jsx("rect",{x:b.dims.padL,y:b.dims.padT,width:b.plotW,height:b.plotH})}),e.jsxs("pattern",{id:L,width:"7",height:"7",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)",children:[e.jsx("rect",{width:"7",height:"7",fill:"var(--ch13-neg-fill)"}),e.jsx("line",{x1:"0",y1:"0",x2:"0",y2:"7",stroke:"var(--ch13-rose)",strokeWidth:"1",opacity:"0.32"})]})]}),e.jsx("rect",{x:b.dims.padL,y:b.dims.padT,width:b.plotW,height:b.plotH,fill:"var(--bg-sub)"}),b.xTicks.map(t=>{const j=b.mapX(t);return e.jsxs("g",{children:[e.jsx("line",{x1:j,y1:b.dims.padT,x2:j,y2:b.dims.padT+b.plotH,stroke:"var(--ch13-grid)",strokeWidth:1}),e.jsx("text",{x:j,y:b.dims.padT+b.plotH+16,textAnchor:"middle",fontSize:b.dims.tickFs,fill:"var(--text-sub)",children:t})]},`zx-${t}`)}),b.yTicks.map(t=>{const j=b.mapY(t),S=t===0;return e.jsxs("g",{children:[e.jsx("line",{x1:b.dims.padL,y1:j,x2:b.dims.padL+b.plotW,y2:j,stroke:S?"var(--ch13-axis)":"var(--ch13-grid)",strokeWidth:S?1.5:1}),e.jsx("text",{x:b.dims.padL-7,y:j+4,textAnchor:"end",fontSize:b.dims.tickFs,fill:"var(--text-sub)",children:Re(t)})]},`zy-${t}`)}),e.jsxs("g",{clipPath:`url(#${N})`,children:[e.jsx("path",{d:b.posPath,fill:"var(--ch13-pos-fill)"}),e.jsx("path",{d:b.negPath,fill:`url(#${L})`}),e.jsx("path",{d:b.linePath,fill:"none",stroke:"var(--ch13-primary)",strokeWidth:2.2}),ze.map((t,j)=>{const S=b.mapX(t),F=b.mapY(0),w=d===j;return e.jsxs("g",{children:[e.jsx("polygon",{points:`${S},${F-(w?6.5:5)} ${S+(w?6.5:5)},${F} ${S},${F+(w?6.5:5)} ${S-(w?6.5:5)},${F}`,fill:w?"var(--ch13-amber)":"var(--bg-main)",stroke:w?"var(--ch13-amber)":"var(--ch13-secondary)",strokeWidth:2}),!P&&e.jsxs("text",{x:S,y:j%2===0?F+19:F-11,textAnchor:"middle",fontSize:11,fontWeight:w?700:600,fill:w?"var(--ch13-amber)":"var(--ch13-secondary)",className:"ch13-svg-math",children:["γ",ee(j+1)]})]},`hz-${j}`)}),e.jsx("line",{x1:b.mapX(l),y1:b.dims.padT,x2:b.mapX(l),y2:b.dims.padT+b.plotH,stroke:"var(--ch13-amber)",strokeWidth:1.6,strokeDasharray:"4 2"}),y.zValue!==null&&e.jsx("circle",{cx:b.mapX(l),cy:b.mapY(y.zValue),r:5.5,fill:"var(--ch13-amber)",stroke:"var(--bg-main)",strokeWidth:1.8})]}),e.jsx("rect",{x:b.dims.padL,y:b.dims.padT,width:b.plotW,height:b.plotH,fill:"none",stroke:"var(--border)"}),e.jsx("text",{x:b.dims.padL+b.plotW*.5,y:b.dims.H-6,textAnchor:"middle",fontSize:b.dims.labelFs,fill:"var(--text-sub)",children:"虚部 t（0 ≤ t ≤ 35）"})]})}),e.jsxs("div",{className:"ch13-legend",children:[e.jsxs("span",{className:"ch13-legend-item",children:[e.jsx("span",{className:"ch13-swatch-line",style:{backgroundColor:"var(--ch13-primary)"}}),e.jsx(n,{tex:"Z(t)"}),"（数値近似）"]}),e.jsxs("span",{className:"ch13-legend-item",children:[e.jsx("span",{className:"ch13-swatch-box",style:{backgroundColor:"var(--ch13-pos-fill)",color:"var(--ch13-primary)"}}),e.jsx(n,{tex:"Z(t) > 0"})]}),e.jsxs("span",{className:"ch13-legend-item",children:[e.jsx("span",{className:"ch13-swatch-box",style:{backgroundColor:"var(--ch13-neg-fill)",color:"var(--ch13-rose)"}}),e.jsx(n,{tex:"Z(t) < 0"}),"（斜線）"]}),e.jsxs("span",{className:"ch13-legend-item",children:[e.jsx("span",{className:"ch13-swatch-diamond",style:{backgroundColor:"var(--ch13-secondary)"}}),"近似零点位置 ",e.jsx(n,{tex:"\\gamma_1,\\dots,\\gamma_5"})]})]})]}):e.jsxs("div",{className:"ch13-panels-grid",style:{marginBottom:0},children:[e.jsx("div",{children:e.jsx("div",{ref:o,className:"ch13-svg-wrap",children:e.jsxs("svg",{className:"ch13-svg",viewBox:`0 0 ${k.dims.W} ${k.dims.H}`,role:"img","aria-label":"0 ≤ t ≤ 35 におけるリーマン・ジーゲルのテータ関数 ϑ_RS(t) の連続グラフ。2π の跳びなく滑らかに変化します。",children:[e.jsx("defs",{children:e.jsx("clipPath",{id:G,children:e.jsx("rect",{x:k.dims.padL,y:k.dims.padT,width:k.plotW,height:k.plotH})})}),e.jsx("rect",{x:k.dims.padL,y:k.dims.padT,width:k.plotW,height:k.plotH,fill:"var(--bg-sub)"}),k.xTicks.map(t=>{const j=k.mapX(t);return e.jsxs("g",{children:[e.jsx("line",{x1:j,y1:k.dims.padT,x2:j,y2:k.dims.padT+k.plotH,stroke:"var(--ch13-grid)"}),e.jsx("text",{x:j,y:k.dims.padT+k.plotH+16,textAnchor:"middle",fontSize:k.dims.tickFs,fill:"var(--text-sub)",children:t})]},`tx-${t}`)}),k.yTicks.map(t=>{const j=k.mapY(t);return e.jsxs("g",{children:[e.jsx("line",{x1:k.dims.padL,y1:j,x2:k.dims.padL+k.plotW,y2:j,stroke:t===0?"var(--ch13-axis)":"var(--ch13-grid)",strokeWidth:t===0?1.4:1}),e.jsx("text",{x:k.dims.padL-7,y:j+4,textAnchor:"end",fontSize:k.dims.tickFs,fill:"var(--text-sub)",children:Re(t)})]},`ty-${t}`)}),e.jsxs("g",{clipPath:`url(#${G})`,children:[e.jsx("line",{x1:k.mapX(l),y1:k.dims.padT,x2:k.mapX(l),y2:k.dims.padT+k.plotH,stroke:"var(--ch13-amber)",strokeWidth:1.5,strokeDasharray:"4 2"}),e.jsx("path",{d:k.linePath,fill:"none",stroke:"var(--ch13-secondary)",strokeWidth:2.2}),e.jsx("circle",{cx:k.mapX(l),cy:k.mapY(y.theta),r:5,fill:"var(--ch13-amber)",stroke:"var(--bg-main)",strokeWidth:1.6})]}),e.jsx("rect",{x:k.dims.padL,y:k.dims.padT,width:k.plotW,height:k.plotH,fill:"none",stroke:"var(--border)"}),e.jsxs("text",{x:k.dims.padL+k.plotW*.5,y:k.dims.H-6,textAnchor:"middle",fontSize:k.dims.labelFs,fill:"var(--text-sub)",children:["連続枝 ϑ",e.jsx("tspan",{dy:"3",fontSize:9,children:"RS"}),e.jsx("tspan",{dy:"-3",children:"(t)（rad）"})]})]})})}),e.jsx("div",{children:e.jsx("div",{ref:m,className:"ch13-svg-wrap",children:e.jsxs("svg",{className:"ch13-svg",viewBox:`0 0 ${g.dims.W} ${g.dims.H}`,role:"img","aria-label":"複素平面上で ζ(1/2 + it) が回転因子 e^{i ϑ_RS(t)} により実軸上の Z(t) へ回転する様子。",children:[e.jsx("defs",{children:e.jsx("clipPath",{id:H,children:e.jsx("rect",{x:g.dims.padL,y:g.dims.padT,width:g.plotW,height:g.plotH})})}),e.jsx("rect",{x:g.dims.padL,y:g.dims.padT,width:g.plotW,height:g.plotH,fill:"var(--bg-sub)"}),e.jsx("line",{x1:g.dims.padL,y1:g.cy,x2:g.dims.padL+g.plotW,y2:g.cy,stroke:"var(--ch13-axis)",strokeWidth:1.3}),e.jsx("line",{x1:g.cx,y1:g.dims.padT,x2:g.cx,y2:g.dims.padT+g.plotH,stroke:"var(--ch13-axis)",strokeWidth:1.3}),e.jsxs("g",{clipPath:`url(#${H})`,children:[y.absZeta!==null&&y.absZeta>1e-6&&e.jsx("circle",{cx:g.cx,cy:g.cy,r:y.absZeta*g.scale,fill:"none",stroke:"var(--ch13-grid)",strokeWidth:1.4,strokeDasharray:"4 3"}),y.zeta!==null&&e.jsxs(e.Fragment,{children:[e.jsx("line",{x1:g.cx,y1:g.cy,x2:g.mapX(y.zeta.re),y2:g.mapY(y.zeta.im),stroke:"var(--ch13-muted)",strokeWidth:2,strokeDasharray:"4 2"}),e.jsx("circle",{cx:g.mapX(y.zeta.re),cy:g.mapY(y.zeta.im),r:5,fill:"var(--bg-main)",stroke:"var(--ch13-muted)",strokeWidth:2.2})]}),y.zValue!==null&&e.jsxs(e.Fragment,{children:[e.jsx("line",{x1:g.cx,y1:g.cy,x2:g.mapX(y.zValue),y2:g.cy,stroke:"var(--ch13-primary)",strokeWidth:2.6}),e.jsx("polygon",{points:`${g.mapX(y.zValue)},${g.cy-6} ${g.mapX(y.zValue)+6},${g.cy} ${g.mapX(y.zValue)},${g.cy+6} ${g.mapX(y.zValue)-6},${g.cy}`,fill:"var(--ch13-primary)",stroke:"var(--bg-main)",strokeWidth:1.4})]})]}),e.jsx("rect",{x:g.dims.padL,y:g.dims.padT,width:g.plotW,height:g.plotH,fill:"none",stroke:"var(--border)"}),e.jsx("text",{x:g.dims.padL+g.plotW*.5,y:g.dims.H-6,textAnchor:"middle",fontSize:g.dims.labelFs,fill:"var(--text-sub)",children:"ζ(1/2+it)（破線）→ Z(t)（実軸上）"})]})})})]})]})}),e.jsxs("div",{className:"ch13-bottom-grid",children:[e.jsxs("div",{className:"ch13-card",children:[e.jsx("h5",{className:"ch13-card-title",children:"高さ t の操作と近似零点"}),e.jsxs("div",{className:"ch13-control-block",children:[e.jsxs("label",{htmlFor:x,className:"ch13-control-label",children:[e.jsxs("span",{children:["臨界線上の高さ ",e.jsx(n,{tex:"t"})]}),e.jsx("span",{className:"ch13-mono",children:d!==null?`γ${ee(d+1)} ≈ ${l.toFixed(6)}`:l.toFixed(2)})]}),e.jsx("input",{id:x,className:"ch13-slider",type:"range",min:ne,max:U,step:le,value:ae,onChange:t=>p(q(Number(t.target.value),le,ne,U,2))})]}),e.jsxs("div",{className:"ch13-control-block",children:[e.jsx("span",{className:"ch13-toolbar-label",children:"区間内の近似零点（0 ≤ t ≤ 35 の 5 個）"}),e.jsx("div",{className:"ch13-btn-row",role:"group","aria-label":"最初の5個の近似零点へ移動",children:ze.map((t,j)=>{const S=d===j;return e.jsxs("button",{type:"button",className:`ch13-chip-btn is-sm is-zero${S?" is-active":""}`,"aria-pressed":S,onClick:()=>p(t),children:["γ",ee(j+1)]},`hz-btn-${j}`)})}),e.jsxs("p",{className:"ch13-help-note",children:["零点ボタンは近似データ値を入力します。丸め誤差と打ち切り誤差があるため、数値評価の"," ",e.jsx(n,{tex:"Z(\\gamma_k^{\\mathrm{approx}})"})," は厳密な ",e.jsx(n,{tex:"0"})," ではなく微小な誤差を含み得ます。"]})]}),e.jsxs("div",{className:"ch13-insight-box is-amber",children:[e.jsx("strong",{children:"近似計算・有限個の確認と RH の区別："}),"誤差を考慮して両端で異符号だと確定できれば、中間値の定理で区間内の零点が保証されます。図の近似値は"," ",e.jsx(n,{tex:"(14, 15)"})," にある零点を示唆します。有限区間の符号変化だけでは偶数位の零点を見落とすことがあり、臨界線外の零点の有無や、すべての非自明零点について述べるリーマン予想までは判定できません。"]})]}),e.jsxs("div",{className:"ch13-card",children:[e.jsx("h5",{className:"ch13-card-title",children:"現在点の数値評価"}),e.jsxs("div",{className:"ch13-subhead",children:[e.jsx("span",{children:e.jsx(n,{tex:"Z(t) = e^{i\\vartheta_{\\mathrm{RS}}(t)}\\zeta(\\frac{1}{2} + it)"})}),e.jsx("span",{className:"ch13-kind-tag is-approx",children:"数値近似"})]}),e.jsxs("dl",{className:"ch13-readout-list",children:[e.jsxs("div",{className:"ch13-readout-row is-highlight",children:[e.jsxs("dt",{className:"ch13-readout-key",children:["ハーディ関数 ",e.jsx(n,{tex:"Z(t)"})]}),e.jsx("dd",{className:`ch13-readout-val ${d!==null?"is-amber":y.zValue!==null&&y.zValue>0?"is-primary":"is-rose"}`,children:y.zValue!==null?pe(y.zValue,6):"—"}),d!==null&&e.jsxs("dd",{className:"ch13-readout-sub",children:["数学的な厳密零点では Z(γ",ee(d+1),") = 0（表示値は近似入力・数値評価による値）"]})]}),e.jsxs("div",{className:"ch13-readout-row",children:[e.jsxs("dt",{className:"ch13-readout-key",children:["連続位相 ",e.jsx(n,{tex:"\\vartheta_{\\mathrm{RS}}(t)"})]}),e.jsxs("dd",{className:"ch13-readout-val is-secondary",children:[pe(y.theta,6)," rad"]}),e.jsx("dd",{className:"ch13-readout-sub",children:"正の実軸で実数に正規化した連続な対数ガンマの枝（主値による 2π 跳びなし）"})]}),e.jsxs("div",{className:"ch13-readout-row",children:[e.jsxs("dt",{className:"ch13-readout-key",children:["回転前 ",e.jsx(n,{tex:"\\zeta(\\frac{1}{2} + it)"})]}),e.jsx("dd",{className:"ch13-readout-val",children:Ue(y.zeta,5)})]}),e.jsxs("div",{className:"ch13-readout-row",children:[e.jsxs("dt",{className:"ch13-readout-key",children:["絶対値 ",e.jsx(n,{tex:"\\lvert Z(t)\\rvert = \\lvert\\zeta(\\frac{1}{2} + it)\\rvert"})]}),e.jsx("dd",{className:"ch13-readout-val",children:y.absZeta!==null?y.absZeta.toFixed(6):"—"})]}),e.jsxs("div",{className:"ch13-readout-row",children:[e.jsxs("dt",{className:"ch13-readout-key",children:["虚部の数値残差 ",e.jsx(n,{tex:"\\lvert\\operatorname{Im}(e^{i\\vartheta_{\\mathrm{RS}}(t)}\\zeta(\\frac{1}{2} + it))\\rvert"})]}),e.jsx("dd",{className:"ch13-readout-val",children:y.imagResidual!==null?Ye(y.imagResidual):"—"}),e.jsx("dd",{className:"ch13-readout-sub",children:"理論上は厳密に 0（虚部のずれの目安であり、Z(t) の誤差上界ではありません）"})]})]})]})]}),e.jsxs("div",{className:"ch13-questions-box",children:[e.jsx("p",{className:"ch13-questions-title",children:"数式と照らし合わせて観察してみよう"}),e.jsxs("ol",{className:"ch13-questions-list",children:[e.jsxs("li",{children:[e.jsx(n,{tex:"t = 0"})," で ",e.jsx(n,{tex:"\\vartheta_{\\mathrm{RS}}(0) = 0"}),"、",e.jsx(n,{tex:"Z(0) = \\zeta(\\frac{1}{2}) \\approx -1.46035 < 0"})," となることを確かめよう。"]}),e.jsxs("li",{children:[e.jsx(n,{tex:"t = 14"}),"（数値近似 ",e.jsx(n,{tex:"Z(14) \\approx -0.10563"}),"）と"," ",e.jsx(n,{tex:"t = 15"}),"（数値近似 ",e.jsx(n,{tex:"Z(15) \\approx +0.71994"}),"）を切り替えて比べよう。2つの近似値は異符号だ。両端の誤差がそれぞれ"," ",e.jsx(n,{tex:"0.01"})," 未満だと保証されたら、区間 ",e.jsx(n,{tex:"(14, 15)"})," について何が言えるだろうか。"]}),e.jsxs("li",{children:["「連続位相 ",e.jsx(n,{tex:"\\vartheta_{\\mathrm{RS}}"})," と回転」タブへ切り替え、",e.jsx(n,{tex:"\\vartheta_{\\mathrm{RS}}(t)"})," が"," ",e.jsx(n,{tex:"2\\pi"})," の不連続な跳びなしに滑らかに変化し、",e.jsx(n,{tex:"\\zeta(\\frac{1}{2} + it)"})," を同じ半径のまま実軸上へ回している様子を観察しよう。"]})]})]}),e.jsxs("p",{className:"ch13-disclaimer",children:["※ ",e.jsx(n,{tex:"\\zeta(\\frac{1}{2} + it)"})," はオイラー＝マクローリンの和公式（打ち切り"," ",e.jsx(n,{tex:"N = 40"}),"・補正 8 項）、",e.jsx(n,{tex:"\\vartheta_{\\mathrm{RS}}(t)"})," は漸化式シフト（12 回）とスターリング展開（6 項）による倍精度浮動小数点近似です。虚部のずれは"," ",e.jsx(n,{tex:"Z(t)"})," の誤差上界ではなく、表示した近似値だけでは符号は保証されません。"]})]})}const ha=`# 第<!--chnum:zeros-->17<!--/chnum-->章 臨界帯の幾何学とリーマン予想——$\\xi(s)$の零点展開と個数公式$N(T)$

<!--ch:hadamard-product-->[第16章](./ch16-borel-caratheodory-and-hadamard-product.md)<!--/ch-->でアダマール分解定理を証明したことで、位数$1$以下の整関数を零点全体の無限積として組み立て、その対数微分を零点にわたる部分分数和へ展開できるようになった。これを<!--ch:functional-equation-->[第14章](./ch14-functional-equation-and-xi.md)<!--/ch-->で導入したリーマンの整関数$\\xi(s)$に組み合わせれば、閉帯$0 \\le \\operatorname{Re}(s) \\le 1$へ閉じ込められた$\\zeta(s)$の非自明零点が、$\\xi(s)$の実軸上の増大を支えるために無限個存在すると分かる。では、方程式を直接解いて座標を書き下せないその無限個の零点を、高さ$T$までに何個あるか一つ残らず数えるにはどうすればよいだろうか。さらに、帯を囲む長方形の外周に沿う偏角の変化から内部の総数$N(T)$が分かったとして、それだけで零点の場所まで決められるだろうか。外周の偏角変化が返すのは長方形内の重複度込みの合計個数だけであり、臨界線$\\operatorname{Re}(s) = \\frac12$上の$2$個の単純零点と、臨界線上の$2$重零点、あるいは臨界線の左右に対称に外れた零点の組を見分けることはできない。

本章ではこの「零点の個数」と「零点の場所」を切り分け、第III部「ゼータの対称性と零点」を完結させる。まず<!--ref:zeros#sec-17-2|§{n}.2-->[§17.2](#sec-17-2)<!--/ref-->までで非自明零点の対称性と閉帯への閉じ込め、$\\xi(s)$の積展開・対数微分展開と零点の無限性を確立するが、それだけでは素数の階段に戻るために各零点の波を足したときの収束や積分路の通し方はまだ分からないため、続く<!--ref:zeros#sec-17-3|§{n}.3-->[§17.3](#sec-17-3)<!--/ref-->〜<!--ref:zeros#sec-17-4|§{n}.4-->[§17.4](#sec-17-4)<!--/ref-->で長方形の境界に沿う偏角変化を分解して高さ$T$までの零点総数$N(T)$と単位高さあたりの個数上界を求める。そのうえで最後に、臨界線上の零点を実数値関数の実零点（とくに奇数位零点では符号変化）として捉える関数を導入し、すべての非自明零点が臨界線$\\operatorname{Re}(s) = \\frac12$上にあるというリーマン予想を厳密に定式化する。

---

<a id="sec-17-1"></a>
## §17.1 非自明零点の閉じ込めと4つ組対称性

::: prereq
### $\\zeta(s)$の積分表示とオイラー積 | <!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->
$\\operatorname{Re}(s) > 1$の無零点性と$\\Omega_+$上の$\\zeta(s) = \\frac{s}{s - 1} - s I(s)$、ただし$I(s) := \\int_1^\\infty \\{x\\}x^{-s-1}\\,dx$（実軸上は<!--ref:zeta-wall#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](./ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref-->と一致）。

### 有理型関数の位数と局所因数分解 | <!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->
零点の孤立性、局所因数分解$f(z) = (z - a)^k h(z)$、コンパクト集合内の零点有限性。

### $\\Gamma(s)$の極・無零点性・正値性 | <!--ref:gamma-function#thm-12-2|第{n}章 定理 {n}.2-->[第12章 定理 12.2](./ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref-->
$\\mathbb{C} \\setminus \\mathbb{Z}_{\\le 0}$上の正則性・無零点性、および正の実軸上での$\\Gamma(x) > 0$（<!--ref:gamma-function#thm-12-1|定理 {n}.1-->[定理 12.1](./ch12-gamma-function-and-reflection.md#thm-12-1)<!--/ref-->）。

### 自明な零点と対称形関数等式 | <!--ref:functional-equation#thm-14-2|第{n}章 定理 {n}.2-->[第14章 定理 14.2](./ch14-functional-equation-and-xi.md#thm-14-2)<!--/ref-->
$\\zeta(0) = -\\frac12$と自明な零点$\\zeta(-2k) = 0$（<!--ref:continuation#thm-13-2|第{n}章 定理 {n}.2-->[第13章 定理 13.2](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-2)<!--/ref-->）、$\\operatorname{Re}(s) < 0$の零点分類（<!--ref:functional-equation#thm-14-1|定理 {n}.1-->[定理 14.1](./ch14-functional-equation-and-xi.md#thm-14-1)<!--/ref-->）、$\\xi(0) = \\xi(1) = \\frac12$、$\\xi(s) = \\xi(1 - s)$、共役対称性。
:::

まず実軸上の数点で$\\xi(s)$を手計算しよう。$s = 2$では$\\zeta(2) = \\frac{\\pi^2}{6}$（<!--ref:infinite-products#cor-11-1|第{n}章 系 {n}.1-->[第11章 系 11.1](./ch11-infinite-products-and-sine.md#cor-11-1)<!--/ref--> (2)）と$\\Gamma(1) = 1$より
$$
\\begin{aligned}
\\xi(2)
&= \\frac12\\cdot 2\\cdot 1\\cdot \\pi^{-1}\\Gamma(1)\\zeta(2) \\\\
&= \\pi^{-1}\\cdot \\frac{\\pi^2}{6} \\\\
&= \\frac\\pi6 > 0.
\\end{aligned}
$$
対称形関数等式より$\\xi(-1) = \\xi(2) = \\frac\\pi6 > 0$、自明な零点$s = -2$でも$\\Gamma(s/2)$の極と相殺し、$\\Gamma(\\frac32) = \\frac12\\sqrt{\\pi}$より
$$
\\begin{aligned}
\\xi(-2) &= \\xi(3) \\\\
&= 3\\pi^{-3/2}\\Gamma\\left(\\frac32\\right)\\zeta(3) \\\\
&= \\frac{3}{2\\pi}\\zeta(3) > 0
\\end{aligned}
$$
が残る。端点も$\\xi(0) = \\xi(1) = \\frac12 > 0$である。つまり$\\xi(s)$は、$\\zeta(s)$が持つ$s = 1$の極も、負の偶数$s = -2k$の自明な零点もきれいに掃除し去って、**純粋に「非自明零点」だけを記録する整関数**へと仕立て上げられている。区間$(0, 1)$の実点と複素零点の対称性をまとめよう。

<a id="thm-17-1"></a>
> **定理 17.1（非自明零点の閉じ込めと4つ組対称性）**
> 1. **$\\xi(s)$の零点と非自明零点の一致**
>    任意の$s \\in \\mathbb{C}$に対し、$\\xi(s) = 0$は$s$が$\\zeta(s)$の**非自明零点**（nontrivial zero、すなわち$\\zeta(s) = 0$かつ$s \\notin \\{-2k : k \\in \\mathbb{N}\\}$）であることと同値である。さらにそのような零点$s$では重複度も一致する：
>
>    $$
>    \\operatorname{ord}_s(\\xi) = \\operatorname{ord}_s(\\zeta).
>    $$
>
> 2. **閉帯$0 \\le \\operatorname{Re}(s) \\le 1$への閉じ込めと実軸上の正値性**
>    すべての$x \\in \\mathbb{R}$で$\\xi(x) > 0$（とくに$x \\in (0, 1)$で$\\zeta(x) < 0$、$\\xi(0) = \\xi(1) = \\frac12$）。よってすべての非自明零点$\\rho = \\beta + i\\gamma$（$\\beta, \\gamma \\in \\mathbb{R}$）は
>
>    $$
>    0 \\le \\beta \\le 1 \\qquad \\text{かつ} \\qquad \\gamma \\ne 0
>    $$
>
>    を満たす。
> 3. **4つ組対称性と重複度の保存**
>    $\\rho = \\beta + i\\gamma$が重複度$m \\in \\mathbb{N}$の非自明零点なら、$1 - \\rho,\\ \\overline{\\rho},\\ 1 - \\overline{\\rho}$もすべて重複度$m$の非自明零点である：
>
>    $$
>    \\begin{aligned}
>    \\operatorname{ord}_\\rho(\\xi)
>    &= \\operatorname{ord}_{1 - \\rho}(\\xi) \\\\
>    &= \\operatorname{ord}_{\\overline{\\rho}}(\\xi)
>    = \\operatorname{ord}_{1 - \\overline{\\rho}}(\\xi).
>    \\end{aligned}
>    $$
>
>    $\\gamma \\ne 0$ゆえ、$\\beta = \\frac12$では共役な$2$点組$\\{\\frac12 \\pm i\\gamma\\}$に退化し、$\\beta \\ne \\frac12$では臨界線$\\operatorname{Re}(s) = \\frac12$と実軸に関し対称な長方形の相異なる$4$頂点をなす。

**証明.** **(1)** 特異点候補$E := \\{1, 0, -2, -4, \\dots\\}$の上と外に分ける。
- **$s \\in E$**
  $\\xi(0) = \\xi(1) = \\frac12 \\ne 0$であり、$s = 1$は$\\zeta$の極、$s = 0$は$\\zeta(0) = -\\frac12 \\ne 0$ゆえ非自明零点でない。$s = -2k$（$k \\in \\mathbb{N}$）は自明な零点であり、$x = 2k + 1 > 1$では$\\frac12 x(x - 1) > 0$、$\\pi^{-x/2} > 0$、$\\Gamma(\\frac x2) > 0$、$\\zeta(x) > 1$がいずれも正ゆえ対称形関数等式から$\\xi(-2k) = \\xi(2k + 1) > 0$。
- **$s \\notin E$**
  $F(s) := \\frac12 s(s - 1)\\pi^{-s/2}\\Gamma(\\frac s2)$は$s$の近傍で正則かつ非零（$\\frac s2 \\notin \\mathbb{Z}_{\\le 0}$より$\\Gamma(\\frac s2) \\ne 0$）。ゆえに$\\xi = F\\zeta$と局所因数分解の一意性から$\\xi(s) = 0 \\iff \\zeta(s) = 0$であり、零点では$\\operatorname{ord}_s(\\xi) = \\operatorname{ord}_s(\\zeta)$。

**(2)** $\\sigma := \\operatorname{Re}(s)$とする。$\\sigma > 1$ではオイラー積より$\\zeta(s) \\ne 0$ゆえ(1)から$\\xi(s) \\ne 0$。$\\sigma < 0$では$\\operatorname{Re}(1 - s) > 1$ゆえ$\\xi(s) = \\xi(1 - s) \\ne 0$。よってすべての非自明零点は$0 \\le \\beta \\le 1$を満たす。

実数$x \\in \\mathbb{R}$における$\\xi(x)$の符号を調べる。$x > 1$では$\\frac12 x(x - 1) > 0$、$\\pi^{-x/2} > 0$、$\\Gamma(\\frac x2) > 0$であり、さらに$\\zeta(x) = \\sum_{n=1}^\\infty n^{-x} > 1$も正ゆえ積として$\\xi(x) > 0$。$x = 1$では$\\xi(1) = \\frac12 > 0$である。$x \\in (0, 1)$では積分表示
$$
\\zeta(x) = \\frac{x}{x - 1} - x\\int_1^\\infty \\frac{\\{t\\}}{t^{x+1}}\\,dt
$$
において、第$1$項$\\frac{x}{x - 1}$は負である。第$2$項の被積分関数は全区間で非負かつ$(1, 2)$上で$\\{t\\} = t - 1 > 0$ゆえ、実積分の非負性から
$$
\\int_1^\\infty \\frac{\\{t\\}}{t^{x+1}}\\,dt \\ge \\int_1^2 \\frac{t - 1}{t^{x+1}}\\,dt > 0
$$
となり、$x > 0$と合わせて$\\zeta(x) < 0$を得る。また$\\frac12 x(x - 1) < 0$であり、$\\pi^{-x/2} > 0$かつ$\\Gamma(\\frac x2) > 0$だから積として$\\xi(x) > 0$。$x \\le 0$は$1 - x \\ge 1$より$\\xi(x) = \\xi(1 - x) > 0$。よって全実数で$\\xi(x) > 0$であり$\\gamma \\ne 0$。

**(3)** $\\xi(1 - s) = \\xi(s)$を$k$回微分すれば$\\xi^{(k)}(1 - s) = (-1)^k \\xi^{(k)}(s)$。また$\\xi(\\overline{s}) = \\overline{\\xi(s)}$に対し、複素微分の定義で増分を共役$\\overline{h}$に取り直せば$\\xi'(\\overline{s}) = \\lim_{h \\to 0}\\overline{(\\xi(s + \\overline{h}) - \\xi(s))/\\overline{h}} = \\overline{\\xi'(s)}$となり、帰納法で$\\xi^{(k)}(\\overline{s}) = \\overline{\\xi^{(k)}(s)}$を得る。テイラー展開による位数の特徴づけ（$k < m$で消え$k = m$で非零）から$\\operatorname{ord}_{1 - \\rho}(\\xi) = \\operatorname{ord}_{\\overline{\\rho}}(\\xi) = \\operatorname{ord}_\\rho(\\xi)$、合成して$\\operatorname{ord}_{1 - \\overline{\\rho}}(\\xi) = \\operatorname{ord}_\\rho(\\xi)$も得る。

座標は
$$
\\begin{aligned}
1 - \\rho &= (1 - \\beta) - i\\gamma, \\\\
\\overline{\\rho} &= \\beta - i\\gamma, \\\\
1 - \\overline{\\rho} &= (1 - \\beta) + i\\gamma.
\\end{aligned}
$$
$\\gamma \\ne 0$ゆえ虚部の符号差から$\\rho \\ne \\overline{\\rho},\\ \\rho \\ne 1 - \\rho$。残る一致条件は$\\rho = 1 - \\overline{\\rho} \\iff \\beta = \\frac12$のみゆえ、$\\beta = \\frac12$で$2$点組、$\\beta \\ne \\frac12$で相異なる$4$頂点となる。$\\blacksquare$

本書では開帯$0 < \\sigma < 1$を臨界帯と呼び、閉帯$0 \\le \\sigma \\le 1$と区別する。実は境界上にも零点はない（$s = 1$は極で、すべての$t \\in \\mathbb{R} \\setminus \\{0\\}$に対し$\\zeta(1 + it) \\ne 0$。<!--ch:pnt-->[第30章](./ch30-pnt-and-classical-wall.md)<!--/ch-->で証明）。現時点では未証明ゆえ、本章は閉帯のまま完結させる<!--mn:mn-17-1-->。

::: margin mn-17-1 | 閉帯で閉じる意義 | 閉帯のまま完結させる
<!--ref:pnt#thm-30-1|第{n}章 定理 {n}.1-->[第30章 定理 30.1](./ch30-pnt-and-classical-wall.md#thm-30-1)<!--/ref--> (1)では<!--ref:pnt#lem-30-1|補題 {n}.1-->[補題 30.1](./ch30-pnt-and-classical-wall.md#lem-30-1)<!--/ref--> (2)第$2$式の積の下界と$s = 1$の極から$\\zeta(1 + it) \\ne 0$（$t \\ne 0$）を先に示し、本章の対称性$\\rho \\mapsto 1 - \\rho$で$\\beta = 0$も除外します（なお<!--ex:weil-explicit-formula#exr-25-3|第{n}章 問題 {n}.3-->[第25章 問題 25.3](../exercises/ex25.md#exr-25-3)<!--/ex-->の解答末でも、積の対数微分から$0 \\le 3 - 4m - m_2$の矛盾を導く別証を扱います）。次節の<!--ref:zeros#thm-17-2|定理 {n}.2-->[定理 17.2](#thm-17-2)<!--/ref--> (3)の部分分数展開は<!--ref:pnt#thm-30-1|定理 {n}.1-->[定理 30.1](./ch30-pnt-and-classical-wall.md#thm-30-1)<!--/ref--> (2)で定量的な無零点幅を示す際に使いますが、本章の積表示・部分分数展開や零点個数公式は未証明の$0 < \\beta < 1$を先取りせずとも、閉帯$0 \\le \\beta \\le 1$（$\\gamma \\ne 0$）だけでそのまま完結します。
:::

<a id="fig-17-01"></a>
::: figure fig-17-01 対話型図解 17.1：非自明零点の4つ組対称性と臨界線への退化
1. 閉帯$0 \\le \\sigma \\le 1$内で仮想零点$\\rho = \\beta + i\\gamma$（$\\gamma > 0$）を動かし、$\\beta \\ne \\frac12$では$4$点$\\{\\rho, 1 - \\rho, \\overline{\\rho}, 1 - \\overline{\\rho}\\}$が実軸と臨界線$\\sigma = \\frac12$に対称な長方形の$4$頂点をなすことを確かめよう。
2. $\\beta = \\frac12$へ重ねると共役な$2$点組へ退化する様子と、$\\gamma = 0$に非自明零点が現れない理由を<!--ref:zeros#thm-17-1|定理 {n}.1-->[定理 17.1](#thm-17-1)<!--/ref-->と照らし合わせて確認しよう。
:::

---

<a id="sec-17-2"></a>
## §17.2 $\\xi(s)$のアダマール積と$\\zeta'(s)/\\zeta(s)$の部分分数展開

::: prereq
### $\\gamma_{\\mathrm{E}}$と$\\zeta(s)$の積分表示 | <!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->
$\\gamma_{\\mathrm{E}} = 1 - I(1)$（<!--ref:zeta-wall#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](./ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref-->）と$\\operatorname{Re}(s) > 0$上正則な$g(s) = s - s(s - 1)I(s)$（$s \\ne 1$で$(s - 1)\\zeta(s)$、$s = 1$で正則延長値$1$）。

### $\\Gamma(s)$の積分・対数微分・倍数公式 | <!--ref:gamma-function#thm-12-3|第{n}章 定理 {n}.3-->[第12章 定理 12.3](./ch12-gamma-function-and-reflection.md#thm-12-3)<!--/ref-->
オイラー積分（<!--ref:gamma-function#lem-12-1|補題 {n}.1-->[補題 12.1](./ch12-gamma-function-and-reflection.md#lem-12-1)<!--/ref-->）、$\\Gamma'/\\Gamma$の展開と$\\Gamma'(1) = -\\gamma_{\\mathrm{E}}$（<!--ref:gamma-function#thm-12-2|定理 {n}.2-->[定理 12.2](./ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref-->）、倍数公式。

### 位数とアダマール分解定理 | <!--ref:hadamard-product#thm-16-1|第{n}章 定理 {n}.1-->[第16章 定理 16.1](./ch16-borel-caratheodory-and-hadamard-product.md#thm-16-1)<!--/ref-->
整関数の位数$\\kappa(f)$、収束指数と標準積（<!--ref:hadamard-product#lem-16-2|補題 {n}.2-->[補題 16.2](./ch16-borel-caratheodory-and-hadamard-product.md#lem-16-2)<!--/ref-->）、位数$1$以下の分解と対数微分。

### 非自明零点の一致 | <!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](#thm-17-1)<!--/ref-->
$\\xi(s)$の零点集合$Z_\\xi$と非自明零点集合の一致。
:::

なぜ私たちは<!--ch:stirling-jensen..hadamard-product-->[第15章](./ch15-stirling-formula-and-jensen.md)〜[第16章](./ch16-borel-caratheodory-and-hadamard-product.md)<!--/ch-->であれほど苦労してアダマール分解定理を築いたのだろうか。答えは$\\xi(s)$の増大度にある。正の偶数$s = 2n$（$n \\ge 2$）で値を計算すると
$$
\\xi(2n) = n(2n - 1)\\pi^{-n}(n - 1)!\\,\\zeta(2n)
$$
であり、階乗$(n - 1)!$を含むため、スターリングの公式を直観の目安にすると$\\log\\xi(2n) = n\\log n + O(n)$の速さで増大する。もっとも正の偶数上の増大だけから言えるのは位数が$1$以上だという下界の見通しにすぎない。位数ちょうど$\\kappa(\\xi) = 1$を確定するには、複素平面の全方向からの上界と正の実軸上の下界の両方が必要であり、直後の<!--ref:zeros#lem-17-1|補題 {n}.1-->[補題 17.1](#lem-17-1)<!--/ref-->ではスターリングの公式に頼らず、$\\Gamma$のオイラー積分・$\\zeta$の積分表示・対称性$\\xi(s) = \\xi(1 - s)$によって初等的にその両側を示す。こうして$\\xi(s)$は**位数$\\kappa(\\xi) = 1$の整関数**と確定し、ちょうど前章のアダマール分解定理が適用できる臨界の位数に収まる。

しかも、$\\kappa(\\xi) = 1$と正の実軸上の増大下界$\\log\\xi(x) \\gg x\\log x$（$x \\to +\\infty$）を組み合わせると<!--mn:mn-17-2-->、**非自明零点が有限個（あるいは$0$個）しか存在しない可能性を直ちに排除できる**。なぜなら、もし零点が有限個しかなければ、位数$1$以下のアダマール分解定理より$\\xi(s)$は多項式と定数と$e^{Cs}$の積の形に限られ、正の実軸上で$\\log\\xi(x) \\le O(x)$（高々$1$次式の増大）しか許されないからだ。正の実軸上で$\\log\\Gamma(x/2)$（ひいては$\\log\\xi(x)$）が$x\\log x$のオーダーで増大する勢いを支えるために、閉帯$0 \\le \\operatorname{Re}(s) \\le 1$には**無限個の非自明零点**が並ばざるを得ないのである（開帯$0 < \\operatorname{Re}(s) < 1$への絞り込みは<!--ch:pnt-->[第30章](./ch30-pnt-and-classical-wall.md)<!--/ch-->で示す）。

::: margin mn-17-2 | 位数1と実軸上の増大下界を組み合わせる理由 | $\\kappa(\\xi) = 1$と正の実軸上の増大下界
位数$\\kappa(f) = 1$だけでは零点の存在は従いません。たとえば$e^s$も位数$1$ですが零点を$1$つも持ちません。また$\\log\\xi(x)$が$x\\log x$程度で増大すること自体は、任意の$\\varepsilon > 0$で$r\\log r = o(r^{1 + \\varepsilon})$となるため位数$1$と完全に両立します。零点が有限個（$0$個含む）なら位数$1$以下のアダマール分解定理から$\\xi(s)$は多項式$\\times$定数$\\times e^{Cs}$の形に限られ、正の実軸上で$\\log\\xi(x) \\le O(x)$に縛られるため、下界$\\log\\xi(x) \\gg x\\log x$と矛盾して零点の無限性が導かれるのが要点です。
:::

まず複素全体の上界と正の実軸の下界の両方を示そう。

<a id="lem-17-1"></a>
> **補題 17.1（$\\xi(s)$の増大度評価と位数$\\kappa(\\xi) = 1$）**
> 1. **右半平面と複素全体の上界**
>    $\\operatorname{Re}(s) \\ge \\frac12$かつ$|s| \\ge 2$で$|\\xi(s)| \\le 6\\exp(2|s|\\log|s|)$。さらに絶対定数$C_0 > 0$が存在し、すべての$r \\ge 2$で$M_\\xi(r) \\le C_0\\exp(6r\\log r)$。
> 2. **正の実軸上の下界**
>    すべての実数$x \\ge 4$に対し
>
>    $$
>    \\begin{aligned}
>    \\xi(x)
>    > \\exp\\biggl(&\\left(\\frac x2 - 1\\right)\\log\\frac x2 \\\\
>    &- \\frac{1 + \\log\\pi}{2}x - 1\\biggr).
>    \\end{aligned}
>    $$
>
> 3. **位数の決定**
>    $\\kappa(\\xi) = 1$。

**証明.** **(1)** $\\sigma := \\operatorname{Re}(s) \\ge \\frac12$、$r := |s| \\ge 2$とおき、さらに$u := \\frac\\sigma2$、$m := \\lfloor r/2\\rfloor \\in \\mathbb{N}$とおく。$g(s) := s - s(s - 1)I(s)$は$\\operatorname{Re}(s) > 0$上正則で$s \\ne 1$では$(s - 1)\\zeta(s)$に一致し、$s = 1$でも正則延長値$g(1) = 1$をとる。よって$\\operatorname{Re}(s) > 0$全域で$\\xi(s) = \\frac12 s\\pi^{-s/2}\\Gamma(\\frac s2)g(s)$である。
- **$g(s)$の上界**
  $\\sigma \\ge \\frac12$より$|I(s)| \\le \\int_1^\\infty t^{-3/2}\\,dt = 2$、$r \\ge 2$で$|s - 1| \\le r + 1 \\le \\frac32 r$ゆえ
  $$
  \\begin{aligned}
  |g(s)|
  &\\le r + 2r|s - 1| \\\\
  &\\le r + 3r^2 \\\\
  &\\le 4r^2.
  \\end{aligned}
  $$
- **$\\Gamma(s/2)$の上界**
  $\\frac14 \\le u \\le \\frac r2$かつ$\\frac r2 < m + 1$ゆえ、$0 < t \\le 1$で$t^{u-1} \\le t^{-3/4}$、$t \\ge 1$で$t^{u-1} \\le t^m$。また$1 \\le m \\le \\frac r2$より$m < r$ゆえ$m! \\le m^m \\le r^m$であり、$r \\ge 2$と合わせて$r^m \\le r^{r/2}$および$4 \\le 2r^{r/2}$を得る。ゆえにオイラー積分から
  $$
  \\begin{aligned}
  \\left|\\Gamma\\left(\\frac s2\\right)\\right|
  &\\le \\Gamma(u) \\\\
  &\\le \\int_0^1 t^{-3/4}\\,dt + \\int_1^\\infty e^{-t} t^m\\,dt \\\\
  &\\le 4 + m! \\\\
  &\\le 4 + r^{r/2} \\\\
  &\\le 3r^{r/2}.
  \\end{aligned}
  $$
- **合算と左半分の反射**
  $|\\pi^{-s/2}| = \\pi^{-\\sigma/2} < 1$と$r \\ge 2$での$3 \\le \\frac32 r$より
  $$
  \\begin{aligned}
  |\\xi(s)| &\\le \\frac r2\\cdot 1\\cdot 3r^{r/2}\\cdot 4r^2 \\\\
  &= 6\\exp\\left(\\frac r2\\log r + 3\\log r\\right) \\\\
  &\\le 6\\exp(2r\\log r).
  \\end{aligned}
  $$
  $|s| = r \\ge 2$かつ$\\sigma < \\frac12$では$w := 1 - s$とおくと$\\operatorname{Re}(w) > \\frac12$、$|w| \\le r + 1$、$|\\xi(s)| = |\\xi(w)|$。$|w| < 2$なら$r < 3$ゆえ$M_3 := \\max_{|z| \\le 3}|\\xi(z)|$で抑えられ、$|w| \\ge 2$なら$r + 1 \\le \\frac32 r \\le r^2$（$\\log(r + 1) \\le 2\\log r$）より
  $$
  \\begin{aligned}
  |\\xi(s)| &\\le 6\\exp\\bigl(2(r + 1)\\log(r + 1)\\bigr) \\\\
  &\\le 6\\exp(6r\\log r).
  \\end{aligned}
  $$
  $C_0 := \\max(6, M_3)$で全平面の$M_\\xi(r) \\le C_0\\exp(6r\\log r)$を得る。

**(2)** $x \\ge 4$では$\\frac x2 - 1 \\ge 1$ゆえ$t^{x/2 - 1}$は増加で、$[\\frac x2, \\frac x2 + 1]$上$e^{-t} \\ge e^{-x/2 - 1}$かつ$t^{x/2 - 1} \\ge (\\frac x2)^{x/2 - 1}$。よって
$$
\\begin{aligned}
\\Gamma\\left(\\frac x2\\right)
&\\ge \\int_{x/2}^{x/2 + 1} e^{-t} t^{x/2 - 1}\\,dt \\\\
&\\ge e^{-x/2 - 1}\\left(\\frac x2\\right)^{x/2 - 1}.
\\end{aligned}
$$
$\\frac12 x(x - 1) \\ge 6 > 1$および$\\zeta(x) > 1$より$\\xi(x) > \\pi^{-x/2}\\Gamma(\\frac x2)$である。上の下界を代入して対数をとると、
$$
\\begin{aligned}
\\log\\xi(x)
&> \\left(\\frac x2 - 1\\right)\\log\\frac x2 \\\\
&\\quad - \\frac x2\\log\\pi - \\frac x2 - 1 \\\\
&= \\left(\\frac x2 - 1\\right)\\log\\frac x2 \\\\
&\\quad - \\frac{1 + \\log\\pi}{2}x - 1
\\end{aligned}
$$
となり、指数をとれば(2)を得る。

**(3)** 任意の$\\varepsilon > 0$に対し、基本不等式$\\log u \\le u$（$u > 0$）を$u = r^{\\varepsilon/2}$へ適用すると$\\frac\\varepsilon2\\log r \\le r^{\\varepsilon/2}$、すなわち$\\log r \\le \\frac2\\varepsilon r^{\\varepsilon/2}$を得る。ゆえに十分大きい$r$で$6r\\log r \\le \\frac{12}{\\varepsilon}r^{1 + \\varepsilon/2} \\le r^{1 + \\varepsilon}$となり、残る有界区間を定数$C_\\varepsilon$に吸収して$\\kappa(\\xi) \\le 1$。逆に$\\alpha \\in [0, 1)$では(2)より$x \\to +\\infty$で$\\log M_\\xi(x) - x^\\alpha \\ge \\log\\xi(x) - x^\\alpha \\to +\\infty$ゆえ$\\kappa(\\xi) \\ge 1$。よって$\\kappa(\\xi) = 1$。$\\blacksquare$

いまアダマール分解定理を適用し、零点の無限性、定数$A, B$、および$\\frac{\\zeta'(s)}{\\zeta(s)}$の$2$通りの展開を導く。この展開では、各項を必ず組にした零点和$\\sum_\\rho\\bigl(\\frac{1}{s - \\rho} + \\frac{1}{\\rho}\\bigr)$が$\\frac{\\zeta'(s)}{\\zeta(s)}$の部分分数展開の一部として現れ、符号を反転した$-\\frac{\\zeta'(s)}{\\zeta(s)}$をとることで、<!--ref:zeta-wall#thm-5-1|第{n}章 定理 {n}.1-->[第5章 定理 5.1](./ch05-log-derivative-and-real-wall.md#thm-5-1)<!--/ref--> (2)で実軸$s > 1$上に示し<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (2)で複素半平面$\\operatorname{Re}(s) > 1$へ延ばした素数冪和$\\sum_{n=1}^\\infty \\Lambda(n)n^{-s}$と直接つながる。

<a id="thm-17-2"></a>
> **定理 17.2（非自明零点の無限性・$\\xi(s)$のアダマール積・$\\zeta'/\\zeta$の部分分数展開）**
> 零点集合$Z_\\xi$の元を重複度だけ並べて絶対値の非減少順に$\\rho_1, \\rho_2, \\dots$と記す（(1)で無限性を示すまでは空列または有限列も許し、以下の$\\sum_\\rho, \\prod_\\rho$はこの重複度込みの列にわたる）。
>
> 1. **非自明零点の無限性と収束指数**
>    $\\zeta(s)$は無限個の非自明零点を持つ。さらに任意の$\\tau > 1$に対し$\\sum_\\rho |\\rho|^{-\\tau} < \\infty$。
> 2. **$\\xi(s)$のアダマール積表示**
>    $A := -\\log 2$、$B := -\\frac{\\gamma_{\\mathrm{E}}}{2} - 1 + \\frac12\\log(4\\pi)$に対し、すべての$s \\in \\mathbb{C}$で
>
>    $$
>    \\xi(s) = e^{A + Bs}\\prod_\\rho \\left(1 - \\frac s\\rho\\right)e^{s/\\rho}
>    $$
>
>    （$\\mathbb{C}$上広義一様かつ各コンパクト集合上で正規収束）。
> 3. **対数微分$\\xi'/\\xi$と$\\zeta'/\\zeta$の部分分数展開**
>    $\\mathbb{C} \\setminus Z_\\xi$上で
>
>    $$
>    \\frac{\\xi'(s)}{\\xi(s)} = B + \\sum_\\rho \\left(\\frac{1}{s - \\rho} + \\frac{1}{\\rho}\\right).
>    $$
>
>    さらに$\\Omega_\\zeta := \\mathbb{C} \\setminus (\\{1\\} \\cup \\{-2n : n \\in \\mathbb{N}\\} \\cup Z_\\xi)$上で
>
>    $$
>    \\begin{aligned}
>    \\frac{\\zeta'(s)}{\\zeta(s)}
>    &= B - \\frac{1}{s - 1} + \\frac12\\log\\pi \\\\
>    &\\quad - \\frac12\\frac{\\Gamma'(\\frac s2 + 1)}{\\Gamma(\\frac s2 + 1)}
>    + \\sum_\\rho \\left(\\frac{1}{s - \\rho} + \\frac{1}{\\rho}\\right)
>    \\end{aligned}
>    $$
>
>    および
>
>    $$
>    \\begin{aligned}
>    \\frac{\\zeta'(s)}{\\zeta(s)}
>    &= \\log(2\\pi) - 1 - \\frac{1}{s - 1} \\\\
>    &\\quad + \\sum_{n=1}^\\infty \\left(\\frac{1}{s + 2n} - \\frac{1}{2n}\\right) \\\\
>    &\\quad + \\sum_\\rho \\left(\\frac{1}{s - \\rho} + \\frac{1}{\\rho}\\right)
>    \\end{aligned}
>    $$
>
>    が成り立つ（いずれも括弧を単位として定義域上で広義一様かつ各コンパクト集合上で絶対収束し、和の順序に依らない）。

**証明.** **ステップ1（アダマール積と無限性）.** <!--ref:zeros#lem-17-1|補題 {n}.1-->[補題 17.1](#lem-17-1)<!--/ref-->より$\\kappa(\\xi) = 1$、かつ$\\xi(0) = \\frac12 \\ne 0$ゆえ$\\operatorname{ord}_0(\\xi) = 0$。アダマール分解定理（<!--ref:hadamard-product#thm-16-1|第{n}章 定理 {n}.1-->[第16章 定理 16.1](./ch16-borel-caratheodory-and-hadamard-product.md#thm-16-1)<!--/ref-->）と収束指数・標準積の評価（<!--ref:hadamard-product#lem-16-2|第{n}章 補題 {n}.2-->[第16章 補題 16.2](./ch16-borel-caratheodory-and-hadamard-product.md#lem-16-2)<!--/ref--> (2)(3)）より、任意の$\\tau > 1$で$\\sum_\\rho |\\rho|^{-\\tau} < \\infty$、また$A = -\\log 2,\\ B = \\xi'(0)/\\xi(0)$として積表示が$\\mathbb{C}$上広義一様収束し、同補題(3)の通り各コンパクト集合$K$上で$\\sum_\\rho \\sup_K |E_1(s/\\rho) - 1| < \\infty$（正規収束）となる。

仮に零点が有限個（$0$個含む）$\\rho_1, \\dots, \\rho_m$だけなら、$B_* := B + \\sum_{k=1}^m \\rho_k^{-1}$として$\\xi(s) = \\frac12 e^{B_* s}\\prod_{k=1}^m (1 - s/\\rho_k)$と書ける。実数$x \\ge 1$では各因子が$|1 - x/\\rho_k| \\le (1 + 1/|\\rho_k|)x$を満たすから、$C := \\frac12\\prod_{k=1}^m (1 + 1/|\\rho_k|) > 0$とおくと$\\xi(x) \\le C x^m \\exp(|B_*|x)$、従って
$$
\\log\\xi(x) \\le \\log C + m\\log x + |B_*|x
$$
を得る。しかし先の正の実軸の下界からは$x \\to +\\infty$で$\\frac{\\log\\xi(x)}{x} \\to +\\infty$となるため矛盾する。ゆえに零点は無限個あり(1)を得る。

**ステップ2（定数$B$の計算）.** $\\xi(1 - s) = \\xi(s)$を微分し$s = 0$で$\\xi'(0) = -\\xi'(1)$、$\\xi(0) = \\xi(1) = \\frac12$ゆえ$B = -\\xi'(1)/\\xi(1)$。正則関数$g(s) = s - s(s - 1)I(s)$は$g(1) = 1,\\ g'(1) = 1 - I(1) = \\gamma_{\\mathrm{E}}$。倍数公式$\\Gamma(w)\\Gamma(w + \\frac12) = 2^{1 - 2w}\\sqrt{\\pi}\\,\\Gamma(2w)$の対数微分
$$
\\begin{aligned}
(\\Gamma'/\\Gamma)(w) &+ (\\Gamma'/\\Gamma)\\left(w + \\frac12\\right) \\\\
&= -2\\log 2 + 2(\\Gamma'/\\Gamma)(2w)
\\end{aligned}
$$
へ$w = \\frac12$を代入し$(\\Gamma'/\\Gamma)(1) = -\\gamma_{\\mathrm{E}}$を使うと$(\\Gamma'/\\Gamma)(\\frac12) = -2\\log 2 - \\gamma_{\\mathrm{E}}$。$\\xi(s) = \\frac12 s\\pi^{-s/2}\\Gamma(\\frac s2)g(s)$を$s = 1$で対数微分すると、
$$
\\begin{aligned}
\\frac{\\xi'(1)}{\\xi(1)}
&= 1 - \\frac12\\log\\pi + \\frac12(\\Gamma'/\\Gamma)\\left(\\frac12\\right) + \\frac{g'(1)}{g(1)} \\\\
&= 1 - \\frac12\\log\\pi - \\log 2 - \\frac{\\gamma_{\\mathrm{E}}}{2} + \\gamma_{\\mathrm{E}} \\\\
&= 1 + \\frac{\\gamma_{\\mathrm{E}}}{2} - \\frac12\\log(4\\pi).
\\end{aligned}
$$
符号を反転して$B = -\\frac{\\gamma_{\\mathrm{E}}}{2} - 1 + \\frac12\\log(4\\pi)$となり(2)を得る。

**ステップ3（対数微分と部分分数展開）.** アダマール分解定理より$\\mathbb{C} \\setminus Z_\\xi$上で$\\xi'/\\xi$の展開が括弧を単位に広義一様かつ各コンパクト集合$K$上で絶対収束する（$M := \\max_K |s|$に対し$|\\rho| \\ge 2M$で$|s - \\rho| \\ge \\frac12|\\rho|$ゆえ$\\left|\\frac{1}{s - \\rho} + \\frac{1}{\\rho}\\right| = \\frac{|s|}{|\\rho|\\,|s - \\rho|} \\le \\frac{2M}{|\\rho|^2}$、$\\sum_\\rho |\\rho|^{-2} < \\infty$から順序に依らず絶対収束<!--mn:mn-17-3-->）。

::: margin mn-17-3 | 括弧を単位とする理由 | 順序に依らず絶対収束
次節<!--ref:zeros#sec-17-3|§{n}.3-->[§17.3](#sec-17-3)<!--/ref-->で$N(T)$の偏角表示を導き、その次の<!--ref:zeros#thm-17-3|§{n}.4 定理 {n}.3-->[§17.4 定理 17.3](#thm-17-3)<!--/ref-->の零点個数公式から$\\sum_\\rho |\\rho|^{-1} = +\\infty$が従うため（<!--ex:zeros#exr-17-2|問題 {n}.2-->[問題 17.2](../exercises/ex17.md#exr-17-2)<!--/ex-->）、$\\frac{1}{s - \\rho}$と$\\frac{1}{\\rho}$の二つに分けると絶対収束しません。条件付きで和をとるには順序を指定して別に証明する必要があります。括弧を単位として初めて$O(|\\rho|^{-2})$の減衰が生まれます。
:::

$s \\in \\Omega_\\zeta \\setminus \\{0\\}$で$\\xi(s)$を対数微分すると、
$$
\\begin{aligned}
\\frac{\\xi'(s)}{\\xi(s)}
&= \\frac1s + \\frac{1}{s - 1} - \\frac12\\log\\pi \\\\
&\\quad + \\frac12(\\Gamma'/\\Gamma)\\left(\\frac s2\\right) + \\frac{\\zeta'(s)}{\\zeta(s)}.
\\end{aligned}
$$
漸化式$\\Gamma(w + 1) = w\\Gamma(w)$より$s \\notin 2\\mathbb{Z}_{\\le 0}$で$\\frac12(\\Gamma'/\\Gamma)(\\frac s2) + \\frac1s = \\frac12(\\Gamma'/\\Gamma)(\\frac s2 + 1)$ゆえ、
$$
\\begin{aligned}
\\frac{\\zeta'(s)}{\\zeta(s)}
&= B - \\frac{1}{s - 1} + \\frac12\\log\\pi \\\\
&\\quad - \\frac12(\\Gamma'/\\Gamma)\\left(\\frac s2 + 1\\right) \\\\
&\\quad + \\sum_\\rho \\left(\\frac{1}{s - \\rho} + \\frac{1}{\\rho}\\right).
\\end{aligned}
$$
両辺とも$s = 0$で正則ゆえ連続性から$s = 0$にも延び、$\\Omega_\\zeta$全域で第$1$式が成り立つ。さらに$\\Gamma'/\\Gamma$の展開を$w = \\frac s2$へ適用すると、$s \\notin 2\\mathbb{Z}_{\\le 0}$で
$$
\\begin{aligned}
-\\frac12(\\Gamma'/\\Gamma)\\left(\\frac s2 + 1\\right)
&= -\\frac12(\\Gamma'/\\Gamma)\\left(\\frac s2\\right) - \\frac1s \\\\
&= \\frac{\\gamma_{\\mathrm{E}}}{2} + \\sum_{n=1}^\\infty \\left(\\frac{1}{s + 2n} - \\frac{1}{2n}\\right).
\\end{aligned}
$$
右辺は$\\mathbb{C} \\setminus \\{-2n : n \\in \\mathbb{N}\\}$上で広義一様かつ各コンパクト集合上で絶対収束するから、連続性で$s = 0$を含め同領域全域へ延びる。定数項は$B + \\frac12\\log\\pi + \\frac{\\gamma_{\\mathrm{E}}}{2} = -1 + \\frac12\\log(4\\pi^2) = \\log(2\\pi) - 1$となり、$\\Omega_\\zeta$上で第$2$式を得る。$\\blacksquare$

第$2$式に$s = 0$を代入すると、$2$つの無限和はいずれも各項が$0$となって消え、$-1 - (-1) = 0$と相殺して$\\frac{\\zeta'(0)}{\\zeta(0)} = \\log(2\\pi)$が復元される（<!--ex:functional-equation#exr-14-2|第{n}章 問題 {n}.2-->[第14章 問題 14.2](../exercises/ex14.md#exr-14-2)<!--/ex-->の検算）。各極の留数は$s = 1$で$-1$、$s = -2n$で$+1$、各非自明零点$\\rho$で$+\\operatorname{ord}_\\rho(\\zeta)$である。

この留数配置を見れば、素数を数える将来の構図が一目で浮かぶ。正の実数$x > 1$に対して$F_x(s) := -\\frac{\\zeta'(s)}{\\zeta(s)}\\frac{x^s}{s}$を考えると、極$s = 1$における留数は$+x$となり、重複度$m_\\rho := \\operatorname{ord}_\\rho(\\xi)$を持つ各非自明零点$\\rho = \\beta + i\\gamma$における留数は$-m_\\rho\\frac{x^\\rho}{\\rho}$となる。しかし、これだけで直ちに「$\\psi(x) \\approx x - \\sum_\\rho x^\\rho/\\rho$」と結論するわけにはいかない。<!--ref:zeros#thm-17-2|定理 {n}.2-->[定理 17.2](#thm-17-2)<!--/ref--> (1)が保証するのは$\\tau > 1$に対する$\\sum_\\rho |\\rho|^{-\\tau} < \\infty$までであり、現時点では重複度込みの項$\\frac{x^\\rho}{\\rho}$の無限和が収束するかさえ未証明だからである。この和の収束性を調べ、積分路を移す際の横辺の位置を決めるには、まず零点が高さに沿ってどれだけの密度で並ぶかを知る必要がある。実際、後続の節で示す零点個数の評価を根拠として、任意の$x > 1$で$\\sum_\\rho |x^\\rho/\\rho| = +\\infty$と絶対収束しないため零点の隙間を通る横辺評価と$|\\gamma| \\le T$の対称打ち切りが要ることを、後の<!--ref:perron-distributions#thm-26-3|第{n}章 定理 {n}.3-->[第26章 定理 26.3](./ch26-perron-formula-and-horizontal-contours.md#thm-26-3)<!--/ref-->・<!--ref:explicit-formula#thm-27-1|第{n}章 定理 {n}.1-->[第27章 定理 27.1](./ch27-explicit-formula-and-spectrum.md#thm-27-1)<!--/ref-->で証明する。そこで<!--ref:zeros#sec-17-3|§{n}.3-->[§17.3](#sec-17-3)<!--/ref-->〜<!--ref:zeros#sec-17-4|§{n}.4-->[§17.4](#sec-17-4)<!--/ref-->では、高さ$T$までの零点総数$N(T)$と単位高さ区間あたりの局所密度を精密に数える。

::: tip ここを覚えておこう（後の章への伏線）：$-\\zeta'/\\zeta$の展開が明示公式と素数定理の要になる
<!--ref:zeros#thm-17-2|定理 {n}.2-->[定理 17.2](#thm-17-2)<!--/ref-->の$-\\frac{\\zeta'(s)}{\\zeta(s)} = \\frac{1}{s - 1} - \\sum_\\rho(\\frac{1}{s - \\rho} + \\frac{1}{\\rho}) + \\cdots$は、<!--ref:zeta-wall#thm-5-1|第{n}章 定理 {n}.1-->[第5章 定理 5.1](./ch05-log-derivative-and-real-wall.md#thm-5-1)<!--/ref--> (2)で実軸上に導き<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (2)で複素半平面$\\operatorname{Re}(s) > 1$へ延ばした素数冪和$\\sum_{n=1}^\\infty \\Lambda(n)n^{-s}$と表裏一体です。第IV部の<!--ch:weil-explicit-formula-->[第25章](./ch25-weil-smoothed-explicit-formula.md)<!--/ch-->では滑らかな窓関数に対応する急減少な重みを掛けて積分路を左へ移し、**平滑化明示公式**を導きます。さらに第V部の<!--ch:explicit-formula-->[第27章](./ch27-explicit-formula-and-spectrum.md)<!--/ch-->では鋭い打ち切りの重み$x^s/s$を用いて、$s = 1$から主項$x$、各$\\rho$から振動項$-x^\\rho/\\rho$を取り出す**フォン・マンゴルトの明示公式**へ到達します。<!--ch:pnt..zero-free-classical-wall-->[第30章](./ch30-pnt-and-classical-wall.md)〜[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->では実部評価から$\\zeta(1 + it) \\ne 0$（$t \\in \\mathbb{R} \\setminus \\{0\\}$）と素数定理へ至ります。
:::

---

<a id="sec-17-3"></a>
## §17.3 リーマン＝ジーゲル角$\\vartheta_{\\mathrm{RS}}(T)$と零点計数$N(T)$の偏角表示

::: prereq
### 一致の定理とオイラー積 | <!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->
一致の定理（<!--ref:identity-continuation#thm-8-1|定理 {n}.1-->[定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）、$\\operatorname{Re}(s) > 1$の無零点性および$\\zeta(2) > 0$。

### 偏角の持ち上げと長方形の巻き数 | <!--ref:residues#prop-9-2|第{n}章 命題 {n}.2-->[第9章 命題 9.2](./ch09-laurent-series-and-residues.md#prop-9-2)<!--/ref-->
連続偏角の持ち上げ（<!--ref:residues#lem-9-1|補題 {n}.1-->[補題 9.1](./ch09-laurent-series-and-residues.md#lem-9-1)<!--/ref-->）と正向き長方形の巻き数。

### 零点の孤立性と偏角の原理 | <!--ref:argument-products#thm-10-1|第{n}章 定理 {n}.1-->[第10章 定理 10.1](./ch10-argument-principle-and-rouche.md#thm-10-1)<!--/ref-->
コンパクト集合内の零点有限性（<!--ref:argument-products#lem-10-1|補題 {n}.1-->[補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->）と偏角変化による零点計数。

### 正則対数ガンマ関数 | <!--ref:stirling-jensen#def-15-1|第{n}章 定義 {n}.1-->[第15章 定義 15.1](./ch15-stirling-formula-and-jensen.md#def-15-1)<!--/ref-->
領域$U_0 := \\mathbb{C} \\setminus (-\\infty, 0]$上の正則対数$L = \\operatorname{Log}\\Gamma$。

### 閉帯への閉じ込めと実軸上の正値性 | <!--ref:zeros#thm-17-1|§{n}.1 定理 {n}.1-->[§17.1 定理 17.1](#thm-17-1)<!--/ref-->
非自明零点の$0 \\le \\beta \\le 1$、鏡像対称性$\\xi(1 - \\overline{s}) = \\overline{\\xi(s)}$（<!--ref:functional-equation#thm-14-2|第{n}章 定理 {n}.2-->[第14章 定理 14.2](./ch14-functional-equation-and-xi.md#thm-14-2)<!--/ref-->）、および全実数$x$での$\\xi(x) > 0$。
:::

非自明零点が無限個存在することは分かったが、高さ$T$までの帯$0 \\le \\sigma \\le 1,\\ 0 < t \\le T$には具体的に何個の零点が並んでいるのだろうか。1859年の原論文（[\`[Rie1859]\`](../references/bibliography.md#bib-rie1859)）でリーマンは、その個数がおよそ$\\frac{T}{2\\pi}\\log\\frac{T}{2\\pi} - \\frac{T}{2\\pi}$になることをわずか数行で予言した。なぜ$\\log T$という対数因子が付いて、個々の間隔が単調に縮むわけではないものの、平均の零点間隔は高さが上がるほど少しずつ詰まっていくのだろうか。

その仕組みは、<!--ch:argument-products-->[第10章](./ch10-argument-principle-and-rouche.md)<!--/ch-->の**偏角の原理**を長方形$[-1, 2] \\times [0, T]$に当てはめることで驚くほど明快に見えてくる。上辺$\\operatorname{Im}(s) = T$が零点を通らないとき、長方形を反時計回りに1周する間の$\\xi(s)$の偏角増分を$2\\pi$で割れば内部の零点総数$N(T)$が返る。さらに$\\xi(s)$の左右鏡像対称性を使うと、右半分$\\mathcal{L}_T\\colon 2 \\to 2 + iT \\to \\frac12 + iT$の上での偏角変化だけを測ればよい。

ここで$\\xi(s) = \\frac12 s(s - 1)\\cdot \\pi^{-s/2}\\Gamma\\bigl(\\frac s2\\bigr)\\cdot \\zeta(s)$を$3$つの因子の積として眺めてみよう：
1. **$s(s - 1)$の偏角変化**
   折れ線路$\\mathcal{L}_T$の始点$s = 2$で$s$と$s - 1$はいずれも正の実数（偏角$0$）であり、終点$s = \\frac12 + iT$では$s = \\frac12 + iT$と$s - 1 = -\\frac12 + iT$の偏角がそれぞれ$\\arctan(2T)$と$\\pi - \\arctan(2T)$になる。したがってどんなに$T$が大きくなっても、終点における$s$と$s - 1$の偏角の和はちょうど$\\pi$になる（$N(T)$の定数$+1$の源）。
2. **$\\pi^{-s/2}\\Gamma\\bigl(\\frac s2\\bigr)$の偏角変化$\\vartheta_{\\mathrm{RS}}(T)$**
   正則対数$L = \\operatorname{Log}\\Gamma$を用いると、終点$s = \\frac12 + iT$での累積偏角は$\\vartheta_{\\mathrm{RS}}(T) := \\operatorname{Im} L\\bigl(\\frac14 + \\frac{iT}{2}\\bigr) - \\frac{T}{2}\\log\\pi$で与えられる。次節では<!--ch:stirling-jensen-->[第15章](./ch15-stirling-formula-and-jensen.md)<!--/ch-->の複素スターリング公式を用いてこの主部が$\\frac{T}{2}\\log\\frac{T}{2\\pi} - \\frac{T}{2}$になることを示し、それが$N(T)$の主部を決定する。
3. **$\\zeta(s)$の偏角変化$\\pi S(T)$**
   残る$\\zeta(s)$自身の$\\mathcal{L}_T$に沿う偏角変化を$\\pi S(T)$とおく。本節ではまず偏角の原理をこの$3$因子へ分解し、次の厳密な恒等式$N(T) = 1 + \\frac1\\pi\\vartheta_{\\mathrm{RS}}(T) + S(T)$を確立する（誤差項$S(T) = O(\\log T)$の評価と$N(T)$の漸近公式は次節<!--ref:zeros#sec-17-4|§{n}.4-->[§17.4](#sec-17-4)<!--/ref-->で証明する）。

以下$U_0 := \\mathbb{C} \\setminus (-\\infty, 0]$上の正則対数ガンマを$L(s) := \\operatorname{Log}\\Gamma(s)$と略記し、主値角$\\operatorname{Arg}$と連続偏角$\\arg$を区別する。

<a id="def-17-1"></a>
> **定義 17.1（$\\vartheta_{\\mathrm{RS}}(t)$、零点計数関数$N(T)$、偏角変動項$S(T)$）**
> 1. **リーマン・ジーゲルのテータ関数**（Riemann–Siegel theta function）
>    すべての$t \\in \\mathbb{R}$に対し、正の実軸で実となる正則対数$L = \\operatorname{Log}\\Gamma$を用いて
>
>    $$
>    \\vartheta_{\\mathrm{RS}}(t)
>    := \\operatorname{Im} L\\left(\\frac14 + \\frac{it}{2}\\right) - \\frac t2\\log\\pi
>    $$
>
>    と定める（$\\mathbb{R}$上実数値$C^\\infty$級、$L(\\overline{w}) = \\overline{L(w)}$より奇関数、$\\vartheta_{\\mathrm{RS}}(0) = 0$）。
> 2. **零点計数関数$N(T)$（中点規約）**
>    $T > 0$が非自明零点の虚部と一致しないとき、$0 < \\gamma \\le T$を満たす相異なる非自明零点$\\rho = \\beta + i\\gamma \\in Z_\\xi$（同高さの別零点もそれぞれ数える）の重複度込み総数を
>
>    $$
>    N(T) := \\sum_{\\substack{\\rho \\in Z_\\xi \\\\ 0 < \\gamma \\le T}} \\operatorname{ord}_\\rho(\\xi)
>    $$
>
>    と定める。$T > 0$が零点の虚部と一致するときは$N(T) := \\frac12(N(T+) + N(T-))$と定める（任意の$R > 0$に対し閉帯内の有界領域$[0, 1] \\times [0, R]$はコンパクトゆえ恒等零でない$\\xi$の零点は有限個で、虚部は孤立し片側極限が有限に存在）。
> 3. **偏角の変動項$S(T)$（中点規約）**
>    $T > 0$が零点の虚部でないとき、折れ線路$\\mathcal{L}_T\\colon 2 \\to 2 + iT \\to \\frac12 + iT$上に$\\zeta$の零点も極もなく$\\zeta(2) > 0$。始点$2$で$0$として連続に持ち上げた偏角の終点値$\\arg\\zeta(\\frac12 + iT)$により
>
>    $$
>    S(T) := \\frac1\\pi\\arg\\zeta\\left(\\frac12 + iT\\right)
>    $$
>
>    と定める。$T > 0$が零点の虚部なら$S(T) := \\frac12(S(T+) + S(T-))$とする（片側極限の存在は直後の<!--ref:zeros#lem-17-2|補題 {n}.2-->[補題 17.2](#lem-17-2)<!--/ref-->で示す）。

$L(\\overline{w}) = \\overline{L(w)}$は$\\overline{L(\\overline{w})}$が$U_0$上正則で正の実軸上$\\log\\Gamma(x)$と一致するため一致の定理による。

<a id="lem-17-2"></a>
> **補題 17.2（$N(T)$の厳密偏角表示）**
> すべての$T > 0$に対し（零点の虚部では片側極限$S(T\\pm)$が存在し中点規約のもとで）、
>
> $$
> N(T) = 1 + \\frac1\\pi\\vartheta_{\\mathrm{RS}}(T) + S(T).
> $$

**証明.** まず$T > 0$が非自明零点の虚部でないとし、閉長方形$[-1, 2] \\times [0, T]$の正向き境界を$\\gamma_T$とする。

**偏角の原理の適用.** 閉長方形を含む少し大きい有界開長方形$\\Omega_T := (-2, 3) \\times (-1, T + 1)$は単連結で、その閉包$\\overline{\\Omega_T}$内の$\\xi$（$\\xi(0) = \\frac12 \\ne 0$ゆえ恒等零でない）の零点は孤立性とコンパクト性から有限個である。$\\gamma_T$上には下辺（$\\xi > 0$）・左右両辺（閉帯外）・上辺（仮定）のいずれにも零点がない。長方形内の重複度込み零点総数は$N(T)$、巻き数は内部$+1$・外部$0$ゆえ、$\\xi$を$\\Omega_T$に制限して偏角の原理（<!--ref:argument-products#thm-10-1|第{n}章 定理 {n}.1-->[第10章 定理 10.1](./ch10-argument-principle-and-rouche.md#thm-10-1)<!--/ref--> (1)(2)）を適用すれば$2\\pi N(T) = \\Delta_{\\gamma_T}\\arg\\xi$。

**下辺と左右鏡像.** 下辺上$\\xi(x) > 0$ゆえ増分は$0$。残りを右半分$\\mathcal{L}_T$（$2 \\to 2 + iT \\to \\frac12 + iT$）と左半分$\\mathcal{L}_T'$（$\\frac12 + iT \\to -1 + iT \\to -1$）に分ける。$\\mathcal{L}_T$の表示$s(u)$（$u \\in [0, 1]$）に対し、鏡像$\\widetilde{s}(u) := 1 - \\overline{s(u)}$は逆向きの道$-\\mathcal{L}_T'$を描き、
$$
\\begin{aligned}
\\xi(\\widetilde{s}(u))
&= \\xi(1 - \\overline{s(u)}) \\\\
&= \\xi(\\overline{s(u)}) = \\overline{\\xi(s(u))}.
\\end{aligned}
$$
$\\mathcal{L}_T$に沿う連続偏角の持ち上げを$\\varphi(u)$とすると$-\\mathcal{L}_T'$に沿う持ち上げは$-\\varphi(u)$ゆえ、向きを反転した$\\mathcal{L}_T'$の増分は$-((-\\varphi(1)) - (-\\varphi(0))) = \\varphi(1) - \\varphi(0) = \\Delta_{\\mathcal{L}_T}\\arg\\xi$。よって$2\\pi N(T) = 2\\Delta_{\\mathcal{L}_T}\\arg\\xi$、すなわち$\\pi N(T) = \\Delta_{\\mathcal{L}_T}\\arg\\xi$。

**3因子の和.** $\\mathcal{L}_T$上で$\\sigma \\ge \\frac12,\\ s \\ne 1$ゆえ$\\xi(s) = \\frac12 s(s - 1)\\cdot \\pi^{-s/2}\\Gamma(\\frac s2)\\cdot \\zeta(s)$の$3$因子は非零、始点$2$で正の実数。各持ち上げの和より
$$
\\begin{aligned}
\\pi N(T)
&= \\Delta_{\\mathcal{L}_T}\\arg\\bigl(s(s - 1)\\bigr) \\\\
&\\quad + \\Delta_{\\mathcal{L}_T}\\arg\\left(\\pi^{-s/2}\\Gamma\\left(\\frac s2\\right)\\right) \\\\
&\\quad + \\Delta_{\\mathcal{L}_T}\\arg\\zeta.
\\end{aligned}
$$
- **$s(s - 1)$**
  $\\mathcal{L}_T$（$s$の始点$2$）上で$s \\in U_0$、また$s - 1$は始点$1$を除き$\\operatorname{Im}(s - 1) > 0$ゆえ$s - 1 \\in U_0$。よって$2$因子$s,\\ s - 1$それぞれの連続偏角は主値$\\operatorname{Arg}$に一致して始点で$0$となり、終点$s = \\frac12 + iT$での各主値の和（積の偏角$\\pi$自体は主値域$(-\\pi, \\pi)$外）は
  $$
  \\begin{aligned}
  \\Delta_{\\mathcal{L}_T}\\arg\\bigl(s(s - 1)\\bigr)
  &= \\operatorname{Arg}\\left(\\frac12 + iT\\right) + \\operatorname{Arg}\\left(-\\frac12 + iT\\right) \\\\
  &= \\arctan(2T) + \\bigl(\\pi - \\arctan(2T)\\bigr) \\\\
  &= \\pi.
  \\end{aligned}
  $$
- **$\\pi^{-s/2}\\Gamma(s/2)$**
  $\\frac s2 \\in U_0$ゆえ$L(\\frac s2) - \\frac s2\\log\\pi$の虚部が連続偏角を与え、始点$2$で$0$、終点$\\frac12 + iT$で$\\vartheta_{\\mathrm{RS}}(T)$。
- **$\\zeta(s)$**
  定義より$\\pi S(T)$。

合算して$\\pi$で割れば非零点高さの$T > 0$で等式を得る。

**零点高さへの延長.** $T > 0$が零点の虚部なら、虚部の孤立性より十分小さい$\\varepsilon > 0$で$(T - \\varepsilon, T)$と$(T, T + \\varepsilon)$に零点高さはなく、$S(T') = N(T') - 1 - \\frac1\\pi\\vartheta_{\\mathrm{RS}}(T')$。$N$の片側定数性と$\\vartheta_{\\mathrm{RS}}$の連続性から$S(T\\pm) = N(T\\pm) - 1 - \\frac1\\pi\\vartheta_{\\mathrm{RS}}(T)$が存在し、平均をとればすべての$T > 0$で成り立つ。$\\blacksquare$

<!--ref:zeros#lem-17-2|補題 {n}.2-->[補題 17.2](#lem-17-2)<!--/ref-->によって零点個数$N(T)$は$1 + \\frac1\\pi\\vartheta_{\\mathrm{RS}}(T) + S(T)$へ正確に分解された。しかしこの段階ではまだ、「$\\vartheta_{\\mathrm{RS}}(T)$が$T \\to \\infty$でどれほどの速さで増大するのか」「$\\zeta$の偏角変動項$S(T)$が同じ規模で暴走して主部を打ち消したりしないか」が分かっていない。次節では複素スターリング公式とイェンセンの公式を投入してこの$2$つを解き明かす。

---

<a id="sec-17-4"></a>
## §17.4 零点個数公式$N(T)$の証明と局所零点密度

::: prereq
### $\\zeta(s)$の積分表示と共役対称性 | <!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->
$\\operatorname{Re}(s) > 1$のディリクレ級数、$\\Omega_+$上の$\\zeta(s) = \\frac{s}{s - 1} - s I(s)$、および$\\zeta(\\overline{w}) = \\overline{\\zeta(w)}$（<!--ref:functional-equation#thm-14-2|第{n}章 定理 {n}.2-->[第14章 定理 14.2](./ch14-functional-equation-and-xi.md#thm-14-2)<!--/ref-->）。

### 連続偏角の持ち上げ | <!--ref:residues#lem-9-1|第{n}章 補題 {n}.1-->[第9章 補題 9.1](./ch09-laurent-series-and-residues.md#lem-9-1)<!--/ref-->
零点を通らない曲線に沿った連続偏角の持ち上げ。

### 複素スターリング公式とイェンセンの公式 | <!--ref:stirling-jensen#thm-15-2|第{n}章 定理 {n}.2-->[第15章 定理 15.2](./ch15-stirling-formula-and-jensen.md#thm-15-2)<!--/ref-->
$L = \\operatorname{Log}\\Gamma$の複素スターリング公式（<!--ref:stirling-jensen#thm-15-1|定理 {n}.1-->[定理 15.1](./ch15-stirling-formula-and-jensen.md#thm-15-1)<!--/ref-->）と境界零点込みの零点個数上界。

### 定義と厳密偏角表示 | <!--ref:zeros#lem-17-2|§{n}.3 補題 {n}.2-->[§17.3 補題 17.2](#lem-17-2)<!--/ref-->
$\\vartheta_{\\mathrm{RS}}(T)$、$N(T)$、$S(T)$の定義（<!--ref:zeros#def-17-1|定義 {n}.1-->[定義 17.1](#def-17-1)<!--/ref-->）と等式$N(T) = 1 + \\frac1\\pi\\vartheta_{\\mathrm{RS}}(T) + S(T)$。
:::

まず前節で残した$2$つの問いの$1$つ目、$S(T)$の制御から片づけよう。右の鉛直線分$2 \\to 2 + iT$上では絶対収束級数の評価により$\\operatorname{Re}\\zeta(2 + it) \\ge \\frac14 > 0$と虚軸を跨げない。残る水平線分$2 + iT \\to \\frac12 + iT$では、開区間$(\\frac12, 2)$内で$\\operatorname{Re}\\zeta(\\sigma + iT) = 0$となる点の個数$q$（符号が変わらなくても数える）さえ抑えれば、それらで区切られた各開区間で偏角の純変化の絶対値は高々$\\pi$に閉じ込められる。そして実軸上で$\\operatorname{Re}\\zeta(x + iT)$に一致する補助関数$g_T(z) := \\frac12(\\zeta(z + iT) + \\zeta(z - iT))$を使えば、<!--ch:stirling-jensen-->[第15章](./ch15-stirling-formula-and-jensen.md)<!--/ch-->の**イェンセンの公式**が$q = O(\\log T)$を保証してくれるのである<!--mn:mn-17-4-->。もう$1$つの柱である$\\vartheta_{\\mathrm{RS}}(T)$の漸近は、<!--ref:stirling-jensen#thm-15-1|第{n}章 定理 {n}.1-->[第15章 定理 15.1](./ch15-stirling-formula-and-jensen.md#thm-15-1)<!--/ref-->（複素スターリング公式）を$w = \\frac14 + \\frac{iT}{2}$へ直接当てはめることで得られ、$N(T)$の主部が確定する。

::: margin mn-17-4 | 実部の零点を正則関数で数える | 実軸上で$\\operatorname{Re}\\zeta(x + iT)$に一致する補助関数
水平線分上の実変数$\\sigma \\in [\\frac12, 2]$に対する実部$\\sigma \\mapsto \\operatorname{Re}\\zeta(\\sigma + iT)$だけでは、複素円板上の正則関数に対するイェンセンの公式をそのまま使えません。そこで共役対称性$\\zeta(\\overline{w}) = \\overline{\\zeta(w)}$を用いて$g_T(z) := \\frac12\\bigl(\\zeta(z + iT) + \\zeta(z - iT)\\bigr)$を作ると、$g_T$は$\\mathbb{C} \\setminus \\{1 \\pm iT\\}$上で正則となり、実軸上（とくに$(0, 4)$）で$\\operatorname{Re}\\zeta(x + iT)$に一致します。$T > 4$なら極$1 \\pm iT$が円板$D(2, 2)$の外に出るため、$D(2, 2)$上で正則な$g_T$にイェンセンの公式を適用して実部の零点の個数$q$を上から抑えられます。
:::

<a id="lem-17-3"></a>
> **補題 17.3（偏角変動項の評価$S(T) = O(\\log T)$）**
> 絶対定数$C > 0$が存在して、すべての$T \\ge 2$に対し$|S(T)| \\le C\\log T$（すなわち$S(T) = O(\\log T)$）。

**証明.** まず$T > 4$かつ$T$が零点の虚部でないとする。

**ステップ1（鉛直線分と中心下界）.** 任意の$t \\in \\mathbb{R}$に対し、積分比較（$n \\ge 3$で$n^{-2} \\le \\int_{n-1}^n x^{-2}\\,dx$）より
$$
\\begin{aligned}
|\\zeta(2 + it) - 1|
&\\le \\sum_{n=2}^\\infty \\frac{1}{n^2} \\\\
&\\le \\frac14 + \\int_2^\\infty \\frac{dx}{x^2} = \\frac34.
\\end{aligned}
$$
ゆえに$\\operatorname{Re}\\zeta(2 + it) \\ge 1 - \\frac34 = \\frac14 > 0$。鉛直線分$2 \\to 2 + iT$上で$\\zeta(2 + it)$は右開半平面に留まるため、連続偏角は$(-\\frac\\pi2, \\frac\\pi2)$を出ず$|\\arg\\zeta(2 + iT)| < \\frac\\pi2$。

**ステップ2（水平線分と補助関数$g_T$）.** $g_T(z) := \\frac12(\\zeta(z + iT) + \\zeta(z - iT))$は$\\mathbb{C} \\setminus \\{1 \\pm iT\\}$上正則。$T > 4$より中心$2$から極までの距離は$\\sqrt{1 + T^2} > 2$ゆえ$D(2, 2)$上正則である。共役対称性より$x \\in (0, 4)$で$g_T(x) = \\operatorname{Re}\\zeta(x + iT)$、ステップ$1$より$g_T(2) \\ge \\frac14 > 0$ゆえ$g_T \\not\\equiv 0$で$[\\frac12, 2]$内の零点は有限個。

$(\\frac12, 2)$の相異なる実零点を$\\sigma_1 < \\cdots < \\sigma_q$（$q \\ge 0$）とし、$\\sigma_0 := \\frac12,\\ \\sigma_{q+1} := 2$とおく。各開区間$(\\sigma_j, \\sigma_{j+1})$で$\\operatorname{Re}\\zeta(\\sigma + iT) \\ne 0$ゆえ$\\arg\\zeta(\\sigma + iT)$はある整数$k_j \\in \\mathbb{Z}$に対する幅$\\pi$の開区間$(k_j\\pi - \\frac\\pi2, k_j\\pi + \\frac\\pi2)$に留まり、連続性より両端を含めて$|\\arg\\zeta(\\sigma_j + iT) - \\arg\\zeta(\\sigma_{j+1} + iT)| \\le \\pi$。全小区間の偏角変化を足し合わせ<!--mn:mn-17-5-->、ステップ$1$と合わせると
$$
\\begin{aligned}
\\left|\\arg\\zeta\\left(\\frac12 + iT\\right)\\right|
&\\le |\\arg\\zeta(2 + iT)| + (q + 1)\\pi \\\\
&< \\left(q + \\frac32\\right)\\pi,
\\end{aligned}
$$
すなわち$|S(T)| \\le q + \\frac32$。

::: margin mn-17-5 | 実部の零点数で偏角を抑える仕組み | 偏角変化を足し合わせ
実部が零でない開区間では値が右半平面か左半平面の一方に閉じ込められるため、各小区間で偏角は高々$\\pi$しか動きません。これで$\\arg\\zeta$の評価が正則関数$g_T$の零点個数評価へ帰着されます。
:::

**ステップ3（円周上の上界とイェンセンの公式）.** $h_T(w) := g_T(2 + w)$は$D(0, 2)$上正則で$h_T(0) \\ge \\frac14$、$[\\frac12, 2] \\subset \\overline{D(2, \\frac32)}$より$q \\le n_{h_T}(\\frac32)$。$|z - 2| = \\frac74$上の点$z$に対し$s_\\pm := z \\pm iT$とおくと、$\\operatorname{Re}(s_\\pm) = \\operatorname{Re}(z) \\ge \\frac14$であり、
$$
\\begin{aligned}
|s_\\pm - 1| &\\ge |\\operatorname{Im}(s_\\pm)| \\ge T - \\frac74, \\\\
|s_\\pm| &\\le |z| + T \\le \\frac{15}{4} + T.
\\end{aligned}
$$
ここで$T > 4$ゆえ$T - \\frac74 > 1$かつ$\\frac{15}{4} + T < 2T$であり、$|s_\\pm - 1| > 1$および$|s_\\pm| < 2T$を得る。積分表示で$|I(s_\\pm)| \\le \\int_1^\\infty x^{-5/4}\\,dx = 4$ゆえ、
$$
\\begin{aligned}
|\\zeta(s_\\pm)|
&\\le \\frac{|s_\\pm|}{|s_\\pm - 1|} + 4|s_\\pm| \\\\
&\\le 5|s_\\pm| \\\\
&\\le 10T,
\\end{aligned}
$$
よって$M_{h_T}(\\frac74) \\le 10T$。境界$|w| = \\frac74$上の零点込みで成り立つイェンセンの零点個数上界（<!--ref:stirling-jensen#thm-15-2|第{n}章 定理 {n}.2-->[第15章 定理 15.2](./ch15-stirling-formula-and-jensen.md#thm-15-2)<!--/ref-->）を$r := \\frac32,\\ R := \\frac74$（$R/r = \\frac76$）へ適用すると
$$
\\begin{aligned}
q &\\le n_{h_T}\\left(\\frac32\\right) \\\\
&\\le \\frac{1}{\\log(7/6)}\\log\\frac{M_{h_T}(7/4)}{|h_T(0)|} \\\\
&\\le \\frac{\\log(40T)}{\\log(7/6)}.
\\end{aligned}
$$
ゆえに$T > 4$の非零点高さで$|S(T)| \\le \\frac{\\log(40T)}{\\log(7/6)} + \\frac32$。

**ステップ4（零点高さと$2 \\le T \\le 4$）.** $T > 4$が零点の虚部なら、十分小さい$\\varepsilon > 0$で$(T - \\varepsilon, T)$と$(T, T + \\varepsilon)$はともに$(4, \\infty)$に含まれ零点高さを含まない。両側極限$T' \\to T\\pm$の平均をとれば上の不等式がすべての$T > 4$で成り立つ。

残る$2 \\le T \\le 4$では<!--ref:zeros#lem-17-2|補題 {n}.2-->[補題 17.2](#lem-17-2)<!--/ref-->より$|S(T)| \\le N(T) + 1 + \\frac1\\pi|\\vartheta_{\\mathrm{RS}}(T)|$。$[2, 4]$上で$0 \\le N(T) \\le N(4+)$かつ連続関数$\\vartheta_{\\mathrm{RS}}$は有界ゆえ絶対定数$M_0 > 0$で$|S(T)| \\le M_0$。$\\log T \\ge \\log 2$で割り戻せば、すべての$T \\ge 2$で$|S(T)| \\le C\\log T$となる絶対定数$C > 0$を得る。$\\blacksquare$

複素スターリング公式と上の$2$補題を合わせて零点個数公式と局所密度を得る。第$3$項の「単位高さ区間内の零点数が$O(\\log T)$以下」という局所密度評価は、のちに<!--ch:perron-distributions-->[第26章](./ch26-perron-formula-and-horizontal-contours.md)<!--/ch-->で打ち切り明示公式の水平積分路を「零点の隙間を縫って安全に通す高さ$T_k$」を選び出すときの絶対的切り札になる。

<a id="thm-17-3"></a>
> **定理 17.3（リーマン＝フォン・マンゴルトの零点個数公式と局所密度）**
> 以下の暗黙定数はすべて絶対定数である。
>
> 1. **$\\vartheta_{\\mathrm{RS}}(T)$の漸近展開**（$T \\ge 2$）
>
>    $$
>    \\vartheta_{\\mathrm{RS}}(T)
>    = \\frac T2\\log\\frac{T}{2\\pi} - \\frac T2 - \\frac\\pi8 + O\\left(\\frac1T\\right).
>    $$
>
> 2. **リーマン＝フォン・マンゴルトの公式**（Riemann–von Mangoldt formula、$T \\ge 2$・中点規約）
>
>    $$
>    \\begin{aligned}
>    N(T)
>    &= \\frac{T}{2\\pi}\\log\\frac{T}{2\\pi} - \\frac{T}{2\\pi} \\\\
>    &\\quad + \\frac78 + S(T) + O\\left(\\frac1T\\right)
>    \\end{aligned}
>    $$
>
>    および$S(T) = O(\\log T)$。とくに$N(T) = \\frac{T}{2\\pi}\\log\\frac{T}{2\\pi e} + O(\\log T)$。
> 3. **単位高さ区間内の局所零点密度**（$T \\ge 2$、両端を含む相異なる$\\rho = \\beta + i\\gamma \\in Z_\\xi$の和）
>
>    $$
>    \\sum_{\\substack{\\rho \\in Z_\\xi \\\\ T \\le \\gamma \\le T + 1}} \\operatorname{ord}_\\rho(\\xi) = O(\\log T).
>    $$

**証明.** **(1)** $w := \\frac14 + \\frac{iT}{2} \\in S_{\\pi/2}$は$|w| \\ge \\frac T2$。複素スターリング公式$L(w) = (w - \\frac12)\\operatorname{Log} w - w + \\frac12\\log(2\\pi) + R(w)$（<!--ref:stirling-jensen#thm-15-1|第{n}章 定理 {n}.1-->[第15章 定理 15.1](./ch15-stirling-formula-and-jensen.md#thm-15-1)<!--/ref-->）の虚部をとると、
$$
\\operatorname{Im} L(w) = \\frac T2\\log|w| - \\frac14\\operatorname{Arg} w - \\frac T2 + \\operatorname{Im} R(w).
$$
$|w| = \\frac T2\\sqrt{1 + \\frac{1}{4T^2}}$と$\\log(1 + u) \\le u$より$0 \\le \\log|w| - \\log\\frac T2 \\le \\frac{1}{8T^2}$ゆえ$\\frac T2\\log|w| = \\frac T2\\log\\frac T2 + O(T^{-1})$。$\\operatorname{Arg} w = \\frac\\pi2 - \\arctan\\frac{1}{2T}$と$0 < \\arctan u \\le u$より$-\\frac14\\operatorname{Arg} w = -\\frac\\pi8 + O(T^{-1})$。さらに$w \\in S_{\\pi/2}$（$\\sin^2\\frac\\pi4 = \\frac12$）の剰余評価より$|R(w)| \\le \\frac{1}{4|w|} \\le \\frac{1}{2T}$。合算して$\\frac T2\\log\\pi$を引けば(1)を得る。

**(2)** <!--ref:zeros#lem-17-2|補題 {n}.2-->[補題 17.2](#lem-17-2)<!--/ref-->に(1)を代入すれば$1 - \\frac18 = \\frac78$が現れ、<!--ref:zeros#lem-17-3|補題 {n}.3-->[補題 17.3](#lem-17-3)<!--/ref-->を合わせれば後半も従う。

**(3)** まず$T \\ge 3$とする。中点規約では端点が半分しか入らないため、孤立性より非零点高さ$T_1 \\in (T - \\frac12, T),\\ T_2 \\in (T + 1, T + \\frac32)$をとる。$2 < T_1 < T < T + 1 < T_2 < 2T,\\ T_2 - T_1 < 2$であり、
$$
\\sum_{\\substack{\\rho \\in Z_\\xi \\\\ T \\le \\gamma \\le T + 1}} \\operatorname{ord}_\\rho(\\xi)
\\le N(T_2) - N(T_1).
$$
$f(t) := \\frac{t}{2\\pi}\\log\\frac{t}{2\\pi e}$は$f'(t) = \\frac{1}{2\\pi}\\log\\frac{t}{2\\pi}$ゆえ、平均値の定理からある$c \\in (T_1, T_2) \\subset (2, 2T)$で
$$
\\begin{aligned}
|f(T_2) - f(T_1)|
&= (T_2 - T_1)|f'(c)| \\\\
&\\le \\frac1\\pi\\left|\\log\\frac{c}{2\\pi}\\right| = O(\\log T).
\\end{aligned}
$$
これに(2)の誤差$O(\\log T_1) + O(\\log T_2) = O(\\log T)$を加えて$N(T_2) - N(T_1) = O(\\log T)$。$2 \\le T < 3$は有限値$N(5+)$を$\\log 2$で割り戻せば吸収される。$\\blacksquare$

主部$f(T)$の微分$f'(T) = \\frac{1}{2\\pi}\\log\\frac{T}{2\\pi}$が示唆する通り、広い区間$[T, 2T]$では$N(2T) - N(T) \\sim \\frac{T\\log T}{2\\pi}$（$T \\to \\infty$）となる。よって大きい$T$で$[T, 2T]$全体を代表する間隔の尺度は$\\frac{2\\pi}{\\log T}$である（個々の隣り合う間隔は一定でなく、単位区間の漸近とも異なる）。

零点表（[\`[LMFDB]\`](../references/bibliography.md#bib-lmfdb-zeta)）および\`mpmath\`の\`zetazero\`による数値照合では、$0 < T \\le 50$に臨界線$\\sigma = \\frac12$上の$10$個の零点が確認される。最初の高さは$\\gamma_1 \\approx 14.135$、$10$番目の高さは$\\gamma_{10} \\approx 49.774$であり、途中の各高さは下の図解のボタンから個別に確認できる。$T = 50$における滑らかな主部$M(T) := f(T) + \\frac78$の値は約$9.42278$（約$9.42$）である。もっとも、ここで確認したのは$0 < T \\le 50$の$10$個に関する数値表の照合にとどまり、任意の高さでの振る舞いや、すべての非自明零点が臨界線上にあるというリーマン予想の断定とは明確に区別しなければならない。

それだけではない。<!--ref:zeros#thm-17-3|定理 {n}.3-->[定理 17.3](#thm-17-3)<!--/ref-->で確立した$N(T)$は、上半平面$0 < \\operatorname{Im}(s) \\le T$にある閉帯$0 \\le \\sigma \\le 1$全体の零点を重複度込みで数えた総数（零点の高さでは中点規約）であり、下半平面の複素共役$\\overline{\\rho}$は範囲に入らない。ここで高さ$\\gamma > 0$を$1$つ固定し、同じ高さにある臨界線上の$2$重零点$\\frac12 + i\\gamma$と、<!--ref:functional-equation#sec-14-2|第{n}章 §{n}.2-->[第14章 §14.2](./ch14-functional-equation-and-xi.md#sec-14-2)<!--/ref-->の反例多項式$Q(s)$の上半平面根のように臨界線を挟む鏡映対$\\beta + i\\gamma,\\ 1 - \\beta + i\\gamma$（$\\frac12 < \\beta < 1$）の$2$つが単純零点として並ぶ場合という、$2$通りの仮想の配置を比べてみよう。どちらもその高さ$\\gamma$に由来する$N(T)$の増分は$T < \\gamma,\\ T = \\gamma,\\ T > \\gamma$でそれぞれ$0,\\ 1,\\ 2$となり、帯の外周に沿う偏角変化だけでは横方向の座標$\\sigma$の違いを見分けられない。すなわち、零点の「個数」は数え切ったが、それらの「場所」が本当にすべて$\\operatorname{Re}(s) = \\frac12$上にあるかという問いはまだ開いている。そこで次節では、臨界線上の零点そのものを捉える解析装置を導入し、リーマン予想を厳密に定式化する。

<a id="fig-17-02"></a>
::: figure fig-17-02 対話型図解 17.2：零点個数階段$N(T)$とリーマン＝フォン・マンゴルトの理論曲線
1. $0 < T \\le 50$で階段$N(T)$と主部$M(T) = \\frac{T}{2\\pi}\\log\\frac{T}{2\\pi e} + \\frac78$を重ね、$T = 14.13$（$N = 0$）、第$1$零点の高さ$\\gamma_1$（中点規約$N = 0.5$）、直後$T = 14.18$（$N = 1$）を切り替えて跳びと中点規約を確かめよう。
2. 残差$N(T) - M(T)$の振動を観察し、この差は大きい$T$で$S(T) + O(1/T)$であって小さい$T$では$S(T)$そのものでないこと、また最初の$10$個だけでは$T \\to \\infty$の漸近挙動を確認・証明できないことを<!--ref:zeros#thm-17-3|定理 {n}.3-->[定理 17.3](#thm-17-3)<!--/ref-->と照らし合わせて確認しよう。
:::

---

<a id="sec-17-5"></a>
## §17.5 ハーディの$Z(t)$関数とリーマン予想の厳密な定式化

::: prereq
### $\\Xi(t)$の実数値偶関数性 | <!--ref:functional-equation#thm-14-2|第{n}章 定理 {n}.2-->[第14章 定理 14.2](./ch14-functional-equation-and-xi.md#thm-14-2)<!--/ref-->
$\\Xi(t) = \\xi(\\frac12 + it)$が$\\mathbb{R}$上で実数値の偶関数であること。

### 対称性・零点無限性・$\\vartheta_{\\mathrm{RS}}(t)$ | <!--ref:zeros#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](#thm-17-2)<!--/ref-->
$4$つ組対称性と$\\zeta(\\frac12) < 0$（<!--ref:zeros#thm-17-1|定理 {n}.1-->[定理 17.1](#thm-17-1)<!--/ref-->）、零点の無限性、$\\vartheta_{\\mathrm{RS}}(t)$の滑らかさと奇関数性（<!--ref:zeros#def-17-1|定義 {n}.1-->[定義 17.1](#def-17-1)<!--/ref-->）。
:::

臨界線上の$\\zeta(\\frac12 + it)$は一般に複素数値だが、$\\Xi(t) = \\xi(\\frac12 + it)$は実数値である。ただし、$\\xi(s)$とそこから生まれる$\\Xi(t)$は臨界帯全体の零点を対称性の枠に収めるのに最適である一方、$|\\Gamma(\\frac14 + \\frac{it}{2})| \\sim \\sqrt{2\\pi}\\,(t/2)^{-1/4} e^{-\\pi t/4}$（$t \\to +\\infty$、<!--ex:stirling-jensen#exr-15-1|第{n}章 問題 {n}.1-->[第15章 問題 15.1](../exercises/ex15.md#exr-15-1)<!--/ex-->）という急激な指数減衰を含むため、たとえば$t = 30$では$|\\Gamma(\\frac14 + 15i)| \\approx 7.45 \\times 10^{-11}$、$\\Xi(30) \\approx -1.50 \\times 10^{-8}$まで縮んでグラフが読みにくい。そこで**ゴッドフリー・ハロルド・ハーディ**（Godfrey Harold Hardy）に因む次の関数のように、指数減衰や負の前置因子を切り離して、$\\left|\\zeta\\bigl(\\frac12 + it\\bigr)\\right|$の大きさをそのまま保つ位相の回転$e^{i\\vartheta_{\\mathrm{RS}}(t)}$だけを$\\zeta(\\frac12 + it)$に掛ける。

<a id="def-17-2"></a>
> **定義 17.2（ハーディの$Z$関数）**
> リーマン・ジーゲルのテータ関数$\\vartheta_{\\mathrm{RS}}(t)$を用い、すべての$t \\in \\mathbb{R}$に対し**ハーディの$Z$関数**（Hardy's $Z$-function）を
>
> $$
> Z(t) := e^{i\\vartheta_{\\mathrm{RS}}(t)}\\zeta\\left(\\frac12 + it\\right)
> $$
>
> と定める。

$2\\pi$の整数倍の枝差は指数化すると消えるが、連続枝$L = \\operatorname{Log}\\Gamma$に基づく$\\vartheta_{\\mathrm{RS}}(t)$をとることで位相を実数として途切れず追える。ここで$Z(t)$と$\\xi(s)$・$\\Xi(t)$の違いを明確に押さえておこう。第$1$に、$\\xi(s)$が$\\mathbb{C}$全体で定義された整関数であるのに対し、$Z(t)$は臨界線$\\operatorname{Re}(s) = \\frac12$上の実変数$t \\in \\mathbb{R}$だけを対象とする。第$2$に、$\\Xi(t)$が$t$に応じて$e^{-\\pi|t|/4}$で急減衰する重みを伴うのに対し、$Z(t)$は複素数$\\zeta(\\frac12 + it)$の絶対値$|\\zeta(\\frac12 + it)|$を$1$ミリも変えずに$\\vartheta_{\\mathrm{RS}}(t)$だけ回して実軸の上へ真っ直ぐ引き戻す「純粋な回転装置」である。こうして臨界線$\\operatorname{Re}(s) = \\frac12$上の零点は、偶数位も含めて実数値関数$Z(t)$の実零点と過不足なく対応する。ただし第$3$に、$Z(t)$の符号反転のみを見る探索が拾えるのは臨界線上の奇数位の零点に限られ（偶数位の実零点では横軸に接するだけで符号を変えず見落とされ、そもそも$Z(t)$は臨界線外の零点には触れない）、$Z(t)$の符号変化の観察と、$\\xi(s)$のすべての零点に対する全称命題としてのリーマン予想とは役割が異なる。

<a id="thm-17-4"></a>
> **定理 17.4（ハーディの$Z$関数の実数値性・符号反転と重複度）**
> 1. **$\\Xi(t)$との関係と実数値偶関数性**
>    すべての$t \\in \\mathbb{R}$に対し
>
>    $$
>    \\begin{aligned}
>    \\Xi(t)
>    &= -\\frac12\\left(t^2 + \\frac14\\right)\\pi^{-1/4} \\\\
>    &\\quad \\times \\left|\\Gamma\\left(\\frac14 + \\frac{it}{2}\\right)\\right| Z(t).
>    \\end{aligned}
>    $$
>
>    ゆえに$Z(t)$は$\\mathbb{R}$上の実数値$C^\\infty$級偶関数であり、$|Z(t)| = |\\zeta(\\frac12 + it)|$と$Z(0) = \\zeta(\\frac12) < 0$を満たす。
> 2. **零点の対応・符号反転と重複度の偶奇**
>    $Z(t_0) = 0 \\iff \\zeta(\\frac12 + it_0) = 0$。また$a < b$で$Z(a)Z(b) < 0$なら、ある$t_0 \\in (a, b)$で$\\zeta(\\frac12 + it_0) = 0$となる。さらに$s_0 := \\frac12 + it_0$が重複度$m \\in \\mathbb{N}$の零点なら、$t_0$の開近傍上で実数値$C^\\infty$級かつ$h(t_0) \\ne 0$な関数$h$により$Z(t) = (t - t_0)^m h(t)$と書け、$m$が奇数なら符号を反転し、偶数なら反転しない。

**証明.** **(1)** $s := \\frac12 + it$に対し$\\frac12 s(s - 1) = -\\frac12(t^2 + \\frac14) < 0$。$L = \\operatorname{Log}\\Gamma$と$\\pi^{-s/2} = \\pi^{-1/4} e^{-i\\frac t2\\log\\pi}$より
$$
\\begin{aligned}
\\pi^{-s/2}\\Gamma\\left(\\frac s2\\right)
&= \\pi^{-1/4}\\left|\\Gamma\\left(\\frac14 + \\frac{it}{2}\\right)\\right| \\\\
&\\quad \\times \\exp\\left(i\\operatorname{Im} L\\left(\\frac14 + \\frac{it}{2}\\right) - i\\frac t2\\log\\pi\\right) \\\\
&= \\pi^{-1/4}\\left|\\Gamma\\left(\\frac14 + \\frac{it}{2}\\right)\\right| e^{i\\vartheta_{\\mathrm{RS}}(t)}.
\\end{aligned}
$$
これを$\\Xi(t) = \\frac12 s(s - 1)\\pi^{-s/2}\\Gamma(\\frac s2)\\zeta(s)$へ代入すると主張の等式を得る。係数$g(t) := -\\frac12(t^2 + \\frac14)\\pi^{-1/4}|\\Gamma(\\frac14 + \\frac{it}{2})|$について、$\\Gamma(w)$は右半平面$\\operatorname{Re}(w) > 0$上で正則かつ零点を持たないため$|\\Gamma(\\frac14 + \\frac{it}{2})| = \\sqrt{\\Gamma(\\frac14 + \\frac{it}{2})\\overline{\\Gamma(\\frac14 + \\frac{it}{2})}}$は$\\mathbb{R}$上で正の$C^\\infty$級関数であり、共役対称性$\\Gamma(\\overline{w}) = \\overline{\\Gamma(w)}$から偶関数である。ゆえに$g(t)$は$\\mathbb{R}$上厳密に負の$C^\\infty$級偶関数であり、$\\Xi(t)$も実数値$C^\\infty$級偶関数ゆえ$Z(t) = \\Xi(t)/g(t)$も同様である。$|e^{i\\vartheta_{\\mathrm{RS}}(t)}| = 1$より$|Z(t)| = |\\zeta(\\frac12 + it)|$、$\\vartheta_{\\mathrm{RS}}(0) = 0$より$Z(0) = \\zeta(\\frac12) < 0$。

**(2)** 零点の一致は$|Z(t_0)| = |\\zeta(\\frac12 + it_0)|$、符号反転からの存在は中間値の定理による。重複度$m$の零点$s_0 = \\frac12 + it_0$では$\\operatorname{ord}_{s_0}(\\xi) = m$ゆえ$D(s_0, r)$上で正則かつ$H(s_0) \\ne 0$な関数$H$により$\\xi(s) = (s - s_0)^m H(s)$。$s - s_0 = i(t - t_0)$より
$$
\\begin{aligned}
Z(t) &= (t - t_0)^m h(t), \\\\
h(t) &:= \\frac{i^m H(\\frac12 + it)}{g(t)}.
\\end{aligned}
$$
$h$は$(t_0 - r, t_0 + r)$上$C^\\infty$級かつ$h(t_0) \\ne 0$であり、$t \\ne t_0$では$h(t) = Z(t)/(t - t_0)^m \\in \\mathbb{R}$ゆえ連続性から$h(t_0) \\in \\mathbb{R} \\setminus \\{0\\}$となる。よって$t_0$の前後における$Z(t)$の符号変化は$m$の偶奇と一致する。$\\blacksquare$

数値観察例と、符号反転による零点検出の限界を確認しておこう。
- **数値観察例と演習での保証**
  $Z(0) = \\zeta(\\frac12) \\approx -1.4603545 < 0$である。\`mpmath\`の\`siegelz\`では
  $$
  \\begin{aligned}
  Z(14) &\\approx -0.1056262678, \\\\
  Z(15) &\\approx 0.7199423913
  \\end{aligned}
  $$
  と符号が異なり、$(14, 15)$内に$Z(t) = 0$となる点があることを示唆する。零点表（[\`[LMFDB]\`](../references/bibliography.md#bib-lmfdb-zeta)）は最初の高さ$\\gamma_1 \\approx 14.134725\\dots$を与える。ただし浮動小数点の近似値の符号だけで存在を断定してはならない。<!--ex:zeros#exr-17-4|問題 {n}.4-->[問題 17.4](../exercises/ex17.md#exr-17-4)<!--/ex-->では零点表を使わず、オイラー＝マクローリン和公式と$\\vartheta_{\\mathrm{RS}}(15)$のスターリング剰余評価に明示的な誤差保証を組み合わせて$Z(15) > 0$を示し、$Z(0) < 0$と合わせて$(0, 15)$内に$\\zeta(\\frac12 + it) = 0$となる実数$t$が存在することを無条件に証明する。
- **符号反転の3つの限界**
  第$1$に偶数位零点では符号が変わらない。第$2$に近接した$2$零点は粗い標本間隔で見落とす。第$3$に$Z(t)$は臨界線上しか見ないため、臨界線から外れた零点<!--mn:mn-17-6-->の有無を符号反転だけで判定できない（反例模型は<!--ex:zeros#exr-17-3|問題 {n}.3-->[問題 17.3](../exercises/ex17.md#exr-17-3)<!--/ex-->）。

  ::: margin mn-17-6 | 臨界線外に零点がないことの確認 | 臨界線から外れた零点
  たとえば上端$T$を零点の高さから外し、誤差を厳密に管理した$(0, T)$内の互いに交わらない$k$個の区間で$Z(t)$の符号反転を示したうえで、閉帯全体で$N(T) = k$と独立に示せれば、高さ$T$までに数え落としがないと確定できます。
  :::

<a id="fig-17-03"></a>
::: figure fig-17-03 対話型図解 17.3：ハーディの$Z(t)$関数のグラフと符号反転
1. $0 \\le t \\le 35$のグラフで、$t = 14$付近の負値から$t = 15$付近の正値への最初の符号反転を含め、$t$軸を横切る各点が臨界線上の零点（$\\gamma_1 \\approx 14.135$〜$\\gamma_5 \\approx 32.935$）に対応することを観察しよう。
2. 符号反転だけでは偶数位零点や臨界線外の零点を検出できない理由を、<!--ref:zeros#thm-17-4|定理 {n}.4-->[定理 17.4](#thm-17-4)<!--/ref-->と結びつけて確認しよう。
:::

これで1859年のリーマン原論文（[\`[Rie1859]\`](../references/bibliography.md#bib-rie1859)）の核心命題であるリーマン予想を定式化できる。

<a id="def-17-3"></a>
> **定義 17.3（リーマン予想と実部の上限$\\Theta$）**
> 非自明零点は無限個あり閉帯$0 \\le \\operatorname{Re}(s) \\le 1$に属するため、上限
>
> $$
> \\Theta := \\sup\\bigl\\{\\operatorname{Re}(\\rho) : \\rho \\in Z_\\xi\\bigr\\}
> $$
>
> は有限に定まり、対称性$\\rho \\leftrightarrow 1 - \\rho$より常に$\\frac12 \\le \\Theta \\le 1$。
>
> リーマン予想（RH）とは、すべての非自明零点$\\rho$が臨界線$\\operatorname{Re}(s) = \\frac12$上にあるという命題である。対称性より次の$3$命題は同値である：
>
> 1. すべての$\\rho \\in Z_\\xi$に対し$\\operatorname{Re}(\\rho) = \\frac12$。
> 2. $\\Theta = \\frac12$（すなわち$\\operatorname{Re}(s) > \\frac12$に$\\zeta(s)$の零点がない）。
> 3. 実数$t$に定義した$\\Xi$を同じ式$\\Xi(t) := \\xi(\\frac12 + it)$によって複素変数$t \\in \\mathbb{C}$の整関数へ延長するとき、そのすべての複素零点$t \\in \\mathbb{C}$が実数である。

(1)$\\implies$(2)は自明。(2)のもとでは任意の$\\rho \\in Z_\\xi$で$\\operatorname{Re}(\\rho) \\le \\frac12$かつ$1 - \\rho \\in Z_\\xi$より$1 - \\operatorname{Re}(\\rho) \\le \\frac12$ゆえ(1)が従う。また$s = \\frac12 + it$で$\\operatorname{Re}(s) = \\frac12 - \\operatorname{Im}(t)$ゆえ$\\operatorname{Re}(s) = \\frac12 \\iff t \\in \\mathbb{R}$となり(1)$\\iff$(3)も成り立つ。

最後に、有限の数値検証と一般の証明の違いを確認しておく。どれほど高い$T$まで零点が臨界線上にあると検証しても、零点は無限個続くため有限範囲の検算はRHの証明にならない（証明の検証状況の整理は<!--ch:preface-->[第1章](./ch01-preface.md)<!--/ch-->に譲る）。さらに言えば、本章で得られた零点の無限積・$-\\zeta'/\\zeta$・個数公式$N(T)$を、素数の階段関数$\\psi(x)$の誤差評価へ実際に結びつけるには、<!--ch:zeta-wall-->[第5章](./ch05-log-derivative-and-real-wall.md)<!--/ch-->のディリクレ級数を積分変換で裏返して無限和や広義積分の極限順序を安全に交換できなければならない。そこで次部からその解析基盤を築く。

::: tip ここを覚えておこう（後の章への伏線）：第III部の完結から第IV部・第V部へ
本章で第III部「ゼータの対称性と零点」が完結しました。ここで<!--ch:prime-map-->[第3章](./ch03-chebyshev-and-prime-error.md)<!--/ch-->で確かめた$x = 8 = 2^3$を思い返してみましょう。$8$のすぐ左と右で$\\psi(x)$は$\\log 2$だけ違いますが、$x > 1$で連続な波$-x^\\rho/\\rho$を有限個足したものは連続なままです。連続な波を足し合わせたものが、どんな極限でこの段差を返すのでしょうか。有界閉区間上で一様収束する連続関数列の極限はやはり連続ですから、跳びを含む区間では一様収束にならず、無限区間上の積分でも一様収束だけでは面積が遠方へ逃げて値がずれてしまいます。そこで次章（<!--ch:improper-integrals-fubini-->[第18章](./ch18-improper-integrals-and-fubini.md)<!--/ch-->）から始まる**第IV部「滑らかな窓で階段を戻す」**では、まず無限区間上で極限や反復積分の順序を交換できる条件を確かめ、滑らかな窓を掛けて跳びを測ることで絶対収束のまま零点の和と結ぶ等式（<!--ch:weil-explicit-formula-->[第25章](./ch25-weil-smoothed-explicit-formula.md)<!--/ch-->）を導きます。続く**第V部「鋭い階段と古典論の到達点」**では、滑らかな窓から直に極限をとるのではなく、生の階段を切り出す複素積分を有限の高さ$T$で対称に打ち切って誤差を評価し、$T \\to \\infty$でその誤差が消えて初めて$8$のような鋭い境目でも左右の値の平均である中点値が回復される仕組みを<!--ch:perron-distributions..explicit-formula-->[第26章](./ch26-perron-formula-and-horizontal-contours.md)〜[第27章](./ch27-explicit-formula-and-spectrum.md)<!--/ch-->で導きます（定数項や自明な零点の寄与まで揃えた本来の数式は<!--ch:explicit-formula-->[第27章](./ch27-explicit-formula-and-spectrum.md)<!--/ch-->で確認できます）。その打ち切り評価を使って、境界$\\operatorname{Re}(s) = 1$付近に零点がないことから素数定理$\\psi(x) \\sim x$を導き、零点の実部の上限$\\Theta$と誤差$\\psi(x) - x$の大きさの同値性へと進みます（<!--ch:pnt..zero-free-classical-wall-->[第30章](./ch30-pnt-and-classical-wall.md)〜[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->）。
:::

---

<a id="sec-17-6"></a>
## §17.6 演習問題

---

<a id="col-17-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――ジーゲルが発掘したリーマンの手計算遺稿（1932年）とフォン・マンゴルト（1905年）の$N(T)$証明
#### 1. 1859年論文の3つの見通しとフォン・マンゴルトの1905年証明

1859年の原論文（[\`[Rie1859]\`](../references/bibliography.md#bib-rie1859)）で、リーマンは$\\xi$の零点について、高さ$T$までの個数がおよそ$\\frac{T}{2\\pi}\\log\\frac{T}{2\\pi} - \\frac{T}{2\\pi}$であること、零点全体から$\\xi$が積に分解できること、そしてすべての零点が臨界線上にあるだろうという三つの見通しを述べた。本章は最初の二つを現代の言葉で証明し、三つ目を定式化した。

$\\xi$の積分解が1893年にアダマールによって確立された（[\`[Had1893]\`](../references/bibliography.md#bib-had1893)）のに続き、フォン・マンゴルトは1905年論文（[\`[Man1905]\`](../references/bibliography.md#bib-man1905)）で誤差評価$O(\\log T)$を伴う零点個数公式に厳密な証明を与えた。もっとも<!--ref:zeros#sec-17-3|§{n}.3-->[§17.3](#sec-17-3)<!--/ref-->〜<!--ref:zeros#sec-17-4|§{n}.4-->[§17.4](#sec-17-4)<!--/ref-->で採用した、正則な対数枝$\\operatorname{Log}\\Gamma$・偏角変動項$S(T)$・補助関数$g_T(z)$とイェンセンの公式による証明は現代的な標準再構成であり、1859年や1905年の原文の立て方とは区別して読む必要がある。

#### 2. ジーゲルが発掘したリーマンの手計算遺稿（1932年）

ゲッティンゲン大学図書館所蔵のリーマンの遺稿（*Nachlaß*）を精査した**カール・ルートヴィヒ・ジーゲル**（Carl Ludwig Siegel）の1932年独語論文（[\`[Sie1932]\`](../references/bibliography.md#bib-sie1932)、2018年英訳草稿PDFの24枚目参照）は、リーマンが複素積分の鞍点法に通じる漸近展開（のちにリーマン・ジーゲル公式と呼ばれる手法）を導き、初期零点の高さを数値的に手計算していたことを報告している。ジーゲルが報告するリーマンの計算値は$14.1386$である。<!--ref:zeros#fig-17-02|図 {n}.2-->[図 17.2](#fig-17-02)<!--/ref-->の第$1$零点ボタンで読み取れる値$14.134725\\ldots$とは約$0.0039$の差がある。近い値を求めることと、零点を一つも数え落としていないことの証明とは別の仕事である。

なお<!--ref:zeros#sec-17-5|§{n}.5-->[§17.5](#sec-17-5)<!--/ref-->のハーディの$Z$関数による整理や<!--ex:zeros#exr-17-4|問題 {n}.4-->[問題 17.4](../exercises/ex17.md#exr-17-4)<!--/ex-->のオイラー＝マクローリン和公式による誤差保証付き計算は、当時の実際の手計算手順そのものではなく、現代の読者が少ない道具で再現できるよう組み立てた道筋である。
:::
`,da=`# 第<!--chnum:zeros-->17<!--/chnum-->章 演習問題

以下の各問題は、<!--ref:preface#sec-1-1|{label}-->[第1章](../chapters/ch01-preface.md#sec-1-1)<!--/ref-->〜<!--ref:zeros#sec-17-1|{label}（§{n}.1〜§{n}.5）-->[第17章（§17.1〜§17.5）](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#sec-17-1)<!--/ref-->の定義・補題・命題・定理および大学初年次の微分積分学・線形代数・集合と位相のみで解くことができる。

---

<a id="exr-17-1"></a>
### 問題 17.1（計算・証明｜★★☆）
<!--ref:zeros#thm-17-1|定理 {n}.1-->[定理 17.1](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref-->の対称性と<!--ref:zeros#thm-17-2|定理 {n}.2-->[定理 17.2](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref-->のアダマール積から、定数$B$の零点和表示と対称な零点対による$\\xi(s)$の積表示を導け。

1. $\\sum_\\rho(\\frac1\\rho + \\frac1{1-\\rho})$と$\\sum_\\rho\\operatorname{Re}(1/\\rho)$の絶対収束を示し、$B = -\\frac{\\gamma_{\\mathrm{E}}}{2} - 1 + \\frac12\\log(4\\pi)$について
   $$
   \\begin{aligned}
   B
   &= -\\frac12\\sum_\\rho\\left(\\frac1\\rho + \\frac1{1-\\rho}\\right) \\\\
   &= -\\sum_\\rho\\operatorname{Re}\\left(\\frac1\\rho\\right)
   \\end{aligned}
   $$
   を証明せよ。
2. 上半平面の非自明零点（$\\gamma > 0$、重複度込み）にわたる無限積
   $$
   \\begin{aligned}
   \\xi(s)
   &= \\frac12\\prod_{\\gamma > 0}\\left(1 - \\frac s\\rho\\right)\\left(1 - \\frac s{1-\\rho}\\right) \\\\
   &= \\frac12\\prod_{\\gamma > 0}\\left(1 - \\frac{s(1-s)}{\\rho(1-\\rho)}\\right)
   \\end{aligned}
   $$
   が$\\mathbb{C}$上で広義一様収束して成立することを証明せよ。

::: details ヒント
1. $\\xi(1-s) = \\xi(s)$の対数微分で$s = 0, 1$を足し、$\\sum_\\rho|\\rho|^{-2} < \\infty$から両級数の絶対収束を押さえる。
2. 零点対の積をまとめ、$|\\gamma| \\le R$の有限積を標準積の部分積と比較して$R \\to \\infty$をとる。
:::

::: details 解答
以下、非自明零点は重複度の分だけ並べた列$(\\rho_k)_{k=1}^\\infty$（$|\\rho_1| \\le |\\rho_2| \\le \\cdots$、$\\rho_k = \\beta_k + i\\gamma_k$）で表し、和・積・集合差はすべて添字$k$についてとる（簡潔のため全体和では$\\rho_k$を$\\rho$とも記す）。

1. 各$\\rho$は$0 \\le \\beta \\le 1,\\ \\gamma \\ne 0$を満たし、アダマール積の定理より$\\sum_\\rho|\\rho|^{-2} < \\infty$である。$|\\rho| \\ge 2$で$|1-\\rho| \\ge |\\rho| - 1 \\ge \\frac12|\\rho|$ゆえ
   $$
   \\left|\\frac1\\rho + \\frac1{1-\\rho}\\right|
   = \\frac1{|\\rho|\\,|1-\\rho|} \\le \\frac2{|\\rho|^2}.
   $$
   $|\\rho| < 2$の添字は有限個ゆえ$\\sum_\\rho(\\frac1\\rho + \\frac1{1-\\rho})$は絶対収束する。また$0 \\le \\operatorname{Re}(1/\\rho) = \\frac\\beta{|\\rho|^2} \\le |\\rho|^{-2}$より$\\sum_\\rho\\operatorname{Re}(1/\\rho)$も絶対収束する。同様に$\\sum_\\rho\\operatorname{Re}(1/(1-\\rho))$も絶対収束し、対称性の定理より$\\rho \\mapsto 1-\\rho$は重複度を保つため添字上の全単射を誘導し、両和は等しい。

   次に$\\xi(1-s) = \\xi(s)$を微分して$\\xi'(0) = -\\xi'(1)$、かつ$\\xi(0) = \\xi(1) = \\frac12$より$\\frac{\\xi'(0)}{\\xi(0)} + \\frac{\\xi'(1)}{\\xi(1)} = 0$。$0, 1 \\notin Z_\\xi$ゆえ対数微分展開へ$s = 0, 1$を代入して足すと（$s = 0$の和は消える）、
   $$
   2B + \\sum_\\rho\\left(\\frac1\\rho + \\frac1{1-\\rho}\\right) = 0,
   $$
   すなわち$B = -\\frac12\\sum_\\rho(\\frac1\\rho + \\frac1{1-\\rho})$を得る。$B \\in \\mathbb{R}$ゆえ実部をとり$\\sum_\\rho\\operatorname{Re}(1/(1-\\rho)) = \\sum_\\rho\\operatorname{Re}(1/\\rho)$を用いれば、$B = -\\sum_\\rho\\operatorname{Re}(1/\\rho)$となる。

2. 任意の$s \\in \\mathbb{C}$と添字$k$に対し
   $$
   \\begin{aligned}
   \\left(1 - \\frac s{\\rho_k}\\right)\\left(1 - \\frac s{1-\\rho_k}\\right)
   &= 1 - s\\left(\\frac1{\\rho_k} + \\frac1{1-\\rho_k}\\right) \\\\
   &\\quad + \\frac{s^2}{\\rho_k(1-\\rho_k)} \\\\
   &= 1 - \\frac{s(1-s)}{\\rho_k(1-\\rho_k)}.
   \\end{aligned}
   $$
   $I^+ := \\{k \\in \\mathbb{N} : \\gamma_k > 0\\}$とおく。任意の非空コンパクト集合$K \\subset \\mathbb{C}$で$M := \\max_K|s(1-s)|$とすれば、(1)の評価より$\\sum_{k \\in I^+}\\frac M{|\\rho_k(1-\\rho_k)|} < \\infty$ゆえ、正則関数の無限積の定理（<!--ref:infinite-products#thm-11-1|第{n}章 定理 {n}.1-->[第11章 定理 11.1](../chapters/ch11-infinite-products-and-sine.md#thm-11-1)<!--/ref--> (1)）から
   $$
   G(s) := \\frac12\\prod_{k \\in I^+}\\left(1 - \\frac{s(1-s)}{\\rho_k(1-\\rho_k)}\\right)
   $$
   は$\\mathbb{C}$上で広義一様収束する整関数である。

   $s \\in \\mathbb{C} \\setminus Z_\\xi$を固定し、各$R > 0$に対し有限添字集合$D_R := \\{k : |\\gamma_k| \\le R\\}$、$D_R^+ := \\{k \\in D_R : \\gamma_k > 0\\}$をおく。$\\rho \\mapsto 1-\\rho$は重複度と$|\\gamma|$を保ち$D_R^+$と$D_R \\setminus D_R^+$を$1$対$1$に対応させるため、
   $$
   \\begin{aligned}
   B_R &:= B + \\sum_{k \\in D_R^+}\\left(\\frac1{\\rho_k} + \\frac1{1-\\rho_k}\\right), \\\\
   Q_R(s) &:= \\prod_{k \\in D_R} E_1\\left(\\frac s{\\rho_k}\\right)
   \\end{aligned}
   $$
   とおけば、
   $$
   e^{Bs}Q_R(s)
   = e^{B_R s}\\prod_{k \\in D_R^+}\\left(1 - \\frac{s(1-s)}{\\rho_k(1-\\rho_k)}\\right).
   $$
   (1)の絶対収束和では$\\rho$と$1-\\rho$の組の両方が全体和に含まれ、$I^+$と$\\mathbb{N} \\setminus I^+$が同値な項で対応するため、
   $$
   \\begin{aligned}
   \\sum_{k \\in I^+}\\left(\\frac1{\\rho_k} + \\frac1{1-\\rho_k}\\right)
   &= \\frac12\\sum_{k=1}^\\infty\\left(\\frac1{\\rho_k} + \\frac1{1-\\rho_k}\\right) \\\\
   &= -B.
   \\end{aligned}
   $$
   よって$R \\to \\infty$で$B_R \\to 0$となり$\\frac12 e^{Bs}Q_R(s) \\to G(s)$である。

   一方、$P_N(s) := \\prod_{k=1}^N E_1(s/\\rho_k)$と比べる。$R > 2|s| + 2$に対し$N_R := \\#\\{k : |\\rho_k| \\le R\\}$とおくと、$|\\rho_k|$の非減少性と$|\\gamma_k| \\le |\\rho_k|$から$\\{1, \\dots, N_R\\} \\subset D_R$である。添字の差集合$A_R := D_R \\setminus \\{1, \\dots, N_R\\}$の各元$k$は$|\\rho_k| > R > 2|s|$を満たすため、主値対数の線形近似評価（<!--ref:infinite-products#lem-11-1|第{n}章 補題 {n}.1-->[第11章 補題 11.1](../chapters/ch11-infinite-products-and-sine.md#lem-11-1)<!--/ref-->）より$|\\operatorname{Log}(1 - s/\\rho_k) + s/\\rho_k| \\le |s|^2/|\\rho_k|^2$。$N_R \\to \\infty$（$R \\to \\infty$）ゆえ
   $$
   \\begin{aligned}
   &\\left|\\sum_{k \\in A_R}\\left(\\operatorname{Log}\\left(1 - \\frac s{\\rho_k}\\right) + \\frac s{\\rho_k}\\right)\\right| \\\\
   &\\quad \\le |s|^2\\sum_{k > N_R}\\frac1{|\\rho_k|^2} \\xrightarrow{R \\to \\infty} 0.
   \\end{aligned}
   $$
   $s \\notin Z_\\xi$より$P_{N_R}(s) \\ne 0$であり、指数をとれば$Q_R(s)/P_{N_R}(s) \\to 1$。アダマール積表示から$\\frac12 e^{Bs}P_{N_R}(s) \\to \\xi(s)$ゆえ$\\frac12 e^{Bs}Q_R(s) \\to \\xi(s)$。したがって$\\mathbb{C} \\setminus Z_\\xi$で$\\xi(s) = G(s)$であり、連続性と$Z_\\xi$の孤立性から$\\mathbb{C}$全域で一致する。$\\blacksquare$
:::

---

<a id="exr-17-2"></a>
### 問題 17.2（証明・計算｜★★☆）
リーマン＝フォン・マンゴルトの零点個数公式（<!--ref:zeros#thm-17-3|定理 {n}.3-->[定理 17.3](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref-->）から、非自明零点の逆数和の発散と第$n$の零点の高さ$\\gamma_n$の漸近挙動を導け。

1. 非自明零点全体（重複度込み）にわたる逆数和$\\sum_\\rho|\\rho|^{-1}$は$+\\infty$へ発散することを証明せよ（したがって、各零点をばらばらに扱う限り$s \\ne 0$で$\\sum_\\rho|s/\\rho|$が発散し、因子$1 - s/\\rho$のみで絶対収束は得られない）。
2. 上半平面の非自明零点の虚部を重複度込みで非減少順に$0 < \\gamma_1 \\le \\gamma_2 \\le \\cdots$と並べるとき、
   $$
   \\gamma_n \\sim \\frac{2\\pi n}{\\log n} \\qquad (n \\to \\infty)
   $$
   を証明せよ。

::: details ヒント
1. $N(2X) - N(X) = \\frac{X\\log X}{2\\pi} + O(X)$と両端の局所密度評価から開区間$(2^k, 2^{k+1})$の零点個数を下から抑える。
2. $T := \\gamma_n$に対し$N(T-) < n \\le N(T+)$と中点規約から$n \\sim \\frac T{2\\pi}\\log T$を得て両辺の対数をとる。
:::

::: details 解答
以下、漸近記号の暗黙定数はすべて絶対定数である。上半平面の非自明零点を重複度込みで$\\rho_j = \\beta_j + i\\gamma_j$（$0 < \\gamma_1 \\le \\gamma_2 \\le \\cdots$）と並べる。

1. 零点個数公式より$T \\ge 2$で$N(T) = \\frac T{2\\pi}\\log\\frac T{2\\pi e} + O(\\log T)$である。任意の$X \\ge 2$で主部の差を計算し、誤差$O(\\log(2X)) + O(\\log X) = O(\\log X)$を$O(X)$に吸収すると、
   $$
   \\begin{aligned}
   N(2X) - N(X)
   &= \\frac{X\\log X}{2\\pi} + \\frac{2\\log 2 - \\log(2\\pi e)}{2\\pi}X \\\\
   &\\quad + O(\\log X) \\\\
   &= \\frac{X\\log X}{2\\pi} + O(X).
   \\end{aligned}
   $$

   高さ$T$上の重複度和を$m(T) := N(T+) - N(T-) = \\sum_{\\gamma_j = T} 1$とおくと、中点規約より$N(2X) = N(2X-) + \\frac12 m(2X)$、$N(X) = N(X+) - \\frac12 m(X)$ゆえ、開区間$(X, 2X)$内の零点個数は
   $$
   \\begin{aligned}
   \\sum_{X < \\gamma_j < 2X} 1
   &= N(2X-) - N(X+) \\\\
   &= N(2X) - N(X) - \\frac{m(X) + m(2X)}{2}.
   \\end{aligned}
   $$
   局所零点密度より$m(X) \\le \\sum_{X \\le \\gamma_j \\le X+1} 1 = O(\\log X)$および$m(2X) = O(\\log X)$ゆえ、両端の寄与は高々$O(\\log X) = O(X)$である。よってある絶対定数$C > 0$が存在して、すべての$X \\ge 2$で
   $$
   \\sum_{X < \\gamma_j < 2X} 1 \\ge \\frac{X\\log X}{2\\pi} - CX.
   $$
   $X_0 := \\max(2, e^{4\\pi C})$とおけば、$X \\ge X_0$で$\\sum_{X < \\gamma_j < 2X} 1 \\ge \\frac{X\\log X}{4\\pi}$である。

   また$X < \\gamma_j < 2X$（$X \\ge 2$）では$0 \\le \\beta_j \\le 1$より$|\\rho_j| \\le \\gamma_j + 1 < 2X + 1 < 3X$、すなわち$|\\rho_j|^{-1} > \\frac1{3X}$。$2^{k_0} \\ge X_0$なる整数$k_0 \\ge 1$をとれば、各$k \\ge k_0$で$X = 2^k$として
   $$
   \\begin{aligned}
   \\sum_{2^k < \\gamma_j < 2^{k+1}} \\frac1{|\\rho_j|}
   &\\ge \\frac1{3\\cdot 2^k}\\cdot\\frac{2^k\\log(2^k)}{4\\pi} \\\\
   &= \\frac{\\log 2}{12\\pi}k.
   \\end{aligned}
   $$
   開区間$(2^k, 2^{k+1})$は互いに素であり$\\sum_\\rho|\\rho|^{-1}$は非負項級数ゆえ、任意の$K \\ge k_0$に対し
   $$
   \\sum_\\rho\\frac1{|\\rho|}
   \\ge \\sum_{k=k_0}^K \\frac{\\log 2}{12\\pi}k
   \\xrightarrow{K \\to \\infty} +\\infty
   $$
   となる。

2. 非自明零点の無限性とコンパクト集合内の有限性から$\\gamma_n \\to +\\infty$。十分大きい$n$で$T := \\gamma_n \\ge 2\\pi e$とおく。重複度込みの列$(\\gamma_j)$の定義より$N(T-) < n \\le N(T+)$であり、中点規約と局所零点密度（重複度込みの列では$\\sum_{T \\le \\gamma_j \\le T+1} 1$）から
   $$
   \\begin{aligned}
   |n - N(T)|
   &\\le \\frac12\\bigl(N(T+) - N(T-)\\bigr) \\\\
   &\\le \\sum_{T \\le \\gamma_j \\le T+1} 1 = O(\\log T).
   \\end{aligned}
   $$
   零点個数公式と合わせると
   $$
   \\begin{aligned}
   n
   &= \\frac T{2\\pi}\\log T - \\frac{\\log(2\\pi e)}{2\\pi}T + O(\\log T) \\\\
   &= \\frac T{2\\pi}\\log T\\left(1 + O\\left(\\frac1{\\log T}\\right)\\right).
   \\end{aligned}
   $$
   ゆえに$n \\sim \\frac T{2\\pi}\\log T$であり、対数をとれば$\\log n = \\log T + \\log\\log T - \\log(2\\pi) + o(1)$。$\\log T$で割って$\\frac{\\log n}{\\log T} \\to 1$を得るから、
   $$
   \\frac{\\gamma_n}{2\\pi n/\\log n}
   = \\frac{T\\log T}{2\\pi n}\\cdot\\frac{\\log n}{\\log T}
   \\xrightarrow{n \\to \\infty} 1
   $$
   となり$\\gamma_n \\sim \\frac{2\\pi n}{\\log n}$を得る。$\\blacksquare$
:::

---

<a id="exr-17-3"></a>
### 問題 17.3（計算・証明｜★★☆）
ハーディの$Z$関数（<!--ref:zeros#def-17-2|定義 {n}.2-->[定義 17.2](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-2)<!--/ref-->、<!--ref:zeros#thm-17-4|定理 {n}.4-->[定理 17.4](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-4)<!--/ref-->）の微分と単純零点判定、および符号反転による検出の限界を具体模型で検証せよ。

1. $t_0 \\in \\mathbb{R}$が$Z(t_0) = 0$を満たすとき、
   $$
   Z'(t_0) = i e^{i\\vartheta_{\\mathrm{RS}}(t_0)}\\zeta'\\left(\\frac12 + it_0\\right)
   $$
   が成り立ち、$\\frac12 + it_0$が$\\zeta(s)$の単純零点であることと$Z'(t_0) \\ne 0$が同値であることを証明せよ。
2. 実パラメータ$c > -1$を持つ整関数
   $$
   G_c(s) := \\left(\\left(s - \\frac12\\right)^2 + 1\\right)^2 + c
   $$
   について、すべての$s \\in \\mathbb{C}$で$G_c(1-s) = G_c(s)$かつ$G_c(\\overline{s}) = \\overline{G_c(s)}$を確かめ、実数$t$に対する$g_c(t) := G_c(\\frac12 + it)$の実零点と、$G_c(s)$の全複素零点を、それぞれ重複度も含めて$-1 < c < 0$、$c = 0$、$c > 0$の$3$通りで求めよ。さらに、この例から臨界線上の符号反転だけでは偶数位零点や臨界線外の$4$つ組零点を検出できないことを説明せよ。

::: details ヒント
1. $Z(t)$の定義式を積の微分法則と連鎖律で微分し、$\\zeta(\\frac12 + it_0) = 0$を代入する。
2. $g_c(t) = (1 - t^2)^2 + c$を$c$の符号で分類し、$c > 0$では$(s - \\frac12)^2 = -1 \\pm i\\sqrt{c}$の平方根を解く。
:::

::: details 解答
1. $\\vartheta_{\\mathrm{RS}}$は$\\mathbb{R}$上$C^\\infty$級、$\\zeta$は臨界線の近傍で正則ゆえ、積の微分法則と連鎖律から
   $$
   \\begin{aligned}
   Z'(t)
   &= i e^{i\\vartheta_{\\mathrm{RS}}(t)}\\biggl(\\vartheta_{\\mathrm{RS}}'(t)\\zeta\\left(\\frac12 + it\\right) \\\\
   &\\quad + \\zeta'\\left(\\frac12 + it\\right)\\biggr).
   \\end{aligned}
   $$
   $t = t_0$では$\\zeta(\\frac12 + it_0) = 0$ゆえ第$1$項が消えて主張の式を得る。$|i e^{i\\vartheta_{\\mathrm{RS}}(t_0)}| = 1 \\ne 0$だから$Z'(t_0) \\ne 0 \\iff \\zeta'(\\frac12 + it_0) \\ne 0$、すなわち$\\frac12 + it_0$が重複度$1$の単純零点であることと同値である。

2. $(1 - s) - \\frac12 = -(s - \\frac12)$より$G_c(1-s) = G_c(s)$、実係数多項式ゆえ$G_c(\\overline{s}) = \\overline{G_c(s)}$である。$s = \\frac12 + it$（$t \\in \\mathbb{R}$）では$(s - \\frac12)^2 = -t^2$ゆえ$g_c(t) = (1 - t^2)^2 + c$。$4$次多項式$G_c(s) = 0$の全複素零点（重複度込みで常に$4$個）は$c > -1$の$3$通りで尽くされる：
   - **$-1 < c < 0$のとき**
     $a := \\sqrt{-c} \\in (0, 1)$とおくと$g_c(t) = (1 - t^2 - a)(1 - t^2 + a)$は$4$個の相異なる実零点$t = \\pm\\sqrt{1 - a},\\ \\pm\\sqrt{1 + a}$を持つ。これらは臨界線上の$4$点$s = \\frac12 \\pm i\\sqrt{1 - a},\\ \\frac12 \\pm i\\sqrt{1 + a}$に対応し、各点で$g_c'(t) = -4t(1 - t^2) \\ne 0$ゆえすべて単純零点で符号を反転する。次数$4$より臨界線外に零点はない。
   - **$c = 0$のとき**
     $g_0(t) = (1 - t^2)^2 \\ge 0$ゆえ$t = \\pm 1$（$s = \\frac12 \\pm i$）がそれぞれ重複度$2$の全零点となる。しかし$g_0(t) \\ge 0$は$t$軸に接して跳ね返り一度も符号反転しない。
   - **$c > 0$のとき**
     全実数$t$で$g_c(t) \\ge c > 0$ゆえ臨界線上に零点も符号反転もない。$\\mathbb{C}$上では$(s - \\frac12)^2 = -1 \\pm i\\sqrt{c}$を解き、正の実数
     $$
     \\begin{aligned}
     u &:= \\sqrt{\\frac{\\sqrt{1 + c} - 1}{2}} > 0, \\\\
     v &:= \\sqrt{\\frac{\\sqrt{1 + c} + 1}{2}} > 0
     \\end{aligned}
     $$
     （$u^2 - v^2 = -1,\\ 2uv = \\sqrt{c}$）により臨界線外の$4$つ組単純零点
     $$
     s = \\frac12 \\pm u \\pm iv \\qquad \\text{（複号任意）}
     $$
     を得る。

   以上より、$c = 0$でも$c > 0$でも$g_c(t)$は一度も符号反転しないが、前者には臨界線上の重複度$2$の零点、後者には臨界線外の$4$つ組零点がある。ゆえに符号反転だけでは偶数位零点や臨界線外零点を検出・区別できない。$\\blacksquare$
:::

---

<a id="exr-17-4"></a>
### 問題 17.4（計算・証明｜★★★）
既知の零点表を用いず、<!--ch:stirling-jensen-->[第15章](../chapters/ch15-stirling-formula-and-jensen.md)<!--/ch-->のオイラー＝マクローリン和公式・スターリング公式と手計算で再現可能な誤差保証のみで、開区間$(0, 15)$内に$\\zeta(\\frac12 + it) = 0$となる実数$t$が少なくとも$1$個存在することを無条件に証明せよ。

1. <!--ref:stirling-jensen#lem-15-1|第{n}章 補題 {n}.1-->[第15章 補題 15.1](../chapters/ch15-stirling-formula-and-jensen.md#lem-15-1)<!--/ref--> (1)と周期$1$関数$P(t) := \\widetilde{B}_2(t) = \\frac12\\{t\\}(\\{t\\} - 1)$を用い、任意の$N \\in \\mathbb{N}$と$\\operatorname{Re}(s) > -1\\ (s \\ne 1)$に対して
   $$
   \\begin{aligned}
   \\zeta(s)
   &= \\sum_{k=1}^{N-1} k^{-s} + \\frac{N^{1-s}}{s - 1} + \\frac12 N^{-s} \\\\
   &\\quad + \\frac s{12}N^{-s-1} + R_N(s)
   \\end{aligned}
   $$
   （$R_N(s) := -s(s+1)\\int_N^\\infty (P(t) + \\frac1{12})t^{-s-2}\\,dt$）を解析接続を含めて証明せよ。さらに$N = 8,\\ s = \\frac12 + 15i$で
   $$
   |R_8(s)| \\le \\frac{|s(s+1)|}{18\\cdot 8^{3/2}} < 0.56
   $$
   を示せ。
2. $N = 8,\\ s = \\frac12 + 15i$について、$\\log n$（$n = 2, \\dots, 8$）の級数展開、角の縮小と反復平方による$\\cos(15\\log n),\\ \\sin(15\\log n)$の誤差保証評価、および$\\sqrt{n}$の平方比較から$\\operatorname{Im}(\\zeta(s) - R_8(s)) > 0.700$を示し、(1)と合わせて$\\operatorname{Im}\\zeta(\\frac12 + 15i) > 0.14 > 0$を証明せよ。
3. $w := \\frac14 + \\frac{15}{2}i$に対し、複素スターリング公式（<!--ref:stirling-jensen#thm-15-1|第{n}章 定理 {n}.1-->[第15章 定理 15.1](../chapters/ch15-stirling-formula-and-jensen.md#thm-15-1)<!--/ref--> (1)）および剰余積分の表示$R(w) = -\\int_0^\\infty \\frac{P(t)}{(w+t)^2}\\,dt$（<!--ref:stirling-jensen#lem-15-1|第{n}章 補題 {n}.1-->[第15章 補題 15.1](../chapters/ch15-stirling-formula-and-jensen.md#lem-15-1)<!--/ref--> (2)）から$|R(w)| \\le \\frac\\pi{120} < 0.03$を示し、初等不等式（$3 < \\pi < 2\\sqrt{3} < \\frac72,\\ \\log 2 > \\frac23,\\ e^{0.95} > 2.51$）のみで$-\\pi < \\vartheta_{\\mathrm{RS}}(15) < 0$を証明せよ。最後に$\\operatorname{Im}\\zeta(\\frac12 + it) = -Z(t)\\sin\\vartheta_{\\mathrm{RS}}(t)$と$Z(0) < 0$から$Z(15) > 0$および$(0, 15)$内の零点の存在を結論せよ。

::: details ヒント
1. $\\operatorname{Re}(s) > 1$で$[N, M]$にオイラー＝マクローリン和公式を適用し、各開区間$(k, k+1)$での$P' = \\widetilde{B}_1$と$P(k) = 0$で部分積分して$M \\to \\infty$をとる。$P = (P + \\frac1{12}) - \\frac1{12}$で定数項を取り出し、広義積分の正則性と一致の定理で接続する。
2. $u_n := \\frac{n-1}{n+1}$とおき、$\\log n = \\log(1+u_n) - \\log(1-u_n)$を$59$次で打ち切った和を小数点以下$7$桁へ切り捨てたものを$L_n$とする。$x_n := 15L_n/32 < 1$での三角級数と$5$回の反復平方で正弦・余弦の誤差を抑える。$\\sqrt{n}$の平方比較と補正$3$項の偏微分評価で全誤差を合算する。
3. $|w+t|^2 \\ge t^2 + 7.5^2$で$|R(w)|$を評価し、内接・外接正六角形の$3 < \\pi < 2\\sqrt{3} < \\frac72$と$|w|$の平方比較、$e^{0.95}$の$4$次部分和で$\\vartheta_{\\mathrm{RS}}(15)$を挟む。
:::

::: details 解答
1. **和公式の導出と解析接続.**
   $\\operatorname{Re}(s) > 1$を固定し、整数$M > N$に対し$[N, M]$上の$f(t) := t^{-s}$へオイラー＝マクローリン和公式を適用すると、
   $$
   \\begin{aligned}
   \\sum_{k=N}^M k^{-s}
   &= \\frac{N^{1-s} - M^{1-s}}{s - 1} + \\frac{N^{-s} + M^{-s}}{2} \\\\
   &\\quad - s\\int_N^M \\widetilde{B}_1(t)t^{-s-1}\\,dt.
   \\end{aligned}
   $$
   各$[k, k+1]$（$k \\in \\mathbb{Z}$）上で$P(t) = \\frac12(t-k)(t-k-1)$は$C^1$級であり、開区間$(k, k+1)$でのみ$P'(t) = \\widetilde{B}_1(t)$が一致し、整数点で$P(k) = P(k+1) = 0$である。区間ごとに部分積分して足すと端点がすべて消え、
   $$
   \\int_N^M \\widetilde{B}_1(t)t^{-s-1}\\,dt
   = (s+1)\\int_N^M P(t)t^{-s-2}\\,dt.
   $$
   $\\operatorname{Re}(s) > 1$と$|P(t)| \\le \\frac18$から$M \\to \\infty$で$M^{1-s}, M^{-s} \\to 0$かつ積分は絶対収束する。ここで$P(t) = (P(t) + \\frac1{12}) - \\frac1{12}$と分け、$\\operatorname{Re}(s) > -1$で$\\int_N^\\infty t^{-s-2}\\,dt = \\frac{N^{-s-1}}{s+1}$を用いれば、
   $$
   -s(s+1)\\int_N^\\infty\\left(-\\frac1{12}\\right)t^{-s-2}\\,dt
   = +\\frac s{12}N^{-s-1}
   $$
   となり$\\operatorname{Re}(s) > 1$で主張の等式を得る。

   $-\\frac18 \\le P(t) \\le 0$より$-\\frac1{24} \\le P(t) + \\frac1{12} \\le \\frac1{12}$、ゆえに全実数$t$で$|P(t) + \\frac1{12}| \\le \\frac1{12}$。$R_N(s)$で$-s(s+1)$は積分の外の整関数であり、積分部は$\\Omega := \\{\\operatorname{Re}(s) > -1\\}$内の任意の非空コンパクト集合$K$（$\\sigma_0 := \\min_K\\operatorname{Re}(s) > -1$）上で広義可積分な優関数$\\frac1{12}t^{-\\sigma_0 - 2}$に一様支配される。よってパラメータ付き広義積分の正則性（<!--ref:identity-continuation#thm-8-4|第{n}章 定理 {n}.4-->[第8章 定理 8.4](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->）より$R_N(s)$は$\\Omega$上正則である。右辺全体は連結な領域$\\Omega \\setminus \\{1\\}$上正則で$\\operatorname{Re}(s) > 1$において$\\zeta(s)$と一致するため、一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）より$\\Omega \\setminus \\{1\\}$全域で成り立つ。

   **$N = 8,\\ s = \\frac12 + 15i$での剰余評価.**
   $|t^{-s-2}| = t^{-5/2}$より
   $$
   \\begin{aligned}
   |R_8(s)|
   &\\le \\frac{|s(s+1)|}{12}\\int_8^\\infty t^{-5/2}\\,dt \\\\
   &= \\frac{|s(s+1)|}{18\\cdot 8^{3/2}}.
   \\end{aligned}
   $$
   $|s|^2 = \\frac{901}4,\\ |s+1|^2 = \\frac{909}4$と$901\\cdot 909 = 905^2 - 16 < 905^2$より$|s(s+1)| < \\frac{905}4 = 226.25$。また$18\\cdot 8^{3/2} = 288\\sqrt{2}$は$1.414^2 = 1.999396 < 2$から$288\\cdot 1.414 = 407.232$を超え、$0.56\\cdot 407.232 = 228.04992 > 226.25$ゆえ$|R_8(s)| < 0.56$。

2. **丸め規約と対数・三角関数・平方根の誤差保証.**
   実数$x$の小数点以下$r$桁を残し、負数も含め負の無限大方向へ切り捨てた値を$\\operatorname{fl}_r(x) := 10^{-r}\\lfloor 10^r x\\rfloor$とする（常に$0 \\le x - \\operatorname{fl}_r(x) < 10^{-r}$）。

   各$n \\in \\{2, \\dots, 8\\}$で$u_n := \\frac{n-1}{n+1} \\in [\\frac13, \\frac79]$とおくと$n = \\frac{1+u_n}{1-u_n}$なので、$\\log(1+u_n)$と$\\log(1-u_n)$の二つの対数級数の差をとると偶数次は消え、$\\log n = 2\\sum_{m=0}^\\infty \\frac{u_n^{2m+1}}{2m+1}$となる。$2m+1 \\le 59$（$m \\le 29$）の和$S_{59}(u_n)$の尾部は$1 - u_n^2 \\ge \\frac{32}{81}$より
   $$
   \\begin{aligned}
   0 < \\log n - S_{59}(u_n)
   &\\le \\frac{2u_n^{61}}{61(1 - u_n^2)} \\\\
   &\\le \\frac{162}{1952}\\left(\\frac79\\right)^{61} \\\\
   &< 2\\times 10^{-8}
   \\end{aligned}
   $$
   （$(\\frac79)^2 < 0.605$の反復平方で$(\\frac79)^{60} < 2.9\\times 10^{-7}$）。切捨値$L_n := \\operatorname{fl}_7(S_{59}(u_n))$は$0 \\le \\log n - L_n < 10^{-7} + 2\\times 10^{-8} < 2\\times 10^{-7}$を満たし、
   $$
   \\begin{aligned}
   L_2 &= 0.6931471, & L_3 &= 1.0986122, \\\\
   L_4 &= 1.3862943, & L_5 &= 1.6094379, \\\\
   L_6 &= 1.7917594, & L_7 &= 1.9459101, \\\\
   L_8 &= 2.0794415.
   \\end{aligned}
   $$

   次に$x_n := \\frac{15L_n}{32} \\in (0, 1)$に対し、$\\cos x_n$の$12$次和と$\\sin x_n$の$13$次和にそれぞれ$\\operatorname{fl}_9$を施した複素数$w_0$をとる。交代級数の剰余と両成分の丸め誤差$\\sqrt{2}\\cdot 10^{-9} < 2\\times 10^{-9}$から
   $$
   \\begin{aligned}
   |w_0 - e^{ix_n}|
   &\\le \\frac1{14!} + \\frac1{15!} + \\sqrt{2}\\cdot 10^{-9} \\\\
   &< 2.4\\times 10^{-9} =: \\delta_0.
   \\end{aligned}
   $$
   $j = 0, \\dots, 4$で$w_{j+1}$を$w_j^2$の両成分に$\\operatorname{fl}_9$を施して定める。$|w_j - e^{i2^j x_n}| \\le \\delta_j < 1$のとき
   $$
   \\begin{aligned}
   |w_j^2 - e^{i2^{j+1}x_n}|
   &= |w_j - e^{i2^j x_n}|\\,|w_j + e^{i2^j x_n}| \\\\
   &\\le \\delta_j(2 + \\delta_j) < 3\\delta_j
   \\end{aligned}
   $$
   ゆえ、丸め誤差を加えて$\\delta_{j+1} := 3\\delta_j + 2\\times 10^{-9}$とおく。$10^9\\delta_j$は順に$2.4$、$9.2$、$29.6$、$90.8$、$274.4$、$825.2$であり、すべての段で$\\delta_j < 1$を満たす。したがって帰納的に$|w_j - e^{i2^j x_n}| \\le \\delta_j$が$j = 5$まで成り立ち、$\\delta_5 = 8.252\\times 10^{-7} < 10^{-6}$を得る。実数$a, b$に対し$|e^{ia} - e^{ib}| = 2|\\sin((a-b)/2)| \\le |a-b|$より、角度誤差は$|e^{i\\cdot 15\\log n} - e^{i\\cdot 15L_n}| \\le 15|\\log n - L_n| < 3\\times 10^{-6}$となる。これを加えて
   $$
   |w_5 - e^{i\\cdot 15\\log n}| < 4\\times 10^{-6}.
   $$
   また$q_n := \\operatorname{fl}_7(\\sqrt{n})$は各$n = 2, \\dots, 8$で$q_n^2 \\le n < (q_n + 10^{-7})^2$を確認でき$0 \\le \\sqrt{n} - q_n < 10^{-7}$が保証される。$d_n := \\operatorname{Im} w_5$と$q_n$（および$n = 8$の$c_8 := \\operatorname{Re} w_5 = 0.974949130$）は次の通り：
   $$
   \\begin{aligned}
   d_2 &= -0.826256091, & q_2 &= 1.4142135, \\\\
   d_3 &= -0.697010363, & q_3 &= 1.7320508, \\\\
   d_4 &= 0.930850636, & q_4 &= 2, \\\\
   d_5 &= -0.836668830, & q_5 &= 2.2360679, \\\\
   d_6 &= 0.985097965, & q_6 &= 2.4494897, \\\\
   d_7 &= -0.792146293, & q_7 &= 2.6457513, \\\\
   d_8 &= -0.222427893, & q_8 &= 2.8284271.
   \\end{aligned}
   $$

   **有限和と補正$3$項の虚部の集計と誤差評価.**
   $k = 1$の虚部は$0$、$k = 2, \\dots, 7$の虚部は$-\\frac{\\sin(15\\log k)}{\\sqrt{k}}$である。有理数の近似値$-d_k/q_k$の小数点以下$5$桁の表示値は順に
   $$
   \\begin{aligned}
   k = 2 &: 0.58425, & k = 3 &: 0.40242, \\\\
   k = 4 &: -0.46543, & k = 5 &: 0.37417, \\\\
   k = 6 &: -0.40216, & k = 7 &: 0.29940
   \\end{aligned}
   $$
   （和$0.79265$）で、各$-d_k/q_k$と表示値の差は$5\\times 10^{-6}$以下。$\\frac ab - \\frac{a'}{b'} = \\frac{a-a'}b + a'\\frac{b'-b}{bb'}$と$\\sqrt{k} \\ge q_k > 1.4,\\ |d_k| < 1.01$より近似誤差は
   $$
   \\begin{aligned}
   \\left|\\frac{\\sin(15\\log k)}{\\sqrt{k}} - \\frac{d_k}{q_k}\\right|
   &< \\frac{4\\times 10^{-6}}{1.4} + \\frac{1.01\\times 10^{-7}}{1.4^2} \\\\
   &< 3\\times 10^{-6}
   \\end{aligned}
   $$
   ゆえ、$k = 2, \\dots, 7$の各項の誤差は多めに見積もってもそれぞれ$10^{-4}$以下である。

   次に$c := \\cos(15\\log 8),\\ d := \\sin(15\\log 8),\\ q := \\sqrt{8}$とおくと$8^{-15i} = c - id$であり、補正$3$項の虚部は：
   - $\\frac{8^{1-s}}{s-1} = \\frac{q(c-id)(-\\frac12 - 15i)}{901/4}$から$-\\frac{4q}{901}(15c - \\frac d2)$、
   - $\\frac12 8^{-s} = \\frac{c-id}{2q}$から$-\\frac d{2q}$、
   - $\\frac s{12}8^{-s-1} = \\frac{(\\frac12 + 15i)(c-id)}{96q}$から$\\frac1{96q}(15c - \\frac d2)$。

   ゆえに補正$3$項の虚部合計は
   $$
   \\begin{aligned}
   F(c, d, q)
   &:= \\left(15c - \\frac d2\\right)\\left(-\\frac{4q}{901} + \\frac1{96q}\\right) \\\\
   &\\quad - \\frac d{2q}
   \\end{aligned}
   $$
   となり、有理数の近似値$F(c_8, d_8, q_8)$と表示値$-0.09144$の差は$5\\times 10^{-6}$以下。領域$2.82 \\le q \\le 2.83,\\ |c|, |d| \\le 1.01$（真値と近似値を含む）上で$q^2 > 7.9,\\ |15c - \\frac d2| < 16$ゆえ、
   $$
   \\begin{aligned}
   \\left|\\frac{\\partial F}{\\partial c}\\right|
   &\\le 15\\left(\\frac{4q}{901} + \\frac1{96q}\\right) < 1, \\\\
   \\left|\\frac{\\partial F}{\\partial d}\\right|
   &\\le \\frac{2q}{901} + \\frac1{192q} + \\frac1{2q} < 1, \\\\
   \\left|\\frac{\\partial F}{\\partial q}\\right|
   &\\le 16\\left(\\frac4{901} + \\frac1{96q^2}\\right) + \\frac{1.01}{2q^2} < 1.
   \\end{aligned}
   $$
   平均値の定理より
   $$
   \\begin{aligned}
   |F(c, d, q) - F(c_8, d_8, q_8)|
   &\\le |c - c_8| + |d - d_8| + |q - q_8| \\\\
   &< 8.1\\times 10^{-6}
   \\end{aligned}
   $$
   であり、表示値$-0.09144$の誤差も多めに見積もって$10^{-4}$以下である。

   全$7$項の表示値の和は$0.79265 - 0.09144 = 0.70121$ゆえ、実際の和は少なくとも$0.70121 - 7\\times 10^{-4} > 0.700$。(1)の$|R_8(s)| < 0.56$と合わせて
   $$
   \\begin{aligned}
   \\operatorname{Im}\\zeta\\left(\\frac12 + 15i\\right)
   &> 0.700 - 0.56 \\\\
   &= 0.14 > 0.
   \\end{aligned}
   $$

3. **$\\vartheta_{\\mathrm{RS}}(15)$の剰余評価と初等上下界.**
   $w := \\frac14 + 7.5i \\in U_0$に対し複素スターリング公式の虚部から$\\frac{15}2\\log\\pi$を引くと、
   $$
   \\begin{aligned}
   \\vartheta_{\\mathrm{RS}}(15)
   &= 7.5\\left(\\log\\frac{|w|}\\pi - 1\\right) \\\\
   &\\quad - \\frac14\\operatorname{Arg} w + \\operatorname{Im} R(w).
   \\end{aligned}
   $$
   $t \\ge 0$で$|w + t|^2 = (\\frac14 + t)^2 + 7.5^2 \\ge t^2 + 7.5^2$かつ$|P(t)| \\le \\frac18$ゆえ、
   $$
   \\begin{aligned}
   |R(w)|
   &\\le \\frac18\\int_0^\\infty \\frac{dt}{t^2 + 7.5^2} \\\\
   &= \\frac18\\cdot\\frac\\pi{2\\cdot 7.5} = \\frac\\pi{120}.
   \\end{aligned}
   $$
   単位円の内接・外接正六角形から$3 < \\pi < 2\\sqrt{3} < \\frac72$（$(2\\sqrt{3})^2 = 12 < \\frac{49}4$）ゆえ$|R(w)| < \\frac7{240} < 0.03$。

   $|w|^2 = 56.3125$は$7.5^2 = 56.25$と$7.51^2 = 56.4001$の間ゆえ$7.5 < |w| < 7.51$、したがって
   $$
   \\begin{aligned}
   \\frac{|w|}\\pi &> \\frac{15}7 > 2, \\\\
   \\frac{|w|}\\pi &< \\frac{7.51}3 < 2.51.
   \\end{aligned}
   $$
   下界側は$\\log 2 = 2\\sum_{m=0}^\\infty \\frac{(1/3)^{2m+1}}{2m+1} > \\frac23$より$\\log\\frac{|w|}\\pi - 1 > -\\frac13$。上界側は
   $$
   \\begin{aligned}
   e^{0.95}
   &> 1 + 0.95 + \\frac{0.95^2}2 \\\\
   &\\quad + \\frac{0.95^3}6 + \\frac{0.95^4}{24} \\\\
   &> 1.95 + 0.45125 + 0.14289 + 0.0339 \\\\
   &> 2.57 > 2.51
   \\end{aligned}
   $$
   より$\\log\\frac{|w|}\\pi - 1 < -0.05$。また$w$は第$1$象限ゆえ$0 < \\operatorname{Arg} w < \\frac\\pi2$、よって$-\\frac\\pi8 < -\\frac14\\operatorname{Arg} w < 0$。$|R(w)| < 0.03$と合わせて
   $$
   \\begin{aligned}
   \\vartheta_{\\mathrm{RS}}(15)
   &< 7.5(-0.05) + 0 + 0.03 \\\\
   &= -0.345 < 0, \\\\
   \\vartheta_{\\mathrm{RS}}(15)
   &> 7.5\\left(-\\frac13\\right) - \\frac{7/2}8 - 0.03 \\\\
   &= -2.9675 \\\\
   &> -3 > -\\pi.
   \\end{aligned}
   $$
   ゆえに$-\\pi < \\vartheta_{\\mathrm{RS}}(15) < 0$となり$-\\sin\\vartheta_{\\mathrm{RS}}(15) > 0$を得る。

   **臨界線上の零点の無条件存在証明.**
   ハーディの$Z$関数の実数値性より$Z(t) = e^{i\\vartheta_{\\mathrm{RS}}(t)}\\zeta(\\frac12 + it) \\in \\mathbb{R}$。両辺に$e^{-i\\vartheta_{\\mathrm{RS}}(t)}$を掛けて虚部をとると
   $$
   \\operatorname{Im}\\zeta\\left(\\frac12 + it\\right) = -Z(t)\\sin\\vartheta_{\\mathrm{RS}}(t).
   $$
   $t = 15$では(2)より左辺が正かつ$-\\sin\\vartheta_{\\mathrm{RS}}(15) > 0$ゆえ$Z(15) > 0$。一方$Z(0) = \\zeta(\\frac12) < 0$であり、連続な実数値関数$Z(t)$に対し$Z(0) < 0 < Z(15)$ゆえ、中間値の定理から$0 < t_0 < 15$かつ$Z(t_0) = 0$（したがって$\\zeta(\\frac12 + it_0) = 0$）なる実数$t_0$が存在する。$\\blacksquare$
:::
`,xa={"fig-17-01":Qe,"fig-17-02":ta,"fig-17-03":ca};export{xa as figures,da as rawExerciseMarkdown,ha as rawMarkdown};
