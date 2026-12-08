const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/OverviewView-fBf7dGz8.js","assets/dist-CYaT4qoF.js","assets/ConfirmDialog-Dh7L_SSM.js","assets/theme-DZeTjFF1.js","assets/theme--y6MTsAR.css","assets/textSearch-CaooDU2v.js","assets/operations-BnRDXXoh.js","assets/SettingsView-IBOeBYqX.js","assets/GalleryView-D4KfiFY9.js","assets/RecycleView-CFo_XfAG.js","assets/HistoryView-D-v2d6K6.js","assets/PickerWindow-CUyiKzSJ.js"])))=>i.map(i=>d[i]);
import{C as e,D as t,E as n,O as r,S as i,T as a,_ as o,a as s,b as c,c as l,f as u,h as d,k as f,l as p,m,p as h,r as g,s as _,u as v,v as y,w as b,x,y as S}from"./theme-DZeTjFF1.js";import{A as C,C as w,E as T,P as E,S as D,_ as O,b as k,g as ee,i as te,j as ne,k as re,m as ie,p as ae,r as oe,u as A,v as se,y as j}from"./dist-CYaT4qoF.js";import{A as ce,C as le,Ct as ue,D as de,E as fe,G as pe,H as me,I as he,K as ge,N as M,P as _e,Q as ve,R as N,T as ye,V as P,Z as be,_t as xe,a as Se,at as Ce,b as we,bt as Te,c as Ee,d as F,dt as I,et as De,f as Oe,ft as ke,g as Ae,gt as je,ht as Me,i as Ne,j as Pe,k as Fe,l as Ie,lt as Le,mt as Re,n as L,o as ze,pt as Be,q as Ve,r as He,rt as Ue,s as We,st as Ge,t as Ke,tt as R,u as qe,vt as Je,w as Ye,x as Xe,xt as Ze,y as Qe,yt as $e}from"./ConfirmDialog-Dh7L_SSM.js";import{A as et,C as tt,D as nt,E as rt,F as it,I as at,M as ot,N as st,O as ct,P as lt,S as ut,T as dt,_ as ft,a as pt,b as mt,c as ht,d as gt,f as _t,g as vt,h as yt,i as z,j as bt,k as xt,l as St,m as Ct,n as wt,o as Tt,p as Et,r as Dt,s as Ot,t as kt,u as At,v as jt,w as Mt,x as B,y as Nt}from"./operations-BnRDXXoh.js";var V=E(ne(),1),Pt=r();function Ft(e){let t=e.name.lastIndexOf(`.`);return t<0?``:e.name.slice(t)}function It(e,t){let n=e.toLowerCase(),r=t.toLowerCase();return n<r?-1:+(n>r)}function Lt(e,t,n,r){if(e.isDirectory!==t.isDirectory)return e.isDirectory?-1:1;let i=n===`size`?e.size-t.size:n===`modified`?e.modified-t.modified:n===`created`?e.created-t.created:n===`type`?It(Ft(e),Ft(t)):It(e.name,t.name);return i===0&&n!==`name`&&(i=It(e.name,t.name)),r?-i:i}function Rt(e,t,n){let r=0,i=e.length;for(;r<i;){let a=r+i>>1;Lt(e[a],t,n.sort,n.sortDescending)<0?r=a+1:i=a}return r}function zt(e,t){return[...e].sort((e,n)=>Lt(e,n,t.sort,t.sortDescending))}var Bt=new Map,Vt=new Map,Ht=new Set,Ut=new Set,H=new Map;async function Wt(e){if(T.available){if(Ht.has(e))Ut.add(e);else{Ht.add(e);try{let t=Vt.get(e)??0,n=await T.request(`app.ping.pending`,{type:e,since:t});Vt.set(e,n.version??t);for(let t of n.items??[]){let n;try{n=JSON.parse(t.json)}catch{continue}for(let t of[...Bt.get(e)??[]])try{t(n)}catch{}}}catch{}finally{Ht.delete(e),Ut.delete(e)&&Wt(e)}}}}function Gt(e,t){let n=Bt.get(e);n||(n=new Set,Bt.set(e,n));let r=e=>t(e);return n.add(r),!H.has(e)&&T.available&&H.set(e,T.on(t=>{t.type===e&&Wt(e)})),n.size===1&&Wt(e),()=>{n.delete(r),n.size>0||(Bt.delete(e),H.get(e)?.(),H.delete(e))}}var Kt={managed:0,private:0,workingSet:0,available:0};async function qt(){return T.available?await T.request(`app.memory`):Kt}async function Jt(){return T.available?await T.request(`app.memory.trim`):Kt}async function Yt(){return T.available?(await T.request(`app.memory.webview`)).ok===!0:!1}async function Xt(){T.available&&await T.request(`app.openCrashDumps`)}var Zt={registered:!1,pathMatches:!1,registeredPath:null};async function Qt(){return T.available?await T.request(`app.scheme`):Zt}async function $t(e){return T.available?await T.request(`app.scheme.set`,{enabled:e}):Zt}var en={supported:!1,mode:`none`,active:!1,error:null};async function tn(){return T.available?await T.request(`app.startup`):en}async function nn(e){return T.available?await T.request(`app.startup.set`,{mode:e}):en}async function rn(){return T.available?(await T.request(`app.tasks`)).tasks:[]}async function an(){T.available&&await T.request(`app.tasks.clear`)}async function on(e){return T.available?(await T.request(`app.tasks.cancel`,{id:e})).ok:!1}async function sn(e,t){return T.available?(await T.request(`app.tasks.start`,{kind:e,label:t})).id??null:null}async function cn(e,t=null){T.available&&e&&await T.request(`app.tasks.finish`,{id:e,failed:t!==null,error:t})}async function ln(){if(!T.available)return{};let e=await T.request(`fs.busy`),t={};for(let n of e.entries??[])t[i(n.path)]=n.kind;return t}function un(e,t){let n=i(t);for(;n.length>0;){let t=e[n];if(t)return t;let r=n.lastIndexOf(`\\`);if(r<=0)return null;n=n.slice(0,r)}return null}var dn={};function fn(e){let t={};for(let[n,r]of Object.entries(e??{}))t[n]=mn(r);dn=t,yn=vn(dn,`openInNewTab`)}function pn(){return{...dn}}function mn(e){return(e??``).split(`|`).map(e=>e.trim()).filter(Boolean)}function hn(e){return e.join(`|`)}function gn(e){let t={};for(let[n,r]of Object.entries(e))t[n]=hn(r);return t}function _n(e){let t={...dn};for(let[n,r]of Object.entries(e??{}))n in t&&(t[n]=mn(r));return t}function U(e,t,n){return e[t]?.includes(n)??!1}function vn(e,t){return e[t]?.[0]??``}var yn=``;function bn(e){yn=e.trim()}function xn(e){let t=yn.split(`+`).filter(Boolean);return t.length!==0&&t.every(t=>t===`ctrl`?e.ctrlKey:t===`alt`?e.altKey:t===`shift`&&e.shiftKey)}function Sn(e){let t=[];e.ctrlKey&&t.push(`ctrl`),e.altKey&&t.push(`alt`),e.shiftKey&&t.push(`shift`),e.metaKey&&t.push(`meta`);let n=e.key.toLowerCase();return n!==`control`&&n!==`alt`&&n!==`shift`&&n!==`meta`&&t.push(n===` `?`space`:n),t.join(`+`)}function Cn(e){return e.split(`+`).filter(Boolean).map(e=>wn[e]??(e.length===1?e.toUpperCase():e.charAt(0).toUpperCase()+e.slice(1))).join(` + `)}function W(e){return(e??[]).filter(Boolean).map(Cn).join(` / `)}var wn={arrowleft:`←`,arrowright:`→`,arrowup:`↑`,arrowdown:`↓`,backspace:`Backspace`,delete:`delete`,enter:`Enter`,escape:`Esc`,space:`Space`,tab:`Tab`};function Tn(e){return e instanceof HTMLElement?e.isContentEditable||[`INPUT`,`TEXTAREA`,`SELECT`].includes(e.tagName):!1}var En={open:!1,query:``,mode:`dim`,matchCase:!1,regex:!1},Dn={query:``,mode:`dim`,matchCase:!1,regex:!1,currentPath:null};function On(e,t){if(t.query.length===0)return[];if(!t.regex){let n=t.matchCase?e:e.toLowerCase(),r=jn(t),i=[],a=0;for(;;){let e=n.indexOf(r,a);if(e<0)break;i.push([e,e+r.length]),a=e+Math.max(r.length,1)}return i.length>0?i:null}let n=Pn(t);if(n===null)return null;let r=[];for(let t of e.matchAll(n))t[0].length!==0&&t.index!==void 0&&r.push([t.index,t.index+t[0].length]);return r.length>0?r:null}var kn=`\0`,An=``;function jn(e){return e.query!==kn&&(kn=e.query,An=e.query.toLowerCase()),An}var Mn=`\0`,Nn=null;function Pn(e){let t=`${e.matchCase?`1`:`0`}\0${e.query}`;if(t===Mn)return Nn;Mn=t;try{Nn=new RegExp(e.query,e.matchCase?`g`:`gi`)}catch{Nn=null}return Nn}function Fn(e,t){return On(e,t)!==null}var In=[{kind:`image`,label:`images`},{kind:`video`,label:`videos`},{kind:`document`,label:`documents`},{kind:`audio`,label:`audio`},{kind:`design`,label:`design_files`}],Ln={image:new Set([`.jpg`,`.jpeg`,`.png`,`.gif`,`.webp`,`.bmp`,`.avif`,`.heic`,`.heif`,`.tif`,`.tiff`,`.svg`,`.ico`,`.tga`,`.dds`,`.hdr`,`.exr`,`.pcx`,`.dib`,`.jxl`,`.jpe`,`.jfif`,`.apng`]),video:new Set([`.mp4`,`.m4v`,`.mov`,`.wmv`,`.avi`,`.mkv`,`.webm`,`.mpg`,`.mpeg`,`.3gp`,`.3g2`,`.ts`,`.m2ts`,`.mts`,`.flv`,`.ogv`,`.asf`,`.vob`,`.rm`,`.rmvb`]),document:new Set([`.pdf`,`.xps`,`.oxps`,`.doc`,`.docx`,`.xls`,`.xlsx`,`.ppt`,`.pptx`,`.odt`,`.ods`,`.odp`]),audio:new Set([`.mp3`,`.m4a`,`.aac`,`.flac`,`.wav`,`.ogg`,`.oga`,`.opus`,`.wma`]),design:new Set([`.psd`,`.psb`,`.ai`,`.eps`])};function Rn(e){let t=Bn(e);for(let{kind:e}of In)if(Ln[e].has(t))return e;return null}function zn(e){return Rn(e)!==null}function Bn(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t).toLowerCase():``}var Vn=(0,V.createContext)({places:{},useIcons:!1}),Hn=Vn.Provider;function Un(){return(0,V.useContext)(Vn)}function Wn(e,t){return e.places[i(t)]}function Gn(e,t,n){return Wn(e,t)?.name||n}var G=w(),Kn=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M3 10.5 12 3l9 7.5`}),(0,G.jsx)(`path`,{d:`M5.5 9.5V21h13V9.5`}),(0,G.jsx)(`path`,{d:`M9.5 21v-6h5v6`})]}),qn=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,G.jsx)(`path`,{d:`M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2.5h7.5A2.5 2.5 0 0 1 21 10v7.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z`})}),Jn=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M6 3h8l4 4v14H6z`}),(0,G.jsx)(`path`,{d:`M14 3v4h4`})]}),Yn=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{height:7,rx:2,width:18,x:3,y:5}),(0,G.jsx)(`rect`,{height:7,rx:2,width:18,x:3,y:12}),(0,G.jsx)(`path`,{d:`M7 8.5h.01M7 15.5h.01`})]}),Xn=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`circle`,{cx:11,cy:11,r:7}),(0,G.jsx)(`path`,{d:`m20 20-3.5-3.5`})]}),Zn=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M12 19V5`}),(0,G.jsx)(`path`,{d:`m5 12 7-7 7 7`})]}),Qn=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M20 11a8 8 0 1 0-2.3 5.7`}),(0,G.jsx)(`path`,{d:`M20 4v7h-7`})]}),$n=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M12 5v14`}),(0,G.jsx)(`path`,{d:`M5 12h14`})]}),er=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M19 12H5`}),(0,G.jsx)(`path`,{d:`m12 19-7-7 7-7`})]}),tr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M5 12h14`}),(0,G.jsx)(`path`,{d:`m12 5 7 7-7 7`})]}),nr=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`currentColor`,...e,children:(0,G.jsx)(`path`,{d:`M9.2 4.6 19.8 12 9.2 19.4z`})}),rr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`circle`,{cx:12,cy:12,r:3.2}),(0,G.jsx)(`path`,{d:`M19.5 13.6a7.6 7.6 0 0 0 0-3.2l1.7-1.3-1.9-3.3-2 .8a7.6 7.6 0 0 0-2.8-1.6L14.2 3h-3.8l-.3 2a7.6 7.6 0 0 0-2.8 1.6l-2-.8-1.9 3.3 1.7 1.3a7.6 7.6 0 0 0 0 3.2l-1.7 1.3 1.9 3.3 2-.8a7.6 7.6 0 0 0 2.8 1.6l.3 2h3.8l.3-2a7.6 7.6 0 0 0 2.8-1.6l2 .8 1.9-3.3z`})]}),ir=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M9 3h6l-1 6 3 3H7l3-3z`}),(0,G.jsx)(`path`,{d:`M12 12v8`})]}),ar=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M8.5 6h11M8.5 12h11M8.5 18h11`}),(0,G.jsx)(`path`,{d:`M4 6h.01M4 12h.01M4 18h.01`})]}),or=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{x:3.5,y:3.5,width:7,height:7,rx:1.5}),(0,G.jsx)(`rect`,{x:13.5,y:3.5,width:7,height:7,rx:1.5}),(0,G.jsx)(`rect`,{x:3.5,y:13.5,width:7,height:7,rx:1.5}),(0,G.jsx)(`rect`,{x:13.5,y:13.5,width:7,height:7,rx:1.5})]}),sr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`circle`,{cx:12,cy:12,r:8.5}),(0,G.jsx)(`path`,{d:`M12 7.6V12l3.1 2`})]}),cr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{x:3.2,y:5,width:17.6,height:14,rx:2.4}),(0,G.jsx)(`path`,{d:`M8.4 9.8h5a3.1 3.1 0 0 1 0 6.2H8.2`}),(0,G.jsx)(`path`,{d:`M10.4 7.5 7.8 9.8l2.6 2.3`})]}),lr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M8 4h10.2A1.8 1.8 0 0 1 20 5.8v7.4`}),(0,G.jsx)(`rect`,{x:4,y:8.4,width:12.4,height:11.4,rx:2}),(0,G.jsx)(`path`,{d:`M8 12.2h4.4`})]}),ur=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,G.jsx)(`path`,{d:`M3 12h3.8l2.3-5.5 3.8 11 2.3-5.5H21`})}),dr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M4 7h16`}),(0,G.jsx)(`path`,{d:`M9 7V4.5h6V7`}),(0,G.jsx)(`path`,{d:`M6.5 7l1 13h9l1-13`}),(0,G.jsx)(`path`,{d:`M10 11v6M14 11v6`})]}),fr=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,G.jsx)(`path`,{d:`m5 12.5 4.5 4.5L19 6.5`})}),K=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,G.jsx)(`path`,{d:`m6 6 12 12M18 6 6 18`})}),q=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 128 128`,...e,children:[(0,G.jsxs)(`defs`,{children:[(0,G.jsxs)(`linearGradient`,{id:`yafm-icon-bg`,x1:0,x2:1,y1:0,y2:1,children:[(0,G.jsx)(`stop`,{offset:0,stopColor:`#4a7bf7`}),(0,G.jsx)(`stop`,{offset:1,stopColor:`#8b5cf6`})]}),(0,G.jsxs)(`linearGradient`,{id:`yafm-icon-line`,x1:0,x2:1,y1:0,y2:0,children:[(0,G.jsx)(`stop`,{offset:0,stopColor:`#6366f1`}),(0,G.jsx)(`stop`,{offset:1,stopColor:`#8b5cf6`})]})]}),(0,G.jsx)(`rect`,{fill:`url(#yafm-icon-bg)`,height:128,rx:30,width:128}),(0,G.jsx)(`path`,{d:`M34 46a9 9 0 0 1 9-9h18a9 9 0 0 1 9 9v6H34z`,fill:`#dbeafe`,opacity:.9}),(0,G.jsx)(`rect`,{fill:`#f8fafc`,height:44,rx:12,width:68,x:30,y:52}),(0,G.jsx)(`rect`,{fill:`url(#yafm-icon-line)`,height:7,rx:3.5,width:32,x:43,y:70})]}),J=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M6 3h9l4 4v14H6z`}),(0,G.jsx)(`path`,{d:`M15 3v4h4`}),(0,G.jsx)(`path`,{d:`M9 12h7M9 15h7M9 18h4`})]}),pr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`m8 8-4 4 4 4`}),(0,G.jsx)(`path`,{d:`m16 8 4 4-4 4`}),(0,G.jsx)(`path`,{d:`m13 5-2 14`})]}),mr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{height:16,rx:2.5,width:18,x:3,y:4}),(0,G.jsx)(`circle`,{cx:8.5,cy:9.5,r:1.4}),(0,G.jsx)(`path`,{d:`m4 17 5-5 4 4 3-3 4 4`})]}),hr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{height:14,rx:2.5,width:14,x:3,y:5}),(0,G.jsx)(`path`,{d:`m17 10 4-2.5v9L17 14z`})]}),gr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M9 17V6l10-2v10`}),(0,G.jsx)(`circle`,{cx:6.5,cy:17.5,r:2.5}),(0,G.jsx)(`circle`,{cx:16.5,cy:15.5,r:2.5})]}),_r=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{height:16,rx:2.5,width:16,x:4,y:4}),(0,G.jsx)(`path`,{d:`M12 4v3M12 10v2M12 15v2`})]}),vr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M6 3h9l4 4v14H6z`}),(0,G.jsx)(`path`,{d:`M15 3v4h4`}),(0,G.jsx)(`path`,{d:`M9 17v-5h1.5a1.5 1.5 0 0 1 0 3H9`})]}),yr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{height:16,rx:3,width:16,x:4,y:4}),(0,G.jsx)(`path`,{d:`m9 9 3 3-3 3M14 15h3`})]}),br=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M6 20 12 4l6 16`}),(0,G.jsx)(`path`,{d:`M8.5 14h7`})]}),xr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`ellipse`,{cx:12,cy:6.5,rx:7,ry:2.8}),(0,G.jsx)(`path`,{d:`M5 6.5v5c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8v-5`}),(0,G.jsx)(`path`,{d:`M5 11.5v5c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8v-5`})]}),Sr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M6 3h8l4 4v14H6z`}),(0,G.jsx)(`path`,{d:`M9 12h6M9 15h6`})]}),Cr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{height:16,rx:2.5,width:16,x:4,y:4}),(0,G.jsx)(`path`,{d:`M4 9h16M4 15h16M10 4v16`})]}),wr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{height:11,rx:2,width:16,x:4,y:4}),(0,G.jsx)(`path`,{d:`M12 15v4M8.5 21l3.5-3 3.5 3`})]}),Tr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M6 3h9l4 4v14H6z`}),(0,G.jsx)(`path`,{d:`M15 3v4h4`}),(0,G.jsx)(`path`,{d:`M9 12h6M9 15h6M9 18h3`})]}),Er=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{height:7,rx:1.6,width:7,x:3.5,y:3.5}),(0,G.jsx)(`rect`,{height:7,rx:1.6,width:7,x:13.5,y:3.5}),(0,G.jsx)(`rect`,{height:7,rx:1.6,width:7,x:3.5,y:13.5}),(0,G.jsx)(`rect`,{height:7,rx:1.6,width:7,x:13.5,y:13.5})]}),Dr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M4 20h4L20 8l-4-4L4 16z`}),(0,G.jsx)(`path`,{d:`m14 6 4 4`})]}),Or=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{x:3.5,y:4,width:17,height:11.5,rx:2}),(0,G.jsx)(`path`,{d:`M8.5 20h7M12 15.5V20`})]}),kr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2.5h7.5A2.5 2.5 0 0 1 21 10v7.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z`}),(0,G.jsx)(`path`,{d:`M8 12.5h8M8 15.5h5`})]}),Ar=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M12 4v10`}),(0,G.jsx)(`path`,{d:`m8 10.5 4 4 4-4`}),(0,G.jsx)(`path`,{d:`M4.5 19.5h15`})]}),jr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{height:16,rx:2.5,width:18,x:3,y:4}),(0,G.jsx)(`circle`,{cx:8.5,cy:9.5,r:1.4}),(0,G.jsx)(`path`,{d:`m4 17 5-5 4 4 3-3 4 4`})]}),Mr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M9 17V6l10-2v10`}),(0,G.jsx)(`circle`,{cx:6.5,cy:17.5,r:2.5}),(0,G.jsx)(`circle`,{cx:16.5,cy:15.5,r:2.5})]}),Nr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{height:14,rx:2.5,width:14,x:3,y:5}),(0,G.jsx)(`path`,{d:`m17 10 4-2.5v9L17 14z`})]}),Pr=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,G.jsx)(`path`,{d:`m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z`})}),Fr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M4 5.5c2.5-1.1 5.2-.9 8 1v14c-2.8-1.9-5.5-2.1-8-1z`}),(0,G.jsx)(`path`,{d:`M20 5.5c-2.5-1.1-5.2-.9-8 1v14c2.8-1.9 5.5-2.1 8-1z`})]}),Ir=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{x:3.5,y:7.5,width:17,height:12,rx:2}),(0,G.jsx)(`path`,{d:`M9 7.5V5.8C9 4.8 9.8 4 10.8 4h2.4c1 0 1.8.8 1.8 1.8v1.7`}),(0,G.jsx)(`path`,{d:`M3.5 12.5c2.6 1.2 5.4 1.8 8.5 1.8s5.9-.6 8.5-1.8`})]}),Lr=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,G.jsx)(`path`,{d:`M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z`})}),Rr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M7.5 8h9A4.5 4.5 0 0 1 21 12.5v.6a3.4 3.4 0 0 1-5.9 2.3L13.6 14h-3.2l-1.5 1.4A3.4 3.4 0 0 1 3 13.1v-.6A4.5 4.5 0 0 1 7.5 8z`}),(0,G.jsx)(`path`,{d:`M7.5 10.8v2.4M6.3 12h2.4`}),(0,G.jsx)(`circle`,{cx:16,cy:11.4,r:.7,fill:`currentColor`,stroke:`none`}),(0,G.jsx)(`circle`,{cx:17.6,cy:13,r:.7,fill:`currentColor`,stroke:`none`})]}),zr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M4 8.5A1.5 1.5 0 0 1 5.5 7h2.1l1.2-2h6.4l1.2 2h2.1A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z`}),(0,G.jsx)(`circle`,{cx:12,cy:12.8,r:3.2})]}),Br=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{x:3.5,y:4.5,width:17,height:15,rx:2}),(0,G.jsx)(`path`,{d:`m7.2 9.8 2.6 2.4-2.6 2.4M12.8 15h4`})]}),Vr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{x:4,y:4,width:16,height:6.4,rx:1.4}),(0,G.jsx)(`rect`,{x:4,y:13.6,width:16,height:6.4,rx:1.4}),(0,G.jsx)(`path`,{d:`M7.6 7.2h.01M7.6 16.8h.01`})]}),Hr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`m12 3 8 4.3v9.4L12 21l-8-4.3V7.3z`}),(0,G.jsx)(`path`,{d:`m4 7.3 8 4.4 8-4.4M12 11.7V21`})]}),Ur=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`circle`,{cx:12,cy:12,r:8.5}),(0,G.jsx)(`path`,{d:`M3.5 12h17`}),(0,G.jsx)(`path`,{d:`M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.2-3.6-8.5S9.6 5.9 12 3.5z`})]}),Wr=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,G.jsx)(`path`,{d:`M12 20.3S4 15.6 4 10.6a4.3 4.3 0 0 1 8-2.2 4.3 4.3 0 0 1 8 2.2c0 5-8 9.7-8 9.7z`})}),Gr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z`}),(0,G.jsx)(`path`,{d:`M8.5 10.5h7`})]}),Y=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,...e,children:[(0,G.jsx)(`rect`,{x:2.5,y:4.5,width:19,height:15,rx:2.5,fill:`none`,stroke:`currentColor`,strokeWidth:1.6}),(0,G.jsx)(`text`,{x:12,y:15.6,textAnchor:`middle`,fontFamily:`Segoe UI, Arial, sans-serif`,fontSize:8.5,fontWeight:700,fill:`currentColor`,stroke:`none`,children:`Aa
    `})]}),Kr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{x:8,y:8,width:12,height:12,rx:2}),(0,G.jsx)(`path`,{d:`M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2`})]}),qr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`circle`,{cx:6,cy:6,r:2.5}),(0,G.jsx)(`circle`,{cx:6,cy:18,r:2.5}),(0,G.jsx)(`path`,{d:`M8 7.5 20 17M8 16.5 20 7`})]}),Jr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M9 4h6l1 2h3v14H5V6h3z`}),(0,G.jsx)(`path`,{d:`M9 12h6M9 16h6`})]}),X=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M12 16V4`}),(0,G.jsx)(`path`,{d:`m7 9 5-5 5 5`}),(0,G.jsx)(`path`,{d:`M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5`})]}),Yr=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,G.jsx)(`path`,{d:`M8 5.5v13l10-6.5z`})}),Xr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{x:3,y:4,width:18,height:16,rx:2}),(0,G.jsx)(`path`,{d:`M12 4v16`})]}),Zr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{x:3,y:4,width:18,height:16,rx:2}),(0,G.jsx)(`path`,{d:`M15 4v16`})]}),Qr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`currentColor`,...e,children:[(0,G.jsx)(`circle`,{cx:5,cy:12,r:1.6}),(0,G.jsx)(`circle`,{cx:12,cy:12,r:1.6}),(0,G.jsx)(`circle`,{cx:19,cy:12,r:1.6})]}),$r=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{height:10,rx:2,width:14,x:5,y:10}),(0,G.jsx)(`path`,{d:`M8 10V7a4 4 0 0 1 8 0v3`}),(0,G.jsx)(`path`,{d:`M12 14v2`})]}),ei=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M10 13a5 5 0 0 0 7.07 0l2.12-2.12a5 5 0 0 0-7.07-7.07L11 4.93`}),(0,G.jsx)(`path`,{d:`M14 11a5 5 0 0 0-7.07 0L4.81 13.12a5 5 0 0 0 7.07 7.07L13 19.07`})]}),ti=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z`}),(0,G.jsx)(`circle`,{cx:12,cy:12,r:3})]}),ni=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M10.6 5.2A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 3.9`}),(0,G.jsx)(`path`,{d:`M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7c1.9 0 3.6-.6 5.1-1.5`}),(0,G.jsx)(`path`,{d:`M9.9 9.9a3 3 0 0 0 4.2 4.2`}),(0,G.jsx)(`path`,{d:`m3 3 18 18`})]}),ri=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.83-.44-1.12-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h1.99c3.05 0 5.56-2.5 5.56-5.55C21.97 6.01 17.46 2 12 2z`}),(0,G.jsx)(`path`,{d:`M13.5 6.5h.01M17.5 10.5h.01M8.5 7.5h.01M6.5 12.5h.01`})]}),Z=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M20.5 13.3 11.2 4H4v7.2l9.3 9.3a1.4 1.4 0 0 0 2 0l5.2-5.2a1.4 1.4 0 0 0 0-2z`}),(0,G.jsx)(`path`,{d:`M8.2 8.2h.01`})]}),ii=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{x:2.5,y:5.5,width:19,height:13,rx:2.2}),(0,G.jsx)(`path`,{d:`M6.5 9.5h.01M10 9.5h.01M13.5 9.5h.01M17 9.5h.01M6.5 13h.01M17 13h.01M9 13.5h6`})]}),ai=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{x:3.5,y:3.5,width:17,height:17,rx:4.5}),(0,G.jsx)(`path`,{d:`m12 7.2 1.5 3.3 3.3 1.5-3.3 1.5-1.5 3.3-1.5-3.3L7.2 12l3.3-1.5z`})]}),oi=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M4 7h16`}),(0,G.jsx)(`path`,{d:`M9.5 7V5.2c0-.7.5-1.2 1.2-1.2h2.6c.7 0 1.2.5 1.2 1.2V7`}),(0,G.jsx)(`path`,{d:`m6.6 7 .9 12a1.6 1.6 0 0 0 1.6 1.5h5.8a1.6 1.6 0 0 0 1.6-1.5l.9-12`}),(0,G.jsx)(`path`,{d:`m10.2 11.2 3.6 3.6M13.8 11.2l-3.6 3.6`})]}),si=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M8.5 20.5H20.5`}),(0,G.jsx)(`path`,{d:`m14.2 4.1 5.7 5.7a1.5 1.5 0 0 1 0 2.1l-6.3 6.3a1.5 1.5 0 0 1-2.1 0l-5.7-5.7a1.5 1.5 0 0 1 0-2.1l6.3-6.3a1.5 1.5 0 0 1 2.1 0z`}),(0,G.jsx)(`path`,{d:`m9.9 7.8 6.6 6.6`})]}),ci=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`circle`,{cx:6,cy:5,r:2.2}),(0,G.jsx)(`circle`,{cx:6,cy:19,r:2.2}),(0,G.jsx)(`circle`,{cx:18,cy:7,r:2.2}),(0,G.jsx)(`path`,{d:`M6 7.2v9.6`}),(0,G.jsx)(`path`,{d:`M18 9.2v.8a4 4 0 0 1-4 4H6`})]});function Q(e,t){return({size:n=t,...r})=>(0,G.jsx)(e,{"aria-hidden":!0,height:n,width:n,...r})}var li=Q(Kn,18),ui=Q(qn,18),di=Q(Jn,18),fi=Q(Yn,18),pi=Q(Xn,16),mi=Q(Zn,16),hi=Q(Qn,16),gi=Q($n,16),_i=Q(er,16),vi=Q(tr,16),yi=Q(nr,12),bi=Q(rr,18),xi=Q(ir,14),Si=Q(ar,14),Ci=Q(or,14),wi=Q(ci,14),Ti=Q(sr,18),Ei=Q(cr,16),Di=Q(lr,16),Oi=Q(ur,18),ki=Q(dr,18),Ai=Q(fr,14),ji=Q(K,14),Mi=Q(ti,14),Ni=Q(ni,14),Pi=Q(q,18),Fi=Q(J,18),Ii=Q(pr,18),Li=Q(mr,18),Ri=Q(hr,18),zi=Q(gr,18),Bi=Q(_r,18),Vi=Q(vr,18),Hi=Q(yr,18),Ui=Q(br,18),Wi=Q(xr,18),Gi=Q(Sr,18),Ki=Q(Cr,18),qi=Q(wr,18),Ji=Q(Tr,18),Yi=Q(Er,18),Xi=Q(Dr,16),Zi=Q(Or,18),Qi=Q(kr,18),$i=Q(Ar,18),ea=Q(jr,18),ta=Q(Mr,18),na=Q(Nr,18),ra=Q(Pr,18),ia=Q(Fr,18),aa=Q(Ir,18),oa=Q(Lr,18),sa=Q(Rr,18),ca=Q(zr,18),la=Q(Br,18),ua=Q(Vr,18),da=Q(Hr,18),fa=Q(Ur,18),pa=Q(Wr,18),ma=Q(Gr,14),ha=Q(Y,14),ga=Q(Kr,16),_a=Q(qr,16),va=Q(Jr,16),ya=Q(X,16),ba=Q(Yr,16),xa=Q(Xr,16),Sa=Q(Zr,16),Ca=Q(Qr,16),wa=Q($r,14),Ta=Q(ri,18),Ea=Q(Z,18),Da=Q(ii,18),Oa=Q(ai,18),ka=Q(oi,18),Aa=Q(si,18),ja=Q(ei,14),Ma={file:di,folder:ui,text:Fi,code:Ii,image:Li,video:Ri,audio:zi,archive:Bi,pdf:Vi,executable:Hi,font:Ui,database:Wi,config:Gi,spreadsheet:Ki,presentation:qi,document:Ji},Na={".png":`image`,".jpg":`image`,".jpeg":`image`,".gif":`image`,".webp":`image`,".bmp":`image`,".svg":`image`,".ico":`image`,".avif":`image`,".tif":`image`,".tiff":`image`,".mp4":`video`,".mkv":`video`,".avi":`video`,".mov":`video`,".webm":`video`,".wmv":`video`,".flv":`video`,".m4v":`video`,".mpg":`video`,".mpeg":`video`,".mp3":`audio`,".flac":`audio`,".wav":`audio`,".ogg":`audio`,".m4a":`audio`,".aac":`audio`,".wma":`audio`,".opus":`audio`,".zip":`archive`,".rar":`archive`,".7z":`archive`,".tar":`archive`,".gz":`archive`,".bz2":`archive`,".xz":`archive`,".zst":`archive`,".iso":`archive`,".cs":`code`,".js":`code`,".mjs":`code`,".ts":`code`,".tsx":`code`,".jsx":`code`,".py":`code`,".java":`code`,".kt":`code`,".rs":`code`,".go":`code`,".c":`code`,".h":`code`,".cpp":`code`,".hpp":`code`,".csproj":`code`,".sln":`code`,".json":`code`,".xml":`code`,".yml":`code`,".yaml":`code`,".toml":`code`,".sh":`code`,".ps1":`code`,".bat":`code`,".cmd":`code`,".lua":`code`,".html":`code`,".css":`code`,".scss":`code`,".txt":`text`,".md":`text`,".log":`text`,".rtf":`document`,".pdf":`pdf`,".doc":`document`,".docx":`document`,".odt":`document`,".pages":`document`,".xls":`spreadsheet`,".xlsx":`spreadsheet`,".csv":`spreadsheet`,".ods":`spreadsheet`,".ppt":`presentation`,".pptx":`presentation`,".odp":`presentation`,".exe":`executable`,".msi":`executable`,".com":`executable`,".appimage":`executable`,".dll":`executable`,".lnk":`executable`,".ttf":`font`,".otf":`font`,".woff":`font`,".woff2":`font`,".db":`database`,".sqlite":`database`,".sqlite3":`database`,".mdb":`database`,".ini":`config`,".cfg":`config`,".conf":`config`,".env":`config`,".properties":`config`};function Pa(e){let t=e.lastIndexOf(`.`);return t>0?Na[e.slice(t).toLowerCase()]??`file`:`file`}function Fa({name:e,size:t}){let n=Ma[e??`file`]??di;return(0,G.jsx)(n,{size:t})}var Ia={file:`file`,folder:`folder`,text:`text_file`,code:`source_file`,image:`image`,video:`video_2`,audio:`audio`,archive:`archive`,pdf:`pdf`,executable:`application`,font:`font`,database:`database`,config:`configuration`,spreadsheet:`spreadsheet`,presentation:`presentation`,document:`document`};function La(e,t,n,r){let i=e.toLowerCase();if(i.endsWith(`.lnk`))return r(`shortcut`);if(i.endsWith(`.url`)||i.endsWith(`.website`))return r(`internet_shortcut`);if(n!=null)return r(t?`folder_link`:`symbolic_link`);if(t)return r(`folder`);let a=e.lastIndexOf(`.`),o=a>0&&a<e.length-1?e.slice(a+1).toUpperCase():``,s=r(Ia[Pa(e)]??`file`);return o.length>0?`${o} ${s}`:r(`file`)}var Ra=Date.now(),za=new Set,Ba=null,Va=()=>{Ra=Date.now();for(let e of za)e()};function Ha(e){return za.add(e),Ba===null&&(Ba=window.setInterval(Va,1e3)),()=>{za.delete(e),za.size===0&&Ba!==null&&(window.clearInterval(Ba),Ba=null)}}function Ua(){return Ra}function Wa({value:e}){let t=(0,V.useSyncExternalStore)(Ha,Ua);return(0,G.jsx)(G.Fragment,{children:o(e,t)})}var Ga=new Map,Ka=new Map,qa=0;function Ja(){try{let e=new URLSearchParams(window.location.search).get(`state`);if(!e)return;let t=e.replace(/-/g,`+`).replace(/_/g,`/`),n=Uint8Array.from(atob(t),e=>e.charCodeAt(0)),r=JSON.parse(new TextDecoder().decode(n));for(let[e,t]of Object.entries(r))typeof t==`string`&&Ga.set(e,t)}catch{}}function Ya(e){return T.available?Ga.get(e)??null:localStorage.getItem(e)}function Xa(e,t){T.available?(Ga.set(e,t),Ka.set(e,t),window.clearTimeout(qa),qa=window.setTimeout(Za,200)):localStorage.setItem(e,t)}function Za(){if(qa=0,Ka.size===0)return;let e=Object.fromEntries(Ka);Ka.clear(),T.request(`ui.state.set`,{entries:e}).catch(()=>void 0)}function Qa(){if(Ka.size===0)return;let e=Object.fromEntries(Ka);Ka.clear(),T.request(`ui.state.set`,{entries:e}).catch(()=>void 0)}function $a(e,t){let n=Ya(e);if(n===null||n===``)return t;let r=Number(n);return Number.isFinite(r)?r:t}function eo(e,t){Xa(e,String(t))}function to(e){try{return JSON.parse(Ya(e)??`null`)}catch{return null}}function no(e,t){Xa(e,JSON.stringify(t))}async function ro(e,t,n){return T.available?(await T.request(`pick.open`,{mode:e,extensions:t,initial:n},2147483647))?.paths[0]??null:null}function io(e){return ro(`folder`,[],e??``)}function ao(e){return ro(`file`,e??[],``)}async function oo(e,t){if(!T.available)return{ok:!1,error:`Git is unavailable in the browser preview.`};try{return await T.request(t?`git.unstage`:`git.stage`,{paths:e})}catch(e){return{ok:!1,error:e instanceof Error?e.message:String(e)}}}async function so(e,t=0,n=50){if(!T.available)throw Error(`Git is unavailable in the browser preview.`);return await T.request(`git.log`,{path:e,skip:t,limit:n})}var co=[{extension:`.txt`,label:`text_file`},{extension:`.md`,label:`markdown_file`},{extension:`.json`,label:`json_file`},{extension:`.html`,label:`html_file`},{extension:`.css`,label:`css_file`},{extension:`.js`,label:`java_script_file`},{extension:`.ts`,label:`type_script_file`},{extension:`.cs`,label:`c_file`},{extension:`.py`,label:`python_file`},{extension:`.bat`,label:`batch_file`},{extension:`.ps1`,label:`power_shell_file`},{extension:`.csv`,label:`csv_file`},{extension:`.xml`,label:`xml_file`},{extension:`.yml`,label:`yaml_file`}],lo=null,uo=0,fo=new Set;function po(){uo+=1;for(let e of fo)e()}function mo(e){return fo.add(e),()=>fo.delete(e)}function ho(){return uo}function go(e){lo=e,po()}function _o(){return(0,V.useSyncExternalStore)(mo,ho,ho),lo}var vo=f(),yo=re`
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
    background: rgba(var(--bg-rgb), var(--panel-alpha));
    backdrop-filter: var(--panel-blur);
    -webkit-backdrop-filter: var(--panel-blur);
    box-shadow: var(--shadow-panel);
`;function bo({x:e,y:t,items:n,quick:r=[],onClose:i}){let[a,o]=(0,V.useState)([]),s=(0,V.useRef)(void 0);if((0,V.useEffect)(()=>{let e=e=>e instanceof Element&&e.closest(`[data-yafm-menu]`)!==null,t=t=>{e(t.target)||i()},n=e=>{e.key===`Escape`&&i()},r=()=>i(),a=t=>{e(t.target)||i()};return window.addEventListener(`pointerdown`,t),window.addEventListener(`keydown`,n),window.addEventListener(`blur`,r),window.addEventListener(`resize`,r),window.addEventListener(`scroll`,a,!0),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`keydown`,n),window.removeEventListener(`blur`,r),window.removeEventListener(`resize`,r),window.removeEventListener(`scroll`,a,!0)}},[i]),(0,V.useEffect)(()=>()=>window.clearTimeout(s.current),[]),n.length===0&&r.length===0)return null;let c=Math.max(8,Math.min(e,window.innerWidth-280)),l=Math.max(8,Math.min(t,window.innerHeight-(n.length*32+76))),u=()=>window.clearTimeout(s.current),d=e=>{u(),s.current=window.setTimeout(()=>o(t=>t.slice(0,e)),180)},f=(e,t,n)=>{u();let r=e.currentTarget.getBoundingClientRect(),i=r.right+248>window.innerWidth?Math.max(8,r.left-248):r.right+4,a=Math.min(320,t.length*30+16),s=Math.max(8,Math.min(r.top,window.innerHeight-a-8));o(e=>[...e.slice(0,n),{items:t,left:i,top:s}])},p=e=>{i(),e.onSelect()},m=(e,t)=>{let n=[],r;return e.forEach((e,i)=>{e.group&&e.group!==r&&(n.length>0&&n.push((0,G.jsx)(Ao,{},`group-rule-${i}`)),n.push((0,G.jsx)(ko,{children:e.group},`group-${i}`)),r=e.group),e.separatorBefore&&n.length>0&&n.push((0,G.jsx)(Ao,{},`rule-${i}`));let a=(e.children?.length??0)>0;n.push((0,G.jsxs)(Eo,{$danger:e.danger,$depth:e.depth,"data-shortcut":e.shortcut,disabled:e.disabled,onClick:n=>{a?f(n,e.children,t):p(e)},onPointerEnter:a?n=>f(n,e.children,t):void 0,onPointerLeave:a?()=>d(t):void 0,role:`menuitem`,title:e.tooltip??e.label,type:`button`,children:[(0,G.jsx)(Do,{children:e.loading?(0,G.jsx)(jo,{}):e.icon}),(0,G.jsx)(Oo,{children:e.label}),a?(0,G.jsx)(yi,{size:12}):e.checked&&(0,G.jsx)(Ai,{size:12})]},`${e.label}-${i}`))}),n};return(0,vo.createPortal)((0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)(xo,{"data-yafm-menu":!0,onContextMenu:e=>e.preventDefault(),onPointerLeave:()=>d(0),role:`menu`,style:{left:c,top:l,maxHeight:Math.max(160,window.innerHeight-l-8)},children:[r.length>0&&(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(So,{children:r.map((e,t)=>(0,G.jsxs)(Co,{$danger:e.danger,"data-shortcut":e.shortcut,disabled:e.disabled,onClick:()=>p(e),title:e.label,type:`button`,children:[(0,G.jsx)(wo,{children:e.icon}),(0,G.jsx)(To,{children:e.label})]},`${e.label}-${t}`))}),(0,G.jsx)(Ao,{})]}),m(n,0)]}),a.map((e,t)=>(0,G.jsx)(xo,{"data-yafm-menu":!0,onPointerEnter:u,onPointerLeave:()=>d(t),role:`menu`,style:{left:e.left,minWidth:240,top:e.top,maxHeight:Math.max(160,window.innerHeight-e.top-8)},children:m(e.items,t+1)},`${t}-${e.left}-${e.top}`))]}),document.body)}var xo=C.div`
    position: fixed;
    z-index: 5000;
    display: flex;
    flex-direction: column;
    min-width: 280px;
    max-height: calc(100vh - 16px);
    overflow-y: auto;
    padding: 6px;
    ${yo}
    ${He}
    transform-origin: top left;
`,So=C.div`
    display: flex;
    gap: 2px;
    padding: 3px;
`,Co=C.button`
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
`,wo=C.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
`,To=C.span`
    max-width: 66px;
    overflow: hidden;
    font-size: 10px;
    line-height: 1.2;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Eo=C.button`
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
`,Do=C.span`
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: var(--text-muted);

    img {
        display: block;
    }
`,Oo=C.span`
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ko=C.div`
    padding: 7px 10px 3px;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--text-muted);
`,Ao=C.span`
    display: block;
    height: 1px;
    margin: 4px 8px;
    background: var(--border-color);
`,jo=C.span`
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
`;function Mo({menu:e,directory:t,target:n,targets:r,shortcuts:a,canPaste:o=!1,onClose:s,onOpen:c,onOpenFile:l,onSelectEntry:u,onOpenExternally:d,onRename:f,onDelete:p,onCopy:m,onPaste:h,onCreateFolder:g,onCreateFile:_,creationOnly:b=!1,onRefresh:x,onAddToTray:C,onAddFavorite:w,onRemoveFavorite:T,favoritePaths:E,onExtractArchive:O,onOpenAsArchive:k,onAddToStartMenu:ee,allowCompression:te=!1,platform:ne,onCompressTo:re,onArchiveCreated:ie,gitEntries:ae,onGitChanged:oe}){let A=D(),se=_o(),j=y(t),ce=ne===`windows`,[le,ue]=(0,V.useState)({verbs:[],safe:!0,loading:!1}),[de,fe]=(0,V.useState)({recommended:[],other:[],loading:!1}),[pe,me]=(0,V.useState)(null),he=(0,V.useRef)(0),ge=(0,V.useRef)(0),M=e?.paths.length===1,_e=e?.background?t?[t]:[]:e?.paths??[],ve=e?.background?t||null:M&&n?.isDirectory?n.path:null;if((0,V.useEffect)(()=>{if(!e){ue({verbs:[],safe:!0,loading:!1}),fe({recommended:[],other:[],loading:!1});return}let t=++he.current;ue({verbs:[],safe:!0,loading:ce&&_e.length>0&&!j}),ce&&_e.length>0&&!j&&Et(_e).then(e=>{he.current===t&&ue({...e,loading:!1})},()=>{he.current===t&&ue({verbs:[],safe:!0,loading:!1})});let r=++ge.current;!j&&M&&n&&ce?(fe({recommended:[],other:[],loading:!0}),_t(n.path).then(e=>{ge.current===r&&fe({...e,loading:!1})},()=>{ge.current===r&&fe({recommended:[],other:[],loading:!1})})):fe({recommended:[],other:[],loading:!1})},[e,M,n?.path,n?.isDirectory,_e.length,j]),(0,V.useEffect)(()=>{if(!e||j||!ve){me(null);return}let t=!0;return gt(ve).then(e=>{t&&me(e)},()=>{t&&me(null)}),()=>{t=!1}},[e,ve,j]),!e)return null;let N=[],ye=[],P=new Set((E??[]).map(i)),be=e.background?t?[t]:[]:e.paths,xe=be.length>0&&be.every(e=>P.has(i(e))),Se=(e.background?[]:r??(n?[n]:e.paths.map(e=>({path:e,isDirectory:!1})))).filter(e=>!e.isDirectory&&S(e.path)).map(e=>e.path),Ce=()=>n?we(n.path,n.isDirectory):`Archive`,we=(e,t)=>{let n=v(e);if(t)return n||`Archive`;let r=n.lastIndexOf(`.`);return r>0?n.slice(0,r):n||`Archive`},Te=async(e,n=Ce())=>{let r=await wt(e,{directory:t,name:n,format:`zip`,level:5});r.cancelled||(r.ok&&r.path?ie?.(r.path,!0):Oe(r.error??A(`could_not_create_the_archive`)))},Ee=async e=>{try{await navigator.clipboard.writeText(e.join(`
`))}catch{}},F=new Map(Object.entries(ae??{}).map(([e,t])=>[e.toLowerCase(),t])),I=e=>F.get(v(e).toLowerCase())??null,De=async(e,t)=>{let n=await oo(e,t);n.ok?oe?.():Oe(n.error??A(`git_index_change_failed`))},ke=async()=>{if(!ve||pe===null)return;let e=await ut(ve,!pe);e.ok?(me(e.enabled),x?.()):Oe(e.error??A(`could_not_change_the_case_sensitivity`))},Ae=async(e,t,n,r,i=!1)=>{let a=n.replace(/[\\/]+$/,``),o=await z(e,t,`${a}\\${r}`);if(!i&&!o.ok&&/exist/i.test(o.error??``))for(let n=1;n<=9&&(o=await z(e,t,`${a}\\${Po(r,n)}`),!o.ok&&/exist/i.test(o.error??``));n++);o.ok?x?.():Oe(o.error??A(`could_not_create_the_link`))},je=async e=>{if(!n)return;let r=await io(t);r&&await Ae(e,n.path,r,v(n.path),e.endsWith(`-copy`))},Me=async e=>{let n=se?.paths??[];for(let r of n){let n=e===`symbolic-file`&&r.isDirectory?`symbolic-folder`:e===`symbolic-folder`&&!r.isDirectory?`symbolic-file`:e;if(n===`hard`&&r.isDirectory)continue;let a=n===`smart-copy`||n===`smart-mirror`||n===`multi-version-smart-copy`||n===`hard-copy`||n===`symbolic-copy`;if(a&&!r.isDirectory)continue;let o=r.path.replace(/[\\/][^\\/]+$/,``),s=i(o)===i(t);await Ae(n,r.path,t,v(r.path),a&&!s)}},Ne=async e=>{let t=null;for(let n of e)t??=(await pt(n)).error;t?Oe(t):x?.()},Pe=async e=>{let n=e===`file`?await ao():await io();if(!n)return;let r=await pt(n,t);r.ok?x?.():Oe(r.error??A(`could_not_create_the_shortcut`))},Fe=async()=>{let t=(await St(e?.paths??[])).filter(e=>e.exists).map(e=>({path:e.path,isDirectory:e.isDirectory}));t.length>0&&go({paths:t})},Ie=()=>{let e=se?.paths??[];if(e.length===0)return[];let t=e.some(e=>!e.isDirectory),n=e.some(e=>e.isDirectory);return[{label:A(`cancel_selected_link`),icon:(0,G.jsx)(ji,{size:14}),onSelect:()=>go(null)},...t?[{label:A(`hard_link`),icon:(0,G.jsx)(di,{size:14}),separatorBefore:!0,onSelect:()=>void Me(`hard`)}]:[],{label:A(`symbolic_link`),icon:(0,G.jsx)(di,{size:14}),separatorBefore:!t,onSelect:()=>void Me(`symbolic-file`)},...n?[...ce?[{label:A(`directory_junction`),icon:(0,G.jsx)(ui,{size:14}),onSelect:()=>void Me(`junction`)}]:[],{label:A(`smart_copy`),icon:(0,G.jsx)(ga,{size:14}),separatorBefore:!0,onSelect:()=>void Me(`smart-copy`)},{label:A(`smart_mirror`),icon:(0,G.jsx)(ga,{size:14}),onSelect:()=>void Me(`smart-mirror`)},{label:A(`multi_version_smart_copy`),icon:(0,G.jsx)(ga,{size:14}),onSelect:()=>void Me(`multi-version-smart-copy`)},{label:A(`hardlink_copy`),icon:(0,G.jsx)(ga,{size:14}),separatorBefore:!0,onSelect:()=>void Me(`hard-copy`)},{label:A(`symbolic_link_copy`),icon:(0,G.jsx)(ga,{size:14}),onSelect:()=>void Me(`symbolic-copy`)}]:[]]};if(e.background){if(g&&ye.push({label:A(`new_folder`),icon:(0,G.jsx)(gi,{size:16}),shortcut:W(a.newFolder),onSelect:g}),_||g){let e=[];g&&(e.push({label:A(`folder`),icon:(0,G.jsx)(ui,{size:14}),onSelect:()=>g(!1)}),!j&&ce&&e.push({label:A(`case_sensitive_folder`),icon:(0,G.jsx)(ha,{size:14}),onSelect:()=>g(!0)})),_&&e.push(...co.map((e,t)=>({label:`${A(e.label)} (${e.extension})`,icon:(0,G.jsx)(di,{size:14}),separatorBefore:t===0,onSelect:()=>_(e.extension)}))),!j&&ce&&e.push({label:A(`shortcut_to_a_file`),icon:(0,G.jsx)(ya,{size:14}),separatorBefore:!0,onSelect:()=>void Pe(`file`)},{label:A(`shortcut_to_a_folder`),icon:(0,G.jsx)(ui,{size:14}),onSelect:()=>void Pe(`folder`)}),N.push({label:A(`new`),icon:(0,G.jsx)(gi,{size:14}),children:e,onSelect:()=>void 0})}if(j||N.push({label:A(`create_link`),icon:(0,G.jsx)(ya,{size:14}),disabled:!se,children:Ie(),onSelect:()=>void 0}),b)return(0,G.jsx)(bo,{items:N,onClose:s,quick:ye,x:e.x,y:e.y});!j&&c&&N.push({label:A(`open_in_new_tab`),icon:(0,G.jsx)(gi,{size:14}),onSelect:()=>c(t,!0)}),N.push({label:A(`copy_as_path`),icon:(0,G.jsx)(ga,{size:14}),onSelect:()=>void Ee([t])}),C&&N.push({label:A(`add_to_file_tray`),icon:(0,G.jsx)(da,{size:14}),onSelect:()=>C([t])}),!j&&(xe?T:w)&&N.push({label:A(xe?`remove_from_favorites`:`add_to_favorites`),icon:xe?(0,G.jsx)(ma,{size:14}):(0,G.jsx)(pa,{size:14}),onSelect:()=>xe?T?.([t]):w?.([t])}),!j&&pe!==null&&N.push({label:A(`case_sensitive_names`),icon:(0,G.jsx)(ha,{size:14}),checked:pe,onSelect:()=>void ke()}),!j&&te&&(N.push({label:A(`open_in_terminal`),icon:(0,G.jsx)(la,{size:14}),onSelect:()=>void vt(t)}),N.push({label:A(ce?`show_in_explorer`:`show_in_file_manager`),icon:(0,G.jsx)(ui,{size:14}),separatorBefore:!0,onSelect:()=>void Mt(t)})),h&&ye.push({label:A(`paste`),icon:(0,G.jsx)(va,{size:16}),disabled:!o,shortcut:W(a.paste),onSelect:()=>h(t)}),j||ye.push({label:A(`properties`),icon:(0,G.jsx)(bi,{size:16}),shortcut:W(a.properties),onSelect:()=>void dt([t])})}else{if(u&&N.push({label:A(`choose`),icon:(0,G.jsx)(Ai,{size:14}),onSelect:()=>{u(n?e.paths.length>1?[...e.paths]:[n.path]:[...e.paths])}}),c&&N.push({label:A(`open`),icon:(0,G.jsx)(vi,{size:14}),onSelect:()=>{n?.isDirectory?c(n.path):n&&(d??l)?.(n.path)}}),n?.isDirectory&&(c&&N.push({label:A(`open_in_new_tab`),icon:(0,G.jsx)(gi,{size:14}),onSelect:()=>c(n.path,!0)}),h&&N.push({label:A(`paste_into_folder`),icon:(0,G.jsx)(va,{size:14}),disabled:!o,onSelect:()=>h(n.path)}),j||N.push({label:A(`open_in_terminal`),icon:(0,G.jsx)(la,{size:14}),onSelect:()=>void vt(n.path)})),!j&&M&&n&&!n.isDirectory&&k&&N.push({label:A(`open_as_archive`),icon:(0,G.jsx)(Bi,{size:14}),onSelect:()=>k(n.path)}),!j&&oe&&e.paths.length>0){let t=[],n=[];for(let r of e.paths){let e=I(r);e!==null&&e!==`!!`&&((e===`??`||e[1]!==`.`)&&n.push(r),e!==`??`&&e[0]!==`.`&&t.push(r))}let r=[];n.length>0&&r.push({label:A(`git_stage`),icon:(0,G.jsx)(wi,{size:14}),onSelect:()=>void De(n,!1)}),t.length>0&&r.push({label:A(`git_unstage`),icon:(0,G.jsx)(wi,{size:14}),onSelect:()=>void De(t,!0)}),r.length>0&&N.push({label:A(`git`),icon:(0,G.jsx)(wi,{size:14}),separatorBefore:!0,children:r,onSelect:()=>void 0})}if(!j&&Se.length>0&&O&&N.push({label:A(`extract_archive`),icon:(0,G.jsx)(Bi,{size:14}),separatorBefore:!0,children:[{label:A(`extract_here`),icon:(0,G.jsx)(Bi,{size:14}),onSelect:()=>O(Se,`here`)},{label:A(`extract_to_a_folder_named_after_the_archive`),icon:(0,G.jsx)(Bi,{size:14}),onSelect:()=>O(Se,`named`)},{label:A(`auto_extract_to_the_current_folder`),icon:(0,G.jsx)(Bi,{size:14}),onSelect:()=>O(Se,`auto`)},{label:A(`extract_here_and_delete`),icon:(0,G.jsx)(Bi,{size:14}),separatorBefore:!0,onSelect:()=>O(Se,`here-delete`)},{label:A(`extract_to_a_folder_and_delete_archive`),icon:(0,G.jsx)(Bi,{size:14}),onSelect:()=>O(Se,`named-delete`)},{label:A(`auto_extract_and_delete_archive`),icon:(0,G.jsx)(Bi,{size:14}),onSelect:()=>O(Se,`auto-delete`)},{label:A(`extract_to`),icon:(0,G.jsx)(ui,{size:14}),separatorBefore:!0,onSelect:()=>O(Se,`choose`)}],onSelect:()=>void 0}),ne===`windows`&&!j&&M&&n&&ee&&N.push({label:A(`add_to_start_menu`),icon:(0,G.jsx)(ra,{size:14}),separatorBefore:!0,children:[{label:A(`add_to_user_start_menu`),icon:(0,G.jsx)(ra,{size:14}),onSelect:()=>ee(n.path,`user`,!1)},{label:A(`pin_to_user_start_menu`),icon:(0,G.jsx)(xi,{size:14}),onSelect:()=>ee(n.path,`user`,!0)},{label:A(`add_to_global_start_menu`),icon:(0,G.jsx)(fa,{size:14}),separatorBefore:!0,onSelect:()=>ee(n.path,`machine`,!1)},{label:A(`pin_to_global_start_menu`),icon:(0,G.jsx)(xi,{size:14}),onSelect:()=>ee(n.path,`machine`,!0)}],onSelect:()=>void 0}),!j&&ce&&M&&n){let e=[];if(de.loading)e.push({label:A(`loading_apps`),loading:!0,disabled:!0,onSelect:()=>void 0});else{for(let t of de.recommended)e.push({label:t.name,group:A(`suggested_apps`),icon:t.icon?(0,G.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,G.jsx)(Hi,{size:14}),onSelect:()=>void jt(n.path,t.path).then(e=>{e||ft(n.path)})});for(let t of de.other)e.push({label:t.name,group:A(`other_apps`),icon:t.icon?(0,G.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,G.jsx)(Hi,{size:14}),onSelect:()=>void jt(n.path,t.path).then(e=>{e||ft(n.path)})})}e.push({label:A(`choose_another_app`),icon:(0,G.jsx)(Hi,{size:14}),separatorBefore:!0,onSelect:()=>void ft(n.path)}),N.push({label:A(`open_with_2`),icon:(0,G.jsx)(Hi,{size:14}),children:e,onSelect:()=>void ft(n.path)})}if(!j&&ne===`windows`&&e.paths.length>0&&N.push({label:A(`share`),icon:(0,G.jsx)(ya,{size:14}),separatorBefore:!0,onSelect:()=>void tt(e.paths).then(e=>{e.ok||Oe(e.error??A(`could_not_open_the_share_sheet`))})}),j||N.push({label:A(`compress`),icon:(0,G.jsx)(Bi,{size:14}),separatorBefore:!0,children:[{label:A(`compress_to_zip`),icon:(0,G.jsx)(Bi,{size:14}),onSelect:()=>void Te(e.paths)},{label:A(`compress_to`),icon:(0,G.jsx)(Bi,{size:14}),onSelect:()=>re?.(e.paths,Ce())}],onSelect:()=>void 0}),!j&&(e?.paths.length??0)>0){let e=[{label:A(`select_link_source`),icon:(0,G.jsx)(ya,{size:14}),onSelect:()=>void Fe()},...se?[{label:A(`cancel_selected_link`),icon:(0,G.jsx)(ji,{size:14}),onSelect:()=>go(null)}]:[],...M&&n?n.isDirectory?[{label:A(`symbolic_link`),icon:(0,G.jsx)(ui,{size:14}),separatorBefore:!0,onSelect:()=>void je(`symbolic-folder`)},...ce?[{label:A(`directory_junction`),icon:(0,G.jsx)(ui,{size:14}),onSelect:()=>void je(`junction`)}]:[],{label:A(`smart_copy`),icon:(0,G.jsx)(ga,{size:14}),separatorBefore:!0,onSelect:()=>void je(`smart-copy`)},{label:A(`smart_mirror`),icon:(0,G.jsx)(ga,{size:14}),onSelect:()=>void je(`smart-mirror`)},{label:A(`multi_version_smart_copy`),icon:(0,G.jsx)(ga,{size:14}),onSelect:()=>void je(`multi-version-smart-copy`)},{label:A(`hardlink_copy`),icon:(0,G.jsx)(ga,{size:14}),separatorBefore:!0,onSelect:()=>void je(`hard-copy`)},{label:A(`symbolic_link_copy`),icon:(0,G.jsx)(ga,{size:14}),onSelect:()=>void je(`symbolic-copy`)}]:[{label:A(`symbolic_link`),icon:(0,G.jsx)(di,{size:14}),separatorBefore:!0,onSelect:()=>void je(`symbolic-file`)},{label:A(`hard_link`),icon:(0,G.jsx)(di,{size:14}),onSelect:()=>void je(`hard`)}]:[]];N.push({label:A(`create_link`),icon:(0,G.jsx)(ya,{size:14}),children:e,onSelect:()=>void 0})}!j&&ce&&e.paths.length>0&&N.push({label:A(`create_shortcut`),icon:(0,G.jsx)(ya,{size:14}),onSelect:()=>void Ne(e.paths)}),!j&&n?.isDirectory&&pe!==null&&N.push({label:A(`case_sensitive_names`),icon:(0,G.jsx)(ha,{size:14}),checked:pe,onSelect:()=>void ke()}),N.push({label:A(`copy_as_path`),icon:(0,G.jsx)(ga,{size:14}),onSelect:()=>void Ee(e.paths)}),C&&N.push({label:A(`add_to_file_tray`),icon:(0,G.jsx)(da,{size:14}),onSelect:()=>C(e.paths)}),!j&&(xe?T:w)&&N.push({label:A(xe?`remove_from_favorites`:`add_to_favorites`),icon:xe?(0,G.jsx)(ma,{size:14}):(0,G.jsx)(pa,{size:14}),onSelect:()=>xe?T?.(be):w?.(be)}),j||N.push({label:A(ce?`show_in_explorer`:`show_in_file_manager`),icon:(0,G.jsx)(ui,{size:14}),separatorBefore:!0,onSelect:()=>void Mt(be[0])}),m&&ye.push({label:A(`cut`),icon:(0,G.jsx)(_a,{size:16}),shortcut:W(a.cut),onSelect:()=>m(e.paths,!0)},{label:A(`copy`),icon:(0,G.jsx)(ga,{size:16}),shortcut:W(a.copy),onSelect:()=>m(e.paths,!1)}),M&&n&&f&&ye.push({label:A(`rename`),icon:(0,G.jsx)(Xi,{size:16}),shortcut:W(a.rename),onSelect:()=>f(n.path)}),p&&ye.push({label:A(`delete`),icon:(0,G.jsx)(ki,{size:16}),danger:!0,shortcut:W(a.delete),onSelect:()=>p(e.paths)}),j||ye.push({label:A(`properties`),icon:(0,G.jsx)(bi,{size:16}),shortcut:W(a.properties),onSelect:()=>void dt(e.paths)})}if(le.loading)N.push({label:A(`more_actions`),icon:(0,G.jsx)(Hi,{size:14}),loading:!0,disabled:!0,separatorBefore:!0,onSelect:()=>void 0});else if(le.verbs.length>0){let e={items:[],children:new Map};for(let t of le.verbs){let n=e;for(let e of t.groupPath??[]){let t=n.children.get(e);t||(t={items:[],children:new Map},n.children.set(e,t)),n=t}n.items.push(t)}let t=e=>{for(let t of e.items)if(t.groupIcon)return t.groupIcon;for(let n of e.children.values()){let e=t(n);if(e)return e}return null},n=e=>[...e.items.map(e=>({label:e.label,icon:(0,G.jsx)(No,{source:e.icon}),disabled:!e.enabled,checked:e.checked,onSelect:()=>void At(_e,le.safe,e.verb,e.offset)})),...[...e.children.entries()].map(([e,r])=>({label:e,icon:(0,G.jsx)(No,{source:t(r)}),children:n(r),onSelect:()=>void 0}))];N.push({label:A(le.safe?`more_actions`:`more_actions_extensions`),icon:(0,G.jsx)(Hi,{size:14}),separatorBefore:!0,children:n(e),onSelect:()=>void 0})}return(0,G.jsx)(bo,{items:N,onClose:s,quick:ye,x:e.x,y:e.y})}function No({source:e}){if(!e)return null;if(e.startsWith(`data:`))return(0,G.jsx)(`img`,{alt:``,height:14,src:e,width:14});switch(e.startsWith(`icon:`)?e.slice(5):e){case`open`:return(0,G.jsx)(vi,{size:14});case`document`:return(0,G.jsx)(Ji,{size:14});case`cut`:return(0,G.jsx)(_a,{size:14});case`copy`:return(0,G.jsx)(ga,{size:14});case`paste`:return(0,G.jsx)(va,{size:14});case`trash`:return(0,G.jsx)(ki,{size:14});case`pencil`:return(0,G.jsx)(Xi,{size:14});case`gear`:return(0,G.jsx)(bi,{size:14});case`star`:return(0,G.jsx)(ra,{size:14});case`pin`:return(0,G.jsx)(xi,{size:14});case`executable`:return(0,G.jsx)(Hi,{size:14});case`share`:return(0,G.jsx)(ya,{size:14});case`arrow`:return(0,G.jsx)(vi,{size:14});default:return(0,G.jsx)(Pi,{size:14})}}function Po(e,t){let n=e.lastIndexOf(`.`);return n>0?`${e.slice(0,n)} (${t})${e.slice(n)}`:`${e} (${t})`}function Fo({value:e,options:t,onChange:n,disabled:r,width:i,icon:a,tooltip:o,zIndex:s=3200}){let c=D(),[l,u]=(0,V.useState)(null),d=(0,V.useRef)(null),f=t.find(t=>t.value===e)??t[0];return(0,V.useEffect)(()=>{if(!l)return;let e=()=>u(null),t=t=>{let n=t.target;n instanceof Node&&d.current?.contains(n)||n instanceof Element&&n.closest(`[data-select-menu]`)||e()},n=t=>{t.key===`Escape`&&e()};return window.addEventListener(`pointerdown`,t,!0),window.addEventListener(`keydown`,n,!0),window.addEventListener(`blur`,e),window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`pointerdown`,t,!0),window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`blur`,e),window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,e)}},[l]),(0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)(Io,{$icon:a!==void 0,"aria-expanded":l!==null,"aria-haspopup":`listbox`,disabled:r,onClick:()=>{if(l){u(null);return}let e=d.current?.getBoundingClientRect();if(!e)return;let n=t.length*31+10,r=e.bottom+4+n>window.innerHeight;u({left:e.left,width:e.width,top:r?void 0:e.bottom+4,bottom:r?window.innerHeight-e.top+4:void 0})},ref:d,style:i&&!a?{width:i}:void 0,title:o??f?.title,type:`button`,children:[a===void 0?(0,G.jsx)(Lo,{children:f?.label??``}):(0,G.jsx)(Ro,{children:a}),a===void 0&&(0,G.jsx)(zo,{children:(0,G.jsx)(yi,{size:11})})]}),l&&(0,vo.createPortal)((0,G.jsx)(Bo,{"aria-label":c(`options`),"data-select-menu":`true`,$menuZIndex:s,role:`listbox`,style:{bottom:l.bottom,left:l.left,minWidth:l.width,top:l.top},children:t.map(t=>(0,G.jsxs)(Vo,{$active:t.value===e,"aria-selected":t.value===e,onClick:()=>{n(t.value),u(null)},role:`option`,title:t.title,type:`button`,children:[(0,G.jsx)(Ho,{children:t.label}),t.value===e&&(0,G.jsx)(Ai,{size:11})]},t.value))}),document.body)]})}var Io=C.button`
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
`,Lo=C.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ro=C.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-secondary);
`,zo=C.span`
    display: inline-flex;
    flex-shrink: 0;
    color: var(--text-muted);
    transform: rotate(90deg);
`,Bo=C.div`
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
`,Vo=C.button`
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
`,Ho=C.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Uo=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],Wo=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],Go=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],Ko=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],qo=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function Jo({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=D(),a=(0,V.useRef)(null),[o,s]=(0,V.useState)(e),[c,l]=(0,V.useState)(t),[u,d]=(0,V.useState)(`zip`),[f,p]=(0,V.useState)(`5`),[m,h]=(0,V.useState)(`default`),[g,_]=(0,V.useState)(`none`),[v,y]=(0,V.useState)(``),[b,x]=(0,V.useState)(`0`),[S,C]=(0,V.useState)(!1);(0,V.useEffect)(()=>{a.current?.focus(),a.current?.select();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),n()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[n]);let w=Uo.find(e=>e.value===u)??Uo[0],T=u===`zip`||u===`zipx`,E=g!==`none`,O=T||u===`7z`,k=u===`zip`||u===`7z`,ee=async()=>{if(S||!c.trim()||!o||E&&v.length===0)return;C(!0);let e=r({directory:o,name:c.trim(),format:u,level:w.level?Number(f):0,method:T?m:null,encryption:O?g:`none`,password:E?v:void 0,splitSize:k?Number(b):0});n(),await e};return(0,vo.createPortal)((0,G.jsx)(Yo,{onPointerDown:e=>{e.target===e.currentTarget&&!S&&n()},children:(0,G.jsxs)(Xo,{"aria-modal":`true`,role:`dialog`,children:[(0,G.jsx)(Zo,{children:i(`compress_to`)}),(0,G.jsxs)(Qo,{children:[(0,G.jsx)($o,{children:i(`archive_name`)}),(0,G.jsx)(es,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&ee()}}),(0,G.jsx)(ts,{children:w.extension})]}),(0,G.jsxs)(Qo,{children:[(0,G.jsx)($o,{children:i(`format`)}),(0,G.jsx)(Fo,{onChange:e=>d(e),options:Uo.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),(0,G.jsxs)(Qo,{children:[(0,G.jsx)($o,{children:i(`method`)}),(0,G.jsx)(Fo,{disabled:!T,onChange:h,options:Wo.map(e=>({...e,label:i(e.label)})),value:T?m:`default`,width:236,zIndex:3700})]}),(0,G.jsxs)(Qo,{children:[(0,G.jsx)($o,{children:i(`encryption`)}),(0,G.jsx)(Fo,{disabled:!O,onChange:e=>{_(e),e===`none`&&y(``)},options:Go.map(e=>({...e,label:i(e.label)})),value:O?g:`none`,width:236,zIndex:3700})]}),E&&(0,G.jsxs)(Qo,{children:[(0,G.jsx)($o,{children:i(`password`)}),(0,G.jsx)(es,{autoFocus:!0,onChange:e=>y(e.target.value),type:`password`,value:v})]}),(0,G.jsxs)(Qo,{children:[(0,G.jsx)($o,{children:i(`split_volumes`)}),(0,G.jsx)(Fo,{disabled:!k,onChange:x,options:Ko.map(e=>({...e,label:i(e.label)})),value:k?b:`0`,width:236,zIndex:3700})]}),(0,G.jsxs)(Qo,{children:[(0,G.jsx)($o,{children:i(`compression_level`)}),(0,G.jsx)(Fo,{disabled:!w.level,onChange:p,options:qo.map(e=>({...e,label:i(e.label)})),value:w.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,G.jsxs)(Qo,{$stack:!0,children:[(0,G.jsx)($o,{children:i(`destination`)}),(0,G.jsxs)(ns,{children:[(0,G.jsx)(rs,{title:o,children:o}),(0,G.jsx)(as,{disabled:S,onClick:()=>void io(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,G.jsxs)(is,{children:[(0,G.jsx)(as,{disabled:S,onClick:n,type:`button`,children:i(`cancel`)}),(0,G.jsx)(os,{disabled:S||!c.trim()||E&&v.length===0,onClick:()=>void ee(),type:`button`,children:i(S?`compressing`:`compress`)})]})]})}),document.body)}var Yo=C.div`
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
`,Xo=C.div`
    width: min(490px, 100%);
    padding: 18px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ze}
`,Zo=C.h2`
    margin: 0 0 18px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,Qo=C.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,$o=C.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,es=C.input`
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
`,ts=C.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,ns=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,rs=C.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,is=C.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 20px;
`,as=C.button`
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
`,os=C(as)`
    border-color: rgba(var(--accent-rgb), 0.45);
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--text-primary);
`;function ss({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=D(),o=(0,V.useRef)(null);return(0,V.useEffect)(()=>{o.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),r()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[r]),(0,vo.createPortal)((0,G.jsx)(ls,{onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,G.jsxs)(us,{role:`alertdialog`,"aria-modal":`true`,children:[(0,G.jsx)(ds,{children:a(`the_program_is_running`)}),(0,G.jsx)(fs,{children:t}),(0,G.jsx)(ps,{children:e.map(e=>(0,G.jsx)(cs,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,G.jsxs)(xs,{children:[(0,G.jsx)(Ss,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,G.jsx)(Ss,{$primary:!0,onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function cs({program:e,title:t}){let n=Be(e.path,!1,!0);return(0,G.jsxs)(ms,{title:e.path,children:[(0,G.jsx)(hs,{children:n?(0,G.jsx)(gs,{alt:``,src:n}):(0,G.jsx)(_s,{})}),(0,G.jsxs)(vs,{children:[(0,G.jsx)(ys,{children:e.name}),(0,G.jsx)(bs,{children:t})]})]})}var ls=C.div`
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
`,us=C.div`
    width: min(520px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ze}
`,ds=C.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,fs=C.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,ps=C.div`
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
`,ms=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,hs=C.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,gs=C.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,_s=C.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,vs=C.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,ys=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,bs=C.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`,xs=C.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,Ss=C.button`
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
`,Cs=new Set([`mp4`,`webm`,`mkv`,`mov`,`m4v`,`avi`,`wmv`,`ogv`]),ws=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),Ts=new Set([`png`,`jpg`,`jpeg`,`jfif`,`jpe`,`gif`,`webp`,`bmp`,`avif`,`ico`,`svg`,`apng`]),Es=new Set([`tif`,`tiff`,`psd`,`psb`,`tga`,`dds`,`hdr`,`exr`,`pcx`,`dib`,`jxl`]),Ds=new Set([...Ts,...Es]),Os=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig`.split(`.`));function ks({info:e,width:t,onWidth:n,open:r=!0,videoAudio:i,videoAutoplay:a,selectionNote:o,emptyNote:s}){let c=D(),[l,u]=(0,V.useState)(!1),[d,f]=(0,V.useState)(!1),[p,m]=(0,V.useState)(!1),[h,g]=(0,V.useState)(0),[_,v]=(0,V.useState)(0),[y,b]=(0,V.useState)(null),[x,S]=(0,V.useState)(!1),[C,w]=(0,V.useState)(!1),T=(0,V.useRef)(null),E=(0,V.useRef)(null),O=(0,V.useRef)(null),k=(0,V.useRef)(null),[ee,te]=(0,V.useState)(()=>{let e=$a(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))}),ne=r?e?.path??null:null,re=ke(ne),ie=e?As(e.name):``,ae=!!e&&!e.isDirectory&&Cs.has(ie),oe=!!e&&!e.isDirectory&&ws.has(ie),A=!!e&&!e.isDirectory&&Ds.has(ie),se=!!e&&!e.isDirectory&&Os.has(ie),j=!!e&&!e.isDirectory&&ie===`pdf`,ce=xe(ae?re:null,512,e?.modified??0),le=A&&Ts.has(ie),ue=xe(A&&!le?re:null,1024,e?.modified??0),de=Me(le?re:null,e?.modified??0,ie),fe=Me(ae||oe?re:null,e?.modified??0,ie),pe=je(j?re:null,e?.modified??0),me=Be(!ae&&!oe&&!A&&!se&&!j?re:null,e?.isDirectory??!1);if((0,V.useEffect)(()=>{u(!1),f(!1),m(!1),g(0),v(0),w(!1)},[ne]),(0,V.useEffect)(()=>{if(!re||!se){b(null),S(!1);return}let e=!0;return S(!0),b(null),_e(re).then(t=>{e&&(b(t),S(!1))},()=>{e&&(b({text:null,truncated:!1,error:c(`could_not_read_this_file`)}),S(!1))}),()=>{e=!1}},[re,se]),!e&&!s)return null;let he=e=>{O.current={x:e.clientX,width:E.current?.getBoundingClientRect().width??t},e.currentTarget.setPointerCapture(e.pointerId)},ge=e=>{let t=O.current;t&&n(Math.max(220,t.width+t.x-e.clientX))},M=e=>{O.current=null,e.currentTarget.releasePointerCapture(e.pointerId)},ve=e=>{k.current={y:e.clientY,height:ee},e.currentTarget.setPointerCapture(e.pointerId)},N=e=>{let t=k.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);te(n),eo(`yafm.preview.media.height`,n)},ye=e=>{k.current=null,e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,G.jsxs)(Ms,{$open:r,children:[r&&(0,G.jsx)(Ns,{onPointerDown:he,onPointerMove:ge,onPointerUp:M,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,G.jsx)(Ps,{ref:E,style:{width:r?t:0},children:(0,G.jsxs)(Fs,{children:[(0,G.jsx)(ui,{size:56}),(0,G.jsx)(`span`,{children:s})]})})]});let P=()=>{let e=T.current;e&&(e.paused?e.play().catch(()=>void 0):e.pause())};return(0,G.jsxs)(Ms,{$open:r,children:[r&&(0,G.jsx)(Ns,{onPointerDown:he,onPointerMove:ge,onPointerUp:M,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,G.jsxs)(Ps,{ref:E,style:{width:r?t:0},children:[(0,G.jsx)(Is,{style:{height:ee},children:ae&&fe&&!l?(0,G.jsxs)(Rs,{onPointerEnter:()=>m(!0),onPointerLeave:()=>m(!1),children:[(0,G.jsx)(`video`,{autoPlay:a,controls:!1,muted:!i,onClick:P,onDurationChange:e=>g(e.currentTarget.duration||0),onError:()=>u(!0),onLoadedMetadata:e=>{g(e.currentTarget.duration||0),v(e.currentTarget.currentTime)},onPause:()=>f(!1),onPlay:()=>f(!0),onTimeUpdate:e=>v(e.currentTarget.currentTime),playsInline:!0,poster:ce??void 0,preload:`metadata`,ref:T,src:fe}),(0,G.jsx)(zs,{$visible:!d,onClick:P,title:c(`play`),type:`button`,children:(0,G.jsx)(ba,{size:28})}),(0,G.jsxs)(Bs,{$visible:p,onClick:e=>e.stopPropagation(),children:[(0,G.jsxs)(Vs,{children:[(0,G.jsx)(`span`,{children:js(_)}),(0,G.jsx)(`span`,{children:js(h)})]}),(0,G.jsx)(Hs,{"aria-label":c(`seek`),max:h||0,min:0,onChange:e=>{let t=T.current;if(!t)return;let n=Number(e.target.value);t.currentTime=n,v(n)},step:.1,type:`range`,value:Math.min(_,h||0)})]})]}):oe&&fe?(0,G.jsx)(`audio`,{controls:!0,src:fe}):A&&(de??ue)?(0,G.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:de??ue}):j&&pe&&!C?(0,G.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>w(!0),src:pe}):j?(0,G.jsx)(di,{size:64}):se?(0,G.jsx)(Us,{children:x||!y?(0,G.jsx)(Gs,{children:c(`loading`)}):y.error?(0,G.jsx)(Gs,{children:y.error}):(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(Ws,{children:y.text}),y.truncated&&(0,G.jsx)(Gs,{children:c(`showing_the_first_256_kb`)})]})}):ae&&ce?(0,G.jsx)(`img`,{alt:``,src:ce}):me?(0,G.jsx)(`img`,{alt:``,src:me}):e.isDirectory?(0,G.jsx)(ui,{size:64}):(0,G.jsx)(di,{size:64})}),(0,G.jsx)(Ls,{onDoubleClick:()=>{te(210),eo(`yafm.preview.media.height`,210)},onPointerDown:ve,onPointerMove:N,onPointerUp:ye,title:c(`drag_to_resize_double_click_to_reset`)}),(0,G.jsxs)(Ks,{children:[(0,G.jsx)(qs,{title:e.path,children:e.name}),o&&(0,G.jsx)(Js,{children:o}),(0,G.jsx)(Ys,{children:e.fields.map(e=>(0,G.jsxs)(Xs,{children:[(0,G.jsx)(Zs,{children:e.label}),(0,G.jsx)(Qs,{title:e.value,children:e.time===void 0?e.value:(0,G.jsx)(Wa,{value:e.time})})]},e.label))})]})]})]})}function As(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}function js(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var Ms=C.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
`,Ns=C.div`
    width: 7px;
    flex-shrink: 0;
    border-left: 1px solid var(--border-color);
    cursor: col-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,Ps=C.aside`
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
`,Fs=C.div`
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
`,Is=C.div`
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
`,Ls=C.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,Rs=C.div`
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
`,zs=C.button`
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
`,Bs=C.div`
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
`,Vs=C.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,Hs=C.input`
    width: 100%;
    height: 12px;
    margin: 0;
    accent-color: var(--accent-primary);
    cursor: pointer;
`,Us=C.div`
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
    overflow: auto;
    padding: 10px 12px;
    background: rgba(var(--bg-rgb), 0.5);
`,Ws=C.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,Gs=C.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,Ks=C.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
`,qs=C.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,Js=C.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,Ys=C.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,Xs=C.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,Zs=C.span`
    color: var(--text-muted);
`,Qs=C.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`,$s=[`quick`,`frequent`,`recent`,`home`,`drives`,`share`,`favorites`],ec=[...$s],tc={quick:`quick_access`,recent:`recent`,frequent:`frequent`,home:`home`,drives:`drives`,share:`shared`,favorites:`favorites`},nc={folder:e=>(0,G.jsx)(ui,{size:e}),home:e=>(0,G.jsx)(li,{size:e}),desktop:e=>(0,G.jsx)(Zi,{size:e}),documents:e=>(0,G.jsx)(Qi,{size:e}),downloads:e=>(0,G.jsx)($i,{size:e}),pictures:e=>(0,G.jsx)(ea,{size:e}),music:e=>(0,G.jsx)(ta,{size:e}),videos:e=>(0,G.jsx)(na,{size:e}),drive:e=>(0,G.jsx)(fi,{size:e}),image:e=>(0,G.jsx)(Li,{size:e}),video:e=>(0,G.jsx)(Ri,{size:e}),audio:e=>(0,G.jsx)(zi,{size:e}),text:e=>(0,G.jsx)(Fi,{size:e}),code:e=>(0,G.jsx)(Ii,{size:e}),clock:e=>(0,G.jsx)(Ti,{size:e}),star:e=>(0,G.jsx)(ra,{size:e}),file:e=>(0,G.jsx)(di,{size:e}),archive:e=>(0,G.jsx)(Bi,{size:e}),pdf:e=>(0,G.jsx)(Vi,{size:e}),executable:e=>(0,G.jsx)(Hi,{size:e}),font:e=>(0,G.jsx)(Ui,{size:e}),database:e=>(0,G.jsx)(Wi,{size:e}),config:e=>(0,G.jsx)(Gi,{size:e}),spreadsheet:e=>(0,G.jsx)(Ki,{size:e}),presentation:e=>(0,G.jsx)(qi,{size:e}),document:e=>(0,G.jsx)(Ji,{size:e}),app:e=>(0,G.jsx)(Pi,{size:e}),gear:e=>(0,G.jsx)(bi,{size:e}),pin:e=>(0,G.jsx)(xi,{size:e}),trash:e=>(0,G.jsx)(ki,{size:e}),overview:e=>(0,G.jsx)(Yi,{size:e}),book:e=>(0,G.jsx)(ia,{size:e}),briefcase:e=>(0,G.jsx)(aa,{size:e}),cloud:e=>(0,G.jsx)(oa,{size:e}),gamepad:e=>(0,G.jsx)(sa,{size:e}),camera:e=>(0,G.jsx)(ca,{size:e}),terminal:e=>(0,G.jsx)(la,{size:e}),server:e=>(0,G.jsx)(ua,{size:e}),package:e=>(0,G.jsx)(da,{size:e}),globe:e=>(0,G.jsx)(fa,{size:e}),heart:e=>(0,G.jsx)(pa,{size:e}),share:e=>(0,G.jsx)(ua,{size:e}),favorites:e=>(0,G.jsx)(pa,{size:e})};function rc(e){return e.startsWith(`folder:`)?`folder`:e.split(`:`)[0]}function ic(e){let t=e?.overviewPanels,n=e?.overviewHidden??[],r=[...new Set(t??$s)].filter(e=>!n.includes(e)&&(e.startsWith(`folder:`)||ec.some(t=>e===t||e.startsWith(`${t}:`)))),i=e?.overviewTitles??{},a=e?.overviewViews??{},o=e?.overviewIcons??{},s=e?.overviewPinned??[`quick`,`frequent`,`recent`,`drives`];return r.map(t=>{let n=rc(t);return{id:t,kind:n,path:n===`folder`?t.slice(7):void 0,places:n===`quick`&&t!==`quick`?e?.panelPlaces?.[t]??[]:void 0,title:i[t]??(n===`folder`?t.slice(7).split(/[\\/]/).filter(Boolean).pop()??t:n===`home`?`home`:`${tc[n]??n}${ac(t)}`),view:a[t]===`grid`?`grid`:a[t]===`list`?`list`:n===`quick`?`grid`:`list`,icon:o[t],pinned:s.includes(t)}})}function ac(e){let t=e.split(`:`);return t.length>1?` ${t[1]}`:``}function oc({panel:e,size:t=16}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=Re(n);if(r)return(0,G.jsx)(`img`,{alt:``,src:r,style:{width:t,height:t,objectFit:`contain`}});let i=e.icon?nc[e.icon]:void 0;if(i)return(0,G.jsx)(G.Fragment,{children:i(t)});switch(e.kind){case`quick`:return(0,G.jsx)(ui,{size:t});case`recent`:return(0,G.jsx)(Ti,{size:t});case`frequent`:return(0,G.jsx)(ra,{size:t});case`drives`:return(0,G.jsx)(fi,{size:t});case`home`:return(0,G.jsx)(li,{size:t});case`share`:return(0,G.jsx)(ua,{size:t});case`favorites`:return(0,G.jsx)(pa,{size:t});default:return(0,G.jsx)(ui,{size:t})}}function sc({place:e,size:t=18}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=Re(n);return r?(0,G.jsx)(`img`,{alt:``,height:t,src:r,style:{objectFit:`contain`},width:t}):e.icon&&nc[e.icon]?(0,G.jsx)(G.Fragment,{children:nc[e.icon](t)}):(0,G.jsx)(ui,{size:t})}var cc=`yafm.colors.saved`,lc=`yafm.colors.history`,uc=24,dc=16,fc=0,pc=new Set;function mc(e){let t=(e??``).trim().replace(/^#/,``).toLowerCase();return!/^[0-9a-f]{3}$/.test(t)&&!/^[0-9a-f]{6}$/.test(t)?null:`#${t.length===3?[...t].map(e=>e+e).join(``):t}`}function hc(e,t){let n=to(e),r=new Set,i=[];for(let e of n??[]){let n=mc(e);if(n&&!r.has(n)&&(r.add(n),i.push(n),i.length>=t))break}return i}function gc(){return hc(cc,uc)}function _c(){return hc(lc,dc)}function vc(){fc+=1;for(let e of pc)e()}function yc(e){let t=mc(e);t&&(no(lc,[t,..._c().filter(e=>e!==t)].slice(0,dc)),vc())}function bc(e){let t=mc(e);t&&(no(cc,[t,...gc().filter(e=>e!==t)].slice(0,uc)),vc())}function xc(e){let t=mc(e);t&&(no(cc,gc().filter(e=>e!==t)),vc())}function Sc(e){return pc.add(e),()=>{pc.delete(e)}}function Cc(){let e=(0,V.useSyncExternalStore)(Sc,()=>fc);return(0,V.useMemo)(()=>({saved:gc(),history:_c()}),[e])}function wc(e){let t=mc(e);return t?{r:Number.parseInt(t.slice(1,3),16),g:Number.parseInt(t.slice(3,5),16),b:Number.parseInt(t.slice(5,7),16)}:null}function Tc({r:e,g:t,b:n}){let r=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function Ec({r:e,g:t,b:n}){let r=e/255,i=t/255,a=n/255,o=Math.max(r,i,a),s=o-Math.min(r,i,a),c=0;return s!==0&&(c=o===r?60*((i-a)/s%6):o===i?60*((a-r)/s+2):60*((r-i)/s+4)),c<0&&(c+=360),{h:c,s:o===0?0:s/o,v:o}}function Dc({h:e,s:t,v:n}){let r=n*t,i=e/60,a=r*(1-Math.abs(i%2-1)),o=n-r,s=0,c=0,l=0;return i<1?[s,c]=[r,a]:i<2?[s,c]=[a,r]:i<3?[c,l]=[r,a]:i<4?[c,l]=[a,r]:i<5?[s,l]=[a,r]:[s,l]=[r,a],{r:(s+o)*255,g:(c+o)*255,b:(l+o)*255}}function Oc({value:e,onChange:t,disabled:n=!1,title:r,ariaLabel:i,variant:a=`dot`}){let o=D(),s=(0,V.useRef)(null),c=(0,V.useRef)(null),l=(0,V.useRef)(null),u=(0,V.useRef)(!1),d=(0,V.useRef)(!1),[f,p]=(0,V.useState)(!1),[m,h]=(0,V.useState)(null),g=wc(e)??{r:0,g:0,b:0},[_,v]=(0,V.useState)(()=>Ec(g)),[y,b]=(0,V.useState)(e),{saved:x,history:S}=Cc(),C=Tc(Dc(_)),w=Dc(_),[T,E]=(0,V.useState)(()=>({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})),O=(0,V.useRef)(C);O.current=C;let k=(0,V.useCallback)(()=>{p(!1),d.current&&=(yc(O.current),!1)},[]),ee=e=>{v(e);let n=Tc(Dc(e));b(n),d.current=!0,t(n)},te=(e,t)=>{E(n=>({...n,[e]:t}));let n=Number(t);t.trim().length===0||!Number.isInteger(n)||n<0||n>255||ee(Ec({...w,[e]:n}))},ne=e=>E(t=>({...t,[e]:String(Math.round(w[e]))}));(0,V.useEffect)(()=>{if(f)return;let t=wc(e);t&&(v(Ec(t)),b(e))},[e,f]),(0,V.useEffect)(()=>{E({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})},[C]),(0,V.useLayoutEffect)(()=>{if(!f||!s.current)return;let e=s.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.left,window.innerWidth-236-8)),n=e.bottom+6+322>window.innerHeight?Math.max(8,e.top-328):e.bottom+6;h({top:n,left:t})},[f]),(0,V.useEffect)(()=>{if(!f)return;let e=e=>{let t=e.target;c.current?.contains(t)||s.current?.contains(t)||k()},t=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),k())};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t,!0),window.addEventListener(`blur`,k),window.addEventListener(`resize`,k),document.addEventListener(`scroll`,k,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t,!0),window.removeEventListener(`blur`,k),window.removeEventListener(`resize`,k),document.removeEventListener(`scroll`,k,!0)}},[f,k]);let re=()=>{if(n)return;if(f){k();return}let t=wc(e);t&&(v(Ec(t)),b(e)),p(!0)},ie=e=>{let t=l.current?.getBoundingClientRect();if(!t)return;let n=Math.max(0,Math.min(1,(e.clientX-t.left)/t.width)),r=1-Math.max(0,Math.min(1,(e.clientY-t.top)/t.height));ee({..._,s:n,v:r})},ae=e=>{let n=wc(e);n&&(v(Ec(n)),b(e),O.current=e,d.current=!1,t(e),yc(e),p(!1))},oe=mc(e)??C;return(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(kc,{$variant:a,"aria-label":i??r,disabled:n,onClick:re,ref:s,title:r,type:`button`,children:(0,G.jsx)(Ac,{$color:oe})}),f&&m&&(0,vo.createPortal)((0,G.jsxs)(jc,{ref:c,style:{top:m.top,left:m.left},children:[(0,G.jsx)(Mc,{$hue:_.h,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),u.current=!0,ie(e)},onPointerMove:e=>{u.current&&ie(e)},onPointerUp:e=>{u.current=!1,e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},ref:l,children:(0,G.jsx)(Nc,{style:{left:`${_.s*100}%`,top:`${(1-_.v)*100}%`,background:oe}})}),(0,G.jsx)(Pc,{"aria-label":o(`color`),max:359,min:0,onChange:e=>ee({..._,h:Number(e.target.value)}),type:`range`,value:Math.round(_.h)}),(0,G.jsxs)(Fc,{children:[(0,G.jsx)(Ic,{"aria-label":o(`hex_color`),maxLength:7,onBlur:()=>b(C),onChange:e=>{let n=e.target.value;b(n);let r=mc(n),i=r?wc(r):null;i&&(v(Ec(i)),d.current=!0,t(r))},spellCheck:!1,value:y}),(0,G.jsx)(Vc,{onClick:()=>bc(C),title:o(`save_color`),type:`button`,children:(0,G.jsx)(gi,{size:11})})]}),(0,G.jsx)(Lc,{children:[`r`,`g`,`b`].map(e=>(0,G.jsxs)(Rc,{children:[(0,G.jsx)(zc,{children:e.toUpperCase()}),(0,G.jsx)(Bc,{"aria-label":e.toUpperCase(),inputMode:`numeric`,maxLength:3,onBlur:()=>ne(e),onChange:t=>te(e,t.target.value),value:T[e]})]},e))}),x.length>0&&(0,G.jsxs)(Hc,{children:[(0,G.jsx)(Uc,{children:o(`saved_colors`)}),(0,G.jsx)(Wc,{children:x.map(e=>(0,G.jsxs)(Gc,{children:[(0,G.jsx)(Kc,{$color:e,onClick:()=>ae(e),title:e,type:`button`}),(0,G.jsx)(qc,{onClick:t=>{t.stopPropagation(),xc(e)},title:o(`remove_saved_color`),type:`button`,children:(0,G.jsx)(ji,{size:8})})]},e))})]}),S.length>0&&(0,G.jsxs)(Hc,{children:[(0,G.jsx)(Uc,{children:o(`color_history`)}),(0,G.jsx)(Wc,{children:S.map(e=>(0,G.jsx)(Kc,{$color:e,onClick:()=>ae(e),title:e,type:`button`},e))})]})]}),document.body)]})}var kc=C.button`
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
`,Ac=C.span`
    width: 70%;
    height: 70%;
    border-radius: inherit;
    background: ${({$color:e})=>e};
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);
`,jc=C.div`
    position: fixed;
    z-index: 3600;
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 236px;
    padding: 8px;
    ${yo}
    ${ze}
`,Mc=C.div`
    position: relative;
    height: 132px;
    border-radius: var(--radius-sm);
    cursor: crosshair;
    touch-action: none;
    background:
        linear-gradient(to top, #000, transparent),
        linear-gradient(to right, #fff, hsl(${({$hue:e})=>e} 100% 50%));
`,Nc=C.span`
    position: absolute;
    width: 12px;
    height: 12px;
    margin: -6px 0 0 -6px;
    border: 2px solid #fff;
    border-radius: 50%;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
    pointer-events: none;
`,Pc=C.input`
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
`,Fc=C.div`
    display: flex;
    gap: 5px;
`,Ic=C.input`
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
`,Lc=C.div`
    display: flex;
    gap: 5px;
`,Rc=C.label`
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
`,zc=C.span`
    color: var(--text-muted);
    font-size: 9px;
`,Bc=C.input`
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
`,Vc=C.button`    display: grid;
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
`,Hc=C.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,Uc=C.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,Wc=C.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
`,Gc=C.div`
    position: relative;
`,Kc=C.button`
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
`,qc=C.button`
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

    ${Gc}:hover & {
        display: grid;
    }

    &:hover {
        color: var(--text-primary);
    }
`,Jc=`#64748b`;function Yc(e){let t=e.replace(`#`,``);if(t.length!==6)return`#f9fafb`;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255>.62?`#0b0f19`:`#f9fafb`}function Xc({x:e,y:t,tags:n,allTags:r,colors:i,onChange:a,onClose:o}){let s=D(),[c,l]=(0,V.useState)(``),[u,d]=(0,V.useState)(`#2dd4bf`),f=(0,V.useRef)(null);(0,V.useEffect)(()=>{let e=e=>{e.target?.closest(`[data-tag-menu]`)||o()},t=e=>{e.key===`Escape`&&o()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`blur`,o),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`blur`,o)}},[o]);let p=[...new Set([...r,...n])].sort((e,t)=>e.localeCompare(t)),m=e=>i[e]??`#64748b`,h=e=>{a(n.includes(e)?n.filter(t=>t!==e):[...n,e])},g=(e,t)=>{a(n,{...i,[e]:t})},_=()=>{let e=c.trim();e.length!==0&&(a(n.includes(e)?n:[...n,e],{...i,[e]:u}),l(``))},v=Math.max(8,Math.min(e,window.innerWidth-272)),y=Math.max(8,Math.min(t+8,window.innerHeight-320));return(0,vo.createPortal)((0,G.jsxs)(Zc,{"data-tag-menu":`true`,ref:f,style:{left:v,top:y},children:[(0,G.jsxs)(Qc,{children:[(0,G.jsx)(`span`,{children:s(`tags`)}),(0,G.jsx)($c,{onClick:o,title:s(`close`),type:`button`,children:(0,G.jsx)(ji,{size:11})})]}),(0,G.jsxs)(el,{children:[p.length===0&&(0,G.jsx)(rl,{children:s(`no_tags_yet`)}),p.map(e=>{let t=m(e),r=n.includes(e);return(0,G.jsxs)(tl,{children:[(0,G.jsx)(Oc,{ariaLabel:s(`color_of_tag`,{tag:e}),title:s(`change_this_tag_s_color`),value:t,onChange:t=>g(e,t)}),(0,G.jsxs)(nl,{$color:t,$ink:Yc(t),$on:r,onClick:()=>h(e),type:`button`,children:[r&&(0,G.jsx)(Ai,{size:11}),(0,G.jsx)(`span`,{children:e})]})]},e)})]}),(0,G.jsxs)(il,{children:[(0,G.jsx)(Oc,{ariaLabel:s(`color_of_the_new_tag`),title:s(`color_of_the_new_tag`),value:u,onChange:d}),(0,G.jsx)(`input`,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_())},placeholder:s(`new_tag`),spellCheck:!1,value:c}),(0,G.jsx)(al,{onClick:_,type:`button`,children:s(`add`)})]})]}),document.body)}var Zc=C.div`
    position: fixed;
    z-index: 80;
    width: 264px;
    padding: 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${ze}
`,Qc=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 7px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-secondary);
`,$c=C.button`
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
`,el=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    max-height: 200px;
    overflow-y: auto;
`,tl=C.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,nl=C.button`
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
`,rl=C.span`
    font-size: 11px;
    color: var(--text-muted);
`,il=C.div`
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
`,al=C.button`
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
`;function ol({path:e,name:t,isDirectory:n,size:r=18}){let i=Be(e,n);return i?(0,G.jsx)(`img`,{alt:``,height:r,src:i,style:{objectFit:`contain`},width:r}):n?(0,G.jsx)(ui,{size:r}):(0,G.jsx)(Fa,{name:Pa(t),size:r})}var sl=`application/x-yafm-paths`,cl=[sl,`text/uri-list`];function ll(e){return e?.types.some(e=>cl.includes(e.toLowerCase()))??!1}function ul(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(sl);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(fl).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var dl=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function fl(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return dl?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function pl(e){return`file:///`+e.replace(/\\/g,`/`).split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`)}function ml(e,t,n=!0){e.dataTransfer.setData(sl,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(pl).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function hl({items:t,clipboardItems:n,clipboardMove:r,visible:i,position:a,currentDirectory:o,onPosition:s,onAdd:c,onRemove:l,onClear:u,onClose:d,onCopyToClipboard:f,onTransfer:p}){let m=D(),[h,g]=(0,V.useState)(()=>new Set),[_,v]=(0,V.useState)(!1),y=(0,V.useRef)(null),b=(0,V.useMemo)(()=>t.filter(e=>h.has(e.path)),[t,h]),x=(0,V.useMemo)(()=>n.filter(e=>h.has(e.path)),[n,h]),S=(0,V.useRef)(null);if((0,V.useEffect)(()=>{if(!i)return;let e=(e,t)=>{let n=S.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&ll(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=ul(t);n.length!==0&&(t.preventDefault(),c(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[i,c]),!i)return null;let C=new Set([...t,...n].map(e=>e.path)),w=C.size>0&&[...C].every(e=>h.has(e)),T=C.size,E=e=>{g(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},O=()=>{g(w?new Set:C)},k=e=>{y.current={x:e.clientX,y:e.clientY,left:a.x,top:a.y},e.currentTarget.setPointerCapture(e.pointerId),v(!0)},ee=e=>{let t=y.current;t&&s({x:Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),y:Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y))})},te=e=>{y.current&&(y.current=null,v(!1),e.currentTarget.releasePointerCapture(e.pointerId))},ne=()=>{let e=b.map(e=>e.path);e.length!==0&&(l(e),g(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},re=()=>{let e=b.map(e=>e.path);e.length!==0&&f(e)},ie=()=>{let e=new Map;for(let t of b)e.set(t.path,!0);for(let t of x)e.has(t.path)||e.set(t.path,r);let t=[...e].filter(([,e])=>e).map(([e])=>e),n=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&p(t,o,!0),n.length>0&&p(n,o,!1),g(new Set)},ae=(t,n)=>{let r=h.has(t.path);return(0,G.jsxs)(Dl,{$checked:r,draggable:!0,onClick:()=>E(t.path),onDragStart:e=>{ml(e,r&&h.size>0?[...new Set([...b,...x].map(e=>e.path))]:[t.path],n)},title:t.path,children:[(0,G.jsx)(Ol,{$checked:r,onClick:e=>{e.stopPropagation(),E(t.path)},type:`button`,children:r&&(0,G.jsx)(Ai,{size:8})}),(0,G.jsx)(ol,{isDirectory:t.isDirectory,name:t.name,path:t.path,size:16}),(0,G.jsxs)(kl,{children:[(0,G.jsx)(Al,{children:t.name}),(0,G.jsx)(jl,{children:e(t.path)})]})]},`${n?`tray`:`clipboard`}:${t.path}`)},oe=e=>{ll(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,G.jsxs)(gl,{$dragging:_,"data-tray":`true`,ref:S,style:{left:a.x,top:a.y},onDragEnter:oe,onDragOver:oe,onDrop:e=>{let{paths:t}=ul(e);t.length>0&&(e.preventDefault(),c(t))},children:[(0,G.jsxs)(_l,{onPointerDown:k,onPointerMove:ee,onPointerUp:te,children:[(0,G.jsxs)(vl,{children:[(0,G.jsx)(da,{size:12}),m(`tray`),(0,G.jsx)(yl,{children:T})]}),(0,G.jsxs)(bl,{onPointerDown:e=>e.stopPropagation(),children:[(0,G.jsx)(xl,{onClick:O,title:m(w?`select_none`:`select_all`),type:`button`,children:m(w?`none`:`all`)}),(0,G.jsx)(xl,{onClick:u,title:m(`remove_everything_from_the_tray`),type:`button`,children:m(`clear`)}),(0,G.jsx)(Sl,{onClick:d,title:m(`hide_the_tray`),type:`button`,children:(0,G.jsx)(ji,{size:10})})]})]}),(0,G.jsxs)(Cl,{children:[(0,G.jsxs)(Tl,{children:[m(`in_this_app`),(0,G.jsx)(yl,{children:t.length})]}),t.length===0&&(0,G.jsx)(wl,{children:m(`drag_files_or_folders_here`)}),t.map(e=>ae(e,!0)),n.length>0&&(0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)(Tl,{$clipboard:!0,children:[m(`clipboard`),(0,G.jsx)(yl,{children:n.length}),r&&(0,G.jsx)(El,{children:m(`cut`)})]}),n.map(e=>ae(e,r))]})]}),(0,G.jsxs)(Ml,{children:[(0,G.jsx)(Nl,{$plain:!0,disabled:b.length===0,onClick:re,title:m(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:m(`to_clipboard`)}),(0,G.jsx)(Nl,{disabled:h.size===0||!o,onClick:ie,type:`button`,children:m(`move_here`)}),(0,G.jsx)(Nl,{$danger:!0,disabled:b.length===0,onClick:ne,type:`button`,children:m(`remove`)})]})]})}var gl=C.div`
    position: fixed;
    z-index: 55;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${yo}
    ${ze}
    overflow: hidden;
    user-select: none;
    cursor: ${({$dragging:e})=>e?`grabbing`:`default`};
    transition: box-shadow 160ms ease;
`,_l=C.div`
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
`,vl=C.span`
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
`,yl=C.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 400;
`,bl=C.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,xl=C.button`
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
`,Sl=C.button`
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
`,Cl=C.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,wl=C.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Tl=C.div`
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
`,El=C.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,Dl=C.div`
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
`,Ol=C.button`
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
`,kl=C.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,Al=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,jl=C.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ml=C.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,Nl=C.button`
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
`,Pl=`yafm://share/`;function Fl(e){return e.toLowerCase().startsWith(Pl)}function Il(e){if(!Fl(e))return null;let[t,n,...r]=e.slice(13).split(`/`);return!t||!n?null:{deviceId:decodeURIComponent(t),shareId:decodeURIComponent(n),path:r.map(decodeURIComponent).join(`/`)}}function Ll(e,t,n=``){let r=`${Pl}${encodeURIComponent(e)}/${encodeURIComponent(t)}`,i=n.split(`/`).filter(Boolean).map(encodeURIComponent).join(`/`);return i.length>0?`${r}/${i}`:r}function Rl(e,t){let n=Il(e);if(!n)return null;let r=t[`${n.deviceId}/${n.shareId}`]?.share??n.shareId,i=n.path.split(`/`).filter(Boolean).join(`/`);return i.length>0?`${r}/${i}`:r}var zl={shares:[],webRunning:!1,webPort:0,urls:[],preferredUrl:null,deviceId:``,deviceName:``,fingerprint:``};async function Bl(){return T.available?await T.request(`share.list`):zl}async function Vl(e,t){return T.available?await T.request(`share.add`,{path:e,mode:t}):zl}async function Hl(e){return T.available?await T.request(`share.remove`,{id:e}):zl}async function Ul(e,t){return T.available?await T.request(`share.mode`,{id:e,mode:t}):zl}async function Wl(){return T.available?(await T.request(`share.peers`)).peers??[]:[]}async function Gl(){return T.available?(await T.request(`share.peers.refresh`)).peers??[]:[]}async function Kl(e,t){T.available&&await T.request(`share.pair.start`,{host:e,port:t})}async function ql(e,t){T.available&&await T.request(`share.pair.respond`,{requestId:e,accept:t})}async function Jl(e,t){T.available&&await T.request(`share.port`,{mode:t,port:e})}async function Yl(e,t=0){let n=Il(e);if(!n||!T.available)throw Error(`This shared folder is only available in the desktop app.`);let r=await T.request(`share.browse`,{deviceId:n.deviceId,shareId:n.shareId,path:n.path,since:t});return{path:Ll(n.deviceId,n.shareId,r.path??n.path),parent:r.parent===null||r.parent===void 0?null:Ll(n.deviceId,n.shareId,r.parent),total:r.entries?.length??0,signature:r.signature??0,unchanged:r.unchanged??!1,entries:r.entries??[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}}}async function Xl(e){let t=Il(e);if(!t||!T.available)throw Error(`This shared file is only available in the desktop app.`);let n=await T.request(`share.download`,{deviceId:t.deviceId,shareId:t.shareId,path:t.path});if(!n.localPath)throw Error(n.error??`The file could not be downloaded.`);return n.localPath}async function Zl(e){await M(await Xl(e))}async function Ql(){return T.available?await T.request(`share.certificate`):null}async function $l(e,t){return await T.request(`share.certificate.import`,{path:e,password:t})}async function eu(){return await T.request(`share.certificate.reset`)}async function tu(){return T.available?(await T.request(`share.devices.clear`)).devices??[]:[]}async function nu(){return T.available?(await T.request(`share.devices.list`)).devices??[]:[]}async function ru(e,t,n){return T.available?(await T.request(`share.devices.set`,{id:e,state:t,permanent:n})).devices??[]:[]}async function iu(e){return T.available?(await T.request(`share.devices.remove`,{id:e})).devices??[]:[]}async function au(){return T.available?(await T.request(`share.access.status`)).hasPassword:!1}async function ou(e){return T.available?(await T.request(`share.access.password`,{password:e})).hasPassword:!1}var su=new Map,cu=new Set,lu=0;function uu(){lu+=1;for(let e of cu)e()}function du(e,t){t?su.set(e,t):su.delete(e),uu()}function fu(e){return su.has(e)}function pu(e,t,n){su.get(e)?.(t,n)}function mu(e){return cu.add(e),()=>cu.delete(e)}function hu(){return lu}function gu(e){return(0,V.useSyncExternalStore)(mu,hu,hu),{available:fu(e),open:(t,n)=>pu(e,t,n)}}function _u(e){return[...su.keys()].filter(t=>t===e||t.startsWith(`${e}:`))}function vu(e){return(0,V.useSyncExternalStore)(mu,hu,hu),{available:_u(e).length>0,open:(t,n)=>{let r=_u(e).at(-1);r&&pu(r,t,n)}}}var yu=60,bu=[{id:`type`,label:`type`,width:150},{id:`size`,label:`size`,width:100},{id:`modified`,label:`modified`,width:150},{id:`created`,label:`created`,width:150},{id:`items`,label:`items`,width:70},{id:`linkCount`,label:`links`,width:70},{id:`linkStatus`,label:`link`,width:90},{id:`tags`,label:`tags`,width:150}],xu=new Set,Su={},Cu=`yafm.columnWidths`,wu=`yafm.reset-column-widths`,Tu=64,Eu=720,Du=160,Ou=190,ku=120;function Au({listing:e,loading:t,error:r,find:i=Dn,view:a,showImages:o,imageStripHeight:s=Ou,onImageStripHeight:c,onSort:l,onSetTags:u,onOpen:f,onOpenFile:p,onSelectEntry:m,onOpenExternally:g,showCheckboxes:_=!0,openOnSingleClick:y=!1,shortcuts:x=pn(),enableShortcuts:S=!0,refreshToken:C=0,onRefresh:w,onRename:T,onClipboardChanged:E,cutPaths:O=xu,onTransfer:k,onAddToTray:ee,platform:te,onAddFavorite:ne,onRemoveFavorite:re,favoritePaths:ie,onExtractArchive:ae,onOpenAsArchive:oe,onAddToStartMenu:A,onPaste:se,confirmDelete:j=!1,previewVideoAudio:ce=!1,previewVideoAutoplay:le=!1,showDetails:ue=!0,onPreviewInfo:de,onActivate:fe,groupOf:pe,onGridScroll:me,gridFooter:he,allowBackgroundMenu:ge=!0,readOnly:M=!1,onSelectionChange:_e,onSelectionCountChange:ve,selectionMenuRequest:N,selectionMenuId:ye,singleSelect:P=!1,pendingRename:be=null,pendingRenameToken:xe=0,selectMatchesToken:Se=0,onLoadMore:Ce,onLoadRest:we,onEnsureComplete:Te,selectAllToken:Ee=0,busyPaths:F=Su}){let I=D(),De=Un(),ke=(0,V.useRef)(null),Ae=(0,V.useRef)(null),je=(0,V.useRef)(null),Me=(0,V.useRef)(null),Ne=(0,V.useRef)(0),Pe=(0,V.useRef)(null),[Fe,Ie]=(0,V.useState)({top:0,height:640}),Le=(0,V.useRef)(null),Re=(0,V.useRef)(null),L=(0,V.useRef)(!1),ze=(0,V.useRef)(!1),Be=(0,V.useRef)(null),Ve=(0,V.useRef)(null),[He,Ue]=(0,V.useState)(null),[We,Ge]=(0,V.useState)(s),[R,qe]=(0,V.useState)(()=>new Set),[Je,Ye]=(0,V.useState)(()=>to(Cu)??{}),Xe=(0,V.useRef)(R),Ze=(0,V.useRef)([]);Xe.current=R,(0,V.useEffect)(()=>_e?.([...R]),[R,_e]),(0,V.useEffect)(()=>ve?.(R.size),[R,ve]),(0,V.useEffect)(()=>{let e=N;if(!e||e.token===et.current)return;et.current=e.token;let t=[...Xe.current].filter(e=>!un(F,e));t.length!==0&&($e({x:e.x,y:e.y,paths:t,background:!1}),ht().then(_t,()=>_t(!1)))},[F,N]);let[Qe,$e]=(0,V.useState)(null),et=(0,V.useRef)(0),[tt,rt]=(0,V.useState)(null),[it,at]=(0,V.useState)(null),[ot,st]=(0,V.useState)(null),ct=(0,V.useRef)(ot);ct.current=ot;let lt=(0,V.useRef)(0),ut=(0,V.useRef)(fe);ut.current=fe;let[ft,pt]=(0,V.useState)(()=>{let e=$a(`yafm.preview.width`,320);return e>=220?e:320}),mt=(0,V.useCallback)(e=>{pt(e),eo(`yafm.preview.width`,e)},[]),[gt,_t]=(0,V.useState)(!1),z=(0,V.useCallback)((e,t)=>{let n=[...Xe.current];n.length!==0&&($e({x:e,y:t,paths:n,background:!1}),ht().then(_t,()=>_t(!1)))},[]);(0,V.useEffect)(()=>{if(ye)return du(ye,R.size>0?z:null),()=>du(ye,null)},[ye,R,z]),(0,V.useEffect)(()=>{qe(new Set),st(null),$e(null),Re.current=null},[e?.path]),(0,V.useEffect)(()=>{Ge(s)},[s]),(0,V.useEffect)(()=>{qe(new Set),st(null),Re.current=null},[C]);let bt=e=>{Le.current={y:e.clientY,height:We},e.currentTarget.setPointerCapture(e.pointerId)},xt=e=>{let t=Le.current;if(!t)return;let n=Math.max(ku,Math.round(window.innerHeight*.7));Ge(Math.min(n,Math.max(ku,t.height+t.y-e.clientY)))},St=e=>{Le.current&&(Le.current=null,e.currentTarget.releasePointerCapture(e.pointerId),c?.(We))},Et=()=>{Ge(Ou),c?.(Ou)},Ot=i.query.length>0,kt=(0,V.useMemo)(()=>bu.filter(e=>a.columns?.includes(e.id)),[a.columns]),At=a.columns?.includes(`linkTarget`)??!1,jt=(0,V.useCallback)(e=>Math.min(Eu,Math.max(Tu,Je[e.id]??e.width)),[Je]),Mt=(0,V.useMemo)(()=>`minmax(160px, 1fr) ${kt.map(e=>`${jt(e)}px`).join(` `)}`.trim(),[kt,jt]),Pt=(0,V.useRef)(null),Ft=(0,V.useRef)(null),It=()=>Math.floor(Ft.current?.getBoundingClientRect().width??Du),Lt=e=>{let t=kt[0];t&&(e.preventDefault(),e.stopPropagation(),Pt.current={left:{id:t.id,start:jt(t)},startX:e.clientX,nameStart:It()})},Rt=(e,t)=>{let n=kt[t],r=kt[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),Pt.current={left:{id:n.id,start:jt(n)},right:{id:r.id,start:jt(r)},startX:e.clientX,nameStart:0})},zt=e=>Ye(t=>{let n={...t};return delete n[e],no(Cu,n),n});(0,V.useEffect)(()=>{let e=e=>{let t=Pt.current;if(!t)return;let n=e.clientX-t.startX;Ye(e=>{if(!t.right){let r=Math.max(0,t.nameStart-Du),i=Math.min(Math.min(Eu,t.left.start+r),Math.max(Tu,t.left.start-n));return e[t.left.id]===i?e:{...e,[t.left.id]:i}}let r=t.left.start+t.right.start,i=Math.min(Eu,Math.max(Tu,t.left.start+n)),a=Math.min(Math.min(Eu,r-Tu),Math.max(Math.max(Tu,r-Eu),i));return{...e,[t.left.id]:a,[t.right.id]:r-a}})},t=()=>{Pt.current&&(Pt.current=null,Ye(e=>(no(Cu,e),e)))};return window.addEventListener(`pointermove`,e),window.addEventListener(`pointerup`,t),window.addEventListener(`pointercancel`,t),()=>{window.removeEventListener(`pointermove`,e),window.removeEventListener(`pointerup`,t),window.removeEventListener(`pointercancel`,t)}},[]),(0,V.useEffect)(()=>{let e=()=>Ye(()=>(no(Cu,{}),{}));return window.addEventListener(wu,e),()=>window.removeEventListener(wu,e)},[]);let Bt=(0,V.useMemo)(()=>({query:i?.query??``,matchCase:i?.matchCase??!1,regex:i?.regex??!1}),[i?.query,i?.matchCase,i?.regex]),Vt=i?.mode??`dim`,Ht=(0,V.useDeferredValue)(Bt),Ut=(0,V.useRef)(null),H=(0,V.useMemo)(()=>{if(!e)return[];let t=e.git?new Map(Object.entries(e.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,n=e.repositories?new Set(e.repositories):null,r=[e.path,e.signature,e.ordered??!1,e.tags,e.git,e.repositories,a.sort===`size`||a.sort===`items`?e.folderSizes:null,a.sort===`size`||a.sort===`items`?e.counts:null,Ot,Ht,Vt,De,a.sort,a.sortDescending,I,O],i=r=>{let i=r.isDirectory?Wn(De,r.fullPath):void 0,a=i?.name||r.name;return{entry:r,place:i,label:a,ranges:Ot?On(a,Ht):null,tags:e.tags[r.name]??[],git:t?.get(r.name.toLowerCase())??null,repository:r.isDirectory&&(n?.has(r.name)??!1),cut:O.has(r.fullPath)}},o=Ut.current,s=o!==null&&r.length===o.shape.length&&r.every((e,t)=>e===o.shape[t]),c=o!==null&&s&&o.entries.length<=e.entries.length&&(o.entries.length===0||o.entries[0]===e.entries[0]&&o.entries[o.entries.length-1]===e.entries[o.entries.length-1]),l=e.ordered&&(a.sort===`modified`||a.sort===`created`),u=Lu(a,e,I),d;if(c&&o!==null){let t=[];for(let n=o.entries.length;n<e.entries.length;n++){let r=i(e.entries[n]);Ot&&Vt!==`dim`&&r.ranges===null||t.push(r)}d=l?t.length===0?o.rows:[...o.rows,...t]:t.length>4e3?Ru([...o.rows,...t],a,e,I):zu(o.rows,t,u)}else{let t=e.entries.map(i).filter(e=>!Ot||Vt===`dim`||e.ranges!==null);d=l?t:Ru(t,a,e,I)}return Ut.current={shape:r,entries:e.entries,rows:d},d},[e?.entries,e?.tags,e?.path,e?.signature,e?.ordered,e?.git,a.sort===`size`||a.sort===`items`?e?.folderSizes:null,a.sort===`size`||a.sort===`items`?e?.counts:null,Ot,Ht,Vt,De,a.sort,a.sortDescending,I,O]);Ze.current=H,(0,V.useEffect)(()=>{Ee!==0&&qe(new Set(Ze.current.map(e=>e.entry.fullPath)))},[Ee]),(0,V.useEffect)(()=>{Se!==0&&qe(new Set(Ze.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[Se]);let Wt=Math.max(40,a.iconSize+20),Gt=(Ce!==void 0||we!==void 0)&&!Ot?Math.max(H.length,e?.total??0):H.length,Kt=Math.min(Math.max(0,Math.floor(Fe.top/Wt)-4),Gt),qt=Math.min(Gt,Kt+Math.ceil(Fe.height/Wt)+10),Jt=Math.min(qt,H.length),Yt=(0,V.useMemo)(()=>H.slice(Math.min(Kt,H.length),Jt),[H,Kt,Jt]),Xt=Math.max(0,qt-Math.max(Kt,H.length));(0,V.useEffect)(()=>{H.length===0||Gt<=H.length||(Kt>=H.length?we?we():Ce?.():qt>=H.length&&Ce?.())},[Ce,we,H.length,Gt,Kt,qt]),(0,V.useEffect)(()=>{let e=Me.current;if(!e||a.mode!==`list`)return;e.scrollTop=0,Ie({top:0,height:e.clientHeight});let t=()=>Ie(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[a.mode]),(0,V.useEffect)(()=>{Ie(e=>({...e,top:0})),Me.current&&(Me.current.scrollTop=0)},[e?.path]),(0,V.useEffect)(()=>{if(i.currentPath){if(a.mode===`list`){let e=H.findIndex(e=>e.entry.fullPath===i.currentPath),t=Me.current;if(e<0||!t)return;let n=e*Wt;(n<t.scrollTop||n+Wt>t.scrollTop+t.clientHeight)&&(t.scrollTop=Math.max(0,n-t.clientHeight/2))}else ke.current?.scrollIntoView({block:`nearest`})}},[i.currentPath,a.mode,H,Wt]);let[Zt,Qt]=(0,V.useState)({section:0,line:0}),[$t,en]=(0,V.useState)({columns:0,header:44,gap:10,margin:22}),tn=(0,V.useRef)(null),nn=a.mode===`grid`,rn=(0,V.useMemo)(()=>{if(!nn)return[];if(!pe)return Hu(H,Vu);let e=[];for(let t of H){let n=pe(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,rows:[t]}):r.rows.push(t)}return e},[H,nn,pe]);(0,V.useLayoutEffect)(()=>{let e=Be.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:$t.margin;en(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,an]=(0,V.useState)(0);(0,V.useEffect)(()=>{let e=Be.current;if(!e||a.mode!==`grid`)return;let t=new ResizeObserver(()=>an(e=>e+1));return t.observe(e),()=>t.disconnect()},[a.mode]);let on=(0,V.useMemo)(()=>{let e=a.gridSize,t=Math.max(1,$t.columns),{header:n,gap:r,margin:i}=$t,o=0;return{items:rn.map((a,s)=>{let c=Math.ceil(a.rows.length/t),l=c===0?0:c*e+(c-1)*r,u={section:a,start:o,height:n+l};return o=u.start+u.height+(s===rn.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:o}},[rn,$t,a.gridSize]),sn=(0,V.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=on;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(Zt.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.rows.length/t)),u=Math.min(Math.max(Zt.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.rows.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,rows:c.section.rows.slice(l,l+d),total:c.section.rows.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[on,Zt]),cn=(0,V.useRef)(null);(0,V.useLayoutEffect)(()=>{let e=Be.current,t=tn.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=td(on,Math.max(0,r-e.clientHeight/2));Qt(e=>e.section===i.section&&e.line===i.line?e:i)},[on.columns,on.tile,on.header,on.gap,on.margin]),(0,V.useLayoutEffect)(()=>{let e=cn.current,t=Be.current,n=tn.current;if(cn.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTop=Math.max(0,r+e.top-t.clientHeight/3)},[Zt]);let ln=(0,V.useRef)(0),dn=(0,V.useCallback)(e=>{ln.current===0&&(ln.current=requestAnimationFrame(()=>{ln.current=0;let t=tn.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=sn;if(r<a-2||r+i*1.5>a+o){let e=td(on,Math.max(0,r-i));Qt(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&Ce?.()}))},[on,sn,Ce]);(0,V.useEffect)(()=>()=>{Ne.current!==0&&cancelAnimationFrame(Ne.current),ln.current!==0&&cancelAnimationFrame(ln.current)},[]);let fn=(0,V.useCallback)(e=>{for(let t=0;t<on.items.length;t++){let r=on.items[t].section.rows.findIndex(t=>n(t.entry.fullPath,e));if(r<0)continue;let i=Math.floor(r/on.columns),a=on.items[t].start+(i>0?on.header+i*(on.tile+on.gap):0);return cn.current={top:a},Qt({section:t,line:i}),!0}return!1},[on]);(0,V.useEffect)(()=>{let e=Ae.current;if(!e||e.length===0)return;let t=e.filter(e=>H.some(t=>n(t.entry.fullPath,e)));if(t.length===0)return;Ae.current=null;let r=t[0],i=H.findIndex(e=>n(e.entry.fullPath,r));qe(new Set(t)),Re.current=r,a.mode===`list`&&Me.current&&i>=0?Me.current.scrollTop=Math.max(0,i*Wt-Me.current.clientHeight/2):fn(r)},[H,Wt,a.mode,fn]),(0,V.useEffect)(()=>{cn.current=null,Qt({section:0,line:0}),Be.current&&(Be.current.scrollTop=0)},[e?.path]),(0,V.useEffect)(()=>{Zt.section<rn.length||(cn.current=null,Qt({section:0,line:0}),Be.current&&(Be.current.scrollTop=0))},[rn.length,Zt.section]),(0,V.useEffect)(()=>{i.currentPath&&a.mode===`grid`&&fn(i.currentPath)},[i.currentPath,fn,a.mode]);let mn=(0,V.useMemo)(()=>o?H.filter(e=>!e.entry.isDirectory&&zn(e.entry.name)):[],[H,o]),hn=mn.length,gn=(0,V.useMemo)(()=>mn.slice(0,yu),[mn]),_n=(0,V.useMemo)(()=>o?Hu(gn,Bu):[],[gn,o]),vn=(0,V.useMemo)(()=>_n.flatMap(e=>e.rows.map(e=>e.entry.fullPath)),[_n]),yn=vn.filter(e=>R.has(e)).length,bn=vn.length>0&&yn===vn.length,Cn=yn>0&&!bn,W=(0,V.useMemo)(()=>H.map(e=>e.entry.fullPath),[H]),wn=(0,V.useMemo)(()=>nn?rn.flatMap(e=>e.rows.map(e=>e.entry.fullPath)):W,[W,nn,rn]),En=H.length>0&&R.size>=H.length,kn=R.size>0&&!En,An=()=>{P||(En?Ln():qe(new Set(W)))},jn=(0,V.useCallback)((e,t)=>{P||e.length===0||(qe(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(Re.current=e[0]??null))},[P]),Mn=e?.path??``,Nn=(0,V.useCallback)((e,t)=>{if(P){Re.current=t,qe(new Set([t]));return}let n=e.ctrlKey||e.metaKey;qe(r=>{if(e.shiftKey&&Re.current!==null){let e=W.indexOf(Re.current),i=W.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(W[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),Re.current=t,e}return Re.current=t,new Set([t])})},[W,P]),Pn=(0,V.useCallback)((e,t)=>{ze.current=!1,Nn(e,t)},[Nn]),Fn=(0,V.useCallback)((e,t)=>{ze.current=!0,Nn(e,t)},[Nn]),In=(0,V.useCallback)(e=>{P?(Re.current=e,qe(new Set([e]))):(Re.current=e,qe(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[P]),Ln=(0,V.useCallback)(()=>{Re.current=null,ze.current=!1,qe(new Set)},[]);(0,V.useEffect)(()=>{if(xe===0||!be||lt.current===xe||!e?.entries.some(e=>e.fullPath===be))return;lt.current=xe,Re.current=be,qe(new Set([be])),st({path:be,value:v(be)});let t=H.findIndex(e=>e.entry.fullPath===be),n=Me.current;if(!(t<0||!n)){if(a.mode===`list`){let e=t*Wt;n.scrollTop=Math.max(0,e-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(be)}"]`)?.scrollIntoView({block:`nearest`})})}},[Me,e,be,xe,Wt,H,a.mode]),(0,V.useEffect)(()=>{if(!ot)return;let e=H.findIndex(e=>e.entry.fullPath===ot.path),t=Me.current;if(!(e<0||!t)){if(a.mode===`list`){let n=e*Wt;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(ot.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[Me,ot,Wt,H,a.mode]);let Rn=(0,V.useCallback)(()=>$e(null),[]),Bn=(0,V.useCallback)((e,t)=>{un(F,e.fullPath)||(e.isDirectory?f(e.fullPath,xn(t)):p?.(e.fullPath,xn(t)))},[F,f,p]),Vn=(0,V.useCallback)((e,t,n)=>{un(F,e.fullPath)||Ue({entry:e,x:t,y:n})},[F]),Hn=(0,V.useRef)(null),Gn=(0,V.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path,r=R.has(n)?[...R]:[n];r.some(e=>un(F,e))?e.preventDefault():ml(e,r)},[F,R]),Kn=(0,V.useCallback)(e=>{if(!ll(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);Hn.current=t?.dataset.directory===`true`?t.dataset.path??Mn:Mn,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[Mn]),qn=(0,V.useCallback)(e=>{if(M)return;let{paths:t,move:n}=ul(e),r=Hn.current??Mn;Hn.current=null,t.length!==0&&k&&(e.preventDefault(),k(t,r,!e.ctrlKey&&n))},[Mn,k,M]),Jn=(0,V.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),M||un(F,t??Mn)||!t&&!ge||t&&un(F,t))return;let n=Xe.current;t&&!n.has(t)&&qe(new Set([t])),t&&(Re.current=t);let r=t?n.has(t)?[...n]:[t]:[];$e({x:e.clientX,y:e.clientY,paths:r,background:!t}),ht().then(_t,()=>_t(!1))},[ge,F,Mn]),Yn=(0,V.useCallback)(()=>w?.(),[w]),Xn=(e,t)=>{Re.current=e,qe(new Set([e])),t&&st({path:e,value:v(e)}),Yn()},Zn=tt&&(0,G.jsx)(Jo,{initialDirectory:Mn,initialName:tt.name,onCancel:()=>rt(null),onCompress:async e=>{let t=await wt(tt.paths,e);return t.cancelled?!0:!t.ok||!t.path?(Oe(t.error??I(`could_not_create_the_archive`)),!1):(Xn(t.path,!1),!0)}}),Qn=async(e,t=!1)=>{let n=e.filter(e=>!un(F,e));if(n.length===0)return;let r=t;if(e.some(Fl)){let t=[];for(let n of e)if(!Fl(n))t.push(n);else{if(Ze.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){Oe(I(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await Xl(n))}catch(e){Oe(e instanceof Error?e.message:I(`the_file_could_not_be_copied`));return}}n=t,r=!1}await Dt(n,r)&&(_t(!0),E?.())},$n=async e=>{if(!e||un(F,e))return;let t=await Nt(e);t.cancelled||(t.ok?(Ae.current=t.created,Yn(),se?.()):Oe(I(`nothing_on_the_clipboard_could_be_pasted_here`)))},er=async(e,t=!1)=>{if(!Mn)return;let n=e===null?await yt(Mn,t):await Ct(Mn,e);!n.ok||n.path===null?Oe(n.error??I(`could_not_create_the_item`)):(Re.current=n.path,qe(new Set([n.path])),st({path:n.path,value:v(n.path)}),Yn())},tr=e=>{un(F,e.fullPath)||(qe(new Set([e.fullPath])),Re.current=e.fullPath,st({path:e.fullPath,value:e.name}))},nr=(0,V.useCallback)(e=>st(t=>t&&{...t,value:e}),[]),rr=(0,V.useCallback)(()=>st(null),[]),ir=(0,V.useCallback)(async()=>{let e=ct.current;if(st(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=Ze.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name||un(F,e.path))return;let r=await B(e.path,t);r.ok?(Ln(),r.path&&T?.(e.path,r.path),Yn(),window.setTimeout(()=>Yn(),250)):Oe(r.error??I(`could_not_rename_the_entry`))},[F,Ln,T,Yn,I]),ar=async(e,t=!1)=>{let n=e.filter(e=>!un(F,e));if(n.length===0||(t||j)&&!await or(n,t))return;let r=t,i=await Tt(n,r);if(!i.ok&&i.needsPermanent){if(!await or(n,!0))return;r=!0,i=await Tt(n,!0)}if(!i.ok&&i.needsRunningConfirm){if(!await sr(n,r,i.running??[],!1))return;i=await Tt(n,r,!0)}if(!i.ok&&!i.needsRunningConfirm&&(i.running?.length??0)>0)await sr(n,r,i.running??[],!0);else if(i.ok)Ln(),Yn();else{if(i.cancelled){Yn();return}Oe(i.error??I(r?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},or=(0,V.useCallback)((e,t)=>new Promise(n=>at({paths:e,permanent:t,resolve:n})),[]),sr=(0,V.useCallback)((e,t,n,r)=>new Promise(i=>at({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),cr=(0,V.useCallback)(e=>{at(t=>(t?.resolve(e),null))},[]),lr=(0,V.useCallback)(()=>ze.current&&Ve.current!==null,[]),ur=(0,V.useCallback)(()=>lr()?vn:wn,[lr,vn,wn]),dr=(0,V.useCallback)(e=>{let t=lr(),n=t?Ve.current:a.mode===`grid`?Be.current:Me.current;if(!n||!t&&a.mode===`list`&&(e===`left`||e===`right`))return;let r=ur();if(r.length===0)return;let i=Re.current&&r.includes(Re.current)?Re.current:R.size===1?[...R][0]:null,o=[...n.querySelectorAll(`[data-path]`)],s=i?o.find(e=>e.dataset.path===i):void 0,c=i?r.indexOf(i):-1,l=e===`left`?-1:1,u;u=s?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:Mu(o,s.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):o[0]?.dataset.path??r[0],u&&(qe(new Set([u])),Re.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[ur,R,lr,a.mode]);(0,V.useEffect)(()=>{if(!S||Qe)return;let e=e=>{if(Tn(e.target))return;ut.current?.();let t=Sn(e),n=[...R],r=n.length===1?H.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),dr(t.slice(5));else if(t===`home`||t===`end`){let n=ur();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];qe(new Set([r])),Re.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else U(x,`copy`,t)&&i(()=>{n.length>0&&Qn(n)}),!M&&U(x,`duplicate`,t)&&i(()=>{n.length!==0&&Mn&&nt(n,Mn,!1).then(e=>{e.ok&&(e.created.length>0&&qe(new Set(e.created)),Yn())})}),U(x,`cut`,t)&&i(()=>{n.length>0&&Qn(n,!0)}),!M&&U(x,`paste`,t)&&i(()=>void $n(Mn)),!M&&U(x,`delete`,t)&&i(()=>{n.length>0&&ar(n)}),!M&&U(x,`deletePermanently`,t)&&i(()=>{n.length>0&&ar(n,!0)}),U(x,`selectAll`,t)&&i(()=>{let e=L.current&&o&&gn.length>0?gn.map(e=>e.entry.fullPath):W;qe(new Set(e)),Te?.(),Re.current=e[0]??null}),U(x,`invertSelection`,t)&&i(()=>{qe(new Set(W.filter(e=>!R.has(e)))),Re.current=W[0]??null}),!M&&U(x,`rename`,t)&&r&&i(()=>void tr(r)),U(x,`open`,t)&&r&&!un(F,r.fullPath)&&i(()=>{r.isDirectory?f(r.fullPath):p?.(r.fullPath)}),!M&&U(x,`newFolder`,t)&&i(()=>void er(null)),!M&&U(x,`terminal`,t)&&i(()=>void vt(Mn)),!M&&U(x,`properties`,t)&&i(()=>void dt(n.length>0?n:Mn?[Mn]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[W,F,Qn,er,Mn,S,Qe,f,p,ur,$n,M,ar,tr,H,R,x,dr]);let fr=it?.running?(0,G.jsx)(ss,{confirmLabel:it.permanent?I(`delete`):I(`move`),message:it.blocked?I(`programs_are_using_target_close_them_and_try_again`,{programs:rd(it.programs),target:it.paths.length===1?I(`this_item`):I(`count_items`,{count:it.paths.length})}):I(`programs_are_using_target_continue`,{programs:rd(it.programs),target:it.paths.length===1?I(`this_item`):I(`count_items`,{count:it.paths.length})}),onCancel:()=>cr(!1),onConfirm:it.blocked?void 0:()=>cr(!0),programs:it.programs??[]}):it?(0,G.jsx)(Ke,{confirmLabel:it.permanent?I(`delete`):I(`move`),danger:it.permanent,message:it.permanent?I(`permanently_delete_target_this_cannot_be_undone`,{target:it.paths.length===1?I(`this_item`):I(`count_items`,{count:it.paths.length})}):I(`move_target_to_the_recycle_bin`,{target:it.paths.length===1?I(`this_item`):I(`count_items`,{count:it.paths.length})}),onCancel:()=>cr(!1),onConfirm:()=>cr(!0),open:!0,title:it.permanent?I(`delete_permanently`):I(`move_to_the_recycle_bin`)}):null,K=(0,V.useMemo)(()=>{if(!e||R.size===0)return null;let t=W.find(e=>R.has(e));return t?H.find(e=>e.entry.fullPath===t)?.entry??null:null},[W,e,H,R]),q=(0,V.useMemo)(()=>{if(!e)return null;let t=e.entries.reduce((t,n)=>t+(n.isDirectory?e.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=e.entries.length;return{name:v(e.path)||e.path,path:e.path,isDirectory:!0,size:t,modified:0,fields:[{label:I(`type`),value:I(`folder`)},{label:I(`location`),value:e.parent??`—`},{label:I(`path`),value:e.path},{label:I(`size`),value:h(t)},{label:I(`items`),value:b(I,n,`k_1_item`,`count_items`)},{label:I(`modified`),value:`—`},{label:I(`created`),value:`—`},{label:I(`attributes`),value:`—`}]}},[e,I]),J=(0,V.useMemo)(()=>{if(!K||!e)return null;let t=K.isDirectory?e.folderSizes[K.name]:void 0,n=e.tags[K.name]??[],r=K.name.lastIndexOf(`.`),i=r>0&&r<K.name.length-1?K.name.slice(r+1).toUpperCase():`—`;return{name:K.name,path:K.fullPath,isDirectory:K.isDirectory,size:K.size,modified:K.modified,created:K.created,fields:[{label:I(`type`),value:La(K.name,K.isDirectory,K.linkTarget,I)},...K.isDirectory&&e.repositories?.includes(K.name)?[{label:I(`git`),value:I(`git_repository`)}]:[],...K.isEncrypted?[{label:I(`encryption`),value:I(`password_required`)}]:[],{label:I(`extension`),value:K.isDirectory?`—`:i},{label:I(`location`),value:e.path},{label:I(`full_path`),value:K.fullPath},{label:I(`size`),value:K.isDirectory?t===void 0?`—`:h(t):h(K.size)},...K.isDirectory?[{label:I(`items`),value:`${e.counts[K.name]??`—`}`}]:[],{label:I(`modified`),value:d(K.modified),time:K.modified},{label:I(`created`),value:d(K.created),time:K.created},{label:I(`link_status`),value:K.linkTarget==null?K.linkCount>1?I(`hard_link`):`—`:K.linkValid?`ok`:I(`broken`)},...K.linkTarget?[{label:I(`target`),value:K.linkTarget}]:[],...K.linkCount>1?[{label:I(`links`),value:String(K.linkCount)}]:[],{label:I(`attributes`),value:[K.isHidden?I(`hidden`):``,K.isSystem?I(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:I(`tags`),value:n.join(`, `)}]:[]]}},[e,K,I]),pr=Qe?.paths.length===1?Qe.paths[0]:null,mr=pr?H.find(e=>e.entry.fullPath===pr)?.entry:void 0,hr=mr?{path:mr.fullPath,isDirectory:mr.isDirectory}:null,gr=(0,V.useMemo)(()=>{let e=new Map(H.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return(Qe?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[Qe,H]),_r=J??q,vr=(0,V.useRef)(de);vr.current=de,(0,V.useEffect)(()=>{vr.current?.(_r)},[de,_r]);let yr=ue&&_r&&(0,G.jsx)(ks,{info:_r,onWidth:mt,selectionNote:R.size>1?b(I,R.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:ce,videoAutoplay:le,width:ft});return r&&!e?(0,G.jsx)(bf,{children:(0,G.jsx)(Sf,{children:r})}):!e&&!t?(0,G.jsx)(bf,{children:(0,G.jsx)(xf,{children:I(`nothing_selected`)})}):a.mode===`grid`?(0,G.jsxs)(Cd,{onPointerDown:fe,children:[(0,G.jsxs)(wd,{children:[(0,G.jsxs)(Md,{ref:Be,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Ln()},onContextMenu:e=>Jn(e),onDragOver:Kn,onDragStart:Gn,onDrop:qn,onScroll:e=>{let t=e.currentTarget;me?.(t),dn(t)},children:[_&&H.length>0&&(0,G.jsxs)(bd,{children:[(0,G.jsx)(vd,{$checked:!P&&En,$partial:!P&&kn,"aria-label":I(En?`select_none`:`select_all`),disabled:P,onClick:e=>{e.stopPropagation(),An()},title:I(En?`select_none`:`select_all`),type:`button`,children:En?(0,G.jsx)(Ai,{size:10}):kn?(0,G.jsx)(yd,{}):null}),(0,G.jsx)(`span`,{children:I(En?`select_none`:`select_all`)})]}),t&&!e?(0,G.jsx)(Rd,{$size:a.gridSize,children:(0,G.jsx)(cd,{size:a.gridSize})}):(0,G.jsxs)(`div`,{ref:tn,children:[(0,G.jsx)(Nd,{"aria-hidden":`true`,style:{height:sn.top}}),(0,G.jsx)(ud,{busyPaths:F,counts:e?.counts,currentPath:Ot?i.currentPath:null,groups:sn.parts,gridSize:a.gridSize,innerRef:ke,onContextMenu:Jn,onOpen:f,onOpenFile:p,onRenameCancel:rr,onRenameChange:nr,onRenameCommit:ir,onSelect:Pn,onToggle:In,onTogglePaths:P?void 0:jn,openOnSingleClick:y,renaming:ot,searching:Ot,selected:R,showCheckboxes:_,showTarget:At}),(0,G.jsx)(Nd,{"aria-hidden":`true`,style:{height:Math.max(0,sn.total-sn.top-sn.height)}})]}),!t&&e&&H.length===0&&(0,G.jsx)(yf,{children:(0,G.jsx)(xf,{children:r??(Ot&&i.mode===`hide`?I(`no_entries_match_the_search`):I(`this_folder_is_empty`))})}),he]}),Qe&&(0,G.jsx)(Mo,{canPaste:gt,directory:Mn,platform:te,allowCompression:!0,menu:Qe,onAddToTray:ee,onAddFavorite:ne,onRemoveFavorite:re,favoritePaths:ie,onExtractArchive:ae,onOpenAsArchive:oe,onAddToStartMenu:A,onArchiveCreated:Xn,gitEntries:e?.git?.entries,onGitChanged:Yn,onClose:Rn,onCompressTo:(e,t)=>rt({paths:e,name:t}),onCopy:Qn,onCreateFile:e=>void er(e),onCreateFolder:e=>void er(null,e),onDelete:ar,onOpen:f,onOpenFile:p,onPaste:$n,onRefresh:Yn,onRename:e=>{let t=H.find(t=>t.entry.fullPath===e)?.entry;t&&tr(t)},shortcuts:x,target:hr,targets:gr}),Zn,fr]}),yr]}):(0,G.jsxs)(Cd,{onPointerDown:fe,children:[(0,G.jsxs)(wd,{children:[(0,G.jsxs)(Td,{onScroll:e=>{Me.current&&Me.current.scrollLeft!==e.currentTarget.scrollLeft&&(Me.current.scrollLeft=e.currentTarget.scrollLeft)},ref:je,style:{gridTemplateColumns:Mt},children:[(0,G.jsxs)(hd,{ref:Ft,children:[_&&(0,G.jsx)(vd,{$checked:!P&&En,$partial:!P&&kn,"aria-label":I(En?`select_none`:`select_all`),disabled:P,onClick:e=>{e.stopPropagation(),An()},title:I(En?`select_none`:`select_all`),type:`button`,children:En?(0,G.jsx)(Ai,{size:10}):kn?(0,G.jsx)(yd,{}):null}),(0,G.jsxs)(Ed,{onClick:()=>l(`name`),type:`button`,children:[I(`name`),ju(a,`name`)]}),(0,G.jsx)(_d,{"aria-label":I(`resize_column`),onDoubleClick:()=>kt[0]&&zt(kt[0].id),onPointerDown:Lt,role:`separator`})]}),kt.map((e,t)=>(0,G.jsxs)(gd,{children:[(0,G.jsxs)(Ed,{onClick:()=>l(e.id),type:`button`,children:[I(e.label),ju(a,e.id)]}),t<kt.length-1&&(0,G.jsx)(_d,{"aria-label":I(`resize_column`),onDoubleClick:()=>zt(e.id),onPointerDown:e=>Rt(e,t),role:`separator`})]},e.id))]}),(0,G.jsxs)(Dd,{onClick:e=>{e.target===e.currentTarget&&Ln()},onContextMenu:e=>Jn(e),onDragOver:Kn,onDragStart:Gn,onDrop:qn,onScroll:e=>{let t=e.currentTarget;je.current&&je.current.scrollLeft!==t.scrollLeft&&(je.current.scrollLeft=t.scrollLeft),Pe.current=t,Ne.current===0&&(Ne.current=requestAnimationFrame(()=>{Ne.current=0;let e=Pe.current;e&&Ie(t=>t.top===e.scrollTop&&t.height===e.clientHeight?t:{top:e.scrollTop,height:e.clientHeight})}))},ref:Me,children:[t&&!e?(0,G.jsx)(od,{template:Mt,columns:kt.length}):(0,G.jsxs)(G.Fragment,{children:[Kt>0&&(0,G.jsx)(`div`,{style:{height:Kt*Wt}}),Yt.map(t=>{let n=t.entry.fullPath;return(0,G.jsx)(fd,{busy:un(F,n),current:Ot&&n===i.currentPath,dim:Ot&&t.ranges===null,height:Wt,iconSize:a.iconSize,innerRef:ke,folderSizes:e.folderSizes,counts:e.counts,tagColors:e.tagColors,onContextMenu:Jn,onOpen:Bn,onRenameCancel:rr,onRenameChange:nr,onRenameCommit:ir,onSelect:Pn,onTagEdit:Vn,onToggle:In,openOnSingleClick:y,renaming:ot?.path===n?{value:ot.value}:null,row:t,selected:R.has(n),showCheckboxes:_,showTarget:At,template:Mt,visible:kt},n)}),Xt>0&&Array.from({length:Xt},(e,t)=>(0,G.jsx)(sd,{height:Wt},`pending-${t}`)),qt<Gt&&(0,G.jsx)(`div`,{style:{height:(Gt-qt)*Wt}})]}),!t&&e&&H.length===0&&(0,G.jsx)(bf,{children:(0,G.jsx)(xf,{children:r??(Ot&&i.mode===`hide`?I(`no_entries_match_the_search`):I(`this_folder_is_empty`))})})]}),o&&mn.length>0&&(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(Od,{onDoubleClick:Et,onPointerDown:bt,onPointerMove:xt,onPointerUp:St,title:I(`drag_to_resize_double_click_to_reset`)}),(0,G.jsxs)(kd,{onPointerEnter:()=>{L.current=!0},onPointerLeave:()=>{L.current=!1},style:{height:We},children:[(0,G.jsxs)(Ad,{children:[_&&!P&&vn.length>0&&(0,G.jsx)(vd,{$checked:bn,$partial:Cn,"aria-label":I(bn?`select_none`:`select_all`),disabled:P,onClick:e=>{e.stopPropagation(),jn(vn,!bn)},title:I(bn?`select_none`:`select_all`),type:`button`,children:bn?(0,G.jsx)(Ai,{size:10}):Cn?(0,G.jsx)(yd,{}):null}),I(`preview`),(0,G.jsx)(jd,{children:hn>yu?`${gn.length} / ${hn}`:hn})]}),(0,G.jsx)(Md,{ref:Ve,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Ln()},onContextMenu:e=>Jn(e),children:(0,G.jsx)(ud,{busyPaths:F,counts:e?.counts,currentPath:Ot?i.currentPath:null,groups:_n,gridSize:a.gridSize,onContextMenu:Jn,onOpen:f,onOpenFile:p,onSelect:Fn,onToggle:In,onTogglePaths:P?void 0:jn,openOnSingleClick:y,searching:Ot,selected:R,showCheckboxes:_,showTarget:At})})]})]}),He&&e&&(0,G.jsx)(Xc,{allTags:e.allTags,colors:e.tagColors,onChange:(e,t)=>u?.(He.entry.name,e,t),onClose:()=>Ue(null),tags:e.tags[He.entry.name]??[],x:He.x,y:He.y}),Qe&&(0,G.jsx)(Mo,{canPaste:gt,directory:Mn,platform:te,allowCompression:!0,menu:Qe,onAddToTray:ee,onAddFavorite:ne,onRemoveFavorite:re,favoritePaths:ie,onExtractArchive:ae,onOpenAsArchive:oe,onAddToStartMenu:A,onArchiveCreated:Xn,gitEntries:e?.git?.entries,onGitChanged:Yn,onClose:Rn,onCompressTo:(e,t)=>rt({paths:e,name:t}),onCopy:Qn,onCreateFile:e=>void er(e),onCreateFolder:e=>void er(null,e),onDelete:ar,onOpen:f,onOpenExternally:g,onOpenFile:p,onSelectEntry:m,onPaste:$n,onRefresh:Yn,onRename:e=>{let t=H.find(t=>t.entry.fullPath===e)?.entry;t&&tr(t)},shortcuts:x,target:hr,targets:gr}),Zn,fr]}),yr]})}function ju(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function Mu(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}var Nu=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function Pu(e,t,n,r){switch(t.sort){case`type`:return La(e.name,e.isDirectory,e.linkTarget,r);case`size`:return e.isDirectory?n.folderSizes[e.name]??0:e.size;case`modified`:return e.modified;case`created`:return e.created;case`items`:return e.isDirectory?n.counts[e.name]??-1:-1;case`linkCount`:return e.linkCount>1?e.linkCount:0;case`linkStatus`:return e.linkTarget==null?e.linkCount>1?2:3:+!e.linkValid;case`tags`:return(n.tags[e.name]??[]).join(`, `);default:return e.name}}function Fu(e,t){return e(t===`move`?`moving`:`deleting`)}function Iu(e,t){if(t===`move`)return e(`this_item_is_being_moved_and_cannot_be_used`);let n=e(t===`recycle`?`moving_to_the_recycle_bin`:`deleting_permanently`);return`${e(`this_item_is_being_deleted_and_cannot_be_used`)} ${n}`}function Lu(e,t,n){return(r,i)=>{if(r.entry.isDirectory!==i.entry.isDirectory)return r.entry.isDirectory?-1:1;let a=Pu(r.entry,e,t,n),o=Pu(i.entry,e,t,n),s=typeof a==`number`&&typeof o==`number`?a-o:Nu.compare(String(a),String(o));return e.sortDescending?-s:s}}function Ru(e,t,n,r){let i=new Map(e.map(e=>[e,Pu(e.entry,t,n,r)]));return[...e].sort((e,n)=>{if(e.entry.isDirectory!==n.entry.isDirectory)return e.entry.isDirectory?-1:1;let r=i.get(e),a=i.get(n),o=typeof r==`number`&&typeof a==`number`?r-a:Nu.compare(String(r),String(a));return t.sortDescending?-o:o})}function zu(e,t,n){if(t.length===0)return e;let r=[...t].sort(n),i=[...e];for(let e of r){let t=0,r=i.length;for(;t<r;){let a=t+r>>>1;n(i[a],e)<=0?t=a+1:r=a}i.splice(t,0,e)}return i}var Bu=In.map(({kind:e,label:t})=>({id:e,label:t,match:t=>!t.entry.isDirectory&&Rn(t.entry.name)===e})),Vu=[{id:`folders`,label:`folders`,match:e=>e.entry.isDirectory},...Bu.filter(e=>e.id===`image`||e.id===`video`),{id:`files`,label:`other_files`,match:()=>!0}];function Hu(e,t){let n=t.map(e=>({id:e.id,label:e.label,rows:[]}));for(let r of e){let e=t.findIndex(e=>e.match(r));e>=0&&n[e].rows.push(r)}return n.filter(e=>e.rows.length>0)}function Uu(e){return Math.max(24,Math.min(e-56,160))}function Wu(e,t,n,r,i){switch(e){case`type`:return La(t.name,t.isDirectory,t.linkTarget,i);case`size`:return id(t,n);case`modified`:return d(t.modified);case`created`:return d(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function Gu(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function Ku(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(Gu(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function qu(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function Ju(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function Yu(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(Gu(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${Ju(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${Ju(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function Xu(e,t){return`${e(`git_changes_inside`)}\n${Yu(e,t)}`}function Zu({name:e,ranges:t}){if(!t||t.length===0)return(0,G.jsx)(G.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,G.jsx)(vf,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,G.jsx)(G.Fragment,{children:n})}var Qu=new WeakMap,$u=new Map;function ed(e){let t=$u.get(e);return t||(t=new IntersectionObserver(e=>{for(let n of e){if(!n.isIntersecting)continue;let e=Qu.get(n.target);Qu.delete(n.target),t?.unobserve(n.target),e?.()}},{rootMargin:e}),$u.set(e,t)),t}function td(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.rows.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function nd(e,t,n){let r=ed(n);return Qu.set(e,t),r.observe(e),()=>{Qu.delete(e),r.unobserve(e)}}function rd(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function id(e,t){if(!e.isDirectory)return h(e.size);let n=t[e.name];return n===void 0?`—`:h(n)}function ad({entry:e,size:t=18}){let n=D(),r=(0,V.useRef)(null),[i,a]=(0,V.useState)(!1);(0,V.useEffect)(()=>{if(i)return;let e=r.current;if(e){if(!(`IntersectionObserver`in window))a(!0);else return nd(e,()=>a(!0),`250px`)}},[i]);let o=Be(i?e.fullPath:null,e.isDirectory,t>32),s=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,c=Re(s);return(0,G.jsxs)(pd,{$size:t,ref:r,children:[e.iconSource?.startsWith(`icon:`)?(0,G.jsx)(Fa,{name:e.iconSource.slice(5),size:t}):c?(0,G.jsx)(`img`,{alt:``,height:t,src:c,width:t}):o?(0,G.jsx)(`img`,{alt:``,height:t,src:o,width:t}):e.isDirectory?(0,G.jsx)(ui,{size:t}):(0,G.jsx)(Fa,{name:Pa(e.name),size:t}),e.isEncrypted&&(0,G.jsx)(md,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,G.jsx)(wa,{size:Math.max(8,Math.round(t*.52))})})]})}function od({template:e,columns:t}){return(0,G.jsx)(G.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,G.jsxs)(zd,{style:{gridTemplateColumns:e},children:[(0,G.jsxs)(Ud,{children:[(0,G.jsx)(Vd,{style:{flexShrink:0,height:18,width:18}}),(0,G.jsx)(Vd,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,G.jsx)(Vd,{style:{width:t%2==0?44:92}},t))]},r))})}function sd({height:e}){return(0,G.jsxs)(Bd,{style:{height:e},children:[(0,G.jsx)(Vd,{style:{flexShrink:0,height:18,width:18}}),(0,G.jsx)(Vd,{style:{width:`34%`}})]})}function cd({size:e}){return(0,G.jsx)(G.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,G.jsxs)(ff,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,G.jsx)(pf,{children:(0,G.jsx)(Vd,{style:{height:e,width:e}})}),(0,G.jsx)(hf,{children:(0,G.jsx)(Vd,{style:{height:9,width:`${t}%`}})})]},n))})}var ld=(0,V.memo)(function({row:e,busy:t,current:n,dim:r,iconSize:i,itemCount:a,showTarget:o,innerRef:s,selected:c,showCheckboxes:l,openOnSingleClick:u,renaming:d,onRenameChange:f,onRenameCommit:p,onRenameCancel:m,onSelect:g,onToggle:_,onContextMenu:v,onOpen:y,onOpenFile:b}){let x=D(),S=Un(),C=!e.entry.isDirectory&&zn(e.entry.name),w=(0,V.useRef)(null),[T,E]=(0,V.useState)(!1);(0,V.useEffect)(()=>{if(!C||T)return;let e=w.current;if(e){if(!(`IntersectionObserver`in window))E(!0);else return nd(e,()=>E(!0),`400px`)}},[C,T]);let O=xe(C&&T?e.entry.fullPath:null,192,e.entry.modified),[k,ee]=(0,V.useState)(!1),te=C&&O!==null&&!k,ne=e.entry.fullPath,re=n=>{t||(e.entry.isDirectory?y(ne,xn(n)):b?.(ne,xn(n)))};return(0,G.jsxs)(ff,{$busy:t!==null,$current:n,$dim:r,$image:te,$selected:c,onClick:e=>{g(e,ne),u&&re(e)},onContextMenu:e=>v(e,ne),onDoubleClick:e=>{u||re(e)},ref:e=>{w.current=e,n&&s&&(s.current=e)},title:e.entry.name,"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":ne,draggable:!d&&!t,children:[l&&(0,G.jsx)(Sd,{$checked:c,onClick:e=>{e.stopPropagation(),_(ne)},onDoubleClick:e=>e.stopPropagation(),title:x(c?`deselect`:`select`),type:`button`,children:c&&(0,G.jsx)(Ai,{size:10})}),(0,G.jsxs)(pf,{children:[te?(0,G.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>ee(!0),src:O}):(0,G.jsx)(mf,{children:e.place&&S.useIcons?(0,G.jsx)(sc,{place:e.place,size:i}):(0,G.jsx)(ad,{entry:e.entry,size:i})}),e.git&&(0,G.jsx)($d,{code:e.git,mark:!0,title:e.entry.isDirectory?Xu(x,e.git):Yu(x,e.git)}),e.repository&&(0,G.jsx)(Yd,{title:x(`git_repository`),children:(0,G.jsx)(wi,{size:9})})]}),(0,G.jsxs)(hf,{children:[d?(0,G.jsx)(dd,{onCancel:()=>m?.(),onChange:e=>f?.(e),onCommit:()=>p?.(),value:d.value}):(0,G.jsx)(gf,{$broken:e.entry.linkValid===!1,children:(0,G.jsx)(Zu,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,G.jsxs)(Gd,{title:x(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,G.jsx)(wa,{size:9}),x(`encrypted`)]}),t&&(0,G.jsxs)(Kd,{title:Iu(x,t),children:[(0,G.jsx)(qd,{}),Fu(x,t)]}),e.cut&&(0,G.jsxs)(rf,{title:x(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,G.jsx)(_a,{size:9}),x(`cut`)]}),(0,G.jsx)(_f,{children:e.entry.isDirectory?a===void 0?La(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,x):x(`type_count_items`,{type:La(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,x),count:a}):x(`type_size`,{type:La(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,x),size:h(e.entry.size)})}),o&&e.entry.linkTarget&&(0,G.jsxs)(of,{$block:!0,$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,G.jsx)(ja,{size:9}),(0,G.jsx)(`span`,{children:e.entry.linkTarget})]})]})]})});function ud({busyPaths:e,groups:t,gridSize:n,counts:r,showTarget:i,searching:a,currentPath:o,innerRef:s,selected:c,showCheckboxes:l,openOnSingleClick:u,renaming:d,onSelect:f,onToggle:p,onTogglePaths:m,onContextMenu:h,onOpen:g,onOpenFile:_,onRenameChange:v,onRenameCommit:y,onRenameCancel:b}){let x=D();return(0,G.jsx)(G.Fragment,{children:t.map(t=>{let S=t.rows.map(e=>e.entry.fullPath),C=S.filter(e=>c.has(e)).length,w=S.length>0&&C===S.length,T=C>0&&!w,E=t.total!==void 0&&t.rows.length<t.total;return(0,G.jsxs)(Pd,{children:[t.headerShown!==!1&&(0,G.jsxs)(Fd,{children:[l&&m&&!E&&S.length>0&&(0,G.jsx)(vd,{$checked:w,$partial:T,"aria-label":x(w?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),m(S,!w)},title:x(w?`select_none`:`select_all`),type:`button`,children:w?(0,G.jsx)(Ai,{size:10}):T?(0,G.jsx)(yd,{}):null}),x(t.label),(0,G.jsx)(Id,{children:t.total??t.rows.length}),(0,G.jsx)(Ld,{})]}),(0,G.jsx)(Rd,{$size:n,children:t.rows.map(t=>(0,G.jsx)(ld,{busy:un(e,t.entry.fullPath),current:a&&t.entry.fullPath===o,dim:a&&t.ranges===null,iconSize:Uu(n),innerRef:s,itemCount:r?.[t.entry.name],onContextMenu:h,onOpen:g,onOpenFile:_,onSelect:f,onToggle:p,openOnSingleClick:u,onRenameCancel:b,onRenameChange:v,onRenameCommit:y,renaming:d?.path===t.entry.fullPath?d:null,row:t,selected:c.has(t.entry.fullPath),showCheckboxes:l,showTarget:i},t.entry.fullPath))})]},t.id)})})}function dd({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,V.useRef)(null);return(0,V.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,G.jsx)(af,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var fd=(0,V.memo)(function({row:e,busy:t,current:n,dim:r,selected:i,showCheckboxes:a,showTarget:o,openOnSingleClick:s,iconSize:c,height:l,template:u,visible:d,folderSizes:f,counts:p,tagColors:m,innerRef:h,renaming:g,onSelect:_,onToggle:v,onContextMenu:y,onOpen:b,onTagEdit:x,onRenameChange:S,onRenameCommit:C,onRenameCancel:w}){let T=D(),E=Un(),O=e.entry.fullPath;return(0,G.jsxs)(Hd,{$busy:t!==null,$current:n,$dim:r,$height:l,$hidden:e.entry.isHidden,$selected:i,onClick:n=>{_(n,O),s&&!t&&b(e.entry,n)},onContextMenu:e=>y(e,O),onDoubleClick:n=>{!s&&!t&&b(e.entry,n)},ref:n?h:void 0,style:{gridTemplateColumns:u},"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":O,draggable:!g&&!t,children:[(0,G.jsxs)(Ud,{children:[a&&(0,G.jsx)(xd,{$checked:i,onClick:e=>{e.stopPropagation(),v(O)},onDoubleClick:e=>e.stopPropagation(),title:T(i?`deselect`:`select`),type:`button`,children:i&&(0,G.jsx)(Ai,{size:10})}),e.place&&E.useIcons?(0,G.jsx)(pd,{children:(0,G.jsx)(sc,{place:e.place,size:c})}):(0,G.jsx)(ad,{entry:e.entry,size:c}),g?(0,G.jsx)(dd,{onCancel:w,onChange:S,onCommit:C,value:g.value}):(0,G.jsx)(Wd,{$broken:e.entry.linkValid===!1,title:e.entry.name,children:(0,G.jsx)(Zu,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,G.jsxs)(Gd,{title:T(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,G.jsx)(wa,{size:9}),T(`encrypted`)]}),t&&(0,G.jsxs)(Kd,{title:Iu(T,t),children:[(0,G.jsx)(qd,{}),Fu(T,t)]}),e.git&&(0,G.jsx)($d,{code:e.git,title:e.entry.isDirectory?Xu(T,e.git):Yu(T,e.git)}),e.repository&&(0,G.jsxs)(Jd,{title:T(`git_repository`),children:[(0,G.jsx)(wi,{size:9}),T(`git`)]}),e.cut&&(0,G.jsxs)(rf,{title:T(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,G.jsx)(_a,{size:9}),T(`cut`)]}),o&&e.entry.linkTarget&&(0,G.jsxs)(of,{$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,G.jsx)(ja,{size:9}),(0,G.jsx)(`span`,{children:e.entry.linkTarget})]})]}),d.map(t=>(0,G.jsx)(sf,{children:t.id===`tags`?(0,G.jsx)(cf,{onClick:t=>{t.stopPropagation(),x(e.entry,t.clientX,t.clientY)},title:T(`edit_tags`),type:`button`,children:e.tags.length>0?e.tags.map(e=>{let t=m?.[e]??`#64748b`;return(0,G.jsx)(lf,{$color:t,$ink:Yc(t),children:e},e)}):(0,G.jsx)(uf,{children:`+`})}):t.id===`linkStatus`&&e.entry.linkValid===!1?(0,G.jsx)(df,{children:T(`broken`)}):t.id===`modified`?(0,G.jsx)(Wa,{value:e.entry.modified}):t.id===`created`?(0,G.jsx)(Wa,{value:e.entry.created}):Wu(t.id,e.entry,f,p,T)},t.id))]})}),pd=C.span`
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
`,md=C.span`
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
`,hd=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,gd=C.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,_d=C.span`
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
`,vd=C.button`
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
`,yd=C.span`
    width: 7px;
    height: 2px;
    border-radius: 1px;
    background: #fff;
`,bd=C.div`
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
`,xd=C.button`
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
`,Sd=C(xd)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,Cd=C.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,wd=C.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,Td=C.div`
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
`,Ed=C.button`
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
`,Dd=C.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,Od=C.div`
    height: 6px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.35);
    }
`,kd=C.div`
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    min-height: 0;
    background: rgba(var(--bg-rgb), 0.42);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,Ad=C.div`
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
`,jd=C.span`
    font-family: var(--font-mono);
    font-size: 9px;
`,Md=C.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    /* The window is placed by the grid itself; the browser must not move it a second time. */
    overflow-anchor: none;
    padding: 12px 14px 24px;
`,Nd=C.div`
    flex: none;
`,Pd=C.section`
    & + & {
        margin-top: 22px;
    }
`,Fd=C.h3`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-muted);
`,Id=C.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,Ld=C.span`
    flex: 1;
    height: 1px;
    background: linear-gradient(to right, var(--border-color), transparent);
`,Rd=C.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(${({$size:e})=>e+42}px, 1fr));
    grid-auto-rows: ${({$size:e})=>e}px;
    gap: 10px;
    align-content: start;
`,zd=C.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,Bd=C.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,Vd=C.span`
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
`,Hd=C.div`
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
`,Ud=C.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,Wd=C.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`,Gd=C.span`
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
`,Kd=C.span`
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
`,qd=C.span`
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
`,Jd=C.span`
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
`,Yd=C.span`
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
`;function Xd(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function Zd(e){return`color-mix(in srgb, ${Xd(e)} 62%, var(--text-primary))`}function Qd(e,t){return`color-mix(in srgb, ${Xd(e)} ${t}%, transparent)`}function $d({code:e,title:t,mark:n=!1}){let r=n?nf:tf;return(0,G.jsx)(ef,{$mark:n,title:t,children:Ku(e).map(t=>(0,G.jsx)(r,{$tone:qu(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var ef=C.span`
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
`,tf=C.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Qd(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>Qd(e,12)};
    color: ${({$tone:e})=>Zd(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,nf=C.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Qd(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>Qd(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>Zd(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,rf=C.span`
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
`,af=C.input`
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
`,of=C.span`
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
`,sf=C.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,cf=C.button`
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
`,lf=C.span`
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
`,uf=C.span`
    color: var(--text-muted);
    font-size: 11px;
`,df=C.span`
    color: #fca5a5;
`,ff=C.div`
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
`,pf=C.div`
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
`,mf=C.span`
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
`,hf=C.div`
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
`,gf=C.span`
    width: 100%;
    overflow: hidden;
    color: ${({$broken:e})=>e?`#f87171`:`var(--text-secondary)`};
    text-align: left;
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`,_f=C.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,vf=C.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,yf=C.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,bf=C.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,xf=C.p`
    font-size: 13px;
    color: var(--text-muted);
`,Sf=C.p`
    max-width: 620px;
    font-family: var(--font-mono);
    font-size: 12px;
    color: #fca5a5;
    text-align: center;
    word-break: break-word;
`,Cf=50,wf=160;function Tf({git:e}){let t=D(),n=(0,V.useRef)(null),r=(0,V.useRef)(null),i=(0,V.useRef)(0),a=(0,V.useRef)(!1),[o,s]=(0,V.useState)(!1),[c,l]=(0,V.useState)(null),[u,d]=(0,V.useState)([]),[f,p]=(0,V.useState)(!1),[m,h]=(0,V.useState)(!1),[g,_]=(0,V.useState)(null),v=Ef(e),y=e.detached?t(`git_detached`):e.branch||t(`git`),x=(0,V.useCallback)(async(e,n,r)=>{if(!r&&a.current)return;a.current=!0;let o=++i.current;h(!0),_(null);try{let t=await so(e,n,Cf);if(o!==i.current)return;d(e=>r?t.commits:[...e,...t.commits]),p(t.hasMore)}catch(e){o===i.current&&_(e instanceof Error?e.message:t(`git_log_failed`))}finally{o===i.current&&(a.current=!1,h(!1))}},[t]),S=()=>{let t=n.current?.getBoundingClientRect();t&&(l({right:window.innerWidth-t.right,bottom:window.innerHeight-t.top+8}),s(!0),d([]),p(!1),a.current=!1,x(e.root,0,!0))},C=(0,V.useCallback)(()=>s(!1),[]),w=(0,V.useCallback)(()=>{f&&!a.current&&x(e.root,u.length,!1)},[u.length,e.root,f,x]);(0,V.useEffect)(()=>{if(!o)return;let e=e=>{let t=e.target;t instanceof Element&&(t.closest(`[data-git-panel]`)||t.closest(`[data-git-chip]`))||C()},t=e=>{e.key===`Escape`&&C()},n=()=>C();return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`resize`,n),window.addEventListener(`blur`,n),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`resize`,n),window.removeEventListener(`blur`,n)}},[o,C]),(0,V.useEffect)(()=>{s(!1)},[e.root]),(0,V.useEffect)(()=>{let e=r.current;o&&e&&f&&!m&&e.scrollHeight<=e.clientHeight+4&&w()},[o,u.length,f,m,w]);let T=v===`pending`?[e.ahead>0?t(`git_ahead`,{count:e.ahead}):``,e.behind>0?t(`git_behind`,{count:e.behind}):``].filter(Boolean).join(` · `):t(v===`synced`?`git_synced`:`git_no_upstream`);return(0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)(Nf,{$open:o,$state:v,"aria-expanded":o,"data-git-chip":!0,onClick:()=>o?C():S(),ref:n,title:[y,T,e.changed>0?b(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`):``,e.root].filter(Boolean).join(`
`),type:`button`,children:[(0,G.jsx)(wi,{size:11}),(0,G.jsx)(Pf,{children:y}),v===`synced`&&(0,G.jsx)(If,{$state:`synced`,title:t(`git_synced`),children:(0,G.jsx)(Ai,{size:9})}),v===`pending`&&(0,G.jsxs)(G.Fragment,{children:[e.ahead>0&&(0,G.jsxs)(If,{$state:`pending`,children:[`↑`,e.ahead]}),e.behind>0&&(0,G.jsxs)(If,{$state:`pending`,children:[`↓`,e.behind]})]}),v===`local`&&(0,G.jsx)(Ff,{title:t(`git_no_upstream`)}),e.changed>0&&(0,G.jsx)(Lf,{children:e.changed})]}),o&&c&&(0,vo.createPortal)((0,G.jsxs)(Rf,{$bottom:c.bottom,$right:c.right,"aria-label":t(`git`),"data-git-panel":!0,role:`dialog`,children:[(0,G.jsxs)(zf,{children:[(0,G.jsxs)(Bf,{children:[(0,G.jsx)(wi,{size:12}),t(`git`)]}),(0,G.jsx)(Vf,{"aria-label":t(`close`),onClick:C,title:t(`close`),type:`button`,children:(0,G.jsx)(ji,{size:10})})]}),(0,G.jsx)(Hf,{title:e.root,children:e.root}),(0,G.jsxs)(Uf,{children:[(0,G.jsxs)(Wf,{title:y,children:[(0,G.jsx)(wi,{size:10}),y]}),e.upstream&&(0,G.jsxs)(Gf,{children:[`→ `,e.upstream]}),(0,G.jsxs)(Kf,{$state:v,children:[v===`synced`&&(0,G.jsx)(Ai,{size:9}),T]})]}),e.changed>0&&(0,G.jsxs)(qf,{children:[(0,G.jsx)(Jf,{}),b(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`)]}),(0,G.jsxs)(Yf,{children:[t(`commits`),u.length>0&&(0,G.jsxs)(Xf,{children:[u.length,f?`+`:``]})]}),(0,G.jsxs)(Zf,{onScroll:e=>{let t=e.currentTarget;t.scrollTop+t.clientHeight>=t.scrollHeight-wf&&w()},ref:r,children:[u.length===0&&!g&&(0,G.jsx)(sp,{children:t(m?`git_loading_commits`:`no_commits_yet`)}),u.map(e=>(0,G.jsx)(Of,{commit:e},e.hash)),m&&u.length>0&&(0,G.jsx)(up,{children:t(`git_loading_commits`)}),g&&(0,G.jsxs)(cp,{children:[(0,G.jsx)(`span`,{children:g}),(0,G.jsx)(lp,{onClick:()=>void x(e.root,u.length,u.length===0),type:`button`,children:t(`refresh`)})]})]})]}),document.body)]})}function Ef(e){return e.upstream?e.ahead>0||e.behind>0?`pending`:`synced`:`local`}function Df(e){return(e.refs??``).split(`,`).map(e=>e.trim()).filter(Boolean)}function Of({commit:e}){let t=Df(e),n=t.slice(0,2);return(0,G.jsxs)(Qf,{children:[(0,G.jsxs)($f,{children:[(0,G.jsx)(ep,{title:e.hash,children:e.short}),(0,G.jsx)(tp,{title:e.subject,children:e.subject})]}),(0,G.jsxs)(np,{children:[(0,G.jsx)(`span`,{children:e.author}),(0,G.jsx)(rp,{children:`·`}),(0,G.jsx)(Wa,{value:Date.parse(e.date)}),n.length>0&&(0,G.jsxs)(ip,{children:[n.map(e=>(0,G.jsx)(ap,{title:e,children:e},e)),t.length>n.length&&(0,G.jsxs)(op,{children:[`+`,t.length-n.length]})]})]})]})}function kf(e){return`color-mix(in srgb, ${e} 62%, var(--text-primary))`}function Af(e,t){return`color-mix(in srgb, ${e} ${t}%, transparent)`}var jf=`#58c982`,Mf=`#e7b341`,Nf=C.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: 280px;
    padding: 1px 8px;
    border: 1px solid ${({$state:e})=>e===`synced`?Af(jf,50):Af(Mf,55)};
    border-radius: 999px;
    background: ${({$state:e})=>e===`synced`?Af(jf,10):Af(Mf,12)};
    color: var(--text-secondary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    svg {
        flex-shrink: 0;
        color: ${({$state:e})=>kf(e===`synced`?jf:Mf)};
    }

    &:hover {
        border-color: ${({$state:e})=>e===`synced`?Af(jf,70):Af(Mf,75)};
        color: var(--text-primary);
    }

    ${({$open:e})=>e&&`background: rgba(var(--accent-rgb), 0.16); border-color: var(--border-color-focus);`}
`,Pf=C.span`
    overflow: hidden;
    max-width: 170px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ff=C.span`
    width: 5px;
    height: 5px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${kf(Mf)};
`,If=C.span`
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    color: ${({$state:e})=>kf(e===`synced`?jf:Mf)};
`,Lf=C.span`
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
`,Rf=C.div`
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
    ${yo}
    ${Se}
`,zf=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-shrink: 0;
    padding: 10px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,Bf=C.span`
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
`,Vf=C.button`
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
`,Hf=C.div`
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
`,Uf=C.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
    flex-shrink: 0;
    padding: 8px 12px;
    border-bottom: 1px solid var(--border-color);
`,Wf=C.span`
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
`,Gf=C.span`
    overflow: hidden;
    max-width: 150px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Kf=C.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-left: auto;
    padding: 1px 8px;
    border-radius: 999px;
    border: 1px solid ${({$state:e})=>e===`synced`?Af(jf,50):Af(Mf,55)};
    background: ${({$state:e})=>e===`synced`?Af(jf,10):Af(Mf,12)};
    color: ${({$state:e})=>kf(e===`synced`?jf:Mf)};
    font-size: 9.5px;
    font-weight: 600;
    white-space: nowrap;

    svg {
        flex-shrink: 0;
    }
`,qf=C.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    padding: 6px 12px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-size: 10px;
`,Jf=C.span`
    width: 6px;
    height: 6px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);
`,Yf=C.div`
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
`,Xf=C.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--bg-rgb), 0.55);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8.5px;
    letter-spacing: 0;
`,Zf=C.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 0 6px;
`,Qf=C.div`
    padding: 6px 7px;
    border-radius: var(--radius-sm);

    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,$f=C.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,ep=C.span`
    flex-shrink: 0;
    padding: 0 4px;
    border: 1px solid rgba(var(--accent-rgb), 0.22);
    border-radius: 3px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    line-height: 15px;
`,tp=C.span`
    overflow: hidden;
    min-width: 0;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,np=C.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 3px;
    min-width: 0;
    color: var(--text-muted);
    font-size: 9.5px;
    white-space: nowrap;
`,rp=C.span`
    opacity: 0.6;
`,ip=C.span`
    display: inline-flex;
    gap: 4px;
    overflow: hidden;
    margin-left: auto;
`,ap=C.span`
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
`,op=C.span`
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
`,sp=C.p`
    margin: 0;
    padding: 22px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,cp=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 14px 12px;
    color: #f07171;
    font-size: 10.5px;
`,lp=C.button`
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
`,up=C.div`
    padding: 9px 8px 12px;
    color: var(--text-muted);
    font-size: 9.5px;
    text-align: center;
`,dp=1500,fp=20;function pp(){let e=D(),t=(0,V.useRef)(null),[n,r]=(0,V.useState)(null),[i,a]=(0,V.useState)(!1),[o,s]=(0,V.useState)(null);(0,V.useEffect)(()=>{let e=!0,t=()=>le().then(t=>{e&&r(t)},()=>{e&&r(null)});t();let n=window.setInterval(t,dp);return()=>{e=!1,window.clearInterval(n)}},[]);let c=n?.indexing??[],l=n?.encryption??[],u=c.length+l.length;(0,V.useEffect)(()=>{u===0&&a(!1)},[u]);let d=()=>{let e=t.current?.getBoundingClientRect();e&&(s({right:window.innerWidth-e.right,bottom:window.innerHeight-e.top+8}),a(!0))},f=(0,V.useCallback)(()=>a(!1),[]);return(0,V.useEffect)(()=>{if(!i)return;let e=e=>{let t=e.target;t instanceof Element&&(t.closest(`[data-background-panel]`)||t.closest(`[data-background-chip]`))||f()},t=e=>{e.key===`Escape`&&f()},n=()=>f();return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`resize`,n),window.addEventListener(`blur`,n),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`resize`,n),window.removeEventListener(`blur`,n)}},[i,f]),u===0?null:(0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)(mp,{$open:i,"aria-expanded":i,"data-background-chip":!0,onClick:()=>i?f():d(),ref:t,title:e(`background_tasks`),type:`button`,children:[(0,G.jsx)(Oi,{size:11}),(0,G.jsx)(hp,{children:u>9?`9+`:u})]}),i&&o&&(0,vo.createPortal)((0,G.jsxs)(gp,{$bottom:o.bottom,$right:o.right,"aria-label":e(`background_tasks`),"data-background-panel":!0,role:`dialog`,children:[(0,G.jsxs)(_p,{children:[(0,G.jsxs)(vp,{children:[(0,G.jsx)(Oi,{size:12}),e(`background_tasks`)]}),(0,G.jsx)(yp,{"aria-label":e(`close`),onClick:f,title:e(`close`),type:`button`,children:(0,G.jsx)(ji,{size:10})})]}),(0,G.jsxs)(bp,{children:[c.length>0&&(0,G.jsxs)(xp,{children:[(0,G.jsxs)(Sp,{children:[e(`index_tasks`),(0,G.jsx)(Cp,{children:c.length})]}),c.slice(0,fp).map(e=>(0,G.jsx)(wp,{title:e,children:e},e)),c.length>fp&&(0,G.jsxs)(Tp,{children:[`+`,c.length-fp]})]}),l.length>0&&(0,G.jsxs)(xp,{children:[(0,G.jsxs)(Sp,{children:[e(`encryption`),(0,G.jsx)(Cp,{children:l.length})]}),l.slice(0,fp).map(e=>(0,G.jsx)(wp,{title:e,children:e},e)),l.length>fp&&(0,G.jsxs)(Tp,{children:[`+`,l.length-fp]})]})]})]}),document.body)]})}var mp=C.button`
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
`,hp=C.span`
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
`,gp=C.div`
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
    ${yo}
    ${Se}
`,_p=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-shrink: 0;
    padding: 10px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,vp=C.span`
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
`,yp=C.button`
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
`,bp=C.div`
    display: flex;
    flex-direction: column;
    gap: 14px;
    overflow-y: auto;
    padding: 12px;
`,xp=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,Sp=C.div`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 0 2px 4px;
    font-size: 9.5px;
    font-weight: 600;
    color: var(--text-tertiary);
    letter-spacing: 0.08em;
    text-transform: uppercase;
`,Cp=C.span`
    min-width: 15px;
    padding: 0 4px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    text-align: center;
`,wp=C.div`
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
`,Tp=C.span`
    padding: 2px 4px;
    color: var(--text-tertiary);
    font-family: var(--font-mono);
    font-size: 9.5px;
`,Ep={},Dp=!1,Op=new Set;function kp(e){Ep=e;for(let e of Op)e()}async function Ap(){let e=await Wl(),t={};for(let n of e)for(let e of n.shares)t[`${n.id}/${e.id}`]={device:n.name,share:e.name};kp(t)}function jp(){Dp||(Dp=!0,Ap().catch(()=>void 0),T.on(e=>{e.type===`share.peers`&&Ap().catch(()=>void 0)}))}function Mp(e){return jp(),Op.add(e),()=>{Op.delete(e)}}var Np=()=>Ep;function Pp(){return(0,V.useSyncExternalStore)(Mp,Np)}var Fp={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`,history:`history`},Ip=`yafm://`,Lp={overview:`home`,home:`home`,settings:`settings`,recycle:`recycle`,gallery:`gallery`,history:`history`};function Rp(e){let t=e.toLowerCase();return t.startsWith(`yafm://`)&&!t.startsWith(`yafm://share/`)}function zp(e){return`${Ip}${e===`home`?`overview`:e}`}function Bp(e){return Rp(e)?Lp[e.slice(7).replace(/\/+$/,``).toLowerCase()]??null:null}function Vp(e){let t=e.trim();if(t.length===0)return null;if(!Rp(t))return t;let n=Lp[t.slice(7).replace(/\/+$/,``).toLowerCase()];return n?zp(n):null}function Hp({location:e,size:t=13}){switch(Bp(e)){case`home`:return(0,G.jsx)(li,{size:t});case`settings`:return(0,G.jsx)(bi,{size:t});case`recycle`:return(0,G.jsx)(ki,{size:t});case`gallery`:return(0,G.jsx)(ui,{size:t});default:return y(e)?(0,G.jsx)(Bi,{size:t}):(0,G.jsx)(ui,{size:t})}}function Up(e){let t=e.replace(/[\\/]+$/,``),n=Math.max(t.lastIndexOf(`\\`),t.lastIndexOf(`/`));return n>=0?t.slice(n+1):t}function Wp(){let e=D(),t=Pp();return n=>{let r=Bp(n);return r?e(Fp[r]):Rl(n,t)??Up(n)}}var Gp=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBwUBAQEBAQEAAAAAAAAAAAAAAAEAAgMEEAEBAQEBAAAAAAAAAAAAAAAAERIBAhEBAQEBAQAAAAAAAAAAAAAAABEBEgL/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwDxxAmHhQpIJITECETAAiMajJRgw0UFLBNBhZpRNDQikijSDCKzgxpBiFZzqjSDCKygxpBiVZRRrFCqygRrFEayyEaxQqsYEbQsLVZQI2hYDWcUaQsTWaRGgQEqFRNAAoEqFAgkgUkkSChc2QFCoAEYMLNCDDc4MLNKMPDZI3SQY05w0LNZw3PJ4bnlM1nk2WmTZLNZQctsjlM1lkctcjlDpllZbZHKFYZHLbKiVY5WW2VkqschlvAiNYZCOiFyl0wyEb5DLTWawhY6Ml75TVYd4WN8liarCBG0L3garKBGkCJus4DSFiawiMoCQDRBoqGAEhNBjLFLBhoaJndJDQ8NzyWaSG55PzybnlM7pIaNMmymKzybnlrzybJZ3WfPJueWnPIxMVnk0aQYhus4aNIomaTI5PBiFJFDxRKkijSKIVnFGkUKrOKNIojWWQy2gRGschltAiNY5LlvAharn75LHRCxNZrn7wuXRC98lrPTm7wsdHfJe+U3mufvAjbvkIm6wgRtC94m6ygNIEDVZwIeBAaaGh4fnGHGs4bLTJueUzus8n55ac8mymN1nzyfnk/OGhZ3Sc8mjSGgZ3WcNzh4MLFLBhkgEGIUAFVUhCWqpGRaFKh0SjUoZEo1IyLVUTIKqkICkggQyRZwI1CIse8LG3eBFWqwyXvl0QsLVc/fJO+XT3yTvlN5rn75LHR3hcpuueFjfvkvfKarDvCxvCwN5rXJ8tOeTZc3nrPnk3PLTnDQs0mTQ0NEzSwYaCmSwySCSKUZEqpUNVSUvelRpQrPQaMXLWhWWg0oY10tMdBoxRvpaYaWlDy30tMNLSi5b6GsNDpRct6qw0PPQXLejWGjaQjajWOjaSjREo0A4BRBCBDJFnAjQIqc1lC5bQIms1z98ly6IWKt5rn75Ll0d4XIrWa2gw0FlwpYIiQCSqgEAoUwmoUnel70qH0Gmfel71qGNNF0z0XRh5a6L30y0Xvow8ttF0y0XTUMbaDTHS0oeWug0y0FMPLbS0x0qoY20tMNLSgjfRtOfQ6EUb6HTDS0ouXRo3PTm0bnoQcunRuenNo2hBy6NG059G0II6NGrn0aiCN6NY6NpkRoiU1CgqAIIFhwCJ3gRoCaooKqYwIUtLWooelpKHemGG70tJ3pa1DGmid6TvSUwxp30XTOlrUajTvovekpe9Mah6FZ0KYYehSUKTD0KShTDGlLSVBQ9VZ1VGNKqzqqUaUayqqUa0ayqoUbaNphRoXLfno2nPRoZjp0bnpzaNpDl089G05tG56Zg5dXPRuenLz0fnpkcunRq5+ejaEZjoo1hz0bnWRG1FlTVkQ6LRBhKWkpa7ZijSlpO9LWoYbvS96Wl71rMMNS0tLTGoaloUtMMHvS1FMMGhQAtQQRSlUgTS6CSQJIIEkikCSFAgoKBIwRpUFD0azGoRpRrKjQo2puemFGgR0c9G56c/OmoHLo56Pz05tG56ZjPLp56Pz05uejc9MwcunRtObno+hBy6OehrDno2mYzCUKWlr0Qw1LQBqGCAATEAgSHQSJgAKiRUKSKoaJEgQ8SVJAh4okzR4oCQDxRIgHgREoGiiJQMgioUCCSSQggRo0qCPRrMyEaUedZUaFG3On056asxmN9H56c9NoCOjno2nPz0NA5aoE9DIIUjAQgUCGJIAhkUWKGSRIoeIAkA8USIEaBEiRQ8CIkih4okzgRpAiNJAjSBEqzih4ojWcCNIEBZxQ8CAkA8BEoHgQEqGKBAhAEUCCNRpUEejSJCNaNZCFHckndySQlAkkkkkAQpAEKSBCkgQpAAMkioUiAGSBUYESwIdJEgQ6BZRRpAiLOBGkCAs4EaBAWcUaQIDWcCNIERZo8CAkiPABKjRQIooQgQgi+ikndwSQJCCRSSBIUCQggqFSgoFUIKCqpCgqSESpIUkkkkggSCSEAUBgSCBDIGlhY0AEkCNEDWUCNIERpIEPFBSzgRpFAWcCNIESpIoeKAs0eBEXYgoV3chRaFShwpaFKhlSVVKHqpKFSh6FLVUoaqkqqUPVSKoQ9Gs6NSh6qSqpRpVWdGpQ4s6qBGiJRoUMi0aAKBJGQIJJCCEQgCgFBFihkiSKHAEkCNEkzgRpFAWcUPFERoVFegDQQdSGhQRSqoJIaFBJDUCSVVBJDVQSA1UEENGlFIUkgNQCEI0qSNRpRCMNBBDRKI0CkABkkEKBBCkkgFIHEAgikkCkkU//2Q==`,Kp=`/assets/bloom-BpfZWiaG.mp4`,qp=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBQcBAQEBAQEAAAAAAAAAAAAAAAABAgMEEAEBAQEBAQAAAAAAAAAAAAAAEQESAkERAQEBAQAAAAAAAAAAAAAAAAARAUH/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwD4lUhdHABSWIkk1ESQtZiJCmsxAEYMaiAoaGjUQhoaGjUQkGHg8tRGcGNOR5WIzijXkeViVjBjXkeVhWMGNeVCFYxRryuVisYo15DcIrFRrCxFJAjSFgpEeFiRQA0SRSoQZjSSSaqAUy0GCkipAkVkhTjGEkLUQBEY1EBQ0GNRCw0NDRrMZJDQ+YbPLUQkND55Ny1mMs+TctOT8tRGXI8teTcrEY8m5a8jyqMeR5bcjyQY8rltyPKjDlct+VysGHIcujkOQc/Icujku+RXPyEdHIckVzwsdELyiueBG+4XfJGmMCNYG4kXGUA8CMxrCAeBGdxoqFMxQAQZaBDFEVmIwY5xzCDmGhsxqISGzDQ2Y3mMlhobk/K5iEhs8tOT55bzEZZ5Pnlrnk3Kxlnyblpnk3Koz5Ny0hooz5HMaQYqE5XLSCozgw6EJFDpSEih0BIuTqCs+Q5ahFVlyHLaBAYcl5dELuCufkm+XTyXfKDm5LuOnfJN8jTm5LHRyTfKNMIEbb5LuMxWMBruBGdxqskcIzuNYRGgMbjSg5h4bPKRyJD55Pnk+eWoyzzybPLXPJs8tZiM88nzy0zybPK5iEzybPLTPJs8qhM8m5PBioXkYYWgoiiIkCqgotVUMiVVQ6J0qBxrOqg0qZ0aB0WqimBUQUCCgLCxoERWW4TlvAgrn3yTfLphd8iuXcLy6d8l3yzxXNvkkdO4TlNaxz8ljeF3yyrCBG24WM61jXk3LXkc8o5M88n5aZ5NGkJnk2eWmeTRQmYbMNBVCwRSokFDdUMiUvSjSlrPou+lRrQ6ZdF6UbdB0x6DoG/QdMOl0o26XTDoegjboenP0PQRv0PTn6HoI6Oh6c/RugdFGufo3QN6NYZ6P0K1FlRrKtEWjRVAhgQJCb5bQEVhvkvLeByiubfJN8unkm+UXHPvkm46eS8o1jaGhoaI5kh4hVAFBVBAtLWoh6FZ7pd9LBpvom+ib6JvpRr0TfTPfROlRrvovTLfRd9BG3RemNDpVjXpdMaFCNug6ZdBQjbpdMaqLG3S6Y1UI36XTCjTdI6Oh6c/Q9FHR0bPTn6HPQR056P05c9Gz0EdWejZ6c2ejdIOrNGufPRs9IropmGejVBqiUzKiEQopYEOCDLfJeW8LEaFAFajmYN0tJvpqDSk30TfRN9LBp0TpnvovSxGm+idM90taGm+ib6Z0tFadFrOhQh99FpKqENQpKqLD0KRVCGoUtVCGqpFRYeqkqCNKqRUI0qrOjUI16GsaNKRt0bPTCjmhHRno2enPTUI6c9Hz05c9Gz0hHXno+enJno+ekHX0bPTlz0fPSDppq5s9Hz0it6LGm6QaIlGsqy30XpnQ6d4wfou6z6LurA++ib6JS7qhqXdLS1SGpaBRYNLUAQaWoBYgSCAkkAQgKgEEEkkEgQCgQCgSVYKoJCGo0iKRpRrOjSkbUc1jRqUjo6HPTCmpUjoz0fPTmz0bPSEdWej56cuejZ6Qjrz0bPTlz0bPSDqz0frHLno3SDKl3S7pXpSGpaBVINBAqwAEAiAUBQMoBQh4oikgQ8UBnFGkCAQGkLEQoHigpIB0BEYGQqMEAEMBFSSZEkkVJIBVBIGo0glGlHNZUag3o1jRzSkdGejZ6c9NUHTno3Tm6NRIZJPUAhBQAMghUeKCwiPFBISKNIECEih4ogSBGkUUZxQ8UBnFGkCAzijSBEGcCNYEBlAjWBEGcCNIEQZwI0gIEA8CMhEeBEUqFMgJJFSSQSSSrBGlQQ9GkFKRpRrOqg7YMMnsIWKHQQkGGQQsUMoEKJgCAhSgBDIQsUMgLFDIQkUMhSRQ4QQkCNIEQZwI1gQGUUaQIgzgRpAjIygRrAiDKKNIEZGcBpAiKzUOEQJAaQIypEYIighSKApIJJIPURge0gJIEklEgVAUACGRaqqGRaqBgCoQUCAUCAUCQSSQSSAAhkhCwIcEISBDxIsZwsawIiM4EaQIis4EaQIyM4WNYEQZwI1gRlWcBpAiKQI0iiDOI8UFegiqvYCi0KIZUtCqHoUlCiHqZ1UQ9VZ1URpVWdGgeqkoUGlVZ1UGlGs6qDSolVBoqSqoNESqoHRaqimRaKApJAEKRSxQUgSKHSDOBGkCMqzijSBEGcCNIoKzgRpFEGcCNIog0oVaHx60GhSoBoUErKqoAA0KgEGqglBqoJEGqggFVAA0aUQGqgIDVQTIZUEBqOFNgoiAsqKAUBQCioQFFSSQQCCKkkgEUFIpYoKAIEMCD//2Q==`,Jp=`/assets/drift-BRBSQL2_.mp4`,Yp=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFoAAAMBAQEAAAAAAAAAAAAAAAEAAgMEBwEBAQEBAQAAAAAAAAAAAAAAAAECAwQQAQEBAQEAAAAAAAAAAAAAAAARARICEQEBAQEAAAAAAAAAAAAAAAAAEQES/8AAEQgA2AGAAwEiAAIRAAMRAP/aAAwDAQACEQMRAD8A8aAl5HpJJVCSRkklQkjFQCIiAVQxQCMGIJGKgwRMMXDFqoFcCFElcMKIK4YogrhgICNIYKzgNIEVUFUKCSJFAiRQIgikkikQKKJARoklBmSWXMkiqAJEQCJVCVQwAGKgwImDFQYURFRcGBEQYuDEqxnBjWGFOWcPLWGFWM4Y0hi0jOBGsMSkZcmNoEWkZQI1hi05YwxrA5KRlAjWBFpGUCNIECMy0gQqsyqGCpIlFAkigJKKSSKgiKOaREYIkYqDAiYMVmKhSIioqKgREVFxWeUqxnFZi4qJSIgxcHMKsRBi4MKvKIMXDCrEQxYxKsRDFwwpEQxcMCIgRpDFpyyh5awIU5ZQI1gRacsoEbQItTlhuBG24EKkYwI2iItIyhjSJi0jOA0gQqxANIkEgoEUCJBIqgxliJioqKgREGNIMFiIrlcVmJSIzFRcVEa5ZxUXBiVYmDFCLEwqIsASQhJIEkikkiEQIowwKNAww0RQgRRBEMWARnAjSFanLKJjWBFqcsYEbRMWnLGBG0TCpGMCNYEEjKBGkCKM4DSBBRiovkYxUiMxUXmKhV5RFRcGIsTBi4KLEwYJFhJIEkFgJTQqxFGooUiVdNZ01YlaUKzppErSmsqasK1o1lTSFa01nTUi1rRrKjSLWtLOjUjVWKKNRVEKIpCDRRYjcCNElIzgRpAi1OWUTG0CFTlhExvExacsYEbRO4tSNIMXBjCxMGKgwaiRgwgAgRBAKFVBCp3QqxKtNRU1qMbq6FRU1YzWlCs+grUStKFZ00iVdNZ0KsStKazppCtKNZU0hW1HpjRpFrWjWNNSLW9VWHQ9JFreqrDpVZjea2o1jVVI1mtc1TLpVZjeasUUUaqgIoBAigSrEQI0gQpGXIRrAi1IoSQICFWIQChViCmhU7rUZ3VVNTQrWYxujuhUboVrMZqqmpoVYzRoVNTutRldCpBYiqFTSRBpqSQVTUEgumoIq6NZiIujWdGkWtKqsqakVtRrHNVUjWa26VWFVWY1mt6qsKrpncazW+aqsM1WazG81tmqrHNVWY3mtSijWY1mrIGs60SJRYmgAV1jnVVNTQ3WoxR3U7oVNazGd0aFTU1rMY3VVNCg1ENTukFjJApaINSICQgIKkICAEBASEkgSBASBASBQUakoLGoEVdVWVGo01qqxo5rMVtV5rDNVWdxqt80axzVVncbzW+aqsM1VZjea3qqwqs9M7jVbUWVVWY3mooVNCu8cRoUAajJAKGtIUiCpAJKpAASqRIKhCJBRUiQWAkSCiETDFQwSIhUARJVACJKiJEkSEAiCEJJCCaBQVRqSiqqqgorWjWY1mK1qqxqs1I1W1VWNGsxvNb5qqwzVZrMaqgEHaJCBKkSRBSARhVIkqCBABRCJKgUiSoiRJUQiIYqESIhiwUiIVhBIiBGkCIkRCuAEQVGBEFUCCRMKgQiSoiQCIIsJJQEQKKoagQXRqBZaaVVZDUV0kQdHWEkqQCJCASQiSoFIBJEJJEAiQAiAhJIARIAAkSBCJFiQiwgkTAiyJEQIuEIzCNIYiRmDSJgRJijAiQVChAJIkJJRSICgRAUV2AS29BJAQkKCoopIggFKpRACIJCmhRIUgJSRFECAkCFEgQEgRRAigBEAJIoJhgkIkIshEQI0AIiBFwxEiIDSGBGZi4YEQVwEIkqhiEdFCppdHSjQCmiUTU0FSqCppEqqaimiVVNTQqpV01FCiVdNRTQq6amhQrShU0iVdNRRFqqKKahV0UUi1ZSNQokKRaIgUUSBRRJIEkooQSSgQwSlEwxRCJhURYkxRCJpoF0ZIEqyaFICGhSVQCSIQJEJpBQaaBEEkBBICgRAgJARaNGpEXBopUijSAookBRRopFFwSSNEQFFwiA4ypIkAMEigRKKBEg/9k=`,Xp=`/assets/ember-CtSz0YxR.mp4`,Zp=[{name:`blue`,accent:`#3b82f6`,secondary:`#6366f1`},{name:`indigo`,accent:`#6366f1`,secondary:`#8b5cf6`},{name:`violet`,accent:`#8b5cf6`,secondary:`#d946ef`},{name:`teal`,accent:`#14b8a6`,secondary:`#0ea5e9`},{name:`green`,accent:`#22c55e`,secondary:`#14b8a6`},{name:`amber`,accent:`#f59e0b`,secondary:`#f97316`},{name:`rose`,accent:`#f43f5e`,secondary:`#ec4899`},{name:`slate`,accent:`#64748b`,secondary:`#94a3b8`}],Qp=[{id:`aurora`,name:`aurora`},{id:`dunes`,name:`dunes`},{id:`tide`,name:`tide`}],$p=[{id:`builtin:video:drift`,name:`drift`,url:Jp,poster:qp},{id:`builtin:video:ember`,name:`ember`,url:Xp,poster:Yp},{id:`builtin:video:bloom`,name:`bloom`,url:Kp,poster:Gp}],em=Qp.map(e=>({...e,variants:Zp.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:om(sm(e.id,t,!1)),lightUrl:om(sm(e.id,t,!0))}))})),tm=[{id:`ridgeline`,name:`ridgeline`},{id:`skyline`,name:`skyline`},{id:`orbit`,name:`orbit`}].flatMap(e=>Zp.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:om(cm(e.id,t,!1)),lightUrl:om(cm(e.id,t,!0))}))),nm=new Map([...em.flatMap(e=>e.variants),...tm].map(e=>[e.id,e])),rm=new Map($p.map(e=>[e.id,e]));function im(e,t=`dark`){if(rm.has(e))return rm.get(e).url;let n=nm.get(e)??nm.get(`builtin:${e.split(`:`)[1]??``}:indigo`);return n?t===`light`?n.lightUrl:n.url:null}function am(e){return rm.has(e)}function om(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}function sm(e,t,n){return e===`dunes`?mm(t,n):e===`tide`?hm(t,n):pm(t,n)}function cm(e,t,n){return e===`skyline`?um(t,n):e===`orbit`?dm(t,n):lm(t,n)}function lm({accent:e,secondary:t},n){let r=$(t,n?`#e8eefc`:`#05070f`,n?.9:.86),i=$(e,n?`#f6f8ff`:`#0b1020`,n?.84:.72),a=$(t,n?`#dbe3f0`:`#0a0f1d`,n?.55:.66),o=$(e,n?`#c3cfdf`:`#060a14`,n?.6:.74),s=n?`#e9eefb`:`#05070d`,c=$(e,n?`#a9b8cc`:`#03050a`,n?.62:.9);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function um({accent:e,secondary:t},n){let r=$(t,n?`#e9eefc`:`#07040d`,n?.9:.84),i=$(e,n?`#f4f6ff`:`#100716`,n?.82:.7),a=$(e,n?`#b7c4d6`:`#08050e`,n?.7:.82),o=$(t,n?`#c9d3e2`:`#0b0613`,n?.66:.78),s=[[60,560,110],[190,470,90],[300,620,130],[450,390,100],[570,510,120],[710,330,110],[840,580,150],[1010,450,90],[1120,360,120],[1260,540,110],[1390,420,100],[1510,590,150],[1680,460,120],[1820,520,100]].map(([t,n,r],i)=>`<rect x="${t}" y="${n}" width="${r}" height="${1080-n}" fill="${i%2?a:o}" opacity="0.92"/>`+Array.from({length:5},(a,o)=>`<rect x="${t+14}" y="${n+24+o*34}" width="${Math.max(8,r-28)}" height="9" fill="${e}" opacity="${.16+i%3*.05}"/>`).join(``)).join(``);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function dm({accent:e,secondary:t},n){let r=$(e,n?`#eef3ff`:`#03050d`,n?.88:.9),i=$(t,n?`#f8faff`:`#05030c`,n?.9:.94),a=$(t,e,.35),o=Array.from({length:90},(e,t)=>`<circle cx="${(t*197+83)%1920}" cy="${(t*311+149)%1080}" r="${t%9==0?2.4:1.2}" fill="${n?`#64748b`:`#ffffff`}" opacity="${.18+t%5*.08}"/>`).join(``);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function fm(e){let t=e.replace(`#`,``),n=t.length===3?t.split(``).map(e=>e+e).join(``):t;return[Number.parseInt(n.slice(0,2),16),Number.parseInt(n.slice(2,4),16),Number.parseInt(n.slice(4,6),16)]}function $(e,t,n){let[r,i,a]=fm(e),[o,s,c]=fm(t),l=(e,t)=>Math.round(e+(t-e)*n);return`#${[l(r,o),l(i,s),l(a,c)].map(e=>e.toString(16).padStart(2,`0`)).join(``)}`}function pm({accent:e,secondary:t},n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}function mm({accent:e,secondary:t},n){let r=$(t,n?`#fff4e2`:`#120a05`,n?.9:.84),i=$(t,n?`#fff8ee`:`#1c0f07`,n?.82:.7),a=$(e,t,.25),o=$(e,n?`#e2cdae`:`#160b04`,n?.5:.55),s=$(e,n?`#ecdcc2`:`#1a0d05`,n?.6:.7),c=$(e,n?`#d9c1a2`:`#0b0603`,n?.7:.82);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}function hm({accent:e,secondary:t},n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}var gm=/\.(mp4|webm|mov|m4v|ogv|mkv|avi|wmv)$/i;function _m(e){return gm.test(e)}function vm({settings:e,theme:t}){let n=e?.backgroundSource??null,r=n?.startsWith(`url:`)?n.slice(4):c(n)?n:null,i=n?.startsWith(`file:`)?n.slice(5):null,a=Me(i),o=n?.startsWith(`builtin:`)?im(n,t):r??a,s=r===null?i===null?n!==null&&am(n):_m(i):_m(r.split(/[?#]/)[0]);if(!n||!o)return null;let l=`blur(${e?.backgroundBlur??Ve().backgroundBlur}px) saturate(${e?.backgroundSaturation??Ve().backgroundSaturation}%) brightness(${e?.backgroundBrightness??Ve().backgroundBrightness}%)`;return(0,G.jsxs)(ym,{"aria-hidden":!0,children:[s?(0,G.jsx)(xm,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:o,style:{filter:l}}):(0,G.jsx)(bm,{src:o,style:{filter:l}}),(0,G.jsx)(Sm,{})]})}var ym=C.div`
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
`,bm=C.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,xm=C.video`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,Sm=C.div`
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(var(--bg-rgb), 0.28), rgba(var(--bg-rgb), 0.5)),
    radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.08), transparent 60%);

    /* The light artwork is drawn pale already, so it only keeps a faint accent glow. */
    html[data-theme="light"] & {
        background: radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.06), transparent 60%);
    }
`;function Cm({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=D(),s=(0,V.useRef)(null),[c,l]=(0,V.useState)(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return(0,V.useEffect)(()=>{s.current?.focus();let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200),r=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),i()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,r,!0),()=>{window.clearInterval(t),window.removeEventListener(`keydown`,r,!0)}},[n,i]),(0,vo.createPortal)((0,G.jsx)(Dm,{onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,G.jsxs)(Om,{role:`alertdialog`,"aria-modal":`true`,children:[(0,G.jsx)(km,{children:o(`protected_folder`)}),(0,G.jsx)(Am,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),(0,G.jsx)(jm,{children:t.map(e=>(0,G.jsxs)(Mm,{children:[(0,G.jsx)(Nm,{children:e.path}),(0,G.jsx)(Pm,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),(0,G.jsx)(Fm,{children:wm(o,u,r??!1)}),(0,G.jsx)(Im,{children:Tm(o,u)}),(0,G.jsx)(Lm,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),(0,G.jsxs)(Rm,{children:[(0,G.jsx)(zm,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),(0,G.jsx)(Bm,{disabled:c>0,onClick:a,type:`button`,children:c>0?Em(o,u,c):Em(o,u,0)})]})]})}),document.body)}function wm(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function Tm(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function Em(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var Dm=C.div`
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
`,Om=C.div`
    width: min(560px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ze}
`,km=C.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,Am=C.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,jm=C.div`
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
`,Mm=C.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Nm=C.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,Pm=C.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,Fm=C.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,Im=C.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,Lm=C.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,Rm=C.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,zm=C.button`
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
`,Bm=C.button`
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
`;function Vm({title:e,initial:t,confirmLabel:n,colors:r,initialColor:i,onCancel:a,onConfirm:o}){let s=D(),[c,l]=(0,V.useState)(t),[u,d]=(0,V.useState)(i??r?.[0]?.value),f=(0,V.useRef)(null);(0,V.useEffect)(()=>{f.current?.focus(),f.current?.select()},[]),(0,V.useEffect)(()=>{let e=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),a())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[a]);let p=()=>{let e=c.trim();e.length>0&&o(e,u)};return(0,vo.createPortal)((0,G.jsx)(Hm,{onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,G.jsxs)(Um,{"aria-modal":`true`,role:`dialog`,children:[(0,G.jsx)(Wm,{children:e}),(0,G.jsx)(Gm,{"aria-label":e,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),p())},ref:f,value:c}),r&&r.length>0&&(0,G.jsx)(Km,{children:r.map(e=>(0,G.jsx)(qm,{"aria-label":e.label,"aria-pressed":e.value===u,$active:e.value===u,$color:e.value,onClick:()=>d(e.value),title:e.label,type:`button`},e.value))}),(0,G.jsxs)(Jm,{children:[(0,G.jsx)(Ym,{onClick:a,type:`button`,children:s(`cancel`)}),(0,G.jsx)(Xm,{disabled:c.trim().length===0,onClick:p,type:`button`,children:n})]})]})}),document.body)}var Hm=C.div`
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
`,Um=C.div`
    width: min(440px, 100%);
    padding: 20px 22px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-elevated);
    box-shadow: var(--shadow-dialog);
    ${ze}
`,Wm=C.h3`
    margin-bottom: 14px;
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
`,Gm=C.input`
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
`,Km=C.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
`,qm=C.button`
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
`,Jm=C.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 18px;
`,Ym=C.button`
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
`,Xm=C(Ym)`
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
`;function Zm(){let e=D(),[t,n]=(0,V.useState)(null),r=(0,V.useRef)(null),i=(0,V.useRef)(null);(0,V.useEffect)(()=>(qe(e=>new Promise(t=>{r.current=t,n(e)})),()=>qe(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return(0,V.useEffect)(()=>{if(t===null)return;i.current?.focus();let e=e=>{(e.key===`Escape`||e.key===`Enter`)&&(e.preventDefault(),e.stopPropagation(),a())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[t]),t===null?null:(0,vo.createPortal)((0,G.jsx)(Qm,{onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,G.jsxs)($m,{role:`alertdialog`,"aria-modal":`true`,children:[(0,G.jsx)(eh,{children:e(`notice`)}),(0,G.jsx)(th,{children:t}),(0,G.jsx)(nh,{children:(0,G.jsx)(rh,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var Qm=C.div`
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
`,$m=C.div`
    width: min(440px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ze}
`,eh=C.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,th=C.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`,nh=C.div`
    display: flex;
    justify-content: flex-end;
`,rh=C.button`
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
`;function ih({value:e,onPick:t,onClose:n,allowDefault:r=!0}){let i=D(),a=(0,V.useRef)(null),o=(0,V.useRef)(null),[s,c]=(0,V.useState)(null);return(0,V.useLayoutEffect)(()=>{let e=a.current?.parentElement;if(!e)return;let t=e.getBoundingClientRect();c({top:t.bottom+6,left:t.left})},[]),(0,V.useLayoutEffect)(()=>{if(!s||!o.current)return;let e=o.current.getBoundingClientRect(),t=e.bottom>window.innerHeight-8?Math.max(8,s.top-e.height-12):s.top,n=e.right>window.innerWidth-8?Math.max(8,window.innerWidth-e.width-8):s.left;(t!==s.top||n!==s.left)&&c({top:t,left:n})},[s]),(0,V.useEffect)(()=>{if(!n)return;let e=e=>{e.target?.closest(`[data-icon-menu]`)||n()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,n),window.addEventListener(`resize`,n),document.addEventListener(`scroll`,n,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,n),window.removeEventListener(`resize`,n),document.removeEventListener(`scroll`,n,!0)}},[n]),(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(`span`,{ref:a,style:{display:`none`}}),s&&(0,vo.createPortal)((0,G.jsxs)(ah,{"data-icon-menu":`true`,onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),ref:o,style:{position:`fixed`,top:s.top,left:s.left},children:[Object.keys(nc).map(n=>(0,G.jsx)(oh,{$active:e===n,onClick:()=>t(n),title:n,type:`button`,children:nc[n](16)},n)),(0,G.jsx)(oh,{onClick:async()=>{let e=await ao([`.png`,`.ico`,`.svg`,`.jpg`,`.jpeg`,`.webp`]);e&&t(`file:${e}`)},title:i(`choose_an_image`),type:`button`,children:(0,G.jsx)(gi,{size:13})}),r&&(0,G.jsx)(oh,{$active:!e,onClick:()=>t(null),title:i(`default`),type:`button`,children:(0,G.jsx)(ji,{size:12})})]}),document.body)]})}var ah=C.div`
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
`,oh=C.button`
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
`,sh=[{bit:256,group:`owner`,action:`read`},{bit:128,group:`owner`,action:`write`},{bit:64,group:`owner`,action:`execute`},{bit:32,group:`group`,action:`read`},{bit:16,group:`group`,action:`write`},{bit:8,group:`group`,action:`execute`},{bit:4,group:`other`,action:`read`},{bit:2,group:`other`,action:`write`},{bit:1,group:`other`,action:`execute`}];function ch({request:e}){let t=D(),n=(0,V.useRef)(null),r=e.items.length===1,i=e.canUseSystemSheet,[a,o]=(0,V.useState)(`general`),[s,c]=(0,V.useState)(e.items[0]),[l,u]=(0,V.useState)(s.name),[d,f]=(0,V.useState)(yh(s,`ReadOnly`)),[p,m]=(0,V.useState)(yh(s,`Hidden`)),[g,_]=(0,V.useState)(yh(s,`Archive`)),[y,b]=(0,V.useState)(s.unixModeValue??0),[x,S]=(0,V.useState)(!1),[C,w]=(0,V.useState)(null),[T,E]=(0,V.useState)(null),[O,k]=(0,V.useState)(!1),ee=(0,V.useRef)(!1),[te,ne]=(0,V.useState)(null),[re,ie]=(0,V.useState)(0),[ae,oe]=(0,V.useState)(``),[A,se]=(0,V.useState)([]),[j,ce]=(0,V.useState)({}),[le,ue]=(0,V.useState)(!1),[de,fe]=(0,V.useState)(!1),[pe,me]=(0,V.useState)(!1),he=(0,V.useRef)(!1),ge=r&&!s.error,M=r&&!s.directory&&!s.error,_e=ge&&l.trim()!==s.name,ve=ge&&i&&(d!==yh(s,`ReadOnly`)||p!==yh(s,`Hidden`)||!s.directory&&g!==yh(s,`Archive`)),N=ge&&!i&&y!==(s.unixModeValue??0),ye=ge&&!i&&(N||le&&s.directory),P=te!==null&&!mh(A,te.tags),be=te!==null&&re!==te.rating,xe=te!==null&&ae!==(te.comment??``),Se=te!==null&&!hh(j,te.colors),Ce=P||be||xe||Se,we=_e||ve||ye||Ce,Te=e=>{c(e),u(e.name),f(yh(e,`ReadOnly`)),m(yh(e,`Hidden`)),_(yh(e,`Archive`)),b(e.unixModeValue??0)},Ee=async()=>{if(!we||x)return!0;S(!0),w(null);try{let e=s.path;if(_e){let n=await B(e,l.trim());if(!n.ok)return w(n.error??t(`could_not_rename_the_entry`)),!1;e=n.path??e}if(ve||ye){let n=await et({path:e,readOnly:i?d:void 0,hidden:i?p:void 0,archive:i&&!s.directory?g:void 0,unixMode:i?void 0:y,recursive:!i&&s.directory?le:void 0});if(!n.ok)return w(n.error??t(`could_not_change_the_properties`)),!1;n.info&&(Te(n.info),e=n.info.path)}if(Ce){if(!await it({path:e,tags:P?A:void 0,rating:be?re:void 0,comment:xe?ae:void 0,colors:Se?j:void 0}))return w(t(`could_not_change_the_properties`)),!1;ne({tags:[...A],rating:re,comment:ae.length>0?ae:null,editable:!0,allTags:(te?.allTags??[]).map(e=>({...e,color:j[e.name]??e.color})),colors:{...j}})}if(_e&&!ve&&!N){let t=await lt(e);t&&Te(t)}return!0}finally{S(!1)}},F=()=>bt(),I=async()=>{await Ee()&&F()};(0,V.useEffect)(()=>{a===`hashes`&&!ee.current&&M&&(ee.current=!0,k(!0),st(s.path).then(e=>E(e),()=>E({items:[]})).finally(()=>k(!1)))},[a,M,s.path]),(0,V.useEffect)(()=>{a===`details`&&!he.current&&r&&(he.current=!0,ot(s.path).then(e=>{e&&(ne(e),ie(e.rating),oe(e.comment??``),se(e.tags),ce(e.colors))},()=>void 0))},[a,r,s.path]);let De=async()=>{let e=await lt(s.path);e&&Te(e)},Oe=async e=>{if(me(!1),!ge)return;let n=s.path.replace(/[\\/][^\\/]+$/,``),r=v(s.path),i=e===null?null:e.startsWith(`file:`)?e:`icon:${e}`;await Ue(n,r,i)?(c(e=>({...e,iconSource:i})),Le()):w(t(`could_not_change_the_properties`))};return(0,V.useEffect)(()=>{n.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),bt()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[]),(0,vo.createPortal)((0,G.jsx)(xh,{onPointerDown:e=>{e.target===e.currentTarget&&F()},children:(0,G.jsxs)(Sh,{role:`dialog`,"aria-modal":`true`,"aria-label":t(`properties`),children:[(0,G.jsx)(Ch,{children:r?(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(Th,{disabled:!ge,onClick:()=>me(e=>!e),title:ge?t(`change_icon`):void 0,type:`button`,children:(0,G.jsx)(vh,{info:s})}),pe&&(0,G.jsx)(ih,{allowDefault:!0,onClose:()=>me(!1),onPick:e=>void Oe(e),value:s.iconSource?.startsWith(`icon:`)?s.iconSource.slice(5):void 0}),(0,G.jsxs)(Eh,{children:[(0,G.jsx)(Oh,{"aria-label":t(`name`),disabled:!ge,onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Enter`&&I()},spellCheck:!1,value:l}),(0,G.jsx)(kh,{children:La(s.name,s.directory,s.linkTarget,t)})]})]}):(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(Th,{children:(0,G.jsx)(ui,{size:30})}),(0,G.jsxs)(Eh,{children:[(0,G.jsx)(Dh,{children:t(`count_items`,{count:e.items.length})}),(0,G.jsx)(kh,{children:t(`selection`)})]})]})}),(0,G.jsx)(Ah,{}),r&&(0,G.jsxs)(jh,{role:`tablist`,children:[(0,G.jsx)(Mh,{$active:a===`general`,onClick:()=>o(`general`),role:`tab`,type:`button`,children:t(`general`)}),(0,G.jsx)(Mh,{$active:a===`details`,onClick:()=>o(`details`),role:`tab`,type:`button`,children:t(`details`)}),M&&(0,G.jsx)(Mh,{$active:a===`hashes`,onClick:()=>o(`hashes`),role:`tab`,type:`button`,children:t(`hashes`)}),!i&&(0,G.jsx)(Mh,{$active:a===`permissions`,onClick:()=>o(`permissions`),role:`tab`,type:`button`,children:t(`permissions`)})]}),(0,G.jsxs)(Nh,{children:[r?s.error?(0,G.jsx)(Eg,{children:s.error}):a===`general`?(0,G.jsx)(lh,{info:s,readOnly:d,hidden:p,archive:g,windows:i,editable:ge,onRefresh:()=>void De(),onReadOnly:f,onHidden:m,onArchive:_}):a===`details`?(0,G.jsx)(uh,{info:s,editable:ge&&te!==null,allTags:te?.allTags??[],tags:A,colors:j,rating:re,comment:ae,onTags:se,onColors:ce,onRating:ie,onComment:oe}):a===`hashes`?(0,G.jsx)(dh,{hashes:T,hashing:O}):(0,G.jsx)(fh,{info:s,mode:y,recursive:le,advanced:de,onAdvanced:fe,onRecursive:ue,onChange:b}):(0,G.jsx)(Sg,{children:e.items.map(e=>(0,G.jsxs)(Cg,{children:[(0,G.jsx)(wg,{title:e.path,children:e.name}),(0,G.jsx)(Tg,{children:e.error?e.error:e.directory?t(`folder`):h(e.size)})]},e.path))}),C&&(0,G.jsx)(Eg,{children:C})]}),(0,G.jsx)(Ah,{}),(0,G.jsxs)(Dg,{children:[i&&(0,G.jsx)(kg,{onClick:()=>void rt(e.items.map(e=>e.path)),type:`button`,children:t(`windows_properties`)}),(0,G.jsx)(Og,{}),(0,G.jsx)(Ag,{disabled:x,onClick:()=>void I(),ref:n,type:`button`,children:t(`ok`)}),(0,G.jsx)(Ag,{disabled:x,onClick:F,type:`button`,children:t(`cancel`)}),(0,G.jsx)(Ag,{disabled:x||!we,onClick:()=>void Ee(),type:`button`,children:t(`apply`)})]})]})}),document.body)}function lh({info:e,readOnly:n,hidden:r,archive:i,windows:a,editable:o,onRefresh:s,onReadOnly:c,onHidden:l,onArchive:u}){let d=D(),f=e.path.slice(0,Math.max(0,e.path.length-e.name.length-1)),p=Math.max(0,e.volumeTotal-e.volumeFree),m=e.volumeTotal>0?p/e.volumeTotal:0;return(0,G.jsxs)(Fh,{children:[(0,G.jsxs)(Ih,{children:[(0,G.jsx)(Lh,{children:d(`general`)}),(0,G.jsx)(Rh,{onClick:s,title:d(`refresh`),type:`button`,children:(0,G.jsx)(hi,{size:12})})]}),(0,G.jsxs)(Ph,{children:[(0,G.jsx)(gh,{label:d(`type`),value:La(e.name,e.directory,e.linkTarget,d)}),(0,G.jsx)(gh,{label:d(`location`),value:f,wrap:!0}),(0,G.jsx)(gh,{label:d(`size`),value:e.size>0?d(`bytes_in_parentheses`,{size:h(e.size),bytes:e.size.toLocaleString()}):`—`}),e.directory&&(0,G.jsx)(gh,{label:d(`items`),value:d(`count_files_and_folders`,{files:e.fileCount,folders:e.folderCount})}),!e.directory&&e.sizeOnDisk>0&&(0,G.jsx)(gh,{label:d(`size_on_disk`),value:h(e.sizeOnDisk)}),e.fileSystem&&(0,G.jsx)(gh,{label:d(`filesystem`),value:e.fileSystem}),e.mountPoint&&(0,G.jsx)(gh,{label:d(`mount_point`),value:e.mountPoint,wrap:!0}),e.mountSource&&(0,G.jsx)(gh,{label:d(`mount_source`),value:e.mountSource,wrap:!0}),a?(0,G.jsx)(gh,{label:d(`attributes`),value:(0,G.jsxs)(dg,{children:[(0,G.jsx)(_h,{checked:n,disabled:!o,label:d(`read_only`),onChange:c}),(0,G.jsx)(_h,{checked:r,disabled:!o,label:d(`hidden`),onChange:l}),!e.directory&&(0,G.jsx)(_h,{checked:i,disabled:!o,label:d(`archive`),onChange:u})]})}):(0,G.jsx)(gh,{label:d(`attributes`),value:e.attributes.map(e=>bh(d,e)).join(`, `)||`—`}),(0,G.jsx)(gh,{label:d(`created`),value:(0,G.jsx)(ph,{value:e.created})}),(0,G.jsx)(gh,{label:d(`modified`),value:(0,G.jsx)(ph,{value:e.modified})}),(0,G.jsx)(gh,{label:d(`accessed`),value:(0,G.jsx)(ph,{value:e.accessed})})]}),e.volumeTotal>0&&(0,G.jsxs)(Bh,{children:[(0,G.jsxs)(Vh,{children:[(0,G.jsx)(`span`,{children:d(`free_space`)}),(0,G.jsxs)(`span`,{children:[h(e.volumeFree),` / `,h(e.volumeTotal)]})]}),(0,G.jsx)(Hh,{children:(0,G.jsx)(Uh,{$tone:t(m),$width:Math.round(m*100)})}),(0,G.jsxs)(Wh,{children:[Math.round((1-m)*100),`%`]})]})]})}function uh({info:e,editable:t,allTags:n,tags:r,colors:i,rating:a,comment:o,onTags:s,onColors:c,onRating:l,onComment:u}){let d=D(),[f,p]=(0,V.useState)(``),[m,h]=(0,V.useState)(`#2dd4bf`),g=e=>i[e]??n.find(t=>t.name===e)?.color??`#64748b`,_=[...new Set([...n.map(e=>e.name),...r])].sort((e,t)=>e.localeCompare(t)),v=e=>s(r.includes(e)?r.filter(t=>t!==e):[...r,e]),y=(e,t)=>c({...i,[e]:t}),b=()=>{let e=f.trim();e.length!==0&&(r.includes(e)||s([...r,e]),c({...i,[e]:m}),p(``))};return(0,G.jsxs)(Fh,{children:[(0,G.jsx)(Ih,{children:(0,G.jsx)(Lh,{children:d(`details`)})}),(0,G.jsxs)(Ph,{children:[(0,G.jsx)(gh,{label:d(`type`),value:La(e.name,e.directory,e.linkTarget,d)}),(0,G.jsx)(gh,{label:d(`path`),value:e.path,wrap:!0}),e.linkTarget&&(0,G.jsx)(gh,{label:d(`link_target`),value:e.linkTarget,wrap:!0}),e.unixMode&&(0,G.jsx)(gh,{label:d(`permissions`),value:(0,G.jsx)(pg,{children:e.unixMode})})]}),(0,G.jsxs)(Gh,{children:[(0,G.jsx)(Kh,{children:d(`tags`)}),_.length>0&&(0,G.jsx)(Jh,{children:_.map(e=>{let n=g(e),i=r.includes(e);return(0,G.jsxs)(Yh,{children:[(0,G.jsx)(Oc,{ariaLabel:d(`color_of_tag`,{tag:e}),disabled:!t,title:d(`change_this_tag_s_color`),value:n,onChange:t=>y(e,t)}),(0,G.jsxs)(Xh,{$color:n,$ink:Yc(n),$on:i,disabled:!t,onClick:()=>v(e),type:`button`,children:[i&&(0,G.jsx)(Ai,{size:10}),(0,G.jsx)(`span`,{children:e})]})]},e)})}),(0,G.jsxs)(qh,{children:[(0,G.jsx)(Oc,{ariaLabel:d(`color_of_the_new_tag`),disabled:!t,title:d(`color_of_the_new_tag`),value:m,onChange:h}),(0,G.jsx)(Zh,{disabled:!t,onChange:e=>p(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),b())},placeholder:d(`new_tag`),value:f}),(0,G.jsxs)(Qh,{disabled:!t||f.trim().length===0,onClick:b,type:`button`,children:[(0,G.jsx)(gi,{size:11}),d(`add`)]})]})]}),(0,G.jsxs)(Gh,{children:[(0,G.jsx)(Kh,{children:d(`rating`)}),(0,G.jsx)($h,{children:[1,2,3,4,5].map(e=>(0,G.jsx)(eg,{$on:e<=a,"aria-label":String(e),disabled:!t,onClick:()=>l(a===e?0:e),type:`button`,children:(0,G.jsx)(ra,{size:16})},e))})]}),(0,G.jsxs)(Gh,{children:[(0,G.jsx)(Kh,{children:d(`comment`)}),(0,G.jsx)(tg,{disabled:!t,onChange:e=>u(e.target.value),rows:3,spellCheck:!1,value:o})]})]})}function dh({hashes:e,hashing:t}){let n=D(),[r,i]=(0,V.useState)(``);if(t||!e)return(0,G.jsxs)(mg,{children:[n(`calculating`),`…`]});if(e.error)return(0,G.jsx)(Eg,{children:e.error});let a=(e.items??[]).filter(e=>e.value.length>0),o=r.trim().toLowerCase(),s=o.length>0?a.some(e=>e.value.toLowerCase()===o):null;return(0,G.jsxs)(`div`,{children:[(0,G.jsx)(Ph,{children:a.map(e=>(0,G.jsx)(gh,{label:e.name,value:(0,G.jsxs)(hg,{children:[(0,G.jsx)(gg,{children:e.value}),(0,G.jsx)(_g,{onClick:()=>void navigator.clipboard.writeText(e.value),title:n(`copy`),type:`button`,children:(0,G.jsx)(ga,{size:11})})]}),wrap:!0},e.name))}),(0,G.jsxs)(vg,{children:[(0,G.jsx)(yg,{children:n(`paste_a_hash_to_compare`)}),(0,G.jsx)(bg,{onChange:e=>i(e.target.value),placeholder:`…`,spellCheck:!1,value:r}),s!==null&&(0,G.jsx)(xg,{$ok:s,children:n(s?`hash_matches`:`hash_does_not_match`)})]})]})}function fh({info:e,mode:t,recursive:n,advanced:r,onAdvanced:i,onRecursive:a,onChange:o}){let s=D(),c=(0,V.useMemo)(()=>sh.map((e,n)=>(t&e.bit)===0?`-`:`rwx`[n%3]).join(``),[t]),l=4|!!e.directory,u=6|!!e.directory,d=[{value:0,label:s(`no_access`)},{value:l,label:s(`view_only`)},{value:u,label:s(`can_view_and_modify`)}],f=e=>sh.filter(t=>t.group===e).reduce((e,n)=>(t&n.bit)===0?e:e|n.bit,0),p=(e,n)=>{let r=sh.filter(t=>t.group===e).reduce((e,t)=>e|t.bit,0);o(t&~r|n&r)};return(0,G.jsxs)(Fh,{children:[(0,G.jsx)(Ih,{children:(0,G.jsx)(Lh,{children:s(`permissions`)})}),(0,G.jsxs)(Ph,{children:[(0,G.jsx)(gh,{label:s(`permissions`),value:(0,G.jsx)(pg,{children:c})}),e.owner&&(0,G.jsx)(gh,{label:s(`owner`),value:e.owner}),e.group&&(0,G.jsx)(gh,{label:s(`group`),value:e.group})]}),(0,G.jsxs)(Gh,{children:[(0,G.jsx)(Kh,{children:s(`permissions`)}),[`owner`,`group`,`other`].map(e=>(0,G.jsxs)(ng,{children:[(0,G.jsx)(rg,{children:s(e)}),(0,G.jsx)(ig,{onChange:t=>p(e,Number(t.target.value)),value:f(e),children:d.map(e=>(0,G.jsx)(`option`,{value:e.value,children:e.label},e.value))})]},e))]}),(0,G.jsxs)(Gh,{children:[(0,G.jsxs)(ag,{onClick:()=>i(!r),type:`button`,children:[(0,G.jsx)(`span`,{children:r?`▾`:`▸`}),s(`advanced_permissions`)]}),r&&(0,G.jsxs)(og,{children:[(0,G.jsx)(cg,{}),(0,G.jsx)(cg,{children:s(`read`)}),(0,G.jsx)(cg,{children:s(`write`)}),(0,G.jsx)(cg,{children:s(`execute`)}),[`owner`,`group`,`other`].map(e=>(0,G.jsxs)(sg,{children:[(0,G.jsx)(cg,{children:s(e)}),sh.filter(t=>t.group===e).map(e=>(0,G.jsx)(cg,{children:(0,G.jsx)(`input`,{checked:(t&e.bit)!==0,onChange:n=>o(n.target.checked?t|e.bit:t&~e.bit),type:`checkbox`})},e.bit))]},e))]})]}),e.directory&&(0,G.jsx)(Gh,{children:(0,G.jsx)(_h,{checked:n,label:s(`apply_to_all_subfolders`),onChange:a})})]})}function ph({value:e}){let t=(0,V.useSyncExternalStore)(Ha,Ua),n=d(e),r=o(e,t);return(0,G.jsxs)(`span`,{children:[n,r!==n&&(0,G.jsxs)(zh,{children:[` · `,r]})]})}function mh(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}function hh(e,t){let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>e[n]===t[n])}function gh({label:e,value:t,wrap:n=!1}){return(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(lg,{children:e}),(0,G.jsx)(ug,{$wrap:n,title:typeof t==`string`?t:void 0,children:t})]})}function _h({checked:e,disabled:t=!1,label:n,onChange:r}){return(0,G.jsxs)(fg,{$disabled:t,children:[(0,G.jsx)(`input`,{checked:e,disabled:t,onChange:e=>r(e.target.checked),type:`checkbox`}),n]})}function vh({info:e}){let t=e.iconSource,n=t?.startsWith(`file:`)?t.slice(5):null,r=Re(n),i=Be(t?null:e.path,e.directory,!0);return t?.startsWith(`icon:`)?(0,G.jsx)(Fa,{name:t.slice(5),size:30}):r?(0,G.jsx)(wh,{alt:``,src:r}):i?(0,G.jsx)(wh,{alt:``,src:i}):e.directory?(0,G.jsx)(ui,{size:30}):(0,G.jsx)(di,{size:30})}function yh(e,t){return e.attributes.some(e=>e.toLowerCase()===t.toLowerCase())}function bh(e,t){switch(t.toLowerCase()){case`readonly`:return e(`read_only`);case`hidden`:return e(`hidden`);case`system`:return e(`system`);case`directory`:return e(`folder`);case`archive`:return e(`archive`);case`compressed`:return e(`compressed`);case`encrypted`:return e(`encrypted`);case`reparsepoint`:return e(`link`);case`temporary`:return e(`temporary`);default:return t}}var xh=C.div`
    position: fixed;
    inset: 0;
    z-index: 3400;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.64);
    ${L}
`,Sh=C.div`
    display: flex;
    flex-direction: column;
    width: min(540px, 100%);
    max-height: min(760px, 88vh);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ze}
`,Ch=C.div`
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    padding: 16px 18px 12px;
`,wh=C.img`
    width: 34px;
    height: 34px;
    object-fit: contain;
`,Th=C.button`    display: grid;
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
`,Eh=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    flex: 1;
`,Dh=C.div`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Oh=C.input`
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
`,kh=C.div`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ah=C.hr`
    height: 0;
    margin: 0;
    border: 0;
    border-top: 1px solid var(--border-color);
`,jh=C.div`
    display: flex;
    gap: 2px;
    padding: 8px 18px 0;
`,Mh=C.button`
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
`,Nh=C.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
`,Ph=C.div`
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr);
    gap: 7px 12px;
    padding: 12px 18px 14px;
`,Fh=C.div`
    display: flex;
    flex-direction: column;
`,Ih=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 18px 0;
`,Lh=C.div`
    color: var(--text-muted);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
`,Rh=C.button`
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
`,zh=C.span`
    color: var(--text-muted);
`,Bh=C.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 0 18px 14px;
`,Vh=C.div`
    display: flex;
    justify-content: space-between;
    gap: 10px;
    color: var(--text-muted);
    font-size: 11px;
`,Hh=C.div`
    height: 6px;
    overflow: hidden;
    border-radius: 3px;
    background: var(--bg-input);
`,Uh=C.div`
    height: 100%;
    width: ${({$width:e})=>e}%;
    background: ${({$tone:e})=>e};
    border-radius: 3px;
`,Wh=C.div`
    color: var(--text-muted);
    font-size: 10.5px;
    text-align: right;
`,Gh=C.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,Kh=C.div`
    color: var(--text-muted);
    font-size: 11px;
`,qh=C.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px;
`,Jh=C.div`
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 2px;
`,Yh=C.div`
    display: inline-flex;
    align-items: center;
    gap: 3px;
`,Xh=C.button`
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
`,Zh=C.input`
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
`,Qh=C.button`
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
`,$h=C.div`
    display: flex;
    gap: 2px;
`,eg=C.button`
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
`,tg=C.textarea`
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
`,ng=C.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,rg=C.span`
    flex: 0 0 96px;
    color: var(--text-muted);
    font-size: 11.5px;
`,ig=C.select`
    flex: 1;
    padding: 4px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
`,ag=C.button`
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
`,og=C.div`
    display: grid;
    grid-template-columns: 96px repeat(3, 1fr);
    gap: 5px 10px;
    margin-top: 6px;
`,sg=C.div`
    display: contents;
`,cg=C.div`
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
`,lg=C.div`
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,ug=C.div`
    overflow: ${({$wrap:e})=>e?`visible`:`hidden`};
    color: var(--text-primary);
    font-size: 11.5px;
    line-height: 1.5;
    text-overflow: ellipsis;
    ${({$wrap:e})=>e?`overflow-wrap: anywhere;`:`white-space: nowrap;`}
`,dg=C.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    align-items: center;
`,fg=C.label`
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
`,pg=C.span`
    font-family: var(--font-mono);
`,mg=C.p`
    margin: 0;
    padding: 14px 18px;
    color: var(--text-muted);
    font-size: 11.5px;
`,hg=C.span`
    display: flex;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
`,gg=C.span`
    min-width: 0;
    overflow-wrap: anywhere;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.45;
`,_g=C.button`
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
`,vg=C.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,yg=C.span`
    color: var(--text-muted);
    font-size: 11px;
`,bg=C.input`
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
`,xg=C.span`
    color: ${({$ok:e})=>e?`#4ade80`:`#fca5a5`};
    font-size: 11px;
    font-weight: 600;
`,Sg=C.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-height: 320px;
    overflow-y: auto;
    padding: 10px 18px 12px;
`,Cg=C.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 2px 0;
`,wg=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Tg=C.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 10.5px;
`,Eg=C.p`
    margin: 0;
    padding: 0 18px 12px;
    color: #fca5a5;
    font-size: 11.5px;
`,Dg=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
`,Og=C.div`
    flex: 1;
`,kg=C.button`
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
`,Ag=C.button`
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
`,jg=`yafm.conflicts.last`;function Mg(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function Ng({conflicts:e,move:t,defaultAction:n,remember:r,onResolve:i,title:a,subtitle:o}){let s=D(),c=(r?Mg(to(jg)):null)??Mg(n),[l,u]=(0,V.useState)(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&c===`overwrite`?`skip`:c,name:e.suggestedName}]))),f=(0,V.useRef)(null),p=(e,t)=>u(n=>({...n,[e]:{...n[e],...t}})),m=t=>u(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),g=e.every(e=>{let t=l[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return(0,V.useEffect)(()=>{f.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),i(null)):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[i]),(0,vo.createPortal)((0,G.jsx)(Fg,{onPointerDown:e=>{e.target===e.currentTarget&&i(null)},children:(0,G.jsxs)(Ig,{"aria-label":s(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[(0,G.jsxs)(Lg,{children:[(0,G.jsx)(Rg,{children:a??s(`copy_conflicts`)}),(0,G.jsx)(zg,{children:o??(0,G.jsxs)(G.Fragment,{children:[s(t?`move_1_item`:`copy_1_item`),` · `,s(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&(0,G.jsxs)(Gg,{children:[(0,G.jsx)(Kg,{children:s(`apply_to_all`)}),(0,G.jsx)(t_,{$on:!1,onClick:()=>m(`overwrite`),type:`button`,children:s(`overwrite`)}),(0,G.jsx)(t_,{$on:!1,onClick:()=>m(`rename`),type:`button`,children:s(`rename`)}),(0,G.jsx)(t_,{$on:!1,onClick:()=>m(`skip`),type:`button`,children:s(`skip`)})]}),(0,G.jsx)(Bg,{children:e.map(e=>{let t=l[e.source],n=e.targetModified>0&&e.sourceModified===e.targetModified,r=e.targetCreated>0&&e.sourceCreated===e.targetCreated,i=e.sourceModified>0&&e.targetModified>0&&e.sourceModified<e.targetModified,a=e.sourceModified>0&&e.targetModified>0&&e.sourceModified>e.targetModified,o=e.sourceCreated>0&&e.sourceCreated>e.targetCreated,c=e.sourceCreated>0&&e.targetCreated>0&&e.sourceCreated<e.targetCreated;return(0,G.jsxs)(Vg,{children:[(0,G.jsxs)(Hg,{children:[(0,G.jsxs)(Ug,{title:e.source,children:[(0,G.jsx)(Pg,{directory:e.directory,path:e.source}),(0,G.jsx)(qg,{children:e.name})]}),(0,G.jsx)(Wg,{children:`→`}),(0,G.jsxs)(Ug,{title:e.destination,children:[(0,G.jsx)(Pg,{directory:e.directory,path:e.destination}),(0,G.jsx)(qg,{children:e.name})]}),e.samePath?(0,G.jsx)(Yg,{children:s(`this_is_the_same_path`)}):e.sourceModified===0?(0,G.jsx)(Jg,{$older:!1,$newer:!1}):(0,G.jsx)(Jg,{$older:i,$newer:a,children:s(i?`source_is_older`:a?`source_is_newer`:`same_time`)})]}),(0,G.jsxs)(Xg,{children:[(0,G.jsx)(`span`,{}),(0,G.jsx)(Zg,{children:s(`source`)}),(0,G.jsx)(Zg,{children:s(`destination`)}),(0,G.jsxs)(Qg,{children:[s(`modified`),n&&(0,G.jsxs)(G.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,G.jsx)($g,{$new:a,children:d(e.sourceModified)}),(0,G.jsx)($g,{$new:i,children:e.targetModified>0?d(e.targetModified):`—`}),(0,G.jsxs)(Qg,{children:[s(`created`),r&&(0,G.jsxs)(G.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,G.jsx)($g,{$new:o,children:d(e.sourceCreated)}),(0,G.jsx)($g,{$new:c,children:e.targetCreated>0?d(e.targetCreated):`—`}),!e.directory&&(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(Qg,{children:s(`size`)}),(0,G.jsx)($g,{$new:e.sourceSize>e.targetSize,children:h(e.sourceSize)}),(0,G.jsx)($g,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?h(e.targetSize):`—`})]})]}),(0,G.jsxs)(e_,{children:[(0,G.jsx)(t_,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>p(e.source,{action:`overwrite`}),type:`button`,children:s(`overwrite`)}),(0,G.jsx)(t_,{$on:t.action===`rename`,onClick:()=>p(e.source,{action:`rename`}),type:`button`,children:s(`rename`)}),(0,G.jsx)(t_,{$on:t.action===`skip`,onClick:()=>p(e.source,{action:`skip`}),type:`button`,children:s(`skip`)})]}),t.action===`rename`&&(0,G.jsxs)(n_,{children:[(0,G.jsx)(`input`,{onChange:t=>p(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),(0,G.jsx)(r_,{onClick:()=>p(e.source,{name:e.suggestedName}),type:`button`,children:s(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&(0,G.jsx)(Yg,{children:s(`replace_the_whole_folder`)})]},e.source)})}),(0,G.jsxs)(i_,{children:[(0,G.jsx)(a_,{}),(0,G.jsx)(o_,{onClick:()=>i(null),type:`button`,children:s(`cancel`)}),(0,G.jsx)(o_,{$primary:!0,disabled:!g,onClick:()=>{if(!g)return;let t=new Set,n=e.map(e=>{let n=l[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(r&&t.size===1){let[e]=[...t];no(jg,e)}i(n)},ref:f,type:`button`,children:s(`ok`)})]})]})}),document.body)}function Pg({path:e,directory:t}){let n=Be(e??null,t);return n?(0,G.jsx)(`img`,{alt:``,height:22,src:n,width:22}):t?(0,G.jsx)(ui,{size:22}):(0,G.jsx)(di,{size:22})}var Fg=C.div`
    position: fixed;
    inset: 0;
    z-index: 3450;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.64);
    ${L}
`,Ig=C.div`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ze}
`,Lg=C.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 15px 18px 10px;
`,Rg=C.div`
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
`,zg=C.div`
    color: var(--text-muted);
    font-size: 10.5px;
`,Bg=C.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 0 18px 12px;
`,Vg=C.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,Hg=C.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,Ug=C.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
`,Wg=C.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 12px;
`,Gg=C.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 18px 10px;
`,Kg=C.span`
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 9.5px;
`,qg=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Jg=C.span`
    flex: 0 0 auto;
    margin-left: auto;
    color: ${({$older:e,$newer:t})=>e?`#fbbf24`:t?`#4ade80`:`var(--text-muted)`};
    font-size: 9.5px;
    font-weight: ${({$newer:e})=>e?600:400};
`,Yg=C.span`
    flex: 1;
    color: #fbbf24;
    font-size: 9.5px;
    text-align: right;
`,Xg=C.div`
    display: grid;
    grid-template-columns: 62px minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 8px;
    padding-left: 22px;
`,Zg=C.span`
    color: var(--text-muted);
    font-size: 9px;
    text-transform: uppercase;
`,Qg=C.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,$g=C.span`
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
`,e_=C.div`
    display: flex;
    gap: 4px;
    padding-left: 22px;
`,t_=C.button`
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
`,n_=C.div`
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
`,r_=C.button`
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
`,i_=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,a_=C.div`
    flex: 1;
`,o_=C.button`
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
`;function s_(){let e=D(),[t,n]=(0,V.useState)(null);(0,V.useEffect)(()=>Gt(`fs.elevation.ask`,e=>n(e)),[]);let r=e=>{let r=t;n(null),r&&T.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:case`deleteRecycle`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`shortcut`:return e(`create_shortcut`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return(0,G.jsx)(Ke,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function c_(){let e=D(),[t,n]=(0,V.useState)(null),[r,i]=(0,V.useState)(``),a=(0,V.useRef)(null),o=(0,V.useRef)(null);(0,V.useEffect)(()=>(F((e,t)=>new Promise(r=>{a.current=r,i(``),n({archive:e,wrong:t})})),()=>F(null)),[]),(0,V.useEffect)(()=>{t&&window.setTimeout(()=>o.current?.focus(),0)},[t]);let s=e=>{let t=a.current;a.current=null,n(null),t?.(e)};if(!t)return null;let c=()=>{r.length>0&&s(r)};return(0,vo.createPortal)((0,G.jsx)(l_,{onPointerDown:e=>{e.target===e.currentTarget&&s(null)},children:(0,G.jsxs)(u_,{role:`dialog`,"aria-modal":`true`,children:[(0,G.jsx)(d_,{children:e(`archive_password`)}),(0,G.jsx)(f_,{children:t.wrong?e(`that_password_did_not_open_the_archive_try_again`):e(`this_archive_is_encrypted_enter_its_password`)}),(0,G.jsx)(p_,{title:t.archive,children:t.archive}),(0,G.jsx)(m_,{onChange:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),c()):e.key===`Escape`&&(e.preventDefault(),s(null))},ref:o,spellCheck:!1,type:`password`,value:r}),(0,G.jsxs)(h_,{children:[(0,G.jsx)(g_,{onClick:()=>s(null),type:`button`,children:e(`cancel`)}),(0,G.jsx)(__,{disabled:r.length===0,onClick:c,type:`button`,children:e(`ok`)})]})]})}),document.body)}var l_=C.div`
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
`,u_=C.div`
    width: min(430px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ze}
`,d_=C.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,f_=C.p`
    margin: 0 0 8px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,p_=C.div`
    margin-bottom: 10px;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,m_=C.input`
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
`,h_=C.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 16px;
`,g_=C.button`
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
`,__=C(g_)`
    border-color: rgba(var(--accent-rgb), 0.45);
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--text-primary);
`;function v_({query:e,mode:t,matchCase:n,regex:r,total:i,current:a,focusToken:o,compact:s=!1,placeholder:c,onQuery:l,onPrevious:u,onNext:d,onMatchCase:f,onRegex:p,onMode:m,onClose:h,onSelectMatches:g}){let _=D(),v=(0,V.useRef)(null),y=c??_(`search_this_folder`);(0,V.useEffect)(()=>{let e=v.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[o]);let b=e=>{e(),v.current?.focus()};return(0,G.jsxs)(y_,{children:[(0,G.jsx)(pi,{}),(0,G.jsx)(b_,{"aria-label":y,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?u():d()),e.key===`Escape`&&(e.preventDefault(),h())},placeholder:y,ref:v,spellCheck:!1,value:e}),!s&&(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(x_,{children:i===0?`0/0`:`${a+1}/${i}`}),g&&(0,G.jsx)(S_,{disabled:i===0,onClick:g,title:_(`select_all_matches`),type:`button`,children:(0,G.jsx)(Ai,{size:12})}),(0,G.jsx)(S_,{$chevron:!0,onClick:()=>b(u),title:_(`previous_match_shift_enter`),type:`button`,children:(0,G.jsx)(yi,{size:12})}),(0,G.jsx)(S_,{$chevron:!0,$down:!0,onClick:()=>b(d),title:_(`next_match_enter`),type:`button`,children:(0,G.jsx)(yi,{size:12})})]}),(0,G.jsx)(C_,{$on:n,onClick:()=>b(f),title:_(`match_case`),type:`button`,children:`Aa`}),(0,G.jsx)(C_,{$on:r,onClick:()=>b(p),title:_(`regular_expression`),type:`button`,children:`.*`}),!s&&(0,G.jsx)(w_,{$on:t===`hide`,onClick:()=>b(m),title:_(t===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:t===`hide`?(0,G.jsx)(Ni,{size:12}):(0,G.jsx)(Mi,{size:12})}),(0,G.jsx)(S_,{onClick:h,title:_(`close_search_esc`),type:`button`,children:(0,G.jsx)(ji,{size:12})})]})}var y_=C.div`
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
`,b_=C.input`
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
`,x_=C.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,S_=C.button`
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
`,C_=C.button`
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
`,w_=C(C_)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function T_({path:e,label:t,icon:n,focusToken:r,onNavigate:i,onContextMenu:a}){let o=D(),s=Un(),[c,l]=(0,V.useState)(!1),[u,d]=(0,V.useState)(``),[f,p]=(0,V.useState)([]),[m,h]=(0,V.useState)(0),[g,_]=(0,V.useState)(null),[v,y]=(0,V.useState)(null),b=Pp(),x=(0,V.useRef)(null),S=(0,V.useRef)(null),C=(0,V.useRef)(0),w=Il(e),T=w?b[`${w.deviceId}/${w.shareId}`]??null:null;(0,V.useEffect)(()=>{c||d(e.replace(/\\/g,`/`))},[e,c]),(0,V.useEffect)(()=>{r&&r!==C.current&&(C.current=r,d(e.replace(/\\/g,`/`)),l(!0))},[r,e]),(0,V.useEffect)(()=>{c&&x.current?.select()},[c]),(0,V.useEffect)(()=>{if(!c)return;let e=()=>l(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[c]);let E=()=>{d(e.replace(/\\/g,`/`)),l(!0)},O=t=>{let n=u.trim(),r=!!(t?.ctrlKey||t?.metaKey);l(!1),n.length>0&&(n!==e||r)&&i(n,r)};(0,V.useEffect)(()=>{if(!c){p([]);return}let e=k_(u);if(!e){p([]);return}let t=!1,n=window.setTimeout(()=>{Ye(e.parent,!1).then(n=>{if(t)return;let r=e.prefix.toLowerCase(),i=n.entries.filter(e=>e.isDirectory&&e.name.toLowerCase().startsWith(r)).sort((e,t)=>e.name.localeCompare(t.name)).slice(0,40).map(e=>({name:e.name,path:e.fullPath}));p(i),h(0)},()=>{t||p([])})},120);return()=>{t=!0,window.clearTimeout(n)}},[u,c]);let k=(e,t=!1)=>{l(!1),i(e.path,t)};if((0,V.useLayoutEffect)(()=>{if(!c){_(null);return}let e=()=>{let e=S.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);_({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[c]),c)return(0,G.jsxs)(F_,{onPointerDown:e=>e.stopPropagation(),ref:S,children:[(0,G.jsxs)(z_,{children:[(0,G.jsx)(`input`,{onChange:e=>d(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&f.length>0)e.preventDefault(),h(e=>(e+1)%f.length);else if(e.key===`ArrowUp`&&f.length>0)e.preventDefault(),h(e=>(e-1+f.length)%f.length);else if(e.key===`Tab`&&f.length>0){e.preventDefault();let t=f[Math.min(m,f.length-1)];d(`${t.path.replace(/\\/g,`/`)}/`)}else e.key===`Enter`?f.length>0?k(f[Math.min(m,f.length-1)],e.ctrlKey||e.metaKey):O(e):e.key===`Escape`&&(f.length>0?p([]):l(!1))},ref:x,spellCheck:!1,value:u}),(0,G.jsx)(B_,{onClick:()=>l(!1),title:o(`cancel`),type:`button`,children:(0,G.jsx)(ji,{size:12})}),(0,G.jsx)(B_,{$apply:!0,onClick:O,onPointerDown:e=>e.stopPropagation(),title:o(`open_this_path`),type:`button`,children:(0,G.jsx)(Ai,{size:14})})]}),f.length>0&&g&&(0,vo.createPortal)((0,G.jsx)(I_,{onPointerDown:e=>e.stopPropagation(),style:{left:g.left,top:g.top,width:g.width},children:f.map((e,t)=>(0,G.jsxs)(L_,{$active:t===m,onClick:t=>k(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>h(t),type:`button`,children:[(0,G.jsx)(ol,{isDirectory:!0,name:e.name,path:e.path,size:14}),(0,G.jsx)(R_,{children:e.name})]},e.path))}),document.body)]});let ee=t?[{label:t,path:e,icon:n}]:E_(e,T)??O_(e,s.places);return(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(A_,{onClick:E,title:o(`click_to_type_a_path`),children:ee.map((t,n)=>(0,G.jsxs)(j_,{$last:n===ee.length-1,children:[n>0&&(0,G.jsx)(N_,{children:(0,G.jsx)(yi,{size:9})}),(0,G.jsxs)(P_,{onClick:n=>{n.stopPropagation();let r=n.ctrlKey||n.metaKey;(r||t.path!==e)&&i(t.path,r)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),a?a(t.path,e.clientX,e.clientY):y({x:e.clientX,y:e.clientY,path:t.path})},type:`button`,children:[t.place?(0,G.jsx)(M_,{children:(0,G.jsx)(sc,{place:t.place,size:13})}):t.icon&&(0,G.jsx)(M_,{children:t.icon}),t.label]})]},t.path))}),v&&(0,G.jsx)(bo,{items:[{label:o(`open`),icon:(0,G.jsx)(vi,{size:14}),onSelect:()=>i(v.path)},{label:o(`open_in_new_tab`),icon:(0,G.jsx)(gi,{size:14}),onSelect:()=>i(v.path,!0)},{label:o(`copy_as_path`),icon:(0,G.jsx)(ga,{size:14}),separatorBefore:!0,onSelect:()=>void navigator.clipboard.writeText(v.path)},...Rp(v.path)?[{label:o(`open_with`),icon:(0,G.jsx)(Hi,{size:14}),onSelect:()=>void ft(v.path)},{label:o(`properties`),icon:(0,G.jsx)(bi,{size:14}),onSelect:()=>void dt([v.path])}]:[]],onClose:()=>y(null),x:v.x,y:v.y})]})}function E_(e,t){let n=Il(e);if(!n)return null;let r=Ll(n.deviceId,n.shareId),i=[{label:t?.device??n.deviceId,path:r,icon:(0,G.jsx)(ua,{size:13})},{label:t?.share??n.shareId,path:r}],a=r;for(let e of n.path.split(`/`).filter(Boolean))a=`${a}/${encodeURIComponent(e)}`,i.push({label:e,path:a});return i}function D_(e){let t=e.includes(`\\`)?`\\`:`/`,n=e.split(/[\\/]/).filter(e=>e.length>0),r=[],i=t===`\\`?``:`/`;return n.forEach((e,n)=>{i=t===`\\`?n===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`:i===`/`?`/${e}`:`${i}/${e}`,r.push({label:e,path:i})}),r}function O_(e,t){let r=D_(e),i=-1,a=null;for(let e of Object.values(t)){if(e.name.trim().length===0)continue;let t=r.findIndex(t=>n(t.path,e.path));t>i&&(i=t,a=e)}return a&&i>=0&&r.splice(0,i+1,{label:a.name,path:r[i].path,place:a}),r}function k_(e){if(Rp(e)||Fl(e))return null;let t=Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var A_=C.div`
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
`,j_=C.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,M_=C.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,N_=C.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,P_=C.button`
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
`,F_=C.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,I_=C.div`
    position: fixed;
    z-index: 2600;
    max-height: 280px;
    padding: 4px;
    overflow-y: auto;
    ${yo}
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
`,L_=C.button`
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
`,R_=C.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,z_=C.div`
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
`,B_=C.button`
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
`;function V_({places:e,drives:r,recent:i,recentLimit:a,currentPath:o,activeKind:s,homePath:c=``,version:l=0,historyVersion:d=0,hiddenViews:f=[],hiddenPanels:p=[],asideRef:m,onNavigate:g,onOpenView:_}){let[y,b]=(0,V.useState)([]),x=D(),[S,C]=(0,V.useState)(null),w=Un();(0,V.useEffect)(()=>{ve().then(e=>{C(e),b(ic(e).filter(e=>e.pinned))},()=>{C(null),b([])})},[l]),(0,V.useEffect)(()=>{if(!T.available)return;let e=y.filter(e=>e.kind===`home`||e.kind===`folder`).map(e=>e.path||c).filter(e=>e.length>0);return T.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>T.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[y,c]);let E=t=>t.id===`quick`?e:(t.places??[]).map(t=>{let r=e.find(e=>n(e.path,t));return{name:S?.placeNames?.[t]??r?.name??(v(t)||t),path:t,kind:`folder`,icon:r?.icon??S?.placeIcons?.[t]??null}}),O=s===`files`;return(0,G.jsxs)(Y_,{ref:m,onKeyDown:e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},children:[(0,G.jsxs)(X_,{children:[!f.includes(`home`)&&(0,G.jsxs)(tv,{$active:s===`home`,"data-sidebar-active":s===`home`?`true`:void 0,onClick:e=>_(`home`,xn(e)),title:x(`overview`),type:`button`,children:[(0,G.jsx)(Yi,{}),(0,G.jsx)(rv,{children:x(`overview`)})]}),!f.includes(`recycle`)&&(0,G.jsxs)(tv,{$active:s===`recycle`,"data-sidebar-active":s===`recycle`?`true`:void 0,onClick:e=>_(`recycle`,xn(e)),title:x(`recycle_bin`),type:`button`,children:[(0,G.jsx)(ki,{}),(0,G.jsx)(rv,{children:x(`recycle_bin`)})]}),!f.includes(`gallery`)&&(0,G.jsxs)(tv,{$active:s===`gallery`,"data-sidebar-active":s===`gallery`?`true`:void 0,onClick:e=>_(`gallery`,xn(e)),title:x(`gallery`),type:`button`,children:[(0,G.jsx)(Li,{}),(0,G.jsx)(rv,{children:x(`gallery`)})]}),!f.includes(`history`)&&(0,G.jsxs)(tv,{$active:s===`history`,"data-sidebar-active":s===`history`?`true`:void 0,onClick:e=>_(`history`,xn(e)),title:x(`history`),type:`button`,children:[(0,G.jsx)(Ti,{}),(0,G.jsx)(rv,{children:x(`history`)})]})]}),y.filter(e=>!p.includes(e.kind)).map(e=>(0,G.jsxs)(Q_,{children:[(0,G.jsxs)(tv,{as:`div`,$active:!1,children:[(0,G.jsx)(nv,{children:(0,G.jsx)(oc,{panel:e,size:16})}),(0,G.jsx)(rv,{children:x(e.title)})]}),(0,G.jsx)($_,{children:(0,G.jsxs)(ev,{children:[e.kind===`quick`&&E(e).map(e=>(0,G.jsxs)(tv,{$active:O&&n(o,e.path),"data-sidebar-active":O&&n(o,e.path)?`true`:void 0,onClick:t=>g(e.path,xn(t)),title:e.path,type:`button`,children:[(0,G.jsx)(sc,{place:e}),(0,G.jsx)(rv,{children:e.name})]},e.path)),e.kind===`recent`&&i.slice(0,a).map(e=>{let t=Wn(w,e.path);return(0,G.jsxs)(tv,{$active:O&&n(o,e.path),onClick:t=>e.isDirectory?g(e.path,xn(t)):void M(e.path),title:e.path,type:`button`,children:[t&&w.useIcons?(0,G.jsx)(sc,{place:t}):(0,G.jsx)(ol,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,G.jsx)(rv,{children:t?.name||e.name})]},e.path)}),e.kind===`frequent`&&(0,G.jsx)(W_,{historyVersion:d,onNavigate:g}),e.kind===`drives`&&r.map(e=>{let r=e.totalSize>0?1-e.freeSpace/e.totalSize:0;return(0,G.jsxs)(tv,{$active:O&&n(o,e.name),onClick:t=>g(e.name,xn(t)),title:e.name,type:`button`,children:[(0,G.jsx)(fi,{}),(0,G.jsxs)(rv,{children:[u(e),(0,G.jsxs)(iv,{children:[h(e.freeSpace),` free`]}),(0,G.jsx)(av,{children:(0,G.jsx)(ov,{$used:r,$tone:t(r)})})]})]},e.name)}),e.kind===`favorites`&&(0,G.jsx)(K_,{favorites:S?.favorites??[],onNavigate:g}),e.kind===`share`&&(0,G.jsx)(G_,{onNavigate:g}),(e.kind===`home`||e.kind===`folder`)&&(0,G.jsx)(q_,{onNavigate:g,path:e.path||c})]})})]},e.id)),!f.includes(`settings`)&&(0,G.jsx)(Z_,{children:(0,G.jsxs)(tv,{$active:s===`settings`,"data-sidebar-active":s===`settings`?`true`:void 0,onClick:e=>_(`settings`,xn(e)),title:x(`settings`),type:`button`,children:[(0,G.jsx)(bi,{}),(0,G.jsx)(rv,{children:x(`settings`)})]})})]})}var H_=10,U_=40;function W_({historyVersion:e=0,onNavigate:t}){let n=D(),[r,i]=(0,V.useState)(null),a=Un();return(0,V.useEffect)(()=>{de().then(i,()=>i([]))},[e]),(r??[]).slice(0,15).map(e=>{let r=Wn(a,e.path);return(0,G.jsxs)(tv,{$active:!1,onClick:n=>t(e.path,xn(n)),title:b(n,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),type:`button`,children:[r&&a.useIcons?(0,G.jsx)(sc,{place:r}):(0,G.jsx)(ol,{isDirectory:!0,name:e.name,path:e.path,size:18}),(0,G.jsx)(rv,{children:r?.name||e.name})]},e.path)})}function G_({onNavigate:e}){let t=D(),[n,r]=(0,V.useState)(null);(0,V.useEffect)(()=>{Wl().then(r,()=>r([]))},[]),(0,V.useEffect)(()=>T.on(e=>{e.type===`share.peers`&&Wl().then(r,()=>void 0)}),[]);let i=(n??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return i.length===0?(0,G.jsx)(tv,{as:`div`,$active:!1,children:(0,G.jsx)(rv,{children:t(`nothing_is_shared_yet`)})}):(0,G.jsx)(G.Fragment,{children:i.map(({peer:t,share:n})=>(0,G.jsxs)(tv,{$active:!1,onClick:r=>e(Ll(t.id,n.id),xn(r)),title:`${t.name} · ${n.name}`,type:`button`,children:[(0,G.jsx)(ua,{size:16}),(0,G.jsxs)(rv,{children:[n.name,(0,G.jsx)(iv,{children:t.name})]})]},`${t.id}:${n.id}`))})}function K_({favorites:e,onNavigate:t}){let n=D(),r=Un();return e.length===0?(0,G.jsx)(tv,{as:`div`,$active:!1,children:(0,G.jsx)(rv,{children:n(`no_favorites_yet`)})}):(0,G.jsx)(G.Fragment,{children:e.map(e=>{let n=Wn(r,e.path);return(0,G.jsxs)(tv,{$active:!1,onClick:n=>e.isDirectory?t(e.path,xn(n)):void M(e.path),title:e.path,type:`button`,children:[n&&r.useIcons?(0,G.jsx)(sc,{place:n}):(0,G.jsx)(ol,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,G.jsx)(rv,{children:n?.name||e.name})]},e.path)})})}function q_({path:e,onNavigate:t}){let[r,i]=(0,V.useState)(null);(0,V.useEffect)(()=>{e&&(i(null),Ye(e,!1).then(i,()=>i(null)))},[e]),(0,V.useEffect)(()=>{if(e&&T.available)return Gt(`fs.changed`,t=>{typeof t?.path==`string`&&n(t.path,e)&&Ye(e,!1).then(i,()=>void 0)})},[e]);let a=r?.entries??[],o=a.filter(e=>e.isDirectory).slice(0,H_),s=a.filter(e=>!e.isDirectory).slice(0,U_);return(0,G.jsxs)(G.Fragment,{children:[o.map(e=>(0,G.jsx)(J_,{entry:e,onNavigate:t},e.fullPath)),s.map(e=>(0,G.jsx)(J_,{entry:e,onNavigate:t},e.fullPath))]})}function J_({entry:e,onNavigate:t}){let n=Un(),r=Wn(n,e.fullPath);return(0,G.jsxs)(tv,{$active:!1,onClick:n=>e.isDirectory?t(e.fullPath,xn(n)):void M(e.fullPath),title:e.fullPath,type:`button`,children:[r&&n.useIcons?(0,G.jsx)(sc,{place:r}):(0,G.jsx)(ol,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:18}),(0,G.jsx)(rv,{children:r?.name||e.name})]})}var Y_=C.aside`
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

    &:not(:hover):not(:focus-within) ${()=>iv},
    &:not(:hover):not(:focus-within) ${()=>av} {
        display: none;
    }

    &:hover span,
    &:focus-within span {
        opacity: 1;
    }
`,X_=C.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,Z_=C(X_)`
    margin-top: auto;
`,Q_=C.div`
    display: flex;
    flex-direction: column;
`,$_=C.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${Y_}:hover ${Q_}:hover > &,
    ${Y_}:focus-within ${Q_}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,ev=C.div`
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
`,tv=C.button`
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
`,nv=C.span`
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
`,rv=C.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,iv=C.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,av=C.span`
    display: block;
    width: 100%;
    height: 3px;
    margin-top: 1px;
    border-radius: 2px;
    background: rgba(148, 163, 184, 0.18);
    overflow: hidden;
`,ov=C.span`
    display: block;
    width: ${({$used:e})=>Math.min(Math.max(e,0),1)*100}%;
    height: 100%;
    border-radius: 2px;
    background: ${({$tone:e})=>e};
`;function sv({tabs:e,onRestore:t,open:n,onOpenChange:r,shortcut:i=``}){let a=D(),o=Wp(),s=(0,V.useRef)(null),c=r;return(0,V.useEffect)(()=>{if(!n)return;let e=e=>{s.current?.contains(e.target)||c(!1)},t=()=>c(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[n]),(0,G.jsxs)(cv,{ref:s,children:[(0,G.jsx)(lv,{$active:n,"data-shortcut":i||void 0,onClick:()=>c(!n),title:a(`recently_closed_tabs`),type:`button`,children:(0,G.jsx)(Ei,{size:15})}),n&&(0,G.jsxs)(uv,{children:[(0,G.jsxs)(dv,{children:[(0,G.jsxs)(fv,{children:[(0,G.jsx)(Ei,{size:12}),a(`recently_closed_tabs`)]}),(0,G.jsx)(pv,{onClick:()=>c(!1),title:a(`close`),type:`button`,children:(0,G.jsx)(ji,{size:10})})]}),e.length===0?(0,G.jsx)(yv,{children:a(`no_recently_closed_tabs`)}):(0,G.jsx)(mv,{children:[...e].reverse().map((n,r)=>{let i=e.length-1-r,a=Bp(n);return(0,G.jsxs)(hv,{onClick:()=>{c(!1),t(i)},title:n,type:`button`,children:[(0,G.jsx)(Hp,{location:n}),(0,G.jsxs)(gv,{children:[(0,G.jsx)(_v,{children:o(n)}),(0,G.jsx)(vv,{children:a?o(n):n})]})]},`${i}-${n}`)})})]})]})}var cv=C.div`
    position: relative;
    display: flex;
`,lv=C.button`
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
`,uv=C.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 390px;
    max-height: 440px;
    overflow: hidden;
    ${yo}
    ${Se}
`,dv=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,fv=C.span`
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
`,pv=C.button`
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
`,mv=C.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
`,hv=C.button`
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
`,gv=C.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,_v=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,vv=C.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,yv=C.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`;function bv({tabs:e,groups:t,savedGroups:n,onSelect:r,onRestoreGroup:i,onOpenHistory:a,open:o,onOpenChange:s}){let c=D(),l=(0,V.useRef)(null),u=s;return(0,V.useEffect)(()=>{if(!o)return;let e=e=>{l.current?.contains(e.target)||u(!1)},t=()=>u(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[o]),(0,G.jsxs)(Sv,{ref:l,children:[(0,G.jsx)(Cv,{$active:o,onClick:()=>u(!o),title:c(`all_tabs`),type:`button`,children:(0,G.jsx)(Di,{size:15})}),o&&(0,G.jsxs)(wv,{children:[(0,G.jsxs)(Tv,{children:[(0,G.jsxs)(Ev,{children:[(0,G.jsx)(Di,{size:12}),c(`all_tabs`)]}),(0,G.jsx)(Dv,{onClick:()=>u(!1),title:c(`close`),type:`button`,children:(0,G.jsx)(ji,{size:10})})]}),(0,G.jsxs)(Ov,{children:[(0,G.jsx)(kv,{children:c(`open_tabs`)}),e.map(e=>{let n=e.groupId?t.find(t=>t.id===e.groupId):void 0;return(0,G.jsxs)(Av,{onClick:()=>{u(!1),r(e.id)},title:e.path||e.title,type:`button`,children:[(0,G.jsx)(jv,{children:(0,G.jsx)(xv,{tab:e})}),(0,G.jsxs)(Mv,{children:[(0,G.jsxs)(Nv,{children:[e.pinned&&(0,G.jsx)(Pv,{children:(0,G.jsx)(xi,{size:9})}),e.title]}),(0,G.jsxs)(Iv,{children:[n&&(0,G.jsxs)(Lv,{children:[(0,G.jsx)(Rv,{$color:n.color}),n.name]}),(0,G.jsx)(Fv,{children:e.path})]})]})]},e.id)}),(0,G.jsx)(kv,{children:c(`saved_groups`)}),n.length===0?(0,G.jsx)(Bv,{children:c(`no_closed_groups`)}):n.map((e,t)=>(0,G.jsxs)(Av,{onClick:()=>{u(!1),i(t)},title:`${e.name} (${e.count})`,type:`button`,children:[(0,G.jsx)(jv,{children:(0,G.jsx)(zv,{$color:e.color})}),(0,G.jsxs)(Mv,{children:[(0,G.jsx)(Nv,{children:e.name}),(0,G.jsx)(Fv,{children:b(c,e.count,`k_1_item`,`count_items`)})]})]},`${e.name}-${t}`))]}),(0,G.jsxs)(Vv,{onClick:e=>{u(!1),a(e.ctrlKey||e.metaKey)},title:c(`history`),type:`button`,children:[(0,G.jsx)(Ti,{size:14}),c(`history`)]})]})]})}function xv({tab:e}){switch(e.kind){case`home`:return(0,G.jsx)(li,{size:13});case`settings`:return(0,G.jsx)(bi,{size:13});case`recycle`:return(0,G.jsx)(ki,{size:13});case`gallery`:return(0,G.jsx)(Li,{size:13});case`history`:return(0,G.jsx)(Ti,{size:13});default:return e.archive?(0,G.jsx)(Bi,{size:13}):(0,G.jsx)(ui,{size:13})}}var Sv=C.div`
    position: relative;
    display: flex;
`,Cv=C.button`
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
`,wv=C.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 390px;
    max-height: min(70vh, 520px);
    overflow: hidden;
    ${yo}
    ${Se}
`,Tv=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,Ev=C.span`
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
`,Dv=C.button`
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
`,Ov=C.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
`,kv=C.span`
    padding: 9px 12px 5px;
    font-size: 9px;
    font-weight: 600;
    color: var(--text-muted);
    letter-spacing: 0.08em;
    text-transform: uppercase;
`,Av=C.button`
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
`,jv=C.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-muted);
`,Mv=C.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Nv=C.span`
    display: flex;
    align-items: center;
    gap: 5px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Pv=C.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--accent-primary);
`,Fv=C.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Iv=C.span`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,Lv=C.span`
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 10px;
    white-space: nowrap;
`,Rv=C.span`
    width: 7px;
    height: 7px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$color:e})=>e};
`,zv=C.span`
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
`,Bv=C.p`
    padding: 12px 12px 16px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Vv=C.button`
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
`,Hv=C.span`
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
`;function Uv({tasks:e,onClear:t,onCancel:n,open:r,onOpenChange:i,shortcut:a=``}){let o=D(),s=(0,V.useRef)(null),c=e.filter(e=>e.state===`running`||e.state===`cancelling`).length,l=e.length;return(0,V.useEffect)(()=>{if(!r)return;let e=e=>{s.current?.contains(e.target)||i(!1)},t=()=>i(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[r,i]),(0,G.jsxs)(Gv,{ref:s,children:[(0,G.jsxs)(Kv,{$active:r,"data-shortcut":a||void 0,onClick:()=>i(!r),title:c>0?b(o,c,`k_1_operation_running`,`count_operations_running`):o(`status_center`),type:`button`,children:[(0,G.jsx)(Oi,{size:13}),l>0&&(0,G.jsx)(Hv,{children:l>9?`9+`:l})]}),r&&(0,G.jsxs)(qv,{children:[(0,G.jsxs)(Jv,{children:[(0,G.jsxs)(Yv,{children:[(0,G.jsx)(Oi,{size:12}),o(`status_center`)]}),(0,G.jsxs)(Xv,{children:[(0,G.jsx)(Zv,{disabled:e.every(e=>e.state===`running`),onClick:t,type:`button`,children:o(`clear_finished`)}),(0,G.jsx)(Qv,{onClick:()=>i(!1),title:o(`close`),type:`button`,children:(0,G.jsx)(ji,{size:10})})]})]}),e.length===0?(0,G.jsx)(ey,{children:o(`no_operations_yet`)}):(0,G.jsx)($v,{children:e.map(e=>(0,G.jsx)(Wv,{onCancel:n,task:e},e.id))})]})]})}function Wv({task:e,onCancel:t}){let n=D(),r=e.bytesTotal>0?e.bytesTotal:e.total,i=e.bytesTotal>0?e.bytesDone:e.done,a=r>0?Math.min(100,i/r*100):0,o=e.state===`running`||e.state===`cancelling`,s=e.state===`cancelling`;return(0,G.jsxs)(ty,{children:[(0,G.jsxs)(ny,{children:[(0,G.jsx)(ry,{$state:e.state,children:e.state===`done`?(0,G.jsx)(Ai,{size:10}):e.state===`failed`?(0,G.jsx)(ji,{size:10}):(0,G.jsx)(iy,{})}),(0,G.jsx)(ay,{title:e.label,children:e.label}),s&&(0,G.jsx)(oy,{children:n(`cancelling`)}),!s&&e.bytesTotal>0&&(0,G.jsxs)(oy,{children:[h(e.bytesDone),` / `,h(e.bytesTotal)]}),!s&&e.bytesTotal===0&&e.total>0&&(0,G.jsxs)(oy,{children:[e.done,` / `,e.total]}),e.cancellable&&o&&(0,G.jsx)(sy,{disabled:s,onClick:()=>t(e.id),title:n(`stop_this_operation`),type:`button`,children:(0,G.jsx)(ji,{size:9})})]}),o&&(0,G.jsx)(cy,{children:(0,G.jsx)(ly,{$percent:a,$indeterminate:r===0})}),e.error&&(0,G.jsx)(uy,{children:e.error})]})}var Gv=C.div`
    position: relative;
    display: flex;
`,Kv=C.button`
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
`,qv=C.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    width: 348px;
    max-height: 396px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    ${yo}
    ${Se}
`,Jv=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,Yv=C.span`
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
`,Xv=C.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,Zv=C.button`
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
`,Qv=C.button`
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
`,$v=C.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
    padding: 4px;
`,ey=C.p`
    margin: 0;
    padding: 24px 12px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,ty=C.div`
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
`,ny=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,ry=C.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$state:e})=>e===`failed`?`rgba(239, 68, 68, 0.18)`:e===`done`?`rgba(34, 197, 94, 0.16)`:`rgba(var(--accent-rgb), 0.18)`};
    color: ${({$state:e})=>e===`failed`?`#f87171`:e===`done`?`#4ade80`:`var(--accent-primary)`};
`,iy=C.span`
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
`,ay=C.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,oy=C.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,sy=C.button`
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
`,cy=C.div`
    height: 4px;
    margin: 7px 0 0 26px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
`,ly=C.div`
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
`,uy=C.p`
    margin: 5px 0 0 26px;
    color: #f87171;
    font-size: 10px;
    word-break: break-word;
`;async function dy(){if(!T.available)return[];try{return(await ge.readBlock(`/history`)).rows.map(e=>{let t=py(e.paths);return{id:Number(e.id),label:String(e.label),paths:t.length>0?t.split(``):[],at:Number(e.at),applied:Number(e.applied)!==0,restorable:Number(e.restorable)!==0}})}catch{return(await T.request(`fs.history.list`)).entries}}async function fy(e){return T.available?(await T.request(`fs.history.undoTo`,{id:e})).ok:!1}function py(e){return typeof e==`string`?e:``}function my({open:e,onOpenChange:t,shortcut:n=``}){let r=D(),[i,a]=(0,V.useState)([]),[o,s]=(0,V.useState)(!1),c=(0,V.useRef)(null),l=t,u=()=>void dy().then(a,()=>a([]));(0,V.useEffect)(()=>{if(!e)return;u();let t=window.setInterval(u,1e3),n=e=>{c.current?.contains(e.target)||l(!1)},r=()=>l(!1);return window.addEventListener(`pointerdown`,n),window.addEventListener(`blur`,r),()=>{window.clearInterval(t),window.removeEventListener(`pointerdown`,n),window.removeEventListener(`blur`,r)}},[e]);let d=async e=>{s(!0);try{await fy(e),u()}finally{s(!1)}};return(0,G.jsxs)(_y,{ref:c,children:[(0,G.jsx)(vy,{$active:e,"data-shortcut":n||void 0,onClick:()=>l(!e),title:r(`history`),type:`button`,children:(0,G.jsx)(Ti,{size:14})}),e&&(0,G.jsxs)(yy,{children:[(0,G.jsxs)(by,{children:[(0,G.jsxs)(xy,{children:[(0,G.jsx)(Ti,{size:12}),r(`history`)]}),(0,G.jsx)(Sy,{onClick:()=>l(!1),title:r(`close`),type:`button`,children:(0,G.jsx)(ji,{size:10})})]}),i.length===0?(0,G.jsx)(jy,{children:r(`no_operations_yet`)}):(0,G.jsx)(Cy,{children:i.map(e=>(0,G.jsxs)(wy,{children:[(0,G.jsxs)(Ty,{children:[(0,G.jsxs)(Ey,{children:[(0,G.jsx)(gy,{label:e.label}),hy(r,e.label)]}),(0,G.jsx)(Dy,{children:m(e.at)})]}),e.paths.length>0&&(0,G.jsxs)(Oy,{title:e.paths.join(`
`),children:[e.paths.slice(0,3).join(` · `),e.paths.length>3?` +${e.paths.length-3}`:``]}),(0,G.jsx)(ky,{children:(0,G.jsx)(Ay,{disabled:!e.applied||!e.restorable||o,onClick:()=>void d(e.id),type:`button`,children:r(`undo`)})})]},e.id))})]})]})}function hy(e,t){if(t===`new_folder`)return e(`new_folder`);if(t===`new_file`)return e(`new_file`);if(t===`new_shortcut`)return e(`new_shortcut`);if(t===`paste_text`)return e(`paste_text`);if(t===`paste_image`)return e(`paste_image`);let n=t.match(/^(Move|Copy|Delete) (\d+) item\(s\)$/);if(n){let t=n[1],r=Number(n[2]);return e(t===`move`?`move_count_items`:t===`copy`?`copy_count_items`:`delete_count_items`,{count:r})}let r=t.match(/^Compress (.+)$/);if(r)return`${e(`compress`)} ${r[1]}`;let i=t.match(/^Rename (.+)$/);return i?`${e(`rename`)} ${i[1]}`:t}function gy({label:e}){return e.startsWith(`delete`)?(0,G.jsx)(ki,{size:13}):e.startsWith(`move`)||e.startsWith(`copy`)?(0,G.jsx)(ga,{size:13}):e.startsWith(`rename`)?(0,G.jsx)(Xi,{size:13}):e.startsWith(`compress`)?(0,G.jsx)(Bi,{size:13}):e.startsWith(`new`)?(0,G.jsx)(gi,{size:13}):(0,G.jsx)(vi,{size:13})}var _y=C.div`
    position: relative;
    display: flex;
`,vy=C.button`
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
`,yy=C.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 390px;
    max-height: 440px;
    overflow: hidden;
    ${yo}
    ${Se}
`,by=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,xy=C.span`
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
`,Sy=C.button`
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
`,Cy=C.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
`,wy=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 12px;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);

    &:last-child {
        border-bottom: 0;
    }
`,Ty=C.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
`,Ey=C.span`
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
`,Dy=C.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,Oy=C.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ky=C.div`
    display: flex;
    justify-content: flex-end;
`,Ay=C.button`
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
`,jy=C.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,My=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(My||{}),Ny=[0,1],Py=[1,0],Fy=[2,3],Iy=[3,2],Ly={L:Ny,M:Py,Q:Fy,H:Iy},Ry=/^\d*$/,zy=/^[A-Z0-9 $%*+./:-]*$/,By=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,Vy=1,Hy=40,Uy=3,Wy=3,Gy=40,Ky=10,qy=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],Jy=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],Yy=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<Vy||e>Hy)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,My.Timing),this.setFunctionModule(e,6,e%2==0,My.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,Zy(r,e));this.setFunctionModule(8,7,Zy(r,6)),this.setFunctionModule(8,8,Zy(r,7)),this.setFunctionModule(7,8,Zy(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,Zy(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,Zy(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,Zy(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=Zy(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,My.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,My.Alignment)}setFunctionModule(e,t,n,r=My.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==fb(t,n))throw RangeError(`Invalid argument`);let r=Jy[n[0]][t],i=qy[n[0]][t],a=Math.floor(db(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=pb(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=mb(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(db(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=Zy(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?(r++,r===5?e+=Uy:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*Gy),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*Gy}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?(r++,r===5?e+=Uy:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*Gy),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*Gy}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=Wy)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*Ky,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function Xy(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function Zy(e,t){return!!(e>>>t&1)}var Qy=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},$y=[1,10,12,14],eb=[2,9,11,13],tb=[4,8,16,16];function nb(e,t){return e[Math.floor((t+7)/17)+1]}function rb(e){let t=[];for(let n of e)Xy(n,8,t);return new Qy(tb,e.length,t)}function ib(e){if(!sb(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);Xy(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new Qy($y,e.length,t)}function ab(e){if(!cb(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=By.indexOf(e.charAt(n))*45;r+=By.indexOf(e.charAt(n+1)),Xy(r,11,t)}return n<e.length&&Xy(By.indexOf(e.charAt(n)),6,t),new Qy(eb,e.length,t)}function ob(e){return e===``?[]:sb(e)?[ib(e)]:cb(e)?[ab(e)]:[rb(ub(e))]}function sb(e){return Ry.test(e)}function cb(e){return zy.test(e)}function lb(e,t){let n=0;for(let r of e){let e=nb(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function ub(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function db(e){if(e<Vy||e>Hy)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function fb(e,t){return Math.floor(db(e)/8)-qy[t[0]][e]*Jy[t[0]][e]}function pb(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=hb(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=hb(n,2)}return t}function mb(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=hb(t,e))}return n}function hb(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function gb(e,t,n=1,r=40,i=-1,a=!0){if(!(Vy<=n&&n<=r&&r<=Hy)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=fb(o,t)*8,i=lb(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[Py,Fy,Iy])a&&s<=fb(o,e)*8&&(t=e);let c=[];for(let t of e){Xy(t.mode[0],4,c),Xy(t.numChars,nb(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=fb(o,t)*8;Xy(0,Math.min(4,l-c.length),c),Xy(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)Xy(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new Yy(o,t,u,i)}function _b(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?ob(e):Array.isArray(e)?[rb(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=gb(c,Ly[n],i,a,o,r),u=vb({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function vb(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=My.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}function yb(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function bb(e,t={}){let n=_b(e,t),{pixelSize:r=10,whiteColor:i=`white`,blackColor:a=`black`}=t,o=n.size*r,s=n.size*r,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`,l=[];for(let e=0;e<n.size;e++)for(let t=0;t<n.size;t++){let i=t*r,a=e*r;n.data[e][t]&&l.push(`M${i},${a}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${yb(i)}" width="${s}" height="${o}"/>`,c+=`<path fill="${yb(a)}" d="${l.join(``)}"/>`,c+=`</svg>`,c}function xb({currentFolder:e,open:t,onOpenChange:r,shortcut:i=``}){let a=D(),[o,s]=(0,V.useState)(null),[c,l]=(0,V.useState)(!1),u=(0,V.useRef)(null),d=r;(0,V.useEffect)(()=>{if(!t)return;let e=()=>void Bl().then(s,()=>void 0);e();let n=window.setInterval(e,2500),r=e=>{u.current?.contains(e.target)||d(!1)},i=()=>d(!1);return window.addEventListener(`pointerdown`,r),window.addEventListener(`blur`,i),()=>{window.clearInterval(n),window.removeEventListener(`pointerdown`,r),window.removeEventListener(`blur`,i)}},[t]),(0,V.useEffect)(()=>{let e=()=>void Bl().then(s,()=>void 0);e();let t=window.setInterval(e,5e3);return()=>window.clearInterval(t)},[]);let f=async e=>{l(!0);try{s(await e())}finally{l(!1)}},p=o?.shares.some(t=>n(t.path,e))??!1;return(0,G.jsxs)(Sb,{ref:u,children:[(0,G.jsxs)(Cb,{$active:t,"data-shortcut":i||void 0,onClick:()=>d(!t),title:a(`share_folders`),type:`button`,children:[(0,G.jsx)(ua,{size:15}),o&&o.shares.length>0&&(0,G.jsx)(Hv,{children:o.shares.length>9?`9+`:o.shares.length})]}),t&&(0,G.jsxs)(wb,{children:[(0,G.jsxs)(Tb,{children:[(0,G.jsxs)(Eb,{children:[(0,G.jsx)(ya,{size:12}),a(`share`)]}),(0,G.jsx)(Db,{onClick:()=>d(!1),title:a(`close`),type:`button`,children:(0,G.jsx)(ji,{size:10})})]}),(0,G.jsxs)(Ob,{children:[(0,G.jsxs)(kb,{children:[(0,G.jsx)(Pi,{size:15}),(0,G.jsxs)(`span`,{children:[(0,G.jsx)(`strong`,{children:o?.deviceName||a(`this_device`)}),(0,G.jsx)(Pb,{children:o?.fingerprint??``})]})]}),o?.shares.length===0&&(0,G.jsx)(Fb,{children:a(`no_folders_are_shared_yet`)}),o?.shares.map(e=>(0,G.jsxs)(Ib,{children:[(0,G.jsxs)(Lb,{children:[(0,G.jsx)(Rb,{title:e.path,children:e.name}),(0,G.jsx)(Bb,{disabled:c,onClick:()=>void f(()=>Hl(e.id)),title:a(`stop_sharing`),type:`button`,children:(0,G.jsx)(ji,{size:10})})]}),(0,G.jsx)(zb,{title:e.path,children:e.path}),(0,G.jsxs)(Vb,{children:[(0,G.jsxs)(Hb,{$active:e.mode===`client`,onClick:()=>void f(()=>Ul(e.id,`client`)),title:a(`only_paired_devices_can_open_this_folder_in_the_app`),type:`button`,children:[(0,G.jsx)(Pi,{size:11}),a(`app`)]}),(0,G.jsxs)(Hb,{$active:e.mode===`web`,onClick:()=>void f(()=>Ul(e.id,`web`)),title:a(`any_device_with_a_browser_can_open_this_folder`),type:`button`,children:[(0,G.jsx)(fa,{size:11}),a(`web`)]})]})]},e.id)),(0,G.jsxs)(Ub,{disabled:c||e.length===0||p,onClick:()=>void f(()=>Vl(e,`client`)),title:p?a(`this_folder_is_already_shared`):e,type:`button`,children:[(0,G.jsx)(gi,{size:12}),a(`share_this_folder`)]}),o?.webRunning&&(0,G.jsxs)(Wb,{children:[(0,G.jsxs)(Gb,{children:[(0,G.jsx)(fa,{size:12}),a(`browser_access`)]}),(0,G.jsxs)(jb,{children:[(0,G.jsx)(Mb,{children:o.urls.map(e=>(0,G.jsx)(Kb,{onClick:()=>void A(e),type:`button`,children:e},e))}),o.preferredUrl&&(0,G.jsx)(Ab,{value:o.preferredUrl})]}),(0,G.jsx)(Pb,{children:a(`open_one_of_these_addresses_on_any_device_on_the_same_network`)})]})]})]})]})}var Sb=C.div`
    position: relative;
    display: flex;
`,Cb=C.button`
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
`,wb=C.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 400px;
    max-height: min(560px, 78vh);
    overflow: hidden;
    ${yo}
    ${Se}
`,Tb=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,Eb=C.span`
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
`,Db=C.button`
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
`,Ob=C.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-height: 0;
    overflow-y: auto;
    padding: 10px 12px 14px;
`,kb=C.div`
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
`;function Ab({value:e}){let t=D(),n=(0,V.useMemo)(()=>bb(e,{ecc:`M`,border:2,pixelSize:4,blackColor:`#000000`,whiteColor:`#ffffff`}),[e]);return(0,G.jsx)(Nb,{dangerouslySetInnerHTML:{__html:n},role:`img`,title:t(`scan_the_code_to_open_this_share_on_a_phone`)})}var jb=C.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,Mb=C.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,Nb=C.div`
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
`,Pb=C.small`
    color: var(--text-muted);
    font-size: 10px;
    overflow-wrap: anywhere;
`,Fb=C.p`
    padding: 16px 8px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,Ib=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--bg-rgb), 0.34);
`,Lb=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,Rb=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,zb=C.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Bb=C.button`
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
`,Vb=C.div`
    display: flex;
    gap: 4px;
    margin-top: 3px;
`,Hb=C.button`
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
`,Ub=C.button`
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
`,Wb=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-top: 4px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--accent-rgb), 0.06);
`,Gb=C.span`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,Kb=C.button`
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
`;function qb(){let e=D();return(0,G.jsx)(Jb,{title:e(`always_applies_to_every_folder`),children:e(`global`)})}var Jb=C.span`
    padding: 1px 6px;
    border: 1px solid rgba(148, 163, 184, 0.4);
    border-radius: 999px;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 400;
    letter-spacing: 0.04em;
    text-transform: none;
    color: var(--text-muted);
`;function Yb({view:e,onChange:t,onColumns:n,showImages:r,onShowImages:i,disabled:a,open:o,onOpenChange:s,shortcut:c=``}){let l=D(),[u,d]=(0,V.useState)(!1),f=o??u,p=s??d,m=(0,V.useRef)(null);(0,V.useEffect)(()=>{if(!f)return;let e=()=>p(!1),t=e=>{m.current?.contains(e.target)||p(!1)},n=e=>{e.key===`Escape`&&p(!1)};return window.addEventListener(`pointerdown`,t),window.addEventListener(`blur`,e),window.addEventListener(`keydown`,n),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`blur`,e),window.removeEventListener(`keydown`,n)}},[f]),(0,V.useEffect)(()=>{a&&p(!1)},[a]);let h=e.columns,g=e=>{let t=new Set(h);t.has(e)?t.delete(e):t.add(e);let r=bu.map(e=>e.id).filter(e=>t.has(e));t.has(`linkTarget`)&&r.push(`linkTarget`),n(r)};return(0,G.jsxs)(Xb,{ref:m,children:[(0,G.jsx)(Zb,{$active:f,"data-shortcut":c||void 0,disabled:a,onClick:()=>p(!f),title:l(`view`),type:`button`,children:e.mode===`grid`?(0,G.jsx)(Ci,{size:14}):(0,G.jsx)(Si,{size:14})}),f&&(0,G.jsxs)(Qb,{children:[(0,G.jsxs)($b,{children:[(0,G.jsx)(Sa,{size:11}),l(`view`)]}),(0,G.jsxs)(tx,{children:[(0,G.jsxs)(nx,{$on:e.mode===`list`,onClick:()=>t({mode:`list`}),type:`button`,children:[(0,G.jsx)(Si,{size:12}),` `,l(`list`)]}),(0,G.jsxs)(nx,{$on:e.mode===`grid`,onClick:()=>t({mode:`grid`}),type:`button`,children:[(0,G.jsx)(Ci,{size:12}),` `,l(`grid`)]})]}),(0,G.jsxs)($b,{children:[(0,G.jsx)(Si,{size:11}),l(`list_icon_size`)]}),(0,G.jsxs)(rx,{children:[(0,G.jsx)(`input`,{"aria-label":l(`list_icon_size`),max:48,min:16,onChange:e=>t({iconSize:Number(e.target.value)}),step:2,type:`range`,value:e.iconSize}),(0,G.jsxs)(ix,{children:[e.iconSize,`px`]})]}),(0,G.jsxs)($b,{children:[(0,G.jsx)(Ci,{size:11}),l(`grid_size`)]}),(0,G.jsxs)(rx,{children:[(0,G.jsx)(`input`,{"aria-label":l(`grid_size`),max:260,min:100,onChange:e=>t({gridSize:Number(e.target.value)}),step:4,type:`range`,value:e.gridSize}),(0,G.jsxs)(ix,{children:[e.gridSize,`px`]})]}),(0,G.jsxs)($b,{children:[(0,G.jsx)(xa,{size:11}),l(`columns`),(0,G.jsx)(qb,{}),(0,G.jsx)(ex,{onClick:()=>window.dispatchEvent(new Event(`yafm.reset-column-widths`)),title:l(`reset_column_widths`),type:`button`,children:l(`reset_widths`)})]}),bu.map(e=>(0,G.jsxs)(ax,{children:[(0,G.jsx)(`input`,{checked:h.includes(e.id),onChange:()=>g(e.id),type:`checkbox`}),(0,G.jsx)(`span`,{children:l(e.label)})]},e.id)),(0,G.jsxs)(ax,{children:[(0,G.jsx)(`input`,{checked:h.includes(`linkTarget`),onChange:()=>g(`linkTarget`),type:`checkbox`}),(0,G.jsx)(`span`,{children:l(`link_target_after_the_name`)})]}),(0,G.jsxs)($b,{children:[(0,G.jsx)(Mi,{size:11}),l(`preview_panel`),(0,G.jsx)(qb,{})]}),(0,G.jsxs)(ax,{children:[(0,G.jsx)(`input`,{checked:r,onChange:()=>i(!r),type:`checkbox`}),(0,G.jsx)(`span`,{children:l(`preview_under_the_list`)})]})]})]})}var Xb=C.div`
    position: relative;
    display: flex;
    height: 100%;
`,Zb=C.button`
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
`,Qb=C.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    width: 244px;
    padding: 12px;
    ${yo}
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
`,$b=C.div`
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
`,ex=C.button`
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
`,tx=C.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,nx=C.button`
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
`,rx=C.div`
    display: flex;
    align-items: center;
    gap: 8px;

    input {
        flex: 1;
        accent-color: var(--accent-primary);
    }
`,ix=C.span`
    min-width: 34px;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
    text-align: right;
`,ax=C.label`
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
`,ox=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,G.jsx)(`path`,{d:`M6.5 2 3.5 5l3 3`})}),sx=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,G.jsx)(`path`,{d:`M3.5 2 6.5 5l-3 3`})}),cx=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.3,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,G.jsx)(`path`,{d:`m2 2 6 6M8 2 2 8`})}),lx=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,strokeLinecap:`round`,...e,children:(0,G.jsx)(`path`,{d:`M2 5h6`})}),ux=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:(0,G.jsx)(`rect`,{height:6,width:6,x:2,y:2})}),dx=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:[(0,G.jsx)(`rect`,{height:6,width:6,x:3,y:1}),(0,G.jsx)(`rect`,{height:6,width:6,x:1,y:3})]});function fx({tabs:e,activeId:t,closedTabs:n,onRestoreClosed:r,onSelect:i,onClose:a,onNewTab:o,onReorder:s,onTransferToTab:c,view:l,onViewChange:u,onColumns:d,showImages:f,onShowImages:p,tasks:m,onClearTasks:h,onCancelTask:g,activityOpen:_,onActivityOpenChange:v,panel:y,onPanelChange:b,trayCount:x,trayVisible:S,onToggleTray:C,split:w,canSplit:T,onToggleSplit:E,details:k,canDetails:ee,onToggleDetails:te,shortcuts:ne,currentFolder:re,groups:ie=[],selectedTabs:ae,onToggleGroup:oe,onTabContextMenu:A,onGroupContextMenu:se,onTabSelect:ce,onReorderGroup:le,onReorderToEnd:ue,onReorderGroupToEnd:de,savedGroups:fe=[],onRestoreSavedGroup:pe,onOpenHistory:me}){let he=D(),ge=O(),M=j(),[_e,ve]=(0,V.useState)({left:!1,right:!1}),[N,ye]=(0,V.useState)(null),[P,be]=(0,V.useState)(null),[xe,Se]=(0,V.useState)(null),[Ce,we]=(0,V.useState)(null),[Te,Ee]=(0,V.useState)(`before`),F=(0,V.useRef)(null),I=(0,V.useRef)(null),De=(0,V.useRef)(null),Oe=(0,V.useCallback)(()=>{let e=I.current;if(!e)return;let t=e.scrollLeft>1,n=e.scrollLeft+e.clientWidth<e.scrollWidth-1;ve(e=>e.left===t&&e.right===n?e:{left:t,right:n})},[]);(0,V.useEffect)(()=>{Oe();let e=I.current;if(!e)return;let t=new ResizeObserver(Oe);return t.observe(e),()=>t.disconnect()},[Oe,e.length]),(0,V.useEffect)(()=>()=>{F.current&&window.clearTimeout(F.current.timer)},[]),(0,V.useEffect)(()=>{De.current?.scrollIntoView({behavior:`smooth`,block:`nearest`,inline:`nearest`})},[t]);let ke=e=>I.current?.scrollBy({left:e,behavior:`smooth`}),Ae=()=>{F.current&&window.clearTimeout(F.current.timer),F.current=null,we(null)},je=(0,V.useRef)(void 0),Me=()=>{window.clearTimeout(je.current),je.current=void 0,Se(null)},Ne=()=>{window.clearTimeout(je.current),je.current=window.setTimeout(()=>Se(null),160)},Pe=()=>{window.clearTimeout(je.current),je.current=void 0},Fe=(e,t)=>{if(!e.collapsed)return;let n=t.getBoundingClientRect();Se({id:e.id,left:Math.max(8,Math.min(n.left,window.innerWidth-288)),top:n.bottom+5})};(0,V.useEffect)(()=>()=>window.clearTimeout(je.current),[]),(0,V.useEffect)(()=>{xe&&!ie.find(e=>e.id===xe.id)?.collapsed&&Se(null)},[ie,xe]);let Ie=e=>e.groupId?ie.find(t=>t.id===e.groupId):void 0,Le=[],Re=new Map;for(let n of e){let e=Ie(n);if(!e){Le.push({kind:`tab`,tab:n});continue}let r=Re.get(e.id);r||(r={kind:`group`,group:e,tabs:[]},Re.set(e.id,r),Le.push(r)),e.collapsed&&n.id!==t||r.tabs.push(n)}let L=e=>(0,G.jsxs)(kx,{$active:e.id===t,$dragging:N===e.id,$dropTarget:Ce===e.id,$dropAfter:Te===`after`,$pinned:!!e.pinned,$selected:ae?.has(e.id)??!1,$split:!!e.split,draggable:!0,onDragEnter:t=>{if(!ll(t.dataTransfer)||!px(e)||(t.preventDefault(),F.current?.id===e.id))return;Ae(),we(e.id);let n=window.setTimeout(()=>{i(e.id),F.current=null},500);F.current={id:e.id,timer:n}},onDragLeave:t=>{let n=t.relatedTarget;n instanceof Node&&t.currentTarget.contains(n)||(F.current?.id===e.id||Ce===e.id)&&Ae()},onDragEnd:()=>{ye(null),Ae()},onDragOver:t=>{if(P||N){if(e.id!==N&&e.groupId!==P){let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2?`after`:`before`;(Ce!==e.id||Te!==r)&&(we(e.id),Ee(r))}t.preventDefault()}else ll(t.dataTransfer)&&px(e)&&(t.preventDefault(),t.dataTransfer.dropEffect=t.ctrlKey?`copy`:`move`)},onDragStart:()=>ye(e.id),onDrop:t=>{t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2;if(P)le?.(P,e.id,r),be(null);else if(N)s(N,e.id,r,e.groupId??null);else if(px(e)&&ll(t.dataTransfer)){let{paths:n,move:r}=ul(t);n.length>0&&(i(e.id),c(n,e.path,!t.ctrlKey&&r))}ye(null),Ae()},onClick:t=>{ce?ce(e.id,t):i(e.id)},onContextMenu:t=>{t.preventDefault(),A?.(e.id,t.clientX,t.clientY)},ref:e.id===t?De:void 0,title:e.path||e.title,type:`button`,children:[(0,G.jsx)(mx,{tab:e}),!e.pinned&&(0,G.jsx)(Ax,{children:e.title}),!e.pinned&&e.partner&&(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(jx,{children:`|`}),(0,G.jsx)(hx,{place:e.partner.place}),(0,G.jsx)(Ax,{children:e.partner.title})]}),!e.pinned&&(0,G.jsx)(Mx,{"data-shortcut":W(ne.closeTab),onClick:t=>{t.stopPropagation(),a(e.id)},title:he(`close_tab`),children:(0,G.jsx)(cx,{})})]},e.id);return(0,G.jsxs)(gx,{children:[(0,G.jsx)(_x,{children:(0,G.jsx)(Pi,{size:19})}),(0,G.jsxs)(vx,{children:[_e.left&&(0,G.jsx)(Ox,{onClick:()=>ke(-180),title:he(`scroll_tabs_left`),type:`button`,children:(0,G.jsx)(ox,{})}),(0,G.jsx)(yx,{onScroll:Oe,onWheel:e=>{let t=I.current;!t||t.scrollWidth<=t.clientWidth||t.scrollBy({left:e.deltaY||e.deltaX,behavior:`smooth`})},ref:I,children:Le.map(t=>t.kind===`group`?(0,G.jsxs)(bx,{$color:t.group.color,children:[(0,G.jsxs)(xx,{$collapsed:t.group.collapsed,draggable:!0,onClick:()=>{Me(),oe?.(t.group.id)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),Me(),se?.(t.group.id,e.clientX,e.clientY)},onDragEnd:()=>be(null),onDragOver:e=>{(P&&P!==t.group.id||N)&&e.preventDefault()},onDragStart:e=>{be(t.group.id),e.dataTransfer.effectAllowed=`move`},onDrop:n=>{let r=e.filter(e=>e.groupId===t.group.id),i=n.currentTarget.getBoundingClientRect(),a=n.clientX>i.left+i.width/2,o=a?r[r.length-1]:r[0];if(P){if(P===t.group.id)return;n.preventDefault(),o&&le?.(P,o.id,a),be(null)}else N&&!r.some(e=>e.id===N)&&(n.preventDefault(),o&&s(N,o.id,a,t.group.id),ye(null))},onPointerEnter:e=>Fe(t.group,e.currentTarget),onPointerLeave:Ne,title:t.group.collapsed?he(`expand_group`):he(`collapse_group`),type:`button`,children:[(0,G.jsx)(Sx,{style:{background:t.group.color}}),(0,G.jsx)(Cx,{children:t.group.name}),(0,G.jsx)(wx,{children:t.group.count}),(0,G.jsx)(Tx,{$collapsed:t.group.collapsed,children:(0,G.jsx)(sx,{})})]}),t.tabs.map(L)]},`group-${t.group.id}`):L(t.tab))}),_e.right&&(0,G.jsx)(Ox,{onClick:()=>ke(180),title:he(`scroll_tabs_right`),type:`button`,children:(0,G.jsx)(sx,{})}),(0,G.jsx)(Px,{"data-shortcut":W(ne.newTab),onClick:o,title:he(`new_tab`),type:`button`,children:(0,G.jsx)(gi,{size:13})}),(0,G.jsx)(Nx,{onDragOver:e=>{(N||P)&&e.preventDefault()},onDrop:e=>{(N||P)&&(e.preventDefault(),P?(de?.(P),be(null)):N&&(ue?.(N),ye(null)))}})]}),xe&&(()=>{let t=ie.find(e=>e.id===xe.id),n=t?e.filter(e=>e.groupId===t.id):[];return!t||n.length===0?null:(0,vo.createPortal)((0,G.jsx)(Ex,{onPointerEnter:Pe,onPointerLeave:Ne,style:{left:xe.left,top:xe.top},children:n.map(e=>(0,G.jsxs)(Dx,{onClick:()=>{Me(),i(e.id)},type:`button`,children:[(0,G.jsx)(mx,{tab:e}),(0,G.jsx)(`span`,{children:e.title})]},e.id))}),document.body)})(),(0,G.jsx)(Fx,{...M}),(0,G.jsxs)(Ix,{children:[(0,G.jsx)(Rx,{$active:w,"data-shortcut":W(ne.splitView),disabled:!T,onClick:E,title:he(w?`close_split_view`:`split_view`),type:`button`,children:(0,G.jsx)(xa,{size:15})}),(0,G.jsx)(Rx,{$active:k,"data-shortcut":W(ne.detailsPanel),disabled:!ee,onClick:te,title:he(k?`hide_details_panel`:`show_details_panel`),type:`button`,children:(0,G.jsx)(Sa,{size:15})}),(0,G.jsxs)(Lx,{$active:S,"data-shortcut":W(ne.fileTray),onClick:C,title:he(S?`hide_file_tray`:`show_file_tray`),type:`button`,children:[(0,G.jsx)(da,{size:14}),x>0&&(0,G.jsx)(Hv,{children:x>9?`9+`:x})]}),(0,G.jsx)(bv,{tabs:e,groups:ie,savedGroups:fe,onSelect:e=>i(e),onRestoreGroup:e=>pe?.(e),onOpenHistory:e=>me?.(e),open:y===`tabs`,onOpenChange:e=>b(e?`tabs`:null)}),(0,G.jsx)(sv,{onRestore:r,tabs:n,open:y===`closedTabs`,onOpenChange:e=>b(e?`closedTabs`:null),shortcut:W(ne.closedTabsPanel)}),(0,G.jsx)(my,{open:y===`history`,onOpenChange:e=>b(e?`history`:null),shortcut:W(ne.historyPanel)}),(0,G.jsx)(xb,{currentFolder:re,open:y===`share`,onOpenChange:e=>b(e?`share`:null),shortcut:W(ne.sharePanel)}),(0,G.jsx)(Uv,{tasks:m,onClear:h,onCancel:g,open:_,onOpenChange:v,shortcut:W(ne.statusCenter)}),(0,G.jsx)(Yb,{disabled:e.find(e=>e.id===t)?.kind!==`files`,onChange:u,onColumns:d,onShowImages:p,showImages:f,view:l,open:y===`view`,onOpenChange:e=>b(e?`view`:null),shortcut:W(ne.viewMenu)}),(0,G.jsx)(zx,{onClick:ge.minimize,title:he(`minimize`),type:`button`,children:(0,G.jsx)(lx,{})}),(0,G.jsx)(zx,{onClick:ge.toggleMaximize,title:ge.maximized?he(`restore`):he(`maximize`),type:`button`,children:ge.maximized?(0,G.jsx)(dx,{}):(0,G.jsx)(ux,{})}),(0,G.jsx)(Bx,{onClick:ge.close,title:he(`close`),type:`button`,children:(0,G.jsx)(cx,{})})]})]})}function px(e){return e.kind===`files`&&(!y(e.path)||x(e.path))}function mx({tab:e}){switch(e.kind){case`home`:return(0,G.jsx)(li,{size:13});case`settings`:return(0,G.jsx)(bi,{size:13});case`recycle`:return(0,G.jsx)(ki,{size:13});default:return e.archive?(0,G.jsx)(Bi,{size:13}):(0,G.jsx)(hx,{place:e.place})}}function hx({place:e}){return e?(0,G.jsx)(sc,{place:e,size:13}):(0,G.jsx)(ui,{size:13})}var gx=C.header`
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
`,_x=C.span`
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
`,vx=C.div`
    display: flex;
    align-items: flex-end;
    gap: 4px;
    min-width: 0;
    flex: 0 1 auto;
    margin-left: 10px;
    padding-top: 5px;
`,yx=C.div`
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
`,bx=C.div`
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
`,xx=C.button`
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
`,Sx=C.span`
    width: 8px;
    height: 8px;
    flex-shrink: 0;
    border-radius: 50%;
`,Cx=C.span`
    max-width: 92px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,wx=C.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,Tx=C.span`
    display: grid;
    place-items: center;
    transform: rotate(${({$collapsed:e})=>e?`0deg`:`90deg`});
    transition: transform 120ms ease;

    svg {
        width: 9px;
        height: 9px;
        stroke-width: 1.4;
    }
`,Ex=C.div`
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
`,Dx=C.button`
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
`,Ox=C.button`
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
`,kx=C.button`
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
`,Ax=C.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
`,jx=C.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    opacity: 0.7;
`,Mx=C.span`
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
`,Nx=C.div`
    flex: 1;
    min-width: 12px;
    align-self: stretch;
`,Px=C.button`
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
`,Fx=C.div`
    flex: 1;
    min-width: 28px;
`,Ix=C.div`
    display: flex;
    flex-shrink: 0;
`,Lx=C.button`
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
`,Rx=C.button`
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
`,zx=C.button`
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
`,Bx=C(zx)`
    &:hover {
        background: #e81123;
        color: #fff;
    }
`;function Vx(){let[e,t]=(0,V.useState)(null),n=(0,V.useRef)(null),r=(0,V.useRef)(void 0);return(0,V.useEffect)(()=>{let e=()=>{window.clearTimeout(r.current),r.current=void 0},i=()=>{e(),n.current=null,t(null)},a=e=>{let t=e.getAttribute(`title`);t!==null&&(e.setAttribute(`data-tooltip`,t),e.removeAttribute(`title`))},o=e=>{a(e),e.querySelectorAll(`[title]`).forEach(a)},s=new MutationObserver(e=>{for(let t of e)t.type===`attributes`?t.target instanceof Element&&a(t.target):t.addedNodes.forEach(e=>{e instanceof Element&&o(e)})});s.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:[`title`],childList:!0}),document.querySelectorAll(`[title]`).forEach(a);let c=e=>e instanceof Element?e.closest(`[data-tooltip]`):null,l=(i,a)=>{let o=i.getAttribute(`data-tooltip`)??``;if(o.length===0)return;let s=i.dataset.shortcut??``;n.current=i;let c=()=>{if(n.current!==i)return;let e=i.getBoundingClientRect();t({text:o,shortcut:s,center:e.left+e.width/2,top:e.top,bottom:e.bottom})};e(),a?c():r.current=window.setTimeout(c,350)},u=e=>{let t=c(e.target);t!==n.current&&(i(),t&&l(t,!1))},d=e=>{let t=n.current;t&&(e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||i())},f=e=>{let t=c(e.target);t&&t!==n.current&&(i(),l(t,!0))},p=()=>i();return window.addEventListener(`pointerover`,u),window.addEventListener(`pointerout`,d),window.addEventListener(`focusin`,f),window.addEventListener(`focusout`,p),window.addEventListener(`pointerdown`,i,!0),window.addEventListener(`blur`,i),window.addEventListener(`scroll`,i,!0),window.addEventListener(`resize`,i),()=>{s.disconnect(),i(),window.removeEventListener(`pointerover`,u),window.removeEventListener(`pointerout`,d),window.removeEventListener(`focusin`,f),window.removeEventListener(`focusout`,p),window.removeEventListener(`pointerdown`,i,!0),window.removeEventListener(`blur`,i),window.removeEventListener(`scroll`,i,!0),window.removeEventListener(`resize`,i)}},[]),e?(0,vo.createPortal)((0,G.jsx)(Hx,{tooltip:e}),document.body):null}function Hx({tooltip:e}){let t=(0,V.useRef)(null),[n,r]=(0,V.useState)(()=>Math.max(8,e.center-120)),[i,a]=(0,V.useState)(()=>e.bottom+6);return(0,V.useLayoutEffect)(()=>{let n=t.current;if(!n)return;let i=n.getBoundingClientRect(),o=Math.max(8,window.innerWidth-i.width-8),s=e.bottom+6;r(Math.max(8,Math.min(e.center-i.width/2,o))),a(s+i.height<=window.innerHeight-8?s:Math.max(8,e.top-i.height-6))},[e]),(0,G.jsxs)(Ux,{ref:t,role:`tooltip`,style:{left:n,top:i},children:[(0,G.jsx)(Wx,{children:e.text}),e.shortcut&&(0,G.jsx)(Gx,{children:e.shortcut})]})}var Ux=C.div`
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
`,Wx=C.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 11px;
    line-height: 1.45;
`,Gx=C.kbd`
    flex-shrink: 0;
    padding: 2px 6px;
    border: 1px solid var(--border-color-hover);
    border-radius: 4px;
    background: var(--bg-input);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    white-space: nowrap;
`,Kx=[{id:`ui`,label:`interface`,sample:`Yet Another File Manager`,variable:`--font-sans`,fallback:`Inter`},{id:`title`,label:`titles`,sample:`Overview · Settings`,variable:`--font-title`,fallback:`interface`},{id:`names`,label:`file_names`,sample:`holiday-photo.jpg`,variable:`--font-names`,fallback:`interface`},{id:`details`,label:`details_panel`,sample:`Size · Modified · Attributes`,variable:`--font-details`,fallback:`interface`},{id:`path`,label:`address_bar`,sample:`C:\\Users\\me\\Documents`,variable:`--font-path`,fallback:`monospace`},{id:`mono`,label:`monospace`,sample:`const answer = 42;`,variable:`--font-mono`,fallback:`JetBrains Mono`},{id:`preview`,label:`text_preview`,sample:`The quick brown fox jumps over the lazy dog.`,variable:`--font-preview`,fallback:`monospace`}];function qx(e){return`"${e.replaceAll(`"`,``)}"`}function Jx(e){let t=document.documentElement.style;for(let n of Kx){let r=e?.[n.id]?.trim();r?t.setProperty(n.variable,`${qx(r)}, var(--font-cjk)`):t.removeProperty(n.variable)}}async function Yx(){return T.available?(await T.request(`app.fonts`)).fonts??[]:[]}function Xx({deviceName:e,code:t,onAccept:n,onReject:r}){let i=D(),a=(0,V.useRef)(null);return(0,V.useEffect)(()=>{a.current?.focus();let e=e=>{e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[n,r]),(0,vo.createPortal)((0,G.jsx)(Zx,{children:(0,G.jsxs)(Qx,{role:`alertdialog`,"aria-modal":`true`,children:[(0,G.jsxs)($x,{children:[(0,G.jsx)(ua,{size:15}),i(`pair_for_sharing`)]}),(0,G.jsx)(eS,{children:i(`device_wants_to_pair_with_this_device_for_sharing_folders`,{device:e})}),(0,G.jsx)(tS,{children:t}),(0,G.jsx)(nS,{children:i(`check_that_the_other_device_shows_the_same_code_before_accepting`)}),(0,G.jsxs)(rS,{children:[(0,G.jsx)(iS,{onClick:r,type:`button`,children:i(`reject`)}),(0,G.jsx)(aS,{onClick:n,ref:a,type:`button`,children:i(`accept`)})]})]})}),document.body)}var Zx=C.div`
    position: fixed;
    inset: 0;
    z-index: 4500;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.68);
    backdrop-filter: blur(6px);
    ${L}
`,Qx=C.div`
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
`,$x=C.h2`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;

    svg {
        color: var(--accent-primary);
    }
`,eS=C.p`
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.6;
`,tS=C.div`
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
`,nS=C.p`
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,rS=C.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 4px;
`,iS=C.button`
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
`,aS=C(iS)`
    border-color: transparent;
    background: var(--accent-primary);
    color: #fff;

    &:hover {
        background: var(--accent-primary);
        color: #fff;
        filter: brightness(1.08);
    }
`,oS=new Map;function sS(e,t){let n=[],r=t;for(;r&&r!==e;){let e=r.parentElement;if(!e)return``;n.push(`${r.tagName}:${Array.prototype.indexOf.call(e.children,r)}`),r=e}return n.reverse().join(`/`)}function cS(e,t){if(t.length===0)return null;let n=e;for(let e of t.split(`/`)){let[t,r]=e.split(`:`),i=n?.children[Number(r)];if(!i||i.tagName!==t)return null;n=i}return n instanceof HTMLElement?n:null}function lS(e,t,n){if(!(t instanceof HTMLElement)||!e.contains(t))return;let r=sS(e,t);if(r.length===0)return;let i=oS.get(n);i||(i=new Map,oS.set(n,i)),t.scrollTop===0&&t.scrollLeft===0?i.delete(r):i.set(r,{top:t.scrollTop,left:t.scrollLeft})}function uS(e){oS.delete(e)}function dS(e,t){let n=oS.get(t);if(!n||n.size===0)return()=>void 0;let r=new Map(n),i=new Set,a=Date.now()+15e3,o=!1,s=()=>{o=!0;for(let e of i)window.clearTimeout(e);i.clear(),e.removeEventListener(`wheel`,s,!0),e.removeEventListener(`pointerdown`,s,!0),e.removeEventListener(`touchstart`,s,!0),e.removeEventListener(`keydown`,s,!0)},c=()=>{if(o)return;let t=!1;for(let[n,i]of r){let r=cS(e,n);if(!r){t=!0;continue}let a=Math.max(0,r.scrollHeight-r.clientHeight),o=Math.min(i.top,a);Math.abs(r.scrollTop-o)>1&&(r.scrollTop=o),i.left>0&&(r.scrollLeft=i.left),a<i.top&&(t=!0)}if(t&&Date.now()<a){let e=window.setTimeout(()=>{i.delete(e),c()},250);i.add(e)}};return e.addEventListener(`wheel`,s,{capture:!0,passive:!0}),e.addEventListener(`pointerdown`,s,{capture:!0,passive:!0}),e.addEventListener(`touchstart`,s,{capture:!0,passive:!0}),e.addEventListener(`keydown`,s,!0),c(),s}var fS=C.button`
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
`,pS=C.span`
    width: 1px;
    height: 20px;
    margin: 0 3px;
    background: var(--border-color);
`,mS=`modulepreload`,hS=function(e){return`/`+e},gS={},_S=function(e){return e.pathname.endsWith(`.css`)},vS=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},yS=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=hS(t,n);let r=s(t),i=_S(r);return vS(gS,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:mS,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},bS=(0,V.lazy)(()=>yS(()=>import(`./OverviewView-fBf7dGz8.js`).then(e=>e.n).then(e=>({default:e.OverviewView})),__vite__mapDeps([0,1,2,3,4,5,6]))),xS=(0,V.lazy)(()=>yS(()=>import(`./SettingsView-IBOeBYqX.js`).then(e=>({default:e.SettingsView})),__vite__mapDeps([7,1,3,4,2,5]))),SS=(0,V.lazy)(()=>yS(()=>import(`./GalleryView-D4KfiFY9.js`).then(e=>e.n).then(e=>({default:e.GalleryView})),__vite__mapDeps([8,1,3,4,2]))),CS=(0,V.lazy)(()=>yS(()=>import(`./RecycleView-CFo_XfAG.js`).then(e=>({default:e.RecycleView})),__vite__mapDeps([9,1,3,4,2,5]))),wS=(0,V.lazy)(()=>yS(()=>import(`./HistoryView-D-v2d6K6.js`).then(e=>({default:e.HistoryView})),__vite__mapDeps([10,1,3,4,2,6]))),TS=0,ES=new Set;function DS(e){ES.add(e),T.send({type:`app.navigate.done`,payload:{path:e}})}var OS=20,kS=[`#4f8cff`,`#a855f7`,`#ec4899`,`#ef4444`,`#f59e0b`,`#22c55e`,`#14b8a6`,`#94a3b8`],AS=[`blue`,`purple`,`pink`,`red`,`orange`,`yellow`,`green`,`teal`];function jS(){return`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}var MS=4e3,NS=2e4,PS=[{value:`0`,label:`auto`},{value:`932`,label:`japanese_cp932`},{value:`936`,label:`simplified_chinese_cp936`},{value:`950`,label:`traditional_chinese_cp950`},{value:`949`,label:`korean_cp949`},{value:`1252`,label:`western_cp1252`},{value:`1250`,label:`central_european_cp1250`},{value:`1251`,label:`cyrillic_cp1251`},{value:`866`,label:`russian_dos_cp866`},{value:`1254`,label:`turkish_cp1254`},{value:`1253`,label:`greek_cp1253`},{value:`1256`,label:`arabic_cp1256`},{value:`1255`,label:`hebrew_cp1255`},{value:`1257`,label:`baltic_cp1257`},{value:`874`,label:`thai_cp874`},{value:`65001`,label:`utf_8`}];function FS(e){return e.history[e.index]??zp(`home`)}function IS(e){return Bp(FS(e))??`files`}function LS(e){let t=FS(e);return Bp(t)?``:e.listing?.path||t}function RS(e){let t=e.tabs.find(t=>t.id===e.activeId);return e.activePane!==`secondary`||!t?.splitWith||IS(t)!==`files`?e.activeId:e.tabs.find(e=>e.id===t.splitWith)?.id??e.activeId}function zS(e){return{x:Math.max(0,Math.min(e.x,window.innerWidth-320)),y:Math.max(38,Math.min(e.y,window.innerHeight-100))}}function BS(e,t){return{mode:e.view?.mode??t.mode,iconSize:e.view?.iconSize||t.iconSize||Ae().iconSize,gridSize:e.view?.gridSize||t.gridSize||Ae().gridSize,sort:e.view?.sort??Ae().sort,sortDescending:e.view?.sortDescending??Ae().sortDescending,columns:t.columns??Ae().columns??[]}}function VS(e=zp(`home`)){return TS+=1,{id:`tab-${TS}`,listing:null,loading:!Bp(e),error:null,history:[e],index:0,fresh:!0,view:null}}function HS(e){return e instanceof Error?e.message:String(e)}function US(e){let t=Il(e);if(t){if(t.path.length===0)return null;let e=t.path.split(`/`).slice(0,-1).join(`/`);return Ll(t.deviceId,t.shareId,e)}let n=e.replace(/[\\/]+$/,``);if(n.length===0)return null;let r=Math.max(n.lastIndexOf(`\\`),n.lastIndexOf(`/`));return r<0?null:r===2&&n[1]===`:`?`${n.slice(0,2)}\\`:n.slice(0,r)}function WS(e){let t=v(e),n=t.toLowerCase(),r=[`.tar.gz`,`.tar.bz2`,`.tar.xz`].find(e=>n.endsWith(e));if(r)return t.slice(0,-r.length);let i=t.lastIndexOf(`.`);return i>0?t.slice(0,i):t}function GS(e){return y(e)?$e(e):void 0}function KS(e,t){let n=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0);return b(e,t.entries.length,`k_1_item_size`,`count_items_size`,{size:h(n)})}function qS(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function JS(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function YS(){let e=D(),[t,r]=(0,V.useState)(()=>[VS()]),[o,c]=(0,V.useState)(()=>t[0].id),[u,d]=(0,V.useState)(()=>new Set([t[0].id])),f=(0,V.useRef)(t[0].id),[m,h]=(0,V.useState)([]),[C,w]=(0,V.useState)([]),[E,O]=(0,V.useState)(null),[k,ne]=(0,V.useState)(null),[re,ae]=(0,V.useState)(null),[A,j]=(0,V.useState)(()=>{let e=$a(`yafm.split.ratio`,.5);return e>=.2&&e<=.8?e:.5}),[le,de]=(0,V.useState)([]),[ge,_e]=(0,V.useState)([]),[be,xe]=(0,V.useState)(null),[Se,Ee]=(0,V.useState)(null),[F,ke]=(0,V.useState)(null),je=se(),Me=at(),[Ne,Re]=(0,V.useState)(null);(0,V.useEffect)(()=>(xt(e=>Re(e)),()=>xt(null)),[]),(0,V.useEffect)(()=>{if(!Ne)return;let t=null,n=!0;return sn(Ne.move?`move`:`copy`,e(`copy_conflicts`)).then(e=>{n?t=e:cn(e)},()=>void 0),()=>{n=!1,cn(t)}},[Ne]);let[L,ze]=(0,V.useState)(En),[Be,He]=(0,V.useState)(0),[Ue,We]=(0,V.useState)(0),[Ke,qe]=(0,V.useState)(0),[et,tt]=(0,V.useState)(En),[rt,it]=(0,V.useState)(0),[ot,st]=(0,V.useState)(0),[lt,ut]=(0,V.useState)(0),[dt,ft]=(0,V.useState)(0),pt=(0,V.useRef)(dt);pt.current=dt;let[ht,gt]=(0,V.useState)([]),[_t,vt]=(0,V.useState)(10),[z,bt]=(0,V.useState)(null),Et=ie(s(z?.themeMode)),At=(0,V.useMemo)(()=>(z?.favorites??[]).map(e=>i(e.path)),[z?.favorites]),[jt,Mt]=(0,V.useState)(0),[B,Pt]=(0,V.useState)(()=>pn()),[Ft,It]=(0,V.useState)(0),[Lt,Bt]=(0,V.useState)(0),[Vt,Ht]=(0,V.useState)(0),[Ut,H]=(0,V.useState)(!0),[Wt,Kt]=(0,V.useState)(()=>{let e=$a(`yafm.preview.width`,320);return e>=220?e:320}),[qt,Jt]=(0,V.useState)(null),[Yt,Xt]=(0,V.useState)(null),[Zt,Qt]=(0,V.useState)({kind:null,info:null}),[$t,en]=(0,V.useState)(`primary`),[tn,nn]=(0,V.useState)(null),[un,dn]=(0,V.useState)(null),[fn,mn]=(0,V.useState)(null),[hn,gn]=(0,V.useState)(null),[yn,Cn]=(0,V.useState)(null),[wn,Dn]=(0,V.useState)({primary:0,secondary:0}),[On,kn]=(0,V.useState)({primary:null,secondary:null}),[An,jn]=(0,V.useState)(null),[Mn,Nn]=(0,V.useState)([]),[Pn,In]=(0,V.useState)({}),[Ln,Rn]=(0,V.useState)(!1),[zn,Bn]=(0,V.useState)(null),Vn=(0,V.useRef)(null),[Un,Kn]=(0,V.useState)(null),[qn,Jn]=(0,V.useState)(``),Yn=(0,V.useRef)([]),Xn=(0,V.useRef)([]),[Zn,Qn]=(0,V.useState)([]),[$n,er]=(0,V.useState)([]),[tr,nr]=(0,V.useState)(!1),rr=(0,V.useMemo)(()=>tr?new Set($n.map(e=>e.path)):new Set,[$n,tr]),[ir,ar]=(0,V.useState)(!1),[or,sr]=(0,V.useState)([]),[cr,lr]=(0,V.useState)(null),ur=(0,V.useRef)(0),[dr,fr]=(0,V.useState)(()=>{let e=to(`yafm.tray.position`);return typeof e?.x==`number`&&typeof e?.y==`number`?zS({x:e.x,y:e.y}):zS({x:Math.max(20,window.innerWidth-340),y:110})}),K=(0,V.useCallback)(()=>{fr(e=>zS(e)),ar(!0)},[]),q=t.find(e=>e.id===o)??t[0],J=IS(q),pr=FS(q),mr=LS(q),hr=J===`files`?q.listing?.parent??US(mr):null,gr=q.splitWith?t.find(e=>e.id===q.splitWith):void 0,_r=J===`files`&&gr!==void 0,vr=gr?LS(gr):``,yr=gr?gr.listing?.parent??US(vr):null,br=_r&&gr&&$t===`secondary`?gr:q,xr=z?.defaultView??Ae(),Sr=BS(br,xr);(0,V.useEffect)(()=>{g(z?.accentColor,z?.secondaryColor,Et)},[z?.accentColor,z?.secondaryColor,Et]),(0,V.useEffect)(()=>{Jx(z?.fonts)},[z?.fonts]),(0,V.useEffect)(()=>{l(z?.timeFormat,z?.timeFormatPattern),_(z?.relativeTime,z?.relativeTimeWindowMinutes)},[z?.timeFormat,z?.timeFormatPattern,z?.relativeTime,z?.relativeTimeWindowMinutes]),(0,V.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!z?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[z?.backgroundSource]),(0,V.useEffect)(()=>(ue(e=>new Promise(t=>{lr({id:++ur.current,prompt:e,resolve:t})})),()=>ue(null)),[]),(0,V.useEffect)(()=>{en(`primary`)},[o]),(0,V.useEffect)(()=>{tt(En),st(0),ut(0)},[J]),(0,V.useEffect)(()=>{st(0)},[et.query,et.matchCase,et.regex]),(0,V.useEffect)(()=>{st(e=>lt===0?0:Math.min(e,lt-1))},[lt]);let Cr=Sr.columns.includes(`linkCount`),wr=(0,V.useMemo)(()=>{let e={},t=ic(z),n={};for(let[e,t]of Object.entries(z?.placeNames??{}))n[i(e)]=t;for(let t of le)e[i(t.path)]=t;for(let r of t)if(r.kind===`quick`&&r.id!==`quick`)for(let t of r.places??[]){let r=i(t),a=le.find(e=>i(e.path)===r);e[r]={name:n[r]??a?.name??(v(t)||t),path:t,kind:`folder`,icon:a?.icon??z?.placeIcons?.[t]??null}}return e},[le,z]),Tr=Pp(),Er=(0,V.useMemo)(()=>({places:wr,useIcons:z?.systemIcons===!1}),[wr,z?.systemIcons]),Dr=z?.defaultView?.showImages??Ae().showImages,Or=z?.defaultView?.imageStripHeight??Ae().imageStripHeight,kr=J===`home`?(0,G.jsx)(Yi,{size:13}):J===`settings`?(0,G.jsx)(bi,{size:13}):J===`recycle`?(0,G.jsx)(ki,{size:13}):J===`gallery`?(0,G.jsx)(Li,{size:13}):J===`history`?(0,G.jsx)(Ti,{size:13}):void 0,Ar=L.open&&L.query.length>0,jr=(0,V.useDeferredValue)(L),Mr=(0,V.useMemo)(()=>Ar&&br.listing?br.listing.entries.filter(e=>Fn(e.isDirectory?Gn(Er,e.fullPath,e.name):e.name,jr)).map(e=>e.fullPath):[],[Ar,jr,br.listing,Er]);(0,V.useEffect)(()=>{He(0)},[L.query,L.matchCase,L.regex,br.listing?.path]);let Nr=Mr.length===0?-1:Math.min(Be,Mr.length-1);(0,V.useEffect)(()=>{d(e=>e.has(o)?e:new Set([o]))},[o]);let Pr=(0,V.useRef)(null),Fr=(0,V.useRef)(br.id);Fr.current=br.id;let Ir=br.id,Lr=FS(br);(0,V.useEffect)(()=>{let e=Pr.current;if(!e)return;let t=t=>lS(e,t.target,Fr.current);return e.addEventListener(`scroll`,t,!0),()=>e.removeEventListener(`scroll`,t,!0)},[]);let Rr=(0,V.useRef)(null);(0,V.useEffect)(()=>{let e=Rr.current;Rr.current={id:Ir,location:Lr},e&&e.id===Ir&&e.location!==Lr&&uS(Ir)},[Ir,Lr]),(0,V.useEffect)(()=>{let e=Pr.current;if(e)return dS(e,Ir)},[Ir,Lr]);let zr=(0,V.useCallback)(()=>{ze(e=>({...e,open:!1,query:``})),He(0)},[]),Br=(0,V.useCallback)(()=>{ze(e=>({...e,open:!0})),We(e=>e+1)},[]),Vr=(0,V.useCallback)(()=>{tt(e=>({...e,open:!0})),it(e=>e+1)},[]),Hr=(0,V.useCallback)(()=>{tt(En),st(0),ut(0)},[]),Ur=(0,V.useCallback)(e=>{st(t=>lt===0?0:(Math.min(t,lt-1)+e+lt)%lt)},[lt]),Wr=(0,V.useCallback)(e=>{ze(t=>({...t,open:!0,query:t.open?t.query+e:e})),We(e=>e+1)},[]),Gr=(0,V.useCallback)(e=>{He(t=>Mr.length===0?0:(Math.min(t,Mr.length-1)+e+Mr.length)%Mr.length)},[Mr.length]),Y=(0,V.useRef)({tabs:t,activeId:o,activePane:$t});Y.current={tabs:t,activeId:o,activePane:$t};let Kr=(0,V.useRef)(z);Kr.current=z;let qr=(0,V.useRef)(!1),Jr=(0,V.useRef)([]),X=(0,V.useCallback)((e,t)=>{r(n=>n.map(n=>n.id===e?{...n,...t(n)}:n))},[]),Yr=(0,V.useRef)(new Map),Xr=(0,V.useCallback)(e=>{let t=(Yr.current.get(e)??0)+1;return Yr.current.set(e,t),()=>Yr.current.get(e)===t},[]),Zr=(0,V.useRef)(new Map),Qr=(0,V.useRef)(new Map),$r=(0,V.useRef)(new Map),ei=(0,V.useCallback)((e,t)=>{let n=$r.current.get(e);if(!n)return t;let r=!1,i=t.map(e=>e.isEncrypted==null&&n[e.name]===!0?(r=!0,{...e,isEncrypted:!0}):e);return r?i:t},[]),ti=(0,V.useCallback)(e=>{let t=Zr.current.get(e.path),n=Qr.current.get(e.path),r=ei(e.path,e.entries);return!t&&!n?r===e.entries?e:{...e,entries:r}:{...e,entries:r,folderSizes:{...e.folderSizes,...t},counts:{...e.counts,...n}}},[ei]),ni=(0,V.useCallback)((e,t)=>{T.available&&t&&e===RS(Y.current)&&T.send({type:`fs.focus`,payload:{path:t}})},[]),ri=(0,V.useCallback)(async(e,t,n)=>{if(!(t&&Fl(t)))try{let r=(await ye(t,Cr)).listing;if(!n()||!r)return;X(e,e=>e.loading?{listing:ti({...r,total:r.entries.length,signature:0}),view:r.view??null}:{})}catch{}},[Cr,X,ti]),Z=(0,V.useCallback)(async(e,t,r=!1)=>{let i=Xr(e);zr(),ni(e,t);let a=!r||!Y.current.tabs.find(t=>t.id===e)?.listing,o=!r&&t!==void 0;X(e,e=>{if(!o)return{listing:r?e.listing:null,loading:!0,error:null,fresh:r&&e.fresh};let i=e.history[e.index],a=i!==void 0&&n(i,t);return{listing:null,loading:!0,error:null,fresh:!1,history:a?e.history:[...e.history.slice(0,e.index+1),t],index:a?e.index:e.index+1}});try{a&&ri(e,t,i);let n=t&&Fl(t)?await Yl(t,r?Y.current.tabs.find(t=>t.id===e)?.listing?.signature??0:0):await Ye(t,!0,Cr,pt.current,t?GS(t):void 0,e,r);if(!i())return;if(n.unchanged){X(e,()=>({loading:!1}));return}X(e,e=>({listing:ti(n),view:n.view??null,loading:!1,fresh:!1,history:o?e.history.map((t,r)=>r===e.index?n.path:t):e.history,index:e.index})),!r&&!Fl(n.path)&&he(n.path).then(()=>Mt(e=>e+1))}catch(n){if(!i())return;let a=Y.current.tabs.find(t=>t.id===e),o=t&&t.length>0?t:a?LS(a):``,s=US(o),c=HS(n);if(o&&Te(c)){let n=p(o),a=await Ie(n,!!$e(n));if(a){Ze(n,a),i()&&Z(e,t,r);return}}X(e,e=>({listing:{path:o,parent:s,total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:c,...r?{}:{history:[...e.history.slice(0,e.index+1),o],index:e.index+1}}))}},[Xr,Cr,X,ni,zr,ri,ti]),ii=(0,V.useRef)(new Set),ai=(0,V.useRef)(new Set),oi=(0,V.useCallback)((e,t,n)=>ai.current.has(e)?zt(t,n):t,[]),si=(0,V.useCallback)(async e=>{let t=Y.current.tabs.find(t=>t.id===e),r=t?.listing;if(!t||IS(t)!==`files`||!r)return;let i=r.entries.length;if(i<=0||i>=(r.total??0)||ci.current.has(e))return;let a=`${e}|${r.path}|${i}`;if(ii.current.add(a))try{let a=await Fe(r.path,i,r.view?.sort??`name`,r.view?.sortDescending??!1);X(e,o=>{let s=o.listing;if(!s||!n(s.path,r.path)||s.entries.length!==i||s.view?.sort!==r.view?.sort)return{};let c=[...s.entries,...ei(s.path,a.entries)],l=a.total,u=oi(e,c,BS(t,xr));return l>0&&u.length>=l&&ai.current.delete(e),{listing:{...s,entries:u,total:l}}})}catch{}finally{ii.current.delete(a)}},[ei,X,oi,xr]),ci=(0,V.useRef)(new Set),Q=(0,V.useCallback)(async e=>{let t=Y.current.tabs.find(t=>t.id===e),r=t?.listing;if(t&&IS(t)===`files`&&r&&!(r.entries.length>=(r.total??0))&&ci.current.add(e))try{let t=[],i=r.entries.length,a=r.total??0;for(;i<a;){let e=await Fe(r.path,i,r.view?.sort??`name`,r.view?.sortDescending??!1,void 0,Math.min(MS,Math.max(a-i,1)));if(e.entries.length===0)break;t.push(ei(r.path,e.entries)),i+=e.entries.length,a=e.total}if(t.length===0)return;X(e,i=>{let o=i.listing;return!o||!n(o.path,r.path)||o.entries.length!==r.entries.length?{}:(ai.current.delete(e),{listing:{...o,entries:[...o.entries,...t.flat()],total:a}})})}catch{}finally{ci.current.delete(e)}},[ei,X]),[li,ui]=(0,V.useState)(0),di=(0,V.useCallback)(async e=>{let t=Y.current.tabs.find(t=>t.id===e)?.listing?.entries.length??0;await Q(e),(Y.current.tabs.find(t=>t.id===e)?.listing?.entries.length??0)>t&&ui(e=>e+1)},[Q]),fi=br.id,hi=IS(br),Si=br.listing?.entries.length??0,Ci=br.listing?.total??0;(0,V.useEffect)(()=>{L.open&&L.query.length!==0&&(hi!==`files`||Si>=Ci||Q(fi))},[L.open,L.query,fi,hi,Si,Ci,Q]),(0,V.useEffect)(()=>{if(Sr.mode!==`grid`||hi!==`files`||Si>=Ci||Ci>NS||Fl(br.listing?.path??``))return;let e=window.setTimeout(()=>void Q(fi),300);return()=>window.clearTimeout(e)},[Sr.mode,fi,hi,Si,Ci,Q,br.listing?.path]);let wi=(0,V.useCallback)((e,t)=>{let n=Vp(t);n&&(Bp(n)?(zr(),Xr(e),X(e,e=>({listing:null,loading:!1,error:null,fresh:!1,history:[...e.history.slice(0,e.index+1),n],index:e.index+1}))):Z(e,n))},[Xr,Z,X,zr]),Ei=(0,V.useCallback)(async(e,t,n)=>{if(zr(),Bp(t)){Xr(e),X(e,()=>({index:n,listing:null,loading:!1,error:null}));return}let r=Xr(e);ni(e,t),X(e,()=>({index:n,listing:null,loading:!0,error:null}));try{Fl(t)||ri(e,t,r);let n=Fl(t)?await Yl(t):await Ye(t,!0,Cr,pt.current,GS(t),e);if(!r())return;X(e,()=>({listing:ti(n),view:n.view??null,loading:!1}))}catch(i){if(!r())return;let a=HS(i);if(Te(a)){let i=p(t),a=await Ie(i,!!$e(i));if(a){Ze(i,a),r()&&Ei(e,t,n);return}}X(e,()=>({listing:{path:t,parent:US(t),total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:HS(i)}))}},[Xr,Cr,X,ni,zr,ri,ti]),Di=(0,V.useCallback)((e,t=!0,n=!0)=>{let{tabs:i,activeId:a}=Y.current,o=(n?i.find(e=>e.id===a&&!e.hidden):void 0)?.group,s={...VS(e??zp(`home`)),group:o};return r(e=>{if(!o||!e.some(e=>e.group===o))return[...e,s];let t=e.reduce((e,t,n)=>t.group===o?n:e,-1),n=[...e];return n.splice(t+1,0,s),n}),t&&c(s.id),e&&!Bp(e)&&Z(s.id,e),s.id},[Z]),Oi=(0,V.useCallback)(e=>{for(let t of Y.current.tabs)IS(t)===`files`&&n(LS(t),e)&&Z(t.id,e,!0)},[Z]),Ai=(0,V.useCallback)((e,t)=>{let r=v(t);for(let i of Y.current.tabs)i.listing?.entries.some(t=>n(t.fullPath,e))&&X(i.id,i=>{let a=i.listing;if(!a)return{};let o=a.entries.map(i=>n(i.fullPath,e)?{...i,name:r,fullPath:t}:i);return{listing:{...a,entries:o,signature:a.signature+1}}})},[X]),Mi=(0,V.useRef)([]);(0,V.useEffect)(()=>{let e=new Set;for(let n of t){let t=n.listing?.path??n.history[n.index]??``;t&&y(t)&&e.add(i(p(t)))}let n=Mi.current.filter(t=>!e.has(t));Mi.current=[...e],n.length>0&&N(n)},[t]);let Ni=(0,V.useCallback)((e,t=!1)=>{t?Di(zp(e)):wi(Y.current.activeId,zp(e))},[Di,wi]),Pi=(0,V.useCallback)(()=>{let e=Vn.current;if(!e)return;let t=e.querySelector(`[data-sidebar-active="true"]`),n=e.querySelector(`button:not([disabled])`);(t??n)?.focus()},[]),Fi=(0,V.useCallback)(e=>{let{tabs:t,activeId:n}=Y.current,i=new Set(e);for(let e of t)i.has(e.id)&&e.splitWith&&i.add(e.splitWith);let a=t.filter(e=>i.has(e.id));if(a.length===0)return;let o=!1;for(let e of a)e.hidden||(o=!0,Xn.current.push(FS(e)),Xn.current.length>OS&&Xn.current.shift());o&&Qn([...Xn.current]);let s=t.filter(e=>!i.has(e.id));if(s.length===0){let e=VS();r([e]),c(e.id);return}let l=Math.max(t.findIndex(t=>t.id===e[0]),0);r(s),i.has(n)&&c(s[Math.min(l,s.length-1)].id)},[]),Ii=(0,V.useCallback)(e=>Fi([e]),[Fi]),Ri=(0,V.useCallback)(()=>{let e=Xn.current.pop();if(!e)return;Qn([...Xn.current]);let t={...VS(e),fresh:!1};r(e=>[...e,t]),c(t.id),IS(t)===`files`&&Z(t.id,LS(t))},[Z]),zi=(0,V.useCallback)(e=>{let t=Xn.current,n=t[e];if(!n)return;t.splice(e,1),Qn([...t]);let i={...VS(n),fresh:!1};r(e=>[...e,i]),c(i.id),IS(i)===`files`&&Z(i.id,LS(i))},[Z]),Vi=(0,V.useCallback)(e=>{let t=Y.current.tabs.find(t=>t.id===e);if(!t)return;let n={...VS(FS(t)),history:[...t.history],index:t.index,fresh:!1,view:t.view,pinned:t.pinned,group:t.group};r(t=>{let r=t.findIndex(t=>t.id===e);return r<0?[...t,n]:[...t.slice(0,r+1),n,...t.slice(r+1)]}),c(n.id),IS(n)===`files`&&Z(n.id,LS(n),!0)},[Z]),Hi=(e,t)=>{if(t.ctrlKey||t.metaKey)d(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n.size===0&&n.add(e),n}),f.current=e;else{if(t.shiftKey&&f.current){let t=Y.current.tabs.filter(e=>!e.hidden).map(e=>e.id),n=t.indexOf(f.current),r=t.indexOf(e);if(n>=0&&r>=0){d(new Set(t.slice(Math.min(n,r),Math.max(n,r)+1))),c(e);return}}d(new Set([e])),f.current=e,c(e)}},Ui=(0,V.useCallback)((e,t)=>{r(n=>{let r=new Set(e),i=n.map(e=>r.has(e.id)?{...e,pinned:t,group:t?void 0:e.group}:e);if(!t)return i;let a=i.filter(e=>r.has(e.id));if(a.length===0)return n;let o=i.filter(e=>!r.has(e.id)),s=o.reduce((e,t,n)=>t.pinned?n:e,-1);return[...o.slice(0,s+1),...a,...o.slice(s+1)]})},[]),Wi=(t,n)=>{let r={id:jS(),name:t.trim()||e(`group`),color:n??kS[m.length%kS.length],collapsed:!1};return h(e=>[...e,r]),r},Gi=(e,t)=>{r(n=>{let r=new Set(e),i=n.filter(e=>r.has(e.id));if(i.length===0)return n;let a=n.filter(e=>!r.has(e.id)),o=i.map(e=>({...e,group:t??void 0,pinned:!t&&e.pinned})),s=n.findIndex(e=>r.has(e.id)),c=n.slice(0,s).filter(e=>!r.has(e.id)).length,l=t?a.reduce((e,n,r)=>n.group===t?r:e,-1):-1,u=l>=0?l+1:c;return[...a.slice(0,u),...o,...a.slice(u)]})},Ki=(e,t)=>h(n=>n.map(n=>n.id===e?{...n,name:t.trim()||n.name}:n)),qi=(e,t)=>h(n=>n.map(n=>n.id===e?{...n,color:t}:n)),Ji=e=>{h(t=>t.map(t=>t.id===e?{...t,collapsed:!t.collapsed}:t))},Zi=e=>{h(t=>t.filter(t=>t.id!==e)),r(t=>t.map(t=>t.group===e?{...t,group:void 0}:t))},Qi=e=>{let t=Y.current.tabs.filter(t=>t.group===e);h(t=>t.filter(t=>t.id!==e)),t.length>0&&Fi(t.map(e=>e.id))},$i=e=>{let t=m.find(t=>t.id===e);if(!t)return;let n=Y.current.tabs.filter(t=>t.group===e&&!t.hidden);if(n.length===0)return;let i={id:jS(),name:t.name,color:t.color,collapsed:!1},a=n.map(e=>({...VS(FS(e)),history:[...e.history],index:e.index,fresh:!1,view:e.view,group:i.id}));h(e=>[...e,i]),r(t=>{let n=t.reduce((t,n,r)=>n.group===e?r:t,-1),r=[...t];return r.splice(n+1,0,...a),r}),c(a[0].id);for(let e of a)IS(e)===`files`&&Z(e.id,LS(e),!0)},ea=e=>{let t=m.find(t=>t.id===e);if(!t)return;let n=Y.current.tabs.filter(t=>t.group===e&&!t.hidden);n.length!==0&&(w(e=>[...e,{name:t.name,color:t.color,tabs:n.map(FS)}]),h(t=>t.filter(t=>t.id!==e)),Fi(n.map(e=>e.id)))},ta=e=>{let t=C[e];if(!t)return;let n={id:jS(),name:t.name,color:t.color,collapsed:!1},i=t.tabs.map(e=>({...VS(e),fresh:!1,group:n.id}));if(i.length!==0){h(e=>[...e,n]),r(e=>[...e,...i]),w(t=>t.filter((t,n)=>n!==e)),c(i[0].id);for(let e of i){if(IS(e)!==`files`)continue;let t=LS(e);Z(e.id,t,!0),Bp(t)||he(t).then(()=>Mt(e=>e+1))}}},na=(e,t)=>{if(!C[e]||t.length===0)return;let n=new Set(t),r=Y.current.tabs.filter(e=>n.has(e.id)&&!e.hidden).map(FS);r.length!==0&&(w(t=>t.map((t,n)=>n===e?{...t,tabs:[...t.tabs,...r]}:t)),Fi(t))},ra=e=>{let t={...VS(),group:e};r(n=>{let r=n.reduce((t,n,r)=>n.group===e?r:t,-1),i=[...n];return i.splice(r+1,0,t),i}),h(t=>t.map(t=>t.id===e?{...t,collapsed:!1}:t)),c(t.id)},ia=(e,t,n=!1)=>{r(r=>{let i=r.filter(t=>t.group===e),a=r.find(e=>e.id===t);if(i.length===0||!a||a.group===e)return r;let o=r.filter(t=>t.group!==e),s=o.findIndex(e=>e.id===t);if(s<0)return r;let c=n?s+1:s;return[...o.slice(0,c),...i,...o.slice(c)]})},aa=e=>{r(t=>{let n=t.find(t=>t.id===e);return n?[...t.filter(t=>t.id!==e),{...n,group:void 0}]:t})},oa=e=>{r(t=>{let n=t.filter(t=>t.group===e);return n.length===0?t:[...t.filter(t=>t.group!==e),...n]})},sa=(e,t)=>{let n=k;ne(null),n&&(n.kind===`rename-group`?Ki(n.group,e):Gi(n.tabs,Wi(e,t).id))},ca=n=>{let r=t.filter(e=>!e.hidden),i=r.find(e=>e.id===n);if(!i)return[];let a=r.filter(e=>u.has(e.id)).map(e=>e.id),o=a.includes(n)&&a.length>1?a:[n],s=o.length>1,c=o.every(e=>r.find(t=>t.id===e)?.pinned),l=o.filter(e=>r.find(t=>t.id===e)?.group),d=[{label:e(`new_group`),icon:(0,G.jsx)(gi,{size:14}),onSelect:()=>ne({kind:`new-group`,tabs:o})},...m.map(e=>({label:e.name,icon:(0,G.jsx)(QS,{style:{background:e.color}}),checked:o.every(t=>r.find(e=>e.id===t)?.group===e.id),onSelect:()=>Gi(o,e.id)}))];l.length>0&&d.push({label:e(`remove_from_group`),icon:(0,G.jsx)(ji,{size:14}),separatorBefore:!0,onSelect:()=>Gi(o,null)}),C.forEach((t,n)=>{d.push({label:`${t.name} (${t.tabs.length})`,icon:(0,G.jsx)($S,{$color:t.color}),onSelect:()=>na(n,o),...n===0?{group:e(`saved_groups`)}:{}})});let f=[];return s||f.push({label:e(`duplicate`),icon:(0,G.jsx)(ga,{size:14}),onSelect:()=>Vi(i.id)}),f.push({label:s?`${e(c?`unpin_tabs`:`pin_tabs`)} (${o.length})`:i.pinned?e(`unpin_tab`):e(`pin_tab`),icon:(0,G.jsx)(xi,{size:14}),onSelect:()=>Ui(o,!c)}),f.push({label:e(`group`),icon:(0,G.jsx)(da,{size:16}),children:d,onSelect:()=>void 0}),f.push({label:s?`${e(`close_tabs`)} (${o.length})`:e(`close_tab`),icon:(0,G.jsx)(ji,{size:14}),separatorBefore:!0,danger:!0,onSelect:()=>{for(let e of o)Ii(e)}}),f},la=(e,t,n)=>{u.has(e)||(d(new Set([e])),f.current=e),O({x:t,y:n,tab:e})},ua=t=>{let n=m.find(e=>e.id===t);return n?[{label:e(`new_tab_in_group`),icon:(0,G.jsx)(gi,{size:14}),onSelect:()=>ra(n.id)},{label:e(`duplicate_group`),icon:(0,G.jsx)(ga,{size:14}),onSelect:()=>$i(n.id)},{label:e(`save_group`),icon:(0,G.jsx)(Bi,{size:14}),onSelect:()=>ea(n.id)},{label:e(`rename_group`),icon:(0,G.jsx)(Xi,{size:14}),separatorBefore:!0,onSelect:()=>ne({kind:`rename-group`,group:n.id,value:n.name})},{label:n.collapsed?e(`expand_group`):e(`collapse_group`),icon:(0,G.jsx)(yi,{size:12}),onSelect:()=>Ji(n.id)},{label:e(`color`),icon:(0,G.jsx)(Ta,{size:16}),children:kS.map((t,r)=>({label:e(AS[r]),icon:(0,G.jsx)(QS,{style:{background:t}}),checked:n.color===t,onSelect:()=>qi(n.id,t)})),onSelect:()=>void 0},{label:e(`ungroup`),icon:(0,G.jsx)(ji,{size:14}),separatorBefore:!0,onSelect:()=>Zi(n.id)},{label:e(`delete_group`),icon:(0,G.jsx)(ki,{size:14}),danger:!0,onSelect:()=>Qi(n.id)}]:[]},pa=(0,V.useCallback)((e,t=!1)=>{t?Di(e):wi(RS(Y.current),e??zp(`home`))},[wi,Di]),ma=(0,V.useCallback)(e=>{let{tabs:t,activeId:n}=Y.current,r=t.filter(e=>!e.hidden);if(r.length<2)return;let i=(Math.max(r.findIndex(e=>e.id===n),0)+e+r.length)%r.length;c(r[i].id)},[]),ha=(0,V.useCallback)(()=>{let{tabs:e,activeId:t}=Y.current,n=e.find(e=>e.id===t);if(!n||IS(n)!==`files`)return;let i=n.splitWith?e.find(e=>e.id===n.splitWith):void 0;if(i){r(e=>e.filter(e=>e.id!==i.id)),X(t,()=>({splitWith:void 0})),en(`primary`);return}let a=LS(n),o={...VS(a),hidden:!0};r(e=>[...e,o]),X(t,()=>({splitWith:o.id})),Z(o.id,a),en(`primary`)},[Z,X]),_a=(0,V.useCallback)(e=>{Kt(e),eo(`yafm.preview.width`,e)},[]),va=(0,V.useCallback)((e,t,n)=>Qt(r=>r.kind===e&&r.info?.path===t?.path&&r.info?.modified===t?.modified&&r.info?.name===t?.name&&r.note===n?r:{kind:e,info:t,note:n}),[]),ya=(0,V.useCallback)((e,t)=>va(`gallery`,e,t),[va]),ba=(0,V.useCallback)((e,t)=>va(`recycle`,e,t),[va]),xa=_r?$t===`secondary`?Yt??qt:qt??Yt:qt,Sa=_r&&$t===`secondary`?wn.secondary:wn.primary,Ea=J===`files`?xa:Zt.kind===J?Zt.info:null,Da=J===`files`?Sa>1?b(e,Sa,`k_1_item_selected`,`count_items_selected`):void 0:Zt.kind===J?Zt.note:void 0,Oa=(0,V.useMemo)(()=>J===`files`&&q.listing?KS(e,q.listing):qn,[J,q.listing,e,qn]),ka=J===`files`?q.listing?.git??null:null,Aa=(0,V.useRef)(null),ja=e=>{e.preventDefault();let t=Aa.current?.getBoundingClientRect();if(!t)return;let n=Math.max(t.width-7,1),r=e=>{let r=Math.min(Math.max((e.clientX-t.left)/n,.2),.8);j(r),eo(`yafm.split.ratio`,r)},i=()=>{window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i)};window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i)},Ma=(e,t,n)=>{t&&nn({x:e.clientX,y:e.clientY,directory:t,refresh:n})},Na=(0,V.useCallback)((e,t)=>{Dn(n=>n[e]===t?n:{...n,[e]:t})},[]),Pa=(0,V.useCallback)(e=>Na(`primary`,e),[Na]),Fa=(0,V.useCallback)(e=>Na(`secondary`,e),[Na]),Ia=(e,t)=>{wn[e]!==0&&kn(n=>({...n,[e]:{token:(n[e]?.token??0)+1,x:t.clientX,y:t.clientY}}))},La=async(e,t=!1)=>{let n=tn;if(nn(null),!n)return;let r=e===null?await yt(n.directory,t):await Ct(n.directory,e);if(!r.ok||r.path===null)return;let i=r.path;zr(),jn(e=>({directory:n.directory,path:i,token:(e?.token??0)+1})),n.refresh()},Ra=(0,V.useCallback)(()=>{let{tabs:e}=Y.current,t=e.find(e=>e.id===RS(Y.current));t&&t.index>0&&Ei(t.id,t.history[t.index-1],t.index-1)},[Ei]),za=(0,V.useCallback)(()=>{let{tabs:e}=Y.current,t=e.find(e=>e.id===RS(Y.current));t&&t.index<t.history.length-1&&Ei(t.id,t.history[t.index+1],t.index+1)},[Ei]),Ba=(0,V.useCallback)(()=>{let{tabs:e}=Y.current,t=e.find(e=>e.id===RS(Y.current));t&&IS(t)===`files`&&t.listing?.parent&&pa(t.listing.parent)},[pa]),Va=(0,V.useRef)(null),Ha=(0,V.useCallback)(()=>{for(let e of Y.current.tabs)e.listing&&Z(e.id,e.listing.path,!0)},[Z]),Ua=(0,V.useCallback)(e=>{e.length!==0&&(sr(t=>{let n=new Set(t.map(e=>e.path)),r=e.filter(e=>!n.has(e.path)&&(n.add(e.path),!0));return r.length>0?[...t,...r]:t}),K())},[K]),Wa=(0,V.useCallback)(async e=>{let t=await St(e);t.length!==0&&Ua(t.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory})))},[Ua]),Ga=(0,V.useCallback)(e=>{let t=new Set(e);sr(e=>e.filter(e=>!t.has(e.path)))},[]),Ka=(0,V.useCallback)(async e=>{let t=Kr.current;if(!t)return;let n=await St(e);if(n.length===0)return;let r=new Set((t.favorites??[]).map(e=>i(e.path))),a=n.filter(e=>!r.has(i(e.path))).map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}));if(a.length===0)return;let o={...t,favorites:[...t.favorites??[],...a]};bt(o),await R(o),It(e=>e+1)},[]),qa=(0,V.useCallback)(async e=>{let t=Kr.current;if(!t)return;let n=new Set(e.map(i)),r=(t.favorites??[]).filter(e=>!n.has(i(e.path)));if(r.length===(t.favorites??[]).length)return;let a={...t,favorites:r};bt(a),await R(a),It(e=>e+1)},[]),Ja=(0,V.useCallback)(()=>sr([]),[]),Ya=(0,V.useRef)(-1),Xa=(0,V.useCallback)(e=>{er(e.entries.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}))),nr(e.move),e.entries.length>0&&K()},[K]),Za=(0,V.useCallback)(async()=>{if(T.available)try{let e=await Ot();Ya.current=e.sequence,Xa(e)}catch{}},[Xa]),Qa=(0,V.useCallback)(async e=>{e.length!==0&&await Dt(e,!1)&&await Za()},[Za]),ro=(0,V.useRef)(or);ro.current=or;let ao=(0,V.useRef)(ir);ao.current=ir;let oo=(0,V.useRef)(!1);(0,V.useEffect)(()=>{let e=z?.trayAutoShow??Ve().trayAutoShow,t=t=>{e&&ll(t)&&(ao.current||(oo.current=!0),K())},n=e=>t(e.dataTransfer),r=e=>t(e.dataTransfer),i=()=>{oo.current&&window.setTimeout(()=>{oo.current&&ro.current.length===0&&ar(!1),oo.current=!1},300)},a=()=>i(),o=()=>i(),s=e=>{e.relatedTarget===null&&i()};return window.addEventListener(`dragstart`,n),window.addEventListener(`dragenter`,r),window.addEventListener(`drop`,a),window.addEventListener(`dragend`,o),document.addEventListener(`dragleave`,s),()=>{window.removeEventListener(`dragstart`,n),window.removeEventListener(`dragenter`,r),window.removeEventListener(`drop`,a),window.removeEventListener(`dragend`,o),document.removeEventListener(`dragleave`,s)}},[K,z?.trayAutoShow]),(0,V.useEffect)(()=>{let e=()=>fr(e=>zS(e));return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]);let so=(0,V.useCallback)(async()=>{let e=ro.current;if(e.length>0){let t=await St(e.map(e=>e.path)),n=new Set(t.filter(e=>e.exists).map(e=>e.path));sr(e=>e.filter(e=>n.has(e.path)))}await Za()},[Za]),co=(0,V.useCallback)(()=>{so(),Ht(e=>e+1),Ha()},[so,Ha]),lo=(0,V.useCallback)(e=>{let t=zS(e);fr(t),no(`yafm.tray.position`,t)},[]),uo=(0,V.useCallback)(()=>{oo.current=!1,ir?ar(!1):K()},[K,ir]),fo=(0,V.useCallback)(async(t,n,r)=>{let i=await nt(t,n,r);i.cancelled||(i.ok?(r&&Ga(t),Ht(e=>e+1),Ha(),Za()):Oe(i.error??e(`the_files_could_not_be_transferred`)))},[Ha,Za,Ga]);(0,V.useEffect)(()=>{if(!T.available)return;let e=!1,t=!1,n=!1,r=async()=>{if(e)t=!0;else{e=!0;try{let e=await rn(),t=n&&e.some(e=>{let t=Yn.current.find(t=>t.id===e.id);return!t||t.state!==e.state});Yn.current=e,Nn(e),t&&Rn(!0),n=!0}catch{}finally{e=!1,t&&(t=!1,r())}}};return r(),T.on(e=>{e.type===`app.tasks.changed`&&r()})},[]);let po=(0,V.useCallback)(()=>{an().then(()=>rn().then(e=>{Yn.current=e,Nn(e)},()=>void 0))},[]),mo=(0,V.useCallback)(e=>{on(e)},[]);(0,V.useEffect)(()=>{if(!T.available)return;let e=()=>{ln().then(In,()=>void 0)};return e(),Gt(`fs.busy.changed`,e)},[]),(0,V.useEffect)(()=>{if(!T.available)return;let e=!0,t=async()=>{if(document.hasFocus())try{let t=await Ot();if(!e||t.sequence===Ya.current)return;Ya.current=t.sequence,Xa(t)}catch{}},n=()=>void t(),r=window.setInterval(()=>void t(),1500);return window.addEventListener(`focus`,n),t(),()=>{e=!1,window.clearInterval(r),window.removeEventListener(`focus`,n)}},[Xa]);let ho=(0,V.useCallback)(async e=>{let t=e?await ct():await mt();t.ok?(Ht(e=>e+1),Ha()):t.error&&!t.error.startsWith(`Nothing to`)&&Oe(t.error)},[Ha]),go=(0,V.useRef)(Cr);(0,V.useEffect)(()=>{go.current!==Cr&&(go.current=Cr,Ha())},[Cr,Ha]);let _o=(0,V.useCallback)((e,t)=>{let{tabs:n}=Y.current,r=n.find(t=>t.id===e);if(!r||IS(r)!==`files`)return;let i=LS(r),a=Kr.current?.defaultView??Ae(),o={mode:r.view?.mode??a.mode,iconSize:r.view?.iconSize||a.iconSize||Ae().iconSize,gridSize:r.view?.gridSize||a.gridSize||Ae().gridSize,sort:r.view?.sort??Ae().sort,sortDescending:r.view?.sortDescending??Ae().sortDescending,...t};X(e,()=>({view:o})),Va.current!==null&&window.clearTimeout(Va.current),Va.current=window.setTimeout(()=>{Va.current=null,P(i,o)},250)},[X]),vo=(0,V.useCallback)(e=>{_o(RS(Y.current),e)},[_o]),yo=(0,V.useCallback)(e=>{let t=Kr.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??Ae(),columns:e}};bt(n),R(n)},[]),xo=(0,V.useCallback)(e=>{let t=Kr.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??Ae(),showImages:e}};bt(n),R(n)},[]),So=(0,V.useCallback)(e=>{let t=Kr.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??Ae(),imageStripHeight:e}};bt(n),R(n)},[]),Co=(0,V.useCallback)((e,t,n,r)=>{let i=Y.current.tabs.find(t=>t.id===e);if(!i||IS(i)!==`files`||!i.listing)return;let a=LS(i),o=r?{...i.listing.tagColors,...r}:i.listing.tagColors,s=[...new Set([...i.listing.allTags,...n,...Object.keys(o)])].sort((e,t)=>e.localeCompare(t));X(e,e=>e.listing?{listing:{...e.listing,tags:{...e.listing.tags,[t]:n},tagColors:o,allTags:s}}:e),me(a,t,n,r)},[X]),wo=(0,V.useCallback)((e,t)=>{let n=Y.current.tabs.find(t=>t.id===e);if(!n)return;let r=BS(n,Kr.current?.defaultView??Ae());_o(e,{sort:t,sortDescending:r.sort===t&&!r.sortDescending}),Z(e,LS(n),!0)},[_o,Z]),To=(0,V.useCallback)((e,t,n=!1,i)=>{r(r=>{let a=r.findIndex(t=>t.id===e);if(a<0||e===t)return r;let o=i===void 0?r[a]:{...r[a],group:i??void 0,pinned:!i&&r[a].pinned},s=r.filter((e,t)=>t!==a),c=s.findIndex(e=>e.id===t);return c<0?r:(s.splice(n?c+1:c,0,o),s)})},[]),Eo=(0,V.useCallback)(()=>{ce().then(de,()=>de([]))},[]),Do=(0,V.useCallback)(e=>{w(e.savedTabGroups??[]);let t=(e.openTabs??[]).map(Vp).filter(e=>e!==null);if(t.length===0)return!1;let n=new Set(e.pinnedTabs??[]),i=t.map((t,r)=>e.restoreTabs||n.has(r));if(!i.some(Boolean))return!1;let a=t.map((e,t)=>t).filter(e=>i[e]),o=a.map(e=>({...VS(t[e]),fresh:!1,pinned:n.has(e)})),s=new Map(a.map((e,t)=>[e,t])),l=[];for(let t of e.tabGroups??[]){let e=t.tabs.map(e=>s.get(e)).filter(e=>e!==void 0&&!o[e].pinned);if(e.length!==0){l.push({id:t.id,name:t.name,color:t.color,collapsed:t.collapsed});for(let n of e)o[n]={...o[n],group:t.id}}}r(o),h(l);let u=Math.min(Math.max(s.get(e.activeTab??0)??0,0),o.length-1),d=o[u].group;if(d&&l.some(e=>e.id===d&&e.collapsed)){let e=o.findIndex(e=>!e.group||!l.some(t=>t.id===e.group&&t.collapsed));e>=0&&(u=e)}c(o[u].id);let f=o[u];return(IS(f)===`files`?Z(f.id,LS(f),!0):Promise.resolve()).then(()=>{for(let e of o)e!==f&&IS(e)===`files`&&Z(e.id,LS(e),!0)}),!0},[Z]),Oo=(0,V.useCallback)(e=>{let t=Jr.current;if(Jr.current=[],t.length===0)return;let n=t.filter(e=>!ES.has(e));for(let e of t)n.includes(e)||DS(e);if(n.length===0)return;let{tabs:r}=Y.current;if(!e&&r.length===1&&r[0].fresh){wi(r[0].id,n[0]),DS(n[0]);for(let e of n.slice(1))Di(e,!0,!1),DS(e);return}let i=n.map(e=>{let t=Di(e,!0,!1);return DS(e),t}).at(-1);i&&setTimeout(()=>c(i),0)},[Di,wi]),ko=(0,V.useCallback)(()=>{ve().then(e=>{bt(e),vt(e.recentLimit);let t=_n(e.shortcuts);Pt(t),bn(vn(t,`openInNewTab`)),It(e=>e+1),qr.current||(qr.current=!0,Oo(Do(e)))},()=>{vt(10),qr.current=!0,Oo(!1)})},[Oo,Do]),Ao=(0,V.useCallback)(()=>{Pe().then(gt,()=>gt([]))},[]),jo=(0,V.useCallback)(()=>{fe().then(_e,()=>_e([]))},[]),No=t.filter(e=>!e.hidden),Po=No.map(FS),Io=Math.max(No.findIndex(e=>e.id===o),0),Lo=No.map((e,t)=>e.pinned?t:-1).filter(e=>e>=0),Ro=m.map(e=>({id:e.id,name:e.name,color:e.color,collapsed:e.collapsed,tabs:No.map((t,n)=>t.group===e.id?n:-1).filter(e=>e>=0)})).filter(e=>e.tabs.length>0),zo=JSON.stringify([Po,Io,Lo,Ro,C]);(0,V.useEffect)(()=>{if(!z)return;let e=(z.pinnedTabs?.length??0)>0||(z.tabGroups?.length??0)>0||(z.savedTabGroups?.length??0)>0;if(!z.restoreTabs&&!e&&Lo.length===0&&Ro.length===0&&C.length===0)return;let t=setTimeout(()=>void De(Po,Io,Lo,Ro,C),700);return()=>clearTimeout(t)},[zo,z?.restoreTabs]),(0,V.useEffect)(()=>{let{tabs:e,activeId:t}=Y.current,n=e.find(e=>e.id===t);n&&n.fresh&&IS(n)===`files`&&Z(n.id,LS(n),!0),Eo(),ko(),jo(),oe().then(xe,()=>xe(null))},[Z,Eo,ko,jo]),(0,V.useEffect)(()=>{if(te().then(Ee,()=>Ee(null)),T.available)return Gt(`update.checked`,()=>{te().then(Ee,()=>Ee(null))})},[]),(0,V.useEffect)(()=>{if(!T.available)return;let t=Gt(`share.pair.request`,e=>{e.requestId&&e.code&&ae({requestId:e.requestId,deviceName:e.deviceName??``,code:e.code})}),n=Gt(`share.pair.code`,t=>{t.code&&Oe(e(`pairing_code_code`,{code:t.code}))}),r=Gt(`share.pair.result`,t=>{t.ok===!1&&Oe(t.error??e(`pairing_failed`))});return()=>{t(),n(),r()}},[e]),(0,V.useEffect)(()=>{let e=setInterval(jo,3e4);return()=>clearInterval(e)},[jo]),(0,V.useEffect)(()=>{J===`home`&&(Ao(),jo())},[J,q.id,Ao,jo]),(0,V.useEffect)(()=>{if(T.available)return Gt(`fs.archive.encrypted`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;Ce(t).then(e=>{Object.keys(e).length!==0&&(JS($r.current,t,e),r(n=>n.some(e=>e.listing?.path===t)?n.map(n=>{if(n.listing?.path!==t)return n;let r=!1,i=n.listing.entries.map(t=>t.isEncrypted||e[t.name]!==!0?t:(r=!0,{...t,isEncrypted:!0}));return r?{...n,listing:{...n.listing,entries:i}}:n}):n))},()=>void 0)})},[]),(0,V.useEffect)(()=>{if(!T.available)return;let e=T.on(e=>{e.type===`app.resume`&&window.setTimeout(()=>T.send({type:`app.ready`}),200)});return T.send({type:`app.ready`}),e},[]),(0,V.useEffect)(()=>{if(T.available)return Gt(`app.navigate`,e=>{if(typeof e?.path!=`string`)return;let t=e.path,{tabs:n}=Y.current,r=e.startup===!0;r&&ES.has(t)?DS(t):r&&!qr.current?Jr.current.includes(t)||Jr.current.push(t):(r&&n.length===1&&n[0].fresh?wi(n[0].id,t):Bp(t)?wi(RS(Y.current),t):Di(t,!0,!1),r&&DS(t))})},[wi,Di]),(0,V.useEffect)(()=>{if(T.available)return Gt(`fs.measure`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;Ge(t).then(({sizes:e,counts:n})=>{Object.keys(e).length>0&&(qS(Zr.current,t,e),r(n=>n.some(e=>e.listing?.path===t)?n.map(n=>n.listing?.path===t?{...n,listing:{...n.listing,folderSizes:{...n.listing.folderSizes,...e}}}:n):n)),Object.keys(n).length>0&&(qS(Qr.current,t,n),r(e=>e.some(e=>e.listing?.path===t)?e.map(e=>e.listing?.path===t?{...e,listing:{...e.listing,counts:{...e.listing.counts,...n}}}:e):e))},()=>void 0)})},[]),(0,V.useEffect)(()=>{let e=e=>{if(Tn(e.target))return;if(e.key===`BrowserBack`){e.preventDefault(),Ra();return}if(e.key===`BrowserForward`){e.preventDefault(),za();return}if(e.key===`Escape`&&L.open){e.preventDefault(),zr();return}let t=Sn(e);if(U(B,`closeTab`,t)&&(e.preventDefault(),Ii(RS(Y.current))),U(B,`newTab`,t)&&(e.preventDefault(),Di()),U(B,`reopenTab`,t)&&(e.preventDefault(),Ri()),U(B,`goBack`,t)&&(e.preventDefault(),Ra()),U(B,`goForward`,t)&&(e.preventDefault(),za()),U(B,`goUp`,t)&&(e.preventDefault(),Ba()),U(B,`find`,t)&&(e.preventDefault(),J===`files`?Br():Vr()),U(B,`location`,t)&&(e.preventDefault(),Bt(e=>e+1)),U(B,`home`,t)){e.preventDefault();let t=le.find(e=>e.kind===`home`)?.path;t&&pa(t)}U(B,`iconsView`,t)&&(e.preventDefault(),J===`files`&&vo({mode:`grid`})),U(B,`detailsView`,t)&&(e.preventDefault(),J===`files`&&vo({mode:`list`})),U(B,`nextTab`,t)&&(e.preventDefault(),ma(1)),U(B,`previousTab`,t)&&(e.preventDefault(),ma(-1)),U(B,`hidden`,t)&&(e.preventDefault(),pe().then(()=>{Ht(e=>e+1),Ha()})),U(B,`undo`,t)&&(e.preventDefault(),ho(!0)),U(B,`redo`,t)&&(e.preventDefault(),ho(!1)),U(B,`statusCenter`,t)&&(e.preventDefault(),Bn(null),Rn(e=>!e)),U(B,`historyPanel`,t)&&(e.preventDefault(),Rn(!1),Bn(e=>e===`history`?null:`history`)),U(B,`sharePanel`,t)&&(e.preventDefault(),Rn(!1),Bn(e=>e===`share`?null:`share`)),U(B,`closedTabsPanel`,t)&&(e.preventDefault(),Rn(!1),Bn(e=>e===`closedTabs`?null:`closedTabs`)),U(B,`viewMenu`,t)&&(e.preventDefault(),J===`files`&&(Rn(!1),Bn(e=>e===`view`?null:`view`))),U(B,`fileTray`,t)&&(e.preventDefault(),uo()),U(B,`detailsPanel`,t)&&(e.preventDefault(),(J===`files`||J===`recycle`||J===`gallery`)&&H(e=>!e)),U(B,`overview`,t)&&(e.preventDefault(),Bn(null),Rn(!1),Ni(`home`)),U(B,`recycleBin`,t)&&(e.preventDefault(),Bn(null),Rn(!1),Ni(`recycle`)),U(B,`gallery`,t)&&(e.preventDefault(),Bn(null),Rn(!1),Ni(`gallery`)),U(B,`settings`,t)&&(e.preventDefault(),Bn(null),Rn(!1),Ni(`settings`)),U(B,`sidebar`,t)&&(e.preventDefault(),Pi()),U(B,`splitView`,t)?(e.preventDefault(),ha()):Object.keys(B).some(e=>e!==`openInNewTab`&&U(B,e,t))||J!==`files`||e.key.length!==1||e.key===` `||e.ctrlKey||e.altKey||e.metaKey||(e.preventDefault(),Wr(e.key))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[B,J,L.open,Ii,Ri,Di,Ra,za,Ba,Br,Vr,zr,Wr,vo,ma,pa,le,Ha,ho,ha,Ni,Pi,uo]),(0,V.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Ra()):(e.button===4||e.button===9)&&(e.preventDefault(),za())},t=e=>{(e.button===3||e.button===4||e.button===8||e.button===9)&&e.preventDefault()};return window.addEventListener(`mousedown`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`auxclick`,t),()=>{window.removeEventListener(`mousedown`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`auxclick`,t)}},[Ra,za]),(0,V.useEffect)(()=>{if(T.available)return Gt(`app.navigation`,e=>{switch(e?.direction){case`back`:Ra();break;case`forward`:za()}})},[Ra,za]);let Bo=(0,V.useMemo)(()=>{let e=new Set;for(let n of t){if(IS(n)!==`files`)continue;let t=LS(n);if(t&&!Fl(t)){if(y(t)){let n=US(p(t));n&&e.add(n)}else e.add(t)}}return[...e]},[t]),Vo=Bo.join(`\0`);(0,V.useEffect)(()=>{T.available&&T.send({type:`fs.watch`,payload:{paths:Bo,owner:`app`}})},[Vo,o]);let Ho=IS(br)===`files`?LS(br):``;(0,V.useEffect)(()=>{T.available&&T.send({type:`fs.focus`,payload:{path:Ho||null}})},[Ho]);let Uo=(0,V.useCallback)(()=>{let{tabs:e,activeId:t}=Y.current,n=e.find(e=>e.id===t);if(!n||IS(n)!==`files`||n.loading)return;let r=LS(n);r&&Z(n.id,r,!0)},[Z]),Wo=(0,V.useRef)(new Map),Go=(0,V.useRef)(o);(0,V.useEffect)(()=>{if(Go.current===o)return;Go.current=o;let e=Date.now();e-(Wo.current.get(o)??0)<1e3||(Wo.current.set(o,e),Uo())},[o,Uo]),(0,V.useEffect)(()=>{if(!T.available)return;let e=()=>{document.visibilityState===`visible`&&Uo()};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[Uo]),(0,V.useEffect)(()=>{if(!T.available)return;let e=e=>{let{tabs:t,activeId:n}=Y.current;for(let r of t){if(IS(r)!==`files`||r.loading||e&&r.id!==n)continue;let t=LS(r);t&&Fl(t)&&Z(r.id,t,!0)}},t=window.setInterval(()=>e(!0),5e3),n=window.setInterval(()=>e(!1),3e4);return()=>{window.clearInterval(t),window.clearInterval(n)}},[Z]);let Ko=(0,V.useCallback)((e,t)=>{let r=!0;for(let i of Y.current.tabs){let a=i.listing;if(IS(i)!==`files`||!a||!n(a.path,e))continue;if(!t.every(e=>a.entries.some(t=>n(t.fullPath,e.path)))){r=!1;continue}let o=BS(i,xr);X(i.id,e=>{let r=e.listing;if(!r)return{};let a=[...r.entries],s=!1;for(let e of t){let t=a.findIndex(t=>n(t.fullPath,e.path));if(t<0)continue;let c=a[t],l=e.isDirectory?c.size:e.size;if(l===c.size&&c.modified===e.modified&&c.created===e.created&&c.isHidden===e.isHidden&&c.isSystem===e.isSystem)continue;let u={...c,size:l,modified:e.modified,created:e.created,isHidden:e.isHidden,isSystem:e.isSystem};a.splice(t,1),o.sort===`name`?a.splice(t,0,u):(a.splice(Rt(a,u,o),0,u),(r.total??0)>a.length&&ai.current.add(i.id)),s=!0}return s?{listing:{...r,entries:a,signature:r.signature+1}}:{}})}return r},[X,xr]);(0,V.useEffect)(()=>{if(T.available)return Gt(`fs.changed`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;if(e.entries&&e.entries.length>0&&Ko(t,e.entries))return;let r=Y.current.tabs.filter(e=>IS(e)===`files`&&n(LS(e),t)),i=Y.current.tabs.filter(e=>{let r=LS(e);return IS(e)===`files`&&r.length>0&&y(r)&&n(p(r),t)});if(r.length!==0||i.length!==0){I(t);for(let e of i){let r=Y.current.tabs.find(t=>t.id===e.id),i=r?LS(r):``;r&&IS(r)===`files`&&!r.loading&&y(i)&&n(p(i),t)&&Z(e.id,i,!0)}r.length!==0&&Ye(t,!0,Cr,0,void 0,void 0,!0).then(e=>{let t=t=>ti({...e,folderSizes:{...t?.folderSizes??{},...e.folderSizes},counts:{...t?.counts??{},...e.counts}}),i=(r,a)=>{window.setTimeout(()=>{let o=Y.current.tabs.find(e=>e.id===r);o&&IS(o)===`files`&&n(LS(o),e.path)&&(o.loading?a>1&&i(r,a-1):X(r,()=>({listing:t(o.listing??void 0)})))},300)};for(let a of r){let r=Y.current.tabs.find(e=>e.id===a.id);r&&IS(r)===`files`&&n(LS(r),e.path)&&(r.loading?i(a.id,10):X(a.id,()=>({listing:t(r.listing??void 0)})))}},()=>void 0)}})},[Cr,Z,X,Ko,ti]);let qo=q.index>0,Yo=q.index<q.history.length-1,Xo=(e,t)=>{let r=BS(e,xr),i=e.listing?.path??e.history[e.index]??``,a=y(i),o=a&&x(i);return(0,G.jsx)(Au,{platform:be?.platform,busyPaths:Pn,confirmDelete:z?.confirmDelete??Ve().confirmDelete,cutPaths:rr,previewVideoAudio:z?.previewVideoAudio??Ve().previewVideoAudio,previewVideoAutoplay:z?.previewVideoAutoplay??Ve().previewVideoAutoplay,showDetails:!1,onPreviewInfo:t?Jt:Xt,onActivate:()=>en(t?`primary`:`secondary`),enableShortcuts:!_r||(t?$t===`primary`:$t===`secondary`),error:e.error,find:e.id===br.id?{...L,currentPath:Nr<0?null:Mr[Nr]}:void 0,selectMatchesToken:e.id===br.id?Ke:0,imageStripHeight:Or,listing:e.listing,loading:e.loading,onImageStripHeight:So,readOnly:a&&!o||Fl(e.listing?.path??``),onOpen:(t,n)=>{n?Di(t):Z(e.id,t)},onOpenFile:(t,n)=>{Fl(t)?Zl(t).catch(e=>void Oe(HS(e))):S(t)?z?.archiveHandler??Ve().archiveHandler?n?Di(t):Z(e.id,t):M(t):y(t)?(async()=>{let e=await we(t,pt.current,GS(t));if(!e.path&&Te(e.error)){let n=p(t),r=$e(n);r&&Je(n);let i=await Ie(n,!!r);i&&(Ze(n,i),e=await we(t,pt.current,i))}e.path?M(e.path):e.error&&Oe(e.error)})():M(t)},onRefresh:()=>{let t=e.listing?.path;t&&Oi(t)},onLoadMore:()=>void si(e.id),onLoadRest:()=>void Q(e.id),onEnsureComplete:()=>void di(e.id),selectAllToken:e.id===br.id?li:0,onRename:Ai,onSelectionCountChange:t?Pa:Fa,onSetTags:(t,n,r)=>Co(e.id,t,n,r),selectionMenuRequest:t?On.primary:On.secondary,onSort:t=>wo(e.id,t),onPaste:co,onClipboardChanged:()=>void Za(),onTransfer:fo,onAddToTray:e=>void Wa(e),onAddFavorite:e=>void Ka(e),onRemoveFavorite:e=>void qa(e),favoritePaths:At,onExtractArchive:(e,t)=>void rs(e,t),onOpenAsArchive:e=>void os(e),onAddToStartMenu:(e,t,n)=>void as(e,t,n),openOnSingleClick:z?.openOnSingleClick??Ve().openOnSingleClick,pendingRename:An&&t===($t===`primary`)&&n(An.directory,e.listing?.path??``)?An.path:null,pendingRenameToken:An?.token??0,refreshToken:Vt,shortcuts:B,showCheckboxes:z?.showCheckboxes??Ve().showCheckboxes,showImages:Dr,view:r})},Zo=L.open&&(0,G.jsx)(v_,{current:Nr,focusToken:Ue,matchCase:L.matchCase,mode:L.mode,onClose:zr,onMatchCase:()=>ze(e=>({...e,matchCase:!e.matchCase})),onMode:()=>ze(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Gr(1),onPrevious:()=>Gr(-1),onQuery:e=>ze(t=>({...t,query:e})),onRegex:()=>ze(e=>({...e,regex:!e.regex})),query:L.query,regex:L.regex,total:Mr.length,onSelectMatches:Mr.length>0?()=>qe(e=>e+1):void 0}),Qo=J===`files`&&y(mr),$o=Qo&&x(mr),es=Qo&&q.listing?.archiveEncrypted===!0,ts=async(e,t,n=!1)=>{let r=p(e),i=await Qe(r,t,pt.current,GS(r),n);if(!i.ok&&Te(i.error)){let e=$e(r);e&&Je(r);let a=await Ie(r,!!e);a&&(Ze(r,a),i=await Qe(r,t,pt.current,a,n))}return i.cancelled||i.ok?null:i.error??``},ns=async(e,t)=>{let r=US(e);if(!r)return null;let i=t===`named`;if(t===`auto`){let t=n(e,mr)?q.listing?.entries??[]:(await Ye(e,!1,!1,pt.current,GS(e))).entries;i=!(t.length===1&&t[0].isDirectory)}let a=r.includes(`\\`)?`\\`:`/`;return i?`${r.replace(/[\\/]+$/,``)}${a}${WS(e)}`:r},rs=async(t,r)=>{let i=r.endsWith(`-delete`),a=i?r.slice(0,-7):r,o=t.map(p),s=[];if(a===`choose`){let e=US(o[0]),t=e?await io(e):null;if(!t)return;for(let e of o)s.push({archive:e,target:t})}else for(let e of o){let t=await ns(e,a);t&&s.push({archive:e,target:t})}let c=[];for(let{archive:e,target:t}of s){let n=await ts(e,t,i);n!==null&&c.push(n.length>0&&s.length>1?`${v(e)}: ${n}`:n)}Le();for(let e of new Set([...s.map(e=>e.target),mr]))Oi(e);if(c.length>0){Oe(`${e(`could_not_extract_the_archive`)}\n${c.join(`
`)}`);return}let l=i&&y(mr)?s.find(e=>n(p(mr),e.archive)):void 0;if(l){let e=US(l.archive)??mr;X(q.id,t=>({history:t.history.map((n,r)=>r===t.index?e:n)})),Z(q.id,e,!0)}},is=async(e,t)=>{await rs([e],t)},as=async(t,n,r)=>{let i=await kt(t,n,r);i.ok?r&&!i.pinned&&Oe(i.error??e(`the_shortcut_was_added_but_windows_did_not_pin_it`)):Oe(i.error??e(`could_not_add_the_shortcut`))},os=async t=>{await Xe(t)?(a(t),Z(q.id,t)):Oe(e(`this_file_could_not_be_opened_as_an_archive`))},ss=async e=>{Qo&&await is(mr,e)},cs=async()=>{Qo&&await is(mr,`choose`)},ls=(0,G.jsxs)(nC,{children:[(0,G.jsx)(rC,{"data-shortcut":W(B.goBack),disabled:!qo,onClick:e=>{q.index>0&&xn(e)?Di(q.history[q.index-1]):Ra()},onContextMenu:e=>{q.index<=0||(e.preventDefault(),mn({x:e.clientX,y:e.clientY,tab:q,direction:`back`}))},title:e(`back`),type:`button`,children:(0,G.jsx)(_i,{})}),(0,G.jsx)(rC,{"data-shortcut":W(B.goForward),disabled:!Yo,onClick:e=>{q.index<q.history.length-1&&xn(e)?Di(q.history[q.index+1]):za()},onContextMenu:e=>{q.index>=q.history.length-1||(e.preventDefault(),mn({x:e.clientX,y:e.clientY,tab:q,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,G.jsx)(vi,{})}),(0,G.jsx)(rC,{"data-shortcut":W(B.goUp),disabled:J!==`files`||!hr,onClick:e=>{hr&&(xn(e)?Di(hr):pa(hr))},title:e(`up_one_level`),type:`button`,children:(0,G.jsx)(mi,{})}),(0,G.jsx)(T_,{focusToken:Lt,icon:kr,label:J===`files`?void 0:e(Fp[J]),onContextMenu:J===`files`?(e,t,n)=>gn({x:t,y:n,path:e}):void 0,onNavigate:pa,path:J===`files`?mr:pr}),J===`files`&&(!Qo||$o)&&(0,G.jsx)(rC,{onClick:e=>Ma(e,mr,()=>void Z(q.id,mr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,G.jsx)(gi,{})}),(0,G.jsx)(rC,{"data-shortcut":W(B.find),onClick:()=>J===`files`?Br():Vr(),title:e(`search`),type:`button`,children:(0,G.jsx)(pi,{})}),wn.primary>0&&(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(pS,{}),(0,G.jsx)(rC,{onClick:e=>Ia(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,G.jsx)(Ca,{})})]}),(0,G.jsx)(`span`,{ref:Kn,style:{display:`contents`}}),Qo&&(0,G.jsxs)(iC,{children:[(0,G.jsx)(pS,{}),es&&(0,G.jsxs)(aC,{title:e(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,G.jsx)(wa,{size:12}),e(`encrypted`)]}),(0,G.jsx)(rC,{onClick:()=>void cs(),onContextMenu:e=>{e.preventDefault(),dn({x:e.clientX,y:e.clientY})},title:e(`extract_archive`),type:`button`,children:(0,G.jsx)(Bi,{})}),(0,G.jsx)(Fo,{icon:(0,G.jsx)(fa,{size:15}),onChange:e=>{let t=Number(e);ft(t),pt.current=t,Qo&&Z(q.id,mr,!0)},options:PS.map(t=>({...t,label:e(t.label)})),tooltip:`${e(`archive_encoding`)}: ${e(PS.find(e=>e.value===String(dt))?.label??`auto`)}`,value:String(dt)})]})]}),us=et.open?{...et,index:ot}:null,ds=t=>{let n=Bp(t);return n?e(Fp[n]):Rl(t,Tr)??Gn(Er,t,Up(t)||e(`files`))};return(0,G.jsx)(Hn,{value:Er,children:(0,G.jsxs)(XS,{$rounded:je,children:[(0,G.jsx)(vm,{settings:z,theme:Et}),(0,G.jsx)(fx,{activeId:q.id,closedTabs:Zn,groups:m.map(e=>({...e,count:No.filter(t=>t.group===e.id).length})),selectedTabs:u,onClose:Ii,onGroupContextMenu:(e,t,n)=>O({x:t,y:n,group:e}),onNewTab:()=>Di(),onReorder:To,onReorderGroup:ia,onReorderGroupToEnd:oa,onReorderToEnd:aa,savedGroups:C.map(e=>({name:e.name,color:e.color,count:e.tabs.length})),onRestoreSavedGroup:ta,onOpenHistory:e=>Ni(`history`,e),onRestoreClosed:zi,onTabContextMenu:la,onTabSelect:Hi,onToggleGroup:Ji,onTransferToTab:fo,onSelect:c,onViewChange:vo,onColumns:yo,onShowImages:xo,showImages:Dr,tasks:Mn,onClearTasks:po,onCancelTask:mo,activityOpen:Ln,onActivityOpenChange:Rn,panel:zn,onPanelChange:Bn,trayCount:or.length+$n.length,trayVisible:ir,onToggleTray:uo,split:_r,canSplit:J===`files`,onToggleSplit:ha,details:Ut,canDetails:J===`files`||J===`recycle`||J===`gallery`,onToggleDetails:()=>H(e=>!e),currentFolder:J===`files`&&!Fl(mr)?mr:``,shortcuts:B,view:Sr,tabs:t.filter(e=>!e.hidden).map(n=>{let r=IS(n),i=LS(n),a=n.splitWith?t.find(e=>e.id===n.splitWith):void 0,o=a?LS(a):``;return{id:n.id,kind:r,path:a?`${i}  |  ${o}`:i,place:r===`files`?Wn(Er,i):void 0,archive:r===`files`&&y(i),split:!!a,pinned:n.pinned,groupId:n.group,title:r===`files`?Rl(i,Tr)??Gn(Er,i,v(i)||e(`files`)):e(Fp[r]),partner:a?{title:Rl(o,Tr)??Gn(Er,o,v(o)||e(`files`)),place:Wn(Er,o)}:void 0}})}),(0,G.jsxs)(ZS,{children:[(0,G.jsx)(V_,{activeKind:J,asideRef:Vn,currentPath:J===`files`?pr:``,drives:ge,historyVersion:jt,onNavigate:pa,onOpenView:Ni,homePath:le.find(e=>e.kind===`home`)?.path??``,places:le,recent:ht,recentLimit:_t,version:Ft}),(0,G.jsxs)(eC,{ref:Pr,children:[(0,G.jsxs)(dC,{children:[(0,G.jsxs)(fC,{children:[J!==`files`&&ls,(0,G.jsx)(tC,{children:(0,G.jsxs)(V.Suspense,{fallback:null,children:[J!==`files`&&et.open&&(0,G.jsx)(v_,{current:ot,focusToken:rt,matchCase:et.matchCase,mode:et.mode,onClose:Hr,onMatchCase:()=>tt(e=>({...e,matchCase:!e.matchCase})),onMode:()=>tt(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Ur(1),onPrevious:()=>Ur(-1),onQuery:e=>tt(t=>({...t,query:e})),onRegex:()=>tt(e=>({...e,regex:!e.regex})),placeholder:e(`search`),query:et.query,regex:et.regex,total:lt,onSelectMatches:J===`gallery`||J===`recycle`?()=>qe(e=>e+1):void 0}),J===`files`?_r&&gr?(0,G.jsxs)(sC,{ref:Aa,children:[(0,G.jsxs)(cC,{style:{flex:A},children:[(0,G.jsxs)(oC,{$active:$t===`primary`,onPointerDown:()=>en(`primary`),children:[(0,G.jsx)(rC,{"data-shortcut":W(B.goBack),disabled:!qo,onClick:e=>{let t=q.index-1;t<0||(xn(e)?Di(q.history[t]):Ei(q.id,q.history[t],t))},onContextMenu:e=>{q.index<=0||(e.preventDefault(),mn({x:e.clientX,y:e.clientY,tab:q,direction:`back`}))},title:e(`back`),type:`button`,children:(0,G.jsx)(_i,{})}),(0,G.jsx)(rC,{"data-shortcut":W(B.goForward),disabled:!Yo,onClick:e=>{let t=q.index+1;t>=q.history.length||(xn(e)?Di(q.history[t]):Ei(q.id,q.history[t],t))},onContextMenu:e=>{q.index>=q.history.length-1||(e.preventDefault(),mn({x:e.clientX,y:e.clientY,tab:q,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,G.jsx)(vi,{})}),(0,G.jsx)(rC,{"data-shortcut":W(B.goUp),disabled:!hr,onClick:e=>{hr&&(xn(e)?Di(hr):Z(q.id,hr))},title:e(`up_one_level`),type:`button`,children:(0,G.jsx)(mi,{})}),(0,G.jsx)(T_,{focusToken:$t===`primary`?Lt:void 0,onContextMenu:(e,t,n)=>gn({x:t,y:n,path:e}),onNavigate:(e,t)=>t?Di(e):void Z(q.id,e),path:mr}),(0,G.jsx)(rC,{onClick:e=>Ma(e,mr,()=>void Z(q.id,mr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,G.jsx)(gi,{})}),(0,G.jsx)(rC,{"data-shortcut":W(B.find),onClick:Br,title:e(`search`),type:`button`,children:(0,G.jsx)(pi,{})}),wn.primary>0&&(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(pS,{}),(0,G.jsx)(rC,{onClick:e=>Ia(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,G.jsx)(Ca,{})})]})]}),Xo(q,!0),$t===`primary`&&Zo]}),(0,G.jsx)(lC,{onDoubleClick:()=>j(.5),onPointerDown:ja,title:e(`drag_to_resize_double_click_to_reset`)}),(0,G.jsxs)(cC,{$enter:!0,style:{flex:1-A},children:[(0,G.jsxs)(oC,{$active:$t===`secondary`,onPointerDown:()=>en(`secondary`),children:[(0,G.jsx)(rC,{"data-shortcut":W(B.goBack),disabled:gr.index<=0,onClick:e=>{let t=gr.index-1;t<0||(xn(e)?Di(gr.history[t]):Ei(gr.id,gr.history[t],t))},onContextMenu:e=>{gr.index<=0||(e.preventDefault(),mn({x:e.clientX,y:e.clientY,tab:gr,direction:`back`}))},title:e(`back`),type:`button`,children:(0,G.jsx)(_i,{})}),(0,G.jsx)(rC,{"data-shortcut":W(B.goForward),disabled:gr.index>=gr.history.length-1,onClick:e=>{let t=gr.index+1;t>=gr.history.length||(xn(e)?Di(gr.history[t]):Ei(gr.id,gr.history[t],t))},onContextMenu:e=>{gr.index>=gr.history.length-1||(e.preventDefault(),mn({x:e.clientX,y:e.clientY,tab:gr,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,G.jsx)(vi,{})}),(0,G.jsx)(rC,{"data-shortcut":W(B.goUp),disabled:!yr,onClick:e=>{yr&&(xn(e)?Di(yr):Z(gr.id,yr))},title:e(`up_one_level`),type:`button`,children:(0,G.jsx)(mi,{})}),(0,G.jsx)(T_,{focusToken:$t===`secondary`?Lt:void 0,onContextMenu:(e,t,n)=>gn({x:t,y:n,path:e}),onNavigate:(e,t)=>t?Di(e):void Z(gr.id,e),path:vr}),(0,G.jsx)(rC,{onClick:e=>Ma(e,vr,()=>void Z(gr.id,vr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,G.jsx)(gi,{})}),(0,G.jsx)(rC,{"data-shortcut":W(B.find),onClick:Br,title:e(`search`),type:`button`,children:(0,G.jsx)(pi,{})}),wn.secondary>0&&(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(pS,{}),(0,G.jsx)(rC,{onClick:e=>Ia(`secondary`,e),title:e(`selection_menu`),type:`button`,children:(0,G.jsx)(Ca,{})})]})]}),Xo(gr,!1),$t===`secondary`&&Zo]})]}):(0,G.jsxs)(G.Fragment,{children:[ls,(0,G.jsxs)(uC,{children:[Xo(q,!0),Zo]})]}):J===`home`?(0,G.jsx)(bS,{platform:be?.platform,drives:ge,find:us,historyVersion:jt,onSearchMatches:ut,homePath:le.find(e=>e.kind===`home`)?.path??``,onDrivesChanged:jo,onHistoryChanged:()=>Mt(e=>e+1),onAddToTray:e=>void Wa(e),onAddFavorite:e=>void Ka(e),onRemoveFavorite:e=>void qa(e),favoritePaths:At,onExtractArchive:(e,t)=>void rs(e,t),onOpenAsArchive:e=>void os(e),onAddToStartMenu:(e,t,n)=>void as(e,t,n),settingsVersion:Ft,theme:Et,onOpen:pa,onLayoutChanged:ko,onPlacesChanged:de,onRecentCleared:Ao,places:le,recent:ht,recentLimit:_t,visibilityVersion:Vt}):J===`settings`?(0,G.jsx)(xS,{appInfo:be,find:us,focusSection:F,onSearchMatches:ut,onSettingsChanged:ko}):J===`gallery`?(0,G.jsx)(SS,{platform:be?.platform,toolbarSlot:Un,onStatusChange:Jn,confirmDelete:z?.confirmDelete??Ve().confirmDelete,find:us,onSearchMatches:ut,openOnSingleClick:z?.openOnSingleClick??Ve().openOnSingleClick,onAddToTray:e=>void Wa(e),onAddFavorite:e=>void Ka(e),onRemoveFavorite:e=>void qa(e),favoritePaths:At,onExtractArchive:(e,t)=>void rs(e,t),onOpenAsArchive:e=>void os(e),onAddToStartMenu:(e,t,n)=>void as(e,t,n),shortcuts:B,showCheckboxes:z?.showCheckboxes??Ve().showCheckboxes,selectMatchesToken:Ke,onPreviewChange:ya,view:Sr}):J===`history`?(0,G.jsx)(wS,{onOpen:(e,t)=>t?Di(e):pa(e),onStatusChange:Jn,toolbarSlot:Un}):(0,G.jsx)(CS,{find:us,toolbarSlot:Un,onStatusChange:Jn,onOpenLocation:pa,onShowDetails:()=>H(!0),platform:be?.platform,selectMatchesToken:Ke,onPreviewChange:ba})]})},J)]}),(J===`files`||J===`gallery`||J===`recycle`)&&(0,G.jsx)(ks,{emptyNote:e(`nothing_selected`),info:Ea,onWidth:_a,open:Ut,selectionNote:Da,videoAudio:z?.previewVideoAudio??Ve().previewVideoAudio,videoAutoplay:z?.previewVideoAutoplay??Ve().previewVideoAutoplay,width:Wt})]}),(0,G.jsxs)(_C,{children:[(0,G.jsx)(`span`,{children:Oa}),be?(0,G.jsxs)(pC,{children:[(0,G.jsx)(pp,{}),ka&&(0,G.jsx)(Tf,{git:ka}),(0,G.jsxs)(`span`,{children:[`v`,be.version,` · `,be.platform]}),be.debug&&(0,G.jsx)(gC,{children:`debug`}),Se?.available&&(0,G.jsxs)(mC,{onClick:e=>{ke(`updates`),Ni(`settings`,xn(e))},title:e(`version_version_is_available`,{version:Se.latest}),type:`button`,children:[(0,G.jsx)(hC,{}),e(`update_available`)]})]}):(0,G.jsxs)(pC,{children:[ka&&(0,G.jsx)(Tf,{git:ka}),(0,G.jsx)(`span`,{children:e(`browser_preview`)})]})]})]})]}),(0,G.jsx)(hl,{clipboardItems:$n,clipboardMove:tr,currentDirectory:J===`files`?pr:``,items:or,onAdd:e=>void Wa(e),onClear:Ja,onClose:()=>ar(!1),onCopyToClipboard:e=>void Qa(e),onPosition:lo,onRemove:Ga,onTransfer:fo,position:dr,visible:ir}),tn&&(0,G.jsx)(Mo,{creationOnly:!0,directory:tn.directory,menu:{x:tn.x,y:tn.y,paths:[],background:!0},onClose:()=>nn(null),onCreateFile:e=>void La(e),onCreateFolder:e=>void La(null,e),shortcuts:B}),hn&&(0,G.jsx)(Mo,{allowCompression:!0,directory:US(hn.path)??hn.path,menu:{x:hn.x,y:hn.y,paths:[hn.path]},onAddToTray:e=>void Wa(e),onAddFavorite:e=>void Ka(e),onRemoveFavorite:e=>void qa(e),favoritePaths:At,onExtractArchive:(e,t)=>void rs(e,t),onOpenAsArchive:e=>void os(e),onAddToStartMenu:(e,t,n)=>void as(e,t,n),onArchiveCreated:e=>{e&&Oi(US(hn.path)??hn.path)},onClose:()=>gn(null),onCompressTo:(e,t)=>Cn({paths:e,name:t}),onCopy:(e,t)=>void Dt(e,t),onDelete:e=>void Tt(e,!1).then(()=>Oi(US(hn.path)??hn.path)),onOpen:(e,t)=>t?Di(e):void Z(q.id,e),onOpenFile:e=>void M(e),onPaste:e=>void Nt(e).then(t=>{t.ok&&Oi(e)}),onRefresh:()=>Oi(hn.path),shortcuts:B,target:{path:hn.path,isDirectory:!0}}),yn&&(0,G.jsx)(Jo,{initialDirectory:US(hn?.path??mr)??mr,initialName:yn.name,onCancel:()=>Cn(null),onCompress:async e=>{let t=await wt(yn.paths,e);return t.cancelled?!0:(!t.ok&&t.error&&Oe(t.error),t.ok)}}),fn&&(0,G.jsx)(bo,{items:[{label:ds(fn.tab.history[fn.tab.index]??``),icon:(0,G.jsx)(Hp,{location:fn.tab.history[fn.tab.index]??``}),tooltip:fn.tab.history[fn.tab.index]??``,disabled:!0,onSelect:()=>void 0},...fn.tab.history.map((e,t)=>({path:e,index:t})).filter(({index:e})=>fn.direction===`back`?e<fn.tab.index:e>fn.tab.index).sort((e,t)=>fn.direction===`back`?t.index-e.index:e.index-t.index).slice(0,24).map(({path:e,index:t})=>({label:ds(e),icon:(0,G.jsx)(Hp,{location:e}),tooltip:e,onSelect:()=>{let n=fn.tab;mn(null),Ei(n.id,e,t)}}))],onClose:()=>mn(null),x:fn.x,y:fn.y}),E&&`tab`in E&&(0,G.jsx)(bo,{items:ca(E.tab),onClose:()=>O(null),x:E.x,y:E.y}),E&&`group`in E&&(0,G.jsx)(bo,{items:ua(E.group),onClose:()=>O(null),x:E.x,y:E.y}),k&&(0,G.jsx)(Vm,{colors:k.kind===`new-group`?kS.map((t,n)=>({value:t,label:e(AS[n])})):void 0,confirmLabel:e(`ok`),initial:k.kind===`rename-group`?k.value:e(`group`),initialColor:k.kind===`new-group`?kS[m.length%kS.length]:void 0,onCancel:()=>ne(null),onConfirm:sa,title:k.kind===`rename-group`?e(`rename_group`):e(`new_group`)}),un&&(0,G.jsx)(bo,{items:[{label:e(`extract_here`),onSelect:()=>void ss(`here`)},{label:e(`extract_to_a_folder_named_after_the_archive`),onSelect:()=>void ss(`named`)},{label:e(`auto_extract_to_the_current_folder`),onSelect:()=>void ss(`auto`)},{label:e(`extract_here_and_delete`),separatorBefore:!0,onSelect:()=>void ss(`here-delete`)},{label:e(`extract_to_a_folder_and_delete_archive`),onSelect:()=>void ss(`named-delete`)},{label:e(`auto_extract_and_delete_archive`),onSelect:()=>void ss(`auto-delete`)}],onClose:()=>dn(null),x:un.x,y:un.y}),cr&&(0,G.jsx)(Cm,{action:cr.prompt.action,delaySeconds:cr.prompt.delaySeconds,hits:cr.prompt.hits,onCancel:()=>{cr.resolve(!1),lr(null)},onConfirm:()=>{cr.resolve(!0),lr(null)},permanent:cr.prompt.permanent},cr.id),(0,G.jsx)(Zm,{}),(0,G.jsx)(c_,{}),(0,G.jsx)(s_,{}),Me&&(0,G.jsx)(ch,{request:Me}),Ne&&(0,G.jsx)(Ng,{conflicts:Ne.conflicts,move:Ne.move,defaultAction:z?.conflictDefaultAction??Ve().conflictDefaultAction,remember:z?.conflictRememberChoice??Ve().conflictRememberChoice,onResolve:e=>{Ne.resolve(e),Re(null)}}),re&&(0,G.jsx)(Xx,{code:re.code,deviceName:re.deviceName,onAccept:()=>{ql(re.requestId,!0),ae(null)},onReject:()=>{ql(re.requestId,!1),ae(null)}}),(0,G.jsx)(Vx,{}),(0,G.jsx)(ee,{})]})})}var XS=C.div`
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
`,ZS=C.div`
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
`,QS=C.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--text-muted);
`,$S=C.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
    background: transparent;
`,eC=C.main`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    margin-left: 56px;
`,tC=C.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    ${Ne}
`,nC=C.header`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,rC=fS,iC=C.div`
    display: flex;
    align-items: center;
    gap: 7px;
    margin-left: auto;
`,aC=C.span`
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
`,oC=C.div`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.07)`:`rgba(var(--bg-rgb), 0.58)`};
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    transition: background 140ms ease;
`,sC=C.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,cC=C.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
    ${({$enter:e})=>e?L:``}
`,lC=C.div`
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
`,uC=C.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,dC=C.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,fC=C.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,pC=C.span`
    display: inline-flex;
    align-items: center;
    gap: 10px;
`,mC=C.button`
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
`,hC=C.span`
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.22);
`,gC=C.span`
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
`,_C=C.footer`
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
`;async function vC(){return T.available?await T.request(`picker.request`,void 0,5e3):null}document.documentElement.dataset.theme=ae()?`dark`:`light`;var yC=typeof CSS<`u`&&(CSS.supports(`backdrop-filter`,`blur(1px)`)||CSS.supports(`-webkit-backdrop-filter`,`blur(1px)`));document.documentElement.classList.toggle(`backdrop-blur`,yC),window.addEventListener(`pagehide`,Qa);var bC=document.getElementById(`root`),xC=new URLSearchParams(window.location.search).get(`picker`),SC=xC===`folder`||xC===`file`||xC===`save`?(0,V.lazy)(()=>yS(()=>import(`./PickerWindow-CUyiKzSJ.js`).then(e=>({default:e.PickerWindow})),__vite__mapDeps([11,1,2,3,4,6,8,0,5]))):null,CC=SC===null?Promise.resolve(null):vC().catch(()=>null);if(bC){let e=e=>{Ja(),(0,Pt.createRoot)(bC).render((0,G.jsx)(V.StrictMode,{children:(0,G.jsx)(k,{children:SC===null?(0,G.jsx)(YS,{}):(0,G.jsx)(V.Suspense,{fallback:null,children:(0,G.jsx)(SC,{defaultExtension:e?.defaultExtension??``,extensions:e?.extensions??[],types:e?.types??``,typeIndex:e?.typeIndex??0,initial:e?.initial??``,initialName:e?.initialName??``,lastExtension:e?.lastExtension??``,mode:xC===`folder`?`folder`:`file`,multiple:e?.multiple??!1,save:xC===`save`})})})}))};Promise.all([be().catch(()=>null),CC]).then(([t,n])=>{t!==null&&(fn(t.shortcuts),l(t.timeFormat,t.timeFormatPattern)),e(n)})}export{Fo as $,Un as $t,vu as A,Oa as At,eu as B,ea as Bt,Hp as C,Mi as Ct,bu as D,bi as Dt,Au as E,Ui as Et,$l as F,Ca as Ft,ol as G,pi as Gt,ou as H,ba as Ht,nu as I,Yi as It,yc as J,Ea as Jt,Jc as K,ua as Kt,Kl as L,da as Lt,Ql as M,ja as Mt,au as N,Si as Nt,du as O,fa as Ot,Wl as P,wa as Pt,ic as Q,Wn as Qt,Gl as R,Ta as Rt,Zp as S,Aa as St,Bp as T,ui as Tt,Jl as U,gi as Ut,ru as V,xi as Vt,Ll as W,hi as Wt,$s as X,ka as Xt,sc as Y,ki as Yt,oc as Z,Ri as Zt,em as _,Yt as _n,ga as _t,Yx as a,pn as an,to as at,im as b,Jt as bn,$i as bt,V_ as c,mn as cn,Pi as ct,s_ as d,xn as dn,vi as dt,En as en,Mo as et,Ng as f,Zt as fn,mi as ft,_m as g,Xt as gn,Ti as gt,Cm as h,tn as hn,yi as ht,Kx as i,Sn as in,io as it,tu as j,Da as jt,gu as k,Ci as kt,T_ as l,hn as ln,Bi as lt,Zm as m,Qt as mn,Ai as mt,fS as n,Fn as nn,yo as nt,Yb as o,Cn as on,no as ot,ih as p,qt as pn,ca as pt,Oc as q,ya as qt,pS as r,On as rn,ao as rt,qb as s,_n as sn,Fa as st,yS as t,Dn as tn,bo as tt,v_ as u,gn as un,_i as ut,$p as v,$t as vn,ji as vt,Wp as w,di as wt,am as x,Gt as xn,fi as xt,tm as y,nn as yn,Wi as yt,iu as z,Xi as zt};