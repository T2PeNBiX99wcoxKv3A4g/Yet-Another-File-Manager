const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/OverviewView-C8GB5d_Z.js","assets/dist-CYaT4qoF.js","assets/ConfirmDialog-CLUY05wP.js","assets/theme-DZeTjFF1.js","assets/theme--y6MTsAR.css","assets/textSearch-D2AW6y4z.js","assets/operations-qmp5qP82.js","assets/SettingsView-uCyUwWrb.js","assets/GalleryView-Rq81Cbx3.js","assets/RecycleView-BLqsdnoC.js","assets/HistoryView-CNdzrRwg.js","assets/PickerWindow-CCJaJUMx.js"])))=>i.map(i=>d[i]);
import{C as e,D as t,E as n,O as r,S as i,T as a,_ as o,a as s,b as c,c as l,f as u,h as d,k as f,l as p,m,p as h,r as g,s as _,u as v,v as y,w as b,x,y as S}from"./theme-DZeTjFF1.js";import{A as C,C as w,E as T,P as E,S as D,_ as O,b as k,g as ee,i as A,j as te,k as ne,m as re,p as ie,r as ae,u as j,v as oe,y as M}from"./dist-CYaT4qoF.js";import{A as se,C as ce,Ct as le,D as ue,E as de,G as fe,H as pe,I as me,K as he,N as ge,P as _e,Q as ve,R as N,T as ye,V as be,Z as P,_t as xe,a as Se,at as Ce,b as we,bt as Te,c as Ee,d as F,dt as De,et as Oe,f as ke,ft as Ae,g as je,gt as Me,ht as Ne,i as Pe,j as Fe,k as Ie,l as Le,lt as Re,mt as ze,n as I,o as L,pt as Be,q as Ve,r as He,rt as Ue,s as We,st as Ge,t as Ke,tt as qe,u as Je,vt as Ye,w as Xe,x as Ze,xt as Qe,y as $e,yt as et}from"./ConfirmDialog-CLUY05wP.js";import{A as tt,C as nt,D as rt,E as it,F as at,M as ot,N as st,O as ct,P as lt,S as ut,T as dt,_ as ft,a as pt,b as mt,c as ht,d as gt,f as _t,g as vt,h as yt,i as bt,j as xt,k as R,l as St,m as Ct,n as wt,o as Tt,p as Et,r as Dt,s as Ot,t as kt,u as At,v as jt,w as Mt,x as Nt,y as Pt}from"./operations-qmp5qP82.js";var z=E(te(),1),B=r(),Ft=new Map,It=new Map,Lt=new Set,Rt=new Set,zt=new Map;async function Bt(e){if(T.available){if(Lt.has(e))Rt.add(e);else{Lt.add(e);try{let t=It.get(e)??0,n=await T.request(`app.ping.pending`,{type:e,since:t});It.set(e,n.version??t);for(let t of n.items??[]){let n;try{n=JSON.parse(t.json)}catch{continue}for(let t of[...Ft.get(e)??[]])try{t(n)}catch{}}}catch{}finally{Lt.delete(e),Rt.delete(e)&&Bt(e)}}}}function Vt(e,t){let n=Ft.get(e);n||(n=new Set,Ft.set(e,n));let r=e=>t(e);return n.add(r),!zt.has(e)&&T.available&&zt.set(e,T.on(t=>{t.type===e&&Bt(e)})),n.size===1&&Bt(e),()=>{n.delete(r),n.size>0||(Ft.delete(e),zt.get(e)?.(),zt.delete(e))}}var Ht={managed:0,private:0,workingSet:0,available:0};async function Ut(){return T.available?await T.request(`app.memory`):Ht}async function V(){return T.available?await T.request(`app.memory.trim`):Ht}async function Wt(){return T.available?(await T.request(`app.memory.webview`)).ok===!0:!1}async function Gt(){T.available&&await T.request(`app.openCrashDumps`)}var Kt={registered:!1,pathMatches:!1,registeredPath:null};async function qt(){return T.available?await T.request(`app.scheme`):Kt}async function Jt(e){return T.available?await T.request(`app.scheme.set`,{enabled:e}):Kt}var Yt={supported:!1,mode:`none`,active:!1,error:null};async function Xt(){return T.available?await T.request(`app.startup`):Yt}async function Zt(e){return T.available?await T.request(`app.startup.set`,{mode:e}):Yt}async function Qt(){return T.available?(await T.request(`app.tasks`)).tasks:[]}async function $t(){T.available&&await T.request(`app.tasks.clear`)}async function en(e,t){return T.available?(await T.request(`app.tasks.start`,{kind:e,label:t})).id??null:null}async function tn(e,t=null){T.available&&e&&await T.request(`app.tasks.finish`,{id:e,failed:t!==null,error:t})}var nn={};function rn(e){let t={};for(let[n,r]of Object.entries(e??{}))t[n]=on(r);nn=t,dn=un(nn,`openInNewTab`)}function an(){return{...nn}}function on(e){return(e??``).split(`|`).map(e=>e.trim()).filter(Boolean)}function sn(e){return e.join(`|`)}function cn(e){let t={};for(let[n,r]of Object.entries(e))t[n]=sn(r);return t}function ln(e){let t={...nn};for(let[n,r]of Object.entries(e??{}))n in t&&(t[n]=on(r));return t}function H(e,t,n){return e[t]?.includes(n)??!1}function un(e,t){return e[t]?.[0]??``}var dn=``;function fn(e){dn=e.trim()}function pn(e){let t=dn.split(`+`).filter(Boolean);return t.length!==0&&t.every(t=>t===`ctrl`?e.ctrlKey:t===`alt`?e.altKey:t===`shift`&&e.shiftKey)}function mn(e){let t=[];e.ctrlKey&&t.push(`ctrl`),e.altKey&&t.push(`alt`),e.shiftKey&&t.push(`shift`),e.metaKey&&t.push(`meta`);let n=e.key.toLowerCase();return n!==`control`&&n!==`alt`&&n!==`shift`&&n!==`meta`&&t.push(n===` `?`space`:n),t.join(`+`)}function hn(e){return e.split(`+`).filter(Boolean).map(e=>gn[e]??(e.length===1?e.toUpperCase():e.charAt(0).toUpperCase()+e.slice(1))).join(` + `)}function U(e){return(e??[]).filter(Boolean).map(hn).join(` / `)}var gn={arrowleft:`←`,arrowright:`→`,arrowup:`↑`,arrowdown:`↓`,backspace:`Backspace`,delete:`delete`,enter:`Enter`,escape:`Esc`,space:`Space`,tab:`Tab`};function _n(e){return e instanceof HTMLElement?e.isContentEditable||[`INPUT`,`TEXTAREA`,`SELECT`].includes(e.tagName):!1}var vn={open:!1,query:``,mode:`dim`,matchCase:!1,regex:!1},yn={query:``,mode:`dim`,matchCase:!1,regex:!1,currentPath:null};function bn(e,t){if(t.query.length===0)return[];if(!t.regex){let n=t.matchCase?e:e.toLowerCase(),r=Cn(t),i=[],a=0;for(;;){let e=n.indexOf(r,a);if(e<0)break;i.push([e,e+r.length]),a=e+Math.max(r.length,1)}return i.length>0?i:null}let n=En(t);if(n===null)return null;let r=[];for(let t of e.matchAll(n))t[0].length!==0&&t.index!==void 0&&r.push([t.index,t.index+t[0].length]);return r.length>0?r:null}var xn=`\0`,Sn=``;function Cn(e){return e.query!==xn&&(xn=e.query,Sn=e.query.toLowerCase()),Sn}var wn=`\0`,Tn=null;function En(e){let t=`${e.matchCase?`1`:`0`}\0${e.query}`;if(t===wn)return Tn;wn=t;try{Tn=new RegExp(e.query,e.matchCase?`g`:`gi`)}catch{Tn=null}return Tn}function Dn(e,t){return bn(e,t)!==null}var On=[{kind:`image`,label:`images`},{kind:`video`,label:`videos`},{kind:`document`,label:`documents`},{kind:`audio`,label:`audio`},{kind:`design`,label:`design_files`}],kn={image:new Set([`.jpg`,`.jpeg`,`.png`,`.gif`,`.webp`,`.bmp`,`.avif`,`.heic`,`.heif`,`.tif`,`.tiff`,`.svg`,`.ico`,`.tga`,`.dds`,`.hdr`,`.exr`,`.pcx`,`.dib`,`.jxl`,`.jpe`,`.jfif`,`.apng`]),video:new Set([`.mp4`,`.m4v`,`.mov`,`.wmv`,`.avi`,`.mkv`,`.webm`,`.mpg`,`.mpeg`,`.3gp`,`.3g2`,`.ts`,`.m2ts`,`.mts`,`.flv`,`.ogv`,`.asf`,`.vob`,`.rm`,`.rmvb`]),document:new Set([`.pdf`,`.xps`,`.oxps`,`.doc`,`.docx`,`.xls`,`.xlsx`,`.ppt`,`.pptx`,`.odt`,`.ods`,`.odp`]),audio:new Set([`.mp3`,`.m4a`,`.aac`,`.flac`,`.wav`,`.ogg`,`.oga`,`.opus`,`.wma`]),design:new Set([`.psd`,`.psb`,`.ai`,`.eps`])};function An(e){let t=Mn(e);for(let{kind:e}of On)if(kn[e].has(t))return e;return null}function jn(e){return An(e)!==null}function Mn(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t).toLowerCase():``}var Nn=(0,z.createContext)({places:{},useIcons:!1}),Pn=Nn.Provider;function Fn(){return(0,z.useContext)(Nn)}function In(e,t){return e.places[i(t)]}function Ln(e,t,n){return In(e,t)?.name||n}var W=w(),Rn=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M3 10.5 12 3l9 7.5`}),(0,W.jsx)(`path`,{d:`M5.5 9.5V21h13V9.5`}),(0,W.jsx)(`path`,{d:`M9.5 21v-6h5v6`})]}),zn=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2.5h7.5A2.5 2.5 0 0 1 21 10v7.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z`})}),Bn=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M6 3h8l4 4v14H6z`}),(0,W.jsx)(`path`,{d:`M14 3v4h4`})]}),Vn=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:7,rx:2,width:18,x:3,y:5}),(0,W.jsx)(`rect`,{height:7,rx:2,width:18,x:3,y:12}),(0,W.jsx)(`path`,{d:`M7 8.5h.01M7 15.5h.01`})]}),Hn=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`circle`,{cx:11,cy:11,r:7}),(0,W.jsx)(`path`,{d:`m20 20-3.5-3.5`})]}),Un=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M12 19V5`}),(0,W.jsx)(`path`,{d:`m5 12 7-7 7 7`})]}),Wn=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M20 11a8 8 0 1 0-2.3 5.7`}),(0,W.jsx)(`path`,{d:`M20 4v7h-7`})]}),Gn=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M12 5v14`}),(0,W.jsx)(`path`,{d:`M5 12h14`})]}),Kn=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M19 12H5`}),(0,W.jsx)(`path`,{d:`m12 19-7-7 7-7`})]}),qn=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M5 12h14`}),(0,W.jsx)(`path`,{d:`m12 5 7 7-7 7`})]}),Jn=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`currentColor`,...e,children:(0,W.jsx)(`path`,{d:`M9.2 4.6 19.8 12 9.2 19.4z`})}),Yn=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`circle`,{cx:12,cy:12,r:3.2}),(0,W.jsx)(`path`,{d:`M19.5 13.6a7.6 7.6 0 0 0 0-3.2l1.7-1.3-1.9-3.3-2 .8a7.6 7.6 0 0 0-2.8-1.6L14.2 3h-3.8l-.3 2a7.6 7.6 0 0 0-2.8 1.6l-2-.8-1.9 3.3 1.7 1.3a7.6 7.6 0 0 0 0 3.2l-1.7 1.3 1.9 3.3 2-.8a7.6 7.6 0 0 0 2.8 1.6l.3 2h3.8l.3-2a7.6 7.6 0 0 0 2.8-1.6l2 .8 1.9-3.3z`})]}),Xn=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M9 3h6l-1 6 3 3H7l3-3z`}),(0,W.jsx)(`path`,{d:`M12 12v8`})]}),Zn=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M8.5 6h11M8.5 12h11M8.5 18h11`}),(0,W.jsx)(`path`,{d:`M4 6h.01M4 12h.01M4 18h.01`})]}),Qn=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:3.5,y:3.5,width:7,height:7,rx:1.5}),(0,W.jsx)(`rect`,{x:13.5,y:3.5,width:7,height:7,rx:1.5}),(0,W.jsx)(`rect`,{x:3.5,y:13.5,width:7,height:7,rx:1.5}),(0,W.jsx)(`rect`,{x:13.5,y:13.5,width:7,height:7,rx:1.5})]}),$n=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`circle`,{cx:12,cy:12,r:8.5}),(0,W.jsx)(`path`,{d:`M12 7.6V12l3.1 2`})]}),er=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:3.2,y:5,width:17.6,height:14,rx:2.4}),(0,W.jsx)(`path`,{d:`M8.4 9.8h5a3.1 3.1 0 0 1 0 6.2H8.2`}),(0,W.jsx)(`path`,{d:`M10.4 7.5 7.8 9.8l2.6 2.3`})]}),tr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M8 4h10.2A1.8 1.8 0 0 1 20 5.8v7.4`}),(0,W.jsx)(`rect`,{x:4,y:8.4,width:12.4,height:11.4,rx:2}),(0,W.jsx)(`path`,{d:`M8 12.2h4.4`})]}),nr=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`M3 12h3.8l2.3-5.5 3.8 11 2.3-5.5H21`})}),rr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M4 7h16`}),(0,W.jsx)(`path`,{d:`M9 7V4.5h6V7`}),(0,W.jsx)(`path`,{d:`M6.5 7l1 13h9l1-13`}),(0,W.jsx)(`path`,{d:`M10 11v6M14 11v6`})]}),ir=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`m5 12.5 4.5 4.5L19 6.5`})}),ar=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`m6 6 12 12M18 6 6 18`})}),or=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 128 128`,...e,children:[(0,W.jsxs)(`defs`,{children:[(0,W.jsxs)(`linearGradient`,{id:`yafm-icon-bg`,x1:0,x2:1,y1:0,y2:1,children:[(0,W.jsx)(`stop`,{offset:0,stopColor:`#4a7bf7`}),(0,W.jsx)(`stop`,{offset:1,stopColor:`#8b5cf6`})]}),(0,W.jsxs)(`linearGradient`,{id:`yafm-icon-line`,x1:0,x2:1,y1:0,y2:0,children:[(0,W.jsx)(`stop`,{offset:0,stopColor:`#6366f1`}),(0,W.jsx)(`stop`,{offset:1,stopColor:`#8b5cf6`})]})]}),(0,W.jsx)(`rect`,{fill:`url(#yafm-icon-bg)`,height:128,rx:30,width:128}),(0,W.jsx)(`path`,{d:`M34 46a9 9 0 0 1 9-9h18a9 9 0 0 1 9 9v6H34z`,fill:`#dbeafe`,opacity:.9}),(0,W.jsx)(`rect`,{fill:`#f8fafc`,height:44,rx:12,width:68,x:30,y:52}),(0,W.jsx)(`rect`,{fill:`url(#yafm-icon-line)`,height:7,rx:3.5,width:32,x:43,y:70})]}),sr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M6 3h9l4 4v14H6z`}),(0,W.jsx)(`path`,{d:`M15 3v4h4`}),(0,W.jsx)(`path`,{d:`M9 12h7M9 15h7M9 18h4`})]}),cr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`m8 8-4 4 4 4`}),(0,W.jsx)(`path`,{d:`m16 8 4 4-4 4`}),(0,W.jsx)(`path`,{d:`m13 5-2 14`})]}),G=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:16,rx:2.5,width:18,x:3,y:4}),(0,W.jsx)(`circle`,{cx:8.5,cy:9.5,r:1.4}),(0,W.jsx)(`path`,{d:`m4 17 5-5 4 4 3-3 4 4`})]}),K=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:14,rx:2.5,width:14,x:3,y:5}),(0,W.jsx)(`path`,{d:`m17 10 4-2.5v9L17 14z`})]}),lr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M9 17V6l10-2v10`}),(0,W.jsx)(`circle`,{cx:6.5,cy:17.5,r:2.5}),(0,W.jsx)(`circle`,{cx:16.5,cy:15.5,r:2.5})]}),q=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:16,rx:2.5,width:16,x:4,y:4}),(0,W.jsx)(`path`,{d:`M12 4v3M12 10v2M12 15v2`})]}),ur=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M6 3h9l4 4v14H6z`}),(0,W.jsx)(`path`,{d:`M15 3v4h4`}),(0,W.jsx)(`path`,{d:`M9 17v-5h1.5a1.5 1.5 0 0 1 0 3H9`})]}),J=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:16,rx:3,width:16,x:4,y:4}),(0,W.jsx)(`path`,{d:`m9 9 3 3-3 3M14 15h3`})]}),dr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M6 20 12 4l6 16`}),(0,W.jsx)(`path`,{d:`M8.5 14h7`})]}),fr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`ellipse`,{cx:12,cy:6.5,rx:7,ry:2.8}),(0,W.jsx)(`path`,{d:`M5 6.5v5c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8v-5`}),(0,W.jsx)(`path`,{d:`M5 11.5v5c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8v-5`})]}),pr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M6 3h8l4 4v14H6z`}),(0,W.jsx)(`path`,{d:`M9 12h6M9 15h6`})]}),mr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:16,rx:2.5,width:16,x:4,y:4}),(0,W.jsx)(`path`,{d:`M4 9h16M4 15h16M10 4v16`})]}),hr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:11,rx:2,width:16,x:4,y:4}),(0,W.jsx)(`path`,{d:`M12 15v4M8.5 21l3.5-3 3.5 3`})]}),gr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M6 3h9l4 4v14H6z`}),(0,W.jsx)(`path`,{d:`M15 3v4h4`}),(0,W.jsx)(`path`,{d:`M9 12h6M9 15h6M9 18h3`})]}),_r=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:7,rx:1.6,width:7,x:3.5,y:3.5}),(0,W.jsx)(`rect`,{height:7,rx:1.6,width:7,x:13.5,y:3.5}),(0,W.jsx)(`rect`,{height:7,rx:1.6,width:7,x:3.5,y:13.5}),(0,W.jsx)(`rect`,{height:7,rx:1.6,width:7,x:13.5,y:13.5})]}),vr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M4 20h4L20 8l-4-4L4 16z`}),(0,W.jsx)(`path`,{d:`m14 6 4 4`})]}),yr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:3.5,y:4,width:17,height:11.5,rx:2}),(0,W.jsx)(`path`,{d:`M8.5 20h7M12 15.5V20`})]}),br=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2.5h7.5A2.5 2.5 0 0 1 21 10v7.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z`}),(0,W.jsx)(`path`,{d:`M8 12.5h8M8 15.5h5`})]}),xr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M12 4v10`}),(0,W.jsx)(`path`,{d:`m8 10.5 4 4 4-4`}),(0,W.jsx)(`path`,{d:`M4.5 19.5h15`})]}),Sr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:16,rx:2.5,width:18,x:3,y:4}),(0,W.jsx)(`circle`,{cx:8.5,cy:9.5,r:1.4}),(0,W.jsx)(`path`,{d:`m4 17 5-5 4 4 3-3 4 4`})]}),Cr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M9 17V6l10-2v10`}),(0,W.jsx)(`circle`,{cx:6.5,cy:17.5,r:2.5}),(0,W.jsx)(`circle`,{cx:16.5,cy:15.5,r:2.5})]}),wr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:14,rx:2.5,width:14,x:3,y:5}),(0,W.jsx)(`path`,{d:`m17 10 4-2.5v9L17 14z`})]}),Tr=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z`})}),Er=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M4 5.5c2.5-1.1 5.2-.9 8 1v14c-2.8-1.9-5.5-2.1-8-1z`}),(0,W.jsx)(`path`,{d:`M20 5.5c-2.5-1.1-5.2-.9-8 1v14c2.8-1.9 5.5-2.1 8-1z`})]}),Dr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:3.5,y:7.5,width:17,height:12,rx:2}),(0,W.jsx)(`path`,{d:`M9 7.5V5.8C9 4.8 9.8 4 10.8 4h2.4c1 0 1.8.8 1.8 1.8v1.7`}),(0,W.jsx)(`path`,{d:`M3.5 12.5c2.6 1.2 5.4 1.8 8.5 1.8s5.9-.6 8.5-1.8`})]}),Or=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z`})}),kr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M7.5 8h9A4.5 4.5 0 0 1 21 12.5v.6a3.4 3.4 0 0 1-5.9 2.3L13.6 14h-3.2l-1.5 1.4A3.4 3.4 0 0 1 3 13.1v-.6A4.5 4.5 0 0 1 7.5 8z`}),(0,W.jsx)(`path`,{d:`M7.5 10.8v2.4M6.3 12h2.4`}),(0,W.jsx)(`circle`,{cx:16,cy:11.4,r:.7,fill:`currentColor`,stroke:`none`}),(0,W.jsx)(`circle`,{cx:17.6,cy:13,r:.7,fill:`currentColor`,stroke:`none`})]}),Ar=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M4 8.5A1.5 1.5 0 0 1 5.5 7h2.1l1.2-2h6.4l1.2 2h2.1A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z`}),(0,W.jsx)(`circle`,{cx:12,cy:12.8,r:3.2})]}),jr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:3.5,y:4.5,width:17,height:15,rx:2}),(0,W.jsx)(`path`,{d:`m7.2 9.8 2.6 2.4-2.6 2.4M12.8 15h4`})]}),Mr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:4,y:4,width:16,height:6.4,rx:1.4}),(0,W.jsx)(`rect`,{x:4,y:13.6,width:16,height:6.4,rx:1.4}),(0,W.jsx)(`path`,{d:`M7.6 7.2h.01M7.6 16.8h.01`})]}),Nr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`m12 3 8 4.3v9.4L12 21l-8-4.3V7.3z`}),(0,W.jsx)(`path`,{d:`m4 7.3 8 4.4 8-4.4M12 11.7V21`})]}),Pr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`circle`,{cx:12,cy:12,r:8.5}),(0,W.jsx)(`path`,{d:`M3.5 12h17`}),(0,W.jsx)(`path`,{d:`M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.2-3.6-8.5S9.6 5.9 12 3.5z`})]}),Fr=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`M12 20.3S4 15.6 4 10.6a4.3 4.3 0 0 1 8-2.2 4.3 4.3 0 0 1 8 2.2c0 5-8 9.7-8 9.7z`})}),Ir=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z`}),(0,W.jsx)(`path`,{d:`M8.5 10.5h7`})]}),Lr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,...e,children:[(0,W.jsx)(`rect`,{x:2.5,y:4.5,width:19,height:15,rx:2.5,fill:`none`,stroke:`currentColor`,strokeWidth:1.6}),(0,W.jsx)(`text`,{x:12,y:15.6,textAnchor:`middle`,fontFamily:`Segoe UI, Arial, sans-serif`,fontSize:8.5,fontWeight:700,fill:`currentColor`,stroke:`none`,children:`Aa
    `})]}),Rr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:8,y:8,width:12,height:12,rx:2}),(0,W.jsx)(`path`,{d:`M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2`})]}),Y=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`circle`,{cx:6,cy:6,r:2.5}),(0,W.jsx)(`circle`,{cx:6,cy:18,r:2.5}),(0,W.jsx)(`path`,{d:`M8 7.5 20 17M8 16.5 20 7`})]}),zr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M9 4h6l1 2h3v14H5V6h3z`}),(0,W.jsx)(`path`,{d:`M9 12h6M9 16h6`})]}),Br=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M12 16V4`}),(0,W.jsx)(`path`,{d:`m7 9 5-5 5 5`}),(0,W.jsx)(`path`,{d:`M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5`})]}),Vr=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`M8 5.5v13l10-6.5z`})}),X=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:3,y:4,width:18,height:16,rx:2}),(0,W.jsx)(`path`,{d:`M12 4v16`})]}),Hr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:3,y:4,width:18,height:16,rx:2}),(0,W.jsx)(`path`,{d:`M15 4v16`})]}),Ur=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`currentColor`,...e,children:[(0,W.jsx)(`circle`,{cx:5,cy:12,r:1.6}),(0,W.jsx)(`circle`,{cx:12,cy:12,r:1.6}),(0,W.jsx)(`circle`,{cx:19,cy:12,r:1.6})]}),Wr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:10,rx:2,width:14,x:5,y:10}),(0,W.jsx)(`path`,{d:`M8 10V7a4 4 0 0 1 8 0v3`}),(0,W.jsx)(`path`,{d:`M12 14v2`})]}),Gr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M10 13a5 5 0 0 0 7.07 0l2.12-2.12a5 5 0 0 0-7.07-7.07L11 4.93`}),(0,W.jsx)(`path`,{d:`M14 11a5 5 0 0 0-7.07 0L4.81 13.12a5 5 0 0 0 7.07 7.07L13 19.07`})]}),Kr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z`}),(0,W.jsx)(`circle`,{cx:12,cy:12,r:3})]}),qr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M10.6 5.2A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 3.9`}),(0,W.jsx)(`path`,{d:`M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7c1.9 0 3.6-.6 5.1-1.5`}),(0,W.jsx)(`path`,{d:`M9.9 9.9a3 3 0 0 0 4.2 4.2`}),(0,W.jsx)(`path`,{d:`m3 3 18 18`})]}),Jr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.83-.44-1.12-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h1.99c3.05 0 5.56-2.5 5.56-5.55C21.97 6.01 17.46 2 12 2z`}),(0,W.jsx)(`path`,{d:`M13.5 6.5h.01M17.5 10.5h.01M8.5 7.5h.01M6.5 12.5h.01`})]}),Yr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M20.5 13.3 11.2 4H4v7.2l9.3 9.3a1.4 1.4 0 0 0 2 0l5.2-5.2a1.4 1.4 0 0 0 0-2z`}),(0,W.jsx)(`path`,{d:`M8.2 8.2h.01`})]}),Xr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:2.5,y:5.5,width:19,height:13,rx:2.2}),(0,W.jsx)(`path`,{d:`M6.5 9.5h.01M10 9.5h.01M13.5 9.5h.01M17 9.5h.01M6.5 13h.01M17 13h.01M9 13.5h6`})]}),Z=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:3.5,y:3.5,width:17,height:17,rx:4.5}),(0,W.jsx)(`path`,{d:`m12 7.2 1.5 3.3 3.3 1.5-3.3 1.5-1.5 3.3-1.5-3.3L7.2 12l3.3-1.5z`})]}),Zr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M4 7h16`}),(0,W.jsx)(`path`,{d:`M9.5 7V5.2c0-.7.5-1.2 1.2-1.2h2.6c.7 0 1.2.5 1.2 1.2V7`}),(0,W.jsx)(`path`,{d:`m6.6 7 .9 12a1.6 1.6 0 0 0 1.6 1.5h5.8a1.6 1.6 0 0 0 1.6-1.5l.9-12`}),(0,W.jsx)(`path`,{d:`m10.2 11.2 3.6 3.6M13.8 11.2l-3.6 3.6`})]}),Qr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M8.5 20.5H20.5`}),(0,W.jsx)(`path`,{d:`m14.2 4.1 5.7 5.7a1.5 1.5 0 0 1 0 2.1l-6.3 6.3a1.5 1.5 0 0 1-2.1 0l-5.7-5.7a1.5 1.5 0 0 1 0-2.1l6.3-6.3a1.5 1.5 0 0 1 2.1 0z`}),(0,W.jsx)(`path`,{d:`m9.9 7.8 6.6 6.6`})]}),$r=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`circle`,{cx:6,cy:5,r:2.2}),(0,W.jsx)(`circle`,{cx:6,cy:19,r:2.2}),(0,W.jsx)(`circle`,{cx:18,cy:7,r:2.2}),(0,W.jsx)(`path`,{d:`M6 7.2v9.6`}),(0,W.jsx)(`path`,{d:`M18 9.2v.8a4 4 0 0 1-4 4H6`})]});function Q(e,t){return({size:n=t,...r})=>(0,W.jsx)(e,{"aria-hidden":!0,height:n,width:n,...r})}var ei=Q(Rn,18),ti=Q(zn,18),ni=Q(Bn,18),ri=Q(Vn,18),ii=Q(Hn,16),ai=Q(Un,16),oi=Q(Wn,16),si=Q(Gn,16),ci=Q(Kn,16),li=Q(qn,16),ui=Q(Jn,12),di=Q(Yn,18),fi=Q(Xn,14),pi=Q(Zn,14),mi=Q(Qn,14),hi=Q($r,14),gi=Q($n,18),_i=Q(er,16),vi=Q(tr,16),yi=Q(nr,18),bi=Q(rr,18),xi=Q(ir,14),Si=Q(ar,14),Ci=Q(Kr,14),wi=Q(qr,14),Ti=Q(or,18),Ei=Q(sr,18),Di=Q(cr,18),Oi=Q(G,18),ki=Q(K,18),Ai=Q(lr,18),ji=Q(q,18),Mi=Q(ur,18),Ni=Q(J,18),Pi=Q(dr,18),Fi=Q(fr,18),Ii=Q(pr,18),Li=Q(mr,18),Ri=Q(hr,18),zi=Q(gr,18),Bi=Q(_r,18),Vi=Q(vr,16),Hi=Q(yr,18),Ui=Q(br,18),Wi=Q(xr,18),Gi=Q(Sr,18),Ki=Q(Cr,18),qi=Q(wr,18),Ji=Q(Tr,18),Yi=Q(Er,18),Xi=Q(Dr,18),Zi=Q(Or,18),Qi=Q(kr,18),$i=Q(Ar,18),ea=Q(jr,18),ta=Q(Mr,18),na=Q(Nr,18),ra=Q(Pr,18),ia=Q(Fr,18),aa=Q(Ir,14),oa=Q(Lr,14),sa=Q(Rr,16),ca=Q(Y,16),la=Q(zr,16),ua=Q(Br,16),da=Q(Vr,16),fa=Q(X,16),pa=Q(Hr,16),ma=Q(Ur,16),ha=Q(Wr,14),ga=Q(Jr,18),_a=Q(Yr,18),va=Q(Xr,18),ya=Q(Z,18),ba=Q(Zr,18),xa=Q(Qr,18),Sa=Q(Gr,14),Ca={file:ni,folder:ti,text:Ei,code:Di,image:Oi,video:ki,audio:Ai,archive:ji,pdf:Mi,executable:Ni,font:Pi,database:Fi,config:Ii,spreadsheet:Li,presentation:Ri,document:zi},wa={".png":`image`,".jpg":`image`,".jpeg":`image`,".gif":`image`,".webp":`image`,".bmp":`image`,".svg":`image`,".ico":`image`,".avif":`image`,".tif":`image`,".tiff":`image`,".mp4":`video`,".mkv":`video`,".avi":`video`,".mov":`video`,".webm":`video`,".wmv":`video`,".flv":`video`,".m4v":`video`,".mpg":`video`,".mpeg":`video`,".mp3":`audio`,".flac":`audio`,".wav":`audio`,".ogg":`audio`,".m4a":`audio`,".aac":`audio`,".wma":`audio`,".opus":`audio`,".zip":`archive`,".rar":`archive`,".7z":`archive`,".tar":`archive`,".gz":`archive`,".bz2":`archive`,".xz":`archive`,".zst":`archive`,".iso":`archive`,".cs":`code`,".js":`code`,".mjs":`code`,".ts":`code`,".tsx":`code`,".jsx":`code`,".py":`code`,".java":`code`,".kt":`code`,".rs":`code`,".go":`code`,".c":`code`,".h":`code`,".cpp":`code`,".hpp":`code`,".csproj":`code`,".sln":`code`,".json":`code`,".xml":`code`,".yml":`code`,".yaml":`code`,".toml":`code`,".sh":`code`,".ps1":`code`,".bat":`code`,".cmd":`code`,".lua":`code`,".html":`code`,".css":`code`,".scss":`code`,".txt":`text`,".md":`text`,".log":`text`,".rtf":`document`,".pdf":`pdf`,".doc":`document`,".docx":`document`,".odt":`document`,".pages":`document`,".xls":`spreadsheet`,".xlsx":`spreadsheet`,".csv":`spreadsheet`,".ods":`spreadsheet`,".ppt":`presentation`,".pptx":`presentation`,".odp":`presentation`,".exe":`executable`,".msi":`executable`,".com":`executable`,".appimage":`executable`,".dll":`executable`,".lnk":`executable`,".ttf":`font`,".otf":`font`,".woff":`font`,".woff2":`font`,".db":`database`,".sqlite":`database`,".sqlite3":`database`,".mdb":`database`,".ini":`config`,".cfg":`config`,".conf":`config`,".env":`config`,".properties":`config`};function Ta(e){let t=e.lastIndexOf(`.`);return t>0?wa[e.slice(t).toLowerCase()]??`file`:`file`}function Ea({name:e,size:t}){let n=Ca[e??`file`]??ni;return(0,W.jsx)(n,{size:t})}var Da={file:`file`,folder:`folder`,text:`text_file`,code:`source_file`,image:`image`,video:`video_2`,audio:`audio`,archive:`archive`,pdf:`pdf`,executable:`application`,font:`font`,database:`database`,config:`configuration`,spreadsheet:`spreadsheet`,presentation:`presentation`,document:`document`};function Oa(e,t,n,r){let i=e.toLowerCase();if(i.endsWith(`.lnk`))return r(`shortcut`);if(i.endsWith(`.url`)||i.endsWith(`.website`))return r(`internet_shortcut`);if(n!=null)return r(t?`folder_link`:`symbolic_link`);if(t)return r(`folder`);let a=e.lastIndexOf(`.`),o=a>0&&a<e.length-1?e.slice(a+1).toUpperCase():``,s=r(Da[Ta(e)]??`file`);return o.length>0?`${o} ${s}`:r(`file`)}var ka=Date.now(),Aa=new Set,ja=null,Ma=()=>{ka=Date.now();for(let e of Aa)e()};function Na(e){return Aa.add(e),ja===null&&(ja=window.setInterval(Ma,1e3)),()=>{Aa.delete(e),Aa.size===0&&ja!==null&&(window.clearInterval(ja),ja=null)}}function Pa(){return ka}function Fa({value:e}){let t=(0,z.useSyncExternalStore)(Na,Pa);return(0,W.jsx)(W.Fragment,{children:o(e,t)})}var Ia=new Map,La=new Map,Ra=0;function za(){try{let e=new URLSearchParams(window.location.search).get(`state`);if(!e)return;let t=e.replace(/-/g,`+`).replace(/_/g,`/`),n=Uint8Array.from(atob(t),e=>e.charCodeAt(0)),r=JSON.parse(new TextDecoder().decode(n));for(let[e,t]of Object.entries(r))typeof t==`string`&&Ia.set(e,t)}catch{}}function Ba(e){return T.available?Ia.get(e)??null:localStorage.getItem(e)}function Va(e,t){T.available?(Ia.set(e,t),La.set(e,t),window.clearTimeout(Ra),Ra=window.setTimeout(Ha,200)):localStorage.setItem(e,t)}function Ha(){if(Ra=0,La.size===0)return;let e=Object.fromEntries(La);La.clear(),T.request(`ui.state.set`,{entries:e}).catch(()=>void 0)}function Ua(){if(La.size===0)return;let e=Object.fromEntries(La);La.clear(),T.request(`ui.state.set`,{entries:e}).catch(()=>void 0)}function Wa(e,t){let n=Ba(e);if(n===null||n===``)return t;let r=Number(n);return Number.isFinite(r)?r:t}function Ga(e,t){Va(e,String(t))}function Ka(e){try{return JSON.parse(Ba(e)??`null`)}catch{return null}}function qa(e,t){Va(e,JSON.stringify(t))}async function Ja(e,t,n){return T.available?(await T.request(`pick.open`,{mode:e,extensions:t,initial:n},2147483647))?.paths[0]??null:null}function Ya(e){return Ja(`folder`,[],e??``)}function Xa(e){return Ja(`file`,e??[],``)}async function Za(e,t){if(!T.available)return{ok:!1,error:`Git is unavailable in the browser preview.`};try{return await T.request(t?`git.unstage`:`git.stage`,{paths:e})}catch(e){return{ok:!1,error:e instanceof Error?e.message:String(e)}}}async function Qa(e,t=0,n=50){if(!T.available)throw Error(`Git is unavailable in the browser preview.`);return await T.request(`git.log`,{path:e,skip:t,limit:n})}var $a=[{extension:`.txt`,label:`text_file`},{extension:`.md`,label:`markdown_file`},{extension:`.json`,label:`json_file`},{extension:`.html`,label:`html_file`},{extension:`.css`,label:`css_file`},{extension:`.js`,label:`java_script_file`},{extension:`.ts`,label:`type_script_file`},{extension:`.cs`,label:`c_file`},{extension:`.py`,label:`python_file`},{extension:`.bat`,label:`batch_file`},{extension:`.ps1`,label:`power_shell_file`},{extension:`.csv`,label:`csv_file`},{extension:`.xml`,label:`xml_file`},{extension:`.yml`,label:`yaml_file`}],eo=null,to=0,no=new Set;function ro(){to+=1;for(let e of no)e()}function io(e){return no.add(e),()=>no.delete(e)}function ao(){return to}function oo(e){eo=e,ro()}function so(){return(0,z.useSyncExternalStore)(io,ao,ao),eo}var co=f(),lo=ne`
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
    background: rgba(var(--bg-rgb), var(--panel-alpha));
    backdrop-filter: var(--panel-blur);
    -webkit-backdrop-filter: var(--panel-blur);
    box-shadow: var(--shadow-panel);
`;function uo({x:e,y:t,items:n,quick:r=[],onClose:i}){let[a,o]=(0,z.useState)([]),s=(0,z.useRef)(void 0);if((0,z.useEffect)(()=>{let e=e=>e instanceof Element&&e.closest(`[data-yafm-menu]`)!==null,t=t=>{e(t.target)||i()},n=e=>{e.key===`Escape`&&i()},r=()=>i(),a=t=>{e(t.target)||i()};return window.addEventListener(`pointerdown`,t),window.addEventListener(`keydown`,n),window.addEventListener(`blur`,r),window.addEventListener(`resize`,r),window.addEventListener(`scroll`,a,!0),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`keydown`,n),window.removeEventListener(`blur`,r),window.removeEventListener(`resize`,r),window.removeEventListener(`scroll`,a,!0)}},[i]),(0,z.useEffect)(()=>()=>window.clearTimeout(s.current),[]),n.length===0&&r.length===0)return null;let c=Math.max(8,Math.min(e,window.innerWidth-280)),l=Math.max(8,Math.min(t,window.innerHeight-(n.length*32+76))),u=()=>window.clearTimeout(s.current),d=e=>{u(),s.current=window.setTimeout(()=>o(t=>t.slice(0,e)),180)},f=(e,t,n)=>{u();let r=e.currentTarget.getBoundingClientRect(),i=r.right+248>window.innerWidth?Math.max(8,r.left-248):r.right+4,a=Math.min(320,t.length*30+16),s=Math.max(8,Math.min(r.top,window.innerHeight-a-8));o(e=>[...e.slice(0,n),{items:t,left:i,top:s}])},p=e=>{i(),e.onSelect()},m=(e,t)=>{let n=[],r;return e.forEach((e,i)=>{e.group&&e.group!==r&&(n.length>0&&n.push((0,W.jsx)(xo,{},`group-rule-${i}`)),n.push((0,W.jsx)(bo,{children:e.group},`group-${i}`)),r=e.group),e.separatorBefore&&n.length>0&&n.push((0,W.jsx)(xo,{},`rule-${i}`));let a=(e.children?.length??0)>0;n.push((0,W.jsxs)(_o,{$danger:e.danger,$depth:e.depth,"data-shortcut":e.shortcut,disabled:e.disabled,onClick:n=>{a?f(n,e.children,t):p(e)},onPointerEnter:a?n=>f(n,e.children,t):void 0,onPointerLeave:a?()=>d(t):void 0,role:`menuitem`,title:e.tooltip??e.label,type:`button`,children:[(0,W.jsx)(vo,{children:e.loading?(0,W.jsx)(So,{}):e.icon}),(0,W.jsx)(yo,{children:e.label}),a?(0,W.jsx)(ui,{size:12}):e.checked&&(0,W.jsx)(xi,{size:12})]},`${e.label}-${i}`))}),n};return(0,co.createPortal)((0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(fo,{"data-yafm-menu":!0,onContextMenu:e=>e.preventDefault(),onPointerLeave:()=>d(0),role:`menu`,style:{left:c,top:l,maxHeight:Math.max(160,window.innerHeight-l-8)},children:[r.length>0&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(po,{children:r.map((e,t)=>(0,W.jsxs)(mo,{$danger:e.danger,"data-shortcut":e.shortcut,disabled:e.disabled,onClick:()=>p(e),title:e.label,type:`button`,children:[(0,W.jsx)(ho,{children:e.icon}),(0,W.jsx)(go,{children:e.label})]},`${e.label}-${t}`))}),(0,W.jsx)(xo,{})]}),m(n,0)]}),a.map((e,t)=>(0,W.jsx)(fo,{"data-yafm-menu":!0,onPointerEnter:u,onPointerLeave:()=>d(t),role:`menu`,style:{left:e.left,minWidth:240,top:e.top,maxHeight:Math.max(160,window.innerHeight-e.top-8)},children:m(e.items,t+1)},`${t}-${e.left}-${e.top}`))]}),document.body)}var fo=C.div`
    position: fixed;
    z-index: 5000;
    display: flex;
    flex-direction: column;
    min-width: 280px;
    max-height: calc(100vh - 16px);
    overflow-y: auto;
    padding: 6px;
    ${lo}
    ${He}
    transform-origin: top left;
`,po=C.div`
    display: flex;
    gap: 2px;
    padding: 3px;
`,mo=C.button`
    display: flex;
    flex: 1;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 3px;
    min-width: 48px;
    padding: 5px 4px;
    border: 0;
    border-radius: var(--radius-sm);
    background: transparent;
    color: ${({$danger:e})=>e?`#fca5a5`:`var(--text-secondary)`};
    cursor: pointer;
    transition: background 120ms ease, color 120ms ease;

    &:hover:not(:disabled) {
        background: var(--bg-card-hover);
        color: ${({$danger:e})=>e?`#fecaca`:`var(--text-primary)`};
    }

    &:disabled {
        opacity: 0.35;
        cursor: default;
    }
`,ho=C.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
`,go=C.span`
    max-width: 66px;
    overflow: hidden;
    font-size: 10px;
    line-height: 1.2;
    text-overflow: ellipsis;
    white-space: nowrap;
`,_o=C.button`
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    padding: 7px 10px 7px ${({$depth:e=0})=>10+e*14}px;
    border: 0;
    border-radius: var(--radius-sm);
    background: transparent;
    color: ${({$danger:e})=>e?`#fca5a5`:`var(--text-secondary)`};
    font: inherit;
    font-size: 13px;
    text-align: left;
    cursor: pointer;
    transition: background 120ms ease, color 120ms ease;

    &:hover:not(:disabled) {
        background: var(--bg-card-hover);
        color: ${({$danger:e})=>e?`#fecaca`:`var(--text-primary)`};
    }

    &:disabled {
        opacity: 0.4;
        cursor: default;
    }
`,vo=C.span`
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: var(--text-muted);

    img {
        display: block;
    }
`,yo=C.span`
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,bo=C.div`
    padding: 7px 10px 3px;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--text-muted);
`,xo=C.span`
    display: block;
    height: 1px;
    margin: 4px 8px;
    background: var(--border-color);
`,So=C.span`
    width: 10px;
    height: 10px;
    border: 1px solid var(--border-color-hover);
    border-top-color: var(--accent-primary);
    border-radius: 50%;
    animation: yafm-menu-spin 700ms linear infinite;

    @keyframes yafm-menu-spin {
        to {
            transform: rotate(360deg);
        }
    }
`;function Co({menu:e,directory:t,target:n,targets:r,shortcuts:a,canPaste:o=!1,onClose:s,onOpen:c,onOpenFile:l,onSelectEntry:u,onOpenExternally:d,onRename:f,onDelete:p,onCopy:m,onPaste:h,onCreateFolder:g,onCreateFile:_,creationOnly:b=!1,onRefresh:x,onAddToTray:C,onAddFavorite:w,onRemoveFavorite:T,favoritePaths:E,onExtractArchive:O,onOpenAsArchive:k,onAddToStartMenu:ee,allowCompression:A=!1,platform:te,onCompressTo:ne,onArchiveCreated:re,gitEntries:ie,onGitChanged:ae}){let j=D(),oe=so(),M=y(t),se=te===`windows`,[ce,le]=(0,z.useState)({verbs:[],safe:!0,loading:!1}),[ue,de]=(0,z.useState)({recommended:[],other:[],loading:!1}),[fe,pe]=(0,z.useState)(null),me=(0,z.useRef)(0),he=(0,z.useRef)(0),ge=e?.paths.length===1,_e=e?.background?t?[t]:[]:e?.paths??[],ve=e?.background?t||null:ge&&n?.isDirectory?n.path:null;if((0,z.useEffect)(()=>{if(!e){le({verbs:[],safe:!0,loading:!1}),de({recommended:[],other:[],loading:!1});return}let t=++me.current;le({verbs:[],safe:!0,loading:se&&_e.length>0&&!M}),se&&_e.length>0&&!M&&_t(_e).then(e=>{me.current===t&&le({...e,loading:!1})},()=>{me.current===t&&le({verbs:[],safe:!0,loading:!1})});let r=++he.current;!M&&ge&&n&&se?(de({recommended:[],other:[],loading:!0}),gt(n.path).then(e=>{he.current===r&&de({...e,loading:!1})},()=>{he.current===r&&de({recommended:[],other:[],loading:!1})})):de({recommended:[],other:[],loading:!1})},[e,ge,n?.path,n?.isDirectory,_e.length,M]),(0,z.useEffect)(()=>{if(!e||M||!ve){pe(null);return}let t=!0;return At(ve).then(e=>{t&&pe(e)},()=>{t&&pe(null)}),()=>{t=!1}},[e,ve,M]),!e)return null;let N=[],ye=[],be=new Set((E??[]).map(i)),P=e.background?t?[t]:[]:e.paths,xe=P.length>0&&P.every(e=>be.has(i(e))),Se=(e.background?[]:r??(n?[n]:e.paths.map(e=>({path:e,isDirectory:!1})))).filter(e=>!e.isDirectory&&S(e.path)).map(e=>e.path),Ce=()=>n?we(n.path,n.isDirectory):`Archive`,we=(e,t)=>{let n=v(e);if(t)return n||`Archive`;let r=n.lastIndexOf(`.`);return r>0?n.slice(0,r):n||`Archive`},Te=async(e,n=Ce())=>{let r=await wt(e,{directory:t,name:n,format:`zip`,level:5});r.ok&&r.path?re?.(r.path,!0):ke(r.error??j(`could_not_create_the_archive`))},Ee=async e=>{try{await navigator.clipboard.writeText(e.join(`
`))}catch{}},F=new Map(Object.entries(ie??{}).map(([e,t])=>[e.toLowerCase(),t])),De=e=>F.get(v(e).toLowerCase())??null,Oe=async(e,t)=>{let n=await Za(e,t);n.ok?ae?.():ke(n.error??j(`git_index_change_failed`))},Ae=async()=>{if(!ve||fe===null)return;let e=await Nt(ve,!fe);e.ok?(pe(e.enabled),x?.()):ke(e.error??j(`could_not_change_the_case_sensitivity`))},je=async(e,t,n,r,i=!1)=>{let a=n.replace(/[\\/]+$/,``),o=await bt(e,t,`${a}\\${r}`);if(!i&&!o.ok&&/exist/i.test(o.error??``))for(let n=1;n<=9&&(o=await bt(e,t,`${a}\\${To(r,n)}`),!o.ok&&/exist/i.test(o.error??``));n++);o.ok?x?.():ke(o.error??j(`could_not_create_the_link`))},Me=async e=>{if(!n)return;let r=await Ya(t);r&&await je(e,n.path,r,v(n.path),e.endsWith(`-copy`))},Ne=async e=>{let n=oe?.paths??[];for(let r of n){let n=e===`symbolic-file`&&r.isDirectory?`symbolic-folder`:e===`symbolic-folder`&&!r.isDirectory?`symbolic-file`:e;if(n===`hard`&&r.isDirectory)continue;let a=n===`smart-copy`||n===`smart-mirror`||n===`multi-version-smart-copy`||n===`hard-copy`||n===`symbolic-copy`;if(a&&!r.isDirectory)continue;let o=r.path.replace(/[\\/][^\\/]+$/,``),s=i(o)===i(t);await je(n,r.path,t,v(r.path),a&&!s)}},Pe=async()=>{let t=(await ht(e?.paths??[])).filter(e=>e.exists).map(e=>({path:e.path,isDirectory:e.isDirectory}));t.length>0&&oo({paths:t})},Fe=()=>{let e=oe?.paths??[];if(e.length===0)return[];let t=e.some(e=>!e.isDirectory),n=e.some(e=>e.isDirectory);return[{label:j(`cancel_selected_link`),icon:(0,W.jsx)(Si,{size:14}),onSelect:()=>oo(null)},...t?[{label:j(`hard_link`),icon:(0,W.jsx)(ni,{size:14}),separatorBefore:!0,onSelect:()=>void Ne(`hard`)}]:[],{label:j(`symbolic_link`),icon:(0,W.jsx)(ni,{size:14}),separatorBefore:!t,onSelect:()=>void Ne(`symbolic-file`)},...n?[...se?[{label:j(`directory_junction`),icon:(0,W.jsx)(ti,{size:14}),onSelect:()=>void Ne(`junction`)}]:[],{label:j(`smart_copy`),icon:(0,W.jsx)(sa,{size:14}),separatorBefore:!0,onSelect:()=>void Ne(`smart-copy`)},{label:j(`smart_mirror`),icon:(0,W.jsx)(sa,{size:14}),onSelect:()=>void Ne(`smart-mirror`)},{label:j(`multi_version_smart_copy`),icon:(0,W.jsx)(sa,{size:14}),onSelect:()=>void Ne(`multi-version-smart-copy`)},{label:j(`hardlink_copy`),icon:(0,W.jsx)(sa,{size:14}),separatorBefore:!0,onSelect:()=>void Ne(`hard-copy`)},{label:j(`symbolic_link_copy`),icon:(0,W.jsx)(sa,{size:14}),onSelect:()=>void Ne(`symbolic-copy`)}]:[]]};if(e.background){if(g&&ye.push({label:j(`new_folder`),icon:(0,W.jsx)(si,{size:16}),shortcut:U(a.newFolder),onSelect:g}),_||g){let e=[];g&&(e.push({label:j(`folder`),icon:(0,W.jsx)(ti,{size:14}),onSelect:()=>g(!1)}),!M&&se&&e.push({label:j(`case_sensitive_folder`),icon:(0,W.jsx)(oa,{size:14}),onSelect:()=>g(!0)})),_&&e.push(...$a.map((e,t)=>({label:`${j(e.label)} (${e.extension})`,icon:(0,W.jsx)(ni,{size:14}),separatorBefore:t===0,onSelect:()=>_(e.extension)}))),N.push({label:j(`new`),icon:(0,W.jsx)(si,{size:14}),children:e,onSelect:()=>void 0})}if(M||N.push({label:j(`create_link`),icon:(0,W.jsx)(ua,{size:14}),disabled:!oe,children:Fe(),onSelect:()=>void 0}),b)return(0,W.jsx)(uo,{items:N,onClose:s,quick:ye,x:e.x,y:e.y});!M&&c&&N.push({label:j(`open_in_new_tab`),icon:(0,W.jsx)(si,{size:14}),onSelect:()=>c(t,!0)}),N.push({label:j(`copy_as_path`),icon:(0,W.jsx)(sa,{size:14}),onSelect:()=>void Ee([t])}),C&&N.push({label:j(`add_to_file_tray`),icon:(0,W.jsx)(na,{size:14}),onSelect:()=>C([t])}),!M&&(xe?T:w)&&N.push({label:j(xe?`remove_from_favorites`:`add_to_favorites`),icon:xe?(0,W.jsx)(aa,{size:14}):(0,W.jsx)(ia,{size:14}),onSelect:()=>xe?T?.([t]):w?.([t])}),!M&&fe!==null&&N.push({label:j(`case_sensitive_names`),icon:(0,W.jsx)(oa,{size:14}),checked:fe,onSelect:()=>void Ae()}),!M&&A&&(N.push({label:j(`open_in_terminal`),icon:(0,W.jsx)(ea,{size:14}),onSelect:()=>void yt(t)}),N.push({label:j(se?`show_in_explorer`:`show_in_file_manager`),icon:(0,W.jsx)(ti,{size:14}),separatorBefore:!0,onSelect:()=>void nt(t)})),h&&ye.push({label:j(`paste`),icon:(0,W.jsx)(la,{size:16}),disabled:!o,shortcut:U(a.paste),onSelect:()=>h(t)}),M||ye.push({label:j(`properties`),icon:(0,W.jsx)(di,{size:16}),shortcut:U(a.properties),onSelect:()=>void Mt([t])})}else{if(u&&N.push({label:j(`choose`),icon:(0,W.jsx)(xi,{size:14}),onSelect:()=>{u(n?e.paths.length>1?[...e.paths]:[n.path]:[...e.paths])}}),c&&N.push({label:j(`open`),icon:(0,W.jsx)(li,{size:14}),onSelect:()=>{n?.isDirectory?c(n.path):n&&(d??l)?.(n.path)}}),n?.isDirectory&&(c&&N.push({label:j(`open_in_new_tab`),icon:(0,W.jsx)(si,{size:14}),onSelect:()=>c(n.path,!0)}),h&&N.push({label:j(`paste_into_folder`),icon:(0,W.jsx)(la,{size:14}),disabled:!o,onSelect:()=>h(n.path)}),M||N.push({label:j(`open_in_terminal`),icon:(0,W.jsx)(ea,{size:14}),onSelect:()=>void yt(n.path)})),!M&&ge&&n&&!n.isDirectory&&k&&N.push({label:j(`open_as_archive`),icon:(0,W.jsx)(ji,{size:14}),onSelect:()=>k(n.path)}),!M&&ae&&e.paths.length>0){let t=[],n=[];for(let r of e.paths){let e=De(r);e!==null&&e!==`!!`&&((e===`??`||e[1]!==`.`)&&n.push(r),e!==`??`&&e[0]!==`.`&&t.push(r))}let r=[];n.length>0&&r.push({label:j(`git_stage`),icon:(0,W.jsx)(hi,{size:14}),onSelect:()=>void Oe(n,!1)}),t.length>0&&r.push({label:j(`git_unstage`),icon:(0,W.jsx)(hi,{size:14}),onSelect:()=>void Oe(t,!0)}),r.length>0&&N.push({label:j(`git`),icon:(0,W.jsx)(hi,{size:14}),separatorBefore:!0,children:r,onSelect:()=>void 0})}if(!M&&Se.length>0&&O&&N.push({label:j(`extract_archive`),icon:(0,W.jsx)(ji,{size:14}),separatorBefore:!0,children:[{label:j(`extract_here`),icon:(0,W.jsx)(ji,{size:14}),onSelect:()=>O(Se,`here`)},{label:j(`extract_to_a_folder_named_after_the_archive`),icon:(0,W.jsx)(ji,{size:14}),onSelect:()=>O(Se,`named`)},{label:j(`auto_extract_to_the_current_folder`),icon:(0,W.jsx)(ji,{size:14}),onSelect:()=>O(Se,`auto`)},{label:j(`extract_here_and_delete`),icon:(0,W.jsx)(ji,{size:14}),separatorBefore:!0,onSelect:()=>O(Se,`here-delete`)},{label:j(`extract_to_a_folder_and_delete_archive`),icon:(0,W.jsx)(ji,{size:14}),onSelect:()=>O(Se,`named-delete`)},{label:j(`auto_extract_and_delete_archive`),icon:(0,W.jsx)(ji,{size:14}),onSelect:()=>O(Se,`auto-delete`)},{label:j(`extract_to`),icon:(0,W.jsx)(ti,{size:14}),separatorBefore:!0,onSelect:()=>O(Se,`choose`)}],onSelect:()=>void 0}),te===`windows`&&!M&&ge&&n&&ee&&N.push({label:j(`add_to_start_menu`),icon:(0,W.jsx)(Ji,{size:14}),separatorBefore:!0,children:[{label:j(`add_to_user_start_menu`),icon:(0,W.jsx)(Ji,{size:14}),onSelect:()=>ee(n.path,`user`,!1)},{label:j(`pin_to_user_start_menu`),icon:(0,W.jsx)(fi,{size:14}),onSelect:()=>ee(n.path,`user`,!0)},{label:j(`add_to_global_start_menu`),icon:(0,W.jsx)(ra,{size:14}),separatorBefore:!0,onSelect:()=>ee(n.path,`machine`,!1)},{label:j(`pin_to_global_start_menu`),icon:(0,W.jsx)(fi,{size:14}),onSelect:()=>ee(n.path,`machine`,!0)}],onSelect:()=>void 0}),!M&&se&&ge&&n){let e=[];if(ue.loading)e.push({label:j(`loading_apps`),loading:!0,disabled:!0,onSelect:()=>void 0});else{for(let t of ue.recommended)e.push({label:t.name,group:j(`suggested_apps`),icon:t.icon?(0,W.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,W.jsx)(Ni,{size:14}),onSelect:()=>void ft(n.path,t.path).then(e=>{e||vt(n.path)})});for(let t of ue.other)e.push({label:t.name,group:j(`other_apps`),icon:t.icon?(0,W.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,W.jsx)(Ni,{size:14}),onSelect:()=>void ft(n.path,t.path).then(e=>{e||vt(n.path)})})}e.push({label:j(`choose_another_app`),icon:(0,W.jsx)(Ni,{size:14}),separatorBefore:!0,onSelect:()=>void vt(n.path)}),N.push({label:j(`open_with_2`),icon:(0,W.jsx)(Ni,{size:14}),children:e,onSelect:()=>void vt(n.path)})}if(!M&&te===`windows`&&e.paths.length>0&&N.push({label:j(`share`),icon:(0,W.jsx)(ua,{size:14}),separatorBefore:!0,onSelect:()=>void ut(e.paths).then(e=>{e.ok||ke(e.error??j(`could_not_open_the_share_sheet`))})}),M||N.push({label:j(`compress`),icon:(0,W.jsx)(ji,{size:14}),separatorBefore:!0,children:[{label:j(`compress_to_zip`),icon:(0,W.jsx)(ji,{size:14}),onSelect:()=>void Te(e.paths)},{label:j(`compress_to`),icon:(0,W.jsx)(ji,{size:14}),onSelect:()=>ne?.(e.paths,Ce())}],onSelect:()=>void 0}),!M&&(e?.paths.length??0)>0){let e=[{label:j(`select_link_source`),icon:(0,W.jsx)(ua,{size:14}),onSelect:()=>void Pe()},...oe?[{label:j(`cancel_selected_link`),icon:(0,W.jsx)(Si,{size:14}),onSelect:()=>oo(null)}]:[],...ge&&n?n.isDirectory?[{label:j(`symbolic_link`),icon:(0,W.jsx)(ti,{size:14}),separatorBefore:!0,onSelect:()=>void Me(`symbolic-folder`)},...se?[{label:j(`directory_junction`),icon:(0,W.jsx)(ti,{size:14}),onSelect:()=>void Me(`junction`)}]:[],{label:j(`smart_copy`),icon:(0,W.jsx)(sa,{size:14}),separatorBefore:!0,onSelect:()=>void Me(`smart-copy`)},{label:j(`smart_mirror`),icon:(0,W.jsx)(sa,{size:14}),onSelect:()=>void Me(`smart-mirror`)},{label:j(`multi_version_smart_copy`),icon:(0,W.jsx)(sa,{size:14}),onSelect:()=>void Me(`multi-version-smart-copy`)},{label:j(`hardlink_copy`),icon:(0,W.jsx)(sa,{size:14}),separatorBefore:!0,onSelect:()=>void Me(`hard-copy`)},{label:j(`symbolic_link_copy`),icon:(0,W.jsx)(sa,{size:14}),onSelect:()=>void Me(`symbolic-copy`)}]:[{label:j(`symbolic_link`),icon:(0,W.jsx)(ni,{size:14}),separatorBefore:!0,onSelect:()=>void Me(`symbolic-file`)},{label:j(`hard_link`),icon:(0,W.jsx)(ni,{size:14}),onSelect:()=>void Me(`hard`)}]:[]];N.push({label:j(`create_link`),icon:(0,W.jsx)(ua,{size:14}),children:e,onSelect:()=>void 0})}!M&&n?.isDirectory&&fe!==null&&N.push({label:j(`case_sensitive_names`),icon:(0,W.jsx)(oa,{size:14}),checked:fe,onSelect:()=>void Ae()}),N.push({label:j(`copy_as_path`),icon:(0,W.jsx)(sa,{size:14}),onSelect:()=>void Ee(e.paths)}),C&&N.push({label:j(`add_to_file_tray`),icon:(0,W.jsx)(na,{size:14}),onSelect:()=>C(e.paths)}),!M&&(xe?T:w)&&N.push({label:j(xe?`remove_from_favorites`:`add_to_favorites`),icon:xe?(0,W.jsx)(aa,{size:14}):(0,W.jsx)(ia,{size:14}),onSelect:()=>xe?T?.(P):w?.(P)}),M||N.push({label:j(se?`show_in_explorer`:`show_in_file_manager`),icon:(0,W.jsx)(ti,{size:14}),separatorBefore:!0,onSelect:()=>void nt(P[0])}),m&&ye.push({label:j(`cut`),icon:(0,W.jsx)(ca,{size:16}),shortcut:U(a.cut),onSelect:()=>m(e.paths,!0)},{label:j(`copy`),icon:(0,W.jsx)(sa,{size:16}),shortcut:U(a.copy),onSelect:()=>m(e.paths,!1)}),ge&&n&&f&&ye.push({label:j(`rename`),icon:(0,W.jsx)(Vi,{size:16}),shortcut:U(a.rename),onSelect:()=>f(n.path)}),p&&ye.push({label:j(`delete`),icon:(0,W.jsx)(bi,{size:16}),danger:!0,shortcut:U(a.delete),onSelect:()=>p(e.paths)}),M||ye.push({label:j(`properties`),icon:(0,W.jsx)(di,{size:16}),shortcut:U(a.properties),onSelect:()=>void Mt(e.paths)})}if(ce.loading)N.push({label:j(`more_actions`),icon:(0,W.jsx)(Ni,{size:14}),loading:!0,disabled:!0,separatorBefore:!0,onSelect:()=>void 0});else if(ce.verbs.length>0){let e={items:[],children:new Map};for(let t of ce.verbs){let n=e;for(let e of t.groupPath??[]){let t=n.children.get(e);t||(t={items:[],children:new Map},n.children.set(e,t)),n=t}n.items.push(t)}let t=e=>{for(let t of e.items)if(t.groupIcon)return t.groupIcon;for(let n of e.children.values()){let e=t(n);if(e)return e}return null},n=e=>[...e.items.map(e=>({label:e.label,icon:(0,W.jsx)(wo,{source:e.icon}),disabled:!e.enabled,checked:e.checked,onSelect:()=>void St(_e,ce.safe,e.verb,e.offset)})),...[...e.children.entries()].map(([e,r])=>({label:e,icon:(0,W.jsx)(wo,{source:t(r)}),children:n(r),onSelect:()=>void 0}))];N.push({label:j(ce.safe?`more_actions`:`more_actions_extensions`),icon:(0,W.jsx)(Ni,{size:14}),separatorBefore:!0,children:n(e),onSelect:()=>void 0})}return(0,W.jsx)(uo,{items:N,onClose:s,quick:ye,x:e.x,y:e.y})}function wo({source:e}){if(!e)return null;if(e.startsWith(`data:`))return(0,W.jsx)(`img`,{alt:``,height:14,src:e,width:14});switch(e.startsWith(`icon:`)?e.slice(5):e){case`open`:return(0,W.jsx)(li,{size:14});case`document`:return(0,W.jsx)(zi,{size:14});case`cut`:return(0,W.jsx)(ca,{size:14});case`copy`:return(0,W.jsx)(sa,{size:14});case`paste`:return(0,W.jsx)(la,{size:14});case`trash`:return(0,W.jsx)(bi,{size:14});case`pencil`:return(0,W.jsx)(Vi,{size:14});case`gear`:return(0,W.jsx)(di,{size:14});case`star`:return(0,W.jsx)(Ji,{size:14});case`pin`:return(0,W.jsx)(fi,{size:14});case`executable`:return(0,W.jsx)(Ni,{size:14});case`share`:return(0,W.jsx)(ua,{size:14});case`arrow`:return(0,W.jsx)(li,{size:14});default:return(0,W.jsx)(Ti,{size:14})}}function To(e,t){let n=e.lastIndexOf(`.`);return n>0?`${e.slice(0,n)} (${t})${e.slice(n)}`:`${e} (${t})`}function Eo({value:e,options:t,onChange:n,disabled:r,width:i,icon:a,tooltip:o,zIndex:s=3200}){let c=D(),[l,u]=(0,z.useState)(null),d=(0,z.useRef)(null),f=t.find(t=>t.value===e)??t[0];return(0,z.useEffect)(()=>{if(!l)return;let e=()=>u(null),t=t=>{let n=t.target;n instanceof Node&&d.current?.contains(n)||n instanceof Element&&n.closest(`[data-select-menu]`)||e()},n=t=>{t.key===`Escape`&&e()};return window.addEventListener(`pointerdown`,t,!0),window.addEventListener(`keydown`,n,!0),window.addEventListener(`blur`,e),window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`pointerdown`,t,!0),window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`blur`,e),window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,e)}},[l]),(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(Do,{$icon:a!==void 0,"aria-expanded":l!==null,"aria-haspopup":`listbox`,disabled:r,onClick:()=>{if(l){u(null);return}let e=d.current?.getBoundingClientRect();if(!e)return;let n=t.length*31+10,r=e.bottom+4+n>window.innerHeight;u({left:e.left,width:e.width,top:r?void 0:e.bottom+4,bottom:r?window.innerHeight-e.top+4:void 0})},ref:d,style:i&&!a?{width:i}:void 0,title:o??f?.title,type:`button`,children:[a===void 0?(0,W.jsx)(Oo,{children:f?.label??``}):(0,W.jsx)(ko,{children:a}),a===void 0&&(0,W.jsx)(Ao,{children:(0,W.jsx)(ui,{size:11})})]}),l&&(0,co.createPortal)((0,W.jsx)(jo,{"aria-label":c(`options`),"data-select-menu":`true`,$menuZIndex:s,role:`listbox`,style:{bottom:l.bottom,left:l.left,minWidth:l.width,top:l.top},children:t.map(t=>(0,W.jsxs)(Mo,{$active:t.value===e,"aria-selected":t.value===e,onClick:()=>{n(t.value),u(null)},role:`option`,title:t.title,type:`button`,children:[(0,W.jsx)(No,{children:t.label}),t.value===e&&(0,W.jsx)(xi,{size:11})]},t.value))}),document.body)]})}var Do=C.button`
    display: inline-flex;
    align-items: center;
    justify-content: ${({$icon:e})=>e?`center`:`space-between`};
    gap: 10px;
    min-width: ${({$icon:e})=>e?`34px`:`120px`};
    width: ${({$icon:e})=>e?`34px`:void 0};
    height: 32px;
    padding: ${({$icon:e})=>e?`0`:`0 9px 0 10px`};
    border: 1px solid transparent;
    border-radius: var(--radius-md);
    background: ${({$icon:e})=>e?`transparent`:`var(--bg-input)`};
    color: var(--text-primary);
    font: inherit;
    font-size: 12px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease, transform 130ms ease;

    &:hover {
        border-color: ${({$icon:e})=>`var(--border-color-hover)`};
        background: ${({$icon:e})=>e?`rgba(var(--accent-rgb), 0.10)`:`var(--bg-input)`};
        color: var(--text-primary);
        transform: ${({$icon:e})=>e?`translateY(-1px)`:`none`};
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: 1px;
    }

    &:disabled {
        opacity: 0.55;
        cursor: default;
    }
`,Oo=C.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ko=C.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-secondary);
`,Ao=C.span`
    display: inline-flex;
    flex-shrink: 0;
    color: var(--text-muted);
    transform: rotate(90deg);
`,jo=C.div`
    position: fixed;
    z-index: ${({$menuZIndex:e})=>e};
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-width: min(520px, 90vw);
    padding: 4px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${He}
`,Mo=C.button`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
    padding: 7px 9px;
    border: 0;
    border-radius: var(--radius-sm);
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.16)`:`transparent`};
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    font: inherit;
    font-size: 11px;
    text-align: left;
    cursor: pointer;

    &:hover {
        background: rgba(var(--accent-rgb), 0.12);
        color: var(--text-primary);
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: -2px;
    }
`,No=C.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Po=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],Fo=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],Io=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],Lo=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],Ro=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function zo({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=D(),a=(0,z.useRef)(null),[o,s]=(0,z.useState)(e),[c,l]=(0,z.useState)(t),[u,d]=(0,z.useState)(`zip`),[f,p]=(0,z.useState)(`5`),[m,h]=(0,z.useState)(`default`),[g,_]=(0,z.useState)(`none`),[v,y]=(0,z.useState)(``),[b,x]=(0,z.useState)(`0`),[S,C]=(0,z.useState)(!1);(0,z.useEffect)(()=>{a.current?.focus(),a.current?.select();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),n()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[n]);let w=Po.find(e=>e.value===u)??Po[0],T=u===`zip`||u===`zipx`,E=g!==`none`,O=T||u===`7z`,k=u===`zip`||u===`7z`,ee=async()=>{if(S||!c.trim()||!o||E&&v.length===0)return;C(!0);let e=await r({directory:o,name:c.trim(),format:u,level:w.level?Number(f):0,method:T?m:null,encryption:O?g:`none`,password:E?v:void 0,splitSize:k?Number(b):0});C(!1),e&&n()};return(0,co.createPortal)((0,W.jsx)(Bo,{onPointerDown:e=>{e.target===e.currentTarget&&!S&&n()},children:(0,W.jsxs)(Vo,{"aria-modal":`true`,role:`dialog`,children:[(0,W.jsx)(Ho,{children:i(`compress_to`)}),(0,W.jsxs)(Uo,{children:[(0,W.jsx)(Wo,{children:i(`archive_name`)}),(0,W.jsx)(Go,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&ee()}}),(0,W.jsx)(Ko,{children:w.extension})]}),(0,W.jsxs)(Uo,{children:[(0,W.jsx)(Wo,{children:i(`format`)}),(0,W.jsx)(Eo,{onChange:e=>d(e),options:Po.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),(0,W.jsxs)(Uo,{children:[(0,W.jsx)(Wo,{children:i(`method`)}),(0,W.jsx)(Eo,{disabled:!T,onChange:h,options:Fo.map(e=>({...e,label:i(e.label)})),value:T?m:`default`,width:236,zIndex:3700})]}),(0,W.jsxs)(Uo,{children:[(0,W.jsx)(Wo,{children:i(`encryption`)}),(0,W.jsx)(Eo,{disabled:!O,onChange:e=>{_(e),e===`none`&&y(``)},options:Io.map(e=>({...e,label:i(e.label)})),value:O?g:`none`,width:236,zIndex:3700})]}),E&&(0,W.jsxs)(Uo,{children:[(0,W.jsx)(Wo,{children:i(`password`)}),(0,W.jsx)(Go,{autoFocus:!0,onChange:e=>y(e.target.value),type:`password`,value:v})]}),(0,W.jsxs)(Uo,{children:[(0,W.jsx)(Wo,{children:i(`split_volumes`)}),(0,W.jsx)(Eo,{disabled:!k,onChange:x,options:Lo.map(e=>({...e,label:i(e.label)})),value:k?b:`0`,width:236,zIndex:3700})]}),(0,W.jsxs)(Uo,{children:[(0,W.jsx)(Wo,{children:i(`compression_level`)}),(0,W.jsx)(Eo,{disabled:!w.level,onChange:p,options:Ro.map(e=>({...e,label:i(e.label)})),value:w.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,W.jsxs)(Uo,{$stack:!0,children:[(0,W.jsx)(Wo,{children:i(`destination`)}),(0,W.jsxs)(qo,{children:[(0,W.jsx)(Jo,{title:o,children:o}),(0,W.jsx)(Xo,{disabled:S,onClick:()=>void Ya(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,W.jsxs)(Yo,{children:[(0,W.jsx)(Xo,{disabled:S,onClick:n,type:`button`,children:i(`cancel`)}),(0,W.jsx)(Zo,{disabled:S||!c.trim()||E&&v.length===0,onClick:()=>void ee(),type:`button`,children:i(S?`compressing`:`compress`)})]})]})}),document.body)}var Bo=C.div`
    position: fixed;
    inset: 0;
    z-index: 3600;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    ${I}
`,Vo=C.div`
    width: min(490px, 100%);
    padding: 18px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${L}
`,Ho=C.h2`
    margin: 0 0 18px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,Uo=C.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,Wo=C.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,Go=C.input`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    outline: none;
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 12px;

    &:focus {
        border-color: var(--border-color-focus);
    }
`,Ko=C.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,qo=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,Jo=C.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Yo=C.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 20px;
`,Xo=C.button`
    min-height: 32px;
    padding: 0 11px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-secondary);
    font: inherit;
    font-size: 11px;
    cursor: pointer;

    &:hover:not(:disabled) {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }

    &:disabled {
        opacity: 0.5;
        cursor: default;
    }
`,Zo=C(Xo)`
    border-color: rgba(var(--accent-rgb), 0.45);
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--text-primary);
`;function Qo({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=D(),o=(0,z.useRef)(null);return(0,z.useEffect)(()=>{o.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),r()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[r]),(0,co.createPortal)((0,W.jsx)(es,{onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,W.jsxs)(ts,{role:`alertdialog`,"aria-modal":`true`,children:[(0,W.jsx)(ns,{children:a(`the_program_is_running`)}),(0,W.jsx)(rs,{children:t}),(0,W.jsx)(is,{children:e.map(e=>(0,W.jsx)($o,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,W.jsxs)(fs,{children:[(0,W.jsx)(ps,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,W.jsx)(ps,{$primary:!0,onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function $o({program:e,title:t}){let n=Be(e.path,!1,!0);return(0,W.jsxs)(as,{title:e.path,children:[(0,W.jsx)(os,{children:n?(0,W.jsx)(ss,{alt:``,src:n}):(0,W.jsx)(cs,{})}),(0,W.jsxs)(ls,{children:[(0,W.jsx)(us,{children:e.name}),(0,W.jsx)(ds,{children:t})]})]})}var es=C.div`
    position: fixed;
    inset: 0;
    z-index: 3600;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.76);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    ${I}
`,ts=C.div`
    width: min(520px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${L}
`,ns=C.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,rs=C.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,is=C.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    max-height: 220px;
    margin-bottom: 14px;
    overflow-y: auto;
    padding: 8px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.55);
`,as=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,os=C.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,ss=C.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,cs=C.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,ls=C.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,us=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ds=C.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`,fs=C.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,ps=C.button`
    min-width: 84px;
    padding: 7px 12px;
    border: 1px solid ${({$primary:e})=>e?`rgba(248, 113, 113, 0.5)`:`var(--border-color)`};
    border-radius: var(--radius-sm);
    background: ${({$primary:e})=>e?`rgba(248, 113, 113, 0.16)`:`var(--bg-input)`};
    color: ${({$primary:e})=>e?`#fca5a5`:`var(--text-secondary)`};
    font: inherit;
    font-size: 12px;
    cursor: pointer;

    &:hover {
        border-color: ${({$primary:e})=>e?`rgba(248, 113, 113, 0.8)`:`var(--border-color-hover)`};
        color: ${({$primary:e})=>e?`#fecaca`:`var(--text-primary)`};
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: 1px;
    }
`,ms=new Set([`mp4`,`webm`,`mkv`,`mov`,`m4v`,`avi`,`wmv`,`ogv`]),hs=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),gs=new Set([`png`,`jpg`,`jpeg`,`jfif`,`jpe`,`gif`,`webp`,`bmp`,`avif`,`ico`,`svg`,`apng`]),_s=new Set([`tif`,`tiff`,`psd`,`psb`,`tga`,`dds`,`hdr`,`exr`,`pcx`,`dib`,`jxl`]),vs=new Set([...gs,..._s]),ys=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig`.split(`.`));function bs({info:e,width:t,onWidth:n,open:r=!0,videoAudio:i,videoAutoplay:a,selectionNote:o,emptyNote:s}){let c=D(),[l,u]=(0,z.useState)(!1),[d,f]=(0,z.useState)(!1),[p,m]=(0,z.useState)(!1),[h,g]=(0,z.useState)(0),[_,v]=(0,z.useState)(0),[y,b]=(0,z.useState)(null),[x,S]=(0,z.useState)(!1),[C,w]=(0,z.useState)(!1),T=(0,z.useRef)(null),E=(0,z.useRef)(null),O=(0,z.useRef)(null),k=(0,z.useRef)(null),[ee,A]=(0,z.useState)(()=>{let e=Wa(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))}),te=r?e?.path??null:null,ne=Ae(te),re=e?xs(e.name):``,ie=!!e&&!e.isDirectory&&ms.has(re),ae=!!e&&!e.isDirectory&&hs.has(re),j=!!e&&!e.isDirectory&&vs.has(re),oe=!!e&&!e.isDirectory&&ys.has(re),M=!!e&&!e.isDirectory&&re===`pdf`,se=xe(ie?ne:null,512,e?.modified??0),ce=j&&gs.has(re),le=xe(j&&!ce?ne:null,1024,e?.modified??0),ue=Ne(ce?ne:null,e?.modified??0,re),de=Ne(ie||ae?ne:null,e?.modified??0,re),fe=Me(M?ne:null,e?.modified??0),pe=Be(!ie&&!ae&&!j&&!oe&&!M?ne:null,e?.isDirectory??!1);if((0,z.useEffect)(()=>{u(!1),f(!1),m(!1),g(0),v(0),w(!1)},[te]),(0,z.useEffect)(()=>{if(!ne||!oe){b(null),S(!1);return}let e=!0;return S(!0),b(null),_e(ne).then(t=>{e&&(b(t),S(!1))},()=>{e&&(b({text:null,truncated:!1,error:c(`could_not_read_this_file`)}),S(!1))}),()=>{e=!1}},[ne,oe]),!e&&!s)return null;let me=e=>{O.current={x:e.clientX,width:E.current?.getBoundingClientRect().width??t},e.currentTarget.setPointerCapture(e.pointerId)},he=e=>{let t=O.current;t&&n(Math.max(220,t.width+t.x-e.clientX))},ge=e=>{O.current=null,e.currentTarget.releasePointerCapture(e.pointerId)},ve=e=>{k.current={y:e.clientY,height:ee},e.currentTarget.setPointerCapture(e.pointerId)},N=e=>{let t=k.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);A(n),Ga(`yafm.preview.media.height`,n)},ye=e=>{k.current=null,e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,W.jsxs)(Cs,{$open:r,children:[r&&(0,W.jsx)(ws,{onPointerDown:me,onPointerMove:he,onPointerUp:ge,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,W.jsx)(Ts,{ref:E,style:{width:r?t:0},children:(0,W.jsxs)(Es,{children:[(0,W.jsx)(ti,{size:56}),(0,W.jsx)(`span`,{children:s})]})})]});let be=()=>{let e=T.current;e&&(e.paused?e.play().catch(()=>void 0):e.pause())};return(0,W.jsxs)(Cs,{$open:r,children:[r&&(0,W.jsx)(ws,{onPointerDown:me,onPointerMove:he,onPointerUp:ge,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,W.jsxs)(Ts,{ref:E,style:{width:r?t:0},children:[(0,W.jsx)(Ds,{style:{height:ee},children:ie&&de&&!l?(0,W.jsxs)(ks,{onPointerEnter:()=>m(!0),onPointerLeave:()=>m(!1),children:[(0,W.jsx)(`video`,{autoPlay:a,controls:!1,muted:!i,onClick:be,onDurationChange:e=>g(e.currentTarget.duration||0),onError:()=>u(!0),onLoadedMetadata:e=>{g(e.currentTarget.duration||0),v(e.currentTarget.currentTime)},onPause:()=>f(!1),onPlay:()=>f(!0),onTimeUpdate:e=>v(e.currentTarget.currentTime),playsInline:!0,poster:se??void 0,preload:`metadata`,ref:T,src:de}),(0,W.jsx)(As,{$visible:!d,onClick:be,title:c(`play`),type:`button`,children:(0,W.jsx)(da,{size:28})}),(0,W.jsxs)(js,{$visible:p,onClick:e=>e.stopPropagation(),children:[(0,W.jsxs)(Ms,{children:[(0,W.jsx)(`span`,{children:Ss(_)}),(0,W.jsx)(`span`,{children:Ss(h)})]}),(0,W.jsx)(Ns,{"aria-label":c(`seek`),max:h||0,min:0,onChange:e=>{let t=T.current;if(!t)return;let n=Number(e.target.value);t.currentTime=n,v(n)},step:.1,type:`range`,value:Math.min(_,h||0)})]})]}):ae&&de?(0,W.jsx)(`audio`,{controls:!0,src:de}):j&&(ue??le)?(0,W.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:ue??le}):M&&fe&&!C?(0,W.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>w(!0),src:fe}):M?(0,W.jsx)(ni,{size:64}):oe?(0,W.jsx)(Ps,{children:x||!y?(0,W.jsx)(Is,{children:c(`loading`)}):y.error?(0,W.jsx)(Is,{children:y.error}):(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(Fs,{children:y.text}),y.truncated&&(0,W.jsx)(Is,{children:c(`showing_the_first_256_kb`)})]})}):ie&&se?(0,W.jsx)(`img`,{alt:``,src:se}):pe?(0,W.jsx)(`img`,{alt:``,src:pe}):e.isDirectory?(0,W.jsx)(ti,{size:64}):(0,W.jsx)(ni,{size:64})}),(0,W.jsx)(Os,{onDoubleClick:()=>{A(210),Ga(`yafm.preview.media.height`,210)},onPointerDown:ve,onPointerMove:N,onPointerUp:ye,title:c(`drag_to_resize_double_click_to_reset`)}),(0,W.jsxs)(Ls,{children:[(0,W.jsx)(Rs,{title:e.path,children:e.name}),o&&(0,W.jsx)(zs,{children:o}),(0,W.jsx)(Bs,{children:e.fields.map(e=>(0,W.jsxs)(Vs,{children:[(0,W.jsx)(Hs,{children:e.label}),(0,W.jsx)(Us,{title:e.value,children:e.time===void 0?e.value:(0,W.jsx)(Fa,{value:e.time})})]},e.label))})]})]})]})}function xs(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}function Ss(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var Cs=C.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
`,ws=C.div`
    width: 7px;
    flex-shrink: 0;
    border-left: 1px solid var(--border-color);
    cursor: col-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,Ts=C.aside`
    display: flex;
    flex-direction: column;
    flex-shrink: 1;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
    background: rgba(var(--bg-rgb), 0.62);
    backdrop-filter: blur(14px) saturate(110%);
    -webkit-backdrop-filter: blur(14px) saturate(110%);
    font-family: var(--font-details), var(--font-cjk);
    transition: width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,Es=C.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 14px;
    padding: 24px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;

    svg {
        color: var(--text-muted);
        opacity: 0.45;
    }
`,Ds=C.div`
    position: relative;
    display: grid;
    place-items: center;
    height: 210px;
    flex-shrink: 0;
    overflow: hidden;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.34);

    img,
    video {
        display: block;
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
    }

    audio {
        width: calc(100% - 20px);
    }

    svg {
        color: var(--text-muted);
    }
`,Os=C.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,ks=C.div`
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    overflow: hidden;

    video {
        width: 100%;
        height: 100%;
        cursor: pointer;
    }
`,As=C.button`
    position: absolute;
    display: grid;
    place-items: center;
    width: 52px;
    height: 52px;
    padding: 0;
    border: 1px solid rgba(255, 255, 255, 0.35);
    border-radius: 50%;
    /* A media control stays dark in both palettes: the picture behind it is either way. */
    background: rgba(8, 10, 18, 0.62);
    color: #fff;
    cursor: pointer;
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    opacity: ${({$visible:e})=>+!!e};
    transform: ${({$visible:e})=>e?`scale(1)`:`scale(0.82)`};
    pointer-events: ${({$visible:e})=>e?`auto`:`none`};
    transition: opacity 180ms ease, transform 220ms cubic-bezier(0.22, 1, 0.36, 1),
    background 140ms ease, border-color 140ms ease;

    svg {
        margin-left: 3px;
        fill: currentColor;
        stroke: currentColor;
    }

    &:hover {
        border-color: var(--border-color-focus);
        background: rgba(var(--bg-rgb), 0.86);
        transform: scale(1.06);
    }
`,js=C.div`
    position: absolute;
    right: 0;
    bottom: 0;
    left: 0;
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 24px 10px 8px;
    background: linear-gradient(to top, rgba(var(--bg-rgb), 0.92), rgba(var(--bg-rgb), 0));
    opacity: ${({$visible:e})=>+!!e};
    transform: translateY(${({$visible:e})=>e?`0`:`8px`});
    pointer-events: ${({$visible:e})=>e?`auto`:`none`};
    transition: opacity 160ms ease, transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,Ms=C.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,Ns=C.input`
    width: 100%;
    height: 12px;
    margin: 0;
    accent-color: var(--accent-primary);
    cursor: pointer;
`,Ps=C.div`
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
    overflow: auto;
    padding: 10px 12px;
    background: rgba(var(--bg-rgb), 0.5);
`,Fs=C.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,Is=C.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,Ls=C.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
`,Rs=C.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,zs=C.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,Bs=C.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,Vs=C.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,Hs=C.span`
    color: var(--text-muted);
`,Us=C.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`,Ws=[`quick`,`frequent`,`recent`,`home`,`drives`,`share`,`favorites`],Gs=[...Ws],Ks={quick:`quick_access`,recent:`recent`,frequent:`frequent`,home:`home`,drives:`drives`,share:`shared`,favorites:`favorites`},qs={folder:e=>(0,W.jsx)(ti,{size:e}),home:e=>(0,W.jsx)(ei,{size:e}),desktop:e=>(0,W.jsx)(Hi,{size:e}),documents:e=>(0,W.jsx)(Ui,{size:e}),downloads:e=>(0,W.jsx)(Wi,{size:e}),pictures:e=>(0,W.jsx)(Gi,{size:e}),music:e=>(0,W.jsx)(Ki,{size:e}),videos:e=>(0,W.jsx)(qi,{size:e}),drive:e=>(0,W.jsx)(ri,{size:e}),image:e=>(0,W.jsx)(Oi,{size:e}),video:e=>(0,W.jsx)(ki,{size:e}),audio:e=>(0,W.jsx)(Ai,{size:e}),text:e=>(0,W.jsx)(Ei,{size:e}),code:e=>(0,W.jsx)(Di,{size:e}),clock:e=>(0,W.jsx)(gi,{size:e}),star:e=>(0,W.jsx)(Ji,{size:e}),file:e=>(0,W.jsx)(ni,{size:e}),archive:e=>(0,W.jsx)(ji,{size:e}),pdf:e=>(0,W.jsx)(Mi,{size:e}),executable:e=>(0,W.jsx)(Ni,{size:e}),font:e=>(0,W.jsx)(Pi,{size:e}),database:e=>(0,W.jsx)(Fi,{size:e}),config:e=>(0,W.jsx)(Ii,{size:e}),spreadsheet:e=>(0,W.jsx)(Li,{size:e}),presentation:e=>(0,W.jsx)(Ri,{size:e}),document:e=>(0,W.jsx)(zi,{size:e}),app:e=>(0,W.jsx)(Ti,{size:e}),gear:e=>(0,W.jsx)(di,{size:e}),pin:e=>(0,W.jsx)(fi,{size:e}),trash:e=>(0,W.jsx)(bi,{size:e}),overview:e=>(0,W.jsx)(Bi,{size:e}),book:e=>(0,W.jsx)(Yi,{size:e}),briefcase:e=>(0,W.jsx)(Xi,{size:e}),cloud:e=>(0,W.jsx)(Zi,{size:e}),gamepad:e=>(0,W.jsx)(Qi,{size:e}),camera:e=>(0,W.jsx)($i,{size:e}),terminal:e=>(0,W.jsx)(ea,{size:e}),server:e=>(0,W.jsx)(ta,{size:e}),package:e=>(0,W.jsx)(na,{size:e}),globe:e=>(0,W.jsx)(ra,{size:e}),heart:e=>(0,W.jsx)(ia,{size:e}),share:e=>(0,W.jsx)(ta,{size:e}),favorites:e=>(0,W.jsx)(ia,{size:e})};function Js(e){return e.startsWith(`folder:`)?`folder`:e.split(`:`)[0]}function Ys(e){let t=e?.overviewPanels,n=e?.overviewHidden??[],r=[...new Set(t??Ws)].filter(e=>!n.includes(e)&&(e.startsWith(`folder:`)||Gs.some(t=>e===t||e.startsWith(`${t}:`)))),i=e?.overviewTitles??{},a=e?.overviewViews??{},o=e?.overviewIcons??{},s=e?.overviewPinned??[`quick`,`frequent`,`recent`,`drives`];return r.map(t=>{let n=Js(t);return{id:t,kind:n,path:n===`folder`?t.slice(7):void 0,places:n===`quick`&&t!==`quick`?e?.panelPlaces?.[t]??[]:void 0,title:i[t]??(n===`folder`?t.slice(7).split(/[\\/]/).filter(Boolean).pop()??t:n===`home`?`home`:`${Ks[n]??n}${Xs(t)}`),view:a[t]===`grid`?`grid`:a[t]===`list`?`list`:n===`quick`?`grid`:`list`,icon:o[t],pinned:s.includes(t)}})}function Xs(e){let t=e.split(`:`);return t.length>1?` ${t[1]}`:``}function Zs({panel:e,size:t=16}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=ze(n);if(r)return(0,W.jsx)(`img`,{alt:``,src:r,style:{width:t,height:t,objectFit:`contain`}});let i=e.icon?qs[e.icon]:void 0;if(i)return(0,W.jsx)(W.Fragment,{children:i(t)});switch(e.kind){case`quick`:return(0,W.jsx)(ti,{size:t});case`recent`:return(0,W.jsx)(gi,{size:t});case`frequent`:return(0,W.jsx)(Ji,{size:t});case`drives`:return(0,W.jsx)(ri,{size:t});case`home`:return(0,W.jsx)(ei,{size:t});case`share`:return(0,W.jsx)(ta,{size:t});case`favorites`:return(0,W.jsx)(ia,{size:t});default:return(0,W.jsx)(ti,{size:t})}}function Qs({place:e,size:t=18}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=ze(n);return r?(0,W.jsx)(`img`,{alt:``,height:t,src:r,style:{objectFit:`contain`},width:t}):e.icon&&qs[e.icon]?(0,W.jsx)(W.Fragment,{children:qs[e.icon](t)}):(0,W.jsx)(ti,{size:t})}var $s=`yafm.colors.saved`,ec=`yafm.colors.history`,tc=24,nc=16,rc=0,ic=new Set;function ac(e){let t=(e??``).trim().replace(/^#/,``).toLowerCase();return!/^[0-9a-f]{3}$/.test(t)&&!/^[0-9a-f]{6}$/.test(t)?null:`#${t.length===3?[...t].map(e=>e+e).join(``):t}`}function oc(e,t){let n=Ka(e),r=new Set,i=[];for(let e of n??[]){let n=ac(e);if(n&&!r.has(n)&&(r.add(n),i.push(n),i.length>=t))break}return i}function sc(){return oc($s,tc)}function cc(){return oc(ec,nc)}function lc(){rc+=1;for(let e of ic)e()}function uc(e){let t=ac(e);t&&(qa(ec,[t,...cc().filter(e=>e!==t)].slice(0,nc)),lc())}function dc(e){let t=ac(e);t&&(qa($s,[t,...sc().filter(e=>e!==t)].slice(0,tc)),lc())}function fc(e){let t=ac(e);t&&(qa($s,sc().filter(e=>e!==t)),lc())}function pc(e){return ic.add(e),()=>{ic.delete(e)}}function mc(){let e=(0,z.useSyncExternalStore)(pc,()=>rc);return(0,z.useMemo)(()=>({saved:sc(),history:cc()}),[e])}function hc(e){let t=ac(e);return t?{r:Number.parseInt(t.slice(1,3),16),g:Number.parseInt(t.slice(3,5),16),b:Number.parseInt(t.slice(5,7),16)}:null}function gc({r:e,g:t,b:n}){let r=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function _c({r:e,g:t,b:n}){let r=e/255,i=t/255,a=n/255,o=Math.max(r,i,a),s=o-Math.min(r,i,a),c=0;return s!==0&&(c=o===r?60*((i-a)/s%6):o===i?60*((a-r)/s+2):60*((r-i)/s+4)),c<0&&(c+=360),{h:c,s:o===0?0:s/o,v:o}}function vc({h:e,s:t,v:n}){let r=n*t,i=e/60,a=r*(1-Math.abs(i%2-1)),o=n-r,s=0,c=0,l=0;return i<1?[s,c]=[r,a]:i<2?[s,c]=[a,r]:i<3?[c,l]=[r,a]:i<4?[c,l]=[a,r]:i<5?[s,l]=[a,r]:[s,l]=[r,a],{r:(s+o)*255,g:(c+o)*255,b:(l+o)*255}}function yc({value:e,onChange:t,disabled:n=!1,title:r,ariaLabel:i,variant:a=`dot`}){let o=D(),s=(0,z.useRef)(null),c=(0,z.useRef)(null),l=(0,z.useRef)(null),u=(0,z.useRef)(!1),d=(0,z.useRef)(!1),[f,p]=(0,z.useState)(!1),[m,h]=(0,z.useState)(null),g=hc(e)??{r:0,g:0,b:0},[_,v]=(0,z.useState)(()=>_c(g)),[y,b]=(0,z.useState)(e),{saved:x,history:S}=mc(),C=gc(vc(_)),w=vc(_),[T,E]=(0,z.useState)(()=>({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})),O=(0,z.useRef)(C);O.current=C;let k=(0,z.useCallback)(()=>{p(!1),d.current&&=(uc(O.current),!1)},[]),ee=e=>{v(e);let n=gc(vc(e));b(n),d.current=!0,t(n)},A=(e,t)=>{E(n=>({...n,[e]:t}));let n=Number(t);t.trim().length===0||!Number.isInteger(n)||n<0||n>255||ee(_c({...w,[e]:n}))},te=e=>E(t=>({...t,[e]:String(Math.round(w[e]))}));(0,z.useEffect)(()=>{if(f)return;let t=hc(e);t&&(v(_c(t)),b(e))},[e,f]),(0,z.useEffect)(()=>{E({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})},[C]),(0,z.useLayoutEffect)(()=>{if(!f||!s.current)return;let e=s.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.left,window.innerWidth-236-8)),n=e.bottom+6+322>window.innerHeight?Math.max(8,e.top-328):e.bottom+6;h({top:n,left:t})},[f]),(0,z.useEffect)(()=>{if(!f)return;let e=e=>{let t=e.target;c.current?.contains(t)||s.current?.contains(t)||k()},t=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),k())};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t,!0),window.addEventListener(`blur`,k),window.addEventListener(`resize`,k),document.addEventListener(`scroll`,k,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t,!0),window.removeEventListener(`blur`,k),window.removeEventListener(`resize`,k),document.removeEventListener(`scroll`,k,!0)}},[f,k]);let ne=()=>{if(n)return;if(f){k();return}let t=hc(e);t&&(v(_c(t)),b(e)),p(!0)},re=e=>{let t=l.current?.getBoundingClientRect();if(!t)return;let n=Math.max(0,Math.min(1,(e.clientX-t.left)/t.width)),r=1-Math.max(0,Math.min(1,(e.clientY-t.top)/t.height));ee({..._,s:n,v:r})},ie=e=>{let n=hc(e);n&&(v(_c(n)),b(e),O.current=e,d.current=!1,t(e),uc(e),p(!1))},ae=ac(e)??C;return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(bc,{$variant:a,"aria-label":i??r,disabled:n,onClick:ne,ref:s,title:r,type:`button`,children:(0,W.jsx)(xc,{$color:ae})}),f&&m&&(0,co.createPortal)((0,W.jsxs)(Sc,{ref:c,style:{top:m.top,left:m.left},children:[(0,W.jsx)(Cc,{$hue:_.h,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),u.current=!0,re(e)},onPointerMove:e=>{u.current&&re(e)},onPointerUp:e=>{u.current=!1,e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},ref:l,children:(0,W.jsx)(wc,{style:{left:`${_.s*100}%`,top:`${(1-_.v)*100}%`,background:ae}})}),(0,W.jsx)(Tc,{"aria-label":o(`color`),max:359,min:0,onChange:e=>ee({..._,h:Number(e.target.value)}),type:`range`,value:Math.round(_.h)}),(0,W.jsxs)(Ec,{children:[(0,W.jsx)(Dc,{"aria-label":o(`hex_color`),maxLength:7,onBlur:()=>b(C),onChange:e=>{let n=e.target.value;b(n);let r=ac(n),i=r?hc(r):null;i&&(v(_c(i)),d.current=!0,t(r))},spellCheck:!1,value:y}),(0,W.jsx)(Mc,{onClick:()=>dc(C),title:o(`save_color`),type:`button`,children:(0,W.jsx)(si,{size:11})})]}),(0,W.jsx)(Oc,{children:[`r`,`g`,`b`].map(e=>(0,W.jsxs)(kc,{children:[(0,W.jsx)(Ac,{children:e.toUpperCase()}),(0,W.jsx)(jc,{"aria-label":e.toUpperCase(),inputMode:`numeric`,maxLength:3,onBlur:()=>te(e),onChange:t=>A(e,t.target.value),value:T[e]})]},e))}),x.length>0&&(0,W.jsxs)(Nc,{children:[(0,W.jsx)(Pc,{children:o(`saved_colors`)}),(0,W.jsx)(Fc,{children:x.map(e=>(0,W.jsxs)(Ic,{children:[(0,W.jsx)(Lc,{$color:e,onClick:()=>ie(e),title:e,type:`button`}),(0,W.jsx)(Rc,{onClick:t=>{t.stopPropagation(),fc(e)},title:o(`remove_saved_color`),type:`button`,children:(0,W.jsx)(Si,{size:8})})]},e))})]}),S.length>0&&(0,W.jsxs)(Nc,{children:[(0,W.jsx)(Pc,{children:o(`color_history`)}),(0,W.jsx)(Fc,{children:S.map(e=>(0,W.jsx)(Lc,{$color:e,onClick:()=>ie(e),title:e,type:`button`},e))})]})]}),document.body)]})}var bc=C.button`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: ${({$variant:e})=>e===`well`?`26px`:`18px`};
    height: ${({$variant:e})=>e===`well`?`26px`:`18px`};
    padding: 0;
    border: 1px solid var(--border-color);
    border-radius: ${({$variant:e})=>e===`well`?`6px`:`50%`};
    background: transparent;
    cursor: pointer;

    &:hover:not(:disabled) {
        border-color: var(--border-color-hover);
    }

    &:disabled {
        opacity: 0.5;
        cursor: default;
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: 1px;
    }
`,xc=C.span`
    width: 70%;
    height: 70%;
    border-radius: inherit;
    background: ${({$color:e})=>e};
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);
`,Sc=C.div`
    position: fixed;
    z-index: 3600;
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 236px;
    padding: 8px;
    ${lo}
    ${L}
`,Cc=C.div`
    position: relative;
    height: 132px;
    border-radius: var(--radius-sm);
    cursor: crosshair;
    touch-action: none;
    background:
        linear-gradient(to top, #000, transparent),
        linear-gradient(to right, #fff, hsl(${({$hue:e})=>e} 100% 50%));
`,wc=C.span`
    position: absolute;
    width: 12px;
    height: 12px;
    margin: -6px 0 0 -6px;
    border: 2px solid #fff;
    border-radius: 50%;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
    pointer-events: none;
`,Tc=C.input`
    width: 100%;
    height: 10px;
    margin: 1px 0;
    appearance: none;
    border-radius: 999px;
    background: linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
    cursor: pointer;

    &::-webkit-slider-thumb {
        width: 14px;
        height: 14px;
        appearance: none;
        border: 2px solid #fff;
        border-radius: 50%;
        background: transparent;
        box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
    }
`,Ec=C.div`
    display: flex;
    gap: 5px;
`,Dc=C.input`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;

    &:focus {
        border-color: var(--border-color-focus);
        outline: none;
    }
`,Oc=C.div`
    display: flex;
    gap: 5px;
`,kc=C.label`
    display: flex;
    flex: 1;
    align-items: center;
    gap: 4px;
    min-width: 0;
    padding: 3px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);

    &:focus-within {
        border-color: var(--border-color-focus);
    }
`,Ac=C.span`
    color: var(--text-muted);
    font-size: 9px;
`,jc=C.input`
    flex: 1;
    width: 100%;
    min-width: 0;
    padding: 0;
    border: 0;
    background: none;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 10.5px;
    outline: none;
`,Mc=C.button`    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 26px;
    height: 26px;
    padding: 0;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-muted);
    cursor: pointer;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }
`,Nc=C.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,Pc=C.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,Fc=C.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
`,Ic=C.div`
    position: relative;
`,Lc=C.button`
    width: 18px;
    height: 18px;
    padding: 0;
    border: 1px solid var(--border-color);
    border-radius: 50%;
    background: ${({$color:e})=>e};
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);
    cursor: pointer;

    &:hover {
        border-color: var(--border-color-focus);
    }
`,Rc=C.button`
    position: absolute;
    top: -4px;
    right: -4px;
    display: none;
    place-items: center;
    width: 12px;
    height: 12px;
    padding: 0;
    border: 1px solid var(--border-color);
    border-radius: 50%;
    background: var(--bg-secondary);
    color: var(--text-muted);
    cursor: pointer;

    ${Ic}:hover & {
        display: grid;
    }

    &:hover {
        color: var(--text-primary);
    }
`,zc=`#64748b`;function Bc(e){let t=e.replace(`#`,``);if(t.length!==6)return`#f9fafb`;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255>.62?`#0b0f19`:`#f9fafb`}function Vc({x:e,y:t,tags:n,allTags:r,colors:i,onChange:a,onClose:o}){let s=D(),[c,l]=(0,z.useState)(``),[u,d]=(0,z.useState)(`#2dd4bf`),f=(0,z.useRef)(null);(0,z.useEffect)(()=>{let e=e=>{e.target?.closest(`[data-tag-menu]`)||o()},t=e=>{e.key===`Escape`&&o()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`blur`,o),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`blur`,o)}},[o]);let p=[...new Set([...r,...n])].sort((e,t)=>e.localeCompare(t)),m=e=>i[e]??`#64748b`,h=e=>{a(n.includes(e)?n.filter(t=>t!==e):[...n,e])},g=(e,t)=>{a(n,{...i,[e]:t})},_=()=>{let e=c.trim();e.length!==0&&(a(n.includes(e)?n:[...n,e],{...i,[e]:u}),l(``))},v=Math.max(8,Math.min(e,window.innerWidth-272)),y=Math.max(8,Math.min(t+8,window.innerHeight-320));return(0,co.createPortal)((0,W.jsxs)(Hc,{"data-tag-menu":`true`,ref:f,style:{left:v,top:y},children:[(0,W.jsxs)(Uc,{children:[(0,W.jsx)(`span`,{children:s(`tags`)}),(0,W.jsx)(Wc,{onClick:o,title:s(`close`),type:`button`,children:(0,W.jsx)(Si,{size:11})})]}),(0,W.jsxs)(Gc,{children:[p.length===0&&(0,W.jsx)(Jc,{children:s(`no_tags_yet`)}),p.map(e=>{let t=m(e),r=n.includes(e);return(0,W.jsxs)(Kc,{children:[(0,W.jsx)(yc,{ariaLabel:s(`color_of_tag`,{tag:e}),title:s(`change_this_tag_s_color`),value:t,onChange:t=>g(e,t)}),(0,W.jsxs)(qc,{$color:t,$ink:Bc(t),$on:r,onClick:()=>h(e),type:`button`,children:[r&&(0,W.jsx)(xi,{size:11}),(0,W.jsx)(`span`,{children:e})]})]},e)})]}),(0,W.jsxs)(Yc,{children:[(0,W.jsx)(yc,{ariaLabel:s(`color_of_the_new_tag`),title:s(`color_of_the_new_tag`),value:u,onChange:d}),(0,W.jsx)(`input`,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_())},placeholder:s(`new_tag`),spellCheck:!1,value:c}),(0,W.jsx)(Xc,{onClick:_,type:`button`,children:s(`add`)})]})]}),document.body)}var Hc=C.div`
    position: fixed;
    z-index: 80;
    width: 264px;
    padding: 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${L}
`,Uc=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 7px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-secondary);
`,Wc=C.button`
    display: grid;
    place-items: center;
    width: 20px;
    height: 20px;
    border: 0;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;

    &:hover {
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`,Gc=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    max-height: 200px;
    overflow-y: auto;
`,Kc=C.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,qc=C.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: 100%;
    padding: 3px 9px;
    border: 1px solid ${({$on:e,$color:t})=>e?t:`var(--border-color)`};
    border-radius: 999px;
    background: ${({$on:e,$color:t})=>e?t:`transparent`};
    color: ${({$on:e,$ink:t})=>e?t:`var(--text-secondary)`};
    font-size: 11px;
    text-align: left;
    cursor: pointer;

    span {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    &:hover {
        border-color: ${({$color:e})=>e};
    }
`,Jc=C.span`
    font-size: 11px;
    color: var(--text-muted);
`,Yc=C.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 9px;

    input:not([type="color"]) {
        flex: 1;
        min-width: 0;
        padding: 4px 6px;
        border: 1px solid var(--border-color);
        border-radius: var(--radius-sm);
        background: var(--bg-input);
        color: var(--text-primary);
        font-size: 11px;
        outline: 0;

        &:focus {
            border-color: var(--border-color-focus);
        }
    }
`,Xc=C.button`
    padding: 4px 8px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-secondary);
    font-size: 11px;
    cursor: pointer;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }
`;function Zc({path:e,name:t,isDirectory:n,size:r=18}){let i=Be(e,n);return i?(0,W.jsx)(`img`,{alt:``,height:r,src:i,style:{objectFit:`contain`},width:r}):n?(0,W.jsx)(ti,{size:r}):(0,W.jsx)(Ea,{name:Ta(t),size:r})}var Qc=`application/x-yafm-paths`,$c=[Qc,`text/uri-list`];function el(e){return e?.types.some(e=>$c.includes(e.toLowerCase()))??!1}function tl(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(Qc);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(rl).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var nl=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function rl(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return nl?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function il(e){return`file:///`+e.replace(/\\/g,`/`).split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`)}function al(e,t,n=!0){e.dataTransfer.setData(Qc,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(il).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function ol({items:t,clipboardItems:n,clipboardMove:r,visible:i,position:a,currentDirectory:o,onPosition:s,onAdd:c,onRemove:l,onClear:u,onClose:d,onCopyToClipboard:f,onTransfer:p}){let m=D(),[h,g]=(0,z.useState)(()=>new Set),[_,v]=(0,z.useState)(!1),y=(0,z.useRef)(null),b=(0,z.useMemo)(()=>t.filter(e=>h.has(e.path)),[t,h]),x=(0,z.useMemo)(()=>n.filter(e=>h.has(e.path)),[n,h]),S=(0,z.useRef)(null);if((0,z.useEffect)(()=>{if(!i)return;let e=(e,t)=>{let n=S.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&el(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=tl(t);n.length!==0&&(t.preventDefault(),c(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[i,c]),!i)return null;let C=new Set([...t,...n].map(e=>e.path)),w=C.size>0&&[...C].every(e=>h.has(e)),T=C.size,E=e=>{g(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},O=()=>{g(w?new Set:C)},k=e=>{y.current={x:e.clientX,y:e.clientY,left:a.x,top:a.y},e.currentTarget.setPointerCapture(e.pointerId),v(!0)},ee=e=>{let t=y.current;t&&s({x:Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),y:Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y))})},A=e=>{y.current&&(y.current=null,v(!1),e.currentTarget.releasePointerCapture(e.pointerId))},te=()=>{let e=b.map(e=>e.path);e.length!==0&&(l(e),g(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},ne=()=>{let e=b.map(e=>e.path);e.length!==0&&f(e)},re=()=>{let e=new Map;for(let t of b)e.set(t.path,!0);for(let t of x)e.has(t.path)||e.set(t.path,r);let t=[...e].filter(([,e])=>e).map(([e])=>e),n=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&p(t,o,!0),n.length>0&&p(n,o,!1),g(new Set)},ie=(t,n)=>{let r=h.has(t.path);return(0,W.jsxs)(vl,{$checked:r,draggable:!0,onClick:()=>E(t.path),onDragStart:e=>{al(e,r&&h.size>0?[...new Set([...b,...x].map(e=>e.path))]:[t.path],n)},title:t.path,children:[(0,W.jsx)(yl,{$checked:r,onClick:e=>{e.stopPropagation(),E(t.path)},type:`button`,children:r&&(0,W.jsx)(xi,{size:8})}),(0,W.jsx)(Zc,{isDirectory:t.isDirectory,name:t.name,path:t.path,size:16}),(0,W.jsxs)(bl,{children:[(0,W.jsx)(xl,{children:t.name}),(0,W.jsx)(Sl,{children:e(t.path)})]})]},`${n?`tray`:`clipboard`}:${t.path}`)},ae=e=>{el(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,W.jsxs)(sl,{$dragging:_,"data-tray":`true`,ref:S,style:{left:a.x,top:a.y},onDragEnter:ae,onDragOver:ae,onDrop:e=>{let{paths:t}=tl(e);t.length>0&&(e.preventDefault(),c(t))},children:[(0,W.jsxs)(cl,{onPointerDown:k,onPointerMove:ee,onPointerUp:A,children:[(0,W.jsxs)(ll,{children:[(0,W.jsx)(na,{size:12}),m(`tray`),(0,W.jsx)(ul,{children:T})]}),(0,W.jsxs)(dl,{onPointerDown:e=>e.stopPropagation(),children:[(0,W.jsx)(fl,{onClick:O,title:m(w?`select_none`:`select_all`),type:`button`,children:m(w?`none`:`all`)}),(0,W.jsx)(fl,{onClick:u,title:m(`remove_everything_from_the_tray`),type:`button`,children:m(`clear`)}),(0,W.jsx)(pl,{onClick:d,title:m(`hide_the_tray`),type:`button`,children:(0,W.jsx)(Si,{size:10})})]})]}),(0,W.jsxs)(ml,{children:[(0,W.jsxs)(gl,{children:[m(`in_this_app`),(0,W.jsx)(ul,{children:t.length})]}),t.length===0&&(0,W.jsx)(hl,{children:m(`drag_files_or_folders_here`)}),t.map(e=>ie(e,!0)),n.length>0&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(gl,{$clipboard:!0,children:[m(`clipboard`),(0,W.jsx)(ul,{children:n.length}),r&&(0,W.jsx)(_l,{children:m(`cut`)})]}),n.map(e=>ie(e,r))]})]}),(0,W.jsxs)(Cl,{children:[(0,W.jsx)(wl,{$plain:!0,disabled:b.length===0,onClick:ne,title:m(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:m(`to_clipboard`)}),(0,W.jsx)(wl,{disabled:h.size===0||!o,onClick:re,type:`button`,children:m(`move_here`)}),(0,W.jsx)(wl,{$danger:!0,disabled:b.length===0,onClick:te,type:`button`,children:m(`remove`)})]})]})}var sl=C.div`
    position: fixed;
    z-index: 55;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${lo}
    ${L}
    overflow: hidden;
    user-select: none;
    cursor: ${({$dragging:e})=>e?`grabbing`:`default`};
    transition: box-shadow 160ms ease;
`,cl=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 9px 10px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
    cursor: grab;

    &:active {
        cursor: grabbing;
    }
`,ll=C.span`
    display: flex;
    align-items: center;
    gap: 7px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;

    &::before {
        content: "";
        width: 2px;
        height: 10px;
        flex-shrink: 0;
        border-radius: 2px;
        background: var(--accent-gradient);
    }

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,ul=C.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 400;
`,dl=C.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,fl=C.button`
    padding: 3px 7px;
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-muted);
    font: inherit;
    font-size: 9px;
    cursor: pointer;
    transition: background 130ms ease, border-color 130ms ease, color 130ms ease;

    &:hover {
        border-color: var(--border-color);
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }
`,pl=C.button`
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;
    transition: background 130ms ease, border-color 130ms ease, color 130ms ease;

    &:hover {
        border-color: var(--border-color);
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }
`,ml=C.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,hl=C.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,gl=C.div`
    display: flex;
    align-items: center;
    gap: 6px;
    padding: ${({$clipboard:e})=>e?`8px 6px 3px`:`3px 6px`};
    margin-top: ${({$clipboard:e})=>e?`4px`:`0`};
    border-top: ${({$clipboard:e})=>e?`1px solid var(--border-color)`:`0`};
    color: var(--text-muted);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,_l=C.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,vl=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 5px 6px;
    border: 1px solid ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.4)`:`transparent`};
    border-radius: var(--radius-sm);
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.1)`:`transparent`};
    cursor: grab;
    transition: background 120ms ease, border-color 120ms ease, transform 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.07);
        transform: translateX(1px);
    }

    &:active {
        cursor: grabbing;
    }
`,yl=C.button`
    display: grid;
    place-items: center;
    width: 14px;
    height: 14px;
    flex-shrink: 0;
    padding: 0;
    border: 1px solid ${({$checked:e})=>e?`var(--border-color-focus)`:`var(--border-color-hover)`};
    border-radius: 4px;
    background: ${({$checked:e})=>e?`var(--accent-primary)`:`transparent`};
    color: #fff;
    cursor: pointer;
`,bl=C.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,xl=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Sl=C.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Cl=C.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,wl=C.button`
    flex: 1 1 30%;
    min-width: 78px;
    padding: 5px 6px;
    border: 1px solid ${({$danger:e,$plain:t})=>e?`rgba(248, 113, 113, 0.35)`:t?`var(--border-color)`:`transparent`};
    border-radius: var(--radius-sm);
    background: ${({$danger:e,$plain:t})=>e||t?`transparent`:`var(--accent-gradient)`};
    color: ${({$danger:e,$plain:t})=>e?`#fca5a5`:t?`var(--text-secondary)`:`#fff`};
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease, filter 130ms ease;

    &:hover:not(:disabled) {
        border-color: ${({$danger:e,$plain:t})=>e?`rgba(248, 113, 113, 0.6)`:t?`var(--border-color-hover)`:`transparent`};
        background: ${({$danger:e,$plain:t})=>e?`rgba(248, 113, 113, 0.14)`:t?`rgba(var(--accent-rgb), 0.10)`:`var(--accent-gradient)`};
        color: ${({$danger:e,$plain:t})=>e?`#fecaca`:t?`var(--text-primary)`:`#fff`};
        filter: ${({$danger:e,$plain:t})=>e||t?`none`:`brightness(1.08)`};
    }

    &:disabled {
        opacity: 0.4;
        cursor: default;
    }
`,Tl={shares:[],webRunning:!1,webPort:0,urls:[],preferredUrl:null,deviceId:``,deviceName:``,fingerprint:``};async function El(){return T.available?await T.request(`share.list`):Tl}async function Dl(e,t){return T.available?await T.request(`share.add`,{path:e,mode:t}):Tl}async function Ol(e){return T.available?await T.request(`share.remove`,{id:e}):Tl}async function kl(e,t){return T.available?await T.request(`share.mode`,{id:e,mode:t}):Tl}async function Al(){return T.available?(await T.request(`share.peers`)).peers??[]:[]}async function jl(){return T.available?(await T.request(`share.peers.refresh`)).peers??[]:[]}async function Ml(e,t){T.available&&await T.request(`share.pair.start`,{host:e,port:t})}async function Nl(e,t){T.available&&await T.request(`share.pair.respond`,{requestId:e,accept:t})}async function Pl(e,t){T.available&&await T.request(`share.port`,{mode:t,port:e})}var Fl=`yafm://share/`;function Il(e){return e.toLowerCase().startsWith(Fl)}function Ll(e){if(!Il(e))return null;let[t,n,...r]=e.slice(13).split(`/`);return!t||!n?null:{deviceId:decodeURIComponent(t),shareId:decodeURIComponent(n),path:r.map(decodeURIComponent).join(`/`)}}function Rl(e,t,n=``){let r=`${Fl}${encodeURIComponent(e)}/${encodeURIComponent(t)}`,i=n.split(`/`).filter(Boolean).map(encodeURIComponent).join(`/`);return i.length>0?`${r}/${i}`:r}async function zl(e){let t=Ll(e);if(!t||!T.available)throw Error(`This shared folder is only available in the desktop app.`);let n=await T.request(`share.browse`,{deviceId:t.deviceId,shareId:t.shareId,path:t.path});return{path:Rl(t.deviceId,t.shareId,n.path??t.path),parent:n.parent===null||n.parent===void 0?null:Rl(t.deviceId,t.shareId,n.parent),total:n.entries?.length??0,signature:0,entries:n.entries??[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}}}async function Bl(e){let t=Ll(e);if(!t||!T.available)throw Error(`This shared file is only available in the desktop app.`);let n=await T.request(`share.download`,{deviceId:t.deviceId,shareId:t.shareId,path:t.path});if(!n.localPath)throw Error(n.error??`The file could not be downloaded.`);return n.localPath}async function Vl(e){await ge(await Bl(e))}async function Hl(){return T.available?await T.request(`share.certificate`):null}async function Ul(e,t){return await T.request(`share.certificate.import`,{path:e,password:t})}async function Wl(){return await T.request(`share.certificate.reset`)}async function Gl(){return T.available?(await T.request(`share.devices.clear`)).devices??[]:[]}async function Kl(){return T.available?(await T.request(`share.devices.list`)).devices??[]:[]}async function ql(e,t,n){return T.available?(await T.request(`share.devices.set`,{id:e,state:t,permanent:n})).devices??[]:[]}async function Jl(e){return T.available?(await T.request(`share.devices.remove`,{id:e})).devices??[]:[]}async function Yl(){return T.available?(await T.request(`share.access.status`)).hasPassword:!1}async function Xl(e){return T.available?(await T.request(`share.access.password`,{password:e})).hasPassword:!1}var Zl=new Map,Ql=new Set,$l=0;function eu(){$l+=1;for(let e of Ql)e()}function tu(e,t){t?Zl.set(e,t):Zl.delete(e),eu()}function nu(e){return Zl.has(e)}function ru(e,t,n){Zl.get(e)?.(t,n)}function iu(e){return Ql.add(e),()=>Ql.delete(e)}function au(){return $l}function ou(e){return(0,z.useSyncExternalStore)(iu,au,au),{available:nu(e),open:(t,n)=>ru(e,t,n)}}function su(e){return[...Zl.keys()].filter(t=>t===e||t.startsWith(`${e}:`))}function cu(e){return(0,z.useSyncExternalStore)(iu,au,au),{available:su(e).length>0,open:(t,n)=>{let r=su(e).at(-1);r&&ru(r,t,n)}}}var lu=60,uu=[{id:`type`,label:`type`,width:150},{id:`size`,label:`size`,width:100},{id:`modified`,label:`modified`,width:150},{id:`created`,label:`created`,width:150},{id:`items`,label:`items`,width:70},{id:`linkCount`,label:`links`,width:70},{id:`linkStatus`,label:`link`,width:90},{id:`tags`,label:`tags`,width:150}],du=new Set,fu=`yafm.columnWidths`,pu=`yafm.reset-column-widths`,mu=64,hu=720,gu=160,_u=190,vu=120;function yu({listing:e,loading:t,error:r,find:i=yn,view:a,showImages:o,imageStripHeight:s=_u,onImageStripHeight:c,onSort:l,onSetTags:u,onOpen:f,onOpenFile:p,onSelectEntry:m,onOpenExternally:g,showCheckboxes:_=!0,openOnSingleClick:y=!1,shortcuts:x=an(),enableShortcuts:S=!0,refreshToken:C=0,onRefresh:w,onRename:T,onClipboardChanged:E,cutPaths:O=du,onTransfer:k,onAddToTray:ee,platform:A,onAddFavorite:te,onRemoveFavorite:ne,favoritePaths:re,onExtractArchive:ie,onOpenAsArchive:ae,onAddToStartMenu:j,onPaste:oe,confirmDelete:M=!1,previewVideoAudio:se=!1,previewVideoAutoplay:ce=!1,showDetails:le=!0,onPreviewInfo:ue,onActivate:de,groupOf:fe,onGridScroll:pe,gridFooter:me,allowBackgroundMenu:he=!0,readOnly:ge=!1,onSelectionChange:_e,onSelectionCountChange:ve,selectionMenuRequest:N,selectionMenuId:ye,singleSelect:be=!1,pendingRename:P=null,pendingRenameToken:xe=0,selectMatchesToken:Se=0,onLoadMore:Ce,onLoadRest:we,onEnsureComplete:Te,selectAllToken:Ee=0}){let F=D(),De=Fn(),Oe=(0,z.useRef)(null),Ae=(0,z.useRef)(null),je=(0,z.useRef)(null),Me=(0,z.useRef)(null),Ne=(0,z.useRef)(0),Pe=(0,z.useRef)(null),[Fe,Ie]=(0,z.useState)({top:0,height:640}),Le=(0,z.useRef)(null),Re=(0,z.useRef)(null),ze=(0,z.useRef)(!1),I=(0,z.useRef)(!1),L=(0,z.useRef)(null),Be=(0,z.useRef)(null),[Ve,He]=(0,z.useState)(null),[Ue,We]=(0,z.useState)(s),[Ge,qe]=(0,z.useState)(()=>new Set),[Je,Ye]=(0,z.useState)(()=>Ka(fu)??{}),Xe=(0,z.useRef)(Ge),Ze=(0,z.useRef)([]);Xe.current=Ge,(0,z.useEffect)(()=>_e?.([...Ge]),[Ge,_e]),(0,z.useEffect)(()=>ve?.(Ge.size),[Ge,ve]),(0,z.useEffect)(()=>{let e=N;if(!e||e.token===et.current)return;et.current=e.token;let t=[...Xe.current];t.length!==0&&($e({x:e.x,y:e.y,paths:t,background:!1}),Ot().then(_t,()=>_t(!1)))},[N]);let[Qe,$e]=(0,z.useState)(null),et=(0,z.useRef)(0),[tt,nt]=(0,z.useState)(null),[rt,at]=(0,z.useState)(null),[ot,st]=(0,z.useState)(null),ct=(0,z.useRef)(ot);ct.current=ot;let lt=(0,z.useRef)(0),ut=(0,z.useRef)(de);ut.current=de;let[dt,ft]=(0,z.useState)(()=>{let e=Wa(`yafm.preview.width`,320);return e>=220?e:320}),ht=(0,z.useCallback)(e=>{ft(e),Ga(`yafm.preview.width`,e)},[]),[gt,_t]=(0,z.useState)(!1),vt=(0,z.useCallback)((e,t)=>{let n=[...Xe.current];n.length!==0&&($e({x:e,y:t,paths:n,background:!1}),Ot().then(_t,()=>_t(!1)))},[]);(0,z.useEffect)(()=>{if(ye)return tu(ye,Ge.size>0?vt:null),()=>tu(ye,null)},[ye,Ge,vt]),(0,z.useEffect)(()=>{qe(new Set),st(null),$e(null),Re.current=null},[e?.path]),(0,z.useEffect)(()=>{We(s)},[s]),(0,z.useEffect)(()=>{qe(new Set),st(null),Re.current=null},[C]);let bt=e=>{Le.current={y:e.clientY,height:Ue},e.currentTarget.setPointerCapture(e.pointerId)},xt=e=>{let t=Le.current;if(!t)return;let n=Math.max(vu,Math.round(window.innerHeight*.7));We(Math.min(n,Math.max(vu,t.height+t.y-e.clientY)))},R=e=>{Le.current&&(Le.current=null,e.currentTarget.releasePointerCapture(e.pointerId),c?.(Ue))},St=()=>{We(_u),c?.(_u)},Tt=i.query.length>0,kt=(0,z.useMemo)(()=>uu.filter(e=>a.columns?.includes(e.id)),[a.columns]),At=a.columns?.includes(`linkTarget`)??!1,Nt=(0,z.useCallback)(e=>Math.min(hu,Math.max(mu,Je[e.id]??e.width)),[Je]),Pt=(0,z.useMemo)(()=>`minmax(160px, 1fr) ${kt.map(e=>`${Nt(e)}px`).join(` `)}`.trim(),[kt,Nt]),B=(0,z.useRef)(null),Ft=(0,z.useRef)(null),It=()=>Math.floor(Ft.current?.getBoundingClientRect().width??gu),Lt=e=>{let t=kt[0];t&&(e.preventDefault(),e.stopPropagation(),B.current={left:{id:t.id,start:Nt(t)},startX:e.clientX,nameStart:It()})},Rt=(e,t)=>{let n=kt[t],r=kt[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),B.current={left:{id:n.id,start:Nt(n)},right:{id:r.id,start:Nt(r)},startX:e.clientX,nameStart:0})},zt=e=>Ye(t=>{let n={...t};return delete n[e],qa(fu,n),n});(0,z.useEffect)(()=>{let e=e=>{let t=B.current;if(!t)return;let n=e.clientX-t.startX;Ye(e=>{if(!t.right){let r=Math.max(0,t.nameStart-gu),i=Math.min(Math.min(hu,t.left.start+r),Math.max(mu,t.left.start-n));return e[t.left.id]===i?e:{...e,[t.left.id]:i}}let r=t.left.start+t.right.start,i=Math.min(hu,Math.max(mu,t.left.start+n)),a=Math.min(Math.min(hu,r-mu),Math.max(Math.max(mu,r-hu),i));return{...e,[t.left.id]:a,[t.right.id]:r-a}})},t=()=>{B.current&&(B.current=null,Ye(e=>(qa(fu,e),e)))};return window.addEventListener(`pointermove`,e),window.addEventListener(`pointerup`,t),window.addEventListener(`pointercancel`,t),()=>{window.removeEventListener(`pointermove`,e),window.removeEventListener(`pointerup`,t),window.removeEventListener(`pointercancel`,t)}},[]),(0,z.useEffect)(()=>{let e=()=>Ye(()=>(qa(fu,{}),{}));return window.addEventListener(pu,e),()=>window.removeEventListener(pu,e)},[]);let Bt=(0,z.useMemo)(()=>({query:i?.query??``,matchCase:i?.matchCase??!1,regex:i?.regex??!1}),[i?.query,i?.matchCase,i?.regex]),Vt=i?.mode??`dim`,Ht=(0,z.useDeferredValue)(Bt),Ut=(0,z.useRef)(null),V=(0,z.useMemo)(()=>{if(!e)return[];let t=e.git?new Map(Object.entries(e.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,n=e.repositories?new Set(e.repositories):null,r=[e.path,e.signature,e.ordered??!1,e.tags,e.git,e.repositories,a.sort===`size`||a.sort===`items`?e.folderSizes:null,a.sort===`size`||a.sort===`items`?e.counts:null,Tt,Ht,Vt,De,a.sort,a.sortDescending,F,O],i=r=>{let i=r.isDirectory?In(De,r.fullPath):void 0,a=i?.name||r.name;return{entry:r,place:i,label:a,ranges:Tt?bn(a,Ht):null,tags:e.tags[r.name]??[],git:t?.get(r.name.toLowerCase())??null,repository:r.isDirectory&&(n?.has(r.name)??!1),cut:O.has(r.fullPath)}},o=Ut.current,s=o!==null&&r.length===o.shape.length&&r.every((e,t)=>e===o.shape[t]),c=o!==null&&s&&o.entries.length<=e.entries.length&&(o.entries.length===0||o.entries[0]===e.entries[0]&&o.entries[o.entries.length-1]===e.entries[o.entries.length-1]),l=e.ordered&&(a.sort===`modified`||a.sort===`created`),u=wu(a,e,F),d;if(c&&o!==null){let t=[];for(let n=o.entries.length;n<e.entries.length;n++){let r=i(e.entries[n]);Tt&&Vt!==`dim`&&r.ranges===null||t.push(r)}d=l?t.length===0?o.rows:[...o.rows,...t]:t.length>4e3?Tu([...o.rows,...t],a,e,F):Eu(o.rows,t,u)}else{let t=e.entries.map(i).filter(e=>!Tt||Vt===`dim`||e.ranges!==null);d=l?t:Tu(t,a,e,F)}return Ut.current={shape:r,entries:e.entries,rows:d},d},[e?.entries,e?.tags,e?.path,e?.signature,e?.ordered,e?.git,a.sort===`size`||a.sort===`items`?e?.folderSizes:null,a.sort===`size`||a.sort===`items`?e?.counts:null,Tt,Ht,Vt,De,a.sort,a.sortDescending,F,O]);Ze.current=V,(0,z.useEffect)(()=>{Ee!==0&&qe(new Set(Ze.current.map(e=>e.entry.fullPath)))},[Ee]),(0,z.useEffect)(()=>{Se!==0&&qe(new Set(Ze.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[Se]);let Wt=Math.max(40,a.iconSize+20),Gt=(Ce!==void 0||we!==void 0)&&!Tt?Math.max(V.length,e?.total??0):V.length,Kt=Math.min(Math.max(0,Math.floor(Fe.top/Wt)-4),Gt),qt=Math.min(Gt,Kt+Math.ceil(Fe.height/Wt)+10),Jt=Math.min(qt,V.length),Yt=(0,z.useMemo)(()=>V.slice(Math.min(Kt,V.length),Jt),[V,Kt,Jt]),Xt=Math.max(0,qt-Math.max(Kt,V.length));(0,z.useEffect)(()=>{V.length===0||Gt<=V.length||(Kt>=V.length?we?we():Ce?.():qt>=V.length&&Ce?.())},[Ce,we,V.length,Gt,Kt,qt]),(0,z.useEffect)(()=>{let e=Me.current;if(!e||a.mode!==`list`)return;e.scrollTop=0,Ie({top:0,height:e.clientHeight});let t=()=>Ie(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[a.mode]),(0,z.useEffect)(()=>{Ie(e=>({...e,top:0})),Me.current&&(Me.current.scrollTop=0)},[e?.path]),(0,z.useEffect)(()=>{if(i.currentPath){if(a.mode===`list`){let e=V.findIndex(e=>e.entry.fullPath===i.currentPath),t=Me.current;if(e<0||!t)return;let n=e*Wt;(n<t.scrollTop||n+Wt>t.scrollTop+t.clientHeight)&&(t.scrollTop=Math.max(0,n-t.clientHeight/2))}else Oe.current?.scrollIntoView({block:`nearest`})}},[i.currentPath,a.mode,V,Wt]);let[Zt,Qt]=(0,z.useState)({section:0,line:0}),[$t,en]=(0,z.useState)({columns:0,header:44,gap:10,margin:22}),tn=(0,z.useRef)(null),nn=a.mode===`grid`,rn=(0,z.useMemo)(()=>{if(!nn)return[];if(!fe)return ku(V,Ou);let e=[];for(let t of V){let n=fe(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,rows:[t]}):r.rows.push(t)}return e},[V,nn,fe]);(0,z.useLayoutEffect)(()=>{let e=L.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:$t.margin;en(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,on]=(0,z.useState)(0);(0,z.useEffect)(()=>{let e=L.current;if(!e||a.mode!==`grid`)return;let t=new ResizeObserver(()=>on(e=>e+1));return t.observe(e),()=>t.disconnect()},[a.mode]);let sn=(0,z.useMemo)(()=>{let e=a.gridSize,t=Math.max(1,$t.columns),{header:n,gap:r,margin:i}=$t,o=0;return{items:rn.map((a,s)=>{let c=Math.ceil(a.rows.length/t),l=c===0?0:c*e+(c-1)*r,u={section:a,start:o,height:n+l};return o=u.start+u.height+(s===rn.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:o}},[rn,$t,a.gridSize]),cn=(0,z.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=sn;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(Zt.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.rows.length/t)),u=Math.min(Math.max(Zt.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.rows.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,rows:c.section.rows.slice(l,l+d),total:c.section.rows.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[sn,Zt]),ln=(0,z.useRef)(null);(0,z.useLayoutEffect)(()=>{let e=L.current,t=tn.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=Hu(sn,Math.max(0,r-e.clientHeight/2));Qt(e=>e.section===i.section&&e.line===i.line?e:i)},[sn.columns,sn.tile,sn.header,sn.gap,sn.margin]),(0,z.useLayoutEffect)(()=>{let e=ln.current,t=L.current,n=tn.current;if(ln.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTop=Math.max(0,r+e.top-t.clientHeight/3)},[Zt]);let un=(0,z.useRef)(0),dn=(0,z.useCallback)(e=>{un.current===0&&(un.current=requestAnimationFrame(()=>{un.current=0;let t=tn.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=cn;if(r<a-2||r+i*1.5>a+o){let e=Hu(sn,Math.max(0,r-i));Qt(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&Ce?.()}))},[sn,cn,Ce]);(0,z.useEffect)(()=>()=>{Ne.current!==0&&cancelAnimationFrame(Ne.current),un.current!==0&&cancelAnimationFrame(un.current)},[]);let fn=(0,z.useCallback)(e=>{for(let t=0;t<sn.items.length;t++){let r=sn.items[t].section.rows.findIndex(t=>n(t.entry.fullPath,e));if(r<0)continue;let i=Math.floor(r/sn.columns),a=sn.items[t].start+(i>0?sn.header+i*(sn.tile+sn.gap):0);return ln.current={top:a},Qt({section:t,line:i}),!0}return!1},[sn]);(0,z.useEffect)(()=>{let e=Ae.current;if(!e||e.length===0)return;let t=e.filter(e=>V.some(t=>n(t.entry.fullPath,e)));if(t.length===0)return;Ae.current=null;let r=t[0],i=V.findIndex(e=>n(e.entry.fullPath,r));qe(new Set(t)),Re.current=r,a.mode===`list`&&Me.current&&i>=0?Me.current.scrollTop=Math.max(0,i*Wt-Me.current.clientHeight/2):fn(r)},[V,Wt,a.mode,fn]),(0,z.useEffect)(()=>{ln.current=null,Qt({section:0,line:0}),L.current&&(L.current.scrollTop=0)},[e?.path]),(0,z.useEffect)(()=>{Zt.section<rn.length||(ln.current=null,Qt({section:0,line:0}),L.current&&(L.current.scrollTop=0))},[rn.length,Zt.section]),(0,z.useEffect)(()=>{i.currentPath&&a.mode===`grid`&&fn(i.currentPath)},[i.currentPath,fn,a.mode]);let hn=(0,z.useMemo)(()=>o?V.filter(e=>!e.entry.isDirectory&&jn(e.entry.name)):[],[V,o]),U=hn.length,gn=(0,z.useMemo)(()=>hn.slice(0,lu),[hn]),vn=(0,z.useMemo)(()=>o?ku(gn,Du):[],[gn,o]),xn=(0,z.useMemo)(()=>vn.flatMap(e=>e.rows.map(e=>e.entry.fullPath)),[vn]),Sn=xn.filter(e=>Ge.has(e)).length,Cn=xn.length>0&&Sn===xn.length,wn=Sn>0&&!Cn,Tn=(0,z.useMemo)(()=>V.map(e=>e.entry.fullPath),[V]),En=(0,z.useMemo)(()=>nn?rn.flatMap(e=>e.rows.map(e=>e.entry.fullPath)):Tn,[Tn,nn,rn]),Dn=V.length>0&&Ge.size>=V.length,On=Ge.size>0&&!Dn,kn=()=>{be||(Dn?zn():qe(new Set(Tn)))},An=(0,z.useCallback)((e,t)=>{be||e.length===0||(qe(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(Re.current=e[0]??null))},[be]),Mn=e?.path??``,Nn=(0,z.useCallback)((e,t)=>{if(be){Re.current=t,qe(new Set([t]));return}let n=e.ctrlKey||e.metaKey;qe(r=>{if(e.shiftKey&&Re.current!==null){let e=Tn.indexOf(Re.current),i=Tn.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(Tn[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),Re.current=t,e}return Re.current=t,new Set([t])})},[Tn,be]),Pn=(0,z.useCallback)((e,t)=>{I.current=!1,Nn(e,t)},[Nn]),Ln=(0,z.useCallback)((e,t)=>{I.current=!0,Nn(e,t)},[Nn]),Rn=(0,z.useCallback)(e=>{be?(Re.current=e,qe(new Set([e]))):(Re.current=e,qe(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[be]),zn=(0,z.useCallback)(()=>{Re.current=null,I.current=!1,qe(new Set)},[]);(0,z.useEffect)(()=>{if(xe===0||!P||lt.current===xe||!e?.entries.some(e=>e.fullPath===P))return;lt.current=xe,Re.current=P,qe(new Set([P])),st({path:P,value:v(P)});let t=V.findIndex(e=>e.entry.fullPath===P),n=Me.current;if(!(t<0||!n)){if(a.mode===`list`){let e=t*Wt;n.scrollTop=Math.max(0,e-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(P)}"]`)?.scrollIntoView({block:`nearest`})})}},[Me,e,P,xe,Wt,V,a.mode]),(0,z.useEffect)(()=>{if(!ot)return;let e=V.findIndex(e=>e.entry.fullPath===ot.path),t=Me.current;if(!(e<0||!t)){if(a.mode===`list`){let n=e*Wt;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(ot.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[Me,ot,Wt,V,a.mode]);let Bn=(0,z.useCallback)(()=>$e(null),[]),Vn=(0,z.useCallback)((e,t)=>{e.isDirectory?f(e.fullPath,pn(t)):p?.(e.fullPath,pn(t))},[f,p]),Hn=(0,z.useCallback)((e,t,n)=>{He({entry:e,x:t,y:n})},[]),Un=(0,z.useRef)(null),Wn=(0,z.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path;al(e,Ge.has(n)?[...Ge]:[n])},[Ge]),Gn=(0,z.useCallback)(e=>{if(!el(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);Un.current=t?.dataset.directory===`true`?t.dataset.path??Mn:Mn,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[Mn]),Kn=(0,z.useCallback)(e=>{if(ge)return;let{paths:t,move:n}=tl(e),r=Un.current??Mn;Un.current=null,t.length!==0&&k&&(e.preventDefault(),k(t,r,!e.ctrlKey&&n))},[Mn,k,ge]),qn=(0,z.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),ge||!t&&!he)return;let n=Xe.current;t&&!n.has(t)&&qe(new Set([t])),t&&(Re.current=t);let r=t?n.has(t)?[...n]:[t]:[];$e({x:e.clientX,y:e.clientY,paths:r,background:!t}),Ot().then(_t,()=>_t(!1))},[he,Mn]),Jn=(0,z.useCallback)(()=>w?.(),[w]),Yn=(e,t)=>{Re.current=e,qe(new Set([e])),t&&st({path:e,value:v(e)}),Jn()},Xn=tt&&(0,W.jsx)(zo,{initialDirectory:Mn,initialName:tt.name,onCancel:()=>nt(null),onCompress:async e=>{let t=await wt(tt.paths,e);return!t.ok||!t.path?(ke(t.error??F(`could_not_create_the_archive`)),!1):(Yn(t.path,!1),!0)}}),Zn=async(e,t=!1)=>{let n=e,r=t;if(e.some(Il)){let t=[];for(let n of e)if(!Il(n))t.push(n);else{if(Ze.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){ke(F(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await Bl(n))}catch(e){ke(e instanceof Error?e.message:F(`the_file_could_not_be_copied`));return}}n=t,r=!1}await Dt(n,r)&&(_t(!0),E?.())},Qn=async e=>{if(!e)return;let t=await jt(e);t.cancelled||(t.ok?(Ae.current=t.created,Jn(),oe?.()):ke(F(`nothing_on_the_clipboard_could_be_pasted_here`)))},$n=async(e,t=!1)=>{if(!Mn)return;let n=e===null?await Ct(Mn,t):await Et(Mn,e);!n.ok||n.path===null?ke(n.error??F(`could_not_create_the_item`)):(Re.current=n.path,qe(new Set([n.path])),st({path:n.path,value:v(n.path)}),Jn())},er=e=>{qe(new Set([e.fullPath])),Re.current=e.fullPath,st({path:e.fullPath,value:e.name})},tr=(0,z.useCallback)(e=>st(t=>t&&{...t,value:e}),[]),nr=(0,z.useCallback)(()=>st(null),[]),rr=(0,z.useCallback)(async()=>{let e=ct.current;if(st(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=Ze.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name)return;let r=await mt(e.path,t);r.ok?(zn(),r.path&&T?.(e.path,r.path),Jn(),window.setTimeout(()=>Jn(),250)):ke(r.error??F(`could_not_rename_the_entry`))},[zn,T,Jn,F]),ir=async(e,t=!1)=>{if((t||M)&&!await ar(e,t))return;let n=t,r=await pt(e,n);if(!r.ok&&r.needsPermanent){if(!await ar(e,!0))return;n=!0,r=await pt(e,!0)}if(!r.ok&&r.needsRunningConfirm){if(!await or(e,n,r.running??[],!1))return;r=await pt(e,n,!0)}if(!r.ok&&!r.needsRunningConfirm&&(r.running?.length??0)>0)await or(e,n,r.running??[],!0);else if(r.ok)zn(),Jn();else{if(r.cancelled)return;ke(r.error??F(n?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},ar=(0,z.useCallback)((e,t)=>new Promise(n=>at({paths:e,permanent:t,resolve:n})),[]),or=(0,z.useCallback)((e,t,n,r)=>new Promise(i=>at({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),sr=(0,z.useCallback)(e=>{at(t=>(t?.resolve(e),null))},[]),cr=(0,z.useCallback)(()=>I.current&&Be.current!==null,[]),G=(0,z.useCallback)(()=>cr()?xn:En,[cr,xn,En]),K=(0,z.useCallback)(e=>{let t=cr(),n=t?Be.current:a.mode===`grid`?L.current:Me.current;if(!n||!t&&a.mode===`list`&&(e===`left`||e===`right`))return;let r=G();if(r.length===0)return;let i=Re.current&&r.includes(Re.current)?Re.current:Ge.size===1?[...Ge][0]:null,o=[...n.querySelectorAll(`[data-path]`)],s=i?o.find(e=>e.dataset.path===i):void 0,c=i?r.indexOf(i):-1,l=e===`left`?-1:1,u;u=s?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:xu(o,s.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):o[0]?.dataset.path??r[0],u&&(qe(new Set([u])),Re.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[G,Ge,cr,a.mode]);(0,z.useEffect)(()=>{if(!S||Qe)return;let e=e=>{if(_n(e.target))return;ut.current?.();let t=mn(e),n=[...Ge],r=n.length===1?V.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),K(t.slice(5));else if(t===`home`||t===`end`){let n=G();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];qe(new Set([r])),Re.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else H(x,`copy`,t)&&i(()=>{n.length>0&&Zn(n)}),H(x,`duplicate`,t)&&i(()=>{n.length!==0&&Mn&&it(n,Mn,!1).then(e=>{e.ok&&(e.created.length>0&&qe(new Set(e.created)),Jn())})}),H(x,`cut`,t)&&i(()=>{n.length>0&&Zn(n,!0)}),H(x,`paste`,t)&&i(()=>void Qn(Mn)),H(x,`delete`,t)&&i(()=>{n.length>0&&ir(n)}),H(x,`deletePermanently`,t)&&i(()=>{n.length>0&&ir(n,!0)}),H(x,`selectAll`,t)&&i(()=>{let e=ze.current&&o&&gn.length>0?gn.map(e=>e.entry.fullPath):Tn;qe(new Set(e)),Te?.(),Re.current=e[0]??null}),H(x,`invertSelection`,t)&&i(()=>{qe(new Set(Tn.filter(e=>!Ge.has(e)))),Re.current=Tn[0]??null}),H(x,`rename`,t)&&r&&i(()=>void er(r)),H(x,`open`,t)&&r&&i(()=>{r.isDirectory?f(r.fullPath):p?.(r.fullPath)}),H(x,`newFolder`,t)&&i(()=>void $n(null)),H(x,`terminal`,t)&&i(()=>void yt(Mn)),H(x,`properties`,t)&&i(()=>void Mt(n.length>0?n:Mn?[Mn]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[Tn,Zn,$n,Mn,S,Qe,f,p,G,Qn,ir,er,V,Ge,x,K]);let lr=rt?.running?(0,W.jsx)(Qo,{confirmLabel:rt.permanent?F(`delete`):F(`move`),message:rt.blocked?F(`programs_are_using_target_close_them_and_try_again`,{programs:Wu(rt.programs),target:rt.paths.length===1?F(`this_item`):F(`count_items`,{count:rt.paths.length})}):F(`programs_are_using_target_continue`,{programs:Wu(rt.programs),target:rt.paths.length===1?F(`this_item`):F(`count_items`,{count:rt.paths.length})}),onCancel:()=>sr(!1),onConfirm:rt.blocked?void 0:()=>sr(!0),programs:rt.programs??[]}):rt?(0,W.jsx)(Ke,{confirmLabel:rt.permanent?F(`delete`):F(`move`),danger:rt.permanent,message:rt.permanent?F(`permanently_delete_target_this_cannot_be_undone`,{target:rt.paths.length===1?F(`this_item`):F(`count_items`,{count:rt.paths.length})}):F(`move_target_to_the_recycle_bin`,{target:rt.paths.length===1?F(`this_item`):F(`count_items`,{count:rt.paths.length})}),onCancel:()=>sr(!1),onConfirm:()=>sr(!0),open:!0,title:rt.permanent?F(`delete_permanently`):F(`move_to_the_recycle_bin`)}):null,q=(0,z.useMemo)(()=>{if(!e||Ge.size===0)return null;let t=Tn.find(e=>Ge.has(e));return t?V.find(e=>e.entry.fullPath===t)?.entry??null:null},[Tn,e,V,Ge]),ur=(0,z.useMemo)(()=>{if(!e)return null;let t=e.entries.reduce((t,n)=>t+(n.isDirectory?e.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=e.entries.length;return{name:v(e.path)||e.path,path:e.path,isDirectory:!0,size:t,modified:0,fields:[{label:F(`type`),value:F(`folder`)},{label:F(`location`),value:e.parent??`—`},{label:F(`path`),value:e.path},{label:F(`size`),value:h(t)},{label:F(`items`),value:b(F,n,`k_1_item`,`count_items`)},{label:F(`modified`),value:`—`},{label:F(`created`),value:`—`},{label:F(`attributes`),value:`—`}]}},[e,F]),J=(0,z.useMemo)(()=>{if(!q||!e)return null;let t=q.isDirectory?e.folderSizes[q.name]:void 0,n=e.tags[q.name]??[],r=q.name.lastIndexOf(`.`),i=r>0&&r<q.name.length-1?q.name.slice(r+1).toUpperCase():`—`;return{name:q.name,path:q.fullPath,isDirectory:q.isDirectory,size:q.size,modified:q.modified,created:q.created,fields:[{label:F(`type`),value:Oa(q.name,q.isDirectory,q.linkTarget,F)},...q.isDirectory&&e.repositories?.includes(q.name)?[{label:F(`git`),value:F(`git_repository`)}]:[],...q.isEncrypted?[{label:F(`encryption`),value:F(`password_required`)}]:[],{label:F(`extension`),value:q.isDirectory?`—`:i},{label:F(`location`),value:e.path},{label:F(`full_path`),value:q.fullPath},{label:F(`size`),value:q.isDirectory?t===void 0?`—`:h(t):h(q.size)},...q.isDirectory?[{label:F(`items`),value:`${e.counts[q.name]??`—`}`}]:[],{label:F(`modified`),value:d(q.modified),time:q.modified},{label:F(`created`),value:d(q.created),time:q.created},{label:F(`link_status`),value:q.linkTarget==null?q.linkCount>1?F(`hard_link`):`—`:q.linkValid?`ok`:F(`broken`)},...q.linkTarget?[{label:F(`target`),value:q.linkTarget}]:[],...q.linkCount>1?[{label:F(`links`),value:String(q.linkCount)}]:[],{label:F(`attributes`),value:[q.isHidden?F(`hidden`):``,q.isSystem?F(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:F(`tags`),value:n.join(`, `)}]:[]]}},[e,q,F]),dr=Qe?.paths.length===1?Qe.paths[0]:null,fr=dr?V.find(e=>e.entry.fullPath===dr)?.entry:void 0,pr=fr?{path:fr.fullPath,isDirectory:fr.isDirectory}:null,mr=(0,z.useMemo)(()=>{let e=new Map(V.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return(Qe?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[Qe,V]),hr=J??ur,gr=(0,z.useRef)(ue);gr.current=ue,(0,z.useEffect)(()=>{gr.current?.(hr)},[ue,hr]);let _r=le&&hr&&(0,W.jsx)(bs,{info:hr,onWidth:ht,selectionNote:Ge.size>1?b(F,Ge.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:se,videoAutoplay:ce,width:dt});return r&&!e?(0,W.jsx)(af,{children:(0,W.jsx)(sf,{children:r})}):!e&&!t?(0,W.jsx)(af,{children:(0,W.jsx)(of,{children:F(`nothing_selected`)})}):a.mode===`grid`?(0,W.jsxs)(ud,{onPointerDown:de,children:[(0,W.jsxs)(dd,{children:[(0,W.jsxs)(yd,{ref:L,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||zn()},onContextMenu:e=>qn(e),onDragOver:Gn,onDragStart:Wn,onDrop:Kn,onScroll:e=>{let t=e.currentTarget;pe?.(t),dn(t)},children:[_&&V.length>0&&(0,W.jsxs)(sd,{children:[(0,W.jsx)(ad,{$checked:!be&&Dn,$partial:!be&&On,"aria-label":F(Dn?`select_none`:`select_all`),disabled:be,onClick:e=>{e.stopPropagation(),kn()},title:F(Dn?`select_none`:`select_all`),type:`button`,children:Dn?(0,W.jsx)(xi,{size:10}):On?(0,W.jsx)(od,{}):null}),(0,W.jsx)(`span`,{children:F(Dn?`select_none`:`select_all`)})]}),t&&!e?(0,W.jsx)(Td,{$size:a.gridSize,children:(0,W.jsx)(Yu,{size:a.gridSize})}):(0,W.jsxs)(`div`,{ref:tn,children:[(0,W.jsx)(bd,{"aria-hidden":`true`,style:{height:cn.top}}),(0,W.jsx)(Zu,{counts:e?.counts,currentPath:Tt?i.currentPath:null,groups:cn.parts,gridSize:a.gridSize,innerRef:Oe,onContextMenu:qn,onOpen:f,onOpenFile:p,onRenameCancel:nr,onRenameChange:tr,onRenameCommit:rr,onSelect:Pn,onToggle:Rn,onTogglePaths:be?void 0:An,openOnSingleClick:y,renaming:ot,searching:Tt,selected:Ge,showCheckboxes:_,showTarget:At}),(0,W.jsx)(bd,{"aria-hidden":`true`,style:{height:Math.max(0,cn.total-cn.top-cn.height)}})]}),!t&&e&&V.length===0&&(0,W.jsx)(rf,{children:(0,W.jsx)(of,{children:r??(Tt&&i.mode===`hide`?F(`no_entries_match_the_search`):F(`this_folder_is_empty`))})}),me]}),Qe&&(0,W.jsx)(Co,{canPaste:gt,directory:Mn,platform:A,allowCompression:!0,menu:Qe,onAddToTray:ee,onAddFavorite:te,onRemoveFavorite:ne,favoritePaths:re,onExtractArchive:ie,onOpenAsArchive:ae,onAddToStartMenu:j,onArchiveCreated:Yn,gitEntries:e?.git?.entries,onGitChanged:Jn,onClose:Bn,onCompressTo:(e,t)=>nt({paths:e,name:t}),onCopy:Zn,onCreateFile:e=>void $n(e),onCreateFolder:e=>void $n(null,e),onDelete:ir,onOpen:f,onOpenFile:p,onPaste:Qn,onRefresh:Jn,onRename:e=>{let t=V.find(t=>t.entry.fullPath===e)?.entry;t&&er(t)},shortcuts:x,target:pr,targets:mr}),Xn,lr]}),_r]}):(0,W.jsxs)(ud,{onPointerDown:de,children:[(0,W.jsxs)(dd,{children:[(0,W.jsxs)(fd,{onScroll:e=>{Me.current&&Me.current.scrollLeft!==e.currentTarget.scrollLeft&&(Me.current.scrollLeft=e.currentTarget.scrollLeft)},ref:je,style:{gridTemplateColumns:Pt},children:[(0,W.jsxs)(nd,{ref:Ft,children:[_&&(0,W.jsx)(ad,{$checked:!be&&Dn,$partial:!be&&On,"aria-label":F(Dn?`select_none`:`select_all`),disabled:be,onClick:e=>{e.stopPropagation(),kn()},title:F(Dn?`select_none`:`select_all`),type:`button`,children:Dn?(0,W.jsx)(xi,{size:10}):On?(0,W.jsx)(od,{}):null}),(0,W.jsxs)(pd,{onClick:()=>l(`name`),type:`button`,children:[F(`name`),bu(a,`name`)]}),(0,W.jsx)(id,{"aria-label":F(`resize_column`),onDoubleClick:()=>kt[0]&&zt(kt[0].id),onPointerDown:Lt,role:`separator`})]}),kt.map((e,t)=>(0,W.jsxs)(rd,{children:[(0,W.jsxs)(pd,{onClick:()=>l(e.id),type:`button`,children:[F(e.label),bu(a,e.id)]}),t<kt.length-1&&(0,W.jsx)(id,{"aria-label":F(`resize_column`),onDoubleClick:()=>zt(e.id),onPointerDown:e=>Rt(e,t),role:`separator`})]},e.id))]}),(0,W.jsxs)(md,{onClick:e=>{e.target===e.currentTarget&&zn()},onContextMenu:e=>qn(e),onDragOver:Gn,onDragStart:Wn,onDrop:Kn,onScroll:e=>{let t=e.currentTarget;je.current&&je.current.scrollLeft!==t.scrollLeft&&(je.current.scrollLeft=t.scrollLeft),Pe.current=t,Ne.current===0&&(Ne.current=requestAnimationFrame(()=>{Ne.current=0;let e=Pe.current;e&&Ie(t=>t.top===e.scrollTop&&t.height===e.clientHeight?t:{top:e.scrollTop,height:e.clientHeight})}))},ref:Me,children:[t&&!e?(0,W.jsx)(qu,{template:Pt,columns:kt.length}):(0,W.jsxs)(W.Fragment,{children:[Kt>0&&(0,W.jsx)(`div`,{style:{height:Kt*Wt}}),Yt.map(t=>{let n=t.entry.fullPath;return(0,W.jsx)($u,{current:Tt&&n===i.currentPath,dim:Tt&&t.ranges===null,height:Wt,iconSize:a.iconSize,innerRef:Oe,folderSizes:e.folderSizes,counts:e.counts,tagColors:e.tagColors,onContextMenu:qn,onOpen:Vn,onRenameCancel:nr,onRenameChange:tr,onRenameCommit:rr,onSelect:Pn,onTagEdit:Hn,onToggle:Rn,openOnSingleClick:y,renaming:ot?.path===n?{value:ot.value}:null,row:t,selected:Ge.has(n),showCheckboxes:_,showTarget:At,template:Pt,visible:kt},n)}),Xt>0&&Array.from({length:Xt},(e,t)=>(0,W.jsx)(Ju,{height:Wt},`pending-${t}`)),qt<Gt&&(0,W.jsx)(`div`,{style:{height:(Gt-qt)*Wt}})]}),!t&&e&&V.length===0&&(0,W.jsx)(af,{children:(0,W.jsx)(of,{children:r??(Tt&&i.mode===`hide`?F(`no_entries_match_the_search`):F(`this_folder_is_empty`))})})]}),o&&hn.length>0&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(hd,{onDoubleClick:St,onPointerDown:bt,onPointerMove:xt,onPointerUp:R,title:F(`drag_to_resize_double_click_to_reset`)}),(0,W.jsxs)(gd,{onPointerEnter:()=>{ze.current=!0},onPointerLeave:()=>{ze.current=!1},style:{height:Ue},children:[(0,W.jsxs)(_d,{children:[_&&!be&&xn.length>0&&(0,W.jsx)(ad,{$checked:Cn,$partial:wn,"aria-label":F(Cn?`select_none`:`select_all`),disabled:be,onClick:e=>{e.stopPropagation(),An(xn,!Cn)},title:F(Cn?`select_none`:`select_all`),type:`button`,children:Cn?(0,W.jsx)(xi,{size:10}):wn?(0,W.jsx)(od,{}):null}),F(`preview`),(0,W.jsx)(vd,{children:U>lu?`${gn.length} / ${U}`:U})]}),(0,W.jsx)(yd,{ref:Be,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||zn()},onContextMenu:e=>qn(e),children:(0,W.jsx)(Zu,{counts:e?.counts,currentPath:Tt?i.currentPath:null,groups:vn,gridSize:a.gridSize,onContextMenu:qn,onOpen:f,onOpenFile:p,onSelect:Ln,onToggle:Rn,onTogglePaths:be?void 0:An,openOnSingleClick:y,searching:Tt,selected:Ge,showCheckboxes:_,showTarget:At})})]})]}),Ve&&e&&(0,W.jsx)(Vc,{allTags:e.allTags,colors:e.tagColors,onChange:(e,t)=>u?.(Ve.entry.name,e,t),onClose:()=>He(null),tags:e.tags[Ve.entry.name]??[],x:Ve.x,y:Ve.y}),Qe&&(0,W.jsx)(Co,{canPaste:gt,directory:Mn,platform:A,allowCompression:!0,menu:Qe,onAddToTray:ee,onAddFavorite:te,onRemoveFavorite:ne,favoritePaths:re,onExtractArchive:ie,onOpenAsArchive:ae,onAddToStartMenu:j,onArchiveCreated:Yn,gitEntries:e?.git?.entries,onGitChanged:Jn,onClose:Bn,onCompressTo:(e,t)=>nt({paths:e,name:t}),onCopy:Zn,onCreateFile:e=>void $n(e),onCreateFolder:e=>void $n(null,e),onDelete:ir,onOpen:f,onOpenExternally:g,onOpenFile:p,onSelectEntry:m,onPaste:Qn,onRefresh:Jn,onRename:e=>{let t=V.find(t=>t.entry.fullPath===e)?.entry;t&&er(t)},shortcuts:x,target:pr,targets:mr}),Xn,lr]}),_r]})}function bu(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function xu(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}var Su=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function Cu(e,t,n,r){switch(t.sort){case`type`:return Oa(e.name,e.isDirectory,e.linkTarget,r);case`size`:return e.isDirectory?n.folderSizes[e.name]??0:e.size;case`modified`:return e.modified;case`created`:return e.created;case`items`:return e.isDirectory?n.counts[e.name]??-1:-1;case`linkCount`:return e.linkCount>1?e.linkCount:0;case`linkStatus`:return e.linkTarget==null?e.linkCount>1?2:3:+!e.linkValid;case`tags`:return(n.tags[e.name]??[]).join(`, `);default:return e.name}}function wu(e,t,n){return(r,i)=>{if(r.entry.isDirectory!==i.entry.isDirectory)return r.entry.isDirectory?-1:1;let a=Cu(r.entry,e,t,n),o=Cu(i.entry,e,t,n),s=typeof a==`number`&&typeof o==`number`?a-o:Su.compare(String(a),String(o));return e.sortDescending?-s:s}}function Tu(e,t,n,r){let i=new Map(e.map(e=>[e,Cu(e.entry,t,n,r)]));return[...e].sort((e,n)=>{if(e.entry.isDirectory!==n.entry.isDirectory)return e.entry.isDirectory?-1:1;let r=i.get(e),a=i.get(n),o=typeof r==`number`&&typeof a==`number`?r-a:Su.compare(String(r),String(a));return t.sortDescending?-o:o})}function Eu(e,t,n){if(t.length===0)return e;let r=[...t].sort(n),i=[...e];for(let e of r){let t=0,r=i.length;for(;t<r;){let a=t+r>>>1;n(i[a],e)<=0?t=a+1:r=a}i.splice(t,0,e)}return i}var Du=On.map(({kind:e,label:t})=>({id:e,label:t,match:t=>!t.entry.isDirectory&&An(t.entry.name)===e})),Ou=[{id:`folders`,label:`folders`,match:e=>e.entry.isDirectory},...Du.filter(e=>e.id===`image`||e.id===`video`),{id:`files`,label:`other_files`,match:()=>!0}];function ku(e,t){let n=t.map(e=>({id:e.id,label:e.label,rows:[]}));for(let r of e){let e=t.findIndex(e=>e.match(r));e>=0&&n[e].rows.push(r)}return n.filter(e=>e.rows.length>0)}function Au(e){return Math.max(24,Math.min(e-56,160))}function ju(e,t,n,r,i){switch(e){case`type`:return Oa(t.name,t.isDirectory,t.linkTarget,i);case`size`:return Gu(t,n);case`modified`:return d(t.modified);case`created`:return d(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function Mu(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function Nu(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(Mu(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function Pu(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function Fu(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function Iu(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(Mu(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${Fu(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${Fu(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function Lu(e,t){return`${e(`git_changes_inside`)}\n${Iu(e,t)}`}function Ru({name:e,ranges:t}){if(!t||t.length===0)return(0,W.jsx)(W.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,W.jsx)(nf,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,W.jsx)(W.Fragment,{children:n})}var zu=new WeakMap,Bu=new Map;function Vu(e){let t=Bu.get(e);return t||(t=new IntersectionObserver(e=>{for(let n of e){if(!n.isIntersecting)continue;let e=zu.get(n.target);zu.delete(n.target),t?.unobserve(n.target),e?.()}},{rootMargin:e}),Bu.set(e,t)),t}function Hu(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.rows.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function Uu(e,t,n){let r=Vu(n);return zu.set(e,t),r.observe(e),()=>{zu.delete(e),r.unobserve(e)}}function Wu(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function Gu(e,t){if(!e.isDirectory)return h(e.size);let n=t[e.name];return n===void 0?`—`:h(n)}function Ku({entry:e,size:t=18}){let n=D(),r=(0,z.useRef)(null),[i,a]=(0,z.useState)(!1);(0,z.useEffect)(()=>{if(i)return;let e=r.current;if(e){if(!(`IntersectionObserver`in window))a(!0);else return Uu(e,()=>a(!0),`250px`)}},[i]);let o=Be(i?e.fullPath:null,e.isDirectory,t>32),s=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,c=ze(s);return(0,W.jsxs)(ed,{$size:t,ref:r,children:[e.iconSource?.startsWith(`icon:`)?(0,W.jsx)(Ea,{name:e.iconSource.slice(5),size:t}):c?(0,W.jsx)(`img`,{alt:``,height:t,src:c,width:t}):o?(0,W.jsx)(`img`,{alt:``,height:t,src:o,width:t}):e.isDirectory?(0,W.jsx)(ti,{size:t}):(0,W.jsx)(Ea,{name:Ta(e.name),size:t}),e.isEncrypted&&(0,W.jsx)(td,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,W.jsx)(ha,{size:Math.max(8,Math.round(t*.52))})})]})}function qu({template:e,columns:t}){return(0,W.jsx)(W.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,W.jsxs)(Ed,{style:{gridTemplateColumns:e},children:[(0,W.jsxs)(Ad,{children:[(0,W.jsx)(Od,{style:{flexShrink:0,height:18,width:18}}),(0,W.jsx)(Od,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,W.jsx)(Od,{style:{width:t%2==0?44:92}},t))]},r))})}function Ju({height:e}){return(0,W.jsxs)(Dd,{style:{height:e},children:[(0,W.jsx)(Od,{style:{flexShrink:0,height:18,width:18}}),(0,W.jsx)(Od,{style:{width:`34%`}})]})}function Yu({size:e}){return(0,W.jsx)(W.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,W.jsxs)(Xd,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,W.jsx)(Zd,{children:(0,W.jsx)(Od,{style:{height:e,width:e}})}),(0,W.jsx)($d,{children:(0,W.jsx)(Od,{style:{height:9,width:`${t}%`}})})]},n))})}var Xu=(0,z.memo)(function({row:e,current:t,dim:n,iconSize:r,itemCount:i,showTarget:a,innerRef:o,selected:s,showCheckboxes:c,openOnSingleClick:l,renaming:u,onRenameChange:d,onRenameCommit:f,onRenameCancel:p,onSelect:m,onToggle:g,onContextMenu:_,onOpen:v,onOpenFile:y}){let b=D(),x=Fn(),S=!e.entry.isDirectory&&jn(e.entry.name),C=(0,z.useRef)(null),[w,T]=(0,z.useState)(!1);(0,z.useEffect)(()=>{if(!S||w)return;let e=C.current;if(e){if(!(`IntersectionObserver`in window))T(!0);else return Uu(e,()=>T(!0),`400px`)}},[S,w]);let E=xe(S&&w?e.entry.fullPath:null,192,e.entry.modified),[O,k]=(0,z.useState)(!1),ee=S&&E!==null&&!O,A=e.entry.fullPath,te=t=>{e.entry.isDirectory?v(A,pn(t)):y?.(A,pn(t))};return(0,W.jsxs)(Xd,{$current:t,$dim:n,$image:ee,$selected:s,onClick:e=>{m(e,A),l&&te(e)},onContextMenu:e=>_(e,A),onDoubleClick:e=>{l||te(e)},ref:e=>{C.current=e,t&&o&&(o.current=e)},title:e.entry.name,"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":A,draggable:!u,children:[c&&(0,W.jsx)(ld,{$checked:s,onClick:e=>{e.stopPropagation(),g(A)},onDoubleClick:e=>e.stopPropagation(),title:b(s?`deselect`:`select`),type:`button`,children:s&&(0,W.jsx)(xi,{size:10})}),(0,W.jsxs)(Zd,{children:[ee?(0,W.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>k(!0),src:E}):(0,W.jsx)(Qd,{children:e.place&&x.useIcons?(0,W.jsx)(Qs,{place:e.place,size:r}):(0,W.jsx)(Ku,{entry:e.entry,size:r})}),e.git&&(0,W.jsx)(Rd,{code:e.git,mark:!0,title:e.entry.isDirectory?Lu(b,e.git):Iu(b,e.git)}),e.repository&&(0,W.jsx)(Pd,{title:b(`git_repository`),children:(0,W.jsx)(hi,{size:9})})]}),(0,W.jsxs)($d,{children:[u?(0,W.jsx)(Qu,{onCancel:()=>p?.(),onChange:e=>d?.(e),onCommit:()=>f?.(),value:u.value}):(0,W.jsx)(ef,{$broken:e.entry.linkValid===!1,children:(0,W.jsx)(Ru,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,W.jsxs)(Md,{title:b(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,W.jsx)(ha,{size:9}),b(`encrypted`)]}),e.cut&&(0,W.jsxs)(Hd,{title:b(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,W.jsx)(ca,{size:9}),b(`cut`)]}),(0,W.jsx)(tf,{children:e.entry.isDirectory?i===void 0?Oa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,b):b(`type_count_items`,{type:Oa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,b),count:i}):b(`type_size`,{type:Oa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,b),size:h(e.entry.size)})}),a&&e.entry.linkTarget&&(0,W.jsxs)(Wd,{$block:!0,$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,W.jsx)(Sa,{size:9}),(0,W.jsx)(`span`,{children:e.entry.linkTarget})]})]})]})});function Zu({groups:e,gridSize:t,counts:n,showTarget:r,searching:i,currentPath:a,innerRef:o,selected:s,showCheckboxes:c,openOnSingleClick:l,renaming:u,onSelect:d,onToggle:f,onTogglePaths:p,onContextMenu:m,onOpen:h,onOpenFile:g,onRenameChange:_,onRenameCommit:v,onRenameCancel:y}){let b=D();return(0,W.jsx)(W.Fragment,{children:e.map(e=>{let x=e.rows.map(e=>e.entry.fullPath),S=x.filter(e=>s.has(e)).length,C=x.length>0&&S===x.length,w=S>0&&!C,T=e.total!==void 0&&e.rows.length<e.total;return(0,W.jsxs)(xd,{children:[e.headerShown!==!1&&(0,W.jsxs)(Sd,{children:[c&&p&&!T&&x.length>0&&(0,W.jsx)(ad,{$checked:C,$partial:w,"aria-label":b(C?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),p(x,!C)},title:b(C?`select_none`:`select_all`),type:`button`,children:C?(0,W.jsx)(xi,{size:10}):w?(0,W.jsx)(od,{}):null}),b(e.label),(0,W.jsx)(Cd,{children:e.total??e.rows.length}),(0,W.jsx)(wd,{})]}),(0,W.jsx)(Td,{$size:t,children:e.rows.map(e=>(0,W.jsx)(Xu,{current:i&&e.entry.fullPath===a,dim:i&&e.ranges===null,iconSize:Au(t),innerRef:o,itemCount:n?.[e.entry.name],onContextMenu:m,onOpen:h,onOpenFile:g,onSelect:d,onToggle:f,openOnSingleClick:l,onRenameCancel:y,onRenameChange:_,onRenameCommit:v,renaming:u?.path===e.entry.fullPath?u:null,row:e,selected:s.has(e.entry.fullPath),showCheckboxes:c,showTarget:r},e.entry.fullPath))})]},e.id)})})}function Qu({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,z.useRef)(null);return(0,z.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,W.jsx)(Ud,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var $u=(0,z.memo)(function({row:e,current:t,dim:n,selected:r,showCheckboxes:i,showTarget:a,openOnSingleClick:o,iconSize:s,height:c,template:l,visible:u,folderSizes:d,counts:f,tagColors:p,innerRef:m,renaming:h,onSelect:g,onToggle:_,onContextMenu:v,onOpen:y,onTagEdit:b,onRenameChange:x,onRenameCommit:S,onRenameCancel:C}){let w=D(),T=Fn(),E=e.entry.fullPath;return(0,W.jsxs)(kd,{$current:t,$dim:n,$height:c,$hidden:e.entry.isHidden,$selected:r,onClick:t=>{g(t,E),o&&y(e.entry,t)},onContextMenu:e=>v(e,E),onDoubleClick:t=>{o||y(e.entry,t)},ref:t?m:void 0,style:{gridTemplateColumns:l},"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":E,draggable:!h,children:[(0,W.jsxs)(Ad,{children:[i&&(0,W.jsx)(cd,{$checked:r,onClick:e=>{e.stopPropagation(),_(E)},onDoubleClick:e=>e.stopPropagation(),title:w(r?`deselect`:`select`),type:`button`,children:r&&(0,W.jsx)(xi,{size:10})}),e.place&&T.useIcons?(0,W.jsx)(ed,{children:(0,W.jsx)(Qs,{place:e.place,size:s})}):(0,W.jsx)(Ku,{entry:e.entry,size:s}),h?(0,W.jsx)(Qu,{onCancel:C,onChange:x,onCommit:S,value:h.value}):(0,W.jsx)(jd,{$broken:e.entry.linkValid===!1,title:e.entry.name,children:(0,W.jsx)(Ru,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,W.jsxs)(Md,{title:w(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,W.jsx)(ha,{size:9}),w(`encrypted`)]}),e.git&&(0,W.jsx)(Rd,{code:e.git,title:e.entry.isDirectory?Lu(w,e.git):Iu(w,e.git)}),e.repository&&(0,W.jsxs)(Nd,{title:w(`git_repository`),children:[(0,W.jsx)(hi,{size:9}),w(`git`)]}),e.cut&&(0,W.jsxs)(Hd,{title:w(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,W.jsx)(ca,{size:9}),w(`cut`)]}),a&&e.entry.linkTarget&&(0,W.jsxs)(Wd,{$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,W.jsx)(Sa,{size:9}),(0,W.jsx)(`span`,{children:e.entry.linkTarget})]})]}),u.map(t=>(0,W.jsx)(Gd,{children:t.id===`tags`?(0,W.jsx)(Kd,{onClick:t=>{t.stopPropagation(),b(e.entry,t.clientX,t.clientY)},title:w(`edit_tags`),type:`button`,children:e.tags.length>0?e.tags.map(e=>{let t=p?.[e]??`#64748b`;return(0,W.jsx)(qd,{$color:t,$ink:Bc(t),children:e},e)}):(0,W.jsx)(Jd,{children:`+`})}):t.id===`linkStatus`&&e.entry.linkValid===!1?(0,W.jsx)(Yd,{children:w(`broken`)}):t.id===`modified`?(0,W.jsx)(Fa,{value:e.entry.modified}):t.id===`created`?(0,W.jsx)(Fa,{value:e.entry.created}):ju(t.id,e.entry,d,f,w)},t.id))]})}),ed=C.span`
    position: relative;
    display: grid;
    place-items: center;
    width: ${({$size:e=18})=>e}px;
    height: ${({$size:e=18})=>e}px;
    flex-shrink: 0;

    svg {
        color: var(--text-muted);
    }

    img {
        display: block;
    }
`,td=C.span`
    position: absolute;
    right: -4px;
    bottom: -4px;
    display: grid;
    place-items: center;
    width: 14px;
    height: 14px;
    border: 1px solid var(--bg-primary);
    border-radius: 50%;
    background: #fbbf24;
    color: #1f2937;

    svg {
        color: inherit;
        stroke-width: 2.4;
    }
`,nd=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,rd=C.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,id=C.span`
    position: absolute;
    top: -10px;
    right: -13px;
    bottom: -10px;
    width: 10px;
    z-index: 2;
    cursor: col-resize;
    touch-action: none;

    &::after {
        content: "";
        position: absolute;
        top: 0;
        bottom: 0;
        left: 4px;
        width: 1px;
        background: transparent;
        transition: background 120ms ease;
    }

    &:hover::after,
    &:active::after {
        background: rgba(var(--accent-rgb), 0.75);
    }
`,ad=C.button`
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    padding: 0;
    border: 1px solid ${({$checked:e,$partial:t})=>e||t?`var(--border-color-focus)`:`var(--border-color-hover)`};
    border-radius: 4px;
    background: ${({$checked:e,$partial:t})=>e||t?`rgba(var(--accent-rgb), 0.8)`:`transparent`};
    color: #fff;
    cursor: pointer;
    transition: background 100ms ease, border-color 100ms ease;

    &:hover {
        border-color: var(--border-color-focus);
        background: ${({$checked:e,$partial:t})=>e||t?`rgba(var(--accent-rgb), 0.9)`:`rgba(148, 163, 184, 0.16)`};
    }

    &:disabled {
        opacity: 0.32;
        cursor: default;

        &:hover {
            border-color: var(--border-color-hover);
            background: transparent;
        }
    }
`,od=C.span`
    width: 7px;
    height: 2px;
    border-radius: 1px;
    background: #fff;
`,sd=C.div`
    position: sticky;
    top: -12px;
    z-index: 2;
    display: flex;
    align-items: center;
    gap: 8px;
    margin: -12px -14px 10px;
    padding: 9px 14px;
    background: var(--bg-primary);
    color: var(--text-muted);
    font-size: 11px;

    html.has-wallpaper & {
        background: rgba(var(--bg-rgb), 0.65);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
    }
`,cd=C.button`
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    padding: 0;
    border: 1px solid ${({$checked:e})=>e?`var(--border-color-focus)`:`var(--border-color-hover)`};
    border-radius: 4px;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.8)`:`transparent`};
    color: #fff;
    cursor: pointer;
    transition: background 100ms ease, border-color 100ms ease;

    &:hover {
        border-color: var(--border-color-focus);
        background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(148, 163, 184, 0.16)`};
    }
`,ld=C(cd)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,ud=C.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,dd=C.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,fd=C.div`
    display: grid;
    gap: 16px;
    padding: 10px 22px;
    border-bottom: 1px solid var(--border-color);
    font-size: 11px;
    min-width: 0;
    overflow-x: auto;
    overflow-y: hidden;
    scrollbar-width: none;

    &::-webkit-scrollbar {
        height: 0;
    }

    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-muted);
`,pd=C.button`
    display: flex;
    align-items: center;
    min-width: 0;
    padding: 0;
    border: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    letter-spacing: inherit;
    text-transform: inherit;
    cursor: pointer;

    &:hover {
        color: var(--text-primary);
    }
`,md=C.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,hd=C.div`
    height: 6px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.35);
    }
`,gd=C.div`
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    min-height: 0;
    background: rgba(var(--bg-rgb), 0.42);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,_d=C.div`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 6px 12px 0;
    margin-bottom: 5px;
    flex-shrink: 0;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-muted);
`,vd=C.span`
    font-family: var(--font-mono);
    font-size: 9px;
`,yd=C.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    /* The window is placed by the grid itself; the browser must not move it a second time. */
    overflow-anchor: none;
    padding: 12px 14px 24px;
`,bd=C.div`
    flex: none;
`,xd=C.section`
    & + & {
        margin-top: 22px;
    }
`,Sd=C.h3`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-muted);
`,Cd=C.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,wd=C.span`
    flex: 1;
    height: 1px;
    background: linear-gradient(to right, var(--border-color), transparent);
`,Td=C.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(${({$size:e})=>e+42}px, 1fr));
    grid-auto-rows: ${({$size:e})=>e}px;
    gap: 10px;
    align-content: start;
`,Ed=C.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,Dd=C.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,Od=C.span`
    display: block;
    height: 9px;
    border-radius: 4px;
    background: var(--border-color);
    animation: yafm-bone 1.25s ease-in-out infinite;

    @keyframes yafm-bone {
        0%, 100% {
            opacity: 0.3;
        }
        50% {
            opacity: 0.7;
        }
    }
`,kd=C.div`
    display: grid;
    gap: 16px;
    align-items: center;
    height: ${({$height:e})=>e}px;
    padding: 9px 12px;
    border: 1px solid ${({$selected:e})=>e?`rgba(var(--accent-rgb), 0.35)`:`transparent`};
    border-radius: var(--radius-md);
    background: ${({$current:e,$selected:t})=>e?`rgba(var(--accent-rgb), 0.14)`:t?`rgba(var(--accent-rgb), 0.09)`:`transparent`};
    box-shadow: ${({$current:e})=>e?`inset 3px 0 0 var(--accent-primary)`:`none`};
    font-size: 13px;
    color: var(--text-secondary);
    opacity: ${({$hidden:e,$dim:t})=>t?.3:e?.55:1};
    cursor: default;
    user-select: none;
    overflow: hidden;
    transition: background 110ms ease, border-color 110ms ease, opacity 110ms ease;

    &:hover {
        background: var(--bg-card-hover);
        border-color: var(--border-color);
        color: var(--text-primary);
    }
`,Ad=C.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,jd=C.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`,Md=C.span`
    display: inline-flex;
    align-items: center;
    gap: 3px;
    flex-shrink: 0;
    padding: 1px 6px;
    border: 1px solid rgba(251, 191, 36, 0.5);
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.15);
    color: #fbbf24;
    font-size: 8.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    white-space: nowrap;
`,Nd=C.span`
    display: inline-flex;
    align-items: center;
    gap: 3px;
    flex-shrink: 0;
    padding: 1px 6px;
    border: 1px solid rgba(167, 139, 250, 0.5);
    border-radius: 999px;
    background: rgba(167, 139, 250, 0.15);
    color: #a78bfa;
    font-size: 8.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    white-space: nowrap;
`,Pd=C.span`
    position: absolute;
    left: 5px;
    bottom: 5px;
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    border: 1px solid var(--bg-primary);
    border-radius: 50%;
    background: #a78bfa;
    color: #1f2937;
    pointer-events: none;

    svg {
        color: inherit;
        stroke-width: 2.4;
    }
`;function Fd(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function Id(e){return`color-mix(in srgb, ${Fd(e)} 62%, var(--text-primary))`}function Ld(e,t){return`color-mix(in srgb, ${Fd(e)} ${t}%, transparent)`}function Rd({code:e,title:t,mark:n=!1}){let r=n?Vd:Bd;return(0,W.jsx)(zd,{$mark:n,title:t,children:Nu(e).map(t=>(0,W.jsx)(r,{$tone:Pu(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var zd=C.span`
    display: inline-flex;
    align-items: center;
    gap: 3px;
    flex-shrink: 0;

    ${({$mark:e})=>e&&`
        position: absolute;
        top: 5px;
        right: 5px;
        pointer-events: none;
    `}
`,Bd=C.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Ld(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>Ld(e,12)};
    color: ${({$tone:e})=>Id(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,Vd=C.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Ld(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>Ld(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>Id(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,Hd=C.span`
    display: inline-flex;
    align-items: center;
    gap: 3px;
    flex-shrink: 0;
    padding: 1px 6px;
    border: 1px solid rgba(var(--accent-rgb), 0.4);
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--accent-primary);
    font-size: 8.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    white-space: nowrap;
    opacity: 0.85;
`,Ud=C.input`
    flex: 1;
    min-width: 0;
    padding: 2px 6px;
    border: 1px solid var(--border-color-focus);
    border-radius: 4px;
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    /* The border and the padding make the box six pixels taller than the line it edits. Pulling
       them back out of the flow keeps the text on the very line the name was on, instead of the
       grid sizing its row by the taller box and pushing the whole line down. */
    margin-block: -3px;
    outline: none;
`,Wd=C.span`
    display: inline-flex;
    flex: ${({$block:e})=>e?`0 0 auto`:`0 1 auto`};
    align-items: center;
    gap: 4px;
    overflow: hidden;
    min-width: 0;
    max-width: 100%;
    width: ${({$block:e})=>e?`100%`:`auto`};
    padding: 1px 7px;
    border: 1px solid ${({$broken:e})=>e?`rgba(248, 113, 113, 0.45)`:`rgba(var(--accent-rgb), 0.35)`};
    border-radius: 999px;
    background: ${({$broken:e})=>e?`rgba(248, 113, 113, 0.12)`:`rgba(var(--accent-rgb), 0.12)`};
    color: ${({$broken:e})=>e?`#f87171`:`var(--accent-primary)`};
    font-family: var(--font-mono);
    font-size: ${({$block:e})=>e?`9px`:`10px`};
    white-space: nowrap;

    svg {
        flex-shrink: 0;
        opacity: 0.85;
    }

    span {
        overflow: hidden;
        min-width: 0;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
`,Gd=C.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,Kd=C.button`
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: flex-start;
    gap: 3px;
    width: 100%;
    max-height: 100%;
    overflow: hidden;
    padding: 2px 4px;
    border: 1px dashed transparent;
    border-radius: var(--radius-sm);
    background: transparent;
    text-align: left;
    cursor: pointer;

    &:hover {
        border-color: var(--border-color);
        background: var(--bg-card-hover);
    }
`,qd=C.span`
    max-width: 100%;
    padding: 2px 8px;
    overflow: hidden;
    border-radius: 999px;
    background: ${({$color:e})=>e};
    color: ${({$ink:e})=>e};
    font-family: var(--font-sans);
    font-size: 11px;
    line-height: 1.5;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Jd=C.span`
    color: var(--text-muted);
    font-size: 11px;
`,Yd=C.span`
    color: #fca5a5;
`,Xd=C.div`
    position: relative;
    display: flex;
    flex-direction: column;
    min-width: 0;
    overflow: hidden;
    border: 1px solid ${({$current:e,$selected:t})=>e?`rgba(var(--accent-rgb), 0.5)`:t?`rgba(var(--accent-rgb), 0.4)`:`var(--border-color)`};
    border-radius: var(--radius-lg);
    /* A picture tile has no surface of its own, so a transparent image shows the wallpaper. The
       other tiles only carry a tint: over the wallpaper an opaque card reads as a hole in the
       window, while a tinted one blends the way a list row does. */
    background: ${({$image:e,$current:t,$selected:n})=>t?`rgba(var(--accent-rgb), 0.14)`:n?`rgba(var(--accent-rgb), 0.1)`:e?`transparent`:`rgba(var(--bg-rgb), 0.24)`};
    opacity: ${({$dim:e})=>e?.3:1};
    cursor: default;
    user-select: none;
    content-visibility: auto;
    transition: background 120ms ease, border-color 120ms ease, opacity 120ms ease,
    transform 140ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 140ms ease;

    &:hover {
        background: ${({$image:e})=>e?`rgba(var(--bg-rgb), 0.2)`:`rgba(var(--bg-rgb), 0.45)`};
        border-color: var(--border-color-hover);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
        transform: translateY(-1px);
    }
`,Zd=C.div`
    position: relative;
    display: flex;
    flex: 1;
    min-height: 0;
    overflow: hidden;

    img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
    }
`,Qd=C.span`
    display: grid;
    place-items: start;
    width: 100%;
    height: 100%;
    padding: 6px;
    overflow: hidden;

    svg {
        color: var(--text-muted);
    }

    img {
        display: block;
        object-fit: contain;
    }
`,$d=C.div`
    position: absolute;
    right: 0;
    bottom: 0;
    left: 0;
    display: flex;
    flex-direction: column;
    gap: 1px;
    padding: 18px 8px 6px;
    font-size: 11px;
    background: linear-gradient(to top, rgba(var(--bg-rgb), 0.92), rgba(var(--bg-rgb), 0));
    overflow: hidden;
`,ef=C.span`
    width: 100%;
    overflow: hidden;
    color: ${({$broken:e})=>e?`#f87171`:`var(--text-secondary)`};
    text-align: left;
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`,tf=C.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,nf=C.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,rf=C.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,af=C.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,of=C.p`
    font-size: 13px;
    color: var(--text-muted);
`,sf=C.p`
    max-width: 620px;
    font-family: var(--font-mono);
    font-size: 12px;
    color: #fca5a5;
    text-align: center;
    word-break: break-word;
`,cf=50,lf=160;function uf({git:e}){let t=D(),n=(0,z.useRef)(null),r=(0,z.useRef)(null),i=(0,z.useRef)(0),a=(0,z.useRef)(!1),[o,s]=(0,z.useState)(!1),[c,l]=(0,z.useState)(null),[u,d]=(0,z.useState)([]),[f,p]=(0,z.useState)(!1),[m,h]=(0,z.useState)(!1),[g,_]=(0,z.useState)(null),v=df(e),y=e.detached?t(`git_detached`):e.branch||t(`git`),x=(0,z.useCallback)(async(e,n,r)=>{if(!r&&a.current)return;a.current=!0;let o=++i.current;h(!0),_(null);try{let t=await Qa(e,n,cf);if(o!==i.current)return;d(e=>r?t.commits:[...e,...t.commits]),p(t.hasMore)}catch(e){o===i.current&&_(e instanceof Error?e.message:t(`git_log_failed`))}finally{o===i.current&&(a.current=!1,h(!1))}},[t]),S=()=>{let t=n.current?.getBoundingClientRect();t&&(l({right:window.innerWidth-t.right,bottom:window.innerHeight-t.top+8}),s(!0),d([]),p(!1),a.current=!1,x(e.root,0,!0))},C=(0,z.useCallback)(()=>s(!1),[]),w=(0,z.useCallback)(()=>{f&&!a.current&&x(e.root,u.length,!1)},[u.length,e.root,f,x]);(0,z.useEffect)(()=>{if(!o)return;let e=e=>{let t=e.target;t instanceof Element&&(t.closest(`[data-git-panel]`)||t.closest(`[data-git-chip]`))||C()},t=e=>{e.key===`Escape`&&C()},n=()=>C();return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`resize`,n),window.addEventListener(`blur`,n),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`resize`,n),window.removeEventListener(`blur`,n)}},[o,C]),(0,z.useEffect)(()=>{s(!1)},[e.root]),(0,z.useEffect)(()=>{let e=r.current;o&&e&&f&&!m&&e.scrollHeight<=e.clientHeight+4&&w()},[o,u.length,f,m,w]);let T=v===`pending`?[e.ahead>0?t(`git_ahead`,{count:e.ahead}):``,e.behind>0?t(`git_behind`,{count:e.behind}):``].filter(Boolean).join(` · `):t(v===`synced`?`git_synced`:`git_no_upstream`);return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(vf,{$open:o,$state:v,"aria-expanded":o,"data-git-chip":!0,onClick:()=>o?C():S(),ref:n,title:[y,T,e.changed>0?b(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`):``,e.root].filter(Boolean).join(`
`),type:`button`,children:[(0,W.jsx)(hi,{size:11}),(0,W.jsx)(yf,{children:y}),v===`synced`&&(0,W.jsx)(xf,{$state:`synced`,title:t(`git_synced`),children:(0,W.jsx)(xi,{size:9})}),v===`pending`&&(0,W.jsxs)(W.Fragment,{children:[e.ahead>0&&(0,W.jsxs)(xf,{$state:`pending`,children:[`↑`,e.ahead]}),e.behind>0&&(0,W.jsxs)(xf,{$state:`pending`,children:[`↓`,e.behind]})]}),v===`local`&&(0,W.jsx)(bf,{title:t(`git_no_upstream`)}),e.changed>0&&(0,W.jsx)(Sf,{children:e.changed})]}),o&&c&&(0,co.createPortal)((0,W.jsxs)(Cf,{$bottom:c.bottom,$right:c.right,"aria-label":t(`git`),"data-git-panel":!0,role:`dialog`,children:[(0,W.jsxs)(wf,{children:[(0,W.jsxs)(Tf,{children:[(0,W.jsx)(hi,{size:12}),t(`git`)]}),(0,W.jsx)(Ef,{"aria-label":t(`close`),onClick:C,title:t(`close`),type:`button`,children:(0,W.jsx)(Si,{size:10})})]}),(0,W.jsx)(Df,{title:e.root,children:e.root}),(0,W.jsxs)(Of,{children:[(0,W.jsxs)(kf,{title:y,children:[(0,W.jsx)(hi,{size:10}),y]}),e.upstream&&(0,W.jsxs)(Af,{children:[`→ `,e.upstream]}),(0,W.jsxs)(jf,{$state:v,children:[v===`synced`&&(0,W.jsx)(xi,{size:9}),T]})]}),e.changed>0&&(0,W.jsxs)(Mf,{children:[(0,W.jsx)(Nf,{}),b(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`)]}),(0,W.jsxs)(Pf,{children:[t(`commits`),u.length>0&&(0,W.jsxs)(Ff,{children:[u.length,f?`+`:``]})]}),(0,W.jsxs)(If,{onScroll:e=>{let t=e.currentTarget;t.scrollTop+t.clientHeight>=t.scrollHeight-lf&&w()},ref:r,children:[u.length===0&&!g&&(0,W.jsx)(Kf,{children:t(m?`git_loading_commits`:`no_commits_yet`)}),u.map(e=>(0,W.jsx)(pf,{commit:e},e.hash)),m&&u.length>0&&(0,W.jsx)(Yf,{children:t(`git_loading_commits`)}),g&&(0,W.jsxs)(qf,{children:[(0,W.jsx)(`span`,{children:g}),(0,W.jsx)(Jf,{onClick:()=>void x(e.root,u.length,u.length===0),type:`button`,children:t(`refresh`)})]})]})]}),document.body)]})}function df(e){return e.upstream?e.ahead>0||e.behind>0?`pending`:`synced`:`local`}function ff(e){return(e.refs??``).split(`,`).map(e=>e.trim()).filter(Boolean)}function pf({commit:e}){let t=ff(e),n=t.slice(0,2);return(0,W.jsxs)(Lf,{children:[(0,W.jsxs)(Rf,{children:[(0,W.jsx)(zf,{title:e.hash,children:e.short}),(0,W.jsx)(Bf,{title:e.subject,children:e.subject})]}),(0,W.jsxs)(Vf,{children:[(0,W.jsx)(`span`,{children:e.author}),(0,W.jsx)(Hf,{children:`·`}),(0,W.jsx)(Fa,{value:Date.parse(e.date)}),n.length>0&&(0,W.jsxs)(Uf,{children:[n.map(e=>(0,W.jsx)(Wf,{title:e,children:e},e)),t.length>n.length&&(0,W.jsxs)(Gf,{children:[`+`,t.length-n.length]})]})]})]})}function mf(e){return`color-mix(in srgb, ${e} 62%, var(--text-primary))`}function hf(e,t){return`color-mix(in srgb, ${e} ${t}%, transparent)`}var gf=`#58c982`,_f=`#e7b341`,vf=C.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: 280px;
    padding: 1px 8px;
    border: 1px solid ${({$state:e})=>e===`synced`?hf(gf,50):hf(_f,55)};
    border-radius: 999px;
    background: ${({$state:e})=>e===`synced`?hf(gf,10):hf(_f,12)};
    color: var(--text-secondary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    svg {
        flex-shrink: 0;
        color: ${({$state:e})=>mf(e===`synced`?gf:_f)};
    }

    &:hover {
        border-color: ${({$state:e})=>e===`synced`?hf(gf,70):hf(_f,75)};
        color: var(--text-primary);
    }

    ${({$open:e})=>e&&`background: rgba(var(--accent-rgb), 0.16); border-color: var(--border-color-focus);`}
`,yf=C.span`
    overflow: hidden;
    max-width: 170px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,bf=C.span`
    width: 5px;
    height: 5px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${mf(_f)};
`,xf=C.span`
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    color: ${({$state:e})=>mf(e===`synced`?gf:_f)};
`,Sf=C.span`
    flex-shrink: 0;
    min-width: 15px;
    padding: 0 4px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.20);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    text-align: center;
`,Cf=C.div`
    position: fixed;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
    display: flex;
    flex-direction: column;
    width: min(440px, calc(100vw - 32px));
    max-height: min(540px, calc(100vh - 96px));
    overflow: hidden;
    font-family: var(--font-sans);
    ${lo}
    ${Se}
`,wf=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-shrink: 0;
    padding: 10px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,Tf=C.span`
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 10px;
    font-weight: 600;
    color: var(--text-secondary);
    letter-spacing: 0.1em;
    text-transform: uppercase;

    &::before {
        content: "";
        width: 2px;
        height: 10px;
        flex-shrink: 0;
        border-radius: 2px;
        background: var(--accent-gradient);
    }

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,Ef=C.button`
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;
    transition: background 130ms ease, border-color 130ms ease, color 130ms ease;

    &:hover {
        border-color: var(--border-color);
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }
`,Df=C.div`
    overflow: hidden;
    flex-shrink: 0;
    padding: 7px 12px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    line-height: 1.5;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Of=C.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
    flex-shrink: 0;
    padding: 8px 12px;
    border-bottom: 1px solid var(--border-color);
`,kf=C.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    max-width: 190px;
    padding: 1px 7px;
    border: 1px solid rgba(var(--accent-rgb), 0.25);
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--text-secondary);
    font-size: 10px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,Af=C.span`
    overflow: hidden;
    max-width: 150px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,jf=C.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-left: auto;
    padding: 1px 8px;
    border-radius: 999px;
    border: 1px solid ${({$state:e})=>e===`synced`?hf(gf,50):hf(_f,55)};
    background: ${({$state:e})=>e===`synced`?hf(gf,10):hf(_f,12)};
    color: ${({$state:e})=>mf(e===`synced`?gf:_f)};
    font-size: 9.5px;
    font-weight: 600;
    white-space: nowrap;

    svg {
        flex-shrink: 0;
    }
`,Mf=C.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    padding: 6px 12px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-size: 10px;
`,Nf=C.span`
    width: 6px;
    height: 6px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);
`,Pf=C.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    padding: 9px 12px 5px;
    color: var(--text-muted);
    font-size: 9px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
`,Ff=C.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--bg-rgb), 0.55);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8.5px;
    letter-spacing: 0;
`,If=C.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 0 6px;
`,Lf=C.div`
    padding: 6px 7px;
    border-radius: var(--radius-sm);

    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,Rf=C.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,zf=C.span`
    flex-shrink: 0;
    padding: 0 4px;
    border: 1px solid rgba(var(--accent-rgb), 0.22);
    border-radius: 3px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    line-height: 15px;
`,Bf=C.span`
    overflow: hidden;
    min-width: 0;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Vf=C.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 3px;
    min-width: 0;
    color: var(--text-muted);
    font-size: 9.5px;
    white-space: nowrap;
`,Hf=C.span`
    opacity: 0.6;
`,Uf=C.span`
    display: inline-flex;
    gap: 4px;
    overflow: hidden;
    margin-left: auto;
`,Wf=C.span`
    overflow: hidden;
    max-width: 110px;
    padding: 0 4px;
    border: 1px solid rgba(var(--accent-rgb), 0.22);
    border-radius: 3px;
    background: rgba(var(--accent-rgb), 0.08);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 8px;
    line-height: 13px;
    text-overflow: ellipsis;
`,Gf=C.span`
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
`,Kf=C.p`
    margin: 0;
    padding: 22px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,qf=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 14px 12px;
    color: #f07171;
    font-size: 10.5px;
`,Jf=C.button`
    flex-shrink: 0;
    padding: 3px 8px;
    border: 1px solid rgba(240, 113, 113, 0.4);
    border-radius: var(--radius-sm);
    background: rgba(240, 113, 113, 0.10);
    color: #f07171;
    font: inherit;
    font-size: 9.5px;
    cursor: pointer;

    &:hover {
        background: rgba(240, 113, 113, 0.18);
    }
`,Yf=C.div`
    padding: 9px 8px 12px;
    color: var(--text-muted);
    font-size: 9.5px;
    text-align: center;
`,Xf=1500,Zf=20;function Qf(){let e=D(),t=(0,z.useRef)(null),[n,r]=(0,z.useState)(null),[i,a]=(0,z.useState)(!1),[o,s]=(0,z.useState)(null);(0,z.useEffect)(()=>{let e=!0,t=()=>ce().then(t=>{e&&r(t)},()=>{e&&r(null)});t();let n=window.setInterval(t,Xf);return()=>{e=!1,window.clearInterval(n)}},[]);let c=n?.indexing??[],l=n?.encryption??[],u=c.length+l.length;(0,z.useEffect)(()=>{u===0&&a(!1)},[u]);let d=()=>{let e=t.current?.getBoundingClientRect();e&&(s({right:window.innerWidth-e.right,bottom:window.innerHeight-e.top+8}),a(!0))},f=(0,z.useCallback)(()=>a(!1),[]);return(0,z.useEffect)(()=>{if(!i)return;let e=e=>{let t=e.target;t instanceof Element&&(t.closest(`[data-background-panel]`)||t.closest(`[data-background-chip]`))||f()},t=e=>{e.key===`Escape`&&f()},n=()=>f();return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`resize`,n),window.addEventListener(`blur`,n),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`resize`,n),window.removeEventListener(`blur`,n)}},[i,f]),u===0?null:(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)($f,{$open:i,"aria-expanded":i,"data-background-chip":!0,onClick:()=>i?f():d(),ref:t,title:e(`background_tasks`),type:`button`,children:[(0,W.jsx)(yi,{size:11}),(0,W.jsx)(ep,{children:u>9?`9+`:u})]}),i&&o&&(0,co.createPortal)((0,W.jsxs)(tp,{$bottom:o.bottom,$right:o.right,"aria-label":e(`background_tasks`),"data-background-panel":!0,role:`dialog`,children:[(0,W.jsxs)(np,{children:[(0,W.jsxs)(rp,{children:[(0,W.jsx)(yi,{size:12}),e(`background_tasks`)]}),(0,W.jsx)(ip,{"aria-label":e(`close`),onClick:f,title:e(`close`),type:`button`,children:(0,W.jsx)(Si,{size:10})})]}),(0,W.jsxs)(ap,{children:[c.length>0&&(0,W.jsxs)(op,{children:[(0,W.jsxs)(sp,{children:[e(`index_tasks`),(0,W.jsx)(cp,{children:c.length})]}),c.slice(0,Zf).map(e=>(0,W.jsx)(lp,{title:e,children:e},e)),c.length>Zf&&(0,W.jsxs)(up,{children:[`+`,c.length-Zf]})]}),l.length>0&&(0,W.jsxs)(op,{children:[(0,W.jsxs)(sp,{children:[e(`encryption`),(0,W.jsx)(cp,{children:l.length})]}),l.slice(0,Zf).map(e=>(0,W.jsx)(lp,{title:e,children:e},e)),l.length>Zf&&(0,W.jsxs)(up,{children:[`+`,l.length-Zf]})]})]})]}),document.body)]})}var $f=C.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 1px 8px;
    border: 1px solid rgba(var(--accent-rgb), 0.45);
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--text-secondary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }

    &:hover {
        border-color: rgba(var(--accent-rgb), 0.75);
        color: var(--text-primary);
    }

    ${({$open:e})=>e&&`background: rgba(var(--accent-rgb), 0.16); border-color: var(--border-color-focus);`}
`,ep=C.span`
    min-width: 14px;
    padding: 0 3px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 14px;
    text-align: center;
`,tp=C.div`
    position: fixed;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
    display: flex;
    flex-direction: column;
    width: min(420px, calc(100vw - 32px));
    max-height: min(460px, calc(100vh - 96px));
    overflow: hidden;
    font-family: var(--font-sans);
    ${lo}
    ${Se}
`,np=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-shrink: 0;
    padding: 10px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,rp=C.span`
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 10px;
    font-weight: 600;
    color: var(--text-secondary);
    letter-spacing: 0.1em;
    text-transform: uppercase;

    &::before {
        content: "";
        width: 2px;
        height: 10px;
        flex-shrink: 0;
        border-radius: 2px;
        background: var(--accent-gradient);
    }

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,ip=C.button`
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-tertiary);
    cursor: pointer;

    &:hover {
        border-color: var(--border-color);
        background: var(--bg-hover);
        color: var(--text-primary);
    }
`,ap=C.div`
    display: flex;
    flex-direction: column;
    gap: 14px;
    overflow-y: auto;
    padding: 12px;
`,op=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,sp=C.div`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 0 2px 4px;
    font-size: 9.5px;
    font-weight: 600;
    color: var(--text-tertiary);
    letter-spacing: 0.08em;
    text-transform: uppercase;
`,cp=C.span`
    min-width: 15px;
    padding: 0 4px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    text-align: center;
`,lp=C.div`
    overflow: hidden;
    padding: 2px 4px;
    border-radius: var(--radius-sm);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;

    &:hover {
        background: var(--bg-hover);
        color: var(--text-primary);
    }
`,up=C.span`
    padding: 2px 4px;
    color: var(--text-tertiary);
    font-family: var(--font-mono);
    font-size: 9.5px;
`,dp={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`,history:`history`},fp=`yafm://`,pp={overview:`home`,home:`home`,settings:`settings`,recycle:`recycle`,gallery:`gallery`,history:`history`};function mp(e){let t=e.toLowerCase();return t.startsWith(`yafm://`)&&!t.startsWith(`yafm://share/`)}function hp(e){return`${fp}${e===`home`?`overview`:e}`}function gp(e){return mp(e)?pp[e.slice(7).replace(/\/+$/,``).toLowerCase()]??null:null}function _p(e){let t=e.trim();if(t.length===0)return null;if(!mp(t))return t;let n=pp[t.slice(7).replace(/\/+$/,``).toLowerCase()];return n?hp(n):null}function vp({location:e,size:t=13}){switch(gp(e)){case`home`:return(0,W.jsx)(ei,{size:t});case`settings`:return(0,W.jsx)(di,{size:t});case`recycle`:return(0,W.jsx)(bi,{size:t});case`gallery`:return(0,W.jsx)(ti,{size:t});default:return y(e)?(0,W.jsx)(ji,{size:t}):(0,W.jsx)(ti,{size:t})}}function yp(e){let t=e.replace(/[\\/]+$/,``),n=Math.max(t.lastIndexOf(`\\`),t.lastIndexOf(`/`));return n>=0?t.slice(n+1):t}function bp(){let e=D();return t=>{let n=gp(t);return n?e(dp[n]):yp(t)}}var xp=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBwUBAQEBAQEAAAAAAAAAAAAAAAEAAgMEEAEBAQEBAAAAAAAAAAAAAAAAERIBAhEBAQEBAQAAAAAAAAAAAAAAABEBEgL/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwDxxAmHhQpIJITECETAAiMajJRgw0UFLBNBhZpRNDQikijSDCKzgxpBiFZzqjSDCKygxpBiVZRRrFCqygRrFEayyEaxQqsYEbQsLVZQI2hYDWcUaQsTWaRGgQEqFRNAAoEqFAgkgUkkSChc2QFCoAEYMLNCDDc4MLNKMPDZI3SQY05w0LNZw3PJ4bnlM1nk2WmTZLNZQctsjlM1lkctcjlDpllZbZHKFYZHLbKiVY5WW2VkqschlvAiNYZCOiFyl0wyEb5DLTWawhY6Ml75TVYd4WN8liarCBG0L3garKBGkCJus4DSFiawiMoCQDRBoqGAEhNBjLFLBhoaJndJDQ8NzyWaSG55PzybnlM7pIaNMmymKzybnlrzybJZ3WfPJueWnPIxMVnk0aQYhus4aNIomaTI5PBiFJFDxRKkijSKIVnFGkUKrOKNIojWWQy2gRGschltAiNY5LlvAharn75LHRCxNZrn7wuXRC98lrPTm7wsdHfJe+U3mufvAjbvkIm6wgRtC94m6ygNIEDVZwIeBAaaGh4fnGHGs4bLTJueUzus8n55ac8mymN1nzyfnk/OGhZ3Sc8mjSGgZ3WcNzh4MLFLBhkgEGIUAFVUhCWqpGRaFKh0SjUoZEo1IyLVUTIKqkICkggQyRZwI1CIse8LG3eBFWqwyXvl0QsLVc/fJO+XT3yTvlN5rn75LHR3hcpuueFjfvkvfKarDvCxvCwN5rXJ8tOeTZc3nrPnk3PLTnDQs0mTQ0NEzSwYaCmSwySCSKUZEqpUNVSUvelRpQrPQaMXLWhWWg0oY10tMdBoxRvpaYaWlDy30tMNLSi5b6GsNDpRct6qw0PPQXLejWGjaQjajWOjaSjREo0A4BRBCBDJFnAjQIqc1lC5bQIms1z98ly6IWKt5rn75Ll0d4XIrWa2gw0FlwpYIiQCSqgEAoUwmoUnel70qH0Gmfel71qGNNF0z0XRh5a6L30y0Xvow8ttF0y0XTUMbaDTHS0oeWug0y0FMPLbS0x0qoY20tMNLSgjfRtOfQ6EUb6HTDS0ouXRo3PTm0bnoQcunRuenNo2hBy6NG059G0II6NGrn0aiCN6NY6NpkRoiU1CgqAIIFhwCJ3gRoCaooKqYwIUtLWooelpKHemGG70tJ3pa1DGmid6TvSUwxp30XTOlrUajTvovekpe9Mah6FZ0KYYehSUKTD0KShTDGlLSVBQ9VZ1VGNKqzqqUaUayqqUa0ayqoUbaNphRoXLfno2nPRoZjp0bnpzaNpDl089G05tG56Zg5dXPRuenLz0fnpkcunRq5+ejaEZjoo1hz0bnWRG1FlTVkQ6LRBhKWkpa7ZijSlpO9LWoYbvS96Wl71rMMNS0tLTGoaloUtMMHvS1FMMGhQAtQQRSlUgTS6CSQJIIEkikCSFAgoKBIwRpUFD0azGoRpRrKjQo2puemFGgR0c9G56c/OmoHLo56Pz05tG56ZjPLp56Pz05uejc9MwcunRtObno+hBy6OehrDno2mYzCUKWlr0Qw1LQBqGCAATEAgSHQSJgAKiRUKSKoaJEgQ8SVJAh4okzR4oCQDxRIgHgREoGiiJQMgioUCCSSQggRo0qCPRrMyEaUedZUaFG3On056asxmN9H56c9NoCOjno2nPz0NA5aoE9DIIUjAQgUCGJIAhkUWKGSRIoeIAkA8USIEaBEiRQ8CIkih4okzgRpAiNJAjSBEqzih4ojWcCNIEBZxQ8CAkA8BEoHgQEqGKBAhAEUCCNRpUEejSJCNaNZCFHckndySQlAkkkkkAQpAEKSBCkgQpAAMkioUiAGSBUYESwIdJEgQ6BZRRpAiLOBGkCAs4EaBAWcUaQIDWcCNIERZo8CAkiPABKjRQIooQgQgi+ikndwSQJCCRSSBIUCQggqFSgoFUIKCqpCgqSESpIUkkkkggSCSEAUBgSCBDIGlhY0AEkCNEDWUCNIERpIEPFBSzgRpFAWcCNIESpIoeKAs0eBEXYgoV3chRaFShwpaFKhlSVVKHqpKFSh6FLVUoaqkqqUPVSKoQ9Gs6NSh6qSqpRpVWdGpQ4s6qBGiJRoUMi0aAKBJGQIJJCCEQgCgFBFihkiSKHAEkCNEkzgRpFAWcUPFERoVFegDQQdSGhQRSqoJIaFBJDUCSVVBJDVQSA1UEENGlFIUkgNQCEI0qSNRpRCMNBBDRKI0CkABkkEKBBCkkgFIHEAgikkCkkU//2Q==`,Sp=`/assets/bloom-BpfZWiaG.mp4`,Cp=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBQcBAQEBAQEAAAAAAAAAAAAAAAABAgMEEAEBAQEBAQAAAAAAAAAAAAAAEQESAkERAQEBAQAAAAAAAAAAAAAAAAARAUH/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwD4lUhdHABSWIkk1ESQtZiJCmsxAEYMaiAoaGjUQhoaGjUQkGHg8tRGcGNOR5WIzijXkeViVjBjXkeVhWMGNeVCFYxRryuVisYo15DcIrFRrCxFJAjSFgpEeFiRQA0SRSoQZjSSSaqAUy0GCkipAkVkhTjGEkLUQBEY1EBQ0GNRCw0NDRrMZJDQ+YbPLUQkND55Ny1mMs+TctOT8tRGXI8teTcrEY8m5a8jyqMeR5bcjyQY8rltyPKjDlct+VysGHIcujkOQc/Icujku+RXPyEdHIckVzwsdELyiueBG+4XfJGmMCNYG4kXGUA8CMxrCAeBGdxoqFMxQAQZaBDFEVmIwY5xzCDmGhsxqISGzDQ2Y3mMlhobk/K5iEhs8tOT55bzEZZ5Pnlrnk3Kxlnyblpnk3Koz5Ny0hooz5HMaQYqE5XLSCozgw6EJFDpSEih0BIuTqCs+Q5ahFVlyHLaBAYcl5dELuCufkm+XTyXfKDm5LuOnfJN8jTm5LHRyTfKNMIEbb5LuMxWMBruBGdxqskcIzuNYRGgMbjSg5h4bPKRyJD55Pnk+eWoyzzybPLXPJs8tZiM88nzy0zybPK5iEzybPLTPJs8qhM8m5PBioXkYYWgoiiIkCqgotVUMiVVQ6J0qBxrOqg0qZ0aB0WqimBUQUCCgLCxoERWW4TlvAgrn3yTfLphd8iuXcLy6d8l3yzxXNvkkdO4TlNaxz8ljeF3yyrCBG24WM61jXk3LXkc8o5M88n5aZ5NGkJnk2eWmeTRQmYbMNBVCwRSokFDdUMiUvSjSlrPou+lRrQ6ZdF6UbdB0x6DoG/QdMOl0o26XTDoegjboenP0PQRv0PTn6HoI6Oh6c/RugdFGufo3QN6NYZ6P0K1FlRrKtEWjRVAhgQJCb5bQEVhvkvLeByiubfJN8unkm+UXHPvkm46eS8o1jaGhoaI5kh4hVAFBVBAtLWoh6FZ7pd9LBpvom+ib6JvpRr0TfTPfROlRrvovTLfRd9BG3RemNDpVjXpdMaFCNug6ZdBQjbpdMaqLG3S6Y1UI36XTCjTdI6Oh6c/Q9FHR0bPTn6HPQR056P05c9Gz0EdWejZ6c2ejdIOrNGufPRs9IropmGejVBqiUzKiEQopYEOCDLfJeW8LEaFAFajmYN0tJvpqDSk30TfRN9LBp0TpnvovSxGm+idM90taGm+ib6Z0tFadFrOhQh99FpKqENQpKqLD0KRVCGoUtVCGqpFRYeqkqCNKqRUI0qrOjUI16GsaNKRt0bPTCjmhHRno2enPTUI6c9Hz05c9Gz0hHXno+enJno+ekHX0bPTlz0fPSDppq5s9Hz0it6LGm6QaIlGsqy30XpnQ6d4wfou6z6LurA++ib6JS7qhqXdLS1SGpaBRYNLUAQaWoBYgSCAkkAQgKgEEEkkEgQCgQCgSVYKoJCGo0iKRpRrOjSkbUc1jRqUjo6HPTCmpUjoz0fPTmz0bPSEdWej56cuejZ6Qjrz0bPTlz0bPSDqz0frHLno3SDKl3S7pXpSGpaBVINBAqwAEAiAUBQMoBQh4oikgQ8UBnFGkCAQGkLEQoHigpIB0BEYGQqMEAEMBFSSZEkkVJIBVBIGo0glGlHNZUag3o1jRzSkdGejZ6c9NUHTno3Tm6NRIZJPUAhBQAMghUeKCwiPFBISKNIECEih4ogSBGkUUZxQ8UBnFGkCAzijSBEGcCNYEBlAjWBEGcCNIEQZwI0gIEA8CMhEeBEUqFMgJJFSSQSSSrBGlQQ9GkFKRpRrOqg7YMMnsIWKHQQkGGQQsUMoEKJgCAhSgBDIQsUMgLFDIQkUMhSRQ4QQkCNIEQZwI1gQGUUaQIgzgRpAjIygRrAiDKKNIEZGcBpAiKzUOEQJAaQIypEYIighSKApIJJIPURge0gJIEklEgVAUACGRaqqGRaqBgCoQUCAUCAUCQSSQSSAAhkhCwIcEISBDxIsZwsawIiM4EaQIis4EaQIyM4WNYEQZwI1gRlWcBpAiKQI0iiDOI8UFegiqvYCi0KIZUtCqHoUlCiHqZ1UQ9VZ1URpVWdGgeqkoUGlVZ1UGlGs6qDSolVBoqSqoNESqoHRaqimRaKApJAEKRSxQUgSKHSDOBGkCMqzijSBEGcCNIoKzgRpFEGcCNIog0oVaHx60GhSoBoUErKqoAA0KgEGqglBqoJEGqggFVAA0aUQGqgIDVQTIZUEBqOFNgoiAsqKAUBQCioQFFSSQQCCKkkgEUFIpYoKAIEMCD//2Q==`,wp=`/assets/drift-BRBSQL2_.mp4`,Tp=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFoAAAMBAQEAAAAAAAAAAAAAAAEAAgMEBwEBAQEBAQAAAAAAAAAAAAAAAAECAwQQAQEBAQEAAAAAAAAAAAAAAAARARICEQEBAQEAAAAAAAAAAAAAAAAAEQES/8AAEQgA2AGAAwEiAAIRAAMRAP/aAAwDAQACEQMRAD8A8aAl5HpJJVCSRkklQkjFQCIiAVQxQCMGIJGKgwRMMXDFqoFcCFElcMKIK4YogrhgICNIYKzgNIEVUFUKCSJFAiRQIgikkikQKKJARoklBmSWXMkiqAJEQCJVCVQwAGKgwImDFQYURFRcGBEQYuDEqxnBjWGFOWcPLWGFWM4Y0hi0jOBGsMSkZcmNoEWkZQI1hi05YwxrA5KRlAjWBFpGUCNIECMy0gQqsyqGCpIlFAkigJKKSSKgiKOaREYIkYqDAiYMVmKhSIioqKgREVFxWeUqxnFZi4qJSIgxcHMKsRBi4MKvKIMXDCrEQxYxKsRDFwwpEQxcMCIgRpDFpyyh5awIU5ZQI1gRacsoEbQItTlhuBG24EKkYwI2iItIyhjSJi0jOA0gQqxANIkEgoEUCJBIqgxliJioqKgREGNIMFiIrlcVmJSIzFRcVEa5ZxUXBiVYmDFCLEwqIsASQhJIEkikkiEQIowwKNAww0RQgRRBEMWARnAjSFanLKJjWBFqcsYEbRMWnLGBG0TCpGMCNYEEjKBGkCKM4DSBBRiovkYxUiMxUXmKhV5RFRcGIsTBi4KLEwYJFhJIEkFgJTQqxFGooUiVdNZ01YlaUKzppErSmsqasK1o1lTSFa01nTUi1rRrKjSLWtLOjUjVWKKNRVEKIpCDRRYjcCNElIzgRpAi1OWUTG0CFTlhExvExacsYEbRO4tSNIMXBjCxMGKgwaiRgwgAgRBAKFVBCp3QqxKtNRU1qMbq6FRU1YzWlCs+grUStKFZ00iVdNZ0KsStKazppCtKNZU0hW1HpjRpFrWjWNNSLW9VWHQ9JFreqrDpVZjea2o1jVVI1mtc1TLpVZjeasUUUaqgIoBAigSrEQI0gQpGXIRrAi1IoSQICFWIQChViCmhU7rUZ3VVNTQrWYxujuhUboVrMZqqmpoVYzRoVNTutRldCpBYiqFTSRBpqSQVTUEgumoIq6NZiIujWdGkWtKqsqakVtRrHNVUjWa26VWFVWY1mt6qsKrpncazW+aqsM1WazG81tmqrHNVWY3mtSijWY1mrIGs60SJRYmgAV1jnVVNTQ3WoxR3U7oVNazGd0aFTU1rMY3VVNCg1ENTukFjJApaINSICQgIKkICAEBASEkgSBASBASBQUakoLGoEVdVWVGo01qqxo5rMVtV5rDNVWdxqt80axzVVncbzW+aqsM1VZjea3qqwqs9M7jVbUWVVWY3mooVNCu8cRoUAajJAKGtIUiCpAJKpAASqRIKhCJBRUiQWAkSCiETDFQwSIhUARJVACJKiJEkSEAiCEJJCCaBQVRqSiqqqgorWjWY1mK1qqxqs1I1W1VWNGsxvNb5qqwzVZrMaqgEHaJCBKkSRBSARhVIkqCBABRCJKgUiSoiRJUQiIYqESIhiwUiIVhBIiBGkCIkRCuAEQVGBEFUCCRMKgQiSoiQCIIsJJQEQKKoagQXRqBZaaVVZDUV0kQdHWEkqQCJCASQiSoFIBJEJJEAiQAiAhJIARIAAkSBCJFiQiwgkTAiyJEQIuEIzCNIYiRmDSJgRJijAiQVChAJIkJJRSICgRAUV2AS29BJAQkKCoopIggFKpRACIJCmhRIUgJSRFECAkCFEgQEgRRAigBEAJIoJhgkIkIshEQI0AIiBFwxEiIDSGBGZi4YEQVwEIkqhiEdFCppdHSjQCmiUTU0FSqCppEqqaimiVVNTQqpV01FCiVdNRTQq6amhQrShU0iVdNRRFqqKKahV0UUi1ZSNQokKRaIgUUSBRRJIEkooQSSgQwSlEwxRCJhURYkxRCJpoF0ZIEqyaFICGhSVQCSIQJEJpBQaaBEEkBBICgRAgJARaNGpEXBopUijSAookBRRopFFwSSNEQFFwiA4ypIkAMEigRKKBEg/9k=`,Ep=`/assets/ember-CtSz0YxR.mp4`,Dp=[{name:`blue`,accent:`#3b82f6`,secondary:`#6366f1`},{name:`indigo`,accent:`#6366f1`,secondary:`#8b5cf6`},{name:`violet`,accent:`#8b5cf6`,secondary:`#d946ef`},{name:`teal`,accent:`#14b8a6`,secondary:`#0ea5e9`},{name:`green`,accent:`#22c55e`,secondary:`#14b8a6`},{name:`amber`,accent:`#f59e0b`,secondary:`#f97316`},{name:`rose`,accent:`#f43f5e`,secondary:`#ec4899`},{name:`slate`,accent:`#64748b`,secondary:`#94a3b8`}],Op=[{id:`aurora`,name:`aurora`},{id:`dunes`,name:`dunes`},{id:`tide`,name:`tide`}],kp=[{id:`builtin:video:drift`,name:`drift`,url:wp,poster:Cp},{id:`builtin:video:ember`,name:`ember`,url:Ep,poster:Tp},{id:`builtin:video:bloom`,name:`bloom`,url:Sp,poster:xp}],Ap=Op.map(e=>({...e,variants:Dp.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:Ip(Lp(e.id,t,!1)),lightUrl:Ip(Lp(e.id,t,!0))}))})),jp=[{id:`ridgeline`,name:`ridgeline`},{id:`skyline`,name:`skyline`},{id:`orbit`,name:`orbit`}].flatMap(e=>Dp.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:Ip(Rp(e.id,t,!1)),lightUrl:Ip(Rp(e.id,t,!0))}))),Mp=new Map([...Ap.flatMap(e=>e.variants),...jp].map(e=>[e.id,e])),Np=new Map(kp.map(e=>[e.id,e]));function Pp(e,t=`dark`){if(Np.has(e))return Np.get(e).url;let n=Mp.get(e)??Mp.get(`builtin:${e.split(`:`)[1]??``}:indigo`);return n?t===`light`?n.lightUrl:n.url:null}function Fp(e){return Np.has(e)}function Ip(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}function Lp(e,t,n){return e===`dunes`?Wp(t,n):e===`tide`?Gp(t,n):Up(t,n)}function Rp(e,t,n){return e===`skyline`?Bp(t,n):e===`orbit`?Vp(t,n):zp(t,n)}function zp({accent:e,secondary:t},n){let r=$(t,n?`#e8eefc`:`#05070f`,n?.9:.86),i=$(e,n?`#f6f8ff`:`#0b1020`,n?.84:.72),a=$(t,n?`#dbe3f0`:`#0a0f1d`,n?.55:.66),o=$(e,n?`#c3cfdf`:`#060a14`,n?.6:.74),s=n?`#e9eefb`:`#05070d`,c=$(e,n?`#a9b8cc`:`#03050a`,n?.62:.9);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
    <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="${r}"/>
            <stop offset="0.62" stop-color="${i}"/>
            <stop offset="1" stop-color="${s}"/>
        </linearGradient>
        <radialGradient id="sun" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stop-color="${t}" stop-opacity="0.95"/>
            <stop offset="0.4" stop-color="${e}" stop-opacity="0.45"/>
            <stop offset="1" stop-color="${e}" stop-opacity="0"/>
        </radialGradient>
    </defs>
    <rect width="1920" height="1080" fill="url(#sky)"/>
    <circle cx="1450" cy="330" r="360" fill="url(#sun)"/>
    <circle cx="1450" cy="330" r="120" fill="${$(t,`#ffffff`,n?.45:.2)}" opacity="0.75"/>
    <path d="M0 650 L260 470 L470 610 L720 380 L980 640 L1240 430 L1520 620 L1750 470 L1920 560 V1080 H0 Z" fill="${a}" opacity="0.72"/>
    <path d="M0 790 L300 620 L560 760 L860 540 L1120 760 L1420 600 L1700 780 L1920 680 V1080 H0 Z" fill="${o}"/>
    <path d="M0 900 L240 810 L520 900 L800 760 L1080 900 L1380 800 L1660 900 L1920 830 V1080 H0 Z" fill="${c}"/>
    <path d="M0 650 L260 470 L470 610 L720 380 L980 640 L1240 430 L1520 620 L1750 470 L1920 560"
          fill="none" stroke="${e}" stroke-width="2.5" opacity="0.5"/>
    </svg>`}function Bp({accent:e,secondary:t},n){let r=$(t,n?`#e9eefc`:`#07040d`,n?.9:.84),i=$(e,n?`#f4f6ff`:`#100716`,n?.82:.7),a=$(e,n?`#b7c4d6`:`#08050e`,n?.7:.82),o=$(t,n?`#c9d3e2`:`#0b0613`,n?.66:.78),s=[[60,560,110],[190,470,90],[300,620,130],[450,390,100],[570,510,120],[710,330,110],[840,580,150],[1010,450,90],[1120,360,120],[1260,540,110],[1390,420,100],[1510,590,150],[1680,460,120],[1820,520,100]].map(([t,n,r],i)=>`<rect x="${t}" y="${n}" width="${r}" height="${1080-n}" fill="${i%2?a:o}" opacity="0.92"/>`+Array.from({length:5},(a,o)=>`<rect x="${t+14}" y="${n+24+o*34}" width="${Math.max(8,r-28)}" height="9" fill="${e}" opacity="${.16+i%3*.05}"/>`).join(``)).join(``);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
    <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="${r}"/>
            <stop offset="0.7" stop-color="${i}"/>
            <stop offset="1" stop-color="${n?`#e6ebf8`:`#05030a`}"/>
        </linearGradient>
        <linearGradient id="beam" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stop-color="${e}" stop-opacity="0"/>
            <stop offset="0.5" stop-color="${t}" stop-opacity="0.26"/>
            <stop offset="1" stop-color="${e}" stop-opacity="0"/>
        </linearGradient>
    </defs>
    <rect width="1920" height="1080" fill="url(#sky)"/>
    <circle cx="420" cy="260" r="180" fill="${t}" opacity="0.16"/>
    <path d="M0 600 L1920 520 V700 L0 780 Z" fill="url(#beam)"/>
    ${s}
    <rect x="0" y="720" width="1920" height="360" fill="${$(e,n?`#d5deea`:`#040208`,n?.7:.94)}" opacity="0.72"/>
    <path d="M0 720 H1920" stroke="${e}" stroke-width="2" opacity="0.35"/>
    </svg>`}function Vp({accent:e,secondary:t},n){let r=$(e,n?`#eef3ff`:`#03050d`,n?.88:.9),i=$(t,n?`#f8faff`:`#05030c`,n?.9:.94),a=$(t,e,.35),o=Array.from({length:90},(e,t)=>`<circle cx="${(t*197+83)%1920}" cy="${(t*311+149)%1080}" r="${t%9==0?2.4:1.2}" fill="${n?`#64748b`:`#ffffff`}" opacity="${.18+t%5*.08}"/>`).join(``);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
    <defs>
        <radialGradient id="space" cx="0.5" cy="0.45" r="0.78">
            <stop offset="0" stop-color="${$(e,t,.4)}" stop-opacity="0.5"/>
            <stop offset="0.55" stop-color="${r}"/>
            <stop offset="1" stop-color="${i}"/>
        </radialGradient>
        <radialGradient id="planet" cx="0.35" cy="0.3" r="0.8">
            <stop offset="0" stop-color="${$(t,`#ffffff`,.32)}"/>
            <stop offset="0.6" stop-color="${t}"/>
            <stop offset="1" stop-color="${$(e,n?`#cfd9e6`:`#08050f`,n?.55:.7)}"/>
        </radialGradient>
    </defs>
    <rect width="1920" height="1080" fill="url(#space)"/>
    ${o}
    <g transform="rotate(-18 960 540)">
        <ellipse cx="960" cy="540" rx="610" ry="210" fill="none" stroke="${a}" stroke-width="3" opacity="0.55"/>
        <ellipse cx="960" cy="540" rx="480" ry="150" fill="none" stroke="${e}" stroke-width="1.6" opacity="0.4"/>
        <ellipse cx="960" cy="540" rx="760" ry="280" fill="none" stroke="${t}" stroke-width="1.2" opacity="0.25"/>
    </g>
    <circle cx="960" cy="540" r="170" fill="url(#planet)"/>
    <circle cx="960" cy="540" r="220" fill="none" stroke="${e}" stroke-width="2" opacity="0.5"/>
    <circle cx="1450" cy="300" r="18" fill="${$(t,`#ffffff`,.4)}" opacity="0.9"/>
    </svg>`}function Hp(e){let t=e.replace(`#`,``),n=t.length===3?t.split(``).map(e=>e+e).join(``):t;return[Number.parseInt(n.slice(0,2),16),Number.parseInt(n.slice(2,4),16),Number.parseInt(n.slice(4,6),16)]}function $(e,t,n){let[r,i,a]=Hp(e),[o,s,c]=Hp(t),l=(e,t)=>Math.round(e+(t-e)*n);return`#${[l(r,o),l(i,s),l(a,c)].map(e=>e.toString(16).padStart(2,`0`)).join(``)}`}function Up({accent:e,secondary:t},n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
    <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="${$(e,n?`#f2f6ff`:`#05070f`,.9)}"/>
            <stop offset="0.55" stop-color="${$(t,n?`#eef2ff`:`#070b1c`,n?.86:.85)}"/>
            <stop offset="1" stop-color="${$(e,n?`#e8f0fb`:`#04060c`,n?.9:.94)}"/>
        </linearGradient>
        <linearGradient id="ribbon" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stop-color="${e}" stop-opacity="0"/>
            <stop offset="0.45" stop-color="${t}" stop-opacity="0.55"/>
            <stop offset="0.7" stop-color="${e}" stop-opacity="0.4"/>
            <stop offset="1" stop-color="${e}" stop-opacity="0"/>
        </linearGradient>
        <filter id="soft" x="-120%" y="-120%" width="340%" height="340%">
            <feGaussianBlur stdDeviation="110"/>
        </filter>
        <filter id="soft2" x="-120%" y="-120%" width="340%" height="340%">
            <feGaussianBlur stdDeviation="70"/>
        </filter>
    </defs>
    <rect width="1920" height="1080" fill="url(#bg)"/>
    <ellipse cx="420" cy="260" rx="540" ry="300" fill="${e}" opacity="${n?.45:.7}" filter="url(#soft)"/>
    <ellipse cx="1450" cy="220" rx="460" ry="260" fill="${t}" opacity="${n?.4:.66}" filter="url(#soft)"/>
    <ellipse cx="1050" cy="820" rx="620" ry="300" fill="${$(e,t,.5)}" opacity="${n?.26:.42}" filter="url(#soft)"/>
    <path d="M-100 700 C 380 460 760 880 1180 640 S 1780 380 2050 600" fill="none" stroke="url(#ribbon)" stroke-width="90" opacity="${n?.32:.5}" filter="url(#soft2)"/>
    <path d="M-100 760 C 380 520 760 940 1180 700 S 1780 420 2050 660" fill="none" stroke="${e}" stroke-width="3" opacity="${n?.3:.42}" filter="url(#soft2)"/>
    <path d="M-100 860 C 420 640 820 1040 1240 800 S 1820 540 2050 760" fill="none" stroke="${t}" stroke-width="3" opacity="${n?.26:.36}" filter="url(#soft2)"/>
</svg>`}function Wp({accent:e,secondary:t},n){let r=$(t,n?`#fff4e2`:`#120a05`,n?.9:.84),i=$(t,n?`#fff8ee`:`#1c0f07`,n?.82:.7),a=$(e,t,.25),o=$(e,n?`#e2cdae`:`#160b04`,n?.5:.55),s=$(e,n?`#ecdcc2`:`#1a0d05`,n?.6:.7),c=$(e,n?`#d9c1a2`:`#0b0603`,n?.7:.82);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
    <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="${r}"/>
            <stop offset="0.5" stop-color="${i}"/>
            <stop offset="1" stop-color="${n?`#f6ecdd`:`#0d0703`}"/>
        </linearGradient>
        <linearGradient id="dune1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="${a}" stop-opacity="${n?.5:.65}"/>
            <stop offset="1" stop-color="${o}" stop-opacity="${n?.16:.2}"/>
        </linearGradient>
        <linearGradient id="dune2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="${t}" stop-opacity="${n?.34:.4}"/>
            <stop offset="1" stop-color="${s}" stop-opacity="0.15"/>
        </linearGradient>
        <filter id="haze" x="-160%" y="-160%" width="420%" height="420%">
            <feGaussianBlur stdDeviation="90"/>
        </filter>
    </defs>
    <rect width="1920" height="1080" fill="url(#sky)"/>
    <circle cx="1480" cy="250" r="170" fill="${t}" opacity="0.42" filter="url(#haze)"/>
    <circle cx="1480" cy="250" r="110" fill="${$(t,`#ffffff`,.25)}" opacity="0.18" filter="url(#haze)"/>
    <path d="M0 690 C 320 600 560 700 840 650 C 1180 590 1430 680 1920 610 V1080 H0 Z" fill="url(#dune1)"/>
    <path d="M0 820 C 360 740 680 860 980 800 C 1320 730 1620 830 1920 770 V1080 H0 Z" fill="url(#dune2)"/>
    <path d="M0 940 C 420 880 760 980 1100 930 C 1440 880 1700 950 1920 910 V1080 H0 Z" fill="${c}" opacity="${n?.5:.75}"/>
</svg>`}function Gp({accent:e,secondary:t},n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
    <defs>
        <linearGradient id="sea" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="${$(e,n?`#e6f7fb`:`#02070a`,n?.88:.9)}"/>
            <stop offset="0.5" stop-color="${$(t,n?`#eefaf8`:`#03100f`,n?.85:.82)}"/>
            <stop offset="1" stop-color="${$(e,n?`#dff2f7`:`#020609`,n?.9:.94)}"/>
        </linearGradient>
        <filter id="blur" x="-120%" y="-120%" width="340%" height="340%">
            <feGaussianBlur stdDeviation="120"/>
        </filter>
        <linearGradient id="wave" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stop-color="${e}" stop-opacity="0"/>
            <stop offset="0.5" stop-color="${t}" stop-opacity="0.55"/>
            <stop offset="1" stop-color="${e}" stop-opacity="0"/>
        </linearGradient>
    </defs>
    <rect width="1920" height="1080" fill="url(#sea)"/>
    <ellipse cx="350" cy="840" rx="620" ry="280" fill="${e}" opacity="${n?.3:.45}" filter="url(#blur)"/>
    <ellipse cx="1550" cy="240" rx="520" ry="260" fill="${t}" opacity="${n?.26:.38}" filter="url(#blur)"/>
    <ellipse cx="1200" cy="960" rx="700" ry="240" fill="${$(e,t,.4)}" opacity="${n?.34:.5}" filter="url(#blur)"/>
    <path d="M-50 640 C 400 560 760 720 1160 640 S 1780 520 2000 600" fill="none" stroke="url(#wave)" stroke-width="3"/>
    <path d="M-50 740 C 420 660 800 820 1200 730 S 1800 620 2000 700" fill="none" stroke="url(#wave)" stroke-width="2"/>
    <path d="M-50 850 C 460 760 820 920 1220 830 S 1820 720 2000 800" fill="none" stroke="url(#wave)" stroke-width="2" opacity="0.75"/>
</svg>`}var Kp=/\.(mp4|webm|mov|m4v|ogv|mkv|avi|wmv)$/i;function qp(e){return Kp.test(e)}function Jp({settings:e,theme:t}){let n=e?.backgroundSource??null,r=n?.startsWith(`url:`)?n.slice(4):c(n)?n:null,i=n?.startsWith(`file:`)?n.slice(5):null,a=Ne(i),o=n?.startsWith(`builtin:`)?Pp(n,t):r??a,s=r===null?i===null?n!==null&&Fp(n):qp(i):qp(r.split(/[?#]/)[0]);if(!n||!o)return null;let l=`blur(${e?.backgroundBlur??Ve().backgroundBlur}px) saturate(${e?.backgroundSaturation??Ve().backgroundSaturation}%) brightness(${e?.backgroundBrightness??Ve().backgroundBrightness}%)`;return(0,W.jsxs)(Yp,{"aria-hidden":!0,children:[s?(0,W.jsx)(Zp,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:o,style:{filter:l}}):(0,W.jsx)(Xp,{src:o,style:{filter:l}}),(0,W.jsx)(Qp,{})]})}var Yp=C.div`
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
`,Xp=C.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,Zp=C.video`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,Qp=C.div`
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(var(--bg-rgb), 0.28), rgba(var(--bg-rgb), 0.5)),
    radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.08), transparent 60%);

    /* The light artwork is drawn pale already, so it only keeps a faint accent glow. */
    html[data-theme="light"] & {
        background: radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.06), transparent 60%);
    }
`;function $p({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=D(),s=(0,z.useRef)(null),[c,l]=(0,z.useState)(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return(0,z.useEffect)(()=>{s.current?.focus();let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200),r=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),i()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,r,!0),()=>{window.clearInterval(t),window.removeEventListener(`keydown`,r,!0)}},[n,i]),(0,co.createPortal)((0,W.jsx)(rm,{onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,W.jsxs)(im,{role:`alertdialog`,"aria-modal":`true`,children:[(0,W.jsx)(am,{children:o(`protected_folder`)}),(0,W.jsx)(om,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),(0,W.jsx)(sm,{children:t.map(e=>(0,W.jsxs)(cm,{children:[(0,W.jsx)(lm,{children:e.path}),(0,W.jsx)(um,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),(0,W.jsx)(dm,{children:em(o,u,r??!1)}),(0,W.jsx)(fm,{children:tm(o,u)}),(0,W.jsx)(pm,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),(0,W.jsxs)(mm,{children:[(0,W.jsx)(hm,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),(0,W.jsx)(gm,{disabled:c>0,onClick:a,type:`button`,children:c>0?nm(o,u,c):nm(o,u,0)})]})]})}),document.body)}function em(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function tm(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function nm(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var rm=C.div`
    position: fixed;
    inset: 0;
    z-index: 3500;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.76);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    ${I}
`,im=C.div`
    width: min(560px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${L}
`,am=C.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,om=C.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,sm=C.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    max-height: 220px;
    margin-bottom: 12px;
    overflow-y: auto;
    padding: 8px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.55);
`,cm=C.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,lm=C.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,um=C.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,dm=C.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,fm=C.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,pm=C.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,mm=C.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,hm=C.button`
    min-width: 84px;
    padding: 7px 12px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-secondary);
    font: inherit;
    font-size: 12px;
    cursor: pointer;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: 1px;
    }
`,gm=C.button`
    min-width: 110px;
    padding: 7px 12px;
    border: 1px solid rgba(248, 113, 113, 0.5);
    border-radius: var(--radius-sm);
    background: rgba(248, 113, 113, 0.16);
    color: #fca5a5;
    font: inherit;
    font-size: 12px;
    cursor: pointer;

    &:hover:not(:disabled) {
        border-color: rgba(248, 113, 113, 0.8);
        color: #fecaca;
    }

    &:disabled {
        opacity: 0.45;
        cursor: not-allowed;
    }
`;function _m({title:e,initial:t,confirmLabel:n,colors:r,initialColor:i,onCancel:a,onConfirm:o}){let s=D(),[c,l]=(0,z.useState)(t),[u,d]=(0,z.useState)(i??r?.[0]?.value),f=(0,z.useRef)(null);(0,z.useEffect)(()=>{f.current?.focus(),f.current?.select()},[]),(0,z.useEffect)(()=>{let e=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),a())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[a]);let p=()=>{let e=c.trim();e.length>0&&o(e,u)};return(0,co.createPortal)((0,W.jsx)(vm,{onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,W.jsxs)(ym,{"aria-modal":`true`,role:`dialog`,children:[(0,W.jsx)(bm,{children:e}),(0,W.jsx)(xm,{"aria-label":e,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),p())},ref:f,value:c}),r&&r.length>0&&(0,W.jsx)(Sm,{children:r.map(e=>(0,W.jsx)(Cm,{"aria-label":e.label,"aria-pressed":e.value===u,$active:e.value===u,$color:e.value,onClick:()=>d(e.value),title:e.label,type:`button`},e.value))}),(0,W.jsxs)(wm,{children:[(0,W.jsx)(Tm,{onClick:a,type:`button`,children:s(`cancel`)}),(0,W.jsx)(Em,{disabled:c.trim().length===0,onClick:p,type:`button`,children:n})]})]})}),document.body)}var vm=C.div`
    position: fixed;
    inset: 0;
    z-index: 3000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
    ${I}
`,ym=C.div`
    width: min(440px, 100%);
    padding: 20px 22px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-elevated);
    box-shadow: var(--shadow-dialog);
    ${L}
`,bm=C.h3`
    margin-bottom: 14px;
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
`,xm=C.input`
    width: 100%;
    padding: 8px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 12px;
    outline: none;

    &:focus {
        border-color: var(--border-color-focus);
    }
`,Sm=C.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
`,Cm=C.button`
    width: 22px;
    height: 22px;
    padding: 0;
    border: 2px solid ${({$active:e})=>e?`var(--text-primary)`:`transparent`};
    border-radius: 50%;
    background: ${({$color:e})=>e};
    box-shadow: ${({$active:e})=>e?`0 0 0 2px var(--bg-elevated)`:`none`};
    opacity: ${({$active:e})=>e?1:.72};
    cursor: pointer;

    &:hover {
        opacity: 1;
    }
`,wm=C.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 18px;
`,Tm=C.button`
    padding: 7px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-secondary);
    font: inherit;
    font-size: 12px;
    cursor: pointer;

    &:hover {
        color: var(--text-primary);
        border-color: var(--border-color-hover);
    }
`,Em=C(Tm)`
    border-color: transparent;
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--text-primary);

    &:hover {
        background: rgba(var(--accent-rgb), 0.28);
    }

    &:disabled {
        opacity: 0.5;
        cursor: default;
    }
`;function Dm(){let e=D(),[t,n]=(0,z.useState)(null),r=(0,z.useRef)(null),i=(0,z.useRef)(null);(0,z.useEffect)(()=>(Je(e=>new Promise(t=>{r.current=t,n(e)})),()=>Je(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return(0,z.useEffect)(()=>{if(t===null)return;i.current?.focus();let e=e=>{(e.key===`Escape`||e.key===`Enter`)&&(e.preventDefault(),e.stopPropagation(),a())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[t]),t===null?null:(0,co.createPortal)((0,W.jsx)(Om,{onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,W.jsxs)(km,{role:`alertdialog`,"aria-modal":`true`,children:[(0,W.jsx)(Am,{children:e(`notice`)}),(0,W.jsx)(jm,{children:t}),(0,W.jsx)(Mm,{children:(0,W.jsx)(Nm,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var Om=C.div`
    position: fixed;
    inset: 0;
    z-index: 3000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
    ${I}
`,km=C.div`
    width: min(440px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${L}
`,Am=C.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,jm=C.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`,Mm=C.div`
    display: flex;
    justify-content: flex-end;
`,Nm=C.button`
    min-width: 84px;
    padding: 7px 12px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-secondary);
    font: inherit;
    font-size: 12px;
    cursor: pointer;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: 1px;
    }
`;function Pm({value:e,onPick:t,onClose:n,allowDefault:r=!0}){let i=D(),a=(0,z.useRef)(null),o=(0,z.useRef)(null),[s,c]=(0,z.useState)(null);return(0,z.useLayoutEffect)(()=>{let e=a.current?.parentElement;if(!e)return;let t=e.getBoundingClientRect();c({top:t.bottom+6,left:t.left})},[]),(0,z.useLayoutEffect)(()=>{if(!s||!o.current)return;let e=o.current.getBoundingClientRect(),t=e.bottom>window.innerHeight-8?Math.max(8,s.top-e.height-12):s.top,n=e.right>window.innerWidth-8?Math.max(8,window.innerWidth-e.width-8):s.left;(t!==s.top||n!==s.left)&&c({top:t,left:n})},[s]),(0,z.useEffect)(()=>{if(!n)return;let e=e=>{e.target?.closest(`[data-icon-menu]`)||n()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,n),window.addEventListener(`resize`,n),document.addEventListener(`scroll`,n,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,n),window.removeEventListener(`resize`,n),document.removeEventListener(`scroll`,n,!0)}},[n]),(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`span`,{ref:a,style:{display:`none`}}),s&&(0,co.createPortal)((0,W.jsxs)(Fm,{"data-icon-menu":`true`,onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),ref:o,style:{position:`fixed`,top:s.top,left:s.left},children:[Object.keys(qs).map(n=>(0,W.jsx)(Im,{$active:e===n,onClick:()=>t(n),title:n,type:`button`,children:qs[n](16)},n)),(0,W.jsx)(Im,{onClick:async()=>{let e=await Xa([`.png`,`.ico`,`.svg`,`.jpg`,`.jpeg`,`.webp`]);e&&t(`file:${e}`)},title:i(`choose_an_image`),type:`button`,children:(0,W.jsx)(si,{size:13})}),r&&(0,W.jsx)(Im,{$active:!e,onClick:()=>t(null),title:i(`default`),type:`button`,children:(0,W.jsx)(Si,{size:12})})]}),document.body)]})}var Fm=C.div`
    position: absolute;
    z-index: 3600;
    top: calc(100% + 6px);
    left: 0;
    display: grid;
    grid-template-columns: repeat(6, 24px);
    gap: 4px;
    width: max-content;
    max-height: 236px;
    overflow-y: auto;
    padding: 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-float);
    ${He}
    transform-origin: top left;
`,Im=C.button`
    display: grid;
    place-items: center;
    width: 24px;
    height: 24px;
    padding: 0;
    border: 1px solid ${({$active:e})=>e?`var(--border-color-focus)`:`transparent`};
    border-radius: 5px;
    background: ${({$active:e})=>e?`rgba(var(--accent-secondary-rgb), 0.24)`:`transparent`};
    color: var(--text-secondary);
    cursor: pointer;

    &:hover {
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`,Lm=[{bit:256,group:`owner`,action:`read`},{bit:128,group:`owner`,action:`write`},{bit:64,group:`owner`,action:`execute`},{bit:32,group:`group`,action:`read`},{bit:16,group:`group`,action:`write`},{bit:8,group:`group`,action:`execute`},{bit:4,group:`other`,action:`read`},{bit:2,group:`other`,action:`write`},{bit:1,group:`other`,action:`execute`}];function Rm({request:e}){let t=D(),n=(0,z.useRef)(null),r=e.items.length===1,i=e.canUseSystemSheet,[a,o]=(0,z.useState)(`general`),[s,c]=(0,z.useState)(e.items[0]),[l,u]=(0,z.useState)(s.name),[d,f]=(0,z.useState)(Ym(s,`ReadOnly`)),[p,m]=(0,z.useState)(Ym(s,`Hidden`)),[g,_]=(0,z.useState)(Ym(s,`Archive`)),[y,b]=(0,z.useState)(s.unixModeValue??0),[x,S]=(0,z.useState)(!1),[C,w]=(0,z.useState)(null),[T,E]=(0,z.useState)(null),[O,k]=(0,z.useState)(!1),ee=(0,z.useRef)(!1),[A,te]=(0,z.useState)(null),[ne,re]=(0,z.useState)(0),[ie,ae]=(0,z.useState)(``),[j,oe]=(0,z.useState)([]),[M,se]=(0,z.useState)({}),[ce,le]=(0,z.useState)(!1),[ue,de]=(0,z.useState)(!1),[fe,pe]=(0,z.useState)(!1),me=(0,z.useRef)(!1),he=r&&!s.error,ge=r&&!s.directory&&!s.error,_e=he&&l.trim()!==s.name,ve=he&&i&&(d!==Ym(s,`ReadOnly`)||p!==Ym(s,`Hidden`)||!s.directory&&g!==Ym(s,`Archive`)),N=he&&!i&&y!==(s.unixModeValue??0),ye=he&&!i&&(N||ce&&s.directory),be=A!==null&&!Wm(j,A.tags),P=A!==null&&ne!==A.rating,xe=A!==null&&ie!==(A.comment??``),Se=A!==null&&!Gm(M,A.colors),Ce=be||P||xe||Se,we=_e||ve||ye||Ce,Te=e=>{c(e),u(e.name),f(Ym(e,`ReadOnly`)),m(Ym(e,`Hidden`)),_(Ym(e,`Archive`)),b(e.unixModeValue??0)},Ee=async()=>{if(!we||x)return!0;S(!0),w(null);try{let e=s.path;if(_e){let n=await mt(e,l.trim());if(!n.ok)return w(n.error??t(`could_not_rename_the_entry`)),!1;e=n.path??e}if(ve||ye){let n=await R({path:e,readOnly:i?d:void 0,hidden:i?p:void 0,archive:i&&!s.directory?g:void 0,unixMode:i?void 0:y,recursive:!i&&s.directory?ce:void 0});if(!n.ok)return w(n.error??t(`could_not_change_the_properties`)),!1;n.info&&(Te(n.info),e=n.info.path)}if(Ce){if(!await lt({path:e,tags:be?j:void 0,rating:P?ne:void 0,comment:xe?ie:void 0,colors:Se?M:void 0}))return w(t(`could_not_change_the_properties`)),!1;te({tags:[...j],rating:ne,comment:ie.length>0?ie:null,editable:!0,allTags:(A?.allTags??[]).map(e=>({...e,color:M[e.name]??e.color})),colors:{...M}})}if(_e&&!ve&&!N){let t=await st(e);t&&Te(t)}return!0}finally{S(!1)}},F=()=>tt(),De=async()=>{await Ee()&&F()};(0,z.useEffect)(()=>{a===`hashes`&&!ee.current&&ge&&(ee.current=!0,k(!0),ot(s.path).then(e=>E(e),()=>E({items:[]})).finally(()=>k(!1)))},[a,ge,s.path]),(0,z.useEffect)(()=>{a===`details`&&!me.current&&r&&(me.current=!0,xt(s.path).then(e=>{e&&(te(e),re(e.rating),ae(e.comment??``),oe(e.tags),se(e.colors))},()=>void 0))},[a,r,s.path]);let Oe=async()=>{let e=await st(s.path);e&&Te(e)},ke=async e=>{if(pe(!1),!he)return;let n=s.path.replace(/[\\/][^\\/]+$/,``),r=v(s.path),i=e===null?null:e.startsWith(`file:`)?e:`icon:${e}`;await Ue(n,r,i)?(c(e=>({...e,iconSource:i})),Re()):w(t(`could_not_change_the_properties`))};return(0,z.useEffect)(()=>{n.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),tt()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[]),(0,co.createPortal)((0,W.jsx)(Zm,{onPointerDown:e=>{e.target===e.currentTarget&&F()},children:(0,W.jsxs)(Qm,{role:`dialog`,"aria-modal":`true`,"aria-label":t(`properties`),children:[(0,W.jsx)($m,{children:r?(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(th,{disabled:!he,onClick:()=>pe(e=>!e),title:he?t(`change_icon`):void 0,type:`button`,children:(0,W.jsx)(Jm,{info:s})}),fe&&(0,W.jsx)(Pm,{allowDefault:!0,onClose:()=>pe(!1),onPick:e=>void ke(e),value:s.iconSource?.startsWith(`icon:`)?s.iconSource.slice(5):void 0}),(0,W.jsxs)(nh,{children:[(0,W.jsx)(ih,{"aria-label":t(`name`),disabled:!he,onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Enter`&&De()},spellCheck:!1,value:l}),(0,W.jsx)(ah,{children:Oa(s.name,s.directory,s.linkTarget,t)})]})]}):(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(th,{children:(0,W.jsx)(ti,{size:30})}),(0,W.jsxs)(nh,{children:[(0,W.jsx)(rh,{children:t(`count_items`,{count:e.items.length})}),(0,W.jsx)(ah,{children:t(`selection`)})]})]})}),(0,W.jsx)(oh,{}),r&&(0,W.jsxs)(sh,{role:`tablist`,children:[(0,W.jsx)(ch,{$active:a===`general`,onClick:()=>o(`general`),role:`tab`,type:`button`,children:t(`general`)}),(0,W.jsx)(ch,{$active:a===`details`,onClick:()=>o(`details`),role:`tab`,type:`button`,children:t(`details`)}),ge&&(0,W.jsx)(ch,{$active:a===`hashes`,onClick:()=>o(`hashes`),role:`tab`,type:`button`,children:t(`hashes`)}),!i&&(0,W.jsx)(ch,{$active:a===`permissions`,onClick:()=>o(`permissions`),role:`tab`,type:`button`,children:t(`permissions`)})]}),(0,W.jsxs)(lh,{children:[r?s.error?(0,W.jsx)(ng,{children:s.error}):a===`general`?(0,W.jsx)(zm,{info:s,readOnly:d,hidden:p,archive:g,windows:i,editable:he,onRefresh:()=>void Oe(),onReadOnly:f,onHidden:m,onArchive:_}):a===`details`?(0,W.jsx)(Bm,{info:s,editable:he&&A!==null,allTags:A?.allTags??[],tags:j,colors:M,rating:ne,comment:ie,onTags:oe,onColors:se,onRating:re,onComment:ae}):a===`hashes`?(0,W.jsx)(Vm,{hashes:T,hashing:O}):(0,W.jsx)(Hm,{info:s,mode:y,recursive:ce,advanced:ue,onAdvanced:de,onRecursive:le,onChange:b}):(0,W.jsx)(Qh,{children:e.items.map(e=>(0,W.jsxs)($h,{children:[(0,W.jsx)(eg,{title:e.path,children:e.name}),(0,W.jsx)(tg,{children:e.error?e.error:e.directory?t(`folder`):h(e.size)})]},e.path))}),C&&(0,W.jsx)(ng,{children:C})]}),(0,W.jsx)(oh,{}),(0,W.jsxs)(rg,{children:[i&&(0,W.jsx)(ag,{onClick:()=>void dt(e.items.map(e=>e.path)),type:`button`,children:t(`windows_properties`)}),(0,W.jsx)(ig,{}),(0,W.jsx)(og,{disabled:x,onClick:()=>void De(),ref:n,type:`button`,children:t(`ok`)}),(0,W.jsx)(og,{disabled:x,onClick:F,type:`button`,children:t(`cancel`)}),(0,W.jsx)(og,{disabled:x||!we,onClick:()=>void Ee(),type:`button`,children:t(`apply`)})]})]})}),document.body)}function zm({info:e,readOnly:n,hidden:r,archive:i,windows:a,editable:o,onRefresh:s,onReadOnly:c,onHidden:l,onArchive:u}){let d=D(),f=e.path.slice(0,Math.max(0,e.path.length-e.name.length-1)),p=Math.max(0,e.volumeTotal-e.volumeFree),m=e.volumeTotal>0?p/e.volumeTotal:0;return(0,W.jsxs)(dh,{children:[(0,W.jsxs)(fh,{children:[(0,W.jsx)(ph,{children:d(`general`)}),(0,W.jsx)(mh,{onClick:s,title:d(`refresh`),type:`button`,children:(0,W.jsx)(oi,{size:12})})]}),(0,W.jsxs)(uh,{children:[(0,W.jsx)(Km,{label:d(`type`),value:Oa(e.name,e.directory,e.linkTarget,d)}),(0,W.jsx)(Km,{label:d(`location`),value:f,wrap:!0}),(0,W.jsx)(Km,{label:d(`size`),value:e.size>0?d(`bytes_in_parentheses`,{size:h(e.size),bytes:e.size.toLocaleString()}):`—`}),e.directory&&(0,W.jsx)(Km,{label:d(`items`),value:d(`count_files_and_folders`,{files:e.fileCount,folders:e.folderCount})}),!e.directory&&e.sizeOnDisk>0&&(0,W.jsx)(Km,{label:d(`size_on_disk`),value:h(e.sizeOnDisk)}),e.fileSystem&&(0,W.jsx)(Km,{label:d(`filesystem`),value:e.fileSystem}),e.mountPoint&&(0,W.jsx)(Km,{label:d(`mount_point`),value:e.mountPoint,wrap:!0}),e.mountSource&&(0,W.jsx)(Km,{label:d(`mount_source`),value:e.mountSource,wrap:!0}),a?(0,W.jsx)(Km,{label:d(`attributes`),value:(0,W.jsxs)(Vh,{children:[(0,W.jsx)(qm,{checked:n,disabled:!o,label:d(`read_only`),onChange:c}),(0,W.jsx)(qm,{checked:r,disabled:!o,label:d(`hidden`),onChange:l}),!e.directory&&(0,W.jsx)(qm,{checked:i,disabled:!o,label:d(`archive`),onChange:u})]})}):(0,W.jsx)(Km,{label:d(`attributes`),value:e.attributes.map(e=>Xm(d,e)).join(`, `)||`—`}),(0,W.jsx)(Km,{label:d(`created`),value:(0,W.jsx)(Um,{value:e.created})}),(0,W.jsx)(Km,{label:d(`modified`),value:(0,W.jsx)(Um,{value:e.modified})}),(0,W.jsx)(Km,{label:d(`accessed`),value:(0,W.jsx)(Um,{value:e.accessed})})]}),e.volumeTotal>0&&(0,W.jsxs)(gh,{children:[(0,W.jsxs)(_h,{children:[(0,W.jsx)(`span`,{children:d(`free_space`)}),(0,W.jsxs)(`span`,{children:[h(e.volumeFree),` / `,h(e.volumeTotal)]})]}),(0,W.jsx)(vh,{children:(0,W.jsx)(yh,{$tone:t(m),$width:Math.round(m*100)})}),(0,W.jsxs)(bh,{children:[Math.round((1-m)*100),`%`]})]})]})}function Bm({info:e,editable:t,allTags:n,tags:r,colors:i,rating:a,comment:o,onTags:s,onColors:c,onRating:l,onComment:u}){let d=D(),[f,p]=(0,z.useState)(``),[m,h]=(0,z.useState)(`#2dd4bf`),g=e=>i[e]??n.find(t=>t.name===e)?.color??`#64748b`,_=[...new Set([...n.map(e=>e.name),...r])].sort((e,t)=>e.localeCompare(t)),v=e=>s(r.includes(e)?r.filter(t=>t!==e):[...r,e]),y=(e,t)=>c({...i,[e]:t}),b=()=>{let e=f.trim();e.length!==0&&(r.includes(e)||s([...r,e]),c({...i,[e]:m}),p(``))};return(0,W.jsxs)(dh,{children:[(0,W.jsx)(fh,{children:(0,W.jsx)(ph,{children:d(`details`)})}),(0,W.jsxs)(uh,{children:[(0,W.jsx)(Km,{label:d(`type`),value:Oa(e.name,e.directory,e.linkTarget,d)}),(0,W.jsx)(Km,{label:d(`path`),value:e.path,wrap:!0}),e.linkTarget&&(0,W.jsx)(Km,{label:d(`link_target`),value:e.linkTarget,wrap:!0}),e.unixMode&&(0,W.jsx)(Km,{label:d(`permissions`),value:(0,W.jsx)(Uh,{children:e.unixMode})})]}),(0,W.jsxs)(xh,{children:[(0,W.jsx)(Sh,{children:d(`tags`)}),_.length>0&&(0,W.jsx)(wh,{children:_.map(e=>{let n=g(e),i=r.includes(e);return(0,W.jsxs)(Th,{children:[(0,W.jsx)(yc,{ariaLabel:d(`color_of_tag`,{tag:e}),disabled:!t,title:d(`change_this_tag_s_color`),value:n,onChange:t=>y(e,t)}),(0,W.jsxs)(Eh,{$color:n,$ink:Bc(n),$on:i,disabled:!t,onClick:()=>v(e),type:`button`,children:[i&&(0,W.jsx)(xi,{size:10}),(0,W.jsx)(`span`,{children:e})]})]},e)})}),(0,W.jsxs)(Ch,{children:[(0,W.jsx)(yc,{ariaLabel:d(`color_of_the_new_tag`),disabled:!t,title:d(`color_of_the_new_tag`),value:m,onChange:h}),(0,W.jsx)(Dh,{disabled:!t,onChange:e=>p(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),b())},placeholder:d(`new_tag`),value:f}),(0,W.jsxs)(Oh,{disabled:!t||f.trim().length===0,onClick:b,type:`button`,children:[(0,W.jsx)(si,{size:11}),d(`add`)]})]})]}),(0,W.jsxs)(xh,{children:[(0,W.jsx)(Sh,{children:d(`rating`)}),(0,W.jsx)(kh,{children:[1,2,3,4,5].map(e=>(0,W.jsx)(Ah,{$on:e<=a,"aria-label":String(e),disabled:!t,onClick:()=>l(a===e?0:e),type:`button`,children:(0,W.jsx)(Ji,{size:16})},e))})]}),(0,W.jsxs)(xh,{children:[(0,W.jsx)(Sh,{children:d(`comment`)}),(0,W.jsx)(jh,{disabled:!t,onChange:e=>u(e.target.value),rows:3,spellCheck:!1,value:o})]})]})}function Vm({hashes:e,hashing:t}){let n=D(),[r,i]=(0,z.useState)(``);if(t||!e)return(0,W.jsxs)(Wh,{children:[n(`calculating`),`…`]});if(e.error)return(0,W.jsx)(ng,{children:e.error});let a=(e.items??[]).filter(e=>e.value.length>0),o=r.trim().toLowerCase(),s=o.length>0?a.some(e=>e.value.toLowerCase()===o):null;return(0,W.jsxs)(`div`,{children:[(0,W.jsx)(uh,{children:a.map(e=>(0,W.jsx)(Km,{label:e.name,value:(0,W.jsxs)(Gh,{children:[(0,W.jsx)(Kh,{children:e.value}),(0,W.jsx)(qh,{onClick:()=>void navigator.clipboard.writeText(e.value),title:n(`copy`),type:`button`,children:(0,W.jsx)(sa,{size:11})})]}),wrap:!0},e.name))}),(0,W.jsxs)(Jh,{children:[(0,W.jsx)(Yh,{children:n(`paste_a_hash_to_compare`)}),(0,W.jsx)(Xh,{onChange:e=>i(e.target.value),placeholder:`…`,spellCheck:!1,value:r}),s!==null&&(0,W.jsx)(Zh,{$ok:s,children:n(s?`hash_matches`:`hash_does_not_match`)})]})]})}function Hm({info:e,mode:t,recursive:n,advanced:r,onAdvanced:i,onRecursive:a,onChange:o}){let s=D(),c=(0,z.useMemo)(()=>Lm.map((e,n)=>(t&e.bit)===0?`-`:`rwx`[n%3]).join(``),[t]),l=4|!!e.directory,u=6|!!e.directory,d=[{value:0,label:s(`no_access`)},{value:l,label:s(`view_only`)},{value:u,label:s(`can_view_and_modify`)}],f=e=>Lm.filter(t=>t.group===e).reduce((e,n)=>(t&n.bit)===0?e:e|n.bit,0),p=(e,n)=>{let r=Lm.filter(t=>t.group===e).reduce((e,t)=>e|t.bit,0);o(t&~r|n&r)};return(0,W.jsxs)(dh,{children:[(0,W.jsx)(fh,{children:(0,W.jsx)(ph,{children:s(`permissions`)})}),(0,W.jsxs)(uh,{children:[(0,W.jsx)(Km,{label:s(`permissions`),value:(0,W.jsx)(Uh,{children:c})}),e.owner&&(0,W.jsx)(Km,{label:s(`owner`),value:e.owner}),e.group&&(0,W.jsx)(Km,{label:s(`group`),value:e.group})]}),(0,W.jsxs)(xh,{children:[(0,W.jsx)(Sh,{children:s(`permissions`)}),[`owner`,`group`,`other`].map(e=>(0,W.jsxs)(Mh,{children:[(0,W.jsx)(Nh,{children:s(e)}),(0,W.jsx)(Ph,{onChange:t=>p(e,Number(t.target.value)),value:f(e),children:d.map(e=>(0,W.jsx)(`option`,{value:e.value,children:e.label},e.value))})]},e))]}),(0,W.jsxs)(xh,{children:[(0,W.jsxs)(Fh,{onClick:()=>i(!r),type:`button`,children:[(0,W.jsx)(`span`,{children:r?`▾`:`▸`}),s(`advanced_permissions`)]}),r&&(0,W.jsxs)(Ih,{children:[(0,W.jsx)(Rh,{}),(0,W.jsx)(Rh,{children:s(`read`)}),(0,W.jsx)(Rh,{children:s(`write`)}),(0,W.jsx)(Rh,{children:s(`execute`)}),[`owner`,`group`,`other`].map(e=>(0,W.jsxs)(Lh,{children:[(0,W.jsx)(Rh,{children:s(e)}),Lm.filter(t=>t.group===e).map(e=>(0,W.jsx)(Rh,{children:(0,W.jsx)(`input`,{checked:(t&e.bit)!==0,onChange:n=>o(n.target.checked?t|e.bit:t&~e.bit),type:`checkbox`})},e.bit))]},e))]})]}),e.directory&&(0,W.jsx)(xh,{children:(0,W.jsx)(qm,{checked:n,label:s(`apply_to_all_subfolders`),onChange:a})})]})}function Um({value:e}){let t=(0,z.useSyncExternalStore)(Na,Pa),n=d(e),r=o(e,t);return(0,W.jsxs)(`span`,{children:[n,r!==n&&(0,W.jsxs)(hh,{children:[` · `,r]})]})}function Wm(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}function Gm(e,t){let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>e[n]===t[n])}function Km({label:e,value:t,wrap:n=!1}){return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(zh,{children:e}),(0,W.jsx)(Bh,{$wrap:n,title:typeof t==`string`?t:void 0,children:t})]})}function qm({checked:e,disabled:t=!1,label:n,onChange:r}){return(0,W.jsxs)(Hh,{$disabled:t,children:[(0,W.jsx)(`input`,{checked:e,disabled:t,onChange:e=>r(e.target.checked),type:`checkbox`}),n]})}function Jm({info:e}){let t=e.iconSource,n=t?.startsWith(`file:`)?t.slice(5):null,r=ze(n),i=Be(t?null:e.path,e.directory,!0);return t?.startsWith(`icon:`)?(0,W.jsx)(Ea,{name:t.slice(5),size:30}):r?(0,W.jsx)(eh,{alt:``,src:r}):i?(0,W.jsx)(eh,{alt:``,src:i}):e.directory?(0,W.jsx)(ti,{size:30}):(0,W.jsx)(ni,{size:30})}function Ym(e,t){return e.attributes.some(e=>e.toLowerCase()===t.toLowerCase())}function Xm(e,t){switch(t.toLowerCase()){case`readonly`:return e(`read_only`);case`hidden`:return e(`hidden`);case`system`:return e(`system`);case`directory`:return e(`folder`);case`archive`:return e(`archive`);case`compressed`:return e(`compressed`);case`encrypted`:return e(`encrypted`);case`reparsepoint`:return e(`link`);case`temporary`:return e(`temporary`);default:return t}}var Zm=C.div`
    position: fixed;
    inset: 0;
    z-index: 3400;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.64);
    ${I}
`,Qm=C.div`
    display: flex;
    flex-direction: column;
    width: min(540px, 100%);
    max-height: min(760px, 88vh);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${L}
`,$m=C.div`
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    padding: 16px 18px 12px;
`,eh=C.img`
    width: 34px;
    height: 34px;
    object-fit: contain;
`,th=C.button`    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 38px;
    height: 38px;
    padding: 0;
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    background: none;
    color: var(--accent-primary);
    cursor: pointer;

    &:hover:not(:disabled) {
        border-color: var(--border-color);
        background: var(--bg-input);
    }

    &:disabled {
        cursor: default;
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: 1px;
    }
`,nh=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    flex: 1;
`,rh=C.div`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ih=C.input`
    width: 100%;
    padding: 3px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 13px;
    font-weight: 600;

    &:focus {
        border-color: var(--border-color-focus);
        outline: none;
    }

    &:disabled {
        border-color: transparent;
        background: none;
    }
`,ah=C.div`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,oh=C.hr`
    height: 0;
    margin: 0;
    border: 0;
    border-top: 1px solid var(--border-color);
`,sh=C.div`
    display: flex;
    gap: 2px;
    padding: 8px 18px 0;
`,ch=C.button`
    padding: 6px 12px;
    border: 0;
    border-bottom: 2px solid ${({$active:e})=>e?`var(--accent-primary)`:`transparent`};
    background: none;
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-muted)`};
    font: inherit;
    font-size: 11.5px;
    cursor: pointer;

    &:hover {
        color: var(--text-primary);
    }
`,lh=C.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
`,uh=C.div`
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr);
    gap: 7px 12px;
    padding: 12px 18px 14px;
`,dh=C.div`
    display: flex;
    flex-direction: column;
`,fh=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 18px 0;
`,ph=C.div`
    color: var(--text-muted);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
`,mh=C.button`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 22px;
    height: 22px;
    padding: 0;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-muted);
    cursor: pointer;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }
`,hh=C.span`
    color: var(--text-muted);
`,gh=C.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 0 18px 14px;
`,_h=C.div`
    display: flex;
    justify-content: space-between;
    gap: 10px;
    color: var(--text-muted);
    font-size: 11px;
`,vh=C.div`
    height: 6px;
    overflow: hidden;
    border-radius: 3px;
    background: var(--bg-input);
`,yh=C.div`
    height: 100%;
    width: ${({$width:e})=>e}%;
    background: ${({$tone:e})=>e};
    border-radius: 3px;
`,bh=C.div`
    color: var(--text-muted);
    font-size: 10.5px;
    text-align: right;
`,xh=C.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,Sh=C.div`
    color: var(--text-muted);
    font-size: 11px;
`,Ch=C.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px;
`,wh=C.div`
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 2px;
`,Th=C.div`
    display: inline-flex;
    align-items: center;
    gap: 3px;
`,Eh=C.button`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 2px 8px;
    border: 1px solid ${({$on:e,$color:t})=>e?t:`var(--border-color)`};
    border-radius: 10px;
    background: ${({$on:e,$color:t})=>e?t:`transparent`};
    color: ${({$on:e,$ink:t})=>e?t:`var(--text-secondary)`};
    font: inherit;
    font-size: 10.5px;
    cursor: pointer;

    &:hover:not(:disabled) {
        border-color: ${({$color:e})=>e};
    }

    &:disabled {
        opacity: 0.6;
        cursor: default;
    }
`,Dh=C.input`
    flex: 1 1 90px;
    min-width: 70px;
    padding: 3px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11px;

    &:focus {
        border-color: var(--border-color-focus);
        outline: none;
    }
`,Oh=C.button`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 3px 7px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 10.5px;
    cursor: pointer;

    &:hover:not(:disabled) {
        border-color: var(--border-color-hover);
        background: var(--bg-card-hover);
    }

    &:disabled {
        opacity: 0.5;
        cursor: default;
    }
`,kh=C.div`
    display: flex;
    gap: 2px;
`,Ah=C.button`
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    padding: 0;
    border: 0;
    background: none;
    color: ${({$on:e})=>e?`var(--accent-primary)`:`var(--text-muted)`};
    cursor: pointer;

    &:hover:not(:disabled) {
        color: var(--accent-primary);
    }

    &:disabled {
        cursor: default;
    }
`,jh=C.textarea`
    width: 100%;
    padding: 6px 7px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
    resize: vertical;

    &:focus {
        border-color: var(--border-color-focus);
        outline: none;
    }
`,Mh=C.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,Nh=C.span`
    flex: 0 0 96px;
    color: var(--text-muted);
    font-size: 11.5px;
`,Ph=C.select`
    flex: 1;
    padding: 4px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
`,Fh=C.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    align-self: flex-start;
    padding: 0;
    border: 0;
    background: none;
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
    cursor: pointer;

    span {
        color: var(--text-muted);
        font-size: 10px;
    }
`,Ih=C.div`
    display: grid;
    grid-template-columns: 96px repeat(3, 1fr);
    gap: 5px 10px;
    margin-top: 6px;
`,Lh=C.div`
    display: contents;
`,Rh=C.div`
    color: var(--text-primary);
    font-size: 11px;

    &:first-child {
        color: var(--text-muted);
    }

    input {
        accent-color: var(--accent-primary);
        width: 13px;
        height: 13px;
    }
`,zh=C.div`
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,Bh=C.div`
    overflow: ${({$wrap:e})=>e?`visible`:`hidden`};
    color: var(--text-primary);
    font-size: 11.5px;
    line-height: 1.5;
    text-overflow: ellipsis;
    ${({$wrap:e})=>e?`overflow-wrap: anywhere;`:`white-space: nowrap;`}
`,Vh=C.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    align-items: center;
`,Hh=C.label`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    color: ${({$disabled:e})=>e?`var(--text-muted)`:`var(--text-primary)`};
    font-size: 11.5px;
    cursor: ${({$disabled:e})=>e?`default`:`pointer`};

    input {
        accent-color: var(--accent-primary);
        width: 13px;
        height: 13px;
    }
`,Uh=C.span`
    font-family: var(--font-mono);
`,Wh=C.p`
    margin: 0;
    padding: 14px 18px;
    color: var(--text-muted);
    font-size: 11.5px;
`,Gh=C.span`
    display: flex;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
`,Kh=C.span`
    min-width: 0;
    overflow-wrap: anywhere;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.45;
`,qh=C.button`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 18px;
    height: 18px;
    padding: 0;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-muted);
    cursor: pointer;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }
`,Jh=C.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,Yh=C.span`
    color: var(--text-muted);
    font-size: 11px;
`,Xh=C.input`
    width: 100%;
    padding: 5px 7px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 10.5px;

    &:focus {
        border-color: var(--border-color-focus);
        outline: none;
    }
`,Zh=C.span`
    color: ${({$ok:e})=>e?`#4ade80`:`#fca5a5`};
    font-size: 11px;
    font-weight: 600;
`,Qh=C.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-height: 320px;
    overflow-y: auto;
    padding: 10px 18px 12px;
`,$h=C.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 2px 0;
`,eg=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,tg=C.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 10.5px;
`,ng=C.p`
    margin: 0;
    padding: 0 18px 12px;
    color: #fca5a5;
    font-size: 11.5px;
`,rg=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
`,ig=C.div`
    flex: 1;
`,ag=C.button`
    padding: 4px 2px;
    border: 0;
    background: none;
    color: var(--accent-primary);
    font: inherit;
    font-size: 11px;
    cursor: pointer;

    &:hover {
        text-decoration: underline;
    }
`,og=C.button`
    min-width: 74px;
    padding: 6px 14px;
    border: 1px solid var(--border-color-hover);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 12px;
    cursor: pointer;

    &:hover:not(:disabled) {
        background: var(--bg-card-hover);
    }

    &:disabled {
        opacity: 0.5;
        cursor: default;
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: 1px;
    }
`,sg=`yafm.conflicts.last`;function cg(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function lg({conflicts:e,move:t,defaultAction:n,remember:r,onResolve:i,title:a,subtitle:o}){let s=D(),c=(r?cg(Ka(sg)):null)??cg(n),[l,u]=(0,z.useState)(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&c===`overwrite`?`skip`:c,name:e.suggestedName}]))),f=(0,z.useRef)(null),p=(e,t)=>u(n=>({...n,[e]:{...n[e],...t}})),m=t=>u(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),g=e.every(e=>{let t=l[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return(0,z.useEffect)(()=>{f.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),i(null)):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[i]),(0,co.createPortal)((0,W.jsx)(dg,{onPointerDown:e=>{e.target===e.currentTarget&&i(null)},children:(0,W.jsxs)(fg,{"aria-label":s(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[(0,W.jsxs)(pg,{children:[(0,W.jsx)(mg,{children:a??s(`copy_conflicts`)}),(0,W.jsx)(hg,{children:o??(0,W.jsxs)(W.Fragment,{children:[s(t?`move_1_item`:`copy_1_item`),` · `,s(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&(0,W.jsxs)(xg,{children:[(0,W.jsx)(Sg,{children:s(`apply_to_all`)}),(0,W.jsx)(jg,{$on:!1,onClick:()=>m(`overwrite`),type:`button`,children:s(`overwrite`)}),(0,W.jsx)(jg,{$on:!1,onClick:()=>m(`rename`),type:`button`,children:s(`rename`)}),(0,W.jsx)(jg,{$on:!1,onClick:()=>m(`skip`),type:`button`,children:s(`skip`)})]}),(0,W.jsx)(gg,{children:e.map(e=>{let t=l[e.source],n=e.targetModified>0&&e.sourceModified===e.targetModified,r=e.targetCreated>0&&e.sourceCreated===e.targetCreated,i=e.sourceModified>0&&e.targetModified>0&&e.sourceModified<e.targetModified,a=e.sourceModified>0&&e.targetModified>0&&e.sourceModified>e.targetModified,o=e.sourceCreated>0&&e.sourceCreated>e.targetCreated,c=e.sourceCreated>0&&e.targetCreated>0&&e.sourceCreated<e.targetCreated;return(0,W.jsxs)(_g,{children:[(0,W.jsxs)(vg,{children:[(0,W.jsxs)(yg,{title:e.source,children:[(0,W.jsx)(ug,{directory:e.directory,path:e.source}),(0,W.jsx)(Cg,{children:e.name})]}),(0,W.jsx)(bg,{children:`→`}),(0,W.jsxs)(yg,{title:e.destination,children:[(0,W.jsx)(ug,{directory:e.directory,path:e.destination}),(0,W.jsx)(Cg,{children:e.name})]}),e.samePath?(0,W.jsx)(Tg,{children:s(`this_is_the_same_path`)}):e.sourceModified===0?(0,W.jsx)(wg,{$older:!1,$newer:!1}):(0,W.jsx)(wg,{$older:i,$newer:a,children:s(i?`source_is_older`:a?`source_is_newer`:`same_time`)})]}),(0,W.jsxs)(Eg,{children:[(0,W.jsx)(`span`,{}),(0,W.jsx)(Dg,{children:s(`source`)}),(0,W.jsx)(Dg,{children:s(`destination`)}),(0,W.jsxs)(Og,{children:[s(`modified`),n&&(0,W.jsxs)(W.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,W.jsx)(kg,{$new:a,children:d(e.sourceModified)}),(0,W.jsx)(kg,{$new:i,children:e.targetModified>0?d(e.targetModified):`—`}),(0,W.jsxs)(Og,{children:[s(`created`),r&&(0,W.jsxs)(W.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,W.jsx)(kg,{$new:o,children:d(e.sourceCreated)}),(0,W.jsx)(kg,{$new:c,children:e.targetCreated>0?d(e.targetCreated):`—`}),!e.directory&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(Og,{children:s(`size`)}),(0,W.jsx)(kg,{$new:e.sourceSize>e.targetSize,children:h(e.sourceSize)}),(0,W.jsx)(kg,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?h(e.targetSize):`—`})]})]}),(0,W.jsxs)(Ag,{children:[(0,W.jsx)(jg,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>p(e.source,{action:`overwrite`}),type:`button`,children:s(`overwrite`)}),(0,W.jsx)(jg,{$on:t.action===`rename`,onClick:()=>p(e.source,{action:`rename`}),type:`button`,children:s(`rename`)}),(0,W.jsx)(jg,{$on:t.action===`skip`,onClick:()=>p(e.source,{action:`skip`}),type:`button`,children:s(`skip`)})]}),t.action===`rename`&&(0,W.jsxs)(Mg,{children:[(0,W.jsx)(`input`,{onChange:t=>p(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),(0,W.jsx)(Ng,{onClick:()=>p(e.source,{name:e.suggestedName}),type:`button`,children:s(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&(0,W.jsx)(Tg,{children:s(`replace_the_whole_folder`)})]},e.source)})}),(0,W.jsxs)(Pg,{children:[(0,W.jsx)(Fg,{}),(0,W.jsx)(Ig,{onClick:()=>i(null),type:`button`,children:s(`cancel`)}),(0,W.jsx)(Ig,{$primary:!0,disabled:!g,onClick:()=>{if(!g)return;let t=new Set,n=e.map(e=>{let n=l[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(r&&t.size===1){let[e]=[...t];qa(sg,e)}i(n)},ref:f,type:`button`,children:s(`ok`)})]})]})}),document.body)}function ug({path:e,directory:t}){let n=Be(e??null,t);return n?(0,W.jsx)(`img`,{alt:``,height:22,src:n,width:22}):t?(0,W.jsx)(ti,{size:22}):(0,W.jsx)(ni,{size:22})}var dg=C.div`
    position: fixed;
    inset: 0;
    z-index: 3450;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.64);
    ${I}
`,fg=C.div`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${L}
`,pg=C.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 15px 18px 10px;
`,mg=C.div`
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
`,hg=C.div`
    color: var(--text-muted);
    font-size: 10.5px;
`,gg=C.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 0 18px 12px;
`,_g=C.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,vg=C.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,yg=C.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
`,bg=C.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 12px;
`,xg=C.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 18px 10px;
`,Sg=C.span`
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 9.5px;
`,Cg=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,wg=C.span`
    flex: 0 0 auto;
    margin-left: auto;
    color: ${({$older:e,$newer:t})=>e?`#fbbf24`:t?`#4ade80`:`var(--text-muted)`};
    font-size: 9.5px;
    font-weight: ${({$newer:e})=>e?600:400};
`,Tg=C.span`
    flex: 1;
    color: #fbbf24;
    font-size: 9.5px;
    text-align: right;
`,Eg=C.div`
    display: grid;
    grid-template-columns: 62px minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 8px;
    padding-left: 22px;
`,Dg=C.span`
    color: var(--text-muted);
    font-size: 9px;
    text-transform: uppercase;
`,Og=C.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,kg=C.span`
    overflow: hidden;
    color: ${({$new:e})=>e?`var(--accent-primary)`:`var(--text-secondary)`};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: ${({$new:e})=>e?600:400};
    text-overflow: ellipsis;
    white-space: nowrap;

    &::before {
        content: ${({$new:e})=>e?`"● "`:`""`};
        color: var(--accent-primary);
        font-size: 7px;
    }
`,Ag=C.div`
    display: flex;
    gap: 4px;
    padding-left: 22px;
`,jg=C.button`
    padding: 3px 9px;
    border: 1px solid ${({$on:e})=>e?`var(--border-color-focus)`:`var(--border-color)`};
    border-radius: 999px;
    background: ${({$on:e})=>e?`rgba(var(--accent-rgb), 0.18)`:`transparent`};
    color: ${({$on:e})=>e?`var(--accent-primary)`:`var(--text-secondary)`};
    font: inherit;
    font-size: 10px;
    cursor: pointer;

    &:disabled {
        opacity: 0.4;
        cursor: default;
    }
`,Mg=C.div`
    display: flex;
    gap: 5px;
    padding-left: 22px;

    input {
        flex: 1;
        min-width: 0;
        padding: 3px 6px;
        border: 1px solid var(--border-color);
        border-radius: var(--radius-sm);
        background: var(--bg-secondary);
        color: var(--text-primary);
        font: inherit;
        font-size: 10.5px;

        &:focus {
            border-color: var(--border-color-focus);
            outline: none;
        }
    }
`,Ng=C.button`
    flex: 0 0 auto;
    padding: 3px 8px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-secondary);
    color: var(--text-secondary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }
`,Pg=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,Fg=C.div`
    flex: 1;
`,Ig=C.button`
    min-width: 74px;
    padding: 6px 14px;
    border: 1px solid var(--border-color-hover);
    border-radius: var(--radius-sm);
    background: ${({$primary:e})=>e?`rgba(var(--accent-rgb), 0.18)`:`var(--bg-input)`};
    color: ${({$primary:e})=>e?`var(--accent-primary)`:`var(--text-primary)`};
    font: inherit;
    font-size: 12px;
    cursor: pointer;

    &:hover:not(:disabled) {
        background: var(--bg-card-hover);
    }

    &:disabled {
        opacity: 0.5;
        cursor: default;
    }
`;function Lg(){let e=D(),[t,n]=(0,z.useState)(null);(0,z.useEffect)(()=>Vt(`fs.elevation.ask`,e=>n(e)),[]);let r=e=>{let r=t;n(null),r&&T.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return(0,W.jsx)(Ke,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function Rg(){let e=D(),[t,n]=(0,z.useState)(null),[r,i]=(0,z.useState)(``),a=(0,z.useRef)(null),o=(0,z.useRef)(null);(0,z.useEffect)(()=>(F((e,t)=>new Promise(r=>{a.current=r,i(``),n({archive:e,wrong:t})})),()=>F(null)),[]),(0,z.useEffect)(()=>{t&&window.setTimeout(()=>o.current?.focus(),0)},[t]);let s=e=>{let t=a.current;a.current=null,n(null),t?.(e)};if(!t)return null;let c=()=>{r.length>0&&s(r)};return(0,co.createPortal)((0,W.jsx)(zg,{onPointerDown:e=>{e.target===e.currentTarget&&s(null)},children:(0,W.jsxs)(Bg,{role:`dialog`,"aria-modal":`true`,children:[(0,W.jsx)(Vg,{children:e(`archive_password`)}),(0,W.jsx)(Hg,{children:t.wrong?e(`that_password_did_not_open_the_archive_try_again`):e(`this_archive_is_encrypted_enter_its_password`)}),(0,W.jsx)(Ug,{title:t.archive,children:t.archive}),(0,W.jsx)(Wg,{onChange:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),c()):e.key===`Escape`&&(e.preventDefault(),s(null))},ref:o,spellCheck:!1,type:`password`,value:r}),(0,W.jsxs)(Gg,{children:[(0,W.jsx)(Kg,{onClick:()=>s(null),type:`button`,children:e(`cancel`)}),(0,W.jsx)(qg,{disabled:r.length===0,onClick:c,type:`button`,children:e(`ok`)})]})]})}),document.body)}var zg=C.div`
    position: fixed;
    inset: 0;
    z-index: 3000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
    ${I}
`,Bg=C.div`
    width: min(430px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${L}
`,Vg=C.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,Hg=C.p`
    margin: 0 0 8px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Ug=C.div`
    margin-bottom: 10px;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Wg=C.input`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    outline: 0;
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 12px;

    &:focus {
        border-color: var(--border-color-focus);
        box-shadow: 0 0 0 3px rgba(var(--accent-rgb), 0.12);
    }
`,Gg=C.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 16px;
`,Kg=C.button`
    min-width: 84px;
    padding: 7px 12px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-secondary);
    font: inherit;
    font-size: 12px;
    cursor: pointer;

    &:hover:not(:disabled) {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }

    &:disabled {
        opacity: 0.45;
        cursor: default;
    }
`,qg=C(Kg)`
    border-color: rgba(var(--accent-rgb), 0.45);
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--text-primary);
`;function Jg({query:e,mode:t,matchCase:n,regex:r,total:i,current:a,focusToken:o,compact:s=!1,placeholder:c,onQuery:l,onPrevious:u,onNext:d,onMatchCase:f,onRegex:p,onMode:m,onClose:h,onSelectMatches:g}){let _=D(),v=(0,z.useRef)(null),y=c??_(`search_this_folder`);(0,z.useEffect)(()=>{let e=v.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[o]);let b=e=>{e(),v.current?.focus()};return(0,W.jsxs)(Yg,{children:[(0,W.jsx)(ii,{}),(0,W.jsx)(Xg,{"aria-label":y,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?u():d()),e.key===`Escape`&&(e.preventDefault(),h())},placeholder:y,ref:v,spellCheck:!1,value:e}),!s&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(Zg,{children:i===0?`0/0`:`${a+1}/${i}`}),g&&(0,W.jsx)(Qg,{disabled:i===0,onClick:g,title:_(`select_all_matches`),type:`button`,children:(0,W.jsx)(xi,{size:12})}),(0,W.jsx)(Qg,{$chevron:!0,onClick:()=>b(u),title:_(`previous_match_shift_enter`),type:`button`,children:(0,W.jsx)(ui,{size:12})}),(0,W.jsx)(Qg,{$chevron:!0,$down:!0,onClick:()=>b(d),title:_(`next_match_enter`),type:`button`,children:(0,W.jsx)(ui,{size:12})})]}),(0,W.jsx)($g,{$on:n,onClick:()=>b(f),title:_(`match_case`),type:`button`,children:`Aa`}),(0,W.jsx)($g,{$on:r,onClick:()=>b(p),title:_(`regular_expression`),type:`button`,children:`.*`}),!s&&(0,W.jsx)(e_,{$on:t===`hide`,onClick:()=>b(m),title:_(t===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:t===`hide`?(0,W.jsx)(wi,{size:12}):(0,W.jsx)(Ci,{size:12})}),(0,W.jsx)(Qg,{onClick:h,title:_(`close_search_esc`),type:`button`,children:(0,W.jsx)(Si,{size:12})})]})}var Yg=C.div`
    position: absolute;
    top: 10px;
    right: 16px;
    z-index: 20;
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 5px 6px 5px 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
    box-shadow: var(--shadow-float);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    color: var(--text-muted);
    ${We}
`,Xg=C.input`
    width: 180px;
    padding: 4px 2px;
    border: 0;
    background: transparent;
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 12px;
    outline: none;

    &::placeholder {
        color: var(--text-muted);
    }
`,Zg=C.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,Qg=C.button`
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border: 0;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-secondary);
    cursor: pointer;

    svg {
        transform: ${({$chevron:e,$down:t})=>e?`rotate(${t?`90deg`:`-90deg`})`:`none`};
    }

    &:hover {
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }

    &:disabled {
        background: transparent;
        color: var(--text-secondary);
        opacity: 0.35;
        cursor: default;
    }
`,$g=C.button`
    min-width: 24px;
    height: 22px;
    padding: 0 4px;
    border: 1px solid ${({$on:e})=>e?`var(--border-color-focus)`:`transparent`};
    border-radius: var(--radius-sm);
    background: ${({$on:e})=>e?`rgba(var(--accent-rgb), 0.18)`:`transparent`};
    color: ${({$on:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    font-family: var(--font-mono);
    font-size: 10px;
    cursor: pointer;

    &:hover {
        background: var(--bg-card-hover);
    }
`,e_=C($g)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function t_({path:e,label:t,icon:n,focusToken:r,onNavigate:i,onContextMenu:a}){let o=D(),s=Fn(),[c,l]=(0,z.useState)(!1),[u,d]=(0,z.useState)(``),[f,p]=(0,z.useState)([]),[m,h]=(0,z.useState)(0),[g,_]=(0,z.useState)(null),[v,y]=(0,z.useState)(null),[b,x]=(0,z.useState)(null),S=(0,z.useRef)(null),C=(0,z.useRef)(null),w=(0,z.useRef)(0);(0,z.useEffect)(()=>{if(!Il(e)){x(null);return}let t=Ll(e);if(!t){x(null);return}let n=!0;return Al().then(e=>{if(!n)return;let r=e.find(e=>e.id===t.deviceId),i=r?.shares.find(e=>e.id===t.shareId);x({device:r?.name??t.deviceId,share:i?.name??t.shareId})},()=>n&&x(null)),()=>{n=!1}},[e]),(0,z.useEffect)(()=>{c||d(e.replace(/\\/g,`/`))},[e,c]),(0,z.useEffect)(()=>{r&&r!==w.current&&(w.current=r,d(e.replace(/\\/g,`/`)),l(!0))},[r,e]),(0,z.useEffect)(()=>{c&&S.current?.select()},[c]),(0,z.useEffect)(()=>{if(!c)return;let e=()=>l(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[c]);let T=()=>{d(e.replace(/\\/g,`/`)),l(!0)},E=t=>{let n=u.trim(),r=!!(t?.ctrlKey||t?.metaKey);l(!1),n.length>0&&(n!==e||r)&&i(n,r)};(0,z.useEffect)(()=>{if(!c){p([]);return}let e=a_(u);if(!e){p([]);return}let t=!1,n=window.setTimeout(()=>{Xe(e.parent,!1).then(n=>{if(t)return;let r=e.prefix.toLowerCase(),i=n.entries.filter(e=>e.isDirectory&&e.name.toLowerCase().startsWith(r)).sort((e,t)=>e.name.localeCompare(t.name)).slice(0,40).map(e=>({name:e.name,path:e.fullPath}));p(i),h(0)},()=>{t||p([])})},120);return()=>{t=!0,window.clearTimeout(n)}},[u,c]);let O=(e,t=!1)=>{l(!1),i(e.path,t)};if((0,z.useLayoutEffect)(()=>{if(!c){_(null);return}let e=()=>{let e=C.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);_({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[c]),c)return(0,W.jsxs)(d_,{onPointerDown:e=>e.stopPropagation(),ref:C,children:[(0,W.jsxs)(h_,{children:[(0,W.jsx)(`input`,{onChange:e=>d(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&f.length>0)e.preventDefault(),h(e=>(e+1)%f.length);else if(e.key===`ArrowUp`&&f.length>0)e.preventDefault(),h(e=>(e-1+f.length)%f.length);else if(e.key===`Tab`&&f.length>0){e.preventDefault();let t=f[Math.min(m,f.length-1)];d(`${t.path.replace(/\\/g,`/`)}/`)}else e.key===`Enter`?f.length>0?O(f[Math.min(m,f.length-1)],e.ctrlKey||e.metaKey):E(e):e.key===`Escape`&&(f.length>0?p([]):l(!1))},ref:S,spellCheck:!1,value:u}),(0,W.jsx)(g_,{onClick:()=>l(!1),title:o(`cancel`),type:`button`,children:(0,W.jsx)(Si,{size:12})}),(0,W.jsx)(g_,{$apply:!0,onClick:E,onPointerDown:e=>e.stopPropagation(),title:o(`open_this_path`),type:`button`,children:(0,W.jsx)(xi,{size:14})})]}),f.length>0&&g&&(0,co.createPortal)((0,W.jsx)(f_,{onPointerDown:e=>e.stopPropagation(),style:{left:g.left,top:g.top,width:g.width},children:f.map((e,t)=>(0,W.jsxs)(p_,{$active:t===m,onClick:t=>O(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>h(t),type:`button`,children:[(0,W.jsx)(Zc,{isDirectory:!0,name:e.name,path:e.path,size:14}),(0,W.jsx)(m_,{children:e.name})]},e.path))}),document.body)]});let k=t?[{label:t,path:e,icon:n}]:n_(e,b)??i_(e,s.places);return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(o_,{onClick:T,title:o(`click_to_type_a_path`),children:k.map((t,n)=>(0,W.jsxs)(s_,{$last:n===k.length-1,children:[n>0&&(0,W.jsx)(l_,{children:(0,W.jsx)(ui,{size:9})}),(0,W.jsxs)(u_,{onClick:n=>{n.stopPropagation();let r=n.ctrlKey||n.metaKey;(r||t.path!==e)&&i(t.path,r)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),a?a(t.path,e.clientX,e.clientY):y({x:e.clientX,y:e.clientY,path:t.path})},type:`button`,children:[t.place?(0,W.jsx)(c_,{children:(0,W.jsx)(Qs,{place:t.place,size:13})}):t.icon&&(0,W.jsx)(c_,{children:t.icon}),t.label]})]},t.path))}),v&&(0,W.jsx)(uo,{items:[{label:o(`open`),icon:(0,W.jsx)(li,{size:14}),onSelect:()=>i(v.path)},{label:o(`open_in_new_tab`),icon:(0,W.jsx)(si,{size:14}),onSelect:()=>i(v.path,!0)},{label:o(`copy_as_path`),icon:(0,W.jsx)(sa,{size:14}),separatorBefore:!0,onSelect:()=>void navigator.clipboard.writeText(v.path)},...mp(v.path)?[{label:o(`open_with`),icon:(0,W.jsx)(Ni,{size:14}),onSelect:()=>void vt(v.path)},{label:o(`properties`),icon:(0,W.jsx)(di,{size:14}),onSelect:()=>void Mt([v.path])}]:[]],onClose:()=>y(null),x:v.x,y:v.y})]})}function n_(e,t){let n=Ll(e);if(!n)return null;let r=Rl(n.deviceId,n.shareId),i=[{label:t?.device??n.deviceId,path:r,icon:(0,W.jsx)(ta,{size:13})},{label:t?.share??n.shareId,path:r}],a=r;for(let e of n.path.split(`/`).filter(Boolean))a=`${a}/${encodeURIComponent(e)}`,i.push({label:e,path:a});return i}function r_(e){let t=e.includes(`\\`)?`\\`:`/`,n=e.split(/[\\/]/).filter(e=>e.length>0),r=[],i=t===`\\`?``:`/`;return n.forEach((e,n)=>{i=t===`\\`?n===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`:i===`/`?`/${e}`:`${i}/${e}`,r.push({label:e,path:i})}),r}function i_(e,t){let r=r_(e),i=-1,a=null;for(let e of Object.values(t)){if(e.name.trim().length===0)continue;let t=r.findIndex(t=>n(t.path,e.path));t>i&&(i=t,a=e)}return a&&i>=0&&r.splice(0,i+1,{label:a.name,path:r[i].path,place:a}),r}function a_(e){if(mp(e)||Il(e))return null;let t=Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var o_=C.div`
    display: flex;
    align-items: center;
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 10px;
    border: 1px solid transparent;
    border-radius: var(--radius-md);
    overflow: hidden;
    cursor: text;
    font-family: var(--font-path), var(--font-cjk);
    transition: border-color 130ms ease, background 130ms ease, box-shadow 130ms ease;

    &:hover {
        border-color: var(--border-color-hover);
        background: var(--bg-input);
        box-shadow: inset 0 0 0 1px rgba(var(--accent-secondary-rgb), 0.08);
    }
`,s_=C.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,c_=C.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,l_=C.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,u_=C.button`
    display: inline-flex;
    align-items: center;
    padding: 4px 6px;
    border: 0;
    border-radius: 5px;
    background: transparent;
    color: inherit;
    font: inherit;
    font-size: 12px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    cursor: pointer;

    &:hover {
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: -1px;
    }
`,d_=C.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,f_=C.div`
    position: fixed;
    z-index: 2600;
    max-height: 280px;
    padding: 4px;
    overflow-y: auto;
    ${lo}
    animation: yafm-path-in 130ms cubic-bezier(0.22, 1, 0.36, 1);
    transform-origin: top left;

    @keyframes yafm-path-in {
        from {
            opacity: 0;
            transform: translateY(-4px) scale(0.99);
        }
        to {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
    }
`,p_=C.button`
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    padding: 6px 8px;
    border: 0;
    border-radius: var(--radius-sm);
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.14)`:`transparent`};
    color: var(--text-primary);
    font: inherit;
    font-size: 12px;
    text-align: left;
    cursor: pointer;
    transition: background 100ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.14);
    }
`,m_=C.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,h_=C.div`
    display: flex;
    align-items: center;
    gap: 4px;
    flex: 1;
    min-width: 0;
    height: 32px;
    padding: 0 4px 0 10px;
    border: 1px solid var(--border-color-focus);
    border-radius: var(--radius-md);
    background: var(--bg-input);
    box-shadow: 0 0 0 3px rgba(var(--accent-rgb), 0.12);

    input {
        flex: 1;
        min-width: 0;
        border: 0;
        outline: 0;
        background: transparent;
        color: var(--text-primary);
        font-family: var(--font-mono);
        font-size: 12px;
    }
`,g_=C.button`
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    flex-shrink: 0;
    border: 0;
    border-radius: 5px;
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;

    &:hover {
        background: ${({$apply:e})=>e?`rgba(34, 197, 94, 0.22)`:`rgba(148, 163, 184, 0.2)`};
        color: ${({$apply:e})=>e?`#4ade80`:`var(--text-primary)`};
    }
`;function __({places:e,drives:r,recent:i,recentLimit:a,currentPath:o,activeKind:s,homePath:c=``,version:l=0,historyVersion:d=0,hiddenViews:f=[],hiddenPanels:p=[],asideRef:m,onNavigate:g,onOpenView:_}){let[y,b]=(0,z.useState)([]),x=D(),[S,C]=(0,z.useState)(null),w=Fn();(0,z.useEffect)(()=>{ve().then(e=>{C(e),b(Ys(e).filter(e=>e.pinned))},()=>{C(null),b([])})},[l]),(0,z.useEffect)(()=>{if(!T.available)return;let e=y.filter(e=>e.kind===`home`||e.kind===`folder`).map(e=>e.path||c).filter(e=>e.length>0);return T.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>T.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[y,c]);let E=t=>t.id===`quick`?e:(t.places??[]).map(t=>{let r=e.find(e=>n(e.path,t));return{name:S?.placeNames?.[t]??r?.name??(v(t)||t),path:t,kind:`folder`,icon:r?.icon??S?.placeIcons?.[t]??null}}),O=s===`files`;return(0,W.jsxs)(T_,{ref:m,onKeyDown:e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},children:[(0,W.jsxs)(E_,{children:[!f.includes(`home`)&&(0,W.jsxs)(j_,{$active:s===`home`,"data-sidebar-active":s===`home`?`true`:void 0,onClick:e=>_(`home`,pn(e)),title:x(`overview`),type:`button`,children:[(0,W.jsx)(Bi,{}),(0,W.jsx)(N_,{children:x(`overview`)})]}),!f.includes(`recycle`)&&(0,W.jsxs)(j_,{$active:s===`recycle`,"data-sidebar-active":s===`recycle`?`true`:void 0,onClick:e=>_(`recycle`,pn(e)),title:x(`recycle_bin`),type:`button`,children:[(0,W.jsx)(bi,{}),(0,W.jsx)(N_,{children:x(`recycle_bin`)})]}),!f.includes(`gallery`)&&(0,W.jsxs)(j_,{$active:s===`gallery`,"data-sidebar-active":s===`gallery`?`true`:void 0,onClick:e=>_(`gallery`,pn(e)),title:x(`gallery`),type:`button`,children:[(0,W.jsx)(Oi,{}),(0,W.jsx)(N_,{children:x(`gallery`)})]}),!f.includes(`history`)&&(0,W.jsxs)(j_,{$active:s===`history`,"data-sidebar-active":s===`history`?`true`:void 0,onClick:e=>_(`history`,pn(e)),title:x(`history`),type:`button`,children:[(0,W.jsx)(gi,{}),(0,W.jsx)(N_,{children:x(`history`)})]})]}),y.filter(e=>!p.includes(e.kind)).map(e=>(0,W.jsxs)(O_,{children:[(0,W.jsxs)(j_,{as:`div`,$active:!1,children:[(0,W.jsx)(M_,{children:(0,W.jsx)(Zs,{panel:e,size:16})}),(0,W.jsx)(N_,{children:x(e.title)})]}),(0,W.jsx)(k_,{children:(0,W.jsxs)(A_,{children:[e.kind===`quick`&&E(e).map(e=>(0,W.jsxs)(j_,{$active:O&&n(o,e.path),"data-sidebar-active":O&&n(o,e.path)?`true`:void 0,onClick:t=>g(e.path,pn(t)),title:e.path,type:`button`,children:[(0,W.jsx)(Qs,{place:e}),(0,W.jsx)(N_,{children:e.name})]},e.path)),e.kind===`recent`&&i.slice(0,a).map(e=>{let t=In(w,e.path);return(0,W.jsxs)(j_,{$active:O&&n(o,e.path),onClick:t=>e.isDirectory?g(e.path,pn(t)):void ge(e.path),title:e.path,type:`button`,children:[t&&w.useIcons?(0,W.jsx)(Qs,{place:t}):(0,W.jsx)(Zc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,W.jsx)(N_,{children:t?.name||e.name})]},e.path)}),e.kind===`frequent`&&(0,W.jsx)(b_,{historyVersion:d,onNavigate:g}),e.kind===`drives`&&r.map(e=>{let r=e.totalSize>0?1-e.freeSpace/e.totalSize:0;return(0,W.jsxs)(j_,{$active:O&&n(o,e.name),onClick:t=>g(e.name,pn(t)),title:e.name,type:`button`,children:[(0,W.jsx)(ri,{}),(0,W.jsxs)(N_,{children:[u(e),(0,W.jsxs)(P_,{children:[h(e.freeSpace),` free`]}),(0,W.jsx)(F_,{children:(0,W.jsx)(I_,{$used:r,$tone:t(r)})})]})]},e.name)}),e.kind===`favorites`&&(0,W.jsx)(S_,{favorites:S?.favorites??[],onNavigate:g}),e.kind===`share`&&(0,W.jsx)(x_,{onNavigate:g}),(e.kind===`home`||e.kind===`folder`)&&(0,W.jsx)(C_,{onNavigate:g,path:e.path||c})]})})]},e.id)),!f.includes(`settings`)&&(0,W.jsx)(D_,{children:(0,W.jsxs)(j_,{$active:s===`settings`,"data-sidebar-active":s===`settings`?`true`:void 0,onClick:e=>_(`settings`,pn(e)),title:x(`settings`),type:`button`,children:[(0,W.jsx)(di,{}),(0,W.jsx)(N_,{children:x(`settings`)})]})})]})}var v_=10,y_=40;function b_({historyVersion:e=0,onNavigate:t}){let n=D(),[r,i]=(0,z.useState)(null),a=Fn();return(0,z.useEffect)(()=>{ue().then(i,()=>i([]))},[e]),(r??[]).slice(0,15).map(e=>{let r=In(a,e.path);return(0,W.jsxs)(j_,{$active:!1,onClick:n=>t(e.path,pn(n)),title:b(n,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),type:`button`,children:[r&&a.useIcons?(0,W.jsx)(Qs,{place:r}):(0,W.jsx)(Zc,{isDirectory:!0,name:e.name,path:e.path,size:18}),(0,W.jsx)(N_,{children:r?.name||e.name})]},e.path)})}function x_({onNavigate:e}){let t=D(),[n,r]=(0,z.useState)(null);(0,z.useEffect)(()=>{Al().then(r,()=>r([]))},[]),(0,z.useEffect)(()=>T.on(e=>{e.type===`share.peers`&&Al().then(r,()=>void 0)}),[]);let i=(n??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return i.length===0?(0,W.jsx)(j_,{as:`div`,$active:!1,children:(0,W.jsx)(N_,{children:t(`nothing_is_shared_yet`)})}):(0,W.jsx)(W.Fragment,{children:i.map(({peer:t,share:n})=>(0,W.jsxs)(j_,{$active:!1,onClick:r=>e(Rl(t.id,n.id),pn(r)),title:`${t.name} · ${n.name}`,type:`button`,children:[(0,W.jsx)(ta,{size:16}),(0,W.jsxs)(N_,{children:[n.name,(0,W.jsx)(P_,{children:t.name})]})]},`${t.id}:${n.id}`))})}function S_({favorites:e,onNavigate:t}){let n=D(),r=Fn();return e.length===0?(0,W.jsx)(j_,{as:`div`,$active:!1,children:(0,W.jsx)(N_,{children:n(`no_favorites_yet`)})}):(0,W.jsx)(W.Fragment,{children:e.map(e=>{let n=In(r,e.path);return(0,W.jsxs)(j_,{$active:!1,onClick:n=>e.isDirectory?t(e.path,pn(n)):void ge(e.path),title:e.path,type:`button`,children:[n&&r.useIcons?(0,W.jsx)(Qs,{place:n}):(0,W.jsx)(Zc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,W.jsx)(N_,{children:n?.name||e.name})]},e.path)})})}function C_({path:e,onNavigate:t}){let[r,i]=(0,z.useState)(null);(0,z.useEffect)(()=>{e&&(i(null),Xe(e,!1).then(i,()=>i(null)))},[e]),(0,z.useEffect)(()=>{if(e&&T.available)return Vt(`fs.changed`,t=>{typeof t?.path==`string`&&n(t.path,e)&&Xe(e,!1).then(i,()=>void 0)})},[e]);let a=r?.entries??[],o=a.filter(e=>e.isDirectory).slice(0,v_),s=a.filter(e=>!e.isDirectory).slice(0,y_);return(0,W.jsxs)(W.Fragment,{children:[o.map(e=>(0,W.jsx)(w_,{entry:e,onNavigate:t},e.fullPath)),s.map(e=>(0,W.jsx)(w_,{entry:e,onNavigate:t},e.fullPath))]})}function w_({entry:e,onNavigate:t}){let n=Fn(),r=In(n,e.fullPath);return(0,W.jsxs)(j_,{$active:!1,onClick:n=>e.isDirectory?t(e.fullPath,pn(n)):void ge(e.fullPath),title:e.fullPath,type:`button`,children:[r&&n.useIcons?(0,W.jsx)(Qs,{place:r}):(0,W.jsx)(Zc,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:18}),(0,W.jsx)(N_,{children:r?.name||e.name})]})}var T_=C.aside`
    position: absolute;
    z-index: 20;
    top: 0;
    bottom: 0;
    left: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
    width: 52px;
    padding: 10px 9px;
    overflow: hidden;
    background: rgba(var(--bg-rgb), 0.78);
    border-right: 1px solid var(--border-color);
    backdrop-filter: blur(16px) saturate(115%);
    -webkit-backdrop-filter: blur(16px) saturate(115%);
    transition: width 150ms ease, padding 150ms ease, box-shadow 150ms ease, background 150ms ease;

    html.has-wallpaper & {
        background: rgba(var(--bg-rgb), 0.52);
    }

    &::-webkit-scrollbar {
        display: none;
    }

    &:hover,
    &:focus-within {
        width: 224px;
        padding: 10px 10px;
        background: rgba(var(--bg-rgb), 0.90);
        box-shadow: 14px 0 36px var(--shadow-menu), 0 0 28px rgba(var(--accent-secondary-rgb), 0.06);
        overflow-y: auto;
        scrollbar-width: none;
    }

    &:not(:hover):not(:focus-within) ${()=>P_},
    &:not(:hover):not(:focus-within) ${()=>F_} {
        display: none;
    }

    &:hover span,
    &:focus-within span {
        opacity: 1;
    }
`,E_=C.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,D_=C(E_)`
    margin-top: auto;
`,O_=C.div`
    display: flex;
    flex-direction: column;
`,k_=C.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${T_}:hover ${O_}:hover > &,
    ${T_}:focus-within ${O_}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,A_=C.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    min-height: 0;
    max-height: 40vh;
    padding-left: 10px;
    overflow-y: auto;
    scrollbar-width: none;

    &::-webkit-scrollbar {
        width: 0;
    }
`,j_=C.button`
    position: relative;
    display: flex;
    align-items: center;
    gap: 9px;
    width: 100%;
    padding: 7px 8px;
    border: 1px solid transparent;
    border-radius: var(--radius-md);
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.12)`:`transparent`};
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    font: inherit;
    font-size: 12.5px;
    text-align: left;
    cursor: pointer;
    transition: background 130ms ease, border-color 130ms ease, color 130ms ease, transform 130ms ease;

    &::before {
        content: "";
        position: absolute;
        left: -1px;
        top: 50%;
        width: 2px;
        height: 0;
        border-radius: 2px;
        background: var(--accent-primary);
        transform: translateY(-50%);
        transition: height 160ms cubic-bezier(0.22, 1, 0.36, 1);
    }

    ${({$active:e})=>e&&`&::before { height: 56%; }`}
    svg {
        flex-shrink: 0;
        color: ${({$active:e})=>e?`var(--accent-primary)`:`var(--text-muted)`};
        transition: color 130ms ease, transform 160ms cubic-bezier(0.22, 1, 0.36, 1);
        transform: scale(${({$active:e})=>e?1.08:1});
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.08);
        border-color: var(--border-color);
        color: var(--text-primary);

        svg {
            transform: scale(1.08);
        }
    }

    &:active {
        transform: scale(0.99);
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: 1px;
    }
`,M_=C.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;

    img {
        width: 16px;
        height: 16px;
        object-fit: contain;
    }
`,N_=C.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,P_=C.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,F_=C.span`
    display: block;
    width: 100%;
    height: 3px;
    margin-top: 1px;
    border-radius: 2px;
    background: rgba(148, 163, 184, 0.18);
    overflow: hidden;
`,I_=C.span`
    display: block;
    width: ${({$used:e})=>Math.min(Math.max(e,0),1)*100}%;
    height: 100%;
    border-radius: 2px;
    background: ${({$tone:e})=>e};
`;function L_({tabs:e,onRestore:t,open:n,onOpenChange:r,shortcut:i=``}){let a=D(),o=bp(),s=(0,z.useRef)(null),c=r;return(0,z.useEffect)(()=>{if(!n)return;let e=e=>{s.current?.contains(e.target)||c(!1)},t=()=>c(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[n]),(0,W.jsxs)(R_,{ref:s,children:[(0,W.jsx)(z_,{$active:n,"data-shortcut":i||void 0,onClick:()=>c(!n),title:a(`recently_closed_tabs`),type:`button`,children:(0,W.jsx)(_i,{size:15})}),n&&(0,W.jsxs)(B_,{children:[(0,W.jsxs)(V_,{children:[(0,W.jsxs)(H_,{children:[(0,W.jsx)(_i,{size:12}),a(`recently_closed_tabs`)]}),(0,W.jsx)(U_,{onClick:()=>c(!1),title:a(`close`),type:`button`,children:(0,W.jsx)(Si,{size:10})})]}),e.length===0?(0,W.jsx)(Y_,{children:a(`no_recently_closed_tabs`)}):(0,W.jsx)(W_,{children:[...e].reverse().map((n,r)=>{let i=e.length-1-r,a=gp(n);return(0,W.jsxs)(G_,{onClick:()=>{c(!1),t(i)},title:n,type:`button`,children:[(0,W.jsx)(vp,{location:n}),(0,W.jsxs)(K_,{children:[(0,W.jsx)(q_,{children:o(n)}),(0,W.jsx)(J_,{children:a?o(n):n})]})]},`${i}-${n}`)})})]})]})}var R_=C.div`
    position: relative;
    display: flex;
`,z_=C.button`
    display: grid;
    place-items: center;
    width: 38px;
    height: 100%;
    border: 0;
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.12)`:`transparent`};
    color: ${({$active:e})=>e?`var(--accent-primary)`:`var(--text-secondary)`};
    cursor: pointer;
    transition: background 130ms ease, color 130ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }
`,B_=C.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 390px;
    max-height: 440px;
    overflow: hidden;
    ${lo}
    ${Se}
`,V_=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,H_=C.span`
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 10px;
    font-weight: 600;
    color: var(--text-secondary);
    letter-spacing: 0.1em;
    text-transform: uppercase;

    &::before {
        content: "";
        width: 2px;
        height: 10px;
        flex-shrink: 0;
        border-radius: 2px;
        background: var(--accent-gradient);
    }

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,U_=C.button`
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border: 0;
    border-radius: 5px;
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;

    &:hover {
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`,W_=C.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
`,G_=C.button`
    display: flex;
    align-items: center;
    gap: 9px;
    padding: 9px 12px;
    border: 0;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);
    background: transparent;
    color: inherit;
    font: inherit;
    text-align: left;
    cursor: pointer;

    &:last-child {
        border-bottom: 0;
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.08);
    }

    svg {
        flex-shrink: 0;
        color: var(--text-muted);
    }
`,K_=C.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,q_=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,J_=C.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Y_=C.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`;function X_({tabs:e,groups:t,savedGroups:n,onSelect:r,onRestoreGroup:i,onOpenHistory:a,open:o,onOpenChange:s}){let c=D(),l=(0,z.useRef)(null),u=s;return(0,z.useEffect)(()=>{if(!o)return;let e=e=>{l.current?.contains(e.target)||u(!1)},t=()=>u(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[o]),(0,W.jsxs)(Q_,{ref:l,children:[(0,W.jsx)($_,{$active:o,onClick:()=>u(!o),title:c(`all_tabs`),type:`button`,children:(0,W.jsx)(vi,{size:15})}),o&&(0,W.jsxs)(ev,{children:[(0,W.jsxs)(tv,{children:[(0,W.jsxs)(nv,{children:[(0,W.jsx)(vi,{size:12}),c(`all_tabs`)]}),(0,W.jsx)(rv,{onClick:()=>u(!1),title:c(`close`),type:`button`,children:(0,W.jsx)(Si,{size:10})})]}),(0,W.jsxs)(iv,{children:[(0,W.jsx)(av,{children:c(`open_tabs`)}),e.map(e=>{let n=e.groupId?t.find(t=>t.id===e.groupId):void 0;return(0,W.jsxs)(ov,{onClick:()=>{u(!1),r(e.id)},title:e.path||e.title,type:`button`,children:[(0,W.jsx)(sv,{children:(0,W.jsx)(Z_,{tab:e})}),(0,W.jsxs)(cv,{children:[(0,W.jsxs)(lv,{children:[e.pinned&&(0,W.jsx)(uv,{children:(0,W.jsx)(fi,{size:9})}),e.title]}),(0,W.jsxs)(fv,{children:[n&&(0,W.jsxs)(pv,{children:[(0,W.jsx)(mv,{$color:n.color}),n.name]}),(0,W.jsx)(dv,{children:e.path})]})]})]},e.id)}),(0,W.jsx)(av,{children:c(`saved_groups`)}),n.length===0?(0,W.jsx)(gv,{children:c(`no_closed_groups`)}):n.map((e,t)=>(0,W.jsxs)(ov,{onClick:()=>{u(!1),i(t)},title:`${e.name} (${e.count})`,type:`button`,children:[(0,W.jsx)(sv,{children:(0,W.jsx)(hv,{$color:e.color})}),(0,W.jsxs)(cv,{children:[(0,W.jsx)(lv,{children:e.name}),(0,W.jsx)(dv,{children:b(c,e.count,`k_1_item`,`count_items`)})]})]},`${e.name}-${t}`))]}),(0,W.jsxs)(_v,{onClick:e=>{u(!1),a(e.ctrlKey||e.metaKey)},title:c(`history`),type:`button`,children:[(0,W.jsx)(gi,{size:14}),c(`history`)]})]})]})}function Z_({tab:e}){switch(e.kind){case`home`:return(0,W.jsx)(ei,{size:13});case`settings`:return(0,W.jsx)(di,{size:13});case`recycle`:return(0,W.jsx)(bi,{size:13});case`gallery`:return(0,W.jsx)(Oi,{size:13});case`history`:return(0,W.jsx)(gi,{size:13});default:return e.archive?(0,W.jsx)(ji,{size:13}):(0,W.jsx)(ti,{size:13})}}var Q_=C.div`
    position: relative;
    display: flex;
`,$_=C.button`
    display: grid;
    place-items: center;
    width: 38px;
    height: 100%;
    border: 0;
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.12)`:`transparent`};
    color: ${({$active:e})=>e?`var(--accent-primary)`:`var(--text-secondary)`};
    cursor: pointer;
    transition: background 130ms ease, color 130ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }
`,ev=C.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 390px;
    max-height: min(70vh, 520px);
    overflow: hidden;
    ${lo}
    ${Se}
`,tv=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,nv=C.span`
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 10px;
    font-weight: 600;
    color: var(--text-secondary);
    letter-spacing: 0.1em;
    text-transform: uppercase;

    &::before {
        content: "";
        width: 2px;
        height: 10px;
        flex-shrink: 0;
        border-radius: 2px;
        background: var(--accent-gradient);
    }

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,rv=C.button`
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border: 0;
    border-radius: 5px;
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;

    &:hover {
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`,iv=C.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
`,av=C.span`
    padding: 9px 12px 5px;
    font-size: 9px;
    font-weight: 600;
    color: var(--text-muted);
    letter-spacing: 0.08em;
    text-transform: uppercase;
`,ov=C.button`
    display: flex;
    align-items: center;
    gap: 9px;
    padding: 8px 12px;
    border: 0;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);
    background: transparent;
    color: inherit;
    font: inherit;
    text-align: left;
    cursor: pointer;

    &:last-child {
        border-bottom: 0;
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.08);
    }
`,sv=C.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-muted);
`,cv=C.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,lv=C.span`
    display: flex;
    align-items: center;
    gap: 5px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,uv=C.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--accent-primary);
`,dv=C.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,fv=C.span`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,pv=C.span`
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 10px;
    white-space: nowrap;
`,mv=C.span`
    width: 7px;
    height: 7px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$color:e})=>e};
`,hv=C.span`
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
`,gv=C.p`
    padding: 12px 12px 16px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,_v=C.button`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 12px;
    border: 0;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.04);
    color: var(--text-secondary);
    font: inherit;
    font-size: 12px;
    text-align: left;
    cursor: pointer;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }
`,vv=C.span`
    position: absolute;
    top: 6px;
    right: 2px;
    min-width: 13px;
    height: 13px;
    padding: 0 3px;
    border-radius: 999px;
    background: var(--accent-primary);
    color: #fff;
    font-family: var(--font-mono);
    font-size: 8px;
    line-height: 13px;
    text-align: center;
`;function yv({tasks:e,onClear:t,open:n,onOpenChange:r,shortcut:i=``}){let a=D(),o=(0,z.useRef)(null),s=e.filter(e=>e.state===`running`).length,c=e.length;return(0,z.useEffect)(()=>{if(!n)return;let e=e=>{o.current?.contains(e.target)||r(!1)},t=()=>r(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[n,r]),(0,W.jsxs)(xv,{ref:o,children:[(0,W.jsxs)(Sv,{$active:n,"data-shortcut":i||void 0,onClick:()=>r(!n),title:s>0?b(a,s,`k_1_operation_running`,`count_operations_running`):a(`status_center`),type:`button`,children:[(0,W.jsx)(yi,{size:13}),c>0&&(0,W.jsx)(vv,{children:c>9?`9+`:c})]}),n&&(0,W.jsxs)(Cv,{children:[(0,W.jsxs)(wv,{children:[(0,W.jsxs)(Tv,{children:[(0,W.jsx)(yi,{size:12}),a(`status_center`)]}),(0,W.jsxs)(Ev,{children:[(0,W.jsx)(Dv,{disabled:e.every(e=>e.state===`running`),onClick:t,type:`button`,children:a(`clear_finished`)}),(0,W.jsx)(Ov,{onClick:()=>r(!1),title:a(`close`),type:`button`,children:(0,W.jsx)(Si,{size:10})})]})]}),e.length===0?(0,W.jsx)(Av,{children:a(`no_operations_yet`)}):(0,W.jsx)(kv,{children:e.map(e=>(0,W.jsx)(bv,{task:e},e.id))})]})]})}function bv({task:e}){let t=e.bytesTotal>0?e.bytesTotal:e.total,n=e.bytesTotal>0?e.bytesDone:e.done,r=t>0?Math.min(100,n/t*100):0,i=e.state===`running`;return(0,W.jsxs)(jv,{children:[(0,W.jsxs)(Mv,{children:[(0,W.jsx)(Nv,{$state:e.state,children:e.state===`done`?(0,W.jsx)(xi,{size:10}):e.state===`failed`?(0,W.jsx)(Si,{size:10}):(0,W.jsx)(Pv,{})}),(0,W.jsx)(Fv,{title:e.label,children:e.label}),e.bytesTotal>0&&(0,W.jsxs)(Iv,{children:[h(e.bytesDone),` / `,h(e.bytesTotal)]}),e.bytesTotal===0&&e.total>0&&(0,W.jsxs)(Iv,{children:[e.done,` / `,e.total]})]}),i&&(0,W.jsx)(Lv,{children:(0,W.jsx)(Rv,{$percent:r,$indeterminate:t===0})}),e.error&&(0,W.jsx)(zv,{children:e.error})]})}var xv=C.div`
    position: relative;
    display: flex;
`,Sv=C.button`
    position: relative;
    display: grid;
    place-items: center;
    width: 38px;
    height: 100%;
    border: 0;
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.12)`:`transparent`};
    color: ${({$active:e})=>e?`var(--accent-primary)`:`var(--text-secondary)`};
    cursor: pointer;
    transition: background 130ms ease, color 130ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }
`,Cv=C.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    width: 348px;
    max-height: 396px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    ${lo}
    ${Se}
`,wv=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,Tv=C.span`
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 10px;
    font-weight: 600;
    color: var(--text-secondary);
    letter-spacing: 0.1em;
    text-transform: uppercase;

    &::before {
        content: "";
        width: 2px;
        height: 10px;
        flex-shrink: 0;
        border-radius: 2px;
        background: var(--accent-gradient);
    }

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,Ev=C.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,Dv=C.button`
    padding: 4px 7px;
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-muted);
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: background 130ms ease, border-color 130ms ease, color 130ms ease;

    &:hover:not(:disabled) {
        border-color: var(--border-color);
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }

    &:disabled {
        opacity: 0.45;
        cursor: default;
    }
`,Ov=C.button`
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;
    transition: background 130ms ease, border-color 130ms ease, color 130ms ease;

    &:hover {
        border-color: var(--border-color);
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }
`,kv=C.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
    padding: 4px;
`,Av=C.p`
    margin: 0;
    padding: 24px 12px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,jv=C.div`
    padding: 8px;
    border-radius: var(--radius-md);
    transition: background 130ms ease;

    ${I}
    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,Mv=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,Nv=C.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$state:e})=>e===`failed`?`rgba(239, 68, 68, 0.18)`:e===`done`?`rgba(34, 197, 94, 0.16)`:`rgba(var(--accent-rgb), 0.18)`};
    color: ${({$state:e})=>e===`failed`?`#f87171`:e===`done`?`#4ade80`:`var(--accent-primary)`};
`,Pv=C.span`
    width: 9px;
    height: 9px;
    border: 2px solid rgba(var(--accent-rgb), 0.25);
    border-top-color: var(--accent-primary);
    border-radius: 50%;
    animation: yafm-task-spin 800ms linear infinite;

    @keyframes yafm-task-spin {
        to {
            transform: rotate(360deg);
        }
    }
`,Fv=C.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Iv=C.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,Lv=C.div`
    height: 4px;
    margin: 7px 0 0 26px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
`,Rv=C.div`
    width: ${({$percent:e,$indeterminate:t})=>t?`35%`:`${e}%`};
    height: 100%;
    border-radius: inherit;
    background: var(--accent-gradient);
    transition: width 120ms linear;
    animation: ${({$indeterminate:e})=>e?`yafm-task-slide 1.1s ease-in-out infinite`:`none`};

    @keyframes yafm-task-slide {
        0% {
            transform: translateX(-120%);
        }
        100% {
            transform: translateX(320%);
        }
    }
`,zv=C.p`
    margin: 5px 0 0 26px;
    color: #f87171;
    font-size: 10px;
    word-break: break-word;
`;async function Bv(){if(!T.available)return[];try{return(await he.readBlock(`/history`)).rows.map(e=>{let t=Hv(e.paths);return{id:Number(e.id),label:String(e.label),paths:t.length>0?t.split(``):[],at:Number(e.at),applied:Number(e.applied)!==0,restorable:Number(e.restorable)!==0}})}catch{return(await T.request(`fs.history.list`)).entries}}async function Vv(e){return T.available?(await T.request(`fs.history.undoTo`,{id:e})).ok:!1}function Hv(e){return typeof e==`string`?e:``}function Uv({open:e,onOpenChange:t,shortcut:n=``}){let r=D(),[i,a]=(0,z.useState)([]),[o,s]=(0,z.useState)(!1),c=(0,z.useRef)(null),l=t,u=()=>void Bv().then(a,()=>a([]));(0,z.useEffect)(()=>{if(!e)return;u();let t=window.setInterval(u,1e3),n=e=>{c.current?.contains(e.target)||l(!1)},r=()=>l(!1);return window.addEventListener(`pointerdown`,n),window.addEventListener(`blur`,r),()=>{window.clearInterval(t),window.removeEventListener(`pointerdown`,n),window.removeEventListener(`blur`,r)}},[e]);let d=async e=>{s(!0);try{await Vv(e),u()}finally{s(!1)}};return(0,W.jsxs)(Kv,{ref:c,children:[(0,W.jsx)(qv,{$active:e,"data-shortcut":n||void 0,onClick:()=>l(!e),title:r(`history`),type:`button`,children:(0,W.jsx)(gi,{size:14})}),e&&(0,W.jsxs)(Jv,{children:[(0,W.jsxs)(Yv,{children:[(0,W.jsxs)(Xv,{children:[(0,W.jsx)(gi,{size:12}),r(`history`)]}),(0,W.jsx)(Zv,{onClick:()=>l(!1),title:r(`close`),type:`button`,children:(0,W.jsx)(Si,{size:10})})]}),i.length===0?(0,W.jsx)(oy,{children:r(`no_operations_yet`)}):(0,W.jsx)(Qv,{children:i.map(e=>(0,W.jsxs)($v,{children:[(0,W.jsxs)(ey,{children:[(0,W.jsxs)(ty,{children:[(0,W.jsx)(Gv,{label:e.label}),Wv(r,e.label)]}),(0,W.jsx)(ny,{children:m(e.at)})]}),e.paths.length>0&&(0,W.jsxs)(ry,{title:e.paths.join(`
`),children:[e.paths.slice(0,3).join(` · `),e.paths.length>3?` +${e.paths.length-3}`:``]}),(0,W.jsx)(iy,{children:(0,W.jsx)(ay,{disabled:!e.applied||!e.restorable||o,onClick:()=>void d(e.id),type:`button`,children:r(`undo`)})})]},e.id))})]})]})}function Wv(e,t){if(t===`new_folder`)return e(`new_folder`);if(t===`new_file`)return e(`new_file`);if(t===`paste_text`)return e(`paste_text`);if(t===`paste_image`)return e(`paste_image`);let n=t.match(/^(Move|Copy|Delete) (\d+) item\(s\)$/);if(n){let t=n[1],r=Number(n[2]);return e(t===`move`?`move_count_items`:t===`copy`?`copy_count_items`:`delete_count_items`,{count:r})}let r=t.match(/^Compress (.+)$/);if(r)return`${e(`compress`)} ${r[1]}`;let i=t.match(/^Rename (.+)$/);return i?`${e(`rename`)} ${i[1]}`:t}function Gv({label:e}){return e.startsWith(`delete`)?(0,W.jsx)(bi,{size:13}):e.startsWith(`move`)||e.startsWith(`copy`)?(0,W.jsx)(sa,{size:13}):e.startsWith(`rename`)?(0,W.jsx)(Vi,{size:13}):e.startsWith(`compress`)?(0,W.jsx)(ji,{size:13}):e.startsWith(`new`)?(0,W.jsx)(si,{size:13}):(0,W.jsx)(li,{size:13})}var Kv=C.div`
    position: relative;
    display: flex;
`,qv=C.button`
    display: grid;
    place-items: center;
    width: 38px;
    height: 100%;
    border: 0;
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.12)`:`transparent`};
    color: ${({$active:e})=>e?`var(--accent-primary)`:`var(--text-secondary)`};
    cursor: pointer;
    transition: background 130ms ease, color 130ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }
`,Jv=C.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 390px;
    max-height: 440px;
    overflow: hidden;
    ${lo}
    ${Se}
`,Yv=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,Xv=C.span`
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 10px;
    font-weight: 600;
    color: var(--text-secondary);
    letter-spacing: 0.1em;
    text-transform: uppercase;

    &::before {
        content: "";
        width: 2px;
        height: 10px;
        flex-shrink: 0;
        border-radius: 2px;
        background: var(--accent-gradient);
    }

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,Zv=C.button`
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border: 0;
    border-radius: 5px;
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;

    &:hover {
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`,Qv=C.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
`,$v=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 12px;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);

    &:last-child {
        border-bottom: 0;
    }
`,ey=C.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
`,ty=C.span`
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;

    svg {
        flex-shrink: 0;
        color: var(--text-muted);
    }
`,ny=C.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,ry=C.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,iy=C.div`
    display: flex;
    justify-content: flex-end;
`,ay=C.button`
    padding: 2px 8px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-secondary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;

    &:hover:not(:disabled) {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }

    &:disabled {
        opacity: 0.35;
        cursor: default;
    }
`,oy=C.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,sy=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(sy||{}),cy=[0,1],ly=[1,0],uy=[2,3],dy=[3,2],fy={L:cy,M:ly,Q:uy,H:dy},py=/^\d*$/,my=/^[A-Z0-9 $%*+./:-]*$/,hy=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,gy=1,_y=40,vy=3,yy=3,by=40,xy=10,Sy=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],Cy=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],wy=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<gy||e>_y)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,sy.Timing),this.setFunctionModule(e,6,e%2==0,sy.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,Ey(r,e));this.setFunctionModule(8,7,Ey(r,6)),this.setFunctionModule(8,8,Ey(r,7)),this.setFunctionModule(7,8,Ey(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,Ey(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,Ey(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,Ey(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=Ey(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,sy.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,sy.Alignment)}setFunctionModule(e,t,n,r=sy.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==Vy(t,n))throw RangeError(`Invalid argument`);let r=Cy[n[0]][t],i=Sy[n[0]][t],a=Math.floor(By(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=Hy(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=Uy(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(By(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=Ey(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?(r++,r===5?e+=vy:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*by),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*by}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?(r++,r===5?e+=vy:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*by),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*by}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=yy)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*xy,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function Ty(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function Ey(e,t){return!!(e>>>t&1)}var Dy=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},Oy=[1,10,12,14],ky=[2,9,11,13],Ay=[4,8,16,16];function jy(e,t){return e[Math.floor((t+7)/17)+1]}function My(e){let t=[];for(let n of e)Ty(n,8,t);return new Dy(Ay,e.length,t)}function Ny(e){if(!Iy(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);Ty(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new Dy(Oy,e.length,t)}function Py(e){if(!Ly(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=hy.indexOf(e.charAt(n))*45;r+=hy.indexOf(e.charAt(n+1)),Ty(r,11,t)}return n<e.length&&Ty(hy.indexOf(e.charAt(n)),6,t),new Dy(ky,e.length,t)}function Fy(e){return e===``?[]:Iy(e)?[Ny(e)]:Ly(e)?[Py(e)]:[My(zy(e))]}function Iy(e){return py.test(e)}function Ly(e){return my.test(e)}function Ry(e,t){let n=0;for(let r of e){let e=jy(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function zy(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function By(e){if(e<gy||e>_y)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function Vy(e,t){return Math.floor(By(e)/8)-Sy[t[0]][e]*Cy[t[0]][e]}function Hy(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=Wy(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=Wy(n,2)}return t}function Uy(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=Wy(t,e))}return n}function Wy(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function Gy(e,t,n=1,r=40,i=-1,a=!0){if(!(gy<=n&&n<=r&&r<=_y)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=Vy(o,t)*8,i=Ry(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[ly,uy,dy])a&&s<=Vy(o,e)*8&&(t=e);let c=[];for(let t of e){Ty(t.mode[0],4,c),Ty(t.numChars,jy(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=Vy(o,t)*8;Ty(0,Math.min(4,l-c.length),c),Ty(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)Ty(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new wy(o,t,u,i)}function Ky(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?Fy(e):Array.isArray(e)?[My(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=Gy(c,fy[n],i,a,o,r),u=qy({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function qy(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=sy.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}function Jy(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function Yy(e,t={}){let n=Ky(e,t),{pixelSize:r=10,whiteColor:i=`white`,blackColor:a=`black`}=t,o=n.size*r,s=n.size*r,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`,l=[];for(let e=0;e<n.size;e++)for(let t=0;t<n.size;t++){let i=t*r,a=e*r;n.data[e][t]&&l.push(`M${i},${a}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${Jy(i)}" width="${s}" height="${o}"/>`,c+=`<path fill="${Jy(a)}" d="${l.join(``)}"/>`,c+=`</svg>`,c}function Xy({currentFolder:e,open:t,onOpenChange:r,shortcut:i=``}){let a=D(),[o,s]=(0,z.useState)(null),[c,l]=(0,z.useState)(!1),u=(0,z.useRef)(null),d=r;(0,z.useEffect)(()=>{if(!t)return;let e=()=>void El().then(s,()=>void 0);e();let n=window.setInterval(e,2500),r=e=>{u.current?.contains(e.target)||d(!1)},i=()=>d(!1);return window.addEventListener(`pointerdown`,r),window.addEventListener(`blur`,i),()=>{window.clearInterval(n),window.removeEventListener(`pointerdown`,r),window.removeEventListener(`blur`,i)}},[t]),(0,z.useEffect)(()=>{let e=()=>void El().then(s,()=>void 0);e();let t=window.setInterval(e,5e3);return()=>window.clearInterval(t)},[]);let f=async e=>{l(!0);try{s(await e())}finally{l(!1)}},p=o?.shares.some(t=>n(t.path,e))??!1;return(0,W.jsxs)(Zy,{ref:u,children:[(0,W.jsxs)(Qy,{$active:t,"data-shortcut":i||void 0,onClick:()=>d(!t),title:a(`share_folders`),type:`button`,children:[(0,W.jsx)(ta,{size:15}),o&&o.shares.length>0&&(0,W.jsx)(vv,{children:o.shares.length>9?`9+`:o.shares.length})]}),t&&(0,W.jsxs)($y,{children:[(0,W.jsxs)(eb,{children:[(0,W.jsxs)(tb,{children:[(0,W.jsx)(ua,{size:12}),a(`share`)]}),(0,W.jsx)(nb,{onClick:()=>d(!1),title:a(`close`),type:`button`,children:(0,W.jsx)(Si,{size:10})})]}),(0,W.jsxs)(rb,{children:[(0,W.jsxs)(ib,{children:[(0,W.jsx)(Ti,{size:15}),(0,W.jsxs)(`span`,{children:[(0,W.jsx)(`strong`,{children:o?.deviceName||a(`this_device`)}),(0,W.jsx)(lb,{children:o?.fingerprint??``})]})]}),o?.shares.length===0&&(0,W.jsx)(ub,{children:a(`no_folders_are_shared_yet`)}),o?.shares.map(e=>(0,W.jsxs)(db,{children:[(0,W.jsxs)(fb,{children:[(0,W.jsx)(pb,{title:e.path,children:e.name}),(0,W.jsx)(hb,{disabled:c,onClick:()=>void f(()=>Ol(e.id)),title:a(`stop_sharing`),type:`button`,children:(0,W.jsx)(Si,{size:10})})]}),(0,W.jsx)(mb,{title:e.path,children:e.path}),(0,W.jsxs)(gb,{children:[(0,W.jsxs)(_b,{$active:e.mode===`client`,onClick:()=>void f(()=>kl(e.id,`client`)),title:a(`only_paired_devices_can_open_this_folder_in_the_app`),type:`button`,children:[(0,W.jsx)(Ti,{size:11}),a(`app`)]}),(0,W.jsxs)(_b,{$active:e.mode===`web`,onClick:()=>void f(()=>kl(e.id,`web`)),title:a(`any_device_with_a_browser_can_open_this_folder`),type:`button`,children:[(0,W.jsx)(ra,{size:11}),a(`web`)]})]})]},e.id)),(0,W.jsxs)(vb,{disabled:c||e.length===0||p,onClick:()=>void f(()=>Dl(e,`client`)),title:p?a(`this_folder_is_already_shared`):e,type:`button`,children:[(0,W.jsx)(si,{size:12}),a(`share_this_folder`)]}),o?.webRunning&&(0,W.jsxs)(yb,{children:[(0,W.jsxs)(bb,{children:[(0,W.jsx)(ra,{size:12}),a(`browser_access`)]}),(0,W.jsxs)(ob,{children:[(0,W.jsx)(sb,{children:o.urls.map(e=>(0,W.jsx)(xb,{onClick:()=>void j(e),type:`button`,children:e},e))}),o.preferredUrl&&(0,W.jsx)(ab,{value:o.preferredUrl})]}),(0,W.jsx)(lb,{children:a(`open_one_of_these_addresses_on_any_device_on_the_same_network`)})]})]})]})]})}var Zy=C.div`
    position: relative;
    display: flex;
`,Qy=C.button`
    position: relative;
    display: grid;
    place-items: center;
    width: 38px;
    height: 100%;
    border: 0;
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.12)`:`transparent`};
    color: ${({$active:e})=>e?`var(--accent-primary)`:`var(--text-secondary)`};
    cursor: pointer;

    &:hover {
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }
`,$y=C.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 400px;
    max-height: min(560px, 78vh);
    overflow: hidden;
    ${lo}
    ${Se}
`,eb=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,tb=C.span`
    display: flex;
    align-items: center;
    gap: 7px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;

    &::before {
        content: "";
        width: 2px;
        height: 10px;
        flex-shrink: 0;
        border-radius: 2px;
        background: var(--accent-gradient);
    }

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,nb=C.button`
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border: 0;
    border-radius: 5px;
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;

    &:hover {
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`,rb=C.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-height: 0;
    overflow-y: auto;
    padding: 10px 12px 14px;
`,ib=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--bg-rgb), 0.4);

    span {
        display: flex;
        flex-direction: column;
        min-width: 0;
    }

    strong {
        color: var(--text-primary);
        font-size: 12px;
        font-weight: 600;
    }
`;function ab({value:e}){let t=D(),n=(0,z.useMemo)(()=>Yy(e,{ecc:`M`,border:2,pixelSize:4,blackColor:`#000000`,whiteColor:`#ffffff`}),[e]);return(0,W.jsx)(cb,{dangerouslySetInnerHTML:{__html:n},role:`img`,title:t(`scan_the_code_to_open_this_share_on_a_phone`)})}var ob=C.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,sb=C.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,cb=C.div`
    flex-shrink: 0;
    width: 84px;
    height: 84px;
    padding: 6px;
    border-radius: var(--radius-sm);
    background: #ffffff;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.28);

    svg {
        display: block;
        width: 100%;
        height: 100%;
    }
`,lb=C.small`
    color: var(--text-muted);
    font-size: 10px;
    overflow-wrap: anywhere;
`,ub=C.p`
    padding: 16px 8px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,db=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--bg-rgb), 0.34);
`,fb=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,pb=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,mb=C.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,hb=C.button`
    display: grid;
    flex-shrink: 0;
    place-items: center;
    width: 20px;
    height: 20px;
    border: 0;
    border-radius: 5px;
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;

    &:hover {
        background: rgba(232, 17, 35, 0.18);
        color: #ff8a95;
    }
`,gb=C.div`
    display: flex;
    gap: 4px;
    margin-top: 3px;
`,_b=C.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 3px 8px;
    border: 1px solid ${({$active:e})=>e?`var(--border-color-focus)`:`var(--border-color)`};
    border-radius: 999px;
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.14)`:`transparent`};
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-muted)`};
    font: inherit;
    font-size: 10px;
    cursor: pointer;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }
`,vb=C.button`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    margin-top: 2px;
    padding: 8px;
    border: 1px dashed var(--border-color-hover);
    border-radius: var(--radius-md);
    background: transparent;
    color: var(--text-secondary);
    font: inherit;
    font-size: 11.5px;
    cursor: pointer;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.08);
        color: var(--text-primary);
    }

    &:disabled {
        opacity: 0.45;
        cursor: default;
    }
`,yb=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-top: 4px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--accent-rgb), 0.06);
`,bb=C.span`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,xb=C.button`
    padding: 0;
    border: 0;
    background: transparent;
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-align: left;
    cursor: pointer;
    overflow-wrap: anywhere;

    &:hover {
        text-decoration: underline;
    }
`;function Sb(){let e=D();return(0,W.jsx)(Cb,{title:e(`always_applies_to_every_folder`),children:e(`global`)})}var Cb=C.span`
    padding: 1px 6px;
    border: 1px solid rgba(148, 163, 184, 0.4);
    border-radius: 999px;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 400;
    letter-spacing: 0.04em;
    text-transform: none;
    color: var(--text-muted);
`;function wb({view:e,onChange:t,onColumns:n,showImages:r,onShowImages:i,disabled:a,open:o,onOpenChange:s,shortcut:c=``}){let l=D(),[u,d]=(0,z.useState)(!1),f=o??u,p=s??d,m=(0,z.useRef)(null);(0,z.useEffect)(()=>{if(!f)return;let e=()=>p(!1),t=e=>{m.current?.contains(e.target)||p(!1)},n=e=>{e.key===`Escape`&&p(!1)};return window.addEventListener(`pointerdown`,t),window.addEventListener(`blur`,e),window.addEventListener(`keydown`,n),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`blur`,e),window.removeEventListener(`keydown`,n)}},[f]),(0,z.useEffect)(()=>{a&&p(!1)},[a]);let h=e.columns,g=e=>{let t=new Set(h);t.has(e)?t.delete(e):t.add(e);let r=uu.map(e=>e.id).filter(e=>t.has(e));t.has(`linkTarget`)&&r.push(`linkTarget`),n(r)};return(0,W.jsxs)(Tb,{ref:m,children:[(0,W.jsx)(Eb,{$active:f,"data-shortcut":c||void 0,disabled:a,onClick:()=>p(!f),title:l(`view`),type:`button`,children:e.mode===`grid`?(0,W.jsx)(mi,{size:14}):(0,W.jsx)(pi,{size:14})}),f&&(0,W.jsxs)(Db,{children:[(0,W.jsxs)(Ob,{children:[(0,W.jsx)(pa,{size:11}),l(`view`)]}),(0,W.jsxs)(Ab,{children:[(0,W.jsxs)(jb,{$on:e.mode===`list`,onClick:()=>t({mode:`list`}),type:`button`,children:[(0,W.jsx)(pi,{size:12}),` `,l(`list`)]}),(0,W.jsxs)(jb,{$on:e.mode===`grid`,onClick:()=>t({mode:`grid`}),type:`button`,children:[(0,W.jsx)(mi,{size:12}),` `,l(`grid`)]})]}),(0,W.jsxs)(Ob,{children:[(0,W.jsx)(pi,{size:11}),l(`list_icon_size`)]}),(0,W.jsxs)(Mb,{children:[(0,W.jsx)(`input`,{"aria-label":l(`list_icon_size`),max:48,min:16,onChange:e=>t({iconSize:Number(e.target.value)}),step:2,type:`range`,value:e.iconSize}),(0,W.jsxs)(Nb,{children:[e.iconSize,`px`]})]}),(0,W.jsxs)(Ob,{children:[(0,W.jsx)(mi,{size:11}),l(`grid_size`)]}),(0,W.jsxs)(Mb,{children:[(0,W.jsx)(`input`,{"aria-label":l(`grid_size`),max:260,min:100,onChange:e=>t({gridSize:Number(e.target.value)}),step:4,type:`range`,value:e.gridSize}),(0,W.jsxs)(Nb,{children:[e.gridSize,`px`]})]}),(0,W.jsxs)(Ob,{children:[(0,W.jsx)(fa,{size:11}),l(`columns`),(0,W.jsx)(Sb,{}),(0,W.jsx)(kb,{onClick:()=>window.dispatchEvent(new Event(`yafm.reset-column-widths`)),title:l(`reset_column_widths`),type:`button`,children:l(`reset_widths`)})]}),uu.map(e=>(0,W.jsxs)(Pb,{children:[(0,W.jsx)(`input`,{checked:h.includes(e.id),onChange:()=>g(e.id),type:`checkbox`}),(0,W.jsx)(`span`,{children:l(e.label)})]},e.id)),(0,W.jsxs)(Pb,{children:[(0,W.jsx)(`input`,{checked:h.includes(`linkTarget`),onChange:()=>g(`linkTarget`),type:`checkbox`}),(0,W.jsx)(`span`,{children:l(`link_target_after_the_name`)})]}),(0,W.jsxs)(Ob,{children:[(0,W.jsx)(Ci,{size:11}),l(`preview_panel`),(0,W.jsx)(Sb,{})]}),(0,W.jsxs)(Pb,{children:[(0,W.jsx)(`input`,{checked:r,onChange:()=>i(!r),type:`checkbox`}),(0,W.jsx)(`span`,{children:l(`preview_under_the_list`)})]})]})]})}var Tb=C.div`
    position: relative;
    display: flex;
    height: 100%;
`,Eb=C.button`
    display: grid;
    place-items: center;
    width: 42px;
    height: 100%;
    border: 0;
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.12)`:`transparent`};
    color: ${({$active:e})=>e?`var(--accent-primary)`:`var(--text-secondary)`};
    cursor: pointer;
    transition: background 130ms ease, color 130ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }

    &:disabled {
        background: transparent;
        opacity: 0.4;
        cursor: default;
    }
`,Db=C.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    width: 244px;
    padding: 12px;
    ${lo}
    animation: yafm-view-in 150ms cubic-bezier(0.22, 1, 0.36, 1);

    @keyframes yafm-view-in {
        from {
            opacity: 0;
            transform: translateY(-6px) scale(0.985);
        }
        to {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
    }
`,Ob=C.div`
    display: flex;
    align-items: center;
    gap: 6px;
    margin: 12px 0 6px;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-muted);

    &::before {
        content: "";
        width: 2px;
        height: 9px;
        flex-shrink: 0;
        border-radius: 2px;
        background: var(--accent-gradient);
    }

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }

    &:first-child {
        margin-top: 2px;
    }
`,kb=C.button`
    margin-left: auto;
    padding: 2px 7px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-secondary);
    font: inherit;
    font-size: 10px;
    letter-spacing: 0;
    text-transform: none;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    &:hover {
        border-color: var(--border-color-hover);
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }
`,Ab=C.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,jb=C.button`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    flex: 1;
    padding: 5px 6px;
    border: 1px solid ${({$on:e})=>e?`rgba(var(--accent-rgb), 0.55)`:`transparent`};
    border-radius: var(--radius-sm);
    background: ${({$on:e})=>e?`rgba(var(--accent-rgb), 0.16)`:`transparent`};
    color: ${({$on:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    font: inherit;
    font-size: 11px;
    font-weight: ${({$on:e})=>e?600:500};
    cursor: pointer;
    transition: background 130ms ease, border-color 130ms ease, color 130ms ease;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }
`,Mb=C.div`
    display: flex;
    align-items: center;
    gap: 8px;

    input {
        flex: 1;
        accent-color: var(--accent-primary);
    }
`,Nb=C.span`
    min-width: 34px;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
    text-align: right;
`,Pb=C.label`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 4px 6px;
    margin: 0 -6px;
    border-radius: var(--radius-sm);
    font-size: 11px;
    color: var(--text-secondary);
    cursor: pointer;
    transition: background 130ms ease, color 130ms ease;

    input {
        margin: 0;
        accent-color: var(--accent-primary);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.08);
        color: var(--text-primary);
    }
`,Fb=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`M6.5 2 3.5 5l3 3`})}),Ib=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`M3.5 2 6.5 5l-3 3`})}),Lb=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.3,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`m2 2 6 6M8 2 2 8`})}),Rb=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,strokeLinecap:`round`,...e,children:(0,W.jsx)(`path`,{d:`M2 5h6`})}),zb=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:(0,W.jsx)(`rect`,{height:6,width:6,x:2,y:2})}),Bb=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:[(0,W.jsx)(`rect`,{height:6,width:6,x:3,y:1}),(0,W.jsx)(`rect`,{height:6,width:6,x:1,y:3})]});function Vb({tabs:e,activeId:t,closedTabs:n,onRestoreClosed:r,onSelect:i,onClose:a,onNewTab:o,onReorder:s,onTransferToTab:c,view:l,onViewChange:u,onColumns:d,showImages:f,onShowImages:p,tasks:m,onClearTasks:h,activityOpen:g,onActivityOpenChange:_,panel:v,onPanelChange:y,trayCount:b,trayVisible:x,onToggleTray:S,split:C,canSplit:w,onToggleSplit:T,details:E,canDetails:k,onToggleDetails:ee,shortcuts:A,currentFolder:te,groups:ne=[],selectedTabs:re,onToggleGroup:ie,onTabContextMenu:ae,onGroupContextMenu:j,onTabSelect:oe,onReorderGroup:se,onReorderToEnd:ce,onReorderGroupToEnd:le,savedGroups:ue=[],onRestoreSavedGroup:de,onOpenHistory:fe}){let pe=D(),me=O(),he=M(),[ge,_e]=(0,z.useState)({left:!1,right:!1}),[ve,N]=(0,z.useState)(null),[ye,be]=(0,z.useState)(null),[P,xe]=(0,z.useState)(null),[Se,Ce]=(0,z.useState)(null),[we,Te]=(0,z.useState)(`before`),Ee=(0,z.useRef)(null),F=(0,z.useRef)(null),De=(0,z.useRef)(null),Oe=(0,z.useCallback)(()=>{let e=F.current;if(!e)return;let t=e.scrollLeft>1,n=e.scrollLeft+e.clientWidth<e.scrollWidth-1;_e(e=>e.left===t&&e.right===n?e:{left:t,right:n})},[]);(0,z.useEffect)(()=>{Oe();let e=F.current;if(!e)return;let t=new ResizeObserver(Oe);return t.observe(e),()=>t.disconnect()},[Oe,e.length]),(0,z.useEffect)(()=>()=>{Ee.current&&window.clearTimeout(Ee.current.timer)},[]),(0,z.useEffect)(()=>{De.current?.scrollIntoView({behavior:`smooth`,block:`nearest`,inline:`nearest`})},[t]);let ke=e=>F.current?.scrollBy({left:e,behavior:`smooth`}),Ae=()=>{Ee.current&&window.clearTimeout(Ee.current.timer),Ee.current=null,Ce(null)},je=(0,z.useRef)(void 0),Me=()=>{window.clearTimeout(je.current),je.current=void 0,xe(null)},Ne=()=>{window.clearTimeout(je.current),je.current=window.setTimeout(()=>xe(null),160)},Pe=()=>{window.clearTimeout(je.current),je.current=void 0},Fe=(e,t)=>{if(!e.collapsed)return;let n=t.getBoundingClientRect();xe({id:e.id,left:Math.max(8,Math.min(n.left,window.innerWidth-288)),top:n.bottom+5})};(0,z.useEffect)(()=>()=>window.clearTimeout(je.current),[]),(0,z.useEffect)(()=>{P&&!ne.find(e=>e.id===P.id)?.collapsed&&xe(null)},[ne,P]);let Ie=e=>e.groupId?ne.find(t=>t.id===e.groupId):void 0,Le=ve?e.find(e=>e.id===ve)?.groupId??null:null,Re=e=>Le!==null&&Le!==(e??null),ze=[],I=new Map;for(let n of e){let e=Ie(n);if(!e){ze.push({kind:`tab`,tab:n});continue}let r=I.get(e.id);r||(r={kind:`group`,group:e,tabs:[]},I.set(e.id,r),ze.push(r)),e.collapsed&&n.id!==t||r.tabs.push(n)}let L=e=>(0,W.jsxs)(ix,{$active:e.id===t,$dragging:ve===e.id,$dropTarget:Se===e.id,$dropAfter:we===`after`,$pinned:!!e.pinned,$selected:re?.has(e.id)??!1,$split:!!e.split,draggable:!0,onDragEnter:t=>{if(!el(t.dataTransfer)||!Hb(e)||(t.preventDefault(),Ee.current?.id===e.id))return;Ae(),Ce(e.id);let n=window.setTimeout(()=>{i(e.id),Ee.current=null},500);Ee.current={id:e.id,timer:n}},onDragLeave:t=>{let n=t.relatedTarget;n instanceof Node&&t.currentTarget.contains(n)||(Ee.current?.id===e.id||Se===e.id)&&Ae()},onDragEnd:()=>{N(null),Ae()},onDragOver:t=>{if(ye||ve){if(e.id!==ve&&e.groupId!==ye){let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2?`after`:`before`;(Se!==e.id||we!==r)&&(Ce(e.id),Te(r))}t.preventDefault()}else el(t.dataTransfer)&&Hb(e)&&(t.preventDefault(),t.dataTransfer.dropEffect=t.ctrlKey?`copy`:`move`)},onDragStart:()=>N(e.id),onDrop:t=>{t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2;if(ye)se?.(ye,e.id,r),be(null);else if(ve)s(ve,e.id,r,Re(e.groupId)?null:void 0);else if(Hb(e)&&el(t.dataTransfer)){let{paths:n,move:r}=tl(t);n.length>0&&(i(e.id),c(n,e.path,!t.ctrlKey&&r))}N(null),Ae()},onClick:t=>{oe?oe(e.id,t):i(e.id)},onContextMenu:t=>{t.preventDefault(),ae?.(e.id,t.clientX,t.clientY)},ref:e.id===t?De:void 0,title:e.path||e.title,type:`button`,children:[(0,W.jsx)(Ub,{tab:e}),!e.pinned&&(0,W.jsx)(ax,{children:e.title}),!e.pinned&&e.partner&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(ox,{children:`|`}),(0,W.jsx)(Wb,{place:e.partner.place}),(0,W.jsx)(ax,{children:e.partner.title})]}),!e.pinned&&(0,W.jsx)(sx,{"data-shortcut":U(A.closeTab),onClick:t=>{t.stopPropagation(),a(e.id)},title:pe(`close_tab`),children:(0,W.jsx)(Lb,{})})]},e.id);return(0,W.jsxs)(Gb,{children:[(0,W.jsx)(Kb,{children:(0,W.jsx)(Ti,{size:19})}),(0,W.jsxs)(qb,{children:[ge.left&&(0,W.jsx)(rx,{onClick:()=>ke(-180),title:pe(`scroll_tabs_left`),type:`button`,children:(0,W.jsx)(Fb,{})}),(0,W.jsx)(Jb,{onScroll:Oe,onWheel:e=>{let t=F.current;!t||t.scrollWidth<=t.clientWidth||t.scrollBy({left:e.deltaY||e.deltaX,behavior:`smooth`})},ref:F,children:ze.map(t=>t.kind===`group`?(0,W.jsxs)(Yb,{$color:t.group.color,children:[(0,W.jsxs)(Xb,{$collapsed:t.group.collapsed,draggable:!0,onClick:()=>{Me(),ie?.(t.group.id)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),Me(),j?.(t.group.id,e.clientX,e.clientY)},onDragEnd:()=>be(null),onDragOver:e=>{(ye&&ye!==t.group.id||ve)&&e.preventDefault()},onDragStart:e=>{be(t.group.id),e.dataTransfer.effectAllowed=`move`},onDrop:n=>{let r=e.filter(e=>e.groupId===t.group.id),i=n.currentTarget.getBoundingClientRect(),a=n.clientX>i.left+i.width/2,o=a?r[r.length-1]:r[0];if(ye){if(ye===t.group.id)return;n.preventDefault(),o&&se?.(ye,o.id,a),be(null)}else ve&&!r.some(e=>e.id===ve)&&(n.preventDefault(),o&&s(ve,o.id,a,Re(t.group.id)?null:void 0),N(null))},onPointerEnter:e=>Fe(t.group,e.currentTarget),onPointerLeave:Ne,title:t.group.collapsed?pe(`expand_group`):pe(`collapse_group`),type:`button`,children:[(0,W.jsx)(Zb,{style:{background:t.group.color}}),(0,W.jsx)(Qb,{children:t.group.name}),(0,W.jsx)($b,{children:t.group.count}),(0,W.jsx)(ex,{$collapsed:t.group.collapsed,children:(0,W.jsx)(Ib,{})})]}),t.tabs.map(L)]},`group-${t.group.id}`):L(t.tab))}),ge.right&&(0,W.jsx)(rx,{onClick:()=>ke(180),title:pe(`scroll_tabs_right`),type:`button`,children:(0,W.jsx)(Ib,{})}),(0,W.jsx)(lx,{"data-shortcut":U(A.newTab),onClick:o,title:pe(`new_tab`),type:`button`,children:(0,W.jsx)(si,{size:13})}),(0,W.jsx)(cx,{onDragOver:e=>{(ve||ye)&&e.preventDefault()},onDrop:e=>{(ve||ye)&&(e.preventDefault(),ye?(le?.(ye),be(null)):ve&&(ce?.(ve,Re(null)?null:void 0),N(null)))}})]}),P&&(()=>{let t=ne.find(e=>e.id===P.id),n=t?e.filter(e=>e.groupId===t.id):[];return!t||n.length===0?null:(0,co.createPortal)((0,W.jsx)(tx,{onPointerEnter:Pe,onPointerLeave:Ne,style:{left:P.left,top:P.top},children:n.map(e=>(0,W.jsxs)(nx,{onClick:()=>{Me(),i(e.id)},type:`button`,children:[(0,W.jsx)(Ub,{tab:e}),(0,W.jsx)(`span`,{children:e.title})]},e.id))}),document.body)})(),(0,W.jsx)(ux,{...he}),(0,W.jsxs)(dx,{children:[(0,W.jsx)(px,{$active:C,"data-shortcut":U(A.splitView),disabled:!w,onClick:T,title:pe(C?`close_split_view`:`split_view`),type:`button`,children:(0,W.jsx)(fa,{size:15})}),(0,W.jsx)(px,{$active:E,"data-shortcut":U(A.detailsPanel),disabled:!k,onClick:ee,title:pe(E?`hide_details_panel`:`show_details_panel`),type:`button`,children:(0,W.jsx)(pa,{size:15})}),(0,W.jsxs)(fx,{$active:x,"data-shortcut":U(A.fileTray),onClick:S,title:pe(x?`hide_file_tray`:`show_file_tray`),type:`button`,children:[(0,W.jsx)(na,{size:14}),b>0&&(0,W.jsx)(vv,{children:b>9?`9+`:b})]}),(0,W.jsx)(X_,{tabs:e,groups:ne,savedGroups:ue,onSelect:e=>i(e),onRestoreGroup:e=>de?.(e),onOpenHistory:e=>fe?.(e),open:v===`tabs`,onOpenChange:e=>y(e?`tabs`:null)}),(0,W.jsx)(L_,{onRestore:r,tabs:n,open:v===`closedTabs`,onOpenChange:e=>y(e?`closedTabs`:null),shortcut:U(A.closedTabsPanel)}),(0,W.jsx)(Uv,{open:v===`history`,onOpenChange:e=>y(e?`history`:null),shortcut:U(A.historyPanel)}),(0,W.jsx)(Xy,{currentFolder:te,open:v===`share`,onOpenChange:e=>y(e?`share`:null),shortcut:U(A.sharePanel)}),(0,W.jsx)(yv,{tasks:m,onClear:h,open:g,onOpenChange:_,shortcut:U(A.statusCenter)}),(0,W.jsx)(wb,{disabled:e.find(e=>e.id===t)?.kind!==`files`,onChange:u,onColumns:d,onShowImages:p,showImages:f,view:l,open:v===`view`,onOpenChange:e=>y(e?`view`:null),shortcut:U(A.viewMenu)}),(0,W.jsx)(mx,{onClick:me.minimize,title:pe(`minimize`),type:`button`,children:(0,W.jsx)(Rb,{})}),(0,W.jsx)(mx,{onClick:me.toggleMaximize,title:me.maximized?pe(`restore`):pe(`maximize`),type:`button`,children:me.maximized?(0,W.jsx)(Bb,{}):(0,W.jsx)(zb,{})}),(0,W.jsx)(hx,{onClick:me.close,title:pe(`close`),type:`button`,children:(0,W.jsx)(Lb,{})})]})]})}function Hb(e){return e.kind===`files`&&(!y(e.path)||x(e.path))}function Ub({tab:e}){switch(e.kind){case`home`:return(0,W.jsx)(ei,{size:13});case`settings`:return(0,W.jsx)(di,{size:13});case`recycle`:return(0,W.jsx)(bi,{size:13});default:return e.archive?(0,W.jsx)(ji,{size:13}):(0,W.jsx)(Wb,{place:e.place})}}function Wb({place:e}){return e?(0,W.jsx)(Qs,{place:e,size:13}):(0,W.jsx)(ti,{size:13})}var Gb=C.header`
    position: relative;
    z-index: 2;
    display: flex;
    align-items: stretch;
    height: 44px;
    flex-shrink: 0;
    background: rgba(var(--bg-rgb), 0.96);
    border-bottom: 1px solid var(--border-color);
    font-family: var(--font-title), var(--font-cjk);
    user-select: none;
    -webkit-user-select: none;

    html.has-wallpaper & {
        // The blur lives on a pseudo-element, not on the bar itself: an element with backdrop-filter
        // becomes a backdrop root, and every floating panel opened from this bar (share, status
        // centre, view, history) would then blur nothing but the bar's own paint.
        background: transparent;
        isolation: isolate;

        &::before {
            content: "";
            position: absolute;
            inset: 0;
            z-index: -1;
            background: rgba(var(--bg-rgb), 0.5);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            pointer-events: none;
        }
    }
`,Kb=C.span`
    display: grid;
    place-items: center;
    align-self: center;
    width: 26px;
    height: 26px;
    margin-left: 12px;
    flex-shrink: 0;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    background: rgba(var(--accent-rgb), 0.08);
    box-shadow: 0 0 18px rgba(var(--accent-rgb), 0.12);
`,qb=C.div`
    display: flex;
    align-items: flex-end;
    gap: 4px;
    min-width: 0;
    flex: 0 1 auto;
    margin-left: 10px;
    padding-top: 5px;
`,Jb=C.div`
    display: flex;
    align-items: flex-end;
    gap: 4px;
    min-width: 0;
    overflow-x: auto;
    overflow-y: hidden;
    scroll-behavior: smooth;
    scrollbar-width: none;

    &::-webkit-scrollbar {
        display: none;
    }
`,Yb=C.div`
    position: relative;
    display: flex;
    align-items: flex-end;
    gap: 4px;
    flex: 0 0 auto;

    &::after {
        content: "";
        position: absolute;
        z-index: 1;
        right: 2px;
        bottom: 0;
        left: 2px;
        height: 2px;
        border-radius: 1px;
        background: ${({$color:e})=>e};
        pointer-events: none;
    }
`,Xb=C.button`
    display: flex;
    align-items: center;
    gap: 6px;
    height: 32px;
    flex: 0 0 auto;
    padding: 0 9px;
    border: 1px solid var(--border-color);
    border-radius: 9px;
    background: ${({$collapsed:e})=>e?`rgba(var(--accent-rgb), 0.10)`:`var(--bg-card)`};
    color: ${({$collapsed:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    font: inherit;
    font-size: 11px;
    cursor: pointer;

    &:hover {
        color: var(--text-primary);
        border-color: var(--border-color-hover);
    }
`,Zb=C.span`
    width: 8px;
    height: 8px;
    flex-shrink: 0;
    border-radius: 50%;
`,Qb=C.span`
    max-width: 92px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,$b=C.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,ex=C.span`
    display: grid;
    place-items: center;
    transform: rotate(${({$collapsed:e})=>e?`0deg`:`90deg`});
    transition: transform 120ms ease;

    svg {
        width: 9px;
        height: 9px;
        stroke-width: 1.4;
    }
`,tx=C.div`
    position: fixed;
    z-index: 2600;
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 200px;
    max-width: 300px;
    max-height: min(60vh, 420px);
    overflow-y: auto;
    padding: 6px;
    border: 1px solid var(--border-color-hover);
    border-radius: var(--radius-sm);
    background: var(--bg-elevated);
    box-shadow: var(--shadow-menu);
    ${He}
`,nx=C.button`
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    min-width: 0;
    padding: 5px 8px;
    border: 0;
    border-radius: 6px;
    background: transparent;
    color: var(--text-secondary);
    font: inherit;
    font-size: 12px;
    text-align: left;
    cursor: pointer;

    svg {
        flex-shrink: 0;
        color: var(--text-muted);
    }

    span {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    &:hover {
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`,rx=C.button`
    display: grid;
    place-items: center;
    width: 20px;
    height: 26px;
    flex-shrink: 0;
    margin-bottom: 2px;
    border: 0;
    border-radius: 5px;
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;

    svg {
        width: 10px;
        height: 10px;
        fill: none;
        stroke: currentColor;
        stroke-width: 1.4;
    }

    &:hover {
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`,ix=C.button`
    display: flex;
    align-items: center;
    gap: 7px;
    width: ${({$pinned:e,$split:t})=>e?`40px`:t?`300px`:`176px`};
    height: 32px;
    flex: 0 0 auto;
    justify-content: ${({$pinned:e})=>e?`center`:`flex-start`};
    padding: ${({$pinned:e})=>e?`0`:`0 6px 0 10px`};
    border: 1px solid ${({$dropTarget:e,$active:t,$selected:n})=>e?`var(--accent-primary)`:t?`var(--border-color)`:n?`rgba(var(--accent-rgb), 0.45)`:`transparent`};
    border-bottom: 0;
    border-radius: 9px 9px 0 0;
    background: ${({$active:e,$selected:t})=>e?`rgba(var(--accent-rgb), 0.10)`:t?`rgba(var(--accent-rgb), 0.17)`:`transparent`};
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-muted)`};
    font: inherit;
    font-size: 12px;
    cursor: pointer;
    opacity: ${({$dragging:e})=>e?.45:1};
    box-shadow: ${({$dropTarget:e,$dropAfter:t,$active:n})=>e?`inset ${t?`-3px`:`3px`} 0 0 var(--accent-primary), 0 0 12px rgba(var(--accent-rgb), 0.22)`:n?`inset 0 -2px 0 var(--accent-primary)`:`none`};
    transition: background 120ms ease, color 120ms ease, opacity 120ms ease, box-shadow 120ms ease;

    svg {
        flex-shrink: 0;
        color: ${({$active:e})=>e?`var(--accent-primary)`:`var(--text-muted)`};
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.08);
        color: var(--text-primary);
    }

    &:hover > span:last-child {
        opacity: 1;
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: -2px;
    }
`,ax=C.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ox=C.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    opacity: 0.7;
`,sx=C.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 4px;
    opacity: 0;

    svg {
        width: 8px;
        height: 8px;
        fill: none;
        stroke: currentColor;
        stroke-width: 1.3;
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.14);
        color: var(--text-primary);
    }
`,cx=C.div`
    flex: 1;
    min-width: 12px;
    align-self: stretch;
`,lx=C.button`
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    flex-shrink: 0;
    margin-bottom: 2px;
    border: 1px solid transparent;
    border-radius: 8px;
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;

    &:hover {
        background: rgba(var(--accent-rgb), 0.10);
        border-color: var(--border-color);
        color: var(--text-primary);
    }
`,ux=C.div`
    flex: 1;
    min-width: 28px;
`,dx=C.div`
    display: flex;
    flex-shrink: 0;
`,fx=C.button`
    position: relative;
    display: grid;
    place-items: center;
    width: 34px;
    height: 100%;
    border: 0;
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.12)`:`transparent`};
    color: var(--text-secondary);
    cursor: pointer;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }

    &:disabled {
        opacity: 0.35;
        cursor: default;
    }
`,px=C.button`
    display: grid;
    place-items: center;
    width: 34px;
    height: 100%;
    border: 0;
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.12)`:`transparent`};
    color: ${({$active:e})=>e?`var(--accent-primary)`:`var(--text-secondary)`};
    cursor: pointer;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }

    &:disabled {
        opacity: 0.35;
        cursor: default;
    }
`,mx=C.button`
    display: grid;
    place-items: center;
    width: 46px;
    height: 100%;
    border: 0;
    background: transparent;
    color: var(--text-secondary);
    cursor: pointer;
    transition: background 100ms ease, color 100ms ease;

    svg {
        width: 10px;
        height: 10px;
        fill: none;
        stroke: currentColor;
        stroke-width: 1.2;
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.14);
        color: var(--text-primary);
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: -2px;
    }
`,hx=C(mx)`
    &:hover {
        background: #e81123;
        color: #fff;
    }
`;function gx(){let[e,t]=(0,z.useState)(null),n=(0,z.useRef)(null),r=(0,z.useRef)(void 0);return(0,z.useEffect)(()=>{let e=()=>{window.clearTimeout(r.current),r.current=void 0},i=()=>{e(),n.current=null,t(null)},a=e=>{let t=e.getAttribute(`title`);t!==null&&(e.setAttribute(`data-tooltip`,t),e.removeAttribute(`title`))},o=e=>{a(e),e.querySelectorAll(`[title]`).forEach(a)},s=new MutationObserver(e=>{for(let t of e)t.type===`attributes`?t.target instanceof Element&&a(t.target):t.addedNodes.forEach(e=>{e instanceof Element&&o(e)})});s.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:[`title`],childList:!0}),document.querySelectorAll(`[title]`).forEach(a);let c=e=>e instanceof Element?e.closest(`[data-tooltip]`):null,l=(i,a)=>{let o=i.getAttribute(`data-tooltip`)??``;if(o.length===0)return;let s=i.dataset.shortcut??``;n.current=i;let c=()=>{if(n.current!==i)return;let e=i.getBoundingClientRect();t({text:o,shortcut:s,center:e.left+e.width/2,top:e.top,bottom:e.bottom})};e(),a?c():r.current=window.setTimeout(c,350)},u=e=>{let t=c(e.target);t!==n.current&&(i(),t&&l(t,!1))},d=e=>{let t=n.current;t&&(e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||i())},f=e=>{let t=c(e.target);t&&t!==n.current&&(i(),l(t,!0))},p=()=>i();return window.addEventListener(`pointerover`,u),window.addEventListener(`pointerout`,d),window.addEventListener(`focusin`,f),window.addEventListener(`focusout`,p),window.addEventListener(`pointerdown`,i,!0),window.addEventListener(`blur`,i),window.addEventListener(`scroll`,i,!0),window.addEventListener(`resize`,i),()=>{s.disconnect(),i(),window.removeEventListener(`pointerover`,u),window.removeEventListener(`pointerout`,d),window.removeEventListener(`focusin`,f),window.removeEventListener(`focusout`,p),window.removeEventListener(`pointerdown`,i,!0),window.removeEventListener(`blur`,i),window.removeEventListener(`scroll`,i,!0),window.removeEventListener(`resize`,i)}},[]),e?(0,co.createPortal)((0,W.jsx)(_x,{tooltip:e}),document.body):null}function _x({tooltip:e}){let t=(0,z.useRef)(null),[n,r]=(0,z.useState)(()=>Math.max(8,e.center-120)),[i,a]=(0,z.useState)(()=>e.bottom+6);return(0,z.useLayoutEffect)(()=>{let n=t.current;if(!n)return;let i=n.getBoundingClientRect(),o=Math.max(8,window.innerWidth-i.width-8),s=e.bottom+6;r(Math.max(8,Math.min(e.center-i.width/2,o))),a(s+i.height<=window.innerHeight-8?s:Math.max(8,e.top-i.height-6))},[e]),(0,W.jsxs)(vx,{ref:t,role:`tooltip`,style:{left:n,top:i},children:[(0,W.jsx)(yx,{children:e.text}),e.shortcut&&(0,W.jsx)(bx,{children:e.shortcut})]})}var vx=C.div`
    position: fixed;
    z-index: 5000;
    display: flex;
    align-items: center;
    gap: 10px;
    max-width: min(360px, calc(100vw - 16px));
    padding: 6px 9px;
    border: 1px solid var(--border-color-hover);
    border-radius: var(--radius-sm);
    // The window's own surface colour, so a light or a custom palette keeps its tooltip light, and
    // translucent enough to see the window behind it; the blur keeps the text there unreadable.
    background: rgba(var(--bg-rgb), var(--tooltip-alpha));
    backdrop-filter: var(--tooltip-blur);
    -webkit-backdrop-filter: var(--tooltip-blur);
    box-shadow: var(--shadow-float);
    pointer-events: none;
    ${I}
`,yx=C.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 11px;
    line-height: 1.45;
`,bx=C.kbd`
    flex-shrink: 0;
    padding: 2px 6px;
    border: 1px solid var(--border-color-hover);
    border-radius: 4px;
    background: var(--bg-input);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    white-space: nowrap;
`,xx=[{id:`ui`,label:`interface`,sample:`Yet Another File Manager`,variable:`--font-sans`,fallback:`Inter`},{id:`title`,label:`titles`,sample:`Overview · Settings`,variable:`--font-title`,fallback:`interface`},{id:`names`,label:`file_names`,sample:`holiday-photo.jpg`,variable:`--font-names`,fallback:`interface`},{id:`details`,label:`details_panel`,sample:`Size · Modified · Attributes`,variable:`--font-details`,fallback:`interface`},{id:`path`,label:`address_bar`,sample:`C:\\Users\\me\\Documents`,variable:`--font-path`,fallback:`monospace`},{id:`mono`,label:`monospace`,sample:`const answer = 42;`,variable:`--font-mono`,fallback:`JetBrains Mono`},{id:`preview`,label:`text_preview`,sample:`The quick brown fox jumps over the lazy dog.`,variable:`--font-preview`,fallback:`monospace`}];function Sx(e){return`"${e.replaceAll(`"`,``)}"`}function Cx(e){let t=document.documentElement.style;for(let n of xx){let r=e?.[n.id]?.trim();r?t.setProperty(n.variable,`${Sx(r)}, var(--font-cjk)`):t.removeProperty(n.variable)}}async function wx(){return T.available?(await T.request(`app.fonts`)).fonts??[]:[]}function Tx({deviceName:e,code:t,onAccept:n,onReject:r}){let i=D(),a=(0,z.useRef)(null);return(0,z.useEffect)(()=>{a.current?.focus();let e=e=>{e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[n,r]),(0,co.createPortal)((0,W.jsx)(Ex,{children:(0,W.jsxs)(Dx,{role:`alertdialog`,"aria-modal":`true`,children:[(0,W.jsxs)(Ox,{children:[(0,W.jsx)(ta,{size:15}),i(`pair_for_sharing`)]}),(0,W.jsx)(kx,{children:i(`device_wants_to_pair_with_this_device_for_sharing_folders`,{device:e})}),(0,W.jsx)(Ax,{children:t}),(0,W.jsx)(jx,{children:i(`check_that_the_other_device_shows_the_same_code_before_accepting`)}),(0,W.jsxs)(Mx,{children:[(0,W.jsx)(Nx,{onClick:r,type:`button`,children:i(`reject`)}),(0,W.jsx)(Px,{onClick:n,ref:a,type:`button`,children:i(`accept`)})]})]})}),document.body)}var Ex=C.div`
    position: fixed;
    inset: 0;
    z-index: 4500;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.68);
    backdrop-filter: blur(6px);
    ${I}
`,Dx=C.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(420px, 92vw);
    padding: 18px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-elevated);
    box-shadow: var(--shadow-panel);
    ${L}
`,Ox=C.h2`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;

    svg {
        color: var(--accent-primary);
    }
`,kx=C.p`
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.6;
`,Ax=C.div`
    padding: 10px;
    border: 1px solid rgba(var(--accent-rgb), 0.28);
    border-radius: var(--radius-sm);
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 20px;
    font-weight: 600;
    letter-spacing: 0.16em;
    text-align: center;
`,jx=C.p`
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,Mx=C.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 4px;
`,Nx=C.button`
    padding: 7px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-secondary);
    font: inherit;
    font-size: 12px;
    cursor: pointer;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }
`,Px=C(Nx)`
    border-color: transparent;
    background: var(--accent-primary);
    color: #fff;

    &:hover {
        background: var(--accent-primary);
        color: #fff;
        filter: brightness(1.08);
    }
`,Fx=new Map;function Ix(e,t){let n=[],r=t;for(;r&&r!==e;){let e=r.parentElement;if(!e)return``;n.push(`${r.tagName}:${Array.prototype.indexOf.call(e.children,r)}`),r=e}return n.reverse().join(`/`)}function Lx(e,t){if(t.length===0)return null;let n=e;for(let e of t.split(`/`)){let[t,r]=e.split(`:`),i=n?.children[Number(r)];if(!i||i.tagName!==t)return null;n=i}return n instanceof HTMLElement?n:null}function Rx(e,t,n){if(!(t instanceof HTMLElement)||!e.contains(t))return;let r=Ix(e,t);if(r.length===0)return;let i=Fx.get(n);i||(i=new Map,Fx.set(n,i)),t.scrollTop===0&&t.scrollLeft===0?i.delete(r):i.set(r,{top:t.scrollTop,left:t.scrollLeft})}function zx(e){Fx.delete(e)}function Bx(e,t){let n=Fx.get(t);if(!n||n.size===0)return()=>void 0;let r=new Map(n),i=new Set,a=Date.now()+15e3,o=!1,s=()=>{o=!0;for(let e of i)window.clearTimeout(e);i.clear(),e.removeEventListener(`wheel`,s,!0),e.removeEventListener(`pointerdown`,s,!0),e.removeEventListener(`touchstart`,s,!0),e.removeEventListener(`keydown`,s,!0)},c=()=>{if(o)return;let t=!1;for(let[n,i]of r){let r=Lx(e,n);if(!r){t=!0;continue}let a=Math.max(0,r.scrollHeight-r.clientHeight),o=Math.min(i.top,a);Math.abs(r.scrollTop-o)>1&&(r.scrollTop=o),i.left>0&&(r.scrollLeft=i.left),a<i.top&&(t=!0)}if(t&&Date.now()<a){let e=window.setTimeout(()=>{i.delete(e),c()},250);i.add(e)}};return e.addEventListener(`wheel`,s,{capture:!0,passive:!0}),e.addEventListener(`pointerdown`,s,{capture:!0,passive:!0}),e.addEventListener(`touchstart`,s,{capture:!0,passive:!0}),e.addEventListener(`keydown`,s,!0),c(),s}var Vx=C.button`
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    flex-shrink: 0;
    border: 1px solid transparent;
    border-radius: var(--radius-md);
    background: transparent;
    color: var(--text-secondary);
    cursor: pointer;
    transition: color 130ms ease, border-color 130ms ease, background 130ms ease, transform 130ms ease;

    &:hover:not(:disabled) {
        color: var(--text-primary);
        border-color: var(--border-color-hover);
        background: rgba(var(--accent-rgb), 0.10);
        transform: translateY(-1px);
    }

    &:active:not(:disabled) {
        transform: translateY(0);
    }

    &:disabled {
        opacity: 0.32;
        cursor: default;
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: 1px;
    }
`,Hx=C.span`
    width: 1px;
    height: 20px;
    margin: 0 3px;
    background: var(--border-color);
`,Ux=`modulepreload`,Wx=function(e){return`/`+e},Gx={},Kx=function(e){return e.pathname.endsWith(`.css`)},qx=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},Jx=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Wx(t,n);let r=s(t),i=Kx(r);return qx(Gx,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:Ux,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Yx=(0,z.lazy)(()=>Jx(()=>import(`./OverviewView-C8GB5d_Z.js`).then(e=>e.n).then(e=>({default:e.OverviewView})),__vite__mapDeps([0,1,2,3,4,5,6]))),Xx=(0,z.lazy)(()=>Jx(()=>import(`./SettingsView-uCyUwWrb.js`).then(e=>({default:e.SettingsView})),__vite__mapDeps([7,1,3,4,2,5]))),Zx=(0,z.lazy)(()=>Jx(()=>import(`./GalleryView-Rq81Cbx3.js`).then(e=>e.n).then(e=>({default:e.GalleryView})),__vite__mapDeps([8,1,3,4,2]))),Qx=(0,z.lazy)(()=>Jx(()=>import(`./RecycleView-BLqsdnoC.js`).then(e=>({default:e.RecycleView})),__vite__mapDeps([9,1,3,4,2,5]))),$x=(0,z.lazy)(()=>Jx(()=>import(`./HistoryView-CNdzrRwg.js`).then(e=>({default:e.HistoryView})),__vite__mapDeps([10,1,3,4,2,6]))),eS=0,tS=new Set;function nS(e){tS.add(e),T.send({type:`app.navigate.done`,payload:{path:e}})}var rS=20,iS=[`#4f8cff`,`#a855f7`,`#ec4899`,`#ef4444`,`#f59e0b`,`#22c55e`,`#14b8a6`,`#94a3b8`],aS=[`blue`,`purple`,`pink`,`red`,`orange`,`yellow`,`green`,`teal`];function oS(){return`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}var sS=4e3,cS=2e4,lS=[{value:`0`,label:`auto`},{value:`932`,label:`japanese_cp932`},{value:`936`,label:`simplified_chinese_cp936`},{value:`950`,label:`traditional_chinese_cp950`},{value:`949`,label:`korean_cp949`},{value:`1252`,label:`western_cp1252`},{value:`1250`,label:`central_european_cp1250`},{value:`1251`,label:`cyrillic_cp1251`},{value:`866`,label:`russian_dos_cp866`},{value:`1254`,label:`turkish_cp1254`},{value:`1253`,label:`greek_cp1253`},{value:`1256`,label:`arabic_cp1256`},{value:`1255`,label:`hebrew_cp1255`},{value:`1257`,label:`baltic_cp1257`},{value:`874`,label:`thai_cp874`},{value:`65001`,label:`utf_8`}];function uS(e){return e.history[e.index]??hp(`home`)}function dS(e){return gp(uS(e))??`files`}function fS(e){let t=uS(e);return gp(t)?``:e.listing?.path||t}function pS(e){let t=e.tabs.find(t=>t.id===e.activeId);return e.activePane!==`secondary`||!t?.splitWith||dS(t)!==`files`?e.activeId:e.tabs.find(e=>e.id===t.splitWith)?.id??e.activeId}function mS(e){return{x:Math.max(0,Math.min(e.x,window.innerWidth-320)),y:Math.max(38,Math.min(e.y,window.innerHeight-100))}}function hS(e,t){return{mode:e.view?.mode??t.mode,iconSize:e.view?.iconSize||t.iconSize||je().iconSize,gridSize:e.view?.gridSize||t.gridSize||je().gridSize,sort:e.view?.sort??je().sort,sortDescending:e.view?.sortDescending??je().sortDescending,columns:t.columns??je().columns??[]}}function gS(e=hp(`home`)){return eS+=1,{id:`tab-${eS}`,listing:null,loading:!gp(e),error:null,history:[e],index:0,fresh:!0,view:null}}function _S(e){return e instanceof Error?e.message:String(e)}function vS(e){let t=Ll(e);if(t){if(t.path.length===0)return null;let e=t.path.split(`/`).slice(0,-1).join(`/`);return Rl(t.deviceId,t.shareId,e)}let n=e.replace(/[\\/]+$/,``);if(n.length===0)return null;let r=Math.max(n.lastIndexOf(`\\`),n.lastIndexOf(`/`));return r<0?null:r===2&&n[1]===`:`?`${n.slice(0,2)}\\`:n.slice(0,r)}function yS(e){let t=v(e),n=t.toLowerCase(),r=[`.tar.gz`,`.tar.bz2`,`.tar.xz`].find(e=>n.endsWith(e));if(r)return t.slice(0,-r.length);let i=t.lastIndexOf(`.`);return i>0?t.slice(0,i):t}function bS(e){return y(e)?et(e):void 0}function xS(e,t){let n=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0);return b(e,t.entries.length,`k_1_item_size`,`count_items_size`,{size:h(n)})}function SS(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function CS(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function wS(){let e=D(),[t,r]=(0,z.useState)(()=>[gS()]),[o,c]=(0,z.useState)(()=>t[0].id),[u,d]=(0,z.useState)(()=>new Set([t[0].id])),f=(0,z.useRef)(t[0].id),[m,h]=(0,z.useState)([]),[C,w]=(0,z.useState)([]),[E,O]=(0,z.useState)(null),[k,te]=(0,z.useState)(null),[ne,ie]=(0,z.useState)(null),[j,M]=(0,z.useState)(()=>{let e=Wa(`yafm.split.ratio`,.5);return e>=.2&&e<=.8?e:.5}),[ce,ue]=(0,z.useState)([]),[he,_e]=(0,z.useState)([]),[P,xe]=(0,z.useState)(null),[Se,Ee]=(0,z.useState)(null),[F,Ae]=(0,z.useState)(null),Me=oe(),Ne=at(),[Pe,ze]=(0,z.useState)(null);(0,z.useEffect)(()=>(ct(e=>ze(e)),()=>ct(null)),[]),(0,z.useEffect)(()=>{if(!Pe)return;let t=null,n=!0;return en(Pe.move?`move`:`copy`,e(`copy_conflicts`)).then(e=>{n?t=e:tn(e)},()=>void 0),()=>{n=!1,tn(t)}},[Pe]);let[I,L]=(0,z.useState)(vn),[Be,He]=(0,z.useState)(0),[Ue,We]=(0,z.useState)(0),[Ke,Je]=(0,z.useState)(0),[tt,nt]=(0,z.useState)(vn),[ot,st]=(0,z.useState)(0),[lt,ut]=(0,z.useState)(0),[dt,ft]=(0,z.useState)(0),[mt,gt]=(0,z.useState)(0),_t=(0,z.useRef)(mt);_t.current=mt;let[vt,yt]=(0,z.useState)([]),[bt,xt]=(0,z.useState)(10),[R,St]=(0,z.useState)(null),Ot=re(s(R?.themeMode)),At=(0,z.useMemo)(()=>(R?.favorites??[]).map(e=>i(e.path)),[R?.favorites]),[Mt,Nt]=(0,z.useState)(0),[B,Ft]=(0,z.useState)(()=>an()),[It,Lt]=(0,z.useState)(0),[Rt,zt]=(0,z.useState)(0),[Bt,Ht]=(0,z.useState)(0),[Ut,V]=(0,z.useState)(!0),[Wt,Gt]=(0,z.useState)(()=>{let e=Wa(`yafm.preview.width`,320);return e>=220?e:320}),[Kt,qt]=(0,z.useState)(null),[Jt,Yt]=(0,z.useState)(null),[Xt,Zt]=(0,z.useState)({kind:null,info:null}),[nn,rn]=(0,z.useState)(`primary`),[on,sn]=(0,z.useState)(null),[cn,dn]=(0,z.useState)(null),[hn,gn]=(0,z.useState)(null),[yn,bn]=(0,z.useState)(null),[xn,Sn]=(0,z.useState)(null),[Cn,wn]=(0,z.useState)({primary:0,secondary:0}),[Tn,En]=(0,z.useState)({primary:null,secondary:null}),[On,kn]=(0,z.useState)(null),[An,jn]=(0,z.useState)([]),[Mn,Nn]=(0,z.useState)(!1),[Fn,Rn]=(0,z.useState)(null),zn=(0,z.useRef)(null),[Bn,Vn]=(0,z.useState)(null),[Hn,Un]=(0,z.useState)(``),Wn=(0,z.useRef)([]),Gn=(0,z.useRef)([]),[Kn,qn]=(0,z.useState)([]),[Jn,Yn]=(0,z.useState)([]),[Xn,Zn]=(0,z.useState)(!1),Qn=(0,z.useMemo)(()=>Xn?new Set(Jn.map(e=>e.path)):new Set,[Jn,Xn]),[$n,er]=(0,z.useState)(!1),[tr,nr]=(0,z.useState)([]),[rr,ir]=(0,z.useState)(null),ar=(0,z.useRef)(0),[or,sr]=(0,z.useState)(()=>{let e=Ka(`yafm.tray.position`);return typeof e?.x==`number`&&typeof e?.y==`number`?mS({x:e.x,y:e.y}):mS({x:Math.max(20,window.innerWidth-340),y:110})}),cr=(0,z.useCallback)(()=>{sr(e=>mS(e)),er(!0)},[]),G=t.find(e=>e.id===o)??t[0],K=dS(G),lr=uS(G),q=fS(G),ur=K===`files`?G.listing?.parent??vS(q):null,J=G.splitWith?t.find(e=>e.id===G.splitWith):void 0,dr=K===`files`&&J!==void 0,fr=J?fS(J):``,pr=J?J.listing?.parent??vS(fr):null,mr=dr&&J&&nn===`secondary`?J:G,hr=R?.defaultView??je(),gr=hS(mr,hr);(0,z.useEffect)(()=>{g(R?.accentColor,R?.secondaryColor,Ot)},[R?.accentColor,R?.secondaryColor,Ot]),(0,z.useEffect)(()=>{Cx(R?.fonts)},[R?.fonts]),(0,z.useEffect)(()=>{l(R?.timeFormat,R?.timeFormatPattern),_(R?.relativeTime,R?.relativeTimeWindowMinutes)},[R?.timeFormat,R?.timeFormatPattern,R?.relativeTime,R?.relativeTimeWindowMinutes]),(0,z.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!R?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[R?.backgroundSource]),(0,z.useEffect)(()=>(le(e=>new Promise(t=>{ir({id:++ar.current,prompt:e,resolve:t})})),()=>le(null)),[]),(0,z.useEffect)(()=>{rn(`primary`)},[o]),(0,z.useEffect)(()=>{nt(vn),ut(0),ft(0)},[K]),(0,z.useEffect)(()=>{ut(0)},[tt.query,tt.matchCase,tt.regex]),(0,z.useEffect)(()=>{ut(e=>dt===0?0:Math.min(e,dt-1))},[dt]);let _r=gr.columns.includes(`linkCount`),vr=(0,z.useMemo)(()=>{let e={},t=Ys(R),n={};for(let[e,t]of Object.entries(R?.placeNames??{}))n[i(e)]=t;for(let t of ce)e[i(t.path)]=t;for(let r of t)if(r.kind===`quick`&&r.id!==`quick`)for(let t of r.places??[]){let r=i(t),a=ce.find(e=>i(e.path)===r);e[r]={name:n[r]??a?.name??(v(t)||t),path:t,kind:`folder`,icon:a?.icon??R?.placeIcons?.[t]??null}}return e},[ce,R]),yr=(0,z.useMemo)(()=>({places:vr,useIcons:R?.systemIcons===!1}),[vr,R?.systemIcons]),br=R?.defaultView?.showImages??je().showImages,xr=R?.defaultView?.imageStripHeight??je().imageStripHeight,Sr=K===`home`?(0,W.jsx)(Bi,{size:13}):K===`settings`?(0,W.jsx)(di,{size:13}):K===`recycle`?(0,W.jsx)(bi,{size:13}):K===`gallery`?(0,W.jsx)(Oi,{size:13}):K===`history`?(0,W.jsx)(gi,{size:13}):void 0,Cr=I.open&&I.query.length>0,wr=(0,z.useDeferredValue)(I),Tr=(0,z.useMemo)(()=>Cr&&mr.listing?mr.listing.entries.filter(e=>Dn(e.isDirectory?Ln(yr,e.fullPath,e.name):e.name,wr)).map(e=>e.fullPath):[],[Cr,wr,mr.listing,yr]);(0,z.useEffect)(()=>{He(0)},[I.query,I.matchCase,I.regex,mr.listing?.path]);let Er=Tr.length===0?-1:Math.min(Be,Tr.length-1);(0,z.useEffect)(()=>{d(e=>e.has(o)?e:new Set([o]))},[o]);let Dr=(0,z.useRef)(null),Or=(0,z.useRef)(mr.id);Or.current=mr.id;let kr=mr.id,Ar=uS(mr);(0,z.useEffect)(()=>{let e=Dr.current;if(!e)return;let t=t=>Rx(e,t.target,Or.current);return e.addEventListener(`scroll`,t,!0),()=>e.removeEventListener(`scroll`,t,!0)},[]);let jr=(0,z.useRef)(null);(0,z.useEffect)(()=>{let e=jr.current;jr.current={id:kr,location:Ar},e&&e.id===kr&&e.location!==Ar&&zx(kr)},[kr,Ar]),(0,z.useEffect)(()=>{let e=Dr.current;if(e)return Bx(e,kr)},[kr,Ar]);let Mr=(0,z.useCallback)(()=>{L(e=>({...e,open:!1,query:``})),He(0)},[]),Nr=(0,z.useCallback)(()=>{L(e=>({...e,open:!0})),We(e=>e+1)},[]),Pr=(0,z.useCallback)(()=>{nt(e=>({...e,open:!0})),st(e=>e+1)},[]),Fr=(0,z.useCallback)(()=>{nt(vn),ut(0),ft(0)},[]),Ir=(0,z.useCallback)(e=>{ut(t=>dt===0?0:(Math.min(t,dt-1)+e+dt)%dt)},[dt]),Lr=(0,z.useCallback)(e=>{L(t=>({...t,open:!0,query:t.open?t.query+e:e})),We(e=>e+1)},[]),Rr=(0,z.useCallback)(e=>{He(t=>Tr.length===0?0:(Math.min(t,Tr.length-1)+e+Tr.length)%Tr.length)},[Tr.length]),Y=(0,z.useRef)({tabs:t,activeId:o,activePane:nn});Y.current={tabs:t,activeId:o,activePane:nn};let zr=(0,z.useRef)(R);zr.current=R;let Br=(0,z.useRef)(!1),Vr=(0,z.useRef)([]),X=(0,z.useCallback)((e,t)=>{r(n=>n.map(n=>n.id===e?{...n,...t(n)}:n))},[]),Hr=(0,z.useRef)(new Map),Ur=(0,z.useCallback)(e=>{let t=(Hr.current.get(e)??0)+1;return Hr.current.set(e,t),()=>Hr.current.get(e)===t},[]),Wr=(0,z.useRef)(new Map),Gr=(0,z.useRef)(new Map),Kr=(0,z.useRef)(new Map),qr=(0,z.useCallback)((e,t)=>{let n=Kr.current.get(e);if(!n)return t;let r=!1,i=t.map(e=>e.isEncrypted==null&&n[e.name]===!0?(r=!0,{...e,isEncrypted:!0}):e);return r?i:t},[]),Jr=(0,z.useCallback)(e=>{let t=Wr.current.get(e.path),n=Gr.current.get(e.path),r=qr(e.path,e.entries);return!t&&!n?r===e.entries?e:{...e,entries:r}:{...e,entries:r,folderSizes:{...e.folderSizes,...t},counts:{...e.counts,...n}}},[qr]),Yr=(0,z.useCallback)((e,t)=>{T.available&&t&&e===pS(Y.current)&&T.send({type:`fs.focus`,payload:{path:t}})},[]),Xr=(0,z.useCallback)(async(e,t,n)=>{if(!(t&&Il(t)))try{let r=(await ye(t,_r)).listing;if(!n()||!r)return;X(e,e=>e.loading?{listing:Jr({...r,total:r.entries.length,signature:0}),view:r.view??null}:{})}catch{}},[_r,X,Jr]),Z=(0,z.useCallback)(async(e,t,r=!1)=>{let i=Ur(e);Mr(),Yr(e,t);let a=!r||!Y.current.tabs.find(t=>t.id===e)?.listing,o=!r&&t!==void 0;X(e,e=>{if(!o)return{listing:r?e.listing:null,loading:!0,error:null,fresh:r&&e.fresh};let i=e.history[e.index],a=i!==void 0&&n(i,t);return{listing:null,loading:!0,error:null,fresh:!1,history:a?e.history:[...e.history.slice(0,e.index+1),t],index:a?e.index:e.index+1}});try{a&&Xr(e,t,i);let n=t&&Il(t)?await zl(t):await Xe(t,!0,_r,_t.current,t?bS(t):void 0,e);if(!i())return;X(e,e=>({listing:Jr(n),view:n.view??null,loading:!1,fresh:!1,history:o?e.history.map((t,r)=>r===e.index?n.path:t):e.history,index:e.index})),!r&&!Il(n.path)&&me(n.path).then(()=>Nt(e=>e+1))}catch(n){if(!i())return;let a=Y.current.tabs.find(t=>t.id===e),o=t&&t.length>0?t:a?fS(a):``,s=vS(o),c=_S(n);if(o&&Te(c)){let n=p(o),a=await Le(n,!!et(n));if(a){Qe(n,a),i()&&Z(e,t,r);return}}X(e,e=>({listing:{path:o,parent:s,total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:c,...r?{}:{history:[...e.history.slice(0,e.index+1),o],index:e.index+1}}))}},[Ur,_r,X,Yr,Mr,Xr,Jr]),Zr=(0,z.useRef)(new Set),Qr=(0,z.useCallback)(async e=>{let t=Y.current.tabs.find(t=>t.id===e),r=t?.listing;if(!t||dS(t)!==`files`||!r)return;let i=r.entries.length;if(i<=0||i>=(r.total??0)||$r.current.has(e))return;let a=`${e}|${r.path}|${i}`;if(Zr.current.add(a))try{let t=await Ie(r.path,i,r.view?.sort??`name`,r.view?.sortDescending??!1);X(e,e=>{let a=e.listing;return!a||!n(a.path,r.path)||a.entries.length!==i||a.view?.sort!==r.view?.sort?{}:{listing:{...a,entries:[...a.entries,...qr(a.path,t.entries)],total:t.total}}})}catch{}finally{Zr.current.delete(a)}},[qr,X]),$r=(0,z.useRef)(new Set),Q=(0,z.useCallback)(async e=>{let t=Y.current.tabs.find(t=>t.id===e),r=t?.listing;if(t&&dS(t)===`files`&&r&&!(r.entries.length>=(r.total??0))&&$r.current.add(e))try{let t=[],i=r.entries.length,a=r.total??0;for(;i<a;){let e=await Ie(r.path,i,r.view?.sort??`name`,r.view?.sortDescending??!1,void 0,Math.min(sS,Math.max(a-i,1)));if(e.entries.length===0)break;t.push(qr(r.path,e.entries)),i+=e.entries.length,a=e.total}if(t.length===0)return;X(e,e=>{let i=e.listing;return!i||!n(i.path,r.path)||i.entries.length!==r.entries.length?{}:{listing:{...i,entries:[...i.entries,...t.flat()],total:a}}})}catch{}finally{$r.current.delete(e)}},[qr,X]),[ei,ti]=(0,z.useState)(0),ni=(0,z.useCallback)(async e=>{let t=Y.current.tabs.find(t=>t.id===e)?.listing?.entries.length??0;await Q(e),(Y.current.tabs.find(t=>t.id===e)?.listing?.entries.length??0)>t&&ti(e=>e+1)},[Q]),ri=mr.id,oi=dS(mr),pi=mr.listing?.entries.length??0,mi=mr.listing?.total??0;(0,z.useEffect)(()=>{I.open&&I.query.length!==0&&(oi!==`files`||pi>=mi||Q(ri))},[I.open,I.query,ri,oi,pi,mi,Q]),(0,z.useEffect)(()=>{if(gr.mode!==`grid`||oi!==`files`||pi>=mi||mi>cS||Il(mr.listing?.path??``))return;let e=window.setTimeout(()=>void Q(ri),300);return()=>window.clearTimeout(e)},[gr.mode,ri,oi,pi,mi,Q,mr.listing?.path]);let hi=(0,z.useCallback)((e,t)=>{let n=_p(t);n&&(gp(n)?(Mr(),Ur(e),X(e,e=>({listing:null,loading:!1,error:null,fresh:!1,history:[...e.history.slice(0,e.index+1),n],index:e.index+1}))):Z(e,n))},[Ur,Z,X,Mr]),_i=(0,z.useCallback)(async(e,t,n)=>{if(Mr(),gp(t)){Ur(e),X(e,()=>({index:n,listing:null,loading:!1,error:null}));return}let r=Ur(e);Yr(e,t),X(e,()=>({index:n,listing:null,loading:!0,error:null}));try{Il(t)||Xr(e,t,r);let n=Il(t)?await zl(t):await Xe(t,!0,_r,_t.current,bS(t),e);if(!r())return;X(e,()=>({listing:Jr(n),view:n.view??null,loading:!1}))}catch(i){if(!r())return;let a=_S(i);if(Te(a)){let i=p(t),a=await Le(i,!!et(i));if(a){Qe(i,a),r()&&_i(e,t,n);return}}X(e,()=>({listing:{path:t,parent:vS(t),total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:_S(i)}))}},[Ur,_r,X,Yr,Mr,Xr,Jr]),vi=(0,z.useCallback)((e,t=!0,n=!0)=>{let{tabs:i,activeId:a}=Y.current,o=(n?i.find(e=>e.id===a&&!e.hidden):void 0)?.group,s={...gS(e??hp(`home`)),group:o};return r(e=>{if(!o||!e.some(e=>e.group===o))return[...e,s];let t=e.reduce((e,t,n)=>t.group===o?n:e,-1),n=[...e];return n.splice(t+1,0,s),n}),t&&c(s.id),e&&!gp(e)&&Z(s.id,e),s.id},[Z]),yi=(0,z.useCallback)(e=>{for(let t of Y.current.tabs)dS(t)===`files`&&n(fS(t),e)&&Z(t.id,e,!0)},[Z]),xi=(0,z.useCallback)((e,t)=>{let r=v(t);for(let i of Y.current.tabs)i.listing?.entries.some(t=>n(t.fullPath,e))&&X(i.id,i=>{let a=i.listing;if(!a)return{};let o=a.entries.map(i=>n(i.fullPath,e)?{...i,name:r,fullPath:t}:i);return{listing:{...a,entries:o,signature:a.signature+1}}})},[X]),Ci=(0,z.useRef)([]);(0,z.useEffect)(()=>{let e=new Set;for(let n of t){let t=n.listing?.path??n.history[n.index]??``;t&&y(t)&&e.add(i(p(t)))}let n=Ci.current.filter(t=>!e.has(t));Ci.current=[...e],n.length>0&&N(n)},[t]);let wi=(0,z.useCallback)((e,t=!1)=>{t?vi(hp(e)):hi(Y.current.activeId,hp(e))},[vi,hi]),Ti=(0,z.useCallback)(()=>{let e=zn.current;if(!e)return;let t=e.querySelector(`[data-sidebar-active="true"]`),n=e.querySelector(`button:not([disabled])`);(t??n)?.focus()},[]),Ei=(0,z.useCallback)(e=>{let{tabs:t,activeId:n}=Y.current,i=new Set(e);for(let e of t)i.has(e.id)&&e.splitWith&&i.add(e.splitWith);let a=t.filter(e=>i.has(e.id));if(a.length===0)return;let o=!1;for(let e of a)e.hidden||(o=!0,Gn.current.push(uS(e)),Gn.current.length>rS&&Gn.current.shift());o&&qn([...Gn.current]);let s=t.filter(e=>!i.has(e.id));if(s.length===0){let e=gS();r([e]),c(e.id);return}let l=Math.max(t.findIndex(t=>t.id===e[0]),0);r(s),i.has(n)&&c(s[Math.min(l,s.length-1)].id)},[]),Di=(0,z.useCallback)(e=>Ei([e]),[Ei]),ki=(0,z.useCallback)(()=>{let e=Gn.current.pop();if(!e)return;qn([...Gn.current]);let t={...gS(e),fresh:!1};r(e=>[...e,t]),c(t.id),dS(t)===`files`&&Z(t.id,fS(t))},[Z]),Ai=(0,z.useCallback)(e=>{let t=Gn.current,n=t[e];if(!n)return;t.splice(e,1),qn([...t]);let i={...gS(n),fresh:!1};r(e=>[...e,i]),c(i.id),dS(i)===`files`&&Z(i.id,fS(i))},[Z]),Mi=(0,z.useCallback)(e=>{let t=Y.current.tabs.find(t=>t.id===e);if(!t)return;let n={...gS(uS(t)),history:[...t.history],index:t.index,fresh:!1,view:t.view,pinned:t.pinned,group:t.group};r(t=>{let r=t.findIndex(t=>t.id===e);return r<0?[...t,n]:[...t.slice(0,r+1),n,...t.slice(r+1)]}),c(n.id),dS(n)===`files`&&Z(n.id,fS(n),!0)},[Z]),Ni=(e,t)=>{if(t.ctrlKey||t.metaKey)d(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n.size===0&&n.add(e),n}),f.current=e;else{if(t.shiftKey&&f.current){let t=Y.current.tabs.filter(e=>!e.hidden).map(e=>e.id),n=t.indexOf(f.current),r=t.indexOf(e);if(n>=0&&r>=0){d(new Set(t.slice(Math.min(n,r),Math.max(n,r)+1))),c(e);return}}d(new Set([e])),f.current=e,c(e)}},Pi=(0,z.useCallback)((e,t)=>{r(n=>{let r=new Set(e),i=n.map(e=>r.has(e.id)?{...e,pinned:t,group:t?void 0:e.group}:e);if(!t)return i;let a=i.filter(e=>r.has(e.id));if(a.length===0)return n;let o=i.filter(e=>!r.has(e.id)),s=o.reduce((e,t,n)=>t.pinned?n:e,-1);return[...o.slice(0,s+1),...a,...o.slice(s+1)]})},[]),Fi=(t,n)=>{let r={id:oS(),name:t.trim()||e(`group`),color:n??iS[m.length%iS.length],collapsed:!1};return h(e=>[...e,r]),r},Ii=(e,t)=>{r(n=>{let r=new Set(e),i=n.filter(e=>r.has(e.id));if(i.length===0)return n;let a=n.filter(e=>!r.has(e.id)),o=i.map(e=>({...e,group:t??void 0,pinned:!t&&e.pinned})),s=n.findIndex(e=>r.has(e.id)),c=n.slice(0,s).filter(e=>!r.has(e.id)).length,l=t?a.reduce((e,n,r)=>n.group===t?r:e,-1):-1,u=l>=0?l+1:c;return[...a.slice(0,u),...o,...a.slice(u)]})},Li=(e,t)=>h(n=>n.map(n=>n.id===e?{...n,name:t.trim()||n.name}:n)),Ri=(e,t)=>h(n=>n.map(n=>n.id===e?{...n,color:t}:n)),zi=e=>{h(t=>t.map(t=>t.id===e?{...t,collapsed:!t.collapsed}:t))},Hi=e=>{h(t=>t.filter(t=>t.id!==e)),r(t=>t.map(t=>t.group===e?{...t,group:void 0}:t))},Ui=e=>{let t=Y.current.tabs.filter(t=>t.group===e);h(t=>t.filter(t=>t.id!==e)),t.length>0&&Ei(t.map(e=>e.id))},Wi=e=>{let t=m.find(t=>t.id===e);if(!t)return;let n=Y.current.tabs.filter(t=>t.group===e&&!t.hidden);if(n.length===0)return;let i={id:oS(),name:t.name,color:t.color,collapsed:!1},a=n.map(e=>({...gS(uS(e)),history:[...e.history],index:e.index,fresh:!1,view:e.view,group:i.id}));h(e=>[...e,i]),r(t=>{let n=t.reduce((t,n,r)=>n.group===e?r:t,-1),r=[...t];return r.splice(n+1,0,...a),r}),c(a[0].id);for(let e of a)dS(e)===`files`&&Z(e.id,fS(e),!0)},Gi=e=>{let t=m.find(t=>t.id===e);if(!t)return;let n=Y.current.tabs.filter(t=>t.group===e&&!t.hidden);n.length!==0&&(w(e=>[...e,{name:t.name,color:t.color,tabs:n.map(uS)}]),h(t=>t.filter(t=>t.id!==e)),Ei(n.map(e=>e.id)))},Ki=e=>{let t=C[e];if(!t)return;let n={id:oS(),name:t.name,color:t.color,collapsed:!1},i=t.tabs.map(e=>({...gS(e),fresh:!1,group:n.id}));if(i.length!==0){h(e=>[...e,n]),r(e=>[...e,...i]),w(t=>t.filter((t,n)=>n!==e)),c(i[0].id);for(let e of i){if(dS(e)!==`files`)continue;let t=fS(e);Z(e.id,t,!0),gp(t)||me(t).then(()=>Nt(e=>e+1))}}},qi=(e,t)=>{if(!C[e]||t.length===0)return;let n=new Set(t),r=Y.current.tabs.filter(e=>n.has(e.id)&&!e.hidden).map(uS);r.length!==0&&(w(t=>t.map((t,n)=>n===e?{...t,tabs:[...t.tabs,...r]}:t)),Ei(t))},Ji=e=>{let t={...gS(),group:e};r(n=>{let r=n.reduce((t,n,r)=>n.group===e?r:t,-1),i=[...n];return i.splice(r+1,0,t),i}),h(t=>t.map(t=>t.id===e?{...t,collapsed:!1}:t)),c(t.id)},Yi=(e,t,n=!1)=>{r(r=>{let i=r.filter(t=>t.group===e),a=r.find(e=>e.id===t);if(i.length===0||!a||a.group===e)return r;let o=r.filter(t=>t.group!==e),s=o.findIndex(e=>e.id===t);if(s<0)return r;let c=n?s+1:s;return[...o.slice(0,c),...i,...o.slice(c)]})},Xi=(e,t)=>{r(n=>{let r=n.find(t=>t.id===e);if(!r)return n;let i=t===void 0?r:{...r,group:t??void 0};return[...n.filter(t=>t.id!==e),i]})},Zi=e=>{r(t=>{let n=t.filter(t=>t.group===e);return n.length===0?t:[...t.filter(t=>t.group!==e),...n]})},Qi=(e,t)=>{let n=k;te(null),n&&(n.kind===`rename-group`?Li(n.group,e):Ii(n.tabs,Fi(e,t).id))},$i=n=>{let r=t.filter(e=>!e.hidden),i=r.find(e=>e.id===n);if(!i)return[];let a=r.filter(e=>u.has(e.id)).map(e=>e.id),o=a.includes(n)&&a.length>1?a:[n],s=o.length>1,c=o.every(e=>r.find(t=>t.id===e)?.pinned),l=o.filter(e=>r.find(t=>t.id===e)?.group),d=[{label:e(`new_group`),icon:(0,W.jsx)(si,{size:14}),onSelect:()=>te({kind:`new-group`,tabs:o})},...m.map(e=>({label:e.name,icon:(0,W.jsx)(DS,{style:{background:e.color}}),checked:o.every(t=>r.find(e=>e.id===t)?.group===e.id),onSelect:()=>Ii(o,e.id)}))];l.length>0&&d.push({label:e(`remove_from_group`),icon:(0,W.jsx)(Si,{size:14}),separatorBefore:!0,onSelect:()=>Ii(o,null)}),C.forEach((t,n)=>{d.push({label:`${t.name} (${t.tabs.length})`,icon:(0,W.jsx)(OS,{$color:t.color}),onSelect:()=>qi(n,o),...n===0?{group:e(`saved_groups`)}:{}})});let f=[];return s||f.push({label:e(`duplicate`),icon:(0,W.jsx)(sa,{size:14}),onSelect:()=>Mi(i.id)}),f.push({label:s?`${e(c?`unpin_tabs`:`pin_tabs`)} (${o.length})`:i.pinned?e(`unpin_tab`):e(`pin_tab`),icon:(0,W.jsx)(fi,{size:14}),onSelect:()=>Pi(o,!c)}),f.push({label:e(`group`),icon:(0,W.jsx)(na,{size:16}),children:d,onSelect:()=>void 0}),f.push({label:s?`${e(`close_tabs`)} (${o.length})`:e(`close_tab`),icon:(0,W.jsx)(Si,{size:14}),separatorBefore:!0,danger:!0,onSelect:()=>{for(let e of o)Di(e)}}),f},ea=(e,t,n)=>{u.has(e)||(d(new Set([e])),f.current=e),O({x:t,y:n,tab:e})},ta=t=>{let n=m.find(e=>e.id===t);return n?[{label:e(`new_tab_in_group`),icon:(0,W.jsx)(si,{size:14}),onSelect:()=>Ji(n.id)},{label:e(`duplicate_group`),icon:(0,W.jsx)(sa,{size:14}),onSelect:()=>Wi(n.id)},{label:e(`save_group`),icon:(0,W.jsx)(ji,{size:14}),onSelect:()=>Gi(n.id)},{label:e(`rename_group`),icon:(0,W.jsx)(Vi,{size:14}),separatorBefore:!0,onSelect:()=>te({kind:`rename-group`,group:n.id,value:n.name})},{label:n.collapsed?e(`expand_group`):e(`collapse_group`),icon:(0,W.jsx)(ui,{size:12}),onSelect:()=>zi(n.id)},{label:e(`color`),icon:(0,W.jsx)(ga,{size:16}),children:iS.map((t,r)=>({label:e(aS[r]),icon:(0,W.jsx)(DS,{style:{background:t}}),checked:n.color===t,onSelect:()=>Ri(n.id,t)})),onSelect:()=>void 0},{label:e(`ungroup`),icon:(0,W.jsx)(Si,{size:14}),separatorBefore:!0,onSelect:()=>Hi(n.id)},{label:e(`delete_group`),icon:(0,W.jsx)(bi,{size:14}),danger:!0,onSelect:()=>Ui(n.id)}]:[]},ia=(0,z.useCallback)((e,t=!1)=>{t?vi(e):hi(pS(Y.current),e??hp(`home`))},[hi,vi]),aa=(0,z.useCallback)(e=>{let{tabs:t,activeId:n}=Y.current,r=t.filter(e=>!e.hidden);if(r.length<2)return;let i=(Math.max(r.findIndex(e=>e.id===n),0)+e+r.length)%r.length;c(r[i].id)},[]),oa=(0,z.useCallback)(()=>{let{tabs:e,activeId:t}=Y.current,n=e.find(e=>e.id===t);if(!n||dS(n)!==`files`)return;let i=n.splitWith?e.find(e=>e.id===n.splitWith):void 0;if(i){r(e=>e.filter(e=>e.id!==i.id)),X(t,()=>({splitWith:void 0})),rn(`primary`);return}let a=fS(n),o={...gS(a),hidden:!0};r(e=>[...e,o]),X(t,()=>({splitWith:o.id})),Z(o.id,a),rn(`primary`)},[Z,X]),ca=(0,z.useCallback)(e=>{Gt(e),Ga(`yafm.preview.width`,e)},[]),la=(0,z.useCallback)((e,t,n)=>Zt(r=>r.kind===e&&r.info?.path===t?.path&&r.info?.modified===t?.modified&&r.info?.name===t?.name&&r.note===n?r:{kind:e,info:t,note:n}),[]),ua=(0,z.useCallback)((e,t)=>la(`gallery`,e,t),[la]),da=(0,z.useCallback)((e,t)=>la(`recycle`,e,t),[la]),fa=dr?nn===`secondary`?Jt??Kt:Kt??Jt:Kt,pa=dr&&nn===`secondary`?Cn.secondary:Cn.primary,_a=K===`files`?fa:Xt.kind===K?Xt.info:null,va=K===`files`?pa>1?b(e,pa,`k_1_item_selected`,`count_items_selected`):void 0:Xt.kind===K?Xt.note:void 0,ya=(0,z.useMemo)(()=>K===`files`&&G.listing?xS(e,G.listing):Hn,[K,G.listing,e,Hn]),ba=K===`files`?G.listing?.git??null:null,xa=(0,z.useRef)(null),Sa=e=>{e.preventDefault();let t=xa.current?.getBoundingClientRect();if(!t)return;let n=Math.max(t.width-7,1),r=e=>{let r=Math.min(Math.max((e.clientX-t.left)/n,.2),.8);M(r),Ga(`yafm.split.ratio`,r)},i=()=>{window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i)};window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i)},Ca=(e,t,n)=>{t&&sn({x:e.clientX,y:e.clientY,directory:t,refresh:n})},wa=(0,z.useCallback)((e,t)=>{wn(n=>n[e]===t?n:{...n,[e]:t})},[]),Ta=(0,z.useCallback)(e=>wa(`primary`,e),[wa]),Ea=(0,z.useCallback)(e=>wa(`secondary`,e),[wa]),Da=(e,t)=>{Cn[e]!==0&&En(n=>({...n,[e]:{token:(n[e]?.token??0)+1,x:t.clientX,y:t.clientY}}))},Oa=async(e,t=!1)=>{let n=on;if(sn(null),!n)return;let r=e===null?await Ct(n.directory,t):await Et(n.directory,e);if(!r.ok||r.path===null)return;let i=r.path;Mr(),kn(e=>({directory:n.directory,path:i,token:(e?.token??0)+1})),n.refresh()},ka=(0,z.useCallback)(()=>{let{tabs:e}=Y.current,t=e.find(e=>e.id===pS(Y.current));t&&t.index>0&&_i(t.id,t.history[t.index-1],t.index-1)},[_i]),Aa=(0,z.useCallback)(()=>{let{tabs:e}=Y.current,t=e.find(e=>e.id===pS(Y.current));t&&t.index<t.history.length-1&&_i(t.id,t.history[t.index+1],t.index+1)},[_i]),ja=(0,z.useCallback)(()=>{let{tabs:e}=Y.current,t=e.find(e=>e.id===pS(Y.current));t&&dS(t)===`files`&&t.listing?.parent&&ia(t.listing.parent)},[ia]),Ma=(0,z.useRef)(null),Na=(0,z.useCallback)(()=>{for(let e of Y.current.tabs)e.listing&&Z(e.id,e.listing.path,!0)},[Z]),Pa=(0,z.useCallback)(e=>{e.length!==0&&(nr(t=>{let n=new Set(t.map(e=>e.path)),r=e.filter(e=>!n.has(e.path)&&(n.add(e.path),!0));return r.length>0?[...t,...r]:t}),cr())},[cr]),Fa=(0,z.useCallback)(async e=>{let t=await ht(e);t.length!==0&&Pa(t.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory})))},[Pa]),Ia=(0,z.useCallback)(e=>{let t=new Set(e);nr(e=>e.filter(e=>!t.has(e.path)))},[]),La=(0,z.useCallback)(async e=>{let t=zr.current;if(!t)return;let n=await ht(e);if(n.length===0)return;let r=new Set((t.favorites??[]).map(e=>i(e.path))),a=n.filter(e=>!r.has(i(e.path))).map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}));if(a.length===0)return;let o={...t,favorites:[...t.favorites??[],...a]};St(o),await qe(o),Lt(e=>e+1)},[]),Ra=(0,z.useCallback)(async e=>{let t=zr.current;if(!t)return;let n=new Set(e.map(i)),r=(t.favorites??[]).filter(e=>!n.has(i(e.path)));if(r.length===(t.favorites??[]).length)return;let a={...t,favorites:r};St(a),await qe(a),Lt(e=>e+1)},[]),za=(0,z.useCallback)(()=>nr([]),[]),Ba=(0,z.useRef)(-1),Va=(0,z.useCallback)(e=>{Yn(e.entries.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}))),Zn(e.move),e.entries.length>0&&cr()},[cr]),Ha=(0,z.useCallback)(async()=>{if(T.available)try{let e=await Tt();Ba.current=e.sequence,Va(e)}catch{}},[Va]),Ua=(0,z.useCallback)(async e=>{e.length!==0&&await Dt(e,!1)&&await Ha()},[Ha]),Ja=(0,z.useRef)(tr);Ja.current=tr;let Xa=(0,z.useRef)($n);Xa.current=$n;let Za=(0,z.useRef)(!1);(0,z.useEffect)(()=>{let e=R?.trayAutoShow??Ve().trayAutoShow,t=t=>{e&&el(t)&&(Xa.current||(Za.current=!0),cr())},n=e=>t(e.dataTransfer),r=e=>t(e.dataTransfer),i=()=>{Za.current&&window.setTimeout(()=>{Za.current&&Ja.current.length===0&&er(!1),Za.current=!1},300)},a=()=>i(),o=()=>i(),s=e=>{e.relatedTarget===null&&i()};return window.addEventListener(`dragstart`,n),window.addEventListener(`dragenter`,r),window.addEventListener(`drop`,a),window.addEventListener(`dragend`,o),document.addEventListener(`dragleave`,s),()=>{window.removeEventListener(`dragstart`,n),window.removeEventListener(`dragenter`,r),window.removeEventListener(`drop`,a),window.removeEventListener(`dragend`,o),document.removeEventListener(`dragleave`,s)}},[cr,R?.trayAutoShow]),(0,z.useEffect)(()=>{let e=()=>sr(e=>mS(e));return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]);let Qa=(0,z.useCallback)(async()=>{let e=Ja.current;if(e.length>0){let t=await ht(e.map(e=>e.path)),n=new Set(t.filter(e=>e.exists).map(e=>e.path));nr(e=>e.filter(e=>n.has(e.path)))}await Ha()},[Ha]),$a=(0,z.useCallback)(()=>{Qa(),Ht(e=>e+1),Na()},[Qa,Na]),eo=(0,z.useCallback)(e=>{let t=mS(e);sr(t),qa(`yafm.tray.position`,t)},[]),to=(0,z.useCallback)(()=>{Za.current=!1,$n?er(!1):cr()},[cr,$n]),no=(0,z.useCallback)(async(t,n,r)=>{let i=await it(t,n,r);i.cancelled||(i.ok?(r&&Ia(t),Ht(e=>e+1),Na(),Ha()):ke(i.error??e(`the_files_could_not_be_transferred`)))},[Na,Ha,Ia]);(0,z.useEffect)(()=>{if(!T.available)return;let e=!1,t=!1,n=!1,r=async()=>{if(e)t=!0;else{e=!0;try{let e=await Qt(),t=n&&e.some(e=>{let t=Wn.current.find(t=>t.id===e.id);return!t||t.state!==e.state});Wn.current=e,jn(e),t&&Nn(!0),n=!0}catch{}finally{e=!1,t&&(t=!1,r())}}};return r(),T.on(e=>{e.type===`app.tasks.changed`&&r()})},[]);let ro=(0,z.useCallback)(()=>{$t().then(()=>Qt().then(e=>{Wn.current=e,jn(e)},()=>void 0))},[]);(0,z.useEffect)(()=>{if(!T.available)return;let e=!0,t=async()=>{if(document.hasFocus())try{let t=await Tt();if(!e||t.sequence===Ba.current)return;Ba.current=t.sequence,Va(t)}catch{}},n=()=>void t(),r=window.setInterval(()=>void t(),1500);return window.addEventListener(`focus`,n),t(),()=>{e=!1,window.clearInterval(r),window.removeEventListener(`focus`,n)}},[Va]);let io=(0,z.useCallback)(async e=>{let t=e?await rt():await Pt();t.ok?(Ht(e=>e+1),Na()):t.error&&!t.error.startsWith(`Nothing to`)&&ke(t.error)},[Na]),ao=(0,z.useRef)(_r);(0,z.useEffect)(()=>{ao.current!==_r&&(ao.current=_r,Na())},[_r,Na]);let oo=(0,z.useCallback)((e,t)=>{let{tabs:n}=Y.current,r=n.find(t=>t.id===e);if(!r||dS(r)!==`files`)return;let i=fS(r),a=zr.current?.defaultView??je(),o={mode:r.view?.mode??a.mode,iconSize:r.view?.iconSize||a.iconSize||je().iconSize,gridSize:r.view?.gridSize||a.gridSize||je().gridSize,sort:r.view?.sort??je().sort,sortDescending:r.view?.sortDescending??je().sortDescending,...t};X(e,()=>({view:o})),Ma.current!==null&&window.clearTimeout(Ma.current),Ma.current=window.setTimeout(()=>{Ma.current=null,be(i,o)},250)},[X]),so=(0,z.useCallback)(e=>{oo(pS(Y.current),e)},[oo]),co=(0,z.useCallback)(e=>{let t=zr.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??je(),columns:e}};St(n),qe(n)},[]),lo=(0,z.useCallback)(e=>{let t=zr.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??je(),showImages:e}};St(n),qe(n)},[]),fo=(0,z.useCallback)(e=>{let t=zr.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??je(),imageStripHeight:e}};St(n),qe(n)},[]),po=(0,z.useCallback)((e,t,n,r)=>{let i=Y.current.tabs.find(t=>t.id===e);if(!i||dS(i)!==`files`||!i.listing)return;let a=fS(i),o=r?{...i.listing.tagColors,...r}:i.listing.tagColors,s=[...new Set([...i.listing.allTags,...n,...Object.keys(o)])].sort((e,t)=>e.localeCompare(t));X(e,e=>e.listing?{listing:{...e.listing,tags:{...e.listing.tags,[t]:n},tagColors:o,allTags:s}}:e),pe(a,t,n,r)},[X]),mo=(0,z.useCallback)((e,t)=>{let n=Y.current.tabs.find(t=>t.id===e);if(!n)return;let r=hS(n,zr.current?.defaultView??je());oo(e,{sort:t,sortDescending:r.sort===t&&!r.sortDescending}),Z(e,fS(n),!0)},[oo,Z]),ho=(0,z.useCallback)((e,t,n=!1,i)=>{r(r=>{let a=r.findIndex(t=>t.id===e);if(a<0||e===t)return r;let o=i===void 0?r[a]:{...r[a],group:i??void 0},s=r.filter((e,t)=>t!==a),c=s.findIndex(e=>e.id===t);return c<0?r:(s.splice(n?c+1:c,0,o),s)})},[]),go=(0,z.useCallback)(()=>{se().then(ue,()=>ue([]))},[]),_o=(0,z.useCallback)(e=>{w(e.savedTabGroups??[]);let t=(e.openTabs??[]).map(_p).filter(e=>e!==null);if(t.length===0)return!1;let n=new Set(e.pinnedTabs??[]),i=t.map((t,r)=>e.restoreTabs||n.has(r));if(!i.some(Boolean))return!1;let a=t.map((e,t)=>t).filter(e=>i[e]),o=a.map(e=>({...gS(t[e]),fresh:!1,pinned:n.has(e)})),s=new Map(a.map((e,t)=>[e,t])),l=[];for(let t of e.tabGroups??[]){let e=t.tabs.map(e=>s.get(e)).filter(e=>e!==void 0&&!o[e].pinned);if(e.length!==0){l.push({id:t.id,name:t.name,color:t.color,collapsed:t.collapsed});for(let n of e)o[n]={...o[n],group:t.id}}}r(o),h(l);let u=Math.min(Math.max(s.get(e.activeTab??0)??0,0),o.length-1),d=o[u].group;if(d&&l.some(e=>e.id===d&&e.collapsed)){let e=o.findIndex(e=>!e.group||!l.some(t=>t.id===e.group&&t.collapsed));e>=0&&(u=e)}c(o[u].id);let f=o[u];return(dS(f)===`files`?Z(f.id,fS(f),!0):Promise.resolve()).then(()=>{for(let e of o)e!==f&&dS(e)===`files`&&Z(e.id,fS(e),!0)}),!0},[Z]),vo=(0,z.useCallback)(e=>{let t=Vr.current;if(Vr.current=[],t.length===0)return;let n=t.filter(e=>!tS.has(e));for(let e of t)n.includes(e)||nS(e);if(n.length===0)return;let{tabs:r}=Y.current;if(!e&&r.length===1&&r[0].fresh){hi(r[0].id,n[0]),nS(n[0]);for(let e of n.slice(1))vi(e,!0,!1),nS(e);return}let i=n.map(e=>{let t=vi(e,!0,!1);return nS(e),t}).at(-1);i&&setTimeout(()=>c(i),0)},[vi,hi]),yo=(0,z.useCallback)(()=>{ve().then(e=>{St(e),xt(e.recentLimit);let t=ln(e.shortcuts);Ft(t),fn(un(t,`openInNewTab`)),Lt(e=>e+1),Br.current||(Br.current=!0,vo(_o(e)))},()=>{xt(10),Br.current=!0,vo(!1)})},[vo,_o]),bo=(0,z.useCallback)(()=>{Fe().then(yt,()=>yt([]))},[]),xo=(0,z.useCallback)(()=>{de().then(_e,()=>_e([]))},[]),So=t.filter(e=>!e.hidden),wo=So.map(uS),To=Math.max(So.findIndex(e=>e.id===o),0),Do=So.map((e,t)=>e.pinned?t:-1).filter(e=>e>=0),Oo=m.map(e=>({id:e.id,name:e.name,color:e.color,collapsed:e.collapsed,tabs:So.map((t,n)=>t.group===e.id?n:-1).filter(e=>e>=0)})).filter(e=>e.tabs.length>0),ko=JSON.stringify([wo,To,Do,Oo,C]);(0,z.useEffect)(()=>{if(!R)return;let e=(R.pinnedTabs?.length??0)>0||(R.tabGroups?.length??0)>0||(R.savedTabGroups?.length??0)>0;if(!R.restoreTabs&&!e&&Do.length===0&&Oo.length===0&&C.length===0)return;let t=setTimeout(()=>void Oe(wo,To,Do,Oo,C),700);return()=>clearTimeout(t)},[ko,R?.restoreTabs]),(0,z.useEffect)(()=>{let{tabs:e,activeId:t}=Y.current,n=e.find(e=>e.id===t);n&&n.fresh&&dS(n)===`files`&&Z(n.id,fS(n),!0),go(),yo(),xo(),ae().then(xe,()=>xe(null))},[Z,go,yo,xo]),(0,z.useEffect)(()=>{if(A().then(Ee,()=>Ee(null)),T.available)return Vt(`update.checked`,()=>{A().then(Ee,()=>Ee(null))})},[]),(0,z.useEffect)(()=>{if(!T.available)return;let t=Vt(`share.pair.request`,e=>{e.requestId&&e.code&&ie({requestId:e.requestId,deviceName:e.deviceName??``,code:e.code})}),n=Vt(`share.pair.code`,t=>{t.code&&ke(e(`pairing_code_code`,{code:t.code}))}),r=Vt(`share.pair.result`,t=>{t.ok===!1&&ke(t.error??e(`pairing_failed`))});return()=>{t(),n(),r()}},[e]),(0,z.useEffect)(()=>{let e=setInterval(xo,3e4);return()=>clearInterval(e)},[xo]),(0,z.useEffect)(()=>{K===`home`&&(bo(),xo())},[K,G.id,bo,xo]),(0,z.useEffect)(()=>{if(T.available)return Vt(`fs.archive.encrypted`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;Ce(t).then(e=>{Object.keys(e).length!==0&&(CS(Kr.current,t,e),r(n=>n.some(e=>e.listing?.path===t)?n.map(n=>{if(n.listing?.path!==t)return n;let r=!1,i=n.listing.entries.map(t=>t.isEncrypted||e[t.name]!==!0?t:(r=!0,{...t,isEncrypted:!0}));return r?{...n,listing:{...n.listing,entries:i}}:n}):n))},()=>void 0)})},[]),(0,z.useEffect)(()=>{if(!T.available)return;let e=T.on(e=>{e.type===`app.resume`&&window.setTimeout(()=>T.send({type:`app.ready`}),200)});return T.send({type:`app.ready`}),e},[]),(0,z.useEffect)(()=>{if(T.available)return Vt(`app.navigate`,e=>{if(typeof e?.path!=`string`)return;let t=e.path,{tabs:n}=Y.current,r=e.startup===!0;r&&tS.has(t)?nS(t):r&&!Br.current?Vr.current.includes(t)||Vr.current.push(t):(r&&n.length===1&&n[0].fresh?hi(n[0].id,t):gp(t)?hi(pS(Y.current),t):vi(t,!0,!1),r&&nS(t))})},[hi,vi]),(0,z.useEffect)(()=>{if(T.available)return Vt(`fs.measure`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;Ge(t).then(({sizes:e,counts:n})=>{Object.keys(e).length>0&&(SS(Wr.current,t,e),r(n=>n.some(e=>e.listing?.path===t)?n.map(n=>n.listing?.path===t?{...n,listing:{...n.listing,folderSizes:{...n.listing.folderSizes,...e}}}:n):n)),Object.keys(n).length>0&&(SS(Gr.current,t,n),r(e=>e.some(e=>e.listing?.path===t)?e.map(e=>e.listing?.path===t?{...e,listing:{...e.listing,counts:{...e.listing.counts,...n}}}:e):e))},()=>void 0)})},[]),(0,z.useEffect)(()=>{let e=e=>{if(_n(e.target))return;if(e.key===`BrowserBack`){e.preventDefault(),ka();return}if(e.key===`BrowserForward`){e.preventDefault(),Aa();return}if(e.key===`Escape`&&I.open){e.preventDefault(),Mr();return}let t=mn(e);if(H(B,`closeTab`,t)&&(e.preventDefault(),Di(pS(Y.current))),H(B,`newTab`,t)&&(e.preventDefault(),vi()),H(B,`reopenTab`,t)&&(e.preventDefault(),ki()),H(B,`goBack`,t)&&(e.preventDefault(),ka()),H(B,`goForward`,t)&&(e.preventDefault(),Aa()),H(B,`goUp`,t)&&(e.preventDefault(),ja()),H(B,`find`,t)&&(e.preventDefault(),K===`files`?Nr():Pr()),H(B,`location`,t)&&(e.preventDefault(),zt(e=>e+1)),H(B,`home`,t)){e.preventDefault();let t=ce.find(e=>e.kind===`home`)?.path;t&&ia(t)}H(B,`iconsView`,t)&&(e.preventDefault(),K===`files`&&so({mode:`grid`})),H(B,`detailsView`,t)&&(e.preventDefault(),K===`files`&&so({mode:`list`})),H(B,`nextTab`,t)&&(e.preventDefault(),aa(1)),H(B,`previousTab`,t)&&(e.preventDefault(),aa(-1)),H(B,`hidden`,t)&&(e.preventDefault(),fe().then(()=>{Ht(e=>e+1),Na()})),H(B,`undo`,t)&&(e.preventDefault(),io(!0)),H(B,`redo`,t)&&(e.preventDefault(),io(!1)),H(B,`statusCenter`,t)&&(e.preventDefault(),Rn(null),Nn(e=>!e)),H(B,`historyPanel`,t)&&(e.preventDefault(),Nn(!1),Rn(e=>e===`history`?null:`history`)),H(B,`sharePanel`,t)&&(e.preventDefault(),Nn(!1),Rn(e=>e===`share`?null:`share`)),H(B,`closedTabsPanel`,t)&&(e.preventDefault(),Nn(!1),Rn(e=>e===`closedTabs`?null:`closedTabs`)),H(B,`viewMenu`,t)&&(e.preventDefault(),K===`files`&&(Nn(!1),Rn(e=>e===`view`?null:`view`))),H(B,`fileTray`,t)&&(e.preventDefault(),to()),H(B,`detailsPanel`,t)&&(e.preventDefault(),(K===`files`||K===`recycle`||K===`gallery`)&&V(e=>!e)),H(B,`overview`,t)&&(e.preventDefault(),Rn(null),Nn(!1),wi(`home`)),H(B,`recycleBin`,t)&&(e.preventDefault(),Rn(null),Nn(!1),wi(`recycle`)),H(B,`gallery`,t)&&(e.preventDefault(),Rn(null),Nn(!1),wi(`gallery`)),H(B,`settings`,t)&&(e.preventDefault(),Rn(null),Nn(!1),wi(`settings`)),H(B,`sidebar`,t)&&(e.preventDefault(),Ti()),H(B,`splitView`,t)?(e.preventDefault(),oa()):Object.keys(B).some(e=>e!==`openInNewTab`&&H(B,e,t))||K!==`files`||e.key.length!==1||e.key===` `||e.ctrlKey||e.altKey||e.metaKey||(e.preventDefault(),Lr(e.key))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[B,K,I.open,Di,ki,vi,ka,Aa,ja,Nr,Pr,Mr,Lr,so,aa,ia,ce,Na,io,oa,wi,Ti,to]),(0,z.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),ka()):(e.button===4||e.button===9)&&(e.preventDefault(),Aa())},t=e=>{(e.button===3||e.button===4||e.button===8||e.button===9)&&e.preventDefault()};return window.addEventListener(`mousedown`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`auxclick`,t),()=>{window.removeEventListener(`mousedown`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`auxclick`,t)}},[ka,Aa]),(0,z.useEffect)(()=>{if(T.available)return Vt(`app.navigation`,e=>{switch(e?.direction){case`back`:ka();break;case`forward`:Aa()}})},[ka,Aa]);let Ao=(0,z.useMemo)(()=>{let e=new Set;for(let n of t){if(dS(n)!==`files`)continue;let t=fS(n);if(t&&!Il(t)){if(y(t)){let n=vS(p(t));n&&e.add(n)}else e.add(t)}}return[...e]},[t]),jo=Ao.join(`\0`);(0,z.useEffect)(()=>{T.available&&T.send({type:`fs.watch`,payload:{paths:Ao,owner:`app`}})},[jo,o]);let Mo=dS(mr)===`files`?fS(mr):``;(0,z.useEffect)(()=>{T.available&&T.send({type:`fs.focus`,payload:{path:Mo||null}})},[Mo]),(0,z.useEffect)(()=>{if(T.available)return Vt(`fs.changed`,e=>{if(typeof e?.path!=`string`)return;let t=e.path,r=Y.current.tabs.filter(e=>dS(e)===`files`&&n(fS(e),t)),i=Y.current.tabs.filter(e=>{let r=fS(e);return dS(e)===`files`&&r.length>0&&y(r)&&n(p(r),t)});if(r.length!==0||i.length!==0){De(t);for(let e of i){let r=Y.current.tabs.find(t=>t.id===e.id),i=r?fS(r):``;r&&dS(r)===`files`&&!r.loading&&y(i)&&n(p(i),t)&&Z(e.id,i,!0)}r.length!==0&&Xe(t,!0,_r).then(e=>{let t=t=>Jr({...e,folderSizes:{...t?.folderSizes??{},...e.folderSizes},counts:{...t?.counts??{},...e.counts}});for(let i of r){let r=Y.current.tabs.find(e=>e.id===i.id);r&&dS(r)===`files`&&n(fS(r),e.path)&&(r.loading?window.setTimeout(()=>{let r=Y.current.tabs.find(e=>e.id===i.id);r&&!r.loading&&dS(r)===`files`&&n(fS(r),e.path)&&X(i.id,()=>({listing:t(r.listing??void 0)}))},300):X(i.id,()=>({listing:t(r.listing??void 0)})))}},()=>void 0)}})},[_r,Z,X,Jr]);let No=G.index>0,Po=G.index<G.history.length-1,Fo=(e,t)=>{let r=hS(e,hr),i=e.listing?.path??e.history[e.index]??``,a=y(i),o=a&&x(i);return(0,W.jsx)(yu,{platform:P?.platform,confirmDelete:R?.confirmDelete??Ve().confirmDelete,cutPaths:Qn,previewVideoAudio:R?.previewVideoAudio??Ve().previewVideoAudio,previewVideoAutoplay:R?.previewVideoAutoplay??Ve().previewVideoAutoplay,showDetails:!1,onPreviewInfo:t?qt:Yt,onActivate:()=>rn(t?`primary`:`secondary`),enableShortcuts:(!dr||(t?nn===`primary`:nn===`secondary`))&&(!a||o),error:e.error,find:e.id===mr.id?{...I,currentPath:Er<0?null:Tr[Er]}:void 0,selectMatchesToken:e.id===mr.id?Ke:0,imageStripHeight:xr,listing:e.listing,loading:e.loading,onImageStripHeight:fo,readOnly:a&&!o||Il(e.listing?.path??``),onOpen:(t,n)=>{n?vi(t):Z(e.id,t)},onOpenFile:(t,n)=>{Il(t)?Vl(t).catch(e=>void ke(_S(e))):S(t)?R?.archiveHandler??Ve().archiveHandler?n?vi(t):Z(e.id,t):ge(t):y(t)?(async()=>{let e=await we(t,_t.current,bS(t));if(!e.path&&Te(e.error)){let n=p(t),r=et(n);r&&Ye(n);let i=await Le(n,!!r);i&&(Qe(n,i),e=await we(t,_t.current,i))}e.path?ge(e.path):e.error&&ke(e.error)})():ge(t)},onRefresh:()=>{let t=e.listing?.path;t&&yi(t)},onLoadMore:()=>void Qr(e.id),onLoadRest:()=>void Q(e.id),onEnsureComplete:()=>void ni(e.id),selectAllToken:e.id===mr.id?ei:0,onRename:xi,onSelectionCountChange:t?Ta:Ea,onSetTags:(t,n,r)=>po(e.id,t,n,r),selectionMenuRequest:t?Tn.primary:Tn.secondary,onSort:t=>mo(e.id,t),onPaste:$a,onClipboardChanged:()=>void Ha(),onTransfer:no,onAddToTray:e=>void Fa(e),onAddFavorite:e=>void La(e),onRemoveFavorite:e=>void Ra(e),favoritePaths:At,onExtractArchive:(e,t)=>void Uo(e,t),onOpenAsArchive:e=>void Ko(e),onAddToStartMenu:(e,t,n)=>void Go(e,t,n),openOnSingleClick:R?.openOnSingleClick??Ve().openOnSingleClick,pendingRename:On&&t===(nn===`primary`)&&n(On.directory,e.listing?.path??``)?On.path:null,pendingRenameToken:On?.token??0,refreshToken:Bt,shortcuts:B,showCheckboxes:R?.showCheckboxes??Ve().showCheckboxes,showImages:br,view:r})},Io=I.open&&(0,W.jsx)(Jg,{current:Er,focusToken:Ue,matchCase:I.matchCase,mode:I.mode,onClose:Mr,onMatchCase:()=>L(e=>({...e,matchCase:!e.matchCase})),onMode:()=>L(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Rr(1),onPrevious:()=>Rr(-1),onQuery:e=>L(t=>({...t,query:e})),onRegex:()=>L(e=>({...e,regex:!e.regex})),query:I.query,regex:I.regex,total:Tr.length,onSelectMatches:Tr.length>0?()=>Je(e=>e+1):void 0}),Lo=K===`files`&&y(q),Ro=Lo&&x(q),Bo=Lo&&G.listing?.archiveEncrypted===!0,Vo=async(e,t,n=!1)=>{let r=p(e),i=await $e(r,t,_t.current,bS(r),n);if(!i.ok&&Te(i.error)){let e=et(r);e&&Ye(r);let a=await Le(r,!!e);a&&(Qe(r,a),i=await $e(r,t,_t.current,a,n))}return i.ok?null:i.error??``},Ho=async(e,t)=>{let r=vS(e);if(!r)return null;let i=t===`named`;if(t===`auto`){let t=n(e,q)?G.listing?.entries??[]:(await Xe(e,!1,!1,_t.current,bS(e))).entries;i=!(t.length===1&&t[0].isDirectory)}let a=r.includes(`\\`)?`\\`:`/`;return i?`${r.replace(/[\\/]+$/,``)}${a}${yS(e)}`:r},Uo=async(t,n)=>{let r=n.endsWith(`-delete`),i=r?n.slice(0,-7):n,a=t.map(p),o=[];if(i===`choose`){let e=vS(a[0]),t=e?await Ya(e):null;if(!t)return;for(let e of a)o.push({archive:e,target:t})}else for(let e of a){let t=await Ho(e,i);t&&o.push({archive:e,target:t})}let s=[];for(let{archive:e,target:t}of o){let n=await Vo(e,t,r);n!==null&&s.push(n.length>0&&o.length>1?`${v(e)}: ${n}`:n)}Re();for(let e of new Set([...o.map(e=>e.target),q]))yi(e);s.length>0?ke(`${e(`could_not_extract_the_archive`)}\n${s.join(`
`)}`):o.length>0&&Z(G.id,o[o.length-1].target,!0)},Wo=async(e,t)=>{await Uo([e],t)},Go=async(t,n,r)=>{let i=await kt(t,n,r);i.ok?r&&!i.pinned&&ke(i.error??e(`the_shortcut_was_added_but_windows_did_not_pin_it`)):ke(i.error??e(`could_not_add_the_shortcut`))},Ko=async t=>{await Ze(t)?(a(t),Z(G.id,t)):ke(e(`this_file_could_not_be_opened_as_an_archive`))},qo=async e=>{Lo&&await Wo(q,e)},Jo=async()=>{Lo&&await Wo(q,`choose`)},Yo=(0,W.jsxs)(jS,{children:[(0,W.jsx)(MS,{"data-shortcut":U(B.goBack),disabled:!No,onClick:e=>{G.index>0&&pn(e)?vi(G.history[G.index-1]):ka()},onContextMenu:e=>{G.index<=0||(e.preventDefault(),gn({x:e.clientX,y:e.clientY,tab:G,direction:`back`}))},title:e(`back`),type:`button`,children:(0,W.jsx)(ci,{})}),(0,W.jsx)(MS,{"data-shortcut":U(B.goForward),disabled:!Po,onClick:e=>{G.index<G.history.length-1&&pn(e)?vi(G.history[G.index+1]):Aa()},onContextMenu:e=>{G.index>=G.history.length-1||(e.preventDefault(),gn({x:e.clientX,y:e.clientY,tab:G,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,W.jsx)(li,{})}),(0,W.jsx)(MS,{"data-shortcut":U(B.goUp),disabled:K!==`files`||!ur,onClick:e=>{ur&&(pn(e)?vi(ur):ia(ur))},title:e(`up_one_level`),type:`button`,children:(0,W.jsx)(ai,{})}),(0,W.jsx)(t_,{focusToken:Rt,icon:Sr,label:K===`files`?void 0:e(dp[K]),onContextMenu:K===`files`?(e,t,n)=>bn({x:t,y:n,path:e}):void 0,onNavigate:ia,path:K===`files`?q:lr}),K===`files`&&(!Lo||Ro)&&(0,W.jsx)(MS,{onClick:e=>Ca(e,q,()=>void Z(G.id,q,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,W.jsx)(si,{})}),(0,W.jsx)(MS,{"data-shortcut":U(B.find),onClick:()=>K===`files`?Nr():Pr(),title:e(`search`),type:`button`,children:(0,W.jsx)(ii,{})}),Cn.primary>0&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(Hx,{}),(0,W.jsx)(MS,{onClick:e=>Da(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,W.jsx)(ma,{})})]}),(0,W.jsx)(`span`,{ref:Vn,style:{display:`contents`}}),Lo&&(0,W.jsxs)(NS,{children:[(0,W.jsx)(Hx,{}),Bo&&(0,W.jsxs)(PS,{title:e(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,W.jsx)(ha,{size:12}),e(`encrypted`)]}),(0,W.jsx)(MS,{onClick:()=>void Jo(),onContextMenu:e=>{e.preventDefault(),dn({x:e.clientX,y:e.clientY})},title:e(`extract_archive`),type:`button`,children:(0,W.jsx)(ji,{})}),(0,W.jsx)(Eo,{icon:(0,W.jsx)(ra,{size:15}),onChange:e=>{let t=Number(e);gt(t),_t.current=t,Lo&&Z(G.id,q,!0)},options:lS.map(t=>({...t,label:e(t.label)})),tooltip:`${e(`archive_encoding`)}: ${e(lS.find(e=>e.value===String(mt))?.label??`auto`)}`,value:String(mt)})]})]}),Xo=tt.open?{...tt,index:lt}:null,Zo=t=>{let n=gp(t);return n?e(dp[n]):Ln(yr,t,yp(t)||e(`files`))};return(0,W.jsx)(Pn,{value:yr,children:(0,W.jsxs)(TS,{$rounded:Me,children:[(0,W.jsx)(Jp,{settings:R,theme:Ot}),(0,W.jsx)(Vb,{activeId:G.id,closedTabs:Kn,groups:m.map(e=>({...e,count:So.filter(t=>t.group===e.id).length})),selectedTabs:u,onClose:Di,onGroupContextMenu:(e,t,n)=>O({x:t,y:n,group:e}),onNewTab:()=>vi(),onReorder:ho,onReorderGroup:Yi,onReorderGroupToEnd:Zi,onReorderToEnd:Xi,savedGroups:C.map(e=>({name:e.name,color:e.color,count:e.tabs.length})),onRestoreSavedGroup:Ki,onOpenHistory:e=>wi(`history`,e),onRestoreClosed:Ai,onTabContextMenu:ea,onTabSelect:Ni,onToggleGroup:zi,onTransferToTab:no,onSelect:c,onViewChange:so,onColumns:co,onShowImages:lo,showImages:br,tasks:An,onClearTasks:ro,activityOpen:Mn,onActivityOpenChange:Nn,panel:Fn,onPanelChange:Rn,trayCount:tr.length+Jn.length,trayVisible:$n,onToggleTray:to,split:dr,canSplit:K===`files`,onToggleSplit:oa,details:Ut,canDetails:K===`files`||K===`recycle`||K===`gallery`,onToggleDetails:()=>V(e=>!e),currentFolder:K===`files`&&!Il(q)?q:``,shortcuts:B,view:gr,tabs:t.filter(e=>!e.hidden).map(n=>{let r=dS(n),i=fS(n),a=n.splitWith?t.find(e=>e.id===n.splitWith):void 0,o=a?fS(a):``;return{id:n.id,kind:r,path:a?`${i}  |  ${o}`:i,place:r===`files`?In(yr,i):void 0,archive:r===`files`&&y(i),split:!!a,pinned:n.pinned,groupId:n.group,title:r===`files`?Ln(yr,i,v(i)||e(`files`)):e(dp[r]),partner:a?{title:Ln(yr,o,v(o)||e(`files`)),place:In(yr,o)}:void 0}})}),(0,W.jsxs)(ES,{children:[(0,W.jsx)(__,{activeKind:K,asideRef:zn,currentPath:K===`files`?lr:``,drives:he,historyVersion:Mt,onNavigate:ia,onOpenView:wi,homePath:ce.find(e=>e.kind===`home`)?.path??``,places:ce,recent:vt,recentLimit:bt,version:It}),(0,W.jsxs)(kS,{ref:Dr,children:[(0,W.jsxs)(BS,{children:[(0,W.jsxs)(VS,{children:[K!==`files`&&Yo,(0,W.jsx)(AS,{children:(0,W.jsxs)(z.Suspense,{fallback:null,children:[K!==`files`&&tt.open&&(0,W.jsx)(Jg,{current:lt,focusToken:ot,matchCase:tt.matchCase,mode:tt.mode,onClose:Fr,onMatchCase:()=>nt(e=>({...e,matchCase:!e.matchCase})),onMode:()=>nt(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Ir(1),onPrevious:()=>Ir(-1),onQuery:e=>nt(t=>({...t,query:e})),onRegex:()=>nt(e=>({...e,regex:!e.regex})),placeholder:e(`search`),query:tt.query,regex:tt.regex,total:dt,onSelectMatches:K===`gallery`||K===`recycle`?()=>Je(e=>e+1):void 0}),K===`files`?dr&&J?(0,W.jsxs)(IS,{ref:xa,children:[(0,W.jsxs)(LS,{style:{flex:j},children:[(0,W.jsxs)(FS,{$active:nn===`primary`,onPointerDown:()=>rn(`primary`),children:[(0,W.jsx)(MS,{"data-shortcut":U(B.goBack),disabled:!No,onClick:e=>{let t=G.index-1;t<0||(pn(e)?vi(G.history[t]):_i(G.id,G.history[t],t))},onContextMenu:e=>{G.index<=0||(e.preventDefault(),gn({x:e.clientX,y:e.clientY,tab:G,direction:`back`}))},title:e(`back`),type:`button`,children:(0,W.jsx)(ci,{})}),(0,W.jsx)(MS,{"data-shortcut":U(B.goForward),disabled:!Po,onClick:e=>{let t=G.index+1;t>=G.history.length||(pn(e)?vi(G.history[t]):_i(G.id,G.history[t],t))},onContextMenu:e=>{G.index>=G.history.length-1||(e.preventDefault(),gn({x:e.clientX,y:e.clientY,tab:G,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,W.jsx)(li,{})}),(0,W.jsx)(MS,{"data-shortcut":U(B.goUp),disabled:!ur,onClick:e=>{ur&&(pn(e)?vi(ur):Z(G.id,ur))},title:e(`up_one_level`),type:`button`,children:(0,W.jsx)(ai,{})}),(0,W.jsx)(t_,{focusToken:nn===`primary`?Rt:void 0,onContextMenu:(e,t,n)=>bn({x:t,y:n,path:e}),onNavigate:(e,t)=>t?vi(e):void Z(G.id,e),path:q}),(0,W.jsx)(MS,{onClick:e=>Ca(e,q,()=>void Z(G.id,q,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,W.jsx)(si,{})}),(0,W.jsx)(MS,{"data-shortcut":U(B.find),onClick:Nr,title:e(`search`),type:`button`,children:(0,W.jsx)(ii,{})}),Cn.primary>0&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(Hx,{}),(0,W.jsx)(MS,{onClick:e=>Da(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,W.jsx)(ma,{})})]})]}),Fo(G,!0),nn===`primary`&&Io]}),(0,W.jsx)(RS,{onDoubleClick:()=>M(.5),onPointerDown:Sa,title:e(`drag_to_resize_double_click_to_reset`)}),(0,W.jsxs)(LS,{$enter:!0,style:{flex:1-j},children:[(0,W.jsxs)(FS,{$active:nn===`secondary`,onPointerDown:()=>rn(`secondary`),children:[(0,W.jsx)(MS,{"data-shortcut":U(B.goBack),disabled:J.index<=0,onClick:e=>{let t=J.index-1;t<0||(pn(e)?vi(J.history[t]):_i(J.id,J.history[t],t))},onContextMenu:e=>{J.index<=0||(e.preventDefault(),gn({x:e.clientX,y:e.clientY,tab:J,direction:`back`}))},title:e(`back`),type:`button`,children:(0,W.jsx)(ci,{})}),(0,W.jsx)(MS,{"data-shortcut":U(B.goForward),disabled:J.index>=J.history.length-1,onClick:e=>{let t=J.index+1;t>=J.history.length||(pn(e)?vi(J.history[t]):_i(J.id,J.history[t],t))},onContextMenu:e=>{J.index>=J.history.length-1||(e.preventDefault(),gn({x:e.clientX,y:e.clientY,tab:J,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,W.jsx)(li,{})}),(0,W.jsx)(MS,{"data-shortcut":U(B.goUp),disabled:!pr,onClick:e=>{pr&&(pn(e)?vi(pr):Z(J.id,pr))},title:e(`up_one_level`),type:`button`,children:(0,W.jsx)(ai,{})}),(0,W.jsx)(t_,{focusToken:nn===`secondary`?Rt:void 0,onContextMenu:(e,t,n)=>bn({x:t,y:n,path:e}),onNavigate:(e,t)=>t?vi(e):void Z(J.id,e),path:fr}),(0,W.jsx)(MS,{onClick:e=>Ca(e,fr,()=>void Z(J.id,fr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,W.jsx)(si,{})}),(0,W.jsx)(MS,{"data-shortcut":U(B.find),onClick:Nr,title:e(`search`),type:`button`,children:(0,W.jsx)(ii,{})}),Cn.secondary>0&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(Hx,{}),(0,W.jsx)(MS,{onClick:e=>Da(`secondary`,e),title:e(`selection_menu`),type:`button`,children:(0,W.jsx)(ma,{})})]})]}),Fo(J,!1),nn===`secondary`&&Io]})]}):(0,W.jsxs)(W.Fragment,{children:[Yo,(0,W.jsxs)(zS,{children:[Fo(G,!0),Io]})]}):K===`home`?(0,W.jsx)(Yx,{platform:P?.platform,drives:he,find:Xo,historyVersion:Mt,onSearchMatches:ft,homePath:ce.find(e=>e.kind===`home`)?.path??``,onDrivesChanged:xo,onHistoryChanged:()=>Nt(e=>e+1),onAddToTray:e=>void Fa(e),onAddFavorite:e=>void La(e),onRemoveFavorite:e=>void Ra(e),favoritePaths:At,onExtractArchive:(e,t)=>void Uo(e,t),onOpenAsArchive:e=>void Ko(e),onAddToStartMenu:(e,t,n)=>void Go(e,t,n),settingsVersion:It,theme:Ot,onOpen:ia,onLayoutChanged:yo,onPlacesChanged:ue,onRecentCleared:bo,places:ce,recent:vt,recentLimit:bt,visibilityVersion:Bt}):K===`settings`?(0,W.jsx)(Xx,{appInfo:P,find:Xo,focusSection:F,onSearchMatches:ft,onSettingsChanged:yo}):K===`gallery`?(0,W.jsx)(Zx,{platform:P?.platform,toolbarSlot:Bn,onStatusChange:Un,confirmDelete:R?.confirmDelete??Ve().confirmDelete,find:Xo,onSearchMatches:ft,openOnSingleClick:R?.openOnSingleClick??Ve().openOnSingleClick,onAddToTray:e=>void Fa(e),onAddFavorite:e=>void La(e),onRemoveFavorite:e=>void Ra(e),favoritePaths:At,onExtractArchive:(e,t)=>void Uo(e,t),onOpenAsArchive:e=>void Ko(e),onAddToStartMenu:(e,t,n)=>void Go(e,t,n),shortcuts:B,showCheckboxes:R?.showCheckboxes??Ve().showCheckboxes,selectMatchesToken:Ke,onPreviewChange:ua,view:gr}):K===`history`?(0,W.jsx)($x,{onOpen:(e,t)=>t?vi(e):ia(e),onStatusChange:Un,toolbarSlot:Bn}):(0,W.jsx)(Qx,{find:Xo,toolbarSlot:Bn,onStatusChange:Un,onOpenLocation:ia,onShowDetails:()=>V(!0),platform:P?.platform,selectMatchesToken:Ke,onPreviewChange:da})]})},K)]}),(K===`files`||K===`gallery`||K===`recycle`)&&(0,W.jsx)(bs,{emptyNote:e(`nothing_selected`),info:_a,onWidth:ca,open:Ut,selectionNote:va,videoAudio:R?.previewVideoAudio??Ve().previewVideoAudio,videoAutoplay:R?.previewVideoAutoplay??Ve().previewVideoAutoplay,width:Wt})]}),(0,W.jsxs)(KS,{children:[(0,W.jsx)(`span`,{children:ya}),P?(0,W.jsxs)(HS,{children:[(0,W.jsx)(Qf,{}),ba&&(0,W.jsx)(uf,{git:ba}),(0,W.jsxs)(`span`,{children:[`v`,P.version,` · `,P.platform]}),P.debug&&(0,W.jsx)(GS,{children:`debug`}),Se?.available&&(0,W.jsxs)(US,{onClick:e=>{Ae(`updates`),wi(`settings`,pn(e))},title:e(`version_version_is_available`,{version:Se.latest}),type:`button`,children:[(0,W.jsx)(WS,{}),e(`update_available`)]})]}):(0,W.jsxs)(HS,{children:[ba&&(0,W.jsx)(uf,{git:ba}),(0,W.jsx)(`span`,{children:e(`browser_preview`)})]})]})]})]}),(0,W.jsx)(ol,{clipboardItems:Jn,clipboardMove:Xn,currentDirectory:K===`files`?lr:``,items:tr,onAdd:e=>void Fa(e),onClear:za,onClose:()=>er(!1),onCopyToClipboard:e=>void Ua(e),onPosition:eo,onRemove:Ia,onTransfer:no,position:or,visible:$n}),on&&(0,W.jsx)(Co,{creationOnly:!0,directory:on.directory,menu:{x:on.x,y:on.y,paths:[],background:!0},onClose:()=>sn(null),onCreateFile:e=>void Oa(e),onCreateFolder:e=>void Oa(null,e),shortcuts:B}),yn&&(0,W.jsx)(Co,{allowCompression:!0,directory:vS(yn.path)??yn.path,menu:{x:yn.x,y:yn.y,paths:[yn.path]},onAddToTray:e=>void Fa(e),onAddFavorite:e=>void La(e),onRemoveFavorite:e=>void Ra(e),favoritePaths:At,onExtractArchive:(e,t)=>void Uo(e,t),onOpenAsArchive:e=>void Ko(e),onAddToStartMenu:(e,t,n)=>void Go(e,t,n),onArchiveCreated:e=>{e&&yi(vS(yn.path)??yn.path)},onClose:()=>bn(null),onCompressTo:(e,t)=>Sn({paths:e,name:t}),onCopy:(e,t)=>void Dt(e,t),onDelete:e=>void pt(e,!1).then(()=>yi(vS(yn.path)??yn.path)),onOpen:(e,t)=>t?vi(e):void Z(G.id,e),onOpenFile:e=>void ge(e),onPaste:e=>void jt(e).then(t=>{t.ok&&yi(e)}),onRefresh:()=>yi(yn.path),shortcuts:B,target:{path:yn.path,isDirectory:!0}}),xn&&(0,W.jsx)(zo,{initialDirectory:vS(yn?.path??q)??q,initialName:xn.name,onCancel:()=>Sn(null),onCompress:async e=>{let t=await wt(xn.paths,e);return!t.ok&&t.error&&ke(t.error),t.ok}}),hn&&(0,W.jsx)(uo,{items:[{label:Zo(hn.tab.history[hn.tab.index]??``),icon:(0,W.jsx)(vp,{location:hn.tab.history[hn.tab.index]??``}),tooltip:hn.tab.history[hn.tab.index]??``,disabled:!0,onSelect:()=>void 0},...hn.tab.history.map((e,t)=>({path:e,index:t})).filter(({index:e})=>hn.direction===`back`?e<hn.tab.index:e>hn.tab.index).sort((e,t)=>hn.direction===`back`?t.index-e.index:e.index-t.index).slice(0,24).map(({path:e,index:t})=>({label:Zo(e),icon:(0,W.jsx)(vp,{location:e}),tooltip:e,onSelect:()=>{let n=hn.tab;gn(null),_i(n.id,e,t)}}))],onClose:()=>gn(null),x:hn.x,y:hn.y}),E&&`tab`in E&&(0,W.jsx)(uo,{items:$i(E.tab),onClose:()=>O(null),x:E.x,y:E.y}),E&&`group`in E&&(0,W.jsx)(uo,{items:ta(E.group),onClose:()=>O(null),x:E.x,y:E.y}),k&&(0,W.jsx)(_m,{colors:k.kind===`new-group`?iS.map((t,n)=>({value:t,label:e(aS[n])})):void 0,confirmLabel:e(`ok`),initial:k.kind===`rename-group`?k.value:e(`group`),initialColor:k.kind===`new-group`?iS[m.length%iS.length]:void 0,onCancel:()=>te(null),onConfirm:Qi,title:k.kind===`rename-group`?e(`rename_group`):e(`new_group`)}),cn&&(0,W.jsx)(uo,{items:[{label:e(`extract_here`),onSelect:()=>void qo(`here`)},{label:e(`extract_to_a_folder_named_after_the_archive`),onSelect:()=>void qo(`named`)},{label:e(`auto_extract_to_the_current_folder`),onSelect:()=>void qo(`auto`)},{label:e(`extract_here_and_delete`),separatorBefore:!0,onSelect:()=>void qo(`here-delete`)},{label:e(`extract_to_a_folder_and_delete_archive`),onSelect:()=>void qo(`named-delete`)},{label:e(`auto_extract_and_delete_archive`),onSelect:()=>void qo(`auto-delete`)}],onClose:()=>dn(null),x:cn.x,y:cn.y}),rr&&(0,W.jsx)($p,{action:rr.prompt.action,delaySeconds:rr.prompt.delaySeconds,hits:rr.prompt.hits,onCancel:()=>{rr.resolve(!1),ir(null)},onConfirm:()=>{rr.resolve(!0),ir(null)},permanent:rr.prompt.permanent},rr.id),(0,W.jsx)(Dm,{}),(0,W.jsx)(Rg,{}),(0,W.jsx)(Lg,{}),Ne&&(0,W.jsx)(Rm,{request:Ne}),Pe&&(0,W.jsx)(lg,{conflicts:Pe.conflicts,move:Pe.move,defaultAction:R?.conflictDefaultAction??Ve().conflictDefaultAction,remember:R?.conflictRememberChoice??Ve().conflictRememberChoice,onResolve:e=>{Pe.resolve(e),ze(null)}}),ne&&(0,W.jsx)(Tx,{code:ne.code,deviceName:ne.deviceName,onAccept:()=>{Nl(ne.requestId,!0),ie(null)},onReject:()=>{Nl(ne.requestId,!1),ie(null)}}),(0,W.jsx)(gx,{}),(0,W.jsx)(ee,{})]})})}var TS=C.div`
    position: relative;
    isolation: isolate;
    display: flex;
    flex-direction: column;
    height: 100%;
    overflow: hidden;
    background: var(--bg-primary);

    html.has-wallpaper & {
        background: transparent;
    }

    /* An undecorated window gets no frame from the compositor, so the corners are drawn here. */
    border-radius: ${({$rounded:e})=>e?`12px`:`0`};
    box-shadow: ${({$rounded:e})=>e?`inset 0 0 0 1px var(--border-color), 0 24px 70px rgba(0, 0, 0, 0.38)`:`none`};
`,ES=C.div`
    position: relative;
    z-index: 1;
    display: flex;
    flex: 1;
    min-height: 0;
    background: radial-gradient(1200px 650px at 12% -10%, rgba(var(--accent-secondary-rgb), 0.12), transparent 60%),
    radial-gradient(900px 520px at 110% 18%, rgba(var(--accent-rgb), 0.09), transparent 55%),
    linear-gradient(180deg, var(--bg-primary) 0%, var(--bg-media) 100%);

    html.has-wallpaper & {
        background: linear-gradient(180deg, rgba(var(--bg-rgb), 0.12), rgba(var(--bg-rgb), 0.3));

        /* The light artwork needs no veil: its own colours are pale enough for dark text. */
        html[data-theme="light"] & {
            background: transparent;
        }
    }
`,DS=C.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--text-muted);
`,OS=C.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
    background: transparent;
`,kS=C.main`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    margin-left: 56px;
`,AS=C.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    ${Pe}
`,jS=C.header`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,MS=Vx,NS=C.div`
    display: flex;
    align-items: center;
    gap: 7px;
    margin-left: auto;
`,PS=C.span`
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    gap: 5px;
    padding: 3px 9px;
    border: 1px solid rgba(251, 191, 36, 0.45);
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.12);
    color: #fbbf24;
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.03em;
    white-space: nowrap;
`,FS=C.div`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.07)`:`rgba(var(--bg-rgb), 0.58)`};
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    transition: background 140ms ease;
`,IS=C.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,LS=C.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
    ${({$enter:e})=>e?I:``}
`,RS=C.div`
    position: relative;
    width: 7px;
    flex-shrink: 0;
    cursor: col-resize;
    background: transparent;
    touch-action: none;

    &::before {
        content: "";
        position: absolute;
        top: 0;
        bottom: 0;
        left: 3px;
        width: 1px;
        background: var(--border-color);
        transform-origin: center;
        transition: background 120ms ease, box-shadow 120ms ease;
        ${Ee}
    }

    &:hover::before,
    &:active::before {
        background: var(--accent-primary);
        box-shadow: 0 0 6px rgba(var(--accent-rgb), 0.45);
    }
`,zS=C.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,BS=C.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,VS=C.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,HS=C.span`
    display: inline-flex;
    align-items: center;
    gap: 10px;
`,US=C.button`
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 2px 9px;
    border: 1px solid rgba(var(--accent-rgb), 0.55);
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--text-primary);
    font: inherit;
    font-size: 10px;
    font-weight: 600;
    cursor: pointer;
    animation: updatePulse 2.4s ease-in-out infinite;

    &:hover {
        border-color: var(--accent-primary);
        background: rgba(var(--accent-rgb), 0.32);
    }

    &:focus-visible {
        outline: 1px solid var(--border-color-focus);
        outline-offset: 2px;
    }

    @keyframes updatePulse {
        0%, 100% {
            box-shadow: 0 0 0 0 rgba(var(--accent-rgb), 0);
        }
        50% {
            box-shadow: 0 0 0 3px rgba(var(--accent-rgb), 0.16);
        }
    }
`,WS=C.span`
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.22);
`,GS=C.span`
    padding: 1px 6px;
    border: 1px solid rgba(251, 191, 36, 0.5);
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.14);
    color: #fbbf24;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,KS=C.footer`
    display: flex;
    justify-content: space-between;
    gap: 16px;
    padding: 7px 20px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
    font-variant-numeric: tabular-nums;
`;async function qS(){return T.available?await T.request(`picker.request`,void 0,5e3):null}document.documentElement.dataset.theme=ie()?`dark`:`light`;var JS=typeof CSS<`u`&&(CSS.supports(`backdrop-filter`,`blur(1px)`)||CSS.supports(`-webkit-backdrop-filter`,`blur(1px)`));document.documentElement.classList.toggle(`backdrop-blur`,JS),window.addEventListener(`pagehide`,Ua);var YS=document.getElementById(`root`),XS=new URLSearchParams(window.location.search).get(`picker`),ZS=XS===`folder`||XS===`file`||XS===`save`?(0,z.lazy)(()=>Jx(()=>import(`./PickerWindow-CCJaJUMx.js`).then(e=>({default:e.PickerWindow})),__vite__mapDeps([11,1,2,3,4,6,8,0,5]))):null,QS=ZS===null?Promise.resolve(null):qS().catch(()=>null);if(YS){let e=e=>{za(),(0,B.createRoot)(YS).render((0,W.jsx)(z.StrictMode,{children:(0,W.jsx)(k,{children:ZS===null?(0,W.jsx)(wS,{}):(0,W.jsx)(z.Suspense,{fallback:null,children:(0,W.jsx)(ZS,{defaultExtension:e?.defaultExtension??``,extensions:e?.extensions??[],types:e?.types??``,typeIndex:e?.typeIndex??0,initial:e?.initial??``,initialName:e?.initialName??``,lastExtension:e?.lastExtension??``,mode:XS===`folder`?`folder`:`file`,multiple:e?.multiple??!1,save:XS===`save`})})})}))};Promise.all([P().catch(()=>null),QS]).then(([t,n])=>{t!==null&&(rn(t.shortcuts),l(t.timeFormat,t.timeFormatPattern)),e(n)})}export{Eo as $,Fn as $t,cu as A,ya as At,Wl as B,Gi as Bt,vp as C,Ci as Ct,uu as D,di as Dt,yu as E,Pi as Et,Ul as F,ma as Ft,Zc as G,ii as Gt,Xl as H,da as Ht,Kl as I,Bi as It,uc as J,_a as Jt,zc as K,ta as Kt,Ml as L,na as Lt,Hl as M,Sa as Mt,Yl as N,pi as Nt,tu as O,ra as Ot,Al as P,ha as Pt,Ys as Q,In as Qt,jl as R,ga as Rt,Dp as S,xa as St,gp as T,ti as Tt,Pl as U,si as Ut,ql as V,fi as Vt,Rl as W,oi as Wt,Ws as X,ba as Xt,Qs as Y,bi as Yt,Zs as Z,ki as Zt,Ap as _,Wt as _n,sa as _t,wx as a,an,Ka as at,Pp as b,V as bn,Wi as bt,__ as c,on as cn,Ti as ct,Lg as d,pn as dn,li as dt,vn as en,Co as et,lg as f,Kt as fn,ai as ft,qp as g,Gt as gn,gi as gt,$p as h,Xt as hn,ui as ht,xx as i,mn as in,Ya as it,Gl as j,va as jt,ou as k,mi as kt,t_ as l,sn as ln,ji as lt,Dm as m,qt as mn,xi as mt,Vx as n,Dn as nn,lo as nt,wb as o,hn as on,qa as ot,Pm as p,Ut as pn,$i as pt,yc as q,ua as qt,Hx as r,bn as rn,Xa as rt,Sb as s,ln as sn,Ea as st,Jx as t,yn as tn,uo as tt,Jg as u,cn as un,ci as ut,kp as v,Jt as vn,Si as vt,bp as w,ni as wt,Fp as x,Vt as xn,ri as xt,jp as y,Zt as yn,Fi as yt,Jl as z,Vi as zt};