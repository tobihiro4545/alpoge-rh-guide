import{r as u,j as e,M as a}from"./index-Ckdvc-NH.js";import{g as oe,i as se,a as J,b as Q,c as le}from"./primeMath-o0TqOb4l.js";import"./katex-Dc8nsIP1.js";const O=200,ce=540,xe=[0,50,100,150],me=[0,20,40,60,80,100,120,140,160,180],de=[{label:"2〜201（序盤・密集）",start:2},{label:"80〜279（最長13個）",start:80},{label:"1,300〜1,499",start:1300},{label:"9,500〜9,699",start:9500},{label:"90,000〜90,199",start:9e4}];function y(f){return f.toLocaleString("ja-JP")}function pe(){const[f,j]=u.useState(2),g=u.useRef(null),[h,_]=u.useState(()=>typeof window<"u"?window.innerWidth<=600:!1);u.useEffect(()=>{const $=g.current;if(!$)return;const L=()=>{const s=$.clientWidth;s>0&&_(s<ce)};if(L(),typeof ResizeObserver<"u"){const s=new ResizeObserver(L);return s.observe($),()=>s.disconnect()}const c=window.matchMedia("(max-width: 600px)"),l=s=>_(s.matches);return _(c.matches),c.addEventListener("change",l),()=>c.removeEventListener("change",l)},[]);const i=u.useMemo(()=>oe(),[]),n=u.useMemo(()=>se(f,O),[f]),T=i.rangeEnd-O+1,I=i.prevPrime??i.start,k=i.nextPrime??i.end,C=k-I+1,x=Math.max(i.rangeStart,Math.min(T,I-Math.floor((O-C)/2))),r=i.length>0&&n.start<=I&&n.end>=k,t=i.rangeEnd%1e4===0?`${y(i.rangeEnd/1e4)}万以下`:`${y(i.rangeEnd)}以下`,o=n.primes.length>=2?((n.primes[n.primes.length-1]-n.primes[0])/(n.primes.length-1)).toFixed(2):"—";return e.jsxs("div",{className:"complex-lab prime-fig-lab",role:"region","aria-label":"対話型図解 1.1：素数砂漠と双子素数の分布バーコード",children:[e.jsx("div",{className:"complex-lab-head",children:e.jsxs("div",{children:[e.jsx("h4",{className:"complex-lab-title",children:"対話型図解 1.1：素数砂漠と双子素数の分布バーコード"}),e.jsxs("p",{className:"complex-lab-sub",children:["連続する 200 個の整数区間 ",e.jsx(a,{tex:`[${n.start},\\ ${n.end}]`})," ","をバーコード表示します。青が通常の素数、琥珀が双子素数（相方が区間外にある場合も含む）、強調枠が区間内の最長合成数ギャップ（素数砂漠、最長が複数ある場合は先頭）です。"]})]})}),e.jsxs("div",{className:`barcode-record-bar${r?" is-in-view":""}`,children:[e.jsxs("div",{className:"barcode-record-body",children:[e.jsxs("div",{className:"barcode-record-head",children:[e.jsxs("span",{className:"barcode-record-badge",children:[t,"で最長"]}),e.jsxs("span",{className:"barcode-record-summary",children:[e.jsxs("strong",{className:"complex-mono",children:[y(i.start),"〜",y(i.end)]}),"（合成数が ",e.jsx("strong",{className:"complex-mono",children:y(i.length)})," ","個連続）"]}),r&&e.jsx("span",{className:"barcode-record-status",children:"現在の窓に表示中"})]}),i.prevPrime!==null&&i.nextPrime!==null&&i.primeGap!==null&&e.jsxs("p",{className:"barcode-record-detail",children:["両側の素数"," ",e.jsx("span",{className:"complex-mono",children:y(i.prevPrime)})," と"," ",e.jsx("span",{className:"complex-mono",children:y(i.nextPrime)})," の間隔は"," ",e.jsx("strong",{className:"complex-mono",children:y(i.primeGap)}),"（連続合成数 ",e.jsx("span",{className:"complex-mono",children:y(i.length)})," ","個 + 1）"]})]}),e.jsx("button",{type:"button",className:`barcode-record-btn${r?" is-active":""}`,"aria-pressed":r,onClick:()=>j(x),children:r?"最長区間を表示中":"最長区間を表示"})]}),e.jsxs("div",{ref:g,className:"barcode-panel",children:[h?e.jsx("div",{className:"barcode-compact-list",role:"img","aria-label":`区間 ${n.start} から ${n.end} までの素数分布バーコード`,children:me.map(($,L)=>{const c=n.start+$,l=c+19;return e.jsxs("div",{className:"barcode-compact-row",children:[e.jsxs("div",{className:"barcode-compact-range",children:[c,"–",l]}),e.jsx("div",{className:"barcode-compact-bars",children:Array.from({length:20},(s,z)=>{const m=c+z,d=J(m),N=d&&n.twinPrimeSet.has(m),q=!d&&n.maxDesertLen>0&&m>=n.maxDesertStart&&m<=n.maxDesertEnd,S=d?N?"barcode-compact-bar is-twin":"barcode-compact-bar is-prime":q?"barcode-compact-bar is-composite is-desert":"barcode-compact-bar is-composite";return e.jsx("span",{className:S,title:d?`${m}（${N?"双子素数":"素数"}）`:`${m}（合成数）`},m)})})]},L)})}):e.jsxs("svg",{className:"complex-svg prime-static-svg",viewBox:"0 0 740 198",role:"img","aria-label":`区間 ${n.start} から ${n.end} までの素数分布バーコード`,children:[e.jsx("rect",{x:"0",y:"0",width:"740",height:"198",rx:"6",fill:"var(--bg-main)"}),xe.map(($,L)=>{const c=18+L*44,l=n.start+$,s=l+49;return e.jsxs("g",{children:[e.jsxs("text",{x:"12",y:c+17,fontSize:"11.5",fontFamily:"var(--font-mono)",fill:"var(--text-sub)",children:[l,"–",s]}),Array.from({length:50},(z,m)=>{const d=l+m,N=112+m*12.2,q=J(d),S=q&&n.twinPrimeSet.has(d),P=n.maxDesertLen>0&&d>=n.maxDesertStart&&d<=n.maxDesertEnd;return q?e.jsxs("g",{children:[e.jsx("rect",{x:N,y:c,width:"9.4",height:"24",rx:"2",fill:S?"var(--critical-line-stroke)":"var(--accent)"}),e.jsxs("title",{children:[d,"（",S?"双子素数":"素数","）"]})]},d):e.jsxs("g",{children:[e.jsx("rect",{x:N+1,y:c+6,width:"7.4",height:"12",rx:"1.5",fill:P?"var(--critical-strip-fill)":"var(--border-subtle)",stroke:P?"var(--accent)":"none",strokeWidth:P?"1":"0"}),e.jsxs("title",{children:[d,"（合成数）"]})]},d)})]},L)})]}),e.jsxs("div",{className:"barcode-legend-row",children:[e.jsxs("span",{className:"barcode-legend-item",children:[e.jsx("span",{className:"barcode-swatch is-prime","aria-hidden":"true"}),"素数"]}),e.jsxs("span",{className:"barcode-legend-item",children:[e.jsx("span",{className:"barcode-swatch is-twin","aria-hidden":"true"}),"双子素数（差 2）"]}),e.jsxs("span",{className:"barcode-legend-item",children:[e.jsx("span",{className:"barcode-swatch is-desert","aria-hidden":"true"}),"表示区間内の最長素数砂漠（",y(n.maxDesertLen)," 連続合成数：",y(n.maxDesertStart),"〜",y(n.maxDesertEnd),"）"]})]})]}),e.jsxs("div",{className:"barcode-bottom-grid",children:[e.jsxs("div",{className:"complex-control-card",children:[e.jsxs("div",{className:"complex-slider-row",children:[e.jsxs("label",{className:"complex-slider-label",htmlFor:"prime-window-start",children:[e.jsxs("span",{children:["区間の開始位置 ",e.jsx(a,{tex:"a"})]}),e.jsx("span",{className:"complex-mono",children:n.start.toLocaleString("ja-JP")})]}),e.jsx("input",{id:"prime-window-start",className:"complex-slider",type:"range",min:i.rangeStart,max:T,step:1,value:n.start,onChange:$=>j(Number($.target.value))})]}),e.jsx("div",{className:"complex-preset-row",children:de.map($=>e.jsx("button",{type:"button",className:"complex-preset-btn",onClick:()=>j($.start),children:$.label},$.start))})]}),e.jsx("div",{className:"complex-control-card",children:e.jsxs("table",{className:"complex-readout-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"指標（区間幅 200）"}),e.jsx("th",{children:"実測 / 理論値"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"区間内の素数個数"}),e.jsxs("td",{className:"complex-mono",children:[n.primes.length," 個（対数密度積分 ",n.expectedByLog.toFixed(1)," 個）"]})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"表示区間内の最長素数砂漠"}),e.jsxs("td",{className:"complex-mono",children:[y(n.maxDesertLen)," 連続（",y(n.maxDesertStart),"〜",y(n.maxDesertEnd),"）"]})]}),e.jsxs("tr",{children:[e.jsxs("td",{children:["平均間隔 vs ",e.jsx(a,{tex:"\\log(a+100)"})]}),e.jsxs("td",{className:"complex-mono",children:["実測 ",o," / 理論 ",n.meanGapTheoretical.toFixed(2)]})]})]})]})})]}),e.jsx("p",{className:"complex-lab-disclaimer",children:"※ これは厳密なふるいテーブル（2〜100,000）を用いた観察用の可視化であり、双子素数の無限性や誤差限界の証明ではありません。"})]})}function he(){return e.jsxs("figure",{className:"inline-figure-card","aria-label":"関数 y = 1 / log t のグラフと積分区間",children:[e.jsxs("svg",{className:"inline-figure-svg",viewBox:"0 0 760 410",role:"img","aria-label":"関数 y = 1 / log t のグラフと「なぜ t = 2 から積分するのか」",children:[e.jsx("rect",{x:"2",y:"2",width:"756",height:"406",rx:"10",fill:"var(--bg-main)",stroke:"var(--border)",strokeWidth:"1.5"}),e.jsx("text",{x:"380",y:"28",textAnchor:"middle",fontSize:"15",fontWeight:"bold",fill:"var(--text-main)",children:"関数 y = 1 / log t のグラフと「なぜ t = 2 から積分するのか」"}),e.jsx("path",{d:"M 151,230 L 151,53.6 L 168.74,53.6 L 169.35,58.76 L 169.95,63.6 L 170.55,68.13 L 171.16,72.4 L 171.76,76.42 L 172.36,80.22 L 172.97,83.81 L 173.57,87.2 L 174.17,90.42 L 174.77,93.48 L 175.38,96.39 L 175.98,99.16 L 176.58,101.8 L 177.19,104.32 L 177.79,106.72 L 178.39,109.02 L 179,111.23 L 179.6,113.34 L 180.2,115.36 L 180.81,117.3 L 181.41,119.17 L 182.01,120.96 L 182.62,122.69 L 183.22,124.35 L 183.82,125.96 L 184.43,127.5 L 185.03,128.99 L 185.63,130.43 L 186.24,131.82 L 186.84,133.17 L 187.44,134.47 L 188.05,135.73 L 188.65,136.95 L 189.25,138.13 L 189.86,139.27 L 190.46,140.38 L 191.06,141.46 L 191.66,142.51 L 192.27,143.52 L 192.87,144.51 L 193.47,145.47 L 194.08,146.4 L 194.68,147.31 L 195.28,148.19 L 195.89,149.05 L 196.49,149.89 L 197.09,150.71 L 197.7,151.5 L 198.3,152.28 L 198.9,153.03 L 199.51,153.77 L 200.11,154.49 L 200.71,155.2 L 201.32,155.88 L 201.92,156.55 L 202.52,157.21 L 203.13,157.85 L 203.73,158.47 L 204.33,159.09 L 204.94,159.68 L 205.54,160.27 L 206.14,160.84 L 206.75,161.4 L 207.35,161.95 L 207.95,162.49 L 208.55,163.02 L 209.16,163.53 L 209.76,164.04 L 210.36,164.54 L 210.97,165.02 L 211.57,165.5 L 212.17,165.97 L 212.78,166.42 L 213.38,166.87 L 213.98,167.32 L 214.59,167.75 L 215.19,168.18 L 215.79,168.59 L 216.4,169 L 217,169.41 L 217,230 Z",fill:"var(--critical-line-stroke)",fillOpacity:"0.16"}),e.jsx("path",{d:"M 217,230 L 217,169.41 L 220.3,171.49 L 223.6,173.39 L 226.9,175.13 L 230.2,176.73 L 233.5,178.21 L 236.8,179.57 L 240.1,180.84 L 243.4,182.03 L 246.7,183.13 L 250,184.16 L 253.3,185.13 L 256.6,186.04 L 259.9,186.9 L 263.2,187.71 L 266.5,188.48 L 269.8,189.21 L 273.1,189.9 L 276.4,190.55 L 279.7,191.18 L 283,191.77 L 286.3,192.34 L 289.6,192.88 L 292.9,193.4 L 296.2,193.89 L 299.5,194.37 L 302.8,194.82 L 306.1,195.26 L 309.4,195.68 L 312.7,196.08 L 316,196.47 L 319.3,196.85 L 322.6,197.21 L 325.9,197.56 L 329.2,197.9 L 332.5,198.22 L 335.8,198.54 L 339.1,198.84 L 342.4,199.14 L 345.7,199.43 L 349,199.7 L 352.3,199.97 L 355.6,200.23 L 358.9,200.49 L 362.2,200.73 L 365.5,200.97 L 368.8,201.21 L 372.1,201.43 L 375.4,201.65 L 378.7,201.87 L 382,202.08 L 385.3,202.28 L 388.6,202.48 L 391.9,202.67 L 395.2,202.86 L 398.5,203.04 L 401.8,203.22 L 405.1,203.4 L 408.4,203.57 L 411.7,203.74 L 415,203.9 L 418.3,204.06 L 421.6,204.22 L 424.9,204.37 L 428.2,204.52 L 431.5,204.67 L 434.8,204.82 L 438.1,204.96 L 441.4,205.09 L 444.7,205.23 L 448,205.36 L 451.3,205.49 L 454.6,205.62 L 457.9,205.75 L 461.2,205.87 L 464.5,205.99 L 467.8,206.11 L 471.1,206.22 L 474.4,206.34 L 477.7,206.45 L 481,206.56 L 484.3,206.67 L 487.6,206.77 L 490.9,206.88 L 494.2,206.98 L 497.5,207.08 L 500.8,207.18 L 504.1,207.28 L 507.4,207.37 L 510.7,207.47 L 514,207.56 L 517.3,207.65 L 520.6,207.74 L 523.9,207.83 L 527.2,207.92 L 530.5,208.01 L 533.8,208.09 L 537.1,208.17 L 540.4,208.26 L 543.7,208.34 L 547,208.42 L 550.3,208.49 L 553.6,208.57 L 556.9,208.65 L 560.2,208.72 L 563.5,208.8 L 566.8,208.87 L 570.1,208.94 L 573.4,209.02 L 576.7,209.09 L 580,209.16 L 583.3,209.22 L 586.6,209.29 L 589.9,209.36 L 593.2,209.42 L 596.5,209.49 L 599.8,209.55 L 603.1,209.62 L 606.4,209.68 L 609.7,209.74 L 613,209.8 L 613,230 Z",fill:"var(--critical-strip-fill)"}),e.jsx("line",{x1:"85",y1:"169.41",x2:"217",y2:"169.41",stroke:"var(--text-sub)",strokeWidth:"1.2",strokeDasharray:"3,3"}),e.jsx("text",{x:"77",y:"173.41",textAnchor:"end",fontSize:"12",fill:"var(--text-sub)",children:"1.44"}),e.jsx("line",{x1:"65",y1:"230",x2:"718",y2:"230",stroke:"var(--text-sub)",strokeWidth:"1.5"}),e.jsx("polygon",{points:"724,230 715,226 715,234",fill:"var(--text-sub)"}),e.jsx("text",{x:"733",y:"234",fontFamily:"Georgia, serif",fontStyle:"italic",fontSize:"15",fill:"var(--text-main)",children:"t"}),e.jsx("line",{x1:"85",y1:"382",x2:"85",y2:"48",stroke:"var(--text-sub)",strokeWidth:"1.5"}),e.jsx("polygon",{points:"85,42 81,51 89,51",fill:"var(--text-sub)"}),e.jsx("text",{x:"85",y:"36",textAnchor:"middle",fontFamily:"Georgia, serif",fontStyle:"italic",fontSize:"15",fill:"var(--text-main)",children:"y"}),e.jsx("line",{x1:"151",y1:"48",x2:"151",y2:"376",stroke:"var(--critical-line-stroke)",strokeWidth:"2",strokeDasharray:"6,4"}),e.jsx("line",{x1:"217",y1:"230",x2:"217",y2:"169.41",stroke:"var(--accent)",strokeWidth:"2"}),e.jsx("line",{x1:"613",y1:"230",x2:"613",y2:"209.8",stroke:"var(--accent)",strokeWidth:"1.6",strokeDasharray:"4,3"}),e.jsx("path",{d:"M 85,230 L 85.07,236.08 L 85.47,238.49 L 85.87,239.7 L 86.27,240.63 L 86.67,241.43 L 87.08,242.14 L 87.48,242.79 L 87.88,243.41 L 88.28,243.99 L 88.68,244.55 L 89.08,245.09 L 89.49,245.62 L 89.89,246.14 L 90.29,246.64 L 90.69,247.14 L 91.09,247.63 L 91.5,248.11 L 91.9,248.6 L 92.3,249.07 L 92.7,249.55 L 93.1,250.02 L 93.5,250.5 L 93.91,250.97 L 94.31,251.44 L 94.71,251.92 L 95.11,252.39 L 95.51,252.86 L 95.92,253.34 L 96.32,253.82 L 96.72,254.3 L 97.12,254.78 L 97.52,255.27 L 97.92,255.76 L 98.33,256.25 L 98.73,256.75 L 99.13,257.25 L 99.53,257.75 L 99.93,258.26 L 100.34,258.78 L 100.74,259.3 L 101.14,259.82 L 101.54,260.35 L 101.94,260.89 L 102.35,261.43 L 102.75,261.98 L 103.15,262.53 L 103.55,263.09 L 103.95,263.66 L 104.35,264.24 L 104.76,264.82 L 105.16,265.41 L 105.56,266.01 L 105.96,266.62 L 106.36,267.23 L 106.77,267.86 L 107.17,268.5 L 107.57,269.14 L 107.97,269.79 L 108.37,270.46 L 108.77,271.13 L 109.18,271.82 L 109.58,272.52 L 109.98,273.23 L 110.38,273.95 L 110.78,274.68 L 111.19,275.43 L 111.59,276.19 L 111.99,276.97 L 112.39,277.76 L 112.79,278.56 L 113.19,279.38 L 113.6,280.22 L 114,281.07 L 114.4,281.94 L 114.8,282.83 L 115.2,283.73 L 115.61,284.65 L 116.01,285.6 L 116.41,286.56 L 116.81,287.55 L 117.21,288.55 L 117.61,289.58 L 118.02,290.64 L 118.42,291.72 L 118.82,292.82 L 119.22,293.95 L 119.62,295.11 L 120.03,296.29 L 120.43,297.51 L 120.83,298.75 L 121.23,300.03 L 121.63,301.34 L 122.04,302.69 L 122.44,304.07 L 122.84,305.5 L 123.24,306.96 L 123.64,308.46 L 124.04,310.01 L 124.45,311.6 L 124.85,313.24 L 125.25,314.93 L 125.65,316.67 L 126.05,318.46 L 126.46,320.32 L 126.86,322.23 L 127.26,324.21 L 127.66,326.25 L 128.06,328.36 L 128.46,330.55 L 128.87,332.81 L 129.27,335.16 L 129.67,337.6 L 130.07,340.12 L 130.47,342.75 L 130.88,345.47 L 131.28,348.31 L 131.68,351.26 L 132.08,354.34 L 132.48,357.55 L 132.88,360.9 L 133.29,364.4",stroke:"var(--text-sub)",strokeWidth:"2.2",fill:"none"}),e.jsx("circle",{cx:"85",cy:"230",r:"3.5",fill:"var(--bg-main)",stroke:"var(--text-sub)",strokeWidth:"1.8"}),e.jsx("path",{d:"M 168.74,53.6 L 169.35,58.76 L 169.95,63.6 L 170.55,68.13 L 171.16,72.4 L 171.76,76.42 L 172.36,80.22 L 172.97,83.81 L 173.57,87.2 L 174.17,90.42 L 174.77,93.48 L 175.38,96.39 L 175.98,99.16 L 176.58,101.8 L 177.19,104.32 L 177.79,106.72 L 178.39,109.02 L 179,111.23 L 179.6,113.34 L 180.2,115.36 L 180.81,117.3 L 181.41,119.17 L 182.01,120.96 L 182.62,122.69 L 183.22,124.35 L 183.82,125.96 L 184.43,127.5 L 185.03,128.99 L 185.63,130.43 L 186.24,131.82 L 186.84,133.17 L 187.44,134.47 L 188.05,135.73 L 188.65,136.95 L 189.25,138.13 L 189.86,139.27 L 190.46,140.38 L 191.06,141.46 L 191.66,142.51 L 192.27,143.52 L 192.87,144.51 L 193.47,145.47 L 194.08,146.4 L 194.68,147.31 L 195.28,148.19 L 195.89,149.05 L 196.49,149.89 L 197.09,150.71 L 197.7,151.5 L 198.3,152.28 L 198.9,153.03 L 199.51,153.77 L 200.11,154.49 L 200.71,155.2 L 201.32,155.88 L 201.92,156.55 L 202.52,157.21 L 203.13,157.85 L 203.73,158.47 L 204.33,159.09 L 204.94,159.68 L 205.54,160.27 L 206.14,160.84 L 206.75,161.4 L 207.35,161.95 L 207.95,162.49 L 208.55,163.02 L 209.16,163.53 L 209.76,164.04 L 210.36,164.54 L 210.97,165.02 L 211.57,165.5 L 212.17,165.97 L 212.78,166.42 L 213.38,166.87 L 213.98,167.32 L 214.59,167.75 L 215.19,168.18 L 215.79,168.59 L 216.4,169 L 217,169.41",stroke:"var(--critical-line-stroke)",strokeWidth:"2.3",fill:"none"}),e.jsx("path",{d:"M 217,169.41 L 219.97,171.29 L 222.94,173.02 L 225.91,174.63 L 228.88,176.11 L 231.85,177.48 L 234.82,178.77 L 237.79,179.96 L 240.76,181.09 L 243.73,182.14 L 246.7,183.13 L 249.67,184.06 L 252.64,184.94 L 255.61,185.78 L 258.58,186.57 L 261.55,187.31 L 264.52,188.03 L 267.49,188.7 L 270.46,189.35 L 273.43,189.96 L 276.4,190.55 L 279.37,191.12 L 282.34,191.65 L 285.31,192.17 L 288.28,192.66 L 291.25,193.14 L 294.22,193.6 L 297.19,194.04 L 300.16,194.46 L 303.13,194.87 L 306.1,195.26 L 309.07,195.64 L 312.04,196 L 315.01,196.36 L 317.98,196.7 L 320.95,197.03 L 323.92,197.35 L 326.89,197.66 L 329.86,197.96 L 332.83,198.26 L 335.8,198.54 L 338.77,198.81 L 341.74,199.08 L 344.71,199.34 L 347.68,199.59 L 350.65,199.84 L 353.62,200.08 L 356.59,200.31 L 359.56,200.54 L 362.53,200.76 L 365.5,200.97 L 368.47,201.18 L 371.44,201.39 L 374.41,201.59 L 377.38,201.78 L 380.35,201.97 L 383.32,202.16 L 386.29,202.34 L 389.26,202.52 L 392.23,202.69 L 395.2,202.86 L 398.17,203.03 L 401.14,203.19 L 404.11,203.35 L 407.08,203.5 L 410.05,203.66 L 413.02,203.81 L 415.99,203.95 L 418.96,204.1 L 421.93,204.24 L 424.9,204.37 L 427.87,204.51 L 430.84,204.64 L 433.81,204.77 L 436.78,204.9 L 439.75,205.03 L 442.72,205.15 L 445.69,205.27 L 448.66,205.39 L 451.63,205.51 L 454.6,205.62 L 457.57,205.73 L 460.54,205.84 L 463.51,205.95 L 466.48,206.06 L 469.45,206.17 L 472.42,206.27 L 475.39,206.37 L 478.36,206.47 L 481.33,206.57 L 484.3,206.67 L 487.27,206.76 L 490.24,206.86 L 493.21,206.95 L 496.18,207.04 L 499.15,207.13 L 502.12,207.22 L 505.09,207.31 L 508.06,207.39 L 511.03,207.48 L 514,207.56 L 516.97,207.64 L 519.94,207.73 L 522.91,207.81 L 525.88,207.88 L 528.85,207.96 L 531.82,208.04 L 534.79,208.12 L 537.76,208.19 L 540.73,208.26 L 543.7,208.34 L 546.67,208.41 L 549.64,208.48 L 552.61,208.55 L 555.58,208.62 L 558.55,208.69 L 561.52,208.75 L 564.49,208.82 L 567.46,208.89 L 570.43,208.95 L 573.4,209.02 L 576.37,209.08 L 579.34,209.14 L 582.31,209.2 L 585.28,209.26 L 588.25,209.32 L 591.22,209.38 L 594.19,209.44 L 597.16,209.5 L 600.13,209.56 L 603.1,209.62 L 606.07,209.67 L 609.04,209.73 L 612.01,209.78 L 614.98,209.84 L 617.95,209.89 L 620.92,209.95 L 623.89,210 L 626.86,210.05 L 629.83,210.1 L 632.8,210.15 L 635.77,210.2 L 638.74,210.25 L 641.71,210.3 L 644.68,210.35 L 647.65,210.4 L 650.62,210.45 L 653.59,210.5 L 656.56,210.54 L 659.53,210.59 L 662.5,210.64 L 665.47,210.68 L 668.44,210.73 L 671.41,210.77 L 674.38,210.82 L 677.35,210.86 L 680.32,210.9 L 683.29,210.95 L 686.26,210.99 L 689.23,211.03 L 692.2,211.07",stroke:"var(--accent)",strokeWidth:"2.6",fill:"none"}),e.jsx("circle",{cx:"217",cy:"169.41",r:"4",fill:"var(--accent)"}),e.jsx("circle",{cx:"613",cy:"209.8",r:"4",fill:"var(--accent)"}),e.jsx("text",{x:"76",y:"248",textAnchor:"middle",fontSize:"12.5",fill:"var(--text-sub)",children:"0"}),e.jsx("text",{x:"142",y:"248",textAnchor:"middle",fontSize:"13",fontWeight:"bold",fill:"var(--critical-line-stroke)",children:"1"}),e.jsx("text",{x:"217",y:"250",textAnchor:"middle",fontSize:"13.5",fontWeight:"bold",fill:"var(--accent)",children:"2"}),e.jsx("text",{x:"613",y:"250",textAnchor:"middle",fontFamily:"Georgia, serif",fontStyle:"italic",fontSize:"14.5",fontWeight:"bold",fill:"var(--accent)",children:"x"}),e.jsx("line",{x1:"171",y1:"64",x2:"194",y2:"64",stroke:"var(--critical-line-stroke)",strokeWidth:"1.2"}),e.jsx("text",{x:"199",y:"68",fontSize:"12.5",fontWeight:"bold",fill:"var(--critical-line-stroke)",children:"t = 1 で log 1 = 0（発散の壁：+∞）"}),e.jsx("text",{x:"199",y:"86",fontSize:"12",fill:"var(--critical-line-stroke)",children:"1 から 2 までの面積も +∞ に発散"}),e.jsx("line",{x1:"135",y1:"350",x2:"160",y2:"350",stroke:"var(--critical-line-stroke)",strokeWidth:"1.2"}),e.jsx("text",{x:"165",y:"354",fontSize:"12",fill:"var(--critical-line-stroke)",children:"t → 1− で −∞ へ発散"}),e.jsx("line",{x1:"220",y1:"165",x2:"238",y2:"128",stroke:"var(--accent)",strokeWidth:"1.2"}),e.jsx("text",{x:"243",y:"131",fontSize:"12.5",fontWeight:"bold",fill:"var(--accent)",children:"最小の素数 t = 2 から開始（1 / log 2 ≈ 1.44）"}),e.jsx("text",{x:"485",y:"164",textAnchor:"middle",fontSize:"14",fontWeight:"bold",fill:"var(--accent)",children:"Li(x) = ∫₂ˣ (1 / log t) dt"}),e.jsx("text",{x:"485",y:"182",textAnchor:"middle",fontSize:"12",fill:"var(--text-sub)",children:"特異点を含まない滑らかで有限な面積"}),e.jsx("line",{x1:"465",y1:"188",x2:"425",y2:"217",stroke:"var(--accent)",strokeWidth:"1.2"}),e.jsx("circle",{cx:"425",cy:"217",r:"2.8",fill:"var(--accent)"}),e.jsx("text",{x:"652",y:"196",fontSize:"13",fontWeight:"bold",fill:"var(--accent)",children:"y = 1 / log t"})]}),e.jsxs("figcaption",{className:"inline-figure-caption",children:["図 1.1：関数 ",e.jsx(a,{tex:"y = \\frac{1}{\\log t}"})," のグラフと「なぜ ",e.jsx(a,{tex:"t = 2"})," から積分するのか」"]})]})}const K=30,G=1e5,Le=.01,ee=Math.round(Math.log10(K)*100)/100,te=Math.round(Math.log10(G)*100)/100,fe=[30,100,1e3,1e4,1e5],v=160,ge=540;function U(f){const j=Math.round(Math.log10(f)*100)/100;return Math.max(ee,Math.min(te,j))}let B=null;function be(){if(B)return B;const f=[];for(let h=2;h<=G;h+=1)J(h)&&f.push(h);const j=Int32Array.from(f),g=new Float64Array(j.length);for(let h=0;h<j.length;h+=1)g[h]=Q(j[h]);return B={primes:j,liAtPrime:g},B}function ue(f,j){let g=0,h=f.length;for(;g<h;){const _=g+h>>>1;f[_]<=j?g=_+1:h=_}return g}function je(){const[f,j]=u.useState(U(1e3)),[g,h]=u.useState(!0),[_,i]=u.useState(!0),[n,T]=u.useState(!0),I=u.useRef(null),[k,C]=u.useState(()=>typeof window<"u"?window.innerWidth<=600:!1);u.useEffect(()=>{const o=I.current;if(!o)return;const $=()=>{const l=o.clientWidth;l>0&&C(l<ge)};if($(),typeof ResizeObserver<"u"){const l=new ResizeObserver($);return l.observe(o),()=>l.disconnect()}const L=window.matchMedia("(max-width: 600px)"),c=l=>C(l.matches);return C(L.matches),L.addEventListener("change",c),()=>L.removeEventListener("change",c)},[]);const x=u.useMemo(()=>{const o=Math.round(Math.pow(10,f));return Math.max(K,Math.min(G,o))},[f]),r=u.useMemo(()=>{const{primes:o,liAtPrime:$}=be(),L=2,c=ue(o,x),l=new Float64Array(v+1),s=new Float64Array(v+1),z=new Float64Array(v+1),m=new Float64Array(v+1);for(let p=0;p<=v;p+=1){const w=p===v?x:L+(x-L)*p/v;l[p]=w,s[p]=Q(w),z[p]=le(w),m[p]=Math.sqrt(w)}const d=c,N=s[v],q=z[v],S=m[v];let P=N-d,X=$[0]-1;for(let p=1;p<c;p+=1){const w=$[p],F=w-p,W=w-(p+1);F>P&&(P=F),W<X&&(X=W)}return{primes:o,liAtPrime:$,primeCount:c,xs:l,lis:s,xlogs:z,sqrts:m,maxDiff:P,minDiff:X,endPi:d,endLi:N,endXLog:q,endSqrt:S}},[x]),t=u.useMemo(()=>{const $=k?54:64,L=k?274:734,c=L-$,l=Math.max(1,x-2),s=b=>$+(b-2)/l*c,z=k?12:28,m=k?136:208,d=m-z,N=Math.ceil(Math.max(8,r.endPi,r.endLi,r.endXLog)*1.08),q=b=>m-b/N*d,S=[`M ${s(2).toFixed(2)} ${q(1).toFixed(2)}`];for(let b=1;b<r.primeCount;b+=1)S.push(`H ${s(r.primes[b]).toFixed(2)} V ${q(b+1).toFixed(2)}`);r.primes[r.primeCount-1]<x&&S.push(`H ${s(x).toFixed(2)}`);const P=S.join(" "),X=(b,D)=>{const A=new Array(v+1);for(let M=0;M<=v;M+=1)A[M]=`${M===0?"M":"L"} ${s(r.xs[M]).toFixed(2)} ${D(b[M]).toFixed(2)}`;return A.join(" ")},p=k?12:250,w=k?130:372,F=w-p,W=Math.ceil(Math.max(3,r.maxDiff,n?r.endSqrt:0)*1.15),H=-Math.max(Math.ceil(Math.max(1,-r.minDiff)*1.2),Math.ceil(W*.18)),ne=W-H,R=b=>p+(W-b)/ne*F,re=R(0),Z=[`M ${s(2).toFixed(2)} ${R(r.liAtPrime[0]-1).toFixed(2)}`];let V=1,Y=1,E=1;for(;Y<r.primeCount||E<=v;){const b=Y<r.primeCount?r.primes[Y]:1/0,D=E<=v?r.xs[E]:1/0;if(D<b){const A=r.lis[E]-V;Z.push(`L ${s(D).toFixed(2)} ${R(A).toFixed(2)}`),E+=1}else{const A=r.liAtPrime[Y],M=s(b).toFixed(2),$e=R(A-V).toFixed(2);V=Y+1;const ie=R(A-V).toFixed(2);Z.push(`L ${M} ${$e} V ${ie}`),Y+=1,D===b&&(E+=1)}}const ae=Z.join(" ");return{topMax:N,errMax:W,errMin:H,topTopY:z,topZeroY:m,errTopY:p,errZeroY:re,errBottomY:w,plotLeft:$,plotRight:L,piStepPath:P,liPath:X(r.lis,q),xLogXPath:X(r.xlogs,q),diffPath:ae,sqrtPath:X(r.sqrts,R),endPi:r.endPi,endLi:r.endLi,endXLog:r.endXLog,endSqrt:r.endSqrt}},[r,x,n,k]);return e.jsxs("div",{className:"complex-lab prime-fig-lab",role:"region","aria-label":"対話型図解 1.2：ズームアウトする素数の階段と誤差の揺らぎ",children:[e.jsx("div",{className:"complex-lab-head",children:e.jsxs("div",{children:[e.jsx("h4",{className:"complex-lab-title",children:"対話型図解 1.2：ズームアウトする素数の階段と誤差の揺らぎ"}),e.jsxs("p",{className:"complex-lab-sub",children:["上限 ",e.jsx(a,{tex:`X = ${x.toLocaleString("en-US")}`})," まで表示範囲を変えながら、不連続な階段"," ",e.jsx(a,{tex:"\\pi(x)"})," が ",e.jsx(a,{tex:"\\operatorname{Li}(x)"})," ","に吸い寄せられる様子と、誤差 ",e.jsx(a,{tex:"\\operatorname{Li}(x)-\\pi(x)"})," の大きさを"," ",e.jsx(a,{tex:"\\sqrt{x}"})," と比較できます。"]})]})}),e.jsx("div",{ref:I,className:"barcode-panel",children:k?e.jsxs("div",{className:"staircase-compact-stack",children:[e.jsxs("div",{className:"staircase-compact-section",children:[e.jsx("p",{className:"staircase-compact-title",children:"上段：素数の階段 π(x) と連続近似曲線"}),e.jsxs("div",{className:"staircase-compact-legend",children:[e.jsxs("span",{className:"staircase-compact-legend-item is-main",children:[e.jsx("span",{className:"staircase-compact-line","aria-hidden":"true"}),"π(x)"]}),g&&e.jsxs("span",{className:"staircase-compact-legend-item is-main",children:[e.jsx("span",{className:"staircase-compact-line is-li","aria-hidden":"true"}),"Li(x)"]}),_&&e.jsxs("span",{className:"staircase-compact-legend-item",children:[e.jsx("span",{className:"staircase-compact-line is-xlogx","aria-hidden":"true"}),"x / log x"]})]}),e.jsxs("svg",{className:"complex-svg prime-static-svg",viewBox:"0 0 280 148",role:"img","aria-label":`x=2 から ${x} までの素数計数関数と近似曲線`,children:[e.jsx("rect",{x:"0",y:"0",width:"280",height:"148",rx:"6",fill:"var(--bg-main)"}),e.jsx("line",{x1:t.plotLeft,y1:t.topZeroY,x2:t.plotRight,y2:t.topZeroY,stroke:"var(--text-sub)",strokeWidth:"1"}),e.jsx("line",{x1:t.plotLeft,y1:t.topTopY,x2:t.plotLeft,y2:t.topZeroY,stroke:"var(--text-sub)",strokeWidth:"1"}),e.jsx("line",{x1:t.plotLeft-4,y1:t.topTopY,x2:t.plotLeft,y2:t.topTopY,stroke:"var(--text-sub)",strokeWidth:"1"}),e.jsx("line",{x1:t.plotLeft-4,y1:t.topZeroY,x2:t.plotLeft,y2:t.topZeroY,stroke:"var(--text-sub)",strokeWidth:"1"}),e.jsx("text",{x:t.plotLeft-6,y:t.topTopY,dy:"0.35em",textAnchor:"end",fontSize:"12.5",fill:"var(--text-sub)",children:t.topMax.toLocaleString("ja-JP")}),e.jsx("text",{x:t.plotLeft-6,y:t.topZeroY,dy:"0.35em",textAnchor:"end",fontSize:"12.5",fill:"var(--text-sub)",children:"0"}),_&&e.jsx("path",{d:t.xLogXPath,fill:"none",stroke:"var(--point-conj)",strokeWidth:"1.7",strokeDasharray:"4,3"}),g&&e.jsx("path",{d:t.liPath,fill:"none",stroke:"var(--critical-line-stroke)",strokeWidth:"1.9"}),e.jsx("path",{d:t.piStepPath,fill:"none",stroke:"var(--accent)",strokeWidth:"2"})]})]}),e.jsxs("div",{className:"staircase-compact-section",children:[e.jsx("p",{className:"staircase-compact-title",children:"下段：誤差 Li(x) − π(x) と基準スケール √x の比較"}),e.jsxs("div",{className:"staircase-compact-legend",children:[e.jsxs("span",{className:"staircase-compact-legend-item is-main",children:[e.jsx("span",{className:"staircase-compact-line","aria-hidden":"true"}),"Li(x) − π(x)"]}),n&&e.jsxs("span",{className:"staircase-compact-legend-item",children:[e.jsx("span",{className:"staircase-compact-line is-sqrt","aria-hidden":"true"}),"√x"]})]}),e.jsxs("svg",{className:"complex-svg prime-static-svg",viewBox:"0 0 280 162",role:"img","aria-label":`x=2 から ${x} までの誤差 Li(x) − π(x) と √x の比較`,children:[e.jsx("rect",{x:"0",y:"0",width:"280",height:"162",rx:"6",fill:"var(--bg-main)"}),e.jsx("line",{x1:t.plotLeft,y1:t.errBottomY,x2:t.plotRight,y2:t.errBottomY,stroke:"var(--border-subtle)",strokeWidth:"0.9",strokeDasharray:"2.5,2.5"}),e.jsx("line",{x1:t.plotLeft,y1:t.errZeroY,x2:t.plotRight,y2:t.errZeroY,stroke:"var(--text-sub)",strokeWidth:"1"}),e.jsx("line",{x1:t.plotLeft,y1:t.errTopY,x2:t.plotLeft,y2:t.errBottomY,stroke:"var(--text-sub)",strokeWidth:"1"}),e.jsx("line",{x1:t.plotLeft-4,y1:t.errTopY,x2:t.plotLeft,y2:t.errTopY,stroke:"var(--text-sub)",strokeWidth:"1"}),e.jsx("line",{x1:t.plotLeft-4,y1:t.errZeroY,x2:t.plotLeft,y2:t.errZeroY,stroke:"var(--text-sub)",strokeWidth:"1"}),e.jsx("line",{x1:t.plotLeft-4,y1:t.errBottomY,x2:t.plotLeft,y2:t.errBottomY,stroke:"var(--text-sub)",strokeWidth:"1"}),e.jsx("text",{x:t.plotLeft-6,y:t.errTopY,dy:"0.35em",textAnchor:"end",fontSize:"12.5",fill:"var(--text-sub)",children:t.errMax.toLocaleString("ja-JP")}),e.jsx("text",{x:t.plotLeft-6,y:t.errZeroY,dy:"0.35em",textAnchor:"end",fontSize:"12.5",fill:"var(--text-sub)",children:"0"}),e.jsx("text",{x:t.plotLeft-6,y:t.errBottomY,dy:"0.35em",textAnchor:"end",fontSize:"12.5",fill:"var(--text-sub)",children:`−${Math.abs(t.errMin).toLocaleString("ja-JP")}`}),n&&e.jsx("path",{d:t.sqrtPath,fill:"none",stroke:"var(--point-sym)",strokeWidth:"1.7",strokeDasharray:"5,3"}),e.jsx("path",{d:t.diffPath,fill:"none",stroke:"var(--accent)",strokeWidth:"1.9",strokeLinejoin:"round"}),e.jsx("text",{x:t.plotLeft,y:"152",fontSize:"12.5",fill:"var(--text-sub)",children:"x = 2"}),e.jsxs("text",{x:t.plotRight,y:"152",textAnchor:"end",fontSize:"12.5",fill:"var(--text-sub)",children:["X = ",x.toLocaleString("ja-JP")]})]})]})]}):e.jsxs("svg",{className:"complex-svg prime-static-svg",viewBox:"0 0 760 400",role:"img","aria-label":`x=2 から ${x} までの素数計数関数と誤差比較グラフ`,children:[e.jsx("rect",{x:"0",y:"0",width:"760",height:"400",rx:"6",fill:"var(--bg-main)"}),e.jsx("text",{x:t.plotLeft,y:"20",fontSize:"13",fontWeight:"bold",fill:"var(--text-main)",children:"上段：素数の階段 π(x) と連続近似曲線"}),e.jsx("line",{x1:t.plotLeft,y1:t.topZeroY,x2:t.plotRight,y2:t.topZeroY,stroke:"var(--text-sub)",strokeWidth:"1.2"}),e.jsx("line",{x1:t.plotLeft,y1:t.topTopY,x2:t.plotLeft,y2:t.topZeroY,stroke:"var(--text-sub)",strokeWidth:"1.2"}),e.jsx("line",{x1:t.plotLeft-4,y1:t.topTopY,x2:t.plotLeft,y2:t.topTopY,stroke:"var(--text-sub)",strokeWidth:"1.2"}),e.jsx("line",{x1:t.plotLeft-4,y1:t.topZeroY,x2:t.plotLeft,y2:t.topZeroY,stroke:"var(--text-sub)",strokeWidth:"1.2"}),e.jsx("text",{x:t.plotLeft-8,y:t.topTopY,dy:"0.35em",textAnchor:"end",fontSize:"12",fill:"var(--text-sub)",children:t.topMax.toLocaleString("ja-JP")}),e.jsx("text",{x:t.plotLeft-8,y:t.topZeroY,dy:"0.35em",textAnchor:"end",fontSize:"12",fill:"var(--text-sub)",children:"0"}),_&&e.jsx("path",{d:t.xLogXPath,fill:"none",stroke:"var(--point-conj)",strokeWidth:"2",strokeDasharray:"5,4"}),g&&e.jsx("path",{d:t.liPath,fill:"none",stroke:"var(--critical-line-stroke)",strokeWidth:"2.3"}),e.jsx("path",{d:t.piStepPath,fill:"none",stroke:"var(--accent)",strokeWidth:"2.4"}),e.jsxs("g",{fontSize:"12",children:[e.jsx("line",{x1:"82",y1:"46",x2:"104",y2:"46",stroke:"var(--accent)",strokeWidth:"2.5"}),e.jsx("text",{x:"110",y:"50",fill:"var(--text-main)",children:"π(x)"}),g&&e.jsxs(e.Fragment,{children:[e.jsx("line",{x1:"156",y1:"46",x2:"178",y2:"46",stroke:"var(--critical-line-stroke)",strokeWidth:"2.4"}),e.jsx("text",{x:"184",y:"50",fill:"var(--text-main)",children:"Li(x)"})]}),_&&e.jsxs(e.Fragment,{children:[e.jsx("line",{x1:"234",y1:"46",x2:"256",y2:"46",stroke:"var(--point-conj)",strokeWidth:"2",strokeDasharray:"4,3"}),e.jsx("text",{x:"262",y:"50",fill:"var(--text-sub)",children:"x / log x"})]})]}),e.jsx("text",{x:t.plotLeft,y:"238",fontSize:"13",fontWeight:"bold",fill:"var(--text-main)",children:"下段：誤差 Li(x) − π(x) と基準スケール √x の比較"}),e.jsx("line",{x1:t.plotLeft,y1:t.errBottomY,x2:t.plotRight,y2:t.errBottomY,stroke:"var(--border-subtle)",strokeWidth:"1",strokeDasharray:"3,3"}),e.jsx("line",{x1:t.plotLeft,y1:t.errZeroY,x2:t.plotRight,y2:t.errZeroY,stroke:"var(--text-sub)",strokeWidth:"1.2"}),e.jsx("line",{x1:t.plotLeft,y1:t.errTopY,x2:t.plotLeft,y2:t.errBottomY,stroke:"var(--text-sub)",strokeWidth:"1.2"}),e.jsx("line",{x1:t.plotLeft-4,y1:t.errTopY,x2:t.plotLeft,y2:t.errTopY,stroke:"var(--text-sub)",strokeWidth:"1.2"}),e.jsx("line",{x1:t.plotLeft-4,y1:t.errZeroY,x2:t.plotLeft,y2:t.errZeroY,stroke:"var(--text-sub)",strokeWidth:"1.2"}),e.jsx("line",{x1:t.plotLeft-4,y1:t.errBottomY,x2:t.plotLeft,y2:t.errBottomY,stroke:"var(--text-sub)",strokeWidth:"1.2"}),e.jsx("text",{x:t.plotLeft-8,y:t.errTopY,dy:"0.35em",textAnchor:"end",fontSize:"12",fill:"var(--text-sub)",children:t.errMax.toLocaleString("ja-JP")}),e.jsx("text",{x:t.plotLeft-8,y:t.errZeroY,dy:"0.35em",textAnchor:"end",fontSize:"12",fill:"var(--text-sub)",children:"0"}),e.jsx("text",{x:t.plotLeft-8,y:t.errBottomY,dy:"0.35em",textAnchor:"end",fontSize:"12",fill:"var(--text-sub)",children:`−${Math.abs(t.errMin).toLocaleString("ja-JP")}`}),n&&e.jsx("path",{d:t.sqrtPath,fill:"none",stroke:"var(--point-sym)",strokeWidth:"2",strokeDasharray:"6,4"}),e.jsx("path",{d:t.diffPath,fill:"none",stroke:"var(--accent)",strokeWidth:"2.2",strokeLinejoin:"round"}),e.jsxs("g",{fontSize:"12",children:[e.jsx("line",{x1:"82",y1:"266",x2:"104",y2:"266",stroke:"var(--accent)",strokeWidth:"2.3"}),e.jsx("text",{x:"110",y:"270",fill:"var(--text-main)",children:"Li(x) − π(x)"}),n&&e.jsxs(e.Fragment,{children:[e.jsx("line",{x1:"196",y1:"266",x2:"218",y2:"266",stroke:"var(--point-sym)",strokeWidth:"2",strokeDasharray:"5,3"}),e.jsx("text",{x:"224",y:"270",fill:"var(--text-sub)",children:"√x"})]})]}),e.jsx("text",{x:t.plotLeft,y:"392",fontSize:"12",fill:"var(--text-sub)",children:"x = 2"}),e.jsxs("text",{x:t.plotRight,y:"392",textAnchor:"end",fontSize:"12",fill:"var(--text-sub)",children:["X = ",x.toLocaleString("ja-JP")]})]})}),e.jsxs("div",{className:"barcode-bottom-grid",children:[e.jsxs("div",{className:"complex-control-card",children:[e.jsxs("div",{className:"complex-slider-row",children:[e.jsxs("label",{className:"complex-slider-label",htmlFor:"staircase-zoom-x",children:[e.jsxs("span",{children:["表示上限 ",e.jsx(a,{tex:"X"}),"（対数スケール）"]}),e.jsx("span",{className:"complex-mono",children:x.toLocaleString("ja-JP")})]}),e.jsx("input",{id:"staircase-zoom-x",className:"complex-slider",type:"range",min:ee,max:te,step:Le,value:f,onChange:o=>j(Number(o.target.value))})]}),e.jsx("div",{className:"complex-preset-row",children:fe.map(o=>e.jsx("button",{type:"button",className:"complex-preset-btn",onClick:()=>j(U(o)),children:o.toLocaleString("ja-JP")},o))}),e.jsxs("label",{className:"wb-checkbox-row",style:{marginTop:12},children:[e.jsx("input",{type:"checkbox",checked:g,onChange:o=>h(o.target.checked)}),e.jsxs("span",{children:["対数積分 ",e.jsx(a,{tex:"\\operatorname{Li}(x)"}),"（橙実線）を表示"]})]}),e.jsxs("label",{className:"wb-checkbox-row",children:[e.jsx("input",{type:"checkbox",checked:_,onChange:o=>i(o.target.checked)}),e.jsxs("span",{children:["粗い近似 ",e.jsx(a,{tex:"x/\\log x"}),"（灰破線）を表示"]})]}),e.jsxs("label",{className:"wb-checkbox-row",children:[e.jsx("input",{type:"checkbox",checked:n,onChange:o=>T(o.target.checked)}),e.jsxs("span",{children:["平方根スケール ",e.jsx(a,{tex:"\\sqrt{x}"}),"（緑破線）を比較表示"]})]})]}),e.jsx("div",{className:"complex-control-card",children:e.jsxs("table",{className:"complex-readout-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsxs("th",{children:[e.jsx(a,{tex:`X = ${x.toLocaleString("en-US")}`})," での値"]}),e.jsx("th",{children:"計算結果"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsx(a,{tex:"\\pi(X)"}),"（実際の素数個数）"]}),e.jsx("td",{className:"complex-mono",children:t.endPi.toLocaleString("ja-JP")})]}),e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsx(a,{tex:"\\operatorname{Li}(X)"}),"（対数積分）"]}),e.jsx("td",{className:"complex-mono",children:t.endLi.toFixed(2)})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx(a,{tex:"X/\\log X"})}),e.jsx("td",{className:"complex-mono",children:t.endXLog.toFixed(2)})]}),e.jsxs("tr",{children:[e.jsxs("td",{children:["誤差 ",e.jsx(a,{tex:"\\operatorname{Li}(X)-\\pi(X)"})," vs"," ",e.jsx(a,{tex:"\\sqrt{X}"})]}),e.jsxs("td",{className:"complex-mono",children:[(t.endLi-t.endPi).toFixed(2)," / √X ≈ ",t.endSqrt.toFixed(2)]})]})]})]})})]}),e.jsxs("p",{className:"complex-lab-disclaimer",children:["※ 数値計算は直感を得るための実験であり、証明ではありません（本図のオフセット付き"," ",e.jsx(a,{tex:"\\operatorname{Li}(x)"})," は小さな ",e.jsx(a,{tex:"x = 2, 3, 4, 5, 7"})," では"," ",e.jsx(a,{tex:"\\operatorname{Li}(x) < \\pi(x)"})," となる一方、",e.jsx(a,{tex:"x = 6"})," では"," ",e.jsx(a,{tex:"\\operatorname{Li}(6) > \\pi(6)"})," と逆転し、",e.jsx(a,{tex:"x \\ge 8"})," ","はこの図の範囲内で常に ",e.jsx(a,{tex:"\\operatorname{Li}(x) > \\pi(x)"})," ","です。この序盤の逆転は十分先のリトルウッドの定理とは別で、はるか巨大な"," ",e.jsx(a,{tex:"x"})," ではリトルウッドの定理により"," ",e.jsx(a,{tex:"\\operatorname{Li}(x) < \\pi(x)"}),"、さらに主値積分"," ",e.jsx(a,{tex:"\\operatorname{li}(x)"})," でも ",e.jsx(a,{tex:"\\operatorname{li}(x) < \\pi(x)"})," ","となる場所が無限回現れます）。"]})]})}const ke=`# 第<!--chnum:preface-->1<!--/chnum-->章 なぜ数学者は素数に惹かれるのか

$1, 2, 3, 4, 5, \\dots$と続く自然数は、私たちが最も慣れ親しんできた数である。足し算の視点に立てば、$1$を次々に足していくだけで自然数は順番に作られる。一方、掛け算の視点に立つと、$6 = 2 \\times 3$や$12 = 2 \\times 2 \\times 3$のように、数をそれ以上細かく割れない素数へと分解できる。つまり$2$以上のすべての自然数は、素数という基本部品から組み立てられている。

数の性質を深く知りたいと願う数学者にとって、その基本部品である素数の性質をまず解き明かしたくなるのは当然だろう。とりわけ、素数の現れ方に明快な規則が見つかれば、数の世界の見通しが一気に開けるのだから、これほど嬉しいことはない。ところが実際には、古代ギリシアで素数の探求が始まってから2000年以上経った今も、多項式のように簡潔な式で素数だけを順番に生み出したり、実質的な素数判定の手間なしに次の素数が**いつ、どこに現れるのか**を直接計算したりできる実用的な公式は知られていないのである。

だからといって、素数はただ無秩序に散らばっているわけではない。個々の素数がいつ現れるかは捉えがたいのに、「ある数までに素数が何個現れたか」を数え、何万、何億というスケールで遠目から眺めると、その増え方はまるで精密な設計図に従うかのように1本の滑らかな曲線にピタリと寄り添う。近くでは気まぐれに見えるのに、遠くでは驚くほど美しい秩序が浮かび上がる。この「ミクロのカオスとマクロの秩序」が数学者を惹きつけてやまない素数の魅力であり、その秘密を解く鍵が**リーマンゼータ関数**（Riemann zeta function）である。そして、1859年に**ベルンハルト・リーマン**（Bernhard Riemann）が短い論文（[\`[Rie1859]\`](../references/bibliography.md#bib-rie1859)）の中でこの関数の零点（値が$0$になる点）の位置について記し、後に素数分布における誤差の限界を定める主張と同値であることが分かった命題こそが、**リーマン予想**（Riemann hypothesis）にほかならない。

167年にわたり数学界最大の難問であり続けたこの予想は、2026年11月、**レヴェント・アルポゲ**（Levent Alpöge）らによる形式証明の公開（[\`[Alp26]\`](../references/bibliography.md#bib-alp26)）と計算機による検証の完了によって歴史的な転換点を迎えた。もっとも、計算機による検証の完了は学術誌での査読やクレイ数学研究所（CMI）によるミレニアム懸賞問題の正式認定とは別の段階にあり（[\`[CMI26]\`](../references/bibliography.md#bib-cmi26)）、現在も人間が読める形への書き直しと数学的検証が進められている。

本書は大学初年次の微積分・線形代数・集合と位相だけを出発点とし、複素解析やフーリエ解析から代数体・テータ級数に至る骨格の道具はそのつど基礎から組み立てて一行ずつ自分の手で追えるようにする。一方で、後半に専門的な外部定理や形式証明済みの補助定理を文献から借りる箇所では、出典・仮定・適用範囲を本文中で明示し、自力で示した部分との境目を曖昧にしない。1859年のリーマン原論文の読解から、2026年の証明の核心と形式検証の意味まで、一歩ずつ辿っていく。

---

<a id="sec-1-1"></a>
## §1.1 数の「原子」と無限性——ユークリッドの証明を味わい直す

まずは素数という言葉と、素数を数えるための最も基本的な道具を厳密に定めよう。

<a id="def-1-1"></a>
> **定義 1.1（素数・合成数・素数計数関数）**
> $2$以上の自然数$p \\in \\mathbb{N}$が、$1$と$p$自身以外に正の約数を持たないとき、$p$を**素数**（prime number）という。$2$以上の自然数で素数でないものを**合成数**（composite number）という。なお、$1$は素数にも合成数にも含めない<!--mn:mn-1-1-->。
>
> ::: margin mn-1-1 | 定義の背景 | $1$は素数にも合成数にも含めない
> もし$1$を素数に入れてしまうと、$6 = 2 \\times 3 = 1 \\times 2 \\times 3 = 1^2 \\times 2 \\times 3$のように分解の仕方が無限通りになり、「素因数分解の一意性」が壊れてしまいます。
>
> 素数とは「掛け算の単位元$1$を除いた最小の原子ブロック」と定めるのが現代の約束です。
> :::
>
> 素数全体の集合を$\\mathcal{P} = \\{2, 3, 5, 7, 11, 13, \\dots\\}$と書き、実数$x \\ge 0$に対して$x$以下の素数の個数を**素数計数関数**（prime-counting function）$\\pi(x)$と定義する：
>
> $$
> \\pi(x) := \\sum_{\\substack{p \\in \\mathcal{P} \\\\ p \\le x}} 1.
> $$

たとえば$\\pi(1) = 0$、$\\pi(2) = 1$、$\\pi(10) = 4$（$2, 3, 5, 7$の4個）である。$x$が素数をまたぐたびに値が$1$だけ跳び、それ以外の区間では平らな水平線を描くため、$\\pi(x)$は典型的な**階段関数**（step function）になる。

素数はすべての自然数を掛け算で組み立てる「化学における原子」のような存在である。では、この「原子」の種類は有限個しか存在しないのだろうか、それとも無限にあるのだろうか。古代ギリシアの**ユークリッド**（Euclid）が『原論』（[\`[Euc]\`](../references/bibliography.md#bib-euclid)）の中で与えた有名な証明を、今のうちに最小限の仮定だけで完璧に確認しておこう。

<a id="lem-1-1"></a>
> **補題 1.1（素因数の存在）**
> $2$以上のすべての自然数$n \\in \\mathbb{N}$は、少なくとも$1$つの素数$p \\in \\mathcal{P}$で割り切れる。

**証明.** $n \\ge 2$とする。$n$の$2$以上の正の約数全体の集合を

$$
D_n := \\{d \\in \\mathbb{N} : d \\ge 2 \\text{ かつ } d \\mid n\\}
$$

とおく。$n$自身が$n \\ge 2$かつ$n \\mid n$を満たすので$D_n$は空でない。したがって自然数の整列性<!--mn:mn-1-2-->により、$D_n$の最小元$p = \\min D_n$がとれる。

::: margin mn-1-2 | 基礎原理と記号 | 自然数の整列性
自然数全体の集合$\\mathbb{N} = \\{1, 2, 3, \\dots\\}$の空でない任意の部分集合には必ず最小の元が存在する、という基本原理（数学的帰納法と同値）です。

また式中の$d \\mid n$は「$n = dk$となる整数$k$が存在する（$d$が$n$を割り切る）」ことを表します。$a \\mid p$かつ$p \\mid n$なら積の結合法則より$a \\mid n$が成り立ち、次の定理 1.1 で使う「$q$が$2$つの整数$u, v$を割り切るなら差$u - v$も割り切る」ことも、$u = qk,\\ v = ql$（$k, l$は整数）から$u - v = q(k - l)$とくくれるため従います。
:::

もし$p$が合成数であれば、$1 < a < p$かつ$a \\mid p$を満たす自然数$a$が存在する。このとき$a \\mid p$かつ$p \\mid n$から$a \\mid n$が成り立つため$a \\in D_n$となるが、これは$p$が$D_n$の最小元であることに矛盾する。よって$p$は素数であり、$p \\mid n$を満たす。$\\blacksquare$

ここではまだ素因数分解の一意性すら使っていない<!--mn:mn-1-3-->が、この補題だけで素数の無限性が直ちに証明できる。

::: margin mn-1-3 | 論理構造 | まだ素因数分解の一意性すら使っていない
補題 1.1 で示したのは「どんな$n \\ge 2$にも**少なくとも1つ**素因数が存在すること」だけです。

分解が順番を除いてただ1通りに決まること（算術の基本定理）は<!--ch:arithmetic-abel-->[第2章](./ch02-arithmetic-and-abel-summation.md)<!--/ch-->でユークリッドの補題から証明しますが、ユークリッドの定理自体はそれよりずっと弱い仮定だけで完結します。
:::

<a id="thm-1-1"></a>
> **定理 1.1（ユークリッドの定理）**
> 素数は無数に存在する。すなわち、素数からなる任意の有限集合$S \\subseteq \\mathcal{P}$に対しても、$S$に含まれない新たな素数が必ず存在する。

**証明.** $S = \\varnothing$のときは、素数$2 \\in \\mathcal{P}$をとれば$2 \\notin S$を満たす。以下、$S \\ne \\varnothing$とし、その要素を$S = \\{p_1, p_2, \\dots, p_k\\}\\ (k \\ge 1)$とおく。それらの積に$1$を加えた自然数

$$
N := p_1 p_2 \\cdots p_k + 1
$$

を考える。$k \\ge 1$かつ$p_1 \\ge 2$より$N \\ge 3$であるから、<!--ref:preface#lem-1-1|補題 {n}.1-->[補題 1.1](#lem-1-1)<!--/ref-->により$N$を割り切る素数$q \\in \\mathcal{P}$が少なくとも$1$つ存在する。

もし$q \\in \\{p_1, \\dots, p_k\\}$であったとすると、$q$は積$p_1 p_2 \\cdots p_k$を割り切る。さらに$q \\mid N$でもあるから、差

$$
N - p_1 p_2 \\cdots p_k = 1
$$

も$q$で割り切れなければならない。しかし$q \\ge 2$なる素数$q$が$1$を割り切ることは不可能である。したがって$q \\notin \\{p_1, \\dots, p_k\\}$であり、$S$の外に新しい素数$q$が見つかった。これは任意の有限集合$S$が$\\mathcal{P}$全体と一致し得ないことを意味する。$\\blacksquare$

ここで一つだけ落とし穴に注意しよう。上の証明で構成した$N = p_1\\cdots p_k + 1$そのものが常に素数になるとは限らない<!--mn:mn-1-4-->。実際、最初の6個の素数で作ると

::: margin mn-1-4 | 計算例 | $N = p_1\\cdots p_k + 1$そのものが常に素数になるとは限らない
最初の5個の素数までは$3,\\ 7,\\ 31,\\ 211,\\ 2311$といずれも素数になるため誤解しがちですが、$k = 6$で初めて$30031 = 59 \\times 509$と割れ、以降も合成数が頻繁に現れます。

それでも「$N$を割り切る新しい素因数$q$が元のリストの外に見つかる」という論法にはまったく傷が付きません。
:::

$$
2 \\cdot 3 \\cdot 5 \\cdot 7 \\cdot 11 \\cdot 13 + 1 = 30031 = 59 \\times 509
$$

となり、合成数であることが分かる。しかし、$59$や$509$のように「$N$を割り切る新しい素数$q$が必ず元のリストの外に見つかる」ことだけは確実に保証されているのである。

::: tip ここを覚えておこう（後の章への伏線）：「足し算」と「掛け算」の断絶
ユークリッドの証明の最大のポイントは、素数たちの積$p_1\\cdots p_k$（掛け算の世界）に**たった$+1$（足し算）をした瞬間に、それまで持っていた素因数の情報がすべてリセットされる**点にあります。数学的に言えば、$p_1\\cdots p_k + 1$は元の積と互いに素になり、元のリストのどの素数でも割り切れなくなるのです。

整数論が難しい理由は、まさにこの**「足し算（数の並び・間隔）」と「掛け算（素因数分解）」の仲の悪さ**に集約されます。この断絶を1本の等号で結び直す翻訳機が<!--ch:zeta-euler-->[第4章](./ch04-zeta-and-euler-product.md)<!--/ch-->の**オイラー積**であり、掛け算のスケール移動を足し算の平行移動へ変えるレンズが<!--ch:mellin-->[第22章](./ch22-mellin-transform-and-smoothing.md)<!--/ch-->の**対数スケールとフーリエ・メリン変換**です。さらに<!--ch:number-fields..theta-lifts-->[第52章](./ch52-number-fields-and-inert-primes.md)〜[第73章](./ch73-chained-theta-lifts-and-second-moment.md)<!--/ch-->では、単純な整数$\\mathbb{Z}$の代わりに虚二次体・円分体の格子を使うことで、素数の情報を「割り切れるという性質（可除性）」として取り出します。この「足し算と掛け算の翻訳」が本書全体の基本リズムになります。
:::

---

<a id="sec-1-2"></a>
## §1.2 ミクロのカオスとマクロの秩序——「数える」から「誤差を見る」へ

素数が無限にあることは分かった。では、素数は数直線の上でどのように並んでいるのだろうか。

小さな数を見てみると、$(3,5)$、$(5,7)$、$(11,13)$、$(17,19)$、$(29,31)$、$(41,43)$のように差が$2$しか離れていない**双子素数**（twin primes）が頻繁に顔を出す。差が$2$の素数の組が無限に存在するかという**双子素数予想**（twin prime conjecture）は、現代でも未解決の難問である（なぜ素数の総数を数える評価だけでは隣り合う素数の組の無限性に届かないのかは、最後の<!--ch:epilogue-->[終章](./ch90-beyond-riemann-hypothesis.md)<!--/ch-->で改めて見極める）。

その一方で、連続する合成数ばかりが並んで素数が1つも現れない区間である**素数砂漠**（prime desert）を、好きなだけ長く作り出すこともできる。これはユークリッドの定理と同じくらい初等的に証明できる事実である。

<a id="prop-1-1"></a>
> **命題 1.1（任意に長い素数砂漠の存在）**
> 任意の自然数$N \\in \\mathbb{N}$に対して、連続する$N$個の合成数からなる区間が存在する。

**証明.** 与えられた$N \\in \\mathbb{N}$に対して、階乗$(N+1)!$を用い、次の$N$個の連続する整数を考える：

$$
(N+1)! + 2,\\quad (N+1)! + 3,\\quad \\dots,\\quad (N+1)! + (N+1).
$$

各$k \\in \\{2, 3, \\dots, N+1\\}$について、$k$は積$(N+1)! = 1 \\cdot 2 \\cdots k \\cdots (N+1)$の因子の$1$つであるから$k \\mid (N+1)!$であり、したがって$k \\mid \\bigl((N+1)! + k\\bigr)$が成り立つ。しかも$2 \\le k < (N+1)! + k$であるから、この数は$1$と自分自身以外の約数$k$を持つ。ゆえに列の$N$個の数はすべて合成数である。$\\blacksquare$

<a id="fig-01-02"></a>
::: figure fig-01-02 対話型図解 1.1：素数砂漠と双子素数の分布バーコード
数直線上の長さ$200$の窓区間を動かし、双子素数の密集と連続する合成数（素数砂漠）、および平均素数間隔$\\log x$との対比を観察する。上部のボタンで$10$万以下の最長区間へ移動し、連続する合成数の個数と両側の素数間隔の違いも確かめられる。
:::

このように、ミクロ（局所的）に見ると素数の出現間隔は$2$に縮まったり任意の長さに広がったりと、法則のかけらもないように見える。ところが、$x$をどんどん大きくして$\\pi(x)$を遠目から眺めると、驚くべき秩序が姿を現す。

18世紀末、**カール・フリードリヒ・ガウス**（Carl Friedrich Gauss）は素数表の観察から「$x$のあたりにおける素数の平均密度はおおよそ$\\frac{1}{\\log x}$である」ことを見抜いた。ほぼ同時期に**アドリアン＝マリ・ルジャンドル**（Adrien-Marie Legendre）も、1798年の著書初版で$\\frac{x}{A\\log x + B}$型、1808年の第2版で$\\frac{x}{\\log x - 1.08366}$という経験式を提案している（[\`[Leg1798]\`](../references/bibliography.md#bib-legendre)）。なお、本書で$\\log$はすべて自然対数を表す。そしてガウスは、場所$t$における素数の密度が$\\frac{1}{\\log t}$であるならば、素数の総数は単に$\\frac{x}{\\log x}$とするよりも、密度$\\frac{1}{\\log t}$を積み上げた**積分**で近似すべきだと考えたのである。そこで次の関数を定義しよう。

<a id="def-1-2"></a>
> **定義 1.2（オフセット付き対数積分）**
> 実数$x \\ge 2$に対して、$2$から$x$までの定積分
>
> $$
> \\operatorname{Li}(x) := \\int_2^x \\frac{dt}{\\log t}
> $$
>
> を**オフセット付き対数積分**（offset logarithmic integral）、または単に**対数積分**（logarithmic integral）という。

![関数 y = 1 / log t のグラフと t = 2 から始まる積分区間](./figures/ch01-log-integral.svg)

積分の下端を$0$や$1$ではなく**$2$から始める理由**は、上のグラフを見れば一目で分かる。$t = 1$では$\\log 1 = 0$となって$\\frac{1}{\\log t}$が$\\pm\\infty$へ発散し、$t > 1$で$\\frac{1}{\\log t} \\ge \\frac{1}{t-1}$となるため区間$(1, 2]$の面積すら無限大に発散してしまう<!--mn:mn-1-5-->。一方、最小の素数である$t = 2$から始めれば特異点を避けられ<!--mn:mn-1-6-->、区間$[2, x]$上の滑らかな面積としてそのまま定積分が確定する。

::: margin mn-1-5 | 不等式と発散の確認 | $t > 1$で$\\frac{1}{\\log t} \\ge \\frac{1}{t-1}$となるため区間$(1, 2]$の面積すら無限大に発散してしまう
関数$f(t) = t - 1 - \\log t$は$f(1) = 0$かつ$f'(t) = 1 - \\frac{1}{t} > 0\\ (t > 1)$より、$0 < \\log t < t - 1$を満たします。

したがって$\\int_{1+\\varepsilon}^{2} \\frac{dt}{\\log t} > \\int_{1+\\varepsilon}^{2} \\frac{dt}{t-1} = -\\log\\varepsilon \\xrightarrow{\\varepsilon \\to +0} +\\infty$となり、面積が発散します。
:::

::: margin mn-1-6 | 記号の整理 | 最小の素数である$t = 2$から始めれば特異点を避けられ
解析的整数論では、特異点$t = 1$の前後を幅$\\varepsilon > 0$で対称に除いて極限をとる**コーシーの主値**（Cauchy principal value）により、$x > 1$に対して

$$
\\operatorname{li}(x) := \\lim_{\\varepsilon \\to +0}\\left(\\int_0^{1-\\varepsilon}\\frac{dt}{\\log t} + \\int_{1+\\varepsilon}^x \\frac{dt}{\\log t}\\right)
$$

と定める狭義の対数積分も標準的に用いられます。

定数$\\operatorname{li}(2) \\approx 1.04516$を用いると、すべての$x \\ge 2$で$\\operatorname{Li}(x) = \\operatorname{li}(x) - \\operatorname{li}(2)$が成り立ちます。本書の数値比較表では特異点を含まない定積分$\\operatorname{Li}(x)$を用いますが、後述するスキューズ数の問題（$x \\ge 2$における最初の逆転位置）や<!--ch:riemann-prime-formula-->[第29章](./ch29-riemann-explicit-formula-and-gram-series.md)<!--/ch-->のリーマン原論文の近似式$R(x)$では主値積分$\\operatorname{li}(x)$を明確に区別して用います。
:::

実際に素数の個数$\\pi(x)$と、より粗い近似$\\frac{x}{\\log x}$、およびガウスが考えたオフセット付き対数積分$\\operatorname{Li}(x)$の値を$x = 10^1$から$10^8$まで計算して並べると、次のようになる（小数点以下第3位を四捨五入した数値確認）。

<a id="table-1-1"></a>

| $x$ | $\\pi(x)$（実際の素数個数） | $x/\\log x$ | $\\operatorname{Li}(x)$ | 誤差$\\operatorname{Li}(x)-\\pi(x)$ | 参考：$\\sqrt{x}$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $10^1$ | $4$ | $4.34$ | $5.12$ | $1.12$ | $3.16$ |
| $10^2$ | $25$ | $21.71$ | $29.08$ | $4.08$ | $10.00$ |
| $10^3$ | $168$ | $144.76$ | $176.56$ | $8.56$ | $31.62$ |
| $10^4$ | $1229$ | $1085.74$ | $1245.09$ | $16.09$ | $100.00$ |
| $10^5$ | $9592$ | $8685.89$ | $9628.76$ | $36.76$ | $316.23$ |
| $10^6$ | $78498$ | $72382.41$ | $78626.50$ | $128.50$ | $1000.00$ |
| $10^7$ | $664579$ | $620420.69$ | $664917.36$ | $338.36$ | $3162.28$ |
| $10^8$ | $5761455$ | $5428681.02$ | $5762208.33$ | $753.33$ | $10000.00$ |

この表には、思わず息を呑むような2つの事実が隠れている。

1つ目は**桁を上げたときに現れるオフセット付き$\\operatorname{Li}(x)$の精度**である。どの範囲でも常に一方が他方より近いわけではなく、たとえば$x = 10^2 = 100$の行では、実際の素数の個数$\\pi(100) = 25$（<!--ex:preface#exr-1-1|問題 {n}.1-->[問題 1.1](../exercises/ex01.md#exr-1-1)<!--/ex-->で$100$以下の素数を書き出して確かめる）との差の大きさは$100/\\log 100 \\approx 21.71$が約$3.29$、$\\operatorname{Li}(100) \\approx 29.08$が約$4.08$であり、むしろ$\\frac{x}{\\log x}$の方が近い。ところが$1$億（$10^8$）まで広げると状況は逆転し、素数$5,761,455$個に対して$\\frac{x}{\\log x}$が約$33$万個もずれる一方、オフセット付き$\\operatorname{Li}(x)$とのズレはわずか**$753$個**（相対誤差$0.013\\%$程度）に収まる。

ここで一度立ち止まって、**「比が$1$に近づくこと」と「差が小さいこと」は全く別の問題である**ことを小さな計算で確かめておこう。たとえば$x$に対して$x + x^{3/4}$を比べると、比は$\\frac{x + x^{3/4}}{x} = 1 + x^{-1/4}$となり、$x \\to \\infty$で確かに$1$に近づく。ところが両者の差$(x + x^{3/4}) - x = x^{3/4}$を$\\sqrt{x}\\log x = x^{1/2}\\log x$で割ると、$\\frac{x^{1/4}}{\\log x} \\to +\\infty$となってしまい、差は$\\sqrt{x}\\log x$よりはるかに大きく膨らむ（たとえば$x = 10^8$で$x^{3/4} = 10^6$を比べると、$\\sqrt{x} = 10^4$だけとの比は$100$であるのに対し、$\\sqrt{x}\\log x \\approx 1.84 \\times 10^5$との比は約$5.43$であり、桁を上げるとこの比も限りなく大きくなる）。したがって以後の探求では、**「比$\\pi(x)/\\operatorname{Li}(x)$は$1$に近づくか」**と**「差$\\pi(x) - \\operatorname{Li}(x)$はどこまで大きくなれるか」**という$2$つの異なる問いを切り分けて進める必要がある。

2つ目は**誤差と$\\sqrt{x}$の比較**である。表の$10^1 \\le x \\le 10^8$のどの行を見ても、誤差$\\lvert\\operatorname{Li}(x)-\\pi(x)\\rvert$は$\\sqrt{x}$より小さく収まっている。なぜここに平方根の指数$\\frac{1}{2}$が現れるのか、まずは確率$p \\in (0, 1)$で当たり（値$1$）、確率$1 - p$で外れ（値$0$）となる$0/1$のくじ$X \\in \\{0, 1\\}$を$1$回引く計算から確かめよう。各値にその確率を掛けて足した平均（**期待値**）は$\\mathbb{E}[X] := 1 \\cdot p + 0 \\cdot (1 - p) = p$である。平均$p$からのずれ$X - p$は、そのまま平均すると$(1 - p)p + (0 - p)(1 - p) = 0$と正負が打ち消し合うため、ずれの二乗$(X - p)^2$の平均（**分散**）を計算すると

$$
\\begin{aligned}
\\operatorname{Var}(X) &:= \\mathbb{E}\\bigl[(X - p)^2\\bigr] \\\\
&= (1 - p)^2 p + (0 - p)^2 (1 - p) \\\\
&= p(1 - p)\\bigl((1 - p) + p\\bigr) = p(1 - p)
\\end{aligned}
$$

となる。

次に、有限個（$N$個）のくじ$X_1, \\dots, X_N \\in \\{0, 1\\}$（各$X_n$の当たり確率を$p_n \\in (0, 1)$とする）を足し合わせた有限和$S := \\sum_{n=1}^N X_n$を考えると、期待値は$\\mathbb{E}[S] = \\sum_{n=1}^N p_n$である。さらに異なる番号$m \\ne n$のくじが**独立**（どの結果の組も同時に起こる確率がそれぞれの確率の積になること）であれば、ずれの積$(X_m - p_m)(X_n - p_n)$の平均は$0$となって交差項が消えるため、$(S - \\mathbb{E}[S])^2$の平均は各回の分散の和$\\operatorname{Var}(S) = \\sum_{n=1}^N p_n(1 - p_n)$になる。分散は「個数の二乗」の尺度になっているため、元の個数と同じ尺度で典型的なずれの大きさ（**標準偏差**）を測るには平方根$\\sigma := \\sqrt{\\operatorname{Var}(S)}$をとる。これが独立な足し算の揺らぎに平方根が現れる理由である。

この計算を、1936年に**ハラルド・クラメール**（Harald Cramér）が導入したランダム模型（[\`[Cra36]\`](../references/bibliography.md#bib-cra36)）にならい、$x$以下の各整数$n \\ge 3$が独立に確率$p_n = \\frac{1}{\\log n} \\in (0, 1)$で選ばれる有限和$S(x) := 1 + \\sum_{3 \\le n \\le x} X_n$（$\\frac{1}{\\log 2} > 1$のため$n = 2$は確定値$1$とする）に当てはめてみよう。期待値$\\mathbb{E}[S(x)] = 1 + \\sum_{3 \\le n \\le x} \\frac{1}{\\log n}$は$\\operatorname{Li}(x)$との差が$x$によらない定数の範囲に収まり（有界な項を$O(1)$と書く）、$x \\to \\infty$で$\\frac{x}{\\log x}$との比が$1$に近づく（これを$\\mathbb{E}[S(x)] \\sim \\frac{x}{\\log x}$と書く）。一方、分散$\\operatorname{Var}(S(x)) = \\sum_{3 \\le n \\le x} p_n(1 - p_n)$では$p_n \\to 0$より$\\sum_{3 \\le n \\le x} p_n^2$の割合が消えるため、平方根をとった標準偏差は$\\sqrt{x / \\log x}$との比が$1$に近づき、$\\sigma(x) \\sim \\sqrt{x / \\log x}$となる<!--mn:mn-1-7-->。

::: margin mn-1-7 | 確率モデルの計算と注意 | 平方根をとった標準偏差は$\\sqrt{x / \\log x}$との比が$1$に近づき、$\\sigma(x) \\sim \\sqrt{x / \\log x}$となる
ここでは初期値の約束として$X_2 := 1$（確率$1$、分散$0$；原典の初期項の置き方とは定数差のみで比の極限は変わりません）とし、各整数$n \\ge 3$に対して$\\log n \\ge \\log 3 > 1$より$0 < p_n := \\frac{1}{\\log n} < 1$の確率で$1$、確率$1 - p_n$で$0$をとる独立なくじ$X_n \\in \\{0, 1\\}$を考え、和$S(x) := 1 + \\sum_{3 \\le n \\le x} X_n$をおきます。なお$m \\ne n$のとき、$4$通りの組$(a, b) \\in \\{0, 1\\}^2$の同時確率がそれぞれの確率の積に分かれるため、中心化した積の平均は$\\bigl((1 - p_m)p_m + (-p_m)(1 - p_m)\\bigr)\\bigl((1 - p_n)p_n + (-p_n)(1 - p_n)\\bigr) = 0 \\cdot 0 = 0$と確かに消えます。

和の平均は$\\mathbb{E}[S(x)] = 1 + \\sum_{3 \\le n \\le x} \\frac{1}{\\log n}$です。$t \\mapsto \\frac{1}{\\log t}$は$t \\ge 2$で正かつ単調減少なので、$x \\ge 3$に対して各整数$n \\ge 3$での面積比較$\\int_n^{n+1}\\frac{dt}{\\log t} \\le \\frac{1}{\\log n} \\le \\int_{n-1}^n\\frac{dt}{\\log t}$を$3 \\le n \\le \\lfloor x\\rfloor$で足し合わせると、$\\operatorname{Li}(x) - \\int_2^3\\frac{dt}{\\log t} \\le \\sum_{3 \\le n \\le x}\\frac{1}{\\log n} \\le \\operatorname{Li}(x)$となります。したがって$1 - \\int_2^3\\frac{dt}{\\log t} \\le \\mathbb{E}[S(x)] - \\operatorname{Li}(x) \\le 1$と差は定数の範囲に収まり（$\\mathbb{E}[S(x)] = \\operatorname{Li}(x) + O(1)$）、$\\operatorname{Li}(x)$と$\\frac{x}{\\log x}$の比が$1$に収束すること（<!--ex:preface#exr-1-5|問題 {n}.5-->[問題 1.5](../exercises/ex01.md#exr-1-5)<!--/ex-->の解答末尾）から$\\mathbb{E}[S(x)] \\sim \\frac{x}{\\log x}$が得られます。

また分散は$\\operatorname{Var}(S(x)) = \\sum_{3 \\le n \\le x} p_n(1 - p_n) = \\sum_{3 \\le n \\le x} p_n - \\sum_{3 \\le n \\le x} p_n^2$です。任意の$\\varepsilon > 0$に対し、$p_n = \\frac{1}{\\log n} \\to 0$より$n > M$で$p_n < \\varepsilon$となる整数$M \\ge 3$をとって和を$n \\le M$と$M < n \\le x$に分けると、$0 \\le \\sum_{3 \\le n \\le x} p_n^2 \\le \\sum_{3 \\le n \\le M} p_n^2 + \\varepsilon\\sum_{3 \\le n \\le x} p_n$となります。右辺第1項は定数で$\\sum_{3 \\le n \\le x} p_n \\to \\infty$（$x \\to \\infty$）なので、$\\sum_{3 \\le n \\le x} p_n$で割った比は$x \\to \\infty$で$0$に収束します。ゆえに$\\operatorname{Var}(S(x))$を$\\sum_{3 \\le n \\le x} p_n$で割った比は$1$に収束し、$\\operatorname{Var}(S(x)) \\sim \\sum_{3 \\le n \\le x} p_n \\sim \\frac{x}{\\log x}$、したがって標準偏差$\\sigma(x) := \\sqrt{\\operatorname{Var}(S(x))} \\sim \\sqrt{x / \\log x}$が導かれます。

もっとも、実際の素数には「$2$より大きい偶数は素数でない」「$3$より大きい$3$の倍数は素数でない」といった決定論的な相関があるため、確率模型の直感と素数自身の数学的定理は厳格に区別する必要があります。
:::

$\\sqrt{x / \\log x}$と$\\sqrt{x}$は対数因子の分だけ大きさが異なるが、対数因子を除いて$x$のべき乗の指数に注目すると$\\frac{1}{2}$が現れる。もちろん実際の素数はくじ引きで決まるわけではなく、この確率模型はあくまで発見的な直感にすぎないが、決定論的な素数の世界でも誤差の上界が対数因子を除いて$x^{1/2}$のスケール以下に抑えられることを主張するのが、後述するリーマン予想なのである。

ただし注意しよう。上の表のような数値実験は私たちの直感を導く大切な道標ではあるが、**数学の証明の代わりには一切ならない**。どれほど巨大な一例や有限区間を確かめても、その先の数で振る舞いが覆る可能性は否定できないからである。実際、本書のオフセット付き対数積分$\\operatorname{Li}(x) = \\int_2^x \\frac{dt}{\\log t}$では、小さな$x = 2, 3, 5, 7$において$\\pi(x) > \\operatorname{Li}(x)$（たとえば$\\pi(2) = 1 > 0 = \\operatorname{Li}(2)$）となったあと、$x \\ge 8$からは表の$10^8$に至るまで一貫して$\\pi(x) < \\operatorname{Li}(x)$が続く。さらにコーシーの主値による対数積分$\\operatorname{li}(x) = \\operatorname{Li}(x) + \\operatorname{li}(2)$（$\\operatorname{li}(2) \\approx 1.04516$）で比較すると、$x = 2$の時点から$\\pi(2) = 1 < \\operatorname{li}(2)$であり、$2 \\le x \\le 10^{19}$のすべての実数$x$で例外なく$\\pi(x) < \\operatorname{li}(x)$が成り立つことが証明されている（[\`[But18]\`](../references/bibliography.md#bib-but18)）。それにもかかわらず、1914年に**ジョン・エデンサー・リトルウッド**（J. E. Littlewood）は、$x \\to \\infty$において差$\\pi(x) - \\operatorname{li}(x)$と$\\pi(x) - \\operatorname{Li}(x)$の符号がいずれも無限回逆転する<!--mn:mn-1-8-->ことを証明の概略とともに発表した（[\`[Lit1914]\`](../references/bibliography.md#bib-lit1914)）。これが**リトルウッドの定理**であり、有限のデータだけを見て不等式を信じることの危うさを素数の世界は鮮烈に突きつける。

::: margin mn-1-8 | 数値実験の戒めとスキューズ数 | 差$\\pi(x) - \\operatorname{li}(x)$と$\\pi(x) - \\operatorname{Li}(x)$の符号がいずれも無限回逆転する
リトルウッド（[\`[Lit1914]\`](../references/bibliography.md#bib-lit1914)）は、ある定数$c > 0$が存在して、$\\pi(x) - \\operatorname{li}(x) > c\\frac{\\sqrt{x}}{\\log x}\\log\\log\\log x$となる任意に大きな$x$と、$\\pi(x) - \\operatorname{li}(x) < -c\\frac{\\sqrt{x}}{\\log x}\\log\\log\\log x$となる任意に大きな$x$がともに存在することを発表しました。振幅$\\frac{\\sqrt{x}}{\\log x}\\log\\log\\log x$は$x \\to \\infty$で$+\\infty$へ発散するため、定数$\\operatorname{li}(x) - \\operatorname{Li}(x) = \\operatorname{li}(2) \\approx 1.04516$の差は十分大きな$x$での符号逆転に影響せず、$\\pi(x) - \\operatorname{Li}(x)$も無限回符号を変えます。

一方、「$x \\ge 2$で初めて逆転が起きる場所」（**スキューズ数**）を議論する際は主値積分$\\operatorname{li}(x)$を用います（オフセット付きの$\\operatorname{Li}(x)$では$\\operatorname{Li}(2) = 0 < 1 = \\pi(2)$となり、$x = 2$ですでに$\\pi(x) > \\operatorname{Li}(x)$が成り立つためです）。主値積分$\\operatorname{li}(x)$については、$2 \\le x \\le 10^{19}$の全範囲で$\\pi(x) < \\operatorname{li}(x)$が厳密に検証されている一方（Büthe [\`[But18]\`](../references/bibliography.md#bib-but18)）、初めて$\\pi(x) > \\operatorname{li}(x)$となる$x \\ge 2$に対して無条件に証明されている上界は$e^{727.9513\\dots} \\approx 1.397 \\times 10^{316}$付近です（Saouter–Trudgian–Demichel [\`[STD15]\`](../references/bibliography.md#bib-std15)）。
:::

<a id="fig-01-01"></a>
::: figure fig-01-01 対話型図解 1.2：ズームアウトする素数の階段と誤差の揺らぎ
上限$X$を$30$から$10^5$まで対数スケールで拡大・縮小し、階段関数$\\pi(x)$が$\\operatorname{Li}(x)$に吸い寄せられる様子と誤差$\\operatorname{Li}(x)-\\pi(x)$の$\\sqrt{x}$スケールとの比較を観察する。
:::

なお、上の表と対話型図解では$8 \\le x \\le 10^8$で正の値として見やすいよう近似値から素数個数を引いた$\\operatorname{Li}(x) - \\pi(x)$を並べているが、以降の本文（<!--ch:prime-map-->[第3章](./ch03-chebyshev-and-prime-error.md)<!--/ch-->の誤差項$E_\\pi(x) := \\pi(x) - \\operatorname{Li}(x)$など）では実際の個数から近似値を引いた$\\pi(x) - \\operatorname{Li}(x)$を標準にとるため、図・表と本文では差の符号が逆になる。

::: tip ここを覚えておこう（後の章への伏線）：「比が1に近づく」ことと「差の上界」、そして片側評価という発想
この表の背後には、これから本書で取り組む**2つの段階の定理**が隠れています。

1. **比の極限（素数定理）**

   $\\lim_{x\\to\\infty}\\frac{\\pi(x)}{\\operatorname{Li}(x)} = 1$、すなわち$\\pi(x)\\sim \\frac{x}{\\log x}$が成り立つこと。1896年に**ジャック・アダマール**（Jacques Hadamard）と**シャルル＝ジャン・ド・ラ・ヴァレ・プーサン**（Charles-Jean de la Vallée Poussin）が独立に証明した大定理であり（[\`[Had1896]\`](../references/bibliography.md#bib-had1896)・[\`[dlVP1896]\`](../references/bibliography.md#bib-dlvp1896)）、本書では<!--ch:pnt-->[第30章](./ch30-pnt-and-classical-wall.md)<!--/ch-->で証明します。ただし先ほどの$x + x^{3/4}$の例で見た通り、「比が$1$に近づく」だけでは差$\\pi(x)-\\operatorname{Li}(x)$が$\\sqrt{x}\\log x$より大きく膨らむ可能性を否定できません。
2. **差の上界（リーマン予想との同値）と片側評価という発想**

   $\\pi(x)-\\operatorname{Li}(x) = O(\\sqrt{x}\\log x)$<!--mn:mn-1-9-->が成り立つこと、すなわち「ある所から先のすべての$x$について、差の絶対値が同じ定数倍の$\\sqrt{x}\\log x$以下にずっと抑えられる」ことです。これがなぜ1859年にリーマンが予想した「ゼータ関数のすべての非自明零点の実部が$\\frac{1}{2}$であること」と完全に同値になるのかを<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->で証明します。

   ::: margin mn-1-9 | 漸近記号と上界の意味 | $\\pi(x)-\\operatorname{Li}(x) = O(\\sqrt{x}\\log x)$
   直前の$f(x) \\sim g(x)$は比の極限$\\lim_{x\\to\\infty} f(x)/g(x) = 1$（漸近同値）を表します。これに対し$f(x) = O(g(x))$（$g(x) > 0$）は、十分大きいすべての$x$に対してある絶対定数$C > 0$で$\\lvert f(x)\\rvert \\le C g(x)$と**上から抑えられること（上界）**を意味し、誤差が常に$\\sqrt{x}\\log x$程度の大きさであり続けるという意味ではありません。これらの漸近記号の厳密な定義は<!--ch:arithmetic-abel-->[第2章](./ch02-arithmetic-and-abel-summation.md)<!--/ch-->で導入します。
   :::

   リトルウッドの定理で見たように実際の差は正負の両側に振れるため、一見すると上からも下からも評価しなければ零点の位置は縛れないように思えます。ところが、境目$x$で鋭く打ち切る代わりに素数冪へ適切な重みを付け、その重みと評価する範囲に条件を整えると、**上からの片側評価だけ**から零点の位置を制限できることが分かります。なぜ片側だけで足りるのかという仕組みは<!--ch:landau-positivity-->[第42章](./ch42-landau-positivity-and-oscillation.md)<!--/ch-->で証明し、滑らかな窓を通した素数冪和の基礎（<!--ref:mollifiers-smoothed-primes#sec-23-3|第{n}章 §{n}.3-->[第23章 §23.3](./ch23-mollifiers-and-smoothed-prime-sums.md#sec-23-3)<!--/ref-->、固定した窓が零点を取りこぼし得る条件の検算は<!--ex:smoothed-reduction#exr-43-1|第{n}章 問題 {n}.1-->[第43章 問題 43.1](../exercises/ex43.md#exr-43-1)<!--/ex-->）を経て、本論で使う2種類の片側帰着の正確な条件を<!--ref:smoothed-reduction#thm-43-1|第{n}章 §{n}.3 定理 {n}.1-->[第43章 §43.3 定理 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#thm-43-1)<!--/ref-->（原版解説[\`[Rub26]\`](../references/bibliography.md#bib-rub26)の長い窓の経路）および<!--ref:quadratic-twist-reduction#sec-51-1|第{n}章 §{n}.1-->[第51章 §51.1](./ch51-quadratic-twist-one-sided-reduction.md#sec-51-1)<!--/ref-->〜<!--ref:quadratic-twist-reduction#sec-51-4|§{n}.4-->[§51.4](./ch51-quadratic-twist-one-sided-reduction.md#sec-51-4)<!--/ref-->（短縮版[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の主経路）で確定します。
:::

---

<a id="sec-1-3"></a>
## §1.3 なぜゼータ関数なのか——1859年から2026年へ至る本書の登山地図

「素数の個数$\\pi(x)$と対数積分$\\operatorname{Li}(x)$の誤差が、対数因子を除いて$\\sqrt{x}$のスケール以下に抑えられるか」という問いが、なぜ複素数の関数であるリーマンゼータ関数$\\zeta(s)$の零点（値が$0$になる場所）へつながり、そこからどう素数へ戻ってくるのだろうか。後の章で学ぶ専門用語を並べる前に、大学初年次の微積分と複素数の計算だけで、その骨格となる**3つの仕組み**を自分の手で確かめてみよう。

1. **素数の掛け算から各自然数が一度だけ現れる**（<!--ch:zeta-euler..zeta-wall-->[第4章](./ch04-zeta-and-euler-product.md)〜[第5章](./ch05-log-derivative-and-real-wall.md)<!--/ch-->）

   $\\pi(x)$は素数を足し算の順に数えるため掛け算の分解と直接噛み合わない。そこで微積分の等比級数$\\frac{1}{1 - r} = 1 + r + r^2 + r^3 + \\cdots$（$\\lvert r\\rvert < 1$）を使い、たとえば実数$s > 1$（このとき$0 < 2^{-s} < 1,\\ 0 < 3^{-s} < 1$）に対して素数$2$と$3$の因子だけを掛け合わせてみよう：

   $$
   \\begin{aligned}
   &\\frac{1}{1 - 2^{-s}}\\cdot\\frac{1}{1 - 3^{-s}} \\\\
   &\\quad = \\left(1 + \\frac{1}{2^s} + \\frac{1}{2^{2s}} + \\cdots\\right)\\left(1 + \\frac{1}{3^s} + \\frac{1}{3^{2s}} + \\cdots\\right).
   \\end{aligned}
   $$

   指数法則$a^{-s}b^{-s} = (ab)^{-s}$で展開して$\\frac{1}{12^s}$の項を探すと、$12 = 2^2 \\times 3$と分解されることから、左の括弧の$\\frac{1}{2^{2s}}$と右の括弧の$\\frac{1}{3^s}$を掛けた$\\frac{1}{2^{2s}}\\cdot\\frac{1}{3^s} = \\frac{1}{12^s}$として**ちょうど一度だけ**現れる。この積をすべての素数$p \\in \\mathcal{P}$へ広げたとき、「$2$以上の自然数の素因数分解が順序を除いてただ一通りであること」（<!--ch:arithmetic-abel-->[第2章](./ch02-arithmetic-and-abel-summation.md)<!--/ch-->で証明する算術の基本定理）を示せば、すべての自然数$n \\ge 1$の項$\\frac{1}{n^s}$が係数$1$で一度ずつ揃う。これが18世紀に**レオンハルト・オイラー**（Leonhard Euler）が発見したオイラー積

   $$
   \\zeta(s) = \\sum_{n=1}^\\infty \\frac{1}{n^s} = \\prod_{p \\in \\mathcal{P}} \\frac{1}{1 - p^{-s}} \\qquad (\\operatorname{Re}(s) > 1)
   $$

   であり、$s = 2$では同じ和$\\sum_{n=1}^\\infty \\frac{1}{n^2}$の値が円周率を含む$\\zeta(2) = \\frac{\\pi^2}{6}$になることを<!--ch:zeta-euler-->[第4章](./ch04-zeta-and-euler-product.md)<!--/ch-->で別途求め、素数だけの無限積と円周率が結ばれる。

   さらに積の対数をとって微分すると$\\frac{\\zeta'(s)}{\\zeta(s)}$になり、**さらに符号を反転させた**$-\\frac{\\zeta'(s)}{\\zeta(s)}$では素数の「積」が正の重みをもつ素数冪の「和」へ変わって、左辺の**分母に$\\zeta(s)$が現れる**。素数の和を積分で取り出すときに「分母$\\zeta(s)$が$0$になる点（零点）」が主役として現れる出発点はここにある。ただし複素数$s = \\sigma + it$（$\\sigma, t \\in \\mathbb{R}$）に対して正の数$n$の複素べきを$n^{-s} := e^{-s\\log n}$と定めるとき、上の級数と無限積がともに絶対収束して等号が成り立つのは実部$\\operatorname{Re}(s) = \\sigma > 1$の半平面に限られる。のちに$\\zeta(s)$自体は$s \\ne 1$なる全複素平面へ一意に延ばされるが、帯$0 < \\operatorname{Re}(s) < 1$の内部で無限積の式をそのまま代入することはできない。
2. **関数等式の半回転と複素共役を合わせて直線$\\operatorname{Re}(s) = \\frac{1}{2}$の鏡映になる**（<!--ch:gamma-function..functional-equation-->[第12章](./ch12-gamma-function-and-reflection.md)〜[第14章](./ch14-functional-equation-and-xi.md)<!--/ch-->）

   リーマンは$\\zeta(s)$を$s \\ne 1$へ延ばしたうえで、階乗を連続へ広げたガンマ関数などの既知の因子を補って$s = 1$での発散（極）と負の偶数$s = -2, -4, \\dots$での**自明な零点**（trivial zeros）をちょうど打ち消し、残る**非自明零点**（nontrivial zeros）だけをそのまま零点に持つ、全複素平面で複素微分可能な**整関数**（entire function）$\\xi(s)$を完成させて対称性（関数等式）

   $$
   \\xi(s) = \\xi(1 - s)
   $$

   を導いた。$\\operatorname{Re}(s) > 1$の無零点性だけでは零点を閉帯に絞れないが、右側の$\\operatorname{Re}(s) > 1$ではオイラー積から$\\zeta(s) \\ne 0$（ゆえに$\\xi(s) \\ne 0$）が分かり、左側の$\\operatorname{Re}(s) < 0$も完成した$\\xi(s)$の対称性$\\xi(s) = \\xi(1 - s)$によって右側の$\\operatorname{Re}(1 - s) > 1$へ移せるため、非自明零点はすべて閉帯$0 \\le \\operatorname{Re}(s) \\le 1$の中に絞られる。

   ここで$s = \\sigma + it$（$\\sigma, t \\in \\mathbb{R}$）に対して変換$s \\mapsto 1 - s$を計算すると$1 - s = (1 - \\sigma) - it$となり、実部$\\sigma$が$1 - \\sigma$へ折り返されるだけでなく虚部（高さ）$t$の符号も反転する。つまり**関数等式の$s \\mapsto 1 - s$だけでは点$s = \\frac{1}{2}$を中心とする半回転**であり、同じ高さでの鏡映にはならない。

   ところが$\\xi(s)$は実軸上で実数値をとる整関数であるため、複素共役$\\overline{s} = \\sigma - it$に対しても$\\xi(\\overline{s}) = \\overline{\\xi(s)}$が成り立つ（$\\xi(s)$の整関数性とこれらの対称性の証明は<!--ch:functional-equation-->[第14章](./ch14-functional-equation-and-xi.md)<!--/ch-->で行う）。したがって$\\rho = \\beta + i\\gamma$（$\\beta, \\gamma \\in \\mathbb{R},\\ \\gamma \\ne 0$）が非自明零点なら共役$\\overline{\\rho} = \\beta - i\\gamma$も零点であり、これに関数等式の$s \\mapsto 1 - s$を組み合わせることで初めて、**同じ高さ$\\gamma$での直線$\\operatorname{Re}(s) = \\frac{1}{2}$に関する鏡映**

   $$
   1 - \\overline{\\rho} = (1 - \\beta) + i\\gamma
   $$

   も零点になると分かる。もっとも、この対称性が保証するのは「もし$\\beta \\ne \\frac{1}{2}$の零点があれば$\\{\\beta \\pm i\\gamma,\\ (1 - \\beta) \\pm i\\gamma\\}$の$4$点組で現れる」ことまでであり、左右対称な組のまま直線$\\operatorname{Re}(s) = \\frac{1}{2}$から外れる可能性は対称性だけでは排除できない。
3. **一対の零点が作る波では実部$\\beta$がべき$x^\\beta$を決め、$\\beta = \\frac{1}{2}$で$\\sqrt{x}$が現れる**（<!--ch:explicit-formula..riemann-prime-formula-->[第27章](./ch27-explicit-formula-and-spectrum.md)〜[第29章](./ch29-riemann-explicit-formula-and-gram-series.md)<!--/ch-->）

   では、零点の位置がどうやって素数の個数へ戻るのだろうか。$x$以下の素数冪$p^k\\ (k \\ge 1)$ごとに重み$\\log p$を足す階段関数が<!--ch:prime-map-->[第3章](./ch03-chebyshev-and-prime-error.md)<!--/ch-->の$\\psi(x)$であり、$-\\frac{\\zeta'(s)}{\\zeta(s)}$の複素積分が返すのは、元の$\\pi(x)$ではなく、跳びの点を左右の平均にした$\\psi_0(x)$である（<!--ch:perron-distributions..explicit-formula-->[第26章](./ch26-perron-formula-and-horizontal-contours.md)〜[第27章](./ch27-explicit-formula-and-spectrum.md)<!--/ch-->；たとえば$x = 8 = 2^3$では$\\psi(8)$が跳び$\\log 2$をそのまま足すのに対し、$\\psi_0(8)$はその半分の$\\frac{1}{2}\\log 2$だけを足す）。リーマンの原論文の着想（そこで扱われた別の重みの階段と$\\psi_0(x)$の違いは<!--ch:riemann-1859-->[第28章](./ch28-reading-riemann-1859.md)<!--/ch-->で区別する）を受け、**ハンス・フォン・マンゴルト**（Hans von Mangoldt）がこの重み付き階段$\\psi_0(x)$に対して証明した明示公式（[\`[Man1895]\`](../references/bibliography.md#bib-man1895)、第IV部〜第V部で導出）では、主項$x$からのずれの中に各非自明零点$\\rho$からの項$-\\frac{x^\\rho}{\\rho}$が現れる。

   $x > 1$とし、共役な非自明零点の一対$\\rho = \\beta + i\\gamma$と$\\overline{\\rho} = \\beta - i\\gamma$（$\\gamma > 0$）についてオイラーの公式$e^{i\\theta} = \\cos\\theta + i\\sin\\theta$で$x^\\rho$を計算すると、$x = e^{\\log x}$より

   $$
   \\begin{aligned}
   x^\\rho &= e^{(\\beta + i\\gamma)\\log x} \\\\
   &= x^\\beta\\bigl(\\cos(\\gamma\\log x) + i\\sin(\\gamma\\log x)\\bigr)
   \\end{aligned}
   $$

   である。括弧内の絶対値は$\\sqrt{\\cos^2(\\gamma\\log x) + \\sin^2(\\gamma\\log x)} = 1$だから、虚部$\\gamma$は$\\log x$に沿う振動の周期を決める一方で$\\lvert x^\\rho\\rvert$を変えず、$\\lvert x^\\rho\\rvert = x^\\beta$となる。ただし項$-\\frac{x^\\rho}{\\rho}$には分母$\\rho$があるため、共役な一対を合わせた実数の波$-\\bigl(\\frac{x^\\rho}{\\rho} + \\frac{x^{\\overline{\\rho}}}{\\overline{\\rho}}\\bigr) = -2\\operatorname{Re}\\bigl(\\frac{x^\\rho}{\\rho}\\bigr)$を上から抑える振幅$\\frac{2}{\\lvert\\rho\\rvert}\\,x^\\beta$では、$\\gamma$は各項の係数$\\frac{1}{\\lvert\\rho\\rvert}$（一対の和では$\\frac{2}{\\lvert\\rho\\rvert} = \\frac{2}{\\sqrt{\\beta^2 + \\gamma^2}}$）に効き、$x$を大きくしたときの増大度は**指数**$\\beta$（べき$x^\\beta$）が決める。たとえば$x = 10^4$でべき$x^\\beta$を比べると、$\\beta = \\frac{1}{2}$なら$x^{1/2} = \\sqrt{10^4} = 100$であるのに対し、$\\beta = \\frac{3}{4}$なら$x^{3/4} = (10^4)^{3/4} = 1000$と$10$倍（数表の$x = 10^8$では$10^4$と$10^6$で$100$倍）に広がる。これが一対の波で実部$\\beta = \\frac{1}{2}$と$\\sqrt{x}$が結びつく仕組みである。

   もちろん、**この一対の波だけで全体の誤差は決まらない**。非自明零点は無限個あり、単純な無限和の収束を見るだけでは誤差評価は出ないため、零点の和を有限の高さで打ち切って残りの誤差と合わせて評価する必要がある。<!--ch:zero-free-classical-wall-->[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->ではこの有限打ち切りによって、すべての非自明零点で$\\beta = \\frac{1}{2}$ならば重み付き階段で$\\psi(x) - x = O\\bigl(\\sqrt{x}\\,(\\log x)^2\\bigr)$、そこから$p^2, p^3, \\dots$の寄与を除き重み$\\log p$を外した元の個数で$\\pi(x) - \\operatorname{Li}(x) = O(\\sqrt{x}\\log x)$が成り立つことを示し、逆にその誤差上界から「ほかの無数の波と打ち消し合って$\\beta > \\frac{1}{2}$の零点が隠れることはない」ことも証明して両方向の同値性を確定する。ただし素数定理を導く<!--ch:pnt-->[第30章](./ch30-pnt-and-classical-wall.md)<!--/ch-->の無零点領域の評価では、高さとともに境界から押し返せる幅が縮んでしまい、$\\operatorname{Re}(s) = \\frac{1}{2}$までは届かない。

初読の段階では、いま手を動かして確かめた3点——「素数ごとの因子の積から$12$のような各自然数の項が一度だけ出ること」「$s \\mapsto 1 - s$の半回転と複素共役を合わせて直線$\\operatorname{Re}(s) = \\frac{1}{2}$での鏡映になること」「零点$\\rho = \\beta + i\\gamma$に対する$\\lvert x^\\rho\\rvert = x^\\beta$から実部$\\beta = \\frac{1}{2}$と$\\sqrt{x}$が結びつくこと」——さえ掴めていれば十分である。

<!--ch:prologue-->[序章](./ch00-prologue.md)<!--/ch-->の次の「定理のつながり」の図では、全体像を見渡せる。ここでは、先の章で迷ったときに部ごとの問いを引けるよう、続く**17の部**（第XVII部末尾の<!--ch:epilogue-->[終章](./ch90-beyond-riemann-hypothesis.md)<!--/ch-->を含む）と、標準的専門書への架け橋となる<!--ch:appendix-->[巻末補遺](./appendix.md)<!--/ch-->を案内する。後の章でそのつど基礎から定義する用語も現れるため、**今は覚えず後で戻って読めばよい**。初読ならここで「$\\pi(12)$が数え飛ばした$12$に、どんな素数の情報が残るか」という問いを持って<!--ch:arithmetic-abel-->[第2章](./ch02-arithmetic-and-abel-summation.md)<!--/ch-->へ進んでほしい。

**第1の流れ：素数の誤差を零点の問いへ移し、古典論の到達点と同値性を見極める（第I部〜第V部）**

- **第I部　数えるものを選ぶ**（<!--ch:preface..zeta-wall-->[第1章](./ch01-preface.md)〜[第5章](./ch05-log-derivative-and-real-wall.md)<!--/ch-->）

  素数だけを$1$個ずつ数えると飛ばされる$12 = 2^2 \\times 3$のような合成数から、素数の情報を拾って$\\zeta(s)$と結ぶにはどうすればよいだろうか。素数の冪にも対数の重みを付けた階段を作れば級数と直結できるが、<!--ch:zeta-wall-->[第5章](./ch05-log-derivative-and-real-wall.md)<!--/ch-->のように実軸上の極限$s \\to 1+$で重み付き平均を見ても、各$x$における主項からの誤差を直ちに押さえることはできない。
- **第II部　複素関数の零点を読む**（<!--ch:complex-powers..infinite-products-->[第6章](./ch06-holomorphic-and-complex-powers.md)〜[第11章](./ch11-infinite-products-and-sine.md)<!--/ch-->）

  変数を複素数へ広げると、領域の境界を一周積分するだけで内部の零点（値が$0$になる点）を数え、関数を積に戻せるのはなぜだろうか。複素微分と線積分の基礎から$\\sin\\pi z$でその仕組みを確かめると、$\\operatorname{Re}(s) > 0$（$s \\ne 1$）まで一意に延ばした$\\zeta(s)$に同じ方法を使うには、$\\operatorname{Re}(s) \\le 0$を含む全平面への延長や極の解消がまだ足りないことに気づく。
- **第III部　ゼータの対称性と零点**（<!--ch:gamma-function..zeros-->[第12章](./ch12-gamma-function-and-reflection.md)〜[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->）

  ガンマ関数を補って$\\zeta(s)$を全平面へ延ばし、直線$\\operatorname{Re}(s) = \\frac{1}{2}$を鏡とする対称性を導けば、零点はすべてその線の上に並ぶと言えるだろうか。左右対称な組のまま線から外れる配置もあり得るため、零点の総数を数えても「すべてが直線上にある」とは決まらず、零点が素数の階段をどう揺らすかもまだ分からない。
- **第IV部　滑らかな窓で階段を戻す**（<!--ch:improper-integrals-fubini..weil-explicit-formula-->[第18章](./ch18-improper-integrals-and-fubini.md)〜[第25章](./ch25-weil-smoothed-explicit-formula.md)<!--/ch-->）

  零点という「波のリスト」から、素数の階段を逆算で復元するにはどうすればよいだろうか。積分の順序交換を正当化し、階段の角を滑らかな窓で丸めれば素数冪の和を絶対収束する零点の波の和で表せるが、窓を外して鋭い段差そのものに戻そうとすると零点の無限和は絶対収束せず、高さについて対称に打ち切った極限として初めて収束する。
- **第V部　鋭い階段と古典論の到達点**（<!--ch:perron-distributions..zero-free-classical-wall-->[第26章](./ch26-perron-formula-and-horizontal-contours.md)〜[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->）

  波を有限の高さで打ち切って誤差を抑えれば、鋭い階段と素数の誤差はどこまで捉えられるだろうか。1859年リーマン原論文の読解と素数定理（<!--ch:pnt-->[第30章](./ch30-pnt-and-classical-wall.md)<!--/ch-->）を経て、**<!--ch:zero-free-classical-wall-->[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->でリーマン予想と素数誤差の平方根評価が両方向に同値であること**を証明するが、$s = 1$の近くから零点を押し返す古典的な不等式では$\\operatorname{Re}(s) = \\frac{1}{2}$に届かない壁も見えてくる。

**第2の流れ：有限体上の曲線で平方根誤差を作り、整数における片側帰着の条件を確定する（第VI部〜第IX部）**

- **第VI部　有限体で素数を数え直す**（<!--ch:polynomial-rings..frobenius-function-field-->[第32章](./ch32-ideals-and-polynomial-rings.md)〜[第35章](./ch35-frobenius-and-polynomial-zeta.md)<!--/ch-->）

  整数の壁へ挑む前に、平方根誤差を自分の手で確かめられる「有限の模型」を作れないだろうか。$4$で割った余りでは$0$以外の元$2$にも逆元がないという失敗から、$0$以外のすべての元で割れる有限個の世界（有限体）を作り、これ以上割れない多項式を素数の仲間として数えるが、この単純な模型にはまだ未知の零点の大きさを抑える難所が現れない。
- **第VII部　曲線で平方根誤差を作る**（<!--ch:curve-models-zeta..stepanov-->[第36章](./ch36-curves-and-closed-points.md)〜[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->）

  $2$以外の素数をもとにした奇標数の有限体の上で、$1$次以上の式の$2$乗で割り切れない無平方かつ正次数の多項式$f(x)$が定める曲線$y^2 = f(x)$の点を数えると、主項からのズレを平方根のスケールで抑えられるだろうか。曲線の解で何度も$0$になる補助多項式を組む**ステパノフ法**（Stepanov's method）でこの曲線のリーマン予想を証明できるが、多項式の次数で零点の個数を縛る決め手は整数$\\mathbb{Z}$にはそのまま移せない。
- **第VIII部　正値性と素数の分布**（<!--ch:landau-positivity..primes-in-progressions-->[第42章](./ch42-landau-positivity-and-oscillation.md)〜[第47章](./ch47-nonvanishing-l1-and-dirichlet-theorem.md)<!--/ch-->）

  素数の誤差は正負の両側に揺れるのに、重み付きの和を**上からしか抑えられないとき、なぜ零点の位置を縛れるのだろうか**。項の符号が揃う性質から片側評価で足りる理由を示し、割る数（法）と互いに素な余りごとに素数が無限にあることも証明するが（たとえば$4$で割って$2$余る素数は$2$だけである）、余りごとに素数を分けられただけでは誤差を平方根まで抑える保証は得られない。
- **第IX部　ひねった和に目標を移す**（<!--ch:gauss-sums-functional-eq..quadratic-twist-reduction-->[第48章](./ch48-gauss-sums-and-functional-equation.md)〜[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->）

  $\\zeta(s)$のリーマン予想と、ディリクレ$L$関数に対する同様の主張である**一般化リーマン予想**（generalized Riemann hypothesis; GRH）を合わせて示し、すべての非自明零点を直線$\\operatorname{Re}(s) = \\frac{1}{2}$へ閉じ込めるには、どんな素数の和をどこまで上から抑えれば十分だろうか。法と互いに素な余りごとの素数を扱うディリクレ$L$関数の対称性を整えたうえで、**<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->では特定の余りと符号でひねった素数冪の和について、十分大きいすべての実数$x$で示すべき片側上界の条件を確定する**が、今度はその上界を実際に作り出す手段が問われる。

**第3の流れ：数体と格子の対称性から独立な像を選び、体積の上限と分母を払う手間の合計を下から押さえて<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->の条件を満たす（第X部〜第XV部）**

- **第X部　数体で素数を分ける**（<!--ch:number-fields..hecke-l-functions-->[第52章](./ch52-number-fields-and-inert-primes.md)〜[第57章](./ch57-hecke-characters-and-l-functions.md)<!--/ch-->）

  <!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->の和に現れる素数を、単なる余りではなく「広げた数の世界（たとえば虚数単位$i$を加えた世界）でさらに割れるか、割れないまま残るか」の違いで読み直せないだろうか。広げた数の世界（数体）とそのゼータ・ヘッケ$L$関数で素数を役割ごとに仕分けるが、割れないまま残る素数の性質をどうやって大きさの比較へ変えるかが次に残る。
- **第XI部　格子から係数を取り出す**（<!--ch:lattice-poisson-theta..lattice-theta-poincare-->[第58章](./ch58-lattice-poisson-and-theta-series.md)〜[第61章](./ch61-lattice-theta-and-poincare-series.md)<!--/ch-->）

  平面や空間に規則正しく並んだ点（格子）を距離ごとに数えて波の式にまとめると、なぜ内積をとるだけで欲しい$1$つの係数を抜き出せるのだろうか。波の対称性から関数空間が有限次元に縛られる仕組みを確かめるが、高次元の格子をいくつも束ねるとき、対称性の多い格子を他と同じ重みで$1$回ずつ数えてよいのかという問いが生じる。
- **第XII部　格子の対称性と内積**（<!--ch:hermitian-lattices..mass-inner-product-theta-->[第62章](./ch62-hermitian-lattices-and-definite-unitary.md)〜[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->）

  距離が正に定まる格子について、どの素数で見ても同じ形に見える仲間が有限種類に収まり対称性も有限個になることを確かめ、その個数で重みを調整すれば、有限個の格子の集まりでどんな内積が作れるだろうか。こうして有限個の格子の上の関数と連続的な波を結ぶ舞台が整うが、そこから素数ごとの「割り切れやすさ」を引き出す操作がまだ足りない。
- **第XIII部　可除性の得と損**（<!--ch:cm-theta-behrend..admissible-data-scales-->[第66章](./ch66-cm-theta-and-inert-divisibility.md)〜[第69章](./ch69-admissible-data-and-scale-parameters.md)<!--/ch-->）

  第VII部の補助多項式の代わりに格子の波を何回も微分した値を使えば、第X部で割れないまま残った素数で何度も割り切れる性質を取り出せるだろうか。高階の微分で大きな「割り切れやすさ」の利得が生まれる一方、選ぶ点の座標が重なると利得が消えてしまうため、衝突を抑える配置を工夫しても、取り出した矢印たちが潰れずに残るかはまだ分からない。
- **第XIV部　独立な像と体積の上限**（<!--ch:theta-kernels-seesaw..gram-upper-bound-->[第70章](./ch70-theta-kernels-and-seesaw-duality.md)〜[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->）

  **同じ向きの矢印ばかりではいくら長くても面積や体積を作れない**ように、格子から写した矢印（ベクトル）たちが独立な向きを張ることはどう保証できるだろうか。平均とばらつきの評価で独立な矢印の本数を確保し、短い矢印に選び直して「素数で割り切れる分」をくくり出すと箱の体積を素数和つきの式で**上から**抑えられるが、体積が$0$に近づき得る限り素数和はまだ縛れない。
- **第XV部　体積の下限から零点へ**（<!--ch:doubling-rallis..grh-rh-completion-->[第76章](./ch76-doubling-method-and-rallis-formula.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->）

  第XIV部と同じ矢印を送った先で体積を測り、すべての測り方に共通の上限と分母を払う手間を合わせると、それ以上は小さくできない理由があるだろうか。まず、送った先でも体積が$0$にならないことを確かめる。次にヘッケ$L$関数の値を使ってこの共通の上限と分母を払う手間の合計を下から押さえ、第XIV部の上からの評価と突き合わせて<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->の条件を達成する。こうして文献の諸定理とあわせ、**<!--ch:grh-rh-completion-->[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->でディリクレ$L$関数のGRHとその法$1$の場合にあたる$\\zeta(s)$のリーマン予想を導き**、<!--ch:zero-free-classical-wall-->[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->から素数の誤差評価へ戻るが、計算機が検査した形式証明がこの主張と本当に一致するかが次に残る。

**第4の流れ：証明の版と形式検証の意味を確かめ、素数の問いへ帰る（第XVI部〜第XVII部）**

- **第XVI部　証明の版と検証**（<!--ch:original-main-inequality-cells..verification-stages-->[第82章](./ch82-original-main-inequality-and-cell-expansion.md)〜[第86章](./ch86-verification-stages.md)<!--/ch-->）

  計算機が膨大なコードを検査して「証明が通った」と出力したとき、検査された式が私たちの考えたリーマン予想そのものであることや、人間の理解・論文査読・懸賞問題の認定との違いはどう確かめればよいだろうか。長い窓の別経路とも比べながら命題の定義と使用公理を確かめ、計算機による**形式検証**（formal verification）の完了と、人間が読める形への書き直しや学術誌の査読・懸賞問題の正式認定とが別々の段階にあること<!--mn:mn-1-10-->を切り分けたうえで、元の素数の問いへ立ち返る。

  ::: margin mn-1-10 | 検証区分の整理 | 人間が読める形への書き直しや学術誌の査読・懸賞問題の正式認定とが別々の段階にあること
  2026年12月15日時点の状況は、対象と各段階を厳密に区別して把握する必要があります。まず2026年11月20日の原版**形式証明の公開**（[\`[Alp26]\`](../references/bibliography.md#bib-alp26)）、翌11月21日の原版に対する**公式Lean 4カーネルによる機械検証**（[\`[LeanFRO26]\`](../references/bibliography.md#bib-leanfro26)・[\`[LeanComm26]\`](../references/bibliography.md#bib-leancomm26)）、および11月25日公開の短縮版（[\`[Ser26]\`](../references/bibliography.md#bib-ser26)）と原版のそれぞれに対する**独立した証明チェッカーによる検証**（[\`[Sut26]\`](../references/bibliography.md#bib-sut26)）は完了しています。

  これとは別に、**人間が読める形への書き直しと数学的検証**（原版・短縮版それぞれの解説を進めるMichael Rubinstein の資料[\`[Rub26]\`](../references/bibliography.md#bib-rub26)や、原版の主要ステップを逆向きに辿ったLeonidas Askianakis の構造監査[\`[Ask26]\`](../references/bibliography.md#bib-ask26)など）は進行中ですが、**学術誌での論文査読**や出版の完了は確認されていません。さらに**クレイ数学研究所**（CMI）による**ミレニアム懸賞問題の正式認定**・賞金授与は別の段階であり、2026年12月4日の声明でも計算機による形式検証と人間による数学的理解・規定上の要件とを区別したうえで、正式認定はまだ行っていません（[\`[CMI26]\`](../references/bibliography.md#bib-cmi26)）。詳細は「[参考文献 §C](../references/bibliography.md#sec-bib-c)」を参照してください。
  :::
- **第XVII部　素数の問いに帰る**（<!--ch:unconditional-consequences..least-nonresidue-primality,epilogue-->[第87章](./ch87-consequences-for-primes.md)〜[第89章](./ch89-conductor-uniformity-and-primality-witnesses.md)・[終章](./ch90-beyond-riemann-hypothesis.md)<!--/ch-->）

  文献の諸定理を入力とした<!--ch:grh-rh-completion-->[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->の結論（$\\zeta(s)$のリーマン予想とディリクレ$L$関数のGRH）を使うと、最初の「素数を数える問い」に戻ったとき何がどこまで分かり、それでも何が届かないまま残るのだろうか。**<!--ch:unconditional-consequences..least-nonresidue-primality-->[第87章](./ch87-consequences-for-primes.md)〜[第89章](./ch89-conductor-uniformity-and-primality-witnesses.md)<!--/ch-->で固定した法と互いに素な余りごとの素数や固定した$2$次体で素数にあたる素イデアルの冪を対数因子つきの平方根誤差で数え直し、円分体の部分体（$\\mathbb{Q}$上の有限アーベル拡大）のデデキントゼータ関数についても$0 < \\operatorname{Re}(s) < 1$の零点の実部がすべて$\\frac{1}{2}$と分かることを確かめたうえで**、隣り合う平方数の間の素数といった短い区間の壁や奇合成数を判定する小さな証人の上界を見極め、<!--ch:epilogue-->[終章](./ch90-beyond-riemann-hypothesis.md)<!--/ch-->で非アーベルな数体を含む後続研究の射程と双子素数予想などの未解決問題を展望する。

なお、本書ではルベーグ積分を前提とせず、<!--ch:identity-continuation-->[第8章](./ch08-identity-theorem-and-zeta-extension.md)<!--/ch-->や<!--ch:improper-integrals-fubini..mollifiers-smoothed-primes-->[第18章](./ch18-improper-integrals-and-fubini.md)〜[第23章](./ch23-mollifiers-and-smoothed-prime-sums.md)<!--/ch-->で使う広義積分と極限の交換定理も本編の中で基礎から証明する。一方で、第VII部で扱う曲線の滑らかなモデルと種数（[\`[Poo06]\`](../references/bibliography.md#bib-poo06)）や合同ゼータ関数の有理性・関数等式（[\`[Han96]\`](../references/bibliography.md#bib-han96)）、第IX部・第XIII部〜第XV部で同時非消滅や補助データの存在、内積・平均・大きさの評価を入力として借りる箇所（[\`[Alp26]\`](../references/bibliography.md#bib-alp26)・[\`[Ser26]\`](../references/bibliography.md#bib-ser26)）、および第XVII部の応用などでは、そのつど出典・仮定・適用範囲を本文中で明示し、<!--ch:appendix-->[巻末補遺](./appendix.md)<!--/ch-->では初等的な定義と一般的な専門書の標準的定義との対応を解説する。

広大な登山地図を見渡したところで、もう一度足元の小さな数へ立ち返ろう。$1$から$12$までの自然数を並べると、素数は$2, 3, 5, 7, 11$の$5$個であり、素数計数関数$\\pi(12) = 5$はこの$5$個だけを数えて最後の$12$を数え飛ばしてしまう。しかし掛け算の目で見直せば、その数え飛ばした$12$の中にも$2$や$3$といった素数が隠れている。数を掛け算で素数へ分解するとき、そこにはどんな規則があり、それを素数を数えることへどう結びつけられるのだろうか。続く<!--ch:arithmetic-abel-->[第2章](./ch02-arithmetic-and-abel-summation.md)<!--/ch-->では、この$12$という一つの数から最初の一歩を踏み出す。

---

<a id="sec-1-4"></a>
## §1.4 演習問題

---

<a id="col-01-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――ユークリッド『原論』の構成と、1849年エンケ宛書簡にみるガウスの素数表計算
#### 1. ユークリッドは「背理法」ではなく「有限リストを広げる手続き」を書いた

ユークリッドの定理（<!--ref:preface#thm-1-1|定理 {n}.1-->[定理 1.1](#thm-1-1)<!--/ref-->）は現代ではよく「素数が有限個と仮定して矛盾を導く背理法」として紹介される。しかし紀元前300年頃の『原論』第9巻命題20（[\`[Euc]\`](../references/bibliography.md#bib-euclid)）を実際に読むと、ユークリッドは「任意に与えられた有限個の素数$A, B, C$に対して、それらで割り切れる最小の数（最小公倍数$\\operatorname{lcm}(A, B, C)$）に単位$1$を加えれば、必ずそれ以外の新しい素数が見つかる」という**構成的な手続き**として記述している。相異なる素数の最小公倍数は積$ABC$に等しいため、この構成は現代の教科書や本節の証明で積$p_1\\cdots p_k + 1$を用いる方法と数学的に同じ内容である。つまり、「すべてを仮定して壊す」のではなく、「どんな袋を持ってきても、その外側に新しい原子を1つ作り出せる」という発想だった。

#### 2. ガウスはなぜ$1/\\log x$に気づいたのか（1849年エンケ宛書簡の証言）

素数の個数$\\pi(x)$が$\\operatorname{Li}(x)$に近いという洞察をガウスがどのように得たかについては、後世に「15歳のときに対数表の余白に記した」という有名な**伝承**が語られてきた。しかし一次資料として確実に確認できるのは、72歳になったガウスが天文学者**ヨハン・フランツ・エンケ**（Johann Franz Encke）に宛てた1849年12月24日付の書簡（[\`[Gau1849]\`](../references/bibliography.md#bib-gauss1849)）であり、この手紙は『ガウス全集』第2巻に収録されている。

その書簡の中でガウスは、1792〜1793年頃から素数の頻度に関心を持ち、数表を使って長さ$1000$の区間ごとに素数を数え始め、最初の$100$万までに残っていた空白をゴルトシュミット（Goldschmidt）が補ったのち、以後も表を使って$300$万まで集計した経緯を回想している。こうして素数の密度がおよそ$1/\\log x$で減っていくという法則を経験的に掴み、積分$\\int \\frac{dt}{\\log t}$による近似へ至ったのである（現在の読者の計算例として見ると、$100$万付近では長さ$1000$の区間あたりの素数個数が$\\frac{1000}{\\log(10^6)} \\approx 72.38$の前後になる、という対応が直感的に確かめられる）。

さらに同じ書簡の後半でガウスは、エンケの知らせを受けて確認したルジャンドル『数論試論』第2版（1808年、[\`[Leg1798]\`](../references/bibliography.md#bib-legendre)）の近似式$\\frac{x}{\\log x - 1.08366}$にも言及している（なお、1798年の初版では一般形$\\frac{x}{A\\log x + B}$が論じられ、具体的な定数$1.08366$が導入されたのは1808年の第2版である）。ガウスは積分近似$\\int \\frac{dt}{\\log t}$とのずれを比較するとともに、当時の集計値に式$\\frac{x}{\\log x - A}$を一致させる$A$の値も算出して突き合わせた。当時の集計に基づくこの$A$は上限の取り方によって上下しており、$1.08366$より大きい点もあって単調ではない。そしてガウス自身は、さらに先へ進んだときの$A$の平均的な減少傾向と極限について「それについて私はいかなる推測もあえてしない（*darüber wage ich keine Vermuthung*）」と慎重に推測を留保している。

現代数学の言葉で正確な素数個数$\\pi(x)$に対して整理すれば、動いていくのはルジャンドルの固定定数$1.08366$そのものではなく、可変量$A(x) := \\log x - \\frac{x}{\\pi(x)}$である。そして$\\lim_{x \\to \\infty} A(x)$が存在するならばその極限値が$1$に限られることは同時期にチェビシェフが証明し（[\`[Che1850]\`](../references/bibliography.md#bib-che1850)）、実際に$\\lim_{x\\to\\infty} A(x) = 1$が成り立つことは単なる素数定理$\\pi(x) \\sim \\frac{x}{\\log x}$だけでは足りず、<!--ch:arithmetic-abel-->[第2章](./ch02-arithmetic-and-abel-summation.md)<!--/ch-->の部分和分と<!--ch:prime-map-->[第3章](./ch03-chebyshev-and-prime-error.md)<!--/ch-->の$\\operatorname{Li}(x)$の展開、さらに後半の誤差項つき素数定理$\\pi(x) = \\operatorname{Li}(x) + o\\bigl(x/(\\log x)^2\\bigr)$から$\\pi(x) = \\frac{x}{\\log x}\\bigl(1 + \\frac{1}{\\log x} + o(1/\\log x)\\bigr)$が導かれることで従う。粘り強い数表の集計と、慎重な数値比較が結びついた一次資料の証言である。
:::
`,Ne=`# 第<!--chnum:preface-->1<!--/chnum-->章 演習問題

以下の各問題は、<!--ref:preface#sec-1-1|{label}（§{n}.1〜§{n}.2）-->[第1章（§1.1〜§1.2）](../chapters/ch01-preface.md#sec-1-1)<!--/ref-->で導入した定義・補題・定理および大学初年度の微積分のみを用いて解くことができる（素因数分解の一意性などの<!--ch:arithmetic-abel-->[第2章](../chapters/ch02-arithmetic-and-abel-summation.md)<!--/ch-->以降の結果は使わない）。

---

<a id="exr-1-1"></a>
### 問題 1.1（計算・数値確認｜★☆☆）
$100$以下のすべての素数を書き出し、次を求めよ。
1. $\\pi(100)$の値と、<!--ref:preface#table-1-1|§{n}.2の比較表-->[§1.2の比較表](../chapters/ch01-preface.md#table-1-1)<!--/ref-->における$\\operatorname{Li}(100) \\approx 29.08$、$100/\\log 100 \\approx 21.71$との差。
2. $100$以下の双子素数$(p, p+2)$の組をすべて挙げよ。
3. $100$以下の連続する合成数の列（素数砂漠）のうち、最も長いものを求めよ。

::: details ヒント
$100$以下の合成数は必ず$\\sqrt{100} = 10$以下の素数（$2, 3, 5, 7$）のいずれかを約数に持つ（もし最小の素因数が$11$以上なら、積は$11^2 = 121 > 100$となって$100$を超えてしまうため）。そこで$2$から$100$までの整数を並べ、$p = 2, 3, 5, 7$のそれぞれについて**その数$p$自身は残して$p$自身を除く倍数**を順に消去する**エラトステネスの篩**（sieve of Eratosthenes）を使うと数え落としがない。なお、$p$より小さい素因数を持つ合成数はすでに消去されているため、各$p$について$p^2$以上の倍数から消し始めれば十分である。
:::

::: details 解答
$2$から$100$までの整数から、$2, 3, 5, 7$のそれぞれについてその数自身を除く倍数（各素数$p$につき$p^2$以上の$p$の倍数）を消去して残る素数は次の通りである：

$$
\\begin{aligned}
&2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, \\\\
&43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97.
\\end{aligned}
$$

1. 上を数えると$\\pi(100) = 25$である。$\\operatorname{Li}(100) - \\pi(100) \\approx 29.08 - 25 = 4.08$であり、$\\pi(100) - 100/\\log 100 \\approx 25 - 21.71 = 3.29$となる。
2. 差が$2$の素数の組は$(3,5)$、$(5,7)$、$(11,13)$、$(17,19)$、$(29,31)$、$(41,43)$、$(59,61)$、$(71,73)$の**8組**である。
3. 隣接する素数の間の合成数の個数を調べると、$89$と$97$の間にある$90, 91, 92, 93, 94, 95, 96$の**長さ7**の区間が最長である（実際、$90=2\\cdot 45$、$91=7\\cdot 13$、$92=4\\cdot 23$、$93=3\\cdot 31$、$94=2\\cdot 47$、$95=5\\cdot 19$、$96=2\\cdot 48$）。
:::

---

<a id="exr-1-2"></a>
### 問題 1.2（証明｜★★☆）
$4$で割って$3$余る素数（すなわち$p \\equiv 3 \\pmod 4$の素数：$3, 7, 11, 19, 23, \\dots$）は無数に存在することを証明せよ。また、同じ論法をそのまま「$4$で割って$1$余る素数」に適用しようとするとどこで破綻するか説明せよ。

::: details ヒント
<!--ref:preface#lem-1-1|補題 {n}.1-->[補題 1.1](../chapters/ch01-preface.md#lem-1-1)<!--/ref-->から強い帰納法で「$2$以上の任意の自然数は有限個の素数の積に表せる（一意性は不要）」ことをまず確認しよう。そのうえで、奇素数は$4k+1$型か$4k+3$型のいずれかであり、$4k+1$型の数同士の積が再び$4k+1$型になることに注目し、$N = 4(p_1\\cdots p_r) - 1$を考える。
:::

::: details 解答
まず、$2$以上のすべての自然数$m$が少なくとも$1$通りの素数の積で表せることを強い帰納法で示す。$m=2$は素数自身である。$m \\ge 3$とし、$2$以上$m-1$以下の数が素数の積で表せると仮定する。<!--ref:preface#lem-1-1|補題 {n}.1-->[補題 1.1](../chapters/ch01-preface.md#lem-1-1)<!--/ref-->より$m$を割り切る素数$p$が存在する。$m=p$なら$m$自身が素数、$p < m$なら$2 \\le m/p \\le m-1$なので帰納法の仮定より$m/p$は素数の積で書け、よって$m=p\\cdot(m/p)$も素数の積で表せる。

次に、$4$で割って$3$余る素数が有限個$\\{p_1, p_2, \\dots, p_r\\}$しか存在しないと仮定する（$3$が存在するのでこの集合は空でなく$r \\ge 1$）。自然数

$$
N := 4 p_1 p_2 \\cdots p_r - 1
$$

を考える。$p_1 \\ge 3$より$N \\ge 11$である。$N$は奇数なので素因数$2$を持たず、上より$N$は奇素数の積

$$
N = q_1 q_2 \\cdots q_s \\qquad (q_j \\in \\mathcal{P},\\ q_j \\ge 3)
$$

と書ける。奇素数は$4$で割った余りが$1$か$3$のいずれかである。もしすべての$q_j$が$q_j \\equiv 1 \\pmod 4$であったとすると、乗法により

$$
N = q_1 q_2 \\cdots q_s \\equiv 1 \\cdot 1 \\cdots 1 = 1 \\pmod 4
$$

とならなければならないが、定義より$N \\equiv -1 \\equiv 3 \\pmod 4$であるため矛盾する。したがって、少なくとも$1$つの素因数$q_j$は$q_j \\equiv 3 \\pmod 4$を満たす。

ところが$q_j \\in \\{p_1, \\dots, p_r\\}$とすると$q_j \\mid 4 p_1 \\cdots p_r$かつ$q_j \\mid N$より$q_j \\mid (4 p_1 \\cdots p_r - N) = 1$となり不可能である。ゆえに$q_j$は$\\{p_1, \\dots, p_r\\}$に含まれない新しい$4n+3$型の素数となり、矛盾する。よって$4n+3$型の素数は無数に存在する。

**$4n+1$型で同じ論法が破綻する理由**

$4n+3$型の数同士を2個掛けると$(4a+3)(4b+3) = 4(4ab+3a+3b+2)+1 \\equiv 1 \\pmod 4$となるため、$N \\equiv 1 \\pmod 4$を作っても、その素因数が「$4n+3$型ばかり偶数個」である可能性を排除できない（例：$N = 4(5)+1 = 21 = 3 \\times 7$は$4n+3$型の素因数しか持たない）。そのため、$4n+1$型では平方数の和$4(p_1\\cdots p_r)^2+1$のような別の構造が必要になる。$\\blacksquare$
:::

---

<a id="exr-1-3"></a>
### 問題 1.3（証明｜★★☆）
$6$で割って$5$余る素数（$p \\equiv 5 \\pmod 6$）は無数に存在することを証明せよ。

::: details ヒント
$2, 3$以外の素数は$6$で割った余りが$1$または$5$である。<!--ex:preface#exr-1-2|問題 {n}.2-->[問題 1.2](#exr-1-2)<!--/ex-->と同様に、$6k+1$型の数同士の積が$6k+1$型になることを使おう。
:::

::: details 解答
$6$で割って$5$余る素数が有限個$\\{p_1, p_2, \\dots, p_r\\}$しかないと仮定する（$5$があるので空でない）。

$$
N := 6 p_1 p_2 \\cdots p_r - 1
$$

とおく。$p_1 \\ge 5$より$N \\ge 29$であり、<!--ex:preface#exr-1-2|問題 {n}.2-->[問題 1.2](#exr-1-2)<!--/ex-->の解答冒頭で示した通り$N$は素数の積$N = q_1 \\cdots q_s$で表せる。ここで$N$は$6$の倍数より$1$小さいため$2$でも$3$でも割り切れず、すべての素因数$q_j$は$q_j \\ge 5$を満たす。よって各$q_j$は$6$で割った余りが$1$または$5$（すなわち$-1$）である。

もしすべての$q_j$が$q_j \\equiv 1 \\pmod 6$なら積$N \\equiv 1 \\pmod 6$となるが、$N \\equiv 5 \\pmod 6$に反する。したがって少なくとも1つの$q_j$は$q_j \\equiv 5 \\pmod 6$である。しかし$q_j \\in \\{p_1, \\dots, p_r\\}$とすると$q_j \\mid (6 p_1 \\cdots p_r - N) = 1$となり矛盾する。ゆえに$6n+5$型の素数は無数に存在する。$\\blacksquare$
:::

---

<a id="exr-1-4"></a>
### 問題 1.4（証明・計算｜★★☆）
<!--ref:preface#prop-1-1|命題 {n}.1-->[命題 1.1](../chapters/ch01-preface.md#prop-1-1)<!--/ref-->では$(N+1)! + 2, \\dots, (N+1)! + (N+1)$によって長さ$N$の素数砂漠を作ったが、最小公倍数$L_N := \\operatorname{lcm}(2, 3, \\dots, N+1)$を用いれば、$(N+1)! + 2$と同じか、より小さな数（特に$N \\ge 3$では真に小さな数）から始まる長さ$N$の素数砂漠が作れる。
1. $L_N + 2, L_N + 3, \\dots, L_N + (N+1)$がすべて合成数であることを示し、さらに$N = 1, 2$では$L_N = (N+1)!$となる一方、$N \\ge 3$では$L_N < (N+1)!$が成り立つことを示せ。
2. $N = 6$のとき$(N+1)! + 2$と$L_N + 2$の値を比較し、さらに<!--ex:preface#exr-1-1|問題 {n}.1-->[問題 1.1](#exr-1-1)<!--/ex-->で見つけた$100$以下の長さ7の素数砂漠と大きさを比べよ。

::: details ヒント
最小公倍数の定義より、各$k \\in \\{2, 3, \\dots, N+1\\}$に対して$k \\mid L_N$が成り立つ。$N \\ge 3$のときは$N+1 \\ge 4$であるから、$(N+1)!/2$がすでに$2, 3, \\dots, N+1$すべての公倍数になっていることに注目すると、素因数分解の一意性を使わずに$L_N \\le (N+1)!/2 < (N+1)!$が示せる。$N=6$のとき$\\operatorname{lcm}(2,3,4,5,6,7) = 420$である。
:::

::: details 解答
1. 最小公倍数の定義より、任意の$k \\in \\{2, 3, \\dots, N+1\\}$について$k \\mid L_N$が成り立つ。したがって$k \\mid (L_N + k)$であり、$L_N \\ge 2$より$2 \\le k < L_N + k$であるから、$L_N + k$は$1$と自分自身以外の正の約数$k$を持つ合成数である。

   また、$N = 1$のとき$L_1 = \\operatorname{lcm}(2) = 2 = 2!$、$N = 2$のとき$L_2 = \\operatorname{lcm}(2, 3) = 6 = 3!$である。一方$N \\ge 3$のときは$N + 1 \\ge 4$であるから、自然数$M := (N+1)!/2$を考えると、各$k \\in \\{3, \\dots, N+1\\}$は積$1 \\cdot 3 \\cdot 4 \\cdots (N+1) = M$の因子として残るため$k \\mid M$であり、$k = 2$についても因子$4$が残っているため$2 \\mid 4 \\mid M$が成り立つ。よって$M$は$2, 3, \\dots, N+1$の正の公倍数であり、最小公倍数の最小性から$L_N \\le (N+1)!/2 < (N+1)!$が従う。
2. $N = 6$のとき、$7! = 5040$なので<!--ref:preface#prop-1-1|命題 {n}.1-->[命題 1.1](../chapters/ch01-preface.md#prop-1-1)<!--/ref-->の構成は$5042, 5043, \\dots, 5047$を与える。一方、$L_6 = \\operatorname{lcm}(2,3,4,5,6,7) = 420$なので、$422, 423, \\dots, 427$というずっと小さな長さ6の素数砂漠が得られる。しかし実際には$100$以下ですでに$90, 91, \\dots, 96$という長さ7の素数砂漠が現れており、一般の構成法が与える上界と実際の最初の出現位置との間には大きな隔たりがある。$\\blacksquare$
:::

---

<a id="exr-1-5"></a>
### 問題 1.5（計算・証明｜★★☆）
オフセット付き対数積分$\\operatorname{Li}(x) = \\int_2^x \\frac{dt}{\\log t}\\ (x \\ge 2)$について、次を示せ。
1. 部分積分により、すべての$x \\ge 2$に対して次が成り立つこと：

   $$
   \\operatorname{Li}(x) = \\frac{x}{\\log x} - \\frac{2}{\\log 2} + \\int_2^x \\frac{dt}{(\\log t)^2}.
   $$

2. $x \\to \\infty$のとき、$\\operatorname{Li}(x)$と$\\frac{x}{\\log x}$の差$\\operatorname{Li}(x) - \\frac{x}{\\log x}$が正の無限大に発散すること（さらに詳しい相対誤差の漸近展開は<!--ch:prime-map-->[第3章](../chapters/ch03-chebyshev-and-prime-error.md)<!--/ch-->で扱う）。

::: details ヒント
1. $\\int_2^x 1 \\cdot \\frac{1}{\\log t}\\,dt$と見て、$1 = (t)'$として部分積分を行う。
2. $\\int_2^x \\frac{dt}{(\\log t)^2}$を$t \\ge \\sqrt{x}$の区間などで下から評価すれば、$\\frac{\\sqrt{x}}{(\\log x)^2}$のような無限大に発散する下界が作れる。
:::

::: details 解答
1. 区間$[2, x]$上で$t \\mapsto t$と$t \\mapsto \\frac{1}{\\log t}$はともに$C^1$級であり、$\\frac{d}{dt}\\left(\\frac{1}{\\log t}\\right) = -\\frac{1}{t(\\log t)^2}$であるから、部分積分公式より

   $$
   \\begin{aligned}
   \\operatorname{Li}(x) = \\int_2^x (t)' \\frac{1}{\\log t}\\,dt
   &= \\left[\\frac{t}{\\log t}\\right]_2^x - \\int_2^x t\\left(-\\frac{1}{t(\\log t)^2}\\right)\\,dt \\\\
   &= \\frac{x}{\\log x} - \\frac{2}{\\log 2} + \\int_2^x \\frac{dt}{(\\log t)^2}.
   \\end{aligned}
   $$

2. $x > 4$とする。積分の被積分関数$\\frac{1}{(\\log t)^2}$は常に正であり、区間$[\\sqrt{x}, x] \\subset [2, x]$上で$0 < \\log t \\le \\log x$より$\\frac{1}{(\\log t)^2} \\ge \\frac{1}{(\\log x)^2}$が成り立つ。したがって

   $$
   \\frac{x - \\sqrt{x}}{(\\log x)^2} \\le \\int_{\\sqrt{x}}^x \\frac{dt}{(\\log t)^2} \\le \\int_2^x \\frac{dt}{(\\log t)^2}.
   $$

   $x \\to \\infty$のとき$\\frac{x - \\sqrt{x}}{(\\log x)^2} \\to +\\infty$であるから（任意の$k$に対して$e^u / u^k \\to \\infty\\ (u=\\log x\\to\\infty)$）、1.の等式より

   $$
   \\operatorname{Li}(x) - \\frac{x}{\\log x} = -\\frac{2}{\\log 2} + \\int_2^x \\frac{dt}{(\\log t)^2} \\longrightarrow +\\infty \\quad (x \\to \\infty).
   $$

   よって$\\operatorname{Li}(x)$と$\\frac{x}{\\log x}$の差は$x \\to \\infty$で正の無限大に発散する。

   なお、「絶対差$\\operatorname{Li}(x) - \\frac{x}{\\log x}$が$+\\infty$に発散すること」と「比$\\frac{\\operatorname{Li}(x)}{x/\\log x}$が$1$に収束すること（相対誤差が$0$に近づくこと）」は矛盾せず両立する。実際、$x > 4$で積分を$[2, \\sqrt{x}]$と$[\\sqrt{x}, x]$に分けると、$[2, \\sqrt{x}]$では$\\frac{1}{(\\log t)^2} \\le \\frac{1}{(\\log 2)^2}$、$[\\sqrt{x}, x]$では$\\log t \\ge \\frac{1}{2}\\log x$より$\\frac{1}{(\\log t)^2} \\le \\frac{4}{(\\log x)^2}$なので、$\\int_2^x \\frac{dt}{(\\log t)^2} \\le \\frac{\\sqrt{x}}{(\\log 2)^2} + \\frac{4x}{(\\log x)^2}$と上から評価できる。これを$\\frac{x}{\\log x}$で割れば相対差は$O\\bigl(\\frac{1}{\\log x}\\bigr) \\to 0\\ (x \\to \\infty)$に縮むが、割る前の絶対差そのものは少なくとも$\\frac{x - \\sqrt{x}}{(\\log x)^2} - \\frac{2}{\\log 2}$以上で$+\\infty$へ発散するのである（<!--ref:preface#table-1-1|§{n}.2の比較表-->[§1.2の比較表](../chapters/ch01-preface.md#table-1-1)<!--/ref-->で$x=10^8$のとき$x/\\log x$と$\\operatorname{Li}(x)$の間に約$33$万個の開きが生じているのはその具体例だが、2つの近似式のどちらが実際の素数個数$\\pi(x)$により近いかは本問の結論だけからは言えない）。$\\blacksquare$
:::
`,qe={"fig-01-02":pe,"ch01-log-integral":he,"fig-01-01":je};export{qe as figures,Ne as rawExerciseMarkdown,ke as rawMarkdown};
