const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/OverviewView-kKSn32k4.js","assets/dist-CYaT4qoF.js","assets/ConfirmDialog-Dh7L_SSM.js","assets/theme-DZeTjFF1.js","assets/theme--y6MTsAR.css","assets/textSearch-Dhpv2h8s.js","assets/operations-BnRDXXoh.js","assets/SettingsView-DXk7o4hz.js","assets/GalleryView-BSr1Bk-I.js","assets/RecycleView-BvxfE1G0.js","assets/HistoryView-DNU6sttB.js","assets/PickerWindow-D8cKJ2VM.js"])))=>i.map(i=>d[i]);
import{C as e,D as t,E as n,O as r,S as i,T as a,_ as o,a as s,b as c,c as l,f as u,h as d,k as f,l as p,m,p as h,r as g,s as _,u as v,v as y,w as b,x,y as S}from"./theme-DZeTjFF1.js";import{A as C,C as w,E as T,P as E,S as D,_ as O,b as k,g as ee,i as te,j as ne,k as re,m as ie,p as ae,r as oe,u as A,v as se,y as j}from"./dist-CYaT4qoF.js";import{A as ce,C as le,Ct as ue,D as de,E as fe,G as pe,H as me,I as he,K as ge,N as M,P as _e,Q as ve,R as N,T as ye,V as P,Z as be,_t as xe,a as Se,at as Ce,b as we,bt as Te,c as Ee,d as F,dt as De,et as Oe,f as ke,ft as Ae,g as I,gt as je,ht as Me,i as Ne,j as Pe,k as Fe,l as Ie,lt as Le,mt as Re,n as L,o as ze,pt as Be,q as Ve,r as He,rt as Ue,s as We,st as Ge,t as Ke,tt as qe,u as Je,vt as Ye,w as R,x as Xe,xt as Ze,y as Qe,yt as $e}from"./ConfirmDialog-Dh7L_SSM.js";import{A as et,C as tt,D as nt,E as rt,F as it,I as at,M as ot,N as st,O as ct,P as lt,S as ut,T as dt,_ as ft,a as pt,b as mt,c as ht,d as gt,f as _t,g as vt,h as yt,i as z,j as bt,k as xt,l as St,m as Ct,n as wt,o as Tt,p as Et,r as Dt,s as Ot,t as kt,u as At,v as jt,w as Mt,x as B,y as Nt}from"./operations-BnRDXXoh.js";var V=E(ne(),1),Pt=r();function Ft(e){let t=e.name.lastIndexOf(`.`);return t<0?``:e.name.slice(t)}function It(e,t){let n=e.toLowerCase(),r=t.toLowerCase();return n<r?-1:+(n>r)}function Lt(e,t,n,r){if(e.isDirectory!==t.isDirectory)return e.isDirectory?-1:1;let i=n===`size`?e.size-t.size:n===`modified`?e.modified-t.modified:n===`created`?e.created-t.created:n===`type`?It(Ft(e),Ft(t)):It(e.name,t.name);return i===0&&n!==`name`&&(i=It(e.name,t.name)),r?-i:i}function Rt(e,t,n){let r=0,i=e.length;for(;r<i;){let a=r+i>>1;Lt(e[a],t,n.sort,n.sortDescending)<0?r=a+1:i=a}return r}function zt(e,t){return[...e].sort((e,n)=>Lt(e,n,t.sort,t.sortDescending))}var Bt=new Map,Vt=new Map,Ht=new Set,Ut=new Set,Wt=new Map;async function Gt(e){if(T.available){if(Ht.has(e))Ut.add(e);else{Ht.add(e);try{let t=Vt.get(e)??0,n=await T.request(`app.ping.pending`,{type:e,since:t});Vt.set(e,n.version??t);for(let t of n.items??[]){let n;try{n=JSON.parse(t.json)}catch{continue}for(let t of[...Bt.get(e)??[]])try{t(n)}catch{}}}catch{}finally{Ht.delete(e),Ut.delete(e)&&Gt(e)}}}}function Kt(e,t){let n=Bt.get(e);n||(n=new Set,Bt.set(e,n));let r=e=>t(e);return n.add(r),!Wt.has(e)&&T.available&&Wt.set(e,T.on(t=>{t.type===e&&Gt(e)})),n.size===1&&Gt(e),()=>{n.delete(r),n.size>0||(Bt.delete(e),Wt.get(e)?.(),Wt.delete(e))}}var H={managed:0,private:0,workingSet:0,available:0};async function qt(){return T.available?await T.request(`app.memory`):H}async function Jt(){return T.available?await T.request(`app.memory.trim`):H}async function Yt(){return T.available?(await T.request(`app.memory.webview`)).ok===!0:!1}async function Xt(){T.available&&await T.request(`app.openCrashDumps`)}var Zt={registered:!1,pathMatches:!1,registeredPath:null};async function Qt(){return T.available?await T.request(`app.scheme`):Zt}async function $t(e){return T.available?await T.request(`app.scheme.set`,{enabled:e}):Zt}var en={supported:!1,mode:`none`,active:!1,error:null};async function tn(){return T.available?await T.request(`app.startup`):en}async function nn(e){return T.available?await T.request(`app.startup.set`,{mode:e}):en}async function rn(){return T.available?(await T.request(`app.tasks`)).tasks:[]}async function an(){T.available&&await T.request(`app.tasks.clear`)}async function on(e){return T.available?(await T.request(`app.tasks.cancel`,{id:e})).ok:!1}async function sn(e,t){return T.available?(await T.request(`app.tasks.start`,{kind:e,label:t})).id??null:null}async function cn(e,t=null){T.available&&e&&await T.request(`app.tasks.finish`,{id:e,failed:t!==null,error:t})}async function ln(){return T.available?un((await T.request(`fs.busy`)).entries??[]):{}}function un(e){let t={};for(let n of e)t[i(n.path)]=n.kind;return t}function dn(e,t){let n=i(t);for(;n.length>0;){let t=e[n];if(t)return t;let r=n.lastIndexOf(`\\`);if(r<=0)return null;n=n.slice(0,r)}return null}var fn={};function pn(e){let t={};for(let[n,r]of Object.entries(e??{}))t[n]=hn(r);fn=t,bn=yn(fn,`openInNewTab`)}function mn(){return{...fn}}function hn(e){return(e??``).split(`|`).map(e=>e.trim()).filter(Boolean)}function gn(e){return e.join(`|`)}function _n(e){let t={};for(let[n,r]of Object.entries(e))t[n]=gn(r);return t}function vn(e){let t={...fn};for(let[n,r]of Object.entries(e??{}))n in t&&(t[n]=hn(r));return t}function U(e,t,n){return e[t]?.includes(n)??!1}function yn(e,t){return e[t]?.[0]??``}var bn=``;function xn(e){bn=e.trim()}function Sn(e){let t=bn.split(`+`).filter(Boolean);return t.length!==0&&t.every(t=>t===`ctrl`?e.ctrlKey:t===`alt`?e.altKey:t===`shift`&&e.shiftKey)}function Cn(e){let t=[];e.ctrlKey&&t.push(`ctrl`),e.altKey&&t.push(`alt`),e.shiftKey&&t.push(`shift`),e.metaKey&&t.push(`meta`);let n=e.key.toLowerCase();return n!==`control`&&n!==`alt`&&n!==`shift`&&n!==`meta`&&t.push(n===` `?`space`:n),t.join(`+`)}function wn(e){return e.split(`+`).filter(Boolean).map(e=>En[e]??(e.length===1?e.toUpperCase():e.charAt(0).toUpperCase()+e.slice(1))).join(` + `)}function Tn(e){return(e??[]).filter(Boolean).map(wn).join(` / `)}var En={arrowleft:`←`,arrowright:`→`,arrowup:`↑`,arrowdown:`↓`,backspace:`Backspace`,delete:`delete`,enter:`Enter`,escape:`Esc`,space:`Space`,tab:`Tab`};function Dn(e){return e instanceof HTMLElement?e.isContentEditable||[`INPUT`,`TEXTAREA`,`SELECT`].includes(e.tagName):!1}var On={open:!1,query:``,mode:`dim`,matchCase:!1,regex:!1},kn={query:``,mode:`dim`,matchCase:!1,regex:!1,currentPath:null};function An(e,t){if(t.query.length===0)return[];if(!t.regex){let n=t.matchCase?e:e.toLowerCase(),r=Nn(t),i=[],a=0;for(;;){let e=n.indexOf(r,a);if(e<0)break;i.push([e,e+r.length]),a=e+Math.max(r.length,1)}return i.length>0?i:null}let n=In(t);if(n===null)return null;let r=[];for(let t of e.matchAll(n))t[0].length!==0&&t.index!==void 0&&r.push([t.index,t.index+t[0].length]);return r.length>0?r:null}var jn=`\0`,Mn=``;function Nn(e){return e.query!==jn&&(jn=e.query,Mn=e.query.toLowerCase()),Mn}var Pn=`\0`,Fn=null;function In(e){let t=`${e.matchCase?`1`:`0`}\0${e.query}`;if(t===Pn)return Fn;Pn=t;try{Fn=new RegExp(e.query,e.matchCase?`g`:`gi`)}catch{Fn=null}return Fn}function Ln(e,t){return An(e,t)!==null}var Rn=[{kind:`image`,label:`images`},{kind:`video`,label:`videos`},{kind:`document`,label:`documents`},{kind:`audio`,label:`audio`},{kind:`design`,label:`design_files`}],zn={image:new Set([`.jpg`,`.jpeg`,`.png`,`.gif`,`.webp`,`.bmp`,`.avif`,`.heic`,`.heif`,`.tif`,`.tiff`,`.svg`,`.ico`,`.tga`,`.dds`,`.hdr`,`.exr`,`.pcx`,`.dib`,`.jxl`,`.jpe`,`.jfif`,`.apng`]),video:new Set([`.mp4`,`.m4v`,`.mov`,`.wmv`,`.avi`,`.mkv`,`.webm`,`.mpg`,`.mpeg`,`.3gp`,`.3g2`,`.ts`,`.m2ts`,`.mts`,`.flv`,`.ogv`,`.asf`,`.vob`,`.rm`,`.rmvb`]),document:new Set([`.pdf`,`.xps`,`.oxps`,`.doc`,`.docx`,`.xls`,`.xlsx`,`.ppt`,`.pptx`,`.odt`,`.ods`,`.odp`]),audio:new Set([`.mp3`,`.m4a`,`.aac`,`.flac`,`.wav`,`.ogg`,`.oga`,`.opus`,`.wma`]),design:new Set([`.psd`,`.psb`,`.ai`,`.eps`])};function Bn(e){let t=Hn(e);for(let{kind:e}of Rn)if(zn[e].has(t))return e;return null}function Vn(e){return Bn(e)!==null}function Hn(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t).toLowerCase():``}var Un=(0,V.createContext)({places:{},useIcons:!1}),Wn=Un.Provider;function Gn(){return(0,V.useContext)(Un)}function Kn(e,t){return e.places[i(t)]}function qn(e,t,n){return Kn(e,t)?.name||n}var W=w(),Jn=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M3 10.5 12 3l9 7.5`}),(0,W.jsx)(`path`,{d:`M5.5 9.5V21h13V9.5`}),(0,W.jsx)(`path`,{d:`M9.5 21v-6h5v6`})]}),Yn=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2.5h7.5A2.5 2.5 0 0 1 21 10v7.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z`})}),Xn=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M6 3h8l4 4v14H6z`}),(0,W.jsx)(`path`,{d:`M14 3v4h4`})]}),Zn=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:7,rx:2,width:18,x:3,y:5}),(0,W.jsx)(`rect`,{height:7,rx:2,width:18,x:3,y:12}),(0,W.jsx)(`path`,{d:`M7 8.5h.01M7 15.5h.01`})]}),Qn=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`circle`,{cx:11,cy:11,r:7}),(0,W.jsx)(`path`,{d:`m20 20-3.5-3.5`})]}),$n=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M12 19V5`}),(0,W.jsx)(`path`,{d:`m5 12 7-7 7 7`})]}),er=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M20 11a8 8 0 1 0-2.3 5.7`}),(0,W.jsx)(`path`,{d:`M20 4v7h-7`})]}),tr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M12 5v14`}),(0,W.jsx)(`path`,{d:`M5 12h14`})]}),nr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M19 12H5`}),(0,W.jsx)(`path`,{d:`m12 19-7-7 7-7`})]}),rr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M5 12h14`}),(0,W.jsx)(`path`,{d:`m12 5 7 7-7 7`})]}),ir=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`currentColor`,...e,children:(0,W.jsx)(`path`,{d:`M9.2 4.6 19.8 12 9.2 19.4z`})}),ar=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`circle`,{cx:12,cy:12,r:3.2}),(0,W.jsx)(`path`,{d:`M19.5 13.6a7.6 7.6 0 0 0 0-3.2l1.7-1.3-1.9-3.3-2 .8a7.6 7.6 0 0 0-2.8-1.6L14.2 3h-3.8l-.3 2a7.6 7.6 0 0 0-2.8 1.6l-2-.8-1.9 3.3 1.7 1.3a7.6 7.6 0 0 0 0 3.2l-1.7 1.3 1.9 3.3 2-.8a7.6 7.6 0 0 0 2.8 1.6l.3 2h3.8l.3-2a7.6 7.6 0 0 0 2.8-1.6l2 .8 1.9-3.3z`})]}),or=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M9 3h6l-1 6 3 3H7l3-3z`}),(0,W.jsx)(`path`,{d:`M12 12v8`})]}),sr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M8.5 6h11M8.5 12h11M8.5 18h11`}),(0,W.jsx)(`path`,{d:`M4 6h.01M4 12h.01M4 18h.01`})]}),cr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:3.5,y:3.5,width:7,height:7,rx:1.5}),(0,W.jsx)(`rect`,{x:13.5,y:3.5,width:7,height:7,rx:1.5}),(0,W.jsx)(`rect`,{x:3.5,y:13.5,width:7,height:7,rx:1.5}),(0,W.jsx)(`rect`,{x:13.5,y:13.5,width:7,height:7,rx:1.5})]}),lr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`circle`,{cx:12,cy:12,r:8.5}),(0,W.jsx)(`path`,{d:`M12 7.6V12l3.1 2`})]}),ur=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:3.2,y:5,width:17.6,height:14,rx:2.4}),(0,W.jsx)(`path`,{d:`M8.4 9.8h5a3.1 3.1 0 0 1 0 6.2H8.2`}),(0,W.jsx)(`path`,{d:`M10.4 7.5 7.8 9.8l2.6 2.3`})]}),dr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M8 4h10.2A1.8 1.8 0 0 1 20 5.8v7.4`}),(0,W.jsx)(`rect`,{x:4,y:8.4,width:12.4,height:11.4,rx:2}),(0,W.jsx)(`path`,{d:`M8 12.2h4.4`})]}),fr=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`M3 12h3.8l2.3-5.5 3.8 11 2.3-5.5H21`})}),pr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M4 7h16`}),(0,W.jsx)(`path`,{d:`M9 7V4.5h6V7`}),(0,W.jsx)(`path`,{d:`M6.5 7l1 13h9l1-13`}),(0,W.jsx)(`path`,{d:`M10 11v6M14 11v6`})]}),mr=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`m5 12.5 4.5 4.5L19 6.5`})}),hr=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`m6 6 12 12M18 6 6 18`})}),G=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 128 128`,...e,children:[(0,W.jsxs)(`defs`,{children:[(0,W.jsxs)(`linearGradient`,{id:`yafm-icon-bg`,x1:0,x2:1,y1:0,y2:1,children:[(0,W.jsx)(`stop`,{offset:0,stopColor:`#4a7bf7`}),(0,W.jsx)(`stop`,{offset:1,stopColor:`#8b5cf6`})]}),(0,W.jsxs)(`linearGradient`,{id:`yafm-icon-line`,x1:0,x2:1,y1:0,y2:0,children:[(0,W.jsx)(`stop`,{offset:0,stopColor:`#6366f1`}),(0,W.jsx)(`stop`,{offset:1,stopColor:`#8b5cf6`})]})]}),(0,W.jsx)(`rect`,{fill:`url(#yafm-icon-bg)`,height:128,rx:30,width:128}),(0,W.jsx)(`path`,{d:`M34 46a9 9 0 0 1 9-9h18a9 9 0 0 1 9 9v6H34z`,fill:`#dbeafe`,opacity:.9}),(0,W.jsx)(`rect`,{fill:`#f8fafc`,height:44,rx:12,width:68,x:30,y:52}),(0,W.jsx)(`rect`,{fill:`url(#yafm-icon-line)`,height:7,rx:3.5,width:32,x:43,y:70})]}),K=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M6 3h9l4 4v14H6z`}),(0,W.jsx)(`path`,{d:`M15 3v4h4`}),(0,W.jsx)(`path`,{d:`M9 12h7M9 15h7M9 18h4`})]}),gr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`m8 8-4 4 4 4`}),(0,W.jsx)(`path`,{d:`m16 8 4 4-4 4`}),(0,W.jsx)(`path`,{d:`m13 5-2 14`})]}),_r=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:16,rx:2.5,width:18,x:3,y:4}),(0,W.jsx)(`circle`,{cx:8.5,cy:9.5,r:1.4}),(0,W.jsx)(`path`,{d:`m4 17 5-5 4 4 3-3 4 4`})]}),q=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:14,rx:2.5,width:14,x:3,y:5}),(0,W.jsx)(`path`,{d:`m17 10 4-2.5v9L17 14z`})]}),vr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M9 17V6l10-2v10`}),(0,W.jsx)(`circle`,{cx:6.5,cy:17.5,r:2.5}),(0,W.jsx)(`circle`,{cx:16.5,cy:15.5,r:2.5})]}),yr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:16,rx:2.5,width:16,x:4,y:4}),(0,W.jsx)(`path`,{d:`M12 4v3M12 10v2M12 15v2`})]}),br=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M6 3h9l4 4v14H6z`}),(0,W.jsx)(`path`,{d:`M15 3v4h4`}),(0,W.jsx)(`path`,{d:`M9 17v-5h1.5a1.5 1.5 0 0 1 0 3H9`})]}),xr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:16,rx:3,width:16,x:4,y:4}),(0,W.jsx)(`path`,{d:`m9 9 3 3-3 3M14 15h3`})]}),Sr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M6 20 12 4l6 16`}),(0,W.jsx)(`path`,{d:`M8.5 14h7`})]}),Cr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`ellipse`,{cx:12,cy:6.5,rx:7,ry:2.8}),(0,W.jsx)(`path`,{d:`M5 6.5v5c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8v-5`}),(0,W.jsx)(`path`,{d:`M5 11.5v5c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8v-5`})]}),wr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M6 3h8l4 4v14H6z`}),(0,W.jsx)(`path`,{d:`M9 12h6M9 15h6`})]}),Tr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:16,rx:2.5,width:16,x:4,y:4}),(0,W.jsx)(`path`,{d:`M4 9h16M4 15h16M10 4v16`})]}),Er=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:11,rx:2,width:16,x:4,y:4}),(0,W.jsx)(`path`,{d:`M12 15v4M8.5 21l3.5-3 3.5 3`})]}),Dr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M6 3h9l4 4v14H6z`}),(0,W.jsx)(`path`,{d:`M15 3v4h4`}),(0,W.jsx)(`path`,{d:`M9 12h6M9 15h6M9 18h3`})]}),Or=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:7,rx:1.6,width:7,x:3.5,y:3.5}),(0,W.jsx)(`rect`,{height:7,rx:1.6,width:7,x:13.5,y:3.5}),(0,W.jsx)(`rect`,{height:7,rx:1.6,width:7,x:3.5,y:13.5}),(0,W.jsx)(`rect`,{height:7,rx:1.6,width:7,x:13.5,y:13.5})]}),kr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M4 20h4L20 8l-4-4L4 16z`}),(0,W.jsx)(`path`,{d:`m14 6 4 4`})]}),Ar=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:3.5,y:4,width:17,height:11.5,rx:2}),(0,W.jsx)(`path`,{d:`M8.5 20h7M12 15.5V20`})]}),jr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2.5h7.5A2.5 2.5 0 0 1 21 10v7.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z`}),(0,W.jsx)(`path`,{d:`M8 12.5h8M8 15.5h5`})]}),Mr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M12 4v10`}),(0,W.jsx)(`path`,{d:`m8 10.5 4 4 4-4`}),(0,W.jsx)(`path`,{d:`M4.5 19.5h15`})]}),Nr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:16,rx:2.5,width:18,x:3,y:4}),(0,W.jsx)(`circle`,{cx:8.5,cy:9.5,r:1.4}),(0,W.jsx)(`path`,{d:`m4 17 5-5 4 4 3-3 4 4`})]}),Pr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M9 17V6l10-2v10`}),(0,W.jsx)(`circle`,{cx:6.5,cy:17.5,r:2.5}),(0,W.jsx)(`circle`,{cx:16.5,cy:15.5,r:2.5})]}),Fr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:14,rx:2.5,width:14,x:3,y:5}),(0,W.jsx)(`path`,{d:`m17 10 4-2.5v9L17 14z`})]}),Ir=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z`})}),Lr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M4 5.5c2.5-1.1 5.2-.9 8 1v14c-2.8-1.9-5.5-2.1-8-1z`}),(0,W.jsx)(`path`,{d:`M20 5.5c-2.5-1.1-5.2-.9-8 1v14c2.8-1.9 5.5-2.1 8-1z`})]}),Rr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:3.5,y:7.5,width:17,height:12,rx:2}),(0,W.jsx)(`path`,{d:`M9 7.5V5.8C9 4.8 9.8 4 10.8 4h2.4c1 0 1.8.8 1.8 1.8v1.7`}),(0,W.jsx)(`path`,{d:`M3.5 12.5c2.6 1.2 5.4 1.8 8.5 1.8s5.9-.6 8.5-1.8`})]}),zr=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z`})}),Br=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M7.5 8h9A4.5 4.5 0 0 1 21 12.5v.6a3.4 3.4 0 0 1-5.9 2.3L13.6 14h-3.2l-1.5 1.4A3.4 3.4 0 0 1 3 13.1v-.6A4.5 4.5 0 0 1 7.5 8z`}),(0,W.jsx)(`path`,{d:`M7.5 10.8v2.4M6.3 12h2.4`}),(0,W.jsx)(`circle`,{cx:16,cy:11.4,r:.7,fill:`currentColor`,stroke:`none`}),(0,W.jsx)(`circle`,{cx:17.6,cy:13,r:.7,fill:`currentColor`,stroke:`none`})]}),Vr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M4 8.5A1.5 1.5 0 0 1 5.5 7h2.1l1.2-2h6.4l1.2 2h2.1A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z`}),(0,W.jsx)(`circle`,{cx:12,cy:12.8,r:3.2})]}),Hr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:3.5,y:4.5,width:17,height:15,rx:2}),(0,W.jsx)(`path`,{d:`m7.2 9.8 2.6 2.4-2.6 2.4M12.8 15h4`})]}),Ur=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:4,y:4,width:16,height:6.4,rx:1.4}),(0,W.jsx)(`rect`,{x:4,y:13.6,width:16,height:6.4,rx:1.4}),(0,W.jsx)(`path`,{d:`M7.6 7.2h.01M7.6 16.8h.01`})]}),Wr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`m12 3 8 4.3v9.4L12 21l-8-4.3V7.3z`}),(0,W.jsx)(`path`,{d:`m4 7.3 8 4.4 8-4.4M12 11.7V21`})]}),Gr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`circle`,{cx:12,cy:12,r:8.5}),(0,W.jsx)(`path`,{d:`M3.5 12h17`}),(0,W.jsx)(`path`,{d:`M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.2-3.6-8.5S9.6 5.9 12 3.5z`})]}),Kr=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`M12 20.3S4 15.6 4 10.6a4.3 4.3 0 0 1 8-2.2 4.3 4.3 0 0 1 8 2.2c0 5-8 9.7-8 9.7z`})}),qr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z`}),(0,W.jsx)(`path`,{d:`M8.5 10.5h7`})]}),J=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,...e,children:[(0,W.jsx)(`rect`,{x:2.5,y:4.5,width:19,height:15,rx:2.5,fill:`none`,stroke:`currentColor`,strokeWidth:1.6}),(0,W.jsx)(`text`,{x:12,y:15.6,textAnchor:`middle`,fontFamily:`Segoe UI, Arial, sans-serif`,fontSize:8.5,fontWeight:700,fill:`currentColor`,stroke:`none`,children:`Aa
    `})]}),Jr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:8,y:8,width:12,height:12,rx:2}),(0,W.jsx)(`path`,{d:`M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2`})]}),Yr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`circle`,{cx:6,cy:6,r:2.5}),(0,W.jsx)(`circle`,{cx:6,cy:18,r:2.5}),(0,W.jsx)(`path`,{d:`M8 7.5 20 17M8 16.5 20 7`})]}),Xr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M9 4h6l1 2h3v14H5V6h3z`}),(0,W.jsx)(`path`,{d:`M9 12h6M9 16h6`})]}),Y=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M12 16V4`}),(0,W.jsx)(`path`,{d:`m7 9 5-5 5 5`}),(0,W.jsx)(`path`,{d:`M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5`})]}),Zr=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`M8 5.5v13l10-6.5z`})}),Qr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:3,y:4,width:18,height:16,rx:2}),(0,W.jsx)(`path`,{d:`M12 4v16`})]}),$r=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:3,y:4,width:18,height:16,rx:2}),(0,W.jsx)(`path`,{d:`M15 4v16`})]}),ei=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`currentColor`,...e,children:[(0,W.jsx)(`circle`,{cx:5,cy:12,r:1.6}),(0,W.jsx)(`circle`,{cx:12,cy:12,r:1.6}),(0,W.jsx)(`circle`,{cx:19,cy:12,r:1.6})]}),ti=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:10,rx:2,width:14,x:5,y:10}),(0,W.jsx)(`path`,{d:`M8 10V7a4 4 0 0 1 8 0v3`}),(0,W.jsx)(`path`,{d:`M12 14v2`})]}),ni=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M10 13a5 5 0 0 0 7.07 0l2.12-2.12a5 5 0 0 0-7.07-7.07L11 4.93`}),(0,W.jsx)(`path`,{d:`M14 11a5 5 0 0 0-7.07 0L4.81 13.12a5 5 0 0 0 7.07 7.07L13 19.07`})]}),ri=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z`}),(0,W.jsx)(`circle`,{cx:12,cy:12,r:3})]}),ii=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M10.6 5.2A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 3.9`}),(0,W.jsx)(`path`,{d:`M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7c1.9 0 3.6-.6 5.1-1.5`}),(0,W.jsx)(`path`,{d:`M9.9 9.9a3 3 0 0 0 4.2 4.2`}),(0,W.jsx)(`path`,{d:`m3 3 18 18`})]}),ai=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.83-.44-1.12-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h1.99c3.05 0 5.56-2.5 5.56-5.55C21.97 6.01 17.46 2 12 2z`}),(0,W.jsx)(`path`,{d:`M13.5 6.5h.01M17.5 10.5h.01M8.5 7.5h.01M6.5 12.5h.01`})]}),X=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M20.5 13.3 11.2 4H4v7.2l9.3 9.3a1.4 1.4 0 0 0 2 0l5.2-5.2a1.4 1.4 0 0 0 0-2z`}),(0,W.jsx)(`path`,{d:`M8.2 8.2h.01`})]}),oi=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:2.5,y:5.5,width:19,height:13,rx:2.2}),(0,W.jsx)(`path`,{d:`M6.5 9.5h.01M10 9.5h.01M13.5 9.5h.01M17 9.5h.01M6.5 13h.01M17 13h.01M9 13.5h6`})]}),si=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:3.5,y:3.5,width:17,height:17,rx:4.5}),(0,W.jsx)(`path`,{d:`m12 7.2 1.5 3.3 3.3 1.5-3.3 1.5-1.5 3.3-1.5-3.3L7.2 12l3.3-1.5z`})]}),ci=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M4 7h16`}),(0,W.jsx)(`path`,{d:`M9.5 7V5.2c0-.7.5-1.2 1.2-1.2h2.6c.7 0 1.2.5 1.2 1.2V7`}),(0,W.jsx)(`path`,{d:`m6.6 7 .9 12a1.6 1.6 0 0 0 1.6 1.5h5.8a1.6 1.6 0 0 0 1.6-1.5l.9-12`}),(0,W.jsx)(`path`,{d:`m10.2 11.2 3.6 3.6M13.8 11.2l-3.6 3.6`})]}),li=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M8.5 20.5H20.5`}),(0,W.jsx)(`path`,{d:`m14.2 4.1 5.7 5.7a1.5 1.5 0 0 1 0 2.1l-6.3 6.3a1.5 1.5 0 0 1-2.1 0l-5.7-5.7a1.5 1.5 0 0 1 0-2.1l6.3-6.3a1.5 1.5 0 0 1 2.1 0z`}),(0,W.jsx)(`path`,{d:`m9.9 7.8 6.6 6.6`})]}),ui=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`circle`,{cx:6,cy:5,r:2.2}),(0,W.jsx)(`circle`,{cx:6,cy:19,r:2.2}),(0,W.jsx)(`circle`,{cx:18,cy:7,r:2.2}),(0,W.jsx)(`path`,{d:`M6 7.2v9.6`}),(0,W.jsx)(`path`,{d:`M18 9.2v.8a4 4 0 0 1-4 4H6`})]});function Z(e,t){return({size:n=t,...r})=>(0,W.jsx)(e,{"aria-hidden":!0,height:n,width:n,...r})}var di=Z(Jn,18),fi=Z(Yn,18),pi=Z(Xn,18),mi=Z(Zn,18),hi=Z(Qn,16),gi=Z($n,16),_i=Z(er,16),vi=Z(tr,16),yi=Z(nr,16),bi=Z(rr,16),xi=Z(ir,12),Si=Z(ar,18),Ci=Z(or,14),wi=Z(sr,14),Ti=Z(cr,14),Q=Z(ui,14),Ei=Z(lr,18),Di=Z(ur,16),Oi=Z(dr,16),ki=Z(fr,18),Ai=Z(pr,18),ji=Z(mr,14),Mi=Z(hr,14),Ni=Z(ri,14),Pi=Z(ii,14),Fi=Z(G,18),Ii=Z(K,18),Li=Z(gr,18),Ri=Z(_r,18),zi=Z(q,18),Bi=Z(vr,18),Vi=Z(yr,18),Hi=Z(br,18),Ui=Z(xr,18),Wi=Z(Sr,18),Gi=Z(Cr,18),Ki=Z(wr,18),qi=Z(Tr,18),Ji=Z(Er,18),Yi=Z(Dr,18),Xi=Z(Or,18),Zi=Z(kr,16),Qi=Z(Ar,18),$i=Z(jr,18),ea=Z(Mr,18),ta=Z(Nr,18),na=Z(Pr,18),ra=Z(Fr,18),ia=Z(Ir,18),aa=Z(Lr,18),oa=Z(Rr,18),sa=Z(zr,18),ca=Z(Br,18),la=Z(Vr,18),ua=Z(Hr,18),da=Z(Ur,18),fa=Z(Wr,18),pa=Z(Gr,18),ma=Z(Kr,18),ha=Z(qr,14),ga=Z(J,14),_a=Z(Jr,16),va=Z(Yr,16),ya=Z(Xr,16),ba=Z(Y,16),xa=Z(Zr,16),Sa=Z(Qr,16),Ca=Z($r,16),wa=Z(ei,16),Ta=Z(ti,14),Ea=Z(ai,18),Da=Z(X,18),Oa=Z(oi,18),ka=Z(si,18),Aa=Z(ci,18),ja=Z(li,18),Ma=Z(ni,14),Na={file:pi,folder:fi,text:Ii,code:Li,image:Ri,video:zi,audio:Bi,archive:Vi,pdf:Hi,executable:Ui,font:Wi,database:Gi,config:Ki,spreadsheet:qi,presentation:Ji,document:Yi},Pa={".png":`image`,".jpg":`image`,".jpeg":`image`,".gif":`image`,".webp":`image`,".bmp":`image`,".svg":`image`,".ico":`image`,".avif":`image`,".tif":`image`,".tiff":`image`,".mp4":`video`,".mkv":`video`,".avi":`video`,".mov":`video`,".webm":`video`,".wmv":`video`,".flv":`video`,".m4v":`video`,".mpg":`video`,".mpeg":`video`,".mp3":`audio`,".flac":`audio`,".wav":`audio`,".ogg":`audio`,".m4a":`audio`,".aac":`audio`,".wma":`audio`,".opus":`audio`,".zip":`archive`,".rar":`archive`,".7z":`archive`,".tar":`archive`,".gz":`archive`,".bz2":`archive`,".xz":`archive`,".zst":`archive`,".iso":`archive`,".cs":`code`,".js":`code`,".mjs":`code`,".ts":`code`,".tsx":`code`,".jsx":`code`,".py":`code`,".java":`code`,".kt":`code`,".rs":`code`,".go":`code`,".c":`code`,".h":`code`,".cpp":`code`,".hpp":`code`,".csproj":`code`,".sln":`code`,".json":`code`,".xml":`code`,".yml":`code`,".yaml":`code`,".toml":`code`,".sh":`code`,".ps1":`code`,".bat":`code`,".cmd":`code`,".lua":`code`,".html":`code`,".css":`code`,".scss":`code`,".txt":`text`,".md":`text`,".log":`text`,".rtf":`document`,".pdf":`pdf`,".doc":`document`,".docx":`document`,".odt":`document`,".pages":`document`,".xls":`spreadsheet`,".xlsx":`spreadsheet`,".csv":`spreadsheet`,".ods":`spreadsheet`,".ppt":`presentation`,".pptx":`presentation`,".odp":`presentation`,".exe":`executable`,".msi":`executable`,".com":`executable`,".appimage":`executable`,".dll":`executable`,".lnk":`executable`,".ttf":`font`,".otf":`font`,".woff":`font`,".woff2":`font`,".db":`database`,".sqlite":`database`,".sqlite3":`database`,".mdb":`database`,".ini":`config`,".cfg":`config`,".conf":`config`,".env":`config`,".properties":`config`};function Fa(e){let t=e.lastIndexOf(`.`);return t>0?Pa[e.slice(t).toLowerCase()]??`file`:`file`}function Ia({name:e,size:t}){let n=Na[e??`file`]??pi;return(0,W.jsx)(n,{size:t})}var La={file:`file`,folder:`folder`,text:`text_file`,code:`source_file`,image:`image`,video:`video_2`,audio:`audio`,archive:`archive`,pdf:`pdf`,executable:`application`,font:`font`,database:`database`,config:`configuration`,spreadsheet:`spreadsheet`,presentation:`presentation`,document:`document`};function Ra(e,t,n,r){let i=e.toLowerCase();if(i.endsWith(`.lnk`))return r(`shortcut`);if(i.endsWith(`.url`)||i.endsWith(`.website`))return r(`internet_shortcut`);if(n!=null)return r(t?`folder_link`:`symbolic_link`);if(t)return r(`folder`);let a=e.lastIndexOf(`.`),o=a>0&&a<e.length-1?e.slice(a+1).toUpperCase():``,s=r(La[Fa(e)]??`file`);return o.length>0?`${o} ${s}`:r(`file`)}var za=Date.now(),Ba=new Set,Va=null,Ha=()=>{za=Date.now();for(let e of Ba)e()};function Ua(e){return Ba.add(e),Va===null&&(Va=window.setInterval(Ha,1e3)),()=>{Ba.delete(e),Ba.size===0&&Va!==null&&(window.clearInterval(Va),Va=null)}}function Wa(){return za}function Ga({value:e}){let t=(0,V.useSyncExternalStore)(Ua,Wa);return(0,W.jsx)(W.Fragment,{children:o(e,t)})}var Ka=new Map,qa=new Map,Ja=0;function Ya(){try{let e=new URLSearchParams(window.location.search).get(`state`);if(!e)return;let t=e.replace(/-/g,`+`).replace(/_/g,`/`),n=Uint8Array.from(atob(t),e=>e.charCodeAt(0)),r=JSON.parse(new TextDecoder().decode(n));for(let[e,t]of Object.entries(r))typeof t==`string`&&Ka.set(e,t)}catch{}}function Xa(e){return T.available?Ka.get(e)??null:localStorage.getItem(e)}function Za(e,t){T.available?(Ka.set(e,t),qa.set(e,t),window.clearTimeout(Ja),Ja=window.setTimeout(Qa,200)):localStorage.setItem(e,t)}function Qa(){if(Ja=0,qa.size===0)return;let e=Object.fromEntries(qa);qa.clear(),T.request(`ui.state.set`,{entries:e}).catch(()=>void 0)}function $a(){if(qa.size===0)return;let e=Object.fromEntries(qa);qa.clear(),T.request(`ui.state.set`,{entries:e}).catch(()=>void 0)}function eo(e,t){let n=Xa(e);if(n===null||n===``)return t;let r=Number(n);return Number.isFinite(r)?r:t}function to(e,t){Za(e,String(t))}function no(e){try{return JSON.parse(Xa(e)??`null`)}catch{return null}}function ro(e,t){Za(e,JSON.stringify(t))}async function io(e,t,n){return T.available?(await T.request(`pick.open`,{mode:e,extensions:t,initial:n},2147483647))?.paths[0]??null:null}function ao(e){return io(`folder`,[],e??``)}function oo(e){return io(`file`,e??[],``)}async function so(e,t){if(!T.available)return{ok:!1,error:`Git is unavailable in the browser preview.`};try{return await T.request(t?`git.unstage`:`git.stage`,{paths:e})}catch(e){return{ok:!1,error:e instanceof Error?e.message:String(e)}}}async function co(e,t=0,n=50){if(!T.available)throw Error(`Git is unavailable in the browser preview.`);return await T.request(`git.log`,{path:e,skip:t,limit:n})}var lo=[{extension:`.txt`,label:`text_file`},{extension:`.md`,label:`markdown_file`},{extension:`.json`,label:`json_file`},{extension:`.html`,label:`html_file`},{extension:`.css`,label:`css_file`},{extension:`.js`,label:`java_script_file`},{extension:`.ts`,label:`type_script_file`},{extension:`.cs`,label:`c_file`},{extension:`.py`,label:`python_file`},{extension:`.bat`,label:`batch_file`},{extension:`.ps1`,label:`power_shell_file`},{extension:`.csv`,label:`csv_file`},{extension:`.xml`,label:`xml_file`},{extension:`.yml`,label:`yaml_file`}],uo=null,fo=0,po=new Set;function mo(){fo+=1;for(let e of po)e()}function ho(e){return po.add(e),()=>po.delete(e)}function go(){return fo}function _o(e){uo=e,mo()}function vo(){return(0,V.useSyncExternalStore)(ho,go,go),uo}var yo=f(),bo=re`
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
    background: rgba(var(--bg-rgb), var(--panel-alpha));
    backdrop-filter: var(--panel-blur);
    -webkit-backdrop-filter: var(--panel-blur);
    box-shadow: var(--shadow-panel);
`;function xo({x:e,y:t,items:n,quick:r=[],onClose:i}){let[a,o]=(0,V.useState)([]),s=(0,V.useRef)(void 0);if((0,V.useEffect)(()=>{let e=e=>e instanceof Element&&e.closest(`[data-yafm-menu]`)!==null,t=t=>{e(t.target)||i()},n=e=>{e.key===`Escape`&&i()},r=()=>i(),a=t=>{e(t.target)||i()};return window.addEventListener(`pointerdown`,t),window.addEventListener(`keydown`,n),window.addEventListener(`blur`,r),window.addEventListener(`resize`,r),window.addEventListener(`scroll`,a,!0),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`keydown`,n),window.removeEventListener(`blur`,r),window.removeEventListener(`resize`,r),window.removeEventListener(`scroll`,a,!0)}},[i]),(0,V.useEffect)(()=>()=>window.clearTimeout(s.current),[]),n.length===0&&r.length===0)return null;let c=Math.max(8,Math.min(e,window.innerWidth-280)),l=Math.max(8,Math.min(t,window.innerHeight-(n.length*32+76))),u=()=>window.clearTimeout(s.current),d=e=>{u(),s.current=window.setTimeout(()=>o(t=>t.slice(0,e)),180)},f=(e,t,n)=>{u();let r=e.currentTarget.getBoundingClientRect(),i=r.right+248>window.innerWidth?Math.max(8,r.left-248):r.right+4,a=Math.min(320,t.length*30+16),s=Math.max(8,Math.min(r.top,window.innerHeight-a-8));o(e=>[...e.slice(0,n),{items:t,left:i,top:s}])},p=e=>{i(),e.onSelect()},m=(e,t)=>{let n=[],r;return e.forEach((e,i)=>{e.group&&e.group!==r&&(n.length>0&&n.push((0,W.jsx)(jo,{},`group-rule-${i}`)),n.push((0,W.jsx)(Ao,{children:e.group},`group-${i}`)),r=e.group),e.separatorBefore&&n.length>0&&n.push((0,W.jsx)(jo,{},`rule-${i}`));let a=(e.children?.length??0)>0;n.push((0,W.jsxs)(Do,{$danger:e.danger,$depth:e.depth,"data-shortcut":e.shortcut,disabled:e.disabled,onClick:n=>{a?f(n,e.children,t):p(e)},onPointerEnter:a?n=>f(n,e.children,t):void 0,onPointerLeave:a?()=>d(t):void 0,role:`menuitem`,title:e.tooltip??e.label,type:`button`,children:[(0,W.jsx)(Oo,{children:e.loading?(0,W.jsx)(Mo,{}):e.icon}),(0,W.jsx)(ko,{children:e.label}),a?(0,W.jsx)(xi,{size:12}):e.checked&&(0,W.jsx)(ji,{size:12})]},`${e.label}-${i}`))}),n};return(0,yo.createPortal)((0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(So,{"data-yafm-menu":!0,onContextMenu:e=>e.preventDefault(),onPointerLeave:()=>d(0),role:`menu`,style:{left:c,top:l,maxHeight:Math.max(160,window.innerHeight-l-8)},children:[r.length>0&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(Co,{children:r.map((e,t)=>(0,W.jsxs)(wo,{$danger:e.danger,"data-shortcut":e.shortcut,disabled:e.disabled,onClick:()=>p(e),title:e.label,type:`button`,children:[(0,W.jsx)(To,{children:e.icon}),(0,W.jsx)(Eo,{children:e.label})]},`${e.label}-${t}`))}),(0,W.jsx)(jo,{})]}),m(n,0)]}),a.map((e,t)=>(0,W.jsx)(So,{"data-yafm-menu":!0,onPointerEnter:u,onPointerLeave:()=>d(t),role:`menu`,style:{left:e.left,minWidth:240,top:e.top,maxHeight:Math.max(160,window.innerHeight-e.top-8)},children:m(e.items,t+1)},`${t}-${e.left}-${e.top}`))]}),document.body)}var So=C.div`
    position: fixed;
    z-index: 5000;
    display: flex;
    flex-direction: column;
    min-width: 280px;
    max-height: calc(100vh - 16px);
    overflow-y: auto;
    padding: 6px;
    ${bo}
    ${He}
    transform-origin: top left;
`,Co=C.div`
    display: flex;
    gap: 2px;
    padding: 3px;
`,wo=C.button`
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
`,To=C.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
`,Eo=C.span`
    max-width: 66px;
    overflow: hidden;
    font-size: 10px;
    line-height: 1.2;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Do=C.button`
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
`,Oo=C.span`
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: var(--text-muted);

    img {
        display: block;
    }
`,ko=C.span`
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ao=C.div`
    padding: 7px 10px 3px;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--text-muted);
`,jo=C.span`
    display: block;
    height: 1px;
    margin: 4px 8px;
    background: var(--border-color);
`,Mo=C.span`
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
`;function No({menu:e,directory:t,target:n,targets:r,shortcuts:a,canPaste:o=!1,onClose:s,onOpen:c,onOpenFile:l,onSelectEntry:u,onOpenExternally:d,onRename:f,onDelete:p,onCopy:m,onPaste:h,onCreateFolder:g,onCreateFile:_,creationOnly:b=!1,onRefresh:x,onAddToTray:C,onAddFavorite:w,onRemoveFavorite:T,favoritePaths:E,onExtractArchive:O,onOpenAsArchive:k,onAddToStartMenu:ee,allowCompression:te=!1,platform:ne,onCompressTo:re,onArchiveCreated:ie,gitEntries:ae,onGitChanged:oe}){let A=D(),se=vo(),j=y(t),ce=ne===`windows`,[le,ue]=(0,V.useState)({verbs:[],safe:!0,loading:!1}),[de,fe]=(0,V.useState)({recommended:[],other:[],loading:!1}),[pe,me]=(0,V.useState)(null),he=(0,V.useRef)(0),ge=(0,V.useRef)(0),M=e?.paths.length===1,_e=e?.background?t?[t]:[]:e?.paths??[],ve=e?.background?t||null:M&&n?.isDirectory?n.path:null;if((0,V.useEffect)(()=>{if(!e){ue({verbs:[],safe:!0,loading:!1}),fe({recommended:[],other:[],loading:!1});return}let t=++he.current;ue({verbs:[],safe:!0,loading:ce&&_e.length>0&&!j}),ce&&_e.length>0&&!j&&Et(_e).then(e=>{he.current===t&&ue({...e,loading:!1})},()=>{he.current===t&&ue({verbs:[],safe:!0,loading:!1})});let r=++ge.current;!j&&M&&n&&ce?(fe({recommended:[],other:[],loading:!0}),_t(n.path).then(e=>{ge.current===r&&fe({...e,loading:!1})},()=>{ge.current===r&&fe({recommended:[],other:[],loading:!1})})):fe({recommended:[],other:[],loading:!1})},[e,M,n?.path,n?.isDirectory,_e.length,j]),(0,V.useEffect)(()=>{if(!e||j||!ve){me(null);return}let t=!0;return gt(ve).then(e=>{t&&me(e)},()=>{t&&me(null)}),()=>{t=!1}},[e,ve,j]),!e)return null;let N=[],ye=[],P=new Set((E??[]).map(i)),be=e.background?t?[t]:[]:e.paths,xe=be.length>0&&be.every(e=>P.has(i(e))),Se=(e.background?[]:r??(n?[n]:e.paths.map(e=>({path:e,isDirectory:!1})))).filter(e=>!e.isDirectory&&S(e.path)).map(e=>e.path),Ce=()=>n?we(n.path,n.isDirectory):`Archive`,we=(e,t)=>{let n=v(e);if(t)return n||`Archive`;let r=n.lastIndexOf(`.`);return r>0?n.slice(0,r):n||`Archive`},Te=async(e,n=Ce())=>{let r=await wt(e,{directory:t,name:n,format:`zip`,level:5});r.cancelled||(r.ok&&r.path?ie?.(r.path,!0):ke(r.error??A(`could_not_create_the_archive`)))},Ee=async e=>{try{await navigator.clipboard.writeText(e.join(`
`))}catch{}},F=new Map(Object.entries(ae??{}).map(([e,t])=>[e.toLowerCase(),t])),De=e=>F.get(v(e).toLowerCase())??null,Oe=async(e,t)=>{let n=await so(e,t);n.ok?oe?.():ke(n.error??A(`git_index_change_failed`))},Ae=async()=>{if(!ve||pe===null)return;let e=await ut(ve,!pe);e.ok?(me(e.enabled),x?.()):ke(e.error??A(`could_not_change_the_case_sensitivity`))},I=async(e,t,n,r,i=!1)=>{let a=n.replace(/[\\/]+$/,``),o=await z(e,t,`${a}\\${r}`);if(!i&&!o.ok&&/exist/i.test(o.error??``))for(let n=1;n<=9&&(o=await z(e,t,`${a}\\${Fo(r,n)}`),!o.ok&&/exist/i.test(o.error??``));n++);o.ok?x?.():ke(o.error??A(`could_not_create_the_link`))},je=async e=>{if(!n)return;let r=await ao(t);r&&await I(e,n.path,r,v(n.path),e.endsWith(`-copy`))},Me=async e=>{let n=se?.paths??[];for(let r of n){let n=e===`symbolic-file`&&r.isDirectory?`symbolic-folder`:e===`symbolic-folder`&&!r.isDirectory?`symbolic-file`:e;if(n===`hard`&&r.isDirectory)continue;let a=n===`smart-copy`||n===`smart-mirror`||n===`multi-version-smart-copy`||n===`hard-copy`||n===`symbolic-copy`;if(a&&!r.isDirectory)continue;let o=r.path.replace(/[\\/][^\\/]+$/,``),s=i(o)===i(t);await I(n,r.path,t,v(r.path),a&&!s)}},Ne=async e=>{let t=null;for(let n of e)t??=(await pt(n)).error;t?ke(t):x?.()},Pe=async e=>{let n=e===`file`?await oo():await ao();if(!n)return;let r=await pt(n,t);r.ok?x?.():ke(r.error??A(`could_not_create_the_shortcut`))},Fe=async()=>{let t=(await St(e?.paths??[])).filter(e=>e.exists).map(e=>({path:e.path,isDirectory:e.isDirectory}));t.length>0&&_o({paths:t})},Ie=()=>{let e=se?.paths??[];if(e.length===0)return[];let t=e.some(e=>!e.isDirectory),n=e.some(e=>e.isDirectory);return[{label:A(`cancel_selected_link`),icon:(0,W.jsx)(Mi,{size:14}),onSelect:()=>_o(null)},...t?[{label:A(`hard_link`),icon:(0,W.jsx)(pi,{size:14}),separatorBefore:!0,onSelect:()=>void Me(`hard`)}]:[],{label:A(`symbolic_link`),icon:(0,W.jsx)(pi,{size:14}),separatorBefore:!t,onSelect:()=>void Me(`symbolic-file`)},...n?[...ce?[{label:A(`directory_junction`),icon:(0,W.jsx)(fi,{size:14}),onSelect:()=>void Me(`junction`)}]:[],{label:A(`smart_copy`),icon:(0,W.jsx)(_a,{size:14}),separatorBefore:!0,onSelect:()=>void Me(`smart-copy`)},{label:A(`smart_mirror`),icon:(0,W.jsx)(_a,{size:14}),onSelect:()=>void Me(`smart-mirror`)},{label:A(`multi_version_smart_copy`),icon:(0,W.jsx)(_a,{size:14}),onSelect:()=>void Me(`multi-version-smart-copy`)},{label:A(`hardlink_copy`),icon:(0,W.jsx)(_a,{size:14}),separatorBefore:!0,onSelect:()=>void Me(`hard-copy`)},{label:A(`symbolic_link_copy`),icon:(0,W.jsx)(_a,{size:14}),onSelect:()=>void Me(`symbolic-copy`)}]:[]]};if(e.background){if(g&&ye.push({label:A(`new_folder`),icon:(0,W.jsx)(vi,{size:16}),shortcut:Tn(a.newFolder),onSelect:g}),_||g){let e=[];g&&(e.push({label:A(`folder`),icon:(0,W.jsx)(fi,{size:14}),onSelect:()=>g(!1)}),!j&&ce&&e.push({label:A(`case_sensitive_folder`),icon:(0,W.jsx)(ga,{size:14}),onSelect:()=>g(!0)})),_&&e.push(...lo.map((e,t)=>({label:`${A(e.label)} (${e.extension})`,icon:(0,W.jsx)(pi,{size:14}),separatorBefore:t===0,onSelect:()=>_(e.extension)}))),!j&&ce&&e.push({label:A(`shortcut_to_a_file`),icon:(0,W.jsx)(ba,{size:14}),separatorBefore:!0,onSelect:()=>void Pe(`file`)},{label:A(`shortcut_to_a_folder`),icon:(0,W.jsx)(fi,{size:14}),onSelect:()=>void Pe(`folder`)}),N.push({label:A(`new`),icon:(0,W.jsx)(vi,{size:14}),children:e,onSelect:()=>void 0})}if(j||N.push({label:A(`create_link`),icon:(0,W.jsx)(ba,{size:14}),disabled:!se,children:Ie(),onSelect:()=>void 0}),b)return(0,W.jsx)(xo,{items:N,onClose:s,quick:ye,x:e.x,y:e.y});!j&&c&&N.push({label:A(`open_in_new_tab`),icon:(0,W.jsx)(vi,{size:14}),onSelect:()=>c(t,!0)}),N.push({label:A(`copy_as_path`),icon:(0,W.jsx)(_a,{size:14}),onSelect:()=>void Ee([t])}),C&&N.push({label:A(`add_to_file_tray`),icon:(0,W.jsx)(fa,{size:14}),onSelect:()=>C([t])}),!j&&(xe?T:w)&&N.push({label:A(xe?`remove_from_favorites`:`add_to_favorites`),icon:xe?(0,W.jsx)(ha,{size:14}):(0,W.jsx)(ma,{size:14}),onSelect:()=>xe?T?.([t]):w?.([t])}),!j&&pe!==null&&N.push({label:A(`case_sensitive_names`),icon:(0,W.jsx)(ga,{size:14}),checked:pe,onSelect:()=>void Ae()}),!j&&te&&(N.push({label:A(`open_in_terminal`),icon:(0,W.jsx)(ua,{size:14}),onSelect:()=>void vt(t)}),N.push({label:A(ce?`show_in_explorer`:`show_in_file_manager`),icon:(0,W.jsx)(fi,{size:14}),separatorBefore:!0,onSelect:()=>void Mt(t)})),h&&ye.push({label:A(`paste`),icon:(0,W.jsx)(ya,{size:16}),disabled:!o,shortcut:Tn(a.paste),onSelect:()=>h(t)}),j||ye.push({label:A(`properties`),icon:(0,W.jsx)(Si,{size:16}),shortcut:Tn(a.properties),onSelect:()=>void dt([t])})}else{if(u&&N.push({label:A(`choose`),icon:(0,W.jsx)(ji,{size:14}),onSelect:()=>{u(n?e.paths.length>1?[...e.paths]:[n.path]:[...e.paths])}}),c&&N.push({label:A(`open`),icon:(0,W.jsx)(bi,{size:14}),onSelect:()=>{n?.isDirectory?c(n.path):n&&(d??l)?.(n.path)}}),n?.isDirectory&&(c&&N.push({label:A(`open_in_new_tab`),icon:(0,W.jsx)(vi,{size:14}),onSelect:()=>c(n.path,!0)}),h&&N.push({label:A(`paste_into_folder`),icon:(0,W.jsx)(ya,{size:14}),disabled:!o,onSelect:()=>h(n.path)}),j||N.push({label:A(`open_in_terminal`),icon:(0,W.jsx)(ua,{size:14}),onSelect:()=>void vt(n.path)})),!j&&M&&n&&!n.isDirectory&&k&&N.push({label:A(`open_as_archive`),icon:(0,W.jsx)(Vi,{size:14}),onSelect:()=>k(n.path)}),!j&&oe&&e.paths.length>0){let t=[],n=[];for(let r of e.paths){let e=De(r);e!==null&&e!==`!!`&&((e===`??`||e[1]!==`.`)&&n.push(r),e!==`??`&&e[0]!==`.`&&t.push(r))}let r=[];n.length>0&&r.push({label:A(`git_stage`),icon:(0,W.jsx)(Q,{size:14}),onSelect:()=>void Oe(n,!1)}),t.length>0&&r.push({label:A(`git_unstage`),icon:(0,W.jsx)(Q,{size:14}),onSelect:()=>void Oe(t,!0)}),r.length>0&&N.push({label:A(`git`),icon:(0,W.jsx)(Q,{size:14}),separatorBefore:!0,children:r,onSelect:()=>void 0})}if(!j&&Se.length>0&&O&&N.push({label:A(`extract_archive`),icon:(0,W.jsx)(Vi,{size:14}),separatorBefore:!0,children:[{label:A(`extract_here`),icon:(0,W.jsx)(Vi,{size:14}),onSelect:()=>O(Se,`here`)},{label:A(`extract_to_a_folder_named_after_the_archive`),icon:(0,W.jsx)(Vi,{size:14}),onSelect:()=>O(Se,`named`)},{label:A(`auto_extract_to_the_current_folder`),icon:(0,W.jsx)(Vi,{size:14}),onSelect:()=>O(Se,`auto`)},{label:A(`extract_here_and_delete`),icon:(0,W.jsx)(Vi,{size:14}),separatorBefore:!0,onSelect:()=>O(Se,`here-delete`)},{label:A(`extract_to_a_folder_and_delete_archive`),icon:(0,W.jsx)(Vi,{size:14}),onSelect:()=>O(Se,`named-delete`)},{label:A(`auto_extract_and_delete_archive`),icon:(0,W.jsx)(Vi,{size:14}),onSelect:()=>O(Se,`auto-delete`)},{label:A(`extract_to`),icon:(0,W.jsx)(fi,{size:14}),separatorBefore:!0,onSelect:()=>O(Se,`choose`)}],onSelect:()=>void 0}),ne===`windows`&&!j&&M&&n&&ee&&N.push({label:A(`add_to_start_menu`),icon:(0,W.jsx)(ia,{size:14}),separatorBefore:!0,children:[{label:A(`add_to_user_start_menu`),icon:(0,W.jsx)(ia,{size:14}),onSelect:()=>ee(n.path,`user`,!1)},{label:A(`pin_to_user_start_menu`),icon:(0,W.jsx)(Ci,{size:14}),onSelect:()=>ee(n.path,`user`,!0)},{label:A(`add_to_global_start_menu`),icon:(0,W.jsx)(pa,{size:14}),separatorBefore:!0,onSelect:()=>ee(n.path,`machine`,!1)},{label:A(`pin_to_global_start_menu`),icon:(0,W.jsx)(Ci,{size:14}),onSelect:()=>ee(n.path,`machine`,!0)}],onSelect:()=>void 0}),!j&&ce&&M&&n){let e=[];if(de.loading)e.push({label:A(`loading_apps`),loading:!0,disabled:!0,onSelect:()=>void 0});else{for(let t of de.recommended)e.push({label:t.name,group:A(`suggested_apps`),icon:t.icon?(0,W.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,W.jsx)(Ui,{size:14}),onSelect:()=>void jt(n.path,t.path).then(e=>{e||ft(n.path)})});for(let t of de.other)e.push({label:t.name,group:A(`other_apps`),icon:t.icon?(0,W.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,W.jsx)(Ui,{size:14}),onSelect:()=>void jt(n.path,t.path).then(e=>{e||ft(n.path)})})}e.push({label:A(`choose_another_app`),icon:(0,W.jsx)(Ui,{size:14}),separatorBefore:!0,onSelect:()=>void ft(n.path)}),N.push({label:A(`open_with_2`),icon:(0,W.jsx)(Ui,{size:14}),children:e,onSelect:()=>void ft(n.path)})}if(!j&&ne===`windows`&&e.paths.length>0&&N.push({label:A(`share`),icon:(0,W.jsx)(ba,{size:14}),separatorBefore:!0,onSelect:()=>void tt(e.paths).then(e=>{e.ok||ke(e.error??A(`could_not_open_the_share_sheet`))})}),j||N.push({label:A(`compress`),icon:(0,W.jsx)(Vi,{size:14}),separatorBefore:!0,children:[{label:A(`compress_to_zip`),icon:(0,W.jsx)(Vi,{size:14}),onSelect:()=>void Te(e.paths)},{label:A(`compress_to`),icon:(0,W.jsx)(Vi,{size:14}),onSelect:()=>re?.(e.paths,Ce())}],onSelect:()=>void 0}),!j&&(e?.paths.length??0)>0){let e=[{label:A(`select_link_source`),icon:(0,W.jsx)(ba,{size:14}),onSelect:()=>void Fe()},...se?[{label:A(`cancel_selected_link`),icon:(0,W.jsx)(Mi,{size:14}),onSelect:()=>_o(null)}]:[],...M&&n?n.isDirectory?[{label:A(`symbolic_link`),icon:(0,W.jsx)(fi,{size:14}),separatorBefore:!0,onSelect:()=>void je(`symbolic-folder`)},...ce?[{label:A(`directory_junction`),icon:(0,W.jsx)(fi,{size:14}),onSelect:()=>void je(`junction`)}]:[],{label:A(`smart_copy`),icon:(0,W.jsx)(_a,{size:14}),separatorBefore:!0,onSelect:()=>void je(`smart-copy`)},{label:A(`smart_mirror`),icon:(0,W.jsx)(_a,{size:14}),onSelect:()=>void je(`smart-mirror`)},{label:A(`multi_version_smart_copy`),icon:(0,W.jsx)(_a,{size:14}),onSelect:()=>void je(`multi-version-smart-copy`)},{label:A(`hardlink_copy`),icon:(0,W.jsx)(_a,{size:14}),separatorBefore:!0,onSelect:()=>void je(`hard-copy`)},{label:A(`symbolic_link_copy`),icon:(0,W.jsx)(_a,{size:14}),onSelect:()=>void je(`symbolic-copy`)}]:[{label:A(`symbolic_link`),icon:(0,W.jsx)(pi,{size:14}),separatorBefore:!0,onSelect:()=>void je(`symbolic-file`)},{label:A(`hard_link`),icon:(0,W.jsx)(pi,{size:14}),onSelect:()=>void je(`hard`)}]:[]];N.push({label:A(`create_link`),icon:(0,W.jsx)(ba,{size:14}),children:e,onSelect:()=>void 0})}!j&&ce&&e.paths.length>0&&N.push({label:A(`create_shortcut`),icon:(0,W.jsx)(ba,{size:14}),onSelect:()=>void Ne(e.paths)}),!j&&n?.isDirectory&&pe!==null&&N.push({label:A(`case_sensitive_names`),icon:(0,W.jsx)(ga,{size:14}),checked:pe,onSelect:()=>void Ae()}),N.push({label:A(`copy_as_path`),icon:(0,W.jsx)(_a,{size:14}),onSelect:()=>void Ee(e.paths)}),C&&N.push({label:A(`add_to_file_tray`),icon:(0,W.jsx)(fa,{size:14}),onSelect:()=>C(e.paths)}),!j&&(xe?T:w)&&N.push({label:A(xe?`remove_from_favorites`:`add_to_favorites`),icon:xe?(0,W.jsx)(ha,{size:14}):(0,W.jsx)(ma,{size:14}),onSelect:()=>xe?T?.(be):w?.(be)}),j||N.push({label:A(ce?`show_in_explorer`:`show_in_file_manager`),icon:(0,W.jsx)(fi,{size:14}),separatorBefore:!0,onSelect:()=>void Mt(be[0])}),m&&ye.push({label:A(`cut`),icon:(0,W.jsx)(va,{size:16}),shortcut:Tn(a.cut),onSelect:()=>m(e.paths,!0)},{label:A(`copy`),icon:(0,W.jsx)(_a,{size:16}),shortcut:Tn(a.copy),onSelect:()=>m(e.paths,!1)}),M&&n&&f&&ye.push({label:A(`rename`),icon:(0,W.jsx)(Zi,{size:16}),shortcut:Tn(a.rename),onSelect:()=>f(n.path)}),p&&ye.push({label:A(`delete`),icon:(0,W.jsx)(Ai,{size:16}),danger:!0,shortcut:Tn(a.delete),onSelect:()=>p(e.paths)}),j||ye.push({label:A(`properties`),icon:(0,W.jsx)(Si,{size:16}),shortcut:Tn(a.properties),onSelect:()=>void dt(e.paths)})}if(le.loading)N.push({label:A(`more_actions`),icon:(0,W.jsx)(Ui,{size:14}),loading:!0,disabled:!0,separatorBefore:!0,onSelect:()=>void 0});else if(le.verbs.length>0){let e={items:[],children:new Map};for(let t of le.verbs){let n=e;for(let e of t.groupPath??[]){let t=n.children.get(e);t||(t={items:[],children:new Map},n.children.set(e,t)),n=t}n.items.push(t)}let t=e=>{for(let t of e.items)if(t.groupIcon)return t.groupIcon;for(let n of e.children.values()){let e=t(n);if(e)return e}return null},n=e=>[...e.items.map(e=>({label:e.label,icon:(0,W.jsx)(Po,{source:e.icon}),disabled:!e.enabled,checked:e.checked,onSelect:()=>void At(_e,le.safe,e.verb,e.offset)})),...[...e.children.entries()].map(([e,r])=>({label:e,icon:(0,W.jsx)(Po,{source:t(r)}),children:n(r),onSelect:()=>void 0}))];N.push({label:A(le.safe?`more_actions`:`more_actions_extensions`),icon:(0,W.jsx)(Ui,{size:14}),separatorBefore:!0,children:n(e),onSelect:()=>void 0})}return(0,W.jsx)(xo,{items:N,onClose:s,quick:ye,x:e.x,y:e.y})}function Po({source:e}){if(!e)return null;if(e.startsWith(`data:`))return(0,W.jsx)(`img`,{alt:``,height:14,src:e,width:14});switch(e.startsWith(`icon:`)?e.slice(5):e){case`open`:return(0,W.jsx)(bi,{size:14});case`document`:return(0,W.jsx)(Yi,{size:14});case`cut`:return(0,W.jsx)(va,{size:14});case`copy`:return(0,W.jsx)(_a,{size:14});case`paste`:return(0,W.jsx)(ya,{size:14});case`trash`:return(0,W.jsx)(Ai,{size:14});case`pencil`:return(0,W.jsx)(Zi,{size:14});case`gear`:return(0,W.jsx)(Si,{size:14});case`star`:return(0,W.jsx)(ia,{size:14});case`pin`:return(0,W.jsx)(Ci,{size:14});case`executable`:return(0,W.jsx)(Ui,{size:14});case`share`:return(0,W.jsx)(ba,{size:14});case`arrow`:return(0,W.jsx)(bi,{size:14});default:return(0,W.jsx)(Fi,{size:14})}}function Fo(e,t){let n=e.lastIndexOf(`.`);return n>0?`${e.slice(0,n)} (${t})${e.slice(n)}`:`${e} (${t})`}function Io({value:e,options:t,onChange:n,disabled:r,width:i,icon:a,tooltip:o,zIndex:s=3200}){let c=D(),[l,u]=(0,V.useState)(null),d=(0,V.useRef)(null),f=t.find(t=>t.value===e)??t[0];return(0,V.useEffect)(()=>{if(!l)return;let e=()=>u(null),t=t=>{let n=t.target;n instanceof Node&&d.current?.contains(n)||n instanceof Element&&n.closest(`[data-select-menu]`)||e()},n=t=>{t.key===`Escape`&&e()};return window.addEventListener(`pointerdown`,t,!0),window.addEventListener(`keydown`,n,!0),window.addEventListener(`blur`,e),window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`pointerdown`,t,!0),window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`blur`,e),window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,e)}},[l]),(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(Lo,{$icon:a!==void 0,"aria-expanded":l!==null,"aria-haspopup":`listbox`,disabled:r,onClick:()=>{if(l){u(null);return}let e=d.current?.getBoundingClientRect();if(!e)return;let n=t.length*31+10,r=e.bottom+4+n>window.innerHeight;u({left:e.left,width:e.width,top:r?void 0:e.bottom+4,bottom:r?window.innerHeight-e.top+4:void 0})},ref:d,style:i&&!a?{width:i}:void 0,title:o??f?.title,type:`button`,children:[a===void 0?(0,W.jsx)(Ro,{children:f?.label??``}):(0,W.jsx)(zo,{children:a}),a===void 0&&(0,W.jsx)(Bo,{children:(0,W.jsx)(xi,{size:11})})]}),l&&(0,yo.createPortal)((0,W.jsx)(Vo,{"aria-label":c(`options`),"data-select-menu":`true`,$menuZIndex:s,role:`listbox`,style:{bottom:l.bottom,left:l.left,minWidth:l.width,top:l.top},children:t.map(t=>(0,W.jsxs)(Ho,{$active:t.value===e,"aria-selected":t.value===e,onClick:()=>{n(t.value),u(null)},role:`option`,title:t.title,type:`button`,children:[(0,W.jsx)(Uo,{children:t.label}),t.value===e&&(0,W.jsx)(ji,{size:11})]},t.value))}),document.body)]})}var Lo=C.button`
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
`,Ro=C.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,zo=C.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-secondary);
`,Bo=C.span`
    display: inline-flex;
    flex-shrink: 0;
    color: var(--text-muted);
    transform: rotate(90deg);
`,Vo=C.div`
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
`,Ho=C.button`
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
`,Uo=C.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Wo=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],Go=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],Ko=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],qo=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],Jo=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function Yo({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=D(),a=(0,V.useRef)(null),[o,s]=(0,V.useState)(e),[c,l]=(0,V.useState)(t),[u,d]=(0,V.useState)(`zip`),[f,p]=(0,V.useState)(`5`),[m,h]=(0,V.useState)(`default`),[g,_]=(0,V.useState)(`none`),[v,y]=(0,V.useState)(``),[b,x]=(0,V.useState)(`0`),[S,C]=(0,V.useState)(!1);(0,V.useEffect)(()=>{a.current?.focus(),a.current?.select();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),n()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[n]);let w=Wo.find(e=>e.value===u)??Wo[0],T=u===`zip`||u===`zipx`,E=g!==`none`,O=T||u===`7z`,k=u===`zip`||u===`7z`,ee=async()=>{if(S||!c.trim()||!o||E&&v.length===0)return;C(!0);let e=r({directory:o,name:c.trim(),format:u,level:w.level?Number(f):0,method:T?m:null,encryption:O?g:`none`,password:E?v:void 0,splitSize:k?Number(b):0});n(),await e};return(0,yo.createPortal)((0,W.jsx)(Xo,{onPointerDown:e=>{e.target===e.currentTarget&&!S&&n()},children:(0,W.jsxs)(Zo,{"aria-modal":`true`,role:`dialog`,children:[(0,W.jsx)(Qo,{children:i(`compress_to`)}),(0,W.jsxs)($o,{children:[(0,W.jsx)(es,{children:i(`archive_name`)}),(0,W.jsx)(ts,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&ee()}}),(0,W.jsx)(ns,{children:w.extension})]}),(0,W.jsxs)($o,{children:[(0,W.jsx)(es,{children:i(`format`)}),(0,W.jsx)(Io,{onChange:e=>d(e),options:Wo.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),(0,W.jsxs)($o,{children:[(0,W.jsx)(es,{children:i(`method`)}),(0,W.jsx)(Io,{disabled:!T,onChange:h,options:Go.map(e=>({...e,label:i(e.label)})),value:T?m:`default`,width:236,zIndex:3700})]}),(0,W.jsxs)($o,{children:[(0,W.jsx)(es,{children:i(`encryption`)}),(0,W.jsx)(Io,{disabled:!O,onChange:e=>{_(e),e===`none`&&y(``)},options:Ko.map(e=>({...e,label:i(e.label)})),value:O?g:`none`,width:236,zIndex:3700})]}),E&&(0,W.jsxs)($o,{children:[(0,W.jsx)(es,{children:i(`password`)}),(0,W.jsx)(ts,{autoFocus:!0,onChange:e=>y(e.target.value),type:`password`,value:v})]}),(0,W.jsxs)($o,{children:[(0,W.jsx)(es,{children:i(`split_volumes`)}),(0,W.jsx)(Io,{disabled:!k,onChange:x,options:qo.map(e=>({...e,label:i(e.label)})),value:k?b:`0`,width:236,zIndex:3700})]}),(0,W.jsxs)($o,{children:[(0,W.jsx)(es,{children:i(`compression_level`)}),(0,W.jsx)(Io,{disabled:!w.level,onChange:p,options:Jo.map(e=>({...e,label:i(e.label)})),value:w.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,W.jsxs)($o,{$stack:!0,children:[(0,W.jsx)(es,{children:i(`destination`)}),(0,W.jsxs)(rs,{children:[(0,W.jsx)(is,{title:o,children:o}),(0,W.jsx)(os,{disabled:S,onClick:()=>void ao(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,W.jsxs)(as,{children:[(0,W.jsx)(os,{disabled:S,onClick:n,type:`button`,children:i(`cancel`)}),(0,W.jsx)(ss,{disabled:S||!c.trim()||E&&v.length===0,onClick:()=>void ee(),type:`button`,children:i(S?`compressing`:`compress`)})]})]})}),document.body)}var Xo=C.div`
    position: fixed;
    inset: 0;
    z-index: 3600;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    ${L}
`,Zo=C.div`
    width: min(490px, 100%);
    padding: 18px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ze}
`,Qo=C.h2`
    margin: 0 0 18px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,$o=C.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,es=C.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,ts=C.input`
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
`,ns=C.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,rs=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,is=C.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,as=C.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 20px;
`,os=C.button`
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
`,ss=C(os)`
    border-color: rgba(var(--accent-rgb), 0.45);
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--text-primary);
`;function cs({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=D(),o=(0,V.useRef)(null);return(0,V.useEffect)(()=>{o.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),r()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[r]),(0,yo.createPortal)((0,W.jsx)(us,{onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,W.jsxs)(ds,{role:`alertdialog`,"aria-modal":`true`,children:[(0,W.jsx)(fs,{children:a(`the_program_is_running`)}),(0,W.jsx)(ps,{children:t}),(0,W.jsx)(ms,{children:e.map(e=>(0,W.jsx)(ls,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,W.jsxs)(Ss,{children:[(0,W.jsx)(Cs,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,W.jsx)(Cs,{$primary:!0,onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function ls({program:e,title:t}){let n=Be(e.path,!1,!0);return(0,W.jsxs)(hs,{title:e.path,children:[(0,W.jsx)(gs,{children:n?(0,W.jsx)(_s,{alt:``,src:n}):(0,W.jsx)(vs,{})}),(0,W.jsxs)(ys,{children:[(0,W.jsx)(bs,{children:e.name}),(0,W.jsx)(xs,{children:t})]})]})}var us=C.div`
    position: fixed;
    inset: 0;
    z-index: 3600;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.76);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    ${L}
`,ds=C.div`
    width: min(520px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ze}
`,fs=C.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,ps=C.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,ms=C.div`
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
`,hs=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,gs=C.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,_s=C.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,vs=C.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,ys=C.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,bs=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,xs=C.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`,Ss=C.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,Cs=C.button`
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
`,ws=new Set([`mp4`,`webm`,`mkv`,`mov`,`m4v`,`avi`,`wmv`,`ogv`]),Ts=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),Es=new Set([`png`,`jpg`,`jpeg`,`jfif`,`jpe`,`gif`,`webp`,`bmp`,`avif`,`ico`,`svg`,`apng`]),Ds=new Set([`tif`,`tiff`,`psd`,`psb`,`tga`,`dds`,`hdr`,`exr`,`pcx`,`dib`,`jxl`]),Os=new Set([...Es,...Ds]),ks=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig`.split(`.`));function As({info:e,width:t,onWidth:n,open:r=!0,videoAudio:i,videoAutoplay:a,selectionNote:o,emptyNote:s}){let c=D(),[l,u]=(0,V.useState)(!1),[d,f]=(0,V.useState)(!1),[p,m]=(0,V.useState)(!1),[h,g]=(0,V.useState)(0),[_,v]=(0,V.useState)(0),[y,b]=(0,V.useState)(null),[x,S]=(0,V.useState)(!1),[C,w]=(0,V.useState)(!1),T=(0,V.useRef)(null),E=(0,V.useRef)(null),O=(0,V.useRef)(null),k=(0,V.useRef)(null),[ee,te]=(0,V.useState)(()=>{let e=eo(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))}),ne=r?e?.path??null:null,re=Ae(ne),ie=e?js(e.name):``,ae=!!e&&!e.isDirectory&&ws.has(ie),oe=!!e&&!e.isDirectory&&Ts.has(ie),A=!!e&&!e.isDirectory&&Os.has(ie),se=!!e&&!e.isDirectory&&ks.has(ie),j=!!e&&!e.isDirectory&&ie===`pdf`,ce=xe(ae?re:null,512,e?.modified??0),le=A&&Es.has(ie),ue=xe(A&&!le?re:null,1024,e?.modified??0),de=Me(le?re:null,e?.modified??0,ie),fe=Me(ae||oe?re:null,e?.modified??0,ie),pe=je(j?re:null,e?.modified??0),me=Be(!ae&&!oe&&!A&&!se&&!j?re:null,e?.isDirectory??!1);if((0,V.useEffect)(()=>{u(!1),f(!1),m(!1),g(0),v(0),w(!1)},[ne]),(0,V.useEffect)(()=>{if(!re||!se){b(null),S(!1);return}let e=!0;return S(!0),b(null),_e(re).then(t=>{e&&(b(t),S(!1))},()=>{e&&(b({text:null,truncated:!1,error:c(`could_not_read_this_file`)}),S(!1))}),()=>{e=!1}},[re,se]),!e&&!s)return null;let he=e=>{O.current={x:e.clientX,width:E.current?.getBoundingClientRect().width??t},e.currentTarget.setPointerCapture(e.pointerId)},ge=e=>{let t=O.current;t&&n(Math.max(220,t.width+t.x-e.clientX))},M=e=>{O.current=null,e.currentTarget.releasePointerCapture(e.pointerId)},ve=e=>{k.current={y:e.clientY,height:ee},e.currentTarget.setPointerCapture(e.pointerId)},N=e=>{let t=k.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);te(n),to(`yafm.preview.media.height`,n)},ye=e=>{k.current=null,e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,W.jsxs)(Ns,{$open:r,children:[r&&(0,W.jsx)(Ps,{onPointerDown:he,onPointerMove:ge,onPointerUp:M,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,W.jsx)(Fs,{ref:E,style:{width:r?t:0},children:(0,W.jsxs)(Is,{children:[(0,W.jsx)(fi,{size:56}),(0,W.jsx)(`span`,{children:s})]})})]});let P=()=>{let e=T.current;e&&(e.paused?e.play().catch(()=>void 0):e.pause())};return(0,W.jsxs)(Ns,{$open:r,children:[r&&(0,W.jsx)(Ps,{onPointerDown:he,onPointerMove:ge,onPointerUp:M,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,W.jsxs)(Fs,{ref:E,style:{width:r?t:0},children:[(0,W.jsx)(Ls,{style:{height:ee},children:ae&&fe&&!l?(0,W.jsxs)(zs,{onPointerEnter:()=>m(!0),onPointerLeave:()=>m(!1),children:[(0,W.jsx)(`video`,{autoPlay:a,controls:!1,muted:!i,onClick:P,onDurationChange:e=>g(e.currentTarget.duration||0),onError:()=>u(!0),onLoadedMetadata:e=>{g(e.currentTarget.duration||0),v(e.currentTarget.currentTime)},onPause:()=>f(!1),onPlay:()=>f(!0),onTimeUpdate:e=>v(e.currentTarget.currentTime),playsInline:!0,poster:ce??void 0,preload:`metadata`,ref:T,src:fe}),(0,W.jsx)(Bs,{$visible:!d,onClick:P,title:c(`play`),type:`button`,children:(0,W.jsx)(xa,{size:28})}),(0,W.jsxs)(Vs,{$visible:p,onClick:e=>e.stopPropagation(),children:[(0,W.jsxs)(Hs,{children:[(0,W.jsx)(`span`,{children:Ms(_)}),(0,W.jsx)(`span`,{children:Ms(h)})]}),(0,W.jsx)(Us,{"aria-label":c(`seek`),max:h||0,min:0,onChange:e=>{let t=T.current;if(!t)return;let n=Number(e.target.value);t.currentTime=n,v(n)},step:.1,type:`range`,value:Math.min(_,h||0)})]})]}):oe&&fe?(0,W.jsx)(`audio`,{controls:!0,src:fe}):A&&(de??ue)?(0,W.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:de??ue}):j&&pe&&!C?(0,W.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>w(!0),src:pe}):j?(0,W.jsx)(pi,{size:64}):se?(0,W.jsx)(Ws,{children:x||!y?(0,W.jsx)(Ks,{children:c(`loading`)}):y.error?(0,W.jsx)(Ks,{children:y.error}):(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(Gs,{children:y.text}),y.truncated&&(0,W.jsx)(Ks,{children:c(`showing_the_first_256_kb`)})]})}):ae&&ce?(0,W.jsx)(`img`,{alt:``,src:ce}):me?(0,W.jsx)(`img`,{alt:``,src:me}):e.isDirectory?(0,W.jsx)(fi,{size:64}):(0,W.jsx)(pi,{size:64})}),(0,W.jsx)(Rs,{onDoubleClick:()=>{te(210),to(`yafm.preview.media.height`,210)},onPointerDown:ve,onPointerMove:N,onPointerUp:ye,title:c(`drag_to_resize_double_click_to_reset`)}),(0,W.jsxs)(qs,{children:[(0,W.jsx)(Js,{title:e.path,children:e.name}),o&&(0,W.jsx)(Ys,{children:o}),(0,W.jsx)(Xs,{children:e.fields.map(e=>(0,W.jsxs)(Zs,{children:[(0,W.jsx)(Qs,{children:e.label}),(0,W.jsx)($s,{title:e.value,children:e.time===void 0?e.value:(0,W.jsx)(Ga,{value:e.time})})]},e.label))})]})]})]})}function js(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}function Ms(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var Ns=C.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
`,Ps=C.div`
    width: 7px;
    flex-shrink: 0;
    border-left: 1px solid var(--border-color);
    cursor: col-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,Fs=C.aside`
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
`,Is=C.div`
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
`,Ls=C.div`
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
`,Rs=C.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,zs=C.div`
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
`,Bs=C.button`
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
`,Vs=C.div`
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
`,Hs=C.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,Us=C.input`
    width: 100%;
    height: 12px;
    margin: 0;
    accent-color: var(--accent-primary);
    cursor: pointer;
`,Ws=C.div`
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
    overflow: auto;
    padding: 10px 12px;
    background: rgba(var(--bg-rgb), 0.5);
`,Gs=C.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,Ks=C.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,qs=C.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
`,Js=C.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,Ys=C.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,Xs=C.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,Zs=C.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,Qs=C.span`
    color: var(--text-muted);
`,$s=C.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`,ec=[`quick`,`frequent`,`recent`,`home`,`drives`,`share`,`favorites`],tc=[...ec],nc={quick:`quick_access`,recent:`recent`,frequent:`frequent`,home:`home`,drives:`drives`,share:`shared`,favorites:`favorites`},rc={folder:e=>(0,W.jsx)(fi,{size:e}),home:e=>(0,W.jsx)(di,{size:e}),desktop:e=>(0,W.jsx)(Qi,{size:e}),documents:e=>(0,W.jsx)($i,{size:e}),downloads:e=>(0,W.jsx)(ea,{size:e}),pictures:e=>(0,W.jsx)(ta,{size:e}),music:e=>(0,W.jsx)(na,{size:e}),videos:e=>(0,W.jsx)(ra,{size:e}),drive:e=>(0,W.jsx)(mi,{size:e}),image:e=>(0,W.jsx)(Ri,{size:e}),video:e=>(0,W.jsx)(zi,{size:e}),audio:e=>(0,W.jsx)(Bi,{size:e}),text:e=>(0,W.jsx)(Ii,{size:e}),code:e=>(0,W.jsx)(Li,{size:e}),clock:e=>(0,W.jsx)(Ei,{size:e}),star:e=>(0,W.jsx)(ia,{size:e}),file:e=>(0,W.jsx)(pi,{size:e}),archive:e=>(0,W.jsx)(Vi,{size:e}),pdf:e=>(0,W.jsx)(Hi,{size:e}),executable:e=>(0,W.jsx)(Ui,{size:e}),font:e=>(0,W.jsx)(Wi,{size:e}),database:e=>(0,W.jsx)(Gi,{size:e}),config:e=>(0,W.jsx)(Ki,{size:e}),spreadsheet:e=>(0,W.jsx)(qi,{size:e}),presentation:e=>(0,W.jsx)(Ji,{size:e}),document:e=>(0,W.jsx)(Yi,{size:e}),app:e=>(0,W.jsx)(Fi,{size:e}),gear:e=>(0,W.jsx)(Si,{size:e}),pin:e=>(0,W.jsx)(Ci,{size:e}),trash:e=>(0,W.jsx)(Ai,{size:e}),overview:e=>(0,W.jsx)(Xi,{size:e}),book:e=>(0,W.jsx)(aa,{size:e}),briefcase:e=>(0,W.jsx)(oa,{size:e}),cloud:e=>(0,W.jsx)(sa,{size:e}),gamepad:e=>(0,W.jsx)(ca,{size:e}),camera:e=>(0,W.jsx)(la,{size:e}),terminal:e=>(0,W.jsx)(ua,{size:e}),server:e=>(0,W.jsx)(da,{size:e}),package:e=>(0,W.jsx)(fa,{size:e}),globe:e=>(0,W.jsx)(pa,{size:e}),heart:e=>(0,W.jsx)(ma,{size:e}),share:e=>(0,W.jsx)(da,{size:e}),favorites:e=>(0,W.jsx)(ma,{size:e})};function ic(e){return e.startsWith(`folder:`)?`folder`:e.split(`:`)[0]}function ac(e){let t=e?.overviewPanels,n=e?.overviewHidden??[],r=[...new Set(t??ec)].filter(e=>!n.includes(e)&&(e.startsWith(`folder:`)||tc.some(t=>e===t||e.startsWith(`${t}:`)))),i=e?.overviewTitles??{},a=e?.overviewViews??{},o=e?.overviewIcons??{},s=e?.overviewPinned??[`quick`,`frequent`,`recent`,`drives`];return r.map(t=>{let n=ic(t);return{id:t,kind:n,path:n===`folder`?t.slice(7):void 0,places:n===`quick`&&t!==`quick`?e?.panelPlaces?.[t]??[]:void 0,title:i[t]??(n===`folder`?t.slice(7).split(/[\\/]/).filter(Boolean).pop()??t:n===`home`?`home`:`${nc[n]??n}${oc(t)}`),view:a[t]===`grid`?`grid`:a[t]===`list`?`list`:n===`quick`?`grid`:`list`,icon:o[t],pinned:s.includes(t)}})}function oc(e){let t=e.split(`:`);return t.length>1?` ${t[1]}`:``}function sc({panel:e,size:t=16}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=Re(n);if(r)return(0,W.jsx)(`img`,{alt:``,src:r,style:{width:t,height:t,objectFit:`contain`}});let i=e.icon?rc[e.icon]:void 0;if(i)return(0,W.jsx)(W.Fragment,{children:i(t)});switch(e.kind){case`quick`:return(0,W.jsx)(fi,{size:t});case`recent`:return(0,W.jsx)(Ei,{size:t});case`frequent`:return(0,W.jsx)(ia,{size:t});case`drives`:return(0,W.jsx)(mi,{size:t});case`home`:return(0,W.jsx)(di,{size:t});case`share`:return(0,W.jsx)(da,{size:t});case`favorites`:return(0,W.jsx)(ma,{size:t});default:return(0,W.jsx)(fi,{size:t})}}function cc({place:e,size:t=18}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=Re(n);return r?(0,W.jsx)(`img`,{alt:``,height:t,src:r,style:{objectFit:`contain`},width:t}):e.icon&&rc[e.icon]?(0,W.jsx)(W.Fragment,{children:rc[e.icon](t)}):(0,W.jsx)(fi,{size:t})}var lc=`yafm.colors.saved`,uc=`yafm.colors.history`,dc=24,fc=16,pc=0,mc=new Set;function hc(e){let t=(e??``).trim().replace(/^#/,``).toLowerCase();return!/^[0-9a-f]{3}$/.test(t)&&!/^[0-9a-f]{6}$/.test(t)?null:`#${t.length===3?[...t].map(e=>e+e).join(``):t}`}function gc(e,t){let n=no(e),r=new Set,i=[];for(let e of n??[]){let n=hc(e);if(n&&!r.has(n)&&(r.add(n),i.push(n),i.length>=t))break}return i}function _c(){return gc(lc,dc)}function vc(){return gc(uc,fc)}function yc(){pc+=1;for(let e of mc)e()}function bc(e){let t=hc(e);t&&(ro(uc,[t,...vc().filter(e=>e!==t)].slice(0,fc)),yc())}function xc(e){let t=hc(e);t&&(ro(lc,[t,..._c().filter(e=>e!==t)].slice(0,dc)),yc())}function Sc(e){let t=hc(e);t&&(ro(lc,_c().filter(e=>e!==t)),yc())}function Cc(e){return mc.add(e),()=>{mc.delete(e)}}function wc(){let e=(0,V.useSyncExternalStore)(Cc,()=>pc);return(0,V.useMemo)(()=>({saved:_c(),history:vc()}),[e])}function Tc(e){let t=hc(e);return t?{r:Number.parseInt(t.slice(1,3),16),g:Number.parseInt(t.slice(3,5),16),b:Number.parseInt(t.slice(5,7),16)}:null}function Ec({r:e,g:t,b:n}){let r=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function Dc({r:e,g:t,b:n}){let r=e/255,i=t/255,a=n/255,o=Math.max(r,i,a),s=o-Math.min(r,i,a),c=0;return s!==0&&(c=o===r?60*((i-a)/s%6):o===i?60*((a-r)/s+2):60*((r-i)/s+4)),c<0&&(c+=360),{h:c,s:o===0?0:s/o,v:o}}function Oc({h:e,s:t,v:n}){let r=n*t,i=e/60,a=r*(1-Math.abs(i%2-1)),o=n-r,s=0,c=0,l=0;return i<1?[s,c]=[r,a]:i<2?[s,c]=[a,r]:i<3?[c,l]=[r,a]:i<4?[c,l]=[a,r]:i<5?[s,l]=[a,r]:[s,l]=[r,a],{r:(s+o)*255,g:(c+o)*255,b:(l+o)*255}}function kc({value:e,onChange:t,disabled:n=!1,title:r,ariaLabel:i,variant:a=`dot`}){let o=D(),s=(0,V.useRef)(null),c=(0,V.useRef)(null),l=(0,V.useRef)(null),u=(0,V.useRef)(!1),d=(0,V.useRef)(!1),[f,p]=(0,V.useState)(!1),[m,h]=(0,V.useState)(null),g=Tc(e)??{r:0,g:0,b:0},[_,v]=(0,V.useState)(()=>Dc(g)),[y,b]=(0,V.useState)(e),{saved:x,history:S}=wc(),C=Ec(Oc(_)),w=Oc(_),[T,E]=(0,V.useState)(()=>({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})),O=(0,V.useRef)(C);O.current=C;let k=(0,V.useCallback)(()=>{p(!1),d.current&&=(bc(O.current),!1)},[]),ee=e=>{v(e);let n=Ec(Oc(e));b(n),d.current=!0,t(n)},te=(e,t)=>{E(n=>({...n,[e]:t}));let n=Number(t);t.trim().length===0||!Number.isInteger(n)||n<0||n>255||ee(Dc({...w,[e]:n}))},ne=e=>E(t=>({...t,[e]:String(Math.round(w[e]))}));(0,V.useEffect)(()=>{if(f)return;let t=Tc(e);t&&(v(Dc(t)),b(e))},[e,f]),(0,V.useEffect)(()=>{E({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})},[C]),(0,V.useLayoutEffect)(()=>{if(!f||!s.current)return;let e=s.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.left,window.innerWidth-236-8)),n=e.bottom+6+322>window.innerHeight?Math.max(8,e.top-328):e.bottom+6;h({top:n,left:t})},[f]),(0,V.useEffect)(()=>{if(!f)return;let e=e=>{let t=e.target;c.current?.contains(t)||s.current?.contains(t)||k()},t=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),k())};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t,!0),window.addEventListener(`blur`,k),window.addEventListener(`resize`,k),document.addEventListener(`scroll`,k,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t,!0),window.removeEventListener(`blur`,k),window.removeEventListener(`resize`,k),document.removeEventListener(`scroll`,k,!0)}},[f,k]);let re=()=>{if(n)return;if(f){k();return}let t=Tc(e);t&&(v(Dc(t)),b(e)),p(!0)},ie=e=>{let t=l.current?.getBoundingClientRect();if(!t)return;let n=Math.max(0,Math.min(1,(e.clientX-t.left)/t.width)),r=1-Math.max(0,Math.min(1,(e.clientY-t.top)/t.height));ee({..._,s:n,v:r})},ae=e=>{let n=Tc(e);n&&(v(Dc(n)),b(e),O.current=e,d.current=!1,t(e),bc(e),p(!1))},oe=hc(e)??C;return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(Ac,{$variant:a,"aria-label":i??r,disabled:n,onClick:re,ref:s,title:r,type:`button`,children:(0,W.jsx)(jc,{$color:oe})}),f&&m&&(0,yo.createPortal)((0,W.jsxs)(Mc,{ref:c,style:{top:m.top,left:m.left},children:[(0,W.jsx)(Nc,{$hue:_.h,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),u.current=!0,ie(e)},onPointerMove:e=>{u.current&&ie(e)},onPointerUp:e=>{u.current=!1,e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},ref:l,children:(0,W.jsx)(Pc,{style:{left:`${_.s*100}%`,top:`${(1-_.v)*100}%`,background:oe}})}),(0,W.jsx)(Fc,{"aria-label":o(`color`),max:359,min:0,onChange:e=>ee({..._,h:Number(e.target.value)}),type:`range`,value:Math.round(_.h)}),(0,W.jsxs)(Ic,{children:[(0,W.jsx)(Lc,{"aria-label":o(`hex_color`),maxLength:7,onBlur:()=>b(C),onChange:e=>{let n=e.target.value;b(n);let r=hc(n),i=r?Tc(r):null;i&&(v(Dc(i)),d.current=!0,t(r))},spellCheck:!1,value:y}),(0,W.jsx)(Hc,{onClick:()=>xc(C),title:o(`save_color`),type:`button`,children:(0,W.jsx)(vi,{size:11})})]}),(0,W.jsx)(Rc,{children:[`r`,`g`,`b`].map(e=>(0,W.jsxs)(zc,{children:[(0,W.jsx)(Bc,{children:e.toUpperCase()}),(0,W.jsx)(Vc,{"aria-label":e.toUpperCase(),inputMode:`numeric`,maxLength:3,onBlur:()=>ne(e),onChange:t=>te(e,t.target.value),value:T[e]})]},e))}),x.length>0&&(0,W.jsxs)(Uc,{children:[(0,W.jsx)(Wc,{children:o(`saved_colors`)}),(0,W.jsx)(Gc,{children:x.map(e=>(0,W.jsxs)(Kc,{children:[(0,W.jsx)(qc,{$color:e,onClick:()=>ae(e),title:e,type:`button`}),(0,W.jsx)(Jc,{onClick:t=>{t.stopPropagation(),Sc(e)},title:o(`remove_saved_color`),type:`button`,children:(0,W.jsx)(Mi,{size:8})})]},e))})]}),S.length>0&&(0,W.jsxs)(Uc,{children:[(0,W.jsx)(Wc,{children:o(`color_history`)}),(0,W.jsx)(Gc,{children:S.map(e=>(0,W.jsx)(qc,{$color:e,onClick:()=>ae(e),title:e,type:`button`},e))})]})]}),document.body)]})}var Ac=C.button`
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
`,jc=C.span`
    width: 70%;
    height: 70%;
    border-radius: inherit;
    background: ${({$color:e})=>e};
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);
`,Mc=C.div`
    position: fixed;
    z-index: 3600;
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 236px;
    padding: 8px;
    ${bo}
    ${ze}
`,Nc=C.div`
    position: relative;
    height: 132px;
    border-radius: var(--radius-sm);
    cursor: crosshair;
    touch-action: none;
    background:
        linear-gradient(to top, #000, transparent),
        linear-gradient(to right, #fff, hsl(${({$hue:e})=>e} 100% 50%));
`,Pc=C.span`
    position: absolute;
    width: 12px;
    height: 12px;
    margin: -6px 0 0 -6px;
    border: 2px solid #fff;
    border-radius: 50%;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
    pointer-events: none;
`,Fc=C.input`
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
`,Ic=C.div`
    display: flex;
    gap: 5px;
`,Lc=C.input`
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
`,Rc=C.div`
    display: flex;
    gap: 5px;
`,zc=C.label`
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
`,Bc=C.span`
    color: var(--text-muted);
    font-size: 9px;
`,Vc=C.input`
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
`,Hc=C.button`    display: grid;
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
`,Uc=C.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,Wc=C.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,Gc=C.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
`,Kc=C.div`
    position: relative;
`,qc=C.button`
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
`,Jc=C.button`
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

    ${Kc}:hover & {
        display: grid;
    }

    &:hover {
        color: var(--text-primary);
    }
`,Yc=`#64748b`;function Xc(e){let t=e.replace(`#`,``);if(t.length!==6)return`#f9fafb`;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255>.62?`#0b0f19`:`#f9fafb`}function Zc({x:e,y:t,tags:n,allTags:r,colors:i,onChange:a,onClose:o}){let s=D(),[c,l]=(0,V.useState)(``),[u,d]=(0,V.useState)(`#2dd4bf`),f=(0,V.useRef)(null);(0,V.useEffect)(()=>{let e=e=>{e.target?.closest(`[data-tag-menu]`)||o()},t=e=>{e.key===`Escape`&&o()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`blur`,o),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`blur`,o)}},[o]);let p=[...new Set([...r,...n])].sort((e,t)=>e.localeCompare(t)),m=e=>i[e]??`#64748b`,h=e=>{a(n.includes(e)?n.filter(t=>t!==e):[...n,e])},g=(e,t)=>{a(n,{...i,[e]:t})},_=()=>{let e=c.trim();e.length!==0&&(a(n.includes(e)?n:[...n,e],{...i,[e]:u}),l(``))},v=Math.max(8,Math.min(e,window.innerWidth-272)),y=Math.max(8,Math.min(t+8,window.innerHeight-320));return(0,yo.createPortal)((0,W.jsxs)(Qc,{"data-tag-menu":`true`,ref:f,style:{left:v,top:y},children:[(0,W.jsxs)($c,{children:[(0,W.jsx)(`span`,{children:s(`tags`)}),(0,W.jsx)(el,{onClick:o,title:s(`close`),type:`button`,children:(0,W.jsx)(Mi,{size:11})})]}),(0,W.jsxs)(tl,{children:[p.length===0&&(0,W.jsx)(il,{children:s(`no_tags_yet`)}),p.map(e=>{let t=m(e),r=n.includes(e);return(0,W.jsxs)(nl,{children:[(0,W.jsx)(kc,{ariaLabel:s(`color_of_tag`,{tag:e}),title:s(`change_this_tag_s_color`),value:t,onChange:t=>g(e,t)}),(0,W.jsxs)(rl,{$color:t,$ink:Xc(t),$on:r,onClick:()=>h(e),type:`button`,children:[r&&(0,W.jsx)(ji,{size:11}),(0,W.jsx)(`span`,{children:e})]})]},e)})]}),(0,W.jsxs)(al,{children:[(0,W.jsx)(kc,{ariaLabel:s(`color_of_the_new_tag`),title:s(`color_of_the_new_tag`),value:u,onChange:d}),(0,W.jsx)(`input`,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_())},placeholder:s(`new_tag`),spellCheck:!1,value:c}),(0,W.jsx)(ol,{onClick:_,type:`button`,children:s(`add`)})]})]}),document.body)}var Qc=C.div`
    position: fixed;
    z-index: 80;
    width: 264px;
    padding: 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${ze}
`,$c=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 7px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-secondary);
`,el=C.button`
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
`,tl=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    max-height: 200px;
    overflow-y: auto;
`,nl=C.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,rl=C.button`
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
`,il=C.span`
    font-size: 11px;
    color: var(--text-muted);
`,al=C.div`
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
`,ol=C.button`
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
`;function sl({path:e,name:t,isDirectory:n,size:r=18}){let i=Be(e,n);return i?(0,W.jsx)(`img`,{alt:``,height:r,src:i,style:{objectFit:`contain`},width:r}):n?(0,W.jsx)(fi,{size:r}):(0,W.jsx)(Ia,{name:Fa(t),size:r})}var cl=`application/x-yafm-paths`,ll=[cl,`text/uri-list`];function ul(e){return e?.types.some(e=>ll.includes(e.toLowerCase()))??!1}function dl(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(cl);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(pl).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var fl=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function pl(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return fl?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function ml(e){return`file:///`+e.replace(/\\/g,`/`).split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`)}function hl(e,t,n=!0){e.dataTransfer.setData(cl,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(ml).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function gl({items:t,clipboardItems:n,clipboardMove:r,visible:i,position:a,currentDirectory:o,onPosition:s,onAdd:c,onRemove:l,onClear:u,onClose:d,onCopyToClipboard:f,onTransfer:p}){let m=D(),[h,g]=(0,V.useState)(()=>new Set),[_,v]=(0,V.useState)(!1),y=(0,V.useRef)(null),b=(0,V.useMemo)(()=>t.filter(e=>h.has(e.path)),[t,h]),x=(0,V.useMemo)(()=>n.filter(e=>h.has(e.path)),[n,h]),S=(0,V.useRef)(null);if((0,V.useEffect)(()=>{if(!i)return;let e=(e,t)=>{let n=S.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&ul(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=dl(t);n.length!==0&&(t.preventDefault(),c(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[i,c]),!i)return null;let C=new Set([...t,...n].map(e=>e.path)),w=C.size>0&&[...C].every(e=>h.has(e)),T=C.size,E=e=>{g(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},O=()=>{g(w?new Set:C)},k=e=>{y.current={x:e.clientX,y:e.clientY,left:a.x,top:a.y},e.currentTarget.setPointerCapture(e.pointerId),v(!0)},ee=e=>{let t=y.current;t&&s({x:Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),y:Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y))})},te=e=>{y.current&&(y.current=null,v(!1),e.currentTarget.releasePointerCapture(e.pointerId))},ne=()=>{let e=b.map(e=>e.path);e.length!==0&&(l(e),g(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},re=()=>{let e=b.map(e=>e.path);e.length!==0&&f(e)},ie=()=>{let e=new Map;for(let t of b)e.set(t.path,!0);for(let t of x)e.has(t.path)||e.set(t.path,r);let t=[...e].filter(([,e])=>e).map(([e])=>e),n=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&p(t,o,!0),n.length>0&&p(n,o,!1),g(new Set)},ae=(t,n)=>{let r=h.has(t.path);return(0,W.jsxs)(Ol,{$checked:r,draggable:!0,onClick:()=>E(t.path),onDragStart:e=>{hl(e,r&&h.size>0?[...new Set([...b,...x].map(e=>e.path))]:[t.path],n)},title:t.path,children:[(0,W.jsx)(kl,{$checked:r,onClick:e=>{e.stopPropagation(),E(t.path)},type:`button`,children:r&&(0,W.jsx)(ji,{size:8})}),(0,W.jsx)(sl,{isDirectory:t.isDirectory,name:t.name,path:t.path,size:16}),(0,W.jsxs)(Al,{children:[(0,W.jsx)(jl,{children:t.name}),(0,W.jsx)(Ml,{children:e(t.path)})]})]},`${n?`tray`:`clipboard`}:${t.path}`)},oe=e=>{ul(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,W.jsxs)(_l,{$dragging:_,"data-tray":`true`,ref:S,style:{left:a.x,top:a.y},onDragEnter:oe,onDragOver:oe,onDrop:e=>{let{paths:t}=dl(e);t.length>0&&(e.preventDefault(),c(t))},children:[(0,W.jsxs)(vl,{onPointerDown:k,onPointerMove:ee,onPointerUp:te,children:[(0,W.jsxs)(yl,{children:[(0,W.jsx)(fa,{size:12}),m(`tray`),(0,W.jsx)(bl,{children:T})]}),(0,W.jsxs)(xl,{onPointerDown:e=>e.stopPropagation(),children:[(0,W.jsx)(Sl,{onClick:O,title:m(w?`select_none`:`select_all`),type:`button`,children:m(w?`none`:`all`)}),(0,W.jsx)(Sl,{onClick:u,title:m(`remove_everything_from_the_tray`),type:`button`,children:m(`clear`)}),(0,W.jsx)(Cl,{onClick:d,title:m(`hide_the_tray`),type:`button`,children:(0,W.jsx)(Mi,{size:10})})]})]}),(0,W.jsxs)(wl,{children:[(0,W.jsxs)(El,{children:[m(`in_this_app`),(0,W.jsx)(bl,{children:t.length})]}),t.length===0&&(0,W.jsx)(Tl,{children:m(`drag_files_or_folders_here`)}),t.map(e=>ae(e,!0)),n.length>0&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(El,{$clipboard:!0,children:[m(`clipboard`),(0,W.jsx)(bl,{children:n.length}),r&&(0,W.jsx)(Dl,{children:m(`cut`)})]}),n.map(e=>ae(e,r))]})]}),(0,W.jsxs)(Nl,{children:[(0,W.jsx)(Pl,{$plain:!0,disabled:b.length===0,onClick:re,title:m(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:m(`to_clipboard`)}),(0,W.jsx)(Pl,{disabled:h.size===0||!o,onClick:ie,type:`button`,children:m(`move_here`)}),(0,W.jsx)(Pl,{$danger:!0,disabled:b.length===0,onClick:ne,type:`button`,children:m(`remove`)})]})]})}var _l=C.div`
    position: fixed;
    z-index: 55;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${bo}
    ${ze}
    overflow: hidden;
    user-select: none;
    cursor: ${({$dragging:e})=>e?`grabbing`:`default`};
    transition: box-shadow 160ms ease;
`,vl=C.div`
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
`,yl=C.span`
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
`,bl=C.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 400;
`,xl=C.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,Sl=C.button`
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
`,Cl=C.button`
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
`,wl=C.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,Tl=C.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,El=C.div`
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
`,Dl=C.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,Ol=C.div`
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
`,kl=C.button`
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
`,Al=C.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,jl=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ml=C.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Nl=C.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,Pl=C.button`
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
`,Fl=`yafm://share/`;function Il(e){return e.toLowerCase().startsWith(Fl)}function Ll(e){if(!Il(e))return null;let[t,n,...r]=e.slice(13).split(`/`);return!t||!n?null:{deviceId:decodeURIComponent(t),shareId:decodeURIComponent(n),path:r.map(decodeURIComponent).join(`/`)}}function Rl(e,t,n=``){let r=`${Fl}${encodeURIComponent(e)}/${encodeURIComponent(t)}`,i=n.split(`/`).filter(Boolean).map(encodeURIComponent).join(`/`);return i.length>0?`${r}/${i}`:r}function zl(e,t){let n=Ll(e);if(!n)return null;let r=t[`${n.deviceId}/${n.shareId}`]?.share??n.shareId,i=n.path.split(`/`).filter(Boolean).join(`/`);return i.length>0?`${r}/${i}`:r}var Bl={shares:[],webRunning:!1,webPort:0,urls:[],preferredUrl:null,deviceId:``,deviceName:``,fingerprint:``};async function Vl(){return T.available?await T.request(`share.list`):Bl}async function Hl(e,t){return T.available?await T.request(`share.add`,{path:e,mode:t}):Bl}async function Ul(e){return T.available?await T.request(`share.remove`,{id:e}):Bl}async function Wl(e,t){return T.available?await T.request(`share.mode`,{id:e,mode:t}):Bl}async function Gl(){return T.available?(await T.request(`share.peers`)).peers??[]:[]}async function Kl(){return T.available?(await T.request(`share.peers.refresh`)).peers??[]:[]}async function ql(e,t){T.available&&await T.request(`share.pair.start`,{host:e,port:t})}async function Jl(e,t){T.available&&await T.request(`share.pair.respond`,{requestId:e,accept:t})}async function Yl(e,t){T.available&&await T.request(`share.port`,{mode:t,port:e})}async function Xl(e,t=0){let n=Ll(e);if(!n||!T.available)throw Error(`This shared folder is only available in the desktop app.`);let r=await T.request(`share.browse`,{deviceId:n.deviceId,shareId:n.shareId,path:n.path,since:t});return{path:Rl(n.deviceId,n.shareId,r.path??n.path),parent:r.parent===null||r.parent===void 0?null:Rl(n.deviceId,n.shareId,r.parent),total:r.entries?.length??0,signature:r.signature??0,unchanged:r.unchanged??!1,entries:r.entries??[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}}}async function Zl(e){let t=Ll(e);if(!t||!T.available)throw Error(`This shared file is only available in the desktop app.`);let n=await T.request(`share.download`,{deviceId:t.deviceId,shareId:t.shareId,path:t.path});if(!n.localPath)throw Error(n.error??`The file could not be downloaded.`);return n.localPath}async function Ql(e){await M(await Zl(e))}async function $l(){return T.available?await T.request(`share.certificate`):null}async function eu(e,t){return await T.request(`share.certificate.import`,{path:e,password:t})}async function tu(){return await T.request(`share.certificate.reset`)}async function nu(){return T.available?(await T.request(`share.devices.clear`)).devices??[]:[]}async function ru(){return T.available?(await T.request(`share.devices.list`)).devices??[]:[]}async function iu(e,t,n){return T.available?(await T.request(`share.devices.set`,{id:e,state:t,permanent:n})).devices??[]:[]}async function au(e){return T.available?(await T.request(`share.devices.remove`,{id:e})).devices??[]:[]}async function ou(){return T.available?(await T.request(`share.access.status`)).hasPassword:!1}async function su(e){return T.available?(await T.request(`share.access.password`,{password:e})).hasPassword:!1}var cu=new Map,lu=new Set,uu=0;function du(){uu+=1;for(let e of lu)e()}function fu(e,t){t?cu.set(e,t):cu.delete(e),du()}function pu(e){return cu.has(e)}function mu(e,t,n){cu.get(e)?.(t,n)}function hu(e){return lu.add(e),()=>lu.delete(e)}function gu(){return uu}function _u(e){return(0,V.useSyncExternalStore)(hu,gu,gu),{available:pu(e),open:(t,n)=>mu(e,t,n)}}function vu(e){return[...cu.keys()].filter(t=>t===e||t.startsWith(`${e}:`))}function yu(e){return(0,V.useSyncExternalStore)(hu,gu,gu),{available:vu(e).length>0,open:(t,n)=>{let r=vu(e).at(-1);r&&mu(r,t,n)}}}var bu=200,xu=3e3,Su=[{id:`type`,label:`type`,width:150},{id:`size`,label:`size`,width:100},{id:`modified`,label:`modified`,width:150},{id:`created`,label:`created`,width:150},{id:`items`,label:`items`,width:70},{id:`linkCount`,label:`links`,width:70},{id:`linkStatus`,label:`link`,width:90},{id:`tags`,label:`tags`,width:150}],Cu=new Set,wu={},Tu=`yafm.columnWidths`,Eu=`yafm.reset-column-widths`,Du=64,Ou=720,ku=160,Au=190,ju=120;function Mu({listing:e,loading:t,error:r,find:i=kn,view:a,showImages:o,imageStripHeight:s=Au,onImageStripHeight:c,onSort:l,onSetTags:u,onOpen:f,onOpenFile:p,onSelectEntry:m,onOpenExternally:g,showCheckboxes:_=!0,openOnSingleClick:y=!1,shortcuts:x=mn(),enableShortcuts:S=!0,refreshToken:C=0,onRefresh:w,onRename:T,onClipboardChanged:E,cutPaths:O=Cu,onTransfer:k,onAddToTray:ee,platform:te,onAddFavorite:ne,onRemoveFavorite:re,favoritePaths:ie,onExtractArchive:ae,onOpenAsArchive:oe,onAddToStartMenu:A,onPaste:se,confirmDelete:j=!1,previewVideoAudio:ce=!1,previewVideoAutoplay:le=!1,showDetails:ue=!0,onPreviewInfo:de,onActivate:fe,groupOf:pe,onGridScroll:me,gridFooter:he,allowBackgroundMenu:ge=!0,readOnly:M=!1,onSelectionChange:_e,onSelectionCountChange:ve,selectionMenuRequest:N,selectionMenuId:ye,singleSelect:P=!1,pendingRename:be=null,pendingRenameToken:xe=0,selectMatchesToken:Se=0,onLoadMore:Ce,onLoadRest:we,onEnsureComplete:Te,busyPaths:Ee=wu}){let F=D(),De=Gn(),Oe=(0,V.useRef)(null),Ae=(0,V.useRef)(null),I=(0,V.useRef)(null),je=(0,V.useRef)(0),Me=(0,V.useRef)(null),Ne=(0,V.useRef)(null),Pe=(0,V.useRef)(0),Fe=(0,V.useRef)(null),[Ie,Le]=(0,V.useState)({top:0,height:640}),Re=(0,V.useRef)(null),L=(0,V.useRef)(null),ze=(0,V.useRef)(!1),Be=(0,V.useRef)(!1),Ve=(0,V.useRef)(null),He=(0,V.useRef)(null),[Ue,We]=(0,V.useState)(null),[Ge,qe]=(0,V.useState)(s),[Je,Ye]=(0,V.useState)(bu),[R,Xe]=(0,V.useState)(()=>new Set),[Ze,Qe]=(0,V.useState)(()=>no(Tu)??{}),$e=(0,V.useRef)(R),et=(0,V.useRef)([]);$e.current=R,(0,V.useEffect)(()=>_e?.([...R]),[R,_e]),(0,V.useEffect)(()=>ve?.(R.size),[R,ve]),(0,V.useEffect)(()=>{let e=N;if(!e||e.token===it.current)return;it.current=e.token;let t=[...$e.current].filter(e=>!dn(Ee,e));t.length!==0&&(rt({x:e.x,y:e.y,paths:t,background:!1}),ht().then(xt,()=>xt(!1)))},[Ee,N]);let[tt,rt]=(0,V.useState)(null),it=(0,V.useRef)(0),[at,ot]=(0,V.useState)(null),[st,ct]=(0,V.useState)(null),[lt,ut]=(0,V.useState)(null),ft=(0,V.useRef)(lt);ft.current=lt;let pt=(0,V.useRef)(0),mt=(0,V.useRef)(fe);mt.current=fe;let[gt,_t]=(0,V.useState)(()=>{let e=eo(`yafm.preview.width`,320);return e>=220?e:320}),z=(0,V.useCallback)(e=>{_t(e),to(`yafm.preview.width`,e)},[]),[bt,xt]=(0,V.useState)(!1),St=(0,V.useCallback)((e,t)=>{let n=[...$e.current];n.length!==0&&(rt({x:e,y:t,paths:n,background:!1}),ht().then(xt,()=>xt(!1)))},[]);(0,V.useEffect)(()=>{if(ye)return fu(ye,R.size>0?St:null),()=>fu(ye,null)},[ye,R,St]),(0,V.useEffect)(()=>{Xe(new Set),ut(null),rt(null),L.current=null},[e?.path]),(0,V.useEffect)(()=>{qe(s)},[s]),(0,V.useEffect)(()=>{Xe(new Set),ut(null),L.current=null},[C]);let Et=e=>{Re.current={y:e.clientY,height:Ge},e.currentTarget.setPointerCapture(e.pointerId)},Ot=e=>{let t=Re.current;if(!t)return;let n=Math.max(ju,Math.round(window.innerHeight*.7));qe(Math.min(n,Math.max(ju,t.height+t.y-e.clientY)))},kt=e=>{Re.current&&(Re.current=null,e.currentTarget.releasePointerCapture(e.pointerId),c?.(Ge))},At=()=>{qe(Au),c?.(Au)},jt=i.query.length>0,Mt=(0,V.useMemo)(()=>Su.filter(e=>a.columns?.includes(e.id)),[a.columns]),Pt=a.columns?.includes(`linkTarget`)??!1,Ft=(0,V.useCallback)(e=>Math.min(Ou,Math.max(Du,Ze[e.id]??e.width)),[Ze]),It=(0,V.useMemo)(()=>`minmax(160px, 1fr) ${Mt.map(e=>`${Ft(e)}px`).join(` `)}`.trim(),[Mt,Ft]),Lt=(0,V.useRef)(null),Rt=(0,V.useRef)(null),zt=()=>Math.floor(Rt.current?.getBoundingClientRect().width??ku),Bt=e=>{let t=Mt[0];t&&(e.preventDefault(),e.stopPropagation(),Lt.current={left:{id:t.id,start:Ft(t)},startX:e.clientX,nameStart:zt()})},Vt=(e,t)=>{let n=Mt[t],r=Mt[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),Lt.current={left:{id:n.id,start:Ft(n)},right:{id:r.id,start:Ft(r)},startX:e.clientX,nameStart:0})},Ht=e=>Qe(t=>{let n={...t};return delete n[e],ro(Tu,n),n});(0,V.useEffect)(()=>{let e=e=>{let t=Lt.current;if(!t)return;let n=e.clientX-t.startX;Qe(e=>{if(!t.right){let r=Math.max(0,t.nameStart-ku),i=Math.min(Math.min(Ou,t.left.start+r),Math.max(Du,t.left.start-n));return e[t.left.id]===i?e:{...e,[t.left.id]:i}}let r=t.left.start+t.right.start,i=Math.min(Ou,Math.max(Du,t.left.start+n)),a=Math.min(Math.min(Ou,r-Du),Math.max(Math.max(Du,r-Ou),i));return{...e,[t.left.id]:a,[t.right.id]:r-a}})},t=()=>{Lt.current&&(Lt.current=null,Qe(e=>(ro(Tu,e),e)))};return window.addEventListener(`pointermove`,e),window.addEventListener(`pointerup`,t),window.addEventListener(`pointercancel`,t),()=>{window.removeEventListener(`pointermove`,e),window.removeEventListener(`pointerup`,t),window.removeEventListener(`pointercancel`,t)}},[]),(0,V.useEffect)(()=>{let e=()=>Qe(()=>(ro(Tu,{}),{}));return window.addEventListener(Eu,e),()=>window.removeEventListener(Eu,e)},[]);let Ut=(0,V.useMemo)(()=>({query:i?.query??``,matchCase:i?.matchCase??!1,regex:i?.regex??!1}),[i?.query,i?.matchCase,i?.regex]),Wt=i?.mode??`dim`,Gt=(0,V.useDeferredValue)(Ut),Kt=(0,V.useRef)(null),H=(0,V.useMemo)(()=>{if(!e)return[];let t=e.git?new Map(Object.entries(e.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,n=e.repositories?new Set(e.repositories):null,r=[e.path,e.signature,e.ordered??!1,e.tags,e.git,e.repositories,a.sort===`size`||a.sort===`items`?e.folderSizes:null,a.sort===`size`||a.sort===`items`?e.counts:null,jt,Gt,Wt,De,a.sort,a.sortDescending,F,O],i=r=>{let i=r.isDirectory?Kn(De,r.fullPath):void 0,a=i?.name||r.name;return{entry:r,place:i,label:a,ranges:jt?An(a,Gt):null,tags:e.tags[r.name]??[],git:t?.get(r.name.toLowerCase())??null,repository:r.isDirectory&&(n?.has(r.name)??!1),cut:O.has(r.fullPath)}},o=Kt.current,s=o!==null&&r.length===o.shape.length&&r.every((e,t)=>e===o.shape[t]),c=o!==null&&s&&o.entries.length<=e.entries.length&&(o.entries.length===0||o.entries[0]===e.entries[0]&&o.entries[o.entries.length-1]===e.entries[o.entries.length-1]),l=e.ordered&&(a.sort===`modified`||a.sort===`created`),u=zu(a,e,F),d;if(c&&o!==null){let t=[];for(let n=o.entries.length;n<e.entries.length;n++){let r=i(e.entries[n]);jt&&Wt!==`dim`&&r.ranges===null||t.push(r)}d=l?t.length===0?o.rows:[...o.rows,...t]:t.length>4e3?Bu([...o.rows,...t],a,e,F):Vu(o.rows,t,u)}else{let t=e.entries.map(i).filter(e=>!jt||Wt===`dim`||e.ranges!==null);d=l?t:Bu(t,a,e,F)}return Kt.current={shape:r,entries:e.entries,rows:d},d},[e?.entries,e?.tags,e?.path,e?.signature,e?.ordered,e?.git,a.sort===`size`||a.sort===`items`?e?.folderSizes:null,a.sort===`size`||a.sort===`items`?e?.counts:null,jt,Gt,Wt,De,a.sort,a.sortDescending,F,O]);et.current=H,(0,V.useEffect)(()=>{Se!==0&&Xe(new Set(et.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[Se]);let qt=Math.max(40,a.iconSize+20),Jt=(Ce!==void 0||we!==void 0)&&!jt?Math.max(H.length,e?.total??0):H.length,Yt=Math.min(Math.max(0,Math.floor(Ie.top/qt)-4),Jt),Xt=Math.min(Jt,Yt+Math.ceil(Ie.height/qt)+10),Zt=Math.min(Xt,H.length),Qt=(0,V.useMemo)(()=>H.slice(Math.min(Yt,H.length),Zt),[H,Yt,Zt]),$t=Math.max(0,Xt-Math.max(Yt,H.length));(0,V.useEffect)(()=>{H.length===0||Jt<=H.length||(Yt>=H.length?we?we():Ce?.():Xt>=H.length&&Ce?.())},[Ce,we,H.length,Jt,Yt,Xt]),(0,V.useEffect)(()=>{let e=Ne.current;if(!e||a.mode!==`list`)return;e.scrollTop=0,Le({top:0,height:e.clientHeight});let t=()=>Le(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[a.mode]),(0,V.useEffect)(()=>{Le(e=>({...e,top:0})),Ne.current&&(Ne.current.scrollTop=0)},[e?.path]),(0,V.useEffect)(()=>{if(i.currentPath){if(a.mode===`list`){let e=H.findIndex(e=>e.entry.fullPath===i.currentPath),t=Ne.current;if(e<0||!t)return;let n=e*qt;(n<t.scrollTop||n+qt>t.scrollTop+t.clientHeight)&&(t.scrollTop=Math.max(0,n-t.clientHeight/2))}else Oe.current?.scrollIntoView({block:`nearest`})}},[i.currentPath,a.mode,H,qt]);let[en,tn]=(0,V.useState)({section:0,line:0}),[nn,rn]=(0,V.useState)({columns:0,header:44,gap:10,margin:22}),an=(0,V.useRef)(null),on=a.mode===`grid`,sn=(0,V.useMemo)(()=>{if(!on)return[];if(!pe)return Wu(H,Uu);let e=[];for(let t of H){let n=pe(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,rows:[t]}):r.rows.push(t)}return e},[H,on,pe]);(0,V.useLayoutEffect)(()=>{let e=Ve.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:nn.margin;rn(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,cn]=(0,V.useState)(0);(0,V.useEffect)(()=>{let e=Ve.current;if(!e||a.mode!==`grid`)return;let t=new ResizeObserver(()=>cn(e=>e+1));return t.observe(e),()=>t.disconnect()},[a.mode]);let ln=(0,V.useMemo)(()=>{let e=a.gridSize,t=Math.max(1,nn.columns),{header:n,gap:r,margin:i}=nn,o=0;return{items:sn.map((a,s)=>{let c=Math.ceil(a.rows.length/t),l=c===0?0:c*e+(c-1)*r,u={section:a,start:o,height:n+l};return o=u.start+u.height+(s===sn.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:o}},[sn,nn,a.gridSize]),un=(0,V.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=ln;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(en.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.rows.length/t)),u=Math.min(Math.max(en.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.rows.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,rows:c.section.rows.slice(l,l+d),total:c.section.rows.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[ln,en]),fn=(0,V.useRef)(null);(0,V.useLayoutEffect)(()=>{let e=Ve.current,t=an.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=rd(ln,Math.max(0,r-e.clientHeight/2));tn(e=>e.section===i.section&&e.line===i.line?e:i)},[ln.columns,ln.tile,ln.header,ln.gap,ln.margin]),(0,V.useLayoutEffect)(()=>{let e=fn.current,t=Ve.current,n=an.current;if(fn.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTop=Math.max(0,r+e.top-t.clientHeight/3)},[en]);let pn=(0,V.useRef)(0),hn=(0,V.useCallback)(e=>{pn.current===0&&(pn.current=requestAnimationFrame(()=>{pn.current=0;let t=an.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=un;if(r<a-2||r+i*1.5>a+o){let e=rd(ln,Math.max(0,r-i));tn(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&Ce?.()}))},[ln,un,Ce]);(0,V.useEffect)(()=>()=>{Pe.current!==0&&cancelAnimationFrame(Pe.current),pn.current!==0&&cancelAnimationFrame(pn.current)},[]);let gn=(0,V.useCallback)(e=>{for(let t=0;t<ln.items.length;t++){let r=ln.items[t].section.rows.findIndex(t=>n(t.entry.fullPath,e));if(r<0)continue;let i=Math.floor(r/ln.columns),a=ln.items[t].start+(i>0?ln.header+i*(ln.tile+ln.gap):0);return fn.current={top:a},tn({section:t,line:i}),!0}return!1},[ln]);(0,V.useEffect)(()=>{let e=Ae.current;if(!e||e.length===0)return;let t=e.filter(e=>H.some(t=>n(t.entry.fullPath,e)));if(t.length===0)return;Ae.current=null;let r=t[0],i=H.findIndex(e=>n(e.entry.fullPath,r));Xe(new Set(t)),L.current=r,a.mode===`list`&&Ne.current&&i>=0?Ne.current.scrollTop=Math.max(0,i*qt-Ne.current.clientHeight/2):gn(r)},[H,qt,a.mode,gn]),(0,V.useEffect)(()=>{fn.current=null,tn({section:0,line:0}),Ve.current&&(Ve.current.scrollTop=0)},[e?.path]),(0,V.useEffect)(()=>{en.section<sn.length||(fn.current=null,tn({section:0,line:0}),Ve.current&&(Ve.current.scrollTop=0))},[sn.length,en.section]),(0,V.useEffect)(()=>{i.currentPath&&a.mode===`grid`&&gn(i.currentPath)},[i.currentPath,gn,a.mode]);let _n=(0,V.useMemo)(()=>o?H.filter(e=>!e.entry.isDirectory&&Vn(e.entry.name)):[],[H,o]),vn=_n.length,yn=(0,V.useMemo)(()=>_n.map(e=>e.entry.fullPath),[_n]),bn=(0,V.useMemo)(()=>_n.slice(0,Je),[_n,Je]),xn=(0,V.useMemo)(()=>o?Wu(bn,Hu):[],[bn,o]),wn=(0,V.useMemo)(()=>xn.flatMap(e=>e.rows.map(e=>e.entry.fullPath)),[xn]),Tn=yn.filter(e=>R.has(e)).length,En=yn.length>0&&Tn===yn.length,On=Tn>0&&!En;(0,V.useEffect)(()=>{Ye(bu),I.current=null,window.clearTimeout(je.current)},[e?.path]),(0,V.useEffect)(()=>{o&&a.mode===`list`||(ze.current=!1)},[o,a.mode]);let jn=(0,V.useMemo)(()=>H.map(e=>e.entry.fullPath),[H]),Mn=(0,V.useMemo)(()=>on?sn.flatMap(e=>e.rows.map(e=>e.entry.fullPath)):jn,[jn,on,sn]),Nn=H.length>0&&R.size>=H.length,Pn=R.size>0&&!Nn,Fn=!Te||jt||(e?.entries.length??0)>=(e?.total??0),In=e=>{if(P)return;if(!Fn){I.current=e,Te?.(),window.clearTimeout(je.current),je.current=window.setTimeout(()=>{I.current&&(I.current=null,Xe(new Set(et.current.map(e=>e.entry.fullPath))))},xu);return}let t=e===`rows`?jn:yn;window.clearTimeout(je.current),I.current=null,Xe(new Set(t)),L.current=t[0]??null};(0,V.useEffect)(()=>{let e=I.current;if(!e||!Fn)return;window.clearTimeout(je.current),I.current=null;let t=e===`rows`?H.map(e=>e.entry.fullPath):yn;Xe(new Set(t)),L.current=t[0]??null},[yn,H,Fn]);let Ln=()=>{P||(Nn?qn():In(`rows`))},Rn=(0,V.useCallback)((e,t)=>{P||e.length===0||(Xe(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(L.current=e[0]??null))},[P]),zn=e?.path??``,Bn=(0,V.useCallback)((e,t)=>{if(P){L.current=t,Xe(new Set([t]));return}let n=e.ctrlKey||e.metaKey;Xe(r=>{if(e.shiftKey&&L.current!==null){let e=jn.indexOf(L.current),i=jn.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(jn[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),L.current=t,e}return L.current=t,new Set([t])})},[jn,P]),Hn=(0,V.useCallback)((e,t)=>{Be.current=!1,Bn(e,t)},[Bn]),Un=(0,V.useCallback)((e,t)=>{Be.current=!0,Bn(e,t)},[Bn]),Wn=(0,V.useCallback)(e=>{P?(L.current=e,Xe(new Set([e]))):(L.current=e,Xe(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[P]),qn=(0,V.useCallback)(()=>{L.current=null,Be.current=!1,I.current=null,window.clearTimeout(je.current),Xe(new Set)},[]);(0,V.useEffect)(()=>{if(xe===0||!be||pt.current===xe||!e?.entries.some(e=>e.fullPath===be))return;pt.current=xe,L.current=be,Xe(new Set([be])),ut({path:be,value:v(be)});let t=H.findIndex(e=>e.entry.fullPath===be),n=Ne.current;if(!(t<0||!n)){if(a.mode===`list`){let e=t*qt;n.scrollTop=Math.max(0,e-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(be)}"]`)?.scrollIntoView({block:`nearest`})})}},[Ne,e,be,xe,qt,H,a.mode]),(0,V.useEffect)(()=>{if(!lt)return;let e=H.findIndex(e=>e.entry.fullPath===lt.path),t=Ne.current;if(!(e<0||!t)){if(a.mode===`list`){let n=e*qt;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(lt.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[Ne,lt,qt,H,a.mode]);let Jn=(0,V.useCallback)(()=>rt(null),[]),Yn=(0,V.useCallback)((e,t)=>{dn(Ee,e.fullPath)||(e.isDirectory?f(e.fullPath,Sn(t)):p?.(e.fullPath,Sn(t)))},[Ee,f,p]),Xn=(0,V.useCallback)((e,t,n)=>{dn(Ee,e.fullPath)||We({entry:e,x:t,y:n})},[Ee]),Zn=(0,V.useRef)(null),Qn=(0,V.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path,r=R.has(n)?[...R]:[n];r.some(e=>dn(Ee,e))?e.preventDefault():hl(e,r)},[Ee,R]),$n=(0,V.useCallback)(e=>{if(!ul(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);Zn.current=t?.dataset.directory===`true`?t.dataset.path??zn:zn,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[zn]),er=(0,V.useCallback)(e=>{if(M)return;let{paths:t,move:n}=dl(e),r=Zn.current??zn;Zn.current=null,t.length!==0&&k&&(e.preventDefault(),k(t,r,!e.ctrlKey&&n))},[zn,k,M]),tr=(0,V.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),M||dn(Ee,t??zn)||!t&&!ge||t&&dn(Ee,t))return;let n=$e.current;t&&!n.has(t)&&Xe(new Set([t])),t&&(L.current=t);let r=t?n.has(t)?[...n]:[t]:[];rt({x:e.clientX,y:e.clientY,paths:r,background:!t}),ht().then(xt,()=>xt(!1))},[ge,Ee,zn]),nr=(0,V.useCallback)(()=>w?.(),[w]),rr=(e,t)=>{L.current=e,Xe(new Set([e])),t&&ut({path:e,value:v(e)}),nr()},ir=at&&(0,W.jsx)(Yo,{initialDirectory:zn,initialName:at.name,onCancel:()=>ot(null),onCompress:async e=>{let t=await wt(at.paths,e);return t.cancelled?!0:!t.ok||!t.path?(ke(t.error??F(`could_not_create_the_archive`)),!1):(rr(t.path,!1),!0)}}),ar=async(e,t=!1)=>{let n=e.filter(e=>!dn(Ee,e));if(n.length===0)return;let r=t;if(e.some(Il)){let t=[];for(let n of e)if(!Il(n))t.push(n);else{if(et.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){ke(F(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await Zl(n))}catch(e){ke(e instanceof Error?e.message:F(`the_file_could_not_be_copied`));return}}n=t,r=!1}await Dt(n,r)&&(xt(!0),E?.())},or=async e=>{if(!e||dn(Ee,e))return;let t=await Nt(e);t.cancelled||(t.ok?(Ae.current=t.created,nr(),se?.()):ke(F(`nothing_on_the_clipboard_could_be_pasted_here`)))},sr=async(e,t=!1)=>{if(!zn)return;let n=e===null?await yt(zn,t):await Ct(zn,e);!n.ok||n.path===null?ke(n.error??F(`could_not_create_the_item`)):(L.current=n.path,Xe(new Set([n.path])),ut({path:n.path,value:v(n.path)}),nr())},cr=e=>{dn(Ee,e.fullPath)||(Xe(new Set([e.fullPath])),L.current=e.fullPath,ut({path:e.fullPath,value:e.name}))},lr=(0,V.useCallback)(e=>ut(t=>t&&{...t,value:e}),[]),ur=(0,V.useCallback)(()=>ut(null),[]),dr=(0,V.useCallback)(async()=>{let e=ft.current;if(ut(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=et.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name||dn(Ee,e.path))return;let r=await B(e.path,t);r.ok?(qn(),r.path&&T?.(e.path,r.path),nr(),window.setTimeout(()=>nr(),250)):ke(r.error??F(`could_not_rename_the_entry`))},[Ee,qn,T,nr,F]),fr=async(e,t=!1)=>{let n=e.filter(e=>!dn(Ee,e));if(n.length===0||(t||j)&&!await pr(n,t))return;let r=t,i=await Tt(n,r);if(!i.ok&&i.needsPermanent){if(!await pr(n,!0))return;r=!0,i=await Tt(n,!0)}if(!i.ok&&i.needsRunningConfirm){if(!await mr(n,r,i.running??[],!1))return;i=await Tt(n,r,!0)}if(!i.ok&&!i.needsRunningConfirm&&(i.running?.length??0)>0)await mr(n,r,i.running??[],!0);else if(i.ok)qn(),nr();else{if(i.cancelled){nr();return}ke(i.error??F(r?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},pr=(0,V.useCallback)((e,t)=>new Promise(n=>ct({paths:e,permanent:t,resolve:n})),[]),mr=(0,V.useCallback)((e,t,n,r)=>new Promise(i=>ct({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),hr=(0,V.useCallback)(e=>{ct(t=>(t?.resolve(e),null))},[]),G=(0,V.useCallback)(()=>Be.current&&He.current!==null,[]),K=(0,V.useCallback)(()=>G()?wn:Mn,[G,wn,Mn]),gr=(0,V.useCallback)(e=>{let t=G(),n=t?He.current:a.mode===`grid`?Ve.current:Ne.current;if(!n||!t&&a.mode===`list`&&(e===`left`||e===`right`))return;let r=K();if(r.length===0)return;let i=L.current&&r.includes(L.current)?L.current:R.size===1?[...R][0]:null,o=[...n.querySelectorAll(`[data-path]`)],s=i?o.find(e=>e.dataset.path===i):void 0,c=i?r.indexOf(i):-1,l=e===`left`?-1:1,u;u=s?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:Pu(o,s.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):o[0]?.dataset.path??r[0],u&&(Xe(new Set([u])),L.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[K,R,G,a.mode]);(0,V.useEffect)(()=>{if(!S||tt)return;let e=e=>{if(Dn(e.target))return;mt.current?.();let t=Cn(e),n=[...R],r=n.length===1?H.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),gr(t.slice(5));else if(t===`home`||t===`end`){let n=K();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];Xe(new Set([r])),L.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else U(x,`copy`,t)&&i(()=>{n.length>0&&ar(n)}),!M&&U(x,`duplicate`,t)&&i(()=>{n.length!==0&&zn&&nt(n,zn,!1).then(e=>{e.ok&&(e.created.length>0&&Xe(new Set(e.created)),nr())})}),U(x,`cut`,t)&&i(()=>{n.length>0&&ar(n,!0)}),!M&&U(x,`paste`,t)&&i(()=>void or(zn)),!M&&U(x,`delete`,t)&&i(()=>{n.length>0&&fr(n)}),!M&&U(x,`deletePermanently`,t)&&i(()=>{n.length>0&&fr(n,!0)}),U(x,`selectAll`,t)&&i(()=>{In(ze.current&&o&&yn.length>0?`previews`:`rows`)}),U(x,`invertSelection`,t)&&i(()=>{Xe(new Set(jn.filter(e=>!R.has(e)))),L.current=jn[0]??null}),!M&&U(x,`rename`,t)&&r&&i(()=>void cr(r)),U(x,`open`,t)&&r&&!dn(Ee,r.fullPath)&&i(()=>{r.isDirectory?f(r.fullPath):p?.(r.fullPath)}),!M&&U(x,`newFolder`,t)&&i(()=>void sr(null)),!M&&U(x,`terminal`,t)&&i(()=>void vt(zn)),!M&&U(x,`properties`,t)&&i(()=>void dt(n.length>0?n:zn?[zn]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[jn,Ee,ar,sr,zn,S,tt,f,p,K,or,yn,M,fr,cr,H,R,x,o,gr]);let _r=st?.running?(0,W.jsx)(cs,{confirmLabel:st.permanent?F(`delete`):F(`move`),message:st.blocked?F(`programs_are_using_target_close_them_and_try_again`,{programs:ad(st.programs),target:st.paths.length===1?F(`this_item`):F(`count_items`,{count:st.paths.length})}):F(`programs_are_using_target_continue`,{programs:ad(st.programs),target:st.paths.length===1?F(`this_item`):F(`count_items`,{count:st.paths.length})}),onCancel:()=>hr(!1),onConfirm:st.blocked?void 0:()=>hr(!0),programs:st.programs??[]}):st?(0,W.jsx)(Ke,{confirmLabel:st.permanent?F(`delete`):F(`move`),danger:st.permanent,message:st.permanent?F(`permanently_delete_target_this_cannot_be_undone`,{target:st.paths.length===1?F(`this_item`):F(`count_items`,{count:st.paths.length})}):F(`move_target_to_the_recycle_bin`,{target:st.paths.length===1?F(`this_item`):F(`count_items`,{count:st.paths.length})}),onCancel:()=>hr(!1),onConfirm:()=>hr(!0),open:!0,title:st.permanent?F(`delete_permanently`):F(`move_to_the_recycle_bin`)}):null,q=(0,V.useMemo)(()=>{if(!e||R.size===0)return null;let t=jn.find(e=>R.has(e));return t?H.find(e=>e.entry.fullPath===t)?.entry??null:null},[jn,e,H,R]),vr=(0,V.useMemo)(()=>{if(!e)return null;let t=e.entries.reduce((t,n)=>t+(n.isDirectory?e.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=e.entries.length;return{name:v(e.path)||e.path,path:e.path,isDirectory:!0,size:t,modified:0,fields:[{label:F(`type`),value:F(`folder`)},{label:F(`location`),value:e.parent??`—`},{label:F(`path`),value:e.path},{label:F(`size`),value:h(t)},{label:F(`items`),value:b(F,n,`k_1_item`,`count_items`)},{label:F(`modified`),value:`—`},{label:F(`created`),value:`—`},{label:F(`attributes`),value:`—`}]}},[e,F]),yr=(0,V.useMemo)(()=>{if(!q||!e)return null;let t=q.isDirectory?e.folderSizes[q.name]:void 0,n=e.tags[q.name]??[],r=q.name.lastIndexOf(`.`),i=r>0&&r<q.name.length-1?q.name.slice(r+1).toUpperCase():`—`;return{name:q.name,path:q.fullPath,isDirectory:q.isDirectory,size:q.size,modified:q.modified,created:q.created,fields:[{label:F(`type`),value:Ra(q.name,q.isDirectory,q.linkTarget,F)},...q.isDirectory&&e.repositories?.includes(q.name)?[{label:F(`git`),value:F(`git_repository`)}]:[],...q.isEncrypted?[{label:F(`encryption`),value:F(`password_required`)}]:[],{label:F(`extension`),value:q.isDirectory?`—`:i},{label:F(`location`),value:e.path},{label:F(`full_path`),value:q.fullPath},{label:F(`size`),value:q.isDirectory?t===void 0?`—`:h(t):h(q.size)},...q.isDirectory?[{label:F(`items`),value:`${e.counts[q.name]??`—`}`}]:[],{label:F(`modified`),value:d(q.modified),time:q.modified},{label:F(`created`),value:d(q.created),time:q.created},{label:F(`link_status`),value:q.linkTarget==null?q.linkCount>1?F(`hard_link`):`—`:q.linkValid?`ok`:F(`broken`)},...q.linkTarget?[{label:F(`target`),value:q.linkTarget}]:[],...q.linkCount>1?[{label:F(`links`),value:String(q.linkCount)}]:[],{label:F(`attributes`),value:[q.isHidden?F(`hidden`):``,q.isSystem?F(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:F(`tags`),value:n.join(`, `)}]:[]]}},[e,q,F]),br=tt?.paths.length===1?tt.paths[0]:null,xr=br?H.find(e=>e.entry.fullPath===br)?.entry:void 0,Sr=xr?{path:xr.fullPath,isDirectory:xr.isDirectory}:null,Cr=(0,V.useMemo)(()=>{let e=new Map(H.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return(tt?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[tt,H]),wr=yr??vr,Tr=(0,V.useRef)(de);Tr.current=de,(0,V.useEffect)(()=>{Tr.current?.(wr)},[de,wr]);let Er=ue&&wr&&(0,W.jsx)(As,{info:wr,onWidth:z,selectionNote:R.size>1?b(F,R.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:ce,videoAutoplay:le,width:gt});return r&&!e?(0,W.jsx)(Sf,{children:(0,W.jsx)(wf,{children:r})}):!e&&!t?(0,W.jsx)(Sf,{children:(0,W.jsx)(Cf,{children:F(`nothing_selected`)})}):a.mode===`grid`?(0,W.jsxs)(Td,{onPointerDown:fe,children:[(0,W.jsxs)(Ed,{children:[(0,W.jsxs)(Pd,{ref:Ve,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||qn()},onContextMenu:e=>tr(e),onDragOver:$n,onDragStart:Qn,onDrop:er,onScroll:e=>{let t=e.currentTarget;me?.(t),hn(t)},children:[_&&H.length>0&&(0,W.jsxs)(Sd,{children:[(0,W.jsx)(bd,{$checked:!P&&Nn,$partial:!P&&Pn,"aria-label":F(Nn?`select_none`:`select_all`),disabled:P,onClick:e=>{e.stopPropagation(),Ln()},title:F(Nn?`select_none`:`select_all`),type:`button`,children:Nn?(0,W.jsx)(ji,{size:10}):Pn?(0,W.jsx)(xd,{}):null}),(0,W.jsx)(`span`,{children:F(Nn?`select_none`:`select_all`)})]}),t&&!e?(0,W.jsx)(Bd,{$size:a.gridSize,children:(0,W.jsx)(ud,{size:a.gridSize})}):(0,W.jsxs)(`div`,{ref:an,children:[(0,W.jsx)(Fd,{"aria-hidden":`true`,style:{height:un.top}}),(0,W.jsx)(fd,{busyPaths:Ee,counts:e?.counts,currentPath:jt?i.currentPath:null,groups:un.parts,gridSize:a.gridSize,innerRef:Oe,onContextMenu:tr,onOpen:f,onOpenFile:p,onRenameCancel:ur,onRenameChange:lr,onRenameCommit:dr,onSelect:Hn,onToggle:Wn,onTogglePaths:P?void 0:Rn,openOnSingleClick:y,renaming:lt,searching:jt,selected:R,showCheckboxes:_,showTarget:Pt}),(0,W.jsx)(Fd,{"aria-hidden":`true`,style:{height:Math.max(0,un.total-un.top-un.height)}})]}),!t&&e&&H.length===0&&(0,W.jsx)(xf,{children:(0,W.jsx)(Cf,{children:r??(jt&&i.mode===`hide`?F(`no_entries_match_the_search`):F(`this_folder_is_empty`))})}),he]}),tt&&(0,W.jsx)(No,{canPaste:bt,directory:zn,platform:te,allowCompression:!0,menu:tt,onAddToTray:ee,onAddFavorite:ne,onRemoveFavorite:re,favoritePaths:ie,onExtractArchive:ae,onOpenAsArchive:oe,onAddToStartMenu:A,onArchiveCreated:rr,gitEntries:e?.git?.entries,onGitChanged:nr,onClose:Jn,onCompressTo:(e,t)=>ot({paths:e,name:t}),onCopy:ar,onCreateFile:e=>void sr(e),onCreateFolder:e=>void sr(null,e),onDelete:fr,onOpen:f,onOpenFile:p,onPaste:or,onRefresh:nr,onRename:e=>{let t=H.find(t=>t.entry.fullPath===e)?.entry;t&&cr(t)},shortcuts:x,target:Sr,targets:Cr}),ir,_r]}),Er]}):(0,W.jsxs)(Td,{onPointerDown:fe,children:[(0,W.jsxs)(Ed,{children:[(0,W.jsxs)(Dd,{onScroll:e=>{Ne.current&&Ne.current.scrollLeft!==e.currentTarget.scrollLeft&&(Ne.current.scrollLeft=e.currentTarget.scrollLeft)},ref:Me,style:{gridTemplateColumns:It},children:[(0,W.jsxs)(_d,{ref:Rt,children:[_&&(0,W.jsx)(bd,{$checked:!P&&Nn,$partial:!P&&Pn,"aria-label":F(Nn?`select_none`:`select_all`),disabled:P,onClick:e=>{e.stopPropagation(),Ln()},title:F(Nn?`select_none`:`select_all`),type:`button`,children:Nn?(0,W.jsx)(ji,{size:10}):Pn?(0,W.jsx)(xd,{}):null}),(0,W.jsxs)(Od,{onClick:()=>l(`name`),type:`button`,children:[F(`name`),Nu(a,`name`)]}),(0,W.jsx)(yd,{"aria-label":F(`resize_column`),onDoubleClick:()=>Mt[0]&&Ht(Mt[0].id),onPointerDown:Bt,role:`separator`})]}),Mt.map((e,t)=>(0,W.jsxs)(vd,{children:[(0,W.jsxs)(Od,{onClick:()=>l(e.id),type:`button`,children:[F(e.label),Nu(a,e.id)]}),t<Mt.length-1&&(0,W.jsx)(yd,{"aria-label":F(`resize_column`),onDoubleClick:()=>Ht(e.id),onPointerDown:e=>Vt(e,t),role:`separator`})]},e.id))]}),(0,W.jsxs)(kd,{onClick:e=>{e.target===e.currentTarget&&qn()},onContextMenu:e=>tr(e),onDragOver:$n,onDragStart:Qn,onDrop:er,onScroll:e=>{let t=e.currentTarget;Me.current&&Me.current.scrollLeft!==t.scrollLeft&&(Me.current.scrollLeft=t.scrollLeft),Fe.current=t,Pe.current===0&&(Pe.current=requestAnimationFrame(()=>{Pe.current=0;let e=Fe.current;e&&Le(t=>t.top===e.scrollTop&&t.height===e.clientHeight?t:{top:e.scrollTop,height:e.clientHeight})}))},ref:Ne,children:[t&&!e?(0,W.jsx)(cd,{template:It,columns:Mt.length}):(0,W.jsxs)(W.Fragment,{children:[Yt>0&&(0,W.jsx)(`div`,{style:{height:Yt*qt}}),Qt.map(t=>{let n=t.entry.fullPath;return(0,W.jsx)(md,{busy:dn(Ee,n),current:jt&&n===i.currentPath,dim:jt&&t.ranges===null,height:qt,iconSize:a.iconSize,innerRef:Oe,folderSizes:e.folderSizes,counts:e.counts,tagColors:e.tagColors,onContextMenu:tr,onOpen:Yn,onRenameCancel:ur,onRenameChange:lr,onRenameCommit:dr,onSelect:Hn,onTagEdit:Xn,onToggle:Wn,openOnSingleClick:y,renaming:lt?.path===n?{value:lt.value}:null,row:t,selected:R.has(n),showCheckboxes:_,showTarget:Pt,template:It,visible:Mt},n)}),$t>0&&Array.from({length:$t},(e,t)=>(0,W.jsx)(ld,{height:qt},`pending-${t}`)),Xt<Jt&&(0,W.jsx)(`div`,{style:{height:(Jt-Xt)*qt}})]}),!t&&e&&H.length===0&&(0,W.jsx)(Sf,{children:(0,W.jsx)(Cf,{children:r??(jt&&i.mode===`hide`?F(`no_entries_match_the_search`):F(`this_folder_is_empty`))})})]}),o&&_n.length>0&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(Ad,{onDoubleClick:At,onPointerDown:Et,onPointerMove:Ot,onPointerUp:kt,title:F(`drag_to_resize_double_click_to_reset`)}),(0,W.jsxs)(jd,{onPointerEnter:()=>{ze.current=!0},onPointerLeave:()=>{ze.current=!1},style:{height:Ge},children:[(0,W.jsxs)(Md,{children:[_&&!P&&yn.length>0&&(0,W.jsx)(bd,{$checked:En,$partial:On,"aria-label":F(En?`select_none`:`select_all`),disabled:P,onClick:e=>{e.stopPropagation(),En?(I.current=null,Rn(yn,!1)):In(`previews`)},title:F(En?`select_none`:`select_all`),type:`button`,children:En?(0,W.jsx)(ji,{size:10}):On?(0,W.jsx)(xd,{}):null}),F(`preview`),(0,W.jsx)(Nd,{children:vn>Je?`${bn.length} / ${vn}`:vn})]}),(0,W.jsx)(Pd,{ref:He,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||qn()},onContextMenu:e=>tr(e),onScroll:e=>{let t=e.currentTarget;t.scrollLeft+t.clientWidth<t.scrollWidth-480||Ye(e=>e<vn?Math.min(vn,e+bu):e)},children:(0,W.jsx)(fd,{busyPaths:Ee,counts:e?.counts,currentPath:jt?i.currentPath:null,groups:xn,gridSize:a.gridSize,onContextMenu:tr,onOpen:f,onOpenFile:p,onSelect:Un,onToggle:Wn,onTogglePaths:P?void 0:Rn,openOnSingleClick:y,searching:jt,selected:R,showCheckboxes:_,showTarget:Pt})})]})]}),Ue&&e&&(0,W.jsx)(Zc,{allTags:e.allTags,colors:e.tagColors,onChange:(e,t)=>u?.(Ue.entry.name,e,t),onClose:()=>We(null),tags:e.tags[Ue.entry.name]??[],x:Ue.x,y:Ue.y}),tt&&(0,W.jsx)(No,{canPaste:bt,directory:zn,platform:te,allowCompression:!0,menu:tt,onAddToTray:ee,onAddFavorite:ne,onRemoveFavorite:re,favoritePaths:ie,onExtractArchive:ae,onOpenAsArchive:oe,onAddToStartMenu:A,onArchiveCreated:rr,gitEntries:e?.git?.entries,onGitChanged:nr,onClose:Jn,onCompressTo:(e,t)=>ot({paths:e,name:t}),onCopy:ar,onCreateFile:e=>void sr(e),onCreateFolder:e=>void sr(null,e),onDelete:fr,onOpen:f,onOpenExternally:g,onOpenFile:p,onSelectEntry:m,onPaste:or,onRefresh:nr,onRename:e=>{let t=H.find(t=>t.entry.fullPath===e)?.entry;t&&cr(t)},shortcuts:x,target:Sr,targets:Cr}),ir,_r]}),Er]})}function Nu(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function Pu(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}var Fu=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function Iu(e,t,n,r){switch(t.sort){case`type`:return Ra(e.name,e.isDirectory,e.linkTarget,r);case`size`:return e.isDirectory?n.folderSizes[e.name]??0:e.size;case`modified`:return e.modified;case`created`:return e.created;case`items`:return e.isDirectory?n.counts[e.name]??-1:-1;case`linkCount`:return e.linkCount>1?e.linkCount:0;case`linkStatus`:return e.linkTarget==null?e.linkCount>1?2:3:+!e.linkValid;case`tags`:return(n.tags[e.name]??[]).join(`, `);default:return e.name}}function Lu(e,t){return e(t===`move`?`moving`:`deleting`)}function Ru(e,t){if(t===`move`)return e(`this_item_is_being_moved_and_cannot_be_used`);let n=e(t===`recycle`?`moving_to_the_recycle_bin`:`deleting_permanently`);return`${e(`this_item_is_being_deleted_and_cannot_be_used`)} ${n}`}function zu(e,t,n){return(r,i)=>{if(r.entry.isDirectory!==i.entry.isDirectory)return r.entry.isDirectory?-1:1;let a=Iu(r.entry,e,t,n),o=Iu(i.entry,e,t,n),s=typeof a==`number`&&typeof o==`number`?a-o:Fu.compare(String(a),String(o));return e.sortDescending?-s:s}}function Bu(e,t,n,r){let i=new Map(e.map(e=>[e,Iu(e.entry,t,n,r)]));return[...e].sort((e,n)=>{if(e.entry.isDirectory!==n.entry.isDirectory)return e.entry.isDirectory?-1:1;let r=i.get(e),a=i.get(n),o=typeof r==`number`&&typeof a==`number`?r-a:Fu.compare(String(r),String(a));return t.sortDescending?-o:o})}function Vu(e,t,n){if(t.length===0)return e;let r=[...t].sort(n),i=[...e];for(let e of r){let t=0,r=i.length;for(;t<r;){let a=t+r>>>1;n(i[a],e)<=0?t=a+1:r=a}i.splice(t,0,e)}return i}var Hu=Rn.map(({kind:e,label:t})=>({id:e,label:t,match:t=>!t.entry.isDirectory&&Bn(t.entry.name)===e})),Uu=[{id:`folders`,label:`folders`,match:e=>e.entry.isDirectory},...Hu.filter(e=>e.id===`image`||e.id===`video`),{id:`files`,label:`other_files`,match:()=>!0}];function Wu(e,t){let n=t.map(e=>({id:e.id,label:e.label,rows:[]}));for(let r of e){let e=t.findIndex(e=>e.match(r));e>=0&&n[e].rows.push(r)}return n.filter(e=>e.rows.length>0)}function Gu(e){return Math.max(24,Math.min(e-56,160))}function Ku(e,t,n,r,i){switch(e){case`type`:return Ra(t.name,t.isDirectory,t.linkTarget,i);case`size`:return od(t,n);case`modified`:return d(t.modified);case`created`:return d(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function qu(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function Ju(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(qu(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function Yu(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function Xu(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function Zu(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(qu(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${Xu(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${Xu(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function Qu(e,t){return`${e(`git_changes_inside`)}\n${Zu(e,t)}`}function $u({name:e,ranges:t}){if(!t||t.length===0)return(0,W.jsx)(W.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,W.jsx)(bf,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,W.jsx)(W.Fragment,{children:n})}var ed=new WeakMap,td=new Map;function nd(e){let t=td.get(e);return t||(t=new IntersectionObserver(e=>{for(let n of e){if(!n.isIntersecting)continue;let e=ed.get(n.target);ed.delete(n.target),t?.unobserve(n.target),e?.()}},{rootMargin:e}),td.set(e,t)),t}function rd(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.rows.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function id(e,t,n){let r=nd(n);return ed.set(e,t),r.observe(e),()=>{ed.delete(e),r.unobserve(e)}}function ad(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function od(e,t){if(!e.isDirectory)return h(e.size);let n=t[e.name];return n===void 0?`—`:h(n)}function sd({entry:e,size:t=18}){let n=D(),r=(0,V.useRef)(null),[i,a]=(0,V.useState)(!1);(0,V.useEffect)(()=>{if(i)return;let e=r.current;if(e){if(!(`IntersectionObserver`in window))a(!0);else return id(e,()=>a(!0),`250px`)}},[i]);let o=Be(i?e.fullPath:null,e.isDirectory,t>32),s=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,c=Re(s);return(0,W.jsxs)(hd,{$size:t,ref:r,children:[e.iconSource?.startsWith(`icon:`)?(0,W.jsx)(Ia,{name:e.iconSource.slice(5),size:t}):c?(0,W.jsx)(`img`,{alt:``,height:t,src:c,width:t}):o?(0,W.jsx)(`img`,{alt:``,height:t,src:o,width:t}):e.isDirectory?(0,W.jsx)(fi,{size:t}):(0,W.jsx)(Ia,{name:Fa(e.name),size:t}),e.isEncrypted&&(0,W.jsx)(gd,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,W.jsx)(Ta,{size:Math.max(8,Math.round(t*.52))})})]})}function cd({template:e,columns:t}){return(0,W.jsx)(W.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,W.jsxs)(Vd,{style:{gridTemplateColumns:e},children:[(0,W.jsxs)(Gd,{children:[(0,W.jsx)(Ud,{style:{flexShrink:0,height:18,width:18}}),(0,W.jsx)(Ud,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,W.jsx)(Ud,{style:{width:t%2==0?44:92}},t))]},r))})}function ld({height:e}){return(0,W.jsxs)(Hd,{style:{height:e},children:[(0,W.jsx)(Ud,{style:{flexShrink:0,height:18,width:18}}),(0,W.jsx)(Ud,{style:{width:`34%`}})]})}function ud({size:e}){return(0,W.jsx)(W.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,W.jsxs)(mf,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,W.jsx)(hf,{children:(0,W.jsx)(Ud,{style:{height:e,width:e}})}),(0,W.jsx)(_f,{children:(0,W.jsx)(Ud,{style:{height:9,width:`${t}%`}})})]},n))})}var dd=(0,V.memo)(function({row:e,busy:t,current:n,dim:r,iconSize:i,itemCount:a,showTarget:o,innerRef:s,selected:c,showCheckboxes:l,openOnSingleClick:u,renaming:d,onRenameChange:f,onRenameCommit:p,onRenameCancel:m,onSelect:g,onToggle:_,onContextMenu:v,onOpen:y,onOpenFile:b}){let x=D(),S=Gn(),C=!e.entry.isDirectory&&Vn(e.entry.name),w=(0,V.useRef)(null),[T,E]=(0,V.useState)(!1);(0,V.useEffect)(()=>{if(!C||T)return;let e=w.current;if(e){if(!(`IntersectionObserver`in window))E(!0);else return id(e,()=>E(!0),`400px`)}},[C,T]);let O=xe(C&&T?e.entry.fullPath:null,192,e.entry.modified),[k,ee]=(0,V.useState)(!1),te=C&&O!==null&&!k,ne=e.entry.fullPath,re=n=>{t||(e.entry.isDirectory?y(ne,Sn(n)):b?.(ne,Sn(n)))};return(0,W.jsxs)(mf,{$busy:t!==null,$current:n,$dim:r,$image:te,$selected:c,onClick:e=>{g(e,ne),u&&re(e)},onContextMenu:e=>v(e,ne),onDoubleClick:e=>{u||re(e)},ref:e=>{w.current=e,n&&s&&(s.current=e)},title:e.entry.name,"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":ne,draggable:!d&&!t,children:[l&&(0,W.jsx)(wd,{$checked:c,onClick:e=>{e.stopPropagation(),_(ne)},onDoubleClick:e=>e.stopPropagation(),title:x(c?`deselect`:`select`),type:`button`,children:c&&(0,W.jsx)(ji,{size:10})}),(0,W.jsxs)(hf,{children:[te?(0,W.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>ee(!0),src:O}):(0,W.jsx)(gf,{children:e.place&&S.useIcons?(0,W.jsx)(cc,{place:e.place,size:i}):(0,W.jsx)(sd,{entry:e.entry,size:i})}),e.git&&(0,W.jsx)(tf,{code:e.git,mark:!0,title:e.entry.isDirectory?Qu(x,e.git):Zu(x,e.git)}),e.repository&&(0,W.jsx)(Zd,{title:x(`git_repository`),children:(0,W.jsx)(Q,{size:9})})]}),(0,W.jsxs)(_f,{children:[d?(0,W.jsx)(pd,{onCancel:()=>m?.(),onChange:e=>f?.(e),onCommit:()=>p?.(),value:d.value}):(0,W.jsx)(vf,{$broken:e.entry.linkValid===!1,children:(0,W.jsx)($u,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,W.jsxs)(qd,{title:x(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,W.jsx)(Ta,{size:9}),x(`encrypted`)]}),t&&(0,W.jsxs)(Jd,{title:Ru(x,t),children:[(0,W.jsx)(Yd,{}),Lu(x,t)]}),e.cut&&(0,W.jsxs)(of,{title:x(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,W.jsx)(va,{size:9}),x(`cut`)]}),(0,W.jsx)(yf,{children:e.entry.isDirectory?a===void 0?Ra(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,x):x(`type_count_items`,{type:Ra(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,x),count:a}):x(`type_size`,{type:Ra(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,x),size:h(e.entry.size)})}),o&&e.entry.linkTarget&&(0,W.jsxs)(cf,{$block:!0,$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,W.jsx)(Ma,{size:9}),(0,W.jsx)(`span`,{children:e.entry.linkTarget})]})]})]})});function fd({busyPaths:e,groups:t,gridSize:n,counts:r,showTarget:i,searching:a,currentPath:o,innerRef:s,selected:c,showCheckboxes:l,openOnSingleClick:u,renaming:d,onSelect:f,onToggle:p,onTogglePaths:m,onContextMenu:h,onOpen:g,onOpenFile:_,onRenameChange:v,onRenameCommit:y,onRenameCancel:b}){let x=D();return(0,W.jsx)(W.Fragment,{children:t.map(t=>{let S=t.rows.map(e=>e.entry.fullPath),C=S.filter(e=>c.has(e)).length,w=S.length>0&&C===S.length,T=C>0&&!w,E=t.total!==void 0&&t.rows.length<t.total;return(0,W.jsxs)(Id,{children:[t.headerShown!==!1&&(0,W.jsxs)(Ld,{children:[l&&m&&!E&&S.length>0&&(0,W.jsx)(bd,{$checked:w,$partial:T,"aria-label":x(w?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),m(S,!w)},title:x(w?`select_none`:`select_all`),type:`button`,children:w?(0,W.jsx)(ji,{size:10}):T?(0,W.jsx)(xd,{}):null}),x(t.label),(0,W.jsx)(Rd,{children:t.total??t.rows.length}),(0,W.jsx)(zd,{})]}),(0,W.jsx)(Bd,{$size:n,children:t.rows.map(t=>(0,W.jsx)(dd,{busy:dn(e,t.entry.fullPath),current:a&&t.entry.fullPath===o,dim:a&&t.ranges===null,iconSize:Gu(n),innerRef:s,itemCount:r?.[t.entry.name],onContextMenu:h,onOpen:g,onOpenFile:_,onSelect:f,onToggle:p,openOnSingleClick:u,onRenameCancel:b,onRenameChange:v,onRenameCommit:y,renaming:d?.path===t.entry.fullPath?d:null,row:t,selected:c.has(t.entry.fullPath),showCheckboxes:l,showTarget:i},t.entry.fullPath))})]},t.id)})})}function pd({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,V.useRef)(null);return(0,V.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,W.jsx)(sf,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var md=(0,V.memo)(function({row:e,busy:t,current:n,dim:r,selected:i,showCheckboxes:a,showTarget:o,openOnSingleClick:s,iconSize:c,height:l,template:u,visible:d,folderSizes:f,counts:p,tagColors:m,innerRef:h,renaming:g,onSelect:_,onToggle:v,onContextMenu:y,onOpen:b,onTagEdit:x,onRenameChange:S,onRenameCommit:C,onRenameCancel:w}){let T=D(),E=Gn(),O=e.entry.fullPath;return(0,W.jsxs)(Wd,{$busy:t!==null,$current:n,$dim:r,$height:l,$hidden:e.entry.isHidden,$selected:i,onClick:n=>{_(n,O),s&&!t&&b(e.entry,n)},onContextMenu:e=>y(e,O),onDoubleClick:n=>{!s&&!t&&b(e.entry,n)},ref:n?h:void 0,style:{gridTemplateColumns:u},"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":O,draggable:!g&&!t,children:[(0,W.jsxs)(Gd,{children:[a&&(0,W.jsx)(Cd,{$checked:i,onClick:e=>{e.stopPropagation(),v(O)},onDoubleClick:e=>e.stopPropagation(),title:T(i?`deselect`:`select`),type:`button`,children:i&&(0,W.jsx)(ji,{size:10})}),e.place&&E.useIcons?(0,W.jsx)(hd,{children:(0,W.jsx)(cc,{place:e.place,size:c})}):(0,W.jsx)(sd,{entry:e.entry,size:c}),g?(0,W.jsx)(pd,{onCancel:w,onChange:S,onCommit:C,value:g.value}):(0,W.jsx)(Kd,{$broken:e.entry.linkValid===!1,title:e.entry.name,children:(0,W.jsx)($u,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,W.jsxs)(qd,{title:T(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,W.jsx)(Ta,{size:9}),T(`encrypted`)]}),t&&(0,W.jsxs)(Jd,{title:Ru(T,t),children:[(0,W.jsx)(Yd,{}),Lu(T,t)]}),e.git&&(0,W.jsx)(tf,{code:e.git,title:e.entry.isDirectory?Qu(T,e.git):Zu(T,e.git)}),e.repository&&(0,W.jsxs)(Xd,{title:T(`git_repository`),children:[(0,W.jsx)(Q,{size:9}),T(`git`)]}),e.cut&&(0,W.jsxs)(of,{title:T(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,W.jsx)(va,{size:9}),T(`cut`)]}),o&&e.entry.linkTarget&&(0,W.jsxs)(cf,{$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,W.jsx)(Ma,{size:9}),(0,W.jsx)(`span`,{children:e.entry.linkTarget})]})]}),d.map(t=>(0,W.jsx)(lf,{children:t.id===`tags`?(0,W.jsx)(uf,{onClick:t=>{t.stopPropagation(),x(e.entry,t.clientX,t.clientY)},title:T(`edit_tags`),type:`button`,children:e.tags.length>0?e.tags.map(e=>{let t=m?.[e]??`#64748b`;return(0,W.jsx)(df,{$color:t,$ink:Xc(t),children:e},e)}):(0,W.jsx)(ff,{children:`+`})}):t.id===`linkStatus`&&e.entry.linkValid===!1?(0,W.jsx)(pf,{children:T(`broken`)}):t.id===`modified`?(0,W.jsx)(Ga,{value:e.entry.modified}):t.id===`created`?(0,W.jsx)(Ga,{value:e.entry.created}):Ku(t.id,e.entry,f,p,T)},t.id))]})}),hd=C.span`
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
`,gd=C.span`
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
`,_d=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,vd=C.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,yd=C.span`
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
`,bd=C.button`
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
`,xd=C.span`
    width: 7px;
    height: 2px;
    border-radius: 1px;
    background: #fff;
`,Sd=C.div`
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
`,Cd=C.button`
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
`,wd=C(Cd)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,Td=C.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Ed=C.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,Dd=C.div`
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
`,Od=C.button`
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
`,kd=C.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,Ad=C.div`
    height: 6px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.35);
    }
`,jd=C.div`
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    min-height: 0;
    background: rgba(var(--bg-rgb), 0.42);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,Md=C.div`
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
`,Nd=C.span`
    font-family: var(--font-mono);
    font-size: 9px;
`,Pd=C.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    /* The window is placed by the grid itself; the browser must not move it a second time. */
    overflow-anchor: none;
    padding: 12px 14px 24px;
`,Fd=C.div`
    flex: none;
`,Id=C.section`
    & + & {
        margin-top: 22px;
    }
`,Ld=C.h3`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-muted);
`,Rd=C.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,zd=C.span`
    flex: 1;
    height: 1px;
    background: linear-gradient(to right, var(--border-color), transparent);
`,Bd=C.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(${({$size:e})=>e+42}px, 1fr));
    grid-auto-rows: ${({$size:e})=>e}px;
    gap: 10px;
    align-content: start;
`,Vd=C.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,Hd=C.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,Ud=C.span`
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
`,Wd=C.div`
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
    opacity: ${({$hidden:e,$dim:t,$busy:n})=>n?.55:t?.3:e?.55:1};
    cursor: default;
    user-select: none;
    overflow: hidden;
    transition: background 110ms ease, border-color 110ms ease, opacity 110ms ease;

    &:hover {
        background: var(--bg-card-hover);
        border-color: var(--border-color);
        color: var(--text-primary);
    }
`,Gd=C.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,Kd=C.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`,qd=C.span`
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
`,Jd=C.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
    padding: 1px 6px;
    border: 1px solid rgba(248, 113, 113, 0.5);
    border-radius: 999px;
    background: rgba(248, 113, 113, 0.16);
    color: #f87171;
    font-size: 8.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    white-space: nowrap;
`,Yd=C.span`
    width: 7px;
    height: 7px;
    border: 1.5px solid rgba(248, 113, 113, 0.3);
    border-top-color: #f87171;
    border-radius: 50%;
    animation: yafm-busy-spin 700ms linear infinite;

    @keyframes yafm-busy-spin {
        to {
            transform: rotate(360deg);
        }
    }
`,Xd=C.span`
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
`,Zd=C.span`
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
`;function Qd(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function $d(e){return`color-mix(in srgb, ${Qd(e)} 62%, var(--text-primary))`}function ef(e,t){return`color-mix(in srgb, ${Qd(e)} ${t}%, transparent)`}function tf({code:e,title:t,mark:n=!1}){let r=n?af:rf;return(0,W.jsx)(nf,{$mark:n,title:t,children:Ju(e).map(t=>(0,W.jsx)(r,{$tone:Yu(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var nf=C.span`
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
`,rf=C.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>ef(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>ef(e,12)};
    color: ${({$tone:e})=>$d(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,af=C.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>ef(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>ef(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>$d(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,of=C.span`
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
`,sf=C.input`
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
`,cf=C.span`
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
`,lf=C.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,uf=C.button`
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
`,df=C.span`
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
`,ff=C.span`
    color: var(--text-muted);
    font-size: 11px;
`,pf=C.span`
    color: #fca5a5;
`,mf=C.div`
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
    opacity: ${({$dim:e,$busy:t})=>t?.55:e?.3:1};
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
`,hf=C.div`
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
`,gf=C.span`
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
`,_f=C.div`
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
`,vf=C.span`
    width: 100%;
    overflow: hidden;
    color: ${({$broken:e})=>e?`#f87171`:`var(--text-secondary)`};
    text-align: left;
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`,yf=C.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,bf=C.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,xf=C.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,Sf=C.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,Cf=C.p`
    font-size: 13px;
    color: var(--text-muted);
`,wf=C.p`
    max-width: 620px;
    font-family: var(--font-mono);
    font-size: 12px;
    color: #fca5a5;
    text-align: center;
    word-break: break-word;
`,Tf=50,Ef=160;function Df({git:e}){let t=D(),n=(0,V.useRef)(null),r=(0,V.useRef)(null),i=(0,V.useRef)(0),a=(0,V.useRef)(!1),[o,s]=(0,V.useState)(!1),[c,l]=(0,V.useState)(null),[u,d]=(0,V.useState)([]),[f,p]=(0,V.useState)(!1),[m,h]=(0,V.useState)(!1),[g,_]=(0,V.useState)(null),v=Of(e),y=e.detached?t(`git_detached`):e.branch||t(`git`),x=(0,V.useCallback)(async(e,n,r)=>{if(!r&&a.current)return;a.current=!0;let o=++i.current;h(!0),_(null);try{let t=await co(e,n,Tf);if(o!==i.current)return;d(e=>r?t.commits:[...e,...t.commits]),p(t.hasMore)}catch(e){o===i.current&&_(e instanceof Error?e.message:t(`git_log_failed`))}finally{o===i.current&&(a.current=!1,h(!1))}},[t]),S=()=>{let t=n.current?.getBoundingClientRect();t&&(l({right:window.innerWidth-t.right,bottom:window.innerHeight-t.top+8}),s(!0),d([]),p(!1),a.current=!1,x(e.root,0,!0))},C=(0,V.useCallback)(()=>s(!1),[]),w=(0,V.useCallback)(()=>{f&&!a.current&&x(e.root,u.length,!1)},[u.length,e.root,f,x]);(0,V.useEffect)(()=>{if(!o)return;let e=e=>{let t=e.target;t instanceof Element&&(t.closest(`[data-git-panel]`)||t.closest(`[data-git-chip]`))||C()},t=e=>{e.key===`Escape`&&C()},n=()=>C();return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`resize`,n),window.addEventListener(`blur`,n),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`resize`,n),window.removeEventListener(`blur`,n)}},[o,C]),(0,V.useEffect)(()=>{s(!1)},[e.root]),(0,V.useEffect)(()=>{let e=r.current;o&&e&&f&&!m&&e.scrollHeight<=e.clientHeight+4&&w()},[o,u.length,f,m,w]);let T=v===`pending`?[e.ahead>0?t(`git_ahead`,{count:e.ahead}):``,e.behind>0?t(`git_behind`,{count:e.behind}):``].filter(Boolean).join(` · `):t(v===`synced`?`git_synced`:`git_no_upstream`);return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(Ff,{$open:o,$state:v,"aria-expanded":o,"data-git-chip":!0,onClick:()=>o?C():S(),ref:n,title:[y,T,e.changed>0?b(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`):``,e.root].filter(Boolean).join(`
`),type:`button`,children:[(0,W.jsx)(Q,{size:11}),(0,W.jsx)(If,{children:y}),v===`synced`&&(0,W.jsx)(Rf,{$state:`synced`,title:t(`git_synced`),children:(0,W.jsx)(ji,{size:9})}),v===`pending`&&(0,W.jsxs)(W.Fragment,{children:[e.ahead>0&&(0,W.jsxs)(Rf,{$state:`pending`,children:[`↑`,e.ahead]}),e.behind>0&&(0,W.jsxs)(Rf,{$state:`pending`,children:[`↓`,e.behind]})]}),v===`local`&&(0,W.jsx)(Lf,{title:t(`git_no_upstream`)}),e.changed>0&&(0,W.jsx)(zf,{children:e.changed})]}),o&&c&&(0,yo.createPortal)((0,W.jsxs)(Bf,{$bottom:c.bottom,$right:c.right,"aria-label":t(`git`),"data-git-panel":!0,role:`dialog`,children:[(0,W.jsxs)(Vf,{children:[(0,W.jsxs)(Hf,{children:[(0,W.jsx)(Q,{size:12}),t(`git`)]}),(0,W.jsx)(Uf,{"aria-label":t(`close`),onClick:C,title:t(`close`),type:`button`,children:(0,W.jsx)(Mi,{size:10})})]}),(0,W.jsx)(Wf,{title:e.root,children:e.root}),(0,W.jsxs)(Gf,{children:[(0,W.jsxs)(Kf,{title:y,children:[(0,W.jsx)(Q,{size:10}),y]}),e.upstream&&(0,W.jsxs)(qf,{children:[`→ `,e.upstream]}),(0,W.jsxs)(Jf,{$state:v,children:[v===`synced`&&(0,W.jsx)(ji,{size:9}),T]})]}),e.changed>0&&(0,W.jsxs)(Yf,{children:[(0,W.jsx)(Xf,{}),b(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`)]}),(0,W.jsxs)(Zf,{children:[t(`commits`),u.length>0&&(0,W.jsxs)(Qf,{children:[u.length,f?`+`:``]})]}),(0,W.jsxs)($f,{onScroll:e=>{let t=e.currentTarget;t.scrollTop+t.clientHeight>=t.scrollHeight-Ef&&w()},ref:r,children:[u.length===0&&!g&&(0,W.jsx)(lp,{children:t(m?`git_loading_commits`:`no_commits_yet`)}),u.map(e=>(0,W.jsx)(Af,{commit:e},e.hash)),m&&u.length>0&&(0,W.jsx)(fp,{children:t(`git_loading_commits`)}),g&&(0,W.jsxs)(up,{children:[(0,W.jsx)(`span`,{children:g}),(0,W.jsx)(dp,{onClick:()=>void x(e.root,u.length,u.length===0),type:`button`,children:t(`refresh`)})]})]})]}),document.body)]})}function Of(e){return e.upstream?e.ahead>0||e.behind>0?`pending`:`synced`:`local`}function kf(e){return(e.refs??``).split(`,`).map(e=>e.trim()).filter(Boolean)}function Af({commit:e}){let t=kf(e),n=t.slice(0,2);return(0,W.jsxs)(ep,{children:[(0,W.jsxs)(tp,{children:[(0,W.jsx)(np,{title:e.hash,children:e.short}),(0,W.jsx)(rp,{title:e.subject,children:e.subject})]}),(0,W.jsxs)(ip,{children:[(0,W.jsx)(`span`,{children:e.author}),(0,W.jsx)(ap,{children:`·`}),(0,W.jsx)(Ga,{value:Date.parse(e.date)}),n.length>0&&(0,W.jsxs)(op,{children:[n.map(e=>(0,W.jsx)(sp,{title:e,children:e},e)),t.length>n.length&&(0,W.jsxs)(cp,{children:[`+`,t.length-n.length]})]})]})]})}function jf(e){return`color-mix(in srgb, ${e} 62%, var(--text-primary))`}function Mf(e,t){return`color-mix(in srgb, ${e} ${t}%, transparent)`}var Nf=`#58c982`,Pf=`#e7b341`,Ff=C.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: 280px;
    padding: 1px 8px;
    border: 1px solid ${({$state:e})=>e===`synced`?Mf(Nf,50):Mf(Pf,55)};
    border-radius: 999px;
    background: ${({$state:e})=>e===`synced`?Mf(Nf,10):Mf(Pf,12)};
    color: var(--text-secondary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    svg {
        flex-shrink: 0;
        color: ${({$state:e})=>jf(e===`synced`?Nf:Pf)};
    }

    &:hover {
        border-color: ${({$state:e})=>e===`synced`?Mf(Nf,70):Mf(Pf,75)};
        color: var(--text-primary);
    }

    ${({$open:e})=>e&&`background: rgba(var(--accent-rgb), 0.16); border-color: var(--border-color-focus);`}
`,If=C.span`
    overflow: hidden;
    max-width: 170px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Lf=C.span`
    width: 5px;
    height: 5px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${jf(Pf)};
`,Rf=C.span`
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    color: ${({$state:e})=>jf(e===`synced`?Nf:Pf)};
`,zf=C.span`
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
`,Bf=C.div`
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
    ${bo}
    ${Se}
`,Vf=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-shrink: 0;
    padding: 10px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,Hf=C.span`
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
`,Uf=C.button`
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
`,Wf=C.div`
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
`,Gf=C.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
    flex-shrink: 0;
    padding: 8px 12px;
    border-bottom: 1px solid var(--border-color);
`,Kf=C.span`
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
`,qf=C.span`
    overflow: hidden;
    max-width: 150px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Jf=C.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-left: auto;
    padding: 1px 8px;
    border-radius: 999px;
    border: 1px solid ${({$state:e})=>e===`synced`?Mf(Nf,50):Mf(Pf,55)};
    background: ${({$state:e})=>e===`synced`?Mf(Nf,10):Mf(Pf,12)};
    color: ${({$state:e})=>jf(e===`synced`?Nf:Pf)};
    font-size: 9.5px;
    font-weight: 600;
    white-space: nowrap;

    svg {
        flex-shrink: 0;
    }
`,Yf=C.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    padding: 6px 12px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-size: 10px;
`,Xf=C.span`
    width: 6px;
    height: 6px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);
`,Zf=C.div`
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
`,Qf=C.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--bg-rgb), 0.55);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8.5px;
    letter-spacing: 0;
`,$f=C.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 0 6px;
`,ep=C.div`
    padding: 6px 7px;
    border-radius: var(--radius-sm);

    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,tp=C.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,np=C.span`
    flex-shrink: 0;
    padding: 0 4px;
    border: 1px solid rgba(var(--accent-rgb), 0.22);
    border-radius: 3px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    line-height: 15px;
`,rp=C.span`
    overflow: hidden;
    min-width: 0;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ip=C.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 3px;
    min-width: 0;
    color: var(--text-muted);
    font-size: 9.5px;
    white-space: nowrap;
`,ap=C.span`
    opacity: 0.6;
`,op=C.span`
    display: inline-flex;
    gap: 4px;
    overflow: hidden;
    margin-left: auto;
`,sp=C.span`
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
`,cp=C.span`
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
`,lp=C.p`
    margin: 0;
    padding: 22px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,up=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 14px 12px;
    color: #f07171;
    font-size: 10.5px;
`,dp=C.button`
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
`,fp=C.div`
    padding: 9px 8px 12px;
    color: var(--text-muted);
    font-size: 9.5px;
    text-align: center;
`,pp=1500,mp=20;function hp(){let e=D(),t=(0,V.useRef)(null),[n,r]=(0,V.useState)(null),[i,a]=(0,V.useState)(!1),[o,s]=(0,V.useState)(null);(0,V.useEffect)(()=>{let e=!0,t=()=>le().then(t=>{e&&r(t)},()=>{e&&r(null)});t();let n=window.setInterval(t,pp);return()=>{e=!1,window.clearInterval(n)}},[]);let c=n?.indexing??[],l=n?.encryption??[],u=c.length+l.length;(0,V.useEffect)(()=>{u===0&&a(!1)},[u]);let d=()=>{let e=t.current?.getBoundingClientRect();e&&(s({right:window.innerWidth-e.right,bottom:window.innerHeight-e.top+8}),a(!0))},f=(0,V.useCallback)(()=>a(!1),[]);return(0,V.useEffect)(()=>{if(!i)return;let e=e=>{let t=e.target;t instanceof Element&&(t.closest(`[data-background-panel]`)||t.closest(`[data-background-chip]`))||f()},t=e=>{e.key===`Escape`&&f()},n=()=>f();return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`resize`,n),window.addEventListener(`blur`,n),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`resize`,n),window.removeEventListener(`blur`,n)}},[i,f]),u===0?null:(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(gp,{$open:i,"aria-expanded":i,"data-background-chip":!0,onClick:()=>i?f():d(),ref:t,title:e(`background_tasks`),type:`button`,children:[(0,W.jsx)(ki,{size:11}),(0,W.jsx)(_p,{children:u>9?`9+`:u})]}),i&&o&&(0,yo.createPortal)((0,W.jsxs)(vp,{$bottom:o.bottom,$right:o.right,"aria-label":e(`background_tasks`),"data-background-panel":!0,role:`dialog`,children:[(0,W.jsxs)(yp,{children:[(0,W.jsxs)(bp,{children:[(0,W.jsx)(ki,{size:12}),e(`background_tasks`)]}),(0,W.jsx)(xp,{"aria-label":e(`close`),onClick:f,title:e(`close`),type:`button`,children:(0,W.jsx)(Mi,{size:10})})]}),(0,W.jsxs)(Sp,{children:[c.length>0&&(0,W.jsxs)(Cp,{children:[(0,W.jsxs)(wp,{children:[e(`index_tasks`),(0,W.jsx)(Tp,{children:c.length})]}),c.slice(0,mp).map(e=>(0,W.jsx)(Ep,{title:e,children:e},e)),c.length>mp&&(0,W.jsxs)(Dp,{children:[`+`,c.length-mp]})]}),l.length>0&&(0,W.jsxs)(Cp,{children:[(0,W.jsxs)(wp,{children:[e(`encryption`),(0,W.jsx)(Tp,{children:l.length})]}),l.slice(0,mp).map(e=>(0,W.jsx)(Ep,{title:e,children:e},e)),l.length>mp&&(0,W.jsxs)(Dp,{children:[`+`,l.length-mp]})]})]})]}),document.body)]})}var gp=C.button`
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
`,_p=C.span`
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
`,vp=C.div`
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
    ${bo}
    ${Se}
`,yp=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-shrink: 0;
    padding: 10px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,bp=C.span`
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
`,xp=C.button`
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
`,Sp=C.div`
    display: flex;
    flex-direction: column;
    gap: 14px;
    overflow-y: auto;
    padding: 12px;
`,Cp=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,wp=C.div`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 0 2px 4px;
    font-size: 9.5px;
    font-weight: 600;
    color: var(--text-tertiary);
    letter-spacing: 0.08em;
    text-transform: uppercase;
`,Tp=C.span`
    min-width: 15px;
    padding: 0 4px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    text-align: center;
`,Ep=C.div`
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
`,Dp=C.span`
    padding: 2px 4px;
    color: var(--text-tertiary);
    font-family: var(--font-mono);
    font-size: 9.5px;
`,Op={},kp=!1,Ap=new Set;function jp(e){Op=e;for(let e of Ap)e()}async function Mp(){let e=await Gl(),t={};for(let n of e)for(let e of n.shares)t[`${n.id}/${e.id}`]={device:n.name,share:e.name};jp(t)}function Np(){kp||(kp=!0,Mp().catch(()=>void 0),T.on(e=>{e.type===`share.peers`&&Mp().catch(()=>void 0)}))}function Pp(e){return Np(),Ap.add(e),()=>{Ap.delete(e)}}var Fp=()=>Op;function Ip(){return(0,V.useSyncExternalStore)(Pp,Fp)}var Lp={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`,history:`history`},Rp=`yafm://`,zp={overview:`home`,home:`home`,settings:`settings`,recycle:`recycle`,gallery:`gallery`,history:`history`};function Bp(e){let t=e.toLowerCase();return t.startsWith(`yafm://`)&&!t.startsWith(`yafm://share/`)}function Vp(e){return`${Rp}${e===`home`?`overview`:e}`}function Hp(e){return Bp(e)?zp[e.slice(7).replace(/\/+$/,``).toLowerCase()]??null:null}function Up(e){let t=e.trim();if(t.length===0)return null;if(!Bp(t))return t;let n=zp[t.slice(7).replace(/\/+$/,``).toLowerCase()];return n?Vp(n):null}function Wp({location:e,size:t=13}){switch(Hp(e)){case`home`:return(0,W.jsx)(di,{size:t});case`settings`:return(0,W.jsx)(Si,{size:t});case`recycle`:return(0,W.jsx)(Ai,{size:t});case`gallery`:return(0,W.jsx)(fi,{size:t});default:return y(e)?(0,W.jsx)(Vi,{size:t}):(0,W.jsx)(fi,{size:t})}}function Gp(e){let t=e.replace(/[\\/]+$/,``),n=Math.max(t.lastIndexOf(`\\`),t.lastIndexOf(`/`));return n>=0?t.slice(n+1):t}function Kp(){let e=D(),t=Ip();return n=>{let r=Hp(n);return r?e(Lp[r]):zl(n,t)??Gp(n)}}var qp=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBwUBAQEBAQEAAAAAAAAAAAAAAAEAAgMEEAEBAQEBAAAAAAAAAAAAAAAAERIBAhEBAQEBAQAAAAAAAAAAAAAAABEBEgL/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwDxxAmHhQpIJITECETAAiMajJRgw0UFLBNBhZpRNDQikijSDCKzgxpBiFZzqjSDCKygxpBiVZRRrFCqygRrFEayyEaxQqsYEbQsLVZQI2hYDWcUaQsTWaRGgQEqFRNAAoEqFAgkgUkkSChc2QFCoAEYMLNCDDc4MLNKMPDZI3SQY05w0LNZw3PJ4bnlM1nk2WmTZLNZQctsjlM1lkctcjlDpllZbZHKFYZHLbKiVY5WW2VkqschlvAiNYZCOiFyl0wyEb5DLTWawhY6Ml75TVYd4WN8liarCBG0L3garKBGkCJus4DSFiawiMoCQDRBoqGAEhNBjLFLBhoaJndJDQ8NzyWaSG55PzybnlM7pIaNMmymKzybnlrzybJZ3WfPJueWnPIxMVnk0aQYhus4aNIomaTI5PBiFJFDxRKkijSKIVnFGkUKrOKNIojWWQy2gRGschltAiNY5LlvAharn75LHRCxNZrn7wuXRC98lrPTm7wsdHfJe+U3mufvAjbvkIm6wgRtC94m6ygNIEDVZwIeBAaaGh4fnGHGs4bLTJueUzus8n55ac8mymN1nzyfnk/OGhZ3Sc8mjSGgZ3WcNzh4MLFLBhkgEGIUAFVUhCWqpGRaFKh0SjUoZEo1IyLVUTIKqkICkggQyRZwI1CIse8LG3eBFWqwyXvl0QsLVc/fJO+XT3yTvlN5rn75LHR3hcpuueFjfvkvfKarDvCxvCwN5rXJ8tOeTZc3nrPnk3PLTnDQs0mTQ0NEzSwYaCmSwySCSKUZEqpUNVSUvelRpQrPQaMXLWhWWg0oY10tMdBoxRvpaYaWlDy30tMNLSi5b6GsNDpRct6qw0PPQXLejWGjaQjajWOjaSjREo0A4BRBCBDJFnAjQIqc1lC5bQIms1z98ly6IWKt5rn75Ll0d4XIrWa2gw0FlwpYIiQCSqgEAoUwmoUnel70qH0Gmfel71qGNNF0z0XRh5a6L30y0Xvow8ttF0y0XTUMbaDTHS0oeWug0y0FMPLbS0x0qoY20tMNLSgjfRtOfQ6EUb6HTDS0ouXRo3PTm0bnoQcunRuenNo2hBy6NG059G0II6NGrn0aiCN6NY6NpkRoiU1CgqAIIFhwCJ3gRoCaooKqYwIUtLWooelpKHemGG70tJ3pa1DGmid6TvSUwxp30XTOlrUajTvovekpe9Mah6FZ0KYYehSUKTD0KShTDGlLSVBQ9VZ1VGNKqzqqUaUayqqUa0ayqoUbaNphRoXLfno2nPRoZjp0bnpzaNpDl089G05tG56Zg5dXPRuenLz0fnpkcunRq5+ejaEZjoo1hz0bnWRG1FlTVkQ6LRBhKWkpa7ZijSlpO9LWoYbvS96Wl71rMMNS0tLTGoaloUtMMHvS1FMMGhQAtQQRSlUgTS6CSQJIIEkikCSFAgoKBIwRpUFD0azGoRpRrKjQo2puemFGgR0c9G56c/OmoHLo56Pz05tG56ZjPLp56Pz05uejc9MwcunRtObno+hBy6OehrDno2mYzCUKWlr0Qw1LQBqGCAATEAgSHQSJgAKiRUKSKoaJEgQ8SVJAh4okzR4oCQDxRIgHgREoGiiJQMgioUCCSSQggRo0qCPRrMyEaUedZUaFG3On056asxmN9H56c9NoCOjno2nPz0NA5aoE9DIIUjAQgUCGJIAhkUWKGSRIoeIAkA8USIEaBEiRQ8CIkih4okzgRpAiNJAjSBEqzih4ojWcCNIEBZxQ8CAkA8BEoHgQEqGKBAhAEUCCNRpUEejSJCNaNZCFHckndySQlAkkkkkAQpAEKSBCkgQpAAMkioUiAGSBUYESwIdJEgQ6BZRRpAiLOBGkCAs4EaBAWcUaQIDWcCNIERZo8CAkiPABKjRQIooQgQgi+ikndwSQJCCRSSBIUCQggqFSgoFUIKCqpCgqSESpIUkkkkggSCSEAUBgSCBDIGlhY0AEkCNEDWUCNIERpIEPFBSzgRpFAWcCNIESpIoeKAs0eBEXYgoV3chRaFShwpaFKhlSVVKHqpKFSh6FLVUoaqkqqUPVSKoQ9Gs6NSh6qSqpRpVWdGpQ4s6qBGiJRoUMi0aAKBJGQIJJCCEQgCgFBFihkiSKHAEkCNEkzgRpFAWcUPFERoVFegDQQdSGhQRSqoJIaFBJDUCSVVBJDVQSA1UEENGlFIUkgNQCEI0qSNRpRCMNBBDRKI0CkABkkEKBBCkkgFIHEAgikkCkkU//2Q==`,Jp=`/assets/bloom-BpfZWiaG.mp4`,Yp=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBQcBAQEBAQEAAAAAAAAAAAAAAAABAgMEEAEBAQEBAQAAAAAAAAAAAAAAEQESAkERAQEBAQAAAAAAAAAAAAAAAAARAUH/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwD4lUhdHABSWIkk1ESQtZiJCmsxAEYMaiAoaGjUQhoaGjUQkGHg8tRGcGNOR5WIzijXkeViVjBjXkeVhWMGNeVCFYxRryuVisYo15DcIrFRrCxFJAjSFgpEeFiRQA0SRSoQZjSSSaqAUy0GCkipAkVkhTjGEkLUQBEY1EBQ0GNRCw0NDRrMZJDQ+YbPLUQkND55Ny1mMs+TctOT8tRGXI8teTcrEY8m5a8jyqMeR5bcjyQY8rltyPKjDlct+VysGHIcujkOQc/Icujku+RXPyEdHIckVzwsdELyiueBG+4XfJGmMCNYG4kXGUA8CMxrCAeBGdxoqFMxQAQZaBDFEVmIwY5xzCDmGhsxqISGzDQ2Y3mMlhobk/K5iEhs8tOT55bzEZZ5Pnlrnk3Kxlnyblpnk3Koz5Ny0hooz5HMaQYqE5XLSCozgw6EJFDpSEih0BIuTqCs+Q5ahFVlyHLaBAYcl5dELuCufkm+XTyXfKDm5LuOnfJN8jTm5LHRyTfKNMIEbb5LuMxWMBruBGdxqskcIzuNYRGgMbjSg5h4bPKRyJD55Pnk+eWoyzzybPLXPJs8tZiM88nzy0zybPK5iEzybPLTPJs8qhM8m5PBioXkYYWgoiiIkCqgotVUMiVVQ6J0qBxrOqg0qZ0aB0WqimBUQUCCgLCxoERWW4TlvAgrn3yTfLphd8iuXcLy6d8l3yzxXNvkkdO4TlNaxz8ljeF3yyrCBG24WM61jXk3LXkc8o5M88n5aZ5NGkJnk2eWmeTRQmYbMNBVCwRSokFDdUMiUvSjSlrPou+lRrQ6ZdF6UbdB0x6DoG/QdMOl0o26XTDoegjboenP0PQRv0PTn6HoI6Oh6c/RugdFGufo3QN6NYZ6P0K1FlRrKtEWjRVAhgQJCb5bQEVhvkvLeByiubfJN8unkm+UXHPvkm46eS8o1jaGhoaI5kh4hVAFBVBAtLWoh6FZ7pd9LBpvom+ib6JvpRr0TfTPfROlRrvovTLfRd9BG3RemNDpVjXpdMaFCNug6ZdBQjbpdMaqLG3S6Y1UI36XTCjTdI6Oh6c/Q9FHR0bPTn6HPQR056P05c9Gz0EdWejZ6c2ejdIOrNGufPRs9IropmGejVBqiUzKiEQopYEOCDLfJeW8LEaFAFajmYN0tJvpqDSk30TfRN9LBp0TpnvovSxGm+idM90taGm+ib6Z0tFadFrOhQh99FpKqENQpKqLD0KRVCGoUtVCGqpFRYeqkqCNKqRUI0qrOjUI16GsaNKRt0bPTCjmhHRno2enPTUI6c9Hz05c9Gz0hHXno+enJno+ekHX0bPTlz0fPSDppq5s9Hz0it6LGm6QaIlGsqy30XpnQ6d4wfou6z6LurA++ib6JS7qhqXdLS1SGpaBRYNLUAQaWoBYgSCAkkAQgKgEEEkkEgQCgQCgSVYKoJCGo0iKRpRrOjSkbUc1jRqUjo6HPTCmpUjoz0fPTmz0bPSEdWej56cuejZ6Qjrz0bPTlz0bPSDqz0frHLno3SDKl3S7pXpSGpaBVINBAqwAEAiAUBQMoBQh4oikgQ8UBnFGkCAQGkLEQoHigpIB0BEYGQqMEAEMBFSSZEkkVJIBVBIGo0glGlHNZUag3o1jRzSkdGejZ6c9NUHTno3Tm6NRIZJPUAhBQAMghUeKCwiPFBISKNIECEih4ogSBGkUUZxQ8UBnFGkCAzijSBEGcCNYEBlAjWBEGcCNIEQZwI0gIEA8CMhEeBEUqFMgJJFSSQSSSrBGlQQ9GkFKRpRrOqg7YMMnsIWKHQQkGGQQsUMoEKJgCAhSgBDIQsUMgLFDIQkUMhSRQ4QQkCNIEQZwI1gQGUUaQIgzgRpAjIygRrAiDKKNIEZGcBpAiKzUOEQJAaQIypEYIighSKApIJJIPURge0gJIEklEgVAUACGRaqqGRaqBgCoQUCAUCAUCQSSQSSAAhkhCwIcEISBDxIsZwsawIiM4EaQIis4EaQIyM4WNYEQZwI1gRlWcBpAiKQI0iiDOI8UFegiqvYCi0KIZUtCqHoUlCiHqZ1UQ9VZ1URpVWdGgeqkoUGlVZ1UGlGs6qDSolVBoqSqoNESqoHRaqimRaKApJAEKRSxQUgSKHSDOBGkCMqzijSBEGcCNIoKzgRpFEGcCNIog0oVaHx60GhSoBoUErKqoAA0KgEGqglBqoJEGqggFVAA0aUQGqgIDVQTIZUEBqOFNgoiAsqKAUBQCioQFFSSQQCCKkkgEUFIpYoKAIEMCD//2Q==`,Xp=`/assets/drift-BRBSQL2_.mp4`,Zp=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFoAAAMBAQEAAAAAAAAAAAAAAAEAAgMEBwEBAQEBAQAAAAAAAAAAAAAAAAECAwQQAQEBAQEAAAAAAAAAAAAAAAARARICEQEBAQEAAAAAAAAAAAAAAAAAEQES/8AAEQgA2AGAAwEiAAIRAAMRAP/aAAwDAQACEQMRAD8A8aAl5HpJJVCSRkklQkjFQCIiAVQxQCMGIJGKgwRMMXDFqoFcCFElcMKIK4YogrhgICNIYKzgNIEVUFUKCSJFAiRQIgikkikQKKJARoklBmSWXMkiqAJEQCJVCVQwAGKgwImDFQYURFRcGBEQYuDEqxnBjWGFOWcPLWGFWM4Y0hi0jOBGsMSkZcmNoEWkZQI1hi05YwxrA5KRlAjWBFpGUCNIECMy0gQqsyqGCpIlFAkigJKKSSKgiKOaREYIkYqDAiYMVmKhSIioqKgREVFxWeUqxnFZi4qJSIgxcHMKsRBi4MKvKIMXDCrEQxYxKsRDFwwpEQxcMCIgRpDFpyyh5awIU5ZQI1gRacsoEbQItTlhuBG24EKkYwI2iItIyhjSJi0jOA0gQqxANIkEgoEUCJBIqgxliJioqKgREGNIMFiIrlcVmJSIzFRcVEa5ZxUXBiVYmDFCLEwqIsASQhJIEkikkiEQIowwKNAww0RQgRRBEMWARnAjSFanLKJjWBFqcsYEbRMWnLGBG0TCpGMCNYEEjKBGkCKM4DSBBRiovkYxUiMxUXmKhV5RFRcGIsTBi4KLEwYJFhJIEkFgJTQqxFGooUiVdNZ01YlaUKzppErSmsqasK1o1lTSFa01nTUi1rRrKjSLWtLOjUjVWKKNRVEKIpCDRRYjcCNElIzgRpAi1OWUTG0CFTlhExvExacsYEbRO4tSNIMXBjCxMGKgwaiRgwgAgRBAKFVBCp3QqxKtNRU1qMbq6FRU1YzWlCs+grUStKFZ00iVdNZ0KsStKazppCtKNZU0hW1HpjRpFrWjWNNSLW9VWHQ9JFreqrDpVZjea2o1jVVI1mtc1TLpVZjeasUUUaqgIoBAigSrEQI0gQpGXIRrAi1IoSQICFWIQChViCmhU7rUZ3VVNTQrWYxujuhUboVrMZqqmpoVYzRoVNTutRldCpBYiqFTSRBpqSQVTUEgumoIq6NZiIujWdGkWtKqsqakVtRrHNVUjWa26VWFVWY1mt6qsKrpncazW+aqsM1WazG81tmqrHNVWY3mtSijWY1mrIGs60SJRYmgAV1jnVVNTQ3WoxR3U7oVNazGd0aFTU1rMY3VVNCg1ENTukFjJApaINSICQgIKkICAEBASEkgSBASBASBQUakoLGoEVdVWVGo01qqxo5rMVtV5rDNVWdxqt80axzVVncbzW+aqsM1VZjea3qqwqs9M7jVbUWVVWY3mooVNCu8cRoUAajJAKGtIUiCpAJKpAASqRIKhCJBRUiQWAkSCiETDFQwSIhUARJVACJKiJEkSEAiCEJJCCaBQVRqSiqqqgorWjWY1mK1qqxqs1I1W1VWNGsxvNb5qqwzVZrMaqgEHaJCBKkSRBSARhVIkqCBABRCJKgUiSoiRJUQiIYqESIhiwUiIVhBIiBGkCIkRCuAEQVGBEFUCCRMKgQiSoiQCIIsJJQEQKKoagQXRqBZaaVVZDUV0kQdHWEkqQCJCASQiSoFIBJEJJEAiQAiAhJIARIAAkSBCJFiQiwgkTAiyJEQIuEIzCNIYiRmDSJgRJijAiQVChAJIkJJRSICgRAUV2AS29BJAQkKCoopIggFKpRACIJCmhRIUgJSRFECAkCFEgQEgRRAigBEAJIoJhgkIkIshEQI0AIiBFwxEiIDSGBGZi4YEQVwEIkqhiEdFCppdHSjQCmiUTU0FSqCppEqqaimiVVNTQqpV01FCiVdNRTQq6amhQrShU0iVdNRRFqqKKahV0UUi1ZSNQokKRaIgUUSBRRJIEkooQSSgQwSlEwxRCJhURYkxRCJpoF0ZIEqyaFICGhSVQCSIQJEJpBQaaBEEkBBICgRAgJARaNGpEXBopUijSAookBRRopFFwSSNEQFFwiA4ypIkAMEigRKKBEg/9k=`,Qp=`/assets/ember-CtSz0YxR.mp4`,$p=[{name:`blue`,accent:`#3b82f6`,secondary:`#6366f1`},{name:`indigo`,accent:`#6366f1`,secondary:`#8b5cf6`},{name:`violet`,accent:`#8b5cf6`,secondary:`#d946ef`},{name:`teal`,accent:`#14b8a6`,secondary:`#0ea5e9`},{name:`green`,accent:`#22c55e`,secondary:`#14b8a6`},{name:`amber`,accent:`#f59e0b`,secondary:`#f97316`},{name:`rose`,accent:`#f43f5e`,secondary:`#ec4899`},{name:`slate`,accent:`#64748b`,secondary:`#94a3b8`}],em=[{id:`aurora`,name:`aurora`},{id:`dunes`,name:`dunes`},{id:`tide`,name:`tide`}],tm=[{id:`builtin:video:drift`,name:`drift`,url:Xp,poster:Yp},{id:`builtin:video:ember`,name:`ember`,url:Qp,poster:Zp},{id:`builtin:video:bloom`,name:`bloom`,url:Jp,poster:qp}],nm=em.map(e=>({...e,variants:$p.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:cm(lm(e.id,t,!1)),lightUrl:cm(lm(e.id,t,!0))}))})),rm=[{id:`ridgeline`,name:`ridgeline`},{id:`skyline`,name:`skyline`},{id:`orbit`,name:`orbit`}].flatMap(e=>$p.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:cm(um(e.id,t,!1)),lightUrl:cm(um(e.id,t,!0))}))),im=new Map([...nm.flatMap(e=>e.variants),...rm].map(e=>[e.id,e])),am=new Map(tm.map(e=>[e.id,e]));function om(e,t=`dark`){if(am.has(e))return am.get(e).url;let n=im.get(e)??im.get(`builtin:${e.split(`:`)[1]??``}:indigo`);return n?t===`light`?n.lightUrl:n.url:null}function sm(e){return am.has(e)}function cm(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}function lm(e,t,n){return e===`dunes`?gm(t,n):e===`tide`?_m(t,n):hm(t,n)}function um(e,t,n){return e===`skyline`?fm(t,n):e===`orbit`?pm(t,n):dm(t,n)}function dm({accent:e,secondary:t},n){let r=$(t,n?`#e8eefc`:`#05070f`,n?.9:.86),i=$(e,n?`#f6f8ff`:`#0b1020`,n?.84:.72),a=$(t,n?`#dbe3f0`:`#0a0f1d`,n?.55:.66),o=$(e,n?`#c3cfdf`:`#060a14`,n?.6:.74),s=n?`#e9eefb`:`#05070d`,c=$(e,n?`#a9b8cc`:`#03050a`,n?.62:.9);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function fm({accent:e,secondary:t},n){let r=$(t,n?`#e9eefc`:`#07040d`,n?.9:.84),i=$(e,n?`#f4f6ff`:`#100716`,n?.82:.7),a=$(e,n?`#b7c4d6`:`#08050e`,n?.7:.82),o=$(t,n?`#c9d3e2`:`#0b0613`,n?.66:.78),s=[[60,560,110],[190,470,90],[300,620,130],[450,390,100],[570,510,120],[710,330,110],[840,580,150],[1010,450,90],[1120,360,120],[1260,540,110],[1390,420,100],[1510,590,150],[1680,460,120],[1820,520,100]].map(([t,n,r],i)=>`<rect x="${t}" y="${n}" width="${r}" height="${1080-n}" fill="${i%2?a:o}" opacity="0.92"/>`+Array.from({length:5},(a,o)=>`<rect x="${t+14}" y="${n+24+o*34}" width="${Math.max(8,r-28)}" height="9" fill="${e}" opacity="${.16+i%3*.05}"/>`).join(``)).join(``);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function pm({accent:e,secondary:t},n){let r=$(e,n?`#eef3ff`:`#03050d`,n?.88:.9),i=$(t,n?`#f8faff`:`#05030c`,n?.9:.94),a=$(t,e,.35),o=Array.from({length:90},(e,t)=>`<circle cx="${(t*197+83)%1920}" cy="${(t*311+149)%1080}" r="${t%9==0?2.4:1.2}" fill="${n?`#64748b`:`#ffffff`}" opacity="${.18+t%5*.08}"/>`).join(``);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function mm(e){let t=e.replace(`#`,``),n=t.length===3?t.split(``).map(e=>e+e).join(``):t;return[Number.parseInt(n.slice(0,2),16),Number.parseInt(n.slice(2,4),16),Number.parseInt(n.slice(4,6),16)]}function $(e,t,n){let[r,i,a]=mm(e),[o,s,c]=mm(t),l=(e,t)=>Math.round(e+(t-e)*n);return`#${[l(r,o),l(i,s),l(a,c)].map(e=>e.toString(16).padStart(2,`0`)).join(``)}`}function hm({accent:e,secondary:t},n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}function gm({accent:e,secondary:t},n){let r=$(t,n?`#fff4e2`:`#120a05`,n?.9:.84),i=$(t,n?`#fff8ee`:`#1c0f07`,n?.82:.7),a=$(e,t,.25),o=$(e,n?`#e2cdae`:`#160b04`,n?.5:.55),s=$(e,n?`#ecdcc2`:`#1a0d05`,n?.6:.7),c=$(e,n?`#d9c1a2`:`#0b0603`,n?.7:.82);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}function _m({accent:e,secondary:t},n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}var vm=/\.(mp4|webm|mov|m4v|ogv|mkv|avi|wmv)$/i;function ym(e){return vm.test(e)}function bm({settings:e,theme:t}){let n=e?.backgroundSource??null,r=n?.startsWith(`url:`)?n.slice(4):c(n)?n:null,i=n?.startsWith(`file:`)?n.slice(5):null,a=Me(i),o=n?.startsWith(`builtin:`)?om(n,t):r??a,s=r===null?i===null?n!==null&&sm(n):ym(i):ym(r.split(/[?#]/)[0]);if(!n||!o)return null;let l=`blur(${e?.backgroundBlur??Ve().backgroundBlur}px) saturate(${e?.backgroundSaturation??Ve().backgroundSaturation}%) brightness(${e?.backgroundBrightness??Ve().backgroundBrightness}%)`;return(0,W.jsxs)(xm,{"aria-hidden":!0,children:[s?(0,W.jsx)(Cm,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:o,style:{filter:l}}):(0,W.jsx)(Sm,{src:o,style:{filter:l}}),(0,W.jsx)(wm,{})]})}var xm=C.div`
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
`,Sm=C.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,Cm=C.video`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,wm=C.div`
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(var(--bg-rgb), 0.28), rgba(var(--bg-rgb), 0.5)),
    radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.08), transparent 60%);

    /* The light artwork is drawn pale already, so it only keeps a faint accent glow. */
    html[data-theme="light"] & {
        background: radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.06), transparent 60%);
    }
`;function Tm({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=D(),s=(0,V.useRef)(null),[c,l]=(0,V.useState)(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return(0,V.useEffect)(()=>{s.current?.focus();let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200),r=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),i()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,r,!0),()=>{window.clearInterval(t),window.removeEventListener(`keydown`,r,!0)}},[n,i]),(0,yo.createPortal)((0,W.jsx)(km,{onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,W.jsxs)(Am,{role:`alertdialog`,"aria-modal":`true`,children:[(0,W.jsx)(jm,{children:o(`protected_folder`)}),(0,W.jsx)(Mm,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),(0,W.jsx)(Nm,{children:t.map(e=>(0,W.jsxs)(Pm,{children:[(0,W.jsx)(Fm,{children:e.path}),(0,W.jsx)(Im,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),(0,W.jsx)(Lm,{children:Em(o,u,r??!1)}),(0,W.jsx)(Rm,{children:Dm(o,u)}),(0,W.jsx)(zm,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),(0,W.jsxs)(Bm,{children:[(0,W.jsx)(Vm,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),(0,W.jsx)(Hm,{disabled:c>0,onClick:a,type:`button`,children:c>0?Om(o,u,c):Om(o,u,0)})]})]})}),document.body)}function Em(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function Dm(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function Om(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var km=C.div`
    position: fixed;
    inset: 0;
    z-index: 3500;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.76);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    ${L}
`,Am=C.div`
    width: min(560px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ze}
`,jm=C.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,Mm=C.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Nm=C.div`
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
`,Pm=C.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Fm=C.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,Im=C.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,Lm=C.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,Rm=C.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,zm=C.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,Bm=C.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,Vm=C.button`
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
`,Hm=C.button`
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
`;function Um({title:e,initial:t,confirmLabel:n,colors:r,initialColor:i,onCancel:a,onConfirm:o}){let s=D(),[c,l]=(0,V.useState)(t),[u,d]=(0,V.useState)(i??r?.[0]?.value),f=(0,V.useRef)(null);(0,V.useEffect)(()=>{f.current?.focus(),f.current?.select()},[]),(0,V.useEffect)(()=>{let e=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),a())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[a]);let p=()=>{let e=c.trim();e.length>0&&o(e,u)};return(0,yo.createPortal)((0,W.jsx)(Wm,{onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,W.jsxs)(Gm,{"aria-modal":`true`,role:`dialog`,children:[(0,W.jsx)(Km,{children:e}),(0,W.jsx)(qm,{"aria-label":e,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),p())},ref:f,value:c}),r&&r.length>0&&(0,W.jsx)(Jm,{children:r.map(e=>(0,W.jsx)(Ym,{"aria-label":e.label,"aria-pressed":e.value===u,$active:e.value===u,$color:e.value,onClick:()=>d(e.value),title:e.label,type:`button`},e.value))}),(0,W.jsxs)(Xm,{children:[(0,W.jsx)(Zm,{onClick:a,type:`button`,children:s(`cancel`)}),(0,W.jsx)(Qm,{disabled:c.trim().length===0,onClick:p,type:`button`,children:n})]})]})}),document.body)}var Wm=C.div`
    position: fixed;
    inset: 0;
    z-index: 3000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
    ${L}
`,Gm=C.div`
    width: min(440px, 100%);
    padding: 20px 22px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-elevated);
    box-shadow: var(--shadow-dialog);
    ${ze}
`,Km=C.h3`
    margin-bottom: 14px;
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
`,qm=C.input`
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
`,Jm=C.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
`,Ym=C.button`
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
`,Xm=C.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 18px;
`,Zm=C.button`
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
`,Qm=C(Zm)`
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
`;function $m(){let e=D(),[t,n]=(0,V.useState)(null),r=(0,V.useRef)(null),i=(0,V.useRef)(null);(0,V.useEffect)(()=>(Je(e=>new Promise(t=>{r.current=t,n(e)})),()=>Je(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return(0,V.useEffect)(()=>{if(t===null)return;i.current?.focus();let e=e=>{(e.key===`Escape`||e.key===`Enter`)&&(e.preventDefault(),e.stopPropagation(),a())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[t]),t===null?null:(0,yo.createPortal)((0,W.jsx)(eh,{onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,W.jsxs)(th,{role:`alertdialog`,"aria-modal":`true`,children:[(0,W.jsx)(nh,{children:e(`notice`)}),(0,W.jsx)(rh,{children:t}),(0,W.jsx)(ih,{children:(0,W.jsx)(ah,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var eh=C.div`
    position: fixed;
    inset: 0;
    z-index: 3000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
    ${L}
`,th=C.div`
    width: min(440px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ze}
`,nh=C.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,rh=C.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`,ih=C.div`
    display: flex;
    justify-content: flex-end;
`,ah=C.button`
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
`;function oh({value:e,onPick:t,onClose:n,allowDefault:r=!0}){let i=D(),a=(0,V.useRef)(null),o=(0,V.useRef)(null),[s,c]=(0,V.useState)(null);return(0,V.useLayoutEffect)(()=>{let e=a.current?.parentElement;if(!e)return;let t=e.getBoundingClientRect();c({top:t.bottom+6,left:t.left})},[]),(0,V.useLayoutEffect)(()=>{if(!s||!o.current)return;let e=o.current.getBoundingClientRect(),t=e.bottom>window.innerHeight-8?Math.max(8,s.top-e.height-12):s.top,n=e.right>window.innerWidth-8?Math.max(8,window.innerWidth-e.width-8):s.left;(t!==s.top||n!==s.left)&&c({top:t,left:n})},[s]),(0,V.useEffect)(()=>{if(!n)return;let e=e=>{e.target?.closest(`[data-icon-menu]`)||n()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,n),window.addEventListener(`resize`,n),document.addEventListener(`scroll`,n,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,n),window.removeEventListener(`resize`,n),document.removeEventListener(`scroll`,n,!0)}},[n]),(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`span`,{ref:a,style:{display:`none`}}),s&&(0,yo.createPortal)((0,W.jsxs)(sh,{"data-icon-menu":`true`,onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),ref:o,style:{position:`fixed`,top:s.top,left:s.left},children:[Object.keys(rc).map(n=>(0,W.jsx)(ch,{$active:e===n,onClick:()=>t(n),title:n,type:`button`,children:rc[n](16)},n)),(0,W.jsx)(ch,{onClick:async()=>{let e=await oo([`.png`,`.ico`,`.svg`,`.jpg`,`.jpeg`,`.webp`]);e&&t(`file:${e}`)},title:i(`choose_an_image`),type:`button`,children:(0,W.jsx)(vi,{size:13})}),r&&(0,W.jsx)(ch,{$active:!e,onClick:()=>t(null),title:i(`default`),type:`button`,children:(0,W.jsx)(Mi,{size:12})})]}),document.body)]})}var sh=C.div`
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
`,ch=C.button`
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
`,lh=[{bit:256,group:`owner`,action:`read`},{bit:128,group:`owner`,action:`write`},{bit:64,group:`owner`,action:`execute`},{bit:32,group:`group`,action:`read`},{bit:16,group:`group`,action:`write`},{bit:8,group:`group`,action:`execute`},{bit:4,group:`other`,action:`read`},{bit:2,group:`other`,action:`write`},{bit:1,group:`other`,action:`execute`}];function uh({request:e}){let t=D(),n=(0,V.useRef)(null),r=e.items.length===1,i=e.canUseSystemSheet,[a,o]=(0,V.useState)(`general`),[s,c]=(0,V.useState)(e.items[0]),[l,u]=(0,V.useState)(s.name),[d,f]=(0,V.useState)(xh(s,`ReadOnly`)),[p,m]=(0,V.useState)(xh(s,`Hidden`)),[g,_]=(0,V.useState)(xh(s,`Archive`)),[y,b]=(0,V.useState)(s.unixModeValue??0),[x,S]=(0,V.useState)(!1),[C,w]=(0,V.useState)(null),[T,E]=(0,V.useState)(null),[O,k]=(0,V.useState)(!1),ee=(0,V.useRef)(!1),[te,ne]=(0,V.useState)(null),[re,ie]=(0,V.useState)(0),[ae,oe]=(0,V.useState)(``),[A,se]=(0,V.useState)([]),[j,ce]=(0,V.useState)({}),[le,ue]=(0,V.useState)(!1),[de,fe]=(0,V.useState)(!1),[pe,me]=(0,V.useState)(!1),he=(0,V.useRef)(!1),ge=r&&!s.error,M=r&&!s.directory&&!s.error,_e=ge&&l.trim()!==s.name,ve=ge&&i&&(d!==xh(s,`ReadOnly`)||p!==xh(s,`Hidden`)||!s.directory&&g!==xh(s,`Archive`)),N=ge&&!i&&y!==(s.unixModeValue??0),ye=ge&&!i&&(N||le&&s.directory),P=te!==null&&!gh(A,te.tags),be=te!==null&&re!==te.rating,xe=te!==null&&ae!==(te.comment??``),Se=te!==null&&!_h(j,te.colors),Ce=P||be||xe||Se,we=_e||ve||ye||Ce,Te=e=>{c(e),u(e.name),f(xh(e,`ReadOnly`)),m(xh(e,`Hidden`)),_(xh(e,`Archive`)),b(e.unixModeValue??0)},Ee=async()=>{if(!we||x)return!0;S(!0),w(null);try{let e=s.path;if(_e){let n=await B(e,l.trim());if(!n.ok)return w(n.error??t(`could_not_rename_the_entry`)),!1;e=n.path??e}if(ve||ye){let n=await et({path:e,readOnly:i?d:void 0,hidden:i?p:void 0,archive:i&&!s.directory?g:void 0,unixMode:i?void 0:y,recursive:!i&&s.directory?le:void 0});if(!n.ok)return w(n.error??t(`could_not_change_the_properties`)),!1;n.info&&(Te(n.info),e=n.info.path)}if(Ce){if(!await it({path:e,tags:P?A:void 0,rating:be?re:void 0,comment:xe?ae:void 0,colors:Se?j:void 0}))return w(t(`could_not_change_the_properties`)),!1;ne({tags:[...A],rating:re,comment:ae.length>0?ae:null,editable:!0,allTags:(te?.allTags??[]).map(e=>({...e,color:j[e.name]??e.color})),colors:{...j}})}if(_e&&!ve&&!N){let t=await lt(e);t&&Te(t)}return!0}finally{S(!1)}},F=()=>bt(),De=async()=>{await Ee()&&F()};(0,V.useEffect)(()=>{a===`hashes`&&!ee.current&&M&&(ee.current=!0,k(!0),st(s.path).then(e=>E(e),()=>E({items:[]})).finally(()=>k(!1)))},[a,M,s.path]),(0,V.useEffect)(()=>{a===`details`&&!he.current&&r&&(he.current=!0,ot(s.path).then(e=>{e&&(ne(e),ie(e.rating),oe(e.comment??``),se(e.tags),ce(e.colors))},()=>void 0))},[a,r,s.path]);let Oe=async()=>{let e=await lt(s.path);e&&Te(e)},ke=async e=>{if(me(!1),!ge)return;let n=s.path.replace(/[\\/][^\\/]+$/,``),r=v(s.path),i=e===null?null:e.startsWith(`file:`)?e:`icon:${e}`;await Ue(n,r,i)?(c(e=>({...e,iconSource:i})),Le()):w(t(`could_not_change_the_properties`))};return(0,V.useEffect)(()=>{n.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),bt()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[]),(0,yo.createPortal)((0,W.jsx)(Ch,{onPointerDown:e=>{e.target===e.currentTarget&&F()},children:(0,W.jsxs)(wh,{role:`dialog`,"aria-modal":`true`,"aria-label":t(`properties`),children:[(0,W.jsx)(Th,{children:r?(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(Dh,{disabled:!ge,onClick:()=>me(e=>!e),title:ge?t(`change_icon`):void 0,type:`button`,children:(0,W.jsx)(bh,{info:s})}),pe&&(0,W.jsx)(oh,{allowDefault:!0,onClose:()=>me(!1),onPick:e=>void ke(e),value:s.iconSource?.startsWith(`icon:`)?s.iconSource.slice(5):void 0}),(0,W.jsxs)(Oh,{children:[(0,W.jsx)(Ah,{"aria-label":t(`name`),disabled:!ge,onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Enter`&&De()},spellCheck:!1,value:l}),(0,W.jsx)(jh,{children:Ra(s.name,s.directory,s.linkTarget,t)})]})]}):(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(Dh,{children:(0,W.jsx)(fi,{size:30})}),(0,W.jsxs)(Oh,{children:[(0,W.jsx)(kh,{children:t(`count_items`,{count:e.items.length})}),(0,W.jsx)(jh,{children:t(`selection`)})]})]})}),(0,W.jsx)(Mh,{}),r&&(0,W.jsxs)(Nh,{role:`tablist`,children:[(0,W.jsx)(Ph,{$active:a===`general`,onClick:()=>o(`general`),role:`tab`,type:`button`,children:t(`general`)}),(0,W.jsx)(Ph,{$active:a===`details`,onClick:()=>o(`details`),role:`tab`,type:`button`,children:t(`details`)}),M&&(0,W.jsx)(Ph,{$active:a===`hashes`,onClick:()=>o(`hashes`),role:`tab`,type:`button`,children:t(`hashes`)}),!i&&(0,W.jsx)(Ph,{$active:a===`permissions`,onClick:()=>o(`permissions`),role:`tab`,type:`button`,children:t(`permissions`)})]}),(0,W.jsxs)(Fh,{children:[r?s.error?(0,W.jsx)(Og,{children:s.error}):a===`general`?(0,W.jsx)(dh,{info:s,readOnly:d,hidden:p,archive:g,windows:i,editable:ge,onRefresh:()=>void Oe(),onReadOnly:f,onHidden:m,onArchive:_}):a===`details`?(0,W.jsx)(fh,{info:s,editable:ge&&te!==null,allTags:te?.allTags??[],tags:A,colors:j,rating:re,comment:ae,onTags:se,onColors:ce,onRating:ie,onComment:oe}):a===`hashes`?(0,W.jsx)(ph,{hashes:T,hashing:O}):(0,W.jsx)(mh,{info:s,mode:y,recursive:le,advanced:de,onAdvanced:fe,onRecursive:ue,onChange:b}):(0,W.jsx)(wg,{children:e.items.map(e=>(0,W.jsxs)(Tg,{children:[(0,W.jsx)(Eg,{title:e.path,children:e.name}),(0,W.jsx)(Dg,{children:e.error?e.error:e.directory?t(`folder`):h(e.size)})]},e.path))}),C&&(0,W.jsx)(Og,{children:C})]}),(0,W.jsx)(Mh,{}),(0,W.jsxs)(kg,{children:[i&&(0,W.jsx)(jg,{onClick:()=>void rt(e.items.map(e=>e.path)),type:`button`,children:t(`windows_properties`)}),(0,W.jsx)(Ag,{}),(0,W.jsx)(Mg,{disabled:x,onClick:()=>void De(),ref:n,type:`button`,children:t(`ok`)}),(0,W.jsx)(Mg,{disabled:x,onClick:F,type:`button`,children:t(`cancel`)}),(0,W.jsx)(Mg,{disabled:x||!we,onClick:()=>void Ee(),type:`button`,children:t(`apply`)})]})]})}),document.body)}function dh({info:e,readOnly:n,hidden:r,archive:i,windows:a,editable:o,onRefresh:s,onReadOnly:c,onHidden:l,onArchive:u}){let d=D(),f=e.path.slice(0,Math.max(0,e.path.length-e.name.length-1)),p=Math.max(0,e.volumeTotal-e.volumeFree),m=e.volumeTotal>0?p/e.volumeTotal:0;return(0,W.jsxs)(Lh,{children:[(0,W.jsxs)(Rh,{children:[(0,W.jsx)(zh,{children:d(`general`)}),(0,W.jsx)(Bh,{onClick:s,title:d(`refresh`),type:`button`,children:(0,W.jsx)(_i,{size:12})})]}),(0,W.jsxs)(Ih,{children:[(0,W.jsx)(vh,{label:d(`type`),value:Ra(e.name,e.directory,e.linkTarget,d)}),(0,W.jsx)(vh,{label:d(`location`),value:f,wrap:!0}),(0,W.jsx)(vh,{label:d(`size`),value:e.size>0?d(`bytes_in_parentheses`,{size:h(e.size),bytes:e.size.toLocaleString()}):`—`}),e.directory&&(0,W.jsx)(vh,{label:d(`items`),value:d(`count_files_and_folders`,{files:e.fileCount,folders:e.folderCount})}),!e.directory&&e.sizeOnDisk>0&&(0,W.jsx)(vh,{label:d(`size_on_disk`),value:h(e.sizeOnDisk)}),e.fileSystem&&(0,W.jsx)(vh,{label:d(`filesystem`),value:e.fileSystem}),e.mountPoint&&(0,W.jsx)(vh,{label:d(`mount_point`),value:e.mountPoint,wrap:!0}),e.mountSource&&(0,W.jsx)(vh,{label:d(`mount_source`),value:e.mountSource,wrap:!0}),a?(0,W.jsx)(vh,{label:d(`attributes`),value:(0,W.jsxs)(pg,{children:[(0,W.jsx)(yh,{checked:n,disabled:!o,label:d(`read_only`),onChange:c}),(0,W.jsx)(yh,{checked:r,disabled:!o,label:d(`hidden`),onChange:l}),!e.directory&&(0,W.jsx)(yh,{checked:i,disabled:!o,label:d(`archive`),onChange:u})]})}):(0,W.jsx)(vh,{label:d(`attributes`),value:e.attributes.map(e=>Sh(d,e)).join(`, `)||`—`}),(0,W.jsx)(vh,{label:d(`created`),value:(0,W.jsx)(hh,{value:e.created})}),(0,W.jsx)(vh,{label:d(`modified`),value:(0,W.jsx)(hh,{value:e.modified})}),(0,W.jsx)(vh,{label:d(`accessed`),value:(0,W.jsx)(hh,{value:e.accessed})})]}),e.volumeTotal>0&&(0,W.jsxs)(Hh,{children:[(0,W.jsxs)(Uh,{children:[(0,W.jsx)(`span`,{children:d(`free_space`)}),(0,W.jsxs)(`span`,{children:[h(e.volumeFree),` / `,h(e.volumeTotal)]})]}),(0,W.jsx)(Wh,{children:(0,W.jsx)(Gh,{$tone:t(m),$width:Math.round(m*100)})}),(0,W.jsxs)(Kh,{children:[Math.round((1-m)*100),`%`]})]})]})}function fh({info:e,editable:t,allTags:n,tags:r,colors:i,rating:a,comment:o,onTags:s,onColors:c,onRating:l,onComment:u}){let d=D(),[f,p]=(0,V.useState)(``),[m,h]=(0,V.useState)(`#2dd4bf`),g=e=>i[e]??n.find(t=>t.name===e)?.color??`#64748b`,_=[...new Set([...n.map(e=>e.name),...r])].sort((e,t)=>e.localeCompare(t)),v=e=>s(r.includes(e)?r.filter(t=>t!==e):[...r,e]),y=(e,t)=>c({...i,[e]:t}),b=()=>{let e=f.trim();e.length!==0&&(r.includes(e)||s([...r,e]),c({...i,[e]:m}),p(``))};return(0,W.jsxs)(Lh,{children:[(0,W.jsx)(Rh,{children:(0,W.jsx)(zh,{children:d(`details`)})}),(0,W.jsxs)(Ih,{children:[(0,W.jsx)(vh,{label:d(`type`),value:Ra(e.name,e.directory,e.linkTarget,d)}),(0,W.jsx)(vh,{label:d(`path`),value:e.path,wrap:!0}),e.linkTarget&&(0,W.jsx)(vh,{label:d(`link_target`),value:e.linkTarget,wrap:!0}),e.unixMode&&(0,W.jsx)(vh,{label:d(`permissions`),value:(0,W.jsx)(hg,{children:e.unixMode})})]}),(0,W.jsxs)(qh,{children:[(0,W.jsx)(Jh,{children:d(`tags`)}),_.length>0&&(0,W.jsx)(Xh,{children:_.map(e=>{let n=g(e),i=r.includes(e);return(0,W.jsxs)(Zh,{children:[(0,W.jsx)(kc,{ariaLabel:d(`color_of_tag`,{tag:e}),disabled:!t,title:d(`change_this_tag_s_color`),value:n,onChange:t=>y(e,t)}),(0,W.jsxs)(Qh,{$color:n,$ink:Xc(n),$on:i,disabled:!t,onClick:()=>v(e),type:`button`,children:[i&&(0,W.jsx)(ji,{size:10}),(0,W.jsx)(`span`,{children:e})]})]},e)})}),(0,W.jsxs)(Yh,{children:[(0,W.jsx)(kc,{ariaLabel:d(`color_of_the_new_tag`),disabled:!t,title:d(`color_of_the_new_tag`),value:m,onChange:h}),(0,W.jsx)($h,{disabled:!t,onChange:e=>p(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),b())},placeholder:d(`new_tag`),value:f}),(0,W.jsxs)(eg,{disabled:!t||f.trim().length===0,onClick:b,type:`button`,children:[(0,W.jsx)(vi,{size:11}),d(`add`)]})]})]}),(0,W.jsxs)(qh,{children:[(0,W.jsx)(Jh,{children:d(`rating`)}),(0,W.jsx)(tg,{children:[1,2,3,4,5].map(e=>(0,W.jsx)(ng,{$on:e<=a,"aria-label":String(e),disabled:!t,onClick:()=>l(a===e?0:e),type:`button`,children:(0,W.jsx)(ia,{size:16})},e))})]}),(0,W.jsxs)(qh,{children:[(0,W.jsx)(Jh,{children:d(`comment`)}),(0,W.jsx)(rg,{disabled:!t,onChange:e=>u(e.target.value),rows:3,spellCheck:!1,value:o})]})]})}function ph({hashes:e,hashing:t}){let n=D(),[r,i]=(0,V.useState)(``);if(t||!e)return(0,W.jsxs)(gg,{children:[n(`calculating`),`…`]});if(e.error)return(0,W.jsx)(Og,{children:e.error});let a=(e.items??[]).filter(e=>e.value.length>0),o=r.trim().toLowerCase(),s=o.length>0?a.some(e=>e.value.toLowerCase()===o):null;return(0,W.jsxs)(`div`,{children:[(0,W.jsx)(Ih,{children:a.map(e=>(0,W.jsx)(vh,{label:e.name,value:(0,W.jsxs)(_g,{children:[(0,W.jsx)(vg,{children:e.value}),(0,W.jsx)(yg,{onClick:()=>void navigator.clipboard.writeText(e.value),title:n(`copy`),type:`button`,children:(0,W.jsx)(_a,{size:11})})]}),wrap:!0},e.name))}),(0,W.jsxs)(bg,{children:[(0,W.jsx)(xg,{children:n(`paste_a_hash_to_compare`)}),(0,W.jsx)(Sg,{onChange:e=>i(e.target.value),placeholder:`…`,spellCheck:!1,value:r}),s!==null&&(0,W.jsx)(Cg,{$ok:s,children:n(s?`hash_matches`:`hash_does_not_match`)})]})]})}function mh({info:e,mode:t,recursive:n,advanced:r,onAdvanced:i,onRecursive:a,onChange:o}){let s=D(),c=(0,V.useMemo)(()=>lh.map((e,n)=>(t&e.bit)===0?`-`:`rwx`[n%3]).join(``),[t]),l=4|!!e.directory,u=6|!!e.directory,d=[{value:0,label:s(`no_access`)},{value:l,label:s(`view_only`)},{value:u,label:s(`can_view_and_modify`)}],f=e=>lh.filter(t=>t.group===e).reduce((e,n)=>(t&n.bit)===0?e:e|n.bit,0),p=(e,n)=>{let r=lh.filter(t=>t.group===e).reduce((e,t)=>e|t.bit,0);o(t&~r|n&r)};return(0,W.jsxs)(Lh,{children:[(0,W.jsx)(Rh,{children:(0,W.jsx)(zh,{children:s(`permissions`)})}),(0,W.jsxs)(Ih,{children:[(0,W.jsx)(vh,{label:s(`permissions`),value:(0,W.jsx)(hg,{children:c})}),e.owner&&(0,W.jsx)(vh,{label:s(`owner`),value:e.owner}),e.group&&(0,W.jsx)(vh,{label:s(`group`),value:e.group})]}),(0,W.jsxs)(qh,{children:[(0,W.jsx)(Jh,{children:s(`permissions`)}),[`owner`,`group`,`other`].map(e=>(0,W.jsxs)(ig,{children:[(0,W.jsx)(ag,{children:s(e)}),(0,W.jsx)(og,{onChange:t=>p(e,Number(t.target.value)),value:f(e),children:d.map(e=>(0,W.jsx)(`option`,{value:e.value,children:e.label},e.value))})]},e))]}),(0,W.jsxs)(qh,{children:[(0,W.jsxs)(sg,{onClick:()=>i(!r),type:`button`,children:[(0,W.jsx)(`span`,{children:r?`▾`:`▸`}),s(`advanced_permissions`)]}),r&&(0,W.jsxs)(cg,{children:[(0,W.jsx)(ug,{}),(0,W.jsx)(ug,{children:s(`read`)}),(0,W.jsx)(ug,{children:s(`write`)}),(0,W.jsx)(ug,{children:s(`execute`)}),[`owner`,`group`,`other`].map(e=>(0,W.jsxs)(lg,{children:[(0,W.jsx)(ug,{children:s(e)}),lh.filter(t=>t.group===e).map(e=>(0,W.jsx)(ug,{children:(0,W.jsx)(`input`,{checked:(t&e.bit)!==0,onChange:n=>o(n.target.checked?t|e.bit:t&~e.bit),type:`checkbox`})},e.bit))]},e))]})]}),e.directory&&(0,W.jsx)(qh,{children:(0,W.jsx)(yh,{checked:n,label:s(`apply_to_all_subfolders`),onChange:a})})]})}function hh({value:e}){let t=(0,V.useSyncExternalStore)(Ua,Wa),n=d(e),r=o(e,t);return(0,W.jsxs)(`span`,{children:[n,r!==n&&(0,W.jsxs)(Vh,{children:[` · `,r]})]})}function gh(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}function _h(e,t){let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>e[n]===t[n])}function vh({label:e,value:t,wrap:n=!1}){return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(dg,{children:e}),(0,W.jsx)(fg,{$wrap:n,title:typeof t==`string`?t:void 0,children:t})]})}function yh({checked:e,disabled:t=!1,label:n,onChange:r}){return(0,W.jsxs)(mg,{$disabled:t,children:[(0,W.jsx)(`input`,{checked:e,disabled:t,onChange:e=>r(e.target.checked),type:`checkbox`}),n]})}function bh({info:e}){let t=e.iconSource,n=t?.startsWith(`file:`)?t.slice(5):null,r=Re(n),i=Be(t?null:e.path,e.directory,!0);return t?.startsWith(`icon:`)?(0,W.jsx)(Ia,{name:t.slice(5),size:30}):r?(0,W.jsx)(Eh,{alt:``,src:r}):i?(0,W.jsx)(Eh,{alt:``,src:i}):e.directory?(0,W.jsx)(fi,{size:30}):(0,W.jsx)(pi,{size:30})}function xh(e,t){return e.attributes.some(e=>e.toLowerCase()===t.toLowerCase())}function Sh(e,t){switch(t.toLowerCase()){case`readonly`:return e(`read_only`);case`hidden`:return e(`hidden`);case`system`:return e(`system`);case`directory`:return e(`folder`);case`archive`:return e(`archive`);case`compressed`:return e(`compressed`);case`encrypted`:return e(`encrypted`);case`reparsepoint`:return e(`link`);case`temporary`:return e(`temporary`);default:return t}}var Ch=C.div`
    position: fixed;
    inset: 0;
    z-index: 3400;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.64);
    ${L}
`,wh=C.div`
    display: flex;
    flex-direction: column;
    width: min(540px, 100%);
    max-height: min(760px, 88vh);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ze}
`,Th=C.div`
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    padding: 16px 18px 12px;
`,Eh=C.img`
    width: 34px;
    height: 34px;
    object-fit: contain;
`,Dh=C.button`    display: grid;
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
`,Oh=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    flex: 1;
`,kh=C.div`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ah=C.input`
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
`,jh=C.div`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Mh=C.hr`
    height: 0;
    margin: 0;
    border: 0;
    border-top: 1px solid var(--border-color);
`,Nh=C.div`
    display: flex;
    gap: 2px;
    padding: 8px 18px 0;
`,Ph=C.button`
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
`,Fh=C.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
`,Ih=C.div`
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr);
    gap: 7px 12px;
    padding: 12px 18px 14px;
`,Lh=C.div`
    display: flex;
    flex-direction: column;
`,Rh=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 18px 0;
`,zh=C.div`
    color: var(--text-muted);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
`,Bh=C.button`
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
`,Vh=C.span`
    color: var(--text-muted);
`,Hh=C.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 0 18px 14px;
`,Uh=C.div`
    display: flex;
    justify-content: space-between;
    gap: 10px;
    color: var(--text-muted);
    font-size: 11px;
`,Wh=C.div`
    height: 6px;
    overflow: hidden;
    border-radius: 3px;
    background: var(--bg-input);
`,Gh=C.div`
    height: 100%;
    width: ${({$width:e})=>e}%;
    background: ${({$tone:e})=>e};
    border-radius: 3px;
`,Kh=C.div`
    color: var(--text-muted);
    font-size: 10.5px;
    text-align: right;
`,qh=C.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,Jh=C.div`
    color: var(--text-muted);
    font-size: 11px;
`,Yh=C.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px;
`,Xh=C.div`
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 2px;
`,Zh=C.div`
    display: inline-flex;
    align-items: center;
    gap: 3px;
`,Qh=C.button`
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
`,$h=C.input`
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
`,eg=C.button`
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
`,tg=C.div`
    display: flex;
    gap: 2px;
`,ng=C.button`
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
`,rg=C.textarea`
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
`,ig=C.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,ag=C.span`
    flex: 0 0 96px;
    color: var(--text-muted);
    font-size: 11.5px;
`,og=C.select`
    flex: 1;
    padding: 4px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
`,sg=C.button`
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
`,cg=C.div`
    display: grid;
    grid-template-columns: 96px repeat(3, 1fr);
    gap: 5px 10px;
    margin-top: 6px;
`,lg=C.div`
    display: contents;
`,ug=C.div`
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
`,dg=C.div`
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,fg=C.div`
    overflow: ${({$wrap:e})=>e?`visible`:`hidden`};
    color: var(--text-primary);
    font-size: 11.5px;
    line-height: 1.5;
    text-overflow: ellipsis;
    ${({$wrap:e})=>e?`overflow-wrap: anywhere;`:`white-space: nowrap;`}
`,pg=C.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    align-items: center;
`,mg=C.label`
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
`,hg=C.span`
    font-family: var(--font-mono);
`,gg=C.p`
    margin: 0;
    padding: 14px 18px;
    color: var(--text-muted);
    font-size: 11.5px;
`,_g=C.span`
    display: flex;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
`,vg=C.span`
    min-width: 0;
    overflow-wrap: anywhere;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.45;
`,yg=C.button`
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
`,bg=C.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,xg=C.span`
    color: var(--text-muted);
    font-size: 11px;
`,Sg=C.input`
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
`,Cg=C.span`
    color: ${({$ok:e})=>e?`#4ade80`:`#fca5a5`};
    font-size: 11px;
    font-weight: 600;
`,wg=C.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-height: 320px;
    overflow-y: auto;
    padding: 10px 18px 12px;
`,Tg=C.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 2px 0;
`,Eg=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Dg=C.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 10.5px;
`,Og=C.p`
    margin: 0;
    padding: 0 18px 12px;
    color: #fca5a5;
    font-size: 11.5px;
`,kg=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
`,Ag=C.div`
    flex: 1;
`,jg=C.button`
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
`,Mg=C.button`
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
`,Ng=`yafm.conflicts.last`;function Pg(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function Fg({conflicts:e,move:t,defaultAction:n,remember:r,onResolve:i,title:a,subtitle:o}){let s=D(),c=(r?Pg(no(Ng)):null)??Pg(n),[l,u]=(0,V.useState)(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&c===`overwrite`?`skip`:c,name:e.suggestedName}]))),f=(0,V.useRef)(null),p=(e,t)=>u(n=>({...n,[e]:{...n[e],...t}})),m=t=>u(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),g=e.every(e=>{let t=l[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return(0,V.useEffect)(()=>{f.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),i(null)):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[i]),(0,yo.createPortal)((0,W.jsx)(Lg,{onPointerDown:e=>{e.target===e.currentTarget&&i(null)},children:(0,W.jsxs)(Rg,{"aria-label":s(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[(0,W.jsxs)(zg,{children:[(0,W.jsx)(Bg,{children:a??s(`copy_conflicts`)}),(0,W.jsx)(Vg,{children:o??(0,W.jsxs)(W.Fragment,{children:[s(t?`move_1_item`:`copy_1_item`),` · `,s(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&(0,W.jsxs)(qg,{children:[(0,W.jsx)(Jg,{children:s(`apply_to_all`)}),(0,W.jsx)(r_,{$on:!1,onClick:()=>m(`overwrite`),type:`button`,children:s(`overwrite`)}),(0,W.jsx)(r_,{$on:!1,onClick:()=>m(`rename`),type:`button`,children:s(`rename`)}),(0,W.jsx)(r_,{$on:!1,onClick:()=>m(`skip`),type:`button`,children:s(`skip`)})]}),(0,W.jsx)(Hg,{children:e.map(e=>{let t=l[e.source],n=e.targetModified>0&&e.sourceModified===e.targetModified,r=e.targetCreated>0&&e.sourceCreated===e.targetCreated,i=e.sourceModified>0&&e.targetModified>0&&e.sourceModified<e.targetModified,a=e.sourceModified>0&&e.targetModified>0&&e.sourceModified>e.targetModified,o=e.sourceCreated>0&&e.sourceCreated>e.targetCreated,c=e.sourceCreated>0&&e.targetCreated>0&&e.sourceCreated<e.targetCreated;return(0,W.jsxs)(Ug,{children:[(0,W.jsxs)(Wg,{children:[(0,W.jsxs)(Gg,{title:e.source,children:[(0,W.jsx)(Ig,{directory:e.directory,path:e.source}),(0,W.jsx)(Yg,{children:e.name})]}),(0,W.jsx)(Kg,{children:`→`}),(0,W.jsxs)(Gg,{title:e.destination,children:[(0,W.jsx)(Ig,{directory:e.directory,path:e.destination}),(0,W.jsx)(Yg,{children:e.name})]}),e.samePath?(0,W.jsx)(Zg,{children:s(`this_is_the_same_path`)}):e.sourceModified===0?(0,W.jsx)(Xg,{$older:!1,$newer:!1}):(0,W.jsx)(Xg,{$older:i,$newer:a,children:s(i?`source_is_older`:a?`source_is_newer`:`same_time`)})]}),(0,W.jsxs)(Qg,{children:[(0,W.jsx)(`span`,{}),(0,W.jsx)($g,{children:s(`source`)}),(0,W.jsx)($g,{children:s(`destination`)}),(0,W.jsxs)(e_,{children:[s(`modified`),n&&(0,W.jsxs)(W.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,W.jsx)(t_,{$new:a,children:d(e.sourceModified)}),(0,W.jsx)(t_,{$new:i,children:e.targetModified>0?d(e.targetModified):`—`}),(0,W.jsxs)(e_,{children:[s(`created`),r&&(0,W.jsxs)(W.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,W.jsx)(t_,{$new:o,children:d(e.sourceCreated)}),(0,W.jsx)(t_,{$new:c,children:e.targetCreated>0?d(e.targetCreated):`—`}),!e.directory&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(e_,{children:s(`size`)}),(0,W.jsx)(t_,{$new:e.sourceSize>e.targetSize,children:h(e.sourceSize)}),(0,W.jsx)(t_,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?h(e.targetSize):`—`})]})]}),(0,W.jsxs)(n_,{children:[(0,W.jsx)(r_,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>p(e.source,{action:`overwrite`}),type:`button`,children:s(`overwrite`)}),(0,W.jsx)(r_,{$on:t.action===`rename`,onClick:()=>p(e.source,{action:`rename`}),type:`button`,children:s(`rename`)}),(0,W.jsx)(r_,{$on:t.action===`skip`,onClick:()=>p(e.source,{action:`skip`}),type:`button`,children:s(`skip`)})]}),t.action===`rename`&&(0,W.jsxs)(i_,{children:[(0,W.jsx)(`input`,{onChange:t=>p(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),(0,W.jsx)(a_,{onClick:()=>p(e.source,{name:e.suggestedName}),type:`button`,children:s(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&(0,W.jsx)(Zg,{children:s(`replace_the_whole_folder`)})]},e.source)})}),(0,W.jsxs)(o_,{children:[(0,W.jsx)(s_,{}),(0,W.jsx)(c_,{onClick:()=>i(null),type:`button`,children:s(`cancel`)}),(0,W.jsx)(c_,{$primary:!0,disabled:!g,onClick:()=>{if(!g)return;let t=new Set,n=e.map(e=>{let n=l[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(r&&t.size===1){let[e]=[...t];ro(Ng,e)}i(n)},ref:f,type:`button`,children:s(`ok`)})]})]})}),document.body)}function Ig({path:e,directory:t}){let n=Be(e??null,t);return n?(0,W.jsx)(`img`,{alt:``,height:22,src:n,width:22}):t?(0,W.jsx)(fi,{size:22}):(0,W.jsx)(pi,{size:22})}var Lg=C.div`
    position: fixed;
    inset: 0;
    z-index: 3450;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.64);
    ${L}
`,Rg=C.div`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ze}
`,zg=C.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 15px 18px 10px;
`,Bg=C.div`
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
`,Vg=C.div`
    color: var(--text-muted);
    font-size: 10.5px;
`,Hg=C.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 0 18px 12px;
`,Ug=C.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,Wg=C.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,Gg=C.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
`,Kg=C.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 12px;
`,qg=C.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 18px 10px;
`,Jg=C.span`
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 9.5px;
`,Yg=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Xg=C.span`
    flex: 0 0 auto;
    margin-left: auto;
    color: ${({$older:e,$newer:t})=>e?`#fbbf24`:t?`#4ade80`:`var(--text-muted)`};
    font-size: 9.5px;
    font-weight: ${({$newer:e})=>e?600:400};
`,Zg=C.span`
    flex: 1;
    color: #fbbf24;
    font-size: 9.5px;
    text-align: right;
`,Qg=C.div`
    display: grid;
    grid-template-columns: 62px minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 8px;
    padding-left: 22px;
`,$g=C.span`
    color: var(--text-muted);
    font-size: 9px;
    text-transform: uppercase;
`,e_=C.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,t_=C.span`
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
`,n_=C.div`
    display: flex;
    gap: 4px;
    padding-left: 22px;
`,r_=C.button`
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
`,i_=C.div`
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
`,a_=C.button`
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
`,o_=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,s_=C.div`
    flex: 1;
`,c_=C.button`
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
`;function l_(){let e=D(),[t,n]=(0,V.useState)(null);(0,V.useEffect)(()=>Kt(`fs.elevation.ask`,e=>n(e)),[]);let r=e=>{let r=t;n(null),r&&T.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:case`deleteRecycle`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`shortcut`:return e(`create_shortcut`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return(0,W.jsx)(Ke,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function u_(){let e=D(),[t,n]=(0,V.useState)(null),[r,i]=(0,V.useState)(``),a=(0,V.useRef)(null),o=(0,V.useRef)(null);(0,V.useEffect)(()=>(F((e,t)=>new Promise(r=>{a.current=r,i(``),n({archive:e,wrong:t})})),()=>F(null)),[]),(0,V.useEffect)(()=>{t&&window.setTimeout(()=>o.current?.focus(),0)},[t]);let s=e=>{let t=a.current;a.current=null,n(null),t?.(e)};if(!t)return null;let c=()=>{r.length>0&&s(r)};return(0,yo.createPortal)((0,W.jsx)(d_,{onPointerDown:e=>{e.target===e.currentTarget&&s(null)},children:(0,W.jsxs)(f_,{role:`dialog`,"aria-modal":`true`,children:[(0,W.jsx)(p_,{children:e(`archive_password`)}),(0,W.jsx)(m_,{children:t.wrong?e(`that_password_did_not_open_the_archive_try_again`):e(`this_archive_is_encrypted_enter_its_password`)}),(0,W.jsx)(h_,{title:t.archive,children:t.archive}),(0,W.jsx)(g_,{onChange:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),c()):e.key===`Escape`&&(e.preventDefault(),s(null))},ref:o,spellCheck:!1,type:`password`,value:r}),(0,W.jsxs)(__,{children:[(0,W.jsx)(v_,{onClick:()=>s(null),type:`button`,children:e(`cancel`)}),(0,W.jsx)(y_,{disabled:r.length===0,onClick:c,type:`button`,children:e(`ok`)})]})]})}),document.body)}var d_=C.div`
    position: fixed;
    inset: 0;
    z-index: 3000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
    ${L}
`,f_=C.div`
    width: min(430px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ze}
`,p_=C.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,m_=C.p`
    margin: 0 0 8px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,h_=C.div`
    margin-bottom: 10px;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,g_=C.input`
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
`,__=C.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 16px;
`,v_=C.button`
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
`,y_=C(v_)`
    border-color: rgba(var(--accent-rgb), 0.45);
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--text-primary);
`;function b_({query:e,mode:t,matchCase:n,regex:r,total:i,current:a,focusToken:o,compact:s=!1,placeholder:c,onQuery:l,onPrevious:u,onNext:d,onMatchCase:f,onRegex:p,onMode:m,onClose:h,onSelectMatches:g}){let _=D(),v=(0,V.useRef)(null),y=c??_(`search_this_folder`);(0,V.useEffect)(()=>{let e=v.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[o]);let b=e=>{e(),v.current?.focus()};return(0,W.jsxs)(x_,{children:[(0,W.jsx)(hi,{}),(0,W.jsx)(S_,{"aria-label":y,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?u():d()),e.key===`Escape`&&(e.preventDefault(),h())},placeholder:y,ref:v,spellCheck:!1,value:e}),!s&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(C_,{children:i===0?`0/0`:`${a+1}/${i}`}),g&&(0,W.jsx)(w_,{disabled:i===0,onClick:g,title:_(`select_all_matches`),type:`button`,children:(0,W.jsx)(ji,{size:12})}),(0,W.jsx)(w_,{$chevron:!0,onClick:()=>b(u),title:_(`previous_match_shift_enter`),type:`button`,children:(0,W.jsx)(xi,{size:12})}),(0,W.jsx)(w_,{$chevron:!0,$down:!0,onClick:()=>b(d),title:_(`next_match_enter`),type:`button`,children:(0,W.jsx)(xi,{size:12})})]}),(0,W.jsx)(T_,{$on:n,onClick:()=>b(f),title:_(`match_case`),type:`button`,children:`Aa`}),(0,W.jsx)(T_,{$on:r,onClick:()=>b(p),title:_(`regular_expression`),type:`button`,children:`.*`}),!s&&(0,W.jsx)(E_,{$on:t===`hide`,onClick:()=>b(m),title:_(t===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:t===`hide`?(0,W.jsx)(Pi,{size:12}):(0,W.jsx)(Ni,{size:12})}),(0,W.jsx)(w_,{onClick:h,title:_(`close_search_esc`),type:`button`,children:(0,W.jsx)(Mi,{size:12})})]})}var x_=C.div`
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
`,S_=C.input`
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
`,C_=C.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,w_=C.button`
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
`,T_=C.button`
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
`,E_=C(T_)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function D_({path:e,label:t,icon:n,focusToken:r,onNavigate:i,onContextMenu:a}){let o=D(),s=Gn(),[c,l]=(0,V.useState)(!1),[u,d]=(0,V.useState)(``),[f,p]=(0,V.useState)([]),[m,h]=(0,V.useState)(0),[g,_]=(0,V.useState)(null),[v,y]=(0,V.useState)(null),b=Ip(),x=(0,V.useRef)(null),S=(0,V.useRef)(null),C=(0,V.useRef)(0),w=Ll(e),T=w?b[`${w.deviceId}/${w.shareId}`]??null:null;(0,V.useEffect)(()=>{c||d(e.replace(/\\/g,`/`))},[e,c]),(0,V.useEffect)(()=>{r&&r!==C.current&&(C.current=r,d(e.replace(/\\/g,`/`)),l(!0))},[r,e]),(0,V.useEffect)(()=>{c&&x.current?.select()},[c]),(0,V.useEffect)(()=>{if(!c)return;let e=()=>l(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[c]);let E=()=>{d(e.replace(/\\/g,`/`)),l(!0)},O=t=>{let n=u.trim(),r=!!(t?.ctrlKey||t?.metaKey);l(!1),n.length>0&&(n!==e||r)&&i(n,r)};(0,V.useEffect)(()=>{if(!c){p([]);return}let e=j_(u);if(!e){p([]);return}let t=!1,n=window.setTimeout(()=>{R(e.parent,!1).then(n=>{if(t)return;let r=e.prefix.toLowerCase(),i=n.entries.filter(e=>e.isDirectory&&e.name.toLowerCase().startsWith(r)).sort((e,t)=>e.name.localeCompare(t.name)).slice(0,40).map(e=>({name:e.name,path:e.fullPath}));p(i),h(0)},()=>{t||p([])})},120);return()=>{t=!0,window.clearTimeout(n)}},[u,c]);let k=(e,t=!1)=>{l(!1),i(e.path,t)};if((0,V.useLayoutEffect)(()=>{if(!c){_(null);return}let e=()=>{let e=S.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);_({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[c]),c)return(0,W.jsxs)(L_,{onPointerDown:e=>e.stopPropagation(),ref:S,children:[(0,W.jsxs)(V_,{children:[(0,W.jsx)(`input`,{onChange:e=>d(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&f.length>0)e.preventDefault(),h(e=>(e+1)%f.length);else if(e.key===`ArrowUp`&&f.length>0)e.preventDefault(),h(e=>(e-1+f.length)%f.length);else if(e.key===`Tab`&&f.length>0){e.preventDefault();let t=f[Math.min(m,f.length-1)];d(`${t.path.replace(/\\/g,`/`)}/`)}else e.key===`Enter`?f.length>0?k(f[Math.min(m,f.length-1)],e.ctrlKey||e.metaKey):O(e):e.key===`Escape`&&(f.length>0?p([]):l(!1))},ref:x,spellCheck:!1,value:u}),(0,W.jsx)(H_,{onClick:()=>l(!1),title:o(`cancel`),type:`button`,children:(0,W.jsx)(Mi,{size:12})}),(0,W.jsx)(H_,{$apply:!0,onClick:O,onPointerDown:e=>e.stopPropagation(),title:o(`open_this_path`),type:`button`,children:(0,W.jsx)(ji,{size:14})})]}),f.length>0&&g&&(0,yo.createPortal)((0,W.jsx)(R_,{onPointerDown:e=>e.stopPropagation(),style:{left:g.left,top:g.top,width:g.width},children:f.map((e,t)=>(0,W.jsxs)(z_,{$active:t===m,onClick:t=>k(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>h(t),type:`button`,children:[(0,W.jsx)(sl,{isDirectory:!0,name:e.name,path:e.path,size:14}),(0,W.jsx)(B_,{children:e.name})]},e.path))}),document.body)]});let ee=t?[{label:t,path:e,icon:n}]:O_(e,T)??A_(e,s.places);return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(M_,{onClick:E,title:o(`click_to_type_a_path`),children:ee.map((t,n)=>(0,W.jsxs)(N_,{$last:n===ee.length-1,children:[n>0&&(0,W.jsx)(F_,{children:(0,W.jsx)(xi,{size:9})}),(0,W.jsxs)(I_,{onClick:n=>{n.stopPropagation();let r=n.ctrlKey||n.metaKey;(r||t.path!==e)&&i(t.path,r)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),a?a(t.path,e.clientX,e.clientY):y({x:e.clientX,y:e.clientY,path:t.path})},type:`button`,children:[t.place?(0,W.jsx)(P_,{children:(0,W.jsx)(cc,{place:t.place,size:13})}):t.icon&&(0,W.jsx)(P_,{children:t.icon}),t.label]})]},t.path))}),v&&(0,W.jsx)(xo,{items:[{label:o(`open`),icon:(0,W.jsx)(bi,{size:14}),onSelect:()=>i(v.path)},{label:o(`open_in_new_tab`),icon:(0,W.jsx)(vi,{size:14}),onSelect:()=>i(v.path,!0)},{label:o(`copy_as_path`),icon:(0,W.jsx)(_a,{size:14}),separatorBefore:!0,onSelect:()=>void navigator.clipboard.writeText(v.path)},...Bp(v.path)?[{label:o(`open_with`),icon:(0,W.jsx)(Ui,{size:14}),onSelect:()=>void ft(v.path)},{label:o(`properties`),icon:(0,W.jsx)(Si,{size:14}),onSelect:()=>void dt([v.path])}]:[]],onClose:()=>y(null),x:v.x,y:v.y})]})}function O_(e,t){let n=Ll(e);if(!n)return null;let r=Rl(n.deviceId,n.shareId),i=[{label:t?.device??n.deviceId,path:r,icon:(0,W.jsx)(da,{size:13})},{label:t?.share??n.shareId,path:r}],a=r;for(let e of n.path.split(`/`).filter(Boolean))a=`${a}/${encodeURIComponent(e)}`,i.push({label:e,path:a});return i}function k_(e){let t=e.includes(`\\`)?`\\`:`/`,n=e.split(/[\\/]/).filter(e=>e.length>0),r=[],i=t===`\\`?``:`/`;return n.forEach((e,n)=>{i=t===`\\`?n===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`:i===`/`?`/${e}`:`${i}/${e}`,r.push({label:e,path:i})}),r}function A_(e,t){let r=k_(e),i=-1,a=null;for(let e of Object.values(t)){if(e.name.trim().length===0)continue;let t=r.findIndex(t=>n(t.path,e.path));t>i&&(i=t,a=e)}return a&&i>=0&&r.splice(0,i+1,{label:a.name,path:r[i].path,place:a}),r}function j_(e){if(Bp(e)||Il(e))return null;let t=Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var M_=C.div`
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
`,N_=C.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,P_=C.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,F_=C.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,I_=C.button`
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
`,L_=C.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,R_=C.div`
    position: fixed;
    z-index: 2600;
    max-height: 280px;
    padding: 4px;
    overflow-y: auto;
    ${bo}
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
`,z_=C.button`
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
`,B_=C.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,V_=C.div`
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
`,H_=C.button`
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
`;function U_({places:e,drives:r,recent:i,recentLimit:a,currentPath:o,activeKind:s,homePath:c=``,version:l=0,historyVersion:d=0,hiddenViews:f=[],hiddenPanels:p=[],asideRef:m,onNavigate:g,onOpenView:_}){let[y,b]=(0,V.useState)([]),x=D(),[S,C]=(0,V.useState)(null),w=Gn();(0,V.useEffect)(()=>{ve().then(e=>{C(e),b(ac(e).filter(e=>e.pinned))},()=>{C(null),b([])})},[l]),(0,V.useEffect)(()=>{if(!T.available)return;let e=y.filter(e=>e.kind===`home`||e.kind===`folder`).map(e=>e.path||c).filter(e=>e.length>0);return T.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>T.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[y,c]);let E=t=>t.id===`quick`?e:(t.places??[]).map(t=>{let r=e.find(e=>n(e.path,t));return{name:S?.placeNames?.[t]??r?.name??(v(t)||t),path:t,kind:`folder`,icon:r?.icon??S?.placeIcons?.[t]??null}}),O=s===`files`;return(0,W.jsxs)(Z_,{ref:m,onKeyDown:e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},children:[(0,W.jsxs)(Q_,{children:[!f.includes(`home`)&&(0,W.jsxs)(rv,{$active:s===`home`,"data-sidebar-active":s===`home`?`true`:void 0,onClick:e=>_(`home`,Sn(e)),title:x(`overview`),type:`button`,children:[(0,W.jsx)(Xi,{}),(0,W.jsx)(av,{children:x(`overview`)})]}),!f.includes(`recycle`)&&(0,W.jsxs)(rv,{$active:s===`recycle`,"data-sidebar-active":s===`recycle`?`true`:void 0,onClick:e=>_(`recycle`,Sn(e)),title:x(`recycle_bin`),type:`button`,children:[(0,W.jsx)(Ai,{}),(0,W.jsx)(av,{children:x(`recycle_bin`)})]}),!f.includes(`gallery`)&&(0,W.jsxs)(rv,{$active:s===`gallery`,"data-sidebar-active":s===`gallery`?`true`:void 0,onClick:e=>_(`gallery`,Sn(e)),title:x(`gallery`),type:`button`,children:[(0,W.jsx)(Ri,{}),(0,W.jsx)(av,{children:x(`gallery`)})]}),!f.includes(`history`)&&(0,W.jsxs)(rv,{$active:s===`history`,"data-sidebar-active":s===`history`?`true`:void 0,onClick:e=>_(`history`,Sn(e)),title:x(`history`),type:`button`,children:[(0,W.jsx)(Ei,{}),(0,W.jsx)(av,{children:x(`history`)})]})]}),y.filter(e=>!p.includes(e.kind)).map(e=>(0,W.jsxs)(ev,{children:[(0,W.jsxs)(rv,{as:`div`,$active:!1,children:[(0,W.jsx)(iv,{children:(0,W.jsx)(sc,{panel:e,size:16})}),(0,W.jsx)(av,{children:x(e.title)})]}),(0,W.jsx)(tv,{children:(0,W.jsxs)(nv,{children:[e.kind===`quick`&&E(e).map(e=>(0,W.jsxs)(rv,{$active:O&&n(o,e.path),"data-sidebar-active":O&&n(o,e.path)?`true`:void 0,onClick:t=>g(e.path,Sn(t)),title:e.path,type:`button`,children:[(0,W.jsx)(cc,{place:e}),(0,W.jsx)(av,{children:e.name})]},e.path)),e.kind===`recent`&&i.slice(0,a).map(e=>{let t=Kn(w,e.path);return(0,W.jsxs)(rv,{$active:O&&n(o,e.path),onClick:t=>e.isDirectory?g(e.path,Sn(t)):void M(e.path),title:e.path,type:`button`,children:[t&&w.useIcons?(0,W.jsx)(cc,{place:t}):(0,W.jsx)(sl,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,W.jsx)(av,{children:t?.name||e.name})]},e.path)}),e.kind===`frequent`&&(0,W.jsx)(K_,{historyVersion:d,onNavigate:g}),e.kind===`drives`&&r.map(e=>{let r=e.totalSize>0?1-e.freeSpace/e.totalSize:0;return(0,W.jsxs)(rv,{$active:O&&n(o,e.name),onClick:t=>g(e.name,Sn(t)),title:e.name,type:`button`,children:[(0,W.jsx)(mi,{}),(0,W.jsxs)(av,{children:[u(e),(0,W.jsxs)(ov,{children:[h(e.freeSpace),` free`]}),(0,W.jsx)(sv,{children:(0,W.jsx)(cv,{$used:r,$tone:t(r)})})]})]},e.name)}),e.kind===`favorites`&&(0,W.jsx)(J_,{favorites:S?.favorites??[],onNavigate:g}),e.kind===`share`&&(0,W.jsx)(q_,{onNavigate:g}),(e.kind===`home`||e.kind===`folder`)&&(0,W.jsx)(Y_,{onNavigate:g,path:e.path||c})]})})]},e.id)),!f.includes(`settings`)&&(0,W.jsx)($_,{children:(0,W.jsxs)(rv,{$active:s===`settings`,"data-sidebar-active":s===`settings`?`true`:void 0,onClick:e=>_(`settings`,Sn(e)),title:x(`settings`),type:`button`,children:[(0,W.jsx)(Si,{}),(0,W.jsx)(av,{children:x(`settings`)})]})})]})}var W_=10,G_=40;function K_({historyVersion:e=0,onNavigate:t}){let n=D(),[r,i]=(0,V.useState)(null),a=Gn();return(0,V.useEffect)(()=>{de().then(i,()=>i([]))},[e]),(r??[]).slice(0,15).map(e=>{let r=Kn(a,e.path);return(0,W.jsxs)(rv,{$active:!1,onClick:n=>t(e.path,Sn(n)),title:b(n,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),type:`button`,children:[r&&a.useIcons?(0,W.jsx)(cc,{place:r}):(0,W.jsx)(sl,{isDirectory:!0,name:e.name,path:e.path,size:18}),(0,W.jsx)(av,{children:r?.name||e.name})]},e.path)})}function q_({onNavigate:e}){let t=D(),[n,r]=(0,V.useState)(null);(0,V.useEffect)(()=>{Gl().then(r,()=>r([]))},[]),(0,V.useEffect)(()=>T.on(e=>{e.type===`share.peers`&&Gl().then(r,()=>void 0)}),[]);let i=(n??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return i.length===0?(0,W.jsx)(rv,{as:`div`,$active:!1,children:(0,W.jsx)(av,{children:t(`nothing_is_shared_yet`)})}):(0,W.jsx)(W.Fragment,{children:i.map(({peer:t,share:n})=>(0,W.jsxs)(rv,{$active:!1,onClick:r=>e(Rl(t.id,n.id),Sn(r)),title:`${t.name} · ${n.name}`,type:`button`,children:[(0,W.jsx)(da,{size:16}),(0,W.jsxs)(av,{children:[n.name,(0,W.jsx)(ov,{children:t.name})]})]},`${t.id}:${n.id}`))})}function J_({favorites:e,onNavigate:t}){let n=D(),r=Gn();return e.length===0?(0,W.jsx)(rv,{as:`div`,$active:!1,children:(0,W.jsx)(av,{children:n(`no_favorites_yet`)})}):(0,W.jsx)(W.Fragment,{children:e.map(e=>{let n=Kn(r,e.path);return(0,W.jsxs)(rv,{$active:!1,onClick:n=>e.isDirectory?t(e.path,Sn(n)):void M(e.path),title:e.path,type:`button`,children:[n&&r.useIcons?(0,W.jsx)(cc,{place:n}):(0,W.jsx)(sl,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,W.jsx)(av,{children:n?.name||e.name})]},e.path)})})}function Y_({path:e,onNavigate:t}){let[r,i]=(0,V.useState)(null);(0,V.useEffect)(()=>{e&&(i(null),R(e,!1).then(i,()=>i(null)))},[e]),(0,V.useEffect)(()=>{if(e&&T.available)return Kt(`fs.changed`,t=>{typeof t?.path==`string`&&n(t.path,e)&&R(e,!1).then(i,()=>void 0)})},[e]);let a=r?.entries??[],o=a.filter(e=>e.isDirectory).slice(0,W_),s=a.filter(e=>!e.isDirectory).slice(0,G_);return(0,W.jsxs)(W.Fragment,{children:[o.map(e=>(0,W.jsx)(X_,{entry:e,onNavigate:t},e.fullPath)),s.map(e=>(0,W.jsx)(X_,{entry:e,onNavigate:t},e.fullPath))]})}function X_({entry:e,onNavigate:t}){let n=Gn(),r=Kn(n,e.fullPath);return(0,W.jsxs)(rv,{$active:!1,onClick:n=>e.isDirectory?t(e.fullPath,Sn(n)):void M(e.fullPath),title:e.fullPath,type:`button`,children:[r&&n.useIcons?(0,W.jsx)(cc,{place:r}):(0,W.jsx)(sl,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:18}),(0,W.jsx)(av,{children:r?.name||e.name})]})}var Z_=C.aside`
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

    &:not(:hover):not(:focus-within) ${()=>ov},
    &:not(:hover):not(:focus-within) ${()=>sv} {
        display: none;
    }

    &:hover span,
    &:focus-within span {
        opacity: 1;
    }
`,Q_=C.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,$_=C(Q_)`
    margin-top: auto;
`,ev=C.div`
    display: flex;
    flex-direction: column;
`,tv=C.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${Z_}:hover ${ev}:hover > &,
    ${Z_}:focus-within ${ev}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,nv=C.div`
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
`,rv=C.button`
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
`,iv=C.span`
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
`,av=C.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ov=C.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,sv=C.span`
    display: block;
    width: 100%;
    height: 3px;
    margin-top: 1px;
    border-radius: 2px;
    background: rgba(148, 163, 184, 0.18);
    overflow: hidden;
`,cv=C.span`
    display: block;
    width: ${({$used:e})=>Math.min(Math.max(e,0),1)*100}%;
    height: 100%;
    border-radius: 2px;
    background: ${({$tone:e})=>e};
`;function lv({tabs:e,onRestore:t,open:n,onOpenChange:r,shortcut:i=``}){let a=D(),o=Kp(),s=(0,V.useRef)(null),c=r;return(0,V.useEffect)(()=>{if(!n)return;let e=e=>{s.current?.contains(e.target)||c(!1)},t=()=>c(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[n]),(0,W.jsxs)(uv,{ref:s,children:[(0,W.jsx)(dv,{$active:n,"data-shortcut":i||void 0,onClick:()=>c(!n),title:a(`recently_closed_tabs`),type:`button`,children:(0,W.jsx)(Di,{size:15})}),n&&(0,W.jsxs)(fv,{children:[(0,W.jsxs)(pv,{children:[(0,W.jsxs)(mv,{children:[(0,W.jsx)(Di,{size:12}),a(`recently_closed_tabs`)]}),(0,W.jsx)(hv,{onClick:()=>c(!1),title:a(`close`),type:`button`,children:(0,W.jsx)(Mi,{size:10})})]}),e.length===0?(0,W.jsx)(xv,{children:a(`no_recently_closed_tabs`)}):(0,W.jsx)(gv,{children:[...e].reverse().map((n,r)=>{let i=e.length-1-r,a=Hp(n);return(0,W.jsxs)(_v,{onClick:()=>{c(!1),t(i)},title:n,type:`button`,children:[(0,W.jsx)(Wp,{location:n}),(0,W.jsxs)(vv,{children:[(0,W.jsx)(yv,{children:o(n)}),(0,W.jsx)(bv,{children:a?o(n):n})]})]},`${i}-${n}`)})})]})]})}var uv=C.div`
    position: relative;
    display: flex;
`,dv=C.button`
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
`,fv=C.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 390px;
    max-height: 440px;
    overflow: hidden;
    ${bo}
    ${Se}
`,pv=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,mv=C.span`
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
`,hv=C.button`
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
`,gv=C.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
`,_v=C.button`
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
`,vv=C.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,yv=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,bv=C.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,xv=C.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`;function Sv({tabs:e,groups:t,savedGroups:n,onSelect:r,onRestoreGroup:i,onOpenHistory:a,open:o,onOpenChange:s}){let c=D(),l=(0,V.useRef)(null),u=s;return(0,V.useEffect)(()=>{if(!o)return;let e=e=>{l.current?.contains(e.target)||u(!1)},t=()=>u(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[o]),(0,W.jsxs)(wv,{ref:l,children:[(0,W.jsx)(Tv,{$active:o,onClick:()=>u(!o),title:c(`all_tabs`),type:`button`,children:(0,W.jsx)(Oi,{size:15})}),o&&(0,W.jsxs)(Ev,{children:[(0,W.jsxs)(Dv,{children:[(0,W.jsxs)(Ov,{children:[(0,W.jsx)(Oi,{size:12}),c(`all_tabs`)]}),(0,W.jsx)(kv,{onClick:()=>u(!1),title:c(`close`),type:`button`,children:(0,W.jsx)(Mi,{size:10})})]}),(0,W.jsxs)(Av,{children:[(0,W.jsx)(jv,{children:c(`open_tabs`)}),e.map(e=>{let n=e.groupId?t.find(t=>t.id===e.groupId):void 0;return(0,W.jsxs)(Mv,{onClick:()=>{u(!1),r(e.id)},title:e.path||e.title,type:`button`,children:[(0,W.jsx)(Nv,{children:(0,W.jsx)(Cv,{tab:e})}),(0,W.jsxs)(Pv,{children:[(0,W.jsxs)(Fv,{children:[e.pinned&&(0,W.jsx)(Iv,{children:(0,W.jsx)(Ci,{size:9})}),e.title]}),(0,W.jsxs)(Rv,{children:[n&&(0,W.jsxs)(zv,{children:[(0,W.jsx)(Bv,{$color:n.color}),n.name]}),(0,W.jsx)(Lv,{children:e.path})]})]})]},e.id)}),(0,W.jsx)(jv,{children:c(`saved_groups`)}),n.length===0?(0,W.jsx)(Hv,{children:c(`no_closed_groups`)}):n.map((e,t)=>(0,W.jsxs)(Mv,{onClick:()=>{u(!1),i(t)},title:`${e.name} (${e.count})`,type:`button`,children:[(0,W.jsx)(Nv,{children:(0,W.jsx)(Vv,{$color:e.color})}),(0,W.jsxs)(Pv,{children:[(0,W.jsx)(Fv,{children:e.name}),(0,W.jsx)(Lv,{children:b(c,e.count,`k_1_item`,`count_items`)})]})]},`${e.name}-${t}`))]}),(0,W.jsxs)(Uv,{onClick:e=>{u(!1),a(e.ctrlKey||e.metaKey)},title:c(`history`),type:`button`,children:[(0,W.jsx)(Ei,{size:14}),c(`history`)]})]})]})}function Cv({tab:e}){switch(e.kind){case`home`:return(0,W.jsx)(di,{size:13});case`settings`:return(0,W.jsx)(Si,{size:13});case`recycle`:return(0,W.jsx)(Ai,{size:13});case`gallery`:return(0,W.jsx)(Ri,{size:13});case`history`:return(0,W.jsx)(Ei,{size:13});default:return e.archive?(0,W.jsx)(Vi,{size:13}):(0,W.jsx)(fi,{size:13})}}var wv=C.div`
    position: relative;
    display: flex;
`,Tv=C.button`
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
`,Ev=C.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 390px;
    max-height: min(70vh, 520px);
    overflow: hidden;
    ${bo}
    ${Se}
`,Dv=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,Ov=C.span`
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
`,kv=C.button`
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
`,Av=C.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
`,jv=C.span`
    padding: 9px 12px 5px;
    font-size: 9px;
    font-weight: 600;
    color: var(--text-muted);
    letter-spacing: 0.08em;
    text-transform: uppercase;
`,Mv=C.button`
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
`,Nv=C.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-muted);
`,Pv=C.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Fv=C.span`
    display: flex;
    align-items: center;
    gap: 5px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Iv=C.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--accent-primary);
`,Lv=C.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Rv=C.span`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,zv=C.span`
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 10px;
    white-space: nowrap;
`,Bv=C.span`
    width: 7px;
    height: 7px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$color:e})=>e};
`,Vv=C.span`
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
`,Hv=C.p`
    padding: 12px 12px 16px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Uv=C.button`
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
`,Wv=C.span`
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
`;function Gv({tasks:e,onClear:t,onCancel:n,open:r,onOpenChange:i,shortcut:a=``}){let o=D(),s=(0,V.useRef)(null),c=e.filter(e=>e.state===`running`||e.state===`cancelling`).length,l=e.length;return(0,V.useEffect)(()=>{if(!r)return;let e=e=>{s.current?.contains(e.target)||i(!1)},t=()=>i(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[r,i]),(0,W.jsxs)(qv,{ref:s,children:[(0,W.jsxs)(Jv,{$active:r,"data-shortcut":a||void 0,onClick:()=>i(!r),title:c>0?b(o,c,`k_1_operation_running`,`count_operations_running`):o(`status_center`),type:`button`,children:[(0,W.jsx)(ki,{size:13}),l>0&&(0,W.jsx)(Wv,{children:l>9?`9+`:l})]}),r&&(0,W.jsxs)(Yv,{children:[(0,W.jsxs)(Xv,{children:[(0,W.jsxs)(Zv,{children:[(0,W.jsx)(ki,{size:12}),o(`status_center`)]}),(0,W.jsxs)(Qv,{children:[(0,W.jsx)($v,{disabled:e.every(e=>e.state===`running`),onClick:t,type:`button`,children:o(`clear_finished`)}),(0,W.jsx)(ey,{onClick:()=>i(!1),title:o(`close`),type:`button`,children:(0,W.jsx)(Mi,{size:10})})]})]}),e.length===0?(0,W.jsx)(ny,{children:o(`no_operations_yet`)}):(0,W.jsx)(ty,{children:e.map(e=>(0,W.jsx)(Kv,{onCancel:n,task:e},e.id))})]})]})}function Kv({task:e,onCancel:t}){let n=D(),r=e.bytesTotal>0?e.bytesTotal:e.total,i=e.bytesTotal>0?e.bytesDone:e.done,a=r>0?Math.min(100,i/r*100):0,o=e.state===`running`||e.state===`cancelling`,s=e.state===`cancelling`;return(0,W.jsxs)(ry,{children:[(0,W.jsxs)(iy,{children:[(0,W.jsx)(ay,{$state:e.state,children:e.state===`done`?(0,W.jsx)(ji,{size:10}):e.state===`failed`?(0,W.jsx)(Mi,{size:10}):(0,W.jsx)(oy,{})}),(0,W.jsx)(sy,{title:e.label,children:e.label}),s&&(0,W.jsx)(cy,{children:n(`cancelling`)}),!s&&e.bytesTotal>0&&(0,W.jsxs)(cy,{children:[h(e.bytesDone),` / `,h(e.bytesTotal)]}),!s&&e.bytesTotal===0&&e.total>0&&(0,W.jsxs)(cy,{children:[e.done,` / `,e.total]}),e.cancellable&&o&&(0,W.jsx)(ly,{disabled:s,onClick:()=>t(e.id),title:n(`stop_this_operation`),type:`button`,children:(0,W.jsx)(Mi,{size:9})})]}),o&&(0,W.jsx)(uy,{children:(0,W.jsx)(dy,{$percent:a,$indeterminate:r===0})}),e.error&&(0,W.jsx)(fy,{children:e.error})]})}var qv=C.div`
    position: relative;
    display: flex;
`,Jv=C.button`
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
`,Yv=C.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    width: 348px;
    max-height: 396px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    ${bo}
    ${Se}
`,Xv=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,Zv=C.span`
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
`,Qv=C.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,$v=C.button`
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
`,ey=C.button`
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
`,ty=C.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
    padding: 4px;
`,ny=C.p`
    margin: 0;
    padding: 24px 12px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,ry=C.div`
    padding: 8px;
    border-radius: var(--radius-md);
    transition: background 130ms ease;

    ${L}
    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,iy=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,ay=C.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$state:e})=>e===`failed`?`rgba(239, 68, 68, 0.18)`:e===`done`?`rgba(34, 197, 94, 0.16)`:`rgba(var(--accent-rgb), 0.18)`};
    color: ${({$state:e})=>e===`failed`?`#f87171`:e===`done`?`#4ade80`:`var(--accent-primary)`};
`,oy=C.span`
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
`,sy=C.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,cy=C.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,ly=C.button`
    display: grid;
    place-items: center;
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    margin-left: 2px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;
    transition: background 130ms ease, border-color 130ms ease, color 130ms ease;

    &:hover:not(:disabled) {
        border-color: rgba(248, 113, 113, 0.5);
        background: rgba(248, 113, 113, 0.12);
        color: #f87171;
    }

    &:disabled {
        opacity: 0.4;
        cursor: default;
    }
`,uy=C.div`
    height: 4px;
    margin: 7px 0 0 26px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
`,dy=C.div`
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
`,fy=C.p`
    margin: 5px 0 0 26px;
    color: #f87171;
    font-size: 10px;
    word-break: break-word;
`;async function py(){if(!T.available)return[];try{return(await ge.readBlock(`/history`)).rows.map(e=>{let t=hy(e.paths);return{id:Number(e.id),label:String(e.label),paths:t.length>0?t.split(``):[],at:Number(e.at),applied:Number(e.applied)!==0,restorable:Number(e.restorable)!==0}})}catch{return(await T.request(`fs.history.list`)).entries}}async function my(e){return T.available?(await T.request(`fs.history.undoTo`,{id:e})).ok:!1}function hy(e){return typeof e==`string`?e:``}function gy({open:e,onOpenChange:t,shortcut:n=``}){let r=D(),[i,a]=(0,V.useState)([]),[o,s]=(0,V.useState)(!1),c=(0,V.useRef)(null),l=t,u=()=>void py().then(a,()=>a([]));(0,V.useEffect)(()=>{if(!e)return;u();let t=window.setInterval(u,1e3),n=e=>{c.current?.contains(e.target)||l(!1)},r=()=>l(!1);return window.addEventListener(`pointerdown`,n),window.addEventListener(`blur`,r),()=>{window.clearInterval(t),window.removeEventListener(`pointerdown`,n),window.removeEventListener(`blur`,r)}},[e]);let d=async e=>{s(!0);try{await my(e),u()}finally{s(!1)}};return(0,W.jsxs)(yy,{ref:c,children:[(0,W.jsx)(by,{$active:e,"data-shortcut":n||void 0,onClick:()=>l(!e),title:r(`history`),type:`button`,children:(0,W.jsx)(Ei,{size:14})}),e&&(0,W.jsxs)(xy,{children:[(0,W.jsxs)(Sy,{children:[(0,W.jsxs)(Cy,{children:[(0,W.jsx)(Ei,{size:12}),r(`history`)]}),(0,W.jsx)(wy,{onClick:()=>l(!1),title:r(`close`),type:`button`,children:(0,W.jsx)(Mi,{size:10})})]}),i.length===0?(0,W.jsx)(Ny,{children:r(`no_operations_yet`)}):(0,W.jsx)(Ty,{children:i.map(e=>(0,W.jsxs)(Ey,{children:[(0,W.jsxs)(Dy,{children:[(0,W.jsxs)(Oy,{children:[(0,W.jsx)(vy,{label:e.label}),_y(r,e.label)]}),(0,W.jsx)(ky,{children:m(e.at)})]}),e.paths.length>0&&(0,W.jsxs)(Ay,{title:e.paths.join(`
`),children:[e.paths.slice(0,3).join(` · `),e.paths.length>3?` +${e.paths.length-3}`:``]}),(0,W.jsx)(jy,{children:(0,W.jsx)(My,{disabled:!e.applied||!e.restorable||o,onClick:()=>void d(e.id),type:`button`,children:r(`undo`)})})]},e.id))})]})]})}function _y(e,t){if(t===`new_folder`)return e(`new_folder`);if(t===`new_file`)return e(`new_file`);if(t===`new_shortcut`)return e(`new_shortcut`);if(t===`paste_text`)return e(`paste_text`);if(t===`paste_image`)return e(`paste_image`);let n=t.match(/^(Move|Copy|Delete) (\d+) item\(s\)$/);if(n){let t=n[1],r=Number(n[2]);return e(t===`move`?`move_count_items`:t===`copy`?`copy_count_items`:`delete_count_items`,{count:r})}let r=t.match(/^Compress (.+)$/);if(r)return`${e(`compress`)} ${r[1]}`;let i=t.match(/^Rename (.+)$/);return i?`${e(`rename`)} ${i[1]}`:t}function vy({label:e}){return e.startsWith(`delete`)?(0,W.jsx)(Ai,{size:13}):e.startsWith(`move`)||e.startsWith(`copy`)?(0,W.jsx)(_a,{size:13}):e.startsWith(`rename`)?(0,W.jsx)(Zi,{size:13}):e.startsWith(`compress`)?(0,W.jsx)(Vi,{size:13}):e.startsWith(`new`)?(0,W.jsx)(vi,{size:13}):(0,W.jsx)(bi,{size:13})}var yy=C.div`
    position: relative;
    display: flex;
`,by=C.button`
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
`,xy=C.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 390px;
    max-height: 440px;
    overflow: hidden;
    ${bo}
    ${Se}
`,Sy=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,Cy=C.span`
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
`,wy=C.button`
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
`,Ty=C.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
`,Ey=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 12px;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);

    &:last-child {
        border-bottom: 0;
    }
`,Dy=C.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
`,Oy=C.span`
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
`,ky=C.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,Ay=C.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,jy=C.div`
    display: flex;
    justify-content: flex-end;
`,My=C.button`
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
`,Ny=C.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,Py=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(Py||{}),Fy=[0,1],Iy=[1,0],Ly=[2,3],Ry=[3,2],zy={L:Fy,M:Iy,Q:Ly,H:Ry},By=/^\d*$/,Vy=/^[A-Z0-9 $%*+./:-]*$/,Hy=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,Uy=1,Wy=40,Gy=3,Ky=3,qy=40,Jy=10,Yy=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],Xy=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],Zy=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<Uy||e>Wy)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,Py.Timing),this.setFunctionModule(e,6,e%2==0,Py.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,$y(r,e));this.setFunctionModule(8,7,$y(r,6)),this.setFunctionModule(8,8,$y(r,7)),this.setFunctionModule(7,8,$y(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,$y(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,$y(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,$y(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=$y(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,Py.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,Py.Alignment)}setFunctionModule(e,t,n,r=Py.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==mb(t,n))throw RangeError(`Invalid argument`);let r=Xy[n[0]][t],i=Yy[n[0]][t],a=Math.floor(pb(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=hb(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=gb(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(pb(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=$y(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?(r++,r===5?e+=Gy:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*qy),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*qy}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?(r++,r===5?e+=Gy:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*qy),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*qy}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=Ky)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*Jy,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function Qy(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function $y(e,t){return!!(e>>>t&1)}var eb=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},tb=[1,10,12,14],nb=[2,9,11,13],rb=[4,8,16,16];function ib(e,t){return e[Math.floor((t+7)/17)+1]}function ab(e){let t=[];for(let n of e)Qy(n,8,t);return new eb(rb,e.length,t)}function ob(e){if(!lb(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);Qy(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new eb(tb,e.length,t)}function sb(e){if(!ub(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=Hy.indexOf(e.charAt(n))*45;r+=Hy.indexOf(e.charAt(n+1)),Qy(r,11,t)}return n<e.length&&Qy(Hy.indexOf(e.charAt(n)),6,t),new eb(nb,e.length,t)}function cb(e){return e===``?[]:lb(e)?[ob(e)]:ub(e)?[sb(e)]:[ab(fb(e))]}function lb(e){return By.test(e)}function ub(e){return Vy.test(e)}function db(e,t){let n=0;for(let r of e){let e=ib(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function fb(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function pb(e){if(e<Uy||e>Wy)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function mb(e,t){return Math.floor(pb(e)/8)-Yy[t[0]][e]*Xy[t[0]][e]}function hb(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=_b(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=_b(n,2)}return t}function gb(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=_b(t,e))}return n}function _b(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function vb(e,t,n=1,r=40,i=-1,a=!0){if(!(Uy<=n&&n<=r&&r<=Wy)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=mb(o,t)*8,i=db(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[Iy,Ly,Ry])a&&s<=mb(o,e)*8&&(t=e);let c=[];for(let t of e){Qy(t.mode[0],4,c),Qy(t.numChars,ib(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=mb(o,t)*8;Qy(0,Math.min(4,l-c.length),c),Qy(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)Qy(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new Zy(o,t,u,i)}function yb(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?cb(e):Array.isArray(e)?[ab(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=vb(c,zy[n],i,a,o,r),u=bb({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function bb(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=Py.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}function xb(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function Sb(e,t={}){let n=yb(e,t),{pixelSize:r=10,whiteColor:i=`white`,blackColor:a=`black`}=t,o=n.size*r,s=n.size*r,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`,l=[];for(let e=0;e<n.size;e++)for(let t=0;t<n.size;t++){let i=t*r,a=e*r;n.data[e][t]&&l.push(`M${i},${a}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${xb(i)}" width="${s}" height="${o}"/>`,c+=`<path fill="${xb(a)}" d="${l.join(``)}"/>`,c+=`</svg>`,c}function Cb({currentFolder:e,open:t,onOpenChange:r,shortcut:i=``}){let a=D(),[o,s]=(0,V.useState)(null),[c,l]=(0,V.useState)(!1),u=(0,V.useRef)(null),d=r;(0,V.useEffect)(()=>{if(!t)return;let e=()=>void Vl().then(s,()=>void 0);e();let n=window.setInterval(e,2500),r=e=>{u.current?.contains(e.target)||d(!1)},i=()=>d(!1);return window.addEventListener(`pointerdown`,r),window.addEventListener(`blur`,i),()=>{window.clearInterval(n),window.removeEventListener(`pointerdown`,r),window.removeEventListener(`blur`,i)}},[t]),(0,V.useEffect)(()=>{let e=()=>void Vl().then(s,()=>void 0);e();let t=window.setInterval(e,5e3);return()=>window.clearInterval(t)},[]);let f=async e=>{l(!0);try{s(await e())}finally{l(!1)}},p=o?.shares.some(t=>n(t.path,e))??!1;return(0,W.jsxs)(wb,{ref:u,children:[(0,W.jsxs)(Tb,{$active:t,"data-shortcut":i||void 0,onClick:()=>d(!t),title:a(`share_folders`),type:`button`,children:[(0,W.jsx)(da,{size:15}),o&&o.shares.length>0&&(0,W.jsx)(Wv,{children:o.shares.length>9?`9+`:o.shares.length})]}),t&&(0,W.jsxs)(Eb,{children:[(0,W.jsxs)(Db,{children:[(0,W.jsxs)(Ob,{children:[(0,W.jsx)(ba,{size:12}),a(`share`)]}),(0,W.jsx)(kb,{onClick:()=>d(!1),title:a(`close`),type:`button`,children:(0,W.jsx)(Mi,{size:10})})]}),(0,W.jsxs)(Ab,{children:[(0,W.jsxs)(jb,{children:[(0,W.jsx)(Fi,{size:15}),(0,W.jsxs)(`span`,{children:[(0,W.jsx)(`strong`,{children:o?.deviceName||a(`this_device`)}),(0,W.jsx)(Ib,{children:o?.fingerprint??``})]})]}),o?.shares.length===0&&(0,W.jsx)(Lb,{children:a(`no_folders_are_shared_yet`)}),o?.shares.map(e=>(0,W.jsxs)(Rb,{children:[(0,W.jsxs)(zb,{children:[(0,W.jsx)(Bb,{title:e.path,children:e.name}),(0,W.jsx)(Hb,{disabled:c,onClick:()=>void f(()=>Ul(e.id)),title:a(`stop_sharing`),type:`button`,children:(0,W.jsx)(Mi,{size:10})})]}),(0,W.jsx)(Vb,{title:e.path,children:e.path}),(0,W.jsxs)(Ub,{children:[(0,W.jsxs)(Wb,{$active:e.mode===`client`,onClick:()=>void f(()=>Wl(e.id,`client`)),title:a(`only_paired_devices_can_open_this_folder_in_the_app`),type:`button`,children:[(0,W.jsx)(Fi,{size:11}),a(`app`)]}),(0,W.jsxs)(Wb,{$active:e.mode===`web`,onClick:()=>void f(()=>Wl(e.id,`web`)),title:a(`any_device_with_a_browser_can_open_this_folder`),type:`button`,children:[(0,W.jsx)(pa,{size:11}),a(`web`)]})]})]},e.id)),(0,W.jsxs)(Gb,{disabled:c||e.length===0||p,onClick:()=>void f(()=>Hl(e,`client`)),title:p?a(`this_folder_is_already_shared`):e,type:`button`,children:[(0,W.jsx)(vi,{size:12}),a(`share_this_folder`)]}),o?.webRunning&&(0,W.jsxs)(Kb,{children:[(0,W.jsxs)(qb,{children:[(0,W.jsx)(pa,{size:12}),a(`browser_access`)]}),(0,W.jsxs)(Nb,{children:[(0,W.jsx)(Pb,{children:o.urls.map(e=>(0,W.jsx)(Jb,{onClick:()=>void A(e),type:`button`,children:e},e))}),o.preferredUrl&&(0,W.jsx)(Mb,{value:o.preferredUrl})]}),(0,W.jsx)(Ib,{children:a(`open_one_of_these_addresses_on_any_device_on_the_same_network`)})]})]})]})]})}var wb=C.div`
    position: relative;
    display: flex;
`,Tb=C.button`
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
`,Eb=C.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 400px;
    max-height: min(560px, 78vh);
    overflow: hidden;
    ${bo}
    ${Se}
`,Db=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,Ob=C.span`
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
`,kb=C.button`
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
`,Ab=C.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-height: 0;
    overflow-y: auto;
    padding: 10px 12px 14px;
`,jb=C.div`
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
`;function Mb({value:e}){let t=D(),n=(0,V.useMemo)(()=>Sb(e,{ecc:`M`,border:2,pixelSize:4,blackColor:`#000000`,whiteColor:`#ffffff`}),[e]);return(0,W.jsx)(Fb,{dangerouslySetInnerHTML:{__html:n},role:`img`,title:t(`scan_the_code_to_open_this_share_on_a_phone`)})}var Nb=C.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,Pb=C.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,Fb=C.div`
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
`,Ib=C.small`
    color: var(--text-muted);
    font-size: 10px;
    overflow-wrap: anywhere;
`,Lb=C.p`
    padding: 16px 8px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,Rb=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--bg-rgb), 0.34);
`,zb=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,Bb=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Vb=C.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Hb=C.button`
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
`,Ub=C.div`
    display: flex;
    gap: 4px;
    margin-top: 3px;
`,Wb=C.button`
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
`,Gb=C.button`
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
`,Kb=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-top: 4px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--accent-rgb), 0.06);
`,qb=C.span`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,Jb=C.button`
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
`;function Yb(){let e=D();return(0,W.jsx)(Xb,{title:e(`always_applies_to_every_folder`),children:e(`global`)})}var Xb=C.span`
    padding: 1px 6px;
    border: 1px solid rgba(148, 163, 184, 0.4);
    border-radius: 999px;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 400;
    letter-spacing: 0.04em;
    text-transform: none;
    color: var(--text-muted);
`;function Zb({view:e,onChange:t,onColumns:n,showImages:r,onShowImages:i,disabled:a,open:o,onOpenChange:s,shortcut:c=``}){let l=D(),[u,d]=(0,V.useState)(!1),f=o??u,p=s??d,m=(0,V.useRef)(null);(0,V.useEffect)(()=>{if(!f)return;let e=()=>p(!1),t=e=>{m.current?.contains(e.target)||p(!1)},n=e=>{e.key===`Escape`&&p(!1)};return window.addEventListener(`pointerdown`,t),window.addEventListener(`blur`,e),window.addEventListener(`keydown`,n),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`blur`,e),window.removeEventListener(`keydown`,n)}},[f]),(0,V.useEffect)(()=>{a&&p(!1)},[a]);let h=e.columns,g=e=>{let t=new Set(h);t.has(e)?t.delete(e):t.add(e);let r=Su.map(e=>e.id).filter(e=>t.has(e));t.has(`linkTarget`)&&r.push(`linkTarget`),n(r)};return(0,W.jsxs)(Qb,{ref:m,children:[(0,W.jsx)($b,{$active:f,"data-shortcut":c||void 0,disabled:a,onClick:()=>p(!f),title:l(`view`),type:`button`,children:e.mode===`grid`?(0,W.jsx)(Ti,{size:14}):(0,W.jsx)(wi,{size:14})}),f&&(0,W.jsxs)(ex,{children:[(0,W.jsxs)(tx,{children:[(0,W.jsx)(Ca,{size:11}),l(`view`)]}),(0,W.jsxs)(rx,{children:[(0,W.jsxs)(ix,{$on:e.mode===`list`,onClick:()=>t({mode:`list`}),type:`button`,children:[(0,W.jsx)(wi,{size:12}),` `,l(`list`)]}),(0,W.jsxs)(ix,{$on:e.mode===`grid`,onClick:()=>t({mode:`grid`}),type:`button`,children:[(0,W.jsx)(Ti,{size:12}),` `,l(`grid`)]})]}),(0,W.jsxs)(tx,{children:[(0,W.jsx)(wi,{size:11}),l(`list_icon_size`)]}),(0,W.jsxs)(ax,{children:[(0,W.jsx)(`input`,{"aria-label":l(`list_icon_size`),max:48,min:16,onChange:e=>t({iconSize:Number(e.target.value)}),step:2,type:`range`,value:e.iconSize}),(0,W.jsxs)(ox,{children:[e.iconSize,`px`]})]}),(0,W.jsxs)(tx,{children:[(0,W.jsx)(Ti,{size:11}),l(`grid_size`)]}),(0,W.jsxs)(ax,{children:[(0,W.jsx)(`input`,{"aria-label":l(`grid_size`),max:260,min:100,onChange:e=>t({gridSize:Number(e.target.value)}),step:4,type:`range`,value:e.gridSize}),(0,W.jsxs)(ox,{children:[e.gridSize,`px`]})]}),(0,W.jsxs)(tx,{children:[(0,W.jsx)(Sa,{size:11}),l(`columns`),(0,W.jsx)(Yb,{}),(0,W.jsx)(nx,{onClick:()=>window.dispatchEvent(new Event(`yafm.reset-column-widths`)),title:l(`reset_column_widths`),type:`button`,children:l(`reset_widths`)})]}),Su.map(e=>(0,W.jsxs)(sx,{children:[(0,W.jsx)(`input`,{checked:h.includes(e.id),onChange:()=>g(e.id),type:`checkbox`}),(0,W.jsx)(`span`,{children:l(e.label)})]},e.id)),(0,W.jsxs)(sx,{children:[(0,W.jsx)(`input`,{checked:h.includes(`linkTarget`),onChange:()=>g(`linkTarget`),type:`checkbox`}),(0,W.jsx)(`span`,{children:l(`link_target_after_the_name`)})]}),(0,W.jsxs)(tx,{children:[(0,W.jsx)(Ni,{size:11}),l(`preview_panel`),(0,W.jsx)(Yb,{})]}),(0,W.jsxs)(sx,{children:[(0,W.jsx)(`input`,{checked:r,onChange:()=>i(!r),type:`checkbox`}),(0,W.jsx)(`span`,{children:l(`preview_under_the_list`)})]})]})]})}var Qb=C.div`
    position: relative;
    display: flex;
    height: 100%;
`,$b=C.button`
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
`,ex=C.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    width: 244px;
    padding: 12px;
    ${bo}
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
`,tx=C.div`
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
`,nx=C.button`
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
`,rx=C.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,ix=C.button`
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
`,ax=C.div`
    display: flex;
    align-items: center;
    gap: 8px;

    input {
        flex: 1;
        accent-color: var(--accent-primary);
    }
`,ox=C.span`
    min-width: 34px;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
    text-align: right;
`,sx=C.label`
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
`,cx=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`M6.5 2 3.5 5l3 3`})}),lx=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`M3.5 2 6.5 5l-3 3`})}),ux=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.3,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`m2 2 6 6M8 2 2 8`})}),dx=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,strokeLinecap:`round`,...e,children:(0,W.jsx)(`path`,{d:`M2 5h6`})}),fx=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:(0,W.jsx)(`rect`,{height:6,width:6,x:2,y:2})}),px=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:[(0,W.jsx)(`rect`,{height:6,width:6,x:3,y:1}),(0,W.jsx)(`rect`,{height:6,width:6,x:1,y:3})]});function mx({tabs:e,activeId:t,closedTabs:n,onRestoreClosed:r,onSelect:i,onClose:a,onNewTab:o,onReorder:s,onTransferToTab:c,view:l,onViewChange:u,onColumns:d,showImages:f,onShowImages:p,tasks:m,onClearTasks:h,onCancelTask:g,activityOpen:_,onActivityOpenChange:v,panel:y,onPanelChange:b,trayCount:x,trayVisible:S,onToggleTray:C,split:w,canSplit:T,onToggleSplit:E,details:k,canDetails:ee,onToggleDetails:te,shortcuts:ne,currentFolder:re,groups:ie=[],selectedTabs:ae,onToggleGroup:oe,onTabContextMenu:A,onGroupContextMenu:se,onTabSelect:ce,onReorderGroup:le,onReorderToEnd:ue,onReorderGroupToEnd:de,savedGroups:fe=[],onRestoreSavedGroup:pe,onOpenHistory:me}){let he=D(),ge=O(),M=j(),[_e,ve]=(0,V.useState)({left:!1,right:!1}),[N,ye]=(0,V.useState)(null),[P,be]=(0,V.useState)(null),[xe,Se]=(0,V.useState)(null),[Ce,we]=(0,V.useState)(null),[Te,Ee]=(0,V.useState)(`before`),[F,De]=(0,V.useState)(null),[Oe,ke]=(0,V.useState)(null),Ae=(0,V.useRef)(null),I=(0,V.useRef)(null),je=(0,V.useRef)(null),Me=(0,V.useCallback)(()=>{let e=I.current;if(!e)return;let t=e.scrollLeft>1,n=e.scrollLeft+e.clientWidth<e.scrollWidth-1;ve(e=>e.left===t&&e.right===n?e:{left:t,right:n})},[]);(0,V.useEffect)(()=>{Me();let e=I.current;if(!e)return;let t=new ResizeObserver(Me);return t.observe(e),()=>t.disconnect()},[Me,e.length]),(0,V.useEffect)(()=>()=>{Ae.current&&window.clearTimeout(Ae.current.timer)},[]),(0,V.useEffect)(()=>{je.current?.scrollIntoView({behavior:`smooth`,block:`nearest`,inline:`nearest`})},[t]);let Ne=e=>I.current?.scrollBy({left:e,behavior:`smooth`}),Pe=()=>{Ae.current&&window.clearTimeout(Ae.current.timer),Ae.current=null,we(null)},Fe=(0,V.useRef)(void 0),Ie=()=>{window.clearTimeout(Fe.current),Fe.current=void 0,Se(null)},Le=()=>{F||(window.clearTimeout(Fe.current),Fe.current=window.setTimeout(()=>Se(null),160))},Re=()=>{window.clearTimeout(Fe.current),Fe.current=void 0},L=(e,t)=>{if(!e.collapsed)return;let n=t.getBoundingClientRect();Se({id:e.id,left:Math.max(8,Math.min(n.left,window.innerWidth-288)),top:n.bottom+5})};(0,V.useEffect)(()=>()=>window.clearTimeout(Fe.current),[]),(0,V.useEffect)(()=>{xe&&!ie.find(e=>e.id===xe.id)?.collapsed&&Se(null)},[ie,xe]);let ze=e=>e.groupId?ie.find(t=>t.id===e.groupId):void 0,Be=[],Ve=new Map;for(let n of e){let e=ze(n);if(!e){Be.push({kind:`tab`,tab:n});continue}let r=Ve.get(e.id);r||(r={kind:`group`,group:e,tabs:[]},Ve.set(e.id,r),Be.push(r)),e.collapsed&&n.id!==t||r.tabs.push(n)}let He=e=>(0,W.jsxs)(jx,{$active:e.id===t,$dragging:N===e.id,$dropTarget:Ce===e.id,$dropAfter:Te===`after`,$pinned:!!e.pinned,$selected:ae?.has(e.id)??!1,$split:!!e.split,draggable:!0,onDragEnter:t=>{if(!ul(t.dataTransfer)||!hx(e)||(t.preventDefault(),Ae.current?.id===e.id))return;Pe(),we(e.id);let n=window.setTimeout(()=>{i(e.id),Ae.current=null},500);Ae.current={id:e.id,timer:n}},onDragLeave:t=>{let n=t.relatedTarget;n instanceof Node&&t.currentTarget.contains(n)||(Ae.current?.id===e.id||Ce===e.id)&&Pe()},onDragEnd:()=>{ye(null),Pe()},onDragOver:t=>{if(P||N){if(e.id!==N&&e.groupId!==P){let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2?`after`:`before`;(Ce!==e.id||Te!==r)&&(we(e.id),Ee(r))}t.preventDefault()}else ul(t.dataTransfer)&&hx(e)&&(t.preventDefault(),t.dataTransfer.dropEffect=t.ctrlKey?`copy`:`move`)},onDragStart:()=>ye(e.id),onDrop:t=>{t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2;if(P)le?.(P,e.id,r),be(null);else if(N)s(N,e.id,r,e.groupId??null);else if(hx(e)&&ul(t.dataTransfer)){let{paths:n,move:r}=dl(t);n.length>0&&(i(e.id),c(n,e.path,!t.ctrlKey&&r))}ye(null),Pe()},onClick:t=>{ce?ce(e.id,t):i(e.id)},onContextMenu:t=>{t.preventDefault(),A?.(e.id,t.clientX,t.clientY)},ref:e.id===t?je:void 0,title:e.path||e.title,type:`button`,children:[(0,W.jsx)(gx,{tab:e}),!e.pinned&&(0,W.jsx)(Mx,{children:e.title}),!e.pinned&&e.partner&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(Nx,{children:`|`}),(0,W.jsx)(_x,{place:e.partner.place}),(0,W.jsx)(Mx,{children:e.partner.title})]}),!e.pinned&&(0,W.jsx)(Px,{"data-shortcut":Tn(ne.closeTab),onClick:t=>{t.stopPropagation(),a(e.id)},title:he(`close_tab`),children:(0,W.jsx)(ux,{})})]},e.id),Ue={onDragOver:e=>{(N||P)&&e.preventDefault()},onDrop:e=>{(N||P)&&(e.preventDefault(),P?(de?.(P),be(null)):N&&(ue?.(N),ye(null),Pe()))}};return(0,W.jsxs)(vx,{children:[(0,W.jsx)(yx,{children:(0,W.jsx)(Fi,{size:19})}),(0,W.jsxs)(bx,{children:[_e.left&&(0,W.jsx)(Ax,{onClick:()=>Ne(-180),title:he(`scroll_tabs_left`),type:`button`,children:(0,W.jsx)(cx,{})}),(0,W.jsx)(xx,{onScroll:Me,onWheel:e=>{let t=I.current;!t||t.scrollWidth<=t.clientWidth||t.scrollBy({left:e.deltaY||e.deltaX,behavior:`smooth`})},ref:I,children:Be.map(t=>t.kind===`group`?(0,W.jsxs)(Sx,{$color:t.group.color,children:[(0,W.jsxs)(Cx,{$collapsed:t.group.collapsed,draggable:!0,onClick:()=>{Ie(),oe?.(t.group.id)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),Ie(),se?.(t.group.id,e.clientX,e.clientY)},onDragEnd:()=>be(null),onDragOver:e=>{(P&&P!==t.group.id||N)&&e.preventDefault()},onDragStart:e=>{be(t.group.id),e.dataTransfer.effectAllowed=`move`},onDrop:n=>{let r=e.filter(e=>e.groupId===t.group.id),i=n.currentTarget.getBoundingClientRect(),a=n.clientX>i.left+i.width/2,o=a?r[r.length-1]:r[0];if(P){if(P===t.group.id)return;n.preventDefault(),o&&le?.(P,o.id,a),be(null)}else N&&!r.some(e=>e.id===N)&&(n.preventDefault(),o&&s(N,o.id,a,t.group.id),ye(null))},onPointerEnter:e=>L(t.group,e.currentTarget),onPointerLeave:Le,title:t.group.collapsed?he(`expand_group`):he(`collapse_group`),type:`button`,children:[(0,W.jsx)(wx,{style:{background:t.group.color}}),(0,W.jsx)(Tx,{children:t.group.name}),(0,W.jsx)(Ex,{children:t.group.count}),(0,W.jsx)(Dx,{$collapsed:t.group.collapsed,children:(0,W.jsx)(lx,{})})]}),t.tabs.map(He)]},`group-${t.group.id}`):He(t.tab))}),_e.right&&(0,W.jsx)(Ax,{onClick:()=>Ne(180),title:he(`scroll_tabs_right`),type:`button`,children:(0,W.jsx)(lx,{})}),(0,W.jsx)(Ix,{"data-shortcut":Tn(ne.newTab),onClick:o,title:he(`new_tab`),type:`button`,children:(0,W.jsx)(vi,{size:13})}),(0,W.jsx)(Fx,{...Ue})]}),xe&&(()=>{let t=ie.find(e=>e.id===xe.id),n=t?e.filter(e=>e.groupId===t.id):[];return!t||n.length===0?null:(0,yo.createPortal)((0,W.jsx)(Ox,{onPointerEnter:Re,onPointerLeave:Le,style:{left:xe.left,top:xe.top},children:n.map(e=>(0,W.jsxs)(kx,{$drop:Oe?.id===e.id?Oe.after?`after`:`before`:null,$dragging:F===e.id,draggable:!0,onClick:()=>{Ie(),i(e.id)},onDragEnd:()=>{De(null),ke(null)},onDragOver:t=>{if(!F||F===e.id)return;t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientY>n.top+n.height/2;(Oe?.id!==e.id||Oe.after!==r)&&ke({id:e.id,after:r}),Re()},onDragStart:t=>{De(e.id),t.dataTransfer.effectAllowed=`move`,Re()},onDrop:n=>{if(!F||F===e.id)return;n.preventDefault();let r=n.currentTarget.getBoundingClientRect();s(F,e.id,n.clientY>r.top+r.height/2,t.id),De(null),ke(null),Re()},type:`button`,children:[(0,W.jsx)(gx,{tab:e}),(0,W.jsx)(`span`,{children:e.title})]},e.id))}),document.body)})(),(0,W.jsx)(Lx,{...M,...Ue}),(0,W.jsxs)(Rx,{children:[(0,W.jsx)(Bx,{$active:w,"data-shortcut":Tn(ne.splitView),disabled:!T,onClick:E,title:he(w?`close_split_view`:`split_view`),type:`button`,children:(0,W.jsx)(Sa,{size:15})}),(0,W.jsx)(Bx,{$active:k,"data-shortcut":Tn(ne.detailsPanel),disabled:!ee,onClick:te,title:he(k?`hide_details_panel`:`show_details_panel`),type:`button`,children:(0,W.jsx)(Ca,{size:15})}),(0,W.jsxs)(zx,{$active:S,"data-shortcut":Tn(ne.fileTray),onClick:C,title:he(S?`hide_file_tray`:`show_file_tray`),type:`button`,children:[(0,W.jsx)(fa,{size:14}),x>0&&(0,W.jsx)(Wv,{children:x>9?`9+`:x})]}),(0,W.jsx)(Sv,{tabs:e,groups:ie,savedGroups:fe,onSelect:e=>i(e),onRestoreGroup:e=>pe?.(e),onOpenHistory:e=>me?.(e),open:y===`tabs`,onOpenChange:e=>b(e?`tabs`:null)}),(0,W.jsx)(lv,{onRestore:r,tabs:n,open:y===`closedTabs`,onOpenChange:e=>b(e?`closedTabs`:null),shortcut:Tn(ne.closedTabsPanel)}),(0,W.jsx)(gy,{open:y===`history`,onOpenChange:e=>b(e?`history`:null),shortcut:Tn(ne.historyPanel)}),(0,W.jsx)(Cb,{currentFolder:re,open:y===`share`,onOpenChange:e=>b(e?`share`:null),shortcut:Tn(ne.sharePanel)}),(0,W.jsx)(Gv,{tasks:m,onClear:h,onCancel:g,open:_,onOpenChange:v,shortcut:Tn(ne.statusCenter)}),(0,W.jsx)(Zb,{disabled:e.find(e=>e.id===t)?.kind!==`files`,onChange:u,onColumns:d,onShowImages:p,showImages:f,view:l,open:y===`view`,onOpenChange:e=>b(e?`view`:null),shortcut:Tn(ne.viewMenu)}),(0,W.jsx)(Vx,{onClick:ge.minimize,title:he(`minimize`),type:`button`,children:(0,W.jsx)(dx,{})}),(0,W.jsx)(Vx,{onClick:ge.toggleMaximize,title:ge.maximized?he(`restore`):he(`maximize`),type:`button`,children:ge.maximized?(0,W.jsx)(px,{}):(0,W.jsx)(fx,{})}),(0,W.jsx)(Hx,{onClick:ge.close,title:he(`close`),type:`button`,children:(0,W.jsx)(ux,{})})]})]})}function hx(e){return e.kind===`files`&&(!y(e.path)||x(e.path))}function gx({tab:e}){switch(e.kind){case`home`:return(0,W.jsx)(di,{size:13});case`settings`:return(0,W.jsx)(Si,{size:13});case`recycle`:return(0,W.jsx)(Ai,{size:13});default:return e.archive?(0,W.jsx)(Vi,{size:13}):(0,W.jsx)(_x,{place:e.place})}}function _x({place:e}){return e?(0,W.jsx)(cc,{place:e,size:13}):(0,W.jsx)(fi,{size:13})}var vx=C.header`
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
`,yx=C.span`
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
`,bx=C.div`
    display: flex;
    align-items: flex-end;
    gap: 4px;
    min-width: 0;
    flex: 0 1 auto;
    margin-left: 10px;
    padding-top: 5px;
`,xx=C.div`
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
`,Sx=C.div`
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
`,Cx=C.button`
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
`,wx=C.span`
    width: 8px;
    height: 8px;
    flex-shrink: 0;
    border-radius: 50%;
`,Tx=C.span`
    max-width: 92px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ex=C.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,Dx=C.span`
    display: grid;
    place-items: center;
    transform: rotate(${({$collapsed:e})=>e?`0deg`:`90deg`});
    transition: transform 120ms ease;

    svg {
        width: 9px;
        height: 9px;
        stroke-width: 1.4;
    }
`,Ox=C.div`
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
`,kx=C.button`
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
    opacity: ${({$dragging:e})=>e?.45:1};
    ${({$drop:e})=>e===`before`?`box-shadow: inset 0 2px 0 var(--accent-primary);`:e===`after`?`box-shadow: inset 0 -2px 0 var(--accent-primary);`:``}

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
`,Ax=C.button`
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
`,jx=C.button`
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
`,Mx=C.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Nx=C.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    opacity: 0.7;
`,Px=C.span`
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
`,Fx=C.div`
    flex: 1;
    min-width: 12px;
    align-self: stretch;
`,Ix=C.button`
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
`,Lx=C.div`
    flex: 1;
    min-width: 28px;
`,Rx=C.div`
    display: flex;
    flex-shrink: 0;
`,zx=C.button`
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
`,Bx=C.button`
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
`,Vx=C.button`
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
`,Hx=C(Vx)`
    &:hover {
        background: #e81123;
        color: #fff;
    }
`;function Ux(){let[e,t]=(0,V.useState)(null),n=(0,V.useRef)(null),r=(0,V.useRef)(void 0);return(0,V.useEffect)(()=>{let e=()=>{window.clearTimeout(r.current),r.current=void 0},i=()=>{e(),n.current=null,t(null)},a=e=>{let t=e.getAttribute(`title`);t!==null&&(e.setAttribute(`data-tooltip`,t),e.removeAttribute(`title`))},o=e=>{a(e),e.querySelectorAll(`[title]`).forEach(a)},s=new MutationObserver(e=>{for(let t of e)t.type===`attributes`?t.target instanceof Element&&a(t.target):t.addedNodes.forEach(e=>{e instanceof Element&&o(e)})});s.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:[`title`],childList:!0}),document.querySelectorAll(`[title]`).forEach(a);let c=e=>e instanceof Element?e.closest(`[data-tooltip]`):null,l=(i,a)=>{let o=i.getAttribute(`data-tooltip`)??``;if(o.length===0)return;let s=i.dataset.shortcut??``;n.current=i;let c=()=>{if(n.current!==i)return;let e=i.getBoundingClientRect();t({text:o,shortcut:s,center:e.left+e.width/2,top:e.top,bottom:e.bottom})};e(),a?c():r.current=window.setTimeout(c,350)},u=e=>{let t=c(e.target);t!==n.current&&(i(),t&&l(t,!1))},d=e=>{let t=n.current;t&&(e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||i())},f=e=>{let t=c(e.target);t&&t!==n.current&&(i(),l(t,!0))},p=()=>i();return window.addEventListener(`pointerover`,u),window.addEventListener(`pointerout`,d),window.addEventListener(`focusin`,f),window.addEventListener(`focusout`,p),window.addEventListener(`pointerdown`,i,!0),window.addEventListener(`blur`,i),window.addEventListener(`scroll`,i,!0),window.addEventListener(`resize`,i),()=>{s.disconnect(),i(),window.removeEventListener(`pointerover`,u),window.removeEventListener(`pointerout`,d),window.removeEventListener(`focusin`,f),window.removeEventListener(`focusout`,p),window.removeEventListener(`pointerdown`,i,!0),window.removeEventListener(`blur`,i),window.removeEventListener(`scroll`,i,!0),window.removeEventListener(`resize`,i)}},[]),e?(0,yo.createPortal)((0,W.jsx)(Wx,{tooltip:e}),document.body):null}function Wx({tooltip:e}){let t=(0,V.useRef)(null),[n,r]=(0,V.useState)(()=>Math.max(8,e.center-120)),[i,a]=(0,V.useState)(()=>e.bottom+6);return(0,V.useLayoutEffect)(()=>{let n=t.current;if(!n)return;let i=n.getBoundingClientRect(),o=Math.max(8,window.innerWidth-i.width-8),s=e.bottom+6;r(Math.max(8,Math.min(e.center-i.width/2,o))),a(s+i.height<=window.innerHeight-8?s:Math.max(8,e.top-i.height-6))},[e]),(0,W.jsxs)(Gx,{ref:t,role:`tooltip`,style:{left:n,top:i},children:[(0,W.jsx)(Kx,{children:e.text}),e.shortcut&&(0,W.jsx)(qx,{children:e.shortcut})]})}var Gx=C.div`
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
    ${L}
`,Kx=C.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 11px;
    line-height: 1.45;
`,qx=C.kbd`
    flex-shrink: 0;
    padding: 2px 6px;
    border: 1px solid var(--border-color-hover);
    border-radius: 4px;
    background: var(--bg-input);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    white-space: nowrap;
`,Jx=[{id:`ui`,label:`interface`,sample:`Yet Another File Manager`,variable:`--font-sans`,fallback:`Inter`},{id:`title`,label:`titles`,sample:`Overview · Settings`,variable:`--font-title`,fallback:`interface`},{id:`names`,label:`file_names`,sample:`holiday-photo.jpg`,variable:`--font-names`,fallback:`interface`},{id:`details`,label:`details_panel`,sample:`Size · Modified · Attributes`,variable:`--font-details`,fallback:`interface`},{id:`path`,label:`address_bar`,sample:`C:\\Users\\me\\Documents`,variable:`--font-path`,fallback:`monospace`},{id:`mono`,label:`monospace`,sample:`const answer = 42;`,variable:`--font-mono`,fallback:`JetBrains Mono`},{id:`preview`,label:`text_preview`,sample:`The quick brown fox jumps over the lazy dog.`,variable:`--font-preview`,fallback:`monospace`}];function Yx(e){return`"${e.replaceAll(`"`,``)}"`}function Xx(e){let t=document.documentElement.style;for(let n of Jx){let r=e?.[n.id]?.trim();r?t.setProperty(n.variable,`${Yx(r)}, var(--font-cjk)`):t.removeProperty(n.variable)}}async function Zx(){return T.available?(await T.request(`app.fonts`)).fonts??[]:[]}function Qx({deviceName:e,code:t,onAccept:n,onReject:r}){let i=D(),a=(0,V.useRef)(null);return(0,V.useEffect)(()=>{a.current?.focus();let e=e=>{e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[n,r]),(0,yo.createPortal)((0,W.jsx)($x,{children:(0,W.jsxs)(eS,{role:`alertdialog`,"aria-modal":`true`,children:[(0,W.jsxs)(tS,{children:[(0,W.jsx)(da,{size:15}),i(`pair_for_sharing`)]}),(0,W.jsx)(nS,{children:i(`device_wants_to_pair_with_this_device_for_sharing_folders`,{device:e})}),(0,W.jsx)(rS,{children:t}),(0,W.jsx)(iS,{children:i(`check_that_the_other_device_shows_the_same_code_before_accepting`)}),(0,W.jsxs)(aS,{children:[(0,W.jsx)(oS,{onClick:r,type:`button`,children:i(`reject`)}),(0,W.jsx)(sS,{onClick:n,ref:a,type:`button`,children:i(`accept`)})]})]})}),document.body)}var $x=C.div`
    position: fixed;
    inset: 0;
    z-index: 4500;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.68);
    backdrop-filter: blur(6px);
    ${L}
`,eS=C.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(420px, 92vw);
    padding: 18px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-elevated);
    box-shadow: var(--shadow-panel);
    ${ze}
`,tS=C.h2`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;

    svg {
        color: var(--accent-primary);
    }
`,nS=C.p`
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.6;
`,rS=C.div`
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
`,iS=C.p`
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,aS=C.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 4px;
`,oS=C.button`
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
`,sS=C(oS)`
    border-color: transparent;
    background: var(--accent-primary);
    color: #fff;

    &:hover {
        background: var(--accent-primary);
        color: #fff;
        filter: brightness(1.08);
    }
`,cS=new Map;function lS(e,t){let n=[],r=t;for(;r&&r!==e;){let e=r.parentElement;if(!e)return``;n.push(`${r.tagName}:${Array.prototype.indexOf.call(e.children,r)}`),r=e}return n.reverse().join(`/`)}function uS(e,t){if(t.length===0)return null;let n=e;for(let e of t.split(`/`)){let[t,r]=e.split(`:`),i=n?.children[Number(r)];if(!i||i.tagName!==t)return null;n=i}return n instanceof HTMLElement?n:null}function dS(e,t,n){if(!(t instanceof HTMLElement)||!e.contains(t))return;let r=lS(e,t);if(r.length===0)return;let i=cS.get(n);i||(i=new Map,cS.set(n,i)),t.scrollTop===0&&t.scrollLeft===0?i.delete(r):i.set(r,{top:t.scrollTop,left:t.scrollLeft})}function fS(e){cS.delete(e)}function pS(e,t){let n=cS.get(t);if(!n||n.size===0)return()=>void 0;let r=new Map(n),i=new Set,a=Date.now()+15e3,o=!1,s=()=>{o=!0;for(let e of i)window.clearTimeout(e);i.clear(),e.removeEventListener(`wheel`,s,!0),e.removeEventListener(`pointerdown`,s,!0),e.removeEventListener(`touchstart`,s,!0),e.removeEventListener(`keydown`,s,!0)},c=()=>{if(o)return;let t=!1;for(let[n,i]of r){let r=uS(e,n);if(!r){t=!0;continue}let a=Math.max(0,r.scrollHeight-r.clientHeight),o=Math.min(i.top,a);Math.abs(r.scrollTop-o)>1&&(r.scrollTop=o),i.left>0&&(r.scrollLeft=i.left),a<i.top&&(t=!0)}if(t&&Date.now()<a){let e=window.setTimeout(()=>{i.delete(e),c()},250);i.add(e)}};return e.addEventListener(`wheel`,s,{capture:!0,passive:!0}),e.addEventListener(`pointerdown`,s,{capture:!0,passive:!0}),e.addEventListener(`touchstart`,s,{capture:!0,passive:!0}),e.addEventListener(`keydown`,s,!0),c(),s}var mS=C.button`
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
`,hS=C.span`
    width: 1px;
    height: 20px;
    margin: 0 3px;
    background: var(--border-color);
`,gS=`modulepreload`,_S=function(e){return`/`+e},vS={},yS=function(e){return e.pathname.endsWith(`.css`)},bS=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},xS=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=_S(t,n);let r=s(t),i=yS(r);return bS(vS,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:gS,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},SS=(0,V.lazy)(()=>xS(()=>import(`./OverviewView-kKSn32k4.js`).then(e=>e.n).then(e=>({default:e.OverviewView})),__vite__mapDeps([0,1,2,3,4,5,6]))),CS=(0,V.lazy)(()=>xS(()=>import(`./SettingsView-DXk7o4hz.js`).then(e=>({default:e.SettingsView})),__vite__mapDeps([7,1,3,4,2,5]))),wS=(0,V.lazy)(()=>xS(()=>import(`./GalleryView-BSr1Bk-I.js`).then(e=>e.n).then(e=>({default:e.GalleryView})),__vite__mapDeps([8,1,3,4,2]))),TS=(0,V.lazy)(()=>xS(()=>import(`./RecycleView-BvxfE1G0.js`).then(e=>({default:e.RecycleView})),__vite__mapDeps([9,1,3,4,2,5]))),ES=(0,V.lazy)(()=>xS(()=>import(`./HistoryView-DNU6sttB.js`).then(e=>({default:e.HistoryView})),__vite__mapDeps([10,1,3,4,2,6]))),DS=0,OS=new Set;function kS(e){OS.add(e),T.send({type:`app.navigate.done`,payload:{path:e}})}var AS=20,jS=[`#4f8cff`,`#a855f7`,`#ec4899`,`#ef4444`,`#f59e0b`,`#22c55e`,`#14b8a6`,`#94a3b8`],MS=[`blue`,`purple`,`pink`,`red`,`orange`,`yellow`,`green`,`teal`];function NS(){return`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}var PS=4e3,FS=2e4,IS=[{value:`0`,label:`auto`},{value:`932`,label:`japanese_cp932`},{value:`936`,label:`simplified_chinese_cp936`},{value:`950`,label:`traditional_chinese_cp950`},{value:`949`,label:`korean_cp949`},{value:`1252`,label:`western_cp1252`},{value:`1250`,label:`central_european_cp1250`},{value:`1251`,label:`cyrillic_cp1251`},{value:`866`,label:`russian_dos_cp866`},{value:`1254`,label:`turkish_cp1254`},{value:`1253`,label:`greek_cp1253`},{value:`1256`,label:`arabic_cp1256`},{value:`1255`,label:`hebrew_cp1255`},{value:`1257`,label:`baltic_cp1257`},{value:`874`,label:`thai_cp874`},{value:`65001`,label:`utf_8`}];function LS(e){return e.history[e.index]??Vp(`home`)}function RS(e){return Hp(LS(e))??`files`}function zS(e){let t=LS(e);return Hp(t)?``:e.listing?.path||t}function BS(e){let t=e.tabs.find(t=>t.id===e.activeId);return e.activePane!==`secondary`||!t?.splitWith||RS(t)!==`files`?e.activeId:e.tabs.find(e=>e.id===t.splitWith)?.id??e.activeId}function VS(e){return{x:Math.max(0,Math.min(e.x,window.innerWidth-320)),y:Math.max(38,Math.min(e.y,window.innerHeight-100))}}function HS(e,t){return{mode:e.view?.mode??t.mode,iconSize:e.view?.iconSize||t.iconSize||I().iconSize,gridSize:e.view?.gridSize||t.gridSize||I().gridSize,sort:e.view?.sort??I().sort,sortDescending:e.view?.sortDescending??I().sortDescending,columns:t.columns??I().columns??[]}}function US(e=Vp(`home`)){return DS+=1,{id:`tab-${DS}`,listing:null,loading:!Hp(e),error:null,history:[e],index:0,fresh:!0,view:null}}function WS(e){return e instanceof Error?e.message:String(e)}function GS(e){let t=Ll(e);if(t){if(t.path.length===0)return null;let e=t.path.split(`/`).slice(0,-1).join(`/`);return Rl(t.deviceId,t.shareId,e)}let n=e.replace(/[\\/]+$/,``);if(n.length===0)return null;let r=Math.max(n.lastIndexOf(`\\`),n.lastIndexOf(`/`));return r<0?null:r===2&&n[1]===`:`?`${n.slice(0,2)}\\`:n.slice(0,r)}function KS(e){let t=v(e),n=t.toLowerCase(),r=[`.tar.gz`,`.tar.bz2`,`.tar.xz`].find(e=>n.endsWith(e));if(r)return t.slice(0,-r.length);let i=t.lastIndexOf(`.`);return i>0?t.slice(0,i):t}function qS(e){return y(e)?$e(e):void 0}function JS(e,t){let n=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0);return b(e,t.entries.length,`k_1_item_size`,`count_items_size`,{size:h(n)})}function YS(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function XS(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function ZS(){let e=D(),[t,r]=(0,V.useState)(()=>[US()]),[o,c]=(0,V.useState)(()=>t[0].id),[u,d]=(0,V.useState)(()=>new Set([t[0].id])),f=(0,V.useRef)(t[0].id),[m,h]=(0,V.useState)([]),[C,w]=(0,V.useState)([]),[E,O]=(0,V.useState)(null),[k,ne]=(0,V.useState)(null),[re,ae]=(0,V.useState)(null),[A,j]=(0,V.useState)(()=>{let e=eo(`yafm.split.ratio`,.5);return e>=.2&&e<=.8?e:.5}),[le,de]=(0,V.useState)([]),[ge,_e]=(0,V.useState)([]),[be,xe]=(0,V.useState)(null),[Se,Ee]=(0,V.useState)(null),[F,Ae]=(0,V.useState)(null),je=se(),Me=at(),[Ne,Re]=(0,V.useState)(null);(0,V.useEffect)(()=>(xt(e=>Re(e)),()=>xt(null)),[]),(0,V.useEffect)(()=>{if(!Ne)return;let t=null,n=!0;return sn(Ne.move?`move`:`copy`,e(`copy_conflicts`)).then(e=>{n?t=e:cn(e)},()=>void 0),()=>{n=!1,cn(t)}},[Ne]);let[L,ze]=(0,V.useState)(On),[Be,He]=(0,V.useState)(0),[Ue,We]=(0,V.useState)(0),[Ke,Je]=(0,V.useState)(0),[et,tt]=(0,V.useState)(On),[rt,it]=(0,V.useState)(0),[ot,st]=(0,V.useState)(0),[lt,ut]=(0,V.useState)(0),[dt,ft]=(0,V.useState)(0),pt=(0,V.useRef)(dt);pt.current=dt;let[ht,gt]=(0,V.useState)([]),[_t,vt]=(0,V.useState)(10),[z,bt]=(0,V.useState)(null),Et=ie(s(z?.themeMode)),At=(0,V.useMemo)(()=>(z?.favorites??[]).map(e=>i(e.path)),[z?.favorites]),[jt,Mt]=(0,V.useState)(0),[B,Pt]=(0,V.useState)(()=>mn()),[Ft,It]=(0,V.useState)(0),[Lt,Bt]=(0,V.useState)(0),[Vt,Ht]=(0,V.useState)(0),[Ut,Wt]=(0,V.useState)(!0),[Gt,H]=(0,V.useState)(()=>{let e=eo(`yafm.preview.width`,320);return e>=220?e:320}),[qt,Jt]=(0,V.useState)(null),[Yt,Xt]=(0,V.useState)(null),[Zt,Qt]=(0,V.useState)({kind:null,info:null}),[$t,en]=(0,V.useState)(`primary`),[tn,nn]=(0,V.useState)(null),[dn,fn]=(0,V.useState)(null),[pn,hn]=(0,V.useState)(null),[gn,_n]=(0,V.useState)(null),[bn,wn]=(0,V.useState)(null),[En,kn]=(0,V.useState)({primary:0,secondary:0}),[An,jn]=(0,V.useState)({primary:null,secondary:null}),[Mn,Nn]=(0,V.useState)(null),[Pn,Fn]=(0,V.useState)([]),[In,Rn]=(0,V.useState)({}),[zn,Bn]=(0,V.useState)(!1),[Vn,Hn]=(0,V.useState)(null),Un=(0,V.useRef)(null),[Gn,Jn]=(0,V.useState)(null),[Yn,Xn]=(0,V.useState)(``),Zn=(0,V.useRef)([]),Qn=(0,V.useRef)([]),[$n,er]=(0,V.useState)([]),[tr,nr]=(0,V.useState)([]),[rr,ir]=(0,V.useState)(!1),ar=(0,V.useMemo)(()=>rr?new Set(tr.map(e=>e.path)):new Set,[tr,rr]),[or,sr]=(0,V.useState)(!1),[cr,lr]=(0,V.useState)([]),[ur,dr]=(0,V.useState)(null),fr=(0,V.useRef)(0),[pr,mr]=(0,V.useState)(()=>{let e=no(`yafm.tray.position`);return typeof e?.x==`number`&&typeof e?.y==`number`?VS({x:e.x,y:e.y}):VS({x:Math.max(20,window.innerWidth-340),y:110})}),hr=(0,V.useCallback)(()=>{mr(e=>VS(e)),sr(!0)},[]),G=t.find(e=>e.id===o)??t[0],K=RS(G),gr=LS(G),_r=zS(G),q=K===`files`?G.listing?.parent??GS(_r):null,vr=G.splitWith?t.find(e=>e.id===G.splitWith):void 0,yr=K===`files`&&vr!==void 0,br=vr?zS(vr):``,xr=vr?vr.listing?.parent??GS(br):null,Sr=yr&&vr&&$t===`secondary`?vr:G,Cr=z?.defaultView??I(),wr=HS(Sr,Cr);(0,V.useEffect)(()=>{g(z?.accentColor,z?.secondaryColor,Et)},[z?.accentColor,z?.secondaryColor,Et]),(0,V.useEffect)(()=>{Xx(z?.fonts)},[z?.fonts]),(0,V.useEffect)(()=>{l(z?.timeFormat,z?.timeFormatPattern),_(z?.relativeTime,z?.relativeTimeWindowMinutes)},[z?.timeFormat,z?.timeFormatPattern,z?.relativeTime,z?.relativeTimeWindowMinutes]),(0,V.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!z?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[z?.backgroundSource]),(0,V.useEffect)(()=>(ue(e=>new Promise(t=>{dr({id:++fr.current,prompt:e,resolve:t})})),()=>ue(null)),[]),(0,V.useEffect)(()=>{en(`primary`)},[o]),(0,V.useEffect)(()=>{tt(On),st(0),ut(0)},[K]),(0,V.useEffect)(()=>{st(0)},[et.query,et.matchCase,et.regex]),(0,V.useEffect)(()=>{st(e=>lt===0?0:Math.min(e,lt-1))},[lt]);let Tr=wr.columns.includes(`linkCount`),Er=(0,V.useMemo)(()=>{let e={},t=ac(z),n={};for(let[e,t]of Object.entries(z?.placeNames??{}))n[i(e)]=t;for(let t of le)e[i(t.path)]=t;for(let r of t)if(r.kind===`quick`&&r.id!==`quick`)for(let t of r.places??[]){let r=i(t),a=le.find(e=>i(e.path)===r);e[r]={name:n[r]??a?.name??(v(t)||t),path:t,kind:`folder`,icon:a?.icon??z?.placeIcons?.[t]??null}}return e},[le,z]),Dr=Ip(),Or=(0,V.useMemo)(()=>({places:Er,useIcons:z?.systemIcons===!1}),[Er,z?.systemIcons]),kr=z?.defaultView?.showImages??I().showImages,Ar=z?.defaultView?.imageStripHeight??I().imageStripHeight,jr=K===`home`?(0,W.jsx)(Xi,{size:13}):K===`settings`?(0,W.jsx)(Si,{size:13}):K===`recycle`?(0,W.jsx)(Ai,{size:13}):K===`gallery`?(0,W.jsx)(Ri,{size:13}):K===`history`?(0,W.jsx)(Ei,{size:13}):void 0,Mr=L.open&&L.query.length>0,Nr=(0,V.useDeferredValue)(L),Pr=(0,V.useMemo)(()=>Mr&&Sr.listing?Sr.listing.entries.filter(e=>Ln(e.isDirectory?qn(Or,e.fullPath,e.name):e.name,Nr)).map(e=>e.fullPath):[],[Mr,Nr,Sr.listing,Or]);(0,V.useEffect)(()=>{He(0)},[L.query,L.matchCase,L.regex,Sr.listing?.path]);let Fr=Pr.length===0?-1:Math.min(Be,Pr.length-1);(0,V.useEffect)(()=>{d(e=>e.has(o)?e:new Set([o]))},[o]);let Ir=(0,V.useRef)(null),Lr=(0,V.useRef)(Sr.id);Lr.current=Sr.id;let Rr=Sr.id,zr=LS(Sr);(0,V.useEffect)(()=>{let e=Ir.current;if(!e)return;let t=t=>dS(e,t.target,Lr.current);return e.addEventListener(`scroll`,t,!0),()=>e.removeEventListener(`scroll`,t,!0)},[]);let Br=(0,V.useRef)(null);(0,V.useEffect)(()=>{let e=Br.current;Br.current={id:Rr,location:zr},e&&e.id===Rr&&e.location!==zr&&fS(Rr)},[Rr,zr]),(0,V.useEffect)(()=>{let e=Ir.current;if(e)return pS(e,Rr)},[Rr,zr]);let Vr=(0,V.useCallback)(()=>{ze(e=>({...e,open:!1,query:``})),He(0)},[]),Hr=(0,V.useCallback)(()=>{ze(e=>({...e,open:!0})),We(e=>e+1)},[]),Ur=(0,V.useCallback)(()=>{tt(e=>({...e,open:!0})),it(e=>e+1)},[]),Wr=(0,V.useCallback)(()=>{tt(On),st(0),ut(0)},[]),Gr=(0,V.useCallback)(e=>{st(t=>lt===0?0:(Math.min(t,lt-1)+e+lt)%lt)},[lt]),Kr=(0,V.useCallback)(e=>{ze(t=>({...t,open:!0,query:t.open?t.query+e:e})),We(e=>e+1)},[]),qr=(0,V.useCallback)(e=>{He(t=>Pr.length===0?0:(Math.min(t,Pr.length-1)+e+Pr.length)%Pr.length)},[Pr.length]),J=(0,V.useRef)({tabs:t,activeId:o,activePane:$t});J.current={tabs:t,activeId:o,activePane:$t};let Jr=(0,V.useRef)(z);Jr.current=z;let Yr=(0,V.useRef)(!1),Xr=(0,V.useRef)([]),Y=(0,V.useCallback)((e,t)=>{r(n=>n.map(n=>n.id===e?{...n,...t(n)}:n))},[]),Zr=(0,V.useRef)(new Map),Qr=(0,V.useCallback)(e=>{let t=(Zr.current.get(e)??0)+1;return Zr.current.set(e,t),()=>Zr.current.get(e)===t},[]),$r=(0,V.useRef)(new Map),ei=(0,V.useRef)(new Map),ti=(0,V.useRef)(new Map),ni=(0,V.useCallback)((e,t)=>{let n=ti.current.get(e);if(!n)return t;let r=!1,i=t.map(e=>e.isEncrypted==null&&n[e.name]===!0?(r=!0,{...e,isEncrypted:!0}):e);return r?i:t},[]),ri=(0,V.useCallback)(e=>{let t=$r.current.get(e.path),n=ei.current.get(e.path),r=ni(e.path,e.entries);return!t&&!n?r===e.entries?e:{...e,entries:r}:{...e,entries:r,folderSizes:{...e.folderSizes,...t},counts:{...e.counts,...n}}},[ni]),ii=(0,V.useCallback)((e,t)=>{T.available&&t&&e===BS(J.current)&&T.send({type:`fs.focus`,payload:{path:t}})},[]),ai=(0,V.useCallback)(async(e,t,n)=>{if(!(t&&Il(t)))try{let r=(await ye(t,Tr)).listing;if(!n()||!r)return;Y(e,e=>e.loading?{listing:ri({...r,total:r.entries.length,signature:0}),view:r.view??null}:{})}catch{}},[Tr,Y,ri]),X=(0,V.useCallback)(async(e,t,r=!1)=>{let i=Qr(e);Vr(),ii(e,t);let a=!r||!J.current.tabs.find(t=>t.id===e)?.listing,o=!r&&t!==void 0;Y(e,e=>{if(!o)return{listing:r?e.listing:null,loading:!0,error:null,fresh:r&&e.fresh};let i=e.history[e.index],a=i!==void 0&&n(i,t);return{listing:null,loading:!0,error:null,fresh:!1,history:a?e.history:[...e.history.slice(0,e.index+1),t],index:a?e.index:e.index+1}});try{a&&ai(e,t,i);let n=t&&Il(t)?await Xl(t,r?J.current.tabs.find(t=>t.id===e)?.listing?.signature??0:0):await R(t,!0,Tr,pt.current,t?qS(t):void 0,e,r);if(!i())return;if(n.unchanged){Y(e,()=>({loading:!1}));return}Y(e,e=>({listing:ri(n),view:n.view??null,loading:!1,fresh:!1,history:o?e.history.map((t,r)=>r===e.index?n.path:t):e.history,index:e.index})),!r&&!Il(n.path)&&he(n.path).then(()=>Mt(e=>e+1))}catch(n){if(!i())return;let a=J.current.tabs.find(t=>t.id===e),o=t&&t.length>0?t:a?zS(a):``,s=GS(o),c=WS(n);if(o&&Te(c)){let n=p(o),a=await Ie(n,!!$e(n));if(a){Ze(n,a),i()&&X(e,t,r);return}}Y(e,e=>({listing:{path:o,parent:s,total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:c,...r?{}:{history:[...e.history.slice(0,e.index+1),o],index:e.index+1}}))}},[Qr,Tr,Y,ii,Vr,ai,ri]),oi=(0,V.useRef)(new Set),si=(0,V.useRef)(new Set),ci=(0,V.useCallback)((e,t,n)=>si.current.has(e)?zt(t,n):t,[]),li=(0,V.useCallback)(async e=>{let t=J.current.tabs.find(t=>t.id===e),r=t?.listing;if(!t||RS(t)!==`files`||!r)return;let i=r.entries.length;if(i<=0||i>=(r.total??0)||ui.current.has(e))return;let a=`${e}|${r.path}|${i}`;if(oi.current.add(a))try{let a=await Fe(r.path,i,r.view?.sort??`name`,r.view?.sortDescending??!1);Y(e,o=>{let s=o.listing;if(!s||!n(s.path,r.path)||s.entries.length!==i||s.view?.sort!==r.view?.sort)return{};let c=[...s.entries,...ni(s.path,a.entries)],l=a.total,u=ci(e,c,HS(t,Cr));return l>0&&u.length>=l&&si.current.delete(e),{listing:{...s,entries:u,total:l}}})}catch{}finally{oi.current.delete(a)}},[ni,Y,ci,Cr]),ui=(0,V.useRef)(new Set),Z=(0,V.useCallback)(async e=>{let t=J.current.tabs.find(t=>t.id===e),r=t?.listing;if(t&&RS(t)===`files`&&r&&!(r.entries.length>=(r.total??0))&&ui.current.add(e))try{let t=[],i=r.entries.length,a=r.total??0;for(;i<a;){let e=await Fe(r.path,i,r.view?.sort??`name`,r.view?.sortDescending??!1,void 0,Math.min(PS,Math.max(a-i,1)));if(e.entries.length===0)break;t.push(ni(r.path,e.entries)),i+=e.entries.length,a=e.total}if(t.length===0)return;Y(e,i=>{let o=i.listing;return!o||!n(o.path,r.path)||o.entries.length!==r.entries.length?{}:(si.current.delete(e),{listing:{...o,entries:[...o.entries,...t.flat()],total:a}})})}catch{}finally{ui.current.delete(e)}},[ni,Y]),di=(0,V.useCallback)(async e=>{await Z(e)},[Z]),fi=Sr.id,pi=RS(Sr),mi=Sr.listing?.entries.length??0,_i=Sr.listing?.total??0;(0,V.useEffect)(()=>{L.open&&L.query.length!==0&&(pi!==`files`||mi>=_i||Z(fi))},[L.open,L.query,fi,pi,mi,_i,Z]),(0,V.useEffect)(()=>{if(wr.mode!==`grid`||pi!==`files`||mi>=_i||_i>FS||Il(Sr.listing?.path??``))return;let e=window.setTimeout(()=>void Z(fi),300);return()=>window.clearTimeout(e)},[wr.mode,fi,pi,mi,_i,Z,Sr.listing?.path]);let wi=(0,V.useCallback)((e,t)=>{let n=Up(t);n&&(Hp(n)?(Vr(),Qr(e),Y(e,e=>({listing:null,loading:!1,error:null,fresh:!1,history:[...e.history.slice(0,e.index+1),n],index:e.index+1}))):X(e,n))},[Qr,X,Y,Vr]),Ti=(0,V.useCallback)(async(e,t,n)=>{if(Vr(),Hp(t)){Qr(e),Y(e,()=>({index:n,listing:null,loading:!1,error:null}));return}let r=Qr(e);ii(e,t),Y(e,()=>({index:n,listing:null,loading:!0,error:null}));try{Il(t)||ai(e,t,r);let n=Il(t)?await Xl(t):await R(t,!0,Tr,pt.current,qS(t),e);if(!r())return;Y(e,()=>({listing:ri(n),view:n.view??null,loading:!1}))}catch(i){if(!r())return;let a=WS(i);if(Te(a)){let i=p(t),a=await Ie(i,!!$e(i));if(a){Ze(i,a),r()&&Ti(e,t,n);return}}Y(e,()=>({listing:{path:t,parent:GS(t),total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:WS(i)}))}},[Qr,Tr,Y,ii,Vr,ai,ri]),Q=(0,V.useCallback)((e,t=!0,n=!0)=>{let{tabs:i,activeId:a}=J.current,o=(n?i.find(e=>e.id===a&&!e.hidden):void 0)?.group,s={...US(e??Vp(`home`)),group:o};return r(e=>{if(!o||!e.some(e=>e.group===o))return[...e,s];let t=e.reduce((e,t,n)=>t.group===o?n:e,-1),n=[...e];return n.splice(t+1,0,s),n}),t&&c(s.id),e&&!Hp(e)&&X(s.id,e),s.id},[X]),Di=(0,V.useCallback)(e=>{for(let t of J.current.tabs)RS(t)===`files`&&n(zS(t),e)&&X(t.id,e,!0)},[X]),Oi=(0,V.useCallback)((e,t)=>{let r=v(t);for(let i of J.current.tabs)i.listing?.entries.some(t=>n(t.fullPath,e))&&Y(i.id,i=>{let a=i.listing;if(!a)return{};let o=a.entries.map(i=>n(i.fullPath,e)?{...i,name:r,fullPath:t}:i);return{listing:{...a,entries:o,signature:a.signature+1}}})},[Y]),ki=(0,V.useRef)([]);(0,V.useEffect)(()=>{let e=new Set;for(let n of t){let t=n.listing?.path??n.history[n.index]??``;t&&y(t)&&e.add(i(p(t)))}let n=ki.current.filter(t=>!e.has(t));ki.current=[...e],n.length>0&&N(n)},[t]);let ji=(0,V.useCallback)((e,t=!1)=>{t?Q(Vp(e)):wi(J.current.activeId,Vp(e))},[Q,wi]),Ni=(0,V.useCallback)(()=>{let e=Un.current;if(!e)return;let t=e.querySelector(`[data-sidebar-active="true"]`),n=e.querySelector(`button:not([disabled])`);(t??n)?.focus()},[]),Pi=(0,V.useCallback)(e=>{let{tabs:t,activeId:n}=J.current,i=new Set(e);for(let e of t)i.has(e.id)&&e.splitWith&&i.add(e.splitWith);let a=t.filter(e=>i.has(e.id));if(a.length===0)return;let o=!1;for(let e of a)e.hidden||(o=!0,Qn.current.push(LS(e)),Qn.current.length>AS&&Qn.current.shift());o&&er([...Qn.current]);let s=t.filter(e=>!i.has(e.id));if(s.length===0){let e=US();r([e]),c(e.id);return}let l=Math.max(t.findIndex(t=>t.id===e[0]),0);r(s),i.has(n)&&c(s[Math.min(l,s.length-1)].id)},[]),Fi=(0,V.useCallback)(e=>Pi([e]),[Pi]),Ii=(0,V.useCallback)(()=>{let e=Qn.current.pop();if(!e)return;er([...Qn.current]);let t={...US(e),fresh:!1};r(e=>[...e,t]),c(t.id),RS(t)===`files`&&X(t.id,zS(t))},[X]),Li=(0,V.useCallback)(e=>{let t=Qn.current,n=t[e];if(!n)return;t.splice(e,1),er([...t]);let i={...US(n),fresh:!1};r(e=>[...e,i]),c(i.id),RS(i)===`files`&&X(i.id,zS(i))},[X]),zi=(0,V.useCallback)(e=>{let t=J.current.tabs.find(t=>t.id===e);if(!t)return;let n={...US(LS(t)),history:[...t.history],index:t.index,fresh:!1,view:t.view,pinned:t.pinned,group:t.group};r(t=>{let r=t.findIndex(t=>t.id===e);return r<0?[...t,n]:[...t.slice(0,r+1),n,...t.slice(r+1)]}),c(n.id),RS(n)===`files`&&X(n.id,zS(n),!0)},[X]),Bi=(e,t)=>{if(t.ctrlKey||t.metaKey)d(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n.size===0&&n.add(e),n}),f.current=e;else{if(t.shiftKey&&f.current){let t=J.current.tabs.filter(e=>!e.hidden).map(e=>e.id),n=t.indexOf(f.current),r=t.indexOf(e);if(n>=0&&r>=0){d(new Set(t.slice(Math.min(n,r),Math.max(n,r)+1))),c(e);return}}d(new Set([e])),f.current=e,c(e)}},Hi=(0,V.useCallback)((e,t)=>{r(n=>{let r=new Set(e),i=n.map(e=>r.has(e.id)?{...e,pinned:t,group:t?void 0:e.group}:e);if(!t)return i;let a=i.filter(e=>r.has(e.id));if(a.length===0)return n;let o=i.filter(e=>!r.has(e.id)),s=o.reduce((e,t,n)=>t.pinned?n:e,-1);return[...o.slice(0,s+1),...a,...o.slice(s+1)]})},[]),Ui=(t,n)=>{let r={id:NS(),name:t.trim()||e(`group`),color:n??jS[m.length%jS.length],collapsed:!1};return h(e=>[...e,r]),r},Wi=(e,t)=>{r(n=>{let r=new Set(e),i=n.filter(e=>r.has(e.id));if(i.length===0)return n;let a=n.filter(e=>!r.has(e.id)),o=i.map(e=>({...e,group:t??void 0,pinned:!t&&e.pinned})),s=n.findIndex(e=>r.has(e.id)),c=n.slice(0,s).filter(e=>!r.has(e.id)).length,l=t?a.reduce((e,n,r)=>n.group===t?r:e,-1):-1,u=l>=0?l+1:c;return[...a.slice(0,u),...o,...a.slice(u)]})},Gi=(e,t)=>h(n=>n.map(n=>n.id===e?{...n,name:t.trim()||n.name}:n)),Ki=(e,t)=>h(n=>n.map(n=>n.id===e?{...n,color:t}:n)),qi=e=>{h(t=>t.map(t=>t.id===e?{...t,collapsed:!t.collapsed}:t))},Ji=e=>{h(t=>t.filter(t=>t.id!==e)),r(t=>t.map(t=>t.group===e?{...t,group:void 0}:t))},Yi=e=>{let t=J.current.tabs.filter(t=>t.group===e);h(t=>t.filter(t=>t.id!==e)),t.length>0&&Pi(t.map(e=>e.id))},Qi=e=>{let t=m.find(t=>t.id===e);if(!t)return;let n=J.current.tabs.filter(t=>t.group===e&&!t.hidden);if(n.length===0)return;let i={id:NS(),name:t.name,color:t.color,collapsed:!1},a=n.map(e=>({...US(LS(e)),history:[...e.history],index:e.index,fresh:!1,view:e.view,group:i.id}));h(e=>[...e,i]),r(t=>{let n=t.reduce((t,n,r)=>n.group===e?r:t,-1),r=[...t];return r.splice(n+1,0,...a),r}),c(a[0].id);for(let e of a)RS(e)===`files`&&X(e.id,zS(e),!0)},$i=e=>{let t=m.find(t=>t.id===e);if(!t)return;let n=J.current.tabs.filter(t=>t.group===e&&!t.hidden);n.length!==0&&(w(e=>[...e,{name:t.name,color:t.color,tabs:n.map(LS)}]),h(t=>t.filter(t=>t.id!==e)),Pi(n.map(e=>e.id)))},ea=e=>{let t=C[e];if(!t)return;let n={id:NS(),name:t.name,color:t.color,collapsed:!1},i=t.tabs.map(e=>({...US(e),fresh:!1,group:n.id}));if(i.length!==0){h(e=>[...e,n]),r(e=>[...e,...i]),w(t=>t.filter((t,n)=>n!==e)),c(i[0].id);for(let e of i){if(RS(e)!==`files`)continue;let t=zS(e);X(e.id,t,!0),Hp(t)||he(t).then(()=>Mt(e=>e+1))}}},ta=(e,t)=>{if(!C[e]||t.length===0)return;let n=new Set(t),r=J.current.tabs.filter(e=>n.has(e.id)&&!e.hidden).map(LS);r.length!==0&&(w(t=>t.map((t,n)=>n===e?{...t,tabs:[...t.tabs,...r]}:t)),Pi(t))},na=e=>{let t={...US(),group:e};r(n=>{let r=n.reduce((t,n,r)=>n.group===e?r:t,-1),i=[...n];return i.splice(r+1,0,t),i}),h(t=>t.map(t=>t.id===e?{...t,collapsed:!1}:t)),c(t.id)},ra=(e,t,n=!1)=>{r(r=>{let i=r.filter(t=>t.group===e),a=r.find(e=>e.id===t);if(i.length===0||!a||a.group===e)return r;let o=r.filter(t=>t.group!==e),s=o.findIndex(e=>e.id===t);if(s<0)return r;let c=n?s+1:s;return[...o.slice(0,c),...i,...o.slice(c)]})},ia=e=>{r(t=>{let n=t.find(t=>t.id===e);return n?[...t.filter(t=>t.id!==e),{...n,group:void 0}]:t})},aa=e=>{r(t=>{let n=t.filter(t=>t.group===e);return n.length===0?t:[...t.filter(t=>t.group!==e),...n]})},oa=(e,t)=>{let n=k;ne(null),n&&(n.kind===`rename-group`?Gi(n.group,e):Wi(n.tabs,Ui(e,t).id))},sa=n=>{let r=t.filter(e=>!e.hidden),i=r.find(e=>e.id===n);if(!i)return[];let a=r.filter(e=>u.has(e.id)).map(e=>e.id),o=a.includes(n)&&a.length>1?a:[n],s=o.length>1,c=o.every(e=>r.find(t=>t.id===e)?.pinned),l=o.filter(e=>r.find(t=>t.id===e)?.group),d=[{label:e(`new_group`),icon:(0,W.jsx)(vi,{size:14}),onSelect:()=>ne({kind:`new-group`,tabs:o})},...m.map(e=>({label:e.name,icon:(0,W.jsx)(eC,{style:{background:e.color}}),checked:o.every(t=>r.find(e=>e.id===t)?.group===e.id),onSelect:()=>Wi(o,e.id)}))];l.length>0&&d.push({label:e(`remove_from_group`),icon:(0,W.jsx)(Mi,{size:14}),separatorBefore:!0,onSelect:()=>Wi(o,null)}),C.forEach((t,n)=>{d.push({label:`${t.name} (${t.tabs.length})`,icon:(0,W.jsx)(tC,{$color:t.color}),onSelect:()=>ta(n,o),...n===0?{group:e(`saved_groups`)}:{}})});let f=[];return s||f.push({label:e(`duplicate`),icon:(0,W.jsx)(_a,{size:14}),onSelect:()=>zi(i.id)}),f.push({label:s?`${e(c?`unpin_tabs`:`pin_tabs`)} (${o.length})`:i.pinned?e(`unpin_tab`):e(`pin_tab`),icon:(0,W.jsx)(Ci,{size:14}),onSelect:()=>Hi(o,!c)}),f.push({label:e(`group`),icon:(0,W.jsx)(fa,{size:16}),children:d,onSelect:()=>void 0}),f.push({label:s?`${e(`close_tabs`)} (${o.length})`:e(`close_tab`),icon:(0,W.jsx)(Mi,{size:14}),separatorBefore:!0,danger:!0,onSelect:()=>{for(let e of o)Fi(e)}}),f},ca=(e,t,n)=>{u.has(e)||(d(new Set([e])),f.current=e),O({x:t,y:n,tab:e})},la=t=>{let n=m.find(e=>e.id===t);return n?[{label:e(`new_tab_in_group`),icon:(0,W.jsx)(vi,{size:14}),onSelect:()=>na(n.id)},{label:e(`duplicate_group`),icon:(0,W.jsx)(_a,{size:14}),onSelect:()=>Qi(n.id)},{label:e(`save_group`),icon:(0,W.jsx)(Vi,{size:14}),onSelect:()=>$i(n.id)},{label:e(`rename_group`),icon:(0,W.jsx)(Zi,{size:14}),separatorBefore:!0,onSelect:()=>ne({kind:`rename-group`,group:n.id,value:n.name})},{label:n.collapsed?e(`expand_group`):e(`collapse_group`),icon:(0,W.jsx)(xi,{size:12}),onSelect:()=>qi(n.id)},{label:e(`color`),icon:(0,W.jsx)(Ea,{size:16}),children:jS.map((t,r)=>({label:e(MS[r]),icon:(0,W.jsx)(eC,{style:{background:t}}),checked:n.color===t,onSelect:()=>Ki(n.id,t)})),onSelect:()=>void 0},{label:e(`ungroup`),icon:(0,W.jsx)(Mi,{size:14}),separatorBefore:!0,onSelect:()=>Ji(n.id)},{label:e(`delete_group`),icon:(0,W.jsx)(Ai,{size:14}),danger:!0,onSelect:()=>Yi(n.id)}]:[]},ua=(0,V.useCallback)((e,t=!1)=>{t?Q(e):wi(BS(J.current),e??Vp(`home`))},[wi,Q]),da=(0,V.useCallback)(e=>{let{tabs:t,activeId:n}=J.current,r=t.filter(e=>!e.hidden);if(r.length<2)return;let i=(Math.max(r.findIndex(e=>e.id===n),0)+e+r.length)%r.length;c(r[i].id)},[]),ma=(0,V.useCallback)(()=>{let{tabs:e,activeId:t}=J.current,n=e.find(e=>e.id===t);if(!n||RS(n)!==`files`)return;let i=n.splitWith?e.find(e=>e.id===n.splitWith):void 0;if(i){r(e=>e.filter(e=>e.id!==i.id)),Y(t,()=>({splitWith:void 0})),en(`primary`);return}let a=zS(n),o={...US(a),hidden:!0};r(e=>[...e,o]),Y(t,()=>({splitWith:o.id})),X(o.id,a),en(`primary`)},[X,Y]),ha=(0,V.useCallback)(e=>{H(e),to(`yafm.preview.width`,e)},[]),ga=(0,V.useCallback)((e,t,n)=>Qt(r=>r.kind===e&&r.info?.path===t?.path&&r.info?.modified===t?.modified&&r.info?.name===t?.name&&r.note===n?r:{kind:e,info:t,note:n}),[]),va=(0,V.useCallback)((e,t)=>ga(`gallery`,e,t),[ga]),ya=(0,V.useCallback)((e,t)=>ga(`recycle`,e,t),[ga]),ba=yr?$t===`secondary`?Yt??qt:qt??Yt:qt,xa=yr&&$t===`secondary`?En.secondary:En.primary,Sa=K===`files`?ba:Zt.kind===K?Zt.info:null,Ca=K===`files`?xa>1?b(e,xa,`k_1_item_selected`,`count_items_selected`):void 0:Zt.kind===K?Zt.note:void 0,Da=(0,V.useMemo)(()=>K===`files`&&G.listing?JS(e,G.listing):Yn,[K,G.listing,e,Yn]),Oa=K===`files`?G.listing?.git??null:null,ka=(0,V.useRef)(null),Aa=e=>{e.preventDefault();let t=ka.current?.getBoundingClientRect();if(!t)return;let n=Math.max(t.width-7,1),r=e=>{let r=Math.min(Math.max((e.clientX-t.left)/n,.2),.8);j(r),to(`yafm.split.ratio`,r)},i=()=>{window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i)};window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i)},ja=(e,t,n)=>{t&&nn({x:e.clientX,y:e.clientY,directory:t,refresh:n})},Ma=(0,V.useCallback)((e,t)=>{kn(n=>n[e]===t?n:{...n,[e]:t})},[]),Na=(0,V.useCallback)(e=>Ma(`primary`,e),[Ma]),Pa=(0,V.useCallback)(e=>Ma(`secondary`,e),[Ma]),Fa=(e,t)=>{En[e]!==0&&jn(n=>({...n,[e]:{token:(n[e]?.token??0)+1,x:t.clientX,y:t.clientY}}))},Ia=async(e,t=!1)=>{let n=tn;if(nn(null),!n)return;let r=e===null?await yt(n.directory,t):await Ct(n.directory,e);if(!r.ok||r.path===null)return;let i=r.path;Vr(),Nn(e=>({directory:n.directory,path:i,token:(e?.token??0)+1})),n.refresh()},La=(0,V.useCallback)(()=>{let{tabs:e}=J.current,t=e.find(e=>e.id===BS(J.current));t&&t.index>0&&Ti(t.id,t.history[t.index-1],t.index-1)},[Ti]),Ra=(0,V.useCallback)(()=>{let{tabs:e}=J.current,t=e.find(e=>e.id===BS(J.current));t&&t.index<t.history.length-1&&Ti(t.id,t.history[t.index+1],t.index+1)},[Ti]),za=(0,V.useCallback)(()=>{let{tabs:e}=J.current,t=e.find(e=>e.id===BS(J.current));t&&RS(t)===`files`&&t.listing?.parent&&ua(t.listing.parent)},[ua]),Ba=(0,V.useRef)(null),Va=(0,V.useCallback)(()=>{for(let e of J.current.tabs)e.listing&&X(e.id,e.listing.path,!0)},[X]),Ha=(0,V.useCallback)(e=>{e.length!==0&&(lr(t=>{let n=new Set(t.map(e=>e.path)),r=e.filter(e=>!n.has(e.path)&&(n.add(e.path),!0));return r.length>0?[...t,...r]:t}),hr())},[hr]),Ua=(0,V.useCallback)(async e=>{let t=await St(e);t.length!==0&&Ha(t.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory})))},[Ha]),Wa=(0,V.useCallback)(e=>{let t=new Set(e);lr(e=>e.filter(e=>!t.has(e.path)))},[]),Ga=(0,V.useCallback)(async e=>{let t=Jr.current;if(!t)return;let n=await St(e);if(n.length===0)return;let r=new Set((t.favorites??[]).map(e=>i(e.path))),a=n.filter(e=>!r.has(i(e.path))).map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}));if(a.length===0)return;let o={...t,favorites:[...t.favorites??[],...a]};bt(o),await qe(o),It(e=>e+1)},[]),Ka=(0,V.useCallback)(async e=>{let t=Jr.current;if(!t)return;let n=new Set(e.map(i)),r=(t.favorites??[]).filter(e=>!n.has(i(e.path)));if(r.length===(t.favorites??[]).length)return;let a={...t,favorites:r};bt(a),await qe(a),It(e=>e+1)},[]),qa=(0,V.useCallback)(()=>lr([]),[]),Ja=(0,V.useRef)(-1),Ya=(0,V.useCallback)(e=>{nr(e.entries.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}))),ir(e.move),e.entries.length>0&&hr()},[hr]),Xa=(0,V.useCallback)(async()=>{if(T.available)try{let e=await Ot();Ja.current=e.sequence,Ya(e)}catch{}},[Ya]),Za=(0,V.useCallback)(async e=>{e.length!==0&&await Dt(e,!1)&&await Xa()},[Xa]),Qa=(0,V.useRef)(cr);Qa.current=cr;let $a=(0,V.useRef)(or);$a.current=or;let io=(0,V.useRef)(!1);(0,V.useEffect)(()=>{let e=z?.trayAutoShow??Ve().trayAutoShow,t=t=>{e&&ul(t)&&($a.current||(io.current=!0),hr())},n=e=>t(e.dataTransfer),r=e=>t(e.dataTransfer),i=()=>{io.current&&window.setTimeout(()=>{io.current&&Qa.current.length===0&&sr(!1),io.current=!1},300)},a=()=>i(),o=()=>i(),s=e=>{e.relatedTarget===null&&i()};return window.addEventListener(`dragstart`,n),window.addEventListener(`dragenter`,r),window.addEventListener(`drop`,a),window.addEventListener(`dragend`,o),document.addEventListener(`dragleave`,s),()=>{window.removeEventListener(`dragstart`,n),window.removeEventListener(`dragenter`,r),window.removeEventListener(`drop`,a),window.removeEventListener(`dragend`,o),document.removeEventListener(`dragleave`,s)}},[hr,z?.trayAutoShow]),(0,V.useEffect)(()=>{let e=()=>mr(e=>VS(e));return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]);let oo=(0,V.useCallback)(async()=>{let e=Qa.current;if(e.length>0){let t=await St(e.map(e=>e.path)),n=new Set(t.filter(e=>e.exists).map(e=>e.path));lr(e=>e.filter(e=>n.has(e.path)))}await Xa()},[Xa]),so=(0,V.useCallback)(()=>{oo(),Ht(e=>e+1),Va()},[oo,Va]),co=(0,V.useCallback)(e=>{let t=VS(e);mr(t),ro(`yafm.tray.position`,t)},[]),lo=(0,V.useCallback)(()=>{io.current=!1,or?sr(!1):hr()},[hr,or]),uo=(0,V.useCallback)(async(t,n,r)=>{let i=await nt(t,n,r);i.cancelled||(i.ok?(r&&Wa(t),Ht(e=>e+1),Va(),Xa()):ke(i.error??e(`the_files_could_not_be_transferred`)))},[Va,Xa,Wa]);(0,V.useEffect)(()=>{if(!T.available)return;let e=!1,t=!1,n=!1,r=async()=>{if(e)t=!0;else{e=!0;try{let e=await rn(),t=n&&e.some(e=>{let t=Zn.current.find(t=>t.id===e.id);return!t||t.state!==e.state});Zn.current=e,Fn(e),t&&Bn(!0),n=!0}catch{}finally{e=!1,t&&(t=!1,r())}}};return r(),T.on(e=>{e.type===`app.tasks.changed`&&r()})},[]);let fo=(0,V.useCallback)(()=>{an().then(()=>rn().then(e=>{Zn.current=e,Fn(e)},()=>void 0))},[]),po=(0,V.useCallback)(e=>{on(e)},[]);(0,V.useEffect)(()=>{if(!T.available)return;let e=()=>{ln().then(Rn,()=>void 0)};return e(),Kt(`fs.busy.changed`,t=>{t?.entries?Rn(un(t.entries)):e()})},[]),(0,V.useEffect)(()=>{if(!T.available)return;let e=!0,t=async()=>{if(document.hasFocus())try{let t=await Ot();if(!e||t.sequence===Ja.current)return;Ja.current=t.sequence,Ya(t)}catch{}},n=()=>void t(),r=window.setInterval(()=>void t(),1500);return window.addEventListener(`focus`,n),t(),()=>{e=!1,window.clearInterval(r),window.removeEventListener(`focus`,n)}},[Ya]);let mo=(0,V.useCallback)(async e=>{let t=e?await ct():await mt();t.ok?(Ht(e=>e+1),Va()):t.error&&!t.error.startsWith(`Nothing to`)&&ke(t.error)},[Va]),ho=(0,V.useRef)(Tr);(0,V.useEffect)(()=>{ho.current!==Tr&&(ho.current=Tr,Va())},[Tr,Va]);let go=(0,V.useCallback)((e,t)=>{let{tabs:n}=J.current,r=n.find(t=>t.id===e);if(!r||RS(r)!==`files`)return;let i=zS(r),a=Jr.current?.defaultView??I(),o={mode:r.view?.mode??a.mode,iconSize:r.view?.iconSize||a.iconSize||I().iconSize,gridSize:r.view?.gridSize||a.gridSize||I().gridSize,sort:r.view?.sort??I().sort,sortDescending:r.view?.sortDescending??I().sortDescending,...t};Y(e,()=>({view:o})),Ba.current!==null&&window.clearTimeout(Ba.current),Ba.current=window.setTimeout(()=>{Ba.current=null,P(i,o)},250)},[Y]),_o=(0,V.useCallback)(e=>{go(BS(J.current),e)},[go]),vo=(0,V.useCallback)(e=>{let t=Jr.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??I(),columns:e}};bt(n),qe(n)},[]),yo=(0,V.useCallback)(e=>{let t=Jr.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??I(),showImages:e}};bt(n),qe(n)},[]),bo=(0,V.useCallback)(e=>{let t=Jr.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??I(),imageStripHeight:e}};bt(n),qe(n)},[]),So=(0,V.useCallback)((e,t,n,r)=>{let i=J.current.tabs.find(t=>t.id===e);if(!i||RS(i)!==`files`||!i.listing)return;let a=zS(i),o=r?{...i.listing.tagColors,...r}:i.listing.tagColors,s=[...new Set([...i.listing.allTags,...n,...Object.keys(o)])].sort((e,t)=>e.localeCompare(t));Y(e,e=>e.listing?{listing:{...e.listing,tags:{...e.listing.tags,[t]:n},tagColors:o,allTags:s}}:e),me(a,t,n,r)},[Y]),Co=(0,V.useCallback)((e,t)=>{let n=J.current.tabs.find(t=>t.id===e);if(!n)return;let r=HS(n,Jr.current?.defaultView??I());go(e,{sort:t,sortDescending:r.sort===t&&!r.sortDescending}),X(e,zS(n),!0)},[go,X]),wo=(0,V.useCallback)((e,t,n=!1,i)=>{r(r=>{let a=r.findIndex(t=>t.id===e);if(a<0||e===t)return r;let o=i===void 0?r[a]:{...r[a],group:i??void 0,pinned:!i&&r[a].pinned},s=r.filter((e,t)=>t!==a),c=s.findIndex(e=>e.id===t);return c<0?r:(s.splice(n?c+1:c,0,o),s)})},[]),To=(0,V.useCallback)(()=>{ce().then(de,()=>de([]))},[]),Eo=(0,V.useCallback)(e=>{w(e.savedTabGroups??[]);let t=(e.openTabs??[]).map(Up).filter(e=>e!==null);if(t.length===0)return!1;let n=new Set(e.pinnedTabs??[]),i=t.map((t,r)=>e.restoreTabs||n.has(r));if(!i.some(Boolean))return!1;let a=t.map((e,t)=>t).filter(e=>i[e]),o=a.map(e=>({...US(t[e]),fresh:!1,pinned:n.has(e)})),s=new Map(a.map((e,t)=>[e,t])),l=[];for(let t of e.tabGroups??[]){let e=t.tabs.map(e=>s.get(e)).filter(e=>e!==void 0&&!o[e].pinned);if(e.length!==0){l.push({id:t.id,name:t.name,color:t.color,collapsed:t.collapsed});for(let n of e)o[n]={...o[n],group:t.id}}}r(o),h(l);let u=Math.min(Math.max(s.get(e.activeTab??0)??0,0),o.length-1),d=o[u].group;if(d&&l.some(e=>e.id===d&&e.collapsed)){let e=o.findIndex(e=>!e.group||!l.some(t=>t.id===e.group&&t.collapsed));e>=0&&(u=e)}c(o[u].id);let f=o[u];return(RS(f)===`files`?X(f.id,zS(f),!0):Promise.resolve()).then(()=>{for(let e of o)e!==f&&RS(e)===`files`&&X(e.id,zS(e),!0)}),!0},[X]),Do=(0,V.useCallback)(e=>{let t=Xr.current;if(Xr.current=[],t.length===0)return;let n=t.filter(e=>!OS.has(e));for(let e of t)n.includes(e)||kS(e);if(n.length===0)return;let{tabs:r}=J.current;if(!e&&r.length===1&&r[0].fresh){wi(r[0].id,n[0]),kS(n[0]);for(let e of n.slice(1))Q(e,!0,!1),kS(e);return}let i=n.map(e=>{let t=Q(e,!0,!1);return kS(e),t}).at(-1);i&&setTimeout(()=>c(i),0)},[Q,wi]),Oo=(0,V.useCallback)(()=>{ve().then(e=>{bt(e),vt(e.recentLimit);let t=vn(e.shortcuts);Pt(t),xn(yn(t,`openInNewTab`)),It(e=>e+1),Yr.current||(Yr.current=!0,Do(Eo(e)))},()=>{vt(10),Yr.current=!0,Do(!1)})},[Do,Eo]),ko=(0,V.useCallback)(()=>{Pe().then(gt,()=>gt([]))},[]),Ao=(0,V.useCallback)(()=>{fe().then(_e,()=>_e([]))},[]),jo=t.filter(e=>!e.hidden),Mo=jo.map(LS),Po=Math.max(jo.findIndex(e=>e.id===o),0),Fo=jo.map((e,t)=>e.pinned?t:-1).filter(e=>e>=0),Lo=m.map(e=>({id:e.id,name:e.name,color:e.color,collapsed:e.collapsed,tabs:jo.map((t,n)=>t.group===e.id?n:-1).filter(e=>e>=0)})).filter(e=>e.tabs.length>0),Ro=JSON.stringify([Mo,Po,Fo,Lo,C]);(0,V.useEffect)(()=>{if(!z)return;let e=(z.pinnedTabs?.length??0)>0||(z.tabGroups?.length??0)>0||(z.savedTabGroups?.length??0)>0;if(!z.restoreTabs&&!e&&Fo.length===0&&Lo.length===0&&C.length===0)return;let t=setTimeout(()=>void Oe(Mo,Po,Fo,Lo,C),700);return()=>clearTimeout(t)},[Ro,z?.restoreTabs]),(0,V.useEffect)(()=>{let{tabs:e,activeId:t}=J.current,n=e.find(e=>e.id===t);n&&n.fresh&&RS(n)===`files`&&X(n.id,zS(n),!0),To(),Oo(),Ao(),oe().then(xe,()=>xe(null))},[X,To,Oo,Ao]),(0,V.useEffect)(()=>{if(te().then(Ee,()=>Ee(null)),T.available)return Kt(`update.checked`,()=>{te().then(Ee,()=>Ee(null))})},[]),(0,V.useEffect)(()=>{if(!T.available)return;let t=Kt(`share.pair.request`,e=>{e.requestId&&e.code&&ae({requestId:e.requestId,deviceName:e.deviceName??``,code:e.code})}),n=Kt(`share.pair.code`,t=>{t.code&&ke(e(`pairing_code_code`,{code:t.code}))}),r=Kt(`share.pair.result`,t=>{t.ok===!1&&ke(t.error??e(`pairing_failed`))});return()=>{t(),n(),r()}},[e]),(0,V.useEffect)(()=>{let e=setInterval(Ao,3e4);return()=>clearInterval(e)},[Ao]),(0,V.useEffect)(()=>{K===`home`&&(ko(),Ao())},[K,G.id,ko,Ao]),(0,V.useEffect)(()=>{if(T.available)return Kt(`fs.archive.encrypted`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;Ce(t).then(e=>{Object.keys(e).length!==0&&(XS(ti.current,t,e),r(n=>n.some(e=>e.listing?.path===t)?n.map(n=>{if(n.listing?.path!==t)return n;let r=!1,i=n.listing.entries.map(t=>t.isEncrypted||e[t.name]!==!0?t:(r=!0,{...t,isEncrypted:!0}));return r?{...n,listing:{...n.listing,entries:i}}:n}):n))},()=>void 0)})},[]),(0,V.useEffect)(()=>{if(!T.available)return;let e=T.on(e=>{e.type===`app.resume`&&window.setTimeout(()=>T.send({type:`app.ready`}),200)});return T.send({type:`app.ready`}),e},[]),(0,V.useEffect)(()=>{if(T.available)return Kt(`app.navigate`,e=>{if(typeof e?.path!=`string`)return;let t=e.path,{tabs:n}=J.current,r=e.startup===!0;r&&OS.has(t)?kS(t):r&&!Yr.current?Xr.current.includes(t)||Xr.current.push(t):(r&&n.length===1&&n[0].fresh?wi(n[0].id,t):Hp(t)?wi(BS(J.current),t):Q(t,!0,!1),r&&kS(t))})},[wi,Q]),(0,V.useEffect)(()=>{if(T.available)return Kt(`fs.measure`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;Ge(t).then(({sizes:e,counts:n})=>{Object.keys(e).length>0&&(YS($r.current,t,e),r(n=>n.some(e=>e.listing?.path===t)?n.map(n=>n.listing?.path===t?{...n,listing:{...n.listing,folderSizes:{...n.listing.folderSizes,...e}}}:n):n)),Object.keys(n).length>0&&(YS(ei.current,t,n),r(e=>e.some(e=>e.listing?.path===t)?e.map(e=>e.listing?.path===t?{...e,listing:{...e.listing,counts:{...e.listing.counts,...n}}}:e):e))},()=>void 0)})},[]),(0,V.useEffect)(()=>{let e=e=>{if(Dn(e.target))return;if(e.key===`BrowserBack`){e.preventDefault(),La();return}if(e.key===`BrowserForward`){e.preventDefault(),Ra();return}if(e.key===`Escape`&&L.open){e.preventDefault(),Vr();return}let t=Cn(e);if(U(B,`closeTab`,t)&&(e.preventDefault(),Fi(BS(J.current))),U(B,`newTab`,t)&&(e.preventDefault(),Q()),U(B,`reopenTab`,t)&&(e.preventDefault(),Ii()),U(B,`goBack`,t)&&(e.preventDefault(),La()),U(B,`goForward`,t)&&(e.preventDefault(),Ra()),U(B,`goUp`,t)&&(e.preventDefault(),za()),U(B,`find`,t)&&(e.preventDefault(),K===`files`?Hr():Ur()),U(B,`location`,t)&&(e.preventDefault(),Bt(e=>e+1)),U(B,`home`,t)){e.preventDefault();let t=le.find(e=>e.kind===`home`)?.path;t&&ua(t)}U(B,`iconsView`,t)&&(e.preventDefault(),K===`files`&&_o({mode:`grid`})),U(B,`detailsView`,t)&&(e.preventDefault(),K===`files`&&_o({mode:`list`})),U(B,`nextTab`,t)&&(e.preventDefault(),da(1)),U(B,`previousTab`,t)&&(e.preventDefault(),da(-1)),U(B,`hidden`,t)&&(e.preventDefault(),pe().then(()=>{Ht(e=>e+1),Va()})),U(B,`undo`,t)&&(e.preventDefault(),mo(!0)),U(B,`redo`,t)&&(e.preventDefault(),mo(!1)),U(B,`statusCenter`,t)&&(e.preventDefault(),Hn(null),Bn(e=>!e)),U(B,`historyPanel`,t)&&(e.preventDefault(),Bn(!1),Hn(e=>e===`history`?null:`history`)),U(B,`sharePanel`,t)&&(e.preventDefault(),Bn(!1),Hn(e=>e===`share`?null:`share`)),U(B,`closedTabsPanel`,t)&&(e.preventDefault(),Bn(!1),Hn(e=>e===`closedTabs`?null:`closedTabs`)),U(B,`viewMenu`,t)&&(e.preventDefault(),K===`files`&&(Bn(!1),Hn(e=>e===`view`?null:`view`))),U(B,`fileTray`,t)&&(e.preventDefault(),lo()),U(B,`detailsPanel`,t)&&(e.preventDefault(),(K===`files`||K===`recycle`||K===`gallery`)&&Wt(e=>!e)),U(B,`overview`,t)&&(e.preventDefault(),Hn(null),Bn(!1),ji(`home`)),U(B,`recycleBin`,t)&&(e.preventDefault(),Hn(null),Bn(!1),ji(`recycle`)),U(B,`gallery`,t)&&(e.preventDefault(),Hn(null),Bn(!1),ji(`gallery`)),U(B,`settings`,t)&&(e.preventDefault(),Hn(null),Bn(!1),ji(`settings`)),U(B,`sidebar`,t)&&(e.preventDefault(),Ni()),U(B,`splitView`,t)?(e.preventDefault(),ma()):Object.keys(B).some(e=>e!==`openInNewTab`&&U(B,e,t))||K!==`files`||e.key.length!==1||e.key===` `||e.ctrlKey||e.altKey||e.metaKey||(e.preventDefault(),Kr(e.key))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[B,K,L.open,Fi,Ii,Q,La,Ra,za,Hr,Ur,Vr,Kr,_o,da,ua,le,Va,mo,ma,ji,Ni,lo]),(0,V.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),La()):(e.button===4||e.button===9)&&(e.preventDefault(),Ra())},t=e=>{(e.button===3||e.button===4||e.button===8||e.button===9)&&e.preventDefault()};return window.addEventListener(`mousedown`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`auxclick`,t),()=>{window.removeEventListener(`mousedown`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`auxclick`,t)}},[La,Ra]),(0,V.useEffect)(()=>{if(T.available)return Kt(`app.navigation`,e=>{switch(e?.direction){case`back`:La();break;case`forward`:Ra()}})},[La,Ra]);let zo=(0,V.useMemo)(()=>{let e=new Set;for(let n of t){if(RS(n)!==`files`)continue;let t=zS(n);if(t&&!Il(t)){if(y(t)){let n=GS(p(t));n&&e.add(n)}else e.add(t)}}return[...e]},[t]),Bo=zo.join(`\0`);(0,V.useEffect)(()=>{if(!T.available)return;let e=()=>T.send({type:`fs.watch`,payload:{paths:zo,owner:`app`}});e();let t=window.setInterval(e,15e3);return()=>window.clearInterval(t)},[Bo,o]);let Vo=RS(Sr)===`files`?zS(Sr):``;(0,V.useEffect)(()=>{T.available&&T.send({type:`fs.focus`,payload:{path:Vo||null}})},[Vo]);let Ho=(0,V.useCallback)(()=>{let{tabs:e,activeId:t}=J.current,n=e.find(e=>e.id===t);if(!n||RS(n)!==`files`||n.loading)return;let r=zS(n);r&&X(n.id,r,!0)},[X]),Uo=(0,V.useRef)(new Map),Wo=(0,V.useRef)(o);(0,V.useEffect)(()=>{if(Wo.current===o)return;Wo.current=o;let e=Date.now();e-(Uo.current.get(o)??0)<1e3||(Uo.current.set(o,e),Ho())},[o,Ho]),(0,V.useEffect)(()=>{if(!T.available)return;let e=()=>{document.visibilityState===`visible`&&Ho()};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[Ho]),(0,V.useEffect)(()=>{if(!T.available)return;let e=e=>{let{tabs:t,activeId:n}=J.current;for(let r of t){if(RS(r)!==`files`||r.loading||e&&r.id!==n)continue;let t=zS(r);t&&Il(t)&&X(r.id,t,!0)}},t=window.setInterval(()=>e(!0),5e3),n=window.setInterval(()=>e(!1),3e4);return()=>{window.clearInterval(t),window.clearInterval(n)}},[X]);let Go=(0,V.useCallback)((e,t)=>{let r=!0;for(let i of J.current.tabs){let a=i.listing;if(RS(i)!==`files`||!a||!n(a.path,e))continue;if(!t.every(e=>a.entries.some(t=>n(t.fullPath,e.path)))){r=!1;continue}let o=HS(i,Cr);Y(i.id,e=>{let r=e.listing;if(!r)return{};let a=[...r.entries],s=!1;for(let e of t){let t=a.findIndex(t=>n(t.fullPath,e.path));if(t<0)continue;let c=a[t],l=e.isDirectory?c.size:e.size;if(l===c.size&&c.modified===e.modified&&c.created===e.created&&c.isHidden===e.isHidden&&c.isSystem===e.isSystem)continue;let u={...c,size:l,modified:e.modified,created:e.created,isHidden:e.isHidden,isSystem:e.isSystem};a.splice(t,1),o.sort===`name`?a.splice(t,0,u):(a.splice(Rt(a,u,o),0,u),(r.total??0)>a.length&&si.current.add(i.id)),s=!0}return s?{listing:{...r,entries:a,signature:r.signature+1}}:{}})}return r},[Y,Cr]);(0,V.useEffect)(()=>{if(T.available)return Kt(`fs.changed`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;if(e.entries&&e.entries.length>0&&Go(t,e.entries))return;let r=J.current.tabs.filter(e=>RS(e)===`files`&&n(zS(e),t)),i=J.current.tabs.filter(e=>{let r=zS(e);return RS(e)===`files`&&r.length>0&&y(r)&&n(p(r),t)});if(r.length!==0||i.length!==0){De(t);for(let e of i){let r=J.current.tabs.find(t=>t.id===e.id),i=r?zS(r):``;r&&RS(r)===`files`&&!r.loading&&y(i)&&n(p(i),t)&&X(e.id,i,!0)}r.length!==0&&R(t,!0,Tr,0,void 0,void 0,!0).then(e=>{let t=t=>ri({...e,folderSizes:{...t?.folderSizes??{},...e.folderSizes},counts:{...t?.counts??{},...e.counts}}),i=(r,a)=>{window.setTimeout(()=>{let o=J.current.tabs.find(e=>e.id===r);o&&RS(o)===`files`&&n(zS(o),e.path)&&(o.loading?a>1&&i(r,a-1):Y(r,()=>({listing:t(o.listing??void 0)})))},300)};for(let a of r){let r=J.current.tabs.find(e=>e.id===a.id);r&&RS(r)===`files`&&n(zS(r),e.path)&&(r.loading?i(a.id,10):Y(a.id,()=>({listing:t(r.listing??void 0)})))}},()=>void 0)}})},[Tr,X,Y,Go,ri]);let Ko=G.index>0,qo=G.index<G.history.length-1,Jo=(e,t)=>{let r=HS(e,Cr),i=e.listing?.path??e.history[e.index]??``,a=y(i),o=a&&x(i);return(0,W.jsx)(Mu,{platform:be?.platform,busyPaths:In,confirmDelete:z?.confirmDelete??Ve().confirmDelete,cutPaths:ar,previewVideoAudio:z?.previewVideoAudio??Ve().previewVideoAudio,previewVideoAutoplay:z?.previewVideoAutoplay??Ve().previewVideoAutoplay,showDetails:!1,onPreviewInfo:t?Jt:Xt,onActivate:()=>en(t?`primary`:`secondary`),enableShortcuts:!yr||(t?$t===`primary`:$t===`secondary`),error:e.error,find:e.id===Sr.id?{...L,currentPath:Fr<0?null:Pr[Fr]}:void 0,selectMatchesToken:e.id===Sr.id?Ke:0,imageStripHeight:Ar,listing:e.listing,loading:e.loading,onImageStripHeight:bo,readOnly:a&&!o||Il(e.listing?.path??``),onOpen:(t,n)=>{n?Q(t):X(e.id,t)},onOpenFile:(t,n)=>{Il(t)?Ql(t).catch(e=>void ke(WS(e))):S(t)?z?.archiveHandler??Ve().archiveHandler?n?Q(t):X(e.id,t):M(t):y(t)?(async()=>{let e=await we(t,pt.current,qS(t));if(!e.path&&Te(e.error)){let n=p(t),r=$e(n);r&&Ye(n);let i=await Ie(n,!!r);i&&(Ze(n,i),e=await we(t,pt.current,i))}e.path?M(e.path):e.error&&ke(e.error)})():M(t)},onRefresh:()=>{let t=e.listing?.path;t&&Di(t)},onLoadMore:()=>void li(e.id),onLoadRest:()=>void Z(e.id),onEnsureComplete:()=>void di(e.id),onRename:Oi,onSelectionCountChange:t?Na:Pa,onSetTags:(t,n,r)=>So(e.id,t,n,r),selectionMenuRequest:t?An.primary:An.secondary,onSort:t=>Co(e.id,t),onPaste:so,onClipboardChanged:()=>void Xa(),onTransfer:uo,onAddToTray:e=>void Ua(e),onAddFavorite:e=>void Ga(e),onRemoveFavorite:e=>void Ka(e),favoritePaths:At,onExtractArchive:(e,t)=>void ns(e,t),onOpenAsArchive:e=>void as(e),onAddToStartMenu:(e,t,n)=>void is(e,t,n),openOnSingleClick:z?.openOnSingleClick??Ve().openOnSingleClick,pendingRename:Mn&&t===($t===`primary`)&&n(Mn.directory,e.listing?.path??``)?Mn.path:null,pendingRenameToken:Mn?.token??0,refreshToken:Vt,shortcuts:B,showCheckboxes:z?.showCheckboxes??Ve().showCheckboxes,showImages:kr,view:r})},Xo=L.open&&(0,W.jsx)(b_,{current:Fr,focusToken:Ue,matchCase:L.matchCase,mode:L.mode,onClose:Vr,onMatchCase:()=>ze(e=>({...e,matchCase:!e.matchCase})),onMode:()=>ze(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>qr(1),onPrevious:()=>qr(-1),onQuery:e=>ze(t=>({...t,query:e})),onRegex:()=>ze(e=>({...e,regex:!e.regex})),query:L.query,regex:L.regex,total:Pr.length,onSelectMatches:Pr.length>0?()=>Je(e=>e+1):void 0}),Zo=K===`files`&&y(_r),Qo=Zo&&x(_r),$o=Zo&&G.listing?.archiveEncrypted===!0,es=async(e,t,n=!1)=>{let r=p(e),i=await Qe(r,t,pt.current,qS(r),n);if(!i.ok&&Te(i.error)){let e=$e(r);e&&Ye(r);let a=await Ie(r,!!e);a&&(Ze(r,a),i=await Qe(r,t,pt.current,a,n))}return i.cancelled||i.ok?null:i.error??``},ts=async(e,t)=>{let r=GS(e);if(!r)return null;let i=t===`named`;if(t===`auto`){let t=n(e,_r)?G.listing?.entries??[]:(await R(e,!1,!1,pt.current,qS(e))).entries;i=!(t.length===1&&t[0].isDirectory)}let a=r.includes(`\\`)?`\\`:`/`;return i?`${r.replace(/[\\/]+$/,``)}${a}${KS(e)}`:r},ns=async(t,r)=>{let i=r.endsWith(`-delete`),a=i?r.slice(0,-7):r,o=t.map(p),s=[];if(a===`choose`){let e=GS(o[0]),t=e?await ao(e):null;if(!t)return;for(let e of o)s.push({archive:e,target:t})}else for(let e of o){let t=await ts(e,a);t&&s.push({archive:e,target:t})}let c=[];for(let{archive:e,target:t}of s){let n=await es(e,t,i);n!==null&&c.push(n.length>0&&s.length>1?`${v(e)}: ${n}`:n)}Le();for(let e of new Set([...s.map(e=>e.target),_r]))Di(e);if(c.length>0){ke(`${e(`could_not_extract_the_archive`)}\n${c.join(`
`)}`);return}let l=i&&y(_r)?s.find(e=>n(p(_r),e.archive)):void 0;if(l){let e=GS(l.archive)??_r;Y(G.id,t=>({history:t.history.map((n,r)=>r===t.index?e:n)})),X(G.id,e,!0)}},rs=async(e,t)=>{await ns([e],t)},is=async(t,n,r)=>{let i=await kt(t,n,r);i.ok?r&&!i.pinned&&ke(i.error??e(`the_shortcut_was_added_but_windows_did_not_pin_it`)):ke(i.error??e(`could_not_add_the_shortcut`))},as=async t=>{await Xe(t)?(a(t),X(G.id,t)):ke(e(`this_file_could_not_be_opened_as_an_archive`))},os=async e=>{Zo&&await rs(_r,e)},ss=async()=>{Zo&&await rs(_r,`choose`)},cs=(0,W.jsxs)(iC,{children:[(0,W.jsx)(aC,{"data-shortcut":Tn(B.goBack),disabled:!Ko,onClick:e=>{G.index>0&&Sn(e)?Q(G.history[G.index-1]):La()},onContextMenu:e=>{G.index<=0||(e.preventDefault(),hn({x:e.clientX,y:e.clientY,tab:G,direction:`back`}))},title:e(`back`),type:`button`,children:(0,W.jsx)(yi,{})}),(0,W.jsx)(aC,{"data-shortcut":Tn(B.goForward),disabled:!qo,onClick:e=>{G.index<G.history.length-1&&Sn(e)?Q(G.history[G.index+1]):Ra()},onContextMenu:e=>{G.index>=G.history.length-1||(e.preventDefault(),hn({x:e.clientX,y:e.clientY,tab:G,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,W.jsx)(bi,{})}),(0,W.jsx)(aC,{"data-shortcut":Tn(B.goUp),disabled:K!==`files`||!q,onClick:e=>{q&&(Sn(e)?Q(q):ua(q))},title:e(`up_one_level`),type:`button`,children:(0,W.jsx)(gi,{})}),(0,W.jsx)(D_,{focusToken:Lt,icon:jr,label:K===`files`?void 0:e(Lp[K]),onContextMenu:K===`files`?(e,t,n)=>_n({x:t,y:n,path:e}):void 0,onNavigate:ua,path:K===`files`?_r:gr}),K===`files`&&(!Zo||Qo)&&(0,W.jsx)(aC,{onClick:e=>ja(e,_r,()=>void X(G.id,_r,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,W.jsx)(vi,{})}),(0,W.jsx)(aC,{"data-shortcut":Tn(B.find),onClick:()=>K===`files`?Hr():Ur(),title:e(`search`),type:`button`,children:(0,W.jsx)(hi,{})}),En.primary>0&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(hS,{}),(0,W.jsx)(aC,{onClick:e=>Fa(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,W.jsx)(wa,{})})]}),(0,W.jsx)(`span`,{ref:Jn,style:{display:`contents`}}),Zo&&(0,W.jsxs)(oC,{children:[(0,W.jsx)(hS,{}),$o&&(0,W.jsxs)(sC,{title:e(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,W.jsx)(Ta,{size:12}),e(`encrypted`)]}),(0,W.jsx)(aC,{onClick:()=>void ss(),onContextMenu:e=>{e.preventDefault(),fn({x:e.clientX,y:e.clientY})},title:e(`extract_archive`),type:`button`,children:(0,W.jsx)(Vi,{})}),(0,W.jsx)(Io,{icon:(0,W.jsx)(pa,{size:15}),onChange:e=>{let t=Number(e);ft(t),pt.current=t,Zo&&X(G.id,_r,!0)},options:IS.map(t=>({...t,label:e(t.label)})),tooltip:`${e(`archive_encoding`)}: ${e(IS.find(e=>e.value===String(dt))?.label??`auto`)}`,value:String(dt)})]})]}),ls=et.open?{...et,index:ot}:null,us=t=>{let n=Hp(t);return n?e(Lp[n]):zl(t,Dr)??qn(Or,t,Gp(t)||e(`files`))};return(0,W.jsx)(Wn,{value:Or,children:(0,W.jsxs)(QS,{$rounded:je,children:[(0,W.jsx)(bm,{settings:z,theme:Et}),(0,W.jsx)(mx,{activeId:G.id,closedTabs:$n,groups:m.map(e=>({...e,count:jo.filter(t=>t.group===e.id).length})),selectedTabs:u,onClose:Fi,onGroupContextMenu:(e,t,n)=>O({x:t,y:n,group:e}),onNewTab:()=>Q(),onReorder:wo,onReorderGroup:ra,onReorderGroupToEnd:aa,onReorderToEnd:ia,savedGroups:C.map(e=>({name:e.name,color:e.color,count:e.tabs.length})),onRestoreSavedGroup:ea,onOpenHistory:e=>ji(`history`,e),onRestoreClosed:Li,onTabContextMenu:ca,onTabSelect:Bi,onToggleGroup:qi,onTransferToTab:uo,onSelect:c,onViewChange:_o,onColumns:vo,onShowImages:yo,showImages:kr,tasks:Pn,onClearTasks:fo,onCancelTask:po,activityOpen:zn,onActivityOpenChange:Bn,panel:Vn,onPanelChange:Hn,trayCount:cr.length+tr.length,trayVisible:or,onToggleTray:lo,split:yr,canSplit:K===`files`,onToggleSplit:ma,details:Ut,canDetails:K===`files`||K===`recycle`||K===`gallery`,onToggleDetails:()=>Wt(e=>!e),currentFolder:K===`files`&&!Il(_r)?_r:``,shortcuts:B,view:wr,tabs:t.filter(e=>!e.hidden).map(n=>{let r=RS(n),i=zS(n),a=n.splitWith?t.find(e=>e.id===n.splitWith):void 0,o=a?zS(a):``;return{id:n.id,kind:r,path:a?`${i}  |  ${o}`:i,place:r===`files`?Kn(Or,i):void 0,archive:r===`files`&&y(i),split:!!a,pinned:n.pinned,groupId:n.group,title:r===`files`?zl(i,Dr)??qn(Or,i,v(i)||e(`files`)):e(Lp[r]),partner:a?{title:zl(o,Dr)??qn(Or,o,v(o)||e(`files`)),place:Kn(Or,o)}:void 0}})}),(0,W.jsxs)($S,{children:[(0,W.jsx)(U_,{activeKind:K,asideRef:Un,currentPath:K===`files`?gr:``,drives:ge,historyVersion:jt,onNavigate:ua,onOpenView:ji,homePath:le.find(e=>e.kind===`home`)?.path??``,places:le,recent:ht,recentLimit:_t,version:Ft}),(0,W.jsxs)(nC,{ref:Ir,children:[(0,W.jsxs)(pC,{children:[(0,W.jsxs)(mC,{children:[K!==`files`&&cs,(0,W.jsx)(rC,{children:(0,W.jsxs)(V.Suspense,{fallback:null,children:[K!==`files`&&et.open&&(0,W.jsx)(b_,{current:ot,focusToken:rt,matchCase:et.matchCase,mode:et.mode,onClose:Wr,onMatchCase:()=>tt(e=>({...e,matchCase:!e.matchCase})),onMode:()=>tt(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Gr(1),onPrevious:()=>Gr(-1),onQuery:e=>tt(t=>({...t,query:e})),onRegex:()=>tt(e=>({...e,regex:!e.regex})),placeholder:e(`search`),query:et.query,regex:et.regex,total:lt,onSelectMatches:K===`gallery`||K===`recycle`?()=>Je(e=>e+1):void 0}),K===`files`?yr&&vr?(0,W.jsxs)(lC,{ref:ka,children:[(0,W.jsxs)(uC,{style:{flex:A},children:[(0,W.jsxs)(cC,{$active:$t===`primary`,onPointerDown:()=>en(`primary`),children:[(0,W.jsx)(aC,{"data-shortcut":Tn(B.goBack),disabled:!Ko,onClick:e=>{let t=G.index-1;t<0||(Sn(e)?Q(G.history[t]):Ti(G.id,G.history[t],t))},onContextMenu:e=>{G.index<=0||(e.preventDefault(),hn({x:e.clientX,y:e.clientY,tab:G,direction:`back`}))},title:e(`back`),type:`button`,children:(0,W.jsx)(yi,{})}),(0,W.jsx)(aC,{"data-shortcut":Tn(B.goForward),disabled:!qo,onClick:e=>{let t=G.index+1;t>=G.history.length||(Sn(e)?Q(G.history[t]):Ti(G.id,G.history[t],t))},onContextMenu:e=>{G.index>=G.history.length-1||(e.preventDefault(),hn({x:e.clientX,y:e.clientY,tab:G,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,W.jsx)(bi,{})}),(0,W.jsx)(aC,{"data-shortcut":Tn(B.goUp),disabled:!q,onClick:e=>{q&&(Sn(e)?Q(q):X(G.id,q))},title:e(`up_one_level`),type:`button`,children:(0,W.jsx)(gi,{})}),(0,W.jsx)(D_,{focusToken:$t===`primary`?Lt:void 0,onContextMenu:(e,t,n)=>_n({x:t,y:n,path:e}),onNavigate:(e,t)=>t?Q(e):void X(G.id,e),path:_r}),(0,W.jsx)(aC,{onClick:e=>ja(e,_r,()=>void X(G.id,_r,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,W.jsx)(vi,{})}),(0,W.jsx)(aC,{"data-shortcut":Tn(B.find),onClick:Hr,title:e(`search`),type:`button`,children:(0,W.jsx)(hi,{})}),En.primary>0&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(hS,{}),(0,W.jsx)(aC,{onClick:e=>Fa(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,W.jsx)(wa,{})})]})]}),Jo(G,!0),$t===`primary`&&Xo]}),(0,W.jsx)(dC,{onDoubleClick:()=>j(.5),onPointerDown:Aa,title:e(`drag_to_resize_double_click_to_reset`)}),(0,W.jsxs)(uC,{$enter:!0,style:{flex:1-A},children:[(0,W.jsxs)(cC,{$active:$t===`secondary`,onPointerDown:()=>en(`secondary`),children:[(0,W.jsx)(aC,{"data-shortcut":Tn(B.goBack),disabled:vr.index<=0,onClick:e=>{let t=vr.index-1;t<0||(Sn(e)?Q(vr.history[t]):Ti(vr.id,vr.history[t],t))},onContextMenu:e=>{vr.index<=0||(e.preventDefault(),hn({x:e.clientX,y:e.clientY,tab:vr,direction:`back`}))},title:e(`back`),type:`button`,children:(0,W.jsx)(yi,{})}),(0,W.jsx)(aC,{"data-shortcut":Tn(B.goForward),disabled:vr.index>=vr.history.length-1,onClick:e=>{let t=vr.index+1;t>=vr.history.length||(Sn(e)?Q(vr.history[t]):Ti(vr.id,vr.history[t],t))},onContextMenu:e=>{vr.index>=vr.history.length-1||(e.preventDefault(),hn({x:e.clientX,y:e.clientY,tab:vr,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,W.jsx)(bi,{})}),(0,W.jsx)(aC,{"data-shortcut":Tn(B.goUp),disabled:!xr,onClick:e=>{xr&&(Sn(e)?Q(xr):X(vr.id,xr))},title:e(`up_one_level`),type:`button`,children:(0,W.jsx)(gi,{})}),(0,W.jsx)(D_,{focusToken:$t===`secondary`?Lt:void 0,onContextMenu:(e,t,n)=>_n({x:t,y:n,path:e}),onNavigate:(e,t)=>t?Q(e):void X(vr.id,e),path:br}),(0,W.jsx)(aC,{onClick:e=>ja(e,br,()=>void X(vr.id,br,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,W.jsx)(vi,{})}),(0,W.jsx)(aC,{"data-shortcut":Tn(B.find),onClick:Hr,title:e(`search`),type:`button`,children:(0,W.jsx)(hi,{})}),En.secondary>0&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(hS,{}),(0,W.jsx)(aC,{onClick:e=>Fa(`secondary`,e),title:e(`selection_menu`),type:`button`,children:(0,W.jsx)(wa,{})})]})]}),Jo(vr,!1),$t===`secondary`&&Xo]})]}):(0,W.jsxs)(W.Fragment,{children:[cs,(0,W.jsxs)(fC,{children:[Jo(G,!0),Xo]})]}):K===`home`?(0,W.jsx)(SS,{platform:be?.platform,drives:ge,find:ls,historyVersion:jt,onSearchMatches:ut,homePath:le.find(e=>e.kind===`home`)?.path??``,onDrivesChanged:Ao,onHistoryChanged:()=>Mt(e=>e+1),onAddToTray:e=>void Ua(e),onAddFavorite:e=>void Ga(e),onRemoveFavorite:e=>void Ka(e),favoritePaths:At,onExtractArchive:(e,t)=>void ns(e,t),onOpenAsArchive:e=>void as(e),onAddToStartMenu:(e,t,n)=>void is(e,t,n),settingsVersion:Ft,theme:Et,onOpen:ua,onLayoutChanged:Oo,onPlacesChanged:de,onRecentCleared:ko,places:le,recent:ht,recentLimit:_t,visibilityVersion:Vt}):K===`settings`?(0,W.jsx)(CS,{appInfo:be,find:ls,focusSection:F,onSearchMatches:ut,onSettingsChanged:Oo}):K===`gallery`?(0,W.jsx)(wS,{platform:be?.platform,toolbarSlot:Gn,onStatusChange:Xn,confirmDelete:z?.confirmDelete??Ve().confirmDelete,find:ls,onSearchMatches:ut,openOnSingleClick:z?.openOnSingleClick??Ve().openOnSingleClick,onAddToTray:e=>void Ua(e),onAddFavorite:e=>void Ga(e),onRemoveFavorite:e=>void Ka(e),favoritePaths:At,onExtractArchive:(e,t)=>void ns(e,t),onOpenAsArchive:e=>void as(e),onAddToStartMenu:(e,t,n)=>void is(e,t,n),shortcuts:B,showCheckboxes:z?.showCheckboxes??Ve().showCheckboxes,selectMatchesToken:Ke,onPreviewChange:va,view:wr}):K===`history`?(0,W.jsx)(ES,{onOpen:(e,t)=>t?Q(e):ua(e),onStatusChange:Xn,toolbarSlot:Gn}):(0,W.jsx)(TS,{find:ls,toolbarSlot:Gn,onStatusChange:Xn,onOpenLocation:ua,onShowDetails:()=>Wt(!0),platform:be?.platform,selectMatchesToken:Ke,onPreviewChange:ya})]})},K)]}),(K===`files`||K===`gallery`||K===`recycle`)&&(0,W.jsx)(As,{emptyNote:e(`nothing_selected`),info:Sa,onWidth:ha,open:Ut,selectionNote:Ca,videoAudio:z?.previewVideoAudio??Ve().previewVideoAudio,videoAutoplay:z?.previewVideoAutoplay??Ve().previewVideoAutoplay,width:Gt})]}),(0,W.jsxs)(yC,{children:[(0,W.jsx)(`span`,{children:Da}),be?(0,W.jsxs)(hC,{children:[(0,W.jsx)(hp,{}),Oa&&(0,W.jsx)(Df,{git:Oa}),(0,W.jsxs)(`span`,{children:[`v`,be.version,` · `,be.platform]}),be.debug&&(0,W.jsx)(vC,{children:`debug`}),Se?.available&&(0,W.jsxs)(gC,{onClick:e=>{Ae(`updates`),ji(`settings`,Sn(e))},title:e(`version_version_is_available`,{version:Se.latest}),type:`button`,children:[(0,W.jsx)(_C,{}),e(`update_available`)]})]}):(0,W.jsxs)(hC,{children:[Oa&&(0,W.jsx)(Df,{git:Oa}),(0,W.jsx)(`span`,{children:e(`browser_preview`)})]})]})]})]}),(0,W.jsx)(gl,{clipboardItems:tr,clipboardMove:rr,currentDirectory:K===`files`?gr:``,items:cr,onAdd:e=>void Ua(e),onClear:qa,onClose:()=>sr(!1),onCopyToClipboard:e=>void Za(e),onPosition:co,onRemove:Wa,onTransfer:uo,position:pr,visible:or}),tn&&(0,W.jsx)(No,{creationOnly:!0,directory:tn.directory,menu:{x:tn.x,y:tn.y,paths:[],background:!0},onClose:()=>nn(null),onCreateFile:e=>void Ia(e),onCreateFolder:e=>void Ia(null,e),shortcuts:B}),gn&&(0,W.jsx)(No,{allowCompression:!0,directory:GS(gn.path)??gn.path,menu:{x:gn.x,y:gn.y,paths:[gn.path]},onAddToTray:e=>void Ua(e),onAddFavorite:e=>void Ga(e),onRemoveFavorite:e=>void Ka(e),favoritePaths:At,onExtractArchive:(e,t)=>void ns(e,t),onOpenAsArchive:e=>void as(e),onAddToStartMenu:(e,t,n)=>void is(e,t,n),onArchiveCreated:e=>{e&&Di(GS(gn.path)??gn.path)},onClose:()=>_n(null),onCompressTo:(e,t)=>wn({paths:e,name:t}),onCopy:(e,t)=>void Dt(e,t),onDelete:e=>void Tt(e,!1).then(()=>Di(GS(gn.path)??gn.path)),onOpen:(e,t)=>t?Q(e):void X(G.id,e),onOpenFile:e=>void M(e),onPaste:e=>void Nt(e).then(t=>{t.ok&&Di(e)}),onRefresh:()=>Di(gn.path),shortcuts:B,target:{path:gn.path,isDirectory:!0}}),bn&&(0,W.jsx)(Yo,{initialDirectory:GS(gn?.path??_r)??_r,initialName:bn.name,onCancel:()=>wn(null),onCompress:async e=>{let t=await wt(bn.paths,e);return t.cancelled?!0:(!t.ok&&t.error&&ke(t.error),t.ok)}}),pn&&(0,W.jsx)(xo,{items:[{label:us(pn.tab.history[pn.tab.index]??``),icon:(0,W.jsx)(Wp,{location:pn.tab.history[pn.tab.index]??``}),tooltip:pn.tab.history[pn.tab.index]??``,disabled:!0,onSelect:()=>void 0},...pn.tab.history.map((e,t)=>({path:e,index:t})).filter(({index:e})=>pn.direction===`back`?e<pn.tab.index:e>pn.tab.index).sort((e,t)=>pn.direction===`back`?t.index-e.index:e.index-t.index).slice(0,24).map(({path:e,index:t})=>({label:us(e),icon:(0,W.jsx)(Wp,{location:e}),tooltip:e,onSelect:()=>{let n=pn.tab;hn(null),Ti(n.id,e,t)}}))],onClose:()=>hn(null),x:pn.x,y:pn.y}),E&&`tab`in E&&(0,W.jsx)(xo,{items:sa(E.tab),onClose:()=>O(null),x:E.x,y:E.y}),E&&`group`in E&&(0,W.jsx)(xo,{items:la(E.group),onClose:()=>O(null),x:E.x,y:E.y}),k&&(0,W.jsx)(Um,{colors:k.kind===`new-group`?jS.map((t,n)=>({value:t,label:e(MS[n])})):void 0,confirmLabel:e(`ok`),initial:k.kind===`rename-group`?k.value:e(`group`),initialColor:k.kind===`new-group`?jS[m.length%jS.length]:void 0,onCancel:()=>ne(null),onConfirm:oa,title:k.kind===`rename-group`?e(`rename_group`):e(`new_group`)}),dn&&(0,W.jsx)(xo,{items:[{label:e(`extract_here`),onSelect:()=>void os(`here`)},{label:e(`extract_to_a_folder_named_after_the_archive`),onSelect:()=>void os(`named`)},{label:e(`auto_extract_to_the_current_folder`),onSelect:()=>void os(`auto`)},{label:e(`extract_here_and_delete`),separatorBefore:!0,onSelect:()=>void os(`here-delete`)},{label:e(`extract_to_a_folder_and_delete_archive`),onSelect:()=>void os(`named-delete`)},{label:e(`auto_extract_and_delete_archive`),onSelect:()=>void os(`auto-delete`)}],onClose:()=>fn(null),x:dn.x,y:dn.y}),ur&&(0,W.jsx)(Tm,{action:ur.prompt.action,delaySeconds:ur.prompt.delaySeconds,hits:ur.prompt.hits,onCancel:()=>{ur.resolve(!1),dr(null)},onConfirm:()=>{ur.resolve(!0),dr(null)},permanent:ur.prompt.permanent},ur.id),(0,W.jsx)($m,{}),(0,W.jsx)(u_,{}),(0,W.jsx)(l_,{}),Me&&(0,W.jsx)(uh,{request:Me}),Ne&&(0,W.jsx)(Fg,{conflicts:Ne.conflicts,move:Ne.move,defaultAction:z?.conflictDefaultAction??Ve().conflictDefaultAction,remember:z?.conflictRememberChoice??Ve().conflictRememberChoice,onResolve:e=>{Ne.resolve(e),Re(null)}}),re&&(0,W.jsx)(Qx,{code:re.code,deviceName:re.deviceName,onAccept:()=>{Jl(re.requestId,!0),ae(null)},onReject:()=>{Jl(re.requestId,!1),ae(null)}}),(0,W.jsx)(Ux,{}),(0,W.jsx)(ee,{})]})})}var QS=C.div`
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
`,$S=C.div`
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
`,eC=C.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--text-muted);
`,tC=C.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
    background: transparent;
`,nC=C.main`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    margin-left: 56px;
`,rC=C.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    ${Ne}
`,iC=C.header`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,aC=mS,oC=C.div`
    display: flex;
    align-items: center;
    gap: 7px;
    margin-left: auto;
`,sC=C.span`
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
`,cC=C.div`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.07)`:`rgba(var(--bg-rgb), 0.58)`};
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    transition: background 140ms ease;
`,lC=C.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,uC=C.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
    ${({$enter:e})=>e?L:``}
`,dC=C.div`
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
`,fC=C.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,pC=C.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,mC=C.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,hC=C.span`
    display: inline-flex;
    align-items: center;
    gap: 10px;
`,gC=C.button`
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
`,_C=C.span`
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.22);
`,vC=C.span`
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
`,yC=C.footer`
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
`;async function bC(){return T.available?await T.request(`picker.request`,void 0,5e3):null}document.documentElement.dataset.theme=ae()?`dark`:`light`;var xC=typeof CSS<`u`&&(CSS.supports(`backdrop-filter`,`blur(1px)`)||CSS.supports(`-webkit-backdrop-filter`,`blur(1px)`));document.documentElement.classList.toggle(`backdrop-blur`,xC),window.addEventListener(`pagehide`,$a);var SC=document.getElementById(`root`),CC=new URLSearchParams(window.location.search).get(`picker`),wC=CC===`folder`||CC===`file`||CC===`save`?(0,V.lazy)(()=>xS(()=>import(`./PickerWindow-D8cKJ2VM.js`).then(e=>({default:e.PickerWindow})),__vite__mapDeps([11,1,2,3,4,6,8,0,5]))):null,TC=wC===null?Promise.resolve(null):bC().catch(()=>null);if(SC){let e=e=>{Ya(),(0,Pt.createRoot)(SC).render((0,W.jsx)(V.StrictMode,{children:(0,W.jsx)(k,{children:wC===null?(0,W.jsx)(ZS,{}):(0,W.jsx)(V.Suspense,{fallback:null,children:(0,W.jsx)(wC,{defaultExtension:e?.defaultExtension??``,extensions:e?.extensions??[],types:e?.types??``,typeIndex:e?.typeIndex??0,initial:e?.initial??``,initialName:e?.initialName??``,lastExtension:e?.lastExtension??``,mode:CC===`folder`?`folder`:`file`,multiple:e?.multiple??!1,save:CC===`save`})})})}))};Promise.all([be().catch(()=>null),TC]).then(([t,n])=>{t!==null&&(pn(t.shortcuts),l(t.timeFormat,t.timeFormatPattern)),e(n)})}export{Io as $,Gn as $t,yu as A,ka as At,tu as B,ta as Bt,Wp as C,Ni as Ct,Su as D,Si as Dt,Mu as E,Wi as Et,eu as F,wa as Ft,sl as G,hi as Gt,su as H,xa as Ht,ru as I,Xi as It,bc as J,Da as Jt,Yc as K,da as Kt,ql as L,fa as Lt,$l as M,Ma as Mt,ou as N,wi as Nt,fu as O,pa as Ot,Gl as P,Ta as Pt,ac as Q,Kn as Qt,Kl as R,Ea as Rt,$p as S,ja as St,Hp as T,fi as Tt,Yl as U,vi as Ut,iu as V,Ci as Vt,Rl as W,_i as Wt,ec as X,Aa as Xt,cc as Y,Ai as Yt,sc as Z,zi as Zt,nm as _,Yt as _n,_a as _t,Zx as a,mn as an,no as at,om as b,Jt as bn,ea as bt,U_ as c,hn as cn,Fi as ct,l_ as d,Sn as dn,bi as dt,On as en,No as et,Fg as f,Zt as fn,gi as ft,ym as g,Xt as gn,Ei as gt,Tm as h,tn as hn,xi as ht,Jx as i,Cn as in,ao as it,nu as j,Oa as jt,_u as k,Ti as kt,D_ as l,gn as ln,Vi as lt,$m as m,Qt as mn,ji as mt,mS as n,Ln as nn,bo as nt,Zb as o,wn as on,ro as ot,oh as p,qt as pn,la as pt,kc as q,ba as qt,hS as r,An as rn,oo as rt,Yb as s,vn as sn,Ia as st,xS as t,kn as tn,xo as tt,b_ as u,_n as un,yi as ut,tm as v,$t as vn,Mi as vt,Kp as w,pi as wt,sm as x,Kt as xn,mi as xt,rm as y,nn as yn,Gi as yt,au as z,Zi as zt};