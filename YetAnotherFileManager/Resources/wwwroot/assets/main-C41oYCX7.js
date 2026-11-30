const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/OverviewView-Dmet6nlv.js","assets/dist-Ct-XC0S-.js","assets/ConfirmDialog-Dai1wQMM.js","assets/theme-C8KR5QIf.js","assets/theme--y6MTsAR.css","assets/textSearch-CDmGJtEZ.js","assets/SettingsView-BaaDI3Vg.js","assets/GalleryView-BMCSPg11.js","assets/RecycleView-CYG-cRn4.js","assets/HistoryView-DxACu9mJ.js","assets/PickerWindow-LA02VMeD.js"])))=>i.map(i=>d[i]);
import{C as e,D as t,E as n,O as r,S as i,T as a,_ as o,a as s,b as c,c as l,f as u,h as d,k as f,l as p,m,p as h,r as g,s as _,u as v,v as y,w as b,x,y as S}from"./theme-C8KR5QIf.js";import{A as C,C as w,N as T,O as E,S as D,T as O,_ as k,b as ee,g as A,i as te,k as j,m as ne,p as re,r as M,u as ie,v as N,y as ae}from"./dist-Ct-XC0S-.js";import{C as oe,D as se,E as ce,F as le,H as ue,J as de,M as fe,O as pe,P as me,Q as he,R as ge,S as P,U as _e,W as F,Y as I,Z as ve,_ as ye,_t as be,a as xe,at as Se,b as Ce,c as we,ct as L,dt as Te,et as Ee,ft as De,g as Oe,gt as ke,ht as Ae,i as je,it as Me,j as Ne,lt as Pe,mt as Fe,n as Ie,nt as Le,o as R,ot as Re,p as ze,pt as Be,r as Ve,s as He,st as Ue,t as We,ut as Ge,v as Ke,vt as qe,w as Je,x as Ye,z as Xe}from"./ConfirmDialog-Dai1wQMM.js";var z=T(C(),1),Ze=r(),Qe=new Map,$e=new Map,et=new Set,tt=new Set,nt=new Map;async function rt(e){if(O.available){if(et.has(e))tt.add(e);else{et.add(e);try{let t=$e.get(e)??0,n=await O.request(`app.ping.pending`,{type:e,since:t});$e.set(e,n.version??t);for(let t of n.items??[]){let n;try{n=JSON.parse(t.json)}catch{continue}for(let t of[...Qe.get(e)??[]])try{t(n)}catch{}}}catch{}finally{et.delete(e),tt.delete(e)&&rt(e)}}}}function it(e,t){let n=Qe.get(e);n||(n=new Set,Qe.set(e,n));let r=e=>t(e);return n.add(r),!nt.has(e)&&O.available&&nt.set(e,O.on(t=>{t.type===e&&rt(e)})),n.size===1&&rt(e),()=>{n.delete(r),n.size>0||(Qe.delete(e),nt.get(e)?.(),nt.delete(e))}}var at={managed:0,private:0,workingSet:0,available:0};async function ot(){return O.available?await O.request(`app.memory`):at}async function st(){return O.available?await O.request(`app.memory.trim`):at}async function ct(){O.available&&await O.request(`app.openCrashDumps`)}var lt={registered:!1,pathMatches:!1,registeredPath:null};async function ut(){return O.available?await O.request(`app.scheme`):lt}async function dt(e){return O.available?await O.request(`app.scheme.set`,{enabled:e}):lt}var ft={supported:!1,mode:`none`,active:!1,error:null};async function pt(){return O.available?await O.request(`app.startup`):ft}async function B(e){return O.available?await O.request(`app.startup.set`,{mode:e}):ft}var mt=null,ht=new Set;function gt(e){mt=e,ht.forEach(e=>e(mt))}function _t(){mt=null,ht.forEach(e=>e(null))}function vt(){let[e,t]=(0,z.useState)(mt);return(0,z.useEffect)(()=>(ht.add(t),()=>{ht.delete(t)}),[]),e}async function yt(e){return O.available?(await O.request(`fs.operation.properties.info`,{paths:[e]}))?.[0]??null:null}async function V(e){return O.available?await O.request(`fs.operation.properties.hash`,{path:e}):null}async function bt(e){return O.available?await O.request(`fs.operation.properties.edit`,e):{ok:!1,error:null}}async function xt(e){return O.available?await O.request(`fs.operation.properties.details`,{path:e}):null}async function St(e){return O.available?(await O.request(`fs.operation.properties.details.set`,e))?.ok!==!1:!1}var Ct=null;function wt(e){Ct=e}function Tt(e,t){return e.length===0||!Ct?Promise.resolve([]):new Promise(n=>Ct?.({conflicts:e,move:t,resolve:n}))}async function Et(e,t=!1){return!O.available||e.length===0?!1:(await O.request(t?`fs.clipboard.cut`:`fs.clipboard.copy`,{paths:e})).ok}async function Dt(){return O.available?(await O.request(`fs.clipboard.hasFiles`)).hasFiles:!1}async function Ot(){return O.available?await O.request(`fs.clipboard.files`):{entries:[],move:!1,sequence:0}}async function kt(e,t,n,r){if(!O.available||e.length===0)return{ok:!1,error:`nothing_to_transfer`,created:[]};if(!r){let i=await jt(e,t,n);if(i.length>0){let e=await Tt(i,n);if(e===null)return{ok:!1,error:null,created:[],cancelled:!0};r=e}}return await Mt({action:n?`move`:`write`},i=>O.request(`fs.operation.transfer`,{paths:e,target:t,move:n,decisions:r??null,confirm:i}),e=>({ok:e.ok,error:e.error,created:e.created}),()=>({ok:!1,error:null,created:[],cancelled:!0}))}async function At(e,t,n){return O.available?await O.request(`fs.shell.startMenu`,{path:e,scope:t,pin:n}):{ok:!1,path:null,pinned:!1,error:null}}async function jt(e,t,n){return!O.available||e.length===0?[]:(await O.request(`fs.operation.transfer.conflicts`,{paths:e,target:t,move:n})).conflicts??[]}async function Mt(e,t,n,r){let i=await t();for(let n=0;n<2&&i.required&&i.token&&i.protected?.length;n++){if(!await be({hits:i.protected,delaySeconds:i.delaySeconds??5,action:e.action,permanent:e.permanent}))return r();i=await t(i.token)}return n(i)}async function Nt(e){return!O.available||e.length===0?[]:(await O.request(`fs.paths.info`,{paths:e})).entries}async function Pt(e,t=!1,n){if(!O.available)return{ok:!1,created:[]};if(!n){let t=await Ot(),r=t.entries.filter(e=>e.exists).map(e=>e.path);if(r.length>0){let i=await jt(r,e,t.move);if(i.length>0){let e=await Tt(i,t.move);if(e===null)return{ok:!1,created:[],cancelled:!0};n=e}}}return await Mt({action:t?`move`:`write`},t=>O.request(`fs.clipboard.paste`,{directory:e,decisions:n??null,confirm:t}),e=>({ok:e.ok,created:e.created??[]}),()=>({ok:!1,created:[],cancelled:!0}))}async function Ft(e,t=!1,n=!1){if(!O.available||e.length===0)return{ok:!1,error:null};let r=await O.request(`fs.operation.delete`,{paths:e,permanent:t,runningConfirmed:n}),i=!1;for(let a=0;a<2&&r.required&&r.token&&r.protected?.length;a++){if(!await be({hits:r.protected,delaySeconds:r.delaySeconds??5,action:`delete`,permanent:t})){i=!0;break}r=await O.request(`fs.operation.delete`,{paths:e,permanent:t,runningConfirmed:n,confirm:r.token})}return i?{...r,ok:!1,cancelled:!0}:r}async function It(e,t){return O.available?await Mt({action:`rename`},n=>O.request(`fs.operation.rename`,{path:e,name:t,confirm:n}),e=>({ok:e.ok,path:e.path,error:e.error}),()=>({ok:!1,path:null,error:null,cancelled:!0})):{ok:!1,path:null,error:`Renaming needs the desktop app.`}}async function Lt(e,t=!1){return O.available?await O.request(`fs.operation.newFolder`,{directory:e,caseSensitive:t}):{ok:!1,path:null,error:`Creating folders needs the desktop app.`}}async function H(e){if(!O.available)return null;let t=await O.request(`fs.caseSensitive.get`,{path:e});return t.ok?t.enabled:null}async function Rt(e,t){return O.available?await O.request(`fs.caseSensitive.set`,{path:e,enabled:t}):{ok:!1,enabled:t,error:`Case-sensitive folders need the desktop app.`}}async function zt(e,t,n){return O.available?await O.request(`fs.link.create`,{kind:e,source:t,link:n}):{ok:!1,link:null,error:`Creating links needs the desktop app.`}}async function Bt(e,t){return O.available?await O.request(`fs.operation.newFile`,{directory:e,extension:t}):{ok:!1,path:null,error:`Creating files needs the desktop app.`}}async function Vt(e){if(!O.available||e.length===0)return;let t=await O.request(`fs.operation.properties`,{paths:e});!t.system&&t.items?.length&&gt({items:t.items,canUseSystemSheet:!!t.canUseSystemSheet})}async function Ht(e){O.available&&e.length!==0&&await O.request(`fs.operation.systemProperties`,{paths:e})}async function Ut(e){return!O.available||e.length===0?{ok:!1,error:null}:await O.request(`fs.share`,{paths:e})}async function Wt(e){O.available&&await O.request(`fs.operation.openWith`,{path:e})}async function Gt(e){O.available&&await O.request(`fs.operation.terminal`,{path:e})}async function Kt(e){return O.available?await O.request(`fs.openWith.programs`,{path:e}):{recommended:[],other:[]}}async function qt(e,t){return O.available?(await O.request(`fs.openWith.program`,{filePath:e,programPath:t})).ok:!1}async function Jt(){return O.available?await O.request(`fs.history.undo`):{ok:!1,error:`Undo needs the desktop app.`,paths:[]}}async function Yt(){return O.available?await O.request(`fs.history.redo`):{ok:!1,error:`Redo needs the desktop app.`,paths:[]}}async function Xt(e){O.available&&await O.request(`fs.operation.showInExplorer`,{path:e})}async function Zt(e){return!O.available||e.length===0?{verbs:[],safe:!0}:await O.request(`shell.verbs`,{paths:e})}async function Qt(e,t,n,r){O.available&&e.length!==0&&await O.request(`shell.invoke`,{paths:e,safe:t,verb:n,offset:r})}async function $t(e,t){return!O.available||e.length===0?{ok:!1,path:null,error:`Compressing needs the desktop app.`}:await O.request(`fs.operation.compress`,{...t,paths:e})}async function en(){return O.available?(await O.request(`app.tasks`)).tasks:[]}async function tn(){O.available&&await O.request(`app.tasks.clear`)}async function nn(e,t){return O.available?(await O.request(`app.tasks.start`,{kind:e,label:t})).id??null:null}async function rn(e,t=null){O.available&&e&&await O.request(`app.tasks.finish`,{id:e,failed:t!==null,error:t})}var an={};function on(e){let t={};for(let[n,r]of Object.entries(e??{}))t[n]=cn(r);an=t,pn=fn(an,`openInNewTab`)}function sn(){return{...an}}function cn(e){return(e??``).split(`|`).map(e=>e.trim()).filter(Boolean)}function ln(e){return e.join(`|`)}function un(e){let t={};for(let[n,r]of Object.entries(e))t[n]=ln(r);return t}function dn(e){let t={...an};for(let[n,r]of Object.entries(e??{}))n in t&&(t[n]=cn(r));return t}function U(e,t,n){return e[t]?.includes(n)??!1}function fn(e,t){return e[t]?.[0]??``}var pn=``;function mn(e){pn=e.trim()}function hn(e){let t=pn.split(`+`).filter(Boolean);return t.length!==0&&t.every(t=>t===`ctrl`?e.ctrlKey:t===`alt`?e.altKey:t===`shift`&&e.shiftKey)}function gn(e){let t=[];e.ctrlKey&&t.push(`ctrl`),e.altKey&&t.push(`alt`),e.shiftKey&&t.push(`shift`),e.metaKey&&t.push(`meta`);let n=e.key.toLowerCase();return n!==`control`&&n!==`alt`&&n!==`shift`&&n!==`meta`&&t.push(n===` `?`space`:n),t.join(`+`)}function _n(e){return e.split(`+`).filter(Boolean).map(e=>vn[e]??(e.length===1?e.toUpperCase():e.charAt(0).toUpperCase()+e.slice(1))).join(` + `)}function W(e){return(e??[]).filter(Boolean).map(_n).join(` / `)}var vn={arrowleft:`←`,arrowright:`→`,arrowup:`↑`,arrowdown:`↓`,backspace:`Backspace`,delete:`delete`,enter:`Enter`,escape:`Esc`,space:`Space`,tab:`Tab`};function yn(e){return e instanceof HTMLElement?e.isContentEditable||[`INPUT`,`TEXTAREA`,`SELECT`].includes(e.tagName):!1}var bn={open:!1,query:``,mode:`dim`,matchCase:!1,regex:!1},xn={query:``,mode:`dim`,matchCase:!1,regex:!1,currentPath:null};function Sn(e,t){if(t.query.length===0)return[];if(!t.regex){let n=t.matchCase?e:e.toLowerCase(),r=Tn(t),i=[],a=0;for(;;){let e=n.indexOf(r,a);if(e<0)break;i.push([e,e+r.length]),a=e+Math.max(r.length,1)}return i.length>0?i:null}let n=On(t);if(n===null)return null;let r=[];for(let t of e.matchAll(n))t[0].length!==0&&t.index!==void 0&&r.push([t.index,t.index+t[0].length]);return r.length>0?r:null}var Cn=`\0`,wn=``;function Tn(e){return e.query!==Cn&&(Cn=e.query,wn=e.query.toLowerCase()),wn}var En=`\0`,Dn=null;function On(e){let t=`${e.matchCase?`1`:`0`}\0${e.query}`;if(t===En)return Dn;En=t;try{Dn=new RegExp(e.query,e.matchCase?`g`:`gi`)}catch{Dn=null}return Dn}function kn(e,t){return Sn(e,t)!==null}var An=[{kind:`image`,label:`images`},{kind:`video`,label:`videos`},{kind:`document`,label:`documents`},{kind:`audio`,label:`audio`},{kind:`design`,label:`design_files`}],jn={image:new Set([`.jpg`,`.jpeg`,`.png`,`.gif`,`.webp`,`.bmp`,`.avif`,`.heic`,`.heif`,`.tif`,`.tiff`,`.svg`,`.ico`,`.tga`,`.dds`,`.hdr`,`.exr`,`.pcx`,`.dib`,`.jxl`,`.jpe`,`.jfif`,`.apng`]),video:new Set([`.mp4`,`.m4v`,`.mov`,`.wmv`,`.avi`,`.mkv`,`.webm`,`.mpg`,`.mpeg`,`.3gp`,`.3g2`,`.ts`,`.m2ts`,`.mts`,`.flv`,`.ogv`,`.asf`,`.vob`,`.rm`,`.rmvb`]),document:new Set([`.pdf`,`.xps`,`.oxps`,`.doc`,`.docx`,`.xls`,`.xlsx`,`.ppt`,`.pptx`,`.odt`,`.ods`,`.odp`]),audio:new Set([`.mp3`,`.m4a`,`.aac`,`.flac`,`.wav`,`.ogg`,`.oga`,`.opus`,`.wma`]),design:new Set([`.psd`,`.psb`,`.ai`,`.eps`])};function Mn(e){let t=Pn(e);for(let{kind:e}of An)if(jn[e].has(t))return e;return null}function Nn(e){return Mn(e)!==null}function Pn(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t).toLowerCase():``}var Fn=(0,z.createContext)({places:{},useIcons:!1}),In=Fn.Provider;function Ln(){return(0,z.useContext)(Fn)}function Rn(e,t){return e.places[i(t)]}function zn(e,t,n){return Rn(e,t)?.name||n}var G=w(),Bn=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M3 10.5 12 3l9 7.5`}),(0,G.jsx)(`path`,{d:`M5.5 9.5V21h13V9.5`}),(0,G.jsx)(`path`,{d:`M9.5 21v-6h5v6`})]}),Vn=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,G.jsx)(`path`,{d:`M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2.5h7.5A2.5 2.5 0 0 1 21 10v7.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z`})}),Hn=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M6 3h8l4 4v14H6z`}),(0,G.jsx)(`path`,{d:`M14 3v4h4`})]}),Un=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{height:7,rx:2,width:18,x:3,y:5}),(0,G.jsx)(`rect`,{height:7,rx:2,width:18,x:3,y:12}),(0,G.jsx)(`path`,{d:`M7 8.5h.01M7 15.5h.01`})]}),Wn=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`circle`,{cx:11,cy:11,r:7}),(0,G.jsx)(`path`,{d:`m20 20-3.5-3.5`})]}),Gn=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M12 19V5`}),(0,G.jsx)(`path`,{d:`m5 12 7-7 7 7`})]}),Kn=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M20 11a8 8 0 1 0-2.3 5.7`}),(0,G.jsx)(`path`,{d:`M20 4v7h-7`})]}),qn=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M12 5v14`}),(0,G.jsx)(`path`,{d:`M5 12h14`})]}),Jn=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M19 12H5`}),(0,G.jsx)(`path`,{d:`m12 19-7-7 7-7`})]}),Yn=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M5 12h14`}),(0,G.jsx)(`path`,{d:`m12 5 7 7-7 7`})]}),Xn=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`currentColor`,...e,children:(0,G.jsx)(`path`,{d:`M9.2 4.6 19.8 12 9.2 19.4z`})}),Zn=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`circle`,{cx:12,cy:12,r:3.2}),(0,G.jsx)(`path`,{d:`M19.5 13.6a7.6 7.6 0 0 0 0-3.2l1.7-1.3-1.9-3.3-2 .8a7.6 7.6 0 0 0-2.8-1.6L14.2 3h-3.8l-.3 2a7.6 7.6 0 0 0-2.8 1.6l-2-.8-1.9 3.3 1.7 1.3a7.6 7.6 0 0 0 0 3.2l-1.7 1.3 1.9 3.3 2-.8a7.6 7.6 0 0 0 2.8 1.6l.3 2h3.8l.3-2a7.6 7.6 0 0 0 2.8-1.6l2 .8 1.9-3.3z`})]}),Qn=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M9 3h6l-1 6 3 3H7l3-3z`}),(0,G.jsx)(`path`,{d:`M12 12v8`})]}),$n=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M8.5 6h11M8.5 12h11M8.5 18h11`}),(0,G.jsx)(`path`,{d:`M4 6h.01M4 12h.01M4 18h.01`})]}),er=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{x:3.5,y:3.5,width:7,height:7,rx:1.5}),(0,G.jsx)(`rect`,{x:13.5,y:3.5,width:7,height:7,rx:1.5}),(0,G.jsx)(`rect`,{x:3.5,y:13.5,width:7,height:7,rx:1.5}),(0,G.jsx)(`rect`,{x:13.5,y:13.5,width:7,height:7,rx:1.5})]}),tr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`circle`,{cx:12,cy:12,r:8.5}),(0,G.jsx)(`path`,{d:`M12 7.6V12l3.1 2`})]}),nr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{x:3.2,y:5,width:17.6,height:14,rx:2.4}),(0,G.jsx)(`path`,{d:`M8.4 9.8h5a3.1 3.1 0 0 1 0 6.2H8.2`}),(0,G.jsx)(`path`,{d:`M10.4 7.5 7.8 9.8l2.6 2.3`})]}),rr=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,G.jsx)(`path`,{d:`M3 12h3.8l2.3-5.5 3.8 11 2.3-5.5H21`})}),ir=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M4 7h16`}),(0,G.jsx)(`path`,{d:`M9 7V4.5h6V7`}),(0,G.jsx)(`path`,{d:`M6.5 7l1 13h9l1-13`}),(0,G.jsx)(`path`,{d:`M10 11v6M14 11v6`})]}),ar=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,G.jsx)(`path`,{d:`m5 12.5 4.5 4.5L19 6.5`})}),K=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,G.jsx)(`path`,{d:`m6 6 12 12M18 6 6 18`})}),q=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 128 128`,...e,children:[(0,G.jsxs)(`defs`,{children:[(0,G.jsxs)(`linearGradient`,{id:`yafm-icon-bg`,x1:0,x2:1,y1:0,y2:1,children:[(0,G.jsx)(`stop`,{offset:0,stopColor:`#4a7bf7`}),(0,G.jsx)(`stop`,{offset:1,stopColor:`#8b5cf6`})]}),(0,G.jsxs)(`linearGradient`,{id:`yafm-icon-line`,x1:0,x2:1,y1:0,y2:0,children:[(0,G.jsx)(`stop`,{offset:0,stopColor:`#6366f1`}),(0,G.jsx)(`stop`,{offset:1,stopColor:`#8b5cf6`})]})]}),(0,G.jsx)(`rect`,{fill:`url(#yafm-icon-bg)`,height:128,rx:30,width:128}),(0,G.jsx)(`path`,{d:`M34 46a9 9 0 0 1 9-9h18a9 9 0 0 1 9 9v6H34z`,fill:`#dbeafe`,opacity:.9}),(0,G.jsx)(`rect`,{fill:`#f8fafc`,height:44,rx:12,width:68,x:30,y:52}),(0,G.jsx)(`rect`,{fill:`url(#yafm-icon-line)`,height:7,rx:3.5,width:32,x:43,y:70})]}),or=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M6 3h9l4 4v14H6z`}),(0,G.jsx)(`path`,{d:`M15 3v4h4`}),(0,G.jsx)(`path`,{d:`M9 12h7M9 15h7M9 18h4`})]}),sr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`m8 8-4 4 4 4`}),(0,G.jsx)(`path`,{d:`m16 8 4 4-4 4`}),(0,G.jsx)(`path`,{d:`m13 5-2 14`})]}),J=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{height:16,rx:2.5,width:18,x:3,y:4}),(0,G.jsx)(`circle`,{cx:8.5,cy:9.5,r:1.4}),(0,G.jsx)(`path`,{d:`m4 17 5-5 4 4 3-3 4 4`})]}),cr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{height:14,rx:2.5,width:14,x:3,y:5}),(0,G.jsx)(`path`,{d:`m17 10 4-2.5v9L17 14z`})]}),lr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M9 17V6l10-2v10`}),(0,G.jsx)(`circle`,{cx:6.5,cy:17.5,r:2.5}),(0,G.jsx)(`circle`,{cx:16.5,cy:15.5,r:2.5})]}),ur=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{height:16,rx:2.5,width:16,x:4,y:4}),(0,G.jsx)(`path`,{d:`M12 4v3M12 10v2M12 15v2`})]}),dr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M6 3h9l4 4v14H6z`}),(0,G.jsx)(`path`,{d:`M15 3v4h4`}),(0,G.jsx)(`path`,{d:`M9 17v-5h1.5a1.5 1.5 0 0 1 0 3H9`})]}),fr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{height:16,rx:3,width:16,x:4,y:4}),(0,G.jsx)(`path`,{d:`m9 9 3 3-3 3M14 15h3`})]}),pr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M6 20 12 4l6 16`}),(0,G.jsx)(`path`,{d:`M8.5 14h7`})]}),mr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`ellipse`,{cx:12,cy:6.5,rx:7,ry:2.8}),(0,G.jsx)(`path`,{d:`M5 6.5v5c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8v-5`}),(0,G.jsx)(`path`,{d:`M5 11.5v5c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8v-5`})]}),hr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M6 3h8l4 4v14H6z`}),(0,G.jsx)(`path`,{d:`M9 12h6M9 15h6`})]}),gr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{height:16,rx:2.5,width:16,x:4,y:4}),(0,G.jsx)(`path`,{d:`M4 9h16M4 15h16M10 4v16`})]}),_r=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{height:11,rx:2,width:16,x:4,y:4}),(0,G.jsx)(`path`,{d:`M12 15v4M8.5 21l3.5-3 3.5 3`})]}),vr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M6 3h9l4 4v14H6z`}),(0,G.jsx)(`path`,{d:`M15 3v4h4`}),(0,G.jsx)(`path`,{d:`M9 12h6M9 15h6M9 18h3`})]}),yr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{height:7,rx:1.6,width:7,x:3.5,y:3.5}),(0,G.jsx)(`rect`,{height:7,rx:1.6,width:7,x:13.5,y:3.5}),(0,G.jsx)(`rect`,{height:7,rx:1.6,width:7,x:3.5,y:13.5}),(0,G.jsx)(`rect`,{height:7,rx:1.6,width:7,x:13.5,y:13.5})]}),br=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M4 20h4L20 8l-4-4L4 16z`}),(0,G.jsx)(`path`,{d:`m14 6 4 4`})]}),xr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{x:3.5,y:4,width:17,height:11.5,rx:2}),(0,G.jsx)(`path`,{d:`M8.5 20h7M12 15.5V20`})]}),Sr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2.5h7.5A2.5 2.5 0 0 1 21 10v7.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z`}),(0,G.jsx)(`path`,{d:`M8 12.5h8M8 15.5h5`})]}),Cr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M12 4v10`}),(0,G.jsx)(`path`,{d:`m8 10.5 4 4 4-4`}),(0,G.jsx)(`path`,{d:`M4.5 19.5h15`})]}),wr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{height:16,rx:2.5,width:18,x:3,y:4}),(0,G.jsx)(`circle`,{cx:8.5,cy:9.5,r:1.4}),(0,G.jsx)(`path`,{d:`m4 17 5-5 4 4 3-3 4 4`})]}),Tr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M9 17V6l10-2v10`}),(0,G.jsx)(`circle`,{cx:6.5,cy:17.5,r:2.5}),(0,G.jsx)(`circle`,{cx:16.5,cy:15.5,r:2.5})]}),Er=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{height:14,rx:2.5,width:14,x:3,y:5}),(0,G.jsx)(`path`,{d:`m17 10 4-2.5v9L17 14z`})]}),Dr=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,G.jsx)(`path`,{d:`m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z`})}),Or=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M4 5.5c2.5-1.1 5.2-.9 8 1v14c-2.8-1.9-5.5-2.1-8-1z`}),(0,G.jsx)(`path`,{d:`M20 5.5c-2.5-1.1-5.2-.9-8 1v14c2.8-1.9 5.5-2.1 8-1z`})]}),kr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{x:3.5,y:7.5,width:17,height:12,rx:2}),(0,G.jsx)(`path`,{d:`M9 7.5V5.8C9 4.8 9.8 4 10.8 4h2.4c1 0 1.8.8 1.8 1.8v1.7`}),(0,G.jsx)(`path`,{d:`M3.5 12.5c2.6 1.2 5.4 1.8 8.5 1.8s5.9-.6 8.5-1.8`})]}),Ar=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,G.jsx)(`path`,{d:`M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z`})}),jr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M7.5 8h9A4.5 4.5 0 0 1 21 12.5v.6a3.4 3.4 0 0 1-5.9 2.3L13.6 14h-3.2l-1.5 1.4A3.4 3.4 0 0 1 3 13.1v-.6A4.5 4.5 0 0 1 7.5 8z`}),(0,G.jsx)(`path`,{d:`M7.5 10.8v2.4M6.3 12h2.4`}),(0,G.jsx)(`circle`,{cx:16,cy:11.4,r:.7,fill:`currentColor`,stroke:`none`}),(0,G.jsx)(`circle`,{cx:17.6,cy:13,r:.7,fill:`currentColor`,stroke:`none`})]}),Mr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M4 8.5A1.5 1.5 0 0 1 5.5 7h2.1l1.2-2h6.4l1.2 2h2.1A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z`}),(0,G.jsx)(`circle`,{cx:12,cy:12.8,r:3.2})]}),Nr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{x:3.5,y:4.5,width:17,height:15,rx:2}),(0,G.jsx)(`path`,{d:`m7.2 9.8 2.6 2.4-2.6 2.4M12.8 15h4`})]}),Pr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{x:4,y:4,width:16,height:6.4,rx:1.4}),(0,G.jsx)(`rect`,{x:4,y:13.6,width:16,height:6.4,rx:1.4}),(0,G.jsx)(`path`,{d:`M7.6 7.2h.01M7.6 16.8h.01`})]}),Fr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`m12 3 8 4.3v9.4L12 21l-8-4.3V7.3z`}),(0,G.jsx)(`path`,{d:`m4 7.3 8 4.4 8-4.4M12 11.7V21`})]}),Ir=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`circle`,{cx:12,cy:12,r:8.5}),(0,G.jsx)(`path`,{d:`M3.5 12h17`}),(0,G.jsx)(`path`,{d:`M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.2-3.6-8.5S9.6 5.9 12 3.5z`})]}),Y=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,G.jsx)(`path`,{d:`M12 20.3S4 15.6 4 10.6a4.3 4.3 0 0 1 8-2.2 4.3 4.3 0 0 1 8 2.2c0 5-8 9.7-8 9.7z`})}),Lr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z`}),(0,G.jsx)(`path`,{d:`M8.5 10.5h7`})]}),Rr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,...e,children:[(0,G.jsx)(`rect`,{x:2.5,y:4.5,width:19,height:15,rx:2.5,fill:`none`,stroke:`currentColor`,strokeWidth:1.6}),(0,G.jsx)(`text`,{x:12,y:15.6,textAnchor:`middle`,fontFamily:`Segoe UI, Arial, sans-serif`,fontSize:8.5,fontWeight:700,fill:`currentColor`,stroke:`none`,children:`Aa
    `})]}),zr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{x:8,y:8,width:12,height:12,rx:2}),(0,G.jsx)(`path`,{d:`M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2`})]}),Br=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`circle`,{cx:6,cy:6,r:2.5}),(0,G.jsx)(`circle`,{cx:6,cy:18,r:2.5}),(0,G.jsx)(`path`,{d:`M8 7.5 20 17M8 16.5 20 7`})]}),Vr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M9 4h6l1 2h3v14H5V6h3z`}),(0,G.jsx)(`path`,{d:`M9 12h6M9 16h6`})]}),Hr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M12 16V4`}),(0,G.jsx)(`path`,{d:`m7 9 5-5 5 5`}),(0,G.jsx)(`path`,{d:`M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5`})]}),Ur=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,G.jsx)(`path`,{d:`M8 5.5v13l10-6.5z`})}),Wr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{x:3,y:4,width:18,height:16,rx:2}),(0,G.jsx)(`path`,{d:`M12 4v16`})]}),Gr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{x:3,y:4,width:18,height:16,rx:2}),(0,G.jsx)(`path`,{d:`M15 4v16`})]}),Kr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`currentColor`,...e,children:[(0,G.jsx)(`circle`,{cx:5,cy:12,r:1.6}),(0,G.jsx)(`circle`,{cx:12,cy:12,r:1.6}),(0,G.jsx)(`circle`,{cx:19,cy:12,r:1.6})]}),qr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{height:10,rx:2,width:14,x:5,y:10}),(0,G.jsx)(`path`,{d:`M8 10V7a4 4 0 0 1 8 0v3`}),(0,G.jsx)(`path`,{d:`M12 14v2`})]}),Jr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M10 13a5 5 0 0 0 7.07 0l2.12-2.12a5 5 0 0 0-7.07-7.07L11 4.93`}),(0,G.jsx)(`path`,{d:`M14 11a5 5 0 0 0-7.07 0L4.81 13.12a5 5 0 0 0 7.07 7.07L13 19.07`})]}),Yr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z`}),(0,G.jsx)(`circle`,{cx:12,cy:12,r:3})]}),X=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M10.6 5.2A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 3.9`}),(0,G.jsx)(`path`,{d:`M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7c1.9 0 3.6-.6 5.1-1.5`}),(0,G.jsx)(`path`,{d:`M9.9 9.9a3 3 0 0 0 4.2 4.2`}),(0,G.jsx)(`path`,{d:`m3 3 18 18`})]}),Xr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.83-.44-1.12-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h1.99c3.05 0 5.56-2.5 5.56-5.55C21.97 6.01 17.46 2 12 2z`}),(0,G.jsx)(`path`,{d:`M13.5 6.5h.01M17.5 10.5h.01M8.5 7.5h.01M6.5 12.5h.01`})]}),Zr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M20.5 13.3 11.2 4H4v7.2l9.3 9.3a1.4 1.4 0 0 0 2 0l5.2-5.2a1.4 1.4 0 0 0 0-2z`}),(0,G.jsx)(`path`,{d:`M8.2 8.2h.01`})]}),Qr=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{x:2.5,y:5.5,width:19,height:13,rx:2.2}),(0,G.jsx)(`path`,{d:`M6.5 9.5h.01M10 9.5h.01M13.5 9.5h.01M17 9.5h.01M6.5 13h.01M17 13h.01M9 13.5h6`})]}),$r=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`rect`,{x:3.5,y:3.5,width:17,height:17,rx:4.5}),(0,G.jsx)(`path`,{d:`m12 7.2 1.5 3.3 3.3 1.5-3.3 1.5-1.5 3.3-1.5-3.3L7.2 12l3.3-1.5z`})]}),ei=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M4 7h16`}),(0,G.jsx)(`path`,{d:`M9.5 7V5.2c0-.7.5-1.2 1.2-1.2h2.6c.7 0 1.2.5 1.2 1.2V7`}),(0,G.jsx)(`path`,{d:`m6.6 7 .9 12a1.6 1.6 0 0 0 1.6 1.5h5.8a1.6 1.6 0 0 0 1.6-1.5l.9-12`}),(0,G.jsx)(`path`,{d:`m10.2 11.2 3.6 3.6M13.8 11.2l-3.6 3.6`})]}),ti=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`path`,{d:`M8.5 20.5H20.5`}),(0,G.jsx)(`path`,{d:`m14.2 4.1 5.7 5.7a1.5 1.5 0 0 1 0 2.1l-6.3 6.3a1.5 1.5 0 0 1-2.1 0l-5.7-5.7a1.5 1.5 0 0 1 0-2.1l6.3-6.3a1.5 1.5 0 0 1 2.1 0z`}),(0,G.jsx)(`path`,{d:`m9.9 7.8 6.6 6.6`})]}),ni=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,G.jsx)(`circle`,{cx:6,cy:5,r:2.2}),(0,G.jsx)(`circle`,{cx:6,cy:19,r:2.2}),(0,G.jsx)(`circle`,{cx:18,cy:7,r:2.2}),(0,G.jsx)(`path`,{d:`M6 7.2v9.6`}),(0,G.jsx)(`path`,{d:`M18 9.2v.8a4 4 0 0 1-4 4H6`})]});function Z(e,t){return({size:n=t,...r})=>(0,G.jsx)(e,{"aria-hidden":!0,height:n,width:n,...r})}var ri=Z(Bn,18),ii=Z(Vn,18),ai=Z(Hn,18),oi=Z(Un,18),si=Z(Wn,16),ci=Z(Gn,16),li=Z(Kn,16),ui=Z(qn,16),di=Z(Jn,16),fi=Z(Yn,16),pi=Z(Xn,12),mi=Z(Zn,18),hi=Z(Qn,14),Q=Z($n,14),gi=Z(er,14),_i=Z(ni,14),vi=Z(tr,18),yi=Z(nr,16),bi=Z(rr,18),xi=Z(ir,18),Si=Z(ar,14),Ci=Z(K,14),wi=Z(Yr,14),Ti=Z(X,14),Ei=Z(q,18),Di=Z(or,18),Oi=Z(sr,18),ki=Z(J,18),Ai=Z(cr,18),ji=Z(lr,18),Mi=Z(ur,18),Ni=Z(dr,18),Pi=Z(fr,18),Fi=Z(pr,18),Ii=Z(mr,18),Li=Z(hr,18),Ri=Z(gr,18),zi=Z(_r,18),Bi=Z(vr,18),Vi=Z(yr,18),Hi=Z(br,16),Ui=Z(xr,18),Wi=Z(Sr,18),Gi=Z(Cr,18),Ki=Z(wr,18),qi=Z(Tr,18),Ji=Z(Er,18),Yi=Z(Dr,18),Xi=Z(Or,18),Zi=Z(kr,18),Qi=Z(Ar,18),$i=Z(jr,18),ea=Z(Mr,18),ta=Z(Nr,18),na=Z(Pr,18),ra=Z(Fr,18),ia=Z(Ir,18),aa=Z(Y,18),oa=Z(Lr,14),sa=Z(Rr,14),ca=Z(zr,16),la=Z(Br,16),ua=Z(Vr,16),da=Z(Hr,16),fa=Z(Ur,16),pa=Z(Wr,16),ma=Z(Gr,16),ha=Z(Kr,16),ga=Z(qr,14),_a=Z(Xr,18),va=Z(Zr,18),ya=Z(Qr,18),ba=Z($r,18),xa=Z(ei,18),Sa=Z(ti,18),Ca=Z(Jr,14),wa={file:ai,folder:ii,text:Di,code:Oi,image:ki,video:Ai,audio:ji,archive:Mi,pdf:Ni,executable:Pi,font:Fi,database:Ii,config:Li,spreadsheet:Ri,presentation:zi,document:Bi},Ta={".png":`image`,".jpg":`image`,".jpeg":`image`,".gif":`image`,".webp":`image`,".bmp":`image`,".svg":`image`,".ico":`image`,".avif":`image`,".tif":`image`,".tiff":`image`,".mp4":`video`,".mkv":`video`,".avi":`video`,".mov":`video`,".webm":`video`,".wmv":`video`,".flv":`video`,".m4v":`video`,".mpg":`video`,".mpeg":`video`,".mp3":`audio`,".flac":`audio`,".wav":`audio`,".ogg":`audio`,".m4a":`audio`,".aac":`audio`,".wma":`audio`,".opus":`audio`,".zip":`archive`,".rar":`archive`,".7z":`archive`,".tar":`archive`,".gz":`archive`,".bz2":`archive`,".xz":`archive`,".zst":`archive`,".iso":`archive`,".cs":`code`,".js":`code`,".mjs":`code`,".ts":`code`,".tsx":`code`,".jsx":`code`,".py":`code`,".java":`code`,".kt":`code`,".rs":`code`,".go":`code`,".c":`code`,".h":`code`,".cpp":`code`,".hpp":`code`,".csproj":`code`,".sln":`code`,".json":`code`,".xml":`code`,".yml":`code`,".yaml":`code`,".toml":`code`,".sh":`code`,".ps1":`code`,".bat":`code`,".cmd":`code`,".lua":`code`,".html":`code`,".css":`code`,".scss":`code`,".txt":`text`,".md":`text`,".log":`text`,".rtf":`document`,".pdf":`pdf`,".doc":`document`,".docx":`document`,".odt":`document`,".pages":`document`,".xls":`spreadsheet`,".xlsx":`spreadsheet`,".csv":`spreadsheet`,".ods":`spreadsheet`,".ppt":`presentation`,".pptx":`presentation`,".odp":`presentation`,".exe":`executable`,".msi":`executable`,".com":`executable`,".appimage":`executable`,".dll":`executable`,".lnk":`executable`,".ttf":`font`,".otf":`font`,".woff":`font`,".woff2":`font`,".db":`database`,".sqlite":`database`,".sqlite3":`database`,".mdb":`database`,".ini":`config`,".cfg":`config`,".conf":`config`,".env":`config`,".properties":`config`};function Ea(e){let t=e.lastIndexOf(`.`);return t>0?Ta[e.slice(t).toLowerCase()]??`file`:`file`}function Da({name:e,size:t}){let n=wa[e??`file`]??ai;return(0,G.jsx)(n,{size:t})}var Oa={file:`file`,folder:`folder`,text:`text_file`,code:`source_file`,image:`image`,video:`video_2`,audio:`audio`,archive:`archive`,pdf:`pdf`,executable:`application`,font:`font`,database:`database`,config:`configuration`,spreadsheet:`spreadsheet`,presentation:`presentation`,document:`document`};function ka(e,t,n,r){let i=e.toLowerCase();if(i.endsWith(`.lnk`))return r(`shortcut`);if(i.endsWith(`.url`)||i.endsWith(`.website`))return r(`internet_shortcut`);if(n!=null)return r(t?`folder_link`:`symbolic_link`);if(t)return r(`folder`);let a=e.lastIndexOf(`.`),o=a>0&&a<e.length-1?e.slice(a+1).toUpperCase():``,s=r(Oa[Ea(e)]??`file`);return o.length>0?`${o} ${s}`:r(`file`)}var Aa=Date.now(),ja=new Set,Ma=null,Na=()=>{Aa=Date.now();for(let e of ja)e()};function Pa(e){return ja.add(e),Ma===null&&(Ma=window.setInterval(Na,1e3)),()=>{ja.delete(e),ja.size===0&&Ma!==null&&(window.clearInterval(Ma),Ma=null)}}function Fa(){return Aa}function Ia({value:e}){let t=(0,z.useSyncExternalStore)(Pa,Fa);return(0,G.jsx)(G.Fragment,{children:o(e,t)})}var La=new Map,Ra=new Map,za=0;function Ba(){try{let e=new URLSearchParams(window.location.search).get(`state`);if(!e)return;let t=e.replace(/-/g,`+`).replace(/_/g,`/`),n=Uint8Array.from(atob(t),e=>e.charCodeAt(0)),r=JSON.parse(new TextDecoder().decode(n));for(let[e,t]of Object.entries(r))typeof t==`string`&&La.set(e,t)}catch{}}function Va(e){return O.available?La.get(e)??null:localStorage.getItem(e)}function Ha(e,t){O.available?(La.set(e,t),Ra.set(e,t),window.clearTimeout(za),za=window.setTimeout(Ua,200)):localStorage.setItem(e,t)}function Ua(){if(za=0,Ra.size===0)return;let e=Object.fromEntries(Ra);Ra.clear(),O.request(`ui.state.set`,{entries:e}).catch(()=>void 0)}function Wa(){if(Ra.size===0)return;let e=Object.fromEntries(Ra);Ra.clear(),O.request(`ui.state.set`,{entries:e}).catch(()=>void 0)}function Ga(e,t){let n=Va(e);if(n===null||n===``)return t;let r=Number(n);return Number.isFinite(r)?r:t}function Ka(e,t){Ha(e,String(t))}function qa(e){try{return JSON.parse(Va(e)??`null`)}catch{return null}}function Ja(e,t){Ha(e,JSON.stringify(t))}async function Ya(e,t,n){return O.available?(await O.request(`pick.open`,{mode:e,extensions:t,initial:n},2147483647))?.paths[0]??null:null}function Xa(e){return Ya(`folder`,[],e??``)}function Za(e){return Ya(`file`,e??[],``)}var Qa=null,$a=null;function eo(e){Qa=e}function to(e){return Qa?Qa(e):Promise.resolve()}function no(e){$a=e}function ro(e,t=!1){return $a?$a(e,t):Promise.resolve(null)}async function io(e,t){if(!O.available)return{ok:!1,error:`Git is unavailable in the browser preview.`};try{return await O.request(t?`git.unstage`:`git.stage`,{paths:e})}catch(e){return{ok:!1,error:e instanceof Error?e.message:String(e)}}}async function ao(e,t=0,n=50){if(!O.available)throw Error(`Git is unavailable in the browser preview.`);return await O.request(`git.log`,{path:e,skip:t,limit:n})}var oo=[{extension:`.txt`,label:`text_file`},{extension:`.md`,label:`markdown_file`},{extension:`.json`,label:`json_file`},{extension:`.html`,label:`html_file`},{extension:`.css`,label:`css_file`},{extension:`.js`,label:`java_script_file`},{extension:`.ts`,label:`type_script_file`},{extension:`.cs`,label:`c_file`},{extension:`.py`,label:`python_file`},{extension:`.bat`,label:`batch_file`},{extension:`.ps1`,label:`power_shell_file`},{extension:`.csv`,label:`csv_file`},{extension:`.xml`,label:`xml_file`},{extension:`.yml`,label:`yaml_file`}],so=null,co=0,lo=new Set;function uo(){co+=1;for(let e of lo)e()}function fo(e){return lo.add(e),()=>lo.delete(e)}function po(){return co}function mo(e){so=e,uo()}function ho(){return(0,z.useSyncExternalStore)(fo,po,po),so}var go=f(),_o=E`
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
    background: rgba(var(--bg-rgb), var(--panel-alpha));
    backdrop-filter: var(--panel-blur);
    -webkit-backdrop-filter: var(--panel-blur);
    box-shadow: var(--shadow-panel);
`;function vo({x:e,y:t,items:n,quick:r=[],onClose:i}){let[a,o]=(0,z.useState)([]),s=(0,z.useRef)(void 0);if((0,z.useEffect)(()=>{let e=e=>e instanceof Element&&e.closest(`[data-yafm-menu]`)!==null,t=t=>{e(t.target)||i()},n=e=>{e.key===`Escape`&&i()},r=()=>i(),a=t=>{e(t.target)||i()};return window.addEventListener(`pointerdown`,t),window.addEventListener(`keydown`,n),window.addEventListener(`blur`,r),window.addEventListener(`resize`,r),window.addEventListener(`scroll`,a,!0),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`keydown`,n),window.removeEventListener(`blur`,r),window.removeEventListener(`resize`,r),window.removeEventListener(`scroll`,a,!0)}},[i]),(0,z.useEffect)(()=>()=>window.clearTimeout(s.current),[]),n.length===0&&r.length===0)return null;let c=Math.max(8,Math.min(e,window.innerWidth-280)),l=Math.max(8,Math.min(t,window.innerHeight-(n.length*32+76))),u=()=>window.clearTimeout(s.current),d=e=>{u(),s.current=window.setTimeout(()=>o(t=>t.slice(0,e)),180)},f=(e,t,n)=>{u();let r=e.currentTarget.getBoundingClientRect(),i=r.right+248>window.innerWidth?Math.max(8,r.left-248):r.right+4,a=Math.min(320,t.length*30+16),s=Math.max(8,Math.min(r.top,window.innerHeight-a-8));o(e=>[...e.slice(0,n),{items:t,left:i,top:s}])},p=e=>{i(),e.onSelect()},m=(e,t)=>{let n=[],r;return e.forEach((e,i)=>{e.group&&e.group!==r&&(n.length>0&&n.push((0,G.jsx)(Oo,{},`group-rule-${i}`)),n.push((0,G.jsx)(Do,{children:e.group},`group-${i}`)),r=e.group),e.separatorBefore&&n.length>0&&n.push((0,G.jsx)(Oo,{},`rule-${i}`));let a=(e.children?.length??0)>0;n.push((0,G.jsxs)(wo,{$danger:e.danger,$depth:e.depth,"data-shortcut":e.shortcut,disabled:e.disabled,onClick:n=>{a?f(n,e.children,t):p(e)},onPointerEnter:a?n=>f(n,e.children,t):void 0,onPointerLeave:a?()=>d(t):void 0,role:`menuitem`,title:e.tooltip??e.label,type:`button`,children:[(0,G.jsx)(To,{children:e.loading?(0,G.jsx)(ko,{}):e.icon}),(0,G.jsx)(Eo,{children:e.label}),a?(0,G.jsx)(pi,{size:12}):e.checked&&(0,G.jsx)(Si,{size:12})]},`${e.label}-${i}`))}),n};return(0,go.createPortal)((0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)(yo,{"data-yafm-menu":!0,onContextMenu:e=>e.preventDefault(),onPointerLeave:()=>d(0),role:`menu`,style:{left:c,top:l,maxHeight:Math.max(160,window.innerHeight-l-8)},children:[r.length>0&&(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(bo,{children:r.map((e,t)=>(0,G.jsxs)(xo,{$danger:e.danger,"data-shortcut":e.shortcut,disabled:e.disabled,onClick:()=>p(e),title:e.label,type:`button`,children:[(0,G.jsx)(So,{children:e.icon}),(0,G.jsx)(Co,{children:e.label})]},`${e.label}-${t}`))}),(0,G.jsx)(Oo,{})]}),m(n,0)]}),a.map((e,t)=>(0,G.jsx)(yo,{"data-yafm-menu":!0,onPointerEnter:u,onPointerLeave:()=>d(t),role:`menu`,style:{left:e.left,minWidth:240,top:e.top,maxHeight:Math.max(160,window.innerHeight-e.top-8)},children:m(e.items,t+1)},`${t}-${e.left}-${e.top}`))]}),document.body)}var yo=j.div`
    position: fixed;
    z-index: 5000;
    display: flex;
    flex-direction: column;
    min-width: 280px;
    max-height: calc(100vh - 16px);
    overflow-y: auto;
    padding: 6px;
    ${_o}
    ${Ve}
    transform-origin: top left;
`,bo=j.div`
    display: flex;
    gap: 2px;
    padding: 3px;
`,xo=j.button`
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
`,So=j.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
`,Co=j.span`
    max-width: 66px;
    overflow: hidden;
    font-size: 10px;
    line-height: 1.2;
    text-overflow: ellipsis;
    white-space: nowrap;
`,wo=j.button`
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
`,To=j.span`
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: var(--text-muted);

    img {
        display: block;
    }
`,Eo=j.span`
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Do=j.div`
    padding: 7px 10px 3px;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--text-muted);
`,Oo=j.span`
    display: block;
    height: 1px;
    margin: 4px 8px;
    background: var(--border-color);
`,ko=j.span`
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
`;function Ao({menu:e,directory:t,target:n,shortcuts:r,canPaste:a=!1,onClose:o,onOpen:s,onOpenFile:c,onSelectEntry:l,onOpenExternally:u,onRename:d,onDelete:f,onCopy:p,onPaste:m,onCreateFolder:h,onCreateFile:g,creationOnly:_=!1,onRefresh:b,onAddToTray:x,onAddFavorite:C,onRemoveFavorite:w,favoritePaths:T,onExtractArchive:E,onOpenAsArchive:O,onAddToStartMenu:k,allowCompression:ee=!1,platform:A,onCompressTo:te,onArchiveCreated:j,gitEntries:ne,onGitChanged:re}){let M=D(),ie=ho(),N=y(t),ae=A===`windows`,[oe,se]=(0,z.useState)({verbs:[],safe:!0,loading:!1}),[ce,le]=(0,z.useState)({recommended:[],other:[],loading:!1}),[ue,de]=(0,z.useState)(null),fe=(0,z.useRef)(0),pe=(0,z.useRef)(0),me=e?.paths.length===1,he=e?.background?t?[t]:[]:e?.paths??[],ge=e?.background?t||null:me&&n?.isDirectory?n.path:null;if((0,z.useEffect)(()=>{if(!e){se({verbs:[],safe:!0,loading:!1}),le({recommended:[],other:[],loading:!1});return}let t=++fe.current;se({verbs:[],safe:!0,loading:ae&&he.length>0&&!N}),ae&&he.length>0&&!N&&Zt(he).then(e=>{fe.current===t&&se({...e,loading:!1})},()=>{fe.current===t&&se({verbs:[],safe:!0,loading:!1})});let r=++pe.current;!N&&me&&n&&ae?(le({recommended:[],other:[],loading:!0}),Kt(n.path).then(e=>{pe.current===r&&le({...e,loading:!1})},()=>{pe.current===r&&le({recommended:[],other:[],loading:!1})})):le({recommended:[],other:[],loading:!1})},[e,me,n?.path,n?.isDirectory,he.length,N]),(0,z.useEffect)(()=>{if(!e||N||!ge){de(null);return}let t=!0;return H(ge).then(e=>{t&&de(e)},()=>{t&&de(null)}),()=>{t=!1}},[e,ge,N]),!e)return null;let P=[],_e=[],F=new Set((T??[]).map(i)),I=e.background?t?[t]:[]:e.paths,ve=I.length>0&&I.every(e=>F.has(i(e))),ye=()=>n?be(n.path,n.isDirectory):`Archive`,be=(e,t)=>{let n=v(e);if(t)return n||`Archive`;let r=n.lastIndexOf(`.`);return r>0?n.slice(0,r):n||`Archive`},xe=async(e,n=ye())=>{let r=await $t(e,{directory:t,name:n,format:`zip`,level:5});r.ok&&r.path?j?.(r.path,!0):to(r.error??M(`could_not_create_the_archive`))},Se=async e=>{try{await navigator.clipboard.writeText(e.join(`
`))}catch{}},Ce=new Map(Object.entries(ne??{}).map(([e,t])=>[e.toLowerCase(),t])),we=e=>Ce.get(v(e).toLowerCase())??null,L=async(e,t)=>{let n=await io(e,t);n.ok?re?.():to(n.error??M(`git_index_change_failed`))},Te=async()=>{if(!ge||ue===null)return;let e=await Rt(ge,!ue);e.ok?(de(e.enabled),b?.()):to(e.error??M(`could_not_change_the_case_sensitivity`))},Ee=async(e,t,n,r,i=!1)=>{let a=n.replace(/[\\/]+$/,``),o=await zt(e,t,`${a}\\${r}`);if(!i&&!o.ok&&/exist/i.test(o.error??``))for(let n=1;n<=9&&(o=await zt(e,t,`${a}\\${Mo(r,n)}`),!o.ok&&/exist/i.test(o.error??``));n++);o.ok?b?.():to(o.error??M(`could_not_create_the_link`))},De=async e=>{if(!n)return;let r=await Xa(t);r&&await Ee(e,n.path,r,v(n.path),e.endsWith(`-copy`))},Oe=async e=>{let n=ie?.paths??[];for(let r of n){let n=e===`symbolic-file`&&r.isDirectory?`symbolic-folder`:e===`symbolic-folder`&&!r.isDirectory?`symbolic-file`:e;if(n===`hard`&&r.isDirectory)continue;let a=n===`smart-copy`||n===`smart-mirror`||n===`multi-version-smart-copy`||n===`hard-copy`||n===`symbolic-copy`;if(a&&!r.isDirectory)continue;let o=r.path.replace(/[\\/][^\\/]+$/,``),s=i(o)===i(t);await Ee(n,r.path,t,v(r.path),a&&!s)}},ke=async()=>{let t=(await Nt(e?.paths??[])).filter(e=>e.exists).map(e=>({path:e.path,isDirectory:e.isDirectory}));t.length>0&&mo({paths:t})},Ae=()=>{let e=ie?.paths??[];if(e.length===0)return[];let t=e.some(e=>!e.isDirectory),n=e.some(e=>e.isDirectory);return[{label:M(`cancel_selected_link`),icon:(0,G.jsx)(Ci,{size:14}),onSelect:()=>mo(null)},...t?[{label:M(`hard_link`),icon:(0,G.jsx)(ai,{size:14}),separatorBefore:!0,onSelect:()=>void Oe(`hard`)}]:[],{label:M(`symbolic_link`),icon:(0,G.jsx)(ai,{size:14}),separatorBefore:!t,onSelect:()=>void Oe(`symbolic-file`)},...n?[...ae?[{label:M(`directory_junction`),icon:(0,G.jsx)(ii,{size:14}),onSelect:()=>void Oe(`junction`)}]:[],{label:M(`smart_copy`),icon:(0,G.jsx)(ca,{size:14}),separatorBefore:!0,onSelect:()=>void Oe(`smart-copy`)},{label:M(`smart_mirror`),icon:(0,G.jsx)(ca,{size:14}),onSelect:()=>void Oe(`smart-mirror`)},{label:M(`multi_version_smart_copy`),icon:(0,G.jsx)(ca,{size:14}),onSelect:()=>void Oe(`multi-version-smart-copy`)},{label:M(`hardlink_copy`),icon:(0,G.jsx)(ca,{size:14}),separatorBefore:!0,onSelect:()=>void Oe(`hard-copy`)},{label:M(`symbolic_link_copy`),icon:(0,G.jsx)(ca,{size:14}),onSelect:()=>void Oe(`symbolic-copy`)}]:[]]};if(e.background){if(h&&_e.push({label:M(`new_folder`),icon:(0,G.jsx)(ui,{size:16}),shortcut:W(r.newFolder),onSelect:h}),g||h){let e=[];h&&(e.push({label:M(`folder`),icon:(0,G.jsx)(ii,{size:14}),onSelect:()=>h(!1)}),!N&&ae&&e.push({label:M(`case_sensitive_folder`),icon:(0,G.jsx)(sa,{size:14}),onSelect:()=>h(!0)})),g&&e.push(...oo.map((e,t)=>({label:`${M(e.label)} (${e.extension})`,icon:(0,G.jsx)(ai,{size:14}),separatorBefore:t===0,onSelect:()=>g(e.extension)}))),P.push({label:M(`new`),icon:(0,G.jsx)(ui,{size:14}),children:e,onSelect:()=>void 0})}if(N||P.push({label:M(`create_link`),icon:(0,G.jsx)(da,{size:14}),disabled:!ie,children:Ae(),onSelect:()=>void 0}),_)return(0,G.jsx)(vo,{items:P,onClose:o,quick:_e,x:e.x,y:e.y});!N&&s&&P.push({label:M(`open_in_new_tab`),icon:(0,G.jsx)(ui,{size:14}),onSelect:()=>s(t,!0)}),P.push({label:M(`copy_as_path`),icon:(0,G.jsx)(ca,{size:14}),onSelect:()=>void Se([t])}),x&&P.push({label:M(`add_to_file_tray`),icon:(0,G.jsx)(ra,{size:14}),onSelect:()=>x([t])}),!N&&(ve?w:C)&&P.push({label:M(ve?`remove_from_favorites`:`add_to_favorites`),icon:ve?(0,G.jsx)(oa,{size:14}):(0,G.jsx)(aa,{size:14}),onSelect:()=>ve?w?.([t]):C?.([t])}),!N&&ue!==null&&P.push({label:M(`case_sensitive_names`),icon:(0,G.jsx)(sa,{size:14}),checked:ue,onSelect:()=>void Te()}),!N&&ee&&(P.push({label:M(`open_in_terminal`),icon:(0,G.jsx)(ta,{size:14}),onSelect:()=>void Gt(t)}),P.push({label:M(ae?`show_in_explorer`:`show_in_file_manager`),icon:(0,G.jsx)(ii,{size:14}),separatorBefore:!0,onSelect:()=>void Xt(t)})),m&&_e.push({label:M(`paste`),icon:(0,G.jsx)(ua,{size:16}),disabled:!a,shortcut:W(r.paste),onSelect:()=>m(t)}),N||_e.push({label:M(`properties`),icon:(0,G.jsx)(mi,{size:16}),shortcut:W(r.properties),onSelect:()=>void Vt([t])})}else{if(l&&P.push({label:M(`choose`),icon:(0,G.jsx)(Si,{size:14}),onSelect:()=>{l(n?e.paths.length>1?[...e.paths]:[n.path]:[...e.paths])}}),s&&P.push({label:M(`open`),icon:(0,G.jsx)(fi,{size:14}),onSelect:()=>{n?.isDirectory?s(n.path):n&&(u??c)?.(n.path)}}),n?.isDirectory&&(s&&P.push({label:M(`open_in_new_tab`),icon:(0,G.jsx)(ui,{size:14}),onSelect:()=>s(n.path,!0)}),m&&P.push({label:M(`paste_into_folder`),icon:(0,G.jsx)(ua,{size:14}),disabled:!a,onSelect:()=>m(n.path)}),N||P.push({label:M(`open_in_terminal`),icon:(0,G.jsx)(ta,{size:14}),onSelect:()=>void Gt(n.path)})),!N&&me&&n&&!n.isDirectory&&O&&P.push({label:M(`open_as_archive`),icon:(0,G.jsx)(Mi,{size:14}),onSelect:()=>O(n.path)}),!N&&re&&e.paths.length>0){let t=[],n=[];for(let r of e.paths){let e=we(r);e!==null&&e!==`!!`&&((e===`??`||e[1]!==`.`)&&n.push(r),e!==`??`&&e[0]!==`.`&&t.push(r))}let r=[];n.length>0&&r.push({label:M(`git_stage`),icon:(0,G.jsx)(_i,{size:14}),onSelect:()=>void L(n,!1)}),t.length>0&&r.push({label:M(`git_unstage`),icon:(0,G.jsx)(_i,{size:14}),onSelect:()=>void L(t,!0)}),r.length>0&&P.push({label:M(`git`),icon:(0,G.jsx)(_i,{size:14}),separatorBefore:!0,children:r,onSelect:()=>void 0})}if(!N&&me&&n&&!n.isDirectory&&S(n.path)&&E&&P.push({label:M(`extract_archive`),icon:(0,G.jsx)(Mi,{size:14}),separatorBefore:!0,children:[{label:M(`extract_here`),icon:(0,G.jsx)(Mi,{size:14}),onSelect:()=>E(n.path,`here`)},{label:M(`extract_to_a_folder_named_after_the_archive`),icon:(0,G.jsx)(Mi,{size:14}),onSelect:()=>E(n.path,`named`)},{label:M(`auto_extract_to_the_current_folder`),icon:(0,G.jsx)(Mi,{size:14}),onSelect:()=>E(n.path,`auto`)},{label:M(`extract_here_and_delete`),icon:(0,G.jsx)(Mi,{size:14}),separatorBefore:!0,onSelect:()=>E(n.path,`here-delete`)},{label:M(`extract_to_a_folder_and_delete_archive`),icon:(0,G.jsx)(Mi,{size:14}),onSelect:()=>E(n.path,`named-delete`)},{label:M(`auto_extract_and_delete_archive`),icon:(0,G.jsx)(Mi,{size:14}),onSelect:()=>E(n.path,`auto-delete`)},{label:M(`extract_to`),icon:(0,G.jsx)(ii,{size:14}),separatorBefore:!0,onSelect:()=>E(n.path,`choose`)}],onSelect:()=>void 0}),A===`windows`&&!N&&me&&n&&k&&P.push({label:M(`add_to_start_menu`),icon:(0,G.jsx)(Yi,{size:14}),separatorBefore:!0,children:[{label:M(`add_to_user_start_menu`),icon:(0,G.jsx)(Yi,{size:14}),onSelect:()=>k(n.path,`user`,!1)},{label:M(`pin_to_user_start_menu`),icon:(0,G.jsx)(hi,{size:14}),onSelect:()=>k(n.path,`user`,!0)},{label:M(`add_to_global_start_menu`),icon:(0,G.jsx)(ia,{size:14}),separatorBefore:!0,onSelect:()=>k(n.path,`machine`,!1)},{label:M(`pin_to_global_start_menu`),icon:(0,G.jsx)(hi,{size:14}),onSelect:()=>k(n.path,`machine`,!0)}],onSelect:()=>void 0}),!N&&ae&&me&&n){let e=[];if(ce.loading)e.push({label:M(`loading_apps`),loading:!0,disabled:!0,onSelect:()=>void 0});else{for(let t of ce.recommended)e.push({label:t.name,group:M(`suggested_apps`),icon:t.icon?(0,G.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,G.jsx)(Pi,{size:14}),onSelect:()=>void qt(n.path,t.path).then(e=>{e||Wt(n.path)})});for(let t of ce.other)e.push({label:t.name,group:M(`other_apps`),icon:t.icon?(0,G.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,G.jsx)(Pi,{size:14}),onSelect:()=>void qt(n.path,t.path).then(e=>{e||Wt(n.path)})})}e.push({label:M(`choose_another_app`),icon:(0,G.jsx)(Pi,{size:14}),separatorBefore:!0,onSelect:()=>void Wt(n.path)}),P.push({label:M(`open_with_2`),icon:(0,G.jsx)(Pi,{size:14}),children:e,onSelect:()=>void Wt(n.path)})}if(!N&&A===`windows`&&e.paths.length>0&&P.push({label:M(`share`),icon:(0,G.jsx)(da,{size:14}),separatorBefore:!0,onSelect:()=>void Ut(e.paths).then(e=>{e.ok||to(e.error??M(`could_not_open_the_share_sheet`))})}),N||P.push({label:M(`compress`),icon:(0,G.jsx)(Mi,{size:14}),separatorBefore:!0,children:[{label:M(`compress_to_zip`),icon:(0,G.jsx)(Mi,{size:14}),onSelect:()=>void xe(e.paths)},{label:M(`compress_to`),icon:(0,G.jsx)(Mi,{size:14}),onSelect:()=>te?.(e.paths,ye())}],onSelect:()=>void 0}),!N&&(e?.paths.length??0)>0){let e=[{label:M(`select_link_source`),icon:(0,G.jsx)(da,{size:14}),onSelect:()=>void ke()},...ie?[{label:M(`cancel_selected_link`),icon:(0,G.jsx)(Ci,{size:14}),onSelect:()=>mo(null)}]:[],...me&&n?n.isDirectory?[{label:M(`symbolic_link`),icon:(0,G.jsx)(ii,{size:14}),separatorBefore:!0,onSelect:()=>void De(`symbolic-folder`)},...ae?[{label:M(`directory_junction`),icon:(0,G.jsx)(ii,{size:14}),onSelect:()=>void De(`junction`)}]:[],{label:M(`smart_copy`),icon:(0,G.jsx)(ca,{size:14}),separatorBefore:!0,onSelect:()=>void De(`smart-copy`)},{label:M(`smart_mirror`),icon:(0,G.jsx)(ca,{size:14}),onSelect:()=>void De(`smart-mirror`)},{label:M(`multi_version_smart_copy`),icon:(0,G.jsx)(ca,{size:14}),onSelect:()=>void De(`multi-version-smart-copy`)},{label:M(`hardlink_copy`),icon:(0,G.jsx)(ca,{size:14}),separatorBefore:!0,onSelect:()=>void De(`hard-copy`)},{label:M(`symbolic_link_copy`),icon:(0,G.jsx)(ca,{size:14}),onSelect:()=>void De(`symbolic-copy`)}]:[{label:M(`symbolic_link`),icon:(0,G.jsx)(ai,{size:14}),separatorBefore:!0,onSelect:()=>void De(`symbolic-file`)},{label:M(`hard_link`),icon:(0,G.jsx)(ai,{size:14}),onSelect:()=>void De(`hard`)}]:[]];P.push({label:M(`create_link`),icon:(0,G.jsx)(da,{size:14}),children:e,onSelect:()=>void 0})}!N&&n?.isDirectory&&ue!==null&&P.push({label:M(`case_sensitive_names`),icon:(0,G.jsx)(sa,{size:14}),checked:ue,onSelect:()=>void Te()}),P.push({label:M(`copy_as_path`),icon:(0,G.jsx)(ca,{size:14}),onSelect:()=>void Se(e.paths)}),x&&P.push({label:M(`add_to_file_tray`),icon:(0,G.jsx)(ra,{size:14}),onSelect:()=>x(e.paths)}),!N&&(ve?w:C)&&P.push({label:M(ve?`remove_from_favorites`:`add_to_favorites`),icon:ve?(0,G.jsx)(oa,{size:14}):(0,G.jsx)(aa,{size:14}),onSelect:()=>ve?w?.(I):C?.(I)}),N||P.push({label:M(ae?`show_in_explorer`:`show_in_file_manager`),icon:(0,G.jsx)(ii,{size:14}),separatorBefore:!0,onSelect:()=>void Xt(I[0])}),p&&_e.push({label:M(`cut`),icon:(0,G.jsx)(la,{size:16}),shortcut:W(r.cut),onSelect:()=>p(e.paths,!0)},{label:M(`copy`),icon:(0,G.jsx)(ca,{size:16}),shortcut:W(r.copy),onSelect:()=>p(e.paths,!1)}),me&&n&&d&&_e.push({label:M(`rename`),icon:(0,G.jsx)(Hi,{size:16}),shortcut:W(r.rename),onSelect:()=>d(n.path)}),f&&_e.push({label:M(`delete`),icon:(0,G.jsx)(xi,{size:16}),danger:!0,shortcut:W(r.delete),onSelect:()=>f(e.paths)}),N||_e.push({label:M(`properties`),icon:(0,G.jsx)(mi,{size:16}),shortcut:W(r.properties),onSelect:()=>void Vt(e.paths)})}if(oe.loading)P.push({label:M(`more_actions`),icon:(0,G.jsx)(Pi,{size:14}),loading:!0,disabled:!0,separatorBefore:!0,onSelect:()=>void 0});else if(oe.verbs.length>0){let e={items:[],children:new Map};for(let t of oe.verbs){let n=e;for(let e of t.groupPath??[]){let t=n.children.get(e);t||(t={items:[],children:new Map},n.children.set(e,t)),n=t}n.items.push(t)}let t=e=>{for(let t of e.items)if(t.groupIcon)return t.groupIcon;for(let n of e.children.values()){let e=t(n);if(e)return e}return null},n=e=>[...e.items.map(e=>({label:e.label,icon:(0,G.jsx)(jo,{source:e.icon}),disabled:!e.enabled,checked:e.checked,onSelect:()=>void Qt(he,oe.safe,e.verb,e.offset)})),...[...e.children.entries()].map(([e,r])=>({label:e,icon:(0,G.jsx)(jo,{source:t(r)}),children:n(r),onSelect:()=>void 0}))];P.push({label:M(oe.safe?`more_actions`:`more_actions_extensions`),icon:(0,G.jsx)(Pi,{size:14}),separatorBefore:!0,children:n(e),onSelect:()=>void 0})}return(0,G.jsx)(vo,{items:P,onClose:o,quick:_e,x:e.x,y:e.y})}function jo({source:e}){if(!e)return null;if(e.startsWith(`data:`))return(0,G.jsx)(`img`,{alt:``,height:14,src:e,width:14});switch(e.startsWith(`icon:`)?e.slice(5):e){case`open`:return(0,G.jsx)(fi,{size:14});case`document`:return(0,G.jsx)(Bi,{size:14});case`cut`:return(0,G.jsx)(la,{size:14});case`copy`:return(0,G.jsx)(ca,{size:14});case`paste`:return(0,G.jsx)(ua,{size:14});case`trash`:return(0,G.jsx)(xi,{size:14});case`pencil`:return(0,G.jsx)(Hi,{size:14});case`gear`:return(0,G.jsx)(mi,{size:14});case`star`:return(0,G.jsx)(Yi,{size:14});case`pin`:return(0,G.jsx)(hi,{size:14});case`executable`:return(0,G.jsx)(Pi,{size:14});case`share`:return(0,G.jsx)(da,{size:14});case`arrow`:return(0,G.jsx)(fi,{size:14});default:return(0,G.jsx)(Ei,{size:14})}}function Mo(e,t){let n=e.lastIndexOf(`.`);return n>0?`${e.slice(0,n)} (${t})${e.slice(n)}`:`${e} (${t})`}function No({value:e,options:t,onChange:n,disabled:r,width:i,icon:a,tooltip:o,zIndex:s=3200}){let c=D(),[l,u]=(0,z.useState)(null),d=(0,z.useRef)(null),f=t.find(t=>t.value===e)??t[0];return(0,z.useEffect)(()=>{if(!l)return;let e=()=>u(null),t=t=>{let n=t.target;n instanceof Node&&d.current?.contains(n)||n instanceof Element&&n.closest(`[data-select-menu]`)||e()},n=t=>{t.key===`Escape`&&e()};return window.addEventListener(`pointerdown`,t,!0),window.addEventListener(`keydown`,n,!0),window.addEventListener(`blur`,e),window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`pointerdown`,t,!0),window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`blur`,e),window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,e)}},[l]),(0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)(Po,{$icon:a!==void 0,"aria-expanded":l!==null,"aria-haspopup":`listbox`,disabled:r,onClick:()=>{if(l){u(null);return}let e=d.current?.getBoundingClientRect();if(!e)return;let n=t.length*31+10,r=e.bottom+4+n>window.innerHeight;u({left:e.left,width:e.width,top:r?void 0:e.bottom+4,bottom:r?window.innerHeight-e.top+4:void 0})},ref:d,style:i&&!a?{width:i}:void 0,title:o??f?.title,type:`button`,children:[a===void 0?(0,G.jsx)(Fo,{children:f?.label??``}):(0,G.jsx)(Io,{children:a}),a===void 0&&(0,G.jsx)(Lo,{children:(0,G.jsx)(pi,{size:11})})]}),l&&(0,go.createPortal)((0,G.jsx)(Ro,{"aria-label":c(`options`),"data-select-menu":`true`,$menuZIndex:s,role:`listbox`,style:{bottom:l.bottom,left:l.left,minWidth:l.width,top:l.top},children:t.map(t=>(0,G.jsxs)(zo,{$active:t.value===e,"aria-selected":t.value===e,onClick:()=>{n(t.value),u(null)},role:`option`,title:t.title,type:`button`,children:[(0,G.jsx)(Bo,{children:t.label}),t.value===e&&(0,G.jsx)(Si,{size:11})]},t.value))}),document.body)]})}var Po=j.button`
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
`,Fo=j.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Io=j.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-secondary);
`,Lo=j.span`
    display: inline-flex;
    flex-shrink: 0;
    color: var(--text-muted);
    transform: rotate(90deg);
`,Ro=j.div`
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
`,zo=j.button`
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
`,Bo=j.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Vo=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],Ho=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],Uo=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],Wo=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],Go=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function Ko({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=D(),a=(0,z.useRef)(null),[o,s]=(0,z.useState)(e),[c,l]=(0,z.useState)(t),[u,d]=(0,z.useState)(`zip`),[f,p]=(0,z.useState)(`5`),[m,h]=(0,z.useState)(`default`),[g,_]=(0,z.useState)(`none`),[v,y]=(0,z.useState)(``),[b,x]=(0,z.useState)(`0`),[S,C]=(0,z.useState)(!1);(0,z.useEffect)(()=>{a.current?.focus(),a.current?.select();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),n()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[n]);let w=Vo.find(e=>e.value===u)??Vo[0],T=u===`zip`||u===`zipx`,E=g!==`none`,O=T||u===`7z`,k=u===`zip`||u===`7z`,ee=async()=>{if(S||!c.trim()||!o||E&&v.length===0)return;C(!0);let e=await r({directory:o,name:c.trim(),format:u,level:w.level?Number(f):0,method:T?m:null,encryption:O?g:`none`,password:E?v:void 0,splitSize:k?Number(b):0});C(!1),e&&n()};return(0,go.createPortal)((0,G.jsx)(qo,{onPointerDown:e=>{e.target===e.currentTarget&&!S&&n()},children:(0,G.jsxs)(Jo,{"aria-modal":`true`,role:`dialog`,children:[(0,G.jsx)(Yo,{children:i(`compress_to`)}),(0,G.jsxs)(Xo,{children:[(0,G.jsx)(Zo,{children:i(`archive_name`)}),(0,G.jsx)(Qo,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&ee()}}),(0,G.jsx)($o,{children:w.extension})]}),(0,G.jsxs)(Xo,{children:[(0,G.jsx)(Zo,{children:i(`format`)}),(0,G.jsx)(No,{onChange:e=>d(e),options:Vo.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),(0,G.jsxs)(Xo,{children:[(0,G.jsx)(Zo,{children:i(`method`)}),(0,G.jsx)(No,{disabled:!T,onChange:h,options:Ho.map(e=>({...e,label:i(e.label)})),value:T?m:`default`,width:236,zIndex:3700})]}),(0,G.jsxs)(Xo,{children:[(0,G.jsx)(Zo,{children:i(`encryption`)}),(0,G.jsx)(No,{disabled:!O,onChange:e=>{_(e),e===`none`&&y(``)},options:Uo.map(e=>({...e,label:i(e.label)})),value:O?g:`none`,width:236,zIndex:3700})]}),E&&(0,G.jsxs)(Xo,{children:[(0,G.jsx)(Zo,{children:i(`password`)}),(0,G.jsx)(Qo,{autoFocus:!0,onChange:e=>y(e.target.value),type:`password`,value:v})]}),(0,G.jsxs)(Xo,{children:[(0,G.jsx)(Zo,{children:i(`split_volumes`)}),(0,G.jsx)(No,{disabled:!k,onChange:x,options:Wo.map(e=>({...e,label:i(e.label)})),value:k?b:`0`,width:236,zIndex:3700})]}),(0,G.jsxs)(Xo,{children:[(0,G.jsx)(Zo,{children:i(`compression_level`)}),(0,G.jsx)(No,{disabled:!w.level,onChange:p,options:Go.map(e=>({...e,label:i(e.label)})),value:w.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,G.jsxs)(Xo,{$stack:!0,children:[(0,G.jsx)(Zo,{children:i(`destination`)}),(0,G.jsxs)(es,{children:[(0,G.jsx)(ts,{title:o,children:o}),(0,G.jsx)(rs,{disabled:S,onClick:()=>void Xa(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,G.jsxs)(ns,{children:[(0,G.jsx)(rs,{disabled:S,onClick:n,type:`button`,children:i(`cancel`)}),(0,G.jsx)(is,{disabled:S||!c.trim()||E&&v.length===0,onClick:()=>void ee(),type:`button`,children:i(S?`compressing`:`compress`)})]})]})}),document.body)}var qo=j.div`
    position: fixed;
    inset: 0;
    z-index: 3600;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    ${Ie}
`,Jo=j.div`
    width: min(490px, 100%);
    padding: 18px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${R}
`,Yo=j.h2`
    margin: 0 0 18px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,Xo=j.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,Zo=j.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,Qo=j.input`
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
`,$o=j.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,es=j.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,ts=j.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ns=j.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 20px;
`,rs=j.button`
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
`,is=j(rs)`
    border-color: rgba(var(--accent-rgb), 0.45);
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--text-primary);
`;function as({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=D(),o=(0,z.useRef)(null);return(0,z.useEffect)(()=>{o.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),r()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[r]),(0,go.createPortal)((0,G.jsx)(ss,{onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,G.jsxs)(cs,{role:`alertdialog`,"aria-modal":`true`,children:[(0,G.jsx)(ls,{children:a(`the_program_is_running`)}),(0,G.jsx)(us,{children:t}),(0,G.jsx)(ds,{children:e.map(e=>(0,G.jsx)(os,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,G.jsxs)(ys,{children:[(0,G.jsx)(bs,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,G.jsx)(bs,{$primary:!0,onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function os({program:e,title:t}){let n=L(e.path,!1,!0);return(0,G.jsxs)(fs,{title:e.path,children:[(0,G.jsx)(ps,{children:n?(0,G.jsx)(ms,{alt:``,src:n}):(0,G.jsx)(hs,{})}),(0,G.jsxs)(gs,{children:[(0,G.jsx)(_s,{children:e.name}),(0,G.jsx)(vs,{children:t})]})]})}var ss=j.div`
    position: fixed;
    inset: 0;
    z-index: 3600;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.76);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    ${Ie}
`,cs=j.div`
    width: min(520px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${R}
`,ls=j.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,us=j.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,ds=j.div`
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
`,fs=j.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,ps=j.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,ms=j.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,hs=j.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,gs=j.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,_s=j.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,vs=j.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`,ys=j.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,bs=j.button`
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
`,xs=new Set([`mp4`,`webm`,`mkv`,`mov`,`m4v`,`avi`,`wmv`,`ogv`]),Ss=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),Cs=new Set([`png`,`jpg`,`jpeg`,`jfif`,`jpe`,`gif`,`webp`,`bmp`,`avif`,`ico`,`svg`,`apng`]),ws=new Set([`tif`,`tiff`,`psd`,`psb`,`tga`,`dds`,`hdr`,`exr`,`pcx`,`dib`,`jxl`]),Ts=new Set([...Cs,...ws]),Es=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig`.split(`.`));function Ds({info:e,width:t,onWidth:n,open:r=!0,videoAudio:i,videoAutoplay:a,selectionNote:o,emptyNote:s}){let c=D(),[l,u]=(0,z.useState)(!1),[d,f]=(0,z.useState)(!1),[p,m]=(0,z.useState)(!1),[h,g]=(0,z.useState)(0),[_,v]=(0,z.useState)(0),[y,b]=(0,z.useState)(null),[x,S]=(0,z.useState)(!1),[C,w]=(0,z.useState)(!1),T=(0,z.useRef)(null),E=(0,z.useRef)(null),O=(0,z.useRef)(null),k=(0,z.useRef)(null),[ee,A]=(0,z.useState)(()=>{let e=Ga(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))}),te=r?e?.path??null:null,j=Ue(te),ne=e?Os(e.name):``,re=!!e&&!e.isDirectory&&xs.has(ne),M=!!e&&!e.isDirectory&&Ss.has(ne),ie=!!e&&!e.isDirectory&&Ts.has(ne),N=!!e&&!e.isDirectory&&Es.has(ne),ae=!!e&&!e.isDirectory&&ne===`pdf`,oe=De(re?j:null,512,e?.modified??0),se=ie&&Cs.has(ne),ce=De(ie&&!se?j:null,1024,e?.modified??0),le=Ge(se?j:null,e?.modified??0,ne),ue=Ge(re||M?j:null,e?.modified??0,ne),de=Te(ae?j:null,e?.modified??0),pe=L(!re&&!M&&!ie&&!N&&!ae?j:null,e?.isDirectory??!1);if((0,z.useEffect)(()=>{u(!1),f(!1),m(!1),g(0),v(0),w(!1)},[te]),(0,z.useEffect)(()=>{if(!j||!N){b(null),S(!1);return}let e=!0;return S(!0),b(null),fe(j).then(t=>{e&&(b(t),S(!1))},()=>{e&&(b({text:null,truncated:!1,error:c(`could_not_read_this_file`)}),S(!1))}),()=>{e=!1}},[j,N]),!e&&!s)return null;let me=e=>{O.current={x:e.clientX,width:E.current?.getBoundingClientRect().width??t},e.currentTarget.setPointerCapture(e.pointerId)},he=e=>{let t=O.current;t&&n(Math.max(220,t.width+t.x-e.clientX))},ge=e=>{O.current=null,e.currentTarget.releasePointerCapture(e.pointerId)},P=e=>{k.current={y:e.clientY,height:ee},e.currentTarget.setPointerCapture(e.pointerId)},_e=e=>{let t=k.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);A(n),Ka(`yafm.preview.media.height`,n)},F=e=>{k.current=null,e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,G.jsxs)(As,{$open:r,children:[r&&(0,G.jsx)(js,{onPointerDown:me,onPointerMove:he,onPointerUp:ge,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,G.jsx)(Ms,{ref:E,style:{width:r?t:0},children:(0,G.jsxs)(Ns,{children:[(0,G.jsx)(ii,{size:56}),(0,G.jsx)(`span`,{children:s})]})})]});let I=()=>{let e=T.current;e&&(e.paused?e.play().catch(()=>void 0):e.pause())};return(0,G.jsxs)(As,{$open:r,children:[r&&(0,G.jsx)(js,{onPointerDown:me,onPointerMove:he,onPointerUp:ge,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,G.jsxs)(Ms,{ref:E,style:{width:r?t:0},children:[(0,G.jsx)(Ps,{style:{height:ee},children:re&&ue&&!l?(0,G.jsxs)(Is,{onPointerEnter:()=>m(!0),onPointerLeave:()=>m(!1),children:[(0,G.jsx)(`video`,{autoPlay:a,controls:!1,muted:!i,onClick:I,onDurationChange:e=>g(e.currentTarget.duration||0),onError:()=>u(!0),onLoadedMetadata:e=>{g(e.currentTarget.duration||0),v(e.currentTarget.currentTime)},onPause:()=>f(!1),onPlay:()=>f(!0),onTimeUpdate:e=>v(e.currentTarget.currentTime),playsInline:!0,poster:oe??void 0,preload:`metadata`,ref:T,src:ue}),(0,G.jsx)(Ls,{$visible:!d,onClick:I,title:c(`play`),type:`button`,children:(0,G.jsx)(fa,{size:28})}),(0,G.jsxs)(Rs,{$visible:p,onClick:e=>e.stopPropagation(),children:[(0,G.jsxs)(zs,{children:[(0,G.jsx)(`span`,{children:ks(_)}),(0,G.jsx)(`span`,{children:ks(h)})]}),(0,G.jsx)(Bs,{"aria-label":c(`seek`),max:h||0,min:0,onChange:e=>{let t=T.current;if(!t)return;let n=Number(e.target.value);t.currentTime=n,v(n)},step:.1,type:`range`,value:Math.min(_,h||0)})]})]}):M&&ue?(0,G.jsx)(`audio`,{controls:!0,src:ue}):ie&&(le??ce)?(0,G.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:le??ce}):ae&&de&&!C?(0,G.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>w(!0),src:de}):ae?(0,G.jsx)(ai,{size:64}):N?(0,G.jsx)(Vs,{children:x||!y?(0,G.jsx)(Us,{children:c(`loading`)}):y.error?(0,G.jsx)(Us,{children:y.error}):(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(Hs,{children:y.text}),y.truncated&&(0,G.jsx)(Us,{children:c(`showing_the_first_256_kb`)})]})}):re&&oe?(0,G.jsx)(`img`,{alt:``,src:oe}):pe?(0,G.jsx)(`img`,{alt:``,src:pe}):e.isDirectory?(0,G.jsx)(ii,{size:64}):(0,G.jsx)(ai,{size:64})}),(0,G.jsx)(Fs,{onDoubleClick:()=>{A(210),Ka(`yafm.preview.media.height`,210)},onPointerDown:P,onPointerMove:_e,onPointerUp:F,title:c(`drag_to_resize_double_click_to_reset`)}),(0,G.jsxs)(Ws,{children:[(0,G.jsx)(Gs,{title:e.path,children:e.name}),o&&(0,G.jsx)(Ks,{children:o}),(0,G.jsx)(qs,{children:e.fields.map(e=>(0,G.jsxs)(Js,{children:[(0,G.jsx)(Ys,{children:e.label}),(0,G.jsx)(Xs,{title:e.value,children:e.time===void 0?e.value:(0,G.jsx)(Ia,{value:e.time})})]},e.label))})]})]})]})}function Os(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}function ks(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var As=j.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
`,js=j.div`
    width: 7px;
    flex-shrink: 0;
    border-left: 1px solid var(--border-color);
    cursor: col-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,Ms=j.aside`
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
`,Ns=j.div`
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
`,Ps=j.div`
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
`,Fs=j.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,Is=j.div`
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
`,Ls=j.button`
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
`,Rs=j.div`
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
`,zs=j.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,Bs=j.input`
    width: 100%;
    height: 12px;
    margin: 0;
    accent-color: var(--accent-primary);
    cursor: pointer;
`,Vs=j.div`
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
    overflow: auto;
    padding: 10px 12px;
    background: rgba(var(--bg-rgb), 0.5);
`,Hs=j.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,Us=j.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,Ws=j.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
`,Gs=j.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,Ks=j.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,qs=j.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,Js=j.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,Ys=j.span`
    color: var(--text-muted);
`,Xs=j.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`,Zs=[`quick`,`frequent`,`recent`,`home`,`drives`,`share`,`favorites`],Qs=[...Zs],$s={quick:`quick_access`,recent:`recent`,frequent:`frequent`,home:`home`,drives:`drives`,share:`shared`,favorites:`favorites`},ec={folder:e=>(0,G.jsx)(ii,{size:e}),home:e=>(0,G.jsx)(ri,{size:e}),desktop:e=>(0,G.jsx)(Ui,{size:e}),documents:e=>(0,G.jsx)(Wi,{size:e}),downloads:e=>(0,G.jsx)(Gi,{size:e}),pictures:e=>(0,G.jsx)(Ki,{size:e}),music:e=>(0,G.jsx)(qi,{size:e}),videos:e=>(0,G.jsx)(Ji,{size:e}),drive:e=>(0,G.jsx)(oi,{size:e}),image:e=>(0,G.jsx)(ki,{size:e}),video:e=>(0,G.jsx)(Ai,{size:e}),audio:e=>(0,G.jsx)(ji,{size:e}),text:e=>(0,G.jsx)(Di,{size:e}),code:e=>(0,G.jsx)(Oi,{size:e}),clock:e=>(0,G.jsx)(vi,{size:e}),star:e=>(0,G.jsx)(Yi,{size:e}),file:e=>(0,G.jsx)(ai,{size:e}),archive:e=>(0,G.jsx)(Mi,{size:e}),pdf:e=>(0,G.jsx)(Ni,{size:e}),executable:e=>(0,G.jsx)(Pi,{size:e}),font:e=>(0,G.jsx)(Fi,{size:e}),database:e=>(0,G.jsx)(Ii,{size:e}),config:e=>(0,G.jsx)(Li,{size:e}),spreadsheet:e=>(0,G.jsx)(Ri,{size:e}),presentation:e=>(0,G.jsx)(zi,{size:e}),document:e=>(0,G.jsx)(Bi,{size:e}),app:e=>(0,G.jsx)(Ei,{size:e}),gear:e=>(0,G.jsx)(mi,{size:e}),pin:e=>(0,G.jsx)(hi,{size:e}),trash:e=>(0,G.jsx)(xi,{size:e}),overview:e=>(0,G.jsx)(Vi,{size:e}),book:e=>(0,G.jsx)(Xi,{size:e}),briefcase:e=>(0,G.jsx)(Zi,{size:e}),cloud:e=>(0,G.jsx)(Qi,{size:e}),gamepad:e=>(0,G.jsx)($i,{size:e}),camera:e=>(0,G.jsx)(ea,{size:e}),terminal:e=>(0,G.jsx)(ta,{size:e}),server:e=>(0,G.jsx)(na,{size:e}),package:e=>(0,G.jsx)(ra,{size:e}),globe:e=>(0,G.jsx)(ia,{size:e}),heart:e=>(0,G.jsx)(aa,{size:e}),share:e=>(0,G.jsx)(na,{size:e}),favorites:e=>(0,G.jsx)(aa,{size:e})};function tc(e){return e.startsWith(`folder:`)?`folder`:e.split(`:`)[0]}function nc(e){let t=e?.overviewPanels,n=e?.overviewHidden??[],r=[...new Set(t??Zs)].filter(e=>!n.includes(e)&&(e.startsWith(`folder:`)||Qs.some(t=>e===t||e.startsWith(`${t}:`)))),i=e?.overviewTitles??{},a=e?.overviewViews??{},o=e?.overviewIcons??{},s=e?.overviewPinned??[`quick`,`frequent`,`recent`,`drives`];return r.map(t=>{let n=tc(t);return{id:t,kind:n,path:n===`folder`?t.slice(7):void 0,places:n===`quick`&&t!==`quick`?e?.panelPlaces?.[t]??[]:void 0,title:i[t]??(n===`folder`?t.slice(7).split(/[\\/]/).filter(Boolean).pop()??t:n===`home`?`home`:`${$s[n]??n}${rc(t)}`),view:a[t]===`grid`?`grid`:a[t]===`list`?`list`:n===`quick`?`grid`:`list`,icon:o[t],pinned:s.includes(t)}})}function rc(e){let t=e.split(`:`);return t.length>1?` ${t[1]}`:``}function ic({panel:e,size:t=16}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=Pe(n);if(r)return(0,G.jsx)(`img`,{alt:``,src:r,style:{width:t,height:t,objectFit:`contain`}});let i=e.icon?ec[e.icon]:void 0;if(i)return(0,G.jsx)(G.Fragment,{children:i(t)});switch(e.kind){case`quick`:return(0,G.jsx)(ii,{size:t});case`recent`:return(0,G.jsx)(vi,{size:t});case`frequent`:return(0,G.jsx)(Yi,{size:t});case`drives`:return(0,G.jsx)(oi,{size:t});case`home`:return(0,G.jsx)(ri,{size:t});case`share`:return(0,G.jsx)(na,{size:t});case`favorites`:return(0,G.jsx)(aa,{size:t});default:return(0,G.jsx)(ii,{size:t})}}function ac({place:e,size:t=18}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=Pe(n);return r?(0,G.jsx)(`img`,{alt:``,height:t,src:r,style:{objectFit:`contain`},width:t}):e.icon&&ec[e.icon]?(0,G.jsx)(G.Fragment,{children:ec[e.icon](t)}):(0,G.jsx)(ii,{size:t})}var oc=`yafm.colors.saved`,sc=`yafm.colors.history`,cc=24,lc=16,uc=0,dc=new Set;function fc(e){let t=(e??``).trim().replace(/^#/,``).toLowerCase();return!/^[0-9a-f]{3}$/.test(t)&&!/^[0-9a-f]{6}$/.test(t)?null:`#${t.length===3?[...t].map(e=>e+e).join(``):t}`}function pc(e,t){let n=qa(e),r=new Set,i=[];for(let e of n??[]){let n=fc(e);if(n&&!r.has(n)&&(r.add(n),i.push(n),i.length>=t))break}return i}function mc(){return pc(oc,cc)}function hc(){return pc(sc,lc)}function gc(){uc+=1;for(let e of dc)e()}function _c(e){let t=fc(e);t&&(Ja(sc,[t,...hc().filter(e=>e!==t)].slice(0,lc)),gc())}function vc(e){let t=fc(e);t&&(Ja(oc,[t,...mc().filter(e=>e!==t)].slice(0,cc)),gc())}function yc(e){let t=fc(e);t&&(Ja(oc,mc().filter(e=>e!==t)),gc())}function bc(e){return dc.add(e),()=>{dc.delete(e)}}function xc(){let e=(0,z.useSyncExternalStore)(bc,()=>uc);return(0,z.useMemo)(()=>({saved:mc(),history:hc()}),[e])}function Sc(e){let t=fc(e);return t?{r:Number.parseInt(t.slice(1,3),16),g:Number.parseInt(t.slice(3,5),16),b:Number.parseInt(t.slice(5,7),16)}:null}function Cc({r:e,g:t,b:n}){let r=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function wc({r:e,g:t,b:n}){let r=e/255,i=t/255,a=n/255,o=Math.max(r,i,a),s=o-Math.min(r,i,a),c=0;return s!==0&&(c=o===r?60*((i-a)/s%6):o===i?60*((a-r)/s+2):60*((r-i)/s+4)),c<0&&(c+=360),{h:c,s:o===0?0:s/o,v:o}}function Tc({h:e,s:t,v:n}){let r=n*t,i=e/60,a=r*(1-Math.abs(i%2-1)),o=n-r,s=0,c=0,l=0;return i<1?[s,c]=[r,a]:i<2?[s,c]=[a,r]:i<3?[c,l]=[r,a]:i<4?[c,l]=[a,r]:i<5?[s,l]=[a,r]:[s,l]=[r,a],{r:(s+o)*255,g:(c+o)*255,b:(l+o)*255}}function Ec({value:e,onChange:t,disabled:n=!1,title:r,ariaLabel:i,variant:a=`dot`}){let o=D(),s=(0,z.useRef)(null),c=(0,z.useRef)(null),l=(0,z.useRef)(null),u=(0,z.useRef)(!1),d=(0,z.useRef)(!1),[f,p]=(0,z.useState)(!1),[m,h]=(0,z.useState)(null),g=Sc(e)??{r:0,g:0,b:0},[_,v]=(0,z.useState)(()=>wc(g)),[y,b]=(0,z.useState)(e),{saved:x,history:S}=xc(),C=Cc(Tc(_)),w=Tc(_),[T,E]=(0,z.useState)(()=>({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})),O=(0,z.useRef)(C);O.current=C;let k=(0,z.useCallback)(()=>{p(!1),d.current&&=(_c(O.current),!1)},[]),ee=e=>{v(e);let n=Cc(Tc(e));b(n),d.current=!0,t(n)},A=(e,t)=>{E(n=>({...n,[e]:t}));let n=Number(t);t.trim().length===0||!Number.isInteger(n)||n<0||n>255||ee(wc({...w,[e]:n}))},te=e=>E(t=>({...t,[e]:String(Math.round(w[e]))}));(0,z.useEffect)(()=>{if(f)return;let t=Sc(e);t&&(v(wc(t)),b(e))},[e,f]),(0,z.useEffect)(()=>{E({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})},[C]),(0,z.useLayoutEffect)(()=>{if(!f||!s.current)return;let e=s.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.left,window.innerWidth-236-8)),n=e.bottom+6+322>window.innerHeight?Math.max(8,e.top-328):e.bottom+6;h({top:n,left:t})},[f]),(0,z.useEffect)(()=>{if(!f)return;let e=e=>{let t=e.target;c.current?.contains(t)||s.current?.contains(t)||k()},t=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),k())};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t,!0),window.addEventListener(`blur`,k),window.addEventListener(`resize`,k),document.addEventListener(`scroll`,k,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t,!0),window.removeEventListener(`blur`,k),window.removeEventListener(`resize`,k),document.removeEventListener(`scroll`,k,!0)}},[f,k]);let j=()=>{if(n)return;if(f){k();return}let t=Sc(e);t&&(v(wc(t)),b(e)),p(!0)},ne=e=>{let t=l.current?.getBoundingClientRect();if(!t)return;let n=Math.max(0,Math.min(1,(e.clientX-t.left)/t.width)),r=1-Math.max(0,Math.min(1,(e.clientY-t.top)/t.height));ee({..._,s:n,v:r})},re=e=>{let n=Sc(e);n&&(v(wc(n)),b(e),O.current=e,d.current=!1,t(e),_c(e),p(!1))},M=fc(e)??C;return(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(Dc,{$variant:a,"aria-label":i??r,disabled:n,onClick:j,ref:s,title:r,type:`button`,children:(0,G.jsx)(Oc,{$color:M})}),f&&m&&(0,go.createPortal)((0,G.jsxs)(kc,{ref:c,style:{top:m.top,left:m.left},children:[(0,G.jsx)(Ac,{$hue:_.h,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),u.current=!0,ne(e)},onPointerMove:e=>{u.current&&ne(e)},onPointerUp:e=>{u.current=!1,e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},ref:l,children:(0,G.jsx)(jc,{style:{left:`${_.s*100}%`,top:`${(1-_.v)*100}%`,background:M}})}),(0,G.jsx)(Mc,{"aria-label":o(`color`),max:359,min:0,onChange:e=>ee({..._,h:Number(e.target.value)}),type:`range`,value:Math.round(_.h)}),(0,G.jsxs)(Nc,{children:[(0,G.jsx)(Pc,{"aria-label":o(`hex_color`),maxLength:7,onBlur:()=>b(C),onChange:e=>{let n=e.target.value;b(n);let r=fc(n),i=r?Sc(r):null;i&&(v(wc(i)),d.current=!0,t(r))},spellCheck:!1,value:y}),(0,G.jsx)(zc,{onClick:()=>vc(C),title:o(`save_color`),type:`button`,children:(0,G.jsx)(ui,{size:11})})]}),(0,G.jsx)(Fc,{children:[`r`,`g`,`b`].map(e=>(0,G.jsxs)(Ic,{children:[(0,G.jsx)(Lc,{children:e.toUpperCase()}),(0,G.jsx)(Rc,{"aria-label":e.toUpperCase(),inputMode:`numeric`,maxLength:3,onBlur:()=>te(e),onChange:t=>A(e,t.target.value),value:T[e]})]},e))}),x.length>0&&(0,G.jsxs)(Bc,{children:[(0,G.jsx)(Vc,{children:o(`saved_colors`)}),(0,G.jsx)(Hc,{children:x.map(e=>(0,G.jsxs)(Uc,{children:[(0,G.jsx)(Wc,{$color:e,onClick:()=>re(e),title:e,type:`button`}),(0,G.jsx)(Gc,{onClick:t=>{t.stopPropagation(),yc(e)},title:o(`remove_saved_color`),type:`button`,children:(0,G.jsx)(Ci,{size:8})})]},e))})]}),S.length>0&&(0,G.jsxs)(Bc,{children:[(0,G.jsx)(Vc,{children:o(`color_history`)}),(0,G.jsx)(Hc,{children:S.map(e=>(0,G.jsx)(Wc,{$color:e,onClick:()=>re(e),title:e,type:`button`},e))})]})]}),document.body)]})}var Dc=j.button`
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
`,Oc=j.span`
    width: 70%;
    height: 70%;
    border-radius: inherit;
    background: ${({$color:e})=>e};
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);
`,kc=j.div`
    position: fixed;
    z-index: 3600;
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 236px;
    padding: 8px;
    ${_o}
    ${R}
`,Ac=j.div`
    position: relative;
    height: 132px;
    border-radius: var(--radius-sm);
    cursor: crosshair;
    touch-action: none;
    background:
        linear-gradient(to top, #000, transparent),
        linear-gradient(to right, #fff, hsl(${({$hue:e})=>e} 100% 50%));
`,jc=j.span`
    position: absolute;
    width: 12px;
    height: 12px;
    margin: -6px 0 0 -6px;
    border: 2px solid #fff;
    border-radius: 50%;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
    pointer-events: none;
`,Mc=j.input`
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
`,Nc=j.div`
    display: flex;
    gap: 5px;
`,Pc=j.input`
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
`,Fc=j.div`
    display: flex;
    gap: 5px;
`,Ic=j.label`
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
`,Lc=j.span`
    color: var(--text-muted);
    font-size: 9px;
`,Rc=j.input`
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
`,zc=j.button`    display: grid;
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
`,Bc=j.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,Vc=j.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,Hc=j.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
`,Uc=j.div`
    position: relative;
`,Wc=j.button`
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
`,Gc=j.button`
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

    ${Uc}:hover & {
        display: grid;
    }

    &:hover {
        color: var(--text-primary);
    }
`,Kc=`#64748b`;function qc(e){let t=e.replace(`#`,``);if(t.length!==6)return`#f9fafb`;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255>.62?`#0b0f19`:`#f9fafb`}function Jc({x:e,y:t,tags:n,allTags:r,colors:i,onChange:a,onClose:o}){let s=D(),[c,l]=(0,z.useState)(``),[u,d]=(0,z.useState)(`#2dd4bf`),f=(0,z.useRef)(null);(0,z.useEffect)(()=>{let e=e=>{e.target?.closest(`[data-tag-menu]`)||o()},t=e=>{e.key===`Escape`&&o()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`blur`,o),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`blur`,o)}},[o]);let p=[...new Set([...r,...n])].sort((e,t)=>e.localeCompare(t)),m=e=>i[e]??`#64748b`,h=e=>{a(n.includes(e)?n.filter(t=>t!==e):[...n,e])},g=(e,t)=>{a(n,{...i,[e]:t})},_=()=>{let e=c.trim();e.length!==0&&(a(n.includes(e)?n:[...n,e],{...i,[e]:u}),l(``))},v=Math.max(8,Math.min(e,window.innerWidth-272)),y=Math.max(8,Math.min(t+8,window.innerHeight-320));return(0,go.createPortal)((0,G.jsxs)(Yc,{"data-tag-menu":`true`,ref:f,style:{left:v,top:y},children:[(0,G.jsxs)(Xc,{children:[(0,G.jsx)(`span`,{children:s(`tags`)}),(0,G.jsx)(Zc,{onClick:o,title:s(`close`),type:`button`,children:(0,G.jsx)(Ci,{size:11})})]}),(0,G.jsxs)(Qc,{children:[p.length===0&&(0,G.jsx)(tl,{children:s(`no_tags_yet`)}),p.map(e=>{let t=m(e),r=n.includes(e);return(0,G.jsxs)($c,{children:[(0,G.jsx)(Ec,{ariaLabel:s(`color_of_tag`,{tag:e}),title:s(`change_this_tag_s_color`),value:t,onChange:t=>g(e,t)}),(0,G.jsxs)(el,{$color:t,$ink:qc(t),$on:r,onClick:()=>h(e),type:`button`,children:[r&&(0,G.jsx)(Si,{size:11}),(0,G.jsx)(`span`,{children:e})]})]},e)})]}),(0,G.jsxs)(nl,{children:[(0,G.jsx)(Ec,{ariaLabel:s(`color_of_the_new_tag`),title:s(`color_of_the_new_tag`),value:u,onChange:d}),(0,G.jsx)(`input`,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_())},placeholder:s(`new_tag`),spellCheck:!1,value:c}),(0,G.jsx)(rl,{onClick:_,type:`button`,children:s(`add`)})]})]}),document.body)}var Yc=j.div`
    position: fixed;
    z-index: 80;
    width: 264px;
    padding: 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${R}
`,Xc=j.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 7px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-secondary);
`,Zc=j.button`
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
`,Qc=j.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    max-height: 200px;
    overflow-y: auto;
`,$c=j.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,el=j.button`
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
`,tl=j.span`
    font-size: 11px;
    color: var(--text-muted);
`,nl=j.div`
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
`,rl=j.button`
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
`;function il({path:e,name:t,isDirectory:n,size:r=18}){let i=L(e,n);return i?(0,G.jsx)(`img`,{alt:``,height:r,src:i,style:{objectFit:`contain`},width:r}):n?(0,G.jsx)(ii,{size:r}):(0,G.jsx)(Da,{name:Ea(t),size:r})}var al=`application/x-yafm-paths`,ol=[al,`text/uri-list`];function sl(e){return e?.types.some(e=>ol.includes(e.toLowerCase()))??!1}function cl(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(al);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(ul).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var ll=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function ul(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return ll?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function dl(e){return`file:///`+e.replace(/\\/g,`/`).split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`)}function fl(e,t,n=!0){e.dataTransfer.setData(al,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(dl).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function pl({items:t,clipboardItems:n,clipboardMove:r,visible:i,position:a,currentDirectory:o,onPosition:s,onAdd:c,onRemove:l,onClear:u,onClose:d,onCopyToClipboard:f,onTransfer:p}){let m=D(),[h,g]=(0,z.useState)(()=>new Set),[_,v]=(0,z.useState)(!1),y=(0,z.useRef)(null),b=(0,z.useMemo)(()=>t.filter(e=>h.has(e.path)),[t,h]),x=(0,z.useMemo)(()=>n.filter(e=>h.has(e.path)),[n,h]),S=(0,z.useRef)(null);if((0,z.useEffect)(()=>{if(!i)return;let e=(e,t)=>{let n=S.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&sl(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=cl(t);n.length!==0&&(t.preventDefault(),c(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[i,c]),!i)return null;let C=new Set([...t,...n].map(e=>e.path)),w=C.size>0&&[...C].every(e=>h.has(e)),T=C.size,E=e=>{g(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},O=()=>{g(w?new Set:C)},k=e=>{y.current={x:e.clientX,y:e.clientY,left:a.x,top:a.y},e.currentTarget.setPointerCapture(e.pointerId),v(!0)},ee=e=>{let t=y.current;t&&s({x:Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),y:Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y))})},A=e=>{y.current&&(y.current=null,v(!1),e.currentTarget.releasePointerCapture(e.pointerId))},te=()=>{let e=b.map(e=>e.path);e.length!==0&&(l(e),g(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},j=()=>{let e=b.map(e=>e.path);e.length!==0&&f(e)},ne=()=>{let e=new Map;for(let t of b)e.set(t.path,!0);for(let t of x)e.has(t.path)||e.set(t.path,r);let t=[...e].filter(([,e])=>e).map(([e])=>e),n=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&p(t,o,!0),n.length>0&&p(n,o,!1),g(new Set)},re=(t,n)=>{let r=h.has(t.path);return(0,G.jsxs)(Tl,{$checked:r,draggable:!0,onClick:()=>E(t.path),onDragStart:e=>{fl(e,r&&h.size>0?[...new Set([...b,...x].map(e=>e.path))]:[t.path],n)},title:t.path,children:[(0,G.jsx)(El,{$checked:r,onClick:e=>{e.stopPropagation(),E(t.path)},type:`button`,children:r&&(0,G.jsx)(Si,{size:8})}),(0,G.jsx)(il,{isDirectory:t.isDirectory,name:t.name,path:t.path,size:16}),(0,G.jsxs)(Dl,{children:[(0,G.jsx)(Ol,{children:t.name}),(0,G.jsx)(kl,{children:e(t.path)})]})]},`${n?`tray`:`clipboard`}:${t.path}`)},M=e=>{sl(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,G.jsxs)(ml,{$dragging:_,"data-tray":`true`,ref:S,style:{left:a.x,top:a.y},onDragEnter:M,onDragOver:M,onDrop:e=>{let{paths:t}=cl(e);t.length>0&&(e.preventDefault(),c(t))},children:[(0,G.jsxs)(hl,{onPointerDown:k,onPointerMove:ee,onPointerUp:A,children:[(0,G.jsxs)(gl,{children:[(0,G.jsx)(ra,{size:12}),m(`tray`),(0,G.jsx)(_l,{children:T})]}),(0,G.jsxs)(vl,{onPointerDown:e=>e.stopPropagation(),children:[(0,G.jsx)(yl,{onClick:O,title:m(w?`select_none`:`select_all`),type:`button`,children:m(w?`none`:`all`)}),(0,G.jsx)(yl,{onClick:u,title:m(`remove_everything_from_the_tray`),type:`button`,children:m(`clear`)}),(0,G.jsx)(bl,{onClick:d,title:m(`hide_the_tray`),type:`button`,children:(0,G.jsx)(Ci,{size:10})})]})]}),(0,G.jsxs)(xl,{children:[(0,G.jsxs)(Cl,{children:[m(`in_this_app`),(0,G.jsx)(_l,{children:t.length})]}),t.length===0&&(0,G.jsx)(Sl,{children:m(`drag_files_or_folders_here`)}),t.map(e=>re(e,!0)),n.length>0&&(0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)(Cl,{$clipboard:!0,children:[m(`clipboard`),(0,G.jsx)(_l,{children:n.length}),r&&(0,G.jsx)(wl,{children:m(`cut`)})]}),n.map(e=>re(e,r))]})]}),(0,G.jsxs)(Al,{children:[(0,G.jsx)(jl,{$plain:!0,disabled:b.length===0,onClick:j,title:m(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:m(`to_clipboard`)}),(0,G.jsx)(jl,{disabled:h.size===0||!o,onClick:ne,type:`button`,children:m(`move_here`)}),(0,G.jsx)(jl,{$danger:!0,disabled:b.length===0,onClick:te,type:`button`,children:m(`remove`)})]})]})}var ml=j.div`
    position: fixed;
    z-index: 55;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${_o}
    ${R}
    overflow: hidden;
    user-select: none;
    cursor: ${({$dragging:e})=>e?`grabbing`:`default`};
    transition: box-shadow 160ms ease;
`,hl=j.div`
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
`,gl=j.span`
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
`,_l=j.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 400;
`,vl=j.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,yl=j.button`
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
`,bl=j.button`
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
`,xl=j.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,Sl=j.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Cl=j.div`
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
`,wl=j.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,Tl=j.div`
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
`,El=j.button`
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
`,Dl=j.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,Ol=j.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,kl=j.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Al=j.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,jl=j.button`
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
`,Ml={shares:[],webRunning:!1,webPort:0,urls:[],preferredUrl:null,deviceId:``,deviceName:``,fingerprint:``};async function Nl(){return O.available?await O.request(`share.list`):Ml}async function Pl(e,t){return O.available?await O.request(`share.add`,{path:e,mode:t}):Ml}async function Fl(e){return O.available?await O.request(`share.remove`,{id:e}):Ml}async function Il(e,t){return O.available?await O.request(`share.mode`,{id:e,mode:t}):Ml}async function Ll(){return O.available?(await O.request(`share.peers`)).peers??[]:[]}async function Rl(){return O.available?(await O.request(`share.peers.refresh`)).peers??[]:[]}async function zl(e,t){O.available&&await O.request(`share.pair.start`,{host:e,port:t})}async function Bl(e,t){O.available&&await O.request(`share.pair.respond`,{requestId:e,accept:t})}async function Vl(e,t){O.available&&await O.request(`share.port`,{mode:t,port:e})}var Hl=`yafm://share/`;function Ul(e){return e.toLowerCase().startsWith(Hl)}function Wl(e){if(!Ul(e))return null;let[t,n,...r]=e.slice(13).split(`/`);return!t||!n?null:{deviceId:decodeURIComponent(t),shareId:decodeURIComponent(n),path:r.map(decodeURIComponent).join(`/`)}}function Gl(e,t,n=``){let r=`${Hl}${encodeURIComponent(e)}/${encodeURIComponent(t)}`,i=n.split(`/`).filter(Boolean).map(encodeURIComponent).join(`/`);return i.length>0?`${r}/${i}`:r}async function Kl(e){let t=Wl(e);if(!t||!O.available)throw Error(`This shared folder is only available in the desktop app.`);let n=await O.request(`share.browse`,{deviceId:t.deviceId,shareId:t.shareId,path:t.path});return{path:Gl(t.deviceId,t.shareId,n.path??t.path),parent:n.parent===null||n.parent===void 0?null:Gl(t.deviceId,t.shareId,n.parent),total:n.entries?.length??0,signature:0,entries:n.entries??[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}}}async function ql(e){let t=Wl(e);if(!t||!O.available)throw Error(`This shared file is only available in the desktop app.`);let n=await O.request(`share.download`,{deviceId:t.deviceId,shareId:t.shareId,path:t.path});if(!n.localPath)throw Error(n.error??`The file could not be downloaded.`);return n.localPath}async function Jl(e){await Ne(await ql(e))}async function Yl(){return O.available?await O.request(`share.certificate`):null}async function Xl(e,t){return await O.request(`share.certificate.import`,{path:e,password:t})}async function Zl(){return await O.request(`share.certificate.reset`)}async function Ql(){return O.available?(await O.request(`share.devices.clear`)).devices??[]:[]}async function $l(){return O.available?(await O.request(`share.devices.list`)).devices??[]:[]}async function eu(e,t,n){return O.available?(await O.request(`share.devices.set`,{id:e,state:t,permanent:n})).devices??[]:[]}async function tu(e){return O.available?(await O.request(`share.devices.remove`,{id:e})).devices??[]:[]}async function nu(){return O.available?(await O.request(`share.access.status`)).hasPassword:!1}async function ru(e){return O.available?(await O.request(`share.access.password`,{password:e})).hasPassword:!1}var iu=new Map,au=new Set,ou=0;function su(){ou+=1;for(let e of au)e()}function cu(e,t){t?iu.set(e,t):iu.delete(e),su()}function lu(e){return iu.has(e)}function uu(e,t,n){iu.get(e)?.(t,n)}function du(e){return au.add(e),()=>au.delete(e)}function fu(){return ou}function pu(e){return(0,z.useSyncExternalStore)(du,fu,fu),{available:lu(e),open:(t,n)=>uu(e,t,n)}}function mu(e){return[...iu.keys()].filter(t=>t===e||t.startsWith(`${e}:`))}function hu(e){return(0,z.useSyncExternalStore)(du,fu,fu),{available:mu(e).length>0,open:(t,n)=>{let r=mu(e).at(-1);r&&uu(r,t,n)}}}var gu=60,_u=[{id:`type`,label:`type`,width:150},{id:`size`,label:`size`,width:100},{id:`modified`,label:`modified`,width:150},{id:`created`,label:`created`,width:150},{id:`items`,label:`items`,width:70},{id:`linkCount`,label:`links`,width:70},{id:`linkStatus`,label:`link`,width:90},{id:`tags`,label:`tags`,width:150}],vu=new Set,yu=`yafm.columnWidths`,bu=`yafm.reset-column-widths`,xu=64,Su=720,Cu=160,wu=190,Tu=120;function Eu({listing:e,loading:t,error:r,find:i=xn,view:a,showImages:o,imageStripHeight:s=wu,onImageStripHeight:c,onSort:l,onSetTags:u,onOpen:f,onOpenFile:p,onSelectEntry:m,onOpenExternally:g,showCheckboxes:_=!0,openOnSingleClick:y=!1,shortcuts:x=sn(),enableShortcuts:S=!0,refreshToken:C=0,onRefresh:w,onRename:T,onClipboardChanged:E,cutPaths:O=vu,onTransfer:k,onAddToTray:ee,platform:A,onAddFavorite:te,onRemoveFavorite:j,favoritePaths:ne,onExtractArchive:re,onOpenAsArchive:M,onAddToStartMenu:ie,onPaste:N,confirmDelete:ae=!1,previewVideoAudio:oe=!1,previewVideoAutoplay:se=!1,showDetails:ce=!0,onPreviewInfo:le,onActivate:ue,groupOf:de,onGridScroll:fe,gridFooter:pe,allowBackgroundMenu:me=!0,readOnly:he=!1,onSelectionChange:ge,onSelectionCountChange:P,selectionMenuRequest:_e,selectionMenuId:F,singleSelect:I=!1,pendingRename:ve=null,pendingRenameToken:ye=0,selectMatchesToken:be=0,onLoadMore:xe,onLoadRest:Se,onEnsureComplete:Ce,selectAllToken:we=0}){let L=D(),Te=Ln(),Ee=(0,z.useRef)(null),De=(0,z.useRef)(null),Oe=(0,z.useRef)(null),ke=(0,z.useRef)(null),Ae=(0,z.useRef)(0),je=(0,z.useRef)(null),[Me,Ne]=(0,z.useState)({top:0,height:640}),Pe=(0,z.useRef)(null),Fe=(0,z.useRef)(null),Ie=(0,z.useRef)(!1),Le=(0,z.useRef)(!1),R=(0,z.useRef)(null),Re=(0,z.useRef)(null),[ze,Be]=(0,z.useState)(null),[Ve,He]=(0,z.useState)(s),[Ue,Ge]=(0,z.useState)(()=>new Set),[Ke,qe]=(0,z.useState)(()=>qa(yu)??{}),Je=(0,z.useRef)(Ue),Ye=(0,z.useRef)([]);Je.current=Ue,(0,z.useEffect)(()=>ge?.([...Ue]),[Ue,ge]),(0,z.useEffect)(()=>P?.(Ue.size),[Ue,P]),(0,z.useEffect)(()=>{let e=_e;if(!e||e.token===Qe.current)return;Qe.current=e.token;let t=[...Je.current];t.length!==0&&(Ze({x:e.x,y:e.y,paths:t,background:!1}),Dt().then(ft,()=>ft(!1)))},[_e]);let[Xe,Ze]=(0,z.useState)(null),Qe=(0,z.useRef)(0),[$e,et]=(0,z.useState)(null),[tt,nt]=(0,z.useState)(null),[rt,it]=(0,z.useState)(null),at=(0,z.useRef)(rt);at.current=rt;let ot=(0,z.useRef)(0),st=(0,z.useRef)(ue);st.current=ue;let[ct,lt]=(0,z.useState)(()=>{let e=Ga(`yafm.preview.width`,320);return e>=220?e:320}),ut=(0,z.useCallback)(e=>{lt(e),Ka(`yafm.preview.width`,e)},[]),[dt,ft]=(0,z.useState)(!1),pt=(0,z.useCallback)((e,t)=>{let n=[...Je.current];n.length!==0&&(Ze({x:e,y:t,paths:n,background:!1}),Dt().then(ft,()=>ft(!1)))},[]);(0,z.useEffect)(()=>{if(F)return cu(F,Ue.size>0?pt:null),()=>cu(F,null)},[F,Ue,pt]),(0,z.useEffect)(()=>{Ge(new Set),it(null),Ze(null),Fe.current=null},[e?.path]),(0,z.useEffect)(()=>{He(s)},[s]),(0,z.useEffect)(()=>{Ge(new Set),it(null),Fe.current=null},[C]);let B=e=>{Pe.current={y:e.clientY,height:Ve},e.currentTarget.setPointerCapture(e.pointerId)},mt=e=>{let t=Pe.current;if(!t)return;let n=Math.max(Tu,Math.round(window.innerHeight*.7));He(Math.min(n,Math.max(Tu,t.height+t.y-e.clientY)))},ht=e=>{Pe.current&&(Pe.current=null,e.currentTarget.releasePointerCapture(e.pointerId),c?.(Ve))},gt=()=>{He(wu),c?.(wu)},_t=i.query.length>0,vt=(0,z.useMemo)(()=>_u.filter(e=>a.columns?.includes(e.id)),[a.columns]),yt=a.columns?.includes(`linkTarget`)??!1,V=(0,z.useCallback)(e=>Math.min(Su,Math.max(xu,Ke[e.id]??e.width)),[Ke]),bt=(0,z.useMemo)(()=>`minmax(160px, 1fr) ${vt.map(e=>`${V(e)}px`).join(` `)}`.trim(),[vt,V]),xt=(0,z.useRef)(null),St=(0,z.useRef)(null),Ct=()=>Math.floor(St.current?.getBoundingClientRect().width??Cu),wt=e=>{let t=vt[0];t&&(e.preventDefault(),e.stopPropagation(),xt.current={left:{id:t.id,start:V(t)},startX:e.clientX,nameStart:Ct()})},Tt=(e,t)=>{let n=vt[t],r=vt[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),xt.current={left:{id:n.id,start:V(n)},right:{id:r.id,start:V(r)},startX:e.clientX,nameStart:0})},Ot=e=>qe(t=>{let n={...t};return delete n[e],Ja(yu,n),n});(0,z.useEffect)(()=>{let e=e=>{let t=xt.current;if(!t)return;let n=e.clientX-t.startX;qe(e=>{if(!t.right){let r=Math.max(0,t.nameStart-Cu),i=Math.min(Math.min(Su,t.left.start+r),Math.max(xu,t.left.start-n));return e[t.left.id]===i?e:{...e,[t.left.id]:i}}let r=t.left.start+t.right.start,i=Math.min(Su,Math.max(xu,t.left.start+n)),a=Math.min(Math.min(Su,r-xu),Math.max(Math.max(xu,r-Su),i));return{...e,[t.left.id]:a,[t.right.id]:r-a}})},t=()=>{xt.current&&(xt.current=null,qe(e=>(Ja(yu,e),e)))};return window.addEventListener(`pointermove`,e),window.addEventListener(`pointerup`,t),window.addEventListener(`pointercancel`,t),()=>{window.removeEventListener(`pointermove`,e),window.removeEventListener(`pointerup`,t),window.removeEventListener(`pointercancel`,t)}},[]),(0,z.useEffect)(()=>{let e=()=>qe(()=>(Ja(yu,{}),{}));return window.addEventListener(bu,e),()=>window.removeEventListener(bu,e)},[]);let At=(0,z.useMemo)(()=>({query:i?.query??``,matchCase:i?.matchCase??!1,regex:i?.regex??!1}),[i?.query,i?.matchCase,i?.regex]),jt=i?.mode??`dim`,Mt=(0,z.useDeferredValue)(At),Nt=(0,z.useRef)(null),H=(0,z.useMemo)(()=>{if(!e)return[];let t=e.git?new Map(Object.entries(e.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,n=e.repositories?new Set(e.repositories):null,r=[e.path,e.signature,e.ordered??!1,e.tags,e.git,e.repositories,a.sort===`size`||a.sort===`items`?e.folderSizes:null,a.sort===`size`||a.sort===`items`?e.counts:null,_t,Mt,jt,Te,a.sort,a.sortDescending,L,O],i=r=>{let i=r.isDirectory?Rn(Te,r.fullPath):void 0,a=i?.name||r.name;return{entry:r,place:i,label:a,ranges:_t?Sn(a,Mt):null,tags:e.tags[r.name]??[],git:t?.get(r.name.toLowerCase())??null,repository:r.isDirectory&&(n?.has(r.name)??!1),cut:O.has(r.fullPath)}},o=Nt.current,s=o!==null&&r.length===o.shape.length&&r.every((e,t)=>e===o.shape[t]),c=o!==null&&s&&o.entries.length<=e.entries.length&&(o.entries.length===0||o.entries[0]===e.entries[0]&&o.entries[o.entries.length-1]===e.entries[o.entries.length-1]),l=e.ordered&&(a.sort===`modified`||a.sort===`created`),u=ju(a,e,L),d;if(c&&o!==null){let t=[];for(let n=o.entries.length;n<e.entries.length;n++){let r=i(e.entries[n]);_t&&jt!==`dim`&&r.ranges===null||t.push(r)}d=l?t.length===0?o.rows:[...o.rows,...t]:t.length>4e3?Mu([...o.rows,...t],a,e,L):Nu(o.rows,t,u)}else{let t=e.entries.map(i).filter(e=>!_t||jt===`dim`||e.ranges!==null);d=l?t:Mu(t,a,e,L)}return Nt.current={shape:r,entries:e.entries,rows:d},d},[e?.entries,e?.tags,e?.path,e?.signature,e?.ordered,e?.git,a.sort===`size`||a.sort===`items`?e?.folderSizes:null,a.sort===`size`||a.sort===`items`?e?.counts:null,_t,Mt,jt,Te,a.sort,a.sortDescending,L,O]);Ye.current=H,(0,z.useEffect)(()=>{we!==0&&Ge(new Set(Ye.current.map(e=>e.entry.fullPath)))},[we]),(0,z.useEffect)(()=>{be!==0&&Ge(new Set(Ye.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[be]);let Rt=Math.max(40,a.iconSize+20),zt=(xe!==void 0||Se!==void 0)&&!_t?Math.max(H.length,e?.total??0):H.length,Ht=Math.min(Math.max(0,Math.floor(Me.top/Rt)-4),zt),Ut=Math.min(zt,Ht+Math.ceil(Me.height/Rt)+10),Wt=Math.min(Ut,H.length),Kt=(0,z.useMemo)(()=>H.slice(Math.min(Ht,H.length),Wt),[H,Ht,Wt]),qt=Math.max(0,Ut-Math.max(Ht,H.length));(0,z.useEffect)(()=>{H.length===0||zt<=H.length||(Ht>=H.length?Se?Se():xe?.():Ut>=H.length&&xe?.())},[xe,Se,H.length,zt,Ht,Ut]),(0,z.useEffect)(()=>{let e=ke.current;if(!e||a.mode!==`list`)return;e.scrollTop=0,Ne({top:0,height:e.clientHeight});let t=()=>Ne(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[a.mode]),(0,z.useEffect)(()=>{Ne(e=>({...e,top:0})),ke.current&&(ke.current.scrollTop=0)},[e?.path]),(0,z.useEffect)(()=>{if(i.currentPath){if(a.mode===`list`){let e=H.findIndex(e=>e.entry.fullPath===i.currentPath),t=ke.current;if(e<0||!t)return;let n=e*Rt;(n<t.scrollTop||n+Rt>t.scrollTop+t.clientHeight)&&(t.scrollTop=Math.max(0,n-t.clientHeight/2))}else Ee.current?.scrollIntoView({block:`nearest`})}},[i.currentPath,a.mode,H,Rt]);let[Jt,Yt]=(0,z.useState)({section:0,line:0}),[Xt,Zt]=(0,z.useState)({columns:0,header:44,gap:10,margin:22}),Qt=(0,z.useRef)(null),en=a.mode===`grid`,tn=(0,z.useMemo)(()=>{if(!en)return[];if(!de)return Iu(H,Fu);let e=[];for(let t of H){let n=de(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,rows:[t]}):r.rows.push(t)}return e},[H,en,de]);(0,z.useLayoutEffect)(()=>{let e=R.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:Xt.margin;Zt(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,nn]=(0,z.useState)(0);(0,z.useEffect)(()=>{let e=R.current;if(!e||a.mode!==`grid`)return;let t=new ResizeObserver(()=>nn(e=>e+1));return t.observe(e),()=>t.disconnect()},[a.mode]);let rn=(0,z.useMemo)(()=>{let e=a.gridSize,t=Math.max(1,Xt.columns),{header:n,gap:r,margin:i}=Xt,o=0;return{items:tn.map((a,s)=>{let c=Math.ceil(a.rows.length/t),l=c===0?0:c*e+(c-1)*r,u={section:a,start:o,height:n+l};return o=u.start+u.height+(s===tn.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:o}},[tn,Xt,a.gridSize]),an=(0,z.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=rn;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(Jt.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.rows.length/t)),u=Math.min(Math.max(Jt.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.rows.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,rows:c.section.rows.slice(l,l+d),total:c.section.rows.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[rn,Jt]),on=(0,z.useRef)(null);(0,z.useLayoutEffect)(()=>{let e=R.current,t=Qt.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=Yu(rn,Math.max(0,r-e.clientHeight/2));Yt(e=>e.section===i.section&&e.line===i.line?e:i)},[rn.columns,rn.tile,rn.header,rn.gap,rn.margin]),(0,z.useLayoutEffect)(()=>{let e=on.current,t=R.current,n=Qt.current;if(on.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTop=Math.max(0,r+e.top-t.clientHeight/3)},[Jt]);let cn=(0,z.useRef)(0),ln=(0,z.useCallback)(e=>{cn.current===0&&(cn.current=requestAnimationFrame(()=>{cn.current=0;let t=Qt.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=an;if(r<a-2||r+i*1.5>a+o){let e=Yu(rn,Math.max(0,r-i));Yt(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&xe?.()}))},[rn,an,xe]);(0,z.useEffect)(()=>()=>{Ae.current!==0&&cancelAnimationFrame(Ae.current),cn.current!==0&&cancelAnimationFrame(cn.current)},[]);let un=(0,z.useCallback)(e=>{for(let t=0;t<rn.items.length;t++){let r=rn.items[t].section.rows.findIndex(t=>n(t.entry.fullPath,e));if(r<0)continue;let i=Math.floor(r/rn.columns),a=rn.items[t].start+(i>0?rn.header+i*(rn.tile+rn.gap):0);return on.current={top:a},Yt({section:t,line:i}),!0}return!1},[rn]);(0,z.useEffect)(()=>{let e=De.current;if(!e||e.length===0)return;let t=e.filter(e=>H.some(t=>n(t.entry.fullPath,e)));if(t.length===0)return;De.current=null;let r=t[0],i=H.findIndex(e=>n(e.entry.fullPath,r));Ge(new Set(t)),Fe.current=r,a.mode===`list`&&ke.current&&i>=0?ke.current.scrollTop=Math.max(0,i*Rt-ke.current.clientHeight/2):un(r)},[H,Rt,a.mode,un]),(0,z.useEffect)(()=>{on.current=null,Yt({section:0,line:0}),R.current&&(R.current.scrollTop=0)},[e?.path]),(0,z.useEffect)(()=>{Jt.section<tn.length||(on.current=null,Yt({section:0,line:0}),R.current&&(R.current.scrollTop=0))},[tn.length,Jt.section]),(0,z.useEffect)(()=>{i.currentPath&&a.mode===`grid`&&un(i.currentPath)},[i.currentPath,un,a.mode]);let dn=(0,z.useMemo)(()=>o?H.filter(e=>!e.entry.isDirectory&&Nn(e.entry.name)):[],[H,o]),fn=dn.length,pn=(0,z.useMemo)(()=>dn.slice(0,gu),[dn]),mn=(0,z.useMemo)(()=>o?Iu(pn,Pu):[],[pn,o]),_n=(0,z.useMemo)(()=>mn.flatMap(e=>e.rows.map(e=>e.entry.fullPath)),[mn]),W=_n.filter(e=>Ue.has(e)).length,vn=_n.length>0&&W===_n.length,bn=W>0&&!vn,Cn=(0,z.useMemo)(()=>H.map(e=>e.entry.fullPath),[H]),wn=(0,z.useMemo)(()=>en?tn.flatMap(e=>e.rows.map(e=>e.entry.fullPath)):Cn,[Cn,en,tn]),Tn=H.length>0&&Ue.size>=H.length,En=Ue.size>0&&!Tn,Dn=()=>{I||(Tn?Fn():Ge(new Set(Cn)))},On=(0,z.useCallback)((e,t)=>{I||e.length===0||(Ge(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(Fe.current=e[0]??null))},[I]),kn=e?.path??``,An=(0,z.useCallback)((e,t)=>{if(I){Fe.current=t,Ge(new Set([t]));return}let n=e.ctrlKey||e.metaKey;Ge(r=>{if(e.shiftKey&&Fe.current!==null){let e=Cn.indexOf(Fe.current),i=Cn.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(Cn[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),Fe.current=t,e}return Fe.current=t,new Set([t])})},[Cn,I]),jn=(0,z.useCallback)((e,t)=>{Le.current=!1,An(e,t)},[An]),Mn=(0,z.useCallback)((e,t)=>{Le.current=!0,An(e,t)},[An]),Pn=(0,z.useCallback)(e=>{I?(Fe.current=e,Ge(new Set([e]))):(Fe.current=e,Ge(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[I]),Fn=(0,z.useCallback)(()=>{Fe.current=null,Le.current=!1,Ge(new Set)},[]);(0,z.useEffect)(()=>{if(ye===0||!ve||ot.current===ye||!e?.entries.some(e=>e.fullPath===ve))return;ot.current=ye,Fe.current=ve,Ge(new Set([ve])),it({path:ve,value:v(ve)});let t=H.findIndex(e=>e.entry.fullPath===ve),n=ke.current;if(!(t<0||!n)){if(a.mode===`list`){let e=t*Rt;n.scrollTop=Math.max(0,e-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(ve)}"]`)?.scrollIntoView({block:`nearest`})})}},[ke,e,ve,ye,Rt,H,a.mode]),(0,z.useEffect)(()=>{if(!rt)return;let e=H.findIndex(e=>e.entry.fullPath===rt.path),t=ke.current;if(!(e<0||!t)){if(a.mode===`list`){let n=e*Rt;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(rt.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[ke,rt,Rt,H,a.mode]);let In=(0,z.useCallback)(()=>Ze(null),[]),zn=(0,z.useCallback)((e,t)=>{e.isDirectory?f(e.fullPath,hn(t)):p?.(e.fullPath,hn(t))},[f,p]),Bn=(0,z.useCallback)((e,t,n)=>{Be({entry:e,x:t,y:n})},[]),Vn=(0,z.useRef)(null),Hn=(0,z.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path;fl(e,Ue.has(n)?[...Ue]:[n])},[Ue]),Un=(0,z.useCallback)(e=>{if(!sl(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);Vn.current=t?.dataset.directory===`true`?t.dataset.path??kn:kn,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[kn]),Wn=(0,z.useCallback)(e=>{if(he)return;let{paths:t,move:n}=cl(e),r=Vn.current??kn;Vn.current=null,t.length!==0&&k&&(e.preventDefault(),k(t,r,!e.ctrlKey&&n))},[kn,k,he]),Gn=(0,z.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),he||!t&&!me)return;let n=Je.current;t&&!n.has(t)&&Ge(new Set([t])),t&&(Fe.current=t);let r=t?n.has(t)?[...n]:[t]:[];Ze({x:e.clientX,y:e.clientY,paths:r,background:!t}),Dt().then(ft,()=>ft(!1))},[me,kn]),Kn=(0,z.useCallback)(()=>w?.(),[w]),qn=(e,t)=>{Fe.current=e,Ge(new Set([e])),t&&it({path:e,value:v(e)}),Kn()},Jn=$e&&(0,G.jsx)(Ko,{initialDirectory:kn,initialName:$e.name,onCancel:()=>et(null),onCompress:async e=>{let t=await $t($e.paths,e);return!t.ok||!t.path?(to(t.error??L(`could_not_create_the_archive`)),!1):(qn(t.path,!1),!0)}}),Yn=async(e,t=!1)=>{let n=e,r=t;if(e.some(Ul)){let t=[];for(let n of e)if(!Ul(n))t.push(n);else{if(Ye.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){to(L(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await ql(n))}catch(e){to(e instanceof Error?e.message:L(`the_file_could_not_be_copied`));return}}n=t,r=!1}await Et(n,r)&&(ft(!0),E?.())},Xn=async e=>{if(!e)return;let t=await Pt(e);t.cancelled||(t.ok?(De.current=t.created,Kn(),N?.()):to(L(`nothing_on_the_clipboard_could_be_pasted_here`)))},Zn=async(e,t=!1)=>{if(!kn)return;let n=e===null?await Lt(kn,t):await Bt(kn,e);!n.ok||n.path===null?to(n.error??L(`could_not_create_the_item`)):(Fe.current=n.path,Ge(new Set([n.path])),it({path:n.path,value:v(n.path)}),Kn())},Qn=e=>{Ge(new Set([e.fullPath])),Fe.current=e.fullPath,it({path:e.fullPath,value:e.name})},$n=(0,z.useCallback)(e=>it(t=>t&&{...t,value:e}),[]),er=(0,z.useCallback)(()=>it(null),[]),tr=(0,z.useCallback)(async()=>{let e=at.current;if(it(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=Ye.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name)return;let r=await It(e.path,t);r.ok?(Fn(),r.path&&T?.(e.path,r.path),Kn(),window.setTimeout(()=>Kn(),250)):to(r.error??L(`could_not_rename_the_entry`))},[Fn,T,Kn,L]),nr=async(e,t=!1)=>{if((t||ae)&&!await rr(e,t))return;let n=t,r=await Ft(e,n);if(!r.ok&&r.needsPermanent){if(!await rr(e,!0))return;n=!0,r=await Ft(e,!0)}if(!r.ok&&r.needsRunningConfirm){if(!await ir(e,n,r.running??[],!1))return;r=await Ft(e,n,!0)}if(!r.ok&&!r.needsRunningConfirm&&(r.running?.length??0)>0)await ir(e,n,r.running??[],!0);else if(r.ok)Fn(),Kn();else{if(r.cancelled)return;to(r.error??L(n?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},rr=(0,z.useCallback)((e,t)=>new Promise(n=>nt({paths:e,permanent:t,resolve:n})),[]),ir=(0,z.useCallback)((e,t,n,r)=>new Promise(i=>nt({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),ar=(0,z.useCallback)(e=>{nt(t=>(t?.resolve(e),null))},[]),K=(0,z.useCallback)(()=>Le.current&&Re.current!==null,[]),q=(0,z.useCallback)(()=>K()?_n:wn,[K,_n,wn]),or=(0,z.useCallback)(e=>{let t=K(),n=t?Re.current:a.mode===`grid`?R.current:ke.current;if(!n||!t&&a.mode===`list`&&(e===`left`||e===`right`))return;let r=q();if(r.length===0)return;let i=Fe.current&&r.includes(Fe.current)?Fe.current:Ue.size===1?[...Ue][0]:null,o=[...n.querySelectorAll(`[data-path]`)],s=i?o.find(e=>e.dataset.path===i):void 0,c=i?r.indexOf(i):-1,l=e===`left`?-1:1,u;u=s?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:Ou(o,s.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):o[0]?.dataset.path??r[0],u&&(Ge(new Set([u])),Fe.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[q,Ue,K,a.mode]);(0,z.useEffect)(()=>{if(!S||Xe)return;let e=e=>{if(yn(e.target))return;st.current?.();let t=gn(e),n=[...Ue],r=n.length===1?H.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),or(t.slice(5));else if(t===`home`||t===`end`){let n=q();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];Ge(new Set([r])),Fe.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else U(x,`copy`,t)&&i(()=>{n.length>0&&Yn(n)}),U(x,`duplicate`,t)&&i(()=>{n.length!==0&&kn&&kt(n,kn,!1).then(e=>{e.ok&&(e.created.length>0&&Ge(new Set(e.created)),Kn())})}),U(x,`cut`,t)&&i(()=>{n.length>0&&Yn(n,!0)}),U(x,`paste`,t)&&i(()=>void Xn(kn)),U(x,`delete`,t)&&i(()=>{n.length>0&&nr(n)}),U(x,`deletePermanently`,t)&&i(()=>{n.length>0&&nr(n,!0)}),U(x,`selectAll`,t)&&i(()=>{let e=Ie.current&&o&&pn.length>0?pn.map(e=>e.entry.fullPath):Cn;Ge(new Set(e)),Ce?.(),Fe.current=e[0]??null}),U(x,`invertSelection`,t)&&i(()=>{Ge(new Set(Cn.filter(e=>!Ue.has(e)))),Fe.current=Cn[0]??null}),U(x,`rename`,t)&&r&&i(()=>void Qn(r)),U(x,`open`,t)&&r&&i(()=>{r.isDirectory?f(r.fullPath):p?.(r.fullPath)}),U(x,`newFolder`,t)&&i(()=>void Zn(null)),U(x,`terminal`,t)&&i(()=>void Gt(kn)),U(x,`properties`,t)&&i(()=>void Vt(n.length>0?n:kn?[kn]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[Cn,Yn,Zn,kn,S,Xe,f,p,q,Xn,nr,Qn,H,Ue,x,or]);let sr=tt?.running?(0,G.jsx)(as,{confirmLabel:tt.permanent?L(`delete`):L(`move`),message:tt.blocked?L(`programs_are_using_target_close_them_and_try_again`,{programs:Zu(tt.programs),target:tt.paths.length===1?L(`this_item`):L(`count_items`,{count:tt.paths.length})}):L(`programs_are_using_target_continue`,{programs:Zu(tt.programs),target:tt.paths.length===1?L(`this_item`):L(`count_items`,{count:tt.paths.length})}),onCancel:()=>ar(!1),onConfirm:tt.blocked?void 0:()=>ar(!0),programs:tt.programs??[]}):tt?(0,G.jsx)(We,{confirmLabel:tt.permanent?L(`delete`):L(`move`),danger:tt.permanent,message:tt.permanent?L(`permanently_delete_target_this_cannot_be_undone`,{target:tt.paths.length===1?L(`this_item`):L(`count_items`,{count:tt.paths.length})}):L(`move_target_to_the_recycle_bin`,{target:tt.paths.length===1?L(`this_item`):L(`count_items`,{count:tt.paths.length})}),onCancel:()=>ar(!1),onConfirm:()=>ar(!0),open:!0,title:tt.permanent?L(`delete_permanently`):L(`move_to_the_recycle_bin`)}):null,J=(0,z.useMemo)(()=>{if(!e||Ue.size===0)return null;let t=Cn.find(e=>Ue.has(e));return t?H.find(e=>e.entry.fullPath===t)?.entry??null:null},[Cn,e,H,Ue]),cr=(0,z.useMemo)(()=>{if(!e)return null;let t=e.entries.reduce((t,n)=>t+(n.isDirectory?e.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=e.entries.length;return{name:v(e.path)||e.path,path:e.path,isDirectory:!0,size:t,modified:0,fields:[{label:L(`type`),value:L(`folder`)},{label:L(`location`),value:e.parent??`—`},{label:L(`path`),value:e.path},{label:L(`size`),value:h(t)},{label:L(`items`),value:b(L,n,`k_1_item`,`count_items`)},{label:L(`modified`),value:`—`},{label:L(`created`),value:`—`},{label:L(`attributes`),value:`—`}]}},[e,L]),lr=(0,z.useMemo)(()=>{if(!J||!e)return null;let t=J.isDirectory?e.folderSizes[J.name]:void 0,n=e.tags[J.name]??[],r=J.name.lastIndexOf(`.`),i=r>0&&r<J.name.length-1?J.name.slice(r+1).toUpperCase():`—`;return{name:J.name,path:J.fullPath,isDirectory:J.isDirectory,size:J.size,modified:J.modified,created:J.created,fields:[{label:L(`type`),value:ka(J.name,J.isDirectory,J.linkTarget,L)},...J.isDirectory&&e.repositories?.includes(J.name)?[{label:L(`git`),value:L(`git_repository`)}]:[],...J.isEncrypted?[{label:L(`encryption`),value:L(`password_required`)}]:[],{label:L(`extension`),value:J.isDirectory?`—`:i},{label:L(`location`),value:e.path},{label:L(`full_path`),value:J.fullPath},{label:L(`size`),value:J.isDirectory?t===void 0?`—`:h(t):h(J.size)},...J.isDirectory?[{label:L(`items`),value:`${e.counts[J.name]??`—`}`}]:[],{label:L(`modified`),value:d(J.modified),time:J.modified},{label:L(`created`),value:d(J.created),time:J.created},{label:L(`link_status`),value:J.linkTarget==null?J.linkCount>1?L(`hard_link`):`—`:J.linkValid?`ok`:L(`broken`)},...J.linkTarget?[{label:L(`target`),value:J.linkTarget}]:[],...J.linkCount>1?[{label:L(`links`),value:String(J.linkCount)}]:[],{label:L(`attributes`),value:[J.isHidden?L(`hidden`):``,J.isSystem?L(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:L(`tags`),value:n.join(`, `)}]:[]]}},[e,J,L]),ur=Xe?.paths.length===1?Xe.paths[0]:null,dr=ur?H.find(e=>e.entry.fullPath===ur)?.entry:void 0,fr=dr?{path:dr.fullPath,isDirectory:dr.isDirectory}:null,pr=lr??cr,mr=(0,z.useRef)(le);mr.current=le,(0,z.useEffect)(()=>{mr.current?.(pr)},[le,pr]);let hr=ce&&pr&&(0,G.jsx)(Ds,{info:pr,onWidth:ut,selectionNote:Ue.size>1?b(L,Ue.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:oe,videoAutoplay:se,width:ct});return r&&!e?(0,G.jsx)(ff,{children:(0,G.jsx)(mf,{children:r})}):!e&&!t?(0,G.jsx)(ff,{children:(0,G.jsx)(pf,{children:L(`nothing_selected`)})}):a.mode===`grid`?(0,G.jsxs)(_d,{onPointerDown:ue,children:[(0,G.jsxs)(vd,{children:[(0,G.jsxs)(Ed,{ref:R,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Fn()},onContextMenu:e=>Gn(e),onDragOver:Un,onDragStart:Hn,onDrop:Wn,onScroll:e=>{let t=e.currentTarget;fe?.(t),ln(t)},children:[_&&H.length>0&&(0,G.jsxs)(md,{children:[(0,G.jsx)(fd,{$checked:!I&&Tn,$partial:!I&&En,"aria-label":L(Tn?`select_none`:`select_all`),disabled:I,onClick:e=>{e.stopPropagation(),Dn()},title:L(Tn?`select_none`:`select_all`),type:`button`,children:Tn?(0,G.jsx)(Si,{size:10}):En?(0,G.jsx)(pd,{}):null}),(0,G.jsx)(`span`,{children:L(Tn?`select_none`:`select_all`)})]}),t&&!e?(0,G.jsx)(Md,{$size:a.gridSize,children:(0,G.jsx)(nd,{size:a.gridSize})}):(0,G.jsxs)(`div`,{ref:Qt,children:[(0,G.jsx)(Dd,{"aria-hidden":`true`,style:{height:an.top}}),(0,G.jsx)(id,{counts:e?.counts,currentPath:_t?i.currentPath:null,groups:an.parts,gridSize:a.gridSize,innerRef:Ee,onContextMenu:Gn,onOpen:f,onOpenFile:p,onRenameCancel:er,onRenameChange:$n,onRenameCommit:tr,onSelect:jn,onToggle:Pn,onTogglePaths:I?void 0:On,openOnSingleClick:y,renaming:rt,searching:_t,selected:Ue,showCheckboxes:_,showTarget:yt}),(0,G.jsx)(Dd,{"aria-hidden":`true`,style:{height:Math.max(0,an.total-an.top-an.height)}})]}),!t&&e&&H.length===0&&(0,G.jsx)(df,{children:(0,G.jsx)(pf,{children:r??(_t&&i.mode===`hide`?L(`no_entries_match_the_search`):L(`this_folder_is_empty`))})}),pe]}),Xe&&(0,G.jsx)(Ao,{canPaste:dt,directory:kn,platform:A,allowCompression:!0,menu:Xe,onAddToTray:ee,onAddFavorite:te,onRemoveFavorite:j,favoritePaths:ne,onExtractArchive:re,onOpenAsArchive:M,onAddToStartMenu:ie,onArchiveCreated:qn,gitEntries:e?.git?.entries,onGitChanged:Kn,onClose:In,onCompressTo:(e,t)=>et({paths:e,name:t}),onCopy:Yn,onCreateFile:e=>void Zn(e),onCreateFolder:e=>void Zn(null,e),onDelete:nr,onOpen:f,onOpenFile:p,onPaste:Xn,onRefresh:Kn,onRename:e=>{let t=H.find(t=>t.entry.fullPath===e)?.entry;t&&Qn(t)},shortcuts:x,target:fr}),Jn,sr]}),hr]}):(0,G.jsxs)(_d,{onPointerDown:ue,children:[(0,G.jsxs)(vd,{children:[(0,G.jsxs)(yd,{onScroll:e=>{ke.current&&ke.current.scrollLeft!==e.currentTarget.scrollLeft&&(ke.current.scrollLeft=e.currentTarget.scrollLeft)},ref:Oe,style:{gridTemplateColumns:bt},children:[(0,G.jsxs)(ld,{ref:St,children:[_&&(0,G.jsx)(fd,{$checked:!I&&Tn,$partial:!I&&En,"aria-label":L(Tn?`select_none`:`select_all`),disabled:I,onClick:e=>{e.stopPropagation(),Dn()},title:L(Tn?`select_none`:`select_all`),type:`button`,children:Tn?(0,G.jsx)(Si,{size:10}):En?(0,G.jsx)(pd,{}):null}),(0,G.jsxs)(bd,{onClick:()=>l(`name`),type:`button`,children:[L(`name`),Du(a,`name`)]}),(0,G.jsx)(dd,{"aria-label":L(`resize_column`),onDoubleClick:()=>vt[0]&&Ot(vt[0].id),onPointerDown:wt,role:`separator`})]}),vt.map((e,t)=>(0,G.jsxs)(ud,{children:[(0,G.jsxs)(bd,{onClick:()=>l(e.id),type:`button`,children:[L(e.label),Du(a,e.id)]}),t<vt.length-1&&(0,G.jsx)(dd,{"aria-label":L(`resize_column`),onDoubleClick:()=>Ot(e.id),onPointerDown:e=>Tt(e,t),role:`separator`})]},e.id))]}),(0,G.jsxs)(xd,{onClick:e=>{e.target===e.currentTarget&&Fn()},onContextMenu:e=>Gn(e),onDragOver:Un,onDragStart:Hn,onDrop:Wn,onScroll:e=>{let t=e.currentTarget;Oe.current&&Oe.current.scrollLeft!==t.scrollLeft&&(Oe.current.scrollLeft=t.scrollLeft),je.current=t,Ae.current===0&&(Ae.current=requestAnimationFrame(()=>{Ae.current=0;let e=je.current;e&&Ne(t=>t.top===e.scrollTop&&t.height===e.clientHeight?t:{top:e.scrollTop,height:e.clientHeight})}))},ref:ke,children:[t&&!e?(0,G.jsx)(ed,{template:bt,columns:vt.length}):(0,G.jsxs)(G.Fragment,{children:[Ht>0&&(0,G.jsx)(`div`,{style:{height:Ht*Rt}}),Kt.map(t=>{let n=t.entry.fullPath;return(0,G.jsx)(od,{current:_t&&n===i.currentPath,dim:_t&&t.ranges===null,height:Rt,iconSize:a.iconSize,innerRef:Ee,folderSizes:e.folderSizes,counts:e.counts,tagColors:e.tagColors,onContextMenu:Gn,onOpen:zn,onRenameCancel:er,onRenameChange:$n,onRenameCommit:tr,onSelect:jn,onTagEdit:Bn,onToggle:Pn,openOnSingleClick:y,renaming:rt?.path===n?{value:rt.value}:null,row:t,selected:Ue.has(n),showCheckboxes:_,showTarget:yt,template:bt,visible:vt},n)}),qt>0&&Array.from({length:qt},(e,t)=>(0,G.jsx)(td,{height:Rt},`pending-${t}`)),Ut<zt&&(0,G.jsx)(`div`,{style:{height:(zt-Ut)*Rt}})]}),!t&&e&&H.length===0&&(0,G.jsx)(ff,{children:(0,G.jsx)(pf,{children:r??(_t&&i.mode===`hide`?L(`no_entries_match_the_search`):L(`this_folder_is_empty`))})})]}),o&&dn.length>0&&(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(Sd,{onDoubleClick:gt,onPointerDown:B,onPointerMove:mt,onPointerUp:ht,title:L(`drag_to_resize_double_click_to_reset`)}),(0,G.jsxs)(Cd,{onPointerEnter:()=>{Ie.current=!0},onPointerLeave:()=>{Ie.current=!1},style:{height:Ve},children:[(0,G.jsxs)(wd,{children:[_&&!I&&_n.length>0&&(0,G.jsx)(fd,{$checked:vn,$partial:bn,"aria-label":L(vn?`select_none`:`select_all`),disabled:I,onClick:e=>{e.stopPropagation(),On(_n,!vn)},title:L(vn?`select_none`:`select_all`),type:`button`,children:vn?(0,G.jsx)(Si,{size:10}):bn?(0,G.jsx)(pd,{}):null}),L(`preview`),(0,G.jsx)(Td,{children:fn>gu?`${pn.length} / ${fn}`:fn})]}),(0,G.jsx)(Ed,{ref:Re,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Fn()},onContextMenu:e=>Gn(e),children:(0,G.jsx)(id,{counts:e?.counts,currentPath:_t?i.currentPath:null,groups:mn,gridSize:a.gridSize,onContextMenu:Gn,onOpen:f,onOpenFile:p,onSelect:Mn,onToggle:Pn,onTogglePaths:I?void 0:On,openOnSingleClick:y,searching:_t,selected:Ue,showCheckboxes:_,showTarget:yt})})]})]}),ze&&e&&(0,G.jsx)(Jc,{allTags:e.allTags,colors:e.tagColors,onChange:(e,t)=>u?.(ze.entry.name,e,t),onClose:()=>Be(null),tags:e.tags[ze.entry.name]??[],x:ze.x,y:ze.y}),Xe&&(0,G.jsx)(Ao,{canPaste:dt,directory:kn,platform:A,allowCompression:!0,menu:Xe,onAddToTray:ee,onAddFavorite:te,onRemoveFavorite:j,favoritePaths:ne,onExtractArchive:re,onOpenAsArchive:M,onAddToStartMenu:ie,onArchiveCreated:qn,gitEntries:e?.git?.entries,onGitChanged:Kn,onClose:In,onCompressTo:(e,t)=>et({paths:e,name:t}),onCopy:Yn,onCreateFile:e=>void Zn(e),onCreateFolder:e=>void Zn(null,e),onDelete:nr,onOpen:f,onOpenExternally:g,onOpenFile:p,onSelectEntry:m,onPaste:Xn,onRefresh:Kn,onRename:e=>{let t=H.find(t=>t.entry.fullPath===e)?.entry;t&&Qn(t)},shortcuts:x,target:fr}),Jn,sr]}),hr]})}function Du(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function Ou(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}var ku=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function Au(e,t,n,r){switch(t.sort){case`type`:return ka(e.name,e.isDirectory,e.linkTarget,r);case`size`:return e.isDirectory?n.folderSizes[e.name]??0:e.size;case`modified`:return e.modified;case`created`:return e.created;case`items`:return e.isDirectory?n.counts[e.name]??-1:-1;case`linkCount`:return e.linkCount>1?e.linkCount:0;case`linkStatus`:return e.linkTarget==null?e.linkCount>1?2:3:+!e.linkValid;case`tags`:return(n.tags[e.name]??[]).join(`, `);default:return e.name}}function ju(e,t,n){return(r,i)=>{if(r.entry.isDirectory!==i.entry.isDirectory)return r.entry.isDirectory?-1:1;let a=Au(r.entry,e,t,n),o=Au(i.entry,e,t,n),s=typeof a==`number`&&typeof o==`number`?a-o:ku.compare(String(a),String(o));return e.sortDescending?-s:s}}function Mu(e,t,n,r){let i=new Map(e.map(e=>[e,Au(e.entry,t,n,r)]));return[...e].sort((e,n)=>{if(e.entry.isDirectory!==n.entry.isDirectory)return e.entry.isDirectory?-1:1;let r=i.get(e),a=i.get(n),o=typeof r==`number`&&typeof a==`number`?r-a:ku.compare(String(r),String(a));return t.sortDescending?-o:o})}function Nu(e,t,n){if(t.length===0)return e;let r=[...t].sort(n),i=[...e];for(let e of r){let t=0,r=i.length;for(;t<r;){let a=t+r>>>1;n(i[a],e)<=0?t=a+1:r=a}i.splice(t,0,e)}return i}var Pu=An.map(({kind:e,label:t})=>({id:e,label:t,match:t=>!t.entry.isDirectory&&Mn(t.entry.name)===e})),Fu=[{id:`folders`,label:`folders`,match:e=>e.entry.isDirectory},...Pu.filter(e=>e.id===`image`||e.id===`video`),{id:`files`,label:`other_files`,match:()=>!0}];function Iu(e,t){let n=t.map(e=>({id:e.id,label:e.label,rows:[]}));for(let r of e){let e=t.findIndex(e=>e.match(r));e>=0&&n[e].rows.push(r)}return n.filter(e=>e.rows.length>0)}function Lu(e){return Math.max(24,Math.min(e-56,160))}function Ru(e,t,n,r,i){switch(e){case`type`:return ka(t.name,t.isDirectory,t.linkTarget,i);case`size`:return Qu(t,n);case`modified`:return d(t.modified);case`created`:return d(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function zu(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function Bu(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(zu(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function Vu(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function Hu(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function Uu(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(zu(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${Hu(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${Hu(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function Wu(e,t){return`${e(`git_changes_inside`)}\n${Uu(e,t)}`}function Gu({name:e,ranges:t}){if(!t||t.length===0)return(0,G.jsx)(G.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,G.jsx)(uf,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,G.jsx)(G.Fragment,{children:n})}var Ku=new WeakMap,qu=new Map;function Ju(e){let t=qu.get(e);return t||(t=new IntersectionObserver(e=>{for(let n of e){if(!n.isIntersecting)continue;let e=Ku.get(n.target);Ku.delete(n.target),t?.unobserve(n.target),e?.()}},{rootMargin:e}),qu.set(e,t)),t}function Yu(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.rows.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function Xu(e,t,n){let r=Ju(n);return Ku.set(e,t),r.observe(e),()=>{Ku.delete(e),r.unobserve(e)}}function Zu(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function Qu(e,t){if(!e.isDirectory)return h(e.size);let n=t[e.name];return n===void 0?`—`:h(n)}function $u({entry:e,size:t=18}){let n=D(),r=(0,z.useRef)(null),[i,a]=(0,z.useState)(!1);(0,z.useEffect)(()=>{if(i)return;let e=r.current;if(e){if(!(`IntersectionObserver`in window))a(!0);else return Xu(e,()=>a(!0),`250px`)}},[i]);let o=L(i?e.fullPath:null,e.isDirectory,t>32),s=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,c=Pe(s);return(0,G.jsxs)(sd,{$size:t,ref:r,children:[e.iconSource?.startsWith(`icon:`)?(0,G.jsx)(Da,{name:e.iconSource.slice(5),size:t}):c?(0,G.jsx)(`img`,{alt:``,height:t,src:c,width:t}):o?(0,G.jsx)(`img`,{alt:``,height:t,src:o,width:t}):e.isDirectory?(0,G.jsx)(ii,{size:t}):(0,G.jsx)(Da,{name:Ea(e.name),size:t}),e.isEncrypted&&(0,G.jsx)(cd,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,G.jsx)(ga,{size:Math.max(8,Math.round(t*.52))})})]})}function ed({template:e,columns:t}){return(0,G.jsx)(G.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,G.jsxs)(Nd,{style:{gridTemplateColumns:e},children:[(0,G.jsxs)(Ld,{children:[(0,G.jsx)(Fd,{style:{flexShrink:0,height:18,width:18}}),(0,G.jsx)(Fd,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,G.jsx)(Fd,{style:{width:t%2==0?44:92}},t))]},r))})}function td({height:e}){return(0,G.jsxs)(Pd,{style:{height:e},children:[(0,G.jsx)(Fd,{style:{flexShrink:0,height:18,width:18}}),(0,G.jsx)(Fd,{style:{width:`34%`}})]})}function nd({size:e}){return(0,G.jsx)(G.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,G.jsxs)(rf,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,G.jsx)(af,{children:(0,G.jsx)(Fd,{style:{height:e,width:e}})}),(0,G.jsx)(sf,{children:(0,G.jsx)(Fd,{style:{height:9,width:`${t}%`}})})]},n))})}var rd=(0,z.memo)(function({row:e,current:t,dim:n,iconSize:r,itemCount:i,showTarget:a,innerRef:o,selected:s,showCheckboxes:c,openOnSingleClick:l,renaming:u,onRenameChange:d,onRenameCommit:f,onRenameCancel:p,onSelect:m,onToggle:g,onContextMenu:_,onOpen:v,onOpenFile:y}){let b=D(),x=Ln(),S=!e.entry.isDirectory&&Nn(e.entry.name),C=(0,z.useRef)(null),[w,T]=(0,z.useState)(!1);(0,z.useEffect)(()=>{if(!S||w)return;let e=C.current;if(e){if(!(`IntersectionObserver`in window))T(!0);else return Xu(e,()=>T(!0),`400px`)}},[S,w]);let E=De(S&&w?e.entry.fullPath:null,192,e.entry.modified),[O,k]=(0,z.useState)(!1),ee=S&&E!==null&&!O,A=e.entry.fullPath,te=t=>{e.entry.isDirectory?v(A,hn(t)):y?.(A,hn(t))};return(0,G.jsxs)(rf,{$current:t,$dim:n,$image:ee,$selected:s,onClick:e=>{m(e,A),l&&te(e)},onContextMenu:e=>_(e,A),onDoubleClick:e=>{l||te(e)},ref:e=>{C.current=e,t&&o&&(o.current=e)},title:e.entry.name,"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":A,draggable:!u,children:[c&&(0,G.jsx)(gd,{$checked:s,onClick:e=>{e.stopPropagation(),g(A)},onDoubleClick:e=>e.stopPropagation(),title:b(s?`deselect`:`select`),type:`button`,children:s&&(0,G.jsx)(Si,{size:10})}),(0,G.jsxs)(af,{children:[ee?(0,G.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>k(!0),src:E}):(0,G.jsx)(of,{children:e.place&&x.useIcons?(0,G.jsx)(ac,{place:e.place,size:r}):(0,G.jsx)($u,{entry:e.entry,size:r})}),e.git&&(0,G.jsx)(Gd,{code:e.git,mark:!0,title:e.entry.isDirectory?Wu(b,e.git):Uu(b,e.git)}),e.repository&&(0,G.jsx)(Vd,{title:b(`git_repository`),children:(0,G.jsx)(_i,{size:9})})]}),(0,G.jsxs)(sf,{children:[u?(0,G.jsx)(ad,{onCancel:()=>p?.(),onChange:e=>d?.(e),onCommit:()=>f?.(),value:u.value}):(0,G.jsx)(cf,{$broken:e.entry.linkValid===!1,children:(0,G.jsx)(Gu,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,G.jsxs)(zd,{title:b(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,G.jsx)(ga,{size:9}),b(`encrypted`)]}),e.cut&&(0,G.jsxs)(Yd,{title:b(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,G.jsx)(la,{size:9}),b(`cut`)]}),(0,G.jsx)(lf,{children:e.entry.isDirectory?i===void 0?ka(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,b):b(`type_count_items`,{type:ka(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,b),count:i}):b(`type_size`,{type:ka(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,b),size:h(e.entry.size)})}),a&&e.entry.linkTarget&&(0,G.jsxs)(Zd,{$block:!0,$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,G.jsx)(Ca,{size:9}),(0,G.jsx)(`span`,{children:e.entry.linkTarget})]})]})]})});function id({groups:e,gridSize:t,counts:n,showTarget:r,searching:i,currentPath:a,innerRef:o,selected:s,showCheckboxes:c,openOnSingleClick:l,renaming:u,onSelect:d,onToggle:f,onTogglePaths:p,onContextMenu:m,onOpen:h,onOpenFile:g,onRenameChange:_,onRenameCommit:v,onRenameCancel:y}){let b=D();return(0,G.jsx)(G.Fragment,{children:e.map(e=>{let x=e.rows.map(e=>e.entry.fullPath),S=x.filter(e=>s.has(e)).length,C=x.length>0&&S===x.length,w=S>0&&!C,T=e.total!==void 0&&e.rows.length<e.total;return(0,G.jsxs)(Od,{children:[e.headerShown!==!1&&(0,G.jsxs)(kd,{children:[c&&p&&!T&&x.length>0&&(0,G.jsx)(fd,{$checked:C,$partial:w,"aria-label":b(C?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),p(x,!C)},title:b(C?`select_none`:`select_all`),type:`button`,children:C?(0,G.jsx)(Si,{size:10}):w?(0,G.jsx)(pd,{}):null}),b(e.label),(0,G.jsx)(Ad,{children:e.total??e.rows.length}),(0,G.jsx)(jd,{})]}),(0,G.jsx)(Md,{$size:t,children:e.rows.map(e=>(0,G.jsx)(rd,{current:i&&e.entry.fullPath===a,dim:i&&e.ranges===null,iconSize:Lu(t),innerRef:o,itemCount:n?.[e.entry.name],onContextMenu:m,onOpen:h,onOpenFile:g,onSelect:d,onToggle:f,openOnSingleClick:l,onRenameCancel:y,onRenameChange:_,onRenameCommit:v,renaming:u?.path===e.entry.fullPath?u:null,row:e,selected:s.has(e.entry.fullPath),showCheckboxes:c,showTarget:r},e.entry.fullPath))})]},e.id)})})}function ad({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,z.useRef)(null);return(0,z.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,G.jsx)(Xd,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var od=(0,z.memo)(function({row:e,current:t,dim:n,selected:r,showCheckboxes:i,showTarget:a,openOnSingleClick:o,iconSize:s,height:c,template:l,visible:u,folderSizes:d,counts:f,tagColors:p,innerRef:m,renaming:h,onSelect:g,onToggle:_,onContextMenu:v,onOpen:y,onTagEdit:b,onRenameChange:x,onRenameCommit:S,onRenameCancel:C}){let w=D(),T=Ln(),E=e.entry.fullPath;return(0,G.jsxs)(Id,{$current:t,$dim:n,$height:c,$hidden:e.entry.isHidden,$selected:r,onClick:t=>{g(t,E),o&&y(e.entry,t)},onContextMenu:e=>v(e,E),onDoubleClick:t=>{o||y(e.entry,t)},ref:t?m:void 0,style:{gridTemplateColumns:l},"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":E,draggable:!h,children:[(0,G.jsxs)(Ld,{children:[i&&(0,G.jsx)(hd,{$checked:r,onClick:e=>{e.stopPropagation(),_(E)},onDoubleClick:e=>e.stopPropagation(),title:w(r?`deselect`:`select`),type:`button`,children:r&&(0,G.jsx)(Si,{size:10})}),e.place&&T.useIcons?(0,G.jsx)(sd,{children:(0,G.jsx)(ac,{place:e.place,size:s})}):(0,G.jsx)($u,{entry:e.entry,size:s}),h?(0,G.jsx)(ad,{onCancel:C,onChange:x,onCommit:S,value:h.value}):(0,G.jsx)(Rd,{$broken:e.entry.linkValid===!1,title:e.entry.name,children:(0,G.jsx)(Gu,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,G.jsxs)(zd,{title:w(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,G.jsx)(ga,{size:9}),w(`encrypted`)]}),e.git&&(0,G.jsx)(Gd,{code:e.git,title:e.entry.isDirectory?Wu(w,e.git):Uu(w,e.git)}),e.repository&&(0,G.jsxs)(Bd,{title:w(`git_repository`),children:[(0,G.jsx)(_i,{size:9}),w(`git`)]}),e.cut&&(0,G.jsxs)(Yd,{title:w(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,G.jsx)(la,{size:9}),w(`cut`)]}),a&&e.entry.linkTarget&&(0,G.jsxs)(Zd,{$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,G.jsx)(Ca,{size:9}),(0,G.jsx)(`span`,{children:e.entry.linkTarget})]})]}),u.map(t=>(0,G.jsx)(Qd,{children:t.id===`tags`?(0,G.jsx)($d,{onClick:t=>{t.stopPropagation(),b(e.entry,t.clientX,t.clientY)},title:w(`edit_tags`),type:`button`,children:e.tags.length>0?e.tags.map(e=>{let t=p?.[e]??`#64748b`;return(0,G.jsx)(ef,{$color:t,$ink:qc(t),children:e},e)}):(0,G.jsx)(tf,{children:`+`})}):t.id===`linkStatus`&&e.entry.linkValid===!1?(0,G.jsx)(nf,{children:w(`broken`)}):t.id===`modified`?(0,G.jsx)(Ia,{value:e.entry.modified}):t.id===`created`?(0,G.jsx)(Ia,{value:e.entry.created}):Ru(t.id,e.entry,d,f,w)},t.id))]})}),sd=j.span`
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
`,cd=j.span`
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
`,ld=j.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,ud=j.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,dd=j.span`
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
`,fd=j.button`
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
`,pd=j.span`
    width: 7px;
    height: 2px;
    border-radius: 1px;
    background: #fff;
`,md=j.div`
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
`,hd=j.button`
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
`,gd=j(hd)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,_d=j.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,vd=j.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,yd=j.div`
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
`,bd=j.button`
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
`,xd=j.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,Sd=j.div`
    height: 6px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.35);
    }
`,Cd=j.div`
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    min-height: 0;
    background: rgba(var(--bg-rgb), 0.42);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,wd=j.div`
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
`,Td=j.span`
    font-family: var(--font-mono);
    font-size: 9px;
`,Ed=j.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    /* The window is placed by the grid itself; the browser must not move it a second time. */
    overflow-anchor: none;
    padding: 12px 14px 24px;
`,Dd=j.div`
    flex: none;
`,Od=j.section`
    & + & {
        margin-top: 22px;
    }
`,kd=j.h3`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-muted);
`,Ad=j.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,jd=j.span`
    flex: 1;
    height: 1px;
    background: linear-gradient(to right, var(--border-color), transparent);
`,Md=j.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(${({$size:e})=>e+42}px, 1fr));
    grid-auto-rows: ${({$size:e})=>e}px;
    gap: 10px;
    align-content: start;
`,Nd=j.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,Pd=j.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,Fd=j.span`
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
`,Id=j.div`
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
`,Ld=j.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,Rd=j.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`,zd=j.span`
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
`,Bd=j.span`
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
`,Vd=j.span`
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
`;function Hd(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function Ud(e){return`color-mix(in srgb, ${Hd(e)} 62%, var(--text-primary))`}function Wd(e,t){return`color-mix(in srgb, ${Hd(e)} ${t}%, transparent)`}function Gd({code:e,title:t,mark:n=!1}){let r=n?Jd:qd;return(0,G.jsx)(Kd,{$mark:n,title:t,children:Bu(e).map(t=>(0,G.jsx)(r,{$tone:Vu(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var Kd=j.span`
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
`,qd=j.span`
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
`,Jd=j.span`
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
`,Yd=j.span`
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
`,Xd=j.input`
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
`,Zd=j.span`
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
`,Qd=j.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,$d=j.button`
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
`,ef=j.span`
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
`,tf=j.span`
    color: var(--text-muted);
    font-size: 11px;
`,nf=j.span`
    color: #fca5a5;
`,rf=j.div`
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
`,af=j.div`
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
`,of=j.span`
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
`,sf=j.div`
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
`,cf=j.span`
    width: 100%;
    overflow: hidden;
    color: ${({$broken:e})=>e?`#f87171`:`var(--text-secondary)`};
    text-align: left;
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`,lf=j.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,uf=j.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,df=j.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,ff=j.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,pf=j.p`
    font-size: 13px;
    color: var(--text-muted);
`,mf=j.p`
    max-width: 620px;
    font-family: var(--font-mono);
    font-size: 12px;
    color: #fca5a5;
    text-align: center;
    word-break: break-word;
`,hf=50,gf=160;function _f({git:e}){let t=D(),n=(0,z.useRef)(null),r=(0,z.useRef)(null),i=(0,z.useRef)(0),a=(0,z.useRef)(!1),[o,s]=(0,z.useState)(!1),[c,l]=(0,z.useState)(null),[u,d]=(0,z.useState)([]),[f,p]=(0,z.useState)(!1),[m,h]=(0,z.useState)(!1),[g,_]=(0,z.useState)(null),v=vf(e),y=e.detached?t(`git_detached`):e.branch||t(`git`),x=(0,z.useCallback)(async(e,n,r)=>{if(!r&&a.current)return;a.current=!0;let o=++i.current;h(!0),_(null);try{let t=await ao(e,n,hf);if(o!==i.current)return;d(e=>r?t.commits:[...e,...t.commits]),p(t.hasMore)}catch(e){o===i.current&&_(e instanceof Error?e.message:t(`git_log_failed`))}finally{o===i.current&&(a.current=!1,h(!1))}},[t]),S=()=>{let t=n.current?.getBoundingClientRect();t&&(l({right:window.innerWidth-t.right,bottom:window.innerHeight-t.top+8}),s(!0),d([]),p(!1),a.current=!1,x(e.root,0,!0))},C=(0,z.useCallback)(()=>s(!1),[]),w=(0,z.useCallback)(()=>{f&&!a.current&&x(e.root,u.length,!1)},[u.length,e.root,f,x]);(0,z.useEffect)(()=>{if(!o)return;let e=e=>{let t=e.target;t instanceof Element&&(t.closest(`[data-git-panel]`)||t.closest(`[data-git-chip]`))||C()},t=e=>{e.key===`Escape`&&C()},n=()=>C();return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`resize`,n),window.addEventListener(`blur`,n),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`resize`,n),window.removeEventListener(`blur`,n)}},[o,C]),(0,z.useEffect)(()=>{s(!1)},[e.root]),(0,z.useEffect)(()=>{let e=r.current;o&&e&&f&&!m&&e.scrollHeight<=e.clientHeight+4&&w()},[o,u.length,f,m,w]);let T=v===`pending`?[e.ahead>0?t(`git_ahead`,{count:e.ahead}):``,e.behind>0?t(`git_behind`,{count:e.behind}):``].filter(Boolean).join(` · `):t(v===`synced`?`git_synced`:`git_no_upstream`);return(0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)(Tf,{$open:o,$state:v,"aria-expanded":o,"data-git-chip":!0,onClick:()=>o?C():S(),ref:n,title:[y,T,e.changed>0?b(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`):``,e.root].filter(Boolean).join(`
`),type:`button`,children:[(0,G.jsx)(_i,{size:11}),(0,G.jsx)(Ef,{children:y}),v===`synced`&&(0,G.jsx)(Of,{$state:`synced`,title:t(`git_synced`),children:(0,G.jsx)(Si,{size:9})}),v===`pending`&&(0,G.jsxs)(G.Fragment,{children:[e.ahead>0&&(0,G.jsxs)(Of,{$state:`pending`,children:[`↑`,e.ahead]}),e.behind>0&&(0,G.jsxs)(Of,{$state:`pending`,children:[`↓`,e.behind]})]}),v===`local`&&(0,G.jsx)(Df,{title:t(`git_no_upstream`)}),e.changed>0&&(0,G.jsx)(kf,{children:e.changed})]}),o&&c&&(0,go.createPortal)((0,G.jsxs)(Af,{$bottom:c.bottom,$right:c.right,"aria-label":t(`git`),"data-git-panel":!0,role:`dialog`,children:[(0,G.jsxs)(jf,{children:[(0,G.jsxs)(Mf,{children:[(0,G.jsx)(_i,{size:12}),t(`git`)]}),(0,G.jsx)(Nf,{"aria-label":t(`close`),onClick:C,title:t(`close`),type:`button`,children:(0,G.jsx)(Ci,{size:10})})]}),(0,G.jsx)(Pf,{title:e.root,children:e.root}),(0,G.jsxs)(Ff,{children:[(0,G.jsxs)(If,{title:y,children:[(0,G.jsx)(_i,{size:10}),y]}),e.upstream&&(0,G.jsxs)(Lf,{children:[`→ `,e.upstream]}),(0,G.jsxs)(Rf,{$state:v,children:[v===`synced`&&(0,G.jsx)(Si,{size:9}),T]})]}),e.changed>0&&(0,G.jsxs)(zf,{children:[(0,G.jsx)(Bf,{}),b(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`)]}),(0,G.jsxs)(Vf,{children:[t(`commits`),u.length>0&&(0,G.jsxs)(Hf,{children:[u.length,f?`+`:``]})]}),(0,G.jsxs)(Uf,{onScroll:e=>{let t=e.currentTarget;t.scrollTop+t.clientHeight>=t.scrollHeight-gf&&w()},ref:r,children:[u.length===0&&!g&&(0,G.jsx)($f,{children:t(m?`git_loading_commits`:`no_commits_yet`)}),u.map(e=>(0,G.jsx)(bf,{commit:e},e.hash)),m&&u.length>0&&(0,G.jsx)(np,{children:t(`git_loading_commits`)}),g&&(0,G.jsxs)(ep,{children:[(0,G.jsx)(`span`,{children:g}),(0,G.jsx)(tp,{onClick:()=>void x(e.root,u.length,u.length===0),type:`button`,children:t(`refresh`)})]})]})]}),document.body)]})}function vf(e){return e.upstream?e.ahead>0||e.behind>0?`pending`:`synced`:`local`}function yf(e){return(e.refs??``).split(`,`).map(e=>e.trim()).filter(Boolean)}function bf({commit:e}){let t=yf(e),n=t.slice(0,2);return(0,G.jsxs)(Wf,{children:[(0,G.jsxs)(Gf,{children:[(0,G.jsx)(Kf,{title:e.hash,children:e.short}),(0,G.jsx)(qf,{title:e.subject,children:e.subject})]}),(0,G.jsxs)(Jf,{children:[(0,G.jsx)(`span`,{children:e.author}),(0,G.jsx)(Yf,{children:`·`}),(0,G.jsx)(Ia,{value:Date.parse(e.date)}),n.length>0&&(0,G.jsxs)(Xf,{children:[n.map(e=>(0,G.jsx)(Zf,{title:e,children:e},e)),t.length>n.length&&(0,G.jsxs)(Qf,{children:[`+`,t.length-n.length]})]})]})]})}function xf(e){return`color-mix(in srgb, ${e} 62%, var(--text-primary))`}function Sf(e,t){return`color-mix(in srgb, ${e} ${t}%, transparent)`}var Cf=`#58c982`,wf=`#e7b341`,Tf=j.button`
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
`,Ef=j.span`
    overflow: hidden;
    max-width: 170px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Df=j.span`
    width: 5px;
    height: 5px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${xf(wf)};
`,Of=j.span`
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    color: ${({$state:e})=>xf(e===`synced`?Cf:wf)};
`,kf=j.span`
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
`,Af=j.div`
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
    ${_o}
    ${xe}
`,jf=j.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-shrink: 0;
    padding: 10px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,Mf=j.span`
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
`,Nf=j.button`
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
`,Pf=j.div`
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
`,Ff=j.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
    flex-shrink: 0;
    padding: 8px 12px;
    border-bottom: 1px solid var(--border-color);
`,If=j.span`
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
`,Lf=j.span`
    overflow: hidden;
    max-width: 150px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Rf=j.span`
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
`,zf=j.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    padding: 6px 12px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-size: 10px;
`,Bf=j.span`
    width: 6px;
    height: 6px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);
`,Vf=j.div`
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
`,Hf=j.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--bg-rgb), 0.55);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8.5px;
    letter-spacing: 0;
`,Uf=j.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 0 6px;
`,Wf=j.div`
    padding: 6px 7px;
    border-radius: var(--radius-sm);

    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,Gf=j.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Kf=j.span`
    flex-shrink: 0;
    padding: 0 4px;
    border: 1px solid rgba(var(--accent-rgb), 0.22);
    border-radius: 3px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    line-height: 15px;
`,qf=j.span`
    overflow: hidden;
    min-width: 0;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Jf=j.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 3px;
    min-width: 0;
    color: var(--text-muted);
    font-size: 9.5px;
    white-space: nowrap;
`,Yf=j.span`
    opacity: 0.6;
`,Xf=j.span`
    display: inline-flex;
    gap: 4px;
    overflow: hidden;
    margin-left: auto;
`,Zf=j.span`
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
`,Qf=j.span`
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
`,$f=j.p`
    margin: 0;
    padding: 22px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,ep=j.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 14px 12px;
    color: #f07171;
    font-size: 10.5px;
`,tp=j.button`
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
`,np=j.div`
    padding: 9px 8px 12px;
    color: var(--text-muted);
    font-size: 9.5px;
    text-align: center;
`,rp=1500,ip=20;function ap(){let e=D(),t=(0,z.useRef)(null),[n,r]=(0,z.useState)(null),[i,a]=(0,z.useState)(!1),[o,s]=(0,z.useState)(null);(0,z.useEffect)(()=>{let e=!0,t=()=>Ce().then(t=>{e&&r(t)},()=>{e&&r(null)});t();let n=window.setInterval(t,rp);return()=>{e=!1,window.clearInterval(n)}},[]);let c=n?.indexing??[],l=n?.encryption??[],u=c.length+l.length;(0,z.useEffect)(()=>{u===0&&a(!1)},[u]);let d=()=>{let e=t.current?.getBoundingClientRect();e&&(s({right:window.innerWidth-e.right,bottom:window.innerHeight-e.top+8}),a(!0))},f=(0,z.useCallback)(()=>a(!1),[]);return(0,z.useEffect)(()=>{if(!i)return;let e=e=>{let t=e.target;t instanceof Element&&(t.closest(`[data-background-panel]`)||t.closest(`[data-background-chip]`))||f()},t=e=>{e.key===`Escape`&&f()},n=()=>f();return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`resize`,n),window.addEventListener(`blur`,n),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`resize`,n),window.removeEventListener(`blur`,n)}},[i,f]),u===0?null:(0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)(op,{$open:i,"aria-expanded":i,"data-background-chip":!0,onClick:()=>i?f():d(),ref:t,title:e(`background_tasks`),type:`button`,children:[(0,G.jsx)(bi,{size:11}),(0,G.jsx)(sp,{children:u>9?`9+`:u})]}),i&&o&&(0,go.createPortal)((0,G.jsxs)(cp,{$bottom:o.bottom,$right:o.right,"aria-label":e(`background_tasks`),"data-background-panel":!0,role:`dialog`,children:[(0,G.jsxs)(lp,{children:[(0,G.jsxs)(up,{children:[(0,G.jsx)(bi,{size:12}),e(`background_tasks`)]}),(0,G.jsx)(dp,{"aria-label":e(`close`),onClick:f,title:e(`close`),type:`button`,children:(0,G.jsx)(Ci,{size:10})})]}),(0,G.jsxs)(fp,{children:[c.length>0&&(0,G.jsxs)(pp,{children:[(0,G.jsxs)(mp,{children:[e(`index_tasks`),(0,G.jsx)(hp,{children:c.length})]}),c.slice(0,ip).map(e=>(0,G.jsx)(gp,{title:e,children:e},e)),c.length>ip&&(0,G.jsxs)(_p,{children:[`+`,c.length-ip]})]}),l.length>0&&(0,G.jsxs)(pp,{children:[(0,G.jsxs)(mp,{children:[e(`encryption`),(0,G.jsx)(hp,{children:l.length})]}),l.slice(0,ip).map(e=>(0,G.jsx)(gp,{title:e,children:e},e)),l.length>ip&&(0,G.jsxs)(_p,{children:[`+`,l.length-ip]})]})]})]}),document.body)]})}var op=j.button`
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
`,sp=j.span`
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
`,cp=j.div`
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
    ${_o}
    ${xe}
`,lp=j.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-shrink: 0;
    padding: 10px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,up=j.span`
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
`,dp=j.button`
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
`,fp=j.div`
    display: flex;
    flex-direction: column;
    gap: 14px;
    overflow-y: auto;
    padding: 12px;
`,pp=j.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,mp=j.div`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 0 2px 4px;
    font-size: 9.5px;
    font-weight: 600;
    color: var(--text-tertiary);
    letter-spacing: 0.08em;
    text-transform: uppercase;
`,hp=j.span`
    min-width: 15px;
    padding: 0 4px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    text-align: center;
`,gp=j.div`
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
`,_p=j.span`
    padding: 2px 4px;
    color: var(--text-tertiary);
    font-family: var(--font-mono);
    font-size: 9.5px;
`,vp={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`,history:`history`},yp=`yafm://`,bp={overview:`home`,home:`home`,settings:`settings`,recycle:`recycle`,gallery:`gallery`,history:`history`};function xp(e){let t=e.toLowerCase();return t.startsWith(`yafm://`)&&!t.startsWith(`yafm://share/`)}function Sp(e){return`${yp}${e===`home`?`overview`:e}`}function Cp(e){return xp(e)?bp[e.slice(7).replace(/\/+$/,``).toLowerCase()]??null:null}function wp(e){let t=e.trim();if(t.length===0)return null;if(!xp(t))return t;let n=bp[t.slice(7).replace(/\/+$/,``).toLowerCase()];return n?Sp(n):null}function Tp({location:e,size:t=13}){switch(Cp(e)){case`home`:return(0,G.jsx)(ri,{size:t});case`settings`:return(0,G.jsx)(mi,{size:t});case`recycle`:return(0,G.jsx)(xi,{size:t});case`gallery`:return(0,G.jsx)(ii,{size:t});default:return y(e)?(0,G.jsx)(Mi,{size:t}):(0,G.jsx)(ii,{size:t})}}function Ep(e){let t=e.replace(/[\\/]+$/,``),n=Math.max(t.lastIndexOf(`\\`),t.lastIndexOf(`/`));return n>=0?t.slice(n+1):t}function Dp(){let e=D();return t=>{let n=Cp(t);return n?e(vp[n]):Ep(t)}}var Op=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBwUBAQEBAQEAAAAAAAAAAAAAAAEAAgMEEAEBAQEBAAAAAAAAAAAAAAAAERIBAhEBAQEBAQAAAAAAAAAAAAAAABEBEgL/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwDxxAmHhQpIJITECETAAiMajJRgw0UFLBNBhZpRNDQikijSDCKzgxpBiFZzqjSDCKygxpBiVZRRrFCqygRrFEayyEaxQqsYEbQsLVZQI2hYDWcUaQsTWaRGgQEqFRNAAoEqFAgkgUkkSChc2QFCoAEYMLNCDDc4MLNKMPDZI3SQY05w0LNZw3PJ4bnlM1nk2WmTZLNZQctsjlM1lkctcjlDpllZbZHKFYZHLbKiVY5WW2VkqschlvAiNYZCOiFyl0wyEb5DLTWawhY6Ml75TVYd4WN8liarCBG0L3garKBGkCJus4DSFiawiMoCQDRBoqGAEhNBjLFLBhoaJndJDQ8NzyWaSG55PzybnlM7pIaNMmymKzybnlrzybJZ3WfPJueWnPIxMVnk0aQYhus4aNIomaTI5PBiFJFDxRKkijSKIVnFGkUKrOKNIojWWQy2gRGschltAiNY5LlvAharn75LHRCxNZrn7wuXRC98lrPTm7wsdHfJe+U3mufvAjbvkIm6wgRtC94m6ygNIEDVZwIeBAaaGh4fnGHGs4bLTJueUzus8n55ac8mymN1nzyfnk/OGhZ3Sc8mjSGgZ3WcNzh4MLFLBhkgEGIUAFVUhCWqpGRaFKh0SjUoZEo1IyLVUTIKqkICkggQyRZwI1CIse8LG3eBFWqwyXvl0QsLVc/fJO+XT3yTvlN5rn75LHR3hcpuueFjfvkvfKarDvCxvCwN5rXJ8tOeTZc3nrPnk3PLTnDQs0mTQ0NEzSwYaCmSwySCSKUZEqpUNVSUvelRpQrPQaMXLWhWWg0oY10tMdBoxRvpaYaWlDy30tMNLSi5b6GsNDpRct6qw0PPQXLejWGjaQjajWOjaSjREo0A4BRBCBDJFnAjQIqc1lC5bQIms1z98ly6IWKt5rn75Ll0d4XIrWa2gw0FlwpYIiQCSqgEAoUwmoUnel70qH0Gmfel71qGNNF0z0XRh5a6L30y0Xvow8ttF0y0XTUMbaDTHS0oeWug0y0FMPLbS0x0qoY20tMNLSgjfRtOfQ6EUb6HTDS0ouXRo3PTm0bnoQcunRuenNo2hBy6NG059G0II6NGrn0aiCN6NY6NpkRoiU1CgqAIIFhwCJ3gRoCaooKqYwIUtLWooelpKHemGG70tJ3pa1DGmid6TvSUwxp30XTOlrUajTvovekpe9Mah6FZ0KYYehSUKTD0KShTDGlLSVBQ9VZ1VGNKqzqqUaUayqqUa0ayqoUbaNphRoXLfno2nPRoZjp0bnpzaNpDl089G05tG56Zg5dXPRuenLz0fnpkcunRq5+ejaEZjoo1hz0bnWRG1FlTVkQ6LRBhKWkpa7ZijSlpO9LWoYbvS96Wl71rMMNS0tLTGoaloUtMMHvS1FMMGhQAtQQRSlUgTS6CSQJIIEkikCSFAgoKBIwRpUFD0azGoRpRrKjQo2puemFGgR0c9G56c/OmoHLo56Pz05tG56ZjPLp56Pz05uejc9MwcunRtObno+hBy6OehrDno2mYzCUKWlr0Qw1LQBqGCAATEAgSHQSJgAKiRUKSKoaJEgQ8SVJAh4okzR4oCQDxRIgHgREoGiiJQMgioUCCSSQggRo0qCPRrMyEaUedZUaFG3On056asxmN9H56c9NoCOjno2nPz0NA5aoE9DIIUjAQgUCGJIAhkUWKGSRIoeIAkA8USIEaBEiRQ8CIkih4okzgRpAiNJAjSBEqzih4ojWcCNIEBZxQ8CAkA8BEoHgQEqGKBAhAEUCCNRpUEejSJCNaNZCFHckndySQlAkkkkkAQpAEKSBCkgQpAAMkioUiAGSBUYESwIdJEgQ6BZRRpAiLOBGkCAs4EaBAWcUaQIDWcCNIERZo8CAkiPABKjRQIooQgQgi+ikndwSQJCCRSSBIUCQggqFSgoFUIKCqpCgqSESpIUkkkkggSCSEAUBgSCBDIGlhY0AEkCNEDWUCNIERpIEPFBSzgRpFAWcCNIESpIoeKAs0eBEXYgoV3chRaFShwpaFKhlSVVKHqpKFSh6FLVUoaqkqqUPVSKoQ9Gs6NSh6qSqpRpVWdGpQ4s6qBGiJRoUMi0aAKBJGQIJJCCEQgCgFBFihkiSKHAEkCNEkzgRpFAWcUPFERoVFegDQQdSGhQRSqoJIaFBJDUCSVVBJDVQSA1UEENGlFIUkgNQCEI0qSNRpRCMNBBDRKI0CkABkkEKBBCkkgFIHEAgikkCkkU//2Q==`,kp=`/assets/bloom-BpfZWiaG.mp4`,Ap=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBQcBAQEBAQEAAAAAAAAAAAAAAAABAgMEEAEBAQEBAQAAAAAAAAAAAAAAEQESAkERAQEBAQAAAAAAAAAAAAAAAAARAUH/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwD4lUhdHABSWIkk1ESQtZiJCmsxAEYMaiAoaGjUQhoaGjUQkGHg8tRGcGNOR5WIzijXkeViVjBjXkeVhWMGNeVCFYxRryuVisYo15DcIrFRrCxFJAjSFgpEeFiRQA0SRSoQZjSSSaqAUy0GCkipAkVkhTjGEkLUQBEY1EBQ0GNRCw0NDRrMZJDQ+YbPLUQkND55Ny1mMs+TctOT8tRGXI8teTcrEY8m5a8jyqMeR5bcjyQY8rltyPKjDlct+VysGHIcujkOQc/Icujku+RXPyEdHIckVzwsdELyiueBG+4XfJGmMCNYG4kXGUA8CMxrCAeBGdxoqFMxQAQZaBDFEVmIwY5xzCDmGhsxqISGzDQ2Y3mMlhobk/K5iEhs8tOT55bzEZZ5Pnlrnk3Kxlnyblpnk3Koz5Ny0hooz5HMaQYqE5XLSCozgw6EJFDpSEih0BIuTqCs+Q5ahFVlyHLaBAYcl5dELuCufkm+XTyXfKDm5LuOnfJN8jTm5LHRyTfKNMIEbb5LuMxWMBruBGdxqskcIzuNYRGgMbjSg5h4bPKRyJD55Pnk+eWoyzzybPLXPJs8tZiM88nzy0zybPK5iEzybPLTPJs8qhM8m5PBioXkYYWgoiiIkCqgotVUMiVVQ6J0qBxrOqg0qZ0aB0WqimBUQUCCgLCxoERWW4TlvAgrn3yTfLphd8iuXcLy6d8l3yzxXNvkkdO4TlNaxz8ljeF3yyrCBG24WM61jXk3LXkc8o5M88n5aZ5NGkJnk2eWmeTRQmYbMNBVCwRSokFDdUMiUvSjSlrPou+lRrQ6ZdF6UbdB0x6DoG/QdMOl0o26XTDoegjboenP0PQRv0PTn6HoI6Oh6c/RugdFGufo3QN6NYZ6P0K1FlRrKtEWjRVAhgQJCb5bQEVhvkvLeByiubfJN8unkm+UXHPvkm46eS8o1jaGhoaI5kh4hVAFBVBAtLWoh6FZ7pd9LBpvom+ib6JvpRr0TfTPfROlRrvovTLfRd9BG3RemNDpVjXpdMaFCNug6ZdBQjbpdMaqLG3S6Y1UI36XTCjTdI6Oh6c/Q9FHR0bPTn6HPQR056P05c9Gz0EdWejZ6c2ejdIOrNGufPRs9IropmGejVBqiUzKiEQopYEOCDLfJeW8LEaFAFajmYN0tJvpqDSk30TfRN9LBp0TpnvovSxGm+idM90taGm+ib6Z0tFadFrOhQh99FpKqENQpKqLD0KRVCGoUtVCGqpFRYeqkqCNKqRUI0qrOjUI16GsaNKRt0bPTCjmhHRno2enPTUI6c9Hz05c9Gz0hHXno+enJno+ekHX0bPTlz0fPSDppq5s9Hz0it6LGm6QaIlGsqy30XpnQ6d4wfou6z6LurA++ib6JS7qhqXdLS1SGpaBRYNLUAQaWoBYgSCAkkAQgKgEEEkkEgQCgQCgSVYKoJCGo0iKRpRrOjSkbUc1jRqUjo6HPTCmpUjoz0fPTmz0bPSEdWej56cuejZ6Qjrz0bPTlz0bPSDqz0frHLno3SDKl3S7pXpSGpaBVINBAqwAEAiAUBQMoBQh4oikgQ8UBnFGkCAQGkLEQoHigpIB0BEYGQqMEAEMBFSSZEkkVJIBVBIGo0glGlHNZUag3o1jRzSkdGejZ6c9NUHTno3Tm6NRIZJPUAhBQAMghUeKCwiPFBISKNIECEih4ogSBGkUUZxQ8UBnFGkCAzijSBEGcCNYEBlAjWBEGcCNIEQZwI0gIEA8CMhEeBEUqFMgJJFSSQSSSrBGlQQ9GkFKRpRrOqg7YMMnsIWKHQQkGGQQsUMoEKJgCAhSgBDIQsUMgLFDIQkUMhSRQ4QQkCNIEQZwI1gQGUUaQIgzgRpAjIygRrAiDKKNIEZGcBpAiKzUOEQJAaQIypEYIighSKApIJJIPURge0gJIEklEgVAUACGRaqqGRaqBgCoQUCAUCAUCQSSQSSAAhkhCwIcEISBDxIsZwsawIiM4EaQIis4EaQIyM4WNYEQZwI1gRlWcBpAiKQI0iiDOI8UFegiqvYCi0KIZUtCqHoUlCiHqZ1UQ9VZ1URpVWdGgeqkoUGlVZ1UGlGs6qDSolVBoqSqoNESqoHRaqimRaKApJAEKRSxQUgSKHSDOBGkCMqzijSBEGcCNIoKzgRpFEGcCNIog0oVaHx60GhSoBoUErKqoAA0KgEGqglBqoJEGqggFVAA0aUQGqgIDVQTIZUEBqOFNgoiAsqKAUBQCioQFFSSQQCCKkkgEUFIpYoKAIEMCD//2Q==`,jp=`/assets/drift-BRBSQL2_.mp4`,Mp=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFoAAAMBAQEAAAAAAAAAAAAAAAEAAgMEBwEBAQEBAQAAAAAAAAAAAAAAAAECAwQQAQEBAQEAAAAAAAAAAAAAAAARARICEQEBAQEAAAAAAAAAAAAAAAAAEQES/8AAEQgA2AGAAwEiAAIRAAMRAP/aAAwDAQACEQMRAD8A8aAl5HpJJVCSRkklQkjFQCIiAVQxQCMGIJGKgwRMMXDFqoFcCFElcMKIK4YogrhgICNIYKzgNIEVUFUKCSJFAiRQIgikkikQKKJARoklBmSWXMkiqAJEQCJVCVQwAGKgwImDFQYURFRcGBEQYuDEqxnBjWGFOWcPLWGFWM4Y0hi0jOBGsMSkZcmNoEWkZQI1hi05YwxrA5KRlAjWBFpGUCNIECMy0gQqsyqGCpIlFAkigJKKSSKgiKOaREYIkYqDAiYMVmKhSIioqKgREVFxWeUqxnFZi4qJSIgxcHMKsRBi4MKvKIMXDCrEQxYxKsRDFwwpEQxcMCIgRpDFpyyh5awIU5ZQI1gRacsoEbQItTlhuBG24EKkYwI2iItIyhjSJi0jOA0gQqxANIkEgoEUCJBIqgxliJioqKgREGNIMFiIrlcVmJSIzFRcVEa5ZxUXBiVYmDFCLEwqIsASQhJIEkikkiEQIowwKNAww0RQgRRBEMWARnAjSFanLKJjWBFqcsYEbRMWnLGBG0TCpGMCNYEEjKBGkCKM4DSBBRiovkYxUiMxUXmKhV5RFRcGIsTBi4KLEwYJFhJIEkFgJTQqxFGooUiVdNZ01YlaUKzppErSmsqasK1o1lTSFa01nTUi1rRrKjSLWtLOjUjVWKKNRVEKIpCDRRYjcCNElIzgRpAi1OWUTG0CFTlhExvExacsYEbRO4tSNIMXBjCxMGKgwaiRgwgAgRBAKFVBCp3QqxKtNRU1qMbq6FRU1YzWlCs+grUStKFZ00iVdNZ0KsStKazppCtKNZU0hW1HpjRpFrWjWNNSLW9VWHQ9JFreqrDpVZjea2o1jVVI1mtc1TLpVZjeasUUUaqgIoBAigSrEQI0gQpGXIRrAi1IoSQICFWIQChViCmhU7rUZ3VVNTQrWYxujuhUboVrMZqqmpoVYzRoVNTutRldCpBYiqFTSRBpqSQVTUEgumoIq6NZiIujWdGkWtKqsqakVtRrHNVUjWa26VWFVWY1mt6qsKrpncazW+aqsM1WazG81tmqrHNVWY3mtSijWY1mrIGs60SJRYmgAV1jnVVNTQ3WoxR3U7oVNazGd0aFTU1rMY3VVNCg1ENTukFjJApaINSICQgIKkICAEBASEkgSBASBASBQUakoLGoEVdVWVGo01qqxo5rMVtV5rDNVWdxqt80axzVVncbzW+aqsM1VZjea3qqwqs9M7jVbUWVVWY3mooVNCu8cRoUAajJAKGtIUiCpAJKpAASqRIKhCJBRUiQWAkSCiETDFQwSIhUARJVACJKiJEkSEAiCEJJCCaBQVRqSiqqqgorWjWY1mK1qqxqs1I1W1VWNGsxvNb5qqwzVZrMaqgEHaJCBKkSRBSARhVIkqCBABRCJKgUiSoiRJUQiIYqESIhiwUiIVhBIiBGkCIkRCuAEQVGBEFUCCRMKgQiSoiQCIIsJJQEQKKoagQXRqBZaaVVZDUV0kQdHWEkqQCJCASQiSoFIBJEJJEAiQAiAhJIARIAAkSBCJFiQiwgkTAiyJEQIuEIzCNIYiRmDSJgRJijAiQVChAJIkJJRSICgRAUV2AS29BJAQkKCoopIggFKpRACIJCmhRIUgJSRFECAkCFEgQEgRRAigBEAJIoJhgkIkIshEQI0AIiBFwxEiIDSGBGZi4YEQVwEIkqhiEdFCppdHSjQCmiUTU0FSqCppEqqaimiVVNTQqpV01FCiVdNRTQq6amhQrShU0iVdNRRFqqKKahV0UUi1ZSNQokKRaIgUUSBRRJIEkooQSSgQwSlEwxRCJhURYkxRCJpoF0ZIEqyaFICGhSVQCSIQJEJpBQaaBEEkBBICgRAgJARaNGpEXBopUijSAookBRRopFFwSSNEQFFwiA4ypIkAMEigRKKBEg/9k=`,Np=`/assets/ember-CtSz0YxR.mp4`,Pp=[{name:`blue`,accent:`#3b82f6`,secondary:`#6366f1`},{name:`indigo`,accent:`#6366f1`,secondary:`#8b5cf6`},{name:`violet`,accent:`#8b5cf6`,secondary:`#d946ef`},{name:`teal`,accent:`#14b8a6`,secondary:`#0ea5e9`},{name:`green`,accent:`#22c55e`,secondary:`#14b8a6`},{name:`amber`,accent:`#f59e0b`,secondary:`#f97316`},{name:`rose`,accent:`#f43f5e`,secondary:`#ec4899`},{name:`slate`,accent:`#64748b`,secondary:`#94a3b8`}],Fp=[{id:`aurora`,name:`aurora`},{id:`dunes`,name:`dunes`},{id:`tide`,name:`tide`}],Ip=[{id:`builtin:video:drift`,name:`drift`,url:jp,poster:Ap},{id:`builtin:video:ember`,name:`ember`,url:Np,poster:Mp},{id:`builtin:video:bloom`,name:`bloom`,url:kp,poster:Op}],Lp=Fp.map(e=>({...e,variants:Pp.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:Up(Wp(e.id,t,!1)),lightUrl:Up(Wp(e.id,t,!0))}))})),Rp=[{id:`ridgeline`,name:`ridgeline`},{id:`skyline`,name:`skyline`},{id:`orbit`,name:`orbit`}].flatMap(e=>Pp.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:Up(Gp(e.id,t,!1)),lightUrl:Up(Gp(e.id,t,!0))}))),zp=new Map([...Lp.flatMap(e=>e.variants),...Rp].map(e=>[e.id,e])),Bp=new Map(Ip.map(e=>[e.id,e]));function Vp(e,t=`dark`){if(Bp.has(e))return Bp.get(e).url;let n=zp.get(e)??zp.get(`builtin:${e.split(`:`)[1]??``}:indigo`);return n?t===`light`?n.lightUrl:n.url:null}function Hp(e){return Bp.has(e)}function Up(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}function Wp(e,t,n){return e===`dunes`?Zp(t,n):e===`tide`?Qp(t,n):Xp(t,n)}function Gp(e,t,n){return e===`skyline`?qp(t,n):e===`orbit`?Jp(t,n):Kp(t,n)}function Kp({accent:e,secondary:t},n){let r=$(t,n?`#e8eefc`:`#05070f`,n?.9:.86),i=$(e,n?`#f6f8ff`:`#0b1020`,n?.84:.72),a=$(t,n?`#dbe3f0`:`#0a0f1d`,n?.55:.66),o=$(e,n?`#c3cfdf`:`#060a14`,n?.6:.74),s=n?`#e9eefb`:`#05070d`,c=$(e,n?`#a9b8cc`:`#03050a`,n?.62:.9);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function qp({accent:e,secondary:t},n){let r=$(t,n?`#e9eefc`:`#07040d`,n?.9:.84),i=$(e,n?`#f4f6ff`:`#100716`,n?.82:.7),a=$(e,n?`#b7c4d6`:`#08050e`,n?.7:.82),o=$(t,n?`#c9d3e2`:`#0b0613`,n?.66:.78),s=[[60,560,110],[190,470,90],[300,620,130],[450,390,100],[570,510,120],[710,330,110],[840,580,150],[1010,450,90],[1120,360,120],[1260,540,110],[1390,420,100],[1510,590,150],[1680,460,120],[1820,520,100]].map(([t,n,r],i)=>`<rect x="${t}" y="${n}" width="${r}" height="${1080-n}" fill="${i%2?a:o}" opacity="0.92"/>`+Array.from({length:5},(a,o)=>`<rect x="${t+14}" y="${n+24+o*34}" width="${Math.max(8,r-28)}" height="9" fill="${e}" opacity="${.16+i%3*.05}"/>`).join(``)).join(``);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function Jp({accent:e,secondary:t},n){let r=$(e,n?`#eef3ff`:`#03050d`,n?.88:.9),i=$(t,n?`#f8faff`:`#05030c`,n?.9:.94),a=$(t,e,.35),o=Array.from({length:90},(e,t)=>`<circle cx="${(t*197+83)%1920}" cy="${(t*311+149)%1080}" r="${t%9==0?2.4:1.2}" fill="${n?`#64748b`:`#ffffff`}" opacity="${.18+t%5*.08}"/>`).join(``);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function Yp(e){let t=e.replace(`#`,``),n=t.length===3?t.split(``).map(e=>e+e).join(``):t;return[Number.parseInt(n.slice(0,2),16),Number.parseInt(n.slice(2,4),16),Number.parseInt(n.slice(4,6),16)]}function $(e,t,n){let[r,i,a]=Yp(e),[o,s,c]=Yp(t),l=(e,t)=>Math.round(e+(t-e)*n);return`#${[l(r,o),l(i,s),l(a,c)].map(e=>e.toString(16).padStart(2,`0`)).join(``)}`}function Xp({accent:e,secondary:t},n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}function Zp({accent:e,secondary:t},n){let r=$(t,n?`#fff4e2`:`#120a05`,n?.9:.84),i=$(t,n?`#fff8ee`:`#1c0f07`,n?.82:.7),a=$(e,t,.25),o=$(e,n?`#e2cdae`:`#160b04`,n?.5:.55),s=$(e,n?`#ecdcc2`:`#1a0d05`,n?.6:.7),c=$(e,n?`#d9c1a2`:`#0b0603`,n?.7:.82);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}function Qp({accent:e,secondary:t},n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}var $p=/\.(mp4|webm|mov|m4v|ogv|mkv|avi|wmv)$/i;function em(e){return $p.test(e)}function tm({settings:e,theme:t}){let n=e?.backgroundSource??null,r=n?.startsWith(`url:`)?n.slice(4):c(n)?n:null,i=n?.startsWith(`file:`)?n.slice(5):null,a=Ge(i),o=n?.startsWith(`builtin:`)?Vp(n,t):r??a,s=r===null?i===null?n!==null&&Hp(n):em(i):em(r.split(/[?#]/)[0]);if(!n||!o)return null;let l=`blur(${e?.backgroundBlur??F().backgroundBlur}px) saturate(${e?.backgroundSaturation??F().backgroundSaturation}%) brightness(${e?.backgroundBrightness??F().backgroundBrightness}%)`;return(0,G.jsxs)(nm,{"aria-hidden":!0,children:[s?(0,G.jsx)(im,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:o,style:{filter:l}}):(0,G.jsx)(rm,{src:o,style:{filter:l}}),(0,G.jsx)(am,{})]})}var nm=j.div`
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
`,rm=j.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,im=j.video`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,am=j.div`
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(var(--bg-rgb), 0.28), rgba(var(--bg-rgb), 0.5)),
    radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.08), transparent 60%);

    /* The light artwork is drawn pale already, so it only keeps a faint accent glow. */
    html[data-theme="light"] & {
        background: radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.06), transparent 60%);
    }
`;function om({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=D(),s=(0,z.useRef)(null),[c,l]=(0,z.useState)(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return(0,z.useEffect)(()=>{s.current?.focus();let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200),r=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),i()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,r,!0),()=>{window.clearInterval(t),window.removeEventListener(`keydown`,r,!0)}},[n,i]),(0,go.createPortal)((0,G.jsx)(um,{onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,G.jsxs)(dm,{role:`alertdialog`,"aria-modal":`true`,children:[(0,G.jsx)(fm,{children:o(`protected_folder`)}),(0,G.jsx)(pm,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),(0,G.jsx)(mm,{children:t.map(e=>(0,G.jsxs)(hm,{children:[(0,G.jsx)(gm,{children:e.path}),(0,G.jsx)(_m,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),(0,G.jsx)(vm,{children:sm(o,u,r??!1)}),(0,G.jsx)(ym,{children:cm(o,u)}),(0,G.jsx)(bm,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),(0,G.jsxs)(xm,{children:[(0,G.jsx)(Sm,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),(0,G.jsx)(Cm,{disabled:c>0,onClick:a,type:`button`,children:c>0?lm(o,u,c):lm(o,u,0)})]})]})}),document.body)}function sm(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function cm(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function lm(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var um=j.div`
    position: fixed;
    inset: 0;
    z-index: 3500;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.76);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    ${Ie}
`,dm=j.div`
    width: min(560px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${R}
`,fm=j.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,pm=j.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,mm=j.div`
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
`,hm=j.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,gm=j.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,_m=j.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,vm=j.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,ym=j.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,bm=j.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,xm=j.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,Sm=j.button`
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
`,Cm=j.button`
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
`;function wm({title:e,initial:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=D(),[o,s]=(0,z.useState)(t),c=(0,z.useRef)(null);(0,z.useEffect)(()=>{c.current?.focus(),c.current?.select()},[]),(0,z.useEffect)(()=>{let e=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),r())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[r]);let l=()=>{let e=o.trim();e.length>0&&i(e)};return(0,go.createPortal)((0,G.jsx)(Tm,{onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,G.jsxs)(Em,{"aria-modal":`true`,role:`dialog`,children:[(0,G.jsx)(Dm,{children:e}),(0,G.jsx)(Om,{"aria-label":e,onChange:e=>s(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),l())},ref:c,value:o}),(0,G.jsxs)(km,{children:[(0,G.jsx)(Am,{onClick:r,type:`button`,children:a(`cancel`)}),(0,G.jsx)(jm,{disabled:o.trim().length===0,onClick:l,type:`button`,children:n})]})]})}),document.body)}var Tm=j.div`
    position: fixed;
    inset: 0;
    z-index: 3000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
    ${Ie}
`,Em=j.div`
    width: min(440px, 100%);
    padding: 20px 22px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-elevated);
    box-shadow: var(--shadow-dialog);
    ${R}
`,Dm=j.h3`
    margin-bottom: 14px;
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
`,Om=j.input`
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
`,km=j.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 18px;
`,Am=j.button`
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
`,jm=j(Am)`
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
`;function Mm(){let e=D(),[t,n]=(0,z.useState)(null),r=(0,z.useRef)(null),i=(0,z.useRef)(null);(0,z.useEffect)(()=>(eo(e=>new Promise(t=>{r.current=t,n(e)})),()=>eo(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return(0,z.useEffect)(()=>{if(t===null)return;i.current?.focus();let e=e=>{(e.key===`Escape`||e.key===`Enter`)&&(e.preventDefault(),e.stopPropagation(),a())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[t]),t===null?null:(0,go.createPortal)((0,G.jsx)(Nm,{onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,G.jsxs)(Pm,{role:`alertdialog`,"aria-modal":`true`,children:[(0,G.jsx)(Fm,{children:e(`notice`)}),(0,G.jsx)(Im,{children:t}),(0,G.jsx)(Lm,{children:(0,G.jsx)(Rm,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var Nm=j.div`
    position: fixed;
    inset: 0;
    z-index: 3000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
    ${Ie}
`,Pm=j.div`
    width: min(440px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${R}
`,Fm=j.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,Im=j.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`,Lm=j.div`
    display: flex;
    justify-content: flex-end;
`,Rm=j.button`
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
`;function zm({value:e,onPick:t,onClose:n,allowDefault:r=!0}){let i=D(),a=(0,z.useRef)(null),o=(0,z.useRef)(null),[s,c]=(0,z.useState)(null);return(0,z.useLayoutEffect)(()=>{let e=a.current?.parentElement;if(!e)return;let t=e.getBoundingClientRect();c({top:t.bottom+6,left:t.left})},[]),(0,z.useLayoutEffect)(()=>{if(!s||!o.current)return;let e=o.current.getBoundingClientRect(),t=e.bottom>window.innerHeight-8?Math.max(8,s.top-e.height-12):s.top,n=e.right>window.innerWidth-8?Math.max(8,window.innerWidth-e.width-8):s.left;(t!==s.top||n!==s.left)&&c({top:t,left:n})},[s]),(0,z.useEffect)(()=>{if(!n)return;let e=e=>{e.target?.closest(`[data-icon-menu]`)||n()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,n),window.addEventListener(`resize`,n),document.addEventListener(`scroll`,n,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,n),window.removeEventListener(`resize`,n),document.removeEventListener(`scroll`,n,!0)}},[n]),(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(`span`,{ref:a,style:{display:`none`}}),s&&(0,go.createPortal)((0,G.jsxs)(Bm,{"data-icon-menu":`true`,onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),ref:o,style:{position:`fixed`,top:s.top,left:s.left},children:[Object.keys(ec).map(n=>(0,G.jsx)(Vm,{$active:e===n,onClick:()=>t(n),title:n,type:`button`,children:ec[n](16)},n)),(0,G.jsx)(Vm,{onClick:async()=>{let e=await Za([`.png`,`.ico`,`.svg`,`.jpg`,`.jpeg`,`.webp`]);e&&t(`file:${e}`)},title:i(`choose_an_image`),type:`button`,children:(0,G.jsx)(ui,{size:13})}),r&&(0,G.jsx)(Vm,{$active:!e,onClick:()=>t(null),title:i(`default`),type:`button`,children:(0,G.jsx)(Ci,{size:12})})]}),document.body)]})}var Bm=j.div`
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
`,Vm=j.button`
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
`,Hm=[{bit:256,group:`owner`,action:`read`},{bit:128,group:`owner`,action:`write`},{bit:64,group:`owner`,action:`execute`},{bit:32,group:`group`,action:`read`},{bit:16,group:`group`,action:`write`},{bit:8,group:`group`,action:`execute`},{bit:4,group:`other`,action:`read`},{bit:2,group:`other`,action:`write`},{bit:1,group:`other`,action:`execute`}];function Um({request:e}){let t=D(),n=(0,z.useRef)(null),r=e.items.length===1,i=e.canUseSystemSheet,[a,o]=(0,z.useState)(`general`),[s,c]=(0,z.useState)(e.items[0]),[l,u]=(0,z.useState)(s.name),[d,f]=(0,z.useState)(eh(s,`ReadOnly`)),[p,m]=(0,z.useState)(eh(s,`Hidden`)),[g,_]=(0,z.useState)(eh(s,`Archive`)),[y,b]=(0,z.useState)(s.unixModeValue??0),[x,S]=(0,z.useState)(!1),[C,w]=(0,z.useState)(null),[T,E]=(0,z.useState)(null),[O,k]=(0,z.useState)(!1),ee=(0,z.useRef)(!1),[A,te]=(0,z.useState)(null),[j,ne]=(0,z.useState)(0),[re,M]=(0,z.useState)(``),[ie,N]=(0,z.useState)([]),[ae,oe]=(0,z.useState)({}),[se,ce]=(0,z.useState)(!1),[le,ue]=(0,z.useState)(!1),[de,fe]=(0,z.useState)(!1),pe=(0,z.useRef)(!1),me=r&&!s.error,he=r&&!s.directory&&!s.error,ge=me&&l.trim()!==s.name,P=me&&i&&(d!==eh(s,`ReadOnly`)||p!==eh(s,`Hidden`)||!s.directory&&g!==eh(s,`Archive`)),_e=me&&!i&&y!==(s.unixModeValue??0),F=me&&!i&&(_e||se&&s.directory),I=A!==null&&!Ym(ie,A.tags),ve=A!==null&&j!==A.rating,ye=A!==null&&re!==(A.comment??``),be=A!==null&&!Xm(ae,A.colors),xe=I||ve||ye||be,Ce=ge||P||F||xe,we=e=>{c(e),u(e.name),f(eh(e,`ReadOnly`)),m(eh(e,`Hidden`)),_(eh(e,`Archive`)),b(e.unixModeValue??0)},L=async()=>{if(!Ce||x)return!0;S(!0),w(null);try{let e=s.path;if(ge){let n=await It(e,l.trim());if(!n.ok)return w(n.error??t(`could_not_rename_the_entry`)),!1;e=n.path??e}if(P||F){let n=await bt({path:e,readOnly:i?d:void 0,hidden:i?p:void 0,archive:i&&!s.directory?g:void 0,unixMode:i?void 0:y,recursive:!i&&s.directory?se:void 0});if(!n.ok)return w(n.error??t(`could_not_change_the_properties`)),!1;n.info&&(we(n.info),e=n.info.path)}if(xe){if(!await St({path:e,tags:I?ie:void 0,rating:ve?j:void 0,comment:ye?re:void 0,colors:be?ae:void 0}))return w(t(`could_not_change_the_properties`)),!1;te({tags:[...ie],rating:j,comment:re.length>0?re:null,editable:!0,allTags:(A?.allTags??[]).map(e=>({...e,color:ae[e.name]??e.color})),colors:{...ae}})}if(ge&&!P&&!_e){let t=await yt(e);t&&we(t)}return!0}finally{S(!1)}},Te=()=>_t(),De=async()=>{await L()&&Te()};(0,z.useEffect)(()=>{a===`hashes`&&!ee.current&&he&&(ee.current=!0,k(!0),V(s.path).then(e=>E(e),()=>E({items:[]})).finally(()=>k(!1)))},[a,he,s.path]),(0,z.useEffect)(()=>{a===`details`&&!pe.current&&r&&(pe.current=!0,xt(s.path).then(e=>{e&&(te(e),ne(e.rating),M(e.comment??``),N(e.tags),oe(e.colors))},()=>void 0))},[a,r,s.path]);let Oe=async()=>{let e=await yt(s.path);e&&we(e)},ke=async e=>{if(fe(!1),!me)return;let n=s.path.replace(/[\\/][^\\/]+$/,``),r=v(s.path),i=e===null?null:e.startsWith(`file:`)?e:`icon:${e}`;await Ee(n,r,i)?(c(e=>({...e,iconSource:i})),Se()):w(t(`could_not_change_the_properties`))};return(0,z.useEffect)(()=>{n.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),_t()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[]),(0,go.createPortal)((0,G.jsx)(nh,{onPointerDown:e=>{e.target===e.currentTarget&&Te()},children:(0,G.jsxs)(rh,{role:`dialog`,"aria-modal":`true`,"aria-label":t(`properties`),children:[(0,G.jsx)(ih,{children:r?(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(oh,{disabled:!me,onClick:()=>fe(e=>!e),title:me?t(`change_icon`):void 0,type:`button`,children:(0,G.jsx)($m,{info:s})}),de&&(0,G.jsx)(zm,{allowDefault:!0,onClose:()=>fe(!1),onPick:e=>void ke(e),value:s.iconSource?.startsWith(`icon:`)?s.iconSource.slice(5):void 0}),(0,G.jsxs)(sh,{children:[(0,G.jsx)(lh,{"aria-label":t(`name`),disabled:!me,onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Enter`&&De()},spellCheck:!1,value:l}),(0,G.jsx)(uh,{children:ka(s.name,s.directory,s.linkTarget,t)})]})]}):(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(oh,{children:(0,G.jsx)(ii,{size:30})}),(0,G.jsxs)(sh,{children:[(0,G.jsx)(ch,{children:t(`count_items`,{count:e.items.length})}),(0,G.jsx)(uh,{children:t(`selection`)})]})]})}),(0,G.jsx)(dh,{}),r&&(0,G.jsxs)(fh,{role:`tablist`,children:[(0,G.jsx)(ph,{$active:a===`general`,onClick:()=>o(`general`),role:`tab`,type:`button`,children:t(`general`)}),(0,G.jsx)(ph,{$active:a===`details`,onClick:()=>o(`details`),role:`tab`,type:`button`,children:t(`details`)}),he&&(0,G.jsx)(ph,{$active:a===`hashes`,onClick:()=>o(`hashes`),role:`tab`,type:`button`,children:t(`hashes`)}),!i&&(0,G.jsx)(ph,{$active:a===`permissions`,onClick:()=>o(`permissions`),role:`tab`,type:`button`,children:t(`permissions`)})]}),(0,G.jsxs)(mh,{children:[r?s.error?(0,G.jsx)(sg,{children:s.error}):a===`general`?(0,G.jsx)(Wm,{info:s,readOnly:d,hidden:p,archive:g,windows:i,editable:me,onRefresh:()=>void Oe(),onReadOnly:f,onHidden:m,onArchive:_}):a===`details`?(0,G.jsx)(Gm,{info:s,editable:me&&A!==null,allTags:A?.allTags??[],tags:ie,colors:ae,rating:j,comment:re,onTags:N,onColors:oe,onRating:ne,onComment:M}):a===`hashes`?(0,G.jsx)(Km,{hashes:T,hashing:O}):(0,G.jsx)(qm,{info:s,mode:y,recursive:se,advanced:le,onAdvanced:ue,onRecursive:ce,onChange:b}):(0,G.jsx)(rg,{children:e.items.map(e=>(0,G.jsxs)(ig,{children:[(0,G.jsx)(ag,{title:e.path,children:e.name}),(0,G.jsx)(og,{children:e.error?e.error:e.directory?t(`folder`):h(e.size)})]},e.path))}),C&&(0,G.jsx)(sg,{children:C})]}),(0,G.jsx)(dh,{}),(0,G.jsxs)(cg,{children:[i&&(0,G.jsx)(ug,{onClick:()=>void Ht(e.items.map(e=>e.path)),type:`button`,children:t(`windows_properties`)}),(0,G.jsx)(lg,{}),(0,G.jsx)(dg,{disabled:x,onClick:()=>void De(),ref:n,type:`button`,children:t(`ok`)}),(0,G.jsx)(dg,{disabled:x,onClick:Te,type:`button`,children:t(`cancel`)}),(0,G.jsx)(dg,{disabled:x||!Ce,onClick:()=>void L(),type:`button`,children:t(`apply`)})]})]})}),document.body)}function Wm({info:e,readOnly:n,hidden:r,archive:i,windows:a,editable:o,onRefresh:s,onReadOnly:c,onHidden:l,onArchive:u}){let d=D(),f=e.path.slice(0,Math.max(0,e.path.length-e.name.length-1)),p=Math.max(0,e.volumeTotal-e.volumeFree),m=e.volumeTotal>0?p/e.volumeTotal:0;return(0,G.jsxs)(gh,{children:[(0,G.jsxs)(_h,{children:[(0,G.jsx)(vh,{children:d(`general`)}),(0,G.jsx)(yh,{onClick:s,title:d(`refresh`),type:`button`,children:(0,G.jsx)(li,{size:12})})]}),(0,G.jsxs)(hh,{children:[(0,G.jsx)(Zm,{label:d(`type`),value:ka(e.name,e.directory,e.linkTarget,d)}),(0,G.jsx)(Zm,{label:d(`location`),value:f,wrap:!0}),(0,G.jsx)(Zm,{label:d(`size`),value:e.size>0?d(`bytes_in_parentheses`,{size:h(e.size),bytes:e.size.toLocaleString()}):`—`}),e.directory&&(0,G.jsx)(Zm,{label:d(`items`),value:d(`count_files_and_folders`,{files:e.fileCount,folders:e.folderCount})}),!e.directory&&e.sizeOnDisk>0&&(0,G.jsx)(Zm,{label:d(`size_on_disk`),value:h(e.sizeOnDisk)}),e.fileSystem&&(0,G.jsx)(Zm,{label:d(`filesystem`),value:e.fileSystem}),e.mountPoint&&(0,G.jsx)(Zm,{label:d(`mount_point`),value:e.mountPoint,wrap:!0}),e.mountSource&&(0,G.jsx)(Zm,{label:d(`mount_source`),value:e.mountSource,wrap:!0}),a?(0,G.jsx)(Zm,{label:d(`attributes`),value:(0,G.jsxs)(Kh,{children:[(0,G.jsx)(Qm,{checked:n,disabled:!o,label:d(`read_only`),onChange:c}),(0,G.jsx)(Qm,{checked:r,disabled:!o,label:d(`hidden`),onChange:l}),!e.directory&&(0,G.jsx)(Qm,{checked:i,disabled:!o,label:d(`archive`),onChange:u})]})}):(0,G.jsx)(Zm,{label:d(`attributes`),value:e.attributes.map(e=>th(d,e)).join(`, `)||`—`}),(0,G.jsx)(Zm,{label:d(`created`),value:(0,G.jsx)(Jm,{value:e.created})}),(0,G.jsx)(Zm,{label:d(`modified`),value:(0,G.jsx)(Jm,{value:e.modified})}),(0,G.jsx)(Zm,{label:d(`accessed`),value:(0,G.jsx)(Jm,{value:e.accessed})})]}),e.volumeTotal>0&&(0,G.jsxs)(xh,{children:[(0,G.jsxs)(Sh,{children:[(0,G.jsx)(`span`,{children:d(`free_space`)}),(0,G.jsxs)(`span`,{children:[h(e.volumeFree),` / `,h(e.volumeTotal)]})]}),(0,G.jsx)(Ch,{children:(0,G.jsx)(wh,{$tone:t(m),$width:Math.round(m*100)})}),(0,G.jsxs)(Th,{children:[Math.round((1-m)*100),`%`]})]})]})}function Gm({info:e,editable:t,allTags:n,tags:r,colors:i,rating:a,comment:o,onTags:s,onColors:c,onRating:l,onComment:u}){let d=D(),[f,p]=(0,z.useState)(``),[m,h]=(0,z.useState)(`#2dd4bf`),g=e=>i[e]??n.find(t=>t.name===e)?.color??`#64748b`,_=[...new Set([...n.map(e=>e.name),...r])].sort((e,t)=>e.localeCompare(t)),v=e=>s(r.includes(e)?r.filter(t=>t!==e):[...r,e]),y=(e,t)=>c({...i,[e]:t}),b=()=>{let e=f.trim();e.length!==0&&(r.includes(e)||s([...r,e]),c({...i,[e]:m}),p(``))};return(0,G.jsxs)(gh,{children:[(0,G.jsx)(_h,{children:(0,G.jsx)(vh,{children:d(`details`)})}),(0,G.jsxs)(hh,{children:[(0,G.jsx)(Zm,{label:d(`type`),value:ka(e.name,e.directory,e.linkTarget,d)}),(0,G.jsx)(Zm,{label:d(`path`),value:e.path,wrap:!0}),e.linkTarget&&(0,G.jsx)(Zm,{label:d(`link_target`),value:e.linkTarget,wrap:!0}),e.unixMode&&(0,G.jsx)(Zm,{label:d(`permissions`),value:(0,G.jsx)(Jh,{children:e.unixMode})})]}),(0,G.jsxs)(Eh,{children:[(0,G.jsx)(Dh,{children:d(`tags`)}),_.length>0&&(0,G.jsx)(kh,{children:_.map(e=>{let n=g(e),i=r.includes(e);return(0,G.jsxs)(Ah,{children:[(0,G.jsx)(Ec,{ariaLabel:d(`color_of_tag`,{tag:e}),disabled:!t,title:d(`change_this_tag_s_color`),value:n,onChange:t=>y(e,t)}),(0,G.jsxs)(jh,{$color:n,$ink:qc(n),$on:i,disabled:!t,onClick:()=>v(e),type:`button`,children:[i&&(0,G.jsx)(Si,{size:10}),(0,G.jsx)(`span`,{children:e})]})]},e)})}),(0,G.jsxs)(Oh,{children:[(0,G.jsx)(Ec,{ariaLabel:d(`color_of_the_new_tag`),disabled:!t,title:d(`color_of_the_new_tag`),value:m,onChange:h}),(0,G.jsx)(Mh,{disabled:!t,onChange:e=>p(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),b())},placeholder:d(`new_tag`),value:f}),(0,G.jsxs)(Nh,{disabled:!t||f.trim().length===0,onClick:b,type:`button`,children:[(0,G.jsx)(ui,{size:11}),d(`add`)]})]})]}),(0,G.jsxs)(Eh,{children:[(0,G.jsx)(Dh,{children:d(`rating`)}),(0,G.jsx)(Ph,{children:[1,2,3,4,5].map(e=>(0,G.jsx)(Fh,{$on:e<=a,"aria-label":String(e),disabled:!t,onClick:()=>l(a===e?0:e),type:`button`,children:(0,G.jsx)(Yi,{size:16})},e))})]}),(0,G.jsxs)(Eh,{children:[(0,G.jsx)(Dh,{children:d(`comment`)}),(0,G.jsx)(Ih,{disabled:!t,onChange:e=>u(e.target.value),rows:3,spellCheck:!1,value:o})]})]})}function Km({hashes:e,hashing:t}){let n=D(),[r,i]=(0,z.useState)(``);if(t||!e)return(0,G.jsxs)(Yh,{children:[n(`calculating`),`…`]});if(e.error)return(0,G.jsx)(sg,{children:e.error});let a=(e.items??[]).filter(e=>e.value.length>0),o=r.trim().toLowerCase(),s=o.length>0?a.some(e=>e.value.toLowerCase()===o):null;return(0,G.jsxs)(`div`,{children:[(0,G.jsx)(hh,{children:a.map(e=>(0,G.jsx)(Zm,{label:e.name,value:(0,G.jsxs)(Xh,{children:[(0,G.jsx)(Zh,{children:e.value}),(0,G.jsx)(Qh,{onClick:()=>void navigator.clipboard.writeText(e.value),title:n(`copy`),type:`button`,children:(0,G.jsx)(ca,{size:11})})]}),wrap:!0},e.name))}),(0,G.jsxs)($h,{children:[(0,G.jsx)(eg,{children:n(`paste_a_hash_to_compare`)}),(0,G.jsx)(tg,{onChange:e=>i(e.target.value),placeholder:`…`,spellCheck:!1,value:r}),s!==null&&(0,G.jsx)(ng,{$ok:s,children:n(s?`hash_matches`:`hash_does_not_match`)})]})]})}function qm({info:e,mode:t,recursive:n,advanced:r,onAdvanced:i,onRecursive:a,onChange:o}){let s=D(),c=(0,z.useMemo)(()=>Hm.map((e,n)=>(t&e.bit)===0?`-`:`rwx`[n%3]).join(``),[t]),l=4|!!e.directory,u=6|!!e.directory,d=[{value:0,label:s(`no_access`)},{value:l,label:s(`view_only`)},{value:u,label:s(`can_view_and_modify`)}],f=e=>Hm.filter(t=>t.group===e).reduce((e,n)=>(t&n.bit)===0?e:e|n.bit,0),p=(e,n)=>{let r=Hm.filter(t=>t.group===e).reduce((e,t)=>e|t.bit,0);o(t&~r|n&r)};return(0,G.jsxs)(gh,{children:[(0,G.jsx)(_h,{children:(0,G.jsx)(vh,{children:s(`permissions`)})}),(0,G.jsxs)(hh,{children:[(0,G.jsx)(Zm,{label:s(`permissions`),value:(0,G.jsx)(Jh,{children:c})}),e.owner&&(0,G.jsx)(Zm,{label:s(`owner`),value:e.owner}),e.group&&(0,G.jsx)(Zm,{label:s(`group`),value:e.group})]}),(0,G.jsxs)(Eh,{children:[(0,G.jsx)(Dh,{children:s(`permissions`)}),[`owner`,`group`,`other`].map(e=>(0,G.jsxs)(Lh,{children:[(0,G.jsx)(Rh,{children:s(e)}),(0,G.jsx)(zh,{onChange:t=>p(e,Number(t.target.value)),value:f(e),children:d.map(e=>(0,G.jsx)(`option`,{value:e.value,children:e.label},e.value))})]},e))]}),(0,G.jsxs)(Eh,{children:[(0,G.jsxs)(Bh,{onClick:()=>i(!r),type:`button`,children:[(0,G.jsx)(`span`,{children:r?`▾`:`▸`}),s(`advanced_permissions`)]}),r&&(0,G.jsxs)(Vh,{children:[(0,G.jsx)(Uh,{}),(0,G.jsx)(Uh,{children:s(`read`)}),(0,G.jsx)(Uh,{children:s(`write`)}),(0,G.jsx)(Uh,{children:s(`execute`)}),[`owner`,`group`,`other`].map(e=>(0,G.jsxs)(Hh,{children:[(0,G.jsx)(Uh,{children:s(e)}),Hm.filter(t=>t.group===e).map(e=>(0,G.jsx)(Uh,{children:(0,G.jsx)(`input`,{checked:(t&e.bit)!==0,onChange:n=>o(n.target.checked?t|e.bit:t&~e.bit),type:`checkbox`})},e.bit))]},e))]})]}),e.directory&&(0,G.jsx)(Eh,{children:(0,G.jsx)(Qm,{checked:n,label:s(`apply_to_all_subfolders`),onChange:a})})]})}function Jm({value:e}){let t=(0,z.useSyncExternalStore)(Pa,Fa),n=d(e),r=o(e,t);return(0,G.jsxs)(`span`,{children:[n,r!==n&&(0,G.jsxs)(bh,{children:[` · `,r]})]})}function Ym(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}function Xm(e,t){let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>e[n]===t[n])}function Zm({label:e,value:t,wrap:n=!1}){return(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(Wh,{children:e}),(0,G.jsx)(Gh,{$wrap:n,title:typeof t==`string`?t:void 0,children:t})]})}function Qm({checked:e,disabled:t=!1,label:n,onChange:r}){return(0,G.jsxs)(qh,{$disabled:t,children:[(0,G.jsx)(`input`,{checked:e,disabled:t,onChange:e=>r(e.target.checked),type:`checkbox`}),n]})}function $m({info:e}){let t=e.iconSource,n=t?.startsWith(`file:`)?t.slice(5):null,r=Pe(n),i=L(t?null:e.path,e.directory,!0);return t?.startsWith(`icon:`)?(0,G.jsx)(Da,{name:t.slice(5),size:30}):r?(0,G.jsx)(ah,{alt:``,src:r}):i?(0,G.jsx)(ah,{alt:``,src:i}):e.directory?(0,G.jsx)(ii,{size:30}):(0,G.jsx)(ai,{size:30})}function eh(e,t){return e.attributes.some(e=>e.toLowerCase()===t.toLowerCase())}function th(e,t){switch(t.toLowerCase()){case`readonly`:return e(`read_only`);case`hidden`:return e(`hidden`);case`system`:return e(`system`);case`directory`:return e(`folder`);case`archive`:return e(`archive`);case`compressed`:return e(`compressed`);case`encrypted`:return e(`encrypted`);case`reparsepoint`:return e(`link`);case`temporary`:return e(`temporary`);default:return t}}var nh=j.div`
    position: fixed;
    inset: 0;
    z-index: 3400;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.64);
    ${Ie}
`,rh=j.div`
    display: flex;
    flex-direction: column;
    width: min(540px, 100%);
    max-height: min(760px, 88vh);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${R}
`,ih=j.div`
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    padding: 16px 18px 12px;
`,ah=j.img`
    width: 34px;
    height: 34px;
    object-fit: contain;
`,oh=j.button`    display: grid;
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
`,sh=j.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    flex: 1;
`,ch=j.div`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,lh=j.input`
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
`,uh=j.div`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,dh=j.hr`
    height: 0;
    margin: 0;
    border: 0;
    border-top: 1px solid var(--border-color);
`,fh=j.div`
    display: flex;
    gap: 2px;
    padding: 8px 18px 0;
`,ph=j.button`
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
`,mh=j.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
`,hh=j.div`
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr);
    gap: 7px 12px;
    padding: 12px 18px 14px;
`,gh=j.div`
    display: flex;
    flex-direction: column;
`,_h=j.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 18px 0;
`,vh=j.div`
    color: var(--text-muted);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
`,yh=j.button`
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
`,bh=j.span`
    color: var(--text-muted);
`,xh=j.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 0 18px 14px;
`,Sh=j.div`
    display: flex;
    justify-content: space-between;
    gap: 10px;
    color: var(--text-muted);
    font-size: 11px;
`,Ch=j.div`
    height: 6px;
    overflow: hidden;
    border-radius: 3px;
    background: var(--bg-input);
`,wh=j.div`
    height: 100%;
    width: ${({$width:e})=>e}%;
    background: ${({$tone:e})=>e};
    border-radius: 3px;
`,Th=j.div`
    color: var(--text-muted);
    font-size: 10.5px;
    text-align: right;
`,Eh=j.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,Dh=j.div`
    color: var(--text-muted);
    font-size: 11px;
`,Oh=j.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px;
`,kh=j.div`
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 2px;
`,Ah=j.div`
    display: inline-flex;
    align-items: center;
    gap: 3px;
`,jh=j.button`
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
`,Mh=j.input`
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
`,Nh=j.button`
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
`,Ph=j.div`
    display: flex;
    gap: 2px;
`,Fh=j.button`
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
`,Ih=j.textarea`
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
`,Lh=j.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,Rh=j.span`
    flex: 0 0 96px;
    color: var(--text-muted);
    font-size: 11.5px;
`,zh=j.select`
    flex: 1;
    padding: 4px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
`,Bh=j.button`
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
`,Vh=j.div`
    display: grid;
    grid-template-columns: 96px repeat(3, 1fr);
    gap: 5px 10px;
    margin-top: 6px;
`,Hh=j.div`
    display: contents;
`,Uh=j.div`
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
`,Wh=j.div`
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,Gh=j.div`
    overflow: ${({$wrap:e})=>e?`visible`:`hidden`};
    color: var(--text-primary);
    font-size: 11.5px;
    line-height: 1.5;
    text-overflow: ellipsis;
    ${({$wrap:e})=>e?`overflow-wrap: anywhere;`:`white-space: nowrap;`}
`,Kh=j.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    align-items: center;
`,qh=j.label`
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
`,Jh=j.span`
    font-family: var(--font-mono);
`,Yh=j.p`
    margin: 0;
    padding: 14px 18px;
    color: var(--text-muted);
    font-size: 11.5px;
`,Xh=j.span`
    display: flex;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
`,Zh=j.span`
    min-width: 0;
    overflow-wrap: anywhere;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.45;
`,Qh=j.button`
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
`,$h=j.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,eg=j.span`
    color: var(--text-muted);
    font-size: 11px;
`,tg=j.input`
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
`,ng=j.span`
    color: ${({$ok:e})=>e?`#4ade80`:`#fca5a5`};
    font-size: 11px;
    font-weight: 600;
`,rg=j.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-height: 320px;
    overflow-y: auto;
    padding: 10px 18px 12px;
`,ig=j.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 2px 0;
`,ag=j.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,og=j.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 10.5px;
`,sg=j.p`
    margin: 0;
    padding: 0 18px 12px;
    color: #fca5a5;
    font-size: 11.5px;
`,cg=j.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
`,lg=j.div`
    flex: 1;
`,ug=j.button`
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
`,dg=j.button`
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
`,fg=`yafm.conflicts.last`;function pg(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function mg({conflicts:e,move:t,defaultAction:n,remember:r,onResolve:i,title:a,subtitle:o}){let s=D(),c=(r?pg(qa(fg)):null)??pg(n),[l,u]=(0,z.useState)(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&c===`overwrite`?`skip`:c,name:e.suggestedName}]))),f=(0,z.useRef)(null),p=(e,t)=>u(n=>({...n,[e]:{...n[e],...t}})),m=t=>u(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),g=e.every(e=>{let t=l[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return(0,z.useEffect)(()=>{f.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),i(null)):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[i]),(0,go.createPortal)((0,G.jsx)(gg,{onPointerDown:e=>{e.target===e.currentTarget&&i(null)},children:(0,G.jsxs)(_g,{"aria-label":s(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[(0,G.jsxs)(vg,{children:[(0,G.jsx)(yg,{children:a??s(`copy_conflicts`)}),(0,G.jsx)(bg,{children:o??(0,G.jsxs)(G.Fragment,{children:[s(t?`move_1_item`:`copy_1_item`),` · `,s(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&(0,G.jsxs)(Eg,{children:[(0,G.jsx)(Dg,{children:s(`apply_to_all`)}),(0,G.jsx)(Ig,{$on:!1,onClick:()=>m(`overwrite`),type:`button`,children:s(`overwrite`)}),(0,G.jsx)(Ig,{$on:!1,onClick:()=>m(`rename`),type:`button`,children:s(`rename`)}),(0,G.jsx)(Ig,{$on:!1,onClick:()=>m(`skip`),type:`button`,children:s(`skip`)})]}),(0,G.jsx)(xg,{children:e.map(e=>{let t=l[e.source],n=e.targetModified>0&&e.sourceModified===e.targetModified,r=e.targetCreated>0&&e.sourceCreated===e.targetCreated,i=e.sourceModified>0&&e.targetModified>0&&e.sourceModified<e.targetModified,a=e.sourceModified>0&&e.targetModified>0&&e.sourceModified>e.targetModified,o=e.sourceCreated>0&&e.sourceCreated>e.targetCreated,c=e.sourceCreated>0&&e.targetCreated>0&&e.sourceCreated<e.targetCreated;return(0,G.jsxs)(Sg,{children:[(0,G.jsxs)(Cg,{children:[(0,G.jsxs)(wg,{title:e.source,children:[(0,G.jsx)(hg,{directory:e.directory,path:e.source}),(0,G.jsx)(Og,{children:e.name})]}),(0,G.jsx)(Tg,{children:`→`}),(0,G.jsxs)(wg,{title:e.destination,children:[(0,G.jsx)(hg,{directory:e.directory,path:e.destination}),(0,G.jsx)(Og,{children:e.name})]}),e.samePath?(0,G.jsx)(Ag,{children:s(`this_is_the_same_path`)}):e.sourceModified===0?(0,G.jsx)(kg,{$older:!1,$newer:!1}):(0,G.jsx)(kg,{$older:i,$newer:a,children:s(i?`source_is_older`:a?`source_is_newer`:`same_time`)})]}),(0,G.jsxs)(jg,{children:[(0,G.jsx)(`span`,{}),(0,G.jsx)(Mg,{children:s(`source`)}),(0,G.jsx)(Mg,{children:s(`destination`)}),(0,G.jsxs)(Ng,{children:[s(`modified`),n&&(0,G.jsxs)(G.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,G.jsx)(Pg,{$new:a,children:d(e.sourceModified)}),(0,G.jsx)(Pg,{$new:i,children:e.targetModified>0?d(e.targetModified):`—`}),(0,G.jsxs)(Ng,{children:[s(`created`),r&&(0,G.jsxs)(G.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,G.jsx)(Pg,{$new:o,children:d(e.sourceCreated)}),(0,G.jsx)(Pg,{$new:c,children:e.targetCreated>0?d(e.targetCreated):`—`}),!e.directory&&(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(Ng,{children:s(`size`)}),(0,G.jsx)(Pg,{$new:e.sourceSize>e.targetSize,children:h(e.sourceSize)}),(0,G.jsx)(Pg,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?h(e.targetSize):`—`})]})]}),(0,G.jsxs)(Fg,{children:[(0,G.jsx)(Ig,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>p(e.source,{action:`overwrite`}),type:`button`,children:s(`overwrite`)}),(0,G.jsx)(Ig,{$on:t.action===`rename`,onClick:()=>p(e.source,{action:`rename`}),type:`button`,children:s(`rename`)}),(0,G.jsx)(Ig,{$on:t.action===`skip`,onClick:()=>p(e.source,{action:`skip`}),type:`button`,children:s(`skip`)})]}),t.action===`rename`&&(0,G.jsxs)(Lg,{children:[(0,G.jsx)(`input`,{onChange:t=>p(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),(0,G.jsx)(Rg,{onClick:()=>p(e.source,{name:e.suggestedName}),type:`button`,children:s(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&(0,G.jsx)(Ag,{children:s(`replace_the_whole_folder`)})]},e.source)})}),(0,G.jsxs)(zg,{children:[(0,G.jsx)(Bg,{}),(0,G.jsx)(Vg,{onClick:()=>i(null),type:`button`,children:s(`cancel`)}),(0,G.jsx)(Vg,{$primary:!0,disabled:!g,onClick:()=>{if(!g)return;let t=new Set,n=e.map(e=>{let n=l[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(r&&t.size===1){let[e]=[...t];Ja(fg,e)}i(n)},ref:f,type:`button`,children:s(`ok`)})]})]})}),document.body)}function hg({path:e,directory:t}){let n=L(e??null,t);return n?(0,G.jsx)(`img`,{alt:``,height:22,src:n,width:22}):t?(0,G.jsx)(ii,{size:22}):(0,G.jsx)(ai,{size:22})}var gg=j.div`
    position: fixed;
    inset: 0;
    z-index: 3450;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.64);
    ${Ie}
`,_g=j.div`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${R}
`,vg=j.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 15px 18px 10px;
`,yg=j.div`
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
`,bg=j.div`
    color: var(--text-muted);
    font-size: 10.5px;
`,xg=j.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 0 18px 12px;
`,Sg=j.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,Cg=j.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,wg=j.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
`,Tg=j.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 12px;
`,Eg=j.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 18px 10px;
`,Dg=j.span`
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 9.5px;
`,Og=j.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,kg=j.span`
    flex: 0 0 auto;
    margin-left: auto;
    color: ${({$older:e,$newer:t})=>e?`#fbbf24`:t?`#4ade80`:`var(--text-muted)`};
    font-size: 9.5px;
    font-weight: ${({$newer:e})=>e?600:400};
`,Ag=j.span`
    flex: 1;
    color: #fbbf24;
    font-size: 9.5px;
    text-align: right;
`,jg=j.div`
    display: grid;
    grid-template-columns: 62px minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 8px;
    padding-left: 22px;
`,Mg=j.span`
    color: var(--text-muted);
    font-size: 9px;
    text-transform: uppercase;
`,Ng=j.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,Pg=j.span`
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
`,Fg=j.div`
    display: flex;
    gap: 4px;
    padding-left: 22px;
`,Ig=j.button`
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
`,Lg=j.div`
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
`,Rg=j.button`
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
`,zg=j.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,Bg=j.div`
    flex: 1;
`,Vg=j.button`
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
`;function Hg(){let e=D(),[t,n]=(0,z.useState)(null);(0,z.useEffect)(()=>it(`fs.elevation.ask`,e=>n(e)),[]);let r=e=>{let r=t;n(null),r&&O.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return(0,G.jsx)(We,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function Ug(){let e=D(),[t,n]=(0,z.useState)(null),[r,i]=(0,z.useState)(``),a=(0,z.useRef)(null),o=(0,z.useRef)(null);(0,z.useEffect)(()=>(no((e,t)=>new Promise(r=>{a.current=r,i(``),n({archive:e,wrong:t})})),()=>no(null)),[]),(0,z.useEffect)(()=>{t&&window.setTimeout(()=>o.current?.focus(),0)},[t]);let s=e=>{let t=a.current;a.current=null,n(null),t?.(e)};if(!t)return null;let c=()=>{r.length>0&&s(r)};return(0,go.createPortal)((0,G.jsx)(Wg,{onPointerDown:e=>{e.target===e.currentTarget&&s(null)},children:(0,G.jsxs)(Gg,{role:`dialog`,"aria-modal":`true`,children:[(0,G.jsx)(Kg,{children:e(`archive_password`)}),(0,G.jsx)(qg,{children:t.wrong?e(`that_password_did_not_open_the_archive_try_again`):e(`this_archive_is_encrypted_enter_its_password`)}),(0,G.jsx)(Jg,{title:t.archive,children:t.archive}),(0,G.jsx)(Yg,{onChange:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),c()):e.key===`Escape`&&(e.preventDefault(),s(null))},ref:o,spellCheck:!1,type:`password`,value:r}),(0,G.jsxs)(Xg,{children:[(0,G.jsx)(Zg,{onClick:()=>s(null),type:`button`,children:e(`cancel`)}),(0,G.jsx)(Qg,{disabled:r.length===0,onClick:c,type:`button`,children:e(`ok`)})]})]})}),document.body)}var Wg=j.div`
    position: fixed;
    inset: 0;
    z-index: 3000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
    ${Ie}
`,Gg=j.div`
    width: min(430px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${R}
`,Kg=j.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,qg=j.p`
    margin: 0 0 8px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Jg=j.div`
    margin-bottom: 10px;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Yg=j.input`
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
`,Xg=j.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 16px;
`,Zg=j.button`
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
`,Qg=j(Zg)`
    border-color: rgba(var(--accent-rgb), 0.45);
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--text-primary);
`;function $g({query:e,mode:t,matchCase:n,regex:r,total:i,current:a,focusToken:o,compact:s=!1,placeholder:c,onQuery:l,onPrevious:u,onNext:d,onMatchCase:f,onRegex:p,onMode:m,onClose:h,onSelectMatches:g}){let _=D(),v=(0,z.useRef)(null),y=c??_(`search_this_folder`);(0,z.useEffect)(()=>{let e=v.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[o]);let b=e=>{e(),v.current?.focus()};return(0,G.jsxs)(e_,{children:[(0,G.jsx)(si,{}),(0,G.jsx)(t_,{"aria-label":y,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?u():d()),e.key===`Escape`&&(e.preventDefault(),h())},placeholder:y,ref:v,spellCheck:!1,value:e}),!s&&(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(n_,{children:i===0?`0/0`:`${a+1}/${i}`}),g&&(0,G.jsx)(r_,{disabled:i===0,onClick:g,title:_(`select_all_matches`),type:`button`,children:(0,G.jsx)(Si,{size:12})}),(0,G.jsx)(r_,{$chevron:!0,onClick:()=>b(u),title:_(`previous_match_shift_enter`),type:`button`,children:(0,G.jsx)(pi,{size:12})}),(0,G.jsx)(r_,{$chevron:!0,$down:!0,onClick:()=>b(d),title:_(`next_match_enter`),type:`button`,children:(0,G.jsx)(pi,{size:12})})]}),(0,G.jsx)(i_,{$on:n,onClick:()=>b(f),title:_(`match_case`),type:`button`,children:`Aa`}),(0,G.jsx)(i_,{$on:r,onClick:()=>b(p),title:_(`regular_expression`),type:`button`,children:`.*`}),!s&&(0,G.jsx)(a_,{$on:t===`hide`,onClick:()=>b(m),title:_(t===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:t===`hide`?(0,G.jsx)(Ti,{size:12}):(0,G.jsx)(wi,{size:12})}),(0,G.jsx)(r_,{onClick:h,title:_(`close_search_esc`),type:`button`,children:(0,G.jsx)(Ci,{size:12})})]})}var e_=j.div`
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
    ${He}
`,t_=j.input`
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
`,n_=j.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,r_=j.button`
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
`,i_=j.button`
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
`,a_=j(i_)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function o_({path:e,label:t,icon:n,focusToken:r,onNavigate:i,onContextMenu:a}){let o=D(),s=Ln(),[c,l]=(0,z.useState)(!1),[u,d]=(0,z.useState)(``),[f,p]=(0,z.useState)([]),[m,h]=(0,z.useState)(0),[g,_]=(0,z.useState)(null),[v,y]=(0,z.useState)(null),[b,x]=(0,z.useState)(null),S=(0,z.useRef)(null),C=(0,z.useRef)(null),w=(0,z.useRef)(0);(0,z.useEffect)(()=>{if(!Ul(e)){x(null);return}let t=Wl(e);if(!t){x(null);return}let n=!0;return Ll().then(e=>{if(!n)return;let r=e.find(e=>e.id===t.deviceId),i=r?.shares.find(e=>e.id===t.shareId);x({device:r?.name??t.deviceId,share:i?.name??t.shareId})},()=>n&&x(null)),()=>{n=!1}},[e]),(0,z.useEffect)(()=>{c||d(e.replace(/\\/g,`/`))},[e,c]),(0,z.useEffect)(()=>{r&&r!==w.current&&(w.current=r,d(e.replace(/\\/g,`/`)),l(!0))},[r,e]),(0,z.useEffect)(()=>{c&&S.current?.select()},[c]),(0,z.useEffect)(()=>{if(!c)return;let e=()=>l(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[c]);let T=()=>{d(e.replace(/\\/g,`/`)),l(!0)},E=t=>{let n=u.trim(),r=!!(t?.ctrlKey||t?.metaKey);l(!1),n.length>0&&(n!==e||r)&&i(n,r)};(0,z.useEffect)(()=>{if(!c){p([]);return}let e=u_(u);if(!e){p([]);return}let t=!1,n=window.setTimeout(()=>{Ye(e.parent,!1).then(n=>{if(t)return;let r=e.prefix.toLowerCase(),i=n.entries.filter(e=>e.isDirectory&&e.name.toLowerCase().startsWith(r)).sort((e,t)=>e.name.localeCompare(t.name)).slice(0,40).map(e=>({name:e.name,path:e.fullPath}));p(i),h(0)},()=>{t||p([])})},120);return()=>{t=!0,window.clearTimeout(n)}},[u,c]);let O=(e,t=!1)=>{l(!1),i(e.path,t)};if((0,z.useLayoutEffect)(()=>{if(!c){_(null);return}let e=()=>{let e=C.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);_({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[c]),c)return(0,G.jsxs)(g_,{onPointerDown:e=>e.stopPropagation(),ref:C,children:[(0,G.jsxs)(b_,{children:[(0,G.jsx)(`input`,{onChange:e=>d(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&f.length>0)e.preventDefault(),h(e=>(e+1)%f.length);else if(e.key===`ArrowUp`&&f.length>0)e.preventDefault(),h(e=>(e-1+f.length)%f.length);else if(e.key===`Tab`&&f.length>0){e.preventDefault();let t=f[Math.min(m,f.length-1)];d(`${t.path.replace(/\\/g,`/`)}/`)}else e.key===`Enter`?f.length>0?O(f[Math.min(m,f.length-1)],e.ctrlKey||e.metaKey):E(e):e.key===`Escape`&&(f.length>0?p([]):l(!1))},ref:S,spellCheck:!1,value:u}),(0,G.jsx)(x_,{onClick:()=>l(!1),title:o(`cancel`),type:`button`,children:(0,G.jsx)(Ci,{size:12})}),(0,G.jsx)(x_,{$apply:!0,onClick:E,onPointerDown:e=>e.stopPropagation(),title:o(`open_this_path`),type:`button`,children:(0,G.jsx)(Si,{size:14})})]}),f.length>0&&g&&(0,go.createPortal)((0,G.jsx)(__,{onPointerDown:e=>e.stopPropagation(),style:{left:g.left,top:g.top,width:g.width},children:f.map((e,t)=>(0,G.jsxs)(v_,{$active:t===m,onClick:t=>O(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>h(t),type:`button`,children:[(0,G.jsx)(il,{isDirectory:!0,name:e.name,path:e.path,size:14}),(0,G.jsx)(y_,{children:e.name})]},e.path))}),document.body)]});let k=t?[{label:t,path:e,icon:n}]:s_(e,b)??l_(e,s.places);return(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(d_,{onClick:T,title:o(`click_to_type_a_path`),children:k.map((t,n)=>(0,G.jsxs)(f_,{$last:n===k.length-1,children:[n>0&&(0,G.jsx)(m_,{children:(0,G.jsx)(pi,{size:9})}),(0,G.jsxs)(h_,{onClick:n=>{n.stopPropagation();let r=n.ctrlKey||n.metaKey;(r||t.path!==e)&&i(t.path,r)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),a?a(t.path,e.clientX,e.clientY):y({x:e.clientX,y:e.clientY,path:t.path})},type:`button`,children:[t.place?(0,G.jsx)(p_,{children:(0,G.jsx)(ac,{place:t.place,size:13})}):t.icon&&(0,G.jsx)(p_,{children:t.icon}),t.label]})]},t.path))}),v&&(0,G.jsx)(vo,{items:[{label:o(`open`),icon:(0,G.jsx)(fi,{size:14}),onSelect:()=>i(v.path)},{label:o(`open_in_new_tab`),icon:(0,G.jsx)(ui,{size:14}),onSelect:()=>i(v.path,!0)},{label:o(`copy_as_path`),icon:(0,G.jsx)(ca,{size:14}),separatorBefore:!0,onSelect:()=>void navigator.clipboard.writeText(v.path)},...xp(v.path)?[{label:o(`open_with`),icon:(0,G.jsx)(Pi,{size:14}),onSelect:()=>void Wt(v.path)},{label:o(`properties`),icon:(0,G.jsx)(mi,{size:14}),onSelect:()=>void Vt([v.path])}]:[]],onClose:()=>y(null),x:v.x,y:v.y})]})}function s_(e,t){let n=Wl(e);if(!n)return null;let r=Gl(n.deviceId,n.shareId),i=[{label:t?.device??n.deviceId,path:r,icon:(0,G.jsx)(na,{size:13})},{label:t?.share??n.shareId,path:r}],a=r;for(let e of n.path.split(`/`).filter(Boolean))a=`${a}/${encodeURIComponent(e)}`,i.push({label:e,path:a});return i}function c_(e){let t=e.includes(`\\`)?`\\`:`/`,n=e.split(/[\\/]/).filter(e=>e.length>0),r=[],i=t===`\\`?``:`/`;return n.forEach((e,n)=>{i=t===`\\`?n===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`:i===`/`?`/${e}`:`${i}/${e}`,r.push({label:e,path:i})}),r}function l_(e,t){let r=c_(e),i=-1,a=null;for(let e of Object.values(t)){if(e.name.trim().length===0)continue;let t=r.findIndex(t=>n(t.path,e.path));t>i&&(i=t,a=e)}return a&&i>=0&&r.splice(0,i+1,{label:a.name,path:r[i].path,place:a}),r}function u_(e){if(xp(e)||Ul(e))return null;let t=Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var d_=j.div`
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
`,f_=j.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,p_=j.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,m_=j.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,h_=j.button`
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
`,g_=j.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,__=j.div`
    position: fixed;
    z-index: 2600;
    max-height: 280px;
    padding: 4px;
    overflow-y: auto;
    ${_o}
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
`,v_=j.button`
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
`,y_=j.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,b_=j.div`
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
`,x_=j.button`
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
`;function S_({places:e,drives:r,recent:i,recentLimit:a,currentPath:o,activeKind:s,homePath:c=``,version:l=0,historyVersion:d=0,hiddenViews:f=[],hiddenPanels:p=[],asideRef:m,onNavigate:g,onOpenView:_}){let[y,b]=(0,z.useState)([]),x=D(),[S,C]=(0,z.useState)(null),w=Ln();(0,z.useEffect)(()=>{I().then(e=>{C(e),b(nc(e).filter(e=>e.pinned))},()=>{C(null),b([])})},[l]),(0,z.useEffect)(()=>{if(!O.available)return;let e=y.filter(e=>e.kind===`home`||e.kind===`folder`).map(e=>e.path||c).filter(e=>e.length>0);return O.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>O.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[y,c]);let T=t=>t.id===`quick`?e:(t.places??[]).map(t=>{let r=e.find(e=>n(e.path,t));return{name:S?.placeNames?.[t]??r?.name??(v(t)||t),path:t,kind:`folder`,icon:r?.icon??S?.placeIcons?.[t]??null}}),E=s===`files`;return(0,G.jsxs)(A_,{ref:m,onKeyDown:e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},children:[(0,G.jsxs)(j_,{children:[!f.includes(`home`)&&(0,G.jsxs)(I_,{$active:s===`home`,"data-sidebar-active":s===`home`?`true`:void 0,onClick:e=>_(`home`,hn(e)),title:x(`overview`),type:`button`,children:[(0,G.jsx)(Vi,{}),(0,G.jsx)(R_,{children:x(`overview`)})]}),!f.includes(`recycle`)&&(0,G.jsxs)(I_,{$active:s===`recycle`,"data-sidebar-active":s===`recycle`?`true`:void 0,onClick:e=>_(`recycle`,hn(e)),title:x(`recycle_bin`),type:`button`,children:[(0,G.jsx)(xi,{}),(0,G.jsx)(R_,{children:x(`recycle_bin`)})]}),!f.includes(`gallery`)&&(0,G.jsxs)(I_,{$active:s===`gallery`,"data-sidebar-active":s===`gallery`?`true`:void 0,onClick:e=>_(`gallery`,hn(e)),title:x(`gallery`),type:`button`,children:[(0,G.jsx)(ki,{}),(0,G.jsx)(R_,{children:x(`gallery`)})]}),!f.includes(`history`)&&(0,G.jsxs)(I_,{$active:s===`history`,"data-sidebar-active":s===`history`?`true`:void 0,onClick:e=>_(`history`,hn(e)),title:x(`history`),type:`button`,children:[(0,G.jsx)(vi,{}),(0,G.jsx)(R_,{children:x(`history`)})]})]}),y.filter(e=>!p.includes(e.kind)).map(e=>(0,G.jsxs)(N_,{children:[(0,G.jsxs)(I_,{as:`div`,$active:!1,children:[(0,G.jsx)(L_,{children:(0,G.jsx)(ic,{panel:e,size:16})}),(0,G.jsx)(R_,{children:x(e.title)})]}),(0,G.jsx)(P_,{children:(0,G.jsxs)(F_,{children:[e.kind===`quick`&&T(e).map(e=>(0,G.jsxs)(I_,{$active:E&&n(o,e.path),"data-sidebar-active":E&&n(o,e.path)?`true`:void 0,onClick:t=>g(e.path,hn(t)),title:e.path,type:`button`,children:[(0,G.jsx)(ac,{place:e}),(0,G.jsx)(R_,{children:e.name})]},e.path)),e.kind===`recent`&&i.slice(0,a).map(e=>{let t=Rn(w,e.path);return(0,G.jsxs)(I_,{$active:E&&n(o,e.path),onClick:t=>e.isDirectory?g(e.path,hn(t)):void Ne(e.path),title:e.path,type:`button`,children:[t&&w.useIcons?(0,G.jsx)(ac,{place:t}):(0,G.jsx)(il,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,G.jsx)(R_,{children:t?.name||e.name})]},e.path)}),e.kind===`frequent`&&(0,G.jsx)(T_,{historyVersion:d,onNavigate:g}),e.kind===`drives`&&r.map(e=>{let r=e.totalSize>0?1-e.freeSpace/e.totalSize:0;return(0,G.jsxs)(I_,{$active:E&&n(o,e.name),onClick:t=>g(e.name,hn(t)),title:e.name,type:`button`,children:[(0,G.jsx)(oi,{}),(0,G.jsxs)(R_,{children:[u(e),(0,G.jsxs)(z_,{children:[h(e.freeSpace),` free`]}),(0,G.jsx)(B_,{children:(0,G.jsx)(V_,{$used:r,$tone:t(r)})})]})]},e.name)}),e.kind===`favorites`&&(0,G.jsx)(D_,{favorites:S?.favorites??[],onNavigate:g}),e.kind===`share`&&(0,G.jsx)(E_,{onNavigate:g}),(e.kind===`home`||e.kind===`folder`)&&(0,G.jsx)(O_,{onNavigate:g,path:e.path||c})]})})]},e.id)),!f.includes(`settings`)&&(0,G.jsx)(M_,{children:(0,G.jsxs)(I_,{$active:s===`settings`,"data-sidebar-active":s===`settings`?`true`:void 0,onClick:e=>_(`settings`,hn(e)),title:x(`settings`),type:`button`,children:[(0,G.jsx)(mi,{}),(0,G.jsx)(R_,{children:x(`settings`)})]})})]})}var C_=10,w_=40;function T_({historyVersion:e=0,onNavigate:t}){let n=D(),[r,i]=(0,z.useState)(null),a=Ln();return(0,z.useEffect)(()=>{Je().then(i,()=>i([]))},[e]),(r??[]).slice(0,15).map(e=>{let r=Rn(a,e.path);return(0,G.jsxs)(I_,{$active:!1,onClick:n=>t(e.path,hn(n)),title:b(n,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),type:`button`,children:[r&&a.useIcons?(0,G.jsx)(ac,{place:r}):(0,G.jsx)(il,{isDirectory:!0,name:e.name,path:e.path,size:18}),(0,G.jsx)(R_,{children:r?.name||e.name})]},e.path)})}function E_({onNavigate:e}){let t=D(),[n,r]=(0,z.useState)(null);(0,z.useEffect)(()=>{Ll().then(r,()=>r([]))},[]),(0,z.useEffect)(()=>O.on(e=>{e.type===`share.peers`&&Ll().then(r,()=>void 0)}),[]);let i=(n??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return i.length===0?(0,G.jsx)(I_,{as:`div`,$active:!1,children:(0,G.jsx)(R_,{children:t(`nothing_is_shared_yet`)})}):(0,G.jsx)(G.Fragment,{children:i.map(({peer:t,share:n})=>(0,G.jsxs)(I_,{$active:!1,onClick:r=>e(Gl(t.id,n.id),hn(r)),title:`${t.name} · ${n.name}`,type:`button`,children:[(0,G.jsx)(na,{size:16}),(0,G.jsxs)(R_,{children:[n.name,(0,G.jsx)(z_,{children:t.name})]})]},`${t.id}:${n.id}`))})}function D_({favorites:e,onNavigate:t}){let n=D(),r=Ln();return e.length===0?(0,G.jsx)(I_,{as:`div`,$active:!1,children:(0,G.jsx)(R_,{children:n(`no_favorites_yet`)})}):(0,G.jsx)(G.Fragment,{children:e.map(e=>{let n=Rn(r,e.path);return(0,G.jsxs)(I_,{$active:!1,onClick:n=>e.isDirectory?t(e.path,hn(n)):void Ne(e.path),title:e.path,type:`button`,children:[n&&r.useIcons?(0,G.jsx)(ac,{place:n}):(0,G.jsx)(il,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,G.jsx)(R_,{children:n?.name||e.name})]},e.path)})})}function O_({path:e,onNavigate:t}){let[r,i]=(0,z.useState)(null);(0,z.useEffect)(()=>{e&&(i(null),Ye(e,!1).then(i,()=>i(null)))},[e]),(0,z.useEffect)(()=>{if(e&&O.available)return it(`fs.changed`,t=>{typeof t?.path==`string`&&n(t.path,e)&&Ye(e,!1).then(i,()=>void 0)})},[e]);let a=r?.entries??[],o=a.filter(e=>e.isDirectory).slice(0,C_),s=a.filter(e=>!e.isDirectory).slice(0,w_);return(0,G.jsxs)(G.Fragment,{children:[o.map(e=>(0,G.jsx)(k_,{entry:e,onNavigate:t},e.fullPath)),s.map(e=>(0,G.jsx)(k_,{entry:e,onNavigate:t},e.fullPath))]})}function k_({entry:e,onNavigate:t}){let n=Ln(),r=Rn(n,e.fullPath);return(0,G.jsxs)(I_,{$active:!1,onClick:n=>e.isDirectory?t(e.fullPath,hn(n)):void Ne(e.fullPath),title:e.fullPath,type:`button`,children:[r&&n.useIcons?(0,G.jsx)(ac,{place:r}):(0,G.jsx)(il,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:18}),(0,G.jsx)(R_,{children:r?.name||e.name})]})}var A_=j.aside`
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

    &:not(:hover):not(:focus-within) ${()=>z_},
    &:not(:hover):not(:focus-within) ${()=>B_} {
        display: none;
    }

    &:hover span,
    &:focus-within span {
        opacity: 1;
    }
`,j_=j.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,M_=j(j_)`
    margin-top: auto;
`,N_=j.div`
    display: flex;
    flex-direction: column;
`,P_=j.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${A_}:hover ${N_}:hover > &,
    ${A_}:focus-within ${N_}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,F_=j.div`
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
`,I_=j.button`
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
`,L_=j.span`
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
`,R_=j.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,z_=j.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,B_=j.span`
    display: block;
    width: 100%;
    height: 3px;
    margin-top: 1px;
    border-radius: 2px;
    background: rgba(148, 163, 184, 0.18);
    overflow: hidden;
`,V_=j.span`
    display: block;
    width: ${({$used:e})=>Math.min(Math.max(e,0),1)*100}%;
    height: 100%;
    border-radius: 2px;
    background: ${({$tone:e})=>e};
`;function H_({tabs:e,onRestore:t,open:n,onOpenChange:r,shortcut:i=``}){let a=D(),o=Dp(),s=(0,z.useRef)(null),c=r;return(0,z.useEffect)(()=>{if(!n)return;let e=e=>{s.current?.contains(e.target)||c(!1)},t=()=>c(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[n]),(0,G.jsxs)(U_,{ref:s,children:[(0,G.jsx)(W_,{$active:n,"data-shortcut":i||void 0,onClick:()=>c(!n),title:a(`recently_closed_tabs`),type:`button`,children:(0,G.jsx)(yi,{size:15})}),n&&(0,G.jsxs)(G_,{children:[(0,G.jsxs)(K_,{children:[(0,G.jsxs)(q_,{children:[(0,G.jsx)(yi,{size:12}),a(`recently_closed_tabs`)]}),(0,G.jsx)(J_,{onClick:()=>c(!1),title:a(`close`),type:`button`,children:(0,G.jsx)(Ci,{size:10})})]}),e.length===0?(0,G.jsx)(ev,{children:a(`no_recently_closed_tabs`)}):(0,G.jsx)(Y_,{children:[...e].reverse().map((n,r)=>{let i=e.length-1-r,a=Cp(n);return(0,G.jsxs)(X_,{onClick:()=>{c(!1),t(i)},title:n,type:`button`,children:[(0,G.jsx)(Tp,{location:n}),(0,G.jsxs)(Z_,{children:[(0,G.jsx)(Q_,{children:o(n)}),(0,G.jsx)($_,{children:a?o(n):n})]})]},`${i}-${n}`)})})]})]})}var U_=j.div`
    position: relative;
    display: flex;
`,W_=j.button`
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
`,G_=j.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 390px;
    max-height: 440px;
    overflow: hidden;
    ${_o}
    ${xe}
`,K_=j.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,q_=j.span`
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
`,J_=j.button`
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
`,Y_=j.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
`,X_=j.button`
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
`,Z_=j.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Q_=j.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,$_=j.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ev=j.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`;function tv({tabs:e,groups:t,savedGroups:n,onSelect:r,onRestoreGroup:i,onOpenHistory:a,open:o,onOpenChange:s}){let c=D(),l=(0,z.useRef)(null),u=s;return(0,z.useEffect)(()=>{if(!o)return;let e=e=>{l.current?.contains(e.target)||u(!1)},t=()=>u(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[o]),(0,G.jsxs)(rv,{ref:l,children:[(0,G.jsx)(iv,{$active:o,onClick:()=>u(!o),title:c(`all_tabs`),type:`button`,children:(0,G.jsx)(Q,{size:15})}),o&&(0,G.jsxs)(av,{children:[(0,G.jsxs)(ov,{children:[(0,G.jsxs)(sv,{children:[(0,G.jsx)(Q,{size:12}),c(`all_tabs`)]}),(0,G.jsx)(cv,{onClick:()=>u(!1),title:c(`close`),type:`button`,children:(0,G.jsx)(Ci,{size:10})})]}),(0,G.jsxs)(lv,{children:[(0,G.jsx)(uv,{children:c(`open_tabs`)}),e.map(e=>{let n=e.groupId?t.find(t=>t.id===e.groupId):void 0;return(0,G.jsxs)(dv,{onClick:()=>{u(!1),r(e.id)},title:e.path||e.title,type:`button`,children:[(0,G.jsx)(fv,{children:(0,G.jsx)(nv,{tab:e})}),(0,G.jsxs)(pv,{children:[(0,G.jsxs)(mv,{children:[e.pinned&&(0,G.jsx)(hv,{children:(0,G.jsx)(hi,{size:9})}),e.title]}),(0,G.jsxs)(_v,{children:[n&&(0,G.jsxs)(vv,{children:[(0,G.jsx)(yv,{$color:n.color}),n.name]}),(0,G.jsx)(gv,{children:e.path})]})]})]},e.id)}),(0,G.jsx)(uv,{children:c(`saved_groups`)}),n.length===0?(0,G.jsx)(xv,{children:c(`no_closed_groups`)}):n.map((e,t)=>(0,G.jsxs)(dv,{onClick:()=>{u(!1),i(t)},title:`${e.name} (${e.count})`,type:`button`,children:[(0,G.jsx)(fv,{children:(0,G.jsx)(bv,{$color:e.color})}),(0,G.jsxs)(pv,{children:[(0,G.jsx)(mv,{children:e.name}),(0,G.jsx)(gv,{children:b(c,e.count,`k_1_item`,`count_items`)})]})]},`${e.name}-${t}`))]}),(0,G.jsxs)(Sv,{onClick:e=>{u(!1),a(e.ctrlKey||e.metaKey)},title:`${c(`history`)} (Ctrl+click)`,type:`button`,children:[(0,G.jsx)(vi,{size:14}),c(`history`)]})]})]})}function nv({tab:e}){switch(e.kind){case`home`:return(0,G.jsx)(ri,{size:13});case`settings`:return(0,G.jsx)(mi,{size:13});case`recycle`:return(0,G.jsx)(xi,{size:13});case`gallery`:return(0,G.jsx)(ki,{size:13});case`history`:return(0,G.jsx)(vi,{size:13});default:return e.archive?(0,G.jsx)(Mi,{size:13}):(0,G.jsx)(ii,{size:13})}}var rv=j.div`
    position: relative;
    display: flex;
`,iv=j.button`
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
`,av=j.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 390px;
    max-height: min(70vh, 520px);
    overflow: hidden;
    ${_o}
    ${xe}
`,ov=j.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,sv=j.span`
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
`,cv=j.button`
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
`,lv=j.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
`,uv=j.span`
    padding: 9px 12px 5px;
    font-size: 9px;
    font-weight: 600;
    color: var(--text-muted);
    letter-spacing: 0.08em;
    text-transform: uppercase;
`,dv=j.button`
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
`,fv=j.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-muted);
`,pv=j.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,mv=j.span`
    display: flex;
    align-items: center;
    gap: 5px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,hv=j.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--accent-primary);
`,gv=j.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,_v=j.span`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,vv=j.span`
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 10px;
    white-space: nowrap;
`,yv=j.span`
    width: 7px;
    height: 7px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$color:e})=>e};
`,bv=j.span`
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
`,xv=j.p`
    padding: 12px 12px 16px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Sv=j.button`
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
`,Cv=j.span`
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
`;function wv({tasks:e,onClear:t,open:n,onOpenChange:r,shortcut:i=``}){let a=D(),o=(0,z.useRef)(null),s=e.filter(e=>e.state===`running`).length,c=e.length;return(0,z.useEffect)(()=>{if(!n)return;let e=e=>{o.current?.contains(e.target)||r(!1)},t=()=>r(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[n,r]),(0,G.jsxs)(Ev,{ref:o,children:[(0,G.jsxs)(Dv,{$active:n,"data-shortcut":i||void 0,onClick:()=>r(!n),title:s>0?b(a,s,`k_1_operation_running`,`count_operations_running`):a(`status_center`),type:`button`,children:[(0,G.jsx)(bi,{size:13}),c>0&&(0,G.jsx)(Cv,{children:c>9?`9+`:c})]}),n&&(0,G.jsxs)(Ov,{children:[(0,G.jsxs)(kv,{children:[(0,G.jsxs)(Av,{children:[(0,G.jsx)(bi,{size:12}),a(`status_center`)]}),(0,G.jsxs)(jv,{children:[(0,G.jsx)(Mv,{disabled:e.every(e=>e.state===`running`),onClick:t,type:`button`,children:a(`clear_finished`)}),(0,G.jsx)(Nv,{onClick:()=>r(!1),title:a(`close`),type:`button`,children:(0,G.jsx)(Ci,{size:10})})]})]}),e.length===0?(0,G.jsx)(Fv,{children:a(`no_operations_yet`)}):(0,G.jsx)(Pv,{children:e.map(e=>(0,G.jsx)(Tv,{task:e},e.id))})]})]})}function Tv({task:e}){let t=e.bytesTotal>0?e.bytesTotal:e.total,n=e.bytesTotal>0?e.bytesDone:e.done,r=t>0?Math.min(100,n/t*100):0,i=e.state===`running`;return(0,G.jsxs)(Iv,{children:[(0,G.jsxs)(Lv,{children:[(0,G.jsx)(Rv,{$state:e.state,children:e.state===`done`?(0,G.jsx)(Si,{size:10}):e.state===`failed`?(0,G.jsx)(Ci,{size:10}):(0,G.jsx)(zv,{})}),(0,G.jsx)(Bv,{title:e.label,children:e.label}),e.bytesTotal>0&&(0,G.jsxs)(Vv,{children:[h(e.bytesDone),` / `,h(e.bytesTotal)]}),e.bytesTotal===0&&e.total>0&&(0,G.jsxs)(Vv,{children:[e.done,` / `,e.total]})]}),i&&(0,G.jsx)(Hv,{children:(0,G.jsx)(Uv,{$percent:r,$indeterminate:t===0})}),e.error&&(0,G.jsx)(Wv,{children:e.error})]})}var Ev=j.div`
    position: relative;
    display: flex;
`,Dv=j.button`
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
`,Ov=j.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    width: 348px;
    max-height: 396px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    ${_o}
    ${xe}
`,kv=j.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,Av=j.span`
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
`,jv=j.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,Mv=j.button`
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
`,Nv=j.button`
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
`,Pv=j.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
    padding: 4px;
`,Fv=j.p`
    margin: 0;
    padding: 24px 12px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,Iv=j.div`
    padding: 8px;
    border-radius: var(--radius-md);
    transition: background 130ms ease;

    ${Ie}
    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,Lv=j.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,Rv=j.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$state:e})=>e===`failed`?`rgba(239, 68, 68, 0.18)`:e===`done`?`rgba(34, 197, 94, 0.16)`:`rgba(var(--accent-rgb), 0.18)`};
    color: ${({$state:e})=>e===`failed`?`#f87171`:e===`done`?`#4ade80`:`var(--accent-primary)`};
`,zv=j.span`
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
`,Bv=j.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Vv=j.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,Hv=j.div`
    height: 4px;
    margin: 7px 0 0 26px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
`,Uv=j.div`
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
`,Wv=j.p`
    margin: 5px 0 0 26px;
    color: #f87171;
    font-size: 10px;
    word-break: break-word;
`;async function Gv(){if(!O.available)return[];try{return(await _e.readBlock(`/history`)).rows.map(e=>{let t=qv(e.paths);return{id:Number(e.id),label:String(e.label),paths:t.length>0?t.split(``):[],at:Number(e.at),applied:Number(e.applied)!==0,restorable:Number(e.restorable)!==0}})}catch{return(await O.request(`fs.history.list`)).entries}}async function Kv(e){return O.available?(await O.request(`fs.history.undoTo`,{id:e})).ok:!1}function qv(e){return typeof e==`string`?e:``}function Jv({open:e,onOpenChange:t,shortcut:n=``}){let r=D(),[i,a]=(0,z.useState)([]),[o,s]=(0,z.useState)(!1),c=(0,z.useRef)(null),l=t,u=()=>void Gv().then(a,()=>a([]));(0,z.useEffect)(()=>{if(!e)return;u();let t=window.setInterval(u,1e3),n=e=>{c.current?.contains(e.target)||l(!1)},r=()=>l(!1);return window.addEventListener(`pointerdown`,n),window.addEventListener(`blur`,r),()=>{window.clearInterval(t),window.removeEventListener(`pointerdown`,n),window.removeEventListener(`blur`,r)}},[e]);let d=async e=>{s(!0);try{await Kv(e),u()}finally{s(!1)}};return(0,G.jsxs)(Zv,{ref:c,children:[(0,G.jsx)(Qv,{$active:e,"data-shortcut":n||void 0,onClick:()=>l(!e),title:r(`history`),type:`button`,children:(0,G.jsx)(vi,{size:14})}),e&&(0,G.jsxs)($v,{children:[(0,G.jsxs)(ey,{children:[(0,G.jsxs)(ty,{children:[(0,G.jsx)(vi,{size:12}),r(`history`)]}),(0,G.jsx)(ny,{onClick:()=>l(!1),title:r(`close`),type:`button`,children:(0,G.jsx)(Ci,{size:10})})]}),i.length===0?(0,G.jsx)(dy,{children:r(`no_operations_yet`)}):(0,G.jsx)(ry,{children:i.map(e=>(0,G.jsxs)(iy,{children:[(0,G.jsxs)(ay,{children:[(0,G.jsxs)(oy,{children:[(0,G.jsx)(Xv,{label:e.label}),Yv(r,e.label)]}),(0,G.jsx)(sy,{children:m(e.at)})]}),e.paths.length>0&&(0,G.jsxs)(cy,{title:e.paths.join(`
`),children:[e.paths.slice(0,3).join(` · `),e.paths.length>3?` +${e.paths.length-3}`:``]}),(0,G.jsx)(ly,{children:(0,G.jsx)(uy,{disabled:!e.applied||!e.restorable||o,onClick:()=>void d(e.id),type:`button`,children:r(`undo`)})})]},e.id))})]})]})}function Yv(e,t){if(t===`new_folder`)return e(`new_folder`);if(t===`new_file`)return e(`new_file`);if(t===`paste_text`)return e(`paste_text`);if(t===`paste_image`)return e(`paste_image`);let n=t.match(/^(Move|Copy|Delete) (\d+) item\(s\)$/);if(n){let t=n[1],r=Number(n[2]);return e(t===`move`?`move_count_items`:t===`copy`?`copy_count_items`:`delete_count_items`,{count:r})}let r=t.match(/^Compress (.+)$/);if(r)return`${e(`compress`)} ${r[1]}`;let i=t.match(/^Rename (.+)$/);return i?`${e(`rename`)} ${i[1]}`:t}function Xv({label:e}){return e.startsWith(`delete`)?(0,G.jsx)(xi,{size:13}):e.startsWith(`move`)||e.startsWith(`copy`)?(0,G.jsx)(ca,{size:13}):e.startsWith(`rename`)?(0,G.jsx)(Hi,{size:13}):e.startsWith(`compress`)?(0,G.jsx)(Mi,{size:13}):e.startsWith(`new`)?(0,G.jsx)(ui,{size:13}):(0,G.jsx)(fi,{size:13})}var Zv=j.div`
    position: relative;
    display: flex;
`,Qv=j.button`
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
`,$v=j.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 390px;
    max-height: 440px;
    overflow: hidden;
    ${_o}
    ${xe}
`,ey=j.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,ty=j.span`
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
`,ny=j.button`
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
`,ry=j.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
`,iy=j.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 12px;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);

    &:last-child {
        border-bottom: 0;
    }
`,ay=j.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
`,oy=j.span`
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
`,sy=j.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,cy=j.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ly=j.div`
    display: flex;
    justify-content: flex-end;
`,uy=j.button`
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
`,dy=j.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,fy=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(fy||{}),py=[0,1],my=[1,0],hy=[2,3],gy=[3,2],_y={L:py,M:my,Q:hy,H:gy},vy=/^\d*$/,yy=/^[A-Z0-9 $%*+./:-]*$/,by=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,xy=1,Sy=40,Cy=3,wy=3,Ty=40,Ey=10,Dy=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],Oy=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],ky=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<xy||e>Sy)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,fy.Timing),this.setFunctionModule(e,6,e%2==0,fy.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,jy(r,e));this.setFunctionModule(8,7,jy(r,6)),this.setFunctionModule(8,8,jy(r,7)),this.setFunctionModule(7,8,jy(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,jy(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,jy(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,jy(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=jy(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,fy.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,fy.Alignment)}setFunctionModule(e,t,n,r=fy.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==Ky(t,n))throw RangeError(`Invalid argument`);let r=Oy[n[0]][t],i=Dy[n[0]][t],a=Math.floor(Gy(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=qy(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=Jy(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(Gy(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=jy(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?(r++,r===5?e+=Cy:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*Ty),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*Ty}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?(r++,r===5?e+=Cy:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*Ty),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*Ty}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=wy)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*Ey,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function Ay(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function jy(e,t){return!!(e>>>t&1)}var My=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},Ny=[1,10,12,14],Py=[2,9,11,13],Fy=[4,8,16,16];function Iy(e,t){return e[Math.floor((t+7)/17)+1]}function Ly(e){let t=[];for(let n of e)Ay(n,8,t);return new My(Fy,e.length,t)}function Ry(e){if(!Vy(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);Ay(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new My(Ny,e.length,t)}function zy(e){if(!Hy(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=by.indexOf(e.charAt(n))*45;r+=by.indexOf(e.charAt(n+1)),Ay(r,11,t)}return n<e.length&&Ay(by.indexOf(e.charAt(n)),6,t),new My(Py,e.length,t)}function By(e){return e===``?[]:Vy(e)?[Ry(e)]:Hy(e)?[zy(e)]:[Ly(Wy(e))]}function Vy(e){return vy.test(e)}function Hy(e){return yy.test(e)}function Uy(e,t){let n=0;for(let r of e){let e=Iy(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function Wy(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function Gy(e){if(e<xy||e>Sy)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function Ky(e,t){return Math.floor(Gy(e)/8)-Dy[t[0]][e]*Oy[t[0]][e]}function qy(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=Yy(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=Yy(n,2)}return t}function Jy(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=Yy(t,e))}return n}function Yy(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function Xy(e,t,n=1,r=40,i=-1,a=!0){if(!(xy<=n&&n<=r&&r<=Sy)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=Ky(o,t)*8,i=Uy(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[my,hy,gy])a&&s<=Ky(o,e)*8&&(t=e);let c=[];for(let t of e){Ay(t.mode[0],4,c),Ay(t.numChars,Iy(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=Ky(o,t)*8;Ay(0,Math.min(4,l-c.length),c),Ay(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)Ay(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new ky(o,t,u,i)}function Zy(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?By(e):Array.isArray(e)?[Ly(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=Xy(c,_y[n],i,a,o,r),u=Qy({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function Qy(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=fy.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}function $y(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function eb(e,t={}){let n=Zy(e,t),{pixelSize:r=10,whiteColor:i=`white`,blackColor:a=`black`}=t,o=n.size*r,s=n.size*r,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`,l=[];for(let e=0;e<n.size;e++)for(let t=0;t<n.size;t++){let i=t*r,a=e*r;n.data[e][t]&&l.push(`M${i},${a}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${$y(i)}" width="${s}" height="${o}"/>`,c+=`<path fill="${$y(a)}" d="${l.join(``)}"/>`,c+=`</svg>`,c}function tb({currentFolder:e,open:t,onOpenChange:r,shortcut:i=``}){let a=D(),[o,s]=(0,z.useState)(null),[c,l]=(0,z.useState)(!1),u=(0,z.useRef)(null),d=r;(0,z.useEffect)(()=>{if(!t)return;let e=()=>void Nl().then(s,()=>void 0);e();let n=window.setInterval(e,2500),r=e=>{u.current?.contains(e.target)||d(!1)},i=()=>d(!1);return window.addEventListener(`pointerdown`,r),window.addEventListener(`blur`,i),()=>{window.clearInterval(n),window.removeEventListener(`pointerdown`,r),window.removeEventListener(`blur`,i)}},[t]),(0,z.useEffect)(()=>{let e=()=>void Nl().then(s,()=>void 0);e();let t=window.setInterval(e,5e3);return()=>window.clearInterval(t)},[]);let f=async e=>{l(!0);try{s(await e())}finally{l(!1)}},p=o?.shares.some(t=>n(t.path,e))??!1;return(0,G.jsxs)(nb,{ref:u,children:[(0,G.jsxs)(rb,{$active:t,"data-shortcut":i||void 0,onClick:()=>d(!t),title:a(`share_folders`),type:`button`,children:[(0,G.jsx)(na,{size:15}),o&&o.shares.length>0&&(0,G.jsx)(Cv,{children:o.shares.length>9?`9+`:o.shares.length})]}),t&&(0,G.jsxs)(ib,{children:[(0,G.jsxs)(ab,{children:[(0,G.jsxs)(ob,{children:[(0,G.jsx)(da,{size:12}),a(`share`)]}),(0,G.jsx)(sb,{onClick:()=>d(!1),title:a(`close`),type:`button`,children:(0,G.jsx)(Ci,{size:10})})]}),(0,G.jsxs)(cb,{children:[(0,G.jsxs)(lb,{children:[(0,G.jsx)(Ei,{size:15}),(0,G.jsxs)(`span`,{children:[(0,G.jsx)(`strong`,{children:o?.deviceName||a(`this_device`)}),(0,G.jsx)(mb,{children:o?.fingerprint??``})]})]}),o?.shares.length===0&&(0,G.jsx)(hb,{children:a(`no_folders_are_shared_yet`)}),o?.shares.map(e=>(0,G.jsxs)(gb,{children:[(0,G.jsxs)(_b,{children:[(0,G.jsx)(vb,{title:e.path,children:e.name}),(0,G.jsx)(bb,{disabled:c,onClick:()=>void f(()=>Fl(e.id)),title:a(`stop_sharing`),type:`button`,children:(0,G.jsx)(Ci,{size:10})})]}),(0,G.jsx)(yb,{title:e.path,children:e.path}),(0,G.jsxs)(xb,{children:[(0,G.jsxs)(Sb,{$active:e.mode===`client`,onClick:()=>void f(()=>Il(e.id,`client`)),title:a(`only_paired_devices_can_open_this_folder_in_the_app`),type:`button`,children:[(0,G.jsx)(Ei,{size:11}),a(`app`)]}),(0,G.jsxs)(Sb,{$active:e.mode===`web`,onClick:()=>void f(()=>Il(e.id,`web`)),title:a(`any_device_with_a_browser_can_open_this_folder`),type:`button`,children:[(0,G.jsx)(ia,{size:11}),a(`web`)]})]})]},e.id)),(0,G.jsxs)(Cb,{disabled:c||e.length===0||p,onClick:()=>void f(()=>Pl(e,`client`)),title:p?a(`this_folder_is_already_shared`):e,type:`button`,children:[(0,G.jsx)(ui,{size:12}),a(`share_this_folder`)]}),o?.webRunning&&(0,G.jsxs)(wb,{children:[(0,G.jsxs)(Tb,{children:[(0,G.jsx)(ia,{size:12}),a(`browser_access`)]}),(0,G.jsxs)(db,{children:[(0,G.jsx)(fb,{children:o.urls.map(e=>(0,G.jsx)(Eb,{onClick:()=>void ie(e),type:`button`,children:e},e))}),o.preferredUrl&&(0,G.jsx)(ub,{value:o.preferredUrl})]}),(0,G.jsx)(mb,{children:a(`open_one_of_these_addresses_on_any_device_on_the_same_network`)})]})]})]})]})}var nb=j.div`
    position: relative;
    display: flex;
`,rb=j.button`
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
`,ib=j.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 400px;
    max-height: min(560px, 78vh);
    overflow: hidden;
    ${_o}
    ${xe}
`,ab=j.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,ob=j.span`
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
`,sb=j.button`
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
`,cb=j.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-height: 0;
    overflow-y: auto;
    padding: 10px 12px 14px;
`,lb=j.div`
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
`;function ub({value:e}){let t=D(),n=(0,z.useMemo)(()=>eb(e,{ecc:`M`,border:2,pixelSize:4,blackColor:`#000000`,whiteColor:`#ffffff`}),[e]);return(0,G.jsx)(pb,{dangerouslySetInnerHTML:{__html:n},role:`img`,title:t(`scan_the_code_to_open_this_share_on_a_phone`)})}var db=j.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,fb=j.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,pb=j.div`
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
`,mb=j.small`
    color: var(--text-muted);
    font-size: 10px;
    overflow-wrap: anywhere;
`,hb=j.p`
    padding: 16px 8px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,gb=j.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--bg-rgb), 0.34);
`,_b=j.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,vb=j.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,yb=j.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,bb=j.button`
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
`,xb=j.div`
    display: flex;
    gap: 4px;
    margin-top: 3px;
`,Sb=j.button`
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
`,Cb=j.button`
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
`,wb=j.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-top: 4px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--accent-rgb), 0.06);
`,Tb=j.span`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,Eb=j.button`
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
`;function Db(){let e=D();return(0,G.jsx)(Ob,{title:e(`always_applies_to_every_folder`),children:e(`global`)})}var Ob=j.span`
    padding: 1px 6px;
    border: 1px solid rgba(148, 163, 184, 0.4);
    border-radius: 999px;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 400;
    letter-spacing: 0.04em;
    text-transform: none;
    color: var(--text-muted);
`;function kb({view:e,onChange:t,onColumns:n,showImages:r,onShowImages:i,disabled:a,open:o,onOpenChange:s,shortcut:c=``}){let l=D(),[u,d]=(0,z.useState)(!1),f=o??u,p=s??d,m=(0,z.useRef)(null);(0,z.useEffect)(()=>{if(!f)return;let e=()=>p(!1),t=e=>{m.current?.contains(e.target)||p(!1)},n=e=>{e.key===`Escape`&&p(!1)};return window.addEventListener(`pointerdown`,t),window.addEventListener(`blur`,e),window.addEventListener(`keydown`,n),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`blur`,e),window.removeEventListener(`keydown`,n)}},[f]),(0,z.useEffect)(()=>{a&&p(!1)},[a]);let h=e.columns,g=e=>{let t=new Set(h);t.has(e)?t.delete(e):t.add(e);let r=_u.map(e=>e.id).filter(e=>t.has(e));t.has(`linkTarget`)&&r.push(`linkTarget`),n(r)};return(0,G.jsxs)(Ab,{ref:m,children:[(0,G.jsx)(jb,{$active:f,"data-shortcut":c||void 0,disabled:a,onClick:()=>p(!f),title:l(`view`),type:`button`,children:e.mode===`grid`?(0,G.jsx)(gi,{size:14}):(0,G.jsx)(Q,{size:14})}),f&&(0,G.jsxs)(Mb,{children:[(0,G.jsxs)(Nb,{children:[(0,G.jsx)(ma,{size:11}),l(`view`)]}),(0,G.jsxs)(Fb,{children:[(0,G.jsxs)(Ib,{$on:e.mode===`list`,onClick:()=>t({mode:`list`}),type:`button`,children:[(0,G.jsx)(Q,{size:12}),` `,l(`list`)]}),(0,G.jsxs)(Ib,{$on:e.mode===`grid`,onClick:()=>t({mode:`grid`}),type:`button`,children:[(0,G.jsx)(gi,{size:12}),` `,l(`grid`)]})]}),(0,G.jsxs)(Nb,{children:[(0,G.jsx)(Q,{size:11}),l(`list_icon_size`)]}),(0,G.jsxs)(Lb,{children:[(0,G.jsx)(`input`,{"aria-label":l(`list_icon_size`),max:48,min:16,onChange:e=>t({iconSize:Number(e.target.value)}),step:2,type:`range`,value:e.iconSize}),(0,G.jsxs)(Rb,{children:[e.iconSize,`px`]})]}),(0,G.jsxs)(Nb,{children:[(0,G.jsx)(gi,{size:11}),l(`grid_size`)]}),(0,G.jsxs)(Lb,{children:[(0,G.jsx)(`input`,{"aria-label":l(`grid_size`),max:260,min:100,onChange:e=>t({gridSize:Number(e.target.value)}),step:4,type:`range`,value:e.gridSize}),(0,G.jsxs)(Rb,{children:[e.gridSize,`px`]})]}),(0,G.jsxs)(Nb,{children:[(0,G.jsx)(pa,{size:11}),l(`columns`),(0,G.jsx)(Db,{}),(0,G.jsx)(Pb,{onClick:()=>window.dispatchEvent(new Event(`yafm.reset-column-widths`)),title:l(`reset_column_widths`),type:`button`,children:l(`reset_widths`)})]}),_u.map(e=>(0,G.jsxs)(zb,{children:[(0,G.jsx)(`input`,{checked:h.includes(e.id),onChange:()=>g(e.id),type:`checkbox`}),(0,G.jsx)(`span`,{children:l(e.label)})]},e.id)),(0,G.jsxs)(zb,{children:[(0,G.jsx)(`input`,{checked:h.includes(`linkTarget`),onChange:()=>g(`linkTarget`),type:`checkbox`}),(0,G.jsx)(`span`,{children:l(`link_target_after_the_name`)})]}),(0,G.jsxs)(Nb,{children:[(0,G.jsx)(wi,{size:11}),l(`preview_panel`),(0,G.jsx)(Db,{})]}),(0,G.jsxs)(zb,{children:[(0,G.jsx)(`input`,{checked:r,onChange:()=>i(!r),type:`checkbox`}),(0,G.jsx)(`span`,{children:l(`preview_under_the_list`)})]})]})]})}var Ab=j.div`
    position: relative;
    display: flex;
    height: 100%;
`,jb=j.button`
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
`,Mb=j.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    width: 244px;
    padding: 12px;
    ${_o}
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
`,Nb=j.div`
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
`,Pb=j.button`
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
`,Fb=j.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,Ib=j.button`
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
`,Lb=j.div`
    display: flex;
    align-items: center;
    gap: 8px;

    input {
        flex: 1;
        accent-color: var(--accent-primary);
    }
`,Rb=j.span`
    min-width: 34px;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
    text-align: right;
`,zb=j.label`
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
`,Bb=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,G.jsx)(`path`,{d:`M6.5 2 3.5 5l3 3`})}),Vb=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,G.jsx)(`path`,{d:`M3.5 2 6.5 5l-3 3`})}),Hb=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.3,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,G.jsx)(`path`,{d:`m2 2 6 6M8 2 2 8`})}),Ub=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,strokeLinecap:`round`,...e,children:(0,G.jsx)(`path`,{d:`M2 5h6`})}),Wb=e=>(0,G.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:(0,G.jsx)(`rect`,{height:6,width:6,x:2,y:2})}),Gb=e=>(0,G.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:[(0,G.jsx)(`rect`,{height:6,width:6,x:3,y:1}),(0,G.jsx)(`rect`,{height:6,width:6,x:1,y:3})]});function Kb({tabs:e,activeId:t,closedTabs:n,onRestoreClosed:r,onSelect:i,onClose:a,onNewTab:o,onReorder:s,onTransferToTab:c,view:l,onViewChange:u,onColumns:d,showImages:f,onShowImages:p,tasks:m,onClearTasks:h,activityOpen:g,onActivityOpenChange:_,panel:v,onPanelChange:y,trayCount:b,trayVisible:x,onToggleTray:S,split:C,canSplit:w,onToggleSplit:T,details:E,canDetails:O,onToggleDetails:ee,shortcuts:A,currentFolder:te,groups:j=[],selectedTabs:ne,onToggleGroup:re,onTabContextMenu:M,onGroupContextMenu:ie,onTabSelect:N,onReorderGroup:oe,onReorderToEnd:se,onReorderGroupToEnd:ce,savedGroups:le=[],onRestoreSavedGroup:ue,onOpenHistory:de}){let fe=D(),pe=k(),me=ae(),[he,ge]=(0,z.useState)({left:!1,right:!1}),[P,_e]=(0,z.useState)(null),[F,I]=(0,z.useState)(null),[ve,ye]=(0,z.useState)(null),[be,xe]=(0,z.useState)(null),[Se,Ce]=(0,z.useState)(`before`),we=(0,z.useRef)(null),L=(0,z.useRef)(null),Te=(0,z.useRef)(null),Ee=(0,z.useCallback)(()=>{let e=L.current;if(!e)return;let t=e.scrollLeft>1,n=e.scrollLeft+e.clientWidth<e.scrollWidth-1;ge(e=>e.left===t&&e.right===n?e:{left:t,right:n})},[]);(0,z.useEffect)(()=>{Ee();let e=L.current;if(!e)return;let t=new ResizeObserver(Ee);return t.observe(e),()=>t.disconnect()},[Ee,e.length]),(0,z.useEffect)(()=>()=>{we.current&&window.clearTimeout(we.current.timer)},[]),(0,z.useEffect)(()=>{Te.current?.scrollIntoView({behavior:`smooth`,block:`nearest`,inline:`nearest`})},[t]);let De=e=>L.current?.scrollBy({left:e,behavior:`smooth`}),Oe=()=>{we.current&&window.clearTimeout(we.current.timer),we.current=null,xe(null)},ke=(0,z.useRef)(void 0),Ae=()=>{window.clearTimeout(ke.current),ke.current=void 0,ye(null)},je=()=>{window.clearTimeout(ke.current),ke.current=window.setTimeout(()=>ye(null),160)},Me=()=>{window.clearTimeout(ke.current),ke.current=void 0},Ne=(e,t)=>{if(!e.collapsed)return;let n=t.getBoundingClientRect();ye({id:e.id,left:Math.max(8,Math.min(n.left,window.innerWidth-288)),top:n.bottom+5})};(0,z.useEffect)(()=>()=>window.clearTimeout(ke.current),[]),(0,z.useEffect)(()=>{ve&&!j.find(e=>e.id===ve.id)?.collapsed&&ye(null)},[j,ve]);let Pe=e=>e.groupId?j.find(t=>t.id===e.groupId):void 0,Fe=[],Ie=new Map;for(let n of e){let e=Pe(n);if(!e){Fe.push({kind:`tab`,tab:n});continue}let r=Ie.get(e.id);r||(r={kind:`group`,group:e,tabs:[]},Ie.set(e.id,r),Fe.push(r)),e.collapsed&&n.id!==t||r.tabs.push(n)}let Le=e=>(0,G.jsxs)(lx,{$active:e.id===t,$dragging:P===e.id,$dropTarget:be===e.id,$dropAfter:Se===`after`,$pinned:!!e.pinned,$selected:ne?.has(e.id)??!1,$split:!!e.split,draggable:!0,onDragEnter:t=>{if(!sl(t.dataTransfer)||!qb(e)||(t.preventDefault(),we.current?.id===e.id))return;Oe(),xe(e.id);let n=window.setTimeout(()=>{i(e.id),we.current=null},500);we.current={id:e.id,timer:n}},onDragLeave:t=>{let n=t.relatedTarget;n instanceof Node&&t.currentTarget.contains(n)||(we.current?.id===e.id||be===e.id)&&Oe()},onDragEnd:()=>{_e(null),Oe()},onDragOver:t=>{if(F||P){if(e.id!==P&&e.groupId!==F){let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2?`after`:`before`;(be!==e.id||Se!==r)&&(xe(e.id),Ce(r))}t.preventDefault()}else sl(t.dataTransfer)&&qb(e)&&(t.preventDefault(),t.dataTransfer.dropEffect=t.ctrlKey?`copy`:`move`)},onDragStart:()=>_e(e.id),onDrop:t=>{t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2;if(F)oe?.(F,e.id,r),I(null);else if(P)s(P,e.id,r);else if(qb(e)&&sl(t.dataTransfer)){let{paths:n,move:r}=cl(t);n.length>0&&(i(e.id),c(n,e.path,!t.ctrlKey&&r))}_e(null),Oe()},onClick:t=>{N?N(e.id,t):i(e.id)},onContextMenu:t=>{t.preventDefault(),M?.(e.id,t.clientX,t.clientY)},ref:e.id===t?Te:void 0,title:e.path||e.title,type:`button`,children:[(0,G.jsx)(Jb,{tab:e}),!e.pinned&&(0,G.jsx)(ux,{children:e.title}),!e.pinned&&e.partner&&(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(dx,{children:`|`}),(0,G.jsx)(Yb,{place:e.partner.place}),(0,G.jsx)(ux,{children:e.partner.title})]}),!e.pinned&&(0,G.jsx)(fx,{"data-shortcut":W(A.closeTab),onClick:t=>{t.stopPropagation(),a(e.id)},title:fe(`close_tab`),children:(0,G.jsx)(Hb,{})})]},e.id);return(0,G.jsxs)(Xb,{children:[(0,G.jsx)(Zb,{children:(0,G.jsx)(Ei,{size:19})}),(0,G.jsxs)(Qb,{children:[he.left&&(0,G.jsx)(cx,{onClick:()=>De(-180),title:fe(`scroll_tabs_left`),type:`button`,children:(0,G.jsx)(Bb,{})}),(0,G.jsx)($b,{onScroll:Ee,onWheel:e=>{let t=L.current;!t||t.scrollWidth<=t.clientWidth||t.scrollBy({left:e.deltaY||e.deltaX,behavior:`smooth`})},ref:L,children:Fe.map(t=>t.kind===`group`?(0,G.jsxs)(ex,{$color:t.group.color,children:[(0,G.jsxs)(tx,{$collapsed:t.group.collapsed,draggable:!0,onClick:()=>{Ae(),re?.(t.group.id)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),Ae(),ie?.(t.group.id,e.clientX,e.clientY)},onDragEnd:()=>I(null),onDragOver:e=>{(F&&F!==t.group.id||P)&&e.preventDefault()},onDragStart:e=>{I(t.group.id),e.dataTransfer.effectAllowed=`move`},onDrop:n=>{let r=e.filter(e=>e.groupId===t.group.id),i=n.currentTarget.getBoundingClientRect(),a=n.clientX>i.left+i.width/2,o=a?r[r.length-1]:r[0];if(F){if(F===t.group.id)return;n.preventDefault(),o&&oe?.(F,o.id,a),I(null)}else P&&!r.some(e=>e.id===P)&&(n.preventDefault(),o&&s(P,o.id,a),_e(null))},onPointerEnter:e=>Ne(t.group,e.currentTarget),onPointerLeave:je,title:t.group.collapsed?fe(`expand_group`):fe(`collapse_group`),type:`button`,children:[(0,G.jsx)(nx,{style:{background:t.group.color}}),(0,G.jsx)(rx,{children:t.group.name}),(0,G.jsx)(ix,{children:t.group.count}),(0,G.jsx)(ax,{$collapsed:t.group.collapsed,children:(0,G.jsx)(Vb,{})})]}),t.tabs.map(Le)]},`group-${t.group.id}`):Le(t.tab))}),he.right&&(0,G.jsx)(cx,{onClick:()=>De(180),title:fe(`scroll_tabs_right`),type:`button`,children:(0,G.jsx)(Vb,{})}),(0,G.jsx)(mx,{"data-shortcut":W(A.newTab),onClick:o,title:fe(`new_tab`),type:`button`,children:(0,G.jsx)(ui,{size:13})}),(0,G.jsx)(px,{onDragOver:e=>{(P||F)&&e.preventDefault()},onDrop:e=>{(P||F)&&(e.preventDefault(),F?(ce?.(F),I(null)):P&&(se?.(P),_e(null)))}})]}),ve&&(()=>{let t=j.find(e=>e.id===ve.id),n=t?e.filter(e=>e.groupId===t.id):[];return!t||n.length===0?null:(0,go.createPortal)((0,G.jsx)(ox,{onPointerEnter:Me,onPointerLeave:je,style:{left:ve.left,top:ve.top},children:n.map(e=>(0,G.jsxs)(sx,{onClick:()=>{Ae(),i(e.id)},type:`button`,children:[(0,G.jsx)(Jb,{tab:e}),(0,G.jsx)(`span`,{children:e.title})]},e.id))}),document.body)})(),(0,G.jsx)(hx,{...me}),(0,G.jsxs)(gx,{children:[(0,G.jsx)(vx,{$active:C,"data-shortcut":W(A.splitView),disabled:!w,onClick:T,title:fe(C?`close_split_view`:`split_view`),type:`button`,children:(0,G.jsx)(pa,{size:15})}),(0,G.jsx)(vx,{$active:E,"data-shortcut":W(A.detailsPanel),disabled:!O,onClick:ee,title:fe(E?`hide_details_panel`:`show_details_panel`),type:`button`,children:(0,G.jsx)(ma,{size:15})}),(0,G.jsxs)(_x,{$active:x,"data-shortcut":W(A.fileTray),onClick:S,title:fe(x?`hide_file_tray`:`show_file_tray`),type:`button`,children:[(0,G.jsx)(ra,{size:14}),b>0&&(0,G.jsx)(Cv,{children:b>9?`9+`:b})]}),(0,G.jsx)(tv,{tabs:e,groups:j,savedGroups:le,onSelect:e=>i(e),onRestoreGroup:e=>ue?.(e),onOpenHistory:e=>de?.(e),open:v===`tabs`,onOpenChange:e=>y(e?`tabs`:null)}),(0,G.jsx)(H_,{onRestore:r,tabs:n,open:v===`closedTabs`,onOpenChange:e=>y(e?`closedTabs`:null),shortcut:W(A.closedTabsPanel)}),(0,G.jsx)(Jv,{open:v===`history`,onOpenChange:e=>y(e?`history`:null),shortcut:W(A.historyPanel)}),(0,G.jsx)(tb,{currentFolder:te,open:v===`share`,onOpenChange:e=>y(e?`share`:null),shortcut:W(A.sharePanel)}),(0,G.jsx)(wv,{tasks:m,onClear:h,open:g,onOpenChange:_,shortcut:W(A.statusCenter)}),(0,G.jsx)(kb,{disabled:e.find(e=>e.id===t)?.kind!==`files`,onChange:u,onColumns:d,onShowImages:p,showImages:f,view:l,open:v===`view`,onOpenChange:e=>y(e?`view`:null),shortcut:W(A.viewMenu)}),(0,G.jsx)(yx,{onClick:pe.minimize,title:fe(`minimize`),type:`button`,children:(0,G.jsx)(Ub,{})}),(0,G.jsx)(yx,{onClick:pe.toggleMaximize,title:pe.maximized?fe(`restore`):fe(`maximize`),type:`button`,children:pe.maximized?(0,G.jsx)(Gb,{}):(0,G.jsx)(Wb,{})}),(0,G.jsx)(bx,{onClick:pe.close,title:fe(`close`),type:`button`,children:(0,G.jsx)(Hb,{})})]})]})}function qb(e){return e.kind===`files`&&(!y(e.path)||x(e.path))}function Jb({tab:e}){switch(e.kind){case`home`:return(0,G.jsx)(ri,{size:13});case`settings`:return(0,G.jsx)(mi,{size:13});case`recycle`:return(0,G.jsx)(xi,{size:13});default:return e.archive?(0,G.jsx)(Mi,{size:13}):(0,G.jsx)(Yb,{place:e.place})}}function Yb({place:e}){return e?(0,G.jsx)(ac,{place:e,size:13}):(0,G.jsx)(ii,{size:13})}var Xb=j.header`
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
`,Zb=j.span`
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
`,Qb=j.div`
    display: flex;
    align-items: flex-end;
    gap: 4px;
    min-width: 0;
    flex: 0 1 auto;
    margin-left: 10px;
    padding-top: 5px;
`,$b=j.div`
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
`,ex=j.div`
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
`,tx=j.button`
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
`,nx=j.span`
    width: 8px;
    height: 8px;
    flex-shrink: 0;
    border-radius: 50%;
`,rx=j.span`
    max-width: 92px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ix=j.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,ax=j.span`
    display: grid;
    place-items: center;
    transform: rotate(${({$collapsed:e})=>e?`0deg`:`90deg`});
    transition: transform 120ms ease;

    svg {
        width: 9px;
        height: 9px;
        stroke-width: 1.4;
    }
`,ox=j.div`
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
`,sx=j.button`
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
`,cx=j.button`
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
`,lx=j.button`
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
`,ux=j.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
`,dx=j.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    opacity: 0.7;
`,fx=j.span`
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
`,px=j.div`
    flex: 1;
    min-width: 12px;
    align-self: stretch;
`,mx=j.button`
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
`,hx=j.div`
    flex: 1;
    min-width: 28px;
`,gx=j.div`
    display: flex;
    flex-shrink: 0;
`,_x=j.button`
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
`,vx=j.button`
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
`,yx=j.button`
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
`,bx=j(yx)`
    &:hover {
        background: #e81123;
        color: #fff;
    }
`;function xx(){let[e,t]=(0,z.useState)(null),n=(0,z.useRef)(null),r=(0,z.useRef)(void 0);return(0,z.useEffect)(()=>{let e=()=>{window.clearTimeout(r.current),r.current=void 0},i=()=>{e(),n.current=null,t(null)},a=e=>{let t=e.getAttribute(`title`);t!==null&&(e.setAttribute(`data-tooltip`,t),e.removeAttribute(`title`))},o=e=>{a(e),e.querySelectorAll(`[title]`).forEach(a)},s=new MutationObserver(e=>{for(let t of e)t.type===`attributes`?t.target instanceof Element&&a(t.target):t.addedNodes.forEach(e=>{e instanceof Element&&o(e)})});s.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:[`title`],childList:!0}),document.querySelectorAll(`[title]`).forEach(a);let c=e=>e instanceof Element?e.closest(`[data-tooltip]`):null,l=(i,a)=>{let o=i.getAttribute(`data-tooltip`)??``;if(o.length===0)return;let s=i.dataset.shortcut??``;n.current=i;let c=()=>{if(n.current!==i)return;let e=i.getBoundingClientRect();t({text:o,shortcut:s,center:e.left+e.width/2,top:e.top,bottom:e.bottom})};e(),a?c():r.current=window.setTimeout(c,350)},u=e=>{let t=c(e.target);t!==n.current&&(i(),t&&l(t,!1))},d=e=>{let t=n.current;t&&(e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||i())},f=e=>{let t=c(e.target);t&&t!==n.current&&(i(),l(t,!0))},p=()=>i();return window.addEventListener(`pointerover`,u),window.addEventListener(`pointerout`,d),window.addEventListener(`focusin`,f),window.addEventListener(`focusout`,p),window.addEventListener(`pointerdown`,i,!0),window.addEventListener(`blur`,i),window.addEventListener(`scroll`,i,!0),window.addEventListener(`resize`,i),()=>{s.disconnect(),i(),window.removeEventListener(`pointerover`,u),window.removeEventListener(`pointerout`,d),window.removeEventListener(`focusin`,f),window.removeEventListener(`focusout`,p),window.removeEventListener(`pointerdown`,i,!0),window.removeEventListener(`blur`,i),window.removeEventListener(`scroll`,i,!0),window.removeEventListener(`resize`,i)}},[]),e?(0,go.createPortal)((0,G.jsx)(Sx,{tooltip:e}),document.body):null}function Sx({tooltip:e}){let t=(0,z.useRef)(null),[n,r]=(0,z.useState)(()=>Math.max(8,e.center-120)),[i,a]=(0,z.useState)(()=>e.bottom+6);return(0,z.useLayoutEffect)(()=>{let n=t.current;if(!n)return;let i=n.getBoundingClientRect(),o=Math.max(8,window.innerWidth-i.width-8),s=e.bottom+6;r(Math.max(8,Math.min(e.center-i.width/2,o))),a(s+i.height<=window.innerHeight-8?s:Math.max(8,e.top-i.height-6))},[e]),(0,G.jsxs)(Cx,{ref:t,role:`tooltip`,style:{left:n,top:i},children:[(0,G.jsx)(wx,{children:e.text}),e.shortcut&&(0,G.jsx)(Tx,{children:e.shortcut})]})}var Cx=j.div`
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
    ${Ie}
`,wx=j.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 11px;
    line-height: 1.45;
`,Tx=j.kbd`
    flex-shrink: 0;
    padding: 2px 6px;
    border: 1px solid var(--border-color-hover);
    border-radius: 4px;
    background: var(--bg-input);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    white-space: nowrap;
`,Ex=[{id:`ui`,label:`interface`,sample:`Yet Another File Manager`,variable:`--font-sans`,fallback:`Inter`},{id:`title`,label:`titles`,sample:`Overview · Settings`,variable:`--font-title`,fallback:`interface`},{id:`names`,label:`file_names`,sample:`holiday-photo.jpg`,variable:`--font-names`,fallback:`interface`},{id:`details`,label:`details_panel`,sample:`Size · Modified · Attributes`,variable:`--font-details`,fallback:`interface`},{id:`path`,label:`address_bar`,sample:`C:\\Users\\me\\Documents`,variable:`--font-path`,fallback:`monospace`},{id:`mono`,label:`monospace`,sample:`const answer = 42;`,variable:`--font-mono`,fallback:`JetBrains Mono`},{id:`preview`,label:`text_preview`,sample:`The quick brown fox jumps over the lazy dog.`,variable:`--font-preview`,fallback:`monospace`}];function Dx(e){return`"${e.replaceAll(`"`,``)}"`}function Ox(e){let t=document.documentElement.style;for(let n of Ex){let r=e?.[n.id]?.trim();r?t.setProperty(n.variable,`${Dx(r)}, var(--font-cjk)`):t.removeProperty(n.variable)}}async function kx(){return O.available?(await O.request(`app.fonts`)).fonts??[]:[]}function Ax({deviceName:e,code:t,onAccept:n,onReject:r}){let i=D(),a=(0,z.useRef)(null);return(0,z.useEffect)(()=>{a.current?.focus();let e=e=>{e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[n,r]),(0,go.createPortal)((0,G.jsx)(jx,{children:(0,G.jsxs)(Mx,{role:`alertdialog`,"aria-modal":`true`,children:[(0,G.jsxs)(Nx,{children:[(0,G.jsx)(na,{size:15}),i(`pair_for_sharing`)]}),(0,G.jsx)(Px,{children:i(`device_wants_to_pair_with_this_device_for_sharing_folders`,{device:e})}),(0,G.jsx)(Fx,{children:t}),(0,G.jsx)(Ix,{children:i(`check_that_the_other_device_shows_the_same_code_before_accepting`)}),(0,G.jsxs)(Lx,{children:[(0,G.jsx)(Rx,{onClick:r,type:`button`,children:i(`reject`)}),(0,G.jsx)(zx,{onClick:n,ref:a,type:`button`,children:i(`accept`)})]})]})}),document.body)}var jx=j.div`
    position: fixed;
    inset: 0;
    z-index: 4500;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.68);
    backdrop-filter: blur(6px);
    ${Ie}
`,Mx=j.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(420px, 92vw);
    padding: 18px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-elevated);
    box-shadow: var(--shadow-panel);
    ${R}
`,Nx=j.h2`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;

    svg {
        color: var(--accent-primary);
    }
`,Px=j.p`
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.6;
`,Fx=j.div`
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
`,Ix=j.p`
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,Lx=j.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 4px;
`,Rx=j.button`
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
`,zx=j(Rx)`
    border-color: transparent;
    background: var(--accent-primary);
    color: #fff;

    &:hover {
        background: var(--accent-primary);
        color: #fff;
        filter: brightness(1.08);
    }
`,Bx=new Map;function Vx(e,t){let n=[],r=t;for(;r&&r!==e;){let e=r.parentElement;if(!e)return``;n.push(`${r.tagName}:${Array.prototype.indexOf.call(e.children,r)}`),r=e}return n.reverse().join(`/`)}function Hx(e,t){if(t.length===0)return null;let n=e;for(let e of t.split(`/`)){let[t,r]=e.split(`:`),i=n?.children[Number(r)];if(!i||i.tagName!==t)return null;n=i}return n instanceof HTMLElement?n:null}function Ux(e,t,n){if(!(t instanceof HTMLElement)||!e.contains(t))return;let r=Vx(e,t);if(r.length===0)return;let i=Bx.get(n);i||(i=new Map,Bx.set(n,i)),t.scrollTop===0&&t.scrollLeft===0?i.delete(r):i.set(r,{top:t.scrollTop,left:t.scrollLeft})}function Wx(e){Bx.delete(e)}function Gx(e,t){let n=Bx.get(t);if(!n||n.size===0)return()=>void 0;let r=new Map(n),i=new Set,a=Date.now()+15e3,o=!1,s=()=>{o=!0;for(let e of i)window.clearTimeout(e);i.clear(),e.removeEventListener(`wheel`,s,!0),e.removeEventListener(`pointerdown`,s,!0),e.removeEventListener(`touchstart`,s,!0),e.removeEventListener(`keydown`,s,!0)},c=()=>{if(o)return;let t=!1;for(let[n,i]of r){let r=Hx(e,n);if(!r){t=!0;continue}let a=Math.max(0,r.scrollHeight-r.clientHeight),o=Math.min(i.top,a);Math.abs(r.scrollTop-o)>1&&(r.scrollTop=o),i.left>0&&(r.scrollLeft=i.left),a<i.top&&(t=!0)}if(t&&Date.now()<a){let e=window.setTimeout(()=>{i.delete(e),c()},250);i.add(e)}};return e.addEventListener(`wheel`,s,{capture:!0,passive:!0}),e.addEventListener(`pointerdown`,s,{capture:!0,passive:!0}),e.addEventListener(`touchstart`,s,{capture:!0,passive:!0}),e.addEventListener(`keydown`,s,!0),c(),s}var Kx=j.button`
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
`,qx=j.span`
    width: 1px;
    height: 20px;
    margin: 0 3px;
    background: var(--border-color);
`,Jx=`modulepreload`,Yx=function(e){return`/`+e},Xx={},Zx=function(e){return e.pathname.endsWith(`.css`)},Qx=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},$x=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Yx(t,n);let r=s(t),i=Zx(r);return Qx(Xx,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:Jx,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},eS=(0,z.lazy)(()=>$x(()=>import(`./OverviewView-Dmet6nlv.js`).then(e=>e.n).then(e=>({default:e.OverviewView})),__vite__mapDeps([0,1,2,3,4,5]))),tS=(0,z.lazy)(()=>$x(()=>import(`./SettingsView-BaaDI3Vg.js`).then(e=>({default:e.SettingsView})),__vite__mapDeps([6,1,3,4,2,5]))),nS=(0,z.lazy)(()=>$x(()=>import(`./GalleryView-BMCSPg11.js`).then(e=>e.n).then(e=>({default:e.GalleryView})),__vite__mapDeps([7,1,3,4,2]))),rS=(0,z.lazy)(()=>$x(()=>import(`./RecycleView-CYG-cRn4.js`).then(e=>({default:e.RecycleView})),__vite__mapDeps([8,1,3,4,2,5]))),iS=(0,z.lazy)(()=>$x(()=>import(`./HistoryView-DxACu9mJ.js`).then(e=>({default:e.HistoryView})),__vite__mapDeps([9,1,3,4,2]))),aS=0,oS=new Set;function sS(e){oS.add(e),O.send({type:`app.navigate.done`,payload:{path:e}})}var cS=20,lS=[`#4f8cff`,`#a855f7`,`#ec4899`,`#ef4444`,`#f59e0b`,`#22c55e`,`#14b8a6`,`#94a3b8`],uS=[`blue`,`purple`,`pink`,`red`,`orange`,`yellow`,`green`,`teal`];function dS(){return`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}var fS=4e3,pS=2e4,mS=[{value:`0`,label:`auto`},{value:`932`,label:`japanese_cp932`},{value:`936`,label:`simplified_chinese_cp936`},{value:`950`,label:`traditional_chinese_cp950`},{value:`949`,label:`korean_cp949`},{value:`1252`,label:`western_cp1252`},{value:`1250`,label:`central_european_cp1250`},{value:`1251`,label:`cyrillic_cp1251`},{value:`1254`,label:`turkish_cp1254`},{value:`1253`,label:`greek_cp1253`},{value:`1256`,label:`arabic_cp1256`},{value:`1255`,label:`hebrew_cp1255`},{value:`1257`,label:`baltic_cp1257`},{value:`874`,label:`thai_cp874`},{value:`65001`,label:`utf_8`}];function hS(e){return e.history[e.index]??Sp(`home`)}function gS(e){return Cp(hS(e))??`files`}function _S(e){let t=hS(e);return Cp(t)?``:e.listing?.path||t}function vS(e){let t=e.tabs.find(t=>t.id===e.activeId);return e.activePane!==`secondary`||!t?.splitWith||gS(t)!==`files`?e.activeId:e.tabs.find(e=>e.id===t.splitWith)?.id??e.activeId}function yS(e){return{x:Math.max(0,Math.min(e.x,window.innerWidth-320)),y:Math.max(38,Math.min(e.y,window.innerHeight-100))}}function bS(e,t){return{mode:e.view?.mode??t.mode,iconSize:e.view?.iconSize||t.iconSize||ze().iconSize,gridSize:e.view?.gridSize||t.gridSize||ze().gridSize,sort:e.view?.sort??ze().sort,sortDescending:e.view?.sortDescending??ze().sortDescending,columns:t.columns??ze().columns??[]}}function xS(e=Sp(`home`)){return aS+=1,{id:`tab-${aS}`,listing:null,loading:!Cp(e),error:null,history:[e],index:0,fresh:!0,view:null}}function SS(e){return e instanceof Error?e.message:String(e)}function CS(e){let t=Wl(e);if(t){if(t.path.length===0)return null;let e=t.path.split(`/`).slice(0,-1).join(`/`);return Gl(t.deviceId,t.shareId,e)}let n=e.replace(/[\\/]+$/,``);if(n.length===0)return null;let r=Math.max(n.lastIndexOf(`\\`),n.lastIndexOf(`/`));return r<0?null:r===2&&n[1]===`:`?`${n.slice(0,2)}\\`:n.slice(0,r)}function wS(e){let t=v(e),n=t.toLowerCase(),r=[`.tar.gz`,`.tar.bz2`,`.tar.xz`].find(e=>n.endsWith(e));if(r)return t.slice(0,-r.length);let i=t.lastIndexOf(`.`);return i>0?t.slice(0,i):t}function TS(e){return y(e)?Fe(e):void 0}function ES(e,t){let n=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0);return b(e,t.entries.length,`k_1_item_size`,`count_items_size`,{size:h(n)})}function DS(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function OS(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function kS(){let e=D(),[t,r]=(0,z.useState)(()=>[xS()]),[o,c]=(0,z.useState)(()=>t[0].id),[u,d]=(0,z.useState)(()=>new Set([t[0].id])),f=(0,z.useRef)(t[0].id),[m,h]=(0,z.useState)([]),[C,w]=(0,z.useState)([]),[T,E]=(0,z.useState)(null),[k,ee]=(0,z.useState)(null),[j,re]=(0,z.useState)(null),[ie,ae]=(0,z.useState)(()=>{let e=Ga(`yafm.split.ratio`,.5);return e>=.2&&e<=.8?e:.5}),[de,fe]=(0,z.useState)([]),[_e,be]=(0,z.useState)([]),[xe,Ce]=(0,z.useState)(null),[we,L]=(0,z.useState)(null),[Te,Ee]=(0,z.useState)(null),De=N(),je=vt(),[Pe,Ie]=(0,z.useState)(null);(0,z.useEffect)(()=>(wt(e=>Ie(e)),()=>wt(null)),[]),(0,z.useEffect)(()=>{if(!Pe)return;let t=null,n=!0;return nn(Pe.move?`move`:`copy`,e(`copy_conflicts`)).then(e=>{n?t=e:rn(e)},()=>void 0),()=>{n=!1,rn(t)}},[Pe]);let[R,Ve]=(0,z.useState)(bn),[He,Ue]=(0,z.useState)(0),[We,Ge]=(0,z.useState)(0),[Je,Ze]=(0,z.useState)(0),[Qe,$e]=(0,z.useState)(bn),[et,tt]=(0,z.useState)(0),[nt,rt]=(0,z.useState)(0),[at,ot]=(0,z.useState)(0),[st,ct]=(0,z.useState)(0),lt=(0,z.useRef)(st);lt.current=st;let[ut,dt]=(0,z.useState)([]),[ft,pt]=(0,z.useState)(10),[B,mt]=(0,z.useState)(null),ht=ne(s(B?.themeMode)),gt=(0,z.useMemo)(()=>(B?.favorites??[]).map(e=>i(e.path)),[B?.favorites]),[_t,yt]=(0,z.useState)(0),[V,bt]=(0,z.useState)(()=>sn()),[xt,St]=(0,z.useState)(0),[Ct,Tt]=(0,z.useState)(0),[Dt,jt]=(0,z.useState)(0),[Mt,It]=(0,z.useState)(!0),[H,Rt]=(0,z.useState)(()=>{let e=Ga(`yafm.preview.width`,320);return e>=220?e:320}),[zt,Vt]=(0,z.useState)(null),[Ht,Ut]=(0,z.useState)(null),[Wt,Gt]=(0,z.useState)({kind:null,info:null}),[Kt,qt]=(0,z.useState)(`primary`),[Xt,Zt]=(0,z.useState)(null),[Qt,an]=(0,z.useState)(null),[on,cn]=(0,z.useState)(null),[ln,un]=(0,z.useState)(null),[pn,_n]=(0,z.useState)(null),[vn,xn]=(0,z.useState)({primary:0,secondary:0}),[Sn,Cn]=(0,z.useState)({primary:null,secondary:null}),[wn,Tn]=(0,z.useState)(null),[En,Dn]=(0,z.useState)([]),[On,An]=(0,z.useState)(!1),[jn,Mn]=(0,z.useState)(null),Nn=(0,z.useRef)(null),[Pn,Fn]=(0,z.useState)(null),[Ln,Bn]=(0,z.useState)(``),Vn=(0,z.useRef)([]),Hn=(0,z.useRef)([]),[Un,Wn]=(0,z.useState)([]),[Gn,Kn]=(0,z.useState)([]),[qn,Jn]=(0,z.useState)(!1),Yn=(0,z.useMemo)(()=>qn?new Set(Gn.map(e=>e.path)):new Set,[Gn,qn]),[Xn,Zn]=(0,z.useState)(!1),[Qn,$n]=(0,z.useState)([]),[er,tr]=(0,z.useState)(null),nr=(0,z.useRef)(0),[rr,ir]=(0,z.useState)(()=>{let e=qa(`yafm.tray.position`);return typeof e?.x==`number`&&typeof e?.y==`number`?yS({x:e.x,y:e.y}):yS({x:Math.max(20,window.innerWidth-340),y:110})}),ar=(0,z.useCallback)(()=>{ir(e=>yS(e)),Zn(!0)},[]),K=t.find(e=>e.id===o)??t[0],q=gS(K),or=hS(K),sr=_S(K),J=q===`files`?K.listing?.parent??CS(sr):null,cr=K.splitWith?t.find(e=>e.id===K.splitWith):void 0,lr=q===`files`&&cr!==void 0,ur=cr?_S(cr):``,dr=cr?cr.listing?.parent??CS(ur):null,fr=lr&&cr&&Kt===`secondary`?cr:K,pr=B?.defaultView??ze(),mr=bS(fr,pr);(0,z.useEffect)(()=>{g(B?.accentColor,B?.secondaryColor,ht)},[B?.accentColor,B?.secondaryColor,ht]),(0,z.useEffect)(()=>{Ox(B?.fonts)},[B?.fonts]),(0,z.useEffect)(()=>{l(B?.timeFormat,B?.timeFormatPattern),_(B?.relativeTime,B?.relativeTimeWindowMinutes)},[B?.timeFormat,B?.timeFormatPattern,B?.relativeTime,B?.relativeTimeWindowMinutes]),(0,z.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!B?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[B?.backgroundSource]),(0,z.useEffect)(()=>(qe(e=>new Promise(t=>{tr({id:++nr.current,prompt:e,resolve:t})})),()=>qe(null)),[]),(0,z.useEffect)(()=>{qt(`primary`)},[o]),(0,z.useEffect)(()=>{$e(bn),rt(0),ot(0)},[q]),(0,z.useEffect)(()=>{rt(0)},[Qe.query,Qe.matchCase,Qe.regex]),(0,z.useEffect)(()=>{rt(e=>at===0?0:Math.min(e,at-1))},[at]);let hr=mr.columns.includes(`linkCount`),gr=(0,z.useMemo)(()=>{let e={},t=nc(B),n={};for(let[e,t]of Object.entries(B?.placeNames??{}))n[i(e)]=t;for(let t of de)e[i(t.path)]=t;for(let r of t)if(r.kind===`quick`&&r.id!==`quick`)for(let t of r.places??[]){let r=i(t),a=de.find(e=>i(e.path)===r);e[r]={name:n[r]??a?.name??(v(t)||t),path:t,kind:`folder`,icon:a?.icon??B?.placeIcons?.[t]??null}}return e},[de,B]),_r=(0,z.useMemo)(()=>({places:gr,useIcons:B?.systemIcons===!1}),[gr,B?.systemIcons]),vr=B?.defaultView?.showImages??ze().showImages,yr=B?.defaultView?.imageStripHeight??ze().imageStripHeight,br=q===`home`?(0,G.jsx)(Vi,{size:13}):q===`settings`?(0,G.jsx)(mi,{size:13}):q===`recycle`?(0,G.jsx)(xi,{size:13}):q===`gallery`?(0,G.jsx)(ki,{size:13}):q===`history`?(0,G.jsx)(vi,{size:13}):void 0,xr=R.open&&R.query.length>0,Sr=(0,z.useDeferredValue)(R),Cr=(0,z.useMemo)(()=>xr&&fr.listing?fr.listing.entries.filter(e=>kn(e.isDirectory?zn(_r,e.fullPath,e.name):e.name,Sr)).map(e=>e.fullPath):[],[xr,Sr,fr.listing,_r]);(0,z.useEffect)(()=>{Ue(0)},[R.query,R.matchCase,R.regex,fr.listing?.path]);let wr=Cr.length===0?-1:Math.min(He,Cr.length-1);(0,z.useEffect)(()=>{d(e=>e.has(o)?e:new Set([o]))},[o]);let Tr=(0,z.useRef)(null),Er=(0,z.useRef)(fr.id);Er.current=fr.id;let Dr=fr.id,Or=hS(fr);(0,z.useEffect)(()=>{let e=Tr.current;if(!e)return;let t=t=>Ux(e,t.target,Er.current);return e.addEventListener(`scroll`,t,!0),()=>e.removeEventListener(`scroll`,t,!0)},[]);let kr=(0,z.useRef)(null);(0,z.useEffect)(()=>{let e=kr.current;kr.current={id:Dr,location:Or},e&&e.id===Dr&&e.location!==Or&&Wx(Dr)},[Dr,Or]),(0,z.useEffect)(()=>{let e=Tr.current;if(e)return Gx(e,Dr)},[Dr,Or]);let Ar=(0,z.useCallback)(()=>{Ve(e=>({...e,open:!1,query:``})),Ue(0)},[]),jr=(0,z.useCallback)(()=>{Ve(e=>({...e,open:!0})),Ge(e=>e+1)},[]),Mr=(0,z.useCallback)(()=>{$e(e=>({...e,open:!0})),tt(e=>e+1)},[]),Nr=(0,z.useCallback)(()=>{$e(bn),rt(0),ot(0)},[]),Pr=(0,z.useCallback)(e=>{rt(t=>at===0?0:(Math.min(t,at-1)+e+at)%at)},[at]),Fr=(0,z.useCallback)(e=>{Ve(t=>({...t,open:!0,query:t.open?t.query+e:e})),Ge(e=>e+1)},[]),Ir=(0,z.useCallback)(e=>{Ue(t=>Cr.length===0?0:(Math.min(t,Cr.length-1)+e+Cr.length)%Cr.length)},[Cr.length]),Y=(0,z.useRef)({tabs:t,activeId:o,activePane:Kt});Y.current={tabs:t,activeId:o,activePane:Kt};let Lr=(0,z.useRef)(B);Lr.current=B;let Rr=(0,z.useRef)(!1),zr=(0,z.useRef)([]),Br=(0,z.useCallback)((e,t)=>{r(n=>n.map(n=>n.id===e?{...n,...t(n)}:n))},[]),Vr=(0,z.useRef)(new Map),Hr=(0,z.useCallback)(e=>{let t=(Vr.current.get(e)??0)+1;return Vr.current.set(e,t),()=>Vr.current.get(e)===t},[]),Ur=(0,z.useRef)(new Map),Wr=(0,z.useRef)(new Map),Gr=(0,z.useRef)(new Map),Kr=(0,z.useCallback)((e,t)=>{let n=Gr.current.get(e);if(!n)return t;let r=!1,i=t.map(e=>e.isEncrypted==null&&n[e.name]===!0?(r=!0,{...e,isEncrypted:!0}):e);return r?i:t},[]),qr=(0,z.useCallback)(e=>{let t=Ur.current.get(e.path),n=Wr.current.get(e.path),r=Kr(e.path,e.entries);return!t&&!n?r===e.entries?e:{...e,entries:r}:{...e,entries:r,folderSizes:{...e.folderSizes,...t},counts:{...e.counts,...n}}},[Kr]),Jr=(0,z.useCallback)((e,t)=>{O.available&&t&&e===vS(Y.current)&&O.send({type:`fs.focus`,payload:{path:t}})},[]),Yr=(0,z.useCallback)(async(e,t,n)=>{if(!(t&&Ul(t)))try{let r=(await P(t,hr)).listing;if(!n()||!r)return;Br(e,e=>e.loading?{listing:qr({...r,total:r.entries.length,signature:0}),view:r.view??null}:{})}catch{}},[hr,Br,qr]),X=(0,z.useCallback)(async(e,t,r=!1)=>{let i=Hr(e);Ar(),Jr(e,t);let a=!r||!Y.current.tabs.find(t=>t.id===e)?.listing,o=!r&&t!==void 0;Br(e,e=>{if(!o)return{listing:r?e.listing:null,loading:!0,error:null,fresh:r&&e.fresh};let i=e.history[e.index],a=i!==void 0&&n(i,t);return{listing:null,loading:!0,error:null,fresh:!1,history:a?e.history:[...e.history.slice(0,e.index+1),t],index:a?e.index:e.index+1}});try{a&&Yr(e,t,i);let n=t&&Ul(t)?await Kl(t):await Ye(t,!0,hr,lt.current,t?TS(t):void 0,e);if(!i())return;Br(e,e=>({listing:qr(n),view:n.view??null,loading:!1,fresh:!1,history:o?e.history.map((t,r)=>r===e.index?n.path:t):e.history,index:e.index})),!r&&!Ul(n.path)&&me(n.path).then(()=>yt(e=>e+1))}catch(n){if(!i())return;let a=Y.current.tabs.find(t=>t.id===e),o=t&&t.length>0?t:a?_S(a):``,s=CS(o),c=SS(n);if(o&&Ae(c)){let n=p(o),a=await ro(n,!!Fe(n));if(a){ke(n,a),i()&&X(e,t,r);return}}Br(e,e=>({listing:{path:o,parent:s,total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:c,...r?{}:{history:[...e.history.slice(0,e.index+1),o],index:e.index+1}}))}},[Hr,hr,Br,Jr,Ar,Yr,qr]),Xr=(0,z.useRef)(new Set),Zr=(0,z.useCallback)(async e=>{let t=Y.current.tabs.find(t=>t.id===e),r=t?.listing;if(!t||gS(t)!==`files`||!r)return;let i=r.entries.length;if(i<=0||i>=(r.total??0)||Qr.current.has(e))return;let a=`${e}|${r.path}|${i}`;if(Xr.current.add(a))try{let t=await ce(r.path,i,r.view?.sort??`name`,r.view?.sortDescending??!1);Br(e,e=>{let a=e.listing;return!a||!n(a.path,r.path)||a.entries.length!==i||a.view?.sort!==r.view?.sort?{}:{listing:{...a,entries:[...a.entries,...Kr(a.path,t.entries)],total:t.total}}})}catch{}finally{Xr.current.delete(a)}},[Kr,Br]),Qr=(0,z.useRef)(new Set),$r=(0,z.useCallback)(async e=>{let t=Y.current.tabs.find(t=>t.id===e),r=t?.listing;if(t&&gS(t)===`files`&&r&&!(r.entries.length>=(r.total??0))&&Qr.current.add(e))try{let t=[],i=r.entries.length,a=r.total??0;for(;i<a;){let e=await ce(r.path,i,r.view?.sort??`name`,r.view?.sortDescending??!1,void 0,Math.min(fS,Math.max(a-i,1)));if(e.entries.length===0)break;t.push(Kr(r.path,e.entries)),i+=e.entries.length,a=e.total}if(t.length===0)return;Br(e,e=>{let i=e.listing;return!i||!n(i.path,r.path)||i.entries.length!==r.entries.length?{}:{listing:{...i,entries:[...i.entries,...t.flat()],total:a}}})}catch{}finally{Qr.current.delete(e)}},[Kr,Br]),[ei,ti]=(0,z.useState)(0),ni=(0,z.useCallback)(async e=>{let t=Y.current.tabs.find(t=>t.id===e)?.listing?.entries.length??0;await $r(e),(Y.current.tabs.find(t=>t.id===e)?.listing?.entries.length??0)>t&&ti(e=>e+1)},[$r]),Z=fr.id,ri=gS(fr),ii=fr.listing?.entries.length??0,ai=fr.listing?.total??0;(0,z.useEffect)(()=>{R.open&&R.query.length!==0&&(ri!==`files`||ii>=ai||$r(Z))},[R.open,R.query,Z,ri,ii,ai,$r]),(0,z.useEffect)(()=>{if(mr.mode!==`grid`||ri!==`files`||ii>=ai||ai>pS||Ul(fr.listing?.path??``))return;let e=window.setTimeout(()=>void $r(Z),300);return()=>window.clearTimeout(e)},[mr.mode,Z,ri,ii,ai,$r,fr.listing?.path]);let oi=(0,z.useCallback)((e,t)=>{let n=wp(t);n&&(Cp(n)?(Ar(),Hr(e),Br(e,e=>({listing:null,loading:!1,error:null,fresh:!1,history:[...e.history.slice(0,e.index+1),n],index:e.index+1}))):X(e,n))},[Hr,X,Br,Ar]),li=(0,z.useCallback)(async(e,t,n)=>{if(Ar(),Cp(t)){Hr(e),Br(e,()=>({index:n,listing:null,loading:!1,error:null}));return}let r=Hr(e);Jr(e,t),Br(e,()=>({index:n,listing:null,loading:!0,error:null}));try{Ul(t)||Yr(e,t,r);let n=Ul(t)?await Kl(t):await Ye(t,!0,hr,lt.current,TS(t),e);if(!r())return;Br(e,()=>({listing:qr(n),view:n.view??null,loading:!1}))}catch(i){if(!r())return;let a=SS(i);if(Ae(a)){let i=p(t),a=await ro(i,!!Fe(i));if(a){ke(i,a),r()&&li(e,t,n);return}}Br(e,()=>({listing:{path:t,parent:CS(t),total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:SS(i)}))}},[Hr,hr,Br,Jr,Ar,Yr,qr]),Q=(0,z.useCallback)((e,t=!0)=>{let n=xS(e??Sp(`home`));return r(e=>[...e,n]),t&&c(n.id),e&&!Cp(e)&&X(n.id,e),n.id},[X]),gi=(0,z.useCallback)(e=>{for(let t of Y.current.tabs)gS(t)===`files`&&n(_S(t),e)&&X(t.id,e,!0)},[X]),_i=(0,z.useCallback)((e,t)=>{let r=v(t);for(let i of Y.current.tabs)i.listing?.entries.some(t=>n(t.fullPath,e))&&Br(i.id,i=>{let a=i.listing;if(!a)return{};let o=a.entries.map(i=>n(i.fullPath,e)?{...i,name:r,fullPath:t}:i);return{listing:{...a,entries:o,signature:a.signature+1}}})},[Br]),yi=(0,z.useRef)([]);(0,z.useEffect)(()=>{let e=new Set;for(let n of t){let t=n.listing?.path??n.history[n.index]??``;t&&y(t)&&e.add(i(p(t)))}let n=yi.current.filter(t=>!e.has(t));yi.current=[...e],n.length>0&&le(n)},[t]);let bi=(0,z.useCallback)((e,t=!1)=>{t?Q(Sp(e)):oi(Y.current.activeId,Sp(e))},[Q,oi]),Si=(0,z.useCallback)(()=>{let e=Nn.current;if(!e)return;let t=e.querySelector(`[data-sidebar-active="true"]`),n=e.querySelector(`button:not([disabled])`);(t??n)?.focus()},[]),wi=(0,z.useCallback)(e=>{let{tabs:t,activeId:n}=Y.current,i=new Set(e);for(let e of t)i.has(e.id)&&e.splitWith&&i.add(e.splitWith);let a=t.filter(e=>i.has(e.id));if(a.length===0)return;let o=!1;for(let e of a)e.hidden||(o=!0,Hn.current.push(hS(e)),Hn.current.length>cS&&Hn.current.shift());o&&Wn([...Hn.current]);let s=t.filter(e=>!i.has(e.id));if(s.length===0){let e=xS();r([e]),c(e.id);return}let l=Math.max(t.findIndex(t=>t.id===e[0]),0);r(s),i.has(n)&&c(s[Math.min(l,s.length-1)].id)},[]),Ti=(0,z.useCallback)(e=>wi([e]),[wi]),Ei=(0,z.useCallback)(()=>{let e=Hn.current.pop();if(!e)return;Wn([...Hn.current]);let t={...xS(e),fresh:!1};r(e=>[...e,t]),c(t.id),gS(t)===`files`&&X(t.id,_S(t))},[X]),Di=(0,z.useCallback)(e=>{let t=Hn.current,n=t[e];if(!n)return;t.splice(e,1),Wn([...t]);let i={...xS(n),fresh:!1};r(e=>[...e,i]),c(i.id),gS(i)===`files`&&X(i.id,_S(i))},[X]),Oi=(0,z.useCallback)(e=>{let t=Y.current.tabs.find(t=>t.id===e);if(!t)return;let n={...xS(hS(t)),history:[...t.history],index:t.index,fresh:!1,view:t.view,pinned:t.pinned,group:t.group};r(t=>{let r=t.findIndex(t=>t.id===e);return r<0?[...t,n]:[...t.slice(0,r+1),n,...t.slice(r+1)]}),c(n.id),gS(n)===`files`&&X(n.id,_S(n),!0)},[X]),Ai=(e,t)=>{if(t.ctrlKey||t.metaKey)d(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n.size===0&&n.add(e),n}),f.current=e;else{if(t.shiftKey&&f.current){let t=Y.current.tabs.filter(e=>!e.hidden).map(e=>e.id),n=t.indexOf(f.current),r=t.indexOf(e);if(n>=0&&r>=0){d(new Set(t.slice(Math.min(n,r),Math.max(n,r)+1))),c(e);return}}d(new Set([e])),f.current=e,c(e)}},ji=(0,z.useCallback)((e,t)=>{r(n=>{let r=new Set(e),i=n.map(e=>r.has(e.id)?{...e,pinned:t,group:t?void 0:e.group}:e);if(!t)return i;let a=i.filter(e=>r.has(e.id));if(a.length===0)return n;let o=i.filter(e=>!r.has(e.id)),s=o.reduce((e,t,n)=>t.pinned?n:e,-1);return[...o.slice(0,s+1),...a,...o.slice(s+1)]})},[]),Ni=t=>{let n={id:dS(),name:t.trim()||e(`group`),color:lS[m.length%lS.length],collapsed:!1};return h(e=>[...e,n]),n},Pi=(e,t)=>{r(n=>{let r=new Set(e),i=n.filter(e=>r.has(e.id));if(i.length===0)return n;let a=n.filter(e=>!r.has(e.id)),o=i.map(e=>({...e,group:t??void 0,pinned:!t&&e.pinned})),s=n.findIndex(e=>r.has(e.id)),c=n.slice(0,s).filter(e=>!r.has(e.id)).length,l=t?a.reduce((e,n,r)=>n.group===t?r:e,-1):-1,u=l>=0?l+1:c;return[...a.slice(0,u),...o,...a.slice(u)]})},Fi=(e,t)=>h(n=>n.map(n=>n.id===e?{...n,name:t.trim()||n.name}:n)),Ii=(e,t)=>h(n=>n.map(n=>n.id===e?{...n,color:t}:n)),Li=e=>{h(t=>t.map(t=>t.id===e?{...t,collapsed:!t.collapsed}:t))},Ri=e=>{h(t=>t.filter(t=>t.id!==e)),r(t=>t.map(t=>t.group===e?{...t,group:void 0}:t))},zi=e=>{let t=Y.current.tabs.filter(t=>t.group===e);h(t=>t.filter(t=>t.id!==e)),t.length>0&&wi(t.map(e=>e.id))},Bi=e=>{let t=m.find(t=>t.id===e);if(!t)return;let n=Y.current.tabs.filter(t=>t.group===e&&!t.hidden);if(n.length===0)return;let i={id:dS(),name:t.name,color:t.color,collapsed:!1},a=n.map(e=>({...xS(hS(e)),history:[...e.history],index:e.index,fresh:!1,view:e.view,group:i.id}));h(e=>[...e,i]),r(t=>{let n=t.reduce((t,n,r)=>n.group===e?r:t,-1),r=[...t];return r.splice(n+1,0,...a),r}),c(a[0].id);for(let e of a)gS(e)===`files`&&X(e.id,_S(e),!0)},Ui=e=>{let t=m.find(t=>t.id===e);if(!t)return;let n=Y.current.tabs.filter(t=>t.group===e&&!t.hidden);n.length!==0&&(w(e=>[...e,{name:t.name,color:t.color,tabs:n.map(hS)}]),h(t=>t.filter(t=>t.id!==e)),wi(n.map(e=>e.id)))},Wi=e=>{let t=C[e];if(!t)return;let n={id:dS(),name:t.name,color:t.color,collapsed:!1},i=t.tabs.map(e=>({...xS(e),fresh:!1,group:n.id}));if(i.length!==0){h(e=>[...e,n]),r(e=>[...e,...i]),w(t=>t.filter((t,n)=>n!==e)),c(i[0].id);for(let e of i){if(gS(e)!==`files`)continue;let t=_S(e);X(e.id,t,!0),Cp(t)||me(t).then(()=>yt(e=>e+1))}}},Gi=(e,t)=>{if(!C[e]||t.length===0)return;let n=new Set(t),r=Y.current.tabs.filter(e=>n.has(e.id)&&!e.hidden).map(hS);r.length!==0&&(w(t=>t.map((t,n)=>n===e?{...t,tabs:[...t.tabs,...r]}:t)),wi(t))},Ki=e=>{let t={...xS(),group:e};r(n=>{let r=n.reduce((t,n,r)=>n.group===e?r:t,-1),i=[...n];return i.splice(r+1,0,t),i}),h(t=>t.map(t=>t.id===e?{...t,collapsed:!1}:t)),c(t.id)},qi=(e,t,n=!1)=>{r(r=>{let i=r.filter(t=>t.group===e),a=r.find(e=>e.id===t);if(i.length===0||!a||a.group===e)return r;let o=r.filter(t=>t.group!==e),s=o.findIndex(e=>e.id===t);if(s<0)return r;let c=n?s+1:s;return[...o.slice(0,c),...i,...o.slice(c)]})},Ji=e=>{r(t=>{let n=t.find(t=>t.id===e);return n?[...t.filter(t=>t.id!==e),n]:t})},Yi=e=>{r(t=>{let n=t.filter(t=>t.group===e);return n.length===0?t:[...t.filter(t=>t.group!==e),...n]})},Xi=e=>{let t=k;ee(null),t&&(t.kind===`rename-group`?Fi(t.group,e):Pi(t.tabs,Ni(e).id))},Zi=n=>{let r=t.filter(e=>!e.hidden),i=r.find(e=>e.id===n);if(!i)return[];let a=r.filter(e=>u.has(e.id)).map(e=>e.id),o=a.includes(n)&&a.length>1?a:[n],s=o.length>1,c=o.every(e=>r.find(t=>t.id===e)?.pinned),l=o.filter(e=>r.find(t=>t.id===e)?.group),d=[{label:e(`new_group`),icon:(0,G.jsx)(ui,{size:14}),onSelect:()=>ee({kind:`new-group`,tabs:o})},...m.map(e=>({label:e.name,icon:(0,G.jsx)(MS,{style:{background:e.color}}),checked:o.every(t=>r.find(e=>e.id===t)?.group===e.id),onSelect:()=>Pi(o,e.id)}))];l.length>0&&d.push({label:e(`remove_from_group`),icon:(0,G.jsx)(Ci,{size:14}),separatorBefore:!0,onSelect:()=>Pi(o,null)}),C.forEach((t,n)=>{d.push({label:`${t.name} (${t.tabs.length})`,icon:(0,G.jsx)(NS,{$color:t.color}),onSelect:()=>Gi(n,o),...n===0?{group:e(`saved_groups`)}:{}})});let f=[];return s||f.push({label:e(`duplicate`),icon:(0,G.jsx)(ca,{size:14}),onSelect:()=>Oi(i.id)}),f.push({label:s?`${e(c?`unpin_tabs`:`pin_tabs`)} (${o.length})`:i.pinned?e(`unpin_tab`):e(`pin_tab`),icon:(0,G.jsx)(hi,{size:14}),onSelect:()=>ji(o,!c)}),f.push({label:e(`group`),icon:(0,G.jsx)(ra,{size:16}),children:d,onSelect:()=>void 0}),f.push({label:s?`${e(`close_tabs`)} (${o.length})`:e(`close_tab`),icon:(0,G.jsx)(Ci,{size:14}),separatorBefore:!0,danger:!0,onSelect:()=>{for(let e of o)Ti(e)}}),f},Qi=(e,t,n)=>{u.has(e)||(d(new Set([e])),f.current=e),E({x:t,y:n,tab:e})},$i=t=>{let n=m.find(e=>e.id===t);return n?[{label:e(`new_tab_in_group`),icon:(0,G.jsx)(ui,{size:14}),onSelect:()=>Ki(n.id)},{label:e(`duplicate_group`),icon:(0,G.jsx)(ca,{size:14}),onSelect:()=>Bi(n.id)},{label:e(`save_group`),icon:(0,G.jsx)(Mi,{size:14}),onSelect:()=>Ui(n.id)},{label:e(`rename_group`),icon:(0,G.jsx)(Hi,{size:14}),separatorBefore:!0,onSelect:()=>ee({kind:`rename-group`,group:n.id,value:n.name})},{label:n.collapsed?e(`expand_group`):e(`collapse_group`),icon:(0,G.jsx)(pi,{size:12}),onSelect:()=>Li(n.id)},{label:e(`color`),icon:(0,G.jsx)(_a,{size:16}),children:lS.map((t,r)=>({label:e(uS[r]),icon:(0,G.jsx)(MS,{style:{background:t}}),checked:n.color===t,onSelect:()=>Ii(n.id,t)})),onSelect:()=>void 0},{label:e(`ungroup`),icon:(0,G.jsx)(Ci,{size:14}),separatorBefore:!0,onSelect:()=>Ri(n.id)},{label:e(`delete_group`),icon:(0,G.jsx)(xi,{size:14}),danger:!0,onSelect:()=>zi(n.id)}]:[]},ea=(0,z.useCallback)((e,t=!1)=>{t?Q(e):oi(vS(Y.current),e??Sp(`home`))},[oi,Q]),ta=(0,z.useCallback)(e=>{let{tabs:t,activeId:n}=Y.current,r=t.filter(e=>!e.hidden);if(r.length<2)return;let i=(Math.max(r.findIndex(e=>e.id===n),0)+e+r.length)%r.length;c(r[i].id)},[]),na=(0,z.useCallback)(()=>{let{tabs:e,activeId:t}=Y.current,n=e.find(e=>e.id===t);if(!n||gS(n)!==`files`)return;let i=n.splitWith?e.find(e=>e.id===n.splitWith):void 0;if(i){r(e=>e.filter(e=>e.id!==i.id)),Br(t,()=>({splitWith:void 0})),qt(`primary`);return}let a=_S(n),o={...xS(a),hidden:!0};r(e=>[...e,o]),Br(t,()=>({splitWith:o.id})),X(o.id,a),qt(`primary`)},[X,Br]),aa=(0,z.useCallback)(e=>{Rt(e),Ka(`yafm.preview.width`,e)},[]),oa=(0,z.useCallback)((e,t,n)=>Gt(r=>r.kind===e&&r.info?.path===t?.path&&r.info?.modified===t?.modified&&r.info?.name===t?.name&&r.note===n?r:{kind:e,info:t,note:n}),[]),sa=(0,z.useCallback)((e,t)=>oa(`gallery`,e,t),[oa]),la=(0,z.useCallback)((e,t)=>oa(`recycle`,e,t),[oa]),ua=lr?Kt===`secondary`?Ht??zt:zt??Ht:zt,da=lr&&Kt===`secondary`?vn.secondary:vn.primary,fa=q===`files`?ua:Wt.kind===q?Wt.info:null,pa=q===`files`?da>1?b(e,da,`k_1_item_selected`,`count_items_selected`):void 0:Wt.kind===q?Wt.note:void 0,ma=(0,z.useMemo)(()=>q===`files`&&K.listing?ES(e,K.listing):Ln,[q,K.listing,e,Ln]),va=q===`files`?K.listing?.git??null:null,ya=(0,z.useRef)(null),ba=e=>{e.preventDefault();let t=ya.current?.getBoundingClientRect();if(!t)return;let n=Math.max(t.width-7,1),r=e=>{let r=Math.min(Math.max((e.clientX-t.left)/n,.2),.8);ae(r),Ka(`yafm.split.ratio`,r)},i=()=>{window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i)};window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i)},xa=(e,t,n)=>{t&&Zt({x:e.clientX,y:e.clientY,directory:t,refresh:n})},Sa=(0,z.useCallback)((e,t)=>{xn(n=>n[e]===t?n:{...n,[e]:t})},[]),Ca=(0,z.useCallback)(e=>Sa(`primary`,e),[Sa]),wa=(0,z.useCallback)(e=>Sa(`secondary`,e),[Sa]),Ta=(e,t)=>{vn[e]!==0&&Cn(n=>({...n,[e]:{token:(n[e]?.token??0)+1,x:t.clientX,y:t.clientY}}))},Ea=async(e,t=!1)=>{let n=Xt;if(Zt(null),!n)return;let r=e===null?await Lt(n.directory,t):await Bt(n.directory,e);if(!r.ok||r.path===null)return;let i=r.path;Ar(),Tn(e=>({directory:n.directory,path:i,token:(e?.token??0)+1})),n.refresh()},Da=(0,z.useCallback)(()=>{let{tabs:e}=Y.current,t=e.find(e=>e.id===vS(Y.current));t&&t.index>0&&li(t.id,t.history[t.index-1],t.index-1)},[li]),Oa=(0,z.useCallback)(()=>{let{tabs:e}=Y.current,t=e.find(e=>e.id===vS(Y.current));t&&t.index<t.history.length-1&&li(t.id,t.history[t.index+1],t.index+1)},[li]),ka=(0,z.useCallback)(()=>{let{tabs:e}=Y.current,t=e.find(e=>e.id===vS(Y.current));t&&gS(t)===`files`&&t.listing?.parent&&ea(t.listing.parent)},[ea]),Aa=(0,z.useRef)(null),ja=(0,z.useCallback)(()=>{for(let e of Y.current.tabs)e.listing&&X(e.id,e.listing.path,!0)},[X]),Ma=(0,z.useCallback)(e=>{e.length!==0&&($n(t=>{let n=new Set(t.map(e=>e.path)),r=e.filter(e=>!n.has(e.path)&&(n.add(e.path),!0));return r.length>0?[...t,...r]:t}),ar())},[ar]),Na=(0,z.useCallback)(async e=>{let t=await Nt(e);t.length!==0&&Ma(t.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory})))},[Ma]),Pa=(0,z.useCallback)(e=>{let t=new Set(e);$n(e=>e.filter(e=>!t.has(e.path)))},[]),Fa=(0,z.useCallback)(async e=>{let t=Lr.current;if(!t)return;let n=await Nt(e);if(n.length===0)return;let r=new Set((t.favorites??[]).map(e=>i(e.path))),a=n.filter(e=>!r.has(i(e.path))).map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}));if(a.length===0)return;let o={...t,favorites:[...t.favorites??[],...a]};mt(o),await he(o),St(e=>e+1)},[]),Ia=(0,z.useCallback)(async e=>{let t=Lr.current;if(!t)return;let n=new Set(e.map(i)),r=(t.favorites??[]).filter(e=>!n.has(i(e.path)));if(r.length===(t.favorites??[]).length)return;let a={...t,favorites:r};mt(a),await he(a),St(e=>e+1)},[]),La=(0,z.useCallback)(()=>$n([]),[]),Ra=(0,z.useRef)(-1),za=(0,z.useCallback)(e=>{Kn(e.entries.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}))),Jn(e.move),e.entries.length>0&&ar()},[ar]),Ba=(0,z.useCallback)(async()=>{if(O.available)try{let e=await Ot();Ra.current=e.sequence,za(e)}catch{}},[za]),Va=(0,z.useCallback)(async e=>{e.length!==0&&await Et(e,!1)&&await Ba()},[Ba]),Ha=(0,z.useRef)(Qn);Ha.current=Qn;let Ua=(0,z.useRef)(Xn);Ua.current=Xn;let Wa=(0,z.useRef)(!1);(0,z.useEffect)(()=>{let e=B?.trayAutoShow??F().trayAutoShow,t=t=>{e&&sl(t)&&(Ua.current||(Wa.current=!0),ar())},n=e=>t(e.dataTransfer),r=e=>t(e.dataTransfer),i=()=>{Wa.current&&window.setTimeout(()=>{Wa.current&&Ha.current.length===0&&Zn(!1),Wa.current=!1},300)},a=()=>i(),o=()=>i(),s=e=>{e.relatedTarget===null&&i()};return window.addEventListener(`dragstart`,n),window.addEventListener(`dragenter`,r),window.addEventListener(`drop`,a),window.addEventListener(`dragend`,o),document.addEventListener(`dragleave`,s),()=>{window.removeEventListener(`dragstart`,n),window.removeEventListener(`dragenter`,r),window.removeEventListener(`drop`,a),window.removeEventListener(`dragend`,o),document.removeEventListener(`dragleave`,s)}},[ar,B?.trayAutoShow]),(0,z.useEffect)(()=>{let e=()=>ir(e=>yS(e));return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]);let Ya=(0,z.useCallback)(async()=>{let e=Ha.current;if(e.length>0){let t=await Nt(e.map(e=>e.path)),n=new Set(t.filter(e=>e.exists).map(e=>e.path));$n(e=>e.filter(e=>n.has(e.path)))}await Ba()},[Ba]),Za=(0,z.useCallback)(()=>{Ya(),jt(e=>e+1),ja()},[Ya,ja]),Qa=(0,z.useCallback)(e=>{let t=yS(e);ir(t),Ja(`yafm.tray.position`,t)},[]),$a=(0,z.useCallback)(()=>{Wa.current=!1,Xn?Zn(!1):ar()},[ar,Xn]),eo=(0,z.useCallback)(async(t,n,r)=>{let i=await kt(t,n,r);i.cancelled||(i.ok?(r&&Pa(t),jt(e=>e+1),ja(),Ba()):to(i.error??e(`the_files_could_not_be_transferred`)))},[ja,Ba,Pa]);(0,z.useEffect)(()=>{if(!O.available)return;let e=!1,t=!1,n=!1,r=async()=>{if(e)t=!0;else{e=!0;try{let e=await en(),t=n&&e.some(e=>{let t=Vn.current.find(t=>t.id===e.id);return!t||t.state!==e.state});Vn.current=e,Dn(e),t&&An(!0),n=!0}catch{}finally{e=!1,t&&(t=!1,r())}}};return r(),O.on(e=>{e.type===`app.tasks.changed`&&r()})},[]);let no=(0,z.useCallback)(()=>{tn().then(()=>en().then(e=>{Vn.current=e,Dn(e)},()=>void 0))},[]);(0,z.useEffect)(()=>{if(!O.available)return;let e=!0,t=async()=>{if(document.hasFocus())try{let t=await Ot();if(!e||t.sequence===Ra.current)return;Ra.current=t.sequence,za(t)}catch{}},n=()=>void t(),r=window.setInterval(()=>void t(),1500);return window.addEventListener(`focus`,n),t(),()=>{e=!1,window.clearInterval(r),window.removeEventListener(`focus`,n)}},[za]);let io=(0,z.useCallback)(async e=>{let t=e?await Jt():await Yt();t.ok?(jt(e=>e+1),ja()):t.error&&!t.error.startsWith(`Nothing to`)&&to(t.error)},[ja]),ao=(0,z.useRef)(hr);(0,z.useEffect)(()=>{ao.current!==hr&&(ao.current=hr,ja())},[hr,ja]);let oo=(0,z.useCallback)((e,t)=>{let{tabs:n}=Y.current,r=n.find(t=>t.id===e);if(!r||gS(r)!==`files`)return;let i=_S(r),a=Lr.current?.defaultView??ze(),o={mode:r.view?.mode??a.mode,iconSize:r.view?.iconSize||a.iconSize||ze().iconSize,gridSize:r.view?.gridSize||a.gridSize||ze().gridSize,sort:r.view?.sort??ze().sort,sortDescending:r.view?.sortDescending??ze().sortDescending,...t};Br(e,()=>({view:o})),Aa.current!==null&&window.clearTimeout(Aa.current),Aa.current=window.setTimeout(()=>{Aa.current=null,ge(i,o)},250)},[Br]),so=(0,z.useCallback)(e=>{oo(vS(Y.current),e)},[oo]),co=(0,z.useCallback)(e=>{let t=Lr.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??ze(),columns:e}};mt(n),he(n)},[]),lo=(0,z.useCallback)(e=>{let t=Lr.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??ze(),showImages:e}};mt(n),he(n)},[]),uo=(0,z.useCallback)(e=>{let t=Lr.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??ze(),imageStripHeight:e}};mt(n),he(n)},[]),fo=(0,z.useCallback)((e,t,n,r)=>{let i=Y.current.tabs.find(t=>t.id===e);if(!i||gS(i)!==`files`||!i.listing)return;let a=_S(i),o=r?{...i.listing.tagColors,...r}:i.listing.tagColors,s=[...new Set([...i.listing.allTags,...n,...Object.keys(o)])].sort((e,t)=>e.localeCompare(t));Br(e,e=>e.listing?{listing:{...e.listing,tags:{...e.listing.tags,[t]:n},tagColors:o,allTags:s}}:e),Xe(a,t,n,r)},[Br]),po=(0,z.useCallback)((e,t)=>{let n=Y.current.tabs.find(t=>t.id===e);if(!n)return;let r=bS(n,Lr.current?.defaultView??ze());oo(e,{sort:t,sortDescending:r.sort===t&&!r.sortDescending}),X(e,_S(n),!0)},[oo,X]),mo=(0,z.useCallback)((e,t,n=!1)=>{r(r=>{let i=r.findIndex(t=>t.id===e);if(i<0||e===t)return r;let a=r[i],o=r.filter((e,t)=>t!==i),s=o.findIndex(e=>e.id===t);return s<0?r:(o.splice(n?s+1:s,0,a),o)})},[]),ho=(0,z.useCallback)(()=>{se().then(fe,()=>fe([]))},[]),go=(0,z.useCallback)(e=>{w(e.savedTabGroups??[]);let t=(e.openTabs??[]).map(wp).filter(e=>e!==null);if(t.length===0)return!1;let n=new Set(e.pinnedTabs??[]),i=t.map((t,r)=>e.restoreTabs||n.has(r));if(!i.some(Boolean))return!1;let a=t.map((e,t)=>t).filter(e=>i[e]),o=a.map(e=>({...xS(t[e]),fresh:!1,pinned:n.has(e)})),s=new Map(a.map((e,t)=>[e,t])),l=[];for(let t of e.tabGroups??[]){let e=t.tabs.map(e=>s.get(e)).filter(e=>e!==void 0&&!o[e].pinned);if(e.length!==0){l.push({id:t.id,name:t.name,color:t.color,collapsed:t.collapsed});for(let n of e)o[n]={...o[n],group:t.id}}}r(o),h(l);let u=Math.min(Math.max(s.get(e.activeTab??0)??0,0),o.length-1),d=o[u].group;if(d&&l.some(e=>e.id===d&&e.collapsed)){let e=o.findIndex(e=>!e.group||!l.some(t=>t.id===e.group&&t.collapsed));e>=0&&(u=e)}c(o[u].id);let f=o[u];return(gS(f)===`files`?X(f.id,_S(f),!0):Promise.resolve()).then(()=>{for(let e of o)e!==f&&gS(e)===`files`&&X(e.id,_S(e),!0)}),!0},[X]),_o=(0,z.useCallback)(e=>{let t=zr.current;if(zr.current=[],t.length===0)return;let n=t.filter(e=>!oS.has(e));for(let e of t)n.includes(e)||sS(e);if(n.length===0)return;let{tabs:r}=Y.current;if(!e&&r.length===1&&r[0].fresh){oi(r[0].id,n[0]),sS(n[0]);for(let e of n.slice(1))Q(e),sS(e);return}let i=n.map(e=>{let t=Q(e);return sS(e),t}).at(-1);i&&setTimeout(()=>c(i),0)},[Q,oi]),yo=(0,z.useCallback)(()=>{I().then(e=>{mt(e),pt(e.recentLimit);let t=dn(e.shortcuts);bt(t),mn(fn(t,`openInNewTab`)),St(e=>e+1),Rr.current||(Rr.current=!0,_o(go(e)))},()=>{pt(10),Rr.current=!0,_o(!1)})},[_o,go]),bo=(0,z.useCallback)(()=>{pe().then(dt,()=>dt([]))},[]),xo=(0,z.useCallback)(()=>{oe().then(be,()=>be([]))},[]),So=t.filter(e=>!e.hidden),Co=So.map(hS),wo=Math.max(So.findIndex(e=>e.id===o),0),To=So.map((e,t)=>e.pinned?t:-1).filter(e=>e>=0),Eo=m.map(e=>({id:e.id,name:e.name,color:e.color,collapsed:e.collapsed,tabs:So.map((t,n)=>t.group===e.id?n:-1).filter(e=>e>=0)})).filter(e=>e.tabs.length>0),Do=JSON.stringify([Co,wo,To,Eo,C]);(0,z.useEffect)(()=>{if(!B)return;let e=(B.pinnedTabs?.length??0)>0||(B.tabGroups?.length??0)>0||(B.savedTabGroups?.length??0)>0;if(!B.restoreTabs&&!e&&To.length===0&&Eo.length===0&&C.length===0)return;let t=setTimeout(()=>void ve(Co,wo,To,Eo,C),700);return()=>clearTimeout(t)},[Do,B?.restoreTabs]),(0,z.useEffect)(()=>{let{tabs:e,activeId:t}=Y.current,n=e.find(e=>e.id===t);n&&n.fresh&&gS(n)===`files`&&X(n.id,_S(n),!0),ho(),yo(),xo(),M().then(Ce,()=>Ce(null))},[X,ho,yo,xo]),(0,z.useEffect)(()=>{if(te().then(L,()=>L(null)),O.available)return it(`update.checked`,()=>{te().then(L,()=>L(null))})},[]),(0,z.useEffect)(()=>{if(!O.available)return;let t=it(`share.pair.request`,e=>{e.requestId&&e.code&&re({requestId:e.requestId,deviceName:e.deviceName??``,code:e.code})}),n=it(`share.pair.code`,t=>{t.code&&to(e(`pairing_code_code`,{code:t.code}))}),r=it(`share.pair.result`,t=>{t.ok===!1&&to(t.error??e(`pairing_failed`))});return()=>{t(),n(),r()}},[e]),(0,z.useEffect)(()=>{let e=setInterval(xo,3e4);return()=>clearInterval(e)},[xo]),(0,z.useEffect)(()=>{q===`home`&&(bo(),xo())},[q,K.id,bo,xo]),(0,z.useEffect)(()=>{if(O.available)return it(`fs.archive.encrypted`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;Le(t).then(e=>{Object.keys(e).length!==0&&(OS(Gr.current,t,e),r(n=>n.some(e=>e.listing?.path===t)?n.map(n=>{if(n.listing?.path!==t)return n;let r=!1,i=n.listing.entries.map(t=>t.isEncrypted||e[t.name]!==!0?t:(r=!0,{...t,isEncrypted:!0}));return r?{...n,listing:{...n.listing,entries:i}}:n}):n))},()=>void 0)})},[]),(0,z.useEffect)(()=>{if(!O.available)return;let e=O.on(e=>{e.type===`app.resume`&&window.setTimeout(()=>O.send({type:`app.ready`}),200)});return O.send({type:`app.ready`}),e},[]),(0,z.useEffect)(()=>{if(O.available)return it(`app.navigate`,e=>{if(typeof e?.path!=`string`)return;let t=e.path,{tabs:n}=Y.current,r=e.startup===!0;r&&oS.has(t)?sS(t):r&&!Rr.current?zr.current.includes(t)||zr.current.push(t):(r&&n.length===1&&n[0].fresh?oi(n[0].id,t):Cp(t)?oi(vS(Y.current),t):Q(t),r&&sS(t))})},[oi,Q]),(0,z.useEffect)(()=>{if(O.available)return it(`fs.measure`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;Me(t).then(({sizes:e,counts:n})=>{Object.keys(e).length>0&&(DS(Ur.current,t,e),r(n=>n.some(e=>e.listing?.path===t)?n.map(n=>n.listing?.path===t?{...n,listing:{...n.listing,folderSizes:{...n.listing.folderSizes,...e}}}:n):n)),Object.keys(n).length>0&&(DS(Wr.current,t,n),r(e=>e.some(e=>e.listing?.path===t)?e.map(e=>e.listing?.path===t?{...e,listing:{...e.listing,counts:{...e.listing.counts,...n}}}:e):e))},()=>void 0)})},[]),(0,z.useEffect)(()=>{let e=e=>{if(yn(e.target))return;if(e.key===`BrowserBack`){e.preventDefault(),Da();return}if(e.key===`BrowserForward`){e.preventDefault(),Oa();return}if(e.key===`Escape`&&R.open){e.preventDefault(),Ar();return}let t=gn(e);if(U(V,`closeTab`,t)&&(e.preventDefault(),Ti(vS(Y.current))),U(V,`newTab`,t)&&(e.preventDefault(),Q()),U(V,`reopenTab`,t)&&(e.preventDefault(),Ei()),U(V,`goBack`,t)&&(e.preventDefault(),Da()),U(V,`goForward`,t)&&(e.preventDefault(),Oa()),U(V,`goUp`,t)&&(e.preventDefault(),ka()),U(V,`find`,t)&&(e.preventDefault(),q===`files`?jr():Mr()),U(V,`location`,t)&&(e.preventDefault(),Tt(e=>e+1)),U(V,`home`,t)){e.preventDefault();let t=de.find(e=>e.kind===`home`)?.path;t&&ea(t)}U(V,`iconsView`,t)&&(e.preventDefault(),q===`files`&&so({mode:`grid`})),U(V,`detailsView`,t)&&(e.preventDefault(),q===`files`&&so({mode:`list`})),U(V,`nextTab`,t)&&(e.preventDefault(),ta(1)),U(V,`previousTab`,t)&&(e.preventDefault(),ta(-1)),U(V,`hidden`,t)&&(e.preventDefault(),ue().then(()=>{jt(e=>e+1),ja()})),U(V,`undo`,t)&&(e.preventDefault(),io(!0)),U(V,`redo`,t)&&(e.preventDefault(),io(!1)),U(V,`statusCenter`,t)&&(e.preventDefault(),Mn(null),An(e=>!e)),U(V,`historyPanel`,t)&&(e.preventDefault(),An(!1),Mn(e=>e===`history`?null:`history`)),U(V,`sharePanel`,t)&&(e.preventDefault(),An(!1),Mn(e=>e===`share`?null:`share`)),U(V,`closedTabsPanel`,t)&&(e.preventDefault(),An(!1),Mn(e=>e===`closedTabs`?null:`closedTabs`)),U(V,`viewMenu`,t)&&(e.preventDefault(),q===`files`&&(An(!1),Mn(e=>e===`view`?null:`view`))),U(V,`fileTray`,t)&&(e.preventDefault(),$a()),U(V,`detailsPanel`,t)&&(e.preventDefault(),(q===`files`||q===`recycle`||q===`gallery`)&&It(e=>!e)),U(V,`overview`,t)&&(e.preventDefault(),Mn(null),An(!1),bi(`home`)),U(V,`recycleBin`,t)&&(e.preventDefault(),Mn(null),An(!1),bi(`recycle`)),U(V,`gallery`,t)&&(e.preventDefault(),Mn(null),An(!1),bi(`gallery`)),U(V,`settings`,t)&&(e.preventDefault(),Mn(null),An(!1),bi(`settings`)),U(V,`sidebar`,t)&&(e.preventDefault(),Si()),U(V,`splitView`,t)?(e.preventDefault(),na()):Object.keys(V).some(e=>e!==`openInNewTab`&&U(V,e,t))||q!==`files`||e.key.length!==1||e.key===` `||e.ctrlKey||e.altKey||e.metaKey||(e.preventDefault(),Fr(e.key))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[V,q,R.open,Ti,Ei,Q,Da,Oa,ka,jr,Mr,Ar,Fr,so,ta,ea,de,ja,io,na,bi,Si,$a]),(0,z.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Da()):(e.button===4||e.button===9)&&(e.preventDefault(),Oa())},t=e=>{(e.button===3||e.button===4||e.button===8||e.button===9)&&e.preventDefault()};return window.addEventListener(`mousedown`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`auxclick`,t),()=>{window.removeEventListener(`mousedown`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`auxclick`,t)}},[Da,Oa]),(0,z.useEffect)(()=>{if(O.available)return it(`app.navigation`,e=>{switch(e?.direction){case`back`:Da();break;case`forward`:Oa()}})},[Da,Oa]);let Oo=(0,z.useMemo)(()=>{let e=new Set;for(let n of t){if(gS(n)!==`files`)continue;let t=_S(n);if(t&&!Ul(t)){if(y(t)){let n=CS(p(t));n&&e.add(n)}else e.add(t)}}return[...e]},[t]),ko=Oo.join(`\0`);(0,z.useEffect)(()=>{O.available&&O.send({type:`fs.watch`,payload:{paths:Oo,owner:`app`}})},[ko,o]);let jo=gS(fr)===`files`?_S(fr):``;(0,z.useEffect)(()=>{O.available&&O.send({type:`fs.focus`,payload:{path:jo||null}})},[jo]),(0,z.useEffect)(()=>{if(O.available)return it(`fs.changed`,e=>{if(typeof e?.path!=`string`)return;let t=e.path,r=Y.current.tabs.filter(e=>gS(e)===`files`&&n(_S(e),t)),i=Y.current.tabs.filter(e=>{let r=_S(e);return gS(e)===`files`&&r.length>0&&y(r)&&n(p(r),t)});if(r.length!==0||i.length!==0){Re(t);for(let e of i){let r=Y.current.tabs.find(t=>t.id===e.id),i=r?_S(r):``;r&&gS(r)===`files`&&!r.loading&&y(i)&&n(p(i),t)&&X(e.id,i,!0)}r.length!==0&&Ye(t,!1,hr).then(e=>{let t=t=>qr({...e,folderSizes:{...t?.folderSizes??{},...e.folderSizes},counts:{...t?.counts??{},...e.counts}});for(let i of r){let r=Y.current.tabs.find(e=>e.id===i.id);r&&gS(r)===`files`&&n(_S(r),e.path)&&(r.loading?window.setTimeout(()=>{let r=Y.current.tabs.find(e=>e.id===i.id);r&&!r.loading&&gS(r)===`files`&&n(_S(r),e.path)&&Br(i.id,()=>({listing:t(r.listing??void 0)}))},300):Br(i.id,()=>({listing:t(r.listing??void 0)})))}},()=>void 0)}})},[hr,X,Br,qr]);let Mo=K.index>0,Po=K.index<K.history.length-1,Fo=(e,t)=>{let r=bS(e,pr),i=e.listing?.path??e.history[e.index]??``,a=y(i),o=a&&x(i);return(0,G.jsx)(Eu,{platform:xe?.platform,confirmDelete:B?.confirmDelete??F().confirmDelete,cutPaths:Yn,previewVideoAudio:B?.previewVideoAudio??F().previewVideoAudio,previewVideoAutoplay:B?.previewVideoAutoplay??F().previewVideoAutoplay,showDetails:!1,onPreviewInfo:t?Vt:Ut,onActivate:()=>qt(t?`primary`:`secondary`),enableShortcuts:(!lr||(t?Kt===`primary`:Kt===`secondary`))&&(!a||o),error:e.error,find:e.id===fr.id?{...R,currentPath:wr<0?null:Cr[wr]}:void 0,selectMatchesToken:e.id===fr.id?Je:0,imageStripHeight:yr,listing:e.listing,loading:e.loading,onImageStripHeight:uo,readOnly:a&&!o||Ul(e.listing?.path??``),onOpen:(t,n)=>{n?Q(t):X(e.id,t)},onOpenFile:(t,n)=>{Ul(t)?Jl(t).catch(e=>void to(SS(e))):S(t)?B?.archiveHandler??F().archiveHandler?n?Q(t):X(e.id,t):Ne(t):y(t)?(async()=>{let e=await ye(t,lt.current,TS(t));if(!e.path&&Ae(e.error)){let n=p(t),r=Fe(n);r&&Be(n);let i=await ro(n,!!r);i&&(ke(n,i),e=await ye(t,lt.current,i))}e.path?Ne(e.path):e.error&&to(e.error)})():Ne(t)},onRefresh:()=>{let t=e.listing?.path;t&&gi(t)},onLoadMore:()=>void Zr(e.id),onLoadRest:()=>void $r(e.id),onEnsureComplete:()=>void ni(e.id),selectAllToken:e.id===fr.id?ei:0,onRename:_i,onSelectionCountChange:t?Ca:wa,onSetTags:(t,n,r)=>fo(e.id,t,n,r),selectionMenuRequest:t?Sn.primary:Sn.secondary,onSort:t=>po(e.id,t),onPaste:Za,onClipboardChanged:()=>void Ba(),onTransfer:eo,onAddToTray:e=>void Na(e),onAddFavorite:e=>void Fa(e),onRemoveFavorite:e=>void Ia(e),favoritePaths:gt,onExtractArchive:(e,t)=>void Uo(e,t),onOpenAsArchive:e=>void Ho(e),onAddToStartMenu:(e,t,n)=>void Vo(e,t,n),openOnSingleClick:B?.openOnSingleClick??F().openOnSingleClick,pendingRename:wn&&t===(Kt===`primary`)&&n(wn.directory,e.listing?.path??``)?wn.path:null,pendingRenameToken:wn?.token??0,refreshToken:Dt,shortcuts:V,showCheckboxes:B?.showCheckboxes??F().showCheckboxes,showImages:vr,view:r})},Io=R.open&&(0,G.jsx)($g,{current:wr,focusToken:We,matchCase:R.matchCase,mode:R.mode,onClose:Ar,onMatchCase:()=>Ve(e=>({...e,matchCase:!e.matchCase})),onMode:()=>Ve(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Ir(1),onPrevious:()=>Ir(-1),onQuery:e=>Ve(t=>({...t,query:e})),onRegex:()=>Ve(e=>({...e,regex:!e.regex})),query:R.query,regex:R.regex,total:Cr.length,onSelectMatches:Cr.length>0?()=>Ze(e=>e+1):void 0}),Lo=q===`files`&&y(sr),Ro=Lo&&x(sr),zo=Lo&&K.listing?.archiveEncrypted===!0,Bo=async(t,n,r=!1)=>{let i=p(t),a=await Oe(i,n,lt.current,TS(i),r);if(!a.ok&&Ae(a.error)){let e=Fe(i);e&&Be(i);let t=await ro(i,!!e);t&&(ke(i,t),a=await Oe(i,n,lt.current,t,r))}a.ok?(gi(n),Se(),X(K.id,n,!0)):to(`${e(`could_not_extract_the_archive`)}${a.error?`\n${a.error}`:``}`)},Vo=async(t,n,r)=>{let i=await At(t,n,r);i.ok?r&&!i.pinned&&to(i.error??e(`the_shortcut_was_added_but_windows_did_not_pin_it`)):to(i.error??e(`could_not_add_the_shortcut`))},Ho=async t=>{await Ke(t)?(a(t),X(K.id,t)):to(e(`this_file_could_not_be_opened_as_an_archive`))},Uo=async(e,t)=>{let r=p(e),i=CS(r);if(!i)return;let a=t.endsWith(`-delete`),o=a?t.slice(0,-7):t;if(o===`choose`){let e=await Xa(i);e&&await Bo(r,e);return}let s=o===`named`;if(o===`auto`){let e=n(r,sr)?K.listing?.entries??[]:(await Ye(r,!1,!1,lt.current,TS(r))).entries;s=!(e.length===1&&e[0].isDirectory)}let c=i.includes(`\\`)?`\\`:`/`,l=s?`${i.replace(/[\\/]+$/,``)}${c}${wS(r)}`:i;await Bo(r,l,a)},Wo=async e=>{Lo&&await Uo(sr,e)},Go=async()=>{Lo&&await Uo(sr,`choose`)},qo=(0,G.jsxs)(IS,{children:[(0,G.jsx)(LS,{"data-shortcut":W(V.goBack),disabled:!Mo,onClick:e=>{K.index>0&&hn(e)?Q(K.history[K.index-1]):Da()},onContextMenu:e=>{K.index<=0||(e.preventDefault(),cn({x:e.clientX,y:e.clientY,tab:K,direction:`back`}))},title:e(`back`),type:`button`,children:(0,G.jsx)(di,{})}),(0,G.jsx)(LS,{"data-shortcut":W(V.goForward),disabled:!Po,onClick:e=>{K.index<K.history.length-1&&hn(e)?Q(K.history[K.index+1]):Oa()},onContextMenu:e=>{K.index>=K.history.length-1||(e.preventDefault(),cn({x:e.clientX,y:e.clientY,tab:K,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,G.jsx)(fi,{})}),(0,G.jsx)(LS,{"data-shortcut":W(V.goUp),disabled:q!==`files`||!J,onClick:e=>{J&&(hn(e)?Q(J):ea(J))},title:e(`up_one_level`),type:`button`,children:(0,G.jsx)(ci,{})}),(0,G.jsx)(o_,{focusToken:Ct,icon:br,label:q===`files`?void 0:e(vp[q]),onContextMenu:q===`files`?(e,t,n)=>un({x:t,y:n,path:e}):void 0,onNavigate:ea,path:q===`files`?sr:or}),q===`files`&&(!Lo||Ro)&&(0,G.jsx)(LS,{onClick:e=>xa(e,sr,()=>void X(K.id,sr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,G.jsx)(ui,{})}),(0,G.jsx)(LS,{"data-shortcut":W(V.find),onClick:()=>q===`files`?jr():Mr(),title:e(`search`),type:`button`,children:(0,G.jsx)(si,{})}),vn.primary>0&&(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(qx,{}),(0,G.jsx)(LS,{onClick:e=>Ta(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,G.jsx)(ha,{})})]}),(0,G.jsx)(`span`,{ref:Fn,style:{display:`contents`}}),Lo&&(0,G.jsxs)(RS,{children:[(0,G.jsx)(qx,{}),zo&&(0,G.jsxs)(zS,{title:e(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,G.jsx)(ga,{size:12}),e(`encrypted`)]}),(0,G.jsx)(LS,{onClick:()=>void Go(),onContextMenu:e=>{e.preventDefault(),an({x:e.clientX,y:e.clientY})},title:e(`extract_archive`),type:`button`,children:(0,G.jsx)(Mi,{})}),(0,G.jsx)(No,{icon:(0,G.jsx)(ia,{size:15}),onChange:e=>{let t=Number(e);ct(t),lt.current=t,Lo&&X(K.id,sr,!0)},options:mS.map(t=>({...t,label:e(t.label)})),tooltip:`${e(`archive_encoding`)}: ${e(mS.find(e=>e.value===String(st))?.label??`auto`)}`,value:String(st)})]})]}),Jo=Qe.open?{...Qe,index:nt}:null,Yo=t=>{let n=Cp(t);return n?e(vp[n]):zn(_r,t,Ep(t)||e(`files`))};return(0,G.jsx)(In,{value:_r,children:(0,G.jsxs)(AS,{$rounded:De,children:[(0,G.jsx)(tm,{settings:B,theme:ht}),(0,G.jsx)(Kb,{activeId:K.id,closedTabs:Un,groups:m.map(e=>({...e,count:So.filter(t=>t.group===e.id).length})),selectedTabs:u,onClose:Ti,onGroupContextMenu:(e,t,n)=>E({x:t,y:n,group:e}),onNewTab:()=>Q(),onReorder:mo,onReorderGroup:qi,onReorderGroupToEnd:Yi,onReorderToEnd:Ji,savedGroups:C.map(e=>({name:e.name,color:e.color,count:e.tabs.length})),onRestoreSavedGroup:Wi,onOpenHistory:e=>bi(`history`,e),onRestoreClosed:Di,onTabContextMenu:Qi,onTabSelect:Ai,onToggleGroup:Li,onTransferToTab:eo,onSelect:c,onViewChange:so,onColumns:co,onShowImages:lo,showImages:vr,tasks:En,onClearTasks:no,activityOpen:On,onActivityOpenChange:An,panel:jn,onPanelChange:Mn,trayCount:Qn.length+Gn.length,trayVisible:Xn,onToggleTray:$a,split:lr,canSplit:q===`files`,onToggleSplit:na,details:Mt,canDetails:q===`files`||q===`recycle`||q===`gallery`,onToggleDetails:()=>It(e=>!e),currentFolder:q===`files`&&!Ul(sr)?sr:``,shortcuts:V,view:mr,tabs:t.filter(e=>!e.hidden).map(n=>{let r=gS(n),i=_S(n),a=n.splitWith?t.find(e=>e.id===n.splitWith):void 0,o=a?_S(a):``;return{id:n.id,kind:r,path:a?`${i}  |  ${o}`:i,place:r===`files`?Rn(_r,i):void 0,archive:r===`files`&&y(i),split:!!a,pinned:n.pinned,groupId:n.group,title:r===`files`?zn(_r,i,v(i)||e(`files`)):e(vp[r]),partner:a?{title:zn(_r,o,v(o)||e(`files`)),place:Rn(_r,o)}:void 0}})}),(0,G.jsxs)(jS,{children:[(0,G.jsx)(S_,{activeKind:q,asideRef:Nn,currentPath:q===`files`?or:``,drives:_e,historyVersion:_t,onNavigate:ea,onOpenView:bi,homePath:de.find(e=>e.kind===`home`)?.path??``,places:de,recent:ut,recentLimit:ft,version:xt}),(0,G.jsxs)(PS,{ref:Tr,children:[(0,G.jsxs)(GS,{children:[(0,G.jsxs)(KS,{children:[q!==`files`&&qo,(0,G.jsx)(FS,{children:(0,G.jsxs)(z.Suspense,{fallback:null,children:[q!==`files`&&Qe.open&&(0,G.jsx)($g,{current:nt,focusToken:et,matchCase:Qe.matchCase,mode:Qe.mode,onClose:Nr,onMatchCase:()=>$e(e=>({...e,matchCase:!e.matchCase})),onMode:()=>$e(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Pr(1),onPrevious:()=>Pr(-1),onQuery:e=>$e(t=>({...t,query:e})),onRegex:()=>$e(e=>({...e,regex:!e.regex})),placeholder:e(`search`),query:Qe.query,regex:Qe.regex,total:at,onSelectMatches:q===`gallery`||q===`recycle`?()=>Ze(e=>e+1):void 0}),q===`files`?lr&&cr?(0,G.jsxs)(VS,{ref:ya,children:[(0,G.jsxs)(HS,{style:{flex:ie},children:[(0,G.jsxs)(BS,{$active:Kt===`primary`,onPointerDown:()=>qt(`primary`),children:[(0,G.jsx)(LS,{"data-shortcut":W(V.goBack),disabled:!Mo,onClick:e=>{let t=K.index-1;t<0||(hn(e)?Q(K.history[t]):li(K.id,K.history[t],t))},onContextMenu:e=>{K.index<=0||(e.preventDefault(),cn({x:e.clientX,y:e.clientY,tab:K,direction:`back`}))},title:e(`back`),type:`button`,children:(0,G.jsx)(di,{})}),(0,G.jsx)(LS,{"data-shortcut":W(V.goForward),disabled:!Po,onClick:e=>{let t=K.index+1;t>=K.history.length||(hn(e)?Q(K.history[t]):li(K.id,K.history[t],t))},onContextMenu:e=>{K.index>=K.history.length-1||(e.preventDefault(),cn({x:e.clientX,y:e.clientY,tab:K,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,G.jsx)(fi,{})}),(0,G.jsx)(LS,{"data-shortcut":W(V.goUp),disabled:!J,onClick:e=>{J&&(hn(e)?Q(J):X(K.id,J))},title:e(`up_one_level`),type:`button`,children:(0,G.jsx)(ci,{})}),(0,G.jsx)(o_,{focusToken:Kt===`primary`?Ct:void 0,onContextMenu:(e,t,n)=>un({x:t,y:n,path:e}),onNavigate:(e,t)=>t?Q(e):void X(K.id,e),path:sr}),(0,G.jsx)(LS,{onClick:e=>xa(e,sr,()=>void X(K.id,sr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,G.jsx)(ui,{})}),(0,G.jsx)(LS,{"data-shortcut":W(V.find),onClick:jr,title:e(`search`),type:`button`,children:(0,G.jsx)(si,{})}),vn.primary>0&&(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(qx,{}),(0,G.jsx)(LS,{onClick:e=>Ta(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,G.jsx)(ha,{})})]})]}),Fo(K,!0),Kt===`primary`&&Io]}),(0,G.jsx)(US,{onDoubleClick:()=>ae(.5),onPointerDown:ba,title:e(`drag_to_resize_double_click_to_reset`)}),(0,G.jsxs)(HS,{$enter:!0,style:{flex:1-ie},children:[(0,G.jsxs)(BS,{$active:Kt===`secondary`,onPointerDown:()=>qt(`secondary`),children:[(0,G.jsx)(LS,{"data-shortcut":W(V.goBack),disabled:cr.index<=0,onClick:e=>{let t=cr.index-1;t<0||(hn(e)?Q(cr.history[t]):li(cr.id,cr.history[t],t))},onContextMenu:e=>{cr.index<=0||(e.preventDefault(),cn({x:e.clientX,y:e.clientY,tab:cr,direction:`back`}))},title:e(`back`),type:`button`,children:(0,G.jsx)(di,{})}),(0,G.jsx)(LS,{"data-shortcut":W(V.goForward),disabled:cr.index>=cr.history.length-1,onClick:e=>{let t=cr.index+1;t>=cr.history.length||(hn(e)?Q(cr.history[t]):li(cr.id,cr.history[t],t))},onContextMenu:e=>{cr.index>=cr.history.length-1||(e.preventDefault(),cn({x:e.clientX,y:e.clientY,tab:cr,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,G.jsx)(fi,{})}),(0,G.jsx)(LS,{"data-shortcut":W(V.goUp),disabled:!dr,onClick:e=>{dr&&(hn(e)?Q(dr):X(cr.id,dr))},title:e(`up_one_level`),type:`button`,children:(0,G.jsx)(ci,{})}),(0,G.jsx)(o_,{focusToken:Kt===`secondary`?Ct:void 0,onContextMenu:(e,t,n)=>un({x:t,y:n,path:e}),onNavigate:(e,t)=>t?Q(e):void X(cr.id,e),path:ur}),(0,G.jsx)(LS,{onClick:e=>xa(e,ur,()=>void X(cr.id,ur,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,G.jsx)(ui,{})}),(0,G.jsx)(LS,{"data-shortcut":W(V.find),onClick:jr,title:e(`search`),type:`button`,children:(0,G.jsx)(si,{})}),vn.secondary>0&&(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(qx,{}),(0,G.jsx)(LS,{onClick:e=>Ta(`secondary`,e),title:e(`selection_menu`),type:`button`,children:(0,G.jsx)(ha,{})})]})]}),Fo(cr,!1),Kt===`secondary`&&Io]})]}):(0,G.jsxs)(G.Fragment,{children:[qo,(0,G.jsxs)(WS,{children:[Fo(K,!0),Io]})]}):q===`home`?(0,G.jsx)(eS,{platform:xe?.platform,drives:_e,find:Jo,historyVersion:_t,onSearchMatches:ot,homePath:de.find(e=>e.kind===`home`)?.path??``,onDrivesChanged:xo,onHistoryChanged:()=>yt(e=>e+1),onAddToTray:e=>void Na(e),onAddFavorite:e=>void Fa(e),onRemoveFavorite:e=>void Ia(e),favoritePaths:gt,onExtractArchive:(e,t)=>void Uo(e,t),onOpenAsArchive:e=>void Ho(e),onAddToStartMenu:(e,t,n)=>void Vo(e,t,n),settingsVersion:xt,theme:ht,onOpen:ea,onLayoutChanged:yo,onPlacesChanged:fe,onRecentCleared:bo,places:de,recent:ut,recentLimit:ft,visibilityVersion:Dt}):q===`settings`?(0,G.jsx)(tS,{appInfo:xe,find:Jo,focusSection:Te,onSearchMatches:ot,onSettingsChanged:yo}):q===`gallery`?(0,G.jsx)(nS,{platform:xe?.platform,toolbarSlot:Pn,onStatusChange:Bn,confirmDelete:B?.confirmDelete??F().confirmDelete,find:Jo,onSearchMatches:ot,openOnSingleClick:B?.openOnSingleClick??F().openOnSingleClick,onAddToTray:e=>void Na(e),onAddFavorite:e=>void Fa(e),onRemoveFavorite:e=>void Ia(e),favoritePaths:gt,onExtractArchive:(e,t)=>void Uo(e,t),onOpenAsArchive:e=>void Ho(e),onAddToStartMenu:(e,t,n)=>void Vo(e,t,n),shortcuts:V,showCheckboxes:B?.showCheckboxes??F().showCheckboxes,selectMatchesToken:Je,onPreviewChange:sa,view:mr}):q===`history`?(0,G.jsx)(iS,{onOpen:(e,t)=>t?Q(e):ea(e),onStatusChange:Bn,toolbarSlot:Pn}):(0,G.jsx)(rS,{find:Jo,toolbarSlot:Pn,onStatusChange:Bn,onOpenLocation:ea,onShowDetails:()=>It(!0),platform:xe?.platform,selectMatchesToken:Je,onPreviewChange:la})]})},q)]}),(q===`files`||q===`gallery`||q===`recycle`)&&(0,G.jsx)(Ds,{emptyNote:e(`nothing_selected`),info:fa,onWidth:aa,open:Mt,selectionNote:pa,videoAudio:B?.previewVideoAudio??F().previewVideoAudio,videoAutoplay:B?.previewVideoAutoplay??F().previewVideoAutoplay,width:H})]}),(0,G.jsxs)(ZS,{children:[(0,G.jsx)(`span`,{children:ma}),xe?(0,G.jsxs)(qS,{children:[(0,G.jsx)(ap,{}),va&&(0,G.jsx)(_f,{git:va}),(0,G.jsxs)(`span`,{children:[`v`,xe.version,` · `,xe.platform]}),xe.debug&&(0,G.jsx)(XS,{children:`debug`}),we?.available&&(0,G.jsxs)(JS,{onClick:e=>{Ee(`updates`),bi(`settings`,hn(e))},title:e(`version_version_is_available`,{version:we.latest}),type:`button`,children:[(0,G.jsx)(YS,{}),e(`update_available`)]})]}):(0,G.jsxs)(qS,{children:[va&&(0,G.jsx)(_f,{git:va}),(0,G.jsx)(`span`,{children:e(`browser_preview`)})]})]})]})]}),(0,G.jsx)(pl,{clipboardItems:Gn,clipboardMove:qn,currentDirectory:q===`files`?or:``,items:Qn,onAdd:e=>void Na(e),onClear:La,onClose:()=>Zn(!1),onCopyToClipboard:e=>void Va(e),onPosition:Qa,onRemove:Pa,onTransfer:eo,position:rr,visible:Xn}),Xt&&(0,G.jsx)(Ao,{creationOnly:!0,directory:Xt.directory,menu:{x:Xt.x,y:Xt.y,paths:[],background:!0},onClose:()=>Zt(null),onCreateFile:e=>void Ea(e),onCreateFolder:e=>void Ea(null,e),shortcuts:V}),ln&&(0,G.jsx)(Ao,{allowCompression:!0,directory:CS(ln.path)??ln.path,menu:{x:ln.x,y:ln.y,paths:[ln.path]},onAddToTray:e=>void Na(e),onAddFavorite:e=>void Fa(e),onRemoveFavorite:e=>void Ia(e),favoritePaths:gt,onExtractArchive:(e,t)=>void Uo(e,t),onOpenAsArchive:e=>void Ho(e),onAddToStartMenu:(e,t,n)=>void Vo(e,t,n),onArchiveCreated:e=>{e&&gi(CS(ln.path)??ln.path)},onClose:()=>un(null),onCompressTo:(e,t)=>_n({paths:e,name:t}),onCopy:(e,t)=>void Et(e,t),onDelete:e=>void Ft(e,!1).then(()=>gi(CS(ln.path)??ln.path)),onOpen:(e,t)=>t?Q(e):void X(K.id,e),onOpenFile:e=>void Ne(e),onPaste:e=>void Pt(e).then(t=>{t.ok&&gi(e)}),onRefresh:()=>gi(ln.path),shortcuts:V,target:{path:ln.path,isDirectory:!0}}),pn&&(0,G.jsx)(Ko,{initialDirectory:CS(ln?.path??sr)??sr,initialName:pn.name,onCancel:()=>_n(null),onCompress:async e=>{let t=await $t(pn.paths,e);return!t.ok&&t.error&&to(t.error),t.ok}}),on&&(0,G.jsx)(vo,{items:[{label:Yo(on.tab.history[on.tab.index]??``),icon:(0,G.jsx)(Tp,{location:on.tab.history[on.tab.index]??``}),tooltip:on.tab.history[on.tab.index]??``,disabled:!0,onSelect:()=>void 0},...on.tab.history.map((e,t)=>({path:e,index:t})).filter(({index:e})=>on.direction===`back`?e<on.tab.index:e>on.tab.index).sort((e,t)=>on.direction===`back`?t.index-e.index:e.index-t.index).slice(0,24).map(({path:e,index:t})=>({label:Yo(e),icon:(0,G.jsx)(Tp,{location:e}),tooltip:e,onSelect:()=>{let n=on.tab;cn(null),li(n.id,e,t)}}))],onClose:()=>cn(null),x:on.x,y:on.y}),T&&`tab`in T&&(0,G.jsx)(vo,{items:Zi(T.tab),onClose:()=>E(null),x:T.x,y:T.y}),T&&`group`in T&&(0,G.jsx)(vo,{items:$i(T.group),onClose:()=>E(null),x:T.x,y:T.y}),k&&(0,G.jsx)(wm,{confirmLabel:e(`ok`),initial:k.kind===`rename-group`?k.value:e(`group`),onCancel:()=>ee(null),onConfirm:Xi,title:k.kind===`rename-group`?e(`rename_group`):e(`new_group`)}),Qt&&(0,G.jsx)(vo,{items:[{label:e(`extract_here`),onSelect:()=>void Wo(`here`)},{label:e(`extract_to_a_folder_named_after_the_archive`),onSelect:()=>void Wo(`named`)},{label:e(`auto_extract_to_the_current_folder`),onSelect:()=>void Wo(`auto`)},{label:e(`extract_here_and_delete`),separatorBefore:!0,onSelect:()=>void Wo(`here-delete`)},{label:e(`extract_to_a_folder_and_delete_archive`),onSelect:()=>void Wo(`named-delete`)},{label:e(`auto_extract_and_delete_archive`),onSelect:()=>void Wo(`auto-delete`)}],onClose:()=>an(null),x:Qt.x,y:Qt.y}),er&&(0,G.jsx)(om,{action:er.prompt.action,delaySeconds:er.prompt.delaySeconds,hits:er.prompt.hits,onCancel:()=>{er.resolve(!1),tr(null)},onConfirm:()=>{er.resolve(!0),tr(null)},permanent:er.prompt.permanent},er.id),(0,G.jsx)(Mm,{}),(0,G.jsx)(Ug,{}),(0,G.jsx)(Hg,{}),je&&(0,G.jsx)(Um,{request:je}),Pe&&(0,G.jsx)(mg,{conflicts:Pe.conflicts,move:Pe.move,defaultAction:B?.conflictDefaultAction??F().conflictDefaultAction,remember:B?.conflictRememberChoice??F().conflictRememberChoice,onResolve:e=>{Pe.resolve(e),Ie(null)}}),j&&(0,G.jsx)(Ax,{code:j.code,deviceName:j.deviceName,onAccept:()=>{Bl(j.requestId,!0),re(null)},onReject:()=>{Bl(j.requestId,!1),re(null)}}),(0,G.jsx)(xx,{}),(0,G.jsx)(A,{})]})})}var AS=j.div`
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
`,jS=j.div`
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
`,MS=j.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--text-muted);
`,NS=j.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
    background: transparent;
`,PS=j.main`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    margin-left: 56px;
`,FS=j.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    ${je}
`,IS=j.header`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,LS=Kx,RS=j.div`
    display: flex;
    align-items: center;
    gap: 7px;
    margin-left: auto;
`,zS=j.span`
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
`,BS=j.div`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.07)`:`rgba(var(--bg-rgb), 0.58)`};
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    transition: background 140ms ease;
`,VS=j.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,HS=j.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
    ${({$enter:e})=>e?Ie:``}
`,US=j.div`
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
`,WS=j.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,GS=j.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,KS=j.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,qS=j.span`
    display: inline-flex;
    align-items: center;
    gap: 10px;
`,JS=j.button`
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
`,YS=j.span`
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.22);
`,XS=j.span`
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
`,ZS=j.footer`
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
`;async function QS(){return O.available?await O.request(`picker.request`,void 0,5e3):null}document.documentElement.dataset.theme=re()?`dark`:`light`;var $S=typeof CSS<`u`&&(CSS.supports(`backdrop-filter`,`blur(1px)`)||CSS.supports(`-webkit-backdrop-filter`,`blur(1px)`));document.documentElement.classList.toggle(`backdrop-blur`,$S),window.addEventListener(`pagehide`,Wa);var eC=document.getElementById(`root`),tC=new URLSearchParams(window.location.search).get(`picker`),nC=tC===`folder`||tC===`file`||tC===`save`?(0,z.lazy)(()=>$x(()=>import(`./PickerWindow-LA02VMeD.js`).then(e=>({default:e.PickerWindow})),__vite__mapDeps([10,1,2,3,4,7,0,5]))):null,rC=nC===null?Promise.resolve(null):QS().catch(()=>null);if(eC){let e=e=>{Ba(),(0,Ze.createRoot)(eC).render((0,G.jsx)(z.StrictMode,{children:(0,G.jsx)(ee,{children:nC===null?(0,G.jsx)(kS,{}):(0,G.jsx)(z.Suspense,{fallback:null,children:(0,G.jsx)(nC,{defaultExtension:e?.defaultExtension??``,extensions:e?.extensions??[],types:e?.types??``,typeIndex:e?.typeIndex??0,initial:e?.initial??``,initialName:e?.initialName??``,lastExtension:e?.lastExtension??``,mode:tC===`folder`?`folder`:`file`,multiple:e?.multiple??!1,save:tC===`save`})})})}))};Promise.all([de().catch(()=>null),rC]).then(([t,n])=>{t!==null&&(on(t.shortcuts),l(t.timeFormat,t.timeFormatPattern)),e(n)})}export{Ao as $,Rn as $t,Ql as A,gi as At,eu as B,Hi as Bt,Tp as C,B as Cn,Sa as Ct,cu as D,Fi as Dt,_u as E,ii as Et,$l as F,ga as Ft,Kc as G,li as Gt,Vl as H,hi as Ht,zl as I,ha as It,ac as J,da as Jt,Ec as K,si as Kt,Rl as L,Vi as Lt,nu as M,ya as Mt,Ll as N,Ca as Nt,pu as O,mi as Ot,Xl as P,Q as Pt,No as Q,Ai as Qt,tu as R,ra as Rt,Pp as S,dt as Sn,oi as St,Eu as T,it as Tn,ai as Tt,Gl as U,fa as Ut,ru as V,Ki as Vt,il as W,ui as Wt,ic as X,xi as Xt,Zs as Y,va as Yt,nc as Z,xa as Zt,Lp as _,lt as _n,vi as _t,kx as a,gn as an,qa as at,Vp as b,pt as bn,Ii as bt,S_ as c,dn as cn,Da as ct,Hg as d,un as dn,di as dt,Ln as en,vo as et,mg as f,hn as fn,fi as ft,em as g,Lt as gn,pi as gt,om as h,Bt as hn,Si as ht,Ex as i,Sn as in,Xa as it,Yl as j,ba as jt,hu as k,ia as kt,o_ as l,cn as ln,Ei as lt,Mm as m,Nt as mn,ea as mt,Kx as n,xn as nn,to as nt,kb as o,sn as on,Ja as ot,zm as p,Et as pn,ci as pt,_c as q,na as qt,qx as r,kn as rn,Za as rt,Db as s,_n as sn,Ia as st,$x as t,bn as tn,_o as tt,$g as u,ln as un,Mi as ut,Ip as v,ot as vn,ca as vt,Dp as w,st as wn,wi as wt,Hp as x,ct as xn,Gi as xt,Rp as y,ut as yn,Ci as yt,Zl as z,_a as zt};