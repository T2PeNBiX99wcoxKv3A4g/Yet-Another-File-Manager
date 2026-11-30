const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/OverviewView-BeBZUbo7.js","assets/dist-Ct-XC0S-.js","assets/ConfirmDialog-1F54sfI3.js","assets/theme-C8KR5QIf.js","assets/theme--y6MTsAR.css","assets/textSearch-BLnEyK7f.js","assets/operations-CFAUBnRt.js","assets/SettingsView-B__ks7Zp.js","assets/GalleryView-DNtr7_62.js","assets/RecycleView-Bqo8c9Fx.js","assets/HistoryView-CUc8gidE.js","assets/PickerWindow-C0MA16cP.js"])))=>i.map(i=>d[i]);
import{C as e,D as t,E as n,O as r,S as i,T as a,_ as o,a as s,b as c,c as l,f as u,h as d,k as f,l as p,m,p as h,r as g,s as _,u as v,v as y,w as b,x,y as S}from"./theme-C8KR5QIf.js";import{A as C,C as w,N as T,O as E,S as D,T as O,_ as k,b as ee,g as A,i as te,k as j,m as ne,p as re,r as M,u as ie,v as N,y as ae}from"./dist-Ct-XC0S-.js";import{$ as oe,A as se,B as ce,C as le,D as ue,E as de,G as fe,I as pe,K as P,L as me,N as he,P as F,St as ge,T as _e,V as I,W as ve,X as ye,Z as be,_t as xe,a as Se,b as Ce,bt as we,c as L,ct as Te,d as Ee,dt as De,et as Oe,f as ke,ft as Ae,g as je,gt as Me,ht as Ne,i as Pe,it as Fe,j as Ie,k as Le,l as Re,mt as ze,n as R,nt as Be,o as Ve,ot as He,pt as Ue,r as z,s as We,t as Ge,u as Ke,ut as qe,vt as Je,w as Ye,x as Xe,y as Ze,yt as Qe}from"./ConfirmDialog-1F54sfI3.js";import{A as $e,C as et,D as tt,E as nt,F as rt,M as it,N as at,O as ot,P as st,S as ct,T as lt,_ as ut,a as dt,b as ft,c as pt,d as mt,f as ht,g as gt,h as _t,i as vt,j as yt,k as B,l as bt,m as xt,n as St,o as Ct,p as wt,r as Tt,s as Et,t as Dt,u as Ot,v as kt,w as At,x as jt,y as Mt}from"./operations-CFAUBnRt.js";var V=T(C(),1),H=r(),Nt=new Map,Pt=new Map,Ft=new Set,It=new Set,Lt=new Map;async function Rt(e){if(O.available){if(Ft.has(e))It.add(e);else{Ft.add(e);try{let t=Pt.get(e)??0,n=await O.request(`app.ping.pending`,{type:e,since:t});Pt.set(e,n.version??t);for(let t of n.items??[]){let n;try{n=JSON.parse(t.json)}catch{continue}for(let t of[...Nt.get(e)??[]])try{t(n)}catch{}}}catch{}finally{Ft.delete(e),It.delete(e)&&Rt(e)}}}}function zt(e,t){let n=Nt.get(e);n||(n=new Set,Nt.set(e,n));let r=e=>t(e);return n.add(r),!Lt.has(e)&&O.available&&Lt.set(e,O.on(t=>{t.type===e&&Rt(e)})),n.size===1&&Rt(e),()=>{n.delete(r),n.size>0||(Nt.delete(e),Lt.get(e)?.(),Lt.delete(e))}}var Bt={managed:0,private:0,workingSet:0,available:0};async function Vt(){return O.available?await O.request(`app.memory`):Bt}async function U(){return O.available?await O.request(`app.memory.trim`):Bt}async function Ht(){O.available&&await O.request(`app.openCrashDumps`)}var Ut={registered:!1,pathMatches:!1,registeredPath:null};async function Wt(){return O.available?await O.request(`app.scheme`):Ut}async function Gt(e){return O.available?await O.request(`app.scheme.set`,{enabled:e}):Ut}var Kt={supported:!1,mode:`none`,active:!1,error:null};async function qt(){return O.available?await O.request(`app.startup`):Kt}async function Jt(e){return O.available?await O.request(`app.startup.set`,{mode:e}):Kt}async function Yt(){return O.available?(await O.request(`app.tasks`)).tasks:[]}async function Xt(){O.available&&await O.request(`app.tasks.clear`)}async function Zt(e,t){return O.available?(await O.request(`app.tasks.start`,{kind:e,label:t})).id??null:null}async function Qt(e,t=null){O.available&&e&&await O.request(`app.tasks.finish`,{id:e,failed:t!==null,error:t})}var $t={};function en(e){let t={};for(let[n,r]of Object.entries(e??{}))t[n]=nn(r);$t=t,cn=sn($t,`openInNewTab`)}function tn(){return{...$t}}function nn(e){return(e??``).split(`|`).map(e=>e.trim()).filter(Boolean)}function rn(e){return e.join(`|`)}function an(e){let t={};for(let[n,r]of Object.entries(e))t[n]=rn(r);return t}function on(e){let t={...$t};for(let[n,r]of Object.entries(e??{}))n in t&&(t[n]=nn(r));return t}function W(e,t,n){return e[t]?.includes(n)??!1}function sn(e,t){return e[t]?.[0]??``}var cn=``;function ln(e){cn=e.trim()}function un(e){let t=cn.split(`+`).filter(Boolean);return t.length!==0&&t.every(t=>t===`ctrl`?e.ctrlKey:t===`alt`?e.altKey:t===`shift`&&e.shiftKey)}function dn(e){let t=[];e.ctrlKey&&t.push(`ctrl`),e.altKey&&t.push(`alt`),e.shiftKey&&t.push(`shift`),e.metaKey&&t.push(`meta`);let n=e.key.toLowerCase();return n!==`control`&&n!==`alt`&&n!==`shift`&&n!==`meta`&&t.push(n===` `?`space`:n),t.join(`+`)}function fn(e){return e.split(`+`).filter(Boolean).map(e=>pn[e]??(e.length===1?e.toUpperCase():e.charAt(0).toUpperCase()+e.slice(1))).join(` + `)}function G(e){return(e??[]).filter(Boolean).map(fn).join(` / `)}var pn={arrowleft:`←`,arrowright:`→`,arrowup:`↑`,arrowdown:`↓`,backspace:`Backspace`,delete:`delete`,enter:`Enter`,escape:`Esc`,space:`Space`,tab:`Tab`};function mn(e){return e instanceof HTMLElement?e.isContentEditable||[`INPUT`,`TEXTAREA`,`SELECT`].includes(e.tagName):!1}var hn={open:!1,query:``,mode:`dim`,matchCase:!1,regex:!1},gn={query:``,mode:`dim`,matchCase:!1,regex:!1,currentPath:null};function _n(e,t){if(t.query.length===0)return[];if(!t.regex){let n=t.matchCase?e:e.toLowerCase(),r=bn(t),i=[],a=0;for(;;){let e=n.indexOf(r,a);if(e<0)break;i.push([e,e+r.length]),a=e+Math.max(r.length,1)}return i.length>0?i:null}let n=Cn(t);if(n===null)return null;let r=[];for(let t of e.matchAll(n))t[0].length!==0&&t.index!==void 0&&r.push([t.index,t.index+t[0].length]);return r.length>0?r:null}var vn=`\0`,yn=``;function bn(e){return e.query!==vn&&(vn=e.query,yn=e.query.toLowerCase()),yn}var xn=`\0`,Sn=null;function Cn(e){let t=`${e.matchCase?`1`:`0`}\0${e.query}`;if(t===xn)return Sn;xn=t;try{Sn=new RegExp(e.query,e.matchCase?`g`:`gi`)}catch{Sn=null}return Sn}function wn(e,t){return _n(e,t)!==null}var Tn=[{kind:`image`,label:`images`},{kind:`video`,label:`videos`},{kind:`document`,label:`documents`},{kind:`audio`,label:`audio`},{kind:`design`,label:`design_files`}],En={image:new Set([`.jpg`,`.jpeg`,`.png`,`.gif`,`.webp`,`.bmp`,`.avif`,`.heic`,`.heif`,`.tif`,`.tiff`,`.svg`,`.ico`,`.tga`,`.dds`,`.hdr`,`.exr`,`.pcx`,`.dib`,`.jxl`,`.jpe`,`.jfif`,`.apng`]),video:new Set([`.mp4`,`.m4v`,`.mov`,`.wmv`,`.avi`,`.mkv`,`.webm`,`.mpg`,`.mpeg`,`.3gp`,`.3g2`,`.ts`,`.m2ts`,`.mts`,`.flv`,`.ogv`,`.asf`,`.vob`,`.rm`,`.rmvb`]),document:new Set([`.pdf`,`.xps`,`.oxps`,`.doc`,`.docx`,`.xls`,`.xlsx`,`.ppt`,`.pptx`,`.odt`,`.ods`,`.odp`]),audio:new Set([`.mp3`,`.m4a`,`.aac`,`.flac`,`.wav`,`.ogg`,`.oga`,`.opus`,`.wma`]),design:new Set([`.psd`,`.psb`,`.ai`,`.eps`])};function Dn(e){let t=kn(e);for(let{kind:e}of Tn)if(En[e].has(t))return e;return null}function On(e){return Dn(e)!==null}function kn(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t).toLowerCase():``}var An=(0,V.createContext)({places:{},useIcons:!1}),jn=An.Provider;function Mn(){return(0,V.useContext)(An)}function Nn(e,t){return e.places[i(t)]}function Pn(e,t,n){return Nn(e,t)?.name||n}var K=w(),Fn=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M3 10.5 12 3l9 7.5`}),(0,K.jsx)(`path`,{d:`M5.5 9.5V21h13V9.5`}),(0,K.jsx)(`path`,{d:`M9.5 21v-6h5v6`})]}),In=e=>(0,K.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,K.jsx)(`path`,{d:`M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2.5h7.5A2.5 2.5 0 0 1 21 10v7.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z`})}),Ln=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M6 3h8l4 4v14H6z`}),(0,K.jsx)(`path`,{d:`M14 3v4h4`})]}),Rn=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{height:7,rx:2,width:18,x:3,y:5}),(0,K.jsx)(`rect`,{height:7,rx:2,width:18,x:3,y:12}),(0,K.jsx)(`path`,{d:`M7 8.5h.01M7 15.5h.01`})]}),zn=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`circle`,{cx:11,cy:11,r:7}),(0,K.jsx)(`path`,{d:`m20 20-3.5-3.5`})]}),Bn=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M12 19V5`}),(0,K.jsx)(`path`,{d:`m5 12 7-7 7 7`})]}),Vn=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M20 11a8 8 0 1 0-2.3 5.7`}),(0,K.jsx)(`path`,{d:`M20 4v7h-7`})]}),Hn=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M12 5v14`}),(0,K.jsx)(`path`,{d:`M5 12h14`})]}),Un=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M19 12H5`}),(0,K.jsx)(`path`,{d:`m12 19-7-7 7-7`})]}),Wn=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M5 12h14`}),(0,K.jsx)(`path`,{d:`m12 5 7 7-7 7`})]}),Gn=e=>(0,K.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`currentColor`,...e,children:(0,K.jsx)(`path`,{d:`M9.2 4.6 19.8 12 9.2 19.4z`})}),Kn=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`circle`,{cx:12,cy:12,r:3.2}),(0,K.jsx)(`path`,{d:`M19.5 13.6a7.6 7.6 0 0 0 0-3.2l1.7-1.3-1.9-3.3-2 .8a7.6 7.6 0 0 0-2.8-1.6L14.2 3h-3.8l-.3 2a7.6 7.6 0 0 0-2.8 1.6l-2-.8-1.9 3.3 1.7 1.3a7.6 7.6 0 0 0 0 3.2l-1.7 1.3 1.9 3.3 2-.8a7.6 7.6 0 0 0 2.8 1.6l.3 2h3.8l.3-2a7.6 7.6 0 0 0 2.8-1.6l2 .8 1.9-3.3z`})]}),qn=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M9 3h6l-1 6 3 3H7l3-3z`}),(0,K.jsx)(`path`,{d:`M12 12v8`})]}),Jn=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M8.5 6h11M8.5 12h11M8.5 18h11`}),(0,K.jsx)(`path`,{d:`M4 6h.01M4 12h.01M4 18h.01`})]}),Yn=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{x:3.5,y:3.5,width:7,height:7,rx:1.5}),(0,K.jsx)(`rect`,{x:13.5,y:3.5,width:7,height:7,rx:1.5}),(0,K.jsx)(`rect`,{x:3.5,y:13.5,width:7,height:7,rx:1.5}),(0,K.jsx)(`rect`,{x:13.5,y:13.5,width:7,height:7,rx:1.5})]}),Xn=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`circle`,{cx:12,cy:12,r:8.5}),(0,K.jsx)(`path`,{d:`M12 7.6V12l3.1 2`})]}),Zn=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{x:3.2,y:5,width:17.6,height:14,rx:2.4}),(0,K.jsx)(`path`,{d:`M8.4 9.8h5a3.1 3.1 0 0 1 0 6.2H8.2`}),(0,K.jsx)(`path`,{d:`M10.4 7.5 7.8 9.8l2.6 2.3`})]}),Qn=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M8 4h10.2A1.8 1.8 0 0 1 20 5.8v7.4`}),(0,K.jsx)(`rect`,{x:4,y:8.4,width:12.4,height:11.4,rx:2}),(0,K.jsx)(`path`,{d:`M8 12.2h4.4`})]}),$n=e=>(0,K.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,K.jsx)(`path`,{d:`M3 12h3.8l2.3-5.5 3.8 11 2.3-5.5H21`})}),er=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M4 7h16`}),(0,K.jsx)(`path`,{d:`M9 7V4.5h6V7`}),(0,K.jsx)(`path`,{d:`M6.5 7l1 13h9l1-13`}),(0,K.jsx)(`path`,{d:`M10 11v6M14 11v6`})]}),tr=e=>(0,K.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,K.jsx)(`path`,{d:`m5 12.5 4.5 4.5L19 6.5`})}),nr=e=>(0,K.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,K.jsx)(`path`,{d:`m6 6 12 12M18 6 6 18`})}),rr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 128 128`,...e,children:[(0,K.jsxs)(`defs`,{children:[(0,K.jsxs)(`linearGradient`,{id:`yafm-icon-bg`,x1:0,x2:1,y1:0,y2:1,children:[(0,K.jsx)(`stop`,{offset:0,stopColor:`#4a7bf7`}),(0,K.jsx)(`stop`,{offset:1,stopColor:`#8b5cf6`})]}),(0,K.jsxs)(`linearGradient`,{id:`yafm-icon-line`,x1:0,x2:1,y1:0,y2:0,children:[(0,K.jsx)(`stop`,{offset:0,stopColor:`#6366f1`}),(0,K.jsx)(`stop`,{offset:1,stopColor:`#8b5cf6`})]})]}),(0,K.jsx)(`rect`,{fill:`url(#yafm-icon-bg)`,height:128,rx:30,width:128}),(0,K.jsx)(`path`,{d:`M34 46a9 9 0 0 1 9-9h18a9 9 0 0 1 9 9v6H34z`,fill:`#dbeafe`,opacity:.9}),(0,K.jsx)(`rect`,{fill:`#f8fafc`,height:44,rx:12,width:68,x:30,y:52}),(0,K.jsx)(`rect`,{fill:`url(#yafm-icon-line)`,height:7,rx:3.5,width:32,x:43,y:70})]}),ir=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M6 3h9l4 4v14H6z`}),(0,K.jsx)(`path`,{d:`M15 3v4h4`}),(0,K.jsx)(`path`,{d:`M9 12h7M9 15h7M9 18h4`})]}),ar=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`m8 8-4 4 4 4`}),(0,K.jsx)(`path`,{d:`m16 8 4 4-4 4`}),(0,K.jsx)(`path`,{d:`m13 5-2 14`})]}),or=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{height:16,rx:2.5,width:18,x:3,y:4}),(0,K.jsx)(`circle`,{cx:8.5,cy:9.5,r:1.4}),(0,K.jsx)(`path`,{d:`m4 17 5-5 4 4 3-3 4 4`})]}),q=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{height:14,rx:2.5,width:14,x:3,y:5}),(0,K.jsx)(`path`,{d:`m17 10 4-2.5v9L17 14z`})]}),J=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M9 17V6l10-2v10`}),(0,K.jsx)(`circle`,{cx:6.5,cy:17.5,r:2.5}),(0,K.jsx)(`circle`,{cx:16.5,cy:15.5,r:2.5})]}),sr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{height:16,rx:2.5,width:16,x:4,y:4}),(0,K.jsx)(`path`,{d:`M12 4v3M12 10v2M12 15v2`})]}),Y=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M6 3h9l4 4v14H6z`}),(0,K.jsx)(`path`,{d:`M15 3v4h4`}),(0,K.jsx)(`path`,{d:`M9 17v-5h1.5a1.5 1.5 0 0 1 0 3H9`})]}),cr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{height:16,rx:3,width:16,x:4,y:4}),(0,K.jsx)(`path`,{d:`m9 9 3 3-3 3M14 15h3`})]}),lr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M6 20 12 4l6 16`}),(0,K.jsx)(`path`,{d:`M8.5 14h7`})]}),ur=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`ellipse`,{cx:12,cy:6.5,rx:7,ry:2.8}),(0,K.jsx)(`path`,{d:`M5 6.5v5c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8v-5`}),(0,K.jsx)(`path`,{d:`M5 11.5v5c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8v-5`})]}),dr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M6 3h8l4 4v14H6z`}),(0,K.jsx)(`path`,{d:`M9 12h6M9 15h6`})]}),fr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{height:16,rx:2.5,width:16,x:4,y:4}),(0,K.jsx)(`path`,{d:`M4 9h16M4 15h16M10 4v16`})]}),pr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{height:11,rx:2,width:16,x:4,y:4}),(0,K.jsx)(`path`,{d:`M12 15v4M8.5 21l3.5-3 3.5 3`})]}),mr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M6 3h9l4 4v14H6z`}),(0,K.jsx)(`path`,{d:`M15 3v4h4`}),(0,K.jsx)(`path`,{d:`M9 12h6M9 15h6M9 18h3`})]}),hr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{height:7,rx:1.6,width:7,x:3.5,y:3.5}),(0,K.jsx)(`rect`,{height:7,rx:1.6,width:7,x:13.5,y:3.5}),(0,K.jsx)(`rect`,{height:7,rx:1.6,width:7,x:3.5,y:13.5}),(0,K.jsx)(`rect`,{height:7,rx:1.6,width:7,x:13.5,y:13.5})]}),gr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M4 20h4L20 8l-4-4L4 16z`}),(0,K.jsx)(`path`,{d:`m14 6 4 4`})]}),_r=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{x:3.5,y:4,width:17,height:11.5,rx:2}),(0,K.jsx)(`path`,{d:`M8.5 20h7M12 15.5V20`})]}),vr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2.5h7.5A2.5 2.5 0 0 1 21 10v7.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z`}),(0,K.jsx)(`path`,{d:`M8 12.5h8M8 15.5h5`})]}),yr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M12 4v10`}),(0,K.jsx)(`path`,{d:`m8 10.5 4 4 4-4`}),(0,K.jsx)(`path`,{d:`M4.5 19.5h15`})]}),br=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{height:16,rx:2.5,width:18,x:3,y:4}),(0,K.jsx)(`circle`,{cx:8.5,cy:9.5,r:1.4}),(0,K.jsx)(`path`,{d:`m4 17 5-5 4 4 3-3 4 4`})]}),xr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M9 17V6l10-2v10`}),(0,K.jsx)(`circle`,{cx:6.5,cy:17.5,r:2.5}),(0,K.jsx)(`circle`,{cx:16.5,cy:15.5,r:2.5})]}),Sr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{height:14,rx:2.5,width:14,x:3,y:5}),(0,K.jsx)(`path`,{d:`m17 10 4-2.5v9L17 14z`})]}),Cr=e=>(0,K.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,K.jsx)(`path`,{d:`m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z`})}),wr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M4 5.5c2.5-1.1 5.2-.9 8 1v14c-2.8-1.9-5.5-2.1-8-1z`}),(0,K.jsx)(`path`,{d:`M20 5.5c-2.5-1.1-5.2-.9-8 1v14c2.8-1.9 5.5-2.1 8-1z`})]}),Tr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{x:3.5,y:7.5,width:17,height:12,rx:2}),(0,K.jsx)(`path`,{d:`M9 7.5V5.8C9 4.8 9.8 4 10.8 4h2.4c1 0 1.8.8 1.8 1.8v1.7`}),(0,K.jsx)(`path`,{d:`M3.5 12.5c2.6 1.2 5.4 1.8 8.5 1.8s5.9-.6 8.5-1.8`})]}),Er=e=>(0,K.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,K.jsx)(`path`,{d:`M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z`})}),Dr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M7.5 8h9A4.5 4.5 0 0 1 21 12.5v.6a3.4 3.4 0 0 1-5.9 2.3L13.6 14h-3.2l-1.5 1.4A3.4 3.4 0 0 1 3 13.1v-.6A4.5 4.5 0 0 1 7.5 8z`}),(0,K.jsx)(`path`,{d:`M7.5 10.8v2.4M6.3 12h2.4`}),(0,K.jsx)(`circle`,{cx:16,cy:11.4,r:.7,fill:`currentColor`,stroke:`none`}),(0,K.jsx)(`circle`,{cx:17.6,cy:13,r:.7,fill:`currentColor`,stroke:`none`})]}),Or=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M4 8.5A1.5 1.5 0 0 1 5.5 7h2.1l1.2-2h6.4l1.2 2h2.1A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z`}),(0,K.jsx)(`circle`,{cx:12,cy:12.8,r:3.2})]}),kr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{x:3.5,y:4.5,width:17,height:15,rx:2}),(0,K.jsx)(`path`,{d:`m7.2 9.8 2.6 2.4-2.6 2.4M12.8 15h4`})]}),Ar=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{x:4,y:4,width:16,height:6.4,rx:1.4}),(0,K.jsx)(`rect`,{x:4,y:13.6,width:16,height:6.4,rx:1.4}),(0,K.jsx)(`path`,{d:`M7.6 7.2h.01M7.6 16.8h.01`})]}),jr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`m12 3 8 4.3v9.4L12 21l-8-4.3V7.3z`}),(0,K.jsx)(`path`,{d:`m4 7.3 8 4.4 8-4.4M12 11.7V21`})]}),Mr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`circle`,{cx:12,cy:12,r:8.5}),(0,K.jsx)(`path`,{d:`M3.5 12h17`}),(0,K.jsx)(`path`,{d:`M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.2-3.6-8.5S9.6 5.9 12 3.5z`})]}),Nr=e=>(0,K.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,K.jsx)(`path`,{d:`M12 20.3S4 15.6 4 10.6a4.3 4.3 0 0 1 8-2.2 4.3 4.3 0 0 1 8 2.2c0 5-8 9.7-8 9.7z`})}),Pr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z`}),(0,K.jsx)(`path`,{d:`M8.5 10.5h7`})]}),Fr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,...e,children:[(0,K.jsx)(`rect`,{x:2.5,y:4.5,width:19,height:15,rx:2.5,fill:`none`,stroke:`currentColor`,strokeWidth:1.6}),(0,K.jsx)(`text`,{x:12,y:15.6,textAnchor:`middle`,fontFamily:`Segoe UI, Arial, sans-serif`,fontSize:8.5,fontWeight:700,fill:`currentColor`,stroke:`none`,children:`Aa
    `})]}),Ir=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{x:8,y:8,width:12,height:12,rx:2}),(0,K.jsx)(`path`,{d:`M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2`})]}),Lr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`circle`,{cx:6,cy:6,r:2.5}),(0,K.jsx)(`circle`,{cx:6,cy:18,r:2.5}),(0,K.jsx)(`path`,{d:`M8 7.5 20 17M8 16.5 20 7`})]}),X=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M9 4h6l1 2h3v14H5V6h3z`}),(0,K.jsx)(`path`,{d:`M9 12h6M9 16h6`})]}),Rr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M12 16V4`}),(0,K.jsx)(`path`,{d:`m7 9 5-5 5 5`}),(0,K.jsx)(`path`,{d:`M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5`})]}),zr=e=>(0,K.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,K.jsx)(`path`,{d:`M8 5.5v13l10-6.5z`})}),Br=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{x:3,y:4,width:18,height:16,rx:2}),(0,K.jsx)(`path`,{d:`M12 4v16`})]}),Vr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{x:3,y:4,width:18,height:16,rx:2}),(0,K.jsx)(`path`,{d:`M15 4v16`})]}),Hr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`currentColor`,...e,children:[(0,K.jsx)(`circle`,{cx:5,cy:12,r:1.6}),(0,K.jsx)(`circle`,{cx:12,cy:12,r:1.6}),(0,K.jsx)(`circle`,{cx:19,cy:12,r:1.6})]}),Ur=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{height:10,rx:2,width:14,x:5,y:10}),(0,K.jsx)(`path`,{d:`M8 10V7a4 4 0 0 1 8 0v3`}),(0,K.jsx)(`path`,{d:`M12 14v2`})]}),Wr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M10 13a5 5 0 0 0 7.07 0l2.12-2.12a5 5 0 0 0-7.07-7.07L11 4.93`}),(0,K.jsx)(`path`,{d:`M14 11a5 5 0 0 0-7.07 0L4.81 13.12a5 5 0 0 0 7.07 7.07L13 19.07`})]}),Gr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z`}),(0,K.jsx)(`circle`,{cx:12,cy:12,r:3})]}),Kr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M10.6 5.2A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 3.9`}),(0,K.jsx)(`path`,{d:`M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7c1.9 0 3.6-.6 5.1-1.5`}),(0,K.jsx)(`path`,{d:`M9.9 9.9a3 3 0 0 0 4.2 4.2`}),(0,K.jsx)(`path`,{d:`m3 3 18 18`})]}),qr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.83-.44-1.12-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h1.99c3.05 0 5.56-2.5 5.56-5.55C21.97 6.01 17.46 2 12 2z`}),(0,K.jsx)(`path`,{d:`M13.5 6.5h.01M17.5 10.5h.01M8.5 7.5h.01M6.5 12.5h.01`})]}),Jr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M20.5 13.3 11.2 4H4v7.2l9.3 9.3a1.4 1.4 0 0 0 2 0l5.2-5.2a1.4 1.4 0 0 0 0-2z`}),(0,K.jsx)(`path`,{d:`M8.2 8.2h.01`})]}),Yr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{x:2.5,y:5.5,width:19,height:13,rx:2.2}),(0,K.jsx)(`path`,{d:`M6.5 9.5h.01M10 9.5h.01M13.5 9.5h.01M17 9.5h.01M6.5 13h.01M17 13h.01M9 13.5h6`})]}),Xr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{x:3.5,y:3.5,width:17,height:17,rx:4.5}),(0,K.jsx)(`path`,{d:`m12 7.2 1.5 3.3 3.3 1.5-3.3 1.5-1.5 3.3-1.5-3.3L7.2 12l3.3-1.5z`})]}),Z=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M4 7h16`}),(0,K.jsx)(`path`,{d:`M9.5 7V5.2c0-.7.5-1.2 1.2-1.2h2.6c.7 0 1.2.5 1.2 1.2V7`}),(0,K.jsx)(`path`,{d:`m6.6 7 .9 12a1.6 1.6 0 0 0 1.6 1.5h5.8a1.6 1.6 0 0 0 1.6-1.5l.9-12`}),(0,K.jsx)(`path`,{d:`m10.2 11.2 3.6 3.6M13.8 11.2l-3.6 3.6`})]}),Zr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M8.5 20.5H20.5`}),(0,K.jsx)(`path`,{d:`m14.2 4.1 5.7 5.7a1.5 1.5 0 0 1 0 2.1l-6.3 6.3a1.5 1.5 0 0 1-2.1 0l-5.7-5.7a1.5 1.5 0 0 1 0-2.1l6.3-6.3a1.5 1.5 0 0 1 2.1 0z`}),(0,K.jsx)(`path`,{d:`m9.9 7.8 6.6 6.6`})]}),Qr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`circle`,{cx:6,cy:5,r:2.2}),(0,K.jsx)(`circle`,{cx:6,cy:19,r:2.2}),(0,K.jsx)(`circle`,{cx:18,cy:7,r:2.2}),(0,K.jsx)(`path`,{d:`M6 7.2v9.6`}),(0,K.jsx)(`path`,{d:`M18 9.2v.8a4 4 0 0 1-4 4H6`})]});function Q(e,t){return({size:n=t,...r})=>(0,K.jsx)(e,{"aria-hidden":!0,height:n,width:n,...r})}var $r=Q(Fn,18),ei=Q(In,18),ti=Q(Ln,18),ni=Q(Rn,18),ri=Q(zn,16),ii=Q(Bn,16),ai=Q(Vn,16),oi=Q(Hn,16),si=Q(Un,16),ci=Q(Wn,16),li=Q(Gn,12),ui=Q(Kn,18),di=Q(qn,14),fi=Q(Jn,14),pi=Q(Yn,14),mi=Q(Qr,14),hi=Q(Xn,18),gi=Q(Zn,16),_i=Q(Qn,16),vi=Q($n,18),yi=Q(er,18),bi=Q(tr,14),xi=Q(nr,14),Si=Q(Gr,14),Ci=Q(Kr,14),wi=Q(rr,18),Ti=Q(ir,18),Ei=Q(ar,18),Di=Q(or,18),Oi=Q(q,18),ki=Q(J,18),Ai=Q(sr,18),ji=Q(Y,18),Mi=Q(cr,18),Ni=Q(lr,18),Pi=Q(ur,18),Fi=Q(dr,18),Ii=Q(fr,18),Li=Q(pr,18),Ri=Q(mr,18),zi=Q(hr,18),Bi=Q(gr,16),Vi=Q(_r,18),Hi=Q(vr,18),Ui=Q(yr,18),Wi=Q(br,18),Gi=Q(xr,18),Ki=Q(Sr,18),qi=Q(Cr,18),Ji=Q(wr,18),Yi=Q(Tr,18),Xi=Q(Er,18),Zi=Q(Dr,18),Qi=Q(Or,18),$i=Q(kr,18),ea=Q(Ar,18),ta=Q(jr,18),na=Q(Mr,18),ra=Q(Nr,18),ia=Q(Pr,14),aa=Q(Fr,14),oa=Q(Ir,16),sa=Q(Lr,16),ca=Q(X,16),la=Q(Rr,16),ua=Q(zr,16),da=Q(Br,16),fa=Q(Vr,16),pa=Q(Hr,16),ma=Q(Ur,14),ha=Q(qr,18),ga=Q(Jr,18),_a=Q(Yr,18),va=Q(Xr,18),ya=Q(Z,18),ba=Q(Zr,18),xa=Q(Wr,14),Sa={file:ti,folder:ei,text:Ti,code:Ei,image:Di,video:Oi,audio:ki,archive:Ai,pdf:ji,executable:Mi,font:Ni,database:Pi,config:Fi,spreadsheet:Ii,presentation:Li,document:Ri},Ca={".png":`image`,".jpg":`image`,".jpeg":`image`,".gif":`image`,".webp":`image`,".bmp":`image`,".svg":`image`,".ico":`image`,".avif":`image`,".tif":`image`,".tiff":`image`,".mp4":`video`,".mkv":`video`,".avi":`video`,".mov":`video`,".webm":`video`,".wmv":`video`,".flv":`video`,".m4v":`video`,".mpg":`video`,".mpeg":`video`,".mp3":`audio`,".flac":`audio`,".wav":`audio`,".ogg":`audio`,".m4a":`audio`,".aac":`audio`,".wma":`audio`,".opus":`audio`,".zip":`archive`,".rar":`archive`,".7z":`archive`,".tar":`archive`,".gz":`archive`,".bz2":`archive`,".xz":`archive`,".zst":`archive`,".iso":`archive`,".cs":`code`,".js":`code`,".mjs":`code`,".ts":`code`,".tsx":`code`,".jsx":`code`,".py":`code`,".java":`code`,".kt":`code`,".rs":`code`,".go":`code`,".c":`code`,".h":`code`,".cpp":`code`,".hpp":`code`,".csproj":`code`,".sln":`code`,".json":`code`,".xml":`code`,".yml":`code`,".yaml":`code`,".toml":`code`,".sh":`code`,".ps1":`code`,".bat":`code`,".cmd":`code`,".lua":`code`,".html":`code`,".css":`code`,".scss":`code`,".txt":`text`,".md":`text`,".log":`text`,".rtf":`document`,".pdf":`pdf`,".doc":`document`,".docx":`document`,".odt":`document`,".pages":`document`,".xls":`spreadsheet`,".xlsx":`spreadsheet`,".csv":`spreadsheet`,".ods":`spreadsheet`,".ppt":`presentation`,".pptx":`presentation`,".odp":`presentation`,".exe":`executable`,".msi":`executable`,".com":`executable`,".appimage":`executable`,".dll":`executable`,".lnk":`executable`,".ttf":`font`,".otf":`font`,".woff":`font`,".woff2":`font`,".db":`database`,".sqlite":`database`,".sqlite3":`database`,".mdb":`database`,".ini":`config`,".cfg":`config`,".conf":`config`,".env":`config`,".properties":`config`};function wa(e){let t=e.lastIndexOf(`.`);return t>0?Ca[e.slice(t).toLowerCase()]??`file`:`file`}function Ta({name:e,size:t}){let n=Sa[e??`file`]??ti;return(0,K.jsx)(n,{size:t})}var Ea={file:`file`,folder:`folder`,text:`text_file`,code:`source_file`,image:`image`,video:`video_2`,audio:`audio`,archive:`archive`,pdf:`pdf`,executable:`application`,font:`font`,database:`database`,config:`configuration`,spreadsheet:`spreadsheet`,presentation:`presentation`,document:`document`};function Da(e,t,n,r){let i=e.toLowerCase();if(i.endsWith(`.lnk`))return r(`shortcut`);if(i.endsWith(`.url`)||i.endsWith(`.website`))return r(`internet_shortcut`);if(n!=null)return r(t?`folder_link`:`symbolic_link`);if(t)return r(`folder`);let a=e.lastIndexOf(`.`),o=a>0&&a<e.length-1?e.slice(a+1).toUpperCase():``,s=r(Ea[wa(e)]??`file`);return o.length>0?`${o} ${s}`:r(`file`)}var Oa=Date.now(),ka=new Set,Aa=null,ja=()=>{Oa=Date.now();for(let e of ka)e()};function Ma(e){return ka.add(e),Aa===null&&(Aa=window.setInterval(ja,1e3)),()=>{ka.delete(e),ka.size===0&&Aa!==null&&(window.clearInterval(Aa),Aa=null)}}function Na(){return Oa}function Pa({value:e}){let t=(0,V.useSyncExternalStore)(Ma,Na);return(0,K.jsx)(K.Fragment,{children:o(e,t)})}var Fa=new Map,Ia=new Map,La=0;function Ra(){try{let e=new URLSearchParams(window.location.search).get(`state`);if(!e)return;let t=e.replace(/-/g,`+`).replace(/_/g,`/`),n=Uint8Array.from(atob(t),e=>e.charCodeAt(0)),r=JSON.parse(new TextDecoder().decode(n));for(let[e,t]of Object.entries(r))typeof t==`string`&&Fa.set(e,t)}catch{}}function za(e){return O.available?Fa.get(e)??null:localStorage.getItem(e)}function Ba(e,t){O.available?(Fa.set(e,t),Ia.set(e,t),window.clearTimeout(La),La=window.setTimeout(Va,200)):localStorage.setItem(e,t)}function Va(){if(La=0,Ia.size===0)return;let e=Object.fromEntries(Ia);Ia.clear(),O.request(`ui.state.set`,{entries:e}).catch(()=>void 0)}function Ha(){if(Ia.size===0)return;let e=Object.fromEntries(Ia);Ia.clear(),O.request(`ui.state.set`,{entries:e}).catch(()=>void 0)}function Ua(e,t){let n=za(e);if(n===null||n===``)return t;let r=Number(n);return Number.isFinite(r)?r:t}function Wa(e,t){Ba(e,String(t))}function Ga(e){try{return JSON.parse(za(e)??`null`)}catch{return null}}function Ka(e,t){Ba(e,JSON.stringify(t))}async function qa(e,t,n){return O.available?(await O.request(`pick.open`,{mode:e,extensions:t,initial:n},2147483647))?.paths[0]??null:null}function Ja(e){return qa(`folder`,[],e??``)}function Ya(e){return qa(`file`,e??[],``)}async function Xa(e,t){if(!O.available)return{ok:!1,error:`Git is unavailable in the browser preview.`};try{return await O.request(t?`git.unstage`:`git.stage`,{paths:e})}catch(e){return{ok:!1,error:e instanceof Error?e.message:String(e)}}}async function Za(e,t=0,n=50){if(!O.available)throw Error(`Git is unavailable in the browser preview.`);return await O.request(`git.log`,{path:e,skip:t,limit:n})}var Qa=[{extension:`.txt`,label:`text_file`},{extension:`.md`,label:`markdown_file`},{extension:`.json`,label:`json_file`},{extension:`.html`,label:`html_file`},{extension:`.css`,label:`css_file`},{extension:`.js`,label:`java_script_file`},{extension:`.ts`,label:`type_script_file`},{extension:`.cs`,label:`c_file`},{extension:`.py`,label:`python_file`},{extension:`.bat`,label:`batch_file`},{extension:`.ps1`,label:`power_shell_file`},{extension:`.csv`,label:`csv_file`},{extension:`.xml`,label:`xml_file`},{extension:`.yml`,label:`yaml_file`}],$a=null,eo=0,to=new Set;function no(){eo+=1;for(let e of to)e()}function ro(e){return to.add(e),()=>to.delete(e)}function io(){return eo}function ao(e){$a=e,no()}function oo(){return(0,V.useSyncExternalStore)(ro,io,io),$a}var so=f(),co=E`
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
    background: rgba(var(--bg-rgb), var(--panel-alpha));
    backdrop-filter: var(--panel-blur);
    -webkit-backdrop-filter: var(--panel-blur);
    box-shadow: var(--shadow-panel);
`;function lo({x:e,y:t,items:n,quick:r=[],onClose:i}){let[a,o]=(0,V.useState)([]),s=(0,V.useRef)(void 0);if((0,V.useEffect)(()=>{let e=e=>e instanceof Element&&e.closest(`[data-yafm-menu]`)!==null,t=t=>{e(t.target)||i()},n=e=>{e.key===`Escape`&&i()},r=()=>i(),a=t=>{e(t.target)||i()};return window.addEventListener(`pointerdown`,t),window.addEventListener(`keydown`,n),window.addEventListener(`blur`,r),window.addEventListener(`resize`,r),window.addEventListener(`scroll`,a,!0),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`keydown`,n),window.removeEventListener(`blur`,r),window.removeEventListener(`resize`,r),window.removeEventListener(`scroll`,a,!0)}},[i]),(0,V.useEffect)(()=>()=>window.clearTimeout(s.current),[]),n.length===0&&r.length===0)return null;let c=Math.max(8,Math.min(e,window.innerWidth-280)),l=Math.max(8,Math.min(t,window.innerHeight-(n.length*32+76))),u=()=>window.clearTimeout(s.current),d=e=>{u(),s.current=window.setTimeout(()=>o(t=>t.slice(0,e)),180)},f=(e,t,n)=>{u();let r=e.currentTarget.getBoundingClientRect(),i=r.right+248>window.innerWidth?Math.max(8,r.left-248):r.right+4,a=Math.min(320,t.length*30+16),s=Math.max(8,Math.min(r.top,window.innerHeight-a-8));o(e=>[...e.slice(0,n),{items:t,left:i,top:s}])},p=e=>{i(),e.onSelect()},m=(e,t)=>{let n=[],r;return e.forEach((e,i)=>{e.group&&e.group!==r&&(n.length>0&&n.push((0,K.jsx)(bo,{},`group-rule-${i}`)),n.push((0,K.jsx)(yo,{children:e.group},`group-${i}`)),r=e.group),e.separatorBefore&&n.length>0&&n.push((0,K.jsx)(bo,{},`rule-${i}`));let a=(e.children?.length??0)>0;n.push((0,K.jsxs)(go,{$danger:e.danger,$depth:e.depth,"data-shortcut":e.shortcut,disabled:e.disabled,onClick:n=>{a?f(n,e.children,t):p(e)},onPointerEnter:a?n=>f(n,e.children,t):void 0,onPointerLeave:a?()=>d(t):void 0,role:`menuitem`,title:e.tooltip??e.label,type:`button`,children:[(0,K.jsx)(_o,{children:e.loading?(0,K.jsx)(xo,{}):e.icon}),(0,K.jsx)(vo,{children:e.label}),a?(0,K.jsx)(li,{size:12}):e.checked&&(0,K.jsx)(bi,{size:12})]},`${e.label}-${i}`))}),n};return(0,so.createPortal)((0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)(uo,{"data-yafm-menu":!0,onContextMenu:e=>e.preventDefault(),onPointerLeave:()=>d(0),role:`menu`,style:{left:c,top:l,maxHeight:Math.max(160,window.innerHeight-l-8)},children:[r.length>0&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(fo,{children:r.map((e,t)=>(0,K.jsxs)(po,{$danger:e.danger,"data-shortcut":e.shortcut,disabled:e.disabled,onClick:()=>p(e),title:e.label,type:`button`,children:[(0,K.jsx)(mo,{children:e.icon}),(0,K.jsx)(ho,{children:e.label})]},`${e.label}-${t}`))}),(0,K.jsx)(bo,{})]}),m(n,0)]}),a.map((e,t)=>(0,K.jsx)(uo,{"data-yafm-menu":!0,onPointerEnter:u,onPointerLeave:()=>d(t),role:`menu`,style:{left:e.left,minWidth:240,top:e.top,maxHeight:Math.max(160,window.innerHeight-e.top-8)},children:m(e.items,t+1)},`${t}-${e.left}-${e.top}`))]}),document.body)}var uo=j.div`
    position: fixed;
    z-index: 5000;
    display: flex;
    flex-direction: column;
    min-width: 280px;
    max-height: calc(100vh - 16px);
    overflow-y: auto;
    padding: 6px;
    ${co}
    ${z}
    transform-origin: top left;
`,fo=j.div`
    display: flex;
    gap: 2px;
    padding: 3px;
`,po=j.button`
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
`,mo=j.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
`,ho=j.span`
    max-width: 66px;
    overflow: hidden;
    font-size: 10px;
    line-height: 1.2;
    text-overflow: ellipsis;
    white-space: nowrap;
`,go=j.button`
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
`,_o=j.span`
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: var(--text-muted);

    img {
        display: block;
    }
`,vo=j.span`
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,yo=j.div`
    padding: 7px 10px 3px;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--text-muted);
`,bo=j.span`
    display: block;
    height: 1px;
    margin: 4px 8px;
    background: var(--border-color);
`,xo=j.span`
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
`;function So({menu:e,directory:t,target:n,shortcuts:r,canPaste:a=!1,onClose:o,onOpen:s,onOpenFile:c,onSelectEntry:l,onOpenExternally:u,onRename:d,onDelete:f,onCopy:p,onPaste:m,onCreateFolder:h,onCreateFile:g,creationOnly:_=!1,onRefresh:b,onAddToTray:x,onAddFavorite:C,onRemoveFavorite:w,favoritePaths:T,onExtractArchive:E,onOpenAsArchive:O,onAddToStartMenu:k,allowCompression:ee=!1,platform:A,onCompressTo:te,onArchiveCreated:j,gitEntries:ne,onGitChanged:re}){let M=D(),ie=oo(),N=y(t),ae=A===`windows`,[oe,se]=(0,V.useState)({verbs:[],safe:!0,loading:!1}),[ce,le]=(0,V.useState)({recommended:[],other:[],loading:!1}),[ue,de]=(0,V.useState)(null),fe=(0,V.useRef)(0),pe=(0,V.useRef)(0),P=e?.paths.length===1,me=e?.background?t?[t]:[]:e?.paths??[],he=e?.background?t||null:P&&n?.isDirectory?n.path:null;if((0,V.useEffect)(()=>{if(!e){se({verbs:[],safe:!0,loading:!1}),le({recommended:[],other:[],loading:!1});return}let t=++fe.current;se({verbs:[],safe:!0,loading:ae&&me.length>0&&!N}),ae&&me.length>0&&!N&&ht(me).then(e=>{fe.current===t&&se({...e,loading:!1})},()=>{fe.current===t&&se({verbs:[],safe:!0,loading:!1})});let r=++pe.current;!N&&P&&n&&ae?(le({recommended:[],other:[],loading:!0}),mt(n.path).then(e=>{pe.current===r&&le({...e,loading:!1})},()=>{pe.current===r&&le({recommended:[],other:[],loading:!1})})):le({recommended:[],other:[],loading:!1})},[e,P,n?.path,n?.isDirectory,me.length,N]),(0,V.useEffect)(()=>{if(!e||N||!he){de(null);return}let t=!0;return Ot(he).then(e=>{t&&de(e)},()=>{t&&de(null)}),()=>{t=!1}},[e,he,N]),!e)return null;let F=[],ge=[],_e=new Set((T??[]).map(i)),I=e.background?t?[t]:[]:e.paths,ve=I.length>0&&I.every(e=>_e.has(i(e))),ye=()=>n?be(n.path,n.isDirectory):`Archive`,be=(e,t)=>{let n=v(e);if(t)return n||`Archive`;let r=n.lastIndexOf(`.`);return r>0?n.slice(0,r):n||`Archive`},xe=async(e,n=ye())=>{let r=await St(e,{directory:t,name:n,format:`zip`,level:5});r.ok&&r.path?j?.(r.path,!0):ke(r.error??M(`could_not_create_the_archive`))},Se=async e=>{try{await navigator.clipboard.writeText(e.join(`
`))}catch{}},Ce=new Map(Object.entries(ne??{}).map(([e,t])=>[e.toLowerCase(),t])),we=e=>Ce.get(v(e).toLowerCase())??null,L=async(e,t)=>{let n=await Xa(e,t);n.ok?re?.():ke(n.error??M(`git_index_change_failed`))},Te=async()=>{if(!he||ue===null)return;let e=await jt(he,!ue);e.ok?(de(e.enabled),b?.()):ke(e.error??M(`could_not_change_the_case_sensitivity`))},Ee=async(e,t,n,r,i=!1)=>{let a=n.replace(/[\\/]+$/,``),o=await vt(e,t,`${a}\\${r}`);if(!i&&!o.ok&&/exist/i.test(o.error??``))for(let n=1;n<=9&&(o=await vt(e,t,`${a}\\${wo(r,n)}`),!o.ok&&/exist/i.test(o.error??``));n++);o.ok?b?.():ke(o.error??M(`could_not_create_the_link`))},De=async e=>{if(!n)return;let r=await Ja(t);r&&await Ee(e,n.path,r,v(n.path),e.endsWith(`-copy`))},Oe=async e=>{let n=ie?.paths??[];for(let r of n){let n=e===`symbolic-file`&&r.isDirectory?`symbolic-folder`:e===`symbolic-folder`&&!r.isDirectory?`symbolic-file`:e;if(n===`hard`&&r.isDirectory)continue;let a=n===`smart-copy`||n===`smart-mirror`||n===`multi-version-smart-copy`||n===`hard-copy`||n===`symbolic-copy`;if(a&&!r.isDirectory)continue;let o=r.path.replace(/[\\/][^\\/]+$/,``),s=i(o)===i(t);await Ee(n,r.path,t,v(r.path),a&&!s)}},Ae=async()=>{let t=(await pt(e?.paths??[])).filter(e=>e.exists).map(e=>({path:e.path,isDirectory:e.isDirectory}));t.length>0&&ao({paths:t})},je=()=>{let e=ie?.paths??[];if(e.length===0)return[];let t=e.some(e=>!e.isDirectory),n=e.some(e=>e.isDirectory);return[{label:M(`cancel_selected_link`),icon:(0,K.jsx)(xi,{size:14}),onSelect:()=>ao(null)},...t?[{label:M(`hard_link`),icon:(0,K.jsx)(ti,{size:14}),separatorBefore:!0,onSelect:()=>void Oe(`hard`)}]:[],{label:M(`symbolic_link`),icon:(0,K.jsx)(ti,{size:14}),separatorBefore:!t,onSelect:()=>void Oe(`symbolic-file`)},...n?[...ae?[{label:M(`directory_junction`),icon:(0,K.jsx)(ei,{size:14}),onSelect:()=>void Oe(`junction`)}]:[],{label:M(`smart_copy`),icon:(0,K.jsx)(oa,{size:14}),separatorBefore:!0,onSelect:()=>void Oe(`smart-copy`)},{label:M(`smart_mirror`),icon:(0,K.jsx)(oa,{size:14}),onSelect:()=>void Oe(`smart-mirror`)},{label:M(`multi_version_smart_copy`),icon:(0,K.jsx)(oa,{size:14}),onSelect:()=>void Oe(`multi-version-smart-copy`)},{label:M(`hardlink_copy`),icon:(0,K.jsx)(oa,{size:14}),separatorBefore:!0,onSelect:()=>void Oe(`hard-copy`)},{label:M(`symbolic_link_copy`),icon:(0,K.jsx)(oa,{size:14}),onSelect:()=>void Oe(`symbolic-copy`)}]:[]]};if(e.background){if(h&&ge.push({label:M(`new_folder`),icon:(0,K.jsx)(oi,{size:16}),shortcut:G(r.newFolder),onSelect:h}),g||h){let e=[];h&&(e.push({label:M(`folder`),icon:(0,K.jsx)(ei,{size:14}),onSelect:()=>h(!1)}),!N&&ae&&e.push({label:M(`case_sensitive_folder`),icon:(0,K.jsx)(aa,{size:14}),onSelect:()=>h(!0)})),g&&e.push(...Qa.map((e,t)=>({label:`${M(e.label)} (${e.extension})`,icon:(0,K.jsx)(ti,{size:14}),separatorBefore:t===0,onSelect:()=>g(e.extension)}))),F.push({label:M(`new`),icon:(0,K.jsx)(oi,{size:14}),children:e,onSelect:()=>void 0})}if(N||F.push({label:M(`create_link`),icon:(0,K.jsx)(la,{size:14}),disabled:!ie,children:je(),onSelect:()=>void 0}),_)return(0,K.jsx)(lo,{items:F,onClose:o,quick:ge,x:e.x,y:e.y});!N&&s&&F.push({label:M(`open_in_new_tab`),icon:(0,K.jsx)(oi,{size:14}),onSelect:()=>s(t,!0)}),F.push({label:M(`copy_as_path`),icon:(0,K.jsx)(oa,{size:14}),onSelect:()=>void Se([t])}),x&&F.push({label:M(`add_to_file_tray`),icon:(0,K.jsx)(ta,{size:14}),onSelect:()=>x([t])}),!N&&(ve?w:C)&&F.push({label:M(ve?`remove_from_favorites`:`add_to_favorites`),icon:ve?(0,K.jsx)(ia,{size:14}):(0,K.jsx)(ra,{size:14}),onSelect:()=>ve?w?.([t]):C?.([t])}),!N&&ue!==null&&F.push({label:M(`case_sensitive_names`),icon:(0,K.jsx)(aa,{size:14}),checked:ue,onSelect:()=>void Te()}),!N&&ee&&(F.push({label:M(`open_in_terminal`),icon:(0,K.jsx)($i,{size:14}),onSelect:()=>void _t(t)}),F.push({label:M(ae?`show_in_explorer`:`show_in_file_manager`),icon:(0,K.jsx)(ei,{size:14}),separatorBefore:!0,onSelect:()=>void et(t)})),m&&ge.push({label:M(`paste`),icon:(0,K.jsx)(ca,{size:16}),disabled:!a,shortcut:G(r.paste),onSelect:()=>m(t)}),N||ge.push({label:M(`properties`),icon:(0,K.jsx)(ui,{size:16}),shortcut:G(r.properties),onSelect:()=>void At([t])})}else{if(l&&F.push({label:M(`choose`),icon:(0,K.jsx)(bi,{size:14}),onSelect:()=>{l(n?e.paths.length>1?[...e.paths]:[n.path]:[...e.paths])}}),s&&F.push({label:M(`open`),icon:(0,K.jsx)(ci,{size:14}),onSelect:()=>{n?.isDirectory?s(n.path):n&&(u??c)?.(n.path)}}),n?.isDirectory&&(s&&F.push({label:M(`open_in_new_tab`),icon:(0,K.jsx)(oi,{size:14}),onSelect:()=>s(n.path,!0)}),m&&F.push({label:M(`paste_into_folder`),icon:(0,K.jsx)(ca,{size:14}),disabled:!a,onSelect:()=>m(n.path)}),N||F.push({label:M(`open_in_terminal`),icon:(0,K.jsx)($i,{size:14}),onSelect:()=>void _t(n.path)})),!N&&P&&n&&!n.isDirectory&&O&&F.push({label:M(`open_as_archive`),icon:(0,K.jsx)(Ai,{size:14}),onSelect:()=>O(n.path)}),!N&&re&&e.paths.length>0){let t=[],n=[];for(let r of e.paths){let e=we(r);e!==null&&e!==`!!`&&((e===`??`||e[1]!==`.`)&&n.push(r),e!==`??`&&e[0]!==`.`&&t.push(r))}let r=[];n.length>0&&r.push({label:M(`git_stage`),icon:(0,K.jsx)(mi,{size:14}),onSelect:()=>void L(n,!1)}),t.length>0&&r.push({label:M(`git_unstage`),icon:(0,K.jsx)(mi,{size:14}),onSelect:()=>void L(t,!0)}),r.length>0&&F.push({label:M(`git`),icon:(0,K.jsx)(mi,{size:14}),separatorBefore:!0,children:r,onSelect:()=>void 0})}if(!N&&P&&n&&!n.isDirectory&&S(n.path)&&E&&F.push({label:M(`extract_archive`),icon:(0,K.jsx)(Ai,{size:14}),separatorBefore:!0,children:[{label:M(`extract_here`),icon:(0,K.jsx)(Ai,{size:14}),onSelect:()=>E(n.path,`here`)},{label:M(`extract_to_a_folder_named_after_the_archive`),icon:(0,K.jsx)(Ai,{size:14}),onSelect:()=>E(n.path,`named`)},{label:M(`auto_extract_to_the_current_folder`),icon:(0,K.jsx)(Ai,{size:14}),onSelect:()=>E(n.path,`auto`)},{label:M(`extract_here_and_delete`),icon:(0,K.jsx)(Ai,{size:14}),separatorBefore:!0,onSelect:()=>E(n.path,`here-delete`)},{label:M(`extract_to_a_folder_and_delete_archive`),icon:(0,K.jsx)(Ai,{size:14}),onSelect:()=>E(n.path,`named-delete`)},{label:M(`auto_extract_and_delete_archive`),icon:(0,K.jsx)(Ai,{size:14}),onSelect:()=>E(n.path,`auto-delete`)},{label:M(`extract_to`),icon:(0,K.jsx)(ei,{size:14}),separatorBefore:!0,onSelect:()=>E(n.path,`choose`)}],onSelect:()=>void 0}),A===`windows`&&!N&&P&&n&&k&&F.push({label:M(`add_to_start_menu`),icon:(0,K.jsx)(qi,{size:14}),separatorBefore:!0,children:[{label:M(`add_to_user_start_menu`),icon:(0,K.jsx)(qi,{size:14}),onSelect:()=>k(n.path,`user`,!1)},{label:M(`pin_to_user_start_menu`),icon:(0,K.jsx)(di,{size:14}),onSelect:()=>k(n.path,`user`,!0)},{label:M(`add_to_global_start_menu`),icon:(0,K.jsx)(na,{size:14}),separatorBefore:!0,onSelect:()=>k(n.path,`machine`,!1)},{label:M(`pin_to_global_start_menu`),icon:(0,K.jsx)(di,{size:14}),onSelect:()=>k(n.path,`machine`,!0)}],onSelect:()=>void 0}),!N&&ae&&P&&n){let e=[];if(ce.loading)e.push({label:M(`loading_apps`),loading:!0,disabled:!0,onSelect:()=>void 0});else{for(let t of ce.recommended)e.push({label:t.name,group:M(`suggested_apps`),icon:t.icon?(0,K.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,K.jsx)(Mi,{size:14}),onSelect:()=>void ut(n.path,t.path).then(e=>{e||gt(n.path)})});for(let t of ce.other)e.push({label:t.name,group:M(`other_apps`),icon:t.icon?(0,K.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,K.jsx)(Mi,{size:14}),onSelect:()=>void ut(n.path,t.path).then(e=>{e||gt(n.path)})})}e.push({label:M(`choose_another_app`),icon:(0,K.jsx)(Mi,{size:14}),separatorBefore:!0,onSelect:()=>void gt(n.path)}),F.push({label:M(`open_with_2`),icon:(0,K.jsx)(Mi,{size:14}),children:e,onSelect:()=>void gt(n.path)})}if(!N&&A===`windows`&&e.paths.length>0&&F.push({label:M(`share`),icon:(0,K.jsx)(la,{size:14}),separatorBefore:!0,onSelect:()=>void ct(e.paths).then(e=>{e.ok||ke(e.error??M(`could_not_open_the_share_sheet`))})}),N||F.push({label:M(`compress`),icon:(0,K.jsx)(Ai,{size:14}),separatorBefore:!0,children:[{label:M(`compress_to_zip`),icon:(0,K.jsx)(Ai,{size:14}),onSelect:()=>void xe(e.paths)},{label:M(`compress_to`),icon:(0,K.jsx)(Ai,{size:14}),onSelect:()=>te?.(e.paths,ye())}],onSelect:()=>void 0}),!N&&(e?.paths.length??0)>0){let e=[{label:M(`select_link_source`),icon:(0,K.jsx)(la,{size:14}),onSelect:()=>void Ae()},...ie?[{label:M(`cancel_selected_link`),icon:(0,K.jsx)(xi,{size:14}),onSelect:()=>ao(null)}]:[],...P&&n?n.isDirectory?[{label:M(`symbolic_link`),icon:(0,K.jsx)(ei,{size:14}),separatorBefore:!0,onSelect:()=>void De(`symbolic-folder`)},...ae?[{label:M(`directory_junction`),icon:(0,K.jsx)(ei,{size:14}),onSelect:()=>void De(`junction`)}]:[],{label:M(`smart_copy`),icon:(0,K.jsx)(oa,{size:14}),separatorBefore:!0,onSelect:()=>void De(`smart-copy`)},{label:M(`smart_mirror`),icon:(0,K.jsx)(oa,{size:14}),onSelect:()=>void De(`smart-mirror`)},{label:M(`multi_version_smart_copy`),icon:(0,K.jsx)(oa,{size:14}),onSelect:()=>void De(`multi-version-smart-copy`)},{label:M(`hardlink_copy`),icon:(0,K.jsx)(oa,{size:14}),separatorBefore:!0,onSelect:()=>void De(`hard-copy`)},{label:M(`symbolic_link_copy`),icon:(0,K.jsx)(oa,{size:14}),onSelect:()=>void De(`symbolic-copy`)}]:[{label:M(`symbolic_link`),icon:(0,K.jsx)(ti,{size:14}),separatorBefore:!0,onSelect:()=>void De(`symbolic-file`)},{label:M(`hard_link`),icon:(0,K.jsx)(ti,{size:14}),onSelect:()=>void De(`hard`)}]:[]];F.push({label:M(`create_link`),icon:(0,K.jsx)(la,{size:14}),children:e,onSelect:()=>void 0})}!N&&n?.isDirectory&&ue!==null&&F.push({label:M(`case_sensitive_names`),icon:(0,K.jsx)(aa,{size:14}),checked:ue,onSelect:()=>void Te()}),F.push({label:M(`copy_as_path`),icon:(0,K.jsx)(oa,{size:14}),onSelect:()=>void Se(e.paths)}),x&&F.push({label:M(`add_to_file_tray`),icon:(0,K.jsx)(ta,{size:14}),onSelect:()=>x(e.paths)}),!N&&(ve?w:C)&&F.push({label:M(ve?`remove_from_favorites`:`add_to_favorites`),icon:ve?(0,K.jsx)(ia,{size:14}):(0,K.jsx)(ra,{size:14}),onSelect:()=>ve?w?.(I):C?.(I)}),N||F.push({label:M(ae?`show_in_explorer`:`show_in_file_manager`),icon:(0,K.jsx)(ei,{size:14}),separatorBefore:!0,onSelect:()=>void et(I[0])}),p&&ge.push({label:M(`cut`),icon:(0,K.jsx)(sa,{size:16}),shortcut:G(r.cut),onSelect:()=>p(e.paths,!0)},{label:M(`copy`),icon:(0,K.jsx)(oa,{size:16}),shortcut:G(r.copy),onSelect:()=>p(e.paths,!1)}),P&&n&&d&&ge.push({label:M(`rename`),icon:(0,K.jsx)(Bi,{size:16}),shortcut:G(r.rename),onSelect:()=>d(n.path)}),f&&ge.push({label:M(`delete`),icon:(0,K.jsx)(yi,{size:16}),danger:!0,shortcut:G(r.delete),onSelect:()=>f(e.paths)}),N||ge.push({label:M(`properties`),icon:(0,K.jsx)(ui,{size:16}),shortcut:G(r.properties),onSelect:()=>void At(e.paths)})}if(oe.loading)F.push({label:M(`more_actions`),icon:(0,K.jsx)(Mi,{size:14}),loading:!0,disabled:!0,separatorBefore:!0,onSelect:()=>void 0});else if(oe.verbs.length>0){let e={items:[],children:new Map};for(let t of oe.verbs){let n=e;for(let e of t.groupPath??[]){let t=n.children.get(e);t||(t={items:[],children:new Map},n.children.set(e,t)),n=t}n.items.push(t)}let t=e=>{for(let t of e.items)if(t.groupIcon)return t.groupIcon;for(let n of e.children.values()){let e=t(n);if(e)return e}return null},n=e=>[...e.items.map(e=>({label:e.label,icon:(0,K.jsx)(Co,{source:e.icon}),disabled:!e.enabled,checked:e.checked,onSelect:()=>void bt(me,oe.safe,e.verb,e.offset)})),...[...e.children.entries()].map(([e,r])=>({label:e,icon:(0,K.jsx)(Co,{source:t(r)}),children:n(r),onSelect:()=>void 0}))];F.push({label:M(oe.safe?`more_actions`:`more_actions_extensions`),icon:(0,K.jsx)(Mi,{size:14}),separatorBefore:!0,children:n(e),onSelect:()=>void 0})}return(0,K.jsx)(lo,{items:F,onClose:o,quick:ge,x:e.x,y:e.y})}function Co({source:e}){if(!e)return null;if(e.startsWith(`data:`))return(0,K.jsx)(`img`,{alt:``,height:14,src:e,width:14});switch(e.startsWith(`icon:`)?e.slice(5):e){case`open`:return(0,K.jsx)(ci,{size:14});case`document`:return(0,K.jsx)(Ri,{size:14});case`cut`:return(0,K.jsx)(sa,{size:14});case`copy`:return(0,K.jsx)(oa,{size:14});case`paste`:return(0,K.jsx)(ca,{size:14});case`trash`:return(0,K.jsx)(yi,{size:14});case`pencil`:return(0,K.jsx)(Bi,{size:14});case`gear`:return(0,K.jsx)(ui,{size:14});case`star`:return(0,K.jsx)(qi,{size:14});case`pin`:return(0,K.jsx)(di,{size:14});case`executable`:return(0,K.jsx)(Mi,{size:14});case`share`:return(0,K.jsx)(la,{size:14});case`arrow`:return(0,K.jsx)(ci,{size:14});default:return(0,K.jsx)(wi,{size:14})}}function wo(e,t){let n=e.lastIndexOf(`.`);return n>0?`${e.slice(0,n)} (${t})${e.slice(n)}`:`${e} (${t})`}function To({value:e,options:t,onChange:n,disabled:r,width:i,icon:a,tooltip:o,zIndex:s=3200}){let c=D(),[l,u]=(0,V.useState)(null),d=(0,V.useRef)(null),f=t.find(t=>t.value===e)??t[0];return(0,V.useEffect)(()=>{if(!l)return;let e=()=>u(null),t=t=>{let n=t.target;n instanceof Node&&d.current?.contains(n)||n instanceof Element&&n.closest(`[data-select-menu]`)||e()},n=t=>{t.key===`Escape`&&e()};return window.addEventListener(`pointerdown`,t,!0),window.addEventListener(`keydown`,n,!0),window.addEventListener(`blur`,e),window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`pointerdown`,t,!0),window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`blur`,e),window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,e)}},[l]),(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)(Eo,{$icon:a!==void 0,"aria-expanded":l!==null,"aria-haspopup":`listbox`,disabled:r,onClick:()=>{if(l){u(null);return}let e=d.current?.getBoundingClientRect();if(!e)return;let n=t.length*31+10,r=e.bottom+4+n>window.innerHeight;u({left:e.left,width:e.width,top:r?void 0:e.bottom+4,bottom:r?window.innerHeight-e.top+4:void 0})},ref:d,style:i&&!a?{width:i}:void 0,title:o??f?.title,type:`button`,children:[a===void 0?(0,K.jsx)(Do,{children:f?.label??``}):(0,K.jsx)(Oo,{children:a}),a===void 0&&(0,K.jsx)(ko,{children:(0,K.jsx)(li,{size:11})})]}),l&&(0,so.createPortal)((0,K.jsx)(Ao,{"aria-label":c(`options`),"data-select-menu":`true`,$menuZIndex:s,role:`listbox`,style:{bottom:l.bottom,left:l.left,minWidth:l.width,top:l.top},children:t.map(t=>(0,K.jsxs)(jo,{$active:t.value===e,"aria-selected":t.value===e,onClick:()=>{n(t.value),u(null)},role:`option`,title:t.title,type:`button`,children:[(0,K.jsx)(Mo,{children:t.label}),t.value===e&&(0,K.jsx)(bi,{size:11})]},t.value))}),document.body)]})}var Eo=j.button`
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
`,Do=j.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Oo=j.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-secondary);
`,ko=j.span`
    display: inline-flex;
    flex-shrink: 0;
    color: var(--text-muted);
    transform: rotate(90deg);
`,Ao=j.div`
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
    ${z}
`,jo=j.button`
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
`,Mo=j.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,No=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],Po=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],Fo=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],Io=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],Lo=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function Ro({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=D(),a=(0,V.useRef)(null),[o,s]=(0,V.useState)(e),[c,l]=(0,V.useState)(t),[u,d]=(0,V.useState)(`zip`),[f,p]=(0,V.useState)(`5`),[m,h]=(0,V.useState)(`default`),[g,_]=(0,V.useState)(`none`),[v,y]=(0,V.useState)(``),[b,x]=(0,V.useState)(`0`),[S,C]=(0,V.useState)(!1);(0,V.useEffect)(()=>{a.current?.focus(),a.current?.select();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),n()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[n]);let w=No.find(e=>e.value===u)??No[0],T=u===`zip`||u===`zipx`,E=g!==`none`,O=T||u===`7z`,k=u===`zip`||u===`7z`,ee=async()=>{if(S||!c.trim()||!o||E&&v.length===0)return;C(!0);let e=await r({directory:o,name:c.trim(),format:u,level:w.level?Number(f):0,method:T?m:null,encryption:O?g:`none`,password:E?v:void 0,splitSize:k?Number(b):0});C(!1),e&&n()};return(0,so.createPortal)((0,K.jsx)(zo,{onPointerDown:e=>{e.target===e.currentTarget&&!S&&n()},children:(0,K.jsxs)(Bo,{"aria-modal":`true`,role:`dialog`,children:[(0,K.jsx)(Vo,{children:i(`compress_to`)}),(0,K.jsxs)(Ho,{children:[(0,K.jsx)(Uo,{children:i(`archive_name`)}),(0,K.jsx)(Wo,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&ee()}}),(0,K.jsx)(Go,{children:w.extension})]}),(0,K.jsxs)(Ho,{children:[(0,K.jsx)(Uo,{children:i(`format`)}),(0,K.jsx)(To,{onChange:e=>d(e),options:No.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),(0,K.jsxs)(Ho,{children:[(0,K.jsx)(Uo,{children:i(`method`)}),(0,K.jsx)(To,{disabled:!T,onChange:h,options:Po.map(e=>({...e,label:i(e.label)})),value:T?m:`default`,width:236,zIndex:3700})]}),(0,K.jsxs)(Ho,{children:[(0,K.jsx)(Uo,{children:i(`encryption`)}),(0,K.jsx)(To,{disabled:!O,onChange:e=>{_(e),e===`none`&&y(``)},options:Fo.map(e=>({...e,label:i(e.label)})),value:O?g:`none`,width:236,zIndex:3700})]}),E&&(0,K.jsxs)(Ho,{children:[(0,K.jsx)(Uo,{children:i(`password`)}),(0,K.jsx)(Wo,{autoFocus:!0,onChange:e=>y(e.target.value),type:`password`,value:v})]}),(0,K.jsxs)(Ho,{children:[(0,K.jsx)(Uo,{children:i(`split_volumes`)}),(0,K.jsx)(To,{disabled:!k,onChange:x,options:Io.map(e=>({...e,label:i(e.label)})),value:k?b:`0`,width:236,zIndex:3700})]}),(0,K.jsxs)(Ho,{children:[(0,K.jsx)(Uo,{children:i(`compression_level`)}),(0,K.jsx)(To,{disabled:!w.level,onChange:p,options:Lo.map(e=>({...e,label:i(e.label)})),value:w.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,K.jsxs)(Ho,{$stack:!0,children:[(0,K.jsx)(Uo,{children:i(`destination`)}),(0,K.jsxs)(Ko,{children:[(0,K.jsx)(qo,{title:o,children:o}),(0,K.jsx)(Yo,{disabled:S,onClick:()=>void Ja(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,K.jsxs)(Jo,{children:[(0,K.jsx)(Yo,{disabled:S,onClick:n,type:`button`,children:i(`cancel`)}),(0,K.jsx)(Xo,{disabled:S||!c.trim()||E&&v.length===0,onClick:()=>void ee(),type:`button`,children:i(S?`compressing`:`compress`)})]})]})}),document.body)}var zo=j.div`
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
`,Bo=j.div`
    width: min(490px, 100%);
    padding: 18px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${Ve}
`,Vo=j.h2`
    margin: 0 0 18px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,Ho=j.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,Uo=j.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,Wo=j.input`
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
`,Go=j.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,Ko=j.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,qo=j.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Jo=j.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 20px;
`,Yo=j.button`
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
`,Xo=j(Yo)`
    border-color: rgba(var(--accent-rgb), 0.45);
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--text-primary);
`;function Zo({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=D(),o=(0,V.useRef)(null);return(0,V.useEffect)(()=>{o.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),r()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[r]),(0,so.createPortal)((0,K.jsx)($o,{onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,K.jsxs)(es,{role:`alertdialog`,"aria-modal":`true`,children:[(0,K.jsx)(ts,{children:a(`the_program_is_running`)}),(0,K.jsx)(ns,{children:t}),(0,K.jsx)(rs,{children:e.map(e=>(0,K.jsx)(Qo,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,K.jsxs)(ds,{children:[(0,K.jsx)(fs,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,K.jsx)(fs,{$primary:!0,onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function Qo({program:e,title:t}){let n=Ae(e.path,!1,!0);return(0,K.jsxs)(is,{title:e.path,children:[(0,K.jsx)(as,{children:n?(0,K.jsx)(os,{alt:``,src:n}):(0,K.jsx)(ss,{})}),(0,K.jsxs)(cs,{children:[(0,K.jsx)(ls,{children:e.name}),(0,K.jsx)(us,{children:t})]})]})}var $o=j.div`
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
`,es=j.div`
    width: min(520px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${Ve}
`,ts=j.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,ns=j.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,rs=j.div`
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
`,is=j.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,as=j.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,os=j.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,ss=j.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,cs=j.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,ls=j.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,us=j.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`,ds=j.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,fs=j.button`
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
`,ps=new Set([`mp4`,`webm`,`mkv`,`mov`,`m4v`,`avi`,`wmv`,`ogv`]),ms=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),hs=new Set([`png`,`jpg`,`jpeg`,`jfif`,`jpe`,`gif`,`webp`,`bmp`,`avif`,`ico`,`svg`,`apng`]),gs=new Set([`tif`,`tiff`,`psd`,`psb`,`tga`,`dds`,`hdr`,`exr`,`pcx`,`dib`,`jxl`]),_s=new Set([...hs,...gs]),vs=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig`.split(`.`));function ys({info:e,width:t,onWidth:n,open:r=!0,videoAudio:i,videoAutoplay:a,selectionNote:o,emptyNote:s}){let c=D(),[l,u]=(0,V.useState)(!1),[d,f]=(0,V.useState)(!1),[p,m]=(0,V.useState)(!1),[h,g]=(0,V.useState)(0),[_,v]=(0,V.useState)(0),[y,b]=(0,V.useState)(null),[x,S]=(0,V.useState)(!1),[C,w]=(0,V.useState)(!1),T=(0,V.useRef)(null),E=(0,V.useRef)(null),O=(0,V.useRef)(null),k=(0,V.useRef)(null),[ee,A]=(0,V.useState)(()=>{let e=Ua(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))}),te=r?e?.path??null:null,j=De(te),ne=e?bs(e.name):``,re=!!e&&!e.isDirectory&&ps.has(ne),M=!!e&&!e.isDirectory&&ms.has(ne),ie=!!e&&!e.isDirectory&&_s.has(ne),N=!!e&&!e.isDirectory&&vs.has(ne),ae=!!e&&!e.isDirectory&&ne===`pdf`,oe=Me(re?j:null,512,e?.modified??0),se=ie&&hs.has(ne),ce=Me(ie&&!se?j:null,1024,e?.modified??0),le=ze(se?j:null,e?.modified??0,ne),ue=ze(re||M?j:null,e?.modified??0,ne),de=Ne(ae?j:null,e?.modified??0),fe=Ae(!re&&!M&&!ie&&!N&&!ae?j:null,e?.isDirectory??!1);if((0,V.useEffect)(()=>{u(!1),f(!1),m(!1),g(0),v(0),w(!1)},[te]),(0,V.useEffect)(()=>{if(!j||!N){b(null),S(!1);return}let e=!0;return S(!0),b(null),F(j).then(t=>{e&&(b(t),S(!1))},()=>{e&&(b({text:null,truncated:!1,error:c(`could_not_read_this_file`)}),S(!1))}),()=>{e=!1}},[j,N]),!e&&!s)return null;let pe=e=>{O.current={x:e.clientX,width:E.current?.getBoundingClientRect().width??t},e.currentTarget.setPointerCapture(e.pointerId)},P=e=>{let t=O.current;t&&n(Math.max(220,t.width+t.x-e.clientX))},me=e=>{O.current=null,e.currentTarget.releasePointerCapture(e.pointerId)},he=e=>{k.current={y:e.clientY,height:ee},e.currentTarget.setPointerCapture(e.pointerId)},ge=e=>{let t=k.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);A(n),Wa(`yafm.preview.media.height`,n)},_e=e=>{k.current=null,e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,K.jsxs)(Ss,{$open:r,children:[r&&(0,K.jsx)(Cs,{onPointerDown:pe,onPointerMove:P,onPointerUp:me,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,K.jsx)(ws,{ref:E,style:{width:r?t:0},children:(0,K.jsxs)(Ts,{children:[(0,K.jsx)(ei,{size:56}),(0,K.jsx)(`span`,{children:s})]})})]});let I=()=>{let e=T.current;e&&(e.paused?e.play().catch(()=>void 0):e.pause())};return(0,K.jsxs)(Ss,{$open:r,children:[r&&(0,K.jsx)(Cs,{onPointerDown:pe,onPointerMove:P,onPointerUp:me,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,K.jsxs)(ws,{ref:E,style:{width:r?t:0},children:[(0,K.jsx)(Es,{style:{height:ee},children:re&&ue&&!l?(0,K.jsxs)(Os,{onPointerEnter:()=>m(!0),onPointerLeave:()=>m(!1),children:[(0,K.jsx)(`video`,{autoPlay:a,controls:!1,muted:!i,onClick:I,onDurationChange:e=>g(e.currentTarget.duration||0),onError:()=>u(!0),onLoadedMetadata:e=>{g(e.currentTarget.duration||0),v(e.currentTarget.currentTime)},onPause:()=>f(!1),onPlay:()=>f(!0),onTimeUpdate:e=>v(e.currentTarget.currentTime),playsInline:!0,poster:oe??void 0,preload:`metadata`,ref:T,src:ue}),(0,K.jsx)(ks,{$visible:!d,onClick:I,title:c(`play`),type:`button`,children:(0,K.jsx)(ua,{size:28})}),(0,K.jsxs)(As,{$visible:p,onClick:e=>e.stopPropagation(),children:[(0,K.jsxs)(js,{children:[(0,K.jsx)(`span`,{children:xs(_)}),(0,K.jsx)(`span`,{children:xs(h)})]}),(0,K.jsx)(Ms,{"aria-label":c(`seek`),max:h||0,min:0,onChange:e=>{let t=T.current;if(!t)return;let n=Number(e.target.value);t.currentTime=n,v(n)},step:.1,type:`range`,value:Math.min(_,h||0)})]})]}):M&&ue?(0,K.jsx)(`audio`,{controls:!0,src:ue}):ie&&(le??ce)?(0,K.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:le??ce}):ae&&de&&!C?(0,K.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>w(!0),src:de}):ae?(0,K.jsx)(ti,{size:64}):N?(0,K.jsx)(Ns,{children:x||!y?(0,K.jsx)(Fs,{children:c(`loading`)}):y.error?(0,K.jsx)(Fs,{children:y.error}):(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(Ps,{children:y.text}),y.truncated&&(0,K.jsx)(Fs,{children:c(`showing_the_first_256_kb`)})]})}):re&&oe?(0,K.jsx)(`img`,{alt:``,src:oe}):fe?(0,K.jsx)(`img`,{alt:``,src:fe}):e.isDirectory?(0,K.jsx)(ei,{size:64}):(0,K.jsx)(ti,{size:64})}),(0,K.jsx)(Ds,{onDoubleClick:()=>{A(210),Wa(`yafm.preview.media.height`,210)},onPointerDown:he,onPointerMove:ge,onPointerUp:_e,title:c(`drag_to_resize_double_click_to_reset`)}),(0,K.jsxs)(Is,{children:[(0,K.jsx)(Ls,{title:e.path,children:e.name}),o&&(0,K.jsx)(Rs,{children:o}),(0,K.jsx)(zs,{children:e.fields.map(e=>(0,K.jsxs)(Bs,{children:[(0,K.jsx)(Vs,{children:e.label}),(0,K.jsx)(Hs,{title:e.value,children:e.time===void 0?e.value:(0,K.jsx)(Pa,{value:e.time})})]},e.label))})]})]})]})}function bs(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}function xs(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var Ss=j.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
`,Cs=j.div`
    width: 7px;
    flex-shrink: 0;
    border-left: 1px solid var(--border-color);
    cursor: col-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,ws=j.aside`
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
`,Ts=j.div`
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
`,Es=j.div`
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
`,Ds=j.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,Os=j.div`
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
`,ks=j.button`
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
`,As=j.div`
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
`,js=j.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,Ms=j.input`
    width: 100%;
    height: 12px;
    margin: 0;
    accent-color: var(--accent-primary);
    cursor: pointer;
`,Ns=j.div`
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
    overflow: auto;
    padding: 10px 12px;
    background: rgba(var(--bg-rgb), 0.5);
`,Ps=j.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,Fs=j.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,Is=j.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
`,Ls=j.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,Rs=j.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,zs=j.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,Bs=j.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,Vs=j.span`
    color: var(--text-muted);
`,Hs=j.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`,Us=[`quick`,`frequent`,`recent`,`home`,`drives`,`share`,`favorites`],Ws=[...Us],Gs={quick:`quick_access`,recent:`recent`,frequent:`frequent`,home:`home`,drives:`drives`,share:`shared`,favorites:`favorites`},Ks={folder:e=>(0,K.jsx)(ei,{size:e}),home:e=>(0,K.jsx)($r,{size:e}),desktop:e=>(0,K.jsx)(Vi,{size:e}),documents:e=>(0,K.jsx)(Hi,{size:e}),downloads:e=>(0,K.jsx)(Ui,{size:e}),pictures:e=>(0,K.jsx)(Wi,{size:e}),music:e=>(0,K.jsx)(Gi,{size:e}),videos:e=>(0,K.jsx)(Ki,{size:e}),drive:e=>(0,K.jsx)(ni,{size:e}),image:e=>(0,K.jsx)(Di,{size:e}),video:e=>(0,K.jsx)(Oi,{size:e}),audio:e=>(0,K.jsx)(ki,{size:e}),text:e=>(0,K.jsx)(Ti,{size:e}),code:e=>(0,K.jsx)(Ei,{size:e}),clock:e=>(0,K.jsx)(hi,{size:e}),star:e=>(0,K.jsx)(qi,{size:e}),file:e=>(0,K.jsx)(ti,{size:e}),archive:e=>(0,K.jsx)(Ai,{size:e}),pdf:e=>(0,K.jsx)(ji,{size:e}),executable:e=>(0,K.jsx)(Mi,{size:e}),font:e=>(0,K.jsx)(Ni,{size:e}),database:e=>(0,K.jsx)(Pi,{size:e}),config:e=>(0,K.jsx)(Fi,{size:e}),spreadsheet:e=>(0,K.jsx)(Ii,{size:e}),presentation:e=>(0,K.jsx)(Li,{size:e}),document:e=>(0,K.jsx)(Ri,{size:e}),app:e=>(0,K.jsx)(wi,{size:e}),gear:e=>(0,K.jsx)(ui,{size:e}),pin:e=>(0,K.jsx)(di,{size:e}),trash:e=>(0,K.jsx)(yi,{size:e}),overview:e=>(0,K.jsx)(zi,{size:e}),book:e=>(0,K.jsx)(Ji,{size:e}),briefcase:e=>(0,K.jsx)(Yi,{size:e}),cloud:e=>(0,K.jsx)(Xi,{size:e}),gamepad:e=>(0,K.jsx)(Zi,{size:e}),camera:e=>(0,K.jsx)(Qi,{size:e}),terminal:e=>(0,K.jsx)($i,{size:e}),server:e=>(0,K.jsx)(ea,{size:e}),package:e=>(0,K.jsx)(ta,{size:e}),globe:e=>(0,K.jsx)(na,{size:e}),heart:e=>(0,K.jsx)(ra,{size:e}),share:e=>(0,K.jsx)(ea,{size:e}),favorites:e=>(0,K.jsx)(ra,{size:e})};function qs(e){return e.startsWith(`folder:`)?`folder`:e.split(`:`)[0]}function Js(e){let t=e?.overviewPanels,n=e?.overviewHidden??[],r=[...new Set(t??Us)].filter(e=>!n.includes(e)&&(e.startsWith(`folder:`)||Ws.some(t=>e===t||e.startsWith(`${t}:`)))),i=e?.overviewTitles??{},a=e?.overviewViews??{},o=e?.overviewIcons??{},s=e?.overviewPinned??[`quick`,`frequent`,`recent`,`drives`];return r.map(t=>{let n=qs(t);return{id:t,kind:n,path:n===`folder`?t.slice(7):void 0,places:n===`quick`&&t!==`quick`?e?.panelPlaces?.[t]??[]:void 0,title:i[t]??(n===`folder`?t.slice(7).split(/[\\/]/).filter(Boolean).pop()??t:n===`home`?`home`:`${Gs[n]??n}${Ys(t)}`),view:a[t]===`grid`?`grid`:a[t]===`list`?`list`:n===`quick`?`grid`:`list`,icon:o[t],pinned:s.includes(t)}})}function Ys(e){let t=e.split(`:`);return t.length>1?` ${t[1]}`:``}function Xs({panel:e,size:t=16}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=Ue(n);if(r)return(0,K.jsx)(`img`,{alt:``,src:r,style:{width:t,height:t,objectFit:`contain`}});let i=e.icon?Ks[e.icon]:void 0;if(i)return(0,K.jsx)(K.Fragment,{children:i(t)});switch(e.kind){case`quick`:return(0,K.jsx)(ei,{size:t});case`recent`:return(0,K.jsx)(hi,{size:t});case`frequent`:return(0,K.jsx)(qi,{size:t});case`drives`:return(0,K.jsx)(ni,{size:t});case`home`:return(0,K.jsx)($r,{size:t});case`share`:return(0,K.jsx)(ea,{size:t});case`favorites`:return(0,K.jsx)(ra,{size:t});default:return(0,K.jsx)(ei,{size:t})}}function Zs({place:e,size:t=18}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=Ue(n);return r?(0,K.jsx)(`img`,{alt:``,height:t,src:r,style:{objectFit:`contain`},width:t}):e.icon&&Ks[e.icon]?(0,K.jsx)(K.Fragment,{children:Ks[e.icon](t)}):(0,K.jsx)(ei,{size:t})}var Qs=`yafm.colors.saved`,$s=`yafm.colors.history`,ec=24,tc=16,nc=0,rc=new Set;function ic(e){let t=(e??``).trim().replace(/^#/,``).toLowerCase();return!/^[0-9a-f]{3}$/.test(t)&&!/^[0-9a-f]{6}$/.test(t)?null:`#${t.length===3?[...t].map(e=>e+e).join(``):t}`}function ac(e,t){let n=Ga(e),r=new Set,i=[];for(let e of n??[]){let n=ic(e);if(n&&!r.has(n)&&(r.add(n),i.push(n),i.length>=t))break}return i}function oc(){return ac(Qs,ec)}function sc(){return ac($s,tc)}function cc(){nc+=1;for(let e of rc)e()}function lc(e){let t=ic(e);t&&(Ka($s,[t,...sc().filter(e=>e!==t)].slice(0,tc)),cc())}function uc(e){let t=ic(e);t&&(Ka(Qs,[t,...oc().filter(e=>e!==t)].slice(0,ec)),cc())}function dc(e){let t=ic(e);t&&(Ka(Qs,oc().filter(e=>e!==t)),cc())}function fc(e){return rc.add(e),()=>{rc.delete(e)}}function pc(){let e=(0,V.useSyncExternalStore)(fc,()=>nc);return(0,V.useMemo)(()=>({saved:oc(),history:sc()}),[e])}function mc(e){let t=ic(e);return t?{r:Number.parseInt(t.slice(1,3),16),g:Number.parseInt(t.slice(3,5),16),b:Number.parseInt(t.slice(5,7),16)}:null}function hc({r:e,g:t,b:n}){let r=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function gc({r:e,g:t,b:n}){let r=e/255,i=t/255,a=n/255,o=Math.max(r,i,a),s=o-Math.min(r,i,a),c=0;return s!==0&&(c=o===r?60*((i-a)/s%6):o===i?60*((a-r)/s+2):60*((r-i)/s+4)),c<0&&(c+=360),{h:c,s:o===0?0:s/o,v:o}}function _c({h:e,s:t,v:n}){let r=n*t,i=e/60,a=r*(1-Math.abs(i%2-1)),o=n-r,s=0,c=0,l=0;return i<1?[s,c]=[r,a]:i<2?[s,c]=[a,r]:i<3?[c,l]=[r,a]:i<4?[c,l]=[a,r]:i<5?[s,l]=[a,r]:[s,l]=[r,a],{r:(s+o)*255,g:(c+o)*255,b:(l+o)*255}}function vc({value:e,onChange:t,disabled:n=!1,title:r,ariaLabel:i,variant:a=`dot`}){let o=D(),s=(0,V.useRef)(null),c=(0,V.useRef)(null),l=(0,V.useRef)(null),u=(0,V.useRef)(!1),d=(0,V.useRef)(!1),[f,p]=(0,V.useState)(!1),[m,h]=(0,V.useState)(null),g=mc(e)??{r:0,g:0,b:0},[_,v]=(0,V.useState)(()=>gc(g)),[y,b]=(0,V.useState)(e),{saved:x,history:S}=pc(),C=hc(_c(_)),w=_c(_),[T,E]=(0,V.useState)(()=>({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})),O=(0,V.useRef)(C);O.current=C;let k=(0,V.useCallback)(()=>{p(!1),d.current&&=(lc(O.current),!1)},[]),ee=e=>{v(e);let n=hc(_c(e));b(n),d.current=!0,t(n)},A=(e,t)=>{E(n=>({...n,[e]:t}));let n=Number(t);t.trim().length===0||!Number.isInteger(n)||n<0||n>255||ee(gc({...w,[e]:n}))},te=e=>E(t=>({...t,[e]:String(Math.round(w[e]))}));(0,V.useEffect)(()=>{if(f)return;let t=mc(e);t&&(v(gc(t)),b(e))},[e,f]),(0,V.useEffect)(()=>{E({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})},[C]),(0,V.useLayoutEffect)(()=>{if(!f||!s.current)return;let e=s.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.left,window.innerWidth-236-8)),n=e.bottom+6+322>window.innerHeight?Math.max(8,e.top-328):e.bottom+6;h({top:n,left:t})},[f]),(0,V.useEffect)(()=>{if(!f)return;let e=e=>{let t=e.target;c.current?.contains(t)||s.current?.contains(t)||k()},t=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),k())};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t,!0),window.addEventListener(`blur`,k),window.addEventListener(`resize`,k),document.addEventListener(`scroll`,k,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t,!0),window.removeEventListener(`blur`,k),window.removeEventListener(`resize`,k),document.removeEventListener(`scroll`,k,!0)}},[f,k]);let j=()=>{if(n)return;if(f){k();return}let t=mc(e);t&&(v(gc(t)),b(e)),p(!0)},ne=e=>{let t=l.current?.getBoundingClientRect();if(!t)return;let n=Math.max(0,Math.min(1,(e.clientX-t.left)/t.width)),r=1-Math.max(0,Math.min(1,(e.clientY-t.top)/t.height));ee({..._,s:n,v:r})},re=e=>{let n=mc(e);n&&(v(gc(n)),b(e),O.current=e,d.current=!1,t(e),lc(e),p(!1))},M=ic(e)??C;return(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(yc,{$variant:a,"aria-label":i??r,disabled:n,onClick:j,ref:s,title:r,type:`button`,children:(0,K.jsx)(bc,{$color:M})}),f&&m&&(0,so.createPortal)((0,K.jsxs)(xc,{ref:c,style:{top:m.top,left:m.left},children:[(0,K.jsx)(Sc,{$hue:_.h,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),u.current=!0,ne(e)},onPointerMove:e=>{u.current&&ne(e)},onPointerUp:e=>{u.current=!1,e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},ref:l,children:(0,K.jsx)(Cc,{style:{left:`${_.s*100}%`,top:`${(1-_.v)*100}%`,background:M}})}),(0,K.jsx)(wc,{"aria-label":o(`color`),max:359,min:0,onChange:e=>ee({..._,h:Number(e.target.value)}),type:`range`,value:Math.round(_.h)}),(0,K.jsxs)(Tc,{children:[(0,K.jsx)(Ec,{"aria-label":o(`hex_color`),maxLength:7,onBlur:()=>b(C),onChange:e=>{let n=e.target.value;b(n);let r=ic(n),i=r?mc(r):null;i&&(v(gc(i)),d.current=!0,t(r))},spellCheck:!1,value:y}),(0,K.jsx)(jc,{onClick:()=>uc(C),title:o(`save_color`),type:`button`,children:(0,K.jsx)(oi,{size:11})})]}),(0,K.jsx)(Dc,{children:[`r`,`g`,`b`].map(e=>(0,K.jsxs)(Oc,{children:[(0,K.jsx)(kc,{children:e.toUpperCase()}),(0,K.jsx)(Ac,{"aria-label":e.toUpperCase(),inputMode:`numeric`,maxLength:3,onBlur:()=>te(e),onChange:t=>A(e,t.target.value),value:T[e]})]},e))}),x.length>0&&(0,K.jsxs)(Mc,{children:[(0,K.jsx)(Nc,{children:o(`saved_colors`)}),(0,K.jsx)(Pc,{children:x.map(e=>(0,K.jsxs)(Fc,{children:[(0,K.jsx)(Ic,{$color:e,onClick:()=>re(e),title:e,type:`button`}),(0,K.jsx)(Lc,{onClick:t=>{t.stopPropagation(),dc(e)},title:o(`remove_saved_color`),type:`button`,children:(0,K.jsx)(xi,{size:8})})]},e))})]}),S.length>0&&(0,K.jsxs)(Mc,{children:[(0,K.jsx)(Nc,{children:o(`color_history`)}),(0,K.jsx)(Pc,{children:S.map(e=>(0,K.jsx)(Ic,{$color:e,onClick:()=>re(e),title:e,type:`button`},e))})]})]}),document.body)]})}var yc=j.button`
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
`,bc=j.span`
    width: 70%;
    height: 70%;
    border-radius: inherit;
    background: ${({$color:e})=>e};
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);
`,xc=j.div`
    position: fixed;
    z-index: 3600;
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 236px;
    padding: 8px;
    ${co}
    ${Ve}
`,Sc=j.div`
    position: relative;
    height: 132px;
    border-radius: var(--radius-sm);
    cursor: crosshair;
    touch-action: none;
    background:
        linear-gradient(to top, #000, transparent),
        linear-gradient(to right, #fff, hsl(${({$hue:e})=>e} 100% 50%));
`,Cc=j.span`
    position: absolute;
    width: 12px;
    height: 12px;
    margin: -6px 0 0 -6px;
    border: 2px solid #fff;
    border-radius: 50%;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
    pointer-events: none;
`,wc=j.input`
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
`,Tc=j.div`
    display: flex;
    gap: 5px;
`,Ec=j.input`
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
`,Dc=j.div`
    display: flex;
    gap: 5px;
`,Oc=j.label`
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
`,kc=j.span`
    color: var(--text-muted);
    font-size: 9px;
`,Ac=j.input`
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
`,jc=j.button`    display: grid;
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
`,Mc=j.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,Nc=j.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,Pc=j.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
`,Fc=j.div`
    position: relative;
`,Ic=j.button`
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
`,Lc=j.button`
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

    ${Fc}:hover & {
        display: grid;
    }

    &:hover {
        color: var(--text-primary);
    }
`,Rc=`#64748b`;function zc(e){let t=e.replace(`#`,``);if(t.length!==6)return`#f9fafb`;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255>.62?`#0b0f19`:`#f9fafb`}function Bc({x:e,y:t,tags:n,allTags:r,colors:i,onChange:a,onClose:o}){let s=D(),[c,l]=(0,V.useState)(``),[u,d]=(0,V.useState)(`#2dd4bf`),f=(0,V.useRef)(null);(0,V.useEffect)(()=>{let e=e=>{e.target?.closest(`[data-tag-menu]`)||o()},t=e=>{e.key===`Escape`&&o()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`blur`,o),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`blur`,o)}},[o]);let p=[...new Set([...r,...n])].sort((e,t)=>e.localeCompare(t)),m=e=>i[e]??`#64748b`,h=e=>{a(n.includes(e)?n.filter(t=>t!==e):[...n,e])},g=(e,t)=>{a(n,{...i,[e]:t})},_=()=>{let e=c.trim();e.length!==0&&(a(n.includes(e)?n:[...n,e],{...i,[e]:u}),l(``))},v=Math.max(8,Math.min(e,window.innerWidth-272)),y=Math.max(8,Math.min(t+8,window.innerHeight-320));return(0,so.createPortal)((0,K.jsxs)(Vc,{"data-tag-menu":`true`,ref:f,style:{left:v,top:y},children:[(0,K.jsxs)(Hc,{children:[(0,K.jsx)(`span`,{children:s(`tags`)}),(0,K.jsx)(Uc,{onClick:o,title:s(`close`),type:`button`,children:(0,K.jsx)(xi,{size:11})})]}),(0,K.jsxs)(Wc,{children:[p.length===0&&(0,K.jsx)(qc,{children:s(`no_tags_yet`)}),p.map(e=>{let t=m(e),r=n.includes(e);return(0,K.jsxs)(Gc,{children:[(0,K.jsx)(vc,{ariaLabel:s(`color_of_tag`,{tag:e}),title:s(`change_this_tag_s_color`),value:t,onChange:t=>g(e,t)}),(0,K.jsxs)(Kc,{$color:t,$ink:zc(t),$on:r,onClick:()=>h(e),type:`button`,children:[r&&(0,K.jsx)(bi,{size:11}),(0,K.jsx)(`span`,{children:e})]})]},e)})]}),(0,K.jsxs)(Jc,{children:[(0,K.jsx)(vc,{ariaLabel:s(`color_of_the_new_tag`),title:s(`color_of_the_new_tag`),value:u,onChange:d}),(0,K.jsx)(`input`,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_())},placeholder:s(`new_tag`),spellCheck:!1,value:c}),(0,K.jsx)(Yc,{onClick:_,type:`button`,children:s(`add`)})]})]}),document.body)}var Vc=j.div`
    position: fixed;
    z-index: 80;
    width: 264px;
    padding: 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${Ve}
`,Hc=j.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 7px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-secondary);
`,Uc=j.button`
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
`,Wc=j.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    max-height: 200px;
    overflow-y: auto;
`,Gc=j.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,Kc=j.button`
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
`,qc=j.span`
    font-size: 11px;
    color: var(--text-muted);
`,Jc=j.div`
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
`,Yc=j.button`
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
`;function Xc({path:e,name:t,isDirectory:n,size:r=18}){let i=Ae(e,n);return i?(0,K.jsx)(`img`,{alt:``,height:r,src:i,style:{objectFit:`contain`},width:r}):n?(0,K.jsx)(ei,{size:r}):(0,K.jsx)(Ta,{name:wa(t),size:r})}var Zc=`application/x-yafm-paths`,Qc=[Zc,`text/uri-list`];function $c(e){return e?.types.some(e=>Qc.includes(e.toLowerCase()))??!1}function el(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(Zc);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(nl).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var tl=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function nl(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return tl?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function rl(e){return`file:///`+e.replace(/\\/g,`/`).split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`)}function il(e,t,n=!0){e.dataTransfer.setData(Zc,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(rl).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function al({items:t,clipboardItems:n,clipboardMove:r,visible:i,position:a,currentDirectory:o,onPosition:s,onAdd:c,onRemove:l,onClear:u,onClose:d,onCopyToClipboard:f,onTransfer:p}){let m=D(),[h,g]=(0,V.useState)(()=>new Set),[_,v]=(0,V.useState)(!1),y=(0,V.useRef)(null),b=(0,V.useMemo)(()=>t.filter(e=>h.has(e.path)),[t,h]),x=(0,V.useMemo)(()=>n.filter(e=>h.has(e.path)),[n,h]),S=(0,V.useRef)(null);if((0,V.useEffect)(()=>{if(!i)return;let e=(e,t)=>{let n=S.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&$c(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=el(t);n.length!==0&&(t.preventDefault(),c(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[i,c]),!i)return null;let C=new Set([...t,...n].map(e=>e.path)),w=C.size>0&&[...C].every(e=>h.has(e)),T=C.size,E=e=>{g(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},O=()=>{g(w?new Set:C)},k=e=>{y.current={x:e.clientX,y:e.clientY,left:a.x,top:a.y},e.currentTarget.setPointerCapture(e.pointerId),v(!0)},ee=e=>{let t=y.current;t&&s({x:Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),y:Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y))})},A=e=>{y.current&&(y.current=null,v(!1),e.currentTarget.releasePointerCapture(e.pointerId))},te=()=>{let e=b.map(e=>e.path);e.length!==0&&(l(e),g(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},j=()=>{let e=b.map(e=>e.path);e.length!==0&&f(e)},ne=()=>{let e=new Map;for(let t of b)e.set(t.path,!0);for(let t of x)e.has(t.path)||e.set(t.path,r);let t=[...e].filter(([,e])=>e).map(([e])=>e),n=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&p(t,o,!0),n.length>0&&p(n,o,!1),g(new Set)},re=(t,n)=>{let r=h.has(t.path);return(0,K.jsxs)(_l,{$checked:r,draggable:!0,onClick:()=>E(t.path),onDragStart:e=>{il(e,r&&h.size>0?[...new Set([...b,...x].map(e=>e.path))]:[t.path],n)},title:t.path,children:[(0,K.jsx)(vl,{$checked:r,onClick:e=>{e.stopPropagation(),E(t.path)},type:`button`,children:r&&(0,K.jsx)(bi,{size:8})}),(0,K.jsx)(Xc,{isDirectory:t.isDirectory,name:t.name,path:t.path,size:16}),(0,K.jsxs)(yl,{children:[(0,K.jsx)(bl,{children:t.name}),(0,K.jsx)(xl,{children:e(t.path)})]})]},`${n?`tray`:`clipboard`}:${t.path}`)},M=e=>{$c(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,K.jsxs)(ol,{$dragging:_,"data-tray":`true`,ref:S,style:{left:a.x,top:a.y},onDragEnter:M,onDragOver:M,onDrop:e=>{let{paths:t}=el(e);t.length>0&&(e.preventDefault(),c(t))},children:[(0,K.jsxs)(sl,{onPointerDown:k,onPointerMove:ee,onPointerUp:A,children:[(0,K.jsxs)(cl,{children:[(0,K.jsx)(ta,{size:12}),m(`tray`),(0,K.jsx)(ll,{children:T})]}),(0,K.jsxs)(ul,{onPointerDown:e=>e.stopPropagation(),children:[(0,K.jsx)(dl,{onClick:O,title:m(w?`select_none`:`select_all`),type:`button`,children:m(w?`none`:`all`)}),(0,K.jsx)(dl,{onClick:u,title:m(`remove_everything_from_the_tray`),type:`button`,children:m(`clear`)}),(0,K.jsx)(fl,{onClick:d,title:m(`hide_the_tray`),type:`button`,children:(0,K.jsx)(xi,{size:10})})]})]}),(0,K.jsxs)(pl,{children:[(0,K.jsxs)(hl,{children:[m(`in_this_app`),(0,K.jsx)(ll,{children:t.length})]}),t.length===0&&(0,K.jsx)(ml,{children:m(`drag_files_or_folders_here`)}),t.map(e=>re(e,!0)),n.length>0&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)(hl,{$clipboard:!0,children:[m(`clipboard`),(0,K.jsx)(ll,{children:n.length}),r&&(0,K.jsx)(gl,{children:m(`cut`)})]}),n.map(e=>re(e,r))]})]}),(0,K.jsxs)(Sl,{children:[(0,K.jsx)(Cl,{$plain:!0,disabled:b.length===0,onClick:j,title:m(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:m(`to_clipboard`)}),(0,K.jsx)(Cl,{disabled:h.size===0||!o,onClick:ne,type:`button`,children:m(`move_here`)}),(0,K.jsx)(Cl,{$danger:!0,disabled:b.length===0,onClick:te,type:`button`,children:m(`remove`)})]})]})}var ol=j.div`
    position: fixed;
    z-index: 55;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${co}
    ${Ve}
    overflow: hidden;
    user-select: none;
    cursor: ${({$dragging:e})=>e?`grabbing`:`default`};
    transition: box-shadow 160ms ease;
`,sl=j.div`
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
`,cl=j.span`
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
`,ll=j.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 400;
`,ul=j.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,dl=j.button`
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
`,fl=j.button`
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
`,pl=j.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,ml=j.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,hl=j.div`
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
`,gl=j.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,_l=j.div`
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
`,vl=j.button`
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
`,yl=j.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,bl=j.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,xl=j.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Sl=j.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,Cl=j.button`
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
`,wl={shares:[],webRunning:!1,webPort:0,urls:[],preferredUrl:null,deviceId:``,deviceName:``,fingerprint:``};async function Tl(){return O.available?await O.request(`share.list`):wl}async function El(e,t){return O.available?await O.request(`share.add`,{path:e,mode:t}):wl}async function Dl(e){return O.available?await O.request(`share.remove`,{id:e}):wl}async function Ol(e,t){return O.available?await O.request(`share.mode`,{id:e,mode:t}):wl}async function kl(){return O.available?(await O.request(`share.peers`)).peers??[]:[]}async function Al(){return O.available?(await O.request(`share.peers.refresh`)).peers??[]:[]}async function jl(e,t){O.available&&await O.request(`share.pair.start`,{host:e,port:t})}async function Ml(e,t){O.available&&await O.request(`share.pair.respond`,{requestId:e,accept:t})}async function Nl(e,t){O.available&&await O.request(`share.port`,{mode:t,port:e})}var Pl=`yafm://share/`;function Fl(e){return e.toLowerCase().startsWith(Pl)}function Il(e){if(!Fl(e))return null;let[t,n,...r]=e.slice(13).split(`/`);return!t||!n?null:{deviceId:decodeURIComponent(t),shareId:decodeURIComponent(n),path:r.map(decodeURIComponent).join(`/`)}}function Ll(e,t,n=``){let r=`${Pl}${encodeURIComponent(e)}/${encodeURIComponent(t)}`,i=n.split(`/`).filter(Boolean).map(encodeURIComponent).join(`/`);return i.length>0?`${r}/${i}`:r}async function Rl(e){let t=Il(e);if(!t||!O.available)throw Error(`This shared folder is only available in the desktop app.`);let n=await O.request(`share.browse`,{deviceId:t.deviceId,shareId:t.shareId,path:t.path});return{path:Ll(t.deviceId,t.shareId,n.path??t.path),parent:n.parent===null||n.parent===void 0?null:Ll(t.deviceId,t.shareId,n.parent),total:n.entries?.length??0,signature:0,entries:n.entries??[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}}}async function zl(e){let t=Il(e);if(!t||!O.available)throw Error(`This shared file is only available in the desktop app.`);let n=await O.request(`share.download`,{deviceId:t.deviceId,shareId:t.shareId,path:t.path});if(!n.localPath)throw Error(n.error??`The file could not be downloaded.`);return n.localPath}async function Bl(e){await he(await zl(e))}async function Vl(){return O.available?await O.request(`share.certificate`):null}async function Hl(e,t){return await O.request(`share.certificate.import`,{path:e,password:t})}async function Ul(){return await O.request(`share.certificate.reset`)}async function Wl(){return O.available?(await O.request(`share.devices.clear`)).devices??[]:[]}async function Gl(){return O.available?(await O.request(`share.devices.list`)).devices??[]:[]}async function Kl(e,t,n){return O.available?(await O.request(`share.devices.set`,{id:e,state:t,permanent:n})).devices??[]:[]}async function ql(e){return O.available?(await O.request(`share.devices.remove`,{id:e})).devices??[]:[]}async function Jl(){return O.available?(await O.request(`share.access.status`)).hasPassword:!1}async function Yl(e){return O.available?(await O.request(`share.access.password`,{password:e})).hasPassword:!1}var Xl=new Map,Zl=new Set,Ql=0;function $l(){Ql+=1;for(let e of Zl)e()}function eu(e,t){t?Xl.set(e,t):Xl.delete(e),$l()}function tu(e){return Xl.has(e)}function nu(e,t,n){Xl.get(e)?.(t,n)}function ru(e){return Zl.add(e),()=>Zl.delete(e)}function iu(){return Ql}function au(e){return(0,V.useSyncExternalStore)(ru,iu,iu),{available:tu(e),open:(t,n)=>nu(e,t,n)}}function ou(e){return[...Xl.keys()].filter(t=>t===e||t.startsWith(`${e}:`))}function su(e){return(0,V.useSyncExternalStore)(ru,iu,iu),{available:ou(e).length>0,open:(t,n)=>{let r=ou(e).at(-1);r&&nu(r,t,n)}}}var cu=60,lu=[{id:`type`,label:`type`,width:150},{id:`size`,label:`size`,width:100},{id:`modified`,label:`modified`,width:150},{id:`created`,label:`created`,width:150},{id:`items`,label:`items`,width:70},{id:`linkCount`,label:`links`,width:70},{id:`linkStatus`,label:`link`,width:90},{id:`tags`,label:`tags`,width:150}],uu=new Set,du=`yafm.columnWidths`,fu=`yafm.reset-column-widths`,pu=64,mu=720,hu=160,gu=190,_u=120;function vu({listing:e,loading:t,error:r,find:i=gn,view:a,showImages:o,imageStripHeight:s=gu,onImageStripHeight:c,onSort:l,onSetTags:u,onOpen:f,onOpenFile:p,onSelectEntry:m,onOpenExternally:g,showCheckboxes:_=!0,openOnSingleClick:y=!1,shortcuts:x=tn(),enableShortcuts:S=!0,refreshToken:C=0,onRefresh:w,onRename:T,onClipboardChanged:E,cutPaths:O=uu,onTransfer:k,onAddToTray:ee,platform:A,onAddFavorite:te,onRemoveFavorite:j,favoritePaths:ne,onExtractArchive:re,onOpenAsArchive:M,onAddToStartMenu:ie,onPaste:N,confirmDelete:ae=!1,previewVideoAudio:oe=!1,previewVideoAutoplay:se=!1,showDetails:ce=!0,onPreviewInfo:le,onActivate:ue,groupOf:de,onGridScroll:fe,gridFooter:pe,allowBackgroundMenu:P=!0,readOnly:me=!1,onSelectionChange:he,onSelectionCountChange:F,selectionMenuRequest:ge,selectionMenuId:_e,singleSelect:I=!1,pendingRename:ve=null,pendingRenameToken:ye=0,selectMatchesToken:be=0,onLoadMore:xe,onLoadRest:Se,onEnsureComplete:Ce,selectAllToken:we=0}){let L=D(),Te=Mn(),Ee=(0,V.useRef)(null),De=(0,V.useRef)(null),Oe=(0,V.useRef)(null),Ae=(0,V.useRef)(null),je=(0,V.useRef)(0),Me=(0,V.useRef)(null),[Ne,Pe]=(0,V.useState)({top:0,height:640}),Fe=(0,V.useRef)(null),Ie=(0,V.useRef)(null),Le=(0,V.useRef)(!1),Re=(0,V.useRef)(!1),ze=(0,V.useRef)(null),R=(0,V.useRef)(null),[Be,Ve]=(0,V.useState)(null),[He,Ue]=(0,V.useState)(s),[z,We]=(0,V.useState)(()=>new Set),[Ke,qe]=(0,V.useState)(()=>Ga(du)??{}),Je=(0,V.useRef)(z),Ye=(0,V.useRef)([]);Je.current=z,(0,V.useEffect)(()=>he?.([...z]),[z,he]),(0,V.useEffect)(()=>F?.(z.size),[z,F]),(0,V.useEffect)(()=>{let e=ge;if(!e||e.token===Qe.current)return;Qe.current=e.token;let t=[...Je.current];t.length!==0&&(Ze({x:e.x,y:e.y,paths:t,background:!1}),Et().then(ht,()=>ht(!1)))},[ge]);let[Xe,Ze]=(0,V.useState)(null),Qe=(0,V.useRef)(0),[$e,et]=(0,V.useState)(null),[tt,rt]=(0,V.useState)(null),[it,at]=(0,V.useState)(null),ot=(0,V.useRef)(it);ot.current=it;let st=(0,V.useRef)(0),ct=(0,V.useRef)(ue);ct.current=ue;let[lt,ut]=(0,V.useState)(()=>{let e=Ua(`yafm.preview.width`,320);return e>=220?e:320}),pt=(0,V.useCallback)(e=>{ut(e),Wa(`yafm.preview.width`,e)},[]),[mt,ht]=(0,V.useState)(!1),gt=(0,V.useCallback)((e,t)=>{let n=[...Je.current];n.length!==0&&(Ze({x:e,y:t,paths:n,background:!1}),Et().then(ht,()=>ht(!1)))},[]);(0,V.useEffect)(()=>{if(_e)return eu(_e,z.size>0?gt:null),()=>eu(_e,null)},[_e,z,gt]),(0,V.useEffect)(()=>{We(new Set),at(null),Ze(null),Ie.current=null},[e?.path]),(0,V.useEffect)(()=>{Ue(s)},[s]),(0,V.useEffect)(()=>{We(new Set),at(null),Ie.current=null},[C]);let vt=e=>{Fe.current={y:e.clientY,height:He},e.currentTarget.setPointerCapture(e.pointerId)},yt=e=>{let t=Fe.current;if(!t)return;let n=Math.max(_u,Math.round(window.innerHeight*.7));Ue(Math.min(n,Math.max(_u,t.height+t.y-e.clientY)))},B=e=>{Fe.current&&(Fe.current=null,e.currentTarget.releasePointerCapture(e.pointerId),c?.(He))},bt=()=>{Ue(gu),c?.(gu)},Ct=i.query.length>0,Dt=(0,V.useMemo)(()=>lu.filter(e=>a.columns?.includes(e.id)),[a.columns]),Ot=a.columns?.includes(`linkTarget`)??!1,jt=(0,V.useCallback)(e=>Math.min(mu,Math.max(pu,Ke[e.id]??e.width)),[Ke]),Mt=(0,V.useMemo)(()=>`minmax(160px, 1fr) ${Dt.map(e=>`${jt(e)}px`).join(` `)}`.trim(),[Dt,jt]),H=(0,V.useRef)(null),Nt=(0,V.useRef)(null),Pt=()=>Math.floor(Nt.current?.getBoundingClientRect().width??hu),Ft=e=>{let t=Dt[0];t&&(e.preventDefault(),e.stopPropagation(),H.current={left:{id:t.id,start:jt(t)},startX:e.clientX,nameStart:Pt()})},It=(e,t)=>{let n=Dt[t],r=Dt[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),H.current={left:{id:n.id,start:jt(n)},right:{id:r.id,start:jt(r)},startX:e.clientX,nameStart:0})},Lt=e=>qe(t=>{let n={...t};return delete n[e],Ka(du,n),n});(0,V.useEffect)(()=>{let e=e=>{let t=H.current;if(!t)return;let n=e.clientX-t.startX;qe(e=>{if(!t.right){let r=Math.max(0,t.nameStart-hu),i=Math.min(Math.min(mu,t.left.start+r),Math.max(pu,t.left.start-n));return e[t.left.id]===i?e:{...e,[t.left.id]:i}}let r=t.left.start+t.right.start,i=Math.min(mu,Math.max(pu,t.left.start+n)),a=Math.min(Math.min(mu,r-pu),Math.max(Math.max(pu,r-mu),i));return{...e,[t.left.id]:a,[t.right.id]:r-a}})},t=()=>{H.current&&(H.current=null,qe(e=>(Ka(du,e),e)))};return window.addEventListener(`pointermove`,e),window.addEventListener(`pointerup`,t),window.addEventListener(`pointercancel`,t),()=>{window.removeEventListener(`pointermove`,e),window.removeEventListener(`pointerup`,t),window.removeEventListener(`pointercancel`,t)}},[]),(0,V.useEffect)(()=>{let e=()=>qe(()=>(Ka(du,{}),{}));return window.addEventListener(fu,e),()=>window.removeEventListener(fu,e)},[]);let Rt=(0,V.useMemo)(()=>({query:i?.query??``,matchCase:i?.matchCase??!1,regex:i?.regex??!1}),[i?.query,i?.matchCase,i?.regex]),zt=i?.mode??`dim`,Bt=(0,V.useDeferredValue)(Rt),Vt=(0,V.useRef)(null),U=(0,V.useMemo)(()=>{if(!e)return[];let t=e.git?new Map(Object.entries(e.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,n=e.repositories?new Set(e.repositories):null,r=[e.path,e.signature,e.ordered??!1,e.tags,e.git,e.repositories,a.sort===`size`||a.sort===`items`?e.folderSizes:null,a.sort===`size`||a.sort===`items`?e.counts:null,Ct,Bt,zt,Te,a.sort,a.sortDescending,L,O],i=r=>{let i=r.isDirectory?Nn(Te,r.fullPath):void 0,a=i?.name||r.name;return{entry:r,place:i,label:a,ranges:Ct?_n(a,Bt):null,tags:e.tags[r.name]??[],git:t?.get(r.name.toLowerCase())??null,repository:r.isDirectory&&(n?.has(r.name)??!1),cut:O.has(r.fullPath)}},o=Vt.current,s=o!==null&&r.length===o.shape.length&&r.every((e,t)=>e===o.shape[t]),c=o!==null&&s&&o.entries.length<=e.entries.length&&(o.entries.length===0||o.entries[0]===e.entries[0]&&o.entries[o.entries.length-1]===e.entries[o.entries.length-1]),l=e.ordered&&(a.sort===`modified`||a.sort===`created`),u=Cu(a,e,L),d;if(c&&o!==null){let t=[];for(let n=o.entries.length;n<e.entries.length;n++){let r=i(e.entries[n]);Ct&&zt!==`dim`&&r.ranges===null||t.push(r)}d=l?t.length===0?o.rows:[...o.rows,...t]:t.length>4e3?wu([...o.rows,...t],a,e,L):Tu(o.rows,t,u)}else{let t=e.entries.map(i).filter(e=>!Ct||zt===`dim`||e.ranges!==null);d=l?t:wu(t,a,e,L)}return Vt.current={shape:r,entries:e.entries,rows:d},d},[e?.entries,e?.tags,e?.path,e?.signature,e?.ordered,e?.git,a.sort===`size`||a.sort===`items`?e?.folderSizes:null,a.sort===`size`||a.sort===`items`?e?.counts:null,Ct,Bt,zt,Te,a.sort,a.sortDescending,L,O]);Ye.current=U,(0,V.useEffect)(()=>{we!==0&&We(new Set(Ye.current.map(e=>e.entry.fullPath)))},[we]),(0,V.useEffect)(()=>{be!==0&&We(new Set(Ye.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[be]);let Ht=Math.max(40,a.iconSize+20),Ut=(xe!==void 0||Se!==void 0)&&!Ct?Math.max(U.length,e?.total??0):U.length,Wt=Math.min(Math.max(0,Math.floor(Ne.top/Ht)-4),Ut),Gt=Math.min(Ut,Wt+Math.ceil(Ne.height/Ht)+10),Kt=Math.min(Gt,U.length),qt=(0,V.useMemo)(()=>U.slice(Math.min(Wt,U.length),Kt),[U,Wt,Kt]),Jt=Math.max(0,Gt-Math.max(Wt,U.length));(0,V.useEffect)(()=>{U.length===0||Ut<=U.length||(Wt>=U.length?Se?Se():xe?.():Gt>=U.length&&xe?.())},[xe,Se,U.length,Ut,Wt,Gt]),(0,V.useEffect)(()=>{let e=Ae.current;if(!e||a.mode!==`list`)return;e.scrollTop=0,Pe({top:0,height:e.clientHeight});let t=()=>Pe(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[a.mode]),(0,V.useEffect)(()=>{Pe(e=>({...e,top:0})),Ae.current&&(Ae.current.scrollTop=0)},[e?.path]),(0,V.useEffect)(()=>{if(i.currentPath){if(a.mode===`list`){let e=U.findIndex(e=>e.entry.fullPath===i.currentPath),t=Ae.current;if(e<0||!t)return;let n=e*Ht;(n<t.scrollTop||n+Ht>t.scrollTop+t.clientHeight)&&(t.scrollTop=Math.max(0,n-t.clientHeight/2))}else Ee.current?.scrollIntoView({block:`nearest`})}},[i.currentPath,a.mode,U,Ht]);let[Yt,Xt]=(0,V.useState)({section:0,line:0}),[Zt,Qt]=(0,V.useState)({columns:0,header:44,gap:10,margin:22}),$t=(0,V.useRef)(null),en=a.mode===`grid`,nn=(0,V.useMemo)(()=>{if(!en)return[];if(!de)return Ou(U,Du);let e=[];for(let t of U){let n=de(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,rows:[t]}):r.rows.push(t)}return e},[U,en,de]);(0,V.useLayoutEffect)(()=>{let e=ze.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:Zt.margin;Qt(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,rn]=(0,V.useState)(0);(0,V.useEffect)(()=>{let e=ze.current;if(!e||a.mode!==`grid`)return;let t=new ResizeObserver(()=>rn(e=>e+1));return t.observe(e),()=>t.disconnect()},[a.mode]);let an=(0,V.useMemo)(()=>{let e=a.gridSize,t=Math.max(1,Zt.columns),{header:n,gap:r,margin:i}=Zt,o=0;return{items:nn.map((a,s)=>{let c=Math.ceil(a.rows.length/t),l=c===0?0:c*e+(c-1)*r,u={section:a,start:o,height:n+l};return o=u.start+u.height+(s===nn.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:o}},[nn,Zt,a.gridSize]),on=(0,V.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=an;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(Yt.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.rows.length/t)),u=Math.min(Math.max(Yt.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.rows.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,rows:c.section.rows.slice(l,l+d),total:c.section.rows.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[an,Yt]),sn=(0,V.useRef)(null);(0,V.useLayoutEffect)(()=>{let e=ze.current,t=$t.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=Vu(an,Math.max(0,r-e.clientHeight/2));Xt(e=>e.section===i.section&&e.line===i.line?e:i)},[an.columns,an.tile,an.header,an.gap,an.margin]),(0,V.useLayoutEffect)(()=>{let e=sn.current,t=ze.current,n=$t.current;if(sn.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTop=Math.max(0,r+e.top-t.clientHeight/3)},[Yt]);let cn=(0,V.useRef)(0),ln=(0,V.useCallback)(e=>{cn.current===0&&(cn.current=requestAnimationFrame(()=>{cn.current=0;let t=$t.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=on;if(r<a-2||r+i*1.5>a+o){let e=Vu(an,Math.max(0,r-i));Xt(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&xe?.()}))},[an,on,xe]);(0,V.useEffect)(()=>()=>{je.current!==0&&cancelAnimationFrame(je.current),cn.current!==0&&cancelAnimationFrame(cn.current)},[]);let fn=(0,V.useCallback)(e=>{for(let t=0;t<an.items.length;t++){let r=an.items[t].section.rows.findIndex(t=>n(t.entry.fullPath,e));if(r<0)continue;let i=Math.floor(r/an.columns),a=an.items[t].start+(i>0?an.header+i*(an.tile+an.gap):0);return sn.current={top:a},Xt({section:t,line:i}),!0}return!1},[an]);(0,V.useEffect)(()=>{let e=De.current;if(!e||e.length===0)return;let t=e.filter(e=>U.some(t=>n(t.entry.fullPath,e)));if(t.length===0)return;De.current=null;let r=t[0],i=U.findIndex(e=>n(e.entry.fullPath,r));We(new Set(t)),Ie.current=r,a.mode===`list`&&Ae.current&&i>=0?Ae.current.scrollTop=Math.max(0,i*Ht-Ae.current.clientHeight/2):fn(r)},[U,Ht,a.mode,fn]),(0,V.useEffect)(()=>{sn.current=null,Xt({section:0,line:0}),ze.current&&(ze.current.scrollTop=0)},[e?.path]),(0,V.useEffect)(()=>{Yt.section<nn.length||(sn.current=null,Xt({section:0,line:0}),ze.current&&(ze.current.scrollTop=0))},[nn.length,Yt.section]),(0,V.useEffect)(()=>{i.currentPath&&a.mode===`grid`&&fn(i.currentPath)},[i.currentPath,fn,a.mode]);let G=(0,V.useMemo)(()=>o?U.filter(e=>!e.entry.isDirectory&&On(e.entry.name)):[],[U,o]),pn=G.length,hn=(0,V.useMemo)(()=>G.slice(0,cu),[G]),vn=(0,V.useMemo)(()=>o?Ou(hn,Eu):[],[hn,o]),yn=(0,V.useMemo)(()=>vn.flatMap(e=>e.rows.map(e=>e.entry.fullPath)),[vn]),bn=yn.filter(e=>z.has(e)).length,xn=yn.length>0&&bn===yn.length,Sn=bn>0&&!xn,Cn=(0,V.useMemo)(()=>U.map(e=>e.entry.fullPath),[U]),wn=(0,V.useMemo)(()=>en?nn.flatMap(e=>e.rows.map(e=>e.entry.fullPath)):Cn,[Cn,en,nn]),Tn=U.length>0&&z.size>=U.length,En=z.size>0&&!Tn,Dn=()=>{I||(Tn?Ln():We(new Set(Cn)))},kn=(0,V.useCallback)((e,t)=>{I||e.length===0||(We(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(Ie.current=e[0]??null))},[I]),An=e?.path??``,jn=(0,V.useCallback)((e,t)=>{if(I){Ie.current=t,We(new Set([t]));return}let n=e.ctrlKey||e.metaKey;We(r=>{if(e.shiftKey&&Ie.current!==null){let e=Cn.indexOf(Ie.current),i=Cn.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(Cn[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),Ie.current=t,e}return Ie.current=t,new Set([t])})},[Cn,I]),Pn=(0,V.useCallback)((e,t)=>{Re.current=!1,jn(e,t)},[jn]),Fn=(0,V.useCallback)((e,t)=>{Re.current=!0,jn(e,t)},[jn]),In=(0,V.useCallback)(e=>{I?(Ie.current=e,We(new Set([e]))):(Ie.current=e,We(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[I]),Ln=(0,V.useCallback)(()=>{Ie.current=null,Re.current=!1,We(new Set)},[]);(0,V.useEffect)(()=>{if(ye===0||!ve||st.current===ye||!e?.entries.some(e=>e.fullPath===ve))return;st.current=ye,Ie.current=ve,We(new Set([ve])),at({path:ve,value:v(ve)});let t=U.findIndex(e=>e.entry.fullPath===ve),n=Ae.current;if(!(t<0||!n)){if(a.mode===`list`){let e=t*Ht;n.scrollTop=Math.max(0,e-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(ve)}"]`)?.scrollIntoView({block:`nearest`})})}},[Ae,e,ve,ye,Ht,U,a.mode]),(0,V.useEffect)(()=>{if(!it)return;let e=U.findIndex(e=>e.entry.fullPath===it.path),t=Ae.current;if(!(e<0||!t)){if(a.mode===`list`){let n=e*Ht;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(it.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[Ae,it,Ht,U,a.mode]);let Rn=(0,V.useCallback)(()=>Ze(null),[]),zn=(0,V.useCallback)((e,t)=>{e.isDirectory?f(e.fullPath,un(t)):p?.(e.fullPath,un(t))},[f,p]),Bn=(0,V.useCallback)((e,t,n)=>{Ve({entry:e,x:t,y:n})},[]),Vn=(0,V.useRef)(null),Hn=(0,V.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path;il(e,z.has(n)?[...z]:[n])},[z]),Un=(0,V.useCallback)(e=>{if(!$c(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);Vn.current=t?.dataset.directory===`true`?t.dataset.path??An:An,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[An]),Wn=(0,V.useCallback)(e=>{if(me)return;let{paths:t,move:n}=el(e),r=Vn.current??An;Vn.current=null,t.length!==0&&k&&(e.preventDefault(),k(t,r,!e.ctrlKey&&n))},[An,k,me]),Gn=(0,V.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),me||!t&&!P)return;let n=Je.current;t&&!n.has(t)&&We(new Set([t])),t&&(Ie.current=t);let r=t?n.has(t)?[...n]:[t]:[];Ze({x:e.clientX,y:e.clientY,paths:r,background:!t}),Et().then(ht,()=>ht(!1))},[P,An]),Kn=(0,V.useCallback)(()=>w?.(),[w]),qn=(e,t)=>{Ie.current=e,We(new Set([e])),t&&at({path:e,value:v(e)}),Kn()},Jn=$e&&(0,K.jsx)(Ro,{initialDirectory:An,initialName:$e.name,onCancel:()=>et(null),onCompress:async e=>{let t=await St($e.paths,e);return!t.ok||!t.path?(ke(t.error??L(`could_not_create_the_archive`)),!1):(qn(t.path,!1),!0)}}),Yn=async(e,t=!1)=>{let n=e,r=t;if(e.some(Fl)){let t=[];for(let n of e)if(!Fl(n))t.push(n);else{if(Ye.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){ke(L(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await zl(n))}catch(e){ke(e instanceof Error?e.message:L(`the_file_could_not_be_copied`));return}}n=t,r=!1}await Tt(n,r)&&(ht(!0),E?.())},Xn=async e=>{if(!e)return;let t=await kt(e);t.cancelled||(t.ok?(De.current=t.created,Kn(),N?.()):ke(L(`nothing_on_the_clipboard_could_be_pasted_here`)))},Zn=async(e,t=!1)=>{if(!An)return;let n=e===null?await xt(An,t):await wt(An,e);!n.ok||n.path===null?ke(n.error??L(`could_not_create_the_item`)):(Ie.current=n.path,We(new Set([n.path])),at({path:n.path,value:v(n.path)}),Kn())},Qn=e=>{We(new Set([e.fullPath])),Ie.current=e.fullPath,at({path:e.fullPath,value:e.name})},$n=(0,V.useCallback)(e=>at(t=>t&&{...t,value:e}),[]),er=(0,V.useCallback)(()=>at(null),[]),tr=(0,V.useCallback)(async()=>{let e=ot.current;if(at(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=Ye.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name)return;let r=await ft(e.path,t);r.ok?(Ln(),r.path&&T?.(e.path,r.path),Kn(),window.setTimeout(()=>Kn(),250)):ke(r.error??L(`could_not_rename_the_entry`))},[Ln,T,Kn,L]),nr=async(e,t=!1)=>{if((t||ae)&&!await rr(e,t))return;let n=t,r=await dt(e,n);if(!r.ok&&r.needsPermanent){if(!await rr(e,!0))return;n=!0,r=await dt(e,!0)}if(!r.ok&&r.needsRunningConfirm){if(!await ir(e,n,r.running??[],!1))return;r=await dt(e,n,!0)}if(!r.ok&&!r.needsRunningConfirm&&(r.running?.length??0)>0)await ir(e,n,r.running??[],!0);else if(r.ok)Ln(),Kn();else{if(r.cancelled)return;ke(r.error??L(n?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},rr=(0,V.useCallback)((e,t)=>new Promise(n=>rt({paths:e,permanent:t,resolve:n})),[]),ir=(0,V.useCallback)((e,t,n,r)=>new Promise(i=>rt({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),ar=(0,V.useCallback)(e=>{rt(t=>(t?.resolve(e),null))},[]),or=(0,V.useCallback)(()=>Re.current&&R.current!==null,[]),q=(0,V.useCallback)(()=>or()?yn:wn,[or,yn,wn]),J=(0,V.useCallback)(e=>{let t=or(),n=t?R.current:a.mode===`grid`?ze.current:Ae.current;if(!n||!t&&a.mode===`list`&&(e===`left`||e===`right`))return;let r=q();if(r.length===0)return;let i=Ie.current&&r.includes(Ie.current)?Ie.current:z.size===1?[...z][0]:null,o=[...n.querySelectorAll(`[data-path]`)],s=i?o.find(e=>e.dataset.path===i):void 0,c=i?r.indexOf(i):-1,l=e===`left`?-1:1,u;u=s?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:bu(o,s.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):o[0]?.dataset.path??r[0],u&&(We(new Set([u])),Ie.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[q,z,or,a.mode]);(0,V.useEffect)(()=>{if(!S||Xe)return;let e=e=>{if(mn(e.target))return;ct.current?.();let t=dn(e),n=[...z],r=n.length===1?U.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),J(t.slice(5));else if(t===`home`||t===`end`){let n=q();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];We(new Set([r])),Ie.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else W(x,`copy`,t)&&i(()=>{n.length>0&&Yn(n)}),W(x,`duplicate`,t)&&i(()=>{n.length!==0&&An&&nt(n,An,!1).then(e=>{e.ok&&(e.created.length>0&&We(new Set(e.created)),Kn())})}),W(x,`cut`,t)&&i(()=>{n.length>0&&Yn(n,!0)}),W(x,`paste`,t)&&i(()=>void Xn(An)),W(x,`delete`,t)&&i(()=>{n.length>0&&nr(n)}),W(x,`deletePermanently`,t)&&i(()=>{n.length>0&&nr(n,!0)}),W(x,`selectAll`,t)&&i(()=>{let e=Le.current&&o&&hn.length>0?hn.map(e=>e.entry.fullPath):Cn;We(new Set(e)),Ce?.(),Ie.current=e[0]??null}),W(x,`invertSelection`,t)&&i(()=>{We(new Set(Cn.filter(e=>!z.has(e)))),Ie.current=Cn[0]??null}),W(x,`rename`,t)&&r&&i(()=>void Qn(r)),W(x,`open`,t)&&r&&i(()=>{r.isDirectory?f(r.fullPath):p?.(r.fullPath)}),W(x,`newFolder`,t)&&i(()=>void Zn(null)),W(x,`terminal`,t)&&i(()=>void _t(An)),W(x,`properties`,t)&&i(()=>void At(n.length>0?n:An?[An]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[Cn,Yn,Zn,An,S,Xe,f,p,q,Xn,nr,Qn,U,z,x,J]);let sr=tt?.running?(0,K.jsx)(Zo,{confirmLabel:tt.permanent?L(`delete`):L(`move`),message:tt.blocked?L(`programs_are_using_target_close_them_and_try_again`,{programs:Uu(tt.programs),target:tt.paths.length===1?L(`this_item`):L(`count_items`,{count:tt.paths.length})}):L(`programs_are_using_target_continue`,{programs:Uu(tt.programs),target:tt.paths.length===1?L(`this_item`):L(`count_items`,{count:tt.paths.length})}),onCancel:()=>ar(!1),onConfirm:tt.blocked?void 0:()=>ar(!0),programs:tt.programs??[]}):tt?(0,K.jsx)(Ge,{confirmLabel:tt.permanent?L(`delete`):L(`move`),danger:tt.permanent,message:tt.permanent?L(`permanently_delete_target_this_cannot_be_undone`,{target:tt.paths.length===1?L(`this_item`):L(`count_items`,{count:tt.paths.length})}):L(`move_target_to_the_recycle_bin`,{target:tt.paths.length===1?L(`this_item`):L(`count_items`,{count:tt.paths.length})}),onCancel:()=>ar(!1),onConfirm:()=>ar(!0),open:!0,title:tt.permanent?L(`delete_permanently`):L(`move_to_the_recycle_bin`)}):null,Y=(0,V.useMemo)(()=>{if(!e||z.size===0)return null;let t=Cn.find(e=>z.has(e));return t?U.find(e=>e.entry.fullPath===t)?.entry??null:null},[Cn,e,U,z]),cr=(0,V.useMemo)(()=>{if(!e)return null;let t=e.entries.reduce((t,n)=>t+(n.isDirectory?e.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=e.entries.length;return{name:v(e.path)||e.path,path:e.path,isDirectory:!0,size:t,modified:0,fields:[{label:L(`type`),value:L(`folder`)},{label:L(`location`),value:e.parent??`—`},{label:L(`path`),value:e.path},{label:L(`size`),value:h(t)},{label:L(`items`),value:b(L,n,`k_1_item`,`count_items`)},{label:L(`modified`),value:`—`},{label:L(`created`),value:`—`},{label:L(`attributes`),value:`—`}]}},[e,L]),lr=(0,V.useMemo)(()=>{if(!Y||!e)return null;let t=Y.isDirectory?e.folderSizes[Y.name]:void 0,n=e.tags[Y.name]??[],r=Y.name.lastIndexOf(`.`),i=r>0&&r<Y.name.length-1?Y.name.slice(r+1).toUpperCase():`—`;return{name:Y.name,path:Y.fullPath,isDirectory:Y.isDirectory,size:Y.size,modified:Y.modified,created:Y.created,fields:[{label:L(`type`),value:Da(Y.name,Y.isDirectory,Y.linkTarget,L)},...Y.isDirectory&&e.repositories?.includes(Y.name)?[{label:L(`git`),value:L(`git_repository`)}]:[],...Y.isEncrypted?[{label:L(`encryption`),value:L(`password_required`)}]:[],{label:L(`extension`),value:Y.isDirectory?`—`:i},{label:L(`location`),value:e.path},{label:L(`full_path`),value:Y.fullPath},{label:L(`size`),value:Y.isDirectory?t===void 0?`—`:h(t):h(Y.size)},...Y.isDirectory?[{label:L(`items`),value:`${e.counts[Y.name]??`—`}`}]:[],{label:L(`modified`),value:d(Y.modified),time:Y.modified},{label:L(`created`),value:d(Y.created),time:Y.created},{label:L(`link_status`),value:Y.linkTarget==null?Y.linkCount>1?L(`hard_link`):`—`:Y.linkValid?`ok`:L(`broken`)},...Y.linkTarget?[{label:L(`target`),value:Y.linkTarget}]:[],...Y.linkCount>1?[{label:L(`links`),value:String(Y.linkCount)}]:[],{label:L(`attributes`),value:[Y.isHidden?L(`hidden`):``,Y.isSystem?L(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:L(`tags`),value:n.join(`, `)}]:[]]}},[e,Y,L]),ur=Xe?.paths.length===1?Xe.paths[0]:null,dr=ur?U.find(e=>e.entry.fullPath===ur)?.entry:void 0,fr=dr?{path:dr.fullPath,isDirectory:dr.isDirectory}:null,pr=lr??cr,mr=(0,V.useRef)(le);mr.current=le,(0,V.useEffect)(()=>{mr.current?.(pr)},[le,pr]);let hr=ce&&pr&&(0,K.jsx)(ys,{info:pr,onWidth:pt,selectionNote:z.size>1?b(L,z.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:oe,videoAutoplay:se,width:lt});return r&&!e?(0,K.jsx)(rf,{children:(0,K.jsx)(of,{children:r})}):!e&&!t?(0,K.jsx)(rf,{children:(0,K.jsx)(af,{children:L(`nothing_selected`)})}):a.mode===`grid`?(0,K.jsxs)(ld,{onPointerDown:ue,children:[(0,K.jsxs)(ud,{children:[(0,K.jsxs)(vd,{ref:ze,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Ln()},onContextMenu:e=>Gn(e),onDragOver:Un,onDragStart:Hn,onDrop:Wn,onScroll:e=>{let t=e.currentTarget;fe?.(t),ln(t)},children:[_&&U.length>0&&(0,K.jsxs)(od,{children:[(0,K.jsx)(id,{$checked:!I&&Tn,$partial:!I&&En,"aria-label":L(Tn?`select_none`:`select_all`),disabled:I,onClick:e=>{e.stopPropagation(),Dn()},title:L(Tn?`select_none`:`select_all`),type:`button`,children:Tn?(0,K.jsx)(bi,{size:10}):En?(0,K.jsx)(ad,{}):null}),(0,K.jsx)(`span`,{children:L(Tn?`select_none`:`select_all`)})]}),t&&!e?(0,K.jsx)(wd,{$size:a.gridSize,children:(0,K.jsx)(Ju,{size:a.gridSize})}):(0,K.jsxs)(`div`,{ref:$t,children:[(0,K.jsx)(yd,{"aria-hidden":`true`,style:{height:on.top}}),(0,K.jsx)(Xu,{counts:e?.counts,currentPath:Ct?i.currentPath:null,groups:on.parts,gridSize:a.gridSize,innerRef:Ee,onContextMenu:Gn,onOpen:f,onOpenFile:p,onRenameCancel:er,onRenameChange:$n,onRenameCommit:tr,onSelect:Pn,onToggle:In,onTogglePaths:I?void 0:kn,openOnSingleClick:y,renaming:it,searching:Ct,selected:z,showCheckboxes:_,showTarget:Ot}),(0,K.jsx)(yd,{"aria-hidden":`true`,style:{height:Math.max(0,on.total-on.top-on.height)}})]}),!t&&e&&U.length===0&&(0,K.jsx)(nf,{children:(0,K.jsx)(af,{children:r??(Ct&&i.mode===`hide`?L(`no_entries_match_the_search`):L(`this_folder_is_empty`))})}),pe]}),Xe&&(0,K.jsx)(So,{canPaste:mt,directory:An,platform:A,allowCompression:!0,menu:Xe,onAddToTray:ee,onAddFavorite:te,onRemoveFavorite:j,favoritePaths:ne,onExtractArchive:re,onOpenAsArchive:M,onAddToStartMenu:ie,onArchiveCreated:qn,gitEntries:e?.git?.entries,onGitChanged:Kn,onClose:Rn,onCompressTo:(e,t)=>et({paths:e,name:t}),onCopy:Yn,onCreateFile:e=>void Zn(e),onCreateFolder:e=>void Zn(null,e),onDelete:nr,onOpen:f,onOpenFile:p,onPaste:Xn,onRefresh:Kn,onRename:e=>{let t=U.find(t=>t.entry.fullPath===e)?.entry;t&&Qn(t)},shortcuts:x,target:fr}),Jn,sr]}),hr]}):(0,K.jsxs)(ld,{onPointerDown:ue,children:[(0,K.jsxs)(ud,{children:[(0,K.jsxs)(dd,{onScroll:e=>{Ae.current&&Ae.current.scrollLeft!==e.currentTarget.scrollLeft&&(Ae.current.scrollLeft=e.currentTarget.scrollLeft)},ref:Oe,style:{gridTemplateColumns:Mt},children:[(0,K.jsxs)(td,{ref:Nt,children:[_&&(0,K.jsx)(id,{$checked:!I&&Tn,$partial:!I&&En,"aria-label":L(Tn?`select_none`:`select_all`),disabled:I,onClick:e=>{e.stopPropagation(),Dn()},title:L(Tn?`select_none`:`select_all`),type:`button`,children:Tn?(0,K.jsx)(bi,{size:10}):En?(0,K.jsx)(ad,{}):null}),(0,K.jsxs)(fd,{onClick:()=>l(`name`),type:`button`,children:[L(`name`),yu(a,`name`)]}),(0,K.jsx)(rd,{"aria-label":L(`resize_column`),onDoubleClick:()=>Dt[0]&&Lt(Dt[0].id),onPointerDown:Ft,role:`separator`})]}),Dt.map((e,t)=>(0,K.jsxs)(nd,{children:[(0,K.jsxs)(fd,{onClick:()=>l(e.id),type:`button`,children:[L(e.label),yu(a,e.id)]}),t<Dt.length-1&&(0,K.jsx)(rd,{"aria-label":L(`resize_column`),onDoubleClick:()=>Lt(e.id),onPointerDown:e=>It(e,t),role:`separator`})]},e.id))]}),(0,K.jsxs)(pd,{onClick:e=>{e.target===e.currentTarget&&Ln()},onContextMenu:e=>Gn(e),onDragOver:Un,onDragStart:Hn,onDrop:Wn,onScroll:e=>{let t=e.currentTarget;Oe.current&&Oe.current.scrollLeft!==t.scrollLeft&&(Oe.current.scrollLeft=t.scrollLeft),Me.current=t,je.current===0&&(je.current=requestAnimationFrame(()=>{je.current=0;let e=Me.current;e&&Pe(t=>t.top===e.scrollTop&&t.height===e.clientHeight?t:{top:e.scrollTop,height:e.clientHeight})}))},ref:Ae,children:[t&&!e?(0,K.jsx)(Ku,{template:Mt,columns:Dt.length}):(0,K.jsxs)(K.Fragment,{children:[Wt>0&&(0,K.jsx)(`div`,{style:{height:Wt*Ht}}),qt.map(t=>{let n=t.entry.fullPath;return(0,K.jsx)(Qu,{current:Ct&&n===i.currentPath,dim:Ct&&t.ranges===null,height:Ht,iconSize:a.iconSize,innerRef:Ee,folderSizes:e.folderSizes,counts:e.counts,tagColors:e.tagColors,onContextMenu:Gn,onOpen:zn,onRenameCancel:er,onRenameChange:$n,onRenameCommit:tr,onSelect:Pn,onTagEdit:Bn,onToggle:In,openOnSingleClick:y,renaming:it?.path===n?{value:it.value}:null,row:t,selected:z.has(n),showCheckboxes:_,showTarget:Ot,template:Mt,visible:Dt},n)}),Jt>0&&Array.from({length:Jt},(e,t)=>(0,K.jsx)(qu,{height:Ht},`pending-${t}`)),Gt<Ut&&(0,K.jsx)(`div`,{style:{height:(Ut-Gt)*Ht}})]}),!t&&e&&U.length===0&&(0,K.jsx)(rf,{children:(0,K.jsx)(af,{children:r??(Ct&&i.mode===`hide`?L(`no_entries_match_the_search`):L(`this_folder_is_empty`))})})]}),o&&G.length>0&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(md,{onDoubleClick:bt,onPointerDown:vt,onPointerMove:yt,onPointerUp:B,title:L(`drag_to_resize_double_click_to_reset`)}),(0,K.jsxs)(hd,{onPointerEnter:()=>{Le.current=!0},onPointerLeave:()=>{Le.current=!1},style:{height:He},children:[(0,K.jsxs)(gd,{children:[_&&!I&&yn.length>0&&(0,K.jsx)(id,{$checked:xn,$partial:Sn,"aria-label":L(xn?`select_none`:`select_all`),disabled:I,onClick:e=>{e.stopPropagation(),kn(yn,!xn)},title:L(xn?`select_none`:`select_all`),type:`button`,children:xn?(0,K.jsx)(bi,{size:10}):Sn?(0,K.jsx)(ad,{}):null}),L(`preview`),(0,K.jsx)(_d,{children:pn>cu?`${hn.length} / ${pn}`:pn})]}),(0,K.jsx)(vd,{ref:R,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Ln()},onContextMenu:e=>Gn(e),children:(0,K.jsx)(Xu,{counts:e?.counts,currentPath:Ct?i.currentPath:null,groups:vn,gridSize:a.gridSize,onContextMenu:Gn,onOpen:f,onOpenFile:p,onSelect:Fn,onToggle:In,onTogglePaths:I?void 0:kn,openOnSingleClick:y,searching:Ct,selected:z,showCheckboxes:_,showTarget:Ot})})]})]}),Be&&e&&(0,K.jsx)(Bc,{allTags:e.allTags,colors:e.tagColors,onChange:(e,t)=>u?.(Be.entry.name,e,t),onClose:()=>Ve(null),tags:e.tags[Be.entry.name]??[],x:Be.x,y:Be.y}),Xe&&(0,K.jsx)(So,{canPaste:mt,directory:An,platform:A,allowCompression:!0,menu:Xe,onAddToTray:ee,onAddFavorite:te,onRemoveFavorite:j,favoritePaths:ne,onExtractArchive:re,onOpenAsArchive:M,onAddToStartMenu:ie,onArchiveCreated:qn,gitEntries:e?.git?.entries,onGitChanged:Kn,onClose:Rn,onCompressTo:(e,t)=>et({paths:e,name:t}),onCopy:Yn,onCreateFile:e=>void Zn(e),onCreateFolder:e=>void Zn(null,e),onDelete:nr,onOpen:f,onOpenExternally:g,onOpenFile:p,onSelectEntry:m,onPaste:Xn,onRefresh:Kn,onRename:e=>{let t=U.find(t=>t.entry.fullPath===e)?.entry;t&&Qn(t)},shortcuts:x,target:fr}),Jn,sr]}),hr]})}function yu(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function bu(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}var xu=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function Su(e,t,n,r){switch(t.sort){case`type`:return Da(e.name,e.isDirectory,e.linkTarget,r);case`size`:return e.isDirectory?n.folderSizes[e.name]??0:e.size;case`modified`:return e.modified;case`created`:return e.created;case`items`:return e.isDirectory?n.counts[e.name]??-1:-1;case`linkCount`:return e.linkCount>1?e.linkCount:0;case`linkStatus`:return e.linkTarget==null?e.linkCount>1?2:3:+!e.linkValid;case`tags`:return(n.tags[e.name]??[]).join(`, `);default:return e.name}}function Cu(e,t,n){return(r,i)=>{if(r.entry.isDirectory!==i.entry.isDirectory)return r.entry.isDirectory?-1:1;let a=Su(r.entry,e,t,n),o=Su(i.entry,e,t,n),s=typeof a==`number`&&typeof o==`number`?a-o:xu.compare(String(a),String(o));return e.sortDescending?-s:s}}function wu(e,t,n,r){let i=new Map(e.map(e=>[e,Su(e.entry,t,n,r)]));return[...e].sort((e,n)=>{if(e.entry.isDirectory!==n.entry.isDirectory)return e.entry.isDirectory?-1:1;let r=i.get(e),a=i.get(n),o=typeof r==`number`&&typeof a==`number`?r-a:xu.compare(String(r),String(a));return t.sortDescending?-o:o})}function Tu(e,t,n){if(t.length===0)return e;let r=[...t].sort(n),i=[...e];for(let e of r){let t=0,r=i.length;for(;t<r;){let a=t+r>>>1;n(i[a],e)<=0?t=a+1:r=a}i.splice(t,0,e)}return i}var Eu=Tn.map(({kind:e,label:t})=>({id:e,label:t,match:t=>!t.entry.isDirectory&&Dn(t.entry.name)===e})),Du=[{id:`folders`,label:`folders`,match:e=>e.entry.isDirectory},...Eu.filter(e=>e.id===`image`||e.id===`video`),{id:`files`,label:`other_files`,match:()=>!0}];function Ou(e,t){let n=t.map(e=>({id:e.id,label:e.label,rows:[]}));for(let r of e){let e=t.findIndex(e=>e.match(r));e>=0&&n[e].rows.push(r)}return n.filter(e=>e.rows.length>0)}function ku(e){return Math.max(24,Math.min(e-56,160))}function Au(e,t,n,r,i){switch(e){case`type`:return Da(t.name,t.isDirectory,t.linkTarget,i);case`size`:return Wu(t,n);case`modified`:return d(t.modified);case`created`:return d(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function ju(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function Mu(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(ju(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function Nu(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function Pu(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function Fu(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(ju(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${Pu(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${Pu(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function Iu(e,t){return`${e(`git_changes_inside`)}\n${Fu(e,t)}`}function Lu({name:e,ranges:t}){if(!t||t.length===0)return(0,K.jsx)(K.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,K.jsx)(tf,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,K.jsx)(K.Fragment,{children:n})}var Ru=new WeakMap,zu=new Map;function Bu(e){let t=zu.get(e);return t||(t=new IntersectionObserver(e=>{for(let n of e){if(!n.isIntersecting)continue;let e=Ru.get(n.target);Ru.delete(n.target),t?.unobserve(n.target),e?.()}},{rootMargin:e}),zu.set(e,t)),t}function Vu(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.rows.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function Hu(e,t,n){let r=Bu(n);return Ru.set(e,t),r.observe(e),()=>{Ru.delete(e),r.unobserve(e)}}function Uu(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function Wu(e,t){if(!e.isDirectory)return h(e.size);let n=t[e.name];return n===void 0?`—`:h(n)}function Gu({entry:e,size:t=18}){let n=D(),r=(0,V.useRef)(null),[i,a]=(0,V.useState)(!1);(0,V.useEffect)(()=>{if(i)return;let e=r.current;if(e){if(!(`IntersectionObserver`in window))a(!0);else return Hu(e,()=>a(!0),`250px`)}},[i]);let o=Ae(i?e.fullPath:null,e.isDirectory,t>32),s=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,c=Ue(s);return(0,K.jsxs)($u,{$size:t,ref:r,children:[e.iconSource?.startsWith(`icon:`)?(0,K.jsx)(Ta,{name:e.iconSource.slice(5),size:t}):c?(0,K.jsx)(`img`,{alt:``,height:t,src:c,width:t}):o?(0,K.jsx)(`img`,{alt:``,height:t,src:o,width:t}):e.isDirectory?(0,K.jsx)(ei,{size:t}):(0,K.jsx)(Ta,{name:wa(e.name),size:t}),e.isEncrypted&&(0,K.jsx)(ed,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,K.jsx)(ma,{size:Math.max(8,Math.round(t*.52))})})]})}function Ku({template:e,columns:t}){return(0,K.jsx)(K.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,K.jsxs)(Td,{style:{gridTemplateColumns:e},children:[(0,K.jsxs)(kd,{children:[(0,K.jsx)(Dd,{style:{flexShrink:0,height:18,width:18}}),(0,K.jsx)(Dd,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,K.jsx)(Dd,{style:{width:t%2==0?44:92}},t))]},r))})}function qu({height:e}){return(0,K.jsxs)(Ed,{style:{height:e},children:[(0,K.jsx)(Dd,{style:{flexShrink:0,height:18,width:18}}),(0,K.jsx)(Dd,{style:{width:`34%`}})]})}function Ju({size:e}){return(0,K.jsx)(K.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,K.jsxs)(Yd,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,K.jsx)(Xd,{children:(0,K.jsx)(Dd,{style:{height:e,width:e}})}),(0,K.jsx)(Qd,{children:(0,K.jsx)(Dd,{style:{height:9,width:`${t}%`}})})]},n))})}var Yu=(0,V.memo)(function({row:e,current:t,dim:n,iconSize:r,itemCount:i,showTarget:a,innerRef:o,selected:s,showCheckboxes:c,openOnSingleClick:l,renaming:u,onRenameChange:d,onRenameCommit:f,onRenameCancel:p,onSelect:m,onToggle:g,onContextMenu:_,onOpen:v,onOpenFile:y}){let b=D(),x=Mn(),S=!e.entry.isDirectory&&On(e.entry.name),C=(0,V.useRef)(null),[w,T]=(0,V.useState)(!1);(0,V.useEffect)(()=>{if(!S||w)return;let e=C.current;if(e){if(!(`IntersectionObserver`in window))T(!0);else return Hu(e,()=>T(!0),`400px`)}},[S,w]);let E=Me(S&&w?e.entry.fullPath:null,192,e.entry.modified),[O,k]=(0,V.useState)(!1),ee=S&&E!==null&&!O,A=e.entry.fullPath,te=t=>{e.entry.isDirectory?v(A,un(t)):y?.(A,un(t))};return(0,K.jsxs)(Yd,{$current:t,$dim:n,$image:ee,$selected:s,onClick:e=>{m(e,A),l&&te(e)},onContextMenu:e=>_(e,A),onDoubleClick:e=>{l||te(e)},ref:e=>{C.current=e,t&&o&&(o.current=e)},title:e.entry.name,"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":A,draggable:!u,children:[c&&(0,K.jsx)(cd,{$checked:s,onClick:e=>{e.stopPropagation(),g(A)},onDoubleClick:e=>e.stopPropagation(),title:b(s?`deselect`:`select`),type:`button`,children:s&&(0,K.jsx)(bi,{size:10})}),(0,K.jsxs)(Xd,{children:[ee?(0,K.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>k(!0),src:E}):(0,K.jsx)(Zd,{children:e.place&&x.useIcons?(0,K.jsx)(Zs,{place:e.place,size:r}):(0,K.jsx)(Gu,{entry:e.entry,size:r})}),e.git&&(0,K.jsx)(Ld,{code:e.git,mark:!0,title:e.entry.isDirectory?Iu(b,e.git):Fu(b,e.git)}),e.repository&&(0,K.jsx)(Nd,{title:b(`git_repository`),children:(0,K.jsx)(mi,{size:9})})]}),(0,K.jsxs)(Qd,{children:[u?(0,K.jsx)(Zu,{onCancel:()=>p?.(),onChange:e=>d?.(e),onCommit:()=>f?.(),value:u.value}):(0,K.jsx)($d,{$broken:e.entry.linkValid===!1,children:(0,K.jsx)(Lu,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,K.jsxs)(jd,{title:b(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,K.jsx)(ma,{size:9}),b(`encrypted`)]}),e.cut&&(0,K.jsxs)(Vd,{title:b(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,K.jsx)(sa,{size:9}),b(`cut`)]}),(0,K.jsx)(ef,{children:e.entry.isDirectory?i===void 0?Da(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,b):b(`type_count_items`,{type:Da(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,b),count:i}):b(`type_size`,{type:Da(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,b),size:h(e.entry.size)})}),a&&e.entry.linkTarget&&(0,K.jsxs)(Ud,{$block:!0,$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,K.jsx)(xa,{size:9}),(0,K.jsx)(`span`,{children:e.entry.linkTarget})]})]})]})});function Xu({groups:e,gridSize:t,counts:n,showTarget:r,searching:i,currentPath:a,innerRef:o,selected:s,showCheckboxes:c,openOnSingleClick:l,renaming:u,onSelect:d,onToggle:f,onTogglePaths:p,onContextMenu:m,onOpen:h,onOpenFile:g,onRenameChange:_,onRenameCommit:v,onRenameCancel:y}){let b=D();return(0,K.jsx)(K.Fragment,{children:e.map(e=>{let x=e.rows.map(e=>e.entry.fullPath),S=x.filter(e=>s.has(e)).length,C=x.length>0&&S===x.length,w=S>0&&!C,T=e.total!==void 0&&e.rows.length<e.total;return(0,K.jsxs)(bd,{children:[e.headerShown!==!1&&(0,K.jsxs)(xd,{children:[c&&p&&!T&&x.length>0&&(0,K.jsx)(id,{$checked:C,$partial:w,"aria-label":b(C?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),p(x,!C)},title:b(C?`select_none`:`select_all`),type:`button`,children:C?(0,K.jsx)(bi,{size:10}):w?(0,K.jsx)(ad,{}):null}),b(e.label),(0,K.jsx)(Sd,{children:e.total??e.rows.length}),(0,K.jsx)(Cd,{})]}),(0,K.jsx)(wd,{$size:t,children:e.rows.map(e=>(0,K.jsx)(Yu,{current:i&&e.entry.fullPath===a,dim:i&&e.ranges===null,iconSize:ku(t),innerRef:o,itemCount:n?.[e.entry.name],onContextMenu:m,onOpen:h,onOpenFile:g,onSelect:d,onToggle:f,openOnSingleClick:l,onRenameCancel:y,onRenameChange:_,onRenameCommit:v,renaming:u?.path===e.entry.fullPath?u:null,row:e,selected:s.has(e.entry.fullPath),showCheckboxes:c,showTarget:r},e.entry.fullPath))})]},e.id)})})}function Zu({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,V.useRef)(null);return(0,V.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,K.jsx)(Hd,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var Qu=(0,V.memo)(function({row:e,current:t,dim:n,selected:r,showCheckboxes:i,showTarget:a,openOnSingleClick:o,iconSize:s,height:c,template:l,visible:u,folderSizes:d,counts:f,tagColors:p,innerRef:m,renaming:h,onSelect:g,onToggle:_,onContextMenu:v,onOpen:y,onTagEdit:b,onRenameChange:x,onRenameCommit:S,onRenameCancel:C}){let w=D(),T=Mn(),E=e.entry.fullPath;return(0,K.jsxs)(Od,{$current:t,$dim:n,$height:c,$hidden:e.entry.isHidden,$selected:r,onClick:t=>{g(t,E),o&&y(e.entry,t)},onContextMenu:e=>v(e,E),onDoubleClick:t=>{o||y(e.entry,t)},ref:t?m:void 0,style:{gridTemplateColumns:l},"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":E,draggable:!h,children:[(0,K.jsxs)(kd,{children:[i&&(0,K.jsx)(sd,{$checked:r,onClick:e=>{e.stopPropagation(),_(E)},onDoubleClick:e=>e.stopPropagation(),title:w(r?`deselect`:`select`),type:`button`,children:r&&(0,K.jsx)(bi,{size:10})}),e.place&&T.useIcons?(0,K.jsx)($u,{children:(0,K.jsx)(Zs,{place:e.place,size:s})}):(0,K.jsx)(Gu,{entry:e.entry,size:s}),h?(0,K.jsx)(Zu,{onCancel:C,onChange:x,onCommit:S,value:h.value}):(0,K.jsx)(Ad,{$broken:e.entry.linkValid===!1,title:e.entry.name,children:(0,K.jsx)(Lu,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,K.jsxs)(jd,{title:w(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,K.jsx)(ma,{size:9}),w(`encrypted`)]}),e.git&&(0,K.jsx)(Ld,{code:e.git,title:e.entry.isDirectory?Iu(w,e.git):Fu(w,e.git)}),e.repository&&(0,K.jsxs)(Md,{title:w(`git_repository`),children:[(0,K.jsx)(mi,{size:9}),w(`git`)]}),e.cut&&(0,K.jsxs)(Vd,{title:w(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,K.jsx)(sa,{size:9}),w(`cut`)]}),a&&e.entry.linkTarget&&(0,K.jsxs)(Ud,{$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,K.jsx)(xa,{size:9}),(0,K.jsx)(`span`,{children:e.entry.linkTarget})]})]}),u.map(t=>(0,K.jsx)(Wd,{children:t.id===`tags`?(0,K.jsx)(Gd,{onClick:t=>{t.stopPropagation(),b(e.entry,t.clientX,t.clientY)},title:w(`edit_tags`),type:`button`,children:e.tags.length>0?e.tags.map(e=>{let t=p?.[e]??`#64748b`;return(0,K.jsx)(Kd,{$color:t,$ink:zc(t),children:e},e)}):(0,K.jsx)(qd,{children:`+`})}):t.id===`linkStatus`&&e.entry.linkValid===!1?(0,K.jsx)(Jd,{children:w(`broken`)}):t.id===`modified`?(0,K.jsx)(Pa,{value:e.entry.modified}):t.id===`created`?(0,K.jsx)(Pa,{value:e.entry.created}):Au(t.id,e.entry,d,f,w)},t.id))]})}),$u=j.span`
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
`,ed=j.span`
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
`,td=j.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,nd=j.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,rd=j.span`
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
`,id=j.button`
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
`,ad=j.span`
    width: 7px;
    height: 2px;
    border-radius: 1px;
    background: #fff;
`,od=j.div`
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
`,sd=j.button`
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
`,cd=j(sd)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,ld=j.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,ud=j.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,dd=j.div`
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
`,fd=j.button`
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
`,pd=j.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,md=j.div`
    height: 6px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.35);
    }
`,hd=j.div`
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    min-height: 0;
    background: rgba(var(--bg-rgb), 0.42);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,gd=j.div`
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
`,_d=j.span`
    font-family: var(--font-mono);
    font-size: 9px;
`,vd=j.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    /* The window is placed by the grid itself; the browser must not move it a second time. */
    overflow-anchor: none;
    padding: 12px 14px 24px;
`,yd=j.div`
    flex: none;
`,bd=j.section`
    & + & {
        margin-top: 22px;
    }
`,xd=j.h3`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-muted);
`,Sd=j.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,Cd=j.span`
    flex: 1;
    height: 1px;
    background: linear-gradient(to right, var(--border-color), transparent);
`,wd=j.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(${({$size:e})=>e+42}px, 1fr));
    grid-auto-rows: ${({$size:e})=>e}px;
    gap: 10px;
    align-content: start;
`,Td=j.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,Ed=j.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,Dd=j.span`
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
`,Od=j.div`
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
`,kd=j.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,Ad=j.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`,jd=j.span`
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
`,Md=j.span`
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
`,Nd=j.span`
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
`;function Pd(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function Fd(e){return`color-mix(in srgb, ${Pd(e)} 62%, var(--text-primary))`}function Id(e,t){return`color-mix(in srgb, ${Pd(e)} ${t}%, transparent)`}function Ld({code:e,title:t,mark:n=!1}){let r=n?Bd:zd;return(0,K.jsx)(Rd,{$mark:n,title:t,children:Mu(e).map(t=>(0,K.jsx)(r,{$tone:Nu(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var Rd=j.span`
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
`,zd=j.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Id(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>Id(e,12)};
    color: ${({$tone:e})=>Fd(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,Bd=j.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Id(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>Id(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>Fd(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,Vd=j.span`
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
`,Hd=j.input`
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
`,Ud=j.span`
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
`,Wd=j.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,Gd=j.button`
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
`,Kd=j.span`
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
`,qd=j.span`
    color: var(--text-muted);
    font-size: 11px;
`,Jd=j.span`
    color: #fca5a5;
`,Yd=j.div`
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
`,Xd=j.div`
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
`,Zd=j.span`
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
`,Qd=j.div`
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
`,$d=j.span`
    width: 100%;
    overflow: hidden;
    color: ${({$broken:e})=>e?`#f87171`:`var(--text-secondary)`};
    text-align: left;
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`,ef=j.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,tf=j.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,nf=j.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,rf=j.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,af=j.p`
    font-size: 13px;
    color: var(--text-muted);
`,of=j.p`
    max-width: 620px;
    font-family: var(--font-mono);
    font-size: 12px;
    color: #fca5a5;
    text-align: center;
    word-break: break-word;
`,sf=50,cf=160;function lf({git:e}){let t=D(),n=(0,V.useRef)(null),r=(0,V.useRef)(null),i=(0,V.useRef)(0),a=(0,V.useRef)(!1),[o,s]=(0,V.useState)(!1),[c,l]=(0,V.useState)(null),[u,d]=(0,V.useState)([]),[f,p]=(0,V.useState)(!1),[m,h]=(0,V.useState)(!1),[g,_]=(0,V.useState)(null),v=uf(e),y=e.detached?t(`git_detached`):e.branch||t(`git`),x=(0,V.useCallback)(async(e,n,r)=>{if(!r&&a.current)return;a.current=!0;let o=++i.current;h(!0),_(null);try{let t=await Za(e,n,sf);if(o!==i.current)return;d(e=>r?t.commits:[...e,...t.commits]),p(t.hasMore)}catch(e){o===i.current&&_(e instanceof Error?e.message:t(`git_log_failed`))}finally{o===i.current&&(a.current=!1,h(!1))}},[t]),S=()=>{let t=n.current?.getBoundingClientRect();t&&(l({right:window.innerWidth-t.right,bottom:window.innerHeight-t.top+8}),s(!0),d([]),p(!1),a.current=!1,x(e.root,0,!0))},C=(0,V.useCallback)(()=>s(!1),[]),w=(0,V.useCallback)(()=>{f&&!a.current&&x(e.root,u.length,!1)},[u.length,e.root,f,x]);(0,V.useEffect)(()=>{if(!o)return;let e=e=>{let t=e.target;t instanceof Element&&(t.closest(`[data-git-panel]`)||t.closest(`[data-git-chip]`))||C()},t=e=>{e.key===`Escape`&&C()},n=()=>C();return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`resize`,n),window.addEventListener(`blur`,n),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`resize`,n),window.removeEventListener(`blur`,n)}},[o,C]),(0,V.useEffect)(()=>{s(!1)},[e.root]),(0,V.useEffect)(()=>{let e=r.current;o&&e&&f&&!m&&e.scrollHeight<=e.clientHeight+4&&w()},[o,u.length,f,m,w]);let T=v===`pending`?[e.ahead>0?t(`git_ahead`,{count:e.ahead}):``,e.behind>0?t(`git_behind`,{count:e.behind}):``].filter(Boolean).join(` · `):t(v===`synced`?`git_synced`:`git_no_upstream`);return(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)(_f,{$open:o,$state:v,"aria-expanded":o,"data-git-chip":!0,onClick:()=>o?C():S(),ref:n,title:[y,T,e.changed>0?b(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`):``,e.root].filter(Boolean).join(`
`),type:`button`,children:[(0,K.jsx)(mi,{size:11}),(0,K.jsx)(vf,{children:y}),v===`synced`&&(0,K.jsx)(bf,{$state:`synced`,title:t(`git_synced`),children:(0,K.jsx)(bi,{size:9})}),v===`pending`&&(0,K.jsxs)(K.Fragment,{children:[e.ahead>0&&(0,K.jsxs)(bf,{$state:`pending`,children:[`↑`,e.ahead]}),e.behind>0&&(0,K.jsxs)(bf,{$state:`pending`,children:[`↓`,e.behind]})]}),v===`local`&&(0,K.jsx)(yf,{title:t(`git_no_upstream`)}),e.changed>0&&(0,K.jsx)(xf,{children:e.changed})]}),o&&c&&(0,so.createPortal)((0,K.jsxs)(Sf,{$bottom:c.bottom,$right:c.right,"aria-label":t(`git`),"data-git-panel":!0,role:`dialog`,children:[(0,K.jsxs)(Cf,{children:[(0,K.jsxs)(wf,{children:[(0,K.jsx)(mi,{size:12}),t(`git`)]}),(0,K.jsx)(Tf,{"aria-label":t(`close`),onClick:C,title:t(`close`),type:`button`,children:(0,K.jsx)(xi,{size:10})})]}),(0,K.jsx)(Ef,{title:e.root,children:e.root}),(0,K.jsxs)(Df,{children:[(0,K.jsxs)(Of,{title:y,children:[(0,K.jsx)(mi,{size:10}),y]}),e.upstream&&(0,K.jsxs)(kf,{children:[`→ `,e.upstream]}),(0,K.jsxs)(Af,{$state:v,children:[v===`synced`&&(0,K.jsx)(bi,{size:9}),T]})]}),e.changed>0&&(0,K.jsxs)(jf,{children:[(0,K.jsx)(Mf,{}),b(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`)]}),(0,K.jsxs)(Nf,{children:[t(`commits`),u.length>0&&(0,K.jsxs)(Pf,{children:[u.length,f?`+`:``]})]}),(0,K.jsxs)(Ff,{onScroll:e=>{let t=e.currentTarget;t.scrollTop+t.clientHeight>=t.scrollHeight-cf&&w()},ref:r,children:[u.length===0&&!g&&(0,K.jsx)(Gf,{children:t(m?`git_loading_commits`:`no_commits_yet`)}),u.map(e=>(0,K.jsx)(ff,{commit:e},e.hash)),m&&u.length>0&&(0,K.jsx)(Jf,{children:t(`git_loading_commits`)}),g&&(0,K.jsxs)(Kf,{children:[(0,K.jsx)(`span`,{children:g}),(0,K.jsx)(qf,{onClick:()=>void x(e.root,u.length,u.length===0),type:`button`,children:t(`refresh`)})]})]})]}),document.body)]})}function uf(e){return e.upstream?e.ahead>0||e.behind>0?`pending`:`synced`:`local`}function df(e){return(e.refs??``).split(`,`).map(e=>e.trim()).filter(Boolean)}function ff({commit:e}){let t=df(e),n=t.slice(0,2);return(0,K.jsxs)(If,{children:[(0,K.jsxs)(Lf,{children:[(0,K.jsx)(Rf,{title:e.hash,children:e.short}),(0,K.jsx)(zf,{title:e.subject,children:e.subject})]}),(0,K.jsxs)(Bf,{children:[(0,K.jsx)(`span`,{children:e.author}),(0,K.jsx)(Vf,{children:`·`}),(0,K.jsx)(Pa,{value:Date.parse(e.date)}),n.length>0&&(0,K.jsxs)(Hf,{children:[n.map(e=>(0,K.jsx)(Uf,{title:e,children:e},e)),t.length>n.length&&(0,K.jsxs)(Wf,{children:[`+`,t.length-n.length]})]})]})]})}function pf(e){return`color-mix(in srgb, ${e} 62%, var(--text-primary))`}function mf(e,t){return`color-mix(in srgb, ${e} ${t}%, transparent)`}var hf=`#58c982`,gf=`#e7b341`,_f=j.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: 280px;
    padding: 1px 8px;
    border: 1px solid ${({$state:e})=>e===`synced`?mf(hf,50):mf(gf,55)};
    border-radius: 999px;
    background: ${({$state:e})=>e===`synced`?mf(hf,10):mf(gf,12)};
    color: var(--text-secondary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    svg {
        flex-shrink: 0;
        color: ${({$state:e})=>pf(e===`synced`?hf:gf)};
    }

    &:hover {
        border-color: ${({$state:e})=>e===`synced`?mf(hf,70):mf(gf,75)};
        color: var(--text-primary);
    }

    ${({$open:e})=>e&&`background: rgba(var(--accent-rgb), 0.16); border-color: var(--border-color-focus);`}
`,vf=j.span`
    overflow: hidden;
    max-width: 170px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,yf=j.span`
    width: 5px;
    height: 5px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${pf(gf)};
`,bf=j.span`
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    color: ${({$state:e})=>pf(e===`synced`?hf:gf)};
`,xf=j.span`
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
`,Sf=j.div`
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
    ${co}
    ${Se}
`,Cf=j.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-shrink: 0;
    padding: 10px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,wf=j.span`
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
`,Tf=j.button`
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
`,Ef=j.div`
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
`,Df=j.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
    flex-shrink: 0;
    padding: 8px 12px;
    border-bottom: 1px solid var(--border-color);
`,Of=j.span`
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
`,kf=j.span`
    overflow: hidden;
    max-width: 150px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Af=j.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-left: auto;
    padding: 1px 8px;
    border-radius: 999px;
    border: 1px solid ${({$state:e})=>e===`synced`?mf(hf,50):mf(gf,55)};
    background: ${({$state:e})=>e===`synced`?mf(hf,10):mf(gf,12)};
    color: ${({$state:e})=>pf(e===`synced`?hf:gf)};
    font-size: 9.5px;
    font-weight: 600;
    white-space: nowrap;

    svg {
        flex-shrink: 0;
    }
`,jf=j.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    padding: 6px 12px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-size: 10px;
`,Mf=j.span`
    width: 6px;
    height: 6px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);
`,Nf=j.div`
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
`,Pf=j.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--bg-rgb), 0.55);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8.5px;
    letter-spacing: 0;
`,Ff=j.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 0 6px;
`,If=j.div`
    padding: 6px 7px;
    border-radius: var(--radius-sm);

    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,Lf=j.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Rf=j.span`
    flex-shrink: 0;
    padding: 0 4px;
    border: 1px solid rgba(var(--accent-rgb), 0.22);
    border-radius: 3px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    line-height: 15px;
`,zf=j.span`
    overflow: hidden;
    min-width: 0;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Bf=j.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 3px;
    min-width: 0;
    color: var(--text-muted);
    font-size: 9.5px;
    white-space: nowrap;
`,Vf=j.span`
    opacity: 0.6;
`,Hf=j.span`
    display: inline-flex;
    gap: 4px;
    overflow: hidden;
    margin-left: auto;
`,Uf=j.span`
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
`,Wf=j.span`
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
`,Gf=j.p`
    margin: 0;
    padding: 22px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Kf=j.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 14px 12px;
    color: #f07171;
    font-size: 10.5px;
`,qf=j.button`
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
`,Jf=j.div`
    padding: 9px 8px 12px;
    color: var(--text-muted);
    font-size: 9.5px;
    text-align: center;
`,Yf=1500,Xf=20;function Zf(){let e=D(),t=(0,V.useRef)(null),[n,r]=(0,V.useState)(null),[i,a]=(0,V.useState)(!1),[o,s]=(0,V.useState)(null);(0,V.useEffect)(()=>{let e=!0,t=()=>le().then(t=>{e&&r(t)},()=>{e&&r(null)});t();let n=window.setInterval(t,Yf);return()=>{e=!1,window.clearInterval(n)}},[]);let c=n?.indexing??[],l=n?.encryption??[],u=c.length+l.length;(0,V.useEffect)(()=>{u===0&&a(!1)},[u]);let d=()=>{let e=t.current?.getBoundingClientRect();e&&(s({right:window.innerWidth-e.right,bottom:window.innerHeight-e.top+8}),a(!0))},f=(0,V.useCallback)(()=>a(!1),[]);return(0,V.useEffect)(()=>{if(!i)return;let e=e=>{let t=e.target;t instanceof Element&&(t.closest(`[data-background-panel]`)||t.closest(`[data-background-chip]`))||f()},t=e=>{e.key===`Escape`&&f()},n=()=>f();return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`resize`,n),window.addEventListener(`blur`,n),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`resize`,n),window.removeEventListener(`blur`,n)}},[i,f]),u===0?null:(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)(Qf,{$open:i,"aria-expanded":i,"data-background-chip":!0,onClick:()=>i?f():d(),ref:t,title:e(`background_tasks`),type:`button`,children:[(0,K.jsx)(vi,{size:11}),(0,K.jsx)($f,{children:u>9?`9+`:u})]}),i&&o&&(0,so.createPortal)((0,K.jsxs)(ep,{$bottom:o.bottom,$right:o.right,"aria-label":e(`background_tasks`),"data-background-panel":!0,role:`dialog`,children:[(0,K.jsxs)(tp,{children:[(0,K.jsxs)(np,{children:[(0,K.jsx)(vi,{size:12}),e(`background_tasks`)]}),(0,K.jsx)(rp,{"aria-label":e(`close`),onClick:f,title:e(`close`),type:`button`,children:(0,K.jsx)(xi,{size:10})})]}),(0,K.jsxs)(ip,{children:[c.length>0&&(0,K.jsxs)(ap,{children:[(0,K.jsxs)(op,{children:[e(`index_tasks`),(0,K.jsx)(sp,{children:c.length})]}),c.slice(0,Xf).map(e=>(0,K.jsx)(cp,{title:e,children:e},e)),c.length>Xf&&(0,K.jsxs)(lp,{children:[`+`,c.length-Xf]})]}),l.length>0&&(0,K.jsxs)(ap,{children:[(0,K.jsxs)(op,{children:[e(`encryption`),(0,K.jsx)(sp,{children:l.length})]}),l.slice(0,Xf).map(e=>(0,K.jsx)(cp,{title:e,children:e},e)),l.length>Xf&&(0,K.jsxs)(lp,{children:[`+`,l.length-Xf]})]})]})]}),document.body)]})}var Qf=j.button`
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
`,$f=j.span`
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
`,ep=j.div`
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
    ${co}
    ${Se}
`,tp=j.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-shrink: 0;
    padding: 10px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,np=j.span`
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
`,rp=j.button`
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
`,ip=j.div`
    display: flex;
    flex-direction: column;
    gap: 14px;
    overflow-y: auto;
    padding: 12px;
`,ap=j.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,op=j.div`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 0 2px 4px;
    font-size: 9.5px;
    font-weight: 600;
    color: var(--text-tertiary);
    letter-spacing: 0.08em;
    text-transform: uppercase;
`,sp=j.span`
    min-width: 15px;
    padding: 0 4px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    text-align: center;
`,cp=j.div`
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
`,lp=j.span`
    padding: 2px 4px;
    color: var(--text-tertiary);
    font-family: var(--font-mono);
    font-size: 9.5px;
`,up={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`,history:`history`},dp=`yafm://`,fp={overview:`home`,home:`home`,settings:`settings`,recycle:`recycle`,gallery:`gallery`,history:`history`};function pp(e){let t=e.toLowerCase();return t.startsWith(`yafm://`)&&!t.startsWith(`yafm://share/`)}function mp(e){return`${dp}${e===`home`?`overview`:e}`}function hp(e){return pp(e)?fp[e.slice(7).replace(/\/+$/,``).toLowerCase()]??null:null}function gp(e){let t=e.trim();if(t.length===0)return null;if(!pp(t))return t;let n=fp[t.slice(7).replace(/\/+$/,``).toLowerCase()];return n?mp(n):null}function _p({location:e,size:t=13}){switch(hp(e)){case`home`:return(0,K.jsx)($r,{size:t});case`settings`:return(0,K.jsx)(ui,{size:t});case`recycle`:return(0,K.jsx)(yi,{size:t});case`gallery`:return(0,K.jsx)(ei,{size:t});default:return y(e)?(0,K.jsx)(Ai,{size:t}):(0,K.jsx)(ei,{size:t})}}function vp(e){let t=e.replace(/[\\/]+$/,``),n=Math.max(t.lastIndexOf(`\\`),t.lastIndexOf(`/`));return n>=0?t.slice(n+1):t}function yp(){let e=D();return t=>{let n=hp(t);return n?e(up[n]):vp(t)}}var bp=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBwUBAQEBAQEAAAAAAAAAAAAAAAEAAgMEEAEBAQEBAAAAAAAAAAAAAAAAERIBAhEBAQEBAQAAAAAAAAAAAAAAABEBEgL/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwDxxAmHhQpIJITECETAAiMajJRgw0UFLBNBhZpRNDQikijSDCKzgxpBiFZzqjSDCKygxpBiVZRRrFCqygRrFEayyEaxQqsYEbQsLVZQI2hYDWcUaQsTWaRGgQEqFRNAAoEqFAgkgUkkSChc2QFCoAEYMLNCDDc4MLNKMPDZI3SQY05w0LNZw3PJ4bnlM1nk2WmTZLNZQctsjlM1lkctcjlDpllZbZHKFYZHLbKiVY5WW2VkqschlvAiNYZCOiFyl0wyEb5DLTWawhY6Ml75TVYd4WN8liarCBG0L3garKBGkCJus4DSFiawiMoCQDRBoqGAEhNBjLFLBhoaJndJDQ8NzyWaSG55PzybnlM7pIaNMmymKzybnlrzybJZ3WfPJueWnPIxMVnk0aQYhus4aNIomaTI5PBiFJFDxRKkijSKIVnFGkUKrOKNIojWWQy2gRGschltAiNY5LlvAharn75LHRCxNZrn7wuXRC98lrPTm7wsdHfJe+U3mufvAjbvkIm6wgRtC94m6ygNIEDVZwIeBAaaGh4fnGHGs4bLTJueUzus8n55ac8mymN1nzyfnk/OGhZ3Sc8mjSGgZ3WcNzh4MLFLBhkgEGIUAFVUhCWqpGRaFKh0SjUoZEo1IyLVUTIKqkICkggQyRZwI1CIse8LG3eBFWqwyXvl0QsLVc/fJO+XT3yTvlN5rn75LHR3hcpuueFjfvkvfKarDvCxvCwN5rXJ8tOeTZc3nrPnk3PLTnDQs0mTQ0NEzSwYaCmSwySCSKUZEqpUNVSUvelRpQrPQaMXLWhWWg0oY10tMdBoxRvpaYaWlDy30tMNLSi5b6GsNDpRct6qw0PPQXLejWGjaQjajWOjaSjREo0A4BRBCBDJFnAjQIqc1lC5bQIms1z98ly6IWKt5rn75Ll0d4XIrWa2gw0FlwpYIiQCSqgEAoUwmoUnel70qH0Gmfel71qGNNF0z0XRh5a6L30y0Xvow8ttF0y0XTUMbaDTHS0oeWug0y0FMPLbS0x0qoY20tMNLSgjfRtOfQ6EUb6HTDS0ouXRo3PTm0bnoQcunRuenNo2hBy6NG059G0II6NGrn0aiCN6NY6NpkRoiU1CgqAIIFhwCJ3gRoCaooKqYwIUtLWooelpKHemGG70tJ3pa1DGmid6TvSUwxp30XTOlrUajTvovekpe9Mah6FZ0KYYehSUKTD0KShTDGlLSVBQ9VZ1VGNKqzqqUaUayqqUa0ayqoUbaNphRoXLfno2nPRoZjp0bnpzaNpDl089G05tG56Zg5dXPRuenLz0fnpkcunRq5+ejaEZjoo1hz0bnWRG1FlTVkQ6LRBhKWkpa7ZijSlpO9LWoYbvS96Wl71rMMNS0tLTGoaloUtMMHvS1FMMGhQAtQQRSlUgTS6CSQJIIEkikCSFAgoKBIwRpUFD0azGoRpRrKjQo2puemFGgR0c9G56c/OmoHLo56Pz05tG56ZjPLp56Pz05uejc9MwcunRtObno+hBy6OehrDno2mYzCUKWlr0Qw1LQBqGCAATEAgSHQSJgAKiRUKSKoaJEgQ8SVJAh4okzR4oCQDxRIgHgREoGiiJQMgioUCCSSQggRo0qCPRrMyEaUedZUaFG3On056asxmN9H56c9NoCOjno2nPz0NA5aoE9DIIUjAQgUCGJIAhkUWKGSRIoeIAkA8USIEaBEiRQ8CIkih4okzgRpAiNJAjSBEqzih4ojWcCNIEBZxQ8CAkA8BEoHgQEqGKBAhAEUCCNRpUEejSJCNaNZCFHckndySQlAkkkkkAQpAEKSBCkgQpAAMkioUiAGSBUYESwIdJEgQ6BZRRpAiLOBGkCAs4EaBAWcUaQIDWcCNIERZo8CAkiPABKjRQIooQgQgi+ikndwSQJCCRSSBIUCQggqFSgoFUIKCqpCgqSESpIUkkkkggSCSEAUBgSCBDIGlhY0AEkCNEDWUCNIERpIEPFBSzgRpFAWcCNIESpIoeKAs0eBEXYgoV3chRaFShwpaFKhlSVVKHqpKFSh6FLVUoaqkqqUPVSKoQ9Gs6NSh6qSqpRpVWdGpQ4s6qBGiJRoUMi0aAKBJGQIJJCCEQgCgFBFihkiSKHAEkCNEkzgRpFAWcUPFERoVFegDQQdSGhQRSqoJIaFBJDUCSVVBJDVQSA1UEENGlFIUkgNQCEI0qSNRpRCMNBBDRKI0CkABkkEKBBCkkgFIHEAgikkCkkU//2Q==`,xp=`/assets/bloom-BpfZWiaG.mp4`,Sp=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBQcBAQEBAQEAAAAAAAAAAAAAAAABAgMEEAEBAQEBAQAAAAAAAAAAAAAAEQESAkERAQEBAQAAAAAAAAAAAAAAAAARAUH/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwD4lUhdHABSWIkk1ESQtZiJCmsxAEYMaiAoaGjUQhoaGjUQkGHg8tRGcGNOR5WIzijXkeViVjBjXkeVhWMGNeVCFYxRryuVisYo15DcIrFRrCxFJAjSFgpEeFiRQA0SRSoQZjSSSaqAUy0GCkipAkVkhTjGEkLUQBEY1EBQ0GNRCw0NDRrMZJDQ+YbPLUQkND55Ny1mMs+TctOT8tRGXI8teTcrEY8m5a8jyqMeR5bcjyQY8rltyPKjDlct+VysGHIcujkOQc/Icujku+RXPyEdHIckVzwsdELyiueBG+4XfJGmMCNYG4kXGUA8CMxrCAeBGdxoqFMxQAQZaBDFEVmIwY5xzCDmGhsxqISGzDQ2Y3mMlhobk/K5iEhs8tOT55bzEZZ5Pnlrnk3Kxlnyblpnk3Koz5Ny0hooz5HMaQYqE5XLSCozgw6EJFDpSEih0BIuTqCs+Q5ahFVlyHLaBAYcl5dELuCufkm+XTyXfKDm5LuOnfJN8jTm5LHRyTfKNMIEbb5LuMxWMBruBGdxqskcIzuNYRGgMbjSg5h4bPKRyJD55Pnk+eWoyzzybPLXPJs8tZiM88nzy0zybPK5iEzybPLTPJs8qhM8m5PBioXkYYWgoiiIkCqgotVUMiVVQ6J0qBxrOqg0qZ0aB0WqimBUQUCCgLCxoERWW4TlvAgrn3yTfLphd8iuXcLy6d8l3yzxXNvkkdO4TlNaxz8ljeF3yyrCBG24WM61jXk3LXkc8o5M88n5aZ5NGkJnk2eWmeTRQmYbMNBVCwRSokFDdUMiUvSjSlrPou+lRrQ6ZdF6UbdB0x6DoG/QdMOl0o26XTDoegjboenP0PQRv0PTn6HoI6Oh6c/RugdFGufo3QN6NYZ6P0K1FlRrKtEWjRVAhgQJCb5bQEVhvkvLeByiubfJN8unkm+UXHPvkm46eS8o1jaGhoaI5kh4hVAFBVBAtLWoh6FZ7pd9LBpvom+ib6JvpRr0TfTPfROlRrvovTLfRd9BG3RemNDpVjXpdMaFCNug6ZdBQjbpdMaqLG3S6Y1UI36XTCjTdI6Oh6c/Q9FHR0bPTn6HPQR056P05c9Gz0EdWejZ6c2ejdIOrNGufPRs9IropmGejVBqiUzKiEQopYEOCDLfJeW8LEaFAFajmYN0tJvpqDSk30TfRN9LBp0TpnvovSxGm+idM90taGm+ib6Z0tFadFrOhQh99FpKqENQpKqLD0KRVCGoUtVCGqpFRYeqkqCNKqRUI0qrOjUI16GsaNKRt0bPTCjmhHRno2enPTUI6c9Hz05c9Gz0hHXno+enJno+ekHX0bPTlz0fPSDppq5s9Hz0it6LGm6QaIlGsqy30XpnQ6d4wfou6z6LurA++ib6JS7qhqXdLS1SGpaBRYNLUAQaWoBYgSCAkkAQgKgEEEkkEgQCgQCgSVYKoJCGo0iKRpRrOjSkbUc1jRqUjo6HPTCmpUjoz0fPTmz0bPSEdWej56cuejZ6Qjrz0bPTlz0bPSDqz0frHLno3SDKl3S7pXpSGpaBVINBAqwAEAiAUBQMoBQh4oikgQ8UBnFGkCAQGkLEQoHigpIB0BEYGQqMEAEMBFSSZEkkVJIBVBIGo0glGlHNZUag3o1jRzSkdGejZ6c9NUHTno3Tm6NRIZJPUAhBQAMghUeKCwiPFBISKNIECEih4ogSBGkUUZxQ8UBnFGkCAzijSBEGcCNYEBlAjWBEGcCNIEQZwI0gIEA8CMhEeBEUqFMgJJFSSQSSSrBGlQQ9GkFKRpRrOqg7YMMnsIWKHQQkGGQQsUMoEKJgCAhSgBDIQsUMgLFDIQkUMhSRQ4QQkCNIEQZwI1gQGUUaQIgzgRpAjIygRrAiDKKNIEZGcBpAiKzUOEQJAaQIypEYIighSKApIJJIPURge0gJIEklEgVAUACGRaqqGRaqBgCoQUCAUCAUCQSSQSSAAhkhCwIcEISBDxIsZwsawIiM4EaQIis4EaQIyM4WNYEQZwI1gRlWcBpAiKQI0iiDOI8UFegiqvYCi0KIZUtCqHoUlCiHqZ1UQ9VZ1URpVWdGgeqkoUGlVZ1UGlGs6qDSolVBoqSqoNESqoHRaqimRaKApJAEKRSxQUgSKHSDOBGkCMqzijSBEGcCNIoKzgRpFEGcCNIog0oVaHx60GhSoBoUErKqoAA0KgEGqglBqoJEGqggFVAA0aUQGqgIDVQTIZUEBqOFNgoiAsqKAUBQCioQFFSSQQCCKkkgEUFIpYoKAIEMCD//2Q==`,Cp=`/assets/drift-BRBSQL2_.mp4`,wp=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFoAAAMBAQEAAAAAAAAAAAAAAAEAAgMEBwEBAQEBAQAAAAAAAAAAAAAAAAECAwQQAQEBAQEAAAAAAAAAAAAAAAARARICEQEBAQEAAAAAAAAAAAAAAAAAEQES/8AAEQgA2AGAAwEiAAIRAAMRAP/aAAwDAQACEQMRAD8A8aAl5HpJJVCSRkklQkjFQCIiAVQxQCMGIJGKgwRMMXDFqoFcCFElcMKIK4YogrhgICNIYKzgNIEVUFUKCSJFAiRQIgikkikQKKJARoklBmSWXMkiqAJEQCJVCVQwAGKgwImDFQYURFRcGBEQYuDEqxnBjWGFOWcPLWGFWM4Y0hi0jOBGsMSkZcmNoEWkZQI1hi05YwxrA5KRlAjWBFpGUCNIECMy0gQqsyqGCpIlFAkigJKKSSKgiKOaREYIkYqDAiYMVmKhSIioqKgREVFxWeUqxnFZi4qJSIgxcHMKsRBi4MKvKIMXDCrEQxYxKsRDFwwpEQxcMCIgRpDFpyyh5awIU5ZQI1gRacsoEbQItTlhuBG24EKkYwI2iItIyhjSJi0jOA0gQqxANIkEgoEUCJBIqgxliJioqKgREGNIMFiIrlcVmJSIzFRcVEa5ZxUXBiVYmDFCLEwqIsASQhJIEkikkiEQIowwKNAww0RQgRRBEMWARnAjSFanLKJjWBFqcsYEbRMWnLGBG0TCpGMCNYEEjKBGkCKM4DSBBRiovkYxUiMxUXmKhV5RFRcGIsTBi4KLEwYJFhJIEkFgJTQqxFGooUiVdNZ01YlaUKzppErSmsqasK1o1lTSFa01nTUi1rRrKjSLWtLOjUjVWKKNRVEKIpCDRRYjcCNElIzgRpAi1OWUTG0CFTlhExvExacsYEbRO4tSNIMXBjCxMGKgwaiRgwgAgRBAKFVBCp3QqxKtNRU1qMbq6FRU1YzWlCs+grUStKFZ00iVdNZ0KsStKazppCtKNZU0hW1HpjRpFrWjWNNSLW9VWHQ9JFreqrDpVZjea2o1jVVI1mtc1TLpVZjeasUUUaqgIoBAigSrEQI0gQpGXIRrAi1IoSQICFWIQChViCmhU7rUZ3VVNTQrWYxujuhUboVrMZqqmpoVYzRoVNTutRldCpBYiqFTSRBpqSQVTUEgumoIq6NZiIujWdGkWtKqsqakVtRrHNVUjWa26VWFVWY1mt6qsKrpncazW+aqsM1WazG81tmqrHNVWY3mtSijWY1mrIGs60SJRYmgAV1jnVVNTQ3WoxR3U7oVNazGd0aFTU1rMY3VVNCg1ENTukFjJApaINSICQgIKkICAEBASEkgSBASBASBQUakoLGoEVdVWVGo01qqxo5rMVtV5rDNVWdxqt80axzVVncbzW+aqsM1VZjea3qqwqs9M7jVbUWVVWY3mooVNCu8cRoUAajJAKGtIUiCpAJKpAASqRIKhCJBRUiQWAkSCiETDFQwSIhUARJVACJKiJEkSEAiCEJJCCaBQVRqSiqqqgorWjWY1mK1qqxqs1I1W1VWNGsxvNb5qqwzVZrMaqgEHaJCBKkSRBSARhVIkqCBABRCJKgUiSoiRJUQiIYqESIhiwUiIVhBIiBGkCIkRCuAEQVGBEFUCCRMKgQiSoiQCIIsJJQEQKKoagQXRqBZaaVVZDUV0kQdHWEkqQCJCASQiSoFIBJEJJEAiQAiAhJIARIAAkSBCJFiQiwgkTAiyJEQIuEIzCNIYiRmDSJgRJijAiQVChAJIkJJRSICgRAUV2AS29BJAQkKCoopIggFKpRACIJCmhRIUgJSRFECAkCFEgQEgRRAigBEAJIoJhgkIkIshEQI0AIiBFwxEiIDSGBGZi4YEQVwEIkqhiEdFCppdHSjQCmiUTU0FSqCppEqqaimiVVNTQqpV01FCiVdNRTQq6amhQrShU0iVdNRRFqqKKahV0UUi1ZSNQokKRaIgUUSBRRJIEkooQSSgQwSlEwxRCJhURYkxRCJpoF0ZIEqyaFICGhSVQCSIQJEJpBQaaBEEkBBICgRAgJARaNGpEXBopUijSAookBRRopFFwSSNEQFFwiA4ypIkAMEigRKKBEg/9k=`,Tp=`/assets/ember-CtSz0YxR.mp4`,Ep=[{name:`blue`,accent:`#3b82f6`,secondary:`#6366f1`},{name:`indigo`,accent:`#6366f1`,secondary:`#8b5cf6`},{name:`violet`,accent:`#8b5cf6`,secondary:`#d946ef`},{name:`teal`,accent:`#14b8a6`,secondary:`#0ea5e9`},{name:`green`,accent:`#22c55e`,secondary:`#14b8a6`},{name:`amber`,accent:`#f59e0b`,secondary:`#f97316`},{name:`rose`,accent:`#f43f5e`,secondary:`#ec4899`},{name:`slate`,accent:`#64748b`,secondary:`#94a3b8`}],Dp=[{id:`aurora`,name:`aurora`},{id:`dunes`,name:`dunes`},{id:`tide`,name:`tide`}],Op=[{id:`builtin:video:drift`,name:`drift`,url:Cp,poster:Sp},{id:`builtin:video:ember`,name:`ember`,url:Tp,poster:wp},{id:`builtin:video:bloom`,name:`bloom`,url:xp,poster:bp}],kp=Dp.map(e=>({...e,variants:Ep.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:Fp(Ip(e.id,t,!1)),lightUrl:Fp(Ip(e.id,t,!0))}))})),Ap=[{id:`ridgeline`,name:`ridgeline`},{id:`skyline`,name:`skyline`},{id:`orbit`,name:`orbit`}].flatMap(e=>Ep.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:Fp(Lp(e.id,t,!1)),lightUrl:Fp(Lp(e.id,t,!0))}))),jp=new Map([...kp.flatMap(e=>e.variants),...Ap].map(e=>[e.id,e])),Mp=new Map(Op.map(e=>[e.id,e]));function Np(e,t=`dark`){if(Mp.has(e))return Mp.get(e).url;let n=jp.get(e)??jp.get(`builtin:${e.split(`:`)[1]??``}:indigo`);return n?t===`light`?n.lightUrl:n.url:null}function Pp(e){return Mp.has(e)}function Fp(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}function Ip(e,t,n){return e===`dunes`?Up(t,n):e===`tide`?Wp(t,n):Hp(t,n)}function Lp(e,t,n){return e===`skyline`?zp(t,n):e===`orbit`?Bp(t,n):Rp(t,n)}function Rp({accent:e,secondary:t},n){let r=$(t,n?`#e8eefc`:`#05070f`,n?.9:.86),i=$(e,n?`#f6f8ff`:`#0b1020`,n?.84:.72),a=$(t,n?`#dbe3f0`:`#0a0f1d`,n?.55:.66),o=$(e,n?`#c3cfdf`:`#060a14`,n?.6:.74),s=n?`#e9eefb`:`#05070d`,c=$(e,n?`#a9b8cc`:`#03050a`,n?.62:.9);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function zp({accent:e,secondary:t},n){let r=$(t,n?`#e9eefc`:`#07040d`,n?.9:.84),i=$(e,n?`#f4f6ff`:`#100716`,n?.82:.7),a=$(e,n?`#b7c4d6`:`#08050e`,n?.7:.82),o=$(t,n?`#c9d3e2`:`#0b0613`,n?.66:.78),s=[[60,560,110],[190,470,90],[300,620,130],[450,390,100],[570,510,120],[710,330,110],[840,580,150],[1010,450,90],[1120,360,120],[1260,540,110],[1390,420,100],[1510,590,150],[1680,460,120],[1820,520,100]].map(([t,n,r],i)=>`<rect x="${t}" y="${n}" width="${r}" height="${1080-n}" fill="${i%2?a:o}" opacity="0.92"/>`+Array.from({length:5},(a,o)=>`<rect x="${t+14}" y="${n+24+o*34}" width="${Math.max(8,r-28)}" height="9" fill="${e}" opacity="${.16+i%3*.05}"/>`).join(``)).join(``);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function Bp({accent:e,secondary:t},n){let r=$(e,n?`#eef3ff`:`#03050d`,n?.88:.9),i=$(t,n?`#f8faff`:`#05030c`,n?.9:.94),a=$(t,e,.35),o=Array.from({length:90},(e,t)=>`<circle cx="${(t*197+83)%1920}" cy="${(t*311+149)%1080}" r="${t%9==0?2.4:1.2}" fill="${n?`#64748b`:`#ffffff`}" opacity="${.18+t%5*.08}"/>`).join(``);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function Vp(e){let t=e.replace(`#`,``),n=t.length===3?t.split(``).map(e=>e+e).join(``):t;return[Number.parseInt(n.slice(0,2),16),Number.parseInt(n.slice(2,4),16),Number.parseInt(n.slice(4,6),16)]}function $(e,t,n){let[r,i,a]=Vp(e),[o,s,c]=Vp(t),l=(e,t)=>Math.round(e+(t-e)*n);return`#${[l(r,o),l(i,s),l(a,c)].map(e=>e.toString(16).padStart(2,`0`)).join(``)}`}function Hp({accent:e,secondary:t},n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}function Up({accent:e,secondary:t},n){let r=$(t,n?`#fff4e2`:`#120a05`,n?.9:.84),i=$(t,n?`#fff8ee`:`#1c0f07`,n?.82:.7),a=$(e,t,.25),o=$(e,n?`#e2cdae`:`#160b04`,n?.5:.55),s=$(e,n?`#ecdcc2`:`#1a0d05`,n?.6:.7),c=$(e,n?`#d9c1a2`:`#0b0603`,n?.7:.82);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}function Wp({accent:e,secondary:t},n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}var Gp=/\.(mp4|webm|mov|m4v|ogv|mkv|avi|wmv)$/i;function Kp(e){return Gp.test(e)}function qp({settings:e,theme:t}){let n=e?.backgroundSource??null,r=n?.startsWith(`url:`)?n.slice(4):c(n)?n:null,i=n?.startsWith(`file:`)?n.slice(5):null,a=ze(i),o=n?.startsWith(`builtin:`)?Np(n,t):r??a,s=r===null?i===null?n!==null&&Pp(n):Kp(i):Kp(r.split(/[?#]/)[0]);if(!n||!o)return null;let l=`blur(${e?.backgroundBlur??P().backgroundBlur}px) saturate(${e?.backgroundSaturation??P().backgroundSaturation}%) brightness(${e?.backgroundBrightness??P().backgroundBrightness}%)`;return(0,K.jsxs)(Jp,{"aria-hidden":!0,children:[s?(0,K.jsx)(Xp,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:o,style:{filter:l}}):(0,K.jsx)(Yp,{src:o,style:{filter:l}}),(0,K.jsx)(Zp,{})]})}var Jp=j.div`
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
`,Yp=j.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,Xp=j.video`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,Zp=j.div`
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(var(--bg-rgb), 0.28), rgba(var(--bg-rgb), 0.5)),
    radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.08), transparent 60%);

    /* The light artwork is drawn pale already, so it only keeps a faint accent glow. */
    html[data-theme="light"] & {
        background: radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.06), transparent 60%);
    }
`;function Qp({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=D(),s=(0,V.useRef)(null),[c,l]=(0,V.useState)(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return(0,V.useEffect)(()=>{s.current?.focus();let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200),r=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),i()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,r,!0),()=>{window.clearInterval(t),window.removeEventListener(`keydown`,r,!0)}},[n,i]),(0,so.createPortal)((0,K.jsx)(nm,{onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,K.jsxs)(rm,{role:`alertdialog`,"aria-modal":`true`,children:[(0,K.jsx)(im,{children:o(`protected_folder`)}),(0,K.jsx)(am,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),(0,K.jsx)(om,{children:t.map(e=>(0,K.jsxs)(sm,{children:[(0,K.jsx)(cm,{children:e.path}),(0,K.jsx)(lm,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),(0,K.jsx)(um,{children:$p(o,u,r??!1)}),(0,K.jsx)(dm,{children:em(o,u)}),(0,K.jsx)(fm,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),(0,K.jsxs)(pm,{children:[(0,K.jsx)(mm,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),(0,K.jsx)(hm,{disabled:c>0,onClick:a,type:`button`,children:c>0?tm(o,u,c):tm(o,u,0)})]})]})}),document.body)}function $p(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function em(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function tm(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var nm=j.div`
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
`,rm=j.div`
    width: min(560px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${Ve}
`,im=j.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,am=j.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,om=j.div`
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
`,sm=j.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,cm=j.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,lm=j.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,um=j.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,dm=j.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,fm=j.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,pm=j.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,mm=j.button`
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
`,hm=j.button`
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
`;function gm({title:e,initial:t,confirmLabel:n,colors:r,initialColor:i,onCancel:a,onConfirm:o}){let s=D(),[c,l]=(0,V.useState)(t),[u,d]=(0,V.useState)(i??r?.[0]?.value),f=(0,V.useRef)(null);(0,V.useEffect)(()=>{f.current?.focus(),f.current?.select()},[]),(0,V.useEffect)(()=>{let e=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),a())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[a]);let p=()=>{let e=c.trim();e.length>0&&o(e,u)};return(0,so.createPortal)((0,K.jsx)(_m,{onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,K.jsxs)(vm,{"aria-modal":`true`,role:`dialog`,children:[(0,K.jsx)(ym,{children:e}),(0,K.jsx)(bm,{"aria-label":e,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),p())},ref:f,value:c}),r&&r.length>0&&(0,K.jsx)(xm,{children:r.map(e=>(0,K.jsx)(Sm,{"aria-label":e.label,"aria-pressed":e.value===u,$active:e.value===u,$color:e.value,onClick:()=>d(e.value),title:e.label,type:`button`},e.value))}),(0,K.jsxs)(Cm,{children:[(0,K.jsx)(wm,{onClick:a,type:`button`,children:s(`cancel`)}),(0,K.jsx)(Tm,{disabled:c.trim().length===0,onClick:p,type:`button`,children:n})]})]})}),document.body)}var _m=j.div`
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
`,vm=j.div`
    width: min(440px, 100%);
    padding: 20px 22px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-elevated);
    box-shadow: var(--shadow-dialog);
    ${Ve}
`,ym=j.h3`
    margin-bottom: 14px;
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
`,bm=j.input`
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
`,xm=j.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
`,Sm=j.button`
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
`,Cm=j.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 18px;
`,wm=j.button`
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
`,Tm=j(wm)`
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
`;function Em(){let e=D(),[t,n]=(0,V.useState)(null),r=(0,V.useRef)(null),i=(0,V.useRef)(null);(0,V.useEffect)(()=>(Ke(e=>new Promise(t=>{r.current=t,n(e)})),()=>Ke(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return(0,V.useEffect)(()=>{if(t===null)return;i.current?.focus();let e=e=>{(e.key===`Escape`||e.key===`Enter`)&&(e.preventDefault(),e.stopPropagation(),a())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[t]),t===null?null:(0,so.createPortal)((0,K.jsx)(Dm,{onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,K.jsxs)(Om,{role:`alertdialog`,"aria-modal":`true`,children:[(0,K.jsx)(km,{children:e(`notice`)}),(0,K.jsx)(Am,{children:t}),(0,K.jsx)(jm,{children:(0,K.jsx)(Mm,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var Dm=j.div`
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
`,Om=j.div`
    width: min(440px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${Ve}
`,km=j.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,Am=j.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`,jm=j.div`
    display: flex;
    justify-content: flex-end;
`,Mm=j.button`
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
`;function Nm({value:e,onPick:t,onClose:n,allowDefault:r=!0}){let i=D(),a=(0,V.useRef)(null),o=(0,V.useRef)(null),[s,c]=(0,V.useState)(null);return(0,V.useLayoutEffect)(()=>{let e=a.current?.parentElement;if(!e)return;let t=e.getBoundingClientRect();c({top:t.bottom+6,left:t.left})},[]),(0,V.useLayoutEffect)(()=>{if(!s||!o.current)return;let e=o.current.getBoundingClientRect(),t=e.bottom>window.innerHeight-8?Math.max(8,s.top-e.height-12):s.top,n=e.right>window.innerWidth-8?Math.max(8,window.innerWidth-e.width-8):s.left;(t!==s.top||n!==s.left)&&c({top:t,left:n})},[s]),(0,V.useEffect)(()=>{if(!n)return;let e=e=>{e.target?.closest(`[data-icon-menu]`)||n()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,n),window.addEventListener(`resize`,n),document.addEventListener(`scroll`,n,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,n),window.removeEventListener(`resize`,n),document.removeEventListener(`scroll`,n,!0)}},[n]),(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(`span`,{ref:a,style:{display:`none`}}),s&&(0,so.createPortal)((0,K.jsxs)(Pm,{"data-icon-menu":`true`,onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),ref:o,style:{position:`fixed`,top:s.top,left:s.left},children:[Object.keys(Ks).map(n=>(0,K.jsx)(Fm,{$active:e===n,onClick:()=>t(n),title:n,type:`button`,children:Ks[n](16)},n)),(0,K.jsx)(Fm,{onClick:async()=>{let e=await Ya([`.png`,`.ico`,`.svg`,`.jpg`,`.jpeg`,`.webp`]);e&&t(`file:${e}`)},title:i(`choose_an_image`),type:`button`,children:(0,K.jsx)(oi,{size:13})}),r&&(0,K.jsx)(Fm,{$active:!e,onClick:()=>t(null),title:i(`default`),type:`button`,children:(0,K.jsx)(xi,{size:12})})]}),document.body)]})}var Pm=j.div`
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
    ${z}
    transform-origin: top left;
`,Fm=j.button`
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
`,Im=[{bit:256,group:`owner`,action:`read`},{bit:128,group:`owner`,action:`write`},{bit:64,group:`owner`,action:`execute`},{bit:32,group:`group`,action:`read`},{bit:16,group:`group`,action:`write`},{bit:8,group:`group`,action:`execute`},{bit:4,group:`other`,action:`read`},{bit:2,group:`other`,action:`write`},{bit:1,group:`other`,action:`execute`}];function Lm({request:e}){let t=D(),n=(0,V.useRef)(null),r=e.items.length===1,i=e.canUseSystemSheet,[a,o]=(0,V.useState)(`general`),[s,c]=(0,V.useState)(e.items[0]),[l,u]=(0,V.useState)(s.name),[d,f]=(0,V.useState)(Jm(s,`ReadOnly`)),[p,m]=(0,V.useState)(Jm(s,`Hidden`)),[g,_]=(0,V.useState)(Jm(s,`Archive`)),[y,b]=(0,V.useState)(s.unixModeValue??0),[x,S]=(0,V.useState)(!1),[C,w]=(0,V.useState)(null),[T,E]=(0,V.useState)(null),[O,k]=(0,V.useState)(!1),ee=(0,V.useRef)(!1),[A,te]=(0,V.useState)(null),[j,ne]=(0,V.useState)(0),[re,M]=(0,V.useState)(``),[ie,N]=(0,V.useState)([]),[ae,oe]=(0,V.useState)({}),[se,ce]=(0,V.useState)(!1),[le,ue]=(0,V.useState)(!1),[de,fe]=(0,V.useState)(!1),pe=(0,V.useRef)(!1),P=r&&!s.error,me=r&&!s.directory&&!s.error,he=P&&l.trim()!==s.name,F=P&&i&&(d!==Jm(s,`ReadOnly`)||p!==Jm(s,`Hidden`)||!s.directory&&g!==Jm(s,`Archive`)),ge=P&&!i&&y!==(s.unixModeValue??0),_e=P&&!i&&(ge||se&&s.directory),I=A!==null&&!Um(ie,A.tags),ve=A!==null&&j!==A.rating,ye=A!==null&&re!==(A.comment??``),be=A!==null&&!Wm(ae,A.colors),xe=I||ve||ye||be,Se=he||F||_e||xe,Ce=e=>{c(e),u(e.name),f(Jm(e,`ReadOnly`)),m(Jm(e,`Hidden`)),_(Jm(e,`Archive`)),b(e.unixModeValue??0)},we=async()=>{if(!Se||x)return!0;S(!0),w(null);try{let e=s.path;if(he){let n=await ft(e,l.trim());if(!n.ok)return w(n.error??t(`could_not_rename_the_entry`)),!1;e=n.path??e}if(F||_e){let n=await B({path:e,readOnly:i?d:void 0,hidden:i?p:void 0,archive:i&&!s.directory?g:void 0,unixMode:i?void 0:y,recursive:!i&&s.directory?se:void 0});if(!n.ok)return w(n.error??t(`could_not_change_the_properties`)),!1;n.info&&(Ce(n.info),e=n.info.path)}if(xe){if(!await st({path:e,tags:I?ie:void 0,rating:ve?j:void 0,comment:ye?re:void 0,colors:be?ae:void 0}))return w(t(`could_not_change_the_properties`)),!1;te({tags:[...ie],rating:j,comment:re.length>0?re:null,editable:!0,allTags:(A?.allTags??[]).map(e=>({...e,color:ae[e.name]??e.color})),colors:{...ae}})}if(he&&!F&&!ge){let t=await at(e);t&&Ce(t)}return!0}finally{S(!1)}},L=()=>$e(),Ee=async()=>{await we()&&L()};(0,V.useEffect)(()=>{a===`hashes`&&!ee.current&&me&&(ee.current=!0,k(!0),it(s.path).then(e=>E(e),()=>E({items:[]})).finally(()=>k(!1)))},[a,me,s.path]),(0,V.useEffect)(()=>{a===`details`&&!pe.current&&r&&(pe.current=!0,yt(s.path).then(e=>{e&&(te(e),ne(e.rating),M(e.comment??``),N(e.tags),oe(e.colors))},()=>void 0))},[a,r,s.path]);let De=async()=>{let e=await at(s.path);e&&Ce(e)},Oe=async e=>{if(fe(!1),!P)return;let n=s.path.replace(/[\\/][^\\/]+$/,``),r=v(s.path),i=e===null?null:e.startsWith(`file:`)?e:`icon:${e}`;await Be(n,r,i)?(c(e=>({...e,iconSource:i})),Te()):w(t(`could_not_change_the_properties`))};return(0,V.useEffect)(()=>{n.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),$e()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[]),(0,so.createPortal)((0,K.jsx)(Xm,{onPointerDown:e=>{e.target===e.currentTarget&&L()},children:(0,K.jsxs)(Zm,{role:`dialog`,"aria-modal":`true`,"aria-label":t(`properties`),children:[(0,K.jsx)(Qm,{children:r?(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(eh,{disabled:!P,onClick:()=>fe(e=>!e),title:P?t(`change_icon`):void 0,type:`button`,children:(0,K.jsx)(qm,{info:s})}),de&&(0,K.jsx)(Nm,{allowDefault:!0,onClose:()=>fe(!1),onPick:e=>void Oe(e),value:s.iconSource?.startsWith(`icon:`)?s.iconSource.slice(5):void 0}),(0,K.jsxs)(th,{children:[(0,K.jsx)(rh,{"aria-label":t(`name`),disabled:!P,onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Enter`&&Ee()},spellCheck:!1,value:l}),(0,K.jsx)(ih,{children:Da(s.name,s.directory,s.linkTarget,t)})]})]}):(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(eh,{children:(0,K.jsx)(ei,{size:30})}),(0,K.jsxs)(th,{children:[(0,K.jsx)(nh,{children:t(`count_items`,{count:e.items.length})}),(0,K.jsx)(ih,{children:t(`selection`)})]})]})}),(0,K.jsx)(ah,{}),r&&(0,K.jsxs)(oh,{role:`tablist`,children:[(0,K.jsx)(sh,{$active:a===`general`,onClick:()=>o(`general`),role:`tab`,type:`button`,children:t(`general`)}),(0,K.jsx)(sh,{$active:a===`details`,onClick:()=>o(`details`),role:`tab`,type:`button`,children:t(`details`)}),me&&(0,K.jsx)(sh,{$active:a===`hashes`,onClick:()=>o(`hashes`),role:`tab`,type:`button`,children:t(`hashes`)}),!i&&(0,K.jsx)(sh,{$active:a===`permissions`,onClick:()=>o(`permissions`),role:`tab`,type:`button`,children:t(`permissions`)})]}),(0,K.jsxs)(ch,{children:[r?s.error?(0,K.jsx)(tg,{children:s.error}):a===`general`?(0,K.jsx)(Rm,{info:s,readOnly:d,hidden:p,archive:g,windows:i,editable:P,onRefresh:()=>void De(),onReadOnly:f,onHidden:m,onArchive:_}):a===`details`?(0,K.jsx)(zm,{info:s,editable:P&&A!==null,allTags:A?.allTags??[],tags:ie,colors:ae,rating:j,comment:re,onTags:N,onColors:oe,onRating:ne,onComment:M}):a===`hashes`?(0,K.jsx)(Bm,{hashes:T,hashing:O}):(0,K.jsx)(Vm,{info:s,mode:y,recursive:se,advanced:le,onAdvanced:ue,onRecursive:ce,onChange:b}):(0,K.jsx)(Zh,{children:e.items.map(e=>(0,K.jsxs)(Qh,{children:[(0,K.jsx)($h,{title:e.path,children:e.name}),(0,K.jsx)(eg,{children:e.error?e.error:e.directory?t(`folder`):h(e.size)})]},e.path))}),C&&(0,K.jsx)(tg,{children:C})]}),(0,K.jsx)(ah,{}),(0,K.jsxs)(ng,{children:[i&&(0,K.jsx)(ig,{onClick:()=>void lt(e.items.map(e=>e.path)),type:`button`,children:t(`windows_properties`)}),(0,K.jsx)(rg,{}),(0,K.jsx)(ag,{disabled:x,onClick:()=>void Ee(),ref:n,type:`button`,children:t(`ok`)}),(0,K.jsx)(ag,{disabled:x,onClick:L,type:`button`,children:t(`cancel`)}),(0,K.jsx)(ag,{disabled:x||!Se,onClick:()=>void we(),type:`button`,children:t(`apply`)})]})]})}),document.body)}function Rm({info:e,readOnly:n,hidden:r,archive:i,windows:a,editable:o,onRefresh:s,onReadOnly:c,onHidden:l,onArchive:u}){let d=D(),f=e.path.slice(0,Math.max(0,e.path.length-e.name.length-1)),p=Math.max(0,e.volumeTotal-e.volumeFree),m=e.volumeTotal>0?p/e.volumeTotal:0;return(0,K.jsxs)(uh,{children:[(0,K.jsxs)(dh,{children:[(0,K.jsx)(fh,{children:d(`general`)}),(0,K.jsx)(ph,{onClick:s,title:d(`refresh`),type:`button`,children:(0,K.jsx)(ai,{size:12})})]}),(0,K.jsxs)(lh,{children:[(0,K.jsx)(Gm,{label:d(`type`),value:Da(e.name,e.directory,e.linkTarget,d)}),(0,K.jsx)(Gm,{label:d(`location`),value:f,wrap:!0}),(0,K.jsx)(Gm,{label:d(`size`),value:e.size>0?d(`bytes_in_parentheses`,{size:h(e.size),bytes:e.size.toLocaleString()}):`—`}),e.directory&&(0,K.jsx)(Gm,{label:d(`items`),value:d(`count_files_and_folders`,{files:e.fileCount,folders:e.folderCount})}),!e.directory&&e.sizeOnDisk>0&&(0,K.jsx)(Gm,{label:d(`size_on_disk`),value:h(e.sizeOnDisk)}),e.fileSystem&&(0,K.jsx)(Gm,{label:d(`filesystem`),value:e.fileSystem}),e.mountPoint&&(0,K.jsx)(Gm,{label:d(`mount_point`),value:e.mountPoint,wrap:!0}),e.mountSource&&(0,K.jsx)(Gm,{label:d(`mount_source`),value:e.mountSource,wrap:!0}),a?(0,K.jsx)(Gm,{label:d(`attributes`),value:(0,K.jsxs)(Bh,{children:[(0,K.jsx)(Km,{checked:n,disabled:!o,label:d(`read_only`),onChange:c}),(0,K.jsx)(Km,{checked:r,disabled:!o,label:d(`hidden`),onChange:l}),!e.directory&&(0,K.jsx)(Km,{checked:i,disabled:!o,label:d(`archive`),onChange:u})]})}):(0,K.jsx)(Gm,{label:d(`attributes`),value:e.attributes.map(e=>Ym(d,e)).join(`, `)||`—`}),(0,K.jsx)(Gm,{label:d(`created`),value:(0,K.jsx)(Hm,{value:e.created})}),(0,K.jsx)(Gm,{label:d(`modified`),value:(0,K.jsx)(Hm,{value:e.modified})}),(0,K.jsx)(Gm,{label:d(`accessed`),value:(0,K.jsx)(Hm,{value:e.accessed})})]}),e.volumeTotal>0&&(0,K.jsxs)(hh,{children:[(0,K.jsxs)(gh,{children:[(0,K.jsx)(`span`,{children:d(`free_space`)}),(0,K.jsxs)(`span`,{children:[h(e.volumeFree),` / `,h(e.volumeTotal)]})]}),(0,K.jsx)(_h,{children:(0,K.jsx)(vh,{$tone:t(m),$width:Math.round(m*100)})}),(0,K.jsxs)(yh,{children:[Math.round((1-m)*100),`%`]})]})]})}function zm({info:e,editable:t,allTags:n,tags:r,colors:i,rating:a,comment:o,onTags:s,onColors:c,onRating:l,onComment:u}){let d=D(),[f,p]=(0,V.useState)(``),[m,h]=(0,V.useState)(`#2dd4bf`),g=e=>i[e]??n.find(t=>t.name===e)?.color??`#64748b`,_=[...new Set([...n.map(e=>e.name),...r])].sort((e,t)=>e.localeCompare(t)),v=e=>s(r.includes(e)?r.filter(t=>t!==e):[...r,e]),y=(e,t)=>c({...i,[e]:t}),b=()=>{let e=f.trim();e.length!==0&&(r.includes(e)||s([...r,e]),c({...i,[e]:m}),p(``))};return(0,K.jsxs)(uh,{children:[(0,K.jsx)(dh,{children:(0,K.jsx)(fh,{children:d(`details`)})}),(0,K.jsxs)(lh,{children:[(0,K.jsx)(Gm,{label:d(`type`),value:Da(e.name,e.directory,e.linkTarget,d)}),(0,K.jsx)(Gm,{label:d(`path`),value:e.path,wrap:!0}),e.linkTarget&&(0,K.jsx)(Gm,{label:d(`link_target`),value:e.linkTarget,wrap:!0}),e.unixMode&&(0,K.jsx)(Gm,{label:d(`permissions`),value:(0,K.jsx)(Hh,{children:e.unixMode})})]}),(0,K.jsxs)(bh,{children:[(0,K.jsx)(xh,{children:d(`tags`)}),_.length>0&&(0,K.jsx)(Ch,{children:_.map(e=>{let n=g(e),i=r.includes(e);return(0,K.jsxs)(wh,{children:[(0,K.jsx)(vc,{ariaLabel:d(`color_of_tag`,{tag:e}),disabled:!t,title:d(`change_this_tag_s_color`),value:n,onChange:t=>y(e,t)}),(0,K.jsxs)(Th,{$color:n,$ink:zc(n),$on:i,disabled:!t,onClick:()=>v(e),type:`button`,children:[i&&(0,K.jsx)(bi,{size:10}),(0,K.jsx)(`span`,{children:e})]})]},e)})}),(0,K.jsxs)(Sh,{children:[(0,K.jsx)(vc,{ariaLabel:d(`color_of_the_new_tag`),disabled:!t,title:d(`color_of_the_new_tag`),value:m,onChange:h}),(0,K.jsx)(Eh,{disabled:!t,onChange:e=>p(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),b())},placeholder:d(`new_tag`),value:f}),(0,K.jsxs)(Dh,{disabled:!t||f.trim().length===0,onClick:b,type:`button`,children:[(0,K.jsx)(oi,{size:11}),d(`add`)]})]})]}),(0,K.jsxs)(bh,{children:[(0,K.jsx)(xh,{children:d(`rating`)}),(0,K.jsx)(Oh,{children:[1,2,3,4,5].map(e=>(0,K.jsx)(kh,{$on:e<=a,"aria-label":String(e),disabled:!t,onClick:()=>l(a===e?0:e),type:`button`,children:(0,K.jsx)(qi,{size:16})},e))})]}),(0,K.jsxs)(bh,{children:[(0,K.jsx)(xh,{children:d(`comment`)}),(0,K.jsx)(Ah,{disabled:!t,onChange:e=>u(e.target.value),rows:3,spellCheck:!1,value:o})]})]})}function Bm({hashes:e,hashing:t}){let n=D(),[r,i]=(0,V.useState)(``);if(t||!e)return(0,K.jsxs)(Uh,{children:[n(`calculating`),`…`]});if(e.error)return(0,K.jsx)(tg,{children:e.error});let a=(e.items??[]).filter(e=>e.value.length>0),o=r.trim().toLowerCase(),s=o.length>0?a.some(e=>e.value.toLowerCase()===o):null;return(0,K.jsxs)(`div`,{children:[(0,K.jsx)(lh,{children:a.map(e=>(0,K.jsx)(Gm,{label:e.name,value:(0,K.jsxs)(Wh,{children:[(0,K.jsx)(Gh,{children:e.value}),(0,K.jsx)(Kh,{onClick:()=>void navigator.clipboard.writeText(e.value),title:n(`copy`),type:`button`,children:(0,K.jsx)(oa,{size:11})})]}),wrap:!0},e.name))}),(0,K.jsxs)(qh,{children:[(0,K.jsx)(Jh,{children:n(`paste_a_hash_to_compare`)}),(0,K.jsx)(Yh,{onChange:e=>i(e.target.value),placeholder:`…`,spellCheck:!1,value:r}),s!==null&&(0,K.jsx)(Xh,{$ok:s,children:n(s?`hash_matches`:`hash_does_not_match`)})]})]})}function Vm({info:e,mode:t,recursive:n,advanced:r,onAdvanced:i,onRecursive:a,onChange:o}){let s=D(),c=(0,V.useMemo)(()=>Im.map((e,n)=>(t&e.bit)===0?`-`:`rwx`[n%3]).join(``),[t]),l=4|!!e.directory,u=6|!!e.directory,d=[{value:0,label:s(`no_access`)},{value:l,label:s(`view_only`)},{value:u,label:s(`can_view_and_modify`)}],f=e=>Im.filter(t=>t.group===e).reduce((e,n)=>(t&n.bit)===0?e:e|n.bit,0),p=(e,n)=>{let r=Im.filter(t=>t.group===e).reduce((e,t)=>e|t.bit,0);o(t&~r|n&r)};return(0,K.jsxs)(uh,{children:[(0,K.jsx)(dh,{children:(0,K.jsx)(fh,{children:s(`permissions`)})}),(0,K.jsxs)(lh,{children:[(0,K.jsx)(Gm,{label:s(`permissions`),value:(0,K.jsx)(Hh,{children:c})}),e.owner&&(0,K.jsx)(Gm,{label:s(`owner`),value:e.owner}),e.group&&(0,K.jsx)(Gm,{label:s(`group`),value:e.group})]}),(0,K.jsxs)(bh,{children:[(0,K.jsx)(xh,{children:s(`permissions`)}),[`owner`,`group`,`other`].map(e=>(0,K.jsxs)(jh,{children:[(0,K.jsx)(Mh,{children:s(e)}),(0,K.jsx)(Nh,{onChange:t=>p(e,Number(t.target.value)),value:f(e),children:d.map(e=>(0,K.jsx)(`option`,{value:e.value,children:e.label},e.value))})]},e))]}),(0,K.jsxs)(bh,{children:[(0,K.jsxs)(Ph,{onClick:()=>i(!r),type:`button`,children:[(0,K.jsx)(`span`,{children:r?`▾`:`▸`}),s(`advanced_permissions`)]}),r&&(0,K.jsxs)(Fh,{children:[(0,K.jsx)(Lh,{}),(0,K.jsx)(Lh,{children:s(`read`)}),(0,K.jsx)(Lh,{children:s(`write`)}),(0,K.jsx)(Lh,{children:s(`execute`)}),[`owner`,`group`,`other`].map(e=>(0,K.jsxs)(Ih,{children:[(0,K.jsx)(Lh,{children:s(e)}),Im.filter(t=>t.group===e).map(e=>(0,K.jsx)(Lh,{children:(0,K.jsx)(`input`,{checked:(t&e.bit)!==0,onChange:n=>o(n.target.checked?t|e.bit:t&~e.bit),type:`checkbox`})},e.bit))]},e))]})]}),e.directory&&(0,K.jsx)(bh,{children:(0,K.jsx)(Km,{checked:n,label:s(`apply_to_all_subfolders`),onChange:a})})]})}function Hm({value:e}){let t=(0,V.useSyncExternalStore)(Ma,Na),n=d(e),r=o(e,t);return(0,K.jsxs)(`span`,{children:[n,r!==n&&(0,K.jsxs)(mh,{children:[` · `,r]})]})}function Um(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}function Wm(e,t){let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>e[n]===t[n])}function Gm({label:e,value:t,wrap:n=!1}){return(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(Rh,{children:e}),(0,K.jsx)(zh,{$wrap:n,title:typeof t==`string`?t:void 0,children:t})]})}function Km({checked:e,disabled:t=!1,label:n,onChange:r}){return(0,K.jsxs)(Vh,{$disabled:t,children:[(0,K.jsx)(`input`,{checked:e,disabled:t,onChange:e=>r(e.target.checked),type:`checkbox`}),n]})}function qm({info:e}){let t=e.iconSource,n=t?.startsWith(`file:`)?t.slice(5):null,r=Ue(n),i=Ae(t?null:e.path,e.directory,!0);return t?.startsWith(`icon:`)?(0,K.jsx)(Ta,{name:t.slice(5),size:30}):r?(0,K.jsx)($m,{alt:``,src:r}):i?(0,K.jsx)($m,{alt:``,src:i}):e.directory?(0,K.jsx)(ei,{size:30}):(0,K.jsx)(ti,{size:30})}function Jm(e,t){return e.attributes.some(e=>e.toLowerCase()===t.toLowerCase())}function Ym(e,t){switch(t.toLowerCase()){case`readonly`:return e(`read_only`);case`hidden`:return e(`hidden`);case`system`:return e(`system`);case`directory`:return e(`folder`);case`archive`:return e(`archive`);case`compressed`:return e(`compressed`);case`encrypted`:return e(`encrypted`);case`reparsepoint`:return e(`link`);case`temporary`:return e(`temporary`);default:return t}}var Xm=j.div`
    position: fixed;
    inset: 0;
    z-index: 3400;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.64);
    ${R}
`,Zm=j.div`
    display: flex;
    flex-direction: column;
    width: min(540px, 100%);
    max-height: min(760px, 88vh);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${Ve}
`,Qm=j.div`
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    padding: 16px 18px 12px;
`,$m=j.img`
    width: 34px;
    height: 34px;
    object-fit: contain;
`,eh=j.button`    display: grid;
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
`,th=j.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    flex: 1;
`,nh=j.div`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,rh=j.input`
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
`,ih=j.div`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ah=j.hr`
    height: 0;
    margin: 0;
    border: 0;
    border-top: 1px solid var(--border-color);
`,oh=j.div`
    display: flex;
    gap: 2px;
    padding: 8px 18px 0;
`,sh=j.button`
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
`,ch=j.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
`,lh=j.div`
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr);
    gap: 7px 12px;
    padding: 12px 18px 14px;
`,uh=j.div`
    display: flex;
    flex-direction: column;
`,dh=j.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 18px 0;
`,fh=j.div`
    color: var(--text-muted);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
`,ph=j.button`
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
`,mh=j.span`
    color: var(--text-muted);
`,hh=j.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 0 18px 14px;
`,gh=j.div`
    display: flex;
    justify-content: space-between;
    gap: 10px;
    color: var(--text-muted);
    font-size: 11px;
`,_h=j.div`
    height: 6px;
    overflow: hidden;
    border-radius: 3px;
    background: var(--bg-input);
`,vh=j.div`
    height: 100%;
    width: ${({$width:e})=>e}%;
    background: ${({$tone:e})=>e};
    border-radius: 3px;
`,yh=j.div`
    color: var(--text-muted);
    font-size: 10.5px;
    text-align: right;
`,bh=j.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,xh=j.div`
    color: var(--text-muted);
    font-size: 11px;
`,Sh=j.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px;
`,Ch=j.div`
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 2px;
`,wh=j.div`
    display: inline-flex;
    align-items: center;
    gap: 3px;
`,Th=j.button`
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
`,Eh=j.input`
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
`,Dh=j.button`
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
`,Oh=j.div`
    display: flex;
    gap: 2px;
`,kh=j.button`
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
`,Ah=j.textarea`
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
`,jh=j.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,Mh=j.span`
    flex: 0 0 96px;
    color: var(--text-muted);
    font-size: 11.5px;
`,Nh=j.select`
    flex: 1;
    padding: 4px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
`,Ph=j.button`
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
`,Fh=j.div`
    display: grid;
    grid-template-columns: 96px repeat(3, 1fr);
    gap: 5px 10px;
    margin-top: 6px;
`,Ih=j.div`
    display: contents;
`,Lh=j.div`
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
`,Rh=j.div`
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,zh=j.div`
    overflow: ${({$wrap:e})=>e?`visible`:`hidden`};
    color: var(--text-primary);
    font-size: 11.5px;
    line-height: 1.5;
    text-overflow: ellipsis;
    ${({$wrap:e})=>e?`overflow-wrap: anywhere;`:`white-space: nowrap;`}
`,Bh=j.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    align-items: center;
`,Vh=j.label`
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
`,Hh=j.span`
    font-family: var(--font-mono);
`,Uh=j.p`
    margin: 0;
    padding: 14px 18px;
    color: var(--text-muted);
    font-size: 11.5px;
`,Wh=j.span`
    display: flex;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
`,Gh=j.span`
    min-width: 0;
    overflow-wrap: anywhere;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.45;
`,Kh=j.button`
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
`,qh=j.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,Jh=j.span`
    color: var(--text-muted);
    font-size: 11px;
`,Yh=j.input`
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
`,Xh=j.span`
    color: ${({$ok:e})=>e?`#4ade80`:`#fca5a5`};
    font-size: 11px;
    font-weight: 600;
`,Zh=j.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-height: 320px;
    overflow-y: auto;
    padding: 10px 18px 12px;
`,Qh=j.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 2px 0;
`,$h=j.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,eg=j.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 10.5px;
`,tg=j.p`
    margin: 0;
    padding: 0 18px 12px;
    color: #fca5a5;
    font-size: 11.5px;
`,ng=j.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
`,rg=j.div`
    flex: 1;
`,ig=j.button`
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
`,ag=j.button`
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
`,og=`yafm.conflicts.last`;function sg(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function cg({conflicts:e,move:t,defaultAction:n,remember:r,onResolve:i,title:a,subtitle:o}){let s=D(),c=(r?sg(Ga(og)):null)??sg(n),[l,u]=(0,V.useState)(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&c===`overwrite`?`skip`:c,name:e.suggestedName}]))),f=(0,V.useRef)(null),p=(e,t)=>u(n=>({...n,[e]:{...n[e],...t}})),m=t=>u(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),g=e.every(e=>{let t=l[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return(0,V.useEffect)(()=>{f.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),i(null)):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[i]),(0,so.createPortal)((0,K.jsx)(ug,{onPointerDown:e=>{e.target===e.currentTarget&&i(null)},children:(0,K.jsxs)(dg,{"aria-label":s(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[(0,K.jsxs)(fg,{children:[(0,K.jsx)(pg,{children:a??s(`copy_conflicts`)}),(0,K.jsx)(mg,{children:o??(0,K.jsxs)(K.Fragment,{children:[s(t?`move_1_item`:`copy_1_item`),` · `,s(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&(0,K.jsxs)(bg,{children:[(0,K.jsx)(xg,{children:s(`apply_to_all`)}),(0,K.jsx)(Ag,{$on:!1,onClick:()=>m(`overwrite`),type:`button`,children:s(`overwrite`)}),(0,K.jsx)(Ag,{$on:!1,onClick:()=>m(`rename`),type:`button`,children:s(`rename`)}),(0,K.jsx)(Ag,{$on:!1,onClick:()=>m(`skip`),type:`button`,children:s(`skip`)})]}),(0,K.jsx)(hg,{children:e.map(e=>{let t=l[e.source],n=e.targetModified>0&&e.sourceModified===e.targetModified,r=e.targetCreated>0&&e.sourceCreated===e.targetCreated,i=e.sourceModified>0&&e.targetModified>0&&e.sourceModified<e.targetModified,a=e.sourceModified>0&&e.targetModified>0&&e.sourceModified>e.targetModified,o=e.sourceCreated>0&&e.sourceCreated>e.targetCreated,c=e.sourceCreated>0&&e.targetCreated>0&&e.sourceCreated<e.targetCreated;return(0,K.jsxs)(gg,{children:[(0,K.jsxs)(_g,{children:[(0,K.jsxs)(vg,{title:e.source,children:[(0,K.jsx)(lg,{directory:e.directory,path:e.source}),(0,K.jsx)(Sg,{children:e.name})]}),(0,K.jsx)(yg,{children:`→`}),(0,K.jsxs)(vg,{title:e.destination,children:[(0,K.jsx)(lg,{directory:e.directory,path:e.destination}),(0,K.jsx)(Sg,{children:e.name})]}),e.samePath?(0,K.jsx)(wg,{children:s(`this_is_the_same_path`)}):e.sourceModified===0?(0,K.jsx)(Cg,{$older:!1,$newer:!1}):(0,K.jsx)(Cg,{$older:i,$newer:a,children:s(i?`source_is_older`:a?`source_is_newer`:`same_time`)})]}),(0,K.jsxs)(Tg,{children:[(0,K.jsx)(`span`,{}),(0,K.jsx)(Eg,{children:s(`source`)}),(0,K.jsx)(Eg,{children:s(`destination`)}),(0,K.jsxs)(Dg,{children:[s(`modified`),n&&(0,K.jsxs)(K.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,K.jsx)(Og,{$new:a,children:d(e.sourceModified)}),(0,K.jsx)(Og,{$new:i,children:e.targetModified>0?d(e.targetModified):`—`}),(0,K.jsxs)(Dg,{children:[s(`created`),r&&(0,K.jsxs)(K.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,K.jsx)(Og,{$new:o,children:d(e.sourceCreated)}),(0,K.jsx)(Og,{$new:c,children:e.targetCreated>0?d(e.targetCreated):`—`}),!e.directory&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(Dg,{children:s(`size`)}),(0,K.jsx)(Og,{$new:e.sourceSize>e.targetSize,children:h(e.sourceSize)}),(0,K.jsx)(Og,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?h(e.targetSize):`—`})]})]}),(0,K.jsxs)(kg,{children:[(0,K.jsx)(Ag,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>p(e.source,{action:`overwrite`}),type:`button`,children:s(`overwrite`)}),(0,K.jsx)(Ag,{$on:t.action===`rename`,onClick:()=>p(e.source,{action:`rename`}),type:`button`,children:s(`rename`)}),(0,K.jsx)(Ag,{$on:t.action===`skip`,onClick:()=>p(e.source,{action:`skip`}),type:`button`,children:s(`skip`)})]}),t.action===`rename`&&(0,K.jsxs)(jg,{children:[(0,K.jsx)(`input`,{onChange:t=>p(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),(0,K.jsx)(Mg,{onClick:()=>p(e.source,{name:e.suggestedName}),type:`button`,children:s(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&(0,K.jsx)(wg,{children:s(`replace_the_whole_folder`)})]},e.source)})}),(0,K.jsxs)(Ng,{children:[(0,K.jsx)(Pg,{}),(0,K.jsx)(Fg,{onClick:()=>i(null),type:`button`,children:s(`cancel`)}),(0,K.jsx)(Fg,{$primary:!0,disabled:!g,onClick:()=>{if(!g)return;let t=new Set,n=e.map(e=>{let n=l[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(r&&t.size===1){let[e]=[...t];Ka(og,e)}i(n)},ref:f,type:`button`,children:s(`ok`)})]})]})}),document.body)}function lg({path:e,directory:t}){let n=Ae(e??null,t);return n?(0,K.jsx)(`img`,{alt:``,height:22,src:n,width:22}):t?(0,K.jsx)(ei,{size:22}):(0,K.jsx)(ti,{size:22})}var ug=j.div`
    position: fixed;
    inset: 0;
    z-index: 3450;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.64);
    ${R}
`,dg=j.div`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${Ve}
`,fg=j.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 15px 18px 10px;
`,pg=j.div`
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
`,mg=j.div`
    color: var(--text-muted);
    font-size: 10.5px;
`,hg=j.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 0 18px 12px;
`,gg=j.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,_g=j.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,vg=j.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
`,yg=j.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 12px;
`,bg=j.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 18px 10px;
`,xg=j.span`
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 9.5px;
`,Sg=j.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Cg=j.span`
    flex: 0 0 auto;
    margin-left: auto;
    color: ${({$older:e,$newer:t})=>e?`#fbbf24`:t?`#4ade80`:`var(--text-muted)`};
    font-size: 9.5px;
    font-weight: ${({$newer:e})=>e?600:400};
`,wg=j.span`
    flex: 1;
    color: #fbbf24;
    font-size: 9.5px;
    text-align: right;
`,Tg=j.div`
    display: grid;
    grid-template-columns: 62px minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 8px;
    padding-left: 22px;
`,Eg=j.span`
    color: var(--text-muted);
    font-size: 9px;
    text-transform: uppercase;
`,Dg=j.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,Og=j.span`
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
`,kg=j.div`
    display: flex;
    gap: 4px;
    padding-left: 22px;
`,Ag=j.button`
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
`,jg=j.div`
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
`,Mg=j.button`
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
`,Ng=j.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,Pg=j.div`
    flex: 1;
`,Fg=j.button`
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
`;function Ig(){let e=D(),[t,n]=(0,V.useState)(null);(0,V.useEffect)(()=>zt(`fs.elevation.ask`,e=>n(e)),[]);let r=e=>{let r=t;n(null),r&&O.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return(0,K.jsx)(Ge,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function Lg(){let e=D(),[t,n]=(0,V.useState)(null),[r,i]=(0,V.useState)(``),a=(0,V.useRef)(null),o=(0,V.useRef)(null);(0,V.useEffect)(()=>(Ee((e,t)=>new Promise(r=>{a.current=r,i(``),n({archive:e,wrong:t})})),()=>Ee(null)),[]),(0,V.useEffect)(()=>{t&&window.setTimeout(()=>o.current?.focus(),0)},[t]);let s=e=>{let t=a.current;a.current=null,n(null),t?.(e)};if(!t)return null;let c=()=>{r.length>0&&s(r)};return(0,so.createPortal)((0,K.jsx)(Rg,{onPointerDown:e=>{e.target===e.currentTarget&&s(null)},children:(0,K.jsxs)(zg,{role:`dialog`,"aria-modal":`true`,children:[(0,K.jsx)(Bg,{children:e(`archive_password`)}),(0,K.jsx)(Vg,{children:t.wrong?e(`that_password_did_not_open_the_archive_try_again`):e(`this_archive_is_encrypted_enter_its_password`)}),(0,K.jsx)(Hg,{title:t.archive,children:t.archive}),(0,K.jsx)(Ug,{onChange:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),c()):e.key===`Escape`&&(e.preventDefault(),s(null))},ref:o,spellCheck:!1,type:`password`,value:r}),(0,K.jsxs)(Wg,{children:[(0,K.jsx)(Gg,{onClick:()=>s(null),type:`button`,children:e(`cancel`)}),(0,K.jsx)(Kg,{disabled:r.length===0,onClick:c,type:`button`,children:e(`ok`)})]})]})}),document.body)}var Rg=j.div`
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
`,zg=j.div`
    width: min(430px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${Ve}
`,Bg=j.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,Vg=j.p`
    margin: 0 0 8px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Hg=j.div`
    margin-bottom: 10px;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ug=j.input`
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
`,Wg=j.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 16px;
`,Gg=j.button`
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
`,Kg=j(Gg)`
    border-color: rgba(var(--accent-rgb), 0.45);
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--text-primary);
`;function qg({query:e,mode:t,matchCase:n,regex:r,total:i,current:a,focusToken:o,compact:s=!1,placeholder:c,onQuery:l,onPrevious:u,onNext:d,onMatchCase:f,onRegex:p,onMode:m,onClose:h,onSelectMatches:g}){let _=D(),v=(0,V.useRef)(null),y=c??_(`search_this_folder`);(0,V.useEffect)(()=>{let e=v.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[o]);let b=e=>{e(),v.current?.focus()};return(0,K.jsxs)(Jg,{children:[(0,K.jsx)(ri,{}),(0,K.jsx)(Yg,{"aria-label":y,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?u():d()),e.key===`Escape`&&(e.preventDefault(),h())},placeholder:y,ref:v,spellCheck:!1,value:e}),!s&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(Xg,{children:i===0?`0/0`:`${a+1}/${i}`}),g&&(0,K.jsx)(Zg,{disabled:i===0,onClick:g,title:_(`select_all_matches`),type:`button`,children:(0,K.jsx)(bi,{size:12})}),(0,K.jsx)(Zg,{$chevron:!0,onClick:()=>b(u),title:_(`previous_match_shift_enter`),type:`button`,children:(0,K.jsx)(li,{size:12})}),(0,K.jsx)(Zg,{$chevron:!0,$down:!0,onClick:()=>b(d),title:_(`next_match_enter`),type:`button`,children:(0,K.jsx)(li,{size:12})})]}),(0,K.jsx)(Qg,{$on:n,onClick:()=>b(f),title:_(`match_case`),type:`button`,children:`Aa`}),(0,K.jsx)(Qg,{$on:r,onClick:()=>b(p),title:_(`regular_expression`),type:`button`,children:`.*`}),!s&&(0,K.jsx)($g,{$on:t===`hide`,onClick:()=>b(m),title:_(t===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:t===`hide`?(0,K.jsx)(Ci,{size:12}):(0,K.jsx)(Si,{size:12})}),(0,K.jsx)(Zg,{onClick:h,title:_(`close_search_esc`),type:`button`,children:(0,K.jsx)(xi,{size:12})})]})}var Jg=j.div`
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
`,Yg=j.input`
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
`,Xg=j.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,Zg=j.button`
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
`,Qg=j.button`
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
`,$g=j(Qg)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function e_({path:e,label:t,icon:n,focusToken:r,onNavigate:i,onContextMenu:a}){let o=D(),s=Mn(),[c,l]=(0,V.useState)(!1),[u,d]=(0,V.useState)(``),[f,p]=(0,V.useState)([]),[m,h]=(0,V.useState)(0),[g,_]=(0,V.useState)(null),[v,y]=(0,V.useState)(null),[b,x]=(0,V.useState)(null),S=(0,V.useRef)(null),C=(0,V.useRef)(null),w=(0,V.useRef)(0);(0,V.useEffect)(()=>{if(!Fl(e)){x(null);return}let t=Il(e);if(!t){x(null);return}let n=!0;return kl().then(e=>{if(!n)return;let r=e.find(e=>e.id===t.deviceId),i=r?.shares.find(e=>e.id===t.shareId);x({device:r?.name??t.deviceId,share:i?.name??t.shareId})},()=>n&&x(null)),()=>{n=!1}},[e]),(0,V.useEffect)(()=>{c||d(e.replace(/\\/g,`/`))},[e,c]),(0,V.useEffect)(()=>{r&&r!==w.current&&(w.current=r,d(e.replace(/\\/g,`/`)),l(!0))},[r,e]),(0,V.useEffect)(()=>{c&&S.current?.select()},[c]),(0,V.useEffect)(()=>{if(!c)return;let e=()=>l(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[c]);let T=()=>{d(e.replace(/\\/g,`/`)),l(!0)},E=t=>{let n=u.trim(),r=!!(t?.ctrlKey||t?.metaKey);l(!1),n.length>0&&(n!==e||r)&&i(n,r)};(0,V.useEffect)(()=>{if(!c){p([]);return}let e=i_(u);if(!e){p([]);return}let t=!1,n=window.setTimeout(()=>{Ye(e.parent,!1).then(n=>{if(t)return;let r=e.prefix.toLowerCase(),i=n.entries.filter(e=>e.isDirectory&&e.name.toLowerCase().startsWith(r)).sort((e,t)=>e.name.localeCompare(t.name)).slice(0,40).map(e=>({name:e.name,path:e.fullPath}));p(i),h(0)},()=>{t||p([])})},120);return()=>{t=!0,window.clearTimeout(n)}},[u,c]);let O=(e,t=!1)=>{l(!1),i(e.path,t)};if((0,V.useLayoutEffect)(()=>{if(!c){_(null);return}let e=()=>{let e=C.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);_({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[c]),c)return(0,K.jsxs)(u_,{onPointerDown:e=>e.stopPropagation(),ref:C,children:[(0,K.jsxs)(m_,{children:[(0,K.jsx)(`input`,{onChange:e=>d(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&f.length>0)e.preventDefault(),h(e=>(e+1)%f.length);else if(e.key===`ArrowUp`&&f.length>0)e.preventDefault(),h(e=>(e-1+f.length)%f.length);else if(e.key===`Tab`&&f.length>0){e.preventDefault();let t=f[Math.min(m,f.length-1)];d(`${t.path.replace(/\\/g,`/`)}/`)}else e.key===`Enter`?f.length>0?O(f[Math.min(m,f.length-1)],e.ctrlKey||e.metaKey):E(e):e.key===`Escape`&&(f.length>0?p([]):l(!1))},ref:S,spellCheck:!1,value:u}),(0,K.jsx)(h_,{onClick:()=>l(!1),title:o(`cancel`),type:`button`,children:(0,K.jsx)(xi,{size:12})}),(0,K.jsx)(h_,{$apply:!0,onClick:E,onPointerDown:e=>e.stopPropagation(),title:o(`open_this_path`),type:`button`,children:(0,K.jsx)(bi,{size:14})})]}),f.length>0&&g&&(0,so.createPortal)((0,K.jsx)(d_,{onPointerDown:e=>e.stopPropagation(),style:{left:g.left,top:g.top,width:g.width},children:f.map((e,t)=>(0,K.jsxs)(f_,{$active:t===m,onClick:t=>O(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>h(t),type:`button`,children:[(0,K.jsx)(Xc,{isDirectory:!0,name:e.name,path:e.path,size:14}),(0,K.jsx)(p_,{children:e.name})]},e.path))}),document.body)]});let k=t?[{label:t,path:e,icon:n}]:t_(e,b)??r_(e,s.places);return(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(a_,{onClick:T,title:o(`click_to_type_a_path`),children:k.map((t,n)=>(0,K.jsxs)(o_,{$last:n===k.length-1,children:[n>0&&(0,K.jsx)(c_,{children:(0,K.jsx)(li,{size:9})}),(0,K.jsxs)(l_,{onClick:n=>{n.stopPropagation();let r=n.ctrlKey||n.metaKey;(r||t.path!==e)&&i(t.path,r)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),a?a(t.path,e.clientX,e.clientY):y({x:e.clientX,y:e.clientY,path:t.path})},type:`button`,children:[t.place?(0,K.jsx)(s_,{children:(0,K.jsx)(Zs,{place:t.place,size:13})}):t.icon&&(0,K.jsx)(s_,{children:t.icon}),t.label]})]},t.path))}),v&&(0,K.jsx)(lo,{items:[{label:o(`open`),icon:(0,K.jsx)(ci,{size:14}),onSelect:()=>i(v.path)},{label:o(`open_in_new_tab`),icon:(0,K.jsx)(oi,{size:14}),onSelect:()=>i(v.path,!0)},{label:o(`copy_as_path`),icon:(0,K.jsx)(oa,{size:14}),separatorBefore:!0,onSelect:()=>void navigator.clipboard.writeText(v.path)},...pp(v.path)?[{label:o(`open_with`),icon:(0,K.jsx)(Mi,{size:14}),onSelect:()=>void gt(v.path)},{label:o(`properties`),icon:(0,K.jsx)(ui,{size:14}),onSelect:()=>void At([v.path])}]:[]],onClose:()=>y(null),x:v.x,y:v.y})]})}function t_(e,t){let n=Il(e);if(!n)return null;let r=Ll(n.deviceId,n.shareId),i=[{label:t?.device??n.deviceId,path:r,icon:(0,K.jsx)(ea,{size:13})},{label:t?.share??n.shareId,path:r}],a=r;for(let e of n.path.split(`/`).filter(Boolean))a=`${a}/${encodeURIComponent(e)}`,i.push({label:e,path:a});return i}function n_(e){let t=e.includes(`\\`)?`\\`:`/`,n=e.split(/[\\/]/).filter(e=>e.length>0),r=[],i=t===`\\`?``:`/`;return n.forEach((e,n)=>{i=t===`\\`?n===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`:i===`/`?`/${e}`:`${i}/${e}`,r.push({label:e,path:i})}),r}function r_(e,t){let r=n_(e),i=-1,a=null;for(let e of Object.values(t)){if(e.name.trim().length===0)continue;let t=r.findIndex(t=>n(t.path,e.path));t>i&&(i=t,a=e)}return a&&i>=0&&r.splice(0,i+1,{label:a.name,path:r[i].path,place:a}),r}function i_(e){if(pp(e)||Fl(e))return null;let t=Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var a_=j.div`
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
`,o_=j.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,s_=j.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,c_=j.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,l_=j.button`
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
`,u_=j.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,d_=j.div`
    position: fixed;
    z-index: 2600;
    max-height: 280px;
    padding: 4px;
    overflow-y: auto;
    ${co}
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
`,f_=j.button`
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
`,p_=j.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,m_=j.div`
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
`,h_=j.button`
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
`;function g_({places:e,drives:r,recent:i,recentLimit:a,currentPath:o,activeKind:s,homePath:c=``,version:l=0,historyVersion:d=0,hiddenViews:f=[],hiddenPanels:p=[],asideRef:m,onNavigate:g,onOpenView:_}){let[y,b]=(0,V.useState)([]),x=D(),[S,C]=(0,V.useState)(null),w=Mn();(0,V.useEffect)(()=>{be().then(e=>{C(e),b(Js(e).filter(e=>e.pinned))},()=>{C(null),b([])})},[l]),(0,V.useEffect)(()=>{if(!O.available)return;let e=y.filter(e=>e.kind===`home`||e.kind===`folder`).map(e=>e.path||c).filter(e=>e.length>0);return O.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>O.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[y,c]);let T=t=>t.id===`quick`?e:(t.places??[]).map(t=>{let r=e.find(e=>n(e.path,t));return{name:S?.placeNames?.[t]??r?.name??(v(t)||t),path:t,kind:`folder`,icon:r?.icon??S?.placeIcons?.[t]??null}}),E=s===`files`;return(0,K.jsxs)(w_,{ref:m,onKeyDown:e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},children:[(0,K.jsxs)(T_,{children:[!f.includes(`home`)&&(0,K.jsxs)(A_,{$active:s===`home`,"data-sidebar-active":s===`home`?`true`:void 0,onClick:e=>_(`home`,un(e)),title:x(`overview`),type:`button`,children:[(0,K.jsx)(zi,{}),(0,K.jsx)(M_,{children:x(`overview`)})]}),!f.includes(`recycle`)&&(0,K.jsxs)(A_,{$active:s===`recycle`,"data-sidebar-active":s===`recycle`?`true`:void 0,onClick:e=>_(`recycle`,un(e)),title:x(`recycle_bin`),type:`button`,children:[(0,K.jsx)(yi,{}),(0,K.jsx)(M_,{children:x(`recycle_bin`)})]}),!f.includes(`gallery`)&&(0,K.jsxs)(A_,{$active:s===`gallery`,"data-sidebar-active":s===`gallery`?`true`:void 0,onClick:e=>_(`gallery`,un(e)),title:x(`gallery`),type:`button`,children:[(0,K.jsx)(Di,{}),(0,K.jsx)(M_,{children:x(`gallery`)})]}),!f.includes(`history`)&&(0,K.jsxs)(A_,{$active:s===`history`,"data-sidebar-active":s===`history`?`true`:void 0,onClick:e=>_(`history`,un(e)),title:x(`history`),type:`button`,children:[(0,K.jsx)(hi,{}),(0,K.jsx)(M_,{children:x(`history`)})]})]}),y.filter(e=>!p.includes(e.kind)).map(e=>(0,K.jsxs)(D_,{children:[(0,K.jsxs)(A_,{as:`div`,$active:!1,children:[(0,K.jsx)(j_,{children:(0,K.jsx)(Xs,{panel:e,size:16})}),(0,K.jsx)(M_,{children:x(e.title)})]}),(0,K.jsx)(O_,{children:(0,K.jsxs)(k_,{children:[e.kind===`quick`&&T(e).map(e=>(0,K.jsxs)(A_,{$active:E&&n(o,e.path),"data-sidebar-active":E&&n(o,e.path)?`true`:void 0,onClick:t=>g(e.path,un(t)),title:e.path,type:`button`,children:[(0,K.jsx)(Zs,{place:e}),(0,K.jsx)(M_,{children:e.name})]},e.path)),e.kind===`recent`&&i.slice(0,a).map(e=>{let t=Nn(w,e.path);return(0,K.jsxs)(A_,{$active:E&&n(o,e.path),onClick:t=>e.isDirectory?g(e.path,un(t)):void he(e.path),title:e.path,type:`button`,children:[t&&w.useIcons?(0,K.jsx)(Zs,{place:t}):(0,K.jsx)(Xc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,K.jsx)(M_,{children:t?.name||e.name})]},e.path)}),e.kind===`frequent`&&(0,K.jsx)(y_,{historyVersion:d,onNavigate:g}),e.kind===`drives`&&r.map(e=>{let r=e.totalSize>0?1-e.freeSpace/e.totalSize:0;return(0,K.jsxs)(A_,{$active:E&&n(o,e.name),onClick:t=>g(e.name,un(t)),title:e.name,type:`button`,children:[(0,K.jsx)(ni,{}),(0,K.jsxs)(M_,{children:[u(e),(0,K.jsxs)(N_,{children:[h(e.freeSpace),` free`]}),(0,K.jsx)(P_,{children:(0,K.jsx)(F_,{$used:r,$tone:t(r)})})]})]},e.name)}),e.kind===`favorites`&&(0,K.jsx)(x_,{favorites:S?.favorites??[],onNavigate:g}),e.kind===`share`&&(0,K.jsx)(b_,{onNavigate:g}),(e.kind===`home`||e.kind===`folder`)&&(0,K.jsx)(S_,{onNavigate:g,path:e.path||c})]})})]},e.id)),!f.includes(`settings`)&&(0,K.jsx)(E_,{children:(0,K.jsxs)(A_,{$active:s===`settings`,"data-sidebar-active":s===`settings`?`true`:void 0,onClick:e=>_(`settings`,un(e)),title:x(`settings`),type:`button`,children:[(0,K.jsx)(ui,{}),(0,K.jsx)(M_,{children:x(`settings`)})]})})]})}var __=10,v_=40;function y_({historyVersion:e=0,onNavigate:t}){let n=D(),[r,i]=(0,V.useState)(null),a=Mn();return(0,V.useEffect)(()=>{ue().then(i,()=>i([]))},[e]),(r??[]).slice(0,15).map(e=>{let r=Nn(a,e.path);return(0,K.jsxs)(A_,{$active:!1,onClick:n=>t(e.path,un(n)),title:b(n,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),type:`button`,children:[r&&a.useIcons?(0,K.jsx)(Zs,{place:r}):(0,K.jsx)(Xc,{isDirectory:!0,name:e.name,path:e.path,size:18}),(0,K.jsx)(M_,{children:r?.name||e.name})]},e.path)})}function b_({onNavigate:e}){let t=D(),[n,r]=(0,V.useState)(null);(0,V.useEffect)(()=>{kl().then(r,()=>r([]))},[]),(0,V.useEffect)(()=>O.on(e=>{e.type===`share.peers`&&kl().then(r,()=>void 0)}),[]);let i=(n??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return i.length===0?(0,K.jsx)(A_,{as:`div`,$active:!1,children:(0,K.jsx)(M_,{children:t(`nothing_is_shared_yet`)})}):(0,K.jsx)(K.Fragment,{children:i.map(({peer:t,share:n})=>(0,K.jsxs)(A_,{$active:!1,onClick:r=>e(Ll(t.id,n.id),un(r)),title:`${t.name} · ${n.name}`,type:`button`,children:[(0,K.jsx)(ea,{size:16}),(0,K.jsxs)(M_,{children:[n.name,(0,K.jsx)(N_,{children:t.name})]})]},`${t.id}:${n.id}`))})}function x_({favorites:e,onNavigate:t}){let n=D(),r=Mn();return e.length===0?(0,K.jsx)(A_,{as:`div`,$active:!1,children:(0,K.jsx)(M_,{children:n(`no_favorites_yet`)})}):(0,K.jsx)(K.Fragment,{children:e.map(e=>{let n=Nn(r,e.path);return(0,K.jsxs)(A_,{$active:!1,onClick:n=>e.isDirectory?t(e.path,un(n)):void he(e.path),title:e.path,type:`button`,children:[n&&r.useIcons?(0,K.jsx)(Zs,{place:n}):(0,K.jsx)(Xc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,K.jsx)(M_,{children:n?.name||e.name})]},e.path)})})}function S_({path:e,onNavigate:t}){let[r,i]=(0,V.useState)(null);(0,V.useEffect)(()=>{e&&(i(null),Ye(e,!1).then(i,()=>i(null)))},[e]),(0,V.useEffect)(()=>{if(e&&O.available)return zt(`fs.changed`,t=>{typeof t?.path==`string`&&n(t.path,e)&&Ye(e,!1).then(i,()=>void 0)})},[e]);let a=r?.entries??[],o=a.filter(e=>e.isDirectory).slice(0,__),s=a.filter(e=>!e.isDirectory).slice(0,v_);return(0,K.jsxs)(K.Fragment,{children:[o.map(e=>(0,K.jsx)(C_,{entry:e,onNavigate:t},e.fullPath)),s.map(e=>(0,K.jsx)(C_,{entry:e,onNavigate:t},e.fullPath))]})}function C_({entry:e,onNavigate:t}){let n=Mn(),r=Nn(n,e.fullPath);return(0,K.jsxs)(A_,{$active:!1,onClick:n=>e.isDirectory?t(e.fullPath,un(n)):void he(e.fullPath),title:e.fullPath,type:`button`,children:[r&&n.useIcons?(0,K.jsx)(Zs,{place:r}):(0,K.jsx)(Xc,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:18}),(0,K.jsx)(M_,{children:r?.name||e.name})]})}var w_=j.aside`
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

    &:not(:hover):not(:focus-within) ${()=>N_},
    &:not(:hover):not(:focus-within) ${()=>P_} {
        display: none;
    }

    &:hover span,
    &:focus-within span {
        opacity: 1;
    }
`,T_=j.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,E_=j(T_)`
    margin-top: auto;
`,D_=j.div`
    display: flex;
    flex-direction: column;
`,O_=j.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${w_}:hover ${D_}:hover > &,
    ${w_}:focus-within ${D_}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,k_=j.div`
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
`,A_=j.button`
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
`,j_=j.span`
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
`,M_=j.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,N_=j.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,P_=j.span`
    display: block;
    width: 100%;
    height: 3px;
    margin-top: 1px;
    border-radius: 2px;
    background: rgba(148, 163, 184, 0.18);
    overflow: hidden;
`,F_=j.span`
    display: block;
    width: ${({$used:e})=>Math.min(Math.max(e,0),1)*100}%;
    height: 100%;
    border-radius: 2px;
    background: ${({$tone:e})=>e};
`;function I_({tabs:e,onRestore:t,open:n,onOpenChange:r,shortcut:i=``}){let a=D(),o=yp(),s=(0,V.useRef)(null),c=r;return(0,V.useEffect)(()=>{if(!n)return;let e=e=>{s.current?.contains(e.target)||c(!1)},t=()=>c(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[n]),(0,K.jsxs)(L_,{ref:s,children:[(0,K.jsx)(R_,{$active:n,"data-shortcut":i||void 0,onClick:()=>c(!n),title:a(`recently_closed_tabs`),type:`button`,children:(0,K.jsx)(gi,{size:15})}),n&&(0,K.jsxs)(z_,{children:[(0,K.jsxs)(B_,{children:[(0,K.jsxs)(V_,{children:[(0,K.jsx)(gi,{size:12}),a(`recently_closed_tabs`)]}),(0,K.jsx)(H_,{onClick:()=>c(!1),title:a(`close`),type:`button`,children:(0,K.jsx)(xi,{size:10})})]}),e.length===0?(0,K.jsx)(J_,{children:a(`no_recently_closed_tabs`)}):(0,K.jsx)(U_,{children:[...e].reverse().map((n,r)=>{let i=e.length-1-r,a=hp(n);return(0,K.jsxs)(W_,{onClick:()=>{c(!1),t(i)},title:n,type:`button`,children:[(0,K.jsx)(_p,{location:n}),(0,K.jsxs)(G_,{children:[(0,K.jsx)(K_,{children:o(n)}),(0,K.jsx)(q_,{children:a?o(n):n})]})]},`${i}-${n}`)})})]})]})}var L_=j.div`
    position: relative;
    display: flex;
`,R_=j.button`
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
`,z_=j.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 390px;
    max-height: 440px;
    overflow: hidden;
    ${co}
    ${Se}
`,B_=j.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,V_=j.span`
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
`,H_=j.button`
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
`,U_=j.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
`,W_=j.button`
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
`,G_=j.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,K_=j.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,q_=j.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,J_=j.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`;function Y_({tabs:e,groups:t,savedGroups:n,onSelect:r,onRestoreGroup:i,onOpenHistory:a,open:o,onOpenChange:s}){let c=D(),l=(0,V.useRef)(null),u=s;return(0,V.useEffect)(()=>{if(!o)return;let e=e=>{l.current?.contains(e.target)||u(!1)},t=()=>u(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[o]),(0,K.jsxs)(Z_,{ref:l,children:[(0,K.jsx)(Q_,{$active:o,onClick:()=>u(!o),title:c(`all_tabs`),type:`button`,children:(0,K.jsx)(_i,{size:15})}),o&&(0,K.jsxs)($_,{children:[(0,K.jsxs)(ev,{children:[(0,K.jsxs)(tv,{children:[(0,K.jsx)(_i,{size:12}),c(`all_tabs`)]}),(0,K.jsx)(nv,{onClick:()=>u(!1),title:c(`close`),type:`button`,children:(0,K.jsx)(xi,{size:10})})]}),(0,K.jsxs)(rv,{children:[(0,K.jsx)(iv,{children:c(`open_tabs`)}),e.map(e=>{let n=e.groupId?t.find(t=>t.id===e.groupId):void 0;return(0,K.jsxs)(av,{onClick:()=>{u(!1),r(e.id)},title:e.path||e.title,type:`button`,children:[(0,K.jsx)(ov,{children:(0,K.jsx)(X_,{tab:e})}),(0,K.jsxs)(sv,{children:[(0,K.jsxs)(cv,{children:[e.pinned&&(0,K.jsx)(lv,{children:(0,K.jsx)(di,{size:9})}),e.title]}),(0,K.jsxs)(dv,{children:[n&&(0,K.jsxs)(fv,{children:[(0,K.jsx)(pv,{$color:n.color}),n.name]}),(0,K.jsx)(uv,{children:e.path})]})]})]},e.id)}),(0,K.jsx)(iv,{children:c(`saved_groups`)}),n.length===0?(0,K.jsx)(hv,{children:c(`no_closed_groups`)}):n.map((e,t)=>(0,K.jsxs)(av,{onClick:()=>{u(!1),i(t)},title:`${e.name} (${e.count})`,type:`button`,children:[(0,K.jsx)(ov,{children:(0,K.jsx)(mv,{$color:e.color})}),(0,K.jsxs)(sv,{children:[(0,K.jsx)(cv,{children:e.name}),(0,K.jsx)(uv,{children:b(c,e.count,`k_1_item`,`count_items`)})]})]},`${e.name}-${t}`))]}),(0,K.jsxs)(gv,{onClick:e=>{u(!1),a(e.ctrlKey||e.metaKey)},title:c(`history`),type:`button`,children:[(0,K.jsx)(hi,{size:14}),c(`history`)]})]})]})}function X_({tab:e}){switch(e.kind){case`home`:return(0,K.jsx)($r,{size:13});case`settings`:return(0,K.jsx)(ui,{size:13});case`recycle`:return(0,K.jsx)(yi,{size:13});case`gallery`:return(0,K.jsx)(Di,{size:13});case`history`:return(0,K.jsx)(hi,{size:13});default:return e.archive?(0,K.jsx)(Ai,{size:13}):(0,K.jsx)(ei,{size:13})}}var Z_=j.div`
    position: relative;
    display: flex;
`,Q_=j.button`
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
`,$_=j.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 390px;
    max-height: min(70vh, 520px);
    overflow: hidden;
    ${co}
    ${Se}
`,ev=j.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,tv=j.span`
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
`,nv=j.button`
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
`,rv=j.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
`,iv=j.span`
    padding: 9px 12px 5px;
    font-size: 9px;
    font-weight: 600;
    color: var(--text-muted);
    letter-spacing: 0.08em;
    text-transform: uppercase;
`,av=j.button`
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
`,ov=j.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-muted);
`,sv=j.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,cv=j.span`
    display: flex;
    align-items: center;
    gap: 5px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,lv=j.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--accent-primary);
`,uv=j.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,dv=j.span`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,fv=j.span`
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 10px;
    white-space: nowrap;
`,pv=j.span`
    width: 7px;
    height: 7px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$color:e})=>e};
`,mv=j.span`
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
`,hv=j.p`
    padding: 12px 12px 16px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,gv=j.button`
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
`,_v=j.span`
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
`;function vv({tasks:e,onClear:t,open:n,onOpenChange:r,shortcut:i=``}){let a=D(),o=(0,V.useRef)(null),s=e.filter(e=>e.state===`running`).length,c=e.length;return(0,V.useEffect)(()=>{if(!n)return;let e=e=>{o.current?.contains(e.target)||r(!1)},t=()=>r(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[n,r]),(0,K.jsxs)(bv,{ref:o,children:[(0,K.jsxs)(xv,{$active:n,"data-shortcut":i||void 0,onClick:()=>r(!n),title:s>0?b(a,s,`k_1_operation_running`,`count_operations_running`):a(`status_center`),type:`button`,children:[(0,K.jsx)(vi,{size:13}),c>0&&(0,K.jsx)(_v,{children:c>9?`9+`:c})]}),n&&(0,K.jsxs)(Sv,{children:[(0,K.jsxs)(Cv,{children:[(0,K.jsxs)(wv,{children:[(0,K.jsx)(vi,{size:12}),a(`status_center`)]}),(0,K.jsxs)(Tv,{children:[(0,K.jsx)(Ev,{disabled:e.every(e=>e.state===`running`),onClick:t,type:`button`,children:a(`clear_finished`)}),(0,K.jsx)(Dv,{onClick:()=>r(!1),title:a(`close`),type:`button`,children:(0,K.jsx)(xi,{size:10})})]})]}),e.length===0?(0,K.jsx)(kv,{children:a(`no_operations_yet`)}):(0,K.jsx)(Ov,{children:e.map(e=>(0,K.jsx)(yv,{task:e},e.id))})]})]})}function yv({task:e}){let t=e.bytesTotal>0?e.bytesTotal:e.total,n=e.bytesTotal>0?e.bytesDone:e.done,r=t>0?Math.min(100,n/t*100):0,i=e.state===`running`;return(0,K.jsxs)(Av,{children:[(0,K.jsxs)(jv,{children:[(0,K.jsx)(Mv,{$state:e.state,children:e.state===`done`?(0,K.jsx)(bi,{size:10}):e.state===`failed`?(0,K.jsx)(xi,{size:10}):(0,K.jsx)(Nv,{})}),(0,K.jsx)(Pv,{title:e.label,children:e.label}),e.bytesTotal>0&&(0,K.jsxs)(Fv,{children:[h(e.bytesDone),` / `,h(e.bytesTotal)]}),e.bytesTotal===0&&e.total>0&&(0,K.jsxs)(Fv,{children:[e.done,` / `,e.total]})]}),i&&(0,K.jsx)(Iv,{children:(0,K.jsx)(Lv,{$percent:r,$indeterminate:t===0})}),e.error&&(0,K.jsx)(Rv,{children:e.error})]})}var bv=j.div`
    position: relative;
    display: flex;
`,xv=j.button`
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
`,Sv=j.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    width: 348px;
    max-height: 396px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    ${co}
    ${Se}
`,Cv=j.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,wv=j.span`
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
`,Tv=j.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,Ev=j.button`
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
`,Dv=j.button`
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
`,Ov=j.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
    padding: 4px;
`,kv=j.p`
    margin: 0;
    padding: 24px 12px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,Av=j.div`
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
`,jv=j.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,Mv=j.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$state:e})=>e===`failed`?`rgba(239, 68, 68, 0.18)`:e===`done`?`rgba(34, 197, 94, 0.16)`:`rgba(var(--accent-rgb), 0.18)`};
    color: ${({$state:e})=>e===`failed`?`#f87171`:e===`done`?`#4ade80`:`var(--accent-primary)`};
`,Nv=j.span`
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
`,Pv=j.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Fv=j.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,Iv=j.div`
    height: 4px;
    margin: 7px 0 0 26px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
`,Lv=j.div`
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
`,Rv=j.p`
    margin: 5px 0 0 26px;
    color: #f87171;
    font-size: 10px;
    word-break: break-word;
`;async function zv(){if(!O.available)return[];try{return(await fe.readBlock(`/history`)).rows.map(e=>{let t=Vv(e.paths);return{id:Number(e.id),label:String(e.label),paths:t.length>0?t.split(``):[],at:Number(e.at),applied:Number(e.applied)!==0,restorable:Number(e.restorable)!==0}})}catch{return(await O.request(`fs.history.list`)).entries}}async function Bv(e){return O.available?(await O.request(`fs.history.undoTo`,{id:e})).ok:!1}function Vv(e){return typeof e==`string`?e:``}function Hv({open:e,onOpenChange:t,shortcut:n=``}){let r=D(),[i,a]=(0,V.useState)([]),[o,s]=(0,V.useState)(!1),c=(0,V.useRef)(null),l=t,u=()=>void zv().then(a,()=>a([]));(0,V.useEffect)(()=>{if(!e)return;u();let t=window.setInterval(u,1e3),n=e=>{c.current?.contains(e.target)||l(!1)},r=()=>l(!1);return window.addEventListener(`pointerdown`,n),window.addEventListener(`blur`,r),()=>{window.clearInterval(t),window.removeEventListener(`pointerdown`,n),window.removeEventListener(`blur`,r)}},[e]);let d=async e=>{s(!0);try{await Bv(e),u()}finally{s(!1)}};return(0,K.jsxs)(Gv,{ref:c,children:[(0,K.jsx)(Kv,{$active:e,"data-shortcut":n||void 0,onClick:()=>l(!e),title:r(`history`),type:`button`,children:(0,K.jsx)(hi,{size:14})}),e&&(0,K.jsxs)(qv,{children:[(0,K.jsxs)(Jv,{children:[(0,K.jsxs)(Yv,{children:[(0,K.jsx)(hi,{size:12}),r(`history`)]}),(0,K.jsx)(Xv,{onClick:()=>l(!1),title:r(`close`),type:`button`,children:(0,K.jsx)(xi,{size:10})})]}),i.length===0?(0,K.jsx)(ay,{children:r(`no_operations_yet`)}):(0,K.jsx)(Zv,{children:i.map(e=>(0,K.jsxs)(Qv,{children:[(0,K.jsxs)($v,{children:[(0,K.jsxs)(ey,{children:[(0,K.jsx)(Wv,{label:e.label}),Uv(r,e.label)]}),(0,K.jsx)(ty,{children:m(e.at)})]}),e.paths.length>0&&(0,K.jsxs)(ny,{title:e.paths.join(`
`),children:[e.paths.slice(0,3).join(` · `),e.paths.length>3?` +${e.paths.length-3}`:``]}),(0,K.jsx)(ry,{children:(0,K.jsx)(iy,{disabled:!e.applied||!e.restorable||o,onClick:()=>void d(e.id),type:`button`,children:r(`undo`)})})]},e.id))})]})]})}function Uv(e,t){if(t===`new_folder`)return e(`new_folder`);if(t===`new_file`)return e(`new_file`);if(t===`paste_text`)return e(`paste_text`);if(t===`paste_image`)return e(`paste_image`);let n=t.match(/^(Move|Copy|Delete) (\d+) item\(s\)$/);if(n){let t=n[1],r=Number(n[2]);return e(t===`move`?`move_count_items`:t===`copy`?`copy_count_items`:`delete_count_items`,{count:r})}let r=t.match(/^Compress (.+)$/);if(r)return`${e(`compress`)} ${r[1]}`;let i=t.match(/^Rename (.+)$/);return i?`${e(`rename`)} ${i[1]}`:t}function Wv({label:e}){return e.startsWith(`delete`)?(0,K.jsx)(yi,{size:13}):e.startsWith(`move`)||e.startsWith(`copy`)?(0,K.jsx)(oa,{size:13}):e.startsWith(`rename`)?(0,K.jsx)(Bi,{size:13}):e.startsWith(`compress`)?(0,K.jsx)(Ai,{size:13}):e.startsWith(`new`)?(0,K.jsx)(oi,{size:13}):(0,K.jsx)(ci,{size:13})}var Gv=j.div`
    position: relative;
    display: flex;
`,Kv=j.button`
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
`,qv=j.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 390px;
    max-height: 440px;
    overflow: hidden;
    ${co}
    ${Se}
`,Jv=j.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,Yv=j.span`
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
`,Xv=j.button`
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
`,Zv=j.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
`,Qv=j.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 12px;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);

    &:last-child {
        border-bottom: 0;
    }
`,$v=j.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
`,ey=j.span`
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
`,ty=j.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,ny=j.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ry=j.div`
    display: flex;
    justify-content: flex-end;
`,iy=j.button`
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
`,ay=j.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,oy=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(oy||{}),sy=[0,1],cy=[1,0],ly=[2,3],uy=[3,2],dy={L:sy,M:cy,Q:ly,H:uy},fy=/^\d*$/,py=/^[A-Z0-9 $%*+./:-]*$/,my=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,hy=1,gy=40,_y=3,vy=3,yy=40,by=10,xy=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],Sy=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],Cy=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<hy||e>gy)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,oy.Timing),this.setFunctionModule(e,6,e%2==0,oy.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,Ty(r,e));this.setFunctionModule(8,7,Ty(r,6)),this.setFunctionModule(8,8,Ty(r,7)),this.setFunctionModule(7,8,Ty(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,Ty(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,Ty(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,Ty(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=Ty(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,oy.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,oy.Alignment)}setFunctionModule(e,t,n,r=oy.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==By(t,n))throw RangeError(`Invalid argument`);let r=Sy[n[0]][t],i=xy[n[0]][t],a=Math.floor(zy(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=Vy(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=Hy(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(zy(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=Ty(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?(r++,r===5?e+=_y:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*yy),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*yy}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?(r++,r===5?e+=_y:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*yy),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*yy}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=vy)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*by,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function wy(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function Ty(e,t){return!!(e>>>t&1)}var Ey=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},Dy=[1,10,12,14],Oy=[2,9,11,13],ky=[4,8,16,16];function Ay(e,t){return e[Math.floor((t+7)/17)+1]}function jy(e){let t=[];for(let n of e)wy(n,8,t);return new Ey(ky,e.length,t)}function My(e){if(!Fy(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);wy(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new Ey(Dy,e.length,t)}function Ny(e){if(!Iy(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=my.indexOf(e.charAt(n))*45;r+=my.indexOf(e.charAt(n+1)),wy(r,11,t)}return n<e.length&&wy(my.indexOf(e.charAt(n)),6,t),new Ey(Oy,e.length,t)}function Py(e){return e===``?[]:Fy(e)?[My(e)]:Iy(e)?[Ny(e)]:[jy(Ry(e))]}function Fy(e){return fy.test(e)}function Iy(e){return py.test(e)}function Ly(e,t){let n=0;for(let r of e){let e=Ay(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function Ry(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function zy(e){if(e<hy||e>gy)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function By(e,t){return Math.floor(zy(e)/8)-xy[t[0]][e]*Sy[t[0]][e]}function Vy(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=Uy(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=Uy(n,2)}return t}function Hy(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=Uy(t,e))}return n}function Uy(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function Wy(e,t,n=1,r=40,i=-1,a=!0){if(!(hy<=n&&n<=r&&r<=gy)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=By(o,t)*8,i=Ly(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[cy,ly,uy])a&&s<=By(o,e)*8&&(t=e);let c=[];for(let t of e){wy(t.mode[0],4,c),wy(t.numChars,Ay(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=By(o,t)*8;wy(0,Math.min(4,l-c.length),c),wy(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)wy(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new Cy(o,t,u,i)}function Gy(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?Py(e):Array.isArray(e)?[jy(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=Wy(c,dy[n],i,a,o,r),u=Ky({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function Ky(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=oy.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}function qy(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function Jy(e,t={}){let n=Gy(e,t),{pixelSize:r=10,whiteColor:i=`white`,blackColor:a=`black`}=t,o=n.size*r,s=n.size*r,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`,l=[];for(let e=0;e<n.size;e++)for(let t=0;t<n.size;t++){let i=t*r,a=e*r;n.data[e][t]&&l.push(`M${i},${a}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${qy(i)}" width="${s}" height="${o}"/>`,c+=`<path fill="${qy(a)}" d="${l.join(``)}"/>`,c+=`</svg>`,c}function Yy({currentFolder:e,open:t,onOpenChange:r,shortcut:i=``}){let a=D(),[o,s]=(0,V.useState)(null),[c,l]=(0,V.useState)(!1),u=(0,V.useRef)(null),d=r;(0,V.useEffect)(()=>{if(!t)return;let e=()=>void Tl().then(s,()=>void 0);e();let n=window.setInterval(e,2500),r=e=>{u.current?.contains(e.target)||d(!1)},i=()=>d(!1);return window.addEventListener(`pointerdown`,r),window.addEventListener(`blur`,i),()=>{window.clearInterval(n),window.removeEventListener(`pointerdown`,r),window.removeEventListener(`blur`,i)}},[t]),(0,V.useEffect)(()=>{let e=()=>void Tl().then(s,()=>void 0);e();let t=window.setInterval(e,5e3);return()=>window.clearInterval(t)},[]);let f=async e=>{l(!0);try{s(await e())}finally{l(!1)}},p=o?.shares.some(t=>n(t.path,e))??!1;return(0,K.jsxs)(Xy,{ref:u,children:[(0,K.jsxs)(Zy,{$active:t,"data-shortcut":i||void 0,onClick:()=>d(!t),title:a(`share_folders`),type:`button`,children:[(0,K.jsx)(ea,{size:15}),o&&o.shares.length>0&&(0,K.jsx)(_v,{children:o.shares.length>9?`9+`:o.shares.length})]}),t&&(0,K.jsxs)(Qy,{children:[(0,K.jsxs)($y,{children:[(0,K.jsxs)(eb,{children:[(0,K.jsx)(la,{size:12}),a(`share`)]}),(0,K.jsx)(tb,{onClick:()=>d(!1),title:a(`close`),type:`button`,children:(0,K.jsx)(xi,{size:10})})]}),(0,K.jsxs)(nb,{children:[(0,K.jsxs)(rb,{children:[(0,K.jsx)(wi,{size:15}),(0,K.jsxs)(`span`,{children:[(0,K.jsx)(`strong`,{children:o?.deviceName||a(`this_device`)}),(0,K.jsx)(cb,{children:o?.fingerprint??``})]})]}),o?.shares.length===0&&(0,K.jsx)(lb,{children:a(`no_folders_are_shared_yet`)}),o?.shares.map(e=>(0,K.jsxs)(ub,{children:[(0,K.jsxs)(db,{children:[(0,K.jsx)(fb,{title:e.path,children:e.name}),(0,K.jsx)(mb,{disabled:c,onClick:()=>void f(()=>Dl(e.id)),title:a(`stop_sharing`),type:`button`,children:(0,K.jsx)(xi,{size:10})})]}),(0,K.jsx)(pb,{title:e.path,children:e.path}),(0,K.jsxs)(hb,{children:[(0,K.jsxs)(gb,{$active:e.mode===`client`,onClick:()=>void f(()=>Ol(e.id,`client`)),title:a(`only_paired_devices_can_open_this_folder_in_the_app`),type:`button`,children:[(0,K.jsx)(wi,{size:11}),a(`app`)]}),(0,K.jsxs)(gb,{$active:e.mode===`web`,onClick:()=>void f(()=>Ol(e.id,`web`)),title:a(`any_device_with_a_browser_can_open_this_folder`),type:`button`,children:[(0,K.jsx)(na,{size:11}),a(`web`)]})]})]},e.id)),(0,K.jsxs)(_b,{disabled:c||e.length===0||p,onClick:()=>void f(()=>El(e,`client`)),title:p?a(`this_folder_is_already_shared`):e,type:`button`,children:[(0,K.jsx)(oi,{size:12}),a(`share_this_folder`)]}),o?.webRunning&&(0,K.jsxs)(vb,{children:[(0,K.jsxs)(yb,{children:[(0,K.jsx)(na,{size:12}),a(`browser_access`)]}),(0,K.jsxs)(ab,{children:[(0,K.jsx)(ob,{children:o.urls.map(e=>(0,K.jsx)(bb,{onClick:()=>void ie(e),type:`button`,children:e},e))}),o.preferredUrl&&(0,K.jsx)(ib,{value:o.preferredUrl})]}),(0,K.jsx)(cb,{children:a(`open_one_of_these_addresses_on_any_device_on_the_same_network`)})]})]})]})]})}var Xy=j.div`
    position: relative;
    display: flex;
`,Zy=j.button`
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
`,Qy=j.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 400px;
    max-height: min(560px, 78vh);
    overflow: hidden;
    ${co}
    ${Se}
`,$y=j.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,eb=j.span`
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
`,tb=j.button`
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
`,nb=j.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-height: 0;
    overflow-y: auto;
    padding: 10px 12px 14px;
`,rb=j.div`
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
`;function ib({value:e}){let t=D(),n=(0,V.useMemo)(()=>Jy(e,{ecc:`M`,border:2,pixelSize:4,blackColor:`#000000`,whiteColor:`#ffffff`}),[e]);return(0,K.jsx)(sb,{dangerouslySetInnerHTML:{__html:n},role:`img`,title:t(`scan_the_code_to_open_this_share_on_a_phone`)})}var ab=j.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,ob=j.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,sb=j.div`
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
`,cb=j.small`
    color: var(--text-muted);
    font-size: 10px;
    overflow-wrap: anywhere;
`,lb=j.p`
    padding: 16px 8px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,ub=j.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--bg-rgb), 0.34);
`,db=j.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,fb=j.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,pb=j.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,mb=j.button`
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
`,hb=j.div`
    display: flex;
    gap: 4px;
    margin-top: 3px;
`,gb=j.button`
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
`,_b=j.button`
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
`,vb=j.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-top: 4px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--accent-rgb), 0.06);
`,yb=j.span`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,bb=j.button`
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
`;function xb(){let e=D();return(0,K.jsx)(Sb,{title:e(`always_applies_to_every_folder`),children:e(`global`)})}var Sb=j.span`
    padding: 1px 6px;
    border: 1px solid rgba(148, 163, 184, 0.4);
    border-radius: 999px;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 400;
    letter-spacing: 0.04em;
    text-transform: none;
    color: var(--text-muted);
`;function Cb({view:e,onChange:t,onColumns:n,showImages:r,onShowImages:i,disabled:a,open:o,onOpenChange:s,shortcut:c=``}){let l=D(),[u,d]=(0,V.useState)(!1),f=o??u,p=s??d,m=(0,V.useRef)(null);(0,V.useEffect)(()=>{if(!f)return;let e=()=>p(!1),t=e=>{m.current?.contains(e.target)||p(!1)},n=e=>{e.key===`Escape`&&p(!1)};return window.addEventListener(`pointerdown`,t),window.addEventListener(`blur`,e),window.addEventListener(`keydown`,n),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`blur`,e),window.removeEventListener(`keydown`,n)}},[f]),(0,V.useEffect)(()=>{a&&p(!1)},[a]);let h=e.columns,g=e=>{let t=new Set(h);t.has(e)?t.delete(e):t.add(e);let r=lu.map(e=>e.id).filter(e=>t.has(e));t.has(`linkTarget`)&&r.push(`linkTarget`),n(r)};return(0,K.jsxs)(wb,{ref:m,children:[(0,K.jsx)(Tb,{$active:f,"data-shortcut":c||void 0,disabled:a,onClick:()=>p(!f),title:l(`view`),type:`button`,children:e.mode===`grid`?(0,K.jsx)(pi,{size:14}):(0,K.jsx)(fi,{size:14})}),f&&(0,K.jsxs)(Eb,{children:[(0,K.jsxs)(Db,{children:[(0,K.jsx)(fa,{size:11}),l(`view`)]}),(0,K.jsxs)(kb,{children:[(0,K.jsxs)(Ab,{$on:e.mode===`list`,onClick:()=>t({mode:`list`}),type:`button`,children:[(0,K.jsx)(fi,{size:12}),` `,l(`list`)]}),(0,K.jsxs)(Ab,{$on:e.mode===`grid`,onClick:()=>t({mode:`grid`}),type:`button`,children:[(0,K.jsx)(pi,{size:12}),` `,l(`grid`)]})]}),(0,K.jsxs)(Db,{children:[(0,K.jsx)(fi,{size:11}),l(`list_icon_size`)]}),(0,K.jsxs)(jb,{children:[(0,K.jsx)(`input`,{"aria-label":l(`list_icon_size`),max:48,min:16,onChange:e=>t({iconSize:Number(e.target.value)}),step:2,type:`range`,value:e.iconSize}),(0,K.jsxs)(Mb,{children:[e.iconSize,`px`]})]}),(0,K.jsxs)(Db,{children:[(0,K.jsx)(pi,{size:11}),l(`grid_size`)]}),(0,K.jsxs)(jb,{children:[(0,K.jsx)(`input`,{"aria-label":l(`grid_size`),max:260,min:100,onChange:e=>t({gridSize:Number(e.target.value)}),step:4,type:`range`,value:e.gridSize}),(0,K.jsxs)(Mb,{children:[e.gridSize,`px`]})]}),(0,K.jsxs)(Db,{children:[(0,K.jsx)(da,{size:11}),l(`columns`),(0,K.jsx)(xb,{}),(0,K.jsx)(Ob,{onClick:()=>window.dispatchEvent(new Event(`yafm.reset-column-widths`)),title:l(`reset_column_widths`),type:`button`,children:l(`reset_widths`)})]}),lu.map(e=>(0,K.jsxs)(Nb,{children:[(0,K.jsx)(`input`,{checked:h.includes(e.id),onChange:()=>g(e.id),type:`checkbox`}),(0,K.jsx)(`span`,{children:l(e.label)})]},e.id)),(0,K.jsxs)(Nb,{children:[(0,K.jsx)(`input`,{checked:h.includes(`linkTarget`),onChange:()=>g(`linkTarget`),type:`checkbox`}),(0,K.jsx)(`span`,{children:l(`link_target_after_the_name`)})]}),(0,K.jsxs)(Db,{children:[(0,K.jsx)(Si,{size:11}),l(`preview_panel`),(0,K.jsx)(xb,{})]}),(0,K.jsxs)(Nb,{children:[(0,K.jsx)(`input`,{checked:r,onChange:()=>i(!r),type:`checkbox`}),(0,K.jsx)(`span`,{children:l(`preview_under_the_list`)})]})]})]})}var wb=j.div`
    position: relative;
    display: flex;
    height: 100%;
`,Tb=j.button`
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
`,Eb=j.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    width: 244px;
    padding: 12px;
    ${co}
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
`,Db=j.div`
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
`,Ob=j.button`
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
`,kb=j.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,Ab=j.button`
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
`,jb=j.div`
    display: flex;
    align-items: center;
    gap: 8px;

    input {
        flex: 1;
        accent-color: var(--accent-primary);
    }
`,Mb=j.span`
    min-width: 34px;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
    text-align: right;
`,Nb=j.label`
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
`,Pb=e=>(0,K.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,K.jsx)(`path`,{d:`M6.5 2 3.5 5l3 3`})}),Fb=e=>(0,K.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,K.jsx)(`path`,{d:`M3.5 2 6.5 5l-3 3`})}),Ib=e=>(0,K.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.3,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,K.jsx)(`path`,{d:`m2 2 6 6M8 2 2 8`})}),Lb=e=>(0,K.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,strokeLinecap:`round`,...e,children:(0,K.jsx)(`path`,{d:`M2 5h6`})}),Rb=e=>(0,K.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:(0,K.jsx)(`rect`,{height:6,width:6,x:2,y:2})}),zb=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:[(0,K.jsx)(`rect`,{height:6,width:6,x:3,y:1}),(0,K.jsx)(`rect`,{height:6,width:6,x:1,y:3})]});function Bb({tabs:e,activeId:t,closedTabs:n,onRestoreClosed:r,onSelect:i,onClose:a,onNewTab:o,onReorder:s,onTransferToTab:c,view:l,onViewChange:u,onColumns:d,showImages:f,onShowImages:p,tasks:m,onClearTasks:h,activityOpen:g,onActivityOpenChange:_,panel:v,onPanelChange:y,trayCount:b,trayVisible:x,onToggleTray:S,split:C,canSplit:w,onToggleSplit:T,details:E,canDetails:O,onToggleDetails:ee,shortcuts:A,currentFolder:te,groups:j=[],selectedTabs:ne,onToggleGroup:re,onTabContextMenu:M,onGroupContextMenu:ie,onTabSelect:N,onReorderGroup:oe,onReorderToEnd:se,onReorderGroupToEnd:ce,savedGroups:le=[],onRestoreSavedGroup:ue,onOpenHistory:de}){let fe=D(),pe=k(),P=ae(),[me,he]=(0,V.useState)({left:!1,right:!1}),[F,ge]=(0,V.useState)(null),[_e,I]=(0,V.useState)(null),[ve,ye]=(0,V.useState)(null),[be,xe]=(0,V.useState)(null),[Se,Ce]=(0,V.useState)(`before`),we=(0,V.useRef)(null),L=(0,V.useRef)(null),Te=(0,V.useRef)(null),Ee=(0,V.useCallback)(()=>{let e=L.current;if(!e)return;let t=e.scrollLeft>1,n=e.scrollLeft+e.clientWidth<e.scrollWidth-1;he(e=>e.left===t&&e.right===n?e:{left:t,right:n})},[]);(0,V.useEffect)(()=>{Ee();let e=L.current;if(!e)return;let t=new ResizeObserver(Ee);return t.observe(e),()=>t.disconnect()},[Ee,e.length]),(0,V.useEffect)(()=>()=>{we.current&&window.clearTimeout(we.current.timer)},[]),(0,V.useEffect)(()=>{Te.current?.scrollIntoView({behavior:`smooth`,block:`nearest`,inline:`nearest`})},[t]);let De=e=>L.current?.scrollBy({left:e,behavior:`smooth`}),Oe=()=>{we.current&&window.clearTimeout(we.current.timer),we.current=null,xe(null)},ke=(0,V.useRef)(void 0),Ae=()=>{window.clearTimeout(ke.current),ke.current=void 0,ye(null)},je=()=>{window.clearTimeout(ke.current),ke.current=window.setTimeout(()=>ye(null),160)},Me=()=>{window.clearTimeout(ke.current),ke.current=void 0},Ne=(e,t)=>{if(!e.collapsed)return;let n=t.getBoundingClientRect();ye({id:e.id,left:Math.max(8,Math.min(n.left,window.innerWidth-288)),top:n.bottom+5})};(0,V.useEffect)(()=>()=>window.clearTimeout(ke.current),[]),(0,V.useEffect)(()=>{ve&&!j.find(e=>e.id===ve.id)?.collapsed&&ye(null)},[j,ve]);let Pe=e=>e.groupId?j.find(t=>t.id===e.groupId):void 0,Fe=[],Ie=new Map;for(let n of e){let e=Pe(n);if(!e){Fe.push({kind:`tab`,tab:n});continue}let r=Ie.get(e.id);r||(r={kind:`group`,group:e,tabs:[]},Ie.set(e.id,r),Fe.push(r)),e.collapsed&&n.id!==t||r.tabs.push(n)}let Le=e=>(0,K.jsxs)(rx,{$active:e.id===t,$dragging:F===e.id,$dropTarget:be===e.id,$dropAfter:Se===`after`,$pinned:!!e.pinned,$selected:ne?.has(e.id)??!1,$split:!!e.split,draggable:!0,onDragEnter:t=>{if(!$c(t.dataTransfer)||!Vb(e)||(t.preventDefault(),we.current?.id===e.id))return;Oe(),xe(e.id);let n=window.setTimeout(()=>{i(e.id),we.current=null},500);we.current={id:e.id,timer:n}},onDragLeave:t=>{let n=t.relatedTarget;n instanceof Node&&t.currentTarget.contains(n)||(we.current?.id===e.id||be===e.id)&&Oe()},onDragEnd:()=>{ge(null),Oe()},onDragOver:t=>{if(_e||F){if(e.id!==F&&e.groupId!==_e){let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2?`after`:`before`;(be!==e.id||Se!==r)&&(xe(e.id),Ce(r))}t.preventDefault()}else $c(t.dataTransfer)&&Vb(e)&&(t.preventDefault(),t.dataTransfer.dropEffect=t.ctrlKey?`copy`:`move`)},onDragStart:()=>ge(e.id),onDrop:t=>{t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2;if(_e)oe?.(_e,e.id,r),I(null);else if(F)s(F,e.id,r);else if(Vb(e)&&$c(t.dataTransfer)){let{paths:n,move:r}=el(t);n.length>0&&(i(e.id),c(n,e.path,!t.ctrlKey&&r))}ge(null),Oe()},onClick:t=>{N?N(e.id,t):i(e.id)},onContextMenu:t=>{t.preventDefault(),M?.(e.id,t.clientX,t.clientY)},ref:e.id===t?Te:void 0,title:e.path||e.title,type:`button`,children:[(0,K.jsx)(Hb,{tab:e}),!e.pinned&&(0,K.jsx)(ix,{children:e.title}),!e.pinned&&e.partner&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(ax,{children:`|`}),(0,K.jsx)(Ub,{place:e.partner.place}),(0,K.jsx)(ix,{children:e.partner.title})]}),!e.pinned&&(0,K.jsx)(ox,{"data-shortcut":G(A.closeTab),onClick:t=>{t.stopPropagation(),a(e.id)},title:fe(`close_tab`),children:(0,K.jsx)(Ib,{})})]},e.id);return(0,K.jsxs)(Wb,{children:[(0,K.jsx)(Gb,{children:(0,K.jsx)(wi,{size:19})}),(0,K.jsxs)(Kb,{children:[me.left&&(0,K.jsx)(nx,{onClick:()=>De(-180),title:fe(`scroll_tabs_left`),type:`button`,children:(0,K.jsx)(Pb,{})}),(0,K.jsx)(qb,{onScroll:Ee,onWheel:e=>{let t=L.current;!t||t.scrollWidth<=t.clientWidth||t.scrollBy({left:e.deltaY||e.deltaX,behavior:`smooth`})},ref:L,children:Fe.map(t=>t.kind===`group`?(0,K.jsxs)(Jb,{$color:t.group.color,children:[(0,K.jsxs)(Yb,{$collapsed:t.group.collapsed,draggable:!0,onClick:()=>{Ae(),re?.(t.group.id)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),Ae(),ie?.(t.group.id,e.clientX,e.clientY)},onDragEnd:()=>I(null),onDragOver:e=>{(_e&&_e!==t.group.id||F)&&e.preventDefault()},onDragStart:e=>{I(t.group.id),e.dataTransfer.effectAllowed=`move`},onDrop:n=>{let r=e.filter(e=>e.groupId===t.group.id),i=n.currentTarget.getBoundingClientRect(),a=n.clientX>i.left+i.width/2,o=a?r[r.length-1]:r[0];if(_e){if(_e===t.group.id)return;n.preventDefault(),o&&oe?.(_e,o.id,a),I(null)}else F&&!r.some(e=>e.id===F)&&(n.preventDefault(),o&&s(F,o.id,a),ge(null))},onPointerEnter:e=>Ne(t.group,e.currentTarget),onPointerLeave:je,title:t.group.collapsed?fe(`expand_group`):fe(`collapse_group`),type:`button`,children:[(0,K.jsx)(Xb,{style:{background:t.group.color}}),(0,K.jsx)(Zb,{children:t.group.name}),(0,K.jsx)(Qb,{children:t.group.count}),(0,K.jsx)($b,{$collapsed:t.group.collapsed,children:(0,K.jsx)(Fb,{})})]}),t.tabs.map(Le)]},`group-${t.group.id}`):Le(t.tab))}),me.right&&(0,K.jsx)(nx,{onClick:()=>De(180),title:fe(`scroll_tabs_right`),type:`button`,children:(0,K.jsx)(Fb,{})}),(0,K.jsx)(cx,{"data-shortcut":G(A.newTab),onClick:o,title:fe(`new_tab`),type:`button`,children:(0,K.jsx)(oi,{size:13})}),(0,K.jsx)(sx,{onDragOver:e=>{(F||_e)&&e.preventDefault()},onDrop:e=>{(F||_e)&&(e.preventDefault(),_e?(ce?.(_e),I(null)):F&&(se?.(F),ge(null)))}})]}),ve&&(()=>{let t=j.find(e=>e.id===ve.id),n=t?e.filter(e=>e.groupId===t.id):[];return!t||n.length===0?null:(0,so.createPortal)((0,K.jsx)(ex,{onPointerEnter:Me,onPointerLeave:je,style:{left:ve.left,top:ve.top},children:n.map(e=>(0,K.jsxs)(tx,{onClick:()=>{Ae(),i(e.id)},type:`button`,children:[(0,K.jsx)(Hb,{tab:e}),(0,K.jsx)(`span`,{children:e.title})]},e.id))}),document.body)})(),(0,K.jsx)(lx,{...P}),(0,K.jsxs)(ux,{children:[(0,K.jsx)(fx,{$active:C,"data-shortcut":G(A.splitView),disabled:!w,onClick:T,title:fe(C?`close_split_view`:`split_view`),type:`button`,children:(0,K.jsx)(da,{size:15})}),(0,K.jsx)(fx,{$active:E,"data-shortcut":G(A.detailsPanel),disabled:!O,onClick:ee,title:fe(E?`hide_details_panel`:`show_details_panel`),type:`button`,children:(0,K.jsx)(fa,{size:15})}),(0,K.jsxs)(dx,{$active:x,"data-shortcut":G(A.fileTray),onClick:S,title:fe(x?`hide_file_tray`:`show_file_tray`),type:`button`,children:[(0,K.jsx)(ta,{size:14}),b>0&&(0,K.jsx)(_v,{children:b>9?`9+`:b})]}),(0,K.jsx)(Y_,{tabs:e,groups:j,savedGroups:le,onSelect:e=>i(e),onRestoreGroup:e=>ue?.(e),onOpenHistory:e=>de?.(e),open:v===`tabs`,onOpenChange:e=>y(e?`tabs`:null)}),(0,K.jsx)(I_,{onRestore:r,tabs:n,open:v===`closedTabs`,onOpenChange:e=>y(e?`closedTabs`:null),shortcut:G(A.closedTabsPanel)}),(0,K.jsx)(Hv,{open:v===`history`,onOpenChange:e=>y(e?`history`:null),shortcut:G(A.historyPanel)}),(0,K.jsx)(Yy,{currentFolder:te,open:v===`share`,onOpenChange:e=>y(e?`share`:null),shortcut:G(A.sharePanel)}),(0,K.jsx)(vv,{tasks:m,onClear:h,open:g,onOpenChange:_,shortcut:G(A.statusCenter)}),(0,K.jsx)(Cb,{disabled:e.find(e=>e.id===t)?.kind!==`files`,onChange:u,onColumns:d,onShowImages:p,showImages:f,view:l,open:v===`view`,onOpenChange:e=>y(e?`view`:null),shortcut:G(A.viewMenu)}),(0,K.jsx)(px,{onClick:pe.minimize,title:fe(`minimize`),type:`button`,children:(0,K.jsx)(Lb,{})}),(0,K.jsx)(px,{onClick:pe.toggleMaximize,title:pe.maximized?fe(`restore`):fe(`maximize`),type:`button`,children:pe.maximized?(0,K.jsx)(zb,{}):(0,K.jsx)(Rb,{})}),(0,K.jsx)(mx,{onClick:pe.close,title:fe(`close`),type:`button`,children:(0,K.jsx)(Ib,{})})]})]})}function Vb(e){return e.kind===`files`&&(!y(e.path)||x(e.path))}function Hb({tab:e}){switch(e.kind){case`home`:return(0,K.jsx)($r,{size:13});case`settings`:return(0,K.jsx)(ui,{size:13});case`recycle`:return(0,K.jsx)(yi,{size:13});default:return e.archive?(0,K.jsx)(Ai,{size:13}):(0,K.jsx)(Ub,{place:e.place})}}function Ub({place:e}){return e?(0,K.jsx)(Zs,{place:e,size:13}):(0,K.jsx)(ei,{size:13})}var Wb=j.header`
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
`,Gb=j.span`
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
`,Kb=j.div`
    display: flex;
    align-items: flex-end;
    gap: 4px;
    min-width: 0;
    flex: 0 1 auto;
    margin-left: 10px;
    padding-top: 5px;
`,qb=j.div`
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
`,Jb=j.div`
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
`,Yb=j.button`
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
`,Xb=j.span`
    width: 8px;
    height: 8px;
    flex-shrink: 0;
    border-radius: 50%;
`,Zb=j.span`
    max-width: 92px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Qb=j.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,$b=j.span`
    display: grid;
    place-items: center;
    transform: rotate(${({$collapsed:e})=>e?`0deg`:`90deg`});
    transition: transform 120ms ease;

    svg {
        width: 9px;
        height: 9px;
        stroke-width: 1.4;
    }
`,ex=j.div`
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
    ${z}
`,tx=j.button`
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
`,nx=j.button`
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
`,rx=j.button`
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
`,ix=j.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ax=j.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    opacity: 0.7;
`,ox=j.span`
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
`,sx=j.div`
    flex: 1;
    min-width: 12px;
    align-self: stretch;
`,cx=j.button`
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
`,lx=j.div`
    flex: 1;
    min-width: 28px;
`,ux=j.div`
    display: flex;
    flex-shrink: 0;
`,dx=j.button`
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
`,fx=j.button`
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
`,px=j.button`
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
`,mx=j(px)`
    &:hover {
        background: #e81123;
        color: #fff;
    }
`;function hx(){let[e,t]=(0,V.useState)(null),n=(0,V.useRef)(null),r=(0,V.useRef)(void 0);return(0,V.useEffect)(()=>{let e=()=>{window.clearTimeout(r.current),r.current=void 0},i=()=>{e(),n.current=null,t(null)},a=e=>{let t=e.getAttribute(`title`);t!==null&&(e.setAttribute(`data-tooltip`,t),e.removeAttribute(`title`))},o=e=>{a(e),e.querySelectorAll(`[title]`).forEach(a)},s=new MutationObserver(e=>{for(let t of e)t.type===`attributes`?t.target instanceof Element&&a(t.target):t.addedNodes.forEach(e=>{e instanceof Element&&o(e)})});s.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:[`title`],childList:!0}),document.querySelectorAll(`[title]`).forEach(a);let c=e=>e instanceof Element?e.closest(`[data-tooltip]`):null,l=(i,a)=>{let o=i.getAttribute(`data-tooltip`)??``;if(o.length===0)return;let s=i.dataset.shortcut??``;n.current=i;let c=()=>{if(n.current!==i)return;let e=i.getBoundingClientRect();t({text:o,shortcut:s,center:e.left+e.width/2,top:e.top,bottom:e.bottom})};e(),a?c():r.current=window.setTimeout(c,350)},u=e=>{let t=c(e.target);t!==n.current&&(i(),t&&l(t,!1))},d=e=>{let t=n.current;t&&(e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||i())},f=e=>{let t=c(e.target);t&&t!==n.current&&(i(),l(t,!0))},p=()=>i();return window.addEventListener(`pointerover`,u),window.addEventListener(`pointerout`,d),window.addEventListener(`focusin`,f),window.addEventListener(`focusout`,p),window.addEventListener(`pointerdown`,i,!0),window.addEventListener(`blur`,i),window.addEventListener(`scroll`,i,!0),window.addEventListener(`resize`,i),()=>{s.disconnect(),i(),window.removeEventListener(`pointerover`,u),window.removeEventListener(`pointerout`,d),window.removeEventListener(`focusin`,f),window.removeEventListener(`focusout`,p),window.removeEventListener(`pointerdown`,i,!0),window.removeEventListener(`blur`,i),window.removeEventListener(`scroll`,i,!0),window.removeEventListener(`resize`,i)}},[]),e?(0,so.createPortal)((0,K.jsx)(gx,{tooltip:e}),document.body):null}function gx({tooltip:e}){let t=(0,V.useRef)(null),[n,r]=(0,V.useState)(()=>Math.max(8,e.center-120)),[i,a]=(0,V.useState)(()=>e.bottom+6);return(0,V.useLayoutEffect)(()=>{let n=t.current;if(!n)return;let i=n.getBoundingClientRect(),o=Math.max(8,window.innerWidth-i.width-8),s=e.bottom+6;r(Math.max(8,Math.min(e.center-i.width/2,o))),a(s+i.height<=window.innerHeight-8?s:Math.max(8,e.top-i.height-6))},[e]),(0,K.jsxs)(_x,{ref:t,role:`tooltip`,style:{left:n,top:i},children:[(0,K.jsx)(vx,{children:e.text}),e.shortcut&&(0,K.jsx)(yx,{children:e.shortcut})]})}var _x=j.div`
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
`,vx=j.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 11px;
    line-height: 1.45;
`,yx=j.kbd`
    flex-shrink: 0;
    padding: 2px 6px;
    border: 1px solid var(--border-color-hover);
    border-radius: 4px;
    background: var(--bg-input);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    white-space: nowrap;
`,bx=[{id:`ui`,label:`interface`,sample:`Yet Another File Manager`,variable:`--font-sans`,fallback:`Inter`},{id:`title`,label:`titles`,sample:`Overview · Settings`,variable:`--font-title`,fallback:`interface`},{id:`names`,label:`file_names`,sample:`holiday-photo.jpg`,variable:`--font-names`,fallback:`interface`},{id:`details`,label:`details_panel`,sample:`Size · Modified · Attributes`,variable:`--font-details`,fallback:`interface`},{id:`path`,label:`address_bar`,sample:`C:\\Users\\me\\Documents`,variable:`--font-path`,fallback:`monospace`},{id:`mono`,label:`monospace`,sample:`const answer = 42;`,variable:`--font-mono`,fallback:`JetBrains Mono`},{id:`preview`,label:`text_preview`,sample:`The quick brown fox jumps over the lazy dog.`,variable:`--font-preview`,fallback:`monospace`}];function xx(e){return`"${e.replaceAll(`"`,``)}"`}function Sx(e){let t=document.documentElement.style;for(let n of bx){let r=e?.[n.id]?.trim();r?t.setProperty(n.variable,`${xx(r)}, var(--font-cjk)`):t.removeProperty(n.variable)}}async function Cx(){return O.available?(await O.request(`app.fonts`)).fonts??[]:[]}function wx({deviceName:e,code:t,onAccept:n,onReject:r}){let i=D(),a=(0,V.useRef)(null);return(0,V.useEffect)(()=>{a.current?.focus();let e=e=>{e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[n,r]),(0,so.createPortal)((0,K.jsx)(Tx,{children:(0,K.jsxs)(Ex,{role:`alertdialog`,"aria-modal":`true`,children:[(0,K.jsxs)(Dx,{children:[(0,K.jsx)(ea,{size:15}),i(`pair_for_sharing`)]}),(0,K.jsx)(Ox,{children:i(`device_wants_to_pair_with_this_device_for_sharing_folders`,{device:e})}),(0,K.jsx)(kx,{children:t}),(0,K.jsx)(Ax,{children:i(`check_that_the_other_device_shows_the_same_code_before_accepting`)}),(0,K.jsxs)(jx,{children:[(0,K.jsx)(Mx,{onClick:r,type:`button`,children:i(`reject`)}),(0,K.jsx)(Nx,{onClick:n,ref:a,type:`button`,children:i(`accept`)})]})]})}),document.body)}var Tx=j.div`
    position: fixed;
    inset: 0;
    z-index: 4500;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.68);
    backdrop-filter: blur(6px);
    ${R}
`,Ex=j.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(420px, 92vw);
    padding: 18px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-elevated);
    box-shadow: var(--shadow-panel);
    ${Ve}
`,Dx=j.h2`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;

    svg {
        color: var(--accent-primary);
    }
`,Ox=j.p`
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.6;
`,kx=j.div`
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
`,Ax=j.p`
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,jx=j.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 4px;
`,Mx=j.button`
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
`,Nx=j(Mx)`
    border-color: transparent;
    background: var(--accent-primary);
    color: #fff;

    &:hover {
        background: var(--accent-primary);
        color: #fff;
        filter: brightness(1.08);
    }
`,Px=new Map;function Fx(e,t){let n=[],r=t;for(;r&&r!==e;){let e=r.parentElement;if(!e)return``;n.push(`${r.tagName}:${Array.prototype.indexOf.call(e.children,r)}`),r=e}return n.reverse().join(`/`)}function Ix(e,t){if(t.length===0)return null;let n=e;for(let e of t.split(`/`)){let[t,r]=e.split(`:`),i=n?.children[Number(r)];if(!i||i.tagName!==t)return null;n=i}return n instanceof HTMLElement?n:null}function Lx(e,t,n){if(!(t instanceof HTMLElement)||!e.contains(t))return;let r=Fx(e,t);if(r.length===0)return;let i=Px.get(n);i||(i=new Map,Px.set(n,i)),t.scrollTop===0&&t.scrollLeft===0?i.delete(r):i.set(r,{top:t.scrollTop,left:t.scrollLeft})}function Rx(e){Px.delete(e)}function zx(e,t){let n=Px.get(t);if(!n||n.size===0)return()=>void 0;let r=new Map(n),i=new Set,a=Date.now()+15e3,o=!1,s=()=>{o=!0;for(let e of i)window.clearTimeout(e);i.clear(),e.removeEventListener(`wheel`,s,!0),e.removeEventListener(`pointerdown`,s,!0),e.removeEventListener(`touchstart`,s,!0),e.removeEventListener(`keydown`,s,!0)},c=()=>{if(o)return;let t=!1;for(let[n,i]of r){let r=Ix(e,n);if(!r){t=!0;continue}let a=Math.max(0,r.scrollHeight-r.clientHeight),o=Math.min(i.top,a);Math.abs(r.scrollTop-o)>1&&(r.scrollTop=o),i.left>0&&(r.scrollLeft=i.left),a<i.top&&(t=!0)}if(t&&Date.now()<a){let e=window.setTimeout(()=>{i.delete(e),c()},250);i.add(e)}};return e.addEventListener(`wheel`,s,{capture:!0,passive:!0}),e.addEventListener(`pointerdown`,s,{capture:!0,passive:!0}),e.addEventListener(`touchstart`,s,{capture:!0,passive:!0}),e.addEventListener(`keydown`,s,!0),c(),s}var Bx=j.button`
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
`,Vx=j.span`
    width: 1px;
    height: 20px;
    margin: 0 3px;
    background: var(--border-color);
`,Hx=`modulepreload`,Ux=function(e){return`/`+e},Wx={},Gx=function(e){return e.pathname.endsWith(`.css`)},Kx=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},qx=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Ux(t,n);let r=s(t),i=Gx(r);return Kx(Wx,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:Hx,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Jx=(0,V.lazy)(()=>qx(()=>import(`./OverviewView-BeBZUbo7.js`).then(e=>e.n).then(e=>({default:e.OverviewView})),__vite__mapDeps([0,1,2,3,4,5,6]))),Yx=(0,V.lazy)(()=>qx(()=>import(`./SettingsView-B__ks7Zp.js`).then(e=>({default:e.SettingsView})),__vite__mapDeps([7,1,3,4,2,5]))),Xx=(0,V.lazy)(()=>qx(()=>import(`./GalleryView-DNtr7_62.js`).then(e=>e.n).then(e=>({default:e.GalleryView})),__vite__mapDeps([8,1,3,4,2]))),Zx=(0,V.lazy)(()=>qx(()=>import(`./RecycleView-Bqo8c9Fx.js`).then(e=>({default:e.RecycleView})),__vite__mapDeps([9,1,3,4,2,5]))),Qx=(0,V.lazy)(()=>qx(()=>import(`./HistoryView-CUc8gidE.js`).then(e=>({default:e.HistoryView})),__vite__mapDeps([10,1,3,4,2,6]))),$x=0,eS=new Set;function tS(e){eS.add(e),O.send({type:`app.navigate.done`,payload:{path:e}})}var nS=20,rS=[`#4f8cff`,`#a855f7`,`#ec4899`,`#ef4444`,`#f59e0b`,`#22c55e`,`#14b8a6`,`#94a3b8`],iS=[`blue`,`purple`,`pink`,`red`,`orange`,`yellow`,`green`,`teal`];function aS(){return`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}var oS=4e3,sS=2e4,cS=[{value:`0`,label:`auto`},{value:`932`,label:`japanese_cp932`},{value:`936`,label:`simplified_chinese_cp936`},{value:`950`,label:`traditional_chinese_cp950`},{value:`949`,label:`korean_cp949`},{value:`1252`,label:`western_cp1252`},{value:`1250`,label:`central_european_cp1250`},{value:`1251`,label:`cyrillic_cp1251`},{value:`1254`,label:`turkish_cp1254`},{value:`1253`,label:`greek_cp1253`},{value:`1256`,label:`arabic_cp1256`},{value:`1255`,label:`hebrew_cp1255`},{value:`1257`,label:`baltic_cp1257`},{value:`874`,label:`thai_cp874`},{value:`65001`,label:`utf_8`}];function lS(e){return e.history[e.index]??mp(`home`)}function uS(e){return hp(lS(e))??`files`}function dS(e){let t=lS(e);return hp(t)?``:e.listing?.path||t}function fS(e){let t=e.tabs.find(t=>t.id===e.activeId);return e.activePane!==`secondary`||!t?.splitWith||uS(t)!==`files`?e.activeId:e.tabs.find(e=>e.id===t.splitWith)?.id??e.activeId}function pS(e){return{x:Math.max(0,Math.min(e.x,window.innerWidth-320)),y:Math.max(38,Math.min(e.y,window.innerHeight-100))}}function mS(e,t){return{mode:e.view?.mode??t.mode,iconSize:e.view?.iconSize||t.iconSize||je().iconSize,gridSize:e.view?.gridSize||t.gridSize||je().gridSize,sort:e.view?.sort??je().sort,sortDescending:e.view?.sortDescending??je().sortDescending,columns:t.columns??je().columns??[]}}function hS(e=mp(`home`)){return $x+=1,{id:`tab-${$x}`,listing:null,loading:!hp(e),error:null,history:[e],index:0,fresh:!0,view:null}}function gS(e){return e instanceof Error?e.message:String(e)}function _S(e){let t=Il(e);if(t){if(t.path.length===0)return null;let e=t.path.split(`/`).slice(0,-1).join(`/`);return Ll(t.deviceId,t.shareId,e)}let n=e.replace(/[\\/]+$/,``);if(n.length===0)return null;let r=Math.max(n.lastIndexOf(`\\`),n.lastIndexOf(`/`));return r<0?null:r===2&&n[1]===`:`?`${n.slice(0,2)}\\`:n.slice(0,r)}function vS(e){let t=v(e),n=t.toLowerCase(),r=[`.tar.gz`,`.tar.bz2`,`.tar.xz`].find(e=>n.endsWith(e));if(r)return t.slice(0,-r.length);let i=t.lastIndexOf(`.`);return i>0?t.slice(0,i):t}function yS(e){return y(e)?Je(e):void 0}function bS(e,t){let n=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0);return b(e,t.entries.length,`k_1_item_size`,`count_items_size`,{size:h(n)})}function xS(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function SS(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function CS(){let e=D(),[t,r]=(0,V.useState)(()=>[hS()]),[o,c]=(0,V.useState)(()=>t[0].id),[u,d]=(0,V.useState)(()=>new Set([t[0].id])),f=(0,V.useRef)(t[0].id),[m,h]=(0,V.useState)([]),[C,w]=(0,V.useState)([]),[T,E]=(0,V.useState)(null),[k,ee]=(0,V.useState)(null),[j,re]=(0,V.useState)(null),[ie,ae]=(0,V.useState)(()=>{let e=Ua(`yafm.split.ratio`,.5);return e>=.2&&e<=.8?e:.5}),[le,ue]=(0,V.useState)([]),[fe,F]=(0,V.useState)([]),[ye,Se]=(0,V.useState)(null),[L,Ee]=(0,V.useState)(null),[De,Ae]=(0,V.useState)(null),Me=N(),Ne=rt(),[Pe,ze]=(0,V.useState)(null);(0,V.useEffect)(()=>(ot(e=>ze(e)),()=>ot(null)),[]),(0,V.useEffect)(()=>{if(!Pe)return;let t=null,n=!0;return Zt(Pe.move?`move`:`copy`,e(`copy_conflicts`)).then(e=>{n?t=e:Qt(e)},()=>void 0),()=>{n=!1,Qt(t)}},[Pe]);let[R,Be]=(0,V.useState)(hn),[Ve,Ue]=(0,V.useState)(0),[z,We]=(0,V.useState)(0),[Ge,Ke]=(0,V.useState)(0),[$e,et]=(0,V.useState)(hn),[it,at]=(0,V.useState)(0),[st,ct]=(0,V.useState)(0),[lt,ut]=(0,V.useState)(0),[ft,mt]=(0,V.useState)(0),ht=(0,V.useRef)(ft);ht.current=ft;let[gt,_t]=(0,V.useState)([]),[vt,yt]=(0,V.useState)(10),[B,bt]=(0,V.useState)(null),Et=ne(s(B?.themeMode)),Ot=(0,V.useMemo)(()=>(B?.favorites??[]).map(e=>i(e.path)),[B?.favorites]),[At,jt]=(0,V.useState)(0),[H,Nt]=(0,V.useState)(()=>tn()),[Pt,Ft]=(0,V.useState)(0),[It,Lt]=(0,V.useState)(0),[Rt,Bt]=(0,V.useState)(0),[Vt,U]=(0,V.useState)(!0),[Ht,Ut]=(0,V.useState)(()=>{let e=Ua(`yafm.preview.width`,320);return e>=220?e:320}),[Wt,Gt]=(0,V.useState)(null),[Kt,qt]=(0,V.useState)(null),[Jt,$t]=(0,V.useState)({kind:null,info:null}),[en,nn]=(0,V.useState)(`primary`),[rn,an]=(0,V.useState)(null),[cn,fn]=(0,V.useState)(null),[pn,gn]=(0,V.useState)(null),[_n,vn]=(0,V.useState)(null),[yn,bn]=(0,V.useState)(null),[xn,Sn]=(0,V.useState)({primary:0,secondary:0}),[Cn,Tn]=(0,V.useState)({primary:null,secondary:null}),[En,Dn]=(0,V.useState)(null),[On,kn]=(0,V.useState)([]),[An,Mn]=(0,V.useState)(!1),[Fn,In]=(0,V.useState)(null),Ln=(0,V.useRef)(null),[Rn,zn]=(0,V.useState)(null),[Bn,Vn]=(0,V.useState)(``),Hn=(0,V.useRef)([]),Un=(0,V.useRef)([]),[Wn,Gn]=(0,V.useState)([]),[Kn,qn]=(0,V.useState)([]),[Jn,Yn]=(0,V.useState)(!1),Xn=(0,V.useMemo)(()=>Jn?new Set(Kn.map(e=>e.path)):new Set,[Kn,Jn]),[Zn,Qn]=(0,V.useState)(!1),[$n,er]=(0,V.useState)([]),[tr,nr]=(0,V.useState)(null),rr=(0,V.useRef)(0),[ir,ar]=(0,V.useState)(()=>{let e=Ga(`yafm.tray.position`);return typeof e?.x==`number`&&typeof e?.y==`number`?pS({x:e.x,y:e.y}):pS({x:Math.max(20,window.innerWidth-340),y:110})}),or=(0,V.useCallback)(()=>{ar(e=>pS(e)),Qn(!0)},[]),q=t.find(e=>e.id===o)??t[0],J=uS(q),sr=lS(q),Y=dS(q),cr=J===`files`?q.listing?.parent??_S(Y):null,lr=q.splitWith?t.find(e=>e.id===q.splitWith):void 0,ur=J===`files`&&lr!==void 0,dr=lr?dS(lr):``,fr=lr?lr.listing?.parent??_S(dr):null,pr=ur&&lr&&en===`secondary`?lr:q,mr=B?.defaultView??je(),hr=mS(pr,mr);(0,V.useEffect)(()=>{g(B?.accentColor,B?.secondaryColor,Et)},[B?.accentColor,B?.secondaryColor,Et]),(0,V.useEffect)(()=>{Sx(B?.fonts)},[B?.fonts]),(0,V.useEffect)(()=>{l(B?.timeFormat,B?.timeFormatPattern),_(B?.relativeTime,B?.relativeTimeWindowMinutes)},[B?.timeFormat,B?.timeFormatPattern,B?.relativeTime,B?.relativeTimeWindowMinutes]),(0,V.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!B?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[B?.backgroundSource]),(0,V.useEffect)(()=>(ge(e=>new Promise(t=>{nr({id:++rr.current,prompt:e,resolve:t})})),()=>ge(null)),[]),(0,V.useEffect)(()=>{nn(`primary`)},[o]),(0,V.useEffect)(()=>{et(hn),ct(0),ut(0)},[J]),(0,V.useEffect)(()=>{ct(0)},[$e.query,$e.matchCase,$e.regex]),(0,V.useEffect)(()=>{ct(e=>lt===0?0:Math.min(e,lt-1))},[lt]);let gr=hr.columns.includes(`linkCount`),_r=(0,V.useMemo)(()=>{let e={},t=Js(B),n={};for(let[e,t]of Object.entries(B?.placeNames??{}))n[i(e)]=t;for(let t of le)e[i(t.path)]=t;for(let r of t)if(r.kind===`quick`&&r.id!==`quick`)for(let t of r.places??[]){let r=i(t),a=le.find(e=>i(e.path)===r);e[r]={name:n[r]??a?.name??(v(t)||t),path:t,kind:`folder`,icon:a?.icon??B?.placeIcons?.[t]??null}}return e},[le,B]),vr=(0,V.useMemo)(()=>({places:_r,useIcons:B?.systemIcons===!1}),[_r,B?.systemIcons]),yr=B?.defaultView?.showImages??je().showImages,br=B?.defaultView?.imageStripHeight??je().imageStripHeight,xr=J===`home`?(0,K.jsx)(zi,{size:13}):J===`settings`?(0,K.jsx)(ui,{size:13}):J===`recycle`?(0,K.jsx)(yi,{size:13}):J===`gallery`?(0,K.jsx)(Di,{size:13}):J===`history`?(0,K.jsx)(hi,{size:13}):void 0,Sr=R.open&&R.query.length>0,Cr=(0,V.useDeferredValue)(R),wr=(0,V.useMemo)(()=>Sr&&pr.listing?pr.listing.entries.filter(e=>wn(e.isDirectory?Pn(vr,e.fullPath,e.name):e.name,Cr)).map(e=>e.fullPath):[],[Sr,Cr,pr.listing,vr]);(0,V.useEffect)(()=>{Ue(0)},[R.query,R.matchCase,R.regex,pr.listing?.path]);let Tr=wr.length===0?-1:Math.min(Ve,wr.length-1);(0,V.useEffect)(()=>{d(e=>e.has(o)?e:new Set([o]))},[o]);let Er=(0,V.useRef)(null),Dr=(0,V.useRef)(pr.id);Dr.current=pr.id;let Or=pr.id,kr=lS(pr);(0,V.useEffect)(()=>{let e=Er.current;if(!e)return;let t=t=>Lx(e,t.target,Dr.current);return e.addEventListener(`scroll`,t,!0),()=>e.removeEventListener(`scroll`,t,!0)},[]);let Ar=(0,V.useRef)(null);(0,V.useEffect)(()=>{let e=Ar.current;Ar.current={id:Or,location:kr},e&&e.id===Or&&e.location!==kr&&Rx(Or)},[Or,kr]),(0,V.useEffect)(()=>{let e=Er.current;if(e)return zx(e,Or)},[Or,kr]);let jr=(0,V.useCallback)(()=>{Be(e=>({...e,open:!1,query:``})),Ue(0)},[]),Mr=(0,V.useCallback)(()=>{Be(e=>({...e,open:!0})),We(e=>e+1)},[]),Nr=(0,V.useCallback)(()=>{et(e=>({...e,open:!0})),at(e=>e+1)},[]),Pr=(0,V.useCallback)(()=>{et(hn),ct(0),ut(0)},[]),Fr=(0,V.useCallback)(e=>{ct(t=>lt===0?0:(Math.min(t,lt-1)+e+lt)%lt)},[lt]),Ir=(0,V.useCallback)(e=>{Be(t=>({...t,open:!0,query:t.open?t.query+e:e})),We(e=>e+1)},[]),Lr=(0,V.useCallback)(e=>{Ue(t=>wr.length===0?0:(Math.min(t,wr.length-1)+e+wr.length)%wr.length)},[wr.length]),X=(0,V.useRef)({tabs:t,activeId:o,activePane:en});X.current={tabs:t,activeId:o,activePane:en};let Rr=(0,V.useRef)(B);Rr.current=B;let zr=(0,V.useRef)(!1),Br=(0,V.useRef)([]),Vr=(0,V.useCallback)((e,t)=>{r(n=>n.map(n=>n.id===e?{...n,...t(n)}:n))},[]),Hr=(0,V.useRef)(new Map),Ur=(0,V.useCallback)(e=>{let t=(Hr.current.get(e)??0)+1;return Hr.current.set(e,t),()=>Hr.current.get(e)===t},[]),Wr=(0,V.useRef)(new Map),Gr=(0,V.useRef)(new Map),Kr=(0,V.useRef)(new Map),qr=(0,V.useCallback)((e,t)=>{let n=Kr.current.get(e);if(!n)return t;let r=!1,i=t.map(e=>e.isEncrypted==null&&n[e.name]===!0?(r=!0,{...e,isEncrypted:!0}):e);return r?i:t},[]),Jr=(0,V.useCallback)(e=>{let t=Wr.current.get(e.path),n=Gr.current.get(e.path),r=qr(e.path,e.entries);return!t&&!n?r===e.entries?e:{...e,entries:r}:{...e,entries:r,folderSizes:{...e.folderSizes,...t},counts:{...e.counts,...n}}},[qr]),Yr=(0,V.useCallback)((e,t)=>{O.available&&t&&e===fS(X.current)&&O.send({type:`fs.focus`,payload:{path:t}})},[]),Xr=(0,V.useCallback)(async(e,t,n)=>{if(!(t&&Fl(t)))try{let r=(await _e(t,gr)).listing;if(!n()||!r)return;Vr(e,e=>e.loading?{listing:Jr({...r,total:r.entries.length,signature:0}),view:r.view??null}:{})}catch{}},[gr,Vr,Jr]),Z=(0,V.useCallback)(async(e,t,r=!1)=>{let i=Ur(e);jr(),Yr(e,t);let a=!r||!X.current.tabs.find(t=>t.id===e)?.listing,o=!r&&t!==void 0;Vr(e,e=>{if(!o)return{listing:r?e.listing:null,loading:!0,error:null,fresh:r&&e.fresh};let i=e.history[e.index],a=i!==void 0&&n(i,t);return{listing:null,loading:!0,error:null,fresh:!1,history:a?e.history:[...e.history.slice(0,e.index+1),t],index:a?e.index:e.index+1}});try{a&&Xr(e,t,i);let n=t&&Fl(t)?await Rl(t):await Ye(t,!0,gr,ht.current,t?yS(t):void 0,e);if(!i())return;Vr(e,e=>({listing:Jr(n),view:n.view??null,loading:!1,fresh:!1,history:o?e.history.map((t,r)=>r===e.index?n.path:t):e.history,index:e.index})),!r&&!Fl(n.path)&&pe(n.path).then(()=>jt(e=>e+1))}catch(n){if(!i())return;let a=X.current.tabs.find(t=>t.id===e),o=t&&t.length>0?t:a?dS(a):``,s=_S(o),c=gS(n);if(o&&Qe(c)){let n=p(o),a=await Re(n,!!Je(n));if(a){we(n,a),i()&&Z(e,t,r);return}}Vr(e,e=>({listing:{path:o,parent:s,total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:c,...r?{}:{history:[...e.history.slice(0,e.index+1),o],index:e.index+1}}))}},[Ur,gr,Vr,Yr,jr,Xr,Jr]),Zr=(0,V.useRef)(new Set),Qr=(0,V.useCallback)(async e=>{let t=X.current.tabs.find(t=>t.id===e),r=t?.listing;if(!t||uS(t)!==`files`||!r)return;let i=r.entries.length;if(i<=0||i>=(r.total??0)||Q.current.has(e))return;let a=`${e}|${r.path}|${i}`;if(Zr.current.add(a))try{let t=await Le(r.path,i,r.view?.sort??`name`,r.view?.sortDescending??!1);Vr(e,e=>{let a=e.listing;return!a||!n(a.path,r.path)||a.entries.length!==i||a.view?.sort!==r.view?.sort?{}:{listing:{...a,entries:[...a.entries,...qr(a.path,t.entries)],total:t.total}}})}catch{}finally{Zr.current.delete(a)}},[qr,Vr]),Q=(0,V.useRef)(new Set),$r=(0,V.useCallback)(async e=>{let t=X.current.tabs.find(t=>t.id===e),r=t?.listing;if(t&&uS(t)===`files`&&r&&!(r.entries.length>=(r.total??0))&&Q.current.add(e))try{let t=[],i=r.entries.length,a=r.total??0;for(;i<a;){let e=await Le(r.path,i,r.view?.sort??`name`,r.view?.sortDescending??!1,void 0,Math.min(oS,Math.max(a-i,1)));if(e.entries.length===0)break;t.push(qr(r.path,e.entries)),i+=e.entries.length,a=e.total}if(t.length===0)return;Vr(e,e=>{let i=e.listing;return!i||!n(i.path,r.path)||i.entries.length!==r.entries.length?{}:{listing:{...i,entries:[...i.entries,...t.flat()],total:a}}})}catch{}finally{Q.current.delete(e)}},[qr,Vr]),[ei,ti]=(0,V.useState)(0),ni=(0,V.useCallback)(async e=>{let t=X.current.tabs.find(t=>t.id===e)?.listing?.entries.length??0;await $r(e),(X.current.tabs.find(t=>t.id===e)?.listing?.entries.length??0)>t&&ti(e=>e+1)},[$r]),ai=pr.id,fi=uS(pr),pi=pr.listing?.entries.length??0,mi=pr.listing?.total??0;(0,V.useEffect)(()=>{R.open&&R.query.length!==0&&(fi!==`files`||pi>=mi||$r(ai))},[R.open,R.query,ai,fi,pi,mi,$r]),(0,V.useEffect)(()=>{if(hr.mode!==`grid`||fi!==`files`||pi>=mi||mi>sS||Fl(pr.listing?.path??``))return;let e=window.setTimeout(()=>void $r(ai),300);return()=>window.clearTimeout(e)},[hr.mode,ai,fi,pi,mi,$r,pr.listing?.path]);let gi=(0,V.useCallback)((e,t)=>{let n=gp(t);n&&(hp(n)?(jr(),Ur(e),Vr(e,e=>({listing:null,loading:!1,error:null,fresh:!1,history:[...e.history.slice(0,e.index+1),n],index:e.index+1}))):Z(e,n))},[Ur,Z,Vr,jr]),_i=(0,V.useCallback)(async(e,t,n)=>{if(jr(),hp(t)){Ur(e),Vr(e,()=>({index:n,listing:null,loading:!1,error:null}));return}let r=Ur(e);Yr(e,t),Vr(e,()=>({index:n,listing:null,loading:!0,error:null}));try{Fl(t)||Xr(e,t,r);let n=Fl(t)?await Rl(t):await Ye(t,!0,gr,ht.current,yS(t),e);if(!r())return;Vr(e,()=>({listing:Jr(n),view:n.view??null,loading:!1}))}catch(i){if(!r())return;let a=gS(i);if(Qe(a)){let i=p(t),a=await Re(i,!!Je(i));if(a){we(i,a),r()&&_i(e,t,n);return}}Vr(e,()=>({listing:{path:t,parent:_S(t),total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:gS(i)}))}},[Ur,gr,Vr,Yr,jr,Xr,Jr]),vi=(0,V.useCallback)((e,t=!0,n=!0)=>{let{tabs:i,activeId:a}=X.current,o=(n?i.find(e=>e.id===a&&!e.hidden):void 0)?.group,s={...hS(e??mp(`home`)),group:o};return r(e=>{if(!o||!e.some(e=>e.group===o))return[...e,s];let t=e.reduce((e,t,n)=>t.group===o?n:e,-1),n=[...e];return n.splice(t+1,0,s),n}),t&&c(s.id),e&&!hp(e)&&Z(s.id,e),s.id},[Z]),bi=(0,V.useCallback)(e=>{for(let t of X.current.tabs)uS(t)===`files`&&n(dS(t),e)&&Z(t.id,e,!0)},[Z]),Si=(0,V.useCallback)((e,t)=>{let r=v(t);for(let i of X.current.tabs)i.listing?.entries.some(t=>n(t.fullPath,e))&&Vr(i.id,i=>{let a=i.listing;if(!a)return{};let o=a.entries.map(i=>n(i.fullPath,e)?{...i,name:r,fullPath:t}:i);return{listing:{...a,entries:o,signature:a.signature+1}}})},[Vr]),Ci=(0,V.useRef)([]);(0,V.useEffect)(()=>{let e=new Set;for(let n of t){let t=n.listing?.path??n.history[n.index]??``;t&&y(t)&&e.add(i(p(t)))}let n=Ci.current.filter(t=>!e.has(t));Ci.current=[...e],n.length>0&&me(n)},[t]);let wi=(0,V.useCallback)((e,t=!1)=>{t?vi(mp(e)):gi(X.current.activeId,mp(e))},[vi,gi]),Ti=(0,V.useCallback)(()=>{let e=Ln.current;if(!e)return;let t=e.querySelector(`[data-sidebar-active="true"]`),n=e.querySelector(`button:not([disabled])`);(t??n)?.focus()},[]),Ei=(0,V.useCallback)(e=>{let{tabs:t,activeId:n}=X.current,i=new Set(e);for(let e of t)i.has(e.id)&&e.splitWith&&i.add(e.splitWith);let a=t.filter(e=>i.has(e.id));if(a.length===0)return;let o=!1;for(let e of a)e.hidden||(o=!0,Un.current.push(lS(e)),Un.current.length>nS&&Un.current.shift());o&&Gn([...Un.current]);let s=t.filter(e=>!i.has(e.id));if(s.length===0){let e=hS();r([e]),c(e.id);return}let l=Math.max(t.findIndex(t=>t.id===e[0]),0);r(s),i.has(n)&&c(s[Math.min(l,s.length-1)].id)},[]),Oi=(0,V.useCallback)(e=>Ei([e]),[Ei]),ki=(0,V.useCallback)(()=>{let e=Un.current.pop();if(!e)return;Gn([...Un.current]);let t={...hS(e),fresh:!1};r(e=>[...e,t]),c(t.id),uS(t)===`files`&&Z(t.id,dS(t))},[Z]),ji=(0,V.useCallback)(e=>{let t=Un.current,n=t[e];if(!n)return;t.splice(e,1),Gn([...t]);let i={...hS(n),fresh:!1};r(e=>[...e,i]),c(i.id),uS(i)===`files`&&Z(i.id,dS(i))},[Z]),Mi=(0,V.useCallback)(e=>{let t=X.current.tabs.find(t=>t.id===e);if(!t)return;let n={...hS(lS(t)),history:[...t.history],index:t.index,fresh:!1,view:t.view,pinned:t.pinned,group:t.group};r(t=>{let r=t.findIndex(t=>t.id===e);return r<0?[...t,n]:[...t.slice(0,r+1),n,...t.slice(r+1)]}),c(n.id),uS(n)===`files`&&Z(n.id,dS(n),!0)},[Z]),Ni=(e,t)=>{if(t.ctrlKey||t.metaKey)d(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n.size===0&&n.add(e),n}),f.current=e;else{if(t.shiftKey&&f.current){let t=X.current.tabs.filter(e=>!e.hidden).map(e=>e.id),n=t.indexOf(f.current),r=t.indexOf(e);if(n>=0&&r>=0){d(new Set(t.slice(Math.min(n,r),Math.max(n,r)+1))),c(e);return}}d(new Set([e])),f.current=e,c(e)}},Pi=(0,V.useCallback)((e,t)=>{r(n=>{let r=new Set(e),i=n.map(e=>r.has(e.id)?{...e,pinned:t,group:t?void 0:e.group}:e);if(!t)return i;let a=i.filter(e=>r.has(e.id));if(a.length===0)return n;let o=i.filter(e=>!r.has(e.id)),s=o.reduce((e,t,n)=>t.pinned?n:e,-1);return[...o.slice(0,s+1),...a,...o.slice(s+1)]})},[]),Fi=(t,n)=>{let r={id:aS(),name:t.trim()||e(`group`),color:n??rS[m.length%rS.length],collapsed:!1};return h(e=>[...e,r]),r},Ii=(e,t)=>{r(n=>{let r=new Set(e),i=n.filter(e=>r.has(e.id));if(i.length===0)return n;let a=n.filter(e=>!r.has(e.id)),o=i.map(e=>({...e,group:t??void 0,pinned:!t&&e.pinned})),s=n.findIndex(e=>r.has(e.id)),c=n.slice(0,s).filter(e=>!r.has(e.id)).length,l=t?a.reduce((e,n,r)=>n.group===t?r:e,-1):-1,u=l>=0?l+1:c;return[...a.slice(0,u),...o,...a.slice(u)]})},Li=(e,t)=>h(n=>n.map(n=>n.id===e?{...n,name:t.trim()||n.name}:n)),Ri=(e,t)=>h(n=>n.map(n=>n.id===e?{...n,color:t}:n)),Vi=e=>{h(t=>t.map(t=>t.id===e?{...t,collapsed:!t.collapsed}:t))},Hi=e=>{h(t=>t.filter(t=>t.id!==e)),r(t=>t.map(t=>t.group===e?{...t,group:void 0}:t))},Ui=e=>{let t=X.current.tabs.filter(t=>t.group===e);h(t=>t.filter(t=>t.id!==e)),t.length>0&&Ei(t.map(e=>e.id))},Wi=e=>{let t=m.find(t=>t.id===e);if(!t)return;let n=X.current.tabs.filter(t=>t.group===e&&!t.hidden);if(n.length===0)return;let i={id:aS(),name:t.name,color:t.color,collapsed:!1},a=n.map(e=>({...hS(lS(e)),history:[...e.history],index:e.index,fresh:!1,view:e.view,group:i.id}));h(e=>[...e,i]),r(t=>{let n=t.reduce((t,n,r)=>n.group===e?r:t,-1),r=[...t];return r.splice(n+1,0,...a),r}),c(a[0].id);for(let e of a)uS(e)===`files`&&Z(e.id,dS(e),!0)},Gi=e=>{let t=m.find(t=>t.id===e);if(!t)return;let n=X.current.tabs.filter(t=>t.group===e&&!t.hidden);n.length!==0&&(w(e=>[...e,{name:t.name,color:t.color,tabs:n.map(lS)}]),h(t=>t.filter(t=>t.id!==e)),Ei(n.map(e=>e.id)))},Ki=e=>{let t=C[e];if(!t)return;let n={id:aS(),name:t.name,color:t.color,collapsed:!1},i=t.tabs.map(e=>({...hS(e),fresh:!1,group:n.id}));if(i.length!==0){h(e=>[...e,n]),r(e=>[...e,...i]),w(t=>t.filter((t,n)=>n!==e)),c(i[0].id);for(let e of i){if(uS(e)!==`files`)continue;let t=dS(e);Z(e.id,t,!0),hp(t)||pe(t).then(()=>jt(e=>e+1))}}},qi=(e,t)=>{if(!C[e]||t.length===0)return;let n=new Set(t),r=X.current.tabs.filter(e=>n.has(e.id)&&!e.hidden).map(lS);r.length!==0&&(w(t=>t.map((t,n)=>n===e?{...t,tabs:[...t.tabs,...r]}:t)),Ei(t))},Ji=e=>{let t={...hS(),group:e};r(n=>{let r=n.reduce((t,n,r)=>n.group===e?r:t,-1),i=[...n];return i.splice(r+1,0,t),i}),h(t=>t.map(t=>t.id===e?{...t,collapsed:!1}:t)),c(t.id)},Yi=(e,t,n=!1)=>{r(r=>{let i=r.filter(t=>t.group===e),a=r.find(e=>e.id===t);if(i.length===0||!a||a.group===e)return r;let o=r.filter(t=>t.group!==e),s=o.findIndex(e=>e.id===t);if(s<0)return r;let c=n?s+1:s;return[...o.slice(0,c),...i,...o.slice(c)]})},Xi=e=>{r(t=>{let n=t.find(t=>t.id===e);return n?[...t.filter(t=>t.id!==e),n]:t})},Zi=e=>{r(t=>{let n=t.filter(t=>t.group===e);return n.length===0?t:[...t.filter(t=>t.group!==e),...n]})},Qi=(e,t)=>{let n=k;ee(null),n&&(n.kind===`rename-group`?Li(n.group,e):Ii(n.tabs,Fi(e,t).id))},$i=n=>{let r=t.filter(e=>!e.hidden),i=r.find(e=>e.id===n);if(!i)return[];let a=r.filter(e=>u.has(e.id)).map(e=>e.id),o=a.includes(n)&&a.length>1?a:[n],s=o.length>1,c=o.every(e=>r.find(t=>t.id===e)?.pinned),l=o.filter(e=>r.find(t=>t.id===e)?.group),d=[{label:e(`new_group`),icon:(0,K.jsx)(oi,{size:14}),onSelect:()=>ee({kind:`new-group`,tabs:o})},...m.map(e=>({label:e.name,icon:(0,K.jsx)(ES,{style:{background:e.color}}),checked:o.every(t=>r.find(e=>e.id===t)?.group===e.id),onSelect:()=>Ii(o,e.id)}))];l.length>0&&d.push({label:e(`remove_from_group`),icon:(0,K.jsx)(xi,{size:14}),separatorBefore:!0,onSelect:()=>Ii(o,null)}),C.forEach((t,n)=>{d.push({label:`${t.name} (${t.tabs.length})`,icon:(0,K.jsx)(DS,{$color:t.color}),onSelect:()=>qi(n,o),...n===0?{group:e(`saved_groups`)}:{}})});let f=[];return s||f.push({label:e(`duplicate`),icon:(0,K.jsx)(oa,{size:14}),onSelect:()=>Mi(i.id)}),f.push({label:s?`${e(c?`unpin_tabs`:`pin_tabs`)} (${o.length})`:i.pinned?e(`unpin_tab`):e(`pin_tab`),icon:(0,K.jsx)(di,{size:14}),onSelect:()=>Pi(o,!c)}),f.push({label:e(`group`),icon:(0,K.jsx)(ta,{size:16}),children:d,onSelect:()=>void 0}),f.push({label:s?`${e(`close_tabs`)} (${o.length})`:e(`close_tab`),icon:(0,K.jsx)(xi,{size:14}),separatorBefore:!0,danger:!0,onSelect:()=>{for(let e of o)Oi(e)}}),f},ea=(e,t,n)=>{u.has(e)||(d(new Set([e])),f.current=e),E({x:t,y:n,tab:e})},ra=t=>{let n=m.find(e=>e.id===t);return n?[{label:e(`new_tab_in_group`),icon:(0,K.jsx)(oi,{size:14}),onSelect:()=>Ji(n.id)},{label:e(`duplicate_group`),icon:(0,K.jsx)(oa,{size:14}),onSelect:()=>Wi(n.id)},{label:e(`save_group`),icon:(0,K.jsx)(Ai,{size:14}),onSelect:()=>Gi(n.id)},{label:e(`rename_group`),icon:(0,K.jsx)(Bi,{size:14}),separatorBefore:!0,onSelect:()=>ee({kind:`rename-group`,group:n.id,value:n.name})},{label:n.collapsed?e(`expand_group`):e(`collapse_group`),icon:(0,K.jsx)(li,{size:12}),onSelect:()=>Vi(n.id)},{label:e(`color`),icon:(0,K.jsx)(ha,{size:16}),children:rS.map((t,r)=>({label:e(iS[r]),icon:(0,K.jsx)(ES,{style:{background:t}}),checked:n.color===t,onSelect:()=>Ri(n.id,t)})),onSelect:()=>void 0},{label:e(`ungroup`),icon:(0,K.jsx)(xi,{size:14}),separatorBefore:!0,onSelect:()=>Hi(n.id)},{label:e(`delete_group`),icon:(0,K.jsx)(yi,{size:14}),danger:!0,onSelect:()=>Ui(n.id)}]:[]},ia=(0,V.useCallback)((e,t=!1)=>{t?vi(e):gi(fS(X.current),e??mp(`home`))},[gi,vi]),aa=(0,V.useCallback)(e=>{let{tabs:t,activeId:n}=X.current,r=t.filter(e=>!e.hidden);if(r.length<2)return;let i=(Math.max(r.findIndex(e=>e.id===n),0)+e+r.length)%r.length;c(r[i].id)},[]),sa=(0,V.useCallback)(()=>{let{tabs:e,activeId:t}=X.current,n=e.find(e=>e.id===t);if(!n||uS(n)!==`files`)return;let i=n.splitWith?e.find(e=>e.id===n.splitWith):void 0;if(i){r(e=>e.filter(e=>e.id!==i.id)),Vr(t,()=>({splitWith:void 0})),nn(`primary`);return}let a=dS(n),o={...hS(a),hidden:!0};r(e=>[...e,o]),Vr(t,()=>({splitWith:o.id})),Z(o.id,a),nn(`primary`)},[Z,Vr]),ca=(0,V.useCallback)(e=>{Ut(e),Wa(`yafm.preview.width`,e)},[]),la=(0,V.useCallback)((e,t,n)=>$t(r=>r.kind===e&&r.info?.path===t?.path&&r.info?.modified===t?.modified&&r.info?.name===t?.name&&r.note===n?r:{kind:e,info:t,note:n}),[]),ua=(0,V.useCallback)((e,t)=>la(`gallery`,e,t),[la]),da=(0,V.useCallback)((e,t)=>la(`recycle`,e,t),[la]),fa=ur?en===`secondary`?Kt??Wt:Wt??Kt:Wt,ga=ur&&en===`secondary`?xn.secondary:xn.primary,_a=J===`files`?fa:Jt.kind===J?Jt.info:null,va=J===`files`?ga>1?b(e,ga,`k_1_item_selected`,`count_items_selected`):void 0:Jt.kind===J?Jt.note:void 0,ya=(0,V.useMemo)(()=>J===`files`&&q.listing?bS(e,q.listing):Bn,[J,q.listing,e,Bn]),ba=J===`files`?q.listing?.git??null:null,xa=(0,V.useRef)(null),Sa=e=>{e.preventDefault();let t=xa.current?.getBoundingClientRect();if(!t)return;let n=Math.max(t.width-7,1),r=e=>{let r=Math.min(Math.max((e.clientX-t.left)/n,.2),.8);ae(r),Wa(`yafm.split.ratio`,r)},i=()=>{window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i)};window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i)},Ca=(e,t,n)=>{t&&an({x:e.clientX,y:e.clientY,directory:t,refresh:n})},wa=(0,V.useCallback)((e,t)=>{Sn(n=>n[e]===t?n:{...n,[e]:t})},[]),Ta=(0,V.useCallback)(e=>wa(`primary`,e),[wa]),Ea=(0,V.useCallback)(e=>wa(`secondary`,e),[wa]),Da=(e,t)=>{xn[e]!==0&&Tn(n=>({...n,[e]:{token:(n[e]?.token??0)+1,x:t.clientX,y:t.clientY}}))},Oa=async(e,t=!1)=>{let n=rn;if(an(null),!n)return;let r=e===null?await xt(n.directory,t):await wt(n.directory,e);if(!r.ok||r.path===null)return;let i=r.path;jr(),Dn(e=>({directory:n.directory,path:i,token:(e?.token??0)+1})),n.refresh()},ka=(0,V.useCallback)(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===fS(X.current));t&&t.index>0&&_i(t.id,t.history[t.index-1],t.index-1)},[_i]),Aa=(0,V.useCallback)(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===fS(X.current));t&&t.index<t.history.length-1&&_i(t.id,t.history[t.index+1],t.index+1)},[_i]),ja=(0,V.useCallback)(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===fS(X.current));t&&uS(t)===`files`&&t.listing?.parent&&ia(t.listing.parent)},[ia]),Ma=(0,V.useRef)(null),Na=(0,V.useCallback)(()=>{for(let e of X.current.tabs)e.listing&&Z(e.id,e.listing.path,!0)},[Z]),Pa=(0,V.useCallback)(e=>{e.length!==0&&(er(t=>{let n=new Set(t.map(e=>e.path)),r=e.filter(e=>!n.has(e.path)&&(n.add(e.path),!0));return r.length>0?[...t,...r]:t}),or())},[or]),Fa=(0,V.useCallback)(async e=>{let t=await pt(e);t.length!==0&&Pa(t.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory})))},[Pa]),Ia=(0,V.useCallback)(e=>{let t=new Set(e);er(e=>e.filter(e=>!t.has(e.path)))},[]),La=(0,V.useCallback)(async e=>{let t=Rr.current;if(!t)return;let n=await pt(e);if(n.length===0)return;let r=new Set((t.favorites??[]).map(e=>i(e.path))),a=n.filter(e=>!r.has(i(e.path))).map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}));if(a.length===0)return;let o={...t,favorites:[...t.favorites??[],...a]};bt(o),await Oe(o),Ft(e=>e+1)},[]),Ra=(0,V.useCallback)(async e=>{let t=Rr.current;if(!t)return;let n=new Set(e.map(i)),r=(t.favorites??[]).filter(e=>!n.has(i(e.path)));if(r.length===(t.favorites??[]).length)return;let a={...t,favorites:r};bt(a),await Oe(a),Ft(e=>e+1)},[]),za=(0,V.useCallback)(()=>er([]),[]),Ba=(0,V.useRef)(-1),Va=(0,V.useCallback)(e=>{qn(e.entries.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}))),Yn(e.move),e.entries.length>0&&or()},[or]),Ha=(0,V.useCallback)(async()=>{if(O.available)try{let e=await Ct();Ba.current=e.sequence,Va(e)}catch{}},[Va]),qa=(0,V.useCallback)(async e=>{e.length!==0&&await Tt(e,!1)&&await Ha()},[Ha]),Ya=(0,V.useRef)($n);Ya.current=$n;let Xa=(0,V.useRef)(Zn);Xa.current=Zn;let Za=(0,V.useRef)(!1);(0,V.useEffect)(()=>{let e=B?.trayAutoShow??P().trayAutoShow,t=t=>{e&&$c(t)&&(Xa.current||(Za.current=!0),or())},n=e=>t(e.dataTransfer),r=e=>t(e.dataTransfer),i=()=>{Za.current&&window.setTimeout(()=>{Za.current&&Ya.current.length===0&&Qn(!1),Za.current=!1},300)},a=()=>i(),o=()=>i(),s=e=>{e.relatedTarget===null&&i()};return window.addEventListener(`dragstart`,n),window.addEventListener(`dragenter`,r),window.addEventListener(`drop`,a),window.addEventListener(`dragend`,o),document.addEventListener(`dragleave`,s),()=>{window.removeEventListener(`dragstart`,n),window.removeEventListener(`dragenter`,r),window.removeEventListener(`drop`,a),window.removeEventListener(`dragend`,o),document.removeEventListener(`dragleave`,s)}},[or,B?.trayAutoShow]),(0,V.useEffect)(()=>{let e=()=>ar(e=>pS(e));return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]);let Qa=(0,V.useCallback)(async()=>{let e=Ya.current;if(e.length>0){let t=await pt(e.map(e=>e.path)),n=new Set(t.filter(e=>e.exists).map(e=>e.path));er(e=>e.filter(e=>n.has(e.path)))}await Ha()},[Ha]),$a=(0,V.useCallback)(()=>{Qa(),Bt(e=>e+1),Na()},[Qa,Na]),eo=(0,V.useCallback)(e=>{let t=pS(e);ar(t),Ka(`yafm.tray.position`,t)},[]),to=(0,V.useCallback)(()=>{Za.current=!1,Zn?Qn(!1):or()},[or,Zn]),no=(0,V.useCallback)(async(t,n,r)=>{let i=await nt(t,n,r);i.cancelled||(i.ok?(r&&Ia(t),Bt(e=>e+1),Na(),Ha()):ke(i.error??e(`the_files_could_not_be_transferred`)))},[Na,Ha,Ia]);(0,V.useEffect)(()=>{if(!O.available)return;let e=!1,t=!1,n=!1,r=async()=>{if(e)t=!0;else{e=!0;try{let e=await Yt(),t=n&&e.some(e=>{let t=Hn.current.find(t=>t.id===e.id);return!t||t.state!==e.state});Hn.current=e,kn(e),t&&Mn(!0),n=!0}catch{}finally{e=!1,t&&(t=!1,r())}}};return r(),O.on(e=>{e.type===`app.tasks.changed`&&r()})},[]);let ro=(0,V.useCallback)(()=>{Xt().then(()=>Yt().then(e=>{Hn.current=e,kn(e)},()=>void 0))},[]);(0,V.useEffect)(()=>{if(!O.available)return;let e=!0,t=async()=>{if(document.hasFocus())try{let t=await Ct();if(!e||t.sequence===Ba.current)return;Ba.current=t.sequence,Va(t)}catch{}},n=()=>void t(),r=window.setInterval(()=>void t(),1500);return window.addEventListener(`focus`,n),t(),()=>{e=!1,window.clearInterval(r),window.removeEventListener(`focus`,n)}},[Va]);let io=(0,V.useCallback)(async e=>{let t=e?await tt():await Mt();t.ok?(Bt(e=>e+1),Na()):t.error&&!t.error.startsWith(`Nothing to`)&&ke(t.error)},[Na]),ao=(0,V.useRef)(gr);(0,V.useEffect)(()=>{ao.current!==gr&&(ao.current=gr,Na())},[gr,Na]);let oo=(0,V.useCallback)((e,t)=>{let{tabs:n}=X.current,r=n.find(t=>t.id===e);if(!r||uS(r)!==`files`)return;let i=dS(r),a=Rr.current?.defaultView??je(),o={mode:r.view?.mode??a.mode,iconSize:r.view?.iconSize||a.iconSize||je().iconSize,gridSize:r.view?.gridSize||a.gridSize||je().gridSize,sort:r.view?.sort??je().sort,sortDescending:r.view?.sortDescending??je().sortDescending,...t};Vr(e,()=>({view:o})),Ma.current!==null&&window.clearTimeout(Ma.current),Ma.current=window.setTimeout(()=>{Ma.current=null,ce(i,o)},250)},[Vr]),so=(0,V.useCallback)(e=>{oo(fS(X.current),e)},[oo]),co=(0,V.useCallback)(e=>{let t=Rr.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??je(),columns:e}};bt(n),Oe(n)},[]),uo=(0,V.useCallback)(e=>{let t=Rr.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??je(),showImages:e}};bt(n),Oe(n)},[]),fo=(0,V.useCallback)(e=>{let t=Rr.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??je(),imageStripHeight:e}};bt(n),Oe(n)},[]),po=(0,V.useCallback)((e,t,n,r)=>{let i=X.current.tabs.find(t=>t.id===e);if(!i||uS(i)!==`files`||!i.listing)return;let a=dS(i),o=r?{...i.listing.tagColors,...r}:i.listing.tagColors,s=[...new Set([...i.listing.allTags,...n,...Object.keys(o)])].sort((e,t)=>e.localeCompare(t));Vr(e,e=>e.listing?{listing:{...e.listing,tags:{...e.listing.tags,[t]:n},tagColors:o,allTags:s}}:e),I(a,t,n,r)},[Vr]),mo=(0,V.useCallback)((e,t)=>{let n=X.current.tabs.find(t=>t.id===e);if(!n)return;let r=mS(n,Rr.current?.defaultView??je());oo(e,{sort:t,sortDescending:r.sort===t&&!r.sortDescending}),Z(e,dS(n),!0)},[oo,Z]),ho=(0,V.useCallback)((e,t,n=!1)=>{r(r=>{let i=r.findIndex(t=>t.id===e);if(i<0||e===t)return r;let a=r[i],o=r.filter((e,t)=>t!==i),s=o.findIndex(e=>e.id===t);return s<0?r:(o.splice(n?s+1:s,0,a),o)})},[]),go=(0,V.useCallback)(()=>{se().then(ue,()=>ue([]))},[]),_o=(0,V.useCallback)(e=>{w(e.savedTabGroups??[]);let t=(e.openTabs??[]).map(gp).filter(e=>e!==null);if(t.length===0)return!1;let n=new Set(e.pinnedTabs??[]),i=t.map((t,r)=>e.restoreTabs||n.has(r));if(!i.some(Boolean))return!1;let a=t.map((e,t)=>t).filter(e=>i[e]),o=a.map(e=>({...hS(t[e]),fresh:!1,pinned:n.has(e)})),s=new Map(a.map((e,t)=>[e,t])),l=[];for(let t of e.tabGroups??[]){let e=t.tabs.map(e=>s.get(e)).filter(e=>e!==void 0&&!o[e].pinned);if(e.length!==0){l.push({id:t.id,name:t.name,color:t.color,collapsed:t.collapsed});for(let n of e)o[n]={...o[n],group:t.id}}}r(o),h(l);let u=Math.min(Math.max(s.get(e.activeTab??0)??0,0),o.length-1),d=o[u].group;if(d&&l.some(e=>e.id===d&&e.collapsed)){let e=o.findIndex(e=>!e.group||!l.some(t=>t.id===e.group&&t.collapsed));e>=0&&(u=e)}c(o[u].id);let f=o[u];return(uS(f)===`files`?Z(f.id,dS(f),!0):Promise.resolve()).then(()=>{for(let e of o)e!==f&&uS(e)===`files`&&Z(e.id,dS(e),!0)}),!0},[Z]),vo=(0,V.useCallback)(e=>{let t=Br.current;if(Br.current=[],t.length===0)return;let n=t.filter(e=>!eS.has(e));for(let e of t)n.includes(e)||tS(e);if(n.length===0)return;let{tabs:r}=X.current;if(!e&&r.length===1&&r[0].fresh){gi(r[0].id,n[0]),tS(n[0]);for(let e of n.slice(1))vi(e,!0,!1),tS(e);return}let i=n.map(e=>{let t=vi(e,!0,!1);return tS(e),t}).at(-1);i&&setTimeout(()=>c(i),0)},[vi,gi]),yo=(0,V.useCallback)(()=>{be().then(e=>{bt(e),yt(e.recentLimit);let t=on(e.shortcuts);Nt(t),ln(sn(t,`openInNewTab`)),Ft(e=>e+1),zr.current||(zr.current=!0,vo(_o(e)))},()=>{yt(10),zr.current=!0,vo(!1)})},[vo,_o]),bo=(0,V.useCallback)(()=>{Ie().then(_t,()=>_t([]))},[]),xo=(0,V.useCallback)(()=>{de().then(F,()=>F([]))},[]),Co=t.filter(e=>!e.hidden),wo=Co.map(lS),Eo=Math.max(Co.findIndex(e=>e.id===o),0),Do=Co.map((e,t)=>e.pinned?t:-1).filter(e=>e>=0),Oo=m.map(e=>({id:e.id,name:e.name,color:e.color,collapsed:e.collapsed,tabs:Co.map((t,n)=>t.group===e.id?n:-1).filter(e=>e>=0)})).filter(e=>e.tabs.length>0),ko=JSON.stringify([wo,Eo,Do,Oo,C]);(0,V.useEffect)(()=>{if(!B)return;let e=(B.pinnedTabs?.length??0)>0||(B.tabGroups?.length??0)>0||(B.savedTabGroups?.length??0)>0;if(!B.restoreTabs&&!e&&Do.length===0&&Oo.length===0&&C.length===0)return;let t=setTimeout(()=>void oe(wo,Eo,Do,Oo,C),700);return()=>clearTimeout(t)},[ko,B?.restoreTabs]),(0,V.useEffect)(()=>{let{tabs:e,activeId:t}=X.current,n=e.find(e=>e.id===t);n&&n.fresh&&uS(n)===`files`&&Z(n.id,dS(n),!0),go(),yo(),xo(),M().then(Se,()=>Se(null))},[Z,go,yo,xo]),(0,V.useEffect)(()=>{if(te().then(Ee,()=>Ee(null)),O.available)return zt(`update.checked`,()=>{te().then(Ee,()=>Ee(null))})},[]),(0,V.useEffect)(()=>{if(!O.available)return;let t=zt(`share.pair.request`,e=>{e.requestId&&e.code&&re({requestId:e.requestId,deviceName:e.deviceName??``,code:e.code})}),n=zt(`share.pair.code`,t=>{t.code&&ke(e(`pairing_code_code`,{code:t.code}))}),r=zt(`share.pair.result`,t=>{t.ok===!1&&ke(t.error??e(`pairing_failed`))});return()=>{t(),n(),r()}},[e]),(0,V.useEffect)(()=>{let e=setInterval(xo,3e4);return()=>clearInterval(e)},[xo]),(0,V.useEffect)(()=>{J===`home`&&(bo(),xo())},[J,q.id,bo,xo]),(0,V.useEffect)(()=>{if(O.available)return zt(`fs.archive.encrypted`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;Fe(t).then(e=>{Object.keys(e).length!==0&&(SS(Kr.current,t,e),r(n=>n.some(e=>e.listing?.path===t)?n.map(n=>{if(n.listing?.path!==t)return n;let r=!1,i=n.listing.entries.map(t=>t.isEncrypted||e[t.name]!==!0?t:(r=!0,{...t,isEncrypted:!0}));return r?{...n,listing:{...n.listing,entries:i}}:n}):n))},()=>void 0)})},[]),(0,V.useEffect)(()=>{if(!O.available)return;let e=O.on(e=>{e.type===`app.resume`&&window.setTimeout(()=>O.send({type:`app.ready`}),200)});return O.send({type:`app.ready`}),e},[]),(0,V.useEffect)(()=>{if(O.available)return zt(`app.navigate`,e=>{if(typeof e?.path!=`string`)return;let t=e.path,{tabs:n}=X.current,r=e.startup===!0;r&&eS.has(t)?tS(t):r&&!zr.current?Br.current.includes(t)||Br.current.push(t):(r&&n.length===1&&n[0].fresh?gi(n[0].id,t):hp(t)?gi(fS(X.current),t):vi(t,!0,!1),r&&tS(t))})},[gi,vi]),(0,V.useEffect)(()=>{if(O.available)return zt(`fs.measure`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;He(t).then(({sizes:e,counts:n})=>{Object.keys(e).length>0&&(xS(Wr.current,t,e),r(n=>n.some(e=>e.listing?.path===t)?n.map(n=>n.listing?.path===t?{...n,listing:{...n.listing,folderSizes:{...n.listing.folderSizes,...e}}}:n):n)),Object.keys(n).length>0&&(xS(Gr.current,t,n),r(e=>e.some(e=>e.listing?.path===t)?e.map(e=>e.listing?.path===t?{...e,listing:{...e.listing,counts:{...e.listing.counts,...n}}}:e):e))},()=>void 0)})},[]),(0,V.useEffect)(()=>{let e=e=>{if(mn(e.target))return;if(e.key===`BrowserBack`){e.preventDefault(),ka();return}if(e.key===`BrowserForward`){e.preventDefault(),Aa();return}if(e.key===`Escape`&&R.open){e.preventDefault(),jr();return}let t=dn(e);if(W(H,`closeTab`,t)&&(e.preventDefault(),Oi(fS(X.current))),W(H,`newTab`,t)&&(e.preventDefault(),vi()),W(H,`reopenTab`,t)&&(e.preventDefault(),ki()),W(H,`goBack`,t)&&(e.preventDefault(),ka()),W(H,`goForward`,t)&&(e.preventDefault(),Aa()),W(H,`goUp`,t)&&(e.preventDefault(),ja()),W(H,`find`,t)&&(e.preventDefault(),J===`files`?Mr():Nr()),W(H,`location`,t)&&(e.preventDefault(),Lt(e=>e+1)),W(H,`home`,t)){e.preventDefault();let t=le.find(e=>e.kind===`home`)?.path;t&&ia(t)}W(H,`iconsView`,t)&&(e.preventDefault(),J===`files`&&so({mode:`grid`})),W(H,`detailsView`,t)&&(e.preventDefault(),J===`files`&&so({mode:`list`})),W(H,`nextTab`,t)&&(e.preventDefault(),aa(1)),W(H,`previousTab`,t)&&(e.preventDefault(),aa(-1)),W(H,`hidden`,t)&&(e.preventDefault(),ve().then(()=>{Bt(e=>e+1),Na()})),W(H,`undo`,t)&&(e.preventDefault(),io(!0)),W(H,`redo`,t)&&(e.preventDefault(),io(!1)),W(H,`statusCenter`,t)&&(e.preventDefault(),In(null),Mn(e=>!e)),W(H,`historyPanel`,t)&&(e.preventDefault(),Mn(!1),In(e=>e===`history`?null:`history`)),W(H,`sharePanel`,t)&&(e.preventDefault(),Mn(!1),In(e=>e===`share`?null:`share`)),W(H,`closedTabsPanel`,t)&&(e.preventDefault(),Mn(!1),In(e=>e===`closedTabs`?null:`closedTabs`)),W(H,`viewMenu`,t)&&(e.preventDefault(),J===`files`&&(Mn(!1),In(e=>e===`view`?null:`view`))),W(H,`fileTray`,t)&&(e.preventDefault(),to()),W(H,`detailsPanel`,t)&&(e.preventDefault(),(J===`files`||J===`recycle`||J===`gallery`)&&U(e=>!e)),W(H,`overview`,t)&&(e.preventDefault(),In(null),Mn(!1),wi(`home`)),W(H,`recycleBin`,t)&&(e.preventDefault(),In(null),Mn(!1),wi(`recycle`)),W(H,`gallery`,t)&&(e.preventDefault(),In(null),Mn(!1),wi(`gallery`)),W(H,`settings`,t)&&(e.preventDefault(),In(null),Mn(!1),wi(`settings`)),W(H,`sidebar`,t)&&(e.preventDefault(),Ti()),W(H,`splitView`,t)?(e.preventDefault(),sa()):Object.keys(H).some(e=>e!==`openInNewTab`&&W(H,e,t))||J!==`files`||e.key.length!==1||e.key===` `||e.ctrlKey||e.altKey||e.metaKey||(e.preventDefault(),Ir(e.key))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[H,J,R.open,Oi,ki,vi,ka,Aa,ja,Mr,Nr,jr,Ir,so,aa,ia,le,Na,io,sa,wi,Ti,to]),(0,V.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),ka()):(e.button===4||e.button===9)&&(e.preventDefault(),Aa())},t=e=>{(e.button===3||e.button===4||e.button===8||e.button===9)&&e.preventDefault()};return window.addEventListener(`mousedown`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`auxclick`,t),()=>{window.removeEventListener(`mousedown`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`auxclick`,t)}},[ka,Aa]),(0,V.useEffect)(()=>{if(O.available)return zt(`app.navigation`,e=>{switch(e?.direction){case`back`:ka();break;case`forward`:Aa()}})},[ka,Aa]);let Ao=(0,V.useMemo)(()=>{let e=new Set;for(let n of t){if(uS(n)!==`files`)continue;let t=dS(n);if(t&&!Fl(t)){if(y(t)){let n=_S(p(t));n&&e.add(n)}else e.add(t)}}return[...e]},[t]),jo=Ao.join(`\0`);(0,V.useEffect)(()=>{O.available&&O.send({type:`fs.watch`,payload:{paths:Ao,owner:`app`}})},[jo,o]);let Mo=uS(pr)===`files`?dS(pr):``;(0,V.useEffect)(()=>{O.available&&O.send({type:`fs.focus`,payload:{path:Mo||null}})},[Mo]),(0,V.useEffect)(()=>{if(O.available)return zt(`fs.changed`,e=>{if(typeof e?.path!=`string`)return;let t=e.path,r=X.current.tabs.filter(e=>uS(e)===`files`&&n(dS(e),t)),i=X.current.tabs.filter(e=>{let r=dS(e);return uS(e)===`files`&&r.length>0&&y(r)&&n(p(r),t)});if(r.length!==0||i.length!==0){qe(t);for(let e of i){let r=X.current.tabs.find(t=>t.id===e.id),i=r?dS(r):``;r&&uS(r)===`files`&&!r.loading&&y(i)&&n(p(i),t)&&Z(e.id,i,!0)}r.length!==0&&Ye(t,!1,gr).then(e=>{let t=t=>Jr({...e,folderSizes:{...t?.folderSizes??{},...e.folderSizes},counts:{...t?.counts??{},...e.counts}});for(let i of r){let r=X.current.tabs.find(e=>e.id===i.id);r&&uS(r)===`files`&&n(dS(r),e.path)&&(r.loading?window.setTimeout(()=>{let r=X.current.tabs.find(e=>e.id===i.id);r&&!r.loading&&uS(r)===`files`&&n(dS(r),e.path)&&Vr(i.id,()=>({listing:t(r.listing??void 0)}))},300):Vr(i.id,()=>({listing:t(r.listing??void 0)})))}},()=>void 0)}})},[gr,Z,Vr,Jr]);let No=q.index>0,Po=q.index<q.history.length-1,Fo=(e,t)=>{let r=mS(e,mr),i=e.listing?.path??e.history[e.index]??``,a=y(i),o=a&&x(i);return(0,K.jsx)(vu,{platform:ye?.platform,confirmDelete:B?.confirmDelete??P().confirmDelete,cutPaths:Xn,previewVideoAudio:B?.previewVideoAudio??P().previewVideoAudio,previewVideoAutoplay:B?.previewVideoAutoplay??P().previewVideoAutoplay,showDetails:!1,onPreviewInfo:t?Gt:qt,onActivate:()=>nn(t?`primary`:`secondary`),enableShortcuts:(!ur||(t?en===`primary`:en===`secondary`))&&(!a||o),error:e.error,find:e.id===pr.id?{...R,currentPath:Tr<0?null:wr[Tr]}:void 0,selectMatchesToken:e.id===pr.id?Ge:0,imageStripHeight:br,listing:e.listing,loading:e.loading,onImageStripHeight:fo,readOnly:a&&!o||Fl(e.listing?.path??``),onOpen:(t,n)=>{n?vi(t):Z(e.id,t)},onOpenFile:(t,n)=>{Fl(t)?Bl(t).catch(e=>void ke(gS(e))):S(t)?B?.archiveHandler??P().archiveHandler?n?vi(t):Z(e.id,t):he(t):y(t)?(async()=>{let e=await Ce(t,ht.current,yS(t));if(!e.path&&Qe(e.error)){let n=p(t),r=Je(n);r&&xe(n);let i=await Re(n,!!r);i&&(we(n,i),e=await Ce(t,ht.current,i))}e.path?he(e.path):e.error&&ke(e.error)})():he(t)},onRefresh:()=>{let t=e.listing?.path;t&&bi(t)},onLoadMore:()=>void Qr(e.id),onLoadRest:()=>void $r(e.id),onEnsureComplete:()=>void ni(e.id),selectAllToken:e.id===pr.id?ei:0,onRename:Si,onSelectionCountChange:t?Ta:Ea,onSetTags:(t,n,r)=>po(e.id,t,n,r),selectionMenuRequest:t?Cn.primary:Cn.secondary,onSort:t=>mo(e.id,t),onPaste:$a,onClipboardChanged:()=>void Ha(),onTransfer:no,onAddToTray:e=>void Fa(e),onAddFavorite:e=>void La(e),onRemoveFavorite:e=>void Ra(e),favoritePaths:Ot,onExtractArchive:(e,t)=>void Wo(e,t),onOpenAsArchive:e=>void Uo(e),onAddToStartMenu:(e,t,n)=>void Ho(e,t,n),openOnSingleClick:B?.openOnSingleClick??P().openOnSingleClick,pendingRename:En&&t===(en===`primary`)&&n(En.directory,e.listing?.path??``)?En.path:null,pendingRenameToken:En?.token??0,refreshToken:Rt,shortcuts:H,showCheckboxes:B?.showCheckboxes??P().showCheckboxes,showImages:yr,view:r})},Io=R.open&&(0,K.jsx)(qg,{current:Tr,focusToken:z,matchCase:R.matchCase,mode:R.mode,onClose:jr,onMatchCase:()=>Be(e=>({...e,matchCase:!e.matchCase})),onMode:()=>Be(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Lr(1),onPrevious:()=>Lr(-1),onQuery:e=>Be(t=>({...t,query:e})),onRegex:()=>Be(e=>({...e,regex:!e.regex})),query:R.query,regex:R.regex,total:wr.length,onSelectMatches:wr.length>0?()=>Ke(e=>e+1):void 0}),Lo=J===`files`&&y(Y),zo=Lo&&x(Y),Bo=Lo&&q.listing?.archiveEncrypted===!0,Vo=async(t,n,r=!1)=>{let i=p(t),a=await Ze(i,n,ht.current,yS(i),r);if(!a.ok&&Qe(a.error)){let e=Je(i);e&&xe(i);let t=await Re(i,!!e);t&&(we(i,t),a=await Ze(i,n,ht.current,t,r))}a.ok?(bi(n),Te(),Z(q.id,n,!0)):ke(`${e(`could_not_extract_the_archive`)}${a.error?`\n${a.error}`:``}`)},Ho=async(t,n,r)=>{let i=await Dt(t,n,r);i.ok?r&&!i.pinned&&ke(i.error??e(`the_shortcut_was_added_but_windows_did_not_pin_it`)):ke(i.error??e(`could_not_add_the_shortcut`))},Uo=async t=>{await Xe(t)?(a(t),Z(q.id,t)):ke(e(`this_file_could_not_be_opened_as_an_archive`))},Wo=async(e,t)=>{let r=p(e),i=_S(r);if(!i)return;let a=t.endsWith(`-delete`),o=a?t.slice(0,-7):t;if(o===`choose`){let e=await Ja(i);e&&await Vo(r,e);return}let s=o===`named`;if(o===`auto`){let e=n(r,Y)?q.listing?.entries??[]:(await Ye(r,!1,!1,ht.current,yS(r))).entries;s=!(e.length===1&&e[0].isDirectory)}let c=i.includes(`\\`)?`\\`:`/`,l=s?`${i.replace(/[\\/]+$/,``)}${c}${vS(r)}`:i;await Vo(r,l,a)},Go=async e=>{Lo&&await Wo(Y,e)},Ko=async()=>{Lo&&await Wo(Y,`choose`)},qo=(0,K.jsxs)(AS,{children:[(0,K.jsx)(jS,{"data-shortcut":G(H.goBack),disabled:!No,onClick:e=>{q.index>0&&un(e)?vi(q.history[q.index-1]):ka()},onContextMenu:e=>{q.index<=0||(e.preventDefault(),gn({x:e.clientX,y:e.clientY,tab:q,direction:`back`}))},title:e(`back`),type:`button`,children:(0,K.jsx)(si,{})}),(0,K.jsx)(jS,{"data-shortcut":G(H.goForward),disabled:!Po,onClick:e=>{q.index<q.history.length-1&&un(e)?vi(q.history[q.index+1]):Aa()},onContextMenu:e=>{q.index>=q.history.length-1||(e.preventDefault(),gn({x:e.clientX,y:e.clientY,tab:q,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,K.jsx)(ci,{})}),(0,K.jsx)(jS,{"data-shortcut":G(H.goUp),disabled:J!==`files`||!cr,onClick:e=>{cr&&(un(e)?vi(cr):ia(cr))},title:e(`up_one_level`),type:`button`,children:(0,K.jsx)(ii,{})}),(0,K.jsx)(e_,{focusToken:It,icon:xr,label:J===`files`?void 0:e(up[J]),onContextMenu:J===`files`?(e,t,n)=>vn({x:t,y:n,path:e}):void 0,onNavigate:ia,path:J===`files`?Y:sr}),J===`files`&&(!Lo||zo)&&(0,K.jsx)(jS,{onClick:e=>Ca(e,Y,()=>void Z(q.id,Y,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,K.jsx)(oi,{})}),(0,K.jsx)(jS,{"data-shortcut":G(H.find),onClick:()=>J===`files`?Mr():Nr(),title:e(`search`),type:`button`,children:(0,K.jsx)(ri,{})}),xn.primary>0&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(Vx,{}),(0,K.jsx)(jS,{onClick:e=>Da(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,K.jsx)(pa,{})})]}),(0,K.jsx)(`span`,{ref:zn,style:{display:`contents`}}),Lo&&(0,K.jsxs)(MS,{children:[(0,K.jsx)(Vx,{}),Bo&&(0,K.jsxs)(NS,{title:e(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,K.jsx)(ma,{size:12}),e(`encrypted`)]}),(0,K.jsx)(jS,{onClick:()=>void Ko(),onContextMenu:e=>{e.preventDefault(),fn({x:e.clientX,y:e.clientY})},title:e(`extract_archive`),type:`button`,children:(0,K.jsx)(Ai,{})}),(0,K.jsx)(To,{icon:(0,K.jsx)(na,{size:15}),onChange:e=>{let t=Number(e);mt(t),ht.current=t,Lo&&Z(q.id,Y,!0)},options:cS.map(t=>({...t,label:e(t.label)})),tooltip:`${e(`archive_encoding`)}: ${e(cS.find(e=>e.value===String(ft))?.label??`auto`)}`,value:String(ft)})]})]}),Jo=$e.open?{...$e,index:st}:null,Yo=t=>{let n=hp(t);return n?e(up[n]):Pn(vr,t,vp(t)||e(`files`))};return(0,K.jsx)(jn,{value:vr,children:(0,K.jsxs)(wS,{$rounded:Me,children:[(0,K.jsx)(qp,{settings:B,theme:Et}),(0,K.jsx)(Bb,{activeId:q.id,closedTabs:Wn,groups:m.map(e=>({...e,count:Co.filter(t=>t.group===e.id).length})),selectedTabs:u,onClose:Oi,onGroupContextMenu:(e,t,n)=>E({x:t,y:n,group:e}),onNewTab:()=>vi(),onReorder:ho,onReorderGroup:Yi,onReorderGroupToEnd:Zi,onReorderToEnd:Xi,savedGroups:C.map(e=>({name:e.name,color:e.color,count:e.tabs.length})),onRestoreSavedGroup:Ki,onOpenHistory:e=>wi(`history`,e),onRestoreClosed:ji,onTabContextMenu:ea,onTabSelect:Ni,onToggleGroup:Vi,onTransferToTab:no,onSelect:c,onViewChange:so,onColumns:co,onShowImages:uo,showImages:yr,tasks:On,onClearTasks:ro,activityOpen:An,onActivityOpenChange:Mn,panel:Fn,onPanelChange:In,trayCount:$n.length+Kn.length,trayVisible:Zn,onToggleTray:to,split:ur,canSplit:J===`files`,onToggleSplit:sa,details:Vt,canDetails:J===`files`||J===`recycle`||J===`gallery`,onToggleDetails:()=>U(e=>!e),currentFolder:J===`files`&&!Fl(Y)?Y:``,shortcuts:H,view:hr,tabs:t.filter(e=>!e.hidden).map(n=>{let r=uS(n),i=dS(n),a=n.splitWith?t.find(e=>e.id===n.splitWith):void 0,o=a?dS(a):``;return{id:n.id,kind:r,path:a?`${i}  |  ${o}`:i,place:r===`files`?Nn(vr,i):void 0,archive:r===`files`&&y(i),split:!!a,pinned:n.pinned,groupId:n.group,title:r===`files`?Pn(vr,i,v(i)||e(`files`)):e(up[r]),partner:a?{title:Pn(vr,o,v(o)||e(`files`)),place:Nn(vr,o)}:void 0}})}),(0,K.jsxs)(TS,{children:[(0,K.jsx)(g_,{activeKind:J,asideRef:Ln,currentPath:J===`files`?sr:``,drives:fe,historyVersion:At,onNavigate:ia,onOpenView:wi,homePath:le.find(e=>e.kind===`home`)?.path??``,places:le,recent:gt,recentLimit:vt,version:Pt}),(0,K.jsxs)(OS,{ref:Er,children:[(0,K.jsxs)(zS,{children:[(0,K.jsxs)(BS,{children:[J!==`files`&&qo,(0,K.jsx)(kS,{children:(0,K.jsxs)(V.Suspense,{fallback:null,children:[J!==`files`&&$e.open&&(0,K.jsx)(qg,{current:st,focusToken:it,matchCase:$e.matchCase,mode:$e.mode,onClose:Pr,onMatchCase:()=>et(e=>({...e,matchCase:!e.matchCase})),onMode:()=>et(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Fr(1),onPrevious:()=>Fr(-1),onQuery:e=>et(t=>({...t,query:e})),onRegex:()=>et(e=>({...e,regex:!e.regex})),placeholder:e(`search`),query:$e.query,regex:$e.regex,total:lt,onSelectMatches:J===`gallery`||J===`recycle`?()=>Ke(e=>e+1):void 0}),J===`files`?ur&&lr?(0,K.jsxs)(FS,{ref:xa,children:[(0,K.jsxs)(IS,{style:{flex:ie},children:[(0,K.jsxs)(PS,{$active:en===`primary`,onPointerDown:()=>nn(`primary`),children:[(0,K.jsx)(jS,{"data-shortcut":G(H.goBack),disabled:!No,onClick:e=>{let t=q.index-1;t<0||(un(e)?vi(q.history[t]):_i(q.id,q.history[t],t))},onContextMenu:e=>{q.index<=0||(e.preventDefault(),gn({x:e.clientX,y:e.clientY,tab:q,direction:`back`}))},title:e(`back`),type:`button`,children:(0,K.jsx)(si,{})}),(0,K.jsx)(jS,{"data-shortcut":G(H.goForward),disabled:!Po,onClick:e=>{let t=q.index+1;t>=q.history.length||(un(e)?vi(q.history[t]):_i(q.id,q.history[t],t))},onContextMenu:e=>{q.index>=q.history.length-1||(e.preventDefault(),gn({x:e.clientX,y:e.clientY,tab:q,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,K.jsx)(ci,{})}),(0,K.jsx)(jS,{"data-shortcut":G(H.goUp),disabled:!cr,onClick:e=>{cr&&(un(e)?vi(cr):Z(q.id,cr))},title:e(`up_one_level`),type:`button`,children:(0,K.jsx)(ii,{})}),(0,K.jsx)(e_,{focusToken:en===`primary`?It:void 0,onContextMenu:(e,t,n)=>vn({x:t,y:n,path:e}),onNavigate:(e,t)=>t?vi(e):void Z(q.id,e),path:Y}),(0,K.jsx)(jS,{onClick:e=>Ca(e,Y,()=>void Z(q.id,Y,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,K.jsx)(oi,{})}),(0,K.jsx)(jS,{"data-shortcut":G(H.find),onClick:Mr,title:e(`search`),type:`button`,children:(0,K.jsx)(ri,{})}),xn.primary>0&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(Vx,{}),(0,K.jsx)(jS,{onClick:e=>Da(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,K.jsx)(pa,{})})]})]}),Fo(q,!0),en===`primary`&&Io]}),(0,K.jsx)(LS,{onDoubleClick:()=>ae(.5),onPointerDown:Sa,title:e(`drag_to_resize_double_click_to_reset`)}),(0,K.jsxs)(IS,{$enter:!0,style:{flex:1-ie},children:[(0,K.jsxs)(PS,{$active:en===`secondary`,onPointerDown:()=>nn(`secondary`),children:[(0,K.jsx)(jS,{"data-shortcut":G(H.goBack),disabled:lr.index<=0,onClick:e=>{let t=lr.index-1;t<0||(un(e)?vi(lr.history[t]):_i(lr.id,lr.history[t],t))},onContextMenu:e=>{lr.index<=0||(e.preventDefault(),gn({x:e.clientX,y:e.clientY,tab:lr,direction:`back`}))},title:e(`back`),type:`button`,children:(0,K.jsx)(si,{})}),(0,K.jsx)(jS,{"data-shortcut":G(H.goForward),disabled:lr.index>=lr.history.length-1,onClick:e=>{let t=lr.index+1;t>=lr.history.length||(un(e)?vi(lr.history[t]):_i(lr.id,lr.history[t],t))},onContextMenu:e=>{lr.index>=lr.history.length-1||(e.preventDefault(),gn({x:e.clientX,y:e.clientY,tab:lr,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,K.jsx)(ci,{})}),(0,K.jsx)(jS,{"data-shortcut":G(H.goUp),disabled:!fr,onClick:e=>{fr&&(un(e)?vi(fr):Z(lr.id,fr))},title:e(`up_one_level`),type:`button`,children:(0,K.jsx)(ii,{})}),(0,K.jsx)(e_,{focusToken:en===`secondary`?It:void 0,onContextMenu:(e,t,n)=>vn({x:t,y:n,path:e}),onNavigate:(e,t)=>t?vi(e):void Z(lr.id,e),path:dr}),(0,K.jsx)(jS,{onClick:e=>Ca(e,dr,()=>void Z(lr.id,dr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,K.jsx)(oi,{})}),(0,K.jsx)(jS,{"data-shortcut":G(H.find),onClick:Mr,title:e(`search`),type:`button`,children:(0,K.jsx)(ri,{})}),xn.secondary>0&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(Vx,{}),(0,K.jsx)(jS,{onClick:e=>Da(`secondary`,e),title:e(`selection_menu`),type:`button`,children:(0,K.jsx)(pa,{})})]})]}),Fo(lr,!1),en===`secondary`&&Io]})]}):(0,K.jsxs)(K.Fragment,{children:[qo,(0,K.jsxs)(RS,{children:[Fo(q,!0),Io]})]}):J===`home`?(0,K.jsx)(Jx,{platform:ye?.platform,drives:fe,find:Jo,historyVersion:At,onSearchMatches:ut,homePath:le.find(e=>e.kind===`home`)?.path??``,onDrivesChanged:xo,onHistoryChanged:()=>jt(e=>e+1),onAddToTray:e=>void Fa(e),onAddFavorite:e=>void La(e),onRemoveFavorite:e=>void Ra(e),favoritePaths:Ot,onExtractArchive:(e,t)=>void Wo(e,t),onOpenAsArchive:e=>void Uo(e),onAddToStartMenu:(e,t,n)=>void Ho(e,t,n),settingsVersion:Pt,theme:Et,onOpen:ia,onLayoutChanged:yo,onPlacesChanged:ue,onRecentCleared:bo,places:le,recent:gt,recentLimit:vt,visibilityVersion:Rt}):J===`settings`?(0,K.jsx)(Yx,{appInfo:ye,find:Jo,focusSection:De,onSearchMatches:ut,onSettingsChanged:yo}):J===`gallery`?(0,K.jsx)(Xx,{platform:ye?.platform,toolbarSlot:Rn,onStatusChange:Vn,confirmDelete:B?.confirmDelete??P().confirmDelete,find:Jo,onSearchMatches:ut,openOnSingleClick:B?.openOnSingleClick??P().openOnSingleClick,onAddToTray:e=>void Fa(e),onAddFavorite:e=>void La(e),onRemoveFavorite:e=>void Ra(e),favoritePaths:Ot,onExtractArchive:(e,t)=>void Wo(e,t),onOpenAsArchive:e=>void Uo(e),onAddToStartMenu:(e,t,n)=>void Ho(e,t,n),shortcuts:H,showCheckboxes:B?.showCheckboxes??P().showCheckboxes,selectMatchesToken:Ge,onPreviewChange:ua,view:hr}):J===`history`?(0,K.jsx)(Qx,{onOpen:(e,t)=>t?vi(e):ia(e),onStatusChange:Vn,toolbarSlot:Rn}):(0,K.jsx)(Zx,{find:Jo,toolbarSlot:Rn,onStatusChange:Vn,onOpenLocation:ia,onShowDetails:()=>U(!0),platform:ye?.platform,selectMatchesToken:Ge,onPreviewChange:da})]})},J)]}),(J===`files`||J===`gallery`||J===`recycle`)&&(0,K.jsx)(ys,{emptyNote:e(`nothing_selected`),info:_a,onWidth:ca,open:Vt,selectionNote:va,videoAudio:B?.previewVideoAudio??P().previewVideoAudio,videoAutoplay:B?.previewVideoAutoplay??P().previewVideoAutoplay,width:Ht})]}),(0,K.jsxs)(GS,{children:[(0,K.jsx)(`span`,{children:ya}),ye?(0,K.jsxs)(VS,{children:[(0,K.jsx)(Zf,{}),ba&&(0,K.jsx)(lf,{git:ba}),(0,K.jsxs)(`span`,{children:[`v`,ye.version,` · `,ye.platform]}),ye.debug&&(0,K.jsx)(WS,{children:`debug`}),L?.available&&(0,K.jsxs)(HS,{onClick:e=>{Ae(`updates`),wi(`settings`,un(e))},title:e(`version_version_is_available`,{version:L.latest}),type:`button`,children:[(0,K.jsx)(US,{}),e(`update_available`)]})]}):(0,K.jsxs)(VS,{children:[ba&&(0,K.jsx)(lf,{git:ba}),(0,K.jsx)(`span`,{children:e(`browser_preview`)})]})]})]})]}),(0,K.jsx)(al,{clipboardItems:Kn,clipboardMove:Jn,currentDirectory:J===`files`?sr:``,items:$n,onAdd:e=>void Fa(e),onClear:za,onClose:()=>Qn(!1),onCopyToClipboard:e=>void qa(e),onPosition:eo,onRemove:Ia,onTransfer:no,position:ir,visible:Zn}),rn&&(0,K.jsx)(So,{creationOnly:!0,directory:rn.directory,menu:{x:rn.x,y:rn.y,paths:[],background:!0},onClose:()=>an(null),onCreateFile:e=>void Oa(e),onCreateFolder:e=>void Oa(null,e),shortcuts:H}),_n&&(0,K.jsx)(So,{allowCompression:!0,directory:_S(_n.path)??_n.path,menu:{x:_n.x,y:_n.y,paths:[_n.path]},onAddToTray:e=>void Fa(e),onAddFavorite:e=>void La(e),onRemoveFavorite:e=>void Ra(e),favoritePaths:Ot,onExtractArchive:(e,t)=>void Wo(e,t),onOpenAsArchive:e=>void Uo(e),onAddToStartMenu:(e,t,n)=>void Ho(e,t,n),onArchiveCreated:e=>{e&&bi(_S(_n.path)??_n.path)},onClose:()=>vn(null),onCompressTo:(e,t)=>bn({paths:e,name:t}),onCopy:(e,t)=>void Tt(e,t),onDelete:e=>void dt(e,!1).then(()=>bi(_S(_n.path)??_n.path)),onOpen:(e,t)=>t?vi(e):void Z(q.id,e),onOpenFile:e=>void he(e),onPaste:e=>void kt(e).then(t=>{t.ok&&bi(e)}),onRefresh:()=>bi(_n.path),shortcuts:H,target:{path:_n.path,isDirectory:!0}}),yn&&(0,K.jsx)(Ro,{initialDirectory:_S(_n?.path??Y)??Y,initialName:yn.name,onCancel:()=>bn(null),onCompress:async e=>{let t=await St(yn.paths,e);return!t.ok&&t.error&&ke(t.error),t.ok}}),pn&&(0,K.jsx)(lo,{items:[{label:Yo(pn.tab.history[pn.tab.index]??``),icon:(0,K.jsx)(_p,{location:pn.tab.history[pn.tab.index]??``}),tooltip:pn.tab.history[pn.tab.index]??``,disabled:!0,onSelect:()=>void 0},...pn.tab.history.map((e,t)=>({path:e,index:t})).filter(({index:e})=>pn.direction===`back`?e<pn.tab.index:e>pn.tab.index).sort((e,t)=>pn.direction===`back`?t.index-e.index:e.index-t.index).slice(0,24).map(({path:e,index:t})=>({label:Yo(e),icon:(0,K.jsx)(_p,{location:e}),tooltip:e,onSelect:()=>{let n=pn.tab;gn(null),_i(n.id,e,t)}}))],onClose:()=>gn(null),x:pn.x,y:pn.y}),T&&`tab`in T&&(0,K.jsx)(lo,{items:$i(T.tab),onClose:()=>E(null),x:T.x,y:T.y}),T&&`group`in T&&(0,K.jsx)(lo,{items:ra(T.group),onClose:()=>E(null),x:T.x,y:T.y}),k&&(0,K.jsx)(gm,{colors:k.kind===`new-group`?rS.map((t,n)=>({value:t,label:e(iS[n])})):void 0,confirmLabel:e(`ok`),initial:k.kind===`rename-group`?k.value:e(`group`),initialColor:k.kind===`new-group`?rS[m.length%rS.length]:void 0,onCancel:()=>ee(null),onConfirm:Qi,title:k.kind===`rename-group`?e(`rename_group`):e(`new_group`)}),cn&&(0,K.jsx)(lo,{items:[{label:e(`extract_here`),onSelect:()=>void Go(`here`)},{label:e(`extract_to_a_folder_named_after_the_archive`),onSelect:()=>void Go(`named`)},{label:e(`auto_extract_to_the_current_folder`),onSelect:()=>void Go(`auto`)},{label:e(`extract_here_and_delete`),separatorBefore:!0,onSelect:()=>void Go(`here-delete`)},{label:e(`extract_to_a_folder_and_delete_archive`),onSelect:()=>void Go(`named-delete`)},{label:e(`auto_extract_and_delete_archive`),onSelect:()=>void Go(`auto-delete`)}],onClose:()=>fn(null),x:cn.x,y:cn.y}),tr&&(0,K.jsx)(Qp,{action:tr.prompt.action,delaySeconds:tr.prompt.delaySeconds,hits:tr.prompt.hits,onCancel:()=>{tr.resolve(!1),nr(null)},onConfirm:()=>{tr.resolve(!0),nr(null)},permanent:tr.prompt.permanent},tr.id),(0,K.jsx)(Em,{}),(0,K.jsx)(Lg,{}),(0,K.jsx)(Ig,{}),Ne&&(0,K.jsx)(Lm,{request:Ne}),Pe&&(0,K.jsx)(cg,{conflicts:Pe.conflicts,move:Pe.move,defaultAction:B?.conflictDefaultAction??P().conflictDefaultAction,remember:B?.conflictRememberChoice??P().conflictRememberChoice,onResolve:e=>{Pe.resolve(e),ze(null)}}),j&&(0,K.jsx)(wx,{code:j.code,deviceName:j.deviceName,onAccept:()=>{Ml(j.requestId,!0),re(null)},onReject:()=>{Ml(j.requestId,!1),re(null)}}),(0,K.jsx)(hx,{}),(0,K.jsx)(A,{})]})})}var wS=j.div`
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
`,TS=j.div`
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
`,ES=j.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--text-muted);
`,DS=j.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
    background: transparent;
`,OS=j.main`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    margin-left: 56px;
`,kS=j.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    ${Pe}
`,AS=j.header`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,jS=Bx,MS=j.div`
    display: flex;
    align-items: center;
    gap: 7px;
    margin-left: auto;
`,NS=j.span`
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
`,PS=j.div`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.07)`:`rgba(var(--bg-rgb), 0.58)`};
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    transition: background 140ms ease;
`,FS=j.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,IS=j.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
    ${({$enter:e})=>e?R:``}
`,LS=j.div`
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
        ${L}
    }

    &:hover::before,
    &:active::before {
        background: var(--accent-primary);
        box-shadow: 0 0 6px rgba(var(--accent-rgb), 0.45);
    }
`,RS=j.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,zS=j.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,BS=j.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,VS=j.span`
    display: inline-flex;
    align-items: center;
    gap: 10px;
`,HS=j.button`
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
`,US=j.span`
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.22);
`,WS=j.span`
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
`,GS=j.footer`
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
`;async function KS(){return O.available?await O.request(`picker.request`,void 0,5e3):null}document.documentElement.dataset.theme=re()?`dark`:`light`;var qS=typeof CSS<`u`&&(CSS.supports(`backdrop-filter`,`blur(1px)`)||CSS.supports(`-webkit-backdrop-filter`,`blur(1px)`));document.documentElement.classList.toggle(`backdrop-blur`,qS),window.addEventListener(`pagehide`,Ha);var JS=document.getElementById(`root`),YS=new URLSearchParams(window.location.search).get(`picker`),XS=YS===`folder`||YS===`file`||YS===`save`?(0,V.lazy)(()=>qx(()=>import(`./PickerWindow-C0MA16cP.js`).then(e=>({default:e.PickerWindow})),__vite__mapDeps([11,1,2,3,4,6,8,0,5]))):null,ZS=XS===null?Promise.resolve(null):KS().catch(()=>null);if(JS){let e=e=>{Ra(),(0,H.createRoot)(JS).render((0,K.jsx)(V.StrictMode,{children:(0,K.jsx)(ee,{children:XS===null?(0,K.jsx)(CS,{}):(0,K.jsx)(V.Suspense,{fallback:null,children:(0,K.jsx)(XS,{defaultExtension:e?.defaultExtension??``,extensions:e?.extensions??[],types:e?.types??``,typeIndex:e?.typeIndex??0,initial:e?.initial??``,initialName:e?.initialName??``,lastExtension:e?.lastExtension??``,mode:YS===`folder`?`folder`:`file`,multiple:e?.multiple??!1,save:YS===`save`})})})}))};Promise.all([ye().catch(()=>null),ZS]).then(([t,n])=>{t!==null&&(en(t.shortcuts),l(t.timeFormat,t.timeFormatPattern)),e(n)})}export{To as $,Nn as $t,su as A,pi as At,Ul as B,Bi as Bt,_p as C,ba as Ct,lu as D,Ni as Dt,vu as E,ei as Et,Hl as F,ma as Ft,Xc as G,ai as Gt,Yl as H,di as Ht,Gl as I,pa as It,lc as J,la as Jt,Rc as K,ri as Kt,jl as L,zi as Lt,Vl as M,_a as Mt,Jl as N,xa as Nt,eu as O,ui as Ot,kl as P,fi as Pt,Js as Q,Oi as Qt,Al as R,ta as Rt,Ep as S,ni as St,hp as T,ti as Tt,Nl as U,ua as Ut,Kl as V,Wi as Vt,Ll as W,oi as Wt,Us as X,yi as Xt,Zs as Y,ga as Yt,Xs as Z,ya as Zt,kp as _,Ht as _n,hi as _t,Cx as a,dn as an,Ga as at,Np as b,U as bn,Pi as bt,g_ as c,on as cn,Ta as ct,Ig as d,an as dn,si as dt,Mn as en,So as et,cg as f,un as fn,ci as ft,Kp as g,qt as gn,li as gt,Qp as h,Wt as hn,bi as ht,bx as i,_n as in,Ja as it,Wl as j,va as jt,au as k,na as kt,e_ as l,nn as ln,wi as lt,Em as m,Vt as mn,Qi as mt,Bx as n,gn as nn,co as nt,Cb as o,tn as on,Ka as ot,Nm as p,Ut as pn,ii as pt,vc as q,ea as qt,Vx as r,wn as rn,Ya as rt,xb as s,fn as sn,Pa as st,qx as t,hn as tn,lo as tt,qg as u,rn as un,Ai as ut,Op as v,Gt as vn,oa as vt,yp as w,Si as wt,Pp as x,zt as xn,Ui as xt,Ap as y,Jt as yn,xi as yt,ql as z,ha as zt};