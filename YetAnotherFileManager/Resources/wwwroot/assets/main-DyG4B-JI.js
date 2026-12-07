const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/OverviewView-DQz7GqQa.js","assets/dist-CYaT4qoF.js","assets/ConfirmDialog-BaReAls1.js","assets/theme-DZeTjFF1.js","assets/theme--y6MTsAR.css","assets/textSearch-DooHunhV.js","assets/operations-BLbCfOjM.js","assets/SettingsView-a3r-zWDv.js","assets/GalleryView-Dmo2iimr.js","assets/RecycleView-BLVO-IAT.js","assets/HistoryView-D0JDYHMX.js","assets/PickerWindow-B_bXDoDx.js"])))=>i.map(i=>d[i]);
import{C as e,D as t,E as n,O as r,S as i,T as a,_ as o,a as s,b as c,c as l,f as u,h as d,k as f,l as p,m,p as h,r as g,s as _,u as v,v as y,w as b,x,y as S}from"./theme-DZeTjFF1.js";import{A as C,C as w,E as T,P as E,S as D,_ as O,b as k,g as ee,i as A,j as te,k as ne,m as re,p as ie,r as ae,u as j,v as oe,y as M}from"./dist-CYaT4qoF.js";import{A as se,C as ce,Ct as le,D as ue,E as de,G as fe,H as pe,I as me,K as he,N,P as ge,Q as _e,R as P,T as F,V as ve,Z as I,_t as ye,a as be,at as xe,b as Se,bt as Ce,c as we,d as L,dt as Te,et as Ee,f as De,ft as Oe,g as ke,gt as Ae,ht as je,i as Me,j as Ne,k as Pe,l as Fe,lt as Ie,mt as Le,n as R,o as Re,pt as ze,q as Be,r as Ve,rt as He,s as Ue,st as We,t as Ge,tt as Ke,u as qe,vt as Je,w as Ye,x as Xe,xt as Ze,y as Qe,yt as $e}from"./ConfirmDialog-BaReAls1.js";import{A as et,C as tt,D as nt,E as rt,F as it,I as at,M as ot,N as st,O as ct,P as lt,S as ut,T as dt,_ as ft,a as pt,b as mt,c as ht,d as gt,f as _t,g as vt,h as yt,i as z,j as bt,k as xt,l as St,m as Ct,n as wt,o as Tt,p as Et,r as Dt,s as Ot,t as kt,u as At,v as jt,w as Mt,x as B,y as Nt}from"./operations-BLbCfOjM.js";var V=E(te(),1),Pt=r();function Ft(e){let t=e.name.lastIndexOf(`.`);return t<0?``:e.name.slice(t)}function It(e,t){let n=e.toLowerCase(),r=t.toLowerCase();return n<r?-1:+(n>r)}function Lt(e,t,n,r){if(e.isDirectory!==t.isDirectory)return e.isDirectory?-1:1;let i=n===`size`?e.size-t.size:n===`modified`?e.modified-t.modified:n===`created`?e.created-t.created:n===`type`?It(Ft(e),Ft(t)):It(e.name,t.name);return i===0&&n!==`name`&&(i=It(e.name,t.name)),r?-i:i}function Rt(e,t,n){let r=0,i=e.length;for(;r<i;){let a=r+i>>1;Lt(e[a],t,n.sort,n.sortDescending)<0?r=a+1:i=a}return r}function zt(e,t){return[...e].sort((e,n)=>Lt(e,n,t.sort,t.sortDescending))}var Bt=new Map,Vt=new Map,Ht=new Set,H=new Set,Ut=new Map;async function Wt(e){if(T.available){if(Ht.has(e))H.add(e);else{Ht.add(e);try{let t=Vt.get(e)??0,n=await T.request(`app.ping.pending`,{type:e,since:t});Vt.set(e,n.version??t);for(let t of n.items??[]){let n;try{n=JSON.parse(t.json)}catch{continue}for(let t of[...Bt.get(e)??[]])try{t(n)}catch{}}}catch{}finally{Ht.delete(e),H.delete(e)&&Wt(e)}}}}function Gt(e,t){let n=Bt.get(e);n||(n=new Set,Bt.set(e,n));let r=e=>t(e);return n.add(r),!Ut.has(e)&&T.available&&Ut.set(e,T.on(t=>{t.type===e&&Wt(e)})),n.size===1&&Wt(e),()=>{n.delete(r),n.size>0||(Bt.delete(e),Ut.get(e)?.(),Ut.delete(e))}}var Kt={managed:0,private:0,workingSet:0,available:0};async function qt(){return T.available?await T.request(`app.memory`):Kt}async function Jt(){return T.available?await T.request(`app.memory.trim`):Kt}async function Yt(){return T.available?(await T.request(`app.memory.webview`)).ok===!0:!1}async function Xt(){T.available&&await T.request(`app.openCrashDumps`)}var Zt={registered:!1,pathMatches:!1,registeredPath:null};async function Qt(){return T.available?await T.request(`app.scheme`):Zt}async function $t(e){return T.available?await T.request(`app.scheme.set`,{enabled:e}):Zt}var en={supported:!1,mode:`none`,active:!1,error:null};async function tn(){return T.available?await T.request(`app.startup`):en}async function nn(e){return T.available?await T.request(`app.startup.set`,{mode:e}):en}async function rn(){return T.available?(await T.request(`app.tasks`)).tasks:[]}async function an(){T.available&&await T.request(`app.tasks.clear`)}async function on(e,t){return T.available?(await T.request(`app.tasks.start`,{kind:e,label:t})).id??null:null}async function sn(e,t=null){T.available&&e&&await T.request(`app.tasks.finish`,{id:e,failed:t!==null,error:t})}var cn={};function ln(e){let t={};for(let[n,r]of Object.entries(e??{}))t[n]=dn(r);cn=t,gn=hn(cn,`openInNewTab`)}function un(){return{...cn}}function dn(e){return(e??``).split(`|`).map(e=>e.trim()).filter(Boolean)}function fn(e){return e.join(`|`)}function pn(e){let t={};for(let[n,r]of Object.entries(e))t[n]=fn(r);return t}function mn(e){let t={...cn};for(let[n,r]of Object.entries(e??{}))n in t&&(t[n]=dn(r));return t}function U(e,t,n){return e[t]?.includes(n)??!1}function hn(e,t){return e[t]?.[0]??``}var gn=``;function _n(e){gn=e.trim()}function vn(e){let t=gn.split(`+`).filter(Boolean);return t.length!==0&&t.every(t=>t===`ctrl`?e.ctrlKey:t===`alt`?e.altKey:t===`shift`&&e.shiftKey)}function yn(e){let t=[];e.ctrlKey&&t.push(`ctrl`),e.altKey&&t.push(`alt`),e.shiftKey&&t.push(`shift`),e.metaKey&&t.push(`meta`);let n=e.key.toLowerCase();return n!==`control`&&n!==`alt`&&n!==`shift`&&n!==`meta`&&t.push(n===` `?`space`:n),t.join(`+`)}function bn(e){return e.split(`+`).filter(Boolean).map(e=>xn[e]??(e.length===1?e.toUpperCase():e.charAt(0).toUpperCase()+e.slice(1))).join(` + `)}function W(e){return(e??[]).filter(Boolean).map(bn).join(` / `)}var xn={arrowleft:`←`,arrowright:`→`,arrowup:`↑`,arrowdown:`↓`,backspace:`Backspace`,delete:`delete`,enter:`Enter`,escape:`Esc`,space:`Space`,tab:`Tab`};function Sn(e){return e instanceof HTMLElement?e.isContentEditable||[`INPUT`,`TEXTAREA`,`SELECT`].includes(e.tagName):!1}var Cn={open:!1,query:``,mode:`dim`,matchCase:!1,regex:!1},wn={query:``,mode:`dim`,matchCase:!1,regex:!1,currentPath:null};function Tn(e,t){if(t.query.length===0)return[];if(!t.regex){let n=t.matchCase?e:e.toLowerCase(),r=On(t),i=[],a=0;for(;;){let e=n.indexOf(r,a);if(e<0)break;i.push([e,e+r.length]),a=e+Math.max(r.length,1)}return i.length>0?i:null}let n=jn(t);if(n===null)return null;let r=[];for(let t of e.matchAll(n))t[0].length!==0&&t.index!==void 0&&r.push([t.index,t.index+t[0].length]);return r.length>0?r:null}var En=`\0`,Dn=``;function On(e){return e.query!==En&&(En=e.query,Dn=e.query.toLowerCase()),Dn}var kn=`\0`,An=null;function jn(e){let t=`${e.matchCase?`1`:`0`}\0${e.query}`;if(t===kn)return An;kn=t;try{An=new RegExp(e.query,e.matchCase?`g`:`gi`)}catch{An=null}return An}function Mn(e,t){return Tn(e,t)!==null}var Nn=[{kind:`image`,label:`images`},{kind:`video`,label:`videos`},{kind:`document`,label:`documents`},{kind:`audio`,label:`audio`},{kind:`design`,label:`design_files`}],Pn={image:new Set([`.jpg`,`.jpeg`,`.png`,`.gif`,`.webp`,`.bmp`,`.avif`,`.heic`,`.heif`,`.tif`,`.tiff`,`.svg`,`.ico`,`.tga`,`.dds`,`.hdr`,`.exr`,`.pcx`,`.dib`,`.jxl`,`.jpe`,`.jfif`,`.apng`]),video:new Set([`.mp4`,`.m4v`,`.mov`,`.wmv`,`.avi`,`.mkv`,`.webm`,`.mpg`,`.mpeg`,`.3gp`,`.3g2`,`.ts`,`.m2ts`,`.mts`,`.flv`,`.ogv`,`.asf`,`.vob`,`.rm`,`.rmvb`]),document:new Set([`.pdf`,`.xps`,`.oxps`,`.doc`,`.docx`,`.xls`,`.xlsx`,`.ppt`,`.pptx`,`.odt`,`.ods`,`.odp`]),audio:new Set([`.mp3`,`.m4a`,`.aac`,`.flac`,`.wav`,`.ogg`,`.oga`,`.opus`,`.wma`]),design:new Set([`.psd`,`.psb`,`.ai`,`.eps`])};function Fn(e){let t=Ln(e);for(let{kind:e}of Nn)if(Pn[e].has(t))return e;return null}function In(e){return Fn(e)!==null}function Ln(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t).toLowerCase():``}var Rn=(0,V.createContext)({places:{},useIcons:!1}),zn=Rn.Provider;function Bn(){return(0,V.useContext)(Rn)}function Vn(e,t){return e.places[i(t)]}function Hn(e,t,n){return Vn(e,t)?.name||n}var G=w(),Un=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M3 10.5 12 3l9 7.5`}),(0,G.jsx)(`path`,{d:`M5.5 9.5V21h13V9.5`}),(0,G.jsx)(`path`,{d:`M9.5 21v-6h5v6`})]}),Wn=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,G.jsx)(`path`,{d:`M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2.5h7.5A2.5 2.5 0 0 1 21 10v7.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z`})}),Gn=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M6 3h8l4 4v14H6z`}),(0,G.jsx)(`path`,{d:`M14 3v4h4`})]}),Kn=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{height:7,rx:2,width:18,x:3,y:5}),(0,G.jsx)(`rect`,{height:7,rx:2,width:18,x:3,y:12}),(0,G.jsx)(`path`,{d:`M7 8.5h.01M7 15.5h.01`})]}),qn=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`circle`,{cx:11,cy:11,r:7}),(0,G.jsx)(`path`,{d:`m20 20-3.5-3.5`})]}),Jn=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M12 19V5`}),(0,G.jsx)(`path`,{d:`m5 12 7-7 7 7`})]}),Yn=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M20 11a8 8 0 1 0-2.3 5.7`}),(0,G.jsx)(`path`,{d:`M20 4v7h-7`})]}),Xn=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M12 5v14`}),(0,G.jsx)(`path`,{d:`M5 12h14`})]}),Zn=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M19 12H5`}),(0,G.jsx)(`path`,{d:`m12 19-7-7 7-7`})]}),Qn=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M5 12h14`}),(0,G.jsx)(`path`,{d:`m12 5 7 7-7 7`})]}),$n=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`currentColor`,...e,children:(0,G.jsx)(`path`,{d:`M9.2 4.6 19.8 12 9.2 19.4z`})}),er=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`circle`,{cx:12,cy:12,r:3.2}),(0,G.jsx)(`path`,{d:`M19.5 13.6a7.6 7.6 0 0 0 0-3.2l1.7-1.3-1.9-3.3-2 .8a7.6 7.6 0 0 0-2.8-1.6L14.2 3h-3.8l-.3 2a7.6 7.6 0 0 0-2.8 1.6l-2-.8-1.9 3.3 1.7 1.3a7.6 7.6 0 0 0 0 3.2l-1.7 1.3 1.9 3.3 2-.8a7.6 7.6 0 0 0 2.8 1.6l.3 2h3.8l.3-2a7.6 7.6 0 0 0 2.8-1.6l2 .8 1.9-3.3z`})]}),tr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M9 3h6l-1 6 3 3H7l3-3z`}),(0,G.jsx)(`path`,{d:`M12 12v8`})]}),nr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M8.5 6h11M8.5 12h11M8.5 18h11`}),(0,G.jsx)(`path`,{d:`M4 6h.01M4 12h.01M4 18h.01`})]}),rr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{x:3.5,y:3.5,width:7,height:7,rx:1.5}),(0,G.jsx)(`rect`,{x:13.5,y:3.5,width:7,height:7,rx:1.5}),(0,G.jsx)(`rect`,{x:3.5,y:13.5,width:7,height:7,rx:1.5}),(0,G.jsx)(`rect`,{x:13.5,y:13.5,width:7,height:7,rx:1.5})]}),ir=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`circle`,{cx:12,cy:12,r:8.5}),(0,G.jsx)(`path`,{d:`M12 7.6V12l3.1 2`})]}),ar=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{x:3.2,y:5,width:17.6,height:14,rx:2.4}),(0,G.jsx)(`path`,{d:`M8.4 9.8h5a3.1 3.1 0 0 1 0 6.2H8.2`}),(0,G.jsx)(`path`,{d:`M10.4 7.5 7.8 9.8l2.6 2.3`})]}),or=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M8 4h10.2A1.8 1.8 0 0 1 20 5.8v7.4`}),(0,G.jsx)(`rect`,{x:4,y:8.4,width:12.4,height:11.4,rx:2}),(0,G.jsx)(`path`,{d:`M8 12.2h4.4`})]}),sr=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,G.jsx)(`path`,{d:`M3 12h3.8l2.3-5.5 3.8 11 2.3-5.5H21`})}),cr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M4 7h16`}),(0,G.jsx)(`path`,{d:`M9 7V4.5h6V7`}),(0,G.jsx)(`path`,{d:`M6.5 7l1 13h9l1-13`}),(0,G.jsx)(`path`,{d:`M10 11v6M14 11v6`})]}),lr=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,G.jsx)(`path`,{d:`m5 12.5 4.5 4.5L19 6.5`})}),K=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,G.jsx)(`path`,{d:`m6 6 12 12M18 6 6 18`})}),q=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 128 128`,...e,children:[(0,G.jsxs)(`defs`,{children:[(0,G.jsxs)(`linearGradient`,{id:`yafm-icon-bg`,x1:0,x2:1,y1:0,y2:1,children:[(0,G.jsx)(`stop`,{offset:0,stopColor:`#4a7bf7`}),(0,G.jsx)(`stop`,{offset:1,stopColor:`#8b5cf6`})]}),(0,G.jsxs)(`linearGradient`,{id:`yafm-icon-line`,x1:0,x2:1,y1:0,y2:0,children:[(0,G.jsx)(`stop`,{offset:0,stopColor:`#6366f1`}),(0,G.jsx)(`stop`,{offset:1,stopColor:`#8b5cf6`})]})]}),(0,G.jsx)(`rect`,{fill:`url(#yafm-icon-bg)`,height:128,rx:30,width:128}),(0,G.jsx)(`path`,{d:`M34 46a9 9 0 0 1 9-9h18a9 9 0 0 1 9 9v6H34z`,fill:`#dbeafe`,opacity:.9}),(0,G.jsx)(`rect`,{fill:`#f8fafc`,height:44,rx:12,width:68,x:30,y:52}),(0,G.jsx)(`rect`,{fill:`url(#yafm-icon-line)`,height:7,rx:3.5,width:32,x:43,y:70})]}),ur=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M6 3h9l4 4v14H6z`}),(0,G.jsx)(`path`,{d:`M15 3v4h4`}),(0,G.jsx)(`path`,{d:`M9 12h7M9 15h7M9 18h4`})]}),dr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`m8 8-4 4 4 4`}),(0,G.jsx)(`path`,{d:`m16 8 4 4-4 4`}),(0,G.jsx)(`path`,{d:`m13 5-2 14`})]}),fr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{height:16,rx:2.5,width:18,x:3,y:4}),(0,G.jsx)(`circle`,{cx:8.5,cy:9.5,r:1.4}),(0,G.jsx)(`path`,{d:`m4 17 5-5 4 4 3-3 4 4`})]}),J=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{height:14,rx:2.5,width:14,x:3,y:5}),(0,G.jsx)(`path`,{d:`m17 10 4-2.5v9L17 14z`})]}),pr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M9 17V6l10-2v10`}),(0,G.jsx)(`circle`,{cx:6.5,cy:17.5,r:2.5}),(0,G.jsx)(`circle`,{cx:16.5,cy:15.5,r:2.5})]}),mr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{height:16,rx:2.5,width:16,x:4,y:4}),(0,G.jsx)(`path`,{d:`M12 4v3M12 10v2M12 15v2`})]}),hr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M6 3h9l4 4v14H6z`}),(0,G.jsx)(`path`,{d:`M15 3v4h4`}),(0,G.jsx)(`path`,{d:`M9 17v-5h1.5a1.5 1.5 0 0 1 0 3H9`})]}),gr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{height:16,rx:3,width:16,x:4,y:4}),(0,G.jsx)(`path`,{d:`m9 9 3 3-3 3M14 15h3`})]}),_r=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M6 20 12 4l6 16`}),(0,G.jsx)(`path`,{d:`M8.5 14h7`})]}),vr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`ellipse`,{cx:12,cy:6.5,rx:7,ry:2.8}),(0,G.jsx)(`path`,{d:`M5 6.5v5c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8v-5`}),(0,G.jsx)(`path`,{d:`M5 11.5v5c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8v-5`})]}),yr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M6 3h8l4 4v14H6z`}),(0,G.jsx)(`path`,{d:`M9 12h6M9 15h6`})]}),br=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{height:16,rx:2.5,width:16,x:4,y:4}),(0,G.jsx)(`path`,{d:`M4 9h16M4 15h16M10 4v16`})]}),xr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{height:11,rx:2,width:16,x:4,y:4}),(0,G.jsx)(`path`,{d:`M12 15v4M8.5 21l3.5-3 3.5 3`})]}),Sr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M6 3h9l4 4v14H6z`}),(0,G.jsx)(`path`,{d:`M15 3v4h4`}),(0,G.jsx)(`path`,{d:`M9 12h6M9 15h6M9 18h3`})]}),Cr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{height:7,rx:1.6,width:7,x:3.5,y:3.5}),(0,G.jsx)(`rect`,{height:7,rx:1.6,width:7,x:13.5,y:3.5}),(0,G.jsx)(`rect`,{height:7,rx:1.6,width:7,x:3.5,y:13.5}),(0,G.jsx)(`rect`,{height:7,rx:1.6,width:7,x:13.5,y:13.5})]}),wr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M4 20h4L20 8l-4-4L4 16z`}),(0,G.jsx)(`path`,{d:`m14 6 4 4`})]}),Tr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{x:3.5,y:4,width:17,height:11.5,rx:2}),(0,G.jsx)(`path`,{d:`M8.5 20h7M12 15.5V20`})]}),Er=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2.5h7.5A2.5 2.5 0 0 1 21 10v7.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z`}),(0,G.jsx)(`path`,{d:`M8 12.5h8M8 15.5h5`})]}),Dr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M12 4v10`}),(0,G.jsx)(`path`,{d:`m8 10.5 4 4 4-4`}),(0,G.jsx)(`path`,{d:`M4.5 19.5h15`})]}),Or=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{height:16,rx:2.5,width:18,x:3,y:4}),(0,G.jsx)(`circle`,{cx:8.5,cy:9.5,r:1.4}),(0,G.jsx)(`path`,{d:`m4 17 5-5 4 4 3-3 4 4`})]}),kr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M9 17V6l10-2v10`}),(0,G.jsx)(`circle`,{cx:6.5,cy:17.5,r:2.5}),(0,G.jsx)(`circle`,{cx:16.5,cy:15.5,r:2.5})]}),Ar=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{height:14,rx:2.5,width:14,x:3,y:5}),(0,G.jsx)(`path`,{d:`m17 10 4-2.5v9L17 14z`})]}),jr=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,G.jsx)(`path`,{d:`m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z`})}),Mr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M4 5.5c2.5-1.1 5.2-.9 8 1v14c-2.8-1.9-5.5-2.1-8-1z`}),(0,G.jsx)(`path`,{d:`M20 5.5c-2.5-1.1-5.2-.9-8 1v14c2.8-1.9 5.5-2.1 8-1z`})]}),Nr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{x:3.5,y:7.5,width:17,height:12,rx:2}),(0,G.jsx)(`path`,{d:`M9 7.5V5.8C9 4.8 9.8 4 10.8 4h2.4c1 0 1.8.8 1.8 1.8v1.7`}),(0,G.jsx)(`path`,{d:`M3.5 12.5c2.6 1.2 5.4 1.8 8.5 1.8s5.9-.6 8.5-1.8`})]}),Pr=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,G.jsx)(`path`,{d:`M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z`})}),Fr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M7.5 8h9A4.5 4.5 0 0 1 21 12.5v.6a3.4 3.4 0 0 1-5.9 2.3L13.6 14h-3.2l-1.5 1.4A3.4 3.4 0 0 1 3 13.1v-.6A4.5 4.5 0 0 1 7.5 8z`}),(0,G.jsx)(`path`,{d:`M7.5 10.8v2.4M6.3 12h2.4`}),(0,G.jsx)(`circle`,{cx:16,cy:11.4,r:.7,fill:`currentColor`,stroke:`none`}),(0,G.jsx)(`circle`,{cx:17.6,cy:13,r:.7,fill:`currentColor`,stroke:`none`})]}),Ir=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M4 8.5A1.5 1.5 0 0 1 5.5 7h2.1l1.2-2h6.4l1.2 2h2.1A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z`}),(0,G.jsx)(`circle`,{cx:12,cy:12.8,r:3.2})]}),Lr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{x:3.5,y:4.5,width:17,height:15,rx:2}),(0,G.jsx)(`path`,{d:`m7.2 9.8 2.6 2.4-2.6 2.4M12.8 15h4`})]}),Rr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{x:4,y:4,width:16,height:6.4,rx:1.4}),(0,G.jsx)(`rect`,{x:4,y:13.6,width:16,height:6.4,rx:1.4}),(0,G.jsx)(`path`,{d:`M7.6 7.2h.01M7.6 16.8h.01`})]}),zr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`m12 3 8 4.3v9.4L12 21l-8-4.3V7.3z`}),(0,G.jsx)(`path`,{d:`m4 7.3 8 4.4 8-4.4M12 11.7V21`})]}),Br=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`circle`,{cx:12,cy:12,r:8.5}),(0,G.jsx)(`path`,{d:`M3.5 12h17`}),(0,G.jsx)(`path`,{d:`M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.2-3.6-8.5S9.6 5.9 12 3.5z`})]}),Vr=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,G.jsx)(`path`,{d:`M12 20.3S4 15.6 4 10.6a4.3 4.3 0 0 1 8-2.2 4.3 4.3 0 0 1 8 2.2c0 5-8 9.7-8 9.7z`})}),Y=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z`}),(0,G.jsx)(`path`,{d:`M8.5 10.5h7`})]}),Hr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,...e,children:[(0,G.jsx)(`rect`,{x:2.5,y:4.5,width:19,height:15,rx:2.5,fill:`none`,stroke:`currentColor`,strokeWidth:1.6}),(0,G.jsx)(`text`,{x:12,y:15.6,textAnchor:`middle`,fontFamily:`Segoe UI, Arial, sans-serif`,fontSize:8.5,fontWeight:700,fill:`currentColor`,stroke:`none`,children:`Aa
    `})]}),Ur=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{x:8,y:8,width:12,height:12,rx:2}),(0,G.jsx)(`path`,{d:`M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2`})]}),Wr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`circle`,{cx:6,cy:6,r:2.5}),(0,G.jsx)(`circle`,{cx:6,cy:18,r:2.5}),(0,G.jsx)(`path`,{d:`M8 7.5 20 17M8 16.5 20 7`})]}),X=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M9 4h6l1 2h3v14H5V6h3z`}),(0,G.jsx)(`path`,{d:`M9 12h6M9 16h6`})]}),Gr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M12 16V4`}),(0,G.jsx)(`path`,{d:`m7 9 5-5 5 5`}),(0,G.jsx)(`path`,{d:`M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5`})]}),Kr=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,G.jsx)(`path`,{d:`M8 5.5v13l10-6.5z`})}),qr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{x:3,y:4,width:18,height:16,rx:2}),(0,G.jsx)(`path`,{d:`M12 4v16`})]}),Jr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{x:3,y:4,width:18,height:16,rx:2}),(0,G.jsx)(`path`,{d:`M15 4v16`})]}),Yr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`currentColor`,...e,children:[(0,G.jsx)(`circle`,{cx:5,cy:12,r:1.6}),(0,G.jsx)(`circle`,{cx:12,cy:12,r:1.6}),(0,G.jsx)(`circle`,{cx:19,cy:12,r:1.6})]}),Xr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{height:10,rx:2,width:14,x:5,y:10}),(0,G.jsx)(`path`,{d:`M8 10V7a4 4 0 0 1 8 0v3`}),(0,G.jsx)(`path`,{d:`M12 14v2`})]}),Zr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M10 13a5 5 0 0 0 7.07 0l2.12-2.12a5 5 0 0 0-7.07-7.07L11 4.93`}),(0,G.jsx)(`path`,{d:`M14 11a5 5 0 0 0-7.07 0L4.81 13.12a5 5 0 0 0 7.07 7.07L13 19.07`})]}),Qr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z`}),(0,G.jsx)(`circle`,{cx:12,cy:12,r:3})]}),$r=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M10.6 5.2A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 3.9`}),(0,G.jsx)(`path`,{d:`M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7c1.9 0 3.6-.6 5.1-1.5`}),(0,G.jsx)(`path`,{d:`M9.9 9.9a3 3 0 0 0 4.2 4.2`}),(0,G.jsx)(`path`,{d:`m3 3 18 18`})]}),Z=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.83-.44-1.12-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h1.99c3.05 0 5.56-2.5 5.56-5.55C21.97 6.01 17.46 2 12 2z`}),(0,G.jsx)(`path`,{d:`M13.5 6.5h.01M17.5 10.5h.01M8.5 7.5h.01M6.5 12.5h.01`})]}),ei=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M20.5 13.3 11.2 4H4v7.2l9.3 9.3a1.4 1.4 0 0 0 2 0l5.2-5.2a1.4 1.4 0 0 0 0-2z`}),(0,G.jsx)(`path`,{d:`M8.2 8.2h.01`})]}),ti=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{x:2.5,y:5.5,width:19,height:13,rx:2.2}),(0,G.jsx)(`path`,{d:`M6.5 9.5h.01M10 9.5h.01M13.5 9.5h.01M17 9.5h.01M6.5 13h.01M17 13h.01M9 13.5h6`})]}),ni=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{x:3.5,y:3.5,width:17,height:17,rx:4.5}),(0,G.jsx)(`path`,{d:`m12 7.2 1.5 3.3 3.3 1.5-3.3 1.5-1.5 3.3-1.5-3.3L7.2 12l3.3-1.5z`})]}),ri=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M4 7h16`}),(0,G.jsx)(`path`,{d:`M9.5 7V5.2c0-.7.5-1.2 1.2-1.2h2.6c.7 0 1.2.5 1.2 1.2V7`}),(0,G.jsx)(`path`,{d:`m6.6 7 .9 12a1.6 1.6 0 0 0 1.6 1.5h5.8a1.6 1.6 0 0 0 1.6-1.5l.9-12`}),(0,G.jsx)(`path`,{d:`m10.2 11.2 3.6 3.6M13.8 11.2l-3.6 3.6`})]}),ii=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M8.5 20.5H20.5`}),(0,G.jsx)(`path`,{d:`m14.2 4.1 5.7 5.7a1.5 1.5 0 0 1 0 2.1l-6.3 6.3a1.5 1.5 0 0 1-2.1 0l-5.7-5.7a1.5 1.5 0 0 1 0-2.1l6.3-6.3a1.5 1.5 0 0 1 2.1 0z`}),(0,G.jsx)(`path`,{d:`m9.9 7.8 6.6 6.6`})]}),ai=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`circle`,{cx:6,cy:5,r:2.2}),(0,G.jsx)(`circle`,{cx:6,cy:19,r:2.2}),(0,G.jsx)(`circle`,{cx:18,cy:7,r:2.2}),(0,G.jsx)(`path`,{d:`M6 7.2v9.6`}),(0,G.jsx)(`path`,{d:`M18 9.2v.8a4 4 0 0 1-4 4H6`})]});function Q(e,t){return({size:n=t,...r})=>(0,G.jsx)(e,{"aria-hidden":!0,height:n,width:n,...r})}var oi=Q(Un,18),si=Q(Wn,18),ci=Q(Gn,18),li=Q(Kn,18),ui=Q(qn,16),di=Q(Jn,16),fi=Q(Yn,16),pi=Q(Xn,16),mi=Q(Zn,16),hi=Q(Qn,16),gi=Q($n,12),_i=Q(er,18),vi=Q(tr,14),yi=Q(nr,14),bi=Q(rr,14),xi=Q(ai,14),Si=Q(ir,18),Ci=Q(ar,16),wi=Q(or,16),Ti=Q(sr,18),Ei=Q(cr,18),Di=Q(lr,14),Oi=Q(K,14),ki=Q(Qr,14),Ai=Q($r,14),ji=Q(q,18),Mi=Q(ur,18),Ni=Q(dr,18),Pi=Q(fr,18),Fi=Q(J,18),Ii=Q(pr,18),Li=Q(mr,18),Ri=Q(hr,18),zi=Q(gr,18),Bi=Q(_r,18),Vi=Q(vr,18),Hi=Q(yr,18),Ui=Q(br,18),Wi=Q(xr,18),Gi=Q(Sr,18),Ki=Q(Cr,18),qi=Q(wr,16),Ji=Q(Tr,18),Yi=Q(Er,18),Xi=Q(Dr,18),Zi=Q(Or,18),Qi=Q(kr,18),$i=Q(Ar,18),ea=Q(jr,18),ta=Q(Mr,18),na=Q(Nr,18),ra=Q(Pr,18),ia=Q(Fr,18),aa=Q(Ir,18),oa=Q(Lr,18),sa=Q(Rr,18),ca=Q(zr,18),la=Q(Br,18),ua=Q(Vr,18),da=Q(Y,14),fa=Q(Hr,14),pa=Q(Ur,16),ma=Q(Wr,16),ha=Q(X,16),ga=Q(Gr,16),_a=Q(Kr,16),va=Q(qr,16),ya=Q(Jr,16),ba=Q(Yr,16),xa=Q(Xr,14),Sa=Q(Z,18),Ca=Q(ei,18),wa=Q(ti,18),Ta=Q(ni,18),Ea=Q(ri,18),Da=Q(ii,18),Oa=Q(Zr,14),ka={file:ci,folder:si,text:Mi,code:Ni,image:Pi,video:Fi,audio:Ii,archive:Li,pdf:Ri,executable:zi,font:Bi,database:Vi,config:Hi,spreadsheet:Ui,presentation:Wi,document:Gi},Aa={".png":`image`,".jpg":`image`,".jpeg":`image`,".gif":`image`,".webp":`image`,".bmp":`image`,".svg":`image`,".ico":`image`,".avif":`image`,".tif":`image`,".tiff":`image`,".mp4":`video`,".mkv":`video`,".avi":`video`,".mov":`video`,".webm":`video`,".wmv":`video`,".flv":`video`,".m4v":`video`,".mpg":`video`,".mpeg":`video`,".mp3":`audio`,".flac":`audio`,".wav":`audio`,".ogg":`audio`,".m4a":`audio`,".aac":`audio`,".wma":`audio`,".opus":`audio`,".zip":`archive`,".rar":`archive`,".7z":`archive`,".tar":`archive`,".gz":`archive`,".bz2":`archive`,".xz":`archive`,".zst":`archive`,".iso":`archive`,".cs":`code`,".js":`code`,".mjs":`code`,".ts":`code`,".tsx":`code`,".jsx":`code`,".py":`code`,".java":`code`,".kt":`code`,".rs":`code`,".go":`code`,".c":`code`,".h":`code`,".cpp":`code`,".hpp":`code`,".csproj":`code`,".sln":`code`,".json":`code`,".xml":`code`,".yml":`code`,".yaml":`code`,".toml":`code`,".sh":`code`,".ps1":`code`,".bat":`code`,".cmd":`code`,".lua":`code`,".html":`code`,".css":`code`,".scss":`code`,".txt":`text`,".md":`text`,".log":`text`,".rtf":`document`,".pdf":`pdf`,".doc":`document`,".docx":`document`,".odt":`document`,".pages":`document`,".xls":`spreadsheet`,".xlsx":`spreadsheet`,".csv":`spreadsheet`,".ods":`spreadsheet`,".ppt":`presentation`,".pptx":`presentation`,".odp":`presentation`,".exe":`executable`,".msi":`executable`,".com":`executable`,".appimage":`executable`,".dll":`executable`,".lnk":`executable`,".ttf":`font`,".otf":`font`,".woff":`font`,".woff2":`font`,".db":`database`,".sqlite":`database`,".sqlite3":`database`,".mdb":`database`,".ini":`config`,".cfg":`config`,".conf":`config`,".env":`config`,".properties":`config`};function ja(e){let t=e.lastIndexOf(`.`);return t>0?Aa[e.slice(t).toLowerCase()]??`file`:`file`}function Ma({name:e,size:t}){let n=ka[e??`file`]??ci;return(0,G.jsx)(n,{size:t})}var Na={file:`file`,folder:`folder`,text:`text_file`,code:`source_file`,image:`image`,video:`video_2`,audio:`audio`,archive:`archive`,pdf:`pdf`,executable:`application`,font:`font`,database:`database`,config:`configuration`,spreadsheet:`spreadsheet`,presentation:`presentation`,document:`document`};function Pa(e,t,n,r){let i=e.toLowerCase();if(i.endsWith(`.lnk`))return r(`shortcut`);if(i.endsWith(`.url`)||i.endsWith(`.website`))return r(`internet_shortcut`);if(n!=null)return r(t?`folder_link`:`symbolic_link`);if(t)return r(`folder`);let a=e.lastIndexOf(`.`),o=a>0&&a<e.length-1?e.slice(a+1).toUpperCase():``,s=r(Na[ja(e)]??`file`);return o.length>0?`${o} ${s}`:r(`file`)}var Fa=Date.now(),Ia=new Set,La=null,Ra=()=>{Fa=Date.now();for(let e of Ia)e()};function za(e){return Ia.add(e),La===null&&(La=window.setInterval(Ra,1e3)),()=>{Ia.delete(e),Ia.size===0&&La!==null&&(window.clearInterval(La),La=null)}}function Ba(){return Fa}function Va({value:e}){let t=(0,V.useSyncExternalStore)(za,Ba);return(0,G.jsx)(G.Fragment,{children:o(e,t)})}var Ha=new Map,Ua=new Map,Wa=0;function Ga(){try{let e=new URLSearchParams(window.location.search).get(`state`);if(!e)return;let t=e.replace(/-/g,`+`).replace(/_/g,`/`),n=Uint8Array.from(atob(t),e=>e.charCodeAt(0)),r=JSON.parse(new TextDecoder().decode(n));for(let[e,t]of Object.entries(r))typeof t==`string`&&Ha.set(e,t)}catch{}}function Ka(e){return T.available?Ha.get(e)??null:localStorage.getItem(e)}function qa(e,t){T.available?(Ha.set(e,t),Ua.set(e,t),window.clearTimeout(Wa),Wa=window.setTimeout(Ja,200)):localStorage.setItem(e,t)}function Ja(){if(Wa=0,Ua.size===0)return;let e=Object.fromEntries(Ua);Ua.clear(),T.request(`ui.state.set`,{entries:e}).catch(()=>void 0)}function Ya(){if(Ua.size===0)return;let e=Object.fromEntries(Ua);Ua.clear(),T.request(`ui.state.set`,{entries:e}).catch(()=>void 0)}function Xa(e,t){let n=Ka(e);if(n===null||n===``)return t;let r=Number(n);return Number.isFinite(r)?r:t}function Za(e,t){qa(e,String(t))}function Qa(e){try{return JSON.parse(Ka(e)??`null`)}catch{return null}}function $a(e,t){qa(e,JSON.stringify(t))}async function eo(e,t,n){return T.available?(await T.request(`pick.open`,{mode:e,extensions:t,initial:n},2147483647))?.paths[0]??null:null}function to(e){return eo(`folder`,[],e??``)}function no(e){return eo(`file`,e??[],``)}async function ro(e,t){if(!T.available)return{ok:!1,error:`Git is unavailable in the browser preview.`};try{return await T.request(t?`git.unstage`:`git.stage`,{paths:e})}catch(e){return{ok:!1,error:e instanceof Error?e.message:String(e)}}}async function io(e,t=0,n=50){if(!T.available)throw Error(`Git is unavailable in the browser preview.`);return await T.request(`git.log`,{path:e,skip:t,limit:n})}var ao=[{extension:`.txt`,label:`text_file`},{extension:`.md`,label:`markdown_file`},{extension:`.json`,label:`json_file`},{extension:`.html`,label:`html_file`},{extension:`.css`,label:`css_file`},{extension:`.js`,label:`java_script_file`},{extension:`.ts`,label:`type_script_file`},{extension:`.cs`,label:`c_file`},{extension:`.py`,label:`python_file`},{extension:`.bat`,label:`batch_file`},{extension:`.ps1`,label:`power_shell_file`},{extension:`.csv`,label:`csv_file`},{extension:`.xml`,label:`xml_file`},{extension:`.yml`,label:`yaml_file`}],oo=null,so=0,co=new Set;function lo(){so+=1;for(let e of co)e()}function uo(e){return co.add(e),()=>co.delete(e)}function fo(){return so}function po(e){oo=e,lo()}function mo(){return(0,V.useSyncExternalStore)(uo,fo,fo),oo}var ho=f(),go=ne`
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
    background: rgba(var(--bg-rgb), var(--panel-alpha));
    backdrop-filter: var(--panel-blur);
    -webkit-backdrop-filter: var(--panel-blur);
    box-shadow: var(--shadow-panel);
`;function _o({x:e,y:t,items:n,quick:r=[],onClose:i}){let[a,o]=(0,V.useState)([]),s=(0,V.useRef)(void 0);if((0,V.useEffect)(()=>{let e=e=>e instanceof Element&&e.closest(`[data-yafm-menu]`)!==null,t=t=>{e(t.target)||i()},n=e=>{e.key===`Escape`&&i()},r=()=>i(),a=t=>{e(t.target)||i()};return window.addEventListener(`pointerdown`,t),window.addEventListener(`keydown`,n),window.addEventListener(`blur`,r),window.addEventListener(`resize`,r),window.addEventListener(`scroll`,a,!0),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`keydown`,n),window.removeEventListener(`blur`,r),window.removeEventListener(`resize`,r),window.removeEventListener(`scroll`,a,!0)}},[i]),(0,V.useEffect)(()=>()=>window.clearTimeout(s.current),[]),n.length===0&&r.length===0)return null;let c=Math.max(8,Math.min(e,window.innerWidth-280)),l=Math.max(8,Math.min(t,window.innerHeight-(n.length*32+76))),u=()=>window.clearTimeout(s.current),d=e=>{u(),s.current=window.setTimeout(()=>o(t=>t.slice(0,e)),180)},f=(e,t,n)=>{u();let r=e.currentTarget.getBoundingClientRect(),i=r.right+248>window.innerWidth?Math.max(8,r.left-248):r.right+4,a=Math.min(320,t.length*30+16),s=Math.max(8,Math.min(r.top,window.innerHeight-a-8));o(e=>[...e.slice(0,n),{items:t,left:i,top:s}])},p=e=>{i(),e.onSelect()},m=(e,t)=>{let n=[],r;return e.forEach((e,i)=>{e.group&&e.group!==r&&(n.length>0&&n.push((0,G.jsx)(Do,{},`group-rule-${i}`)),n.push((0,G.jsx)(Eo,{children:e.group},`group-${i}`)),r=e.group),e.separatorBefore&&n.length>0&&n.push((0,G.jsx)(Do,{},`rule-${i}`));let a=(e.children?.length??0)>0;n.push((0,G.jsxs)(Co,{$danger:e.danger,$depth:e.depth,"data-shortcut":e.shortcut,disabled:e.disabled,onClick:n=>{a?f(n,e.children,t):p(e)},onPointerEnter:a?n=>f(n,e.children,t):void 0,onPointerLeave:a?()=>d(t):void 0,role:`menuitem`,title:e.tooltip??e.label,type:`button`,children:[(0,G.jsx)(wo,{children:e.loading?(0,G.jsx)(Oo,{}):e.icon}),(0,G.jsx)(To,{children:e.label}),a?(0,G.jsx)(gi,{size:12}):e.checked&&(0,G.jsx)(Di,{size:12})]},`${e.label}-${i}`))}),n};return(0,ho.createPortal)((0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)(vo,{"data-yafm-menu":!0,onContextMenu:e=>e.preventDefault(),onPointerLeave:()=>d(0),role:`menu`,style:{left:c,top:l,maxHeight:Math.max(160,window.innerHeight-l-8)},children:[r.length>0&&(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(yo,{children:r.map((e,t)=>(0,G.jsxs)(bo,{$danger:e.danger,"data-shortcut":e.shortcut,disabled:e.disabled,onClick:()=>p(e),title:e.label,type:`button`,children:[(0,G.jsx)(xo,{children:e.icon}),(0,G.jsx)(So,{children:e.label})]},`${e.label}-${t}`))}),(0,G.jsx)(Do,{})]}),m(n,0)]}),a.map((e,t)=>(0,G.jsx)(vo,{"data-yafm-menu":!0,onPointerEnter:u,onPointerLeave:()=>d(t),role:`menu`,style:{left:e.left,minWidth:240,top:e.top,maxHeight:Math.max(160,window.innerHeight-e.top-8)},children:m(e.items,t+1)},`${t}-${e.left}-${e.top}`))]}),document.body)}var vo=C.div`
    position: fixed;
    z-index: 5000;
    display: flex;
    flex-direction: column;
    min-width: 280px;
    max-height: calc(100vh - 16px);
    overflow-y: auto;
    padding: 6px;
    ${go}
    ${Ve}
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
`;function ko({menu:e,directory:t,target:n,targets:r,shortcuts:a,canPaste:o=!1,onClose:s,onOpen:c,onOpenFile:l,onSelectEntry:u,onOpenExternally:d,onRename:f,onDelete:p,onCopy:m,onPaste:h,onCreateFolder:g,onCreateFile:_,creationOnly:b=!1,onRefresh:x,onAddToTray:C,onAddFavorite:w,onRemoveFavorite:T,favoritePaths:E,onExtractArchive:O,onOpenAsArchive:k,onAddToStartMenu:ee,allowCompression:A=!1,platform:te,onCompressTo:ne,onArchiveCreated:re,gitEntries:ie,onGitChanged:ae}){let j=D(),oe=mo(),M=y(t),se=te===`windows`,[ce,le]=(0,V.useState)({verbs:[],safe:!0,loading:!1}),[ue,de]=(0,V.useState)({recommended:[],other:[],loading:!1}),[fe,pe]=(0,V.useState)(null),me=(0,V.useRef)(0),he=(0,V.useRef)(0),N=e?.paths.length===1,ge=e?.background?t?[t]:[]:e?.paths??[],_e=e?.background?t||null:N&&n?.isDirectory?n.path:null;if((0,V.useEffect)(()=>{if(!e){le({verbs:[],safe:!0,loading:!1}),de({recommended:[],other:[],loading:!1});return}let t=++me.current;le({verbs:[],safe:!0,loading:se&&ge.length>0&&!M}),se&&ge.length>0&&!M&&Et(ge).then(e=>{me.current===t&&le({...e,loading:!1})},()=>{me.current===t&&le({verbs:[],safe:!0,loading:!1})});let r=++he.current;!M&&N&&n&&se?(de({recommended:[],other:[],loading:!0}),_t(n.path).then(e=>{he.current===r&&de({...e,loading:!1})},()=>{he.current===r&&de({recommended:[],other:[],loading:!1})})):de({recommended:[],other:[],loading:!1})},[e,N,n?.path,n?.isDirectory,ge.length,M]),(0,V.useEffect)(()=>{if(!e||M||!_e){pe(null);return}let t=!0;return gt(_e).then(e=>{t&&pe(e)},()=>{t&&pe(null)}),()=>{t=!1}},[e,_e,M]),!e)return null;let P=[],F=[],ve=new Set((E??[]).map(i)),I=e.background?t?[t]:[]:e.paths,ye=I.length>0&&I.every(e=>ve.has(i(e))),be=(e.background?[]:r??(n?[n]:e.paths.map(e=>({path:e,isDirectory:!1})))).filter(e=>!e.isDirectory&&S(e.path)).map(e=>e.path),xe=()=>n?Se(n.path,n.isDirectory):`Archive`,Se=(e,t)=>{let n=v(e);if(t)return n||`Archive`;let r=n.lastIndexOf(`.`);return r>0?n.slice(0,r):n||`Archive`},Ce=async(e,n=xe())=>{let r=await wt(e,{directory:t,name:n,format:`zip`,level:5});r.ok&&r.path?re?.(r.path,!0):De(r.error??j(`could_not_create_the_archive`))},we=async e=>{try{await navigator.clipboard.writeText(e.join(`
`))}catch{}},L=new Map(Object.entries(ie??{}).map(([e,t])=>[e.toLowerCase(),t])),Te=e=>L.get(v(e).toLowerCase())??null,Ee=async(e,t)=>{let n=await ro(e,t);n.ok?ae?.():De(n.error??j(`git_index_change_failed`))},Oe=async()=>{if(!_e||fe===null)return;let e=await ut(_e,!fe);e.ok?(pe(e.enabled),x?.()):De(e.error??j(`could_not_change_the_case_sensitivity`))},ke=async(e,t,n,r,i=!1)=>{let a=n.replace(/[\\/]+$/,``),o=await z(e,t,`${a}\\${r}`);if(!i&&!o.ok&&/exist/i.test(o.error??``))for(let n=1;n<=9&&(o=await z(e,t,`${a}\\${jo(r,n)}`),!o.ok&&/exist/i.test(o.error??``));n++);o.ok?x?.():De(o.error??j(`could_not_create_the_link`))},Ae=async e=>{if(!n)return;let r=await to(t);r&&await ke(e,n.path,r,v(n.path),e.endsWith(`-copy`))},je=async e=>{let n=oe?.paths??[];for(let r of n){let n=e===`symbolic-file`&&r.isDirectory?`symbolic-folder`:e===`symbolic-folder`&&!r.isDirectory?`symbolic-file`:e;if(n===`hard`&&r.isDirectory)continue;let a=n===`smart-copy`||n===`smart-mirror`||n===`multi-version-smart-copy`||n===`hard-copy`||n===`symbolic-copy`;if(a&&!r.isDirectory)continue;let o=r.path.replace(/[\\/][^\\/]+$/,``),s=i(o)===i(t);await ke(n,r.path,t,v(r.path),a&&!s)}},Me=async e=>{let t=null;for(let n of e)t??=(await pt(n)).error;t?De(t):x?.()},Ne=async e=>{let n=e===`file`?await no():await to();if(!n)return;let r=await pt(n,t);r.ok?x?.():De(r.error??j(`could_not_create_the_shortcut`))},Pe=async()=>{let t=(await St(e?.paths??[])).filter(e=>e.exists).map(e=>({path:e.path,isDirectory:e.isDirectory}));t.length>0&&po({paths:t})},Fe=()=>{let e=oe?.paths??[];if(e.length===0)return[];let t=e.some(e=>!e.isDirectory),n=e.some(e=>e.isDirectory);return[{label:j(`cancel_selected_link`),icon:(0,G.jsx)(Oi,{size:14}),onSelect:()=>po(null)},...t?[{label:j(`hard_link`),icon:(0,G.jsx)(ci,{size:14}),separatorBefore:!0,onSelect:()=>void je(`hard`)}]:[],{label:j(`symbolic_link`),icon:(0,G.jsx)(ci,{size:14}),separatorBefore:!t,onSelect:()=>void je(`symbolic-file`)},...n?[...se?[{label:j(`directory_junction`),icon:(0,G.jsx)(si,{size:14}),onSelect:()=>void je(`junction`)}]:[],{label:j(`smart_copy`),icon:(0,G.jsx)(pa,{size:14}),separatorBefore:!0,onSelect:()=>void je(`smart-copy`)},{label:j(`smart_mirror`),icon:(0,G.jsx)(pa,{size:14}),onSelect:()=>void je(`smart-mirror`)},{label:j(`multi_version_smart_copy`),icon:(0,G.jsx)(pa,{size:14}),onSelect:()=>void je(`multi-version-smart-copy`)},{label:j(`hardlink_copy`),icon:(0,G.jsx)(pa,{size:14}),separatorBefore:!0,onSelect:()=>void je(`hard-copy`)},{label:j(`symbolic_link_copy`),icon:(0,G.jsx)(pa,{size:14}),onSelect:()=>void je(`symbolic-copy`)}]:[]]};if(e.background){if(g&&F.push({label:j(`new_folder`),icon:(0,G.jsx)(pi,{size:16}),shortcut:W(a.newFolder),onSelect:g}),_||g){let e=[];g&&(e.push({label:j(`folder`),icon:(0,G.jsx)(si,{size:14}),onSelect:()=>g(!1)}),!M&&se&&e.push({label:j(`case_sensitive_folder`),icon:(0,G.jsx)(fa,{size:14}),onSelect:()=>g(!0)})),_&&e.push(...ao.map((e,t)=>({label:`${j(e.label)} (${e.extension})`,icon:(0,G.jsx)(ci,{size:14}),separatorBefore:t===0,onSelect:()=>_(e.extension)}))),!M&&se&&e.push({label:j(`shortcut_to_a_file`),icon:(0,G.jsx)(ga,{size:14}),separatorBefore:!0,onSelect:()=>void Ne(`file`)},{label:j(`shortcut_to_a_folder`),icon:(0,G.jsx)(si,{size:14}),onSelect:()=>void Ne(`folder`)}),P.push({label:j(`new`),icon:(0,G.jsx)(pi,{size:14}),children:e,onSelect:()=>void 0})}if(M||P.push({label:j(`create_link`),icon:(0,G.jsx)(ga,{size:14}),disabled:!oe,children:Fe(),onSelect:()=>void 0}),b)return(0,G.jsx)(_o,{items:P,onClose:s,quick:F,x:e.x,y:e.y});!M&&c&&P.push({label:j(`open_in_new_tab`),icon:(0,G.jsx)(pi,{size:14}),onSelect:()=>c(t,!0)}),P.push({label:j(`copy_as_path`),icon:(0,G.jsx)(pa,{size:14}),onSelect:()=>void we([t])}),C&&P.push({label:j(`add_to_file_tray`),icon:(0,G.jsx)(ca,{size:14}),onSelect:()=>C([t])}),!M&&(ye?T:w)&&P.push({label:j(ye?`remove_from_favorites`:`add_to_favorites`),icon:ye?(0,G.jsx)(da,{size:14}):(0,G.jsx)(ua,{size:14}),onSelect:()=>ye?T?.([t]):w?.([t])}),!M&&fe!==null&&P.push({label:j(`case_sensitive_names`),icon:(0,G.jsx)(fa,{size:14}),checked:fe,onSelect:()=>void Oe()}),!M&&A&&(P.push({label:j(`open_in_terminal`),icon:(0,G.jsx)(oa,{size:14}),onSelect:()=>void vt(t)}),P.push({label:j(se?`show_in_explorer`:`show_in_file_manager`),icon:(0,G.jsx)(si,{size:14}),separatorBefore:!0,onSelect:()=>void Mt(t)})),h&&F.push({label:j(`paste`),icon:(0,G.jsx)(ha,{size:16}),disabled:!o,shortcut:W(a.paste),onSelect:()=>h(t)}),M||F.push({label:j(`properties`),icon:(0,G.jsx)(_i,{size:16}),shortcut:W(a.properties),onSelect:()=>void dt([t])})}else{if(u&&P.push({label:j(`choose`),icon:(0,G.jsx)(Di,{size:14}),onSelect:()=>{u(n?e.paths.length>1?[...e.paths]:[n.path]:[...e.paths])}}),c&&P.push({label:j(`open`),icon:(0,G.jsx)(hi,{size:14}),onSelect:()=>{n?.isDirectory?c(n.path):n&&(d??l)?.(n.path)}}),n?.isDirectory&&(c&&P.push({label:j(`open_in_new_tab`),icon:(0,G.jsx)(pi,{size:14}),onSelect:()=>c(n.path,!0)}),h&&P.push({label:j(`paste_into_folder`),icon:(0,G.jsx)(ha,{size:14}),disabled:!o,onSelect:()=>h(n.path)}),M||P.push({label:j(`open_in_terminal`),icon:(0,G.jsx)(oa,{size:14}),onSelect:()=>void vt(n.path)})),!M&&N&&n&&!n.isDirectory&&k&&P.push({label:j(`open_as_archive`),icon:(0,G.jsx)(Li,{size:14}),onSelect:()=>k(n.path)}),!M&&ae&&e.paths.length>0){let t=[],n=[];for(let r of e.paths){let e=Te(r);e!==null&&e!==`!!`&&((e===`??`||e[1]!==`.`)&&n.push(r),e!==`??`&&e[0]!==`.`&&t.push(r))}let r=[];n.length>0&&r.push({label:j(`git_stage`),icon:(0,G.jsx)(xi,{size:14}),onSelect:()=>void Ee(n,!1)}),t.length>0&&r.push({label:j(`git_unstage`),icon:(0,G.jsx)(xi,{size:14}),onSelect:()=>void Ee(t,!0)}),r.length>0&&P.push({label:j(`git`),icon:(0,G.jsx)(xi,{size:14}),separatorBefore:!0,children:r,onSelect:()=>void 0})}if(!M&&be.length>0&&O&&P.push({label:j(`extract_archive`),icon:(0,G.jsx)(Li,{size:14}),separatorBefore:!0,children:[{label:j(`extract_here`),icon:(0,G.jsx)(Li,{size:14}),onSelect:()=>O(be,`here`)},{label:j(`extract_to_a_folder_named_after_the_archive`),icon:(0,G.jsx)(Li,{size:14}),onSelect:()=>O(be,`named`)},{label:j(`auto_extract_to_the_current_folder`),icon:(0,G.jsx)(Li,{size:14}),onSelect:()=>O(be,`auto`)},{label:j(`extract_here_and_delete`),icon:(0,G.jsx)(Li,{size:14}),separatorBefore:!0,onSelect:()=>O(be,`here-delete`)},{label:j(`extract_to_a_folder_and_delete_archive`),icon:(0,G.jsx)(Li,{size:14}),onSelect:()=>O(be,`named-delete`)},{label:j(`auto_extract_and_delete_archive`),icon:(0,G.jsx)(Li,{size:14}),onSelect:()=>O(be,`auto-delete`)},{label:j(`extract_to`),icon:(0,G.jsx)(si,{size:14}),separatorBefore:!0,onSelect:()=>O(be,`choose`)}],onSelect:()=>void 0}),te===`windows`&&!M&&N&&n&&ee&&P.push({label:j(`add_to_start_menu`),icon:(0,G.jsx)(ea,{size:14}),separatorBefore:!0,children:[{label:j(`add_to_user_start_menu`),icon:(0,G.jsx)(ea,{size:14}),onSelect:()=>ee(n.path,`user`,!1)},{label:j(`pin_to_user_start_menu`),icon:(0,G.jsx)(vi,{size:14}),onSelect:()=>ee(n.path,`user`,!0)},{label:j(`add_to_global_start_menu`),icon:(0,G.jsx)(la,{size:14}),separatorBefore:!0,onSelect:()=>ee(n.path,`machine`,!1)},{label:j(`pin_to_global_start_menu`),icon:(0,G.jsx)(vi,{size:14}),onSelect:()=>ee(n.path,`machine`,!0)}],onSelect:()=>void 0}),!M&&se&&N&&n){let e=[];if(ue.loading)e.push({label:j(`loading_apps`),loading:!0,disabled:!0,onSelect:()=>void 0});else{for(let t of ue.recommended)e.push({label:t.name,group:j(`suggested_apps`),icon:t.icon?(0,G.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,G.jsx)(zi,{size:14}),onSelect:()=>void jt(n.path,t.path).then(e=>{e||ft(n.path)})});for(let t of ue.other)e.push({label:t.name,group:j(`other_apps`),icon:t.icon?(0,G.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,G.jsx)(zi,{size:14}),onSelect:()=>void jt(n.path,t.path).then(e=>{e||ft(n.path)})})}e.push({label:j(`choose_another_app`),icon:(0,G.jsx)(zi,{size:14}),separatorBefore:!0,onSelect:()=>void ft(n.path)}),P.push({label:j(`open_with_2`),icon:(0,G.jsx)(zi,{size:14}),children:e,onSelect:()=>void ft(n.path)})}if(!M&&te===`windows`&&e.paths.length>0&&P.push({label:j(`share`),icon:(0,G.jsx)(ga,{size:14}),separatorBefore:!0,onSelect:()=>void tt(e.paths).then(e=>{e.ok||De(e.error??j(`could_not_open_the_share_sheet`))})}),M||P.push({label:j(`compress`),icon:(0,G.jsx)(Li,{size:14}),separatorBefore:!0,children:[{label:j(`compress_to_zip`),icon:(0,G.jsx)(Li,{size:14}),onSelect:()=>void Ce(e.paths)},{label:j(`compress_to`),icon:(0,G.jsx)(Li,{size:14}),onSelect:()=>ne?.(e.paths,xe())}],onSelect:()=>void 0}),!M&&(e?.paths.length??0)>0){let e=[{label:j(`select_link_source`),icon:(0,G.jsx)(ga,{size:14}),onSelect:()=>void Pe()},...oe?[{label:j(`cancel_selected_link`),icon:(0,G.jsx)(Oi,{size:14}),onSelect:()=>po(null)}]:[],...N&&n?n.isDirectory?[{label:j(`symbolic_link`),icon:(0,G.jsx)(si,{size:14}),separatorBefore:!0,onSelect:()=>void Ae(`symbolic-folder`)},...se?[{label:j(`directory_junction`),icon:(0,G.jsx)(si,{size:14}),onSelect:()=>void Ae(`junction`)}]:[],{label:j(`smart_copy`),icon:(0,G.jsx)(pa,{size:14}),separatorBefore:!0,onSelect:()=>void Ae(`smart-copy`)},{label:j(`smart_mirror`),icon:(0,G.jsx)(pa,{size:14}),onSelect:()=>void Ae(`smart-mirror`)},{label:j(`multi_version_smart_copy`),icon:(0,G.jsx)(pa,{size:14}),onSelect:()=>void Ae(`multi-version-smart-copy`)},{label:j(`hardlink_copy`),icon:(0,G.jsx)(pa,{size:14}),separatorBefore:!0,onSelect:()=>void Ae(`hard-copy`)},{label:j(`symbolic_link_copy`),icon:(0,G.jsx)(pa,{size:14}),onSelect:()=>void Ae(`symbolic-copy`)}]:[{label:j(`symbolic_link`),icon:(0,G.jsx)(ci,{size:14}),separatorBefore:!0,onSelect:()=>void Ae(`symbolic-file`)},{label:j(`hard_link`),icon:(0,G.jsx)(ci,{size:14}),onSelect:()=>void Ae(`hard`)}]:[]];P.push({label:j(`create_link`),icon:(0,G.jsx)(ga,{size:14}),children:e,onSelect:()=>void 0})}!M&&se&&e.paths.length>0&&P.push({label:j(`create_shortcut`),icon:(0,G.jsx)(ga,{size:14}),onSelect:()=>void Me(e.paths)}),!M&&n?.isDirectory&&fe!==null&&P.push({label:j(`case_sensitive_names`),icon:(0,G.jsx)(fa,{size:14}),checked:fe,onSelect:()=>void Oe()}),P.push({label:j(`copy_as_path`),icon:(0,G.jsx)(pa,{size:14}),onSelect:()=>void we(e.paths)}),C&&P.push({label:j(`add_to_file_tray`),icon:(0,G.jsx)(ca,{size:14}),onSelect:()=>C(e.paths)}),!M&&(ye?T:w)&&P.push({label:j(ye?`remove_from_favorites`:`add_to_favorites`),icon:ye?(0,G.jsx)(da,{size:14}):(0,G.jsx)(ua,{size:14}),onSelect:()=>ye?T?.(I):w?.(I)}),M||P.push({label:j(se?`show_in_explorer`:`show_in_file_manager`),icon:(0,G.jsx)(si,{size:14}),separatorBefore:!0,onSelect:()=>void Mt(I[0])}),m&&F.push({label:j(`cut`),icon:(0,G.jsx)(ma,{size:16}),shortcut:W(a.cut),onSelect:()=>m(e.paths,!0)},{label:j(`copy`),icon:(0,G.jsx)(pa,{size:16}),shortcut:W(a.copy),onSelect:()=>m(e.paths,!1)}),N&&n&&f&&F.push({label:j(`rename`),icon:(0,G.jsx)(qi,{size:16}),shortcut:W(a.rename),onSelect:()=>f(n.path)}),p&&F.push({label:j(`delete`),icon:(0,G.jsx)(Ei,{size:16}),danger:!0,shortcut:W(a.delete),onSelect:()=>p(e.paths)}),M||F.push({label:j(`properties`),icon:(0,G.jsx)(_i,{size:16}),shortcut:W(a.properties),onSelect:()=>void dt(e.paths)})}if(ce.loading)P.push({label:j(`more_actions`),icon:(0,G.jsx)(zi,{size:14}),loading:!0,disabled:!0,separatorBefore:!0,onSelect:()=>void 0});else if(ce.verbs.length>0){let e={items:[],children:new Map};for(let t of ce.verbs){let n=e;for(let e of t.groupPath??[]){let t=n.children.get(e);t||(t={items:[],children:new Map},n.children.set(e,t)),n=t}n.items.push(t)}let t=e=>{for(let t of e.items)if(t.groupIcon)return t.groupIcon;for(let n of e.children.values()){let e=t(n);if(e)return e}return null},n=e=>[...e.items.map(e=>({label:e.label,icon:(0,G.jsx)(Ao,{source:e.icon}),disabled:!e.enabled,checked:e.checked,onSelect:()=>void At(ge,ce.safe,e.verb,e.offset)})),...[...e.children.entries()].map(([e,r])=>({label:e,icon:(0,G.jsx)(Ao,{source:t(r)}),children:n(r),onSelect:()=>void 0}))];P.push({label:j(ce.safe?`more_actions`:`more_actions_extensions`),icon:(0,G.jsx)(zi,{size:14}),separatorBefore:!0,children:n(e),onSelect:()=>void 0})}return(0,G.jsx)(_o,{items:P,onClose:s,quick:F,x:e.x,y:e.y})}function Ao({source:e}){if(!e)return null;if(e.startsWith(`data:`))return(0,G.jsx)(`img`,{alt:``,height:14,src:e,width:14});switch(e.startsWith(`icon:`)?e.slice(5):e){case`open`:return(0,G.jsx)(hi,{size:14});case`document`:return(0,G.jsx)(Gi,{size:14});case`cut`:return(0,G.jsx)(ma,{size:14});case`copy`:return(0,G.jsx)(pa,{size:14});case`paste`:return(0,G.jsx)(ha,{size:14});case`trash`:return(0,G.jsx)(Ei,{size:14});case`pencil`:return(0,G.jsx)(qi,{size:14});case`gear`:return(0,G.jsx)(_i,{size:14});case`star`:return(0,G.jsx)(ea,{size:14});case`pin`:return(0,G.jsx)(vi,{size:14});case`executable`:return(0,G.jsx)(zi,{size:14});case`share`:return(0,G.jsx)(ga,{size:14});case`arrow`:return(0,G.jsx)(hi,{size:14});default:return(0,G.jsx)(ji,{size:14})}}function jo(e,t){let n=e.lastIndexOf(`.`);return n>0?`${e.slice(0,n)} (${t})${e.slice(n)}`:`${e} (${t})`}function Mo({value:e,options:t,onChange:n,disabled:r,width:i,icon:a,tooltip:o,zIndex:s=3200}){let c=D(),[l,u]=(0,V.useState)(null),d=(0,V.useRef)(null),f=t.find(t=>t.value===e)??t[0];return(0,V.useEffect)(()=>{if(!l)return;let e=()=>u(null),t=t=>{let n=t.target;n instanceof Node&&d.current?.contains(n)||n instanceof Element&&n.closest(`[data-select-menu]`)||e()},n=t=>{t.key===`Escape`&&e()};return window.addEventListener(`pointerdown`,t,!0),window.addEventListener(`keydown`,n,!0),window.addEventListener(`blur`,e),window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`pointerdown`,t,!0),window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`blur`,e),window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,e)}},[l]),(0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)(No,{$icon:a!==void 0,"aria-expanded":l!==null,"aria-haspopup":`listbox`,disabled:r,onClick:()=>{if(l){u(null);return}let e=d.current?.getBoundingClientRect();if(!e)return;let n=t.length*31+10,r=e.bottom+4+n>window.innerHeight;u({left:e.left,width:e.width,top:r?void 0:e.bottom+4,bottom:r?window.innerHeight-e.top+4:void 0})},ref:d,style:i&&!a?{width:i}:void 0,title:o??f?.title,type:`button`,children:[a===void 0?(0,G.jsx)(Po,{children:f?.label??``}):(0,G.jsx)(Fo,{children:a}),a===void 0&&(0,G.jsx)(Io,{children:(0,G.jsx)(gi,{size:11})})]}),l&&(0,ho.createPortal)((0,G.jsx)(Lo,{"aria-label":c(`options`),"data-select-menu":`true`,$menuZIndex:s,role:`listbox`,style:{bottom:l.bottom,left:l.left,minWidth:l.width,top:l.top},children:t.map(t=>(0,G.jsxs)(Ro,{$active:t.value===e,"aria-selected":t.value===e,onClick:()=>{n(t.value),u(null)},role:`option`,title:t.title,type:`button`,children:[(0,G.jsx)(zo,{children:t.label}),t.value===e&&(0,G.jsx)(Di,{size:11})]},t.value))}),document.body)]})}var No=C.button`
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
    ${Ve}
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
`,Bo=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],Vo=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],Ho=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],Uo=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],Wo=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function Go({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=D(),a=(0,V.useRef)(null),[o,s]=(0,V.useState)(e),[c,l]=(0,V.useState)(t),[u,d]=(0,V.useState)(`zip`),[f,p]=(0,V.useState)(`5`),[m,h]=(0,V.useState)(`default`),[g,_]=(0,V.useState)(`none`),[v,y]=(0,V.useState)(``),[b,x]=(0,V.useState)(`0`),[S,C]=(0,V.useState)(!1);(0,V.useEffect)(()=>{a.current?.focus(),a.current?.select();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),n()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[n]);let w=Bo.find(e=>e.value===u)??Bo[0],T=u===`zip`||u===`zipx`,E=g!==`none`,O=T||u===`7z`,k=u===`zip`||u===`7z`,ee=async()=>{if(S||!c.trim()||!o||E&&v.length===0)return;C(!0);let e=await r({directory:o,name:c.trim(),format:u,level:w.level?Number(f):0,method:T?m:null,encryption:O?g:`none`,password:E?v:void 0,splitSize:k?Number(b):0});C(!1),e&&n()};return(0,ho.createPortal)((0,G.jsx)(Ko,{onPointerDown:e=>{e.target===e.currentTarget&&!S&&n()},children:(0,G.jsxs)(qo,{"aria-modal":`true`,role:`dialog`,children:[(0,G.jsx)(Jo,{children:i(`compress_to`)}),(0,G.jsxs)(Yo,{children:[(0,G.jsx)(Xo,{children:i(`archive_name`)}),(0,G.jsx)(Zo,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&ee()}}),(0,G.jsx)(Qo,{children:w.extension})]}),(0,G.jsxs)(Yo,{children:[(0,G.jsx)(Xo,{children:i(`format`)}),(0,G.jsx)(Mo,{onChange:e=>d(e),options:Bo.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),(0,G.jsxs)(Yo,{children:[(0,G.jsx)(Xo,{children:i(`method`)}),(0,G.jsx)(Mo,{disabled:!T,onChange:h,options:Vo.map(e=>({...e,label:i(e.label)})),value:T?m:`default`,width:236,zIndex:3700})]}),(0,G.jsxs)(Yo,{children:[(0,G.jsx)(Xo,{children:i(`encryption`)}),(0,G.jsx)(Mo,{disabled:!O,onChange:e=>{_(e),e===`none`&&y(``)},options:Ho.map(e=>({...e,label:i(e.label)})),value:O?g:`none`,width:236,zIndex:3700})]}),E&&(0,G.jsxs)(Yo,{children:[(0,G.jsx)(Xo,{children:i(`password`)}),(0,G.jsx)(Zo,{autoFocus:!0,onChange:e=>y(e.target.value),type:`password`,value:v})]}),(0,G.jsxs)(Yo,{children:[(0,G.jsx)(Xo,{children:i(`split_volumes`)}),(0,G.jsx)(Mo,{disabled:!k,onChange:x,options:Uo.map(e=>({...e,label:i(e.label)})),value:k?b:`0`,width:236,zIndex:3700})]}),(0,G.jsxs)(Yo,{children:[(0,G.jsx)(Xo,{children:i(`compression_level`)}),(0,G.jsx)(Mo,{disabled:!w.level,onChange:p,options:Wo.map(e=>({...e,label:i(e.label)})),value:w.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,G.jsxs)(Yo,{$stack:!0,children:[(0,G.jsx)(Xo,{children:i(`destination`)}),(0,G.jsxs)($o,{children:[(0,G.jsx)(es,{title:o,children:o}),(0,G.jsx)(ns,{disabled:S,onClick:()=>void to(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,G.jsxs)(ts,{children:[(0,G.jsx)(ns,{disabled:S,onClick:n,type:`button`,children:i(`cancel`)}),(0,G.jsx)(rs,{disabled:S||!c.trim()||E&&v.length===0,onClick:()=>void ee(),type:`button`,children:i(S?`compressing`:`compress`)})]})]})}),document.body)}var Ko=C.div`
    position: fixed;
    inset: 0;
    z-index: 3600;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    ${R}
`,qo=C.div`
    width: min(490px, 100%);
    padding: 18px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${Re}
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
`;function is({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=D(),o=(0,V.useRef)(null);return(0,V.useEffect)(()=>{o.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),r()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[r]),(0,ho.createPortal)((0,G.jsx)(os,{onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,G.jsxs)(ss,{role:`alertdialog`,"aria-modal":`true`,children:[(0,G.jsx)(cs,{children:a(`the_program_is_running`)}),(0,G.jsx)(ls,{children:t}),(0,G.jsx)(us,{children:e.map(e=>(0,G.jsx)(as,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,G.jsxs)(vs,{children:[(0,G.jsx)(ys,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,G.jsx)(ys,{$primary:!0,onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function as({program:e,title:t}){let n=ze(e.path,!1,!0);return(0,G.jsxs)(ds,{title:e.path,children:[(0,G.jsx)(fs,{children:n?(0,G.jsx)(ps,{alt:``,src:n}):(0,G.jsx)(ms,{})}),(0,G.jsxs)(hs,{children:[(0,G.jsx)(gs,{children:e.name}),(0,G.jsx)(_s,{children:t})]})]})}var os=C.div`
    position: fixed;
    inset: 0;
    z-index: 3600;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.76);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    ${R}
`,ss=C.div`
    width: min(520px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${Re}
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
`,bs=new Set([`mp4`,`webm`,`mkv`,`mov`,`m4v`,`avi`,`wmv`,`ogv`]),xs=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),Ss=new Set([`png`,`jpg`,`jpeg`,`jfif`,`jpe`,`gif`,`webp`,`bmp`,`avif`,`ico`,`svg`,`apng`]),Cs=new Set([`tif`,`tiff`,`psd`,`psb`,`tga`,`dds`,`hdr`,`exr`,`pcx`,`dib`,`jxl`]),ws=new Set([...Ss,...Cs]),Ts=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig`.split(`.`));function Es({info:e,width:t,onWidth:n,open:r=!0,videoAudio:i,videoAutoplay:a,selectionNote:o,emptyNote:s}){let c=D(),[l,u]=(0,V.useState)(!1),[d,f]=(0,V.useState)(!1),[p,m]=(0,V.useState)(!1),[h,g]=(0,V.useState)(0),[_,v]=(0,V.useState)(0),[y,b]=(0,V.useState)(null),[x,S]=(0,V.useState)(!1),[C,w]=(0,V.useState)(!1),T=(0,V.useRef)(null),E=(0,V.useRef)(null),O=(0,V.useRef)(null),k=(0,V.useRef)(null),[ee,A]=(0,V.useState)(()=>{let e=Xa(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))}),te=r?e?.path??null:null,ne=Oe(te),re=e?Ds(e.name):``,ie=!!e&&!e.isDirectory&&bs.has(re),ae=!!e&&!e.isDirectory&&xs.has(re),j=!!e&&!e.isDirectory&&ws.has(re),oe=!!e&&!e.isDirectory&&Ts.has(re),M=!!e&&!e.isDirectory&&re===`pdf`,se=ye(ie?ne:null,512,e?.modified??0),ce=j&&Ss.has(re),le=ye(j&&!ce?ne:null,1024,e?.modified??0),ue=je(ce?ne:null,e?.modified??0,re),de=je(ie||ae?ne:null,e?.modified??0,re),fe=Ae(M?ne:null,e?.modified??0),pe=ze(!ie&&!ae&&!j&&!oe&&!M?ne:null,e?.isDirectory??!1);if((0,V.useEffect)(()=>{u(!1),f(!1),m(!1),g(0),v(0),w(!1)},[te]),(0,V.useEffect)(()=>{if(!ne||!oe){b(null),S(!1);return}let e=!0;return S(!0),b(null),ge(ne).then(t=>{e&&(b(t),S(!1))},()=>{e&&(b({text:null,truncated:!1,error:c(`could_not_read_this_file`)}),S(!1))}),()=>{e=!1}},[ne,oe]),!e&&!s)return null;let me=e=>{O.current={x:e.clientX,width:E.current?.getBoundingClientRect().width??t},e.currentTarget.setPointerCapture(e.pointerId)},he=e=>{let t=O.current;t&&n(Math.max(220,t.width+t.x-e.clientX))},N=e=>{O.current=null,e.currentTarget.releasePointerCapture(e.pointerId)},_e=e=>{k.current={y:e.clientY,height:ee},e.currentTarget.setPointerCapture(e.pointerId)},P=e=>{let t=k.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);A(n),Za(`yafm.preview.media.height`,n)},F=e=>{k.current=null,e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,G.jsxs)(ks,{$open:r,children:[r&&(0,G.jsx)(As,{onPointerDown:me,onPointerMove:he,onPointerUp:N,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,G.jsx)(js,{ref:E,style:{width:r?t:0},children:(0,G.jsxs)(Ms,{children:[(0,G.jsx)(si,{size:56}),(0,G.jsx)(`span`,{children:s})]})})]});let ve=()=>{let e=T.current;e&&(e.paused?e.play().catch(()=>void 0):e.pause())};return(0,G.jsxs)(ks,{$open:r,children:[r&&(0,G.jsx)(As,{onPointerDown:me,onPointerMove:he,onPointerUp:N,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,G.jsxs)(js,{ref:E,style:{width:r?t:0},children:[(0,G.jsx)(Ns,{style:{height:ee},children:ie&&de&&!l?(0,G.jsxs)(Fs,{onPointerEnter:()=>m(!0),onPointerLeave:()=>m(!1),children:[(0,G.jsx)(`video`,{autoPlay:a,controls:!1,muted:!i,onClick:ve,onDurationChange:e=>g(e.currentTarget.duration||0),onError:()=>u(!0),onLoadedMetadata:e=>{g(e.currentTarget.duration||0),v(e.currentTarget.currentTime)},onPause:()=>f(!1),onPlay:()=>f(!0),onTimeUpdate:e=>v(e.currentTarget.currentTime),playsInline:!0,poster:se??void 0,preload:`metadata`,ref:T,src:de}),(0,G.jsx)(Is,{$visible:!d,onClick:ve,title:c(`play`),type:`button`,children:(0,G.jsx)(_a,{size:28})}),(0,G.jsxs)(Ls,{$visible:p,onClick:e=>e.stopPropagation(),children:[(0,G.jsxs)(Rs,{children:[(0,G.jsx)(`span`,{children:Os(_)}),(0,G.jsx)(`span`,{children:Os(h)})]}),(0,G.jsx)(zs,{"aria-label":c(`seek`),max:h||0,min:0,onChange:e=>{let t=T.current;if(!t)return;let n=Number(e.target.value);t.currentTime=n,v(n)},step:.1,type:`range`,value:Math.min(_,h||0)})]})]}):ae&&de?(0,G.jsx)(`audio`,{controls:!0,src:de}):j&&(ue??le)?(0,G.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:ue??le}):M&&fe&&!C?(0,G.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>w(!0),src:fe}):M?(0,G.jsx)(ci,{size:64}):oe?(0,G.jsx)(Bs,{children:x||!y?(0,G.jsx)(Hs,{children:c(`loading`)}):y.error?(0,G.jsx)(Hs,{children:y.error}):(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(Vs,{children:y.text}),y.truncated&&(0,G.jsx)(Hs,{children:c(`showing_the_first_256_kb`)})]})}):ie&&se?(0,G.jsx)(`img`,{alt:``,src:se}):pe?(0,G.jsx)(`img`,{alt:``,src:pe}):e.isDirectory?(0,G.jsx)(si,{size:64}):(0,G.jsx)(ci,{size:64})}),(0,G.jsx)(Ps,{onDoubleClick:()=>{A(210),Za(`yafm.preview.media.height`,210)},onPointerDown:_e,onPointerMove:P,onPointerUp:F,title:c(`drag_to_resize_double_click_to_reset`)}),(0,G.jsxs)(Us,{children:[(0,G.jsx)(Ws,{title:e.path,children:e.name}),o&&(0,G.jsx)(Gs,{children:o}),(0,G.jsx)(Ks,{children:e.fields.map(e=>(0,G.jsxs)(qs,{children:[(0,G.jsx)(Js,{children:e.label}),(0,G.jsx)(Ys,{title:e.value,children:e.time===void 0?e.value:(0,G.jsx)(Va,{value:e.time})})]},e.label))})]})]})]})}function Ds(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}function Os(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var ks=C.div`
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
`,Xs=[`quick`,`frequent`,`recent`,`home`,`drives`,`share`,`favorites`],Zs=[...Xs],Qs={quick:`quick_access`,recent:`recent`,frequent:`frequent`,home:`home`,drives:`drives`,share:`shared`,favorites:`favorites`},$s={folder:e=>(0,G.jsx)(si,{size:e}),home:e=>(0,G.jsx)(oi,{size:e}),desktop:e=>(0,G.jsx)(Ji,{size:e}),documents:e=>(0,G.jsx)(Yi,{size:e}),downloads:e=>(0,G.jsx)(Xi,{size:e}),pictures:e=>(0,G.jsx)(Zi,{size:e}),music:e=>(0,G.jsx)(Qi,{size:e}),videos:e=>(0,G.jsx)($i,{size:e}),drive:e=>(0,G.jsx)(li,{size:e}),image:e=>(0,G.jsx)(Pi,{size:e}),video:e=>(0,G.jsx)(Fi,{size:e}),audio:e=>(0,G.jsx)(Ii,{size:e}),text:e=>(0,G.jsx)(Mi,{size:e}),code:e=>(0,G.jsx)(Ni,{size:e}),clock:e=>(0,G.jsx)(Si,{size:e}),star:e=>(0,G.jsx)(ea,{size:e}),file:e=>(0,G.jsx)(ci,{size:e}),archive:e=>(0,G.jsx)(Li,{size:e}),pdf:e=>(0,G.jsx)(Ri,{size:e}),executable:e=>(0,G.jsx)(zi,{size:e}),font:e=>(0,G.jsx)(Bi,{size:e}),database:e=>(0,G.jsx)(Vi,{size:e}),config:e=>(0,G.jsx)(Hi,{size:e}),spreadsheet:e=>(0,G.jsx)(Ui,{size:e}),presentation:e=>(0,G.jsx)(Wi,{size:e}),document:e=>(0,G.jsx)(Gi,{size:e}),app:e=>(0,G.jsx)(ji,{size:e}),gear:e=>(0,G.jsx)(_i,{size:e}),pin:e=>(0,G.jsx)(vi,{size:e}),trash:e=>(0,G.jsx)(Ei,{size:e}),overview:e=>(0,G.jsx)(Ki,{size:e}),book:e=>(0,G.jsx)(ta,{size:e}),briefcase:e=>(0,G.jsx)(na,{size:e}),cloud:e=>(0,G.jsx)(ra,{size:e}),gamepad:e=>(0,G.jsx)(ia,{size:e}),camera:e=>(0,G.jsx)(aa,{size:e}),terminal:e=>(0,G.jsx)(oa,{size:e}),server:e=>(0,G.jsx)(sa,{size:e}),package:e=>(0,G.jsx)(ca,{size:e}),globe:e=>(0,G.jsx)(la,{size:e}),heart:e=>(0,G.jsx)(ua,{size:e}),share:e=>(0,G.jsx)(sa,{size:e}),favorites:e=>(0,G.jsx)(ua,{size:e})};function ec(e){return e.startsWith(`folder:`)?`folder`:e.split(`:`)[0]}function tc(e){let t=e?.overviewPanels,n=e?.overviewHidden??[],r=[...new Set(t??Xs)].filter(e=>!n.includes(e)&&(e.startsWith(`folder:`)||Zs.some(t=>e===t||e.startsWith(`${t}:`)))),i=e?.overviewTitles??{},a=e?.overviewViews??{},o=e?.overviewIcons??{},s=e?.overviewPinned??[`quick`,`frequent`,`recent`,`drives`];return r.map(t=>{let n=ec(t);return{id:t,kind:n,path:n===`folder`?t.slice(7):void 0,places:n===`quick`&&t!==`quick`?e?.panelPlaces?.[t]??[]:void 0,title:i[t]??(n===`folder`?t.slice(7).split(/[\\/]/).filter(Boolean).pop()??t:n===`home`?`home`:`${Qs[n]??n}${nc(t)}`),view:a[t]===`grid`?`grid`:a[t]===`list`?`list`:n===`quick`?`grid`:`list`,icon:o[t],pinned:s.includes(t)}})}function nc(e){let t=e.split(`:`);return t.length>1?` ${t[1]}`:``}function rc({panel:e,size:t=16}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=Le(n);if(r)return(0,G.jsx)(`img`,{alt:``,src:r,style:{width:t,height:t,objectFit:`contain`}});let i=e.icon?$s[e.icon]:void 0;if(i)return(0,G.jsx)(G.Fragment,{children:i(t)});switch(e.kind){case`quick`:return(0,G.jsx)(si,{size:t});case`recent`:return(0,G.jsx)(Si,{size:t});case`frequent`:return(0,G.jsx)(ea,{size:t});case`drives`:return(0,G.jsx)(li,{size:t});case`home`:return(0,G.jsx)(oi,{size:t});case`share`:return(0,G.jsx)(sa,{size:t});case`favorites`:return(0,G.jsx)(ua,{size:t});default:return(0,G.jsx)(si,{size:t})}}function ic({place:e,size:t=18}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=Le(n);return r?(0,G.jsx)(`img`,{alt:``,height:t,src:r,style:{objectFit:`contain`},width:t}):e.icon&&$s[e.icon]?(0,G.jsx)(G.Fragment,{children:$s[e.icon](t)}):(0,G.jsx)(si,{size:t})}var ac=`yafm.colors.saved`,oc=`yafm.colors.history`,sc=24,cc=16,lc=0,uc=new Set;function dc(e){let t=(e??``).trim().replace(/^#/,``).toLowerCase();return!/^[0-9a-f]{3}$/.test(t)&&!/^[0-9a-f]{6}$/.test(t)?null:`#${t.length===3?[...t].map(e=>e+e).join(``):t}`}function fc(e,t){let n=Qa(e),r=new Set,i=[];for(let e of n??[]){let n=dc(e);if(n&&!r.has(n)&&(r.add(n),i.push(n),i.length>=t))break}return i}function pc(){return fc(ac,sc)}function mc(){return fc(oc,cc)}function hc(){lc+=1;for(let e of uc)e()}function gc(e){let t=dc(e);t&&($a(oc,[t,...mc().filter(e=>e!==t)].slice(0,cc)),hc())}function _c(e){let t=dc(e);t&&($a(ac,[t,...pc().filter(e=>e!==t)].slice(0,sc)),hc())}function vc(e){let t=dc(e);t&&($a(ac,pc().filter(e=>e!==t)),hc())}function yc(e){return uc.add(e),()=>{uc.delete(e)}}function bc(){let e=(0,V.useSyncExternalStore)(yc,()=>lc);return(0,V.useMemo)(()=>({saved:pc(),history:mc()}),[e])}function xc(e){let t=dc(e);return t?{r:Number.parseInt(t.slice(1,3),16),g:Number.parseInt(t.slice(3,5),16),b:Number.parseInt(t.slice(5,7),16)}:null}function Sc({r:e,g:t,b:n}){let r=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function Cc({r:e,g:t,b:n}){let r=e/255,i=t/255,a=n/255,o=Math.max(r,i,a),s=o-Math.min(r,i,a),c=0;return s!==0&&(c=o===r?60*((i-a)/s%6):o===i?60*((a-r)/s+2):60*((r-i)/s+4)),c<0&&(c+=360),{h:c,s:o===0?0:s/o,v:o}}function wc({h:e,s:t,v:n}){let r=n*t,i=e/60,a=r*(1-Math.abs(i%2-1)),o=n-r,s=0,c=0,l=0;return i<1?[s,c]=[r,a]:i<2?[s,c]=[a,r]:i<3?[c,l]=[r,a]:i<4?[c,l]=[a,r]:i<5?[s,l]=[a,r]:[s,l]=[r,a],{r:(s+o)*255,g:(c+o)*255,b:(l+o)*255}}function Tc({value:e,onChange:t,disabled:n=!1,title:r,ariaLabel:i,variant:a=`dot`}){let o=D(),s=(0,V.useRef)(null),c=(0,V.useRef)(null),l=(0,V.useRef)(null),u=(0,V.useRef)(!1),d=(0,V.useRef)(!1),[f,p]=(0,V.useState)(!1),[m,h]=(0,V.useState)(null),g=xc(e)??{r:0,g:0,b:0},[_,v]=(0,V.useState)(()=>Cc(g)),[y,b]=(0,V.useState)(e),{saved:x,history:S}=bc(),C=Sc(wc(_)),w=wc(_),[T,E]=(0,V.useState)(()=>({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})),O=(0,V.useRef)(C);O.current=C;let k=(0,V.useCallback)(()=>{p(!1),d.current&&=(gc(O.current),!1)},[]),ee=e=>{v(e);let n=Sc(wc(e));b(n),d.current=!0,t(n)},A=(e,t)=>{E(n=>({...n,[e]:t}));let n=Number(t);t.trim().length===0||!Number.isInteger(n)||n<0||n>255||ee(Cc({...w,[e]:n}))},te=e=>E(t=>({...t,[e]:String(Math.round(w[e]))}));(0,V.useEffect)(()=>{if(f)return;let t=xc(e);t&&(v(Cc(t)),b(e))},[e,f]),(0,V.useEffect)(()=>{E({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})},[C]),(0,V.useLayoutEffect)(()=>{if(!f||!s.current)return;let e=s.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.left,window.innerWidth-236-8)),n=e.bottom+6+322>window.innerHeight?Math.max(8,e.top-328):e.bottom+6;h({top:n,left:t})},[f]),(0,V.useEffect)(()=>{if(!f)return;let e=e=>{let t=e.target;c.current?.contains(t)||s.current?.contains(t)||k()},t=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),k())};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t,!0),window.addEventListener(`blur`,k),window.addEventListener(`resize`,k),document.addEventListener(`scroll`,k,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t,!0),window.removeEventListener(`blur`,k),window.removeEventListener(`resize`,k),document.removeEventListener(`scroll`,k,!0)}},[f,k]);let ne=()=>{if(n)return;if(f){k();return}let t=xc(e);t&&(v(Cc(t)),b(e)),p(!0)},re=e=>{let t=l.current?.getBoundingClientRect();if(!t)return;let n=Math.max(0,Math.min(1,(e.clientX-t.left)/t.width)),r=1-Math.max(0,Math.min(1,(e.clientY-t.top)/t.height));ee({..._,s:n,v:r})},ie=e=>{let n=xc(e);n&&(v(Cc(n)),b(e),O.current=e,d.current=!1,t(e),gc(e),p(!1))},ae=dc(e)??C;return(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(Ec,{$variant:a,"aria-label":i??r,disabled:n,onClick:ne,ref:s,title:r,type:`button`,children:(0,G.jsx)(Dc,{$color:ae})}),f&&m&&(0,ho.createPortal)((0,G.jsxs)(Oc,{ref:c,style:{top:m.top,left:m.left},children:[(0,G.jsx)(kc,{$hue:_.h,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),u.current=!0,re(e)},onPointerMove:e=>{u.current&&re(e)},onPointerUp:e=>{u.current=!1,e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},ref:l,children:(0,G.jsx)(Ac,{style:{left:`${_.s*100}%`,top:`${(1-_.v)*100}%`,background:ae}})}),(0,G.jsx)(jc,{"aria-label":o(`color`),max:359,min:0,onChange:e=>ee({..._,h:Number(e.target.value)}),type:`range`,value:Math.round(_.h)}),(0,G.jsxs)(Mc,{children:[(0,G.jsx)(Nc,{"aria-label":o(`hex_color`),maxLength:7,onBlur:()=>b(C),onChange:e=>{let n=e.target.value;b(n);let r=dc(n),i=r?xc(r):null;i&&(v(Cc(i)),d.current=!0,t(r))},spellCheck:!1,value:y}),(0,G.jsx)(Rc,{onClick:()=>_c(C),title:o(`save_color`),type:`button`,children:(0,G.jsx)(pi,{size:11})})]}),(0,G.jsx)(Pc,{children:[`r`,`g`,`b`].map(e=>(0,G.jsxs)(Fc,{children:[(0,G.jsx)(Ic,{children:e.toUpperCase()}),(0,G.jsx)(Lc,{"aria-label":e.toUpperCase(),inputMode:`numeric`,maxLength:3,onBlur:()=>te(e),onChange:t=>A(e,t.target.value),value:T[e]})]},e))}),x.length>0&&(0,G.jsxs)(zc,{children:[(0,G.jsx)(Bc,{children:o(`saved_colors`)}),(0,G.jsx)(Vc,{children:x.map(e=>(0,G.jsxs)(Hc,{children:[(0,G.jsx)(Uc,{$color:e,onClick:()=>ie(e),title:e,type:`button`}),(0,G.jsx)(Wc,{onClick:t=>{t.stopPropagation(),vc(e)},title:o(`remove_saved_color`),type:`button`,children:(0,G.jsx)(Oi,{size:8})})]},e))})]}),S.length>0&&(0,G.jsxs)(zc,{children:[(0,G.jsx)(Bc,{children:o(`color_history`)}),(0,G.jsx)(Vc,{children:S.map(e=>(0,G.jsx)(Uc,{$color:e,onClick:()=>ie(e),title:e,type:`button`},e))})]})]}),document.body)]})}var Ec=C.button`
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
    ${Re}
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
`,Gc=`#64748b`;function Kc(e){let t=e.replace(`#`,``);if(t.length!==6)return`#f9fafb`;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255>.62?`#0b0f19`:`#f9fafb`}function qc({x:e,y:t,tags:n,allTags:r,colors:i,onChange:a,onClose:o}){let s=D(),[c,l]=(0,V.useState)(``),[u,d]=(0,V.useState)(`#2dd4bf`),f=(0,V.useRef)(null);(0,V.useEffect)(()=>{let e=e=>{e.target?.closest(`[data-tag-menu]`)||o()},t=e=>{e.key===`Escape`&&o()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`blur`,o),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`blur`,o)}},[o]);let p=[...new Set([...r,...n])].sort((e,t)=>e.localeCompare(t)),m=e=>i[e]??`#64748b`,h=e=>{a(n.includes(e)?n.filter(t=>t!==e):[...n,e])},g=(e,t)=>{a(n,{...i,[e]:t})},_=()=>{let e=c.trim();e.length!==0&&(a(n.includes(e)?n:[...n,e],{...i,[e]:u}),l(``))},v=Math.max(8,Math.min(e,window.innerWidth-272)),y=Math.max(8,Math.min(t+8,window.innerHeight-320));return(0,ho.createPortal)((0,G.jsxs)(Jc,{"data-tag-menu":`true`,ref:f,style:{left:v,top:y},children:[(0,G.jsxs)(Yc,{children:[(0,G.jsx)(`span`,{children:s(`tags`)}),(0,G.jsx)(Xc,{onClick:o,title:s(`close`),type:`button`,children:(0,G.jsx)(Oi,{size:11})})]}),(0,G.jsxs)(Zc,{children:[p.length===0&&(0,G.jsx)(el,{children:s(`no_tags_yet`)}),p.map(e=>{let t=m(e),r=n.includes(e);return(0,G.jsxs)(Qc,{children:[(0,G.jsx)(Tc,{ariaLabel:s(`color_of_tag`,{tag:e}),title:s(`change_this_tag_s_color`),value:t,onChange:t=>g(e,t)}),(0,G.jsxs)($c,{$color:t,$ink:Kc(t),$on:r,onClick:()=>h(e),type:`button`,children:[r&&(0,G.jsx)(Di,{size:11}),(0,G.jsx)(`span`,{children:e})]})]},e)})]}),(0,G.jsxs)(tl,{children:[(0,G.jsx)(Tc,{ariaLabel:s(`color_of_the_new_tag`),title:s(`color_of_the_new_tag`),value:u,onChange:d}),(0,G.jsx)(`input`,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_())},placeholder:s(`new_tag`),spellCheck:!1,value:c}),(0,G.jsx)(nl,{onClick:_,type:`button`,children:s(`add`)})]})]}),document.body)}var Jc=C.div`
    position: fixed;
    z-index: 80;
    width: 264px;
    padding: 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${Re}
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
`;function rl({path:e,name:t,isDirectory:n,size:r=18}){let i=ze(e,n);return i?(0,G.jsx)(`img`,{alt:``,height:r,src:i,style:{objectFit:`contain`},width:r}):n?(0,G.jsx)(si,{size:r}):(0,G.jsx)(Ma,{name:ja(t),size:r})}var il=`application/x-yafm-paths`,al=[il,`text/uri-list`];function ol(e){return e?.types.some(e=>al.includes(e.toLowerCase()))??!1}function sl(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(il);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(ll).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var cl=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function ll(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return cl?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function ul(e){return`file:///`+e.replace(/\\/g,`/`).split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`)}function dl(e,t,n=!0){e.dataTransfer.setData(il,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(ul).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function fl({items:t,clipboardItems:n,clipboardMove:r,visible:i,position:a,currentDirectory:o,onPosition:s,onAdd:c,onRemove:l,onClear:u,onClose:d,onCopyToClipboard:f,onTransfer:p}){let m=D(),[h,g]=(0,V.useState)(()=>new Set),[_,v]=(0,V.useState)(!1),y=(0,V.useRef)(null),b=(0,V.useMemo)(()=>t.filter(e=>h.has(e.path)),[t,h]),x=(0,V.useMemo)(()=>n.filter(e=>h.has(e.path)),[n,h]),S=(0,V.useRef)(null);if((0,V.useEffect)(()=>{if(!i)return;let e=(e,t)=>{let n=S.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&ol(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=sl(t);n.length!==0&&(t.preventDefault(),c(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[i,c]),!i)return null;let C=new Set([...t,...n].map(e=>e.path)),w=C.size>0&&[...C].every(e=>h.has(e)),T=C.size,E=e=>{g(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},O=()=>{g(w?new Set:C)},k=e=>{y.current={x:e.clientX,y:e.clientY,left:a.x,top:a.y},e.currentTarget.setPointerCapture(e.pointerId),v(!0)},ee=e=>{let t=y.current;t&&s({x:Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),y:Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y))})},A=e=>{y.current&&(y.current=null,v(!1),e.currentTarget.releasePointerCapture(e.pointerId))},te=()=>{let e=b.map(e=>e.path);e.length!==0&&(l(e),g(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},ne=()=>{let e=b.map(e=>e.path);e.length!==0&&f(e)},re=()=>{let e=new Map;for(let t of b)e.set(t.path,!0);for(let t of x)e.has(t.path)||e.set(t.path,r);let t=[...e].filter(([,e])=>e).map(([e])=>e),n=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&p(t,o,!0),n.length>0&&p(n,o,!1),g(new Set)},ie=(t,n)=>{let r=h.has(t.path);return(0,G.jsxs)(wl,{$checked:r,draggable:!0,onClick:()=>E(t.path),onDragStart:e=>{dl(e,r&&h.size>0?[...new Set([...b,...x].map(e=>e.path))]:[t.path],n)},title:t.path,children:[(0,G.jsx)(Tl,{$checked:r,onClick:e=>{e.stopPropagation(),E(t.path)},type:`button`,children:r&&(0,G.jsx)(Di,{size:8})}),(0,G.jsx)(rl,{isDirectory:t.isDirectory,name:t.name,path:t.path,size:16}),(0,G.jsxs)(El,{children:[(0,G.jsx)(Dl,{children:t.name}),(0,G.jsx)(Ol,{children:e(t.path)})]})]},`${n?`tray`:`clipboard`}:${t.path}`)},ae=e=>{ol(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,G.jsxs)(pl,{$dragging:_,"data-tray":`true`,ref:S,style:{left:a.x,top:a.y},onDragEnter:ae,onDragOver:ae,onDrop:e=>{let{paths:t}=sl(e);t.length>0&&(e.preventDefault(),c(t))},children:[(0,G.jsxs)(ml,{onPointerDown:k,onPointerMove:ee,onPointerUp:A,children:[(0,G.jsxs)(hl,{children:[(0,G.jsx)(ca,{size:12}),m(`tray`),(0,G.jsx)(gl,{children:T})]}),(0,G.jsxs)(_l,{onPointerDown:e=>e.stopPropagation(),children:[(0,G.jsx)(vl,{onClick:O,title:m(w?`select_none`:`select_all`),type:`button`,children:m(w?`none`:`all`)}),(0,G.jsx)(vl,{onClick:u,title:m(`remove_everything_from_the_tray`),type:`button`,children:m(`clear`)}),(0,G.jsx)(yl,{onClick:d,title:m(`hide_the_tray`),type:`button`,children:(0,G.jsx)(Oi,{size:10})})]})]}),(0,G.jsxs)(bl,{children:[(0,G.jsxs)(Sl,{children:[m(`in_this_app`),(0,G.jsx)(gl,{children:t.length})]}),t.length===0&&(0,G.jsx)(xl,{children:m(`drag_files_or_folders_here`)}),t.map(e=>ie(e,!0)),n.length>0&&(0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)(Sl,{$clipboard:!0,children:[m(`clipboard`),(0,G.jsx)(gl,{children:n.length}),r&&(0,G.jsx)(Cl,{children:m(`cut`)})]}),n.map(e=>ie(e,r))]})]}),(0,G.jsxs)(kl,{children:[(0,G.jsx)(Al,{$plain:!0,disabled:b.length===0,onClick:ne,title:m(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:m(`to_clipboard`)}),(0,G.jsx)(Al,{disabled:h.size===0||!o,onClick:re,type:`button`,children:m(`move_here`)}),(0,G.jsx)(Al,{$danger:!0,disabled:b.length===0,onClick:te,type:`button`,children:m(`remove`)})]})]})}var pl=C.div`
    position: fixed;
    z-index: 55;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${go}
    ${Re}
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
`,jl=`yafm://share/`;function Ml(e){return e.toLowerCase().startsWith(jl)}function Nl(e){if(!Ml(e))return null;let[t,n,...r]=e.slice(13).split(`/`);return!t||!n?null:{deviceId:decodeURIComponent(t),shareId:decodeURIComponent(n),path:r.map(decodeURIComponent).join(`/`)}}function Pl(e,t,n=``){let r=`${jl}${encodeURIComponent(e)}/${encodeURIComponent(t)}`,i=n.split(`/`).filter(Boolean).map(encodeURIComponent).join(`/`);return i.length>0?`${r}/${i}`:r}function Fl(e,t){let n=Nl(e);if(!n)return null;let r=t[`${n.deviceId}/${n.shareId}`]?.share??n.shareId,i=n.path.split(`/`).filter(Boolean).join(`/`);return i.length>0?`${r}/${i}`:r}var Il={shares:[],webRunning:!1,webPort:0,urls:[],preferredUrl:null,deviceId:``,deviceName:``,fingerprint:``};async function Ll(){return T.available?await T.request(`share.list`):Il}async function Rl(e,t){return T.available?await T.request(`share.add`,{path:e,mode:t}):Il}async function zl(e){return T.available?await T.request(`share.remove`,{id:e}):Il}async function Bl(e,t){return T.available?await T.request(`share.mode`,{id:e,mode:t}):Il}async function Vl(){return T.available?(await T.request(`share.peers`)).peers??[]:[]}async function Hl(){return T.available?(await T.request(`share.peers.refresh`)).peers??[]:[]}async function Ul(e,t){T.available&&await T.request(`share.pair.start`,{host:e,port:t})}async function Wl(e,t){T.available&&await T.request(`share.pair.respond`,{requestId:e,accept:t})}async function Gl(e,t){T.available&&await T.request(`share.port`,{mode:t,port:e})}async function Kl(e,t=0){let n=Nl(e);if(!n||!T.available)throw Error(`This shared folder is only available in the desktop app.`);let r=await T.request(`share.browse`,{deviceId:n.deviceId,shareId:n.shareId,path:n.path,since:t});return{path:Pl(n.deviceId,n.shareId,r.path??n.path),parent:r.parent===null||r.parent===void 0?null:Pl(n.deviceId,n.shareId,r.parent),total:r.entries?.length??0,signature:r.signature??0,unchanged:r.unchanged??!1,entries:r.entries??[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}}}async function ql(e){let t=Nl(e);if(!t||!T.available)throw Error(`This shared file is only available in the desktop app.`);let n=await T.request(`share.download`,{deviceId:t.deviceId,shareId:t.shareId,path:t.path});if(!n.localPath)throw Error(n.error??`The file could not be downloaded.`);return n.localPath}async function Jl(e){await N(await ql(e))}async function Yl(){return T.available?await T.request(`share.certificate`):null}async function Xl(e,t){return await T.request(`share.certificate.import`,{path:e,password:t})}async function Zl(){return await T.request(`share.certificate.reset`)}async function Ql(){return T.available?(await T.request(`share.devices.clear`)).devices??[]:[]}async function $l(){return T.available?(await T.request(`share.devices.list`)).devices??[]:[]}async function eu(e,t,n){return T.available?(await T.request(`share.devices.set`,{id:e,state:t,permanent:n})).devices??[]:[]}async function tu(e){return T.available?(await T.request(`share.devices.remove`,{id:e})).devices??[]:[]}async function nu(){return T.available?(await T.request(`share.access.status`)).hasPassword:!1}async function ru(e){return T.available?(await T.request(`share.access.password`,{password:e})).hasPassword:!1}var iu=new Map,au=new Set,ou=0;function su(){ou+=1;for(let e of au)e()}function cu(e,t){t?iu.set(e,t):iu.delete(e),su()}function lu(e){return iu.has(e)}function uu(e,t,n){iu.get(e)?.(t,n)}function du(e){return au.add(e),()=>au.delete(e)}function fu(){return ou}function pu(e){return(0,V.useSyncExternalStore)(du,fu,fu),{available:lu(e),open:(t,n)=>uu(e,t,n)}}function mu(e){return[...iu.keys()].filter(t=>t===e||t.startsWith(`${e}:`))}function hu(e){return(0,V.useSyncExternalStore)(du,fu,fu),{available:mu(e).length>0,open:(t,n)=>{let r=mu(e).at(-1);r&&uu(r,t,n)}}}var gu=60,_u=[{id:`type`,label:`type`,width:150},{id:`size`,label:`size`,width:100},{id:`modified`,label:`modified`,width:150},{id:`created`,label:`created`,width:150},{id:`items`,label:`items`,width:70},{id:`linkCount`,label:`links`,width:70},{id:`linkStatus`,label:`link`,width:90},{id:`tags`,label:`tags`,width:150}],vu=new Set,yu=`yafm.columnWidths`,bu=`yafm.reset-column-widths`,xu=64,Su=720,Cu=160,wu=190,Tu=120;function Eu({listing:e,loading:t,error:r,find:i=wn,view:a,showImages:o,imageStripHeight:s=wu,onImageStripHeight:c,onSort:l,onSetTags:u,onOpen:f,onOpenFile:p,onSelectEntry:m,onOpenExternally:g,showCheckboxes:_=!0,openOnSingleClick:y=!1,shortcuts:x=un(),enableShortcuts:S=!0,refreshToken:C=0,onRefresh:w,onRename:T,onClipboardChanged:E,cutPaths:O=vu,onTransfer:k,onAddToTray:ee,platform:A,onAddFavorite:te,onRemoveFavorite:ne,favoritePaths:re,onExtractArchive:ie,onOpenAsArchive:ae,onAddToStartMenu:j,onPaste:oe,confirmDelete:M=!1,previewVideoAudio:se=!1,previewVideoAutoplay:ce=!1,showDetails:le=!0,onPreviewInfo:ue,onActivate:de,groupOf:fe,onGridScroll:pe,gridFooter:me,allowBackgroundMenu:he=!0,readOnly:N=!1,onSelectionChange:ge,onSelectionCountChange:_e,selectionMenuRequest:P,selectionMenuId:F,singleSelect:ve=!1,pendingRename:I=null,pendingRenameToken:ye=0,selectMatchesToken:be=0,onLoadMore:xe,onLoadRest:Se,onEnsureComplete:Ce,selectAllToken:we=0}){let L=D(),Te=Bn(),Ee=(0,V.useRef)(null),Oe=(0,V.useRef)(null),ke=(0,V.useRef)(null),Ae=(0,V.useRef)(null),je=(0,V.useRef)(0),Me=(0,V.useRef)(null),[Ne,Pe]=(0,V.useState)({top:0,height:640}),Fe=(0,V.useRef)(null),Ie=(0,V.useRef)(null),Le=(0,V.useRef)(!1),R=(0,V.useRef)(!1),Re=(0,V.useRef)(null),ze=(0,V.useRef)(null),[Be,Ve]=(0,V.useState)(null),[He,Ue]=(0,V.useState)(s),[We,Ke]=(0,V.useState)(()=>new Set),[qe,Je]=(0,V.useState)(()=>Qa(yu)??{}),Ye=(0,V.useRef)(We),Xe=(0,V.useRef)([]);Ye.current=We,(0,V.useEffect)(()=>ge?.([...We]),[We,ge]),(0,V.useEffect)(()=>_e?.(We.size),[We,_e]),(0,V.useEffect)(()=>{let e=P;if(!e||e.token===$e.current)return;$e.current=e.token;let t=[...Ye.current];t.length!==0&&(Qe({x:e.x,y:e.y,paths:t,background:!1}),ht().then(gt,()=>gt(!1)))},[P]);let[Ze,Qe]=(0,V.useState)(null),$e=(0,V.useRef)(0),[et,tt]=(0,V.useState)(null),[rt,it]=(0,V.useState)(null),[at,ot]=(0,V.useState)(null),st=(0,V.useRef)(at);st.current=at;let ct=(0,V.useRef)(0),lt=(0,V.useRef)(de);lt.current=de;let[ut,ft]=(0,V.useState)(()=>{let e=Xa(`yafm.preview.width`,320);return e>=220?e:320}),pt=(0,V.useCallback)(e=>{ft(e),Za(`yafm.preview.width`,e)},[]),[mt,gt]=(0,V.useState)(!1),_t=(0,V.useCallback)((e,t)=>{let n=[...Ye.current];n.length!==0&&(Qe({x:e,y:t,paths:n,background:!1}),ht().then(gt,()=>gt(!1)))},[]);(0,V.useEffect)(()=>{if(F)return cu(F,We.size>0?_t:null),()=>cu(F,null)},[F,We,_t]),(0,V.useEffect)(()=>{Ke(new Set),ot(null),Qe(null),Ie.current=null},[e?.path]),(0,V.useEffect)(()=>{Ue(s)},[s]),(0,V.useEffect)(()=>{Ke(new Set),ot(null),Ie.current=null},[C]);let z=e=>{Fe.current={y:e.clientY,height:He},e.currentTarget.setPointerCapture(e.pointerId)},bt=e=>{let t=Fe.current;if(!t)return;let n=Math.max(Tu,Math.round(window.innerHeight*.7));Ue(Math.min(n,Math.max(Tu,t.height+t.y-e.clientY)))},xt=e=>{Fe.current&&(Fe.current=null,e.currentTarget.releasePointerCapture(e.pointerId),c?.(He))},St=()=>{Ue(wu),c?.(wu)},Et=i.query.length>0,Ot=(0,V.useMemo)(()=>_u.filter(e=>a.columns?.includes(e.id)),[a.columns]),kt=a.columns?.includes(`linkTarget`)??!1,At=(0,V.useCallback)(e=>Math.min(Su,Math.max(xu,qe[e.id]??e.width)),[qe]),jt=(0,V.useMemo)(()=>`minmax(160px, 1fr) ${Ot.map(e=>`${At(e)}px`).join(` `)}`.trim(),[Ot,At]),Mt=(0,V.useRef)(null),Pt=(0,V.useRef)(null),Ft=()=>Math.floor(Pt.current?.getBoundingClientRect().width??Cu),It=e=>{let t=Ot[0];t&&(e.preventDefault(),e.stopPropagation(),Mt.current={left:{id:t.id,start:At(t)},startX:e.clientX,nameStart:Ft()})},Lt=(e,t)=>{let n=Ot[t],r=Ot[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),Mt.current={left:{id:n.id,start:At(n)},right:{id:r.id,start:At(r)},startX:e.clientX,nameStart:0})},Rt=e=>Je(t=>{let n={...t};return delete n[e],$a(yu,n),n});(0,V.useEffect)(()=>{let e=e=>{let t=Mt.current;if(!t)return;let n=e.clientX-t.startX;Je(e=>{if(!t.right){let r=Math.max(0,t.nameStart-Cu),i=Math.min(Math.min(Su,t.left.start+r),Math.max(xu,t.left.start-n));return e[t.left.id]===i?e:{...e,[t.left.id]:i}}let r=t.left.start+t.right.start,i=Math.min(Su,Math.max(xu,t.left.start+n)),a=Math.min(Math.min(Su,r-xu),Math.max(Math.max(xu,r-Su),i));return{...e,[t.left.id]:a,[t.right.id]:r-a}})},t=()=>{Mt.current&&(Mt.current=null,Je(e=>($a(yu,e),e)))};return window.addEventListener(`pointermove`,e),window.addEventListener(`pointerup`,t),window.addEventListener(`pointercancel`,t),()=>{window.removeEventListener(`pointermove`,e),window.removeEventListener(`pointerup`,t),window.removeEventListener(`pointercancel`,t)}},[]),(0,V.useEffect)(()=>{let e=()=>Je(()=>($a(yu,{}),{}));return window.addEventListener(bu,e),()=>window.removeEventListener(bu,e)},[]);let zt=(0,V.useMemo)(()=>({query:i?.query??``,matchCase:i?.matchCase??!1,regex:i?.regex??!1}),[i?.query,i?.matchCase,i?.regex]),Bt=i?.mode??`dim`,Vt=(0,V.useDeferredValue)(zt),Ht=(0,V.useRef)(null),H=(0,V.useMemo)(()=>{if(!e)return[];let t=e.git?new Map(Object.entries(e.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,n=e.repositories?new Set(e.repositories):null,r=[e.path,e.signature,e.ordered??!1,e.tags,e.git,e.repositories,a.sort===`size`||a.sort===`items`?e.folderSizes:null,a.sort===`size`||a.sort===`items`?e.counts:null,Et,Vt,Bt,Te,a.sort,a.sortDescending,L,O],i=r=>{let i=r.isDirectory?Vn(Te,r.fullPath):void 0,a=i?.name||r.name;return{entry:r,place:i,label:a,ranges:Et?Tn(a,Vt):null,tags:e.tags[r.name]??[],git:t?.get(r.name.toLowerCase())??null,repository:r.isDirectory&&(n?.has(r.name)??!1),cut:O.has(r.fullPath)}},o=Ht.current,s=o!==null&&r.length===o.shape.length&&r.every((e,t)=>e===o.shape[t]),c=o!==null&&s&&o.entries.length<=e.entries.length&&(o.entries.length===0||o.entries[0]===e.entries[0]&&o.entries[o.entries.length-1]===e.entries[o.entries.length-1]),l=e.ordered&&(a.sort===`modified`||a.sort===`created`),u=ju(a,e,L),d;if(c&&o!==null){let t=[];for(let n=o.entries.length;n<e.entries.length;n++){let r=i(e.entries[n]);Et&&Bt!==`dim`&&r.ranges===null||t.push(r)}d=l?t.length===0?o.rows:[...o.rows,...t]:t.length>4e3?Mu([...o.rows,...t],a,e,L):Nu(o.rows,t,u)}else{let t=e.entries.map(i).filter(e=>!Et||Bt===`dim`||e.ranges!==null);d=l?t:Mu(t,a,e,L)}return Ht.current={shape:r,entries:e.entries,rows:d},d},[e?.entries,e?.tags,e?.path,e?.signature,e?.ordered,e?.git,a.sort===`size`||a.sort===`items`?e?.folderSizes:null,a.sort===`size`||a.sort===`items`?e?.counts:null,Et,Vt,Bt,Te,a.sort,a.sortDescending,L,O]);Xe.current=H,(0,V.useEffect)(()=>{we!==0&&Ke(new Set(Xe.current.map(e=>e.entry.fullPath)))},[we]),(0,V.useEffect)(()=>{be!==0&&Ke(new Set(Xe.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[be]);let Ut=Math.max(40,a.iconSize+20),Wt=(xe!==void 0||Se!==void 0)&&!Et?Math.max(H.length,e?.total??0):H.length,Gt=Math.min(Math.max(0,Math.floor(Ne.top/Ut)-4),Wt),Kt=Math.min(Wt,Gt+Math.ceil(Ne.height/Ut)+10),qt=Math.min(Kt,H.length),Jt=(0,V.useMemo)(()=>H.slice(Math.min(Gt,H.length),qt),[H,Gt,qt]),Yt=Math.max(0,Kt-Math.max(Gt,H.length));(0,V.useEffect)(()=>{H.length===0||Wt<=H.length||(Gt>=H.length?Se?Se():xe?.():Kt>=H.length&&xe?.())},[xe,Se,H.length,Wt,Gt,Kt]),(0,V.useEffect)(()=>{let e=Ae.current;if(!e||a.mode!==`list`)return;e.scrollTop=0,Pe({top:0,height:e.clientHeight});let t=()=>Pe(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[a.mode]),(0,V.useEffect)(()=>{Pe(e=>({...e,top:0})),Ae.current&&(Ae.current.scrollTop=0)},[e?.path]),(0,V.useEffect)(()=>{if(i.currentPath){if(a.mode===`list`){let e=H.findIndex(e=>e.entry.fullPath===i.currentPath),t=Ae.current;if(e<0||!t)return;let n=e*Ut;(n<t.scrollTop||n+Ut>t.scrollTop+t.clientHeight)&&(t.scrollTop=Math.max(0,n-t.clientHeight/2))}else Ee.current?.scrollIntoView({block:`nearest`})}},[i.currentPath,a.mode,H,Ut]);let[Xt,Zt]=(0,V.useState)({section:0,line:0}),[Qt,$t]=(0,V.useState)({columns:0,header:44,gap:10,margin:22}),en=(0,V.useRef)(null),tn=a.mode===`grid`,nn=(0,V.useMemo)(()=>{if(!tn)return[];if(!fe)return Iu(H,Fu);let e=[];for(let t of H){let n=fe(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,rows:[t]}):r.rows.push(t)}return e},[H,tn,fe]);(0,V.useLayoutEffect)(()=>{let e=Re.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:Qt.margin;$t(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,rn]=(0,V.useState)(0);(0,V.useEffect)(()=>{let e=Re.current;if(!e||a.mode!==`grid`)return;let t=new ResizeObserver(()=>rn(e=>e+1));return t.observe(e),()=>t.disconnect()},[a.mode]);let an=(0,V.useMemo)(()=>{let e=a.gridSize,t=Math.max(1,Qt.columns),{header:n,gap:r,margin:i}=Qt,o=0;return{items:nn.map((a,s)=>{let c=Math.ceil(a.rows.length/t),l=c===0?0:c*e+(c-1)*r,u={section:a,start:o,height:n+l};return o=u.start+u.height+(s===nn.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:o}},[nn,Qt,a.gridSize]),on=(0,V.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=an;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(Xt.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.rows.length/t)),u=Math.min(Math.max(Xt.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.rows.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,rows:c.section.rows.slice(l,l+d),total:c.section.rows.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[an,Xt]),sn=(0,V.useRef)(null);(0,V.useLayoutEffect)(()=>{let e=Re.current,t=en.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=Yu(an,Math.max(0,r-e.clientHeight/2));Zt(e=>e.section===i.section&&e.line===i.line?e:i)},[an.columns,an.tile,an.header,an.gap,an.margin]),(0,V.useLayoutEffect)(()=>{let e=sn.current,t=Re.current,n=en.current;if(sn.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTop=Math.max(0,r+e.top-t.clientHeight/3)},[Xt]);let cn=(0,V.useRef)(0),ln=(0,V.useCallback)(e=>{cn.current===0&&(cn.current=requestAnimationFrame(()=>{cn.current=0;let t=en.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=on;if(r<a-2||r+i*1.5>a+o){let e=Yu(an,Math.max(0,r-i));Zt(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&xe?.()}))},[an,on,xe]);(0,V.useEffect)(()=>()=>{je.current!==0&&cancelAnimationFrame(je.current),cn.current!==0&&cancelAnimationFrame(cn.current)},[]);let dn=(0,V.useCallback)(e=>{for(let t=0;t<an.items.length;t++){let r=an.items[t].section.rows.findIndex(t=>n(t.entry.fullPath,e));if(r<0)continue;let i=Math.floor(r/an.columns),a=an.items[t].start+(i>0?an.header+i*(an.tile+an.gap):0);return sn.current={top:a},Zt({section:t,line:i}),!0}return!1},[an]);(0,V.useEffect)(()=>{let e=Oe.current;if(!e||e.length===0)return;let t=e.filter(e=>H.some(t=>n(t.entry.fullPath,e)));if(t.length===0)return;Oe.current=null;let r=t[0],i=H.findIndex(e=>n(e.entry.fullPath,r));Ke(new Set(t)),Ie.current=r,a.mode===`list`&&Ae.current&&i>=0?Ae.current.scrollTop=Math.max(0,i*Ut-Ae.current.clientHeight/2):dn(r)},[H,Ut,a.mode,dn]),(0,V.useEffect)(()=>{sn.current=null,Zt({section:0,line:0}),Re.current&&(Re.current.scrollTop=0)},[e?.path]),(0,V.useEffect)(()=>{Xt.section<nn.length||(sn.current=null,Zt({section:0,line:0}),Re.current&&(Re.current.scrollTop=0))},[nn.length,Xt.section]),(0,V.useEffect)(()=>{i.currentPath&&a.mode===`grid`&&dn(i.currentPath)},[i.currentPath,dn,a.mode]);let fn=(0,V.useMemo)(()=>o?H.filter(e=>!e.entry.isDirectory&&In(e.entry.name)):[],[H,o]),pn=fn.length,mn=(0,V.useMemo)(()=>fn.slice(0,gu),[fn]),hn=(0,V.useMemo)(()=>o?Iu(mn,Pu):[],[mn,o]),gn=(0,V.useMemo)(()=>hn.flatMap(e=>e.rows.map(e=>e.entry.fullPath)),[hn]),_n=gn.filter(e=>We.has(e)).length,bn=gn.length>0&&_n===gn.length,W=_n>0&&!bn,xn=(0,V.useMemo)(()=>H.map(e=>e.entry.fullPath),[H]),Cn=(0,V.useMemo)(()=>tn?nn.flatMap(e=>e.rows.map(e=>e.entry.fullPath)):xn,[xn,tn,nn]),En=H.length>0&&We.size>=H.length,Dn=We.size>0&&!En,On=()=>{ve||(En?Fn():Ke(new Set(xn)))},kn=(0,V.useCallback)((e,t)=>{ve||e.length===0||(Ke(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(Ie.current=e[0]??null))},[ve]),An=e?.path??``,jn=(0,V.useCallback)((e,t)=>{if(ve){Ie.current=t,Ke(new Set([t]));return}let n=e.ctrlKey||e.metaKey;Ke(r=>{if(e.shiftKey&&Ie.current!==null){let e=xn.indexOf(Ie.current),i=xn.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(xn[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),Ie.current=t,e}return Ie.current=t,new Set([t])})},[xn,ve]),Mn=(0,V.useCallback)((e,t)=>{R.current=!1,jn(e,t)},[jn]),Nn=(0,V.useCallback)((e,t)=>{R.current=!0,jn(e,t)},[jn]),Pn=(0,V.useCallback)(e=>{ve?(Ie.current=e,Ke(new Set([e]))):(Ie.current=e,Ke(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[ve]),Fn=(0,V.useCallback)(()=>{Ie.current=null,R.current=!1,Ke(new Set)},[]);(0,V.useEffect)(()=>{if(ye===0||!I||ct.current===ye||!e?.entries.some(e=>e.fullPath===I))return;ct.current=ye,Ie.current=I,Ke(new Set([I])),ot({path:I,value:v(I)});let t=H.findIndex(e=>e.entry.fullPath===I),n=Ae.current;if(!(t<0||!n)){if(a.mode===`list`){let e=t*Ut;n.scrollTop=Math.max(0,e-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(I)}"]`)?.scrollIntoView({block:`nearest`})})}},[Ae,e,I,ye,Ut,H,a.mode]),(0,V.useEffect)(()=>{if(!at)return;let e=H.findIndex(e=>e.entry.fullPath===at.path),t=Ae.current;if(!(e<0||!t)){if(a.mode===`list`){let n=e*Ut;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(at.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[Ae,at,Ut,H,a.mode]);let Ln=(0,V.useCallback)(()=>Qe(null),[]),Rn=(0,V.useCallback)((e,t)=>{e.isDirectory?f(e.fullPath,vn(t)):p?.(e.fullPath,vn(t))},[f,p]),zn=(0,V.useCallback)((e,t,n)=>{Ve({entry:e,x:t,y:n})},[]),Hn=(0,V.useRef)(null),Un=(0,V.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path;dl(e,We.has(n)?[...We]:[n])},[We]),Wn=(0,V.useCallback)(e=>{if(!ol(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);Hn.current=t?.dataset.directory===`true`?t.dataset.path??An:An,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[An]),Gn=(0,V.useCallback)(e=>{if(N)return;let{paths:t,move:n}=sl(e),r=Hn.current??An;Hn.current=null,t.length!==0&&k&&(e.preventDefault(),k(t,r,!e.ctrlKey&&n))},[An,k,N]),Kn=(0,V.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),N||!t&&!he)return;let n=Ye.current;t&&!n.has(t)&&Ke(new Set([t])),t&&(Ie.current=t);let r=t?n.has(t)?[...n]:[t]:[];Qe({x:e.clientX,y:e.clientY,paths:r,background:!t}),ht().then(gt,()=>gt(!1))},[he,An]),qn=(0,V.useCallback)(()=>w?.(),[w]),Jn=(e,t)=>{Ie.current=e,Ke(new Set([e])),t&&ot({path:e,value:v(e)}),qn()},Yn=et&&(0,G.jsx)(Go,{initialDirectory:An,initialName:et.name,onCancel:()=>tt(null),onCompress:async e=>{let t=await wt(et.paths,e);return!t.ok||!t.path?(De(t.error??L(`could_not_create_the_archive`)),!1):(Jn(t.path,!1),!0)}}),Xn=async(e,t=!1)=>{let n=e,r=t;if(e.some(Ml)){let t=[];for(let n of e)if(!Ml(n))t.push(n);else{if(Xe.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){De(L(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await ql(n))}catch(e){De(e instanceof Error?e.message:L(`the_file_could_not_be_copied`));return}}n=t,r=!1}await Dt(n,r)&&(gt(!0),E?.())},Zn=async e=>{if(!e)return;let t=await Nt(e);t.cancelled||(t.ok?(Oe.current=t.created,qn(),oe?.()):De(L(`nothing_on_the_clipboard_could_be_pasted_here`)))},Qn=async(e,t=!1)=>{if(!An)return;let n=e===null?await yt(An,t):await Ct(An,e);!n.ok||n.path===null?De(n.error??L(`could_not_create_the_item`)):(Ie.current=n.path,Ke(new Set([n.path])),ot({path:n.path,value:v(n.path)}),qn())},$n=e=>{Ke(new Set([e.fullPath])),Ie.current=e.fullPath,ot({path:e.fullPath,value:e.name})},er=(0,V.useCallback)(e=>ot(t=>t&&{...t,value:e}),[]),tr=(0,V.useCallback)(()=>ot(null),[]),nr=(0,V.useCallback)(async()=>{let e=st.current;if(ot(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=Xe.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name)return;let r=await B(e.path,t);r.ok?(Fn(),r.path&&T?.(e.path,r.path),qn(),window.setTimeout(()=>qn(),250)):De(r.error??L(`could_not_rename_the_entry`))},[Fn,T,qn,L]),rr=async(e,t=!1)=>{if((t||M)&&!await ir(e,t))return;let n=t,r=await Tt(e,n);if(!r.ok&&r.needsPermanent){if(!await ir(e,!0))return;n=!0,r=await Tt(e,!0)}if(!r.ok&&r.needsRunningConfirm){if(!await ar(e,n,r.running??[],!1))return;r=await Tt(e,n,!0)}if(!r.ok&&!r.needsRunningConfirm&&(r.running?.length??0)>0)await ar(e,n,r.running??[],!0);else if(r.ok)Fn(),qn();else{if(r.cancelled)return;De(r.error??L(n?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},ir=(0,V.useCallback)((e,t)=>new Promise(n=>it({paths:e,permanent:t,resolve:n})),[]),ar=(0,V.useCallback)((e,t,n,r)=>new Promise(i=>it({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),or=(0,V.useCallback)(e=>{it(t=>(t?.resolve(e),null))},[]),sr=(0,V.useCallback)(()=>R.current&&ze.current!==null,[]),cr=(0,V.useCallback)(()=>sr()?gn:Cn,[sr,gn,Cn]),lr=(0,V.useCallback)(e=>{let t=sr(),n=t?ze.current:a.mode===`grid`?Re.current:Ae.current;if(!n||!t&&a.mode===`list`&&(e===`left`||e===`right`))return;let r=cr();if(r.length===0)return;let i=Ie.current&&r.includes(Ie.current)?Ie.current:We.size===1?[...We][0]:null,o=[...n.querySelectorAll(`[data-path]`)],s=i?o.find(e=>e.dataset.path===i):void 0,c=i?r.indexOf(i):-1,l=e===`left`?-1:1,u;u=s?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:Ou(o,s.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):o[0]?.dataset.path??r[0],u&&(Ke(new Set([u])),Ie.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[cr,We,sr,a.mode]);(0,V.useEffect)(()=>{if(!S||Ze)return;let e=e=>{if(Sn(e.target))return;lt.current?.();let t=yn(e),n=[...We],r=n.length===1?H.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),lr(t.slice(5));else if(t===`home`||t===`end`){let n=cr();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];Ke(new Set([r])),Ie.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else U(x,`copy`,t)&&i(()=>{n.length>0&&Xn(n)}),!N&&U(x,`duplicate`,t)&&i(()=>{n.length!==0&&An&&nt(n,An,!1).then(e=>{e.ok&&(e.created.length>0&&Ke(new Set(e.created)),qn())})}),U(x,`cut`,t)&&i(()=>{n.length>0&&Xn(n,!0)}),!N&&U(x,`paste`,t)&&i(()=>void Zn(An)),!N&&U(x,`delete`,t)&&i(()=>{n.length>0&&rr(n)}),!N&&U(x,`deletePermanently`,t)&&i(()=>{n.length>0&&rr(n,!0)}),U(x,`selectAll`,t)&&i(()=>{let e=Le.current&&o&&mn.length>0?mn.map(e=>e.entry.fullPath):xn;Ke(new Set(e)),Ce?.(),Ie.current=e[0]??null}),U(x,`invertSelection`,t)&&i(()=>{Ke(new Set(xn.filter(e=>!We.has(e)))),Ie.current=xn[0]??null}),!N&&U(x,`rename`,t)&&r&&i(()=>void $n(r)),U(x,`open`,t)&&r&&i(()=>{r.isDirectory?f(r.fullPath):p?.(r.fullPath)}),!N&&U(x,`newFolder`,t)&&i(()=>void Qn(null)),!N&&U(x,`terminal`,t)&&i(()=>void vt(An)),!N&&U(x,`properties`,t)&&i(()=>void dt(n.length>0?n:An?[An]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[xn,Xn,Qn,An,S,Ze,f,p,cr,Zn,N,rr,$n,H,We,x,lr]);let K=rt?.running?(0,G.jsx)(is,{confirmLabel:rt.permanent?L(`delete`):L(`move`),message:rt.blocked?L(`programs_are_using_target_close_them_and_try_again`,{programs:Zu(rt.programs),target:rt.paths.length===1?L(`this_item`):L(`count_items`,{count:rt.paths.length})}):L(`programs_are_using_target_continue`,{programs:Zu(rt.programs),target:rt.paths.length===1?L(`this_item`):L(`count_items`,{count:rt.paths.length})}),onCancel:()=>or(!1),onConfirm:rt.blocked?void 0:()=>or(!0),programs:rt.programs??[]}):rt?(0,G.jsx)(Ge,{confirmLabel:rt.permanent?L(`delete`):L(`move`),danger:rt.permanent,message:rt.permanent?L(`permanently_delete_target_this_cannot_be_undone`,{target:rt.paths.length===1?L(`this_item`):L(`count_items`,{count:rt.paths.length})}):L(`move_target_to_the_recycle_bin`,{target:rt.paths.length===1?L(`this_item`):L(`count_items`,{count:rt.paths.length})}),onCancel:()=>or(!1),onConfirm:()=>or(!0),open:!0,title:rt.permanent?L(`delete_permanently`):L(`move_to_the_recycle_bin`)}):null,q=(0,V.useMemo)(()=>{if(!e||We.size===0)return null;let t=xn.find(e=>We.has(e));return t?H.find(e=>e.entry.fullPath===t)?.entry??null:null},[xn,e,H,We]),ur=(0,V.useMemo)(()=>{if(!e)return null;let t=e.entries.reduce((t,n)=>t+(n.isDirectory?e.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=e.entries.length;return{name:v(e.path)||e.path,path:e.path,isDirectory:!0,size:t,modified:0,fields:[{label:L(`type`),value:L(`folder`)},{label:L(`location`),value:e.parent??`—`},{label:L(`path`),value:e.path},{label:L(`size`),value:h(t)},{label:L(`items`),value:b(L,n,`k_1_item`,`count_items`)},{label:L(`modified`),value:`—`},{label:L(`created`),value:`—`},{label:L(`attributes`),value:`—`}]}},[e,L]),dr=(0,V.useMemo)(()=>{if(!q||!e)return null;let t=q.isDirectory?e.folderSizes[q.name]:void 0,n=e.tags[q.name]??[],r=q.name.lastIndexOf(`.`),i=r>0&&r<q.name.length-1?q.name.slice(r+1).toUpperCase():`—`;return{name:q.name,path:q.fullPath,isDirectory:q.isDirectory,size:q.size,modified:q.modified,created:q.created,fields:[{label:L(`type`),value:Pa(q.name,q.isDirectory,q.linkTarget,L)},...q.isDirectory&&e.repositories?.includes(q.name)?[{label:L(`git`),value:L(`git_repository`)}]:[],...q.isEncrypted?[{label:L(`encryption`),value:L(`password_required`)}]:[],{label:L(`extension`),value:q.isDirectory?`—`:i},{label:L(`location`),value:e.path},{label:L(`full_path`),value:q.fullPath},{label:L(`size`),value:q.isDirectory?t===void 0?`—`:h(t):h(q.size)},...q.isDirectory?[{label:L(`items`),value:`${e.counts[q.name]??`—`}`}]:[],{label:L(`modified`),value:d(q.modified),time:q.modified},{label:L(`created`),value:d(q.created),time:q.created},{label:L(`link_status`),value:q.linkTarget==null?q.linkCount>1?L(`hard_link`):`—`:q.linkValid?`ok`:L(`broken`)},...q.linkTarget?[{label:L(`target`),value:q.linkTarget}]:[],...q.linkCount>1?[{label:L(`links`),value:String(q.linkCount)}]:[],{label:L(`attributes`),value:[q.isHidden?L(`hidden`):``,q.isSystem?L(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:L(`tags`),value:n.join(`, `)}]:[]]}},[e,q,L]),fr=Ze?.paths.length===1?Ze.paths[0]:null,J=fr?H.find(e=>e.entry.fullPath===fr)?.entry:void 0,pr=J?{path:J.fullPath,isDirectory:J.isDirectory}:null,mr=(0,V.useMemo)(()=>{let e=new Map(H.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return(Ze?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[Ze,H]),hr=dr??ur,gr=(0,V.useRef)(ue);gr.current=ue,(0,V.useEffect)(()=>{gr.current?.(hr)},[ue,hr]);let _r=le&&hr&&(0,G.jsx)(Es,{info:hr,onWidth:pt,selectionNote:We.size>1?b(L,We.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:se,videoAutoplay:ce,width:ut});return r&&!e?(0,G.jsx)(ff,{children:(0,G.jsx)(mf,{children:r})}):!e&&!t?(0,G.jsx)(ff,{children:(0,G.jsx)(pf,{children:L(`nothing_selected`)})}):a.mode===`grid`?(0,G.jsxs)(_d,{onPointerDown:de,children:[(0,G.jsxs)(vd,{children:[(0,G.jsxs)(Ed,{ref:Re,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Fn()},onContextMenu:e=>Kn(e),onDragOver:Wn,onDragStart:Un,onDrop:Gn,onScroll:e=>{let t=e.currentTarget;pe?.(t),ln(t)},children:[_&&H.length>0&&(0,G.jsxs)(md,{children:[(0,G.jsx)(fd,{$checked:!ve&&En,$partial:!ve&&Dn,"aria-label":L(En?`select_none`:`select_all`),disabled:ve,onClick:e=>{e.stopPropagation(),On()},title:L(En?`select_none`:`select_all`),type:`button`,children:En?(0,G.jsx)(Di,{size:10}):Dn?(0,G.jsx)(pd,{}):null}),(0,G.jsx)(`span`,{children:L(En?`select_none`:`select_all`)})]}),t&&!e?(0,G.jsx)(Md,{$size:a.gridSize,children:(0,G.jsx)(nd,{size:a.gridSize})}):(0,G.jsxs)(`div`,{ref:en,children:[(0,G.jsx)(Dd,{"aria-hidden":`true`,style:{height:on.top}}),(0,G.jsx)(id,{counts:e?.counts,currentPath:Et?i.currentPath:null,groups:on.parts,gridSize:a.gridSize,innerRef:Ee,onContextMenu:Kn,onOpen:f,onOpenFile:p,onRenameCancel:tr,onRenameChange:er,onRenameCommit:nr,onSelect:Mn,onToggle:Pn,onTogglePaths:ve?void 0:kn,openOnSingleClick:y,renaming:at,searching:Et,selected:We,showCheckboxes:_,showTarget:kt}),(0,G.jsx)(Dd,{"aria-hidden":`true`,style:{height:Math.max(0,on.total-on.top-on.height)}})]}),!t&&e&&H.length===0&&(0,G.jsx)(df,{children:(0,G.jsx)(pf,{children:r??(Et&&i.mode===`hide`?L(`no_entries_match_the_search`):L(`this_folder_is_empty`))})}),me]}),Ze&&(0,G.jsx)(ko,{canPaste:mt,directory:An,platform:A,allowCompression:!0,menu:Ze,onAddToTray:ee,onAddFavorite:te,onRemoveFavorite:ne,favoritePaths:re,onExtractArchive:ie,onOpenAsArchive:ae,onAddToStartMenu:j,onArchiveCreated:Jn,gitEntries:e?.git?.entries,onGitChanged:qn,onClose:Ln,onCompressTo:(e,t)=>tt({paths:e,name:t}),onCopy:Xn,onCreateFile:e=>void Qn(e),onCreateFolder:e=>void Qn(null,e),onDelete:rr,onOpen:f,onOpenFile:p,onPaste:Zn,onRefresh:qn,onRename:e=>{let t=H.find(t=>t.entry.fullPath===e)?.entry;t&&$n(t)},shortcuts:x,target:pr,targets:mr}),Yn,K]}),_r]}):(0,G.jsxs)(_d,{onPointerDown:de,children:[(0,G.jsxs)(vd,{children:[(0,G.jsxs)(yd,{onScroll:e=>{Ae.current&&Ae.current.scrollLeft!==e.currentTarget.scrollLeft&&(Ae.current.scrollLeft=e.currentTarget.scrollLeft)},ref:ke,style:{gridTemplateColumns:jt},children:[(0,G.jsxs)(ld,{ref:Pt,children:[_&&(0,G.jsx)(fd,{$checked:!ve&&En,$partial:!ve&&Dn,"aria-label":L(En?`select_none`:`select_all`),disabled:ve,onClick:e=>{e.stopPropagation(),On()},title:L(En?`select_none`:`select_all`),type:`button`,children:En?(0,G.jsx)(Di,{size:10}):Dn?(0,G.jsx)(pd,{}):null}),(0,G.jsxs)(bd,{onClick:()=>l(`name`),type:`button`,children:[L(`name`),Du(a,`name`)]}),(0,G.jsx)(dd,{"aria-label":L(`resize_column`),onDoubleClick:()=>Ot[0]&&Rt(Ot[0].id),onPointerDown:It,role:`separator`})]}),Ot.map((e,t)=>(0,G.jsxs)(ud,{children:[(0,G.jsxs)(bd,{onClick:()=>l(e.id),type:`button`,children:[L(e.label),Du(a,e.id)]}),t<Ot.length-1&&(0,G.jsx)(dd,{"aria-label":L(`resize_column`),onDoubleClick:()=>Rt(e.id),onPointerDown:e=>Lt(e,t),role:`separator`})]},e.id))]}),(0,G.jsxs)(xd,{onClick:e=>{e.target===e.currentTarget&&Fn()},onContextMenu:e=>Kn(e),onDragOver:Wn,onDragStart:Un,onDrop:Gn,onScroll:e=>{let t=e.currentTarget;ke.current&&ke.current.scrollLeft!==t.scrollLeft&&(ke.current.scrollLeft=t.scrollLeft),Me.current=t,je.current===0&&(je.current=requestAnimationFrame(()=>{je.current=0;let e=Me.current;e&&Pe(t=>t.top===e.scrollTop&&t.height===e.clientHeight?t:{top:e.scrollTop,height:e.clientHeight})}))},ref:Ae,children:[t&&!e?(0,G.jsx)(ed,{template:jt,columns:Ot.length}):(0,G.jsxs)(G.Fragment,{children:[Gt>0&&(0,G.jsx)(`div`,{style:{height:Gt*Ut}}),Jt.map(t=>{let n=t.entry.fullPath;return(0,G.jsx)(od,{current:Et&&n===i.currentPath,dim:Et&&t.ranges===null,height:Ut,iconSize:a.iconSize,innerRef:Ee,folderSizes:e.folderSizes,counts:e.counts,tagColors:e.tagColors,onContextMenu:Kn,onOpen:Rn,onRenameCancel:tr,onRenameChange:er,onRenameCommit:nr,onSelect:Mn,onTagEdit:zn,onToggle:Pn,openOnSingleClick:y,renaming:at?.path===n?{value:at.value}:null,row:t,selected:We.has(n),showCheckboxes:_,showTarget:kt,template:jt,visible:Ot},n)}),Yt>0&&Array.from({length:Yt},(e,t)=>(0,G.jsx)(td,{height:Ut},`pending-${t}`)),Kt<Wt&&(0,G.jsx)(`div`,{style:{height:(Wt-Kt)*Ut}})]}),!t&&e&&H.length===0&&(0,G.jsx)(ff,{children:(0,G.jsx)(pf,{children:r??(Et&&i.mode===`hide`?L(`no_entries_match_the_search`):L(`this_folder_is_empty`))})})]}),o&&fn.length>0&&(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(Sd,{onDoubleClick:St,onPointerDown:z,onPointerMove:bt,onPointerUp:xt,title:L(`drag_to_resize_double_click_to_reset`)}),(0,G.jsxs)(Cd,{onPointerEnter:()=>{Le.current=!0},onPointerLeave:()=>{Le.current=!1},style:{height:He},children:[(0,G.jsxs)(wd,{children:[_&&!ve&&gn.length>0&&(0,G.jsx)(fd,{$checked:bn,$partial:W,"aria-label":L(bn?`select_none`:`select_all`),disabled:ve,onClick:e=>{e.stopPropagation(),kn(gn,!bn)},title:L(bn?`select_none`:`select_all`),type:`button`,children:bn?(0,G.jsx)(Di,{size:10}):W?(0,G.jsx)(pd,{}):null}),L(`preview`),(0,G.jsx)(Td,{children:pn>gu?`${mn.length} / ${pn}`:pn})]}),(0,G.jsx)(Ed,{ref:ze,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Fn()},onContextMenu:e=>Kn(e),children:(0,G.jsx)(id,{counts:e?.counts,currentPath:Et?i.currentPath:null,groups:hn,gridSize:a.gridSize,onContextMenu:Kn,onOpen:f,onOpenFile:p,onSelect:Nn,onToggle:Pn,onTogglePaths:ve?void 0:kn,openOnSingleClick:y,searching:Et,selected:We,showCheckboxes:_,showTarget:kt})})]})]}),Be&&e&&(0,G.jsx)(qc,{allTags:e.allTags,colors:e.tagColors,onChange:(e,t)=>u?.(Be.entry.name,e,t),onClose:()=>Ve(null),tags:e.tags[Be.entry.name]??[],x:Be.x,y:Be.y}),Ze&&(0,G.jsx)(ko,{canPaste:mt,directory:An,platform:A,allowCompression:!0,menu:Ze,onAddToTray:ee,onAddFavorite:te,onRemoveFavorite:ne,favoritePaths:re,onExtractArchive:ie,onOpenAsArchive:ae,onAddToStartMenu:j,onArchiveCreated:Jn,gitEntries:e?.git?.entries,onGitChanged:qn,onClose:Ln,onCompressTo:(e,t)=>tt({paths:e,name:t}),onCopy:Xn,onCreateFile:e=>void Qn(e),onCreateFolder:e=>void Qn(null,e),onDelete:rr,onOpen:f,onOpenExternally:g,onOpenFile:p,onSelectEntry:m,onPaste:Zn,onRefresh:qn,onRename:e=>{let t=H.find(t=>t.entry.fullPath===e)?.entry;t&&$n(t)},shortcuts:x,target:pr,targets:mr}),Yn,K]}),_r]})}function Du(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function Ou(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}var ku=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function Au(e,t,n,r){switch(t.sort){case`type`:return Pa(e.name,e.isDirectory,e.linkTarget,r);case`size`:return e.isDirectory?n.folderSizes[e.name]??0:e.size;case`modified`:return e.modified;case`created`:return e.created;case`items`:return e.isDirectory?n.counts[e.name]??-1:-1;case`linkCount`:return e.linkCount>1?e.linkCount:0;case`linkStatus`:return e.linkTarget==null?e.linkCount>1?2:3:+!e.linkValid;case`tags`:return(n.tags[e.name]??[]).join(`, `);default:return e.name}}function ju(e,t,n){return(r,i)=>{if(r.entry.isDirectory!==i.entry.isDirectory)return r.entry.isDirectory?-1:1;let a=Au(r.entry,e,t,n),o=Au(i.entry,e,t,n),s=typeof a==`number`&&typeof o==`number`?a-o:ku.compare(String(a),String(o));return e.sortDescending?-s:s}}function Mu(e,t,n,r){let i=new Map(e.map(e=>[e,Au(e.entry,t,n,r)]));return[...e].sort((e,n)=>{if(e.entry.isDirectory!==n.entry.isDirectory)return e.entry.isDirectory?-1:1;let r=i.get(e),a=i.get(n),o=typeof r==`number`&&typeof a==`number`?r-a:ku.compare(String(r),String(a));return t.sortDescending?-o:o})}function Nu(e,t,n){if(t.length===0)return e;let r=[...t].sort(n),i=[...e];for(let e of r){let t=0,r=i.length;for(;t<r;){let a=t+r>>>1;n(i[a],e)<=0?t=a+1:r=a}i.splice(t,0,e)}return i}var Pu=Nn.map(({kind:e,label:t})=>({id:e,label:t,match:t=>!t.entry.isDirectory&&Fn(t.entry.name)===e})),Fu=[{id:`folders`,label:`folders`,match:e=>e.entry.isDirectory},...Pu.filter(e=>e.id===`image`||e.id===`video`),{id:`files`,label:`other_files`,match:()=>!0}];function Iu(e,t){let n=t.map(e=>({id:e.id,label:e.label,rows:[]}));for(let r of e){let e=t.findIndex(e=>e.match(r));e>=0&&n[e].rows.push(r)}return n.filter(e=>e.rows.length>0)}function Lu(e){return Math.max(24,Math.min(e-56,160))}function Ru(e,t,n,r,i){switch(e){case`type`:return Pa(t.name,t.isDirectory,t.linkTarget,i);case`size`:return Qu(t,n);case`modified`:return d(t.modified);case`created`:return d(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function zu(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function Bu(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(zu(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function Vu(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function Hu(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function Uu(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(zu(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${Hu(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${Hu(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function Wu(e,t){return`${e(`git_changes_inside`)}\n${Uu(e,t)}`}function Gu({name:e,ranges:t}){if(!t||t.length===0)return(0,G.jsx)(G.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,G.jsx)(uf,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,G.jsx)(G.Fragment,{children:n})}var Ku=new WeakMap,qu=new Map;function Ju(e){let t=qu.get(e);return t||(t=new IntersectionObserver(e=>{for(let n of e){if(!n.isIntersecting)continue;let e=Ku.get(n.target);Ku.delete(n.target),t?.unobserve(n.target),e?.()}},{rootMargin:e}),qu.set(e,t)),t}function Yu(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.rows.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function Xu(e,t,n){let r=Ju(n);return Ku.set(e,t),r.observe(e),()=>{Ku.delete(e),r.unobserve(e)}}function Zu(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function Qu(e,t){if(!e.isDirectory)return h(e.size);let n=t[e.name];return n===void 0?`—`:h(n)}function $u({entry:e,size:t=18}){let n=D(),r=(0,V.useRef)(null),[i,a]=(0,V.useState)(!1);(0,V.useEffect)(()=>{if(i)return;let e=r.current;if(e){if(!(`IntersectionObserver`in window))a(!0);else return Xu(e,()=>a(!0),`250px`)}},[i]);let o=ze(i?e.fullPath:null,e.isDirectory,t>32),s=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,c=Le(s);return(0,G.jsxs)(sd,{$size:t,ref:r,children:[e.iconSource?.startsWith(`icon:`)?(0,G.jsx)(Ma,{name:e.iconSource.slice(5),size:t}):c?(0,G.jsx)(`img`,{alt:``,height:t,src:c,width:t}):o?(0,G.jsx)(`img`,{alt:``,height:t,src:o,width:t}):e.isDirectory?(0,G.jsx)(si,{size:t}):(0,G.jsx)(Ma,{name:ja(e.name),size:t}),e.isEncrypted&&(0,G.jsx)(cd,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,G.jsx)(xa,{size:Math.max(8,Math.round(t*.52))})})]})}function ed({template:e,columns:t}){return(0,G.jsx)(G.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,G.jsxs)(Nd,{style:{gridTemplateColumns:e},children:[(0,G.jsxs)(Ld,{children:[(0,G.jsx)(Fd,{style:{flexShrink:0,height:18,width:18}}),(0,G.jsx)(Fd,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,G.jsx)(Fd,{style:{width:t%2==0?44:92}},t))]},r))})}function td({height:e}){return(0,G.jsxs)(Pd,{style:{height:e},children:[(0,G.jsx)(Fd,{style:{flexShrink:0,height:18,width:18}}),(0,G.jsx)(Fd,{style:{width:`34%`}})]})}function nd({size:e}){return(0,G.jsx)(G.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,G.jsxs)(rf,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,G.jsx)(af,{children:(0,G.jsx)(Fd,{style:{height:e,width:e}})}),(0,G.jsx)(sf,{children:(0,G.jsx)(Fd,{style:{height:9,width:`${t}%`}})})]},n))})}var rd=(0,V.memo)(function({row:e,current:t,dim:n,iconSize:r,itemCount:i,showTarget:a,innerRef:o,selected:s,showCheckboxes:c,openOnSingleClick:l,renaming:u,onRenameChange:d,onRenameCommit:f,onRenameCancel:p,onSelect:m,onToggle:g,onContextMenu:_,onOpen:v,onOpenFile:y}){let b=D(),x=Bn(),S=!e.entry.isDirectory&&In(e.entry.name),C=(0,V.useRef)(null),[w,T]=(0,V.useState)(!1);(0,V.useEffect)(()=>{if(!S||w)return;let e=C.current;if(e){if(!(`IntersectionObserver`in window))T(!0);else return Xu(e,()=>T(!0),`400px`)}},[S,w]);let E=ye(S&&w?e.entry.fullPath:null,192,e.entry.modified),[O,k]=(0,V.useState)(!1),ee=S&&E!==null&&!O,A=e.entry.fullPath,te=t=>{e.entry.isDirectory?v(A,vn(t)):y?.(A,vn(t))};return(0,G.jsxs)(rf,{$current:t,$dim:n,$image:ee,$selected:s,onClick:e=>{m(e,A),l&&te(e)},onContextMenu:e=>_(e,A),onDoubleClick:e=>{l||te(e)},ref:e=>{C.current=e,t&&o&&(o.current=e)},title:e.entry.name,"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":A,draggable:!u,children:[c&&(0,G.jsx)(gd,{$checked:s,onClick:e=>{e.stopPropagation(),g(A)},onDoubleClick:e=>e.stopPropagation(),title:b(s?`deselect`:`select`),type:`button`,children:s&&(0,G.jsx)(Di,{size:10})}),(0,G.jsxs)(af,{children:[ee?(0,G.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>k(!0),src:E}):(0,G.jsx)(of,{children:e.place&&x.useIcons?(0,G.jsx)(ic,{place:e.place,size:r}):(0,G.jsx)($u,{entry:e.entry,size:r})}),e.git&&(0,G.jsx)(Gd,{code:e.git,mark:!0,title:e.entry.isDirectory?Wu(b,e.git):Uu(b,e.git)}),e.repository&&(0,G.jsx)(Vd,{title:b(`git_repository`),children:(0,G.jsx)(xi,{size:9})})]}),(0,G.jsxs)(sf,{children:[u?(0,G.jsx)(ad,{onCancel:()=>p?.(),onChange:e=>d?.(e),onCommit:()=>f?.(),value:u.value}):(0,G.jsx)(cf,{$broken:e.entry.linkValid===!1,children:(0,G.jsx)(Gu,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,G.jsxs)(zd,{title:b(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,G.jsx)(xa,{size:9}),b(`encrypted`)]}),e.cut&&(0,G.jsxs)(Yd,{title:b(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,G.jsx)(ma,{size:9}),b(`cut`)]}),(0,G.jsx)(lf,{children:e.entry.isDirectory?i===void 0?Pa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,b):b(`type_count_items`,{type:Pa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,b),count:i}):b(`type_size`,{type:Pa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,b),size:h(e.entry.size)})}),a&&e.entry.linkTarget&&(0,G.jsxs)(Zd,{$block:!0,$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,G.jsx)(Oa,{size:9}),(0,G.jsx)(`span`,{children:e.entry.linkTarget})]})]})]})});function id({groups:e,gridSize:t,counts:n,showTarget:r,searching:i,currentPath:a,innerRef:o,selected:s,showCheckboxes:c,openOnSingleClick:l,renaming:u,onSelect:d,onToggle:f,onTogglePaths:p,onContextMenu:m,onOpen:h,onOpenFile:g,onRenameChange:_,onRenameCommit:v,onRenameCancel:y}){let b=D();return(0,G.jsx)(G.Fragment,{children:e.map(e=>{let x=e.rows.map(e=>e.entry.fullPath),S=x.filter(e=>s.has(e)).length,C=x.length>0&&S===x.length,w=S>0&&!C,T=e.total!==void 0&&e.rows.length<e.total;return(0,G.jsxs)(Od,{children:[e.headerShown!==!1&&(0,G.jsxs)(kd,{children:[c&&p&&!T&&x.length>0&&(0,G.jsx)(fd,{$checked:C,$partial:w,"aria-label":b(C?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),p(x,!C)},title:b(C?`select_none`:`select_all`),type:`button`,children:C?(0,G.jsx)(Di,{size:10}):w?(0,G.jsx)(pd,{}):null}),b(e.label),(0,G.jsx)(Ad,{children:e.total??e.rows.length}),(0,G.jsx)(jd,{})]}),(0,G.jsx)(Md,{$size:t,children:e.rows.map(e=>(0,G.jsx)(rd,{current:i&&e.entry.fullPath===a,dim:i&&e.ranges===null,iconSize:Lu(t),innerRef:o,itemCount:n?.[e.entry.name],onContextMenu:m,onOpen:h,onOpenFile:g,onSelect:d,onToggle:f,openOnSingleClick:l,onRenameCancel:y,onRenameChange:_,onRenameCommit:v,renaming:u?.path===e.entry.fullPath?u:null,row:e,selected:s.has(e.entry.fullPath),showCheckboxes:c,showTarget:r},e.entry.fullPath))})]},e.id)})})}function ad({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,V.useRef)(null);return(0,V.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,G.jsx)(Xd,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var od=(0,V.memo)(function({row:e,current:t,dim:n,selected:r,showCheckboxes:i,showTarget:a,openOnSingleClick:o,iconSize:s,height:c,template:l,visible:u,folderSizes:d,counts:f,tagColors:p,innerRef:m,renaming:h,onSelect:g,onToggle:_,onContextMenu:v,onOpen:y,onTagEdit:b,onRenameChange:x,onRenameCommit:S,onRenameCancel:C}){let w=D(),T=Bn(),E=e.entry.fullPath;return(0,G.jsxs)(Id,{$current:t,$dim:n,$height:c,$hidden:e.entry.isHidden,$selected:r,onClick:t=>{g(t,E),o&&y(e.entry,t)},onContextMenu:e=>v(e,E),onDoubleClick:t=>{o||y(e.entry,t)},ref:t?m:void 0,style:{gridTemplateColumns:l},"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":E,draggable:!h,children:[(0,G.jsxs)(Ld,{children:[i&&(0,G.jsx)(hd,{$checked:r,onClick:e=>{e.stopPropagation(),_(E)},onDoubleClick:e=>e.stopPropagation(),title:w(r?`deselect`:`select`),type:`button`,children:r&&(0,G.jsx)(Di,{size:10})}),e.place&&T.useIcons?(0,G.jsx)(sd,{children:(0,G.jsx)(ic,{place:e.place,size:s})}):(0,G.jsx)($u,{entry:e.entry,size:s}),h?(0,G.jsx)(ad,{onCancel:C,onChange:x,onCommit:S,value:h.value}):(0,G.jsx)(Rd,{$broken:e.entry.linkValid===!1,title:e.entry.name,children:(0,G.jsx)(Gu,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,G.jsxs)(zd,{title:w(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,G.jsx)(xa,{size:9}),w(`encrypted`)]}),e.git&&(0,G.jsx)(Gd,{code:e.git,title:e.entry.isDirectory?Wu(w,e.git):Uu(w,e.git)}),e.repository&&(0,G.jsxs)(Bd,{title:w(`git_repository`),children:[(0,G.jsx)(xi,{size:9}),w(`git`)]}),e.cut&&(0,G.jsxs)(Yd,{title:w(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,G.jsx)(ma,{size:9}),w(`cut`)]}),a&&e.entry.linkTarget&&(0,G.jsxs)(Zd,{$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,G.jsx)(Oa,{size:9}),(0,G.jsx)(`span`,{children:e.entry.linkTarget})]})]}),u.map(t=>(0,G.jsx)(Qd,{children:t.id===`tags`?(0,G.jsx)($d,{onClick:t=>{t.stopPropagation(),b(e.entry,t.clientX,t.clientY)},title:w(`edit_tags`),type:`button`,children:e.tags.length>0?e.tags.map(e=>{let t=p?.[e]??`#64748b`;return(0,G.jsx)(ef,{$color:t,$ink:Kc(t),children:e},e)}):(0,G.jsx)(tf,{children:`+`})}):t.id===`linkStatus`&&e.entry.linkValid===!1?(0,G.jsx)(nf,{children:w(`broken`)}):t.id===`modified`?(0,G.jsx)(Va,{value:e.entry.modified}):t.id===`created`?(0,G.jsx)(Va,{value:e.entry.created}):Ru(t.id,e.entry,d,f,w)},t.id))]})}),sd=C.span`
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
`,cd=C.span`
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
`,ld=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,ud=C.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,dd=C.span`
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
`,fd=C.button`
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
`,pd=C.span`
    width: 7px;
    height: 2px;
    border-radius: 1px;
    background: #fff;
`,md=C.div`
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
`,hd=C.button`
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
`,gd=C(hd)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,_d=C.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,vd=C.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,yd=C.div`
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
`,bd=C.button`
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
`,xd=C.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,Sd=C.div`
    height: 6px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.35);
    }
`,Cd=C.div`
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    min-height: 0;
    background: rgba(var(--bg-rgb), 0.42);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,wd=C.div`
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
`,Td=C.span`
    font-family: var(--font-mono);
    font-size: 9px;
`,Ed=C.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    /* The window is placed by the grid itself; the browser must not move it a second time. */
    overflow-anchor: none;
    padding: 12px 14px 24px;
`,Dd=C.div`
    flex: none;
`,Od=C.section`
    & + & {
        margin-top: 22px;
    }
`,kd=C.h3`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-muted);
`,Ad=C.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,jd=C.span`
    flex: 1;
    height: 1px;
    background: linear-gradient(to right, var(--border-color), transparent);
`,Md=C.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(${({$size:e})=>e+42}px, 1fr));
    grid-auto-rows: ${({$size:e})=>e}px;
    gap: 10px;
    align-content: start;
`,Nd=C.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,Pd=C.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,Fd=C.span`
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
`,Id=C.div`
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
`,Ld=C.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,Rd=C.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`,zd=C.span`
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
`,Bd=C.span`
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
`,Vd=C.span`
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
`;function Hd(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function Ud(e){return`color-mix(in srgb, ${Hd(e)} 62%, var(--text-primary))`}function Wd(e,t){return`color-mix(in srgb, ${Hd(e)} ${t}%, transparent)`}function Gd({code:e,title:t,mark:n=!1}){let r=n?Jd:qd;return(0,G.jsx)(Kd,{$mark:n,title:t,children:Bu(e).map(t=>(0,G.jsx)(r,{$tone:Vu(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var Kd=C.span`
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
`,qd=C.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Wd(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>Wd(e,12)};
    color: ${({$tone:e})=>Ud(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,Jd=C.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Wd(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>Wd(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>Ud(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,Yd=C.span`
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
`,Xd=C.input`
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
`,Zd=C.span`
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
`,Qd=C.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,$d=C.button`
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
`,ef=C.span`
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
`,tf=C.span`
    color: var(--text-muted);
    font-size: 11px;
`,nf=C.span`
    color: #fca5a5;
`,rf=C.div`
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
`,af=C.div`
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
`,of=C.span`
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
`,sf=C.div`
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
`,cf=C.span`
    width: 100%;
    overflow: hidden;
    color: ${({$broken:e})=>e?`#f87171`:`var(--text-secondary)`};
    text-align: left;
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`,lf=C.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,uf=C.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,df=C.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,ff=C.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,pf=C.p`
    font-size: 13px;
    color: var(--text-muted);
`,mf=C.p`
    max-width: 620px;
    font-family: var(--font-mono);
    font-size: 12px;
    color: #fca5a5;
    text-align: center;
    word-break: break-word;
`,hf=50,gf=160;function _f({git:e}){let t=D(),n=(0,V.useRef)(null),r=(0,V.useRef)(null),i=(0,V.useRef)(0),a=(0,V.useRef)(!1),[o,s]=(0,V.useState)(!1),[c,l]=(0,V.useState)(null),[u,d]=(0,V.useState)([]),[f,p]=(0,V.useState)(!1),[m,h]=(0,V.useState)(!1),[g,_]=(0,V.useState)(null),v=vf(e),y=e.detached?t(`git_detached`):e.branch||t(`git`),x=(0,V.useCallback)(async(e,n,r)=>{if(!r&&a.current)return;a.current=!0;let o=++i.current;h(!0),_(null);try{let t=await io(e,n,hf);if(o!==i.current)return;d(e=>r?t.commits:[...e,...t.commits]),p(t.hasMore)}catch(e){o===i.current&&_(e instanceof Error?e.message:t(`git_log_failed`))}finally{o===i.current&&(a.current=!1,h(!1))}},[t]),S=()=>{let t=n.current?.getBoundingClientRect();t&&(l({right:window.innerWidth-t.right,bottom:window.innerHeight-t.top+8}),s(!0),d([]),p(!1),a.current=!1,x(e.root,0,!0))},C=(0,V.useCallback)(()=>s(!1),[]),w=(0,V.useCallback)(()=>{f&&!a.current&&x(e.root,u.length,!1)},[u.length,e.root,f,x]);(0,V.useEffect)(()=>{if(!o)return;let e=e=>{let t=e.target;t instanceof Element&&(t.closest(`[data-git-panel]`)||t.closest(`[data-git-chip]`))||C()},t=e=>{e.key===`Escape`&&C()},n=()=>C();return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`resize`,n),window.addEventListener(`blur`,n),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`resize`,n),window.removeEventListener(`blur`,n)}},[o,C]),(0,V.useEffect)(()=>{s(!1)},[e.root]),(0,V.useEffect)(()=>{let e=r.current;o&&e&&f&&!m&&e.scrollHeight<=e.clientHeight+4&&w()},[o,u.length,f,m,w]);let T=v===`pending`?[e.ahead>0?t(`git_ahead`,{count:e.ahead}):``,e.behind>0?t(`git_behind`,{count:e.behind}):``].filter(Boolean).join(` · `):t(v===`synced`?`git_synced`:`git_no_upstream`);return(0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)(Tf,{$open:o,$state:v,"aria-expanded":o,"data-git-chip":!0,onClick:()=>o?C():S(),ref:n,title:[y,T,e.changed>0?b(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`):``,e.root].filter(Boolean).join(`
`),type:`button`,children:[(0,G.jsx)(xi,{size:11}),(0,G.jsx)(Ef,{children:y}),v===`synced`&&(0,G.jsx)(Of,{$state:`synced`,title:t(`git_synced`),children:(0,G.jsx)(Di,{size:9})}),v===`pending`&&(0,G.jsxs)(G.Fragment,{children:[e.ahead>0&&(0,G.jsxs)(Of,{$state:`pending`,children:[`↑`,e.ahead]}),e.behind>0&&(0,G.jsxs)(Of,{$state:`pending`,children:[`↓`,e.behind]})]}),v===`local`&&(0,G.jsx)(Df,{title:t(`git_no_upstream`)}),e.changed>0&&(0,G.jsx)(kf,{children:e.changed})]}),o&&c&&(0,ho.createPortal)((0,G.jsxs)(Af,{$bottom:c.bottom,$right:c.right,"aria-label":t(`git`),"data-git-panel":!0,role:`dialog`,children:[(0,G.jsxs)(jf,{children:[(0,G.jsxs)(Mf,{children:[(0,G.jsx)(xi,{size:12}),t(`git`)]}),(0,G.jsx)(Nf,{"aria-label":t(`close`),onClick:C,title:t(`close`),type:`button`,children:(0,G.jsx)(Oi,{size:10})})]}),(0,G.jsx)(Pf,{title:e.root,children:e.root}),(0,G.jsxs)(Ff,{children:[(0,G.jsxs)(If,{title:y,children:[(0,G.jsx)(xi,{size:10}),y]}),e.upstream&&(0,G.jsxs)(Lf,{children:[`→ `,e.upstream]}),(0,G.jsxs)(Rf,{$state:v,children:[v===`synced`&&(0,G.jsx)(Di,{size:9}),T]})]}),e.changed>0&&(0,G.jsxs)(zf,{children:[(0,G.jsx)(Bf,{}),b(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`)]}),(0,G.jsxs)(Vf,{children:[t(`commits`),u.length>0&&(0,G.jsxs)(Hf,{children:[u.length,f?`+`:``]})]}),(0,G.jsxs)(Uf,{onScroll:e=>{let t=e.currentTarget;t.scrollTop+t.clientHeight>=t.scrollHeight-gf&&w()},ref:r,children:[u.length===0&&!g&&(0,G.jsx)($f,{children:t(m?`git_loading_commits`:`no_commits_yet`)}),u.map(e=>(0,G.jsx)(bf,{commit:e},e.hash)),m&&u.length>0&&(0,G.jsx)(np,{children:t(`git_loading_commits`)}),g&&(0,G.jsxs)(ep,{children:[(0,G.jsx)(`span`,{children:g}),(0,G.jsx)(tp,{onClick:()=>void x(e.root,u.length,u.length===0),type:`button`,children:t(`refresh`)})]})]})]}),document.body)]})}function vf(e){return e.upstream?e.ahead>0||e.behind>0?`pending`:`synced`:`local`}function yf(e){return(e.refs??``).split(`,`).map(e=>e.trim()).filter(Boolean)}function bf({commit:e}){let t=yf(e),n=t.slice(0,2);return(0,G.jsxs)(Wf,{children:[(0,G.jsxs)(Gf,{children:[(0,G.jsx)(Kf,{title:e.hash,children:e.short}),(0,G.jsx)(qf,{title:e.subject,children:e.subject})]}),(0,G.jsxs)(Jf,{children:[(0,G.jsx)(`span`,{children:e.author}),(0,G.jsx)(Yf,{children:`·`}),(0,G.jsx)(Va,{value:Date.parse(e.date)}),n.length>0&&(0,G.jsxs)(Xf,{children:[n.map(e=>(0,G.jsx)(Zf,{title:e,children:e},e)),t.length>n.length&&(0,G.jsxs)(Qf,{children:[`+`,t.length-n.length]})]})]})]})}function xf(e){return`color-mix(in srgb, ${e} 62%, var(--text-primary))`}function Sf(e,t){return`color-mix(in srgb, ${e} ${t}%, transparent)`}var Cf=`#58c982`,wf=`#e7b341`,Tf=C.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: 280px;
    padding: 1px 8px;
    border: 1px solid ${({$state:e})=>e===`synced`?Sf(Cf,50):Sf(wf,55)};
    border-radius: 999px;
    background: ${({$state:e})=>e===`synced`?Sf(Cf,10):Sf(wf,12)};
    color: var(--text-secondary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    svg {
        flex-shrink: 0;
        color: ${({$state:e})=>xf(e===`synced`?Cf:wf)};
    }

    &:hover {
        border-color: ${({$state:e})=>e===`synced`?Sf(Cf,70):Sf(wf,75)};
        color: var(--text-primary);
    }

    ${({$open:e})=>e&&`background: rgba(var(--accent-rgb), 0.16); border-color: var(--border-color-focus);`}
`,Ef=C.span`
    overflow: hidden;
    max-width: 170px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Df=C.span`
    width: 5px;
    height: 5px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${xf(wf)};
`,Of=C.span`
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    color: ${({$state:e})=>xf(e===`synced`?Cf:wf)};
`,kf=C.span`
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
`,Af=C.div`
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
    ${be}
`,jf=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-shrink: 0;
    padding: 10px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,Mf=C.span`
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
`,Nf=C.button`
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
`,Pf=C.div`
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
`,Ff=C.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
    flex-shrink: 0;
    padding: 8px 12px;
    border-bottom: 1px solid var(--border-color);
`,If=C.span`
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
`,Lf=C.span`
    overflow: hidden;
    max-width: 150px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Rf=C.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-left: auto;
    padding: 1px 8px;
    border-radius: 999px;
    border: 1px solid ${({$state:e})=>e===`synced`?Sf(Cf,50):Sf(wf,55)};
    background: ${({$state:e})=>e===`synced`?Sf(Cf,10):Sf(wf,12)};
    color: ${({$state:e})=>xf(e===`synced`?Cf:wf)};
    font-size: 9.5px;
    font-weight: 600;
    white-space: nowrap;

    svg {
        flex-shrink: 0;
    }
`,zf=C.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    padding: 6px 12px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-size: 10px;
`,Bf=C.span`
    width: 6px;
    height: 6px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);
`,Vf=C.div`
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
`,Hf=C.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--bg-rgb), 0.55);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8.5px;
    letter-spacing: 0;
`,Uf=C.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 0 6px;
`,Wf=C.div`
    padding: 6px 7px;
    border-radius: var(--radius-sm);

    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,Gf=C.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Kf=C.span`
    flex-shrink: 0;
    padding: 0 4px;
    border: 1px solid rgba(var(--accent-rgb), 0.22);
    border-radius: 3px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    line-height: 15px;
`,qf=C.span`
    overflow: hidden;
    min-width: 0;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Jf=C.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 3px;
    min-width: 0;
    color: var(--text-muted);
    font-size: 9.5px;
    white-space: nowrap;
`,Yf=C.span`
    opacity: 0.6;
`,Xf=C.span`
    display: inline-flex;
    gap: 4px;
    overflow: hidden;
    margin-left: auto;
`,Zf=C.span`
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
`,Qf=C.span`
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
`,$f=C.p`
    margin: 0;
    padding: 22px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,ep=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 14px 12px;
    color: #f07171;
    font-size: 10.5px;
`,tp=C.button`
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
`,np=C.div`
    padding: 9px 8px 12px;
    color: var(--text-muted);
    font-size: 9.5px;
    text-align: center;
`,rp=1500,ip=20;function ap(){let e=D(),t=(0,V.useRef)(null),[n,r]=(0,V.useState)(null),[i,a]=(0,V.useState)(!1),[o,s]=(0,V.useState)(null);(0,V.useEffect)(()=>{let e=!0,t=()=>ce().then(t=>{e&&r(t)},()=>{e&&r(null)});t();let n=window.setInterval(t,rp);return()=>{e=!1,window.clearInterval(n)}},[]);let c=n?.indexing??[],l=n?.encryption??[],u=c.length+l.length;(0,V.useEffect)(()=>{u===0&&a(!1)},[u]);let d=()=>{let e=t.current?.getBoundingClientRect();e&&(s({right:window.innerWidth-e.right,bottom:window.innerHeight-e.top+8}),a(!0))},f=(0,V.useCallback)(()=>a(!1),[]);return(0,V.useEffect)(()=>{if(!i)return;let e=e=>{let t=e.target;t instanceof Element&&(t.closest(`[data-background-panel]`)||t.closest(`[data-background-chip]`))||f()},t=e=>{e.key===`Escape`&&f()},n=()=>f();return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`resize`,n),window.addEventListener(`blur`,n),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`resize`,n),window.removeEventListener(`blur`,n)}},[i,f]),u===0?null:(0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)(op,{$open:i,"aria-expanded":i,"data-background-chip":!0,onClick:()=>i?f():d(),ref:t,title:e(`background_tasks`),type:`button`,children:[(0,G.jsx)(Ti,{size:11}),(0,G.jsx)(sp,{children:u>9?`9+`:u})]}),i&&o&&(0,ho.createPortal)((0,G.jsxs)(cp,{$bottom:o.bottom,$right:o.right,"aria-label":e(`background_tasks`),"data-background-panel":!0,role:`dialog`,children:[(0,G.jsxs)(lp,{children:[(0,G.jsxs)(up,{children:[(0,G.jsx)(Ti,{size:12}),e(`background_tasks`)]}),(0,G.jsx)(dp,{"aria-label":e(`close`),onClick:f,title:e(`close`),type:`button`,children:(0,G.jsx)(Oi,{size:10})})]}),(0,G.jsxs)(fp,{children:[c.length>0&&(0,G.jsxs)(pp,{children:[(0,G.jsxs)(mp,{children:[e(`index_tasks`),(0,G.jsx)(hp,{children:c.length})]}),c.slice(0,ip).map(e=>(0,G.jsx)(gp,{title:e,children:e},e)),c.length>ip&&(0,G.jsxs)(_p,{children:[`+`,c.length-ip]})]}),l.length>0&&(0,G.jsxs)(pp,{children:[(0,G.jsxs)(mp,{children:[e(`encryption`),(0,G.jsx)(hp,{children:l.length})]}),l.slice(0,ip).map(e=>(0,G.jsx)(gp,{title:e,children:e},e)),l.length>ip&&(0,G.jsxs)(_p,{children:[`+`,l.length-ip]})]})]})]}),document.body)]})}var op=C.button`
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
`,sp=C.span`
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
`,cp=C.div`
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
    ${be}
`,lp=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-shrink: 0;
    padding: 10px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,up=C.span`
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
`,dp=C.button`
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
`,fp=C.div`
    display: flex;
    flex-direction: column;
    gap: 14px;
    overflow-y: auto;
    padding: 12px;
`,pp=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,mp=C.div`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 0 2px 4px;
    font-size: 9.5px;
    font-weight: 600;
    color: var(--text-tertiary);
    letter-spacing: 0.08em;
    text-transform: uppercase;
`,hp=C.span`
    min-width: 15px;
    padding: 0 4px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    text-align: center;
`,gp=C.div`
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
`,_p=C.span`
    padding: 2px 4px;
    color: var(--text-tertiary);
    font-family: var(--font-mono);
    font-size: 9.5px;
`,vp={},yp=!1,bp=new Set;function xp(e){vp=e;for(let e of bp)e()}async function Sp(){let e=await Vl(),t={};for(let n of e)for(let e of n.shares)t[`${n.id}/${e.id}`]={device:n.name,share:e.name};xp(t)}function Cp(){yp||(yp=!0,Sp().catch(()=>void 0),T.on(e=>{e.type===`share.peers`&&Sp().catch(()=>void 0)}))}function wp(e){return Cp(),bp.add(e),()=>{bp.delete(e)}}var Tp=()=>vp;function Ep(){return(0,V.useSyncExternalStore)(wp,Tp)}var Dp={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`,history:`history`},Op=`yafm://`,kp={overview:`home`,home:`home`,settings:`settings`,recycle:`recycle`,gallery:`gallery`,history:`history`};function Ap(e){let t=e.toLowerCase();return t.startsWith(`yafm://`)&&!t.startsWith(`yafm://share/`)}function jp(e){return`${Op}${e===`home`?`overview`:e}`}function Mp(e){return Ap(e)?kp[e.slice(7).replace(/\/+$/,``).toLowerCase()]??null:null}function Np(e){let t=e.trim();if(t.length===0)return null;if(!Ap(t))return t;let n=kp[t.slice(7).replace(/\/+$/,``).toLowerCase()];return n?jp(n):null}function Pp({location:e,size:t=13}){switch(Mp(e)){case`home`:return(0,G.jsx)(oi,{size:t});case`settings`:return(0,G.jsx)(_i,{size:t});case`recycle`:return(0,G.jsx)(Ei,{size:t});case`gallery`:return(0,G.jsx)(si,{size:t});default:return y(e)?(0,G.jsx)(Li,{size:t}):(0,G.jsx)(si,{size:t})}}function Fp(e){let t=e.replace(/[\\/]+$/,``),n=Math.max(t.lastIndexOf(`\\`),t.lastIndexOf(`/`));return n>=0?t.slice(n+1):t}function Ip(){let e=D(),t=Ep();return n=>{let r=Mp(n);return r?e(Dp[r]):Fl(n,t)??Fp(n)}}var Lp=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBwUBAQEBAQEAAAAAAAAAAAAAAAEAAgMEEAEBAQEBAAAAAAAAAAAAAAAAERIBAhEBAQEBAQAAAAAAAAAAAAAAABEBEgL/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwDxxAmHhQpIJITECETAAiMajJRgw0UFLBNBhZpRNDQikijSDCKzgxpBiFZzqjSDCKygxpBiVZRRrFCqygRrFEayyEaxQqsYEbQsLVZQI2hYDWcUaQsTWaRGgQEqFRNAAoEqFAgkgUkkSChc2QFCoAEYMLNCDDc4MLNKMPDZI3SQY05w0LNZw3PJ4bnlM1nk2WmTZLNZQctsjlM1lkctcjlDpllZbZHKFYZHLbKiVY5WW2VkqschlvAiNYZCOiFyl0wyEb5DLTWawhY6Ml75TVYd4WN8liarCBG0L3garKBGkCJus4DSFiawiMoCQDRBoqGAEhNBjLFLBhoaJndJDQ8NzyWaSG55PzybnlM7pIaNMmymKzybnlrzybJZ3WfPJueWnPIxMVnk0aQYhus4aNIomaTI5PBiFJFDxRKkijSKIVnFGkUKrOKNIojWWQy2gRGschltAiNY5LlvAharn75LHRCxNZrn7wuXRC98lrPTm7wsdHfJe+U3mufvAjbvkIm6wgRtC94m6ygNIEDVZwIeBAaaGh4fnGHGs4bLTJueUzus8n55ac8mymN1nzyfnk/OGhZ3Sc8mjSGgZ3WcNzh4MLFLBhkgEGIUAFVUhCWqpGRaFKh0SjUoZEo1IyLVUTIKqkICkggQyRZwI1CIse8LG3eBFWqwyXvl0QsLVc/fJO+XT3yTvlN5rn75LHR3hcpuueFjfvkvfKarDvCxvCwN5rXJ8tOeTZc3nrPnk3PLTnDQs0mTQ0NEzSwYaCmSwySCSKUZEqpUNVSUvelRpQrPQaMXLWhWWg0oY10tMdBoxRvpaYaWlDy30tMNLSi5b6GsNDpRct6qw0PPQXLejWGjaQjajWOjaSjREo0A4BRBCBDJFnAjQIqc1lC5bQIms1z98ly6IWKt5rn75Ll0d4XIrWa2gw0FlwpYIiQCSqgEAoUwmoUnel70qH0Gmfel71qGNNF0z0XRh5a6L30y0Xvow8ttF0y0XTUMbaDTHS0oeWug0y0FMPLbS0x0qoY20tMNLSgjfRtOfQ6EUb6HTDS0ouXRo3PTm0bnoQcunRuenNo2hBy6NG059G0II6NGrn0aiCN6NY6NpkRoiU1CgqAIIFhwCJ3gRoCaooKqYwIUtLWooelpKHemGG70tJ3pa1DGmid6TvSUwxp30XTOlrUajTvovekpe9Mah6FZ0KYYehSUKTD0KShTDGlLSVBQ9VZ1VGNKqzqqUaUayqqUa0ayqoUbaNphRoXLfno2nPRoZjp0bnpzaNpDl089G05tG56Zg5dXPRuenLz0fnpkcunRq5+ejaEZjoo1hz0bnWRG1FlTVkQ6LRBhKWkpa7ZijSlpO9LWoYbvS96Wl71rMMNS0tLTGoaloUtMMHvS1FMMGhQAtQQRSlUgTS6CSQJIIEkikCSFAgoKBIwRpUFD0azGoRpRrKjQo2puemFGgR0c9G56c/OmoHLo56Pz05tG56ZjPLp56Pz05uejc9MwcunRtObno+hBy6OehrDno2mYzCUKWlr0Qw1LQBqGCAATEAgSHQSJgAKiRUKSKoaJEgQ8SVJAh4okzR4oCQDxRIgHgREoGiiJQMgioUCCSSQggRo0qCPRrMyEaUedZUaFG3On056asxmN9H56c9NoCOjno2nPz0NA5aoE9DIIUjAQgUCGJIAhkUWKGSRIoeIAkA8USIEaBEiRQ8CIkih4okzgRpAiNJAjSBEqzih4ojWcCNIEBZxQ8CAkA8BEoHgQEqGKBAhAEUCCNRpUEejSJCNaNZCFHckndySQlAkkkkkAQpAEKSBCkgQpAAMkioUiAGSBUYESwIdJEgQ6BZRRpAiLOBGkCAs4EaBAWcUaQIDWcCNIERZo8CAkiPABKjRQIooQgQgi+ikndwSQJCCRSSBIUCQggqFSgoFUIKCqpCgqSESpIUkkkkggSCSEAUBgSCBDIGlhY0AEkCNEDWUCNIERpIEPFBSzgRpFAWcCNIESpIoeKAs0eBEXYgoV3chRaFShwpaFKhlSVVKHqpKFSh6FLVUoaqkqqUPVSKoQ9Gs6NSh6qSqpRpVWdGpQ4s6qBGiJRoUMi0aAKBJGQIJJCCEQgCgFBFihkiSKHAEkCNEkzgRpFAWcUPFERoVFegDQQdSGhQRSqoJIaFBJDUCSVVBJDVQSA1UEENGlFIUkgNQCEI0qSNRpRCMNBBDRKI0CkABkkEKBBCkkgFIHEAgikkCkkU//2Q==`,Rp=`/assets/bloom-BpfZWiaG.mp4`,zp=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBQcBAQEBAQEAAAAAAAAAAAAAAAABAgMEEAEBAQEBAQAAAAAAAAAAAAAAEQESAkERAQEBAQAAAAAAAAAAAAAAAAARAUH/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwD4lUhdHABSWIkk1ESQtZiJCmsxAEYMaiAoaGjUQhoaGjUQkGHg8tRGcGNOR5WIzijXkeViVjBjXkeVhWMGNeVCFYxRryuVisYo15DcIrFRrCxFJAjSFgpEeFiRQA0SRSoQZjSSSaqAUy0GCkipAkVkhTjGEkLUQBEY1EBQ0GNRCw0NDRrMZJDQ+YbPLUQkND55Ny1mMs+TctOT8tRGXI8teTcrEY8m5a8jyqMeR5bcjyQY8rltyPKjDlct+VysGHIcujkOQc/Icujku+RXPyEdHIckVzwsdELyiueBG+4XfJGmMCNYG4kXGUA8CMxrCAeBGdxoqFMxQAQZaBDFEVmIwY5xzCDmGhsxqISGzDQ2Y3mMlhobk/K5iEhs8tOT55bzEZZ5Pnlrnk3Kxlnyblpnk3Koz5Ny0hooz5HMaQYqE5XLSCozgw6EJFDpSEih0BIuTqCs+Q5ahFVlyHLaBAYcl5dELuCufkm+XTyXfKDm5LuOnfJN8jTm5LHRyTfKNMIEbb5LuMxWMBruBGdxqskcIzuNYRGgMbjSg5h4bPKRyJD55Pnk+eWoyzzybPLXPJs8tZiM88nzy0zybPK5iEzybPLTPJs8qhM8m5PBioXkYYWgoiiIkCqgotVUMiVVQ6J0qBxrOqg0qZ0aB0WqimBUQUCCgLCxoERWW4TlvAgrn3yTfLphd8iuXcLy6d8l3yzxXNvkkdO4TlNaxz8ljeF3yyrCBG24WM61jXk3LXkc8o5M88n5aZ5NGkJnk2eWmeTRQmYbMNBVCwRSokFDdUMiUvSjSlrPou+lRrQ6ZdF6UbdB0x6DoG/QdMOl0o26XTDoegjboenP0PQRv0PTn6HoI6Oh6c/RugdFGufo3QN6NYZ6P0K1FlRrKtEWjRVAhgQJCb5bQEVhvkvLeByiubfJN8unkm+UXHPvkm46eS8o1jaGhoaI5kh4hVAFBVBAtLWoh6FZ7pd9LBpvom+ib6JvpRr0TfTPfROlRrvovTLfRd9BG3RemNDpVjXpdMaFCNug6ZdBQjbpdMaqLG3S6Y1UI36XTCjTdI6Oh6c/Q9FHR0bPTn6HPQR056P05c9Gz0EdWejZ6c2ejdIOrNGufPRs9IropmGejVBqiUzKiEQopYEOCDLfJeW8LEaFAFajmYN0tJvpqDSk30TfRN9LBp0TpnvovSxGm+idM90taGm+ib6Z0tFadFrOhQh99FpKqENQpKqLD0KRVCGoUtVCGqpFRYeqkqCNKqRUI0qrOjUI16GsaNKRt0bPTCjmhHRno2enPTUI6c9Hz05c9Gz0hHXno+enJno+ekHX0bPTlz0fPSDppq5s9Hz0it6LGm6QaIlGsqy30XpnQ6d4wfou6z6LurA++ib6JS7qhqXdLS1SGpaBRYNLUAQaWoBYgSCAkkAQgKgEEEkkEgQCgQCgSVYKoJCGo0iKRpRrOjSkbUc1jRqUjo6HPTCmpUjoz0fPTmz0bPSEdWej56cuejZ6Qjrz0bPTlz0bPSDqz0frHLno3SDKl3S7pXpSGpaBVINBAqwAEAiAUBQMoBQh4oikgQ8UBnFGkCAQGkLEQoHigpIB0BEYGQqMEAEMBFSSZEkkVJIBVBIGo0glGlHNZUag3o1jRzSkdGejZ6c9NUHTno3Tm6NRIZJPUAhBQAMghUeKCwiPFBISKNIECEih4ogSBGkUUZxQ8UBnFGkCAzijSBEGcCNYEBlAjWBEGcCNIEQZwI0gIEA8CMhEeBEUqFMgJJFSSQSSSrBGlQQ9GkFKRpRrOqg7YMMnsIWKHQQkGGQQsUMoEKJgCAhSgBDIQsUMgLFDIQkUMhSRQ4QQkCNIEQZwI1gQGUUaQIgzgRpAjIygRrAiDKKNIEZGcBpAiKzUOEQJAaQIypEYIighSKApIJJIPURge0gJIEklEgVAUACGRaqqGRaqBgCoQUCAUCAUCQSSQSSAAhkhCwIcEISBDxIsZwsawIiM4EaQIis4EaQIyM4WNYEQZwI1gRlWcBpAiKQI0iiDOI8UFegiqvYCi0KIZUtCqHoUlCiHqZ1UQ9VZ1URpVWdGgeqkoUGlVZ1UGlGs6qDSolVBoqSqoNESqoHRaqimRaKApJAEKRSxQUgSKHSDOBGkCMqzijSBEGcCNIoKzgRpFEGcCNIog0oVaHx60GhSoBoUErKqoAA0KgEGqglBqoJEGqggFVAA0aUQGqgIDVQTIZUEBqOFNgoiAsqKAUBQCioQFFSSQQCCKkkgEUFIpYoKAIEMCD//2Q==`,Bp=`/assets/drift-BRBSQL2_.mp4`,Vp=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFoAAAMBAQEAAAAAAAAAAAAAAAEAAgMEBwEBAQEBAQAAAAAAAAAAAAAAAAECAwQQAQEBAQEAAAAAAAAAAAAAAAARARICEQEBAQEAAAAAAAAAAAAAAAAAEQES/8AAEQgA2AGAAwEiAAIRAAMRAP/aAAwDAQACEQMRAD8A8aAl5HpJJVCSRkklQkjFQCIiAVQxQCMGIJGKgwRMMXDFqoFcCFElcMKIK4YogrhgICNIYKzgNIEVUFUKCSJFAiRQIgikkikQKKJARoklBmSWXMkiqAJEQCJVCVQwAGKgwImDFQYURFRcGBEQYuDEqxnBjWGFOWcPLWGFWM4Y0hi0jOBGsMSkZcmNoEWkZQI1hi05YwxrA5KRlAjWBFpGUCNIECMy0gQqsyqGCpIlFAkigJKKSSKgiKOaREYIkYqDAiYMVmKhSIioqKgREVFxWeUqxnFZi4qJSIgxcHMKsRBi4MKvKIMXDCrEQxYxKsRDFwwpEQxcMCIgRpDFpyyh5awIU5ZQI1gRacsoEbQItTlhuBG24EKkYwI2iItIyhjSJi0jOA0gQqxANIkEgoEUCJBIqgxliJioqKgREGNIMFiIrlcVmJSIzFRcVEa5ZxUXBiVYmDFCLEwqIsASQhJIEkikkiEQIowwKNAww0RQgRRBEMWARnAjSFanLKJjWBFqcsYEbRMWnLGBG0TCpGMCNYEEjKBGkCKM4DSBBRiovkYxUiMxUXmKhV5RFRcGIsTBi4KLEwYJFhJIEkFgJTQqxFGooUiVdNZ01YlaUKzppErSmsqasK1o1lTSFa01nTUi1rRrKjSLWtLOjUjVWKKNRVEKIpCDRRYjcCNElIzgRpAi1OWUTG0CFTlhExvExacsYEbRO4tSNIMXBjCxMGKgwaiRgwgAgRBAKFVBCp3QqxKtNRU1qMbq6FRU1YzWlCs+grUStKFZ00iVdNZ0KsStKazppCtKNZU0hW1HpjRpFrWjWNNSLW9VWHQ9JFreqrDpVZjea2o1jVVI1mtc1TLpVZjeasUUUaqgIoBAigSrEQI0gQpGXIRrAi1IoSQICFWIQChViCmhU7rUZ3VVNTQrWYxujuhUboVrMZqqmpoVYzRoVNTutRldCpBYiqFTSRBpqSQVTUEgumoIq6NZiIujWdGkWtKqsqakVtRrHNVUjWa26VWFVWY1mt6qsKrpncazW+aqsM1WazG81tmqrHNVWY3mtSijWY1mrIGs60SJRYmgAV1jnVVNTQ3WoxR3U7oVNazGd0aFTU1rMY3VVNCg1ENTukFjJApaINSICQgIKkICAEBASEkgSBASBASBQUakoLGoEVdVWVGo01qqxo5rMVtV5rDNVWdxqt80axzVVncbzW+aqsM1VZjea3qqwqs9M7jVbUWVVWY3mooVNCu8cRoUAajJAKGtIUiCpAJKpAASqRIKhCJBRUiQWAkSCiETDFQwSIhUARJVACJKiJEkSEAiCEJJCCaBQVRqSiqqqgorWjWY1mK1qqxqs1I1W1VWNGsxvNb5qqwzVZrMaqgEHaJCBKkSRBSARhVIkqCBABRCJKgUiSoiRJUQiIYqESIhiwUiIVhBIiBGkCIkRCuAEQVGBEFUCCRMKgQiSoiQCIIsJJQEQKKoagQXRqBZaaVVZDUV0kQdHWEkqQCJCASQiSoFIBJEJJEAiQAiAhJIARIAAkSBCJFiQiwgkTAiyJEQIuEIzCNIYiRmDSJgRJijAiQVChAJIkJJRSICgRAUV2AS29BJAQkKCoopIggFKpRACIJCmhRIUgJSRFECAkCFEgQEgRRAigBEAJIoJhgkIkIshEQI0AIiBFwxEiIDSGBGZi4YEQVwEIkqhiEdFCppdHSjQCmiUTU0FSqCppEqqaimiVVNTQqpV01FCiVdNRTQq6amhQrShU0iVdNRRFqqKKahV0UUi1ZSNQokKRaIgUUSBRRJIEkooQSSgQwSlEwxRCJhURYkxRCJpoF0ZIEqyaFICGhSVQCSIQJEJpBQaaBEEkBBICgRAgJARaNGpEXBopUijSAookBRRopFFwSSNEQFFwiA4ypIkAMEigRKKBEg/9k=`,Hp=`/assets/ember-CtSz0YxR.mp4`,Up=[{name:`blue`,accent:`#3b82f6`,secondary:`#6366f1`},{name:`indigo`,accent:`#6366f1`,secondary:`#8b5cf6`},{name:`violet`,accent:`#8b5cf6`,secondary:`#d946ef`},{name:`teal`,accent:`#14b8a6`,secondary:`#0ea5e9`},{name:`green`,accent:`#22c55e`,secondary:`#14b8a6`},{name:`amber`,accent:`#f59e0b`,secondary:`#f97316`},{name:`rose`,accent:`#f43f5e`,secondary:`#ec4899`},{name:`slate`,accent:`#64748b`,secondary:`#94a3b8`}],Wp=[{id:`aurora`,name:`aurora`},{id:`dunes`,name:`dunes`},{id:`tide`,name:`tide`}],Gp=[{id:`builtin:video:drift`,name:`drift`,url:Bp,poster:zp},{id:`builtin:video:ember`,name:`ember`,url:Hp,poster:Vp},{id:`builtin:video:bloom`,name:`bloom`,url:Rp,poster:Lp}],Kp=Wp.map(e=>({...e,variants:Up.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:Qp($p(e.id,t,!1)),lightUrl:Qp($p(e.id,t,!0))}))})),qp=[{id:`ridgeline`,name:`ridgeline`},{id:`skyline`,name:`skyline`},{id:`orbit`,name:`orbit`}].flatMap(e=>Up.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:Qp(em(e.id,t,!1)),lightUrl:Qp(em(e.id,t,!0))}))),Jp=new Map([...Kp.flatMap(e=>e.variants),...qp].map(e=>[e.id,e])),Yp=new Map(Gp.map(e=>[e.id,e]));function Xp(e,t=`dark`){if(Yp.has(e))return Yp.get(e).url;let n=Jp.get(e)??Jp.get(`builtin:${e.split(`:`)[1]??``}:indigo`);return n?t===`light`?n.lightUrl:n.url:null}function Zp(e){return Yp.has(e)}function Qp(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}function $p(e,t,n){return e===`dunes`?om(t,n):e===`tide`?sm(t,n):am(t,n)}function em(e,t,n){return e===`skyline`?nm(t,n):e===`orbit`?rm(t,n):tm(t,n)}function tm({accent:e,secondary:t},n){let r=$(t,n?`#e8eefc`:`#05070f`,n?.9:.86),i=$(e,n?`#f6f8ff`:`#0b1020`,n?.84:.72),a=$(t,n?`#dbe3f0`:`#0a0f1d`,n?.55:.66),o=$(e,n?`#c3cfdf`:`#060a14`,n?.6:.74),s=n?`#e9eefb`:`#05070d`,c=$(e,n?`#a9b8cc`:`#03050a`,n?.62:.9);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function nm({accent:e,secondary:t},n){let r=$(t,n?`#e9eefc`:`#07040d`,n?.9:.84),i=$(e,n?`#f4f6ff`:`#100716`,n?.82:.7),a=$(e,n?`#b7c4d6`:`#08050e`,n?.7:.82),o=$(t,n?`#c9d3e2`:`#0b0613`,n?.66:.78),s=[[60,560,110],[190,470,90],[300,620,130],[450,390,100],[570,510,120],[710,330,110],[840,580,150],[1010,450,90],[1120,360,120],[1260,540,110],[1390,420,100],[1510,590,150],[1680,460,120],[1820,520,100]].map(([t,n,r],i)=>`<rect x="${t}" y="${n}" width="${r}" height="${1080-n}" fill="${i%2?a:o}" opacity="0.92"/>`+Array.from({length:5},(a,o)=>`<rect x="${t+14}" y="${n+24+o*34}" width="${Math.max(8,r-28)}" height="9" fill="${e}" opacity="${.16+i%3*.05}"/>`).join(``)).join(``);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function rm({accent:e,secondary:t},n){let r=$(e,n?`#eef3ff`:`#03050d`,n?.88:.9),i=$(t,n?`#f8faff`:`#05030c`,n?.9:.94),a=$(t,e,.35),o=Array.from({length:90},(e,t)=>`<circle cx="${(t*197+83)%1920}" cy="${(t*311+149)%1080}" r="${t%9==0?2.4:1.2}" fill="${n?`#64748b`:`#ffffff`}" opacity="${.18+t%5*.08}"/>`).join(``);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function im(e){let t=e.replace(`#`,``),n=t.length===3?t.split(``).map(e=>e+e).join(``):t;return[Number.parseInt(n.slice(0,2),16),Number.parseInt(n.slice(2,4),16),Number.parseInt(n.slice(4,6),16)]}function $(e,t,n){let[r,i,a]=im(e),[o,s,c]=im(t),l=(e,t)=>Math.round(e+(t-e)*n);return`#${[l(r,o),l(i,s),l(a,c)].map(e=>e.toString(16).padStart(2,`0`)).join(``)}`}function am({accent:e,secondary:t},n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}function om({accent:e,secondary:t},n){let r=$(t,n?`#fff4e2`:`#120a05`,n?.9:.84),i=$(t,n?`#fff8ee`:`#1c0f07`,n?.82:.7),a=$(e,t,.25),o=$(e,n?`#e2cdae`:`#160b04`,n?.5:.55),s=$(e,n?`#ecdcc2`:`#1a0d05`,n?.6:.7),c=$(e,n?`#d9c1a2`:`#0b0603`,n?.7:.82);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}function sm({accent:e,secondary:t},n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}var cm=/\.(mp4|webm|mov|m4v|ogv|mkv|avi|wmv)$/i;function lm(e){return cm.test(e)}function um({settings:e,theme:t}){let n=e?.backgroundSource??null,r=n?.startsWith(`url:`)?n.slice(4):c(n)?n:null,i=n?.startsWith(`file:`)?n.slice(5):null,a=je(i),o=n?.startsWith(`builtin:`)?Xp(n,t):r??a,s=r===null?i===null?n!==null&&Zp(n):lm(i):lm(r.split(/[?#]/)[0]);if(!n||!o)return null;let l=`blur(${e?.backgroundBlur??Be().backgroundBlur}px) saturate(${e?.backgroundSaturation??Be().backgroundSaturation}%) brightness(${e?.backgroundBrightness??Be().backgroundBrightness}%)`;return(0,G.jsxs)(dm,{"aria-hidden":!0,children:[s?(0,G.jsx)(pm,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:o,style:{filter:l}}):(0,G.jsx)(fm,{src:o,style:{filter:l}}),(0,G.jsx)(mm,{})]})}var dm=C.div`
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
`,fm=C.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,pm=C.video`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,mm=C.div`
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(var(--bg-rgb), 0.28), rgba(var(--bg-rgb), 0.5)),
    radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.08), transparent 60%);

    /* The light artwork is drawn pale already, so it only keeps a faint accent glow. */
    html[data-theme="light"] & {
        background: radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.06), transparent 60%);
    }
`;function hm({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=D(),s=(0,V.useRef)(null),[c,l]=(0,V.useState)(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return(0,V.useEffect)(()=>{s.current?.focus();let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200),r=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),i()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,r,!0),()=>{window.clearInterval(t),window.removeEventListener(`keydown`,r,!0)}},[n,i]),(0,ho.createPortal)((0,G.jsx)(ym,{onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,G.jsxs)(bm,{role:`alertdialog`,"aria-modal":`true`,children:[(0,G.jsx)(xm,{children:o(`protected_folder`)}),(0,G.jsx)(Sm,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),(0,G.jsx)(Cm,{children:t.map(e=>(0,G.jsxs)(wm,{children:[(0,G.jsx)(Tm,{children:e.path}),(0,G.jsx)(Em,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),(0,G.jsx)(Dm,{children:gm(o,u,r??!1)}),(0,G.jsx)(Om,{children:_m(o,u)}),(0,G.jsx)(km,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),(0,G.jsxs)(Am,{children:[(0,G.jsx)(jm,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),(0,G.jsx)(Mm,{disabled:c>0,onClick:a,type:`button`,children:c>0?vm(o,u,c):vm(o,u,0)})]})]})}),document.body)}function gm(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function _m(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function vm(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var ym=C.div`
    position: fixed;
    inset: 0;
    z-index: 3500;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.76);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    ${R}
`,bm=C.div`
    width: min(560px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${Re}
`,xm=C.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,Sm=C.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Cm=C.div`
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
`,wm=C.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Tm=C.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,Em=C.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,Dm=C.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,Om=C.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,km=C.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,Am=C.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,jm=C.button`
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
`,Mm=C.button`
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
`;function Nm({title:e,initial:t,confirmLabel:n,colors:r,initialColor:i,onCancel:a,onConfirm:o}){let s=D(),[c,l]=(0,V.useState)(t),[u,d]=(0,V.useState)(i??r?.[0]?.value),f=(0,V.useRef)(null);(0,V.useEffect)(()=>{f.current?.focus(),f.current?.select()},[]),(0,V.useEffect)(()=>{let e=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),a())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[a]);let p=()=>{let e=c.trim();e.length>0&&o(e,u)};return(0,ho.createPortal)((0,G.jsx)(Pm,{onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,G.jsxs)(Fm,{"aria-modal":`true`,role:`dialog`,children:[(0,G.jsx)(Im,{children:e}),(0,G.jsx)(Lm,{"aria-label":e,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),p())},ref:f,value:c}),r&&r.length>0&&(0,G.jsx)(Rm,{children:r.map(e=>(0,G.jsx)(zm,{"aria-label":e.label,"aria-pressed":e.value===u,$active:e.value===u,$color:e.value,onClick:()=>d(e.value),title:e.label,type:`button`},e.value))}),(0,G.jsxs)(Bm,{children:[(0,G.jsx)(Vm,{onClick:a,type:`button`,children:s(`cancel`)}),(0,G.jsx)(Hm,{disabled:c.trim().length===0,onClick:p,type:`button`,children:n})]})]})}),document.body)}var Pm=C.div`
    position: fixed;
    inset: 0;
    z-index: 3000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
    ${R}
`,Fm=C.div`
    width: min(440px, 100%);
    padding: 20px 22px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-elevated);
    box-shadow: var(--shadow-dialog);
    ${Re}
`,Im=C.h3`
    margin-bottom: 14px;
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
`,Lm=C.input`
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
`,Rm=C.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
`,zm=C.button`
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
`,Bm=C.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 18px;
`,Vm=C.button`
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
`,Hm=C(Vm)`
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
`;function Um(){let e=D(),[t,n]=(0,V.useState)(null),r=(0,V.useRef)(null),i=(0,V.useRef)(null);(0,V.useEffect)(()=>(qe(e=>new Promise(t=>{r.current=t,n(e)})),()=>qe(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return(0,V.useEffect)(()=>{if(t===null)return;i.current?.focus();let e=e=>{(e.key===`Escape`||e.key===`Enter`)&&(e.preventDefault(),e.stopPropagation(),a())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[t]),t===null?null:(0,ho.createPortal)((0,G.jsx)(Wm,{onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,G.jsxs)(Gm,{role:`alertdialog`,"aria-modal":`true`,children:[(0,G.jsx)(Km,{children:e(`notice`)}),(0,G.jsx)(qm,{children:t}),(0,G.jsx)(Jm,{children:(0,G.jsx)(Ym,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var Wm=C.div`
    position: fixed;
    inset: 0;
    z-index: 3000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
    ${R}
`,Gm=C.div`
    width: min(440px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${Re}
`,Km=C.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,qm=C.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`,Jm=C.div`
    display: flex;
    justify-content: flex-end;
`,Ym=C.button`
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
`;function Xm({value:e,onPick:t,onClose:n,allowDefault:r=!0}){let i=D(),a=(0,V.useRef)(null),o=(0,V.useRef)(null),[s,c]=(0,V.useState)(null);return(0,V.useLayoutEffect)(()=>{let e=a.current?.parentElement;if(!e)return;let t=e.getBoundingClientRect();c({top:t.bottom+6,left:t.left})},[]),(0,V.useLayoutEffect)(()=>{if(!s||!o.current)return;let e=o.current.getBoundingClientRect(),t=e.bottom>window.innerHeight-8?Math.max(8,s.top-e.height-12):s.top,n=e.right>window.innerWidth-8?Math.max(8,window.innerWidth-e.width-8):s.left;(t!==s.top||n!==s.left)&&c({top:t,left:n})},[s]),(0,V.useEffect)(()=>{if(!n)return;let e=e=>{e.target?.closest(`[data-icon-menu]`)||n()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,n),window.addEventListener(`resize`,n),document.addEventListener(`scroll`,n,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,n),window.removeEventListener(`resize`,n),document.removeEventListener(`scroll`,n,!0)}},[n]),(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(`span`,{ref:a,style:{display:`none`}}),s&&(0,ho.createPortal)((0,G.jsxs)(Zm,{"data-icon-menu":`true`,onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),ref:o,style:{position:`fixed`,top:s.top,left:s.left},children:[Object.keys($s).map(n=>(0,G.jsx)(Qm,{$active:e===n,onClick:()=>t(n),title:n,type:`button`,children:$s[n](16)},n)),(0,G.jsx)(Qm,{onClick:async()=>{let e=await no([`.png`,`.ico`,`.svg`,`.jpg`,`.jpeg`,`.webp`]);e&&t(`file:${e}`)},title:i(`choose_an_image`),type:`button`,children:(0,G.jsx)(pi,{size:13})}),r&&(0,G.jsx)(Qm,{$active:!e,onClick:()=>t(null),title:i(`default`),type:`button`,children:(0,G.jsx)(Oi,{size:12})})]}),document.body)]})}var Zm=C.div`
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
    ${Ve}
    transform-origin: top left;
`,Qm=C.button`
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
`,$m=[{bit:256,group:`owner`,action:`read`},{bit:128,group:`owner`,action:`write`},{bit:64,group:`owner`,action:`execute`},{bit:32,group:`group`,action:`read`},{bit:16,group:`group`,action:`write`},{bit:8,group:`group`,action:`execute`},{bit:4,group:`other`,action:`read`},{bit:2,group:`other`,action:`write`},{bit:1,group:`other`,action:`execute`}];function eh({request:e}){let t=D(),n=(0,V.useRef)(null),r=e.items.length===1,i=e.canUseSystemSheet,[a,o]=(0,V.useState)(`general`),[s,c]=(0,V.useState)(e.items[0]),[l,u]=(0,V.useState)(s.name),[d,f]=(0,V.useState)(dh(s,`ReadOnly`)),[p,m]=(0,V.useState)(dh(s,`Hidden`)),[g,_]=(0,V.useState)(dh(s,`Archive`)),[y,b]=(0,V.useState)(s.unixModeValue??0),[x,S]=(0,V.useState)(!1),[C,w]=(0,V.useState)(null),[T,E]=(0,V.useState)(null),[O,k]=(0,V.useState)(!1),ee=(0,V.useRef)(!1),[A,te]=(0,V.useState)(null),[ne,re]=(0,V.useState)(0),[ie,ae]=(0,V.useState)(``),[j,oe]=(0,V.useState)([]),[M,se]=(0,V.useState)({}),[ce,le]=(0,V.useState)(!1),[ue,de]=(0,V.useState)(!1),[fe,pe]=(0,V.useState)(!1),me=(0,V.useRef)(!1),he=r&&!s.error,N=r&&!s.directory&&!s.error,ge=he&&l.trim()!==s.name,_e=he&&i&&(d!==dh(s,`ReadOnly`)||p!==dh(s,`Hidden`)||!s.directory&&g!==dh(s,`Archive`)),P=he&&!i&&y!==(s.unixModeValue??0),F=he&&!i&&(P||ce&&s.directory),ve=A!==null&&!oh(j,A.tags),I=A!==null&&ne!==A.rating,ye=A!==null&&ie!==(A.comment??``),be=A!==null&&!sh(M,A.colors),xe=ve||I||ye||be,Se=ge||_e||F||xe,Ce=e=>{c(e),u(e.name),f(dh(e,`ReadOnly`)),m(dh(e,`Hidden`)),_(dh(e,`Archive`)),b(e.unixModeValue??0)},we=async()=>{if(!Se||x)return!0;S(!0),w(null);try{let e=s.path;if(ge){let n=await B(e,l.trim());if(!n.ok)return w(n.error??t(`could_not_rename_the_entry`)),!1;e=n.path??e}if(_e||F){let n=await et({path:e,readOnly:i?d:void 0,hidden:i?p:void 0,archive:i&&!s.directory?g:void 0,unixMode:i?void 0:y,recursive:!i&&s.directory?ce:void 0});if(!n.ok)return w(n.error??t(`could_not_change_the_properties`)),!1;n.info&&(Ce(n.info),e=n.info.path)}if(xe){if(!await it({path:e,tags:ve?j:void 0,rating:I?ne:void 0,comment:ye?ie:void 0,colors:be?M:void 0}))return w(t(`could_not_change_the_properties`)),!1;te({tags:[...j],rating:ne,comment:ie.length>0?ie:null,editable:!0,allTags:(A?.allTags??[]).map(e=>({...e,color:M[e.name]??e.color})),colors:{...M}})}if(ge&&!_e&&!P){let t=await lt(e);t&&Ce(t)}return!0}finally{S(!1)}},L=()=>bt(),Te=async()=>{await we()&&L()};(0,V.useEffect)(()=>{a===`hashes`&&!ee.current&&N&&(ee.current=!0,k(!0),st(s.path).then(e=>E(e),()=>E({items:[]})).finally(()=>k(!1)))},[a,N,s.path]),(0,V.useEffect)(()=>{a===`details`&&!me.current&&r&&(me.current=!0,ot(s.path).then(e=>{e&&(te(e),re(e.rating),ae(e.comment??``),oe(e.tags),se(e.colors))},()=>void 0))},[a,r,s.path]);let Ee=async()=>{let e=await lt(s.path);e&&Ce(e)},De=async e=>{if(pe(!1),!he)return;let n=s.path.replace(/[\\/][^\\/]+$/,``),r=v(s.path),i=e===null?null:e.startsWith(`file:`)?e:`icon:${e}`;await He(n,r,i)?(c(e=>({...e,iconSource:i})),Ie()):w(t(`could_not_change_the_properties`))};return(0,V.useEffect)(()=>{n.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),bt()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[]),(0,ho.createPortal)((0,G.jsx)(ph,{onPointerDown:e=>{e.target===e.currentTarget&&L()},children:(0,G.jsxs)(mh,{role:`dialog`,"aria-modal":`true`,"aria-label":t(`properties`),children:[(0,G.jsx)(hh,{children:r?(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(_h,{disabled:!he,onClick:()=>pe(e=>!e),title:he?t(`change_icon`):void 0,type:`button`,children:(0,G.jsx)(uh,{info:s})}),fe&&(0,G.jsx)(Xm,{allowDefault:!0,onClose:()=>pe(!1),onPick:e=>void De(e),value:s.iconSource?.startsWith(`icon:`)?s.iconSource.slice(5):void 0}),(0,G.jsxs)(vh,{children:[(0,G.jsx)(bh,{"aria-label":t(`name`),disabled:!he,onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Enter`&&Te()},spellCheck:!1,value:l}),(0,G.jsx)(xh,{children:Pa(s.name,s.directory,s.linkTarget,t)})]})]}):(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(_h,{children:(0,G.jsx)(si,{size:30})}),(0,G.jsxs)(vh,{children:[(0,G.jsx)(yh,{children:t(`count_items`,{count:e.items.length})}),(0,G.jsx)(xh,{children:t(`selection`)})]})]})}),(0,G.jsx)(Sh,{}),r&&(0,G.jsxs)(Ch,{role:`tablist`,children:[(0,G.jsx)(wh,{$active:a===`general`,onClick:()=>o(`general`),role:`tab`,type:`button`,children:t(`general`)}),(0,G.jsx)(wh,{$active:a===`details`,onClick:()=>o(`details`),role:`tab`,type:`button`,children:t(`details`)}),N&&(0,G.jsx)(wh,{$active:a===`hashes`,onClick:()=>o(`hashes`),role:`tab`,type:`button`,children:t(`hashes`)}),!i&&(0,G.jsx)(wh,{$active:a===`permissions`,onClick:()=>o(`permissions`),role:`tab`,type:`button`,children:t(`permissions`)})]}),(0,G.jsxs)(Th,{children:[r?s.error?(0,G.jsx)(vg,{children:s.error}):a===`general`?(0,G.jsx)(th,{info:s,readOnly:d,hidden:p,archive:g,windows:i,editable:he,onRefresh:()=>void Ee(),onReadOnly:f,onHidden:m,onArchive:_}):a===`details`?(0,G.jsx)(nh,{info:s,editable:he&&A!==null,allTags:A?.allTags??[],tags:j,colors:M,rating:ne,comment:ie,onTags:oe,onColors:se,onRating:re,onComment:ae}):a===`hashes`?(0,G.jsx)(rh,{hashes:T,hashing:O}):(0,G.jsx)(ih,{info:s,mode:y,recursive:ce,advanced:ue,onAdvanced:de,onRecursive:le,onChange:b}):(0,G.jsx)(mg,{children:e.items.map(e=>(0,G.jsxs)(hg,{children:[(0,G.jsx)(gg,{title:e.path,children:e.name}),(0,G.jsx)(_g,{children:e.error?e.error:e.directory?t(`folder`):h(e.size)})]},e.path))}),C&&(0,G.jsx)(vg,{children:C})]}),(0,G.jsx)(Sh,{}),(0,G.jsxs)(yg,{children:[i&&(0,G.jsx)(xg,{onClick:()=>void rt(e.items.map(e=>e.path)),type:`button`,children:t(`windows_properties`)}),(0,G.jsx)(bg,{}),(0,G.jsx)(Sg,{disabled:x,onClick:()=>void Te(),ref:n,type:`button`,children:t(`ok`)}),(0,G.jsx)(Sg,{disabled:x,onClick:L,type:`button`,children:t(`cancel`)}),(0,G.jsx)(Sg,{disabled:x||!Se,onClick:()=>void we(),type:`button`,children:t(`apply`)})]})]})}),document.body)}function th({info:e,readOnly:n,hidden:r,archive:i,windows:a,editable:o,onRefresh:s,onReadOnly:c,onHidden:l,onArchive:u}){let d=D(),f=e.path.slice(0,Math.max(0,e.path.length-e.name.length-1)),p=Math.max(0,e.volumeTotal-e.volumeFree),m=e.volumeTotal>0?p/e.volumeTotal:0;return(0,G.jsxs)(Dh,{children:[(0,G.jsxs)(Oh,{children:[(0,G.jsx)(kh,{children:d(`general`)}),(0,G.jsx)(Ah,{onClick:s,title:d(`refresh`),type:`button`,children:(0,G.jsx)(fi,{size:12})})]}),(0,G.jsxs)(Eh,{children:[(0,G.jsx)(ch,{label:d(`type`),value:Pa(e.name,e.directory,e.linkTarget,d)}),(0,G.jsx)(ch,{label:d(`location`),value:f,wrap:!0}),(0,G.jsx)(ch,{label:d(`size`),value:e.size>0?d(`bytes_in_parentheses`,{size:h(e.size),bytes:e.size.toLocaleString()}):`—`}),e.directory&&(0,G.jsx)(ch,{label:d(`items`),value:d(`count_files_and_folders`,{files:e.fileCount,folders:e.folderCount})}),!e.directory&&e.sizeOnDisk>0&&(0,G.jsx)(ch,{label:d(`size_on_disk`),value:h(e.sizeOnDisk)}),e.fileSystem&&(0,G.jsx)(ch,{label:d(`filesystem`),value:e.fileSystem}),e.mountPoint&&(0,G.jsx)(ch,{label:d(`mount_point`),value:e.mountPoint,wrap:!0}),e.mountSource&&(0,G.jsx)(ch,{label:d(`mount_source`),value:e.mountSource,wrap:!0}),a?(0,G.jsx)(ch,{label:d(`attributes`),value:(0,G.jsxs)(rg,{children:[(0,G.jsx)(lh,{checked:n,disabled:!o,label:d(`read_only`),onChange:c}),(0,G.jsx)(lh,{checked:r,disabled:!o,label:d(`hidden`),onChange:l}),!e.directory&&(0,G.jsx)(lh,{checked:i,disabled:!o,label:d(`archive`),onChange:u})]})}):(0,G.jsx)(ch,{label:d(`attributes`),value:e.attributes.map(e=>fh(d,e)).join(`, `)||`—`}),(0,G.jsx)(ch,{label:d(`created`),value:(0,G.jsx)(ah,{value:e.created})}),(0,G.jsx)(ch,{label:d(`modified`),value:(0,G.jsx)(ah,{value:e.modified})}),(0,G.jsx)(ch,{label:d(`accessed`),value:(0,G.jsx)(ah,{value:e.accessed})})]}),e.volumeTotal>0&&(0,G.jsxs)(Mh,{children:[(0,G.jsxs)(Nh,{children:[(0,G.jsx)(`span`,{children:d(`free_space`)}),(0,G.jsxs)(`span`,{children:[h(e.volumeFree),` / `,h(e.volumeTotal)]})]}),(0,G.jsx)(Ph,{children:(0,G.jsx)(Fh,{$tone:t(m),$width:Math.round(m*100)})}),(0,G.jsxs)(Ih,{children:[Math.round((1-m)*100),`%`]})]})]})}function nh({info:e,editable:t,allTags:n,tags:r,colors:i,rating:a,comment:o,onTags:s,onColors:c,onRating:l,onComment:u}){let d=D(),[f,p]=(0,V.useState)(``),[m,h]=(0,V.useState)(`#2dd4bf`),g=e=>i[e]??n.find(t=>t.name===e)?.color??`#64748b`,_=[...new Set([...n.map(e=>e.name),...r])].sort((e,t)=>e.localeCompare(t)),v=e=>s(r.includes(e)?r.filter(t=>t!==e):[...r,e]),y=(e,t)=>c({...i,[e]:t}),b=()=>{let e=f.trim();e.length!==0&&(r.includes(e)||s([...r,e]),c({...i,[e]:m}),p(``))};return(0,G.jsxs)(Dh,{children:[(0,G.jsx)(Oh,{children:(0,G.jsx)(kh,{children:d(`details`)})}),(0,G.jsxs)(Eh,{children:[(0,G.jsx)(ch,{label:d(`type`),value:Pa(e.name,e.directory,e.linkTarget,d)}),(0,G.jsx)(ch,{label:d(`path`),value:e.path,wrap:!0}),e.linkTarget&&(0,G.jsx)(ch,{label:d(`link_target`),value:e.linkTarget,wrap:!0}),e.unixMode&&(0,G.jsx)(ch,{label:d(`permissions`),value:(0,G.jsx)(ag,{children:e.unixMode})})]}),(0,G.jsxs)(Lh,{children:[(0,G.jsx)(Rh,{children:d(`tags`)}),_.length>0&&(0,G.jsx)(Bh,{children:_.map(e=>{let n=g(e),i=r.includes(e);return(0,G.jsxs)(Vh,{children:[(0,G.jsx)(Tc,{ariaLabel:d(`color_of_tag`,{tag:e}),disabled:!t,title:d(`change_this_tag_s_color`),value:n,onChange:t=>y(e,t)}),(0,G.jsxs)(Hh,{$color:n,$ink:Kc(n),$on:i,disabled:!t,onClick:()=>v(e),type:`button`,children:[i&&(0,G.jsx)(Di,{size:10}),(0,G.jsx)(`span`,{children:e})]})]},e)})}),(0,G.jsxs)(zh,{children:[(0,G.jsx)(Tc,{ariaLabel:d(`color_of_the_new_tag`),disabled:!t,title:d(`color_of_the_new_tag`),value:m,onChange:h}),(0,G.jsx)(Uh,{disabled:!t,onChange:e=>p(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),b())},placeholder:d(`new_tag`),value:f}),(0,G.jsxs)(Wh,{disabled:!t||f.trim().length===0,onClick:b,type:`button`,children:[(0,G.jsx)(pi,{size:11}),d(`add`)]})]})]}),(0,G.jsxs)(Lh,{children:[(0,G.jsx)(Rh,{children:d(`rating`)}),(0,G.jsx)(Gh,{children:[1,2,3,4,5].map(e=>(0,G.jsx)(Kh,{$on:e<=a,"aria-label":String(e),disabled:!t,onClick:()=>l(a===e?0:e),type:`button`,children:(0,G.jsx)(ea,{size:16})},e))})]}),(0,G.jsxs)(Lh,{children:[(0,G.jsx)(Rh,{children:d(`comment`)}),(0,G.jsx)(qh,{disabled:!t,onChange:e=>u(e.target.value),rows:3,spellCheck:!1,value:o})]})]})}function rh({hashes:e,hashing:t}){let n=D(),[r,i]=(0,V.useState)(``);if(t||!e)return(0,G.jsxs)(og,{children:[n(`calculating`),`…`]});if(e.error)return(0,G.jsx)(vg,{children:e.error});let a=(e.items??[]).filter(e=>e.value.length>0),o=r.trim().toLowerCase(),s=o.length>0?a.some(e=>e.value.toLowerCase()===o):null;return(0,G.jsxs)(`div`,{children:[(0,G.jsx)(Eh,{children:a.map(e=>(0,G.jsx)(ch,{label:e.name,value:(0,G.jsxs)(sg,{children:[(0,G.jsx)(cg,{children:e.value}),(0,G.jsx)(lg,{onClick:()=>void navigator.clipboard.writeText(e.value),title:n(`copy`),type:`button`,children:(0,G.jsx)(pa,{size:11})})]}),wrap:!0},e.name))}),(0,G.jsxs)(ug,{children:[(0,G.jsx)(dg,{children:n(`paste_a_hash_to_compare`)}),(0,G.jsx)(fg,{onChange:e=>i(e.target.value),placeholder:`…`,spellCheck:!1,value:r}),s!==null&&(0,G.jsx)(pg,{$ok:s,children:n(s?`hash_matches`:`hash_does_not_match`)})]})]})}function ih({info:e,mode:t,recursive:n,advanced:r,onAdvanced:i,onRecursive:a,onChange:o}){let s=D(),c=(0,V.useMemo)(()=>$m.map((e,n)=>(t&e.bit)===0?`-`:`rwx`[n%3]).join(``),[t]),l=4|!!e.directory,u=6|!!e.directory,d=[{value:0,label:s(`no_access`)},{value:l,label:s(`view_only`)},{value:u,label:s(`can_view_and_modify`)}],f=e=>$m.filter(t=>t.group===e).reduce((e,n)=>(t&n.bit)===0?e:e|n.bit,0),p=(e,n)=>{let r=$m.filter(t=>t.group===e).reduce((e,t)=>e|t.bit,0);o(t&~r|n&r)};return(0,G.jsxs)(Dh,{children:[(0,G.jsx)(Oh,{children:(0,G.jsx)(kh,{children:s(`permissions`)})}),(0,G.jsxs)(Eh,{children:[(0,G.jsx)(ch,{label:s(`permissions`),value:(0,G.jsx)(ag,{children:c})}),e.owner&&(0,G.jsx)(ch,{label:s(`owner`),value:e.owner}),e.group&&(0,G.jsx)(ch,{label:s(`group`),value:e.group})]}),(0,G.jsxs)(Lh,{children:[(0,G.jsx)(Rh,{children:s(`permissions`)}),[`owner`,`group`,`other`].map(e=>(0,G.jsxs)(Jh,{children:[(0,G.jsx)(Yh,{children:s(e)}),(0,G.jsx)(Xh,{onChange:t=>p(e,Number(t.target.value)),value:f(e),children:d.map(e=>(0,G.jsx)(`option`,{value:e.value,children:e.label},e.value))})]},e))]}),(0,G.jsxs)(Lh,{children:[(0,G.jsxs)(Zh,{onClick:()=>i(!r),type:`button`,children:[(0,G.jsx)(`span`,{children:r?`▾`:`▸`}),s(`advanced_permissions`)]}),r&&(0,G.jsxs)(Qh,{children:[(0,G.jsx)(eg,{}),(0,G.jsx)(eg,{children:s(`read`)}),(0,G.jsx)(eg,{children:s(`write`)}),(0,G.jsx)(eg,{children:s(`execute`)}),[`owner`,`group`,`other`].map(e=>(0,G.jsxs)($h,{children:[(0,G.jsx)(eg,{children:s(e)}),$m.filter(t=>t.group===e).map(e=>(0,G.jsx)(eg,{children:(0,G.jsx)(`input`,{checked:(t&e.bit)!==0,onChange:n=>o(n.target.checked?t|e.bit:t&~e.bit),type:`checkbox`})},e.bit))]},e))]})]}),e.directory&&(0,G.jsx)(Lh,{children:(0,G.jsx)(lh,{checked:n,label:s(`apply_to_all_subfolders`),onChange:a})})]})}function ah({value:e}){let t=(0,V.useSyncExternalStore)(za,Ba),n=d(e),r=o(e,t);return(0,G.jsxs)(`span`,{children:[n,r!==n&&(0,G.jsxs)(jh,{children:[` · `,r]})]})}function oh(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}function sh(e,t){let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>e[n]===t[n])}function ch({label:e,value:t,wrap:n=!1}){return(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(tg,{children:e}),(0,G.jsx)(ng,{$wrap:n,title:typeof t==`string`?t:void 0,children:t})]})}function lh({checked:e,disabled:t=!1,label:n,onChange:r}){return(0,G.jsxs)(ig,{$disabled:t,children:[(0,G.jsx)(`input`,{checked:e,disabled:t,onChange:e=>r(e.target.checked),type:`checkbox`}),n]})}function uh({info:e}){let t=e.iconSource,n=t?.startsWith(`file:`)?t.slice(5):null,r=Le(n),i=ze(t?null:e.path,e.directory,!0);return t?.startsWith(`icon:`)?(0,G.jsx)(Ma,{name:t.slice(5),size:30}):r?(0,G.jsx)(gh,{alt:``,src:r}):i?(0,G.jsx)(gh,{alt:``,src:i}):e.directory?(0,G.jsx)(si,{size:30}):(0,G.jsx)(ci,{size:30})}function dh(e,t){return e.attributes.some(e=>e.toLowerCase()===t.toLowerCase())}function fh(e,t){switch(t.toLowerCase()){case`readonly`:return e(`read_only`);case`hidden`:return e(`hidden`);case`system`:return e(`system`);case`directory`:return e(`folder`);case`archive`:return e(`archive`);case`compressed`:return e(`compressed`);case`encrypted`:return e(`encrypted`);case`reparsepoint`:return e(`link`);case`temporary`:return e(`temporary`);default:return t}}var ph=C.div`
    position: fixed;
    inset: 0;
    z-index: 3400;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.64);
    ${R}
`,mh=C.div`
    display: flex;
    flex-direction: column;
    width: min(540px, 100%);
    max-height: min(760px, 88vh);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${Re}
`,hh=C.div`
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    padding: 16px 18px 12px;
`,gh=C.img`
    width: 34px;
    height: 34px;
    object-fit: contain;
`,_h=C.button`    display: grid;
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
`,vh=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    flex: 1;
`,yh=C.div`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,bh=C.input`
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
`,xh=C.div`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Sh=C.hr`
    height: 0;
    margin: 0;
    border: 0;
    border-top: 1px solid var(--border-color);
`,Ch=C.div`
    display: flex;
    gap: 2px;
    padding: 8px 18px 0;
`,wh=C.button`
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
`,Th=C.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
`,Eh=C.div`
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr);
    gap: 7px 12px;
    padding: 12px 18px 14px;
`,Dh=C.div`
    display: flex;
    flex-direction: column;
`,Oh=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 18px 0;
`,kh=C.div`
    color: var(--text-muted);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
`,Ah=C.button`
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
`,jh=C.span`
    color: var(--text-muted);
`,Mh=C.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 0 18px 14px;
`,Nh=C.div`
    display: flex;
    justify-content: space-between;
    gap: 10px;
    color: var(--text-muted);
    font-size: 11px;
`,Ph=C.div`
    height: 6px;
    overflow: hidden;
    border-radius: 3px;
    background: var(--bg-input);
`,Fh=C.div`
    height: 100%;
    width: ${({$width:e})=>e}%;
    background: ${({$tone:e})=>e};
    border-radius: 3px;
`,Ih=C.div`
    color: var(--text-muted);
    font-size: 10.5px;
    text-align: right;
`,Lh=C.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,Rh=C.div`
    color: var(--text-muted);
    font-size: 11px;
`,zh=C.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px;
`,Bh=C.div`
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 2px;
`,Vh=C.div`
    display: inline-flex;
    align-items: center;
    gap: 3px;
`,Hh=C.button`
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
`,Uh=C.input`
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
`,Wh=C.button`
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
`,Gh=C.div`
    display: flex;
    gap: 2px;
`,Kh=C.button`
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
`,qh=C.textarea`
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
`,Jh=C.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,Yh=C.span`
    flex: 0 0 96px;
    color: var(--text-muted);
    font-size: 11.5px;
`,Xh=C.select`
    flex: 1;
    padding: 4px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
`,Zh=C.button`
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
`,Qh=C.div`
    display: grid;
    grid-template-columns: 96px repeat(3, 1fr);
    gap: 5px 10px;
    margin-top: 6px;
`,$h=C.div`
    display: contents;
`,eg=C.div`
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
`,tg=C.div`
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,ng=C.div`
    overflow: ${({$wrap:e})=>e?`visible`:`hidden`};
    color: var(--text-primary);
    font-size: 11.5px;
    line-height: 1.5;
    text-overflow: ellipsis;
    ${({$wrap:e})=>e?`overflow-wrap: anywhere;`:`white-space: nowrap;`}
`,rg=C.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    align-items: center;
`,ig=C.label`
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
`,ag=C.span`
    font-family: var(--font-mono);
`,og=C.p`
    margin: 0;
    padding: 14px 18px;
    color: var(--text-muted);
    font-size: 11.5px;
`,sg=C.span`
    display: flex;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
`,cg=C.span`
    min-width: 0;
    overflow-wrap: anywhere;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.45;
`,lg=C.button`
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
`,ug=C.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,dg=C.span`
    color: var(--text-muted);
    font-size: 11px;
`,fg=C.input`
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
`,pg=C.span`
    color: ${({$ok:e})=>e?`#4ade80`:`#fca5a5`};
    font-size: 11px;
    font-weight: 600;
`,mg=C.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-height: 320px;
    overflow-y: auto;
    padding: 10px 18px 12px;
`,hg=C.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 2px 0;
`,gg=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,_g=C.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 10.5px;
`,vg=C.p`
    margin: 0;
    padding: 0 18px 12px;
    color: #fca5a5;
    font-size: 11.5px;
`,yg=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
`,bg=C.div`
    flex: 1;
`,xg=C.button`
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
`,Sg=C.button`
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
`,Cg=`yafm.conflicts.last`;function wg(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function Tg({conflicts:e,move:t,defaultAction:n,remember:r,onResolve:i,title:a,subtitle:o}){let s=D(),c=(r?wg(Qa(Cg)):null)??wg(n),[l,u]=(0,V.useState)(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&c===`overwrite`?`skip`:c,name:e.suggestedName}]))),f=(0,V.useRef)(null),p=(e,t)=>u(n=>({...n,[e]:{...n[e],...t}})),m=t=>u(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),g=e.every(e=>{let t=l[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return(0,V.useEffect)(()=>{f.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),i(null)):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[i]),(0,ho.createPortal)((0,G.jsx)(Dg,{onPointerDown:e=>{e.target===e.currentTarget&&i(null)},children:(0,G.jsxs)(Og,{"aria-label":s(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[(0,G.jsxs)(kg,{children:[(0,G.jsx)(Ag,{children:a??s(`copy_conflicts`)}),(0,G.jsx)(jg,{children:o??(0,G.jsxs)(G.Fragment,{children:[s(t?`move_1_item`:`copy_1_item`),` · `,s(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&(0,G.jsxs)(Lg,{children:[(0,G.jsx)(Rg,{children:s(`apply_to_all`)}),(0,G.jsx)(qg,{$on:!1,onClick:()=>m(`overwrite`),type:`button`,children:s(`overwrite`)}),(0,G.jsx)(qg,{$on:!1,onClick:()=>m(`rename`),type:`button`,children:s(`rename`)}),(0,G.jsx)(qg,{$on:!1,onClick:()=>m(`skip`),type:`button`,children:s(`skip`)})]}),(0,G.jsx)(Mg,{children:e.map(e=>{let t=l[e.source],n=e.targetModified>0&&e.sourceModified===e.targetModified,r=e.targetCreated>0&&e.sourceCreated===e.targetCreated,i=e.sourceModified>0&&e.targetModified>0&&e.sourceModified<e.targetModified,a=e.sourceModified>0&&e.targetModified>0&&e.sourceModified>e.targetModified,o=e.sourceCreated>0&&e.sourceCreated>e.targetCreated,c=e.sourceCreated>0&&e.targetCreated>0&&e.sourceCreated<e.targetCreated;return(0,G.jsxs)(Ng,{children:[(0,G.jsxs)(Pg,{children:[(0,G.jsxs)(Fg,{title:e.source,children:[(0,G.jsx)(Eg,{directory:e.directory,path:e.source}),(0,G.jsx)(zg,{children:e.name})]}),(0,G.jsx)(Ig,{children:`→`}),(0,G.jsxs)(Fg,{title:e.destination,children:[(0,G.jsx)(Eg,{directory:e.directory,path:e.destination}),(0,G.jsx)(zg,{children:e.name})]}),e.samePath?(0,G.jsx)(Vg,{children:s(`this_is_the_same_path`)}):e.sourceModified===0?(0,G.jsx)(Bg,{$older:!1,$newer:!1}):(0,G.jsx)(Bg,{$older:i,$newer:a,children:s(i?`source_is_older`:a?`source_is_newer`:`same_time`)})]}),(0,G.jsxs)(Hg,{children:[(0,G.jsx)(`span`,{}),(0,G.jsx)(Ug,{children:s(`source`)}),(0,G.jsx)(Ug,{children:s(`destination`)}),(0,G.jsxs)(Wg,{children:[s(`modified`),n&&(0,G.jsxs)(G.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,G.jsx)(Gg,{$new:a,children:d(e.sourceModified)}),(0,G.jsx)(Gg,{$new:i,children:e.targetModified>0?d(e.targetModified):`—`}),(0,G.jsxs)(Wg,{children:[s(`created`),r&&(0,G.jsxs)(G.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,G.jsx)(Gg,{$new:o,children:d(e.sourceCreated)}),(0,G.jsx)(Gg,{$new:c,children:e.targetCreated>0?d(e.targetCreated):`—`}),!e.directory&&(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(Wg,{children:s(`size`)}),(0,G.jsx)(Gg,{$new:e.sourceSize>e.targetSize,children:h(e.sourceSize)}),(0,G.jsx)(Gg,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?h(e.targetSize):`—`})]})]}),(0,G.jsxs)(Kg,{children:[(0,G.jsx)(qg,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>p(e.source,{action:`overwrite`}),type:`button`,children:s(`overwrite`)}),(0,G.jsx)(qg,{$on:t.action===`rename`,onClick:()=>p(e.source,{action:`rename`}),type:`button`,children:s(`rename`)}),(0,G.jsx)(qg,{$on:t.action===`skip`,onClick:()=>p(e.source,{action:`skip`}),type:`button`,children:s(`skip`)})]}),t.action===`rename`&&(0,G.jsxs)(Jg,{children:[(0,G.jsx)(`input`,{onChange:t=>p(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),(0,G.jsx)(Yg,{onClick:()=>p(e.source,{name:e.suggestedName}),type:`button`,children:s(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&(0,G.jsx)(Vg,{children:s(`replace_the_whole_folder`)})]},e.source)})}),(0,G.jsxs)(Xg,{children:[(0,G.jsx)(Zg,{}),(0,G.jsx)(Qg,{onClick:()=>i(null),type:`button`,children:s(`cancel`)}),(0,G.jsx)(Qg,{$primary:!0,disabled:!g,onClick:()=>{if(!g)return;let t=new Set,n=e.map(e=>{let n=l[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(r&&t.size===1){let[e]=[...t];$a(Cg,e)}i(n)},ref:f,type:`button`,children:s(`ok`)})]})]})}),document.body)}function Eg({path:e,directory:t}){let n=ze(e??null,t);return n?(0,G.jsx)(`img`,{alt:``,height:22,src:n,width:22}):t?(0,G.jsx)(si,{size:22}):(0,G.jsx)(ci,{size:22})}var Dg=C.div`
    position: fixed;
    inset: 0;
    z-index: 3450;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.64);
    ${R}
`,Og=C.div`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${Re}
`,kg=C.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 15px 18px 10px;
`,Ag=C.div`
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
`,jg=C.div`
    color: var(--text-muted);
    font-size: 10.5px;
`,Mg=C.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 0 18px 12px;
`,Ng=C.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,Pg=C.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,Fg=C.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
`,Ig=C.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 12px;
`,Lg=C.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 18px 10px;
`,Rg=C.span`
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 9.5px;
`,zg=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Bg=C.span`
    flex: 0 0 auto;
    margin-left: auto;
    color: ${({$older:e,$newer:t})=>e?`#fbbf24`:t?`#4ade80`:`var(--text-muted)`};
    font-size: 9.5px;
    font-weight: ${({$newer:e})=>e?600:400};
`,Vg=C.span`
    flex: 1;
    color: #fbbf24;
    font-size: 9.5px;
    text-align: right;
`,Hg=C.div`
    display: grid;
    grid-template-columns: 62px minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 8px;
    padding-left: 22px;
`,Ug=C.span`
    color: var(--text-muted);
    font-size: 9px;
    text-transform: uppercase;
`,Wg=C.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,Gg=C.span`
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
`,Kg=C.div`
    display: flex;
    gap: 4px;
    padding-left: 22px;
`,qg=C.button`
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
`,Jg=C.div`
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
`,Yg=C.button`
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
`,Xg=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,Zg=C.div`
    flex: 1;
`,Qg=C.button`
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
`;function $g(){let e=D(),[t,n]=(0,V.useState)(null);(0,V.useEffect)(()=>Gt(`fs.elevation.ask`,e=>n(e)),[]);let r=e=>{let r=t;n(null),r&&T.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`shortcut`:return e(`create_shortcut`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return(0,G.jsx)(Ge,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function e_(){let e=D(),[t,n]=(0,V.useState)(null),[r,i]=(0,V.useState)(``),a=(0,V.useRef)(null),o=(0,V.useRef)(null);(0,V.useEffect)(()=>(L((e,t)=>new Promise(r=>{a.current=r,i(``),n({archive:e,wrong:t})})),()=>L(null)),[]),(0,V.useEffect)(()=>{t&&window.setTimeout(()=>o.current?.focus(),0)},[t]);let s=e=>{let t=a.current;a.current=null,n(null),t?.(e)};if(!t)return null;let c=()=>{r.length>0&&s(r)};return(0,ho.createPortal)((0,G.jsx)(t_,{onPointerDown:e=>{e.target===e.currentTarget&&s(null)},children:(0,G.jsxs)(n_,{role:`dialog`,"aria-modal":`true`,children:[(0,G.jsx)(r_,{children:e(`archive_password`)}),(0,G.jsx)(i_,{children:t.wrong?e(`that_password_did_not_open_the_archive_try_again`):e(`this_archive_is_encrypted_enter_its_password`)}),(0,G.jsx)(a_,{title:t.archive,children:t.archive}),(0,G.jsx)(o_,{onChange:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),c()):e.key===`Escape`&&(e.preventDefault(),s(null))},ref:o,spellCheck:!1,type:`password`,value:r}),(0,G.jsxs)(s_,{children:[(0,G.jsx)(c_,{onClick:()=>s(null),type:`button`,children:e(`cancel`)}),(0,G.jsx)(l_,{disabled:r.length===0,onClick:c,type:`button`,children:e(`ok`)})]})]})}),document.body)}var t_=C.div`
    position: fixed;
    inset: 0;
    z-index: 3000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
    ${R}
`,n_=C.div`
    width: min(430px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${Re}
`,r_=C.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,i_=C.p`
    margin: 0 0 8px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,a_=C.div`
    margin-bottom: 10px;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,o_=C.input`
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
`,s_=C.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 16px;
`,c_=C.button`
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
`,l_=C(c_)`
    border-color: rgba(var(--accent-rgb), 0.45);
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--text-primary);
`;function u_({query:e,mode:t,matchCase:n,regex:r,total:i,current:a,focusToken:o,compact:s=!1,placeholder:c,onQuery:l,onPrevious:u,onNext:d,onMatchCase:f,onRegex:p,onMode:m,onClose:h,onSelectMatches:g}){let _=D(),v=(0,V.useRef)(null),y=c??_(`search_this_folder`);(0,V.useEffect)(()=>{let e=v.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[o]);let b=e=>{e(),v.current?.focus()};return(0,G.jsxs)(d_,{children:[(0,G.jsx)(ui,{}),(0,G.jsx)(f_,{"aria-label":y,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?u():d()),e.key===`Escape`&&(e.preventDefault(),h())},placeholder:y,ref:v,spellCheck:!1,value:e}),!s&&(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(p_,{children:i===0?`0/0`:`${a+1}/${i}`}),g&&(0,G.jsx)(m_,{disabled:i===0,onClick:g,title:_(`select_all_matches`),type:`button`,children:(0,G.jsx)(Di,{size:12})}),(0,G.jsx)(m_,{$chevron:!0,onClick:()=>b(u),title:_(`previous_match_shift_enter`),type:`button`,children:(0,G.jsx)(gi,{size:12})}),(0,G.jsx)(m_,{$chevron:!0,$down:!0,onClick:()=>b(d),title:_(`next_match_enter`),type:`button`,children:(0,G.jsx)(gi,{size:12})})]}),(0,G.jsx)(h_,{$on:n,onClick:()=>b(f),title:_(`match_case`),type:`button`,children:`Aa`}),(0,G.jsx)(h_,{$on:r,onClick:()=>b(p),title:_(`regular_expression`),type:`button`,children:`.*`}),!s&&(0,G.jsx)(g_,{$on:t===`hide`,onClick:()=>b(m),title:_(t===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:t===`hide`?(0,G.jsx)(Ai,{size:12}):(0,G.jsx)(ki,{size:12})}),(0,G.jsx)(m_,{onClick:h,title:_(`close_search_esc`),type:`button`,children:(0,G.jsx)(Oi,{size:12})})]})}var d_=C.div`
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
    ${Ue}
`,f_=C.input`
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
`,p_=C.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,m_=C.button`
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
`,h_=C.button`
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
`,g_=C(h_)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function __({path:e,label:t,icon:n,focusToken:r,onNavigate:i,onContextMenu:a}){let o=D(),s=Bn(),[c,l]=(0,V.useState)(!1),[u,d]=(0,V.useState)(``),[f,p]=(0,V.useState)([]),[m,h]=(0,V.useState)(0),[g,_]=(0,V.useState)(null),[v,y]=(0,V.useState)(null),b=Ep(),x=(0,V.useRef)(null),S=(0,V.useRef)(null),C=(0,V.useRef)(0),w=Nl(e),T=w?b[`${w.deviceId}/${w.shareId}`]??null:null;(0,V.useEffect)(()=>{c||d(e.replace(/\\/g,`/`))},[e,c]),(0,V.useEffect)(()=>{r&&r!==C.current&&(C.current=r,d(e.replace(/\\/g,`/`)),l(!0))},[r,e]),(0,V.useEffect)(()=>{c&&x.current?.select()},[c]),(0,V.useEffect)(()=>{if(!c)return;let e=()=>l(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[c]);let E=()=>{d(e.replace(/\\/g,`/`)),l(!0)},O=t=>{let n=u.trim(),r=!!(t?.ctrlKey||t?.metaKey);l(!1),n.length>0&&(n!==e||r)&&i(n,r)};(0,V.useEffect)(()=>{if(!c){p([]);return}let e=x_(u);if(!e){p([]);return}let t=!1,n=window.setTimeout(()=>{Ye(e.parent,!1).then(n=>{if(t)return;let r=e.prefix.toLowerCase(),i=n.entries.filter(e=>e.isDirectory&&e.name.toLowerCase().startsWith(r)).sort((e,t)=>e.name.localeCompare(t.name)).slice(0,40).map(e=>({name:e.name,path:e.fullPath}));p(i),h(0)},()=>{t||p([])})},120);return()=>{t=!0,window.clearTimeout(n)}},[u,c]);let k=(e,t=!1)=>{l(!1),i(e.path,t)};if((0,V.useLayoutEffect)(()=>{if(!c){_(null);return}let e=()=>{let e=S.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);_({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[c]),c)return(0,G.jsxs)(D_,{onPointerDown:e=>e.stopPropagation(),ref:S,children:[(0,G.jsxs)(j_,{children:[(0,G.jsx)(`input`,{onChange:e=>d(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&f.length>0)e.preventDefault(),h(e=>(e+1)%f.length);else if(e.key===`ArrowUp`&&f.length>0)e.preventDefault(),h(e=>(e-1+f.length)%f.length);else if(e.key===`Tab`&&f.length>0){e.preventDefault();let t=f[Math.min(m,f.length-1)];d(`${t.path.replace(/\\/g,`/`)}/`)}else e.key===`Enter`?f.length>0?k(f[Math.min(m,f.length-1)],e.ctrlKey||e.metaKey):O(e):e.key===`Escape`&&(f.length>0?p([]):l(!1))},ref:x,spellCheck:!1,value:u}),(0,G.jsx)(M_,{onClick:()=>l(!1),title:o(`cancel`),type:`button`,children:(0,G.jsx)(Oi,{size:12})}),(0,G.jsx)(M_,{$apply:!0,onClick:O,onPointerDown:e=>e.stopPropagation(),title:o(`open_this_path`),type:`button`,children:(0,G.jsx)(Di,{size:14})})]}),f.length>0&&g&&(0,ho.createPortal)((0,G.jsx)(O_,{onPointerDown:e=>e.stopPropagation(),style:{left:g.left,top:g.top,width:g.width},children:f.map((e,t)=>(0,G.jsxs)(k_,{$active:t===m,onClick:t=>k(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>h(t),type:`button`,children:[(0,G.jsx)(rl,{isDirectory:!0,name:e.name,path:e.path,size:14}),(0,G.jsx)(A_,{children:e.name})]},e.path))}),document.body)]});let ee=t?[{label:t,path:e,icon:n}]:v_(e,T)??b_(e,s.places);return(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(S_,{onClick:E,title:o(`click_to_type_a_path`),children:ee.map((t,n)=>(0,G.jsxs)(C_,{$last:n===ee.length-1,children:[n>0&&(0,G.jsx)(T_,{children:(0,G.jsx)(gi,{size:9})}),(0,G.jsxs)(E_,{onClick:n=>{n.stopPropagation();let r=n.ctrlKey||n.metaKey;(r||t.path!==e)&&i(t.path,r)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),a?a(t.path,e.clientX,e.clientY):y({x:e.clientX,y:e.clientY,path:t.path})},type:`button`,children:[t.place?(0,G.jsx)(w_,{children:(0,G.jsx)(ic,{place:t.place,size:13})}):t.icon&&(0,G.jsx)(w_,{children:t.icon}),t.label]})]},t.path))}),v&&(0,G.jsx)(_o,{items:[{label:o(`open`),icon:(0,G.jsx)(hi,{size:14}),onSelect:()=>i(v.path)},{label:o(`open_in_new_tab`),icon:(0,G.jsx)(pi,{size:14}),onSelect:()=>i(v.path,!0)},{label:o(`copy_as_path`),icon:(0,G.jsx)(pa,{size:14}),separatorBefore:!0,onSelect:()=>void navigator.clipboard.writeText(v.path)},...Ap(v.path)?[{label:o(`open_with`),icon:(0,G.jsx)(zi,{size:14}),onSelect:()=>void ft(v.path)},{label:o(`properties`),icon:(0,G.jsx)(_i,{size:14}),onSelect:()=>void dt([v.path])}]:[]],onClose:()=>y(null),x:v.x,y:v.y})]})}function v_(e,t){let n=Nl(e);if(!n)return null;let r=Pl(n.deviceId,n.shareId),i=[{label:t?.device??n.deviceId,path:r,icon:(0,G.jsx)(sa,{size:13})},{label:t?.share??n.shareId,path:r}],a=r;for(let e of n.path.split(`/`).filter(Boolean))a=`${a}/${encodeURIComponent(e)}`,i.push({label:e,path:a});return i}function y_(e){let t=e.includes(`\\`)?`\\`:`/`,n=e.split(/[\\/]/).filter(e=>e.length>0),r=[],i=t===`\\`?``:`/`;return n.forEach((e,n)=>{i=t===`\\`?n===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`:i===`/`?`/${e}`:`${i}/${e}`,r.push({label:e,path:i})}),r}function b_(e,t){let r=y_(e),i=-1,a=null;for(let e of Object.values(t)){if(e.name.trim().length===0)continue;let t=r.findIndex(t=>n(t.path,e.path));t>i&&(i=t,a=e)}return a&&i>=0&&r.splice(0,i+1,{label:a.name,path:r[i].path,place:a}),r}function x_(e){if(Ap(e)||Ml(e))return null;let t=Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var S_=C.div`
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
`,C_=C.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,w_=C.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,T_=C.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,E_=C.button`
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
`,D_=C.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,O_=C.div`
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
`,k_=C.button`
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
`,A_=C.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,j_=C.div`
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
`,M_=C.button`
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
`;function N_({places:e,drives:r,recent:i,recentLimit:a,currentPath:o,activeKind:s,homePath:c=``,version:l=0,historyVersion:d=0,hiddenViews:f=[],hiddenPanels:p=[],asideRef:m,onNavigate:g,onOpenView:_}){let[y,b]=(0,V.useState)([]),x=D(),[S,C]=(0,V.useState)(null),w=Bn();(0,V.useEffect)(()=>{_e().then(e=>{C(e),b(tc(e).filter(e=>e.pinned))},()=>{C(null),b([])})},[l]),(0,V.useEffect)(()=>{if(!T.available)return;let e=y.filter(e=>e.kind===`home`||e.kind===`folder`).map(e=>e.path||c).filter(e=>e.length>0);return T.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>T.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[y,c]);let E=t=>t.id===`quick`?e:(t.places??[]).map(t=>{let r=e.find(e=>n(e.path,t));return{name:S?.placeNames?.[t]??r?.name??(v(t)||t),path:t,kind:`folder`,icon:r?.icon??S?.placeIcons?.[t]??null}}),O=s===`files`;return(0,G.jsxs)(V_,{ref:m,onKeyDown:e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},children:[(0,G.jsxs)(H_,{children:[!f.includes(`home`)&&(0,G.jsxs)(q_,{$active:s===`home`,"data-sidebar-active":s===`home`?`true`:void 0,onClick:e=>_(`home`,vn(e)),title:x(`overview`),type:`button`,children:[(0,G.jsx)(Ki,{}),(0,G.jsx)(Y_,{children:x(`overview`)})]}),!f.includes(`recycle`)&&(0,G.jsxs)(q_,{$active:s===`recycle`,"data-sidebar-active":s===`recycle`?`true`:void 0,onClick:e=>_(`recycle`,vn(e)),title:x(`recycle_bin`),type:`button`,children:[(0,G.jsx)(Ei,{}),(0,G.jsx)(Y_,{children:x(`recycle_bin`)})]}),!f.includes(`gallery`)&&(0,G.jsxs)(q_,{$active:s===`gallery`,"data-sidebar-active":s===`gallery`?`true`:void 0,onClick:e=>_(`gallery`,vn(e)),title:x(`gallery`),type:`button`,children:[(0,G.jsx)(Pi,{}),(0,G.jsx)(Y_,{children:x(`gallery`)})]}),!f.includes(`history`)&&(0,G.jsxs)(q_,{$active:s===`history`,"data-sidebar-active":s===`history`?`true`:void 0,onClick:e=>_(`history`,vn(e)),title:x(`history`),type:`button`,children:[(0,G.jsx)(Si,{}),(0,G.jsx)(Y_,{children:x(`history`)})]})]}),y.filter(e=>!p.includes(e.kind)).map(e=>(0,G.jsxs)(W_,{children:[(0,G.jsxs)(q_,{as:`div`,$active:!1,children:[(0,G.jsx)(J_,{children:(0,G.jsx)(rc,{panel:e,size:16})}),(0,G.jsx)(Y_,{children:x(e.title)})]}),(0,G.jsx)(G_,{children:(0,G.jsxs)(K_,{children:[e.kind===`quick`&&E(e).map(e=>(0,G.jsxs)(q_,{$active:O&&n(o,e.path),"data-sidebar-active":O&&n(o,e.path)?`true`:void 0,onClick:t=>g(e.path,vn(t)),title:e.path,type:`button`,children:[(0,G.jsx)(ic,{place:e}),(0,G.jsx)(Y_,{children:e.name})]},e.path)),e.kind===`recent`&&i.slice(0,a).map(e=>{let t=Vn(w,e.path);return(0,G.jsxs)(q_,{$active:O&&n(o,e.path),onClick:t=>e.isDirectory?g(e.path,vn(t)):void N(e.path),title:e.path,type:`button`,children:[t&&w.useIcons?(0,G.jsx)(ic,{place:t}):(0,G.jsx)(rl,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,G.jsx)(Y_,{children:t?.name||e.name})]},e.path)}),e.kind===`frequent`&&(0,G.jsx)(I_,{historyVersion:d,onNavigate:g}),e.kind===`drives`&&r.map(e=>{let r=e.totalSize>0?1-e.freeSpace/e.totalSize:0;return(0,G.jsxs)(q_,{$active:O&&n(o,e.name),onClick:t=>g(e.name,vn(t)),title:e.name,type:`button`,children:[(0,G.jsx)(li,{}),(0,G.jsxs)(Y_,{children:[u(e),(0,G.jsxs)(X_,{children:[h(e.freeSpace),` free`]}),(0,G.jsx)(Z_,{children:(0,G.jsx)(Q_,{$used:r,$tone:t(r)})})]})]},e.name)}),e.kind===`favorites`&&(0,G.jsx)(R_,{favorites:S?.favorites??[],onNavigate:g}),e.kind===`share`&&(0,G.jsx)(L_,{onNavigate:g}),(e.kind===`home`||e.kind===`folder`)&&(0,G.jsx)(z_,{onNavigate:g,path:e.path||c})]})})]},e.id)),!f.includes(`settings`)&&(0,G.jsx)(U_,{children:(0,G.jsxs)(q_,{$active:s===`settings`,"data-sidebar-active":s===`settings`?`true`:void 0,onClick:e=>_(`settings`,vn(e)),title:x(`settings`),type:`button`,children:[(0,G.jsx)(_i,{}),(0,G.jsx)(Y_,{children:x(`settings`)})]})})]})}var P_=10,F_=40;function I_({historyVersion:e=0,onNavigate:t}){let n=D(),[r,i]=(0,V.useState)(null),a=Bn();return(0,V.useEffect)(()=>{ue().then(i,()=>i([]))},[e]),(r??[]).slice(0,15).map(e=>{let r=Vn(a,e.path);return(0,G.jsxs)(q_,{$active:!1,onClick:n=>t(e.path,vn(n)),title:b(n,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),type:`button`,children:[r&&a.useIcons?(0,G.jsx)(ic,{place:r}):(0,G.jsx)(rl,{isDirectory:!0,name:e.name,path:e.path,size:18}),(0,G.jsx)(Y_,{children:r?.name||e.name})]},e.path)})}function L_({onNavigate:e}){let t=D(),[n,r]=(0,V.useState)(null);(0,V.useEffect)(()=>{Vl().then(r,()=>r([]))},[]),(0,V.useEffect)(()=>T.on(e=>{e.type===`share.peers`&&Vl().then(r,()=>void 0)}),[]);let i=(n??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return i.length===0?(0,G.jsx)(q_,{as:`div`,$active:!1,children:(0,G.jsx)(Y_,{children:t(`nothing_is_shared_yet`)})}):(0,G.jsx)(G.Fragment,{children:i.map(({peer:t,share:n})=>(0,G.jsxs)(q_,{$active:!1,onClick:r=>e(Pl(t.id,n.id),vn(r)),title:`${t.name} · ${n.name}`,type:`button`,children:[(0,G.jsx)(sa,{size:16}),(0,G.jsxs)(Y_,{children:[n.name,(0,G.jsx)(X_,{children:t.name})]})]},`${t.id}:${n.id}`))})}function R_({favorites:e,onNavigate:t}){let n=D(),r=Bn();return e.length===0?(0,G.jsx)(q_,{as:`div`,$active:!1,children:(0,G.jsx)(Y_,{children:n(`no_favorites_yet`)})}):(0,G.jsx)(G.Fragment,{children:e.map(e=>{let n=Vn(r,e.path);return(0,G.jsxs)(q_,{$active:!1,onClick:n=>e.isDirectory?t(e.path,vn(n)):void N(e.path),title:e.path,type:`button`,children:[n&&r.useIcons?(0,G.jsx)(ic,{place:n}):(0,G.jsx)(rl,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,G.jsx)(Y_,{children:n?.name||e.name})]},e.path)})})}function z_({path:e,onNavigate:t}){let[r,i]=(0,V.useState)(null);(0,V.useEffect)(()=>{e&&(i(null),Ye(e,!1).then(i,()=>i(null)))},[e]),(0,V.useEffect)(()=>{if(e&&T.available)return Gt(`fs.changed`,t=>{typeof t?.path==`string`&&n(t.path,e)&&Ye(e,!1).then(i,()=>void 0)})},[e]);let a=r?.entries??[],o=a.filter(e=>e.isDirectory).slice(0,P_),s=a.filter(e=>!e.isDirectory).slice(0,F_);return(0,G.jsxs)(G.Fragment,{children:[o.map(e=>(0,G.jsx)(B_,{entry:e,onNavigate:t},e.fullPath)),s.map(e=>(0,G.jsx)(B_,{entry:e,onNavigate:t},e.fullPath))]})}function B_({entry:e,onNavigate:t}){let n=Bn(),r=Vn(n,e.fullPath);return(0,G.jsxs)(q_,{$active:!1,onClick:n=>e.isDirectory?t(e.fullPath,vn(n)):void N(e.fullPath),title:e.fullPath,type:`button`,children:[r&&n.useIcons?(0,G.jsx)(ic,{place:r}):(0,G.jsx)(rl,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:18}),(0,G.jsx)(Y_,{children:r?.name||e.name})]})}var V_=C.aside`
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

    &:not(:hover):not(:focus-within) ${()=>X_},
    &:not(:hover):not(:focus-within) ${()=>Z_} {
        display: none;
    }

    &:hover span,
    &:focus-within span {
        opacity: 1;
    }
`,H_=C.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,U_=C(H_)`
    margin-top: auto;
`,W_=C.div`
    display: flex;
    flex-direction: column;
`,G_=C.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${V_}:hover ${W_}:hover > &,
    ${V_}:focus-within ${W_}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,K_=C.div`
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
`,q_=C.button`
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
`,J_=C.span`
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
`,Y_=C.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,X_=C.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,Z_=C.span`
    display: block;
    width: 100%;
    height: 3px;
    margin-top: 1px;
    border-radius: 2px;
    background: rgba(148, 163, 184, 0.18);
    overflow: hidden;
`,Q_=C.span`
    display: block;
    width: ${({$used:e})=>Math.min(Math.max(e,0),1)*100}%;
    height: 100%;
    border-radius: 2px;
    background: ${({$tone:e})=>e};
`;function $_({tabs:e,onRestore:t,open:n,onOpenChange:r,shortcut:i=``}){let a=D(),o=Ip(),s=(0,V.useRef)(null),c=r;return(0,V.useEffect)(()=>{if(!n)return;let e=e=>{s.current?.contains(e.target)||c(!1)},t=()=>c(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[n]),(0,G.jsxs)(ev,{ref:s,children:[(0,G.jsx)(tv,{$active:n,"data-shortcut":i||void 0,onClick:()=>c(!n),title:a(`recently_closed_tabs`),type:`button`,children:(0,G.jsx)(Ci,{size:15})}),n&&(0,G.jsxs)(nv,{children:[(0,G.jsxs)(rv,{children:[(0,G.jsxs)(iv,{children:[(0,G.jsx)(Ci,{size:12}),a(`recently_closed_tabs`)]}),(0,G.jsx)(av,{onClick:()=>c(!1),title:a(`close`),type:`button`,children:(0,G.jsx)(Oi,{size:10})})]}),e.length===0?(0,G.jsx)(dv,{children:a(`no_recently_closed_tabs`)}):(0,G.jsx)(ov,{children:[...e].reverse().map((n,r)=>{let i=e.length-1-r,a=Mp(n);return(0,G.jsxs)(sv,{onClick:()=>{c(!1),t(i)},title:n,type:`button`,children:[(0,G.jsx)(Pp,{location:n}),(0,G.jsxs)(cv,{children:[(0,G.jsx)(lv,{children:o(n)}),(0,G.jsx)(uv,{children:a?o(n):n})]})]},`${i}-${n}`)})})]})]})}var ev=C.div`
    position: relative;
    display: flex;
`,tv=C.button`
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
`,nv=C.div`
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
    ${be}
`,rv=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,iv=C.span`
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
`,av=C.button`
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
`,ov=C.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
`,sv=C.button`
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
`,cv=C.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,lv=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,uv=C.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,dv=C.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`;function fv({tabs:e,groups:t,savedGroups:n,onSelect:r,onRestoreGroup:i,onOpenHistory:a,open:o,onOpenChange:s}){let c=D(),l=(0,V.useRef)(null),u=s;return(0,V.useEffect)(()=>{if(!o)return;let e=e=>{l.current?.contains(e.target)||u(!1)},t=()=>u(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[o]),(0,G.jsxs)(mv,{ref:l,children:[(0,G.jsx)(hv,{$active:o,onClick:()=>u(!o),title:c(`all_tabs`),type:`button`,children:(0,G.jsx)(wi,{size:15})}),o&&(0,G.jsxs)(gv,{children:[(0,G.jsxs)(_v,{children:[(0,G.jsxs)(vv,{children:[(0,G.jsx)(wi,{size:12}),c(`all_tabs`)]}),(0,G.jsx)(yv,{onClick:()=>u(!1),title:c(`close`),type:`button`,children:(0,G.jsx)(Oi,{size:10})})]}),(0,G.jsxs)(bv,{children:[(0,G.jsx)(xv,{children:c(`open_tabs`)}),e.map(e=>{let n=e.groupId?t.find(t=>t.id===e.groupId):void 0;return(0,G.jsxs)(Sv,{onClick:()=>{u(!1),r(e.id)},title:e.path||e.title,type:`button`,children:[(0,G.jsx)(Cv,{children:(0,G.jsx)(pv,{tab:e})}),(0,G.jsxs)(wv,{children:[(0,G.jsxs)(Tv,{children:[e.pinned&&(0,G.jsx)(Ev,{children:(0,G.jsx)(vi,{size:9})}),e.title]}),(0,G.jsxs)(Ov,{children:[n&&(0,G.jsxs)(kv,{children:[(0,G.jsx)(Av,{$color:n.color}),n.name]}),(0,G.jsx)(Dv,{children:e.path})]})]})]},e.id)}),(0,G.jsx)(xv,{children:c(`saved_groups`)}),n.length===0?(0,G.jsx)(Mv,{children:c(`no_closed_groups`)}):n.map((e,t)=>(0,G.jsxs)(Sv,{onClick:()=>{u(!1),i(t)},title:`${e.name} (${e.count})`,type:`button`,children:[(0,G.jsx)(Cv,{children:(0,G.jsx)(jv,{$color:e.color})}),(0,G.jsxs)(wv,{children:[(0,G.jsx)(Tv,{children:e.name}),(0,G.jsx)(Dv,{children:b(c,e.count,`k_1_item`,`count_items`)})]})]},`${e.name}-${t}`))]}),(0,G.jsxs)(Nv,{onClick:e=>{u(!1),a(e.ctrlKey||e.metaKey)},title:c(`history`),type:`button`,children:[(0,G.jsx)(Si,{size:14}),c(`history`)]})]})]})}function pv({tab:e}){switch(e.kind){case`home`:return(0,G.jsx)(oi,{size:13});case`settings`:return(0,G.jsx)(_i,{size:13});case`recycle`:return(0,G.jsx)(Ei,{size:13});case`gallery`:return(0,G.jsx)(Pi,{size:13});case`history`:return(0,G.jsx)(Si,{size:13});default:return e.archive?(0,G.jsx)(Li,{size:13}):(0,G.jsx)(si,{size:13})}}var mv=C.div`
    position: relative;
    display: flex;
`,hv=C.button`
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
`,gv=C.div`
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
    ${be}
`,_v=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,vv=C.span`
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
`,yv=C.button`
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
`,bv=C.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
`,xv=C.span`
    padding: 9px 12px 5px;
    font-size: 9px;
    font-weight: 600;
    color: var(--text-muted);
    letter-spacing: 0.08em;
    text-transform: uppercase;
`,Sv=C.button`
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
`,Cv=C.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-muted);
`,wv=C.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Tv=C.span`
    display: flex;
    align-items: center;
    gap: 5px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ev=C.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--accent-primary);
`,Dv=C.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ov=C.span`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,kv=C.span`
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 10px;
    white-space: nowrap;
`,Av=C.span`
    width: 7px;
    height: 7px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$color:e})=>e};
`,jv=C.span`
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
`,Mv=C.p`
    padding: 12px 12px 16px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Nv=C.button`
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
`,Pv=C.span`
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
`;function Fv({tasks:e,onClear:t,open:n,onOpenChange:r,shortcut:i=``}){let a=D(),o=(0,V.useRef)(null),s=e.filter(e=>e.state===`running`).length,c=e.length;return(0,V.useEffect)(()=>{if(!n)return;let e=e=>{o.current?.contains(e.target)||r(!1)},t=()=>r(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[n,r]),(0,G.jsxs)(Lv,{ref:o,children:[(0,G.jsxs)(Rv,{$active:n,"data-shortcut":i||void 0,onClick:()=>r(!n),title:s>0?b(a,s,`k_1_operation_running`,`count_operations_running`):a(`status_center`),type:`button`,children:[(0,G.jsx)(Ti,{size:13}),c>0&&(0,G.jsx)(Pv,{children:c>9?`9+`:c})]}),n&&(0,G.jsxs)(zv,{children:[(0,G.jsxs)(Bv,{children:[(0,G.jsxs)(Vv,{children:[(0,G.jsx)(Ti,{size:12}),a(`status_center`)]}),(0,G.jsxs)(Hv,{children:[(0,G.jsx)(Uv,{disabled:e.every(e=>e.state===`running`),onClick:t,type:`button`,children:a(`clear_finished`)}),(0,G.jsx)(Wv,{onClick:()=>r(!1),title:a(`close`),type:`button`,children:(0,G.jsx)(Oi,{size:10})})]})]}),e.length===0?(0,G.jsx)(Kv,{children:a(`no_operations_yet`)}):(0,G.jsx)(Gv,{children:e.map(e=>(0,G.jsx)(Iv,{task:e},e.id))})]})]})}function Iv({task:e}){let t=e.bytesTotal>0?e.bytesTotal:e.total,n=e.bytesTotal>0?e.bytesDone:e.done,r=t>0?Math.min(100,n/t*100):0,i=e.state===`running`;return(0,G.jsxs)(qv,{children:[(0,G.jsxs)(Jv,{children:[(0,G.jsx)(Yv,{$state:e.state,children:e.state===`done`?(0,G.jsx)(Di,{size:10}):e.state===`failed`?(0,G.jsx)(Oi,{size:10}):(0,G.jsx)(Xv,{})}),(0,G.jsx)(Zv,{title:e.label,children:e.label}),e.bytesTotal>0&&(0,G.jsxs)(Qv,{children:[h(e.bytesDone),` / `,h(e.bytesTotal)]}),e.bytesTotal===0&&e.total>0&&(0,G.jsxs)(Qv,{children:[e.done,` / `,e.total]})]}),i&&(0,G.jsx)($v,{children:(0,G.jsx)(ey,{$percent:r,$indeterminate:t===0})}),e.error&&(0,G.jsx)(ty,{children:e.error})]})}var Lv=C.div`
    position: relative;
    display: flex;
`,Rv=C.button`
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
`,zv=C.div`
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
    ${be}
`,Bv=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,Vv=C.span`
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
`,Hv=C.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,Uv=C.button`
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
`,Wv=C.button`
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
`,Gv=C.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
    padding: 4px;
`,Kv=C.p`
    margin: 0;
    padding: 24px 12px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,qv=C.div`
    padding: 8px;
    border-radius: var(--radius-md);
    transition: background 130ms ease;

    ${R}
    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,Jv=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,Yv=C.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$state:e})=>e===`failed`?`rgba(239, 68, 68, 0.18)`:e===`done`?`rgba(34, 197, 94, 0.16)`:`rgba(var(--accent-rgb), 0.18)`};
    color: ${({$state:e})=>e===`failed`?`#f87171`:e===`done`?`#4ade80`:`var(--accent-primary)`};
`,Xv=C.span`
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
`,Zv=C.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Qv=C.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,$v=C.div`
    height: 4px;
    margin: 7px 0 0 26px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
`,ey=C.div`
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
`,ty=C.p`
    margin: 5px 0 0 26px;
    color: #f87171;
    font-size: 10px;
    word-break: break-word;
`;async function ny(){if(!T.available)return[];try{return(await he.readBlock(`/history`)).rows.map(e=>{let t=iy(e.paths);return{id:Number(e.id),label:String(e.label),paths:t.length>0?t.split(``):[],at:Number(e.at),applied:Number(e.applied)!==0,restorable:Number(e.restorable)!==0}})}catch{return(await T.request(`fs.history.list`)).entries}}async function ry(e){return T.available?(await T.request(`fs.history.undoTo`,{id:e})).ok:!1}function iy(e){return typeof e==`string`?e:``}function ay({open:e,onOpenChange:t,shortcut:n=``}){let r=D(),[i,a]=(0,V.useState)([]),[o,s]=(0,V.useState)(!1),c=(0,V.useRef)(null),l=t,u=()=>void ny().then(a,()=>a([]));(0,V.useEffect)(()=>{if(!e)return;u();let t=window.setInterval(u,1e3),n=e=>{c.current?.contains(e.target)||l(!1)},r=()=>l(!1);return window.addEventListener(`pointerdown`,n),window.addEventListener(`blur`,r),()=>{window.clearInterval(t),window.removeEventListener(`pointerdown`,n),window.removeEventListener(`blur`,r)}},[e]);let d=async e=>{s(!0);try{await ry(e),u()}finally{s(!1)}};return(0,G.jsxs)(cy,{ref:c,children:[(0,G.jsx)(ly,{$active:e,"data-shortcut":n||void 0,onClick:()=>l(!e),title:r(`history`),type:`button`,children:(0,G.jsx)(Si,{size:14})}),e&&(0,G.jsxs)(uy,{children:[(0,G.jsxs)(dy,{children:[(0,G.jsxs)(fy,{children:[(0,G.jsx)(Si,{size:12}),r(`history`)]}),(0,G.jsx)(py,{onClick:()=>l(!1),title:r(`close`),type:`button`,children:(0,G.jsx)(Oi,{size:10})})]}),i.length===0?(0,G.jsx)(Sy,{children:r(`no_operations_yet`)}):(0,G.jsx)(my,{children:i.map(e=>(0,G.jsxs)(hy,{children:[(0,G.jsxs)(gy,{children:[(0,G.jsxs)(_y,{children:[(0,G.jsx)(sy,{label:e.label}),oy(r,e.label)]}),(0,G.jsx)(vy,{children:m(e.at)})]}),e.paths.length>0&&(0,G.jsxs)(yy,{title:e.paths.join(`
`),children:[e.paths.slice(0,3).join(` · `),e.paths.length>3?` +${e.paths.length-3}`:``]}),(0,G.jsx)(by,{children:(0,G.jsx)(xy,{disabled:!e.applied||!e.restorable||o,onClick:()=>void d(e.id),type:`button`,children:r(`undo`)})})]},e.id))})]})]})}function oy(e,t){if(t===`new_folder`)return e(`new_folder`);if(t===`new_file`)return e(`new_file`);if(t===`new_shortcut`)return e(`new_shortcut`);if(t===`paste_text`)return e(`paste_text`);if(t===`paste_image`)return e(`paste_image`);let n=t.match(/^(Move|Copy|Delete) (\d+) item\(s\)$/);if(n){let t=n[1],r=Number(n[2]);return e(t===`move`?`move_count_items`:t===`copy`?`copy_count_items`:`delete_count_items`,{count:r})}let r=t.match(/^Compress (.+)$/);if(r)return`${e(`compress`)} ${r[1]}`;let i=t.match(/^Rename (.+)$/);return i?`${e(`rename`)} ${i[1]}`:t}function sy({label:e}){return e.startsWith(`delete`)?(0,G.jsx)(Ei,{size:13}):e.startsWith(`move`)||e.startsWith(`copy`)?(0,G.jsx)(pa,{size:13}):e.startsWith(`rename`)?(0,G.jsx)(qi,{size:13}):e.startsWith(`compress`)?(0,G.jsx)(Li,{size:13}):e.startsWith(`new`)?(0,G.jsx)(pi,{size:13}):(0,G.jsx)(hi,{size:13})}var cy=C.div`
    position: relative;
    display: flex;
`,ly=C.button`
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
`,uy=C.div`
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
    ${be}
`,dy=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,fy=C.span`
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
`,py=C.button`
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
`,my=C.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
`,hy=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 12px;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);

    &:last-child {
        border-bottom: 0;
    }
`,gy=C.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
`,_y=C.span`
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
`,vy=C.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,yy=C.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,by=C.div`
    display: flex;
    justify-content: flex-end;
`,xy=C.button`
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
`,Sy=C.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,Cy=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(Cy||{}),wy=[0,1],Ty=[1,0],Ey=[2,3],Dy=[3,2],Oy={L:wy,M:Ty,Q:Ey,H:Dy},ky=/^\d*$/,Ay=/^[A-Z0-9 $%*+./:-]*$/,jy=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,My=1,Ny=40,Py=3,Fy=3,Iy=40,Ly=10,Ry=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],zy=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],By=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<My||e>Ny)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,Cy.Timing),this.setFunctionModule(e,6,e%2==0,Cy.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,Hy(r,e));this.setFunctionModule(8,7,Hy(r,6)),this.setFunctionModule(8,8,Hy(r,7)),this.setFunctionModule(7,8,Hy(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,Hy(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,Hy(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,Hy(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=Hy(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,Cy.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,Cy.Alignment)}setFunctionModule(e,t,n,r=Cy.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==rb(t,n))throw RangeError(`Invalid argument`);let r=zy[n[0]][t],i=Ry[n[0]][t],a=Math.floor(nb(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=ib(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=ab(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(nb(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=Hy(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?(r++,r===5?e+=Py:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*Iy),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*Iy}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?(r++,r===5?e+=Py:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*Iy),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*Iy}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=Fy)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*Ly,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function Vy(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function Hy(e,t){return!!(e>>>t&1)}var Uy=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},Wy=[1,10,12,14],Gy=[2,9,11,13],Ky=[4,8,16,16];function qy(e,t){return e[Math.floor((t+7)/17)+1]}function Jy(e){let t=[];for(let n of e)Vy(n,8,t);return new Uy(Ky,e.length,t)}function Yy(e){if(!Qy(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);Vy(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new Uy(Wy,e.length,t)}function Xy(e){if(!$y(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=jy.indexOf(e.charAt(n))*45;r+=jy.indexOf(e.charAt(n+1)),Vy(r,11,t)}return n<e.length&&Vy(jy.indexOf(e.charAt(n)),6,t),new Uy(Gy,e.length,t)}function Zy(e){return e===``?[]:Qy(e)?[Yy(e)]:$y(e)?[Xy(e)]:[Jy(tb(e))]}function Qy(e){return ky.test(e)}function $y(e){return Ay.test(e)}function eb(e,t){let n=0;for(let r of e){let e=qy(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function tb(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function nb(e){if(e<My||e>Ny)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function rb(e,t){return Math.floor(nb(e)/8)-Ry[t[0]][e]*zy[t[0]][e]}function ib(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=ob(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=ob(n,2)}return t}function ab(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=ob(t,e))}return n}function ob(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function sb(e,t,n=1,r=40,i=-1,a=!0){if(!(My<=n&&n<=r&&r<=Ny)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=rb(o,t)*8,i=eb(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[Ty,Ey,Dy])a&&s<=rb(o,e)*8&&(t=e);let c=[];for(let t of e){Vy(t.mode[0],4,c),Vy(t.numChars,qy(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=rb(o,t)*8;Vy(0,Math.min(4,l-c.length),c),Vy(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)Vy(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new By(o,t,u,i)}function cb(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?Zy(e):Array.isArray(e)?[Jy(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=sb(c,Oy[n],i,a,o,r),u=lb({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function lb(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=Cy.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}function ub(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function db(e,t={}){let n=cb(e,t),{pixelSize:r=10,whiteColor:i=`white`,blackColor:a=`black`}=t,o=n.size*r,s=n.size*r,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`,l=[];for(let e=0;e<n.size;e++)for(let t=0;t<n.size;t++){let i=t*r,a=e*r;n.data[e][t]&&l.push(`M${i},${a}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${ub(i)}" width="${s}" height="${o}"/>`,c+=`<path fill="${ub(a)}" d="${l.join(``)}"/>`,c+=`</svg>`,c}function fb({currentFolder:e,open:t,onOpenChange:r,shortcut:i=``}){let a=D(),[o,s]=(0,V.useState)(null),[c,l]=(0,V.useState)(!1),u=(0,V.useRef)(null),d=r;(0,V.useEffect)(()=>{if(!t)return;let e=()=>void Ll().then(s,()=>void 0);e();let n=window.setInterval(e,2500),r=e=>{u.current?.contains(e.target)||d(!1)},i=()=>d(!1);return window.addEventListener(`pointerdown`,r),window.addEventListener(`blur`,i),()=>{window.clearInterval(n),window.removeEventListener(`pointerdown`,r),window.removeEventListener(`blur`,i)}},[t]),(0,V.useEffect)(()=>{let e=()=>void Ll().then(s,()=>void 0);e();let t=window.setInterval(e,5e3);return()=>window.clearInterval(t)},[]);let f=async e=>{l(!0);try{s(await e())}finally{l(!1)}},p=o?.shares.some(t=>n(t.path,e))??!1;return(0,G.jsxs)(pb,{ref:u,children:[(0,G.jsxs)(mb,{$active:t,"data-shortcut":i||void 0,onClick:()=>d(!t),title:a(`share_folders`),type:`button`,children:[(0,G.jsx)(sa,{size:15}),o&&o.shares.length>0&&(0,G.jsx)(Pv,{children:o.shares.length>9?`9+`:o.shares.length})]}),t&&(0,G.jsxs)(hb,{children:[(0,G.jsxs)(gb,{children:[(0,G.jsxs)(_b,{children:[(0,G.jsx)(ga,{size:12}),a(`share`)]}),(0,G.jsx)(vb,{onClick:()=>d(!1),title:a(`close`),type:`button`,children:(0,G.jsx)(Oi,{size:10})})]}),(0,G.jsxs)(yb,{children:[(0,G.jsxs)(bb,{children:[(0,G.jsx)(ji,{size:15}),(0,G.jsxs)(`span`,{children:[(0,G.jsx)(`strong`,{children:o?.deviceName||a(`this_device`)}),(0,G.jsx)(Tb,{children:o?.fingerprint??``})]})]}),o?.shares.length===0&&(0,G.jsx)(Eb,{children:a(`no_folders_are_shared_yet`)}),o?.shares.map(e=>(0,G.jsxs)(Db,{children:[(0,G.jsxs)(Ob,{children:[(0,G.jsx)(kb,{title:e.path,children:e.name}),(0,G.jsx)(jb,{disabled:c,onClick:()=>void f(()=>zl(e.id)),title:a(`stop_sharing`),type:`button`,children:(0,G.jsx)(Oi,{size:10})})]}),(0,G.jsx)(Ab,{title:e.path,children:e.path}),(0,G.jsxs)(Mb,{children:[(0,G.jsxs)(Nb,{$active:e.mode===`client`,onClick:()=>void f(()=>Bl(e.id,`client`)),title:a(`only_paired_devices_can_open_this_folder_in_the_app`),type:`button`,children:[(0,G.jsx)(ji,{size:11}),a(`app`)]}),(0,G.jsxs)(Nb,{$active:e.mode===`web`,onClick:()=>void f(()=>Bl(e.id,`web`)),title:a(`any_device_with_a_browser_can_open_this_folder`),type:`button`,children:[(0,G.jsx)(la,{size:11}),a(`web`)]})]})]},e.id)),(0,G.jsxs)(Pb,{disabled:c||e.length===0||p,onClick:()=>void f(()=>Rl(e,`client`)),title:p?a(`this_folder_is_already_shared`):e,type:`button`,children:[(0,G.jsx)(pi,{size:12}),a(`share_this_folder`)]}),o?.webRunning&&(0,G.jsxs)(Fb,{children:[(0,G.jsxs)(Ib,{children:[(0,G.jsx)(la,{size:12}),a(`browser_access`)]}),(0,G.jsxs)(Sb,{children:[(0,G.jsx)(Cb,{children:o.urls.map(e=>(0,G.jsx)(Lb,{onClick:()=>void j(e),type:`button`,children:e},e))}),o.preferredUrl&&(0,G.jsx)(xb,{value:o.preferredUrl})]}),(0,G.jsx)(Tb,{children:a(`open_one_of_these_addresses_on_any_device_on_the_same_network`)})]})]})]})]})}var pb=C.div`
    position: relative;
    display: flex;
`,mb=C.button`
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
`,hb=C.div`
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
    ${be}
`,gb=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,_b=C.span`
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
`,vb=C.button`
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
`,yb=C.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-height: 0;
    overflow-y: auto;
    padding: 10px 12px 14px;
`,bb=C.div`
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
`;function xb({value:e}){let t=D(),n=(0,V.useMemo)(()=>db(e,{ecc:`M`,border:2,pixelSize:4,blackColor:`#000000`,whiteColor:`#ffffff`}),[e]);return(0,G.jsx)(wb,{dangerouslySetInnerHTML:{__html:n},role:`img`,title:t(`scan_the_code_to_open_this_share_on_a_phone`)})}var Sb=C.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,Cb=C.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,wb=C.div`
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
`,Tb=C.small`
    color: var(--text-muted);
    font-size: 10px;
    overflow-wrap: anywhere;
`,Eb=C.p`
    padding: 16px 8px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,Db=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--bg-rgb), 0.34);
`,Ob=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,kb=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ab=C.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,jb=C.button`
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
`,Mb=C.div`
    display: flex;
    gap: 4px;
    margin-top: 3px;
`,Nb=C.button`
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
`,Pb=C.button`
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
`,Fb=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-top: 4px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--accent-rgb), 0.06);
`,Ib=C.span`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,Lb=C.button`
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
`;function Rb(){let e=D();return(0,G.jsx)(zb,{title:e(`always_applies_to_every_folder`),children:e(`global`)})}var zb=C.span`
    padding: 1px 6px;
    border: 1px solid rgba(148, 163, 184, 0.4);
    border-radius: 999px;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 400;
    letter-spacing: 0.04em;
    text-transform: none;
    color: var(--text-muted);
`;function Bb({view:e,onChange:t,onColumns:n,showImages:r,onShowImages:i,disabled:a,open:o,onOpenChange:s,shortcut:c=``}){let l=D(),[u,d]=(0,V.useState)(!1),f=o??u,p=s??d,m=(0,V.useRef)(null);(0,V.useEffect)(()=>{if(!f)return;let e=()=>p(!1),t=e=>{m.current?.contains(e.target)||p(!1)},n=e=>{e.key===`Escape`&&p(!1)};return window.addEventListener(`pointerdown`,t),window.addEventListener(`blur`,e),window.addEventListener(`keydown`,n),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`blur`,e),window.removeEventListener(`keydown`,n)}},[f]),(0,V.useEffect)(()=>{a&&p(!1)},[a]);let h=e.columns,g=e=>{let t=new Set(h);t.has(e)?t.delete(e):t.add(e);let r=_u.map(e=>e.id).filter(e=>t.has(e));t.has(`linkTarget`)&&r.push(`linkTarget`),n(r)};return(0,G.jsxs)(Vb,{ref:m,children:[(0,G.jsx)(Hb,{$active:f,"data-shortcut":c||void 0,disabled:a,onClick:()=>p(!f),title:l(`view`),type:`button`,children:e.mode===`grid`?(0,G.jsx)(bi,{size:14}):(0,G.jsx)(yi,{size:14})}),f&&(0,G.jsxs)(Ub,{children:[(0,G.jsxs)(Wb,{children:[(0,G.jsx)(ya,{size:11}),l(`view`)]}),(0,G.jsxs)(Kb,{children:[(0,G.jsxs)(qb,{$on:e.mode===`list`,onClick:()=>t({mode:`list`}),type:`button`,children:[(0,G.jsx)(yi,{size:12}),` `,l(`list`)]}),(0,G.jsxs)(qb,{$on:e.mode===`grid`,onClick:()=>t({mode:`grid`}),type:`button`,children:[(0,G.jsx)(bi,{size:12}),` `,l(`grid`)]})]}),(0,G.jsxs)(Wb,{children:[(0,G.jsx)(yi,{size:11}),l(`list_icon_size`)]}),(0,G.jsxs)(Jb,{children:[(0,G.jsx)(`input`,{"aria-label":l(`list_icon_size`),max:48,min:16,onChange:e=>t({iconSize:Number(e.target.value)}),step:2,type:`range`,value:e.iconSize}),(0,G.jsxs)(Yb,{children:[e.iconSize,`px`]})]}),(0,G.jsxs)(Wb,{children:[(0,G.jsx)(bi,{size:11}),l(`grid_size`)]}),(0,G.jsxs)(Jb,{children:[(0,G.jsx)(`input`,{"aria-label":l(`grid_size`),max:260,min:100,onChange:e=>t({gridSize:Number(e.target.value)}),step:4,type:`range`,value:e.gridSize}),(0,G.jsxs)(Yb,{children:[e.gridSize,`px`]})]}),(0,G.jsxs)(Wb,{children:[(0,G.jsx)(va,{size:11}),l(`columns`),(0,G.jsx)(Rb,{}),(0,G.jsx)(Gb,{onClick:()=>window.dispatchEvent(new Event(`yafm.reset-column-widths`)),title:l(`reset_column_widths`),type:`button`,children:l(`reset_widths`)})]}),_u.map(e=>(0,G.jsxs)(Xb,{children:[(0,G.jsx)(`input`,{checked:h.includes(e.id),onChange:()=>g(e.id),type:`checkbox`}),(0,G.jsx)(`span`,{children:l(e.label)})]},e.id)),(0,G.jsxs)(Xb,{children:[(0,G.jsx)(`input`,{checked:h.includes(`linkTarget`),onChange:()=>g(`linkTarget`),type:`checkbox`}),(0,G.jsx)(`span`,{children:l(`link_target_after_the_name`)})]}),(0,G.jsxs)(Wb,{children:[(0,G.jsx)(ki,{size:11}),l(`preview_panel`),(0,G.jsx)(Rb,{})]}),(0,G.jsxs)(Xb,{children:[(0,G.jsx)(`input`,{checked:r,onChange:()=>i(!r),type:`checkbox`}),(0,G.jsx)(`span`,{children:l(`preview_under_the_list`)})]})]})]})}var Vb=C.div`
    position: relative;
    display: flex;
    height: 100%;
`,Hb=C.button`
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
`,Ub=C.div`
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
`,Wb=C.div`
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
`,Gb=C.button`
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
`,Kb=C.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,qb=C.button`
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
`,Jb=C.div`
    display: flex;
    align-items: center;
    gap: 8px;

    input {
        flex: 1;
        accent-color: var(--accent-primary);
    }
`,Yb=C.span`
    min-width: 34px;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
    text-align: right;
`,Xb=C.label`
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
`,Zb=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,G.jsx)(`path`,{d:`M6.5 2 3.5 5l3 3`})}),Qb=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,G.jsx)(`path`,{d:`M3.5 2 6.5 5l-3 3`})}),$b=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.3,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,G.jsx)(`path`,{d:`m2 2 6 6M8 2 2 8`})}),ex=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,strokeLinecap:`round`,...e,children:(0,G.jsx)(`path`,{d:`M2 5h6`})}),tx=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:(0,G.jsx)(`rect`,{height:6,width:6,x:2,y:2})}),nx=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:[(0,G.jsx)(`rect`,{height:6,width:6,x:3,y:1}),(0,G.jsx)(`rect`,{height:6,width:6,x:1,y:3})]});function rx({tabs:e,activeId:t,closedTabs:n,onRestoreClosed:r,onSelect:i,onClose:a,onNewTab:o,onReorder:s,onTransferToTab:c,view:l,onViewChange:u,onColumns:d,showImages:f,onShowImages:p,tasks:m,onClearTasks:h,activityOpen:g,onActivityOpenChange:_,panel:v,onPanelChange:y,trayCount:b,trayVisible:x,onToggleTray:S,split:C,canSplit:w,onToggleSplit:T,details:E,canDetails:k,onToggleDetails:ee,shortcuts:A,currentFolder:te,groups:ne=[],selectedTabs:re,onToggleGroup:ie,onTabContextMenu:ae,onGroupContextMenu:j,onTabSelect:oe,onReorderGroup:se,onReorderToEnd:ce,onReorderGroupToEnd:le,savedGroups:ue=[],onRestoreSavedGroup:de,onOpenHistory:fe}){let pe=D(),me=O(),he=M(),[N,ge]=(0,V.useState)({left:!1,right:!1}),[_e,P]=(0,V.useState)(null),[F,ve]=(0,V.useState)(null),[I,ye]=(0,V.useState)(null),[be,xe]=(0,V.useState)(null),[Se,Ce]=(0,V.useState)(`before`),we=(0,V.useRef)(null),L=(0,V.useRef)(null),Te=(0,V.useRef)(null),Ee=(0,V.useCallback)(()=>{let e=L.current;if(!e)return;let t=e.scrollLeft>1,n=e.scrollLeft+e.clientWidth<e.scrollWidth-1;ge(e=>e.left===t&&e.right===n?e:{left:t,right:n})},[]);(0,V.useEffect)(()=>{Ee();let e=L.current;if(!e)return;let t=new ResizeObserver(Ee);return t.observe(e),()=>t.disconnect()},[Ee,e.length]),(0,V.useEffect)(()=>()=>{we.current&&window.clearTimeout(we.current.timer)},[]),(0,V.useEffect)(()=>{Te.current?.scrollIntoView({behavior:`smooth`,block:`nearest`,inline:`nearest`})},[t]);let De=e=>L.current?.scrollBy({left:e,behavior:`smooth`}),Oe=()=>{we.current&&window.clearTimeout(we.current.timer),we.current=null,xe(null)},ke=(0,V.useRef)(void 0),Ae=()=>{window.clearTimeout(ke.current),ke.current=void 0,ye(null)},je=()=>{window.clearTimeout(ke.current),ke.current=window.setTimeout(()=>ye(null),160)},Me=()=>{window.clearTimeout(ke.current),ke.current=void 0},Ne=(e,t)=>{if(!e.collapsed)return;let n=t.getBoundingClientRect();ye({id:e.id,left:Math.max(8,Math.min(n.left,window.innerWidth-288)),top:n.bottom+5})};(0,V.useEffect)(()=>()=>window.clearTimeout(ke.current),[]),(0,V.useEffect)(()=>{I&&!ne.find(e=>e.id===I.id)?.collapsed&&ye(null)},[ne,I]);let Pe=e=>e.groupId?ne.find(t=>t.id===e.groupId):void 0,Fe=[],Ie=new Map;for(let n of e){let e=Pe(n);if(!e){Fe.push({kind:`tab`,tab:n});continue}let r=Ie.get(e.id);r||(r={kind:`group`,group:e,tabs:[]},Ie.set(e.id,r),Fe.push(r)),e.collapsed&&n.id!==t||r.tabs.push(n)}let Le=e=>(0,G.jsxs)(bx,{$active:e.id===t,$dragging:_e===e.id,$dropTarget:be===e.id,$dropAfter:Se===`after`,$pinned:!!e.pinned,$selected:re?.has(e.id)??!1,$split:!!e.split,draggable:!0,onDragEnter:t=>{if(!ol(t.dataTransfer)||!ix(e)||(t.preventDefault(),we.current?.id===e.id))return;Oe(),xe(e.id);let n=window.setTimeout(()=>{i(e.id),we.current=null},500);we.current={id:e.id,timer:n}},onDragLeave:t=>{let n=t.relatedTarget;n instanceof Node&&t.currentTarget.contains(n)||(we.current?.id===e.id||be===e.id)&&Oe()},onDragEnd:()=>{P(null),Oe()},onDragOver:t=>{if(F||_e){if(e.id!==_e&&e.groupId!==F){let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2?`after`:`before`;(be!==e.id||Se!==r)&&(xe(e.id),Ce(r))}t.preventDefault()}else ol(t.dataTransfer)&&ix(e)&&(t.preventDefault(),t.dataTransfer.dropEffect=t.ctrlKey?`copy`:`move`)},onDragStart:()=>P(e.id),onDrop:t=>{t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2;if(F)se?.(F,e.id,r),ve(null);else if(_e)s(_e,e.id,r,e.groupId??null);else if(ix(e)&&ol(t.dataTransfer)){let{paths:n,move:r}=sl(t);n.length>0&&(i(e.id),c(n,e.path,!t.ctrlKey&&r))}P(null),Oe()},onClick:t=>{oe?oe(e.id,t):i(e.id)},onContextMenu:t=>{t.preventDefault(),ae?.(e.id,t.clientX,t.clientY)},ref:e.id===t?Te:void 0,title:e.path||e.title,type:`button`,children:[(0,G.jsx)(ax,{tab:e}),!e.pinned&&(0,G.jsx)(xx,{children:e.title}),!e.pinned&&e.partner&&(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(Sx,{children:`|`}),(0,G.jsx)(ox,{place:e.partner.place}),(0,G.jsx)(xx,{children:e.partner.title})]}),!e.pinned&&(0,G.jsx)(Cx,{"data-shortcut":W(A.closeTab),onClick:t=>{t.stopPropagation(),a(e.id)},title:pe(`close_tab`),children:(0,G.jsx)($b,{})})]},e.id);return(0,G.jsxs)(sx,{children:[(0,G.jsx)(cx,{children:(0,G.jsx)(ji,{size:19})}),(0,G.jsxs)(lx,{children:[N.left&&(0,G.jsx)(yx,{onClick:()=>De(-180),title:pe(`scroll_tabs_left`),type:`button`,children:(0,G.jsx)(Zb,{})}),(0,G.jsx)(ux,{onScroll:Ee,onWheel:e=>{let t=L.current;!t||t.scrollWidth<=t.clientWidth||t.scrollBy({left:e.deltaY||e.deltaX,behavior:`smooth`})},ref:L,children:Fe.map(t=>t.kind===`group`?(0,G.jsxs)(dx,{$color:t.group.color,children:[(0,G.jsxs)(fx,{$collapsed:t.group.collapsed,draggable:!0,onClick:()=>{Ae(),ie?.(t.group.id)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),Ae(),j?.(t.group.id,e.clientX,e.clientY)},onDragEnd:()=>ve(null),onDragOver:e=>{(F&&F!==t.group.id||_e)&&e.preventDefault()},onDragStart:e=>{ve(t.group.id),e.dataTransfer.effectAllowed=`move`},onDrop:n=>{let r=e.filter(e=>e.groupId===t.group.id),i=n.currentTarget.getBoundingClientRect(),a=n.clientX>i.left+i.width/2,o=a?r[r.length-1]:r[0];if(F){if(F===t.group.id)return;n.preventDefault(),o&&se?.(F,o.id,a),ve(null)}else _e&&!r.some(e=>e.id===_e)&&(n.preventDefault(),o&&s(_e,o.id,a,t.group.id),P(null))},onPointerEnter:e=>Ne(t.group,e.currentTarget),onPointerLeave:je,title:t.group.collapsed?pe(`expand_group`):pe(`collapse_group`),type:`button`,children:[(0,G.jsx)(px,{style:{background:t.group.color}}),(0,G.jsx)(mx,{children:t.group.name}),(0,G.jsx)(hx,{children:t.group.count}),(0,G.jsx)(gx,{$collapsed:t.group.collapsed,children:(0,G.jsx)(Qb,{})})]}),t.tabs.map(Le)]},`group-${t.group.id}`):Le(t.tab))}),N.right&&(0,G.jsx)(yx,{onClick:()=>De(180),title:pe(`scroll_tabs_right`),type:`button`,children:(0,G.jsx)(Qb,{})}),(0,G.jsx)(Tx,{"data-shortcut":W(A.newTab),onClick:o,title:pe(`new_tab`),type:`button`,children:(0,G.jsx)(pi,{size:13})}),(0,G.jsx)(wx,{onDragOver:e=>{(_e||F)&&e.preventDefault()},onDrop:e=>{(_e||F)&&(e.preventDefault(),F?(le?.(F),ve(null)):_e&&(ce?.(_e),P(null)))}})]}),I&&(()=>{let t=ne.find(e=>e.id===I.id),n=t?e.filter(e=>e.groupId===t.id):[];return!t||n.length===0?null:(0,ho.createPortal)((0,G.jsx)(_x,{onPointerEnter:Me,onPointerLeave:je,style:{left:I.left,top:I.top},children:n.map(e=>(0,G.jsxs)(vx,{onClick:()=>{Ae(),i(e.id)},type:`button`,children:[(0,G.jsx)(ax,{tab:e}),(0,G.jsx)(`span`,{children:e.title})]},e.id))}),document.body)})(),(0,G.jsx)(Ex,{...he}),(0,G.jsxs)(Dx,{children:[(0,G.jsx)(kx,{$active:C,"data-shortcut":W(A.splitView),disabled:!w,onClick:T,title:pe(C?`close_split_view`:`split_view`),type:`button`,children:(0,G.jsx)(va,{size:15})}),(0,G.jsx)(kx,{$active:E,"data-shortcut":W(A.detailsPanel),disabled:!k,onClick:ee,title:pe(E?`hide_details_panel`:`show_details_panel`),type:`button`,children:(0,G.jsx)(ya,{size:15})}),(0,G.jsxs)(Ox,{$active:x,"data-shortcut":W(A.fileTray),onClick:S,title:pe(x?`hide_file_tray`:`show_file_tray`),type:`button`,children:[(0,G.jsx)(ca,{size:14}),b>0&&(0,G.jsx)(Pv,{children:b>9?`9+`:b})]}),(0,G.jsx)(fv,{tabs:e,groups:ne,savedGroups:ue,onSelect:e=>i(e),onRestoreGroup:e=>de?.(e),onOpenHistory:e=>fe?.(e),open:v===`tabs`,onOpenChange:e=>y(e?`tabs`:null)}),(0,G.jsx)($_,{onRestore:r,tabs:n,open:v===`closedTabs`,onOpenChange:e=>y(e?`closedTabs`:null),shortcut:W(A.closedTabsPanel)}),(0,G.jsx)(ay,{open:v===`history`,onOpenChange:e=>y(e?`history`:null),shortcut:W(A.historyPanel)}),(0,G.jsx)(fb,{currentFolder:te,open:v===`share`,onOpenChange:e=>y(e?`share`:null),shortcut:W(A.sharePanel)}),(0,G.jsx)(Fv,{tasks:m,onClear:h,open:g,onOpenChange:_,shortcut:W(A.statusCenter)}),(0,G.jsx)(Bb,{disabled:e.find(e=>e.id===t)?.kind!==`files`,onChange:u,onColumns:d,onShowImages:p,showImages:f,view:l,open:v===`view`,onOpenChange:e=>y(e?`view`:null),shortcut:W(A.viewMenu)}),(0,G.jsx)(Ax,{onClick:me.minimize,title:pe(`minimize`),type:`button`,children:(0,G.jsx)(ex,{})}),(0,G.jsx)(Ax,{onClick:me.toggleMaximize,title:me.maximized?pe(`restore`):pe(`maximize`),type:`button`,children:me.maximized?(0,G.jsx)(nx,{}):(0,G.jsx)(tx,{})}),(0,G.jsx)(jx,{onClick:me.close,title:pe(`close`),type:`button`,children:(0,G.jsx)($b,{})})]})]})}function ix(e){return e.kind===`files`&&(!y(e.path)||x(e.path))}function ax({tab:e}){switch(e.kind){case`home`:return(0,G.jsx)(oi,{size:13});case`settings`:return(0,G.jsx)(_i,{size:13});case`recycle`:return(0,G.jsx)(Ei,{size:13});default:return e.archive?(0,G.jsx)(Li,{size:13}):(0,G.jsx)(ox,{place:e.place})}}function ox({place:e}){return e?(0,G.jsx)(ic,{place:e,size:13}):(0,G.jsx)(si,{size:13})}var sx=C.header`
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
`,cx=C.span`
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
`,lx=C.div`
    display: flex;
    align-items: flex-end;
    gap: 4px;
    min-width: 0;
    flex: 0 1 auto;
    margin-left: 10px;
    padding-top: 5px;
`,ux=C.div`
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
`,dx=C.div`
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
`,fx=C.button`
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
`,px=C.span`
    width: 8px;
    height: 8px;
    flex-shrink: 0;
    border-radius: 50%;
`,mx=C.span`
    max-width: 92px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,hx=C.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,gx=C.span`
    display: grid;
    place-items: center;
    transform: rotate(${({$collapsed:e})=>e?`0deg`:`90deg`});
    transition: transform 120ms ease;

    svg {
        width: 9px;
        height: 9px;
        stroke-width: 1.4;
    }
`,_x=C.div`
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
    ${Ve}
`,vx=C.button`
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
`,yx=C.button`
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
`,bx=C.button`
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
`,xx=C.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Sx=C.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    opacity: 0.7;
`,Cx=C.span`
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
`,wx=C.div`
    flex: 1;
    min-width: 12px;
    align-self: stretch;
`,Tx=C.button`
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
`,Ex=C.div`
    flex: 1;
    min-width: 28px;
`,Dx=C.div`
    display: flex;
    flex-shrink: 0;
`,Ox=C.button`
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
`,kx=C.button`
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
`,Ax=C.button`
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
`,jx=C(Ax)`
    &:hover {
        background: #e81123;
        color: #fff;
    }
`;function Mx(){let[e,t]=(0,V.useState)(null),n=(0,V.useRef)(null),r=(0,V.useRef)(void 0);return(0,V.useEffect)(()=>{let e=()=>{window.clearTimeout(r.current),r.current=void 0},i=()=>{e(),n.current=null,t(null)},a=e=>{let t=e.getAttribute(`title`);t!==null&&(e.setAttribute(`data-tooltip`,t),e.removeAttribute(`title`))},o=e=>{a(e),e.querySelectorAll(`[title]`).forEach(a)},s=new MutationObserver(e=>{for(let t of e)t.type===`attributes`?t.target instanceof Element&&a(t.target):t.addedNodes.forEach(e=>{e instanceof Element&&o(e)})});s.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:[`title`],childList:!0}),document.querySelectorAll(`[title]`).forEach(a);let c=e=>e instanceof Element?e.closest(`[data-tooltip]`):null,l=(i,a)=>{let o=i.getAttribute(`data-tooltip`)??``;if(o.length===0)return;let s=i.dataset.shortcut??``;n.current=i;let c=()=>{if(n.current!==i)return;let e=i.getBoundingClientRect();t({text:o,shortcut:s,center:e.left+e.width/2,top:e.top,bottom:e.bottom})};e(),a?c():r.current=window.setTimeout(c,350)},u=e=>{let t=c(e.target);t!==n.current&&(i(),t&&l(t,!1))},d=e=>{let t=n.current;t&&(e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||i())},f=e=>{let t=c(e.target);t&&t!==n.current&&(i(),l(t,!0))},p=()=>i();return window.addEventListener(`pointerover`,u),window.addEventListener(`pointerout`,d),window.addEventListener(`focusin`,f),window.addEventListener(`focusout`,p),window.addEventListener(`pointerdown`,i,!0),window.addEventListener(`blur`,i),window.addEventListener(`scroll`,i,!0),window.addEventListener(`resize`,i),()=>{s.disconnect(),i(),window.removeEventListener(`pointerover`,u),window.removeEventListener(`pointerout`,d),window.removeEventListener(`focusin`,f),window.removeEventListener(`focusout`,p),window.removeEventListener(`pointerdown`,i,!0),window.removeEventListener(`blur`,i),window.removeEventListener(`scroll`,i,!0),window.removeEventListener(`resize`,i)}},[]),e?(0,ho.createPortal)((0,G.jsx)(Nx,{tooltip:e}),document.body):null}function Nx({tooltip:e}){let t=(0,V.useRef)(null),[n,r]=(0,V.useState)(()=>Math.max(8,e.center-120)),[i,a]=(0,V.useState)(()=>e.bottom+6);return(0,V.useLayoutEffect)(()=>{let n=t.current;if(!n)return;let i=n.getBoundingClientRect(),o=Math.max(8,window.innerWidth-i.width-8),s=e.bottom+6;r(Math.max(8,Math.min(e.center-i.width/2,o))),a(s+i.height<=window.innerHeight-8?s:Math.max(8,e.top-i.height-6))},[e]),(0,G.jsxs)(Px,{ref:t,role:`tooltip`,style:{left:n,top:i},children:[(0,G.jsx)(Fx,{children:e.text}),e.shortcut&&(0,G.jsx)(Ix,{children:e.shortcut})]})}var Px=C.div`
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
    ${R}
`,Fx=C.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 11px;
    line-height: 1.45;
`,Ix=C.kbd`
    flex-shrink: 0;
    padding: 2px 6px;
    border: 1px solid var(--border-color-hover);
    border-radius: 4px;
    background: var(--bg-input);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    white-space: nowrap;
`,Lx=[{id:`ui`,label:`interface`,sample:`Yet Another File Manager`,variable:`--font-sans`,fallback:`Inter`},{id:`title`,label:`titles`,sample:`Overview · Settings`,variable:`--font-title`,fallback:`interface`},{id:`names`,label:`file_names`,sample:`holiday-photo.jpg`,variable:`--font-names`,fallback:`interface`},{id:`details`,label:`details_panel`,sample:`Size · Modified · Attributes`,variable:`--font-details`,fallback:`interface`},{id:`path`,label:`address_bar`,sample:`C:\\Users\\me\\Documents`,variable:`--font-path`,fallback:`monospace`},{id:`mono`,label:`monospace`,sample:`const answer = 42;`,variable:`--font-mono`,fallback:`JetBrains Mono`},{id:`preview`,label:`text_preview`,sample:`The quick brown fox jumps over the lazy dog.`,variable:`--font-preview`,fallback:`monospace`}];function Rx(e){return`"${e.replaceAll(`"`,``)}"`}function zx(e){let t=document.documentElement.style;for(let n of Lx){let r=e?.[n.id]?.trim();r?t.setProperty(n.variable,`${Rx(r)}, var(--font-cjk)`):t.removeProperty(n.variable)}}async function Bx(){return T.available?(await T.request(`app.fonts`)).fonts??[]:[]}function Vx({deviceName:e,code:t,onAccept:n,onReject:r}){let i=D(),a=(0,V.useRef)(null);return(0,V.useEffect)(()=>{a.current?.focus();let e=e=>{e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[n,r]),(0,ho.createPortal)((0,G.jsx)(Hx,{children:(0,G.jsxs)(Ux,{role:`alertdialog`,"aria-modal":`true`,children:[(0,G.jsxs)(Wx,{children:[(0,G.jsx)(sa,{size:15}),i(`pair_for_sharing`)]}),(0,G.jsx)(Gx,{children:i(`device_wants_to_pair_with_this_device_for_sharing_folders`,{device:e})}),(0,G.jsx)(Kx,{children:t}),(0,G.jsx)(qx,{children:i(`check_that_the_other_device_shows_the_same_code_before_accepting`)}),(0,G.jsxs)(Jx,{children:[(0,G.jsx)(Yx,{onClick:r,type:`button`,children:i(`reject`)}),(0,G.jsx)(Xx,{onClick:n,ref:a,type:`button`,children:i(`accept`)})]})]})}),document.body)}var Hx=C.div`
    position: fixed;
    inset: 0;
    z-index: 4500;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.68);
    backdrop-filter: blur(6px);
    ${R}
`,Ux=C.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(420px, 92vw);
    padding: 18px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-elevated);
    box-shadow: var(--shadow-panel);
    ${Re}
`,Wx=C.h2`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;

    svg {
        color: var(--accent-primary);
    }
`,Gx=C.p`
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.6;
`,Kx=C.div`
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
`,qx=C.p`
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,Jx=C.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 4px;
`,Yx=C.button`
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
`,Xx=C(Yx)`
    border-color: transparent;
    background: var(--accent-primary);
    color: #fff;

    &:hover {
        background: var(--accent-primary);
        color: #fff;
        filter: brightness(1.08);
    }
`,Zx=new Map;function Qx(e,t){let n=[],r=t;for(;r&&r!==e;){let e=r.parentElement;if(!e)return``;n.push(`${r.tagName}:${Array.prototype.indexOf.call(e.children,r)}`),r=e}return n.reverse().join(`/`)}function $x(e,t){if(t.length===0)return null;let n=e;for(let e of t.split(`/`)){let[t,r]=e.split(`:`),i=n?.children[Number(r)];if(!i||i.tagName!==t)return null;n=i}return n instanceof HTMLElement?n:null}function eS(e,t,n){if(!(t instanceof HTMLElement)||!e.contains(t))return;let r=Qx(e,t);if(r.length===0)return;let i=Zx.get(n);i||(i=new Map,Zx.set(n,i)),t.scrollTop===0&&t.scrollLeft===0?i.delete(r):i.set(r,{top:t.scrollTop,left:t.scrollLeft})}function tS(e){Zx.delete(e)}function nS(e,t){let n=Zx.get(t);if(!n||n.size===0)return()=>void 0;let r=new Map(n),i=new Set,a=Date.now()+15e3,o=!1,s=()=>{o=!0;for(let e of i)window.clearTimeout(e);i.clear(),e.removeEventListener(`wheel`,s,!0),e.removeEventListener(`pointerdown`,s,!0),e.removeEventListener(`touchstart`,s,!0),e.removeEventListener(`keydown`,s,!0)},c=()=>{if(o)return;let t=!1;for(let[n,i]of r){let r=$x(e,n);if(!r){t=!0;continue}let a=Math.max(0,r.scrollHeight-r.clientHeight),o=Math.min(i.top,a);Math.abs(r.scrollTop-o)>1&&(r.scrollTop=o),i.left>0&&(r.scrollLeft=i.left),a<i.top&&(t=!0)}if(t&&Date.now()<a){let e=window.setTimeout(()=>{i.delete(e),c()},250);i.add(e)}};return e.addEventListener(`wheel`,s,{capture:!0,passive:!0}),e.addEventListener(`pointerdown`,s,{capture:!0,passive:!0}),e.addEventListener(`touchstart`,s,{capture:!0,passive:!0}),e.addEventListener(`keydown`,s,!0),c(),s}var rS=C.button`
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
`,iS=C.span`
    width: 1px;
    height: 20px;
    margin: 0 3px;
    background: var(--border-color);
`,aS=`modulepreload`,oS=function(e){return`/`+e},sS={},cS=function(e){return e.pathname.endsWith(`.css`)},lS=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},uS=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=oS(t,n);let r=s(t),i=cS(r);return lS(sS,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:aS,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},dS=(0,V.lazy)(()=>uS(()=>import(`./OverviewView-DQz7GqQa.js`).then(e=>e.n).then(e=>({default:e.OverviewView})),__vite__mapDeps([0,1,2,3,4,5,6]))),fS=(0,V.lazy)(()=>uS(()=>import(`./SettingsView-a3r-zWDv.js`).then(e=>({default:e.SettingsView})),__vite__mapDeps([7,1,3,4,2,5]))),pS=(0,V.lazy)(()=>uS(()=>import(`./GalleryView-Dmo2iimr.js`).then(e=>e.n).then(e=>({default:e.GalleryView})),__vite__mapDeps([8,1,3,4,2]))),mS=(0,V.lazy)(()=>uS(()=>import(`./RecycleView-BLVO-IAT.js`).then(e=>({default:e.RecycleView})),__vite__mapDeps([9,1,3,4,2,5]))),hS=(0,V.lazy)(()=>uS(()=>import(`./HistoryView-D0JDYHMX.js`).then(e=>({default:e.HistoryView})),__vite__mapDeps([10,1,3,4,2,6]))),gS=0,_S=new Set;function vS(e){_S.add(e),T.send({type:`app.navigate.done`,payload:{path:e}})}var yS=20,bS=[`#4f8cff`,`#a855f7`,`#ec4899`,`#ef4444`,`#f59e0b`,`#22c55e`,`#14b8a6`,`#94a3b8`],xS=[`blue`,`purple`,`pink`,`red`,`orange`,`yellow`,`green`,`teal`];function SS(){return`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}var CS=4e3,wS=2e4,TS=[{value:`0`,label:`auto`},{value:`932`,label:`japanese_cp932`},{value:`936`,label:`simplified_chinese_cp936`},{value:`950`,label:`traditional_chinese_cp950`},{value:`949`,label:`korean_cp949`},{value:`1252`,label:`western_cp1252`},{value:`1250`,label:`central_european_cp1250`},{value:`1251`,label:`cyrillic_cp1251`},{value:`866`,label:`russian_dos_cp866`},{value:`1254`,label:`turkish_cp1254`},{value:`1253`,label:`greek_cp1253`},{value:`1256`,label:`arabic_cp1256`},{value:`1255`,label:`hebrew_cp1255`},{value:`1257`,label:`baltic_cp1257`},{value:`874`,label:`thai_cp874`},{value:`65001`,label:`utf_8`}];function ES(e){return e.history[e.index]??jp(`home`)}function DS(e){return Mp(ES(e))??`files`}function OS(e){let t=ES(e);return Mp(t)?``:e.listing?.path||t}function kS(e){let t=e.tabs.find(t=>t.id===e.activeId);return e.activePane!==`secondary`||!t?.splitWith||DS(t)!==`files`?e.activeId:e.tabs.find(e=>e.id===t.splitWith)?.id??e.activeId}function AS(e){return{x:Math.max(0,Math.min(e.x,window.innerWidth-320)),y:Math.max(38,Math.min(e.y,window.innerHeight-100))}}function jS(e,t){return{mode:e.view?.mode??t.mode,iconSize:e.view?.iconSize||t.iconSize||ke().iconSize,gridSize:e.view?.gridSize||t.gridSize||ke().gridSize,sort:e.view?.sort??ke().sort,sortDescending:e.view?.sortDescending??ke().sortDescending,columns:t.columns??ke().columns??[]}}function MS(e=jp(`home`)){return gS+=1,{id:`tab-${gS}`,listing:null,loading:!Mp(e),error:null,history:[e],index:0,fresh:!0,view:null}}function NS(e){return e instanceof Error?e.message:String(e)}function PS(e){let t=Nl(e);if(t){if(t.path.length===0)return null;let e=t.path.split(`/`).slice(0,-1).join(`/`);return Pl(t.deviceId,t.shareId,e)}let n=e.replace(/[\\/]+$/,``);if(n.length===0)return null;let r=Math.max(n.lastIndexOf(`\\`),n.lastIndexOf(`/`));return r<0?null:r===2&&n[1]===`:`?`${n.slice(0,2)}\\`:n.slice(0,r)}function FS(e){let t=v(e),n=t.toLowerCase(),r=[`.tar.gz`,`.tar.bz2`,`.tar.xz`].find(e=>n.endsWith(e));if(r)return t.slice(0,-r.length);let i=t.lastIndexOf(`.`);return i>0?t.slice(0,i):t}function IS(e){return y(e)?$e(e):void 0}function LS(e,t){let n=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0);return b(e,t.entries.length,`k_1_item_size`,`count_items_size`,{size:h(n)})}function RS(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function zS(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function BS(){let e=D(),[t,r]=(0,V.useState)(()=>[MS()]),[o,c]=(0,V.useState)(()=>t[0].id),[u,d]=(0,V.useState)(()=>new Set([t[0].id])),f=(0,V.useRef)(t[0].id),[m,h]=(0,V.useState)([]),[C,w]=(0,V.useState)([]),[E,O]=(0,V.useState)(null),[k,te]=(0,V.useState)(null),[ne,ie]=(0,V.useState)(null),[j,M]=(0,V.useState)(()=>{let e=Xa(`yafm.split.ratio`,.5);return e>=.2&&e<=.8?e:.5}),[ce,ue]=(0,V.useState)([]),[he,ge]=(0,V.useState)([]),[I,ye]=(0,V.useState)(null),[be,we]=(0,V.useState)(null),[L,Oe]=(0,V.useState)(null),Ae=oe(),je=at(),[Me,Le]=(0,V.useState)(null);(0,V.useEffect)(()=>(xt(e=>Le(e)),()=>xt(null)),[]),(0,V.useEffect)(()=>{if(!Me)return;let t=null,n=!0;return on(Me.move?`move`:`copy`,e(`copy_conflicts`)).then(e=>{n?t=e:sn(e)},()=>void 0),()=>{n=!1,sn(t)}},[Me]);let[R,Re]=(0,V.useState)(Cn),[ze,Ve]=(0,V.useState)(0),[He,Ue]=(0,V.useState)(0),[Ge,qe]=(0,V.useState)(0),[et,tt]=(0,V.useState)(Cn),[rt,it]=(0,V.useState)(0),[ot,st]=(0,V.useState)(0),[lt,ut]=(0,V.useState)(0),[dt,ft]=(0,V.useState)(0),pt=(0,V.useRef)(dt);pt.current=dt;let[ht,gt]=(0,V.useState)([]),[_t,vt]=(0,V.useState)(10),[z,bt]=(0,V.useState)(null),Et=re(s(z?.themeMode)),At=(0,V.useMemo)(()=>(z?.favorites??[]).map(e=>i(e.path)),[z?.favorites]),[jt,Mt]=(0,V.useState)(0),[B,Pt]=(0,V.useState)(()=>un()),[Ft,It]=(0,V.useState)(0),[Lt,Bt]=(0,V.useState)(0),[Vt,Ht]=(0,V.useState)(0),[H,Ut]=(0,V.useState)(!0),[Wt,Kt]=(0,V.useState)(()=>{let e=Xa(`yafm.preview.width`,320);return e>=220?e:320}),[qt,Jt]=(0,V.useState)(null),[Yt,Xt]=(0,V.useState)(null),[Zt,Qt]=(0,V.useState)({kind:null,info:null}),[$t,en]=(0,V.useState)(`primary`),[tn,nn]=(0,V.useState)(null),[cn,ln]=(0,V.useState)(null),[dn,fn]=(0,V.useState)(null),[pn,gn]=(0,V.useState)(null),[bn,xn]=(0,V.useState)(null),[wn,Tn]=(0,V.useState)({primary:0,secondary:0}),[En,Dn]=(0,V.useState)({primary:null,secondary:null}),[On,kn]=(0,V.useState)(null),[An,jn]=(0,V.useState)([]),[Nn,Pn]=(0,V.useState)(!1),[Fn,In]=(0,V.useState)(null),Ln=(0,V.useRef)(null),[Rn,Bn]=(0,V.useState)(null),[Un,Wn]=(0,V.useState)(``),Gn=(0,V.useRef)([]),Kn=(0,V.useRef)([]),[qn,Jn]=(0,V.useState)([]),[Yn,Xn]=(0,V.useState)([]),[Zn,Qn]=(0,V.useState)(!1),$n=(0,V.useMemo)(()=>Zn?new Set(Yn.map(e=>e.path)):new Set,[Yn,Zn]),[er,tr]=(0,V.useState)(!1),[nr,rr]=(0,V.useState)([]),[ir,ar]=(0,V.useState)(null),or=(0,V.useRef)(0),[sr,cr]=(0,V.useState)(()=>{let e=Qa(`yafm.tray.position`);return typeof e?.x==`number`&&typeof e?.y==`number`?AS({x:e.x,y:e.y}):AS({x:Math.max(20,window.innerWidth-340),y:110})}),lr=(0,V.useCallback)(()=>{cr(e=>AS(e)),tr(!0)},[]),K=t.find(e=>e.id===o)??t[0],q=DS(K),ur=ES(K),dr=OS(K),fr=q===`files`?K.listing?.parent??PS(dr):null,J=K.splitWith?t.find(e=>e.id===K.splitWith):void 0,pr=q===`files`&&J!==void 0,mr=J?OS(J):``,hr=J?J.listing?.parent??PS(mr):null,gr=pr&&J&&$t===`secondary`?J:K,_r=z?.defaultView??ke(),vr=jS(gr,_r);(0,V.useEffect)(()=>{g(z?.accentColor,z?.secondaryColor,Et)},[z?.accentColor,z?.secondaryColor,Et]),(0,V.useEffect)(()=>{zx(z?.fonts)},[z?.fonts]),(0,V.useEffect)(()=>{l(z?.timeFormat,z?.timeFormatPattern),_(z?.relativeTime,z?.relativeTimeWindowMinutes)},[z?.timeFormat,z?.timeFormatPattern,z?.relativeTime,z?.relativeTimeWindowMinutes]),(0,V.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!z?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[z?.backgroundSource]),(0,V.useEffect)(()=>(le(e=>new Promise(t=>{ar({id:++or.current,prompt:e,resolve:t})})),()=>le(null)),[]),(0,V.useEffect)(()=>{en(`primary`)},[o]),(0,V.useEffect)(()=>{tt(Cn),st(0),ut(0)},[q]),(0,V.useEffect)(()=>{st(0)},[et.query,et.matchCase,et.regex]),(0,V.useEffect)(()=>{st(e=>lt===0?0:Math.min(e,lt-1))},[lt]);let yr=vr.columns.includes(`linkCount`),br=(0,V.useMemo)(()=>{let e={},t=tc(z),n={};for(let[e,t]of Object.entries(z?.placeNames??{}))n[i(e)]=t;for(let t of ce)e[i(t.path)]=t;for(let r of t)if(r.kind===`quick`&&r.id!==`quick`)for(let t of r.places??[]){let r=i(t),a=ce.find(e=>i(e.path)===r);e[r]={name:n[r]??a?.name??(v(t)||t),path:t,kind:`folder`,icon:a?.icon??z?.placeIcons?.[t]??null}}return e},[ce,z]),xr=Ep(),Sr=(0,V.useMemo)(()=>({places:br,useIcons:z?.systemIcons===!1}),[br,z?.systemIcons]),Cr=z?.defaultView?.showImages??ke().showImages,wr=z?.defaultView?.imageStripHeight??ke().imageStripHeight,Tr=q===`home`?(0,G.jsx)(Ki,{size:13}):q===`settings`?(0,G.jsx)(_i,{size:13}):q===`recycle`?(0,G.jsx)(Ei,{size:13}):q===`gallery`?(0,G.jsx)(Pi,{size:13}):q===`history`?(0,G.jsx)(Si,{size:13}):void 0,Er=R.open&&R.query.length>0,Dr=(0,V.useDeferredValue)(R),Or=(0,V.useMemo)(()=>Er&&gr.listing?gr.listing.entries.filter(e=>Mn(e.isDirectory?Hn(Sr,e.fullPath,e.name):e.name,Dr)).map(e=>e.fullPath):[],[Er,Dr,gr.listing,Sr]);(0,V.useEffect)(()=>{Ve(0)},[R.query,R.matchCase,R.regex,gr.listing?.path]);let kr=Or.length===0?-1:Math.min(ze,Or.length-1);(0,V.useEffect)(()=>{d(e=>e.has(o)?e:new Set([o]))},[o]);let Ar=(0,V.useRef)(null),jr=(0,V.useRef)(gr.id);jr.current=gr.id;let Mr=gr.id,Nr=ES(gr);(0,V.useEffect)(()=>{let e=Ar.current;if(!e)return;let t=t=>eS(e,t.target,jr.current);return e.addEventListener(`scroll`,t,!0),()=>e.removeEventListener(`scroll`,t,!0)},[]);let Pr=(0,V.useRef)(null);(0,V.useEffect)(()=>{let e=Pr.current;Pr.current={id:Mr,location:Nr},e&&e.id===Mr&&e.location!==Nr&&tS(Mr)},[Mr,Nr]),(0,V.useEffect)(()=>{let e=Ar.current;if(e)return nS(e,Mr)},[Mr,Nr]);let Fr=(0,V.useCallback)(()=>{Re(e=>({...e,open:!1,query:``})),Ve(0)},[]),Ir=(0,V.useCallback)(()=>{Re(e=>({...e,open:!0})),Ue(e=>e+1)},[]),Lr=(0,V.useCallback)(()=>{tt(e=>({...e,open:!0})),it(e=>e+1)},[]),Rr=(0,V.useCallback)(()=>{tt(Cn),st(0),ut(0)},[]),zr=(0,V.useCallback)(e=>{st(t=>lt===0?0:(Math.min(t,lt-1)+e+lt)%lt)},[lt]),Br=(0,V.useCallback)(e=>{Re(t=>({...t,open:!0,query:t.open?t.query+e:e})),Ue(e=>e+1)},[]),Vr=(0,V.useCallback)(e=>{Ve(t=>Or.length===0?0:(Math.min(t,Or.length-1)+e+Or.length)%Or.length)},[Or.length]),Y=(0,V.useRef)({tabs:t,activeId:o,activePane:$t});Y.current={tabs:t,activeId:o,activePane:$t};let Hr=(0,V.useRef)(z);Hr.current=z;let Ur=(0,V.useRef)(!1),Wr=(0,V.useRef)([]),X=(0,V.useCallback)((e,t)=>{r(n=>n.map(n=>n.id===e?{...n,...t(n)}:n))},[]),Gr=(0,V.useRef)(new Map),Kr=(0,V.useCallback)(e=>{let t=(Gr.current.get(e)??0)+1;return Gr.current.set(e,t),()=>Gr.current.get(e)===t},[]),qr=(0,V.useRef)(new Map),Jr=(0,V.useRef)(new Map),Yr=(0,V.useRef)(new Map),Xr=(0,V.useCallback)((e,t)=>{let n=Yr.current.get(e);if(!n)return t;let r=!1,i=t.map(e=>e.isEncrypted==null&&n[e.name]===!0?(r=!0,{...e,isEncrypted:!0}):e);return r?i:t},[]),Zr=(0,V.useCallback)(e=>{let t=qr.current.get(e.path),n=Jr.current.get(e.path),r=Xr(e.path,e.entries);return!t&&!n?r===e.entries?e:{...e,entries:r}:{...e,entries:r,folderSizes:{...e.folderSizes,...t},counts:{...e.counts,...n}}},[Xr]),Qr=(0,V.useCallback)((e,t)=>{T.available&&t&&e===kS(Y.current)&&T.send({type:`fs.focus`,payload:{path:t}})},[]),$r=(0,V.useCallback)(async(e,t,n)=>{if(!(t&&Ml(t)))try{let r=(await F(t,yr)).listing;if(!n()||!r)return;X(e,e=>e.loading?{listing:Zr({...r,total:r.entries.length,signature:0}),view:r.view??null}:{})}catch{}},[yr,X,Zr]),Z=(0,V.useCallback)(async(e,t,r=!1)=>{let i=Kr(e);Fr(),Qr(e,t);let a=!r||!Y.current.tabs.find(t=>t.id===e)?.listing,o=!r&&t!==void 0;X(e,e=>{if(!o)return{listing:r?e.listing:null,loading:!0,error:null,fresh:r&&e.fresh};let i=e.history[e.index],a=i!==void 0&&n(i,t);return{listing:null,loading:!0,error:null,fresh:!1,history:a?e.history:[...e.history.slice(0,e.index+1),t],index:a?e.index:e.index+1}});try{a&&$r(e,t,i);let n=t&&Ml(t)?await Kl(t,r?Y.current.tabs.find(t=>t.id===e)?.listing?.signature??0:0):await Ye(t,!0,yr,pt.current,t?IS(t):void 0,e,r);if(!i())return;if(n.unchanged){X(e,()=>({loading:!1}));return}X(e,e=>({listing:Zr(n),view:n.view??null,loading:!1,fresh:!1,history:o?e.history.map((t,r)=>r===e.index?n.path:t):e.history,index:e.index})),!r&&!Ml(n.path)&&me(n.path).then(()=>Mt(e=>e+1))}catch(n){if(!i())return;let a=Y.current.tabs.find(t=>t.id===e),o=t&&t.length>0?t:a?OS(a):``,s=PS(o),c=NS(n);if(o&&Ce(c)){let n=p(o),a=await Fe(n,!!$e(n));if(a){Ze(n,a),i()&&Z(e,t,r);return}}X(e,e=>({listing:{path:o,parent:s,total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:c,...r?{}:{history:[...e.history.slice(0,e.index+1),o],index:e.index+1}}))}},[Kr,yr,X,Qr,Fr,$r,Zr]),ei=(0,V.useRef)(new Set),ti=(0,V.useRef)(new Set),ni=(0,V.useCallback)((e,t,n)=>ti.current.has(e)?zt(t,n):t,[]),ri=(0,V.useCallback)(async e=>{let t=Y.current.tabs.find(t=>t.id===e),r=t?.listing;if(!t||DS(t)!==`files`||!r)return;let i=r.entries.length;if(i<=0||i>=(r.total??0)||ii.current.has(e))return;let a=`${e}|${r.path}|${i}`;if(ei.current.add(a))try{let a=await Pe(r.path,i,r.view?.sort??`name`,r.view?.sortDescending??!1);X(e,o=>{let s=o.listing;if(!s||!n(s.path,r.path)||s.entries.length!==i||s.view?.sort!==r.view?.sort)return{};let c=[...s.entries,...Xr(s.path,a.entries)],l=a.total,u=ni(e,c,jS(t,_r));return l>0&&u.length>=l&&ti.current.delete(e),{listing:{...s,entries:u,total:l}}})}catch{}finally{ei.current.delete(a)}},[Xr,X,ni,_r]),ii=(0,V.useRef)(new Set),ai=(0,V.useCallback)(async e=>{let t=Y.current.tabs.find(t=>t.id===e),r=t?.listing;if(t&&DS(t)===`files`&&r&&!(r.entries.length>=(r.total??0))&&ii.current.add(e))try{let t=[],i=r.entries.length,a=r.total??0;for(;i<a;){let e=await Pe(r.path,i,r.view?.sort??`name`,r.view?.sortDescending??!1,void 0,Math.min(CS,Math.max(a-i,1)));if(e.entries.length===0)break;t.push(Xr(r.path,e.entries)),i+=e.entries.length,a=e.total}if(t.length===0)return;X(e,i=>{let o=i.listing;return!o||!n(o.path,r.path)||o.entries.length!==r.entries.length?{}:(ti.current.delete(e),{listing:{...o,entries:[...o.entries,...t.flat()],total:a}})})}catch{}finally{ii.current.delete(e)}},[Xr,X]),[Q,oi]=(0,V.useState)(0),si=(0,V.useCallback)(async e=>{let t=Y.current.tabs.find(t=>t.id===e)?.listing?.entries.length??0;await ai(e),(Y.current.tabs.find(t=>t.id===e)?.listing?.entries.length??0)>t&&oi(e=>e+1)},[ai]),ci=gr.id,li=DS(gr),fi=gr.listing?.entries.length??0,yi=gr.listing?.total??0;(0,V.useEffect)(()=>{R.open&&R.query.length!==0&&(li!==`files`||fi>=yi||ai(ci))},[R.open,R.query,ci,li,fi,yi,ai]),(0,V.useEffect)(()=>{if(vr.mode!==`grid`||li!==`files`||fi>=yi||yi>wS||Ml(gr.listing?.path??``))return;let e=window.setTimeout(()=>void ai(ci),300);return()=>window.clearTimeout(e)},[vr.mode,ci,li,fi,yi,ai,gr.listing?.path]);let bi=(0,V.useCallback)((e,t)=>{let n=Np(t);n&&(Mp(n)?(Fr(),Kr(e),X(e,e=>({listing:null,loading:!1,error:null,fresh:!1,history:[...e.history.slice(0,e.index+1),n],index:e.index+1}))):Z(e,n))},[Kr,Z,X,Fr]),xi=(0,V.useCallback)(async(e,t,n)=>{if(Fr(),Mp(t)){Kr(e),X(e,()=>({index:n,listing:null,loading:!1,error:null}));return}let r=Kr(e);Qr(e,t),X(e,()=>({index:n,listing:null,loading:!0,error:null}));try{Ml(t)||$r(e,t,r);let n=Ml(t)?await Kl(t):await Ye(t,!0,yr,pt.current,IS(t),e);if(!r())return;X(e,()=>({listing:Zr(n),view:n.view??null,loading:!1}))}catch(i){if(!r())return;let a=NS(i);if(Ce(a)){let i=p(t),a=await Fe(i,!!$e(i));if(a){Ze(i,a),r()&&xi(e,t,n);return}}X(e,()=>({listing:{path:t,parent:PS(t),total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:NS(i)}))}},[Kr,yr,X,Qr,Fr,$r,Zr]),Ci=(0,V.useCallback)((e,t=!0,n=!0)=>{let{tabs:i,activeId:a}=Y.current,o=(n?i.find(e=>e.id===a&&!e.hidden):void 0)?.group,s={...MS(e??jp(`home`)),group:o};return r(e=>{if(!o||!e.some(e=>e.group===o))return[...e,s];let t=e.reduce((e,t,n)=>t.group===o?n:e,-1),n=[...e];return n.splice(t+1,0,s),n}),t&&c(s.id),e&&!Mp(e)&&Z(s.id,e),s.id},[Z]),wi=(0,V.useCallback)(e=>{for(let t of Y.current.tabs)DS(t)===`files`&&n(OS(t),e)&&Z(t.id,e,!0)},[Z]),Ti=(0,V.useCallback)((e,t)=>{let r=v(t);for(let i of Y.current.tabs)i.listing?.entries.some(t=>n(t.fullPath,e))&&X(i.id,i=>{let a=i.listing;if(!a)return{};let o=a.entries.map(i=>n(i.fullPath,e)?{...i,name:r,fullPath:t}:i);return{listing:{...a,entries:o,signature:a.signature+1}}})},[X]),Di=(0,V.useRef)([]);(0,V.useEffect)(()=>{let e=new Set;for(let n of t){let t=n.listing?.path??n.history[n.index]??``;t&&y(t)&&e.add(i(p(t)))}let n=Di.current.filter(t=>!e.has(t));Di.current=[...e],n.length>0&&P(n)},[t]);let ki=(0,V.useCallback)((e,t=!1)=>{t?Ci(jp(e)):bi(Y.current.activeId,jp(e))},[Ci,bi]),Ai=(0,V.useCallback)(()=>{let e=Ln.current;if(!e)return;let t=e.querySelector(`[data-sidebar-active="true"]`),n=e.querySelector(`button:not([disabled])`);(t??n)?.focus()},[]),ji=(0,V.useCallback)(e=>{let{tabs:t,activeId:n}=Y.current,i=new Set(e);for(let e of t)i.has(e.id)&&e.splitWith&&i.add(e.splitWith);let a=t.filter(e=>i.has(e.id));if(a.length===0)return;let o=!1;for(let e of a)e.hidden||(o=!0,Kn.current.push(ES(e)),Kn.current.length>yS&&Kn.current.shift());o&&Jn([...Kn.current]);let s=t.filter(e=>!i.has(e.id));if(s.length===0){let e=MS();r([e]),c(e.id);return}let l=Math.max(t.findIndex(t=>t.id===e[0]),0);r(s),i.has(n)&&c(s[Math.min(l,s.length-1)].id)},[]),Mi=(0,V.useCallback)(e=>ji([e]),[ji]),Ni=(0,V.useCallback)(()=>{let e=Kn.current.pop();if(!e)return;Jn([...Kn.current]);let t={...MS(e),fresh:!1};r(e=>[...e,t]),c(t.id),DS(t)===`files`&&Z(t.id,OS(t))},[Z]),Fi=(0,V.useCallback)(e=>{let t=Kn.current,n=t[e];if(!n)return;t.splice(e,1),Jn([...t]);let i={...MS(n),fresh:!1};r(e=>[...e,i]),c(i.id),DS(i)===`files`&&Z(i.id,OS(i))},[Z]),Ii=(0,V.useCallback)(e=>{let t=Y.current.tabs.find(t=>t.id===e);if(!t)return;let n={...MS(ES(t)),history:[...t.history],index:t.index,fresh:!1,view:t.view,pinned:t.pinned,group:t.group};r(t=>{let r=t.findIndex(t=>t.id===e);return r<0?[...t,n]:[...t.slice(0,r+1),n,...t.slice(r+1)]}),c(n.id),DS(n)===`files`&&Z(n.id,OS(n),!0)},[Z]),Ri=(e,t)=>{if(t.ctrlKey||t.metaKey)d(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n.size===0&&n.add(e),n}),f.current=e;else{if(t.shiftKey&&f.current){let t=Y.current.tabs.filter(e=>!e.hidden).map(e=>e.id),n=t.indexOf(f.current),r=t.indexOf(e);if(n>=0&&r>=0){d(new Set(t.slice(Math.min(n,r),Math.max(n,r)+1))),c(e);return}}d(new Set([e])),f.current=e,c(e)}},zi=(0,V.useCallback)((e,t)=>{r(n=>{let r=new Set(e),i=n.map(e=>r.has(e.id)?{...e,pinned:t,group:t?void 0:e.group}:e);if(!t)return i;let a=i.filter(e=>r.has(e.id));if(a.length===0)return n;let o=i.filter(e=>!r.has(e.id)),s=o.reduce((e,t,n)=>t.pinned?n:e,-1);return[...o.slice(0,s+1),...a,...o.slice(s+1)]})},[]),Bi=(t,n)=>{let r={id:SS(),name:t.trim()||e(`group`),color:n??bS[m.length%bS.length],collapsed:!1};return h(e=>[...e,r]),r},Vi=(e,t)=>{r(n=>{let r=new Set(e),i=n.filter(e=>r.has(e.id));if(i.length===0)return n;let a=n.filter(e=>!r.has(e.id)),o=i.map(e=>({...e,group:t??void 0,pinned:!t&&e.pinned})),s=n.findIndex(e=>r.has(e.id)),c=n.slice(0,s).filter(e=>!r.has(e.id)).length,l=t?a.reduce((e,n,r)=>n.group===t?r:e,-1):-1,u=l>=0?l+1:c;return[...a.slice(0,u),...o,...a.slice(u)]})},Hi=(e,t)=>h(n=>n.map(n=>n.id===e?{...n,name:t.trim()||n.name}:n)),Ui=(e,t)=>h(n=>n.map(n=>n.id===e?{...n,color:t}:n)),Wi=e=>{h(t=>t.map(t=>t.id===e?{...t,collapsed:!t.collapsed}:t))},Gi=e=>{h(t=>t.filter(t=>t.id!==e)),r(t=>t.map(t=>t.group===e?{...t,group:void 0}:t))},Ji=e=>{let t=Y.current.tabs.filter(t=>t.group===e);h(t=>t.filter(t=>t.id!==e)),t.length>0&&ji(t.map(e=>e.id))},Yi=e=>{let t=m.find(t=>t.id===e);if(!t)return;let n=Y.current.tabs.filter(t=>t.group===e&&!t.hidden);if(n.length===0)return;let i={id:SS(),name:t.name,color:t.color,collapsed:!1},a=n.map(e=>({...MS(ES(e)),history:[...e.history],index:e.index,fresh:!1,view:e.view,group:i.id}));h(e=>[...e,i]),r(t=>{let n=t.reduce((t,n,r)=>n.group===e?r:t,-1),r=[...t];return r.splice(n+1,0,...a),r}),c(a[0].id);for(let e of a)DS(e)===`files`&&Z(e.id,OS(e),!0)},Xi=e=>{let t=m.find(t=>t.id===e);if(!t)return;let n=Y.current.tabs.filter(t=>t.group===e&&!t.hidden);n.length!==0&&(w(e=>[...e,{name:t.name,color:t.color,tabs:n.map(ES)}]),h(t=>t.filter(t=>t.id!==e)),ji(n.map(e=>e.id)))},Zi=e=>{let t=C[e];if(!t)return;let n={id:SS(),name:t.name,color:t.color,collapsed:!1},i=t.tabs.map(e=>({...MS(e),fresh:!1,group:n.id}));if(i.length!==0){h(e=>[...e,n]),r(e=>[...e,...i]),w(t=>t.filter((t,n)=>n!==e)),c(i[0].id);for(let e of i){if(DS(e)!==`files`)continue;let t=OS(e);Z(e.id,t,!0),Mp(t)||me(t).then(()=>Mt(e=>e+1))}}},Qi=(e,t)=>{if(!C[e]||t.length===0)return;let n=new Set(t),r=Y.current.tabs.filter(e=>n.has(e.id)&&!e.hidden).map(ES);r.length!==0&&(w(t=>t.map((t,n)=>n===e?{...t,tabs:[...t.tabs,...r]}:t)),ji(t))},$i=e=>{let t={...MS(),group:e};r(n=>{let r=n.reduce((t,n,r)=>n.group===e?r:t,-1),i=[...n];return i.splice(r+1,0,t),i}),h(t=>t.map(t=>t.id===e?{...t,collapsed:!1}:t)),c(t.id)},ea=(e,t,n=!1)=>{r(r=>{let i=r.filter(t=>t.group===e),a=r.find(e=>e.id===t);if(i.length===0||!a||a.group===e)return r;let o=r.filter(t=>t.group!==e),s=o.findIndex(e=>e.id===t);if(s<0)return r;let c=n?s+1:s;return[...o.slice(0,c),...i,...o.slice(c)]})},ta=e=>{r(t=>{let n=t.find(t=>t.id===e);return n?[...t.filter(t=>t.id!==e),{...n,group:void 0}]:t})},na=e=>{r(t=>{let n=t.filter(t=>t.group===e);return n.length===0?t:[...t.filter(t=>t.group!==e),...n]})},ra=(e,t)=>{let n=k;te(null),n&&(n.kind===`rename-group`?Hi(n.group,e):Vi(n.tabs,Bi(e,t).id))},ia=n=>{let r=t.filter(e=>!e.hidden),i=r.find(e=>e.id===n);if(!i)return[];let a=r.filter(e=>u.has(e.id)).map(e=>e.id),o=a.includes(n)&&a.length>1?a:[n],s=o.length>1,c=o.every(e=>r.find(t=>t.id===e)?.pinned),l=o.filter(e=>r.find(t=>t.id===e)?.group),d=[{label:e(`new_group`),icon:(0,G.jsx)(pi,{size:14}),onSelect:()=>te({kind:`new-group`,tabs:o})},...m.map(e=>({label:e.name,icon:(0,G.jsx)(US,{style:{background:e.color}}),checked:o.every(t=>r.find(e=>e.id===t)?.group===e.id),onSelect:()=>Vi(o,e.id)}))];l.length>0&&d.push({label:e(`remove_from_group`),icon:(0,G.jsx)(Oi,{size:14}),separatorBefore:!0,onSelect:()=>Vi(o,null)}),C.forEach((t,n)=>{d.push({label:`${t.name} (${t.tabs.length})`,icon:(0,G.jsx)(WS,{$color:t.color}),onSelect:()=>Qi(n,o),...n===0?{group:e(`saved_groups`)}:{}})});let f=[];return s||f.push({label:e(`duplicate`),icon:(0,G.jsx)(pa,{size:14}),onSelect:()=>Ii(i.id)}),f.push({label:s?`${e(c?`unpin_tabs`:`pin_tabs`)} (${o.length})`:i.pinned?e(`unpin_tab`):e(`pin_tab`),icon:(0,G.jsx)(vi,{size:14}),onSelect:()=>zi(o,!c)}),f.push({label:e(`group`),icon:(0,G.jsx)(ca,{size:16}),children:d,onSelect:()=>void 0}),f.push({label:s?`${e(`close_tabs`)} (${o.length})`:e(`close_tab`),icon:(0,G.jsx)(Oi,{size:14}),separatorBefore:!0,danger:!0,onSelect:()=>{for(let e of o)Mi(e)}}),f},aa=(e,t,n)=>{u.has(e)||(d(new Set([e])),f.current=e),O({x:t,y:n,tab:e})},oa=t=>{let n=m.find(e=>e.id===t);return n?[{label:e(`new_tab_in_group`),icon:(0,G.jsx)(pi,{size:14}),onSelect:()=>$i(n.id)},{label:e(`duplicate_group`),icon:(0,G.jsx)(pa,{size:14}),onSelect:()=>Yi(n.id)},{label:e(`save_group`),icon:(0,G.jsx)(Li,{size:14}),onSelect:()=>Xi(n.id)},{label:e(`rename_group`),icon:(0,G.jsx)(qi,{size:14}),separatorBefore:!0,onSelect:()=>te({kind:`rename-group`,group:n.id,value:n.name})},{label:n.collapsed?e(`expand_group`):e(`collapse_group`),icon:(0,G.jsx)(gi,{size:12}),onSelect:()=>Wi(n.id)},{label:e(`color`),icon:(0,G.jsx)(Sa,{size:16}),children:bS.map((t,r)=>({label:e(xS[r]),icon:(0,G.jsx)(US,{style:{background:t}}),checked:n.color===t,onSelect:()=>Ui(n.id,t)})),onSelect:()=>void 0},{label:e(`ungroup`),icon:(0,G.jsx)(Oi,{size:14}),separatorBefore:!0,onSelect:()=>Gi(n.id)},{label:e(`delete_group`),icon:(0,G.jsx)(Ei,{size:14}),danger:!0,onSelect:()=>Ji(n.id)}]:[]},sa=(0,V.useCallback)((e,t=!1)=>{t?Ci(e):bi(kS(Y.current),e??jp(`home`))},[bi,Ci]),ua=(0,V.useCallback)(e=>{let{tabs:t,activeId:n}=Y.current,r=t.filter(e=>!e.hidden);if(r.length<2)return;let i=(Math.max(r.findIndex(e=>e.id===n),0)+e+r.length)%r.length;c(r[i].id)},[]),da=(0,V.useCallback)(()=>{let{tabs:e,activeId:t}=Y.current,n=e.find(e=>e.id===t);if(!n||DS(n)!==`files`)return;let i=n.splitWith?e.find(e=>e.id===n.splitWith):void 0;if(i){r(e=>e.filter(e=>e.id!==i.id)),X(t,()=>({splitWith:void 0})),en(`primary`);return}let a=OS(n),o={...MS(a),hidden:!0};r(e=>[...e,o]),X(t,()=>({splitWith:o.id})),Z(o.id,a),en(`primary`)},[Z,X]),fa=(0,V.useCallback)(e=>{Kt(e),Za(`yafm.preview.width`,e)},[]),ma=(0,V.useCallback)((e,t,n)=>Qt(r=>r.kind===e&&r.info?.path===t?.path&&r.info?.modified===t?.modified&&r.info?.name===t?.name&&r.note===n?r:{kind:e,info:t,note:n}),[]),ha=(0,V.useCallback)((e,t)=>ma(`gallery`,e,t),[ma]),ga=(0,V.useCallback)((e,t)=>ma(`recycle`,e,t),[ma]),_a=pr?$t===`secondary`?Yt??qt:qt??Yt:qt,va=pr&&$t===`secondary`?wn.secondary:wn.primary,ya=q===`files`?_a:Zt.kind===q?Zt.info:null,Ca=q===`files`?va>1?b(e,va,`k_1_item_selected`,`count_items_selected`):void 0:Zt.kind===q?Zt.note:void 0,wa=(0,V.useMemo)(()=>q===`files`&&K.listing?LS(e,K.listing):Un,[q,K.listing,e,Un]),Ta=q===`files`?K.listing?.git??null:null,Ea=(0,V.useRef)(null),Da=e=>{e.preventDefault();let t=Ea.current?.getBoundingClientRect();if(!t)return;let n=Math.max(t.width-7,1),r=e=>{let r=Math.min(Math.max((e.clientX-t.left)/n,.2),.8);M(r),Za(`yafm.split.ratio`,r)},i=()=>{window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i)};window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i)},Oa=(e,t,n)=>{t&&nn({x:e.clientX,y:e.clientY,directory:t,refresh:n})},ka=(0,V.useCallback)((e,t)=>{Tn(n=>n[e]===t?n:{...n,[e]:t})},[]),Aa=(0,V.useCallback)(e=>ka(`primary`,e),[ka]),ja=(0,V.useCallback)(e=>ka(`secondary`,e),[ka]),Ma=(e,t)=>{wn[e]!==0&&Dn(n=>({...n,[e]:{token:(n[e]?.token??0)+1,x:t.clientX,y:t.clientY}}))},Na=async(e,t=!1)=>{let n=tn;if(nn(null),!n)return;let r=e===null?await yt(n.directory,t):await Ct(n.directory,e);if(!r.ok||r.path===null)return;let i=r.path;Fr(),kn(e=>({directory:n.directory,path:i,token:(e?.token??0)+1})),n.refresh()},Pa=(0,V.useCallback)(()=>{let{tabs:e}=Y.current,t=e.find(e=>e.id===kS(Y.current));t&&t.index>0&&xi(t.id,t.history[t.index-1],t.index-1)},[xi]),Fa=(0,V.useCallback)(()=>{let{tabs:e}=Y.current,t=e.find(e=>e.id===kS(Y.current));t&&t.index<t.history.length-1&&xi(t.id,t.history[t.index+1],t.index+1)},[xi]),Ia=(0,V.useCallback)(()=>{let{tabs:e}=Y.current,t=e.find(e=>e.id===kS(Y.current));t&&DS(t)===`files`&&t.listing?.parent&&sa(t.listing.parent)},[sa]),La=(0,V.useRef)(null),Ra=(0,V.useCallback)(()=>{for(let e of Y.current.tabs)e.listing&&Z(e.id,e.listing.path,!0)},[Z]),za=(0,V.useCallback)(e=>{e.length!==0&&(rr(t=>{let n=new Set(t.map(e=>e.path)),r=e.filter(e=>!n.has(e.path)&&(n.add(e.path),!0));return r.length>0?[...t,...r]:t}),lr())},[lr]),Ba=(0,V.useCallback)(async e=>{let t=await St(e);t.length!==0&&za(t.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory})))},[za]),Va=(0,V.useCallback)(e=>{let t=new Set(e);rr(e=>e.filter(e=>!t.has(e.path)))},[]),Ha=(0,V.useCallback)(async e=>{let t=Hr.current;if(!t)return;let n=await St(e);if(n.length===0)return;let r=new Set((t.favorites??[]).map(e=>i(e.path))),a=n.filter(e=>!r.has(i(e.path))).map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}));if(a.length===0)return;let o={...t,favorites:[...t.favorites??[],...a]};bt(o),await Ke(o),It(e=>e+1)},[]),Ua=(0,V.useCallback)(async e=>{let t=Hr.current;if(!t)return;let n=new Set(e.map(i)),r=(t.favorites??[]).filter(e=>!n.has(i(e.path)));if(r.length===(t.favorites??[]).length)return;let a={...t,favorites:r};bt(a),await Ke(a),It(e=>e+1)},[]),Wa=(0,V.useCallback)(()=>rr([]),[]),Ga=(0,V.useRef)(-1),Ka=(0,V.useCallback)(e=>{Xn(e.entries.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}))),Qn(e.move),e.entries.length>0&&lr()},[lr]),qa=(0,V.useCallback)(async()=>{if(T.available)try{let e=await Ot();Ga.current=e.sequence,Ka(e)}catch{}},[Ka]),Ja=(0,V.useCallback)(async e=>{e.length!==0&&await Dt(e,!1)&&await qa()},[qa]),Ya=(0,V.useRef)(nr);Ya.current=nr;let eo=(0,V.useRef)(er);eo.current=er;let no=(0,V.useRef)(!1);(0,V.useEffect)(()=>{let e=z?.trayAutoShow??Be().trayAutoShow,t=t=>{e&&ol(t)&&(eo.current||(no.current=!0),lr())},n=e=>t(e.dataTransfer),r=e=>t(e.dataTransfer),i=()=>{no.current&&window.setTimeout(()=>{no.current&&Ya.current.length===0&&tr(!1),no.current=!1},300)},a=()=>i(),o=()=>i(),s=e=>{e.relatedTarget===null&&i()};return window.addEventListener(`dragstart`,n),window.addEventListener(`dragenter`,r),window.addEventListener(`drop`,a),window.addEventListener(`dragend`,o),document.addEventListener(`dragleave`,s),()=>{window.removeEventListener(`dragstart`,n),window.removeEventListener(`dragenter`,r),window.removeEventListener(`drop`,a),window.removeEventListener(`dragend`,o),document.removeEventListener(`dragleave`,s)}},[lr,z?.trayAutoShow]),(0,V.useEffect)(()=>{let e=()=>cr(e=>AS(e));return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]);let ro=(0,V.useCallback)(async()=>{let e=Ya.current;if(e.length>0){let t=await St(e.map(e=>e.path)),n=new Set(t.filter(e=>e.exists).map(e=>e.path));rr(e=>e.filter(e=>n.has(e.path)))}await qa()},[qa]),io=(0,V.useCallback)(()=>{ro(),Ht(e=>e+1),Ra()},[ro,Ra]),ao=(0,V.useCallback)(e=>{let t=AS(e);cr(t),$a(`yafm.tray.position`,t)},[]),oo=(0,V.useCallback)(()=>{no.current=!1,er?tr(!1):lr()},[lr,er]),so=(0,V.useCallback)(async(t,n,r)=>{let i=await nt(t,n,r);i.cancelled||(i.ok?(r&&Va(t),Ht(e=>e+1),Ra(),qa()):De(i.error??e(`the_files_could_not_be_transferred`)))},[Ra,qa,Va]);(0,V.useEffect)(()=>{if(!T.available)return;let e=!1,t=!1,n=!1,r=async()=>{if(e)t=!0;else{e=!0;try{let e=await rn(),t=n&&e.some(e=>{let t=Gn.current.find(t=>t.id===e.id);return!t||t.state!==e.state});Gn.current=e,jn(e),t&&Pn(!0),n=!0}catch{}finally{e=!1,t&&(t=!1,r())}}};return r(),T.on(e=>{e.type===`app.tasks.changed`&&r()})},[]);let co=(0,V.useCallback)(()=>{an().then(()=>rn().then(e=>{Gn.current=e,jn(e)},()=>void 0))},[]);(0,V.useEffect)(()=>{if(!T.available)return;let e=!0,t=async()=>{if(document.hasFocus())try{let t=await Ot();if(!e||t.sequence===Ga.current)return;Ga.current=t.sequence,Ka(t)}catch{}},n=()=>void t(),r=window.setInterval(()=>void t(),1500);return window.addEventListener(`focus`,n),t(),()=>{e=!1,window.clearInterval(r),window.removeEventListener(`focus`,n)}},[Ka]);let lo=(0,V.useCallback)(async e=>{let t=e?await ct():await mt();t.ok?(Ht(e=>e+1),Ra()):t.error&&!t.error.startsWith(`Nothing to`)&&De(t.error)},[Ra]),uo=(0,V.useRef)(yr);(0,V.useEffect)(()=>{uo.current!==yr&&(uo.current=yr,Ra())},[yr,Ra]);let fo=(0,V.useCallback)((e,t)=>{let{tabs:n}=Y.current,r=n.find(t=>t.id===e);if(!r||DS(r)!==`files`)return;let i=OS(r),a=Hr.current?.defaultView??ke(),o={mode:r.view?.mode??a.mode,iconSize:r.view?.iconSize||a.iconSize||ke().iconSize,gridSize:r.view?.gridSize||a.gridSize||ke().gridSize,sort:r.view?.sort??ke().sort,sortDescending:r.view?.sortDescending??ke().sortDescending,...t};X(e,()=>({view:o})),La.current!==null&&window.clearTimeout(La.current),La.current=window.setTimeout(()=>{La.current=null,ve(i,o)},250)},[X]),po=(0,V.useCallback)(e=>{fo(kS(Y.current),e)},[fo]),mo=(0,V.useCallback)(e=>{let t=Hr.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??ke(),columns:e}};bt(n),Ke(n)},[]),ho=(0,V.useCallback)(e=>{let t=Hr.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??ke(),showImages:e}};bt(n),Ke(n)},[]),go=(0,V.useCallback)(e=>{let t=Hr.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??ke(),imageStripHeight:e}};bt(n),Ke(n)},[]),vo=(0,V.useCallback)((e,t,n,r)=>{let i=Y.current.tabs.find(t=>t.id===e);if(!i||DS(i)!==`files`||!i.listing)return;let a=OS(i),o=r?{...i.listing.tagColors,...r}:i.listing.tagColors,s=[...new Set([...i.listing.allTags,...n,...Object.keys(o)])].sort((e,t)=>e.localeCompare(t));X(e,e=>e.listing?{listing:{...e.listing,tags:{...e.listing.tags,[t]:n},tagColors:o,allTags:s}}:e),pe(a,t,n,r)},[X]),yo=(0,V.useCallback)((e,t)=>{let n=Y.current.tabs.find(t=>t.id===e);if(!n)return;let r=jS(n,Hr.current?.defaultView??ke());fo(e,{sort:t,sortDescending:r.sort===t&&!r.sortDescending}),Z(e,OS(n),!0)},[fo,Z]),bo=(0,V.useCallback)((e,t,n=!1,i)=>{r(r=>{let a=r.findIndex(t=>t.id===e);if(a<0||e===t)return r;let o=i===void 0?r[a]:{...r[a],group:i??void 0,pinned:!i&&r[a].pinned},s=r.filter((e,t)=>t!==a),c=s.findIndex(e=>e.id===t);return c<0?r:(s.splice(n?c+1:c,0,o),s)})},[]),xo=(0,V.useCallback)(()=>{se().then(ue,()=>ue([]))},[]),So=(0,V.useCallback)(e=>{w(e.savedTabGroups??[]);let t=(e.openTabs??[]).map(Np).filter(e=>e!==null);if(t.length===0)return!1;let n=new Set(e.pinnedTabs??[]),i=t.map((t,r)=>e.restoreTabs||n.has(r));if(!i.some(Boolean))return!1;let a=t.map((e,t)=>t).filter(e=>i[e]),o=a.map(e=>({...MS(t[e]),fresh:!1,pinned:n.has(e)})),s=new Map(a.map((e,t)=>[e,t])),l=[];for(let t of e.tabGroups??[]){let e=t.tabs.map(e=>s.get(e)).filter(e=>e!==void 0&&!o[e].pinned);if(e.length!==0){l.push({id:t.id,name:t.name,color:t.color,collapsed:t.collapsed});for(let n of e)o[n]={...o[n],group:t.id}}}r(o),h(l);let u=Math.min(Math.max(s.get(e.activeTab??0)??0,0),o.length-1),d=o[u].group;if(d&&l.some(e=>e.id===d&&e.collapsed)){let e=o.findIndex(e=>!e.group||!l.some(t=>t.id===e.group&&t.collapsed));e>=0&&(u=e)}c(o[u].id);let f=o[u];return(DS(f)===`files`?Z(f.id,OS(f),!0):Promise.resolve()).then(()=>{for(let e of o)e!==f&&DS(e)===`files`&&Z(e.id,OS(e),!0)}),!0},[Z]),Co=(0,V.useCallback)(e=>{let t=Wr.current;if(Wr.current=[],t.length===0)return;let n=t.filter(e=>!_S.has(e));for(let e of t)n.includes(e)||vS(e);if(n.length===0)return;let{tabs:r}=Y.current;if(!e&&r.length===1&&r[0].fresh){bi(r[0].id,n[0]),vS(n[0]);for(let e of n.slice(1))Ci(e,!0,!1),vS(e);return}let i=n.map(e=>{let t=Ci(e,!0,!1);return vS(e),t}).at(-1);i&&setTimeout(()=>c(i),0)},[Ci,bi]),wo=(0,V.useCallback)(()=>{_e().then(e=>{bt(e),vt(e.recentLimit);let t=mn(e.shortcuts);Pt(t),_n(hn(t,`openInNewTab`)),It(e=>e+1),Ur.current||(Ur.current=!0,Co(So(e)))},()=>{vt(10),Ur.current=!0,Co(!1)})},[Co,So]),To=(0,V.useCallback)(()=>{Ne().then(gt,()=>gt([]))},[]),Eo=(0,V.useCallback)(()=>{de().then(ge,()=>ge([]))},[]),Do=t.filter(e=>!e.hidden),Oo=Do.map(ES),Ao=Math.max(Do.findIndex(e=>e.id===o),0),jo=Do.map((e,t)=>e.pinned?t:-1).filter(e=>e>=0),No=m.map(e=>({id:e.id,name:e.name,color:e.color,collapsed:e.collapsed,tabs:Do.map((t,n)=>t.group===e.id?n:-1).filter(e=>e>=0)})).filter(e=>e.tabs.length>0),Po=JSON.stringify([Oo,Ao,jo,No,C]);(0,V.useEffect)(()=>{if(!z)return;let e=(z.pinnedTabs?.length??0)>0||(z.tabGroups?.length??0)>0||(z.savedTabGroups?.length??0)>0;if(!z.restoreTabs&&!e&&jo.length===0&&No.length===0&&C.length===0)return;let t=setTimeout(()=>void Ee(Oo,Ao,jo,No,C),700);return()=>clearTimeout(t)},[Po,z?.restoreTabs]),(0,V.useEffect)(()=>{let{tabs:e,activeId:t}=Y.current,n=e.find(e=>e.id===t);n&&n.fresh&&DS(n)===`files`&&Z(n.id,OS(n),!0),xo(),wo(),Eo(),ae().then(ye,()=>ye(null))},[Z,xo,wo,Eo]),(0,V.useEffect)(()=>{if(A().then(we,()=>we(null)),T.available)return Gt(`update.checked`,()=>{A().then(we,()=>we(null))})},[]),(0,V.useEffect)(()=>{if(!T.available)return;let t=Gt(`share.pair.request`,e=>{e.requestId&&e.code&&ie({requestId:e.requestId,deviceName:e.deviceName??``,code:e.code})}),n=Gt(`share.pair.code`,t=>{t.code&&De(e(`pairing_code_code`,{code:t.code}))}),r=Gt(`share.pair.result`,t=>{t.ok===!1&&De(t.error??e(`pairing_failed`))});return()=>{t(),n(),r()}},[e]),(0,V.useEffect)(()=>{let e=setInterval(Eo,3e4);return()=>clearInterval(e)},[Eo]),(0,V.useEffect)(()=>{q===`home`&&(To(),Eo())},[q,K.id,To,Eo]),(0,V.useEffect)(()=>{if(T.available)return Gt(`fs.archive.encrypted`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;xe(t).then(e=>{Object.keys(e).length!==0&&(zS(Yr.current,t,e),r(n=>n.some(e=>e.listing?.path===t)?n.map(n=>{if(n.listing?.path!==t)return n;let r=!1,i=n.listing.entries.map(t=>t.isEncrypted||e[t.name]!==!0?t:(r=!0,{...t,isEncrypted:!0}));return r?{...n,listing:{...n.listing,entries:i}}:n}):n))},()=>void 0)})},[]),(0,V.useEffect)(()=>{if(!T.available)return;let e=T.on(e=>{e.type===`app.resume`&&window.setTimeout(()=>T.send({type:`app.ready`}),200)});return T.send({type:`app.ready`}),e},[]),(0,V.useEffect)(()=>{if(T.available)return Gt(`app.navigate`,e=>{if(typeof e?.path!=`string`)return;let t=e.path,{tabs:n}=Y.current,r=e.startup===!0;r&&_S.has(t)?vS(t):r&&!Ur.current?Wr.current.includes(t)||Wr.current.push(t):(r&&n.length===1&&n[0].fresh?bi(n[0].id,t):Mp(t)?bi(kS(Y.current),t):Ci(t,!0,!1),r&&vS(t))})},[bi,Ci]),(0,V.useEffect)(()=>{if(T.available)return Gt(`fs.measure`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;We(t).then(({sizes:e,counts:n})=>{Object.keys(e).length>0&&(RS(qr.current,t,e),r(n=>n.some(e=>e.listing?.path===t)?n.map(n=>n.listing?.path===t?{...n,listing:{...n.listing,folderSizes:{...n.listing.folderSizes,...e}}}:n):n)),Object.keys(n).length>0&&(RS(Jr.current,t,n),r(e=>e.some(e=>e.listing?.path===t)?e.map(e=>e.listing?.path===t?{...e,listing:{...e.listing,counts:{...e.listing.counts,...n}}}:e):e))},()=>void 0)})},[]),(0,V.useEffect)(()=>{let e=e=>{if(Sn(e.target))return;if(e.key===`BrowserBack`){e.preventDefault(),Pa();return}if(e.key===`BrowserForward`){e.preventDefault(),Fa();return}if(e.key===`Escape`&&R.open){e.preventDefault(),Fr();return}let t=yn(e);if(U(B,`closeTab`,t)&&(e.preventDefault(),Mi(kS(Y.current))),U(B,`newTab`,t)&&(e.preventDefault(),Ci()),U(B,`reopenTab`,t)&&(e.preventDefault(),Ni()),U(B,`goBack`,t)&&(e.preventDefault(),Pa()),U(B,`goForward`,t)&&(e.preventDefault(),Fa()),U(B,`goUp`,t)&&(e.preventDefault(),Ia()),U(B,`find`,t)&&(e.preventDefault(),q===`files`?Ir():Lr()),U(B,`location`,t)&&(e.preventDefault(),Bt(e=>e+1)),U(B,`home`,t)){e.preventDefault();let t=ce.find(e=>e.kind===`home`)?.path;t&&sa(t)}U(B,`iconsView`,t)&&(e.preventDefault(),q===`files`&&po({mode:`grid`})),U(B,`detailsView`,t)&&(e.preventDefault(),q===`files`&&po({mode:`list`})),U(B,`nextTab`,t)&&(e.preventDefault(),ua(1)),U(B,`previousTab`,t)&&(e.preventDefault(),ua(-1)),U(B,`hidden`,t)&&(e.preventDefault(),fe().then(()=>{Ht(e=>e+1),Ra()})),U(B,`undo`,t)&&(e.preventDefault(),lo(!0)),U(B,`redo`,t)&&(e.preventDefault(),lo(!1)),U(B,`statusCenter`,t)&&(e.preventDefault(),In(null),Pn(e=>!e)),U(B,`historyPanel`,t)&&(e.preventDefault(),Pn(!1),In(e=>e===`history`?null:`history`)),U(B,`sharePanel`,t)&&(e.preventDefault(),Pn(!1),In(e=>e===`share`?null:`share`)),U(B,`closedTabsPanel`,t)&&(e.preventDefault(),Pn(!1),In(e=>e===`closedTabs`?null:`closedTabs`)),U(B,`viewMenu`,t)&&(e.preventDefault(),q===`files`&&(Pn(!1),In(e=>e===`view`?null:`view`))),U(B,`fileTray`,t)&&(e.preventDefault(),oo()),U(B,`detailsPanel`,t)&&(e.preventDefault(),(q===`files`||q===`recycle`||q===`gallery`)&&Ut(e=>!e)),U(B,`overview`,t)&&(e.preventDefault(),In(null),Pn(!1),ki(`home`)),U(B,`recycleBin`,t)&&(e.preventDefault(),In(null),Pn(!1),ki(`recycle`)),U(B,`gallery`,t)&&(e.preventDefault(),In(null),Pn(!1),ki(`gallery`)),U(B,`settings`,t)&&(e.preventDefault(),In(null),Pn(!1),ki(`settings`)),U(B,`sidebar`,t)&&(e.preventDefault(),Ai()),U(B,`splitView`,t)?(e.preventDefault(),da()):Object.keys(B).some(e=>e!==`openInNewTab`&&U(B,e,t))||q!==`files`||e.key.length!==1||e.key===` `||e.ctrlKey||e.altKey||e.metaKey||(e.preventDefault(),Br(e.key))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[B,q,R.open,Mi,Ni,Ci,Pa,Fa,Ia,Ir,Lr,Fr,Br,po,ua,sa,ce,Ra,lo,da,ki,Ai,oo]),(0,V.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Pa()):(e.button===4||e.button===9)&&(e.preventDefault(),Fa())},t=e=>{(e.button===3||e.button===4||e.button===8||e.button===9)&&e.preventDefault()};return window.addEventListener(`mousedown`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`auxclick`,t),()=>{window.removeEventListener(`mousedown`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`auxclick`,t)}},[Pa,Fa]),(0,V.useEffect)(()=>{if(T.available)return Gt(`app.navigation`,e=>{switch(e?.direction){case`back`:Pa();break;case`forward`:Fa()}})},[Pa,Fa]);let Fo=(0,V.useMemo)(()=>{let e=new Set;for(let n of t){if(DS(n)!==`files`)continue;let t=OS(n);if(t&&!Ml(t)){if(y(t)){let n=PS(p(t));n&&e.add(n)}else e.add(t)}}return[...e]},[t]),Io=Fo.join(`\0`);(0,V.useEffect)(()=>{T.available&&T.send({type:`fs.watch`,payload:{paths:Fo,owner:`app`}})},[Io,o]);let Lo=DS(gr)===`files`?OS(gr):``;(0,V.useEffect)(()=>{T.available&&T.send({type:`fs.focus`,payload:{path:Lo||null}})},[Lo]);let Ro=(0,V.useCallback)(()=>{let{tabs:e,activeId:t}=Y.current,n=e.find(e=>e.id===t);if(!n||DS(n)!==`files`||n.loading)return;let r=OS(n);r&&Z(n.id,r,!0)},[Z]),zo=(0,V.useRef)(new Map),Bo=(0,V.useRef)(o);(0,V.useEffect)(()=>{if(Bo.current===o)return;Bo.current=o;let e=Date.now();e-(zo.current.get(o)??0)<1e3||(zo.current.set(o,e),Ro())},[o,Ro]),(0,V.useEffect)(()=>{if(!T.available)return;let e=()=>{document.visibilityState===`visible`&&Ro()};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[Ro]),(0,V.useEffect)(()=>{if(!T.available)return;let e=e=>{let{tabs:t,activeId:n}=Y.current;for(let r of t){if(DS(r)!==`files`||r.loading||e&&r.id!==n)continue;let t=OS(r);t&&Ml(t)&&Z(r.id,t,!0)}},t=window.setInterval(()=>e(!0),5e3),n=window.setInterval(()=>e(!1),3e4);return()=>{window.clearInterval(t),window.clearInterval(n)}},[Z]);let Vo=(0,V.useCallback)((e,t)=>{let r=!0;for(let i of Y.current.tabs){let a=i.listing;if(DS(i)!==`files`||!a||!n(a.path,e))continue;if(!t.every(e=>a.entries.some(t=>n(t.fullPath,e.path)))){r=!1;continue}let o=jS(i,_r);X(i.id,e=>{let r=e.listing;if(!r)return{};let a=[...r.entries],s=!1;for(let e of t){let t=a.findIndex(t=>n(t.fullPath,e.path));if(t<0)continue;let c=a[t],l=e.isDirectory?c.size:e.size;if(l===c.size&&c.modified===e.modified&&c.created===e.created&&c.isHidden===e.isHidden&&c.isSystem===e.isSystem)continue;let u={...c,size:l,modified:e.modified,created:e.created,isHidden:e.isHidden,isSystem:e.isSystem};a.splice(t,1),o.sort===`name`?a.splice(t,0,u):(a.splice(Rt(a,u,o),0,u),(r.total??0)>a.length&&ti.current.add(i.id)),s=!0}return s?{listing:{...r,entries:a,signature:r.signature+1}}:{}})}return r},[X,_r]);(0,V.useEffect)(()=>{if(T.available)return Gt(`fs.changed`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;if(e.entries&&e.entries.length>0&&Vo(t,e.entries))return;let r=Y.current.tabs.filter(e=>DS(e)===`files`&&n(OS(e),t)),i=Y.current.tabs.filter(e=>{let r=OS(e);return DS(e)===`files`&&r.length>0&&y(r)&&n(p(r),t)});if(r.length!==0||i.length!==0){Te(t);for(let e of i){let r=Y.current.tabs.find(t=>t.id===e.id),i=r?OS(r):``;r&&DS(r)===`files`&&!r.loading&&y(i)&&n(p(i),t)&&Z(e.id,i,!0)}r.length!==0&&Ye(t,!0,yr,0,void 0,void 0,!0).then(e=>{let t=t=>Zr({...e,folderSizes:{...t?.folderSizes??{},...e.folderSizes},counts:{...t?.counts??{},...e.counts}}),i=(r,a)=>{window.setTimeout(()=>{let o=Y.current.tabs.find(e=>e.id===r);o&&DS(o)===`files`&&n(OS(o),e.path)&&(o.loading?a>1&&i(r,a-1):X(r,()=>({listing:t(o.listing??void 0)})))},300)};for(let a of r){let r=Y.current.tabs.find(e=>e.id===a.id);r&&DS(r)===`files`&&n(OS(r),e.path)&&(r.loading?i(a.id,10):X(a.id,()=>({listing:t(r.listing??void 0)})))}},()=>void 0)}})},[yr,Z,X,Vo,Zr]);let Ho=K.index>0,Uo=K.index<K.history.length-1,Wo=(e,t)=>{let r=jS(e,_r),i=e.listing?.path??e.history[e.index]??``,a=y(i),o=a&&x(i);return(0,G.jsx)(Eu,{platform:I?.platform,confirmDelete:z?.confirmDelete??Be().confirmDelete,cutPaths:$n,previewVideoAudio:z?.previewVideoAudio??Be().previewVideoAudio,previewVideoAutoplay:z?.previewVideoAutoplay??Be().previewVideoAutoplay,showDetails:!1,onPreviewInfo:t?Jt:Xt,onActivate:()=>en(t?`primary`:`secondary`),enableShortcuts:!pr||(t?$t===`primary`:$t===`secondary`),error:e.error,find:e.id===gr.id?{...R,currentPath:kr<0?null:Or[kr]}:void 0,selectMatchesToken:e.id===gr.id?Ge:0,imageStripHeight:wr,listing:e.listing,loading:e.loading,onImageStripHeight:go,readOnly:a&&!o||Ml(e.listing?.path??``),onOpen:(t,n)=>{n?Ci(t):Z(e.id,t)},onOpenFile:(t,n)=>{Ml(t)?Jl(t).catch(e=>void De(NS(e))):S(t)?z?.archiveHandler??Be().archiveHandler?n?Ci(t):Z(e.id,t):N(t):y(t)?(async()=>{let e=await Se(t,pt.current,IS(t));if(!e.path&&Ce(e.error)){let n=p(t),r=$e(n);r&&Je(n);let i=await Fe(n,!!r);i&&(Ze(n,i),e=await Se(t,pt.current,i))}e.path?N(e.path):e.error&&De(e.error)})():N(t)},onRefresh:()=>{let t=e.listing?.path;t&&wi(t)},onLoadMore:()=>void ri(e.id),onLoadRest:()=>void ai(e.id),onEnsureComplete:()=>void si(e.id),selectAllToken:e.id===gr.id?Q:0,onRename:Ti,onSelectionCountChange:t?Aa:ja,onSetTags:(t,n,r)=>vo(e.id,t,n,r),selectionMenuRequest:t?En.primary:En.secondary,onSort:t=>yo(e.id,t),onPaste:io,onClipboardChanged:()=>void qa(),onTransfer:so,onAddToTray:e=>void Ba(e),onAddFavorite:e=>void Ha(e),onRemoveFavorite:e=>void Ua(e),favoritePaths:At,onExtractArchive:(e,t)=>void Qo(e,t),onOpenAsArchive:e=>void ts(e),onAddToStartMenu:(e,t,n)=>void es(e,t,n),openOnSingleClick:z?.openOnSingleClick??Be().openOnSingleClick,pendingRename:On&&t===($t===`primary`)&&n(On.directory,e.listing?.path??``)?On.path:null,pendingRenameToken:On?.token??0,refreshToken:Vt,shortcuts:B,showCheckboxes:z?.showCheckboxes??Be().showCheckboxes,showImages:Cr,view:r})},Ko=R.open&&(0,G.jsx)(u_,{current:kr,focusToken:He,matchCase:R.matchCase,mode:R.mode,onClose:Fr,onMatchCase:()=>Re(e=>({...e,matchCase:!e.matchCase})),onMode:()=>Re(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Vr(1),onPrevious:()=>Vr(-1),onQuery:e=>Re(t=>({...t,query:e})),onRegex:()=>Re(e=>({...e,regex:!e.regex})),query:R.query,regex:R.regex,total:Or.length,onSelectMatches:Or.length>0?()=>qe(e=>e+1):void 0}),qo=q===`files`&&y(dr),Jo=qo&&x(dr),Yo=qo&&K.listing?.archiveEncrypted===!0,Xo=async(e,t,n=!1)=>{let r=p(e),i=await Qe(r,t,pt.current,IS(r),n);if(!i.ok&&Ce(i.error)){let e=$e(r);e&&Je(r);let a=await Fe(r,!!e);a&&(Ze(r,a),i=await Qe(r,t,pt.current,a,n))}return i.ok?null:i.error??``},Zo=async(e,t)=>{let r=PS(e);if(!r)return null;let i=t===`named`;if(t===`auto`){let t=n(e,dr)?K.listing?.entries??[]:(await Ye(e,!1,!1,pt.current,IS(e))).entries;i=!(t.length===1&&t[0].isDirectory)}let a=r.includes(`\\`)?`\\`:`/`;return i?`${r.replace(/[\\/]+$/,``)}${a}${FS(e)}`:r},Qo=async(t,r)=>{let i=r.endsWith(`-delete`),a=i?r.slice(0,-7):r,o=t.map(p),s=[];if(a===`choose`){let e=PS(o[0]),t=e?await to(e):null;if(!t)return;for(let e of o)s.push({archive:e,target:t})}else for(let e of o){let t=await Zo(e,a);t&&s.push({archive:e,target:t})}let c=[];for(let{archive:e,target:t}of s){let n=await Xo(e,t,i);n!==null&&c.push(n.length>0&&s.length>1?`${v(e)}: ${n}`:n)}Ie();for(let e of new Set([...s.map(e=>e.target),dr]))wi(e);if(c.length>0){De(`${e(`could_not_extract_the_archive`)}\n${c.join(`
`)}`);return}let l=i&&y(dr)?s.find(e=>n(p(dr),e.archive)):void 0;if(l){let e=PS(l.archive)??dr;X(K.id,t=>({history:t.history.map((n,r)=>r===t.index?e:n)})),Z(K.id,e,!0)}},$o=async(e,t)=>{await Qo([e],t)},es=async(t,n,r)=>{let i=await kt(t,n,r);i.ok?r&&!i.pinned&&De(i.error??e(`the_shortcut_was_added_but_windows_did_not_pin_it`)):De(i.error??e(`could_not_add_the_shortcut`))},ts=async t=>{await Xe(t)?(a(t),Z(K.id,t)):De(e(`this_file_could_not_be_opened_as_an_archive`))},ns=async e=>{qo&&await $o(dr,e)},rs=async()=>{qo&&await $o(dr,`choose`)},is=(0,G.jsxs)(qS,{children:[(0,G.jsx)(JS,{"data-shortcut":W(B.goBack),disabled:!Ho,onClick:e=>{K.index>0&&vn(e)?Ci(K.history[K.index-1]):Pa()},onContextMenu:e=>{K.index<=0||(e.preventDefault(),fn({x:e.clientX,y:e.clientY,tab:K,direction:`back`}))},title:e(`back`),type:`button`,children:(0,G.jsx)(mi,{})}),(0,G.jsx)(JS,{"data-shortcut":W(B.goForward),disabled:!Uo,onClick:e=>{K.index<K.history.length-1&&vn(e)?Ci(K.history[K.index+1]):Fa()},onContextMenu:e=>{K.index>=K.history.length-1||(e.preventDefault(),fn({x:e.clientX,y:e.clientY,tab:K,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,G.jsx)(hi,{})}),(0,G.jsx)(JS,{"data-shortcut":W(B.goUp),disabled:q!==`files`||!fr,onClick:e=>{fr&&(vn(e)?Ci(fr):sa(fr))},title:e(`up_one_level`),type:`button`,children:(0,G.jsx)(di,{})}),(0,G.jsx)(__,{focusToken:Lt,icon:Tr,label:q===`files`?void 0:e(Dp[q]),onContextMenu:q===`files`?(e,t,n)=>gn({x:t,y:n,path:e}):void 0,onNavigate:sa,path:q===`files`?dr:ur}),q===`files`&&(!qo||Jo)&&(0,G.jsx)(JS,{onClick:e=>Oa(e,dr,()=>void Z(K.id,dr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,G.jsx)(pi,{})}),(0,G.jsx)(JS,{"data-shortcut":W(B.find),onClick:()=>q===`files`?Ir():Lr(),title:e(`search`),type:`button`,children:(0,G.jsx)(ui,{})}),wn.primary>0&&(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(iS,{}),(0,G.jsx)(JS,{onClick:e=>Ma(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,G.jsx)(ba,{})})]}),(0,G.jsx)(`span`,{ref:Bn,style:{display:`contents`}}),qo&&(0,G.jsxs)(YS,{children:[(0,G.jsx)(iS,{}),Yo&&(0,G.jsxs)(XS,{title:e(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,G.jsx)(xa,{size:12}),e(`encrypted`)]}),(0,G.jsx)(JS,{onClick:()=>void rs(),onContextMenu:e=>{e.preventDefault(),ln({x:e.clientX,y:e.clientY})},title:e(`extract_archive`),type:`button`,children:(0,G.jsx)(Li,{})}),(0,G.jsx)(Mo,{icon:(0,G.jsx)(la,{size:15}),onChange:e=>{let t=Number(e);ft(t),pt.current=t,qo&&Z(K.id,dr,!0)},options:TS.map(t=>({...t,label:e(t.label)})),tooltip:`${e(`archive_encoding`)}: ${e(TS.find(e=>e.value===String(dt))?.label??`auto`)}`,value:String(dt)})]})]}),as=et.open?{...et,index:ot}:null,os=t=>{let n=Mp(t);return n?e(Dp[n]):Fl(t,xr)??Hn(Sr,t,Fp(t)||e(`files`))};return(0,G.jsx)(zn,{value:Sr,children:(0,G.jsxs)(VS,{$rounded:Ae,children:[(0,G.jsx)(um,{settings:z,theme:Et}),(0,G.jsx)(rx,{activeId:K.id,closedTabs:qn,groups:m.map(e=>({...e,count:Do.filter(t=>t.group===e.id).length})),selectedTabs:u,onClose:Mi,onGroupContextMenu:(e,t,n)=>O({x:t,y:n,group:e}),onNewTab:()=>Ci(),onReorder:bo,onReorderGroup:ea,onReorderGroupToEnd:na,onReorderToEnd:ta,savedGroups:C.map(e=>({name:e.name,color:e.color,count:e.tabs.length})),onRestoreSavedGroup:Zi,onOpenHistory:e=>ki(`history`,e),onRestoreClosed:Fi,onTabContextMenu:aa,onTabSelect:Ri,onToggleGroup:Wi,onTransferToTab:so,onSelect:c,onViewChange:po,onColumns:mo,onShowImages:ho,showImages:Cr,tasks:An,onClearTasks:co,activityOpen:Nn,onActivityOpenChange:Pn,panel:Fn,onPanelChange:In,trayCount:nr.length+Yn.length,trayVisible:er,onToggleTray:oo,split:pr,canSplit:q===`files`,onToggleSplit:da,details:H,canDetails:q===`files`||q===`recycle`||q===`gallery`,onToggleDetails:()=>Ut(e=>!e),currentFolder:q===`files`&&!Ml(dr)?dr:``,shortcuts:B,view:vr,tabs:t.filter(e=>!e.hidden).map(n=>{let r=DS(n),i=OS(n),a=n.splitWith?t.find(e=>e.id===n.splitWith):void 0,o=a?OS(a):``;return{id:n.id,kind:r,path:a?`${i}  |  ${o}`:i,place:r===`files`?Vn(Sr,i):void 0,archive:r===`files`&&y(i),split:!!a,pinned:n.pinned,groupId:n.group,title:r===`files`?Fl(i,xr)??Hn(Sr,i,v(i)||e(`files`)):e(Dp[r]),partner:a?{title:Fl(o,xr)??Hn(Sr,o,v(o)||e(`files`)),place:Vn(Sr,o)}:void 0}})}),(0,G.jsxs)(HS,{children:[(0,G.jsx)(N_,{activeKind:q,asideRef:Ln,currentPath:q===`files`?ur:``,drives:he,historyVersion:jt,onNavigate:sa,onOpenView:ki,homePath:ce.find(e=>e.kind===`home`)?.path??``,places:ce,recent:ht,recentLimit:_t,version:Ft}),(0,G.jsxs)(GS,{ref:Ar,children:[(0,G.jsxs)(nC,{children:[(0,G.jsxs)(rC,{children:[q!==`files`&&is,(0,G.jsx)(KS,{children:(0,G.jsxs)(V.Suspense,{fallback:null,children:[q!==`files`&&et.open&&(0,G.jsx)(u_,{current:ot,focusToken:rt,matchCase:et.matchCase,mode:et.mode,onClose:Rr,onMatchCase:()=>tt(e=>({...e,matchCase:!e.matchCase})),onMode:()=>tt(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>zr(1),onPrevious:()=>zr(-1),onQuery:e=>tt(t=>({...t,query:e})),onRegex:()=>tt(e=>({...e,regex:!e.regex})),placeholder:e(`search`),query:et.query,regex:et.regex,total:lt,onSelectMatches:q===`gallery`||q===`recycle`?()=>qe(e=>e+1):void 0}),q===`files`?pr&&J?(0,G.jsxs)(QS,{ref:Ea,children:[(0,G.jsxs)($S,{style:{flex:j},children:[(0,G.jsxs)(ZS,{$active:$t===`primary`,onPointerDown:()=>en(`primary`),children:[(0,G.jsx)(JS,{"data-shortcut":W(B.goBack),disabled:!Ho,onClick:e=>{let t=K.index-1;t<0||(vn(e)?Ci(K.history[t]):xi(K.id,K.history[t],t))},onContextMenu:e=>{K.index<=0||(e.preventDefault(),fn({x:e.clientX,y:e.clientY,tab:K,direction:`back`}))},title:e(`back`),type:`button`,children:(0,G.jsx)(mi,{})}),(0,G.jsx)(JS,{"data-shortcut":W(B.goForward),disabled:!Uo,onClick:e=>{let t=K.index+1;t>=K.history.length||(vn(e)?Ci(K.history[t]):xi(K.id,K.history[t],t))},onContextMenu:e=>{K.index>=K.history.length-1||(e.preventDefault(),fn({x:e.clientX,y:e.clientY,tab:K,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,G.jsx)(hi,{})}),(0,G.jsx)(JS,{"data-shortcut":W(B.goUp),disabled:!fr,onClick:e=>{fr&&(vn(e)?Ci(fr):Z(K.id,fr))},title:e(`up_one_level`),type:`button`,children:(0,G.jsx)(di,{})}),(0,G.jsx)(__,{focusToken:$t===`primary`?Lt:void 0,onContextMenu:(e,t,n)=>gn({x:t,y:n,path:e}),onNavigate:(e,t)=>t?Ci(e):void Z(K.id,e),path:dr}),(0,G.jsx)(JS,{onClick:e=>Oa(e,dr,()=>void Z(K.id,dr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,G.jsx)(pi,{})}),(0,G.jsx)(JS,{"data-shortcut":W(B.find),onClick:Ir,title:e(`search`),type:`button`,children:(0,G.jsx)(ui,{})}),wn.primary>0&&(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(iS,{}),(0,G.jsx)(JS,{onClick:e=>Ma(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,G.jsx)(ba,{})})]})]}),Wo(K,!0),$t===`primary`&&Ko]}),(0,G.jsx)(eC,{onDoubleClick:()=>M(.5),onPointerDown:Da,title:e(`drag_to_resize_double_click_to_reset`)}),(0,G.jsxs)($S,{$enter:!0,style:{flex:1-j},children:[(0,G.jsxs)(ZS,{$active:$t===`secondary`,onPointerDown:()=>en(`secondary`),children:[(0,G.jsx)(JS,{"data-shortcut":W(B.goBack),disabled:J.index<=0,onClick:e=>{let t=J.index-1;t<0||(vn(e)?Ci(J.history[t]):xi(J.id,J.history[t],t))},onContextMenu:e=>{J.index<=0||(e.preventDefault(),fn({x:e.clientX,y:e.clientY,tab:J,direction:`back`}))},title:e(`back`),type:`button`,children:(0,G.jsx)(mi,{})}),(0,G.jsx)(JS,{"data-shortcut":W(B.goForward),disabled:J.index>=J.history.length-1,onClick:e=>{let t=J.index+1;t>=J.history.length||(vn(e)?Ci(J.history[t]):xi(J.id,J.history[t],t))},onContextMenu:e=>{J.index>=J.history.length-1||(e.preventDefault(),fn({x:e.clientX,y:e.clientY,tab:J,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,G.jsx)(hi,{})}),(0,G.jsx)(JS,{"data-shortcut":W(B.goUp),disabled:!hr,onClick:e=>{hr&&(vn(e)?Ci(hr):Z(J.id,hr))},title:e(`up_one_level`),type:`button`,children:(0,G.jsx)(di,{})}),(0,G.jsx)(__,{focusToken:$t===`secondary`?Lt:void 0,onContextMenu:(e,t,n)=>gn({x:t,y:n,path:e}),onNavigate:(e,t)=>t?Ci(e):void Z(J.id,e),path:mr}),(0,G.jsx)(JS,{onClick:e=>Oa(e,mr,()=>void Z(J.id,mr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,G.jsx)(pi,{})}),(0,G.jsx)(JS,{"data-shortcut":W(B.find),onClick:Ir,title:e(`search`),type:`button`,children:(0,G.jsx)(ui,{})}),wn.secondary>0&&(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(iS,{}),(0,G.jsx)(JS,{onClick:e=>Ma(`secondary`,e),title:e(`selection_menu`),type:`button`,children:(0,G.jsx)(ba,{})})]})]}),Wo(J,!1),$t===`secondary`&&Ko]})]}):(0,G.jsxs)(G.Fragment,{children:[is,(0,G.jsxs)(tC,{children:[Wo(K,!0),Ko]})]}):q===`home`?(0,G.jsx)(dS,{platform:I?.platform,drives:he,find:as,historyVersion:jt,onSearchMatches:ut,homePath:ce.find(e=>e.kind===`home`)?.path??``,onDrivesChanged:Eo,onHistoryChanged:()=>Mt(e=>e+1),onAddToTray:e=>void Ba(e),onAddFavorite:e=>void Ha(e),onRemoveFavorite:e=>void Ua(e),favoritePaths:At,onExtractArchive:(e,t)=>void Qo(e,t),onOpenAsArchive:e=>void ts(e),onAddToStartMenu:(e,t,n)=>void es(e,t,n),settingsVersion:Ft,theme:Et,onOpen:sa,onLayoutChanged:wo,onPlacesChanged:ue,onRecentCleared:To,places:ce,recent:ht,recentLimit:_t,visibilityVersion:Vt}):q===`settings`?(0,G.jsx)(fS,{appInfo:I,find:as,focusSection:L,onSearchMatches:ut,onSettingsChanged:wo}):q===`gallery`?(0,G.jsx)(pS,{platform:I?.platform,toolbarSlot:Rn,onStatusChange:Wn,confirmDelete:z?.confirmDelete??Be().confirmDelete,find:as,onSearchMatches:ut,openOnSingleClick:z?.openOnSingleClick??Be().openOnSingleClick,onAddToTray:e=>void Ba(e),onAddFavorite:e=>void Ha(e),onRemoveFavorite:e=>void Ua(e),favoritePaths:At,onExtractArchive:(e,t)=>void Qo(e,t),onOpenAsArchive:e=>void ts(e),onAddToStartMenu:(e,t,n)=>void es(e,t,n),shortcuts:B,showCheckboxes:z?.showCheckboxes??Be().showCheckboxes,selectMatchesToken:Ge,onPreviewChange:ha,view:vr}):q===`history`?(0,G.jsx)(hS,{onOpen:(e,t)=>t?Ci(e):sa(e),onStatusChange:Wn,toolbarSlot:Rn}):(0,G.jsx)(mS,{find:as,toolbarSlot:Rn,onStatusChange:Wn,onOpenLocation:sa,onShowDetails:()=>Ut(!0),platform:I?.platform,selectMatchesToken:Ge,onPreviewChange:ga})]})},q)]}),(q===`files`||q===`gallery`||q===`recycle`)&&(0,G.jsx)(Es,{emptyNote:e(`nothing_selected`),info:ya,onWidth:fa,open:H,selectionNote:Ca,videoAudio:z?.previewVideoAudio??Be().previewVideoAudio,videoAutoplay:z?.previewVideoAutoplay??Be().previewVideoAutoplay,width:Wt})]}),(0,G.jsxs)(cC,{children:[(0,G.jsx)(`span`,{children:wa}),I?(0,G.jsxs)(iC,{children:[(0,G.jsx)(ap,{}),Ta&&(0,G.jsx)(_f,{git:Ta}),(0,G.jsxs)(`span`,{children:[`v`,I.version,` · `,I.platform]}),I.debug&&(0,G.jsx)(sC,{children:`debug`}),be?.available&&(0,G.jsxs)(aC,{onClick:e=>{Oe(`updates`),ki(`settings`,vn(e))},title:e(`version_version_is_available`,{version:be.latest}),type:`button`,children:[(0,G.jsx)(oC,{}),e(`update_available`)]})]}):(0,G.jsxs)(iC,{children:[Ta&&(0,G.jsx)(_f,{git:Ta}),(0,G.jsx)(`span`,{children:e(`browser_preview`)})]})]})]})]}),(0,G.jsx)(fl,{clipboardItems:Yn,clipboardMove:Zn,currentDirectory:q===`files`?ur:``,items:nr,onAdd:e=>void Ba(e),onClear:Wa,onClose:()=>tr(!1),onCopyToClipboard:e=>void Ja(e),onPosition:ao,onRemove:Va,onTransfer:so,position:sr,visible:er}),tn&&(0,G.jsx)(ko,{creationOnly:!0,directory:tn.directory,menu:{x:tn.x,y:tn.y,paths:[],background:!0},onClose:()=>nn(null),onCreateFile:e=>void Na(e),onCreateFolder:e=>void Na(null,e),shortcuts:B}),pn&&(0,G.jsx)(ko,{allowCompression:!0,directory:PS(pn.path)??pn.path,menu:{x:pn.x,y:pn.y,paths:[pn.path]},onAddToTray:e=>void Ba(e),onAddFavorite:e=>void Ha(e),onRemoveFavorite:e=>void Ua(e),favoritePaths:At,onExtractArchive:(e,t)=>void Qo(e,t),onOpenAsArchive:e=>void ts(e),onAddToStartMenu:(e,t,n)=>void es(e,t,n),onArchiveCreated:e=>{e&&wi(PS(pn.path)??pn.path)},onClose:()=>gn(null),onCompressTo:(e,t)=>xn({paths:e,name:t}),onCopy:(e,t)=>void Dt(e,t),onDelete:e=>void Tt(e,!1).then(()=>wi(PS(pn.path)??pn.path)),onOpen:(e,t)=>t?Ci(e):void Z(K.id,e),onOpenFile:e=>void N(e),onPaste:e=>void Nt(e).then(t=>{t.ok&&wi(e)}),onRefresh:()=>wi(pn.path),shortcuts:B,target:{path:pn.path,isDirectory:!0}}),bn&&(0,G.jsx)(Go,{initialDirectory:PS(pn?.path??dr)??dr,initialName:bn.name,onCancel:()=>xn(null),onCompress:async e=>{let t=await wt(bn.paths,e);return!t.ok&&t.error&&De(t.error),t.ok}}),dn&&(0,G.jsx)(_o,{items:[{label:os(dn.tab.history[dn.tab.index]??``),icon:(0,G.jsx)(Pp,{location:dn.tab.history[dn.tab.index]??``}),tooltip:dn.tab.history[dn.tab.index]??``,disabled:!0,onSelect:()=>void 0},...dn.tab.history.map((e,t)=>({path:e,index:t})).filter(({index:e})=>dn.direction===`back`?e<dn.tab.index:e>dn.tab.index).sort((e,t)=>dn.direction===`back`?t.index-e.index:e.index-t.index).slice(0,24).map(({path:e,index:t})=>({label:os(e),icon:(0,G.jsx)(Pp,{location:e}),tooltip:e,onSelect:()=>{let n=dn.tab;fn(null),xi(n.id,e,t)}}))],onClose:()=>fn(null),x:dn.x,y:dn.y}),E&&`tab`in E&&(0,G.jsx)(_o,{items:ia(E.tab),onClose:()=>O(null),x:E.x,y:E.y}),E&&`group`in E&&(0,G.jsx)(_o,{items:oa(E.group),onClose:()=>O(null),x:E.x,y:E.y}),k&&(0,G.jsx)(Nm,{colors:k.kind===`new-group`?bS.map((t,n)=>({value:t,label:e(xS[n])})):void 0,confirmLabel:e(`ok`),initial:k.kind===`rename-group`?k.value:e(`group`),initialColor:k.kind===`new-group`?bS[m.length%bS.length]:void 0,onCancel:()=>te(null),onConfirm:ra,title:k.kind===`rename-group`?e(`rename_group`):e(`new_group`)}),cn&&(0,G.jsx)(_o,{items:[{label:e(`extract_here`),onSelect:()=>void ns(`here`)},{label:e(`extract_to_a_folder_named_after_the_archive`),onSelect:()=>void ns(`named`)},{label:e(`auto_extract_to_the_current_folder`),onSelect:()=>void ns(`auto`)},{label:e(`extract_here_and_delete`),separatorBefore:!0,onSelect:()=>void ns(`here-delete`)},{label:e(`extract_to_a_folder_and_delete_archive`),onSelect:()=>void ns(`named-delete`)},{label:e(`auto_extract_and_delete_archive`),onSelect:()=>void ns(`auto-delete`)}],onClose:()=>ln(null),x:cn.x,y:cn.y}),ir&&(0,G.jsx)(hm,{action:ir.prompt.action,delaySeconds:ir.prompt.delaySeconds,hits:ir.prompt.hits,onCancel:()=>{ir.resolve(!1),ar(null)},onConfirm:()=>{ir.resolve(!0),ar(null)},permanent:ir.prompt.permanent},ir.id),(0,G.jsx)(Um,{}),(0,G.jsx)(e_,{}),(0,G.jsx)($g,{}),je&&(0,G.jsx)(eh,{request:je}),Me&&(0,G.jsx)(Tg,{conflicts:Me.conflicts,move:Me.move,defaultAction:z?.conflictDefaultAction??Be().conflictDefaultAction,remember:z?.conflictRememberChoice??Be().conflictRememberChoice,onResolve:e=>{Me.resolve(e),Le(null)}}),ne&&(0,G.jsx)(Vx,{code:ne.code,deviceName:ne.deviceName,onAccept:()=>{Wl(ne.requestId,!0),ie(null)},onReject:()=>{Wl(ne.requestId,!1),ie(null)}}),(0,G.jsx)(Mx,{}),(0,G.jsx)(ee,{})]})})}var VS=C.div`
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
`,HS=C.div`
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
`,US=C.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--text-muted);
`,WS=C.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
    background: transparent;
`,GS=C.main`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    margin-left: 56px;
`,KS=C.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    ${Me}
`,qS=C.header`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,JS=rS,YS=C.div`
    display: flex;
    align-items: center;
    gap: 7px;
    margin-left: auto;
`,XS=C.span`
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
`,ZS=C.div`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.07)`:`rgba(var(--bg-rgb), 0.58)`};
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    transition: background 140ms ease;
`,QS=C.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,$S=C.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
    ${({$enter:e})=>e?R:``}
`,eC=C.div`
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
        ${we}
    }

    &:hover::before,
    &:active::before {
        background: var(--accent-primary);
        box-shadow: 0 0 6px rgba(var(--accent-rgb), 0.45);
    }
`,tC=C.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,nC=C.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,rC=C.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,iC=C.span`
    display: inline-flex;
    align-items: center;
    gap: 10px;
`,aC=C.button`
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
`,oC=C.span`
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.22);
`,sC=C.span`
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
`,cC=C.footer`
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
`;async function lC(){return T.available?await T.request(`picker.request`,void 0,5e3):null}document.documentElement.dataset.theme=ie()?`dark`:`light`;var uC=typeof CSS<`u`&&(CSS.supports(`backdrop-filter`,`blur(1px)`)||CSS.supports(`-webkit-backdrop-filter`,`blur(1px)`));document.documentElement.classList.toggle(`backdrop-blur`,uC),window.addEventListener(`pagehide`,Ya);var dC=document.getElementById(`root`),fC=new URLSearchParams(window.location.search).get(`picker`),pC=fC===`folder`||fC===`file`||fC===`save`?(0,V.lazy)(()=>uS(()=>import(`./PickerWindow-B_bXDoDx.js`).then(e=>({default:e.PickerWindow})),__vite__mapDeps([11,1,2,3,4,6,8,0,5]))):null,mC=pC===null?Promise.resolve(null):lC().catch(()=>null);if(dC){let e=e=>{Ga(),(0,Pt.createRoot)(dC).render((0,G.jsx)(V.StrictMode,{children:(0,G.jsx)(k,{children:pC===null?(0,G.jsx)(BS,{}):(0,G.jsx)(V.Suspense,{fallback:null,children:(0,G.jsx)(pC,{defaultExtension:e?.defaultExtension??``,extensions:e?.extensions??[],types:e?.types??``,typeIndex:e?.typeIndex??0,initial:e?.initial??``,initialName:e?.initialName??``,lastExtension:e?.lastExtension??``,mode:fC===`folder`?`folder`:`file`,multiple:e?.multiple??!1,save:fC===`save`})})})}))};Promise.all([I().catch(()=>null),mC]).then(([t,n])=>{t!==null&&(ln(t.shortcuts),l(t.timeFormat,t.timeFormatPattern)),e(n)})}export{Mo as $,Bn as $t,hu as A,Ta as At,Zl as B,Zi as Bt,Pp as C,ki as Ct,_u as D,_i as Dt,Eu as E,Bi as Et,Xl as F,ba as Ft,rl as G,ui as Gt,ru as H,_a as Ht,$l as I,Ki as It,gc as J,Ca as Jt,Gc as K,sa as Kt,Ul as L,ca as Lt,Yl as M,Oa as Mt,nu as N,yi as Nt,cu as O,la as Ot,Vl as P,xa as Pt,tc as Q,Vn as Qt,Hl as R,Sa as Rt,Up as S,Da as St,Mp as T,si as Tt,Gl as U,pi as Ut,eu as V,vi as Vt,Pl as W,fi as Wt,Xs as X,Ea as Xt,ic as Y,Ei as Yt,rc as Z,Fi as Zt,Kp as _,Yt as _n,pa as _t,Bx as a,un as an,Qa as at,Xp as b,Jt as bn,Xi as bt,N_ as c,dn as cn,ji as ct,$g as d,vn as dn,hi as dt,Cn as en,ko as et,Tg as f,Zt as fn,di as ft,lm as g,Xt as gn,Si as gt,hm as h,tn as hn,gi as ht,Lx as i,yn as in,to as it,Ql as j,wa as jt,pu as k,bi as kt,__ as l,fn as ln,Li as lt,Um as m,Qt as mn,Di as mt,rS as n,Mn as nn,go as nt,Bb as o,bn as on,$a as ot,Xm as p,qt as pn,aa as pt,Tc as q,ga as qt,iS as r,Tn as rn,no as rt,Rb as s,mn as sn,Ma as st,uS as t,wn as tn,_o as tt,u_ as u,pn as un,mi as ut,Gp as v,$t as vn,Oi as vt,Ip as w,ci as wt,Zp as x,Gt as xn,li as xt,qp as y,nn as yn,Vi as yt,tu as z,qi as zt};