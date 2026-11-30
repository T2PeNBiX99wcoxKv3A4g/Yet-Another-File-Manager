const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/OverviewView-C5L8cCsE.js","assets/dist-Ct-XC0S-.js","assets/ConfirmDialog-Dai1wQMM.js","assets/theme-C8KR5QIf.js","assets/theme--y6MTsAR.css","assets/textSearch-WvjoFiHR.js","assets/SettingsView-NzzrJJD2.js","assets/GalleryView-FLiXWmfu.js","assets/RecycleView-Bv4etqaN.js","assets/HistoryView-C2kVx9n2.js","assets/PickerWindow-rqCxSJ8-.js"])))=>i.map(i=>d[i]);
import{C as e,D as t,E as n,O as r,S as i,T as a,_ as o,a as s,b as c,c as l,f as u,h as d,k as f,l as p,m,p as h,r as g,s as _,u as v,v as y,w as b,x,y as S}from"./theme-C8KR5QIf.js";import{A as C,C as w,N as T,O as E,S as D,T as O,_ as k,b as ee,g as A,i as te,k as j,m as ne,p as re,r as M,u as ie,v as N,y as ae}from"./dist-Ct-XC0S-.js";import{C as oe,D as se,E as ce,F as le,H as ue,J as de,M as fe,O as pe,P as me,Q as he,R as ge,S as P,U as _e,W as F,Y as I,Z as ve,_ as ye,_t as be,a as xe,at as Se,b as Ce,c as we,ct as L,dt as Te,et as Ee,ft as De,g as Oe,gt as ke,ht as Ae,i as je,it as Me,j as Ne,lt as Pe,mt as R,n as Fe,nt as Ie,o as z,ot as Le,p as Re,pt as ze,r as Be,s as Ve,st as B,t as He,ut as Ue,v as We,vt as Ge,w as Ke,x as qe,z as Je}from"./ConfirmDialog-Dai1wQMM.js";var V=T(C(),1),Ye=r(),Xe={managed:0,private:0,workingSet:0,available:0};async function Ze(){return O.available?await O.request(`app.memory`):Xe}async function Qe(){return O.available?await O.request(`app.memory.trim`):Xe}async function $e(){O.available&&await O.request(`app.openCrashDumps`)}var et={registered:!1,pathMatches:!1,registeredPath:null};async function tt(){return O.available?await O.request(`app.scheme`):et}async function nt(e){return O.available?await O.request(`app.scheme.set`,{enabled:e}):et}var rt={supported:!1,mode:`none`,active:!1,error:null};async function it(){return O.available?await O.request(`app.startup`):rt}async function at(e){return O.available?await O.request(`app.startup.set`,{mode:e}):rt}var ot=null,st=new Set;function ct(e){ot=e,st.forEach(e=>e(ot))}function lt(){ot=null,st.forEach(e=>e(null))}function ut(){let[e,t]=(0,V.useState)(ot);return(0,V.useEffect)(()=>(st.add(t),()=>{st.delete(t)}),[]),e}async function dt(e){return O.available?(await O.request(`fs.operation.properties.info`,{paths:[e]}))?.[0]??null:null}async function H(e){return O.available?await O.request(`fs.operation.properties.hash`,{path:e}):null}async function ft(e){return O.available?await O.request(`fs.operation.properties.edit`,e):{ok:!1,error:null}}async function pt(e){return O.available?await O.request(`fs.operation.properties.details`,{path:e}):null}async function mt(e){return O.available?(await O.request(`fs.operation.properties.details.set`,e))?.ok!==!1:!1}var ht=null;function gt(e){ht=e}function _t(e,t){return e.length===0||!ht?Promise.resolve([]):new Promise(n=>ht?.({conflicts:e,move:t,resolve:n}))}async function vt(e,t=!1){return!O.available||e.length===0?!1:(await O.request(t?`fs.clipboard.cut`:`fs.clipboard.copy`,{paths:e})).ok}async function U(){return O.available?(await O.request(`fs.clipboard.hasFiles`)).hasFiles:!1}async function yt(){return O.available?await O.request(`fs.clipboard.files`):{entries:[],move:!1,sequence:0}}async function bt(e,t,n,r){if(!O.available||e.length===0)return{ok:!1,error:`nothing_to_transfer`,created:[]};if(!r){let i=await St(e,t,n);if(i.length>0){let e=await _t(i,n);if(e===null)return{ok:!1,error:null,created:[],cancelled:!0};r=e}}return await Ct({action:n?`move`:`write`},i=>O.request(`fs.operation.transfer`,{paths:e,target:t,move:n,decisions:r??null,confirm:i}),e=>({ok:e.ok,error:e.error,created:e.created}),()=>({ok:!1,error:null,created:[],cancelled:!0}))}async function xt(e,t,n){return O.available?await O.request(`fs.shell.startMenu`,{path:e,scope:t,pin:n}):{ok:!1,path:null,pinned:!1,error:null}}async function St(e,t,n){return!O.available||e.length===0?[]:(await O.request(`fs.operation.transfer.conflicts`,{paths:e,target:t,move:n})).conflicts??[]}async function Ct(e,t,n,r){let i=await t();for(let n=0;n<2&&i.required&&i.token&&i.protected?.length;n++){if(!await be({hits:i.protected,delaySeconds:i.delaySeconds??5,action:e.action,permanent:e.permanent}))return r();i=await t(i.token)}return n(i)}async function wt(e){return!O.available||e.length===0?[]:(await O.request(`fs.paths.info`,{paths:e})).entries}async function Tt(e,t=!1,n){if(!O.available)return{ok:!1,created:[]};if(!n){let t=await yt(),r=t.entries.filter(e=>e.exists).map(e=>e.path);if(r.length>0){let i=await St(r,e,t.move);if(i.length>0){let e=await _t(i,t.move);if(e===null)return{ok:!1,created:[],cancelled:!0};n=e}}}return await Ct({action:t?`move`:`write`},t=>O.request(`fs.clipboard.paste`,{directory:e,decisions:n??null,confirm:t}),e=>({ok:e.ok,created:e.created??[]}),()=>({ok:!1,created:[],cancelled:!0}))}async function Et(e,t=!1,n=!1){if(!O.available||e.length===0)return{ok:!1,error:null};let r=await O.request(`fs.operation.delete`,{paths:e,permanent:t,runningConfirmed:n}),i=!1;for(let a=0;a<2&&r.required&&r.token&&r.protected?.length;a++){if(!await be({hits:r.protected,delaySeconds:r.delaySeconds??5,action:`delete`,permanent:t})){i=!0;break}r=await O.request(`fs.operation.delete`,{paths:e,permanent:t,runningConfirmed:n,confirm:r.token})}return i?{...r,ok:!1,cancelled:!0}:r}async function Dt(e,t){return O.available?await Ct({action:`rename`},n=>O.request(`fs.operation.rename`,{path:e,name:t,confirm:n}),e=>({ok:e.ok,path:e.path,error:e.error}),()=>({ok:!1,path:null,error:null,cancelled:!0})):{ok:!1,path:null,error:`Renaming needs the desktop app.`}}async function Ot(e,t=!1){return O.available?await O.request(`fs.operation.newFolder`,{directory:e,caseSensitive:t}):{ok:!1,path:null,error:`Creating folders needs the desktop app.`}}async function kt(e){if(!O.available)return null;let t=await O.request(`fs.caseSensitive.get`,{path:e});return t.ok?t.enabled:null}async function At(e,t){return O.available?await O.request(`fs.caseSensitive.set`,{path:e,enabled:t}):{ok:!1,enabled:t,error:`Case-sensitive folders need the desktop app.`}}async function jt(e,t,n){return O.available?await O.request(`fs.link.create`,{kind:e,source:t,link:n}):{ok:!1,link:null,error:`Creating links needs the desktop app.`}}async function Mt(e,t){return O.available?await O.request(`fs.operation.newFile`,{directory:e,extension:t}):{ok:!1,path:null,error:`Creating files needs the desktop app.`}}async function Nt(e){if(!O.available||e.length===0)return;let t=await O.request(`fs.operation.properties`,{paths:e});!t.system&&t.items?.length&&ct({items:t.items,canUseSystemSheet:!!t.canUseSystemSheet})}async function Pt(e){O.available&&e.length!==0&&await O.request(`fs.operation.systemProperties`,{paths:e})}async function Ft(e){return!O.available||e.length===0?{ok:!1,error:null}:await O.request(`fs.share`,{paths:e})}async function It(e){O.available&&await O.request(`fs.operation.openWith`,{path:e})}async function Lt(e){O.available&&await O.request(`fs.operation.terminal`,{path:e})}async function Rt(e){return O.available?await O.request(`fs.openWith.programs`,{path:e}):{recommended:[],other:[]}}async function W(e,t){return O.available?(await O.request(`fs.openWith.program`,{filePath:e,programPath:t})).ok:!1}async function zt(){return O.available?await O.request(`fs.history.undo`):{ok:!1,error:`Undo needs the desktop app.`,paths:[]}}async function Bt(){return O.available?await O.request(`fs.history.redo`):{ok:!1,error:`Redo needs the desktop app.`,paths:[]}}async function Vt(e){O.available&&await O.request(`fs.operation.showInExplorer`,{path:e})}async function Ht(e){return!O.available||e.length===0?{verbs:[],safe:!0}:await O.request(`shell.verbs`,{paths:e})}async function Ut(e,t,n,r){O.available&&e.length!==0&&await O.request(`shell.invoke`,{paths:e,safe:t,verb:n,offset:r})}async function Wt(e,t){return!O.available||e.length===0?{ok:!1,path:null,error:`Compressing needs the desktop app.`}:await O.request(`fs.operation.compress`,{...t,paths:e})}async function Gt(){return O.available?(await O.request(`app.tasks`)).tasks:[]}async function Kt(){O.available&&await O.request(`app.tasks.clear`)}async function qt(e,t){return O.available?(await O.request(`app.tasks.start`,{kind:e,label:t})).id??null:null}async function Jt(e,t=null){O.available&&e&&await O.request(`app.tasks.finish`,{id:e,failed:t!==null,error:t})}var Yt={};function Xt(e){let t={};for(let[n,r]of Object.entries(e??{}))t[n]=Qt(r);Yt=t,rn=nn(Yt,`openInNewTab`)}function Zt(){return{...Yt}}function Qt(e){return(e??``).split(`|`).map(e=>e.trim()).filter(Boolean)}function $t(e){return e.join(`|`)}function en(e){let t={};for(let[n,r]of Object.entries(e))t[n]=$t(r);return t}function tn(e){let t={...Yt};for(let[n,r]of Object.entries(e??{}))n in t&&(t[n]=Qt(r));return t}function G(e,t,n){return e[t]?.includes(n)??!1}function nn(e,t){return e[t]?.[0]??``}var rn=``;function an(e){rn=e.trim()}function on(e){let t=rn.split(`+`).filter(Boolean);return t.length!==0&&t.every(t=>t===`ctrl`?e.ctrlKey:t===`alt`?e.altKey:t===`shift`&&e.shiftKey)}function sn(e){let t=[];e.ctrlKey&&t.push(`ctrl`),e.altKey&&t.push(`alt`),e.shiftKey&&t.push(`shift`),e.metaKey&&t.push(`meta`);let n=e.key.toLowerCase();return n!==`control`&&n!==`alt`&&n!==`shift`&&n!==`meta`&&t.push(n===` `?`space`:n),t.join(`+`)}function cn(e){return e.split(`+`).filter(Boolean).map(e=>un[e]??(e.length===1?e.toUpperCase():e.charAt(0).toUpperCase()+e.slice(1))).join(` + `)}function ln(e){return(e??[]).filter(Boolean).map(cn).join(` / `)}var un={arrowleft:`←`,arrowright:`→`,arrowup:`↑`,arrowdown:`↓`,backspace:`Backspace`,delete:`delete`,enter:`Enter`,escape:`Esc`,space:`Space`,tab:`Tab`};function dn(e){return e instanceof HTMLElement?e.isContentEditable||[`INPUT`,`TEXTAREA`,`SELECT`].includes(e.tagName):!1}var fn={open:!1,query:``,mode:`dim`,matchCase:!1,regex:!1},pn={query:``,mode:`dim`,matchCase:!1,regex:!1,currentPath:null};function mn(e,t){if(t.query.length===0)return[];if(!t.regex){let n=t.matchCase?e:e.toLowerCase(),r=_n(t),i=[],a=0;for(;;){let e=n.indexOf(r,a);if(e<0)break;i.push([e,e+r.length]),a=e+Math.max(r.length,1)}return i.length>0?i:null}let n=bn(t);if(n===null)return null;let r=[];for(let t of e.matchAll(n))t[0].length!==0&&t.index!==void 0&&r.push([t.index,t.index+t[0].length]);return r.length>0?r:null}var hn=`\0`,gn=``;function _n(e){return e.query!==hn&&(hn=e.query,gn=e.query.toLowerCase()),gn}var vn=`\0`,yn=null;function bn(e){let t=`${e.matchCase?`1`:`0`}\0${e.query}`;if(t===vn)return yn;vn=t;try{yn=new RegExp(e.query,e.matchCase?`g`:`gi`)}catch{yn=null}return yn}function xn(e,t){return mn(e,t)!==null}var Sn=[{kind:`image`,label:`images`},{kind:`video`,label:`videos`},{kind:`document`,label:`documents`},{kind:`audio`,label:`audio`},{kind:`design`,label:`design_files`}],Cn={image:new Set([`.jpg`,`.jpeg`,`.png`,`.gif`,`.webp`,`.bmp`,`.avif`,`.heic`,`.heif`,`.tif`,`.tiff`,`.svg`,`.ico`,`.tga`,`.dds`,`.hdr`,`.exr`,`.pcx`,`.dib`,`.jxl`,`.jpe`,`.jfif`,`.apng`]),video:new Set([`.mp4`,`.m4v`,`.mov`,`.wmv`,`.avi`,`.mkv`,`.webm`,`.mpg`,`.mpeg`,`.3gp`,`.3g2`,`.ts`,`.m2ts`,`.mts`,`.flv`,`.ogv`,`.asf`,`.vob`,`.rm`,`.rmvb`]),document:new Set([`.pdf`,`.xps`,`.oxps`,`.doc`,`.docx`,`.xls`,`.xlsx`,`.ppt`,`.pptx`,`.odt`,`.ods`,`.odp`]),audio:new Set([`.mp3`,`.m4a`,`.aac`,`.flac`,`.wav`,`.ogg`,`.oga`,`.opus`,`.wma`]),design:new Set([`.psd`,`.psb`,`.ai`,`.eps`])};function wn(e){let t=En(e);for(let{kind:e}of Sn)if(Cn[e].has(t))return e;return null}function Tn(e){return wn(e)!==null}function En(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t).toLowerCase():``}var Dn=(0,V.createContext)({places:{},useIcons:!1}),On=Dn.Provider;function kn(){return(0,V.useContext)(Dn)}function An(e,t){return e.places[i(t)]}function jn(e,t,n){return An(e,t)?.name||n}var K=w(),Mn=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M3 10.5 12 3l9 7.5`}),(0,K.jsx)(`path`,{d:`M5.5 9.5V21h13V9.5`}),(0,K.jsx)(`path`,{d:`M9.5 21v-6h5v6`})]}),Nn=e=>(0,K.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,K.jsx)(`path`,{d:`M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2.5h7.5A2.5 2.5 0 0 1 21 10v7.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z`})}),Pn=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M6 3h8l4 4v14H6z`}),(0,K.jsx)(`path`,{d:`M14 3v4h4`})]}),Fn=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{height:7,rx:2,width:18,x:3,y:5}),(0,K.jsx)(`rect`,{height:7,rx:2,width:18,x:3,y:12}),(0,K.jsx)(`path`,{d:`M7 8.5h.01M7 15.5h.01`})]}),In=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`circle`,{cx:11,cy:11,r:7}),(0,K.jsx)(`path`,{d:`m20 20-3.5-3.5`})]}),Ln=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M12 19V5`}),(0,K.jsx)(`path`,{d:`m5 12 7-7 7 7`})]}),Rn=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M20 11a8 8 0 1 0-2.3 5.7`}),(0,K.jsx)(`path`,{d:`M20 4v7h-7`})]}),zn=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M12 5v14`}),(0,K.jsx)(`path`,{d:`M5 12h14`})]}),Bn=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M19 12H5`}),(0,K.jsx)(`path`,{d:`m12 19-7-7 7-7`})]}),Vn=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M5 12h14`}),(0,K.jsx)(`path`,{d:`m12 5 7 7-7 7`})]}),Hn=e=>(0,K.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`currentColor`,...e,children:(0,K.jsx)(`path`,{d:`M9.2 4.6 19.8 12 9.2 19.4z`})}),Un=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`circle`,{cx:12,cy:12,r:3.2}),(0,K.jsx)(`path`,{d:`M19.5 13.6a7.6 7.6 0 0 0 0-3.2l1.7-1.3-1.9-3.3-2 .8a7.6 7.6 0 0 0-2.8-1.6L14.2 3h-3.8l-.3 2a7.6 7.6 0 0 0-2.8 1.6l-2-.8-1.9 3.3 1.7 1.3a7.6 7.6 0 0 0 0 3.2l-1.7 1.3 1.9 3.3 2-.8a7.6 7.6 0 0 0 2.8 1.6l.3 2h3.8l.3-2a7.6 7.6 0 0 0 2.8-1.6l2 .8 1.9-3.3z`})]}),Wn=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M9 3h6l-1 6 3 3H7l3-3z`}),(0,K.jsx)(`path`,{d:`M12 12v8`})]}),Gn=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M8.5 6h11M8.5 12h11M8.5 18h11`}),(0,K.jsx)(`path`,{d:`M4 6h.01M4 12h.01M4 18h.01`})]}),Kn=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{x:3.5,y:3.5,width:7,height:7,rx:1.5}),(0,K.jsx)(`rect`,{x:13.5,y:3.5,width:7,height:7,rx:1.5}),(0,K.jsx)(`rect`,{x:3.5,y:13.5,width:7,height:7,rx:1.5}),(0,K.jsx)(`rect`,{x:13.5,y:13.5,width:7,height:7,rx:1.5})]}),qn=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`circle`,{cx:12,cy:12,r:8.5}),(0,K.jsx)(`path`,{d:`M12 7.6V12l3.1 2`})]}),Jn=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{x:3.2,y:5,width:17.6,height:14,rx:2.4}),(0,K.jsx)(`path`,{d:`M8.4 9.8h5a3.1 3.1 0 0 1 0 6.2H8.2`}),(0,K.jsx)(`path`,{d:`M10.4 7.5 7.8 9.8l2.6 2.3`})]}),Yn=e=>(0,K.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,K.jsx)(`path`,{d:`M3 12h3.8l2.3-5.5 3.8 11 2.3-5.5H21`})}),Xn=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M4 7h16`}),(0,K.jsx)(`path`,{d:`M9 7V4.5h6V7`}),(0,K.jsx)(`path`,{d:`M6.5 7l1 13h9l1-13`}),(0,K.jsx)(`path`,{d:`M10 11v6M14 11v6`})]}),Zn=e=>(0,K.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,K.jsx)(`path`,{d:`m5 12.5 4.5 4.5L19 6.5`})}),Qn=e=>(0,K.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,K.jsx)(`path`,{d:`m6 6 12 12M18 6 6 18`})}),$n=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 128 128`,...e,children:[(0,K.jsxs)(`defs`,{children:[(0,K.jsxs)(`linearGradient`,{id:`yafm-icon-bg`,x1:0,x2:1,y1:0,y2:1,children:[(0,K.jsx)(`stop`,{offset:0,stopColor:`#4a7bf7`}),(0,K.jsx)(`stop`,{offset:1,stopColor:`#8b5cf6`})]}),(0,K.jsxs)(`linearGradient`,{id:`yafm-icon-line`,x1:0,x2:1,y1:0,y2:0,children:[(0,K.jsx)(`stop`,{offset:0,stopColor:`#6366f1`}),(0,K.jsx)(`stop`,{offset:1,stopColor:`#8b5cf6`})]})]}),(0,K.jsx)(`rect`,{fill:`url(#yafm-icon-bg)`,height:128,rx:30,width:128}),(0,K.jsx)(`path`,{d:`M34 46a9 9 0 0 1 9-9h18a9 9 0 0 1 9 9v6H34z`,fill:`#dbeafe`,opacity:.9}),(0,K.jsx)(`rect`,{fill:`#f8fafc`,height:44,rx:12,width:68,x:30,y:52}),(0,K.jsx)(`rect`,{fill:`url(#yafm-icon-line)`,height:7,rx:3.5,width:32,x:43,y:70})]}),er=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M6 3h9l4 4v14H6z`}),(0,K.jsx)(`path`,{d:`M15 3v4h4`}),(0,K.jsx)(`path`,{d:`M9 12h7M9 15h7M9 18h4`})]}),tr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`m8 8-4 4 4 4`}),(0,K.jsx)(`path`,{d:`m16 8 4 4-4 4`}),(0,K.jsx)(`path`,{d:`m13 5-2 14`})]}),nr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{height:16,rx:2.5,width:18,x:3,y:4}),(0,K.jsx)(`circle`,{cx:8.5,cy:9.5,r:1.4}),(0,K.jsx)(`path`,{d:`m4 17 5-5 4 4 3-3 4 4`})]}),rr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{height:14,rx:2.5,width:14,x:3,y:5}),(0,K.jsx)(`path`,{d:`m17 10 4-2.5v9L17 14z`})]}),q=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M9 17V6l10-2v10`}),(0,K.jsx)(`circle`,{cx:6.5,cy:17.5,r:2.5}),(0,K.jsx)(`circle`,{cx:16.5,cy:15.5,r:2.5})]}),J=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{height:16,rx:2.5,width:16,x:4,y:4}),(0,K.jsx)(`path`,{d:`M12 4v3M12 10v2M12 15v2`})]}),ir=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M6 3h9l4 4v14H6z`}),(0,K.jsx)(`path`,{d:`M15 3v4h4`}),(0,K.jsx)(`path`,{d:`M9 17v-5h1.5a1.5 1.5 0 0 1 0 3H9`})]}),ar=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{height:16,rx:3,width:16,x:4,y:4}),(0,K.jsx)(`path`,{d:`m9 9 3 3-3 3M14 15h3`})]}),or=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M6 20 12 4l6 16`}),(0,K.jsx)(`path`,{d:`M8.5 14h7`})]}),Y=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`ellipse`,{cx:12,cy:6.5,rx:7,ry:2.8}),(0,K.jsx)(`path`,{d:`M5 6.5v5c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8v-5`}),(0,K.jsx)(`path`,{d:`M5 11.5v5c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8v-5`})]}),sr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M6 3h8l4 4v14H6z`}),(0,K.jsx)(`path`,{d:`M9 12h6M9 15h6`})]}),cr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{height:16,rx:2.5,width:16,x:4,y:4}),(0,K.jsx)(`path`,{d:`M4 9h16M4 15h16M10 4v16`})]}),lr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{height:11,rx:2,width:16,x:4,y:4}),(0,K.jsx)(`path`,{d:`M12 15v4M8.5 21l3.5-3 3.5 3`})]}),ur=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M6 3h9l4 4v14H6z`}),(0,K.jsx)(`path`,{d:`M15 3v4h4`}),(0,K.jsx)(`path`,{d:`M9 12h6M9 15h6M9 18h3`})]}),dr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{height:7,rx:1.6,width:7,x:3.5,y:3.5}),(0,K.jsx)(`rect`,{height:7,rx:1.6,width:7,x:13.5,y:3.5}),(0,K.jsx)(`rect`,{height:7,rx:1.6,width:7,x:3.5,y:13.5}),(0,K.jsx)(`rect`,{height:7,rx:1.6,width:7,x:13.5,y:13.5})]}),fr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M4 20h4L20 8l-4-4L4 16z`}),(0,K.jsx)(`path`,{d:`m14 6 4 4`})]}),pr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{x:3.5,y:4,width:17,height:11.5,rx:2}),(0,K.jsx)(`path`,{d:`M8.5 20h7M12 15.5V20`})]}),mr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2.5h7.5A2.5 2.5 0 0 1 21 10v7.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z`}),(0,K.jsx)(`path`,{d:`M8 12.5h8M8 15.5h5`})]}),hr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M12 4v10`}),(0,K.jsx)(`path`,{d:`m8 10.5 4 4 4-4`}),(0,K.jsx)(`path`,{d:`M4.5 19.5h15`})]}),gr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{height:16,rx:2.5,width:18,x:3,y:4}),(0,K.jsx)(`circle`,{cx:8.5,cy:9.5,r:1.4}),(0,K.jsx)(`path`,{d:`m4 17 5-5 4 4 3-3 4 4`})]}),_r=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M9 17V6l10-2v10`}),(0,K.jsx)(`circle`,{cx:6.5,cy:17.5,r:2.5}),(0,K.jsx)(`circle`,{cx:16.5,cy:15.5,r:2.5})]}),vr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{height:14,rx:2.5,width:14,x:3,y:5}),(0,K.jsx)(`path`,{d:`m17 10 4-2.5v9L17 14z`})]}),yr=e=>(0,K.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,K.jsx)(`path`,{d:`m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z`})}),br=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M4 5.5c2.5-1.1 5.2-.9 8 1v14c-2.8-1.9-5.5-2.1-8-1z`}),(0,K.jsx)(`path`,{d:`M20 5.5c-2.5-1.1-5.2-.9-8 1v14c2.8-1.9 5.5-2.1 8-1z`})]}),xr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{x:3.5,y:7.5,width:17,height:12,rx:2}),(0,K.jsx)(`path`,{d:`M9 7.5V5.8C9 4.8 9.8 4 10.8 4h2.4c1 0 1.8.8 1.8 1.8v1.7`}),(0,K.jsx)(`path`,{d:`M3.5 12.5c2.6 1.2 5.4 1.8 8.5 1.8s5.9-.6 8.5-1.8`})]}),Sr=e=>(0,K.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,K.jsx)(`path`,{d:`M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z`})}),Cr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M7.5 8h9A4.5 4.5 0 0 1 21 12.5v.6a3.4 3.4 0 0 1-5.9 2.3L13.6 14h-3.2l-1.5 1.4A3.4 3.4 0 0 1 3 13.1v-.6A4.5 4.5 0 0 1 7.5 8z`}),(0,K.jsx)(`path`,{d:`M7.5 10.8v2.4M6.3 12h2.4`}),(0,K.jsx)(`circle`,{cx:16,cy:11.4,r:.7,fill:`currentColor`,stroke:`none`}),(0,K.jsx)(`circle`,{cx:17.6,cy:13,r:.7,fill:`currentColor`,stroke:`none`})]}),wr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M4 8.5A1.5 1.5 0 0 1 5.5 7h2.1l1.2-2h6.4l1.2 2h2.1A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z`}),(0,K.jsx)(`circle`,{cx:12,cy:12.8,r:3.2})]}),Tr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{x:3.5,y:4.5,width:17,height:15,rx:2}),(0,K.jsx)(`path`,{d:`m7.2 9.8 2.6 2.4-2.6 2.4M12.8 15h4`})]}),Er=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{x:4,y:4,width:16,height:6.4,rx:1.4}),(0,K.jsx)(`rect`,{x:4,y:13.6,width:16,height:6.4,rx:1.4}),(0,K.jsx)(`path`,{d:`M7.6 7.2h.01M7.6 16.8h.01`})]}),Dr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`m12 3 8 4.3v9.4L12 21l-8-4.3V7.3z`}),(0,K.jsx)(`path`,{d:`m4 7.3 8 4.4 8-4.4M12 11.7V21`})]}),Or=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`circle`,{cx:12,cy:12,r:8.5}),(0,K.jsx)(`path`,{d:`M3.5 12h17`}),(0,K.jsx)(`path`,{d:`M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.2-3.6-8.5S9.6 5.9 12 3.5z`})]}),kr=e=>(0,K.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,K.jsx)(`path`,{d:`M12 20.3S4 15.6 4 10.6a4.3 4.3 0 0 1 8-2.2 4.3 4.3 0 0 1 8 2.2c0 5-8 9.7-8 9.7z`})}),Ar=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z`}),(0,K.jsx)(`path`,{d:`M8.5 10.5h7`})]}),jr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,...e,children:[(0,K.jsx)(`rect`,{x:2.5,y:4.5,width:19,height:15,rx:2.5,fill:`none`,stroke:`currentColor`,strokeWidth:1.6}),(0,K.jsx)(`text`,{x:12,y:15.6,textAnchor:`middle`,fontFamily:`Segoe UI, Arial, sans-serif`,fontSize:8.5,fontWeight:700,fill:`currentColor`,stroke:`none`,children:`Aa
    `})]}),Mr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{x:8,y:8,width:12,height:12,rx:2}),(0,K.jsx)(`path`,{d:`M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2`})]}),Nr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`circle`,{cx:6,cy:6,r:2.5}),(0,K.jsx)(`circle`,{cx:6,cy:18,r:2.5}),(0,K.jsx)(`path`,{d:`M8 7.5 20 17M8 16.5 20 7`})]}),Pr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M9 4h6l1 2h3v14H5V6h3z`}),(0,K.jsx)(`path`,{d:`M9 12h6M9 16h6`})]}),X=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M12 16V4`}),(0,K.jsx)(`path`,{d:`m7 9 5-5 5 5`}),(0,K.jsx)(`path`,{d:`M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5`})]}),Fr=e=>(0,K.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,K.jsx)(`path`,{d:`M8 5.5v13l10-6.5z`})}),Ir=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{x:3,y:4,width:18,height:16,rx:2}),(0,K.jsx)(`path`,{d:`M12 4v16`})]}),Lr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{x:3,y:4,width:18,height:16,rx:2}),(0,K.jsx)(`path`,{d:`M15 4v16`})]}),Rr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`currentColor`,...e,children:[(0,K.jsx)(`circle`,{cx:5,cy:12,r:1.6}),(0,K.jsx)(`circle`,{cx:12,cy:12,r:1.6}),(0,K.jsx)(`circle`,{cx:19,cy:12,r:1.6})]}),zr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{height:10,rx:2,width:14,x:5,y:10}),(0,K.jsx)(`path`,{d:`M8 10V7a4 4 0 0 1 8 0v3`}),(0,K.jsx)(`path`,{d:`M12 14v2`})]}),Br=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M10 13a5 5 0 0 0 7.07 0l2.12-2.12a5 5 0 0 0-7.07-7.07L11 4.93`}),(0,K.jsx)(`path`,{d:`M14 11a5 5 0 0 0-7.07 0L4.81 13.12a5 5 0 0 0 7.07 7.07L13 19.07`})]}),Vr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z`}),(0,K.jsx)(`circle`,{cx:12,cy:12,r:3})]}),Hr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M10.6 5.2A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 3.9`}),(0,K.jsx)(`path`,{d:`M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7c1.9 0 3.6-.6 5.1-1.5`}),(0,K.jsx)(`path`,{d:`M9.9 9.9a3 3 0 0 0 4.2 4.2`}),(0,K.jsx)(`path`,{d:`m3 3 18 18`})]}),Ur=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.83-.44-1.12-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h1.99c3.05 0 5.56-2.5 5.56-5.55C21.97 6.01 17.46 2 12 2z`}),(0,K.jsx)(`path`,{d:`M13.5 6.5h.01M17.5 10.5h.01M8.5 7.5h.01M6.5 12.5h.01`})]}),Wr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M20.5 13.3 11.2 4H4v7.2l9.3 9.3a1.4 1.4 0 0 0 2 0l5.2-5.2a1.4 1.4 0 0 0 0-2z`}),(0,K.jsx)(`path`,{d:`M8.2 8.2h.01`})]}),Gr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{x:2.5,y:5.5,width:19,height:13,rx:2.2}),(0,K.jsx)(`path`,{d:`M6.5 9.5h.01M10 9.5h.01M13.5 9.5h.01M17 9.5h.01M6.5 13h.01M17 13h.01M9 13.5h6`})]}),Kr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`rect`,{x:3.5,y:3.5,width:17,height:17,rx:4.5}),(0,K.jsx)(`path`,{d:`m12 7.2 1.5 3.3 3.3 1.5-3.3 1.5-1.5 3.3-1.5-3.3L7.2 12l3.3-1.5z`})]}),qr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M4 7h16`}),(0,K.jsx)(`path`,{d:`M9.5 7V5.2c0-.7.5-1.2 1.2-1.2h2.6c.7 0 1.2.5 1.2 1.2V7`}),(0,K.jsx)(`path`,{d:`m6.6 7 .9 12a1.6 1.6 0 0 0 1.6 1.5h5.8a1.6 1.6 0 0 0 1.6-1.5l.9-12`}),(0,K.jsx)(`path`,{d:`m10.2 11.2 3.6 3.6M13.8 11.2l-3.6 3.6`})]}),Z=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`path`,{d:`M8.5 20.5H20.5`}),(0,K.jsx)(`path`,{d:`m14.2 4.1 5.7 5.7a1.5 1.5 0 0 1 0 2.1l-6.3 6.3a1.5 1.5 0 0 1-2.1 0l-5.7-5.7a1.5 1.5 0 0 1 0-2.1l6.3-6.3a1.5 1.5 0 0 1 2.1 0z`}),(0,K.jsx)(`path`,{d:`m9.9 7.8 6.6 6.6`})]}),Jr=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,K.jsx)(`circle`,{cx:6,cy:5,r:2.2}),(0,K.jsx)(`circle`,{cx:6,cy:19,r:2.2}),(0,K.jsx)(`circle`,{cx:18,cy:7,r:2.2}),(0,K.jsx)(`path`,{d:`M6 7.2v9.6`}),(0,K.jsx)(`path`,{d:`M18 9.2v.8a4 4 0 0 1-4 4H6`})]});function Q(e,t){return({size:n=t,...r})=>(0,K.jsx)(e,{"aria-hidden":!0,height:n,width:n,...r})}var Yr=Q(Mn,18),Xr=Q(Nn,18),Zr=Q(Pn,18),Qr=Q(Fn,18),$r=Q(In,16),ei=Q(Ln,16),ti=Q(Rn,16),ni=Q(zn,16),ri=Q(Bn,16),ii=Q(Vn,16),ai=Q(Hn,12),oi=Q(Un,18),si=Q(Wn,14),ci=Q(Gn,14),li=Q(Kn,14),ui=Q(Jr,14),di=Q(qn,18),fi=Q(Jn,16),pi=Q(Yn,18),mi=Q(Xn,18),hi=Q(Zn,14),gi=Q(Qn,14),_i=Q(Vr,14),vi=Q(Hr,14),yi=Q($n,18),bi=Q(er,18),xi=Q(tr,18),Si=Q(nr,18),Ci=Q(rr,18),wi=Q(q,18),Ti=Q(J,18),Ei=Q(ir,18),Di=Q(ar,18),Oi=Q(or,18),ki=Q(Y,18),Ai=Q(sr,18),ji=Q(cr,18),Mi=Q(lr,18),Ni=Q(ur,18),Pi=Q(dr,18),Fi=Q(fr,16),Ii=Q(pr,18),Li=Q(mr,18),Ri=Q(hr,18),zi=Q(gr,18),Bi=Q(_r,18),Vi=Q(vr,18),Hi=Q(yr,18),Ui=Q(br,18),Wi=Q(xr,18),Gi=Q(Sr,18),Ki=Q(Cr,18),qi=Q(wr,18),Ji=Q(Tr,18),Yi=Q(Er,18),Xi=Q(Dr,18),Zi=Q(Or,18),Qi=Q(kr,18),$i=Q(Ar,14),ea=Q(jr,14),ta=Q(Mr,16),na=Q(Nr,16),ra=Q(Pr,16),ia=Q(X,16),aa=Q(Fr,16),oa=Q(Ir,16),sa=Q(Lr,16),ca=Q(Rr,16),la=Q(zr,14),ua=Q(Ur,18),da=Q(Wr,18),fa=Q(Gr,18),pa=Q(Kr,18),ma=Q(qr,18),ha=Q(Z,18),ga=Q(Br,14),_a={file:Zr,folder:Xr,text:bi,code:xi,image:Si,video:Ci,audio:wi,archive:Ti,pdf:Ei,executable:Di,font:Oi,database:ki,config:Ai,spreadsheet:ji,presentation:Mi,document:Ni},va={".png":`image`,".jpg":`image`,".jpeg":`image`,".gif":`image`,".webp":`image`,".bmp":`image`,".svg":`image`,".ico":`image`,".avif":`image`,".tif":`image`,".tiff":`image`,".mp4":`video`,".mkv":`video`,".avi":`video`,".mov":`video`,".webm":`video`,".wmv":`video`,".flv":`video`,".m4v":`video`,".mpg":`video`,".mpeg":`video`,".mp3":`audio`,".flac":`audio`,".wav":`audio`,".ogg":`audio`,".m4a":`audio`,".aac":`audio`,".wma":`audio`,".opus":`audio`,".zip":`archive`,".rar":`archive`,".7z":`archive`,".tar":`archive`,".gz":`archive`,".bz2":`archive`,".xz":`archive`,".zst":`archive`,".iso":`archive`,".cs":`code`,".js":`code`,".mjs":`code`,".ts":`code`,".tsx":`code`,".jsx":`code`,".py":`code`,".java":`code`,".kt":`code`,".rs":`code`,".go":`code`,".c":`code`,".h":`code`,".cpp":`code`,".hpp":`code`,".csproj":`code`,".sln":`code`,".json":`code`,".xml":`code`,".yml":`code`,".yaml":`code`,".toml":`code`,".sh":`code`,".ps1":`code`,".bat":`code`,".cmd":`code`,".lua":`code`,".html":`code`,".css":`code`,".scss":`code`,".txt":`text`,".md":`text`,".log":`text`,".rtf":`document`,".pdf":`pdf`,".doc":`document`,".docx":`document`,".odt":`document`,".pages":`document`,".xls":`spreadsheet`,".xlsx":`spreadsheet`,".csv":`spreadsheet`,".ods":`spreadsheet`,".ppt":`presentation`,".pptx":`presentation`,".odp":`presentation`,".exe":`executable`,".msi":`executable`,".com":`executable`,".appimage":`executable`,".dll":`executable`,".lnk":`executable`,".ttf":`font`,".otf":`font`,".woff":`font`,".woff2":`font`,".db":`database`,".sqlite":`database`,".sqlite3":`database`,".mdb":`database`,".ini":`config`,".cfg":`config`,".conf":`config`,".env":`config`,".properties":`config`};function ya(e){let t=e.lastIndexOf(`.`);return t>0?va[e.slice(t).toLowerCase()]??`file`:`file`}function ba({name:e,size:t}){let n=_a[e??`file`]??Zr;return(0,K.jsx)(n,{size:t})}var xa={file:`file`,folder:`folder`,text:`text_file`,code:`source_file`,image:`image`,video:`video_2`,audio:`audio`,archive:`archive`,pdf:`pdf`,executable:`application`,font:`font`,database:`database`,config:`configuration`,spreadsheet:`spreadsheet`,presentation:`presentation`,document:`document`};function Sa(e,t,n,r){let i=e.toLowerCase();if(i.endsWith(`.lnk`))return r(`shortcut`);if(i.endsWith(`.url`)||i.endsWith(`.website`))return r(`internet_shortcut`);if(n!=null)return r(t?`folder_link`:`symbolic_link`);if(t)return r(`folder`);let a=e.lastIndexOf(`.`),o=a>0&&a<e.length-1?e.slice(a+1).toUpperCase():``,s=r(xa[ya(e)]??`file`);return o.length>0?`${o} ${s}`:r(`file`)}var Ca=Date.now(),wa=new Set,Ta=null,Ea=()=>{Ca=Date.now();for(let e of wa)e()};function Da(e){return wa.add(e),Ta===null&&(Ta=window.setInterval(Ea,1e3)),()=>{wa.delete(e),wa.size===0&&Ta!==null&&(window.clearInterval(Ta),Ta=null)}}function Oa(){return Ca}function ka({value:e}){let t=(0,V.useSyncExternalStore)(Da,Oa);return(0,K.jsx)(K.Fragment,{children:o(e,t)})}var Aa=new Map,ja=new Map,Ma=0;function Na(){try{let e=new URLSearchParams(window.location.search).get(`state`);if(!e)return;let t=e.replace(/-/g,`+`).replace(/_/g,`/`),n=Uint8Array.from(atob(t),e=>e.charCodeAt(0)),r=JSON.parse(new TextDecoder().decode(n));for(let[e,t]of Object.entries(r))typeof t==`string`&&Aa.set(e,t)}catch{}}function Pa(e){return O.available?Aa.get(e)??null:localStorage.getItem(e)}function Fa(e,t){O.available?(Aa.set(e,t),ja.set(e,t),window.clearTimeout(Ma),Ma=window.setTimeout(Ia,200)):localStorage.setItem(e,t)}function Ia(){if(Ma=0,ja.size===0)return;let e=Object.fromEntries(ja);ja.clear(),O.request(`ui.state.set`,{entries:e}).catch(()=>void 0)}function La(){if(ja.size===0)return;let e=Object.fromEntries(ja);ja.clear(),O.request(`ui.state.set`,{entries:e}).catch(()=>void 0)}function Ra(e,t){let n=Pa(e);if(n===null||n===``)return t;let r=Number(n);return Number.isFinite(r)?r:t}function za(e,t){Fa(e,String(t))}function Ba(e){try{return JSON.parse(Pa(e)??`null`)}catch{return null}}function Va(e,t){Fa(e,JSON.stringify(t))}async function Ha(e,t,n){return O.available?(await O.request(`pick.open`,{mode:e,extensions:t,initial:n},2147483647))?.paths[0]??null:null}function Ua(e){return Ha(`folder`,[],e??``)}function Wa(e){return Ha(`file`,e??[],``)}var Ga=null,Ka=null;function qa(e){Ga=e}function Ja(e){return Ga?Ga(e):Promise.resolve()}function Ya(e){Ka=e}function Xa(e,t=!1){return Ka?Ka(e,t):Promise.resolve(null)}async function Za(e,t){if(!O.available)return{ok:!1,error:`Git is unavailable in the browser preview.`};try{return await O.request(t?`git.unstage`:`git.stage`,{paths:e})}catch(e){return{ok:!1,error:e instanceof Error?e.message:String(e)}}}async function Qa(e,t=0,n=50){if(!O.available)throw Error(`Git is unavailable in the browser preview.`);return await O.request(`git.log`,{path:e,skip:t,limit:n})}var $a=[{extension:`.txt`,label:`text_file`},{extension:`.md`,label:`markdown_file`},{extension:`.json`,label:`json_file`},{extension:`.html`,label:`html_file`},{extension:`.css`,label:`css_file`},{extension:`.js`,label:`java_script_file`},{extension:`.ts`,label:`type_script_file`},{extension:`.cs`,label:`c_file`},{extension:`.py`,label:`python_file`},{extension:`.bat`,label:`batch_file`},{extension:`.ps1`,label:`power_shell_file`},{extension:`.csv`,label:`csv_file`},{extension:`.xml`,label:`xml_file`},{extension:`.yml`,label:`yaml_file`}],eo=null,to=0,no=new Set;function ro(){to+=1;for(let e of no)e()}function io(e){return no.add(e),()=>no.delete(e)}function ao(){return to}function oo(e){eo=e,ro()}function so(){return(0,V.useSyncExternalStore)(io,ao,ao),eo}var co=f(),lo=E`
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
    background: rgba(var(--bg-rgb), var(--panel-alpha));
    backdrop-filter: var(--panel-blur);
    -webkit-backdrop-filter: var(--panel-blur);
    box-shadow: var(--shadow-panel);
`;function uo({x:e,y:t,items:n,quick:r=[],onClose:i}){let[a,o]=(0,V.useState)([]),s=(0,V.useRef)(void 0);if((0,V.useEffect)(()=>{let e=e=>e instanceof Element&&e.closest(`[data-yafm-menu]`)!==null,t=t=>{e(t.target)||i()},n=e=>{e.key===`Escape`&&i()},r=()=>i(),a=t=>{e(t.target)||i()};return window.addEventListener(`pointerdown`,t),window.addEventListener(`keydown`,n),window.addEventListener(`blur`,r),window.addEventListener(`resize`,r),window.addEventListener(`scroll`,a,!0),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`keydown`,n),window.removeEventListener(`blur`,r),window.removeEventListener(`resize`,r),window.removeEventListener(`scroll`,a,!0)}},[i]),(0,V.useEffect)(()=>()=>window.clearTimeout(s.current),[]),n.length===0&&r.length===0)return null;let c=Math.max(8,Math.min(e,window.innerWidth-280)),l=Math.max(8,Math.min(t,window.innerHeight-(n.length*32+76))),u=()=>window.clearTimeout(s.current),d=e=>{u(),s.current=window.setTimeout(()=>o(t=>t.slice(0,e)),180)},f=(e,t,n)=>{u();let r=e.currentTarget.getBoundingClientRect(),i=r.right+248>window.innerWidth?Math.max(8,r.left-248):r.right+4,a=Math.min(320,t.length*30+16),s=Math.max(8,Math.min(r.top,window.innerHeight-a-8));o(e=>[...e.slice(0,n),{items:t,left:i,top:s}])},p=e=>{i(),e.onSelect()},m=(e,t)=>{let n=[],r;return e.forEach((e,i)=>{e.group&&e.group!==r&&(n.length>0&&n.push((0,K.jsx)(xo,{},`group-rule-${i}`)),n.push((0,K.jsx)(bo,{children:e.group},`group-${i}`)),r=e.group),e.separatorBefore&&n.length>0&&n.push((0,K.jsx)(xo,{},`rule-${i}`));let a=(e.children?.length??0)>0;n.push((0,K.jsxs)(_o,{$danger:e.danger,$depth:e.depth,"data-shortcut":e.shortcut,disabled:e.disabled,onClick:n=>{a?f(n,e.children,t):p(e)},onPointerEnter:a?n=>f(n,e.children,t):void 0,onPointerLeave:a?()=>d(t):void 0,role:`menuitem`,title:e.tooltip??e.label,type:`button`,children:[(0,K.jsx)(vo,{children:e.loading?(0,K.jsx)(So,{}):e.icon}),(0,K.jsx)(yo,{children:e.label}),a?(0,K.jsx)(ai,{size:12}):e.checked&&(0,K.jsx)(hi,{size:12})]},`${e.label}-${i}`))}),n};return(0,co.createPortal)((0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)(fo,{"data-yafm-menu":!0,onContextMenu:e=>e.preventDefault(),onPointerLeave:()=>d(0),role:`menu`,style:{left:c,top:l,maxHeight:Math.max(160,window.innerHeight-l-8)},children:[r.length>0&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(po,{children:r.map((e,t)=>(0,K.jsxs)(mo,{$danger:e.danger,"data-shortcut":e.shortcut,disabled:e.disabled,onClick:()=>p(e),title:e.label,type:`button`,children:[(0,K.jsx)(ho,{children:e.icon}),(0,K.jsx)(go,{children:e.label})]},`${e.label}-${t}`))}),(0,K.jsx)(xo,{})]}),m(n,0)]}),a.map((e,t)=>(0,K.jsx)(fo,{"data-yafm-menu":!0,onPointerEnter:u,onPointerLeave:()=>d(t),role:`menu`,style:{left:e.left,minWidth:240,top:e.top,maxHeight:Math.max(160,window.innerHeight-e.top-8)},children:m(e.items,t+1)},`${t}-${e.left}-${e.top}`))]}),document.body)}var fo=j.div`
    position: fixed;
    z-index: 5000;
    display: flex;
    flex-direction: column;
    min-width: 280px;
    max-height: calc(100vh - 16px);
    overflow-y: auto;
    padding: 6px;
    ${lo}
    ${Be}
    transform-origin: top left;
`,po=j.div`
    display: flex;
    gap: 2px;
    padding: 3px;
`,mo=j.button`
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
`,ho=j.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
`,go=j.span`
    max-width: 66px;
    overflow: hidden;
    font-size: 10px;
    line-height: 1.2;
    text-overflow: ellipsis;
    white-space: nowrap;
`,_o=j.button`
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
`,vo=j.span`
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: var(--text-muted);

    img {
        display: block;
    }
`,yo=j.span`
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,bo=j.div`
    padding: 7px 10px 3px;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--text-muted);
`,xo=j.span`
    display: block;
    height: 1px;
    margin: 4px 8px;
    background: var(--border-color);
`,So=j.span`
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
`;function Co({menu:e,directory:t,target:n,shortcuts:r,canPaste:a=!1,onClose:o,onOpen:s,onOpenFile:c,onSelectEntry:l,onOpenExternally:u,onRename:d,onDelete:f,onCopy:p,onPaste:m,onCreateFolder:h,onCreateFile:g,creationOnly:_=!1,onRefresh:b,onAddToTray:x,onAddFavorite:C,onRemoveFavorite:w,favoritePaths:T,onExtractArchive:E,onOpenAsArchive:O,onAddToStartMenu:k,allowCompression:ee=!1,platform:A,onCompressTo:te,onArchiveCreated:j,gitEntries:ne,onGitChanged:re}){let M=D(),ie=so(),N=y(t),ae=A===`windows`,[oe,se]=(0,V.useState)({verbs:[],safe:!0,loading:!1}),[ce,le]=(0,V.useState)({recommended:[],other:[],loading:!1}),[ue,de]=(0,V.useState)(null),fe=(0,V.useRef)(0),pe=(0,V.useRef)(0),me=e?.paths.length===1,he=e?.background?t?[t]:[]:e?.paths??[],ge=e?.background?t||null:me&&n?.isDirectory?n.path:null;if((0,V.useEffect)(()=>{if(!e){se({verbs:[],safe:!0,loading:!1}),le({recommended:[],other:[],loading:!1});return}let t=++fe.current;se({verbs:[],safe:!0,loading:ae&&he.length>0&&!N}),ae&&he.length>0&&!N&&Ht(he).then(e=>{fe.current===t&&se({...e,loading:!1})},()=>{fe.current===t&&se({verbs:[],safe:!0,loading:!1})});let r=++pe.current;!N&&me&&n&&ae?(le({recommended:[],other:[],loading:!0}),Rt(n.path).then(e=>{pe.current===r&&le({...e,loading:!1})},()=>{pe.current===r&&le({recommended:[],other:[],loading:!1})})):le({recommended:[],other:[],loading:!1})},[e,me,n?.path,n?.isDirectory,he.length,N]),(0,V.useEffect)(()=>{if(!e||N||!ge){de(null);return}let t=!0;return kt(ge).then(e=>{t&&de(e)},()=>{t&&de(null)}),()=>{t=!1}},[e,ge,N]),!e)return null;let P=[],_e=[],F=new Set((T??[]).map(i)),I=e.background?t?[t]:[]:e.paths,ve=I.length>0&&I.every(e=>F.has(i(e))),ye=()=>n?be(n.path,n.isDirectory):`Archive`,be=(e,t)=>{let n=v(e);if(t)return n||`Archive`;let r=n.lastIndexOf(`.`);return r>0?n.slice(0,r):n||`Archive`},xe=async(e,n=ye())=>{let r=await Wt(e,{directory:t,name:n,format:`zip`,level:5});r.ok&&r.path?j?.(r.path,!0):Ja(r.error??M(`could_not_create_the_archive`))},Se=async e=>{try{await navigator.clipboard.writeText(e.join(`
`))}catch{}},Ce=new Map(Object.entries(ne??{}).map(([e,t])=>[e.toLowerCase(),t])),we=e=>Ce.get(v(e).toLowerCase())??null,L=async(e,t)=>{let n=await Za(e,t);n.ok?re?.():Ja(n.error??M(`git_index_change_failed`))},Te=async()=>{if(!ge||ue===null)return;let e=await At(ge,!ue);e.ok?(de(e.enabled),b?.()):Ja(e.error??M(`could_not_change_the_case_sensitivity`))},Ee=async(e,t,n,r,i=!1)=>{let a=n.replace(/[\\/]+$/,``),o=await jt(e,t,`${a}\\${r}`);if(!i&&!o.ok&&/exist/i.test(o.error??``))for(let n=1;n<=9&&(o=await jt(e,t,`${a}\\${To(r,n)}`),!o.ok&&/exist/i.test(o.error??``));n++);o.ok?b?.():Ja(o.error??M(`could_not_create_the_link`))},De=async e=>{if(!n)return;let r=await Ua(t);r&&await Ee(e,n.path,r,v(n.path),e.endsWith(`-copy`))},Oe=async e=>{let n=ie?.paths??[];for(let r of n){let n=e===`symbolic-file`&&r.isDirectory?`symbolic-folder`:e===`symbolic-folder`&&!r.isDirectory?`symbolic-file`:e;if(n===`hard`&&r.isDirectory)continue;let a=n===`smart-copy`||n===`smart-mirror`||n===`multi-version-smart-copy`||n===`hard-copy`||n===`symbolic-copy`;if(a&&!r.isDirectory)continue;let o=r.path.replace(/[\\/][^\\/]+$/,``),s=i(o)===i(t);await Ee(n,r.path,t,v(r.path),a&&!s)}},ke=async()=>{let t=(await wt(e?.paths??[])).filter(e=>e.exists).map(e=>({path:e.path,isDirectory:e.isDirectory}));t.length>0&&oo({paths:t})},Ae=()=>{let e=ie?.paths??[];if(e.length===0)return[];let t=e.some(e=>!e.isDirectory),n=e.some(e=>e.isDirectory);return[{label:M(`cancel_selected_link`),icon:(0,K.jsx)(gi,{size:14}),onSelect:()=>oo(null)},...t?[{label:M(`hard_link`),icon:(0,K.jsx)(Zr,{size:14}),separatorBefore:!0,onSelect:()=>void Oe(`hard`)}]:[],{label:M(`symbolic_link`),icon:(0,K.jsx)(Zr,{size:14}),separatorBefore:!t,onSelect:()=>void Oe(`symbolic-file`)},...n?[...ae?[{label:M(`directory_junction`),icon:(0,K.jsx)(Xr,{size:14}),onSelect:()=>void Oe(`junction`)}]:[],{label:M(`smart_copy`),icon:(0,K.jsx)(ta,{size:14}),separatorBefore:!0,onSelect:()=>void Oe(`smart-copy`)},{label:M(`smart_mirror`),icon:(0,K.jsx)(ta,{size:14}),onSelect:()=>void Oe(`smart-mirror`)},{label:M(`multi_version_smart_copy`),icon:(0,K.jsx)(ta,{size:14}),onSelect:()=>void Oe(`multi-version-smart-copy`)},{label:M(`hardlink_copy`),icon:(0,K.jsx)(ta,{size:14}),separatorBefore:!0,onSelect:()=>void Oe(`hard-copy`)},{label:M(`symbolic_link_copy`),icon:(0,K.jsx)(ta,{size:14}),onSelect:()=>void Oe(`symbolic-copy`)}]:[]]};if(e.background){if(h&&_e.push({label:M(`new_folder`),icon:(0,K.jsx)(ni,{size:16}),shortcut:ln(r.newFolder),onSelect:h}),g||h){let e=[];h&&(e.push({label:M(`folder`),icon:(0,K.jsx)(Xr,{size:14}),onSelect:()=>h(!1)}),!N&&ae&&e.push({label:M(`case_sensitive_folder`),icon:(0,K.jsx)(ea,{size:14}),onSelect:()=>h(!0)})),g&&e.push(...$a.map((e,t)=>({label:`${M(e.label)} (${e.extension})`,icon:(0,K.jsx)(Zr,{size:14}),separatorBefore:t===0,onSelect:()=>g(e.extension)}))),P.push({label:M(`new`),icon:(0,K.jsx)(ni,{size:14}),children:e,onSelect:()=>void 0})}if(N||P.push({label:M(`create_link`),icon:(0,K.jsx)(ia,{size:14}),disabled:!ie,children:Ae(),onSelect:()=>void 0}),_)return(0,K.jsx)(uo,{items:P,onClose:o,quick:_e,x:e.x,y:e.y});!N&&s&&P.push({label:M(`open_in_new_tab`),icon:(0,K.jsx)(ni,{size:14}),onSelect:()=>s(t,!0)}),P.push({label:M(`copy_as_path`),icon:(0,K.jsx)(ta,{size:14}),onSelect:()=>void Se([t])}),x&&P.push({label:M(`add_to_file_tray`),icon:(0,K.jsx)(Xi,{size:14}),onSelect:()=>x([t])}),!N&&(ve?w:C)&&P.push({label:M(ve?`remove_from_favorites`:`add_to_favorites`),icon:ve?(0,K.jsx)($i,{size:14}):(0,K.jsx)(Qi,{size:14}),onSelect:()=>ve?w?.([t]):C?.([t])}),!N&&ue!==null&&P.push({label:M(`case_sensitive_names`),icon:(0,K.jsx)(ea,{size:14}),checked:ue,onSelect:()=>void Te()}),!N&&ee&&(P.push({label:M(`open_in_terminal`),icon:(0,K.jsx)(Ji,{size:14}),onSelect:()=>void Lt(t)}),P.push({label:M(ae?`show_in_explorer`:`show_in_file_manager`),icon:(0,K.jsx)(Xr,{size:14}),separatorBefore:!0,onSelect:()=>void Vt(t)})),m&&_e.push({label:M(`paste`),icon:(0,K.jsx)(ra,{size:16}),disabled:!a,shortcut:ln(r.paste),onSelect:()=>m(t)}),N||_e.push({label:M(`properties`),icon:(0,K.jsx)(oi,{size:16}),shortcut:ln(r.properties),onSelect:()=>void Nt([t])})}else{if(l&&P.push({label:M(`choose`),icon:(0,K.jsx)(hi,{size:14}),onSelect:()=>{l(n?e.paths.length>1?[...e.paths]:[n.path]:[...e.paths])}}),s&&P.push({label:M(`open`),icon:(0,K.jsx)(ii,{size:14}),onSelect:()=>{n?.isDirectory?s(n.path):n&&(u??c)?.(n.path)}}),n?.isDirectory&&(s&&P.push({label:M(`open_in_new_tab`),icon:(0,K.jsx)(ni,{size:14}),onSelect:()=>s(n.path,!0)}),m&&P.push({label:M(`paste_into_folder`),icon:(0,K.jsx)(ra,{size:14}),disabled:!a,onSelect:()=>m(n.path)}),N||P.push({label:M(`open_in_terminal`),icon:(0,K.jsx)(Ji,{size:14}),onSelect:()=>void Lt(n.path)})),!N&&me&&n&&!n.isDirectory&&O&&P.push({label:M(`open_as_archive`),icon:(0,K.jsx)(Ti,{size:14}),onSelect:()=>O(n.path)}),!N&&re&&e.paths.length>0){let t=[],n=[];for(let r of e.paths){let e=we(r);e!==null&&e!==`!!`&&((e===`??`||e[1]!==`.`)&&n.push(r),e!==`??`&&e[0]!==`.`&&t.push(r))}let r=[];n.length>0&&r.push({label:M(`git_stage`),icon:(0,K.jsx)(ui,{size:14}),onSelect:()=>void L(n,!1)}),t.length>0&&r.push({label:M(`git_unstage`),icon:(0,K.jsx)(ui,{size:14}),onSelect:()=>void L(t,!0)}),r.length>0&&P.push({label:M(`git`),icon:(0,K.jsx)(ui,{size:14}),separatorBefore:!0,children:r,onSelect:()=>void 0})}if(!N&&me&&n&&!n.isDirectory&&S(n.path)&&E&&P.push({label:M(`extract_archive`),icon:(0,K.jsx)(Ti,{size:14}),separatorBefore:!0,children:[{label:M(`extract_here`),icon:(0,K.jsx)(Ti,{size:14}),onSelect:()=>E(n.path,`here`)},{label:M(`extract_to_a_folder_named_after_the_archive`),icon:(0,K.jsx)(Ti,{size:14}),onSelect:()=>E(n.path,`named`)},{label:M(`auto_extract_to_the_current_folder`),icon:(0,K.jsx)(Ti,{size:14}),onSelect:()=>E(n.path,`auto`)},{label:M(`extract_here_and_delete`),icon:(0,K.jsx)(Ti,{size:14}),separatorBefore:!0,onSelect:()=>E(n.path,`here-delete`)},{label:M(`extract_to_a_folder_and_delete_archive`),icon:(0,K.jsx)(Ti,{size:14}),onSelect:()=>E(n.path,`named-delete`)},{label:M(`auto_extract_and_delete_archive`),icon:(0,K.jsx)(Ti,{size:14}),onSelect:()=>E(n.path,`auto-delete`)},{label:M(`extract_to`),icon:(0,K.jsx)(Xr,{size:14}),separatorBefore:!0,onSelect:()=>E(n.path,`choose`)}],onSelect:()=>void 0}),A===`windows`&&!N&&me&&n&&k&&P.push({label:M(`add_to_start_menu`),icon:(0,K.jsx)(Hi,{size:14}),separatorBefore:!0,children:[{label:M(`add_to_user_start_menu`),icon:(0,K.jsx)(Hi,{size:14}),onSelect:()=>k(n.path,`user`,!1)},{label:M(`pin_to_user_start_menu`),icon:(0,K.jsx)(si,{size:14}),onSelect:()=>k(n.path,`user`,!0)},{label:M(`add_to_global_start_menu`),icon:(0,K.jsx)(Zi,{size:14}),separatorBefore:!0,onSelect:()=>k(n.path,`machine`,!1)},{label:M(`pin_to_global_start_menu`),icon:(0,K.jsx)(si,{size:14}),onSelect:()=>k(n.path,`machine`,!0)}],onSelect:()=>void 0}),!N&&ae&&me&&n){let e=[];if(ce.loading)e.push({label:M(`loading_apps`),loading:!0,disabled:!0,onSelect:()=>void 0});else{for(let t of ce.recommended)e.push({label:t.name,group:M(`suggested_apps`),icon:t.icon?(0,K.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,K.jsx)(Di,{size:14}),onSelect:()=>void W(n.path,t.path).then(e=>{e||It(n.path)})});for(let t of ce.other)e.push({label:t.name,group:M(`other_apps`),icon:t.icon?(0,K.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,K.jsx)(Di,{size:14}),onSelect:()=>void W(n.path,t.path).then(e=>{e||It(n.path)})})}e.push({label:M(`choose_another_app`),icon:(0,K.jsx)(Di,{size:14}),separatorBefore:!0,onSelect:()=>void It(n.path)}),P.push({label:M(`open_with_2`),icon:(0,K.jsx)(Di,{size:14}),children:e,onSelect:()=>void It(n.path)})}if(!N&&A===`windows`&&e.paths.length>0&&P.push({label:M(`share`),icon:(0,K.jsx)(ia,{size:14}),separatorBefore:!0,onSelect:()=>void Ft(e.paths).then(e=>{e.ok||Ja(e.error??M(`could_not_open_the_share_sheet`))})}),N||P.push({label:M(`compress`),icon:(0,K.jsx)(Ti,{size:14}),separatorBefore:!0,children:[{label:M(`compress_to_zip`),icon:(0,K.jsx)(Ti,{size:14}),onSelect:()=>void xe(e.paths)},{label:M(`compress_to`),icon:(0,K.jsx)(Ti,{size:14}),onSelect:()=>te?.(e.paths,ye())}],onSelect:()=>void 0}),!N&&(e?.paths.length??0)>0){let e=[{label:M(`select_link_source`),icon:(0,K.jsx)(ia,{size:14}),onSelect:()=>void ke()},...ie?[{label:M(`cancel_selected_link`),icon:(0,K.jsx)(gi,{size:14}),onSelect:()=>oo(null)}]:[],...me&&n?n.isDirectory?[{label:M(`symbolic_link`),icon:(0,K.jsx)(Xr,{size:14}),separatorBefore:!0,onSelect:()=>void De(`symbolic-folder`)},...ae?[{label:M(`directory_junction`),icon:(0,K.jsx)(Xr,{size:14}),onSelect:()=>void De(`junction`)}]:[],{label:M(`smart_copy`),icon:(0,K.jsx)(ta,{size:14}),separatorBefore:!0,onSelect:()=>void De(`smart-copy`)},{label:M(`smart_mirror`),icon:(0,K.jsx)(ta,{size:14}),onSelect:()=>void De(`smart-mirror`)},{label:M(`multi_version_smart_copy`),icon:(0,K.jsx)(ta,{size:14}),onSelect:()=>void De(`multi-version-smart-copy`)},{label:M(`hardlink_copy`),icon:(0,K.jsx)(ta,{size:14}),separatorBefore:!0,onSelect:()=>void De(`hard-copy`)},{label:M(`symbolic_link_copy`),icon:(0,K.jsx)(ta,{size:14}),onSelect:()=>void De(`symbolic-copy`)}]:[{label:M(`symbolic_link`),icon:(0,K.jsx)(Zr,{size:14}),separatorBefore:!0,onSelect:()=>void De(`symbolic-file`)},{label:M(`hard_link`),icon:(0,K.jsx)(Zr,{size:14}),onSelect:()=>void De(`hard`)}]:[]];P.push({label:M(`create_link`),icon:(0,K.jsx)(ia,{size:14}),children:e,onSelect:()=>void 0})}!N&&n?.isDirectory&&ue!==null&&P.push({label:M(`case_sensitive_names`),icon:(0,K.jsx)(ea,{size:14}),checked:ue,onSelect:()=>void Te()}),P.push({label:M(`copy_as_path`),icon:(0,K.jsx)(ta,{size:14}),onSelect:()=>void Se(e.paths)}),x&&P.push({label:M(`add_to_file_tray`),icon:(0,K.jsx)(Xi,{size:14}),onSelect:()=>x(e.paths)}),!N&&(ve?w:C)&&P.push({label:M(ve?`remove_from_favorites`:`add_to_favorites`),icon:ve?(0,K.jsx)($i,{size:14}):(0,K.jsx)(Qi,{size:14}),onSelect:()=>ve?w?.(I):C?.(I)}),N||P.push({label:M(ae?`show_in_explorer`:`show_in_file_manager`),icon:(0,K.jsx)(Xr,{size:14}),separatorBefore:!0,onSelect:()=>void Vt(I[0])}),p&&_e.push({label:M(`cut`),icon:(0,K.jsx)(na,{size:16}),shortcut:ln(r.cut),onSelect:()=>p(e.paths,!0)},{label:M(`copy`),icon:(0,K.jsx)(ta,{size:16}),shortcut:ln(r.copy),onSelect:()=>p(e.paths,!1)}),me&&n&&d&&_e.push({label:M(`rename`),icon:(0,K.jsx)(Fi,{size:16}),shortcut:ln(r.rename),onSelect:()=>d(n.path)}),f&&_e.push({label:M(`delete`),icon:(0,K.jsx)(mi,{size:16}),danger:!0,shortcut:ln(r.delete),onSelect:()=>f(e.paths)}),N||_e.push({label:M(`properties`),icon:(0,K.jsx)(oi,{size:16}),shortcut:ln(r.properties),onSelect:()=>void Nt(e.paths)})}if(oe.loading)P.push({label:M(`more_actions`),icon:(0,K.jsx)(Di,{size:14}),loading:!0,disabled:!0,separatorBefore:!0,onSelect:()=>void 0});else if(oe.verbs.length>0){let e={items:[],children:new Map};for(let t of oe.verbs){let n=e;for(let e of t.groupPath??[]){let t=n.children.get(e);t||(t={items:[],children:new Map},n.children.set(e,t)),n=t}n.items.push(t)}let t=e=>{for(let t of e.items)if(t.groupIcon)return t.groupIcon;for(let n of e.children.values()){let e=t(n);if(e)return e}return null},n=e=>[...e.items.map(e=>({label:e.label,icon:(0,K.jsx)(wo,{source:e.icon}),disabled:!e.enabled,checked:e.checked,onSelect:()=>void Ut(he,oe.safe,e.verb,e.offset)})),...[...e.children.entries()].map(([e,r])=>({label:e,icon:(0,K.jsx)(wo,{source:t(r)}),children:n(r),onSelect:()=>void 0}))];P.push({label:M(oe.safe?`more_actions`:`more_actions_extensions`),icon:(0,K.jsx)(Di,{size:14}),separatorBefore:!0,children:n(e),onSelect:()=>void 0})}return(0,K.jsx)(uo,{items:P,onClose:o,quick:_e,x:e.x,y:e.y})}function wo({source:e}){if(!e)return null;if(e.startsWith(`data:`))return(0,K.jsx)(`img`,{alt:``,height:14,src:e,width:14});switch(e.startsWith(`icon:`)?e.slice(5):e){case`open`:return(0,K.jsx)(ii,{size:14});case`document`:return(0,K.jsx)(Ni,{size:14});case`cut`:return(0,K.jsx)(na,{size:14});case`copy`:return(0,K.jsx)(ta,{size:14});case`paste`:return(0,K.jsx)(ra,{size:14});case`trash`:return(0,K.jsx)(mi,{size:14});case`pencil`:return(0,K.jsx)(Fi,{size:14});case`gear`:return(0,K.jsx)(oi,{size:14});case`star`:return(0,K.jsx)(Hi,{size:14});case`pin`:return(0,K.jsx)(si,{size:14});case`executable`:return(0,K.jsx)(Di,{size:14});case`share`:return(0,K.jsx)(ia,{size:14});case`arrow`:return(0,K.jsx)(ii,{size:14});default:return(0,K.jsx)(yi,{size:14})}}function To(e,t){let n=e.lastIndexOf(`.`);return n>0?`${e.slice(0,n)} (${t})${e.slice(n)}`:`${e} (${t})`}function Eo({value:e,options:t,onChange:n,disabled:r,width:i,icon:a,tooltip:o,zIndex:s=3200}){let c=D(),[l,u]=(0,V.useState)(null),d=(0,V.useRef)(null),f=t.find(t=>t.value===e)??t[0];return(0,V.useEffect)(()=>{if(!l)return;let e=()=>u(null),t=t=>{let n=t.target;n instanceof Node&&d.current?.contains(n)||n instanceof Element&&n.closest(`[data-select-menu]`)||e()},n=t=>{t.key===`Escape`&&e()};return window.addEventListener(`pointerdown`,t,!0),window.addEventListener(`keydown`,n,!0),window.addEventListener(`blur`,e),window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`pointerdown`,t,!0),window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`blur`,e),window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,e)}},[l]),(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)(Do,{$icon:a!==void 0,"aria-expanded":l!==null,"aria-haspopup":`listbox`,disabled:r,onClick:()=>{if(l){u(null);return}let e=d.current?.getBoundingClientRect();if(!e)return;let n=t.length*31+10,r=e.bottom+4+n>window.innerHeight;u({left:e.left,width:e.width,top:r?void 0:e.bottom+4,bottom:r?window.innerHeight-e.top+4:void 0})},ref:d,style:i&&!a?{width:i}:void 0,title:o??f?.title,type:`button`,children:[a===void 0?(0,K.jsx)(Oo,{children:f?.label??``}):(0,K.jsx)(ko,{children:a}),a===void 0&&(0,K.jsx)(Ao,{children:(0,K.jsx)(ai,{size:11})})]}),l&&(0,co.createPortal)((0,K.jsx)(jo,{"aria-label":c(`options`),"data-select-menu":`true`,$menuZIndex:s,role:`listbox`,style:{bottom:l.bottom,left:l.left,minWidth:l.width,top:l.top},children:t.map(t=>(0,K.jsxs)(Mo,{$active:t.value===e,"aria-selected":t.value===e,onClick:()=>{n(t.value),u(null)},role:`option`,title:t.title,type:`button`,children:[(0,K.jsx)(No,{children:t.label}),t.value===e&&(0,K.jsx)(hi,{size:11})]},t.value))}),document.body)]})}var Do=j.button`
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
`,Oo=j.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ko=j.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-secondary);
`,Ao=j.span`
    display: inline-flex;
    flex-shrink: 0;
    color: var(--text-muted);
    transform: rotate(90deg);
`,jo=j.div`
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
    ${Be}
`,Mo=j.button`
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
`,No=j.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Po=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],Fo=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],Io=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],Lo=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],Ro=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function zo({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=D(),a=(0,V.useRef)(null),[o,s]=(0,V.useState)(e),[c,l]=(0,V.useState)(t),[u,d]=(0,V.useState)(`zip`),[f,p]=(0,V.useState)(`5`),[m,h]=(0,V.useState)(`default`),[g,_]=(0,V.useState)(`none`),[v,y]=(0,V.useState)(``),[b,x]=(0,V.useState)(`0`),[S,C]=(0,V.useState)(!1);(0,V.useEffect)(()=>{a.current?.focus(),a.current?.select();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),n()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[n]);let w=Po.find(e=>e.value===u)??Po[0],T=u===`zip`||u===`zipx`,E=g!==`none`,O=T||u===`7z`,k=u===`zip`||u===`7z`,ee=async()=>{if(S||!c.trim()||!o||E&&v.length===0)return;C(!0);let e=await r({directory:o,name:c.trim(),format:u,level:w.level?Number(f):0,method:T?m:null,encryption:O?g:`none`,password:E?v:void 0,splitSize:k?Number(b):0});C(!1),e&&n()};return(0,co.createPortal)((0,K.jsx)(Bo,{onPointerDown:e=>{e.target===e.currentTarget&&!S&&n()},children:(0,K.jsxs)(Vo,{"aria-modal":`true`,role:`dialog`,children:[(0,K.jsx)(Ho,{children:i(`compress_to`)}),(0,K.jsxs)(Uo,{children:[(0,K.jsx)(Wo,{children:i(`archive_name`)}),(0,K.jsx)(Go,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&ee()}}),(0,K.jsx)(Ko,{children:w.extension})]}),(0,K.jsxs)(Uo,{children:[(0,K.jsx)(Wo,{children:i(`format`)}),(0,K.jsx)(Eo,{onChange:e=>d(e),options:Po.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),(0,K.jsxs)(Uo,{children:[(0,K.jsx)(Wo,{children:i(`method`)}),(0,K.jsx)(Eo,{disabled:!T,onChange:h,options:Fo.map(e=>({...e,label:i(e.label)})),value:T?m:`default`,width:236,zIndex:3700})]}),(0,K.jsxs)(Uo,{children:[(0,K.jsx)(Wo,{children:i(`encryption`)}),(0,K.jsx)(Eo,{disabled:!O,onChange:e=>{_(e),e===`none`&&y(``)},options:Io.map(e=>({...e,label:i(e.label)})),value:O?g:`none`,width:236,zIndex:3700})]}),E&&(0,K.jsxs)(Uo,{children:[(0,K.jsx)(Wo,{children:i(`password`)}),(0,K.jsx)(Go,{autoFocus:!0,onChange:e=>y(e.target.value),type:`password`,value:v})]}),(0,K.jsxs)(Uo,{children:[(0,K.jsx)(Wo,{children:i(`split_volumes`)}),(0,K.jsx)(Eo,{disabled:!k,onChange:x,options:Lo.map(e=>({...e,label:i(e.label)})),value:k?b:`0`,width:236,zIndex:3700})]}),(0,K.jsxs)(Uo,{children:[(0,K.jsx)(Wo,{children:i(`compression_level`)}),(0,K.jsx)(Eo,{disabled:!w.level,onChange:p,options:Ro.map(e=>({...e,label:i(e.label)})),value:w.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,K.jsxs)(Uo,{$stack:!0,children:[(0,K.jsx)(Wo,{children:i(`destination`)}),(0,K.jsxs)(qo,{children:[(0,K.jsx)(Jo,{title:o,children:o}),(0,K.jsx)(Xo,{disabled:S,onClick:()=>void Ua(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,K.jsxs)(Yo,{children:[(0,K.jsx)(Xo,{disabled:S,onClick:n,type:`button`,children:i(`cancel`)}),(0,K.jsx)(Zo,{disabled:S||!c.trim()||E&&v.length===0,onClick:()=>void ee(),type:`button`,children:i(S?`compressing`:`compress`)})]})]})}),document.body)}var Bo=j.div`
    position: fixed;
    inset: 0;
    z-index: 3600;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    ${Fe}
`,Vo=j.div`
    width: min(490px, 100%);
    padding: 18px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${z}
`,Ho=j.h2`
    margin: 0 0 18px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,Uo=j.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,Wo=j.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,Go=j.input`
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
`,Ko=j.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,qo=j.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,Jo=j.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Yo=j.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 20px;
`,Xo=j.button`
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
`,Zo=j(Xo)`
    border-color: rgba(var(--accent-rgb), 0.45);
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--text-primary);
`;function Qo({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=D(),o=(0,V.useRef)(null);return(0,V.useEffect)(()=>{o.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),r()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[r]),(0,co.createPortal)((0,K.jsx)(es,{onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,K.jsxs)(ts,{role:`alertdialog`,"aria-modal":`true`,children:[(0,K.jsx)(ns,{children:a(`the_program_is_running`)}),(0,K.jsx)(rs,{children:t}),(0,K.jsx)(is,{children:e.map(e=>(0,K.jsx)($o,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,K.jsxs)(fs,{children:[(0,K.jsx)(ps,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,K.jsx)(ps,{$primary:!0,onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function $o({program:e,title:t}){let n=L(e.path,!1,!0);return(0,K.jsxs)(as,{title:e.path,children:[(0,K.jsx)(os,{children:n?(0,K.jsx)(ss,{alt:``,src:n}):(0,K.jsx)(cs,{})}),(0,K.jsxs)(ls,{children:[(0,K.jsx)(us,{children:e.name}),(0,K.jsx)(ds,{children:t})]})]})}var es=j.div`
    position: fixed;
    inset: 0;
    z-index: 3600;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.76);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    ${Fe}
`,ts=j.div`
    width: min(520px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${z}
`,ns=j.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,rs=j.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,is=j.div`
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
`,as=j.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,os=j.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,ss=j.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,cs=j.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,ls=j.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,us=j.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ds=j.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`,fs=j.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,ps=j.button`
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
`,ms=new Set([`mp4`,`webm`,`mkv`,`mov`,`m4v`,`avi`,`wmv`,`ogv`]),hs=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),gs=new Set([`png`,`jpg`,`jpeg`,`jfif`,`jpe`,`gif`,`webp`,`bmp`,`avif`,`ico`,`svg`,`apng`]),_s=new Set([`tif`,`tiff`,`psd`,`psb`,`tga`,`dds`,`hdr`,`exr`,`pcx`,`dib`,`jxl`]),vs=new Set([...gs,..._s]),ys=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig`.split(`.`));function bs({info:e,width:t,onWidth:n,open:r=!0,videoAudio:i,videoAutoplay:a,selectionNote:o,emptyNote:s}){let c=D(),[l,u]=(0,V.useState)(!1),[d,f]=(0,V.useState)(!1),[p,m]=(0,V.useState)(!1),[h,g]=(0,V.useState)(0),[_,v]=(0,V.useState)(0),[y,b]=(0,V.useState)(null),[x,S]=(0,V.useState)(!1),[C,w]=(0,V.useState)(!1),T=(0,V.useRef)(null),E=(0,V.useRef)(null),O=(0,V.useRef)(null),k=(0,V.useRef)(null),[ee,A]=(0,V.useState)(()=>{let e=Ra(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))}),te=r?e?.path??null:null,j=B(te),ne=e?xs(e.name):``,re=!!e&&!e.isDirectory&&ms.has(ne),M=!!e&&!e.isDirectory&&hs.has(ne),ie=!!e&&!e.isDirectory&&vs.has(ne),N=!!e&&!e.isDirectory&&ys.has(ne),ae=!!e&&!e.isDirectory&&ne===`pdf`,oe=De(re?j:null,512,e?.modified??0),se=ie&&gs.has(ne),ce=De(ie&&!se?j:null,1024,e?.modified??0),le=Ue(se?j:null,e?.modified??0,ne),ue=Ue(re||M?j:null,e?.modified??0,ne),de=Te(ae?j:null,e?.modified??0),pe=L(!re&&!M&&!ie&&!N&&!ae?j:null,e?.isDirectory??!1);if((0,V.useEffect)(()=>{u(!1),f(!1),m(!1),g(0),v(0),w(!1)},[te]),(0,V.useEffect)(()=>{if(!j||!N){b(null),S(!1);return}let e=!0;return S(!0),b(null),fe(j).then(t=>{e&&(b(t),S(!1))},()=>{e&&(b({text:null,truncated:!1,error:c(`could_not_read_this_file`)}),S(!1))}),()=>{e=!1}},[j,N]),!e&&!s)return null;let me=e=>{O.current={x:e.clientX,width:E.current?.getBoundingClientRect().width??t},e.currentTarget.setPointerCapture(e.pointerId)},he=e=>{let t=O.current;t&&n(Math.max(220,t.width+t.x-e.clientX))},ge=e=>{O.current=null,e.currentTarget.releasePointerCapture(e.pointerId)},P=e=>{k.current={y:e.clientY,height:ee},e.currentTarget.setPointerCapture(e.pointerId)},_e=e=>{let t=k.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);A(n),za(`yafm.preview.media.height`,n)},F=e=>{k.current=null,e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,K.jsxs)(Cs,{$open:r,children:[r&&(0,K.jsx)(ws,{onPointerDown:me,onPointerMove:he,onPointerUp:ge,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,K.jsx)(Ts,{ref:E,style:{width:r?t:0},children:(0,K.jsxs)(Es,{children:[(0,K.jsx)(Xr,{size:56}),(0,K.jsx)(`span`,{children:s})]})})]});let I=()=>{let e=T.current;e&&(e.paused?e.play().catch(()=>void 0):e.pause())};return(0,K.jsxs)(Cs,{$open:r,children:[r&&(0,K.jsx)(ws,{onPointerDown:me,onPointerMove:he,onPointerUp:ge,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,K.jsxs)(Ts,{ref:E,style:{width:r?t:0},children:[(0,K.jsx)(Ds,{style:{height:ee},children:re&&ue&&!l?(0,K.jsxs)(ks,{onPointerEnter:()=>m(!0),onPointerLeave:()=>m(!1),children:[(0,K.jsx)(`video`,{autoPlay:a,controls:!1,muted:!i,onClick:I,onDurationChange:e=>g(e.currentTarget.duration||0),onError:()=>u(!0),onLoadedMetadata:e=>{g(e.currentTarget.duration||0),v(e.currentTarget.currentTime)},onPause:()=>f(!1),onPlay:()=>f(!0),onTimeUpdate:e=>v(e.currentTarget.currentTime),playsInline:!0,poster:oe??void 0,preload:`metadata`,ref:T,src:ue}),(0,K.jsx)(As,{$visible:!d,onClick:I,title:c(`play`),type:`button`,children:(0,K.jsx)(aa,{size:28})}),(0,K.jsxs)(js,{$visible:p,onClick:e=>e.stopPropagation(),children:[(0,K.jsxs)(Ms,{children:[(0,K.jsx)(`span`,{children:Ss(_)}),(0,K.jsx)(`span`,{children:Ss(h)})]}),(0,K.jsx)(Ns,{"aria-label":c(`seek`),max:h||0,min:0,onChange:e=>{let t=T.current;if(!t)return;let n=Number(e.target.value);t.currentTime=n,v(n)},step:.1,type:`range`,value:Math.min(_,h||0)})]})]}):M&&ue?(0,K.jsx)(`audio`,{controls:!0,src:ue}):ie&&(le??ce)?(0,K.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:le??ce}):ae&&de&&!C?(0,K.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>w(!0),src:de}):ae?(0,K.jsx)(Zr,{size:64}):N?(0,K.jsx)(Ps,{children:x||!y?(0,K.jsx)(Is,{children:c(`loading`)}):y.error?(0,K.jsx)(Is,{children:y.error}):(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(Fs,{children:y.text}),y.truncated&&(0,K.jsx)(Is,{children:c(`showing_the_first_256_kb`)})]})}):re&&oe?(0,K.jsx)(`img`,{alt:``,src:oe}):pe?(0,K.jsx)(`img`,{alt:``,src:pe}):e.isDirectory?(0,K.jsx)(Xr,{size:64}):(0,K.jsx)(Zr,{size:64})}),(0,K.jsx)(Os,{onDoubleClick:()=>{A(210),za(`yafm.preview.media.height`,210)},onPointerDown:P,onPointerMove:_e,onPointerUp:F,title:c(`drag_to_resize_double_click_to_reset`)}),(0,K.jsxs)(Ls,{children:[(0,K.jsx)(Rs,{title:e.path,children:e.name}),o&&(0,K.jsx)(zs,{children:o}),(0,K.jsx)(Bs,{children:e.fields.map(e=>(0,K.jsxs)(Vs,{children:[(0,K.jsx)(Hs,{children:e.label}),(0,K.jsx)(Us,{title:e.value,children:e.time===void 0?e.value:(0,K.jsx)(ka,{value:e.time})})]},e.label))})]})]})]})}function xs(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}function Ss(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var Cs=j.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
`,ws=j.div`
    width: 7px;
    flex-shrink: 0;
    border-left: 1px solid var(--border-color);
    cursor: col-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,Ts=j.aside`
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
`,Es=j.div`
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
`,Ds=j.div`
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
`,Os=j.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,ks=j.div`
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
`,As=j.button`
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
`,js=j.div`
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
`,Ms=j.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,Ns=j.input`
    width: 100%;
    height: 12px;
    margin: 0;
    accent-color: var(--accent-primary);
    cursor: pointer;
`,Ps=j.div`
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
    overflow: auto;
    padding: 10px 12px;
    background: rgba(var(--bg-rgb), 0.5);
`,Fs=j.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,Is=j.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,Ls=j.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
`,Rs=j.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,zs=j.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,Bs=j.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,Vs=j.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,Hs=j.span`
    color: var(--text-muted);
`,Us=j.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`,Ws=[`quick`,`frequent`,`recent`,`home`,`drives`,`share`,`favorites`],Gs=[...Ws],Ks={quick:`quick_access`,recent:`recent`,frequent:`frequent`,home:`home`,drives:`drives`,share:`shared`,favorites:`favorites`},qs={folder:e=>(0,K.jsx)(Xr,{size:e}),home:e=>(0,K.jsx)(Yr,{size:e}),desktop:e=>(0,K.jsx)(Ii,{size:e}),documents:e=>(0,K.jsx)(Li,{size:e}),downloads:e=>(0,K.jsx)(Ri,{size:e}),pictures:e=>(0,K.jsx)(zi,{size:e}),music:e=>(0,K.jsx)(Bi,{size:e}),videos:e=>(0,K.jsx)(Vi,{size:e}),drive:e=>(0,K.jsx)(Qr,{size:e}),image:e=>(0,K.jsx)(Si,{size:e}),video:e=>(0,K.jsx)(Ci,{size:e}),audio:e=>(0,K.jsx)(wi,{size:e}),text:e=>(0,K.jsx)(bi,{size:e}),code:e=>(0,K.jsx)(xi,{size:e}),clock:e=>(0,K.jsx)(di,{size:e}),star:e=>(0,K.jsx)(Hi,{size:e}),file:e=>(0,K.jsx)(Zr,{size:e}),archive:e=>(0,K.jsx)(Ti,{size:e}),pdf:e=>(0,K.jsx)(Ei,{size:e}),executable:e=>(0,K.jsx)(Di,{size:e}),font:e=>(0,K.jsx)(Oi,{size:e}),database:e=>(0,K.jsx)(ki,{size:e}),config:e=>(0,K.jsx)(Ai,{size:e}),spreadsheet:e=>(0,K.jsx)(ji,{size:e}),presentation:e=>(0,K.jsx)(Mi,{size:e}),document:e=>(0,K.jsx)(Ni,{size:e}),app:e=>(0,K.jsx)(yi,{size:e}),gear:e=>(0,K.jsx)(oi,{size:e}),pin:e=>(0,K.jsx)(si,{size:e}),trash:e=>(0,K.jsx)(mi,{size:e}),overview:e=>(0,K.jsx)(Pi,{size:e}),book:e=>(0,K.jsx)(Ui,{size:e}),briefcase:e=>(0,K.jsx)(Wi,{size:e}),cloud:e=>(0,K.jsx)(Gi,{size:e}),gamepad:e=>(0,K.jsx)(Ki,{size:e}),camera:e=>(0,K.jsx)(qi,{size:e}),terminal:e=>(0,K.jsx)(Ji,{size:e}),server:e=>(0,K.jsx)(Yi,{size:e}),package:e=>(0,K.jsx)(Xi,{size:e}),globe:e=>(0,K.jsx)(Zi,{size:e}),heart:e=>(0,K.jsx)(Qi,{size:e}),share:e=>(0,K.jsx)(Yi,{size:e}),favorites:e=>(0,K.jsx)(Qi,{size:e})};function Js(e){return e.startsWith(`folder:`)?`folder`:e.split(`:`)[0]}function Ys(e){let t=e?.overviewPanels,n=e?.overviewHidden??[],r=[...new Set(t??Ws)].filter(e=>!n.includes(e)&&(e.startsWith(`folder:`)||Gs.some(t=>e===t||e.startsWith(`${t}:`)))),i=e?.overviewTitles??{},a=e?.overviewViews??{},o=e?.overviewIcons??{},s=e?.overviewPinned??[`quick`,`frequent`,`recent`,`drives`];return r.map(t=>{let n=Js(t);return{id:t,kind:n,path:n===`folder`?t.slice(7):void 0,places:n===`quick`&&t!==`quick`?e?.panelPlaces?.[t]??[]:void 0,title:i[t]??(n===`folder`?t.slice(7).split(/[\\/]/).filter(Boolean).pop()??t:n===`home`?`home`:`${Ks[n]??n}${Xs(t)}`),view:a[t]===`grid`?`grid`:a[t]===`list`?`list`:n===`quick`?`grid`:`list`,icon:o[t],pinned:s.includes(t)}})}function Xs(e){let t=e.split(`:`);return t.length>1?` ${t[1]}`:``}function Zs({panel:e,size:t=16}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=Pe(n);if(r)return(0,K.jsx)(`img`,{alt:``,src:r,style:{width:t,height:t,objectFit:`contain`}});let i=e.icon?qs[e.icon]:void 0;if(i)return(0,K.jsx)(K.Fragment,{children:i(t)});switch(e.kind){case`quick`:return(0,K.jsx)(Xr,{size:t});case`recent`:return(0,K.jsx)(di,{size:t});case`frequent`:return(0,K.jsx)(Hi,{size:t});case`drives`:return(0,K.jsx)(Qr,{size:t});case`home`:return(0,K.jsx)(Yr,{size:t});case`share`:return(0,K.jsx)(Yi,{size:t});case`favorites`:return(0,K.jsx)(Qi,{size:t});default:return(0,K.jsx)(Xr,{size:t})}}function Qs({place:e,size:t=18}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=Pe(n);return r?(0,K.jsx)(`img`,{alt:``,height:t,src:r,style:{objectFit:`contain`},width:t}):e.icon&&qs[e.icon]?(0,K.jsx)(K.Fragment,{children:qs[e.icon](t)}):(0,K.jsx)(Xr,{size:t})}var $s=`yafm.colors.saved`,ec=`yafm.colors.history`,tc=24,nc=16,rc=0,ic=new Set;function ac(e){let t=(e??``).trim().replace(/^#/,``).toLowerCase();return!/^[0-9a-f]{3}$/.test(t)&&!/^[0-9a-f]{6}$/.test(t)?null:`#${t.length===3?[...t].map(e=>e+e).join(``):t}`}function oc(e,t){let n=Ba(e),r=new Set,i=[];for(let e of n??[]){let n=ac(e);if(n&&!r.has(n)&&(r.add(n),i.push(n),i.length>=t))break}return i}function sc(){return oc($s,tc)}function cc(){return oc(ec,nc)}function lc(){rc+=1;for(let e of ic)e()}function uc(e){let t=ac(e);t&&(Va(ec,[t,...cc().filter(e=>e!==t)].slice(0,nc)),lc())}function dc(e){let t=ac(e);t&&(Va($s,[t,...sc().filter(e=>e!==t)].slice(0,tc)),lc())}function fc(e){let t=ac(e);t&&(Va($s,sc().filter(e=>e!==t)),lc())}function pc(e){return ic.add(e),()=>{ic.delete(e)}}function mc(){let e=(0,V.useSyncExternalStore)(pc,()=>rc);return(0,V.useMemo)(()=>({saved:sc(),history:cc()}),[e])}function hc(e){let t=ac(e);return t?{r:Number.parseInt(t.slice(1,3),16),g:Number.parseInt(t.slice(3,5),16),b:Number.parseInt(t.slice(5,7),16)}:null}function gc({r:e,g:t,b:n}){let r=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function _c({r:e,g:t,b:n}){let r=e/255,i=t/255,a=n/255,o=Math.max(r,i,a),s=o-Math.min(r,i,a),c=0;return s!==0&&(c=o===r?60*((i-a)/s%6):o===i?60*((a-r)/s+2):60*((r-i)/s+4)),c<0&&(c+=360),{h:c,s:o===0?0:s/o,v:o}}function vc({h:e,s:t,v:n}){let r=n*t,i=e/60,a=r*(1-Math.abs(i%2-1)),o=n-r,s=0,c=0,l=0;return i<1?[s,c]=[r,a]:i<2?[s,c]=[a,r]:i<3?[c,l]=[r,a]:i<4?[c,l]=[a,r]:i<5?[s,l]=[a,r]:[s,l]=[r,a],{r:(s+o)*255,g:(c+o)*255,b:(l+o)*255}}function yc({value:e,onChange:t,disabled:n=!1,title:r,ariaLabel:i,variant:a=`dot`}){let o=D(),s=(0,V.useRef)(null),c=(0,V.useRef)(null),l=(0,V.useRef)(null),u=(0,V.useRef)(!1),d=(0,V.useRef)(!1),[f,p]=(0,V.useState)(!1),[m,h]=(0,V.useState)(null),g=hc(e)??{r:0,g:0,b:0},[_,v]=(0,V.useState)(()=>_c(g)),[y,b]=(0,V.useState)(e),{saved:x,history:S}=mc(),C=gc(vc(_)),w=vc(_),[T,E]=(0,V.useState)(()=>({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})),O=(0,V.useRef)(C);O.current=C;let k=(0,V.useCallback)(()=>{p(!1),d.current&&=(uc(O.current),!1)},[]),ee=e=>{v(e);let n=gc(vc(e));b(n),d.current=!0,t(n)},A=(e,t)=>{E(n=>({...n,[e]:t}));let n=Number(t);t.trim().length===0||!Number.isInteger(n)||n<0||n>255||ee(_c({...w,[e]:n}))},te=e=>E(t=>({...t,[e]:String(Math.round(w[e]))}));(0,V.useEffect)(()=>{if(f)return;let t=hc(e);t&&(v(_c(t)),b(e))},[e,f]),(0,V.useEffect)(()=>{E({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})},[C]),(0,V.useLayoutEffect)(()=>{if(!f||!s.current)return;let e=s.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.left,window.innerWidth-236-8)),n=e.bottom+6+322>window.innerHeight?Math.max(8,e.top-328):e.bottom+6;h({top:n,left:t})},[f]),(0,V.useEffect)(()=>{if(!f)return;let e=e=>{let t=e.target;c.current?.contains(t)||s.current?.contains(t)||k()},t=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),k())};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t,!0),window.addEventListener(`blur`,k),window.addEventListener(`resize`,k),document.addEventListener(`scroll`,k,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t,!0),window.removeEventListener(`blur`,k),window.removeEventListener(`resize`,k),document.removeEventListener(`scroll`,k,!0)}},[f,k]);let j=()=>{if(n)return;if(f){k();return}let t=hc(e);t&&(v(_c(t)),b(e)),p(!0)},ne=e=>{let t=l.current?.getBoundingClientRect();if(!t)return;let n=Math.max(0,Math.min(1,(e.clientX-t.left)/t.width)),r=1-Math.max(0,Math.min(1,(e.clientY-t.top)/t.height));ee({..._,s:n,v:r})},re=e=>{let n=hc(e);n&&(v(_c(n)),b(e),O.current=e,d.current=!1,t(e),uc(e),p(!1))},M=ac(e)??C;return(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(bc,{$variant:a,"aria-label":i??r,disabled:n,onClick:j,ref:s,title:r,type:`button`,children:(0,K.jsx)(xc,{$color:M})}),f&&m&&(0,co.createPortal)((0,K.jsxs)(Sc,{ref:c,style:{top:m.top,left:m.left},children:[(0,K.jsx)(Cc,{$hue:_.h,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),u.current=!0,ne(e)},onPointerMove:e=>{u.current&&ne(e)},onPointerUp:e=>{u.current=!1,e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},ref:l,children:(0,K.jsx)(wc,{style:{left:`${_.s*100}%`,top:`${(1-_.v)*100}%`,background:M}})}),(0,K.jsx)(Tc,{"aria-label":o(`color`),max:359,min:0,onChange:e=>ee({..._,h:Number(e.target.value)}),type:`range`,value:Math.round(_.h)}),(0,K.jsxs)(Ec,{children:[(0,K.jsx)(Dc,{"aria-label":o(`hex_color`),maxLength:7,onBlur:()=>b(C),onChange:e=>{let n=e.target.value;b(n);let r=ac(n),i=r?hc(r):null;i&&(v(_c(i)),d.current=!0,t(r))},spellCheck:!1,value:y}),(0,K.jsx)(Mc,{onClick:()=>dc(C),title:o(`save_color`),type:`button`,children:(0,K.jsx)(ni,{size:11})})]}),(0,K.jsx)(Oc,{children:[`r`,`g`,`b`].map(e=>(0,K.jsxs)(kc,{children:[(0,K.jsx)(Ac,{children:e.toUpperCase()}),(0,K.jsx)(jc,{"aria-label":e.toUpperCase(),inputMode:`numeric`,maxLength:3,onBlur:()=>te(e),onChange:t=>A(e,t.target.value),value:T[e]})]},e))}),x.length>0&&(0,K.jsxs)(Nc,{children:[(0,K.jsx)(Pc,{children:o(`saved_colors`)}),(0,K.jsx)(Fc,{children:x.map(e=>(0,K.jsxs)(Ic,{children:[(0,K.jsx)(Lc,{$color:e,onClick:()=>re(e),title:e,type:`button`}),(0,K.jsx)(Rc,{onClick:t=>{t.stopPropagation(),fc(e)},title:o(`remove_saved_color`),type:`button`,children:(0,K.jsx)(gi,{size:8})})]},e))})]}),S.length>0&&(0,K.jsxs)(Nc,{children:[(0,K.jsx)(Pc,{children:o(`color_history`)}),(0,K.jsx)(Fc,{children:S.map(e=>(0,K.jsx)(Lc,{$color:e,onClick:()=>re(e),title:e,type:`button`},e))})]})]}),document.body)]})}var bc=j.button`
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
`,xc=j.span`
    width: 70%;
    height: 70%;
    border-radius: inherit;
    background: ${({$color:e})=>e};
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);
`,Sc=j.div`
    position: fixed;
    z-index: 3600;
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 236px;
    padding: 8px;
    ${lo}
    ${z}
`,Cc=j.div`
    position: relative;
    height: 132px;
    border-radius: var(--radius-sm);
    cursor: crosshair;
    touch-action: none;
    background:
        linear-gradient(to top, #000, transparent),
        linear-gradient(to right, #fff, hsl(${({$hue:e})=>e} 100% 50%));
`,wc=j.span`
    position: absolute;
    width: 12px;
    height: 12px;
    margin: -6px 0 0 -6px;
    border: 2px solid #fff;
    border-radius: 50%;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
    pointer-events: none;
`,Tc=j.input`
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
`,Ec=j.div`
    display: flex;
    gap: 5px;
`,Dc=j.input`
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
`,Oc=j.div`
    display: flex;
    gap: 5px;
`,kc=j.label`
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
`,Ac=j.span`
    color: var(--text-muted);
    font-size: 9px;
`,jc=j.input`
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
`,Mc=j.button`    display: grid;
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
`,Nc=j.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,Pc=j.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,Fc=j.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
`,Ic=j.div`
    position: relative;
`,Lc=j.button`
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
`,Rc=j.button`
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
`,zc=`#64748b`;function Bc(e){let t=e.replace(`#`,``);if(t.length!==6)return`#f9fafb`;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255>.62?`#0b0f19`:`#f9fafb`}function Vc({x:e,y:t,tags:n,allTags:r,colors:i,onChange:a,onClose:o}){let s=D(),[c,l]=(0,V.useState)(``),[u,d]=(0,V.useState)(`#2dd4bf`),f=(0,V.useRef)(null);(0,V.useEffect)(()=>{let e=e=>{e.target?.closest(`[data-tag-menu]`)||o()},t=e=>{e.key===`Escape`&&o()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`blur`,o),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`blur`,o)}},[o]);let p=[...new Set([...r,...n])].sort((e,t)=>e.localeCompare(t)),m=e=>i[e]??`#64748b`,h=e=>{a(n.includes(e)?n.filter(t=>t!==e):[...n,e])},g=(e,t)=>{a(n,{...i,[e]:t})},_=()=>{let e=c.trim();e.length!==0&&(a(n.includes(e)?n:[...n,e],{...i,[e]:u}),l(``))},v=Math.max(8,Math.min(e,window.innerWidth-272)),y=Math.max(8,Math.min(t+8,window.innerHeight-320));return(0,co.createPortal)((0,K.jsxs)(Hc,{"data-tag-menu":`true`,ref:f,style:{left:v,top:y},children:[(0,K.jsxs)(Uc,{children:[(0,K.jsx)(`span`,{children:s(`tags`)}),(0,K.jsx)(Wc,{onClick:o,title:s(`close`),type:`button`,children:(0,K.jsx)(gi,{size:11})})]}),(0,K.jsxs)(Gc,{children:[p.length===0&&(0,K.jsx)(Jc,{children:s(`no_tags_yet`)}),p.map(e=>{let t=m(e),r=n.includes(e);return(0,K.jsxs)(Kc,{children:[(0,K.jsx)(yc,{ariaLabel:s(`color_of_tag`,{tag:e}),title:s(`change_this_tag_s_color`),value:t,onChange:t=>g(e,t)}),(0,K.jsxs)(qc,{$color:t,$ink:Bc(t),$on:r,onClick:()=>h(e),type:`button`,children:[r&&(0,K.jsx)(hi,{size:11}),(0,K.jsx)(`span`,{children:e})]})]},e)})]}),(0,K.jsxs)(Yc,{children:[(0,K.jsx)(yc,{ariaLabel:s(`color_of_the_new_tag`),title:s(`color_of_the_new_tag`),value:u,onChange:d}),(0,K.jsx)(`input`,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_())},placeholder:s(`new_tag`),spellCheck:!1,value:c}),(0,K.jsx)(Xc,{onClick:_,type:`button`,children:s(`add`)})]})]}),document.body)}var Hc=j.div`
    position: fixed;
    z-index: 80;
    width: 264px;
    padding: 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${z}
`,Uc=j.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 7px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-secondary);
`,Wc=j.button`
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
`,Gc=j.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    max-height: 200px;
    overflow-y: auto;
`,Kc=j.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,qc=j.button`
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
`,Jc=j.span`
    font-size: 11px;
    color: var(--text-muted);
`,Yc=j.div`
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
`,Xc=j.button`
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
`;function Zc({path:e,name:t,isDirectory:n,size:r=18}){let i=L(e,n);return i?(0,K.jsx)(`img`,{alt:``,height:r,src:i,style:{objectFit:`contain`},width:r}):n?(0,K.jsx)(Xr,{size:r}):(0,K.jsx)(ba,{name:ya(t),size:r})}var Qc=`application/x-yafm-paths`,$c=[Qc,`text/uri-list`];function el(e){return e?.types.some(e=>$c.includes(e.toLowerCase()))??!1}function tl(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(Qc);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(rl).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var nl=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function rl(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return nl?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function il(e){return`file:///`+e.replace(/\\/g,`/`).split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`)}function al(e,t,n=!0){e.dataTransfer.setData(Qc,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(il).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function ol({items:t,clipboardItems:n,clipboardMove:r,visible:i,position:a,currentDirectory:o,onPosition:s,onAdd:c,onRemove:l,onClear:u,onClose:d,onCopyToClipboard:f,onTransfer:p}){let m=D(),[h,g]=(0,V.useState)(()=>new Set),[_,v]=(0,V.useState)(!1),y=(0,V.useRef)(null),b=(0,V.useMemo)(()=>t.filter(e=>h.has(e.path)),[t,h]),x=(0,V.useMemo)(()=>n.filter(e=>h.has(e.path)),[n,h]),S=(0,V.useRef)(null);if((0,V.useEffect)(()=>{if(!i)return;let e=(e,t)=>{let n=S.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&el(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=tl(t);n.length!==0&&(t.preventDefault(),c(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[i,c]),!i)return null;let C=new Set([...t,...n].map(e=>e.path)),w=C.size>0&&[...C].every(e=>h.has(e)),T=C.size,E=e=>{g(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},O=()=>{g(w?new Set:C)},k=e=>{y.current={x:e.clientX,y:e.clientY,left:a.x,top:a.y},e.currentTarget.setPointerCapture(e.pointerId),v(!0)},ee=e=>{let t=y.current;t&&s({x:Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),y:Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y))})},A=e=>{y.current&&(y.current=null,v(!1),e.currentTarget.releasePointerCapture(e.pointerId))},te=()=>{let e=b.map(e=>e.path);e.length!==0&&(l(e),g(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},j=()=>{let e=b.map(e=>e.path);e.length!==0&&f(e)},ne=()=>{let e=new Map;for(let t of b)e.set(t.path,!0);for(let t of x)e.has(t.path)||e.set(t.path,r);let t=[...e].filter(([,e])=>e).map(([e])=>e),n=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&p(t,o,!0),n.length>0&&p(n,o,!1),g(new Set)},re=(t,n)=>{let r=h.has(t.path);return(0,K.jsxs)(vl,{$checked:r,draggable:!0,onClick:()=>E(t.path),onDragStart:e=>{al(e,r&&h.size>0?[...new Set([...b,...x].map(e=>e.path))]:[t.path],n)},title:t.path,children:[(0,K.jsx)(yl,{$checked:r,onClick:e=>{e.stopPropagation(),E(t.path)},type:`button`,children:r&&(0,K.jsx)(hi,{size:8})}),(0,K.jsx)(Zc,{isDirectory:t.isDirectory,name:t.name,path:t.path,size:16}),(0,K.jsxs)(bl,{children:[(0,K.jsx)(xl,{children:t.name}),(0,K.jsx)(Sl,{children:e(t.path)})]})]},`${n?`tray`:`clipboard`}:${t.path}`)},M=e=>{el(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,K.jsxs)(sl,{$dragging:_,"data-tray":`true`,ref:S,style:{left:a.x,top:a.y},onDragEnter:M,onDragOver:M,onDrop:e=>{let{paths:t}=tl(e);t.length>0&&(e.preventDefault(),c(t))},children:[(0,K.jsxs)(cl,{onPointerDown:k,onPointerMove:ee,onPointerUp:A,children:[(0,K.jsxs)(ll,{children:[(0,K.jsx)(Xi,{size:12}),m(`tray`),(0,K.jsx)(ul,{children:T})]}),(0,K.jsxs)(dl,{onPointerDown:e=>e.stopPropagation(),children:[(0,K.jsx)(fl,{onClick:O,title:m(w?`select_none`:`select_all`),type:`button`,children:m(w?`none`:`all`)}),(0,K.jsx)(fl,{onClick:u,title:m(`remove_everything_from_the_tray`),type:`button`,children:m(`clear`)}),(0,K.jsx)(pl,{onClick:d,title:m(`hide_the_tray`),type:`button`,children:(0,K.jsx)(gi,{size:10})})]})]}),(0,K.jsxs)(ml,{children:[(0,K.jsxs)(gl,{children:[m(`in_this_app`),(0,K.jsx)(ul,{children:t.length})]}),t.length===0&&(0,K.jsx)(hl,{children:m(`drag_files_or_folders_here`)}),t.map(e=>re(e,!0)),n.length>0&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)(gl,{$clipboard:!0,children:[m(`clipboard`),(0,K.jsx)(ul,{children:n.length}),r&&(0,K.jsx)(_l,{children:m(`cut`)})]}),n.map(e=>re(e,r))]})]}),(0,K.jsxs)(Cl,{children:[(0,K.jsx)(wl,{$plain:!0,disabled:b.length===0,onClick:j,title:m(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:m(`to_clipboard`)}),(0,K.jsx)(wl,{disabled:h.size===0||!o,onClick:ne,type:`button`,children:m(`move_here`)}),(0,K.jsx)(wl,{$danger:!0,disabled:b.length===0,onClick:te,type:`button`,children:m(`remove`)})]})]})}var sl=j.div`
    position: fixed;
    z-index: 55;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${lo}
    ${z}
    overflow: hidden;
    user-select: none;
    cursor: ${({$dragging:e})=>e?`grabbing`:`default`};
    transition: box-shadow 160ms ease;
`,cl=j.div`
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
`,ll=j.span`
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
`,ul=j.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 400;
`,dl=j.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,fl=j.button`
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
`,pl=j.button`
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
`,ml=j.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,hl=j.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,gl=j.div`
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
`,_l=j.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,vl=j.div`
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
`,yl=j.button`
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
`,bl=j.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,xl=j.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Sl=j.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Cl=j.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,wl=j.button`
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
`,Tl={shares:[],webRunning:!1,webPort:0,urls:[],preferredUrl:null,deviceId:``,deviceName:``,fingerprint:``};async function El(){return O.available?await O.request(`share.list`):Tl}async function Dl(e,t){return O.available?await O.request(`share.add`,{path:e,mode:t}):Tl}async function Ol(e){return O.available?await O.request(`share.remove`,{id:e}):Tl}async function kl(e,t){return O.available?await O.request(`share.mode`,{id:e,mode:t}):Tl}async function Al(){return O.available?(await O.request(`share.peers`)).peers??[]:[]}async function jl(){return O.available?(await O.request(`share.peers.refresh`)).peers??[]:[]}async function Ml(e,t){O.available&&await O.request(`share.pair.start`,{host:e,port:t})}async function Nl(e,t){O.available&&await O.request(`share.pair.respond`,{requestId:e,accept:t})}async function Pl(e,t){O.available&&await O.request(`share.port`,{mode:t,port:e})}var Fl=`yafm://share/`;function Il(e){return e.toLowerCase().startsWith(Fl)}function Ll(e){if(!Il(e))return null;let[t,n,...r]=e.slice(13).split(`/`);return!t||!n?null:{deviceId:decodeURIComponent(t),shareId:decodeURIComponent(n),path:r.map(decodeURIComponent).join(`/`)}}function Rl(e,t,n=``){let r=`${Fl}${encodeURIComponent(e)}/${encodeURIComponent(t)}`,i=n.split(`/`).filter(Boolean).map(encodeURIComponent).join(`/`);return i.length>0?`${r}/${i}`:r}async function zl(e){let t=Ll(e);if(!t||!O.available)throw Error(`This shared folder is only available in the desktop app.`);let n=await O.request(`share.browse`,{deviceId:t.deviceId,shareId:t.shareId,path:t.path});return{path:Rl(t.deviceId,t.shareId,n.path??t.path),parent:n.parent===null||n.parent===void 0?null:Rl(t.deviceId,t.shareId,n.parent),total:n.entries?.length??0,signature:0,entries:n.entries??[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}}}async function Bl(e){let t=Ll(e);if(!t||!O.available)throw Error(`This shared file is only available in the desktop app.`);let n=await O.request(`share.download`,{deviceId:t.deviceId,shareId:t.shareId,path:t.path});if(!n.localPath)throw Error(n.error??`The file could not be downloaded.`);return n.localPath}async function Vl(e){await Ne(await Bl(e))}async function Hl(){return O.available?await O.request(`share.certificate`):null}async function Ul(e,t){return await O.request(`share.certificate.import`,{path:e,password:t})}async function Wl(){return await O.request(`share.certificate.reset`)}async function Gl(){return O.available?(await O.request(`share.devices.clear`)).devices??[]:[]}async function Kl(){return O.available?(await O.request(`share.devices.list`)).devices??[]:[]}async function ql(e,t,n){return O.available?(await O.request(`share.devices.set`,{id:e,state:t,permanent:n})).devices??[]:[]}async function Jl(e){return O.available?(await O.request(`share.devices.remove`,{id:e})).devices??[]:[]}async function Yl(){return O.available?(await O.request(`share.access.status`)).hasPassword:!1}async function Xl(e){return O.available?(await O.request(`share.access.password`,{password:e})).hasPassword:!1}var Zl=new Map,Ql=new Set,$l=0;function eu(){$l+=1;for(let e of Ql)e()}function tu(e,t){t?Zl.set(e,t):Zl.delete(e),eu()}function nu(e){return Zl.has(e)}function ru(e,t,n){Zl.get(e)?.(t,n)}function iu(e){return Ql.add(e),()=>Ql.delete(e)}function au(){return $l}function ou(e){return(0,V.useSyncExternalStore)(iu,au,au),{available:nu(e),open:(t,n)=>ru(e,t,n)}}function su(e){return[...Zl.keys()].filter(t=>t===e||t.startsWith(`${e}:`))}function cu(e){return(0,V.useSyncExternalStore)(iu,au,au),{available:su(e).length>0,open:(t,n)=>{let r=su(e).at(-1);r&&ru(r,t,n)}}}var lu=60,uu=[{id:`type`,label:`type`,width:150},{id:`size`,label:`size`,width:100},{id:`modified`,label:`modified`,width:150},{id:`created`,label:`created`,width:150},{id:`items`,label:`items`,width:70},{id:`linkCount`,label:`links`,width:70},{id:`linkStatus`,label:`link`,width:90},{id:`tags`,label:`tags`,width:150}],du=new Set,fu=`yafm.columnWidths`,pu=`yafm.reset-column-widths`,mu=64,hu=720,gu=160,_u=190,vu=120;function yu({listing:e,loading:t,error:r,find:i=pn,view:a,showImages:o,imageStripHeight:s=_u,onImageStripHeight:c,onSort:l,onSetTags:u,onOpen:f,onOpenFile:p,onSelectEntry:m,onOpenExternally:g,showCheckboxes:_=!0,openOnSingleClick:y=!1,shortcuts:x=Zt(),enableShortcuts:S=!0,refreshToken:C=0,onRefresh:w,onRename:T,onClipboardChanged:E,cutPaths:O=du,onTransfer:k,onAddToTray:ee,platform:A,onAddFavorite:te,onRemoveFavorite:j,favoritePaths:ne,onExtractArchive:re,onOpenAsArchive:M,onAddToStartMenu:ie,onPaste:N,confirmDelete:ae=!1,previewVideoAudio:oe=!1,previewVideoAutoplay:se=!1,showDetails:ce=!0,onPreviewInfo:le,onActivate:ue,groupOf:de,onGridScroll:fe,gridFooter:pe,allowBackgroundMenu:me=!0,readOnly:he=!1,onSelectionChange:ge,onSelectionCountChange:P,selectionMenuRequest:_e,selectionMenuId:F,singleSelect:I=!1,pendingRename:ve=null,pendingRenameToken:ye=0,selectMatchesToken:be=0,onLoadMore:xe,onLoadRest:Se,onEnsureComplete:Ce,selectAllToken:we=0}){let L=D(),Te=kn(),Ee=(0,V.useRef)(null),De=(0,V.useRef)(null),Oe=(0,V.useRef)(null),ke=(0,V.useRef)(null),Ae=(0,V.useRef)(0),je=(0,V.useRef)(null),[Me,Ne]=(0,V.useState)({top:0,height:640}),Pe=(0,V.useRef)(null),R=(0,V.useRef)(null),Fe=(0,V.useRef)(!1),Ie=(0,V.useRef)(!1),z=(0,V.useRef)(null),Le=(0,V.useRef)(null),[Re,ze]=(0,V.useState)(null),[Be,Ve]=(0,V.useState)(s),[B,Ue]=(0,V.useState)(()=>new Set),[We,Ge]=(0,V.useState)(()=>Ba(fu)??{}),Ke=(0,V.useRef)(B),qe=(0,V.useRef)([]);Ke.current=B,(0,V.useEffect)(()=>ge?.([...B]),[B,ge]),(0,V.useEffect)(()=>P?.(B.size),[B,P]),(0,V.useEffect)(()=>{let e=_e;if(!e||e.token===Xe.current)return;Xe.current=e.token;let t=[...Ke.current];t.length!==0&&(Ye({x:e.x,y:e.y,paths:t,background:!1}),U().then(ut,()=>ut(!1)))},[_e]);let[Je,Ye]=(0,V.useState)(null),Xe=(0,V.useRef)(0),[Ze,Qe]=(0,V.useState)(null),[$e,et]=(0,V.useState)(null),[tt,nt]=(0,V.useState)(null),rt=(0,V.useRef)(tt);rt.current=tt;let it=(0,V.useRef)(0),at=(0,V.useRef)(ue);at.current=ue;let[ot,st]=(0,V.useState)(()=>{let e=Ra(`yafm.preview.width`,320);return e>=220?e:320}),ct=(0,V.useCallback)(e=>{st(e),za(`yafm.preview.width`,e)},[]),[lt,ut]=(0,V.useState)(!1),dt=(0,V.useCallback)((e,t)=>{let n=[...Ke.current];n.length!==0&&(Ye({x:e,y:t,paths:n,background:!1}),U().then(ut,()=>ut(!1)))},[]);(0,V.useEffect)(()=>{if(F)return tu(F,B.size>0?dt:null),()=>tu(F,null)},[F,B,dt]),(0,V.useEffect)(()=>{Ue(new Set),nt(null),Ye(null),R.current=null},[e?.path]),(0,V.useEffect)(()=>{Ve(s)},[s]),(0,V.useEffect)(()=>{Ue(new Set),nt(null),R.current=null},[C]);let H=e=>{Pe.current={y:e.clientY,height:Be},e.currentTarget.setPointerCapture(e.pointerId)},ft=e=>{let t=Pe.current;if(!t)return;let n=Math.max(vu,Math.round(window.innerHeight*.7));Ve(Math.min(n,Math.max(vu,t.height+t.y-e.clientY)))},pt=e=>{Pe.current&&(Pe.current=null,e.currentTarget.releasePointerCapture(e.pointerId),c?.(Be))},mt=()=>{Ve(_u),c?.(_u)},ht=i.query.length>0,gt=(0,V.useMemo)(()=>uu.filter(e=>a.columns?.includes(e.id)),[a.columns]),_t=a.columns?.includes(`linkTarget`)??!1,yt=(0,V.useCallback)(e=>Math.min(hu,Math.max(mu,We[e.id]??e.width)),[We]),xt=(0,V.useMemo)(()=>`minmax(160px, 1fr) ${gt.map(e=>`${yt(e)}px`).join(` `)}`.trim(),[gt,yt]),St=(0,V.useRef)(null),Ct=(0,V.useRef)(null),wt=()=>Math.floor(Ct.current?.getBoundingClientRect().width??gu),kt=e=>{let t=gt[0];t&&(e.preventDefault(),e.stopPropagation(),St.current={left:{id:t.id,start:yt(t)},startX:e.clientX,nameStart:wt()})},At=(e,t)=>{let n=gt[t],r=gt[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),St.current={left:{id:n.id,start:yt(n)},right:{id:r.id,start:yt(r)},startX:e.clientX,nameStart:0})},jt=e=>Ge(t=>{let n={...t};return delete n[e],Va(fu,n),n});(0,V.useEffect)(()=>{let e=e=>{let t=St.current;if(!t)return;let n=e.clientX-t.startX;Ge(e=>{if(!t.right){let r=Math.max(0,t.nameStart-gu),i=Math.min(Math.min(hu,t.left.start+r),Math.max(mu,t.left.start-n));return e[t.left.id]===i?e:{...e,[t.left.id]:i}}let r=t.left.start+t.right.start,i=Math.min(hu,Math.max(mu,t.left.start+n)),a=Math.min(Math.min(hu,r-mu),Math.max(Math.max(mu,r-hu),i));return{...e,[t.left.id]:a,[t.right.id]:r-a}})},t=()=>{St.current&&(St.current=null,Ge(e=>(Va(fu,e),e)))};return window.addEventListener(`pointermove`,e),window.addEventListener(`pointerup`,t),window.addEventListener(`pointercancel`,t),()=>{window.removeEventListener(`pointermove`,e),window.removeEventListener(`pointerup`,t),window.removeEventListener(`pointercancel`,t)}},[]),(0,V.useEffect)(()=>{let e=()=>Ge(()=>(Va(fu,{}),{}));return window.addEventListener(pu,e),()=>window.removeEventListener(pu,e)},[]);let Pt=(0,V.useMemo)(()=>({query:i?.query??``,matchCase:i?.matchCase??!1,regex:i?.regex??!1}),[i?.query,i?.matchCase,i?.regex]),Ft=i?.mode??`dim`,It=(0,V.useDeferredValue)(Pt),Rt=(0,V.useRef)(null),W=(0,V.useMemo)(()=>{if(!e)return[];let t=e.git?new Map(Object.entries(e.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,n=e.repositories?new Set(e.repositories):null,r=[e.path,e.signature,e.ordered??!1,e.tags,e.git,e.repositories,a.sort===`size`||a.sort===`items`?e.folderSizes:null,a.sort===`size`||a.sort===`items`?e.counts:null,ht,It,Ft,Te,a.sort,a.sortDescending,L,O],i=r=>{let i=r.isDirectory?An(Te,r.fullPath):void 0,a=i?.name||r.name;return{entry:r,place:i,label:a,ranges:ht?mn(a,It):null,tags:e.tags[r.name]??[],git:t?.get(r.name.toLowerCase())??null,repository:r.isDirectory&&(n?.has(r.name)??!1),cut:O.has(r.fullPath)}},o=Rt.current,s=o!==null&&r.length===o.shape.length&&r.every((e,t)=>e===o.shape[t]),c=o!==null&&s&&o.entries.length<=e.entries.length&&(o.entries.length===0||o.entries[0]===e.entries[0]&&o.entries[o.entries.length-1]===e.entries[o.entries.length-1]),l=e.ordered&&(a.sort===`modified`||a.sort===`created`),u=wu(a,e,L),d;if(c&&o!==null){let t=[];for(let n=o.entries.length;n<e.entries.length;n++){let r=i(e.entries[n]);ht&&Ft!==`dim`&&r.ranges===null||t.push(r)}d=l?t.length===0?o.rows:[...o.rows,...t]:t.length>4e3?Tu([...o.rows,...t],a,e,L):Eu(o.rows,t,u)}else{let t=e.entries.map(i).filter(e=>!ht||Ft===`dim`||e.ranges!==null);d=l?t:Tu(t,a,e,L)}return Rt.current={shape:r,entries:e.entries,rows:d},d},[e?.entries,e?.tags,e?.path,e?.signature,e?.ordered,e?.git,a.sort===`size`||a.sort===`items`?e?.folderSizes:null,a.sort===`size`||a.sort===`items`?e?.counts:null,ht,It,Ft,Te,a.sort,a.sortDescending,L,O]);qe.current=W,(0,V.useEffect)(()=>{we!==0&&Ue(new Set(qe.current.map(e=>e.entry.fullPath)))},[we]),(0,V.useEffect)(()=>{be!==0&&Ue(new Set(qe.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[be]);let zt=Math.max(40,a.iconSize+20),Bt=(xe!==void 0||Se!==void 0)&&!ht?Math.max(W.length,e?.total??0):W.length,Vt=Math.min(Math.max(0,Math.floor(Me.top/zt)-4),Bt),Ht=Math.min(Bt,Vt+Math.ceil(Me.height/zt)+10),Ut=Math.min(Ht,W.length),Gt=(0,V.useMemo)(()=>W.slice(Math.min(Vt,W.length),Ut),[W,Vt,Ut]),Kt=Math.max(0,Ht-Math.max(Vt,W.length));(0,V.useEffect)(()=>{W.length===0||Bt<=W.length||(Vt>=W.length?Se?Se():xe?.():Ht>=W.length&&xe?.())},[xe,Se,W.length,Bt,Vt,Ht]),(0,V.useEffect)(()=>{let e=ke.current;if(!e||a.mode!==`list`)return;e.scrollTop=0,Ne({top:0,height:e.clientHeight});let t=()=>Ne(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[a.mode]),(0,V.useEffect)(()=>{Ne(e=>({...e,top:0})),ke.current&&(ke.current.scrollTop=0)},[e?.path]),(0,V.useEffect)(()=>{if(i.currentPath){if(a.mode===`list`){let e=W.findIndex(e=>e.entry.fullPath===i.currentPath),t=ke.current;if(e<0||!t)return;let n=e*zt;(n<t.scrollTop||n+zt>t.scrollTop+t.clientHeight)&&(t.scrollTop=Math.max(0,n-t.clientHeight/2))}else Ee.current?.scrollIntoView({block:`nearest`})}},[i.currentPath,a.mode,W,zt]);let[qt,Jt]=(0,V.useState)({section:0,line:0}),[Yt,Xt]=(0,V.useState)({columns:0,header:44,gap:10,margin:22}),Qt=(0,V.useRef)(null),$t=a.mode===`grid`,en=(0,V.useMemo)(()=>{if(!$t)return[];if(!de)return ku(W,Ou);let e=[];for(let t of W){let n=de(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,rows:[t]}):r.rows.push(t)}return e},[W,$t,de]);(0,V.useLayoutEffect)(()=>{let e=z.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:Yt.margin;Xt(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,tn]=(0,V.useState)(0);(0,V.useEffect)(()=>{let e=z.current;if(!e||a.mode!==`grid`)return;let t=new ResizeObserver(()=>tn(e=>e+1));return t.observe(e),()=>t.disconnect()},[a.mode]);let nn=(0,V.useMemo)(()=>{let e=a.gridSize,t=Math.max(1,Yt.columns),{header:n,gap:r,margin:i}=Yt,o=0;return{items:en.map((a,s)=>{let c=Math.ceil(a.rows.length/t),l=c===0?0:c*e+(c-1)*r,u={section:a,start:o,height:n+l};return o=u.start+u.height+(s===en.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:o}},[en,Yt,a.gridSize]),rn=(0,V.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=nn;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(qt.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.rows.length/t)),u=Math.min(Math.max(qt.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.rows.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,rows:c.section.rows.slice(l,l+d),total:c.section.rows.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[nn,qt]),an=(0,V.useRef)(null);(0,V.useLayoutEffect)(()=>{let e=z.current,t=Qt.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=Hu(nn,Math.max(0,r-e.clientHeight/2));Jt(e=>e.section===i.section&&e.line===i.line?e:i)},[nn.columns,nn.tile,nn.header,nn.gap,nn.margin]),(0,V.useLayoutEffect)(()=>{let e=an.current,t=z.current,n=Qt.current;if(an.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTop=Math.max(0,r+e.top-t.clientHeight/3)},[qt]);let cn=(0,V.useRef)(0),ln=(0,V.useCallback)(e=>{cn.current===0&&(cn.current=requestAnimationFrame(()=>{cn.current=0;let t=Qt.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=rn;if(r<a-2||r+i*1.5>a+o){let e=Hu(nn,Math.max(0,r-i));Jt(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&xe?.()}))},[nn,rn,xe]);(0,V.useEffect)(()=>()=>{Ae.current!==0&&cancelAnimationFrame(Ae.current),cn.current!==0&&cancelAnimationFrame(cn.current)},[]);let un=(0,V.useCallback)(e=>{for(let t=0;t<nn.items.length;t++){let r=nn.items[t].section.rows.findIndex(t=>n(t.entry.fullPath,e));if(r<0)continue;let i=Math.floor(r/nn.columns),a=nn.items[t].start+(i>0?nn.header+i*(nn.tile+nn.gap):0);return an.current={top:a},Jt({section:t,line:i}),!0}return!1},[nn]);(0,V.useEffect)(()=>{let e=De.current;if(!e||e.length===0)return;let t=e.filter(e=>W.some(t=>n(t.entry.fullPath,e)));if(t.length===0)return;De.current=null;let r=t[0],i=W.findIndex(e=>n(e.entry.fullPath,r));Ue(new Set(t)),R.current=r,a.mode===`list`&&ke.current&&i>=0?ke.current.scrollTop=Math.max(0,i*zt-ke.current.clientHeight/2):un(r)},[W,zt,a.mode,un]),(0,V.useEffect)(()=>{an.current=null,Jt({section:0,line:0}),z.current&&(z.current.scrollTop=0)},[e?.path]),(0,V.useEffect)(()=>{qt.section<en.length||(an.current=null,Jt({section:0,line:0}),z.current&&(z.current.scrollTop=0))},[en.length,qt.section]),(0,V.useEffect)(()=>{i.currentPath&&a.mode===`grid`&&un(i.currentPath)},[i.currentPath,un,a.mode]);let fn=(0,V.useMemo)(()=>o?W.filter(e=>!e.entry.isDirectory&&Tn(e.entry.name)):[],[W,o]),hn=fn.length,gn=(0,V.useMemo)(()=>fn.slice(0,lu),[fn]),_n=(0,V.useMemo)(()=>o?ku(gn,Du):[],[gn,o]),vn=(0,V.useMemo)(()=>_n.flatMap(e=>e.rows.map(e=>e.entry.fullPath)),[_n]),yn=vn.filter(e=>B.has(e)).length,bn=vn.length>0&&yn===vn.length,xn=yn>0&&!bn,Sn=(0,V.useMemo)(()=>W.map(e=>e.entry.fullPath),[W]),Cn=(0,V.useMemo)(()=>$t?en.flatMap(e=>e.rows.map(e=>e.entry.fullPath)):Sn,[Sn,$t,en]),wn=W.length>0&&B.size>=W.length,En=B.size>0&&!wn,Dn=()=>{I||(wn?In():Ue(new Set(Sn)))},On=(0,V.useCallback)((e,t)=>{I||e.length===0||(Ue(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(R.current=e[0]??null))},[I]),jn=e?.path??``,Mn=(0,V.useCallback)((e,t)=>{if(I){R.current=t,Ue(new Set([t]));return}let n=e.ctrlKey||e.metaKey;Ue(r=>{if(e.shiftKey&&R.current!==null){let e=Sn.indexOf(R.current),i=Sn.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(Sn[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),R.current=t,e}return R.current=t,new Set([t])})},[Sn,I]),Nn=(0,V.useCallback)((e,t)=>{Ie.current=!1,Mn(e,t)},[Mn]),Pn=(0,V.useCallback)((e,t)=>{Ie.current=!0,Mn(e,t)},[Mn]),Fn=(0,V.useCallback)(e=>{I?(R.current=e,Ue(new Set([e]))):(R.current=e,Ue(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[I]),In=(0,V.useCallback)(()=>{R.current=null,Ie.current=!1,Ue(new Set)},[]);(0,V.useEffect)(()=>{if(ye===0||!ve||it.current===ye||!e?.entries.some(e=>e.fullPath===ve))return;it.current=ye,R.current=ve,Ue(new Set([ve])),nt({path:ve,value:v(ve)});let t=W.findIndex(e=>e.entry.fullPath===ve),n=ke.current;if(!(t<0||!n)){if(a.mode===`list`){let e=t*zt;n.scrollTop=Math.max(0,e-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(ve)}"]`)?.scrollIntoView({block:`nearest`})})}},[ke,e,ve,ye,zt,W,a.mode]),(0,V.useEffect)(()=>{if(!tt)return;let e=W.findIndex(e=>e.entry.fullPath===tt.path),t=ke.current;if(!(e<0||!t)){if(a.mode===`list`){let n=e*zt;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(tt.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[ke,tt,zt,W,a.mode]);let Ln=(0,V.useCallback)(()=>Ye(null),[]),Rn=(0,V.useCallback)((e,t)=>{e.isDirectory?f(e.fullPath,on(t)):p?.(e.fullPath,on(t))},[f,p]),zn=(0,V.useCallback)((e,t,n)=>{ze({entry:e,x:t,y:n})},[]),Bn=(0,V.useRef)(null),Vn=(0,V.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path;al(e,B.has(n)?[...B]:[n])},[B]),Hn=(0,V.useCallback)(e=>{if(!el(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);Bn.current=t?.dataset.directory===`true`?t.dataset.path??jn:jn,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[jn]),Un=(0,V.useCallback)(e=>{if(he)return;let{paths:t,move:n}=tl(e),r=Bn.current??jn;Bn.current=null,t.length!==0&&k&&(e.preventDefault(),k(t,r,!e.ctrlKey&&n))},[jn,k,he]),Wn=(0,V.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),he||!t&&!me)return;let n=Ke.current;t&&!n.has(t)&&Ue(new Set([t])),t&&(R.current=t);let r=t?n.has(t)?[...n]:[t]:[];Ye({x:e.clientX,y:e.clientY,paths:r,background:!t}),U().then(ut,()=>ut(!1))},[me,jn]),Gn=(0,V.useCallback)(()=>w?.(),[w]),Kn=(e,t)=>{R.current=e,Ue(new Set([e])),t&&nt({path:e,value:v(e)}),Gn()},qn=Ze&&(0,K.jsx)(zo,{initialDirectory:jn,initialName:Ze.name,onCancel:()=>Qe(null),onCompress:async e=>{let t=await Wt(Ze.paths,e);return!t.ok||!t.path?(Ja(t.error??L(`could_not_create_the_archive`)),!1):(Kn(t.path,!1),!0)}}),Jn=async(e,t=!1)=>{let n=e,r=t;if(e.some(Il)){let t=[];for(let n of e)if(!Il(n))t.push(n);else{if(qe.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){Ja(L(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await Bl(n))}catch(e){Ja(e instanceof Error?e.message:L(`the_file_could_not_be_copied`));return}}n=t,r=!1}await vt(n,r)&&(ut(!0),E?.())},Yn=async e=>{if(!e)return;let t=await Tt(e);t.cancelled||(t.ok?(De.current=t.created,Gn(),N?.()):Ja(L(`nothing_on_the_clipboard_could_be_pasted_here`)))},Xn=async(e,t=!1)=>{if(!jn)return;let n=e===null?await Ot(jn,t):await Mt(jn,e);!n.ok||n.path===null?Ja(n.error??L(`could_not_create_the_item`)):(R.current=n.path,Ue(new Set([n.path])),nt({path:n.path,value:v(n.path)}),Gn())},Zn=e=>{Ue(new Set([e.fullPath])),R.current=e.fullPath,nt({path:e.fullPath,value:e.name})},Qn=(0,V.useCallback)(e=>nt(t=>t&&{...t,value:e}),[]),$n=(0,V.useCallback)(()=>nt(null),[]),er=(0,V.useCallback)(async()=>{let e=rt.current;if(nt(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=qe.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name)return;let r=await Dt(e.path,t);r.ok?(In(),r.path&&T?.(e.path,r.path),Gn(),window.setTimeout(()=>Gn(),250)):Ja(r.error??L(`could_not_rename_the_entry`))},[In,T,Gn,L]),tr=async(e,t=!1)=>{if((t||ae)&&!await nr(e,t))return;let n=t,r=await Et(e,n);if(!r.ok&&r.needsPermanent){if(!await nr(e,!0))return;n=!0,r=await Et(e,!0)}if(!r.ok&&r.needsRunningConfirm){if(!await rr(e,n,r.running??[],!1))return;r=await Et(e,n,!0)}if(!r.ok&&!r.needsRunningConfirm&&(r.running?.length??0)>0)await rr(e,n,r.running??[],!0);else if(r.ok)In(),Gn();else{if(r.cancelled)return;Ja(r.error??L(n?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},nr=(0,V.useCallback)((e,t)=>new Promise(n=>et({paths:e,permanent:t,resolve:n})),[]),rr=(0,V.useCallback)((e,t,n,r)=>new Promise(i=>et({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),q=(0,V.useCallback)(e=>{et(t=>(t?.resolve(e),null))},[]),J=(0,V.useCallback)(()=>Ie.current&&Le.current!==null,[]),ir=(0,V.useCallback)(()=>J()?vn:Cn,[J,vn,Cn]),ar=(0,V.useCallback)(e=>{let t=J(),n=t?Le.current:a.mode===`grid`?z.current:ke.current;if(!n||!t&&a.mode===`list`&&(e===`left`||e===`right`))return;let r=ir();if(r.length===0)return;let i=R.current&&r.includes(R.current)?R.current:B.size===1?[...B][0]:null,o=[...n.querySelectorAll(`[data-path]`)],s=i?o.find(e=>e.dataset.path===i):void 0,c=i?r.indexOf(i):-1,l=e===`left`?-1:1,u;u=s?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:xu(o,s.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):o[0]?.dataset.path??r[0],u&&(Ue(new Set([u])),R.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[ir,B,J,a.mode]);(0,V.useEffect)(()=>{if(!S||Je)return;let e=e=>{if(dn(e.target))return;at.current?.();let t=sn(e),n=[...B],r=n.length===1?W.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),ar(t.slice(5));else if(t===`home`||t===`end`){let n=ir();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];Ue(new Set([r])),R.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else G(x,`copy`,t)&&i(()=>{n.length>0&&Jn(n)}),G(x,`duplicate`,t)&&i(()=>{n.length!==0&&jn&&bt(n,jn,!1).then(e=>{e.ok&&(e.created.length>0&&Ue(new Set(e.created)),Gn())})}),G(x,`cut`,t)&&i(()=>{n.length>0&&Jn(n,!0)}),G(x,`paste`,t)&&i(()=>void Yn(jn)),G(x,`delete`,t)&&i(()=>{n.length>0&&tr(n)}),G(x,`deletePermanently`,t)&&i(()=>{n.length>0&&tr(n,!0)}),G(x,`selectAll`,t)&&i(()=>{let e=Fe.current&&o&&gn.length>0?gn.map(e=>e.entry.fullPath):Sn;Ue(new Set(e)),Ce?.(),R.current=e[0]??null}),G(x,`invertSelection`,t)&&i(()=>{Ue(new Set(Sn.filter(e=>!B.has(e)))),R.current=Sn[0]??null}),G(x,`rename`,t)&&r&&i(()=>void Zn(r)),G(x,`open`,t)&&r&&i(()=>{r.isDirectory?f(r.fullPath):p?.(r.fullPath)}),G(x,`newFolder`,t)&&i(()=>void Xn(null)),G(x,`terminal`,t)&&i(()=>void Lt(jn)),G(x,`properties`,t)&&i(()=>void Nt(n.length>0?n:jn?[jn]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[Sn,Jn,Xn,jn,S,Je,f,p,ir,Yn,tr,Zn,W,B,x,ar]);let or=$e?.running?(0,K.jsx)(Qo,{confirmLabel:$e.permanent?L(`delete`):L(`move`),message:$e.blocked?L(`programs_are_using_target_close_them_and_try_again`,{programs:Wu($e.programs),target:$e.paths.length===1?L(`this_item`):L(`count_items`,{count:$e.paths.length})}):L(`programs_are_using_target_continue`,{programs:Wu($e.programs),target:$e.paths.length===1?L(`this_item`):L(`count_items`,{count:$e.paths.length})}),onCancel:()=>q(!1),onConfirm:$e.blocked?void 0:()=>q(!0),programs:$e.programs??[]}):$e?(0,K.jsx)(He,{confirmLabel:$e.permanent?L(`delete`):L(`move`),danger:$e.permanent,message:$e.permanent?L(`permanently_delete_target_this_cannot_be_undone`,{target:$e.paths.length===1?L(`this_item`):L(`count_items`,{count:$e.paths.length})}):L(`move_target_to_the_recycle_bin`,{target:$e.paths.length===1?L(`this_item`):L(`count_items`,{count:$e.paths.length})}),onCancel:()=>q(!1),onConfirm:()=>q(!0),open:!0,title:$e.permanent?L(`delete_permanently`):L(`move_to_the_recycle_bin`)}):null,Y=(0,V.useMemo)(()=>{if(!e||B.size===0)return null;let t=Sn.find(e=>B.has(e));return t?W.find(e=>e.entry.fullPath===t)?.entry??null:null},[Sn,e,W,B]),sr=(0,V.useMemo)(()=>{if(!e)return null;let t=e.entries.reduce((t,n)=>t+(n.isDirectory?e.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=e.entries.length;return{name:v(e.path)||e.path,path:e.path,isDirectory:!0,size:t,modified:0,fields:[{label:L(`type`),value:L(`folder`)},{label:L(`location`),value:e.parent??`—`},{label:L(`path`),value:e.path},{label:L(`size`),value:h(t)},{label:L(`items`),value:b(L,n,`k_1_item`,`count_items`)},{label:L(`modified`),value:`—`},{label:L(`created`),value:`—`},{label:L(`attributes`),value:`—`}]}},[e,L]),cr=(0,V.useMemo)(()=>{if(!Y||!e)return null;let t=Y.isDirectory?e.folderSizes[Y.name]:void 0,n=e.tags[Y.name]??[],r=Y.name.lastIndexOf(`.`),i=r>0&&r<Y.name.length-1?Y.name.slice(r+1).toUpperCase():`—`;return{name:Y.name,path:Y.fullPath,isDirectory:Y.isDirectory,size:Y.size,modified:Y.modified,created:Y.created,fields:[{label:L(`type`),value:Sa(Y.name,Y.isDirectory,Y.linkTarget,L)},...Y.isDirectory&&e.repositories?.includes(Y.name)?[{label:L(`git`),value:L(`git_repository`)}]:[],...Y.isEncrypted?[{label:L(`encryption`),value:L(`password_required`)}]:[],{label:L(`extension`),value:Y.isDirectory?`—`:i},{label:L(`location`),value:e.path},{label:L(`full_path`),value:Y.fullPath},{label:L(`size`),value:Y.isDirectory?t===void 0?`—`:h(t):h(Y.size)},...Y.isDirectory?[{label:L(`items`),value:`${e.counts[Y.name]??`—`}`}]:[],{label:L(`modified`),value:d(Y.modified),time:Y.modified},{label:L(`created`),value:d(Y.created),time:Y.created},{label:L(`link_status`),value:Y.linkTarget==null?Y.linkCount>1?L(`hard_link`):`—`:Y.linkValid?`ok`:L(`broken`)},...Y.linkTarget?[{label:L(`target`),value:Y.linkTarget}]:[],...Y.linkCount>1?[{label:L(`links`),value:String(Y.linkCount)}]:[],{label:L(`attributes`),value:[Y.isHidden?L(`hidden`):``,Y.isSystem?L(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:L(`tags`),value:n.join(`, `)}]:[]]}},[e,Y,L]),lr=Je?.paths.length===1?Je.paths[0]:null,ur=lr?W.find(e=>e.entry.fullPath===lr)?.entry:void 0,dr=ur?{path:ur.fullPath,isDirectory:ur.isDirectory}:null,fr=cr??sr,pr=(0,V.useRef)(le);pr.current=le,(0,V.useEffect)(()=>{pr.current?.(fr)},[le,fr]);let mr=ce&&fr&&(0,K.jsx)(bs,{info:fr,onWidth:ct,selectionNote:B.size>1?b(L,B.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:oe,videoAutoplay:se,width:ot});return r&&!e?(0,K.jsx)(af,{children:(0,K.jsx)(sf,{children:r})}):!e&&!t?(0,K.jsx)(af,{children:(0,K.jsx)(of,{children:L(`nothing_selected`)})}):a.mode===`grid`?(0,K.jsxs)(ud,{onPointerDown:ue,children:[(0,K.jsxs)(dd,{children:[(0,K.jsxs)(yd,{ref:z,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||In()},onContextMenu:e=>Wn(e),onDragOver:Hn,onDragStart:Vn,onDrop:Un,onScroll:e=>{let t=e.currentTarget;fe?.(t),ln(t)},children:[_&&W.length>0&&(0,K.jsxs)(sd,{children:[(0,K.jsx)(ad,{$checked:!I&&wn,$partial:!I&&En,"aria-label":L(wn?`select_none`:`select_all`),disabled:I,onClick:e=>{e.stopPropagation(),Dn()},title:L(wn?`select_none`:`select_all`),type:`button`,children:wn?(0,K.jsx)(hi,{size:10}):En?(0,K.jsx)(od,{}):null}),(0,K.jsx)(`span`,{children:L(wn?`select_none`:`select_all`)})]}),t&&!e?(0,K.jsx)(Td,{$size:a.gridSize,children:(0,K.jsx)(Yu,{size:a.gridSize})}):(0,K.jsxs)(`div`,{ref:Qt,children:[(0,K.jsx)(bd,{"aria-hidden":`true`,style:{height:rn.top}}),(0,K.jsx)(Zu,{counts:e?.counts,currentPath:ht?i.currentPath:null,groups:rn.parts,gridSize:a.gridSize,innerRef:Ee,onContextMenu:Wn,onOpen:f,onOpenFile:p,onRenameCancel:$n,onRenameChange:Qn,onRenameCommit:er,onSelect:Nn,onToggle:Fn,onTogglePaths:I?void 0:On,openOnSingleClick:y,renaming:tt,searching:ht,selected:B,showCheckboxes:_,showTarget:_t}),(0,K.jsx)(bd,{"aria-hidden":`true`,style:{height:Math.max(0,rn.total-rn.top-rn.height)}})]}),!t&&e&&W.length===0&&(0,K.jsx)(rf,{children:(0,K.jsx)(of,{children:r??(ht&&i.mode===`hide`?L(`no_entries_match_the_search`):L(`this_folder_is_empty`))})}),pe]}),Je&&(0,K.jsx)(Co,{canPaste:lt,directory:jn,platform:A,allowCompression:!0,menu:Je,onAddToTray:ee,onAddFavorite:te,onRemoveFavorite:j,favoritePaths:ne,onExtractArchive:re,onOpenAsArchive:M,onAddToStartMenu:ie,onArchiveCreated:Kn,gitEntries:e?.git?.entries,onGitChanged:Gn,onClose:Ln,onCompressTo:(e,t)=>Qe({paths:e,name:t}),onCopy:Jn,onCreateFile:e=>void Xn(e),onCreateFolder:e=>void Xn(null,e),onDelete:tr,onOpen:f,onOpenFile:p,onPaste:Yn,onRefresh:Gn,onRename:e=>{let t=W.find(t=>t.entry.fullPath===e)?.entry;t&&Zn(t)},shortcuts:x,target:dr}),qn,or]}),mr]}):(0,K.jsxs)(ud,{onPointerDown:ue,children:[(0,K.jsxs)(dd,{children:[(0,K.jsxs)(fd,{onScroll:e=>{ke.current&&ke.current.scrollLeft!==e.currentTarget.scrollLeft&&(ke.current.scrollLeft=e.currentTarget.scrollLeft)},ref:Oe,style:{gridTemplateColumns:xt},children:[(0,K.jsxs)(nd,{ref:Ct,children:[_&&(0,K.jsx)(ad,{$checked:!I&&wn,$partial:!I&&En,"aria-label":L(wn?`select_none`:`select_all`),disabled:I,onClick:e=>{e.stopPropagation(),Dn()},title:L(wn?`select_none`:`select_all`),type:`button`,children:wn?(0,K.jsx)(hi,{size:10}):En?(0,K.jsx)(od,{}):null}),(0,K.jsxs)(pd,{onClick:()=>l(`name`),type:`button`,children:[L(`name`),bu(a,`name`)]}),(0,K.jsx)(id,{"aria-label":L(`resize_column`),onDoubleClick:()=>gt[0]&&jt(gt[0].id),onPointerDown:kt,role:`separator`})]}),gt.map((e,t)=>(0,K.jsxs)(rd,{children:[(0,K.jsxs)(pd,{onClick:()=>l(e.id),type:`button`,children:[L(e.label),bu(a,e.id)]}),t<gt.length-1&&(0,K.jsx)(id,{"aria-label":L(`resize_column`),onDoubleClick:()=>jt(e.id),onPointerDown:e=>At(e,t),role:`separator`})]},e.id))]}),(0,K.jsxs)(md,{onClick:e=>{e.target===e.currentTarget&&In()},onContextMenu:e=>Wn(e),onDragOver:Hn,onDragStart:Vn,onDrop:Un,onScroll:e=>{let t=e.currentTarget;Oe.current&&Oe.current.scrollLeft!==t.scrollLeft&&(Oe.current.scrollLeft=t.scrollLeft),je.current=t,Ae.current===0&&(Ae.current=requestAnimationFrame(()=>{Ae.current=0;let e=je.current;e&&Ne(t=>t.top===e.scrollTop&&t.height===e.clientHeight?t:{top:e.scrollTop,height:e.clientHeight})}))},ref:ke,children:[t&&!e?(0,K.jsx)(qu,{template:xt,columns:gt.length}):(0,K.jsxs)(K.Fragment,{children:[Vt>0&&(0,K.jsx)(`div`,{style:{height:Vt*zt}}),Gt.map(t=>{let n=t.entry.fullPath;return(0,K.jsx)($u,{current:ht&&n===i.currentPath,dim:ht&&t.ranges===null,height:zt,iconSize:a.iconSize,innerRef:Ee,folderSizes:e.folderSizes,counts:e.counts,tagColors:e.tagColors,onContextMenu:Wn,onOpen:Rn,onRenameCancel:$n,onRenameChange:Qn,onRenameCommit:er,onSelect:Nn,onTagEdit:zn,onToggle:Fn,openOnSingleClick:y,renaming:tt?.path===n?{value:tt.value}:null,row:t,selected:B.has(n),showCheckboxes:_,showTarget:_t,template:xt,visible:gt},n)}),Kt>0&&Array.from({length:Kt},(e,t)=>(0,K.jsx)(Ju,{height:zt},`pending-${t}`)),Ht<Bt&&(0,K.jsx)(`div`,{style:{height:(Bt-Ht)*zt}})]}),!t&&e&&W.length===0&&(0,K.jsx)(af,{children:(0,K.jsx)(of,{children:r??(ht&&i.mode===`hide`?L(`no_entries_match_the_search`):L(`this_folder_is_empty`))})})]}),o&&fn.length>0&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(hd,{onDoubleClick:mt,onPointerDown:H,onPointerMove:ft,onPointerUp:pt,title:L(`drag_to_resize_double_click_to_reset`)}),(0,K.jsxs)(gd,{onPointerEnter:()=>{Fe.current=!0},onPointerLeave:()=>{Fe.current=!1},style:{height:Be},children:[(0,K.jsxs)(_d,{children:[_&&!I&&vn.length>0&&(0,K.jsx)(ad,{$checked:bn,$partial:xn,"aria-label":L(bn?`select_none`:`select_all`),disabled:I,onClick:e=>{e.stopPropagation(),On(vn,!bn)},title:L(bn?`select_none`:`select_all`),type:`button`,children:bn?(0,K.jsx)(hi,{size:10}):xn?(0,K.jsx)(od,{}):null}),L(`preview`),(0,K.jsx)(vd,{children:hn>lu?`${gn.length} / ${hn}`:hn})]}),(0,K.jsx)(yd,{ref:Le,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||In()},onContextMenu:e=>Wn(e),children:(0,K.jsx)(Zu,{counts:e?.counts,currentPath:ht?i.currentPath:null,groups:_n,gridSize:a.gridSize,onContextMenu:Wn,onOpen:f,onOpenFile:p,onSelect:Pn,onToggle:Fn,onTogglePaths:I?void 0:On,openOnSingleClick:y,searching:ht,selected:B,showCheckboxes:_,showTarget:_t})})]})]}),Re&&e&&(0,K.jsx)(Vc,{allTags:e.allTags,colors:e.tagColors,onChange:(e,t)=>u?.(Re.entry.name,e,t),onClose:()=>ze(null),tags:e.tags[Re.entry.name]??[],x:Re.x,y:Re.y}),Je&&(0,K.jsx)(Co,{canPaste:lt,directory:jn,platform:A,allowCompression:!0,menu:Je,onAddToTray:ee,onAddFavorite:te,onRemoveFavorite:j,favoritePaths:ne,onExtractArchive:re,onOpenAsArchive:M,onAddToStartMenu:ie,onArchiveCreated:Kn,gitEntries:e?.git?.entries,onGitChanged:Gn,onClose:Ln,onCompressTo:(e,t)=>Qe({paths:e,name:t}),onCopy:Jn,onCreateFile:e=>void Xn(e),onCreateFolder:e=>void Xn(null,e),onDelete:tr,onOpen:f,onOpenExternally:g,onOpenFile:p,onSelectEntry:m,onPaste:Yn,onRefresh:Gn,onRename:e=>{let t=W.find(t=>t.entry.fullPath===e)?.entry;t&&Zn(t)},shortcuts:x,target:dr}),qn,or]}),mr]})}function bu(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function xu(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}var Su=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function Cu(e,t,n,r){switch(t.sort){case`type`:return Sa(e.name,e.isDirectory,e.linkTarget,r);case`size`:return e.isDirectory?n.folderSizes[e.name]??0:e.size;case`modified`:return e.modified;case`created`:return e.created;case`items`:return e.isDirectory?n.counts[e.name]??-1:-1;case`linkCount`:return e.linkCount>1?e.linkCount:0;case`linkStatus`:return e.linkTarget==null?e.linkCount>1?2:3:+!e.linkValid;case`tags`:return(n.tags[e.name]??[]).join(`, `);default:return e.name}}function wu(e,t,n){return(r,i)=>{if(r.entry.isDirectory!==i.entry.isDirectory)return r.entry.isDirectory?-1:1;let a=Cu(r.entry,e,t,n),o=Cu(i.entry,e,t,n),s=typeof a==`number`&&typeof o==`number`?a-o:Su.compare(String(a),String(o));return e.sortDescending?-s:s}}function Tu(e,t,n,r){let i=new Map(e.map(e=>[e,Cu(e.entry,t,n,r)]));return[...e].sort((e,n)=>{if(e.entry.isDirectory!==n.entry.isDirectory)return e.entry.isDirectory?-1:1;let r=i.get(e),a=i.get(n),o=typeof r==`number`&&typeof a==`number`?r-a:Su.compare(String(r),String(a));return t.sortDescending?-o:o})}function Eu(e,t,n){if(t.length===0)return e;let r=[...t].sort(n),i=[...e];for(let e of r){let t=0,r=i.length;for(;t<r;){let a=t+r>>>1;n(i[a],e)<=0?t=a+1:r=a}i.splice(t,0,e)}return i}var Du=Sn.map(({kind:e,label:t})=>({id:e,label:t,match:t=>!t.entry.isDirectory&&wn(t.entry.name)===e})),Ou=[{id:`folders`,label:`folders`,match:e=>e.entry.isDirectory},...Du.filter(e=>e.id===`image`||e.id===`video`),{id:`files`,label:`other_files`,match:()=>!0}];function ku(e,t){let n=t.map(e=>({id:e.id,label:e.label,rows:[]}));for(let r of e){let e=t.findIndex(e=>e.match(r));e>=0&&n[e].rows.push(r)}return n.filter(e=>e.rows.length>0)}function Au(e){return Math.max(24,Math.min(e-56,160))}function ju(e,t,n,r,i){switch(e){case`type`:return Sa(t.name,t.isDirectory,t.linkTarget,i);case`size`:return Gu(t,n);case`modified`:return d(t.modified);case`created`:return d(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function Mu(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function Nu(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(Mu(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function Pu(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function Fu(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function Iu(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(Mu(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${Fu(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${Fu(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function Lu(e,t){return`${e(`git_changes_inside`)}\n${Iu(e,t)}`}function Ru({name:e,ranges:t}){if(!t||t.length===0)return(0,K.jsx)(K.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,K.jsx)(nf,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,K.jsx)(K.Fragment,{children:n})}var zu=new WeakMap,Bu=new Map;function Vu(e){let t=Bu.get(e);return t||(t=new IntersectionObserver(e=>{for(let n of e){if(!n.isIntersecting)continue;let e=zu.get(n.target);zu.delete(n.target),t?.unobserve(n.target),e?.()}},{rootMargin:e}),Bu.set(e,t)),t}function Hu(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.rows.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function Uu(e,t,n){let r=Vu(n);return zu.set(e,t),r.observe(e),()=>{zu.delete(e),r.unobserve(e)}}function Wu(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function Gu(e,t){if(!e.isDirectory)return h(e.size);let n=t[e.name];return n===void 0?`—`:h(n)}function Ku({entry:e,size:t=18}){let n=D(),r=(0,V.useRef)(null),[i,a]=(0,V.useState)(!1);(0,V.useEffect)(()=>{if(i)return;let e=r.current;if(e){if(!(`IntersectionObserver`in window))a(!0);else return Uu(e,()=>a(!0),`250px`)}},[i]);let o=L(i?e.fullPath:null,e.isDirectory,t>32),s=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,c=Pe(s);return(0,K.jsxs)(ed,{$size:t,ref:r,children:[e.iconSource?.startsWith(`icon:`)?(0,K.jsx)(ba,{name:e.iconSource.slice(5),size:t}):c?(0,K.jsx)(`img`,{alt:``,height:t,src:c,width:t}):o?(0,K.jsx)(`img`,{alt:``,height:t,src:o,width:t}):e.isDirectory?(0,K.jsx)(Xr,{size:t}):(0,K.jsx)(ba,{name:ya(e.name),size:t}),e.isEncrypted&&(0,K.jsx)(td,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,K.jsx)(la,{size:Math.max(8,Math.round(t*.52))})})]})}function qu({template:e,columns:t}){return(0,K.jsx)(K.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,K.jsxs)(Ed,{style:{gridTemplateColumns:e},children:[(0,K.jsxs)(Ad,{children:[(0,K.jsx)(Od,{style:{flexShrink:0,height:18,width:18}}),(0,K.jsx)(Od,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,K.jsx)(Od,{style:{width:t%2==0?44:92}},t))]},r))})}function Ju({height:e}){return(0,K.jsxs)(Dd,{style:{height:e},children:[(0,K.jsx)(Od,{style:{flexShrink:0,height:18,width:18}}),(0,K.jsx)(Od,{style:{width:`34%`}})]})}function Yu({size:e}){return(0,K.jsx)(K.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,K.jsxs)(Xd,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,K.jsx)(Zd,{children:(0,K.jsx)(Od,{style:{height:e,width:e}})}),(0,K.jsx)($d,{children:(0,K.jsx)(Od,{style:{height:9,width:`${t}%`}})})]},n))})}var Xu=(0,V.memo)(function({row:e,current:t,dim:n,iconSize:r,itemCount:i,showTarget:a,innerRef:o,selected:s,showCheckboxes:c,openOnSingleClick:l,renaming:u,onRenameChange:d,onRenameCommit:f,onRenameCancel:p,onSelect:m,onToggle:g,onContextMenu:_,onOpen:v,onOpenFile:y}){let b=D(),x=kn(),S=!e.entry.isDirectory&&Tn(e.entry.name),C=(0,V.useRef)(null),[w,T]=(0,V.useState)(!1);(0,V.useEffect)(()=>{if(!S||w)return;let e=C.current;if(e){if(!(`IntersectionObserver`in window))T(!0);else return Uu(e,()=>T(!0),`400px`)}},[S,w]);let E=De(S&&w?e.entry.fullPath:null,192,e.entry.modified),[O,k]=(0,V.useState)(!1),ee=S&&E!==null&&!O,A=e.entry.fullPath,te=t=>{e.entry.isDirectory?v(A,on(t)):y?.(A,on(t))};return(0,K.jsxs)(Xd,{$current:t,$dim:n,$image:ee,$selected:s,onClick:e=>{m(e,A),l&&te(e)},onContextMenu:e=>_(e,A),onDoubleClick:e=>{l||te(e)},ref:e=>{C.current=e,t&&o&&(o.current=e)},title:e.entry.name,"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":A,draggable:!u,children:[c&&(0,K.jsx)(ld,{$checked:s,onClick:e=>{e.stopPropagation(),g(A)},onDoubleClick:e=>e.stopPropagation(),title:b(s?`deselect`:`select`),type:`button`,children:s&&(0,K.jsx)(hi,{size:10})}),(0,K.jsxs)(Zd,{children:[ee?(0,K.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>k(!0),src:E}):(0,K.jsx)(Qd,{children:e.place&&x.useIcons?(0,K.jsx)(Qs,{place:e.place,size:r}):(0,K.jsx)(Ku,{entry:e.entry,size:r})}),e.git&&(0,K.jsx)(Rd,{code:e.git,mark:!0,title:e.entry.isDirectory?Lu(b,e.git):Iu(b,e.git)}),e.repository&&(0,K.jsx)(Pd,{title:b(`git_repository`),children:(0,K.jsx)(ui,{size:9})})]}),(0,K.jsxs)($d,{children:[u?(0,K.jsx)(Qu,{onCancel:()=>p?.(),onChange:e=>d?.(e),onCommit:()=>f?.(),value:u.value}):(0,K.jsx)(ef,{$broken:e.entry.linkValid===!1,children:(0,K.jsx)(Ru,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,K.jsxs)(Md,{title:b(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,K.jsx)(la,{size:9}),b(`encrypted`)]}),e.cut&&(0,K.jsxs)(Hd,{title:b(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,K.jsx)(na,{size:9}),b(`cut`)]}),(0,K.jsx)(tf,{children:e.entry.isDirectory?i===void 0?Sa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,b):b(`type_count_items`,{type:Sa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,b),count:i}):b(`type_size`,{type:Sa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,b),size:h(e.entry.size)})}),a&&e.entry.linkTarget&&(0,K.jsxs)(Wd,{$block:!0,$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,K.jsx)(ga,{size:9}),(0,K.jsx)(`span`,{children:e.entry.linkTarget})]})]})]})});function Zu({groups:e,gridSize:t,counts:n,showTarget:r,searching:i,currentPath:a,innerRef:o,selected:s,showCheckboxes:c,openOnSingleClick:l,renaming:u,onSelect:d,onToggle:f,onTogglePaths:p,onContextMenu:m,onOpen:h,onOpenFile:g,onRenameChange:_,onRenameCommit:v,onRenameCancel:y}){let b=D();return(0,K.jsx)(K.Fragment,{children:e.map(e=>{let x=e.rows.map(e=>e.entry.fullPath),S=x.filter(e=>s.has(e)).length,C=x.length>0&&S===x.length,w=S>0&&!C,T=e.total!==void 0&&e.rows.length<e.total;return(0,K.jsxs)(xd,{children:[e.headerShown!==!1&&(0,K.jsxs)(Sd,{children:[c&&p&&!T&&x.length>0&&(0,K.jsx)(ad,{$checked:C,$partial:w,"aria-label":b(C?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),p(x,!C)},title:b(C?`select_none`:`select_all`),type:`button`,children:C?(0,K.jsx)(hi,{size:10}):w?(0,K.jsx)(od,{}):null}),b(e.label),(0,K.jsx)(Cd,{children:e.total??e.rows.length}),(0,K.jsx)(wd,{})]}),(0,K.jsx)(Td,{$size:t,children:e.rows.map(e=>(0,K.jsx)(Xu,{current:i&&e.entry.fullPath===a,dim:i&&e.ranges===null,iconSize:Au(t),innerRef:o,itemCount:n?.[e.entry.name],onContextMenu:m,onOpen:h,onOpenFile:g,onSelect:d,onToggle:f,openOnSingleClick:l,onRenameCancel:y,onRenameChange:_,onRenameCommit:v,renaming:u?.path===e.entry.fullPath?u:null,row:e,selected:s.has(e.entry.fullPath),showCheckboxes:c,showTarget:r},e.entry.fullPath))})]},e.id)})})}function Qu({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,V.useRef)(null);return(0,V.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,K.jsx)(Ud,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var $u=(0,V.memo)(function({row:e,current:t,dim:n,selected:r,showCheckboxes:i,showTarget:a,openOnSingleClick:o,iconSize:s,height:c,template:l,visible:u,folderSizes:d,counts:f,tagColors:p,innerRef:m,renaming:h,onSelect:g,onToggle:_,onContextMenu:v,onOpen:y,onTagEdit:b,onRenameChange:x,onRenameCommit:S,onRenameCancel:C}){let w=D(),T=kn(),E=e.entry.fullPath;return(0,K.jsxs)(kd,{$current:t,$dim:n,$height:c,$hidden:e.entry.isHidden,$selected:r,onClick:t=>{g(t,E),o&&y(e.entry,t)},onContextMenu:e=>v(e,E),onDoubleClick:t=>{o||y(e.entry,t)},ref:t?m:void 0,style:{gridTemplateColumns:l},"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":E,draggable:!h,children:[(0,K.jsxs)(Ad,{children:[i&&(0,K.jsx)(cd,{$checked:r,onClick:e=>{e.stopPropagation(),_(E)},onDoubleClick:e=>e.stopPropagation(),title:w(r?`deselect`:`select`),type:`button`,children:r&&(0,K.jsx)(hi,{size:10})}),e.place&&T.useIcons?(0,K.jsx)(ed,{children:(0,K.jsx)(Qs,{place:e.place,size:s})}):(0,K.jsx)(Ku,{entry:e.entry,size:s}),h?(0,K.jsx)(Qu,{onCancel:C,onChange:x,onCommit:S,value:h.value}):(0,K.jsx)(jd,{$broken:e.entry.linkValid===!1,title:e.entry.name,children:(0,K.jsx)(Ru,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,K.jsxs)(Md,{title:w(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,K.jsx)(la,{size:9}),w(`encrypted`)]}),e.git&&(0,K.jsx)(Rd,{code:e.git,title:e.entry.isDirectory?Lu(w,e.git):Iu(w,e.git)}),e.repository&&(0,K.jsxs)(Nd,{title:w(`git_repository`),children:[(0,K.jsx)(ui,{size:9}),w(`git`)]}),e.cut&&(0,K.jsxs)(Hd,{title:w(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,K.jsx)(na,{size:9}),w(`cut`)]}),a&&e.entry.linkTarget&&(0,K.jsxs)(Wd,{$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,K.jsx)(ga,{size:9}),(0,K.jsx)(`span`,{children:e.entry.linkTarget})]})]}),u.map(t=>(0,K.jsx)(Gd,{children:t.id===`tags`?(0,K.jsx)(Kd,{onClick:t=>{t.stopPropagation(),b(e.entry,t.clientX,t.clientY)},title:w(`edit_tags`),type:`button`,children:e.tags.length>0?e.tags.map(e=>{let t=p?.[e]??`#64748b`;return(0,K.jsx)(qd,{$color:t,$ink:Bc(t),children:e},e)}):(0,K.jsx)(Jd,{children:`+`})}):t.id===`linkStatus`&&e.entry.linkValid===!1?(0,K.jsx)(Yd,{children:w(`broken`)}):t.id===`modified`?(0,K.jsx)(ka,{value:e.entry.modified}):t.id===`created`?(0,K.jsx)(ka,{value:e.entry.created}):ju(t.id,e.entry,d,f,w)},t.id))]})}),ed=j.span`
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
`,td=j.span`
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
`,nd=j.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,rd=j.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,id=j.span`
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
`,ad=j.button`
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
`,od=j.span`
    width: 7px;
    height: 2px;
    border-radius: 1px;
    background: #fff;
`,sd=j.div`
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
`,cd=j.button`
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
`,ld=j(cd)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,ud=j.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,dd=j.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,fd=j.div`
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
`,pd=j.button`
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
`,md=j.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,hd=j.div`
    height: 6px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.35);
    }
`,gd=j.div`
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    min-height: 0;
    background: rgba(var(--bg-rgb), 0.42);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,_d=j.div`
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
`,vd=j.span`
    font-family: var(--font-mono);
    font-size: 9px;
`,yd=j.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    /* The window is placed by the grid itself; the browser must not move it a second time. */
    overflow-anchor: none;
    padding: 12px 14px 24px;
`,bd=j.div`
    flex: none;
`,xd=j.section`
    & + & {
        margin-top: 22px;
    }
`,Sd=j.h3`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-muted);
`,Cd=j.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,wd=j.span`
    flex: 1;
    height: 1px;
    background: linear-gradient(to right, var(--border-color), transparent);
`,Td=j.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(${({$size:e})=>e+42}px, 1fr));
    grid-auto-rows: ${({$size:e})=>e}px;
    gap: 10px;
    align-content: start;
`,Ed=j.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,Dd=j.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,Od=j.span`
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
`,kd=j.div`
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
`,Ad=j.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,jd=j.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`,Md=j.span`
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
`,Nd=j.span`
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
`,Pd=j.span`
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
`;function Fd(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function Id(e){return`color-mix(in srgb, ${Fd(e)} 62%, var(--text-primary))`}function Ld(e,t){return`color-mix(in srgb, ${Fd(e)} ${t}%, transparent)`}function Rd({code:e,title:t,mark:n=!1}){let r=n?Vd:Bd;return(0,K.jsx)(zd,{$mark:n,title:t,children:Nu(e).map(t=>(0,K.jsx)(r,{$tone:Pu(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var zd=j.span`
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
`,Bd=j.span`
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
`,Vd=j.span`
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
`,Hd=j.span`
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
`,Ud=j.input`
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
`,Wd=j.span`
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
`,Gd=j.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,Kd=j.button`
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
`,qd=j.span`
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
`,Jd=j.span`
    color: var(--text-muted);
    font-size: 11px;
`,Yd=j.span`
    color: #fca5a5;
`,Xd=j.div`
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
`,Zd=j.div`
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
`,Qd=j.span`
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
`,$d=j.div`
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
`,ef=j.span`
    width: 100%;
    overflow: hidden;
    color: ${({$broken:e})=>e?`#f87171`:`var(--text-secondary)`};
    text-align: left;
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`,tf=j.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,nf=j.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,rf=j.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,af=j.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,of=j.p`
    font-size: 13px;
    color: var(--text-muted);
`,sf=j.p`
    max-width: 620px;
    font-family: var(--font-mono);
    font-size: 12px;
    color: #fca5a5;
    text-align: center;
    word-break: break-word;
`,cf=50,lf=160;function uf({git:e}){let t=D(),n=(0,V.useRef)(null),r=(0,V.useRef)(null),i=(0,V.useRef)(0),a=(0,V.useRef)(!1),[o,s]=(0,V.useState)(!1),[c,l]=(0,V.useState)(null),[u,d]=(0,V.useState)([]),[f,p]=(0,V.useState)(!1),[m,h]=(0,V.useState)(!1),[g,_]=(0,V.useState)(null),v=df(e),y=e.detached?t(`git_detached`):e.branch||t(`git`),x=(0,V.useCallback)(async(e,n,r)=>{if(!r&&a.current)return;a.current=!0;let o=++i.current;h(!0),_(null);try{let t=await Qa(e,n,cf);if(o!==i.current)return;d(e=>r?t.commits:[...e,...t.commits]),p(t.hasMore)}catch(e){o===i.current&&_(e instanceof Error?e.message:t(`git_log_failed`))}finally{o===i.current&&(a.current=!1,h(!1))}},[t]),S=()=>{let t=n.current?.getBoundingClientRect();t&&(l({right:window.innerWidth-t.right,bottom:window.innerHeight-t.top+8}),s(!0),d([]),p(!1),a.current=!1,x(e.root,0,!0))},C=(0,V.useCallback)(()=>s(!1),[]),w=(0,V.useCallback)(()=>{f&&!a.current&&x(e.root,u.length,!1)},[u.length,e.root,f,x]);(0,V.useEffect)(()=>{if(!o)return;let e=e=>{let t=e.target;t instanceof Element&&(t.closest(`[data-git-panel]`)||t.closest(`[data-git-chip]`))||C()},t=e=>{e.key===`Escape`&&C()},n=()=>C();return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`resize`,n),window.addEventListener(`blur`,n),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`resize`,n),window.removeEventListener(`blur`,n)}},[o,C]),(0,V.useEffect)(()=>{s(!1)},[e.root]),(0,V.useEffect)(()=>{let e=r.current;o&&e&&f&&!m&&e.scrollHeight<=e.clientHeight+4&&w()},[o,u.length,f,m,w]);let T=v===`pending`?[e.ahead>0?t(`git_ahead`,{count:e.ahead}):``,e.behind>0?t(`git_behind`,{count:e.behind}):``].filter(Boolean).join(` · `):t(v===`synced`?`git_synced`:`git_no_upstream`);return(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)(vf,{$open:o,$state:v,"aria-expanded":o,"data-git-chip":!0,onClick:()=>o?C():S(),ref:n,title:[y,T,e.changed>0?b(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`):``,e.root].filter(Boolean).join(`
`),type:`button`,children:[(0,K.jsx)(ui,{size:11}),(0,K.jsx)(yf,{children:y}),v===`synced`&&(0,K.jsx)(xf,{$state:`synced`,title:t(`git_synced`),children:(0,K.jsx)(hi,{size:9})}),v===`pending`&&(0,K.jsxs)(K.Fragment,{children:[e.ahead>0&&(0,K.jsxs)(xf,{$state:`pending`,children:[`↑`,e.ahead]}),e.behind>0&&(0,K.jsxs)(xf,{$state:`pending`,children:[`↓`,e.behind]})]}),v===`local`&&(0,K.jsx)(bf,{title:t(`git_no_upstream`)}),e.changed>0&&(0,K.jsx)(Sf,{children:e.changed})]}),o&&c&&(0,co.createPortal)((0,K.jsxs)(Cf,{$bottom:c.bottom,$right:c.right,"aria-label":t(`git`),"data-git-panel":!0,role:`dialog`,children:[(0,K.jsxs)(wf,{children:[(0,K.jsxs)(Tf,{children:[(0,K.jsx)(ui,{size:12}),t(`git`)]}),(0,K.jsx)(Ef,{"aria-label":t(`close`),onClick:C,title:t(`close`),type:`button`,children:(0,K.jsx)(gi,{size:10})})]}),(0,K.jsx)(Df,{title:e.root,children:e.root}),(0,K.jsxs)(Of,{children:[(0,K.jsxs)(kf,{title:y,children:[(0,K.jsx)(ui,{size:10}),y]}),e.upstream&&(0,K.jsxs)(Af,{children:[`→ `,e.upstream]}),(0,K.jsxs)(jf,{$state:v,children:[v===`synced`&&(0,K.jsx)(hi,{size:9}),T]})]}),e.changed>0&&(0,K.jsxs)(Mf,{children:[(0,K.jsx)(Nf,{}),b(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`)]}),(0,K.jsxs)(Pf,{children:[t(`commits`),u.length>0&&(0,K.jsxs)(Ff,{children:[u.length,f?`+`:``]})]}),(0,K.jsxs)(If,{onScroll:e=>{let t=e.currentTarget;t.scrollTop+t.clientHeight>=t.scrollHeight-lf&&w()},ref:r,children:[u.length===0&&!g&&(0,K.jsx)(Kf,{children:t(m?`git_loading_commits`:`no_commits_yet`)}),u.map(e=>(0,K.jsx)(pf,{commit:e},e.hash)),m&&u.length>0&&(0,K.jsx)(Yf,{children:t(`git_loading_commits`)}),g&&(0,K.jsxs)(qf,{children:[(0,K.jsx)(`span`,{children:g}),(0,K.jsx)(Jf,{onClick:()=>void x(e.root,u.length,u.length===0),type:`button`,children:t(`refresh`)})]})]})]}),document.body)]})}function df(e){return e.upstream?e.ahead>0||e.behind>0?`pending`:`synced`:`local`}function ff(e){return(e.refs??``).split(`,`).map(e=>e.trim()).filter(Boolean)}function pf({commit:e}){let t=ff(e),n=t.slice(0,2);return(0,K.jsxs)(Lf,{children:[(0,K.jsxs)(Rf,{children:[(0,K.jsx)(zf,{title:e.hash,children:e.short}),(0,K.jsx)(Bf,{title:e.subject,children:e.subject})]}),(0,K.jsxs)(Vf,{children:[(0,K.jsx)(`span`,{children:e.author}),(0,K.jsx)(Hf,{children:`·`}),(0,K.jsx)(ka,{value:Date.parse(e.date)}),n.length>0&&(0,K.jsxs)(Uf,{children:[n.map(e=>(0,K.jsx)(Wf,{title:e,children:e},e)),t.length>n.length&&(0,K.jsxs)(Gf,{children:[`+`,t.length-n.length]})]})]})]})}function mf(e){return`color-mix(in srgb, ${e} 62%, var(--text-primary))`}function hf(e,t){return`color-mix(in srgb, ${e} ${t}%, transparent)`}var gf=`#58c982`,_f=`#e7b341`,vf=j.button`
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
`,yf=j.span`
    overflow: hidden;
    max-width: 170px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,bf=j.span`
    width: 5px;
    height: 5px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${mf(_f)};
`,xf=j.span`
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    color: ${({$state:e})=>mf(e===`synced`?gf:_f)};
`,Sf=j.span`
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
`,Cf=j.div`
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
    ${xe}
`,wf=j.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-shrink: 0;
    padding: 10px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,Tf=j.span`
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
`,Ef=j.button`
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
`,Df=j.div`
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
`,Of=j.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
    flex-shrink: 0;
    padding: 8px 12px;
    border-bottom: 1px solid var(--border-color);
`,kf=j.span`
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
`,Af=j.span`
    overflow: hidden;
    max-width: 150px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,jf=j.span`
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
`,Mf=j.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    padding: 6px 12px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-size: 10px;
`,Nf=j.span`
    width: 6px;
    height: 6px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);
`,Pf=j.div`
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
`,Ff=j.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--bg-rgb), 0.55);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8.5px;
    letter-spacing: 0;
`,If=j.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 0 6px;
`,Lf=j.div`
    padding: 6px 7px;
    border-radius: var(--radius-sm);

    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,Rf=j.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,zf=j.span`
    flex-shrink: 0;
    padding: 0 4px;
    border: 1px solid rgba(var(--accent-rgb), 0.22);
    border-radius: 3px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    line-height: 15px;
`,Bf=j.span`
    overflow: hidden;
    min-width: 0;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Vf=j.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 3px;
    min-width: 0;
    color: var(--text-muted);
    font-size: 9.5px;
    white-space: nowrap;
`,Hf=j.span`
    opacity: 0.6;
`,Uf=j.span`
    display: inline-flex;
    gap: 4px;
    overflow: hidden;
    margin-left: auto;
`,Wf=j.span`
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
`,Gf=j.span`
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
`,Kf=j.p`
    margin: 0;
    padding: 22px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,qf=j.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 14px 12px;
    color: #f07171;
    font-size: 10.5px;
`,Jf=j.button`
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
`,Yf=j.div`
    padding: 9px 8px 12px;
    color: var(--text-muted);
    font-size: 9.5px;
    text-align: center;
`,Xf=1500,Zf=20;function Qf(){let e=D(),t=(0,V.useRef)(null),[n,r]=(0,V.useState)(null),[i,a]=(0,V.useState)(!1),[o,s]=(0,V.useState)(null);(0,V.useEffect)(()=>{let e=!0,t=()=>Ce().then(t=>{e&&r(t)},()=>{e&&r(null)});t();let n=window.setInterval(t,Xf);return()=>{e=!1,window.clearInterval(n)}},[]);let c=n?.indexing??[],l=n?.encryption??[],u=c.length+l.length;(0,V.useEffect)(()=>{u===0&&a(!1)},[u]);let d=()=>{let e=t.current?.getBoundingClientRect();e&&(s({right:window.innerWidth-e.right,bottom:window.innerHeight-e.top+8}),a(!0))},f=(0,V.useCallback)(()=>a(!1),[]);return(0,V.useEffect)(()=>{if(!i)return;let e=e=>{let t=e.target;t instanceof Element&&(t.closest(`[data-background-panel]`)||t.closest(`[data-background-chip]`))||f()},t=e=>{e.key===`Escape`&&f()},n=()=>f();return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`resize`,n),window.addEventListener(`blur`,n),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`resize`,n),window.removeEventListener(`blur`,n)}},[i,f]),u===0?null:(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)($f,{$open:i,"aria-expanded":i,"data-background-chip":!0,onClick:()=>i?f():d(),ref:t,title:e(`background_tasks`),type:`button`,children:[(0,K.jsx)(pi,{size:11}),(0,K.jsx)(ep,{children:u>9?`9+`:u})]}),i&&o&&(0,co.createPortal)((0,K.jsxs)(tp,{$bottom:o.bottom,$right:o.right,"aria-label":e(`background_tasks`),"data-background-panel":!0,role:`dialog`,children:[(0,K.jsxs)(np,{children:[(0,K.jsxs)(rp,{children:[(0,K.jsx)(pi,{size:12}),e(`background_tasks`)]}),(0,K.jsx)(ip,{"aria-label":e(`close`),onClick:f,title:e(`close`),type:`button`,children:(0,K.jsx)(gi,{size:10})})]}),(0,K.jsxs)(ap,{children:[c.length>0&&(0,K.jsxs)(op,{children:[(0,K.jsxs)(sp,{children:[e(`index_tasks`),(0,K.jsx)(cp,{children:c.length})]}),c.slice(0,Zf).map(e=>(0,K.jsx)(lp,{title:e,children:e},e)),c.length>Zf&&(0,K.jsxs)(up,{children:[`+`,c.length-Zf]})]}),l.length>0&&(0,K.jsxs)(op,{children:[(0,K.jsxs)(sp,{children:[e(`encryption`),(0,K.jsx)(cp,{children:l.length})]}),l.slice(0,Zf).map(e=>(0,K.jsx)(lp,{title:e,children:e},e)),l.length>Zf&&(0,K.jsxs)(up,{children:[`+`,l.length-Zf]})]})]})]}),document.body)]})}var $f=j.button`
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
`,ep=j.span`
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
`,tp=j.div`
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
    ${xe}
`,np=j.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-shrink: 0;
    padding: 10px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,rp=j.span`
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
`,ip=j.button`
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
`,ap=j.div`
    display: flex;
    flex-direction: column;
    gap: 14px;
    overflow-y: auto;
    padding: 12px;
`,op=j.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,sp=j.div`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 0 2px 4px;
    font-size: 9.5px;
    font-weight: 600;
    color: var(--text-tertiary);
    letter-spacing: 0.08em;
    text-transform: uppercase;
`,cp=j.span`
    min-width: 15px;
    padding: 0 4px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    text-align: center;
`,lp=j.div`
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
`,up=j.span`
    padding: 2px 4px;
    color: var(--text-tertiary);
    font-family: var(--font-mono);
    font-size: 9.5px;
`,dp={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`,history:`history`},fp=`yafm://`,pp={overview:`home`,home:`home`,settings:`settings`,recycle:`recycle`,gallery:`gallery`,history:`history`};function mp(e){let t=e.toLowerCase();return t.startsWith(`yafm://`)&&!t.startsWith(`yafm://share/`)}function hp(e){return`${fp}${e===`home`?`overview`:e}`}function gp(e){return mp(e)?pp[e.slice(7).replace(/\/+$/,``).toLowerCase()]??null:null}function _p(e){let t=e.trim();if(t.length===0)return null;if(!mp(t))return t;let n=pp[t.slice(7).replace(/\/+$/,``).toLowerCase()];return n?hp(n):null}function vp({location:e,size:t=13}){switch(gp(e)){case`home`:return(0,K.jsx)(Yr,{size:t});case`settings`:return(0,K.jsx)(oi,{size:t});case`recycle`:return(0,K.jsx)(mi,{size:t});case`gallery`:return(0,K.jsx)(Xr,{size:t});default:return y(e)?(0,K.jsx)(Ti,{size:t}):(0,K.jsx)(Xr,{size:t})}}function yp(e){let t=e.replace(/[\\/]+$/,``),n=Math.max(t.lastIndexOf(`\\`),t.lastIndexOf(`/`));return n>=0?t.slice(n+1):t}function bp(){let e=D();return t=>{let n=gp(t);return n?e(dp[n]):yp(t)}}var xp=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBwUBAQEBAQEAAAAAAAAAAAAAAAEAAgMEEAEBAQEBAAAAAAAAAAAAAAAAERIBAhEBAQEBAQAAAAAAAAAAAAAAABEBEgL/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwDxxAmHhQpIJITECETAAiMajJRgw0UFLBNBhZpRNDQikijSDCKzgxpBiFZzqjSDCKygxpBiVZRRrFCqygRrFEayyEaxQqsYEbQsLVZQI2hYDWcUaQsTWaRGgQEqFRNAAoEqFAgkgUkkSChc2QFCoAEYMLNCDDc4MLNKMPDZI3SQY05w0LNZw3PJ4bnlM1nk2WmTZLNZQctsjlM1lkctcjlDpllZbZHKFYZHLbKiVY5WW2VkqschlvAiNYZCOiFyl0wyEb5DLTWawhY6Ml75TVYd4WN8liarCBG0L3garKBGkCJus4DSFiawiMoCQDRBoqGAEhNBjLFLBhoaJndJDQ8NzyWaSG55PzybnlM7pIaNMmymKzybnlrzybJZ3WfPJueWnPIxMVnk0aQYhus4aNIomaTI5PBiFJFDxRKkijSKIVnFGkUKrOKNIojWWQy2gRGschltAiNY5LlvAharn75LHRCxNZrn7wuXRC98lrPTm7wsdHfJe+U3mufvAjbvkIm6wgRtC94m6ygNIEDVZwIeBAaaGh4fnGHGs4bLTJueUzus8n55ac8mymN1nzyfnk/OGhZ3Sc8mjSGgZ3WcNzh4MLFLBhkgEGIUAFVUhCWqpGRaFKh0SjUoZEo1IyLVUTIKqkICkggQyRZwI1CIse8LG3eBFWqwyXvl0QsLVc/fJO+XT3yTvlN5rn75LHR3hcpuueFjfvkvfKarDvCxvCwN5rXJ8tOeTZc3nrPnk3PLTnDQs0mTQ0NEzSwYaCmSwySCSKUZEqpUNVSUvelRpQrPQaMXLWhWWg0oY10tMdBoxRvpaYaWlDy30tMNLSi5b6GsNDpRct6qw0PPQXLejWGjaQjajWOjaSjREo0A4BRBCBDJFnAjQIqc1lC5bQIms1z98ly6IWKt5rn75Ll0d4XIrWa2gw0FlwpYIiQCSqgEAoUwmoUnel70qH0Gmfel71qGNNF0z0XRh5a6L30y0Xvow8ttF0y0XTUMbaDTHS0oeWug0y0FMPLbS0x0qoY20tMNLSgjfRtOfQ6EUb6HTDS0ouXRo3PTm0bnoQcunRuenNo2hBy6NG059G0II6NGrn0aiCN6NY6NpkRoiU1CgqAIIFhwCJ3gRoCaooKqYwIUtLWooelpKHemGG70tJ3pa1DGmid6TvSUwxp30XTOlrUajTvovekpe9Mah6FZ0KYYehSUKTD0KShTDGlLSVBQ9VZ1VGNKqzqqUaUayqqUa0ayqoUbaNphRoXLfno2nPRoZjp0bnpzaNpDl089G05tG56Zg5dXPRuenLz0fnpkcunRq5+ejaEZjoo1hz0bnWRG1FlTVkQ6LRBhKWkpa7ZijSlpO9LWoYbvS96Wl71rMMNS0tLTGoaloUtMMHvS1FMMGhQAtQQRSlUgTS6CSQJIIEkikCSFAgoKBIwRpUFD0azGoRpRrKjQo2puemFGgR0c9G56c/OmoHLo56Pz05tG56ZjPLp56Pz05uejc9MwcunRtObno+hBy6OehrDno2mYzCUKWlr0Qw1LQBqGCAATEAgSHQSJgAKiRUKSKoaJEgQ8SVJAh4okzR4oCQDxRIgHgREoGiiJQMgioUCCSSQggRo0qCPRrMyEaUedZUaFG3On056asxmN9H56c9NoCOjno2nPz0NA5aoE9DIIUjAQgUCGJIAhkUWKGSRIoeIAkA8USIEaBEiRQ8CIkih4okzgRpAiNJAjSBEqzih4ojWcCNIEBZxQ8CAkA8BEoHgQEqGKBAhAEUCCNRpUEejSJCNaNZCFHckndySQlAkkkkkAQpAEKSBCkgQpAAMkioUiAGSBUYESwIdJEgQ6BZRRpAiLOBGkCAs4EaBAWcUaQIDWcCNIERZo8CAkiPABKjRQIooQgQgi+ikndwSQJCCRSSBIUCQggqFSgoFUIKCqpCgqSESpIUkkkkggSCSEAUBgSCBDIGlhY0AEkCNEDWUCNIERpIEPFBSzgRpFAWcCNIESpIoeKAs0eBEXYgoV3chRaFShwpaFKhlSVVKHqpKFSh6FLVUoaqkqqUPVSKoQ9Gs6NSh6qSqpRpVWdGpQ4s6qBGiJRoUMi0aAKBJGQIJJCCEQgCgFBFihkiSKHAEkCNEkzgRpFAWcUPFERoVFegDQQdSGhQRSqoJIaFBJDUCSVVBJDVQSA1UEENGlFIUkgNQCEI0qSNRpRCMNBBDRKI0CkABkkEKBBCkkgFIHEAgikkCkkU//2Q==`,Sp=`/assets/bloom-BpfZWiaG.mp4`,Cp=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBQcBAQEBAQEAAAAAAAAAAAAAAAABAgMEEAEBAQEBAQAAAAAAAAAAAAAAEQESAkERAQEBAQAAAAAAAAAAAAAAAAARAUH/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwD4lUhdHABSWIkk1ESQtZiJCmsxAEYMaiAoaGjUQhoaGjUQkGHg8tRGcGNOR5WIzijXkeViVjBjXkeVhWMGNeVCFYxRryuVisYo15DcIrFRrCxFJAjSFgpEeFiRQA0SRSoQZjSSSaqAUy0GCkipAkVkhTjGEkLUQBEY1EBQ0GNRCw0NDRrMZJDQ+YbPLUQkND55Ny1mMs+TctOT8tRGXI8teTcrEY8m5a8jyqMeR5bcjyQY8rltyPKjDlct+VysGHIcujkOQc/Icujku+RXPyEdHIckVzwsdELyiueBG+4XfJGmMCNYG4kXGUA8CMxrCAeBGdxoqFMxQAQZaBDFEVmIwY5xzCDmGhsxqISGzDQ2Y3mMlhobk/K5iEhs8tOT55bzEZZ5Pnlrnk3Kxlnyblpnk3Koz5Ny0hooz5HMaQYqE5XLSCozgw6EJFDpSEih0BIuTqCs+Q5ahFVlyHLaBAYcl5dELuCufkm+XTyXfKDm5LuOnfJN8jTm5LHRyTfKNMIEbb5LuMxWMBruBGdxqskcIzuNYRGgMbjSg5h4bPKRyJD55Pnk+eWoyzzybPLXPJs8tZiM88nzy0zybPK5iEzybPLTPJs8qhM8m5PBioXkYYWgoiiIkCqgotVUMiVVQ6J0qBxrOqg0qZ0aB0WqimBUQUCCgLCxoERWW4TlvAgrn3yTfLphd8iuXcLy6d8l3yzxXNvkkdO4TlNaxz8ljeF3yyrCBG24WM61jXk3LXkc8o5M88n5aZ5NGkJnk2eWmeTRQmYbMNBVCwRSokFDdUMiUvSjSlrPou+lRrQ6ZdF6UbdB0x6DoG/QdMOl0o26XTDoegjboenP0PQRv0PTn6HoI6Oh6c/RugdFGufo3QN6NYZ6P0K1FlRrKtEWjRVAhgQJCb5bQEVhvkvLeByiubfJN8unkm+UXHPvkm46eS8o1jaGhoaI5kh4hVAFBVBAtLWoh6FZ7pd9LBpvom+ib6JvpRr0TfTPfROlRrvovTLfRd9BG3RemNDpVjXpdMaFCNug6ZdBQjbpdMaqLG3S6Y1UI36XTCjTdI6Oh6c/Q9FHR0bPTn6HPQR056P05c9Gz0EdWejZ6c2ejdIOrNGufPRs9IropmGejVBqiUzKiEQopYEOCDLfJeW8LEaFAFajmYN0tJvpqDSk30TfRN9LBp0TpnvovSxGm+idM90taGm+ib6Z0tFadFrOhQh99FpKqENQpKqLD0KRVCGoUtVCGqpFRYeqkqCNKqRUI0qrOjUI16GsaNKRt0bPTCjmhHRno2enPTUI6c9Hz05c9Gz0hHXno+enJno+ekHX0bPTlz0fPSDppq5s9Hz0it6LGm6QaIlGsqy30XpnQ6d4wfou6z6LurA++ib6JS7qhqXdLS1SGpaBRYNLUAQaWoBYgSCAkkAQgKgEEEkkEgQCgQCgSVYKoJCGo0iKRpRrOjSkbUc1jRqUjo6HPTCmpUjoz0fPTmz0bPSEdWej56cuejZ6Qjrz0bPTlz0bPSDqz0frHLno3SDKl3S7pXpSGpaBVINBAqwAEAiAUBQMoBQh4oikgQ8UBnFGkCAQGkLEQoHigpIB0BEYGQqMEAEMBFSSZEkkVJIBVBIGo0glGlHNZUag3o1jRzSkdGejZ6c9NUHTno3Tm6NRIZJPUAhBQAMghUeKCwiPFBISKNIECEih4ogSBGkUUZxQ8UBnFGkCAzijSBEGcCNYEBlAjWBEGcCNIEQZwI0gIEA8CMhEeBEUqFMgJJFSSQSSSrBGlQQ9GkFKRpRrOqg7YMMnsIWKHQQkGGQQsUMoEKJgCAhSgBDIQsUMgLFDIQkUMhSRQ4QQkCNIEQZwI1gQGUUaQIgzgRpAjIygRrAiDKKNIEZGcBpAiKzUOEQJAaQIypEYIighSKApIJJIPURge0gJIEklEgVAUACGRaqqGRaqBgCoQUCAUCAUCQSSQSSAAhkhCwIcEISBDxIsZwsawIiM4EaQIis4EaQIyM4WNYEQZwI1gRlWcBpAiKQI0iiDOI8UFegiqvYCi0KIZUtCqHoUlCiHqZ1UQ9VZ1URpVWdGgeqkoUGlVZ1UGlGs6qDSolVBoqSqoNESqoHRaqimRaKApJAEKRSxQUgSKHSDOBGkCMqzijSBEGcCNIoKzgRpFEGcCNIog0oVaHx60GhSoBoUErKqoAA0KgEGqglBqoJEGqggFVAA0aUQGqgIDVQTIZUEBqOFNgoiAsqKAUBQCioQFFSSQQCCKkkgEUFIpYoKAIEMCD//2Q==`,wp=`/assets/drift-BRBSQL2_.mp4`,Tp=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFoAAAMBAQEAAAAAAAAAAAAAAAEAAgMEBwEBAQEBAQAAAAAAAAAAAAAAAAECAwQQAQEBAQEAAAAAAAAAAAAAAAARARICEQEBAQEAAAAAAAAAAAAAAAAAEQES/8AAEQgA2AGAAwEiAAIRAAMRAP/aAAwDAQACEQMRAD8A8aAl5HpJJVCSRkklQkjFQCIiAVQxQCMGIJGKgwRMMXDFqoFcCFElcMKIK4YogrhgICNIYKzgNIEVUFUKCSJFAiRQIgikkikQKKJARoklBmSWXMkiqAJEQCJVCVQwAGKgwImDFQYURFRcGBEQYuDEqxnBjWGFOWcPLWGFWM4Y0hi0jOBGsMSkZcmNoEWkZQI1hi05YwxrA5KRlAjWBFpGUCNIECMy0gQqsyqGCpIlFAkigJKKSSKgiKOaREYIkYqDAiYMVmKhSIioqKgREVFxWeUqxnFZi4qJSIgxcHMKsRBi4MKvKIMXDCrEQxYxKsRDFwwpEQxcMCIgRpDFpyyh5awIU5ZQI1gRacsoEbQItTlhuBG24EKkYwI2iItIyhjSJi0jOA0gQqxANIkEgoEUCJBIqgxliJioqKgREGNIMFiIrlcVmJSIzFRcVEa5ZxUXBiVYmDFCLEwqIsASQhJIEkikkiEQIowwKNAww0RQgRRBEMWARnAjSFanLKJjWBFqcsYEbRMWnLGBG0TCpGMCNYEEjKBGkCKM4DSBBRiovkYxUiMxUXmKhV5RFRcGIsTBi4KLEwYJFhJIEkFgJTQqxFGooUiVdNZ01YlaUKzppErSmsqasK1o1lTSFa01nTUi1rRrKjSLWtLOjUjVWKKNRVEKIpCDRRYjcCNElIzgRpAi1OWUTG0CFTlhExvExacsYEbRO4tSNIMXBjCxMGKgwaiRgwgAgRBAKFVBCp3QqxKtNRU1qMbq6FRU1YzWlCs+grUStKFZ00iVdNZ0KsStKazppCtKNZU0hW1HpjRpFrWjWNNSLW9VWHQ9JFreqrDpVZjea2o1jVVI1mtc1TLpVZjeasUUUaqgIoBAigSrEQI0gQpGXIRrAi1IoSQICFWIQChViCmhU7rUZ3VVNTQrWYxujuhUboVrMZqqmpoVYzRoVNTutRldCpBYiqFTSRBpqSQVTUEgumoIq6NZiIujWdGkWtKqsqakVtRrHNVUjWa26VWFVWY1mt6qsKrpncazW+aqsM1WazG81tmqrHNVWY3mtSijWY1mrIGs60SJRYmgAV1jnVVNTQ3WoxR3U7oVNazGd0aFTU1rMY3VVNCg1ENTukFjJApaINSICQgIKkICAEBASEkgSBASBASBQUakoLGoEVdVWVGo01qqxo5rMVtV5rDNVWdxqt80axzVVncbzW+aqsM1VZjea3qqwqs9M7jVbUWVVWY3mooVNCu8cRoUAajJAKGtIUiCpAJKpAASqRIKhCJBRUiQWAkSCiETDFQwSIhUARJVACJKiJEkSEAiCEJJCCaBQVRqSiqqqgorWjWY1mK1qqxqs1I1W1VWNGsxvNb5qqwzVZrMaqgEHaJCBKkSRBSARhVIkqCBABRCJKgUiSoiRJUQiIYqESIhiwUiIVhBIiBGkCIkRCuAEQVGBEFUCCRMKgQiSoiQCIIsJJQEQKKoagQXRqBZaaVVZDUV0kQdHWEkqQCJCASQiSoFIBJEJJEAiQAiAhJIARIAAkSBCJFiQiwgkTAiyJEQIuEIzCNIYiRmDSJgRJijAiQVChAJIkJJRSICgRAUV2AS29BJAQkKCoopIggFKpRACIJCmhRIUgJSRFECAkCFEgQEgRRAigBEAJIoJhgkIkIshEQI0AIiBFwxEiIDSGBGZi4YEQVwEIkqhiEdFCppdHSjQCmiUTU0FSqCppEqqaimiVVNTQqpV01FCiVdNRTQq6amhQrShU0iVdNRRFqqKKahV0UUi1ZSNQokKRaIgUUSBRRJIEkooQSSgQwSlEwxRCJhURYkxRCJpoF0ZIEqyaFICGhSVQCSIQJEJpBQaaBEEkBBICgRAgJARaNGpEXBopUijSAookBRRopFFwSSNEQFFwiA4ypIkAMEigRKKBEg/9k=`,Ep=`/assets/ember-CtSz0YxR.mp4`,Dp=[{name:`blue`,accent:`#3b82f6`,secondary:`#6366f1`},{name:`indigo`,accent:`#6366f1`,secondary:`#8b5cf6`},{name:`violet`,accent:`#8b5cf6`,secondary:`#d946ef`},{name:`teal`,accent:`#14b8a6`,secondary:`#0ea5e9`},{name:`green`,accent:`#22c55e`,secondary:`#14b8a6`},{name:`amber`,accent:`#f59e0b`,secondary:`#f97316`},{name:`rose`,accent:`#f43f5e`,secondary:`#ec4899`},{name:`slate`,accent:`#64748b`,secondary:`#94a3b8`}],Op=[{id:`aurora`,name:`aurora`},{id:`dunes`,name:`dunes`},{id:`tide`,name:`tide`}],kp=[{id:`builtin:video:drift`,name:`drift`,url:wp,poster:Cp},{id:`builtin:video:ember`,name:`ember`,url:Ep,poster:Tp},{id:`builtin:video:bloom`,name:`bloom`,url:Sp,poster:xp}],Ap=Op.map(e=>({...e,variants:Dp.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:Ip(Lp(e.id,t,!1)),lightUrl:Ip(Lp(e.id,t,!0))}))})),jp=[{id:`ridgeline`,name:`ridgeline`},{id:`skyline`,name:`skyline`},{id:`orbit`,name:`orbit`}].flatMap(e=>Dp.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:Ip(Rp(e.id,t,!1)),lightUrl:Ip(Rp(e.id,t,!0))}))),Mp=new Map([...Ap.flatMap(e=>e.variants),...jp].map(e=>[e.id,e])),Np=new Map(kp.map(e=>[e.id,e]));function Pp(e,t=`dark`){if(Np.has(e))return Np.get(e).url;let n=Mp.get(e)??Mp.get(`builtin:${e.split(`:`)[1]??``}:indigo`);return n?t===`light`?n.lightUrl:n.url:null}function Fp(e){return Np.has(e)}function Ip(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}function Lp(e,t,n){return e===`dunes`?Wp(t,n):e===`tide`?Gp(t,n):Up(t,n)}function Rp(e,t,n){return e===`skyline`?Bp(t,n):e===`orbit`?Vp(t,n):zp(t,n)}function zp({accent:e,secondary:t},n){let r=$(t,n?`#e8eefc`:`#05070f`,n?.9:.86),i=$(e,n?`#f6f8ff`:`#0b1020`,n?.84:.72),a=$(t,n?`#dbe3f0`:`#0a0f1d`,n?.55:.66),o=$(e,n?`#c3cfdf`:`#060a14`,n?.6:.74),s=n?`#e9eefb`:`#05070d`,c=$(e,n?`#a9b8cc`:`#03050a`,n?.62:.9);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}var Kp=/\.(mp4|webm|mov|m4v|ogv|mkv|avi|wmv)$/i;function qp(e){return Kp.test(e)}function Jp({settings:e,theme:t}){let n=e?.backgroundSource??null,r=n?.startsWith(`url:`)?n.slice(4):c(n)?n:null,i=n?.startsWith(`file:`)?n.slice(5):null,a=Ue(i),o=n?.startsWith(`builtin:`)?Pp(n,t):r??a,s=r===null?i===null?n!==null&&Fp(n):qp(i):qp(r.split(/[?#]/)[0]);if(!n||!o)return null;let l=`blur(${e?.backgroundBlur??F().backgroundBlur}px) saturate(${e?.backgroundSaturation??F().backgroundSaturation}%) brightness(${e?.backgroundBrightness??F().backgroundBrightness}%)`;return(0,K.jsxs)(Yp,{"aria-hidden":!0,children:[s?(0,K.jsx)(Zp,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:o,style:{filter:l}}):(0,K.jsx)(Xp,{src:o,style:{filter:l}}),(0,K.jsx)(Qp,{})]})}var Yp=j.div`
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
`,Xp=j.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,Zp=j.video`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,Qp=j.div`
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(var(--bg-rgb), 0.28), rgba(var(--bg-rgb), 0.5)),
    radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.08), transparent 60%);

    /* The light artwork is drawn pale already, so it only keeps a faint accent glow. */
    html[data-theme="light"] & {
        background: radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.06), transparent 60%);
    }
`;function $p({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=D(),s=(0,V.useRef)(null),[c,l]=(0,V.useState)(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return(0,V.useEffect)(()=>{s.current?.focus();let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200),r=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),i()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,r,!0),()=>{window.clearInterval(t),window.removeEventListener(`keydown`,r,!0)}},[n,i]),(0,co.createPortal)((0,K.jsx)(rm,{onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,K.jsxs)(im,{role:`alertdialog`,"aria-modal":`true`,children:[(0,K.jsx)(am,{children:o(`protected_folder`)}),(0,K.jsx)(om,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),(0,K.jsx)(sm,{children:t.map(e=>(0,K.jsxs)(cm,{children:[(0,K.jsx)(lm,{children:e.path}),(0,K.jsx)(um,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),(0,K.jsx)(dm,{children:em(o,u,r??!1)}),(0,K.jsx)(fm,{children:tm(o,u)}),(0,K.jsx)(pm,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),(0,K.jsxs)(mm,{children:[(0,K.jsx)(hm,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),(0,K.jsx)(gm,{disabled:c>0,onClick:a,type:`button`,children:c>0?nm(o,u,c):nm(o,u,0)})]})]})}),document.body)}function em(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function tm(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function nm(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var rm=j.div`
    position: fixed;
    inset: 0;
    z-index: 3500;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.76);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    ${Fe}
`,im=j.div`
    width: min(560px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${z}
`,am=j.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,om=j.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,sm=j.div`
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
`,cm=j.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,lm=j.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,um=j.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,dm=j.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,fm=j.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,pm=j.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,mm=j.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,hm=j.button`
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
`,gm=j.button`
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
`;function _m({title:e,initial:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=D(),[o,s]=(0,V.useState)(t),c=(0,V.useRef)(null);(0,V.useEffect)(()=>{c.current?.focus(),c.current?.select()},[]),(0,V.useEffect)(()=>{let e=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),r())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[r]);let l=()=>{let e=o.trim();e.length>0&&i(e)};return(0,co.createPortal)((0,K.jsx)(vm,{onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,K.jsxs)(ym,{"aria-modal":`true`,role:`dialog`,children:[(0,K.jsx)(bm,{children:e}),(0,K.jsx)(xm,{"aria-label":e,onChange:e=>s(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),l())},ref:c,value:o}),(0,K.jsxs)(Sm,{children:[(0,K.jsx)(Cm,{onClick:r,type:`button`,children:a(`cancel`)}),(0,K.jsx)(wm,{disabled:o.trim().length===0,onClick:l,type:`button`,children:n})]})]})}),document.body)}var vm=j.div`
    position: fixed;
    inset: 0;
    z-index: 3000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
    ${Fe}
`,ym=j.div`
    width: min(440px, 100%);
    padding: 20px 22px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-elevated);
    box-shadow: var(--shadow-dialog);
    ${z}
`,bm=j.h3`
    margin-bottom: 14px;
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
`,xm=j.input`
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
`,Sm=j.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 18px;
`,Cm=j.button`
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
`,wm=j(Cm)`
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
`;function Tm(){let e=D(),[t,n]=(0,V.useState)(null),r=(0,V.useRef)(null),i=(0,V.useRef)(null);(0,V.useEffect)(()=>(qa(e=>new Promise(t=>{r.current=t,n(e)})),()=>qa(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return(0,V.useEffect)(()=>{if(t===null)return;i.current?.focus();let e=e=>{(e.key===`Escape`||e.key===`Enter`)&&(e.preventDefault(),e.stopPropagation(),a())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[t]),t===null?null:(0,co.createPortal)((0,K.jsx)(Em,{onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,K.jsxs)(Dm,{role:`alertdialog`,"aria-modal":`true`,children:[(0,K.jsx)(Om,{children:e(`notice`)}),(0,K.jsx)(km,{children:t}),(0,K.jsx)(Am,{children:(0,K.jsx)(jm,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var Em=j.div`
    position: fixed;
    inset: 0;
    z-index: 3000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
    ${Fe}
`,Dm=j.div`
    width: min(440px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${z}
`,Om=j.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,km=j.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`,Am=j.div`
    display: flex;
    justify-content: flex-end;
`,jm=j.button`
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
`;function Mm({value:e,onPick:t,onClose:n,allowDefault:r=!0}){let i=D(),a=(0,V.useRef)(null),o=(0,V.useRef)(null),[s,c]=(0,V.useState)(null);return(0,V.useLayoutEffect)(()=>{let e=a.current?.parentElement;if(!e)return;let t=e.getBoundingClientRect();c({top:t.bottom+6,left:t.left})},[]),(0,V.useLayoutEffect)(()=>{if(!s||!o.current)return;let e=o.current.getBoundingClientRect(),t=e.bottom>window.innerHeight-8?Math.max(8,s.top-e.height-12):s.top,n=e.right>window.innerWidth-8?Math.max(8,window.innerWidth-e.width-8):s.left;(t!==s.top||n!==s.left)&&c({top:t,left:n})},[s]),(0,V.useEffect)(()=>{if(!n)return;let e=e=>{e.target?.closest(`[data-icon-menu]`)||n()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,n),window.addEventListener(`resize`,n),document.addEventListener(`scroll`,n,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,n),window.removeEventListener(`resize`,n),document.removeEventListener(`scroll`,n,!0)}},[n]),(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(`span`,{ref:a,style:{display:`none`}}),s&&(0,co.createPortal)((0,K.jsxs)(Nm,{"data-icon-menu":`true`,onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),ref:o,style:{position:`fixed`,top:s.top,left:s.left},children:[Object.keys(qs).map(n=>(0,K.jsx)(Pm,{$active:e===n,onClick:()=>t(n),title:n,type:`button`,children:qs[n](16)},n)),(0,K.jsx)(Pm,{onClick:async()=>{let e=await Wa([`.png`,`.ico`,`.svg`,`.jpg`,`.jpeg`,`.webp`]);e&&t(`file:${e}`)},title:i(`choose_an_image`),type:`button`,children:(0,K.jsx)(ni,{size:13})}),r&&(0,K.jsx)(Pm,{$active:!e,onClick:()=>t(null),title:i(`default`),type:`button`,children:(0,K.jsx)(gi,{size:12})})]}),document.body)]})}var Nm=j.div`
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
    ${Be}
    transform-origin: top left;
`,Pm=j.button`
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
`,Fm=[{bit:256,group:`owner`,action:`read`},{bit:128,group:`owner`,action:`write`},{bit:64,group:`owner`,action:`execute`},{bit:32,group:`group`,action:`read`},{bit:16,group:`group`,action:`write`},{bit:8,group:`group`,action:`execute`},{bit:4,group:`other`,action:`read`},{bit:2,group:`other`,action:`write`},{bit:1,group:`other`,action:`execute`}];function Im({request:e}){let t=D(),n=(0,V.useRef)(null),r=e.items.length===1,i=e.canUseSystemSheet,[a,o]=(0,V.useState)(`general`),[s,c]=(0,V.useState)(e.items[0]),[l,u]=(0,V.useState)(s.name),[d,f]=(0,V.useState)(qm(s,`ReadOnly`)),[p,m]=(0,V.useState)(qm(s,`Hidden`)),[g,_]=(0,V.useState)(qm(s,`Archive`)),[y,b]=(0,V.useState)(s.unixModeValue??0),[x,S]=(0,V.useState)(!1),[C,w]=(0,V.useState)(null),[T,E]=(0,V.useState)(null),[O,k]=(0,V.useState)(!1),ee=(0,V.useRef)(!1),[A,te]=(0,V.useState)(null),[j,ne]=(0,V.useState)(0),[re,M]=(0,V.useState)(``),[ie,N]=(0,V.useState)([]),[ae,oe]=(0,V.useState)({}),[se,ce]=(0,V.useState)(!1),[le,ue]=(0,V.useState)(!1),[de,fe]=(0,V.useState)(!1),pe=(0,V.useRef)(!1),me=r&&!s.error,he=r&&!s.directory&&!s.error,ge=me&&l.trim()!==s.name,P=me&&i&&(d!==qm(s,`ReadOnly`)||p!==qm(s,`Hidden`)||!s.directory&&g!==qm(s,`Archive`)),_e=me&&!i&&y!==(s.unixModeValue??0),F=me&&!i&&(_e||se&&s.directory),I=A!==null&&!Hm(ie,A.tags),ve=A!==null&&j!==A.rating,ye=A!==null&&re!==(A.comment??``),be=A!==null&&!Um(ae,A.colors),xe=I||ve||ye||be,Ce=ge||P||F||xe,we=e=>{c(e),u(e.name),f(qm(e,`ReadOnly`)),m(qm(e,`Hidden`)),_(qm(e,`Archive`)),b(e.unixModeValue??0)},L=async()=>{if(!Ce||x)return!0;S(!0),w(null);try{let e=s.path;if(ge){let n=await Dt(e,l.trim());if(!n.ok)return w(n.error??t(`could_not_rename_the_entry`)),!1;e=n.path??e}if(P||F){let n=await ft({path:e,readOnly:i?d:void 0,hidden:i?p:void 0,archive:i&&!s.directory?g:void 0,unixMode:i?void 0:y,recursive:!i&&s.directory?se:void 0});if(!n.ok)return w(n.error??t(`could_not_change_the_properties`)),!1;n.info&&(we(n.info),e=n.info.path)}if(xe){if(!await mt({path:e,tags:I?ie:void 0,rating:ve?j:void 0,comment:ye?re:void 0,colors:be?ae:void 0}))return w(t(`could_not_change_the_properties`)),!1;te({tags:[...ie],rating:j,comment:re.length>0?re:null,editable:!0,allTags:(A?.allTags??[]).map(e=>({...e,color:ae[e.name]??e.color})),colors:{...ae}})}if(ge&&!P&&!_e){let t=await dt(e);t&&we(t)}return!0}finally{S(!1)}},Te=()=>lt(),De=async()=>{await L()&&Te()};(0,V.useEffect)(()=>{a===`hashes`&&!ee.current&&he&&(ee.current=!0,k(!0),H(s.path).then(e=>E(e),()=>E({items:[]})).finally(()=>k(!1)))},[a,he,s.path]),(0,V.useEffect)(()=>{a===`details`&&!pe.current&&r&&(pe.current=!0,pt(s.path).then(e=>{e&&(te(e),ne(e.rating),M(e.comment??``),N(e.tags),oe(e.colors))},()=>void 0))},[a,r,s.path]);let Oe=async()=>{let e=await dt(s.path);e&&we(e)},ke=async e=>{if(fe(!1),!me)return;let n=s.path.replace(/[\\/][^\\/]+$/,``),r=v(s.path),i=e===null?null:e.startsWith(`file:`)?e:`icon:${e}`;await Ee(n,r,i)?(c(e=>({...e,iconSource:i})),Se()):w(t(`could_not_change_the_properties`))};return(0,V.useEffect)(()=>{n.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),lt()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[]),(0,co.createPortal)((0,K.jsx)(Ym,{onPointerDown:e=>{e.target===e.currentTarget&&Te()},children:(0,K.jsxs)(Xm,{role:`dialog`,"aria-modal":`true`,"aria-label":t(`properties`),children:[(0,K.jsx)(Zm,{children:r?(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)($m,{disabled:!me,onClick:()=>fe(e=>!e),title:me?t(`change_icon`):void 0,type:`button`,children:(0,K.jsx)(Km,{info:s})}),de&&(0,K.jsx)(Mm,{allowDefault:!0,onClose:()=>fe(!1),onPick:e=>void ke(e),value:s.iconSource?.startsWith(`icon:`)?s.iconSource.slice(5):void 0}),(0,K.jsxs)(eh,{children:[(0,K.jsx)(nh,{"aria-label":t(`name`),disabled:!me,onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Enter`&&De()},spellCheck:!1,value:l}),(0,K.jsx)(rh,{children:Sa(s.name,s.directory,s.linkTarget,t)})]})]}):(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)($m,{children:(0,K.jsx)(Xr,{size:30})}),(0,K.jsxs)(eh,{children:[(0,K.jsx)(th,{children:t(`count_items`,{count:e.items.length})}),(0,K.jsx)(rh,{children:t(`selection`)})]})]})}),(0,K.jsx)(ih,{}),r&&(0,K.jsxs)(ah,{role:`tablist`,children:[(0,K.jsx)(oh,{$active:a===`general`,onClick:()=>o(`general`),role:`tab`,type:`button`,children:t(`general`)}),(0,K.jsx)(oh,{$active:a===`details`,onClick:()=>o(`details`),role:`tab`,type:`button`,children:t(`details`)}),he&&(0,K.jsx)(oh,{$active:a===`hashes`,onClick:()=>o(`hashes`),role:`tab`,type:`button`,children:t(`hashes`)}),!i&&(0,K.jsx)(oh,{$active:a===`permissions`,onClick:()=>o(`permissions`),role:`tab`,type:`button`,children:t(`permissions`)})]}),(0,K.jsxs)(sh,{children:[r?s.error?(0,K.jsx)(eg,{children:s.error}):a===`general`?(0,K.jsx)(Lm,{info:s,readOnly:d,hidden:p,archive:g,windows:i,editable:me,onRefresh:()=>void Oe(),onReadOnly:f,onHidden:m,onArchive:_}):a===`details`?(0,K.jsx)(Rm,{info:s,editable:me&&A!==null,allTags:A?.allTags??[],tags:ie,colors:ae,rating:j,comment:re,onTags:N,onColors:oe,onRating:ne,onComment:M}):a===`hashes`?(0,K.jsx)(zm,{hashes:T,hashing:O}):(0,K.jsx)(Bm,{info:s,mode:y,recursive:se,advanced:le,onAdvanced:ue,onRecursive:ce,onChange:b}):(0,K.jsx)(Xh,{children:e.items.map(e=>(0,K.jsxs)(Zh,{children:[(0,K.jsx)(Qh,{title:e.path,children:e.name}),(0,K.jsx)($h,{children:e.error?e.error:e.directory?t(`folder`):h(e.size)})]},e.path))}),C&&(0,K.jsx)(eg,{children:C})]}),(0,K.jsx)(ih,{}),(0,K.jsxs)(tg,{children:[i&&(0,K.jsx)(rg,{onClick:()=>void Pt(e.items.map(e=>e.path)),type:`button`,children:t(`windows_properties`)}),(0,K.jsx)(ng,{}),(0,K.jsx)(ig,{disabled:x,onClick:()=>void De(),ref:n,type:`button`,children:t(`ok`)}),(0,K.jsx)(ig,{disabled:x,onClick:Te,type:`button`,children:t(`cancel`)}),(0,K.jsx)(ig,{disabled:x||!Ce,onClick:()=>void L(),type:`button`,children:t(`apply`)})]})]})}),document.body)}function Lm({info:e,readOnly:n,hidden:r,archive:i,windows:a,editable:o,onRefresh:s,onReadOnly:c,onHidden:l,onArchive:u}){let d=D(),f=e.path.slice(0,Math.max(0,e.path.length-e.name.length-1)),p=Math.max(0,e.volumeTotal-e.volumeFree),m=e.volumeTotal>0?p/e.volumeTotal:0;return(0,K.jsxs)(lh,{children:[(0,K.jsxs)(uh,{children:[(0,K.jsx)(dh,{children:d(`general`)}),(0,K.jsx)(fh,{onClick:s,title:d(`refresh`),type:`button`,children:(0,K.jsx)(ti,{size:12})})]}),(0,K.jsxs)(ch,{children:[(0,K.jsx)(Wm,{label:d(`type`),value:Sa(e.name,e.directory,e.linkTarget,d)}),(0,K.jsx)(Wm,{label:d(`location`),value:f,wrap:!0}),(0,K.jsx)(Wm,{label:d(`size`),value:e.size>0?d(`bytes_in_parentheses`,{size:h(e.size),bytes:e.size.toLocaleString()}):`—`}),e.directory&&(0,K.jsx)(Wm,{label:d(`items`),value:d(`count_files_and_folders`,{files:e.fileCount,folders:e.folderCount})}),!e.directory&&e.sizeOnDisk>0&&(0,K.jsx)(Wm,{label:d(`size_on_disk`),value:h(e.sizeOnDisk)}),e.fileSystem&&(0,K.jsx)(Wm,{label:d(`filesystem`),value:e.fileSystem}),e.mountPoint&&(0,K.jsx)(Wm,{label:d(`mount_point`),value:e.mountPoint,wrap:!0}),e.mountSource&&(0,K.jsx)(Wm,{label:d(`mount_source`),value:e.mountSource,wrap:!0}),a?(0,K.jsx)(Wm,{label:d(`attributes`),value:(0,K.jsxs)(zh,{children:[(0,K.jsx)(Gm,{checked:n,disabled:!o,label:d(`read_only`),onChange:c}),(0,K.jsx)(Gm,{checked:r,disabled:!o,label:d(`hidden`),onChange:l}),!e.directory&&(0,K.jsx)(Gm,{checked:i,disabled:!o,label:d(`archive`),onChange:u})]})}):(0,K.jsx)(Wm,{label:d(`attributes`),value:e.attributes.map(e=>Jm(d,e)).join(`, `)||`—`}),(0,K.jsx)(Wm,{label:d(`created`),value:(0,K.jsx)(Vm,{value:e.created})}),(0,K.jsx)(Wm,{label:d(`modified`),value:(0,K.jsx)(Vm,{value:e.modified})}),(0,K.jsx)(Wm,{label:d(`accessed`),value:(0,K.jsx)(Vm,{value:e.accessed})})]}),e.volumeTotal>0&&(0,K.jsxs)(mh,{children:[(0,K.jsxs)(hh,{children:[(0,K.jsx)(`span`,{children:d(`free_space`)}),(0,K.jsxs)(`span`,{children:[h(e.volumeFree),` / `,h(e.volumeTotal)]})]}),(0,K.jsx)(gh,{children:(0,K.jsx)(_h,{$tone:t(m),$width:Math.round(m*100)})}),(0,K.jsxs)(vh,{children:[Math.round((1-m)*100),`%`]})]})]})}function Rm({info:e,editable:t,allTags:n,tags:r,colors:i,rating:a,comment:o,onTags:s,onColors:c,onRating:l,onComment:u}){let d=D(),[f,p]=(0,V.useState)(``),[m,h]=(0,V.useState)(`#2dd4bf`),g=e=>i[e]??n.find(t=>t.name===e)?.color??`#64748b`,_=[...new Set([...n.map(e=>e.name),...r])].sort((e,t)=>e.localeCompare(t)),v=e=>s(r.includes(e)?r.filter(t=>t!==e):[...r,e]),y=(e,t)=>c({...i,[e]:t}),b=()=>{let e=f.trim();e.length!==0&&(r.includes(e)||s([...r,e]),c({...i,[e]:m}),p(``))};return(0,K.jsxs)(lh,{children:[(0,K.jsx)(uh,{children:(0,K.jsx)(dh,{children:d(`details`)})}),(0,K.jsxs)(ch,{children:[(0,K.jsx)(Wm,{label:d(`type`),value:Sa(e.name,e.directory,e.linkTarget,d)}),(0,K.jsx)(Wm,{label:d(`path`),value:e.path,wrap:!0}),e.linkTarget&&(0,K.jsx)(Wm,{label:d(`link_target`),value:e.linkTarget,wrap:!0}),e.unixMode&&(0,K.jsx)(Wm,{label:d(`permissions`),value:(0,K.jsx)(Vh,{children:e.unixMode})})]}),(0,K.jsxs)(yh,{children:[(0,K.jsx)(bh,{children:d(`tags`)}),_.length>0&&(0,K.jsx)(Sh,{children:_.map(e=>{let n=g(e),i=r.includes(e);return(0,K.jsxs)(Ch,{children:[(0,K.jsx)(yc,{ariaLabel:d(`color_of_tag`,{tag:e}),disabled:!t,title:d(`change_this_tag_s_color`),value:n,onChange:t=>y(e,t)}),(0,K.jsxs)(wh,{$color:n,$ink:Bc(n),$on:i,disabled:!t,onClick:()=>v(e),type:`button`,children:[i&&(0,K.jsx)(hi,{size:10}),(0,K.jsx)(`span`,{children:e})]})]},e)})}),(0,K.jsxs)(xh,{children:[(0,K.jsx)(yc,{ariaLabel:d(`color_of_the_new_tag`),disabled:!t,title:d(`color_of_the_new_tag`),value:m,onChange:h}),(0,K.jsx)(Th,{disabled:!t,onChange:e=>p(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),b())},placeholder:d(`new_tag`),value:f}),(0,K.jsxs)(Eh,{disabled:!t||f.trim().length===0,onClick:b,type:`button`,children:[(0,K.jsx)(ni,{size:11}),d(`add`)]})]})]}),(0,K.jsxs)(yh,{children:[(0,K.jsx)(bh,{children:d(`rating`)}),(0,K.jsx)(Dh,{children:[1,2,3,4,5].map(e=>(0,K.jsx)(Oh,{$on:e<=a,"aria-label":String(e),disabled:!t,onClick:()=>l(a===e?0:e),type:`button`,children:(0,K.jsx)(Hi,{size:16})},e))})]}),(0,K.jsxs)(yh,{children:[(0,K.jsx)(bh,{children:d(`comment`)}),(0,K.jsx)(kh,{disabled:!t,onChange:e=>u(e.target.value),rows:3,spellCheck:!1,value:o})]})]})}function zm({hashes:e,hashing:t}){let n=D(),[r,i]=(0,V.useState)(``);if(t||!e)return(0,K.jsxs)(Hh,{children:[n(`calculating`),`…`]});if(e.error)return(0,K.jsx)(eg,{children:e.error});let a=(e.items??[]).filter(e=>e.value.length>0),o=r.trim().toLowerCase(),s=o.length>0?a.some(e=>e.value.toLowerCase()===o):null;return(0,K.jsxs)(`div`,{children:[(0,K.jsx)(ch,{children:a.map(e=>(0,K.jsx)(Wm,{label:e.name,value:(0,K.jsxs)(Uh,{children:[(0,K.jsx)(Wh,{children:e.value}),(0,K.jsx)(Gh,{onClick:()=>void navigator.clipboard.writeText(e.value),title:n(`copy`),type:`button`,children:(0,K.jsx)(ta,{size:11})})]}),wrap:!0},e.name))}),(0,K.jsxs)(Kh,{children:[(0,K.jsx)(qh,{children:n(`paste_a_hash_to_compare`)}),(0,K.jsx)(Jh,{onChange:e=>i(e.target.value),placeholder:`…`,spellCheck:!1,value:r}),s!==null&&(0,K.jsx)(Yh,{$ok:s,children:n(s?`hash_matches`:`hash_does_not_match`)})]})]})}function Bm({info:e,mode:t,recursive:n,advanced:r,onAdvanced:i,onRecursive:a,onChange:o}){let s=D(),c=(0,V.useMemo)(()=>Fm.map((e,n)=>(t&e.bit)===0?`-`:`rwx`[n%3]).join(``),[t]),l=4|!!e.directory,u=6|!!e.directory,d=[{value:0,label:s(`no_access`)},{value:l,label:s(`view_only`)},{value:u,label:s(`can_view_and_modify`)}],f=e=>Fm.filter(t=>t.group===e).reduce((e,n)=>(t&n.bit)===0?e:e|n.bit,0),p=(e,n)=>{let r=Fm.filter(t=>t.group===e).reduce((e,t)=>e|t.bit,0);o(t&~r|n&r)};return(0,K.jsxs)(lh,{children:[(0,K.jsx)(uh,{children:(0,K.jsx)(dh,{children:s(`permissions`)})}),(0,K.jsxs)(ch,{children:[(0,K.jsx)(Wm,{label:s(`permissions`),value:(0,K.jsx)(Vh,{children:c})}),e.owner&&(0,K.jsx)(Wm,{label:s(`owner`),value:e.owner}),e.group&&(0,K.jsx)(Wm,{label:s(`group`),value:e.group})]}),(0,K.jsxs)(yh,{children:[(0,K.jsx)(bh,{children:s(`permissions`)}),[`owner`,`group`,`other`].map(e=>(0,K.jsxs)(Ah,{children:[(0,K.jsx)(jh,{children:s(e)}),(0,K.jsx)(Mh,{onChange:t=>p(e,Number(t.target.value)),value:f(e),children:d.map(e=>(0,K.jsx)(`option`,{value:e.value,children:e.label},e.value))})]},e))]}),(0,K.jsxs)(yh,{children:[(0,K.jsxs)(Nh,{onClick:()=>i(!r),type:`button`,children:[(0,K.jsx)(`span`,{children:r?`▾`:`▸`}),s(`advanced_permissions`)]}),r&&(0,K.jsxs)(Ph,{children:[(0,K.jsx)(Ih,{}),(0,K.jsx)(Ih,{children:s(`read`)}),(0,K.jsx)(Ih,{children:s(`write`)}),(0,K.jsx)(Ih,{children:s(`execute`)}),[`owner`,`group`,`other`].map(e=>(0,K.jsxs)(Fh,{children:[(0,K.jsx)(Ih,{children:s(e)}),Fm.filter(t=>t.group===e).map(e=>(0,K.jsx)(Ih,{children:(0,K.jsx)(`input`,{checked:(t&e.bit)!==0,onChange:n=>o(n.target.checked?t|e.bit:t&~e.bit),type:`checkbox`})},e.bit))]},e))]})]}),e.directory&&(0,K.jsx)(yh,{children:(0,K.jsx)(Gm,{checked:n,label:s(`apply_to_all_subfolders`),onChange:a})})]})}function Vm({value:e}){let t=(0,V.useSyncExternalStore)(Da,Oa),n=d(e),r=o(e,t);return(0,K.jsxs)(`span`,{children:[n,r!==n&&(0,K.jsxs)(ph,{children:[` · `,r]})]})}function Hm(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}function Um(e,t){let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>e[n]===t[n])}function Wm({label:e,value:t,wrap:n=!1}){return(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(Lh,{children:e}),(0,K.jsx)(Rh,{$wrap:n,title:typeof t==`string`?t:void 0,children:t})]})}function Gm({checked:e,disabled:t=!1,label:n,onChange:r}){return(0,K.jsxs)(Bh,{$disabled:t,children:[(0,K.jsx)(`input`,{checked:e,disabled:t,onChange:e=>r(e.target.checked),type:`checkbox`}),n]})}function Km({info:e}){let t=e.iconSource,n=t?.startsWith(`file:`)?t.slice(5):null,r=Pe(n),i=L(t?null:e.path,e.directory,!0);return t?.startsWith(`icon:`)?(0,K.jsx)(ba,{name:t.slice(5),size:30}):r?(0,K.jsx)(Qm,{alt:``,src:r}):i?(0,K.jsx)(Qm,{alt:``,src:i}):e.directory?(0,K.jsx)(Xr,{size:30}):(0,K.jsx)(Zr,{size:30})}function qm(e,t){return e.attributes.some(e=>e.toLowerCase()===t.toLowerCase())}function Jm(e,t){switch(t.toLowerCase()){case`readonly`:return e(`read_only`);case`hidden`:return e(`hidden`);case`system`:return e(`system`);case`directory`:return e(`folder`);case`archive`:return e(`archive`);case`compressed`:return e(`compressed`);case`encrypted`:return e(`encrypted`);case`reparsepoint`:return e(`link`);case`temporary`:return e(`temporary`);default:return t}}var Ym=j.div`
    position: fixed;
    inset: 0;
    z-index: 3400;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.64);
    ${Fe}
`,Xm=j.div`
    display: flex;
    flex-direction: column;
    width: min(540px, 100%);
    max-height: min(760px, 88vh);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${z}
`,Zm=j.div`
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    padding: 16px 18px 12px;
`,Qm=j.img`
    width: 34px;
    height: 34px;
    object-fit: contain;
`,$m=j.button`    display: grid;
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
`,eh=j.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    flex: 1;
`,th=j.div`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,nh=j.input`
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
`,rh=j.div`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ih=j.hr`
    height: 0;
    margin: 0;
    border: 0;
    border-top: 1px solid var(--border-color);
`,ah=j.div`
    display: flex;
    gap: 2px;
    padding: 8px 18px 0;
`,oh=j.button`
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
`,sh=j.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
`,ch=j.div`
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr);
    gap: 7px 12px;
    padding: 12px 18px 14px;
`,lh=j.div`
    display: flex;
    flex-direction: column;
`,uh=j.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 18px 0;
`,dh=j.div`
    color: var(--text-muted);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
`,fh=j.button`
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
`,ph=j.span`
    color: var(--text-muted);
`,mh=j.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 0 18px 14px;
`,hh=j.div`
    display: flex;
    justify-content: space-between;
    gap: 10px;
    color: var(--text-muted);
    font-size: 11px;
`,gh=j.div`
    height: 6px;
    overflow: hidden;
    border-radius: 3px;
    background: var(--bg-input);
`,_h=j.div`
    height: 100%;
    width: ${({$width:e})=>e}%;
    background: ${({$tone:e})=>e};
    border-radius: 3px;
`,vh=j.div`
    color: var(--text-muted);
    font-size: 10.5px;
    text-align: right;
`,yh=j.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,bh=j.div`
    color: var(--text-muted);
    font-size: 11px;
`,xh=j.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px;
`,Sh=j.div`
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 2px;
`,Ch=j.div`
    display: inline-flex;
    align-items: center;
    gap: 3px;
`,wh=j.button`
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
`,Th=j.input`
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
`,Eh=j.button`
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
`,Dh=j.div`
    display: flex;
    gap: 2px;
`,Oh=j.button`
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
`,kh=j.textarea`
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
`,Ah=j.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,jh=j.span`
    flex: 0 0 96px;
    color: var(--text-muted);
    font-size: 11.5px;
`,Mh=j.select`
    flex: 1;
    padding: 4px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
`,Nh=j.button`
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
`,Ph=j.div`
    display: grid;
    grid-template-columns: 96px repeat(3, 1fr);
    gap: 5px 10px;
    margin-top: 6px;
`,Fh=j.div`
    display: contents;
`,Ih=j.div`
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
`,Lh=j.div`
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,Rh=j.div`
    overflow: ${({$wrap:e})=>e?`visible`:`hidden`};
    color: var(--text-primary);
    font-size: 11.5px;
    line-height: 1.5;
    text-overflow: ellipsis;
    ${({$wrap:e})=>e?`overflow-wrap: anywhere;`:`white-space: nowrap;`}
`,zh=j.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    align-items: center;
`,Bh=j.label`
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
`,Vh=j.span`
    font-family: var(--font-mono);
`,Hh=j.p`
    margin: 0;
    padding: 14px 18px;
    color: var(--text-muted);
    font-size: 11.5px;
`,Uh=j.span`
    display: flex;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
`,Wh=j.span`
    min-width: 0;
    overflow-wrap: anywhere;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.45;
`,Gh=j.button`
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
`,Kh=j.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,qh=j.span`
    color: var(--text-muted);
    font-size: 11px;
`,Jh=j.input`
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
`,Yh=j.span`
    color: ${({$ok:e})=>e?`#4ade80`:`#fca5a5`};
    font-size: 11px;
    font-weight: 600;
`,Xh=j.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-height: 320px;
    overflow-y: auto;
    padding: 10px 18px 12px;
`,Zh=j.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 2px 0;
`,Qh=j.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,$h=j.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 10.5px;
`,eg=j.p`
    margin: 0;
    padding: 0 18px 12px;
    color: #fca5a5;
    font-size: 11.5px;
`,tg=j.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
`,ng=j.div`
    flex: 1;
`,rg=j.button`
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
`,ig=j.button`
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
`,ag=`yafm.conflicts.last`;function og(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function sg({conflicts:e,move:t,defaultAction:n,remember:r,onResolve:i,title:a,subtitle:o}){let s=D(),c=(r?og(Ba(ag)):null)??og(n),[l,u]=(0,V.useState)(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&c===`overwrite`?`skip`:c,name:e.suggestedName}]))),f=(0,V.useRef)(null),p=(e,t)=>u(n=>({...n,[e]:{...n[e],...t}})),m=t=>u(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),g=e.every(e=>{let t=l[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return(0,V.useEffect)(()=>{f.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),i(null)):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[i]),(0,co.createPortal)((0,K.jsx)(lg,{onPointerDown:e=>{e.target===e.currentTarget&&i(null)},children:(0,K.jsxs)(ug,{"aria-label":s(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[(0,K.jsxs)(dg,{children:[(0,K.jsx)(fg,{children:a??s(`copy_conflicts`)}),(0,K.jsx)(pg,{children:o??(0,K.jsxs)(K.Fragment,{children:[s(t?`move_1_item`:`copy_1_item`),` · `,s(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&(0,K.jsxs)(yg,{children:[(0,K.jsx)(bg,{children:s(`apply_to_all`)}),(0,K.jsx)(kg,{$on:!1,onClick:()=>m(`overwrite`),type:`button`,children:s(`overwrite`)}),(0,K.jsx)(kg,{$on:!1,onClick:()=>m(`rename`),type:`button`,children:s(`rename`)}),(0,K.jsx)(kg,{$on:!1,onClick:()=>m(`skip`),type:`button`,children:s(`skip`)})]}),(0,K.jsx)(mg,{children:e.map(e=>{let t=l[e.source],n=e.targetModified>0&&e.sourceModified===e.targetModified,r=e.targetCreated>0&&e.sourceCreated===e.targetCreated,i=e.sourceModified>0&&e.targetModified>0&&e.sourceModified<e.targetModified,a=e.sourceModified>0&&e.targetModified>0&&e.sourceModified>e.targetModified,o=e.sourceCreated>0&&e.sourceCreated>e.targetCreated,c=e.sourceCreated>0&&e.targetCreated>0&&e.sourceCreated<e.targetCreated;return(0,K.jsxs)(hg,{children:[(0,K.jsxs)(gg,{children:[(0,K.jsxs)(_g,{title:e.source,children:[(0,K.jsx)(cg,{directory:e.directory,path:e.source}),(0,K.jsx)(xg,{children:e.name})]}),(0,K.jsx)(vg,{children:`→`}),(0,K.jsxs)(_g,{title:e.destination,children:[(0,K.jsx)(cg,{directory:e.directory,path:e.destination}),(0,K.jsx)(xg,{children:e.name})]}),e.samePath?(0,K.jsx)(Cg,{children:s(`this_is_the_same_path`)}):e.sourceModified===0?(0,K.jsx)(Sg,{$older:!1,$newer:!1}):(0,K.jsx)(Sg,{$older:i,$newer:a,children:s(i?`source_is_older`:a?`source_is_newer`:`same_time`)})]}),(0,K.jsxs)(wg,{children:[(0,K.jsx)(`span`,{}),(0,K.jsx)(Tg,{children:s(`source`)}),(0,K.jsx)(Tg,{children:s(`destination`)}),(0,K.jsxs)(Eg,{children:[s(`modified`),n&&(0,K.jsxs)(K.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,K.jsx)(Dg,{$new:a,children:d(e.sourceModified)}),(0,K.jsx)(Dg,{$new:i,children:e.targetModified>0?d(e.targetModified):`—`}),(0,K.jsxs)(Eg,{children:[s(`created`),r&&(0,K.jsxs)(K.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,K.jsx)(Dg,{$new:o,children:d(e.sourceCreated)}),(0,K.jsx)(Dg,{$new:c,children:e.targetCreated>0?d(e.targetCreated):`—`}),!e.directory&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(Eg,{children:s(`size`)}),(0,K.jsx)(Dg,{$new:e.sourceSize>e.targetSize,children:h(e.sourceSize)}),(0,K.jsx)(Dg,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?h(e.targetSize):`—`})]})]}),(0,K.jsxs)(Og,{children:[(0,K.jsx)(kg,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>p(e.source,{action:`overwrite`}),type:`button`,children:s(`overwrite`)}),(0,K.jsx)(kg,{$on:t.action===`rename`,onClick:()=>p(e.source,{action:`rename`}),type:`button`,children:s(`rename`)}),(0,K.jsx)(kg,{$on:t.action===`skip`,onClick:()=>p(e.source,{action:`skip`}),type:`button`,children:s(`skip`)})]}),t.action===`rename`&&(0,K.jsxs)(Ag,{children:[(0,K.jsx)(`input`,{onChange:t=>p(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),(0,K.jsx)(jg,{onClick:()=>p(e.source,{name:e.suggestedName}),type:`button`,children:s(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&(0,K.jsx)(Cg,{children:s(`replace_the_whole_folder`)})]},e.source)})}),(0,K.jsxs)(Mg,{children:[(0,K.jsx)(Ng,{}),(0,K.jsx)(Pg,{onClick:()=>i(null),type:`button`,children:s(`cancel`)}),(0,K.jsx)(Pg,{$primary:!0,disabled:!g,onClick:()=>{if(!g)return;let t=new Set,n=e.map(e=>{let n=l[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(r&&t.size===1){let[e]=[...t];Va(ag,e)}i(n)},ref:f,type:`button`,children:s(`ok`)})]})]})}),document.body)}function cg({path:e,directory:t}){let n=L(e??null,t);return n?(0,K.jsx)(`img`,{alt:``,height:22,src:n,width:22}):t?(0,K.jsx)(Xr,{size:22}):(0,K.jsx)(Zr,{size:22})}var lg=j.div`
    position: fixed;
    inset: 0;
    z-index: 3450;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.64);
    ${Fe}
`,ug=j.div`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${z}
`,dg=j.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 15px 18px 10px;
`,fg=j.div`
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
`,pg=j.div`
    color: var(--text-muted);
    font-size: 10.5px;
`,mg=j.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 0 18px 12px;
`,hg=j.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,gg=j.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,_g=j.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
`,vg=j.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 12px;
`,yg=j.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 18px 10px;
`,bg=j.span`
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 9.5px;
`,xg=j.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Sg=j.span`
    flex: 0 0 auto;
    margin-left: auto;
    color: ${({$older:e,$newer:t})=>e?`#fbbf24`:t?`#4ade80`:`var(--text-muted)`};
    font-size: 9.5px;
    font-weight: ${({$newer:e})=>e?600:400};
`,Cg=j.span`
    flex: 1;
    color: #fbbf24;
    font-size: 9.5px;
    text-align: right;
`,wg=j.div`
    display: grid;
    grid-template-columns: 62px minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 8px;
    padding-left: 22px;
`,Tg=j.span`
    color: var(--text-muted);
    font-size: 9px;
    text-transform: uppercase;
`,Eg=j.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,Dg=j.span`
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
`,Og=j.div`
    display: flex;
    gap: 4px;
    padding-left: 22px;
`,kg=j.button`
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
`,Ag=j.div`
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
`,jg=j.button`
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
`,Mg=j.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,Ng=j.div`
    flex: 1;
`,Pg=j.button`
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
`;function Fg(){let e=D(),[t,n]=(0,V.useState)(null);(0,V.useEffect)(()=>O.on(e=>{let t=e;t.type===`fs.elevation.ask`&&t.data&&n(t.data)}),[]);let r=e=>{let r=t;n(null),r&&O.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return(0,K.jsx)(He,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function Ig(){let e=D(),[t,n]=(0,V.useState)(null),[r,i]=(0,V.useState)(``),a=(0,V.useRef)(null),o=(0,V.useRef)(null);(0,V.useEffect)(()=>(Ya((e,t)=>new Promise(r=>{a.current=r,i(``),n({archive:e,wrong:t})})),()=>Ya(null)),[]),(0,V.useEffect)(()=>{t&&window.setTimeout(()=>o.current?.focus(),0)},[t]);let s=e=>{let t=a.current;a.current=null,n(null),t?.(e)};if(!t)return null;let c=()=>{r.length>0&&s(r)};return(0,co.createPortal)((0,K.jsx)(Lg,{onPointerDown:e=>{e.target===e.currentTarget&&s(null)},children:(0,K.jsxs)(Rg,{role:`dialog`,"aria-modal":`true`,children:[(0,K.jsx)(zg,{children:e(`archive_password`)}),(0,K.jsx)(Bg,{children:t.wrong?e(`that_password_did_not_open_the_archive_try_again`):e(`this_archive_is_encrypted_enter_its_password`)}),(0,K.jsx)(Vg,{title:t.archive,children:t.archive}),(0,K.jsx)(Hg,{onChange:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),c()):e.key===`Escape`&&(e.preventDefault(),s(null))},ref:o,spellCheck:!1,type:`password`,value:r}),(0,K.jsxs)(Ug,{children:[(0,K.jsx)(Wg,{onClick:()=>s(null),type:`button`,children:e(`cancel`)}),(0,K.jsx)(Gg,{disabled:r.length===0,onClick:c,type:`button`,children:e(`ok`)})]})]})}),document.body)}var Lg=j.div`
    position: fixed;
    inset: 0;
    z-index: 3000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
    ${Fe}
`,Rg=j.div`
    width: min(430px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${z}
`,zg=j.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,Bg=j.p`
    margin: 0 0 8px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Vg=j.div`
    margin-bottom: 10px;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Hg=j.input`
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
`,Ug=j.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 16px;
`,Wg=j.button`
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
`,Gg=j(Wg)`
    border-color: rgba(var(--accent-rgb), 0.45);
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--text-primary);
`;function Kg({query:e,mode:t,matchCase:n,regex:r,total:i,current:a,focusToken:o,compact:s=!1,placeholder:c,onQuery:l,onPrevious:u,onNext:d,onMatchCase:f,onRegex:p,onMode:m,onClose:h,onSelectMatches:g}){let _=D(),v=(0,V.useRef)(null),y=c??_(`search_this_folder`);(0,V.useEffect)(()=>{let e=v.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[o]);let b=e=>{e(),v.current?.focus()};return(0,K.jsxs)(qg,{children:[(0,K.jsx)($r,{}),(0,K.jsx)(Jg,{"aria-label":y,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?u():d()),e.key===`Escape`&&(e.preventDefault(),h())},placeholder:y,ref:v,spellCheck:!1,value:e}),!s&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(Yg,{children:i===0?`0/0`:`${a+1}/${i}`}),g&&(0,K.jsx)(Xg,{disabled:i===0,onClick:g,title:_(`select_all_matches`),type:`button`,children:(0,K.jsx)(hi,{size:12})}),(0,K.jsx)(Xg,{$chevron:!0,onClick:()=>b(u),title:_(`previous_match_shift_enter`),type:`button`,children:(0,K.jsx)(ai,{size:12})}),(0,K.jsx)(Xg,{$chevron:!0,$down:!0,onClick:()=>b(d),title:_(`next_match_enter`),type:`button`,children:(0,K.jsx)(ai,{size:12})})]}),(0,K.jsx)(Zg,{$on:n,onClick:()=>b(f),title:_(`match_case`),type:`button`,children:`Aa`}),(0,K.jsx)(Zg,{$on:r,onClick:()=>b(p),title:_(`regular_expression`),type:`button`,children:`.*`}),!s&&(0,K.jsx)(Qg,{$on:t===`hide`,onClick:()=>b(m),title:_(t===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:t===`hide`?(0,K.jsx)(vi,{size:12}):(0,K.jsx)(_i,{size:12})}),(0,K.jsx)(Xg,{onClick:h,title:_(`close_search_esc`),type:`button`,children:(0,K.jsx)(gi,{size:12})})]})}var qg=j.div`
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
    ${Ve}
`,Jg=j.input`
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
`,Yg=j.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,Xg=j.button`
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
`,Zg=j.button`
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
`,Qg=j(Zg)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function $g({path:e,label:t,icon:n,focusToken:r,onNavigate:i,onContextMenu:a}){let o=D(),s=kn(),[c,l]=(0,V.useState)(!1),[u,d]=(0,V.useState)(``),[f,p]=(0,V.useState)([]),[m,h]=(0,V.useState)(0),[g,_]=(0,V.useState)(null),[v,y]=(0,V.useState)(null),[b,x]=(0,V.useState)(null),S=(0,V.useRef)(null),C=(0,V.useRef)(null),w=(0,V.useRef)(0);(0,V.useEffect)(()=>{if(!Il(e)){x(null);return}let t=Ll(e);if(!t){x(null);return}let n=!0;return Al().then(e=>{if(!n)return;let r=e.find(e=>e.id===t.deviceId),i=r?.shares.find(e=>e.id===t.shareId);x({device:r?.name??t.deviceId,share:i?.name??t.shareId})},()=>n&&x(null)),()=>{n=!1}},[e]),(0,V.useEffect)(()=>{c||d(e.replace(/\\/g,`/`))},[e,c]),(0,V.useEffect)(()=>{r&&r!==w.current&&(w.current=r,d(e.replace(/\\/g,`/`)),l(!0))},[r,e]),(0,V.useEffect)(()=>{c&&S.current?.select()},[c]),(0,V.useEffect)(()=>{if(!c)return;let e=()=>l(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[c]);let T=()=>{d(e.replace(/\\/g,`/`)),l(!0)},E=t=>{let n=u.trim(),r=!!(t?.ctrlKey||t?.metaKey);l(!1),n.length>0&&(n!==e||r)&&i(n,r)};(0,V.useEffect)(()=>{if(!c){p([]);return}let e=r_(u);if(!e){p([]);return}let t=!1,n=window.setTimeout(()=>{qe(e.parent,!1).then(n=>{if(t)return;let r=e.prefix.toLowerCase(),i=n.entries.filter(e=>e.isDirectory&&e.name.toLowerCase().startsWith(r)).sort((e,t)=>e.name.localeCompare(t.name)).slice(0,40).map(e=>({name:e.name,path:e.fullPath}));p(i),h(0)},()=>{t||p([])})},120);return()=>{t=!0,window.clearTimeout(n)}},[u,c]);let O=(e,t=!1)=>{l(!1),i(e.path,t)};if((0,V.useLayoutEffect)(()=>{if(!c){_(null);return}let e=()=>{let e=C.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);_({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[c]),c)return(0,K.jsxs)(l_,{onPointerDown:e=>e.stopPropagation(),ref:C,children:[(0,K.jsxs)(p_,{children:[(0,K.jsx)(`input`,{onChange:e=>d(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&f.length>0)e.preventDefault(),h(e=>(e+1)%f.length);else if(e.key===`ArrowUp`&&f.length>0)e.preventDefault(),h(e=>(e-1+f.length)%f.length);else if(e.key===`Tab`&&f.length>0){e.preventDefault();let t=f[Math.min(m,f.length-1)];d(`${t.path.replace(/\\/g,`/`)}/`)}else e.key===`Enter`?f.length>0?O(f[Math.min(m,f.length-1)],e.ctrlKey||e.metaKey):E(e):e.key===`Escape`&&(f.length>0?p([]):l(!1))},ref:S,spellCheck:!1,value:u}),(0,K.jsx)(m_,{onClick:()=>l(!1),title:o(`cancel`),type:`button`,children:(0,K.jsx)(gi,{size:12})}),(0,K.jsx)(m_,{$apply:!0,onClick:E,onPointerDown:e=>e.stopPropagation(),title:o(`open_this_path`),type:`button`,children:(0,K.jsx)(hi,{size:14})})]}),f.length>0&&g&&(0,co.createPortal)((0,K.jsx)(u_,{onPointerDown:e=>e.stopPropagation(),style:{left:g.left,top:g.top,width:g.width},children:f.map((e,t)=>(0,K.jsxs)(d_,{$active:t===m,onClick:t=>O(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>h(t),type:`button`,children:[(0,K.jsx)(Zc,{isDirectory:!0,name:e.name,path:e.path,size:14}),(0,K.jsx)(f_,{children:e.name})]},e.path))}),document.body)]});let k=t?[{label:t,path:e,icon:n}]:e_(e,b)??n_(e,s.places);return(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(i_,{onClick:T,title:o(`click_to_type_a_path`),children:k.map((t,n)=>(0,K.jsxs)(a_,{$last:n===k.length-1,children:[n>0&&(0,K.jsx)(s_,{children:(0,K.jsx)(ai,{size:9})}),(0,K.jsxs)(c_,{onClick:n=>{n.stopPropagation();let r=n.ctrlKey||n.metaKey;(r||t.path!==e)&&i(t.path,r)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),a?a(t.path,e.clientX,e.clientY):y({x:e.clientX,y:e.clientY,path:t.path})},type:`button`,children:[t.place?(0,K.jsx)(o_,{children:(0,K.jsx)(Qs,{place:t.place,size:13})}):t.icon&&(0,K.jsx)(o_,{children:t.icon}),t.label]})]},t.path))}),v&&(0,K.jsx)(uo,{items:[{label:o(`open`),icon:(0,K.jsx)(ii,{size:14}),onSelect:()=>i(v.path)},{label:o(`open_in_new_tab`),icon:(0,K.jsx)(ni,{size:14}),onSelect:()=>i(v.path,!0)},{label:o(`copy_as_path`),icon:(0,K.jsx)(ta,{size:14}),separatorBefore:!0,onSelect:()=>void navigator.clipboard.writeText(v.path)},...mp(v.path)?[{label:o(`open_with`),icon:(0,K.jsx)(Di,{size:14}),onSelect:()=>void It(v.path)},{label:o(`properties`),icon:(0,K.jsx)(oi,{size:14}),onSelect:()=>void Nt([v.path])}]:[]],onClose:()=>y(null),x:v.x,y:v.y})]})}function e_(e,t){let n=Ll(e);if(!n)return null;let r=Rl(n.deviceId,n.shareId),i=[{label:t?.device??n.deviceId,path:r,icon:(0,K.jsx)(Yi,{size:13})},{label:t?.share??n.shareId,path:r}],a=r;for(let e of n.path.split(`/`).filter(Boolean))a=`${a}/${encodeURIComponent(e)}`,i.push({label:e,path:a});return i}function t_(e){let t=e.includes(`\\`)?`\\`:`/`,n=e.split(/[\\/]/).filter(e=>e.length>0),r=[],i=t===`\\`?``:`/`;return n.forEach((e,n)=>{i=t===`\\`?n===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`:i===`/`?`/${e}`:`${i}/${e}`,r.push({label:e,path:i})}),r}function n_(e,t){let r=t_(e),i=-1,a=null;for(let e of Object.values(t)){if(e.name.trim().length===0)continue;let t=r.findIndex(t=>n(t.path,e.path));t>i&&(i=t,a=e)}return a&&i>=0&&r.splice(0,i+1,{label:a.name,path:r[i].path,place:a}),r}function r_(e){if(mp(e)||Il(e))return null;let t=Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var i_=j.div`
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
`,a_=j.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,o_=j.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,s_=j.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,c_=j.button`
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
`,l_=j.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,u_=j.div`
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
`,d_=j.button`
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
`,f_=j.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,p_=j.div`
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
`,m_=j.button`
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
`;function h_({places:e,drives:r,recent:i,recentLimit:a,currentPath:o,activeKind:s,homePath:c=``,version:l=0,historyVersion:d=0,hiddenViews:f=[],hiddenPanels:p=[],asideRef:m,onNavigate:g,onOpenView:_}){let[y,b]=(0,V.useState)([]),x=D(),[S,C]=(0,V.useState)(null),w=kn();(0,V.useEffect)(()=>{I().then(e=>{C(e),b(Ys(e).filter(e=>e.pinned))},()=>{C(null),b([])})},[l]),(0,V.useEffect)(()=>{if(!O.available)return;let e=y.filter(e=>e.kind===`home`||e.kind===`folder`).map(e=>e.path||c).filter(e=>e.length>0);return O.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>O.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[y,c]);let T=t=>t.id===`quick`?e:(t.places??[]).map(t=>{let r=e.find(e=>n(e.path,t));return{name:S?.placeNames?.[t]??r?.name??(v(t)||t),path:t,kind:`folder`,icon:r?.icon??S?.placeIcons?.[t]??null}}),E=s===`files`;return(0,K.jsxs)(C_,{ref:m,onKeyDown:e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},children:[(0,K.jsxs)(w_,{children:[!f.includes(`home`)&&(0,K.jsxs)(k_,{$active:s===`home`,"data-sidebar-active":s===`home`?`true`:void 0,onClick:e=>_(`home`,on(e)),title:x(`overview`),type:`button`,children:[(0,K.jsx)(Pi,{}),(0,K.jsx)(j_,{children:x(`overview`)})]}),!f.includes(`recycle`)&&(0,K.jsxs)(k_,{$active:s===`recycle`,"data-sidebar-active":s===`recycle`?`true`:void 0,onClick:e=>_(`recycle`,on(e)),title:x(`recycle_bin`),type:`button`,children:[(0,K.jsx)(mi,{}),(0,K.jsx)(j_,{children:x(`recycle_bin`)})]}),!f.includes(`gallery`)&&(0,K.jsxs)(k_,{$active:s===`gallery`,"data-sidebar-active":s===`gallery`?`true`:void 0,onClick:e=>_(`gallery`,on(e)),title:x(`gallery`),type:`button`,children:[(0,K.jsx)(Si,{}),(0,K.jsx)(j_,{children:x(`gallery`)})]}),!f.includes(`history`)&&(0,K.jsxs)(k_,{$active:s===`history`,"data-sidebar-active":s===`history`?`true`:void 0,onClick:e=>_(`history`,on(e)),title:x(`history`),type:`button`,children:[(0,K.jsx)(di,{}),(0,K.jsx)(j_,{children:x(`history`)})]})]}),y.filter(e=>!p.includes(e.kind)).map(e=>(0,K.jsxs)(E_,{children:[(0,K.jsxs)(k_,{as:`div`,$active:!1,children:[(0,K.jsx)(A_,{children:(0,K.jsx)(Zs,{panel:e,size:16})}),(0,K.jsx)(j_,{children:x(e.title)})]}),(0,K.jsx)(D_,{children:(0,K.jsxs)(O_,{children:[e.kind===`quick`&&T(e).map(e=>(0,K.jsxs)(k_,{$active:E&&n(o,e.path),"data-sidebar-active":E&&n(o,e.path)?`true`:void 0,onClick:t=>g(e.path,on(t)),title:e.path,type:`button`,children:[(0,K.jsx)(Qs,{place:e}),(0,K.jsx)(j_,{children:e.name})]},e.path)),e.kind===`recent`&&i.slice(0,a).map(e=>{let t=An(w,e.path);return(0,K.jsxs)(k_,{$active:E&&n(o,e.path),onClick:t=>e.isDirectory?g(e.path,on(t)):void Ne(e.path),title:e.path,type:`button`,children:[t&&w.useIcons?(0,K.jsx)(Qs,{place:t}):(0,K.jsx)(Zc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,K.jsx)(j_,{children:t?.name||e.name})]},e.path)}),e.kind===`frequent`&&(0,K.jsx)(v_,{historyVersion:d,onNavigate:g}),e.kind===`drives`&&r.map(e=>{let r=e.totalSize>0?1-e.freeSpace/e.totalSize:0;return(0,K.jsxs)(k_,{$active:E&&n(o,e.name),onClick:t=>g(e.name,on(t)),title:e.name,type:`button`,children:[(0,K.jsx)(Qr,{}),(0,K.jsxs)(j_,{children:[u(e),(0,K.jsxs)(M_,{children:[h(e.freeSpace),` free`]}),(0,K.jsx)(N_,{children:(0,K.jsx)(P_,{$used:r,$tone:t(r)})})]})]},e.name)}),e.kind===`favorites`&&(0,K.jsx)(b_,{favorites:S?.favorites??[],onNavigate:g}),e.kind===`share`&&(0,K.jsx)(y_,{onNavigate:g}),(e.kind===`home`||e.kind===`folder`)&&(0,K.jsx)(x_,{onNavigate:g,path:e.path||c})]})})]},e.id)),!f.includes(`settings`)&&(0,K.jsx)(T_,{children:(0,K.jsxs)(k_,{$active:s===`settings`,"data-sidebar-active":s===`settings`?`true`:void 0,onClick:e=>_(`settings`,on(e)),title:x(`settings`),type:`button`,children:[(0,K.jsx)(oi,{}),(0,K.jsx)(j_,{children:x(`settings`)})]})})]})}var g_=10,__=40;function v_({historyVersion:e=0,onNavigate:t}){let n=D(),[r,i]=(0,V.useState)(null),a=kn();return(0,V.useEffect)(()=>{Ke().then(i,()=>i([]))},[e]),(r??[]).slice(0,15).map(e=>{let r=An(a,e.path);return(0,K.jsxs)(k_,{$active:!1,onClick:n=>t(e.path,on(n)),title:b(n,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),type:`button`,children:[r&&a.useIcons?(0,K.jsx)(Qs,{place:r}):(0,K.jsx)(Zc,{isDirectory:!0,name:e.name,path:e.path,size:18}),(0,K.jsx)(j_,{children:r?.name||e.name})]},e.path)})}function y_({onNavigate:e}){let t=D(),[n,r]=(0,V.useState)(null);(0,V.useEffect)(()=>{Al().then(r,()=>r([]))},[]),(0,V.useEffect)(()=>O.on(e=>{e.type===`share.peers`&&Al().then(r,()=>void 0)}),[]);let i=(n??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return i.length===0?(0,K.jsx)(k_,{as:`div`,$active:!1,children:(0,K.jsx)(j_,{children:t(`nothing_is_shared_yet`)})}):(0,K.jsx)(K.Fragment,{children:i.map(({peer:t,share:n})=>(0,K.jsxs)(k_,{$active:!1,onClick:r=>e(Rl(t.id,n.id),on(r)),title:`${t.name} · ${n.name}`,type:`button`,children:[(0,K.jsx)(Yi,{size:16}),(0,K.jsxs)(j_,{children:[n.name,(0,K.jsx)(M_,{children:t.name})]})]},`${t.id}:${n.id}`))})}function b_({favorites:e,onNavigate:t}){let n=D(),r=kn();return e.length===0?(0,K.jsx)(k_,{as:`div`,$active:!1,children:(0,K.jsx)(j_,{children:n(`no_favorites_yet`)})}):(0,K.jsx)(K.Fragment,{children:e.map(e=>{let n=An(r,e.path);return(0,K.jsxs)(k_,{$active:!1,onClick:n=>e.isDirectory?t(e.path,on(n)):void Ne(e.path),title:e.path,type:`button`,children:[n&&r.useIcons?(0,K.jsx)(Qs,{place:n}):(0,K.jsx)(Zc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,K.jsx)(j_,{children:n?.name||e.name})]},e.path)})})}function x_({path:e,onNavigate:t}){let[r,i]=(0,V.useState)(null);(0,V.useEffect)(()=>{e&&(i(null),qe(e,!1).then(i,()=>i(null)))},[e]),(0,V.useEffect)(()=>{if(e&&O.available)return O.on(t=>{let r=t;r.type===`fs.changed`&&typeof r.data?.path==`string`&&n(r.data.path,e)&&qe(e,!1).then(i,()=>void 0)})},[e]);let a=r?.entries??[],o=a.filter(e=>e.isDirectory).slice(0,g_),s=a.filter(e=>!e.isDirectory).slice(0,__);return(0,K.jsxs)(K.Fragment,{children:[o.map(e=>(0,K.jsx)(S_,{entry:e,onNavigate:t},e.fullPath)),s.map(e=>(0,K.jsx)(S_,{entry:e,onNavigate:t},e.fullPath))]})}function S_({entry:e,onNavigate:t}){let n=kn(),r=An(n,e.fullPath);return(0,K.jsxs)(k_,{$active:!1,onClick:n=>e.isDirectory?t(e.fullPath,on(n)):void Ne(e.fullPath),title:e.fullPath,type:`button`,children:[r&&n.useIcons?(0,K.jsx)(Qs,{place:r}):(0,K.jsx)(Zc,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:18}),(0,K.jsx)(j_,{children:r?.name||e.name})]})}var C_=j.aside`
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

    &:not(:hover):not(:focus-within) ${()=>M_},
    &:not(:hover):not(:focus-within) ${()=>N_} {
        display: none;
    }

    &:hover span,
    &:focus-within span {
        opacity: 1;
    }
`,w_=j.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,T_=j(w_)`
    margin-top: auto;
`,E_=j.div`
    display: flex;
    flex-direction: column;
`,D_=j.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${C_}:hover ${E_}:hover > &,
    ${C_}:focus-within ${E_}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,O_=j.div`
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
`,k_=j.button`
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
`,A_=j.span`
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
`,j_=j.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,M_=j.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,N_=j.span`
    display: block;
    width: 100%;
    height: 3px;
    margin-top: 1px;
    border-radius: 2px;
    background: rgba(148, 163, 184, 0.18);
    overflow: hidden;
`,P_=j.span`
    display: block;
    width: ${({$used:e})=>Math.min(Math.max(e,0),1)*100}%;
    height: 100%;
    border-radius: 2px;
    background: ${({$tone:e})=>e};
`;function F_({tabs:e,onRestore:t,open:n,onOpenChange:r,shortcut:i=``}){let a=D(),o=bp(),s=(0,V.useRef)(null),c=r;return(0,V.useEffect)(()=>{if(!n)return;let e=e=>{s.current?.contains(e.target)||c(!1)},t=()=>c(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[n]),(0,K.jsxs)(I_,{ref:s,children:[(0,K.jsx)(L_,{$active:n,"data-shortcut":i||void 0,onClick:()=>c(!n),title:a(`recently_closed_tabs`),type:`button`,children:(0,K.jsx)(fi,{size:15})}),n&&(0,K.jsxs)(R_,{children:[(0,K.jsxs)(z_,{children:[(0,K.jsxs)(B_,{children:[(0,K.jsx)(fi,{size:12}),a(`recently_closed_tabs`)]}),(0,K.jsx)(V_,{onClick:()=>c(!1),title:a(`close`),type:`button`,children:(0,K.jsx)(gi,{size:10})})]}),e.length===0?(0,K.jsx)(q_,{children:a(`no_recently_closed_tabs`)}):(0,K.jsx)(H_,{children:[...e].reverse().map((n,r)=>{let i=e.length-1-r,a=gp(n);return(0,K.jsxs)(U_,{onClick:()=>{c(!1),t(i)},title:n,type:`button`,children:[(0,K.jsx)(vp,{location:n}),(0,K.jsxs)(W_,{children:[(0,K.jsx)(G_,{children:o(n)}),(0,K.jsx)(K_,{children:a?o(n):n})]})]},`${i}-${n}`)})})]})]})}var I_=j.div`
    position: relative;
    display: flex;
`,L_=j.button`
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
`,R_=j.div`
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
    ${xe}
`,z_=j.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,B_=j.span`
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
`,V_=j.button`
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
`,H_=j.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
`,U_=j.button`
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
`,W_=j.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,G_=j.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,K_=j.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,q_=j.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`;function J_({tabs:e,groups:t,savedGroups:n,onSelect:r,onRestoreGroup:i,onOpenHistory:a,open:o,onOpenChange:s}){let c=D(),l=(0,V.useRef)(null),u=s;return(0,V.useEffect)(()=>{if(!o)return;let e=e=>{l.current?.contains(e.target)||u(!1)},t=()=>u(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[o]),(0,K.jsxs)(X_,{ref:l,children:[(0,K.jsx)(Z_,{$active:o,onClick:()=>u(!o),title:c(`all_tabs`),type:`button`,children:(0,K.jsx)(ci,{size:15})}),o&&(0,K.jsxs)(Q_,{children:[(0,K.jsxs)($_,{children:[(0,K.jsxs)(ev,{children:[(0,K.jsx)(ci,{size:12}),c(`all_tabs`)]}),(0,K.jsx)(tv,{onClick:()=>u(!1),title:c(`close`),type:`button`,children:(0,K.jsx)(gi,{size:10})})]}),(0,K.jsxs)(nv,{children:[(0,K.jsx)(rv,{children:c(`open_tabs`)}),e.map(e=>{let n=e.groupId?t.find(t=>t.id===e.groupId):void 0;return(0,K.jsxs)(iv,{onClick:()=>{u(!1),r(e.id)},title:e.path||e.title,type:`button`,children:[(0,K.jsx)(av,{children:(0,K.jsx)(Y_,{tab:e})}),(0,K.jsxs)(ov,{children:[(0,K.jsxs)(sv,{children:[e.pinned&&(0,K.jsx)(cv,{children:(0,K.jsx)(si,{size:9})}),e.title]}),(0,K.jsxs)(uv,{children:[n&&(0,K.jsxs)(dv,{children:[(0,K.jsx)(fv,{$color:n.color}),n.name]}),(0,K.jsx)(lv,{children:e.path})]})]})]},e.id)}),(0,K.jsx)(rv,{children:c(`saved_groups`)}),n.length===0?(0,K.jsx)(mv,{children:c(`no_closed_groups`)}):n.map((e,t)=>(0,K.jsxs)(iv,{onClick:()=>{u(!1),i(t)},title:`${e.name} (${e.count})`,type:`button`,children:[(0,K.jsx)(av,{children:(0,K.jsx)(pv,{$color:e.color})}),(0,K.jsxs)(ov,{children:[(0,K.jsx)(sv,{children:e.name}),(0,K.jsx)(lv,{children:b(c,e.count,`k_1_item`,`count_items`)})]})]},`${e.name}-${t}`))]}),(0,K.jsxs)(hv,{onClick:e=>{u(!1),a(e.ctrlKey||e.metaKey)},title:`${c(`history`)} (Ctrl+click)`,type:`button`,children:[(0,K.jsx)(di,{size:14}),c(`history`)]})]})]})}function Y_({tab:e}){switch(e.kind){case`home`:return(0,K.jsx)(Yr,{size:13});case`settings`:return(0,K.jsx)(oi,{size:13});case`recycle`:return(0,K.jsx)(mi,{size:13});case`gallery`:return(0,K.jsx)(Si,{size:13});case`history`:return(0,K.jsx)(di,{size:13});default:return e.archive?(0,K.jsx)(Ti,{size:13}):(0,K.jsx)(Xr,{size:13})}}var X_=j.div`
    position: relative;
    display: flex;
`,Z_=j.button`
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
`,Q_=j.div`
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
    ${xe}
`,$_=j.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,ev=j.span`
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
`,tv=j.button`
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
`,nv=j.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
`,rv=j.span`
    padding: 9px 12px 5px;
    font-size: 9px;
    font-weight: 600;
    color: var(--text-muted);
    letter-spacing: 0.08em;
    text-transform: uppercase;
`,iv=j.button`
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
`,av=j.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-muted);
`,ov=j.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,sv=j.span`
    display: flex;
    align-items: center;
    gap: 5px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,cv=j.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--accent-primary);
`,lv=j.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,uv=j.span`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,dv=j.span`
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 10px;
    white-space: nowrap;
`,fv=j.span`
    width: 7px;
    height: 7px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$color:e})=>e};
`,pv=j.span`
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
`,mv=j.p`
    padding: 12px 12px 16px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,hv=j.button`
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
`,gv=j.span`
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
`;function _v({tasks:e,onClear:t,open:n,onOpenChange:r,shortcut:i=``}){let a=D(),o=(0,V.useRef)(null),s=e.filter(e=>e.state===`running`).length,c=e.length;return(0,V.useEffect)(()=>{if(!n)return;let e=e=>{o.current?.contains(e.target)||r(!1)},t=()=>r(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[n,r]),(0,K.jsxs)(yv,{ref:o,children:[(0,K.jsxs)(bv,{$active:n,"data-shortcut":i||void 0,onClick:()=>r(!n),title:s>0?b(a,s,`k_1_operation_running`,`count_operations_running`):a(`status_center`),type:`button`,children:[(0,K.jsx)(pi,{size:13}),c>0&&(0,K.jsx)(gv,{children:c>9?`9+`:c})]}),n&&(0,K.jsxs)(xv,{children:[(0,K.jsxs)(Sv,{children:[(0,K.jsxs)(Cv,{children:[(0,K.jsx)(pi,{size:12}),a(`status_center`)]}),(0,K.jsxs)(wv,{children:[(0,K.jsx)(Tv,{disabled:e.every(e=>e.state===`running`),onClick:t,type:`button`,children:a(`clear_finished`)}),(0,K.jsx)(Ev,{onClick:()=>r(!1),title:a(`close`),type:`button`,children:(0,K.jsx)(gi,{size:10})})]})]}),e.length===0?(0,K.jsx)(Ov,{children:a(`no_operations_yet`)}):(0,K.jsx)(Dv,{children:e.map(e=>(0,K.jsx)(vv,{task:e},e.id))})]})]})}function vv({task:e}){let t=e.bytesTotal>0?e.bytesTotal:e.total,n=e.bytesTotal>0?e.bytesDone:e.done,r=t>0?Math.min(100,n/t*100):0,i=e.state===`running`;return(0,K.jsxs)(kv,{children:[(0,K.jsxs)(Av,{children:[(0,K.jsx)(jv,{$state:e.state,children:e.state===`done`?(0,K.jsx)(hi,{size:10}):e.state===`failed`?(0,K.jsx)(gi,{size:10}):(0,K.jsx)(Mv,{})}),(0,K.jsx)(Nv,{title:e.label,children:e.label}),e.bytesTotal>0&&(0,K.jsxs)(Pv,{children:[h(e.bytesDone),` / `,h(e.bytesTotal)]}),e.bytesTotal===0&&e.total>0&&(0,K.jsxs)(Pv,{children:[e.done,` / `,e.total]})]}),i&&(0,K.jsx)(Fv,{children:(0,K.jsx)(Iv,{$percent:r,$indeterminate:t===0})}),e.error&&(0,K.jsx)(Lv,{children:e.error})]})}var yv=j.div`
    position: relative;
    display: flex;
`,bv=j.button`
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
`,xv=j.div`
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
    ${xe}
`,Sv=j.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,Cv=j.span`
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
`,wv=j.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,Tv=j.button`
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
`,Ev=j.button`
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
`,Dv=j.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
    padding: 4px;
`,Ov=j.p`
    margin: 0;
    padding: 24px 12px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,kv=j.div`
    padding: 8px;
    border-radius: var(--radius-md);
    transition: background 130ms ease;

    ${Fe}
    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,Av=j.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,jv=j.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$state:e})=>e===`failed`?`rgba(239, 68, 68, 0.18)`:e===`done`?`rgba(34, 197, 94, 0.16)`:`rgba(var(--accent-rgb), 0.18)`};
    color: ${({$state:e})=>e===`failed`?`#f87171`:e===`done`?`#4ade80`:`var(--accent-primary)`};
`,Mv=j.span`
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
`,Nv=j.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Pv=j.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,Fv=j.div`
    height: 4px;
    margin: 7px 0 0 26px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
`,Iv=j.div`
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
`,Lv=j.p`
    margin: 5px 0 0 26px;
    color: #f87171;
    font-size: 10px;
    word-break: break-word;
`;async function Rv(){if(!O.available)return[];try{return(await _e.readBlock(`/history`)).rows.map(e=>{let t=Bv(e.paths);return{id:Number(e.id),label:String(e.label),paths:t.length>0?t.split(``):[],at:Number(e.at),applied:Number(e.applied)!==0,restorable:Number(e.restorable)!==0}})}catch{return(await O.request(`fs.history.list`)).entries}}async function zv(e){return O.available?(await O.request(`fs.history.undoTo`,{id:e})).ok:!1}function Bv(e){return typeof e==`string`?e:``}function Vv({open:e,onOpenChange:t,shortcut:n=``}){let r=D(),[i,a]=(0,V.useState)([]),[o,s]=(0,V.useState)(!1),c=(0,V.useRef)(null),l=t,u=()=>void Rv().then(a,()=>a([]));(0,V.useEffect)(()=>{if(!e)return;u();let t=window.setInterval(u,1e3),n=e=>{c.current?.contains(e.target)||l(!1)},r=()=>l(!1);return window.addEventListener(`pointerdown`,n),window.addEventListener(`blur`,r),()=>{window.clearInterval(t),window.removeEventListener(`pointerdown`,n),window.removeEventListener(`blur`,r)}},[e]);let d=async e=>{s(!0);try{await zv(e),u()}finally{s(!1)}};return(0,K.jsxs)(Wv,{ref:c,children:[(0,K.jsx)(Gv,{$active:e,"data-shortcut":n||void 0,onClick:()=>l(!e),title:r(`history`),type:`button`,children:(0,K.jsx)(di,{size:14})}),e&&(0,K.jsxs)(Kv,{children:[(0,K.jsxs)(qv,{children:[(0,K.jsxs)(Jv,{children:[(0,K.jsx)(di,{size:12}),r(`history`)]}),(0,K.jsx)(Yv,{onClick:()=>l(!1),title:r(`close`),type:`button`,children:(0,K.jsx)(gi,{size:10})})]}),i.length===0?(0,K.jsx)(iy,{children:r(`no_operations_yet`)}):(0,K.jsx)(Xv,{children:i.map(e=>(0,K.jsxs)(Zv,{children:[(0,K.jsxs)(Qv,{children:[(0,K.jsxs)($v,{children:[(0,K.jsx)(Uv,{label:e.label}),Hv(r,e.label)]}),(0,K.jsx)(ey,{children:m(e.at)})]}),e.paths.length>0&&(0,K.jsxs)(ty,{title:e.paths.join(`
`),children:[e.paths.slice(0,3).join(` · `),e.paths.length>3?` +${e.paths.length-3}`:``]}),(0,K.jsx)(ny,{children:(0,K.jsx)(ry,{disabled:!e.applied||!e.restorable||o,onClick:()=>void d(e.id),type:`button`,children:r(`undo`)})})]},e.id))})]})]})}function Hv(e,t){if(t===`new_folder`)return e(`new_folder`);if(t===`new_file`)return e(`new_file`);if(t===`paste_text`)return e(`paste_text`);if(t===`paste_image`)return e(`paste_image`);let n=t.match(/^(Move|Copy|Delete) (\d+) item\(s\)$/);if(n){let t=n[1],r=Number(n[2]);return e(t===`move`?`move_count_items`:t===`copy`?`copy_count_items`:`delete_count_items`,{count:r})}let r=t.match(/^Compress (.+)$/);if(r)return`${e(`compress`)} ${r[1]}`;let i=t.match(/^Rename (.+)$/);return i?`${e(`rename`)} ${i[1]}`:t}function Uv({label:e}){return e.startsWith(`delete`)?(0,K.jsx)(mi,{size:13}):e.startsWith(`move`)||e.startsWith(`copy`)?(0,K.jsx)(ta,{size:13}):e.startsWith(`rename`)?(0,K.jsx)(Fi,{size:13}):e.startsWith(`compress`)?(0,K.jsx)(Ti,{size:13}):e.startsWith(`new`)?(0,K.jsx)(ni,{size:13}):(0,K.jsx)(ii,{size:13})}var Wv=j.div`
    position: relative;
    display: flex;
`,Gv=j.button`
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
`,Kv=j.div`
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
    ${xe}
`,qv=j.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,Jv=j.span`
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
`,Yv=j.button`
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
`,Xv=j.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
`,Zv=j.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 12px;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);

    &:last-child {
        border-bottom: 0;
    }
`,Qv=j.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
`,$v=j.span`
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
`,ey=j.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,ty=j.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ny=j.div`
    display: flex;
    justify-content: flex-end;
`,ry=j.button`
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
`,iy=j.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,ay=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(ay||{}),oy=[0,1],sy=[1,0],cy=[2,3],ly=[3,2],uy={L:oy,M:sy,Q:cy,H:ly},dy=/^\d*$/,fy=/^[A-Z0-9 $%*+./:-]*$/,py=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,my=1,hy=40,gy=3,_y=3,vy=40,yy=10,by=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],xy=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],Sy=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<my||e>hy)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,ay.Timing),this.setFunctionModule(e,6,e%2==0,ay.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,wy(r,e));this.setFunctionModule(8,7,wy(r,6)),this.setFunctionModule(8,8,wy(r,7)),this.setFunctionModule(7,8,wy(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,wy(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,wy(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,wy(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=wy(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,ay.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,ay.Alignment)}setFunctionModule(e,t,n,r=ay.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==zy(t,n))throw RangeError(`Invalid argument`);let r=xy[n[0]][t],i=by[n[0]][t],a=Math.floor(Ry(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=By(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=Vy(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(Ry(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=wy(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?(r++,r===5?e+=gy:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*vy),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*vy}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?(r++,r===5?e+=gy:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*vy),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*vy}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=_y)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*yy,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function Cy(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function wy(e,t){return!!(e>>>t&1)}var Ty=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},Ey=[1,10,12,14],Dy=[2,9,11,13],Oy=[4,8,16,16];function ky(e,t){return e[Math.floor((t+7)/17)+1]}function Ay(e){let t=[];for(let n of e)Cy(n,8,t);return new Ty(Oy,e.length,t)}function jy(e){if(!Py(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);Cy(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new Ty(Ey,e.length,t)}function My(e){if(!Fy(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=py.indexOf(e.charAt(n))*45;r+=py.indexOf(e.charAt(n+1)),Cy(r,11,t)}return n<e.length&&Cy(py.indexOf(e.charAt(n)),6,t),new Ty(Dy,e.length,t)}function Ny(e){return e===``?[]:Py(e)?[jy(e)]:Fy(e)?[My(e)]:[Ay(Ly(e))]}function Py(e){return dy.test(e)}function Fy(e){return fy.test(e)}function Iy(e,t){let n=0;for(let r of e){let e=ky(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function Ly(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function Ry(e){if(e<my||e>hy)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function zy(e,t){return Math.floor(Ry(e)/8)-by[t[0]][e]*xy[t[0]][e]}function By(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=Hy(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=Hy(n,2)}return t}function Vy(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=Hy(t,e))}return n}function Hy(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function Uy(e,t,n=1,r=40,i=-1,a=!0){if(!(my<=n&&n<=r&&r<=hy)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=zy(o,t)*8,i=Iy(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[sy,cy,ly])a&&s<=zy(o,e)*8&&(t=e);let c=[];for(let t of e){Cy(t.mode[0],4,c),Cy(t.numChars,ky(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=zy(o,t)*8;Cy(0,Math.min(4,l-c.length),c),Cy(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)Cy(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new Sy(o,t,u,i)}function Wy(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?Ny(e):Array.isArray(e)?[Ay(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=Uy(c,uy[n],i,a,o,r),u=Gy({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function Gy(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=ay.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}function Ky(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function qy(e,t={}){let n=Wy(e,t),{pixelSize:r=10,whiteColor:i=`white`,blackColor:a=`black`}=t,o=n.size*r,s=n.size*r,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`,l=[];for(let e=0;e<n.size;e++)for(let t=0;t<n.size;t++){let i=t*r,a=e*r;n.data[e][t]&&l.push(`M${i},${a}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${Ky(i)}" width="${s}" height="${o}"/>`,c+=`<path fill="${Ky(a)}" d="${l.join(``)}"/>`,c+=`</svg>`,c}function Jy({currentFolder:e,open:t,onOpenChange:r,shortcut:i=``}){let a=D(),[o,s]=(0,V.useState)(null),[c,l]=(0,V.useState)(!1),u=(0,V.useRef)(null),d=r;(0,V.useEffect)(()=>{if(!t)return;let e=()=>void El().then(s,()=>void 0);e();let n=window.setInterval(e,2500),r=e=>{u.current?.contains(e.target)||d(!1)},i=()=>d(!1);return window.addEventListener(`pointerdown`,r),window.addEventListener(`blur`,i),()=>{window.clearInterval(n),window.removeEventListener(`pointerdown`,r),window.removeEventListener(`blur`,i)}},[t]),(0,V.useEffect)(()=>{let e=()=>void El().then(s,()=>void 0);e();let t=window.setInterval(e,5e3);return()=>window.clearInterval(t)},[]);let f=async e=>{l(!0);try{s(await e())}finally{l(!1)}},p=o?.shares.some(t=>n(t.path,e))??!1;return(0,K.jsxs)(Yy,{ref:u,children:[(0,K.jsxs)(Xy,{$active:t,"data-shortcut":i||void 0,onClick:()=>d(!t),title:a(`share_folders`),type:`button`,children:[(0,K.jsx)(Yi,{size:15}),o&&o.shares.length>0&&(0,K.jsx)(gv,{children:o.shares.length>9?`9+`:o.shares.length})]}),t&&(0,K.jsxs)(Zy,{children:[(0,K.jsxs)(Qy,{children:[(0,K.jsxs)($y,{children:[(0,K.jsx)(ia,{size:12}),a(`share`)]}),(0,K.jsx)(eb,{onClick:()=>d(!1),title:a(`close`),type:`button`,children:(0,K.jsx)(gi,{size:10})})]}),(0,K.jsxs)(tb,{children:[(0,K.jsxs)(nb,{children:[(0,K.jsx)(yi,{size:15}),(0,K.jsxs)(`span`,{children:[(0,K.jsx)(`strong`,{children:o?.deviceName||a(`this_device`)}),(0,K.jsx)(sb,{children:o?.fingerprint??``})]})]}),o?.shares.length===0&&(0,K.jsx)(cb,{children:a(`no_folders_are_shared_yet`)}),o?.shares.map(e=>(0,K.jsxs)(lb,{children:[(0,K.jsxs)(ub,{children:[(0,K.jsx)(db,{title:e.path,children:e.name}),(0,K.jsx)(pb,{disabled:c,onClick:()=>void f(()=>Ol(e.id)),title:a(`stop_sharing`),type:`button`,children:(0,K.jsx)(gi,{size:10})})]}),(0,K.jsx)(fb,{title:e.path,children:e.path}),(0,K.jsxs)(mb,{children:[(0,K.jsxs)(hb,{$active:e.mode===`client`,onClick:()=>void f(()=>kl(e.id,`client`)),title:a(`only_paired_devices_can_open_this_folder_in_the_app`),type:`button`,children:[(0,K.jsx)(yi,{size:11}),a(`app`)]}),(0,K.jsxs)(hb,{$active:e.mode===`web`,onClick:()=>void f(()=>kl(e.id,`web`)),title:a(`any_device_with_a_browser_can_open_this_folder`),type:`button`,children:[(0,K.jsx)(Zi,{size:11}),a(`web`)]})]})]},e.id)),(0,K.jsxs)(gb,{disabled:c||e.length===0||p,onClick:()=>void f(()=>Dl(e,`client`)),title:p?a(`this_folder_is_already_shared`):e,type:`button`,children:[(0,K.jsx)(ni,{size:12}),a(`share_this_folder`)]}),o?.webRunning&&(0,K.jsxs)(_b,{children:[(0,K.jsxs)(vb,{children:[(0,K.jsx)(Zi,{size:12}),a(`browser_access`)]}),(0,K.jsxs)(ib,{children:[(0,K.jsx)(ab,{children:o.urls.map(e=>(0,K.jsx)(yb,{onClick:()=>void ie(e),type:`button`,children:e},e))}),o.preferredUrl&&(0,K.jsx)(rb,{value:o.preferredUrl})]}),(0,K.jsx)(sb,{children:a(`open_one_of_these_addresses_on_any_device_on_the_same_network`)})]})]})]})]})}var Yy=j.div`
    position: relative;
    display: flex;
`,Xy=j.button`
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
`,Zy=j.div`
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
    ${xe}
`,Qy=j.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,$y=j.span`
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
`,eb=j.button`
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
`,tb=j.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-height: 0;
    overflow-y: auto;
    padding: 10px 12px 14px;
`,nb=j.div`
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
`;function rb({value:e}){let t=D(),n=(0,V.useMemo)(()=>qy(e,{ecc:`M`,border:2,pixelSize:4,blackColor:`#000000`,whiteColor:`#ffffff`}),[e]);return(0,K.jsx)(ob,{dangerouslySetInnerHTML:{__html:n},role:`img`,title:t(`scan_the_code_to_open_this_share_on_a_phone`)})}var ib=j.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,ab=j.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,ob=j.div`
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
`,sb=j.small`
    color: var(--text-muted);
    font-size: 10px;
    overflow-wrap: anywhere;
`,cb=j.p`
    padding: 16px 8px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,lb=j.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--bg-rgb), 0.34);
`,ub=j.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,db=j.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,fb=j.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,pb=j.button`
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
`,mb=j.div`
    display: flex;
    gap: 4px;
    margin-top: 3px;
`,hb=j.button`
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
`,gb=j.button`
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
`,_b=j.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-top: 4px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--accent-rgb), 0.06);
`,vb=j.span`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,yb=j.button`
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
`;function bb(){let e=D();return(0,K.jsx)(xb,{title:e(`always_applies_to_every_folder`),children:e(`global`)})}var xb=j.span`
    padding: 1px 6px;
    border: 1px solid rgba(148, 163, 184, 0.4);
    border-radius: 999px;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 400;
    letter-spacing: 0.04em;
    text-transform: none;
    color: var(--text-muted);
`;function Sb({view:e,onChange:t,onColumns:n,showImages:r,onShowImages:i,disabled:a,open:o,onOpenChange:s,shortcut:c=``}){let l=D(),[u,d]=(0,V.useState)(!1),f=o??u,p=s??d,m=(0,V.useRef)(null);(0,V.useEffect)(()=>{if(!f)return;let e=()=>p(!1),t=e=>{m.current?.contains(e.target)||p(!1)},n=e=>{e.key===`Escape`&&p(!1)};return window.addEventListener(`pointerdown`,t),window.addEventListener(`blur`,e),window.addEventListener(`keydown`,n),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`blur`,e),window.removeEventListener(`keydown`,n)}},[f]),(0,V.useEffect)(()=>{a&&p(!1)},[a]);let h=e.columns,g=e=>{let t=new Set(h);t.has(e)?t.delete(e):t.add(e);let r=uu.map(e=>e.id).filter(e=>t.has(e));t.has(`linkTarget`)&&r.push(`linkTarget`),n(r)};return(0,K.jsxs)(Cb,{ref:m,children:[(0,K.jsx)(wb,{$active:f,"data-shortcut":c||void 0,disabled:a,onClick:()=>p(!f),title:l(`view`),type:`button`,children:e.mode===`grid`?(0,K.jsx)(li,{size:14}):(0,K.jsx)(ci,{size:14})}),f&&(0,K.jsxs)(Tb,{children:[(0,K.jsxs)(Eb,{children:[(0,K.jsx)(sa,{size:11}),l(`view`)]}),(0,K.jsxs)(Ob,{children:[(0,K.jsxs)(kb,{$on:e.mode===`list`,onClick:()=>t({mode:`list`}),type:`button`,children:[(0,K.jsx)(ci,{size:12}),` `,l(`list`)]}),(0,K.jsxs)(kb,{$on:e.mode===`grid`,onClick:()=>t({mode:`grid`}),type:`button`,children:[(0,K.jsx)(li,{size:12}),` `,l(`grid`)]})]}),(0,K.jsxs)(Eb,{children:[(0,K.jsx)(ci,{size:11}),l(`list_icon_size`)]}),(0,K.jsxs)(Ab,{children:[(0,K.jsx)(`input`,{"aria-label":l(`list_icon_size`),max:48,min:16,onChange:e=>t({iconSize:Number(e.target.value)}),step:2,type:`range`,value:e.iconSize}),(0,K.jsxs)(jb,{children:[e.iconSize,`px`]})]}),(0,K.jsxs)(Eb,{children:[(0,K.jsx)(li,{size:11}),l(`grid_size`)]}),(0,K.jsxs)(Ab,{children:[(0,K.jsx)(`input`,{"aria-label":l(`grid_size`),max:260,min:100,onChange:e=>t({gridSize:Number(e.target.value)}),step:4,type:`range`,value:e.gridSize}),(0,K.jsxs)(jb,{children:[e.gridSize,`px`]})]}),(0,K.jsxs)(Eb,{children:[(0,K.jsx)(oa,{size:11}),l(`columns`),(0,K.jsx)(bb,{}),(0,K.jsx)(Db,{onClick:()=>window.dispatchEvent(new Event(`yafm.reset-column-widths`)),title:l(`reset_column_widths`),type:`button`,children:l(`reset_widths`)})]}),uu.map(e=>(0,K.jsxs)(Mb,{children:[(0,K.jsx)(`input`,{checked:h.includes(e.id),onChange:()=>g(e.id),type:`checkbox`}),(0,K.jsx)(`span`,{children:l(e.label)})]},e.id)),(0,K.jsxs)(Mb,{children:[(0,K.jsx)(`input`,{checked:h.includes(`linkTarget`),onChange:()=>g(`linkTarget`),type:`checkbox`}),(0,K.jsx)(`span`,{children:l(`link_target_after_the_name`)})]}),(0,K.jsxs)(Eb,{children:[(0,K.jsx)(_i,{size:11}),l(`preview_panel`),(0,K.jsx)(bb,{})]}),(0,K.jsxs)(Mb,{children:[(0,K.jsx)(`input`,{checked:r,onChange:()=>i(!r),type:`checkbox`}),(0,K.jsx)(`span`,{children:l(`preview_under_the_list`)})]})]})]})}var Cb=j.div`
    position: relative;
    display: flex;
    height: 100%;
`,wb=j.button`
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
`,Tb=j.div`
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
`,Eb=j.div`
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
`,Db=j.button`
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
`,Ob=j.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,kb=j.button`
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
`,Ab=j.div`
    display: flex;
    align-items: center;
    gap: 8px;

    input {
        flex: 1;
        accent-color: var(--accent-primary);
    }
`,jb=j.span`
    min-width: 34px;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
    text-align: right;
`,Mb=j.label`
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
`,Nb=e=>(0,K.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,K.jsx)(`path`,{d:`M6.5 2 3.5 5l3 3`})}),Pb=e=>(0,K.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,K.jsx)(`path`,{d:`M3.5 2 6.5 5l-3 3`})}),Fb=e=>(0,K.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.3,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,K.jsx)(`path`,{d:`m2 2 6 6M8 2 2 8`})}),Ib=e=>(0,K.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,strokeLinecap:`round`,...e,children:(0,K.jsx)(`path`,{d:`M2 5h6`})}),Lb=e=>(0,K.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:(0,K.jsx)(`rect`,{height:6,width:6,x:2,y:2})}),Rb=e=>(0,K.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:[(0,K.jsx)(`rect`,{height:6,width:6,x:3,y:1}),(0,K.jsx)(`rect`,{height:6,width:6,x:1,y:3})]});function zb({tabs:e,activeId:t,closedTabs:n,onRestoreClosed:r,onSelect:i,onClose:a,onNewTab:o,onReorder:s,onTransferToTab:c,view:l,onViewChange:u,onColumns:d,showImages:f,onShowImages:p,tasks:m,onClearTasks:h,activityOpen:g,onActivityOpenChange:_,panel:v,onPanelChange:y,trayCount:b,trayVisible:x,onToggleTray:S,split:C,canSplit:w,onToggleSplit:T,details:E,canDetails:O,onToggleDetails:ee,shortcuts:A,currentFolder:te,groups:j=[],selectedTabs:ne,onToggleGroup:re,onTabContextMenu:M,onGroupContextMenu:ie,onTabSelect:N,onReorderGroup:oe,onReorderToEnd:se,onReorderGroupToEnd:ce,savedGroups:le=[],onRestoreSavedGroup:ue,onOpenHistory:de}){let fe=D(),pe=k(),me=ae(),[he,ge]=(0,V.useState)({left:!1,right:!1}),[P,_e]=(0,V.useState)(null),[F,I]=(0,V.useState)(null),[ve,ye]=(0,V.useState)(null),[be,xe]=(0,V.useState)(null),[Se,Ce]=(0,V.useState)(`before`),we=(0,V.useRef)(null),L=(0,V.useRef)(null),Te=(0,V.useRef)(null),Ee=(0,V.useCallback)(()=>{let e=L.current;if(!e)return;let t=e.scrollLeft>1,n=e.scrollLeft+e.clientWidth<e.scrollWidth-1;ge(e=>e.left===t&&e.right===n?e:{left:t,right:n})},[]);(0,V.useEffect)(()=>{Ee();let e=L.current;if(!e)return;let t=new ResizeObserver(Ee);return t.observe(e),()=>t.disconnect()},[Ee,e.length]),(0,V.useEffect)(()=>()=>{we.current&&window.clearTimeout(we.current.timer)},[]),(0,V.useEffect)(()=>{Te.current?.scrollIntoView({behavior:`smooth`,block:`nearest`,inline:`nearest`})},[t]);let De=e=>L.current?.scrollBy({left:e,behavior:`smooth`}),Oe=()=>{we.current&&window.clearTimeout(we.current.timer),we.current=null,xe(null)},ke=(0,V.useRef)(void 0),Ae=()=>{window.clearTimeout(ke.current),ke.current=void 0,ye(null)},je=()=>{window.clearTimeout(ke.current),ke.current=window.setTimeout(()=>ye(null),160)},Me=()=>{window.clearTimeout(ke.current),ke.current=void 0},Ne=(e,t)=>{if(!e.collapsed)return;let n=t.getBoundingClientRect();ye({id:e.id,left:Math.max(8,Math.min(n.left,window.innerWidth-288)),top:n.bottom+5})};(0,V.useEffect)(()=>()=>window.clearTimeout(ke.current),[]),(0,V.useEffect)(()=>{ve&&!j.find(e=>e.id===ve.id)?.collapsed&&ye(null)},[j,ve]);let Pe=e=>e.groupId?j.find(t=>t.id===e.groupId):void 0,R=[],Fe=new Map;for(let n of e){let e=Pe(n);if(!e){R.push({kind:`tab`,tab:n});continue}let r=Fe.get(e.id);r||(r={kind:`group`,group:e,tabs:[]},Fe.set(e.id,r),R.push(r)),e.collapsed&&n.id!==t||r.tabs.push(n)}let Ie=e=>(0,K.jsxs)(nx,{$active:e.id===t,$dragging:P===e.id,$dropTarget:be===e.id,$dropAfter:Se===`after`,$pinned:!!e.pinned,$selected:ne?.has(e.id)??!1,$split:!!e.split,draggable:!0,onDragEnter:t=>{if(!el(t.dataTransfer)||!Bb(e)||(t.preventDefault(),we.current?.id===e.id))return;Oe(),xe(e.id);let n=window.setTimeout(()=>{i(e.id),we.current=null},500);we.current={id:e.id,timer:n}},onDragLeave:t=>{let n=t.relatedTarget;n instanceof Node&&t.currentTarget.contains(n)||(we.current?.id===e.id||be===e.id)&&Oe()},onDragEnd:()=>{_e(null),Oe()},onDragOver:t=>{if(F||P){if(e.id!==P&&e.groupId!==F){let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2?`after`:`before`;(be!==e.id||Se!==r)&&(xe(e.id),Ce(r))}t.preventDefault()}else el(t.dataTransfer)&&Bb(e)&&(t.preventDefault(),t.dataTransfer.dropEffect=t.ctrlKey?`copy`:`move`)},onDragStart:()=>_e(e.id),onDrop:t=>{t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2;if(F)oe?.(F,e.id,r),I(null);else if(P)s(P,e.id,r);else if(Bb(e)&&el(t.dataTransfer)){let{paths:n,move:r}=tl(t);n.length>0&&(i(e.id),c(n,e.path,!t.ctrlKey&&r))}_e(null),Oe()},onClick:t=>{N?N(e.id,t):i(e.id)},onContextMenu:t=>{t.preventDefault(),M?.(e.id,t.clientX,t.clientY)},ref:e.id===t?Te:void 0,title:e.path||e.title,type:`button`,children:[(0,K.jsx)(Vb,{tab:e}),!e.pinned&&(0,K.jsx)(rx,{children:e.title}),!e.pinned&&e.partner&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(ix,{children:`|`}),(0,K.jsx)(Hb,{place:e.partner.place}),(0,K.jsx)(rx,{children:e.partner.title})]}),!e.pinned&&(0,K.jsx)(ax,{"data-shortcut":ln(A.closeTab),onClick:t=>{t.stopPropagation(),a(e.id)},title:fe(`close_tab`),children:(0,K.jsx)(Fb,{})})]},e.id);return(0,K.jsxs)(Ub,{children:[(0,K.jsx)(Wb,{children:(0,K.jsx)(yi,{size:19})}),(0,K.jsxs)(Gb,{children:[he.left&&(0,K.jsx)(tx,{onClick:()=>De(-180),title:fe(`scroll_tabs_left`),type:`button`,children:(0,K.jsx)(Nb,{})}),(0,K.jsx)(Kb,{onScroll:Ee,onWheel:e=>{let t=L.current;!t||t.scrollWidth<=t.clientWidth||t.scrollBy({left:e.deltaY||e.deltaX,behavior:`smooth`})},ref:L,children:R.map(t=>t.kind===`group`?(0,K.jsxs)(qb,{$color:t.group.color,children:[(0,K.jsxs)(Jb,{$collapsed:t.group.collapsed,draggable:!0,onClick:()=>{Ae(),re?.(t.group.id)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),Ae(),ie?.(t.group.id,e.clientX,e.clientY)},onDragEnd:()=>I(null),onDragOver:e=>{(F&&F!==t.group.id||P)&&e.preventDefault()},onDragStart:e=>{I(t.group.id),e.dataTransfer.effectAllowed=`move`},onDrop:n=>{let r=e.filter(e=>e.groupId===t.group.id),i=n.currentTarget.getBoundingClientRect(),a=n.clientX>i.left+i.width/2,o=a?r[r.length-1]:r[0];if(F){if(F===t.group.id)return;n.preventDefault(),o&&oe?.(F,o.id,a),I(null)}else P&&!r.some(e=>e.id===P)&&(n.preventDefault(),o&&s(P,o.id,a),_e(null))},onPointerEnter:e=>Ne(t.group,e.currentTarget),onPointerLeave:je,title:t.group.collapsed?fe(`expand_group`):fe(`collapse_group`),type:`button`,children:[(0,K.jsx)(Yb,{style:{background:t.group.color}}),(0,K.jsx)(Xb,{children:t.group.name}),(0,K.jsx)(Zb,{children:t.group.count}),(0,K.jsx)(Qb,{$collapsed:t.group.collapsed,children:(0,K.jsx)(Pb,{})})]}),t.tabs.map(Ie)]},`group-${t.group.id}`):Ie(t.tab))}),he.right&&(0,K.jsx)(tx,{onClick:()=>De(180),title:fe(`scroll_tabs_right`),type:`button`,children:(0,K.jsx)(Pb,{})}),(0,K.jsx)(sx,{"data-shortcut":ln(A.newTab),onClick:o,title:fe(`new_tab`),type:`button`,children:(0,K.jsx)(ni,{size:13})}),(0,K.jsx)(ox,{onDragOver:e=>{(P||F)&&e.preventDefault()},onDrop:e=>{(P||F)&&(e.preventDefault(),F?(ce?.(F),I(null)):P&&(se?.(P),_e(null)))}})]}),ve&&(()=>{let t=j.find(e=>e.id===ve.id),n=t?e.filter(e=>e.groupId===t.id):[];return!t||n.length===0?null:(0,co.createPortal)((0,K.jsx)($b,{onPointerEnter:Me,onPointerLeave:je,style:{left:ve.left,top:ve.top},children:n.map(e=>(0,K.jsxs)(ex,{onClick:()=>{Ae(),i(e.id)},type:`button`,children:[(0,K.jsx)(Vb,{tab:e}),(0,K.jsx)(`span`,{children:e.title})]},e.id))}),document.body)})(),(0,K.jsx)(cx,{...me}),(0,K.jsxs)(lx,{children:[(0,K.jsx)(dx,{$active:C,"data-shortcut":ln(A.splitView),disabled:!w,onClick:T,title:fe(C?`close_split_view`:`split_view`),type:`button`,children:(0,K.jsx)(oa,{size:15})}),(0,K.jsx)(dx,{$active:E,"data-shortcut":ln(A.detailsPanel),disabled:!O,onClick:ee,title:fe(E?`hide_details_panel`:`show_details_panel`),type:`button`,children:(0,K.jsx)(sa,{size:15})}),(0,K.jsxs)(ux,{$active:x,"data-shortcut":ln(A.fileTray),onClick:S,title:fe(x?`hide_file_tray`:`show_file_tray`),type:`button`,children:[(0,K.jsx)(Xi,{size:14}),b>0&&(0,K.jsx)(gv,{children:b>9?`9+`:b})]}),(0,K.jsx)(J_,{tabs:e,groups:j,savedGroups:le,onSelect:e=>i(e),onRestoreGroup:e=>ue?.(e),onOpenHistory:e=>de?.(e),open:v===`tabs`,onOpenChange:e=>y(e?`tabs`:null)}),(0,K.jsx)(F_,{onRestore:r,tabs:n,open:v===`closedTabs`,onOpenChange:e=>y(e?`closedTabs`:null),shortcut:ln(A.closedTabsPanel)}),(0,K.jsx)(Vv,{open:v===`history`,onOpenChange:e=>y(e?`history`:null),shortcut:ln(A.historyPanel)}),(0,K.jsx)(Jy,{currentFolder:te,open:v===`share`,onOpenChange:e=>y(e?`share`:null),shortcut:ln(A.sharePanel)}),(0,K.jsx)(_v,{tasks:m,onClear:h,open:g,onOpenChange:_,shortcut:ln(A.statusCenter)}),(0,K.jsx)(Sb,{disabled:e.find(e=>e.id===t)?.kind!==`files`,onChange:u,onColumns:d,onShowImages:p,showImages:f,view:l,open:v===`view`,onOpenChange:e=>y(e?`view`:null),shortcut:ln(A.viewMenu)}),(0,K.jsx)(fx,{onClick:pe.minimize,title:fe(`minimize`),type:`button`,children:(0,K.jsx)(Ib,{})}),(0,K.jsx)(fx,{onClick:pe.toggleMaximize,title:pe.maximized?fe(`restore`):fe(`maximize`),type:`button`,children:pe.maximized?(0,K.jsx)(Rb,{}):(0,K.jsx)(Lb,{})}),(0,K.jsx)(px,{onClick:pe.close,title:fe(`close`),type:`button`,children:(0,K.jsx)(Fb,{})})]})]})}function Bb(e){return e.kind===`files`&&(!y(e.path)||x(e.path))}function Vb({tab:e}){switch(e.kind){case`home`:return(0,K.jsx)(Yr,{size:13});case`settings`:return(0,K.jsx)(oi,{size:13});case`recycle`:return(0,K.jsx)(mi,{size:13});default:return e.archive?(0,K.jsx)(Ti,{size:13}):(0,K.jsx)(Hb,{place:e.place})}}function Hb({place:e}){return e?(0,K.jsx)(Qs,{place:e,size:13}):(0,K.jsx)(Xr,{size:13})}var Ub=j.header`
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
`,Wb=j.span`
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
`,Gb=j.div`
    display: flex;
    align-items: flex-end;
    gap: 4px;
    min-width: 0;
    flex: 0 1 auto;
    margin-left: 10px;
    padding-top: 5px;
`,Kb=j.div`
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
`,qb=j.div`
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
`,Jb=j.button`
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
`,Yb=j.span`
    width: 8px;
    height: 8px;
    flex-shrink: 0;
    border-radius: 50%;
`,Xb=j.span`
    max-width: 92px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Zb=j.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,Qb=j.span`
    display: grid;
    place-items: center;
    transform: rotate(${({$collapsed:e})=>e?`0deg`:`90deg`});
    transition: transform 120ms ease;

    svg {
        width: 9px;
        height: 9px;
        stroke-width: 1.4;
    }
`,$b=j.div`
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
    ${Be}
`,ex=j.button`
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
`,tx=j.button`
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
`,nx=j.button`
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
`,rx=j.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ix=j.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    opacity: 0.7;
`,ax=j.span`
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
`,ox=j.div`
    flex: 1;
    min-width: 12px;
    align-self: stretch;
`,sx=j.button`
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
`,cx=j.div`
    flex: 1;
    min-width: 28px;
`,lx=j.div`
    display: flex;
    flex-shrink: 0;
`,ux=j.button`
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
`,dx=j.button`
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
`,fx=j.button`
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
`,px=j(fx)`
    &:hover {
        background: #e81123;
        color: #fff;
    }
`;function mx(){let[e,t]=(0,V.useState)(null),n=(0,V.useRef)(null),r=(0,V.useRef)(void 0);return(0,V.useEffect)(()=>{let e=()=>{window.clearTimeout(r.current),r.current=void 0},i=()=>{e(),n.current=null,t(null)},a=e=>{let t=e.getAttribute(`title`);t!==null&&(e.setAttribute(`data-tooltip`,t),e.removeAttribute(`title`))},o=e=>{a(e),e.querySelectorAll(`[title]`).forEach(a)},s=new MutationObserver(e=>{for(let t of e)t.type===`attributes`?t.target instanceof Element&&a(t.target):t.addedNodes.forEach(e=>{e instanceof Element&&o(e)})});s.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:[`title`],childList:!0}),document.querySelectorAll(`[title]`).forEach(a);let c=e=>e instanceof Element?e.closest(`[data-tooltip]`):null,l=(i,a)=>{let o=i.getAttribute(`data-tooltip`)??``;if(o.length===0)return;let s=i.dataset.shortcut??``;n.current=i;let c=()=>{if(n.current!==i)return;let e=i.getBoundingClientRect();t({text:o,shortcut:s,center:e.left+e.width/2,top:e.top,bottom:e.bottom})};e(),a?c():r.current=window.setTimeout(c,350)},u=e=>{let t=c(e.target);t!==n.current&&(i(),t&&l(t,!1))},d=e=>{let t=n.current;t&&(e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||i())},f=e=>{let t=c(e.target);t&&t!==n.current&&(i(),l(t,!0))},p=()=>i();return window.addEventListener(`pointerover`,u),window.addEventListener(`pointerout`,d),window.addEventListener(`focusin`,f),window.addEventListener(`focusout`,p),window.addEventListener(`pointerdown`,i,!0),window.addEventListener(`blur`,i),window.addEventListener(`scroll`,i,!0),window.addEventListener(`resize`,i),()=>{s.disconnect(),i(),window.removeEventListener(`pointerover`,u),window.removeEventListener(`pointerout`,d),window.removeEventListener(`focusin`,f),window.removeEventListener(`focusout`,p),window.removeEventListener(`pointerdown`,i,!0),window.removeEventListener(`blur`,i),window.removeEventListener(`scroll`,i,!0),window.removeEventListener(`resize`,i)}},[]),e?(0,co.createPortal)((0,K.jsx)(hx,{tooltip:e}),document.body):null}function hx({tooltip:e}){let t=(0,V.useRef)(null),[n,r]=(0,V.useState)(()=>Math.max(8,e.center-120)),[i,a]=(0,V.useState)(()=>e.bottom+6);return(0,V.useLayoutEffect)(()=>{let n=t.current;if(!n)return;let i=n.getBoundingClientRect(),o=Math.max(8,window.innerWidth-i.width-8),s=e.bottom+6;r(Math.max(8,Math.min(e.center-i.width/2,o))),a(s+i.height<=window.innerHeight-8?s:Math.max(8,e.top-i.height-6))},[e]),(0,K.jsxs)(gx,{ref:t,role:`tooltip`,style:{left:n,top:i},children:[(0,K.jsx)(_x,{children:e.text}),e.shortcut&&(0,K.jsx)(vx,{children:e.shortcut})]})}var gx=j.div`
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
    ${Fe}
`,_x=j.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 11px;
    line-height: 1.45;
`,vx=j.kbd`
    flex-shrink: 0;
    padding: 2px 6px;
    border: 1px solid var(--border-color-hover);
    border-radius: 4px;
    background: var(--bg-input);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    white-space: nowrap;
`,yx=[{id:`ui`,label:`interface`,sample:`Yet Another File Manager`,variable:`--font-sans`,fallback:`Inter`},{id:`title`,label:`titles`,sample:`Overview · Settings`,variable:`--font-title`,fallback:`interface`},{id:`names`,label:`file_names`,sample:`holiday-photo.jpg`,variable:`--font-names`,fallback:`interface`},{id:`details`,label:`details_panel`,sample:`Size · Modified · Attributes`,variable:`--font-details`,fallback:`interface`},{id:`path`,label:`address_bar`,sample:`C:\\Users\\me\\Documents`,variable:`--font-path`,fallback:`monospace`},{id:`mono`,label:`monospace`,sample:`const answer = 42;`,variable:`--font-mono`,fallback:`JetBrains Mono`},{id:`preview`,label:`text_preview`,sample:`The quick brown fox jumps over the lazy dog.`,variable:`--font-preview`,fallback:`monospace`}];function bx(e){return`"${e.replaceAll(`"`,``)}"`}function xx(e){let t=document.documentElement.style;for(let n of yx){let r=e?.[n.id]?.trim();r?t.setProperty(n.variable,`${bx(r)}, var(--font-cjk)`):t.removeProperty(n.variable)}}async function Sx(){return O.available?(await O.request(`app.fonts`)).fonts??[]:[]}function Cx({deviceName:e,code:t,onAccept:n,onReject:r}){let i=D(),a=(0,V.useRef)(null);return(0,V.useEffect)(()=>{a.current?.focus();let e=e=>{e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[n,r]),(0,co.createPortal)((0,K.jsx)(wx,{children:(0,K.jsxs)(Tx,{role:`alertdialog`,"aria-modal":`true`,children:[(0,K.jsxs)(Ex,{children:[(0,K.jsx)(Yi,{size:15}),i(`pair_for_sharing`)]}),(0,K.jsx)(Dx,{children:i(`device_wants_to_pair_with_this_device_for_sharing_folders`,{device:e})}),(0,K.jsx)(Ox,{children:t}),(0,K.jsx)(kx,{children:i(`check_that_the_other_device_shows_the_same_code_before_accepting`)}),(0,K.jsxs)(Ax,{children:[(0,K.jsx)(jx,{onClick:r,type:`button`,children:i(`reject`)}),(0,K.jsx)(Mx,{onClick:n,ref:a,type:`button`,children:i(`accept`)})]})]})}),document.body)}var wx=j.div`
    position: fixed;
    inset: 0;
    z-index: 4500;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.68);
    backdrop-filter: blur(6px);
    ${Fe}
`,Tx=j.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(420px, 92vw);
    padding: 18px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-elevated);
    box-shadow: var(--shadow-panel);
    ${z}
`,Ex=j.h2`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;

    svg {
        color: var(--accent-primary);
    }
`,Dx=j.p`
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.6;
`,Ox=j.div`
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
`,kx=j.p`
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,Ax=j.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 4px;
`,jx=j.button`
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
`,Mx=j(jx)`
    border-color: transparent;
    background: var(--accent-primary);
    color: #fff;

    &:hover {
        background: var(--accent-primary);
        color: #fff;
        filter: brightness(1.08);
    }
`,Nx=new Map;function Px(e,t){let n=[],r=t;for(;r&&r!==e;){let e=r.parentElement;if(!e)return``;n.push(`${r.tagName}:${Array.prototype.indexOf.call(e.children,r)}`),r=e}return n.reverse().join(`/`)}function Fx(e,t){if(t.length===0)return null;let n=e;for(let e of t.split(`/`)){let[t,r]=e.split(`:`),i=n?.children[Number(r)];if(!i||i.tagName!==t)return null;n=i}return n instanceof HTMLElement?n:null}function Ix(e,t,n){if(!(t instanceof HTMLElement)||!e.contains(t))return;let r=Px(e,t);if(r.length===0)return;let i=Nx.get(n);i||(i=new Map,Nx.set(n,i)),t.scrollTop===0&&t.scrollLeft===0?i.delete(r):i.set(r,{top:t.scrollTop,left:t.scrollLeft})}function Lx(e){Nx.delete(e)}function Rx(e,t){let n=Nx.get(t);if(!n||n.size===0)return()=>void 0;let r=new Map(n),i=new Set,a=Date.now()+15e3,o=!1,s=()=>{o=!0;for(let e of i)window.clearTimeout(e);i.clear(),e.removeEventListener(`wheel`,s,!0),e.removeEventListener(`pointerdown`,s,!0),e.removeEventListener(`touchstart`,s,!0),e.removeEventListener(`keydown`,s,!0)},c=()=>{if(o)return;let t=!1;for(let[n,i]of r){let r=Fx(e,n);if(!r){t=!0;continue}let a=Math.max(0,r.scrollHeight-r.clientHeight),o=Math.min(i.top,a);Math.abs(r.scrollTop-o)>1&&(r.scrollTop=o),i.left>0&&(r.scrollLeft=i.left),a<i.top&&(t=!0)}if(t&&Date.now()<a){let e=window.setTimeout(()=>{i.delete(e),c()},250);i.add(e)}};return e.addEventListener(`wheel`,s,{capture:!0,passive:!0}),e.addEventListener(`pointerdown`,s,{capture:!0,passive:!0}),e.addEventListener(`touchstart`,s,{capture:!0,passive:!0}),e.addEventListener(`keydown`,s,!0),c(),s}var zx=j.button`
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
`,Bx=j.span`
    width: 1px;
    height: 20px;
    margin: 0 3px;
    background: var(--border-color);
`,Vx=`modulepreload`,Hx=function(e){return`/`+e},Ux={},Wx=function(e){return e.pathname.endsWith(`.css`)},Gx=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},Kx=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Hx(t,n);let r=s(t),i=Wx(r);return Gx(Ux,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:Vx,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},qx=(0,V.lazy)(()=>Kx(()=>import(`./OverviewView-C5L8cCsE.js`).then(e=>e.n).then(e=>({default:e.OverviewView})),__vite__mapDeps([0,1,2,3,4,5]))),Jx=(0,V.lazy)(()=>Kx(()=>import(`./SettingsView-NzzrJJD2.js`).then(e=>({default:e.SettingsView})),__vite__mapDeps([6,1,3,4,2,5]))),Yx=(0,V.lazy)(()=>Kx(()=>import(`./GalleryView-FLiXWmfu.js`).then(e=>e.n).then(e=>({default:e.GalleryView})),__vite__mapDeps([7,1,3,4,2]))),Xx=(0,V.lazy)(()=>Kx(()=>import(`./RecycleView-Bv4etqaN.js`).then(e=>({default:e.RecycleView})),__vite__mapDeps([8,1,3,4,2,5]))),Zx=(0,V.lazy)(()=>Kx(()=>import(`./HistoryView-C2kVx9n2.js`).then(e=>({default:e.HistoryView})),__vite__mapDeps([9,1,3,4,2]))),Qx=0,$x=new Set;function eS(e){$x.add(e),O.send({type:`app.navigate.done`,payload:{path:e}})}var tS=20,nS=[`#4f8cff`,`#a855f7`,`#ec4899`,`#ef4444`,`#f59e0b`,`#22c55e`,`#14b8a6`,`#94a3b8`],rS=[`blue`,`purple`,`pink`,`red`,`orange`,`yellow`,`green`,`teal`];function iS(){return`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}var aS=4e3,oS=2e4,sS=[{value:`0`,label:`auto`},{value:`932`,label:`japanese_cp932`},{value:`936`,label:`simplified_chinese_cp936`},{value:`950`,label:`traditional_chinese_cp950`},{value:`949`,label:`korean_cp949`},{value:`1252`,label:`western_cp1252`},{value:`1250`,label:`central_european_cp1250`},{value:`1251`,label:`cyrillic_cp1251`},{value:`1254`,label:`turkish_cp1254`},{value:`1253`,label:`greek_cp1253`},{value:`1256`,label:`arabic_cp1256`},{value:`1255`,label:`hebrew_cp1255`},{value:`1257`,label:`baltic_cp1257`},{value:`874`,label:`thai_cp874`},{value:`65001`,label:`utf_8`}];function cS(e){return e.history[e.index]??hp(`home`)}function lS(e){return gp(cS(e))??`files`}function uS(e){let t=cS(e);return gp(t)?``:e.listing?.path||t}function dS(e){let t=e.tabs.find(t=>t.id===e.activeId);return e.activePane!==`secondary`||!t?.splitWith||lS(t)!==`files`?e.activeId:e.tabs.find(e=>e.id===t.splitWith)?.id??e.activeId}function fS(e){return{x:Math.max(0,Math.min(e.x,window.innerWidth-320)),y:Math.max(38,Math.min(e.y,window.innerHeight-100))}}function pS(e,t){return{mode:e.view?.mode??t.mode,iconSize:e.view?.iconSize||t.iconSize||Re().iconSize,gridSize:e.view?.gridSize||t.gridSize||Re().gridSize,sort:e.view?.sort??Re().sort,sortDescending:e.view?.sortDescending??Re().sortDescending,columns:t.columns??Re().columns??[]}}function mS(e=hp(`home`)){return Qx+=1,{id:`tab-${Qx}`,listing:null,loading:!gp(e),error:null,history:[e],index:0,fresh:!0,view:null}}function hS(e){return e instanceof Error?e.message:String(e)}function gS(e){let t=Ll(e);if(t){if(t.path.length===0)return null;let e=t.path.split(`/`).slice(0,-1).join(`/`);return Rl(t.deviceId,t.shareId,e)}let n=e.replace(/[\\/]+$/,``);if(n.length===0)return null;let r=Math.max(n.lastIndexOf(`\\`),n.lastIndexOf(`/`));return r<0?null:r===2&&n[1]===`:`?`${n.slice(0,2)}\\`:n.slice(0,r)}function _S(e){let t=v(e),n=t.toLowerCase(),r=[`.tar.gz`,`.tar.bz2`,`.tar.xz`].find(e=>n.endsWith(e));if(r)return t.slice(0,-r.length);let i=t.lastIndexOf(`.`);return i>0?t.slice(0,i):t}function vS(e){return y(e)?R(e):void 0}function yS(e,t){let n=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0);return b(e,t.entries.length,`k_1_item_size`,`count_items_size`,{size:h(n)})}function bS(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function xS(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function SS(){let e=D(),[t,r]=(0,V.useState)(()=>[mS()]),[o,c]=(0,V.useState)(()=>t[0].id),[u,d]=(0,V.useState)(()=>new Set([t[0].id])),f=(0,V.useRef)(t[0].id),[m,h]=(0,V.useState)([]),[C,w]=(0,V.useState)([]),[T,E]=(0,V.useState)(null),[k,ee]=(0,V.useState)(null),[j,re]=(0,V.useState)(null),[ie,ae]=(0,V.useState)(()=>{let e=Ra(`yafm.split.ratio`,.5);return e>=.2&&e<=.8?e:.5}),[de,fe]=(0,V.useState)([]),[_e,be]=(0,V.useState)([]),[xe,Ce]=(0,V.useState)(null),[we,L]=(0,V.useState)(null),[Te,Ee]=(0,V.useState)(null),De=N(),je=ut(),[Pe,Fe]=(0,V.useState)(null);(0,V.useEffect)(()=>(gt(e=>Fe(e)),()=>gt(null)),[]),(0,V.useEffect)(()=>{if(!Pe)return;let t=null,n=!0;return qt(Pe.move?`move`:`copy`,e(`copy_conflicts`)).then(e=>{n?t=e:Jt(e)},()=>void 0),()=>{n=!1,Jt(t)}},[Pe]);let[z,Be]=(0,V.useState)(fn),[Ve,B]=(0,V.useState)(0),[He,Ue]=(0,V.useState)(0),[Ke,Ye]=(0,V.useState)(0),[Xe,Ze]=(0,V.useState)(fn),[Qe,$e]=(0,V.useState)(0),[et,tt]=(0,V.useState)(0),[nt,rt]=(0,V.useState)(0),[it,at]=(0,V.useState)(0),ot=(0,V.useRef)(it);ot.current=it;let[st,ct]=(0,V.useState)([]),[lt,dt]=(0,V.useState)(10),[H,ft]=(0,V.useState)(null),pt=ne(s(H?.themeMode)),mt=(0,V.useMemo)(()=>(H?.favorites??[]).map(e=>i(e.path)),[H?.favorites]),[ht,_t]=(0,V.useState)(0),[U,St]=(0,V.useState)(()=>Zt()),[Ct,Dt]=(0,V.useState)(0),[kt,At]=(0,V.useState)(0),[jt,Nt]=(0,V.useState)(0),[Pt,Ft]=(0,V.useState)(!0),[It,Lt]=(0,V.useState)(()=>{let e=Ra(`yafm.preview.width`,320);return e>=220?e:320}),[Rt,W]=(0,V.useState)(null),[Vt,Ht]=(0,V.useState)(null),[Ut,Yt]=(0,V.useState)({kind:null,info:null}),[Xt,Qt]=(0,V.useState)(`primary`),[$t,en]=(0,V.useState)(null),[rn,cn]=(0,V.useState)(null),[un,pn]=(0,V.useState)(null),[mn,hn]=(0,V.useState)(null),[gn,_n]=(0,V.useState)(null),[vn,yn]=(0,V.useState)({primary:0,secondary:0}),[bn,Sn]=(0,V.useState)({primary:null,secondary:null}),[Cn,wn]=(0,V.useState)(null),[Tn,En]=(0,V.useState)([]),[Dn,kn]=(0,V.useState)(!1),[Mn,Nn]=(0,V.useState)(null),Pn=(0,V.useRef)(null),[Fn,In]=(0,V.useState)(null),[Ln,Rn]=(0,V.useState)(``),zn=(0,V.useRef)([]),Bn=(0,V.useRef)([]),[Vn,Hn]=(0,V.useState)([]),[Un,Wn]=(0,V.useState)([]),[Gn,Kn]=(0,V.useState)(!1),qn=(0,V.useMemo)(()=>Gn?new Set(Un.map(e=>e.path)):new Set,[Un,Gn]),[Jn,Yn]=(0,V.useState)(!1),[Xn,Zn]=(0,V.useState)([]),[Qn,$n]=(0,V.useState)(null),er=(0,V.useRef)(0),[tr,nr]=(0,V.useState)(()=>{let e=Ba(`yafm.tray.position`);return typeof e?.x==`number`&&typeof e?.y==`number`?fS({x:e.x,y:e.y}):fS({x:Math.max(20,window.innerWidth-340),y:110})}),rr=(0,V.useCallback)(()=>{nr(e=>fS(e)),Yn(!0)},[]),q=t.find(e=>e.id===o)??t[0],J=lS(q),ir=cS(q),ar=uS(q),or=J===`files`?q.listing?.parent??gS(ar):null,Y=q.splitWith?t.find(e=>e.id===q.splitWith):void 0,sr=J===`files`&&Y!==void 0,cr=Y?uS(Y):``,lr=Y?Y.listing?.parent??gS(cr):null,ur=sr&&Y&&Xt===`secondary`?Y:q,dr=H?.defaultView??Re(),fr=pS(ur,dr);(0,V.useEffect)(()=>{g(H?.accentColor,H?.secondaryColor,pt)},[H?.accentColor,H?.secondaryColor,pt]),(0,V.useEffect)(()=>{xx(H?.fonts)},[H?.fonts]),(0,V.useEffect)(()=>{l(H?.timeFormat,H?.timeFormatPattern),_(H?.relativeTime,H?.relativeTimeWindowMinutes)},[H?.timeFormat,H?.timeFormatPattern,H?.relativeTime,H?.relativeTimeWindowMinutes]),(0,V.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!H?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[H?.backgroundSource]),(0,V.useEffect)(()=>(Ge(e=>new Promise(t=>{$n({id:++er.current,prompt:e,resolve:t})})),()=>Ge(null)),[]),(0,V.useEffect)(()=>{Qt(`primary`)},[o]),(0,V.useEffect)(()=>{Ze(fn),tt(0),rt(0)},[J]),(0,V.useEffect)(()=>{tt(0)},[Xe.query,Xe.matchCase,Xe.regex]),(0,V.useEffect)(()=>{tt(e=>nt===0?0:Math.min(e,nt-1))},[nt]);let pr=fr.columns.includes(`linkCount`),mr=(0,V.useMemo)(()=>{let e={},t=Ys(H),n={};for(let[e,t]of Object.entries(H?.placeNames??{}))n[i(e)]=t;for(let t of de)e[i(t.path)]=t;for(let r of t)if(r.kind===`quick`&&r.id!==`quick`)for(let t of r.places??[]){let r=i(t),a=de.find(e=>i(e.path)===r);e[r]={name:n[r]??a?.name??(v(t)||t),path:t,kind:`folder`,icon:a?.icon??H?.placeIcons?.[t]??null}}return e},[de,H]),hr=(0,V.useMemo)(()=>({places:mr,useIcons:H?.systemIcons===!1}),[mr,H?.systemIcons]),gr=H?.defaultView?.showImages??Re().showImages,_r=H?.defaultView?.imageStripHeight??Re().imageStripHeight,vr=J===`home`?(0,K.jsx)(Pi,{size:13}):J===`settings`?(0,K.jsx)(oi,{size:13}):J===`recycle`?(0,K.jsx)(mi,{size:13}):J===`gallery`?(0,K.jsx)(Si,{size:13}):J===`history`?(0,K.jsx)(di,{size:13}):void 0,yr=z.open&&z.query.length>0,br=(0,V.useDeferredValue)(z),xr=(0,V.useMemo)(()=>yr&&ur.listing?ur.listing.entries.filter(e=>xn(e.isDirectory?jn(hr,e.fullPath,e.name):e.name,br)).map(e=>e.fullPath):[],[yr,br,ur.listing,hr]);(0,V.useEffect)(()=>{B(0)},[z.query,z.matchCase,z.regex,ur.listing?.path]);let Sr=xr.length===0?-1:Math.min(Ve,xr.length-1);(0,V.useEffect)(()=>{d(e=>e.has(o)?e:new Set([o]))},[o]);let Cr=(0,V.useRef)(null),wr=(0,V.useRef)(ur.id);wr.current=ur.id;let Tr=ur.id,Er=cS(ur);(0,V.useEffect)(()=>{let e=Cr.current;if(!e)return;let t=t=>Ix(e,t.target,wr.current);return e.addEventListener(`scroll`,t,!0),()=>e.removeEventListener(`scroll`,t,!0)},[]);let Dr=(0,V.useRef)(null);(0,V.useEffect)(()=>{let e=Dr.current;Dr.current={id:Tr,location:Er},e&&e.id===Tr&&e.location!==Er&&Lx(Tr)},[Tr,Er]),(0,V.useEffect)(()=>{let e=Cr.current;if(e)return Rx(e,Tr)},[Tr,Er]);let Or=(0,V.useCallback)(()=>{Be(e=>({...e,open:!1,query:``})),B(0)},[]),kr=(0,V.useCallback)(()=>{Be(e=>({...e,open:!0})),Ue(e=>e+1)},[]),Ar=(0,V.useCallback)(()=>{Ze(e=>({...e,open:!0})),$e(e=>e+1)},[]),jr=(0,V.useCallback)(()=>{Ze(fn),tt(0),rt(0)},[]),Mr=(0,V.useCallback)(e=>{tt(t=>nt===0?0:(Math.min(t,nt-1)+e+nt)%nt)},[nt]),Nr=(0,V.useCallback)(e=>{Be(t=>({...t,open:!0,query:t.open?t.query+e:e})),Ue(e=>e+1)},[]),Pr=(0,V.useCallback)(e=>{B(t=>xr.length===0?0:(Math.min(t,xr.length-1)+e+xr.length)%xr.length)},[xr.length]),X=(0,V.useRef)({tabs:t,activeId:o,activePane:Xt});X.current={tabs:t,activeId:o,activePane:Xt};let Fr=(0,V.useRef)(H);Fr.current=H;let Ir=(0,V.useRef)(!1),Lr=(0,V.useRef)([]),Rr=(0,V.useCallback)((e,t)=>{r(n=>n.map(n=>n.id===e?{...n,...t(n)}:n))},[]),zr=(0,V.useRef)(new Map),Br=(0,V.useCallback)(e=>{let t=(zr.current.get(e)??0)+1;return zr.current.set(e,t),()=>zr.current.get(e)===t},[]),Vr=(0,V.useRef)(new Map),Hr=(0,V.useRef)(new Map),Ur=(0,V.useRef)(new Map),Wr=(0,V.useCallback)((e,t)=>{let n=Ur.current.get(e);if(!n)return t;let r=!1,i=t.map(e=>e.isEncrypted==null&&n[e.name]===!0?(r=!0,{...e,isEncrypted:!0}):e);return r?i:t},[]),Gr=(0,V.useCallback)(e=>{let t=Vr.current.get(e.path),n=Hr.current.get(e.path),r=Wr(e.path,e.entries);return!t&&!n?r===e.entries?e:{...e,entries:r}:{...e,entries:r,folderSizes:{...e.folderSizes,...t},counts:{...e.counts,...n}}},[Wr]),Kr=(0,V.useCallback)((e,t)=>{O.available&&t&&e===dS(X.current)&&O.send({type:`fs.focus`,payload:{path:t}})},[]),qr=(0,V.useCallback)(async(e,t,n)=>{if(!(t&&Il(t)))try{let r=(await P(t,pr)).listing;if(!n()||!r)return;Rr(e,e=>e.loading?{listing:Gr({...r,total:r.entries.length,signature:0}),view:r.view??null}:{})}catch{}},[pr,Rr,Gr]),Z=(0,V.useCallback)(async(e,t,r=!1)=>{let i=Br(e);Or(),Kr(e,t);let a=!r||!X.current.tabs.find(t=>t.id===e)?.listing,o=!r&&t!==void 0;Rr(e,e=>{if(!o)return{listing:r?e.listing:null,loading:!0,error:null,fresh:r&&e.fresh};let i=e.history[e.index],a=i!==void 0&&n(i,t);return{listing:null,loading:!0,error:null,fresh:!1,history:a?e.history:[...e.history.slice(0,e.index+1),t],index:a?e.index:e.index+1}});try{a&&qr(e,t,i);let n=t&&Il(t)?await zl(t):await qe(t,!0,pr,ot.current,t?vS(t):void 0,e);if(!i())return;Rr(e,e=>({listing:Gr(n),view:n.view??null,loading:!1,fresh:!1,history:o?e.history.map((t,r)=>r===e.index?n.path:t):e.history,index:e.index})),!r&&!Il(n.path)&&me(n.path).then(()=>_t(e=>e+1))}catch(n){if(!i())return;let a=X.current.tabs.find(t=>t.id===e),o=t&&t.length>0?t:a?uS(a):``,s=gS(o),c=hS(n);if(o&&Ae(c)){let n=p(o),a=await Xa(n,!!R(n));if(a){ke(n,a),i()&&Z(e,t,r);return}}Rr(e,e=>({listing:{path:o,parent:s,total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:c,...r?{}:{history:[...e.history.slice(0,e.index+1),o],index:e.index+1}}))}},[Br,pr,Rr,Kr,Or,qr,Gr]),Jr=(0,V.useRef)(new Set),Q=(0,V.useCallback)(async e=>{let t=X.current.tabs.find(t=>t.id===e),r=t?.listing;if(!t||lS(t)!==`files`||!r)return;let i=r.entries.length;if(i<=0||i>=(r.total??0)||Yr.current.has(e))return;let a=`${e}|${r.path}|${i}`;if(Jr.current.add(a))try{let t=await ce(r.path,i,r.view?.sort??`name`,r.view?.sortDescending??!1);Rr(e,e=>{let a=e.listing;return!a||!n(a.path,r.path)||a.entries.length!==i||a.view?.sort!==r.view?.sort?{}:{listing:{...a,entries:[...a.entries,...Wr(a.path,t.entries)],total:t.total}}})}catch{}finally{Jr.current.delete(a)}},[Wr,Rr]),Yr=(0,V.useRef)(new Set),Xr=(0,V.useCallback)(async e=>{let t=X.current.tabs.find(t=>t.id===e),r=t?.listing;if(t&&lS(t)===`files`&&r&&!(r.entries.length>=(r.total??0))&&Yr.current.add(e))try{let t=[],i=r.entries.length,a=r.total??0;for(;i<a;){let e=await ce(r.path,i,r.view?.sort??`name`,r.view?.sortDescending??!1,void 0,Math.min(aS,Math.max(a-i,1)));if(e.entries.length===0)break;t.push(Wr(r.path,e.entries)),i+=e.entries.length,a=e.total}if(t.length===0)return;Rr(e,e=>{let i=e.listing;return!i||!n(i.path,r.path)||i.entries.length!==r.entries.length?{}:{listing:{...i,entries:[...i.entries,...t.flat()],total:a}}})}catch{}finally{Yr.current.delete(e)}},[Wr,Rr]),[Zr,Qr]=(0,V.useState)(0),ti=(0,V.useCallback)(async e=>{let t=X.current.tabs.find(t=>t.id===e)?.listing?.entries.length??0;await Xr(e),(X.current.tabs.find(t=>t.id===e)?.listing?.entries.length??0)>t&&Qr(e=>e+1)},[Xr]),ci=ur.id,li=lS(ur),ui=ur.listing?.entries.length??0,fi=ur.listing?.total??0;(0,V.useEffect)(()=>{z.open&&z.query.length!==0&&(li!==`files`||ui>=fi||Xr(ci))},[z.open,z.query,ci,li,ui,fi,Xr]),(0,V.useEffect)(()=>{if(fr.mode!==`grid`||li!==`files`||ui>=fi||fi>oS||Il(ur.listing?.path??``))return;let e=window.setTimeout(()=>void Xr(ci),300);return()=>window.clearTimeout(e)},[fr.mode,ci,li,ui,fi,Xr,ur.listing?.path]);let pi=(0,V.useCallback)((e,t)=>{let n=_p(t);n&&(gp(n)?(Or(),Br(e),Rr(e,e=>({listing:null,loading:!1,error:null,fresh:!1,history:[...e.history.slice(0,e.index+1),n],index:e.index+1}))):Z(e,n))},[Br,Z,Rr,Or]),hi=(0,V.useCallback)(async(e,t,n)=>{if(Or(),gp(t)){Br(e),Rr(e,()=>({index:n,listing:null,loading:!1,error:null}));return}let r=Br(e);Kr(e,t),Rr(e,()=>({index:n,listing:null,loading:!0,error:null}));try{Il(t)||qr(e,t,r);let n=Il(t)?await zl(t):await qe(t,!0,pr,ot.current,vS(t),e);if(!r())return;Rr(e,()=>({listing:Gr(n),view:n.view??null,loading:!1}))}catch(i){if(!r())return;let a=hS(i);if(Ae(a)){let i=p(t),a=await Xa(i,!!R(i));if(a){ke(i,a),r()&&hi(e,t,n);return}}Rr(e,()=>({listing:{path:t,parent:gS(t),total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:hS(i)}))}},[Br,pr,Rr,Kr,Or,qr,Gr]),_i=(0,V.useCallback)((e,t=!0)=>{let n=mS(e??hp(`home`));return r(e=>[...e,n]),t&&c(n.id),e&&!gp(e)&&Z(n.id,e),n.id},[Z]),vi=(0,V.useCallback)(e=>{for(let t of X.current.tabs)lS(t)===`files`&&n(uS(t),e)&&Z(t.id,e,!0)},[Z]),yi=(0,V.useCallback)((e,t)=>{let r=v(t);for(let i of X.current.tabs)i.listing?.entries.some(t=>n(t.fullPath,e))&&Rr(i.id,i=>{let a=i.listing;if(!a)return{};let o=a.entries.map(i=>n(i.fullPath,e)?{...i,name:r,fullPath:t}:i);return{listing:{...a,entries:o,signature:a.signature+1}}})},[Rr]),bi=(0,V.useRef)([]);(0,V.useEffect)(()=>{let e=new Set;for(let n of t){let t=n.listing?.path??n.history[n.index]??``;t&&y(t)&&e.add(i(p(t)))}let n=bi.current.filter(t=>!e.has(t));bi.current=[...e],n.length>0&&le(n)},[t]);let xi=(0,V.useCallback)((e,t=!1)=>{t?_i(hp(e)):pi(X.current.activeId,hp(e))},[_i,pi]),Ci=(0,V.useCallback)(()=>{let e=Pn.current;if(!e)return;let t=e.querySelector(`[data-sidebar-active="true"]`),n=e.querySelector(`button:not([disabled])`);(t??n)?.focus()},[]),wi=(0,V.useCallback)(e=>{let{tabs:t,activeId:n}=X.current,i=new Set(e);for(let e of t)i.has(e.id)&&e.splitWith&&i.add(e.splitWith);let a=t.filter(e=>i.has(e.id));if(a.length===0)return;let o=!1;for(let e of a)e.hidden||(o=!0,Bn.current.push(cS(e)),Bn.current.length>tS&&Bn.current.shift());o&&Hn([...Bn.current]);let s=t.filter(e=>!i.has(e.id));if(s.length===0){let e=mS();r([e]),c(e.id);return}let l=Math.max(t.findIndex(t=>t.id===e[0]),0);r(s),i.has(n)&&c(s[Math.min(l,s.length-1)].id)},[]),Ei=(0,V.useCallback)(e=>wi([e]),[wi]),Di=(0,V.useCallback)(()=>{let e=Bn.current.pop();if(!e)return;Hn([...Bn.current]);let t={...mS(e),fresh:!1};r(e=>[...e,t]),c(t.id),lS(t)===`files`&&Z(t.id,uS(t))},[Z]),Oi=(0,V.useCallback)(e=>{let t=Bn.current,n=t[e];if(!n)return;t.splice(e,1),Hn([...t]);let i={...mS(n),fresh:!1};r(e=>[...e,i]),c(i.id),lS(i)===`files`&&Z(i.id,uS(i))},[Z]),ki=(0,V.useCallback)(e=>{let t=X.current.tabs.find(t=>t.id===e);if(!t)return;let n={...mS(cS(t)),history:[...t.history],index:t.index,fresh:!1,view:t.view,pinned:t.pinned,group:t.group};r(t=>{let r=t.findIndex(t=>t.id===e);return r<0?[...t,n]:[...t.slice(0,r+1),n,...t.slice(r+1)]}),c(n.id),lS(n)===`files`&&Z(n.id,uS(n),!0)},[Z]),Ai=(e,t)=>{if(t.ctrlKey||t.metaKey)d(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n.size===0&&n.add(e),n}),f.current=e;else{if(t.shiftKey&&f.current){let t=X.current.tabs.filter(e=>!e.hidden).map(e=>e.id),n=t.indexOf(f.current),r=t.indexOf(e);if(n>=0&&r>=0){d(new Set(t.slice(Math.min(n,r),Math.max(n,r)+1))),c(e);return}}d(new Set([e])),f.current=e,c(e)}},ji=(0,V.useCallback)((e,t)=>{r(n=>{let r=new Set(e),i=n.map(e=>r.has(e.id)?{...e,pinned:t,group:t?void 0:e.group}:e);if(!t)return i;let a=i.filter(e=>r.has(e.id));if(a.length===0)return n;let o=i.filter(e=>!r.has(e.id)),s=o.reduce((e,t,n)=>t.pinned?n:e,-1);return[...o.slice(0,s+1),...a,...o.slice(s+1)]})},[]),Mi=t=>{let n={id:iS(),name:t.trim()||e(`group`),color:nS[m.length%nS.length],collapsed:!1};return h(e=>[...e,n]),n},Ni=(e,t)=>{r(n=>{let r=new Set(e),i=n.filter(e=>r.has(e.id));if(i.length===0)return n;let a=n.filter(e=>!r.has(e.id)),o=i.map(e=>({...e,group:t??void 0,pinned:!t&&e.pinned})),s=n.findIndex(e=>r.has(e.id)),c=n.slice(0,s).filter(e=>!r.has(e.id)).length,l=t?a.reduce((e,n,r)=>n.group===t?r:e,-1):-1,u=l>=0?l+1:c;return[...a.slice(0,u),...o,...a.slice(u)]})},Ii=(e,t)=>h(n=>n.map(n=>n.id===e?{...n,name:t.trim()||n.name}:n)),Li=(e,t)=>h(n=>n.map(n=>n.id===e?{...n,color:t}:n)),Ri=e=>{h(t=>t.map(t=>t.id===e?{...t,collapsed:!t.collapsed}:t))},zi=e=>{h(t=>t.filter(t=>t.id!==e)),r(t=>t.map(t=>t.group===e?{...t,group:void 0}:t))},Bi=e=>{let t=X.current.tabs.filter(t=>t.group===e);h(t=>t.filter(t=>t.id!==e)),t.length>0&&wi(t.map(e=>e.id))},Vi=e=>{let t=m.find(t=>t.id===e);if(!t)return;let n=X.current.tabs.filter(t=>t.group===e&&!t.hidden);if(n.length===0)return;let i={id:iS(),name:t.name,color:t.color,collapsed:!1},a=n.map(e=>({...mS(cS(e)),history:[...e.history],index:e.index,fresh:!1,view:e.view,group:i.id}));h(e=>[...e,i]),r(t=>{let n=t.reduce((t,n,r)=>n.group===e?r:t,-1),r=[...t];return r.splice(n+1,0,...a),r}),c(a[0].id);for(let e of a)lS(e)===`files`&&Z(e.id,uS(e),!0)},Hi=e=>{let t=m.find(t=>t.id===e);if(!t)return;let n=X.current.tabs.filter(t=>t.group===e&&!t.hidden);n.length!==0&&(w(e=>[...e,{name:t.name,color:t.color,tabs:n.map(cS)}]),h(t=>t.filter(t=>t.id!==e)),wi(n.map(e=>e.id)))},Ui=e=>{let t=C[e];if(!t)return;let n={id:iS(),name:t.name,color:t.color,collapsed:!1},i=t.tabs.map(e=>({...mS(e),fresh:!1,group:n.id}));if(i.length!==0){h(e=>[...e,n]),r(e=>[...e,...i]),w(t=>t.filter((t,n)=>n!==e)),c(i[0].id);for(let e of i){if(lS(e)!==`files`)continue;let t=uS(e);Z(e.id,t,!0),gp(t)||me(t).then(()=>_t(e=>e+1))}}},Wi=(e,t)=>{if(!C[e]||t.length===0)return;let n=new Set(t),r=X.current.tabs.filter(e=>n.has(e.id)&&!e.hidden).map(cS);r.length!==0&&(w(t=>t.map((t,n)=>n===e?{...t,tabs:[...t.tabs,...r]}:t)),wi(t))},Gi=e=>{let t={...mS(),group:e};r(n=>{let r=n.reduce((t,n,r)=>n.group===e?r:t,-1),i=[...n];return i.splice(r+1,0,t),i}),h(t=>t.map(t=>t.id===e?{...t,collapsed:!1}:t)),c(t.id)},Ki=(e,t,n=!1)=>{r(r=>{let i=r.filter(t=>t.group===e),a=r.find(e=>e.id===t);if(i.length===0||!a||a.group===e)return r;let o=r.filter(t=>t.group!==e),s=o.findIndex(e=>e.id===t);if(s<0)return r;let c=n?s+1:s;return[...o.slice(0,c),...i,...o.slice(c)]})},qi=e=>{r(t=>{let n=t.find(t=>t.id===e);return n?[...t.filter(t=>t.id!==e),n]:t})},Ji=e=>{r(t=>{let n=t.filter(t=>t.group===e);return n.length===0?t:[...t.filter(t=>t.group!==e),...n]})},Yi=e=>{let t=k;ee(null),t&&(t.kind===`rename-group`?Ii(t.group,e):Ni(t.tabs,Mi(e).id))},Qi=n=>{let r=t.filter(e=>!e.hidden),i=r.find(e=>e.id===n);if(!i)return[];let a=r.filter(e=>u.has(e.id)).map(e=>e.id),o=a.includes(n)&&a.length>1?a:[n],s=o.length>1,c=o.every(e=>r.find(t=>t.id===e)?.pinned),l=o.filter(e=>r.find(t=>t.id===e)?.group),d=[{label:e(`new_group`),icon:(0,K.jsx)(ni,{size:14}),onSelect:()=>ee({kind:`new-group`,tabs:o})},...m.map(e=>({label:e.name,icon:(0,K.jsx)(TS,{style:{background:e.color}}),checked:o.every(t=>r.find(e=>e.id===t)?.group===e.id),onSelect:()=>Ni(o,e.id)}))];l.length>0&&d.push({label:e(`remove_from_group`),icon:(0,K.jsx)(gi,{size:14}),separatorBefore:!0,onSelect:()=>Ni(o,null)}),C.forEach((t,n)=>{d.push({label:`${t.name} (${t.tabs.length})`,icon:(0,K.jsx)(ES,{$color:t.color}),onSelect:()=>Wi(n,o),...n===0?{group:e(`saved_groups`)}:{}})});let f=[];return s||f.push({label:e(`duplicate`),icon:(0,K.jsx)(ta,{size:14}),onSelect:()=>ki(i.id)}),f.push({label:s?`${e(c?`unpin_tabs`:`pin_tabs`)} (${o.length})`:i.pinned?e(`unpin_tab`):e(`pin_tab`),icon:(0,K.jsx)(si,{size:14}),onSelect:()=>ji(o,!c)}),f.push({label:e(`group`),icon:(0,K.jsx)(Xi,{size:16}),children:d,onSelect:()=>void 0}),f.push({label:s?`${e(`close_tabs`)} (${o.length})`:e(`close_tab`),icon:(0,K.jsx)(gi,{size:14}),separatorBefore:!0,danger:!0,onSelect:()=>{for(let e of o)Ei(e)}}),f},$i=(e,t,n)=>{u.has(e)||(d(new Set([e])),f.current=e),E({x:t,y:n,tab:e})},ea=t=>{let n=m.find(e=>e.id===t);return n?[{label:e(`new_tab_in_group`),icon:(0,K.jsx)(ni,{size:14}),onSelect:()=>Gi(n.id)},{label:e(`duplicate_group`),icon:(0,K.jsx)(ta,{size:14}),onSelect:()=>Vi(n.id)},{label:e(`save_group`),icon:(0,K.jsx)(Ti,{size:14}),onSelect:()=>Hi(n.id)},{label:e(`rename_group`),icon:(0,K.jsx)(Fi,{size:14}),separatorBefore:!0,onSelect:()=>ee({kind:`rename-group`,group:n.id,value:n.name})},{label:n.collapsed?e(`expand_group`):e(`collapse_group`),icon:(0,K.jsx)(ai,{size:12}),onSelect:()=>Ri(n.id)},{label:e(`color`),icon:(0,K.jsx)(ua,{size:16}),children:nS.map((t,r)=>({label:e(rS[r]),icon:(0,K.jsx)(TS,{style:{background:t}}),checked:n.color===t,onSelect:()=>Li(n.id,t)})),onSelect:()=>void 0},{label:e(`ungroup`),icon:(0,K.jsx)(gi,{size:14}),separatorBefore:!0,onSelect:()=>zi(n.id)},{label:e(`delete_group`),icon:(0,K.jsx)(mi,{size:14}),danger:!0,onSelect:()=>Bi(n.id)}]:[]},na=(0,V.useCallback)((e,t=!1)=>{t?_i(e):pi(dS(X.current),e??hp(`home`))},[pi,_i]),ra=(0,V.useCallback)(e=>{let{tabs:t,activeId:n}=X.current,r=t.filter(e=>!e.hidden);if(r.length<2)return;let i=(Math.max(r.findIndex(e=>e.id===n),0)+e+r.length)%r.length;c(r[i].id)},[]),ia=(0,V.useCallback)(()=>{let{tabs:e,activeId:t}=X.current,n=e.find(e=>e.id===t);if(!n||lS(n)!==`files`)return;let i=n.splitWith?e.find(e=>e.id===n.splitWith):void 0;if(i){r(e=>e.filter(e=>e.id!==i.id)),Rr(t,()=>({splitWith:void 0})),Qt(`primary`);return}let a=uS(n),o={...mS(a),hidden:!0};r(e=>[...e,o]),Rr(t,()=>({splitWith:o.id})),Z(o.id,a),Qt(`primary`)},[Z,Rr]),aa=(0,V.useCallback)(e=>{Lt(e),za(`yafm.preview.width`,e)},[]),oa=(0,V.useCallback)((e,t,n)=>Yt(r=>r.kind===e&&r.info?.path===t?.path&&r.info?.modified===t?.modified&&r.info?.name===t?.name&&r.note===n?r:{kind:e,info:t,note:n}),[]),sa=(0,V.useCallback)((e,t)=>oa(`gallery`,e,t),[oa]),da=(0,V.useCallback)((e,t)=>oa(`recycle`,e,t),[oa]),fa=sr?Xt===`secondary`?Vt??Rt:Rt??Vt:Rt,pa=sr&&Xt===`secondary`?vn.secondary:vn.primary,ma=J===`files`?fa:Ut.kind===J?Ut.info:null,ha=J===`files`?pa>1?b(e,pa,`k_1_item_selected`,`count_items_selected`):void 0:Ut.kind===J?Ut.note:void 0,ga=(0,V.useMemo)(()=>J===`files`&&q.listing?yS(e,q.listing):Ln,[J,q.listing,e,Ln]),_a=J===`files`?q.listing?.git??null:null,va=(0,V.useRef)(null),ya=e=>{e.preventDefault();let t=va.current?.getBoundingClientRect();if(!t)return;let n=Math.max(t.width-7,1),r=e=>{let r=Math.min(Math.max((e.clientX-t.left)/n,.2),.8);ae(r),za(`yafm.split.ratio`,r)},i=()=>{window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i)};window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i)},ba=(e,t,n)=>{t&&en({x:e.clientX,y:e.clientY,directory:t,refresh:n})},xa=(0,V.useCallback)((e,t)=>{yn(n=>n[e]===t?n:{...n,[e]:t})},[]),Sa=(0,V.useCallback)(e=>xa(`primary`,e),[xa]),Ca=(0,V.useCallback)(e=>xa(`secondary`,e),[xa]),wa=(e,t)=>{vn[e]!==0&&Sn(n=>({...n,[e]:{token:(n[e]?.token??0)+1,x:t.clientX,y:t.clientY}}))},Ta=async(e,t=!1)=>{let n=$t;if(en(null),!n)return;let r=e===null?await Ot(n.directory,t):await Mt(n.directory,e);if(!r.ok||r.path===null)return;let i=r.path;Or(),wn(e=>({directory:n.directory,path:i,token:(e?.token??0)+1})),n.refresh()},Ea=(0,V.useCallback)(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===dS(X.current));t&&t.index>0&&hi(t.id,t.history[t.index-1],t.index-1)},[hi]),Da=(0,V.useCallback)(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===dS(X.current));t&&t.index<t.history.length-1&&hi(t.id,t.history[t.index+1],t.index+1)},[hi]),Oa=(0,V.useCallback)(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===dS(X.current));t&&lS(t)===`files`&&t.listing?.parent&&na(t.listing.parent)},[na]),ka=(0,V.useRef)(null),Aa=(0,V.useCallback)(()=>{for(let e of X.current.tabs)e.listing&&Z(e.id,e.listing.path,!0)},[Z]),ja=(0,V.useCallback)(e=>{e.length!==0&&(Zn(t=>{let n=new Set(t.map(e=>e.path)),r=e.filter(e=>!n.has(e.path)&&(n.add(e.path),!0));return r.length>0?[...t,...r]:t}),rr())},[rr]),Ma=(0,V.useCallback)(async e=>{let t=await wt(e);t.length!==0&&ja(t.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory})))},[ja]),Na=(0,V.useCallback)(e=>{let t=new Set(e);Zn(e=>e.filter(e=>!t.has(e.path)))},[]),Pa=(0,V.useCallback)(async e=>{let t=Fr.current;if(!t)return;let n=await wt(e);if(n.length===0)return;let r=new Set((t.favorites??[]).map(e=>i(e.path))),a=n.filter(e=>!r.has(i(e.path))).map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}));if(a.length===0)return;let o={...t,favorites:[...t.favorites??[],...a]};ft(o),await he(o),Dt(e=>e+1)},[]),Fa=(0,V.useCallback)(async e=>{let t=Fr.current;if(!t)return;let n=new Set(e.map(i)),r=(t.favorites??[]).filter(e=>!n.has(i(e.path)));if(r.length===(t.favorites??[]).length)return;let a={...t,favorites:r};ft(a),await he(a),Dt(e=>e+1)},[]),Ia=(0,V.useCallback)(()=>Zn([]),[]),La=(0,V.useRef)(-1),Ha=(0,V.useCallback)(e=>{Wn(e.entries.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}))),Kn(e.move),e.entries.length>0&&rr()},[rr]),Wa=(0,V.useCallback)(async()=>{if(O.available)try{let e=await yt();La.current=e.sequence,Ha(e)}catch{}},[Ha]),Ga=(0,V.useCallback)(async e=>{e.length!==0&&await vt(e,!1)&&await Wa()},[Wa]),Ka=(0,V.useRef)(Xn);Ka.current=Xn;let qa=(0,V.useRef)(Jn);qa.current=Jn;let Ya=(0,V.useRef)(!1);(0,V.useEffect)(()=>{let e=H?.trayAutoShow??F().trayAutoShow,t=t=>{e&&el(t)&&(qa.current||(Ya.current=!0),rr())},n=e=>t(e.dataTransfer),r=e=>t(e.dataTransfer),i=()=>{Ya.current&&window.setTimeout(()=>{Ya.current&&Ka.current.length===0&&Yn(!1),Ya.current=!1},300)},a=()=>i(),o=()=>i(),s=e=>{e.relatedTarget===null&&i()};return window.addEventListener(`dragstart`,n),window.addEventListener(`dragenter`,r),window.addEventListener(`drop`,a),window.addEventListener(`dragend`,o),document.addEventListener(`dragleave`,s),()=>{window.removeEventListener(`dragstart`,n),window.removeEventListener(`dragenter`,r),window.removeEventListener(`drop`,a),window.removeEventListener(`dragend`,o),document.removeEventListener(`dragleave`,s)}},[rr,H?.trayAutoShow]),(0,V.useEffect)(()=>{let e=()=>nr(e=>fS(e));return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]);let Za=(0,V.useCallback)(async()=>{let e=Ka.current;if(e.length>0){let t=await wt(e.map(e=>e.path)),n=new Set(t.filter(e=>e.exists).map(e=>e.path));Zn(e=>e.filter(e=>n.has(e.path)))}await Wa()},[Wa]),Qa=(0,V.useCallback)(()=>{Za(),Nt(e=>e+1),Aa()},[Za,Aa]),$a=(0,V.useCallback)(e=>{let t=fS(e);nr(t),Va(`yafm.tray.position`,t)},[]),eo=(0,V.useCallback)(()=>{Ya.current=!1,Jn?Yn(!1):rr()},[rr,Jn]),to=(0,V.useCallback)(async(t,n,r)=>{let i=await bt(t,n,r);i.cancelled||(i.ok?(r&&Na(t),Nt(e=>e+1),Aa(),Wa()):Ja(i.error??e(`the_files_could_not_be_transferred`)))},[Aa,Wa,Na]);(0,V.useEffect)(()=>{if(!O.available)return;let e=!1,t=!1,n=!1,r=async()=>{if(e)t=!0;else{e=!0;try{let e=await Gt(),t=n&&e.some(e=>{let t=zn.current.find(t=>t.id===e.id);return!t||t.state!==e.state});zn.current=e,En(e),t&&kn(!0),n=!0}catch{}finally{e=!1,t&&(t=!1,r())}}};return r(),O.on(e=>{e.type===`app.tasks.changed`&&r()})},[]);let no=(0,V.useCallback)(()=>{Kt().then(()=>Gt().then(e=>{zn.current=e,En(e)},()=>void 0))},[]);(0,V.useEffect)(()=>{if(!O.available)return;let e=!0,t=async()=>{if(document.hasFocus())try{let t=await yt();if(!e||t.sequence===La.current)return;La.current=t.sequence,Ha(t)}catch{}},n=()=>void t(),r=window.setInterval(()=>void t(),1500);return window.addEventListener(`focus`,n),t(),()=>{e=!1,window.clearInterval(r),window.removeEventListener(`focus`,n)}},[Ha]);let ro=(0,V.useCallback)(async e=>{let t=e?await zt():await Bt();t.ok?(Nt(e=>e+1),Aa()):t.error&&!t.error.startsWith(`Nothing to`)&&Ja(t.error)},[Aa]),io=(0,V.useRef)(pr);(0,V.useEffect)(()=>{io.current!==pr&&(io.current=pr,Aa())},[pr,Aa]);let ao=(0,V.useCallback)((e,t)=>{let{tabs:n}=X.current,r=n.find(t=>t.id===e);if(!r||lS(r)!==`files`)return;let i=uS(r),a=Fr.current?.defaultView??Re(),o={mode:r.view?.mode??a.mode,iconSize:r.view?.iconSize||a.iconSize||Re().iconSize,gridSize:r.view?.gridSize||a.gridSize||Re().gridSize,sort:r.view?.sort??Re().sort,sortDescending:r.view?.sortDescending??Re().sortDescending,...t};Rr(e,()=>({view:o})),ka.current!==null&&window.clearTimeout(ka.current),ka.current=window.setTimeout(()=>{ka.current=null,ge(i,o)},250)},[Rr]),oo=(0,V.useCallback)(e=>{ao(dS(X.current),e)},[ao]),so=(0,V.useCallback)(e=>{let t=Fr.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??Re(),columns:e}};ft(n),he(n)},[]),co=(0,V.useCallback)(e=>{let t=Fr.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??Re(),showImages:e}};ft(n),he(n)},[]),lo=(0,V.useCallback)(e=>{let t=Fr.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??Re(),imageStripHeight:e}};ft(n),he(n)},[]),fo=(0,V.useCallback)((e,t,n,r)=>{let i=X.current.tabs.find(t=>t.id===e);if(!i||lS(i)!==`files`||!i.listing)return;let a=uS(i),o=r?{...i.listing.tagColors,...r}:i.listing.tagColors,s=[...new Set([...i.listing.allTags,...n,...Object.keys(o)])].sort((e,t)=>e.localeCompare(t));Rr(e,e=>e.listing?{listing:{...e.listing,tags:{...e.listing.tags,[t]:n},tagColors:o,allTags:s}}:e),Je(a,t,n,r)},[Rr]),po=(0,V.useCallback)((e,t)=>{let n=X.current.tabs.find(t=>t.id===e);if(!n)return;let r=pS(n,Fr.current?.defaultView??Re());ao(e,{sort:t,sortDescending:r.sort===t&&!r.sortDescending}),Z(e,uS(n),!0)},[ao,Z]),mo=(0,V.useCallback)((e,t,n=!1)=>{r(r=>{let i=r.findIndex(t=>t.id===e);if(i<0||e===t)return r;let a=r[i],o=r.filter((e,t)=>t!==i),s=o.findIndex(e=>e.id===t);return s<0?r:(o.splice(n?s+1:s,0,a),o)})},[]),ho=(0,V.useCallback)(()=>{se().then(fe,()=>fe([]))},[]),go=(0,V.useCallback)(e=>{w(e.savedTabGroups??[]);let t=(e.openTabs??[]).map(_p).filter(e=>e!==null);if(t.length===0)return!1;let n=new Set(e.pinnedTabs??[]),i=t.map((t,r)=>e.restoreTabs||n.has(r));if(!i.some(Boolean))return!1;let a=t.map((e,t)=>t).filter(e=>i[e]),o=a.map(e=>({...mS(t[e]),fresh:!1,pinned:n.has(e)})),s=new Map(a.map((e,t)=>[e,t])),l=[];for(let t of e.tabGroups??[]){let e=t.tabs.map(e=>s.get(e)).filter(e=>e!==void 0&&!o[e].pinned);if(e.length!==0){l.push({id:t.id,name:t.name,color:t.color,collapsed:t.collapsed});for(let n of e)o[n]={...o[n],group:t.id}}}r(o),h(l);let u=Math.min(Math.max(s.get(e.activeTab??0)??0,0),o.length-1),d=o[u].group;if(d&&l.some(e=>e.id===d&&e.collapsed)){let e=o.findIndex(e=>!e.group||!l.some(t=>t.id===e.group&&t.collapsed));e>=0&&(u=e)}c(o[u].id);let f=o[u];return(lS(f)===`files`?Z(f.id,uS(f),!0):Promise.resolve()).then(()=>{for(let e of o)e!==f&&lS(e)===`files`&&Z(e.id,uS(e),!0)}),!0},[Z]),_o=(0,V.useCallback)(e=>{let t=Lr.current;if(Lr.current=[],t.length===0)return;let n=t.filter(e=>!$x.has(e));for(let e of t)n.includes(e)||eS(e);if(n.length===0)return;let{tabs:r}=X.current;if(!e&&r.length===1&&r[0].fresh){pi(r[0].id,n[0]),eS(n[0]);for(let e of n.slice(1))_i(e),eS(e);return}let i=n.map(e=>{let t=_i(e);return eS(e),t}).at(-1);i&&setTimeout(()=>c(i),0)},[_i,pi]),vo=(0,V.useCallback)(()=>{I().then(e=>{ft(e),dt(e.recentLimit);let t=tn(e.shortcuts);St(t),an(nn(t,`openInNewTab`)),Dt(e=>e+1),Ir.current||(Ir.current=!0,_o(go(e)))},()=>{dt(10),Ir.current=!0,_o(!1)})},[_o,go]),yo=(0,V.useCallback)(()=>{pe().then(ct,()=>ct([]))},[]),bo=(0,V.useCallback)(()=>{oe().then(be,()=>be([]))},[]),xo=t.filter(e=>!e.hidden),So=xo.map(cS),wo=Math.max(xo.findIndex(e=>e.id===o),0),To=xo.map((e,t)=>e.pinned?t:-1).filter(e=>e>=0),Do=m.map(e=>({id:e.id,name:e.name,color:e.color,collapsed:e.collapsed,tabs:xo.map((t,n)=>t.group===e.id?n:-1).filter(e=>e>=0)})).filter(e=>e.tabs.length>0),Oo=JSON.stringify([So,wo,To,Do,C]);(0,V.useEffect)(()=>{if(!H)return;let e=(H.pinnedTabs?.length??0)>0||(H.tabGroups?.length??0)>0||(H.savedTabGroups?.length??0)>0;if(!H.restoreTabs&&!e&&To.length===0&&Do.length===0&&C.length===0)return;let t=setTimeout(()=>void ve(So,wo,To,Do,C),700);return()=>clearTimeout(t)},[Oo,H?.restoreTabs]),(0,V.useEffect)(()=>{let{tabs:e,activeId:t}=X.current,n=e.find(e=>e.id===t);n&&n.fresh&&lS(n)===`files`&&Z(n.id,uS(n),!0),ho(),vo(),bo(),M().then(Ce,()=>Ce(null))},[Z,ho,vo,bo]),(0,V.useEffect)(()=>{if(te().then(L,()=>L(null)),O.available)return O.on(e=>{let t=e;t.type===`update.checked`&&t.data&&L(t.data)})},[]),(0,V.useEffect)(()=>{if(O.available)return O.on(t=>{let n=t;switch(n.type){case`share.pair.request`:n.data?.requestId&&n.data.code&&re({requestId:n.data.requestId,deviceName:n.data.deviceName??``,code:n.data.code});break;case`share.pair.code`:n.data?.code&&Ja(e(`pairing_code_code`,{code:n.data.code}));break;case`share.pair.result`:n.data?.ok===!1&&Ja(n.data.error??e(`pairing_failed`))}})},[e]),(0,V.useEffect)(()=>{let e=setInterval(bo,3e4);return()=>clearInterval(e)},[bo]),(0,V.useEffect)(()=>{J===`home`&&(yo(),bo())},[J,q.id,yo,bo]),(0,V.useEffect)(()=>{if(O.available)return O.on(e=>{let t=e;if(t.type!==`fs.archive.encrypted`||typeof t.data?.path!=`string`)return;let n=t.data.path;Ie(n).then(e=>{Object.keys(e).length!==0&&(xS(Ur.current,n,e),r(t=>t.some(e=>e.listing?.path===n)?t.map(t=>{if(t.listing?.path!==n)return t;let r=!1,i=t.listing.entries.map(t=>t.isEncrypted||e[t.name]!==!0?t:(r=!0,{...t,isEncrypted:!0}));return r?{...t,listing:{...t.listing,entries:i}}:t}):t))},()=>void 0)})},[]),(0,V.useEffect)(()=>{if(!O.available)return;let e=O.on(e=>{let t=e;if(t.type===`app.resume`){window.setTimeout(()=>O.send({type:`app.ready`}),200);return}if(t.type!==`app.navigate`||typeof t.data?.path!=`string`)return;let n=t.data.path,{tabs:r}=X.current,i=t.data.startup===!0;i&&$x.has(n)?eS(n):i&&!Ir.current?Lr.current.includes(n)||Lr.current.push(n):(i&&r.length===1&&r[0].fresh?pi(r[0].id,n):gp(n)?pi(dS(X.current),n):_i(n),i&&eS(n))});return O.send({type:`app.ready`}),e},[pi,_i]),(0,V.useEffect)(()=>{if(O.available)return O.on(e=>{let t=e;if(t.type!==`fs.measure`||typeof t.data?.path!=`string`)return;let n=t.data.path;Me(n).then(({sizes:e,counts:t})=>{Object.keys(e).length>0&&(bS(Vr.current,n,e),r(t=>t.some(e=>e.listing?.path===n)?t.map(t=>t.listing?.path===n?{...t,listing:{...t.listing,folderSizes:{...t.listing.folderSizes,...e}}}:t):t)),Object.keys(t).length>0&&(bS(Hr.current,n,t),r(e=>e.some(e=>e.listing?.path===n)?e.map(e=>e.listing?.path===n?{...e,listing:{...e.listing,counts:{...e.listing.counts,...t}}}:e):e))},()=>void 0)})},[]),(0,V.useEffect)(()=>{let e=e=>{if(dn(e.target))return;if(e.key===`BrowserBack`){e.preventDefault(),Ea();return}if(e.key===`BrowserForward`){e.preventDefault(),Da();return}if(e.key===`Escape`&&z.open){e.preventDefault(),Or();return}let t=sn(e);if(G(U,`closeTab`,t)&&(e.preventDefault(),Ei(dS(X.current))),G(U,`newTab`,t)&&(e.preventDefault(),_i()),G(U,`reopenTab`,t)&&(e.preventDefault(),Di()),G(U,`goBack`,t)&&(e.preventDefault(),Ea()),G(U,`goForward`,t)&&(e.preventDefault(),Da()),G(U,`goUp`,t)&&(e.preventDefault(),Oa()),G(U,`find`,t)&&(e.preventDefault(),J===`files`?kr():Ar()),G(U,`location`,t)&&(e.preventDefault(),At(e=>e+1)),G(U,`home`,t)){e.preventDefault();let t=de.find(e=>e.kind===`home`)?.path;t&&na(t)}G(U,`iconsView`,t)&&(e.preventDefault(),J===`files`&&oo({mode:`grid`})),G(U,`detailsView`,t)&&(e.preventDefault(),J===`files`&&oo({mode:`list`})),G(U,`nextTab`,t)&&(e.preventDefault(),ra(1)),G(U,`previousTab`,t)&&(e.preventDefault(),ra(-1)),G(U,`hidden`,t)&&(e.preventDefault(),ue().then(()=>{Nt(e=>e+1),Aa()})),G(U,`undo`,t)&&(e.preventDefault(),ro(!0)),G(U,`redo`,t)&&(e.preventDefault(),ro(!1)),G(U,`statusCenter`,t)&&(e.preventDefault(),Nn(null),kn(e=>!e)),G(U,`historyPanel`,t)&&(e.preventDefault(),kn(!1),Nn(e=>e===`history`?null:`history`)),G(U,`sharePanel`,t)&&(e.preventDefault(),kn(!1),Nn(e=>e===`share`?null:`share`)),G(U,`closedTabsPanel`,t)&&(e.preventDefault(),kn(!1),Nn(e=>e===`closedTabs`?null:`closedTabs`)),G(U,`viewMenu`,t)&&(e.preventDefault(),J===`files`&&(kn(!1),Nn(e=>e===`view`?null:`view`))),G(U,`fileTray`,t)&&(e.preventDefault(),eo()),G(U,`detailsPanel`,t)&&(e.preventDefault(),(J===`files`||J===`recycle`||J===`gallery`)&&Ft(e=>!e)),G(U,`overview`,t)&&(e.preventDefault(),Nn(null),kn(!1),xi(`home`)),G(U,`recycleBin`,t)&&(e.preventDefault(),Nn(null),kn(!1),xi(`recycle`)),G(U,`gallery`,t)&&(e.preventDefault(),Nn(null),kn(!1),xi(`gallery`)),G(U,`settings`,t)&&(e.preventDefault(),Nn(null),kn(!1),xi(`settings`)),G(U,`sidebar`,t)&&(e.preventDefault(),Ci()),G(U,`splitView`,t)?(e.preventDefault(),ia()):Object.keys(U).some(e=>e!==`openInNewTab`&&G(U,e,t))||J!==`files`||e.key.length!==1||e.key===` `||e.ctrlKey||e.altKey||e.metaKey||(e.preventDefault(),Nr(e.key))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[U,J,z.open,Ei,Di,_i,Ea,Da,Oa,kr,Ar,Or,Nr,oo,ra,na,de,Aa,ro,ia,xi,Ci,eo]),(0,V.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Ea()):(e.button===4||e.button===9)&&(e.preventDefault(),Da())},t=e=>{(e.button===3||e.button===4||e.button===8||e.button===9)&&e.preventDefault()};return window.addEventListener(`mousedown`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`auxclick`,t),()=>{window.removeEventListener(`mousedown`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`auxclick`,t)}},[Ea,Da]),(0,V.useEffect)(()=>{if(O.available)return O.on(e=>{let t=e;if(t.type===`app.navigation`)switch(t.data?.direction){case`back`:Ea();break;case`forward`:Da()}})},[Ea,Da]);let ko=(0,V.useMemo)(()=>{let e=new Set;for(let n of t){if(lS(n)!==`files`)continue;let t=uS(n);if(t&&!Il(t)){if(y(t)){let n=gS(p(t));n&&e.add(n)}else e.add(t)}}return[...e]},[t]),Ao=ko.join(`\0`);(0,V.useEffect)(()=>{O.available&&O.send({type:`fs.watch`,payload:{paths:ko,owner:`app`}})},[Ao,o]);let jo=lS(ur)===`files`?uS(ur):``;(0,V.useEffect)(()=>{O.available&&O.send({type:`fs.focus`,payload:{path:jo||null}})},[jo]),(0,V.useEffect)(()=>{if(O.available)return O.on(e=>{let t=e;if(t.type!==`fs.changed`||typeof t.data?.path!=`string`)return;let r=t.data.path,i=X.current.tabs.filter(e=>lS(e)===`files`&&n(uS(e),r)),a=X.current.tabs.filter(e=>{let t=uS(e);return lS(e)===`files`&&t.length>0&&y(t)&&n(p(t),r)});if(i.length!==0||a.length!==0){Le(r);for(let e of a){let t=X.current.tabs.find(t=>t.id===e.id),i=t?uS(t):``;t&&lS(t)===`files`&&!t.loading&&y(i)&&n(p(i),r)&&Z(e.id,i,!0)}i.length!==0&&qe(r,!1,pr).then(e=>{let t=t=>Gr({...e,folderSizes:{...t?.folderSizes??{},...e.folderSizes},counts:{...t?.counts??{},...e.counts}});for(let r of i){let i=X.current.tabs.find(e=>e.id===r.id);i&&lS(i)===`files`&&n(uS(i),e.path)&&(i.loading?window.setTimeout(()=>{let i=X.current.tabs.find(e=>e.id===r.id);i&&!i.loading&&lS(i)===`files`&&n(uS(i),e.path)&&Rr(r.id,()=>({listing:t(i.listing??void 0)}))},300):Rr(r.id,()=>({listing:t(i.listing??void 0)})))}},()=>void 0)}})},[pr,Z,Rr,Gr]);let Mo=q.index>0,No=q.index<q.history.length-1,Po=(e,t)=>{let r=pS(e,dr),i=e.listing?.path??e.history[e.index]??``,a=y(i),o=a&&x(i);return(0,K.jsx)(yu,{platform:xe?.platform,confirmDelete:H?.confirmDelete??F().confirmDelete,cutPaths:qn,previewVideoAudio:H?.previewVideoAudio??F().previewVideoAudio,previewVideoAutoplay:H?.previewVideoAutoplay??F().previewVideoAutoplay,showDetails:!1,onPreviewInfo:t?W:Ht,onActivate:()=>Qt(t?`primary`:`secondary`),enableShortcuts:(!sr||(t?Xt===`primary`:Xt===`secondary`))&&(!a||o),error:e.error,find:e.id===ur.id?{...z,currentPath:Sr<0?null:xr[Sr]}:void 0,selectMatchesToken:e.id===ur.id?Ke:0,imageStripHeight:_r,listing:e.listing,loading:e.loading,onImageStripHeight:lo,readOnly:a&&!o||Il(e.listing?.path??``),onOpen:(t,n)=>{n?_i(t):Z(e.id,t)},onOpenFile:(t,n)=>{Il(t)?Vl(t).catch(e=>void Ja(hS(e))):S(t)?H?.archiveHandler??F().archiveHandler?n?_i(t):Z(e.id,t):Ne(t):y(t)?(async()=>{let e=await ye(t,ot.current,vS(t));if(!e.path&&Ae(e.error)){let n=p(t),r=R(n);r&&ze(n);let i=await Xa(n,!!r);i&&(ke(n,i),e=await ye(t,ot.current,i))}e.path?Ne(e.path):e.error&&Ja(e.error)})():Ne(t)},onRefresh:()=>{let t=e.listing?.path;t&&vi(t)},onLoadMore:()=>void Q(e.id),onLoadRest:()=>void Xr(e.id),onEnsureComplete:()=>void ti(e.id),selectAllToken:e.id===ur.id?Zr:0,onRename:yi,onSelectionCountChange:t?Sa:Ca,onSetTags:(t,n,r)=>fo(e.id,t,n,r),selectionMenuRequest:t?bn.primary:bn.secondary,onSort:t=>po(e.id,t),onPaste:Qa,onClipboardChanged:()=>void Wa(),onTransfer:to,onAddToTray:e=>void Ma(e),onAddFavorite:e=>void Pa(e),onRemoveFavorite:e=>void Fa(e),favoritePaths:mt,onExtractArchive:(e,t)=>void Uo(e,t),onOpenAsArchive:e=>void Ho(e),onAddToStartMenu:(e,t,n)=>void Vo(e,t,n),openOnSingleClick:H?.openOnSingleClick??F().openOnSingleClick,pendingRename:Cn&&t===(Xt===`primary`)&&n(Cn.directory,e.listing?.path??``)?Cn.path:null,pendingRenameToken:Cn?.token??0,refreshToken:jt,shortcuts:U,showCheckboxes:H?.showCheckboxes??F().showCheckboxes,showImages:gr,view:r})},Fo=z.open&&(0,K.jsx)(Kg,{current:Sr,focusToken:He,matchCase:z.matchCase,mode:z.mode,onClose:Or,onMatchCase:()=>Be(e=>({...e,matchCase:!e.matchCase})),onMode:()=>Be(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Pr(1),onPrevious:()=>Pr(-1),onQuery:e=>Be(t=>({...t,query:e})),onRegex:()=>Be(e=>({...e,regex:!e.regex})),query:z.query,regex:z.regex,total:xr.length,onSelectMatches:xr.length>0?()=>Ye(e=>e+1):void 0}),Io=J===`files`&&y(ar),Lo=Io&&x(ar),Ro=Io&&q.listing?.archiveEncrypted===!0,Bo=async(t,n,r=!1)=>{let i=p(t),a=await Oe(i,n,ot.current,vS(i),r);if(!a.ok&&Ae(a.error)){let e=R(i);e&&ze(i);let t=await Xa(i,!!e);t&&(ke(i,t),a=await Oe(i,n,ot.current,t,r))}a.ok?(vi(n),Se(),Z(q.id,n,!0)):Ja(`${e(`could_not_extract_the_archive`)}${a.error?`\n${a.error}`:``}`)},Vo=async(t,n,r)=>{let i=await xt(t,n,r);i.ok?r&&!i.pinned&&Ja(i.error??e(`the_shortcut_was_added_but_windows_did_not_pin_it`)):Ja(i.error??e(`could_not_add_the_shortcut`))},Ho=async t=>{await We(t)?(a(t),Z(q.id,t)):Ja(e(`this_file_could_not_be_opened_as_an_archive`))},Uo=async(e,t)=>{let r=p(e),i=gS(r);if(!i)return;let a=t.endsWith(`-delete`),o=a?t.slice(0,-7):t;if(o===`choose`){let e=await Ua(i);e&&await Bo(r,e);return}let s=o===`named`;if(o===`auto`){let e=n(r,ar)?q.listing?.entries??[]:(await qe(r,!1,!1,ot.current,vS(r))).entries;s=!(e.length===1&&e[0].isDirectory)}let c=i.includes(`\\`)?`\\`:`/`,l=s?`${i.replace(/[\\/]+$/,``)}${c}${_S(r)}`:i;await Bo(r,l,a)},Wo=async e=>{Io&&await Uo(ar,e)},Go=async()=>{Io&&await Uo(ar,`choose`)},Ko=(0,K.jsxs)(kS,{children:[(0,K.jsx)(AS,{"data-shortcut":ln(U.goBack),disabled:!Mo,onClick:e=>{q.index>0&&on(e)?_i(q.history[q.index-1]):Ea()},onContextMenu:e=>{q.index<=0||(e.preventDefault(),pn({x:e.clientX,y:e.clientY,tab:q,direction:`back`}))},title:e(`back`),type:`button`,children:(0,K.jsx)(ri,{})}),(0,K.jsx)(AS,{"data-shortcut":ln(U.goForward),disabled:!No,onClick:e=>{q.index<q.history.length-1&&on(e)?_i(q.history[q.index+1]):Da()},onContextMenu:e=>{q.index>=q.history.length-1||(e.preventDefault(),pn({x:e.clientX,y:e.clientY,tab:q,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,K.jsx)(ii,{})}),(0,K.jsx)(AS,{"data-shortcut":ln(U.goUp),disabled:J!==`files`||!or,onClick:e=>{or&&(on(e)?_i(or):na(or))},title:e(`up_one_level`),type:`button`,children:(0,K.jsx)(ei,{})}),(0,K.jsx)($g,{focusToken:kt,icon:vr,label:J===`files`?void 0:e(dp[J]),onContextMenu:J===`files`?(e,t,n)=>hn({x:t,y:n,path:e}):void 0,onNavigate:na,path:J===`files`?ar:ir}),J===`files`&&(!Io||Lo)&&(0,K.jsx)(AS,{onClick:e=>ba(e,ar,()=>void Z(q.id,ar,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,K.jsx)(ni,{})}),(0,K.jsx)(AS,{"data-shortcut":ln(U.find),onClick:()=>J===`files`?kr():Ar(),title:e(`search`),type:`button`,children:(0,K.jsx)($r,{})}),vn.primary>0&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(Bx,{}),(0,K.jsx)(AS,{onClick:e=>wa(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,K.jsx)(ca,{})})]}),(0,K.jsx)(`span`,{ref:In,style:{display:`contents`}}),Io&&(0,K.jsxs)(jS,{children:[(0,K.jsx)(Bx,{}),Ro&&(0,K.jsxs)(MS,{title:e(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,K.jsx)(la,{size:12}),e(`encrypted`)]}),(0,K.jsx)(AS,{onClick:()=>void Go(),onContextMenu:e=>{e.preventDefault(),cn({x:e.clientX,y:e.clientY})},title:e(`extract_archive`),type:`button`,children:(0,K.jsx)(Ti,{})}),(0,K.jsx)(Eo,{icon:(0,K.jsx)(Zi,{size:15}),onChange:e=>{let t=Number(e);at(t),ot.current=t,Io&&Z(q.id,ar,!0)},options:sS.map(t=>({...t,label:e(t.label)})),tooltip:`${e(`archive_encoding`)}: ${e(sS.find(e=>e.value===String(it))?.label??`auto`)}`,value:String(it)})]})]}),qo=Xe.open?{...Xe,index:et}:null,Jo=t=>{let n=gp(t);return n?e(dp[n]):jn(hr,t,yp(t)||e(`files`))};return(0,K.jsx)(On,{value:hr,children:(0,K.jsxs)(CS,{$rounded:De,children:[(0,K.jsx)(Jp,{settings:H,theme:pt}),(0,K.jsx)(zb,{activeId:q.id,closedTabs:Vn,groups:m.map(e=>({...e,count:xo.filter(t=>t.group===e.id).length})),selectedTabs:u,onClose:Ei,onGroupContextMenu:(e,t,n)=>E({x:t,y:n,group:e}),onNewTab:()=>_i(),onReorder:mo,onReorderGroup:Ki,onReorderGroupToEnd:Ji,onReorderToEnd:qi,savedGroups:C.map(e=>({name:e.name,color:e.color,count:e.tabs.length})),onRestoreSavedGroup:Ui,onOpenHistory:e=>xi(`history`,e),onRestoreClosed:Oi,onTabContextMenu:$i,onTabSelect:Ai,onToggleGroup:Ri,onTransferToTab:to,onSelect:c,onViewChange:oo,onColumns:so,onShowImages:co,showImages:gr,tasks:Tn,onClearTasks:no,activityOpen:Dn,onActivityOpenChange:kn,panel:Mn,onPanelChange:Nn,trayCount:Xn.length+Un.length,trayVisible:Jn,onToggleTray:eo,split:sr,canSplit:J===`files`,onToggleSplit:ia,details:Pt,canDetails:J===`files`||J===`recycle`||J===`gallery`,onToggleDetails:()=>Ft(e=>!e),currentFolder:J===`files`&&!Il(ar)?ar:``,shortcuts:U,view:fr,tabs:t.filter(e=>!e.hidden).map(n=>{let r=lS(n),i=uS(n),a=n.splitWith?t.find(e=>e.id===n.splitWith):void 0,o=a?uS(a):``;return{id:n.id,kind:r,path:a?`${i}  |  ${o}`:i,place:r===`files`?An(hr,i):void 0,archive:r===`files`&&y(i),split:!!a,pinned:n.pinned,groupId:n.group,title:r===`files`?jn(hr,i,v(i)||e(`files`)):e(dp[r]),partner:a?{title:jn(hr,o,v(o)||e(`files`)),place:An(hr,o)}:void 0}})}),(0,K.jsxs)(wS,{children:[(0,K.jsx)(h_,{activeKind:J,asideRef:Pn,currentPath:J===`files`?ir:``,drives:_e,historyVersion:ht,onNavigate:na,onOpenView:xi,homePath:de.find(e=>e.kind===`home`)?.path??``,places:de,recent:st,recentLimit:lt,version:Ct}),(0,K.jsxs)(DS,{ref:Cr,children:[(0,K.jsxs)(RS,{children:[(0,K.jsxs)(zS,{children:[J!==`files`&&Ko,(0,K.jsx)(OS,{children:(0,K.jsxs)(V.Suspense,{fallback:null,children:[J!==`files`&&Xe.open&&(0,K.jsx)(Kg,{current:et,focusToken:Qe,matchCase:Xe.matchCase,mode:Xe.mode,onClose:jr,onMatchCase:()=>Ze(e=>({...e,matchCase:!e.matchCase})),onMode:()=>Ze(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Mr(1),onPrevious:()=>Mr(-1),onQuery:e=>Ze(t=>({...t,query:e})),onRegex:()=>Ze(e=>({...e,regex:!e.regex})),placeholder:e(`search`),query:Xe.query,regex:Xe.regex,total:nt,onSelectMatches:J===`gallery`||J===`recycle`?()=>Ye(e=>e+1):void 0}),J===`files`?sr&&Y?(0,K.jsxs)(PS,{ref:va,children:[(0,K.jsxs)(FS,{style:{flex:ie},children:[(0,K.jsxs)(NS,{$active:Xt===`primary`,onPointerDown:()=>Qt(`primary`),children:[(0,K.jsx)(AS,{"data-shortcut":ln(U.goBack),disabled:!Mo,onClick:e=>{let t=q.index-1;t<0||(on(e)?_i(q.history[t]):hi(q.id,q.history[t],t))},onContextMenu:e=>{q.index<=0||(e.preventDefault(),pn({x:e.clientX,y:e.clientY,tab:q,direction:`back`}))},title:e(`back`),type:`button`,children:(0,K.jsx)(ri,{})}),(0,K.jsx)(AS,{"data-shortcut":ln(U.goForward),disabled:!No,onClick:e=>{let t=q.index+1;t>=q.history.length||(on(e)?_i(q.history[t]):hi(q.id,q.history[t],t))},onContextMenu:e=>{q.index>=q.history.length-1||(e.preventDefault(),pn({x:e.clientX,y:e.clientY,tab:q,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,K.jsx)(ii,{})}),(0,K.jsx)(AS,{"data-shortcut":ln(U.goUp),disabled:!or,onClick:e=>{or&&(on(e)?_i(or):Z(q.id,or))},title:e(`up_one_level`),type:`button`,children:(0,K.jsx)(ei,{})}),(0,K.jsx)($g,{focusToken:Xt===`primary`?kt:void 0,onContextMenu:(e,t,n)=>hn({x:t,y:n,path:e}),onNavigate:(e,t)=>t?_i(e):void Z(q.id,e),path:ar}),(0,K.jsx)(AS,{onClick:e=>ba(e,ar,()=>void Z(q.id,ar,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,K.jsx)(ni,{})}),(0,K.jsx)(AS,{"data-shortcut":ln(U.find),onClick:kr,title:e(`search`),type:`button`,children:(0,K.jsx)($r,{})}),vn.primary>0&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(Bx,{}),(0,K.jsx)(AS,{onClick:e=>wa(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,K.jsx)(ca,{})})]})]}),Po(q,!0),Xt===`primary`&&Fo]}),(0,K.jsx)(IS,{onDoubleClick:()=>ae(.5),onPointerDown:ya,title:e(`drag_to_resize_double_click_to_reset`)}),(0,K.jsxs)(FS,{$enter:!0,style:{flex:1-ie},children:[(0,K.jsxs)(NS,{$active:Xt===`secondary`,onPointerDown:()=>Qt(`secondary`),children:[(0,K.jsx)(AS,{"data-shortcut":ln(U.goBack),disabled:Y.index<=0,onClick:e=>{let t=Y.index-1;t<0||(on(e)?_i(Y.history[t]):hi(Y.id,Y.history[t],t))},onContextMenu:e=>{Y.index<=0||(e.preventDefault(),pn({x:e.clientX,y:e.clientY,tab:Y,direction:`back`}))},title:e(`back`),type:`button`,children:(0,K.jsx)(ri,{})}),(0,K.jsx)(AS,{"data-shortcut":ln(U.goForward),disabled:Y.index>=Y.history.length-1,onClick:e=>{let t=Y.index+1;t>=Y.history.length||(on(e)?_i(Y.history[t]):hi(Y.id,Y.history[t],t))},onContextMenu:e=>{Y.index>=Y.history.length-1||(e.preventDefault(),pn({x:e.clientX,y:e.clientY,tab:Y,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,K.jsx)(ii,{})}),(0,K.jsx)(AS,{"data-shortcut":ln(U.goUp),disabled:!lr,onClick:e=>{lr&&(on(e)?_i(lr):Z(Y.id,lr))},title:e(`up_one_level`),type:`button`,children:(0,K.jsx)(ei,{})}),(0,K.jsx)($g,{focusToken:Xt===`secondary`?kt:void 0,onContextMenu:(e,t,n)=>hn({x:t,y:n,path:e}),onNavigate:(e,t)=>t?_i(e):void Z(Y.id,e),path:cr}),(0,K.jsx)(AS,{onClick:e=>ba(e,cr,()=>void Z(Y.id,cr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,K.jsx)(ni,{})}),(0,K.jsx)(AS,{"data-shortcut":ln(U.find),onClick:kr,title:e(`search`),type:`button`,children:(0,K.jsx)($r,{})}),vn.secondary>0&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(Bx,{}),(0,K.jsx)(AS,{onClick:e=>wa(`secondary`,e),title:e(`selection_menu`),type:`button`,children:(0,K.jsx)(ca,{})})]})]}),Po(Y,!1),Xt===`secondary`&&Fo]})]}):(0,K.jsxs)(K.Fragment,{children:[Ko,(0,K.jsxs)(LS,{children:[Po(q,!0),Fo]})]}):J===`home`?(0,K.jsx)(qx,{platform:xe?.platform,drives:_e,find:qo,historyVersion:ht,onSearchMatches:rt,homePath:de.find(e=>e.kind===`home`)?.path??``,onDrivesChanged:bo,onHistoryChanged:()=>_t(e=>e+1),onAddToTray:e=>void Ma(e),onAddFavorite:e=>void Pa(e),onRemoveFavorite:e=>void Fa(e),favoritePaths:mt,onExtractArchive:(e,t)=>void Uo(e,t),onOpenAsArchive:e=>void Ho(e),onAddToStartMenu:(e,t,n)=>void Vo(e,t,n),settingsVersion:Ct,theme:pt,onOpen:na,onLayoutChanged:vo,onPlacesChanged:fe,onRecentCleared:yo,places:de,recent:st,recentLimit:lt,visibilityVersion:jt}):J===`settings`?(0,K.jsx)(Jx,{appInfo:xe,find:qo,focusSection:Te,onSearchMatches:rt,onSettingsChanged:vo}):J===`gallery`?(0,K.jsx)(Yx,{platform:xe?.platform,toolbarSlot:Fn,onStatusChange:Rn,confirmDelete:H?.confirmDelete??F().confirmDelete,find:qo,onSearchMatches:rt,openOnSingleClick:H?.openOnSingleClick??F().openOnSingleClick,onAddToTray:e=>void Ma(e),onAddFavorite:e=>void Pa(e),onRemoveFavorite:e=>void Fa(e),favoritePaths:mt,onExtractArchive:(e,t)=>void Uo(e,t),onOpenAsArchive:e=>void Ho(e),onAddToStartMenu:(e,t,n)=>void Vo(e,t,n),shortcuts:U,showCheckboxes:H?.showCheckboxes??F().showCheckboxes,selectMatchesToken:Ke,onPreviewChange:sa,view:fr}):J===`history`?(0,K.jsx)(Zx,{onOpen:(e,t)=>t?_i(e):na(e),onStatusChange:Rn,toolbarSlot:Fn}):(0,K.jsx)(Xx,{find:qo,toolbarSlot:Fn,onStatusChange:Rn,onOpenLocation:na,onShowDetails:()=>Ft(!0),platform:xe?.platform,selectMatchesToken:Ke,onPreviewChange:da})]})},J)]}),(J===`files`||J===`gallery`||J===`recycle`)&&(0,K.jsx)(bs,{emptyNote:e(`nothing_selected`),info:ma,onWidth:aa,open:Pt,selectionNote:ha,videoAudio:H?.previewVideoAudio??F().previewVideoAudio,videoAutoplay:H?.previewVideoAutoplay??F().previewVideoAutoplay,width:It})]}),(0,K.jsxs)(WS,{children:[(0,K.jsx)(`span`,{children:ga}),xe?(0,K.jsxs)(BS,{children:[(0,K.jsx)(Qf,{}),_a&&(0,K.jsx)(uf,{git:_a}),(0,K.jsxs)(`span`,{children:[`v`,xe.version,` · `,xe.platform]}),xe.debug&&(0,K.jsx)(US,{children:`debug`}),we?.available&&(0,K.jsxs)(VS,{onClick:e=>{Ee(`updates`),xi(`settings`,on(e))},title:e(`version_version_is_available`,{version:we.latest}),type:`button`,children:[(0,K.jsx)(HS,{}),e(`update_available`)]})]}):(0,K.jsxs)(BS,{children:[_a&&(0,K.jsx)(uf,{git:_a}),(0,K.jsx)(`span`,{children:e(`browser_preview`)})]})]})]})]}),(0,K.jsx)(ol,{clipboardItems:Un,clipboardMove:Gn,currentDirectory:J===`files`?ir:``,items:Xn,onAdd:e=>void Ma(e),onClear:Ia,onClose:()=>Yn(!1),onCopyToClipboard:e=>void Ga(e),onPosition:$a,onRemove:Na,onTransfer:to,position:tr,visible:Jn}),$t&&(0,K.jsx)(Co,{creationOnly:!0,directory:$t.directory,menu:{x:$t.x,y:$t.y,paths:[],background:!0},onClose:()=>en(null),onCreateFile:e=>void Ta(e),onCreateFolder:e=>void Ta(null,e),shortcuts:U}),mn&&(0,K.jsx)(Co,{allowCompression:!0,directory:gS(mn.path)??mn.path,menu:{x:mn.x,y:mn.y,paths:[mn.path]},onAddToTray:e=>void Ma(e),onAddFavorite:e=>void Pa(e),onRemoveFavorite:e=>void Fa(e),favoritePaths:mt,onExtractArchive:(e,t)=>void Uo(e,t),onOpenAsArchive:e=>void Ho(e),onAddToStartMenu:(e,t,n)=>void Vo(e,t,n),onArchiveCreated:e=>{e&&vi(gS(mn.path)??mn.path)},onClose:()=>hn(null),onCompressTo:(e,t)=>_n({paths:e,name:t}),onCopy:(e,t)=>void vt(e,t),onDelete:e=>void Et(e,!1).then(()=>vi(gS(mn.path)??mn.path)),onOpen:(e,t)=>t?_i(e):void Z(q.id,e),onOpenFile:e=>void Ne(e),onPaste:e=>void Tt(e).then(t=>{t.ok&&vi(e)}),onRefresh:()=>vi(mn.path),shortcuts:U,target:{path:mn.path,isDirectory:!0}}),gn&&(0,K.jsx)(zo,{initialDirectory:gS(mn?.path??ar)??ar,initialName:gn.name,onCancel:()=>_n(null),onCompress:async e=>{let t=await Wt(gn.paths,e);return!t.ok&&t.error&&Ja(t.error),t.ok}}),un&&(0,K.jsx)(uo,{items:[{label:Jo(un.tab.history[un.tab.index]??``),icon:(0,K.jsx)(vp,{location:un.tab.history[un.tab.index]??``}),tooltip:un.tab.history[un.tab.index]??``,disabled:!0,onSelect:()=>void 0},...un.tab.history.map((e,t)=>({path:e,index:t})).filter(({index:e})=>un.direction===`back`?e<un.tab.index:e>un.tab.index).sort((e,t)=>un.direction===`back`?t.index-e.index:e.index-t.index).slice(0,24).map(({path:e,index:t})=>({label:Jo(e),icon:(0,K.jsx)(vp,{location:e}),tooltip:e,onSelect:()=>{let n=un.tab;pn(null),hi(n.id,e,t)}}))],onClose:()=>pn(null),x:un.x,y:un.y}),T&&`tab`in T&&(0,K.jsx)(uo,{items:Qi(T.tab),onClose:()=>E(null),x:T.x,y:T.y}),T&&`group`in T&&(0,K.jsx)(uo,{items:ea(T.group),onClose:()=>E(null),x:T.x,y:T.y}),k&&(0,K.jsx)(_m,{confirmLabel:e(`ok`),initial:k.kind===`rename-group`?k.value:e(`group`),onCancel:()=>ee(null),onConfirm:Yi,title:k.kind===`rename-group`?e(`rename_group`):e(`new_group`)}),rn&&(0,K.jsx)(uo,{items:[{label:e(`extract_here`),onSelect:()=>void Wo(`here`)},{label:e(`extract_to_a_folder_named_after_the_archive`),onSelect:()=>void Wo(`named`)},{label:e(`auto_extract_to_the_current_folder`),onSelect:()=>void Wo(`auto`)},{label:e(`extract_here_and_delete`),separatorBefore:!0,onSelect:()=>void Wo(`here-delete`)},{label:e(`extract_to_a_folder_and_delete_archive`),onSelect:()=>void Wo(`named-delete`)},{label:e(`auto_extract_and_delete_archive`),onSelect:()=>void Wo(`auto-delete`)}],onClose:()=>cn(null),x:rn.x,y:rn.y}),Qn&&(0,K.jsx)($p,{action:Qn.prompt.action,delaySeconds:Qn.prompt.delaySeconds,hits:Qn.prompt.hits,onCancel:()=>{Qn.resolve(!1),$n(null)},onConfirm:()=>{Qn.resolve(!0),$n(null)},permanent:Qn.prompt.permanent},Qn.id),(0,K.jsx)(Tm,{}),(0,K.jsx)(Ig,{}),(0,K.jsx)(Fg,{}),je&&(0,K.jsx)(Im,{request:je}),Pe&&(0,K.jsx)(sg,{conflicts:Pe.conflicts,move:Pe.move,defaultAction:H?.conflictDefaultAction??F().conflictDefaultAction,remember:H?.conflictRememberChoice??F().conflictRememberChoice,onResolve:e=>{Pe.resolve(e),Fe(null)}}),j&&(0,K.jsx)(Cx,{code:j.code,deviceName:j.deviceName,onAccept:()=>{Nl(j.requestId,!0),re(null)},onReject:()=>{Nl(j.requestId,!1),re(null)}}),(0,K.jsx)(mx,{}),(0,K.jsx)(A,{})]})})}var CS=j.div`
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
`,wS=j.div`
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
`,TS=j.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--text-muted);
`,ES=j.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
    background: transparent;
`,DS=j.main`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    margin-left: 56px;
`,OS=j.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    ${je}
`,kS=j.header`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,AS=zx,jS=j.div`
    display: flex;
    align-items: center;
    gap: 7px;
    margin-left: auto;
`,MS=j.span`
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
`,NS=j.div`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.07)`:`rgba(var(--bg-rgb), 0.58)`};
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    transition: background 140ms ease;
`,PS=j.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,FS=j.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
    ${({$enter:e})=>e?Fe:``}
`,IS=j.div`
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
`,LS=j.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,RS=j.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,zS=j.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,BS=j.span`
    display: inline-flex;
    align-items: center;
    gap: 10px;
`,VS=j.button`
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
`,HS=j.span`
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.22);
`,US=j.span`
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
`,WS=j.footer`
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
`;async function GS(){return O.available?await O.request(`picker.request`,void 0,5e3):null}document.documentElement.dataset.theme=re()?`dark`:`light`;var KS=typeof CSS<`u`&&(CSS.supports(`backdrop-filter`,`blur(1px)`)||CSS.supports(`-webkit-backdrop-filter`,`blur(1px)`));document.documentElement.classList.toggle(`backdrop-blur`,KS),window.addEventListener(`pagehide`,La);var qS=document.getElementById(`root`),JS=new URLSearchParams(window.location.search).get(`picker`),YS=JS===`folder`||JS===`file`||JS===`save`?(0,V.lazy)(()=>Kx(()=>import(`./PickerWindow-rqCxSJ8-.js`).then(e=>({default:e.PickerWindow})),__vite__mapDeps([10,1,2,3,4,7,0,5]))):null,XS=YS===null?Promise.resolve(null):GS().catch(()=>null);if(qS){let e=e=>{Na(),(0,Ye.createRoot)(qS).render((0,K.jsx)(V.StrictMode,{children:(0,K.jsx)(ee,{children:YS===null?(0,K.jsx)(SS,{}):(0,K.jsx)(V.Suspense,{fallback:null,children:(0,K.jsx)(YS,{defaultExtension:e?.defaultExtension??``,extensions:e?.extensions??[],types:e?.types??``,typeIndex:e?.typeIndex??0,initial:e?.initial??``,initialName:e?.initialName??``,lastExtension:e?.lastExtension??``,mode:JS===`folder`?`folder`:`file`,multiple:e?.multiple??!1,save:JS===`save`})})})}))};Promise.all([de().catch(()=>null),XS]).then(([t,n])=>{t!==null&&(Xt(t.shortcuts),l(t.timeFormat,t.timeFormatPattern)),e(n)})}export{Co as $,An as $t,Gl as A,li as At,ql as B,Fi as Bt,vp as C,at as Cn,ha as Ct,tu as D,Oi as Dt,uu as E,Xr as Et,Kl as F,la as Ft,zc as G,ti as Gt,Pl as H,si as Ht,Ml as I,ca as It,Qs as J,ia as Jt,yc as K,$r as Kt,jl as L,Pi as Lt,Yl as M,fa as Mt,Al as N,ga as Nt,ou as O,oi as Ot,Ul as P,ci as Pt,Eo as Q,Ci as Qt,Jl as R,Xi as Rt,Dp as S,nt as Sn,Qr as St,yu as T,Zr as Tt,Rl as U,aa as Ut,Xl as V,zi as Vt,Zc as W,ni as Wt,Zs as X,mi as Xt,Ws as Y,da as Yt,Ys as Z,ma as Zt,Ap as _,et as _n,di as _t,Sx as a,sn as an,Ba as at,Pp as b,it as bn,ki as bt,h_ as c,tn as cn,ba as ct,Fg as d,en as dn,ri as dt,kn as en,uo as et,sg as f,on as fn,ii as ft,qp as g,Ot as gn,ai as gt,$p as h,Mt as hn,hi as ht,yx as i,mn as in,Ua as it,Hl as j,pa as jt,cu as k,Zi as kt,$g as l,Qt as ln,yi as lt,Tm as m,wt as mn,qi as mt,zx as n,pn as nn,Ja as nt,Sb as o,Zt as on,Va as ot,Mm as p,vt as pn,ei as pt,uc as q,Yi as qt,Bx as r,xn as rn,Wa as rt,bb as s,cn as sn,ka as st,Kx as t,fn as tn,lo as tt,Kg as u,$t as un,Ti as ut,kp as v,Ze as vn,ta as vt,bp as w,Qe as wn,_i as wt,Fp as x,$e as xn,Ri as xt,jp as y,tt as yn,gi as yt,Wl as z,ua as zt};