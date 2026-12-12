const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/OverviewView-CcBukRfA.js","assets/dist-CYaT4qoF.js","assets/ConfirmDialog-C2qsyCJa.js","assets/theme-DZeTjFF1.js","assets/theme--y6MTsAR.css","assets/textSearch-DEKuAf8f.js","assets/operations-B-4rCy1b.js","assets/SettingsView-DimWVNUp.js","assets/GalleryView-E7zBhYA6.js","assets/RecycleView-Dc5O363Q.js","assets/HistoryView-CcE5G2zi.js","assets/PickerWindow-WJTyN6FB.js"])))=>i.map(i=>d[i]);
import{C as e,D as t,E as n,O as r,S as i,T as a,_ as o,a as s,b as c,c as l,f as u,h as d,k as f,l as p,m,p as h,r as g,s as _,u as v,v as y,w as b,x,y as S}from"./theme-DZeTjFF1.js";import{A as C,C as w,D as T,E,P as D,S as O,_ as k,b as ee,g as te,i as ne,j as re,k as ie,m as ae,p as oe,r as A,u as se,v as j,y as ce}from"./dist-CYaT4qoF.js";import{A as le,C as ue,Ct as de,D as fe,E as pe,G as me,H as he,I as ge,K as _e,N as ve,P as ye,Q as M,R as be,T as N,V as xe,Z as Se,_t as Ce,a as we,at as Te,b as Ee,bt as De,c as P,d as Oe,dt as ke,et as Ae,f as F,ft as je,g as I,gt as Me,ht as Ne,i as Pe,j as Fe,k as Ie,l as Le,lt as Re,mt as L,n as ze,o as Be,pt as Ve,q as He,r as Ue,rt as We,s as Ge,st as Ke,t as qe,tt as Je,u as Ye,vt as Xe,w as Ze,x as Qe,xt as $e,y as et,yt as tt}from"./ConfirmDialog-C2qsyCJa.js";import{A as nt,C as rt,D as it,E as at,F as ot,I as st,M as ct,N as lt,O as ut,P as dt,S as ft,T as pt,_ as mt,a as ht,b as gt,c as _t,d as vt,f as yt,g as R,h as bt,i as xt,j as St,k as Ct,l as wt,m as Tt,n as Et,o as Dt,p as Ot,r as kt,s as At,t as jt,u as Mt,v as Nt,w as z,x as Pt,y as Ft}from"./operations-B-4rCy1b.js";var B=D(re(),1),It=r();function Lt(e){let t=e.name.lastIndexOf(`.`);return t<0?``:e.name.slice(t)}function Rt(e,t){let n=e.toLowerCase(),r=t.toLowerCase();return n<r?-1:+(n>r)}function zt(e,t,n,r){if(e.isDirectory!==t.isDirectory)return e.isDirectory?-1:1;let i=n===`size`?e.size-t.size:n===`modified`?e.modified-t.modified:n===`created`?e.created-t.created:n===`type`?Rt(Lt(e),Lt(t)):Rt(e.name,t.name);return i===0&&n!==`name`&&(i=Rt(e.name,t.name)),r?-i:i}function Bt(e,t,n){let r=0,i=e.length;for(;r<i;){let a=r+i>>1;zt(e[a],t,n.sort,n.sortDescending)<0?r=a+1:i=a}return r}function Vt(e,t){return[...e].sort((e,n)=>zt(e,n,t.sort,t.sortDescending))}var Ht=new Map,Ut=new Map,Wt=new Set,Gt=new Set,Kt=new Map;async function qt(e){if(E.available){if(Wt.has(e))Gt.add(e);else{Wt.add(e);try{let t=Ut.get(e)??0,n=await E.request(`app.ping.pending`,{type:e,since:t});Ut.set(e,n.version??t);for(let t of n.items??[]){let n;try{n=JSON.parse(t.json)}catch{continue}for(let t of[...Ht.get(e)??[]])try{t(n)}catch{}}}catch{}finally{Wt.delete(e),Gt.delete(e)&&qt(e)}}}}function V(e,t){let n=Ht.get(e);n||(n=new Set,Ht.set(e,n));let r=e=>t(e);return n.add(r),!Kt.has(e)&&E.available&&Kt.set(e,E.on(t=>{t.type===e&&qt(e)})),n.size===1&&qt(e),()=>{n.delete(r),n.size>0||(Ht.delete(e),Kt.get(e)?.(),Kt.delete(e))}}var Jt={managed:0,private:0,workingSet:0,available:0};async function Yt(){return E.available?await E.request(`app.memory`):Jt}async function Xt(){return E.available?await E.request(`app.memory.trim`):Jt}async function Zt(){return E.available?(await E.request(`app.memory.webview`)).ok===!0:!1}async function Qt(){E.available&&await E.request(`app.openCrashDumps`)}var $t={registered:!1,pathMatches:!1,registeredPath:null};async function en(){return E.available?await E.request(`app.scheme`):$t}async function tn(e){return E.available?await E.request(`app.scheme.set`,{enabled:e}):$t}var nn={supported:!1,mode:`none`,active:!1,error:null};async function rn(){return E.available?await E.request(`app.startup`):nn}async function an(e){return E.available?await E.request(`app.startup.set`,{mode:e}):nn}async function on(){return E.available?(await E.request(`app.tasks`)).tasks:[]}async function sn(){E.available&&await E.request(`app.tasks.clear`)}async function cn(e){return E.available?(await E.request(`app.tasks.cancel`,{id:e})).ok:!1}async function ln(e,t){return E.available?(await E.request(`app.tasks.start`,{kind:e,label:t})).id??null:null}async function un(e,t=null){E.available&&e&&await E.request(`app.tasks.finish`,{id:e,failed:t!==null,error:t})}async function dn(){return E.available?fn((await E.request(`fs.busy`)).entries??[]):{}}function fn(e){let t={};for(let n of e)t[i(n.path)]=n.kind;return t}function pn(e,t){let n=i(t);for(;n.length>0;){let t=e[n];if(t)return t;let r=n.lastIndexOf(`\\`);if(r<=0)return null;n=n.slice(0,r)}return null}var mn={};function hn(e){let t={};for(let[n,r]of Object.entries(e??{}))t[n]=_n(r);mn=t,Sn=xn(mn,`openInNewTab`)}function gn(){return{...mn}}function _n(e){return(e??``).split(`|`).map(e=>e.trim()).filter(Boolean)}function vn(e){return e.join(`|`)}function yn(e){let t={};for(let[n,r]of Object.entries(e))t[n]=vn(r);return t}function bn(e){let t={...mn};for(let[n,r]of Object.entries(e??{}))n in t&&(t[n]=_n(r));return t}function H(e,t,n){return e[t]?.includes(n)??!1}function xn(e,t){return e[t]?.[0]??``}var Sn=``;function Cn(e){Sn=e.trim()}function wn(e){let t=Sn.split(`+`).filter(Boolean);return t.length!==0&&t.every(t=>t===`ctrl`?e.ctrlKey:t===`alt`?e.altKey:t===`shift`&&e.shiftKey)}function Tn(e){let t=[];e.ctrlKey&&t.push(`ctrl`),e.altKey&&t.push(`alt`),e.shiftKey&&t.push(`shift`),e.metaKey&&t.push(`meta`);let n=e.key.toLowerCase();return n!==`control`&&n!==`alt`&&n!==`shift`&&n!==`meta`&&t.push(n===` `?`space`:n),t.join(`+`)}function En(e){return e.split(`+`).filter(Boolean).map(e=>Dn[e]??(e.length===1?e.toUpperCase():e.charAt(0).toUpperCase()+e.slice(1))).join(` + `)}function U(e){return(e??[]).filter(Boolean).map(En).join(` / `)}var Dn={arrowleft:`←`,arrowright:`→`,arrowup:`↑`,arrowdown:`↓`,backspace:`Backspace`,delete:`delete`,enter:`Enter`,escape:`Esc`,space:`Space`,tab:`Tab`};function On(e){return e instanceof HTMLElement?e.isContentEditable||[`INPUT`,`TEXTAREA`,`SELECT`].includes(e.tagName):!1}var kn={open:!1,query:``,mode:`dim`,matchCase:!1,regex:!1},An={query:``,mode:`dim`,matchCase:!1,regex:!1,currentPath:null};function jn(e,t){if(t.query.length===0)return[];if(!t.regex){let n=t.matchCase?e:e.toLowerCase(),r=Pn(t),i=[],a=0;for(;;){let e=n.indexOf(r,a);if(e<0)break;i.push([e,e+r.length]),a=e+Math.max(r.length,1)}return i.length>0?i:null}let n=Ln(t);if(n===null)return null;let r=[];for(let t of e.matchAll(n))t[0].length!==0&&t.index!==void 0&&r.push([t.index,t.index+t[0].length]);return r.length>0?r:null}var Mn=`\0`,Nn=``;function Pn(e){return e.query!==Mn&&(Mn=e.query,Nn=e.query.toLowerCase()),Nn}var Fn=`\0`,In=null;function Ln(e){let t=`${e.matchCase?`1`:`0`}\0${e.query}`;if(t===Fn)return In;Fn=t;try{In=new RegExp(e.query,e.matchCase?`g`:`gi`)}catch{In=null}return In}function Rn(e,t){return jn(e,t)!==null}var zn=[{kind:`image`,label:`images`},{kind:`video`,label:`videos`},{kind:`document`,label:`documents`},{kind:`audio`,label:`audio`},{kind:`design`,label:`design_files`}],Bn={image:new Set([`.jpg`,`.jpeg`,`.png`,`.gif`,`.webp`,`.bmp`,`.avif`,`.heic`,`.heif`,`.tif`,`.tiff`,`.svg`,`.ico`,`.tga`,`.dds`,`.hdr`,`.exr`,`.pcx`,`.dib`,`.jxl`,`.jpe`,`.jfif`,`.apng`]),video:new Set([`.mp4`,`.m4v`,`.mov`,`.wmv`,`.avi`,`.mkv`,`.webm`,`.mpg`,`.mpeg`,`.3gp`,`.3g2`,`.ts`,`.m2ts`,`.mts`,`.flv`,`.ogv`,`.asf`,`.vob`,`.rm`,`.rmvb`]),document:new Set([`.pdf`,`.xps`,`.oxps`,`.doc`,`.docx`,`.xls`,`.xlsx`,`.ppt`,`.pptx`,`.odt`,`.ods`,`.odp`]),audio:new Set([`.mp3`,`.m4a`,`.aac`,`.flac`,`.wav`,`.ogg`,`.oga`,`.opus`,`.wma`]),design:new Set([`.psd`,`.psb`,`.ai`,`.eps`])};function Vn(e){let t=Un(e);for(let{kind:e}of zn)if(Bn[e].has(t))return e;return null}function Hn(e){return Vn(e)!==null}function Un(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t).toLowerCase():``}var Wn=(0,B.createContext)({places:{},useIcons:!1}),Gn=Wn.Provider;function Kn(){return(0,B.useContext)(Wn)}function qn(e,t){return e.places[i(t)]}function Jn(e,t,n){return qn(e,t)?.name||n}var W=w(),Yn=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M3 10.5 12 3l9 7.5`}),(0,W.jsx)(`path`,{d:`M5.5 9.5V21h13V9.5`}),(0,W.jsx)(`path`,{d:`M9.5 21v-6h5v6`})]}),Xn=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2.5h7.5A2.5 2.5 0 0 1 21 10v7.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z`})}),Zn=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M6 3h8l4 4v14H6z`}),(0,W.jsx)(`path`,{d:`M14 3v4h4`})]}),Qn=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:7,rx:2,width:18,x:3,y:5}),(0,W.jsx)(`rect`,{height:7,rx:2,width:18,x:3,y:12}),(0,W.jsx)(`path`,{d:`M7 8.5h.01M7 15.5h.01`})]}),$n=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`circle`,{cx:11,cy:11,r:7}),(0,W.jsx)(`path`,{d:`m20 20-3.5-3.5`})]}),er=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M12 19V5`}),(0,W.jsx)(`path`,{d:`m5 12 7-7 7 7`})]}),tr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M20 11a8 8 0 1 0-2.3 5.7`}),(0,W.jsx)(`path`,{d:`M20 4v7h-7`})]}),nr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M12 5v14`}),(0,W.jsx)(`path`,{d:`M5 12h14`})]}),rr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M19 12H5`}),(0,W.jsx)(`path`,{d:`m12 19-7-7 7-7`})]}),ir=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M5 12h14`}),(0,W.jsx)(`path`,{d:`m12 5 7 7-7 7`})]}),ar=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`currentColor`,...e,children:(0,W.jsx)(`path`,{d:`M9.2 4.6 19.8 12 9.2 19.4z`})}),or=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`circle`,{cx:12,cy:12,r:3.2}),(0,W.jsx)(`path`,{d:`M19.5 13.6a7.6 7.6 0 0 0 0-3.2l1.7-1.3-1.9-3.3-2 .8a7.6 7.6 0 0 0-2.8-1.6L14.2 3h-3.8l-.3 2a7.6 7.6 0 0 0-2.8 1.6l-2-.8-1.9 3.3 1.7 1.3a7.6 7.6 0 0 0 0 3.2l-1.7 1.3 1.9 3.3 2-.8a7.6 7.6 0 0 0 2.8 1.6l.3 2h3.8l.3-2a7.6 7.6 0 0 0 2.8-1.6l2 .8 1.9-3.3z`})]}),sr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M9 3h6l-1 6 3 3H7l3-3z`}),(0,W.jsx)(`path`,{d:`M12 12v8`})]}),cr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M8.5 6h11M8.5 12h11M8.5 18h11`}),(0,W.jsx)(`path`,{d:`M4 6h.01M4 12h.01M4 18h.01`})]}),lr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:3.5,y:3.5,width:7,height:7,rx:1.5}),(0,W.jsx)(`rect`,{x:13.5,y:3.5,width:7,height:7,rx:1.5}),(0,W.jsx)(`rect`,{x:3.5,y:13.5,width:7,height:7,rx:1.5}),(0,W.jsx)(`rect`,{x:13.5,y:13.5,width:7,height:7,rx:1.5})]}),ur=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`circle`,{cx:12,cy:12,r:8.5}),(0,W.jsx)(`path`,{d:`M12 7.6V12l3.1 2`})]}),dr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:3.2,y:5,width:17.6,height:14,rx:2.4}),(0,W.jsx)(`path`,{d:`M8.4 9.8h5a3.1 3.1 0 0 1 0 6.2H8.2`}),(0,W.jsx)(`path`,{d:`M10.4 7.5 7.8 9.8l2.6 2.3`})]}),fr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M8 4h10.2A1.8 1.8 0 0 1 20 5.8v7.4`}),(0,W.jsx)(`rect`,{x:4,y:8.4,width:12.4,height:11.4,rx:2}),(0,W.jsx)(`path`,{d:`M8 12.2h4.4`})]}),pr=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`M3 12h3.8l2.3-5.5 3.8 11 2.3-5.5H21`})}),mr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M4 7h16`}),(0,W.jsx)(`path`,{d:`M9 7V4.5h6V7`}),(0,W.jsx)(`path`,{d:`M6.5 7l1 13h9l1-13`}),(0,W.jsx)(`path`,{d:`M10 11v6M14 11v6`})]}),hr=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`m5 12.5 4.5 4.5L19 6.5`})}),G=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`m6 6 12 12M18 6 6 18`})}),K=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 128 128`,...e,children:[(0,W.jsxs)(`defs`,{children:[(0,W.jsxs)(`linearGradient`,{id:`yafm-icon-bg`,x1:0,x2:1,y1:0,y2:1,children:[(0,W.jsx)(`stop`,{offset:0,stopColor:`#4a7bf7`}),(0,W.jsx)(`stop`,{offset:1,stopColor:`#8b5cf6`})]}),(0,W.jsxs)(`linearGradient`,{id:`yafm-icon-line`,x1:0,x2:1,y1:0,y2:0,children:[(0,W.jsx)(`stop`,{offset:0,stopColor:`#6366f1`}),(0,W.jsx)(`stop`,{offset:1,stopColor:`#8b5cf6`})]})]}),(0,W.jsx)(`rect`,{fill:`url(#yafm-icon-bg)`,height:128,rx:30,width:128}),(0,W.jsx)(`path`,{d:`M34 46a9 9 0 0 1 9-9h18a9 9 0 0 1 9 9v6H34z`,fill:`#dbeafe`,opacity:.9}),(0,W.jsx)(`rect`,{fill:`#f8fafc`,height:44,rx:12,width:68,x:30,y:52}),(0,W.jsx)(`rect`,{fill:`url(#yafm-icon-line)`,height:7,rx:3.5,width:32,x:43,y:70})]}),gr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M6 3h9l4 4v14H6z`}),(0,W.jsx)(`path`,{d:`M15 3v4h4`}),(0,W.jsx)(`path`,{d:`M9 12h7M9 15h7M9 18h4`})]}),_r=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`m8 8-4 4 4 4`}),(0,W.jsx)(`path`,{d:`m16 8 4 4-4 4`}),(0,W.jsx)(`path`,{d:`m13 5-2 14`})]}),q=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:16,rx:2.5,width:18,x:3,y:4}),(0,W.jsx)(`circle`,{cx:8.5,cy:9.5,r:1.4}),(0,W.jsx)(`path`,{d:`m4 17 5-5 4 4 3-3 4 4`})]}),vr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:14,rx:2.5,width:14,x:3,y:5}),(0,W.jsx)(`path`,{d:`m17 10 4-2.5v9L17 14z`})]}),yr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M9 17V6l10-2v10`}),(0,W.jsx)(`circle`,{cx:6.5,cy:17.5,r:2.5}),(0,W.jsx)(`circle`,{cx:16.5,cy:15.5,r:2.5})]}),br=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:16,rx:2.5,width:16,x:4,y:4}),(0,W.jsx)(`path`,{d:`M12 4v3M12 10v2M12 15v2`})]}),xr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M6 3h9l4 4v14H6z`}),(0,W.jsx)(`path`,{d:`M15 3v4h4`}),(0,W.jsx)(`path`,{d:`M9 17v-5h1.5a1.5 1.5 0 0 1 0 3H9`})]}),Sr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:16,rx:3,width:16,x:4,y:4}),(0,W.jsx)(`path`,{d:`m9 9 3 3-3 3M14 15h3`})]}),Cr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M6 20 12 4l6 16`}),(0,W.jsx)(`path`,{d:`M8.5 14h7`})]}),wr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`ellipse`,{cx:12,cy:6.5,rx:7,ry:2.8}),(0,W.jsx)(`path`,{d:`M5 6.5v5c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8v-5`}),(0,W.jsx)(`path`,{d:`M5 11.5v5c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8v-5`})]}),Tr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M6 3h8l4 4v14H6z`}),(0,W.jsx)(`path`,{d:`M9 12h6M9 15h6`})]}),Er=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:16,rx:2.5,width:16,x:4,y:4}),(0,W.jsx)(`path`,{d:`M4 9h16M4 15h16M10 4v16`})]}),Dr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:11,rx:2,width:16,x:4,y:4}),(0,W.jsx)(`path`,{d:`M12 15v4M8.5 21l3.5-3 3.5 3`})]}),Or=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M6 3h9l4 4v14H6z`}),(0,W.jsx)(`path`,{d:`M15 3v4h4`}),(0,W.jsx)(`path`,{d:`M9 12h6M9 15h6M9 18h3`})]}),kr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:7,rx:1.6,width:7,x:3.5,y:3.5}),(0,W.jsx)(`rect`,{height:7,rx:1.6,width:7,x:13.5,y:3.5}),(0,W.jsx)(`rect`,{height:7,rx:1.6,width:7,x:3.5,y:13.5}),(0,W.jsx)(`rect`,{height:7,rx:1.6,width:7,x:13.5,y:13.5})]}),Ar=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M4 20h4L20 8l-4-4L4 16z`}),(0,W.jsx)(`path`,{d:`m14 6 4 4`})]}),jr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:3.5,y:4,width:17,height:11.5,rx:2}),(0,W.jsx)(`path`,{d:`M8.5 20h7M12 15.5V20`})]}),Mr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2.5h7.5A2.5 2.5 0 0 1 21 10v7.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z`}),(0,W.jsx)(`path`,{d:`M8 12.5h8M8 15.5h5`})]}),Nr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M12 4v10`}),(0,W.jsx)(`path`,{d:`m8 10.5 4 4 4-4`}),(0,W.jsx)(`path`,{d:`M4.5 19.5h15`})]}),Pr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:16,rx:2.5,width:18,x:3,y:4}),(0,W.jsx)(`circle`,{cx:8.5,cy:9.5,r:1.4}),(0,W.jsx)(`path`,{d:`m4 17 5-5 4 4 3-3 4 4`})]}),Fr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M9 17V6l10-2v10`}),(0,W.jsx)(`circle`,{cx:6.5,cy:17.5,r:2.5}),(0,W.jsx)(`circle`,{cx:16.5,cy:15.5,r:2.5})]}),Ir=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:14,rx:2.5,width:14,x:3,y:5}),(0,W.jsx)(`path`,{d:`m17 10 4-2.5v9L17 14z`})]}),Lr=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z`})}),Rr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M4 5.5c2.5-1.1 5.2-.9 8 1v14c-2.8-1.9-5.5-2.1-8-1z`}),(0,W.jsx)(`path`,{d:`M20 5.5c-2.5-1.1-5.2-.9-8 1v14c2.8-1.9 5.5-2.1 8-1z`})]}),zr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:3.5,y:7.5,width:17,height:12,rx:2}),(0,W.jsx)(`path`,{d:`M9 7.5V5.8C9 4.8 9.8 4 10.8 4h2.4c1 0 1.8.8 1.8 1.8v1.7`}),(0,W.jsx)(`path`,{d:`M3.5 12.5c2.6 1.2 5.4 1.8 8.5 1.8s5.9-.6 8.5-1.8`})]}),Br=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z`})}),Vr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M7.5 8h9A4.5 4.5 0 0 1 21 12.5v.6a3.4 3.4 0 0 1-5.9 2.3L13.6 14h-3.2l-1.5 1.4A3.4 3.4 0 0 1 3 13.1v-.6A4.5 4.5 0 0 1 7.5 8z`}),(0,W.jsx)(`path`,{d:`M7.5 10.8v2.4M6.3 12h2.4`}),(0,W.jsx)(`circle`,{cx:16,cy:11.4,r:.7,fill:`currentColor`,stroke:`none`}),(0,W.jsx)(`circle`,{cx:17.6,cy:13,r:.7,fill:`currentColor`,stroke:`none`})]}),Hr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M4 8.5A1.5 1.5 0 0 1 5.5 7h2.1l1.2-2h6.4l1.2 2h2.1A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z`}),(0,W.jsx)(`circle`,{cx:12,cy:12.8,r:3.2})]}),Ur=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:3.5,y:4.5,width:17,height:15,rx:2}),(0,W.jsx)(`path`,{d:`m7.2 9.8 2.6 2.4-2.6 2.4M12.8 15h4`})]}),Wr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:4,y:4,width:16,height:6.4,rx:1.4}),(0,W.jsx)(`rect`,{x:4,y:13.6,width:16,height:6.4,rx:1.4}),(0,W.jsx)(`path`,{d:`M7.6 7.2h.01M7.6 16.8h.01`})]}),Gr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`m12 3 8 4.3v9.4L12 21l-8-4.3V7.3z`}),(0,W.jsx)(`path`,{d:`m4 7.3 8 4.4 8-4.4M12 11.7V21`})]}),Kr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`circle`,{cx:12,cy:12,r:8.5}),(0,W.jsx)(`path`,{d:`M3.5 12h17`}),(0,W.jsx)(`path`,{d:`M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.2-3.6-8.5S9.6 5.9 12 3.5z`})]}),qr=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`M12 20.3S4 15.6 4 10.6a4.3 4.3 0 0 1 8-2.2 4.3 4.3 0 0 1 8 2.2c0 5-8 9.7-8 9.7z`})}),J=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z`}),(0,W.jsx)(`path`,{d:`M8.5 10.5h7`})]}),Jr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,...e,children:[(0,W.jsx)(`rect`,{x:2.5,y:4.5,width:19,height:15,rx:2.5,fill:`none`,stroke:`currentColor`,strokeWidth:1.6}),(0,W.jsx)(`text`,{x:12,y:15.6,textAnchor:`middle`,fontFamily:`Segoe UI, Arial, sans-serif`,fontSize:8.5,fontWeight:700,fill:`currentColor`,stroke:`none`,children:`Aa
    `})]}),Yr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:8,y:8,width:12,height:12,rx:2}),(0,W.jsx)(`path`,{d:`M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2`})]}),Xr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`circle`,{cx:6,cy:6,r:2.5}),(0,W.jsx)(`circle`,{cx:6,cy:18,r:2.5}),(0,W.jsx)(`path`,{d:`M8 7.5 20 17M8 16.5 20 7`})]}),Y=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M9 4h6l1 2h3v14H5V6h3z`}),(0,W.jsx)(`path`,{d:`M9 12h6M9 16h6`})]}),Zr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M12 16V4`}),(0,W.jsx)(`path`,{d:`m7 9 5-5 5 5`}),(0,W.jsx)(`path`,{d:`M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5`})]}),Qr=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`M8 5.5v13l10-6.5z`})}),$r=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:3,y:4,width:18,height:16,rx:2}),(0,W.jsx)(`path`,{d:`M12 4v16`})]}),ei=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:3,y:4,width:18,height:16,rx:2}),(0,W.jsx)(`path`,{d:`M15 4v16`})]}),ti=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`currentColor`,...e,children:[(0,W.jsx)(`circle`,{cx:5,cy:12,r:1.6}),(0,W.jsx)(`circle`,{cx:12,cy:12,r:1.6}),(0,W.jsx)(`circle`,{cx:19,cy:12,r:1.6})]}),ni=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:10,rx:2,width:14,x:5,y:10}),(0,W.jsx)(`path`,{d:`M8 10V7a4 4 0 0 1 8 0v3`}),(0,W.jsx)(`path`,{d:`M12 14v2`})]}),ri=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M10 13a5 5 0 0 0 7.07 0l2.12-2.12a5 5 0 0 0-7.07-7.07L11 4.93`}),(0,W.jsx)(`path`,{d:`M14 11a5 5 0 0 0-7.07 0L4.81 13.12a5 5 0 0 0 7.07 7.07L13 19.07`})]}),ii=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z`}),(0,W.jsx)(`circle`,{cx:12,cy:12,r:3})]}),ai=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M10.6 5.2A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 3.9`}),(0,W.jsx)(`path`,{d:`M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7c1.9 0 3.6-.6 5.1-1.5`}),(0,W.jsx)(`path`,{d:`M9.9 9.9a3 3 0 0 0 4.2 4.2`}),(0,W.jsx)(`path`,{d:`m3 3 18 18`})]}),X=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.83-.44-1.12-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h1.99c3.05 0 5.56-2.5 5.56-5.55C21.97 6.01 17.46 2 12 2z`}),(0,W.jsx)(`path`,{d:`M13.5 6.5h.01M17.5 10.5h.01M8.5 7.5h.01M6.5 12.5h.01`})]}),oi=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M20.5 13.3 11.2 4H4v7.2l9.3 9.3a1.4 1.4 0 0 0 2 0l5.2-5.2a1.4 1.4 0 0 0 0-2z`}),(0,W.jsx)(`path`,{d:`M8.2 8.2h.01`})]}),si=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:2.5,y:5.5,width:19,height:13,rx:2.2}),(0,W.jsx)(`path`,{d:`M6.5 9.5h.01M10 9.5h.01M13.5 9.5h.01M17 9.5h.01M6.5 13h.01M17 13h.01M9 13.5h6`})]}),ci=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:3.5,y:3.5,width:17,height:17,rx:4.5}),(0,W.jsx)(`path`,{d:`m12 7.2 1.5 3.3 3.3 1.5-3.3 1.5-1.5 3.3-1.5-3.3L7.2 12l3.3-1.5z`})]}),li=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M4 7h16`}),(0,W.jsx)(`path`,{d:`M9.5 7V5.2c0-.7.5-1.2 1.2-1.2h2.6c.7 0 1.2.5 1.2 1.2V7`}),(0,W.jsx)(`path`,{d:`m6.6 7 .9 12a1.6 1.6 0 0 0 1.6 1.5h5.8a1.6 1.6 0 0 0 1.6-1.5l.9-12`}),(0,W.jsx)(`path`,{d:`m10.2 11.2 3.6 3.6M13.8 11.2l-3.6 3.6`})]}),ui=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M8.5 20.5H20.5`}),(0,W.jsx)(`path`,{d:`m14.2 4.1 5.7 5.7a1.5 1.5 0 0 1 0 2.1l-6.3 6.3a1.5 1.5 0 0 1-2.1 0l-5.7-5.7a1.5 1.5 0 0 1 0-2.1l6.3-6.3a1.5 1.5 0 0 1 2.1 0z`}),(0,W.jsx)(`path`,{d:`m9.9 7.8 6.6 6.6`})]}),di=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`circle`,{cx:6,cy:5,r:2.2}),(0,W.jsx)(`circle`,{cx:6,cy:19,r:2.2}),(0,W.jsx)(`circle`,{cx:18,cy:7,r:2.2}),(0,W.jsx)(`path`,{d:`M6 7.2v9.6`}),(0,W.jsx)(`path`,{d:`M18 9.2v.8a4 4 0 0 1-4 4H6`})]});function Z(e,t){return({size:n=t,...r})=>(0,W.jsx)(e,{"aria-hidden":!0,height:n,width:n,...r})}var fi=Z(Yn,18),pi=Z(Xn,18),mi=Z(Zn,18),hi=Z(Qn,18),gi=Z($n,16),_i=Z(er,16),vi=Z(tr,16),yi=Z(nr,16),bi=Z(rr,16),xi=Z(ir,16),Si=Z(ar,12),Ci=Z(or,18),wi=Z(sr,14),Ti=Z(cr,14),Q=Z(lr,14),Ei=Z(di,14),Di=Z(ur,18),Oi=Z(dr,16),ki=Z(fr,16),Ai=Z(pr,18),ji=Z(mr,18),Mi=Z(hr,14),Ni=Z(G,14),Pi=Z(ii,14),Fi=Z(ai,14),Ii=Z(K,18),Li=Z(gr,18),Ri=Z(_r,18),zi=Z(q,18),Bi=Z(vr,18),Vi=Z(yr,18),Hi=Z(br,18),Ui=Z(xr,18),Wi=Z(Sr,18),Gi=Z(Cr,18),Ki=Z(wr,18),qi=Z(Tr,18),Ji=Z(Er,18),Yi=Z(Dr,18),Xi=Z(Or,18),Zi=Z(kr,18),Qi=Z(Ar,16),$i=Z(jr,18),ea=Z(Mr,18),ta=Z(Nr,18),na=Z(Pr,18),ra=Z(Fr,18),ia=Z(Ir,18),aa=Z(Lr,18),oa=Z(Rr,18),sa=Z(zr,18),ca=Z(Br,18),la=Z(Vr,18),ua=Z(Hr,18),da=Z(Ur,18),fa=Z(Wr,18),pa=Z(Gr,18),ma=Z(Kr,18),ha=Z(qr,18),ga=Z(J,14),_a=Z(Jr,14),va=Z(Yr,16),ya=Z(Xr,16),ba=Z(Y,16),xa=Z(Zr,16),Sa=Z(Qr,16),Ca=Z($r,16),wa=Z(ei,16),Ta=Z(ti,16),Ea=Z(ni,14),Da=Z(X,18),Oa=Z(oi,18),ka=Z(si,18),Aa=Z(ci,18),ja=Z(li,18),Ma=Z(ui,18),Na=Z(ri,14),Pa={file:mi,folder:pi,text:Li,code:Ri,image:zi,video:Bi,audio:Vi,archive:Hi,pdf:Ui,executable:Wi,font:Gi,database:Ki,config:qi,spreadsheet:Ji,presentation:Yi,document:Xi},Fa={".png":`image`,".jpg":`image`,".jpeg":`image`,".gif":`image`,".webp":`image`,".bmp":`image`,".svg":`image`,".ico":`image`,".avif":`image`,".tif":`image`,".tiff":`image`,".mp4":`video`,".mkv":`video`,".avi":`video`,".mov":`video`,".webm":`video`,".wmv":`video`,".flv":`video`,".m4v":`video`,".mpg":`video`,".mpeg":`video`,".mp3":`audio`,".flac":`audio`,".wav":`audio`,".ogg":`audio`,".m4a":`audio`,".aac":`audio`,".wma":`audio`,".opus":`audio`,".zip":`archive`,".rar":`archive`,".7z":`archive`,".tar":`archive`,".gz":`archive`,".bz2":`archive`,".xz":`archive`,".zst":`archive`,".iso":`archive`,".cs":`code`,".js":`code`,".mjs":`code`,".ts":`code`,".tsx":`code`,".jsx":`code`,".py":`code`,".java":`code`,".kt":`code`,".rs":`code`,".go":`code`,".c":`code`,".h":`code`,".cpp":`code`,".hpp":`code`,".csproj":`code`,".sln":`code`,".json":`code`,".xml":`code`,".yml":`code`,".yaml":`code`,".toml":`code`,".sh":`code`,".ps1":`code`,".bat":`code`,".cmd":`code`,".lua":`code`,".html":`code`,".css":`code`,".scss":`code`,".txt":`text`,".md":`text`,".log":`text`,".rtf":`document`,".pdf":`pdf`,".doc":`document`,".docx":`document`,".odt":`document`,".pages":`document`,".xls":`spreadsheet`,".xlsx":`spreadsheet`,".csv":`spreadsheet`,".ods":`spreadsheet`,".ppt":`presentation`,".pptx":`presentation`,".odp":`presentation`,".exe":`executable`,".msi":`executable`,".com":`executable`,".appimage":`executable`,".dll":`executable`,".lnk":`executable`,".ttf":`font`,".otf":`font`,".woff":`font`,".woff2":`font`,".db":`database`,".sqlite":`database`,".sqlite3":`database`,".mdb":`database`,".ini":`config`,".cfg":`config`,".conf":`config`,".env":`config`,".properties":`config`};function Ia(e){let t=e.lastIndexOf(`.`);return t>0?Fa[e.slice(t).toLowerCase()]??`file`:`file`}function La({name:e,size:t}){let n=Pa[e??`file`]??mi;return(0,W.jsx)(n,{size:t})}var Ra={file:`file`,folder:`folder`,text:`text_file`,code:`source_file`,image:`image`,video:`video_2`,audio:`audio`,archive:`archive`,pdf:`pdf`,executable:`application`,font:`font`,database:`database`,config:`configuration`,spreadsheet:`spreadsheet`,presentation:`presentation`,document:`document`};function za(e,t,n,r){let i=e.toLowerCase();if(i.endsWith(`.lnk`))return r(`shortcut`);if(i.endsWith(`.url`)||i.endsWith(`.website`))return r(`internet_shortcut`);if(n!=null)return r(t?`folder_link`:`symbolic_link`);if(t)return r(`folder`);let a=e.lastIndexOf(`.`),o=a>0&&a<e.length-1?e.slice(a+1).toUpperCase():``,s=r(Ra[Ia(e)]??`file`);return o.length>0?`${o} ${s}`:r(`file`)}var Ba=Date.now(),Va=new Set,Ha=null,Ua=()=>{Ba=Date.now();for(let e of Va)e()};function Wa(e){return Va.add(e),Ha===null&&(Ha=window.setInterval(Ua,1e3)),()=>{Va.delete(e),Va.size===0&&Ha!==null&&(window.clearInterval(Ha),Ha=null)}}function Ga(){return Ba}function Ka({value:e}){let t=(0,B.useSyncExternalStore)(Wa,Ga);return(0,W.jsx)(W.Fragment,{children:o(e,t)})}var qa=new Map,Ja=new Map,Ya=0;function Xa(){try{let e=new URLSearchParams(window.location.search).get(`state`);if(!e)return;let t=e.replace(/-/g,`+`).replace(/_/g,`/`),n=Uint8Array.from(atob(t),e=>e.charCodeAt(0)),r=JSON.parse(new TextDecoder().decode(n));for(let[e,t]of Object.entries(r))typeof t==`string`&&qa.set(e,t)}catch{}}function Za(e){return E.available?qa.get(e)??null:localStorage.getItem(e)}function Qa(e,t){E.available?(qa.set(e,t),Ja.set(e,t),window.clearTimeout(Ya),Ya=window.setTimeout($a,200)):localStorage.setItem(e,t)}function $a(){if(Ya=0,Ja.size===0)return;let e=Object.fromEntries(Ja);Ja.clear(),E.request(`ui.state.set`,{entries:e}).catch(()=>void 0)}function eo(){if(Ja.size===0)return;let e=Object.fromEntries(Ja);Ja.clear(),E.request(`ui.state.set`,{entries:e}).catch(()=>void 0)}function to(e,t){let n=Za(e);if(n===null||n===``)return t;let r=Number(n);return Number.isFinite(r)?r:t}function no(e,t){Qa(e,String(t))}function ro(e){try{return JSON.parse(Za(e)??`null`)}catch{return null}}function io(e,t){Qa(e,JSON.stringify(t))}async function ao(e,t,n){return E.available?(await E.request(`pick.open`,{mode:e,extensions:t,initial:n},2147483647))?.paths[0]??null:null}function oo(e){return ao(`folder`,[],e??``)}function so(e){return ao(`file`,e??[],``)}async function co(e,t){if(!E.available)return{ok:!1,error:`Git is unavailable in the browser preview.`};try{return await E.request(t?`git.unstage`:`git.stage`,{paths:e})}catch(e){return{ok:!1,error:e instanceof Error?e.message:String(e)}}}async function lo(e,t=0,n=50){if(!E.available)throw Error(`Git is unavailable in the browser preview.`);return await E.request(`git.log`,{path:e,skip:t,limit:n})}var uo=[{extension:`.txt`,label:`text_file`},{extension:`.md`,label:`markdown_file`},{extension:`.json`,label:`json_file`},{extension:`.html`,label:`html_file`},{extension:`.css`,label:`css_file`},{extension:`.js`,label:`java_script_file`},{extension:`.ts`,label:`type_script_file`},{extension:`.cs`,label:`c_file`},{extension:`.py`,label:`python_file`},{extension:`.bat`,label:`batch_file`},{extension:`.ps1`,label:`power_shell_file`},{extension:`.csv`,label:`csv_file`},{extension:`.xml`,label:`xml_file`},{extension:`.yml`,label:`yaml_file`}],fo=null,po=0,mo=new Set;function ho(){po+=1;for(let e of mo)e()}function go(e){return mo.add(e),()=>mo.delete(e)}function _o(){return po}function vo(e){fo=e,ho()}function yo(){return(0,B.useSyncExternalStore)(go,_o,_o),fo}var bo=f(),xo=ie`
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
    background: rgba(var(--bg-rgb), var(--panel-alpha));
    backdrop-filter: var(--panel-blur);
    -webkit-backdrop-filter: var(--panel-blur);
    box-shadow: var(--shadow-panel);
`;function So({x:e,y:t,items:n,quick:r=[],onClose:i}){let[a,o]=(0,B.useState)([]),s=(0,B.useRef)(void 0);if((0,B.useEffect)(()=>{let e=e=>e instanceof Element&&e.closest(`[data-yafm-menu]`)!==null,t=t=>{e(t.target)||i()},n=e=>{e.key===`Escape`&&i()},r=()=>i(),a=t=>{e(t.target)||i()};return window.addEventListener(`pointerdown`,t),window.addEventListener(`keydown`,n),window.addEventListener(`blur`,r),window.addEventListener(`resize`,r),window.addEventListener(`scroll`,a,!0),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`keydown`,n),window.removeEventListener(`blur`,r),window.removeEventListener(`resize`,r),window.removeEventListener(`scroll`,a,!0)}},[i]),(0,B.useEffect)(()=>()=>window.clearTimeout(s.current),[]),n.length===0&&r.length===0)return null;let c=Math.max(8,Math.min(e,window.innerWidth-280)),l=Math.max(8,Math.min(t,window.innerHeight-(n.length*32+76))),u=()=>window.clearTimeout(s.current),d=e=>{u(),s.current=window.setTimeout(()=>o(t=>t.slice(0,e)),180)},f=(e,t,n)=>{u();let r=e.currentTarget.getBoundingClientRect(),i=r.right+248>window.innerWidth?Math.max(8,r.left-248):r.right+4,a=Math.min(320,t.length*30+16),s=Math.max(8,Math.min(r.top,window.innerHeight-a-8));o(e=>[...e.slice(0,n),{items:t,left:i,top:s}])},p=e=>{i(),e.onSelect()},m=(e,t)=>{let n=[],r;return e.forEach((e,i)=>{e.group&&e.group!==r&&(n.length>0&&n.push((0,W.jsx)(Mo,{},`group-rule-${i}`)),n.push((0,W.jsx)(jo,{children:e.group},`group-${i}`)),r=e.group),e.separatorBefore&&n.length>0&&n.push((0,W.jsx)(Mo,{},`rule-${i}`));let a=(e.children?.length??0)>0;n.push((0,W.jsxs)(Oo,{$danger:e.danger,$depth:e.depth,"data-shortcut":e.shortcut,disabled:e.disabled,onClick:n=>{a?f(n,e.children,t):p(e)},onPointerEnter:a?n=>f(n,e.children,t):void 0,onPointerLeave:a?()=>d(t):void 0,role:`menuitem`,title:e.tooltip??e.label,type:`button`,children:[(0,W.jsx)(ko,{children:e.loading?(0,W.jsx)(No,{}):e.icon}),(0,W.jsx)(Ao,{children:e.label}),a?(0,W.jsx)(Si,{size:12}):e.checked&&(0,W.jsx)(Mi,{size:12})]},`${e.label}-${i}`))}),n};return(0,bo.createPortal)((0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(Co,{"data-yafm-menu":!0,onContextMenu:e=>e.preventDefault(),onPointerLeave:()=>d(0),role:`menu`,style:{left:c,top:l,maxHeight:Math.max(160,window.innerHeight-l-8)},children:[r.length>0&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(wo,{children:r.map((e,t)=>(0,W.jsxs)(To,{$danger:e.danger,"data-shortcut":e.shortcut,disabled:e.disabled,onClick:()=>p(e),title:e.label,type:`button`,children:[(0,W.jsx)(Eo,{children:e.icon}),(0,W.jsx)(Do,{children:e.label})]},`${e.label}-${t}`))}),(0,W.jsx)(Mo,{})]}),m(n,0)]}),a.map((e,t)=>(0,W.jsx)(Co,{"data-yafm-menu":!0,onPointerEnter:u,onPointerLeave:()=>d(t),role:`menu`,style:{left:e.left,minWidth:240,top:e.top,maxHeight:Math.max(160,window.innerHeight-e.top-8)},children:m(e.items,t+1)},`${t}-${e.left}-${e.top}`))]}),document.body)}var Co=C.div`
    position: fixed;
    z-index: 5000;
    display: flex;
    flex-direction: column;
    min-width: 280px;
    max-height: calc(100vh - 16px);
    overflow-y: auto;
    padding: 6px;
    ${xo}
    ${Ue}
    transform-origin: top left;
`,wo=C.div`
    display: flex;
    gap: 2px;
    padding: 3px;
`,To=C.button`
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
`,Eo=C.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
`,Do=C.span`
    max-width: 66px;
    overflow: hidden;
    font-size: 10px;
    line-height: 1.2;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Oo=C.button`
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
`,ko=C.span`
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: var(--text-muted);

    img {
        display: block;
    }
`,Ao=C.span`
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,jo=C.div`
    padding: 7px 10px 3px;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--text-muted);
`,Mo=C.span`
    display: block;
    height: 1px;
    margin: 4px 8px;
    background: var(--border-color);
`,No=C.span`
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
`;function Po({menu:e,directory:t,target:n,targets:r,shortcuts:a,canPaste:o=!1,onClose:s,onOpen:c,onOpenFile:l,onSelectEntry:u,onOpenExternally:d,onRename:f,onDelete:p,onCopy:m,onPaste:h,onCreateFolder:g,onCreateFile:_,creationOnly:b=!1,onRefresh:x,onAddToTray:C,onAddFavorite:w,onRemoveFavorite:T,favoritePaths:E,onExtractArchive:D,onOpenAsArchive:k,onAddToStartMenu:ee,allowCompression:te=!1,platform:ne,onCompressTo:re,onArchiveCreated:ie,gitEntries:ae,onGitChanged:oe}){let A=O(),se=yo(),j=y(t),ce=ne===`windows`,[le,ue]=(0,B.useState)({verbs:[],safe:!0,loading:!1}),[de,fe]=(0,B.useState)({recommended:[],other:[],loading:!1}),[pe,me]=(0,B.useState)(null),he=(0,B.useRef)(0),ge=(0,B.useRef)(0),_e=e?.paths.length===1,ve=e?.background?t?[t]:[]:e?.paths??[],ye=e?.background?t||null:_e&&n?.isDirectory?n.path:null;if((0,B.useEffect)(()=>{if(!e){ue({verbs:[],safe:!0,loading:!1}),fe({recommended:[],other:[],loading:!1});return}let t=++he.current;ue({verbs:[],safe:!0,loading:ce&&ve.length>0&&!j}),ce&&ve.length>0&&!j&&Ot(ve).then(e=>{he.current===t&&ue({...e,loading:!1})},()=>{he.current===t&&ue({verbs:[],safe:!0,loading:!1})});let r=++ge.current;!j&&_e&&n&&ce?(fe({recommended:[],other:[],loading:!0}),yt(n.path).then(e=>{ge.current===r&&fe({...e,loading:!1})},()=>{ge.current===r&&fe({recommended:[],other:[],loading:!1})})):fe({recommended:[],other:[],loading:!1})},[e,_e,n?.path,n?.isDirectory,ve.length,j]),(0,B.useEffect)(()=>{if(!e||j||!ye){me(null);return}let t=!0;return vt(ye).then(e=>{t&&me(e)},()=>{t&&me(null)}),()=>{t=!1}},[e,ye,j]),!e)return null;let M=[],be=[],N=new Set((E??[]).map(i)),xe=e.background?t?[t]:[]:e.paths,Se=xe.length>0&&xe.every(e=>N.has(i(e))),Ce=(e.background?[]:r??(n?[n]:e.paths.map(e=>({path:e,isDirectory:!1})))).filter(e=>!e.isDirectory&&S(e.path)).map(e=>e.path),we=()=>n?Te(n.path,n.isDirectory):`Archive`,Te=(e,t)=>{let n=v(e);if(t)return n||`Archive`;let r=n.lastIndexOf(`.`);return r>0?n.slice(0,r):n||`Archive`},Ee=async(e,n=we())=>{let r=await Et(e,{directory:t,name:n,format:`zip`,level:5});r.cancelled||(r.ok&&r.path?ie?.(r.path,!0):F(r.error??A(`could_not_create_the_archive`)))},De=async e=>{try{await navigator.clipboard.writeText(e.join(`
`))}catch{}},P=new Map(Object.entries(ae??{}).map(([e,t])=>[e.toLowerCase(),t])),Oe=e=>P.get(v(e).toLowerCase())??null,ke=async(e,t)=>{let n=await co(e,t);n.ok?oe?.():F(n.error??A(`git_index_change_failed`))},Ae=async()=>{if(!ye||pe===null)return;let e=await ft(ye,!pe);e.ok?(me(e.enabled),x?.()):F(e.error??A(`could_not_change_the_case_sensitivity`))},je=async(e,t,n,r,i=!1)=>{let a=n.replace(/[\\/]+$/,``),o=await xt(e,t,`${a}\\${r}`);if(!i&&!o.ok&&/exist/i.test(o.error??``))for(let n=1;n<=9&&(o=await xt(e,t,`${a}\\${Io(r,n)}`),!o.ok&&/exist/i.test(o.error??``));n++);o.ok?x?.():F(o.error??A(`could_not_create_the_link`))},I=async e=>{if(!n)return;let r=await oo(t);r&&await je(e,n.path,r,v(n.path),e.endsWith(`-copy`))},Me=async e=>{let n=se?.paths??[];for(let r of n){let n=e===`symbolic-file`&&r.isDirectory?`symbolic-folder`:e===`symbolic-folder`&&!r.isDirectory?`symbolic-file`:e;if(n===`hard`&&r.isDirectory)continue;let a=n===`smart-copy`||n===`smart-mirror`||n===`multi-version-smart-copy`||n===`hard-copy`||n===`symbolic-copy`;if(a&&!r.isDirectory)continue;let o=r.path.replace(/[\\/][^\\/]+$/,``),s=i(o)===i(t);await je(n,r.path,t,v(r.path),a&&!s)}},Ne=async e=>{let t=null;for(let n of e)t??=(await ht(n)).error;t?F(t):x?.()},Pe=async e=>{let n=e===`file`?await so():await oo();if(!n)return;let r=await ht(n,t);r.ok?x?.():F(r.error??A(`could_not_create_the_shortcut`))},Fe=async()=>{let t=(await wt(e?.paths??[])).filter(e=>e.exists).map(e=>({path:e.path,isDirectory:e.isDirectory}));t.length>0&&vo({paths:t})},Ie=()=>{let e=se?.paths??[];if(e.length===0)return[];let t=e.some(e=>!e.isDirectory),n=e.some(e=>e.isDirectory);return[{label:A(`cancel_selected_link`),icon:(0,W.jsx)(Ni,{size:14}),onSelect:()=>vo(null)},...t?[{label:A(`hard_link`),icon:(0,W.jsx)(mi,{size:14}),separatorBefore:!0,onSelect:()=>void Me(`hard`)}]:[],{label:A(`symbolic_link`),icon:(0,W.jsx)(mi,{size:14}),separatorBefore:!t,onSelect:()=>void Me(`symbolic-file`)},...n?[...ce?[{label:A(`directory_junction`),icon:(0,W.jsx)(pi,{size:14}),onSelect:()=>void Me(`junction`)}]:[],{label:A(`smart_copy`),icon:(0,W.jsx)(va,{size:14}),separatorBefore:!0,onSelect:()=>void Me(`smart-copy`)},{label:A(`smart_mirror`),icon:(0,W.jsx)(va,{size:14}),onSelect:()=>void Me(`smart-mirror`)},{label:A(`multi_version_smart_copy`),icon:(0,W.jsx)(va,{size:14}),onSelect:()=>void Me(`multi-version-smart-copy`)},{label:A(`hardlink_copy`),icon:(0,W.jsx)(va,{size:14}),separatorBefore:!0,onSelect:()=>void Me(`hard-copy`)},{label:A(`symbolic_link_copy`),icon:(0,W.jsx)(va,{size:14}),onSelect:()=>void Me(`symbolic-copy`)}]:[]]};if(e.background){if(g&&be.push({label:A(`new_folder`),icon:(0,W.jsx)(yi,{size:16}),shortcut:U(a.newFolder),onSelect:g}),_||g){let e=[];g&&(e.push({label:A(`folder`),icon:(0,W.jsx)(pi,{size:14}),onSelect:()=>g(!1)}),!j&&ce&&e.push({label:A(`case_sensitive_folder`),icon:(0,W.jsx)(_a,{size:14}),onSelect:()=>g(!0)})),_&&e.push(...uo.map((e,t)=>({label:`${A(e.label)} (${e.extension})`,icon:(0,W.jsx)(mi,{size:14}),separatorBefore:t===0,onSelect:()=>_(e.extension)}))),!j&&ce&&e.push({label:A(`shortcut_to_a_file`),icon:(0,W.jsx)(xa,{size:14}),separatorBefore:!0,onSelect:()=>void Pe(`file`)},{label:A(`shortcut_to_a_folder`),icon:(0,W.jsx)(pi,{size:14}),onSelect:()=>void Pe(`folder`)}),M.push({label:A(`new`),icon:(0,W.jsx)(yi,{size:14}),children:e,onSelect:()=>void 0})}if(j||M.push({label:A(`create_link`),icon:(0,W.jsx)(xa,{size:14}),disabled:!se,children:Ie(),onSelect:()=>void 0}),b)return(0,W.jsx)(So,{items:M,onClose:s,quick:be,x:e.x,y:e.y});!j&&c&&M.push({label:A(`open_in_new_tab`),icon:(0,W.jsx)(yi,{size:14}),onSelect:()=>c(t,!0)}),M.push({label:A(`copy_as_path`),icon:(0,W.jsx)(va,{size:14}),onSelect:()=>void De([t])}),C&&M.push({label:A(`add_to_file_tray`),icon:(0,W.jsx)(pa,{size:14}),onSelect:()=>C([t])}),!j&&(Se?T:w)&&M.push({label:A(Se?`remove_from_favorites`:`add_to_favorites`),icon:Se?(0,W.jsx)(ga,{size:14}):(0,W.jsx)(ha,{size:14}),onSelect:()=>Se?T?.([t]):w?.([t])}),!j&&pe!==null&&M.push({label:A(`case_sensitive_names`),icon:(0,W.jsx)(_a,{size:14}),checked:pe,onSelect:()=>void Ae()}),!j&&te&&(M.push({label:A(`open_in_terminal`),icon:(0,W.jsx)(da,{size:14}),onSelect:()=>void R(t)}),M.push({label:A(ce?`show_in_explorer`:`show_in_file_manager`),icon:(0,W.jsx)(pi,{size:14}),separatorBefore:!0,onSelect:()=>void z(t)})),h&&be.push({label:A(`paste`),icon:(0,W.jsx)(ba,{size:16}),disabled:!o,shortcut:U(a.paste),onSelect:()=>h(t)}),j||be.push({label:A(`properties`),icon:(0,W.jsx)(Ci,{size:16}),shortcut:U(a.properties),onSelect:()=>void pt([t])})}else{if(u&&M.push({label:A(`choose`),icon:(0,W.jsx)(Mi,{size:14}),onSelect:()=>{u(n?e.paths.length>1?[...e.paths]:[n.path]:[...e.paths])}}),c&&M.push({label:A(`open`),icon:(0,W.jsx)(xi,{size:14}),onSelect:()=>{n?.isDirectory?c(n.path):n&&(d??l)?.(n.path)}}),n?.isDirectory&&(c&&M.push({label:A(`open_in_new_tab`),icon:(0,W.jsx)(yi,{size:14}),onSelect:()=>c(n.path,!0)}),h&&M.push({label:A(`paste_into_folder`),icon:(0,W.jsx)(ba,{size:14}),disabled:!o,onSelect:()=>h(n.path)}),j||M.push({label:A(`open_in_terminal`),icon:(0,W.jsx)(da,{size:14}),onSelect:()=>void R(n.path)})),!j&&_e&&n&&!n.isDirectory&&k&&M.push({label:A(`open_as_archive`),icon:(0,W.jsx)(Hi,{size:14}),onSelect:()=>k(n.path)}),!j&&oe&&e.paths.length>0){let t=[],n=[];for(let r of e.paths){let e=Oe(r);e!==null&&e!==`!!`&&((e===`??`||e[1]!==`.`)&&n.push(r),e!==`??`&&e[0]!==`.`&&t.push(r))}let r=[];n.length>0&&r.push({label:A(`git_stage`),icon:(0,W.jsx)(Ei,{size:14}),onSelect:()=>void ke(n,!1)}),t.length>0&&r.push({label:A(`git_unstage`),icon:(0,W.jsx)(Ei,{size:14}),onSelect:()=>void ke(t,!0)}),r.length>0&&M.push({label:A(`git`),icon:(0,W.jsx)(Ei,{size:14}),separatorBefore:!0,children:r,onSelect:()=>void 0})}if(!j&&Ce.length>0&&D&&M.push({label:A(`extract_archive`),icon:(0,W.jsx)(Hi,{size:14}),separatorBefore:!0,children:[{label:A(`extract_here`),icon:(0,W.jsx)(Hi,{size:14}),onSelect:()=>D(Ce,`here`)},{label:A(`extract_to_a_folder_named_after_the_archive`),icon:(0,W.jsx)(Hi,{size:14}),onSelect:()=>D(Ce,`named`)},{label:A(`auto_extract_to_the_current_folder`),icon:(0,W.jsx)(Hi,{size:14}),onSelect:()=>D(Ce,`auto`)},{label:A(`extract_here_and_delete`),icon:(0,W.jsx)(Hi,{size:14}),separatorBefore:!0,onSelect:()=>D(Ce,`here-delete`)},{label:A(`extract_to_a_folder_and_delete_archive`),icon:(0,W.jsx)(Hi,{size:14}),onSelect:()=>D(Ce,`named-delete`)},{label:A(`auto_extract_and_delete_archive`),icon:(0,W.jsx)(Hi,{size:14}),onSelect:()=>D(Ce,`auto-delete`)},{label:A(`extract_to`),icon:(0,W.jsx)(pi,{size:14}),separatorBefore:!0,onSelect:()=>D(Ce,`choose`)}],onSelect:()=>void 0}),ne===`windows`&&!j&&_e&&n&&ee&&M.push({label:A(`add_to_start_menu`),icon:(0,W.jsx)(aa,{size:14}),separatorBefore:!0,children:[{label:A(`add_to_user_start_menu`),icon:(0,W.jsx)(aa,{size:14}),onSelect:()=>ee(n.path,`user`,!1)},{label:A(`pin_to_user_start_menu`),icon:(0,W.jsx)(wi,{size:14}),onSelect:()=>ee(n.path,`user`,!0)},{label:A(`add_to_global_start_menu`),icon:(0,W.jsx)(ma,{size:14}),separatorBefore:!0,onSelect:()=>ee(n.path,`machine`,!1)},{label:A(`pin_to_global_start_menu`),icon:(0,W.jsx)(wi,{size:14}),onSelect:()=>ee(n.path,`machine`,!0)}],onSelect:()=>void 0}),!j&&ce&&_e&&n){let e=[];if(de.loading)e.push({label:A(`loading_apps`),loading:!0,disabled:!0,onSelect:()=>void 0});else{for(let t of de.recommended)e.push({label:t.name,group:A(`suggested_apps`),icon:t.icon?(0,W.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,W.jsx)(Wi,{size:14}),onSelect:()=>void Nt(n.path,t.path).then(e=>{e||mt(n.path)})});for(let t of de.other)e.push({label:t.name,group:A(`other_apps`),icon:t.icon?(0,W.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,W.jsx)(Wi,{size:14}),onSelect:()=>void Nt(n.path,t.path).then(e=>{e||mt(n.path)})})}e.push({label:A(`choose_another_app`),icon:(0,W.jsx)(Wi,{size:14}),separatorBefore:!0,onSelect:()=>void mt(n.path)}),M.push({label:A(`open_with_2`),icon:(0,W.jsx)(Wi,{size:14}),children:e,onSelect:()=>void mt(n.path)})}if(!j&&ne===`windows`&&e.paths.length>0&&M.push({label:A(`share`),icon:(0,W.jsx)(xa,{size:14}),separatorBefore:!0,onSelect:()=>void rt(e.paths).then(e=>{e.ok||F(e.error??A(`could_not_open_the_share_sheet`))})}),j||M.push({label:A(`compress`),icon:(0,W.jsx)(Hi,{size:14}),separatorBefore:!0,children:[{label:A(`compress_to_zip`),icon:(0,W.jsx)(Hi,{size:14}),onSelect:()=>void Ee(e.paths)},{label:A(`compress_to`),icon:(0,W.jsx)(Hi,{size:14}),onSelect:()=>re?.(e.paths,we())}],onSelect:()=>void 0}),!j&&(e?.paths.length??0)>0){let e=[{label:A(`select_link_source`),icon:(0,W.jsx)(xa,{size:14}),onSelect:()=>void Fe()},...se?[{label:A(`cancel_selected_link`),icon:(0,W.jsx)(Ni,{size:14}),onSelect:()=>vo(null)}]:[],..._e&&n?n.isDirectory?[{label:A(`symbolic_link`),icon:(0,W.jsx)(pi,{size:14}),separatorBefore:!0,onSelect:()=>void I(`symbolic-folder`)},...ce?[{label:A(`directory_junction`),icon:(0,W.jsx)(pi,{size:14}),onSelect:()=>void I(`junction`)}]:[],{label:A(`smart_copy`),icon:(0,W.jsx)(va,{size:14}),separatorBefore:!0,onSelect:()=>void I(`smart-copy`)},{label:A(`smart_mirror`),icon:(0,W.jsx)(va,{size:14}),onSelect:()=>void I(`smart-mirror`)},{label:A(`multi_version_smart_copy`),icon:(0,W.jsx)(va,{size:14}),onSelect:()=>void I(`multi-version-smart-copy`)},{label:A(`hardlink_copy`),icon:(0,W.jsx)(va,{size:14}),separatorBefore:!0,onSelect:()=>void I(`hard-copy`)},{label:A(`symbolic_link_copy`),icon:(0,W.jsx)(va,{size:14}),onSelect:()=>void I(`symbolic-copy`)}]:[{label:A(`symbolic_link`),icon:(0,W.jsx)(mi,{size:14}),separatorBefore:!0,onSelect:()=>void I(`symbolic-file`)},{label:A(`hard_link`),icon:(0,W.jsx)(mi,{size:14}),onSelect:()=>void I(`hard`)}]:[]];M.push({label:A(`create_link`),icon:(0,W.jsx)(xa,{size:14}),children:e,onSelect:()=>void 0})}!j&&ce&&e.paths.length>0&&M.push({label:A(`create_shortcut`),icon:(0,W.jsx)(xa,{size:14}),onSelect:()=>void Ne(e.paths)}),!j&&n?.isDirectory&&pe!==null&&M.push({label:A(`case_sensitive_names`),icon:(0,W.jsx)(_a,{size:14}),checked:pe,onSelect:()=>void Ae()}),M.push({label:A(`copy_as_path`),icon:(0,W.jsx)(va,{size:14}),onSelect:()=>void De(e.paths)}),C&&M.push({label:A(`add_to_file_tray`),icon:(0,W.jsx)(pa,{size:14}),onSelect:()=>C(e.paths)}),!j&&(Se?T:w)&&M.push({label:A(Se?`remove_from_favorites`:`add_to_favorites`),icon:Se?(0,W.jsx)(ga,{size:14}):(0,W.jsx)(ha,{size:14}),onSelect:()=>Se?T?.(xe):w?.(xe)}),j||M.push({label:A(ce?`show_in_explorer`:`show_in_file_manager`),icon:(0,W.jsx)(pi,{size:14}),separatorBefore:!0,onSelect:()=>void z(xe[0])}),m&&be.push({label:A(`cut`),icon:(0,W.jsx)(ya,{size:16}),shortcut:U(a.cut),onSelect:()=>m(e.paths,!0)},{label:A(`copy`),icon:(0,W.jsx)(va,{size:16}),shortcut:U(a.copy),onSelect:()=>m(e.paths,!1)}),_e&&n&&f&&be.push({label:A(`rename`),icon:(0,W.jsx)(Qi,{size:16}),shortcut:U(a.rename),onSelect:()=>f(n.path)}),p&&be.push({label:A(`delete`),icon:(0,W.jsx)(ji,{size:16}),danger:!0,shortcut:U(a.delete),onSelect:()=>p(e.paths)}),j||be.push({label:A(`properties`),icon:(0,W.jsx)(Ci,{size:16}),shortcut:U(a.properties),onSelect:()=>void pt(e.paths)})}if(le.loading)M.push({label:A(`more_actions`),icon:(0,W.jsx)(Wi,{size:14}),loading:!0,disabled:!0,separatorBefore:!0,onSelect:()=>void 0});else if(le.verbs.length>0){let e={items:[],children:new Map};for(let t of le.verbs){let n=e;for(let e of t.groupPath??[]){let t=n.children.get(e);t||(t={items:[],children:new Map},n.children.set(e,t)),n=t}n.items.push(t)}let t=e=>{for(let t of e.items)if(t.groupIcon)return t.groupIcon;for(let n of e.children.values()){let e=t(n);if(e)return e}return null},n=e=>[...e.items.map(e=>({label:e.label,icon:(0,W.jsx)(Fo,{source:e.icon}),disabled:!e.enabled,checked:e.checked,onSelect:()=>void Mt(ve,le.safe,e.verb,e.offset)})),...[...e.children.entries()].map(([e,r])=>({label:e,icon:(0,W.jsx)(Fo,{source:t(r)}),children:n(r),onSelect:()=>void 0}))];M.push({label:A(le.safe?`more_actions`:`more_actions_extensions`),icon:(0,W.jsx)(Wi,{size:14}),separatorBefore:!0,children:n(e),onSelect:()=>void 0})}return(0,W.jsx)(So,{items:M,onClose:s,quick:be,x:e.x,y:e.y})}function Fo({source:e}){if(!e)return null;if(e.startsWith(`data:`))return(0,W.jsx)(`img`,{alt:``,height:14,src:e,width:14});switch(e.startsWith(`icon:`)?e.slice(5):e){case`open`:return(0,W.jsx)(xi,{size:14});case`document`:return(0,W.jsx)(Xi,{size:14});case`cut`:return(0,W.jsx)(ya,{size:14});case`copy`:return(0,W.jsx)(va,{size:14});case`paste`:return(0,W.jsx)(ba,{size:14});case`trash`:return(0,W.jsx)(ji,{size:14});case`pencil`:return(0,W.jsx)(Qi,{size:14});case`gear`:return(0,W.jsx)(Ci,{size:14});case`star`:return(0,W.jsx)(aa,{size:14});case`pin`:return(0,W.jsx)(wi,{size:14});case`executable`:return(0,W.jsx)(Wi,{size:14});case`share`:return(0,W.jsx)(xa,{size:14});case`arrow`:return(0,W.jsx)(xi,{size:14});default:return(0,W.jsx)(Ii,{size:14})}}function Io(e,t){let n=e.lastIndexOf(`.`);return n>0?`${e.slice(0,n)} (${t})${e.slice(n)}`:`${e} (${t})`}function Lo({value:e,options:t,onChange:n,disabled:r,width:i,icon:a,tooltip:o,zIndex:s=3200}){let c=O(),[l,u]=(0,B.useState)(null),d=(0,B.useRef)(null),f=t.find(t=>t.value===e)??t[0];return(0,B.useEffect)(()=>{if(!l)return;let e=()=>u(null),t=t=>{let n=t.target;n instanceof Node&&d.current?.contains(n)||n instanceof Element&&n.closest(`[data-select-menu]`)||e()},n=t=>{t.key===`Escape`&&e()};return window.addEventListener(`pointerdown`,t,!0),window.addEventListener(`keydown`,n,!0),window.addEventListener(`blur`,e),window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`pointerdown`,t,!0),window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`blur`,e),window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,e)}},[l]),(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(Ro,{$icon:a!==void 0,"aria-expanded":l!==null,"aria-haspopup":`listbox`,disabled:r,onClick:()=>{if(l){u(null);return}let e=d.current?.getBoundingClientRect();if(!e)return;let n=t.length*31+10,r=e.bottom+4+n>window.innerHeight;u({left:e.left,width:e.width,top:r?void 0:e.bottom+4,bottom:r?window.innerHeight-e.top+4:void 0})},ref:d,style:i&&!a?{width:i}:void 0,title:o??f?.title,type:`button`,children:[a===void 0?(0,W.jsx)(zo,{children:f?.label??``}):(0,W.jsx)(Bo,{children:a}),a===void 0&&(0,W.jsx)(Vo,{children:(0,W.jsx)(Si,{size:11})})]}),l&&(0,bo.createPortal)((0,W.jsx)(Ho,{"aria-label":c(`options`),"data-select-menu":`true`,$menuZIndex:s,role:`listbox`,style:{bottom:l.bottom,left:l.left,minWidth:l.width,top:l.top},children:t.map(t=>(0,W.jsxs)(Uo,{$active:t.value===e,"aria-selected":t.value===e,onClick:()=>{n(t.value),u(null)},role:`option`,title:t.title,type:`button`,children:[(0,W.jsx)(Wo,{children:t.label}),t.value===e&&(0,W.jsx)(Mi,{size:11})]},t.value))}),document.body)]})}var Ro=C.button`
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
`,zo=C.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Bo=C.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-secondary);
`,Vo=C.span`
    display: inline-flex;
    flex-shrink: 0;
    color: var(--text-muted);
    transform: rotate(90deg);
`,Ho=C.div`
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
    ${Ue}
`,Uo=C.button`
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
`,Wo=C.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Go=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],Ko=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],qo=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],Jo=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],Yo=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function Xo({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=O(),a=(0,B.useRef)(null),[o,s]=(0,B.useState)(e),[c,l]=(0,B.useState)(t),[u,d]=(0,B.useState)(`zip`),[f,p]=(0,B.useState)(`5`),[m,h]=(0,B.useState)(`default`),[g,_]=(0,B.useState)(`none`),[v,y]=(0,B.useState)(``),[b,x]=(0,B.useState)(`0`),[S,C]=(0,B.useState)(!1);(0,B.useEffect)(()=>{a.current?.focus(),a.current?.select();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),n()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[n]);let w=Go.find(e=>e.value===u)??Go[0],T=u===`zip`||u===`zipx`,E=g!==`none`,D=T||u===`7z`,k=u===`zip`||u===`7z`,ee=async()=>{if(S||!c.trim()||!o||E&&v.length===0)return;C(!0);let e=r({directory:o,name:c.trim(),format:u,level:w.level?Number(f):0,method:T?m:null,encryption:D?g:`none`,password:E?v:void 0,splitSize:k?Number(b):0});n(),await e};return(0,bo.createPortal)((0,W.jsx)(Zo,{onPointerDown:e=>{e.target===e.currentTarget&&!S&&n()},children:(0,W.jsxs)(Qo,{"aria-modal":`true`,role:`dialog`,children:[(0,W.jsx)($o,{children:i(`compress_to`)}),(0,W.jsxs)(es,{children:[(0,W.jsx)(ts,{children:i(`archive_name`)}),(0,W.jsx)(ns,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&ee()}}),(0,W.jsx)(rs,{children:w.extension})]}),(0,W.jsxs)(es,{children:[(0,W.jsx)(ts,{children:i(`format`)}),(0,W.jsx)(Lo,{onChange:e=>d(e),options:Go.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),(0,W.jsxs)(es,{children:[(0,W.jsx)(ts,{children:i(`method`)}),(0,W.jsx)(Lo,{disabled:!T,onChange:h,options:Ko.map(e=>({...e,label:i(e.label)})),value:T?m:`default`,width:236,zIndex:3700})]}),(0,W.jsxs)(es,{children:[(0,W.jsx)(ts,{children:i(`encryption`)}),(0,W.jsx)(Lo,{disabled:!D,onChange:e=>{_(e),e===`none`&&y(``)},options:qo.map(e=>({...e,label:i(e.label)})),value:D?g:`none`,width:236,zIndex:3700})]}),E&&(0,W.jsxs)(es,{children:[(0,W.jsx)(ts,{children:i(`password`)}),(0,W.jsx)(ns,{autoFocus:!0,onChange:e=>y(e.target.value),type:`password`,value:v})]}),(0,W.jsxs)(es,{children:[(0,W.jsx)(ts,{children:i(`split_volumes`)}),(0,W.jsx)(Lo,{disabled:!k,onChange:x,options:Jo.map(e=>({...e,label:i(e.label)})),value:k?b:`0`,width:236,zIndex:3700})]}),(0,W.jsxs)(es,{children:[(0,W.jsx)(ts,{children:i(`compression_level`)}),(0,W.jsx)(Lo,{disabled:!w.level,onChange:p,options:Yo.map(e=>({...e,label:i(e.label)})),value:w.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,W.jsxs)(es,{$stack:!0,children:[(0,W.jsx)(ts,{children:i(`destination`)}),(0,W.jsxs)(is,{children:[(0,W.jsx)(as,{title:o,children:o}),(0,W.jsx)(ss,{disabled:S,onClick:()=>void oo(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,W.jsxs)(os,{children:[(0,W.jsx)(ss,{disabled:S,onClick:n,type:`button`,children:i(`cancel`)}),(0,W.jsx)(cs,{disabled:S||!c.trim()||E&&v.length===0,onClick:()=>void ee(),type:`button`,children:i(S?`compressing`:`compress`)})]})]})}),document.body)}var Zo=C.div`
    position: fixed;
    inset: 0;
    z-index: 3600;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    ${ze}
`,Qo=C.div`
    width: min(490px, 100%);
    padding: 18px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${Be}
`,$o=C.h2`
    margin: 0 0 18px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,es=C.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,ts=C.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,ns=C.input`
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
`,rs=C.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,is=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,as=C.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,os=C.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 20px;
`,ss=C.button`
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
`,cs=C(ss)`
    border-color: rgba(var(--accent-rgb), 0.45);
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--text-primary);
`;function ls({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=O(),o=(0,B.useRef)(null);return(0,B.useEffect)(()=>{o.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),r()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[r]),(0,bo.createPortal)((0,W.jsx)(ds,{onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,W.jsxs)(fs,{role:`alertdialog`,"aria-modal":`true`,children:[(0,W.jsx)(ps,{children:a(`the_program_is_running`)}),(0,W.jsx)(ms,{children:t}),(0,W.jsx)(hs,{children:e.map(e=>(0,W.jsx)(us,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,W.jsxs)(Cs,{children:[(0,W.jsx)(ws,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,W.jsx)(ws,{$primary:!0,onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function us({program:e,title:t}){let n=Ve(e.path,!1,!0);return(0,W.jsxs)(gs,{title:e.path,children:[(0,W.jsx)(_s,{children:n?(0,W.jsx)(vs,{alt:``,src:n}):(0,W.jsx)(ys,{})}),(0,W.jsxs)(bs,{children:[(0,W.jsx)(xs,{children:e.name}),(0,W.jsx)(Ss,{children:t})]})]})}var ds=C.div`
    position: fixed;
    inset: 0;
    z-index: 3600;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.76);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    ${ze}
`,fs=C.div`
    width: min(520px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${Be}
`,ps=C.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,ms=C.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,hs=C.div`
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
`,gs=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,_s=C.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,vs=C.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,ys=C.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,bs=C.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,xs=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ss=C.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`,Cs=C.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,ws=C.button`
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
`,Ts=new Set([`mp4`,`webm`,`mkv`,`mov`,`m4v`,`avi`,`wmv`,`ogv`]),Es=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),Ds=new Set([`png`,`jpg`,`jpeg`,`jfif`,`jpe`,`gif`,`webp`,`bmp`,`avif`,`ico`,`svg`,`apng`]),Os=new Set([`tif`,`tiff`,`psd`,`psb`,`tga`,`dds`,`hdr`,`exr`,`pcx`,`dib`,`jxl`]),ks=new Set([...Ds,...Os]),As=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig`.split(`.`));function js({info:e,width:t,onWidth:n,open:r=!0,videoAudio:i,videoAutoplay:a,selectionNote:o,emptyNote:s}){let c=O(),[l,u]=(0,B.useState)(!1),[d,f]=(0,B.useState)(!1),[p,m]=(0,B.useState)(!1),[h,g]=(0,B.useState)(0),[_,v]=(0,B.useState)(0),[y,b]=(0,B.useState)(null),[x,S]=(0,B.useState)(!1),[C,w]=(0,B.useState)(!1),T=(0,B.useRef)(null),E=(0,B.useRef)(null),D=(0,B.useRef)(null),k=(0,B.useRef)(null),[ee,te]=(0,B.useState)(()=>{let e=to(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))}),ne=r?e?.path??null:null,re=je(ne),ie=e?Ms(e.name):``,ae=!!e&&!e.isDirectory&&Ts.has(ie),oe=!!e&&!e.isDirectory&&Es.has(ie),A=!!e&&!e.isDirectory&&ks.has(ie),se=!!e&&!e.isDirectory&&As.has(ie),j=!!e&&!e.isDirectory&&ie===`pdf`,ce=Ce(ae?re:null,512,e?.modified??0),le=A&&Ds.has(ie),ue=Ce(A&&!le?re:null,1024,e?.modified??0),de=Ne(le?re:null,e?.modified??0,ie),fe=Ne(ae||oe?re:null,e?.modified??0,ie),pe=Me(j?re:null,e?.modified??0),me=Ve(!ae&&!oe&&!A&&!se&&!j?re:null,e?.isDirectory??!1);if((0,B.useEffect)(()=>{u(!1),f(!1),m(!1),g(0),v(0),w(!1)},[ne]),(0,B.useEffect)(()=>{if(!re||!se){b(null),S(!1);return}let e=!0;return S(!0),b(null),ye(re).then(t=>{e&&(b(t),S(!1))},()=>{e&&(b({text:null,truncated:!1,error:c(`could_not_read_this_file`)}),S(!1))}),()=>{e=!1}},[re,se]),!e&&!s)return null;let he=e=>{D.current={x:e.clientX,width:E.current?.getBoundingClientRect().width??t},e.currentTarget.setPointerCapture(e.pointerId)},ge=e=>{let t=D.current;t&&n(Math.max(220,t.width+t.x-e.clientX))},_e=e=>{D.current=null,e.currentTarget.releasePointerCapture(e.pointerId)},ve=e=>{k.current={y:e.clientY,height:ee},e.currentTarget.setPointerCapture(e.pointerId)},M=e=>{let t=k.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);te(n),no(`yafm.preview.media.height`,n)},be=e=>{k.current=null,e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,W.jsxs)(Ps,{$open:r,children:[r&&(0,W.jsx)(Fs,{onPointerDown:he,onPointerMove:ge,onPointerUp:_e,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,W.jsx)(Is,{ref:E,style:{width:r?t:0},children:(0,W.jsxs)(Ls,{children:[(0,W.jsx)(pi,{size:56}),(0,W.jsx)(`span`,{children:s})]})})]});let N=()=>{let e=T.current;e&&(e.paused?e.play().catch(()=>void 0):e.pause())};return(0,W.jsxs)(Ps,{$open:r,children:[r&&(0,W.jsx)(Fs,{onPointerDown:he,onPointerMove:ge,onPointerUp:_e,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,W.jsxs)(Is,{ref:E,style:{width:r?t:0},children:[(0,W.jsx)(Rs,{style:{height:ee},children:ae&&fe&&!l?(0,W.jsxs)(Bs,{onPointerEnter:()=>m(!0),onPointerLeave:()=>m(!1),children:[(0,W.jsx)(`video`,{autoPlay:a,controls:!1,muted:!i,onClick:N,onDurationChange:e=>g(e.currentTarget.duration||0),onError:()=>u(!0),onLoadedMetadata:e=>{g(e.currentTarget.duration||0),v(e.currentTarget.currentTime)},onPause:()=>f(!1),onPlay:()=>f(!0),onTimeUpdate:e=>v(e.currentTarget.currentTime),playsInline:!0,poster:ce??void 0,preload:`metadata`,ref:T,src:fe}),(0,W.jsx)(Vs,{$visible:!d,onClick:N,title:c(`play`),type:`button`,children:(0,W.jsx)(Sa,{size:28})}),(0,W.jsxs)(Hs,{$visible:p,onClick:e=>e.stopPropagation(),children:[(0,W.jsxs)(Us,{children:[(0,W.jsx)(`span`,{children:Ns(_)}),(0,W.jsx)(`span`,{children:Ns(h)})]}),(0,W.jsx)(Ws,{"aria-label":c(`seek`),max:h||0,min:0,onChange:e=>{let t=T.current;if(!t)return;let n=Number(e.target.value);t.currentTime=n,v(n)},step:.1,type:`range`,value:Math.min(_,h||0)})]})]}):oe&&fe?(0,W.jsx)(`audio`,{controls:!0,src:fe}):A&&(de??ue)?(0,W.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:de??ue}):j&&pe&&!C?(0,W.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>w(!0),src:pe}):j?(0,W.jsx)(mi,{size:64}):se?(0,W.jsx)(Gs,{children:x||!y?(0,W.jsx)(qs,{children:c(`loading`)}):y.error?(0,W.jsx)(qs,{children:y.error}):(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(Ks,{children:y.text}),y.truncated&&(0,W.jsx)(qs,{children:c(`showing_the_first_256_kb`)})]})}):ae&&ce?(0,W.jsx)(`img`,{alt:``,src:ce}):me?(0,W.jsx)(`img`,{alt:``,src:me}):e.isDirectory?(0,W.jsx)(pi,{size:64}):(0,W.jsx)(mi,{size:64})}),(0,W.jsx)(zs,{onDoubleClick:()=>{te(210),no(`yafm.preview.media.height`,210)},onPointerDown:ve,onPointerMove:M,onPointerUp:be,title:c(`drag_to_resize_double_click_to_reset`)}),(0,W.jsxs)(Js,{children:[(0,W.jsx)(Ys,{title:e.path,children:e.name}),o&&(0,W.jsx)(Xs,{children:o}),(0,W.jsx)(Zs,{children:e.fields.map(e=>(0,W.jsxs)(Qs,{children:[(0,W.jsx)($s,{children:e.label}),(0,W.jsx)(ec,{title:e.value,children:e.time===void 0?e.value:(0,W.jsx)(Ka,{value:e.time})})]},e.label))})]})]})]})}function Ms(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}function Ns(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var Ps=C.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
`,Fs=C.div`
    width: 7px;
    flex-shrink: 0;
    border-left: 1px solid var(--border-color);
    cursor: col-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,Is=C.aside`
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
`,Ls=C.div`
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
`,Rs=C.div`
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
`,zs=C.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,Bs=C.div`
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
`,Vs=C.button`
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
`,Hs=C.div`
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
`,Us=C.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,Ws=C.input`
    width: 100%;
    height: 12px;
    margin: 0;
    accent-color: var(--accent-primary);
    cursor: pointer;
`,Gs=C.div`
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
    overflow: auto;
    padding: 10px 12px;
    background: rgba(var(--bg-rgb), 0.5);
`,Ks=C.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,qs=C.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,Js=C.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
`,Ys=C.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,Xs=C.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,Zs=C.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,Qs=C.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,$s=C.span`
    color: var(--text-muted);
`,ec=C.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`,tc=[`quick`,`frequent`,`recent`,`home`,`drives`,`share`,`favorites`],nc=[...tc],rc={quick:`quick_access`,recent:`recent`,frequent:`frequent`,home:`home`,drives:`drives`,share:`shared`,favorites:`favorites`},ic={folder:e=>(0,W.jsx)(pi,{size:e}),home:e=>(0,W.jsx)(fi,{size:e}),desktop:e=>(0,W.jsx)($i,{size:e}),documents:e=>(0,W.jsx)(ea,{size:e}),downloads:e=>(0,W.jsx)(ta,{size:e}),pictures:e=>(0,W.jsx)(na,{size:e}),music:e=>(0,W.jsx)(ra,{size:e}),videos:e=>(0,W.jsx)(ia,{size:e}),drive:e=>(0,W.jsx)(hi,{size:e}),image:e=>(0,W.jsx)(zi,{size:e}),video:e=>(0,W.jsx)(Bi,{size:e}),audio:e=>(0,W.jsx)(Vi,{size:e}),text:e=>(0,W.jsx)(Li,{size:e}),code:e=>(0,W.jsx)(Ri,{size:e}),clock:e=>(0,W.jsx)(Di,{size:e}),star:e=>(0,W.jsx)(aa,{size:e}),file:e=>(0,W.jsx)(mi,{size:e}),archive:e=>(0,W.jsx)(Hi,{size:e}),pdf:e=>(0,W.jsx)(Ui,{size:e}),executable:e=>(0,W.jsx)(Wi,{size:e}),font:e=>(0,W.jsx)(Gi,{size:e}),database:e=>(0,W.jsx)(Ki,{size:e}),config:e=>(0,W.jsx)(qi,{size:e}),spreadsheet:e=>(0,W.jsx)(Ji,{size:e}),presentation:e=>(0,W.jsx)(Yi,{size:e}),document:e=>(0,W.jsx)(Xi,{size:e}),app:e=>(0,W.jsx)(Ii,{size:e}),gear:e=>(0,W.jsx)(Ci,{size:e}),pin:e=>(0,W.jsx)(wi,{size:e}),trash:e=>(0,W.jsx)(ji,{size:e}),overview:e=>(0,W.jsx)(Zi,{size:e}),book:e=>(0,W.jsx)(oa,{size:e}),briefcase:e=>(0,W.jsx)(sa,{size:e}),cloud:e=>(0,W.jsx)(ca,{size:e}),gamepad:e=>(0,W.jsx)(la,{size:e}),camera:e=>(0,W.jsx)(ua,{size:e}),terminal:e=>(0,W.jsx)(da,{size:e}),server:e=>(0,W.jsx)(fa,{size:e}),package:e=>(0,W.jsx)(pa,{size:e}),globe:e=>(0,W.jsx)(ma,{size:e}),heart:e=>(0,W.jsx)(ha,{size:e}),share:e=>(0,W.jsx)(fa,{size:e}),favorites:e=>(0,W.jsx)(ha,{size:e})};function ac(e){return e.startsWith(`folder:`)?`folder`:e.split(`:`)[0]}function oc(e){let t=e?.overviewPanels,n=e?.overviewHidden??[],r=[...new Set(t??tc)].filter(e=>!n.includes(e)&&(e.startsWith(`folder:`)||nc.some(t=>e===t||e.startsWith(`${t}:`)))),i=e?.overviewTitles??{},a=e?.overviewViews??{},o=e?.overviewIcons??{},s=e?.overviewPinned??[`quick`,`frequent`,`recent`,`drives`];return r.map(t=>{let n=ac(t);return{id:t,kind:n,path:n===`folder`?t.slice(7):void 0,places:n===`quick`&&t!==`quick`?e?.panelPlaces?.[t]??[]:void 0,title:i[t]??(n===`folder`?t.slice(7).split(/[\\/]/).filter(Boolean).pop()??t:n===`home`?`home`:`${rc[n]??n}${sc(t)}`),view:a[t]===`grid`?`grid`:a[t]===`list`?`list`:n===`quick`?`grid`:`list`,icon:o[t],pinned:s.includes(t)}})}function sc(e){let t=e.split(`:`);return t.length>1?` ${t[1]}`:``}function cc({panel:e,size:t=16}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=L(n);if(r)return(0,W.jsx)(`img`,{alt:``,src:r,style:{width:t,height:t,objectFit:`contain`}});let i=e.icon?ic[e.icon]:void 0;if(i)return(0,W.jsx)(W.Fragment,{children:i(t)});switch(e.kind){case`quick`:return(0,W.jsx)(pi,{size:t});case`recent`:return(0,W.jsx)(Di,{size:t});case`frequent`:return(0,W.jsx)(aa,{size:t});case`drives`:return(0,W.jsx)(hi,{size:t});case`home`:return(0,W.jsx)(fi,{size:t});case`share`:return(0,W.jsx)(fa,{size:t});case`favorites`:return(0,W.jsx)(ha,{size:t});default:return(0,W.jsx)(pi,{size:t})}}function lc({place:e,size:t=18}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=L(n);return r?(0,W.jsx)(`img`,{alt:``,height:t,src:r,style:{objectFit:`contain`},width:t}):e.icon&&ic[e.icon]?(0,W.jsx)(W.Fragment,{children:ic[e.icon](t)}):(0,W.jsx)(pi,{size:t})}var uc=`yafm.colors.saved`,dc=`yafm.colors.history`,fc=24,pc=16,mc=0,hc=new Set;function gc(e){let t=(e??``).trim().replace(/^#/,``).toLowerCase();return!/^[0-9a-f]{3}$/.test(t)&&!/^[0-9a-f]{6}$/.test(t)?null:`#${t.length===3?[...t].map(e=>e+e).join(``):t}`}function _c(e,t){let n=ro(e),r=new Set,i=[];for(let e of n??[]){let n=gc(e);if(n&&!r.has(n)&&(r.add(n),i.push(n),i.length>=t))break}return i}function vc(){return _c(uc,fc)}function yc(){return _c(dc,pc)}function bc(){mc+=1;for(let e of hc)e()}function xc(e){let t=gc(e);t&&(io(dc,[t,...yc().filter(e=>e!==t)].slice(0,pc)),bc())}function Sc(e){let t=gc(e);t&&(io(uc,[t,...vc().filter(e=>e!==t)].slice(0,fc)),bc())}function Cc(e){let t=gc(e);t&&(io(uc,vc().filter(e=>e!==t)),bc())}function wc(e){return hc.add(e),()=>{hc.delete(e)}}function Tc(){let e=(0,B.useSyncExternalStore)(wc,()=>mc);return(0,B.useMemo)(()=>({saved:vc(),history:yc()}),[e])}function Ec(e){let t=gc(e);return t?{r:Number.parseInt(t.slice(1,3),16),g:Number.parseInt(t.slice(3,5),16),b:Number.parseInt(t.slice(5,7),16)}:null}function Dc({r:e,g:t,b:n}){let r=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function Oc({r:e,g:t,b:n}){let r=e/255,i=t/255,a=n/255,o=Math.max(r,i,a),s=o-Math.min(r,i,a),c=0;return s!==0&&(c=o===r?60*((i-a)/s%6):o===i?60*((a-r)/s+2):60*((r-i)/s+4)),c<0&&(c+=360),{h:c,s:o===0?0:s/o,v:o}}function kc({h:e,s:t,v:n}){let r=n*t,i=e/60,a=r*(1-Math.abs(i%2-1)),o=n-r,s=0,c=0,l=0;return i<1?[s,c]=[r,a]:i<2?[s,c]=[a,r]:i<3?[c,l]=[r,a]:i<4?[c,l]=[a,r]:i<5?[s,l]=[a,r]:[s,l]=[r,a],{r:(s+o)*255,g:(c+o)*255,b:(l+o)*255}}function Ac({value:e,onChange:t,disabled:n=!1,title:r,ariaLabel:i,variant:a=`dot`}){let o=O(),s=(0,B.useRef)(null),c=(0,B.useRef)(null),l=(0,B.useRef)(null),u=(0,B.useRef)(!1),d=(0,B.useRef)(!1),[f,p]=(0,B.useState)(!1),[m,h]=(0,B.useState)(null),g=Ec(e)??{r:0,g:0,b:0},[_,v]=(0,B.useState)(()=>Oc(g)),[y,b]=(0,B.useState)(e),{saved:x,history:S}=Tc(),C=Dc(kc(_)),w=kc(_),[T,E]=(0,B.useState)(()=>({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})),D=(0,B.useRef)(C);D.current=C;let k=(0,B.useCallback)(()=>{p(!1),d.current&&=(xc(D.current),!1)},[]),ee=e=>{v(e);let n=Dc(kc(e));b(n),d.current=!0,t(n)},te=(e,t)=>{E(n=>({...n,[e]:t}));let n=Number(t);t.trim().length===0||!Number.isInteger(n)||n<0||n>255||ee(Oc({...w,[e]:n}))},ne=e=>E(t=>({...t,[e]:String(Math.round(w[e]))}));(0,B.useEffect)(()=>{if(f)return;let t=Ec(e);t&&(v(Oc(t)),b(e))},[e,f]),(0,B.useEffect)(()=>{E({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})},[C]),(0,B.useLayoutEffect)(()=>{if(!f||!s.current)return;let e=s.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.left,window.innerWidth-236-8)),n=e.bottom+6+322>window.innerHeight?Math.max(8,e.top-328):e.bottom+6;h({top:n,left:t})},[f]),(0,B.useEffect)(()=>{if(!f)return;let e=e=>{let t=e.target;c.current?.contains(t)||s.current?.contains(t)||k()},t=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),k())};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t,!0),window.addEventListener(`blur`,k),window.addEventListener(`resize`,k),document.addEventListener(`scroll`,k,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t,!0),window.removeEventListener(`blur`,k),window.removeEventListener(`resize`,k),document.removeEventListener(`scroll`,k,!0)}},[f,k]);let re=()=>{if(n)return;if(f){k();return}let t=Ec(e);t&&(v(Oc(t)),b(e)),p(!0)},ie=e=>{let t=l.current?.getBoundingClientRect();if(!t)return;let n=Math.max(0,Math.min(1,(e.clientX-t.left)/t.width)),r=1-Math.max(0,Math.min(1,(e.clientY-t.top)/t.height));ee({..._,s:n,v:r})},ae=e=>{let n=Ec(e);n&&(v(Oc(n)),b(e),D.current=e,d.current=!1,t(e),xc(e),p(!1))},oe=gc(e)??C;return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(jc,{$variant:a,"aria-label":i??r,disabled:n,onClick:re,ref:s,title:r,type:`button`,children:(0,W.jsx)(Mc,{$color:oe})}),f&&m&&(0,bo.createPortal)((0,W.jsxs)(Nc,{ref:c,style:{top:m.top,left:m.left},children:[(0,W.jsx)(Pc,{$hue:_.h,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),u.current=!0,ie(e)},onPointerMove:e=>{u.current&&ie(e)},onPointerUp:e=>{u.current=!1,e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},ref:l,children:(0,W.jsx)(Fc,{style:{left:`${_.s*100}%`,top:`${(1-_.v)*100}%`,background:oe}})}),(0,W.jsx)(Ic,{"aria-label":o(`color`),max:359,min:0,onChange:e=>ee({..._,h:Number(e.target.value)}),type:`range`,value:Math.round(_.h)}),(0,W.jsxs)(Lc,{children:[(0,W.jsx)(Rc,{"aria-label":o(`hex_color`),maxLength:7,onBlur:()=>b(C),onChange:e=>{let n=e.target.value;b(n);let r=gc(n),i=r?Ec(r):null;i&&(v(Oc(i)),d.current=!0,t(r))},spellCheck:!1,value:y}),(0,W.jsx)(Uc,{onClick:()=>Sc(C),title:o(`save_color`),type:`button`,children:(0,W.jsx)(yi,{size:11})})]}),(0,W.jsx)(zc,{children:[`r`,`g`,`b`].map(e=>(0,W.jsxs)(Bc,{children:[(0,W.jsx)(Vc,{children:e.toUpperCase()}),(0,W.jsx)(Hc,{"aria-label":e.toUpperCase(),inputMode:`numeric`,maxLength:3,onBlur:()=>ne(e),onChange:t=>te(e,t.target.value),value:T[e]})]},e))}),x.length>0&&(0,W.jsxs)(Wc,{children:[(0,W.jsx)(Gc,{children:o(`saved_colors`)}),(0,W.jsx)(Kc,{children:x.map(e=>(0,W.jsxs)(qc,{children:[(0,W.jsx)(Jc,{$color:e,onClick:()=>ae(e),title:e,type:`button`}),(0,W.jsx)(Yc,{onClick:t=>{t.stopPropagation(),Cc(e)},title:o(`remove_saved_color`),type:`button`,children:(0,W.jsx)(Ni,{size:8})})]},e))})]}),S.length>0&&(0,W.jsxs)(Wc,{children:[(0,W.jsx)(Gc,{children:o(`color_history`)}),(0,W.jsx)(Kc,{children:S.map(e=>(0,W.jsx)(Jc,{$color:e,onClick:()=>ae(e),title:e,type:`button`},e))})]})]}),document.body)]})}var jc=C.button`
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
`,Mc=C.span`
    width: 70%;
    height: 70%;
    border-radius: inherit;
    background: ${({$color:e})=>e};
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);
`,Nc=C.div`
    position: fixed;
    z-index: 3600;
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 236px;
    padding: 8px;
    ${xo}
    ${Be}
`,Pc=C.div`
    position: relative;
    height: 132px;
    border-radius: var(--radius-sm);
    cursor: crosshair;
    touch-action: none;
    background:
        linear-gradient(to top, #000, transparent),
        linear-gradient(to right, #fff, hsl(${({$hue:e})=>e} 100% 50%));
`,Fc=C.span`
    position: absolute;
    width: 12px;
    height: 12px;
    margin: -6px 0 0 -6px;
    border: 2px solid #fff;
    border-radius: 50%;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
    pointer-events: none;
`,Ic=C.input`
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
`,Lc=C.div`
    display: flex;
    gap: 5px;
`,Rc=C.input`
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
`,zc=C.div`
    display: flex;
    gap: 5px;
`,Bc=C.label`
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
`,Vc=C.span`
    color: var(--text-muted);
    font-size: 9px;
`,Hc=C.input`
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
`,Uc=C.button`    display: grid;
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
`,Wc=C.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,Gc=C.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,Kc=C.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
`,qc=C.div`
    position: relative;
`,Jc=C.button`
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
`,Yc=C.button`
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

    ${qc}:hover & {
        display: grid;
    }

    &:hover {
        color: var(--text-primary);
    }
`,Xc=`#64748b`;function Zc(e){let t=e.replace(`#`,``);if(t.length!==6)return`#f9fafb`;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255>.62?`#0b0f19`:`#f9fafb`}function Qc({x:e,y:t,tags:n,allTags:r,colors:i,onChange:a,onClose:o}){let s=O(),[c,l]=(0,B.useState)(``),[u,d]=(0,B.useState)(`#2dd4bf`),f=(0,B.useRef)(null);(0,B.useEffect)(()=>{let e=e=>{e.target?.closest(`[data-tag-menu]`)||o()},t=e=>{e.key===`Escape`&&o()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`blur`,o),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`blur`,o)}},[o]);let p=[...new Set([...r,...n])].sort((e,t)=>e.localeCompare(t)),m=e=>i[e]??`#64748b`,h=e=>{a(n.includes(e)?n.filter(t=>t!==e):[...n,e])},g=(e,t)=>{a(n,{...i,[e]:t})},_=()=>{let e=c.trim();e.length!==0&&(a(n.includes(e)?n:[...n,e],{...i,[e]:u}),l(``))},v=Math.max(8,Math.min(e,window.innerWidth-272)),y=Math.max(8,Math.min(t+8,window.innerHeight-320));return(0,bo.createPortal)((0,W.jsxs)($c,{"data-tag-menu":`true`,ref:f,style:{left:v,top:y},children:[(0,W.jsxs)(el,{children:[(0,W.jsx)(`span`,{children:s(`tags`)}),(0,W.jsx)(tl,{onClick:o,title:s(`close`),type:`button`,children:(0,W.jsx)(Ni,{size:11})})]}),(0,W.jsxs)(nl,{children:[p.length===0&&(0,W.jsx)(al,{children:s(`no_tags_yet`)}),p.map(e=>{let t=m(e),r=n.includes(e);return(0,W.jsxs)(rl,{children:[(0,W.jsx)(Ac,{ariaLabel:s(`color_of_tag`,{tag:e}),title:s(`change_this_tag_s_color`),value:t,onChange:t=>g(e,t)}),(0,W.jsxs)(il,{$color:t,$ink:Zc(t),$on:r,onClick:()=>h(e),type:`button`,children:[r&&(0,W.jsx)(Mi,{size:11}),(0,W.jsx)(`span`,{children:e})]})]},e)})]}),(0,W.jsxs)(ol,{children:[(0,W.jsx)(Ac,{ariaLabel:s(`color_of_the_new_tag`),title:s(`color_of_the_new_tag`),value:u,onChange:d}),(0,W.jsx)(`input`,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_())},placeholder:s(`new_tag`),spellCheck:!1,value:c}),(0,W.jsx)(sl,{onClick:_,type:`button`,children:s(`add`)})]})]}),document.body)}var $c=C.div`
    position: fixed;
    z-index: 80;
    width: 264px;
    padding: 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${Be}
`,el=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 7px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-secondary);
`,tl=C.button`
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
`,nl=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    max-height: 200px;
    overflow-y: auto;
`,rl=C.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,il=C.button`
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
`,al=C.span`
    font-size: 11px;
    color: var(--text-muted);
`,ol=C.div`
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
`,sl=C.button`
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
`;function cl({path:e,name:t,isDirectory:n,size:r=18}){let i=Ve(e,n);return i?(0,W.jsx)(`img`,{alt:``,height:r,src:i,style:{objectFit:`contain`},width:r}):n?(0,W.jsx)(pi,{size:r}):(0,W.jsx)(La,{name:Ia(t),size:r})}var ll=`application/x-yafm-paths`,ul=[ll,`text/uri-list`];function dl(e){return e?.types.some(e=>ul.includes(e.toLowerCase()))??!1}function fl(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(ll);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(ml).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var pl=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function ml(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return pl?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function hl(e){return`file:///`+e.replace(/\\/g,`/`).split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`)}function gl(e,t,n=!0){e.dataTransfer.setData(ll,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(hl).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function _l({items:t,clipboardItems:n,clipboardMove:r,visible:i,position:a,currentDirectory:o,onPosition:s,onAdd:c,onRemove:l,onClear:u,onClose:d,onCopyToClipboard:f,onTransfer:p}){let m=O(),[h,g]=(0,B.useState)(()=>new Set),[_,v]=(0,B.useState)(!1),y=(0,B.useRef)(null),b=(0,B.useMemo)(()=>t.filter(e=>h.has(e.path)),[t,h]),x=(0,B.useMemo)(()=>n.filter(e=>h.has(e.path)),[n,h]),S=(0,B.useRef)(null);if((0,B.useEffect)(()=>{if(!i)return;let e=(e,t)=>{let n=S.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&dl(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=fl(t);n.length!==0&&(t.preventDefault(),c(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[i,c]),!i)return null;let C=new Set([...t,...n].map(e=>e.path)),w=C.size>0&&[...C].every(e=>h.has(e)),T=C.size,E=e=>{g(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},D=()=>{g(w?new Set:C)},k=e=>{y.current={x:e.clientX,y:e.clientY,left:a.x,top:a.y},e.currentTarget.setPointerCapture(e.pointerId),v(!0)},ee=e=>{let t=y.current;t&&s({x:Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),y:Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y))})},te=e=>{y.current&&(y.current=null,v(!1),e.currentTarget.releasePointerCapture(e.pointerId))},ne=()=>{let e=b.map(e=>e.path);e.length!==0&&(l(e),g(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},re=()=>{let e=b.map(e=>e.path);e.length!==0&&f(e)},ie=()=>{let e=new Map;for(let t of b)e.set(t.path,!0);for(let t of x)e.has(t.path)||e.set(t.path,r);let t=[...e].filter(([,e])=>e).map(([e])=>e),n=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&p(t,o,!0),n.length>0&&p(n,o,!1),g(new Set)},ae=(t,n)=>{let r=h.has(t.path);return(0,W.jsxs)(kl,{$checked:r,draggable:!0,onClick:()=>E(t.path),onDragStart:e=>{gl(e,r&&h.size>0?[...new Set([...b,...x].map(e=>e.path))]:[t.path],n)},title:t.path,children:[(0,W.jsx)(Al,{$checked:r,onClick:e=>{e.stopPropagation(),E(t.path)},type:`button`,children:r&&(0,W.jsx)(Mi,{size:8})}),(0,W.jsx)(cl,{isDirectory:t.isDirectory,name:t.name,path:t.path,size:16}),(0,W.jsxs)(jl,{children:[(0,W.jsx)(Ml,{children:t.name}),(0,W.jsx)(Nl,{children:e(t.path)})]})]},`${n?`tray`:`clipboard`}:${t.path}`)},oe=e=>{dl(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,W.jsxs)(vl,{$dragging:_,"data-tray":`true`,ref:S,style:{left:a.x,top:a.y},onDragEnter:oe,onDragOver:oe,onDrop:e=>{let{paths:t}=fl(e);t.length>0&&(e.preventDefault(),c(t))},children:[(0,W.jsxs)(yl,{onPointerDown:k,onPointerMove:ee,onPointerUp:te,children:[(0,W.jsxs)(bl,{children:[(0,W.jsx)(pa,{size:12}),m(`tray`),(0,W.jsx)(xl,{children:T})]}),(0,W.jsxs)(Sl,{onPointerDown:e=>e.stopPropagation(),children:[(0,W.jsx)(Cl,{onClick:D,title:m(w?`select_none`:`select_all`),type:`button`,children:m(w?`none`:`all`)}),(0,W.jsx)(Cl,{onClick:u,title:m(`remove_everything_from_the_tray`),type:`button`,children:m(`clear`)}),(0,W.jsx)(wl,{onClick:d,title:m(`hide_the_tray`),type:`button`,children:(0,W.jsx)(Ni,{size:10})})]})]}),(0,W.jsxs)(Tl,{children:[(0,W.jsxs)(Dl,{children:[m(`in_this_app`),(0,W.jsx)(xl,{children:t.length})]}),t.length===0&&(0,W.jsx)(El,{children:m(`drag_files_or_folders_here`)}),t.map(e=>ae(e,!0)),n.length>0&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(Dl,{$clipboard:!0,children:[m(`clipboard`),(0,W.jsx)(xl,{children:n.length}),r&&(0,W.jsx)(Ol,{children:m(`cut`)})]}),n.map(e=>ae(e,r))]})]}),(0,W.jsxs)(Pl,{children:[(0,W.jsx)(Fl,{$plain:!0,disabled:b.length===0,onClick:re,title:m(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:m(`to_clipboard`)}),(0,W.jsx)(Fl,{disabled:h.size===0||!o,onClick:ie,type:`button`,children:m(`move_here`)}),(0,W.jsx)(Fl,{$danger:!0,disabled:b.length===0,onClick:ne,type:`button`,children:m(`remove`)})]})]})}var vl=C.div`
    position: fixed;
    z-index: 55;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${xo}
    ${Be}
    overflow: hidden;
    user-select: none;
    cursor: ${({$dragging:e})=>e?`grabbing`:`default`};
    transition: box-shadow 160ms ease;
`,yl=C.div`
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
`,bl=C.span`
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
`,xl=C.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 400;
`,Sl=C.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,Cl=C.button`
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
`,wl=C.button`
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
`,Tl=C.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,El=C.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Dl=C.div`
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
`,Ol=C.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,kl=C.div`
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
`,Al=C.button`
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
`,jl=C.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,Ml=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Nl=C.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Pl=C.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,Fl=C.button`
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
`,Il=`yafm://share/`;function Ll(e){return e.toLowerCase().startsWith(Il)}function Rl(e){if(!Ll(e))return null;let[t,n,...r]=e.slice(13).split(`/`);return!t||!n?null:{deviceId:decodeURIComponent(t),shareId:decodeURIComponent(n),path:r.map(decodeURIComponent).join(`/`)}}function zl(e,t,n=``){let r=`${Il}${encodeURIComponent(e)}/${encodeURIComponent(t)}`,i=n.split(`/`).filter(Boolean).map(encodeURIComponent).join(`/`);return i.length>0?`${r}/${i}`:r}function Bl(e,t){let n=Rl(e);if(!n)return null;let r=t[`${n.deviceId}/${n.shareId}`]?.share??n.shareId,i=n.path.split(`/`).filter(Boolean).join(`/`);return i.length>0?`${r}/${i}`:r}var Vl={shares:[],webRunning:!1,webPort:0,urls:[],preferredUrl:null,deviceId:``,deviceName:``,fingerprint:``};async function Hl(){return E.available?await E.request(`share.list`):Vl}async function Ul(e,t){return E.available?await E.request(`share.add`,{path:e,mode:t}):Vl}async function Wl(e){return E.available?await E.request(`share.remove`,{id:e}):Vl}async function Gl(e,t){return E.available?await E.request(`share.mode`,{id:e,mode:t}):Vl}async function Kl(){return E.available?(await E.request(`share.peers`)).peers??[]:[]}async function ql(){return E.available?(await E.request(`share.peers.refresh`)).peers??[]:[]}async function Jl(e,t){E.available&&await E.request(`share.pair.start`,{host:e,port:t})}async function Yl(e,t){E.available&&await E.request(`share.pair.respond`,{requestId:e,accept:t})}async function Xl(e,t){E.available&&await E.request(`share.port`,{mode:t,port:e})}async function Zl(e,t=0){let n=Rl(e);if(!n||!E.available)throw Error(`This shared folder is only available in the desktop app.`);let r=await E.request(`share.browse`,{deviceId:n.deviceId,shareId:n.shareId,path:n.path,since:t});return{path:zl(n.deviceId,n.shareId,r.path??n.path),parent:r.parent===null||r.parent===void 0?null:zl(n.deviceId,n.shareId,r.parent),total:r.entries?.length??0,signature:r.signature??0,unchanged:r.unchanged??!1,entries:r.entries??[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}}}async function Ql(e){let t=Rl(e);if(!t||!E.available)throw Error(`This shared file is only available in the desktop app.`);let n=await E.request(`share.download`,{deviceId:t.deviceId,shareId:t.shareId,path:t.path});if(!n.localPath)throw Error(n.error??`The file could not be downloaded.`);return n.localPath}async function $l(e){await ve(await Ql(e))}async function eu(){return E.available?await E.request(`share.certificate`):null}async function tu(e,t){return await E.request(`share.certificate.import`,{path:e,password:t})}async function nu(){return await E.request(`share.certificate.reset`)}async function ru(){return E.available?(await E.request(`share.devices.clear`)).devices??[]:[]}async function iu(){return E.available?(await E.request(`share.devices.list`)).devices??[]:[]}async function au(e,t,n){return E.available?(await E.request(`share.devices.set`,{id:e,state:t,permanent:n})).devices??[]:[]}async function ou(e){return E.available?(await E.request(`share.devices.remove`,{id:e})).devices??[]:[]}async function su(){return E.available?(await E.request(`share.access.status`)).hasPassword:!1}async function cu(e){return E.available?(await E.request(`share.access.password`,{password:e})).hasPassword:!1}var lu=new Map,uu=new Set,du=0;function fu(){du+=1;for(let e of uu)e()}function pu(e,t){t?lu.set(e,t):lu.delete(e),fu()}function mu(e){return lu.has(e)}function hu(e,t,n){lu.get(e)?.(t,n)}function gu(e){return uu.add(e),()=>uu.delete(e)}function _u(){return du}function vu(e){return(0,B.useSyncExternalStore)(gu,_u,_u),{available:mu(e),open:(t,n)=>hu(e,t,n)}}function yu(e){return[...lu.keys()].filter(t=>t===e||t.startsWith(`${e}:`))}function bu(e){return(0,B.useSyncExternalStore)(gu,_u,_u),{available:yu(e).length>0,open:(t,n)=>{let r=yu(e).at(-1);r&&hu(r,t,n)}}}var xu=200,Su=3e3,Cu=[{id:`type`,label:`type`,width:150},{id:`size`,label:`size`,width:100},{id:`modified`,label:`modified`,width:150},{id:`created`,label:`created`,width:150},{id:`items`,label:`items`,width:70},{id:`linkCount`,label:`links`,width:70},{id:`linkStatus`,label:`link`,width:90},{id:`tags`,label:`tags`,width:150}],wu=new Set,Tu={},Eu=`yafm.columnWidths`,Du=`yafm.reset-column-widths`,Ou=64,ku=720,Au=160,ju=190,Mu=120;function Nu({listing:e,loading:t,error:r,find:i=An,view:a,showImages:o,imageStripHeight:s=ju,onImageStripHeight:c,onSort:l,onSetTags:u,onOpen:f,onOpenFile:p,onSelectEntry:m,onOpenExternally:g,showCheckboxes:_=!0,openOnSingleClick:y=!1,shortcuts:x=gn(),enableShortcuts:S=!0,refreshToken:C=0,onRefresh:w,onRename:T,onClipboardChanged:E,cutPaths:D=wu,onTransfer:k,onAddToTray:ee,platform:te,onAddFavorite:ne,onRemoveFavorite:re,favoritePaths:ie,onExtractArchive:ae,onOpenAsArchive:oe,onAddToStartMenu:A,onPaste:se,confirmDelete:j=!1,previewVideoAudio:ce=!1,previewVideoAutoplay:le=!1,showDetails:ue=!0,onPreviewInfo:de,onActivate:fe,groupOf:pe,onGridScroll:me,gridFooter:he,allowBackgroundMenu:ge=!0,readOnly:_e=!1,onSelectionChange:ve,onSelectionCountChange:ye,selectionMenuRequest:M,selectionMenuId:be,singleSelect:N=!1,pendingRename:xe=null,pendingRenameToken:Se=0,selectMatchesToken:Ce=0,onLoadMore:we,onLoadRest:Te,onEnsureComplete:Ee,busyPaths:De=Tu}){let P=O(),Oe=Kn(),ke=(0,B.useRef)(null),Ae=(0,B.useRef)(null),je=(0,B.useRef)(null),I=(0,B.useRef)(0),Me=(0,B.useRef)(null),Ne=(0,B.useRef)(null),Pe=(0,B.useRef)(0),Fe=(0,B.useRef)(null),[Ie,Le]=(0,B.useState)({top:0,height:640}),Re=(0,B.useRef)(null),L=(0,B.useRef)(null),ze=(0,B.useRef)(!1),Be=(0,B.useRef)(!1),Ve=(0,B.useRef)(null),He=(0,B.useRef)(null),[Ue,We]=(0,B.useState)(null),[Ge,Ke]=(0,B.useState)(s),[Je,Ye]=(0,B.useState)(xu),[Xe,Ze]=(0,B.useState)(()=>new Set),[Qe,$e]=(0,B.useState)(()=>ro(Eu)??{}),et=(0,B.useRef)(Xe),tt=(0,B.useRef)([]);et.current=Xe,(0,B.useEffect)(()=>ve?.([...Xe]),[Xe,ve]),(0,B.useEffect)(()=>ye?.(Xe.size),[Xe,ye]),(0,B.useEffect)(()=>{let e=M;if(!e||e.token===at.current)return;at.current=e.token;let t=[...et.current].filter(e=>!pn(De,e));t.length!==0&&(rt({x:e.x,y:e.y,paths:t,background:!1}),_t().then(St,()=>St(!1)))},[De,M]);let[nt,rt]=(0,B.useState)(null),at=(0,B.useRef)(0),[ot,st]=(0,B.useState)(null),[ct,lt]=(0,B.useState)(null),[ut,dt]=(0,B.useState)(null),ft=(0,B.useRef)(ut);ft.current=ut;let mt=(0,B.useRef)(0),ht=(0,B.useRef)(fe);ht.current=fe;let[gt,vt]=(0,B.useState)(()=>{let e=to(`yafm.preview.width`,320);return e>=220?e:320}),yt=(0,B.useCallback)(e=>{vt(e),no(`yafm.preview.width`,e)},[]),[xt,St]=(0,B.useState)(!1),Ct=(0,B.useCallback)((e,t)=>{let n=[...et.current];n.length!==0&&(rt({x:e,y:t,paths:n,background:!1}),_t().then(St,()=>St(!1)))},[]);(0,B.useEffect)(()=>{if(be)return pu(be,Xe.size>0?Ct:null),()=>pu(be,null)},[be,Xe,Ct]),(0,B.useEffect)(()=>{Ze(new Set),dt(null),rt(null),L.current=null},[e?.path]),(0,B.useEffect)(()=>{Ke(s)},[s]),(0,B.useEffect)(()=>{Ze(new Set),dt(null),L.current=null},[C]);let wt=e=>{Re.current={y:e.clientY,height:Ge},e.currentTarget.setPointerCapture(e.pointerId)},Ot=e=>{let t=Re.current;if(!t)return;let n=Math.max(Mu,Math.round(window.innerHeight*.7));Ke(Math.min(n,Math.max(Mu,t.height+t.y-e.clientY)))},At=e=>{Re.current&&(Re.current=null,e.currentTarget.releasePointerCapture(e.pointerId),c?.(Ge))},jt=()=>{Ke(ju),c?.(ju)},Mt=i.query.length>0,Nt=(0,B.useMemo)(()=>Cu.filter(e=>a.columns?.includes(e.id)),[a.columns]),z=a.columns?.includes(`linkTarget`)??!1,It=(0,B.useCallback)(e=>Math.min(ku,Math.max(Ou,Qe[e.id]??e.width)),[Qe]),Lt=(0,B.useMemo)(()=>`minmax(160px, 1fr) ${Nt.map(e=>`${It(e)}px`).join(` `)}`.trim(),[Nt,It]),Rt=(0,B.useRef)(null),zt=(0,B.useRef)(null),Bt=()=>Math.floor(zt.current?.getBoundingClientRect().width??Au),Vt=e=>{let t=Nt[0];t&&(e.preventDefault(),e.stopPropagation(),Rt.current={left:{id:t.id,start:It(t)},startX:e.clientX,nameStart:Bt()})},Ht=(e,t)=>{let n=Nt[t],r=Nt[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),Rt.current={left:{id:n.id,start:It(n)},right:{id:r.id,start:It(r)},startX:e.clientX,nameStart:0})},Ut=e=>$e(t=>{let n={...t};return delete n[e],io(Eu,n),n});(0,B.useEffect)(()=>{let e=e=>{let t=Rt.current;if(!t)return;let n=e.clientX-t.startX;$e(e=>{if(!t.right){let r=Math.max(0,t.nameStart-Au),i=Math.min(Math.min(ku,t.left.start+r),Math.max(Ou,t.left.start-n));return e[t.left.id]===i?e:{...e,[t.left.id]:i}}let r=t.left.start+t.right.start,i=Math.min(ku,Math.max(Ou,t.left.start+n)),a=Math.min(Math.min(ku,r-Ou),Math.max(Math.max(Ou,r-ku),i));return{...e,[t.left.id]:a,[t.right.id]:r-a}})},t=()=>{Rt.current&&(Rt.current=null,$e(e=>(io(Eu,e),e)))};return window.addEventListener(`pointermove`,e),window.addEventListener(`pointerup`,t),window.addEventListener(`pointercancel`,t),()=>{window.removeEventListener(`pointermove`,e),window.removeEventListener(`pointerup`,t),window.removeEventListener(`pointercancel`,t)}},[]),(0,B.useEffect)(()=>{let e=()=>$e(()=>(io(Eu,{}),{}));return window.addEventListener(Du,e),()=>window.removeEventListener(Du,e)},[]);let Wt=(0,B.useMemo)(()=>({query:i?.query??``,matchCase:i?.matchCase??!1,regex:i?.regex??!1}),[i?.query,i?.matchCase,i?.regex]),Gt=i?.mode??`dim`,Kt=(0,B.useDeferredValue)(Wt),qt=(0,B.useRef)(null),V=(0,B.useMemo)(()=>{if(!e)return[];let t=e.git?new Map(Object.entries(e.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,n=e.repositories?new Set(e.repositories):null,r=[e.path,e.signature,e.ordered??!1,e.tags,e.git,e.repositories,a.sort===`size`||a.sort===`items`?e.folderSizes:null,a.sort===`size`||a.sort===`items`?e.counts:null,Mt,Kt,Gt,Oe,a.sort,a.sortDescending,P,D],i=r=>{let i=r.isDirectory?qn(Oe,r.fullPath):void 0,a=i?.name||r.name;return{entry:r,place:i,label:a,ranges:Mt?jn(a,Kt):null,tags:e.tags[r.name]??[],git:t?.get(r.name.toLowerCase())??null,repository:r.isDirectory&&(n?.has(r.name)??!1),cut:D.has(r.fullPath)}},o=qt.current,s=o!==null&&r.length===o.shape.length&&r.every((e,t)=>e===o.shape[t]),c=o!==null&&s&&o.entries.length<=e.entries.length&&(o.entries.length===0||o.entries[0]===e.entries[0]&&o.entries[o.entries.length-1]===e.entries[o.entries.length-1]),l=e.ordered&&(a.sort===`modified`||a.sort===`created`),u=Bu(a,e,P),d;if(c&&o!==null){let t=[];for(let n=o.entries.length;n<e.entries.length;n++){let r=i(e.entries[n]);Mt&&Gt!==`dim`&&r.ranges===null||t.push(r)}d=l?t.length===0?o.rows:[...o.rows,...t]:t.length>4e3?Vu([...o.rows,...t],a,e,P):Hu(o.rows,t,u)}else{let t=e.entries.map(i).filter(e=>!Mt||Gt===`dim`||e.ranges!==null);d=l?t:Vu(t,a,e,P)}return qt.current={shape:r,entries:e.entries,rows:d},d},[e?.entries,e?.tags,e?.path,e?.signature,e?.ordered,e?.git,a.sort===`size`||a.sort===`items`?e?.folderSizes:null,a.sort===`size`||a.sort===`items`?e?.counts:null,Mt,Kt,Gt,Oe,a.sort,a.sortDescending,P,D]);tt.current=V,(0,B.useEffect)(()=>{Ce!==0&&Ze(new Set(tt.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[Ce]);let Jt=Math.max(40,a.iconSize+20),Yt=(we!==void 0||Te!==void 0)&&!Mt?Math.max(V.length,e?.total??0):V.length,Xt=Math.min(Math.max(0,Math.floor(Ie.top/Jt)-4),Yt),Zt=Math.min(Yt,Xt+Math.ceil(Ie.height/Jt)+10),Qt=Math.min(Zt,V.length),$t=(0,B.useMemo)(()=>V.slice(Math.min(Xt,V.length),Qt),[V,Xt,Qt]),en=Math.max(0,Zt-Math.max(Xt,V.length));(0,B.useEffect)(()=>{V.length===0||Yt<=V.length||(Xt>=V.length?Te?Te():we?.():Zt>=V.length&&we?.())},[we,Te,V.length,Yt,Xt,Zt]),(0,B.useEffect)(()=>{let e=Ne.current;if(!e||a.mode!==`list`)return;e.scrollTop=0,Le({top:0,height:e.clientHeight});let t=()=>Le(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[a.mode]),(0,B.useEffect)(()=>{Le(e=>({...e,top:0})),Ne.current&&(Ne.current.scrollTop=0)},[e?.path]),(0,B.useEffect)(()=>{if(i.currentPath){if(a.mode===`list`){let e=V.findIndex(e=>e.entry.fullPath===i.currentPath),t=Ne.current;if(e<0||!t)return;let n=e*Jt;(n<t.scrollTop||n+Jt>t.scrollTop+t.clientHeight)&&(t.scrollTop=Math.max(0,n-t.clientHeight/2))}else ke.current?.scrollIntoView({block:`nearest`})}},[i.currentPath,a.mode,V,Jt]);let[tn,nn]=(0,B.useState)({section:0,line:0}),[rn,an]=(0,B.useState)({columns:0,header:44,gap:10,margin:22}),on=(0,B.useRef)(null),sn=a.mode===`grid`,cn=(0,B.useMemo)(()=>{if(!sn)return[];if(!pe)return Gu(V,Wu);let e=[];for(let t of V){let n=pe(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,rows:[t]}):r.rows.push(t)}return e},[V,sn,pe]);(0,B.useLayoutEffect)(()=>{let e=Ve.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:rn.margin;an(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,ln]=(0,B.useState)(0);(0,B.useEffect)(()=>{let e=Ve.current;if(!e||a.mode!==`grid`)return;let t=new ResizeObserver(()=>ln(e=>e+1));return t.observe(e),()=>t.disconnect()},[a.mode]);let un=(0,B.useMemo)(()=>{let e=a.gridSize,t=Math.max(1,rn.columns),{header:n,gap:r,margin:i}=rn,o=0;return{items:cn.map((a,s)=>{let c=Math.ceil(a.rows.length/t),l=c===0?0:c*e+(c-1)*r,u={section:a,start:o,height:n+l};return o=u.start+u.height+(s===cn.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:o}},[cn,rn,a.gridSize]),dn=(0,B.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=un;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(tn.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.rows.length/t)),u=Math.min(Math.max(tn.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.rows.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,rows:c.section.rows.slice(l,l+d),total:c.section.rows.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[un,tn]),fn=(0,B.useRef)(null);(0,B.useLayoutEffect)(()=>{let e=Ve.current,t=on.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=id(un,Math.max(0,r-e.clientHeight/2));nn(e=>e.section===i.section&&e.line===i.line?e:i)},[un.columns,un.tile,un.header,un.gap,un.margin]),(0,B.useLayoutEffect)(()=>{let e=fn.current,t=Ve.current,n=on.current;if(fn.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTop=Math.max(0,r+e.top-t.clientHeight/3)},[tn]);let mn=(0,B.useRef)(0),hn=(0,B.useCallback)(e=>{mn.current===0&&(mn.current=requestAnimationFrame(()=>{mn.current=0;let t=on.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=dn;if(r<a-2||r+i*1.5>a+o){let e=id(un,Math.max(0,r-i));nn(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&we?.()}))},[un,dn,we]);(0,B.useEffect)(()=>()=>{Pe.current!==0&&cancelAnimationFrame(Pe.current),mn.current!==0&&cancelAnimationFrame(mn.current)},[]);let _n=(0,B.useCallback)(e=>{for(let t=0;t<un.items.length;t++){let r=un.items[t].section.rows.findIndex(t=>n(t.entry.fullPath,e));if(r<0)continue;let i=Math.floor(r/un.columns),a=un.items[t].start+(i>0?un.header+i*(un.tile+un.gap):0);return fn.current={top:a},nn({section:t,line:i}),!0}return!1},[un]);(0,B.useEffect)(()=>{let e=Ae.current;if(!e||e.length===0)return;let t=e.filter(e=>V.some(t=>n(t.entry.fullPath,e)));if(t.length===0)return;Ae.current=null;let r=t[0],i=V.findIndex(e=>n(e.entry.fullPath,r));Ze(new Set(t)),L.current=r,a.mode===`list`&&Ne.current&&i>=0?Ne.current.scrollTop=Math.max(0,i*Jt-Ne.current.clientHeight/2):_n(r)},[V,Jt,a.mode,_n]),(0,B.useEffect)(()=>{fn.current=null,nn({section:0,line:0}),Ve.current&&(Ve.current.scrollTop=0)},[e?.path]),(0,B.useEffect)(()=>{tn.section<cn.length||(fn.current=null,nn({section:0,line:0}),Ve.current&&(Ve.current.scrollTop=0))},[cn.length,tn.section]),(0,B.useEffect)(()=>{i.currentPath&&a.mode===`grid`&&_n(i.currentPath)},[i.currentPath,_n,a.mode]);let vn=(0,B.useMemo)(()=>o?V.filter(e=>!e.entry.isDirectory&&Hn(e.entry.name)):[],[V,o]),yn=vn.length,bn=(0,B.useMemo)(()=>vn.map(e=>e.entry.fullPath),[vn]),xn=(0,B.useMemo)(()=>vn.slice(0,Je),[vn,Je]),Sn=(0,B.useMemo)(()=>o?Gu(xn,Uu):[],[xn,o]),Cn=(0,B.useMemo)(()=>Sn.flatMap(e=>e.rows.map(e=>e.entry.fullPath)),[Sn]),En=bn.filter(e=>Xe.has(e)).length,U=bn.length>0&&En===bn.length,Dn=En>0&&!U;(0,B.useEffect)(()=>{Ye(xu),je.current=null,window.clearTimeout(I.current)},[e?.path]),(0,B.useEffect)(()=>{o&&a.mode===`list`||(ze.current=!1)},[o,a.mode]);let kn=(0,B.useMemo)(()=>V.map(e=>e.entry.fullPath),[V]),Mn=(0,B.useMemo)(()=>sn?cn.flatMap(e=>e.rows.map(e=>e.entry.fullPath)):kn,[kn,sn,cn]),Nn=V.length>0&&Xe.size>=V.length,Pn=Xe.size>0&&!Nn,Fn=!Ee||Mt||(e?.entries.length??0)>=(e?.total??0),In=e=>{if(N)return;if(!Fn){je.current=e,Ee?.(),window.clearTimeout(I.current),I.current=window.setTimeout(()=>{je.current&&(je.current=null,Ze(new Set(tt.current.map(e=>e.entry.fullPath))))},Su);return}let t=e===`rows`?kn:bn;window.clearTimeout(I.current),je.current=null,Ze(new Set(t)),L.current=t[0]??null};(0,B.useEffect)(()=>{let e=je.current;if(!e||!Fn)return;window.clearTimeout(I.current),je.current=null;let t=e===`rows`?V.map(e=>e.entry.fullPath):bn;Ze(new Set(t)),L.current=t[0]??null},[bn,V,Fn]);let Ln=()=>{N||(Nn?Gn():In(`rows`))},Rn=(0,B.useCallback)((e,t)=>{N||e.length===0||(Ze(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(L.current=e[0]??null))},[N]),zn=e?.path??``,Bn=(0,B.useCallback)((e,t)=>{if(N){L.current=t,Ze(new Set([t]));return}let n=e.ctrlKey||e.metaKey;Ze(r=>{if(e.shiftKey&&L.current!==null){let e=kn.indexOf(L.current),i=kn.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(kn[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),L.current=t,e}return L.current=t,new Set([t])})},[kn,N]),Vn=(0,B.useCallback)((e,t)=>{Be.current=!1,Bn(e,t)},[Bn]),Un=(0,B.useCallback)((e,t)=>{Be.current=!0,Bn(e,t)},[Bn]),Wn=(0,B.useCallback)(e=>{N?(L.current=e,Ze(new Set([e]))):(L.current=e,Ze(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[N]),Gn=(0,B.useCallback)(()=>{L.current=null,Be.current=!1,je.current=null,window.clearTimeout(I.current),Ze(new Set)},[]);(0,B.useEffect)(()=>{if(Se===0||!xe||mt.current===Se||!e?.entries.some(e=>e.fullPath===xe))return;mt.current=Se,L.current=xe,Ze(new Set([xe])),dt({path:xe,value:v(xe)});let t=V.findIndex(e=>e.entry.fullPath===xe),n=Ne.current;if(!(t<0||!n)){if(a.mode===`list`){let e=t*Jt;n.scrollTop=Math.max(0,e-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(xe)}"]`)?.scrollIntoView({block:`nearest`})})}},[Ne,e,xe,Se,Jt,V,a.mode]),(0,B.useEffect)(()=>{if(!ut)return;let e=V.findIndex(e=>e.entry.fullPath===ut.path),t=Ne.current;if(!(e<0||!t)){if(a.mode===`list`){let n=e*Jt;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(ut.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[Ne,ut,Jt,V,a.mode]);let Jn=(0,B.useCallback)(()=>rt(null),[]),Yn=(0,B.useCallback)((e,t)=>{pn(De,e.fullPath)||(e.isDirectory?f(e.fullPath,wn(t)):p?.(e.fullPath,wn(t)))},[De,f,p]),Xn=(0,B.useCallback)((e,t,n)=>{pn(De,e.fullPath)||We({entry:e,x:t,y:n})},[De]),Zn=(0,B.useRef)(null),Qn=(0,B.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path,r=Xe.has(n)?[...Xe]:[n];r.some(e=>pn(De,e))?e.preventDefault():gl(e,r)},[De,Xe]),$n=(0,B.useCallback)(e=>{if(!dl(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);Zn.current=t?.dataset.directory===`true`?t.dataset.path??zn:zn,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[zn]),er=(0,B.useCallback)(e=>{if(_e)return;let{paths:t,move:n}=fl(e),r=Zn.current??zn;Zn.current=null,t.length!==0&&k&&(e.preventDefault(),k(t,r,!e.ctrlKey&&n))},[zn,k,_e]),tr=(0,B.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),_e||pn(De,t??zn)||!t&&!ge||t&&pn(De,t))return;let n=et.current;t&&!n.has(t)&&Ze(new Set([t])),t&&(L.current=t);let r=t?n.has(t)?[...n]:[t]:[];rt({x:e.clientX,y:e.clientY,paths:r,background:!t}),_t().then(St,()=>St(!1))},[ge,De,zn]),nr=(0,B.useCallback)(()=>w?.(),[w]),rr=(e,t)=>{L.current=e,Ze(new Set([e])),t&&dt({path:e,value:v(e)}),nr()},ir=ot&&(0,W.jsx)(Xo,{initialDirectory:zn,initialName:ot.name,onCancel:()=>st(null),onCompress:async e=>{let t=await Et(ot.paths,e);return t.cancelled?!0:!t.ok||!t.path?(F(t.error??P(`could_not_create_the_archive`)),!1):(rr(t.path,!1),!0)}}),ar=async(e,t=!1)=>{let n=e.filter(e=>!pn(De,e));if(n.length===0)return;let r=t;if(e.some(Ll)){let t=[];for(let n of e)if(!Ll(n))t.push(n);else{if(tt.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){F(P(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await Ql(n))}catch(e){F(e instanceof Error?e.message:P(`the_file_could_not_be_copied`));return}}n=t,r=!1}await kt(n,r)&&(St(!0),E?.())},or=async e=>{if(!e||pn(De,e))return;let t=await Ft(e);t.cancelled||(t.ok?(Ae.current=t.created,nr(),se?.()):F(P(`nothing_on_the_clipboard_could_be_pasted_here`)))},sr=async(e,t=!1)=>{if(!zn)return;let n=e===null?await bt(zn,t):await Tt(zn,e);!n.ok||n.path===null?F(n.error??P(`could_not_create_the_item`)):(L.current=n.path,Ze(new Set([n.path])),dt({path:n.path,value:v(n.path)}),nr())},cr=e=>{pn(De,e.fullPath)||(Ze(new Set([e.fullPath])),L.current=e.fullPath,dt({path:e.fullPath,value:e.name}))},lr=(0,B.useCallback)(e=>dt(t=>t&&{...t,value:e}),[]),ur=(0,B.useCallback)(()=>dt(null),[]),dr=(0,B.useCallback)(async()=>{let e=ft.current;if(dt(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=tt.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name||pn(De,e.path))return;let r=await Pt(e.path,t);r.ok?(Gn(),r.path&&T?.(e.path,r.path),nr(),window.setTimeout(()=>nr(),250)):F(r.error??P(`could_not_rename_the_entry`))},[De,Gn,T,nr,P]),fr=async(e,t=!1)=>{let n=e.filter(e=>!pn(De,e));if(n.length===0||(t||j)&&!await pr(n,t))return;let r=t,i=await Dt(n,r);if(!i.ok&&i.needsPermanent){if(!await pr(n,!0))return;r=!0,i=await Dt(n,!0)}if(!i.ok&&i.needsRunningConfirm){if(!await mr(n,r,i.running??[],!1))return;i=await Dt(n,r,!0)}if(!i.ok&&!i.needsRunningConfirm&&(i.running?.length??0)>0)await mr(n,r,i.running??[],!0);else if(i.ok)Gn(),nr();else{if(i.cancelled){nr();return}F(i.error??P(r?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},pr=(0,B.useCallback)((e,t)=>new Promise(n=>lt({paths:e,permanent:t,resolve:n})),[]),mr=(0,B.useCallback)((e,t,n,r)=>new Promise(i=>lt({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),hr=(0,B.useCallback)(e=>{lt(t=>(t?.resolve(e),null))},[]),G=(0,B.useCallback)(()=>Be.current&&He.current!==null,[]),K=(0,B.useCallback)(()=>G()?Cn:Mn,[G,Cn,Mn]),gr=(0,B.useCallback)(e=>{let t=G(),n=t?He.current:a.mode===`grid`?Ve.current:Ne.current;if(!n||!t&&a.mode===`list`&&(e===`left`||e===`right`))return;let r=K();if(r.length===0)return;let i=L.current&&r.includes(L.current)?L.current:Xe.size===1?[...Xe][0]:null,o=[...n.querySelectorAll(`[data-path]`)],s=i?o.find(e=>e.dataset.path===i):void 0,c=i?r.indexOf(i):-1,l=e===`left`?-1:1,u;u=s?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:Fu(o,s.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):o[0]?.dataset.path??r[0],u&&(Ze(new Set([u])),L.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[K,Xe,G,a.mode]);(0,B.useEffect)(()=>{if(!S||nt)return;let e=e=>{if(On(e.target))return;ht.current?.();let t=Tn(e),n=[...Xe],r=n.length===1?V.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),gr(t.slice(5));else if(t===`home`||t===`end`){let n=K();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];Ze(new Set([r])),L.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else H(x,`copy`,t)&&i(()=>{n.length>0&&ar(n)}),!_e&&H(x,`duplicate`,t)&&i(()=>{n.length!==0&&zn&&it(n,zn,!1).then(e=>{e.ok&&(e.created.length>0&&Ze(new Set(e.created)),nr())})}),H(x,`cut`,t)&&i(()=>{n.length>0&&ar(n,!0)}),!_e&&H(x,`paste`,t)&&i(()=>void or(zn)),!_e&&H(x,`delete`,t)&&i(()=>{n.length>0&&fr(n)}),!_e&&H(x,`deletePermanently`,t)&&i(()=>{n.length>0&&fr(n,!0)}),H(x,`selectAll`,t)&&i(()=>{In(ze.current&&o&&bn.length>0?`previews`:`rows`)}),H(x,`invertSelection`,t)&&i(()=>{Ze(new Set(kn.filter(e=>!Xe.has(e)))),L.current=kn[0]??null}),!_e&&H(x,`rename`,t)&&r&&i(()=>void cr(r)),H(x,`open`,t)&&r&&!pn(De,r.fullPath)&&i(()=>{r.isDirectory?f(r.fullPath):p?.(r.fullPath)}),!_e&&H(x,`newFolder`,t)&&i(()=>void sr(null)),!_e&&H(x,`terminal`,t)&&i(()=>void R(zn)),!_e&&H(x,`properties`,t)&&i(()=>void pt(n.length>0?n:zn?[zn]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[kn,De,ar,sr,zn,S,nt,f,p,K,or,bn,_e,fr,cr,V,Xe,x,o,gr]);let _r=ct?.running?(0,W.jsx)(ls,{confirmLabel:ct.permanent?P(`delete`):P(`move`),message:ct.blocked?P(`programs_are_using_target_close_them_and_try_again`,{programs:od(ct.programs),target:ct.paths.length===1?P(`this_item`):P(`count_items`,{count:ct.paths.length})}):P(`programs_are_using_target_continue`,{programs:od(ct.programs),target:ct.paths.length===1?P(`this_item`):P(`count_items`,{count:ct.paths.length})}),onCancel:()=>hr(!1),onConfirm:ct.blocked?void 0:()=>hr(!0),programs:ct.programs??[]}):ct?(0,W.jsx)(qe,{confirmLabel:ct.permanent?P(`delete`):P(`move`),danger:ct.permanent,message:ct.permanent?P(`permanently_delete_target_this_cannot_be_undone`,{target:ct.paths.length===1?P(`this_item`):P(`count_items`,{count:ct.paths.length})}):P(`move_target_to_the_recycle_bin`,{target:ct.paths.length===1?P(`this_item`):P(`count_items`,{count:ct.paths.length})}),onCancel:()=>hr(!1),onConfirm:()=>hr(!0),open:!0,title:ct.permanent?P(`delete_permanently`):P(`move_to_the_recycle_bin`)}):null,q=(0,B.useMemo)(()=>{if(!e||Xe.size===0)return null;let t=kn.find(e=>Xe.has(e));return t?V.find(e=>e.entry.fullPath===t)?.entry??null:null},[kn,e,V,Xe]),vr=(0,B.useMemo)(()=>{if(!e)return null;let t=e.entries.reduce((t,n)=>t+(n.isDirectory?e.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=e.entries.length;return{name:v(e.path)||e.path,path:e.path,isDirectory:!0,size:t,modified:0,fields:[{label:P(`type`),value:P(`folder`)},{label:P(`location`),value:e.parent??`—`},{label:P(`path`),value:e.path},{label:P(`size`),value:h(t)},{label:P(`items`),value:b(P,n,`k_1_item`,`count_items`)},{label:P(`modified`),value:`—`},{label:P(`created`),value:`—`},{label:P(`attributes`),value:`—`}]}},[e,P]),yr=(0,B.useMemo)(()=>{if(!q||!e)return null;let t=q.isDirectory?e.folderSizes[q.name]:void 0,n=e.tags[q.name]??[],r=q.name.lastIndexOf(`.`),i=r>0&&r<q.name.length-1?q.name.slice(r+1).toUpperCase():`—`;return{name:q.name,path:q.fullPath,isDirectory:q.isDirectory,size:q.size,modified:q.modified,created:q.created,fields:[{label:P(`type`),value:za(q.name,q.isDirectory,q.linkTarget,P)},...q.isDirectory&&e.repositories?.includes(q.name)?[{label:P(`git`),value:P(`git_repository`)}]:[],...q.isEncrypted?[{label:P(`encryption`),value:P(`password_required`)}]:[],{label:P(`extension`),value:q.isDirectory?`—`:i},{label:P(`location`),value:e.path},{label:P(`full_path`),value:q.fullPath},{label:P(`size`),value:q.isDirectory?t===void 0?`—`:h(t):h(q.size)},...q.isDirectory?[{label:P(`items`),value:`${e.counts[q.name]??`—`}`}]:[],{label:P(`modified`),value:d(q.modified),time:q.modified},{label:P(`created`),value:d(q.created),time:q.created},{label:P(`link_status`),value:q.linkTarget==null?q.linkCount>1?P(`hard_link`):`—`:q.linkValid?`ok`:P(`broken`)},...q.linkTarget?[{label:P(`target`),value:q.linkTarget}]:[],...q.linkCount>1?[{label:P(`links`),value:String(q.linkCount)}]:[],{label:P(`attributes`),value:[q.isHidden?P(`hidden`):``,q.isSystem?P(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:P(`tags`),value:n.join(`, `)}]:[]]}},[e,q,P]),br=nt?.paths.length===1?nt.paths[0]:null,xr=br?V.find(e=>e.entry.fullPath===br)?.entry:void 0,Sr=xr?{path:xr.fullPath,isDirectory:xr.isDirectory}:null,Cr=(0,B.useMemo)(()=>{let e=new Map(V.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return(nt?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[nt,V]),wr=yr??vr,Tr=(0,B.useRef)(de);Tr.current=de,(0,B.useEffect)(()=>{Tr.current?.(wr)},[de,wr]);let Er=ue&&wr&&(0,W.jsx)(js,{info:wr,onWidth:yt,selectionNote:Xe.size>1?b(P,Xe.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:ce,videoAutoplay:le,width:gt});return r&&!e?(0,W.jsx)(Cf,{children:(0,W.jsx)(Tf,{children:r})}):!e&&!t?(0,W.jsx)(Cf,{children:(0,W.jsx)(wf,{children:P(`nothing_selected`)})}):a.mode===`grid`?(0,W.jsxs)(Ed,{onPointerDown:fe,children:[(0,W.jsxs)(Dd,{children:[(0,W.jsxs)(Fd,{ref:Ve,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Gn()},onContextMenu:e=>tr(e),onDragOver:$n,onDragStart:Qn,onDrop:er,onScroll:e=>{let t=e.currentTarget;me?.(t),hn(t)},children:[_&&V.length>0&&(0,W.jsxs)(Cd,{children:[(0,W.jsx)(xd,{$checked:!N&&Nn,$partial:!N&&Pn,"aria-label":P(Nn?`select_none`:`select_all`),disabled:N,onClick:e=>{e.stopPropagation(),Ln()},title:P(Nn?`select_none`:`select_all`),type:`button`,children:Nn?(0,W.jsx)(Mi,{size:10}):Pn?(0,W.jsx)(Sd,{}):null}),(0,W.jsx)(`span`,{children:P(Nn?`select_none`:`select_all`)})]}),t&&!e?(0,W.jsx)(Vd,{$size:a.gridSize,children:(0,W.jsx)(dd,{size:a.gridSize})}):(0,W.jsxs)(`div`,{ref:on,children:[(0,W.jsx)(Id,{"aria-hidden":`true`,style:{height:dn.top}}),(0,W.jsx)(pd,{busyPaths:De,counts:e?.counts,currentPath:Mt?i.currentPath:null,groups:dn.parts,gridSize:a.gridSize,innerRef:ke,onContextMenu:tr,onOpen:f,onOpenFile:p,onRenameCancel:ur,onRenameChange:lr,onRenameCommit:dr,onSelect:Vn,onToggle:Wn,onTogglePaths:N?void 0:Rn,openOnSingleClick:y,renaming:ut,searching:Mt,selected:Xe,showCheckboxes:_,showTarget:z}),(0,W.jsx)(Id,{"aria-hidden":`true`,style:{height:Math.max(0,dn.total-dn.top-dn.height)}})]}),!t&&e&&V.length===0&&(0,W.jsx)(Sf,{children:(0,W.jsx)(wf,{children:r??(Mt&&i.mode===`hide`?P(`no_entries_match_the_search`):P(`this_folder_is_empty`))})}),he]}),nt&&(0,W.jsx)(Po,{canPaste:xt,directory:zn,platform:te,allowCompression:!0,menu:nt,onAddToTray:ee,onAddFavorite:ne,onRemoveFavorite:re,favoritePaths:ie,onExtractArchive:ae,onOpenAsArchive:oe,onAddToStartMenu:A,onArchiveCreated:rr,gitEntries:e?.git?.entries,onGitChanged:nr,onClose:Jn,onCompressTo:(e,t)=>st({paths:e,name:t}),onCopy:ar,onCreateFile:e=>void sr(e),onCreateFolder:e=>void sr(null,e),onDelete:fr,onOpen:f,onOpenFile:p,onPaste:or,onRefresh:nr,onRename:e=>{let t=V.find(t=>t.entry.fullPath===e)?.entry;t&&cr(t)},shortcuts:x,target:Sr,targets:Cr}),ir,_r]}),Er]}):(0,W.jsxs)(Ed,{onPointerDown:fe,children:[(0,W.jsxs)(Dd,{children:[(0,W.jsxs)(Od,{onScroll:e=>{Ne.current&&Ne.current.scrollLeft!==e.currentTarget.scrollLeft&&(Ne.current.scrollLeft=e.currentTarget.scrollLeft)},ref:Me,style:{gridTemplateColumns:Lt},children:[(0,W.jsxs)(vd,{ref:zt,children:[_&&(0,W.jsx)(xd,{$checked:!N&&Nn,$partial:!N&&Pn,"aria-label":P(Nn?`select_none`:`select_all`),disabled:N,onClick:e=>{e.stopPropagation(),Ln()},title:P(Nn?`select_none`:`select_all`),type:`button`,children:Nn?(0,W.jsx)(Mi,{size:10}):Pn?(0,W.jsx)(Sd,{}):null}),(0,W.jsxs)(kd,{onClick:()=>l(`name`),type:`button`,children:[P(`name`),Pu(a,`name`)]}),(0,W.jsx)(bd,{"aria-label":P(`resize_column`),onDoubleClick:()=>Nt[0]&&Ut(Nt[0].id),onPointerDown:Vt,role:`separator`})]}),Nt.map((e,t)=>(0,W.jsxs)(yd,{children:[(0,W.jsxs)(kd,{onClick:()=>l(e.id),type:`button`,children:[P(e.label),Pu(a,e.id)]}),t<Nt.length-1&&(0,W.jsx)(bd,{"aria-label":P(`resize_column`),onDoubleClick:()=>Ut(e.id),onPointerDown:e=>Ht(e,t),role:`separator`})]},e.id))]}),(0,W.jsxs)(Ad,{onClick:e=>{e.target===e.currentTarget&&Gn()},onContextMenu:e=>tr(e),onDragOver:$n,onDragStart:Qn,onDrop:er,onScroll:e=>{let t=e.currentTarget;Me.current&&Me.current.scrollLeft!==t.scrollLeft&&(Me.current.scrollLeft=t.scrollLeft),Fe.current=t,Pe.current===0&&(Pe.current=requestAnimationFrame(()=>{Pe.current=0;let e=Fe.current;e&&Le(t=>t.top===e.scrollTop&&t.height===e.clientHeight?t:{top:e.scrollTop,height:e.clientHeight})}))},ref:Ne,children:[t&&!e?(0,W.jsx)(ld,{template:Lt,columns:Nt.length}):(0,W.jsxs)(W.Fragment,{children:[Xt>0&&(0,W.jsx)(`div`,{style:{height:Xt*Jt}}),$t.map(t=>{let n=t.entry.fullPath;return(0,W.jsx)(hd,{busy:pn(De,n),current:Mt&&n===i.currentPath,dim:Mt&&t.ranges===null,height:Jt,iconSize:a.iconSize,innerRef:ke,folderSizes:e.folderSizes,counts:e.counts,tagColors:e.tagColors,onContextMenu:tr,onOpen:Yn,onRenameCancel:ur,onRenameChange:lr,onRenameCommit:dr,onSelect:Vn,onTagEdit:Xn,onToggle:Wn,openOnSingleClick:y,renaming:ut?.path===n?{value:ut.value}:null,row:t,selected:Xe.has(n),showCheckboxes:_,showTarget:z,template:Lt,visible:Nt},n)}),en>0&&Array.from({length:en},(e,t)=>(0,W.jsx)(ud,{height:Jt},`pending-${t}`)),Zt<Yt&&(0,W.jsx)(`div`,{style:{height:(Yt-Zt)*Jt}})]}),!t&&e&&V.length===0&&(0,W.jsx)(Cf,{children:(0,W.jsx)(wf,{children:r??(Mt&&i.mode===`hide`?P(`no_entries_match_the_search`):P(`this_folder_is_empty`))})})]}),o&&vn.length>0&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(jd,{onDoubleClick:jt,onPointerDown:wt,onPointerMove:Ot,onPointerUp:At,title:P(`drag_to_resize_double_click_to_reset`)}),(0,W.jsxs)(Md,{onPointerEnter:()=>{ze.current=!0},onPointerLeave:()=>{ze.current=!1},style:{height:Ge},children:[(0,W.jsxs)(Nd,{children:[_&&!N&&bn.length>0&&(0,W.jsx)(xd,{$checked:U,$partial:Dn,"aria-label":P(U?`select_none`:`select_all`),disabled:N,onClick:e=>{e.stopPropagation(),U?(je.current=null,Rn(bn,!1)):In(`previews`)},title:P(U?`select_none`:`select_all`),type:`button`,children:U?(0,W.jsx)(Mi,{size:10}):Dn?(0,W.jsx)(Sd,{}):null}),P(`preview`),(0,W.jsx)(Pd,{children:yn>Je?`${xn.length} / ${yn}`:yn})]}),(0,W.jsx)(Fd,{ref:He,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Gn()},onContextMenu:e=>tr(e),onScroll:e=>{let t=e.currentTarget;t.scrollLeft+t.clientWidth<t.scrollWidth-480||Ye(e=>e<yn?Math.min(yn,e+xu):e)},children:(0,W.jsx)(pd,{busyPaths:De,counts:e?.counts,currentPath:Mt?i.currentPath:null,groups:Sn,gridSize:a.gridSize,onContextMenu:tr,onOpen:f,onOpenFile:p,onSelect:Un,onToggle:Wn,onTogglePaths:N?void 0:Rn,openOnSingleClick:y,searching:Mt,selected:Xe,showCheckboxes:_,showTarget:z})})]})]}),Ue&&e&&(0,W.jsx)(Qc,{allTags:e.allTags,colors:e.tagColors,onChange:(e,t)=>u?.(Ue.entry.name,e,t),onClose:()=>We(null),tags:e.tags[Ue.entry.name]??[],x:Ue.x,y:Ue.y}),nt&&(0,W.jsx)(Po,{canPaste:xt,directory:zn,platform:te,allowCompression:!0,menu:nt,onAddToTray:ee,onAddFavorite:ne,onRemoveFavorite:re,favoritePaths:ie,onExtractArchive:ae,onOpenAsArchive:oe,onAddToStartMenu:A,onArchiveCreated:rr,gitEntries:e?.git?.entries,onGitChanged:nr,onClose:Jn,onCompressTo:(e,t)=>st({paths:e,name:t}),onCopy:ar,onCreateFile:e=>void sr(e),onCreateFolder:e=>void sr(null,e),onDelete:fr,onOpen:f,onOpenExternally:g,onOpenFile:p,onSelectEntry:m,onPaste:or,onRefresh:nr,onRename:e=>{let t=V.find(t=>t.entry.fullPath===e)?.entry;t&&cr(t)},shortcuts:x,target:Sr,targets:Cr}),ir,_r]}),Er]})}function Pu(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function Fu(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}var Iu=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function Lu(e,t,n,r){switch(t.sort){case`type`:return za(e.name,e.isDirectory,e.linkTarget,r);case`size`:return e.isDirectory?n.folderSizes[e.name]??0:e.size;case`modified`:return e.modified;case`created`:return e.created;case`items`:return e.isDirectory?n.counts[e.name]??-1:-1;case`linkCount`:return e.linkCount>1?e.linkCount:0;case`linkStatus`:return e.linkTarget==null?e.linkCount>1?2:3:+!e.linkValid;case`tags`:return(n.tags[e.name]??[]).join(`, `);default:return e.name}}function Ru(e,t){return e(t===`move`?`moving`:`deleting`)}function zu(e,t){if(t===`move`)return e(`this_item_is_being_moved_and_cannot_be_used`);let n=e(t===`recycle`?`moving_to_the_recycle_bin`:`deleting_permanently`);return`${e(`this_item_is_being_deleted_and_cannot_be_used`)} ${n}`}function Bu(e,t,n){return(r,i)=>{if(r.entry.isDirectory!==i.entry.isDirectory)return r.entry.isDirectory?-1:1;let a=Lu(r.entry,e,t,n),o=Lu(i.entry,e,t,n),s=typeof a==`number`&&typeof o==`number`?a-o:Iu.compare(String(a),String(o));return e.sortDescending?-s:s}}function Vu(e,t,n,r){let i=new Map(e.map(e=>[e,Lu(e.entry,t,n,r)]));return[...e].sort((e,n)=>{if(e.entry.isDirectory!==n.entry.isDirectory)return e.entry.isDirectory?-1:1;let r=i.get(e),a=i.get(n),o=typeof r==`number`&&typeof a==`number`?r-a:Iu.compare(String(r),String(a));return t.sortDescending?-o:o})}function Hu(e,t,n){if(t.length===0)return e;let r=[...t].sort(n),i=[...e];for(let e of r){let t=0,r=i.length;for(;t<r;){let a=t+r>>>1;n(i[a],e)<=0?t=a+1:r=a}i.splice(t,0,e)}return i}var Uu=zn.map(({kind:e,label:t})=>({id:e,label:t,match:t=>!t.entry.isDirectory&&Vn(t.entry.name)===e})),Wu=[{id:`folders`,label:`folders`,match:e=>e.entry.isDirectory},...Uu.filter(e=>e.id===`image`||e.id===`video`),{id:`files`,label:`other_files`,match:()=>!0}];function Gu(e,t){let n=t.map(e=>({id:e.id,label:e.label,rows:[]}));for(let r of e){let e=t.findIndex(e=>e.match(r));e>=0&&n[e].rows.push(r)}return n.filter(e=>e.rows.length>0)}function Ku(e){return Math.max(24,Math.min(e-56,160))}function qu(e,t,n,r,i){switch(e){case`type`:return za(t.name,t.isDirectory,t.linkTarget,i);case`size`:return sd(t,n);case`modified`:return d(t.modified);case`created`:return d(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function Ju(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function Yu(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(Ju(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function Xu(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function Zu(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function Qu(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(Ju(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${Zu(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${Zu(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function $u(e,t){return`${e(`git_changes_inside`)}\n${Qu(e,t)}`}function ed({name:e,ranges:t}){if(!t||t.length===0)return(0,W.jsx)(W.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,W.jsx)(xf,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,W.jsx)(W.Fragment,{children:n})}var td=new WeakMap,nd=new Map;function rd(e){let t=nd.get(e);return t||(t=new IntersectionObserver(e=>{for(let n of e){if(!n.isIntersecting)continue;let e=td.get(n.target);td.delete(n.target),t?.unobserve(n.target),e?.()}},{rootMargin:e}),nd.set(e,t)),t}function id(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.rows.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function ad(e,t,n){let r=rd(n);return td.set(e,t),r.observe(e),()=>{td.delete(e),r.unobserve(e)}}function od(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function sd(e,t){if(!e.isDirectory)return h(e.size);let n=t[e.name];return n===void 0?`—`:h(n)}function cd({entry:e,size:t=18}){let n=O(),r=(0,B.useRef)(null),[i,a]=(0,B.useState)(!1);(0,B.useEffect)(()=>{if(i)return;let e=r.current;if(e){if(!(`IntersectionObserver`in window))a(!0);else return ad(e,()=>a(!0),`250px`)}},[i]);let o=Ve(i?e.fullPath:null,e.isDirectory,t>32),s=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,c=L(s);return(0,W.jsxs)(gd,{$size:t,ref:r,children:[e.iconSource?.startsWith(`icon:`)?(0,W.jsx)(La,{name:e.iconSource.slice(5),size:t}):c?(0,W.jsx)(`img`,{alt:``,height:t,src:c,width:t}):o?(0,W.jsx)(`img`,{alt:``,height:t,src:o,width:t}):e.isDirectory?(0,W.jsx)(pi,{size:t}):(0,W.jsx)(La,{name:Ia(e.name),size:t}),e.isEncrypted&&(0,W.jsx)(_d,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,W.jsx)(Ea,{size:Math.max(8,Math.round(t*.52))})})]})}function ld({template:e,columns:t}){return(0,W.jsx)(W.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,W.jsxs)(Hd,{style:{gridTemplateColumns:e},children:[(0,W.jsxs)(Kd,{children:[(0,W.jsx)(Wd,{style:{flexShrink:0,height:18,width:18}}),(0,W.jsx)(Wd,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,W.jsx)(Wd,{style:{width:t%2==0?44:92}},t))]},r))})}function ud({height:e}){return(0,W.jsxs)(Ud,{style:{height:e},children:[(0,W.jsx)(Wd,{style:{flexShrink:0,height:18,width:18}}),(0,W.jsx)(Wd,{style:{width:`34%`}})]})}function dd({size:e}){return(0,W.jsx)(W.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,W.jsxs)(hf,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,W.jsx)(gf,{children:(0,W.jsx)(Wd,{style:{height:e,width:e}})}),(0,W.jsx)(vf,{children:(0,W.jsx)(Wd,{style:{height:9,width:`${t}%`}})})]},n))})}var fd=(0,B.memo)(function({row:e,busy:t,current:n,dim:r,iconSize:i,itemCount:a,showTarget:o,innerRef:s,selected:c,showCheckboxes:l,openOnSingleClick:u,renaming:d,onRenameChange:f,onRenameCommit:p,onRenameCancel:m,onSelect:g,onToggle:_,onContextMenu:v,onOpen:y,onOpenFile:b}){let x=O(),S=Kn(),C=!e.entry.isDirectory&&Hn(e.entry.name),w=(0,B.useRef)(null),[T,E]=(0,B.useState)(!1);(0,B.useEffect)(()=>{if(!C||T)return;let e=w.current;if(e){if(!(`IntersectionObserver`in window))E(!0);else return ad(e,()=>E(!0),`400px`)}},[C,T]);let D=Ce(C&&T?e.entry.fullPath:null,192,e.entry.modified),[k,ee]=(0,B.useState)(!1),te=C&&D!==null&&!k,ne=e.entry.fullPath,re=n=>{t||(e.entry.isDirectory?y(ne,wn(n)):b?.(ne,wn(n)))};return(0,W.jsxs)(hf,{$busy:t!==null,$current:n,$dim:r,$image:te,$selected:c,onClick:e=>{g(e,ne),u&&re(e)},onContextMenu:e=>v(e,ne),onDoubleClick:e=>{u||re(e)},ref:e=>{w.current=e,n&&s&&(s.current=e)},title:e.entry.name,"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":ne,draggable:!d&&!t,children:[l&&(0,W.jsx)(Td,{$checked:c,onClick:e=>{e.stopPropagation(),_(ne)},onDoubleClick:e=>e.stopPropagation(),title:x(c?`deselect`:`select`),type:`button`,children:c&&(0,W.jsx)(Mi,{size:10})}),(0,W.jsxs)(gf,{children:[te?(0,W.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>ee(!0),src:D}):(0,W.jsx)(_f,{children:e.place&&S.useIcons?(0,W.jsx)(lc,{place:e.place,size:i}):(0,W.jsx)(cd,{entry:e.entry,size:i})}),e.git&&(0,W.jsx)(nf,{code:e.git,mark:!0,title:e.entry.isDirectory?$u(x,e.git):Qu(x,e.git)}),e.repository&&(0,W.jsx)(Qd,{title:x(`git_repository`),children:(0,W.jsx)(Ei,{size:9})})]}),(0,W.jsxs)(vf,{children:[d?(0,W.jsx)(md,{onCancel:()=>m?.(),onChange:e=>f?.(e),onCommit:()=>p?.(),value:d.value}):(0,W.jsx)(yf,{$broken:e.entry.linkValid===!1,children:(0,W.jsx)(ed,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,W.jsxs)(Jd,{title:x(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,W.jsx)(Ea,{size:9}),x(`encrypted`)]}),t&&(0,W.jsxs)(Yd,{title:zu(x,t),children:[(0,W.jsx)(Xd,{}),Ru(x,t)]}),e.cut&&(0,W.jsxs)(sf,{title:x(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,W.jsx)(ya,{size:9}),x(`cut`)]}),(0,W.jsx)(bf,{children:e.entry.isDirectory?a===void 0?za(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,x):x(`type_count_items`,{type:za(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,x),count:a}):x(`type_size`,{type:za(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,x),size:h(e.entry.size)})}),o&&e.entry.linkTarget&&(0,W.jsxs)(lf,{$block:!0,$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,W.jsx)(Na,{size:9}),(0,W.jsx)(`span`,{children:e.entry.linkTarget})]})]})]})});function pd({busyPaths:e,groups:t,gridSize:n,counts:r,showTarget:i,searching:a,currentPath:o,innerRef:s,selected:c,showCheckboxes:l,openOnSingleClick:u,renaming:d,onSelect:f,onToggle:p,onTogglePaths:m,onContextMenu:h,onOpen:g,onOpenFile:_,onRenameChange:v,onRenameCommit:y,onRenameCancel:b}){let x=O();return(0,W.jsx)(W.Fragment,{children:t.map(t=>{let S=t.rows.map(e=>e.entry.fullPath),C=S.filter(e=>c.has(e)).length,w=S.length>0&&C===S.length,T=C>0&&!w,E=t.total!==void 0&&t.rows.length<t.total;return(0,W.jsxs)(Ld,{children:[t.headerShown!==!1&&(0,W.jsxs)(Rd,{children:[l&&m&&!E&&S.length>0&&(0,W.jsx)(xd,{$checked:w,$partial:T,"aria-label":x(w?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),m(S,!w)},title:x(w?`select_none`:`select_all`),type:`button`,children:w?(0,W.jsx)(Mi,{size:10}):T?(0,W.jsx)(Sd,{}):null}),x(t.label),(0,W.jsx)(zd,{children:t.total??t.rows.length}),(0,W.jsx)(Bd,{})]}),(0,W.jsx)(Vd,{$size:n,children:t.rows.map(t=>(0,W.jsx)(fd,{busy:pn(e,t.entry.fullPath),current:a&&t.entry.fullPath===o,dim:a&&t.ranges===null,iconSize:Ku(n),innerRef:s,itemCount:r?.[t.entry.name],onContextMenu:h,onOpen:g,onOpenFile:_,onSelect:f,onToggle:p,openOnSingleClick:u,onRenameCancel:b,onRenameChange:v,onRenameCommit:y,renaming:d?.path===t.entry.fullPath?d:null,row:t,selected:c.has(t.entry.fullPath),showCheckboxes:l,showTarget:i},t.entry.fullPath))})]},t.id)})})}function md({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,B.useRef)(null);return(0,B.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,W.jsx)(cf,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var hd=(0,B.memo)(function({row:e,busy:t,current:n,dim:r,selected:i,showCheckboxes:a,showTarget:o,openOnSingleClick:s,iconSize:c,height:l,template:u,visible:d,folderSizes:f,counts:p,tagColors:m,innerRef:h,renaming:g,onSelect:_,onToggle:v,onContextMenu:y,onOpen:b,onTagEdit:x,onRenameChange:S,onRenameCommit:C,onRenameCancel:w}){let T=O(),E=Kn(),D=e.entry.fullPath;return(0,W.jsxs)(Gd,{$busy:t!==null,$current:n,$dim:r,$height:l,$hidden:e.entry.isHidden,$selected:i,onClick:n=>{_(n,D),s&&!t&&b(e.entry,n)},onContextMenu:e=>y(e,D),onDoubleClick:n=>{!s&&!t&&b(e.entry,n)},ref:n?h:void 0,style:{gridTemplateColumns:u},"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":D,draggable:!g&&!t,children:[(0,W.jsxs)(Kd,{children:[a&&(0,W.jsx)(wd,{$checked:i,onClick:e=>{e.stopPropagation(),v(D)},onDoubleClick:e=>e.stopPropagation(),title:T(i?`deselect`:`select`),type:`button`,children:i&&(0,W.jsx)(Mi,{size:10})}),e.place&&E.useIcons?(0,W.jsx)(gd,{children:(0,W.jsx)(lc,{place:e.place,size:c})}):(0,W.jsx)(cd,{entry:e.entry,size:c}),g?(0,W.jsx)(md,{onCancel:w,onChange:S,onCommit:C,value:g.value}):(0,W.jsx)(qd,{$broken:e.entry.linkValid===!1,title:e.entry.name,children:(0,W.jsx)(ed,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,W.jsxs)(Jd,{title:T(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,W.jsx)(Ea,{size:9}),T(`encrypted`)]}),t&&(0,W.jsxs)(Yd,{title:zu(T,t),children:[(0,W.jsx)(Xd,{}),Ru(T,t)]}),e.git&&(0,W.jsx)(nf,{code:e.git,title:e.entry.isDirectory?$u(T,e.git):Qu(T,e.git)}),e.repository&&(0,W.jsxs)(Zd,{title:T(`git_repository`),children:[(0,W.jsx)(Ei,{size:9}),T(`git`)]}),e.cut&&(0,W.jsxs)(sf,{title:T(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,W.jsx)(ya,{size:9}),T(`cut`)]}),o&&e.entry.linkTarget&&(0,W.jsxs)(lf,{$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,W.jsx)(Na,{size:9}),(0,W.jsx)(`span`,{children:e.entry.linkTarget})]})]}),d.map(t=>(0,W.jsx)(uf,{children:t.id===`tags`?(0,W.jsx)(df,{onClick:t=>{t.stopPropagation(),x(e.entry,t.clientX,t.clientY)},title:T(`edit_tags`),type:`button`,children:e.tags.length>0?e.tags.map(e=>{let t=m?.[e]??`#64748b`;return(0,W.jsx)(ff,{$color:t,$ink:Zc(t),children:e},e)}):(0,W.jsx)(pf,{children:`+`})}):t.id===`linkStatus`&&e.entry.linkValid===!1?(0,W.jsx)(mf,{children:T(`broken`)}):t.id===`modified`?(0,W.jsx)(Ka,{value:e.entry.modified}):t.id===`created`?(0,W.jsx)(Ka,{value:e.entry.created}):qu(t.id,e.entry,f,p,T)},t.id))]})}),gd=C.span`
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
`,_d=C.span`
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
`,vd=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,yd=C.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,bd=C.span`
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
`,xd=C.button`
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
`,Sd=C.span`
    width: 7px;
    height: 2px;
    border-radius: 1px;
    background: #fff;
`,Cd=C.div`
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
`,wd=C.button`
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
`,Td=C(wd)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,Ed=C.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Dd=C.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,Od=C.div`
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
`,kd=C.button`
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
`,Ad=C.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,jd=C.div`
    height: 6px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.35);
    }
`,Md=C.div`
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    min-height: 0;
    background: rgba(var(--bg-rgb), 0.42);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,Nd=C.div`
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
`,Pd=C.span`
    font-family: var(--font-mono);
    font-size: 9px;
`,Fd=C.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    /* The window is placed by the grid itself; the browser must not move it a second time. */
    overflow-anchor: none;
    padding: 12px 14px 24px;
`,Id=C.div`
    flex: none;
`,Ld=C.section`
    & + & {
        margin-top: 22px;
    }
`,Rd=C.h3`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-muted);
`,zd=C.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,Bd=C.span`
    flex: 1;
    height: 1px;
    background: linear-gradient(to right, var(--border-color), transparent);
`,Vd=C.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(${({$size:e})=>e+42}px, 1fr));
    grid-auto-rows: ${({$size:e})=>e}px;
    gap: 10px;
    align-content: start;
`,Hd=C.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,Ud=C.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,Wd=C.span`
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
`,Gd=C.div`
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
`,Kd=C.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,qd=C.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`,Jd=C.span`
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
`,Yd=C.span`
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
`,Xd=C.span`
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
`,Zd=C.span`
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
`,Qd=C.span`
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
`;function $d(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function ef(e){return`color-mix(in srgb, ${$d(e)} 62%, var(--text-primary))`}function tf(e,t){return`color-mix(in srgb, ${$d(e)} ${t}%, transparent)`}function nf({code:e,title:t,mark:n=!1}){let r=n?of:af;return(0,W.jsx)(rf,{$mark:n,title:t,children:Yu(e).map(t=>(0,W.jsx)(r,{$tone:Xu(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var rf=C.span`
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
`,af=C.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>tf(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>tf(e,12)};
    color: ${({$tone:e})=>ef(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,of=C.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>tf(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>tf(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>ef(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,sf=C.span`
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
`,cf=C.input`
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
`,lf=C.span`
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
`,uf=C.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,df=C.button`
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
`,ff=C.span`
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
`,pf=C.span`
    color: var(--text-muted);
    font-size: 11px;
`,mf=C.span`
    color: #fca5a5;
`,hf=C.div`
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
`,gf=C.div`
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
`,_f=C.span`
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
`,vf=C.div`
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
`,yf=C.span`
    width: 100%;
    overflow: hidden;
    color: ${({$broken:e})=>e?`#f87171`:`var(--text-secondary)`};
    text-align: left;
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`,bf=C.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,xf=C.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,Sf=C.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,Cf=C.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,wf=C.p`
    font-size: 13px;
    color: var(--text-muted);
`,Tf=C.p`
    max-width: 620px;
    font-family: var(--font-mono);
    font-size: 12px;
    color: #fca5a5;
    text-align: center;
    word-break: break-word;
`,Ef=50,Df=160;function Of({git:e}){let t=O(),n=(0,B.useRef)(null),r=(0,B.useRef)(null),i=(0,B.useRef)(0),a=(0,B.useRef)(!1),[o,s]=(0,B.useState)(!1),[c,l]=(0,B.useState)(null),[u,d]=(0,B.useState)([]),[f,p]=(0,B.useState)(!1),[m,h]=(0,B.useState)(!1),[g,_]=(0,B.useState)(null),v=kf(e),y=e.detached?t(`git_detached`):e.branch||t(`git`),x=(0,B.useCallback)(async(e,n,r)=>{if(!r&&a.current)return;a.current=!0;let o=++i.current;h(!0),_(null);try{let t=await lo(e,n,Ef);if(o!==i.current)return;d(e=>r?t.commits:[...e,...t.commits]),p(t.hasMore)}catch(e){o===i.current&&_(e instanceof Error?e.message:t(`git_log_failed`))}finally{o===i.current&&(a.current=!1,h(!1))}},[t]),S=()=>{let t=n.current?.getBoundingClientRect();t&&(l({right:window.innerWidth-t.right,bottom:window.innerHeight-t.top+8}),s(!0),d([]),p(!1),a.current=!1,x(e.root,0,!0))},C=(0,B.useCallback)(()=>s(!1),[]),w=(0,B.useCallback)(()=>{f&&!a.current&&x(e.root,u.length,!1)},[u.length,e.root,f,x]);(0,B.useEffect)(()=>{if(!o)return;let e=e=>{let t=e.target;t instanceof Element&&(t.closest(`[data-git-panel]`)||t.closest(`[data-git-chip]`))||C()},t=e=>{e.key===`Escape`&&C()},n=()=>C();return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`resize`,n),window.addEventListener(`blur`,n),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`resize`,n),window.removeEventListener(`blur`,n)}},[o,C]),(0,B.useEffect)(()=>{s(!1)},[e.root]),(0,B.useEffect)(()=>{let e=r.current;o&&e&&f&&!m&&e.scrollHeight<=e.clientHeight+4&&w()},[o,u.length,f,m,w]);let T=v===`pending`?[e.ahead>0?t(`git_ahead`,{count:e.ahead}):``,e.behind>0?t(`git_behind`,{count:e.behind}):``].filter(Boolean).join(` · `):t(v===`synced`?`git_synced`:`git_no_upstream`);return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(If,{$open:o,$state:v,"aria-expanded":o,"data-git-chip":!0,onClick:()=>o?C():S(),ref:n,title:[y,T,e.changed>0?b(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`):``,e.root].filter(Boolean).join(`
`),type:`button`,children:[(0,W.jsx)(Ei,{size:11}),(0,W.jsx)(Lf,{children:y}),v===`synced`&&(0,W.jsx)(zf,{$state:`synced`,title:t(`git_synced`),children:(0,W.jsx)(Mi,{size:9})}),v===`pending`&&(0,W.jsxs)(W.Fragment,{children:[e.ahead>0&&(0,W.jsxs)(zf,{$state:`pending`,children:[`↑`,e.ahead]}),e.behind>0&&(0,W.jsxs)(zf,{$state:`pending`,children:[`↓`,e.behind]})]}),v===`local`&&(0,W.jsx)(Rf,{title:t(`git_no_upstream`)}),e.changed>0&&(0,W.jsx)(Bf,{children:e.changed})]}),o&&c&&(0,bo.createPortal)((0,W.jsxs)(Vf,{$bottom:c.bottom,$right:c.right,"aria-label":t(`git`),"data-git-panel":!0,role:`dialog`,children:[(0,W.jsxs)(Hf,{children:[(0,W.jsxs)(Uf,{children:[(0,W.jsx)(Ei,{size:12}),t(`git`)]}),(0,W.jsx)(Wf,{"aria-label":t(`close`),onClick:C,title:t(`close`),type:`button`,children:(0,W.jsx)(Ni,{size:10})})]}),(0,W.jsx)(Gf,{title:e.root,children:e.root}),(0,W.jsxs)(Kf,{children:[(0,W.jsxs)(qf,{title:y,children:[(0,W.jsx)(Ei,{size:10}),y]}),e.upstream&&(0,W.jsxs)(Jf,{children:[`→ `,e.upstream]}),(0,W.jsxs)(Yf,{$state:v,children:[v===`synced`&&(0,W.jsx)(Mi,{size:9}),T]})]}),e.changed>0&&(0,W.jsxs)(Xf,{children:[(0,W.jsx)(Zf,{}),b(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`)]}),(0,W.jsxs)(Qf,{children:[t(`commits`),u.length>0&&(0,W.jsxs)($f,{children:[u.length,f?`+`:``]})]}),(0,W.jsxs)(ep,{onScroll:e=>{let t=e.currentTarget;t.scrollTop+t.clientHeight>=t.scrollHeight-Df&&w()},ref:r,children:[u.length===0&&!g&&(0,W.jsx)(up,{children:t(m?`git_loading_commits`:`no_commits_yet`)}),u.map(e=>(0,W.jsx)(jf,{commit:e},e.hash)),m&&u.length>0&&(0,W.jsx)(pp,{children:t(`git_loading_commits`)}),g&&(0,W.jsxs)(dp,{children:[(0,W.jsx)(`span`,{children:g}),(0,W.jsx)(fp,{onClick:()=>void x(e.root,u.length,u.length===0),type:`button`,children:t(`refresh`)})]})]})]}),document.body)]})}function kf(e){return e.upstream?e.ahead>0||e.behind>0?`pending`:`synced`:`local`}function Af(e){return(e.refs??``).split(`,`).map(e=>e.trim()).filter(Boolean)}function jf({commit:e}){let t=Af(e),n=t.slice(0,2);return(0,W.jsxs)(tp,{children:[(0,W.jsxs)(np,{children:[(0,W.jsx)(rp,{title:e.hash,children:e.short}),(0,W.jsx)(ip,{title:e.subject,children:e.subject})]}),(0,W.jsxs)(ap,{children:[(0,W.jsx)(`span`,{children:e.author}),(0,W.jsx)(op,{children:`·`}),(0,W.jsx)(Ka,{value:Date.parse(e.date)}),n.length>0&&(0,W.jsxs)(sp,{children:[n.map(e=>(0,W.jsx)(cp,{title:e,children:e},e)),t.length>n.length&&(0,W.jsxs)(lp,{children:[`+`,t.length-n.length]})]})]})]})}function Mf(e){return`color-mix(in srgb, ${e} 62%, var(--text-primary))`}function Nf(e,t){return`color-mix(in srgb, ${e} ${t}%, transparent)`}var Pf=`#58c982`,Ff=`#e7b341`,If=C.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: 280px;
    padding: 1px 8px;
    border: 1px solid ${({$state:e})=>e===`synced`?Nf(Pf,50):Nf(Ff,55)};
    border-radius: 999px;
    background: ${({$state:e})=>e===`synced`?Nf(Pf,10):Nf(Ff,12)};
    color: var(--text-secondary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    svg {
        flex-shrink: 0;
        color: ${({$state:e})=>Mf(e===`synced`?Pf:Ff)};
    }

    &:hover {
        border-color: ${({$state:e})=>e===`synced`?Nf(Pf,70):Nf(Ff,75)};
        color: var(--text-primary);
    }

    ${({$open:e})=>e&&`background: rgba(var(--accent-rgb), 0.16); border-color: var(--border-color-focus);`}
`,Lf=C.span`
    overflow: hidden;
    max-width: 170px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Rf=C.span`
    width: 5px;
    height: 5px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${Mf(Ff)};
`,zf=C.span`
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    color: ${({$state:e})=>Mf(e===`synced`?Pf:Ff)};
`,Bf=C.span`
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
`,Vf=C.div`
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
    ${xo}
    ${we}
`,Hf=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-shrink: 0;
    padding: 10px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,Uf=C.span`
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
`,Wf=C.button`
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
`,Gf=C.div`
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
`,Kf=C.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
    flex-shrink: 0;
    padding: 8px 12px;
    border-bottom: 1px solid var(--border-color);
`,qf=C.span`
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
`,Jf=C.span`
    overflow: hidden;
    max-width: 150px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Yf=C.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-left: auto;
    padding: 1px 8px;
    border-radius: 999px;
    border: 1px solid ${({$state:e})=>e===`synced`?Nf(Pf,50):Nf(Ff,55)};
    background: ${({$state:e})=>e===`synced`?Nf(Pf,10):Nf(Ff,12)};
    color: ${({$state:e})=>Mf(e===`synced`?Pf:Ff)};
    font-size: 9.5px;
    font-weight: 600;
    white-space: nowrap;

    svg {
        flex-shrink: 0;
    }
`,Xf=C.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    padding: 6px 12px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-size: 10px;
`,Zf=C.span`
    width: 6px;
    height: 6px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);
`,Qf=C.div`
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
`,$f=C.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--bg-rgb), 0.55);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8.5px;
    letter-spacing: 0;
`,ep=C.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 0 6px;
`,tp=C.div`
    padding: 6px 7px;
    border-radius: var(--radius-sm);

    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,np=C.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,rp=C.span`
    flex-shrink: 0;
    padding: 0 4px;
    border: 1px solid rgba(var(--accent-rgb), 0.22);
    border-radius: 3px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    line-height: 15px;
`,ip=C.span`
    overflow: hidden;
    min-width: 0;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ap=C.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 3px;
    min-width: 0;
    color: var(--text-muted);
    font-size: 9.5px;
    white-space: nowrap;
`,op=C.span`
    opacity: 0.6;
`,sp=C.span`
    display: inline-flex;
    gap: 4px;
    overflow: hidden;
    margin-left: auto;
`,cp=C.span`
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
`,lp=C.span`
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
`,up=C.p`
    margin: 0;
    padding: 22px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,dp=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 14px 12px;
    color: #f07171;
    font-size: 10.5px;
`,fp=C.button`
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
`,pp=C.div`
    padding: 9px 8px 12px;
    color: var(--text-muted);
    font-size: 9.5px;
    text-align: center;
`,mp=1500,hp=40;function gp(e){let t=Math.max(e.lastIndexOf(`\\`),e.lastIndexOf(`/`));return t<0?{name:e,parent:``}:{name:e.slice(t+1)||e,parent:e.slice(0,t)}}function _p(){let e=O(),t=(0,B.useRef)(null),[n,r]=(0,B.useState)(null),[i,a]=(0,B.useState)(!1),[o,s]=(0,B.useState)(null);(0,B.useEffect)(()=>{let e=!0,t=()=>ue().then(t=>{e&&r(t)},()=>{e&&r(null)});t();let n=window.setInterval(t,mp);return()=>{e=!1,window.clearInterval(n)}},[]);let c=n?.indexing??[],l=n?.encryption??[],u=n?.focused??[],d=n?.backlog??[],f=n?.running??[],p=n?.recent??[],m=u.length+d.length+f.length,h=c.length+l.length;(0,B.useEffect)(()=>{h===0&&a(!1)},[h]);let g=()=>{let e=t.current?.getBoundingClientRect();e&&(s({right:window.innerWidth-e.right,bottom:window.innerHeight-e.top+8}),a(!0))},_=(0,B.useCallback)(()=>a(!1),[]);return(0,B.useEffect)(()=>{if(!i)return;let e=e=>{let t=e.target;t instanceof Element&&(t.closest(`[data-background-panel]`)||t.closest(`[data-background-chip]`))||_()},t=e=>{e.key===`Escape`&&_()},n=()=>_();return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`resize`,n),window.addEventListener(`blur`,n),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`resize`,n),window.removeEventListener(`blur`,n)}},[i,_]),h===0?null:(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(xp,{$open:i,"aria-expanded":i,"data-background-chip":!0,onClick:()=>i?_():g(),ref:t,title:e(`background_tasks`),type:`button`,children:[(0,W.jsx)(Sp,{$busy:f.length>0,children:(0,W.jsx)(Ai,{size:11})}),(0,W.jsx)(Cp,{children:h>9?`9+`:h})]}),i&&o&&(0,bo.createPortal)((0,W.jsxs)(wp,{$bottom:o.bottom,$right:o.right,"aria-label":e(`background_tasks`),"data-background-panel":!0,role:`dialog`,children:[(0,W.jsxs)(Tp,{children:[(0,W.jsxs)(Ep,{children:[(0,W.jsx)(Ai,{size:12}),e(`background_tasks`)]}),(0,W.jsx)(Dp,{children:h}),(0,W.jsx)(Op,{"aria-label":e(`close`),onClick:_,title:e(`close`),type:`button`,children:(0,W.jsx)(Ni,{size:10})})]}),(0,W.jsxs)(kp,{children:[(0,W.jsx)(vp,{busy:!0,glyph:(0,W.jsx)(Pp,{}),label:e(`walking_now`),paths:f,tone:`active`}),(0,W.jsx)(vp,{glyph:(0,W.jsx)(pi,{size:11}),label:e(`this_folder_queue`),paths:u}),(0,W.jsx)(vp,{glyph:(0,W.jsx)(pi,{size:11}),label:e(`other_folders_queue`),paths:d}),(0,W.jsx)(vp,{glyph:(0,W.jsx)(Ai,{size:11}),label:e(`encryption`),paths:l}),m===0&&(0,W.jsx)(vp,{glyph:(0,W.jsx)(Di,{size:11}),label:e(`just_finished_queue`),paths:p,tone:`muted`}),m===0&&p.length===0&&(0,W.jsx)(zp,{children:e(`no_indexing_tasks_are_running`)})]})]}),document.body)]})}function vp({label:e,paths:t,glyph:n,tone:r,busy:i=!1}){return t.length===0?null:(0,W.jsxs)(Ap,{$tone:r,children:[(0,W.jsxs)(jp,{$tone:r,children:[(0,W.jsx)(Mp,{$tone:r,children:n}),e,(0,W.jsx)(Np,{$tone:r,children:t.length})]}),t.slice(0,hp).map(e=>(0,W.jsx)(yp,{busy:i,path:e},e)),t.length>hp&&(0,W.jsxs)(Rp,{children:[`+`,t.length-hp]})]})}function yp({path:e,busy:t=!1}){let{name:n,parent:r}=gp(e);return(0,W.jsxs)(Fp,{$busy:t,title:e,children:[(0,W.jsx)(Ip,{children:n}),r&&(0,W.jsx)(Lp,{children:r})]})}var bp=T`
    0%, 100% { opacity: 0.35; transform: scale(0.82); }
    50% { opacity: 1; transform: scale(1); }
`,xp=C.button`
    display: inline-flex;
    align-items: center;
    gap: 2px;
    padding: 1px 7px;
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
`,Sp=C.span`
    display: grid;
    place-items: center;
    opacity: ${({$busy:e})=>e?1:.85};

    svg {
        flex-shrink: 0;
    }
`,Cp=C.span`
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
`,wp=C.div`
    position: fixed;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
    display: flex;
    flex-direction: column;
    width: min(460px, calc(100vw - 32px));
    max-height: min(520px, calc(100vh - 96px));
    overflow: hidden;
    font-family: var(--font-sans);
    ${xo}
    ${we}
`,Tp=C.div`
    display: flex;
    align-items: center;
    gap: 9px;
    flex-shrink: 0;
    padding: 10px 12px;
    border-bottom: 1px solid var(--border-color);
    background: linear-gradient(180deg, rgba(var(--accent-rgb), 0.10), rgba(var(--accent-rgb), 0.04));
`,Ep=C.span`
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
`,Dp=C.span`
    margin-left: auto;
    padding: 0 6px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 10px;
    font-weight: 700;
    line-height: 16px;
`,Op=C.button`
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
`,kp=C.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 10px;
`,Ap=C.section`
    display: flex;
    flex-direction: column;
    gap: 1px;
    min-width: 0;
    padding: 7px 8px 8px;
    border: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.16);
    border-radius: var(--radius-sm);
    background: ${({$tone:e})=>e===`muted`?`transparent`:`rgba(var(--accent-rgb), 0.04)`};

    ${({$tone:e})=>e===`active`&&`
        border-color: rgba(var(--accent-rgb), 0.34);
        background: rgba(var(--accent-rgb), 0.07);
    `}
`,jp=C.div`
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 0 2px 5px;
    color: ${({$tone:e})=>e===`active`?`var(--accent-primary)`:`var(--text-tertiary)`};
    font-size: 9.5px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
`,Mp=C.span`
    display: grid;
    place-items: center;
    color: ${({$tone:e})=>e===`active`?`var(--accent-primary)`:`var(--text-muted)`};

    svg {
        flex-shrink: 0;
    }
`,Np=C.span`
    margin-left: auto;
    min-width: 16px;
    padding: 0 5px;
    border-radius: 999px;
    background: ${({$tone:e})=>e===`active`?`rgba(var(--accent-rgb), 0.22)`:`rgba(var(--border-rgb, 148, 163, 184), 0.16)`};
    color: ${({$tone:e})=>e===`active`?`var(--accent-primary)`:`var(--text-secondary)`};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 15px;
    text-align: center;
`,Pp=C.span`
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 8px rgba(var(--accent-rgb), 0.7);
    animation: ${bp} 1.35s ease-in-out infinite;
`,Fp=C.div`
    display: flex;
    align-items: baseline;
    gap: 7px;
    min-width: 0;
    padding: 3px 5px;
    border-radius: 5px;
    color: ${({$busy:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    font-size: 11px;

    &:hover {
        background: var(--bg-hover);
        color: var(--text-primary);
    }
`,Ip=C.span`
    flex-shrink: 0;
    max-width: 46%;
    overflow: hidden;
    font-weight: 500;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Lp=C.span`
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Rp=C.span`
    padding: 3px 5px;
    color: var(--text-tertiary);
    font-family: var(--font-mono);
    font-size: 9.5px;
`,zp=C.p`
    padding: 14px 6px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Bp={},Vp=!1,Hp=new Set;function Up(e){Bp=e;for(let e of Hp)e()}async function Wp(){let e=await Kl(),t={};for(let n of e)for(let e of n.shares)t[`${n.id}/${e.id}`]={device:n.name,share:e.name};Up(t)}function Gp(){Vp||(Vp=!0,Wp().catch(()=>void 0),E.on(e=>{e.type===`share.peers`&&Wp().catch(()=>void 0)}))}function Kp(e){return Gp(),Hp.add(e),()=>{Hp.delete(e)}}var qp=()=>Bp;function Jp(){return(0,B.useSyncExternalStore)(Kp,qp)}var Yp={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`,history:`history`},Xp=`yafm://`,Zp={overview:`home`,home:`home`,settings:`settings`,recycle:`recycle`,gallery:`gallery`,history:`history`};function Qp(e){let t=e.toLowerCase();return t.startsWith(`yafm://`)&&!t.startsWith(`yafm://share/`)}function $p(e){return`${Xp}${e===`home`?`overview`:e}`}function em(e){return Qp(e)?Zp[e.slice(7).replace(/\/+$/,``).toLowerCase()]??null:null}function tm(e){let t=e.trim();if(t.length===0)return null;if(!Qp(t))return t;let n=Zp[t.slice(7).replace(/\/+$/,``).toLowerCase()];return n?$p(n):null}function nm({location:e,size:t=13}){switch(em(e)){case`home`:return(0,W.jsx)(fi,{size:t});case`settings`:return(0,W.jsx)(Ci,{size:t});case`recycle`:return(0,W.jsx)(ji,{size:t});case`gallery`:return(0,W.jsx)(pi,{size:t});default:return y(e)?(0,W.jsx)(Hi,{size:t}):(0,W.jsx)(pi,{size:t})}}function rm(e){let t=e.replace(/[\\/]+$/,``),n=Math.max(t.lastIndexOf(`\\`),t.lastIndexOf(`/`));return n>=0?t.slice(n+1):t}function im(){let e=O(),t=Jp();return n=>{let r=em(n);return r?e(Yp[r]):Bl(n,t)??rm(n)}}var am=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBwUBAQEBAQEAAAAAAAAAAAAAAAEAAgMEEAEBAQEBAAAAAAAAAAAAAAAAERIBAhEBAQEBAQAAAAAAAAAAAAAAABEBEgL/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwDxxAmHhQpIJITECETAAiMajJRgw0UFLBNBhZpRNDQikijSDCKzgxpBiFZzqjSDCKygxpBiVZRRrFCqygRrFEayyEaxQqsYEbQsLVZQI2hYDWcUaQsTWaRGgQEqFRNAAoEqFAgkgUkkSChc2QFCoAEYMLNCDDc4MLNKMPDZI3SQY05w0LNZw3PJ4bnlM1nk2WmTZLNZQctsjlM1lkctcjlDpllZbZHKFYZHLbKiVY5WW2VkqschlvAiNYZCOiFyl0wyEb5DLTWawhY6Ml75TVYd4WN8liarCBG0L3garKBGkCJus4DSFiawiMoCQDRBoqGAEhNBjLFLBhoaJndJDQ8NzyWaSG55PzybnlM7pIaNMmymKzybnlrzybJZ3WfPJueWnPIxMVnk0aQYhus4aNIomaTI5PBiFJFDxRKkijSKIVnFGkUKrOKNIojWWQy2gRGschltAiNY5LlvAharn75LHRCxNZrn7wuXRC98lrPTm7wsdHfJe+U3mufvAjbvkIm6wgRtC94m6ygNIEDVZwIeBAaaGh4fnGHGs4bLTJueUzus8n55ac8mymN1nzyfnk/OGhZ3Sc8mjSGgZ3WcNzh4MLFLBhkgEGIUAFVUhCWqpGRaFKh0SjUoZEo1IyLVUTIKqkICkggQyRZwI1CIse8LG3eBFWqwyXvl0QsLVc/fJO+XT3yTvlN5rn75LHR3hcpuueFjfvkvfKarDvCxvCwN5rXJ8tOeTZc3nrPnk3PLTnDQs0mTQ0NEzSwYaCmSwySCSKUZEqpUNVSUvelRpQrPQaMXLWhWWg0oY10tMdBoxRvpaYaWlDy30tMNLSi5b6GsNDpRct6qw0PPQXLejWGjaQjajWOjaSjREo0A4BRBCBDJFnAjQIqc1lC5bQIms1z98ly6IWKt5rn75Ll0d4XIrWa2gw0FlwpYIiQCSqgEAoUwmoUnel70qH0Gmfel71qGNNF0z0XRh5a6L30y0Xvow8ttF0y0XTUMbaDTHS0oeWug0y0FMPLbS0x0qoY20tMNLSgjfRtOfQ6EUb6HTDS0ouXRo3PTm0bnoQcunRuenNo2hBy6NG059G0II6NGrn0aiCN6NY6NpkRoiU1CgqAIIFhwCJ3gRoCaooKqYwIUtLWooelpKHemGG70tJ3pa1DGmid6TvSUwxp30XTOlrUajTvovekpe9Mah6FZ0KYYehSUKTD0KShTDGlLSVBQ9VZ1VGNKqzqqUaUayqqUa0ayqoUbaNphRoXLfno2nPRoZjp0bnpzaNpDl089G05tG56Zg5dXPRuenLz0fnpkcunRq5+ejaEZjoo1hz0bnWRG1FlTVkQ6LRBhKWkpa7ZijSlpO9LWoYbvS96Wl71rMMNS0tLTGoaloUtMMHvS1FMMGhQAtQQRSlUgTS6CSQJIIEkikCSFAgoKBIwRpUFD0azGoRpRrKjQo2puemFGgR0c9G56c/OmoHLo56Pz05tG56ZjPLp56Pz05uejc9MwcunRtObno+hBy6OehrDno2mYzCUKWlr0Qw1LQBqGCAATEAgSHQSJgAKiRUKSKoaJEgQ8SVJAh4okzR4oCQDxRIgHgREoGiiJQMgioUCCSSQggRo0qCPRrMyEaUedZUaFG3On056asxmN9H56c9NoCOjno2nPz0NA5aoE9DIIUjAQgUCGJIAhkUWKGSRIoeIAkA8USIEaBEiRQ8CIkih4okzgRpAiNJAjSBEqzih4ojWcCNIEBZxQ8CAkA8BEoHgQEqGKBAhAEUCCNRpUEejSJCNaNZCFHckndySQlAkkkkkAQpAEKSBCkgQpAAMkioUiAGSBUYESwIdJEgQ6BZRRpAiLOBGkCAs4EaBAWcUaQIDWcCNIERZo8CAkiPABKjRQIooQgQgi+ikndwSQJCCRSSBIUCQggqFSgoFUIKCqpCgqSESpIUkkkkggSCSEAUBgSCBDIGlhY0AEkCNEDWUCNIERpIEPFBSzgRpFAWcCNIESpIoeKAs0eBEXYgoV3chRaFShwpaFKhlSVVKHqpKFSh6FLVUoaqkqqUPVSKoQ9Gs6NSh6qSqpRpVWdGpQ4s6qBGiJRoUMi0aAKBJGQIJJCCEQgCgFBFihkiSKHAEkCNEkzgRpFAWcUPFERoVFegDQQdSGhQRSqoJIaFBJDUCSVVBJDVQSA1UEENGlFIUkgNQCEI0qSNRpRCMNBBDRKI0CkABkkEKBBCkkgFIHEAgikkCkkU//2Q==`,om=`/assets/bloom-BpfZWiaG.mp4`,sm=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBQcBAQEBAQEAAAAAAAAAAAAAAAABAgMEEAEBAQEBAQAAAAAAAAAAAAAAEQESAkERAQEBAQAAAAAAAAAAAAAAAAARAUH/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwD4lUhdHABSWIkk1ESQtZiJCmsxAEYMaiAoaGjUQhoaGjUQkGHg8tRGcGNOR5WIzijXkeViVjBjXkeVhWMGNeVCFYxRryuVisYo15DcIrFRrCxFJAjSFgpEeFiRQA0SRSoQZjSSSaqAUy0GCkipAkVkhTjGEkLUQBEY1EBQ0GNRCw0NDRrMZJDQ+YbPLUQkND55Ny1mMs+TctOT8tRGXI8teTcrEY8m5a8jyqMeR5bcjyQY8rltyPKjDlct+VysGHIcujkOQc/Icujku+RXPyEdHIckVzwsdELyiueBG+4XfJGmMCNYG4kXGUA8CMxrCAeBGdxoqFMxQAQZaBDFEVmIwY5xzCDmGhsxqISGzDQ2Y3mMlhobk/K5iEhs8tOT55bzEZZ5Pnlrnk3Kxlnyblpnk3Koz5Ny0hooz5HMaQYqE5XLSCozgw6EJFDpSEih0BIuTqCs+Q5ahFVlyHLaBAYcl5dELuCufkm+XTyXfKDm5LuOnfJN8jTm5LHRyTfKNMIEbb5LuMxWMBruBGdxqskcIzuNYRGgMbjSg5h4bPKRyJD55Pnk+eWoyzzybPLXPJs8tZiM88nzy0zybPK5iEzybPLTPJs8qhM8m5PBioXkYYWgoiiIkCqgotVUMiVVQ6J0qBxrOqg0qZ0aB0WqimBUQUCCgLCxoERWW4TlvAgrn3yTfLphd8iuXcLy6d8l3yzxXNvkkdO4TlNaxz8ljeF3yyrCBG24WM61jXk3LXkc8o5M88n5aZ5NGkJnk2eWmeTRQmYbMNBVCwRSokFDdUMiUvSjSlrPou+lRrQ6ZdF6UbdB0x6DoG/QdMOl0o26XTDoegjboenP0PQRv0PTn6HoI6Oh6c/RugdFGufo3QN6NYZ6P0K1FlRrKtEWjRVAhgQJCb5bQEVhvkvLeByiubfJN8unkm+UXHPvkm46eS8o1jaGhoaI5kh4hVAFBVBAtLWoh6FZ7pd9LBpvom+ib6JvpRr0TfTPfROlRrvovTLfRd9BG3RemNDpVjXpdMaFCNug6ZdBQjbpdMaqLG3S6Y1UI36XTCjTdI6Oh6c/Q9FHR0bPTn6HPQR056P05c9Gz0EdWejZ6c2ejdIOrNGufPRs9IropmGejVBqiUzKiEQopYEOCDLfJeW8LEaFAFajmYN0tJvpqDSk30TfRN9LBp0TpnvovSxGm+idM90taGm+ib6Z0tFadFrOhQh99FpKqENQpKqLD0KRVCGoUtVCGqpFRYeqkqCNKqRUI0qrOjUI16GsaNKRt0bPTCjmhHRno2enPTUI6c9Hz05c9Gz0hHXno+enJno+ekHX0bPTlz0fPSDppq5s9Hz0it6LGm6QaIlGsqy30XpnQ6d4wfou6z6LurA++ib6JS7qhqXdLS1SGpaBRYNLUAQaWoBYgSCAkkAQgKgEEEkkEgQCgQCgSVYKoJCGo0iKRpRrOjSkbUc1jRqUjo6HPTCmpUjoz0fPTmz0bPSEdWej56cuejZ6Qjrz0bPTlz0bPSDqz0frHLno3SDKl3S7pXpSGpaBVINBAqwAEAiAUBQMoBQh4oikgQ8UBnFGkCAQGkLEQoHigpIB0BEYGQqMEAEMBFSSZEkkVJIBVBIGo0glGlHNZUag3o1jRzSkdGejZ6c9NUHTno3Tm6NRIZJPUAhBQAMghUeKCwiPFBISKNIECEih4ogSBGkUUZxQ8UBnFGkCAzijSBEGcCNYEBlAjWBEGcCNIEQZwI0gIEA8CMhEeBEUqFMgJJFSSQSSSrBGlQQ9GkFKRpRrOqg7YMMnsIWKHQQkGGQQsUMoEKJgCAhSgBDIQsUMgLFDIQkUMhSRQ4QQkCNIEQZwI1gQGUUaQIgzgRpAjIygRrAiDKKNIEZGcBpAiKzUOEQJAaQIypEYIighSKApIJJIPURge0gJIEklEgVAUACGRaqqGRaqBgCoQUCAUCAUCQSSQSSAAhkhCwIcEISBDxIsZwsawIiM4EaQIis4EaQIyM4WNYEQZwI1gRlWcBpAiKQI0iiDOI8UFegiqvYCi0KIZUtCqHoUlCiHqZ1UQ9VZ1URpVWdGgeqkoUGlVZ1UGlGs6qDSolVBoqSqoNESqoHRaqimRaKApJAEKRSxQUgSKHSDOBGkCMqzijSBEGcCNIoKzgRpFEGcCNIog0oVaHx60GhSoBoUErKqoAA0KgEGqglBqoJEGqggFVAA0aUQGqgIDVQTIZUEBqOFNgoiAsqKAUBQCioQFFSSQQCCKkkgEUFIpYoKAIEMCD//2Q==`,cm=`/assets/drift-BRBSQL2_.mp4`,lm=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFoAAAMBAQEAAAAAAAAAAAAAAAEAAgMEBwEBAQEBAQAAAAAAAAAAAAAAAAECAwQQAQEBAQEAAAAAAAAAAAAAAAARARICEQEBAQEAAAAAAAAAAAAAAAAAEQES/8AAEQgA2AGAAwEiAAIRAAMRAP/aAAwDAQACEQMRAD8A8aAl5HpJJVCSRkklQkjFQCIiAVQxQCMGIJGKgwRMMXDFqoFcCFElcMKIK4YogrhgICNIYKzgNIEVUFUKCSJFAiRQIgikkikQKKJARoklBmSWXMkiqAJEQCJVCVQwAGKgwImDFQYURFRcGBEQYuDEqxnBjWGFOWcPLWGFWM4Y0hi0jOBGsMSkZcmNoEWkZQI1hi05YwxrA5KRlAjWBFpGUCNIECMy0gQqsyqGCpIlFAkigJKKSSKgiKOaREYIkYqDAiYMVmKhSIioqKgREVFxWeUqxnFZi4qJSIgxcHMKsRBi4MKvKIMXDCrEQxYxKsRDFwwpEQxcMCIgRpDFpyyh5awIU5ZQI1gRacsoEbQItTlhuBG24EKkYwI2iItIyhjSJi0jOA0gQqxANIkEgoEUCJBIqgxliJioqKgREGNIMFiIrlcVmJSIzFRcVEa5ZxUXBiVYmDFCLEwqIsASQhJIEkikkiEQIowwKNAww0RQgRRBEMWARnAjSFanLKJjWBFqcsYEbRMWnLGBG0TCpGMCNYEEjKBGkCKM4DSBBRiovkYxUiMxUXmKhV5RFRcGIsTBi4KLEwYJFhJIEkFgJTQqxFGooUiVdNZ01YlaUKzppErSmsqasK1o1lTSFa01nTUi1rRrKjSLWtLOjUjVWKKNRVEKIpCDRRYjcCNElIzgRpAi1OWUTG0CFTlhExvExacsYEbRO4tSNIMXBjCxMGKgwaiRgwgAgRBAKFVBCp3QqxKtNRU1qMbq6FRU1YzWlCs+grUStKFZ00iVdNZ0KsStKazppCtKNZU0hW1HpjRpFrWjWNNSLW9VWHQ9JFreqrDpVZjea2o1jVVI1mtc1TLpVZjeasUUUaqgIoBAigSrEQI0gQpGXIRrAi1IoSQICFWIQChViCmhU7rUZ3VVNTQrWYxujuhUboVrMZqqmpoVYzRoVNTutRldCpBYiqFTSRBpqSQVTUEgumoIq6NZiIujWdGkWtKqsqakVtRrHNVUjWa26VWFVWY1mt6qsKrpncazW+aqsM1WazG81tmqrHNVWY3mtSijWY1mrIGs60SJRYmgAV1jnVVNTQ3WoxR3U7oVNazGd0aFTU1rMY3VVNCg1ENTukFjJApaINSICQgIKkICAEBASEkgSBASBASBQUakoLGoEVdVWVGo01qqxo5rMVtV5rDNVWdxqt80axzVVncbzW+aqsM1VZjea3qqwqs9M7jVbUWVVWY3mooVNCu8cRoUAajJAKGtIUiCpAJKpAASqRIKhCJBRUiQWAkSCiETDFQwSIhUARJVACJKiJEkSEAiCEJJCCaBQVRqSiqqqgorWjWY1mK1qqxqs1I1W1VWNGsxvNb5qqwzVZrMaqgEHaJCBKkSRBSARhVIkqCBABRCJKgUiSoiRJUQiIYqESIhiwUiIVhBIiBGkCIkRCuAEQVGBEFUCCRMKgQiSoiQCIIsJJQEQKKoagQXRqBZaaVVZDUV0kQdHWEkqQCJCASQiSoFIBJEJJEAiQAiAhJIARIAAkSBCJFiQiwgkTAiyJEQIuEIzCNIYiRmDSJgRJijAiQVChAJIkJJRSICgRAUV2AS29BJAQkKCoopIggFKpRACIJCmhRIUgJSRFECAkCFEgQEgRRAigBEAJIoJhgkIkIshEQI0AIiBFwxEiIDSGBGZi4YEQVwEIkqhiEdFCppdHSjQCmiUTU0FSqCppEqqaimiVVNTQqpV01FCiVdNRTQq6amhQrShU0iVdNRRFqqKKahV0UUi1ZSNQokKRaIgUUSBRRJIEkooQSSgQwSlEwxRCJhURYkxRCJpoF0ZIEqyaFICGhSVQCSIQJEJpBQaaBEEkBBICgRAgJARaNGpEXBopUijSAookBRRopFFwSSNEQFFwiA4ypIkAMEigRKKBEg/9k=`,um=`/assets/ember-CtSz0YxR.mp4`,dm=[{name:`blue`,accent:`#3b82f6`,secondary:`#6366f1`},{name:`indigo`,accent:`#6366f1`,secondary:`#8b5cf6`},{name:`violet`,accent:`#8b5cf6`,secondary:`#d946ef`},{name:`teal`,accent:`#14b8a6`,secondary:`#0ea5e9`},{name:`green`,accent:`#22c55e`,secondary:`#14b8a6`},{name:`amber`,accent:`#f59e0b`,secondary:`#f97316`},{name:`rose`,accent:`#f43f5e`,secondary:`#ec4899`},{name:`slate`,accent:`#64748b`,secondary:`#94a3b8`}],fm=[{id:`aurora`,name:`aurora`},{id:`dunes`,name:`dunes`},{id:`tide`,name:`tide`}],pm=[{id:`builtin:video:drift`,name:`drift`,url:cm,poster:sm},{id:`builtin:video:ember`,name:`ember`,url:um,poster:lm},{id:`builtin:video:bloom`,name:`bloom`,url:om,poster:am}],mm=fm.map(e=>({...e,variants:dm.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:bm(xm(e.id,t,!1)),lightUrl:bm(xm(e.id,t,!0))}))})),hm=[{id:`ridgeline`,name:`ridgeline`},{id:`skyline`,name:`skyline`},{id:`orbit`,name:`orbit`}].flatMap(e=>dm.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:bm(Sm(e.id,t,!1)),lightUrl:bm(Sm(e.id,t,!0))}))),gm=new Map([...mm.flatMap(e=>e.variants),...hm].map(e=>[e.id,e])),_m=new Map(pm.map(e=>[e.id,e]));function vm(e,t=`dark`){if(_m.has(e))return _m.get(e).url;let n=gm.get(e)??gm.get(`builtin:${e.split(`:`)[1]??``}:indigo`);return n?t===`light`?n.lightUrl:n.url:null}function ym(e){return _m.has(e)}function bm(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}function xm(e,t,n){return e===`dunes`?Om(t,n):e===`tide`?km(t,n):Dm(t,n)}function Sm(e,t,n){return e===`skyline`?wm(t,n):e===`orbit`?Tm(t,n):Cm(t,n)}function Cm({accent:e,secondary:t},n){let r=$(t,n?`#e8eefc`:`#05070f`,n?.9:.86),i=$(e,n?`#f6f8ff`:`#0b1020`,n?.84:.72),a=$(t,n?`#dbe3f0`:`#0a0f1d`,n?.55:.66),o=$(e,n?`#c3cfdf`:`#060a14`,n?.6:.74),s=n?`#e9eefb`:`#05070d`,c=$(e,n?`#a9b8cc`:`#03050a`,n?.62:.9);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function wm({accent:e,secondary:t},n){let r=$(t,n?`#e9eefc`:`#07040d`,n?.9:.84),i=$(e,n?`#f4f6ff`:`#100716`,n?.82:.7),a=$(e,n?`#b7c4d6`:`#08050e`,n?.7:.82),o=$(t,n?`#c9d3e2`:`#0b0613`,n?.66:.78),s=[[60,560,110],[190,470,90],[300,620,130],[450,390,100],[570,510,120],[710,330,110],[840,580,150],[1010,450,90],[1120,360,120],[1260,540,110],[1390,420,100],[1510,590,150],[1680,460,120],[1820,520,100]].map(([t,n,r],i)=>`<rect x="${t}" y="${n}" width="${r}" height="${1080-n}" fill="${i%2?a:o}" opacity="0.92"/>`+Array.from({length:5},(a,o)=>`<rect x="${t+14}" y="${n+24+o*34}" width="${Math.max(8,r-28)}" height="9" fill="${e}" opacity="${.16+i%3*.05}"/>`).join(``)).join(``);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function Tm({accent:e,secondary:t},n){let r=$(e,n?`#eef3ff`:`#03050d`,n?.88:.9),i=$(t,n?`#f8faff`:`#05030c`,n?.9:.94),a=$(t,e,.35),o=Array.from({length:90},(e,t)=>`<circle cx="${(t*197+83)%1920}" cy="${(t*311+149)%1080}" r="${t%9==0?2.4:1.2}" fill="${n?`#64748b`:`#ffffff`}" opacity="${.18+t%5*.08}"/>`).join(``);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function Em(e){let t=e.replace(`#`,``),n=t.length===3?t.split(``).map(e=>e+e).join(``):t;return[Number.parseInt(n.slice(0,2),16),Number.parseInt(n.slice(2,4),16),Number.parseInt(n.slice(4,6),16)]}function $(e,t,n){let[r,i,a]=Em(e),[o,s,c]=Em(t),l=(e,t)=>Math.round(e+(t-e)*n);return`#${[l(r,o),l(i,s),l(a,c)].map(e=>e.toString(16).padStart(2,`0`)).join(``)}`}function Dm({accent:e,secondary:t},n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}function Om({accent:e,secondary:t},n){let r=$(t,n?`#fff4e2`:`#120a05`,n?.9:.84),i=$(t,n?`#fff8ee`:`#1c0f07`,n?.82:.7),a=$(e,t,.25),o=$(e,n?`#e2cdae`:`#160b04`,n?.5:.55),s=$(e,n?`#ecdcc2`:`#1a0d05`,n?.6:.7),c=$(e,n?`#d9c1a2`:`#0b0603`,n?.7:.82);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}function km({accent:e,secondary:t},n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}var Am=/\.(mp4|webm|mov|m4v|ogv|mkv|avi|wmv)$/i;function jm(e){return Am.test(e)}function Mm({settings:e,theme:t}){let n=e?.backgroundSource??null,r=n?.startsWith(`url:`)?n.slice(4):c(n)?n:null,i=n?.startsWith(`file:`)?n.slice(5):null,a=Ne(i),o=n?.startsWith(`builtin:`)?vm(n,t):r??a,s=r===null?i===null?n!==null&&ym(n):jm(i):jm(r.split(/[?#]/)[0]);if(!n||!o)return null;let l=`blur(${e?.backgroundBlur??He().backgroundBlur}px) saturate(${e?.backgroundSaturation??He().backgroundSaturation}%) brightness(${e?.backgroundBrightness??He().backgroundBrightness}%)`;return(0,W.jsxs)(Nm,{"aria-hidden":!0,children:[s?(0,W.jsx)(Fm,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:o,style:{filter:l}}):(0,W.jsx)(Pm,{src:o,style:{filter:l}}),(0,W.jsx)(Im,{})]})}var Nm=C.div`
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
`,Pm=C.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,Fm=C.video`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,Im=C.div`
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(var(--bg-rgb), 0.28), rgba(var(--bg-rgb), 0.5)),
    radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.08), transparent 60%);

    /* The light artwork is drawn pale already, so it only keeps a faint accent glow. */
    html[data-theme="light"] & {
        background: radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.06), transparent 60%);
    }
`;function Lm({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=O(),s=(0,B.useRef)(null),[c,l]=(0,B.useState)(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return(0,B.useEffect)(()=>{s.current?.focus();let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200),r=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),i()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,r,!0),()=>{window.clearInterval(t),window.removeEventListener(`keydown`,r,!0)}},[n,i]),(0,bo.createPortal)((0,W.jsx)(Vm,{onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,W.jsxs)(Hm,{role:`alertdialog`,"aria-modal":`true`,children:[(0,W.jsx)(Um,{children:o(`protected_folder`)}),(0,W.jsx)(Wm,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),(0,W.jsx)(Gm,{children:t.map(e=>(0,W.jsxs)(Km,{children:[(0,W.jsx)(qm,{children:e.path}),(0,W.jsx)(Jm,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),(0,W.jsx)(Ym,{children:Rm(o,u,r??!1)}),(0,W.jsx)(Xm,{children:zm(o,u)}),(0,W.jsx)(Zm,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),(0,W.jsxs)(Qm,{children:[(0,W.jsx)($m,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),(0,W.jsx)(eh,{disabled:c>0,onClick:a,type:`button`,children:c>0?Bm(o,u,c):Bm(o,u,0)})]})]})}),document.body)}function Rm(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function zm(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function Bm(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var Vm=C.div`
    position: fixed;
    inset: 0;
    z-index: 3500;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.76);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    ${ze}
`,Hm=C.div`
    width: min(560px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${Be}
`,Um=C.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,Wm=C.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Gm=C.div`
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
`,Km=C.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,qm=C.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,Jm=C.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,Ym=C.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,Xm=C.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,Zm=C.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,Qm=C.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,$m=C.button`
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
`,eh=C.button`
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
`;function th({title:e,initial:t,confirmLabel:n,colors:r,initialColor:i,onCancel:a,onConfirm:o}){let s=O(),[c,l]=(0,B.useState)(t),[u,d]=(0,B.useState)(i??r?.[0]?.value),f=(0,B.useRef)(null);(0,B.useEffect)(()=>{f.current?.focus(),f.current?.select()},[]),(0,B.useEffect)(()=>{let e=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),a())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[a]);let p=()=>{let e=c.trim();e.length>0&&o(e,u)};return(0,bo.createPortal)((0,W.jsx)(nh,{onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,W.jsxs)(rh,{"aria-modal":`true`,role:`dialog`,children:[(0,W.jsx)(ih,{children:e}),(0,W.jsx)(ah,{"aria-label":e,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),p())},ref:f,value:c}),r&&r.length>0&&(0,W.jsx)(oh,{children:r.map(e=>(0,W.jsx)(sh,{"aria-label":e.label,"aria-pressed":e.value===u,$active:e.value===u,$color:e.value,onClick:()=>d(e.value),title:e.label,type:`button`},e.value))}),(0,W.jsxs)(ch,{children:[(0,W.jsx)(lh,{onClick:a,type:`button`,children:s(`cancel`)}),(0,W.jsx)(uh,{disabled:c.trim().length===0,onClick:p,type:`button`,children:n})]})]})}),document.body)}var nh=C.div`
    position: fixed;
    inset: 0;
    z-index: 3000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
    ${ze}
`,rh=C.div`
    width: min(440px, 100%);
    padding: 20px 22px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-elevated);
    box-shadow: var(--shadow-dialog);
    ${Be}
`,ih=C.h3`
    margin-bottom: 14px;
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
`,ah=C.input`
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
`,oh=C.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
`,sh=C.button`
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
`,ch=C.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 18px;
`,lh=C.button`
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
`,uh=C(lh)`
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
`;function dh(){let e=O(),[t,n]=(0,B.useState)(null),r=(0,B.useRef)(null),i=(0,B.useRef)(null);(0,B.useEffect)(()=>(Ye(e=>new Promise(t=>{r.current=t,n(e)})),()=>Ye(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return(0,B.useEffect)(()=>{if(t===null)return;i.current?.focus();let e=e=>{(e.key===`Escape`||e.key===`Enter`)&&(e.preventDefault(),e.stopPropagation(),a())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[t]),t===null?null:(0,bo.createPortal)((0,W.jsx)(fh,{onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,W.jsxs)(ph,{role:`alertdialog`,"aria-modal":`true`,children:[(0,W.jsx)(mh,{children:e(`notice`)}),(0,W.jsx)(hh,{children:t}),(0,W.jsx)(gh,{children:(0,W.jsx)(_h,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var fh=C.div`
    position: fixed;
    inset: 0;
    z-index: 3000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
    ${ze}
`,ph=C.div`
    width: min(440px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${Be}
`,mh=C.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,hh=C.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`,gh=C.div`
    display: flex;
    justify-content: flex-end;
`,_h=C.button`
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
`;function vh({value:e,onPick:t,onClose:n,allowDefault:r=!0}){let i=O(),a=(0,B.useRef)(null),o=(0,B.useRef)(null),[s,c]=(0,B.useState)(null);return(0,B.useLayoutEffect)(()=>{let e=a.current?.parentElement;if(!e)return;let t=e.getBoundingClientRect();c({top:t.bottom+6,left:t.left})},[]),(0,B.useLayoutEffect)(()=>{if(!s||!o.current)return;let e=o.current.getBoundingClientRect(),t=e.bottom>window.innerHeight-8?Math.max(8,s.top-e.height-12):s.top,n=e.right>window.innerWidth-8?Math.max(8,window.innerWidth-e.width-8):s.left;(t!==s.top||n!==s.left)&&c({top:t,left:n})},[s]),(0,B.useEffect)(()=>{if(!n)return;let e=e=>{e.target?.closest(`[data-icon-menu]`)||n()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,n),window.addEventListener(`resize`,n),document.addEventListener(`scroll`,n,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,n),window.removeEventListener(`resize`,n),document.removeEventListener(`scroll`,n,!0)}},[n]),(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`span`,{ref:a,style:{display:`none`}}),s&&(0,bo.createPortal)((0,W.jsxs)(yh,{"data-icon-menu":`true`,onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),ref:o,style:{position:`fixed`,top:s.top,left:s.left},children:[Object.keys(ic).map(n=>(0,W.jsx)(bh,{$active:e===n,onClick:()=>t(n),title:n,type:`button`,children:ic[n](16)},n)),(0,W.jsx)(bh,{onClick:async()=>{let e=await so([`.png`,`.ico`,`.svg`,`.jpg`,`.jpeg`,`.webp`]);e&&t(`file:${e}`)},title:i(`choose_an_image`),type:`button`,children:(0,W.jsx)(yi,{size:13})}),r&&(0,W.jsx)(bh,{$active:!e,onClick:()=>t(null),title:i(`default`),type:`button`,children:(0,W.jsx)(Ni,{size:12})})]}),document.body)]})}var yh=C.div`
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
    ${Ue}
    transform-origin: top left;
`,bh=C.button`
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
`,xh=[{bit:256,group:`owner`,action:`read`},{bit:128,group:`owner`,action:`write`},{bit:64,group:`owner`,action:`execute`},{bit:32,group:`group`,action:`read`},{bit:16,group:`group`,action:`write`},{bit:8,group:`group`,action:`execute`},{bit:4,group:`other`,action:`read`},{bit:2,group:`other`,action:`write`},{bit:1,group:`other`,action:`execute`}];function Sh({request:e}){let t=O(),n=(0,B.useRef)(null),r=e.items.length===1,i=e.canUseSystemSheet,[a,o]=(0,B.useState)(`general`),[s,c]=(0,B.useState)(e.items[0]),[l,u]=(0,B.useState)(s.name),[d,f]=(0,B.useState)(Nh(s,`ReadOnly`)),[p,m]=(0,B.useState)(Nh(s,`Hidden`)),[g,_]=(0,B.useState)(Nh(s,`Archive`)),[y,b]=(0,B.useState)(s.unixModeValue??0),[x,S]=(0,B.useState)(!1),[C,w]=(0,B.useState)(null),[T,E]=(0,B.useState)(null),[D,k]=(0,B.useState)(!1),ee=(0,B.useRef)(!1),[te,ne]=(0,B.useState)(null),[re,ie]=(0,B.useState)(0),[ae,oe]=(0,B.useState)(``),[A,se]=(0,B.useState)([]),[j,ce]=(0,B.useState)({}),[le,ue]=(0,B.useState)(!1),[de,fe]=(0,B.useState)(!1),[pe,me]=(0,B.useState)(!1),he=(0,B.useRef)(!1),ge=r&&!s.error,_e=r&&!s.directory&&!s.error,ve=ge&&l.trim()!==s.name,ye=ge&&i&&(d!==Nh(s,`ReadOnly`)||p!==Nh(s,`Hidden`)||!s.directory&&g!==Nh(s,`Archive`)),M=ge&&!i&&y!==(s.unixModeValue??0),be=ge&&!i&&(M||le&&s.directory),N=te!==null&&!Oh(A,te.tags),xe=te!==null&&re!==te.rating,Se=te!==null&&ae!==(te.comment??``),Ce=te!==null&&!kh(j,te.colors),we=N||xe||Se||Ce,Te=ve||ye||be||we,Ee=e=>{c(e),u(e.name),f(Nh(e,`ReadOnly`)),m(Nh(e,`Hidden`)),_(Nh(e,`Archive`)),b(e.unixModeValue??0)},De=async()=>{if(!Te||x)return!0;S(!0),w(null);try{let e=s.path;if(ve){let n=await Pt(e,l.trim());if(!n.ok)return w(n.error??t(`could_not_rename_the_entry`)),!1;e=n.path??e}if(ye||be){let n=await nt({path:e,readOnly:i?d:void 0,hidden:i?p:void 0,archive:i&&!s.directory?g:void 0,unixMode:i?void 0:y,recursive:!i&&s.directory?le:void 0});if(!n.ok)return w(n.error??t(`could_not_change_the_properties`)),!1;n.info&&(Ee(n.info),e=n.info.path)}if(we){if(!await ot({path:e,tags:N?A:void 0,rating:xe?re:void 0,comment:Se?ae:void 0,colors:Ce?j:void 0}))return w(t(`could_not_change_the_properties`)),!1;ne({tags:[...A],rating:re,comment:ae.length>0?ae:null,editable:!0,allTags:(te?.allTags??[]).map(e=>({...e,color:j[e.name]??e.color})),colors:{...j}})}if(ve&&!ye&&!M){let t=await dt(e);t&&Ee(t)}return!0}finally{S(!1)}},P=()=>St(),Oe=async()=>{await De()&&P()};(0,B.useEffect)(()=>{a===`hashes`&&!ee.current&&_e&&(ee.current=!0,k(!0),lt(s.path).then(e=>E(e),()=>E({items:[]})).finally(()=>k(!1)))},[a,_e,s.path]),(0,B.useEffect)(()=>{a===`details`&&!he.current&&r&&(he.current=!0,ct(s.path).then(e=>{e&&(ne(e),ie(e.rating),oe(e.comment??``),se(e.tags),ce(e.colors))},()=>void 0))},[a,r,s.path]);let ke=async()=>{let e=await dt(s.path);e&&Ee(e)},Ae=async e=>{if(me(!1),!ge)return;let n=s.path.replace(/[\\/][^\\/]+$/,``),r=v(s.path),i=e===null?null:e.startsWith(`file:`)?e:`icon:${e}`;await We(n,r,i)?(c(e=>({...e,iconSource:i})),Re()):w(t(`could_not_change_the_properties`))};return(0,B.useEffect)(()=>{n.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),St()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[]),(0,bo.createPortal)((0,W.jsx)(Fh,{onPointerDown:e=>{e.target===e.currentTarget&&P()},children:(0,W.jsxs)(Ih,{role:`dialog`,"aria-modal":`true`,"aria-label":t(`properties`),children:[(0,W.jsx)(Lh,{children:r?(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(zh,{disabled:!ge,onClick:()=>me(e=>!e),title:ge?t(`change_icon`):void 0,type:`button`,children:(0,W.jsx)(Mh,{info:s})}),pe&&(0,W.jsx)(vh,{allowDefault:!0,onClose:()=>me(!1),onPick:e=>void Ae(e),value:s.iconSource?.startsWith(`icon:`)?s.iconSource.slice(5):void 0}),(0,W.jsxs)(Bh,{children:[(0,W.jsx)(Hh,{"aria-label":t(`name`),disabled:!ge,onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Enter`&&Oe()},spellCheck:!1,value:l}),(0,W.jsx)(Uh,{children:za(s.name,s.directory,s.linkTarget,t)})]})]}):(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(zh,{children:(0,W.jsx)(pi,{size:30})}),(0,W.jsxs)(Bh,{children:[(0,W.jsx)(Vh,{children:t(`count_items`,{count:e.items.length})}),(0,W.jsx)(Uh,{children:t(`selection`)})]})]})}),(0,W.jsx)(Wh,{}),r&&(0,W.jsxs)(Gh,{role:`tablist`,children:[(0,W.jsx)(Kh,{$active:a===`general`,onClick:()=>o(`general`),role:`tab`,type:`button`,children:t(`general`)}),(0,W.jsx)(Kh,{$active:a===`details`,onClick:()=>o(`details`),role:`tab`,type:`button`,children:t(`details`)}),_e&&(0,W.jsx)(Kh,{$active:a===`hashes`,onClick:()=>o(`hashes`),role:`tab`,type:`button`,children:t(`hashes`)}),!i&&(0,W.jsx)(Kh,{$active:a===`permissions`,onClick:()=>o(`permissions`),role:`tab`,type:`button`,children:t(`permissions`)})]}),(0,W.jsxs)(qh,{children:[r?s.error?(0,W.jsx)(Bg,{children:s.error}):a===`general`?(0,W.jsx)(Ch,{info:s,readOnly:d,hidden:p,archive:g,windows:i,editable:ge,onRefresh:()=>void ke(),onReadOnly:f,onHidden:m,onArchive:_}):a===`details`?(0,W.jsx)(wh,{info:s,editable:ge&&te!==null,allTags:te?.allTags??[],tags:A,colors:j,rating:re,comment:ae,onTags:se,onColors:ce,onRating:ie,onComment:oe}):a===`hashes`?(0,W.jsx)(Th,{hashes:T,hashing:D}):(0,W.jsx)(Eh,{info:s,mode:y,recursive:le,advanced:de,onAdvanced:fe,onRecursive:ue,onChange:b}):(0,W.jsx)(Ig,{children:e.items.map(e=>(0,W.jsxs)(Lg,{children:[(0,W.jsx)(Rg,{title:e.path,children:e.name}),(0,W.jsx)(zg,{children:e.error?e.error:e.directory?t(`folder`):h(e.size)})]},e.path))}),C&&(0,W.jsx)(Bg,{children:C})]}),(0,W.jsx)(Wh,{}),(0,W.jsxs)(Vg,{children:[i&&(0,W.jsx)(Ug,{onClick:()=>void at(e.items.map(e=>e.path)),type:`button`,children:t(`windows_properties`)}),(0,W.jsx)(Hg,{}),(0,W.jsx)(Wg,{disabled:x,onClick:()=>void Oe(),ref:n,type:`button`,children:t(`ok`)}),(0,W.jsx)(Wg,{disabled:x,onClick:P,type:`button`,children:t(`cancel`)}),(0,W.jsx)(Wg,{disabled:x||!Te,onClick:()=>void De(),type:`button`,children:t(`apply`)})]})]})}),document.body)}function Ch({info:e,readOnly:n,hidden:r,archive:i,windows:a,editable:o,onRefresh:s,onReadOnly:c,onHidden:l,onArchive:u}){let d=O(),f=e.path.slice(0,Math.max(0,e.path.length-e.name.length-1)),p=Math.max(0,e.volumeTotal-e.volumeFree),m=e.volumeTotal>0?p/e.volumeTotal:0;return(0,W.jsxs)(Yh,{children:[(0,W.jsxs)(Xh,{children:[(0,W.jsx)(Zh,{children:d(`general`)}),(0,W.jsx)(Qh,{onClick:s,title:d(`refresh`),type:`button`,children:(0,W.jsx)(vi,{size:12})})]}),(0,W.jsxs)(Jh,{children:[(0,W.jsx)(Ah,{label:d(`type`),value:za(e.name,e.directory,e.linkTarget,d)}),(0,W.jsx)(Ah,{label:d(`location`),value:f,wrap:!0}),(0,W.jsx)(Ah,{label:d(`size`),value:e.size>0?d(`bytes_in_parentheses`,{size:h(e.size),bytes:e.size.toLocaleString()}):`—`}),e.directory&&(0,W.jsx)(Ah,{label:d(`items`),value:d(`count_files_and_folders`,{files:e.fileCount,folders:e.folderCount})}),!e.directory&&e.sizeOnDisk>0&&(0,W.jsx)(Ah,{label:d(`size_on_disk`),value:h(e.sizeOnDisk)}),e.fileSystem&&(0,W.jsx)(Ah,{label:d(`filesystem`),value:e.fileSystem}),e.mountPoint&&(0,W.jsx)(Ah,{label:d(`mount_point`),value:e.mountPoint,wrap:!0}),e.mountSource&&(0,W.jsx)(Ah,{label:d(`mount_source`),value:e.mountSource,wrap:!0}),a?(0,W.jsx)(Ah,{label:d(`attributes`),value:(0,W.jsxs)(Tg,{children:[(0,W.jsx)(jh,{checked:n,disabled:!o,label:d(`read_only`),onChange:c}),(0,W.jsx)(jh,{checked:r,disabled:!o,label:d(`hidden`),onChange:l}),!e.directory&&(0,W.jsx)(jh,{checked:i,disabled:!o,label:d(`archive`),onChange:u})]})}):(0,W.jsx)(Ah,{label:d(`attributes`),value:e.attributes.map(e=>Ph(d,e)).join(`, `)||`—`}),(0,W.jsx)(Ah,{label:d(`created`),value:(0,W.jsx)(Dh,{value:e.created})}),(0,W.jsx)(Ah,{label:d(`modified`),value:(0,W.jsx)(Dh,{value:e.modified})}),(0,W.jsx)(Ah,{label:d(`accessed`),value:(0,W.jsx)(Dh,{value:e.accessed})})]}),e.volumeTotal>0&&(0,W.jsxs)(eg,{children:[(0,W.jsxs)(tg,{children:[(0,W.jsx)(`span`,{children:d(`free_space`)}),(0,W.jsxs)(`span`,{children:[h(e.volumeFree),` / `,h(e.volumeTotal)]})]}),(0,W.jsx)(ng,{children:(0,W.jsx)(rg,{$tone:t(m),$width:Math.round(m*100)})}),(0,W.jsxs)(ig,{children:[Math.round((1-m)*100),`%`]})]})]})}function wh({info:e,editable:t,allTags:n,tags:r,colors:i,rating:a,comment:o,onTags:s,onColors:c,onRating:l,onComment:u}){let d=O(),[f,p]=(0,B.useState)(``),[m,h]=(0,B.useState)(`#2dd4bf`),g=e=>i[e]??n.find(t=>t.name===e)?.color??`#64748b`,_=[...new Set([...n.map(e=>e.name),...r])].sort((e,t)=>e.localeCompare(t)),v=e=>s(r.includes(e)?r.filter(t=>t!==e):[...r,e]),y=(e,t)=>c({...i,[e]:t}),b=()=>{let e=f.trim();e.length!==0&&(r.includes(e)||s([...r,e]),c({...i,[e]:m}),p(``))};return(0,W.jsxs)(Yh,{children:[(0,W.jsx)(Xh,{children:(0,W.jsx)(Zh,{children:d(`details`)})}),(0,W.jsxs)(Jh,{children:[(0,W.jsx)(Ah,{label:d(`type`),value:za(e.name,e.directory,e.linkTarget,d)}),(0,W.jsx)(Ah,{label:d(`path`),value:e.path,wrap:!0}),e.linkTarget&&(0,W.jsx)(Ah,{label:d(`link_target`),value:e.linkTarget,wrap:!0}),e.unixMode&&(0,W.jsx)(Ah,{label:d(`permissions`),value:(0,W.jsx)(Dg,{children:e.unixMode})})]}),(0,W.jsxs)(ag,{children:[(0,W.jsx)(og,{children:d(`tags`)}),_.length>0&&(0,W.jsx)(cg,{children:_.map(e=>{let n=g(e),i=r.includes(e);return(0,W.jsxs)(lg,{children:[(0,W.jsx)(Ac,{ariaLabel:d(`color_of_tag`,{tag:e}),disabled:!t,title:d(`change_this_tag_s_color`),value:n,onChange:t=>y(e,t)}),(0,W.jsxs)(ug,{$color:n,$ink:Zc(n),$on:i,disabled:!t,onClick:()=>v(e),type:`button`,children:[i&&(0,W.jsx)(Mi,{size:10}),(0,W.jsx)(`span`,{children:e})]})]},e)})}),(0,W.jsxs)(sg,{children:[(0,W.jsx)(Ac,{ariaLabel:d(`color_of_the_new_tag`),disabled:!t,title:d(`color_of_the_new_tag`),value:m,onChange:h}),(0,W.jsx)(dg,{disabled:!t,onChange:e=>p(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),b())},placeholder:d(`new_tag`),value:f}),(0,W.jsxs)(fg,{disabled:!t||f.trim().length===0,onClick:b,type:`button`,children:[(0,W.jsx)(yi,{size:11}),d(`add`)]})]})]}),(0,W.jsxs)(ag,{children:[(0,W.jsx)(og,{children:d(`rating`)}),(0,W.jsx)(pg,{children:[1,2,3,4,5].map(e=>(0,W.jsx)(mg,{$on:e<=a,"aria-label":String(e),disabled:!t,onClick:()=>l(a===e?0:e),type:`button`,children:(0,W.jsx)(aa,{size:16})},e))})]}),(0,W.jsxs)(ag,{children:[(0,W.jsx)(og,{children:d(`comment`)}),(0,W.jsx)(hg,{disabled:!t,onChange:e=>u(e.target.value),rows:3,spellCheck:!1,value:o})]})]})}function Th({hashes:e,hashing:t}){let n=O(),[r,i]=(0,B.useState)(``);if(t||!e)return(0,W.jsxs)(Og,{children:[n(`calculating`),`…`]});if(e.error)return(0,W.jsx)(Bg,{children:e.error});let a=(e.items??[]).filter(e=>e.value.length>0),o=r.trim().toLowerCase(),s=o.length>0?a.some(e=>e.value.toLowerCase()===o):null;return(0,W.jsxs)(`div`,{children:[(0,W.jsx)(Jh,{children:a.map(e=>(0,W.jsx)(Ah,{label:e.name,value:(0,W.jsxs)(kg,{children:[(0,W.jsx)(Ag,{children:e.value}),(0,W.jsx)(jg,{onClick:()=>void navigator.clipboard.writeText(e.value),title:n(`copy`),type:`button`,children:(0,W.jsx)(va,{size:11})})]}),wrap:!0},e.name))}),(0,W.jsxs)(Mg,{children:[(0,W.jsx)(Ng,{children:n(`paste_a_hash_to_compare`)}),(0,W.jsx)(Pg,{onChange:e=>i(e.target.value),placeholder:`…`,spellCheck:!1,value:r}),s!==null&&(0,W.jsx)(Fg,{$ok:s,children:n(s?`hash_matches`:`hash_does_not_match`)})]})]})}function Eh({info:e,mode:t,recursive:n,advanced:r,onAdvanced:i,onRecursive:a,onChange:o}){let s=O(),c=(0,B.useMemo)(()=>xh.map((e,n)=>(t&e.bit)===0?`-`:`rwx`[n%3]).join(``),[t]),l=4|!!e.directory,u=6|!!e.directory,d=[{value:0,label:s(`no_access`)},{value:l,label:s(`view_only`)},{value:u,label:s(`can_view_and_modify`)}],f=e=>xh.filter(t=>t.group===e).reduce((e,n)=>(t&n.bit)===0?e:e|n.bit,0),p=(e,n)=>{let r=xh.filter(t=>t.group===e).reduce((e,t)=>e|t.bit,0);o(t&~r|n&r)};return(0,W.jsxs)(Yh,{children:[(0,W.jsx)(Xh,{children:(0,W.jsx)(Zh,{children:s(`permissions`)})}),(0,W.jsxs)(Jh,{children:[(0,W.jsx)(Ah,{label:s(`permissions`),value:(0,W.jsx)(Dg,{children:c})}),e.owner&&(0,W.jsx)(Ah,{label:s(`owner`),value:e.owner}),e.group&&(0,W.jsx)(Ah,{label:s(`group`),value:e.group})]}),(0,W.jsxs)(ag,{children:[(0,W.jsx)(og,{children:s(`permissions`)}),[`owner`,`group`,`other`].map(e=>(0,W.jsxs)(gg,{children:[(0,W.jsx)(_g,{children:s(e)}),(0,W.jsx)(vg,{onChange:t=>p(e,Number(t.target.value)),value:f(e),children:d.map(e=>(0,W.jsx)(`option`,{value:e.value,children:e.label},e.value))})]},e))]}),(0,W.jsxs)(ag,{children:[(0,W.jsxs)(yg,{onClick:()=>i(!r),type:`button`,children:[(0,W.jsx)(`span`,{children:r?`▾`:`▸`}),s(`advanced_permissions`)]}),r&&(0,W.jsxs)(bg,{children:[(0,W.jsx)(Sg,{}),(0,W.jsx)(Sg,{children:s(`read`)}),(0,W.jsx)(Sg,{children:s(`write`)}),(0,W.jsx)(Sg,{children:s(`execute`)}),[`owner`,`group`,`other`].map(e=>(0,W.jsxs)(xg,{children:[(0,W.jsx)(Sg,{children:s(e)}),xh.filter(t=>t.group===e).map(e=>(0,W.jsx)(Sg,{children:(0,W.jsx)(`input`,{checked:(t&e.bit)!==0,onChange:n=>o(n.target.checked?t|e.bit:t&~e.bit),type:`checkbox`})},e.bit))]},e))]})]}),e.directory&&(0,W.jsx)(ag,{children:(0,W.jsx)(jh,{checked:n,label:s(`apply_to_all_subfolders`),onChange:a})})]})}function Dh({value:e}){let t=(0,B.useSyncExternalStore)(Wa,Ga),n=d(e),r=o(e,t);return(0,W.jsxs)(`span`,{children:[n,r!==n&&(0,W.jsxs)($h,{children:[` · `,r]})]})}function Oh(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}function kh(e,t){let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>e[n]===t[n])}function Ah({label:e,value:t,wrap:n=!1}){return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(Cg,{children:e}),(0,W.jsx)(wg,{$wrap:n,title:typeof t==`string`?t:void 0,children:t})]})}function jh({checked:e,disabled:t=!1,label:n,onChange:r}){return(0,W.jsxs)(Eg,{$disabled:t,children:[(0,W.jsx)(`input`,{checked:e,disabled:t,onChange:e=>r(e.target.checked),type:`checkbox`}),n]})}function Mh({info:e}){let t=e.iconSource,n=t?.startsWith(`file:`)?t.slice(5):null,r=L(n),i=Ve(t?null:e.path,e.directory,!0);return t?.startsWith(`icon:`)?(0,W.jsx)(La,{name:t.slice(5),size:30}):r?(0,W.jsx)(Rh,{alt:``,src:r}):i?(0,W.jsx)(Rh,{alt:``,src:i}):e.directory?(0,W.jsx)(pi,{size:30}):(0,W.jsx)(mi,{size:30})}function Nh(e,t){return e.attributes.some(e=>e.toLowerCase()===t.toLowerCase())}function Ph(e,t){switch(t.toLowerCase()){case`readonly`:return e(`read_only`);case`hidden`:return e(`hidden`);case`system`:return e(`system`);case`directory`:return e(`folder`);case`archive`:return e(`archive`);case`compressed`:return e(`compressed`);case`encrypted`:return e(`encrypted`);case`reparsepoint`:return e(`link`);case`temporary`:return e(`temporary`);default:return t}}var Fh=C.div`
    position: fixed;
    inset: 0;
    z-index: 3400;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.64);
    ${ze}
`,Ih=C.div`
    display: flex;
    flex-direction: column;
    width: min(540px, 100%);
    max-height: min(760px, 88vh);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${Be}
`,Lh=C.div`
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    padding: 16px 18px 12px;
`,Rh=C.img`
    width: 34px;
    height: 34px;
    object-fit: contain;
`,zh=C.button`    display: grid;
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
`,Bh=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    flex: 1;
`,Vh=C.div`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Hh=C.input`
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
`,Uh=C.div`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Wh=C.hr`
    height: 0;
    margin: 0;
    border: 0;
    border-top: 1px solid var(--border-color);
`,Gh=C.div`
    display: flex;
    gap: 2px;
    padding: 8px 18px 0;
`,Kh=C.button`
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
`,qh=C.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
`,Jh=C.div`
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr);
    gap: 7px 12px;
    padding: 12px 18px 14px;
`,Yh=C.div`
    display: flex;
    flex-direction: column;
`,Xh=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 18px 0;
`,Zh=C.div`
    color: var(--text-muted);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
`,Qh=C.button`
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
`,$h=C.span`
    color: var(--text-muted);
`,eg=C.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 0 18px 14px;
`,tg=C.div`
    display: flex;
    justify-content: space-between;
    gap: 10px;
    color: var(--text-muted);
    font-size: 11px;
`,ng=C.div`
    height: 6px;
    overflow: hidden;
    border-radius: 3px;
    background: var(--bg-input);
`,rg=C.div`
    height: 100%;
    width: ${({$width:e})=>e}%;
    background: ${({$tone:e})=>e};
    border-radius: 3px;
`,ig=C.div`
    color: var(--text-muted);
    font-size: 10.5px;
    text-align: right;
`,ag=C.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,og=C.div`
    color: var(--text-muted);
    font-size: 11px;
`,sg=C.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px;
`,cg=C.div`
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 2px;
`,lg=C.div`
    display: inline-flex;
    align-items: center;
    gap: 3px;
`,ug=C.button`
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
`,dg=C.input`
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
`,fg=C.button`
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
`,pg=C.div`
    display: flex;
    gap: 2px;
`,mg=C.button`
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
`,hg=C.textarea`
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
`,gg=C.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,_g=C.span`
    flex: 0 0 96px;
    color: var(--text-muted);
    font-size: 11.5px;
`,vg=C.select`
    flex: 1;
    padding: 4px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
`,yg=C.button`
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
`,bg=C.div`
    display: grid;
    grid-template-columns: 96px repeat(3, 1fr);
    gap: 5px 10px;
    margin-top: 6px;
`,xg=C.div`
    display: contents;
`,Sg=C.div`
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
`,Cg=C.div`
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,wg=C.div`
    overflow: ${({$wrap:e})=>e?`visible`:`hidden`};
    color: var(--text-primary);
    font-size: 11.5px;
    line-height: 1.5;
    text-overflow: ellipsis;
    ${({$wrap:e})=>e?`overflow-wrap: anywhere;`:`white-space: nowrap;`}
`,Tg=C.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    align-items: center;
`,Eg=C.label`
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
`,Dg=C.span`
    font-family: var(--font-mono);
`,Og=C.p`
    margin: 0;
    padding: 14px 18px;
    color: var(--text-muted);
    font-size: 11.5px;
`,kg=C.span`
    display: flex;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
`,Ag=C.span`
    min-width: 0;
    overflow-wrap: anywhere;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.45;
`,jg=C.button`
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
`,Mg=C.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,Ng=C.span`
    color: var(--text-muted);
    font-size: 11px;
`,Pg=C.input`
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
`,Fg=C.span`
    color: ${({$ok:e})=>e?`#4ade80`:`#fca5a5`};
    font-size: 11px;
    font-weight: 600;
`,Ig=C.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-height: 320px;
    overflow-y: auto;
    padding: 10px 18px 12px;
`,Lg=C.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 2px 0;
`,Rg=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,zg=C.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 10.5px;
`,Bg=C.p`
    margin: 0;
    padding: 0 18px 12px;
    color: #fca5a5;
    font-size: 11.5px;
`,Vg=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
`,Hg=C.div`
    flex: 1;
`,Ug=C.button`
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
`,Wg=C.button`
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
`,Gg=`yafm.conflicts.last`;function Kg(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function qg({conflicts:e,move:t,defaultAction:n,remember:r,onResolve:i,title:a,subtitle:o}){let s=O(),c=(r?Kg(ro(Gg)):null)??Kg(n),[l,u]=(0,B.useState)(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&c===`overwrite`?`skip`:c,name:e.suggestedName}]))),f=(0,B.useRef)(null),p=(e,t)=>u(n=>({...n,[e]:{...n[e],...t}})),m=t=>u(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),g=e.every(e=>{let t=l[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return(0,B.useEffect)(()=>{f.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),i(null)):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[i]),(0,bo.createPortal)((0,W.jsx)(Yg,{onPointerDown:e=>{e.target===e.currentTarget&&i(null)},children:(0,W.jsxs)(Xg,{"aria-label":s(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[(0,W.jsxs)(Zg,{children:[(0,W.jsx)(Qg,{children:a??s(`copy_conflicts`)}),(0,W.jsx)($g,{children:o??(0,W.jsxs)(W.Fragment,{children:[s(t?`move_1_item`:`copy_1_item`),` · `,s(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&(0,W.jsxs)(a_,{children:[(0,W.jsx)(o_,{children:s(`apply_to_all`)}),(0,W.jsx)(h_,{$on:!1,onClick:()=>m(`overwrite`),type:`button`,children:s(`overwrite`)}),(0,W.jsx)(h_,{$on:!1,onClick:()=>m(`rename`),type:`button`,children:s(`rename`)}),(0,W.jsx)(h_,{$on:!1,onClick:()=>m(`skip`),type:`button`,children:s(`skip`)})]}),(0,W.jsx)(e_,{children:e.map(e=>{let t=l[e.source],n=e.targetModified>0&&e.sourceModified===e.targetModified,r=e.targetCreated>0&&e.sourceCreated===e.targetCreated,i=e.sourceModified>0&&e.targetModified>0&&e.sourceModified<e.targetModified,a=e.sourceModified>0&&e.targetModified>0&&e.sourceModified>e.targetModified,o=e.sourceCreated>0&&e.sourceCreated>e.targetCreated,c=e.sourceCreated>0&&e.targetCreated>0&&e.sourceCreated<e.targetCreated;return(0,W.jsxs)(t_,{children:[(0,W.jsxs)(n_,{children:[(0,W.jsxs)(r_,{title:e.source,children:[(0,W.jsx)(Jg,{directory:e.directory,path:e.source}),(0,W.jsx)(s_,{children:e.name})]}),(0,W.jsx)(i_,{children:`→`}),(0,W.jsxs)(r_,{title:e.destination,children:[(0,W.jsx)(Jg,{directory:e.directory,path:e.destination}),(0,W.jsx)(s_,{children:e.name})]}),e.samePath?(0,W.jsx)(l_,{children:s(`this_is_the_same_path`)}):e.sourceModified===0?(0,W.jsx)(c_,{$older:!1,$newer:!1}):(0,W.jsx)(c_,{$older:i,$newer:a,children:s(i?`source_is_older`:a?`source_is_newer`:`same_time`)})]}),(0,W.jsxs)(u_,{children:[(0,W.jsx)(`span`,{}),(0,W.jsx)(d_,{children:s(`source`)}),(0,W.jsx)(d_,{children:s(`destination`)}),(0,W.jsxs)(f_,{children:[s(`modified`),n&&(0,W.jsxs)(W.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,W.jsx)(p_,{$new:a,children:d(e.sourceModified)}),(0,W.jsx)(p_,{$new:i,children:e.targetModified>0?d(e.targetModified):`—`}),(0,W.jsxs)(f_,{children:[s(`created`),r&&(0,W.jsxs)(W.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,W.jsx)(p_,{$new:o,children:d(e.sourceCreated)}),(0,W.jsx)(p_,{$new:c,children:e.targetCreated>0?d(e.targetCreated):`—`}),!e.directory&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(f_,{children:s(`size`)}),(0,W.jsx)(p_,{$new:e.sourceSize>e.targetSize,children:h(e.sourceSize)}),(0,W.jsx)(p_,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?h(e.targetSize):`—`})]})]}),(0,W.jsxs)(m_,{children:[(0,W.jsx)(h_,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>p(e.source,{action:`overwrite`}),type:`button`,children:s(`overwrite`)}),(0,W.jsx)(h_,{$on:t.action===`rename`,onClick:()=>p(e.source,{action:`rename`}),type:`button`,children:s(`rename`)}),(0,W.jsx)(h_,{$on:t.action===`skip`,onClick:()=>p(e.source,{action:`skip`}),type:`button`,children:s(`skip`)})]}),t.action===`rename`&&(0,W.jsxs)(g_,{children:[(0,W.jsx)(`input`,{onChange:t=>p(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),(0,W.jsx)(__,{onClick:()=>p(e.source,{name:e.suggestedName}),type:`button`,children:s(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&(0,W.jsx)(l_,{children:s(`replace_the_whole_folder`)})]},e.source)})}),(0,W.jsxs)(v_,{children:[(0,W.jsx)(y_,{}),(0,W.jsx)(b_,{onClick:()=>i(null),type:`button`,children:s(`cancel`)}),(0,W.jsx)(b_,{$primary:!0,disabled:!g,onClick:()=>{if(!g)return;let t=new Set,n=e.map(e=>{let n=l[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(r&&t.size===1){let[e]=[...t];io(Gg,e)}i(n)},ref:f,type:`button`,children:s(`ok`)})]})]})}),document.body)}function Jg({path:e,directory:t}){let n=Ve(e??null,t);return n?(0,W.jsx)(`img`,{alt:``,height:22,src:n,width:22}):t?(0,W.jsx)(pi,{size:22}):(0,W.jsx)(mi,{size:22})}var Yg=C.div`
    position: fixed;
    inset: 0;
    z-index: 3450;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.64);
    ${ze}
`,Xg=C.div`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${Be}
`,Zg=C.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 15px 18px 10px;
`,Qg=C.div`
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
`,$g=C.div`
    color: var(--text-muted);
    font-size: 10.5px;
`,e_=C.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 0 18px 12px;
`,t_=C.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,n_=C.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,r_=C.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
`,i_=C.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 12px;
`,a_=C.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 18px 10px;
`,o_=C.span`
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 9.5px;
`,s_=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,c_=C.span`
    flex: 0 0 auto;
    margin-left: auto;
    color: ${({$older:e,$newer:t})=>e?`#fbbf24`:t?`#4ade80`:`var(--text-muted)`};
    font-size: 9.5px;
    font-weight: ${({$newer:e})=>e?600:400};
`,l_=C.span`
    flex: 1;
    color: #fbbf24;
    font-size: 9.5px;
    text-align: right;
`,u_=C.div`
    display: grid;
    grid-template-columns: 62px minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 8px;
    padding-left: 22px;
`,d_=C.span`
    color: var(--text-muted);
    font-size: 9px;
    text-transform: uppercase;
`,f_=C.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,p_=C.span`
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
`,m_=C.div`
    display: flex;
    gap: 4px;
    padding-left: 22px;
`,h_=C.button`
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
`,g_=C.div`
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
`,__=C.button`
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
`,v_=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,y_=C.div`
    flex: 1;
`,b_=C.button`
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
`;function x_(){let e=O(),[t,n]=(0,B.useState)(null);(0,B.useEffect)(()=>V(`fs.elevation.ask`,e=>n(e)),[]);let r=e=>{let r=t;n(null),r&&E.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:case`deleteRecycle`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`shortcut`:return e(`create_shortcut`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return(0,W.jsx)(qe,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function S_(){let e=O(),[t,n]=(0,B.useState)(null),[r,i]=(0,B.useState)(``),a=(0,B.useRef)(null),o=(0,B.useRef)(null);(0,B.useEffect)(()=>(Oe((e,t)=>new Promise(r=>{a.current=r,i(``),n({archive:e,wrong:t})})),()=>Oe(null)),[]),(0,B.useEffect)(()=>{t&&window.setTimeout(()=>o.current?.focus(),0)},[t]);let s=e=>{let t=a.current;a.current=null,n(null),t?.(e)};if(!t)return null;let c=()=>{r.length>0&&s(r)};return(0,bo.createPortal)((0,W.jsx)(C_,{onPointerDown:e=>{e.target===e.currentTarget&&s(null)},children:(0,W.jsxs)(w_,{role:`dialog`,"aria-modal":`true`,children:[(0,W.jsx)(T_,{children:e(`archive_password`)}),(0,W.jsx)(E_,{children:t.wrong?e(`that_password_did_not_open_the_archive_try_again`):e(`this_archive_is_encrypted_enter_its_password`)}),(0,W.jsx)(D_,{title:t.archive,children:t.archive}),(0,W.jsx)(O_,{onChange:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),c()):e.key===`Escape`&&(e.preventDefault(),s(null))},ref:o,spellCheck:!1,type:`password`,value:r}),(0,W.jsxs)(k_,{children:[(0,W.jsx)(A_,{onClick:()=>s(null),type:`button`,children:e(`cancel`)}),(0,W.jsx)(j_,{disabled:r.length===0,onClick:c,type:`button`,children:e(`ok`)})]})]})}),document.body)}var C_=C.div`
    position: fixed;
    inset: 0;
    z-index: 3000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
    ${ze}
`,w_=C.div`
    width: min(430px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${Be}
`,T_=C.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,E_=C.p`
    margin: 0 0 8px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,D_=C.div`
    margin-bottom: 10px;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,O_=C.input`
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
`,k_=C.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 16px;
`,A_=C.button`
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
`,j_=C(A_)`
    border-color: rgba(var(--accent-rgb), 0.45);
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--text-primary);
`;function M_({query:e,mode:t,matchCase:n,regex:r,total:i,current:a,focusToken:o,compact:s=!1,placeholder:c,onQuery:l,onPrevious:u,onNext:d,onMatchCase:f,onRegex:p,onMode:m,onClose:h,onSelectMatches:g}){let _=O(),v=(0,B.useRef)(null),y=c??_(`search_this_folder`);(0,B.useEffect)(()=>{let e=v.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[o]);let b=e=>{e(),v.current?.focus()};return(0,W.jsxs)(N_,{children:[(0,W.jsx)(gi,{}),(0,W.jsx)(P_,{"aria-label":y,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?u():d()),e.key===`Escape`&&(e.preventDefault(),h())},placeholder:y,ref:v,spellCheck:!1,value:e}),!s&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(F_,{children:i===0?`0/0`:`${a+1}/${i}`}),g&&(0,W.jsx)(I_,{disabled:i===0,onClick:g,title:_(`select_all_matches`),type:`button`,children:(0,W.jsx)(Mi,{size:12})}),(0,W.jsx)(I_,{$chevron:!0,onClick:()=>b(u),title:_(`previous_match_shift_enter`),type:`button`,children:(0,W.jsx)(Si,{size:12})}),(0,W.jsx)(I_,{$chevron:!0,$down:!0,onClick:()=>b(d),title:_(`next_match_enter`),type:`button`,children:(0,W.jsx)(Si,{size:12})})]}),(0,W.jsx)(L_,{$on:n,onClick:()=>b(f),title:_(`match_case`),type:`button`,children:`Aa`}),(0,W.jsx)(L_,{$on:r,onClick:()=>b(p),title:_(`regular_expression`),type:`button`,children:`.*`}),!s&&(0,W.jsx)(R_,{$on:t===`hide`,onClick:()=>b(m),title:_(t===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:t===`hide`?(0,W.jsx)(Fi,{size:12}):(0,W.jsx)(Pi,{size:12})}),(0,W.jsx)(I_,{onClick:h,title:_(`close_search_esc`),type:`button`,children:(0,W.jsx)(Ni,{size:12})})]})}var N_=C.div`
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
    ${Ge}
`,P_=C.input`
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
`,F_=C.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,I_=C.button`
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
`,L_=C.button`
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
`,R_=C(L_)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function z_({path:e,label:t,icon:n,focusToken:r,onNavigate:i,onContextMenu:a}){let o=O(),s=Kn(),[c,l]=(0,B.useState)(!1),[u,d]=(0,B.useState)(``),[f,p]=(0,B.useState)([]),[m,h]=(0,B.useState)(0),[g,_]=(0,B.useState)(null),[v,y]=(0,B.useState)(null),b=Jp(),x=(0,B.useRef)(null),S=(0,B.useRef)(null),C=(0,B.useRef)(0),w=Rl(e),T=w?b[`${w.deviceId}/${w.shareId}`]??null:null;(0,B.useEffect)(()=>{c||d(e.replace(/\\/g,`/`))},[e,c]),(0,B.useEffect)(()=>{r&&r!==C.current&&(C.current=r,d(e.replace(/\\/g,`/`)),l(!0))},[r,e]),(0,B.useEffect)(()=>{c&&x.current?.select()},[c]),(0,B.useEffect)(()=>{if(!c)return;let e=()=>l(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[c]);let E=()=>{d(e.replace(/\\/g,`/`)),l(!0)},D=t=>{let n=u.trim(),r=!!(t?.ctrlKey||t?.metaKey);l(!1),n.length>0&&(n!==e||r)&&i(n,r)};(0,B.useEffect)(()=>{if(!c){p([]);return}let e=U_(u);if(!e){p([]);return}let t=!1,n=window.setTimeout(()=>{Ze(e.parent,!1).then(n=>{if(t)return;let r=e.prefix.toLowerCase(),i=n.entries.filter(e=>e.isDirectory&&e.name.toLowerCase().startsWith(r)).sort((e,t)=>e.name.localeCompare(t.name)).slice(0,40).map(e=>({name:e.name,path:e.fullPath}));p(i),h(0)},()=>{t||p([])})},120);return()=>{t=!0,window.clearTimeout(n)}},[u,c]);let k=(e,t=!1)=>{l(!1),i(e.path,t)};if((0,B.useLayoutEffect)(()=>{if(!c){_(null);return}let e=()=>{let e=S.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);_({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[c]),c)return(0,W.jsxs)(Y_,{onPointerDown:e=>e.stopPropagation(),ref:S,children:[(0,W.jsxs)($_,{children:[(0,W.jsx)(`input`,{onChange:e=>d(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&f.length>0)e.preventDefault(),h(e=>(e+1)%f.length);else if(e.key===`ArrowUp`&&f.length>0)e.preventDefault(),h(e=>(e-1+f.length)%f.length);else if(e.key===`Tab`&&f.length>0){e.preventDefault();let t=f[Math.min(m,f.length-1)];d(`${t.path.replace(/\\/g,`/`)}/`)}else e.key===`Enter`?f.length>0?k(f[Math.min(m,f.length-1)],e.ctrlKey||e.metaKey):D(e):e.key===`Escape`&&(f.length>0?p([]):l(!1))},ref:x,spellCheck:!1,value:u}),(0,W.jsx)(ev,{onClick:()=>l(!1),title:o(`cancel`),type:`button`,children:(0,W.jsx)(Ni,{size:12})}),(0,W.jsx)(ev,{$apply:!0,onClick:D,onPointerDown:e=>e.stopPropagation(),title:o(`open_this_path`),type:`button`,children:(0,W.jsx)(Mi,{size:14})})]}),f.length>0&&g&&(0,bo.createPortal)((0,W.jsx)(X_,{onPointerDown:e=>e.stopPropagation(),style:{left:g.left,top:g.top,width:g.width},children:f.map((e,t)=>(0,W.jsxs)(Z_,{$active:t===m,onClick:t=>k(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>h(t),type:`button`,children:[(0,W.jsx)(cl,{isDirectory:!0,name:e.name,path:e.path,size:14}),(0,W.jsx)(Q_,{children:e.name})]},e.path))}),document.body)]});let ee=t?[{label:t,path:e,icon:n}]:B_(e,T)??H_(e,s.places);return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(W_,{onClick:E,title:o(`click_to_type_a_path`),children:ee.map((t,n)=>(0,W.jsxs)(G_,{$last:n===ee.length-1,children:[n>0&&(0,W.jsx)(q_,{children:(0,W.jsx)(Si,{size:9})}),(0,W.jsxs)(J_,{onClick:n=>{n.stopPropagation();let r=n.ctrlKey||n.metaKey;(r||t.path!==e)&&i(t.path,r)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),a?a(t.path,e.clientX,e.clientY):y({x:e.clientX,y:e.clientY,path:t.path})},type:`button`,children:[t.place?(0,W.jsx)(K_,{children:(0,W.jsx)(lc,{place:t.place,size:13})}):t.icon&&(0,W.jsx)(K_,{children:t.icon}),t.label]})]},t.path))}),v&&(0,W.jsx)(So,{items:[{label:o(`open`),icon:(0,W.jsx)(xi,{size:14}),onSelect:()=>i(v.path)},{label:o(`open_in_new_tab`),icon:(0,W.jsx)(yi,{size:14}),onSelect:()=>i(v.path,!0)},{label:o(`copy_as_path`),icon:(0,W.jsx)(va,{size:14}),separatorBefore:!0,onSelect:()=>void navigator.clipboard.writeText(v.path)},...Qp(v.path)?[{label:o(`open_with`),icon:(0,W.jsx)(Wi,{size:14}),onSelect:()=>void mt(v.path)},{label:o(`properties`),icon:(0,W.jsx)(Ci,{size:14}),onSelect:()=>void pt([v.path])}]:[]],onClose:()=>y(null),x:v.x,y:v.y})]})}function B_(e,t){let n=Rl(e);if(!n)return null;let r=zl(n.deviceId,n.shareId),i=[{label:t?.device??n.deviceId,path:r,icon:(0,W.jsx)(fa,{size:13})},{label:t?.share??n.shareId,path:r}],a=r;for(let e of n.path.split(`/`).filter(Boolean))a=`${a}/${encodeURIComponent(e)}`,i.push({label:e,path:a});return i}function V_(e){let t=e.includes(`\\`)?`\\`:`/`,n=e.split(/[\\/]/).filter(e=>e.length>0),r=[],i=t===`\\`?``:`/`;return n.forEach((e,n)=>{i=t===`\\`?n===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`:i===`/`?`/${e}`:`${i}/${e}`,r.push({label:e,path:i})}),r}function H_(e,t){let r=V_(e),i=-1,a=null;for(let e of Object.values(t)){if(e.name.trim().length===0)continue;let t=r.findIndex(t=>n(t.path,e.path));t>i&&(i=t,a=e)}return a&&i>=0&&r.splice(0,i+1,{label:a.name,path:r[i].path,place:a}),r}function U_(e){if(Qp(e)||Ll(e))return null;let t=Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var W_=C.div`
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
`,G_=C.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,K_=C.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,q_=C.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,J_=C.button`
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
`,Y_=C.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,X_=C.div`
    position: fixed;
    z-index: 2600;
    max-height: 280px;
    padding: 4px;
    overflow-y: auto;
    ${xo}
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
`,Z_=C.button`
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
`,Q_=C.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,$_=C.div`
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
`,ev=C.button`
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
`;function tv({places:e,drives:r,recent:i,recentLimit:a,currentPath:o,activeKind:s,homePath:c=``,version:l=0,historyVersion:d=0,hiddenViews:f=[],hiddenPanels:p=[],asideRef:m,onNavigate:g,onOpenView:_}){let[y,b]=(0,B.useState)([]),x=O(),[S,C]=(0,B.useState)(null),w=Kn();(0,B.useEffect)(()=>{M().then(e=>{C(e),b(oc(e).filter(e=>e.pinned))},()=>{C(null),b([])})},[l]),(0,B.useEffect)(()=>{if(!E.available)return;let e=y.filter(e=>e.kind===`home`||e.kind===`folder`).map(e=>e.path||c).filter(e=>e.length>0);return E.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>E.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[y,c]);let T=t=>t.id===`quick`?e:(t.places??[]).map(t=>{let r=e.find(e=>n(e.path,t));return{name:S?.placeNames?.[t]??r?.name??(v(t)||t),path:t,kind:`folder`,icon:r?.icon??S?.placeIcons?.[t]??null}}),D=s===`files`;return(0,W.jsxs)(lv,{ref:m,onKeyDown:e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},children:[(0,W.jsxs)(uv,{children:[!f.includes(`home`)&&(0,W.jsxs)(hv,{$active:s===`home`,"data-sidebar-active":s===`home`?`true`:void 0,onClick:e=>_(`home`,wn(e)),title:x(`overview`),type:`button`,children:[(0,W.jsx)(Zi,{}),(0,W.jsx)(_v,{children:x(`overview`)})]}),!f.includes(`recycle`)&&(0,W.jsxs)(hv,{$active:s===`recycle`,"data-sidebar-active":s===`recycle`?`true`:void 0,onClick:e=>_(`recycle`,wn(e)),title:x(`recycle_bin`),type:`button`,children:[(0,W.jsx)(ji,{}),(0,W.jsx)(_v,{children:x(`recycle_bin`)})]}),!f.includes(`gallery`)&&(0,W.jsxs)(hv,{$active:s===`gallery`,"data-sidebar-active":s===`gallery`?`true`:void 0,onClick:e=>_(`gallery`,wn(e)),title:x(`gallery`),type:`button`,children:[(0,W.jsx)(zi,{}),(0,W.jsx)(_v,{children:x(`gallery`)})]}),!f.includes(`history`)&&(0,W.jsxs)(hv,{$active:s===`history`,"data-sidebar-active":s===`history`?`true`:void 0,onClick:e=>_(`history`,wn(e)),title:x(`history`),type:`button`,children:[(0,W.jsx)(Di,{}),(0,W.jsx)(_v,{children:x(`history`)})]})]}),y.filter(e=>!p.includes(e.kind)).map(e=>(0,W.jsxs)(fv,{children:[(0,W.jsxs)(hv,{as:`div`,$active:!1,children:[(0,W.jsx)(gv,{children:(0,W.jsx)(cc,{panel:e,size:16})}),(0,W.jsx)(_v,{children:x(e.title)})]}),(0,W.jsx)(pv,{children:(0,W.jsxs)(mv,{children:[e.kind===`quick`&&T(e).map(e=>(0,W.jsxs)(hv,{$active:D&&n(o,e.path),"data-sidebar-active":D&&n(o,e.path)?`true`:void 0,onClick:t=>g(e.path,wn(t)),title:e.path,type:`button`,children:[(0,W.jsx)(lc,{place:e}),(0,W.jsx)(_v,{children:e.name})]},e.path)),e.kind===`recent`&&i.slice(0,a).map(e=>{let t=qn(w,e.path);return(0,W.jsxs)(hv,{$active:D&&n(o,e.path),onClick:t=>e.isDirectory?g(e.path,wn(t)):void ve(e.path),title:e.path,type:`button`,children:[t&&w.useIcons?(0,W.jsx)(lc,{place:t}):(0,W.jsx)(cl,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,W.jsx)(_v,{children:t?.name||e.name})]},e.path)}),e.kind===`frequent`&&(0,W.jsx)(iv,{historyVersion:d,onNavigate:g}),e.kind===`drives`&&r.map(e=>{let r=e.totalSize>0?1-e.freeSpace/e.totalSize:0;return(0,W.jsxs)(hv,{$active:D&&n(o,e.name),onClick:t=>g(e.name,wn(t)),title:e.name,type:`button`,children:[(0,W.jsx)(hi,{}),(0,W.jsxs)(_v,{children:[u(e),(0,W.jsxs)(vv,{children:[h(e.freeSpace),` free`]}),(0,W.jsx)(yv,{children:(0,W.jsx)(bv,{$used:r,$tone:t(r)})})]})]},e.name)}),e.kind===`favorites`&&(0,W.jsx)(ov,{favorites:S?.favorites??[],onNavigate:g}),e.kind===`share`&&(0,W.jsx)(av,{onNavigate:g}),(e.kind===`home`||e.kind===`folder`)&&(0,W.jsx)(sv,{onNavigate:g,path:e.path||c})]})})]},e.id)),!f.includes(`settings`)&&(0,W.jsx)(dv,{children:(0,W.jsxs)(hv,{$active:s===`settings`,"data-sidebar-active":s===`settings`?`true`:void 0,onClick:e=>_(`settings`,wn(e)),title:x(`settings`),type:`button`,children:[(0,W.jsx)(Ci,{}),(0,W.jsx)(_v,{children:x(`settings`)})]})})]})}var nv=10,rv=40;function iv({historyVersion:e=0,onNavigate:t}){let n=O(),[r,i]=(0,B.useState)(null),a=Kn();return(0,B.useEffect)(()=>{fe().then(i,()=>i([]))},[e]),(r??[]).slice(0,15).map(e=>{let r=qn(a,e.path);return(0,W.jsxs)(hv,{$active:!1,onClick:n=>t(e.path,wn(n)),title:b(n,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),type:`button`,children:[r&&a.useIcons?(0,W.jsx)(lc,{place:r}):(0,W.jsx)(cl,{isDirectory:!0,name:e.name,path:e.path,size:18}),(0,W.jsx)(_v,{children:r?.name||e.name})]},e.path)})}function av({onNavigate:e}){let t=O(),[n,r]=(0,B.useState)(null);(0,B.useEffect)(()=>{Kl().then(r,()=>r([]))},[]),(0,B.useEffect)(()=>E.on(e=>{e.type===`share.peers`&&Kl().then(r,()=>void 0)}),[]);let i=(n??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return i.length===0?(0,W.jsx)(hv,{as:`div`,$active:!1,children:(0,W.jsx)(_v,{children:t(`nothing_is_shared_yet`)})}):(0,W.jsx)(W.Fragment,{children:i.map(({peer:t,share:n})=>(0,W.jsxs)(hv,{$active:!1,onClick:r=>e(zl(t.id,n.id),wn(r)),title:`${t.name} · ${n.name}`,type:`button`,children:[(0,W.jsx)(fa,{size:16}),(0,W.jsxs)(_v,{children:[n.name,(0,W.jsx)(vv,{children:t.name})]})]},`${t.id}:${n.id}`))})}function ov({favorites:e,onNavigate:t}){let n=O(),r=Kn();return e.length===0?(0,W.jsx)(hv,{as:`div`,$active:!1,children:(0,W.jsx)(_v,{children:n(`no_favorites_yet`)})}):(0,W.jsx)(W.Fragment,{children:e.map(e=>{let n=qn(r,e.path);return(0,W.jsxs)(hv,{$active:!1,onClick:n=>e.isDirectory?t(e.path,wn(n)):void ve(e.path),title:e.path,type:`button`,children:[n&&r.useIcons?(0,W.jsx)(lc,{place:n}):(0,W.jsx)(cl,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,W.jsx)(_v,{children:n?.name||e.name})]},e.path)})})}function sv({path:e,onNavigate:t}){let[r,i]=(0,B.useState)(null);(0,B.useEffect)(()=>{e&&(i(null),Ze(e,!1).then(i,()=>i(null)))},[e]),(0,B.useEffect)(()=>{if(e&&E.available)return V(`fs.changed`,t=>{typeof t?.path==`string`&&n(t.path,e)&&Ze(e,!1).then(i,()=>void 0)})},[e]);let a=r?.entries??[],o=a.filter(e=>e.isDirectory).slice(0,nv),s=a.filter(e=>!e.isDirectory).slice(0,rv);return(0,W.jsxs)(W.Fragment,{children:[o.map(e=>(0,W.jsx)(cv,{entry:e,onNavigate:t},e.fullPath)),s.map(e=>(0,W.jsx)(cv,{entry:e,onNavigate:t},e.fullPath))]})}function cv({entry:e,onNavigate:t}){let n=Kn(),r=qn(n,e.fullPath);return(0,W.jsxs)(hv,{$active:!1,onClick:n=>e.isDirectory?t(e.fullPath,wn(n)):void ve(e.fullPath),title:e.fullPath,type:`button`,children:[r&&n.useIcons?(0,W.jsx)(lc,{place:r}):(0,W.jsx)(cl,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:18}),(0,W.jsx)(_v,{children:r?.name||e.name})]})}var lv=C.aside`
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

    &:not(:hover):not(:focus-within) ${()=>vv},
    &:not(:hover):not(:focus-within) ${()=>yv} {
        display: none;
    }

    &:hover span,
    &:focus-within span {
        opacity: 1;
    }
`,uv=C.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,dv=C(uv)`
    margin-top: auto;
`,fv=C.div`
    display: flex;
    flex-direction: column;
`,pv=C.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${lv}:hover ${fv}:hover > &,
    ${lv}:focus-within ${fv}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,mv=C.div`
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
`,hv=C.button`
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
`,gv=C.span`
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
`,_v=C.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,vv=C.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,yv=C.span`
    display: block;
    width: 100%;
    height: 3px;
    margin-top: 1px;
    border-radius: 2px;
    background: rgba(148, 163, 184, 0.18);
    overflow: hidden;
`,bv=C.span`
    display: block;
    width: ${({$used:e})=>Math.min(Math.max(e,0),1)*100}%;
    height: 100%;
    border-radius: 2px;
    background: ${({$tone:e})=>e};
`;function xv({tabs:e,onRestore:t,open:n,onOpenChange:r,shortcut:i=``}){let a=O(),o=im(),s=(0,B.useRef)(null),c=r;return(0,B.useEffect)(()=>{if(!n)return;let e=e=>{s.current?.contains(e.target)||c(!1)},t=()=>c(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[n]),(0,W.jsxs)(Sv,{ref:s,children:[(0,W.jsx)(Cv,{$active:n,"data-shortcut":i||void 0,onClick:()=>c(!n),title:a(`recently_closed_tabs`),type:`button`,children:(0,W.jsx)(Oi,{size:15})}),n&&(0,W.jsxs)(wv,{children:[(0,W.jsxs)(Tv,{children:[(0,W.jsxs)(Ev,{children:[(0,W.jsx)(Oi,{size:12}),a(`recently_closed_tabs`)]}),(0,W.jsx)(Dv,{onClick:()=>c(!1),title:a(`close`),type:`button`,children:(0,W.jsx)(Ni,{size:10})})]}),e.length===0?(0,W.jsx)(Nv,{children:a(`no_recently_closed_tabs`)}):(0,W.jsx)(Ov,{children:[...e].reverse().map((n,r)=>{let i=e.length-1-r,a=em(n);return(0,W.jsxs)(kv,{onClick:()=>{c(!1),t(i)},title:n,type:`button`,children:[(0,W.jsx)(nm,{location:n}),(0,W.jsxs)(Av,{children:[(0,W.jsx)(jv,{children:o(n)}),(0,W.jsx)(Mv,{children:a?o(n):n})]})]},`${i}-${n}`)})})]})]})}var Sv=C.div`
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
    max-height: 440px;
    overflow: hidden;
    ${xo}
    ${we}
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
`,kv=C.button`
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
`,Av=C.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,jv=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Mv=C.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Nv=C.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`;function Pv({tabs:e,groups:t,savedGroups:n,onSelect:r,onRestoreGroup:i,onOpenHistory:a,open:o,onOpenChange:s}){let c=O(),l=(0,B.useRef)(null),u=s;return(0,B.useEffect)(()=>{if(!o)return;let e=e=>{l.current?.contains(e.target)||u(!1)},t=()=>u(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[o]),(0,W.jsxs)(Iv,{ref:l,children:[(0,W.jsx)(Lv,{$active:o,onClick:()=>u(!o),title:c(`all_tabs`),type:`button`,children:(0,W.jsx)(ki,{size:15})}),o&&(0,W.jsxs)(Rv,{children:[(0,W.jsxs)(zv,{children:[(0,W.jsxs)(Bv,{children:[(0,W.jsx)(ki,{size:12}),c(`all_tabs`)]}),(0,W.jsx)(Vv,{onClick:()=>u(!1),title:c(`close`),type:`button`,children:(0,W.jsx)(Ni,{size:10})})]}),(0,W.jsxs)(Hv,{children:[(0,W.jsx)(Uv,{children:c(`open_tabs`)}),e.map(e=>{let n=e.groupId?t.find(t=>t.id===e.groupId):void 0;return(0,W.jsxs)(Wv,{onClick:()=>{u(!1),r(e.id)},title:e.path||e.title,type:`button`,children:[(0,W.jsx)(Gv,{children:(0,W.jsx)(Fv,{tab:e})}),(0,W.jsxs)(Kv,{children:[(0,W.jsxs)(qv,{children:[e.pinned&&(0,W.jsx)(Jv,{children:(0,W.jsx)(wi,{size:9})}),e.title]}),(0,W.jsxs)(Xv,{children:[n&&(0,W.jsxs)(Zv,{children:[(0,W.jsx)(Qv,{$color:n.color}),n.name]}),(0,W.jsx)(Yv,{children:e.path})]})]})]},e.id)}),(0,W.jsx)(Uv,{children:c(`saved_groups`)}),n.length===0?(0,W.jsx)(ey,{children:c(`no_closed_groups`)}):n.map((e,t)=>(0,W.jsxs)(Wv,{onClick:()=>{u(!1),i(t)},title:`${e.name} (${e.count})`,type:`button`,children:[(0,W.jsx)(Gv,{children:(0,W.jsx)($v,{$color:e.color})}),(0,W.jsxs)(Kv,{children:[(0,W.jsx)(qv,{children:e.name}),(0,W.jsx)(Yv,{children:b(c,e.count,`k_1_item`,`count_items`)})]})]},`${e.name}-${t}`))]}),(0,W.jsxs)(ty,{onClick:e=>{u(!1),a(e.ctrlKey||e.metaKey)},title:c(`history`),type:`button`,children:[(0,W.jsx)(Di,{size:14}),c(`history`)]})]})]})}function Fv({tab:e}){switch(e.kind){case`home`:return(0,W.jsx)(fi,{size:13});case`settings`:return(0,W.jsx)(Ci,{size:13});case`recycle`:return(0,W.jsx)(ji,{size:13});case`gallery`:return(0,W.jsx)(zi,{size:13});case`history`:return(0,W.jsx)(Di,{size:13});default:return e.archive?(0,W.jsx)(Hi,{size:13}):(0,W.jsx)(pi,{size:13})}}var Iv=C.div`
    position: relative;
    display: flex;
`,Lv=C.button`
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
`,Rv=C.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 390px;
    max-height: min(70vh, 520px);
    overflow: hidden;
    ${xo}
    ${we}
`,zv=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,Bv=C.span`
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
`,Vv=C.button`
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
`,Hv=C.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
`,Uv=C.span`
    padding: 9px 12px 5px;
    font-size: 9px;
    font-weight: 600;
    color: var(--text-muted);
    letter-spacing: 0.08em;
    text-transform: uppercase;
`,Wv=C.button`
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
`,Gv=C.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-muted);
`,Kv=C.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,qv=C.span`
    display: flex;
    align-items: center;
    gap: 5px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Jv=C.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--accent-primary);
`,Yv=C.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Xv=C.span`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,Zv=C.span`
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 10px;
    white-space: nowrap;
`,Qv=C.span`
    width: 7px;
    height: 7px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$color:e})=>e};
`,$v=C.span`
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
`,ey=C.p`
    padding: 12px 12px 16px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,ty=C.button`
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
`,ny=C.span`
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
`;function ry({tasks:e,onClear:t,onCancel:n,open:r,onOpenChange:i,shortcut:a=``}){let o=O(),s=(0,B.useRef)(null),c=e.filter(e=>e.state===`running`||e.state===`cancelling`).length,l=e.length;return(0,B.useEffect)(()=>{if(!r)return;let e=e=>{s.current?.contains(e.target)||i(!1)},t=()=>i(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[r,i]),(0,W.jsxs)(ay,{ref:s,children:[(0,W.jsxs)(oy,{$active:r,"data-shortcut":a||void 0,onClick:()=>i(!r),title:c>0?b(o,c,`k_1_operation_running`,`count_operations_running`):o(`status_center`),type:`button`,children:[(0,W.jsx)(Ai,{size:13}),l>0&&(0,W.jsx)(ny,{children:l>9?`9+`:l})]}),r&&(0,W.jsxs)(sy,{children:[(0,W.jsxs)(cy,{children:[(0,W.jsxs)(ly,{children:[(0,W.jsx)(Ai,{size:12}),o(`status_center`)]}),(0,W.jsxs)(uy,{children:[(0,W.jsx)(dy,{disabled:e.every(e=>e.state===`running`),onClick:t,type:`button`,children:o(`clear_finished`)}),(0,W.jsx)(fy,{onClick:()=>i(!1),title:o(`close`),type:`button`,children:(0,W.jsx)(Ni,{size:10})})]})]}),e.length===0?(0,W.jsx)(my,{children:o(`no_operations_yet`)}):(0,W.jsx)(py,{children:e.map(e=>(0,W.jsx)(iy,{onCancel:n,task:e},e.id))})]})]})}function iy({task:e,onCancel:t}){let n=O(),r=e.bytesTotal>0?e.bytesTotal:e.total,i=e.bytesTotal>0?e.bytesDone:e.done,a=r>0?Math.min(100,i/r*100):0,o=e.state===`running`||e.state===`cancelling`,s=e.state===`cancelling`;return(0,W.jsxs)(hy,{children:[(0,W.jsxs)(gy,{children:[(0,W.jsx)(_y,{$state:e.state,children:e.state===`done`?(0,W.jsx)(Mi,{size:10}):e.state===`failed`?(0,W.jsx)(Ni,{size:10}):(0,W.jsx)(vy,{})}),(0,W.jsx)(yy,{title:e.label,children:e.label}),s&&(0,W.jsx)(by,{children:n(`cancelling`)}),!s&&e.bytesTotal>0&&(0,W.jsxs)(by,{children:[h(e.bytesDone),` / `,h(e.bytesTotal)]}),!s&&e.bytesTotal===0&&e.total>0&&(0,W.jsxs)(by,{children:[e.done,` / `,e.total]}),e.cancellable&&o&&(0,W.jsx)(xy,{disabled:s,onClick:()=>t(e.id),title:n(`stop_this_operation`),type:`button`,children:(0,W.jsx)(Ni,{size:9})})]}),o&&(0,W.jsx)(Sy,{children:(0,W.jsx)(Cy,{$percent:a,$indeterminate:r===0})}),e.error&&(0,W.jsx)(wy,{children:e.error})]})}var ay=C.div`
    position: relative;
    display: flex;
`,oy=C.button`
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
`,sy=C.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    width: 348px;
    max-height: 396px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    ${xo}
    ${we}
`,cy=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,ly=C.span`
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
`,uy=C.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,dy=C.button`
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
`,fy=C.button`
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
`,py=C.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
    padding: 4px;
`,my=C.p`
    margin: 0;
    padding: 24px 12px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,hy=C.div`
    padding: 8px;
    border-radius: var(--radius-md);
    transition: background 130ms ease;

    ${ze}
    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,gy=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,_y=C.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$state:e})=>e===`failed`?`rgba(239, 68, 68, 0.18)`:e===`done`?`rgba(34, 197, 94, 0.16)`:`rgba(var(--accent-rgb), 0.18)`};
    color: ${({$state:e})=>e===`failed`?`#f87171`:e===`done`?`#4ade80`:`var(--accent-primary)`};
`,vy=C.span`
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
`,yy=C.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,by=C.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,xy=C.button`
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
`,Sy=C.div`
    height: 4px;
    margin: 7px 0 0 26px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
`,Cy=C.div`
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
`,wy=C.p`
    margin: 5px 0 0 26px;
    color: #f87171;
    font-size: 10px;
    word-break: break-word;
`;async function Ty(){if(!E.available)return[];try{return(await _e.readBlock(`/history`)).rows.map(e=>{let t=Dy(e.paths);return{id:Number(e.id),label:String(e.label),paths:t.length>0?t.split(``):[],at:Number(e.at),applied:Number(e.applied)!==0,restorable:Number(e.restorable)!==0}})}catch{return(await E.request(`fs.history.list`)).entries}}async function Ey(e){return E.available?(await E.request(`fs.history.undoTo`,{id:e})).ok:!1}function Dy(e){return typeof e==`string`?e:``}function Oy({open:e,onOpenChange:t,shortcut:n=``}){let r=O(),[i,a]=(0,B.useState)([]),[o,s]=(0,B.useState)(!1),c=(0,B.useRef)(null),l=t,u=()=>void Ty().then(a,()=>a([]));(0,B.useEffect)(()=>{if(!e)return;u();let t=window.setInterval(u,1e3),n=e=>{c.current?.contains(e.target)||l(!1)},r=()=>l(!1);return window.addEventListener(`pointerdown`,n),window.addEventListener(`blur`,r),()=>{window.clearInterval(t),window.removeEventListener(`pointerdown`,n),window.removeEventListener(`blur`,r)}},[e]);let d=async e=>{s(!0);try{await Ey(e),u()}finally{s(!1)}};return(0,W.jsxs)(jy,{ref:c,children:[(0,W.jsx)(My,{$active:e,"data-shortcut":n||void 0,onClick:()=>l(!e),title:r(`history`),type:`button`,children:(0,W.jsx)(Di,{size:14})}),e&&(0,W.jsxs)(Ny,{children:[(0,W.jsxs)(Py,{children:[(0,W.jsxs)(Fy,{children:[(0,W.jsx)(Di,{size:12}),r(`history`)]}),(0,W.jsx)(Iy,{onClick:()=>l(!1),title:r(`close`),type:`button`,children:(0,W.jsx)(Ni,{size:10})})]}),i.length===0?(0,W.jsx)(Gy,{children:r(`no_operations_yet`)}):(0,W.jsx)(Ly,{children:i.map(e=>(0,W.jsxs)(Ry,{children:[(0,W.jsxs)(zy,{children:[(0,W.jsxs)(By,{children:[(0,W.jsx)(Ay,{label:e.label}),ky(r,e.label)]}),(0,W.jsx)(Vy,{children:m(e.at)})]}),e.paths.length>0&&(0,W.jsxs)(Hy,{title:e.paths.join(`
`),children:[e.paths.slice(0,3).join(` · `),e.paths.length>3?` +${e.paths.length-3}`:``]}),(0,W.jsx)(Uy,{children:(0,W.jsx)(Wy,{disabled:!e.applied||!e.restorable||o,onClick:()=>void d(e.id),type:`button`,children:r(`undo`)})})]},e.id))})]})]})}function ky(e,t){if(t===`new_folder`)return e(`new_folder`);if(t===`new_file`)return e(`new_file`);if(t===`new_shortcut`)return e(`new_shortcut`);if(t===`paste_text`)return e(`paste_text`);if(t===`paste_image`)return e(`paste_image`);let n=t.match(/^(Move|Copy|Delete) (\d+) item\(s\)$/);if(n){let t=n[1],r=Number(n[2]);return e(t===`move`?`move_count_items`:t===`copy`?`copy_count_items`:`delete_count_items`,{count:r})}let r=t.match(/^Compress (.+)$/);if(r)return`${e(`compress`)} ${r[1]}`;let i=t.match(/^Rename (.+)$/);return i?`${e(`rename`)} ${i[1]}`:t}function Ay({label:e}){return e.startsWith(`delete`)?(0,W.jsx)(ji,{size:13}):e.startsWith(`move`)||e.startsWith(`copy`)?(0,W.jsx)(va,{size:13}):e.startsWith(`rename`)?(0,W.jsx)(Qi,{size:13}):e.startsWith(`compress`)?(0,W.jsx)(Hi,{size:13}):e.startsWith(`new`)?(0,W.jsx)(yi,{size:13}):(0,W.jsx)(xi,{size:13})}var jy=C.div`
    position: relative;
    display: flex;
`,My=C.button`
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
`,Ny=C.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 390px;
    max-height: 440px;
    overflow: hidden;
    ${xo}
    ${we}
`,Py=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,Fy=C.span`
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
`,Iy=C.button`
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
`,Ly=C.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
`,Ry=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 12px;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);

    &:last-child {
        border-bottom: 0;
    }
`,zy=C.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
`,By=C.span`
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
`,Vy=C.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,Hy=C.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Uy=C.div`
    display: flex;
    justify-content: flex-end;
`,Wy=C.button`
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
`,Gy=C.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,Ky=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(Ky||{}),qy=[0,1],Jy=[1,0],Yy=[2,3],Xy=[3,2],Zy={L:qy,M:Jy,Q:Yy,H:Xy},Qy=/^\d*$/,$y=/^[A-Z0-9 $%*+./:-]*$/,eb=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,tb=1,nb=40,rb=3,ib=3,ab=40,ob=10,sb=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],cb=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],lb=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<tb||e>nb)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,Ky.Timing),this.setFunctionModule(e,6,e%2==0,Ky.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,db(r,e));this.setFunctionModule(8,7,db(r,6)),this.setFunctionModule(8,8,db(r,7)),this.setFunctionModule(7,8,db(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,db(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,db(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,db(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=db(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,Ky.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,Ky.Alignment)}setFunctionModule(e,t,n,r=Ky.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==Eb(t,n))throw RangeError(`Invalid argument`);let r=cb[n[0]][t],i=sb[n[0]][t],a=Math.floor(Tb(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=Db(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=Ob(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(Tb(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=db(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?(r++,r===5?e+=rb:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*ab),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*ab}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?(r++,r===5?e+=rb:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*ab),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*ab}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=ib)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*ob,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function ub(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function db(e,t){return!!(e>>>t&1)}var fb=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},pb=[1,10,12,14],mb=[2,9,11,13],hb=[4,8,16,16];function gb(e,t){return e[Math.floor((t+7)/17)+1]}function _b(e){let t=[];for(let n of e)ub(n,8,t);return new fb(hb,e.length,t)}function vb(e){if(!xb(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);ub(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new fb(pb,e.length,t)}function yb(e){if(!Sb(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=eb.indexOf(e.charAt(n))*45;r+=eb.indexOf(e.charAt(n+1)),ub(r,11,t)}return n<e.length&&ub(eb.indexOf(e.charAt(n)),6,t),new fb(mb,e.length,t)}function bb(e){return e===``?[]:xb(e)?[vb(e)]:Sb(e)?[yb(e)]:[_b(wb(e))]}function xb(e){return Qy.test(e)}function Sb(e){return $y.test(e)}function Cb(e,t){let n=0;for(let r of e){let e=gb(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function wb(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function Tb(e){if(e<tb||e>nb)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function Eb(e,t){return Math.floor(Tb(e)/8)-sb[t[0]][e]*cb[t[0]][e]}function Db(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=kb(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=kb(n,2)}return t}function Ob(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=kb(t,e))}return n}function kb(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function Ab(e,t,n=1,r=40,i=-1,a=!0){if(!(tb<=n&&n<=r&&r<=nb)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=Eb(o,t)*8,i=Cb(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[Jy,Yy,Xy])a&&s<=Eb(o,e)*8&&(t=e);let c=[];for(let t of e){ub(t.mode[0],4,c),ub(t.numChars,gb(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=Eb(o,t)*8;ub(0,Math.min(4,l-c.length),c),ub(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)ub(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new lb(o,t,u,i)}function jb(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?bb(e):Array.isArray(e)?[_b(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=Ab(c,Zy[n],i,a,o,r),u=Mb({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function Mb(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=Ky.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}function Nb(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function Pb(e,t={}){let n=jb(e,t),{pixelSize:r=10,whiteColor:i=`white`,blackColor:a=`black`}=t,o=n.size*r,s=n.size*r,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`,l=[];for(let e=0;e<n.size;e++)for(let t=0;t<n.size;t++){let i=t*r,a=e*r;n.data[e][t]&&l.push(`M${i},${a}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${Nb(i)}" width="${s}" height="${o}"/>`,c+=`<path fill="${Nb(a)}" d="${l.join(``)}"/>`,c+=`</svg>`,c}function Fb({currentFolder:e,open:t,onOpenChange:r,shortcut:i=``}){let a=O(),[o,s]=(0,B.useState)(null),[c,l]=(0,B.useState)(!1),u=(0,B.useRef)(null),d=r;(0,B.useEffect)(()=>{if(!t)return;let e=()=>void Hl().then(s,()=>void 0);e();let n=window.setInterval(e,2500),r=e=>{u.current?.contains(e.target)||d(!1)},i=()=>d(!1);return window.addEventListener(`pointerdown`,r),window.addEventListener(`blur`,i),()=>{window.clearInterval(n),window.removeEventListener(`pointerdown`,r),window.removeEventListener(`blur`,i)}},[t]),(0,B.useEffect)(()=>{let e=()=>void Hl().then(s,()=>void 0);e();let t=window.setInterval(e,5e3);return()=>window.clearInterval(t)},[]);let f=async e=>{l(!0);try{s(await e())}finally{l(!1)}},p=o?.shares.some(t=>n(t.path,e))??!1;return(0,W.jsxs)(Ib,{ref:u,children:[(0,W.jsxs)(Lb,{$active:t,"data-shortcut":i||void 0,onClick:()=>d(!t),title:a(`share_folders`),type:`button`,children:[(0,W.jsx)(fa,{size:15}),o&&o.shares.length>0&&(0,W.jsx)(ny,{children:o.shares.length>9?`9+`:o.shares.length})]}),t&&(0,W.jsxs)(Rb,{children:[(0,W.jsxs)(zb,{children:[(0,W.jsxs)(Bb,{children:[(0,W.jsx)(xa,{size:12}),a(`share`)]}),(0,W.jsx)(Vb,{onClick:()=>d(!1),title:a(`close`),type:`button`,children:(0,W.jsx)(Ni,{size:10})})]}),(0,W.jsxs)(Hb,{children:[(0,W.jsxs)(Ub,{children:[(0,W.jsx)(Ii,{size:15}),(0,W.jsxs)(`span`,{children:[(0,W.jsx)(`strong`,{children:o?.deviceName||a(`this_device`)}),(0,W.jsx)(Jb,{children:o?.fingerprint??``})]})]}),o?.shares.length===0&&(0,W.jsx)(Yb,{children:a(`no_folders_are_shared_yet`)}),o?.shares.map(e=>(0,W.jsxs)(Xb,{children:[(0,W.jsxs)(Zb,{children:[(0,W.jsx)(Qb,{title:e.path,children:e.name}),(0,W.jsx)(ex,{disabled:c,onClick:()=>void f(()=>Wl(e.id)),title:a(`stop_sharing`),type:`button`,children:(0,W.jsx)(Ni,{size:10})})]}),(0,W.jsx)($b,{title:e.path,children:e.path}),(0,W.jsxs)(tx,{children:[(0,W.jsxs)(nx,{$active:e.mode===`client`,onClick:()=>void f(()=>Gl(e.id,`client`)),title:a(`only_paired_devices_can_open_this_folder_in_the_app`),type:`button`,children:[(0,W.jsx)(Ii,{size:11}),a(`app`)]}),(0,W.jsxs)(nx,{$active:e.mode===`web`,onClick:()=>void f(()=>Gl(e.id,`web`)),title:a(`any_device_with_a_browser_can_open_this_folder`),type:`button`,children:[(0,W.jsx)(ma,{size:11}),a(`web`)]})]})]},e.id)),(0,W.jsxs)(rx,{disabled:c||e.length===0||p,onClick:()=>void f(()=>Ul(e,`client`)),title:p?a(`this_folder_is_already_shared`):e,type:`button`,children:[(0,W.jsx)(yi,{size:12}),a(`share_this_folder`)]}),o?.webRunning&&(0,W.jsxs)(ix,{children:[(0,W.jsxs)(ax,{children:[(0,W.jsx)(ma,{size:12}),a(`browser_access`)]}),(0,W.jsxs)(Gb,{children:[(0,W.jsx)(Kb,{children:o.urls.map(e=>(0,W.jsx)(ox,{onClick:()=>void se(e),type:`button`,children:e},e))}),o.preferredUrl&&(0,W.jsx)(Wb,{value:o.preferredUrl})]}),(0,W.jsx)(Jb,{children:a(`open_one_of_these_addresses_on_any_device_on_the_same_network`)})]})]})]})]})}var Ib=C.div`
    position: relative;
    display: flex;
`,Lb=C.button`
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
`,Rb=C.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 400px;
    max-height: min(560px, 78vh);
    overflow: hidden;
    ${xo}
    ${we}
`,zb=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,Bb=C.span`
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
`,Vb=C.button`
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
`,Hb=C.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-height: 0;
    overflow-y: auto;
    padding: 10px 12px 14px;
`,Ub=C.div`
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
`;function Wb({value:e}){let t=O(),n=(0,B.useMemo)(()=>Pb(e,{ecc:`M`,border:2,pixelSize:4,blackColor:`#000000`,whiteColor:`#ffffff`}),[e]);return(0,W.jsx)(qb,{dangerouslySetInnerHTML:{__html:n},role:`img`,title:t(`scan_the_code_to_open_this_share_on_a_phone`)})}var Gb=C.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,Kb=C.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,qb=C.div`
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
`,Jb=C.small`
    color: var(--text-muted);
    font-size: 10px;
    overflow-wrap: anywhere;
`,Yb=C.p`
    padding: 16px 8px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,Xb=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--bg-rgb), 0.34);
`,Zb=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,Qb=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,$b=C.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ex=C.button`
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
`,tx=C.div`
    display: flex;
    gap: 4px;
    margin-top: 3px;
`,nx=C.button`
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
`,rx=C.button`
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
`,ix=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-top: 4px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--accent-rgb), 0.06);
`,ax=C.span`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,ox=C.button`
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
`;function sx(){let e=O();return(0,W.jsx)(cx,{title:e(`always_applies_to_every_folder`),children:e(`global`)})}var cx=C.span`
    padding: 1px 6px;
    border: 1px solid rgba(148, 163, 184, 0.4);
    border-radius: 999px;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 400;
    letter-spacing: 0.04em;
    text-transform: none;
    color: var(--text-muted);
`;function lx({view:e,onChange:t,onColumns:n,showImages:r,onShowImages:i,disabled:a,open:o,onOpenChange:s,shortcut:c=``}){let l=O(),[u,d]=(0,B.useState)(!1),f=o??u,p=s??d,m=(0,B.useRef)(null);(0,B.useEffect)(()=>{if(!f)return;let e=()=>p(!1),t=e=>{m.current?.contains(e.target)||p(!1)},n=e=>{e.key===`Escape`&&p(!1)};return window.addEventListener(`pointerdown`,t),window.addEventListener(`blur`,e),window.addEventListener(`keydown`,n),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`blur`,e),window.removeEventListener(`keydown`,n)}},[f]),(0,B.useEffect)(()=>{a&&p(!1)},[a]);let h=e.columns,g=e=>{let t=new Set(h);t.has(e)?t.delete(e):t.add(e);let r=Cu.map(e=>e.id).filter(e=>t.has(e));t.has(`linkTarget`)&&r.push(`linkTarget`),n(r)};return(0,W.jsxs)(dx,{ref:m,children:[(0,W.jsx)(fx,{$active:f,"data-shortcut":c||void 0,disabled:a,onClick:()=>p(!f),title:l(`view`),type:`button`,children:e.mode===`grid`?(0,W.jsx)(Q,{size:14}):(0,W.jsx)(Ti,{size:14})}),f&&(0,W.jsxs)(px,{children:[(0,W.jsxs)(mx,{children:[(0,W.jsxs)(hx,{children:[(0,W.jsx)(wa,{size:12}),l(`view`)]}),(0,W.jsx)(gx,{onClick:()=>p(!1),title:l(`close`),type:`button`,children:(0,W.jsx)(Ni,{size:10})})]}),(0,W.jsxs)(_x,{children:[(0,W.jsxs)(yx,{children:[(0,W.jsxs)(bx,{$on:e.mode===`list`,onClick:()=>t({mode:`list`}),type:`button`,children:[(0,W.jsx)(Ti,{size:12}),` `,l(`list`)]}),(0,W.jsxs)(bx,{$on:e.mode===`grid`,onClick:()=>t({mode:`grid`}),type:`button`,children:[(0,W.jsx)(Q,{size:12}),` `,l(`grid`)]})]}),(0,W.jsxs)(vx,{children:[(0,W.jsxs)(wx,{children:[(0,W.jsxs)(Tx,{children:[(0,W.jsx)(Ti,{size:11}),l(`list_icon_size`),(0,W.jsxs)(Ex,{children:[e.iconSize,`px`]})]}),(0,W.jsx)(Dx,{$fill:ux(e.iconSize,16,48),"aria-label":l(`list_icon_size`),max:48,min:16,onChange:e=>t({iconSize:Number(e.target.value)}),step:2,type:`range`,value:e.iconSize})]}),(0,W.jsxs)(wx,{children:[(0,W.jsxs)(Tx,{children:[(0,W.jsx)(Q,{size:11}),l(`grid_size`),(0,W.jsxs)(Ex,{children:[e.gridSize,`px`]})]}),(0,W.jsx)(Dx,{$fill:ux(e.gridSize,100,260),"aria-label":l(`grid_size`),max:260,min:100,onChange:e=>t({gridSize:Number(e.target.value)}),step:4,type:`range`,value:e.gridSize})]})]}),(0,W.jsxs)(vx,{children:[(0,W.jsxs)(xx,{children:[(0,W.jsxs)(Sx,{children:[(0,W.jsx)(Ca,{size:11}),l(`columns`)]}),(0,W.jsx)(sx,{}),(0,W.jsx)(Cx,{onClick:()=>window.dispatchEvent(new Event(`yafm.reset-column-widths`)),title:l(`reset_column_widths`),type:`button`,children:l(`reset_widths`)})]}),(0,W.jsxs)(Ox,{children:[Cu.map(e=>(0,W.jsxs)(kx,{children:[(0,W.jsx)(`input`,{checked:h.includes(e.id),onChange:()=>g(e.id),type:`checkbox`}),(0,W.jsx)(`span`,{children:l(e.label)})]},e.id)),(0,W.jsxs)(kx,{$wide:!0,children:[(0,W.jsx)(`input`,{checked:h.includes(`linkTarget`),onChange:()=>g(`linkTarget`),type:`checkbox`}),(0,W.jsx)(`span`,{children:l(`link_target_after_the_name`)})]})]})]}),(0,W.jsxs)(vx,{children:[(0,W.jsxs)(xx,{children:[(0,W.jsxs)(Sx,{children:[(0,W.jsx)(Pi,{size:11}),l(`preview_panel`)]}),(0,W.jsx)(sx,{})]}),(0,W.jsxs)(kx,{children:[(0,W.jsx)(`input`,{checked:r,onChange:()=>i(!r),type:`checkbox`}),(0,W.jsx)(`span`,{children:l(`preview_under_the_list`)})]})]})]})]})]})}var ux=(e,t,n)=>Math.min(100,Math.max(0,(e-t)/(n-t)*100)),dx=C.div`
    position: relative;
    display: flex;
    height: 100%;
`,fx=C.button`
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

    &:disabled {
        background: transparent;
        opacity: 0.4;
        cursor: default;
    }
`,px=C.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 320px;
    max-height: min(600px, calc(100vh - 60px));
    overflow: hidden;
    ${xo}
    ${we}
`,mx=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
    flex-shrink: 0;
`,hx=C.span`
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
`,gx=C.button`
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
`,_x=C.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    min-height: 0;
    overflow-y: auto;
    padding: 10px 12px 12px;
`,vx=C.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--bg-rgb), 0.34);
`,yx=C.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,bx=C.button`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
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

    svg {
        flex-shrink: 0;
        color: ${({$on:e})=>e?`var(--accent-primary)`:`currentColor`};
    }

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }
`,xx=C.div`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 1px;
`,Sx=C.span`
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--text-muted);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,Cx=C.button`
    margin-left: auto;
    padding: 2px 8px;
    border: 1px solid var(--border-color);
    border-radius: 999px;
    background: transparent;
    color: var(--text-muted);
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
`,wx=C.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,Tx=C.span`
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--text-secondary);
    font-size: 11px;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,Ex=C.span`
    margin-left: auto;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
`,Dx=C.input`
    width: 100%;
    height: 14px;
    margin: 0;
    background: transparent;
    cursor: pointer;
    appearance: none;
    -webkit-appearance: none;

    &::-webkit-slider-runnable-track {
        height: 4px;
        border-radius: 999px;
        background: linear-gradient(
            to right,
            var(--accent-primary) 0%,
            var(--accent-primary) ${({$fill:e})=>e}%,
            rgba(var(--accent-rgb), 0.26) ${({$fill:e})=>e}%,
            rgba(var(--accent-rgb), 0.26) 100%
        );
    }

    &::-webkit-slider-thumb {
        appearance: none;
        -webkit-appearance: none;
        width: 12px;
        height: 12px;
        margin-top: -4px;
        border: 0;
        border-radius: 50%;
        background: var(--accent-primary);
        box-shadow: 0 0 0 3px rgba(var(--accent-rgb), 0.18), 0 1px 3px rgba(2, 6, 23, 0.5);
        transition: box-shadow 130ms ease;
    }

    &:hover::-webkit-slider-thumb {
        box-shadow: 0 0 0 4px rgba(var(--accent-rgb), 0.24), 0 1px 3px rgba(2, 6, 23, 0.5);
    }

    &:focus-visible {
        outline: none;

        &::-webkit-slider-thumb {
            box-shadow: 0 0 0 4px rgba(var(--accent-rgb), 0.32);
        }
    }
`,Ox=C.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2px 6px;
`,kx=C.label`
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
    padding: 4px 5px;
    border-radius: var(--radius-sm);
    color: var(--text-secondary);
    font-size: 11px;
    cursor: pointer;
    transition: background 120ms ease, color 120ms ease;
    ${({$wide:e})=>e?`grid-column: 1 / -1;`:``}

    span {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    input {
        display: grid;
        flex-shrink: 0;
        place-items: center;
        width: 14px;
        height: 14px;
        margin: 0;
        border: 1px solid var(--border-color-hover);
        border-radius: 4px;
        background: rgba(var(--bg-rgb), 0.55);
        cursor: pointer;
        transition: background 120ms ease, border-color 120ms ease;
        appearance: none;
        -webkit-appearance: none;

        &::after {
            content: "";
            width: 7px;
            height: 4px;
            border-bottom: 1.7px solid var(--selection-ink, #fff);
            border-left: 1.7px solid var(--selection-ink, #fff);
            opacity: 0;
            transform: rotate(-45deg) translateY(-1px);
        }

        &:checked {
            border-color: var(--accent-primary);
            background: var(--accent-primary);

            &::after {
                opacity: 1;
            }
        }

        &:focus-visible {
            outline: 2px solid var(--border-color-focus);
            outline-offset: 1px;
        }
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }
`,Ax=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`M6.5 2 3.5 5l3 3`})}),jx=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`M3.5 2 6.5 5l-3 3`})}),Mx=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.3,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`m2 2 6 6M8 2 2 8`})}),Nx=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,strokeLinecap:`round`,...e,children:(0,W.jsx)(`path`,{d:`M2 5h6`})}),Px=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:(0,W.jsx)(`rect`,{height:6,width:6,x:2,y:2})}),Fx=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:[(0,W.jsx)(`rect`,{height:6,width:6,x:3,y:1}),(0,W.jsx)(`rect`,{height:6,width:6,x:1,y:3})]});function Ix({tabs:e,activeId:t,closedTabs:n,onRestoreClosed:r,onSelect:i,onClose:a,onNewTab:o,onReorder:s,onTransferToTab:c,view:l,onViewChange:u,onColumns:d,showImages:f,onShowImages:p,tasks:m,onClearTasks:h,onCancelTask:g,activityOpen:_,onActivityOpenChange:v,panel:y,onPanelChange:b,trayCount:x,trayVisible:S,onToggleTray:C,split:w,canSplit:T,onToggleSplit:E,details:D,canDetails:ee,onToggleDetails:te,shortcuts:ne,currentFolder:re,groups:ie=[],selectedTabs:ae,onToggleGroup:oe,onTabContextMenu:A,onGroupContextMenu:se,onTabSelect:j,onReorderGroup:le,onReorderToEnd:ue,onReorderGroupToEnd:de,savedGroups:fe=[],onRestoreSavedGroup:pe,onOpenHistory:me}){let he=O(),ge=k(),_e=ce(),[ve,ye]=(0,B.useState)({left:!1,right:!1}),[M,be]=(0,B.useState)(null),[N,xe]=(0,B.useState)(null),[Se,Ce]=(0,B.useState)(null),[we,Te]=(0,B.useState)(null),[Ee,De]=(0,B.useState)(`before`),[P,Oe]=(0,B.useState)(null),[ke,Ae]=(0,B.useState)(null),F=(0,B.useRef)(null),je=(0,B.useRef)(null),I=(0,B.useRef)(null),Me=(0,B.useCallback)(()=>{let e=je.current;if(!e)return;let t=e.scrollLeft>1,n=e.scrollLeft+e.clientWidth<e.scrollWidth-1;ye(e=>e.left===t&&e.right===n?e:{left:t,right:n})},[]);(0,B.useEffect)(()=>{Me();let e=je.current;if(!e)return;let t=new ResizeObserver(Me);return t.observe(e),()=>t.disconnect()},[Me,e.length]),(0,B.useEffect)(()=>()=>{F.current&&window.clearTimeout(F.current.timer)},[]),(0,B.useEffect)(()=>{I.current?.scrollIntoView({behavior:`smooth`,block:`nearest`,inline:`nearest`})},[t]);let Ne=e=>je.current?.scrollBy({left:e,behavior:`smooth`}),Pe=()=>{F.current&&window.clearTimeout(F.current.timer),F.current=null,Te(null)},Fe=(0,B.useRef)(void 0),Ie=()=>{window.clearTimeout(Fe.current),Fe.current=void 0,Ce(null)},Le=()=>{P||(window.clearTimeout(Fe.current),Fe.current=window.setTimeout(()=>Ce(null),160))},Re=()=>{window.clearTimeout(Fe.current),Fe.current=void 0},L=(e,t)=>{if(!e.collapsed)return;let n=t.getBoundingClientRect();Ce({id:e.id,left:Math.max(8,Math.min(n.left,window.innerWidth-288)),top:n.bottom+5})};(0,B.useEffect)(()=>()=>window.clearTimeout(Fe.current),[]),(0,B.useEffect)(()=>{Se&&!ie.find(e=>e.id===Se.id)?.collapsed&&Ce(null)},[ie,Se]);let ze=e=>e.groupId?ie.find(t=>t.id===e.groupId):void 0,Be=[],Ve=new Map;for(let n of e){let e=ze(n);if(!e){Be.push({kind:`tab`,tab:n});continue}let r=Ve.get(e.id);r||(r={kind:`group`,group:e,tabs:[]},Ve.set(e.id,r),Be.push(r)),e.collapsed&&n.id!==t||r.tabs.push(n)}let He=e=>(0,W.jsxs)($x,{$active:e.id===t,$dragging:M===e.id,$dropTarget:we===e.id,$dropAfter:Ee===`after`,$pinned:!!e.pinned,$selected:ae?.has(e.id)??!1,$split:!!e.split,draggable:!0,onDragEnter:t=>{if(!dl(t.dataTransfer)||!Lx(e)||(t.preventDefault(),F.current?.id===e.id))return;Pe(),Te(e.id);let n=window.setTimeout(()=>{i(e.id),F.current=null},500);F.current={id:e.id,timer:n}},onDragLeave:t=>{let n=t.relatedTarget;n instanceof Node&&t.currentTarget.contains(n)||(F.current?.id===e.id||we===e.id)&&Pe()},onDragEnd:()=>{be(null),Pe()},onDragOver:t=>{if(N||M){if(e.id!==M&&e.groupId!==N){let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2?`after`:`before`;(we!==e.id||Ee!==r)&&(Te(e.id),De(r))}t.preventDefault()}else dl(t.dataTransfer)&&Lx(e)&&(t.preventDefault(),t.dataTransfer.dropEffect=t.ctrlKey?`copy`:`move`)},onDragStart:()=>be(e.id),onDrop:t=>{t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2;if(N)le?.(N,e.id,r),xe(null);else if(M)s(M,e.id,r,e.groupId??null);else if(Lx(e)&&dl(t.dataTransfer)){let{paths:n,move:r}=fl(t);n.length>0&&(i(e.id),c(n,e.path,!t.ctrlKey&&r))}be(null),Pe()},onClick:t=>{j?j(e.id,t):i(e.id)},onContextMenu:t=>{t.preventDefault(),A?.(e.id,t.clientX,t.clientY)},ref:e.id===t?I:void 0,title:e.path||e.title,type:`button`,children:[(0,W.jsx)(Rx,{tab:e}),!e.pinned&&(0,W.jsx)(eS,{children:e.title}),!e.pinned&&e.partner&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(tS,{children:`|`}),(0,W.jsx)(zx,{place:e.partner.place}),(0,W.jsx)(eS,{children:e.partner.title})]}),!e.pinned&&(0,W.jsx)(nS,{"data-shortcut":U(ne.closeTab),onClick:t=>{t.stopPropagation(),a(e.id)},title:he(`close_tab`),children:(0,W.jsx)(Mx,{})})]},e.id),Ue={onDragOver:e=>{(M||N)&&e.preventDefault()},onDrop:e=>{(M||N)&&(e.preventDefault(),N?(de?.(N),xe(null)):M&&(ue?.(M),be(null),Pe()))}};return(0,W.jsxs)(Bx,{children:[(0,W.jsx)(Vx,{children:(0,W.jsx)(Ii,{size:19})}),(0,W.jsxs)(Hx,{children:[ve.left&&(0,W.jsx)(Qx,{onClick:()=>Ne(-180),title:he(`scroll_tabs_left`),type:`button`,children:(0,W.jsx)(Ax,{})}),(0,W.jsx)(Ux,{onScroll:Me,onWheel:e=>{let t=je.current;!t||t.scrollWidth<=t.clientWidth||t.scrollBy({left:e.deltaY||e.deltaX,behavior:`smooth`})},ref:je,children:Be.map(t=>t.kind===`group`?(0,W.jsxs)(Wx,{$color:t.group.color,children:[(0,W.jsxs)(Gx,{$collapsed:t.group.collapsed,draggable:!0,onClick:()=>{Ie(),oe?.(t.group.id)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),Ie(),se?.(t.group.id,e.clientX,e.clientY)},onDragEnd:()=>xe(null),onDragOver:e=>{(N&&N!==t.group.id||M)&&e.preventDefault()},onDragStart:e=>{xe(t.group.id),e.dataTransfer.effectAllowed=`move`},onDrop:n=>{let r=e.filter(e=>e.groupId===t.group.id),i=n.currentTarget.getBoundingClientRect(),a=n.clientX>i.left+i.width/2,o=a?r[r.length-1]:r[0];if(N){if(N===t.group.id)return;n.preventDefault(),o&&le?.(N,o.id,a),xe(null)}else M&&!r.some(e=>e.id===M)&&(n.preventDefault(),o&&s(M,o.id,a,t.group.id),be(null))},onPointerEnter:e=>L(t.group,e.currentTarget),onPointerLeave:Le,title:t.group.collapsed?he(`expand_group`):he(`collapse_group`),type:`button`,children:[(0,W.jsx)(Kx,{style:{background:t.group.color}}),(0,W.jsx)(qx,{children:t.group.name}),(0,W.jsx)(Jx,{children:t.group.count}),(0,W.jsx)(Yx,{$collapsed:t.group.collapsed,children:(0,W.jsx)(jx,{})})]}),t.tabs.map(He)]},`group-${t.group.id}`):He(t.tab))}),ve.right&&(0,W.jsx)(Qx,{onClick:()=>Ne(180),title:he(`scroll_tabs_right`),type:`button`,children:(0,W.jsx)(jx,{})}),(0,W.jsx)(iS,{"data-shortcut":U(ne.newTab),onClick:o,title:he(`new_tab`),type:`button`,children:(0,W.jsx)(yi,{size:13})}),(0,W.jsx)(rS,{...Ue})]}),Se&&(()=>{let t=ie.find(e=>e.id===Se.id),n=t?e.filter(e=>e.groupId===t.id):[];return!t||n.length===0?null:(0,bo.createPortal)((0,W.jsx)(Xx,{onPointerEnter:Re,onPointerLeave:Le,style:{left:Se.left,top:Se.top},children:n.map(e=>(0,W.jsxs)(Zx,{$drop:ke?.id===e.id?ke.after?`after`:`before`:null,$dragging:P===e.id,draggable:!0,onClick:()=>{Ie(),i(e.id)},onDragEnd:()=>{Oe(null),Ae(null)},onDragOver:t=>{if(!P||P===e.id)return;t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientY>n.top+n.height/2;(ke?.id!==e.id||ke.after!==r)&&Ae({id:e.id,after:r}),Re()},onDragStart:t=>{Oe(e.id),t.dataTransfer.effectAllowed=`move`,Re()},onDrop:n=>{if(!P||P===e.id)return;n.preventDefault();let r=n.currentTarget.getBoundingClientRect();s(P,e.id,n.clientY>r.top+r.height/2,t.id),Oe(null),Ae(null),Re()},type:`button`,children:[(0,W.jsx)(Rx,{tab:e}),(0,W.jsx)(`span`,{children:e.title})]},e.id))}),document.body)})(),(0,W.jsx)(aS,{..._e,...Ue}),(0,W.jsxs)(oS,{children:[(0,W.jsx)(cS,{$active:w,"data-shortcut":U(ne.splitView),disabled:!T,onClick:E,title:he(w?`close_split_view`:`split_view`),type:`button`,children:(0,W.jsx)(Ca,{size:15})}),(0,W.jsx)(cS,{$active:D,"data-shortcut":U(ne.detailsPanel),disabled:!ee,onClick:te,title:he(D?`hide_details_panel`:`show_details_panel`),type:`button`,children:(0,W.jsx)(wa,{size:15})}),(0,W.jsxs)(sS,{$active:S,"data-shortcut":U(ne.fileTray),onClick:C,title:he(S?`hide_file_tray`:`show_file_tray`),type:`button`,children:[(0,W.jsx)(pa,{size:14}),x>0&&(0,W.jsx)(ny,{children:x>9?`9+`:x})]}),(0,W.jsx)(Pv,{tabs:e,groups:ie,savedGroups:fe,onSelect:e=>i(e),onRestoreGroup:e=>pe?.(e),onOpenHistory:e=>me?.(e),open:y===`tabs`,onOpenChange:e=>b(e?`tabs`:null)}),(0,W.jsx)(xv,{onRestore:r,tabs:n,open:y===`closedTabs`,onOpenChange:e=>b(e?`closedTabs`:null),shortcut:U(ne.closedTabsPanel)}),(0,W.jsx)(Oy,{open:y===`history`,onOpenChange:e=>b(e?`history`:null),shortcut:U(ne.historyPanel)}),(0,W.jsx)(Fb,{currentFolder:re,open:y===`share`,onOpenChange:e=>b(e?`share`:null),shortcut:U(ne.sharePanel)}),(0,W.jsx)(ry,{tasks:m,onClear:h,onCancel:g,open:_,onOpenChange:v,shortcut:U(ne.statusCenter)}),(0,W.jsx)(lx,{disabled:e.find(e=>e.id===t)?.kind!==`files`,onChange:u,onColumns:d,onShowImages:p,showImages:f,view:l,open:y===`view`,onOpenChange:e=>b(e?`view`:null),shortcut:U(ne.viewMenu)}),(0,W.jsx)(lS,{onClick:ge.minimize,title:he(`minimize`),type:`button`,children:(0,W.jsx)(Nx,{})}),(0,W.jsx)(lS,{onClick:ge.toggleMaximize,title:ge.maximized?he(`restore`):he(`maximize`),type:`button`,children:ge.maximized?(0,W.jsx)(Fx,{}):(0,W.jsx)(Px,{})}),(0,W.jsx)(uS,{onClick:ge.close,title:he(`close`),type:`button`,children:(0,W.jsx)(Mx,{})})]})]})}function Lx(e){return e.kind===`files`&&(!y(e.path)||x(e.path))}function Rx({tab:e}){switch(e.kind){case`home`:return(0,W.jsx)(fi,{size:13});case`settings`:return(0,W.jsx)(Ci,{size:13});case`recycle`:return(0,W.jsx)(ji,{size:13});default:return e.archive?(0,W.jsx)(Hi,{size:13}):(0,W.jsx)(zx,{place:e.place})}}function zx({place:e}){return e?(0,W.jsx)(lc,{place:e,size:13}):(0,W.jsx)(pi,{size:13})}var Bx=C.header`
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
`,Vx=C.span`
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
`,Hx=C.div`
    display: flex;
    align-items: flex-end;
    gap: 4px;
    min-width: 0;
    flex: 0 1 auto;
    margin-left: 10px;
    padding-top: 5px;
`,Ux=C.div`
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
`,Wx=C.div`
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
`,Gx=C.button`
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
`,Kx=C.span`
    width: 8px;
    height: 8px;
    flex-shrink: 0;
    border-radius: 50%;
`,qx=C.span`
    max-width: 92px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Jx=C.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,Yx=C.span`
    display: grid;
    place-items: center;
    transform: rotate(${({$collapsed:e})=>e?`0deg`:`90deg`});
    transition: transform 120ms ease;

    svg {
        width: 9px;
        height: 9px;
        stroke-width: 1.4;
    }
`,Xx=C.div`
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
    ${Ue}
`,Zx=C.button`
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
`,Qx=C.button`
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
`,$x=C.button`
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
`,eS=C.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
`,tS=C.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    opacity: 0.7;
`,nS=C.span`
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
`,rS=C.div`
    flex: 1;
    min-width: 12px;
    align-self: stretch;
`,iS=C.button`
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
`,aS=C.div`
    flex: 1;
    min-width: 28px;
`,oS=C.div`
    display: flex;
    flex-shrink: 0;
`,sS=C.button`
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
`,cS=C.button`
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
`,lS=C.button`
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
`,uS=C(lS)`
    &:hover {
        background: #e81123;
        color: #fff;
    }
`;function dS(){let[e,t]=(0,B.useState)(null),n=(0,B.useRef)(null),r=(0,B.useRef)(void 0);return(0,B.useEffect)(()=>{let e=()=>{window.clearTimeout(r.current),r.current=void 0},i=()=>{e(),n.current=null,t(null)},a=e=>{let t=e.getAttribute(`title`);t!==null&&(e.setAttribute(`data-tooltip`,t),e.removeAttribute(`title`))},o=e=>{a(e),e.querySelectorAll(`[title]`).forEach(a)},s=new MutationObserver(e=>{for(let t of e)t.type===`attributes`?t.target instanceof Element&&a(t.target):t.addedNodes.forEach(e=>{e instanceof Element&&o(e)})});s.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:[`title`],childList:!0}),document.querySelectorAll(`[title]`).forEach(a);let c=e=>e instanceof Element?e.closest(`[data-tooltip]`):null,l=(i,a)=>{let o=i.getAttribute(`data-tooltip`)??``;if(o.length===0)return;let s=i.dataset.shortcut??``;n.current=i;let c=()=>{if(n.current!==i)return;let e=i.getBoundingClientRect();t({text:o,shortcut:s,center:e.left+e.width/2,top:e.top,bottom:e.bottom})};e(),a?c():r.current=window.setTimeout(c,350)},u=e=>{let t=c(e.target);t!==n.current&&(i(),t&&l(t,!1))},d=e=>{let t=n.current;t&&(e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||i())},f=e=>{let t=c(e.target);t&&t!==n.current&&(i(),l(t,!0))},p=()=>i();return window.addEventListener(`pointerover`,u),window.addEventListener(`pointerout`,d),window.addEventListener(`focusin`,f),window.addEventListener(`focusout`,p),window.addEventListener(`pointerdown`,i,!0),window.addEventListener(`blur`,i),window.addEventListener(`scroll`,i,!0),window.addEventListener(`resize`,i),()=>{s.disconnect(),i(),window.removeEventListener(`pointerover`,u),window.removeEventListener(`pointerout`,d),window.removeEventListener(`focusin`,f),window.removeEventListener(`focusout`,p),window.removeEventListener(`pointerdown`,i,!0),window.removeEventListener(`blur`,i),window.removeEventListener(`scroll`,i,!0),window.removeEventListener(`resize`,i)}},[]),e?(0,bo.createPortal)((0,W.jsx)(fS,{tooltip:e}),document.body):null}function fS({tooltip:e}){let t=(0,B.useRef)(null),[n,r]=(0,B.useState)(()=>Math.max(8,e.center-120)),[i,a]=(0,B.useState)(()=>e.bottom+6);return(0,B.useLayoutEffect)(()=>{let n=t.current;if(!n)return;let i=n.getBoundingClientRect(),o=Math.max(8,window.innerWidth-i.width-8),s=e.bottom+6;r(Math.max(8,Math.min(e.center-i.width/2,o))),a(s+i.height<=window.innerHeight-8?s:Math.max(8,e.top-i.height-6))},[e]),(0,W.jsxs)(pS,{ref:t,role:`tooltip`,style:{left:n,top:i},children:[(0,W.jsx)(mS,{children:e.text}),e.shortcut&&(0,W.jsx)(hS,{children:e.shortcut})]})}var pS=C.div`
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
    ${ze}
`,mS=C.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 11px;
    line-height: 1.45;
`,hS=C.kbd`
    flex-shrink: 0;
    padding: 2px 6px;
    border: 1px solid var(--border-color-hover);
    border-radius: 4px;
    background: var(--bg-input);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    white-space: nowrap;
`,gS=[{id:`ui`,label:`interface`,sample:`Yet Another File Manager`,variable:`--font-sans`,fallback:`Inter`},{id:`title`,label:`titles`,sample:`Overview · Settings`,variable:`--font-title`,fallback:`interface`},{id:`names`,label:`file_names`,sample:`holiday-photo.jpg`,variable:`--font-names`,fallback:`interface`},{id:`details`,label:`details_panel`,sample:`Size · Modified · Attributes`,variable:`--font-details`,fallback:`interface`},{id:`path`,label:`address_bar`,sample:`C:\\Users\\me\\Documents`,variable:`--font-path`,fallback:`monospace`},{id:`mono`,label:`monospace`,sample:`const answer = 42;`,variable:`--font-mono`,fallback:`JetBrains Mono`},{id:`preview`,label:`text_preview`,sample:`The quick brown fox jumps over the lazy dog.`,variable:`--font-preview`,fallback:`monospace`}];function _S(e){return`"${e.replaceAll(`"`,``)}"`}function vS(e){let t=document.documentElement.style;for(let n of gS){let r=e?.[n.id]?.trim();r?t.setProperty(n.variable,`${_S(r)}, var(--font-cjk)`):t.removeProperty(n.variable)}}async function yS(){return E.available?(await E.request(`app.fonts`)).fonts??[]:[]}function bS({deviceName:e,code:t,onAccept:n,onReject:r}){let i=O(),a=(0,B.useRef)(null);return(0,B.useEffect)(()=>{a.current?.focus();let e=e=>{e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[n,r]),(0,bo.createPortal)((0,W.jsx)(xS,{children:(0,W.jsxs)(SS,{role:`alertdialog`,"aria-modal":`true`,children:[(0,W.jsxs)(CS,{children:[(0,W.jsx)(fa,{size:15}),i(`pair_for_sharing`)]}),(0,W.jsx)(wS,{children:i(`device_wants_to_pair_with_this_device_for_sharing_folders`,{device:e})}),(0,W.jsx)(TS,{children:t}),(0,W.jsx)(ES,{children:i(`check_that_the_other_device_shows_the_same_code_before_accepting`)}),(0,W.jsxs)(DS,{children:[(0,W.jsx)(OS,{onClick:r,type:`button`,children:i(`reject`)}),(0,W.jsx)(kS,{onClick:n,ref:a,type:`button`,children:i(`accept`)})]})]})}),document.body)}var xS=C.div`
    position: fixed;
    inset: 0;
    z-index: 4500;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.68);
    backdrop-filter: blur(6px);
    ${ze}
`,SS=C.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(420px, 92vw);
    padding: 18px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-elevated);
    box-shadow: var(--shadow-panel);
    ${Be}
`,CS=C.h2`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;

    svg {
        color: var(--accent-primary);
    }
`,wS=C.p`
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.6;
`,TS=C.div`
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
`,ES=C.p`
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,DS=C.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 4px;
`,OS=C.button`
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
`,kS=C(OS)`
    border-color: transparent;
    background: var(--accent-primary);
    color: #fff;

    &:hover {
        background: var(--accent-primary);
        color: #fff;
        filter: brightness(1.08);
    }
`,AS=new Map;function jS(e,t){let n=[],r=t;for(;r&&r!==e;){let e=r.parentElement;if(!e)return``;n.push(`${r.tagName}:${Array.prototype.indexOf.call(e.children,r)}`),r=e}return n.reverse().join(`/`)}function MS(e,t){if(t.length===0)return null;let n=e;for(let e of t.split(`/`)){let[t,r]=e.split(`:`),i=n?.children[Number(r)];if(!i||i.tagName!==t)return null;n=i}return n instanceof HTMLElement?n:null}function NS(e,t,n){if(!(t instanceof HTMLElement)||!e.contains(t))return;let r=jS(e,t);if(r.length===0)return;let i=AS.get(n);i||(i=new Map,AS.set(n,i)),t.scrollTop===0&&t.scrollLeft===0?i.delete(r):i.set(r,{top:t.scrollTop,left:t.scrollLeft})}function PS(e){AS.delete(e)}function FS(e,t){let n=AS.get(t);if(!n||n.size===0)return()=>void 0;let r=new Map(n),i=new Set,a=Date.now()+15e3,o=!1,s=()=>{o=!0;for(let e of i)window.clearTimeout(e);i.clear(),e.removeEventListener(`wheel`,s,!0),e.removeEventListener(`pointerdown`,s,!0),e.removeEventListener(`touchstart`,s,!0),e.removeEventListener(`keydown`,s,!0)},c=()=>{if(o)return;let t=!1;for(let[n,i]of r){let r=MS(e,n);if(!r){t=!0;continue}let a=Math.max(0,r.scrollHeight-r.clientHeight),o=Math.min(i.top,a);Math.abs(r.scrollTop-o)>1&&(r.scrollTop=o),i.left>0&&(r.scrollLeft=i.left),a<i.top&&(t=!0)}if(t&&Date.now()<a){let e=window.setTimeout(()=>{i.delete(e),c()},250);i.add(e)}};return e.addEventListener(`wheel`,s,{capture:!0,passive:!0}),e.addEventListener(`pointerdown`,s,{capture:!0,passive:!0}),e.addEventListener(`touchstart`,s,{capture:!0,passive:!0}),e.addEventListener(`keydown`,s,!0),c(),s}var IS=C.button`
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
`,LS=C.span`
    width: 1px;
    height: 20px;
    margin: 0 3px;
    background: var(--border-color);
`,RS=`modulepreload`,zS=function(e){return`/`+e},BS={},VS=function(e){return e.pathname.endsWith(`.css`)},HS=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},US=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=zS(t,n);let r=s(t),i=VS(r);return HS(BS,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:RS,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},WS=(0,B.lazy)(()=>US(()=>import(`./OverviewView-CcBukRfA.js`).then(e=>e.n).then(e=>({default:e.OverviewView})),__vite__mapDeps([0,1,2,3,4,5,6]))),GS=(0,B.lazy)(()=>US(()=>import(`./SettingsView-DimWVNUp.js`).then(e=>({default:e.SettingsView})),__vite__mapDeps([7,1,3,4,2,5]))),KS=(0,B.lazy)(()=>US(()=>import(`./GalleryView-E7zBhYA6.js`).then(e=>e.n).then(e=>({default:e.GalleryView})),__vite__mapDeps([8,1,3,4,2]))),qS=(0,B.lazy)(()=>US(()=>import(`./RecycleView-Dc5O363Q.js`).then(e=>({default:e.RecycleView})),__vite__mapDeps([9,1,3,4,2,5]))),JS=(0,B.lazy)(()=>US(()=>import(`./HistoryView-CcE5G2zi.js`).then(e=>({default:e.HistoryView})),__vite__mapDeps([10,1,3,4,2,6]))),YS=0,XS=new Set;function ZS(e){XS.add(e),E.send({type:`app.navigate.done`,payload:{path:e}})}var QS=20,$S=[`#4f8cff`,`#a855f7`,`#ec4899`,`#ef4444`,`#f59e0b`,`#22c55e`,`#14b8a6`,`#94a3b8`],eC=[`blue`,`purple`,`pink`,`red`,`orange`,`yellow`,`green`,`teal`];function tC(){return`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}var nC=4e3,rC=2e4,iC=[{value:`0`,label:`auto`},{value:`932`,label:`japanese_cp932`},{value:`936`,label:`simplified_chinese_cp936`},{value:`950`,label:`traditional_chinese_cp950`},{value:`949`,label:`korean_cp949`},{value:`1252`,label:`western_cp1252`},{value:`1250`,label:`central_european_cp1250`},{value:`1251`,label:`cyrillic_cp1251`},{value:`866`,label:`russian_dos_cp866`},{value:`1254`,label:`turkish_cp1254`},{value:`1253`,label:`greek_cp1253`},{value:`1256`,label:`arabic_cp1256`},{value:`1255`,label:`hebrew_cp1255`},{value:`1257`,label:`baltic_cp1257`},{value:`874`,label:`thai_cp874`},{value:`65001`,label:`utf_8`}];function aC(e){return e.history[e.index]??$p(`home`)}function oC(e){return em(aC(e))??`files`}function sC(e){let t=aC(e);return em(t)?``:e.listing?.path||t}function cC(e){let t=e.tabs.find(t=>t.id===e.activeId);return e.activePane!==`secondary`||!t?.splitWith||oC(t)!==`files`?e.activeId:e.tabs.find(e=>e.id===t.splitWith)?.id??e.activeId}function lC(e){return{x:Math.max(0,Math.min(e.x,window.innerWidth-320)),y:Math.max(38,Math.min(e.y,window.innerHeight-100))}}function uC(e,t){return{mode:e.view?.mode??t.mode,iconSize:e.view?.iconSize||t.iconSize||I().iconSize,gridSize:e.view?.gridSize||t.gridSize||I().gridSize,sort:e.view?.sort??I().sort,sortDescending:e.view?.sortDescending??I().sortDescending,columns:t.columns??I().columns??[]}}function dC(e=$p(`home`)){return YS+=1,{id:`tab-${YS}`,listing:null,loading:!em(e),error:null,history:[e],index:0,fresh:!0,view:null}}function fC(e){return e instanceof Error?e.message:String(e)}function pC(e){let t=Rl(e);if(t){if(t.path.length===0)return null;let e=t.path.split(`/`).slice(0,-1).join(`/`);return zl(t.deviceId,t.shareId,e)}let n=e.replace(/[\\/]+$/,``);if(n.length===0)return null;let r=Math.max(n.lastIndexOf(`\\`),n.lastIndexOf(`/`));return r<0?null:r===2&&n[1]===`:`?`${n.slice(0,2)}\\`:n.slice(0,r)}function mC(e){let t=v(e),n=t.toLowerCase(),r=[`.tar.gz`,`.tar.bz2`,`.tar.xz`].find(e=>n.endsWith(e));if(r)return t.slice(0,-r.length);let i=t.lastIndexOf(`.`);return i>0?t.slice(0,i):t}function hC(e){return y(e)?tt(e):void 0}function gC(e,t){let n=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0);return b(e,t.entries.length,`k_1_item_size`,`count_items_size`,{size:h(n)})}function _C(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function vC(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function yC(){let e=O(),[t,r]=(0,B.useState)(()=>[dC()]),[o,c]=(0,B.useState)(()=>t[0].id),[u,d]=(0,B.useState)(()=>new Set([t[0].id])),f=(0,B.useRef)(t[0].id),[m,h]=(0,B.useState)([]),[C,w]=(0,B.useState)([]),[T,D]=(0,B.useState)(null),[k,ee]=(0,B.useState)(null),[re,ie]=(0,B.useState)(null),[oe,se]=(0,B.useState)(()=>{let e=to(`yafm.split.ratio`,.5);return e>=.2&&e<=.8?e:.5}),[ce,ue]=(0,B.useState)([]),[fe,_e]=(0,B.useState)([]),[ye,Se]=(0,B.useState)(null),[Ce,we]=(0,B.useState)(null),[P,Oe]=(0,B.useState)(null),je=j(),Me=st(),[Ne,Pe]=(0,B.useState)(null);(0,B.useEffect)(()=>(Ct(e=>Pe(e)),()=>Ct(null)),[]),(0,B.useEffect)(()=>{if(!Ne)return;let t=null,n=!0;return ln(Ne.move?`move`:`copy`,e(`copy_conflicts`)).then(e=>{n?t=e:un(e)},()=>void 0),()=>{n=!1,un(t)}},[Ne]);let[L,ze]=(0,B.useState)(kn),[Be,Ve]=(0,B.useState)(0),[Ue,We]=(0,B.useState)(0),[Ge,qe]=(0,B.useState)(0),[Ye,nt]=(0,B.useState)(kn),[rt,at]=(0,B.useState)(0),[ot,ct]=(0,B.useState)(0),[lt,dt]=(0,B.useState)(0),[ft,pt]=(0,B.useState)(0),mt=(0,B.useRef)(ft);mt.current=ft;let[ht,_t]=(0,B.useState)([]),[vt,yt]=(0,B.useState)(10),[R,xt]=(0,B.useState)(null),St=ae(s(R?.themeMode)),Ot=(0,B.useMemo)(()=>(R?.favorites??[]).map(e=>i(e.path)),[R?.favorites]),[Mt,Nt]=(0,B.useState)(0),[z,Pt]=(0,B.useState)(()=>gn()),[It,Lt]=(0,B.useState)(0),[Rt,zt]=(0,B.useState)(0),[Ht,Ut]=(0,B.useState)(0),[Wt,Gt]=(0,B.useState)(!0),[Kt,qt]=(0,B.useState)(()=>{let e=to(`yafm.preview.width`,320);return e>=220?e:320}),[Jt,Yt]=(0,B.useState)(null),[Xt,Zt]=(0,B.useState)(null),[Qt,$t]=(0,B.useState)({kind:null,info:null}),[en,tn]=(0,B.useState)(`primary`),[nn,rn]=(0,B.useState)(null),[an,pn]=(0,B.useState)(null),[mn,hn]=(0,B.useState)(null),[_n,vn]=(0,B.useState)(null),[yn,Sn]=(0,B.useState)(null),[En,Dn]=(0,B.useState)({primary:0,secondary:0}),[An,jn]=(0,B.useState)({primary:null,secondary:null}),[Mn,Nn]=(0,B.useState)(null),[Pn,Fn]=(0,B.useState)([]),[In,Ln]=(0,B.useState)({}),[zn,Bn]=(0,B.useState)(!1),[Vn,Hn]=(0,B.useState)(null),Un=(0,B.useRef)(null),[Wn,Kn]=(0,B.useState)(null),[Yn,Xn]=(0,B.useState)(``),Zn=(0,B.useRef)([]),Qn=(0,B.useRef)([]),[$n,er]=(0,B.useState)([]),[tr,nr]=(0,B.useState)([]),[rr,ir]=(0,B.useState)(!1),ar=(0,B.useMemo)(()=>rr?new Set(tr.map(e=>e.path)):new Set,[tr,rr]),[or,sr]=(0,B.useState)(!1),[cr,lr]=(0,B.useState)([]),[ur,dr]=(0,B.useState)(null),fr=(0,B.useRef)(0),[pr,mr]=(0,B.useState)(()=>{let e=ro(`yafm.tray.position`);return typeof e?.x==`number`&&typeof e?.y==`number`?lC({x:e.x,y:e.y}):lC({x:Math.max(20,window.innerWidth-340),y:110})}),hr=(0,B.useCallback)(()=>{mr(e=>lC(e)),sr(!0)},[]),G=t.find(e=>e.id===o)??t[0],K=oC(G),gr=aC(G),_r=sC(G),q=K===`files`?G.listing?.parent??pC(_r):null,vr=G.splitWith?t.find(e=>e.id===G.splitWith):void 0,yr=K===`files`&&vr!==void 0,br=vr?sC(vr):``,xr=vr?vr.listing?.parent??pC(br):null,Sr=yr&&vr&&en===`secondary`?vr:G,Cr=R?.defaultView??I(),wr=uC(Sr,Cr);(0,B.useEffect)(()=>{g(R?.accentColor,R?.secondaryColor,St)},[R?.accentColor,R?.secondaryColor,St]),(0,B.useEffect)(()=>{vS(R?.fonts)},[R?.fonts]),(0,B.useEffect)(()=>{l(R?.timeFormat,R?.timeFormatPattern),_(R?.relativeTime,R?.relativeTimeWindowMinutes)},[R?.timeFormat,R?.timeFormatPattern,R?.relativeTime,R?.relativeTimeWindowMinutes]),(0,B.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!R?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[R?.backgroundSource]),(0,B.useEffect)(()=>(de(e=>new Promise(t=>{dr({id:++fr.current,prompt:e,resolve:t})})),()=>de(null)),[]),(0,B.useEffect)(()=>{tn(`primary`)},[o]),(0,B.useEffect)(()=>{nt(kn),ct(0),dt(0)},[K]),(0,B.useEffect)(()=>{ct(0)},[Ye.query,Ye.matchCase,Ye.regex]),(0,B.useEffect)(()=>{ct(e=>lt===0?0:Math.min(e,lt-1))},[lt]);let Tr=wr.columns.includes(`linkCount`),Er=(0,B.useMemo)(()=>{let e={},t=oc(R),n={};for(let[e,t]of Object.entries(R?.placeNames??{}))n[i(e)]=t;for(let t of ce)e[i(t.path)]=t;for(let r of t)if(r.kind===`quick`&&r.id!==`quick`)for(let t of r.places??[]){let r=i(t),a=ce.find(e=>i(e.path)===r);e[r]={name:n[r]??a?.name??(v(t)||t),path:t,kind:`folder`,icon:a?.icon??R?.placeIcons?.[t]??null}}return e},[ce,R]),Dr=Jp(),Or=(0,B.useMemo)(()=>({places:Er,useIcons:R?.systemIcons===!1}),[Er,R?.systemIcons]),kr=R?.defaultView?.showImages??I().showImages,Ar=R?.defaultView?.imageStripHeight??I().imageStripHeight,jr=K===`home`?(0,W.jsx)(Zi,{size:13}):K===`settings`?(0,W.jsx)(Ci,{size:13}):K===`recycle`?(0,W.jsx)(ji,{size:13}):K===`gallery`?(0,W.jsx)(zi,{size:13}):K===`history`?(0,W.jsx)(Di,{size:13}):void 0,Mr=L.open&&L.query.length>0,Nr=(0,B.useDeferredValue)(L),Pr=(0,B.useMemo)(()=>Mr&&Sr.listing?Sr.listing.entries.filter(e=>Rn(e.isDirectory?Jn(Or,e.fullPath,e.name):e.name,Nr)).map(e=>e.fullPath):[],[Mr,Nr,Sr.listing,Or]);(0,B.useEffect)(()=>{Ve(0)},[L.query,L.matchCase,L.regex,Sr.listing?.path]);let Fr=Pr.length===0?-1:Math.min(Be,Pr.length-1);(0,B.useEffect)(()=>{d(e=>e.has(o)?e:new Set([o]))},[o]);let Ir=(0,B.useRef)(null),Lr=(0,B.useRef)(Sr.id);Lr.current=Sr.id;let Rr=Sr.id,zr=aC(Sr);(0,B.useEffect)(()=>{let e=Ir.current;if(!e)return;let t=t=>NS(e,t.target,Lr.current);return e.addEventListener(`scroll`,t,!0),()=>e.removeEventListener(`scroll`,t,!0)},[]);let Br=(0,B.useRef)(null);(0,B.useEffect)(()=>{let e=Br.current;Br.current={id:Rr,location:zr},e&&e.id===Rr&&e.location!==zr&&PS(Rr)},[Rr,zr]),(0,B.useEffect)(()=>{let e=Ir.current;if(e)return FS(e,Rr)},[Rr,zr]);let Vr=(0,B.useCallback)(()=>{ze(e=>({...e,open:!1,query:``})),Ve(0)},[]),Hr=(0,B.useCallback)(()=>{ze(e=>({...e,open:!0})),We(e=>e+1)},[]),Ur=(0,B.useCallback)(()=>{nt(e=>({...e,open:!0})),at(e=>e+1)},[]),Wr=(0,B.useCallback)(()=>{nt(kn),ct(0),dt(0)},[]),Gr=(0,B.useCallback)(e=>{ct(t=>lt===0?0:(Math.min(t,lt-1)+e+lt)%lt)},[lt]),Kr=(0,B.useCallback)(e=>{ze(t=>({...t,open:!0,query:t.open?t.query+e:e})),We(e=>e+1)},[]),qr=(0,B.useCallback)(e=>{Ve(t=>Pr.length===0?0:(Math.min(t,Pr.length-1)+e+Pr.length)%Pr.length)},[Pr.length]),J=(0,B.useRef)({tabs:t,activeId:o,activePane:en});J.current={tabs:t,activeId:o,activePane:en};let Jr=(0,B.useRef)(R);Jr.current=R;let Yr=(0,B.useRef)(!1),Xr=(0,B.useRef)([]),Y=(0,B.useCallback)((e,t)=>{r(n=>n.map(n=>n.id===e?{...n,...t(n)}:n))},[]),Zr=(0,B.useRef)(new Map),Qr=(0,B.useCallback)(e=>{let t=(Zr.current.get(e)??0)+1;return Zr.current.set(e,t),()=>Zr.current.get(e)===t},[]),$r=(0,B.useRef)(new Map),ei=(0,B.useRef)(new Map),ti=(0,B.useRef)(new Map),ni=(0,B.useCallback)((e,t)=>{let n=ti.current.get(e);if(!n)return t;let r=!1,i=t.map(e=>e.isEncrypted==null&&n[e.name]===!0?(r=!0,{...e,isEncrypted:!0}):e);return r?i:t},[]),ri=(0,B.useCallback)(e=>{let t=$r.current.get(e.path),n=ei.current.get(e.path),r=ni(e.path,e.entries);return!t&&!n?r===e.entries?e:{...e,entries:r}:{...e,entries:r,folderSizes:{...e.folderSizes,...t},counts:{...e.counts,...n}}},[ni]),ii=(0,B.useCallback)((e,t)=>{E.available&&t&&e===cC(J.current)&&E.send({type:`fs.focus`,payload:{path:t}})},[]),ai=(0,B.useCallback)(async(e,t,n)=>{if(!(t&&Ll(t)))try{let r=(await N(t,Tr)).listing;if(!n()||!r)return;Y(e,e=>e.loading?{listing:ri({...r,total:r.entries.length,signature:0}),view:r.view??null}:{})}catch{}},[Tr,Y,ri]),X=(0,B.useCallback)(async(e,t,r=!1)=>{let i=Qr(e);Vr(),ii(e,t);let a=!r||!J.current.tabs.find(t=>t.id===e)?.listing,o=!r&&t!==void 0;Y(e,e=>{if(!o)return{listing:r?e.listing:null,loading:!0,error:null,fresh:r&&e.fresh};let i=e.history[e.index],a=i!==void 0&&n(i,t);return{listing:null,loading:!0,error:null,fresh:!1,history:a?e.history:[...e.history.slice(0,e.index+1),t],index:a?e.index:e.index+1}});try{a&&ai(e,t,i);let n=t&&Ll(t)?await Zl(t,r?J.current.tabs.find(t=>t.id===e)?.listing?.signature??0:0):await Ze(t,!0,Tr,mt.current,t?hC(t):void 0,e,r);if(!i())return;if(n.unchanged){Y(e,()=>({loading:!1}));return}Y(e,e=>({listing:ri(n),view:n.view??null,loading:!1,fresh:!1,history:o?e.history.map((t,r)=>r===e.index?n.path:t):e.history,index:e.index})),!r&&!Ll(n.path)&&ge(n.path).then(()=>Nt(e=>e+1))}catch(n){if(!i())return;let a=J.current.tabs.find(t=>t.id===e),o=t&&t.length>0?t:a?sC(a):``,s=pC(o),c=fC(n);if(o&&De(c)){let n=p(o),a=await Le(n,!!tt(n));if(a){$e(n,a),i()&&X(e,t,r);return}}Y(e,e=>({listing:{path:o,parent:s,total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:c,...r?{}:{history:[...e.history.slice(0,e.index+1),o],index:e.index+1}}))}},[Qr,Tr,Y,ii,Vr,ai,ri]),oi=(0,B.useRef)(new Set),si=(0,B.useRef)(new Set),ci=(0,B.useCallback)((e,t,n)=>si.current.has(e)?Vt(t,n):t,[]),li=(0,B.useCallback)(async e=>{let t=J.current.tabs.find(t=>t.id===e),r=t?.listing;if(!t||oC(t)!==`files`||!r)return;let i=r.entries.length;if(i<=0||i>=(r.total??0)||ui.current.has(e))return;let a=`${e}|${r.path}|${i}`;if(oi.current.add(a))try{let a=await Ie(r.path,i,r.view?.sort??`name`,r.view?.sortDescending??!1);Y(e,o=>{let s=o.listing;if(!s||!n(s.path,r.path)||s.entries.length!==i||s.view?.sort!==r.view?.sort)return{};let c=[...s.entries,...ni(s.path,a.entries)],l=a.total,u=ci(e,c,uC(t,Cr));return l>0&&u.length>=l&&si.current.delete(e),{listing:{...s,entries:u,total:l}}})}catch{}finally{oi.current.delete(a)}},[ni,Y,ci,Cr]),ui=(0,B.useRef)(new Set),di=(0,B.useCallback)(async e=>{let t=J.current.tabs.find(t=>t.id===e),r=t?.listing;if(t&&oC(t)===`files`&&r&&!(r.entries.length>=(r.total??0))&&ui.current.add(e))try{let t=[],i=r.entries.length,a=r.total??0;for(;i<a;){let e=await Ie(r.path,i,r.view?.sort??`name`,r.view?.sortDescending??!1,void 0,Math.min(nC,Math.max(a-i,1)));if(e.entries.length===0)break;t.push(ni(r.path,e.entries)),i+=e.entries.length,a=e.total}if(t.length===0)return;Y(e,i=>{let o=i.listing;return!o||!n(o.path,r.path)||o.entries.length!==r.entries.length?{}:(si.current.delete(e),{listing:{...o,entries:[...o.entries,...t.flat()],total:a}})})}catch{}finally{ui.current.delete(e)}},[ni,Y]),Z=(0,B.useCallback)(async e=>{await di(e)},[di]),fi=Sr.id,pi=oC(Sr),mi=Sr.listing?.entries.length??0,hi=Sr.listing?.total??0;(0,B.useEffect)(()=>{L.open&&L.query.length!==0&&(pi!==`files`||mi>=hi||di(fi))},[L.open,L.query,fi,pi,mi,hi,di]),(0,B.useEffect)(()=>{if(wr.mode!==`grid`||pi!==`files`||mi>=hi||hi>rC||Ll(Sr.listing?.path??``))return;let e=window.setTimeout(()=>void di(fi),300);return()=>window.clearTimeout(e)},[wr.mode,fi,pi,mi,hi,di,Sr.listing?.path]);let vi=(0,B.useCallback)((e,t)=>{let n=tm(t);n&&(em(n)?(Vr(),Qr(e),Y(e,e=>({listing:null,loading:!1,error:null,fresh:!1,history:[...e.history.slice(0,e.index+1),n],index:e.index+1}))):X(e,n))},[Qr,X,Y,Vr]),Ti=(0,B.useCallback)(async(e,t,n)=>{if(Vr(),em(t)){Qr(e),Y(e,()=>({index:n,listing:null,loading:!1,error:null}));return}let r=Qr(e);ii(e,t),Y(e,()=>({index:n,listing:null,loading:!0,error:null}));try{Ll(t)||ai(e,t,r);let n=Ll(t)?await Zl(t):await Ze(t,!0,Tr,mt.current,hC(t),e);if(!r())return;Y(e,()=>({listing:ri(n),view:n.view??null,loading:!1}))}catch(i){if(!r())return;let a=fC(i);if(De(a)){let i=p(t),a=await Le(i,!!tt(i));if(a){$e(i,a),r()&&Ti(e,t,n);return}}Y(e,()=>({listing:{path:t,parent:pC(t),total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:fC(i)}))}},[Qr,Tr,Y,ii,Vr,ai,ri]),Q=(0,B.useCallback)((e,t=!0,n=!0)=>{let{tabs:i,activeId:a}=J.current,o=(n?i.find(e=>e.id===a&&!e.hidden):void 0)?.group,s={...dC(e??$p(`home`)),group:o};return r(e=>{if(!o||!e.some(e=>e.group===o))return[...e,s];let t=e.reduce((e,t,n)=>t.group===o?n:e,-1),n=[...e];return n.splice(t+1,0,s),n}),t&&c(s.id),e&&!em(e)&&X(s.id,e),s.id},[X]),Ei=(0,B.useCallback)(e=>{for(let t of J.current.tabs)oC(t)===`files`&&n(sC(t),e)&&X(t.id,e,!0)},[X]),Oi=(0,B.useCallback)((e,t)=>{let r=v(t);for(let i of J.current.tabs)i.listing?.entries.some(t=>n(t.fullPath,e))&&Y(i.id,i=>{let a=i.listing;if(!a)return{};let o=a.entries.map(i=>n(i.fullPath,e)?{...i,name:r,fullPath:t}:i);return{listing:{...a,entries:o,signature:a.signature+1}}})},[Y]),ki=(0,B.useRef)([]);(0,B.useEffect)(()=>{let e=new Set;for(let n of t){let t=n.listing?.path??n.history[n.index]??``;t&&y(t)&&e.add(i(p(t)))}let n=ki.current.filter(t=>!e.has(t));ki.current=[...e],n.length>0&&be(n)},[t]);let Ai=(0,B.useCallback)((e,t=!1)=>{t?Q($p(e)):vi(J.current.activeId,$p(e))},[Q,vi]),Mi=(0,B.useCallback)(()=>{let e=Un.current;if(!e)return;let t=e.querySelector(`[data-sidebar-active="true"]`),n=e.querySelector(`button:not([disabled])`);(t??n)?.focus()},[]),Pi=(0,B.useCallback)(e=>{let{tabs:t,activeId:n}=J.current,i=new Set(e);for(let e of t)i.has(e.id)&&e.splitWith&&i.add(e.splitWith);let a=t.filter(e=>i.has(e.id));if(a.length===0)return;let o=!1;for(let e of a)e.hidden||(o=!0,Qn.current.push(aC(e)),Qn.current.length>QS&&Qn.current.shift());o&&er([...Qn.current]);let s=t.filter(e=>!i.has(e.id));if(s.length===0){let e=dC();r([e]),c(e.id);return}let l=Math.max(t.findIndex(t=>t.id===e[0]),0);r(s),i.has(n)&&c(s[Math.min(l,s.length-1)].id)},[]),Fi=(0,B.useCallback)(e=>Pi([e]),[Pi]),Ii=(0,B.useCallback)(()=>{let e=Qn.current.pop();if(!e)return;er([...Qn.current]);let t={...dC(e),fresh:!1};r(e=>[...e,t]),c(t.id),oC(t)===`files`&&X(t.id,sC(t))},[X]),Li=(0,B.useCallback)(e=>{let t=Qn.current,n=t[e];if(!n)return;t.splice(e,1),er([...t]);let i={...dC(n),fresh:!1};r(e=>[...e,i]),c(i.id),oC(i)===`files`&&X(i.id,sC(i))},[X]),Ri=(0,B.useCallback)(e=>{let t=J.current.tabs.find(t=>t.id===e);if(!t)return;let n={...dC(aC(t)),history:[...t.history],index:t.index,fresh:!1,view:t.view,pinned:t.pinned,group:t.group};r(t=>{let r=t.findIndex(t=>t.id===e);return r<0?[...t,n]:[...t.slice(0,r+1),n,...t.slice(r+1)]}),c(n.id),oC(n)===`files`&&X(n.id,sC(n),!0)},[X]),Bi=(e,t)=>{if(t.ctrlKey||t.metaKey)d(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n.size===0&&n.add(e),n}),f.current=e;else{if(t.shiftKey&&f.current){let t=J.current.tabs.filter(e=>!e.hidden).map(e=>e.id),n=t.indexOf(f.current),r=t.indexOf(e);if(n>=0&&r>=0){d(new Set(t.slice(Math.min(n,r),Math.max(n,r)+1))),c(e);return}}d(new Set([e])),f.current=e,c(e)}},Vi=(0,B.useCallback)((e,t)=>{r(n=>{let r=new Set(e),i=n.map(e=>r.has(e.id)?{...e,pinned:t,group:t?void 0:e.group}:e);if(!t)return i;let a=i.filter(e=>r.has(e.id));if(a.length===0)return n;let o=i.filter(e=>!r.has(e.id)),s=o.reduce((e,t,n)=>t.pinned?n:e,-1);return[...o.slice(0,s+1),...a,...o.slice(s+1)]})},[]),Ui=(t,n)=>{let r={id:tC(),name:t.trim()||e(`group`),color:n??$S[m.length%$S.length],collapsed:!1};return h(e=>[...e,r]),r},Wi=(e,t)=>{r(n=>{let r=new Set(e),i=n.filter(e=>r.has(e.id));if(i.length===0)return n;let a=n.filter(e=>!r.has(e.id)),o=i.map(e=>({...e,group:t??void 0,pinned:!t&&e.pinned})),s=n.findIndex(e=>r.has(e.id)),c=n.slice(0,s).filter(e=>!r.has(e.id)).length,l=t?a.reduce((e,n,r)=>n.group===t?r:e,-1):-1,u=l>=0?l+1:c;return[...a.slice(0,u),...o,...a.slice(u)]})},Gi=(e,t)=>h(n=>n.map(n=>n.id===e?{...n,name:t.trim()||n.name}:n)),Ki=(e,t)=>h(n=>n.map(n=>n.id===e?{...n,color:t}:n)),qi=e=>{h(t=>t.map(t=>t.id===e?{...t,collapsed:!t.collapsed}:t))},Ji=e=>{h(t=>t.filter(t=>t.id!==e)),r(t=>t.map(t=>t.group===e?{...t,group:void 0}:t))},Yi=e=>{let t=J.current.tabs.filter(t=>t.group===e);h(t=>t.filter(t=>t.id!==e)),t.length>0&&Pi(t.map(e=>e.id))},Xi=e=>{let t=m.find(t=>t.id===e);if(!t)return;let n=J.current.tabs.filter(t=>t.group===e&&!t.hidden);if(n.length===0)return;let i={id:tC(),name:t.name,color:t.color,collapsed:!1},a=n.map(e=>({...dC(aC(e)),history:[...e.history],index:e.index,fresh:!1,view:e.view,group:i.id}));h(e=>[...e,i]),r(t=>{let n=t.reduce((t,n,r)=>n.group===e?r:t,-1),r=[...t];return r.splice(n+1,0,...a),r}),c(a[0].id);for(let e of a)oC(e)===`files`&&X(e.id,sC(e),!0)},$i=e=>{let t=m.find(t=>t.id===e);if(!t)return;let n=J.current.tabs.filter(t=>t.group===e&&!t.hidden);n.length!==0&&(w(e=>[...e,{name:t.name,color:t.color,tabs:n.map(aC)}]),h(t=>t.filter(t=>t.id!==e)),Pi(n.map(e=>e.id)))},ea=e=>{let t=C[e];if(!t)return;let n={id:tC(),name:t.name,color:t.color,collapsed:!1},i=t.tabs.map(e=>({...dC(e),fresh:!1,group:n.id}));if(i.length!==0){h(e=>[...e,n]),r(e=>[...e,...i]),w(t=>t.filter((t,n)=>n!==e)),c(i[0].id);for(let e of i){if(oC(e)!==`files`)continue;let t=sC(e);X(e.id,t,!0),em(t)||ge(t).then(()=>Nt(e=>e+1))}}},ta=(e,t)=>{if(!C[e]||t.length===0)return;let n=new Set(t),r=J.current.tabs.filter(e=>n.has(e.id)&&!e.hidden).map(aC);r.length!==0&&(w(t=>t.map((t,n)=>n===e?{...t,tabs:[...t.tabs,...r]}:t)),Pi(t))},na=e=>{let t={...dC(),group:e};r(n=>{let r=n.reduce((t,n,r)=>n.group===e?r:t,-1),i=[...n];return i.splice(r+1,0,t),i}),h(t=>t.map(t=>t.id===e?{...t,collapsed:!1}:t)),c(t.id)},ra=(e,t,n=!1)=>{r(r=>{let i=r.filter(t=>t.group===e),a=r.find(e=>e.id===t);if(i.length===0||!a||a.group===e)return r;let o=r.filter(t=>t.group!==e),s=o.findIndex(e=>e.id===t);if(s<0)return r;let c=n?s+1:s;return[...o.slice(0,c),...i,...o.slice(c)]})},ia=e=>{r(t=>{let n=t.find(t=>t.id===e);return n?[...t.filter(t=>t.id!==e),{...n,group:void 0}]:t})},aa=e=>{r(t=>{let n=t.filter(t=>t.group===e);return n.length===0?t:[...t.filter(t=>t.group!==e),...n]})},oa=(e,t)=>{let n=k;ee(null),n&&(n.kind===`rename-group`?Gi(n.group,e):Wi(n.tabs,Ui(e,t).id))},sa=n=>{let r=t.filter(e=>!e.hidden),i=r.find(e=>e.id===n);if(!i)return[];let a=r.filter(e=>u.has(e.id)).map(e=>e.id),o=a.includes(n)&&a.length>1?a:[n],s=o.length>1,c=o.every(e=>r.find(t=>t.id===e)?.pinned),l=o.filter(e=>r.find(t=>t.id===e)?.group),d=[{label:e(`new_group`),icon:(0,W.jsx)(yi,{size:14}),onSelect:()=>ee({kind:`new-group`,tabs:o})},...m.map(e=>({label:e.name,icon:(0,W.jsx)(SC,{style:{background:e.color}}),checked:o.every(t=>r.find(e=>e.id===t)?.group===e.id),onSelect:()=>Wi(o,e.id)}))];l.length>0&&d.push({label:e(`remove_from_group`),icon:(0,W.jsx)(Ni,{size:14}),separatorBefore:!0,onSelect:()=>Wi(o,null)}),C.forEach((t,n)=>{d.push({label:`${t.name} (${t.tabs.length})`,icon:(0,W.jsx)(CC,{$color:t.color}),onSelect:()=>ta(n,o),...n===0?{group:e(`saved_groups`)}:{}})});let f=[];return s||f.push({label:e(`duplicate`),icon:(0,W.jsx)(va,{size:14}),onSelect:()=>Ri(i.id)}),f.push({label:s?`${e(c?`unpin_tabs`:`pin_tabs`)} (${o.length})`:i.pinned?e(`unpin_tab`):e(`pin_tab`),icon:(0,W.jsx)(wi,{size:14}),onSelect:()=>Vi(o,!c)}),f.push({label:e(`group`),icon:(0,W.jsx)(pa,{size:16}),children:d,onSelect:()=>void 0}),f.push({label:s?`${e(`close_tabs`)} (${o.length})`:e(`close_tab`),icon:(0,W.jsx)(Ni,{size:14}),separatorBefore:!0,danger:!0,onSelect:()=>{for(let e of o)Fi(e)}}),f},ca=(e,t,n)=>{u.has(e)||(d(new Set([e])),f.current=e),D({x:t,y:n,tab:e})},la=t=>{let n=m.find(e=>e.id===t);return n?[{label:e(`new_tab_in_group`),icon:(0,W.jsx)(yi,{size:14}),onSelect:()=>na(n.id)},{label:e(`duplicate_group`),icon:(0,W.jsx)(va,{size:14}),onSelect:()=>Xi(n.id)},{label:e(`save_group`),icon:(0,W.jsx)(Hi,{size:14}),onSelect:()=>$i(n.id)},{label:e(`rename_group`),icon:(0,W.jsx)(Qi,{size:14}),separatorBefore:!0,onSelect:()=>ee({kind:`rename-group`,group:n.id,value:n.name})},{label:n.collapsed?e(`expand_group`):e(`collapse_group`),icon:(0,W.jsx)(Si,{size:12}),onSelect:()=>qi(n.id)},{label:e(`color`),icon:(0,W.jsx)(Da,{size:16}),children:$S.map((t,r)=>({label:e(eC[r]),icon:(0,W.jsx)(SC,{style:{background:t}}),checked:n.color===t,onSelect:()=>Ki(n.id,t)})),onSelect:()=>void 0},{label:e(`ungroup`),icon:(0,W.jsx)(Ni,{size:14}),separatorBefore:!0,onSelect:()=>Ji(n.id)},{label:e(`delete_group`),icon:(0,W.jsx)(ji,{size:14}),danger:!0,onSelect:()=>Yi(n.id)}]:[]},ua=(0,B.useCallback)((e,t=!1)=>{t?Q(e):vi(cC(J.current),e??$p(`home`))},[vi,Q]),da=(0,B.useCallback)(e=>{let{tabs:t,activeId:n}=J.current,r=t.filter(e=>!e.hidden);if(r.length<2)return;let i=(Math.max(r.findIndex(e=>e.id===n),0)+e+r.length)%r.length;c(r[i].id)},[]),fa=(0,B.useCallback)(()=>{let{tabs:e,activeId:t}=J.current,n=e.find(e=>e.id===t);if(!n||oC(n)!==`files`)return;let i=n.splitWith?e.find(e=>e.id===n.splitWith):void 0;if(i){r(e=>e.filter(e=>e.id!==i.id)),Y(t,()=>({splitWith:void 0})),tn(`primary`);return}let a=sC(n),o={...dC(a),hidden:!0};r(e=>[...e,o]),Y(t,()=>({splitWith:o.id})),X(o.id,a),tn(`primary`)},[X,Y]),ha=(0,B.useCallback)(e=>{qt(e),no(`yafm.preview.width`,e)},[]),ga=(0,B.useCallback)((e,t,n)=>$t(r=>r.kind===e&&r.info?.path===t?.path&&r.info?.modified===t?.modified&&r.info?.name===t?.name&&r.note===n?r:{kind:e,info:t,note:n}),[]),_a=(0,B.useCallback)((e,t)=>ga(`gallery`,e,t),[ga]),ya=(0,B.useCallback)((e,t)=>ga(`recycle`,e,t),[ga]),ba=yr?en===`secondary`?Xt??Jt:Jt??Xt:Jt,xa=yr&&en===`secondary`?En.secondary:En.primary,Sa=K===`files`?ba:Qt.kind===K?Qt.info:null,Ca=K===`files`?xa>1?b(e,xa,`k_1_item_selected`,`count_items_selected`):void 0:Qt.kind===K?Qt.note:void 0,wa=(0,B.useMemo)(()=>K===`files`&&G.listing?gC(e,G.listing):Yn,[K,G.listing,e,Yn]),Oa=K===`files`?G.listing?.git??null:null,ka=(0,B.useRef)(null),Aa=e=>{e.preventDefault();let t=ka.current?.getBoundingClientRect();if(!t)return;let n=Math.max(t.width-7,1),r=e=>{let r=Math.min(Math.max((e.clientX-t.left)/n,.2),.8);se(r),no(`yafm.split.ratio`,r)},i=()=>{window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i)};window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i)},ja=(e,t,n)=>{t&&rn({x:e.clientX,y:e.clientY,directory:t,refresh:n})},Ma=(0,B.useCallback)((e,t)=>{Dn(n=>n[e]===t?n:{...n,[e]:t})},[]),Na=(0,B.useCallback)(e=>Ma(`primary`,e),[Ma]),Pa=(0,B.useCallback)(e=>Ma(`secondary`,e),[Ma]),Fa=(e,t)=>{En[e]!==0&&jn(n=>({...n,[e]:{token:(n[e]?.token??0)+1,x:t.clientX,y:t.clientY}}))},Ia=async(e,t=!1)=>{let n=nn;if(rn(null),!n)return;let r=e===null?await bt(n.directory,t):await Tt(n.directory,e);if(!r.ok||r.path===null)return;let i=r.path;Vr(),Nn(e=>({directory:n.directory,path:i,token:(e?.token??0)+1})),n.refresh()},La=(0,B.useCallback)(()=>{let{tabs:e}=J.current,t=e.find(e=>e.id===cC(J.current));t&&t.index>0&&Ti(t.id,t.history[t.index-1],t.index-1)},[Ti]),Ra=(0,B.useCallback)(()=>{let{tabs:e}=J.current,t=e.find(e=>e.id===cC(J.current));t&&t.index<t.history.length-1&&Ti(t.id,t.history[t.index+1],t.index+1)},[Ti]),za=(0,B.useCallback)(()=>{let{tabs:e}=J.current,t=e.find(e=>e.id===cC(J.current));t&&oC(t)===`files`&&t.listing?.parent&&ua(t.listing.parent)},[ua]),Ba=(0,B.useRef)(null),Va=(0,B.useCallback)(()=>{for(let e of J.current.tabs)e.listing&&X(e.id,e.listing.path,!0)},[X]),Ha=(0,B.useCallback)(e=>{e.length!==0&&(lr(t=>{let n=new Set(t.map(e=>e.path)),r=e.filter(e=>!n.has(e.path)&&(n.add(e.path),!0));return r.length>0?[...t,...r]:t}),hr())},[hr]),Ua=(0,B.useCallback)(async e=>{let t=await wt(e);t.length!==0&&Ha(t.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory})))},[Ha]),Wa=(0,B.useCallback)(e=>{let t=new Set(e);lr(e=>e.filter(e=>!t.has(e.path)))},[]),Ga=(0,B.useCallback)(async e=>{let t=Jr.current;if(!t)return;let n=await wt(e);if(n.length===0)return;let r=new Set((t.favorites??[]).map(e=>i(e.path))),a=n.filter(e=>!r.has(i(e.path))).map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}));if(a.length===0)return;let o={...t,favorites:[...t.favorites??[],...a]};xt(o),await Je(o),Lt(e=>e+1)},[]),Ka=(0,B.useCallback)(async e=>{let t=Jr.current;if(!t)return;let n=new Set(e.map(i)),r=(t.favorites??[]).filter(e=>!n.has(i(e.path)));if(r.length===(t.favorites??[]).length)return;let a={...t,favorites:r};xt(a),await Je(a),Lt(e=>e+1)},[]),qa=(0,B.useCallback)(()=>lr([]),[]),Ja=(0,B.useRef)(-1),Ya=(0,B.useCallback)(e=>{nr(e.entries.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}))),ir(e.move),e.entries.length>0&&hr()},[hr]),Xa=(0,B.useCallback)(async()=>{if(E.available)try{let e=await At();Ja.current=e.sequence,Ya(e)}catch{}},[Ya]),Za=(0,B.useCallback)(async e=>{e.length!==0&&await kt(e,!1)&&await Xa()},[Xa]),Qa=(0,B.useRef)(cr);Qa.current=cr;let $a=(0,B.useRef)(or);$a.current=or;let eo=(0,B.useRef)(!1);(0,B.useEffect)(()=>{let e=R?.trayAutoShow??He().trayAutoShow,t=t=>{e&&dl(t)&&($a.current||(eo.current=!0),hr())},n=e=>t(e.dataTransfer),r=e=>t(e.dataTransfer),i=()=>{eo.current&&window.setTimeout(()=>{eo.current&&Qa.current.length===0&&sr(!1),eo.current=!1},300)},a=()=>i(),o=()=>i(),s=e=>{e.relatedTarget===null&&i()};return window.addEventListener(`dragstart`,n),window.addEventListener(`dragenter`,r),window.addEventListener(`drop`,a),window.addEventListener(`dragend`,o),document.addEventListener(`dragleave`,s),()=>{window.removeEventListener(`dragstart`,n),window.removeEventListener(`dragenter`,r),window.removeEventListener(`drop`,a),window.removeEventListener(`dragend`,o),document.removeEventListener(`dragleave`,s)}},[hr,R?.trayAutoShow]),(0,B.useEffect)(()=>{let e=()=>mr(e=>lC(e));return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]);let ao=(0,B.useCallback)(async()=>{let e=Qa.current;if(e.length>0){let t=await wt(e.map(e=>e.path)),n=new Set(t.filter(e=>e.exists).map(e=>e.path));lr(e=>e.filter(e=>n.has(e.path)))}await Xa()},[Xa]),so=(0,B.useCallback)(()=>{ao(),Ut(e=>e+1),Va()},[ao,Va]),co=(0,B.useCallback)(e=>{let t=lC(e);mr(t),io(`yafm.tray.position`,t)},[]),lo=(0,B.useCallback)(()=>{eo.current=!1,or?sr(!1):hr()},[hr,or]),uo=(0,B.useCallback)(async(t,n,r)=>{let i=await it(t,n,r);i.cancelled||(i.ok?(r&&Wa(t),Ut(e=>e+1),Va(),Xa()):F(i.error??e(`the_files_could_not_be_transferred`)))},[Va,Xa,Wa]);(0,B.useEffect)(()=>{if(!E.available)return;let e=!1,t=!1,n=!1,r=async()=>{if(e)t=!0;else{e=!0;try{let e=await on(),t=n&&e.some(e=>{let t=Zn.current.find(t=>t.id===e.id);return!t||t.state!==e.state});Zn.current=e,Fn(e),t&&Bn(!0),n=!0}catch{}finally{e=!1,t&&(t=!1,r())}}};return r(),E.on(e=>{e.type===`app.tasks.changed`&&r()})},[]);let fo=(0,B.useCallback)(()=>{sn().then(()=>on().then(e=>{Zn.current=e,Fn(e)},()=>void 0))},[]),po=(0,B.useCallback)(e=>{cn(e)},[]);(0,B.useEffect)(()=>{if(!E.available)return;let e=()=>{dn().then(Ln,()=>void 0)};return e(),V(`fs.busy.changed`,t=>{t?.entries?Ln(fn(t.entries)):e()})},[]),(0,B.useEffect)(()=>{if(!E.available)return;let e=!0,t=async()=>{if(document.hasFocus())try{let t=await At();if(!e||t.sequence===Ja.current)return;Ja.current=t.sequence,Ya(t)}catch{}},n=()=>void t(),r=window.setInterval(()=>void t(),1500);return window.addEventListener(`focus`,n),t(),()=>{e=!1,window.clearInterval(r),window.removeEventListener(`focus`,n)}},[Ya]);let mo=(0,B.useCallback)(async e=>{let t=e?await ut():await gt();t.ok?(Ut(e=>e+1),Va()):t.error&&!t.error.startsWith(`Nothing to`)&&F(t.error)},[Va]),ho=(0,B.useRef)(Tr);(0,B.useEffect)(()=>{ho.current!==Tr&&(ho.current=Tr,Va())},[Tr,Va]);let go=(0,B.useCallback)((e,t)=>{let{tabs:n}=J.current,r=n.find(t=>t.id===e);if(!r||oC(r)!==`files`)return;let i=sC(r),a=Jr.current?.defaultView??I(),o={mode:r.view?.mode??a.mode,iconSize:r.view?.iconSize||a.iconSize||I().iconSize,gridSize:r.view?.gridSize||a.gridSize||I().gridSize,sort:r.view?.sort??I().sort,sortDescending:r.view?.sortDescending??I().sortDescending,...t};Y(e,()=>({view:o})),Ba.current!==null&&window.clearTimeout(Ba.current),Ba.current=window.setTimeout(()=>{Ba.current=null,xe(i,o)},250)},[Y]),_o=(0,B.useCallback)(e=>{go(cC(J.current),e)},[go]),vo=(0,B.useCallback)(e=>{let t=Jr.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??I(),columns:e}};xt(n),Je(n)},[]),yo=(0,B.useCallback)(e=>{let t=Jr.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??I(),showImages:e}};xt(n),Je(n)},[]),bo=(0,B.useCallback)(e=>{let t=Jr.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??I(),imageStripHeight:e}};xt(n),Je(n)},[]),xo=(0,B.useCallback)((e,t,n,r)=>{let i=J.current.tabs.find(t=>t.id===e);if(!i||oC(i)!==`files`||!i.listing)return;let a=sC(i),o=r?{...i.listing.tagColors,...r}:i.listing.tagColors,s=[...new Set([...i.listing.allTags,...n,...Object.keys(o)])].sort((e,t)=>e.localeCompare(t));Y(e,e=>e.listing?{listing:{...e.listing,tags:{...e.listing.tags,[t]:n},tagColors:o,allTags:s}}:e),he(a,t,n,r)},[Y]),Co=(0,B.useCallback)((e,t)=>{let n=J.current.tabs.find(t=>t.id===e);if(!n)return;let r=uC(n,Jr.current?.defaultView??I());go(e,{sort:t,sortDescending:r.sort===t&&!r.sortDescending}),X(e,sC(n),!0)},[go,X]),wo=(0,B.useCallback)((e,t,n=!1,i)=>{r(r=>{let a=r.findIndex(t=>t.id===e);if(a<0||e===t)return r;let o=i===void 0?r[a]:{...r[a],group:i??void 0,pinned:!i&&r[a].pinned},s=r.filter((e,t)=>t!==a),c=s.findIndex(e=>e.id===t);return c<0?r:(s.splice(n?c+1:c,0,o),s)})},[]),To=(0,B.useCallback)(()=>{le().then(ue,()=>ue([]))},[]),Eo=(0,B.useCallback)(e=>{w(e.savedTabGroups??[]);let t=(e.openTabs??[]).map(tm).filter(e=>e!==null);if(t.length===0)return!1;let n=new Set(e.pinnedTabs??[]),i=t.map((t,r)=>e.restoreTabs||n.has(r));if(!i.some(Boolean))return!1;let a=t.map((e,t)=>t).filter(e=>i[e]),o=a.map(e=>({...dC(t[e]),fresh:!1,pinned:n.has(e)})),s=new Map(a.map((e,t)=>[e,t])),l=[];for(let t of e.tabGroups??[]){let e=t.tabs.map(e=>s.get(e)).filter(e=>e!==void 0&&!o[e].pinned);if(e.length!==0){l.push({id:t.id,name:t.name,color:t.color,collapsed:t.collapsed});for(let n of e)o[n]={...o[n],group:t.id}}}r(o),h(l);let u=Math.min(Math.max(s.get(e.activeTab??0)??0,0),o.length-1),d=o[u].group;if(d&&l.some(e=>e.id===d&&e.collapsed)){let e=o.findIndex(e=>!e.group||!l.some(t=>t.id===e.group&&t.collapsed));e>=0&&(u=e)}c(o[u].id);let f=o[u];return(oC(f)===`files`?X(f.id,sC(f),!0):Promise.resolve()).then(()=>{for(let e of o)e!==f&&oC(e)===`files`&&X(e.id,sC(e),!0)}),!0},[X]),Do=(0,B.useCallback)(e=>{let t=Xr.current;if(Xr.current=[],t.length===0)return;let n=t.filter(e=>!XS.has(e));for(let e of t)n.includes(e)||ZS(e);if(n.length===0)return;let{tabs:r}=J.current;if(!e&&r.length===1&&r[0].fresh){vi(r[0].id,n[0]),ZS(n[0]);for(let e of n.slice(1))Q(e,!0,!1),ZS(e);return}let i=n.map(e=>{let t=Q(e,!0,!1);return ZS(e),t}).at(-1);i&&setTimeout(()=>c(i),0)},[Q,vi]),Oo=(0,B.useCallback)(()=>{M().then(e=>{xt(e),yt(e.recentLimit);let t=bn(e.shortcuts);Pt(t),Cn(xn(t,`openInNewTab`)),Lt(e=>e+1),Yr.current||(Yr.current=!0,Do(Eo(e)))},()=>{yt(10),Yr.current=!0,Do(!1)})},[Do,Eo]),ko=(0,B.useCallback)(()=>{Fe().then(_t,()=>_t([]))},[]),Ao=(0,B.useCallback)(()=>{pe().then(_e,()=>_e([]))},[]),jo=t.filter(e=>!e.hidden),Mo=jo.map(aC),No=Math.max(jo.findIndex(e=>e.id===o),0),Fo=jo.map((e,t)=>e.pinned?t:-1).filter(e=>e>=0),Io=m.map(e=>({id:e.id,name:e.name,color:e.color,collapsed:e.collapsed,tabs:jo.map((t,n)=>t.group===e.id?n:-1).filter(e=>e>=0)})).filter(e=>e.tabs.length>0),Ro=JSON.stringify([Mo,No,Fo,Io,C]);(0,B.useEffect)(()=>{if(!R)return;let e=(R.pinnedTabs?.length??0)>0||(R.tabGroups?.length??0)>0||(R.savedTabGroups?.length??0)>0;if(!R.restoreTabs&&!e&&Fo.length===0&&Io.length===0&&C.length===0)return;let t=setTimeout(()=>void Ae(Mo,No,Fo,Io,C),700);return()=>clearTimeout(t)},[Ro,R?.restoreTabs]),(0,B.useEffect)(()=>{let{tabs:e,activeId:t}=J.current,n=e.find(e=>e.id===t);n&&n.fresh&&oC(n)===`files`&&X(n.id,sC(n),!0),To(),Oo(),Ao(),A().then(Se,()=>Se(null))},[X,To,Oo,Ao]),(0,B.useEffect)(()=>{if(ne().then(we,()=>we(null)),E.available)return V(`update.checked`,()=>{ne().then(we,()=>we(null))})},[]),(0,B.useEffect)(()=>{if(!E.available)return;let t=V(`share.pair.request`,e=>{e.requestId&&e.code&&ie({requestId:e.requestId,deviceName:e.deviceName??``,code:e.code})}),n=V(`share.pair.code`,t=>{t.code&&F(e(`pairing_code_code`,{code:t.code}))}),r=V(`share.pair.result`,t=>{t.ok===!1&&F(t.error??e(`pairing_failed`))});return()=>{t(),n(),r()}},[e]),(0,B.useEffect)(()=>{let e=setInterval(Ao,3e4);return()=>clearInterval(e)},[Ao]),(0,B.useEffect)(()=>{K===`home`&&(ko(),Ao())},[K,G.id,ko,Ao]),(0,B.useEffect)(()=>{if(E.available)return V(`fs.archive.encrypted`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;Te(t).then(e=>{Object.keys(e).length!==0&&(vC(ti.current,t,e),r(n=>n.some(e=>e.listing?.path===t)?n.map(n=>{if(n.listing?.path!==t)return n;let r=!1,i=n.listing.entries.map(t=>t.isEncrypted||e[t.name]!==!0?t:(r=!0,{...t,isEncrypted:!0}));return r?{...n,listing:{...n.listing,entries:i}}:n}):n))},()=>void 0)})},[]),(0,B.useEffect)(()=>{if(!E.available)return;let e=E.on(e=>{e.type===`app.resume`&&window.setTimeout(()=>E.send({type:`app.ready`}),200)});return E.send({type:`app.ready`}),e},[]),(0,B.useEffect)(()=>{if(E.available)return V(`app.navigate`,e=>{if(typeof e?.path!=`string`)return;let t=e.path,{tabs:n}=J.current,r=e.startup===!0;r&&XS.has(t)?ZS(t):r&&!Yr.current?Xr.current.includes(t)||Xr.current.push(t):(r&&n.length===1&&n[0].fresh?vi(n[0].id,t):em(t)?vi(cC(J.current),t):Q(t,!0,!1),r&&ZS(t))})},[vi,Q]),(0,B.useEffect)(()=>{if(E.available)return V(`fs.measure`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;Ke(t).then(({sizes:e,counts:n})=>{Object.keys(e).length>0&&(_C($r.current,t,e),r(n=>n.some(e=>e.listing?.path===t)?n.map(n=>n.listing?.path===t?{...n,listing:{...n.listing,folderSizes:{...n.listing.folderSizes,...e}}}:n):n)),Object.keys(n).length>0&&(_C(ei.current,t,n),r(e=>e.some(e=>e.listing?.path===t)?e.map(e=>e.listing?.path===t?{...e,listing:{...e.listing,counts:{...e.listing.counts,...n}}}:e):e))},()=>void 0)})},[]),(0,B.useEffect)(()=>{let e=e=>{if(On(e.target))return;if(e.key===`BrowserBack`){e.preventDefault(),La();return}if(e.key===`BrowserForward`){e.preventDefault(),Ra();return}if(e.key===`Escape`&&L.open){e.preventDefault(),Vr();return}let t=Tn(e);if(H(z,`closeTab`,t)&&(e.preventDefault(),Fi(cC(J.current))),H(z,`newTab`,t)&&(e.preventDefault(),Q()),H(z,`reopenTab`,t)&&(e.preventDefault(),Ii()),H(z,`goBack`,t)&&(e.preventDefault(),La()),H(z,`goForward`,t)&&(e.preventDefault(),Ra()),H(z,`goUp`,t)&&(e.preventDefault(),za()),H(z,`find`,t)&&(e.preventDefault(),K===`files`?Hr():Ur()),H(z,`location`,t)&&(e.preventDefault(),zt(e=>e+1)),H(z,`home`,t)){e.preventDefault();let t=ce.find(e=>e.kind===`home`)?.path;t&&ua(t)}H(z,`iconsView`,t)&&(e.preventDefault(),K===`files`&&_o({mode:`grid`})),H(z,`detailsView`,t)&&(e.preventDefault(),K===`files`&&_o({mode:`list`})),H(z,`nextTab`,t)&&(e.preventDefault(),da(1)),H(z,`previousTab`,t)&&(e.preventDefault(),da(-1)),H(z,`hidden`,t)&&(e.preventDefault(),me().then(()=>{Ut(e=>e+1),Va()})),H(z,`undo`,t)&&(e.preventDefault(),mo(!0)),H(z,`redo`,t)&&(e.preventDefault(),mo(!1)),H(z,`statusCenter`,t)&&(e.preventDefault(),Hn(null),Bn(e=>!e)),H(z,`historyPanel`,t)&&(e.preventDefault(),Bn(!1),Hn(e=>e===`history`?null:`history`)),H(z,`sharePanel`,t)&&(e.preventDefault(),Bn(!1),Hn(e=>e===`share`?null:`share`)),H(z,`closedTabsPanel`,t)&&(e.preventDefault(),Bn(!1),Hn(e=>e===`closedTabs`?null:`closedTabs`)),H(z,`viewMenu`,t)&&(e.preventDefault(),K===`files`&&(Bn(!1),Hn(e=>e===`view`?null:`view`))),H(z,`fileTray`,t)&&(e.preventDefault(),lo()),H(z,`detailsPanel`,t)&&(e.preventDefault(),(K===`files`||K===`recycle`||K===`gallery`)&&Gt(e=>!e)),H(z,`overview`,t)&&(e.preventDefault(),Hn(null),Bn(!1),Ai(`home`)),H(z,`recycleBin`,t)&&(e.preventDefault(),Hn(null),Bn(!1),Ai(`recycle`)),H(z,`gallery`,t)&&(e.preventDefault(),Hn(null),Bn(!1),Ai(`gallery`)),H(z,`settings`,t)&&(e.preventDefault(),Hn(null),Bn(!1),Ai(`settings`)),H(z,`sidebar`,t)&&(e.preventDefault(),Mi()),H(z,`splitView`,t)?(e.preventDefault(),fa()):Object.keys(z).some(e=>e!==`openInNewTab`&&H(z,e,t))||K!==`files`||e.key.length!==1||e.key===` `||e.ctrlKey||e.altKey||e.metaKey||(e.preventDefault(),Kr(e.key))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[z,K,L.open,Fi,Ii,Q,La,Ra,za,Hr,Ur,Vr,Kr,_o,da,ua,ce,Va,mo,fa,Ai,Mi,lo]),(0,B.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),La()):(e.button===4||e.button===9)&&(e.preventDefault(),Ra())},t=e=>{(e.button===3||e.button===4||e.button===8||e.button===9)&&e.preventDefault()};return window.addEventListener(`mousedown`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`auxclick`,t),()=>{window.removeEventListener(`mousedown`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`auxclick`,t)}},[La,Ra]),(0,B.useEffect)(()=>{if(E.available)return V(`app.navigation`,e=>{switch(e?.direction){case`back`:La();break;case`forward`:Ra()}})},[La,Ra]);let zo=(0,B.useMemo)(()=>{let e=new Set;for(let n of t){if(oC(n)!==`files`)continue;let t=sC(n);if(t&&!Ll(t)){if(y(t)){let n=pC(p(t));n&&e.add(n)}else e.add(t)}}return[...e]},[t]),Bo=zo.join(`\0`);(0,B.useEffect)(()=>{if(!E.available)return;let e=()=>E.send({type:`fs.watch`,payload:{paths:zo,owner:`app`}});e();let t=window.setInterval(e,15e3);return()=>window.clearInterval(t)},[Bo,o]);let Vo=oC(Sr)===`files`?sC(Sr):``;(0,B.useEffect)(()=>{E.available&&E.send({type:`fs.focus`,payload:{path:Vo||null}})},[Vo]);let Ho=(0,B.useCallback)(()=>{let{tabs:e,activeId:t}=J.current,n=e.find(e=>e.id===t);if(!n||oC(n)!==`files`||n.loading)return;let r=sC(n);r&&X(n.id,r,!0)},[X]),Uo=(0,B.useRef)(new Map),Wo=(0,B.useRef)(o);(0,B.useEffect)(()=>{if(Wo.current===o)return;Wo.current=o;let e=Date.now();e-(Uo.current.get(o)??0)<1e3||(Uo.current.set(o,e),Ho())},[o,Ho]),(0,B.useEffect)(()=>{if(!E.available)return;let e=()=>{document.visibilityState===`visible`&&Ho()};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[Ho]),(0,B.useEffect)(()=>{if(!E.available)return;let e=e=>{let{tabs:t,activeId:n}=J.current;for(let r of t){if(oC(r)!==`files`||r.loading||e&&r.id!==n)continue;let t=sC(r);t&&Ll(t)&&X(r.id,t,!0)}},t=window.setInterval(()=>e(!0),5e3),n=window.setInterval(()=>e(!1),3e4);return()=>{window.clearInterval(t),window.clearInterval(n)}},[X]);let Go=(0,B.useCallback)((e,t)=>{let r=!0;for(let i of J.current.tabs){let a=i.listing;if(oC(i)!==`files`||!a||!n(a.path,e))continue;if(!t.every(e=>a.entries.some(t=>n(t.fullPath,e.path)))){r=!1;continue}let o=uC(i,Cr);Y(i.id,e=>{let r=e.listing;if(!r)return{};let a=[...r.entries],s=!1;for(let e of t){let t=a.findIndex(t=>n(t.fullPath,e.path));if(t<0)continue;let c=a[t],l=e.isDirectory?c.size:e.size;if(l===c.size&&c.modified===e.modified&&c.created===e.created&&c.isHidden===e.isHidden&&c.isSystem===e.isSystem)continue;let u={...c,size:l,modified:e.modified,created:e.created,isHidden:e.isHidden,isSystem:e.isSystem};a.splice(t,1),o.sort===`name`?a.splice(t,0,u):(a.splice(Bt(a,u,o),0,u),(r.total??0)>a.length&&si.current.add(i.id)),s=!0}return s?{listing:{...r,entries:a,signature:r.signature+1}}:{}})}return r},[Y,Cr]);(0,B.useEffect)(()=>{if(E.available)return V(`fs.changed`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;if(e.entries&&e.entries.length>0&&Go(t,e.entries))return;let r=J.current.tabs.filter(e=>oC(e)===`files`&&n(sC(e),t)),i=J.current.tabs.filter(e=>{let r=sC(e);return oC(e)===`files`&&r.length>0&&y(r)&&n(p(r),t)});if(r.length!==0||i.length!==0){ke(t);for(let e of i){let r=J.current.tabs.find(t=>t.id===e.id),i=r?sC(r):``;r&&oC(r)===`files`&&!r.loading&&y(i)&&n(p(i),t)&&X(e.id,i,!0)}r.length!==0&&Ze(t,!0,Tr,0,void 0,void 0,!0).then(e=>{let t=t=>ri({...e,folderSizes:{...t?.folderSizes??{},...e.folderSizes},counts:{...t?.counts??{},...e.counts}}),i=(r,a)=>{window.setTimeout(()=>{let o=J.current.tabs.find(e=>e.id===r);o&&oC(o)===`files`&&n(sC(o),e.path)&&(o.loading?a>1&&i(r,a-1):Y(r,()=>({listing:t(o.listing??void 0)})))},300)};for(let a of r){let r=J.current.tabs.find(e=>e.id===a.id);r&&oC(r)===`files`&&n(sC(r),e.path)&&(r.loading?i(a.id,10):Y(a.id,()=>({listing:t(r.listing??void 0)})))}},()=>void 0)}})},[Tr,X,Y,Go,ri]);let Ko=G.index>0,qo=G.index<G.history.length-1,Jo=(e,t)=>{let r=uC(e,Cr),i=e.listing?.path??e.history[e.index]??``,a=y(i),o=a&&x(i);return(0,W.jsx)(Nu,{platform:ye?.platform,busyPaths:In,confirmDelete:R?.confirmDelete??He().confirmDelete,cutPaths:ar,previewVideoAudio:R?.previewVideoAudio??He().previewVideoAudio,previewVideoAutoplay:R?.previewVideoAutoplay??He().previewVideoAutoplay,showDetails:!1,onPreviewInfo:t?Yt:Zt,onActivate:()=>tn(t?`primary`:`secondary`),enableShortcuts:!yr||(t?en===`primary`:en===`secondary`),error:e.error,find:e.id===Sr.id?{...L,currentPath:Fr<0?null:Pr[Fr]}:void 0,selectMatchesToken:e.id===Sr.id?Ge:0,imageStripHeight:Ar,listing:e.listing,loading:e.loading,onImageStripHeight:bo,readOnly:a&&!o||Ll(e.listing?.path??``),onOpen:(t,n)=>{n?Q(t):X(e.id,t)},onOpenFile:(t,n)=>{Ll(t)?$l(t).catch(e=>void F(fC(e))):S(t)?R?.archiveHandler??He().archiveHandler?n?Q(t):X(e.id,t):ve(t):y(t)?(async()=>{let e=await Ee(t,mt.current,hC(t));if(!e.path&&De(e.error)){let n=p(t),r=tt(n);r&&Xe(n);let i=await Le(n,!!r);i&&($e(n,i),e=await Ee(t,mt.current,i))}e.path?ve(e.path):e.error&&F(e.error)})():ve(t)},onRefresh:()=>{let t=e.listing?.path;t&&Ei(t)},onLoadMore:()=>void li(e.id),onLoadRest:()=>void di(e.id),onEnsureComplete:()=>void Z(e.id),onRename:Oi,onSelectionCountChange:t?Na:Pa,onSetTags:(t,n,r)=>xo(e.id,t,n,r),selectionMenuRequest:t?An.primary:An.secondary,onSort:t=>Co(e.id,t),onPaste:so,onClipboardChanged:()=>void Xa(),onTransfer:uo,onAddToTray:e=>void Ua(e),onAddFavorite:e=>void Ga(e),onRemoveFavorite:e=>void Ka(e),favoritePaths:Ot,onExtractArchive:(e,t)=>void ns(e,t),onOpenAsArchive:e=>void as(e),onAddToStartMenu:(e,t,n)=>void is(e,t,n),openOnSingleClick:R?.openOnSingleClick??He().openOnSingleClick,pendingRename:Mn&&t===(en===`primary`)&&n(Mn.directory,e.listing?.path??``)?Mn.path:null,pendingRenameToken:Mn?.token??0,refreshToken:Ht,shortcuts:z,showCheckboxes:R?.showCheckboxes??He().showCheckboxes,showImages:kr,view:r})},Yo=L.open&&(0,W.jsx)(M_,{current:Fr,focusToken:Ue,matchCase:L.matchCase,mode:L.mode,onClose:Vr,onMatchCase:()=>ze(e=>({...e,matchCase:!e.matchCase})),onMode:()=>ze(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>qr(1),onPrevious:()=>qr(-1),onQuery:e=>ze(t=>({...t,query:e})),onRegex:()=>ze(e=>({...e,regex:!e.regex})),query:L.query,regex:L.regex,total:Pr.length,onSelectMatches:Pr.length>0?()=>qe(e=>e+1):void 0}),Zo=K===`files`&&y(_r),Qo=Zo&&x(_r),$o=Zo&&G.listing?.archiveEncrypted===!0,es=async(e,t,n=!1)=>{let r=p(e),i=await et(r,t,mt.current,hC(r),n);if(!i.ok&&De(i.error)){let e=tt(r);e&&Xe(r);let a=await Le(r,!!e);a&&($e(r,a),i=await et(r,t,mt.current,a,n))}return i.cancelled||i.ok?null:i.error??``},ts=async(e,t)=>{let r=pC(e);if(!r)return null;let i=t===`named`;if(t===`auto`){let t=n(e,_r)?G.listing?.entries??[]:(await Ze(e,!1,!1,mt.current,hC(e))).entries;i=!(t.length===1&&t[0].isDirectory)}let a=r.includes(`\\`)?`\\`:`/`;return i?`${r.replace(/[\\/]+$/,``)}${a}${mC(e)}`:r},ns=async(t,r)=>{let i=r.endsWith(`-delete`),a=i?r.slice(0,-7):r,o=t.map(p),s=[];if(a===`choose`){let e=pC(o[0]),t=e?await oo(e):null;if(!t)return;for(let e of o)s.push({archive:e,target:t})}else for(let e of o){let t=await ts(e,a);t&&s.push({archive:e,target:t})}let c=[];for(let{archive:e,target:t}of s){let n=await es(e,t,i);n!==null&&c.push(n.length>0&&s.length>1?`${v(e)}: ${n}`:n)}Re();for(let e of new Set([...s.map(e=>e.target),_r]))Ei(e);if(c.length>0){F(`${e(`could_not_extract_the_archive`)}\n${c.join(`
`)}`);return}let l=i&&y(_r)?s.find(e=>n(p(_r),e.archive)):void 0;if(l){let e=pC(l.archive)??_r;Y(G.id,t=>({history:t.history.map((n,r)=>r===t.index?e:n)})),X(G.id,e,!0)}},rs=async(e,t)=>{await ns([e],t)},is=async(t,n,r)=>{let i=await jt(t,n,r);i.ok?r&&!i.pinned&&F(i.error??e(`the_shortcut_was_added_but_windows_did_not_pin_it`)):F(i.error??e(`could_not_add_the_shortcut`))},as=async t=>{await Qe(t)?(a(t),X(G.id,t)):F(e(`this_file_could_not_be_opened_as_an_archive`))},os=async e=>{Zo&&await rs(_r,e)},ss=async()=>{Zo&&await rs(_r,`choose`)},cs=(0,W.jsxs)(EC,{children:[(0,W.jsx)(DC,{"data-shortcut":U(z.goBack),disabled:!Ko,onClick:e=>{G.index>0&&wn(e)?Q(G.history[G.index-1]):La()},onContextMenu:e=>{G.index<=0||(e.preventDefault(),hn({x:e.clientX,y:e.clientY,tab:G,direction:`back`}))},title:e(`back`),type:`button`,children:(0,W.jsx)(bi,{})}),(0,W.jsx)(DC,{"data-shortcut":U(z.goForward),disabled:!qo,onClick:e=>{G.index<G.history.length-1&&wn(e)?Q(G.history[G.index+1]):Ra()},onContextMenu:e=>{G.index>=G.history.length-1||(e.preventDefault(),hn({x:e.clientX,y:e.clientY,tab:G,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,W.jsx)(xi,{})}),(0,W.jsx)(DC,{"data-shortcut":U(z.goUp),disabled:K!==`files`||!q,onClick:e=>{q&&(wn(e)?Q(q):ua(q))},title:e(`up_one_level`),type:`button`,children:(0,W.jsx)(_i,{})}),(0,W.jsx)(z_,{focusToken:Rt,icon:jr,label:K===`files`?void 0:e(Yp[K]),onContextMenu:K===`files`?(e,t,n)=>vn({x:t,y:n,path:e}):void 0,onNavigate:ua,path:K===`files`?_r:gr}),K===`files`&&(!Zo||Qo)&&(0,W.jsx)(DC,{onClick:e=>ja(e,_r,()=>void X(G.id,_r,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,W.jsx)(yi,{})}),(0,W.jsx)(DC,{"data-shortcut":U(z.find),onClick:()=>K===`files`?Hr():Ur(),title:e(`search`),type:`button`,children:(0,W.jsx)(gi,{})}),En.primary>0&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(LS,{}),(0,W.jsx)(DC,{onClick:e=>Fa(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,W.jsx)(Ta,{})})]}),(0,W.jsx)(`span`,{ref:Kn,style:{display:`contents`}}),Zo&&(0,W.jsxs)(OC,{children:[(0,W.jsx)(LS,{}),$o&&(0,W.jsxs)(kC,{title:e(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,W.jsx)(Ea,{size:12}),e(`encrypted`)]}),(0,W.jsx)(DC,{onClick:()=>void ss(),onContextMenu:e=>{e.preventDefault(),pn({x:e.clientX,y:e.clientY})},title:e(`extract_archive`),type:`button`,children:(0,W.jsx)(Hi,{})}),(0,W.jsx)(Lo,{icon:(0,W.jsx)(ma,{size:15}),onChange:e=>{let t=Number(e);pt(t),mt.current=t,Zo&&X(G.id,_r,!0)},options:iC.map(t=>({...t,label:e(t.label)})),tooltip:`${e(`archive_encoding`)}: ${e(iC.find(e=>e.value===String(ft))?.label??`auto`)}`,value:String(ft)})]})]}),ls=Ye.open?{...Ye,index:ot}:null,us=t=>{let n=em(t);return n?e(Yp[n]):Bl(t,Dr)??Jn(Or,t,rm(t)||e(`files`))};return(0,W.jsx)(Gn,{value:Or,children:(0,W.jsxs)(bC,{$rounded:je,children:[(0,W.jsx)(Mm,{settings:R,theme:St}),(0,W.jsx)(Ix,{activeId:G.id,closedTabs:$n,groups:m.map(e=>({...e,count:jo.filter(t=>t.group===e.id).length})),selectedTabs:u,onClose:Fi,onGroupContextMenu:(e,t,n)=>D({x:t,y:n,group:e}),onNewTab:()=>Q(),onReorder:wo,onReorderGroup:ra,onReorderGroupToEnd:aa,onReorderToEnd:ia,savedGroups:C.map(e=>({name:e.name,color:e.color,count:e.tabs.length})),onRestoreSavedGroup:ea,onOpenHistory:e=>Ai(`history`,e),onRestoreClosed:Li,onTabContextMenu:ca,onTabSelect:Bi,onToggleGroup:qi,onTransferToTab:uo,onSelect:c,onViewChange:_o,onColumns:vo,onShowImages:yo,showImages:kr,tasks:Pn,onClearTasks:fo,onCancelTask:po,activityOpen:zn,onActivityOpenChange:Bn,panel:Vn,onPanelChange:Hn,trayCount:cr.length+tr.length,trayVisible:or,onToggleTray:lo,split:yr,canSplit:K===`files`,onToggleSplit:fa,details:Wt,canDetails:K===`files`||K===`recycle`||K===`gallery`,onToggleDetails:()=>Gt(e=>!e),currentFolder:K===`files`&&!Ll(_r)?_r:``,shortcuts:z,view:wr,tabs:t.filter(e=>!e.hidden).map(n=>{let r=oC(n),i=sC(n),a=n.splitWith?t.find(e=>e.id===n.splitWith):void 0,o=a?sC(a):``;return{id:n.id,kind:r,path:a?`${i}  |  ${o}`:i,place:r===`files`?qn(Or,i):void 0,archive:r===`files`&&y(i),split:!!a,pinned:n.pinned,groupId:n.group,title:r===`files`?Bl(i,Dr)??Jn(Or,i,v(i)||e(`files`)):e(Yp[r]),partner:a?{title:Bl(o,Dr)??Jn(Or,o,v(o)||e(`files`)),place:qn(Or,o)}:void 0}})}),(0,W.jsxs)(xC,{children:[(0,W.jsx)(tv,{activeKind:K,asideRef:Un,currentPath:K===`files`?gr:``,drives:fe,historyVersion:Mt,onNavigate:ua,onOpenView:Ai,homePath:ce.find(e=>e.kind===`home`)?.path??``,places:ce,recent:ht,recentLimit:vt,version:It}),(0,W.jsxs)(wC,{ref:Ir,children:[(0,W.jsxs)(FC,{children:[(0,W.jsxs)(IC,{children:[K!==`files`&&cs,(0,W.jsx)(TC,{children:(0,W.jsxs)(B.Suspense,{fallback:null,children:[K!==`files`&&Ye.open&&(0,W.jsx)(M_,{current:ot,focusToken:rt,matchCase:Ye.matchCase,mode:Ye.mode,onClose:Wr,onMatchCase:()=>nt(e=>({...e,matchCase:!e.matchCase})),onMode:()=>nt(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Gr(1),onPrevious:()=>Gr(-1),onQuery:e=>nt(t=>({...t,query:e})),onRegex:()=>nt(e=>({...e,regex:!e.regex})),placeholder:e(`search`),query:Ye.query,regex:Ye.regex,total:lt,onSelectMatches:K===`gallery`||K===`recycle`?()=>qe(e=>e+1):void 0}),K===`files`?yr&&vr?(0,W.jsxs)(jC,{ref:ka,children:[(0,W.jsxs)(MC,{style:{flex:oe},children:[(0,W.jsxs)(AC,{$active:en===`primary`,onPointerDown:()=>tn(`primary`),children:[(0,W.jsx)(DC,{"data-shortcut":U(z.goBack),disabled:!Ko,onClick:e=>{let t=G.index-1;t<0||(wn(e)?Q(G.history[t]):Ti(G.id,G.history[t],t))},onContextMenu:e=>{G.index<=0||(e.preventDefault(),hn({x:e.clientX,y:e.clientY,tab:G,direction:`back`}))},title:e(`back`),type:`button`,children:(0,W.jsx)(bi,{})}),(0,W.jsx)(DC,{"data-shortcut":U(z.goForward),disabled:!qo,onClick:e=>{let t=G.index+1;t>=G.history.length||(wn(e)?Q(G.history[t]):Ti(G.id,G.history[t],t))},onContextMenu:e=>{G.index>=G.history.length-1||(e.preventDefault(),hn({x:e.clientX,y:e.clientY,tab:G,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,W.jsx)(xi,{})}),(0,W.jsx)(DC,{"data-shortcut":U(z.goUp),disabled:!q,onClick:e=>{q&&(wn(e)?Q(q):X(G.id,q))},title:e(`up_one_level`),type:`button`,children:(0,W.jsx)(_i,{})}),(0,W.jsx)(z_,{focusToken:en===`primary`?Rt:void 0,onContextMenu:(e,t,n)=>vn({x:t,y:n,path:e}),onNavigate:(e,t)=>t?Q(e):void X(G.id,e),path:_r}),(0,W.jsx)(DC,{onClick:e=>ja(e,_r,()=>void X(G.id,_r,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,W.jsx)(yi,{})}),(0,W.jsx)(DC,{"data-shortcut":U(z.find),onClick:Hr,title:e(`search`),type:`button`,children:(0,W.jsx)(gi,{})}),En.primary>0&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(LS,{}),(0,W.jsx)(DC,{onClick:e=>Fa(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,W.jsx)(Ta,{})})]})]}),Jo(G,!0),en===`primary`&&Yo]}),(0,W.jsx)(NC,{onDoubleClick:()=>se(.5),onPointerDown:Aa,title:e(`drag_to_resize_double_click_to_reset`)}),(0,W.jsxs)(MC,{$enter:!0,style:{flex:1-oe},children:[(0,W.jsxs)(AC,{$active:en===`secondary`,onPointerDown:()=>tn(`secondary`),children:[(0,W.jsx)(DC,{"data-shortcut":U(z.goBack),disabled:vr.index<=0,onClick:e=>{let t=vr.index-1;t<0||(wn(e)?Q(vr.history[t]):Ti(vr.id,vr.history[t],t))},onContextMenu:e=>{vr.index<=0||(e.preventDefault(),hn({x:e.clientX,y:e.clientY,tab:vr,direction:`back`}))},title:e(`back`),type:`button`,children:(0,W.jsx)(bi,{})}),(0,W.jsx)(DC,{"data-shortcut":U(z.goForward),disabled:vr.index>=vr.history.length-1,onClick:e=>{let t=vr.index+1;t>=vr.history.length||(wn(e)?Q(vr.history[t]):Ti(vr.id,vr.history[t],t))},onContextMenu:e=>{vr.index>=vr.history.length-1||(e.preventDefault(),hn({x:e.clientX,y:e.clientY,tab:vr,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,W.jsx)(xi,{})}),(0,W.jsx)(DC,{"data-shortcut":U(z.goUp),disabled:!xr,onClick:e=>{xr&&(wn(e)?Q(xr):X(vr.id,xr))},title:e(`up_one_level`),type:`button`,children:(0,W.jsx)(_i,{})}),(0,W.jsx)(z_,{focusToken:en===`secondary`?Rt:void 0,onContextMenu:(e,t,n)=>vn({x:t,y:n,path:e}),onNavigate:(e,t)=>t?Q(e):void X(vr.id,e),path:br}),(0,W.jsx)(DC,{onClick:e=>ja(e,br,()=>void X(vr.id,br,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,W.jsx)(yi,{})}),(0,W.jsx)(DC,{"data-shortcut":U(z.find),onClick:Hr,title:e(`search`),type:`button`,children:(0,W.jsx)(gi,{})}),En.secondary>0&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(LS,{}),(0,W.jsx)(DC,{onClick:e=>Fa(`secondary`,e),title:e(`selection_menu`),type:`button`,children:(0,W.jsx)(Ta,{})})]})]}),Jo(vr,!1),en===`secondary`&&Yo]})]}):(0,W.jsxs)(W.Fragment,{children:[cs,(0,W.jsxs)(PC,{children:[Jo(G,!0),Yo]})]}):K===`home`?(0,W.jsx)(WS,{platform:ye?.platform,drives:fe,find:ls,historyVersion:Mt,onSearchMatches:dt,homePath:ce.find(e=>e.kind===`home`)?.path??``,onDrivesChanged:Ao,onHistoryChanged:()=>Nt(e=>e+1),onAddToTray:e=>void Ua(e),onAddFavorite:e=>void Ga(e),onRemoveFavorite:e=>void Ka(e),favoritePaths:Ot,onExtractArchive:(e,t)=>void ns(e,t),onOpenAsArchive:e=>void as(e),onAddToStartMenu:(e,t,n)=>void is(e,t,n),settingsVersion:It,theme:St,onOpen:ua,onLayoutChanged:Oo,onPlacesChanged:ue,onRecentCleared:ko,places:ce,recent:ht,recentLimit:vt,visibilityVersion:Ht}):K===`settings`?(0,W.jsx)(GS,{appInfo:ye,find:ls,focusSection:P,onSearchMatches:dt,onSettingsChanged:Oo}):K===`gallery`?(0,W.jsx)(KS,{platform:ye?.platform,toolbarSlot:Wn,onStatusChange:Xn,confirmDelete:R?.confirmDelete??He().confirmDelete,find:ls,onSearchMatches:dt,openOnSingleClick:R?.openOnSingleClick??He().openOnSingleClick,onAddToTray:e=>void Ua(e),onAddFavorite:e=>void Ga(e),onRemoveFavorite:e=>void Ka(e),favoritePaths:Ot,onExtractArchive:(e,t)=>void ns(e,t),onOpenAsArchive:e=>void as(e),onAddToStartMenu:(e,t,n)=>void is(e,t,n),shortcuts:z,showCheckboxes:R?.showCheckboxes??He().showCheckboxes,selectMatchesToken:Ge,onPreviewChange:_a,view:wr}):K===`history`?(0,W.jsx)(JS,{onOpen:(e,t)=>t?Q(e):ua(e),onStatusChange:Xn,toolbarSlot:Wn}):(0,W.jsx)(qS,{find:ls,toolbarSlot:Wn,onStatusChange:Xn,onOpenLocation:ua,onShowDetails:()=>Gt(!0),platform:ye?.platform,selectMatchesToken:Ge,onPreviewChange:ya})]})},K)]}),(K===`files`||K===`gallery`||K===`recycle`)&&(0,W.jsx)(js,{emptyNote:e(`nothing_selected`),info:Sa,onWidth:ha,open:Wt,selectionNote:Ca,videoAudio:R?.previewVideoAudio??He().previewVideoAudio,videoAutoplay:R?.previewVideoAutoplay??He().previewVideoAutoplay,width:Kt})]}),(0,W.jsxs)(VC,{children:[(0,W.jsx)(`span`,{children:wa}),ye?(0,W.jsxs)(LC,{children:[(0,W.jsx)(_p,{}),Oa&&(0,W.jsx)(Of,{git:Oa}),(0,W.jsxs)(`span`,{children:[`v`,ye.version,` · `,ye.platform]}),ye.debug&&(0,W.jsx)(BC,{children:`debug`}),Ce?.available&&(0,W.jsxs)(RC,{onClick:e=>{Oe(`updates`),Ai(`settings`,wn(e))},title:e(`version_version_is_available`,{version:Ce.latest}),type:`button`,children:[(0,W.jsx)(zC,{}),e(`update_available`)]})]}):(0,W.jsxs)(LC,{children:[Oa&&(0,W.jsx)(Of,{git:Oa}),(0,W.jsx)(`span`,{children:e(`browser_preview`)})]})]})]})]}),(0,W.jsx)(_l,{clipboardItems:tr,clipboardMove:rr,currentDirectory:K===`files`?gr:``,items:cr,onAdd:e=>void Ua(e),onClear:qa,onClose:()=>sr(!1),onCopyToClipboard:e=>void Za(e),onPosition:co,onRemove:Wa,onTransfer:uo,position:pr,visible:or}),nn&&(0,W.jsx)(Po,{creationOnly:!0,directory:nn.directory,menu:{x:nn.x,y:nn.y,paths:[],background:!0},onClose:()=>rn(null),onCreateFile:e=>void Ia(e),onCreateFolder:e=>void Ia(null,e),shortcuts:z}),_n&&(0,W.jsx)(Po,{allowCompression:!0,directory:pC(_n.path)??_n.path,menu:{x:_n.x,y:_n.y,paths:[_n.path]},onAddToTray:e=>void Ua(e),onAddFavorite:e=>void Ga(e),onRemoveFavorite:e=>void Ka(e),favoritePaths:Ot,onExtractArchive:(e,t)=>void ns(e,t),onOpenAsArchive:e=>void as(e),onAddToStartMenu:(e,t,n)=>void is(e,t,n),onArchiveCreated:e=>{e&&Ei(pC(_n.path)??_n.path)},onClose:()=>vn(null),onCompressTo:(e,t)=>Sn({paths:e,name:t}),onCopy:(e,t)=>void kt(e,t),onDelete:e=>void Dt(e,!1).then(()=>Ei(pC(_n.path)??_n.path)),onOpen:(e,t)=>t?Q(e):void X(G.id,e),onOpenFile:e=>void ve(e),onPaste:e=>void Ft(e).then(t=>{t.ok&&Ei(e)}),onRefresh:()=>Ei(_n.path),shortcuts:z,target:{path:_n.path,isDirectory:!0}}),yn&&(0,W.jsx)(Xo,{initialDirectory:pC(_n?.path??_r)??_r,initialName:yn.name,onCancel:()=>Sn(null),onCompress:async e=>{let t=await Et(yn.paths,e);return t.cancelled?!0:(!t.ok&&t.error&&F(t.error),t.ok)}}),mn&&(0,W.jsx)(So,{items:[{label:us(mn.tab.history[mn.tab.index]??``),icon:(0,W.jsx)(nm,{location:mn.tab.history[mn.tab.index]??``}),tooltip:mn.tab.history[mn.tab.index]??``,disabled:!0,onSelect:()=>void 0},...mn.tab.history.map((e,t)=>({path:e,index:t})).filter(({index:e})=>mn.direction===`back`?e<mn.tab.index:e>mn.tab.index).sort((e,t)=>mn.direction===`back`?t.index-e.index:e.index-t.index).slice(0,24).map(({path:e,index:t})=>({label:us(e),icon:(0,W.jsx)(nm,{location:e}),tooltip:e,onSelect:()=>{let n=mn.tab;hn(null),Ti(n.id,e,t)}}))],onClose:()=>hn(null),x:mn.x,y:mn.y}),T&&`tab`in T&&(0,W.jsx)(So,{items:sa(T.tab),onClose:()=>D(null),x:T.x,y:T.y}),T&&`group`in T&&(0,W.jsx)(So,{items:la(T.group),onClose:()=>D(null),x:T.x,y:T.y}),k&&(0,W.jsx)(th,{colors:k.kind===`new-group`?$S.map((t,n)=>({value:t,label:e(eC[n])})):void 0,confirmLabel:e(`ok`),initial:k.kind===`rename-group`?k.value:e(`group`),initialColor:k.kind===`new-group`?$S[m.length%$S.length]:void 0,onCancel:()=>ee(null),onConfirm:oa,title:k.kind===`rename-group`?e(`rename_group`):e(`new_group`)}),an&&(0,W.jsx)(So,{items:[{label:e(`extract_here`),onSelect:()=>void os(`here`)},{label:e(`extract_to_a_folder_named_after_the_archive`),onSelect:()=>void os(`named`)},{label:e(`auto_extract_to_the_current_folder`),onSelect:()=>void os(`auto`)},{label:e(`extract_here_and_delete`),separatorBefore:!0,onSelect:()=>void os(`here-delete`)},{label:e(`extract_to_a_folder_and_delete_archive`),onSelect:()=>void os(`named-delete`)},{label:e(`auto_extract_and_delete_archive`),onSelect:()=>void os(`auto-delete`)}],onClose:()=>pn(null),x:an.x,y:an.y}),ur&&(0,W.jsx)(Lm,{action:ur.prompt.action,delaySeconds:ur.prompt.delaySeconds,hits:ur.prompt.hits,onCancel:()=>{ur.resolve(!1),dr(null)},onConfirm:()=>{ur.resolve(!0),dr(null)},permanent:ur.prompt.permanent},ur.id),(0,W.jsx)(dh,{}),(0,W.jsx)(S_,{}),(0,W.jsx)(x_,{}),Me&&(0,W.jsx)(Sh,{request:Me}),Ne&&(0,W.jsx)(qg,{conflicts:Ne.conflicts,move:Ne.move,defaultAction:R?.conflictDefaultAction??He().conflictDefaultAction,remember:R?.conflictRememberChoice??He().conflictRememberChoice,onResolve:e=>{Ne.resolve(e),Pe(null)}}),re&&(0,W.jsx)(bS,{code:re.code,deviceName:re.deviceName,onAccept:()=>{Yl(re.requestId,!0),ie(null)},onReject:()=>{Yl(re.requestId,!1),ie(null)}}),(0,W.jsx)(dS,{}),(0,W.jsx)(te,{})]})})}var bC=C.div`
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
`,xC=C.div`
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
`,SC=C.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--text-muted);
`,CC=C.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
    background: transparent;
`,wC=C.main`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    margin-left: 56px;
`,TC=C.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    ${Pe}
`,EC=C.header`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,DC=IS,OC=C.div`
    display: flex;
    align-items: center;
    gap: 7px;
    margin-left: auto;
`,kC=C.span`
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
`,AC=C.div`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.07)`:`rgba(var(--bg-rgb), 0.58)`};
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    transition: background 140ms ease;
`,jC=C.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,MC=C.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
    ${({$enter:e})=>e?ze:``}
`,NC=C.div`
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
        ${P}
    }

    &:hover::before,
    &:active::before {
        background: var(--accent-primary);
        box-shadow: 0 0 6px rgba(var(--accent-rgb), 0.45);
    }
`,PC=C.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,FC=C.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,IC=C.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,LC=C.span`
    display: inline-flex;
    align-items: center;
    gap: 10px;
`,RC=C.button`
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
`,zC=C.span`
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.22);
`,BC=C.span`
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
`,VC=C.footer`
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
`;async function HC(){return E.available?await E.request(`picker.request`,void 0,5e3):null}document.documentElement.dataset.theme=oe()?`dark`:`light`;var UC=typeof CSS<`u`&&(CSS.supports(`backdrop-filter`,`blur(1px)`)||CSS.supports(`-webkit-backdrop-filter`,`blur(1px)`));document.documentElement.classList.toggle(`backdrop-blur`,UC),window.addEventListener(`pagehide`,eo);var WC=document.getElementById(`root`),GC=new URLSearchParams(window.location.search).get(`picker`),KC=GC===`folder`||GC===`file`||GC===`save`?(0,B.lazy)(()=>US(()=>import(`./PickerWindow-WJTyN6FB.js`).then(e=>({default:e.PickerWindow})),__vite__mapDeps([11,1,2,3,4,6,8,0,5]))):null,qC=KC===null?Promise.resolve(null):HC().catch(()=>null);if(WC){let e=e=>{Xa(),(0,It.createRoot)(WC).render((0,W.jsx)(B.StrictMode,{children:(0,W.jsx)(ee,{children:KC===null?(0,W.jsx)(yC,{}):(0,W.jsx)(B.Suspense,{fallback:null,children:(0,W.jsx)(KC,{defaultExtension:e?.defaultExtension??``,extensions:e?.extensions??[],types:e?.types??``,typeIndex:e?.typeIndex??0,initial:e?.initial??``,initialName:e?.initialName??``,lastExtension:e?.lastExtension??``,mode:GC===`folder`?`folder`:`file`,multiple:e?.multiple??!1,save:GC===`save`})})})}))};Promise.all([Se().catch(()=>null),qC]).then(([t,n])=>{t!==null&&(hn(t.shortcuts),l(t.timeFormat,t.timeFormatPattern)),e(n)})}export{Lo as $,Kn as $t,bu as A,Aa as At,nu as B,na as Bt,nm as C,Pi as Ct,Cu as D,Ci as Dt,Nu as E,Gi as Et,tu as F,Ta as Ft,cl as G,gi as Gt,cu as H,Sa as Ht,iu as I,Zi as It,xc as J,Oa as Jt,Xc as K,fa as Kt,Jl as L,pa as Lt,eu as M,Na as Mt,su as N,Ti as Nt,pu as O,ma as Ot,Kl as P,Ea as Pt,oc as Q,qn as Qt,ql as R,Da as Rt,dm as S,Ma as St,em as T,pi as Tt,Xl as U,yi as Ut,au as V,wi as Vt,zl as W,vi as Wt,tc as X,ja as Xt,lc as Y,ji as Yt,cc as Z,Bi as Zt,mm as _,Zt as _n,va as _t,yS as a,gn as an,ro as at,vm as b,Xt as bn,ta as bt,tv as c,_n as cn,Ii as ct,x_ as d,wn as dn,xi as dt,kn as en,Po as et,qg as f,$t as fn,_i as ft,jm as g,Qt as gn,Di as gt,Lm as h,rn as hn,Si as ht,gS as i,Tn as in,oo as it,ru as j,ka as jt,vu as k,Q as kt,z_ as l,vn as ln,Hi as lt,dh as m,en as mn,Mi as mt,IS as n,Rn as nn,xo as nt,lx as o,En as on,io as ot,vh as p,Yt as pn,ua as pt,Ac as q,xa as qt,LS as r,jn as rn,so as rt,sx as s,bn as sn,La as st,US as t,An as tn,So as tt,M_ as u,yn as un,bi as ut,pm as v,tn as vn,Ni as vt,im as w,mi as wt,ym as x,V as xn,hi as xt,hm as y,an as yn,Ki as yt,ou as z,Qi as zt};