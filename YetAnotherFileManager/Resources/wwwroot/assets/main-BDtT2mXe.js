const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/OverviewView-C7nXujx1.js","assets/dist-CYaT4qoF.js","assets/ConfirmDialog-BaReAls1.js","assets/theme-DZeTjFF1.js","assets/theme--y6MTsAR.css","assets/textSearch-FJS5M4C7.js","assets/operations-BLbCfOjM.js","assets/SettingsView-Y7Fkt22x.js","assets/GalleryView-BtsK_uDd.js","assets/RecycleView-C13j_fng.js","assets/HistoryView-B5cymiPD.js","assets/PickerWindow-SHKI2nx4.js"])))=>i.map(i=>d[i]);
import{C as e,D as t,E as n,O as r,S as i,T as a,_ as o,a as s,b as c,c as l,f as u,h as d,k as f,l as p,m,p as h,r as g,s as _,u as v,v as y,w as b,x,y as S}from"./theme-DZeTjFF1.js";import{A as C,C as w,E as T,P as E,S as D,_ as O,b as k,g as ee,i as A,j as te,k as ne,m as re,p as ie,r as ae,u as j,v as oe,y as M}from"./dist-CYaT4qoF.js";import{A as se,C as ce,Ct as le,D as ue,E as de,G as fe,H as pe,I as me,K as he,N,P as ge,Q as _e,R as P,T as ve,V as ye,Z as F,_t as be,a as xe,at as Se,b as Ce,bt as we,c as Te,d as I,dt as Ee,et as De,f as Oe,ft as ke,g as Ae,gt as je,ht as Me,i as Ne,j as Pe,k as Fe,l as Ie,lt as Le,mt as Re,n as L,o as ze,pt as Be,q as Ve,r as He,rt as Ue,s as We,st as Ge,t as Ke,tt as qe,u as Je,vt as Ye,w as Xe,x as Ze,xt as Qe,y as $e,yt as et}from"./ConfirmDialog-BaReAls1.js";import{A as tt,C as nt,D as rt,E as it,F as at,I as ot,M as st,N as ct,O as lt,P as ut,S as dt,T as ft,_ as pt,a as mt,b as ht,c as gt,d as _t,f as vt,g as yt,h as bt,i as R,j as xt,k as St,l as Ct,m as wt,n as Tt,o as Et,p as Dt,r as Ot,s as kt,t as At,u as jt,v as Mt,w as Nt,x as z,y as Pt}from"./operations-BLbCfOjM.js";var B=E(te(),1),Ft=r();function It(e){let t=e.name.lastIndexOf(`.`);return t<0?``:e.name.slice(t)}function Lt(e,t){let n=e.toLowerCase(),r=t.toLowerCase();return n<r?-1:+(n>r)}function Rt(e,t,n,r){if(e.isDirectory!==t.isDirectory)return e.isDirectory?-1:1;let i=n===`size`?e.size-t.size:n===`modified`?e.modified-t.modified:n===`created`?e.created-t.created:n===`type`?Lt(It(e),It(t)):Lt(e.name,t.name);return i===0&&n!==`name`&&(i=Lt(e.name,t.name)),r?-i:i}function zt(e,t,n){let r=0,i=e.length;for(;r<i;){let a=r+i>>1;Rt(e[a],t,n.sort,n.sortDescending)<0?r=a+1:i=a}return r}function Bt(e,t){return[...e].sort((e,n)=>Rt(e,n,t.sort,t.sortDescending))}var Vt=new Map,Ht=new Map,Ut=new Set,V=new Set,Wt=new Map;async function Gt(e){if(T.available){if(Ut.has(e))V.add(e);else{Ut.add(e);try{let t=Ht.get(e)??0,n=await T.request(`app.ping.pending`,{type:e,since:t});Ht.set(e,n.version??t);for(let t of n.items??[]){let n;try{n=JSON.parse(t.json)}catch{continue}for(let t of[...Vt.get(e)??[]])try{t(n)}catch{}}}catch{}finally{Ut.delete(e),V.delete(e)&&Gt(e)}}}}function Kt(e,t){let n=Vt.get(e);n||(n=new Set,Vt.set(e,n));let r=e=>t(e);return n.add(r),!Wt.has(e)&&T.available&&Wt.set(e,T.on(t=>{t.type===e&&Gt(e)})),n.size===1&&Gt(e),()=>{n.delete(r),n.size>0||(Vt.delete(e),Wt.get(e)?.(),Wt.delete(e))}}var qt={managed:0,private:0,workingSet:0,available:0};async function Jt(){return T.available?await T.request(`app.memory`):qt}async function Yt(){return T.available?await T.request(`app.memory.trim`):qt}async function Xt(){return T.available?(await T.request(`app.memory.webview`)).ok===!0:!1}async function Zt(){T.available&&await T.request(`app.openCrashDumps`)}var Qt={registered:!1,pathMatches:!1,registeredPath:null};async function $t(){return T.available?await T.request(`app.scheme`):Qt}async function en(e){return T.available?await T.request(`app.scheme.set`,{enabled:e}):Qt}var tn={supported:!1,mode:`none`,active:!1,error:null};async function nn(){return T.available?await T.request(`app.startup`):tn}async function rn(e){return T.available?await T.request(`app.startup.set`,{mode:e}):tn}async function an(){return T.available?(await T.request(`app.tasks`)).tasks:[]}async function on(){T.available&&await T.request(`app.tasks.clear`)}async function sn(e,t){return T.available?(await T.request(`app.tasks.start`,{kind:e,label:t})).id??null:null}async function cn(e,t=null){T.available&&e&&await T.request(`app.tasks.finish`,{id:e,failed:t!==null,error:t})}var ln={};function un(e){let t={};for(let[n,r]of Object.entries(e??{}))t[n]=fn(r);ln=t,_n=gn(ln,`openInNewTab`)}function dn(){return{...ln}}function fn(e){return(e??``).split(`|`).map(e=>e.trim()).filter(Boolean)}function pn(e){return e.join(`|`)}function mn(e){let t={};for(let[n,r]of Object.entries(e))t[n]=pn(r);return t}function hn(e){let t={...ln};for(let[n,r]of Object.entries(e??{}))n in t&&(t[n]=fn(r));return t}function H(e,t,n){return e[t]?.includes(n)??!1}function gn(e,t){return e[t]?.[0]??``}var _n=``;function vn(e){_n=e.trim()}function yn(e){let t=_n.split(`+`).filter(Boolean);return t.length!==0&&t.every(t=>t===`ctrl`?e.ctrlKey:t===`alt`?e.altKey:t===`shift`&&e.shiftKey)}function bn(e){let t=[];e.ctrlKey&&t.push(`ctrl`),e.altKey&&t.push(`alt`),e.shiftKey&&t.push(`shift`),e.metaKey&&t.push(`meta`);let n=e.key.toLowerCase();return n!==`control`&&n!==`alt`&&n!==`shift`&&n!==`meta`&&t.push(n===` `?`space`:n),t.join(`+`)}function xn(e){return e.split(`+`).filter(Boolean).map(e=>Sn[e]??(e.length===1?e.toUpperCase():e.charAt(0).toUpperCase()+e.slice(1))).join(` + `)}function U(e){return(e??[]).filter(Boolean).map(xn).join(` / `)}var Sn={arrowleft:`←`,arrowright:`→`,arrowup:`↑`,arrowdown:`↓`,backspace:`Backspace`,delete:`delete`,enter:`Enter`,escape:`Esc`,space:`Space`,tab:`Tab`};function Cn(e){return e instanceof HTMLElement?e.isContentEditable||[`INPUT`,`TEXTAREA`,`SELECT`].includes(e.tagName):!1}var wn={open:!1,query:``,mode:`dim`,matchCase:!1,regex:!1},Tn={query:``,mode:`dim`,matchCase:!1,regex:!1,currentPath:null};function En(e,t){if(t.query.length===0)return[];if(!t.regex){let n=t.matchCase?e:e.toLowerCase(),r=kn(t),i=[],a=0;for(;;){let e=n.indexOf(r,a);if(e<0)break;i.push([e,e+r.length]),a=e+Math.max(r.length,1)}return i.length>0?i:null}let n=Mn(t);if(n===null)return null;let r=[];for(let t of e.matchAll(n))t[0].length!==0&&t.index!==void 0&&r.push([t.index,t.index+t[0].length]);return r.length>0?r:null}var Dn=`\0`,On=``;function kn(e){return e.query!==Dn&&(Dn=e.query,On=e.query.toLowerCase()),On}var An=`\0`,jn=null;function Mn(e){let t=`${e.matchCase?`1`:`0`}\0${e.query}`;if(t===An)return jn;An=t;try{jn=new RegExp(e.query,e.matchCase?`g`:`gi`)}catch{jn=null}return jn}function Nn(e,t){return En(e,t)!==null}var Pn=[{kind:`image`,label:`images`},{kind:`video`,label:`videos`},{kind:`document`,label:`documents`},{kind:`audio`,label:`audio`},{kind:`design`,label:`design_files`}],Fn={image:new Set([`.jpg`,`.jpeg`,`.png`,`.gif`,`.webp`,`.bmp`,`.avif`,`.heic`,`.heif`,`.tif`,`.tiff`,`.svg`,`.ico`,`.tga`,`.dds`,`.hdr`,`.exr`,`.pcx`,`.dib`,`.jxl`,`.jpe`,`.jfif`,`.apng`]),video:new Set([`.mp4`,`.m4v`,`.mov`,`.wmv`,`.avi`,`.mkv`,`.webm`,`.mpg`,`.mpeg`,`.3gp`,`.3g2`,`.ts`,`.m2ts`,`.mts`,`.flv`,`.ogv`,`.asf`,`.vob`,`.rm`,`.rmvb`]),document:new Set([`.pdf`,`.xps`,`.oxps`,`.doc`,`.docx`,`.xls`,`.xlsx`,`.ppt`,`.pptx`,`.odt`,`.ods`,`.odp`]),audio:new Set([`.mp3`,`.m4a`,`.aac`,`.flac`,`.wav`,`.ogg`,`.oga`,`.opus`,`.wma`]),design:new Set([`.psd`,`.psb`,`.ai`,`.eps`])};function In(e){let t=Rn(e);for(let{kind:e}of Pn)if(Fn[e].has(t))return e;return null}function Ln(e){return In(e)!==null}function Rn(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t).toLowerCase():``}var zn=(0,B.createContext)({places:{},useIcons:!1}),Bn=zn.Provider;function Vn(){return(0,B.useContext)(zn)}function Hn(e,t){return e.places[i(t)]}function Un(e,t,n){return Hn(e,t)?.name||n}var W=w(),Wn=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M3 10.5 12 3l9 7.5`}),(0,W.jsx)(`path`,{d:`M5.5 9.5V21h13V9.5`}),(0,W.jsx)(`path`,{d:`M9.5 21v-6h5v6`})]}),Gn=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2.5h7.5A2.5 2.5 0 0 1 21 10v7.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z`})}),Kn=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M6 3h8l4 4v14H6z`}),(0,W.jsx)(`path`,{d:`M14 3v4h4`})]}),qn=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:7,rx:2,width:18,x:3,y:5}),(0,W.jsx)(`rect`,{height:7,rx:2,width:18,x:3,y:12}),(0,W.jsx)(`path`,{d:`M7 8.5h.01M7 15.5h.01`})]}),Jn=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`circle`,{cx:11,cy:11,r:7}),(0,W.jsx)(`path`,{d:`m20 20-3.5-3.5`})]}),Yn=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M12 19V5`}),(0,W.jsx)(`path`,{d:`m5 12 7-7 7 7`})]}),Xn=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M20 11a8 8 0 1 0-2.3 5.7`}),(0,W.jsx)(`path`,{d:`M20 4v7h-7`})]}),Zn=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M12 5v14`}),(0,W.jsx)(`path`,{d:`M5 12h14`})]}),Qn=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M19 12H5`}),(0,W.jsx)(`path`,{d:`m12 19-7-7 7-7`})]}),$n=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M5 12h14`}),(0,W.jsx)(`path`,{d:`m12 5 7 7-7 7`})]}),er=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`currentColor`,...e,children:(0,W.jsx)(`path`,{d:`M9.2 4.6 19.8 12 9.2 19.4z`})}),tr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`circle`,{cx:12,cy:12,r:3.2}),(0,W.jsx)(`path`,{d:`M19.5 13.6a7.6 7.6 0 0 0 0-3.2l1.7-1.3-1.9-3.3-2 .8a7.6 7.6 0 0 0-2.8-1.6L14.2 3h-3.8l-.3 2a7.6 7.6 0 0 0-2.8 1.6l-2-.8-1.9 3.3 1.7 1.3a7.6 7.6 0 0 0 0 3.2l-1.7 1.3 1.9 3.3 2-.8a7.6 7.6 0 0 0 2.8 1.6l.3 2h3.8l.3-2a7.6 7.6 0 0 0 2.8-1.6l2 .8 1.9-3.3z`})]}),nr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M9 3h6l-1 6 3 3H7l3-3z`}),(0,W.jsx)(`path`,{d:`M12 12v8`})]}),rr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M8.5 6h11M8.5 12h11M8.5 18h11`}),(0,W.jsx)(`path`,{d:`M4 6h.01M4 12h.01M4 18h.01`})]}),ir=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:3.5,y:3.5,width:7,height:7,rx:1.5}),(0,W.jsx)(`rect`,{x:13.5,y:3.5,width:7,height:7,rx:1.5}),(0,W.jsx)(`rect`,{x:3.5,y:13.5,width:7,height:7,rx:1.5}),(0,W.jsx)(`rect`,{x:13.5,y:13.5,width:7,height:7,rx:1.5})]}),ar=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`circle`,{cx:12,cy:12,r:8.5}),(0,W.jsx)(`path`,{d:`M12 7.6V12l3.1 2`})]}),or=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:3.2,y:5,width:17.6,height:14,rx:2.4}),(0,W.jsx)(`path`,{d:`M8.4 9.8h5a3.1 3.1 0 0 1 0 6.2H8.2`}),(0,W.jsx)(`path`,{d:`M10.4 7.5 7.8 9.8l2.6 2.3`})]}),sr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M8 4h10.2A1.8 1.8 0 0 1 20 5.8v7.4`}),(0,W.jsx)(`rect`,{x:4,y:8.4,width:12.4,height:11.4,rx:2}),(0,W.jsx)(`path`,{d:`M8 12.2h4.4`})]}),cr=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`M3 12h3.8l2.3-5.5 3.8 11 2.3-5.5H21`})}),lr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M4 7h16`}),(0,W.jsx)(`path`,{d:`M9 7V4.5h6V7`}),(0,W.jsx)(`path`,{d:`M6.5 7l1 13h9l1-13`}),(0,W.jsx)(`path`,{d:`M10 11v6M14 11v6`})]}),ur=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`m5 12.5 4.5 4.5L19 6.5`})}),G=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`m6 6 12 12M18 6 6 18`})}),K=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 128 128`,...e,children:[(0,W.jsxs)(`defs`,{children:[(0,W.jsxs)(`linearGradient`,{id:`yafm-icon-bg`,x1:0,x2:1,y1:0,y2:1,children:[(0,W.jsx)(`stop`,{offset:0,stopColor:`#4a7bf7`}),(0,W.jsx)(`stop`,{offset:1,stopColor:`#8b5cf6`})]}),(0,W.jsxs)(`linearGradient`,{id:`yafm-icon-line`,x1:0,x2:1,y1:0,y2:0,children:[(0,W.jsx)(`stop`,{offset:0,stopColor:`#6366f1`}),(0,W.jsx)(`stop`,{offset:1,stopColor:`#8b5cf6`})]})]}),(0,W.jsx)(`rect`,{fill:`url(#yafm-icon-bg)`,height:128,rx:30,width:128}),(0,W.jsx)(`path`,{d:`M34 46a9 9 0 0 1 9-9h18a9 9 0 0 1 9 9v6H34z`,fill:`#dbeafe`,opacity:.9}),(0,W.jsx)(`rect`,{fill:`#f8fafc`,height:44,rx:12,width:68,x:30,y:52}),(0,W.jsx)(`rect`,{fill:`url(#yafm-icon-line)`,height:7,rx:3.5,width:32,x:43,y:70})]}),dr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M6 3h9l4 4v14H6z`}),(0,W.jsx)(`path`,{d:`M15 3v4h4`}),(0,W.jsx)(`path`,{d:`M9 12h7M9 15h7M9 18h4`})]}),fr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`m8 8-4 4 4 4`}),(0,W.jsx)(`path`,{d:`m16 8 4 4-4 4`}),(0,W.jsx)(`path`,{d:`m13 5-2 14`})]}),pr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:16,rx:2.5,width:18,x:3,y:4}),(0,W.jsx)(`circle`,{cx:8.5,cy:9.5,r:1.4}),(0,W.jsx)(`path`,{d:`m4 17 5-5 4 4 3-3 4 4`})]}),q=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:14,rx:2.5,width:14,x:3,y:5}),(0,W.jsx)(`path`,{d:`m17 10 4-2.5v9L17 14z`})]}),mr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M9 17V6l10-2v10`}),(0,W.jsx)(`circle`,{cx:6.5,cy:17.5,r:2.5}),(0,W.jsx)(`circle`,{cx:16.5,cy:15.5,r:2.5})]}),hr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:16,rx:2.5,width:16,x:4,y:4}),(0,W.jsx)(`path`,{d:`M12 4v3M12 10v2M12 15v2`})]}),gr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M6 3h9l4 4v14H6z`}),(0,W.jsx)(`path`,{d:`M15 3v4h4`}),(0,W.jsx)(`path`,{d:`M9 17v-5h1.5a1.5 1.5 0 0 1 0 3H9`})]}),_r=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:16,rx:3,width:16,x:4,y:4}),(0,W.jsx)(`path`,{d:`m9 9 3 3-3 3M14 15h3`})]}),vr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M6 20 12 4l6 16`}),(0,W.jsx)(`path`,{d:`M8.5 14h7`})]}),yr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`ellipse`,{cx:12,cy:6.5,rx:7,ry:2.8}),(0,W.jsx)(`path`,{d:`M5 6.5v5c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8v-5`}),(0,W.jsx)(`path`,{d:`M5 11.5v5c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8v-5`})]}),br=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M6 3h8l4 4v14H6z`}),(0,W.jsx)(`path`,{d:`M9 12h6M9 15h6`})]}),xr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:16,rx:2.5,width:16,x:4,y:4}),(0,W.jsx)(`path`,{d:`M4 9h16M4 15h16M10 4v16`})]}),Sr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:11,rx:2,width:16,x:4,y:4}),(0,W.jsx)(`path`,{d:`M12 15v4M8.5 21l3.5-3 3.5 3`})]}),Cr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M6 3h9l4 4v14H6z`}),(0,W.jsx)(`path`,{d:`M15 3v4h4`}),(0,W.jsx)(`path`,{d:`M9 12h6M9 15h6M9 18h3`})]}),wr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:7,rx:1.6,width:7,x:3.5,y:3.5}),(0,W.jsx)(`rect`,{height:7,rx:1.6,width:7,x:13.5,y:3.5}),(0,W.jsx)(`rect`,{height:7,rx:1.6,width:7,x:3.5,y:13.5}),(0,W.jsx)(`rect`,{height:7,rx:1.6,width:7,x:13.5,y:13.5})]}),Tr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M4 20h4L20 8l-4-4L4 16z`}),(0,W.jsx)(`path`,{d:`m14 6 4 4`})]}),Er=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:3.5,y:4,width:17,height:11.5,rx:2}),(0,W.jsx)(`path`,{d:`M8.5 20h7M12 15.5V20`})]}),Dr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2.5h7.5A2.5 2.5 0 0 1 21 10v7.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z`}),(0,W.jsx)(`path`,{d:`M8 12.5h8M8 15.5h5`})]}),Or=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M12 4v10`}),(0,W.jsx)(`path`,{d:`m8 10.5 4 4 4-4`}),(0,W.jsx)(`path`,{d:`M4.5 19.5h15`})]}),kr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:16,rx:2.5,width:18,x:3,y:4}),(0,W.jsx)(`circle`,{cx:8.5,cy:9.5,r:1.4}),(0,W.jsx)(`path`,{d:`m4 17 5-5 4 4 3-3 4 4`})]}),Ar=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M9 17V6l10-2v10`}),(0,W.jsx)(`circle`,{cx:6.5,cy:17.5,r:2.5}),(0,W.jsx)(`circle`,{cx:16.5,cy:15.5,r:2.5})]}),jr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:14,rx:2.5,width:14,x:3,y:5}),(0,W.jsx)(`path`,{d:`m17 10 4-2.5v9L17 14z`})]}),Mr=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z`})}),Nr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M4 5.5c2.5-1.1 5.2-.9 8 1v14c-2.8-1.9-5.5-2.1-8-1z`}),(0,W.jsx)(`path`,{d:`M20 5.5c-2.5-1.1-5.2-.9-8 1v14c2.8-1.9 5.5-2.1 8-1z`})]}),Pr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:3.5,y:7.5,width:17,height:12,rx:2}),(0,W.jsx)(`path`,{d:`M9 7.5V5.8C9 4.8 9.8 4 10.8 4h2.4c1 0 1.8.8 1.8 1.8v1.7`}),(0,W.jsx)(`path`,{d:`M3.5 12.5c2.6 1.2 5.4 1.8 8.5 1.8s5.9-.6 8.5-1.8`})]}),Fr=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z`})}),Ir=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M7.5 8h9A4.5 4.5 0 0 1 21 12.5v.6a3.4 3.4 0 0 1-5.9 2.3L13.6 14h-3.2l-1.5 1.4A3.4 3.4 0 0 1 3 13.1v-.6A4.5 4.5 0 0 1 7.5 8z`}),(0,W.jsx)(`path`,{d:`M7.5 10.8v2.4M6.3 12h2.4`}),(0,W.jsx)(`circle`,{cx:16,cy:11.4,r:.7,fill:`currentColor`,stroke:`none`}),(0,W.jsx)(`circle`,{cx:17.6,cy:13,r:.7,fill:`currentColor`,stroke:`none`})]}),Lr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M4 8.5A1.5 1.5 0 0 1 5.5 7h2.1l1.2-2h6.4l1.2 2h2.1A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z`}),(0,W.jsx)(`circle`,{cx:12,cy:12.8,r:3.2})]}),Rr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:3.5,y:4.5,width:17,height:15,rx:2}),(0,W.jsx)(`path`,{d:`m7.2 9.8 2.6 2.4-2.6 2.4M12.8 15h4`})]}),zr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:4,y:4,width:16,height:6.4,rx:1.4}),(0,W.jsx)(`rect`,{x:4,y:13.6,width:16,height:6.4,rx:1.4}),(0,W.jsx)(`path`,{d:`M7.6 7.2h.01M7.6 16.8h.01`})]}),Br=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`m12 3 8 4.3v9.4L12 21l-8-4.3V7.3z`}),(0,W.jsx)(`path`,{d:`m4 7.3 8 4.4 8-4.4M12 11.7V21`})]}),Vr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`circle`,{cx:12,cy:12,r:8.5}),(0,W.jsx)(`path`,{d:`M3.5 12h17`}),(0,W.jsx)(`path`,{d:`M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.2-3.6-8.5S9.6 5.9 12 3.5z`})]}),J=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`M12 20.3S4 15.6 4 10.6a4.3 4.3 0 0 1 8-2.2 4.3 4.3 0 0 1 8 2.2c0 5-8 9.7-8 9.7z`})}),Hr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z`}),(0,W.jsx)(`path`,{d:`M8.5 10.5h7`})]}),Ur=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,...e,children:[(0,W.jsx)(`rect`,{x:2.5,y:4.5,width:19,height:15,rx:2.5,fill:`none`,stroke:`currentColor`,strokeWidth:1.6}),(0,W.jsx)(`text`,{x:12,y:15.6,textAnchor:`middle`,fontFamily:`Segoe UI, Arial, sans-serif`,fontSize:8.5,fontWeight:700,fill:`currentColor`,stroke:`none`,children:`Aa
    `})]}),Wr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:8,y:8,width:12,height:12,rx:2}),(0,W.jsx)(`path`,{d:`M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2`})]}),Y=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`circle`,{cx:6,cy:6,r:2.5}),(0,W.jsx)(`circle`,{cx:6,cy:18,r:2.5}),(0,W.jsx)(`path`,{d:`M8 7.5 20 17M8 16.5 20 7`})]}),Gr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M9 4h6l1 2h3v14H5V6h3z`}),(0,W.jsx)(`path`,{d:`M9 12h6M9 16h6`})]}),Kr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M12 16V4`}),(0,W.jsx)(`path`,{d:`m7 9 5-5 5 5`}),(0,W.jsx)(`path`,{d:`M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5`})]}),qr=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`M8 5.5v13l10-6.5z`})}),Jr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:3,y:4,width:18,height:16,rx:2}),(0,W.jsx)(`path`,{d:`M12 4v16`})]}),Yr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:3,y:4,width:18,height:16,rx:2}),(0,W.jsx)(`path`,{d:`M15 4v16`})]}),Xr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`currentColor`,...e,children:[(0,W.jsx)(`circle`,{cx:5,cy:12,r:1.6}),(0,W.jsx)(`circle`,{cx:12,cy:12,r:1.6}),(0,W.jsx)(`circle`,{cx:19,cy:12,r:1.6})]}),Zr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:10,rx:2,width:14,x:5,y:10}),(0,W.jsx)(`path`,{d:`M8 10V7a4 4 0 0 1 8 0v3`}),(0,W.jsx)(`path`,{d:`M12 14v2`})]}),Qr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M10 13a5 5 0 0 0 7.07 0l2.12-2.12a5 5 0 0 0-7.07-7.07L11 4.93`}),(0,W.jsx)(`path`,{d:`M14 11a5 5 0 0 0-7.07 0L4.81 13.12a5 5 0 0 0 7.07 7.07L13 19.07`})]}),$r=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z`}),(0,W.jsx)(`circle`,{cx:12,cy:12,r:3})]}),X=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M10.6 5.2A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 3.9`}),(0,W.jsx)(`path`,{d:`M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7c1.9 0 3.6-.6 5.1-1.5`}),(0,W.jsx)(`path`,{d:`M9.9 9.9a3 3 0 0 0 4.2 4.2`}),(0,W.jsx)(`path`,{d:`m3 3 18 18`})]}),ei=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.83-.44-1.12-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h1.99c3.05 0 5.56-2.5 5.56-5.55C21.97 6.01 17.46 2 12 2z`}),(0,W.jsx)(`path`,{d:`M13.5 6.5h.01M17.5 10.5h.01M8.5 7.5h.01M6.5 12.5h.01`})]}),ti=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M20.5 13.3 11.2 4H4v7.2l9.3 9.3a1.4 1.4 0 0 0 2 0l5.2-5.2a1.4 1.4 0 0 0 0-2z`}),(0,W.jsx)(`path`,{d:`M8.2 8.2h.01`})]}),ni=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:2.5,y:5.5,width:19,height:13,rx:2.2}),(0,W.jsx)(`path`,{d:`M6.5 9.5h.01M10 9.5h.01M13.5 9.5h.01M17 9.5h.01M6.5 13h.01M17 13h.01M9 13.5h6`})]}),ri=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:3.5,y:3.5,width:17,height:17,rx:4.5}),(0,W.jsx)(`path`,{d:`m12 7.2 1.5 3.3 3.3 1.5-3.3 1.5-1.5 3.3-1.5-3.3L7.2 12l3.3-1.5z`})]}),ii=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M4 7h16`}),(0,W.jsx)(`path`,{d:`M9.5 7V5.2c0-.7.5-1.2 1.2-1.2h2.6c.7 0 1.2.5 1.2 1.2V7`}),(0,W.jsx)(`path`,{d:`m6.6 7 .9 12a1.6 1.6 0 0 0 1.6 1.5h5.8a1.6 1.6 0 0 0 1.6-1.5l.9-12`}),(0,W.jsx)(`path`,{d:`m10.2 11.2 3.6 3.6M13.8 11.2l-3.6 3.6`})]}),ai=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M8.5 20.5H20.5`}),(0,W.jsx)(`path`,{d:`m14.2 4.1 5.7 5.7a1.5 1.5 0 0 1 0 2.1l-6.3 6.3a1.5 1.5 0 0 1-2.1 0l-5.7-5.7a1.5 1.5 0 0 1 0-2.1l6.3-6.3a1.5 1.5 0 0 1 2.1 0z`}),(0,W.jsx)(`path`,{d:`m9.9 7.8 6.6 6.6`})]}),oi=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`circle`,{cx:6,cy:5,r:2.2}),(0,W.jsx)(`circle`,{cx:6,cy:19,r:2.2}),(0,W.jsx)(`circle`,{cx:18,cy:7,r:2.2}),(0,W.jsx)(`path`,{d:`M6 7.2v9.6`}),(0,W.jsx)(`path`,{d:`M18 9.2v.8a4 4 0 0 1-4 4H6`})]});function Z(e,t){return({size:n=t,...r})=>(0,W.jsx)(e,{"aria-hidden":!0,height:n,width:n,...r})}var si=Z(Wn,18),ci=Z(Gn,18),li=Z(Kn,18),ui=Z(qn,18),di=Z(Jn,16),fi=Z(Yn,16),pi=Z(Xn,16),mi=Z(Zn,16),hi=Z(Qn,16),gi=Z($n,16),_i=Z(er,12),vi=Z(tr,18),yi=Z(nr,14),bi=Z(rr,14),xi=Z(ir,14),Q=Z(oi,14),Si=Z(ar,18),Ci=Z(or,16),wi=Z(sr,16),Ti=Z(cr,18),Ei=Z(lr,18),Di=Z(ur,14),Oi=Z(G,14),ki=Z($r,14),Ai=Z(X,14),ji=Z(K,18),Mi=Z(dr,18),Ni=Z(fr,18),Pi=Z(pr,18),Fi=Z(q,18),Ii=Z(mr,18),Li=Z(hr,18),Ri=Z(gr,18),zi=Z(_r,18),Bi=Z(vr,18),Vi=Z(yr,18),Hi=Z(br,18),Ui=Z(xr,18),Wi=Z(Sr,18),Gi=Z(Cr,18),Ki=Z(wr,18),qi=Z(Tr,16),Ji=Z(Er,18),Yi=Z(Dr,18),Xi=Z(Or,18),Zi=Z(kr,18),Qi=Z(Ar,18),$i=Z(jr,18),ea=Z(Mr,18),ta=Z(Nr,18),na=Z(Pr,18),ra=Z(Fr,18),ia=Z(Ir,18),aa=Z(Lr,18),oa=Z(Rr,18),sa=Z(zr,18),ca=Z(Br,18),la=Z(Vr,18),ua=Z(J,18),da=Z(Hr,14),fa=Z(Ur,14),pa=Z(Wr,16),ma=Z(Y,16),ha=Z(Gr,16),ga=Z(Kr,16),_a=Z(qr,16),va=Z(Jr,16),ya=Z(Yr,16),ba=Z(Xr,16),xa=Z(Zr,14),Sa=Z(ei,18),Ca=Z(ti,18),wa=Z(ni,18),Ta=Z(ri,18),Ea=Z(ii,18),Da=Z(ai,18),Oa=Z(Qr,14),ka={file:li,folder:ci,text:Mi,code:Ni,image:Pi,video:Fi,audio:Ii,archive:Li,pdf:Ri,executable:zi,font:Bi,database:Vi,config:Hi,spreadsheet:Ui,presentation:Wi,document:Gi},Aa={".png":`image`,".jpg":`image`,".jpeg":`image`,".gif":`image`,".webp":`image`,".bmp":`image`,".svg":`image`,".ico":`image`,".avif":`image`,".tif":`image`,".tiff":`image`,".mp4":`video`,".mkv":`video`,".avi":`video`,".mov":`video`,".webm":`video`,".wmv":`video`,".flv":`video`,".m4v":`video`,".mpg":`video`,".mpeg":`video`,".mp3":`audio`,".flac":`audio`,".wav":`audio`,".ogg":`audio`,".m4a":`audio`,".aac":`audio`,".wma":`audio`,".opus":`audio`,".zip":`archive`,".rar":`archive`,".7z":`archive`,".tar":`archive`,".gz":`archive`,".bz2":`archive`,".xz":`archive`,".zst":`archive`,".iso":`archive`,".cs":`code`,".js":`code`,".mjs":`code`,".ts":`code`,".tsx":`code`,".jsx":`code`,".py":`code`,".java":`code`,".kt":`code`,".rs":`code`,".go":`code`,".c":`code`,".h":`code`,".cpp":`code`,".hpp":`code`,".csproj":`code`,".sln":`code`,".json":`code`,".xml":`code`,".yml":`code`,".yaml":`code`,".toml":`code`,".sh":`code`,".ps1":`code`,".bat":`code`,".cmd":`code`,".lua":`code`,".html":`code`,".css":`code`,".scss":`code`,".txt":`text`,".md":`text`,".log":`text`,".rtf":`document`,".pdf":`pdf`,".doc":`document`,".docx":`document`,".odt":`document`,".pages":`document`,".xls":`spreadsheet`,".xlsx":`spreadsheet`,".csv":`spreadsheet`,".ods":`spreadsheet`,".ppt":`presentation`,".pptx":`presentation`,".odp":`presentation`,".exe":`executable`,".msi":`executable`,".com":`executable`,".appimage":`executable`,".dll":`executable`,".lnk":`executable`,".ttf":`font`,".otf":`font`,".woff":`font`,".woff2":`font`,".db":`database`,".sqlite":`database`,".sqlite3":`database`,".mdb":`database`,".ini":`config`,".cfg":`config`,".conf":`config`,".env":`config`,".properties":`config`};function ja(e){let t=e.lastIndexOf(`.`);return t>0?Aa[e.slice(t).toLowerCase()]??`file`:`file`}function Ma({name:e,size:t}){let n=ka[e??`file`]??li;return(0,W.jsx)(n,{size:t})}var Na={file:`file`,folder:`folder`,text:`text_file`,code:`source_file`,image:`image`,video:`video_2`,audio:`audio`,archive:`archive`,pdf:`pdf`,executable:`application`,font:`font`,database:`database`,config:`configuration`,spreadsheet:`spreadsheet`,presentation:`presentation`,document:`document`};function Pa(e,t,n,r){let i=e.toLowerCase();if(i.endsWith(`.lnk`))return r(`shortcut`);if(i.endsWith(`.url`)||i.endsWith(`.website`))return r(`internet_shortcut`);if(n!=null)return r(t?`folder_link`:`symbolic_link`);if(t)return r(`folder`);let a=e.lastIndexOf(`.`),o=a>0&&a<e.length-1?e.slice(a+1).toUpperCase():``,s=r(Na[ja(e)]??`file`);return o.length>0?`${o} ${s}`:r(`file`)}var Fa=Date.now(),Ia=new Set,La=null,Ra=()=>{Fa=Date.now();for(let e of Ia)e()};function za(e){return Ia.add(e),La===null&&(La=window.setInterval(Ra,1e3)),()=>{Ia.delete(e),Ia.size===0&&La!==null&&(window.clearInterval(La),La=null)}}function Ba(){return Fa}function Va({value:e}){let t=(0,B.useSyncExternalStore)(za,Ba);return(0,W.jsx)(W.Fragment,{children:o(e,t)})}var Ha=new Map,Ua=new Map,Wa=0;function Ga(){try{let e=new URLSearchParams(window.location.search).get(`state`);if(!e)return;let t=e.replace(/-/g,`+`).replace(/_/g,`/`),n=Uint8Array.from(atob(t),e=>e.charCodeAt(0)),r=JSON.parse(new TextDecoder().decode(n));for(let[e,t]of Object.entries(r))typeof t==`string`&&Ha.set(e,t)}catch{}}function Ka(e){return T.available?Ha.get(e)??null:localStorage.getItem(e)}function qa(e,t){T.available?(Ha.set(e,t),Ua.set(e,t),window.clearTimeout(Wa),Wa=window.setTimeout(Ja,200)):localStorage.setItem(e,t)}function Ja(){if(Wa=0,Ua.size===0)return;let e=Object.fromEntries(Ua);Ua.clear(),T.request(`ui.state.set`,{entries:e}).catch(()=>void 0)}function Ya(){if(Ua.size===0)return;let e=Object.fromEntries(Ua);Ua.clear(),T.request(`ui.state.set`,{entries:e}).catch(()=>void 0)}function Xa(e,t){let n=Ka(e);if(n===null||n===``)return t;let r=Number(n);return Number.isFinite(r)?r:t}function Za(e,t){qa(e,String(t))}function Qa(e){try{return JSON.parse(Ka(e)??`null`)}catch{return null}}function $a(e,t){qa(e,JSON.stringify(t))}async function eo(e,t,n){return T.available?(await T.request(`pick.open`,{mode:e,extensions:t,initial:n},2147483647))?.paths[0]??null:null}function to(e){return eo(`folder`,[],e??``)}function no(e){return eo(`file`,e??[],``)}async function ro(e,t){if(!T.available)return{ok:!1,error:`Git is unavailable in the browser preview.`};try{return await T.request(t?`git.unstage`:`git.stage`,{paths:e})}catch(e){return{ok:!1,error:e instanceof Error?e.message:String(e)}}}async function io(e,t=0,n=50){if(!T.available)throw Error(`Git is unavailable in the browser preview.`);return await T.request(`git.log`,{path:e,skip:t,limit:n})}var ao=[{extension:`.txt`,label:`text_file`},{extension:`.md`,label:`markdown_file`},{extension:`.json`,label:`json_file`},{extension:`.html`,label:`html_file`},{extension:`.css`,label:`css_file`},{extension:`.js`,label:`java_script_file`},{extension:`.ts`,label:`type_script_file`},{extension:`.cs`,label:`c_file`},{extension:`.py`,label:`python_file`},{extension:`.bat`,label:`batch_file`},{extension:`.ps1`,label:`power_shell_file`},{extension:`.csv`,label:`csv_file`},{extension:`.xml`,label:`xml_file`},{extension:`.yml`,label:`yaml_file`}],oo=null,so=0,co=new Set;function lo(){so+=1;for(let e of co)e()}function uo(e){return co.add(e),()=>co.delete(e)}function fo(){return so}function po(e){oo=e,lo()}function mo(){return(0,B.useSyncExternalStore)(uo,fo,fo),oo}var ho=f(),go=ne`
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
    background: rgba(var(--bg-rgb), var(--panel-alpha));
    backdrop-filter: var(--panel-blur);
    -webkit-backdrop-filter: var(--panel-blur);
    box-shadow: var(--shadow-panel);
`;function _o({x:e,y:t,items:n,quick:r=[],onClose:i}){let[a,o]=(0,B.useState)([]),s=(0,B.useRef)(void 0);if((0,B.useEffect)(()=>{let e=e=>e instanceof Element&&e.closest(`[data-yafm-menu]`)!==null,t=t=>{e(t.target)||i()},n=e=>{e.key===`Escape`&&i()},r=()=>i(),a=t=>{e(t.target)||i()};return window.addEventListener(`pointerdown`,t),window.addEventListener(`keydown`,n),window.addEventListener(`blur`,r),window.addEventListener(`resize`,r),window.addEventListener(`scroll`,a,!0),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`keydown`,n),window.removeEventListener(`blur`,r),window.removeEventListener(`resize`,r),window.removeEventListener(`scroll`,a,!0)}},[i]),(0,B.useEffect)(()=>()=>window.clearTimeout(s.current),[]),n.length===0&&r.length===0)return null;let c=Math.max(8,Math.min(e,window.innerWidth-280)),l=Math.max(8,Math.min(t,window.innerHeight-(n.length*32+76))),u=()=>window.clearTimeout(s.current),d=e=>{u(),s.current=window.setTimeout(()=>o(t=>t.slice(0,e)),180)},f=(e,t,n)=>{u();let r=e.currentTarget.getBoundingClientRect(),i=r.right+248>window.innerWidth?Math.max(8,r.left-248):r.right+4,a=Math.min(320,t.length*30+16),s=Math.max(8,Math.min(r.top,window.innerHeight-a-8));o(e=>[...e.slice(0,n),{items:t,left:i,top:s}])},p=e=>{i(),e.onSelect()},m=(e,t)=>{let n=[],r;return e.forEach((e,i)=>{e.group&&e.group!==r&&(n.length>0&&n.push((0,W.jsx)(Do,{},`group-rule-${i}`)),n.push((0,W.jsx)(Eo,{children:e.group},`group-${i}`)),r=e.group),e.separatorBefore&&n.length>0&&n.push((0,W.jsx)(Do,{},`rule-${i}`));let a=(e.children?.length??0)>0;n.push((0,W.jsxs)(Co,{$danger:e.danger,$depth:e.depth,"data-shortcut":e.shortcut,disabled:e.disabled,onClick:n=>{a?f(n,e.children,t):p(e)},onPointerEnter:a?n=>f(n,e.children,t):void 0,onPointerLeave:a?()=>d(t):void 0,role:`menuitem`,title:e.tooltip??e.label,type:`button`,children:[(0,W.jsx)(wo,{children:e.loading?(0,W.jsx)(Oo,{}):e.icon}),(0,W.jsx)(To,{children:e.label}),a?(0,W.jsx)(_i,{size:12}):e.checked&&(0,W.jsx)(Di,{size:12})]},`${e.label}-${i}`))}),n};return(0,ho.createPortal)((0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(vo,{"data-yafm-menu":!0,onContextMenu:e=>e.preventDefault(),onPointerLeave:()=>d(0),role:`menu`,style:{left:c,top:l,maxHeight:Math.max(160,window.innerHeight-l-8)},children:[r.length>0&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(yo,{children:r.map((e,t)=>(0,W.jsxs)(bo,{$danger:e.danger,"data-shortcut":e.shortcut,disabled:e.disabled,onClick:()=>p(e),title:e.label,type:`button`,children:[(0,W.jsx)(xo,{children:e.icon}),(0,W.jsx)(So,{children:e.label})]},`${e.label}-${t}`))}),(0,W.jsx)(Do,{})]}),m(n,0)]}),a.map((e,t)=>(0,W.jsx)(vo,{"data-yafm-menu":!0,onPointerEnter:u,onPointerLeave:()=>d(t),role:`menu`,style:{left:e.left,minWidth:240,top:e.top,maxHeight:Math.max(160,window.innerHeight-e.top-8)},children:m(e.items,t+1)},`${t}-${e.left}-${e.top}`))]}),document.body)}var vo=C.div`
    position: fixed;
    z-index: 5000;
    display: flex;
    flex-direction: column;
    min-width: 280px;
    max-height: calc(100vh - 16px);
    overflow-y: auto;
    padding: 6px;
    ${go}
    ${He}
    transform-origin: top left;
`,yo=C.div`
    display: flex;
    gap: 2px;
    padding: 3px;
`,bo=C.button`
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
`,xo=C.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
`,So=C.span`
    max-width: 66px;
    overflow: hidden;
    font-size: 10px;
    line-height: 1.2;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Co=C.button`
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
`,wo=C.span`
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: var(--text-muted);

    img {
        display: block;
    }
`,To=C.span`
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Eo=C.div`
    padding: 7px 10px 3px;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--text-muted);
`,Do=C.span`
    display: block;
    height: 1px;
    margin: 4px 8px;
    background: var(--border-color);
`,Oo=C.span`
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
`;function ko({menu:e,directory:t,target:n,targets:r,shortcuts:a,canPaste:o=!1,onClose:s,onOpen:c,onOpenFile:l,onSelectEntry:u,onOpenExternally:d,onRename:f,onDelete:p,onCopy:m,onPaste:h,onCreateFolder:g,onCreateFile:_,creationOnly:b=!1,onRefresh:x,onAddToTray:C,onAddFavorite:w,onRemoveFavorite:T,favoritePaths:E,onExtractArchive:O,onOpenAsArchive:k,onAddToStartMenu:ee,allowCompression:A=!1,platform:te,onCompressTo:ne,onArchiveCreated:re,gitEntries:ie,onGitChanged:ae}){let j=D(),oe=mo(),M=y(t),se=te===`windows`,[ce,le]=(0,B.useState)({verbs:[],safe:!0,loading:!1}),[ue,de]=(0,B.useState)({recommended:[],other:[],loading:!1}),[fe,pe]=(0,B.useState)(null),me=(0,B.useRef)(0),he=(0,B.useRef)(0),N=e?.paths.length===1,ge=e?.background?t?[t]:[]:e?.paths??[],_e=e?.background?t||null:N&&n?.isDirectory?n.path:null;if((0,B.useEffect)(()=>{if(!e){le({verbs:[],safe:!0,loading:!1}),de({recommended:[],other:[],loading:!1});return}let t=++me.current;le({verbs:[],safe:!0,loading:se&&ge.length>0&&!M}),se&&ge.length>0&&!M&&Dt(ge).then(e=>{me.current===t&&le({...e,loading:!1})},()=>{me.current===t&&le({verbs:[],safe:!0,loading:!1})});let r=++he.current;!M&&N&&n&&se?(de({recommended:[],other:[],loading:!0}),vt(n.path).then(e=>{he.current===r&&de({...e,loading:!1})},()=>{he.current===r&&de({recommended:[],other:[],loading:!1})})):de({recommended:[],other:[],loading:!1})},[e,N,n?.path,n?.isDirectory,ge.length,M]),(0,B.useEffect)(()=>{if(!e||M||!_e){pe(null);return}let t=!0;return _t(_e).then(e=>{t&&pe(e)},()=>{t&&pe(null)}),()=>{t=!1}},[e,_e,M]),!e)return null;let P=[],ve=[],ye=new Set((E??[]).map(i)),F=e.background?t?[t]:[]:e.paths,be=F.length>0&&F.every(e=>ye.has(i(e))),xe=(e.background?[]:r??(n?[n]:e.paths.map(e=>({path:e,isDirectory:!1})))).filter(e=>!e.isDirectory&&S(e.path)).map(e=>e.path),Se=()=>n?Ce(n.path,n.isDirectory):`Archive`,Ce=(e,t)=>{let n=v(e);if(t)return n||`Archive`;let r=n.lastIndexOf(`.`);return r>0?n.slice(0,r):n||`Archive`},we=async(e,n=Se())=>{let r=await Tt(e,{directory:t,name:n,format:`zip`,level:5});r.ok&&r.path?re?.(r.path,!0):Oe(r.error??j(`could_not_create_the_archive`))},Te=async e=>{try{await navigator.clipboard.writeText(e.join(`
`))}catch{}},I=new Map(Object.entries(ie??{}).map(([e,t])=>[e.toLowerCase(),t])),Ee=e=>I.get(v(e).toLowerCase())??null,De=async(e,t)=>{let n=await ro(e,t);n.ok?ae?.():Oe(n.error??j(`git_index_change_failed`))},ke=async()=>{if(!_e||fe===null)return;let e=await dt(_e,!fe);e.ok?(pe(e.enabled),x?.()):Oe(e.error??j(`could_not_change_the_case_sensitivity`))},Ae=async(e,t,n,r,i=!1)=>{let a=n.replace(/[\\/]+$/,``),o=await R(e,t,`${a}\\${r}`);if(!i&&!o.ok&&/exist/i.test(o.error??``))for(let n=1;n<=9&&(o=await R(e,t,`${a}\\${jo(r,n)}`),!o.ok&&/exist/i.test(o.error??``));n++);o.ok?x?.():Oe(o.error??j(`could_not_create_the_link`))},je=async e=>{if(!n)return;let r=await to(t);r&&await Ae(e,n.path,r,v(n.path),e.endsWith(`-copy`))},Me=async e=>{let n=oe?.paths??[];for(let r of n){let n=e===`symbolic-file`&&r.isDirectory?`symbolic-folder`:e===`symbolic-folder`&&!r.isDirectory?`symbolic-file`:e;if(n===`hard`&&r.isDirectory)continue;let a=n===`smart-copy`||n===`smart-mirror`||n===`multi-version-smart-copy`||n===`hard-copy`||n===`symbolic-copy`;if(a&&!r.isDirectory)continue;let o=r.path.replace(/[\\/][^\\/]+$/,``),s=i(o)===i(t);await Ae(n,r.path,t,v(r.path),a&&!s)}},Ne=async e=>{let t=null;for(let n of e)t??=(await mt(n)).error;t?Oe(t):x?.()},Pe=async e=>{let n=e===`file`?await no():await to();if(!n)return;let r=await mt(n,t);r.ok?x?.():Oe(r.error??j(`could_not_create_the_shortcut`))},Fe=async()=>{let t=(await Ct(e?.paths??[])).filter(e=>e.exists).map(e=>({path:e.path,isDirectory:e.isDirectory}));t.length>0&&po({paths:t})},Ie=()=>{let e=oe?.paths??[];if(e.length===0)return[];let t=e.some(e=>!e.isDirectory),n=e.some(e=>e.isDirectory);return[{label:j(`cancel_selected_link`),icon:(0,W.jsx)(Oi,{size:14}),onSelect:()=>po(null)},...t?[{label:j(`hard_link`),icon:(0,W.jsx)(li,{size:14}),separatorBefore:!0,onSelect:()=>void Me(`hard`)}]:[],{label:j(`symbolic_link`),icon:(0,W.jsx)(li,{size:14}),separatorBefore:!t,onSelect:()=>void Me(`symbolic-file`)},...n?[...se?[{label:j(`directory_junction`),icon:(0,W.jsx)(ci,{size:14}),onSelect:()=>void Me(`junction`)}]:[],{label:j(`smart_copy`),icon:(0,W.jsx)(pa,{size:14}),separatorBefore:!0,onSelect:()=>void Me(`smart-copy`)},{label:j(`smart_mirror`),icon:(0,W.jsx)(pa,{size:14}),onSelect:()=>void Me(`smart-mirror`)},{label:j(`multi_version_smart_copy`),icon:(0,W.jsx)(pa,{size:14}),onSelect:()=>void Me(`multi-version-smart-copy`)},{label:j(`hardlink_copy`),icon:(0,W.jsx)(pa,{size:14}),separatorBefore:!0,onSelect:()=>void Me(`hard-copy`)},{label:j(`symbolic_link_copy`),icon:(0,W.jsx)(pa,{size:14}),onSelect:()=>void Me(`symbolic-copy`)}]:[]]};if(e.background){if(g&&ve.push({label:j(`new_folder`),icon:(0,W.jsx)(mi,{size:16}),shortcut:U(a.newFolder),onSelect:g}),_||g){let e=[];g&&(e.push({label:j(`folder`),icon:(0,W.jsx)(ci,{size:14}),onSelect:()=>g(!1)}),!M&&se&&e.push({label:j(`case_sensitive_folder`),icon:(0,W.jsx)(fa,{size:14}),onSelect:()=>g(!0)})),_&&e.push(...ao.map((e,t)=>({label:`${j(e.label)} (${e.extension})`,icon:(0,W.jsx)(li,{size:14}),separatorBefore:t===0,onSelect:()=>_(e.extension)}))),!M&&se&&e.push({label:j(`shortcut_to_a_file`),icon:(0,W.jsx)(ga,{size:14}),separatorBefore:!0,onSelect:()=>void Pe(`file`)},{label:j(`shortcut_to_a_folder`),icon:(0,W.jsx)(ci,{size:14}),onSelect:()=>void Pe(`folder`)}),P.push({label:j(`new`),icon:(0,W.jsx)(mi,{size:14}),children:e,onSelect:()=>void 0})}if(M||P.push({label:j(`create_link`),icon:(0,W.jsx)(ga,{size:14}),disabled:!oe,children:Ie(),onSelect:()=>void 0}),b)return(0,W.jsx)(_o,{items:P,onClose:s,quick:ve,x:e.x,y:e.y});!M&&c&&P.push({label:j(`open_in_new_tab`),icon:(0,W.jsx)(mi,{size:14}),onSelect:()=>c(t,!0)}),P.push({label:j(`copy_as_path`),icon:(0,W.jsx)(pa,{size:14}),onSelect:()=>void Te([t])}),C&&P.push({label:j(`add_to_file_tray`),icon:(0,W.jsx)(ca,{size:14}),onSelect:()=>C([t])}),!M&&(be?T:w)&&P.push({label:j(be?`remove_from_favorites`:`add_to_favorites`),icon:be?(0,W.jsx)(da,{size:14}):(0,W.jsx)(ua,{size:14}),onSelect:()=>be?T?.([t]):w?.([t])}),!M&&fe!==null&&P.push({label:j(`case_sensitive_names`),icon:(0,W.jsx)(fa,{size:14}),checked:fe,onSelect:()=>void ke()}),!M&&A&&(P.push({label:j(`open_in_terminal`),icon:(0,W.jsx)(oa,{size:14}),onSelect:()=>void yt(t)}),P.push({label:j(se?`show_in_explorer`:`show_in_file_manager`),icon:(0,W.jsx)(ci,{size:14}),separatorBefore:!0,onSelect:()=>void Nt(t)})),h&&ve.push({label:j(`paste`),icon:(0,W.jsx)(ha,{size:16}),disabled:!o,shortcut:U(a.paste),onSelect:()=>h(t)}),M||ve.push({label:j(`properties`),icon:(0,W.jsx)(vi,{size:16}),shortcut:U(a.properties),onSelect:()=>void ft([t])})}else{if(u&&P.push({label:j(`choose`),icon:(0,W.jsx)(Di,{size:14}),onSelect:()=>{u(n?e.paths.length>1?[...e.paths]:[n.path]:[...e.paths])}}),c&&P.push({label:j(`open`),icon:(0,W.jsx)(gi,{size:14}),onSelect:()=>{n?.isDirectory?c(n.path):n&&(d??l)?.(n.path)}}),n?.isDirectory&&(c&&P.push({label:j(`open_in_new_tab`),icon:(0,W.jsx)(mi,{size:14}),onSelect:()=>c(n.path,!0)}),h&&P.push({label:j(`paste_into_folder`),icon:(0,W.jsx)(ha,{size:14}),disabled:!o,onSelect:()=>h(n.path)}),M||P.push({label:j(`open_in_terminal`),icon:(0,W.jsx)(oa,{size:14}),onSelect:()=>void yt(n.path)})),!M&&N&&n&&!n.isDirectory&&k&&P.push({label:j(`open_as_archive`),icon:(0,W.jsx)(Li,{size:14}),onSelect:()=>k(n.path)}),!M&&ae&&e.paths.length>0){let t=[],n=[];for(let r of e.paths){let e=Ee(r);e!==null&&e!==`!!`&&((e===`??`||e[1]!==`.`)&&n.push(r),e!==`??`&&e[0]!==`.`&&t.push(r))}let r=[];n.length>0&&r.push({label:j(`git_stage`),icon:(0,W.jsx)(Q,{size:14}),onSelect:()=>void De(n,!1)}),t.length>0&&r.push({label:j(`git_unstage`),icon:(0,W.jsx)(Q,{size:14}),onSelect:()=>void De(t,!0)}),r.length>0&&P.push({label:j(`git`),icon:(0,W.jsx)(Q,{size:14}),separatorBefore:!0,children:r,onSelect:()=>void 0})}if(!M&&xe.length>0&&O&&P.push({label:j(`extract_archive`),icon:(0,W.jsx)(Li,{size:14}),separatorBefore:!0,children:[{label:j(`extract_here`),icon:(0,W.jsx)(Li,{size:14}),onSelect:()=>O(xe,`here`)},{label:j(`extract_to_a_folder_named_after_the_archive`),icon:(0,W.jsx)(Li,{size:14}),onSelect:()=>O(xe,`named`)},{label:j(`auto_extract_to_the_current_folder`),icon:(0,W.jsx)(Li,{size:14}),onSelect:()=>O(xe,`auto`)},{label:j(`extract_here_and_delete`),icon:(0,W.jsx)(Li,{size:14}),separatorBefore:!0,onSelect:()=>O(xe,`here-delete`)},{label:j(`extract_to_a_folder_and_delete_archive`),icon:(0,W.jsx)(Li,{size:14}),onSelect:()=>O(xe,`named-delete`)},{label:j(`auto_extract_and_delete_archive`),icon:(0,W.jsx)(Li,{size:14}),onSelect:()=>O(xe,`auto-delete`)},{label:j(`extract_to`),icon:(0,W.jsx)(ci,{size:14}),separatorBefore:!0,onSelect:()=>O(xe,`choose`)}],onSelect:()=>void 0}),te===`windows`&&!M&&N&&n&&ee&&P.push({label:j(`add_to_start_menu`),icon:(0,W.jsx)(ea,{size:14}),separatorBefore:!0,children:[{label:j(`add_to_user_start_menu`),icon:(0,W.jsx)(ea,{size:14}),onSelect:()=>ee(n.path,`user`,!1)},{label:j(`pin_to_user_start_menu`),icon:(0,W.jsx)(yi,{size:14}),onSelect:()=>ee(n.path,`user`,!0)},{label:j(`add_to_global_start_menu`),icon:(0,W.jsx)(la,{size:14}),separatorBefore:!0,onSelect:()=>ee(n.path,`machine`,!1)},{label:j(`pin_to_global_start_menu`),icon:(0,W.jsx)(yi,{size:14}),onSelect:()=>ee(n.path,`machine`,!0)}],onSelect:()=>void 0}),!M&&se&&N&&n){let e=[];if(ue.loading)e.push({label:j(`loading_apps`),loading:!0,disabled:!0,onSelect:()=>void 0});else{for(let t of ue.recommended)e.push({label:t.name,group:j(`suggested_apps`),icon:t.icon?(0,W.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,W.jsx)(zi,{size:14}),onSelect:()=>void Mt(n.path,t.path).then(e=>{e||pt(n.path)})});for(let t of ue.other)e.push({label:t.name,group:j(`other_apps`),icon:t.icon?(0,W.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,W.jsx)(zi,{size:14}),onSelect:()=>void Mt(n.path,t.path).then(e=>{e||pt(n.path)})})}e.push({label:j(`choose_another_app`),icon:(0,W.jsx)(zi,{size:14}),separatorBefore:!0,onSelect:()=>void pt(n.path)}),P.push({label:j(`open_with_2`),icon:(0,W.jsx)(zi,{size:14}),children:e,onSelect:()=>void pt(n.path)})}if(!M&&te===`windows`&&e.paths.length>0&&P.push({label:j(`share`),icon:(0,W.jsx)(ga,{size:14}),separatorBefore:!0,onSelect:()=>void nt(e.paths).then(e=>{e.ok||Oe(e.error??j(`could_not_open_the_share_sheet`))})}),M||P.push({label:j(`compress`),icon:(0,W.jsx)(Li,{size:14}),separatorBefore:!0,children:[{label:j(`compress_to_zip`),icon:(0,W.jsx)(Li,{size:14}),onSelect:()=>void we(e.paths)},{label:j(`compress_to`),icon:(0,W.jsx)(Li,{size:14}),onSelect:()=>ne?.(e.paths,Se())}],onSelect:()=>void 0}),!M&&(e?.paths.length??0)>0){let e=[{label:j(`select_link_source`),icon:(0,W.jsx)(ga,{size:14}),onSelect:()=>void Fe()},...oe?[{label:j(`cancel_selected_link`),icon:(0,W.jsx)(Oi,{size:14}),onSelect:()=>po(null)}]:[],...N&&n?n.isDirectory?[{label:j(`symbolic_link`),icon:(0,W.jsx)(ci,{size:14}),separatorBefore:!0,onSelect:()=>void je(`symbolic-folder`)},...se?[{label:j(`directory_junction`),icon:(0,W.jsx)(ci,{size:14}),onSelect:()=>void je(`junction`)}]:[],{label:j(`smart_copy`),icon:(0,W.jsx)(pa,{size:14}),separatorBefore:!0,onSelect:()=>void je(`smart-copy`)},{label:j(`smart_mirror`),icon:(0,W.jsx)(pa,{size:14}),onSelect:()=>void je(`smart-mirror`)},{label:j(`multi_version_smart_copy`),icon:(0,W.jsx)(pa,{size:14}),onSelect:()=>void je(`multi-version-smart-copy`)},{label:j(`hardlink_copy`),icon:(0,W.jsx)(pa,{size:14}),separatorBefore:!0,onSelect:()=>void je(`hard-copy`)},{label:j(`symbolic_link_copy`),icon:(0,W.jsx)(pa,{size:14}),onSelect:()=>void je(`symbolic-copy`)}]:[{label:j(`symbolic_link`),icon:(0,W.jsx)(li,{size:14}),separatorBefore:!0,onSelect:()=>void je(`symbolic-file`)},{label:j(`hard_link`),icon:(0,W.jsx)(li,{size:14}),onSelect:()=>void je(`hard`)}]:[]];P.push({label:j(`create_link`),icon:(0,W.jsx)(ga,{size:14}),children:e,onSelect:()=>void 0})}!M&&se&&e.paths.length>0&&P.push({label:j(`create_shortcut`),icon:(0,W.jsx)(ga,{size:14}),onSelect:()=>void Ne(e.paths)}),!M&&n?.isDirectory&&fe!==null&&P.push({label:j(`case_sensitive_names`),icon:(0,W.jsx)(fa,{size:14}),checked:fe,onSelect:()=>void ke()}),P.push({label:j(`copy_as_path`),icon:(0,W.jsx)(pa,{size:14}),onSelect:()=>void Te(e.paths)}),C&&P.push({label:j(`add_to_file_tray`),icon:(0,W.jsx)(ca,{size:14}),onSelect:()=>C(e.paths)}),!M&&(be?T:w)&&P.push({label:j(be?`remove_from_favorites`:`add_to_favorites`),icon:be?(0,W.jsx)(da,{size:14}):(0,W.jsx)(ua,{size:14}),onSelect:()=>be?T?.(F):w?.(F)}),M||P.push({label:j(se?`show_in_explorer`:`show_in_file_manager`),icon:(0,W.jsx)(ci,{size:14}),separatorBefore:!0,onSelect:()=>void Nt(F[0])}),m&&ve.push({label:j(`cut`),icon:(0,W.jsx)(ma,{size:16}),shortcut:U(a.cut),onSelect:()=>m(e.paths,!0)},{label:j(`copy`),icon:(0,W.jsx)(pa,{size:16}),shortcut:U(a.copy),onSelect:()=>m(e.paths,!1)}),N&&n&&f&&ve.push({label:j(`rename`),icon:(0,W.jsx)(qi,{size:16}),shortcut:U(a.rename),onSelect:()=>f(n.path)}),p&&ve.push({label:j(`delete`),icon:(0,W.jsx)(Ei,{size:16}),danger:!0,shortcut:U(a.delete),onSelect:()=>p(e.paths)}),M||ve.push({label:j(`properties`),icon:(0,W.jsx)(vi,{size:16}),shortcut:U(a.properties),onSelect:()=>void ft(e.paths)})}if(ce.loading)P.push({label:j(`more_actions`),icon:(0,W.jsx)(zi,{size:14}),loading:!0,disabled:!0,separatorBefore:!0,onSelect:()=>void 0});else if(ce.verbs.length>0){let e={items:[],children:new Map};for(let t of ce.verbs){let n=e;for(let e of t.groupPath??[]){let t=n.children.get(e);t||(t={items:[],children:new Map},n.children.set(e,t)),n=t}n.items.push(t)}let t=e=>{for(let t of e.items)if(t.groupIcon)return t.groupIcon;for(let n of e.children.values()){let e=t(n);if(e)return e}return null},n=e=>[...e.items.map(e=>({label:e.label,icon:(0,W.jsx)(Ao,{source:e.icon}),disabled:!e.enabled,checked:e.checked,onSelect:()=>void jt(ge,ce.safe,e.verb,e.offset)})),...[...e.children.entries()].map(([e,r])=>({label:e,icon:(0,W.jsx)(Ao,{source:t(r)}),children:n(r),onSelect:()=>void 0}))];P.push({label:j(ce.safe?`more_actions`:`more_actions_extensions`),icon:(0,W.jsx)(zi,{size:14}),separatorBefore:!0,children:n(e),onSelect:()=>void 0})}return(0,W.jsx)(_o,{items:P,onClose:s,quick:ve,x:e.x,y:e.y})}function Ao({source:e}){if(!e)return null;if(e.startsWith(`data:`))return(0,W.jsx)(`img`,{alt:``,height:14,src:e,width:14});switch(e.startsWith(`icon:`)?e.slice(5):e){case`open`:return(0,W.jsx)(gi,{size:14});case`document`:return(0,W.jsx)(Gi,{size:14});case`cut`:return(0,W.jsx)(ma,{size:14});case`copy`:return(0,W.jsx)(pa,{size:14});case`paste`:return(0,W.jsx)(ha,{size:14});case`trash`:return(0,W.jsx)(Ei,{size:14});case`pencil`:return(0,W.jsx)(qi,{size:14});case`gear`:return(0,W.jsx)(vi,{size:14});case`star`:return(0,W.jsx)(ea,{size:14});case`pin`:return(0,W.jsx)(yi,{size:14});case`executable`:return(0,W.jsx)(zi,{size:14});case`share`:return(0,W.jsx)(ga,{size:14});case`arrow`:return(0,W.jsx)(gi,{size:14});default:return(0,W.jsx)(ji,{size:14})}}function jo(e,t){let n=e.lastIndexOf(`.`);return n>0?`${e.slice(0,n)} (${t})${e.slice(n)}`:`${e} (${t})`}function Mo({value:e,options:t,onChange:n,disabled:r,width:i,icon:a,tooltip:o,zIndex:s=3200}){let c=D(),[l,u]=(0,B.useState)(null),d=(0,B.useRef)(null),f=t.find(t=>t.value===e)??t[0];return(0,B.useEffect)(()=>{if(!l)return;let e=()=>u(null),t=t=>{let n=t.target;n instanceof Node&&d.current?.contains(n)||n instanceof Element&&n.closest(`[data-select-menu]`)||e()},n=t=>{t.key===`Escape`&&e()};return window.addEventListener(`pointerdown`,t,!0),window.addEventListener(`keydown`,n,!0),window.addEventListener(`blur`,e),window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`pointerdown`,t,!0),window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`blur`,e),window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,e)}},[l]),(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(No,{$icon:a!==void 0,"aria-expanded":l!==null,"aria-haspopup":`listbox`,disabled:r,onClick:()=>{if(l){u(null);return}let e=d.current?.getBoundingClientRect();if(!e)return;let n=t.length*31+10,r=e.bottom+4+n>window.innerHeight;u({left:e.left,width:e.width,top:r?void 0:e.bottom+4,bottom:r?window.innerHeight-e.top+4:void 0})},ref:d,style:i&&!a?{width:i}:void 0,title:o??f?.title,type:`button`,children:[a===void 0?(0,W.jsx)(Po,{children:f?.label??``}):(0,W.jsx)(Fo,{children:a}),a===void 0&&(0,W.jsx)(Io,{children:(0,W.jsx)(_i,{size:11})})]}),l&&(0,ho.createPortal)((0,W.jsx)(Lo,{"aria-label":c(`options`),"data-select-menu":`true`,$menuZIndex:s,role:`listbox`,style:{bottom:l.bottom,left:l.left,minWidth:l.width,top:l.top},children:t.map(t=>(0,W.jsxs)(Ro,{$active:t.value===e,"aria-selected":t.value===e,onClick:()=>{n(t.value),u(null)},role:`option`,title:t.title,type:`button`,children:[(0,W.jsx)(zo,{children:t.label}),t.value===e&&(0,W.jsx)(Di,{size:11})]},t.value))}),document.body)]})}var No=C.button`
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
`,Po=C.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Fo=C.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-secondary);
`,Io=C.span`
    display: inline-flex;
    flex-shrink: 0;
    color: var(--text-muted);
    transform: rotate(90deg);
`,Lo=C.div`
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
`,Ro=C.button`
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
`,zo=C.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Bo=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],Vo=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],Ho=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],Uo=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],Wo=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function Go({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=D(),a=(0,B.useRef)(null),[o,s]=(0,B.useState)(e),[c,l]=(0,B.useState)(t),[u,d]=(0,B.useState)(`zip`),[f,p]=(0,B.useState)(`5`),[m,h]=(0,B.useState)(`default`),[g,_]=(0,B.useState)(`none`),[v,y]=(0,B.useState)(``),[b,x]=(0,B.useState)(`0`),[S,C]=(0,B.useState)(!1);(0,B.useEffect)(()=>{a.current?.focus(),a.current?.select();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),n()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[n]);let w=Bo.find(e=>e.value===u)??Bo[0],T=u===`zip`||u===`zipx`,E=g!==`none`,O=T||u===`7z`,k=u===`zip`||u===`7z`,ee=async()=>{if(S||!c.trim()||!o||E&&v.length===0)return;C(!0);let e=await r({directory:o,name:c.trim(),format:u,level:w.level?Number(f):0,method:T?m:null,encryption:O?g:`none`,password:E?v:void 0,splitSize:k?Number(b):0});C(!1),e&&n()};return(0,ho.createPortal)((0,W.jsx)(Ko,{onPointerDown:e=>{e.target===e.currentTarget&&!S&&n()},children:(0,W.jsxs)(qo,{"aria-modal":`true`,role:`dialog`,children:[(0,W.jsx)(Jo,{children:i(`compress_to`)}),(0,W.jsxs)(Yo,{children:[(0,W.jsx)(Xo,{children:i(`archive_name`)}),(0,W.jsx)(Zo,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&ee()}}),(0,W.jsx)(Qo,{children:w.extension})]}),(0,W.jsxs)(Yo,{children:[(0,W.jsx)(Xo,{children:i(`format`)}),(0,W.jsx)(Mo,{onChange:e=>d(e),options:Bo.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),(0,W.jsxs)(Yo,{children:[(0,W.jsx)(Xo,{children:i(`method`)}),(0,W.jsx)(Mo,{disabled:!T,onChange:h,options:Vo.map(e=>({...e,label:i(e.label)})),value:T?m:`default`,width:236,zIndex:3700})]}),(0,W.jsxs)(Yo,{children:[(0,W.jsx)(Xo,{children:i(`encryption`)}),(0,W.jsx)(Mo,{disabled:!O,onChange:e=>{_(e),e===`none`&&y(``)},options:Ho.map(e=>({...e,label:i(e.label)})),value:O?g:`none`,width:236,zIndex:3700})]}),E&&(0,W.jsxs)(Yo,{children:[(0,W.jsx)(Xo,{children:i(`password`)}),(0,W.jsx)(Zo,{autoFocus:!0,onChange:e=>y(e.target.value),type:`password`,value:v})]}),(0,W.jsxs)(Yo,{children:[(0,W.jsx)(Xo,{children:i(`split_volumes`)}),(0,W.jsx)(Mo,{disabled:!k,onChange:x,options:Uo.map(e=>({...e,label:i(e.label)})),value:k?b:`0`,width:236,zIndex:3700})]}),(0,W.jsxs)(Yo,{children:[(0,W.jsx)(Xo,{children:i(`compression_level`)}),(0,W.jsx)(Mo,{disabled:!w.level,onChange:p,options:Wo.map(e=>({...e,label:i(e.label)})),value:w.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,W.jsxs)(Yo,{$stack:!0,children:[(0,W.jsx)(Xo,{children:i(`destination`)}),(0,W.jsxs)($o,{children:[(0,W.jsx)(es,{title:o,children:o}),(0,W.jsx)(ns,{disabled:S,onClick:()=>void to(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,W.jsxs)(ts,{children:[(0,W.jsx)(ns,{disabled:S,onClick:n,type:`button`,children:i(`cancel`)}),(0,W.jsx)(rs,{disabled:S||!c.trim()||E&&v.length===0,onClick:()=>void ee(),type:`button`,children:i(S?`compressing`:`compress`)})]})]})}),document.body)}var Ko=C.div`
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
`,qo=C.div`
    width: min(490px, 100%);
    padding: 18px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ze}
`,Jo=C.h2`
    margin: 0 0 18px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,Yo=C.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,Xo=C.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,Zo=C.input`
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
`,Qo=C.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,$o=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,es=C.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ts=C.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 20px;
`,ns=C.button`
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
`,rs=C(ns)`
    border-color: rgba(var(--accent-rgb), 0.45);
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--text-primary);
`;function is({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=D(),o=(0,B.useRef)(null);return(0,B.useEffect)(()=>{o.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),r()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[r]),(0,ho.createPortal)((0,W.jsx)(os,{onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,W.jsxs)(ss,{role:`alertdialog`,"aria-modal":`true`,children:[(0,W.jsx)(cs,{children:a(`the_program_is_running`)}),(0,W.jsx)(ls,{children:t}),(0,W.jsx)(us,{children:e.map(e=>(0,W.jsx)(as,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,W.jsxs)(vs,{children:[(0,W.jsx)(ys,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,W.jsx)(ys,{$primary:!0,onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function as({program:e,title:t}){let n=Be(e.path,!1,!0);return(0,W.jsxs)(ds,{title:e.path,children:[(0,W.jsx)(fs,{children:n?(0,W.jsx)(ps,{alt:``,src:n}):(0,W.jsx)(ms,{})}),(0,W.jsxs)(hs,{children:[(0,W.jsx)(gs,{children:e.name}),(0,W.jsx)(_s,{children:t})]})]})}var os=C.div`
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
`,ss=C.div`
    width: min(520px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ze}
`,cs=C.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,ls=C.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,us=C.div`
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
`,ds=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,fs=C.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,ps=C.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,ms=C.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,hs=C.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,gs=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,_s=C.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`,vs=C.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,ys=C.button`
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
`,bs=new Set([`mp4`,`webm`,`mkv`,`mov`,`m4v`,`avi`,`wmv`,`ogv`]),xs=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),Ss=new Set([`png`,`jpg`,`jpeg`,`jfif`,`jpe`,`gif`,`webp`,`bmp`,`avif`,`ico`,`svg`,`apng`]),Cs=new Set([`tif`,`tiff`,`psd`,`psb`,`tga`,`dds`,`hdr`,`exr`,`pcx`,`dib`,`jxl`]),ws=new Set([...Ss,...Cs]),Ts=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig`.split(`.`));function Es({info:e,width:t,onWidth:n,open:r=!0,videoAudio:i,videoAutoplay:a,selectionNote:o,emptyNote:s}){let c=D(),[l,u]=(0,B.useState)(!1),[d,f]=(0,B.useState)(!1),[p,m]=(0,B.useState)(!1),[h,g]=(0,B.useState)(0),[_,v]=(0,B.useState)(0),[y,b]=(0,B.useState)(null),[x,S]=(0,B.useState)(!1),[C,w]=(0,B.useState)(!1),T=(0,B.useRef)(null),E=(0,B.useRef)(null),O=(0,B.useRef)(null),k=(0,B.useRef)(null),[ee,A]=(0,B.useState)(()=>{let e=Xa(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))}),te=r?e?.path??null:null,ne=ke(te),re=e?Ds(e.name):``,ie=!!e&&!e.isDirectory&&bs.has(re),ae=!!e&&!e.isDirectory&&xs.has(re),j=!!e&&!e.isDirectory&&ws.has(re),oe=!!e&&!e.isDirectory&&Ts.has(re),M=!!e&&!e.isDirectory&&re===`pdf`,se=be(ie?ne:null,512,e?.modified??0),ce=j&&Ss.has(re),le=be(j&&!ce?ne:null,1024,e?.modified??0),ue=Me(ce?ne:null,e?.modified??0,re),de=Me(ie||ae?ne:null,e?.modified??0,re),fe=je(M?ne:null,e?.modified??0),pe=Be(!ie&&!ae&&!j&&!oe&&!M?ne:null,e?.isDirectory??!1);if((0,B.useEffect)(()=>{u(!1),f(!1),m(!1),g(0),v(0),w(!1)},[te]),(0,B.useEffect)(()=>{if(!ne||!oe){b(null),S(!1);return}let e=!0;return S(!0),b(null),ge(ne).then(t=>{e&&(b(t),S(!1))},()=>{e&&(b({text:null,truncated:!1,error:c(`could_not_read_this_file`)}),S(!1))}),()=>{e=!1}},[ne,oe]),!e&&!s)return null;let me=e=>{O.current={x:e.clientX,width:E.current?.getBoundingClientRect().width??t},e.currentTarget.setPointerCapture(e.pointerId)},he=e=>{let t=O.current;t&&n(Math.max(220,t.width+t.x-e.clientX))},N=e=>{O.current=null,e.currentTarget.releasePointerCapture(e.pointerId)},_e=e=>{k.current={y:e.clientY,height:ee},e.currentTarget.setPointerCapture(e.pointerId)},P=e=>{let t=k.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);A(n),Za(`yafm.preview.media.height`,n)},ve=e=>{k.current=null,e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,W.jsxs)(ks,{$open:r,children:[r&&(0,W.jsx)(As,{onPointerDown:me,onPointerMove:he,onPointerUp:N,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,W.jsx)(js,{ref:E,style:{width:r?t:0},children:(0,W.jsxs)(Ms,{children:[(0,W.jsx)(ci,{size:56}),(0,W.jsx)(`span`,{children:s})]})})]});let ye=()=>{let e=T.current;e&&(e.paused?e.play().catch(()=>void 0):e.pause())};return(0,W.jsxs)(ks,{$open:r,children:[r&&(0,W.jsx)(As,{onPointerDown:me,onPointerMove:he,onPointerUp:N,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,W.jsxs)(js,{ref:E,style:{width:r?t:0},children:[(0,W.jsx)(Ns,{style:{height:ee},children:ie&&de&&!l?(0,W.jsxs)(Fs,{onPointerEnter:()=>m(!0),onPointerLeave:()=>m(!1),children:[(0,W.jsx)(`video`,{autoPlay:a,controls:!1,muted:!i,onClick:ye,onDurationChange:e=>g(e.currentTarget.duration||0),onError:()=>u(!0),onLoadedMetadata:e=>{g(e.currentTarget.duration||0),v(e.currentTarget.currentTime)},onPause:()=>f(!1),onPlay:()=>f(!0),onTimeUpdate:e=>v(e.currentTarget.currentTime),playsInline:!0,poster:se??void 0,preload:`metadata`,ref:T,src:de}),(0,W.jsx)(Is,{$visible:!d,onClick:ye,title:c(`play`),type:`button`,children:(0,W.jsx)(_a,{size:28})}),(0,W.jsxs)(Ls,{$visible:p,onClick:e=>e.stopPropagation(),children:[(0,W.jsxs)(Rs,{children:[(0,W.jsx)(`span`,{children:Os(_)}),(0,W.jsx)(`span`,{children:Os(h)})]}),(0,W.jsx)(zs,{"aria-label":c(`seek`),max:h||0,min:0,onChange:e=>{let t=T.current;if(!t)return;let n=Number(e.target.value);t.currentTime=n,v(n)},step:.1,type:`range`,value:Math.min(_,h||0)})]})]}):ae&&de?(0,W.jsx)(`audio`,{controls:!0,src:de}):j&&(ue??le)?(0,W.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:ue??le}):M&&fe&&!C?(0,W.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>w(!0),src:fe}):M?(0,W.jsx)(li,{size:64}):oe?(0,W.jsx)(Bs,{children:x||!y?(0,W.jsx)(Hs,{children:c(`loading`)}):y.error?(0,W.jsx)(Hs,{children:y.error}):(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(Vs,{children:y.text}),y.truncated&&(0,W.jsx)(Hs,{children:c(`showing_the_first_256_kb`)})]})}):ie&&se?(0,W.jsx)(`img`,{alt:``,src:se}):pe?(0,W.jsx)(`img`,{alt:``,src:pe}):e.isDirectory?(0,W.jsx)(ci,{size:64}):(0,W.jsx)(li,{size:64})}),(0,W.jsx)(Ps,{onDoubleClick:()=>{A(210),Za(`yafm.preview.media.height`,210)},onPointerDown:_e,onPointerMove:P,onPointerUp:ve,title:c(`drag_to_resize_double_click_to_reset`)}),(0,W.jsxs)(Us,{children:[(0,W.jsx)(Ws,{title:e.path,children:e.name}),o&&(0,W.jsx)(Gs,{children:o}),(0,W.jsx)(Ks,{children:e.fields.map(e=>(0,W.jsxs)(qs,{children:[(0,W.jsx)(Js,{children:e.label}),(0,W.jsx)(Ys,{title:e.value,children:e.time===void 0?e.value:(0,W.jsx)(Va,{value:e.time})})]},e.label))})]})]})]})}function Ds(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}function Os(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var ks=C.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
`,As=C.div`
    width: 7px;
    flex-shrink: 0;
    border-left: 1px solid var(--border-color);
    cursor: col-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,js=C.aside`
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
`,Ms=C.div`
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
`,Ns=C.div`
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
`,Ps=C.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,Fs=C.div`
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
`,Is=C.button`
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
`,Ls=C.div`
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
`,Rs=C.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,zs=C.input`
    width: 100%;
    height: 12px;
    margin: 0;
    accent-color: var(--accent-primary);
    cursor: pointer;
`,Bs=C.div`
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
    overflow: auto;
    padding: 10px 12px;
    background: rgba(var(--bg-rgb), 0.5);
`,Vs=C.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,Hs=C.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,Us=C.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
`,Ws=C.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,Gs=C.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,Ks=C.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,qs=C.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,Js=C.span`
    color: var(--text-muted);
`,Ys=C.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`,Xs=[`quick`,`frequent`,`recent`,`home`,`drives`,`share`,`favorites`],Zs=[...Xs],Qs={quick:`quick_access`,recent:`recent`,frequent:`frequent`,home:`home`,drives:`drives`,share:`shared`,favorites:`favorites`},$s={folder:e=>(0,W.jsx)(ci,{size:e}),home:e=>(0,W.jsx)(si,{size:e}),desktop:e=>(0,W.jsx)(Ji,{size:e}),documents:e=>(0,W.jsx)(Yi,{size:e}),downloads:e=>(0,W.jsx)(Xi,{size:e}),pictures:e=>(0,W.jsx)(Zi,{size:e}),music:e=>(0,W.jsx)(Qi,{size:e}),videos:e=>(0,W.jsx)($i,{size:e}),drive:e=>(0,W.jsx)(ui,{size:e}),image:e=>(0,W.jsx)(Pi,{size:e}),video:e=>(0,W.jsx)(Fi,{size:e}),audio:e=>(0,W.jsx)(Ii,{size:e}),text:e=>(0,W.jsx)(Mi,{size:e}),code:e=>(0,W.jsx)(Ni,{size:e}),clock:e=>(0,W.jsx)(Si,{size:e}),star:e=>(0,W.jsx)(ea,{size:e}),file:e=>(0,W.jsx)(li,{size:e}),archive:e=>(0,W.jsx)(Li,{size:e}),pdf:e=>(0,W.jsx)(Ri,{size:e}),executable:e=>(0,W.jsx)(zi,{size:e}),font:e=>(0,W.jsx)(Bi,{size:e}),database:e=>(0,W.jsx)(Vi,{size:e}),config:e=>(0,W.jsx)(Hi,{size:e}),spreadsheet:e=>(0,W.jsx)(Ui,{size:e}),presentation:e=>(0,W.jsx)(Wi,{size:e}),document:e=>(0,W.jsx)(Gi,{size:e}),app:e=>(0,W.jsx)(ji,{size:e}),gear:e=>(0,W.jsx)(vi,{size:e}),pin:e=>(0,W.jsx)(yi,{size:e}),trash:e=>(0,W.jsx)(Ei,{size:e}),overview:e=>(0,W.jsx)(Ki,{size:e}),book:e=>(0,W.jsx)(ta,{size:e}),briefcase:e=>(0,W.jsx)(na,{size:e}),cloud:e=>(0,W.jsx)(ra,{size:e}),gamepad:e=>(0,W.jsx)(ia,{size:e}),camera:e=>(0,W.jsx)(aa,{size:e}),terminal:e=>(0,W.jsx)(oa,{size:e}),server:e=>(0,W.jsx)(sa,{size:e}),package:e=>(0,W.jsx)(ca,{size:e}),globe:e=>(0,W.jsx)(la,{size:e}),heart:e=>(0,W.jsx)(ua,{size:e}),share:e=>(0,W.jsx)(sa,{size:e}),favorites:e=>(0,W.jsx)(ua,{size:e})};function ec(e){return e.startsWith(`folder:`)?`folder`:e.split(`:`)[0]}function tc(e){let t=e?.overviewPanels,n=e?.overviewHidden??[],r=[...new Set(t??Xs)].filter(e=>!n.includes(e)&&(e.startsWith(`folder:`)||Zs.some(t=>e===t||e.startsWith(`${t}:`)))),i=e?.overviewTitles??{},a=e?.overviewViews??{},o=e?.overviewIcons??{},s=e?.overviewPinned??[`quick`,`frequent`,`recent`,`drives`];return r.map(t=>{let n=ec(t);return{id:t,kind:n,path:n===`folder`?t.slice(7):void 0,places:n===`quick`&&t!==`quick`?e?.panelPlaces?.[t]??[]:void 0,title:i[t]??(n===`folder`?t.slice(7).split(/[\\/]/).filter(Boolean).pop()??t:n===`home`?`home`:`${Qs[n]??n}${nc(t)}`),view:a[t]===`grid`?`grid`:a[t]===`list`?`list`:n===`quick`?`grid`:`list`,icon:o[t],pinned:s.includes(t)}})}function nc(e){let t=e.split(`:`);return t.length>1?` ${t[1]}`:``}function rc({panel:e,size:t=16}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=Re(n);if(r)return(0,W.jsx)(`img`,{alt:``,src:r,style:{width:t,height:t,objectFit:`contain`}});let i=e.icon?$s[e.icon]:void 0;if(i)return(0,W.jsx)(W.Fragment,{children:i(t)});switch(e.kind){case`quick`:return(0,W.jsx)(ci,{size:t});case`recent`:return(0,W.jsx)(Si,{size:t});case`frequent`:return(0,W.jsx)(ea,{size:t});case`drives`:return(0,W.jsx)(ui,{size:t});case`home`:return(0,W.jsx)(si,{size:t});case`share`:return(0,W.jsx)(sa,{size:t});case`favorites`:return(0,W.jsx)(ua,{size:t});default:return(0,W.jsx)(ci,{size:t})}}function ic({place:e,size:t=18}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=Re(n);return r?(0,W.jsx)(`img`,{alt:``,height:t,src:r,style:{objectFit:`contain`},width:t}):e.icon&&$s[e.icon]?(0,W.jsx)(W.Fragment,{children:$s[e.icon](t)}):(0,W.jsx)(ci,{size:t})}var ac=`yafm.colors.saved`,oc=`yafm.colors.history`,sc=24,cc=16,lc=0,uc=new Set;function dc(e){let t=(e??``).trim().replace(/^#/,``).toLowerCase();return!/^[0-9a-f]{3}$/.test(t)&&!/^[0-9a-f]{6}$/.test(t)?null:`#${t.length===3?[...t].map(e=>e+e).join(``):t}`}function fc(e,t){let n=Qa(e),r=new Set,i=[];for(let e of n??[]){let n=dc(e);if(n&&!r.has(n)&&(r.add(n),i.push(n),i.length>=t))break}return i}function pc(){return fc(ac,sc)}function mc(){return fc(oc,cc)}function hc(){lc+=1;for(let e of uc)e()}function gc(e){let t=dc(e);t&&($a(oc,[t,...mc().filter(e=>e!==t)].slice(0,cc)),hc())}function _c(e){let t=dc(e);t&&($a(ac,[t,...pc().filter(e=>e!==t)].slice(0,sc)),hc())}function vc(e){let t=dc(e);t&&($a(ac,pc().filter(e=>e!==t)),hc())}function yc(e){return uc.add(e),()=>{uc.delete(e)}}function bc(){let e=(0,B.useSyncExternalStore)(yc,()=>lc);return(0,B.useMemo)(()=>({saved:pc(),history:mc()}),[e])}function xc(e){let t=dc(e);return t?{r:Number.parseInt(t.slice(1,3),16),g:Number.parseInt(t.slice(3,5),16),b:Number.parseInt(t.slice(5,7),16)}:null}function Sc({r:e,g:t,b:n}){let r=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function Cc({r:e,g:t,b:n}){let r=e/255,i=t/255,a=n/255,o=Math.max(r,i,a),s=o-Math.min(r,i,a),c=0;return s!==0&&(c=o===r?60*((i-a)/s%6):o===i?60*((a-r)/s+2):60*((r-i)/s+4)),c<0&&(c+=360),{h:c,s:o===0?0:s/o,v:o}}function wc({h:e,s:t,v:n}){let r=n*t,i=e/60,a=r*(1-Math.abs(i%2-1)),o=n-r,s=0,c=0,l=0;return i<1?[s,c]=[r,a]:i<2?[s,c]=[a,r]:i<3?[c,l]=[r,a]:i<4?[c,l]=[a,r]:i<5?[s,l]=[a,r]:[s,l]=[r,a],{r:(s+o)*255,g:(c+o)*255,b:(l+o)*255}}function Tc({value:e,onChange:t,disabled:n=!1,title:r,ariaLabel:i,variant:a=`dot`}){let o=D(),s=(0,B.useRef)(null),c=(0,B.useRef)(null),l=(0,B.useRef)(null),u=(0,B.useRef)(!1),d=(0,B.useRef)(!1),[f,p]=(0,B.useState)(!1),[m,h]=(0,B.useState)(null),g=xc(e)??{r:0,g:0,b:0},[_,v]=(0,B.useState)(()=>Cc(g)),[y,b]=(0,B.useState)(e),{saved:x,history:S}=bc(),C=Sc(wc(_)),w=wc(_),[T,E]=(0,B.useState)(()=>({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})),O=(0,B.useRef)(C);O.current=C;let k=(0,B.useCallback)(()=>{p(!1),d.current&&=(gc(O.current),!1)},[]),ee=e=>{v(e);let n=Sc(wc(e));b(n),d.current=!0,t(n)},A=(e,t)=>{E(n=>({...n,[e]:t}));let n=Number(t);t.trim().length===0||!Number.isInteger(n)||n<0||n>255||ee(Cc({...w,[e]:n}))},te=e=>E(t=>({...t,[e]:String(Math.round(w[e]))}));(0,B.useEffect)(()=>{if(f)return;let t=xc(e);t&&(v(Cc(t)),b(e))},[e,f]),(0,B.useEffect)(()=>{E({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})},[C]),(0,B.useLayoutEffect)(()=>{if(!f||!s.current)return;let e=s.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.left,window.innerWidth-236-8)),n=e.bottom+6+322>window.innerHeight?Math.max(8,e.top-328):e.bottom+6;h({top:n,left:t})},[f]),(0,B.useEffect)(()=>{if(!f)return;let e=e=>{let t=e.target;c.current?.contains(t)||s.current?.contains(t)||k()},t=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),k())};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t,!0),window.addEventListener(`blur`,k),window.addEventListener(`resize`,k),document.addEventListener(`scroll`,k,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t,!0),window.removeEventListener(`blur`,k),window.removeEventListener(`resize`,k),document.removeEventListener(`scroll`,k,!0)}},[f,k]);let ne=()=>{if(n)return;if(f){k();return}let t=xc(e);t&&(v(Cc(t)),b(e)),p(!0)},re=e=>{let t=l.current?.getBoundingClientRect();if(!t)return;let n=Math.max(0,Math.min(1,(e.clientX-t.left)/t.width)),r=1-Math.max(0,Math.min(1,(e.clientY-t.top)/t.height));ee({..._,s:n,v:r})},ie=e=>{let n=xc(e);n&&(v(Cc(n)),b(e),O.current=e,d.current=!1,t(e),gc(e),p(!1))},ae=dc(e)??C;return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(Ec,{$variant:a,"aria-label":i??r,disabled:n,onClick:ne,ref:s,title:r,type:`button`,children:(0,W.jsx)(Dc,{$color:ae})}),f&&m&&(0,ho.createPortal)((0,W.jsxs)(Oc,{ref:c,style:{top:m.top,left:m.left},children:[(0,W.jsx)(kc,{$hue:_.h,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),u.current=!0,re(e)},onPointerMove:e=>{u.current&&re(e)},onPointerUp:e=>{u.current=!1,e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},ref:l,children:(0,W.jsx)(Ac,{style:{left:`${_.s*100}%`,top:`${(1-_.v)*100}%`,background:ae}})}),(0,W.jsx)(jc,{"aria-label":o(`color`),max:359,min:0,onChange:e=>ee({..._,h:Number(e.target.value)}),type:`range`,value:Math.round(_.h)}),(0,W.jsxs)(Mc,{children:[(0,W.jsx)(Nc,{"aria-label":o(`hex_color`),maxLength:7,onBlur:()=>b(C),onChange:e=>{let n=e.target.value;b(n);let r=dc(n),i=r?xc(r):null;i&&(v(Cc(i)),d.current=!0,t(r))},spellCheck:!1,value:y}),(0,W.jsx)(Rc,{onClick:()=>_c(C),title:o(`save_color`),type:`button`,children:(0,W.jsx)(mi,{size:11})})]}),(0,W.jsx)(Pc,{children:[`r`,`g`,`b`].map(e=>(0,W.jsxs)(Fc,{children:[(0,W.jsx)(Ic,{children:e.toUpperCase()}),(0,W.jsx)(Lc,{"aria-label":e.toUpperCase(),inputMode:`numeric`,maxLength:3,onBlur:()=>te(e),onChange:t=>A(e,t.target.value),value:T[e]})]},e))}),x.length>0&&(0,W.jsxs)(zc,{children:[(0,W.jsx)(Bc,{children:o(`saved_colors`)}),(0,W.jsx)(Vc,{children:x.map(e=>(0,W.jsxs)(Hc,{children:[(0,W.jsx)(Uc,{$color:e,onClick:()=>ie(e),title:e,type:`button`}),(0,W.jsx)(Wc,{onClick:t=>{t.stopPropagation(),vc(e)},title:o(`remove_saved_color`),type:`button`,children:(0,W.jsx)(Oi,{size:8})})]},e))})]}),S.length>0&&(0,W.jsxs)(zc,{children:[(0,W.jsx)(Bc,{children:o(`color_history`)}),(0,W.jsx)(Vc,{children:S.map(e=>(0,W.jsx)(Uc,{$color:e,onClick:()=>ie(e),title:e,type:`button`},e))})]})]}),document.body)]})}var Ec=C.button`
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
`,Dc=C.span`
    width: 70%;
    height: 70%;
    border-radius: inherit;
    background: ${({$color:e})=>e};
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);
`,Oc=C.div`
    position: fixed;
    z-index: 3600;
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 236px;
    padding: 8px;
    ${go}
    ${ze}
`,kc=C.div`
    position: relative;
    height: 132px;
    border-radius: var(--radius-sm);
    cursor: crosshair;
    touch-action: none;
    background:
        linear-gradient(to top, #000, transparent),
        linear-gradient(to right, #fff, hsl(${({$hue:e})=>e} 100% 50%));
`,Ac=C.span`
    position: absolute;
    width: 12px;
    height: 12px;
    margin: -6px 0 0 -6px;
    border: 2px solid #fff;
    border-radius: 50%;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
    pointer-events: none;
`,jc=C.input`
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
`,Mc=C.div`
    display: flex;
    gap: 5px;
`,Nc=C.input`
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
`,Pc=C.div`
    display: flex;
    gap: 5px;
`,Fc=C.label`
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
`,Ic=C.span`
    color: var(--text-muted);
    font-size: 9px;
`,Lc=C.input`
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
`,Rc=C.button`    display: grid;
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
`,zc=C.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,Bc=C.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,Vc=C.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
`,Hc=C.div`
    position: relative;
`,Uc=C.button`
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
`,Wc=C.button`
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

    ${Hc}:hover & {
        display: grid;
    }

    &:hover {
        color: var(--text-primary);
    }
`,Gc=`#64748b`;function Kc(e){let t=e.replace(`#`,``);if(t.length!==6)return`#f9fafb`;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255>.62?`#0b0f19`:`#f9fafb`}function qc({x:e,y:t,tags:n,allTags:r,colors:i,onChange:a,onClose:o}){let s=D(),[c,l]=(0,B.useState)(``),[u,d]=(0,B.useState)(`#2dd4bf`),f=(0,B.useRef)(null);(0,B.useEffect)(()=>{let e=e=>{e.target?.closest(`[data-tag-menu]`)||o()},t=e=>{e.key===`Escape`&&o()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`blur`,o),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`blur`,o)}},[o]);let p=[...new Set([...r,...n])].sort((e,t)=>e.localeCompare(t)),m=e=>i[e]??`#64748b`,h=e=>{a(n.includes(e)?n.filter(t=>t!==e):[...n,e])},g=(e,t)=>{a(n,{...i,[e]:t})},_=()=>{let e=c.trim();e.length!==0&&(a(n.includes(e)?n:[...n,e],{...i,[e]:u}),l(``))},v=Math.max(8,Math.min(e,window.innerWidth-272)),y=Math.max(8,Math.min(t+8,window.innerHeight-320));return(0,ho.createPortal)((0,W.jsxs)(Jc,{"data-tag-menu":`true`,ref:f,style:{left:v,top:y},children:[(0,W.jsxs)(Yc,{children:[(0,W.jsx)(`span`,{children:s(`tags`)}),(0,W.jsx)(Xc,{onClick:o,title:s(`close`),type:`button`,children:(0,W.jsx)(Oi,{size:11})})]}),(0,W.jsxs)(Zc,{children:[p.length===0&&(0,W.jsx)(el,{children:s(`no_tags_yet`)}),p.map(e=>{let t=m(e),r=n.includes(e);return(0,W.jsxs)(Qc,{children:[(0,W.jsx)(Tc,{ariaLabel:s(`color_of_tag`,{tag:e}),title:s(`change_this_tag_s_color`),value:t,onChange:t=>g(e,t)}),(0,W.jsxs)($c,{$color:t,$ink:Kc(t),$on:r,onClick:()=>h(e),type:`button`,children:[r&&(0,W.jsx)(Di,{size:11}),(0,W.jsx)(`span`,{children:e})]})]},e)})]}),(0,W.jsxs)(tl,{children:[(0,W.jsx)(Tc,{ariaLabel:s(`color_of_the_new_tag`),title:s(`color_of_the_new_tag`),value:u,onChange:d}),(0,W.jsx)(`input`,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_())},placeholder:s(`new_tag`),spellCheck:!1,value:c}),(0,W.jsx)(nl,{onClick:_,type:`button`,children:s(`add`)})]})]}),document.body)}var Jc=C.div`
    position: fixed;
    z-index: 80;
    width: 264px;
    padding: 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${ze}
`,Yc=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 7px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-secondary);
`,Xc=C.button`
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
`,Zc=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    max-height: 200px;
    overflow-y: auto;
`,Qc=C.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,$c=C.button`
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
`,el=C.span`
    font-size: 11px;
    color: var(--text-muted);
`,tl=C.div`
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
`,nl=C.button`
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
`;function rl({path:e,name:t,isDirectory:n,size:r=18}){let i=Be(e,n);return i?(0,W.jsx)(`img`,{alt:``,height:r,src:i,style:{objectFit:`contain`},width:r}):n?(0,W.jsx)(ci,{size:r}):(0,W.jsx)(Ma,{name:ja(t),size:r})}var il=`application/x-yafm-paths`,al=[il,`text/uri-list`];function ol(e){return e?.types.some(e=>al.includes(e.toLowerCase()))??!1}function sl(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(il);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(ll).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var cl=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function ll(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return cl?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function ul(e){return`file:///`+e.replace(/\\/g,`/`).split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`)}function dl(e,t,n=!0){e.dataTransfer.setData(il,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(ul).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function fl({items:t,clipboardItems:n,clipboardMove:r,visible:i,position:a,currentDirectory:o,onPosition:s,onAdd:c,onRemove:l,onClear:u,onClose:d,onCopyToClipboard:f,onTransfer:p}){let m=D(),[h,g]=(0,B.useState)(()=>new Set),[_,v]=(0,B.useState)(!1),y=(0,B.useRef)(null),b=(0,B.useMemo)(()=>t.filter(e=>h.has(e.path)),[t,h]),x=(0,B.useMemo)(()=>n.filter(e=>h.has(e.path)),[n,h]),S=(0,B.useRef)(null);if((0,B.useEffect)(()=>{if(!i)return;let e=(e,t)=>{let n=S.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&ol(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=sl(t);n.length!==0&&(t.preventDefault(),c(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[i,c]),!i)return null;let C=new Set([...t,...n].map(e=>e.path)),w=C.size>0&&[...C].every(e=>h.has(e)),T=C.size,E=e=>{g(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},O=()=>{g(w?new Set:C)},k=e=>{y.current={x:e.clientX,y:e.clientY,left:a.x,top:a.y},e.currentTarget.setPointerCapture(e.pointerId),v(!0)},ee=e=>{let t=y.current;t&&s({x:Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),y:Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y))})},A=e=>{y.current&&(y.current=null,v(!1),e.currentTarget.releasePointerCapture(e.pointerId))},te=()=>{let e=b.map(e=>e.path);e.length!==0&&(l(e),g(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},ne=()=>{let e=b.map(e=>e.path);e.length!==0&&f(e)},re=()=>{let e=new Map;for(let t of b)e.set(t.path,!0);for(let t of x)e.has(t.path)||e.set(t.path,r);let t=[...e].filter(([,e])=>e).map(([e])=>e),n=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&p(t,o,!0),n.length>0&&p(n,o,!1),g(new Set)},ie=(t,n)=>{let r=h.has(t.path);return(0,W.jsxs)(wl,{$checked:r,draggable:!0,onClick:()=>E(t.path),onDragStart:e=>{dl(e,r&&h.size>0?[...new Set([...b,...x].map(e=>e.path))]:[t.path],n)},title:t.path,children:[(0,W.jsx)(Tl,{$checked:r,onClick:e=>{e.stopPropagation(),E(t.path)},type:`button`,children:r&&(0,W.jsx)(Di,{size:8})}),(0,W.jsx)(rl,{isDirectory:t.isDirectory,name:t.name,path:t.path,size:16}),(0,W.jsxs)(El,{children:[(0,W.jsx)(Dl,{children:t.name}),(0,W.jsx)(Ol,{children:e(t.path)})]})]},`${n?`tray`:`clipboard`}:${t.path}`)},ae=e=>{ol(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,W.jsxs)(pl,{$dragging:_,"data-tray":`true`,ref:S,style:{left:a.x,top:a.y},onDragEnter:ae,onDragOver:ae,onDrop:e=>{let{paths:t}=sl(e);t.length>0&&(e.preventDefault(),c(t))},children:[(0,W.jsxs)(ml,{onPointerDown:k,onPointerMove:ee,onPointerUp:A,children:[(0,W.jsxs)(hl,{children:[(0,W.jsx)(ca,{size:12}),m(`tray`),(0,W.jsx)(gl,{children:T})]}),(0,W.jsxs)(_l,{onPointerDown:e=>e.stopPropagation(),children:[(0,W.jsx)(vl,{onClick:O,title:m(w?`select_none`:`select_all`),type:`button`,children:m(w?`none`:`all`)}),(0,W.jsx)(vl,{onClick:u,title:m(`remove_everything_from_the_tray`),type:`button`,children:m(`clear`)}),(0,W.jsx)(yl,{onClick:d,title:m(`hide_the_tray`),type:`button`,children:(0,W.jsx)(Oi,{size:10})})]})]}),(0,W.jsxs)(bl,{children:[(0,W.jsxs)(Sl,{children:[m(`in_this_app`),(0,W.jsx)(gl,{children:t.length})]}),t.length===0&&(0,W.jsx)(xl,{children:m(`drag_files_or_folders_here`)}),t.map(e=>ie(e,!0)),n.length>0&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(Sl,{$clipboard:!0,children:[m(`clipboard`),(0,W.jsx)(gl,{children:n.length}),r&&(0,W.jsx)(Cl,{children:m(`cut`)})]}),n.map(e=>ie(e,r))]})]}),(0,W.jsxs)(kl,{children:[(0,W.jsx)(Al,{$plain:!0,disabled:b.length===0,onClick:ne,title:m(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:m(`to_clipboard`)}),(0,W.jsx)(Al,{disabled:h.size===0||!o,onClick:re,type:`button`,children:m(`move_here`)}),(0,W.jsx)(Al,{$danger:!0,disabled:b.length===0,onClick:te,type:`button`,children:m(`remove`)})]})]})}var pl=C.div`
    position: fixed;
    z-index: 55;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${go}
    ${ze}
    overflow: hidden;
    user-select: none;
    cursor: ${({$dragging:e})=>e?`grabbing`:`default`};
    transition: box-shadow 160ms ease;
`,ml=C.div`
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
`,hl=C.span`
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
`,gl=C.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 400;
`,_l=C.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,vl=C.button`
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
`,yl=C.button`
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
`,bl=C.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,xl=C.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Sl=C.div`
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
`,Cl=C.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,wl=C.div`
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
`,Tl=C.button`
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
`,El=C.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,Dl=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ol=C.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,kl=C.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,Al=C.button`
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
`,jl={shares:[],webRunning:!1,webPort:0,urls:[],preferredUrl:null,deviceId:``,deviceName:``,fingerprint:``};async function Ml(){return T.available?await T.request(`share.list`):jl}async function Nl(e,t){return T.available?await T.request(`share.add`,{path:e,mode:t}):jl}async function Pl(e){return T.available?await T.request(`share.remove`,{id:e}):jl}async function Fl(e,t){return T.available?await T.request(`share.mode`,{id:e,mode:t}):jl}async function Il(){return T.available?(await T.request(`share.peers`)).peers??[]:[]}async function Ll(){return T.available?(await T.request(`share.peers.refresh`)).peers??[]:[]}async function Rl(e,t){T.available&&await T.request(`share.pair.start`,{host:e,port:t})}async function zl(e,t){T.available&&await T.request(`share.pair.respond`,{requestId:e,accept:t})}async function Bl(e,t){T.available&&await T.request(`share.port`,{mode:t,port:e})}var Vl=`yafm://share/`;function Hl(e){return e.toLowerCase().startsWith(Vl)}function Ul(e){if(!Hl(e))return null;let[t,n,...r]=e.slice(13).split(`/`);return!t||!n?null:{deviceId:decodeURIComponent(t),shareId:decodeURIComponent(n),path:r.map(decodeURIComponent).join(`/`)}}function Wl(e,t,n=``){let r=`${Vl}${encodeURIComponent(e)}/${encodeURIComponent(t)}`,i=n.split(`/`).filter(Boolean).map(encodeURIComponent).join(`/`);return i.length>0?`${r}/${i}`:r}async function Gl(e,t=0){let n=Ul(e);if(!n||!T.available)throw Error(`This shared folder is only available in the desktop app.`);let r=await T.request(`share.browse`,{deviceId:n.deviceId,shareId:n.shareId,path:n.path,since:t});return{path:Wl(n.deviceId,n.shareId,r.path??n.path),parent:r.parent===null||r.parent===void 0?null:Wl(n.deviceId,n.shareId,r.parent),total:r.entries?.length??0,signature:r.signature??0,unchanged:r.unchanged??!1,entries:r.entries??[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}}}async function Kl(e){let t=Ul(e);if(!t||!T.available)throw Error(`This shared file is only available in the desktop app.`);let n=await T.request(`share.download`,{deviceId:t.deviceId,shareId:t.shareId,path:t.path});if(!n.localPath)throw Error(n.error??`The file could not be downloaded.`);return n.localPath}async function ql(e){await N(await Kl(e))}async function Jl(){return T.available?await T.request(`share.certificate`):null}async function Yl(e,t){return await T.request(`share.certificate.import`,{path:e,password:t})}async function Xl(){return await T.request(`share.certificate.reset`)}async function Zl(){return T.available?(await T.request(`share.devices.clear`)).devices??[]:[]}async function Ql(){return T.available?(await T.request(`share.devices.list`)).devices??[]:[]}async function $l(e,t,n){return T.available?(await T.request(`share.devices.set`,{id:e,state:t,permanent:n})).devices??[]:[]}async function eu(e){return T.available?(await T.request(`share.devices.remove`,{id:e})).devices??[]:[]}async function tu(){return T.available?(await T.request(`share.access.status`)).hasPassword:!1}async function nu(e){return T.available?(await T.request(`share.access.password`,{password:e})).hasPassword:!1}var ru=new Map,iu=new Set,au=0;function ou(){au+=1;for(let e of iu)e()}function su(e,t){t?ru.set(e,t):ru.delete(e),ou()}function cu(e){return ru.has(e)}function lu(e,t,n){ru.get(e)?.(t,n)}function uu(e){return iu.add(e),()=>iu.delete(e)}function du(){return au}function fu(e){return(0,B.useSyncExternalStore)(uu,du,du),{available:cu(e),open:(t,n)=>lu(e,t,n)}}function pu(e){return[...ru.keys()].filter(t=>t===e||t.startsWith(`${e}:`))}function mu(e){return(0,B.useSyncExternalStore)(uu,du,du),{available:pu(e).length>0,open:(t,n)=>{let r=pu(e).at(-1);r&&lu(r,t,n)}}}var hu=60,gu=[{id:`type`,label:`type`,width:150},{id:`size`,label:`size`,width:100},{id:`modified`,label:`modified`,width:150},{id:`created`,label:`created`,width:150},{id:`items`,label:`items`,width:70},{id:`linkCount`,label:`links`,width:70},{id:`linkStatus`,label:`link`,width:90},{id:`tags`,label:`tags`,width:150}],_u=new Set,vu=`yafm.columnWidths`,yu=`yafm.reset-column-widths`,bu=64,xu=720,Su=160,Cu=190,wu=120;function Tu({listing:e,loading:t,error:r,find:i=Tn,view:a,showImages:o,imageStripHeight:s=Cu,onImageStripHeight:c,onSort:l,onSetTags:u,onOpen:f,onOpenFile:p,onSelectEntry:m,onOpenExternally:g,showCheckboxes:_=!0,openOnSingleClick:y=!1,shortcuts:x=dn(),enableShortcuts:S=!0,refreshToken:C=0,onRefresh:w,onRename:T,onClipboardChanged:E,cutPaths:O=_u,onTransfer:k,onAddToTray:ee,platform:A,onAddFavorite:te,onRemoveFavorite:ne,favoritePaths:re,onExtractArchive:ie,onOpenAsArchive:ae,onAddToStartMenu:j,onPaste:oe,confirmDelete:M=!1,previewVideoAudio:se=!1,previewVideoAutoplay:ce=!1,showDetails:le=!0,onPreviewInfo:ue,onActivate:de,groupOf:fe,onGridScroll:pe,gridFooter:me,allowBackgroundMenu:he=!0,readOnly:N=!1,onSelectionChange:ge,onSelectionCountChange:_e,selectionMenuRequest:P,selectionMenuId:ve,singleSelect:ye=!1,pendingRename:F=null,pendingRenameToken:be=0,selectMatchesToken:xe=0,onLoadMore:Se,onLoadRest:Ce,onEnsureComplete:we,selectAllToken:Te=0}){let I=D(),Ee=Vn(),De=(0,B.useRef)(null),ke=(0,B.useRef)(null),Ae=(0,B.useRef)(null),je=(0,B.useRef)(null),Me=(0,B.useRef)(0),Ne=(0,B.useRef)(null),[Pe,Fe]=(0,B.useState)({top:0,height:640}),Ie=(0,B.useRef)(null),Le=(0,B.useRef)(null),Re=(0,B.useRef)(!1),L=(0,B.useRef)(!1),ze=(0,B.useRef)(null),Be=(0,B.useRef)(null),[Ve,He]=(0,B.useState)(null),[Ue,We]=(0,B.useState)(s),[Ge,qe]=(0,B.useState)(()=>new Set),[Je,Ye]=(0,B.useState)(()=>Qa(vu)??{}),Xe=(0,B.useRef)(Ge),Ze=(0,B.useRef)([]);Xe.current=Ge,(0,B.useEffect)(()=>ge?.([...Ge]),[Ge,ge]),(0,B.useEffect)(()=>_e?.(Ge.size),[Ge,_e]),(0,B.useEffect)(()=>{let e=P;if(!e||e.token===et.current)return;et.current=e.token;let t=[...Xe.current];t.length!==0&&($e({x:e.x,y:e.y,paths:t,background:!1}),gt().then(_t,()=>_t(!1)))},[P]);let[Qe,$e]=(0,B.useState)(null),et=(0,B.useRef)(0),[tt,nt]=(0,B.useState)(null),[it,at]=(0,B.useState)(null),[ot,st]=(0,B.useState)(null),ct=(0,B.useRef)(ot);ct.current=ot;let lt=(0,B.useRef)(0),ut=(0,B.useRef)(de);ut.current=de;let[dt,pt]=(0,B.useState)(()=>{let e=Xa(`yafm.preview.width`,320);return e>=220?e:320}),mt=(0,B.useCallback)(e=>{pt(e),Za(`yafm.preview.width`,e)},[]),[ht,_t]=(0,B.useState)(!1),vt=(0,B.useCallback)((e,t)=>{let n=[...Xe.current];n.length!==0&&($e({x:e,y:t,paths:n,background:!1}),gt().then(_t,()=>_t(!1)))},[]);(0,B.useEffect)(()=>{if(ve)return su(ve,Ge.size>0?vt:null),()=>su(ve,null)},[ve,Ge,vt]),(0,B.useEffect)(()=>{qe(new Set),st(null),$e(null),Le.current=null},[e?.path]),(0,B.useEffect)(()=>{We(s)},[s]),(0,B.useEffect)(()=>{qe(new Set),st(null),Le.current=null},[C]);let R=e=>{Ie.current={y:e.clientY,height:Ue},e.currentTarget.setPointerCapture(e.pointerId)},xt=e=>{let t=Ie.current;if(!t)return;let n=Math.max(wu,Math.round(window.innerHeight*.7));We(Math.min(n,Math.max(wu,t.height+t.y-e.clientY)))},St=e=>{Ie.current&&(Ie.current=null,e.currentTarget.releasePointerCapture(e.pointerId),c?.(Ue))},Ct=()=>{We(Cu),c?.(Cu)},Dt=i.query.length>0,kt=(0,B.useMemo)(()=>gu.filter(e=>a.columns?.includes(e.id)),[a.columns]),At=a.columns?.includes(`linkTarget`)??!1,jt=(0,B.useCallback)(e=>Math.min(xu,Math.max(bu,Je[e.id]??e.width)),[Je]),Mt=(0,B.useMemo)(()=>`minmax(160px, 1fr) ${kt.map(e=>`${jt(e)}px`).join(` `)}`.trim(),[kt,jt]),Nt=(0,B.useRef)(null),Ft=(0,B.useRef)(null),It=()=>Math.floor(Ft.current?.getBoundingClientRect().width??Su),Lt=e=>{let t=kt[0];t&&(e.preventDefault(),e.stopPropagation(),Nt.current={left:{id:t.id,start:jt(t)},startX:e.clientX,nameStart:It()})},Rt=(e,t)=>{let n=kt[t],r=kt[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),Nt.current={left:{id:n.id,start:jt(n)},right:{id:r.id,start:jt(r)},startX:e.clientX,nameStart:0})},zt=e=>Ye(t=>{let n={...t};return delete n[e],$a(vu,n),n});(0,B.useEffect)(()=>{let e=e=>{let t=Nt.current;if(!t)return;let n=e.clientX-t.startX;Ye(e=>{if(!t.right){let r=Math.max(0,t.nameStart-Su),i=Math.min(Math.min(xu,t.left.start+r),Math.max(bu,t.left.start-n));return e[t.left.id]===i?e:{...e,[t.left.id]:i}}let r=t.left.start+t.right.start,i=Math.min(xu,Math.max(bu,t.left.start+n)),a=Math.min(Math.min(xu,r-bu),Math.max(Math.max(bu,r-xu),i));return{...e,[t.left.id]:a,[t.right.id]:r-a}})},t=()=>{Nt.current&&(Nt.current=null,Ye(e=>($a(vu,e),e)))};return window.addEventListener(`pointermove`,e),window.addEventListener(`pointerup`,t),window.addEventListener(`pointercancel`,t),()=>{window.removeEventListener(`pointermove`,e),window.removeEventListener(`pointerup`,t),window.removeEventListener(`pointercancel`,t)}},[]),(0,B.useEffect)(()=>{let e=()=>Ye(()=>($a(vu,{}),{}));return window.addEventListener(yu,e),()=>window.removeEventListener(yu,e)},[]);let Bt=(0,B.useMemo)(()=>({query:i?.query??``,matchCase:i?.matchCase??!1,regex:i?.regex??!1}),[i?.query,i?.matchCase,i?.regex]),Vt=i?.mode??`dim`,Ht=(0,B.useDeferredValue)(Bt),Ut=(0,B.useRef)(null),V=(0,B.useMemo)(()=>{if(!e)return[];let t=e.git?new Map(Object.entries(e.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,n=e.repositories?new Set(e.repositories):null,r=[e.path,e.signature,e.ordered??!1,e.tags,e.git,e.repositories,a.sort===`size`||a.sort===`items`?e.folderSizes:null,a.sort===`size`||a.sort===`items`?e.counts:null,Dt,Ht,Vt,Ee,a.sort,a.sortDescending,I,O],i=r=>{let i=r.isDirectory?Hn(Ee,r.fullPath):void 0,a=i?.name||r.name;return{entry:r,place:i,label:a,ranges:Dt?En(a,Ht):null,tags:e.tags[r.name]??[],git:t?.get(r.name.toLowerCase())??null,repository:r.isDirectory&&(n?.has(r.name)??!1),cut:O.has(r.fullPath)}},o=Ut.current,s=o!==null&&r.length===o.shape.length&&r.every((e,t)=>e===o.shape[t]),c=o!==null&&s&&o.entries.length<=e.entries.length&&(o.entries.length===0||o.entries[0]===e.entries[0]&&o.entries[o.entries.length-1]===e.entries[o.entries.length-1]),l=e.ordered&&(a.sort===`modified`||a.sort===`created`),u=Au(a,e,I),d;if(c&&o!==null){let t=[];for(let n=o.entries.length;n<e.entries.length;n++){let r=i(e.entries[n]);Dt&&Vt!==`dim`&&r.ranges===null||t.push(r)}d=l?t.length===0?o.rows:[...o.rows,...t]:t.length>4e3?ju([...o.rows,...t],a,e,I):Mu(o.rows,t,u)}else{let t=e.entries.map(i).filter(e=>!Dt||Vt===`dim`||e.ranges!==null);d=l?t:ju(t,a,e,I)}return Ut.current={shape:r,entries:e.entries,rows:d},d},[e?.entries,e?.tags,e?.path,e?.signature,e?.ordered,e?.git,a.sort===`size`||a.sort===`items`?e?.folderSizes:null,a.sort===`size`||a.sort===`items`?e?.counts:null,Dt,Ht,Vt,Ee,a.sort,a.sortDescending,I,O]);Ze.current=V,(0,B.useEffect)(()=>{Te!==0&&qe(new Set(Ze.current.map(e=>e.entry.fullPath)))},[Te]),(0,B.useEffect)(()=>{xe!==0&&qe(new Set(Ze.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[xe]);let Wt=Math.max(40,a.iconSize+20),Gt=(Se!==void 0||Ce!==void 0)&&!Dt?Math.max(V.length,e?.total??0):V.length,Kt=Math.min(Math.max(0,Math.floor(Pe.top/Wt)-4),Gt),qt=Math.min(Gt,Kt+Math.ceil(Pe.height/Wt)+10),Jt=Math.min(qt,V.length),Yt=(0,B.useMemo)(()=>V.slice(Math.min(Kt,V.length),Jt),[V,Kt,Jt]),Xt=Math.max(0,qt-Math.max(Kt,V.length));(0,B.useEffect)(()=>{V.length===0||Gt<=V.length||(Kt>=V.length?Ce?Ce():Se?.():qt>=V.length&&Se?.())},[Se,Ce,V.length,Gt,Kt,qt]),(0,B.useEffect)(()=>{let e=je.current;if(!e||a.mode!==`list`)return;e.scrollTop=0,Fe({top:0,height:e.clientHeight});let t=()=>Fe(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[a.mode]),(0,B.useEffect)(()=>{Fe(e=>({...e,top:0})),je.current&&(je.current.scrollTop=0)},[e?.path]),(0,B.useEffect)(()=>{if(i.currentPath){if(a.mode===`list`){let e=V.findIndex(e=>e.entry.fullPath===i.currentPath),t=je.current;if(e<0||!t)return;let n=e*Wt;(n<t.scrollTop||n+Wt>t.scrollTop+t.clientHeight)&&(t.scrollTop=Math.max(0,n-t.clientHeight/2))}else De.current?.scrollIntoView({block:`nearest`})}},[i.currentPath,a.mode,V,Wt]);let[Zt,Qt]=(0,B.useState)({section:0,line:0}),[$t,en]=(0,B.useState)({columns:0,header:44,gap:10,margin:22}),tn=(0,B.useRef)(null),nn=a.mode===`grid`,rn=(0,B.useMemo)(()=>{if(!nn)return[];if(!fe)return Fu(V,Pu);let e=[];for(let t of V){let n=fe(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,rows:[t]}):r.rows.push(t)}return e},[V,nn,fe]);(0,B.useLayoutEffect)(()=>{let e=ze.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:$t.margin;en(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,an]=(0,B.useState)(0);(0,B.useEffect)(()=>{let e=ze.current;if(!e||a.mode!==`grid`)return;let t=new ResizeObserver(()=>an(e=>e+1));return t.observe(e),()=>t.disconnect()},[a.mode]);let on=(0,B.useMemo)(()=>{let e=a.gridSize,t=Math.max(1,$t.columns),{header:n,gap:r,margin:i}=$t,o=0;return{items:rn.map((a,s)=>{let c=Math.ceil(a.rows.length/t),l=c===0?0:c*e+(c-1)*r,u={section:a,start:o,height:n+l};return o=u.start+u.height+(s===rn.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:o}},[rn,$t,a.gridSize]),sn=(0,B.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=on;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(Zt.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.rows.length/t)),u=Math.min(Math.max(Zt.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.rows.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,rows:c.section.rows.slice(l,l+d),total:c.section.rows.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[on,Zt]),cn=(0,B.useRef)(null);(0,B.useLayoutEffect)(()=>{let e=ze.current,t=tn.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=Ju(on,Math.max(0,r-e.clientHeight/2));Qt(e=>e.section===i.section&&e.line===i.line?e:i)},[on.columns,on.tile,on.header,on.gap,on.margin]),(0,B.useLayoutEffect)(()=>{let e=cn.current,t=ze.current,n=tn.current;if(cn.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTop=Math.max(0,r+e.top-t.clientHeight/3)},[Zt]);let ln=(0,B.useRef)(0),un=(0,B.useCallback)(e=>{ln.current===0&&(ln.current=requestAnimationFrame(()=>{ln.current=0;let t=tn.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=sn;if(r<a-2||r+i*1.5>a+o){let e=Ju(on,Math.max(0,r-i));Qt(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&Se?.()}))},[on,sn,Se]);(0,B.useEffect)(()=>()=>{Me.current!==0&&cancelAnimationFrame(Me.current),ln.current!==0&&cancelAnimationFrame(ln.current)},[]);let fn=(0,B.useCallback)(e=>{for(let t=0;t<on.items.length;t++){let r=on.items[t].section.rows.findIndex(t=>n(t.entry.fullPath,e));if(r<0)continue;let i=Math.floor(r/on.columns),a=on.items[t].start+(i>0?on.header+i*(on.tile+on.gap):0);return cn.current={top:a},Qt({section:t,line:i}),!0}return!1},[on]);(0,B.useEffect)(()=>{let e=ke.current;if(!e||e.length===0)return;let t=e.filter(e=>V.some(t=>n(t.entry.fullPath,e)));if(t.length===0)return;ke.current=null;let r=t[0],i=V.findIndex(e=>n(e.entry.fullPath,r));qe(new Set(t)),Le.current=r,a.mode===`list`&&je.current&&i>=0?je.current.scrollTop=Math.max(0,i*Wt-je.current.clientHeight/2):fn(r)},[V,Wt,a.mode,fn]),(0,B.useEffect)(()=>{cn.current=null,Qt({section:0,line:0}),ze.current&&(ze.current.scrollTop=0)},[e?.path]),(0,B.useEffect)(()=>{Zt.section<rn.length||(cn.current=null,Qt({section:0,line:0}),ze.current&&(ze.current.scrollTop=0))},[rn.length,Zt.section]),(0,B.useEffect)(()=>{i.currentPath&&a.mode===`grid`&&fn(i.currentPath)},[i.currentPath,fn,a.mode]);let pn=(0,B.useMemo)(()=>o?V.filter(e=>!e.entry.isDirectory&&Ln(e.entry.name)):[],[V,o]),mn=pn.length,hn=(0,B.useMemo)(()=>pn.slice(0,hu),[pn]),gn=(0,B.useMemo)(()=>o?Fu(hn,Nu):[],[hn,o]),_n=(0,B.useMemo)(()=>gn.flatMap(e=>e.rows.map(e=>e.entry.fullPath)),[gn]),vn=_n.filter(e=>Ge.has(e)).length,xn=_n.length>0&&vn===_n.length,U=vn>0&&!xn,Sn=(0,B.useMemo)(()=>V.map(e=>e.entry.fullPath),[V]),wn=(0,B.useMemo)(()=>nn?rn.flatMap(e=>e.rows.map(e=>e.entry.fullPath)):Sn,[Sn,nn,rn]),Dn=V.length>0&&Ge.size>=V.length,On=Ge.size>0&&!Dn,kn=()=>{ye||(Dn?In():qe(new Set(Sn)))},An=(0,B.useCallback)((e,t)=>{ye||e.length===0||(qe(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(Le.current=e[0]??null))},[ye]),jn=e?.path??``,Mn=(0,B.useCallback)((e,t)=>{if(ye){Le.current=t,qe(new Set([t]));return}let n=e.ctrlKey||e.metaKey;qe(r=>{if(e.shiftKey&&Le.current!==null){let e=Sn.indexOf(Le.current),i=Sn.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(Sn[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),Le.current=t,e}return Le.current=t,new Set([t])})},[Sn,ye]),Nn=(0,B.useCallback)((e,t)=>{L.current=!1,Mn(e,t)},[Mn]),Pn=(0,B.useCallback)((e,t)=>{L.current=!0,Mn(e,t)},[Mn]),Fn=(0,B.useCallback)(e=>{ye?(Le.current=e,qe(new Set([e]))):(Le.current=e,qe(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[ye]),In=(0,B.useCallback)(()=>{Le.current=null,L.current=!1,qe(new Set)},[]);(0,B.useEffect)(()=>{if(be===0||!F||lt.current===be||!e?.entries.some(e=>e.fullPath===F))return;lt.current=be,Le.current=F,qe(new Set([F])),st({path:F,value:v(F)});let t=V.findIndex(e=>e.entry.fullPath===F),n=je.current;if(!(t<0||!n)){if(a.mode===`list`){let e=t*Wt;n.scrollTop=Math.max(0,e-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(F)}"]`)?.scrollIntoView({block:`nearest`})})}},[je,e,F,be,Wt,V,a.mode]),(0,B.useEffect)(()=>{if(!ot)return;let e=V.findIndex(e=>e.entry.fullPath===ot.path),t=je.current;if(!(e<0||!t)){if(a.mode===`list`){let n=e*Wt;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(ot.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[je,ot,Wt,V,a.mode]);let Rn=(0,B.useCallback)(()=>$e(null),[]),zn=(0,B.useCallback)((e,t)=>{e.isDirectory?f(e.fullPath,yn(t)):p?.(e.fullPath,yn(t))},[f,p]),Bn=(0,B.useCallback)((e,t,n)=>{He({entry:e,x:t,y:n})},[]),Un=(0,B.useRef)(null),Wn=(0,B.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path;dl(e,Ge.has(n)?[...Ge]:[n])},[Ge]),Gn=(0,B.useCallback)(e=>{if(!ol(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);Un.current=t?.dataset.directory===`true`?t.dataset.path??jn:jn,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[jn]),Kn=(0,B.useCallback)(e=>{if(N)return;let{paths:t,move:n}=sl(e),r=Un.current??jn;Un.current=null,t.length!==0&&k&&(e.preventDefault(),k(t,r,!e.ctrlKey&&n))},[jn,k,N]),qn=(0,B.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),N||!t&&!he)return;let n=Xe.current;t&&!n.has(t)&&qe(new Set([t])),t&&(Le.current=t);let r=t?n.has(t)?[...n]:[t]:[];$e({x:e.clientX,y:e.clientY,paths:r,background:!t}),gt().then(_t,()=>_t(!1))},[he,jn]),Jn=(0,B.useCallback)(()=>w?.(),[w]),Yn=(e,t)=>{Le.current=e,qe(new Set([e])),t&&st({path:e,value:v(e)}),Jn()},Xn=tt&&(0,W.jsx)(Go,{initialDirectory:jn,initialName:tt.name,onCancel:()=>nt(null),onCompress:async e=>{let t=await Tt(tt.paths,e);return!t.ok||!t.path?(Oe(t.error??I(`could_not_create_the_archive`)),!1):(Yn(t.path,!1),!0)}}),Zn=async(e,t=!1)=>{let n=e,r=t;if(e.some(Hl)){let t=[];for(let n of e)if(!Hl(n))t.push(n);else{if(Ze.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){Oe(I(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await Kl(n))}catch(e){Oe(e instanceof Error?e.message:I(`the_file_could_not_be_copied`));return}}n=t,r=!1}await Ot(n,r)&&(_t(!0),E?.())},Qn=async e=>{if(!e)return;let t=await Pt(e);t.cancelled||(t.ok?(ke.current=t.created,Jn(),oe?.()):Oe(I(`nothing_on_the_clipboard_could_be_pasted_here`)))},$n=async(e,t=!1)=>{if(!jn)return;let n=e===null?await bt(jn,t):await wt(jn,e);!n.ok||n.path===null?Oe(n.error??I(`could_not_create_the_item`)):(Le.current=n.path,qe(new Set([n.path])),st({path:n.path,value:v(n.path)}),Jn())},er=e=>{qe(new Set([e.fullPath])),Le.current=e.fullPath,st({path:e.fullPath,value:e.name})},tr=(0,B.useCallback)(e=>st(t=>t&&{...t,value:e}),[]),nr=(0,B.useCallback)(()=>st(null),[]),rr=(0,B.useCallback)(async()=>{let e=ct.current;if(st(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=Ze.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name)return;let r=await z(e.path,t);r.ok?(In(),r.path&&T?.(e.path,r.path),Jn(),window.setTimeout(()=>Jn(),250)):Oe(r.error??I(`could_not_rename_the_entry`))},[In,T,Jn,I]),ir=async(e,t=!1)=>{if((t||M)&&!await ar(e,t))return;let n=t,r=await Et(e,n);if(!r.ok&&r.needsPermanent){if(!await ar(e,!0))return;n=!0,r=await Et(e,!0)}if(!r.ok&&r.needsRunningConfirm){if(!await or(e,n,r.running??[],!1))return;r=await Et(e,n,!0)}if(!r.ok&&!r.needsRunningConfirm&&(r.running?.length??0)>0)await or(e,n,r.running??[],!0);else if(r.ok)In(),Jn();else{if(r.cancelled)return;Oe(r.error??I(n?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},ar=(0,B.useCallback)((e,t)=>new Promise(n=>at({paths:e,permanent:t,resolve:n})),[]),or=(0,B.useCallback)((e,t,n,r)=>new Promise(i=>at({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),sr=(0,B.useCallback)(e=>{at(t=>(t?.resolve(e),null))},[]),cr=(0,B.useCallback)(()=>L.current&&Be.current!==null,[]),lr=(0,B.useCallback)(()=>cr()?_n:wn,[cr,_n,wn]),ur=(0,B.useCallback)(e=>{let t=cr(),n=t?Be.current:a.mode===`grid`?ze.current:je.current;if(!n||!t&&a.mode===`list`&&(e===`left`||e===`right`))return;let r=lr();if(r.length===0)return;let i=Le.current&&r.includes(Le.current)?Le.current:Ge.size===1?[...Ge][0]:null,o=[...n.querySelectorAll(`[data-path]`)],s=i?o.find(e=>e.dataset.path===i):void 0,c=i?r.indexOf(i):-1,l=e===`left`?-1:1,u;u=s?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:Du(o,s.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):o[0]?.dataset.path??r[0],u&&(qe(new Set([u])),Le.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[lr,Ge,cr,a.mode]);(0,B.useEffect)(()=>{if(!S||Qe)return;let e=e=>{if(Cn(e.target))return;ut.current?.();let t=bn(e),n=[...Ge],r=n.length===1?V.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),ur(t.slice(5));else if(t===`home`||t===`end`){let n=lr();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];qe(new Set([r])),Le.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else H(x,`copy`,t)&&i(()=>{n.length>0&&Zn(n)}),!N&&H(x,`duplicate`,t)&&i(()=>{n.length!==0&&jn&&rt(n,jn,!1).then(e=>{e.ok&&(e.created.length>0&&qe(new Set(e.created)),Jn())})}),H(x,`cut`,t)&&i(()=>{n.length>0&&Zn(n,!0)}),!N&&H(x,`paste`,t)&&i(()=>void Qn(jn)),!N&&H(x,`delete`,t)&&i(()=>{n.length>0&&ir(n)}),!N&&H(x,`deletePermanently`,t)&&i(()=>{n.length>0&&ir(n,!0)}),H(x,`selectAll`,t)&&i(()=>{let e=Re.current&&o&&hn.length>0?hn.map(e=>e.entry.fullPath):Sn;qe(new Set(e)),we?.(),Le.current=e[0]??null}),H(x,`invertSelection`,t)&&i(()=>{qe(new Set(Sn.filter(e=>!Ge.has(e)))),Le.current=Sn[0]??null}),!N&&H(x,`rename`,t)&&r&&i(()=>void er(r)),H(x,`open`,t)&&r&&i(()=>{r.isDirectory?f(r.fullPath):p?.(r.fullPath)}),!N&&H(x,`newFolder`,t)&&i(()=>void $n(null)),!N&&H(x,`terminal`,t)&&i(()=>void yt(jn)),!N&&H(x,`properties`,t)&&i(()=>void ft(n.length>0?n:jn?[jn]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[Sn,Zn,$n,jn,S,Qe,f,p,lr,Qn,N,ir,er,V,Ge,x,ur]);let G=it?.running?(0,W.jsx)(is,{confirmLabel:it.permanent?I(`delete`):I(`move`),message:it.blocked?I(`programs_are_using_target_close_them_and_try_again`,{programs:Xu(it.programs),target:it.paths.length===1?I(`this_item`):I(`count_items`,{count:it.paths.length})}):I(`programs_are_using_target_continue`,{programs:Xu(it.programs),target:it.paths.length===1?I(`this_item`):I(`count_items`,{count:it.paths.length})}),onCancel:()=>sr(!1),onConfirm:it.blocked?void 0:()=>sr(!0),programs:it.programs??[]}):it?(0,W.jsx)(Ke,{confirmLabel:it.permanent?I(`delete`):I(`move`),danger:it.permanent,message:it.permanent?I(`permanently_delete_target_this_cannot_be_undone`,{target:it.paths.length===1?I(`this_item`):I(`count_items`,{count:it.paths.length})}):I(`move_target_to_the_recycle_bin`,{target:it.paths.length===1?I(`this_item`):I(`count_items`,{count:it.paths.length})}),onCancel:()=>sr(!1),onConfirm:()=>sr(!0),open:!0,title:it.permanent?I(`delete_permanently`):I(`move_to_the_recycle_bin`)}):null,K=(0,B.useMemo)(()=>{if(!e||Ge.size===0)return null;let t=Sn.find(e=>Ge.has(e));return t?V.find(e=>e.entry.fullPath===t)?.entry??null:null},[Sn,e,V,Ge]),dr=(0,B.useMemo)(()=>{if(!e)return null;let t=e.entries.reduce((t,n)=>t+(n.isDirectory?e.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=e.entries.length;return{name:v(e.path)||e.path,path:e.path,isDirectory:!0,size:t,modified:0,fields:[{label:I(`type`),value:I(`folder`)},{label:I(`location`),value:e.parent??`—`},{label:I(`path`),value:e.path},{label:I(`size`),value:h(t)},{label:I(`items`),value:b(I,n,`k_1_item`,`count_items`)},{label:I(`modified`),value:`—`},{label:I(`created`),value:`—`},{label:I(`attributes`),value:`—`}]}},[e,I]),fr=(0,B.useMemo)(()=>{if(!K||!e)return null;let t=K.isDirectory?e.folderSizes[K.name]:void 0,n=e.tags[K.name]??[],r=K.name.lastIndexOf(`.`),i=r>0&&r<K.name.length-1?K.name.slice(r+1).toUpperCase():`—`;return{name:K.name,path:K.fullPath,isDirectory:K.isDirectory,size:K.size,modified:K.modified,created:K.created,fields:[{label:I(`type`),value:Pa(K.name,K.isDirectory,K.linkTarget,I)},...K.isDirectory&&e.repositories?.includes(K.name)?[{label:I(`git`),value:I(`git_repository`)}]:[],...K.isEncrypted?[{label:I(`encryption`),value:I(`password_required`)}]:[],{label:I(`extension`),value:K.isDirectory?`—`:i},{label:I(`location`),value:e.path},{label:I(`full_path`),value:K.fullPath},{label:I(`size`),value:K.isDirectory?t===void 0?`—`:h(t):h(K.size)},...K.isDirectory?[{label:I(`items`),value:`${e.counts[K.name]??`—`}`}]:[],{label:I(`modified`),value:d(K.modified),time:K.modified},{label:I(`created`),value:d(K.created),time:K.created},{label:I(`link_status`),value:K.linkTarget==null?K.linkCount>1?I(`hard_link`):`—`:K.linkValid?`ok`:I(`broken`)},...K.linkTarget?[{label:I(`target`),value:K.linkTarget}]:[],...K.linkCount>1?[{label:I(`links`),value:String(K.linkCount)}]:[],{label:I(`attributes`),value:[K.isHidden?I(`hidden`):``,K.isSystem?I(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:I(`tags`),value:n.join(`, `)}]:[]]}},[e,K,I]),pr=Qe?.paths.length===1?Qe.paths[0]:null,q=pr?V.find(e=>e.entry.fullPath===pr)?.entry:void 0,mr=q?{path:q.fullPath,isDirectory:q.isDirectory}:null,hr=(0,B.useMemo)(()=>{let e=new Map(V.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return(Qe?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[Qe,V]),gr=fr??dr,_r=(0,B.useRef)(ue);_r.current=ue,(0,B.useEffect)(()=>{_r.current?.(gr)},[ue,gr]);let vr=le&&gr&&(0,W.jsx)(Es,{info:gr,onWidth:mt,selectionNote:Ge.size>1?b(I,Ge.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:se,videoAutoplay:ce,width:dt});return r&&!e?(0,W.jsx)(df,{children:(0,W.jsx)(pf,{children:r})}):!e&&!t?(0,W.jsx)(df,{children:(0,W.jsx)(ff,{children:I(`nothing_selected`)})}):a.mode===`grid`?(0,W.jsxs)(gd,{onPointerDown:de,children:[(0,W.jsxs)(_d,{children:[(0,W.jsxs)(Td,{ref:ze,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||In()},onContextMenu:e=>qn(e),onDragOver:Gn,onDragStart:Wn,onDrop:Kn,onScroll:e=>{let t=e.currentTarget;pe?.(t),un(t)},children:[_&&V.length>0&&(0,W.jsxs)(pd,{children:[(0,W.jsx)(dd,{$checked:!ye&&Dn,$partial:!ye&&On,"aria-label":I(Dn?`select_none`:`select_all`),disabled:ye,onClick:e=>{e.stopPropagation(),kn()},title:I(Dn?`select_none`:`select_all`),type:`button`,children:Dn?(0,W.jsx)(Di,{size:10}):On?(0,W.jsx)(fd,{}):null}),(0,W.jsx)(`span`,{children:I(Dn?`select_none`:`select_all`)})]}),t&&!e?(0,W.jsx)(jd,{$size:a.gridSize,children:(0,W.jsx)(td,{size:a.gridSize})}):(0,W.jsxs)(`div`,{ref:tn,children:[(0,W.jsx)(Ed,{"aria-hidden":`true`,style:{height:sn.top}}),(0,W.jsx)(rd,{counts:e?.counts,currentPath:Dt?i.currentPath:null,groups:sn.parts,gridSize:a.gridSize,innerRef:De,onContextMenu:qn,onOpen:f,onOpenFile:p,onRenameCancel:nr,onRenameChange:tr,onRenameCommit:rr,onSelect:Nn,onToggle:Fn,onTogglePaths:ye?void 0:An,openOnSingleClick:y,renaming:ot,searching:Dt,selected:Ge,showCheckboxes:_,showTarget:At}),(0,W.jsx)(Ed,{"aria-hidden":`true`,style:{height:Math.max(0,sn.total-sn.top-sn.height)}})]}),!t&&e&&V.length===0&&(0,W.jsx)(uf,{children:(0,W.jsx)(ff,{children:r??(Dt&&i.mode===`hide`?I(`no_entries_match_the_search`):I(`this_folder_is_empty`))})}),me]}),Qe&&(0,W.jsx)(ko,{canPaste:ht,directory:jn,platform:A,allowCompression:!0,menu:Qe,onAddToTray:ee,onAddFavorite:te,onRemoveFavorite:ne,favoritePaths:re,onExtractArchive:ie,onOpenAsArchive:ae,onAddToStartMenu:j,onArchiveCreated:Yn,gitEntries:e?.git?.entries,onGitChanged:Jn,onClose:Rn,onCompressTo:(e,t)=>nt({paths:e,name:t}),onCopy:Zn,onCreateFile:e=>void $n(e),onCreateFolder:e=>void $n(null,e),onDelete:ir,onOpen:f,onOpenFile:p,onPaste:Qn,onRefresh:Jn,onRename:e=>{let t=V.find(t=>t.entry.fullPath===e)?.entry;t&&er(t)},shortcuts:x,target:mr,targets:hr}),Xn,G]}),vr]}):(0,W.jsxs)(gd,{onPointerDown:de,children:[(0,W.jsxs)(_d,{children:[(0,W.jsxs)(vd,{onScroll:e=>{je.current&&je.current.scrollLeft!==e.currentTarget.scrollLeft&&(je.current.scrollLeft=e.currentTarget.scrollLeft)},ref:Ae,style:{gridTemplateColumns:Mt},children:[(0,W.jsxs)(cd,{ref:Ft,children:[_&&(0,W.jsx)(dd,{$checked:!ye&&Dn,$partial:!ye&&On,"aria-label":I(Dn?`select_none`:`select_all`),disabled:ye,onClick:e=>{e.stopPropagation(),kn()},title:I(Dn?`select_none`:`select_all`),type:`button`,children:Dn?(0,W.jsx)(Di,{size:10}):On?(0,W.jsx)(fd,{}):null}),(0,W.jsxs)(yd,{onClick:()=>l(`name`),type:`button`,children:[I(`name`),Eu(a,`name`)]}),(0,W.jsx)(ud,{"aria-label":I(`resize_column`),onDoubleClick:()=>kt[0]&&zt(kt[0].id),onPointerDown:Lt,role:`separator`})]}),kt.map((e,t)=>(0,W.jsxs)(ld,{children:[(0,W.jsxs)(yd,{onClick:()=>l(e.id),type:`button`,children:[I(e.label),Eu(a,e.id)]}),t<kt.length-1&&(0,W.jsx)(ud,{"aria-label":I(`resize_column`),onDoubleClick:()=>zt(e.id),onPointerDown:e=>Rt(e,t),role:`separator`})]},e.id))]}),(0,W.jsxs)(bd,{onClick:e=>{e.target===e.currentTarget&&In()},onContextMenu:e=>qn(e),onDragOver:Gn,onDragStart:Wn,onDrop:Kn,onScroll:e=>{let t=e.currentTarget;Ae.current&&Ae.current.scrollLeft!==t.scrollLeft&&(Ae.current.scrollLeft=t.scrollLeft),Ne.current=t,Me.current===0&&(Me.current=requestAnimationFrame(()=>{Me.current=0;let e=Ne.current;e&&Fe(t=>t.top===e.scrollTop&&t.height===e.clientHeight?t:{top:e.scrollTop,height:e.clientHeight})}))},ref:je,children:[t&&!e?(0,W.jsx)($u,{template:Mt,columns:kt.length}):(0,W.jsxs)(W.Fragment,{children:[Kt>0&&(0,W.jsx)(`div`,{style:{height:Kt*Wt}}),Yt.map(t=>{let n=t.entry.fullPath;return(0,W.jsx)(ad,{current:Dt&&n===i.currentPath,dim:Dt&&t.ranges===null,height:Wt,iconSize:a.iconSize,innerRef:De,folderSizes:e.folderSizes,counts:e.counts,tagColors:e.tagColors,onContextMenu:qn,onOpen:zn,onRenameCancel:nr,onRenameChange:tr,onRenameCommit:rr,onSelect:Nn,onTagEdit:Bn,onToggle:Fn,openOnSingleClick:y,renaming:ot?.path===n?{value:ot.value}:null,row:t,selected:Ge.has(n),showCheckboxes:_,showTarget:At,template:Mt,visible:kt},n)}),Xt>0&&Array.from({length:Xt},(e,t)=>(0,W.jsx)(ed,{height:Wt},`pending-${t}`)),qt<Gt&&(0,W.jsx)(`div`,{style:{height:(Gt-qt)*Wt}})]}),!t&&e&&V.length===0&&(0,W.jsx)(df,{children:(0,W.jsx)(ff,{children:r??(Dt&&i.mode===`hide`?I(`no_entries_match_the_search`):I(`this_folder_is_empty`))})})]}),o&&pn.length>0&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(xd,{onDoubleClick:Ct,onPointerDown:R,onPointerMove:xt,onPointerUp:St,title:I(`drag_to_resize_double_click_to_reset`)}),(0,W.jsxs)(Sd,{onPointerEnter:()=>{Re.current=!0},onPointerLeave:()=>{Re.current=!1},style:{height:Ue},children:[(0,W.jsxs)(Cd,{children:[_&&!ye&&_n.length>0&&(0,W.jsx)(dd,{$checked:xn,$partial:U,"aria-label":I(xn?`select_none`:`select_all`),disabled:ye,onClick:e=>{e.stopPropagation(),An(_n,!xn)},title:I(xn?`select_none`:`select_all`),type:`button`,children:xn?(0,W.jsx)(Di,{size:10}):U?(0,W.jsx)(fd,{}):null}),I(`preview`),(0,W.jsx)(wd,{children:mn>hu?`${hn.length} / ${mn}`:mn})]}),(0,W.jsx)(Td,{ref:Be,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||In()},onContextMenu:e=>qn(e),children:(0,W.jsx)(rd,{counts:e?.counts,currentPath:Dt?i.currentPath:null,groups:gn,gridSize:a.gridSize,onContextMenu:qn,onOpen:f,onOpenFile:p,onSelect:Pn,onToggle:Fn,onTogglePaths:ye?void 0:An,openOnSingleClick:y,searching:Dt,selected:Ge,showCheckboxes:_,showTarget:At})})]})]}),Ve&&e&&(0,W.jsx)(qc,{allTags:e.allTags,colors:e.tagColors,onChange:(e,t)=>u?.(Ve.entry.name,e,t),onClose:()=>He(null),tags:e.tags[Ve.entry.name]??[],x:Ve.x,y:Ve.y}),Qe&&(0,W.jsx)(ko,{canPaste:ht,directory:jn,platform:A,allowCompression:!0,menu:Qe,onAddToTray:ee,onAddFavorite:te,onRemoveFavorite:ne,favoritePaths:re,onExtractArchive:ie,onOpenAsArchive:ae,onAddToStartMenu:j,onArchiveCreated:Yn,gitEntries:e?.git?.entries,onGitChanged:Jn,onClose:Rn,onCompressTo:(e,t)=>nt({paths:e,name:t}),onCopy:Zn,onCreateFile:e=>void $n(e),onCreateFolder:e=>void $n(null,e),onDelete:ir,onOpen:f,onOpenExternally:g,onOpenFile:p,onSelectEntry:m,onPaste:Qn,onRefresh:Jn,onRename:e=>{let t=V.find(t=>t.entry.fullPath===e)?.entry;t&&er(t)},shortcuts:x,target:mr,targets:hr}),Xn,G]}),vr]})}function Eu(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function Du(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}var Ou=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function ku(e,t,n,r){switch(t.sort){case`type`:return Pa(e.name,e.isDirectory,e.linkTarget,r);case`size`:return e.isDirectory?n.folderSizes[e.name]??0:e.size;case`modified`:return e.modified;case`created`:return e.created;case`items`:return e.isDirectory?n.counts[e.name]??-1:-1;case`linkCount`:return e.linkCount>1?e.linkCount:0;case`linkStatus`:return e.linkTarget==null?e.linkCount>1?2:3:+!e.linkValid;case`tags`:return(n.tags[e.name]??[]).join(`, `);default:return e.name}}function Au(e,t,n){return(r,i)=>{if(r.entry.isDirectory!==i.entry.isDirectory)return r.entry.isDirectory?-1:1;let a=ku(r.entry,e,t,n),o=ku(i.entry,e,t,n),s=typeof a==`number`&&typeof o==`number`?a-o:Ou.compare(String(a),String(o));return e.sortDescending?-s:s}}function ju(e,t,n,r){let i=new Map(e.map(e=>[e,ku(e.entry,t,n,r)]));return[...e].sort((e,n)=>{if(e.entry.isDirectory!==n.entry.isDirectory)return e.entry.isDirectory?-1:1;let r=i.get(e),a=i.get(n),o=typeof r==`number`&&typeof a==`number`?r-a:Ou.compare(String(r),String(a));return t.sortDescending?-o:o})}function Mu(e,t,n){if(t.length===0)return e;let r=[...t].sort(n),i=[...e];for(let e of r){let t=0,r=i.length;for(;t<r;){let a=t+r>>>1;n(i[a],e)<=0?t=a+1:r=a}i.splice(t,0,e)}return i}var Nu=Pn.map(({kind:e,label:t})=>({id:e,label:t,match:t=>!t.entry.isDirectory&&In(t.entry.name)===e})),Pu=[{id:`folders`,label:`folders`,match:e=>e.entry.isDirectory},...Nu.filter(e=>e.id===`image`||e.id===`video`),{id:`files`,label:`other_files`,match:()=>!0}];function Fu(e,t){let n=t.map(e=>({id:e.id,label:e.label,rows:[]}));for(let r of e){let e=t.findIndex(e=>e.match(r));e>=0&&n[e].rows.push(r)}return n.filter(e=>e.rows.length>0)}function Iu(e){return Math.max(24,Math.min(e-56,160))}function Lu(e,t,n,r,i){switch(e){case`type`:return Pa(t.name,t.isDirectory,t.linkTarget,i);case`size`:return Zu(t,n);case`modified`:return d(t.modified);case`created`:return d(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function Ru(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function zu(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(Ru(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function Bu(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function Vu(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function Hu(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(Ru(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${Vu(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${Vu(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function Uu(e,t){return`${e(`git_changes_inside`)}\n${Hu(e,t)}`}function Wu({name:e,ranges:t}){if(!t||t.length===0)return(0,W.jsx)(W.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,W.jsx)(lf,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,W.jsx)(W.Fragment,{children:n})}var Gu=new WeakMap,Ku=new Map;function qu(e){let t=Ku.get(e);return t||(t=new IntersectionObserver(e=>{for(let n of e){if(!n.isIntersecting)continue;let e=Gu.get(n.target);Gu.delete(n.target),t?.unobserve(n.target),e?.()}},{rootMargin:e}),Ku.set(e,t)),t}function Ju(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.rows.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function Yu(e,t,n){let r=qu(n);return Gu.set(e,t),r.observe(e),()=>{Gu.delete(e),r.unobserve(e)}}function Xu(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function Zu(e,t){if(!e.isDirectory)return h(e.size);let n=t[e.name];return n===void 0?`—`:h(n)}function Qu({entry:e,size:t=18}){let n=D(),r=(0,B.useRef)(null),[i,a]=(0,B.useState)(!1);(0,B.useEffect)(()=>{if(i)return;let e=r.current;if(e){if(!(`IntersectionObserver`in window))a(!0);else return Yu(e,()=>a(!0),`250px`)}},[i]);let o=Be(i?e.fullPath:null,e.isDirectory,t>32),s=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,c=Re(s);return(0,W.jsxs)(od,{$size:t,ref:r,children:[e.iconSource?.startsWith(`icon:`)?(0,W.jsx)(Ma,{name:e.iconSource.slice(5),size:t}):c?(0,W.jsx)(`img`,{alt:``,height:t,src:c,width:t}):o?(0,W.jsx)(`img`,{alt:``,height:t,src:o,width:t}):e.isDirectory?(0,W.jsx)(ci,{size:t}):(0,W.jsx)(Ma,{name:ja(e.name),size:t}),e.isEncrypted&&(0,W.jsx)(sd,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,W.jsx)(xa,{size:Math.max(8,Math.round(t*.52))})})]})}function $u({template:e,columns:t}){return(0,W.jsx)(W.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,W.jsxs)(Md,{style:{gridTemplateColumns:e},children:[(0,W.jsxs)(Id,{children:[(0,W.jsx)(Pd,{style:{flexShrink:0,height:18,width:18}}),(0,W.jsx)(Pd,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,W.jsx)(Pd,{style:{width:t%2==0?44:92}},t))]},r))})}function ed({height:e}){return(0,W.jsxs)(Nd,{style:{height:e},children:[(0,W.jsx)(Pd,{style:{flexShrink:0,height:18,width:18}}),(0,W.jsx)(Pd,{style:{width:`34%`}})]})}function td({size:e}){return(0,W.jsx)(W.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,W.jsxs)(nf,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,W.jsx)(rf,{children:(0,W.jsx)(Pd,{style:{height:e,width:e}})}),(0,W.jsx)(of,{children:(0,W.jsx)(Pd,{style:{height:9,width:`${t}%`}})})]},n))})}var nd=(0,B.memo)(function({row:e,current:t,dim:n,iconSize:r,itemCount:i,showTarget:a,innerRef:o,selected:s,showCheckboxes:c,openOnSingleClick:l,renaming:u,onRenameChange:d,onRenameCommit:f,onRenameCancel:p,onSelect:m,onToggle:g,onContextMenu:_,onOpen:v,onOpenFile:y}){let b=D(),x=Vn(),S=!e.entry.isDirectory&&Ln(e.entry.name),C=(0,B.useRef)(null),[w,T]=(0,B.useState)(!1);(0,B.useEffect)(()=>{if(!S||w)return;let e=C.current;if(e){if(!(`IntersectionObserver`in window))T(!0);else return Yu(e,()=>T(!0),`400px`)}},[S,w]);let E=be(S&&w?e.entry.fullPath:null,192,e.entry.modified),[O,k]=(0,B.useState)(!1),ee=S&&E!==null&&!O,A=e.entry.fullPath,te=t=>{e.entry.isDirectory?v(A,yn(t)):y?.(A,yn(t))};return(0,W.jsxs)(nf,{$current:t,$dim:n,$image:ee,$selected:s,onClick:e=>{m(e,A),l&&te(e)},onContextMenu:e=>_(e,A),onDoubleClick:e=>{l||te(e)},ref:e=>{C.current=e,t&&o&&(o.current=e)},title:e.entry.name,"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":A,draggable:!u,children:[c&&(0,W.jsx)(hd,{$checked:s,onClick:e=>{e.stopPropagation(),g(A)},onDoubleClick:e=>e.stopPropagation(),title:b(s?`deselect`:`select`),type:`button`,children:s&&(0,W.jsx)(Di,{size:10})}),(0,W.jsxs)(rf,{children:[ee?(0,W.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>k(!0),src:E}):(0,W.jsx)(af,{children:e.place&&x.useIcons?(0,W.jsx)(ic,{place:e.place,size:r}):(0,W.jsx)(Qu,{entry:e.entry,size:r})}),e.git&&(0,W.jsx)(Wd,{code:e.git,mark:!0,title:e.entry.isDirectory?Uu(b,e.git):Hu(b,e.git)}),e.repository&&(0,W.jsx)(Bd,{title:b(`git_repository`),children:(0,W.jsx)(Q,{size:9})})]}),(0,W.jsxs)(of,{children:[u?(0,W.jsx)(id,{onCancel:()=>p?.(),onChange:e=>d?.(e),onCommit:()=>f?.(),value:u.value}):(0,W.jsx)(sf,{$broken:e.entry.linkValid===!1,children:(0,W.jsx)(Wu,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,W.jsxs)(Rd,{title:b(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,W.jsx)(xa,{size:9}),b(`encrypted`)]}),e.cut&&(0,W.jsxs)(Jd,{title:b(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,W.jsx)(ma,{size:9}),b(`cut`)]}),(0,W.jsx)(cf,{children:e.entry.isDirectory?i===void 0?Pa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,b):b(`type_count_items`,{type:Pa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,b),count:i}):b(`type_size`,{type:Pa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,b),size:h(e.entry.size)})}),a&&e.entry.linkTarget&&(0,W.jsxs)(Xd,{$block:!0,$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,W.jsx)(Oa,{size:9}),(0,W.jsx)(`span`,{children:e.entry.linkTarget})]})]})]})});function rd({groups:e,gridSize:t,counts:n,showTarget:r,searching:i,currentPath:a,innerRef:o,selected:s,showCheckboxes:c,openOnSingleClick:l,renaming:u,onSelect:d,onToggle:f,onTogglePaths:p,onContextMenu:m,onOpen:h,onOpenFile:g,onRenameChange:_,onRenameCommit:v,onRenameCancel:y}){let b=D();return(0,W.jsx)(W.Fragment,{children:e.map(e=>{let x=e.rows.map(e=>e.entry.fullPath),S=x.filter(e=>s.has(e)).length,C=x.length>0&&S===x.length,w=S>0&&!C,T=e.total!==void 0&&e.rows.length<e.total;return(0,W.jsxs)(Dd,{children:[e.headerShown!==!1&&(0,W.jsxs)(Od,{children:[c&&p&&!T&&x.length>0&&(0,W.jsx)(dd,{$checked:C,$partial:w,"aria-label":b(C?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),p(x,!C)},title:b(C?`select_none`:`select_all`),type:`button`,children:C?(0,W.jsx)(Di,{size:10}):w?(0,W.jsx)(fd,{}):null}),b(e.label),(0,W.jsx)(kd,{children:e.total??e.rows.length}),(0,W.jsx)(Ad,{})]}),(0,W.jsx)(jd,{$size:t,children:e.rows.map(e=>(0,W.jsx)(nd,{current:i&&e.entry.fullPath===a,dim:i&&e.ranges===null,iconSize:Iu(t),innerRef:o,itemCount:n?.[e.entry.name],onContextMenu:m,onOpen:h,onOpenFile:g,onSelect:d,onToggle:f,openOnSingleClick:l,onRenameCancel:y,onRenameChange:_,onRenameCommit:v,renaming:u?.path===e.entry.fullPath?u:null,row:e,selected:s.has(e.entry.fullPath),showCheckboxes:c,showTarget:r},e.entry.fullPath))})]},e.id)})})}function id({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,B.useRef)(null);return(0,B.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,W.jsx)(Yd,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var ad=(0,B.memo)(function({row:e,current:t,dim:n,selected:r,showCheckboxes:i,showTarget:a,openOnSingleClick:o,iconSize:s,height:c,template:l,visible:u,folderSizes:d,counts:f,tagColors:p,innerRef:m,renaming:h,onSelect:g,onToggle:_,onContextMenu:v,onOpen:y,onTagEdit:b,onRenameChange:x,onRenameCommit:S,onRenameCancel:C}){let w=D(),T=Vn(),E=e.entry.fullPath;return(0,W.jsxs)(Fd,{$current:t,$dim:n,$height:c,$hidden:e.entry.isHidden,$selected:r,onClick:t=>{g(t,E),o&&y(e.entry,t)},onContextMenu:e=>v(e,E),onDoubleClick:t=>{o||y(e.entry,t)},ref:t?m:void 0,style:{gridTemplateColumns:l},"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":E,draggable:!h,children:[(0,W.jsxs)(Id,{children:[i&&(0,W.jsx)(md,{$checked:r,onClick:e=>{e.stopPropagation(),_(E)},onDoubleClick:e=>e.stopPropagation(),title:w(r?`deselect`:`select`),type:`button`,children:r&&(0,W.jsx)(Di,{size:10})}),e.place&&T.useIcons?(0,W.jsx)(od,{children:(0,W.jsx)(ic,{place:e.place,size:s})}):(0,W.jsx)(Qu,{entry:e.entry,size:s}),h?(0,W.jsx)(id,{onCancel:C,onChange:x,onCommit:S,value:h.value}):(0,W.jsx)(Ld,{$broken:e.entry.linkValid===!1,title:e.entry.name,children:(0,W.jsx)(Wu,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,W.jsxs)(Rd,{title:w(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,W.jsx)(xa,{size:9}),w(`encrypted`)]}),e.git&&(0,W.jsx)(Wd,{code:e.git,title:e.entry.isDirectory?Uu(w,e.git):Hu(w,e.git)}),e.repository&&(0,W.jsxs)(zd,{title:w(`git_repository`),children:[(0,W.jsx)(Q,{size:9}),w(`git`)]}),e.cut&&(0,W.jsxs)(Jd,{title:w(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,W.jsx)(ma,{size:9}),w(`cut`)]}),a&&e.entry.linkTarget&&(0,W.jsxs)(Xd,{$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,W.jsx)(Oa,{size:9}),(0,W.jsx)(`span`,{children:e.entry.linkTarget})]})]}),u.map(t=>(0,W.jsx)(Zd,{children:t.id===`tags`?(0,W.jsx)(Qd,{onClick:t=>{t.stopPropagation(),b(e.entry,t.clientX,t.clientY)},title:w(`edit_tags`),type:`button`,children:e.tags.length>0?e.tags.map(e=>{let t=p?.[e]??`#64748b`;return(0,W.jsx)($d,{$color:t,$ink:Kc(t),children:e},e)}):(0,W.jsx)(ef,{children:`+`})}):t.id===`linkStatus`&&e.entry.linkValid===!1?(0,W.jsx)(tf,{children:w(`broken`)}):t.id===`modified`?(0,W.jsx)(Va,{value:e.entry.modified}):t.id===`created`?(0,W.jsx)(Va,{value:e.entry.created}):Lu(t.id,e.entry,d,f,w)},t.id))]})}),od=C.span`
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
`,sd=C.span`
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
`,cd=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,ld=C.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,ud=C.span`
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
`,dd=C.button`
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
`,fd=C.span`
    width: 7px;
    height: 2px;
    border-radius: 1px;
    background: #fff;
`,pd=C.div`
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
`,md=C.button`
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
`,hd=C(md)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,gd=C.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,_d=C.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,vd=C.div`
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
`,yd=C.button`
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
`,bd=C.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,xd=C.div`
    height: 6px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.35);
    }
`,Sd=C.div`
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    min-height: 0;
    background: rgba(var(--bg-rgb), 0.42);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,Cd=C.div`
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
`,wd=C.span`
    font-family: var(--font-mono);
    font-size: 9px;
`,Td=C.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    /* The window is placed by the grid itself; the browser must not move it a second time. */
    overflow-anchor: none;
    padding: 12px 14px 24px;
`,Ed=C.div`
    flex: none;
`,Dd=C.section`
    & + & {
        margin-top: 22px;
    }
`,Od=C.h3`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-muted);
`,kd=C.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,Ad=C.span`
    flex: 1;
    height: 1px;
    background: linear-gradient(to right, var(--border-color), transparent);
`,jd=C.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(${({$size:e})=>e+42}px, 1fr));
    grid-auto-rows: ${({$size:e})=>e}px;
    gap: 10px;
    align-content: start;
`,Md=C.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,Nd=C.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,Pd=C.span`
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
`,Fd=C.div`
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
`,Id=C.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,Ld=C.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`,Rd=C.span`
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
`,zd=C.span`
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
`,Bd=C.span`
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
`;function Vd(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function Hd(e){return`color-mix(in srgb, ${Vd(e)} 62%, var(--text-primary))`}function Ud(e,t){return`color-mix(in srgb, ${Vd(e)} ${t}%, transparent)`}function Wd({code:e,title:t,mark:n=!1}){let r=n?qd:Kd;return(0,W.jsx)(Gd,{$mark:n,title:t,children:zu(e).map(t=>(0,W.jsx)(r,{$tone:Bu(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var Gd=C.span`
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
`,Kd=C.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Ud(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>Ud(e,12)};
    color: ${({$tone:e})=>Hd(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,qd=C.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Ud(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>Ud(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>Hd(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,Jd=C.span`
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
`,Yd=C.input`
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
`,Xd=C.span`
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
`,Zd=C.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,Qd=C.button`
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
`,$d=C.span`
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
`,ef=C.span`
    color: var(--text-muted);
    font-size: 11px;
`,tf=C.span`
    color: #fca5a5;
`,nf=C.div`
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
`,rf=C.div`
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
`,af=C.span`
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
`,of=C.div`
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
`,sf=C.span`
    width: 100%;
    overflow: hidden;
    color: ${({$broken:e})=>e?`#f87171`:`var(--text-secondary)`};
    text-align: left;
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`,cf=C.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,lf=C.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,uf=C.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,df=C.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,ff=C.p`
    font-size: 13px;
    color: var(--text-muted);
`,pf=C.p`
    max-width: 620px;
    font-family: var(--font-mono);
    font-size: 12px;
    color: #fca5a5;
    text-align: center;
    word-break: break-word;
`,mf=50,hf=160;function gf({git:e}){let t=D(),n=(0,B.useRef)(null),r=(0,B.useRef)(null),i=(0,B.useRef)(0),a=(0,B.useRef)(!1),[o,s]=(0,B.useState)(!1),[c,l]=(0,B.useState)(null),[u,d]=(0,B.useState)([]),[f,p]=(0,B.useState)(!1),[m,h]=(0,B.useState)(!1),[g,_]=(0,B.useState)(null),v=_f(e),y=e.detached?t(`git_detached`):e.branch||t(`git`),x=(0,B.useCallback)(async(e,n,r)=>{if(!r&&a.current)return;a.current=!0;let o=++i.current;h(!0),_(null);try{let t=await io(e,n,mf);if(o!==i.current)return;d(e=>r?t.commits:[...e,...t.commits]),p(t.hasMore)}catch(e){o===i.current&&_(e instanceof Error?e.message:t(`git_log_failed`))}finally{o===i.current&&(a.current=!1,h(!1))}},[t]),S=()=>{let t=n.current?.getBoundingClientRect();t&&(l({right:window.innerWidth-t.right,bottom:window.innerHeight-t.top+8}),s(!0),d([]),p(!1),a.current=!1,x(e.root,0,!0))},C=(0,B.useCallback)(()=>s(!1),[]),w=(0,B.useCallback)(()=>{f&&!a.current&&x(e.root,u.length,!1)},[u.length,e.root,f,x]);(0,B.useEffect)(()=>{if(!o)return;let e=e=>{let t=e.target;t instanceof Element&&(t.closest(`[data-git-panel]`)||t.closest(`[data-git-chip]`))||C()},t=e=>{e.key===`Escape`&&C()},n=()=>C();return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`resize`,n),window.addEventListener(`blur`,n),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`resize`,n),window.removeEventListener(`blur`,n)}},[o,C]),(0,B.useEffect)(()=>{s(!1)},[e.root]),(0,B.useEffect)(()=>{let e=r.current;o&&e&&f&&!m&&e.scrollHeight<=e.clientHeight+4&&w()},[o,u.length,f,m,w]);let T=v===`pending`?[e.ahead>0?t(`git_ahead`,{count:e.ahead}):``,e.behind>0?t(`git_behind`,{count:e.behind}):``].filter(Boolean).join(` · `):t(v===`synced`?`git_synced`:`git_no_upstream`);return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(wf,{$open:o,$state:v,"aria-expanded":o,"data-git-chip":!0,onClick:()=>o?C():S(),ref:n,title:[y,T,e.changed>0?b(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`):``,e.root].filter(Boolean).join(`
`),type:`button`,children:[(0,W.jsx)(Q,{size:11}),(0,W.jsx)(Tf,{children:y}),v===`synced`&&(0,W.jsx)(Df,{$state:`synced`,title:t(`git_synced`),children:(0,W.jsx)(Di,{size:9})}),v===`pending`&&(0,W.jsxs)(W.Fragment,{children:[e.ahead>0&&(0,W.jsxs)(Df,{$state:`pending`,children:[`↑`,e.ahead]}),e.behind>0&&(0,W.jsxs)(Df,{$state:`pending`,children:[`↓`,e.behind]})]}),v===`local`&&(0,W.jsx)(Ef,{title:t(`git_no_upstream`)}),e.changed>0&&(0,W.jsx)(Of,{children:e.changed})]}),o&&c&&(0,ho.createPortal)((0,W.jsxs)(kf,{$bottom:c.bottom,$right:c.right,"aria-label":t(`git`),"data-git-panel":!0,role:`dialog`,children:[(0,W.jsxs)(Af,{children:[(0,W.jsxs)(jf,{children:[(0,W.jsx)(Q,{size:12}),t(`git`)]}),(0,W.jsx)(Mf,{"aria-label":t(`close`),onClick:C,title:t(`close`),type:`button`,children:(0,W.jsx)(Oi,{size:10})})]}),(0,W.jsx)(Nf,{title:e.root,children:e.root}),(0,W.jsxs)(Pf,{children:[(0,W.jsxs)(Ff,{title:y,children:[(0,W.jsx)(Q,{size:10}),y]}),e.upstream&&(0,W.jsxs)(If,{children:[`→ `,e.upstream]}),(0,W.jsxs)(Lf,{$state:v,children:[v===`synced`&&(0,W.jsx)(Di,{size:9}),T]})]}),e.changed>0&&(0,W.jsxs)(Rf,{children:[(0,W.jsx)(zf,{}),b(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`)]}),(0,W.jsxs)(Bf,{children:[t(`commits`),u.length>0&&(0,W.jsxs)(Vf,{children:[u.length,f?`+`:``]})]}),(0,W.jsxs)(Hf,{onScroll:e=>{let t=e.currentTarget;t.scrollTop+t.clientHeight>=t.scrollHeight-hf&&w()},ref:r,children:[u.length===0&&!g&&(0,W.jsx)(Qf,{children:t(m?`git_loading_commits`:`no_commits_yet`)}),u.map(e=>(0,W.jsx)(yf,{commit:e},e.hash)),m&&u.length>0&&(0,W.jsx)(tp,{children:t(`git_loading_commits`)}),g&&(0,W.jsxs)($f,{children:[(0,W.jsx)(`span`,{children:g}),(0,W.jsx)(ep,{onClick:()=>void x(e.root,u.length,u.length===0),type:`button`,children:t(`refresh`)})]})]})]}),document.body)]})}function _f(e){return e.upstream?e.ahead>0||e.behind>0?`pending`:`synced`:`local`}function vf(e){return(e.refs??``).split(`,`).map(e=>e.trim()).filter(Boolean)}function yf({commit:e}){let t=vf(e),n=t.slice(0,2);return(0,W.jsxs)(Uf,{children:[(0,W.jsxs)(Wf,{children:[(0,W.jsx)(Gf,{title:e.hash,children:e.short}),(0,W.jsx)(Kf,{title:e.subject,children:e.subject})]}),(0,W.jsxs)(qf,{children:[(0,W.jsx)(`span`,{children:e.author}),(0,W.jsx)(Jf,{children:`·`}),(0,W.jsx)(Va,{value:Date.parse(e.date)}),n.length>0&&(0,W.jsxs)(Yf,{children:[n.map(e=>(0,W.jsx)(Xf,{title:e,children:e},e)),t.length>n.length&&(0,W.jsxs)(Zf,{children:[`+`,t.length-n.length]})]})]})]})}function bf(e){return`color-mix(in srgb, ${e} 62%, var(--text-primary))`}function xf(e,t){return`color-mix(in srgb, ${e} ${t}%, transparent)`}var Sf=`#58c982`,Cf=`#e7b341`,wf=C.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: 280px;
    padding: 1px 8px;
    border: 1px solid ${({$state:e})=>e===`synced`?xf(Sf,50):xf(Cf,55)};
    border-radius: 999px;
    background: ${({$state:e})=>e===`synced`?xf(Sf,10):xf(Cf,12)};
    color: var(--text-secondary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    svg {
        flex-shrink: 0;
        color: ${({$state:e})=>bf(e===`synced`?Sf:Cf)};
    }

    &:hover {
        border-color: ${({$state:e})=>e===`synced`?xf(Sf,70):xf(Cf,75)};
        color: var(--text-primary);
    }

    ${({$open:e})=>e&&`background: rgba(var(--accent-rgb), 0.16); border-color: var(--border-color-focus);`}
`,Tf=C.span`
    overflow: hidden;
    max-width: 170px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ef=C.span`
    width: 5px;
    height: 5px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${bf(Cf)};
`,Df=C.span`
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    color: ${({$state:e})=>bf(e===`synced`?Sf:Cf)};
`,Of=C.span`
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
`,kf=C.div`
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
    ${go}
    ${xe}
`,Af=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-shrink: 0;
    padding: 10px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,jf=C.span`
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
`,Mf=C.button`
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
`,Nf=C.div`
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
`,Pf=C.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
    flex-shrink: 0;
    padding: 8px 12px;
    border-bottom: 1px solid var(--border-color);
`,Ff=C.span`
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
`,If=C.span`
    overflow: hidden;
    max-width: 150px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Lf=C.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-left: auto;
    padding: 1px 8px;
    border-radius: 999px;
    border: 1px solid ${({$state:e})=>e===`synced`?xf(Sf,50):xf(Cf,55)};
    background: ${({$state:e})=>e===`synced`?xf(Sf,10):xf(Cf,12)};
    color: ${({$state:e})=>bf(e===`synced`?Sf:Cf)};
    font-size: 9.5px;
    font-weight: 600;
    white-space: nowrap;

    svg {
        flex-shrink: 0;
    }
`,Rf=C.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    padding: 6px 12px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-size: 10px;
`,zf=C.span`
    width: 6px;
    height: 6px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);
`,Bf=C.div`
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
`,Vf=C.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--bg-rgb), 0.55);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8.5px;
    letter-spacing: 0;
`,Hf=C.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 0 6px;
`,Uf=C.div`
    padding: 6px 7px;
    border-radius: var(--radius-sm);

    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,Wf=C.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Gf=C.span`
    flex-shrink: 0;
    padding: 0 4px;
    border: 1px solid rgba(var(--accent-rgb), 0.22);
    border-radius: 3px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    line-height: 15px;
`,Kf=C.span`
    overflow: hidden;
    min-width: 0;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,qf=C.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 3px;
    min-width: 0;
    color: var(--text-muted);
    font-size: 9.5px;
    white-space: nowrap;
`,Jf=C.span`
    opacity: 0.6;
`,Yf=C.span`
    display: inline-flex;
    gap: 4px;
    overflow: hidden;
    margin-left: auto;
`,Xf=C.span`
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
`,Zf=C.span`
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
`,Qf=C.p`
    margin: 0;
    padding: 22px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,$f=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 14px 12px;
    color: #f07171;
    font-size: 10.5px;
`,ep=C.button`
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
`,tp=C.div`
    padding: 9px 8px 12px;
    color: var(--text-muted);
    font-size: 9.5px;
    text-align: center;
`,np=1500,rp=20;function ip(){let e=D(),t=(0,B.useRef)(null),[n,r]=(0,B.useState)(null),[i,a]=(0,B.useState)(!1),[o,s]=(0,B.useState)(null);(0,B.useEffect)(()=>{let e=!0,t=()=>ce().then(t=>{e&&r(t)},()=>{e&&r(null)});t();let n=window.setInterval(t,np);return()=>{e=!1,window.clearInterval(n)}},[]);let c=n?.indexing??[],l=n?.encryption??[],u=c.length+l.length;(0,B.useEffect)(()=>{u===0&&a(!1)},[u]);let d=()=>{let e=t.current?.getBoundingClientRect();e&&(s({right:window.innerWidth-e.right,bottom:window.innerHeight-e.top+8}),a(!0))},f=(0,B.useCallback)(()=>a(!1),[]);return(0,B.useEffect)(()=>{if(!i)return;let e=e=>{let t=e.target;t instanceof Element&&(t.closest(`[data-background-panel]`)||t.closest(`[data-background-chip]`))||f()},t=e=>{e.key===`Escape`&&f()},n=()=>f();return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`resize`,n),window.addEventListener(`blur`,n),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`resize`,n),window.removeEventListener(`blur`,n)}},[i,f]),u===0?null:(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(ap,{$open:i,"aria-expanded":i,"data-background-chip":!0,onClick:()=>i?f():d(),ref:t,title:e(`background_tasks`),type:`button`,children:[(0,W.jsx)(Ti,{size:11}),(0,W.jsx)(op,{children:u>9?`9+`:u})]}),i&&o&&(0,ho.createPortal)((0,W.jsxs)(sp,{$bottom:o.bottom,$right:o.right,"aria-label":e(`background_tasks`),"data-background-panel":!0,role:`dialog`,children:[(0,W.jsxs)(cp,{children:[(0,W.jsxs)(lp,{children:[(0,W.jsx)(Ti,{size:12}),e(`background_tasks`)]}),(0,W.jsx)(up,{"aria-label":e(`close`),onClick:f,title:e(`close`),type:`button`,children:(0,W.jsx)(Oi,{size:10})})]}),(0,W.jsxs)(dp,{children:[c.length>0&&(0,W.jsxs)(fp,{children:[(0,W.jsxs)(pp,{children:[e(`index_tasks`),(0,W.jsx)(mp,{children:c.length})]}),c.slice(0,rp).map(e=>(0,W.jsx)(hp,{title:e,children:e},e)),c.length>rp&&(0,W.jsxs)(gp,{children:[`+`,c.length-rp]})]}),l.length>0&&(0,W.jsxs)(fp,{children:[(0,W.jsxs)(pp,{children:[e(`encryption`),(0,W.jsx)(mp,{children:l.length})]}),l.slice(0,rp).map(e=>(0,W.jsx)(hp,{title:e,children:e},e)),l.length>rp&&(0,W.jsxs)(gp,{children:[`+`,l.length-rp]})]})]})]}),document.body)]})}var ap=C.button`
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
`,op=C.span`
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
`,sp=C.div`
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
    ${go}
    ${xe}
`,cp=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-shrink: 0;
    padding: 10px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,lp=C.span`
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
`,up=C.button`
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
`,dp=C.div`
    display: flex;
    flex-direction: column;
    gap: 14px;
    overflow-y: auto;
    padding: 12px;
`,fp=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,pp=C.div`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 0 2px 4px;
    font-size: 9.5px;
    font-weight: 600;
    color: var(--text-tertiary);
    letter-spacing: 0.08em;
    text-transform: uppercase;
`,mp=C.span`
    min-width: 15px;
    padding: 0 4px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    text-align: center;
`,hp=C.div`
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
`,gp=C.span`
    padding: 2px 4px;
    color: var(--text-tertiary);
    font-family: var(--font-mono);
    font-size: 9.5px;
`,_p={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`,history:`history`},vp=`yafm://`,yp={overview:`home`,home:`home`,settings:`settings`,recycle:`recycle`,gallery:`gallery`,history:`history`};function bp(e){let t=e.toLowerCase();return t.startsWith(`yafm://`)&&!t.startsWith(`yafm://share/`)}function xp(e){return`${vp}${e===`home`?`overview`:e}`}function Sp(e){return bp(e)?yp[e.slice(7).replace(/\/+$/,``).toLowerCase()]??null:null}function Cp(e){let t=e.trim();if(t.length===0)return null;if(!bp(t))return t;let n=yp[t.slice(7).replace(/\/+$/,``).toLowerCase()];return n?xp(n):null}function wp({location:e,size:t=13}){switch(Sp(e)){case`home`:return(0,W.jsx)(si,{size:t});case`settings`:return(0,W.jsx)(vi,{size:t});case`recycle`:return(0,W.jsx)(Ei,{size:t});case`gallery`:return(0,W.jsx)(ci,{size:t});default:return y(e)?(0,W.jsx)(Li,{size:t}):(0,W.jsx)(ci,{size:t})}}function Tp(e){let t=e.replace(/[\\/]+$/,``),n=Math.max(t.lastIndexOf(`\\`),t.lastIndexOf(`/`));return n>=0?t.slice(n+1):t}function Ep(){let e=D();return t=>{let n=Sp(t);return n?e(_p[n]):Tp(t)}}var Dp=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBwUBAQEBAQEAAAAAAAAAAAAAAAEAAgMEEAEBAQEBAAAAAAAAAAAAAAAAERIBAhEBAQEBAQAAAAAAAAAAAAAAABEBEgL/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwDxxAmHhQpIJITECETAAiMajJRgw0UFLBNBhZpRNDQikijSDCKzgxpBiFZzqjSDCKygxpBiVZRRrFCqygRrFEayyEaxQqsYEbQsLVZQI2hYDWcUaQsTWaRGgQEqFRNAAoEqFAgkgUkkSChc2QFCoAEYMLNCDDc4MLNKMPDZI3SQY05w0LNZw3PJ4bnlM1nk2WmTZLNZQctsjlM1lkctcjlDpllZbZHKFYZHLbKiVY5WW2VkqschlvAiNYZCOiFyl0wyEb5DLTWawhY6Ml75TVYd4WN8liarCBG0L3garKBGkCJus4DSFiawiMoCQDRBoqGAEhNBjLFLBhoaJndJDQ8NzyWaSG55PzybnlM7pIaNMmymKzybnlrzybJZ3WfPJueWnPIxMVnk0aQYhus4aNIomaTI5PBiFJFDxRKkijSKIVnFGkUKrOKNIojWWQy2gRGschltAiNY5LlvAharn75LHRCxNZrn7wuXRC98lrPTm7wsdHfJe+U3mufvAjbvkIm6wgRtC94m6ygNIEDVZwIeBAaaGh4fnGHGs4bLTJueUzus8n55ac8mymN1nzyfnk/OGhZ3Sc8mjSGgZ3WcNzh4MLFLBhkgEGIUAFVUhCWqpGRaFKh0SjUoZEo1IyLVUTIKqkICkggQyRZwI1CIse8LG3eBFWqwyXvl0QsLVc/fJO+XT3yTvlN5rn75LHR3hcpuueFjfvkvfKarDvCxvCwN5rXJ8tOeTZc3nrPnk3PLTnDQs0mTQ0NEzSwYaCmSwySCSKUZEqpUNVSUvelRpQrPQaMXLWhWWg0oY10tMdBoxRvpaYaWlDy30tMNLSi5b6GsNDpRct6qw0PPQXLejWGjaQjajWOjaSjREo0A4BRBCBDJFnAjQIqc1lC5bQIms1z98ly6IWKt5rn75Ll0d4XIrWa2gw0FlwpYIiQCSqgEAoUwmoUnel70qH0Gmfel71qGNNF0z0XRh5a6L30y0Xvow8ttF0y0XTUMbaDTHS0oeWug0y0FMPLbS0x0qoY20tMNLSgjfRtOfQ6EUb6HTDS0ouXRo3PTm0bnoQcunRuenNo2hBy6NG059G0II6NGrn0aiCN6NY6NpkRoiU1CgqAIIFhwCJ3gRoCaooKqYwIUtLWooelpKHemGG70tJ3pa1DGmid6TvSUwxp30XTOlrUajTvovekpe9Mah6FZ0KYYehSUKTD0KShTDGlLSVBQ9VZ1VGNKqzqqUaUayqqUa0ayqoUbaNphRoXLfno2nPRoZjp0bnpzaNpDl089G05tG56Zg5dXPRuenLz0fnpkcunRq5+ejaEZjoo1hz0bnWRG1FlTVkQ6LRBhKWkpa7ZijSlpO9LWoYbvS96Wl71rMMNS0tLTGoaloUtMMHvS1FMMGhQAtQQRSlUgTS6CSQJIIEkikCSFAgoKBIwRpUFD0azGoRpRrKjQo2puemFGgR0c9G56c/OmoHLo56Pz05tG56ZjPLp56Pz05uejc9MwcunRtObno+hBy6OehrDno2mYzCUKWlr0Qw1LQBqGCAATEAgSHQSJgAKiRUKSKoaJEgQ8SVJAh4okzR4oCQDxRIgHgREoGiiJQMgioUCCSSQggRo0qCPRrMyEaUedZUaFG3On056asxmN9H56c9NoCOjno2nPz0NA5aoE9DIIUjAQgUCGJIAhkUWKGSRIoeIAkA8USIEaBEiRQ8CIkih4okzgRpAiNJAjSBEqzih4ojWcCNIEBZxQ8CAkA8BEoHgQEqGKBAhAEUCCNRpUEejSJCNaNZCFHckndySQlAkkkkkAQpAEKSBCkgQpAAMkioUiAGSBUYESwIdJEgQ6BZRRpAiLOBGkCAs4EaBAWcUaQIDWcCNIERZo8CAkiPABKjRQIooQgQgi+ikndwSQJCCRSSBIUCQggqFSgoFUIKCqpCgqSESpIUkkkkggSCSEAUBgSCBDIGlhY0AEkCNEDWUCNIERpIEPFBSzgRpFAWcCNIESpIoeKAs0eBEXYgoV3chRaFShwpaFKhlSVVKHqpKFSh6FLVUoaqkqqUPVSKoQ9Gs6NSh6qSqpRpVWdGpQ4s6qBGiJRoUMi0aAKBJGQIJJCCEQgCgFBFihkiSKHAEkCNEkzgRpFAWcUPFERoVFegDQQdSGhQRSqoJIaFBJDUCSVVBJDVQSA1UEENGlFIUkgNQCEI0qSNRpRCMNBBDRKI0CkABkkEKBBCkkgFIHEAgikkCkkU//2Q==`,Op=`/assets/bloom-BpfZWiaG.mp4`,kp=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBQcBAQEBAQEAAAAAAAAAAAAAAAABAgMEEAEBAQEBAQAAAAAAAAAAAAAAEQESAkERAQEBAQAAAAAAAAAAAAAAAAARAUH/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwD4lUhdHABSWIkk1ESQtZiJCmsxAEYMaiAoaGjUQhoaGjUQkGHg8tRGcGNOR5WIzijXkeViVjBjXkeVhWMGNeVCFYxRryuVisYo15DcIrFRrCxFJAjSFgpEeFiRQA0SRSoQZjSSSaqAUy0GCkipAkVkhTjGEkLUQBEY1EBQ0GNRCw0NDRrMZJDQ+YbPLUQkND55Ny1mMs+TctOT8tRGXI8teTcrEY8m5a8jyqMeR5bcjyQY8rltyPKjDlct+VysGHIcujkOQc/Icujku+RXPyEdHIckVzwsdELyiueBG+4XfJGmMCNYG4kXGUA8CMxrCAeBGdxoqFMxQAQZaBDFEVmIwY5xzCDmGhsxqISGzDQ2Y3mMlhobk/K5iEhs8tOT55bzEZZ5Pnlrnk3Kxlnyblpnk3Koz5Ny0hooz5HMaQYqE5XLSCozgw6EJFDpSEih0BIuTqCs+Q5ahFVlyHLaBAYcl5dELuCufkm+XTyXfKDm5LuOnfJN8jTm5LHRyTfKNMIEbb5LuMxWMBruBGdxqskcIzuNYRGgMbjSg5h4bPKRyJD55Pnk+eWoyzzybPLXPJs8tZiM88nzy0zybPK5iEzybPLTPJs8qhM8m5PBioXkYYWgoiiIkCqgotVUMiVVQ6J0qBxrOqg0qZ0aB0WqimBUQUCCgLCxoERWW4TlvAgrn3yTfLphd8iuXcLy6d8l3yzxXNvkkdO4TlNaxz8ljeF3yyrCBG24WM61jXk3LXkc8o5M88n5aZ5NGkJnk2eWmeTRQmYbMNBVCwRSokFDdUMiUvSjSlrPou+lRrQ6ZdF6UbdB0x6DoG/QdMOl0o26XTDoegjboenP0PQRv0PTn6HoI6Oh6c/RugdFGufo3QN6NYZ6P0K1FlRrKtEWjRVAhgQJCb5bQEVhvkvLeByiubfJN8unkm+UXHPvkm46eS8o1jaGhoaI5kh4hVAFBVBAtLWoh6FZ7pd9LBpvom+ib6JvpRr0TfTPfROlRrvovTLfRd9BG3RemNDpVjXpdMaFCNug6ZdBQjbpdMaqLG3S6Y1UI36XTCjTdI6Oh6c/Q9FHR0bPTn6HPQR056P05c9Gz0EdWejZ6c2ejdIOrNGufPRs9IropmGejVBqiUzKiEQopYEOCDLfJeW8LEaFAFajmYN0tJvpqDSk30TfRN9LBp0TpnvovSxGm+idM90taGm+ib6Z0tFadFrOhQh99FpKqENQpKqLD0KRVCGoUtVCGqpFRYeqkqCNKqRUI0qrOjUI16GsaNKRt0bPTCjmhHRno2enPTUI6c9Hz05c9Gz0hHXno+enJno+ekHX0bPTlz0fPSDppq5s9Hz0it6LGm6QaIlGsqy30XpnQ6d4wfou6z6LurA++ib6JS7qhqXdLS1SGpaBRYNLUAQaWoBYgSCAkkAQgKgEEEkkEgQCgQCgSVYKoJCGo0iKRpRrOjSkbUc1jRqUjo6HPTCmpUjoz0fPTmz0bPSEdWej56cuejZ6Qjrz0bPTlz0bPSDqz0frHLno3SDKl3S7pXpSGpaBVINBAqwAEAiAUBQMoBQh4oikgQ8UBnFGkCAQGkLEQoHigpIB0BEYGQqMEAEMBFSSZEkkVJIBVBIGo0glGlHNZUag3o1jRzSkdGejZ6c9NUHTno3Tm6NRIZJPUAhBQAMghUeKCwiPFBISKNIECEih4ogSBGkUUZxQ8UBnFGkCAzijSBEGcCNYEBlAjWBEGcCNIEQZwI0gIEA8CMhEeBEUqFMgJJFSSQSSSrBGlQQ9GkFKRpRrOqg7YMMnsIWKHQQkGGQQsUMoEKJgCAhSgBDIQsUMgLFDIQkUMhSRQ4QQkCNIEQZwI1gQGUUaQIgzgRpAjIygRrAiDKKNIEZGcBpAiKzUOEQJAaQIypEYIighSKApIJJIPURge0gJIEklEgVAUACGRaqqGRaqBgCoQUCAUCAUCQSSQSSAAhkhCwIcEISBDxIsZwsawIiM4EaQIis4EaQIyM4WNYEQZwI1gRlWcBpAiKQI0iiDOI8UFegiqvYCi0KIZUtCqHoUlCiHqZ1UQ9VZ1URpVWdGgeqkoUGlVZ1UGlGs6qDSolVBoqSqoNESqoHRaqimRaKApJAEKRSxQUgSKHSDOBGkCMqzijSBEGcCNIoKzgRpFEGcCNIog0oVaHx60GhSoBoUErKqoAA0KgEGqglBqoJEGqggFVAA0aUQGqgIDVQTIZUEBqOFNgoiAsqKAUBQCioQFFSSQQCCKkkgEUFIpYoKAIEMCD//2Q==`,Ap=`/assets/drift-BRBSQL2_.mp4`,jp=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFoAAAMBAQEAAAAAAAAAAAAAAAEAAgMEBwEBAQEBAQAAAAAAAAAAAAAAAAECAwQQAQEBAQEAAAAAAAAAAAAAAAARARICEQEBAQEAAAAAAAAAAAAAAAAAEQES/8AAEQgA2AGAAwEiAAIRAAMRAP/aAAwDAQACEQMRAD8A8aAl5HpJJVCSRkklQkjFQCIiAVQxQCMGIJGKgwRMMXDFqoFcCFElcMKIK4YogrhgICNIYKzgNIEVUFUKCSJFAiRQIgikkikQKKJARoklBmSWXMkiqAJEQCJVCVQwAGKgwImDFQYURFRcGBEQYuDEqxnBjWGFOWcPLWGFWM4Y0hi0jOBGsMSkZcmNoEWkZQI1hi05YwxrA5KRlAjWBFpGUCNIECMy0gQqsyqGCpIlFAkigJKKSSKgiKOaREYIkYqDAiYMVmKhSIioqKgREVFxWeUqxnFZi4qJSIgxcHMKsRBi4MKvKIMXDCrEQxYxKsRDFwwpEQxcMCIgRpDFpyyh5awIU5ZQI1gRacsoEbQItTlhuBG24EKkYwI2iItIyhjSJi0jOA0gQqxANIkEgoEUCJBIqgxliJioqKgREGNIMFiIrlcVmJSIzFRcVEa5ZxUXBiVYmDFCLEwqIsASQhJIEkikkiEQIowwKNAww0RQgRRBEMWARnAjSFanLKJjWBFqcsYEbRMWnLGBG0TCpGMCNYEEjKBGkCKM4DSBBRiovkYxUiMxUXmKhV5RFRcGIsTBi4KLEwYJFhJIEkFgJTQqxFGooUiVdNZ01YlaUKzppErSmsqasK1o1lTSFa01nTUi1rRrKjSLWtLOjUjVWKKNRVEKIpCDRRYjcCNElIzgRpAi1OWUTG0CFTlhExvExacsYEbRO4tSNIMXBjCxMGKgwaiRgwgAgRBAKFVBCp3QqxKtNRU1qMbq6FRU1YzWlCs+grUStKFZ00iVdNZ0KsStKazppCtKNZU0hW1HpjRpFrWjWNNSLW9VWHQ9JFreqrDpVZjea2o1jVVI1mtc1TLpVZjeasUUUaqgIoBAigSrEQI0gQpGXIRrAi1IoSQICFWIQChViCmhU7rUZ3VVNTQrWYxujuhUboVrMZqqmpoVYzRoVNTutRldCpBYiqFTSRBpqSQVTUEgumoIq6NZiIujWdGkWtKqsqakVtRrHNVUjWa26VWFVWY1mt6qsKrpncazW+aqsM1WazG81tmqrHNVWY3mtSijWY1mrIGs60SJRYmgAV1jnVVNTQ3WoxR3U7oVNazGd0aFTU1rMY3VVNCg1ENTukFjJApaINSICQgIKkICAEBASEkgSBASBASBQUakoLGoEVdVWVGo01qqxo5rMVtV5rDNVWdxqt80axzVVncbzW+aqsM1VZjea3qqwqs9M7jVbUWVVWY3mooVNCu8cRoUAajJAKGtIUiCpAJKpAASqRIKhCJBRUiQWAkSCiETDFQwSIhUARJVACJKiJEkSEAiCEJJCCaBQVRqSiqqqgorWjWY1mK1qqxqs1I1W1VWNGsxvNb5qqwzVZrMaqgEHaJCBKkSRBSARhVIkqCBABRCJKgUiSoiRJUQiIYqESIhiwUiIVhBIiBGkCIkRCuAEQVGBEFUCCRMKgQiSoiQCIIsJJQEQKKoagQXRqBZaaVVZDUV0kQdHWEkqQCJCASQiSoFIBJEJJEAiQAiAhJIARIAAkSBCJFiQiwgkTAiyJEQIuEIzCNIYiRmDSJgRJijAiQVChAJIkJJRSICgRAUV2AS29BJAQkKCoopIggFKpRACIJCmhRIUgJSRFECAkCFEgQEgRRAigBEAJIoJhgkIkIshEQI0AIiBFwxEiIDSGBGZi4YEQVwEIkqhiEdFCppdHSjQCmiUTU0FSqCppEqqaimiVVNTQqpV01FCiVdNRTQq6amhQrShU0iVdNRRFqqKKahV0UUi1ZSNQokKRaIgUUSBRRJIEkooQSSgQwSlEwxRCJhURYkxRCJpoF0ZIEqyaFICGhSVQCSIQJEJpBQaaBEEkBBICgRAgJARaNGpEXBopUijSAookBRRopFFwSSNEQFFwiA4ypIkAMEigRKKBEg/9k=`,Mp=`/assets/ember-CtSz0YxR.mp4`,Np=[{name:`blue`,accent:`#3b82f6`,secondary:`#6366f1`},{name:`indigo`,accent:`#6366f1`,secondary:`#8b5cf6`},{name:`violet`,accent:`#8b5cf6`,secondary:`#d946ef`},{name:`teal`,accent:`#14b8a6`,secondary:`#0ea5e9`},{name:`green`,accent:`#22c55e`,secondary:`#14b8a6`},{name:`amber`,accent:`#f59e0b`,secondary:`#f97316`},{name:`rose`,accent:`#f43f5e`,secondary:`#ec4899`},{name:`slate`,accent:`#64748b`,secondary:`#94a3b8`}],Pp=[{id:`aurora`,name:`aurora`},{id:`dunes`,name:`dunes`},{id:`tide`,name:`tide`}],Fp=[{id:`builtin:video:drift`,name:`drift`,url:Ap,poster:kp},{id:`builtin:video:ember`,name:`ember`,url:Mp,poster:jp},{id:`builtin:video:bloom`,name:`bloom`,url:Op,poster:Dp}],Ip=Pp.map(e=>({...e,variants:Np.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:Hp(Up(e.id,t,!1)),lightUrl:Hp(Up(e.id,t,!0))}))})),Lp=[{id:`ridgeline`,name:`ridgeline`},{id:`skyline`,name:`skyline`},{id:`orbit`,name:`orbit`}].flatMap(e=>Np.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:Hp(Wp(e.id,t,!1)),lightUrl:Hp(Wp(e.id,t,!0))}))),Rp=new Map([...Ip.flatMap(e=>e.variants),...Lp].map(e=>[e.id,e])),zp=new Map(Fp.map(e=>[e.id,e]));function Bp(e,t=`dark`){if(zp.has(e))return zp.get(e).url;let n=Rp.get(e)??Rp.get(`builtin:${e.split(`:`)[1]??``}:indigo`);return n?t===`light`?n.lightUrl:n.url:null}function Vp(e){return zp.has(e)}function Hp(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}function Up(e,t,n){return e===`dunes`?Xp(t,n):e===`tide`?Zp(t,n):Yp(t,n)}function Wp(e,t,n){return e===`skyline`?Kp(t,n):e===`orbit`?qp(t,n):Gp(t,n)}function Gp({accent:e,secondary:t},n){let r=$(t,n?`#e8eefc`:`#05070f`,n?.9:.86),i=$(e,n?`#f6f8ff`:`#0b1020`,n?.84:.72),a=$(t,n?`#dbe3f0`:`#0a0f1d`,n?.55:.66),o=$(e,n?`#c3cfdf`:`#060a14`,n?.6:.74),s=n?`#e9eefb`:`#05070d`,c=$(e,n?`#a9b8cc`:`#03050a`,n?.62:.9);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function Kp({accent:e,secondary:t},n){let r=$(t,n?`#e9eefc`:`#07040d`,n?.9:.84),i=$(e,n?`#f4f6ff`:`#100716`,n?.82:.7),a=$(e,n?`#b7c4d6`:`#08050e`,n?.7:.82),o=$(t,n?`#c9d3e2`:`#0b0613`,n?.66:.78),s=[[60,560,110],[190,470,90],[300,620,130],[450,390,100],[570,510,120],[710,330,110],[840,580,150],[1010,450,90],[1120,360,120],[1260,540,110],[1390,420,100],[1510,590,150],[1680,460,120],[1820,520,100]].map(([t,n,r],i)=>`<rect x="${t}" y="${n}" width="${r}" height="${1080-n}" fill="${i%2?a:o}" opacity="0.92"/>`+Array.from({length:5},(a,o)=>`<rect x="${t+14}" y="${n+24+o*34}" width="${Math.max(8,r-28)}" height="9" fill="${e}" opacity="${.16+i%3*.05}"/>`).join(``)).join(``);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function qp({accent:e,secondary:t},n){let r=$(e,n?`#eef3ff`:`#03050d`,n?.88:.9),i=$(t,n?`#f8faff`:`#05030c`,n?.9:.94),a=$(t,e,.35),o=Array.from({length:90},(e,t)=>`<circle cx="${(t*197+83)%1920}" cy="${(t*311+149)%1080}" r="${t%9==0?2.4:1.2}" fill="${n?`#64748b`:`#ffffff`}" opacity="${.18+t%5*.08}"/>`).join(``);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function Jp(e){let t=e.replace(`#`,``),n=t.length===3?t.split(``).map(e=>e+e).join(``):t;return[Number.parseInt(n.slice(0,2),16),Number.parseInt(n.slice(2,4),16),Number.parseInt(n.slice(4,6),16)]}function $(e,t,n){let[r,i,a]=Jp(e),[o,s,c]=Jp(t),l=(e,t)=>Math.round(e+(t-e)*n);return`#${[l(r,o),l(i,s),l(a,c)].map(e=>e.toString(16).padStart(2,`0`)).join(``)}`}function Yp({accent:e,secondary:t},n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}function Xp({accent:e,secondary:t},n){let r=$(t,n?`#fff4e2`:`#120a05`,n?.9:.84),i=$(t,n?`#fff8ee`:`#1c0f07`,n?.82:.7),a=$(e,t,.25),o=$(e,n?`#e2cdae`:`#160b04`,n?.5:.55),s=$(e,n?`#ecdcc2`:`#1a0d05`,n?.6:.7),c=$(e,n?`#d9c1a2`:`#0b0603`,n?.7:.82);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}function Zp({accent:e,secondary:t},n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}var Qp=/\.(mp4|webm|mov|m4v|ogv|mkv|avi|wmv)$/i;function $p(e){return Qp.test(e)}function em({settings:e,theme:t}){let n=e?.backgroundSource??null,r=n?.startsWith(`url:`)?n.slice(4):c(n)?n:null,i=n?.startsWith(`file:`)?n.slice(5):null,a=Me(i),o=n?.startsWith(`builtin:`)?Bp(n,t):r??a,s=r===null?i===null?n!==null&&Vp(n):$p(i):$p(r.split(/[?#]/)[0]);if(!n||!o)return null;let l=`blur(${e?.backgroundBlur??Ve().backgroundBlur}px) saturate(${e?.backgroundSaturation??Ve().backgroundSaturation}%) brightness(${e?.backgroundBrightness??Ve().backgroundBrightness}%)`;return(0,W.jsxs)(tm,{"aria-hidden":!0,children:[s?(0,W.jsx)(rm,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:o,style:{filter:l}}):(0,W.jsx)(nm,{src:o,style:{filter:l}}),(0,W.jsx)(im,{})]})}var tm=C.div`
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
`,nm=C.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,rm=C.video`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,im=C.div`
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(var(--bg-rgb), 0.28), rgba(var(--bg-rgb), 0.5)),
    radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.08), transparent 60%);

    /* The light artwork is drawn pale already, so it only keeps a faint accent glow. */
    html[data-theme="light"] & {
        background: radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.06), transparent 60%);
    }
`;function am({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=D(),s=(0,B.useRef)(null),[c,l]=(0,B.useState)(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return(0,B.useEffect)(()=>{s.current?.focus();let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200),r=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),i()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,r,!0),()=>{window.clearInterval(t),window.removeEventListener(`keydown`,r,!0)}},[n,i]),(0,ho.createPortal)((0,W.jsx)(lm,{onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,W.jsxs)(um,{role:`alertdialog`,"aria-modal":`true`,children:[(0,W.jsx)(dm,{children:o(`protected_folder`)}),(0,W.jsx)(fm,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),(0,W.jsx)(pm,{children:t.map(e=>(0,W.jsxs)(mm,{children:[(0,W.jsx)(hm,{children:e.path}),(0,W.jsx)(gm,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),(0,W.jsx)(_m,{children:om(o,u,r??!1)}),(0,W.jsx)(vm,{children:sm(o,u)}),(0,W.jsx)(ym,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),(0,W.jsxs)(bm,{children:[(0,W.jsx)(xm,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),(0,W.jsx)(Sm,{disabled:c>0,onClick:a,type:`button`,children:c>0?cm(o,u,c):cm(o,u,0)})]})]})}),document.body)}function om(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function sm(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function cm(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var lm=C.div`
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
`,um=C.div`
    width: min(560px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ze}
`,dm=C.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,fm=C.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,pm=C.div`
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
`,mm=C.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,hm=C.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,gm=C.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,_m=C.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,vm=C.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,ym=C.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,bm=C.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,xm=C.button`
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
`,Sm=C.button`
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
`;function Cm({title:e,initial:t,confirmLabel:n,colors:r,initialColor:i,onCancel:a,onConfirm:o}){let s=D(),[c,l]=(0,B.useState)(t),[u,d]=(0,B.useState)(i??r?.[0]?.value),f=(0,B.useRef)(null);(0,B.useEffect)(()=>{f.current?.focus(),f.current?.select()},[]),(0,B.useEffect)(()=>{let e=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),a())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[a]);let p=()=>{let e=c.trim();e.length>0&&o(e,u)};return(0,ho.createPortal)((0,W.jsx)(wm,{onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,W.jsxs)(Tm,{"aria-modal":`true`,role:`dialog`,children:[(0,W.jsx)(Em,{children:e}),(0,W.jsx)(Dm,{"aria-label":e,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),p())},ref:f,value:c}),r&&r.length>0&&(0,W.jsx)(Om,{children:r.map(e=>(0,W.jsx)(km,{"aria-label":e.label,"aria-pressed":e.value===u,$active:e.value===u,$color:e.value,onClick:()=>d(e.value),title:e.label,type:`button`},e.value))}),(0,W.jsxs)(Am,{children:[(0,W.jsx)(jm,{onClick:a,type:`button`,children:s(`cancel`)}),(0,W.jsx)(Mm,{disabled:c.trim().length===0,onClick:p,type:`button`,children:n})]})]})}),document.body)}var wm=C.div`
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
`,Tm=C.div`
    width: min(440px, 100%);
    padding: 20px 22px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-elevated);
    box-shadow: var(--shadow-dialog);
    ${ze}
`,Em=C.h3`
    margin-bottom: 14px;
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
`,Dm=C.input`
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
`,Om=C.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
`,km=C.button`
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
`,Am=C.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 18px;
`,jm=C.button`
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
`,Mm=C(jm)`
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
`;function Nm(){let e=D(),[t,n]=(0,B.useState)(null),r=(0,B.useRef)(null),i=(0,B.useRef)(null);(0,B.useEffect)(()=>(Je(e=>new Promise(t=>{r.current=t,n(e)})),()=>Je(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return(0,B.useEffect)(()=>{if(t===null)return;i.current?.focus();let e=e=>{(e.key===`Escape`||e.key===`Enter`)&&(e.preventDefault(),e.stopPropagation(),a())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[t]),t===null?null:(0,ho.createPortal)((0,W.jsx)(Pm,{onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,W.jsxs)(Fm,{role:`alertdialog`,"aria-modal":`true`,children:[(0,W.jsx)(Im,{children:e(`notice`)}),(0,W.jsx)(Lm,{children:t}),(0,W.jsx)(Rm,{children:(0,W.jsx)(zm,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var Pm=C.div`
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
`,Fm=C.div`
    width: min(440px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ze}
`,Im=C.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,Lm=C.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`,Rm=C.div`
    display: flex;
    justify-content: flex-end;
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
`;function Bm({value:e,onPick:t,onClose:n,allowDefault:r=!0}){let i=D(),a=(0,B.useRef)(null),o=(0,B.useRef)(null),[s,c]=(0,B.useState)(null);return(0,B.useLayoutEffect)(()=>{let e=a.current?.parentElement;if(!e)return;let t=e.getBoundingClientRect();c({top:t.bottom+6,left:t.left})},[]),(0,B.useLayoutEffect)(()=>{if(!s||!o.current)return;let e=o.current.getBoundingClientRect(),t=e.bottom>window.innerHeight-8?Math.max(8,s.top-e.height-12):s.top,n=e.right>window.innerWidth-8?Math.max(8,window.innerWidth-e.width-8):s.left;(t!==s.top||n!==s.left)&&c({top:t,left:n})},[s]),(0,B.useEffect)(()=>{if(!n)return;let e=e=>{e.target?.closest(`[data-icon-menu]`)||n()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,n),window.addEventListener(`resize`,n),document.addEventListener(`scroll`,n,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,n),window.removeEventListener(`resize`,n),document.removeEventListener(`scroll`,n,!0)}},[n]),(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`span`,{ref:a,style:{display:`none`}}),s&&(0,ho.createPortal)((0,W.jsxs)(Vm,{"data-icon-menu":`true`,onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),ref:o,style:{position:`fixed`,top:s.top,left:s.left},children:[Object.keys($s).map(n=>(0,W.jsx)(Hm,{$active:e===n,onClick:()=>t(n),title:n,type:`button`,children:$s[n](16)},n)),(0,W.jsx)(Hm,{onClick:async()=>{let e=await no([`.png`,`.ico`,`.svg`,`.jpg`,`.jpeg`,`.webp`]);e&&t(`file:${e}`)},title:i(`choose_an_image`),type:`button`,children:(0,W.jsx)(mi,{size:13})}),r&&(0,W.jsx)(Hm,{$active:!e,onClick:()=>t(null),title:i(`default`),type:`button`,children:(0,W.jsx)(Oi,{size:12})})]}),document.body)]})}var Vm=C.div`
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
`,Hm=C.button`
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
`,Um=[{bit:256,group:`owner`,action:`read`},{bit:128,group:`owner`,action:`write`},{bit:64,group:`owner`,action:`execute`},{bit:32,group:`group`,action:`read`},{bit:16,group:`group`,action:`write`},{bit:8,group:`group`,action:`execute`},{bit:4,group:`other`,action:`read`},{bit:2,group:`other`,action:`write`},{bit:1,group:`other`,action:`execute`}];function Wm({request:e}){let t=D(),n=(0,B.useRef)(null),r=e.items.length===1,i=e.canUseSystemSheet,[a,o]=(0,B.useState)(`general`),[s,c]=(0,B.useState)(e.items[0]),[l,u]=(0,B.useState)(s.name),[d,f]=(0,B.useState)(th(s,`ReadOnly`)),[p,m]=(0,B.useState)(th(s,`Hidden`)),[g,_]=(0,B.useState)(th(s,`Archive`)),[y,b]=(0,B.useState)(s.unixModeValue??0),[x,S]=(0,B.useState)(!1),[C,w]=(0,B.useState)(null),[T,E]=(0,B.useState)(null),[O,k]=(0,B.useState)(!1),ee=(0,B.useRef)(!1),[A,te]=(0,B.useState)(null),[ne,re]=(0,B.useState)(0),[ie,ae]=(0,B.useState)(``),[j,oe]=(0,B.useState)([]),[M,se]=(0,B.useState)({}),[ce,le]=(0,B.useState)(!1),[ue,de]=(0,B.useState)(!1),[fe,pe]=(0,B.useState)(!1),me=(0,B.useRef)(!1),he=r&&!s.error,N=r&&!s.directory&&!s.error,ge=he&&l.trim()!==s.name,_e=he&&i&&(d!==th(s,`ReadOnly`)||p!==th(s,`Hidden`)||!s.directory&&g!==th(s,`Archive`)),P=he&&!i&&y!==(s.unixModeValue??0),ve=he&&!i&&(P||ce&&s.directory),ye=A!==null&&!Xm(j,A.tags),F=A!==null&&ne!==A.rating,be=A!==null&&ie!==(A.comment??``),xe=A!==null&&!Zm(M,A.colors),Se=ye||F||be||xe,Ce=ge||_e||ve||Se,we=e=>{c(e),u(e.name),f(th(e,`ReadOnly`)),m(th(e,`Hidden`)),_(th(e,`Archive`)),b(e.unixModeValue??0)},Te=async()=>{if(!Ce||x)return!0;S(!0),w(null);try{let e=s.path;if(ge){let n=await z(e,l.trim());if(!n.ok)return w(n.error??t(`could_not_rename_the_entry`)),!1;e=n.path??e}if(_e||ve){let n=await tt({path:e,readOnly:i?d:void 0,hidden:i?p:void 0,archive:i&&!s.directory?g:void 0,unixMode:i?void 0:y,recursive:!i&&s.directory?ce:void 0});if(!n.ok)return w(n.error??t(`could_not_change_the_properties`)),!1;n.info&&(we(n.info),e=n.info.path)}if(Se){if(!await at({path:e,tags:ye?j:void 0,rating:F?ne:void 0,comment:be?ie:void 0,colors:xe?M:void 0}))return w(t(`could_not_change_the_properties`)),!1;te({tags:[...j],rating:ne,comment:ie.length>0?ie:null,editable:!0,allTags:(A?.allTags??[]).map(e=>({...e,color:M[e.name]??e.color})),colors:{...M}})}if(ge&&!_e&&!P){let t=await ut(e);t&&we(t)}return!0}finally{S(!1)}},I=()=>xt(),Ee=async()=>{await Te()&&I()};(0,B.useEffect)(()=>{a===`hashes`&&!ee.current&&N&&(ee.current=!0,k(!0),ct(s.path).then(e=>E(e),()=>E({items:[]})).finally(()=>k(!1)))},[a,N,s.path]),(0,B.useEffect)(()=>{a===`details`&&!me.current&&r&&(me.current=!0,st(s.path).then(e=>{e&&(te(e),re(e.rating),ae(e.comment??``),oe(e.tags),se(e.colors))},()=>void 0))},[a,r,s.path]);let De=async()=>{let e=await ut(s.path);e&&we(e)},Oe=async e=>{if(pe(!1),!he)return;let n=s.path.replace(/[\\/][^\\/]+$/,``),r=v(s.path),i=e===null?null:e.startsWith(`file:`)?e:`icon:${e}`;await Ue(n,r,i)?(c(e=>({...e,iconSource:i})),Le()):w(t(`could_not_change_the_properties`))};return(0,B.useEffect)(()=>{n.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),xt()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[]),(0,ho.createPortal)((0,W.jsx)(rh,{onPointerDown:e=>{e.target===e.currentTarget&&I()},children:(0,W.jsxs)(ih,{role:`dialog`,"aria-modal":`true`,"aria-label":t(`properties`),children:[(0,W.jsx)(ah,{children:r?(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(sh,{disabled:!he,onClick:()=>pe(e=>!e),title:he?t(`change_icon`):void 0,type:`button`,children:(0,W.jsx)(eh,{info:s})}),fe&&(0,W.jsx)(Bm,{allowDefault:!0,onClose:()=>pe(!1),onPick:e=>void Oe(e),value:s.iconSource?.startsWith(`icon:`)?s.iconSource.slice(5):void 0}),(0,W.jsxs)(ch,{children:[(0,W.jsx)(uh,{"aria-label":t(`name`),disabled:!he,onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Enter`&&Ee()},spellCheck:!1,value:l}),(0,W.jsx)(dh,{children:Pa(s.name,s.directory,s.linkTarget,t)})]})]}):(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(sh,{children:(0,W.jsx)(ci,{size:30})}),(0,W.jsxs)(ch,{children:[(0,W.jsx)(lh,{children:t(`count_items`,{count:e.items.length})}),(0,W.jsx)(dh,{children:t(`selection`)})]})]})}),(0,W.jsx)(fh,{}),r&&(0,W.jsxs)(ph,{role:`tablist`,children:[(0,W.jsx)(mh,{$active:a===`general`,onClick:()=>o(`general`),role:`tab`,type:`button`,children:t(`general`)}),(0,W.jsx)(mh,{$active:a===`details`,onClick:()=>o(`details`),role:`tab`,type:`button`,children:t(`details`)}),N&&(0,W.jsx)(mh,{$active:a===`hashes`,onClick:()=>o(`hashes`),role:`tab`,type:`button`,children:t(`hashes`)}),!i&&(0,W.jsx)(mh,{$active:a===`permissions`,onClick:()=>o(`permissions`),role:`tab`,type:`button`,children:t(`permissions`)})]}),(0,W.jsxs)(hh,{children:[r?s.error?(0,W.jsx)(cg,{children:s.error}):a===`general`?(0,W.jsx)(Gm,{info:s,readOnly:d,hidden:p,archive:g,windows:i,editable:he,onRefresh:()=>void De(),onReadOnly:f,onHidden:m,onArchive:_}):a===`details`?(0,W.jsx)(Km,{info:s,editable:he&&A!==null,allTags:A?.allTags??[],tags:j,colors:M,rating:ne,comment:ie,onTags:oe,onColors:se,onRating:re,onComment:ae}):a===`hashes`?(0,W.jsx)(qm,{hashes:T,hashing:O}):(0,W.jsx)(Jm,{info:s,mode:y,recursive:ce,advanced:ue,onAdvanced:de,onRecursive:le,onChange:b}):(0,W.jsx)(ig,{children:e.items.map(e=>(0,W.jsxs)(ag,{children:[(0,W.jsx)(og,{title:e.path,children:e.name}),(0,W.jsx)(sg,{children:e.error?e.error:e.directory?t(`folder`):h(e.size)})]},e.path))}),C&&(0,W.jsx)(cg,{children:C})]}),(0,W.jsx)(fh,{}),(0,W.jsxs)(lg,{children:[i&&(0,W.jsx)(dg,{onClick:()=>void it(e.items.map(e=>e.path)),type:`button`,children:t(`windows_properties`)}),(0,W.jsx)(ug,{}),(0,W.jsx)(fg,{disabled:x,onClick:()=>void Ee(),ref:n,type:`button`,children:t(`ok`)}),(0,W.jsx)(fg,{disabled:x,onClick:I,type:`button`,children:t(`cancel`)}),(0,W.jsx)(fg,{disabled:x||!Ce,onClick:()=>void Te(),type:`button`,children:t(`apply`)})]})]})}),document.body)}function Gm({info:e,readOnly:n,hidden:r,archive:i,windows:a,editable:o,onRefresh:s,onReadOnly:c,onHidden:l,onArchive:u}){let d=D(),f=e.path.slice(0,Math.max(0,e.path.length-e.name.length-1)),p=Math.max(0,e.volumeTotal-e.volumeFree),m=e.volumeTotal>0?p/e.volumeTotal:0;return(0,W.jsxs)(_h,{children:[(0,W.jsxs)(vh,{children:[(0,W.jsx)(yh,{children:d(`general`)}),(0,W.jsx)(bh,{onClick:s,title:d(`refresh`),type:`button`,children:(0,W.jsx)(pi,{size:12})})]}),(0,W.jsxs)(gh,{children:[(0,W.jsx)(Qm,{label:d(`type`),value:Pa(e.name,e.directory,e.linkTarget,d)}),(0,W.jsx)(Qm,{label:d(`location`),value:f,wrap:!0}),(0,W.jsx)(Qm,{label:d(`size`),value:e.size>0?d(`bytes_in_parentheses`,{size:h(e.size),bytes:e.size.toLocaleString()}):`—`}),e.directory&&(0,W.jsx)(Qm,{label:d(`items`),value:d(`count_files_and_folders`,{files:e.fileCount,folders:e.folderCount})}),!e.directory&&e.sizeOnDisk>0&&(0,W.jsx)(Qm,{label:d(`size_on_disk`),value:h(e.sizeOnDisk)}),e.fileSystem&&(0,W.jsx)(Qm,{label:d(`filesystem`),value:e.fileSystem}),e.mountPoint&&(0,W.jsx)(Qm,{label:d(`mount_point`),value:e.mountPoint,wrap:!0}),e.mountSource&&(0,W.jsx)(Qm,{label:d(`mount_source`),value:e.mountSource,wrap:!0}),a?(0,W.jsx)(Qm,{label:d(`attributes`),value:(0,W.jsxs)(qh,{children:[(0,W.jsx)($m,{checked:n,disabled:!o,label:d(`read_only`),onChange:c}),(0,W.jsx)($m,{checked:r,disabled:!o,label:d(`hidden`),onChange:l}),!e.directory&&(0,W.jsx)($m,{checked:i,disabled:!o,label:d(`archive`),onChange:u})]})}):(0,W.jsx)(Qm,{label:d(`attributes`),value:e.attributes.map(e=>nh(d,e)).join(`, `)||`—`}),(0,W.jsx)(Qm,{label:d(`created`),value:(0,W.jsx)(Ym,{value:e.created})}),(0,W.jsx)(Qm,{label:d(`modified`),value:(0,W.jsx)(Ym,{value:e.modified})}),(0,W.jsx)(Qm,{label:d(`accessed`),value:(0,W.jsx)(Ym,{value:e.accessed})})]}),e.volumeTotal>0&&(0,W.jsxs)(Sh,{children:[(0,W.jsxs)(Ch,{children:[(0,W.jsx)(`span`,{children:d(`free_space`)}),(0,W.jsxs)(`span`,{children:[h(e.volumeFree),` / `,h(e.volumeTotal)]})]}),(0,W.jsx)(wh,{children:(0,W.jsx)(Th,{$tone:t(m),$width:Math.round(m*100)})}),(0,W.jsxs)(Eh,{children:[Math.round((1-m)*100),`%`]})]})]})}function Km({info:e,editable:t,allTags:n,tags:r,colors:i,rating:a,comment:o,onTags:s,onColors:c,onRating:l,onComment:u}){let d=D(),[f,p]=(0,B.useState)(``),[m,h]=(0,B.useState)(`#2dd4bf`),g=e=>i[e]??n.find(t=>t.name===e)?.color??`#64748b`,_=[...new Set([...n.map(e=>e.name),...r])].sort((e,t)=>e.localeCompare(t)),v=e=>s(r.includes(e)?r.filter(t=>t!==e):[...r,e]),y=(e,t)=>c({...i,[e]:t}),b=()=>{let e=f.trim();e.length!==0&&(r.includes(e)||s([...r,e]),c({...i,[e]:m}),p(``))};return(0,W.jsxs)(_h,{children:[(0,W.jsx)(vh,{children:(0,W.jsx)(yh,{children:d(`details`)})}),(0,W.jsxs)(gh,{children:[(0,W.jsx)(Qm,{label:d(`type`),value:Pa(e.name,e.directory,e.linkTarget,d)}),(0,W.jsx)(Qm,{label:d(`path`),value:e.path,wrap:!0}),e.linkTarget&&(0,W.jsx)(Qm,{label:d(`link_target`),value:e.linkTarget,wrap:!0}),e.unixMode&&(0,W.jsx)(Qm,{label:d(`permissions`),value:(0,W.jsx)(Yh,{children:e.unixMode})})]}),(0,W.jsxs)(Dh,{children:[(0,W.jsx)(Oh,{children:d(`tags`)}),_.length>0&&(0,W.jsx)(Ah,{children:_.map(e=>{let n=g(e),i=r.includes(e);return(0,W.jsxs)(jh,{children:[(0,W.jsx)(Tc,{ariaLabel:d(`color_of_tag`,{tag:e}),disabled:!t,title:d(`change_this_tag_s_color`),value:n,onChange:t=>y(e,t)}),(0,W.jsxs)(Mh,{$color:n,$ink:Kc(n),$on:i,disabled:!t,onClick:()=>v(e),type:`button`,children:[i&&(0,W.jsx)(Di,{size:10}),(0,W.jsx)(`span`,{children:e})]})]},e)})}),(0,W.jsxs)(kh,{children:[(0,W.jsx)(Tc,{ariaLabel:d(`color_of_the_new_tag`),disabled:!t,title:d(`color_of_the_new_tag`),value:m,onChange:h}),(0,W.jsx)(Nh,{disabled:!t,onChange:e=>p(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),b())},placeholder:d(`new_tag`),value:f}),(0,W.jsxs)(Ph,{disabled:!t||f.trim().length===0,onClick:b,type:`button`,children:[(0,W.jsx)(mi,{size:11}),d(`add`)]})]})]}),(0,W.jsxs)(Dh,{children:[(0,W.jsx)(Oh,{children:d(`rating`)}),(0,W.jsx)(Fh,{children:[1,2,3,4,5].map(e=>(0,W.jsx)(Ih,{$on:e<=a,"aria-label":String(e),disabled:!t,onClick:()=>l(a===e?0:e),type:`button`,children:(0,W.jsx)(ea,{size:16})},e))})]}),(0,W.jsxs)(Dh,{children:[(0,W.jsx)(Oh,{children:d(`comment`)}),(0,W.jsx)(Lh,{disabled:!t,onChange:e=>u(e.target.value),rows:3,spellCheck:!1,value:o})]})]})}function qm({hashes:e,hashing:t}){let n=D(),[r,i]=(0,B.useState)(``);if(t||!e)return(0,W.jsxs)(Xh,{children:[n(`calculating`),`…`]});if(e.error)return(0,W.jsx)(cg,{children:e.error});let a=(e.items??[]).filter(e=>e.value.length>0),o=r.trim().toLowerCase(),s=o.length>0?a.some(e=>e.value.toLowerCase()===o):null;return(0,W.jsxs)(`div`,{children:[(0,W.jsx)(gh,{children:a.map(e=>(0,W.jsx)(Qm,{label:e.name,value:(0,W.jsxs)(Zh,{children:[(0,W.jsx)(Qh,{children:e.value}),(0,W.jsx)($h,{onClick:()=>void navigator.clipboard.writeText(e.value),title:n(`copy`),type:`button`,children:(0,W.jsx)(pa,{size:11})})]}),wrap:!0},e.name))}),(0,W.jsxs)(eg,{children:[(0,W.jsx)(tg,{children:n(`paste_a_hash_to_compare`)}),(0,W.jsx)(ng,{onChange:e=>i(e.target.value),placeholder:`…`,spellCheck:!1,value:r}),s!==null&&(0,W.jsx)(rg,{$ok:s,children:n(s?`hash_matches`:`hash_does_not_match`)})]})]})}function Jm({info:e,mode:t,recursive:n,advanced:r,onAdvanced:i,onRecursive:a,onChange:o}){let s=D(),c=(0,B.useMemo)(()=>Um.map((e,n)=>(t&e.bit)===0?`-`:`rwx`[n%3]).join(``),[t]),l=4|!!e.directory,u=6|!!e.directory,d=[{value:0,label:s(`no_access`)},{value:l,label:s(`view_only`)},{value:u,label:s(`can_view_and_modify`)}],f=e=>Um.filter(t=>t.group===e).reduce((e,n)=>(t&n.bit)===0?e:e|n.bit,0),p=(e,n)=>{let r=Um.filter(t=>t.group===e).reduce((e,t)=>e|t.bit,0);o(t&~r|n&r)};return(0,W.jsxs)(_h,{children:[(0,W.jsx)(vh,{children:(0,W.jsx)(yh,{children:s(`permissions`)})}),(0,W.jsxs)(gh,{children:[(0,W.jsx)(Qm,{label:s(`permissions`),value:(0,W.jsx)(Yh,{children:c})}),e.owner&&(0,W.jsx)(Qm,{label:s(`owner`),value:e.owner}),e.group&&(0,W.jsx)(Qm,{label:s(`group`),value:e.group})]}),(0,W.jsxs)(Dh,{children:[(0,W.jsx)(Oh,{children:s(`permissions`)}),[`owner`,`group`,`other`].map(e=>(0,W.jsxs)(Rh,{children:[(0,W.jsx)(zh,{children:s(e)}),(0,W.jsx)(Bh,{onChange:t=>p(e,Number(t.target.value)),value:f(e),children:d.map(e=>(0,W.jsx)(`option`,{value:e.value,children:e.label},e.value))})]},e))]}),(0,W.jsxs)(Dh,{children:[(0,W.jsxs)(Vh,{onClick:()=>i(!r),type:`button`,children:[(0,W.jsx)(`span`,{children:r?`▾`:`▸`}),s(`advanced_permissions`)]}),r&&(0,W.jsxs)(Hh,{children:[(0,W.jsx)(Wh,{}),(0,W.jsx)(Wh,{children:s(`read`)}),(0,W.jsx)(Wh,{children:s(`write`)}),(0,W.jsx)(Wh,{children:s(`execute`)}),[`owner`,`group`,`other`].map(e=>(0,W.jsxs)(Uh,{children:[(0,W.jsx)(Wh,{children:s(e)}),Um.filter(t=>t.group===e).map(e=>(0,W.jsx)(Wh,{children:(0,W.jsx)(`input`,{checked:(t&e.bit)!==0,onChange:n=>o(n.target.checked?t|e.bit:t&~e.bit),type:`checkbox`})},e.bit))]},e))]})]}),e.directory&&(0,W.jsx)(Dh,{children:(0,W.jsx)($m,{checked:n,label:s(`apply_to_all_subfolders`),onChange:a})})]})}function Ym({value:e}){let t=(0,B.useSyncExternalStore)(za,Ba),n=d(e),r=o(e,t);return(0,W.jsxs)(`span`,{children:[n,r!==n&&(0,W.jsxs)(xh,{children:[` · `,r]})]})}function Xm(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}function Zm(e,t){let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>e[n]===t[n])}function Qm({label:e,value:t,wrap:n=!1}){return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(Gh,{children:e}),(0,W.jsx)(Kh,{$wrap:n,title:typeof t==`string`?t:void 0,children:t})]})}function $m({checked:e,disabled:t=!1,label:n,onChange:r}){return(0,W.jsxs)(Jh,{$disabled:t,children:[(0,W.jsx)(`input`,{checked:e,disabled:t,onChange:e=>r(e.target.checked),type:`checkbox`}),n]})}function eh({info:e}){let t=e.iconSource,n=t?.startsWith(`file:`)?t.slice(5):null,r=Re(n),i=Be(t?null:e.path,e.directory,!0);return t?.startsWith(`icon:`)?(0,W.jsx)(Ma,{name:t.slice(5),size:30}):r?(0,W.jsx)(oh,{alt:``,src:r}):i?(0,W.jsx)(oh,{alt:``,src:i}):e.directory?(0,W.jsx)(ci,{size:30}):(0,W.jsx)(li,{size:30})}function th(e,t){return e.attributes.some(e=>e.toLowerCase()===t.toLowerCase())}function nh(e,t){switch(t.toLowerCase()){case`readonly`:return e(`read_only`);case`hidden`:return e(`hidden`);case`system`:return e(`system`);case`directory`:return e(`folder`);case`archive`:return e(`archive`);case`compressed`:return e(`compressed`);case`encrypted`:return e(`encrypted`);case`reparsepoint`:return e(`link`);case`temporary`:return e(`temporary`);default:return t}}var rh=C.div`
    position: fixed;
    inset: 0;
    z-index: 3400;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.64);
    ${L}
`,ih=C.div`
    display: flex;
    flex-direction: column;
    width: min(540px, 100%);
    max-height: min(760px, 88vh);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ze}
`,ah=C.div`
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    padding: 16px 18px 12px;
`,oh=C.img`
    width: 34px;
    height: 34px;
    object-fit: contain;
`,sh=C.button`    display: grid;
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
`,ch=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    flex: 1;
`,lh=C.div`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,uh=C.input`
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
`,dh=C.div`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,fh=C.hr`
    height: 0;
    margin: 0;
    border: 0;
    border-top: 1px solid var(--border-color);
`,ph=C.div`
    display: flex;
    gap: 2px;
    padding: 8px 18px 0;
`,mh=C.button`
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
`,hh=C.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
`,gh=C.div`
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr);
    gap: 7px 12px;
    padding: 12px 18px 14px;
`,_h=C.div`
    display: flex;
    flex-direction: column;
`,vh=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 18px 0;
`,yh=C.div`
    color: var(--text-muted);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
`,bh=C.button`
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
`,xh=C.span`
    color: var(--text-muted);
`,Sh=C.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 0 18px 14px;
`,Ch=C.div`
    display: flex;
    justify-content: space-between;
    gap: 10px;
    color: var(--text-muted);
    font-size: 11px;
`,wh=C.div`
    height: 6px;
    overflow: hidden;
    border-radius: 3px;
    background: var(--bg-input);
`,Th=C.div`
    height: 100%;
    width: ${({$width:e})=>e}%;
    background: ${({$tone:e})=>e};
    border-radius: 3px;
`,Eh=C.div`
    color: var(--text-muted);
    font-size: 10.5px;
    text-align: right;
`,Dh=C.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,Oh=C.div`
    color: var(--text-muted);
    font-size: 11px;
`,kh=C.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px;
`,Ah=C.div`
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 2px;
`,jh=C.div`
    display: inline-flex;
    align-items: center;
    gap: 3px;
`,Mh=C.button`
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
`,Nh=C.input`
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
`,Ph=C.button`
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
`,Fh=C.div`
    display: flex;
    gap: 2px;
`,Ih=C.button`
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
`,Lh=C.textarea`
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
`,Rh=C.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,zh=C.span`
    flex: 0 0 96px;
    color: var(--text-muted);
    font-size: 11.5px;
`,Bh=C.select`
    flex: 1;
    padding: 4px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
`,Vh=C.button`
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
`,Hh=C.div`
    display: grid;
    grid-template-columns: 96px repeat(3, 1fr);
    gap: 5px 10px;
    margin-top: 6px;
`,Uh=C.div`
    display: contents;
`,Wh=C.div`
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
`,Gh=C.div`
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,Kh=C.div`
    overflow: ${({$wrap:e})=>e?`visible`:`hidden`};
    color: var(--text-primary);
    font-size: 11.5px;
    line-height: 1.5;
    text-overflow: ellipsis;
    ${({$wrap:e})=>e?`overflow-wrap: anywhere;`:`white-space: nowrap;`}
`,qh=C.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    align-items: center;
`,Jh=C.label`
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
`,Yh=C.span`
    font-family: var(--font-mono);
`,Xh=C.p`
    margin: 0;
    padding: 14px 18px;
    color: var(--text-muted);
    font-size: 11.5px;
`,Zh=C.span`
    display: flex;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
`,Qh=C.span`
    min-width: 0;
    overflow-wrap: anywhere;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.45;
`,$h=C.button`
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
`,eg=C.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,tg=C.span`
    color: var(--text-muted);
    font-size: 11px;
`,ng=C.input`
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
`,rg=C.span`
    color: ${({$ok:e})=>e?`#4ade80`:`#fca5a5`};
    font-size: 11px;
    font-weight: 600;
`,ig=C.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-height: 320px;
    overflow-y: auto;
    padding: 10px 18px 12px;
`,ag=C.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 2px 0;
`,og=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,sg=C.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 10.5px;
`,cg=C.p`
    margin: 0;
    padding: 0 18px 12px;
    color: #fca5a5;
    font-size: 11.5px;
`,lg=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
`,ug=C.div`
    flex: 1;
`,dg=C.button`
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
`,fg=C.button`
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
`,pg=`yafm.conflicts.last`;function mg(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function hg({conflicts:e,move:t,defaultAction:n,remember:r,onResolve:i,title:a,subtitle:o}){let s=D(),c=(r?mg(Qa(pg)):null)??mg(n),[l,u]=(0,B.useState)(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&c===`overwrite`?`skip`:c,name:e.suggestedName}]))),f=(0,B.useRef)(null),p=(e,t)=>u(n=>({...n,[e]:{...n[e],...t}})),m=t=>u(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),g=e.every(e=>{let t=l[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return(0,B.useEffect)(()=>{f.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),i(null)):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[i]),(0,ho.createPortal)((0,W.jsx)(_g,{onPointerDown:e=>{e.target===e.currentTarget&&i(null)},children:(0,W.jsxs)(vg,{"aria-label":s(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[(0,W.jsxs)(yg,{children:[(0,W.jsx)(bg,{children:a??s(`copy_conflicts`)}),(0,W.jsx)(xg,{children:o??(0,W.jsxs)(W.Fragment,{children:[s(t?`move_1_item`:`copy_1_item`),` · `,s(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&(0,W.jsxs)(Dg,{children:[(0,W.jsx)(Og,{children:s(`apply_to_all`)}),(0,W.jsx)(Lg,{$on:!1,onClick:()=>m(`overwrite`),type:`button`,children:s(`overwrite`)}),(0,W.jsx)(Lg,{$on:!1,onClick:()=>m(`rename`),type:`button`,children:s(`rename`)}),(0,W.jsx)(Lg,{$on:!1,onClick:()=>m(`skip`),type:`button`,children:s(`skip`)})]}),(0,W.jsx)(Sg,{children:e.map(e=>{let t=l[e.source],n=e.targetModified>0&&e.sourceModified===e.targetModified,r=e.targetCreated>0&&e.sourceCreated===e.targetCreated,i=e.sourceModified>0&&e.targetModified>0&&e.sourceModified<e.targetModified,a=e.sourceModified>0&&e.targetModified>0&&e.sourceModified>e.targetModified,o=e.sourceCreated>0&&e.sourceCreated>e.targetCreated,c=e.sourceCreated>0&&e.targetCreated>0&&e.sourceCreated<e.targetCreated;return(0,W.jsxs)(Cg,{children:[(0,W.jsxs)(wg,{children:[(0,W.jsxs)(Tg,{title:e.source,children:[(0,W.jsx)(gg,{directory:e.directory,path:e.source}),(0,W.jsx)(kg,{children:e.name})]}),(0,W.jsx)(Eg,{children:`→`}),(0,W.jsxs)(Tg,{title:e.destination,children:[(0,W.jsx)(gg,{directory:e.directory,path:e.destination}),(0,W.jsx)(kg,{children:e.name})]}),e.samePath?(0,W.jsx)(jg,{children:s(`this_is_the_same_path`)}):e.sourceModified===0?(0,W.jsx)(Ag,{$older:!1,$newer:!1}):(0,W.jsx)(Ag,{$older:i,$newer:a,children:s(i?`source_is_older`:a?`source_is_newer`:`same_time`)})]}),(0,W.jsxs)(Mg,{children:[(0,W.jsx)(`span`,{}),(0,W.jsx)(Ng,{children:s(`source`)}),(0,W.jsx)(Ng,{children:s(`destination`)}),(0,W.jsxs)(Pg,{children:[s(`modified`),n&&(0,W.jsxs)(W.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,W.jsx)(Fg,{$new:a,children:d(e.sourceModified)}),(0,W.jsx)(Fg,{$new:i,children:e.targetModified>0?d(e.targetModified):`—`}),(0,W.jsxs)(Pg,{children:[s(`created`),r&&(0,W.jsxs)(W.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,W.jsx)(Fg,{$new:o,children:d(e.sourceCreated)}),(0,W.jsx)(Fg,{$new:c,children:e.targetCreated>0?d(e.targetCreated):`—`}),!e.directory&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(Pg,{children:s(`size`)}),(0,W.jsx)(Fg,{$new:e.sourceSize>e.targetSize,children:h(e.sourceSize)}),(0,W.jsx)(Fg,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?h(e.targetSize):`—`})]})]}),(0,W.jsxs)(Ig,{children:[(0,W.jsx)(Lg,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>p(e.source,{action:`overwrite`}),type:`button`,children:s(`overwrite`)}),(0,W.jsx)(Lg,{$on:t.action===`rename`,onClick:()=>p(e.source,{action:`rename`}),type:`button`,children:s(`rename`)}),(0,W.jsx)(Lg,{$on:t.action===`skip`,onClick:()=>p(e.source,{action:`skip`}),type:`button`,children:s(`skip`)})]}),t.action===`rename`&&(0,W.jsxs)(Rg,{children:[(0,W.jsx)(`input`,{onChange:t=>p(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),(0,W.jsx)(zg,{onClick:()=>p(e.source,{name:e.suggestedName}),type:`button`,children:s(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&(0,W.jsx)(jg,{children:s(`replace_the_whole_folder`)})]},e.source)})}),(0,W.jsxs)(Bg,{children:[(0,W.jsx)(Vg,{}),(0,W.jsx)(Hg,{onClick:()=>i(null),type:`button`,children:s(`cancel`)}),(0,W.jsx)(Hg,{$primary:!0,disabled:!g,onClick:()=>{if(!g)return;let t=new Set,n=e.map(e=>{let n=l[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(r&&t.size===1){let[e]=[...t];$a(pg,e)}i(n)},ref:f,type:`button`,children:s(`ok`)})]})]})}),document.body)}function gg({path:e,directory:t}){let n=Be(e??null,t);return n?(0,W.jsx)(`img`,{alt:``,height:22,src:n,width:22}):t?(0,W.jsx)(ci,{size:22}):(0,W.jsx)(li,{size:22})}var _g=C.div`
    position: fixed;
    inset: 0;
    z-index: 3450;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.64);
    ${L}
`,vg=C.div`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ze}
`,yg=C.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 15px 18px 10px;
`,bg=C.div`
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
`,xg=C.div`
    color: var(--text-muted);
    font-size: 10.5px;
`,Sg=C.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 0 18px 12px;
`,Cg=C.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,wg=C.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,Tg=C.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
`,Eg=C.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 12px;
`,Dg=C.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 18px 10px;
`,Og=C.span`
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 9.5px;
`,kg=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ag=C.span`
    flex: 0 0 auto;
    margin-left: auto;
    color: ${({$older:e,$newer:t})=>e?`#fbbf24`:t?`#4ade80`:`var(--text-muted)`};
    font-size: 9.5px;
    font-weight: ${({$newer:e})=>e?600:400};
`,jg=C.span`
    flex: 1;
    color: #fbbf24;
    font-size: 9.5px;
    text-align: right;
`,Mg=C.div`
    display: grid;
    grid-template-columns: 62px minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 8px;
    padding-left: 22px;
`,Ng=C.span`
    color: var(--text-muted);
    font-size: 9px;
    text-transform: uppercase;
`,Pg=C.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,Fg=C.span`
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
`,Ig=C.div`
    display: flex;
    gap: 4px;
    padding-left: 22px;
`,Lg=C.button`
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
`,Rg=C.div`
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
`,zg=C.button`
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
`,Bg=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,Vg=C.div`
    flex: 1;
`,Hg=C.button`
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
`;function Ug(){let e=D(),[t,n]=(0,B.useState)(null);(0,B.useEffect)(()=>Kt(`fs.elevation.ask`,e=>n(e)),[]);let r=e=>{let r=t;n(null),r&&T.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`shortcut`:return e(`create_shortcut`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return(0,W.jsx)(Ke,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function Wg(){let e=D(),[t,n]=(0,B.useState)(null),[r,i]=(0,B.useState)(``),a=(0,B.useRef)(null),o=(0,B.useRef)(null);(0,B.useEffect)(()=>(I((e,t)=>new Promise(r=>{a.current=r,i(``),n({archive:e,wrong:t})})),()=>I(null)),[]),(0,B.useEffect)(()=>{t&&window.setTimeout(()=>o.current?.focus(),0)},[t]);let s=e=>{let t=a.current;a.current=null,n(null),t?.(e)};if(!t)return null;let c=()=>{r.length>0&&s(r)};return(0,ho.createPortal)((0,W.jsx)(Gg,{onPointerDown:e=>{e.target===e.currentTarget&&s(null)},children:(0,W.jsxs)(Kg,{role:`dialog`,"aria-modal":`true`,children:[(0,W.jsx)(qg,{children:e(`archive_password`)}),(0,W.jsx)(Jg,{children:t.wrong?e(`that_password_did_not_open_the_archive_try_again`):e(`this_archive_is_encrypted_enter_its_password`)}),(0,W.jsx)(Yg,{title:t.archive,children:t.archive}),(0,W.jsx)(Xg,{onChange:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),c()):e.key===`Escape`&&(e.preventDefault(),s(null))},ref:o,spellCheck:!1,type:`password`,value:r}),(0,W.jsxs)(Zg,{children:[(0,W.jsx)(Qg,{onClick:()=>s(null),type:`button`,children:e(`cancel`)}),(0,W.jsx)($g,{disabled:r.length===0,onClick:c,type:`button`,children:e(`ok`)})]})]})}),document.body)}var Gg=C.div`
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
`,Kg=C.div`
    width: min(430px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ze}
`,qg=C.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,Jg=C.p`
    margin: 0 0 8px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Yg=C.div`
    margin-bottom: 10px;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Xg=C.input`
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
`,Zg=C.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 16px;
`,Qg=C.button`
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
`,$g=C(Qg)`
    border-color: rgba(var(--accent-rgb), 0.45);
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--text-primary);
`;function e_({query:e,mode:t,matchCase:n,regex:r,total:i,current:a,focusToken:o,compact:s=!1,placeholder:c,onQuery:l,onPrevious:u,onNext:d,onMatchCase:f,onRegex:p,onMode:m,onClose:h,onSelectMatches:g}){let _=D(),v=(0,B.useRef)(null),y=c??_(`search_this_folder`);(0,B.useEffect)(()=>{let e=v.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[o]);let b=e=>{e(),v.current?.focus()};return(0,W.jsxs)(t_,{children:[(0,W.jsx)(di,{}),(0,W.jsx)(n_,{"aria-label":y,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?u():d()),e.key===`Escape`&&(e.preventDefault(),h())},placeholder:y,ref:v,spellCheck:!1,value:e}),!s&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(r_,{children:i===0?`0/0`:`${a+1}/${i}`}),g&&(0,W.jsx)(i_,{disabled:i===0,onClick:g,title:_(`select_all_matches`),type:`button`,children:(0,W.jsx)(Di,{size:12})}),(0,W.jsx)(i_,{$chevron:!0,onClick:()=>b(u),title:_(`previous_match_shift_enter`),type:`button`,children:(0,W.jsx)(_i,{size:12})}),(0,W.jsx)(i_,{$chevron:!0,$down:!0,onClick:()=>b(d),title:_(`next_match_enter`),type:`button`,children:(0,W.jsx)(_i,{size:12})})]}),(0,W.jsx)(a_,{$on:n,onClick:()=>b(f),title:_(`match_case`),type:`button`,children:`Aa`}),(0,W.jsx)(a_,{$on:r,onClick:()=>b(p),title:_(`regular_expression`),type:`button`,children:`.*`}),!s&&(0,W.jsx)(o_,{$on:t===`hide`,onClick:()=>b(m),title:_(t===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:t===`hide`?(0,W.jsx)(Ai,{size:12}):(0,W.jsx)(ki,{size:12})}),(0,W.jsx)(i_,{onClick:h,title:_(`close_search_esc`),type:`button`,children:(0,W.jsx)(Oi,{size:12})})]})}var t_=C.div`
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
`,n_=C.input`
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
`,r_=C.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,i_=C.button`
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
`,a_=C.button`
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
`,o_=C(a_)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function s_({path:e,label:t,icon:n,focusToken:r,onNavigate:i,onContextMenu:a}){let o=D(),s=Vn(),[c,l]=(0,B.useState)(!1),[u,d]=(0,B.useState)(``),[f,p]=(0,B.useState)([]),[m,h]=(0,B.useState)(0),[g,_]=(0,B.useState)(null),[v,y]=(0,B.useState)(null),[b,x]=(0,B.useState)(null),S=(0,B.useRef)(null),C=(0,B.useRef)(null),w=(0,B.useRef)(0);(0,B.useEffect)(()=>{if(!Hl(e)){x(null);return}let t=Ul(e);if(!t){x(null);return}let n=!0;return Il().then(e=>{if(!n)return;let r=e.find(e=>e.id===t.deviceId),i=r?.shares.find(e=>e.id===t.shareId);x({device:r?.name??t.deviceId,share:i?.name??t.shareId})},()=>n&&x(null)),()=>{n=!1}},[e]),(0,B.useEffect)(()=>{c||d(e.replace(/\\/g,`/`))},[e,c]),(0,B.useEffect)(()=>{r&&r!==w.current&&(w.current=r,d(e.replace(/\\/g,`/`)),l(!0))},[r,e]),(0,B.useEffect)(()=>{c&&S.current?.select()},[c]),(0,B.useEffect)(()=>{if(!c)return;let e=()=>l(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[c]);let T=()=>{d(e.replace(/\\/g,`/`)),l(!0)},E=t=>{let n=u.trim(),r=!!(t?.ctrlKey||t?.metaKey);l(!1),n.length>0&&(n!==e||r)&&i(n,r)};(0,B.useEffect)(()=>{if(!c){p([]);return}let e=d_(u);if(!e){p([]);return}let t=!1,n=window.setTimeout(()=>{Xe(e.parent,!1).then(n=>{if(t)return;let r=e.prefix.toLowerCase(),i=n.entries.filter(e=>e.isDirectory&&e.name.toLowerCase().startsWith(r)).sort((e,t)=>e.name.localeCompare(t.name)).slice(0,40).map(e=>({name:e.name,path:e.fullPath}));p(i),h(0)},()=>{t||p([])})},120);return()=>{t=!0,window.clearTimeout(n)}},[u,c]);let O=(e,t=!1)=>{l(!1),i(e.path,t)};if((0,B.useLayoutEffect)(()=>{if(!c){_(null);return}let e=()=>{let e=C.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);_({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[c]),c)return(0,W.jsxs)(__,{onPointerDown:e=>e.stopPropagation(),ref:C,children:[(0,W.jsxs)(x_,{children:[(0,W.jsx)(`input`,{onChange:e=>d(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&f.length>0)e.preventDefault(),h(e=>(e+1)%f.length);else if(e.key===`ArrowUp`&&f.length>0)e.preventDefault(),h(e=>(e-1+f.length)%f.length);else if(e.key===`Tab`&&f.length>0){e.preventDefault();let t=f[Math.min(m,f.length-1)];d(`${t.path.replace(/\\/g,`/`)}/`)}else e.key===`Enter`?f.length>0?O(f[Math.min(m,f.length-1)],e.ctrlKey||e.metaKey):E(e):e.key===`Escape`&&(f.length>0?p([]):l(!1))},ref:S,spellCheck:!1,value:u}),(0,W.jsx)(S_,{onClick:()=>l(!1),title:o(`cancel`),type:`button`,children:(0,W.jsx)(Oi,{size:12})}),(0,W.jsx)(S_,{$apply:!0,onClick:E,onPointerDown:e=>e.stopPropagation(),title:o(`open_this_path`),type:`button`,children:(0,W.jsx)(Di,{size:14})})]}),f.length>0&&g&&(0,ho.createPortal)((0,W.jsx)(v_,{onPointerDown:e=>e.stopPropagation(),style:{left:g.left,top:g.top,width:g.width},children:f.map((e,t)=>(0,W.jsxs)(y_,{$active:t===m,onClick:t=>O(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>h(t),type:`button`,children:[(0,W.jsx)(rl,{isDirectory:!0,name:e.name,path:e.path,size:14}),(0,W.jsx)(b_,{children:e.name})]},e.path))}),document.body)]});let k=t?[{label:t,path:e,icon:n}]:c_(e,b)??u_(e,s.places);return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(f_,{onClick:T,title:o(`click_to_type_a_path`),children:k.map((t,n)=>(0,W.jsxs)(p_,{$last:n===k.length-1,children:[n>0&&(0,W.jsx)(h_,{children:(0,W.jsx)(_i,{size:9})}),(0,W.jsxs)(g_,{onClick:n=>{n.stopPropagation();let r=n.ctrlKey||n.metaKey;(r||t.path!==e)&&i(t.path,r)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),a?a(t.path,e.clientX,e.clientY):y({x:e.clientX,y:e.clientY,path:t.path})},type:`button`,children:[t.place?(0,W.jsx)(m_,{children:(0,W.jsx)(ic,{place:t.place,size:13})}):t.icon&&(0,W.jsx)(m_,{children:t.icon}),t.label]})]},t.path))}),v&&(0,W.jsx)(_o,{items:[{label:o(`open`),icon:(0,W.jsx)(gi,{size:14}),onSelect:()=>i(v.path)},{label:o(`open_in_new_tab`),icon:(0,W.jsx)(mi,{size:14}),onSelect:()=>i(v.path,!0)},{label:o(`copy_as_path`),icon:(0,W.jsx)(pa,{size:14}),separatorBefore:!0,onSelect:()=>void navigator.clipboard.writeText(v.path)},...bp(v.path)?[{label:o(`open_with`),icon:(0,W.jsx)(zi,{size:14}),onSelect:()=>void pt(v.path)},{label:o(`properties`),icon:(0,W.jsx)(vi,{size:14}),onSelect:()=>void ft([v.path])}]:[]],onClose:()=>y(null),x:v.x,y:v.y})]})}function c_(e,t){let n=Ul(e);if(!n)return null;let r=Wl(n.deviceId,n.shareId),i=[{label:t?.device??n.deviceId,path:r,icon:(0,W.jsx)(sa,{size:13})},{label:t?.share??n.shareId,path:r}],a=r;for(let e of n.path.split(`/`).filter(Boolean))a=`${a}/${encodeURIComponent(e)}`,i.push({label:e,path:a});return i}function l_(e){let t=e.includes(`\\`)?`\\`:`/`,n=e.split(/[\\/]/).filter(e=>e.length>0),r=[],i=t===`\\`?``:`/`;return n.forEach((e,n)=>{i=t===`\\`?n===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`:i===`/`?`/${e}`:`${i}/${e}`,r.push({label:e,path:i})}),r}function u_(e,t){let r=l_(e),i=-1,a=null;for(let e of Object.values(t)){if(e.name.trim().length===0)continue;let t=r.findIndex(t=>n(t.path,e.path));t>i&&(i=t,a=e)}return a&&i>=0&&r.splice(0,i+1,{label:a.name,path:r[i].path,place:a}),r}function d_(e){if(bp(e)||Hl(e))return null;let t=Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var f_=C.div`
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
`,p_=C.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,m_=C.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,h_=C.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,g_=C.button`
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
`,__=C.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,v_=C.div`
    position: fixed;
    z-index: 2600;
    max-height: 280px;
    padding: 4px;
    overflow-y: auto;
    ${go}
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
`,y_=C.button`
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
`,b_=C.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,x_=C.div`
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
`,S_=C.button`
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
`;function C_({places:e,drives:r,recent:i,recentLimit:a,currentPath:o,activeKind:s,homePath:c=``,version:l=0,historyVersion:d=0,hiddenViews:f=[],hiddenPanels:p=[],asideRef:m,onNavigate:g,onOpenView:_}){let[y,b]=(0,B.useState)([]),x=D(),[S,C]=(0,B.useState)(null),w=Vn();(0,B.useEffect)(()=>{_e().then(e=>{C(e),b(tc(e).filter(e=>e.pinned))},()=>{C(null),b([])})},[l]),(0,B.useEffect)(()=>{if(!T.available)return;let e=y.filter(e=>e.kind===`home`||e.kind===`folder`).map(e=>e.path||c).filter(e=>e.length>0);return T.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>T.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[y,c]);let E=t=>t.id===`quick`?e:(t.places??[]).map(t=>{let r=e.find(e=>n(e.path,t));return{name:S?.placeNames?.[t]??r?.name??(v(t)||t),path:t,kind:`folder`,icon:r?.icon??S?.placeIcons?.[t]??null}}),O=s===`files`;return(0,W.jsxs)(j_,{ref:m,onKeyDown:e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},children:[(0,W.jsxs)(M_,{children:[!f.includes(`home`)&&(0,W.jsxs)(L_,{$active:s===`home`,"data-sidebar-active":s===`home`?`true`:void 0,onClick:e=>_(`home`,yn(e)),title:x(`overview`),type:`button`,children:[(0,W.jsx)(Ki,{}),(0,W.jsx)(z_,{children:x(`overview`)})]}),!f.includes(`recycle`)&&(0,W.jsxs)(L_,{$active:s===`recycle`,"data-sidebar-active":s===`recycle`?`true`:void 0,onClick:e=>_(`recycle`,yn(e)),title:x(`recycle_bin`),type:`button`,children:[(0,W.jsx)(Ei,{}),(0,W.jsx)(z_,{children:x(`recycle_bin`)})]}),!f.includes(`gallery`)&&(0,W.jsxs)(L_,{$active:s===`gallery`,"data-sidebar-active":s===`gallery`?`true`:void 0,onClick:e=>_(`gallery`,yn(e)),title:x(`gallery`),type:`button`,children:[(0,W.jsx)(Pi,{}),(0,W.jsx)(z_,{children:x(`gallery`)})]}),!f.includes(`history`)&&(0,W.jsxs)(L_,{$active:s===`history`,"data-sidebar-active":s===`history`?`true`:void 0,onClick:e=>_(`history`,yn(e)),title:x(`history`),type:`button`,children:[(0,W.jsx)(Si,{}),(0,W.jsx)(z_,{children:x(`history`)})]})]}),y.filter(e=>!p.includes(e.kind)).map(e=>(0,W.jsxs)(P_,{children:[(0,W.jsxs)(L_,{as:`div`,$active:!1,children:[(0,W.jsx)(R_,{children:(0,W.jsx)(rc,{panel:e,size:16})}),(0,W.jsx)(z_,{children:x(e.title)})]}),(0,W.jsx)(F_,{children:(0,W.jsxs)(I_,{children:[e.kind===`quick`&&E(e).map(e=>(0,W.jsxs)(L_,{$active:O&&n(o,e.path),"data-sidebar-active":O&&n(o,e.path)?`true`:void 0,onClick:t=>g(e.path,yn(t)),title:e.path,type:`button`,children:[(0,W.jsx)(ic,{place:e}),(0,W.jsx)(z_,{children:e.name})]},e.path)),e.kind===`recent`&&i.slice(0,a).map(e=>{let t=Hn(w,e.path);return(0,W.jsxs)(L_,{$active:O&&n(o,e.path),onClick:t=>e.isDirectory?g(e.path,yn(t)):void N(e.path),title:e.path,type:`button`,children:[t&&w.useIcons?(0,W.jsx)(ic,{place:t}):(0,W.jsx)(rl,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,W.jsx)(z_,{children:t?.name||e.name})]},e.path)}),e.kind===`frequent`&&(0,W.jsx)(E_,{historyVersion:d,onNavigate:g}),e.kind===`drives`&&r.map(e=>{let r=e.totalSize>0?1-e.freeSpace/e.totalSize:0;return(0,W.jsxs)(L_,{$active:O&&n(o,e.name),onClick:t=>g(e.name,yn(t)),title:e.name,type:`button`,children:[(0,W.jsx)(ui,{}),(0,W.jsxs)(z_,{children:[u(e),(0,W.jsxs)(B_,{children:[h(e.freeSpace),` free`]}),(0,W.jsx)(V_,{children:(0,W.jsx)(H_,{$used:r,$tone:t(r)})})]})]},e.name)}),e.kind===`favorites`&&(0,W.jsx)(O_,{favorites:S?.favorites??[],onNavigate:g}),e.kind===`share`&&(0,W.jsx)(D_,{onNavigate:g}),(e.kind===`home`||e.kind===`folder`)&&(0,W.jsx)(k_,{onNavigate:g,path:e.path||c})]})})]},e.id)),!f.includes(`settings`)&&(0,W.jsx)(N_,{children:(0,W.jsxs)(L_,{$active:s===`settings`,"data-sidebar-active":s===`settings`?`true`:void 0,onClick:e=>_(`settings`,yn(e)),title:x(`settings`),type:`button`,children:[(0,W.jsx)(vi,{}),(0,W.jsx)(z_,{children:x(`settings`)})]})})]})}var w_=10,T_=40;function E_({historyVersion:e=0,onNavigate:t}){let n=D(),[r,i]=(0,B.useState)(null),a=Vn();return(0,B.useEffect)(()=>{ue().then(i,()=>i([]))},[e]),(r??[]).slice(0,15).map(e=>{let r=Hn(a,e.path);return(0,W.jsxs)(L_,{$active:!1,onClick:n=>t(e.path,yn(n)),title:b(n,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),type:`button`,children:[r&&a.useIcons?(0,W.jsx)(ic,{place:r}):(0,W.jsx)(rl,{isDirectory:!0,name:e.name,path:e.path,size:18}),(0,W.jsx)(z_,{children:r?.name||e.name})]},e.path)})}function D_({onNavigate:e}){let t=D(),[n,r]=(0,B.useState)(null);(0,B.useEffect)(()=>{Il().then(r,()=>r([]))},[]),(0,B.useEffect)(()=>T.on(e=>{e.type===`share.peers`&&Il().then(r,()=>void 0)}),[]);let i=(n??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return i.length===0?(0,W.jsx)(L_,{as:`div`,$active:!1,children:(0,W.jsx)(z_,{children:t(`nothing_is_shared_yet`)})}):(0,W.jsx)(W.Fragment,{children:i.map(({peer:t,share:n})=>(0,W.jsxs)(L_,{$active:!1,onClick:r=>e(Wl(t.id,n.id),yn(r)),title:`${t.name} · ${n.name}`,type:`button`,children:[(0,W.jsx)(sa,{size:16}),(0,W.jsxs)(z_,{children:[n.name,(0,W.jsx)(B_,{children:t.name})]})]},`${t.id}:${n.id}`))})}function O_({favorites:e,onNavigate:t}){let n=D(),r=Vn();return e.length===0?(0,W.jsx)(L_,{as:`div`,$active:!1,children:(0,W.jsx)(z_,{children:n(`no_favorites_yet`)})}):(0,W.jsx)(W.Fragment,{children:e.map(e=>{let n=Hn(r,e.path);return(0,W.jsxs)(L_,{$active:!1,onClick:n=>e.isDirectory?t(e.path,yn(n)):void N(e.path),title:e.path,type:`button`,children:[n&&r.useIcons?(0,W.jsx)(ic,{place:n}):(0,W.jsx)(rl,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,W.jsx)(z_,{children:n?.name||e.name})]},e.path)})})}function k_({path:e,onNavigate:t}){let[r,i]=(0,B.useState)(null);(0,B.useEffect)(()=>{e&&(i(null),Xe(e,!1).then(i,()=>i(null)))},[e]),(0,B.useEffect)(()=>{if(e&&T.available)return Kt(`fs.changed`,t=>{typeof t?.path==`string`&&n(t.path,e)&&Xe(e,!1).then(i,()=>void 0)})},[e]);let a=r?.entries??[],o=a.filter(e=>e.isDirectory).slice(0,w_),s=a.filter(e=>!e.isDirectory).slice(0,T_);return(0,W.jsxs)(W.Fragment,{children:[o.map(e=>(0,W.jsx)(A_,{entry:e,onNavigate:t},e.fullPath)),s.map(e=>(0,W.jsx)(A_,{entry:e,onNavigate:t},e.fullPath))]})}function A_({entry:e,onNavigate:t}){let n=Vn(),r=Hn(n,e.fullPath);return(0,W.jsxs)(L_,{$active:!1,onClick:n=>e.isDirectory?t(e.fullPath,yn(n)):void N(e.fullPath),title:e.fullPath,type:`button`,children:[r&&n.useIcons?(0,W.jsx)(ic,{place:r}):(0,W.jsx)(rl,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:18}),(0,W.jsx)(z_,{children:r?.name||e.name})]})}var j_=C.aside`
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

    &:not(:hover):not(:focus-within) ${()=>B_},
    &:not(:hover):not(:focus-within) ${()=>V_} {
        display: none;
    }

    &:hover span,
    &:focus-within span {
        opacity: 1;
    }
`,M_=C.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,N_=C(M_)`
    margin-top: auto;
`,P_=C.div`
    display: flex;
    flex-direction: column;
`,F_=C.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${j_}:hover ${P_}:hover > &,
    ${j_}:focus-within ${P_}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,I_=C.div`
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
`,L_=C.button`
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
`,R_=C.span`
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
`,z_=C.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,B_=C.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,V_=C.span`
    display: block;
    width: 100%;
    height: 3px;
    margin-top: 1px;
    border-radius: 2px;
    background: rgba(148, 163, 184, 0.18);
    overflow: hidden;
`,H_=C.span`
    display: block;
    width: ${({$used:e})=>Math.min(Math.max(e,0),1)*100}%;
    height: 100%;
    border-radius: 2px;
    background: ${({$tone:e})=>e};
`;function U_({tabs:e,onRestore:t,open:n,onOpenChange:r,shortcut:i=``}){let a=D(),o=Ep(),s=(0,B.useRef)(null),c=r;return(0,B.useEffect)(()=>{if(!n)return;let e=e=>{s.current?.contains(e.target)||c(!1)},t=()=>c(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[n]),(0,W.jsxs)(W_,{ref:s,children:[(0,W.jsx)(G_,{$active:n,"data-shortcut":i||void 0,onClick:()=>c(!n),title:a(`recently_closed_tabs`),type:`button`,children:(0,W.jsx)(Ci,{size:15})}),n&&(0,W.jsxs)(K_,{children:[(0,W.jsxs)(q_,{children:[(0,W.jsxs)(J_,{children:[(0,W.jsx)(Ci,{size:12}),a(`recently_closed_tabs`)]}),(0,W.jsx)(Y_,{onClick:()=>c(!1),title:a(`close`),type:`button`,children:(0,W.jsx)(Oi,{size:10})})]}),e.length===0?(0,W.jsx)(tv,{children:a(`no_recently_closed_tabs`)}):(0,W.jsx)(X_,{children:[...e].reverse().map((n,r)=>{let i=e.length-1-r,a=Sp(n);return(0,W.jsxs)(Z_,{onClick:()=>{c(!1),t(i)},title:n,type:`button`,children:[(0,W.jsx)(wp,{location:n}),(0,W.jsxs)(Q_,{children:[(0,W.jsx)($_,{children:o(n)}),(0,W.jsx)(ev,{children:a?o(n):n})]})]},`${i}-${n}`)})})]})]})}var W_=C.div`
    position: relative;
    display: flex;
`,G_=C.button`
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
`,K_=C.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 390px;
    max-height: 440px;
    overflow: hidden;
    ${go}
    ${xe}
`,q_=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,J_=C.span`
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
`,Y_=C.button`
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
`,X_=C.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
`,Z_=C.button`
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
`,Q_=C.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,$_=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ev=C.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,tv=C.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`;function nv({tabs:e,groups:t,savedGroups:n,onSelect:r,onRestoreGroup:i,onOpenHistory:a,open:o,onOpenChange:s}){let c=D(),l=(0,B.useRef)(null),u=s;return(0,B.useEffect)(()=>{if(!o)return;let e=e=>{l.current?.contains(e.target)||u(!1)},t=()=>u(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[o]),(0,W.jsxs)(iv,{ref:l,children:[(0,W.jsx)(av,{$active:o,onClick:()=>u(!o),title:c(`all_tabs`),type:`button`,children:(0,W.jsx)(wi,{size:15})}),o&&(0,W.jsxs)(ov,{children:[(0,W.jsxs)(sv,{children:[(0,W.jsxs)(cv,{children:[(0,W.jsx)(wi,{size:12}),c(`all_tabs`)]}),(0,W.jsx)(lv,{onClick:()=>u(!1),title:c(`close`),type:`button`,children:(0,W.jsx)(Oi,{size:10})})]}),(0,W.jsxs)(uv,{children:[(0,W.jsx)(dv,{children:c(`open_tabs`)}),e.map(e=>{let n=e.groupId?t.find(t=>t.id===e.groupId):void 0;return(0,W.jsxs)(fv,{onClick:()=>{u(!1),r(e.id)},title:e.path||e.title,type:`button`,children:[(0,W.jsx)(pv,{children:(0,W.jsx)(rv,{tab:e})}),(0,W.jsxs)(mv,{children:[(0,W.jsxs)(hv,{children:[e.pinned&&(0,W.jsx)(gv,{children:(0,W.jsx)(yi,{size:9})}),e.title]}),(0,W.jsxs)(vv,{children:[n&&(0,W.jsxs)(yv,{children:[(0,W.jsx)(bv,{$color:n.color}),n.name]}),(0,W.jsx)(_v,{children:e.path})]})]})]},e.id)}),(0,W.jsx)(dv,{children:c(`saved_groups`)}),n.length===0?(0,W.jsx)(Sv,{children:c(`no_closed_groups`)}):n.map((e,t)=>(0,W.jsxs)(fv,{onClick:()=>{u(!1),i(t)},title:`${e.name} (${e.count})`,type:`button`,children:[(0,W.jsx)(pv,{children:(0,W.jsx)(xv,{$color:e.color})}),(0,W.jsxs)(mv,{children:[(0,W.jsx)(hv,{children:e.name}),(0,W.jsx)(_v,{children:b(c,e.count,`k_1_item`,`count_items`)})]})]},`${e.name}-${t}`))]}),(0,W.jsxs)(Cv,{onClick:e=>{u(!1),a(e.ctrlKey||e.metaKey)},title:c(`history`),type:`button`,children:[(0,W.jsx)(Si,{size:14}),c(`history`)]})]})]})}function rv({tab:e}){switch(e.kind){case`home`:return(0,W.jsx)(si,{size:13});case`settings`:return(0,W.jsx)(vi,{size:13});case`recycle`:return(0,W.jsx)(Ei,{size:13});case`gallery`:return(0,W.jsx)(Pi,{size:13});case`history`:return(0,W.jsx)(Si,{size:13});default:return e.archive?(0,W.jsx)(Li,{size:13}):(0,W.jsx)(ci,{size:13})}}var iv=C.div`
    position: relative;
    display: flex;
`,av=C.button`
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
`,ov=C.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 390px;
    max-height: min(70vh, 520px);
    overflow: hidden;
    ${go}
    ${xe}
`,sv=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,cv=C.span`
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
`,lv=C.button`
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
`,uv=C.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
`,dv=C.span`
    padding: 9px 12px 5px;
    font-size: 9px;
    font-weight: 600;
    color: var(--text-muted);
    letter-spacing: 0.08em;
    text-transform: uppercase;
`,fv=C.button`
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
`,pv=C.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-muted);
`,mv=C.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,hv=C.span`
    display: flex;
    align-items: center;
    gap: 5px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,gv=C.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--accent-primary);
`,_v=C.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,vv=C.span`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,yv=C.span`
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 10px;
    white-space: nowrap;
`,bv=C.span`
    width: 7px;
    height: 7px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$color:e})=>e};
`,xv=C.span`
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
`,Sv=C.p`
    padding: 12px 12px 16px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Cv=C.button`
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
`,wv=C.span`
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
`;function Tv({tasks:e,onClear:t,open:n,onOpenChange:r,shortcut:i=``}){let a=D(),o=(0,B.useRef)(null),s=e.filter(e=>e.state===`running`).length,c=e.length;return(0,B.useEffect)(()=>{if(!n)return;let e=e=>{o.current?.contains(e.target)||r(!1)},t=()=>r(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[n,r]),(0,W.jsxs)(Dv,{ref:o,children:[(0,W.jsxs)(Ov,{$active:n,"data-shortcut":i||void 0,onClick:()=>r(!n),title:s>0?b(a,s,`k_1_operation_running`,`count_operations_running`):a(`status_center`),type:`button`,children:[(0,W.jsx)(Ti,{size:13}),c>0&&(0,W.jsx)(wv,{children:c>9?`9+`:c})]}),n&&(0,W.jsxs)(kv,{children:[(0,W.jsxs)(Av,{children:[(0,W.jsxs)(jv,{children:[(0,W.jsx)(Ti,{size:12}),a(`status_center`)]}),(0,W.jsxs)(Mv,{children:[(0,W.jsx)(Nv,{disabled:e.every(e=>e.state===`running`),onClick:t,type:`button`,children:a(`clear_finished`)}),(0,W.jsx)(Pv,{onClick:()=>r(!1),title:a(`close`),type:`button`,children:(0,W.jsx)(Oi,{size:10})})]})]}),e.length===0?(0,W.jsx)(Iv,{children:a(`no_operations_yet`)}):(0,W.jsx)(Fv,{children:e.map(e=>(0,W.jsx)(Ev,{task:e},e.id))})]})]})}function Ev({task:e}){let t=e.bytesTotal>0?e.bytesTotal:e.total,n=e.bytesTotal>0?e.bytesDone:e.done,r=t>0?Math.min(100,n/t*100):0,i=e.state===`running`;return(0,W.jsxs)(Lv,{children:[(0,W.jsxs)(Rv,{children:[(0,W.jsx)(zv,{$state:e.state,children:e.state===`done`?(0,W.jsx)(Di,{size:10}):e.state===`failed`?(0,W.jsx)(Oi,{size:10}):(0,W.jsx)(Bv,{})}),(0,W.jsx)(Vv,{title:e.label,children:e.label}),e.bytesTotal>0&&(0,W.jsxs)(Hv,{children:[h(e.bytesDone),` / `,h(e.bytesTotal)]}),e.bytesTotal===0&&e.total>0&&(0,W.jsxs)(Hv,{children:[e.done,` / `,e.total]})]}),i&&(0,W.jsx)(Uv,{children:(0,W.jsx)(Wv,{$percent:r,$indeterminate:t===0})}),e.error&&(0,W.jsx)(Gv,{children:e.error})]})}var Dv=C.div`
    position: relative;
    display: flex;
`,Ov=C.button`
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
`,kv=C.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    width: 348px;
    max-height: 396px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    ${go}
    ${xe}
`,Av=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,jv=C.span`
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
`,Mv=C.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,Nv=C.button`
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
`,Pv=C.button`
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
`,Fv=C.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
    padding: 4px;
`,Iv=C.p`
    margin: 0;
    padding: 24px 12px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,Lv=C.div`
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
`,Rv=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,zv=C.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$state:e})=>e===`failed`?`rgba(239, 68, 68, 0.18)`:e===`done`?`rgba(34, 197, 94, 0.16)`:`rgba(var(--accent-rgb), 0.18)`};
    color: ${({$state:e})=>e===`failed`?`#f87171`:e===`done`?`#4ade80`:`var(--accent-primary)`};
`,Bv=C.span`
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
`,Vv=C.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Hv=C.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,Uv=C.div`
    height: 4px;
    margin: 7px 0 0 26px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
`,Wv=C.div`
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
`,Gv=C.p`
    margin: 5px 0 0 26px;
    color: #f87171;
    font-size: 10px;
    word-break: break-word;
`;async function Kv(){if(!T.available)return[];try{return(await he.readBlock(`/history`)).rows.map(e=>{let t=Jv(e.paths);return{id:Number(e.id),label:String(e.label),paths:t.length>0?t.split(``):[],at:Number(e.at),applied:Number(e.applied)!==0,restorable:Number(e.restorable)!==0}})}catch{return(await T.request(`fs.history.list`)).entries}}async function qv(e){return T.available?(await T.request(`fs.history.undoTo`,{id:e})).ok:!1}function Jv(e){return typeof e==`string`?e:``}function Yv({open:e,onOpenChange:t,shortcut:n=``}){let r=D(),[i,a]=(0,B.useState)([]),[o,s]=(0,B.useState)(!1),c=(0,B.useRef)(null),l=t,u=()=>void Kv().then(a,()=>a([]));(0,B.useEffect)(()=>{if(!e)return;u();let t=window.setInterval(u,1e3),n=e=>{c.current?.contains(e.target)||l(!1)},r=()=>l(!1);return window.addEventListener(`pointerdown`,n),window.addEventListener(`blur`,r),()=>{window.clearInterval(t),window.removeEventListener(`pointerdown`,n),window.removeEventListener(`blur`,r)}},[e]);let d=async e=>{s(!0);try{await qv(e),u()}finally{s(!1)}};return(0,W.jsxs)(Qv,{ref:c,children:[(0,W.jsx)($v,{$active:e,"data-shortcut":n||void 0,onClick:()=>l(!e),title:r(`history`),type:`button`,children:(0,W.jsx)(Si,{size:14})}),e&&(0,W.jsxs)(ey,{children:[(0,W.jsxs)(ty,{children:[(0,W.jsxs)(ny,{children:[(0,W.jsx)(Si,{size:12}),r(`history`)]}),(0,W.jsx)(ry,{onClick:()=>l(!1),title:r(`close`),type:`button`,children:(0,W.jsx)(Oi,{size:10})})]}),i.length===0?(0,W.jsx)(fy,{children:r(`no_operations_yet`)}):(0,W.jsx)(iy,{children:i.map(e=>(0,W.jsxs)(ay,{children:[(0,W.jsxs)(oy,{children:[(0,W.jsxs)(sy,{children:[(0,W.jsx)(Zv,{label:e.label}),Xv(r,e.label)]}),(0,W.jsx)(cy,{children:m(e.at)})]}),e.paths.length>0&&(0,W.jsxs)(ly,{title:e.paths.join(`
`),children:[e.paths.slice(0,3).join(` · `),e.paths.length>3?` +${e.paths.length-3}`:``]}),(0,W.jsx)(uy,{children:(0,W.jsx)(dy,{disabled:!e.applied||!e.restorable||o,onClick:()=>void d(e.id),type:`button`,children:r(`undo`)})})]},e.id))})]})]})}function Xv(e,t){if(t===`new_folder`)return e(`new_folder`);if(t===`new_file`)return e(`new_file`);if(t===`new_shortcut`)return e(`new_shortcut`);if(t===`paste_text`)return e(`paste_text`);if(t===`paste_image`)return e(`paste_image`);let n=t.match(/^(Move|Copy|Delete) (\d+) item\(s\)$/);if(n){let t=n[1],r=Number(n[2]);return e(t===`move`?`move_count_items`:t===`copy`?`copy_count_items`:`delete_count_items`,{count:r})}let r=t.match(/^Compress (.+)$/);if(r)return`${e(`compress`)} ${r[1]}`;let i=t.match(/^Rename (.+)$/);return i?`${e(`rename`)} ${i[1]}`:t}function Zv({label:e}){return e.startsWith(`delete`)?(0,W.jsx)(Ei,{size:13}):e.startsWith(`move`)||e.startsWith(`copy`)?(0,W.jsx)(pa,{size:13}):e.startsWith(`rename`)?(0,W.jsx)(qi,{size:13}):e.startsWith(`compress`)?(0,W.jsx)(Li,{size:13}):e.startsWith(`new`)?(0,W.jsx)(mi,{size:13}):(0,W.jsx)(gi,{size:13})}var Qv=C.div`
    position: relative;
    display: flex;
`,$v=C.button`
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
`,ey=C.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 390px;
    max-height: 440px;
    overflow: hidden;
    ${go}
    ${xe}
`,ty=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,ny=C.span`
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
`,ry=C.button`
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
`,iy=C.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
`,ay=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 12px;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);

    &:last-child {
        border-bottom: 0;
    }
`,oy=C.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
`,sy=C.span`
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
`,cy=C.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,ly=C.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,uy=C.div`
    display: flex;
    justify-content: flex-end;
`,dy=C.button`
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
`,fy=C.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,py=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(py||{}),my=[0,1],hy=[1,0],gy=[2,3],_y=[3,2],vy={L:my,M:hy,Q:gy,H:_y},yy=/^\d*$/,by=/^[A-Z0-9 $%*+./:-]*$/,xy=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,Sy=1,Cy=40,wy=3,Ty=3,Ey=40,Dy=10,Oy=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],ky=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],Ay=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<Sy||e>Cy)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,py.Timing),this.setFunctionModule(e,6,e%2==0,py.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,My(r,e));this.setFunctionModule(8,7,My(r,6)),this.setFunctionModule(8,8,My(r,7)),this.setFunctionModule(7,8,My(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,My(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,My(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,My(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=My(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,py.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,py.Alignment)}setFunctionModule(e,t,n,r=py.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==qy(t,n))throw RangeError(`Invalid argument`);let r=ky[n[0]][t],i=Oy[n[0]][t],a=Math.floor(Ky(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=Jy(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=Yy(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(Ky(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=My(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?(r++,r===5?e+=wy:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*Ey),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*Ey}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?(r++,r===5?e+=wy:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*Ey),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*Ey}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=Ty)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*Dy,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function jy(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function My(e,t){return!!(e>>>t&1)}var Ny=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},Py=[1,10,12,14],Fy=[2,9,11,13],Iy=[4,8,16,16];function Ly(e,t){return e[Math.floor((t+7)/17)+1]}function Ry(e){let t=[];for(let n of e)jy(n,8,t);return new Ny(Iy,e.length,t)}function zy(e){if(!Hy(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);jy(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new Ny(Py,e.length,t)}function By(e){if(!Uy(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=xy.indexOf(e.charAt(n))*45;r+=xy.indexOf(e.charAt(n+1)),jy(r,11,t)}return n<e.length&&jy(xy.indexOf(e.charAt(n)),6,t),new Ny(Fy,e.length,t)}function Vy(e){return e===``?[]:Hy(e)?[zy(e)]:Uy(e)?[By(e)]:[Ry(Gy(e))]}function Hy(e){return yy.test(e)}function Uy(e){return by.test(e)}function Wy(e,t){let n=0;for(let r of e){let e=Ly(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function Gy(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function Ky(e){if(e<Sy||e>Cy)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function qy(e,t){return Math.floor(Ky(e)/8)-Oy[t[0]][e]*ky[t[0]][e]}function Jy(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=Xy(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=Xy(n,2)}return t}function Yy(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=Xy(t,e))}return n}function Xy(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function Zy(e,t,n=1,r=40,i=-1,a=!0){if(!(Sy<=n&&n<=r&&r<=Cy)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=qy(o,t)*8,i=Wy(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[hy,gy,_y])a&&s<=qy(o,e)*8&&(t=e);let c=[];for(let t of e){jy(t.mode[0],4,c),jy(t.numChars,Ly(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=qy(o,t)*8;jy(0,Math.min(4,l-c.length),c),jy(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)jy(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new Ay(o,t,u,i)}function Qy(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?Vy(e):Array.isArray(e)?[Ry(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=Zy(c,vy[n],i,a,o,r),u=$y({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function $y(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=py.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}function eb(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function tb(e,t={}){let n=Qy(e,t),{pixelSize:r=10,whiteColor:i=`white`,blackColor:a=`black`}=t,o=n.size*r,s=n.size*r,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`,l=[];for(let e=0;e<n.size;e++)for(let t=0;t<n.size;t++){let i=t*r,a=e*r;n.data[e][t]&&l.push(`M${i},${a}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${eb(i)}" width="${s}" height="${o}"/>`,c+=`<path fill="${eb(a)}" d="${l.join(``)}"/>`,c+=`</svg>`,c}function nb({currentFolder:e,open:t,onOpenChange:r,shortcut:i=``}){let a=D(),[o,s]=(0,B.useState)(null),[c,l]=(0,B.useState)(!1),u=(0,B.useRef)(null),d=r;(0,B.useEffect)(()=>{if(!t)return;let e=()=>void Ml().then(s,()=>void 0);e();let n=window.setInterval(e,2500),r=e=>{u.current?.contains(e.target)||d(!1)},i=()=>d(!1);return window.addEventListener(`pointerdown`,r),window.addEventListener(`blur`,i),()=>{window.clearInterval(n),window.removeEventListener(`pointerdown`,r),window.removeEventListener(`blur`,i)}},[t]),(0,B.useEffect)(()=>{let e=()=>void Ml().then(s,()=>void 0);e();let t=window.setInterval(e,5e3);return()=>window.clearInterval(t)},[]);let f=async e=>{l(!0);try{s(await e())}finally{l(!1)}},p=o?.shares.some(t=>n(t.path,e))??!1;return(0,W.jsxs)(rb,{ref:u,children:[(0,W.jsxs)(ib,{$active:t,"data-shortcut":i||void 0,onClick:()=>d(!t),title:a(`share_folders`),type:`button`,children:[(0,W.jsx)(sa,{size:15}),o&&o.shares.length>0&&(0,W.jsx)(wv,{children:o.shares.length>9?`9+`:o.shares.length})]}),t&&(0,W.jsxs)(ab,{children:[(0,W.jsxs)(ob,{children:[(0,W.jsxs)(sb,{children:[(0,W.jsx)(ga,{size:12}),a(`share`)]}),(0,W.jsx)(cb,{onClick:()=>d(!1),title:a(`close`),type:`button`,children:(0,W.jsx)(Oi,{size:10})})]}),(0,W.jsxs)(lb,{children:[(0,W.jsxs)(ub,{children:[(0,W.jsx)(ji,{size:15}),(0,W.jsxs)(`span`,{children:[(0,W.jsx)(`strong`,{children:o?.deviceName||a(`this_device`)}),(0,W.jsx)(hb,{children:o?.fingerprint??``})]})]}),o?.shares.length===0&&(0,W.jsx)(gb,{children:a(`no_folders_are_shared_yet`)}),o?.shares.map(e=>(0,W.jsxs)(_b,{children:[(0,W.jsxs)(vb,{children:[(0,W.jsx)(yb,{title:e.path,children:e.name}),(0,W.jsx)(xb,{disabled:c,onClick:()=>void f(()=>Pl(e.id)),title:a(`stop_sharing`),type:`button`,children:(0,W.jsx)(Oi,{size:10})})]}),(0,W.jsx)(bb,{title:e.path,children:e.path}),(0,W.jsxs)(Sb,{children:[(0,W.jsxs)(Cb,{$active:e.mode===`client`,onClick:()=>void f(()=>Fl(e.id,`client`)),title:a(`only_paired_devices_can_open_this_folder_in_the_app`),type:`button`,children:[(0,W.jsx)(ji,{size:11}),a(`app`)]}),(0,W.jsxs)(Cb,{$active:e.mode===`web`,onClick:()=>void f(()=>Fl(e.id,`web`)),title:a(`any_device_with_a_browser_can_open_this_folder`),type:`button`,children:[(0,W.jsx)(la,{size:11}),a(`web`)]})]})]},e.id)),(0,W.jsxs)(wb,{disabled:c||e.length===0||p,onClick:()=>void f(()=>Nl(e,`client`)),title:p?a(`this_folder_is_already_shared`):e,type:`button`,children:[(0,W.jsx)(mi,{size:12}),a(`share_this_folder`)]}),o?.webRunning&&(0,W.jsxs)(Tb,{children:[(0,W.jsxs)(Eb,{children:[(0,W.jsx)(la,{size:12}),a(`browser_access`)]}),(0,W.jsxs)(fb,{children:[(0,W.jsx)(pb,{children:o.urls.map(e=>(0,W.jsx)(Db,{onClick:()=>void j(e),type:`button`,children:e},e))}),o.preferredUrl&&(0,W.jsx)(db,{value:o.preferredUrl})]}),(0,W.jsx)(hb,{children:a(`open_one_of_these_addresses_on_any_device_on_the_same_network`)})]})]})]})]})}var rb=C.div`
    position: relative;
    display: flex;
`,ib=C.button`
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
`,ab=C.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 400px;
    max-height: min(560px, 78vh);
    overflow: hidden;
    ${go}
    ${xe}
`,ob=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,sb=C.span`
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
`,cb=C.button`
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
`,lb=C.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-height: 0;
    overflow-y: auto;
    padding: 10px 12px 14px;
`,ub=C.div`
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
`;function db({value:e}){let t=D(),n=(0,B.useMemo)(()=>tb(e,{ecc:`M`,border:2,pixelSize:4,blackColor:`#000000`,whiteColor:`#ffffff`}),[e]);return(0,W.jsx)(mb,{dangerouslySetInnerHTML:{__html:n},role:`img`,title:t(`scan_the_code_to_open_this_share_on_a_phone`)})}var fb=C.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,pb=C.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,mb=C.div`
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
`,hb=C.small`
    color: var(--text-muted);
    font-size: 10px;
    overflow-wrap: anywhere;
`,gb=C.p`
    padding: 16px 8px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,_b=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--bg-rgb), 0.34);
`,vb=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,yb=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,bb=C.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,xb=C.button`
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
`,Sb=C.div`
    display: flex;
    gap: 4px;
    margin-top: 3px;
`,Cb=C.button`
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
`,wb=C.button`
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
`,Tb=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-top: 4px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--accent-rgb), 0.06);
`,Eb=C.span`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,Db=C.button`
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
`;function Ob(){let e=D();return(0,W.jsx)(kb,{title:e(`always_applies_to_every_folder`),children:e(`global`)})}var kb=C.span`
    padding: 1px 6px;
    border: 1px solid rgba(148, 163, 184, 0.4);
    border-radius: 999px;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 400;
    letter-spacing: 0.04em;
    text-transform: none;
    color: var(--text-muted);
`;function Ab({view:e,onChange:t,onColumns:n,showImages:r,onShowImages:i,disabled:a,open:o,onOpenChange:s,shortcut:c=``}){let l=D(),[u,d]=(0,B.useState)(!1),f=o??u,p=s??d,m=(0,B.useRef)(null);(0,B.useEffect)(()=>{if(!f)return;let e=()=>p(!1),t=e=>{m.current?.contains(e.target)||p(!1)},n=e=>{e.key===`Escape`&&p(!1)};return window.addEventListener(`pointerdown`,t),window.addEventListener(`blur`,e),window.addEventListener(`keydown`,n),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`blur`,e),window.removeEventListener(`keydown`,n)}},[f]),(0,B.useEffect)(()=>{a&&p(!1)},[a]);let h=e.columns,g=e=>{let t=new Set(h);t.has(e)?t.delete(e):t.add(e);let r=gu.map(e=>e.id).filter(e=>t.has(e));t.has(`linkTarget`)&&r.push(`linkTarget`),n(r)};return(0,W.jsxs)(jb,{ref:m,children:[(0,W.jsx)(Mb,{$active:f,"data-shortcut":c||void 0,disabled:a,onClick:()=>p(!f),title:l(`view`),type:`button`,children:e.mode===`grid`?(0,W.jsx)(xi,{size:14}):(0,W.jsx)(bi,{size:14})}),f&&(0,W.jsxs)(Nb,{children:[(0,W.jsxs)(Pb,{children:[(0,W.jsx)(ya,{size:11}),l(`view`)]}),(0,W.jsxs)(Ib,{children:[(0,W.jsxs)(Lb,{$on:e.mode===`list`,onClick:()=>t({mode:`list`}),type:`button`,children:[(0,W.jsx)(bi,{size:12}),` `,l(`list`)]}),(0,W.jsxs)(Lb,{$on:e.mode===`grid`,onClick:()=>t({mode:`grid`}),type:`button`,children:[(0,W.jsx)(xi,{size:12}),` `,l(`grid`)]})]}),(0,W.jsxs)(Pb,{children:[(0,W.jsx)(bi,{size:11}),l(`list_icon_size`)]}),(0,W.jsxs)(Rb,{children:[(0,W.jsx)(`input`,{"aria-label":l(`list_icon_size`),max:48,min:16,onChange:e=>t({iconSize:Number(e.target.value)}),step:2,type:`range`,value:e.iconSize}),(0,W.jsxs)(zb,{children:[e.iconSize,`px`]})]}),(0,W.jsxs)(Pb,{children:[(0,W.jsx)(xi,{size:11}),l(`grid_size`)]}),(0,W.jsxs)(Rb,{children:[(0,W.jsx)(`input`,{"aria-label":l(`grid_size`),max:260,min:100,onChange:e=>t({gridSize:Number(e.target.value)}),step:4,type:`range`,value:e.gridSize}),(0,W.jsxs)(zb,{children:[e.gridSize,`px`]})]}),(0,W.jsxs)(Pb,{children:[(0,W.jsx)(va,{size:11}),l(`columns`),(0,W.jsx)(Ob,{}),(0,W.jsx)(Fb,{onClick:()=>window.dispatchEvent(new Event(`yafm.reset-column-widths`)),title:l(`reset_column_widths`),type:`button`,children:l(`reset_widths`)})]}),gu.map(e=>(0,W.jsxs)(Bb,{children:[(0,W.jsx)(`input`,{checked:h.includes(e.id),onChange:()=>g(e.id),type:`checkbox`}),(0,W.jsx)(`span`,{children:l(e.label)})]},e.id)),(0,W.jsxs)(Bb,{children:[(0,W.jsx)(`input`,{checked:h.includes(`linkTarget`),onChange:()=>g(`linkTarget`),type:`checkbox`}),(0,W.jsx)(`span`,{children:l(`link_target_after_the_name`)})]}),(0,W.jsxs)(Pb,{children:[(0,W.jsx)(ki,{size:11}),l(`preview_panel`),(0,W.jsx)(Ob,{})]}),(0,W.jsxs)(Bb,{children:[(0,W.jsx)(`input`,{checked:r,onChange:()=>i(!r),type:`checkbox`}),(0,W.jsx)(`span`,{children:l(`preview_under_the_list`)})]})]})]})}var jb=C.div`
    position: relative;
    display: flex;
    height: 100%;
`,Mb=C.button`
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
`,Nb=C.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    width: 244px;
    padding: 12px;
    ${go}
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
`,Pb=C.div`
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
`,Fb=C.button`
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
`,Ib=C.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,Lb=C.button`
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
`,Rb=C.div`
    display: flex;
    align-items: center;
    gap: 8px;

    input {
        flex: 1;
        accent-color: var(--accent-primary);
    }
`,zb=C.span`
    min-width: 34px;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
    text-align: right;
`,Bb=C.label`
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
`,Vb=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`M6.5 2 3.5 5l3 3`})}),Hb=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`M3.5 2 6.5 5l-3 3`})}),Ub=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.3,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`m2 2 6 6M8 2 2 8`})}),Wb=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,strokeLinecap:`round`,...e,children:(0,W.jsx)(`path`,{d:`M2 5h6`})}),Gb=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:(0,W.jsx)(`rect`,{height:6,width:6,x:2,y:2})}),Kb=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:[(0,W.jsx)(`rect`,{height:6,width:6,x:3,y:1}),(0,W.jsx)(`rect`,{height:6,width:6,x:1,y:3})]});function qb({tabs:e,activeId:t,closedTabs:n,onRestoreClosed:r,onSelect:i,onClose:a,onNewTab:o,onReorder:s,onTransferToTab:c,view:l,onViewChange:u,onColumns:d,showImages:f,onShowImages:p,tasks:m,onClearTasks:h,activityOpen:g,onActivityOpenChange:_,panel:v,onPanelChange:y,trayCount:b,trayVisible:x,onToggleTray:S,split:C,canSplit:w,onToggleSplit:T,details:E,canDetails:k,onToggleDetails:ee,shortcuts:A,currentFolder:te,groups:ne=[],selectedTabs:re,onToggleGroup:ie,onTabContextMenu:ae,onGroupContextMenu:j,onTabSelect:oe,onReorderGroup:se,onReorderToEnd:ce,onReorderGroupToEnd:le,savedGroups:ue=[],onRestoreSavedGroup:de,onOpenHistory:fe}){let pe=D(),me=O(),he=M(),[N,ge]=(0,B.useState)({left:!1,right:!1}),[_e,P]=(0,B.useState)(null),[ve,ye]=(0,B.useState)(null),[F,be]=(0,B.useState)(null),[xe,Se]=(0,B.useState)(null),[Ce,we]=(0,B.useState)(`before`),Te=(0,B.useRef)(null),I=(0,B.useRef)(null),Ee=(0,B.useRef)(null),De=(0,B.useCallback)(()=>{let e=I.current;if(!e)return;let t=e.scrollLeft>1,n=e.scrollLeft+e.clientWidth<e.scrollWidth-1;ge(e=>e.left===t&&e.right===n?e:{left:t,right:n})},[]);(0,B.useEffect)(()=>{De();let e=I.current;if(!e)return;let t=new ResizeObserver(De);return t.observe(e),()=>t.disconnect()},[De,e.length]),(0,B.useEffect)(()=>()=>{Te.current&&window.clearTimeout(Te.current.timer)},[]),(0,B.useEffect)(()=>{Ee.current?.scrollIntoView({behavior:`smooth`,block:`nearest`,inline:`nearest`})},[t]);let Oe=e=>I.current?.scrollBy({left:e,behavior:`smooth`}),ke=()=>{Te.current&&window.clearTimeout(Te.current.timer),Te.current=null,Se(null)},Ae=(0,B.useRef)(void 0),je=()=>{window.clearTimeout(Ae.current),Ae.current=void 0,be(null)},Me=()=>{window.clearTimeout(Ae.current),Ae.current=window.setTimeout(()=>be(null),160)},Ne=()=>{window.clearTimeout(Ae.current),Ae.current=void 0},Pe=(e,t)=>{if(!e.collapsed)return;let n=t.getBoundingClientRect();be({id:e.id,left:Math.max(8,Math.min(n.left,window.innerWidth-288)),top:n.bottom+5})};(0,B.useEffect)(()=>()=>window.clearTimeout(Ae.current),[]),(0,B.useEffect)(()=>{F&&!ne.find(e=>e.id===F.id)?.collapsed&&be(null)},[ne,F]);let Fe=e=>e.groupId?ne.find(t=>t.id===e.groupId):void 0,Ie=[],Le=new Map;for(let n of e){let e=Fe(n);if(!e){Ie.push({kind:`tab`,tab:n});continue}let r=Le.get(e.id);r||(r={kind:`group`,group:e,tabs:[]},Le.set(e.id,r),Ie.push(r)),e.collapsed&&n.id!==t||r.tabs.push(n)}let Re=e=>(0,W.jsxs)(ux,{$active:e.id===t,$dragging:_e===e.id,$dropTarget:xe===e.id,$dropAfter:Ce===`after`,$pinned:!!e.pinned,$selected:re?.has(e.id)??!1,$split:!!e.split,draggable:!0,onDragEnter:t=>{if(!ol(t.dataTransfer)||!Jb(e)||(t.preventDefault(),Te.current?.id===e.id))return;ke(),Se(e.id);let n=window.setTimeout(()=>{i(e.id),Te.current=null},500);Te.current={id:e.id,timer:n}},onDragLeave:t=>{let n=t.relatedTarget;n instanceof Node&&t.currentTarget.contains(n)||(Te.current?.id===e.id||xe===e.id)&&ke()},onDragEnd:()=>{P(null),ke()},onDragOver:t=>{if(ve||_e){if(e.id!==_e&&e.groupId!==ve){let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2?`after`:`before`;(xe!==e.id||Ce!==r)&&(Se(e.id),we(r))}t.preventDefault()}else ol(t.dataTransfer)&&Jb(e)&&(t.preventDefault(),t.dataTransfer.dropEffect=t.ctrlKey?`copy`:`move`)},onDragStart:()=>P(e.id),onDrop:t=>{t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2;if(ve)se?.(ve,e.id,r),ye(null);else if(_e)s(_e,e.id,r,e.groupId??null);else if(Jb(e)&&ol(t.dataTransfer)){let{paths:n,move:r}=sl(t);n.length>0&&(i(e.id),c(n,e.path,!t.ctrlKey&&r))}P(null),ke()},onClick:t=>{oe?oe(e.id,t):i(e.id)},onContextMenu:t=>{t.preventDefault(),ae?.(e.id,t.clientX,t.clientY)},ref:e.id===t?Ee:void 0,title:e.path||e.title,type:`button`,children:[(0,W.jsx)(Yb,{tab:e}),!e.pinned&&(0,W.jsx)(dx,{children:e.title}),!e.pinned&&e.partner&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(fx,{children:`|`}),(0,W.jsx)(Xb,{place:e.partner.place}),(0,W.jsx)(dx,{children:e.partner.title})]}),!e.pinned&&(0,W.jsx)(px,{"data-shortcut":U(A.closeTab),onClick:t=>{t.stopPropagation(),a(e.id)},title:pe(`close_tab`),children:(0,W.jsx)(Ub,{})})]},e.id);return(0,W.jsxs)(Zb,{children:[(0,W.jsx)(Qb,{children:(0,W.jsx)(ji,{size:19})}),(0,W.jsxs)($b,{children:[N.left&&(0,W.jsx)(lx,{onClick:()=>Oe(-180),title:pe(`scroll_tabs_left`),type:`button`,children:(0,W.jsx)(Vb,{})}),(0,W.jsx)(ex,{onScroll:De,onWheel:e=>{let t=I.current;!t||t.scrollWidth<=t.clientWidth||t.scrollBy({left:e.deltaY||e.deltaX,behavior:`smooth`})},ref:I,children:Ie.map(t=>t.kind===`group`?(0,W.jsxs)(tx,{$color:t.group.color,children:[(0,W.jsxs)(nx,{$collapsed:t.group.collapsed,draggable:!0,onClick:()=>{je(),ie?.(t.group.id)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),je(),j?.(t.group.id,e.clientX,e.clientY)},onDragEnd:()=>ye(null),onDragOver:e=>{(ve&&ve!==t.group.id||_e)&&e.preventDefault()},onDragStart:e=>{ye(t.group.id),e.dataTransfer.effectAllowed=`move`},onDrop:n=>{let r=e.filter(e=>e.groupId===t.group.id),i=n.currentTarget.getBoundingClientRect(),a=n.clientX>i.left+i.width/2,o=a?r[r.length-1]:r[0];if(ve){if(ve===t.group.id)return;n.preventDefault(),o&&se?.(ve,o.id,a),ye(null)}else _e&&!r.some(e=>e.id===_e)&&(n.preventDefault(),o&&s(_e,o.id,a,t.group.id),P(null))},onPointerEnter:e=>Pe(t.group,e.currentTarget),onPointerLeave:Me,title:t.group.collapsed?pe(`expand_group`):pe(`collapse_group`),type:`button`,children:[(0,W.jsx)(rx,{style:{background:t.group.color}}),(0,W.jsx)(ix,{children:t.group.name}),(0,W.jsx)(ax,{children:t.group.count}),(0,W.jsx)(ox,{$collapsed:t.group.collapsed,children:(0,W.jsx)(Hb,{})})]}),t.tabs.map(Re)]},`group-${t.group.id}`):Re(t.tab))}),N.right&&(0,W.jsx)(lx,{onClick:()=>Oe(180),title:pe(`scroll_tabs_right`),type:`button`,children:(0,W.jsx)(Hb,{})}),(0,W.jsx)(hx,{"data-shortcut":U(A.newTab),onClick:o,title:pe(`new_tab`),type:`button`,children:(0,W.jsx)(mi,{size:13})}),(0,W.jsx)(mx,{onDragOver:e=>{(_e||ve)&&e.preventDefault()},onDrop:e=>{(_e||ve)&&(e.preventDefault(),ve?(le?.(ve),ye(null)):_e&&(ce?.(_e),P(null)))}})]}),F&&(()=>{let t=ne.find(e=>e.id===F.id),n=t?e.filter(e=>e.groupId===t.id):[];return!t||n.length===0?null:(0,ho.createPortal)((0,W.jsx)(sx,{onPointerEnter:Ne,onPointerLeave:Me,style:{left:F.left,top:F.top},children:n.map(e=>(0,W.jsxs)(cx,{onClick:()=>{je(),i(e.id)},type:`button`,children:[(0,W.jsx)(Yb,{tab:e}),(0,W.jsx)(`span`,{children:e.title})]},e.id))}),document.body)})(),(0,W.jsx)(gx,{...he}),(0,W.jsxs)(_x,{children:[(0,W.jsx)(yx,{$active:C,"data-shortcut":U(A.splitView),disabled:!w,onClick:T,title:pe(C?`close_split_view`:`split_view`),type:`button`,children:(0,W.jsx)(va,{size:15})}),(0,W.jsx)(yx,{$active:E,"data-shortcut":U(A.detailsPanel),disabled:!k,onClick:ee,title:pe(E?`hide_details_panel`:`show_details_panel`),type:`button`,children:(0,W.jsx)(ya,{size:15})}),(0,W.jsxs)(vx,{$active:x,"data-shortcut":U(A.fileTray),onClick:S,title:pe(x?`hide_file_tray`:`show_file_tray`),type:`button`,children:[(0,W.jsx)(ca,{size:14}),b>0&&(0,W.jsx)(wv,{children:b>9?`9+`:b})]}),(0,W.jsx)(nv,{tabs:e,groups:ne,savedGroups:ue,onSelect:e=>i(e),onRestoreGroup:e=>de?.(e),onOpenHistory:e=>fe?.(e),open:v===`tabs`,onOpenChange:e=>y(e?`tabs`:null)}),(0,W.jsx)(U_,{onRestore:r,tabs:n,open:v===`closedTabs`,onOpenChange:e=>y(e?`closedTabs`:null),shortcut:U(A.closedTabsPanel)}),(0,W.jsx)(Yv,{open:v===`history`,onOpenChange:e=>y(e?`history`:null),shortcut:U(A.historyPanel)}),(0,W.jsx)(nb,{currentFolder:te,open:v===`share`,onOpenChange:e=>y(e?`share`:null),shortcut:U(A.sharePanel)}),(0,W.jsx)(Tv,{tasks:m,onClear:h,open:g,onOpenChange:_,shortcut:U(A.statusCenter)}),(0,W.jsx)(Ab,{disabled:e.find(e=>e.id===t)?.kind!==`files`,onChange:u,onColumns:d,onShowImages:p,showImages:f,view:l,open:v===`view`,onOpenChange:e=>y(e?`view`:null),shortcut:U(A.viewMenu)}),(0,W.jsx)(bx,{onClick:me.minimize,title:pe(`minimize`),type:`button`,children:(0,W.jsx)(Wb,{})}),(0,W.jsx)(bx,{onClick:me.toggleMaximize,title:me.maximized?pe(`restore`):pe(`maximize`),type:`button`,children:me.maximized?(0,W.jsx)(Kb,{}):(0,W.jsx)(Gb,{})}),(0,W.jsx)(xx,{onClick:me.close,title:pe(`close`),type:`button`,children:(0,W.jsx)(Ub,{})})]})]})}function Jb(e){return e.kind===`files`&&(!y(e.path)||x(e.path))}function Yb({tab:e}){switch(e.kind){case`home`:return(0,W.jsx)(si,{size:13});case`settings`:return(0,W.jsx)(vi,{size:13});case`recycle`:return(0,W.jsx)(Ei,{size:13});default:return e.archive?(0,W.jsx)(Li,{size:13}):(0,W.jsx)(Xb,{place:e.place})}}function Xb({place:e}){return e?(0,W.jsx)(ic,{place:e,size:13}):(0,W.jsx)(ci,{size:13})}var Zb=C.header`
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
`,Qb=C.span`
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
`,$b=C.div`
    display: flex;
    align-items: flex-end;
    gap: 4px;
    min-width: 0;
    flex: 0 1 auto;
    margin-left: 10px;
    padding-top: 5px;
`,ex=C.div`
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
`,tx=C.div`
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
`,nx=C.button`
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
`,rx=C.span`
    width: 8px;
    height: 8px;
    flex-shrink: 0;
    border-radius: 50%;
`,ix=C.span`
    max-width: 92px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ax=C.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,ox=C.span`
    display: grid;
    place-items: center;
    transform: rotate(${({$collapsed:e})=>e?`0deg`:`90deg`});
    transition: transform 120ms ease;

    svg {
        width: 9px;
        height: 9px;
        stroke-width: 1.4;
    }
`,sx=C.div`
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
`,cx=C.button`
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
`,lx=C.button`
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
`,ux=C.button`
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
`,dx=C.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
`,fx=C.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    opacity: 0.7;
`,px=C.span`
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
`,mx=C.div`
    flex: 1;
    min-width: 12px;
    align-self: stretch;
`,hx=C.button`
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
`,gx=C.div`
    flex: 1;
    min-width: 28px;
`,_x=C.div`
    display: flex;
    flex-shrink: 0;
`,vx=C.button`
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
`,yx=C.button`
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
`,bx=C.button`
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
`,xx=C(bx)`
    &:hover {
        background: #e81123;
        color: #fff;
    }
`;function Sx(){let[e,t]=(0,B.useState)(null),n=(0,B.useRef)(null),r=(0,B.useRef)(void 0);return(0,B.useEffect)(()=>{let e=()=>{window.clearTimeout(r.current),r.current=void 0},i=()=>{e(),n.current=null,t(null)},a=e=>{let t=e.getAttribute(`title`);t!==null&&(e.setAttribute(`data-tooltip`,t),e.removeAttribute(`title`))},o=e=>{a(e),e.querySelectorAll(`[title]`).forEach(a)},s=new MutationObserver(e=>{for(let t of e)t.type===`attributes`?t.target instanceof Element&&a(t.target):t.addedNodes.forEach(e=>{e instanceof Element&&o(e)})});s.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:[`title`],childList:!0}),document.querySelectorAll(`[title]`).forEach(a);let c=e=>e instanceof Element?e.closest(`[data-tooltip]`):null,l=(i,a)=>{let o=i.getAttribute(`data-tooltip`)??``;if(o.length===0)return;let s=i.dataset.shortcut??``;n.current=i;let c=()=>{if(n.current!==i)return;let e=i.getBoundingClientRect();t({text:o,shortcut:s,center:e.left+e.width/2,top:e.top,bottom:e.bottom})};e(),a?c():r.current=window.setTimeout(c,350)},u=e=>{let t=c(e.target);t!==n.current&&(i(),t&&l(t,!1))},d=e=>{let t=n.current;t&&(e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||i())},f=e=>{let t=c(e.target);t&&t!==n.current&&(i(),l(t,!0))},p=()=>i();return window.addEventListener(`pointerover`,u),window.addEventListener(`pointerout`,d),window.addEventListener(`focusin`,f),window.addEventListener(`focusout`,p),window.addEventListener(`pointerdown`,i,!0),window.addEventListener(`blur`,i),window.addEventListener(`scroll`,i,!0),window.addEventListener(`resize`,i),()=>{s.disconnect(),i(),window.removeEventListener(`pointerover`,u),window.removeEventListener(`pointerout`,d),window.removeEventListener(`focusin`,f),window.removeEventListener(`focusout`,p),window.removeEventListener(`pointerdown`,i,!0),window.removeEventListener(`blur`,i),window.removeEventListener(`scroll`,i,!0),window.removeEventListener(`resize`,i)}},[]),e?(0,ho.createPortal)((0,W.jsx)(Cx,{tooltip:e}),document.body):null}function Cx({tooltip:e}){let t=(0,B.useRef)(null),[n,r]=(0,B.useState)(()=>Math.max(8,e.center-120)),[i,a]=(0,B.useState)(()=>e.bottom+6);return(0,B.useLayoutEffect)(()=>{let n=t.current;if(!n)return;let i=n.getBoundingClientRect(),o=Math.max(8,window.innerWidth-i.width-8),s=e.bottom+6;r(Math.max(8,Math.min(e.center-i.width/2,o))),a(s+i.height<=window.innerHeight-8?s:Math.max(8,e.top-i.height-6))},[e]),(0,W.jsxs)(wx,{ref:t,role:`tooltip`,style:{left:n,top:i},children:[(0,W.jsx)(Tx,{children:e.text}),e.shortcut&&(0,W.jsx)(Ex,{children:e.shortcut})]})}var wx=C.div`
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
`,Tx=C.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 11px;
    line-height: 1.45;
`,Ex=C.kbd`
    flex-shrink: 0;
    padding: 2px 6px;
    border: 1px solid var(--border-color-hover);
    border-radius: 4px;
    background: var(--bg-input);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    white-space: nowrap;
`,Dx=[{id:`ui`,label:`interface`,sample:`Yet Another File Manager`,variable:`--font-sans`,fallback:`Inter`},{id:`title`,label:`titles`,sample:`Overview · Settings`,variable:`--font-title`,fallback:`interface`},{id:`names`,label:`file_names`,sample:`holiday-photo.jpg`,variable:`--font-names`,fallback:`interface`},{id:`details`,label:`details_panel`,sample:`Size · Modified · Attributes`,variable:`--font-details`,fallback:`interface`},{id:`path`,label:`address_bar`,sample:`C:\\Users\\me\\Documents`,variable:`--font-path`,fallback:`monospace`},{id:`mono`,label:`monospace`,sample:`const answer = 42;`,variable:`--font-mono`,fallback:`JetBrains Mono`},{id:`preview`,label:`text_preview`,sample:`The quick brown fox jumps over the lazy dog.`,variable:`--font-preview`,fallback:`monospace`}];function Ox(e){return`"${e.replaceAll(`"`,``)}"`}function kx(e){let t=document.documentElement.style;for(let n of Dx){let r=e?.[n.id]?.trim();r?t.setProperty(n.variable,`${Ox(r)}, var(--font-cjk)`):t.removeProperty(n.variable)}}async function Ax(){return T.available?(await T.request(`app.fonts`)).fonts??[]:[]}function jx({deviceName:e,code:t,onAccept:n,onReject:r}){let i=D(),a=(0,B.useRef)(null);return(0,B.useEffect)(()=>{a.current?.focus();let e=e=>{e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[n,r]),(0,ho.createPortal)((0,W.jsx)(Mx,{children:(0,W.jsxs)(Nx,{role:`alertdialog`,"aria-modal":`true`,children:[(0,W.jsxs)(Px,{children:[(0,W.jsx)(sa,{size:15}),i(`pair_for_sharing`)]}),(0,W.jsx)(Fx,{children:i(`device_wants_to_pair_with_this_device_for_sharing_folders`,{device:e})}),(0,W.jsx)(Ix,{children:t}),(0,W.jsx)(Lx,{children:i(`check_that_the_other_device_shows_the_same_code_before_accepting`)}),(0,W.jsxs)(Rx,{children:[(0,W.jsx)(zx,{onClick:r,type:`button`,children:i(`reject`)}),(0,W.jsx)(Bx,{onClick:n,ref:a,type:`button`,children:i(`accept`)})]})]})}),document.body)}var Mx=C.div`
    position: fixed;
    inset: 0;
    z-index: 4500;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.68);
    backdrop-filter: blur(6px);
    ${L}
`,Nx=C.div`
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
`,Px=C.h2`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;

    svg {
        color: var(--accent-primary);
    }
`,Fx=C.p`
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.6;
`,Ix=C.div`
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
`,Lx=C.p`
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,Rx=C.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 4px;
`,zx=C.button`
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
`,Bx=C(zx)`
    border-color: transparent;
    background: var(--accent-primary);
    color: #fff;

    &:hover {
        background: var(--accent-primary);
        color: #fff;
        filter: brightness(1.08);
    }
`,Vx=new Map;function Hx(e,t){let n=[],r=t;for(;r&&r!==e;){let e=r.parentElement;if(!e)return``;n.push(`${r.tagName}:${Array.prototype.indexOf.call(e.children,r)}`),r=e}return n.reverse().join(`/`)}function Ux(e,t){if(t.length===0)return null;let n=e;for(let e of t.split(`/`)){let[t,r]=e.split(`:`),i=n?.children[Number(r)];if(!i||i.tagName!==t)return null;n=i}return n instanceof HTMLElement?n:null}function Wx(e,t,n){if(!(t instanceof HTMLElement)||!e.contains(t))return;let r=Hx(e,t);if(r.length===0)return;let i=Vx.get(n);i||(i=new Map,Vx.set(n,i)),t.scrollTop===0&&t.scrollLeft===0?i.delete(r):i.set(r,{top:t.scrollTop,left:t.scrollLeft})}function Gx(e){Vx.delete(e)}function Kx(e,t){let n=Vx.get(t);if(!n||n.size===0)return()=>void 0;let r=new Map(n),i=new Set,a=Date.now()+15e3,o=!1,s=()=>{o=!0;for(let e of i)window.clearTimeout(e);i.clear(),e.removeEventListener(`wheel`,s,!0),e.removeEventListener(`pointerdown`,s,!0),e.removeEventListener(`touchstart`,s,!0),e.removeEventListener(`keydown`,s,!0)},c=()=>{if(o)return;let t=!1;for(let[n,i]of r){let r=Ux(e,n);if(!r){t=!0;continue}let a=Math.max(0,r.scrollHeight-r.clientHeight),o=Math.min(i.top,a);Math.abs(r.scrollTop-o)>1&&(r.scrollTop=o),i.left>0&&(r.scrollLeft=i.left),a<i.top&&(t=!0)}if(t&&Date.now()<a){let e=window.setTimeout(()=>{i.delete(e),c()},250);i.add(e)}};return e.addEventListener(`wheel`,s,{capture:!0,passive:!0}),e.addEventListener(`pointerdown`,s,{capture:!0,passive:!0}),e.addEventListener(`touchstart`,s,{capture:!0,passive:!0}),e.addEventListener(`keydown`,s,!0),c(),s}var qx=C.button`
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
`,Jx=C.span`
    width: 1px;
    height: 20px;
    margin: 0 3px;
    background: var(--border-color);
`,Yx=`modulepreload`,Xx=function(e){return`/`+e},Zx={},Qx=function(e){return e.pathname.endsWith(`.css`)},$x=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},eS=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Xx(t,n);let r=s(t),i=Qx(r);return $x(Zx,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:Yx,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},tS=(0,B.lazy)(()=>eS(()=>import(`./OverviewView-C7nXujx1.js`).then(e=>e.n).then(e=>({default:e.OverviewView})),__vite__mapDeps([0,1,2,3,4,5,6]))),nS=(0,B.lazy)(()=>eS(()=>import(`./SettingsView-Y7Fkt22x.js`).then(e=>({default:e.SettingsView})),__vite__mapDeps([7,1,3,4,2,5]))),rS=(0,B.lazy)(()=>eS(()=>import(`./GalleryView-BtsK_uDd.js`).then(e=>e.n).then(e=>({default:e.GalleryView})),__vite__mapDeps([8,1,3,4,2]))),iS=(0,B.lazy)(()=>eS(()=>import(`./RecycleView-C13j_fng.js`).then(e=>({default:e.RecycleView})),__vite__mapDeps([9,1,3,4,2,5]))),aS=(0,B.lazy)(()=>eS(()=>import(`./HistoryView-B5cymiPD.js`).then(e=>({default:e.HistoryView})),__vite__mapDeps([10,1,3,4,2,6]))),oS=0,sS=new Set;function cS(e){sS.add(e),T.send({type:`app.navigate.done`,payload:{path:e}})}var lS=20,uS=[`#4f8cff`,`#a855f7`,`#ec4899`,`#ef4444`,`#f59e0b`,`#22c55e`,`#14b8a6`,`#94a3b8`],dS=[`blue`,`purple`,`pink`,`red`,`orange`,`yellow`,`green`,`teal`];function fS(){return`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}var pS=4e3,mS=2e4,hS=[{value:`0`,label:`auto`},{value:`932`,label:`japanese_cp932`},{value:`936`,label:`simplified_chinese_cp936`},{value:`950`,label:`traditional_chinese_cp950`},{value:`949`,label:`korean_cp949`},{value:`1252`,label:`western_cp1252`},{value:`1250`,label:`central_european_cp1250`},{value:`1251`,label:`cyrillic_cp1251`},{value:`866`,label:`russian_dos_cp866`},{value:`1254`,label:`turkish_cp1254`},{value:`1253`,label:`greek_cp1253`},{value:`1256`,label:`arabic_cp1256`},{value:`1255`,label:`hebrew_cp1255`},{value:`1257`,label:`baltic_cp1257`},{value:`874`,label:`thai_cp874`},{value:`65001`,label:`utf_8`}];function gS(e){return e.history[e.index]??xp(`home`)}function _S(e){return Sp(gS(e))??`files`}function vS(e){let t=gS(e);return Sp(t)?``:e.listing?.path||t}function yS(e){let t=e.tabs.find(t=>t.id===e.activeId);return e.activePane!==`secondary`||!t?.splitWith||_S(t)!==`files`?e.activeId:e.tabs.find(e=>e.id===t.splitWith)?.id??e.activeId}function bS(e){return{x:Math.max(0,Math.min(e.x,window.innerWidth-320)),y:Math.max(38,Math.min(e.y,window.innerHeight-100))}}function xS(e,t){return{mode:e.view?.mode??t.mode,iconSize:e.view?.iconSize||t.iconSize||Ae().iconSize,gridSize:e.view?.gridSize||t.gridSize||Ae().gridSize,sort:e.view?.sort??Ae().sort,sortDescending:e.view?.sortDescending??Ae().sortDescending,columns:t.columns??Ae().columns??[]}}function SS(e=xp(`home`)){return oS+=1,{id:`tab-${oS}`,listing:null,loading:!Sp(e),error:null,history:[e],index:0,fresh:!0,view:null}}function CS(e){return e instanceof Error?e.message:String(e)}function wS(e){let t=Ul(e);if(t){if(t.path.length===0)return null;let e=t.path.split(`/`).slice(0,-1).join(`/`);return Wl(t.deviceId,t.shareId,e)}let n=e.replace(/[\\/]+$/,``);if(n.length===0)return null;let r=Math.max(n.lastIndexOf(`\\`),n.lastIndexOf(`/`));return r<0?null:r===2&&n[1]===`:`?`${n.slice(0,2)}\\`:n.slice(0,r)}function TS(e){let t=v(e),n=t.toLowerCase(),r=[`.tar.gz`,`.tar.bz2`,`.tar.xz`].find(e=>n.endsWith(e));if(r)return t.slice(0,-r.length);let i=t.lastIndexOf(`.`);return i>0?t.slice(0,i):t}function ES(e){return y(e)?et(e):void 0}function DS(e,t){let n=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0);return b(e,t.entries.length,`k_1_item_size`,`count_items_size`,{size:h(n)})}function OS(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function kS(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function AS(){let e=D(),[t,r]=(0,B.useState)(()=>[SS()]),[o,c]=(0,B.useState)(()=>t[0].id),[u,d]=(0,B.useState)(()=>new Set([t[0].id])),f=(0,B.useRef)(t[0].id),[m,h]=(0,B.useState)([]),[C,w]=(0,B.useState)([]),[E,O]=(0,B.useState)(null),[k,te]=(0,B.useState)(null),[ne,ie]=(0,B.useState)(null),[j,M]=(0,B.useState)(()=>{let e=Xa(`yafm.split.ratio`,.5);return e>=.2&&e<=.8?e:.5}),[ce,ue]=(0,B.useState)([]),[he,ge]=(0,B.useState)([]),[F,be]=(0,B.useState)(null),[xe,Te]=(0,B.useState)(null),[I,ke]=(0,B.useState)(null),je=oe(),Me=ot(),[Ne,Re]=(0,B.useState)(null);(0,B.useEffect)(()=>(St(e=>Re(e)),()=>St(null)),[]),(0,B.useEffect)(()=>{if(!Ne)return;let t=null,n=!0;return sn(Ne.move?`move`:`copy`,e(`copy_conflicts`)).then(e=>{n?t=e:cn(e)},()=>void 0),()=>{n=!1,cn(t)}},[Ne]);let[L,ze]=(0,B.useState)(wn),[Be,He]=(0,B.useState)(0),[Ue,We]=(0,B.useState)(0),[Ke,Je]=(0,B.useState)(0),[tt,nt]=(0,B.useState)(wn),[it,at]=(0,B.useState)(0),[st,ct]=(0,B.useState)(0),[ut,dt]=(0,B.useState)(0),[ft,pt]=(0,B.useState)(0),mt=(0,B.useRef)(ft);mt.current=ft;let[gt,_t]=(0,B.useState)([]),[vt,yt]=(0,B.useState)(10),[R,xt]=(0,B.useState)(null),Dt=re(s(R?.themeMode)),jt=(0,B.useMemo)(()=>(R?.favorites??[]).map(e=>i(e.path)),[R?.favorites]),[Mt,Nt]=(0,B.useState)(0),[z,Ft]=(0,B.useState)(()=>dn()),[It,Lt]=(0,B.useState)(0),[Rt,Vt]=(0,B.useState)(0),[Ht,Ut]=(0,B.useState)(0),[V,Wt]=(0,B.useState)(!0),[Gt,qt]=(0,B.useState)(()=>{let e=Xa(`yafm.preview.width`,320);return e>=220?e:320}),[Jt,Yt]=(0,B.useState)(null),[Xt,Zt]=(0,B.useState)(null),[Qt,$t]=(0,B.useState)({kind:null,info:null}),[en,tn]=(0,B.useState)(`primary`),[nn,rn]=(0,B.useState)(null),[ln,un]=(0,B.useState)(null),[fn,pn]=(0,B.useState)(null),[mn,_n]=(0,B.useState)(null),[xn,Sn]=(0,B.useState)(null),[Tn,En]=(0,B.useState)({primary:0,secondary:0}),[Dn,On]=(0,B.useState)({primary:null,secondary:null}),[kn,An]=(0,B.useState)(null),[jn,Mn]=(0,B.useState)([]),[Pn,Fn]=(0,B.useState)(!1),[In,Ln]=(0,B.useState)(null),Rn=(0,B.useRef)(null),[zn,Vn]=(0,B.useState)(null),[Wn,Gn]=(0,B.useState)(``),Kn=(0,B.useRef)([]),qn=(0,B.useRef)([]),[Jn,Yn]=(0,B.useState)([]),[Xn,Zn]=(0,B.useState)([]),[Qn,$n]=(0,B.useState)(!1),er=(0,B.useMemo)(()=>Qn?new Set(Xn.map(e=>e.path)):new Set,[Xn,Qn]),[tr,nr]=(0,B.useState)(!1),[rr,ir]=(0,B.useState)([]),[ar,or]=(0,B.useState)(null),sr=(0,B.useRef)(0),[cr,lr]=(0,B.useState)(()=>{let e=Qa(`yafm.tray.position`);return typeof e?.x==`number`&&typeof e?.y==`number`?bS({x:e.x,y:e.y}):bS({x:Math.max(20,window.innerWidth-340),y:110})}),ur=(0,B.useCallback)(()=>{lr(e=>bS(e)),nr(!0)},[]),G=t.find(e=>e.id===o)??t[0],K=_S(G),dr=gS(G),fr=vS(G),pr=K===`files`?G.listing?.parent??wS(fr):null,q=G.splitWith?t.find(e=>e.id===G.splitWith):void 0,mr=K===`files`&&q!==void 0,hr=q?vS(q):``,gr=q?q.listing?.parent??wS(hr):null,_r=mr&&q&&en===`secondary`?q:G,vr=R?.defaultView??Ae(),yr=xS(_r,vr);(0,B.useEffect)(()=>{g(R?.accentColor,R?.secondaryColor,Dt)},[R?.accentColor,R?.secondaryColor,Dt]),(0,B.useEffect)(()=>{kx(R?.fonts)},[R?.fonts]),(0,B.useEffect)(()=>{l(R?.timeFormat,R?.timeFormatPattern),_(R?.relativeTime,R?.relativeTimeWindowMinutes)},[R?.timeFormat,R?.timeFormatPattern,R?.relativeTime,R?.relativeTimeWindowMinutes]),(0,B.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!R?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[R?.backgroundSource]),(0,B.useEffect)(()=>(le(e=>new Promise(t=>{or({id:++sr.current,prompt:e,resolve:t})})),()=>le(null)),[]),(0,B.useEffect)(()=>{tn(`primary`)},[o]),(0,B.useEffect)(()=>{nt(wn),ct(0),dt(0)},[K]),(0,B.useEffect)(()=>{ct(0)},[tt.query,tt.matchCase,tt.regex]),(0,B.useEffect)(()=>{ct(e=>ut===0?0:Math.min(e,ut-1))},[ut]);let br=yr.columns.includes(`linkCount`),xr=(0,B.useMemo)(()=>{let e={},t=tc(R),n={};for(let[e,t]of Object.entries(R?.placeNames??{}))n[i(e)]=t;for(let t of ce)e[i(t.path)]=t;for(let r of t)if(r.kind===`quick`&&r.id!==`quick`)for(let t of r.places??[]){let r=i(t),a=ce.find(e=>i(e.path)===r);e[r]={name:n[r]??a?.name??(v(t)||t),path:t,kind:`folder`,icon:a?.icon??R?.placeIcons?.[t]??null}}return e},[ce,R]),Sr=(0,B.useMemo)(()=>({places:xr,useIcons:R?.systemIcons===!1}),[xr,R?.systemIcons]),Cr=R?.defaultView?.showImages??Ae().showImages,wr=R?.defaultView?.imageStripHeight??Ae().imageStripHeight,Tr=K===`home`?(0,W.jsx)(Ki,{size:13}):K===`settings`?(0,W.jsx)(vi,{size:13}):K===`recycle`?(0,W.jsx)(Ei,{size:13}):K===`gallery`?(0,W.jsx)(Pi,{size:13}):K===`history`?(0,W.jsx)(Si,{size:13}):void 0,Er=L.open&&L.query.length>0,Dr=(0,B.useDeferredValue)(L),Or=(0,B.useMemo)(()=>Er&&_r.listing?_r.listing.entries.filter(e=>Nn(e.isDirectory?Un(Sr,e.fullPath,e.name):e.name,Dr)).map(e=>e.fullPath):[],[Er,Dr,_r.listing,Sr]);(0,B.useEffect)(()=>{He(0)},[L.query,L.matchCase,L.regex,_r.listing?.path]);let kr=Or.length===0?-1:Math.min(Be,Or.length-1);(0,B.useEffect)(()=>{d(e=>e.has(o)?e:new Set([o]))},[o]);let Ar=(0,B.useRef)(null),jr=(0,B.useRef)(_r.id);jr.current=_r.id;let Mr=_r.id,Nr=gS(_r);(0,B.useEffect)(()=>{let e=Ar.current;if(!e)return;let t=t=>Wx(e,t.target,jr.current);return e.addEventListener(`scroll`,t,!0),()=>e.removeEventListener(`scroll`,t,!0)},[]);let Pr=(0,B.useRef)(null);(0,B.useEffect)(()=>{let e=Pr.current;Pr.current={id:Mr,location:Nr},e&&e.id===Mr&&e.location!==Nr&&Gx(Mr)},[Mr,Nr]),(0,B.useEffect)(()=>{let e=Ar.current;if(e)return Kx(e,Mr)},[Mr,Nr]);let Fr=(0,B.useCallback)(()=>{ze(e=>({...e,open:!1,query:``})),He(0)},[]),Ir=(0,B.useCallback)(()=>{ze(e=>({...e,open:!0})),We(e=>e+1)},[]),Lr=(0,B.useCallback)(()=>{nt(e=>({...e,open:!0})),at(e=>e+1)},[]),Rr=(0,B.useCallback)(()=>{nt(wn),ct(0),dt(0)},[]),zr=(0,B.useCallback)(e=>{ct(t=>ut===0?0:(Math.min(t,ut-1)+e+ut)%ut)},[ut]),Br=(0,B.useCallback)(e=>{ze(t=>({...t,open:!0,query:t.open?t.query+e:e})),We(e=>e+1)},[]),Vr=(0,B.useCallback)(e=>{He(t=>Or.length===0?0:(Math.min(t,Or.length-1)+e+Or.length)%Or.length)},[Or.length]),J=(0,B.useRef)({tabs:t,activeId:o,activePane:en});J.current={tabs:t,activeId:o,activePane:en};let Hr=(0,B.useRef)(R);Hr.current=R;let Ur=(0,B.useRef)(!1),Wr=(0,B.useRef)([]),Y=(0,B.useCallback)((e,t)=>{r(n=>n.map(n=>n.id===e?{...n,...t(n)}:n))},[]),Gr=(0,B.useRef)(new Map),Kr=(0,B.useCallback)(e=>{let t=(Gr.current.get(e)??0)+1;return Gr.current.set(e,t),()=>Gr.current.get(e)===t},[]),qr=(0,B.useRef)(new Map),Jr=(0,B.useRef)(new Map),Yr=(0,B.useRef)(new Map),Xr=(0,B.useCallback)((e,t)=>{let n=Yr.current.get(e);if(!n)return t;let r=!1,i=t.map(e=>e.isEncrypted==null&&n[e.name]===!0?(r=!0,{...e,isEncrypted:!0}):e);return r?i:t},[]),Zr=(0,B.useCallback)(e=>{let t=qr.current.get(e.path),n=Jr.current.get(e.path),r=Xr(e.path,e.entries);return!t&&!n?r===e.entries?e:{...e,entries:r}:{...e,entries:r,folderSizes:{...e.folderSizes,...t},counts:{...e.counts,...n}}},[Xr]),Qr=(0,B.useCallback)((e,t)=>{T.available&&t&&e===yS(J.current)&&T.send({type:`fs.focus`,payload:{path:t}})},[]),$r=(0,B.useCallback)(async(e,t,n)=>{if(!(t&&Hl(t)))try{let r=(await ve(t,br)).listing;if(!n()||!r)return;Y(e,e=>e.loading?{listing:Zr({...r,total:r.entries.length,signature:0}),view:r.view??null}:{})}catch{}},[br,Y,Zr]),X=(0,B.useCallback)(async(e,t,r=!1)=>{let i=Kr(e);Fr(),Qr(e,t);let a=!r||!J.current.tabs.find(t=>t.id===e)?.listing,o=!r&&t!==void 0;Y(e,e=>{if(!o)return{listing:r?e.listing:null,loading:!0,error:null,fresh:r&&e.fresh};let i=e.history[e.index],a=i!==void 0&&n(i,t);return{listing:null,loading:!0,error:null,fresh:!1,history:a?e.history:[...e.history.slice(0,e.index+1),t],index:a?e.index:e.index+1}});try{a&&$r(e,t,i);let n=t&&Hl(t)?await Gl(t,r?J.current.tabs.find(t=>t.id===e)?.listing?.signature??0:0):await Xe(t,!0,br,mt.current,t?ES(t):void 0,e,r);if(!i())return;if(n.unchanged){Y(e,()=>({loading:!1}));return}Y(e,e=>({listing:Zr(n),view:n.view??null,loading:!1,fresh:!1,history:o?e.history.map((t,r)=>r===e.index?n.path:t):e.history,index:e.index})),!r&&!Hl(n.path)&&me(n.path).then(()=>Nt(e=>e+1))}catch(n){if(!i())return;let a=J.current.tabs.find(t=>t.id===e),o=t&&t.length>0?t:a?vS(a):``,s=wS(o),c=CS(n);if(o&&we(c)){let n=p(o),a=await Ie(n,!!et(n));if(a){Qe(n,a),i()&&X(e,t,r);return}}Y(e,e=>({listing:{path:o,parent:s,total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:c,...r?{}:{history:[...e.history.slice(0,e.index+1),o],index:e.index+1}}))}},[Kr,br,Y,Qr,Fr,$r,Zr]),ei=(0,B.useRef)(new Set),ti=(0,B.useRef)(new Set),ni=(0,B.useCallback)((e,t,n)=>ti.current.has(e)?Bt(t,n):t,[]),ri=(0,B.useCallback)(async e=>{let t=J.current.tabs.find(t=>t.id===e),r=t?.listing;if(!t||_S(t)!==`files`||!r)return;let i=r.entries.length;if(i<=0||i>=(r.total??0)||ii.current.has(e))return;let a=`${e}|${r.path}|${i}`;if(ei.current.add(a))try{let a=await Fe(r.path,i,r.view?.sort??`name`,r.view?.sortDescending??!1);Y(e,o=>{let s=o.listing;if(!s||!n(s.path,r.path)||s.entries.length!==i||s.view?.sort!==r.view?.sort)return{};let c=[...s.entries,...Xr(s.path,a.entries)],l=a.total,u=ni(e,c,xS(t,vr));return l>0&&u.length>=l&&ti.current.delete(e),{listing:{...s,entries:u,total:l}}})}catch{}finally{ei.current.delete(a)}},[Xr,Y,ni,vr]),ii=(0,B.useRef)(new Set),ai=(0,B.useCallback)(async e=>{let t=J.current.tabs.find(t=>t.id===e),r=t?.listing;if(t&&_S(t)===`files`&&r&&!(r.entries.length>=(r.total??0))&&ii.current.add(e))try{let t=[],i=r.entries.length,a=r.total??0;for(;i<a;){let e=await Fe(r.path,i,r.view?.sort??`name`,r.view?.sortDescending??!1,void 0,Math.min(pS,Math.max(a-i,1)));if(e.entries.length===0)break;t.push(Xr(r.path,e.entries)),i+=e.entries.length,a=e.total}if(t.length===0)return;Y(e,i=>{let o=i.listing;return!o||!n(o.path,r.path)||o.entries.length!==r.entries.length?{}:(ti.current.delete(e),{listing:{...o,entries:[...o.entries,...t.flat()],total:a}})})}catch{}finally{ii.current.delete(e)}},[Xr,Y]),[oi,Z]=(0,B.useState)(0),si=(0,B.useCallback)(async e=>{let t=J.current.tabs.find(t=>t.id===e)?.listing?.entries.length??0;await ai(e),(J.current.tabs.find(t=>t.id===e)?.listing?.entries.length??0)>t&&Z(e=>e+1)},[ai]),ci=_r.id,li=_S(_r),ui=_r.listing?.entries.length??0,pi=_r.listing?.total??0;(0,B.useEffect)(()=>{L.open&&L.query.length!==0&&(li!==`files`||ui>=pi||ai(ci))},[L.open,L.query,ci,li,ui,pi,ai]),(0,B.useEffect)(()=>{if(yr.mode!==`grid`||li!==`files`||ui>=pi||pi>mS||Hl(_r.listing?.path??``))return;let e=window.setTimeout(()=>void ai(ci),300);return()=>window.clearTimeout(e)},[yr.mode,ci,li,ui,pi,ai,_r.listing?.path]);let bi=(0,B.useCallback)((e,t)=>{let n=Cp(t);n&&(Sp(n)?(Fr(),Kr(e),Y(e,e=>({listing:null,loading:!1,error:null,fresh:!1,history:[...e.history.slice(0,e.index+1),n],index:e.index+1}))):X(e,n))},[Kr,X,Y,Fr]),xi=(0,B.useCallback)(async(e,t,n)=>{if(Fr(),Sp(t)){Kr(e),Y(e,()=>({index:n,listing:null,loading:!1,error:null}));return}let r=Kr(e);Qr(e,t),Y(e,()=>({index:n,listing:null,loading:!0,error:null}));try{Hl(t)||$r(e,t,r);let n=Hl(t)?await Gl(t):await Xe(t,!0,br,mt.current,ES(t),e);if(!r())return;Y(e,()=>({listing:Zr(n),view:n.view??null,loading:!1}))}catch(i){if(!r())return;let a=CS(i);if(we(a)){let i=p(t),a=await Ie(i,!!et(i));if(a){Qe(i,a),r()&&xi(e,t,n);return}}Y(e,()=>({listing:{path:t,parent:wS(t),total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:CS(i)}))}},[Kr,br,Y,Qr,Fr,$r,Zr]),Q=(0,B.useCallback)((e,t=!0,n=!0)=>{let{tabs:i,activeId:a}=J.current,o=(n?i.find(e=>e.id===a&&!e.hidden):void 0)?.group,s={...SS(e??xp(`home`)),group:o};return r(e=>{if(!o||!e.some(e=>e.group===o))return[...e,s];let t=e.reduce((e,t,n)=>t.group===o?n:e,-1),n=[...e];return n.splice(t+1,0,s),n}),t&&c(s.id),e&&!Sp(e)&&X(s.id,e),s.id},[X]),Ci=(0,B.useCallback)(e=>{for(let t of J.current.tabs)_S(t)===`files`&&n(vS(t),e)&&X(t.id,e,!0)},[X]),wi=(0,B.useCallback)((e,t)=>{let r=v(t);for(let i of J.current.tabs)i.listing?.entries.some(t=>n(t.fullPath,e))&&Y(i.id,i=>{let a=i.listing;if(!a)return{};let o=a.entries.map(i=>n(i.fullPath,e)?{...i,name:r,fullPath:t}:i);return{listing:{...a,entries:o,signature:a.signature+1}}})},[Y]),Ti=(0,B.useRef)([]);(0,B.useEffect)(()=>{let e=new Set;for(let n of t){let t=n.listing?.path??n.history[n.index]??``;t&&y(t)&&e.add(i(p(t)))}let n=Ti.current.filter(t=>!e.has(t));Ti.current=[...e],n.length>0&&P(n)},[t]);let Di=(0,B.useCallback)((e,t=!1)=>{t?Q(xp(e)):bi(J.current.activeId,xp(e))},[Q,bi]),ki=(0,B.useCallback)(()=>{let e=Rn.current;if(!e)return;let t=e.querySelector(`[data-sidebar-active="true"]`),n=e.querySelector(`button:not([disabled])`);(t??n)?.focus()},[]),Ai=(0,B.useCallback)(e=>{let{tabs:t,activeId:n}=J.current,i=new Set(e);for(let e of t)i.has(e.id)&&e.splitWith&&i.add(e.splitWith);let a=t.filter(e=>i.has(e.id));if(a.length===0)return;let o=!1;for(let e of a)e.hidden||(o=!0,qn.current.push(gS(e)),qn.current.length>lS&&qn.current.shift());o&&Yn([...qn.current]);let s=t.filter(e=>!i.has(e.id));if(s.length===0){let e=SS();r([e]),c(e.id);return}let l=Math.max(t.findIndex(t=>t.id===e[0]),0);r(s),i.has(n)&&c(s[Math.min(l,s.length-1)].id)},[]),ji=(0,B.useCallback)(e=>Ai([e]),[Ai]),Mi=(0,B.useCallback)(()=>{let e=qn.current.pop();if(!e)return;Yn([...qn.current]);let t={...SS(e),fresh:!1};r(e=>[...e,t]),c(t.id),_S(t)===`files`&&X(t.id,vS(t))},[X]),Ni=(0,B.useCallback)(e=>{let t=qn.current,n=t[e];if(!n)return;t.splice(e,1),Yn([...t]);let i={...SS(n),fresh:!1};r(e=>[...e,i]),c(i.id),_S(i)===`files`&&X(i.id,vS(i))},[X]),Fi=(0,B.useCallback)(e=>{let t=J.current.tabs.find(t=>t.id===e);if(!t)return;let n={...SS(gS(t)),history:[...t.history],index:t.index,fresh:!1,view:t.view,pinned:t.pinned,group:t.group};r(t=>{let r=t.findIndex(t=>t.id===e);return r<0?[...t,n]:[...t.slice(0,r+1),n,...t.slice(r+1)]}),c(n.id),_S(n)===`files`&&X(n.id,vS(n),!0)},[X]),Ii=(e,t)=>{if(t.ctrlKey||t.metaKey)d(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n.size===0&&n.add(e),n}),f.current=e;else{if(t.shiftKey&&f.current){let t=J.current.tabs.filter(e=>!e.hidden).map(e=>e.id),n=t.indexOf(f.current),r=t.indexOf(e);if(n>=0&&r>=0){d(new Set(t.slice(Math.min(n,r),Math.max(n,r)+1))),c(e);return}}d(new Set([e])),f.current=e,c(e)}},Ri=(0,B.useCallback)((e,t)=>{r(n=>{let r=new Set(e),i=n.map(e=>r.has(e.id)?{...e,pinned:t,group:t?void 0:e.group}:e);if(!t)return i;let a=i.filter(e=>r.has(e.id));if(a.length===0)return n;let o=i.filter(e=>!r.has(e.id)),s=o.reduce((e,t,n)=>t.pinned?n:e,-1);return[...o.slice(0,s+1),...a,...o.slice(s+1)]})},[]),zi=(t,n)=>{let r={id:fS(),name:t.trim()||e(`group`),color:n??uS[m.length%uS.length],collapsed:!1};return h(e=>[...e,r]),r},Bi=(e,t)=>{r(n=>{let r=new Set(e),i=n.filter(e=>r.has(e.id));if(i.length===0)return n;let a=n.filter(e=>!r.has(e.id)),o=i.map(e=>({...e,group:t??void 0,pinned:!t&&e.pinned})),s=n.findIndex(e=>r.has(e.id)),c=n.slice(0,s).filter(e=>!r.has(e.id)).length,l=t?a.reduce((e,n,r)=>n.group===t?r:e,-1):-1,u=l>=0?l+1:c;return[...a.slice(0,u),...o,...a.slice(u)]})},Vi=(e,t)=>h(n=>n.map(n=>n.id===e?{...n,name:t.trim()||n.name}:n)),Hi=(e,t)=>h(n=>n.map(n=>n.id===e?{...n,color:t}:n)),Ui=e=>{h(t=>t.map(t=>t.id===e?{...t,collapsed:!t.collapsed}:t))},Wi=e=>{h(t=>t.filter(t=>t.id!==e)),r(t=>t.map(t=>t.group===e?{...t,group:void 0}:t))},Gi=e=>{let t=J.current.tabs.filter(t=>t.group===e);h(t=>t.filter(t=>t.id!==e)),t.length>0&&Ai(t.map(e=>e.id))},Ji=e=>{let t=m.find(t=>t.id===e);if(!t)return;let n=J.current.tabs.filter(t=>t.group===e&&!t.hidden);if(n.length===0)return;let i={id:fS(),name:t.name,color:t.color,collapsed:!1},a=n.map(e=>({...SS(gS(e)),history:[...e.history],index:e.index,fresh:!1,view:e.view,group:i.id}));h(e=>[...e,i]),r(t=>{let n=t.reduce((t,n,r)=>n.group===e?r:t,-1),r=[...t];return r.splice(n+1,0,...a),r}),c(a[0].id);for(let e of a)_S(e)===`files`&&X(e.id,vS(e),!0)},Yi=e=>{let t=m.find(t=>t.id===e);if(!t)return;let n=J.current.tabs.filter(t=>t.group===e&&!t.hidden);n.length!==0&&(w(e=>[...e,{name:t.name,color:t.color,tabs:n.map(gS)}]),h(t=>t.filter(t=>t.id!==e)),Ai(n.map(e=>e.id)))},Xi=e=>{let t=C[e];if(!t)return;let n={id:fS(),name:t.name,color:t.color,collapsed:!1},i=t.tabs.map(e=>({...SS(e),fresh:!1,group:n.id}));if(i.length!==0){h(e=>[...e,n]),r(e=>[...e,...i]),w(t=>t.filter((t,n)=>n!==e)),c(i[0].id);for(let e of i){if(_S(e)!==`files`)continue;let t=vS(e);X(e.id,t,!0),Sp(t)||me(t).then(()=>Nt(e=>e+1))}}},Zi=(e,t)=>{if(!C[e]||t.length===0)return;let n=new Set(t),r=J.current.tabs.filter(e=>n.has(e.id)&&!e.hidden).map(gS);r.length!==0&&(w(t=>t.map((t,n)=>n===e?{...t,tabs:[...t.tabs,...r]}:t)),Ai(t))},Qi=e=>{let t={...SS(),group:e};r(n=>{let r=n.reduce((t,n,r)=>n.group===e?r:t,-1),i=[...n];return i.splice(r+1,0,t),i}),h(t=>t.map(t=>t.id===e?{...t,collapsed:!1}:t)),c(t.id)},$i=(e,t,n=!1)=>{r(r=>{let i=r.filter(t=>t.group===e),a=r.find(e=>e.id===t);if(i.length===0||!a||a.group===e)return r;let o=r.filter(t=>t.group!==e),s=o.findIndex(e=>e.id===t);if(s<0)return r;let c=n?s+1:s;return[...o.slice(0,c),...i,...o.slice(c)]})},ea=e=>{r(t=>{let n=t.find(t=>t.id===e);return n?[...t.filter(t=>t.id!==e),{...n,group:void 0}]:t})},ta=e=>{r(t=>{let n=t.filter(t=>t.group===e);return n.length===0?t:[...t.filter(t=>t.group!==e),...n]})},na=(e,t)=>{let n=k;te(null),n&&(n.kind===`rename-group`?Vi(n.group,e):Bi(n.tabs,zi(e,t).id))},ra=n=>{let r=t.filter(e=>!e.hidden),i=r.find(e=>e.id===n);if(!i)return[];let a=r.filter(e=>u.has(e.id)).map(e=>e.id),o=a.includes(n)&&a.length>1?a:[n],s=o.length>1,c=o.every(e=>r.find(t=>t.id===e)?.pinned),l=o.filter(e=>r.find(t=>t.id===e)?.group),d=[{label:e(`new_group`),icon:(0,W.jsx)(mi,{size:14}),onSelect:()=>te({kind:`new-group`,tabs:o})},...m.map(e=>({label:e.name,icon:(0,W.jsx)(NS,{style:{background:e.color}}),checked:o.every(t=>r.find(e=>e.id===t)?.group===e.id),onSelect:()=>Bi(o,e.id)}))];l.length>0&&d.push({label:e(`remove_from_group`),icon:(0,W.jsx)(Oi,{size:14}),separatorBefore:!0,onSelect:()=>Bi(o,null)}),C.forEach((t,n)=>{d.push({label:`${t.name} (${t.tabs.length})`,icon:(0,W.jsx)(PS,{$color:t.color}),onSelect:()=>Zi(n,o),...n===0?{group:e(`saved_groups`)}:{}})});let f=[];return s||f.push({label:e(`duplicate`),icon:(0,W.jsx)(pa,{size:14}),onSelect:()=>Fi(i.id)}),f.push({label:s?`${e(c?`unpin_tabs`:`pin_tabs`)} (${o.length})`:i.pinned?e(`unpin_tab`):e(`pin_tab`),icon:(0,W.jsx)(yi,{size:14}),onSelect:()=>Ri(o,!c)}),f.push({label:e(`group`),icon:(0,W.jsx)(ca,{size:16}),children:d,onSelect:()=>void 0}),f.push({label:s?`${e(`close_tabs`)} (${o.length})`:e(`close_tab`),icon:(0,W.jsx)(Oi,{size:14}),separatorBefore:!0,danger:!0,onSelect:()=>{for(let e of o)ji(e)}}),f},ia=(e,t,n)=>{u.has(e)||(d(new Set([e])),f.current=e),O({x:t,y:n,tab:e})},aa=t=>{let n=m.find(e=>e.id===t);return n?[{label:e(`new_tab_in_group`),icon:(0,W.jsx)(mi,{size:14}),onSelect:()=>Qi(n.id)},{label:e(`duplicate_group`),icon:(0,W.jsx)(pa,{size:14}),onSelect:()=>Ji(n.id)},{label:e(`save_group`),icon:(0,W.jsx)(Li,{size:14}),onSelect:()=>Yi(n.id)},{label:e(`rename_group`),icon:(0,W.jsx)(qi,{size:14}),separatorBefore:!0,onSelect:()=>te({kind:`rename-group`,group:n.id,value:n.name})},{label:n.collapsed?e(`expand_group`):e(`collapse_group`),icon:(0,W.jsx)(_i,{size:12}),onSelect:()=>Ui(n.id)},{label:e(`color`),icon:(0,W.jsx)(Sa,{size:16}),children:uS.map((t,r)=>({label:e(dS[r]),icon:(0,W.jsx)(NS,{style:{background:t}}),checked:n.color===t,onSelect:()=>Hi(n.id,t)})),onSelect:()=>void 0},{label:e(`ungroup`),icon:(0,W.jsx)(Oi,{size:14}),separatorBefore:!0,onSelect:()=>Wi(n.id)},{label:e(`delete_group`),icon:(0,W.jsx)(Ei,{size:14}),danger:!0,onSelect:()=>Gi(n.id)}]:[]},oa=(0,B.useCallback)((e,t=!1)=>{t?Q(e):bi(yS(J.current),e??xp(`home`))},[bi,Q]),sa=(0,B.useCallback)(e=>{let{tabs:t,activeId:n}=J.current,r=t.filter(e=>!e.hidden);if(r.length<2)return;let i=(Math.max(r.findIndex(e=>e.id===n),0)+e+r.length)%r.length;c(r[i].id)},[]),ua=(0,B.useCallback)(()=>{let{tabs:e,activeId:t}=J.current,n=e.find(e=>e.id===t);if(!n||_S(n)!==`files`)return;let i=n.splitWith?e.find(e=>e.id===n.splitWith):void 0;if(i){r(e=>e.filter(e=>e.id!==i.id)),Y(t,()=>({splitWith:void 0})),tn(`primary`);return}let a=vS(n),o={...SS(a),hidden:!0};r(e=>[...e,o]),Y(t,()=>({splitWith:o.id})),X(o.id,a),tn(`primary`)},[X,Y]),da=(0,B.useCallback)(e=>{qt(e),Za(`yafm.preview.width`,e)},[]),fa=(0,B.useCallback)((e,t,n)=>$t(r=>r.kind===e&&r.info?.path===t?.path&&r.info?.modified===t?.modified&&r.info?.name===t?.name&&r.note===n?r:{kind:e,info:t,note:n}),[]),ma=(0,B.useCallback)((e,t)=>fa(`gallery`,e,t),[fa]),ha=(0,B.useCallback)((e,t)=>fa(`recycle`,e,t),[fa]),ga=mr?en===`secondary`?Xt??Jt:Jt??Xt:Jt,_a=mr&&en===`secondary`?Tn.secondary:Tn.primary,va=K===`files`?ga:Qt.kind===K?Qt.info:null,ya=K===`files`?_a>1?b(e,_a,`k_1_item_selected`,`count_items_selected`):void 0:Qt.kind===K?Qt.note:void 0,Ca=(0,B.useMemo)(()=>K===`files`&&G.listing?DS(e,G.listing):Wn,[K,G.listing,e,Wn]),wa=K===`files`?G.listing?.git??null:null,Ta=(0,B.useRef)(null),Ea=e=>{e.preventDefault();let t=Ta.current?.getBoundingClientRect();if(!t)return;let n=Math.max(t.width-7,1),r=e=>{let r=Math.min(Math.max((e.clientX-t.left)/n,.2),.8);M(r),Za(`yafm.split.ratio`,r)},i=()=>{window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i)};window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i)},Da=(e,t,n)=>{t&&rn({x:e.clientX,y:e.clientY,directory:t,refresh:n})},Oa=(0,B.useCallback)((e,t)=>{En(n=>n[e]===t?n:{...n,[e]:t})},[]),ka=(0,B.useCallback)(e=>Oa(`primary`,e),[Oa]),Aa=(0,B.useCallback)(e=>Oa(`secondary`,e),[Oa]),ja=(e,t)=>{Tn[e]!==0&&On(n=>({...n,[e]:{token:(n[e]?.token??0)+1,x:t.clientX,y:t.clientY}}))},Ma=async(e,t=!1)=>{let n=nn;if(rn(null),!n)return;let r=e===null?await bt(n.directory,t):await wt(n.directory,e);if(!r.ok||r.path===null)return;let i=r.path;Fr(),An(e=>({directory:n.directory,path:i,token:(e?.token??0)+1})),n.refresh()},Na=(0,B.useCallback)(()=>{let{tabs:e}=J.current,t=e.find(e=>e.id===yS(J.current));t&&t.index>0&&xi(t.id,t.history[t.index-1],t.index-1)},[xi]),Pa=(0,B.useCallback)(()=>{let{tabs:e}=J.current,t=e.find(e=>e.id===yS(J.current));t&&t.index<t.history.length-1&&xi(t.id,t.history[t.index+1],t.index+1)},[xi]),Fa=(0,B.useCallback)(()=>{let{tabs:e}=J.current,t=e.find(e=>e.id===yS(J.current));t&&_S(t)===`files`&&t.listing?.parent&&oa(t.listing.parent)},[oa]),Ia=(0,B.useRef)(null),La=(0,B.useCallback)(()=>{for(let e of J.current.tabs)e.listing&&X(e.id,e.listing.path,!0)},[X]),Ra=(0,B.useCallback)(e=>{e.length!==0&&(ir(t=>{let n=new Set(t.map(e=>e.path)),r=e.filter(e=>!n.has(e.path)&&(n.add(e.path),!0));return r.length>0?[...t,...r]:t}),ur())},[ur]),za=(0,B.useCallback)(async e=>{let t=await Ct(e);t.length!==0&&Ra(t.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory})))},[Ra]),Ba=(0,B.useCallback)(e=>{let t=new Set(e);ir(e=>e.filter(e=>!t.has(e.path)))},[]),Va=(0,B.useCallback)(async e=>{let t=Hr.current;if(!t)return;let n=await Ct(e);if(n.length===0)return;let r=new Set((t.favorites??[]).map(e=>i(e.path))),a=n.filter(e=>!r.has(i(e.path))).map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}));if(a.length===0)return;let o={...t,favorites:[...t.favorites??[],...a]};xt(o),await qe(o),Lt(e=>e+1)},[]),Ha=(0,B.useCallback)(async e=>{let t=Hr.current;if(!t)return;let n=new Set(e.map(i)),r=(t.favorites??[]).filter(e=>!n.has(i(e.path)));if(r.length===(t.favorites??[]).length)return;let a={...t,favorites:r};xt(a),await qe(a),Lt(e=>e+1)},[]),Ua=(0,B.useCallback)(()=>ir([]),[]),Wa=(0,B.useRef)(-1),Ga=(0,B.useCallback)(e=>{Zn(e.entries.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}))),$n(e.move),e.entries.length>0&&ur()},[ur]),Ka=(0,B.useCallback)(async()=>{if(T.available)try{let e=await kt();Wa.current=e.sequence,Ga(e)}catch{}},[Ga]),qa=(0,B.useCallback)(async e=>{e.length!==0&&await Ot(e,!1)&&await Ka()},[Ka]),Ja=(0,B.useRef)(rr);Ja.current=rr;let Ya=(0,B.useRef)(tr);Ya.current=tr;let eo=(0,B.useRef)(!1);(0,B.useEffect)(()=>{let e=R?.trayAutoShow??Ve().trayAutoShow,t=t=>{e&&ol(t)&&(Ya.current||(eo.current=!0),ur())},n=e=>t(e.dataTransfer),r=e=>t(e.dataTransfer),i=()=>{eo.current&&window.setTimeout(()=>{eo.current&&Ja.current.length===0&&nr(!1),eo.current=!1},300)},a=()=>i(),o=()=>i(),s=e=>{e.relatedTarget===null&&i()};return window.addEventListener(`dragstart`,n),window.addEventListener(`dragenter`,r),window.addEventListener(`drop`,a),window.addEventListener(`dragend`,o),document.addEventListener(`dragleave`,s),()=>{window.removeEventListener(`dragstart`,n),window.removeEventListener(`dragenter`,r),window.removeEventListener(`drop`,a),window.removeEventListener(`dragend`,o),document.removeEventListener(`dragleave`,s)}},[ur,R?.trayAutoShow]),(0,B.useEffect)(()=>{let e=()=>lr(e=>bS(e));return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]);let no=(0,B.useCallback)(async()=>{let e=Ja.current;if(e.length>0){let t=await Ct(e.map(e=>e.path)),n=new Set(t.filter(e=>e.exists).map(e=>e.path));ir(e=>e.filter(e=>n.has(e.path)))}await Ka()},[Ka]),ro=(0,B.useCallback)(()=>{no(),Ut(e=>e+1),La()},[no,La]),io=(0,B.useCallback)(e=>{let t=bS(e);lr(t),$a(`yafm.tray.position`,t)},[]),ao=(0,B.useCallback)(()=>{eo.current=!1,tr?nr(!1):ur()},[ur,tr]),oo=(0,B.useCallback)(async(t,n,r)=>{let i=await rt(t,n,r);i.cancelled||(i.ok?(r&&Ba(t),Ut(e=>e+1),La(),Ka()):Oe(i.error??e(`the_files_could_not_be_transferred`)))},[La,Ka,Ba]);(0,B.useEffect)(()=>{if(!T.available)return;let e=!1,t=!1,n=!1,r=async()=>{if(e)t=!0;else{e=!0;try{let e=await an(),t=n&&e.some(e=>{let t=Kn.current.find(t=>t.id===e.id);return!t||t.state!==e.state});Kn.current=e,Mn(e),t&&Fn(!0),n=!0}catch{}finally{e=!1,t&&(t=!1,r())}}};return r(),T.on(e=>{e.type===`app.tasks.changed`&&r()})},[]);let so=(0,B.useCallback)(()=>{on().then(()=>an().then(e=>{Kn.current=e,Mn(e)},()=>void 0))},[]);(0,B.useEffect)(()=>{if(!T.available)return;let e=!0,t=async()=>{if(document.hasFocus())try{let t=await kt();if(!e||t.sequence===Wa.current)return;Wa.current=t.sequence,Ga(t)}catch{}},n=()=>void t(),r=window.setInterval(()=>void t(),1500);return window.addEventListener(`focus`,n),t(),()=>{e=!1,window.clearInterval(r),window.removeEventListener(`focus`,n)}},[Ga]);let co=(0,B.useCallback)(async e=>{let t=e?await lt():await ht();t.ok?(Ut(e=>e+1),La()):t.error&&!t.error.startsWith(`Nothing to`)&&Oe(t.error)},[La]),lo=(0,B.useRef)(br);(0,B.useEffect)(()=>{lo.current!==br&&(lo.current=br,La())},[br,La]);let uo=(0,B.useCallback)((e,t)=>{let{tabs:n}=J.current,r=n.find(t=>t.id===e);if(!r||_S(r)!==`files`)return;let i=vS(r),a=Hr.current?.defaultView??Ae(),o={mode:r.view?.mode??a.mode,iconSize:r.view?.iconSize||a.iconSize||Ae().iconSize,gridSize:r.view?.gridSize||a.gridSize||Ae().gridSize,sort:r.view?.sort??Ae().sort,sortDescending:r.view?.sortDescending??Ae().sortDescending,...t};Y(e,()=>({view:o})),Ia.current!==null&&window.clearTimeout(Ia.current),Ia.current=window.setTimeout(()=>{Ia.current=null,ye(i,o)},250)},[Y]),fo=(0,B.useCallback)(e=>{uo(yS(J.current),e)},[uo]),po=(0,B.useCallback)(e=>{let t=Hr.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??Ae(),columns:e}};xt(n),qe(n)},[]),mo=(0,B.useCallback)(e=>{let t=Hr.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??Ae(),showImages:e}};xt(n),qe(n)},[]),ho=(0,B.useCallback)(e=>{let t=Hr.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??Ae(),imageStripHeight:e}};xt(n),qe(n)},[]),go=(0,B.useCallback)((e,t,n,r)=>{let i=J.current.tabs.find(t=>t.id===e);if(!i||_S(i)!==`files`||!i.listing)return;let a=vS(i),o=r?{...i.listing.tagColors,...r}:i.listing.tagColors,s=[...new Set([...i.listing.allTags,...n,...Object.keys(o)])].sort((e,t)=>e.localeCompare(t));Y(e,e=>e.listing?{listing:{...e.listing,tags:{...e.listing.tags,[t]:n},tagColors:o,allTags:s}}:e),pe(a,t,n,r)},[Y]),vo=(0,B.useCallback)((e,t)=>{let n=J.current.tabs.find(t=>t.id===e);if(!n)return;let r=xS(n,Hr.current?.defaultView??Ae());uo(e,{sort:t,sortDescending:r.sort===t&&!r.sortDescending}),X(e,vS(n),!0)},[uo,X]),yo=(0,B.useCallback)((e,t,n=!1,i)=>{r(r=>{let a=r.findIndex(t=>t.id===e);if(a<0||e===t)return r;let o=i===void 0?r[a]:{...r[a],group:i??void 0,pinned:!i&&r[a].pinned},s=r.filter((e,t)=>t!==a),c=s.findIndex(e=>e.id===t);return c<0?r:(s.splice(n?c+1:c,0,o),s)})},[]),bo=(0,B.useCallback)(()=>{se().then(ue,()=>ue([]))},[]),xo=(0,B.useCallback)(e=>{w(e.savedTabGroups??[]);let t=(e.openTabs??[]).map(Cp).filter(e=>e!==null);if(t.length===0)return!1;let n=new Set(e.pinnedTabs??[]),i=t.map((t,r)=>e.restoreTabs||n.has(r));if(!i.some(Boolean))return!1;let a=t.map((e,t)=>t).filter(e=>i[e]),o=a.map(e=>({...SS(t[e]),fresh:!1,pinned:n.has(e)})),s=new Map(a.map((e,t)=>[e,t])),l=[];for(let t of e.tabGroups??[]){let e=t.tabs.map(e=>s.get(e)).filter(e=>e!==void 0&&!o[e].pinned);if(e.length!==0){l.push({id:t.id,name:t.name,color:t.color,collapsed:t.collapsed});for(let n of e)o[n]={...o[n],group:t.id}}}r(o),h(l);let u=Math.min(Math.max(s.get(e.activeTab??0)??0,0),o.length-1),d=o[u].group;if(d&&l.some(e=>e.id===d&&e.collapsed)){let e=o.findIndex(e=>!e.group||!l.some(t=>t.id===e.group&&t.collapsed));e>=0&&(u=e)}c(o[u].id);let f=o[u];return(_S(f)===`files`?X(f.id,vS(f),!0):Promise.resolve()).then(()=>{for(let e of o)e!==f&&_S(e)===`files`&&X(e.id,vS(e),!0)}),!0},[X]),So=(0,B.useCallback)(e=>{let t=Wr.current;if(Wr.current=[],t.length===0)return;let n=t.filter(e=>!sS.has(e));for(let e of t)n.includes(e)||cS(e);if(n.length===0)return;let{tabs:r}=J.current;if(!e&&r.length===1&&r[0].fresh){bi(r[0].id,n[0]),cS(n[0]);for(let e of n.slice(1))Q(e,!0,!1),cS(e);return}let i=n.map(e=>{let t=Q(e,!0,!1);return cS(e),t}).at(-1);i&&setTimeout(()=>c(i),0)},[Q,bi]),Co=(0,B.useCallback)(()=>{_e().then(e=>{xt(e),yt(e.recentLimit);let t=hn(e.shortcuts);Ft(t),vn(gn(t,`openInNewTab`)),Lt(e=>e+1),Ur.current||(Ur.current=!0,So(xo(e)))},()=>{yt(10),Ur.current=!0,So(!1)})},[So,xo]),wo=(0,B.useCallback)(()=>{Pe().then(_t,()=>_t([]))},[]),To=(0,B.useCallback)(()=>{de().then(ge,()=>ge([]))},[]),Eo=t.filter(e=>!e.hidden),Do=Eo.map(gS),Oo=Math.max(Eo.findIndex(e=>e.id===o),0),Ao=Eo.map((e,t)=>e.pinned?t:-1).filter(e=>e>=0),jo=m.map(e=>({id:e.id,name:e.name,color:e.color,collapsed:e.collapsed,tabs:Eo.map((t,n)=>t.group===e.id?n:-1).filter(e=>e>=0)})).filter(e=>e.tabs.length>0),No=JSON.stringify([Do,Oo,Ao,jo,C]);(0,B.useEffect)(()=>{if(!R)return;let e=(R.pinnedTabs?.length??0)>0||(R.tabGroups?.length??0)>0||(R.savedTabGroups?.length??0)>0;if(!R.restoreTabs&&!e&&Ao.length===0&&jo.length===0&&C.length===0)return;let t=setTimeout(()=>void De(Do,Oo,Ao,jo,C),700);return()=>clearTimeout(t)},[No,R?.restoreTabs]),(0,B.useEffect)(()=>{let{tabs:e,activeId:t}=J.current,n=e.find(e=>e.id===t);n&&n.fresh&&_S(n)===`files`&&X(n.id,vS(n),!0),bo(),Co(),To(),ae().then(be,()=>be(null))},[X,bo,Co,To]),(0,B.useEffect)(()=>{if(A().then(Te,()=>Te(null)),T.available)return Kt(`update.checked`,()=>{A().then(Te,()=>Te(null))})},[]),(0,B.useEffect)(()=>{if(!T.available)return;let t=Kt(`share.pair.request`,e=>{e.requestId&&e.code&&ie({requestId:e.requestId,deviceName:e.deviceName??``,code:e.code})}),n=Kt(`share.pair.code`,t=>{t.code&&Oe(e(`pairing_code_code`,{code:t.code}))}),r=Kt(`share.pair.result`,t=>{t.ok===!1&&Oe(t.error??e(`pairing_failed`))});return()=>{t(),n(),r()}},[e]),(0,B.useEffect)(()=>{let e=setInterval(To,3e4);return()=>clearInterval(e)},[To]),(0,B.useEffect)(()=>{K===`home`&&(wo(),To())},[K,G.id,wo,To]),(0,B.useEffect)(()=>{if(T.available)return Kt(`fs.archive.encrypted`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;Se(t).then(e=>{Object.keys(e).length!==0&&(kS(Yr.current,t,e),r(n=>n.some(e=>e.listing?.path===t)?n.map(n=>{if(n.listing?.path!==t)return n;let r=!1,i=n.listing.entries.map(t=>t.isEncrypted||e[t.name]!==!0?t:(r=!0,{...t,isEncrypted:!0}));return r?{...n,listing:{...n.listing,entries:i}}:n}):n))},()=>void 0)})},[]),(0,B.useEffect)(()=>{if(!T.available)return;let e=T.on(e=>{e.type===`app.resume`&&window.setTimeout(()=>T.send({type:`app.ready`}),200)});return T.send({type:`app.ready`}),e},[]),(0,B.useEffect)(()=>{if(T.available)return Kt(`app.navigate`,e=>{if(typeof e?.path!=`string`)return;let t=e.path,{tabs:n}=J.current,r=e.startup===!0;r&&sS.has(t)?cS(t):r&&!Ur.current?Wr.current.includes(t)||Wr.current.push(t):(r&&n.length===1&&n[0].fresh?bi(n[0].id,t):Sp(t)?bi(yS(J.current),t):Q(t,!0,!1),r&&cS(t))})},[bi,Q]),(0,B.useEffect)(()=>{if(T.available)return Kt(`fs.measure`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;Ge(t).then(({sizes:e,counts:n})=>{Object.keys(e).length>0&&(OS(qr.current,t,e),r(n=>n.some(e=>e.listing?.path===t)?n.map(n=>n.listing?.path===t?{...n,listing:{...n.listing,folderSizes:{...n.listing.folderSizes,...e}}}:n):n)),Object.keys(n).length>0&&(OS(Jr.current,t,n),r(e=>e.some(e=>e.listing?.path===t)?e.map(e=>e.listing?.path===t?{...e,listing:{...e.listing,counts:{...e.listing.counts,...n}}}:e):e))},()=>void 0)})},[]),(0,B.useEffect)(()=>{let e=e=>{if(Cn(e.target))return;if(e.key===`BrowserBack`){e.preventDefault(),Na();return}if(e.key===`BrowserForward`){e.preventDefault(),Pa();return}if(e.key===`Escape`&&L.open){e.preventDefault(),Fr();return}let t=bn(e);if(H(z,`closeTab`,t)&&(e.preventDefault(),ji(yS(J.current))),H(z,`newTab`,t)&&(e.preventDefault(),Q()),H(z,`reopenTab`,t)&&(e.preventDefault(),Mi()),H(z,`goBack`,t)&&(e.preventDefault(),Na()),H(z,`goForward`,t)&&(e.preventDefault(),Pa()),H(z,`goUp`,t)&&(e.preventDefault(),Fa()),H(z,`find`,t)&&(e.preventDefault(),K===`files`?Ir():Lr()),H(z,`location`,t)&&(e.preventDefault(),Vt(e=>e+1)),H(z,`home`,t)){e.preventDefault();let t=ce.find(e=>e.kind===`home`)?.path;t&&oa(t)}H(z,`iconsView`,t)&&(e.preventDefault(),K===`files`&&fo({mode:`grid`})),H(z,`detailsView`,t)&&(e.preventDefault(),K===`files`&&fo({mode:`list`})),H(z,`nextTab`,t)&&(e.preventDefault(),sa(1)),H(z,`previousTab`,t)&&(e.preventDefault(),sa(-1)),H(z,`hidden`,t)&&(e.preventDefault(),fe().then(()=>{Ut(e=>e+1),La()})),H(z,`undo`,t)&&(e.preventDefault(),co(!0)),H(z,`redo`,t)&&(e.preventDefault(),co(!1)),H(z,`statusCenter`,t)&&(e.preventDefault(),Ln(null),Fn(e=>!e)),H(z,`historyPanel`,t)&&(e.preventDefault(),Fn(!1),Ln(e=>e===`history`?null:`history`)),H(z,`sharePanel`,t)&&(e.preventDefault(),Fn(!1),Ln(e=>e===`share`?null:`share`)),H(z,`closedTabsPanel`,t)&&(e.preventDefault(),Fn(!1),Ln(e=>e===`closedTabs`?null:`closedTabs`)),H(z,`viewMenu`,t)&&(e.preventDefault(),K===`files`&&(Fn(!1),Ln(e=>e===`view`?null:`view`))),H(z,`fileTray`,t)&&(e.preventDefault(),ao()),H(z,`detailsPanel`,t)&&(e.preventDefault(),(K===`files`||K===`recycle`||K===`gallery`)&&Wt(e=>!e)),H(z,`overview`,t)&&(e.preventDefault(),Ln(null),Fn(!1),Di(`home`)),H(z,`recycleBin`,t)&&(e.preventDefault(),Ln(null),Fn(!1),Di(`recycle`)),H(z,`gallery`,t)&&(e.preventDefault(),Ln(null),Fn(!1),Di(`gallery`)),H(z,`settings`,t)&&(e.preventDefault(),Ln(null),Fn(!1),Di(`settings`)),H(z,`sidebar`,t)&&(e.preventDefault(),ki()),H(z,`splitView`,t)?(e.preventDefault(),ua()):Object.keys(z).some(e=>e!==`openInNewTab`&&H(z,e,t))||K!==`files`||e.key.length!==1||e.key===` `||e.ctrlKey||e.altKey||e.metaKey||(e.preventDefault(),Br(e.key))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[z,K,L.open,ji,Mi,Q,Na,Pa,Fa,Ir,Lr,Fr,Br,fo,sa,oa,ce,La,co,ua,Di,ki,ao]),(0,B.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Na()):(e.button===4||e.button===9)&&(e.preventDefault(),Pa())},t=e=>{(e.button===3||e.button===4||e.button===8||e.button===9)&&e.preventDefault()};return window.addEventListener(`mousedown`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`auxclick`,t),()=>{window.removeEventListener(`mousedown`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`auxclick`,t)}},[Na,Pa]),(0,B.useEffect)(()=>{if(T.available)return Kt(`app.navigation`,e=>{switch(e?.direction){case`back`:Na();break;case`forward`:Pa()}})},[Na,Pa]);let Po=(0,B.useMemo)(()=>{let e=new Set;for(let n of t){if(_S(n)!==`files`)continue;let t=vS(n);if(t&&!Hl(t)){if(y(t)){let n=wS(p(t));n&&e.add(n)}else e.add(t)}}return[...e]},[t]),Fo=Po.join(`\0`);(0,B.useEffect)(()=>{T.available&&T.send({type:`fs.watch`,payload:{paths:Po,owner:`app`}})},[Fo,o]);let Io=_S(_r)===`files`?vS(_r):``;(0,B.useEffect)(()=>{T.available&&T.send({type:`fs.focus`,payload:{path:Io||null}})},[Io]);let Lo=(0,B.useCallback)(()=>{let{tabs:e,activeId:t}=J.current,n=e.find(e=>e.id===t);if(!n||_S(n)!==`files`||n.loading)return;let r=vS(n);r&&X(n.id,r,!0)},[X]),Ro=(0,B.useRef)(new Map),zo=(0,B.useRef)(o);(0,B.useEffect)(()=>{if(zo.current===o)return;zo.current=o;let e=Date.now();e-(Ro.current.get(o)??0)<1e3||(Ro.current.set(o,e),Lo())},[o,Lo]),(0,B.useEffect)(()=>{if(!T.available)return;let e=()=>{document.visibilityState===`visible`&&Lo()};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[Lo]),(0,B.useEffect)(()=>{if(!T.available)return;let e=e=>{let{tabs:t,activeId:n}=J.current;for(let r of t){if(_S(r)!==`files`||r.loading||e&&r.id!==n)continue;let t=vS(r);t&&Hl(t)&&X(r.id,t,!0)}},t=window.setInterval(()=>e(!0),5e3),n=window.setInterval(()=>e(!1),3e4);return()=>{window.clearInterval(t),window.clearInterval(n)}},[X]);let Bo=(0,B.useCallback)((e,t)=>{let r=!0;for(let i of J.current.tabs){let a=i.listing;if(_S(i)!==`files`||!a||!n(a.path,e))continue;if(!t.every(e=>a.entries.some(t=>n(t.fullPath,e.path)))){r=!1;continue}let o=xS(i,vr);Y(i.id,e=>{let r=e.listing;if(!r)return{};let a=[...r.entries],s=!1;for(let e of t){let t=a.findIndex(t=>n(t.fullPath,e.path));if(t<0)continue;let c=a[t],l=e.isDirectory?c.size:e.size;if(l===c.size&&c.modified===e.modified&&c.created===e.created&&c.isHidden===e.isHidden&&c.isSystem===e.isSystem)continue;let u={...c,size:l,modified:e.modified,created:e.created,isHidden:e.isHidden,isSystem:e.isSystem};a.splice(t,1),o.sort===`name`?a.splice(t,0,u):(a.splice(zt(a,u,o),0,u),(r.total??0)>a.length&&ti.current.add(i.id)),s=!0}return s?{listing:{...r,entries:a,signature:r.signature+1}}:{}})}return r},[Y,vr]);(0,B.useEffect)(()=>{if(T.available)return Kt(`fs.changed`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;if(e.entries&&e.entries.length>0&&Bo(t,e.entries))return;let r=J.current.tabs.filter(e=>_S(e)===`files`&&n(vS(e),t)),i=J.current.tabs.filter(e=>{let r=vS(e);return _S(e)===`files`&&r.length>0&&y(r)&&n(p(r),t)});if(r.length!==0||i.length!==0){Ee(t);for(let e of i){let r=J.current.tabs.find(t=>t.id===e.id),i=r?vS(r):``;r&&_S(r)===`files`&&!r.loading&&y(i)&&n(p(i),t)&&X(e.id,i,!0)}r.length!==0&&Xe(t,!0,br,0,void 0,void 0,!0).then(e=>{let t=t=>Zr({...e,folderSizes:{...t?.folderSizes??{},...e.folderSizes},counts:{...t?.counts??{},...e.counts}}),i=(r,a)=>{window.setTimeout(()=>{let o=J.current.tabs.find(e=>e.id===r);o&&_S(o)===`files`&&n(vS(o),e.path)&&(o.loading?a>1&&i(r,a-1):Y(r,()=>({listing:t(o.listing??void 0)})))},300)};for(let a of r){let r=J.current.tabs.find(e=>e.id===a.id);r&&_S(r)===`files`&&n(vS(r),e.path)&&(r.loading?i(a.id,10):Y(a.id,()=>({listing:t(r.listing??void 0)})))}},()=>void 0)}})},[br,X,Y,Bo,Zr]);let Vo=G.index>0,Ho=G.index<G.history.length-1,Uo=(e,t)=>{let r=xS(e,vr),i=e.listing?.path??e.history[e.index]??``,a=y(i),o=a&&x(i);return(0,W.jsx)(Tu,{platform:F?.platform,confirmDelete:R?.confirmDelete??Ve().confirmDelete,cutPaths:er,previewVideoAudio:R?.previewVideoAudio??Ve().previewVideoAudio,previewVideoAutoplay:R?.previewVideoAutoplay??Ve().previewVideoAutoplay,showDetails:!1,onPreviewInfo:t?Yt:Zt,onActivate:()=>tn(t?`primary`:`secondary`),enableShortcuts:!mr||(t?en===`primary`:en===`secondary`),error:e.error,find:e.id===_r.id?{...L,currentPath:kr<0?null:Or[kr]}:void 0,selectMatchesToken:e.id===_r.id?Ke:0,imageStripHeight:wr,listing:e.listing,loading:e.loading,onImageStripHeight:ho,readOnly:a&&!o||Hl(e.listing?.path??``),onOpen:(t,n)=>{n?Q(t):X(e.id,t)},onOpenFile:(t,n)=>{Hl(t)?ql(t).catch(e=>void Oe(CS(e))):S(t)?R?.archiveHandler??Ve().archiveHandler?n?Q(t):X(e.id,t):N(t):y(t)?(async()=>{let e=await Ce(t,mt.current,ES(t));if(!e.path&&we(e.error)){let n=p(t),r=et(n);r&&Ye(n);let i=await Ie(n,!!r);i&&(Qe(n,i),e=await Ce(t,mt.current,i))}e.path?N(e.path):e.error&&Oe(e.error)})():N(t)},onRefresh:()=>{let t=e.listing?.path;t&&Ci(t)},onLoadMore:()=>void ri(e.id),onLoadRest:()=>void ai(e.id),onEnsureComplete:()=>void si(e.id),selectAllToken:e.id===_r.id?oi:0,onRename:wi,onSelectionCountChange:t?ka:Aa,onSetTags:(t,n,r)=>go(e.id,t,n,r),selectionMenuRequest:t?Dn.primary:Dn.secondary,onSort:t=>vo(e.id,t),onPaste:ro,onClipboardChanged:()=>void Ka(),onTransfer:oo,onAddToTray:e=>void za(e),onAddFavorite:e=>void Va(e),onRemoveFavorite:e=>void Ha(e),favoritePaths:jt,onExtractArchive:(e,t)=>void Zo(e,t),onOpenAsArchive:e=>void es(e),onAddToStartMenu:(e,t,n)=>void $o(e,t,n),openOnSingleClick:R?.openOnSingleClick??Ve().openOnSingleClick,pendingRename:kn&&t===(en===`primary`)&&n(kn.directory,e.listing?.path??``)?kn.path:null,pendingRenameToken:kn?.token??0,refreshToken:Ht,shortcuts:z,showCheckboxes:R?.showCheckboxes??Ve().showCheckboxes,showImages:Cr,view:r})},Wo=L.open&&(0,W.jsx)(e_,{current:kr,focusToken:Ue,matchCase:L.matchCase,mode:L.mode,onClose:Fr,onMatchCase:()=>ze(e=>({...e,matchCase:!e.matchCase})),onMode:()=>ze(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Vr(1),onPrevious:()=>Vr(-1),onQuery:e=>ze(t=>({...t,query:e})),onRegex:()=>ze(e=>({...e,regex:!e.regex})),query:L.query,regex:L.regex,total:Or.length,onSelectMatches:Or.length>0?()=>Je(e=>e+1):void 0}),Ko=K===`files`&&y(fr),qo=Ko&&x(fr),Jo=Ko&&G.listing?.archiveEncrypted===!0,Yo=async(e,t,n=!1)=>{let r=p(e),i=await $e(r,t,mt.current,ES(r),n);if(!i.ok&&we(i.error)){let e=et(r);e&&Ye(r);let a=await Ie(r,!!e);a&&(Qe(r,a),i=await $e(r,t,mt.current,a,n))}return i.ok?null:i.error??``},Xo=async(e,t)=>{let r=wS(e);if(!r)return null;let i=t===`named`;if(t===`auto`){let t=n(e,fr)?G.listing?.entries??[]:(await Xe(e,!1,!1,mt.current,ES(e))).entries;i=!(t.length===1&&t[0].isDirectory)}let a=r.includes(`\\`)?`\\`:`/`;return i?`${r.replace(/[\\/]+$/,``)}${a}${TS(e)}`:r},Zo=async(t,r)=>{let i=r.endsWith(`-delete`),a=i?r.slice(0,-7):r,o=t.map(p),s=[];if(a===`choose`){let e=wS(o[0]),t=e?await to(e):null;if(!t)return;for(let e of o)s.push({archive:e,target:t})}else for(let e of o){let t=await Xo(e,a);t&&s.push({archive:e,target:t})}let c=[];for(let{archive:e,target:t}of s){let n=await Yo(e,t,i);n!==null&&c.push(n.length>0&&s.length>1?`${v(e)}: ${n}`:n)}Le();for(let e of new Set([...s.map(e=>e.target),fr]))Ci(e);if(c.length>0){Oe(`${e(`could_not_extract_the_archive`)}\n${c.join(`
`)}`);return}let l=i&&y(fr)?s.find(e=>n(p(fr),e.archive)):void 0;if(l){let e=wS(l.archive)??fr;Y(G.id,t=>({history:t.history.map((n,r)=>r===t.index?e:n)})),X(G.id,e,!0)}},Qo=async(e,t)=>{await Zo([e],t)},$o=async(t,n,r)=>{let i=await At(t,n,r);i.ok?r&&!i.pinned&&Oe(i.error??e(`the_shortcut_was_added_but_windows_did_not_pin_it`)):Oe(i.error??e(`could_not_add_the_shortcut`))},es=async t=>{await Ze(t)?(a(t),X(G.id,t)):Oe(e(`this_file_could_not_be_opened_as_an_archive`))},ts=async e=>{Ko&&await Qo(fr,e)},ns=async()=>{Ko&&await Qo(fr,`choose`)},rs=(0,W.jsxs)(LS,{children:[(0,W.jsx)(RS,{"data-shortcut":U(z.goBack),disabled:!Vo,onClick:e=>{G.index>0&&yn(e)?Q(G.history[G.index-1]):Na()},onContextMenu:e=>{G.index<=0||(e.preventDefault(),pn({x:e.clientX,y:e.clientY,tab:G,direction:`back`}))},title:e(`back`),type:`button`,children:(0,W.jsx)(hi,{})}),(0,W.jsx)(RS,{"data-shortcut":U(z.goForward),disabled:!Ho,onClick:e=>{G.index<G.history.length-1&&yn(e)?Q(G.history[G.index+1]):Pa()},onContextMenu:e=>{G.index>=G.history.length-1||(e.preventDefault(),pn({x:e.clientX,y:e.clientY,tab:G,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,W.jsx)(gi,{})}),(0,W.jsx)(RS,{"data-shortcut":U(z.goUp),disabled:K!==`files`||!pr,onClick:e=>{pr&&(yn(e)?Q(pr):oa(pr))},title:e(`up_one_level`),type:`button`,children:(0,W.jsx)(fi,{})}),(0,W.jsx)(s_,{focusToken:Rt,icon:Tr,label:K===`files`?void 0:e(_p[K]),onContextMenu:K===`files`?(e,t,n)=>_n({x:t,y:n,path:e}):void 0,onNavigate:oa,path:K===`files`?fr:dr}),K===`files`&&(!Ko||qo)&&(0,W.jsx)(RS,{onClick:e=>Da(e,fr,()=>void X(G.id,fr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,W.jsx)(mi,{})}),(0,W.jsx)(RS,{"data-shortcut":U(z.find),onClick:()=>K===`files`?Ir():Lr(),title:e(`search`),type:`button`,children:(0,W.jsx)(di,{})}),Tn.primary>0&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(Jx,{}),(0,W.jsx)(RS,{onClick:e=>ja(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,W.jsx)(ba,{})})]}),(0,W.jsx)(`span`,{ref:Vn,style:{display:`contents`}}),Ko&&(0,W.jsxs)(zS,{children:[(0,W.jsx)(Jx,{}),Jo&&(0,W.jsxs)(BS,{title:e(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,W.jsx)(xa,{size:12}),e(`encrypted`)]}),(0,W.jsx)(RS,{onClick:()=>void ns(),onContextMenu:e=>{e.preventDefault(),un({x:e.clientX,y:e.clientY})},title:e(`extract_archive`),type:`button`,children:(0,W.jsx)(Li,{})}),(0,W.jsx)(Mo,{icon:(0,W.jsx)(la,{size:15}),onChange:e=>{let t=Number(e);pt(t),mt.current=t,Ko&&X(G.id,fr,!0)},options:hS.map(t=>({...t,label:e(t.label)})),tooltip:`${e(`archive_encoding`)}: ${e(hS.find(e=>e.value===String(ft))?.label??`auto`)}`,value:String(ft)})]})]}),is=tt.open?{...tt,index:st}:null,as=t=>{let n=Sp(t);return n?e(_p[n]):Un(Sr,t,Tp(t)||e(`files`))};return(0,W.jsx)(Bn,{value:Sr,children:(0,W.jsxs)(jS,{$rounded:je,children:[(0,W.jsx)(em,{settings:R,theme:Dt}),(0,W.jsx)(qb,{activeId:G.id,closedTabs:Jn,groups:m.map(e=>({...e,count:Eo.filter(t=>t.group===e.id).length})),selectedTabs:u,onClose:ji,onGroupContextMenu:(e,t,n)=>O({x:t,y:n,group:e}),onNewTab:()=>Q(),onReorder:yo,onReorderGroup:$i,onReorderGroupToEnd:ta,onReorderToEnd:ea,savedGroups:C.map(e=>({name:e.name,color:e.color,count:e.tabs.length})),onRestoreSavedGroup:Xi,onOpenHistory:e=>Di(`history`,e),onRestoreClosed:Ni,onTabContextMenu:ia,onTabSelect:Ii,onToggleGroup:Ui,onTransferToTab:oo,onSelect:c,onViewChange:fo,onColumns:po,onShowImages:mo,showImages:Cr,tasks:jn,onClearTasks:so,activityOpen:Pn,onActivityOpenChange:Fn,panel:In,onPanelChange:Ln,trayCount:rr.length+Xn.length,trayVisible:tr,onToggleTray:ao,split:mr,canSplit:K===`files`,onToggleSplit:ua,details:V,canDetails:K===`files`||K===`recycle`||K===`gallery`,onToggleDetails:()=>Wt(e=>!e),currentFolder:K===`files`&&!Hl(fr)?fr:``,shortcuts:z,view:yr,tabs:t.filter(e=>!e.hidden).map(n=>{let r=_S(n),i=vS(n),a=n.splitWith?t.find(e=>e.id===n.splitWith):void 0,o=a?vS(a):``;return{id:n.id,kind:r,path:a?`${i}  |  ${o}`:i,place:r===`files`?Hn(Sr,i):void 0,archive:r===`files`&&y(i),split:!!a,pinned:n.pinned,groupId:n.group,title:r===`files`?Un(Sr,i,v(i)||e(`files`)):e(_p[r]),partner:a?{title:Un(Sr,o,v(o)||e(`files`)),place:Hn(Sr,o)}:void 0}})}),(0,W.jsxs)(MS,{children:[(0,W.jsx)(C_,{activeKind:K,asideRef:Rn,currentPath:K===`files`?dr:``,drives:he,historyVersion:Mt,onNavigate:oa,onOpenView:Di,homePath:ce.find(e=>e.kind===`home`)?.path??``,places:ce,recent:gt,recentLimit:vt,version:It}),(0,W.jsxs)(FS,{ref:Ar,children:[(0,W.jsxs)(KS,{children:[(0,W.jsxs)(qS,{children:[K!==`files`&&rs,(0,W.jsx)(IS,{children:(0,W.jsxs)(B.Suspense,{fallback:null,children:[K!==`files`&&tt.open&&(0,W.jsx)(e_,{current:st,focusToken:it,matchCase:tt.matchCase,mode:tt.mode,onClose:Rr,onMatchCase:()=>nt(e=>({...e,matchCase:!e.matchCase})),onMode:()=>nt(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>zr(1),onPrevious:()=>zr(-1),onQuery:e=>nt(t=>({...t,query:e})),onRegex:()=>nt(e=>({...e,regex:!e.regex})),placeholder:e(`search`),query:tt.query,regex:tt.regex,total:ut,onSelectMatches:K===`gallery`||K===`recycle`?()=>Je(e=>e+1):void 0}),K===`files`?mr&&q?(0,W.jsxs)(HS,{ref:Ta,children:[(0,W.jsxs)(US,{style:{flex:j},children:[(0,W.jsxs)(VS,{$active:en===`primary`,onPointerDown:()=>tn(`primary`),children:[(0,W.jsx)(RS,{"data-shortcut":U(z.goBack),disabled:!Vo,onClick:e=>{let t=G.index-1;t<0||(yn(e)?Q(G.history[t]):xi(G.id,G.history[t],t))},onContextMenu:e=>{G.index<=0||(e.preventDefault(),pn({x:e.clientX,y:e.clientY,tab:G,direction:`back`}))},title:e(`back`),type:`button`,children:(0,W.jsx)(hi,{})}),(0,W.jsx)(RS,{"data-shortcut":U(z.goForward),disabled:!Ho,onClick:e=>{let t=G.index+1;t>=G.history.length||(yn(e)?Q(G.history[t]):xi(G.id,G.history[t],t))},onContextMenu:e=>{G.index>=G.history.length-1||(e.preventDefault(),pn({x:e.clientX,y:e.clientY,tab:G,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,W.jsx)(gi,{})}),(0,W.jsx)(RS,{"data-shortcut":U(z.goUp),disabled:!pr,onClick:e=>{pr&&(yn(e)?Q(pr):X(G.id,pr))},title:e(`up_one_level`),type:`button`,children:(0,W.jsx)(fi,{})}),(0,W.jsx)(s_,{focusToken:en===`primary`?Rt:void 0,onContextMenu:(e,t,n)=>_n({x:t,y:n,path:e}),onNavigate:(e,t)=>t?Q(e):void X(G.id,e),path:fr}),(0,W.jsx)(RS,{onClick:e=>Da(e,fr,()=>void X(G.id,fr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,W.jsx)(mi,{})}),(0,W.jsx)(RS,{"data-shortcut":U(z.find),onClick:Ir,title:e(`search`),type:`button`,children:(0,W.jsx)(di,{})}),Tn.primary>0&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(Jx,{}),(0,W.jsx)(RS,{onClick:e=>ja(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,W.jsx)(ba,{})})]})]}),Uo(G,!0),en===`primary`&&Wo]}),(0,W.jsx)(WS,{onDoubleClick:()=>M(.5),onPointerDown:Ea,title:e(`drag_to_resize_double_click_to_reset`)}),(0,W.jsxs)(US,{$enter:!0,style:{flex:1-j},children:[(0,W.jsxs)(VS,{$active:en===`secondary`,onPointerDown:()=>tn(`secondary`),children:[(0,W.jsx)(RS,{"data-shortcut":U(z.goBack),disabled:q.index<=0,onClick:e=>{let t=q.index-1;t<0||(yn(e)?Q(q.history[t]):xi(q.id,q.history[t],t))},onContextMenu:e=>{q.index<=0||(e.preventDefault(),pn({x:e.clientX,y:e.clientY,tab:q,direction:`back`}))},title:e(`back`),type:`button`,children:(0,W.jsx)(hi,{})}),(0,W.jsx)(RS,{"data-shortcut":U(z.goForward),disabled:q.index>=q.history.length-1,onClick:e=>{let t=q.index+1;t>=q.history.length||(yn(e)?Q(q.history[t]):xi(q.id,q.history[t],t))},onContextMenu:e=>{q.index>=q.history.length-1||(e.preventDefault(),pn({x:e.clientX,y:e.clientY,tab:q,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,W.jsx)(gi,{})}),(0,W.jsx)(RS,{"data-shortcut":U(z.goUp),disabled:!gr,onClick:e=>{gr&&(yn(e)?Q(gr):X(q.id,gr))},title:e(`up_one_level`),type:`button`,children:(0,W.jsx)(fi,{})}),(0,W.jsx)(s_,{focusToken:en===`secondary`?Rt:void 0,onContextMenu:(e,t,n)=>_n({x:t,y:n,path:e}),onNavigate:(e,t)=>t?Q(e):void X(q.id,e),path:hr}),(0,W.jsx)(RS,{onClick:e=>Da(e,hr,()=>void X(q.id,hr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,W.jsx)(mi,{})}),(0,W.jsx)(RS,{"data-shortcut":U(z.find),onClick:Ir,title:e(`search`),type:`button`,children:(0,W.jsx)(di,{})}),Tn.secondary>0&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(Jx,{}),(0,W.jsx)(RS,{onClick:e=>ja(`secondary`,e),title:e(`selection_menu`),type:`button`,children:(0,W.jsx)(ba,{})})]})]}),Uo(q,!1),en===`secondary`&&Wo]})]}):(0,W.jsxs)(W.Fragment,{children:[rs,(0,W.jsxs)(GS,{children:[Uo(G,!0),Wo]})]}):K===`home`?(0,W.jsx)(tS,{platform:F?.platform,drives:he,find:is,historyVersion:Mt,onSearchMatches:dt,homePath:ce.find(e=>e.kind===`home`)?.path??``,onDrivesChanged:To,onHistoryChanged:()=>Nt(e=>e+1),onAddToTray:e=>void za(e),onAddFavorite:e=>void Va(e),onRemoveFavorite:e=>void Ha(e),favoritePaths:jt,onExtractArchive:(e,t)=>void Zo(e,t),onOpenAsArchive:e=>void es(e),onAddToStartMenu:(e,t,n)=>void $o(e,t,n),settingsVersion:It,theme:Dt,onOpen:oa,onLayoutChanged:Co,onPlacesChanged:ue,onRecentCleared:wo,places:ce,recent:gt,recentLimit:vt,visibilityVersion:Ht}):K===`settings`?(0,W.jsx)(nS,{appInfo:F,find:is,focusSection:I,onSearchMatches:dt,onSettingsChanged:Co}):K===`gallery`?(0,W.jsx)(rS,{platform:F?.platform,toolbarSlot:zn,onStatusChange:Gn,confirmDelete:R?.confirmDelete??Ve().confirmDelete,find:is,onSearchMatches:dt,openOnSingleClick:R?.openOnSingleClick??Ve().openOnSingleClick,onAddToTray:e=>void za(e),onAddFavorite:e=>void Va(e),onRemoveFavorite:e=>void Ha(e),favoritePaths:jt,onExtractArchive:(e,t)=>void Zo(e,t),onOpenAsArchive:e=>void es(e),onAddToStartMenu:(e,t,n)=>void $o(e,t,n),shortcuts:z,showCheckboxes:R?.showCheckboxes??Ve().showCheckboxes,selectMatchesToken:Ke,onPreviewChange:ma,view:yr}):K===`history`?(0,W.jsx)(aS,{onOpen:(e,t)=>t?Q(e):oa(e),onStatusChange:Gn,toolbarSlot:zn}):(0,W.jsx)(iS,{find:is,toolbarSlot:zn,onStatusChange:Gn,onOpenLocation:oa,onShowDetails:()=>Wt(!0),platform:F?.platform,selectMatchesToken:Ke,onPreviewChange:ha})]})},K)]}),(K===`files`||K===`gallery`||K===`recycle`)&&(0,W.jsx)(Es,{emptyNote:e(`nothing_selected`),info:va,onWidth:da,open:V,selectionNote:ya,videoAudio:R?.previewVideoAudio??Ve().previewVideoAudio,videoAutoplay:R?.previewVideoAutoplay??Ve().previewVideoAutoplay,width:Gt})]}),(0,W.jsxs)(QS,{children:[(0,W.jsx)(`span`,{children:Ca}),F?(0,W.jsxs)(JS,{children:[(0,W.jsx)(ip,{}),wa&&(0,W.jsx)(gf,{git:wa}),(0,W.jsxs)(`span`,{children:[`v`,F.version,` · `,F.platform]}),F.debug&&(0,W.jsx)(ZS,{children:`debug`}),xe?.available&&(0,W.jsxs)(YS,{onClick:e=>{ke(`updates`),Di(`settings`,yn(e))},title:e(`version_version_is_available`,{version:xe.latest}),type:`button`,children:[(0,W.jsx)(XS,{}),e(`update_available`)]})]}):(0,W.jsxs)(JS,{children:[wa&&(0,W.jsx)(gf,{git:wa}),(0,W.jsx)(`span`,{children:e(`browser_preview`)})]})]})]})]}),(0,W.jsx)(fl,{clipboardItems:Xn,clipboardMove:Qn,currentDirectory:K===`files`?dr:``,items:rr,onAdd:e=>void za(e),onClear:Ua,onClose:()=>nr(!1),onCopyToClipboard:e=>void qa(e),onPosition:io,onRemove:Ba,onTransfer:oo,position:cr,visible:tr}),nn&&(0,W.jsx)(ko,{creationOnly:!0,directory:nn.directory,menu:{x:nn.x,y:nn.y,paths:[],background:!0},onClose:()=>rn(null),onCreateFile:e=>void Ma(e),onCreateFolder:e=>void Ma(null,e),shortcuts:z}),mn&&(0,W.jsx)(ko,{allowCompression:!0,directory:wS(mn.path)??mn.path,menu:{x:mn.x,y:mn.y,paths:[mn.path]},onAddToTray:e=>void za(e),onAddFavorite:e=>void Va(e),onRemoveFavorite:e=>void Ha(e),favoritePaths:jt,onExtractArchive:(e,t)=>void Zo(e,t),onOpenAsArchive:e=>void es(e),onAddToStartMenu:(e,t,n)=>void $o(e,t,n),onArchiveCreated:e=>{e&&Ci(wS(mn.path)??mn.path)},onClose:()=>_n(null),onCompressTo:(e,t)=>Sn({paths:e,name:t}),onCopy:(e,t)=>void Ot(e,t),onDelete:e=>void Et(e,!1).then(()=>Ci(wS(mn.path)??mn.path)),onOpen:(e,t)=>t?Q(e):void X(G.id,e),onOpenFile:e=>void N(e),onPaste:e=>void Pt(e).then(t=>{t.ok&&Ci(e)}),onRefresh:()=>Ci(mn.path),shortcuts:z,target:{path:mn.path,isDirectory:!0}}),xn&&(0,W.jsx)(Go,{initialDirectory:wS(mn?.path??fr)??fr,initialName:xn.name,onCancel:()=>Sn(null),onCompress:async e=>{let t=await Tt(xn.paths,e);return!t.ok&&t.error&&Oe(t.error),t.ok}}),fn&&(0,W.jsx)(_o,{items:[{label:as(fn.tab.history[fn.tab.index]??``),icon:(0,W.jsx)(wp,{location:fn.tab.history[fn.tab.index]??``}),tooltip:fn.tab.history[fn.tab.index]??``,disabled:!0,onSelect:()=>void 0},...fn.tab.history.map((e,t)=>({path:e,index:t})).filter(({index:e})=>fn.direction===`back`?e<fn.tab.index:e>fn.tab.index).sort((e,t)=>fn.direction===`back`?t.index-e.index:e.index-t.index).slice(0,24).map(({path:e,index:t})=>({label:as(e),icon:(0,W.jsx)(wp,{location:e}),tooltip:e,onSelect:()=>{let n=fn.tab;pn(null),xi(n.id,e,t)}}))],onClose:()=>pn(null),x:fn.x,y:fn.y}),E&&`tab`in E&&(0,W.jsx)(_o,{items:ra(E.tab),onClose:()=>O(null),x:E.x,y:E.y}),E&&`group`in E&&(0,W.jsx)(_o,{items:aa(E.group),onClose:()=>O(null),x:E.x,y:E.y}),k&&(0,W.jsx)(Cm,{colors:k.kind===`new-group`?uS.map((t,n)=>({value:t,label:e(dS[n])})):void 0,confirmLabel:e(`ok`),initial:k.kind===`rename-group`?k.value:e(`group`),initialColor:k.kind===`new-group`?uS[m.length%uS.length]:void 0,onCancel:()=>te(null),onConfirm:na,title:k.kind===`rename-group`?e(`rename_group`):e(`new_group`)}),ln&&(0,W.jsx)(_o,{items:[{label:e(`extract_here`),onSelect:()=>void ts(`here`)},{label:e(`extract_to_a_folder_named_after_the_archive`),onSelect:()=>void ts(`named`)},{label:e(`auto_extract_to_the_current_folder`),onSelect:()=>void ts(`auto`)},{label:e(`extract_here_and_delete`),separatorBefore:!0,onSelect:()=>void ts(`here-delete`)},{label:e(`extract_to_a_folder_and_delete_archive`),onSelect:()=>void ts(`named-delete`)},{label:e(`auto_extract_and_delete_archive`),onSelect:()=>void ts(`auto-delete`)}],onClose:()=>un(null),x:ln.x,y:ln.y}),ar&&(0,W.jsx)(am,{action:ar.prompt.action,delaySeconds:ar.prompt.delaySeconds,hits:ar.prompt.hits,onCancel:()=>{ar.resolve(!1),or(null)},onConfirm:()=>{ar.resolve(!0),or(null)},permanent:ar.prompt.permanent},ar.id),(0,W.jsx)(Nm,{}),(0,W.jsx)(Wg,{}),(0,W.jsx)(Ug,{}),Me&&(0,W.jsx)(Wm,{request:Me}),Ne&&(0,W.jsx)(hg,{conflicts:Ne.conflicts,move:Ne.move,defaultAction:R?.conflictDefaultAction??Ve().conflictDefaultAction,remember:R?.conflictRememberChoice??Ve().conflictRememberChoice,onResolve:e=>{Ne.resolve(e),Re(null)}}),ne&&(0,W.jsx)(jx,{code:ne.code,deviceName:ne.deviceName,onAccept:()=>{zl(ne.requestId,!0),ie(null)},onReject:()=>{zl(ne.requestId,!1),ie(null)}}),(0,W.jsx)(Sx,{}),(0,W.jsx)(ee,{})]})})}var jS=C.div`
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
`,MS=C.div`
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
`,NS=C.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--text-muted);
`,PS=C.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
    background: transparent;
`,FS=C.main`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    margin-left: 56px;
`,IS=C.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    ${Ne}
`,LS=C.header`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,RS=qx,zS=C.div`
    display: flex;
    align-items: center;
    gap: 7px;
    margin-left: auto;
`,BS=C.span`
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
`,VS=C.div`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.07)`:`rgba(var(--bg-rgb), 0.58)`};
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    transition: background 140ms ease;
`,HS=C.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,US=C.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
    ${({$enter:e})=>e?L:``}
`,WS=C.div`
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
        ${Te}
    }

    &:hover::before,
    &:active::before {
        background: var(--accent-primary);
        box-shadow: 0 0 6px rgba(var(--accent-rgb), 0.45);
    }
`,GS=C.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,KS=C.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,qS=C.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,JS=C.span`
    display: inline-flex;
    align-items: center;
    gap: 10px;
`,YS=C.button`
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
`,XS=C.span`
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.22);
`,ZS=C.span`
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
`,QS=C.footer`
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
`;async function $S(){return T.available?await T.request(`picker.request`,void 0,5e3):null}document.documentElement.dataset.theme=ie()?`dark`:`light`;var eC=typeof CSS<`u`&&(CSS.supports(`backdrop-filter`,`blur(1px)`)||CSS.supports(`-webkit-backdrop-filter`,`blur(1px)`));document.documentElement.classList.toggle(`backdrop-blur`,eC),window.addEventListener(`pagehide`,Ya);var tC=document.getElementById(`root`),nC=new URLSearchParams(window.location.search).get(`picker`),rC=nC===`folder`||nC===`file`||nC===`save`?(0,B.lazy)(()=>eS(()=>import(`./PickerWindow-SHKI2nx4.js`).then(e=>({default:e.PickerWindow})),__vite__mapDeps([11,1,2,3,4,6,8,0,5]))):null,iC=rC===null?Promise.resolve(null):$S().catch(()=>null);if(tC){let e=e=>{Ga(),(0,Ft.createRoot)(tC).render((0,W.jsx)(B.StrictMode,{children:(0,W.jsx)(k,{children:rC===null?(0,W.jsx)(AS,{}):(0,W.jsx)(B.Suspense,{fallback:null,children:(0,W.jsx)(rC,{defaultExtension:e?.defaultExtension??``,extensions:e?.extensions??[],types:e?.types??``,typeIndex:e?.typeIndex??0,initial:e?.initial??``,initialName:e?.initialName??``,lastExtension:e?.lastExtension??``,mode:nC===`folder`?`folder`:`file`,multiple:e?.multiple??!1,save:nC===`save`})})})}))};Promise.all([F().catch(()=>null),iC]).then(([t,n])=>{t!==null&&(un(t.shortcuts),l(t.timeFormat,t.timeFormatPattern)),e(n)})}export{Mo as $,Vn as $t,mu as A,Ta as At,Xl as B,Zi as Bt,wp as C,ki as Ct,gu as D,vi as Dt,Tu as E,Bi as Et,Yl as F,ba as Ft,rl as G,di as Gt,nu as H,_a as Ht,Ql as I,Ki as It,gc as J,Ca as Jt,Gc as K,sa as Kt,Rl as L,ca as Lt,Jl as M,Oa as Mt,tu as N,bi as Nt,su as O,la as Ot,Il as P,xa as Pt,tc as Q,Hn as Qt,Ll as R,Sa as Rt,Np as S,Da as St,Sp as T,ci as Tt,Bl as U,mi as Ut,$l as V,yi as Vt,Wl as W,pi as Wt,Xs as X,Ea as Xt,ic as Y,Ei as Yt,rc as Z,Fi as Zt,Ip as _,Xt as _n,pa as _t,Ax as a,dn as an,Qa as at,Bp as b,Yt as bn,Xi as bt,C_ as c,fn as cn,ji as ct,Ug as d,yn as dn,gi as dt,wn as en,ko as et,hg as f,Qt as fn,fi as ft,$p as g,Zt as gn,Si as gt,am as h,nn as hn,_i as ht,Dx as i,bn as in,to as it,Zl as j,wa as jt,fu as k,xi as kt,s_ as l,pn as ln,Li as lt,Nm as m,$t as mn,Di as mt,qx as n,Nn as nn,go as nt,Ab as o,xn as on,$a as ot,Bm as p,Jt as pn,aa as pt,Tc as q,ga as qt,Jx as r,En as rn,no as rt,Ob as s,hn as sn,Ma as st,eS as t,Tn as tn,_o as tt,e_ as u,mn as un,hi as ut,Fp as v,en as vn,Oi as vt,Ep as w,li as wt,Vp as x,Kt as xn,ui as xt,Lp as y,rn as yn,Vi as yt,eu as z,qi as zt};