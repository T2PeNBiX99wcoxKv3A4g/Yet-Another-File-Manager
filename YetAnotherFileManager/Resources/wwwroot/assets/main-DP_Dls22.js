const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/OverviewView-DS_iBSus.js","assets/dist-Ct-XC0S-.js","assets/ConfirmDialog-CqlwiGwC.js","assets/theme-C8KR5QIf.js","assets/theme--y6MTsAR.css","assets/textSearch-D_cAz0uI.js","assets/SettingsView-C8oRPCj7.js","assets/GalleryView-BR8Bvrkc.js","assets/RecycleView-C0ZU_Nev.js","assets/HistoryView-DlROze6B.js","assets/PickerWindow-CpVM9Pl5.js"])))=>i.map(i=>d[i]);
import{C as e,D as t,E as n,O as r,S as i,T as a,_ as o,a as s,b as c,c as l,f as u,h as d,k as f,l as p,m,p as h,r as g,s as _,u as v,v as y,w as b,x,y as S}from"./theme-C8KR5QIf.js";import{A as C,C as w,N as ee,O as T,S as E,T as D,_ as O,b as te,g as k,i as ne,k as A,m as re,p as ie,r as j,u as ae,v as M,y as oe}from"./dist-Ct-XC0S-.js";import{C as se,D as ce,E as le,F as ue,H as de,J as fe,M as pe,O as me,P as N,Q as he,R as ge,S as P,U as F,W as _e,Y as ve,Z as ye,_ as be,_t as xe,a as Se,at as Ce,b as we,c as Te,ct as I,dt as Ee,et as De,ft as Oe,g as ke,gt as Ae,ht as je,i as Me,it as Ne,j as Pe,lt as Fe,mt as Ie,n as Le,nt as Re,o as ze,ot as Be,p as Ve,pt as He,r as Ue,s as We,st as L,t as Ge,ut as Ke,v as qe,vt as Je,w as Ye,x as Xe,z as Ze}from"./ConfirmDialog-CqlwiGwC.js";var R=ee(C(),1),Qe=r(),$e={managed:0,private:0,workingSet:0,available:0};async function et(){return D.available?await D.request(`app.memory`):$e}async function tt(){return D.available?await D.request(`app.memory.trim`):$e}async function nt(){D.available&&await D.request(`app.openCrashDumps`)}var rt={registered:!1,pathMatches:!1,registeredPath:null};async function it(){return D.available?await D.request(`app.scheme`):rt}async function at(e){return D.available?await D.request(`app.scheme.set`,{enabled:e}):rt}var ot={supported:!1,mode:`none`,active:!1,error:null};async function st(){return D.available?await D.request(`app.startup`):ot}async function ct(e){return D.available?await D.request(`app.startup.set`,{mode:e}):ot}var lt=null,ut=new Set;function dt(e){lt=e,ut.forEach(e=>e(lt))}function z(){lt=null,ut.forEach(e=>e(null))}function ft(){let[e,t]=(0,R.useState)(lt);return(0,R.useEffect)(()=>(ut.add(t),()=>{ut.delete(t)}),[]),e}async function pt(e){return D.available?(await D.request(`fs.operation.properties.info`,{paths:[e]}))?.[0]??null:null}async function mt(e){return D.available?await D.request(`fs.operation.properties.hash`,{path:e}):null}async function ht(e){return D.available?await D.request(`fs.operation.properties.edit`,e):{ok:!1,error:null}}async function gt(e){return D.available?await D.request(`fs.operation.properties.details`,{path:e}):null}async function _t(e){return D.available?(await D.request(`fs.operation.properties.details.set`,e))?.ok!==!1:!1}var B=null;function vt(e){B=e}function yt(e,t){return e.length===0||!B?Promise.resolve([]):new Promise(n=>B?.({conflicts:e,move:t,resolve:n}))}async function bt(e,t=!1){return!D.available||e.length===0?!1:(await D.request(t?`fs.clipboard.cut`:`fs.clipboard.copy`,{paths:e})).ok}async function xt(){return D.available?(await D.request(`fs.clipboard.hasFiles`)).hasFiles:!1}async function St(){return D.available?await D.request(`fs.clipboard.files`):{entries:[],move:!1,sequence:0}}async function Ct(e,t,n,r){if(!D.available||e.length===0)return{ok:!1,error:`nothing_to_transfer`,created:[]};if(!r){let i=await Tt(e,t,n);if(i.length>0){let e=await yt(i,n);if(e===null)return{ok:!1,error:null,created:[],cancelled:!0};r=e}}return await Et({action:n?`move`:`write`},i=>D.request(`fs.operation.transfer`,{paths:e,target:t,move:n,decisions:r??null,confirm:i}),e=>({ok:e.ok,error:e.error,created:e.created}),()=>({ok:!1,error:null,created:[],cancelled:!0}))}async function wt(e,t,n){return D.available?await D.request(`fs.shell.startMenu`,{path:e,scope:t,pin:n}):{ok:!1,path:null,pinned:!1,error:null}}async function Tt(e,t,n){return!D.available||e.length===0?[]:(await D.request(`fs.operation.transfer.conflicts`,{paths:e,target:t,move:n})).conflicts??[]}async function Et(e,t,n,r){let i=await t();for(let n=0;n<2&&i.required&&i.token&&i.protected?.length;n++){if(!await xe({hits:i.protected,delaySeconds:i.delaySeconds??5,action:e.action,permanent:e.permanent}))return r();i=await t(i.token)}return n(i)}async function Dt(e){return!D.available||e.length===0?[]:(await D.request(`fs.paths.info`,{paths:e})).entries}async function Ot(e,t=!1,n){if(!D.available)return{ok:!1,created:[]};if(!n){let t=await St(),r=t.entries.filter(e=>e.exists).map(e=>e.path);if(r.length>0){let i=await Tt(r,e,t.move);if(i.length>0){let e=await yt(i,t.move);if(e===null)return{ok:!1,created:[],cancelled:!0};n=e}}}return await Et({action:t?`move`:`write`},t=>D.request(`fs.clipboard.paste`,{directory:e,decisions:n??null,confirm:t}),e=>({ok:e.ok,created:e.created??[]}),()=>({ok:!1,created:[],cancelled:!0}))}async function kt(e,t=!1,n=!1){if(!D.available||e.length===0)return{ok:!1,error:null};let r=await D.request(`fs.operation.delete`,{paths:e,permanent:t,runningConfirmed:n}),i=!1;for(let a=0;a<2&&r.required&&r.token&&r.protected?.length;a++){if(!await xe({hits:r.protected,delaySeconds:r.delaySeconds??5,action:`delete`,permanent:t})){i=!0;break}r=await D.request(`fs.operation.delete`,{paths:e,permanent:t,runningConfirmed:n,confirm:r.token})}return i?{...r,ok:!1,cancelled:!0}:r}async function At(e,t){return D.available?await Et({action:`rename`},n=>D.request(`fs.operation.rename`,{path:e,name:t,confirm:n}),e=>({ok:e.ok,path:e.path,error:e.error}),()=>({ok:!1,path:null,error:null,cancelled:!0})):{ok:!1,path:null,error:`Renaming needs the desktop app.`}}async function jt(e,t=!1){return D.available?await D.request(`fs.operation.newFolder`,{directory:e,caseSensitive:t}):{ok:!1,path:null,error:`Creating folders needs the desktop app.`}}async function Mt(e){if(!D.available)return null;let t=await D.request(`fs.caseSensitive.get`,{path:e});return t.ok?t.enabled:null}async function Nt(e,t){return D.available?await D.request(`fs.caseSensitive.set`,{path:e,enabled:t}):{ok:!1,enabled:t,error:`Case-sensitive folders need the desktop app.`}}async function Pt(e,t,n){return D.available?await D.request(`fs.link.create`,{kind:e,source:t,link:n}):{ok:!1,link:null,error:`Creating links needs the desktop app.`}}async function Ft(e,t){return D.available?await D.request(`fs.operation.newFile`,{directory:e,extension:t}):{ok:!1,path:null,error:`Creating files needs the desktop app.`}}async function It(e){if(!D.available||e.length===0)return;let t=await D.request(`fs.operation.properties`,{paths:e});!t.system&&t.items?.length&&dt({items:t.items,canUseSystemSheet:!!t.canUseSystemSheet})}async function Lt(e){D.available&&e.length!==0&&await D.request(`fs.operation.systemProperties`,{paths:e})}async function Rt(e){return!D.available||e.length===0?{ok:!1,error:null}:await D.request(`fs.share`,{paths:e})}async function zt(e){D.available&&await D.request(`fs.operation.openWith`,{path:e})}async function Bt(e){D.available&&await D.request(`fs.operation.terminal`,{path:e})}async function Vt(e){return D.available?await D.request(`fs.openWith.programs`,{path:e}):{recommended:[],other:[]}}async function V(e,t){return D.available?(await D.request(`fs.openWith.program`,{filePath:e,programPath:t})).ok:!1}async function Ht(){return D.available?await D.request(`fs.history.undo`):{ok:!1,error:`Undo needs the desktop app.`,paths:[]}}async function Ut(){return D.available?await D.request(`fs.history.redo`):{ok:!1,error:`Redo needs the desktop app.`,paths:[]}}async function Wt(e){D.available&&await D.request(`fs.operation.showInExplorer`,{path:e})}async function Gt(e){return!D.available||e.length===0?{verbs:[],safe:!0}:await D.request(`shell.verbs`,{paths:e})}async function Kt(e,t,n,r){D.available&&e.length!==0&&await D.request(`shell.invoke`,{paths:e,safe:t,verb:n,offset:r})}async function qt(e,t){return!D.available||e.length===0?{ok:!1,path:null,error:`Compressing needs the desktop app.`}:await D.request(`fs.operation.compress`,{...t,paths:e})}async function Jt(){return D.available?(await D.request(`app.tasks`)).tasks:[]}async function Yt(){D.available&&await D.request(`app.tasks.clear`)}async function Xt(e,t){return D.available?(await D.request(`app.tasks.start`,{kind:e,label:t})).id??null:null}async function Zt(e,t=null){D.available&&e&&await D.request(`app.tasks.finish`,{id:e,failed:t!==null,error:t})}var Qt={};function $t(e){let t={};for(let[n,r]of Object.entries(e??{}))t[n]=tn(r);Qt=t,sn=on(Qt,`openInNewTab`)}function en(){return{...Qt}}function tn(e){return(e??``).split(`|`).map(e=>e.trim()).filter(Boolean)}function nn(e){return e.join(`|`)}function rn(e){let t={};for(let[n,r]of Object.entries(e))t[n]=nn(r);return t}function an(e){let t={...Qt};for(let[n,r]of Object.entries(e??{}))n in t&&(t[n]=tn(r));return t}function H(e,t,n){return e[t]?.includes(n)??!1}function on(e,t){return e[t]?.[0]??``}var sn=``;function cn(e){sn=e.trim()}function ln(e){let t=sn.split(`+`).filter(Boolean);return t.length!==0&&t.every(t=>t===`ctrl`?e.ctrlKey:t===`alt`?e.altKey:t===`shift`&&e.shiftKey)}function un(e){let t=[];e.ctrlKey&&t.push(`ctrl`),e.altKey&&t.push(`alt`),e.shiftKey&&t.push(`shift`),e.metaKey&&t.push(`meta`);let n=e.key.toLowerCase();return n!==`control`&&n!==`alt`&&n!==`shift`&&n!==`meta`&&t.push(n===` `?`space`:n),t.join(`+`)}function dn(e){return e.split(`+`).filter(Boolean).map(e=>fn[e]??(e.length===1?e.toUpperCase():e.charAt(0).toUpperCase()+e.slice(1))).join(` + `)}function U(e){return(e??[]).filter(Boolean).map(dn).join(` / `)}var fn={arrowleft:`←`,arrowright:`→`,arrowup:`↑`,arrowdown:`↓`,backspace:`Backspace`,delete:`delete`,enter:`Enter`,escape:`Esc`,space:`Space`,tab:`Tab`};function pn(e){return e instanceof HTMLElement?e.isContentEditable||[`INPUT`,`TEXTAREA`,`SELECT`].includes(e.tagName):!1}var mn={open:!1,query:``,mode:`dim`,matchCase:!1,regex:!1},hn={query:``,mode:`dim`,matchCase:!1,regex:!1,currentPath:null};function gn(e,t){if(t.query.length===0)return[];if(!t.regex){let n=t.matchCase?e:e.toLowerCase(),r=yn(t),i=[],a=0;for(;;){let e=n.indexOf(r,a);if(e<0)break;i.push([e,e+r.length]),a=e+Math.max(r.length,1)}return i.length>0?i:null}let n=Sn(t);if(n===null)return null;let r=[];for(let t of e.matchAll(n))t[0].length!==0&&t.index!==void 0&&r.push([t.index,t.index+t[0].length]);return r.length>0?r:null}var _n=`\0`,vn=``;function yn(e){return e.query!==_n&&(_n=e.query,vn=e.query.toLowerCase()),vn}var bn=`\0`,xn=null;function Sn(e){let t=`${e.matchCase?`1`:`0`}\0${e.query}`;if(t===bn)return xn;bn=t;try{xn=new RegExp(e.query,e.matchCase?`g`:`gi`)}catch{xn=null}return xn}function Cn(e,t){return gn(e,t)!==null}var wn=[{kind:`image`,label:`images`},{kind:`video`,label:`videos`},{kind:`document`,label:`documents`},{kind:`audio`,label:`audio`},{kind:`design`,label:`design_files`}],Tn={image:new Set([`.jpg`,`.jpeg`,`.png`,`.gif`,`.webp`,`.bmp`,`.avif`,`.heic`,`.heif`,`.tif`,`.tiff`,`.svg`,`.ico`,`.tga`,`.dds`,`.hdr`,`.exr`,`.pcx`,`.dib`,`.jxl`,`.jpe`,`.jfif`,`.apng`]),video:new Set([`.mp4`,`.m4v`,`.mov`,`.wmv`,`.avi`,`.mkv`,`.webm`,`.mpg`,`.mpeg`,`.3gp`,`.3g2`,`.ts`,`.m2ts`,`.mts`,`.flv`,`.ogv`,`.asf`,`.vob`,`.rm`,`.rmvb`]),document:new Set([`.pdf`,`.xps`,`.oxps`,`.doc`,`.docx`,`.xls`,`.xlsx`,`.ppt`,`.pptx`,`.odt`,`.ods`,`.odp`]),audio:new Set([`.mp3`,`.m4a`,`.aac`,`.flac`,`.wav`,`.ogg`,`.oga`,`.opus`,`.wma`]),design:new Set([`.psd`,`.psb`,`.ai`,`.eps`])};function En(e){let t=On(e);for(let{kind:e}of wn)if(Tn[e].has(t))return e;return null}function Dn(e){return En(e)!==null}function On(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t).toLowerCase():``}var kn=(0,R.createContext)({places:{},useIcons:!1}),An=kn.Provider;function jn(){return(0,R.useContext)(kn)}function Mn(e,t){return e.places[i(t)]}function Nn(e,t,n){return Mn(e,t)?.name||n}var W=w(),Pn=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M3 10.5 12 3l9 7.5`}),(0,W.jsx)(`path`,{d:`M5.5 9.5V21h13V9.5`}),(0,W.jsx)(`path`,{d:`M9.5 21v-6h5v6`})]}),Fn=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2.5h7.5A2.5 2.5 0 0 1 21 10v7.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z`})}),In=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M6 3h8l4 4v14H6z`}),(0,W.jsx)(`path`,{d:`M14 3v4h4`})]}),Ln=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:7,rx:2,width:18,x:3,y:5}),(0,W.jsx)(`rect`,{height:7,rx:2,width:18,x:3,y:12}),(0,W.jsx)(`path`,{d:`M7 8.5h.01M7 15.5h.01`})]}),Rn=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`circle`,{cx:11,cy:11,r:7}),(0,W.jsx)(`path`,{d:`m20 20-3.5-3.5`})]}),zn=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M12 19V5`}),(0,W.jsx)(`path`,{d:`m5 12 7-7 7 7`})]}),Bn=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M20 11a8 8 0 1 0-2.3 5.7`}),(0,W.jsx)(`path`,{d:`M20 4v7h-7`})]}),Vn=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M12 5v14`}),(0,W.jsx)(`path`,{d:`M5 12h14`})]}),Hn=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M19 12H5`}),(0,W.jsx)(`path`,{d:`m12 19-7-7 7-7`})]}),Un=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M5 12h14`}),(0,W.jsx)(`path`,{d:`m12 5 7 7-7 7`})]}),Wn=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`currentColor`,...e,children:(0,W.jsx)(`path`,{d:`M9.2 4.6 19.8 12 9.2 19.4z`})}),Gn=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`circle`,{cx:12,cy:12,r:3.2}),(0,W.jsx)(`path`,{d:`M19.5 13.6a7.6 7.6 0 0 0 0-3.2l1.7-1.3-1.9-3.3-2 .8a7.6 7.6 0 0 0-2.8-1.6L14.2 3h-3.8l-.3 2a7.6 7.6 0 0 0-2.8 1.6l-2-.8-1.9 3.3 1.7 1.3a7.6 7.6 0 0 0 0 3.2l-1.7 1.3 1.9 3.3 2-.8a7.6 7.6 0 0 0 2.8 1.6l.3 2h3.8l.3-2a7.6 7.6 0 0 0 2.8-1.6l2 .8 1.9-3.3z`})]}),Kn=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M9 3h6l-1 6 3 3H7l3-3z`}),(0,W.jsx)(`path`,{d:`M12 12v8`})]}),qn=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M8.5 6h11M8.5 12h11M8.5 18h11`}),(0,W.jsx)(`path`,{d:`M4 6h.01M4 12h.01M4 18h.01`})]}),Jn=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:3.5,y:3.5,width:7,height:7,rx:1.5}),(0,W.jsx)(`rect`,{x:13.5,y:3.5,width:7,height:7,rx:1.5}),(0,W.jsx)(`rect`,{x:3.5,y:13.5,width:7,height:7,rx:1.5}),(0,W.jsx)(`rect`,{x:13.5,y:13.5,width:7,height:7,rx:1.5})]}),Yn=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`circle`,{cx:12,cy:12,r:8.5}),(0,W.jsx)(`path`,{d:`M12 7.6V12l3.1 2`})]}),Xn=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:3.2,y:5,width:17.6,height:14,rx:2.4}),(0,W.jsx)(`path`,{d:`M8.4 9.8h5a3.1 3.1 0 0 1 0 6.2H8.2`}),(0,W.jsx)(`path`,{d:`M10.4 7.5 7.8 9.8l2.6 2.3`})]}),Zn=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`M3 12h3.8l2.3-5.5 3.8 11 2.3-5.5H21`})}),Qn=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M4 7h16`}),(0,W.jsx)(`path`,{d:`M9 7V4.5h6V7`}),(0,W.jsx)(`path`,{d:`M6.5 7l1 13h9l1-13`}),(0,W.jsx)(`path`,{d:`M10 11v6M14 11v6`})]}),$n=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`m5 12.5 4.5 4.5L19 6.5`})}),er=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`m6 6 12 12M18 6 6 18`})}),tr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 128 128`,...e,children:[(0,W.jsxs)(`defs`,{children:[(0,W.jsxs)(`linearGradient`,{id:`yafm-icon-bg`,x1:0,x2:1,y1:0,y2:1,children:[(0,W.jsx)(`stop`,{offset:0,stopColor:`#4a7bf7`}),(0,W.jsx)(`stop`,{offset:1,stopColor:`#8b5cf6`})]}),(0,W.jsxs)(`linearGradient`,{id:`yafm-icon-line`,x1:0,x2:1,y1:0,y2:0,children:[(0,W.jsx)(`stop`,{offset:0,stopColor:`#6366f1`}),(0,W.jsx)(`stop`,{offset:1,stopColor:`#8b5cf6`})]})]}),(0,W.jsx)(`rect`,{fill:`url(#yafm-icon-bg)`,height:128,rx:30,width:128}),(0,W.jsx)(`path`,{d:`M34 46a9 9 0 0 1 9-9h18a9 9 0 0 1 9 9v6H34z`,fill:`#dbeafe`,opacity:.9}),(0,W.jsx)(`rect`,{fill:`#f8fafc`,height:44,rx:12,width:68,x:30,y:52}),(0,W.jsx)(`rect`,{fill:`url(#yafm-icon-line)`,height:7,rx:3.5,width:32,x:43,y:70})]}),nr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M6 3h9l4 4v14H6z`}),(0,W.jsx)(`path`,{d:`M15 3v4h4`}),(0,W.jsx)(`path`,{d:`M9 12h7M9 15h7M9 18h4`})]}),rr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`m8 8-4 4 4 4`}),(0,W.jsx)(`path`,{d:`m16 8 4 4-4 4`}),(0,W.jsx)(`path`,{d:`m13 5-2 14`})]}),G=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:16,rx:2.5,width:18,x:3,y:4}),(0,W.jsx)(`circle`,{cx:8.5,cy:9.5,r:1.4}),(0,W.jsx)(`path`,{d:`m4 17 5-5 4 4 3-3 4 4`})]}),K=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:14,rx:2.5,width:14,x:3,y:5}),(0,W.jsx)(`path`,{d:`m17 10 4-2.5v9L17 14z`})]}),ir=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M9 17V6l10-2v10`}),(0,W.jsx)(`circle`,{cx:6.5,cy:17.5,r:2.5}),(0,W.jsx)(`circle`,{cx:16.5,cy:15.5,r:2.5})]}),ar=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:16,rx:2.5,width:16,x:4,y:4}),(0,W.jsx)(`path`,{d:`M12 4v3M12 10v2M12 15v2`})]}),or=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M6 3h9l4 4v14H6z`}),(0,W.jsx)(`path`,{d:`M15 3v4h4`}),(0,W.jsx)(`path`,{d:`M9 17v-5h1.5a1.5 1.5 0 0 1 0 3H9`})]}),q=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:16,rx:3,width:16,x:4,y:4}),(0,W.jsx)(`path`,{d:`m9 9 3 3-3 3M14 15h3`})]}),sr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M6 20 12 4l6 16`}),(0,W.jsx)(`path`,{d:`M8.5 14h7`})]}),J=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`ellipse`,{cx:12,cy:6.5,rx:7,ry:2.8}),(0,W.jsx)(`path`,{d:`M5 6.5v5c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8v-5`}),(0,W.jsx)(`path`,{d:`M5 11.5v5c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8v-5`})]}),cr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M6 3h8l4 4v14H6z`}),(0,W.jsx)(`path`,{d:`M9 12h6M9 15h6`})]}),lr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:16,rx:2.5,width:16,x:4,y:4}),(0,W.jsx)(`path`,{d:`M4 9h16M4 15h16M10 4v16`})]}),ur=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:11,rx:2,width:16,x:4,y:4}),(0,W.jsx)(`path`,{d:`M12 15v4M8.5 21l3.5-3 3.5 3`})]}),dr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M6 3h9l4 4v14H6z`}),(0,W.jsx)(`path`,{d:`M15 3v4h4`}),(0,W.jsx)(`path`,{d:`M9 12h6M9 15h6M9 18h3`})]}),fr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:7,rx:1.6,width:7,x:3.5,y:3.5}),(0,W.jsx)(`rect`,{height:7,rx:1.6,width:7,x:13.5,y:3.5}),(0,W.jsx)(`rect`,{height:7,rx:1.6,width:7,x:3.5,y:13.5}),(0,W.jsx)(`rect`,{height:7,rx:1.6,width:7,x:13.5,y:13.5})]}),pr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M4 20h4L20 8l-4-4L4 16z`}),(0,W.jsx)(`path`,{d:`m14 6 4 4`})]}),mr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:3.5,y:4,width:17,height:11.5,rx:2}),(0,W.jsx)(`path`,{d:`M8.5 20h7M12 15.5V20`})]}),hr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2.5h7.5A2.5 2.5 0 0 1 21 10v7.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z`}),(0,W.jsx)(`path`,{d:`M8 12.5h8M8 15.5h5`})]}),gr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M12 4v10`}),(0,W.jsx)(`path`,{d:`m8 10.5 4 4 4-4`}),(0,W.jsx)(`path`,{d:`M4.5 19.5h15`})]}),_r=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:16,rx:2.5,width:18,x:3,y:4}),(0,W.jsx)(`circle`,{cx:8.5,cy:9.5,r:1.4}),(0,W.jsx)(`path`,{d:`m4 17 5-5 4 4 3-3 4 4`})]}),vr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M9 17V6l10-2v10`}),(0,W.jsx)(`circle`,{cx:6.5,cy:17.5,r:2.5}),(0,W.jsx)(`circle`,{cx:16.5,cy:15.5,r:2.5})]}),yr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:14,rx:2.5,width:14,x:3,y:5}),(0,W.jsx)(`path`,{d:`m17 10 4-2.5v9L17 14z`})]}),br=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z`})}),xr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M4 5.5c2.5-1.1 5.2-.9 8 1v14c-2.8-1.9-5.5-2.1-8-1z`}),(0,W.jsx)(`path`,{d:`M20 5.5c-2.5-1.1-5.2-.9-8 1v14c2.8-1.9 5.5-2.1 8-1z`})]}),Sr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:3.5,y:7.5,width:17,height:12,rx:2}),(0,W.jsx)(`path`,{d:`M9 7.5V5.8C9 4.8 9.8 4 10.8 4h2.4c1 0 1.8.8 1.8 1.8v1.7`}),(0,W.jsx)(`path`,{d:`M3.5 12.5c2.6 1.2 5.4 1.8 8.5 1.8s5.9-.6 8.5-1.8`})]}),Cr=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z`})}),wr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M7.5 8h9A4.5 4.5 0 0 1 21 12.5v.6a3.4 3.4 0 0 1-5.9 2.3L13.6 14h-3.2l-1.5 1.4A3.4 3.4 0 0 1 3 13.1v-.6A4.5 4.5 0 0 1 7.5 8z`}),(0,W.jsx)(`path`,{d:`M7.5 10.8v2.4M6.3 12h2.4`}),(0,W.jsx)(`circle`,{cx:16,cy:11.4,r:.7,fill:`currentColor`,stroke:`none`}),(0,W.jsx)(`circle`,{cx:17.6,cy:13,r:.7,fill:`currentColor`,stroke:`none`})]}),Tr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M4 8.5A1.5 1.5 0 0 1 5.5 7h2.1l1.2-2h6.4l1.2 2h2.1A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z`}),(0,W.jsx)(`circle`,{cx:12,cy:12.8,r:3.2})]}),Er=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:3.5,y:4.5,width:17,height:15,rx:2}),(0,W.jsx)(`path`,{d:`m7.2 9.8 2.6 2.4-2.6 2.4M12.8 15h4`})]}),Dr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:4,y:4,width:16,height:6.4,rx:1.4}),(0,W.jsx)(`rect`,{x:4,y:13.6,width:16,height:6.4,rx:1.4}),(0,W.jsx)(`path`,{d:`M7.6 7.2h.01M7.6 16.8h.01`})]}),Or=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`m12 3 8 4.3v9.4L12 21l-8-4.3V7.3z`}),(0,W.jsx)(`path`,{d:`m4 7.3 8 4.4 8-4.4M12 11.7V21`})]}),kr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`circle`,{cx:12,cy:12,r:8.5}),(0,W.jsx)(`path`,{d:`M3.5 12h17`}),(0,W.jsx)(`path`,{d:`M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.2-3.6-8.5S9.6 5.9 12 3.5z`})]}),Ar=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`M12 20.3S4 15.6 4 10.6a4.3 4.3 0 0 1 8-2.2 4.3 4.3 0 0 1 8 2.2c0 5-8 9.7-8 9.7z`})}),jr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z`}),(0,W.jsx)(`path`,{d:`M8.5 10.5h7`})]}),Mr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,...e,children:[(0,W.jsx)(`rect`,{x:2.5,y:4.5,width:19,height:15,rx:2.5,fill:`none`,stroke:`currentColor`,strokeWidth:1.6}),(0,W.jsx)(`text`,{x:12,y:15.6,textAnchor:`middle`,fontFamily:`Segoe UI, Arial, sans-serif`,fontSize:8.5,fontWeight:700,fill:`currentColor`,stroke:`none`,children:`Aa
    `})]}),Nr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:8,y:8,width:12,height:12,rx:2}),(0,W.jsx)(`path`,{d:`M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2`})]}),Y=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`circle`,{cx:6,cy:6,r:2.5}),(0,W.jsx)(`circle`,{cx:6,cy:18,r:2.5}),(0,W.jsx)(`path`,{d:`M8 7.5 20 17M8 16.5 20 7`})]}),Pr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M9 4h6l1 2h3v14H5V6h3z`}),(0,W.jsx)(`path`,{d:`M9 12h6M9 16h6`})]}),Fr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M12 16V4`}),(0,W.jsx)(`path`,{d:`m7 9 5-5 5 5`}),(0,W.jsx)(`path`,{d:`M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5`})]}),Ir=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`M8 5.5v13l10-6.5z`})}),Lr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:3,y:4,width:18,height:16,rx:2}),(0,W.jsx)(`path`,{d:`M12 4v16`})]}),Rr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:3,y:4,width:18,height:16,rx:2}),(0,W.jsx)(`path`,{d:`M15 4v16`})]}),zr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`currentColor`,...e,children:[(0,W.jsx)(`circle`,{cx:5,cy:12,r:1.6}),(0,W.jsx)(`circle`,{cx:12,cy:12,r:1.6}),(0,W.jsx)(`circle`,{cx:19,cy:12,r:1.6})]}),Br=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{height:10,rx:2,width:14,x:5,y:10}),(0,W.jsx)(`path`,{d:`M8 10V7a4 4 0 0 1 8 0v3`}),(0,W.jsx)(`path`,{d:`M12 14v2`})]}),Vr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M10 13a5 5 0 0 0 7.07 0l2.12-2.12a5 5 0 0 0-7.07-7.07L11 4.93`}),(0,W.jsx)(`path`,{d:`M14 11a5 5 0 0 0-7.07 0L4.81 13.12a5 5 0 0 0 7.07 7.07L13 19.07`})]}),Hr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z`}),(0,W.jsx)(`circle`,{cx:12,cy:12,r:3})]}),Ur=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M10.6 5.2A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 3.9`}),(0,W.jsx)(`path`,{d:`M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7c1.9 0 3.6-.6 5.1-1.5`}),(0,W.jsx)(`path`,{d:`M9.9 9.9a3 3 0 0 0 4.2 4.2`}),(0,W.jsx)(`path`,{d:`m3 3 18 18`})]}),Wr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.83-.44-1.12-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h1.99c3.05 0 5.56-2.5 5.56-5.55C21.97 6.01 17.46 2 12 2z`}),(0,W.jsx)(`path`,{d:`M13.5 6.5h.01M17.5 10.5h.01M8.5 7.5h.01M6.5 12.5h.01`})]}),Gr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M20.5 13.3 11.2 4H4v7.2l9.3 9.3a1.4 1.4 0 0 0 2 0l5.2-5.2a1.4 1.4 0 0 0 0-2z`}),(0,W.jsx)(`path`,{d:`M8.2 8.2h.01`})]}),Kr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:2.5,y:5.5,width:19,height:13,rx:2.2}),(0,W.jsx)(`path`,{d:`M6.5 9.5h.01M10 9.5h.01M13.5 9.5h.01M17 9.5h.01M6.5 13h.01M17 13h.01M9 13.5h6`})]}),X=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`rect`,{x:3.5,y:3.5,width:17,height:17,rx:4.5}),(0,W.jsx)(`path`,{d:`m12 7.2 1.5 3.3 3.3 1.5-3.3 1.5-1.5 3.3-1.5-3.3L7.2 12l3.3-1.5z`})]}),qr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M4 7h16`}),(0,W.jsx)(`path`,{d:`M9.5 7V5.2c0-.7.5-1.2 1.2-1.2h2.6c.7 0 1.2.5 1.2 1.2V7`}),(0,W.jsx)(`path`,{d:`m6.6 7 .9 12a1.6 1.6 0 0 0 1.6 1.5h5.8a1.6 1.6 0 0 0 1.6-1.5l.9-12`}),(0,W.jsx)(`path`,{d:`m10.2 11.2 3.6 3.6M13.8 11.2l-3.6 3.6`})]}),Jr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`path`,{d:`M8.5 20.5H20.5`}),(0,W.jsx)(`path`,{d:`m14.2 4.1 5.7 5.7a1.5 1.5 0 0 1 0 2.1l-6.3 6.3a1.5 1.5 0 0 1-2.1 0l-5.7-5.7a1.5 1.5 0 0 1 0-2.1l6.3-6.3a1.5 1.5 0 0 1 2.1 0z`}),(0,W.jsx)(`path`,{d:`m9.9 7.8 6.6 6.6`})]}),Yr=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,W.jsx)(`circle`,{cx:6,cy:5,r:2.2}),(0,W.jsx)(`circle`,{cx:6,cy:19,r:2.2}),(0,W.jsx)(`circle`,{cx:18,cy:7,r:2.2}),(0,W.jsx)(`path`,{d:`M6 7.2v9.6`}),(0,W.jsx)(`path`,{d:`M18 9.2v.8a4 4 0 0 1-4 4H6`})]});function Z(e,t){return({size:n=t,...r})=>(0,W.jsx)(e,{"aria-hidden":!0,height:n,width:n,...r})}var Xr=Z(Pn,18),Zr=Z(Fn,18),Qr=Z(In,18),$r=Z(Ln,18),ei=Z(Rn,16),ti=Z(zn,16),ni=Z(Bn,16),ri=Z(Vn,16),ii=Z(Hn,16),ai=Z(Un,16),oi=Z(Wn,12),si=Z(Gn,18),ci=Z(Kn,14),li=Z(qn,14),ui=Z(Jn,14),di=Z(Yr,14),fi=Z(Yn,18),pi=Z(Xn,16),Q=Z(Zn,18),mi=Z(Qn,18),hi=Z($n,14),gi=Z(er,14),_i=Z(Hr,14),vi=Z(Ur,14),yi=Z(tr,18),bi=Z(nr,18),xi=Z(rr,18),Si=Z(G,18),Ci=Z(K,18),wi=Z(ir,18),Ti=Z(ar,18),Ei=Z(or,18),Di=Z(q,18),Oi=Z(sr,18),ki=Z(J,18),Ai=Z(cr,18),ji=Z(lr,18),Mi=Z(ur,18),Ni=Z(dr,18),Pi=Z(fr,18),Fi=Z(pr,16),Ii=Z(mr,18),Li=Z(hr,18),Ri=Z(gr,18),zi=Z(_r,18),Bi=Z(vr,18),Vi=Z(yr,18),Hi=Z(br,18),Ui=Z(xr,18),Wi=Z(Sr,18),Gi=Z(Cr,18),Ki=Z(wr,18),qi=Z(Tr,18),Ji=Z(Er,18),Yi=Z(Dr,18),Xi=Z(Or,18),Zi=Z(kr,18),Qi=Z(Ar,18),$i=Z(jr,14),ea=Z(Mr,14),ta=Z(Nr,16),na=Z(Y,16),ra=Z(Pr,16),ia=Z(Fr,16),aa=Z(Ir,16),oa=Z(Lr,16),sa=Z(Rr,16),ca=Z(zr,16),la=Z(Br,14),ua=Z(Wr,18),da=Z(Gr,18),fa=Z(Kr,18),pa=Z(X,18),ma=Z(qr,18),ha=Z(Jr,18),ga=Z(Vr,14),_a={file:Qr,folder:Zr,text:bi,code:xi,image:Si,video:Ci,audio:wi,archive:Ti,pdf:Ei,executable:Di,font:Oi,database:ki,config:Ai,spreadsheet:ji,presentation:Mi,document:Ni},va={".png":`image`,".jpg":`image`,".jpeg":`image`,".gif":`image`,".webp":`image`,".bmp":`image`,".svg":`image`,".ico":`image`,".avif":`image`,".tif":`image`,".tiff":`image`,".mp4":`video`,".mkv":`video`,".avi":`video`,".mov":`video`,".webm":`video`,".wmv":`video`,".flv":`video`,".m4v":`video`,".mpg":`video`,".mpeg":`video`,".mp3":`audio`,".flac":`audio`,".wav":`audio`,".ogg":`audio`,".m4a":`audio`,".aac":`audio`,".wma":`audio`,".opus":`audio`,".zip":`archive`,".rar":`archive`,".7z":`archive`,".tar":`archive`,".gz":`archive`,".bz2":`archive`,".xz":`archive`,".zst":`archive`,".iso":`archive`,".cs":`code`,".js":`code`,".mjs":`code`,".ts":`code`,".tsx":`code`,".jsx":`code`,".py":`code`,".java":`code`,".kt":`code`,".rs":`code`,".go":`code`,".c":`code`,".h":`code`,".cpp":`code`,".hpp":`code`,".csproj":`code`,".sln":`code`,".json":`code`,".xml":`code`,".yml":`code`,".yaml":`code`,".toml":`code`,".sh":`code`,".ps1":`code`,".bat":`code`,".cmd":`code`,".lua":`code`,".html":`code`,".css":`code`,".scss":`code`,".txt":`text`,".md":`text`,".log":`text`,".rtf":`document`,".pdf":`pdf`,".doc":`document`,".docx":`document`,".odt":`document`,".pages":`document`,".xls":`spreadsheet`,".xlsx":`spreadsheet`,".csv":`spreadsheet`,".ods":`spreadsheet`,".ppt":`presentation`,".pptx":`presentation`,".odp":`presentation`,".exe":`executable`,".msi":`executable`,".com":`executable`,".appimage":`executable`,".dll":`executable`,".lnk":`executable`,".ttf":`font`,".otf":`font`,".woff":`font`,".woff2":`font`,".db":`database`,".sqlite":`database`,".sqlite3":`database`,".mdb":`database`,".ini":`config`,".cfg":`config`,".conf":`config`,".env":`config`,".properties":`config`};function ya(e){let t=e.lastIndexOf(`.`);return t>0?va[e.slice(t).toLowerCase()]??`file`:`file`}function ba({name:e,size:t}){let n=_a[e??`file`]??Qr;return(0,W.jsx)(n,{size:t})}var xa={file:`file`,folder:`folder`,text:`text_file`,code:`source_file`,image:`image`,video:`video_2`,audio:`audio`,archive:`archive`,pdf:`pdf`,executable:`application`,font:`font`,database:`database`,config:`configuration`,spreadsheet:`spreadsheet`,presentation:`presentation`,document:`document`};function Sa(e,t,n,r){let i=e.toLowerCase();if(i.endsWith(`.lnk`))return r(`shortcut`);if(i.endsWith(`.url`)||i.endsWith(`.website`))return r(`internet_shortcut`);if(n!=null)return r(t?`folder_link`:`symbolic_link`);if(t)return r(`folder`);let a=e.lastIndexOf(`.`),o=a>0&&a<e.length-1?e.slice(a+1).toUpperCase():``,s=r(xa[ya(e)]??`file`);return o.length>0?`${o} ${s}`:r(`file`)}var Ca=Date.now(),wa=new Set,Ta=null,Ea=()=>{Ca=Date.now();for(let e of wa)e()};function Da(e){return wa.add(e),Ta===null&&(Ta=window.setInterval(Ea,1e3)),()=>{wa.delete(e),wa.size===0&&Ta!==null&&(window.clearInterval(Ta),Ta=null)}}function Oa(){return Ca}function ka({value:e}){let t=(0,R.useSyncExternalStore)(Da,Oa);return(0,W.jsx)(W.Fragment,{children:o(e,t)})}var Aa=new Map,ja=new Map,Ma=0;function Na(){try{let e=new URLSearchParams(window.location.search).get(`state`);if(!e)return;let t=e.replace(/-/g,`+`).replace(/_/g,`/`),n=Uint8Array.from(atob(t),e=>e.charCodeAt(0)),r=JSON.parse(new TextDecoder().decode(n));for(let[e,t]of Object.entries(r))typeof t==`string`&&Aa.set(e,t)}catch{}}function Pa(e){return D.available?Aa.get(e)??null:localStorage.getItem(e)}function Fa(e,t){D.available?(Aa.set(e,t),ja.set(e,t),window.clearTimeout(Ma),Ma=window.setTimeout(Ia,200)):localStorage.setItem(e,t)}function Ia(){if(Ma=0,ja.size===0)return;let e=Object.fromEntries(ja);ja.clear(),D.request(`ui.state.set`,{entries:e}).catch(()=>void 0)}function La(){if(ja.size===0)return;let e=Object.fromEntries(ja);ja.clear(),D.request(`ui.state.set`,{entries:e}).catch(()=>void 0)}function Ra(e,t){let n=Pa(e);if(n===null||n===``)return t;let r=Number(n);return Number.isFinite(r)?r:t}function za(e,t){Fa(e,String(t))}function Ba(e){try{return JSON.parse(Pa(e)??`null`)}catch{return null}}function Va(e,t){Fa(e,JSON.stringify(t))}async function Ha(e,t,n){return D.available?(await D.request(`pick.open`,{mode:e,extensions:t,initial:n},2147483647))?.paths[0]??null:null}function Ua(e){return Ha(`folder`,[],e??``)}function Wa(e){return Ha(`file`,e??[],``)}var Ga=null,Ka=null;function qa(e){Ga=e}function Ja(e){return Ga?Ga(e):Promise.resolve()}function Ya(e){Ka=e}function Xa(e,t=!1){return Ka?Ka(e,t):Promise.resolve(null)}async function Za(e,t){if(!D.available)return{ok:!1,error:`Git is unavailable in the browser preview.`};try{return await D.request(t?`git.unstage`:`git.stage`,{paths:e})}catch(e){return{ok:!1,error:e instanceof Error?e.message:String(e)}}}async function Qa(e,t=0,n=50){if(!D.available)throw Error(`Git is unavailable in the browser preview.`);return await D.request(`git.log`,{path:e,skip:t,limit:n})}var $a=[{extension:`.txt`,label:`text_file`},{extension:`.md`,label:`markdown_file`},{extension:`.json`,label:`json_file`},{extension:`.html`,label:`html_file`},{extension:`.css`,label:`css_file`},{extension:`.js`,label:`java_script_file`},{extension:`.ts`,label:`type_script_file`},{extension:`.cs`,label:`c_file`},{extension:`.py`,label:`python_file`},{extension:`.bat`,label:`batch_file`},{extension:`.ps1`,label:`power_shell_file`},{extension:`.csv`,label:`csv_file`},{extension:`.xml`,label:`xml_file`},{extension:`.yml`,label:`yaml_file`}],eo=null,to=0,no=new Set;function ro(){to+=1;for(let e of no)e()}function io(e){return no.add(e),()=>no.delete(e)}function ao(){return to}function oo(e){eo=e,ro()}function so(){return(0,R.useSyncExternalStore)(io,ao,ao),eo}var co=f(),lo=T`
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
    background: rgba(var(--bg-rgb), var(--panel-alpha));
    backdrop-filter: var(--panel-blur);
    -webkit-backdrop-filter: var(--panel-blur);
    box-shadow: var(--shadow-panel);
`;function uo({x:e,y:t,items:n,quick:r=[],onClose:i}){let[a,o]=(0,R.useState)([]),s=(0,R.useRef)(void 0);if((0,R.useEffect)(()=>{let e=e=>e instanceof Element&&e.closest(`[data-yafm-menu]`)!==null,t=t=>{e(t.target)||i()},n=e=>{e.key===`Escape`&&i()},r=()=>i(),a=t=>{e(t.target)||i()};return window.addEventListener(`pointerdown`,t),window.addEventListener(`keydown`,n),window.addEventListener(`blur`,r),window.addEventListener(`resize`,r),window.addEventListener(`scroll`,a,!0),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`keydown`,n),window.removeEventListener(`blur`,r),window.removeEventListener(`resize`,r),window.removeEventListener(`scroll`,a,!0)}},[i]),(0,R.useEffect)(()=>()=>window.clearTimeout(s.current),[]),n.length===0&&r.length===0)return null;let c=Math.max(8,Math.min(e,window.innerWidth-280)),l=Math.max(8,Math.min(t,window.innerHeight-(n.length*32+76))),u=()=>window.clearTimeout(s.current),d=e=>{u(),s.current=window.setTimeout(()=>o(t=>t.slice(0,e)),180)},f=(e,t,n)=>{u();let r=e.currentTarget.getBoundingClientRect(),i=r.right+248>window.innerWidth?Math.max(8,r.left-248):r.right+4,a=Math.min(320,t.length*30+16),s=Math.max(8,Math.min(r.top,window.innerHeight-a-8));o(e=>[...e.slice(0,n),{items:t,left:i,top:s}])},p=e=>{i(),e.onSelect()},m=(e,t)=>{let n=[],r;return e.forEach((e,i)=>{e.group&&e.group!==r&&(n.length>0&&n.push((0,W.jsx)(xo,{},`group-rule-${i}`)),n.push((0,W.jsx)(bo,{children:e.group},`group-${i}`)),r=e.group),e.separatorBefore&&n.length>0&&n.push((0,W.jsx)(xo,{},`rule-${i}`));let a=(e.children?.length??0)>0;n.push((0,W.jsxs)(_o,{$danger:e.danger,$depth:e.depth,"data-shortcut":e.shortcut,disabled:e.disabled,onClick:n=>{a?f(n,e.children,t):p(e)},onPointerEnter:a?n=>f(n,e.children,t):void 0,onPointerLeave:a?()=>d(t):void 0,role:`menuitem`,title:e.tooltip??e.label,type:`button`,children:[(0,W.jsx)(vo,{children:e.loading?(0,W.jsx)(So,{}):e.icon}),(0,W.jsx)(yo,{children:e.label}),a?(0,W.jsx)(oi,{size:12}):e.checked&&(0,W.jsx)(hi,{size:12})]},`${e.label}-${i}`))}),n};return(0,co.createPortal)((0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(fo,{"data-yafm-menu":!0,onContextMenu:e=>e.preventDefault(),onPointerLeave:()=>d(0),role:`menu`,style:{left:c,top:l,maxHeight:Math.max(160,window.innerHeight-l-8)},children:[r.length>0&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(po,{children:r.map((e,t)=>(0,W.jsxs)(mo,{$danger:e.danger,"data-shortcut":e.shortcut,disabled:e.disabled,onClick:()=>p(e),title:e.label,type:`button`,children:[(0,W.jsx)(ho,{children:e.icon}),(0,W.jsx)(go,{children:e.label})]},`${e.label}-${t}`))}),(0,W.jsx)(xo,{})]}),m(n,0)]}),a.map((e,t)=>(0,W.jsx)(fo,{"data-yafm-menu":!0,onPointerEnter:u,onPointerLeave:()=>d(t),role:`menu`,style:{left:e.left,minWidth:240,top:e.top,maxHeight:Math.max(160,window.innerHeight-e.top-8)},children:m(e.items,t+1)},`${t}-${e.left}-${e.top}`))]}),document.body)}var fo=A.div`
    position: fixed;
    z-index: 5000;
    display: flex;
    flex-direction: column;
    min-width: 280px;
    max-height: calc(100vh - 16px);
    overflow-y: auto;
    padding: 6px;
    ${lo}
    ${Ue}
    transform-origin: top left;
`,po=A.div`
    display: flex;
    gap: 2px;
    padding: 3px;
`,mo=A.button`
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
`,ho=A.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
`,go=A.span`
    max-width: 66px;
    overflow: hidden;
    font-size: 10px;
    line-height: 1.2;
    text-overflow: ellipsis;
    white-space: nowrap;
`,_o=A.button`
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
`,vo=A.span`
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: var(--text-muted);

    img {
        display: block;
    }
`,yo=A.span`
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,bo=A.div`
    padding: 7px 10px 3px;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--text-muted);
`,xo=A.span`
    display: block;
    height: 1px;
    margin: 4px 8px;
    background: var(--border-color);
`,So=A.span`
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
`;function Co({menu:e,directory:t,target:n,shortcuts:r,canPaste:a=!1,onClose:o,onOpen:s,onOpenFile:c,onSelectEntry:l,onOpenExternally:u,onRename:d,onDelete:f,onCopy:p,onPaste:m,onCreateFolder:h,onCreateFile:g,creationOnly:_=!1,onRefresh:b,onAddToTray:x,onAddFavorite:C,onRemoveFavorite:w,favoritePaths:ee,onExtractArchive:T,onOpenAsArchive:D,onAddToStartMenu:O,allowCompression:te=!1,platform:k,onCompressTo:ne,onArchiveCreated:A,gitEntries:re,onGitChanged:ie}){let j=E(),ae=so(),M=y(t),oe=k===`windows`,[se,ce]=(0,R.useState)({verbs:[],safe:!0,loading:!1}),[le,ue]=(0,R.useState)({recommended:[],other:[],loading:!1}),[de,fe]=(0,R.useState)(null),pe=(0,R.useRef)(0),me=(0,R.useRef)(0),N=e?.paths.length===1,he=e?.background?t?[t]:[]:e?.paths??[],ge=e?.background?t||null:N&&n?.isDirectory?n.path:null;if((0,R.useEffect)(()=>{if(!e){ce({verbs:[],safe:!0,loading:!1}),ue({recommended:[],other:[],loading:!1});return}let t=++pe.current;ce({verbs:[],safe:!0,loading:oe&&he.length>0&&!M}),oe&&he.length>0&&!M&&Gt(he).then(e=>{pe.current===t&&ce({...e,loading:!1})},()=>{pe.current===t&&ce({verbs:[],safe:!0,loading:!1})});let r=++me.current;!M&&N&&n&&oe?(ue({recommended:[],other:[],loading:!0}),Vt(n.path).then(e=>{me.current===r&&ue({...e,loading:!1})},()=>{me.current===r&&ue({recommended:[],other:[],loading:!1})})):ue({recommended:[],other:[],loading:!1})},[e,N,n?.path,n?.isDirectory,he.length,M]),(0,R.useEffect)(()=>{if(!e||M||!ge){fe(null);return}let t=!0;return Mt(ge).then(e=>{t&&fe(e)},()=>{t&&fe(null)}),()=>{t=!1}},[e,ge,M]),!e)return null;let P=[],F=[],_e=new Set((ee??[]).map(i)),ve=e.background?t?[t]:[]:e.paths,ye=ve.length>0&&ve.every(e=>_e.has(i(e))),be=()=>n?xe(n.path,n.isDirectory):`Archive`,xe=(e,t)=>{let n=v(e);if(t)return n||`Archive`;let r=n.lastIndexOf(`.`);return r>0?n.slice(0,r):n||`Archive`},Se=async(e,n=be())=>{let r=await qt(e,{directory:t,name:n,format:`zip`,level:5});r.ok&&r.path?A?.(r.path,!0):Ja(r.error??j(`could_not_create_the_archive`))},Ce=async e=>{try{await navigator.clipboard.writeText(e.join(`
`))}catch{}},we=new Map(Object.entries(re??{}).map(([e,t])=>[e.toLowerCase(),t])),Te=e=>we.get(v(e).toLowerCase())??null,I=async(e,t)=>{let n=await Za(e,t);n.ok?ie?.():Ja(n.error??j(`git_index_change_failed`))},Ee=async()=>{if(!ge||de===null)return;let e=await Nt(ge,!de);e.ok?(fe(e.enabled),b?.()):Ja(e.error??j(`could_not_change_the_case_sensitivity`))},De=async(e,t,n,r,i=!1)=>{let a=n.replace(/[\\/]+$/,``),o=await Pt(e,t,`${a}\\${r}`);if(!i&&!o.ok&&/exist/i.test(o.error??``))for(let n=1;n<=9&&(o=await Pt(e,t,`${a}\\${To(r,n)}`),!o.ok&&/exist/i.test(o.error??``));n++);o.ok?b?.():Ja(o.error??j(`could_not_create_the_link`))},Oe=async e=>{if(!n)return;let r=await Ua(t);r&&await De(e,n.path,r,v(n.path),e.endsWith(`-copy`))},ke=async e=>{let n=ae?.paths??[];for(let r of n){let n=e===`symbolic-file`&&r.isDirectory?`symbolic-folder`:e===`symbolic-folder`&&!r.isDirectory?`symbolic-file`:e;if(n===`hard`&&r.isDirectory)continue;let a=n===`smart-copy`||n===`smart-mirror`||n===`multi-version-smart-copy`||n===`hard-copy`||n===`symbolic-copy`;if(a&&!r.isDirectory)continue;let o=r.path.replace(/[\\/][^\\/]+$/,``),s=i(o)===i(t);await De(n,r.path,t,v(r.path),a&&!s)}},Ae=async()=>{let t=(await Dt(e?.paths??[])).filter(e=>e.exists).map(e=>({path:e.path,isDirectory:e.isDirectory}));t.length>0&&oo({paths:t})},je=()=>{let e=ae?.paths??[];if(e.length===0)return[];let t=e.some(e=>!e.isDirectory),n=e.some(e=>e.isDirectory);return[{label:j(`cancel_selected_link`),icon:(0,W.jsx)(gi,{size:14}),onSelect:()=>oo(null)},...t?[{label:j(`hard_link`),icon:(0,W.jsx)(Qr,{size:14}),separatorBefore:!0,onSelect:()=>void ke(`hard`)}]:[],{label:j(`symbolic_link`),icon:(0,W.jsx)(Qr,{size:14}),separatorBefore:!t,onSelect:()=>void ke(`symbolic-file`)},...n?[...oe?[{label:j(`directory_junction`),icon:(0,W.jsx)(Zr,{size:14}),onSelect:()=>void ke(`junction`)}]:[],{label:j(`smart_copy`),icon:(0,W.jsx)(ta,{size:14}),separatorBefore:!0,onSelect:()=>void ke(`smart-copy`)},{label:j(`smart_mirror`),icon:(0,W.jsx)(ta,{size:14}),onSelect:()=>void ke(`smart-mirror`)},{label:j(`multi_version_smart_copy`),icon:(0,W.jsx)(ta,{size:14}),onSelect:()=>void ke(`multi-version-smart-copy`)},{label:j(`hardlink_copy`),icon:(0,W.jsx)(ta,{size:14}),separatorBefore:!0,onSelect:()=>void ke(`hard-copy`)},{label:j(`symbolic_link_copy`),icon:(0,W.jsx)(ta,{size:14}),onSelect:()=>void ke(`symbolic-copy`)}]:[]]};if(e.background){if(h&&F.push({label:j(`new_folder`),icon:(0,W.jsx)(ri,{size:16}),shortcut:U(r.newFolder),onSelect:h}),g||h){let e=[];h&&(e.push({label:j(`folder`),icon:(0,W.jsx)(Zr,{size:14}),onSelect:()=>h(!1)}),!M&&oe&&e.push({label:j(`case_sensitive_folder`),icon:(0,W.jsx)(ea,{size:14}),onSelect:()=>h(!0)})),g&&e.push(...$a.map((e,t)=>({label:`${j(e.label)} (${e.extension})`,icon:(0,W.jsx)(Qr,{size:14}),separatorBefore:t===0,onSelect:()=>g(e.extension)}))),P.push({label:j(`new`),icon:(0,W.jsx)(ri,{size:14}),children:e,onSelect:()=>void 0})}if(M||P.push({label:j(`create_link`),icon:(0,W.jsx)(ia,{size:14}),disabled:!ae,children:je(),onSelect:()=>void 0}),_)return(0,W.jsx)(uo,{items:P,onClose:o,quick:F,x:e.x,y:e.y});!M&&s&&P.push({label:j(`open_in_new_tab`),icon:(0,W.jsx)(ri,{size:14}),onSelect:()=>s(t,!0)}),P.push({label:j(`copy_as_path`),icon:(0,W.jsx)(ta,{size:14}),onSelect:()=>void Ce([t])}),x&&P.push({label:j(`add_to_file_tray`),icon:(0,W.jsx)(Xi,{size:14}),onSelect:()=>x([t])}),!M&&(ye?w:C)&&P.push({label:j(ye?`remove_from_favorites`:`add_to_favorites`),icon:ye?(0,W.jsx)($i,{size:14}):(0,W.jsx)(Qi,{size:14}),onSelect:()=>ye?w?.([t]):C?.([t])}),!M&&de!==null&&P.push({label:j(`case_sensitive_names`),icon:(0,W.jsx)(ea,{size:14}),checked:de,onSelect:()=>void Ee()}),!M&&te&&(P.push({label:j(`open_in_terminal`),icon:(0,W.jsx)(Ji,{size:14}),onSelect:()=>void Bt(t)}),P.push({label:j(oe?`show_in_explorer`:`show_in_file_manager`),icon:(0,W.jsx)(Zr,{size:14}),separatorBefore:!0,onSelect:()=>void Wt(t)})),m&&F.push({label:j(`paste`),icon:(0,W.jsx)(ra,{size:16}),disabled:!a,shortcut:U(r.paste),onSelect:()=>m(t)}),M||F.push({label:j(`properties`),icon:(0,W.jsx)(si,{size:16}),shortcut:U(r.properties),onSelect:()=>void It([t])})}else{if(l&&P.push({label:j(`choose`),icon:(0,W.jsx)(hi,{size:14}),onSelect:()=>{l(n?e.paths.length>1?[...e.paths]:[n.path]:[...e.paths])}}),s&&P.push({label:j(`open`),icon:(0,W.jsx)(ai,{size:14}),onSelect:()=>{n?.isDirectory?s(n.path):n&&(u??c)?.(n.path)}}),n?.isDirectory&&(s&&P.push({label:j(`open_in_new_tab`),icon:(0,W.jsx)(ri,{size:14}),onSelect:()=>s(n.path,!0)}),m&&P.push({label:j(`paste_into_folder`),icon:(0,W.jsx)(ra,{size:14}),disabled:!a,onSelect:()=>m(n.path)}),M||P.push({label:j(`open_in_terminal`),icon:(0,W.jsx)(Ji,{size:14}),onSelect:()=>void Bt(n.path)})),!M&&N&&n&&!n.isDirectory&&D&&P.push({label:j(`open_as_archive`),icon:(0,W.jsx)(Ti,{size:14}),onSelect:()=>D(n.path)}),!M&&ie&&e.paths.length>0){let t=[],n=[];for(let r of e.paths){let e=Te(r);e!==null&&e!==`!!`&&((e===`??`||e[1]!==`.`)&&n.push(r),e!==`??`&&e[0]!==`.`&&t.push(r))}let r=[];n.length>0&&r.push({label:j(`git_stage`),icon:(0,W.jsx)(di,{size:14}),onSelect:()=>void I(n,!1)}),t.length>0&&r.push({label:j(`git_unstage`),icon:(0,W.jsx)(di,{size:14}),onSelect:()=>void I(t,!0)}),r.length>0&&P.push({label:j(`git`),icon:(0,W.jsx)(di,{size:14}),separatorBefore:!0,children:r,onSelect:()=>void 0})}if(!M&&N&&n&&!n.isDirectory&&S(n.path)&&T&&P.push({label:j(`extract_archive`),icon:(0,W.jsx)(Ti,{size:14}),separatorBefore:!0,children:[{label:j(`extract_here`),icon:(0,W.jsx)(Ti,{size:14}),onSelect:()=>T(n.path,`here`)},{label:j(`extract_to_a_folder_named_after_the_archive`),icon:(0,W.jsx)(Ti,{size:14}),onSelect:()=>T(n.path,`named`)},{label:j(`auto_extract_to_the_current_folder`),icon:(0,W.jsx)(Ti,{size:14}),onSelect:()=>T(n.path,`auto`)},{label:j(`extract_here_and_delete`),icon:(0,W.jsx)(Ti,{size:14}),separatorBefore:!0,onSelect:()=>T(n.path,`here-delete`)},{label:j(`extract_to_a_folder_and_delete_archive`),icon:(0,W.jsx)(Ti,{size:14}),onSelect:()=>T(n.path,`named-delete`)},{label:j(`auto_extract_and_delete_archive`),icon:(0,W.jsx)(Ti,{size:14}),onSelect:()=>T(n.path,`auto-delete`)},{label:j(`extract_to`),icon:(0,W.jsx)(Zr,{size:14}),separatorBefore:!0,onSelect:()=>T(n.path,`choose`)}],onSelect:()=>void 0}),k===`windows`&&!M&&N&&n&&O&&P.push({label:j(`add_to_start_menu`),icon:(0,W.jsx)(Hi,{size:14}),separatorBefore:!0,children:[{label:j(`add_to_user_start_menu`),icon:(0,W.jsx)(Hi,{size:14}),onSelect:()=>O(n.path,`user`,!1)},{label:j(`pin_to_user_start_menu`),icon:(0,W.jsx)(ci,{size:14}),onSelect:()=>O(n.path,`user`,!0)},{label:j(`add_to_global_start_menu`),icon:(0,W.jsx)(Zi,{size:14}),separatorBefore:!0,onSelect:()=>O(n.path,`machine`,!1)},{label:j(`pin_to_global_start_menu`),icon:(0,W.jsx)(ci,{size:14}),onSelect:()=>O(n.path,`machine`,!0)}],onSelect:()=>void 0}),!M&&oe&&N&&n){let e=[];if(le.loading)e.push({label:j(`loading_apps`),loading:!0,disabled:!0,onSelect:()=>void 0});else{for(let t of le.recommended)e.push({label:t.name,group:j(`suggested_apps`),icon:t.icon?(0,W.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,W.jsx)(Di,{size:14}),onSelect:()=>void V(n.path,t.path).then(e=>{e||zt(n.path)})});for(let t of le.other)e.push({label:t.name,group:j(`other_apps`),icon:t.icon?(0,W.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,W.jsx)(Di,{size:14}),onSelect:()=>void V(n.path,t.path).then(e=>{e||zt(n.path)})})}e.push({label:j(`choose_another_app`),icon:(0,W.jsx)(Di,{size:14}),separatorBefore:!0,onSelect:()=>void zt(n.path)}),P.push({label:j(`open_with_2`),icon:(0,W.jsx)(Di,{size:14}),children:e,onSelect:()=>void zt(n.path)})}if(!M&&k===`windows`&&e.paths.length>0&&P.push({label:j(`share`),icon:(0,W.jsx)(ia,{size:14}),separatorBefore:!0,onSelect:()=>void Rt(e.paths).then(e=>{e.ok||Ja(e.error??j(`could_not_open_the_share_sheet`))})}),M||P.push({label:j(`compress`),icon:(0,W.jsx)(Ti,{size:14}),separatorBefore:!0,children:[{label:j(`compress_to_zip`),icon:(0,W.jsx)(Ti,{size:14}),onSelect:()=>void Se(e.paths)},{label:j(`compress_to`),icon:(0,W.jsx)(Ti,{size:14}),onSelect:()=>ne?.(e.paths,be())}],onSelect:()=>void 0}),!M&&(e?.paths.length??0)>0){let e=[{label:j(`select_link_source`),icon:(0,W.jsx)(ia,{size:14}),onSelect:()=>void Ae()},...ae?[{label:j(`cancel_selected_link`),icon:(0,W.jsx)(gi,{size:14}),onSelect:()=>oo(null)}]:[],...N&&n?n.isDirectory?[{label:j(`symbolic_link`),icon:(0,W.jsx)(Zr,{size:14}),separatorBefore:!0,onSelect:()=>void Oe(`symbolic-folder`)},...oe?[{label:j(`directory_junction`),icon:(0,W.jsx)(Zr,{size:14}),onSelect:()=>void Oe(`junction`)}]:[],{label:j(`smart_copy`),icon:(0,W.jsx)(ta,{size:14}),separatorBefore:!0,onSelect:()=>void Oe(`smart-copy`)},{label:j(`smart_mirror`),icon:(0,W.jsx)(ta,{size:14}),onSelect:()=>void Oe(`smart-mirror`)},{label:j(`multi_version_smart_copy`),icon:(0,W.jsx)(ta,{size:14}),onSelect:()=>void Oe(`multi-version-smart-copy`)},{label:j(`hardlink_copy`),icon:(0,W.jsx)(ta,{size:14}),separatorBefore:!0,onSelect:()=>void Oe(`hard-copy`)},{label:j(`symbolic_link_copy`),icon:(0,W.jsx)(ta,{size:14}),onSelect:()=>void Oe(`symbolic-copy`)}]:[{label:j(`symbolic_link`),icon:(0,W.jsx)(Qr,{size:14}),separatorBefore:!0,onSelect:()=>void Oe(`symbolic-file`)},{label:j(`hard_link`),icon:(0,W.jsx)(Qr,{size:14}),onSelect:()=>void Oe(`hard`)}]:[]];P.push({label:j(`create_link`),icon:(0,W.jsx)(ia,{size:14}),children:e,onSelect:()=>void 0})}!M&&n?.isDirectory&&de!==null&&P.push({label:j(`case_sensitive_names`),icon:(0,W.jsx)(ea,{size:14}),checked:de,onSelect:()=>void Ee()}),P.push({label:j(`copy_as_path`),icon:(0,W.jsx)(ta,{size:14}),onSelect:()=>void Ce(e.paths)}),x&&P.push({label:j(`add_to_file_tray`),icon:(0,W.jsx)(Xi,{size:14}),onSelect:()=>x(e.paths)}),!M&&(ye?w:C)&&P.push({label:j(ye?`remove_from_favorites`:`add_to_favorites`),icon:ye?(0,W.jsx)($i,{size:14}):(0,W.jsx)(Qi,{size:14}),onSelect:()=>ye?w?.(ve):C?.(ve)}),M||P.push({label:j(oe?`show_in_explorer`:`show_in_file_manager`),icon:(0,W.jsx)(Zr,{size:14}),separatorBefore:!0,onSelect:()=>void Wt(ve[0])}),p&&F.push({label:j(`cut`),icon:(0,W.jsx)(na,{size:16}),shortcut:U(r.cut),onSelect:()=>p(e.paths,!0)},{label:j(`copy`),icon:(0,W.jsx)(ta,{size:16}),shortcut:U(r.copy),onSelect:()=>p(e.paths,!1)}),N&&n&&d&&F.push({label:j(`rename`),icon:(0,W.jsx)(Fi,{size:16}),shortcut:U(r.rename),onSelect:()=>d(n.path)}),f&&F.push({label:j(`delete`),icon:(0,W.jsx)(mi,{size:16}),danger:!0,shortcut:U(r.delete),onSelect:()=>f(e.paths)}),M||F.push({label:j(`properties`),icon:(0,W.jsx)(si,{size:16}),shortcut:U(r.properties),onSelect:()=>void It(e.paths)})}if(se.loading)P.push({label:j(`more_actions`),icon:(0,W.jsx)(Di,{size:14}),loading:!0,disabled:!0,separatorBefore:!0,onSelect:()=>void 0});else if(se.verbs.length>0){let e={items:[],children:new Map};for(let t of se.verbs){let n=e;for(let e of t.groupPath??[]){let t=n.children.get(e);t||(t={items:[],children:new Map},n.children.set(e,t)),n=t}n.items.push(t)}let t=e=>{for(let t of e.items)if(t.groupIcon)return t.groupIcon;for(let n of e.children.values()){let e=t(n);if(e)return e}return null},n=e=>[...e.items.map(e=>({label:e.label,icon:(0,W.jsx)(wo,{source:e.icon}),disabled:!e.enabled,checked:e.checked,onSelect:()=>void Kt(he,se.safe,e.verb,e.offset)})),...[...e.children.entries()].map(([e,r])=>({label:e,icon:(0,W.jsx)(wo,{source:t(r)}),children:n(r),onSelect:()=>void 0}))];P.push({label:j(se.safe?`more_actions`:`more_actions_extensions`),icon:(0,W.jsx)(Di,{size:14}),separatorBefore:!0,children:n(e),onSelect:()=>void 0})}return(0,W.jsx)(uo,{items:P,onClose:o,quick:F,x:e.x,y:e.y})}function wo({source:e}){if(!e)return null;if(e.startsWith(`data:`))return(0,W.jsx)(`img`,{alt:``,height:14,src:e,width:14});switch(e.startsWith(`icon:`)?e.slice(5):e){case`open`:return(0,W.jsx)(ai,{size:14});case`document`:return(0,W.jsx)(Ni,{size:14});case`cut`:return(0,W.jsx)(na,{size:14});case`copy`:return(0,W.jsx)(ta,{size:14});case`paste`:return(0,W.jsx)(ra,{size:14});case`trash`:return(0,W.jsx)(mi,{size:14});case`pencil`:return(0,W.jsx)(Fi,{size:14});case`gear`:return(0,W.jsx)(si,{size:14});case`star`:return(0,W.jsx)(Hi,{size:14});case`pin`:return(0,W.jsx)(ci,{size:14});case`executable`:return(0,W.jsx)(Di,{size:14});case`share`:return(0,W.jsx)(ia,{size:14});case`arrow`:return(0,W.jsx)(ai,{size:14});default:return(0,W.jsx)(yi,{size:14})}}function To(e,t){let n=e.lastIndexOf(`.`);return n>0?`${e.slice(0,n)} (${t})${e.slice(n)}`:`${e} (${t})`}function Eo({value:e,options:t,onChange:n,disabled:r,width:i,icon:a,tooltip:o,zIndex:s=3200}){let c=E(),[l,u]=(0,R.useState)(null),d=(0,R.useRef)(null),f=t.find(t=>t.value===e)??t[0];return(0,R.useEffect)(()=>{if(!l)return;let e=()=>u(null),t=t=>{let n=t.target;n instanceof Node&&d.current?.contains(n)||n instanceof Element&&n.closest(`[data-select-menu]`)||e()},n=t=>{t.key===`Escape`&&e()};return window.addEventListener(`pointerdown`,t,!0),window.addEventListener(`keydown`,n,!0),window.addEventListener(`blur`,e),window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`pointerdown`,t,!0),window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`blur`,e),window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,e)}},[l]),(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(Do,{$icon:a!==void 0,"aria-expanded":l!==null,"aria-haspopup":`listbox`,disabled:r,onClick:()=>{if(l){u(null);return}let e=d.current?.getBoundingClientRect();if(!e)return;let n=t.length*31+10,r=e.bottom+4+n>window.innerHeight;u({left:e.left,width:e.width,top:r?void 0:e.bottom+4,bottom:r?window.innerHeight-e.top+4:void 0})},ref:d,style:i&&!a?{width:i}:void 0,title:o??f?.title,type:`button`,children:[a===void 0?(0,W.jsx)(Oo,{children:f?.label??``}):(0,W.jsx)(ko,{children:a}),a===void 0&&(0,W.jsx)(Ao,{children:(0,W.jsx)(oi,{size:11})})]}),l&&(0,co.createPortal)((0,W.jsx)(jo,{"aria-label":c(`options`),"data-select-menu":`true`,$menuZIndex:s,role:`listbox`,style:{bottom:l.bottom,left:l.left,minWidth:l.width,top:l.top},children:t.map(t=>(0,W.jsxs)(Mo,{$active:t.value===e,"aria-selected":t.value===e,onClick:()=>{n(t.value),u(null)},role:`option`,title:t.title,type:`button`,children:[(0,W.jsx)(No,{children:t.label}),t.value===e&&(0,W.jsx)(hi,{size:11})]},t.value))}),document.body)]})}var Do=A.button`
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
`,Oo=A.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ko=A.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-secondary);
`,Ao=A.span`
    display: inline-flex;
    flex-shrink: 0;
    color: var(--text-muted);
    transform: rotate(90deg);
`,jo=A.div`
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
`,Mo=A.button`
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
`,No=A.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Po=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],Fo=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],Io=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],Lo=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],Ro=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function zo({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=E(),a=(0,R.useRef)(null),[o,s]=(0,R.useState)(e),[c,l]=(0,R.useState)(t),[u,d]=(0,R.useState)(`zip`),[f,p]=(0,R.useState)(`5`),[m,h]=(0,R.useState)(`default`),[g,_]=(0,R.useState)(`none`),[v,y]=(0,R.useState)(``),[b,x]=(0,R.useState)(`0`),[S,C]=(0,R.useState)(!1);(0,R.useEffect)(()=>{a.current?.focus(),a.current?.select();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),n()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[n]);let w=Po.find(e=>e.value===u)??Po[0],ee=u===`zip`||u===`zipx`,T=g!==`none`,D=ee||u===`7z`,O=u===`zip`||u===`7z`,te=async()=>{if(S||!c.trim()||!o||T&&v.length===0)return;C(!0);let e=await r({directory:o,name:c.trim(),format:u,level:w.level?Number(f):0,method:ee?m:null,encryption:D?g:`none`,password:T?v:void 0,splitSize:O?Number(b):0});C(!1),e&&n()};return(0,co.createPortal)((0,W.jsx)(Bo,{onPointerDown:e=>{e.target===e.currentTarget&&!S&&n()},children:(0,W.jsxs)(Vo,{"aria-modal":`true`,role:`dialog`,children:[(0,W.jsx)(Ho,{children:i(`compress_to`)}),(0,W.jsxs)(Uo,{children:[(0,W.jsx)(Wo,{children:i(`archive_name`)}),(0,W.jsx)(Go,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&te()}}),(0,W.jsx)(Ko,{children:w.extension})]}),(0,W.jsxs)(Uo,{children:[(0,W.jsx)(Wo,{children:i(`format`)}),(0,W.jsx)(Eo,{onChange:e=>d(e),options:Po.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),(0,W.jsxs)(Uo,{children:[(0,W.jsx)(Wo,{children:i(`method`)}),(0,W.jsx)(Eo,{disabled:!ee,onChange:h,options:Fo.map(e=>({...e,label:i(e.label)})),value:ee?m:`default`,width:236,zIndex:3700})]}),(0,W.jsxs)(Uo,{children:[(0,W.jsx)(Wo,{children:i(`encryption`)}),(0,W.jsx)(Eo,{disabled:!D,onChange:e=>{_(e),e===`none`&&y(``)},options:Io.map(e=>({...e,label:i(e.label)})),value:D?g:`none`,width:236,zIndex:3700})]}),T&&(0,W.jsxs)(Uo,{children:[(0,W.jsx)(Wo,{children:i(`password`)}),(0,W.jsx)(Go,{autoFocus:!0,onChange:e=>y(e.target.value),type:`password`,value:v})]}),(0,W.jsxs)(Uo,{children:[(0,W.jsx)(Wo,{children:i(`split_volumes`)}),(0,W.jsx)(Eo,{disabled:!O,onChange:x,options:Lo.map(e=>({...e,label:i(e.label)})),value:O?b:`0`,width:236,zIndex:3700})]}),(0,W.jsxs)(Uo,{children:[(0,W.jsx)(Wo,{children:i(`compression_level`)}),(0,W.jsx)(Eo,{disabled:!w.level,onChange:p,options:Ro.map(e=>({...e,label:i(e.label)})),value:w.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,W.jsxs)(Uo,{$stack:!0,children:[(0,W.jsx)(Wo,{children:i(`destination`)}),(0,W.jsxs)(qo,{children:[(0,W.jsx)(Jo,{title:o,children:o}),(0,W.jsx)(Xo,{disabled:S,onClick:()=>void Ua(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,W.jsxs)(Yo,{children:[(0,W.jsx)(Xo,{disabled:S,onClick:n,type:`button`,children:i(`cancel`)}),(0,W.jsx)(Zo,{disabled:S||!c.trim()||T&&v.length===0,onClick:()=>void te(),type:`button`,children:i(S?`compressing`:`compress`)})]})]})}),document.body)}var Bo=A.div`
    position: fixed;
    inset: 0;
    z-index: 3600;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    ${Le}
`,Vo=A.div`
    width: min(490px, 100%);
    padding: 18px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ze}
`,Ho=A.h2`
    margin: 0 0 18px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,Uo=A.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,Wo=A.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,Go=A.input`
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
`,Ko=A.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,qo=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,Jo=A.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Yo=A.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 20px;
`,Xo=A.button`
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
`,Zo=A(Xo)`
    border-color: rgba(var(--accent-rgb), 0.45);
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--text-primary);
`;function Qo({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=E(),o=(0,R.useRef)(null);return(0,R.useEffect)(()=>{o.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),r()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[r]),(0,co.createPortal)((0,W.jsx)(es,{onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,W.jsxs)(ts,{role:`alertdialog`,"aria-modal":`true`,children:[(0,W.jsx)(ns,{children:a(`the_program_is_running`)}),(0,W.jsx)(rs,{children:t}),(0,W.jsx)(is,{children:e.map(e=>(0,W.jsx)($o,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,W.jsxs)(fs,{children:[(0,W.jsx)(ps,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,W.jsx)(ps,{$primary:!0,onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function $o({program:e,title:t}){let n=I(e.path,!1,!0);return(0,W.jsxs)(as,{title:e.path,children:[(0,W.jsx)(os,{children:n?(0,W.jsx)(ss,{alt:``,src:n}):(0,W.jsx)(cs,{})}),(0,W.jsxs)(ls,{children:[(0,W.jsx)(us,{children:e.name}),(0,W.jsx)(ds,{children:t})]})]})}var es=A.div`
    position: fixed;
    inset: 0;
    z-index: 3600;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.76);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    ${Le}
`,ts=A.div`
    width: min(520px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ze}
`,ns=A.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,rs=A.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,is=A.div`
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
`,as=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,os=A.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,ss=A.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,cs=A.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,ls=A.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,us=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ds=A.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`,fs=A.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,ps=A.button`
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
`,ms=new Set([`mp4`,`webm`,`mkv`,`mov`,`m4v`,`avi`,`wmv`,`ogv`]),hs=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),gs=new Set([`png`,`jpg`,`jpeg`,`jfif`,`jpe`,`gif`,`webp`,`bmp`,`avif`,`ico`,`svg`,`apng`]),_s=new Set([`tif`,`tiff`,`psd`,`psb`,`tga`,`dds`,`hdr`,`exr`,`pcx`,`dib`,`jxl`]),vs=new Set([...gs,..._s]),ys=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig`.split(`.`));function bs({info:e,width:t,onWidth:n,open:r=!0,videoAudio:i,videoAutoplay:a,selectionNote:o,emptyNote:s}){let c=E(),[l,u]=(0,R.useState)(!1),[d,f]=(0,R.useState)(!1),[p,m]=(0,R.useState)(!1),[h,g]=(0,R.useState)(0),[_,v]=(0,R.useState)(0),[y,b]=(0,R.useState)(null),[x,S]=(0,R.useState)(!1),[C,w]=(0,R.useState)(!1),ee=(0,R.useRef)(null),T=(0,R.useRef)(null),D=(0,R.useRef)(null),O=(0,R.useRef)(null),[te,k]=(0,R.useState)(()=>{let e=Ra(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))}),ne=r?e?.path??null:null,A=L(ne),re=e?xs(e.name):``,ie=!!e&&!e.isDirectory&&ms.has(re),j=!!e&&!e.isDirectory&&hs.has(re),ae=!!e&&!e.isDirectory&&vs.has(re),M=!!e&&!e.isDirectory&&ys.has(re),oe=!!e&&!e.isDirectory&&re===`pdf`,se=Oe(ie?A:null,512,e?.modified??0),ce=ae&&gs.has(re),le=Oe(ae&&!ce?A:null,1024,e?.modified??0),ue=Ke(ce?A:null,e?.modified??0,re),de=Ke(ie||j?A:null,e?.modified??0,re),fe=Ee(oe?A:null,e?.modified??0),me=I(!ie&&!j&&!ae&&!M&&!oe?A:null,e?.isDirectory??!1);if((0,R.useEffect)(()=>{u(!1),f(!1),m(!1),g(0),v(0),w(!1)},[ne]),(0,R.useEffect)(()=>{if(!A||!M){b(null),S(!1);return}let e=!0;return S(!0),b(null),pe(A).then(t=>{e&&(b(t),S(!1))},()=>{e&&(b({text:null,truncated:!1,error:c(`could_not_read_this_file`)}),S(!1))}),()=>{e=!1}},[A,M]),!e&&!s)return null;let N=e=>{D.current={x:e.clientX,width:T.current?.getBoundingClientRect().width??t},e.currentTarget.setPointerCapture(e.pointerId)},he=e=>{let t=D.current;t&&n(Math.max(220,t.width+t.x-e.clientX))},ge=e=>{D.current=null,e.currentTarget.releasePointerCapture(e.pointerId)},P=e=>{O.current={y:e.clientY,height:te},e.currentTarget.setPointerCapture(e.pointerId)},F=e=>{let t=O.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);k(n),za(`yafm.preview.media.height`,n)},_e=e=>{O.current=null,e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,W.jsxs)(Cs,{$open:r,children:[r&&(0,W.jsx)(ws,{onPointerDown:N,onPointerMove:he,onPointerUp:ge,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,W.jsx)(Ts,{ref:T,style:{width:r?t:0},children:(0,W.jsxs)(Es,{children:[(0,W.jsx)(Zr,{size:56}),(0,W.jsx)(`span`,{children:s})]})})]});let ve=()=>{let e=ee.current;e&&(e.paused?e.play().catch(()=>void 0):e.pause())};return(0,W.jsxs)(Cs,{$open:r,children:[r&&(0,W.jsx)(ws,{onPointerDown:N,onPointerMove:he,onPointerUp:ge,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,W.jsxs)(Ts,{ref:T,style:{width:r?t:0},children:[(0,W.jsx)(Ds,{style:{height:te},children:ie&&de&&!l?(0,W.jsxs)(ks,{onPointerEnter:()=>m(!0),onPointerLeave:()=>m(!1),children:[(0,W.jsx)(`video`,{autoPlay:a,controls:!1,muted:!i,onClick:ve,onDurationChange:e=>g(e.currentTarget.duration||0),onError:()=>u(!0),onLoadedMetadata:e=>{g(e.currentTarget.duration||0),v(e.currentTarget.currentTime)},onPause:()=>f(!1),onPlay:()=>f(!0),onTimeUpdate:e=>v(e.currentTarget.currentTime),playsInline:!0,poster:se??void 0,preload:`metadata`,ref:ee,src:de}),(0,W.jsx)(As,{$visible:!d,onClick:ve,title:c(`play`),type:`button`,children:(0,W.jsx)(aa,{size:28})}),(0,W.jsxs)(js,{$visible:p,onClick:e=>e.stopPropagation(),children:[(0,W.jsxs)(Ms,{children:[(0,W.jsx)(`span`,{children:Ss(_)}),(0,W.jsx)(`span`,{children:Ss(h)})]}),(0,W.jsx)(Ns,{"aria-label":c(`seek`),max:h||0,min:0,onChange:e=>{let t=ee.current;if(!t)return;let n=Number(e.target.value);t.currentTime=n,v(n)},step:.1,type:`range`,value:Math.min(_,h||0)})]})]}):j&&de?(0,W.jsx)(`audio`,{controls:!0,src:de}):ae&&(ue??le)?(0,W.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:ue??le}):oe&&fe&&!C?(0,W.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>w(!0),src:fe}):oe?(0,W.jsx)(Qr,{size:64}):M?(0,W.jsx)(Ps,{children:x||!y?(0,W.jsx)(Is,{children:c(`loading`)}):y.error?(0,W.jsx)(Is,{children:y.error}):(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(Fs,{children:y.text}),y.truncated&&(0,W.jsx)(Is,{children:c(`showing_the_first_256_kb`)})]})}):ie&&se?(0,W.jsx)(`img`,{alt:``,src:se}):me?(0,W.jsx)(`img`,{alt:``,src:me}):e.isDirectory?(0,W.jsx)(Zr,{size:64}):(0,W.jsx)(Qr,{size:64})}),(0,W.jsx)(Os,{onDoubleClick:()=>{k(210),za(`yafm.preview.media.height`,210)},onPointerDown:P,onPointerMove:F,onPointerUp:_e,title:c(`drag_to_resize_double_click_to_reset`)}),(0,W.jsxs)(Ls,{children:[(0,W.jsx)(Rs,{title:e.path,children:e.name}),o&&(0,W.jsx)(zs,{children:o}),(0,W.jsx)(Bs,{children:e.fields.map(e=>(0,W.jsxs)(Vs,{children:[(0,W.jsx)(Hs,{children:e.label}),(0,W.jsx)(Us,{title:e.value,children:e.time===void 0?e.value:(0,W.jsx)(ka,{value:e.time})})]},e.label))})]})]})]})}function xs(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}function Ss(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var Cs=A.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
`,ws=A.div`
    width: 7px;
    flex-shrink: 0;
    border-left: 1px solid var(--border-color);
    cursor: col-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,Ts=A.aside`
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
`,Es=A.div`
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
`,Ds=A.div`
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
`,Os=A.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,ks=A.div`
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
`,As=A.button`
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
`,js=A.div`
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
`,Ms=A.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,Ns=A.input`
    width: 100%;
    height: 12px;
    margin: 0;
    accent-color: var(--accent-primary);
    cursor: pointer;
`,Ps=A.div`
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
    overflow: auto;
    padding: 10px 12px;
    background: rgba(var(--bg-rgb), 0.5);
`,Fs=A.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,Is=A.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,Ls=A.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
`,Rs=A.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,zs=A.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,Bs=A.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,Vs=A.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,Hs=A.span`
    color: var(--text-muted);
`,Us=A.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`,Ws=[`quick`,`frequent`,`recent`,`home`,`drives`,`share`,`favorites`],Gs=[...Ws],Ks={quick:`quick_access`,recent:`recent`,frequent:`frequent`,home:`home`,drives:`drives`,share:`shared`,favorites:`favorites`},qs={folder:e=>(0,W.jsx)(Zr,{size:e}),home:e=>(0,W.jsx)(Xr,{size:e}),desktop:e=>(0,W.jsx)(Ii,{size:e}),documents:e=>(0,W.jsx)(Li,{size:e}),downloads:e=>(0,W.jsx)(Ri,{size:e}),pictures:e=>(0,W.jsx)(zi,{size:e}),music:e=>(0,W.jsx)(Bi,{size:e}),videos:e=>(0,W.jsx)(Vi,{size:e}),drive:e=>(0,W.jsx)($r,{size:e}),image:e=>(0,W.jsx)(Si,{size:e}),video:e=>(0,W.jsx)(Ci,{size:e}),audio:e=>(0,W.jsx)(wi,{size:e}),text:e=>(0,W.jsx)(bi,{size:e}),code:e=>(0,W.jsx)(xi,{size:e}),clock:e=>(0,W.jsx)(fi,{size:e}),star:e=>(0,W.jsx)(Hi,{size:e}),file:e=>(0,W.jsx)(Qr,{size:e}),archive:e=>(0,W.jsx)(Ti,{size:e}),pdf:e=>(0,W.jsx)(Ei,{size:e}),executable:e=>(0,W.jsx)(Di,{size:e}),font:e=>(0,W.jsx)(Oi,{size:e}),database:e=>(0,W.jsx)(ki,{size:e}),config:e=>(0,W.jsx)(Ai,{size:e}),spreadsheet:e=>(0,W.jsx)(ji,{size:e}),presentation:e=>(0,W.jsx)(Mi,{size:e}),document:e=>(0,W.jsx)(Ni,{size:e}),app:e=>(0,W.jsx)(yi,{size:e}),gear:e=>(0,W.jsx)(si,{size:e}),pin:e=>(0,W.jsx)(ci,{size:e}),trash:e=>(0,W.jsx)(mi,{size:e}),overview:e=>(0,W.jsx)(Pi,{size:e}),book:e=>(0,W.jsx)(Ui,{size:e}),briefcase:e=>(0,W.jsx)(Wi,{size:e}),cloud:e=>(0,W.jsx)(Gi,{size:e}),gamepad:e=>(0,W.jsx)(Ki,{size:e}),camera:e=>(0,W.jsx)(qi,{size:e}),terminal:e=>(0,W.jsx)(Ji,{size:e}),server:e=>(0,W.jsx)(Yi,{size:e}),package:e=>(0,W.jsx)(Xi,{size:e}),globe:e=>(0,W.jsx)(Zi,{size:e}),heart:e=>(0,W.jsx)(Qi,{size:e}),share:e=>(0,W.jsx)(Yi,{size:e}),favorites:e=>(0,W.jsx)(Qi,{size:e})};function Js(e){return e.startsWith(`folder:`)?`folder`:e.split(`:`)[0]}function Ys(e){let t=e?.overviewPanels,n=e?.overviewHidden??[],r=[...new Set(t??Ws)].filter(e=>!n.includes(e)&&(e.startsWith(`folder:`)||Gs.some(t=>e===t||e.startsWith(`${t}:`)))),i=e?.overviewTitles??{},a=e?.overviewViews??{},o=e?.overviewIcons??{},s=e?.overviewPinned??[`quick`,`frequent`,`recent`,`drives`];return r.map(t=>{let n=Js(t);return{id:t,kind:n,path:n===`folder`?t.slice(7):void 0,places:n===`quick`&&t!==`quick`?e?.panelPlaces?.[t]??[]:void 0,title:i[t]??(n===`folder`?t.slice(7).split(/[\\/]/).filter(Boolean).pop()??t:n===`home`?`home`:`${Ks[n]??n}${Xs(t)}`),view:a[t]===`grid`?`grid`:a[t]===`list`?`list`:n===`quick`?`grid`:`list`,icon:o[t],pinned:s.includes(t)}})}function Xs(e){let t=e.split(`:`);return t.length>1?` ${t[1]}`:``}function Zs({panel:e,size:t=16}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=Fe(n);if(r)return(0,W.jsx)(`img`,{alt:``,src:r,style:{width:t,height:t,objectFit:`contain`}});let i=e.icon?qs[e.icon]:void 0;if(i)return(0,W.jsx)(W.Fragment,{children:i(t)});switch(e.kind){case`quick`:return(0,W.jsx)(Zr,{size:t});case`recent`:return(0,W.jsx)(fi,{size:t});case`frequent`:return(0,W.jsx)(Hi,{size:t});case`drives`:return(0,W.jsx)($r,{size:t});case`home`:return(0,W.jsx)(Xr,{size:t});case`share`:return(0,W.jsx)(Yi,{size:t});case`favorites`:return(0,W.jsx)(Qi,{size:t});default:return(0,W.jsx)(Zr,{size:t})}}function Qs({place:e,size:t=18}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=Fe(n);return r?(0,W.jsx)(`img`,{alt:``,height:t,src:r,style:{objectFit:`contain`},width:t}):e.icon&&qs[e.icon]?(0,W.jsx)(W.Fragment,{children:qs[e.icon](t)}):(0,W.jsx)(Zr,{size:t})}var $s=`yafm.colors.saved`,ec=`yafm.colors.history`,tc=24,nc=16,rc=0,ic=new Set;function ac(e){let t=(e??``).trim().replace(/^#/,``).toLowerCase();return!/^[0-9a-f]{3}$/.test(t)&&!/^[0-9a-f]{6}$/.test(t)?null:`#${t.length===3?[...t].map(e=>e+e).join(``):t}`}function oc(e,t){let n=Ba(e),r=new Set,i=[];for(let e of n??[]){let n=ac(e);if(n&&!r.has(n)&&(r.add(n),i.push(n),i.length>=t))break}return i}function sc(){return oc($s,tc)}function cc(){return oc(ec,nc)}function lc(){rc+=1;for(let e of ic)e()}function uc(e){let t=ac(e);t&&(Va(ec,[t,...cc().filter(e=>e!==t)].slice(0,nc)),lc())}function dc(e){let t=ac(e);t&&(Va($s,[t,...sc().filter(e=>e!==t)].slice(0,tc)),lc())}function fc(e){let t=ac(e);t&&(Va($s,sc().filter(e=>e!==t)),lc())}function pc(e){return ic.add(e),()=>{ic.delete(e)}}function mc(){let e=(0,R.useSyncExternalStore)(pc,()=>rc);return(0,R.useMemo)(()=>({saved:sc(),history:cc()}),[e])}function hc(e){let t=ac(e);return t?{r:Number.parseInt(t.slice(1,3),16),g:Number.parseInt(t.slice(3,5),16),b:Number.parseInt(t.slice(5,7),16)}:null}function gc({r:e,g:t,b:n}){let r=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function _c({r:e,g:t,b:n}){let r=e/255,i=t/255,a=n/255,o=Math.max(r,i,a),s=o-Math.min(r,i,a),c=0;return s!==0&&(c=o===r?60*((i-a)/s%6):o===i?60*((a-r)/s+2):60*((r-i)/s+4)),c<0&&(c+=360),{h:c,s:o===0?0:s/o,v:o}}function vc({h:e,s:t,v:n}){let r=n*t,i=e/60,a=r*(1-Math.abs(i%2-1)),o=n-r,s=0,c=0,l=0;return i<1?[s,c]=[r,a]:i<2?[s,c]=[a,r]:i<3?[c,l]=[r,a]:i<4?[c,l]=[a,r]:i<5?[s,l]=[a,r]:[s,l]=[r,a],{r:(s+o)*255,g:(c+o)*255,b:(l+o)*255}}function yc({value:e,onChange:t,disabled:n=!1,title:r,ariaLabel:i,variant:a=`dot`}){let o=E(),s=(0,R.useRef)(null),c=(0,R.useRef)(null),l=(0,R.useRef)(null),u=(0,R.useRef)(!1),d=(0,R.useRef)(!1),[f,p]=(0,R.useState)(!1),[m,h]=(0,R.useState)(null),g=hc(e)??{r:0,g:0,b:0},[_,v]=(0,R.useState)(()=>_c(g)),[y,b]=(0,R.useState)(e),{saved:x,history:S}=mc(),C=gc(vc(_)),w=vc(_),[ee,T]=(0,R.useState)(()=>({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})),D=(0,R.useRef)(C);D.current=C;let O=(0,R.useCallback)(()=>{p(!1),d.current&&=(uc(D.current),!1)},[]),te=e=>{v(e);let n=gc(vc(e));b(n),d.current=!0,t(n)},k=(e,t)=>{T(n=>({...n,[e]:t}));let n=Number(t);t.trim().length===0||!Number.isInteger(n)||n<0||n>255||te(_c({...w,[e]:n}))},ne=e=>T(t=>({...t,[e]:String(Math.round(w[e]))}));(0,R.useEffect)(()=>{if(f)return;let t=hc(e);t&&(v(_c(t)),b(e))},[e,f]),(0,R.useEffect)(()=>{T({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})},[C]),(0,R.useLayoutEffect)(()=>{if(!f||!s.current)return;let e=s.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.left,window.innerWidth-236-8)),n=e.bottom+6+322>window.innerHeight?Math.max(8,e.top-328):e.bottom+6;h({top:n,left:t})},[f]),(0,R.useEffect)(()=>{if(!f)return;let e=e=>{let t=e.target;c.current?.contains(t)||s.current?.contains(t)||O()},t=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),O())};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t,!0),window.addEventListener(`blur`,O),window.addEventListener(`resize`,O),document.addEventListener(`scroll`,O,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t,!0),window.removeEventListener(`blur`,O),window.removeEventListener(`resize`,O),document.removeEventListener(`scroll`,O,!0)}},[f,O]);let A=()=>{if(n)return;if(f){O();return}let t=hc(e);t&&(v(_c(t)),b(e)),p(!0)},re=e=>{let t=l.current?.getBoundingClientRect();if(!t)return;let n=Math.max(0,Math.min(1,(e.clientX-t.left)/t.width)),r=1-Math.max(0,Math.min(1,(e.clientY-t.top)/t.height));te({..._,s:n,v:r})},ie=e=>{let n=hc(e);n&&(v(_c(n)),b(e),D.current=e,d.current=!1,t(e),uc(e),p(!1))},j=ac(e)??C;return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(bc,{$variant:a,"aria-label":i??r,disabled:n,onClick:A,ref:s,title:r,type:`button`,children:(0,W.jsx)(xc,{$color:j})}),f&&m&&(0,co.createPortal)((0,W.jsxs)(Sc,{ref:c,style:{top:m.top,left:m.left},children:[(0,W.jsx)(Cc,{$hue:_.h,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),u.current=!0,re(e)},onPointerMove:e=>{u.current&&re(e)},onPointerUp:e=>{u.current=!1,e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},ref:l,children:(0,W.jsx)(wc,{style:{left:`${_.s*100}%`,top:`${(1-_.v)*100}%`,background:j}})}),(0,W.jsx)(Tc,{"aria-label":o(`color`),max:359,min:0,onChange:e=>te({..._,h:Number(e.target.value)}),type:`range`,value:Math.round(_.h)}),(0,W.jsxs)(Ec,{children:[(0,W.jsx)(Dc,{"aria-label":o(`hex_color`),maxLength:7,onBlur:()=>b(C),onChange:e=>{let n=e.target.value;b(n);let r=ac(n),i=r?hc(r):null;i&&(v(_c(i)),d.current=!0,t(r))},spellCheck:!1,value:y}),(0,W.jsx)(Mc,{onClick:()=>dc(C),title:o(`save_color`),type:`button`,children:(0,W.jsx)(ri,{size:11})})]}),(0,W.jsx)(Oc,{children:[`r`,`g`,`b`].map(e=>(0,W.jsxs)(kc,{children:[(0,W.jsx)(Ac,{children:e.toUpperCase()}),(0,W.jsx)(jc,{"aria-label":e.toUpperCase(),inputMode:`numeric`,maxLength:3,onBlur:()=>ne(e),onChange:t=>k(e,t.target.value),value:ee[e]})]},e))}),x.length>0&&(0,W.jsxs)(Nc,{children:[(0,W.jsx)(Pc,{children:o(`saved_colors`)}),(0,W.jsx)(Fc,{children:x.map(e=>(0,W.jsxs)(Ic,{children:[(0,W.jsx)(Lc,{$color:e,onClick:()=>ie(e),title:e,type:`button`}),(0,W.jsx)(Rc,{onClick:t=>{t.stopPropagation(),fc(e)},title:o(`remove_saved_color`),type:`button`,children:(0,W.jsx)(gi,{size:8})})]},e))})]}),S.length>0&&(0,W.jsxs)(Nc,{children:[(0,W.jsx)(Pc,{children:o(`color_history`)}),(0,W.jsx)(Fc,{children:S.map(e=>(0,W.jsx)(Lc,{$color:e,onClick:()=>ie(e),title:e,type:`button`},e))})]})]}),document.body)]})}var bc=A.button`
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
`,xc=A.span`
    width: 70%;
    height: 70%;
    border-radius: inherit;
    background: ${({$color:e})=>e};
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);
`,Sc=A.div`
    position: fixed;
    z-index: 3600;
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 236px;
    padding: 8px;
    ${lo}
    ${ze}
`,Cc=A.div`
    position: relative;
    height: 132px;
    border-radius: var(--radius-sm);
    cursor: crosshair;
    touch-action: none;
    background:
        linear-gradient(to top, #000, transparent),
        linear-gradient(to right, #fff, hsl(${({$hue:e})=>e} 100% 50%));
`,wc=A.span`
    position: absolute;
    width: 12px;
    height: 12px;
    margin: -6px 0 0 -6px;
    border: 2px solid #fff;
    border-radius: 50%;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
    pointer-events: none;
`,Tc=A.input`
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
`,Ec=A.div`
    display: flex;
    gap: 5px;
`,Dc=A.input`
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
`,Oc=A.div`
    display: flex;
    gap: 5px;
`,kc=A.label`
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
`,Ac=A.span`
    color: var(--text-muted);
    font-size: 9px;
`,jc=A.input`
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
`,Mc=A.button`    display: grid;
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
`,Nc=A.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,Pc=A.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,Fc=A.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
`,Ic=A.div`
    position: relative;
`,Lc=A.button`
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
`,Rc=A.button`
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
`,zc=`#64748b`;function Bc(e){let t=e.replace(`#`,``);if(t.length!==6)return`#f9fafb`;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255>.62?`#0b0f19`:`#f9fafb`}function Vc({x:e,y:t,tags:n,allTags:r,colors:i,onChange:a,onClose:o}){let s=E(),[c,l]=(0,R.useState)(``),[u,d]=(0,R.useState)(`#2dd4bf`),f=(0,R.useRef)(null);(0,R.useEffect)(()=>{let e=e=>{e.target?.closest(`[data-tag-menu]`)||o()},t=e=>{e.key===`Escape`&&o()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`blur`,o),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`blur`,o)}},[o]);let p=[...new Set([...r,...n])].sort((e,t)=>e.localeCompare(t)),m=e=>i[e]??`#64748b`,h=e=>{a(n.includes(e)?n.filter(t=>t!==e):[...n,e])},g=(e,t)=>{a(n,{...i,[e]:t})},_=()=>{let e=c.trim();e.length!==0&&(a(n.includes(e)?n:[...n,e],{...i,[e]:u}),l(``))},v=Math.max(8,Math.min(e,window.innerWidth-272)),y=Math.max(8,Math.min(t+8,window.innerHeight-320));return(0,co.createPortal)((0,W.jsxs)(Hc,{"data-tag-menu":`true`,ref:f,style:{left:v,top:y},children:[(0,W.jsxs)(Uc,{children:[(0,W.jsx)(`span`,{children:s(`tags`)}),(0,W.jsx)(Wc,{onClick:o,title:s(`close`),type:`button`,children:(0,W.jsx)(gi,{size:11})})]}),(0,W.jsxs)(Gc,{children:[p.length===0&&(0,W.jsx)(Jc,{children:s(`no_tags_yet`)}),p.map(e=>{let t=m(e),r=n.includes(e);return(0,W.jsxs)(Kc,{children:[(0,W.jsx)(yc,{ariaLabel:s(`color_of_tag`,{tag:e}),title:s(`change_this_tag_s_color`),value:t,onChange:t=>g(e,t)}),(0,W.jsxs)(qc,{$color:t,$ink:Bc(t),$on:r,onClick:()=>h(e),type:`button`,children:[r&&(0,W.jsx)(hi,{size:11}),(0,W.jsx)(`span`,{children:e})]})]},e)})]}),(0,W.jsxs)(Yc,{children:[(0,W.jsx)(yc,{ariaLabel:s(`color_of_the_new_tag`),title:s(`color_of_the_new_tag`),value:u,onChange:d}),(0,W.jsx)(`input`,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_())},placeholder:s(`new_tag`),spellCheck:!1,value:c}),(0,W.jsx)(Xc,{onClick:_,type:`button`,children:s(`add`)})]})]}),document.body)}var Hc=A.div`
    position: fixed;
    z-index: 80;
    width: 264px;
    padding: 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${ze}
`,Uc=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 7px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-secondary);
`,Wc=A.button`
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
`,Gc=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    max-height: 200px;
    overflow-y: auto;
`,Kc=A.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,qc=A.button`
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
`,Jc=A.span`
    font-size: 11px;
    color: var(--text-muted);
`,Yc=A.div`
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
`,Xc=A.button`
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
`;function Zc({path:e,name:t,isDirectory:n,size:r=18}){let i=I(e,n);return i?(0,W.jsx)(`img`,{alt:``,height:r,src:i,style:{objectFit:`contain`},width:r}):n?(0,W.jsx)(Zr,{size:r}):(0,W.jsx)(ba,{name:ya(t),size:r})}var Qc=`application/x-yafm-paths`,$c=[Qc,`text/uri-list`];function el(e){return e?.types.some(e=>$c.includes(e.toLowerCase()))??!1}function tl(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(Qc);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(rl).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var nl=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function rl(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return nl?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function il(e){return`file:///`+e.replace(/\\/g,`/`).split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`)}function al(e,t,n=!0){e.dataTransfer.setData(Qc,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(il).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function ol({items:t,clipboardItems:n,clipboardMove:r,visible:i,position:a,currentDirectory:o,onPosition:s,onAdd:c,onRemove:l,onClear:u,onClose:d,onCopyToClipboard:f,onTransfer:p}){let m=E(),[h,g]=(0,R.useState)(()=>new Set),[_,v]=(0,R.useState)(!1),y=(0,R.useRef)(null),b=(0,R.useMemo)(()=>t.filter(e=>h.has(e.path)),[t,h]),x=(0,R.useMemo)(()=>n.filter(e=>h.has(e.path)),[n,h]),S=(0,R.useRef)(null);if((0,R.useEffect)(()=>{if(!i)return;let e=(e,t)=>{let n=S.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&el(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=tl(t);n.length!==0&&(t.preventDefault(),c(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[i,c]),!i)return null;let C=new Set([...t,...n].map(e=>e.path)),w=C.size>0&&[...C].every(e=>h.has(e)),ee=C.size,T=e=>{g(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},D=()=>{g(w?new Set:C)},O=e=>{y.current={x:e.clientX,y:e.clientY,left:a.x,top:a.y},e.currentTarget.setPointerCapture(e.pointerId),v(!0)},te=e=>{let t=y.current;t&&s({x:Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),y:Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y))})},k=e=>{y.current&&(y.current=null,v(!1),e.currentTarget.releasePointerCapture(e.pointerId))},ne=()=>{let e=b.map(e=>e.path);e.length!==0&&(l(e),g(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},A=()=>{let e=b.map(e=>e.path);e.length!==0&&f(e)},re=()=>{let e=new Map;for(let t of b)e.set(t.path,!0);for(let t of x)e.has(t.path)||e.set(t.path,r);let t=[...e].filter(([,e])=>e).map(([e])=>e),n=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&p(t,o,!0),n.length>0&&p(n,o,!1),g(new Set)},ie=(t,n)=>{let r=h.has(t.path);return(0,W.jsxs)(vl,{$checked:r,draggable:!0,onClick:()=>T(t.path),onDragStart:e=>{al(e,r&&h.size>0?[...new Set([...b,...x].map(e=>e.path))]:[t.path],n)},title:t.path,children:[(0,W.jsx)(yl,{$checked:r,onClick:e=>{e.stopPropagation(),T(t.path)},type:`button`,children:r&&(0,W.jsx)(hi,{size:8})}),(0,W.jsx)(Zc,{isDirectory:t.isDirectory,name:t.name,path:t.path,size:16}),(0,W.jsxs)(bl,{children:[(0,W.jsx)(xl,{children:t.name}),(0,W.jsx)(Sl,{children:e(t.path)})]})]},`${n?`tray`:`clipboard`}:${t.path}`)},j=e=>{el(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,W.jsxs)(sl,{$dragging:_,"data-tray":`true`,ref:S,style:{left:a.x,top:a.y},onDragEnter:j,onDragOver:j,onDrop:e=>{let{paths:t}=tl(e);t.length>0&&(e.preventDefault(),c(t))},children:[(0,W.jsxs)(cl,{onPointerDown:O,onPointerMove:te,onPointerUp:k,children:[(0,W.jsxs)(ll,{children:[(0,W.jsx)(Xi,{size:12}),m(`tray`),(0,W.jsx)(ul,{children:ee})]}),(0,W.jsxs)(dl,{onPointerDown:e=>e.stopPropagation(),children:[(0,W.jsx)(fl,{onClick:D,title:m(w?`select_none`:`select_all`),type:`button`,children:m(w?`none`:`all`)}),(0,W.jsx)(fl,{onClick:u,title:m(`remove_everything_from_the_tray`),type:`button`,children:m(`clear`)}),(0,W.jsx)(pl,{onClick:d,title:m(`hide_the_tray`),type:`button`,children:(0,W.jsx)(gi,{size:10})})]})]}),(0,W.jsxs)(ml,{children:[(0,W.jsxs)(gl,{children:[m(`in_this_app`),(0,W.jsx)(ul,{children:t.length})]}),t.length===0&&(0,W.jsx)(hl,{children:m(`drag_files_or_folders_here`)}),t.map(e=>ie(e,!0)),n.length>0&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(gl,{$clipboard:!0,children:[m(`clipboard`),(0,W.jsx)(ul,{children:n.length}),r&&(0,W.jsx)(_l,{children:m(`cut`)})]}),n.map(e=>ie(e,r))]})]}),(0,W.jsxs)(Cl,{children:[(0,W.jsx)(wl,{$plain:!0,disabled:b.length===0,onClick:A,title:m(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:m(`to_clipboard`)}),(0,W.jsx)(wl,{disabled:h.size===0||!o,onClick:re,type:`button`,children:m(`move_here`)}),(0,W.jsx)(wl,{$danger:!0,disabled:b.length===0,onClick:ne,type:`button`,children:m(`remove`)})]})]})}var sl=A.div`
    position: fixed;
    z-index: 55;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${lo}
    ${ze}
    overflow: hidden;
    user-select: none;
    cursor: ${({$dragging:e})=>e?`grabbing`:`default`};
    transition: box-shadow 160ms ease;
`,cl=A.div`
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
`,ll=A.span`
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
`,ul=A.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 400;
`,dl=A.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,fl=A.button`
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
`,pl=A.button`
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
`,ml=A.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,hl=A.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,gl=A.div`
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
`,_l=A.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,vl=A.div`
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
`,yl=A.button`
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
`,bl=A.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,xl=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Sl=A.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Cl=A.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,wl=A.button`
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
`,Tl={shares:[],webRunning:!1,webPort:0,urls:[],preferredUrl:null,deviceId:``,deviceName:``,fingerprint:``};async function El(){return D.available?await D.request(`share.list`):Tl}async function Dl(e,t){return D.available?await D.request(`share.add`,{path:e,mode:t}):Tl}async function Ol(e){return D.available?await D.request(`share.remove`,{id:e}):Tl}async function kl(e,t){return D.available?await D.request(`share.mode`,{id:e,mode:t}):Tl}async function Al(){return D.available?(await D.request(`share.peers`)).peers??[]:[]}async function jl(){return D.available?(await D.request(`share.peers.refresh`)).peers??[]:[]}async function Ml(e,t){D.available&&await D.request(`share.pair.start`,{host:e,port:t})}async function Nl(e,t){D.available&&await D.request(`share.pair.respond`,{requestId:e,accept:t})}async function Pl(e,t){D.available&&await D.request(`share.port`,{mode:t,port:e})}var Fl=`yafm://share/`;function Il(e){return e.toLowerCase().startsWith(Fl)}function Ll(e){if(!Il(e))return null;let[t,n,...r]=e.slice(13).split(`/`);return!t||!n?null:{deviceId:decodeURIComponent(t),shareId:decodeURIComponent(n),path:r.map(decodeURIComponent).join(`/`)}}function Rl(e,t,n=``){let r=`${Fl}${encodeURIComponent(e)}/${encodeURIComponent(t)}`,i=n.split(`/`).filter(Boolean).map(encodeURIComponent).join(`/`);return i.length>0?`${r}/${i}`:r}async function zl(e){let t=Ll(e);if(!t||!D.available)throw Error(`This shared folder is only available in the desktop app.`);let n=await D.request(`share.browse`,{deviceId:t.deviceId,shareId:t.shareId,path:t.path});return{path:Rl(t.deviceId,t.shareId,n.path??t.path),parent:n.parent===null||n.parent===void 0?null:Rl(t.deviceId,t.shareId,n.parent),total:n.entries?.length??0,signature:0,entries:n.entries??[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}}}async function Bl(e){let t=Ll(e);if(!t||!D.available)throw Error(`This shared file is only available in the desktop app.`);let n=await D.request(`share.download`,{deviceId:t.deviceId,shareId:t.shareId,path:t.path});if(!n.localPath)throw Error(n.error??`The file could not be downloaded.`);return n.localPath}async function Vl(e){await Pe(await Bl(e))}async function Hl(){return D.available?await D.request(`share.certificate`):null}async function Ul(e,t){return await D.request(`share.certificate.import`,{path:e,password:t})}async function Wl(){return await D.request(`share.certificate.reset`)}async function Gl(){return D.available?(await D.request(`share.devices.clear`)).devices??[]:[]}async function Kl(){return D.available?(await D.request(`share.devices.list`)).devices??[]:[]}async function ql(e,t,n){return D.available?(await D.request(`share.devices.set`,{id:e,state:t,permanent:n})).devices??[]:[]}async function Jl(e){return D.available?(await D.request(`share.devices.remove`,{id:e})).devices??[]:[]}async function Yl(){return D.available?(await D.request(`share.access.status`)).hasPassword:!1}async function Xl(e){return D.available?(await D.request(`share.access.password`,{password:e})).hasPassword:!1}var Zl=new Map,Ql=new Set,$l=0;function eu(){$l+=1;for(let e of Ql)e()}function tu(e,t){t?Zl.set(e,t):Zl.delete(e),eu()}function nu(e){return Zl.has(e)}function ru(e,t,n){Zl.get(e)?.(t,n)}function iu(e){return Ql.add(e),()=>Ql.delete(e)}function au(){return $l}function ou(e){return(0,R.useSyncExternalStore)(iu,au,au),{available:nu(e),open:(t,n)=>ru(e,t,n)}}function su(e){return[...Zl.keys()].filter(t=>t===e||t.startsWith(`${e}:`))}function cu(e){return(0,R.useSyncExternalStore)(iu,au,au),{available:su(e).length>0,open:(t,n)=>{let r=su(e).at(-1);r&&ru(r,t,n)}}}var lu=60,uu=[{id:`type`,label:`type`,width:150},{id:`size`,label:`size`,width:100},{id:`modified`,label:`modified`,width:150},{id:`created`,label:`created`,width:150},{id:`items`,label:`items`,width:70},{id:`linkCount`,label:`links`,width:70},{id:`linkStatus`,label:`link`,width:90},{id:`tags`,label:`tags`,width:150}],du=new Set,fu=`yafm.columnWidths`,pu=`yafm.reset-column-widths`,mu=64,hu=720,gu=160,_u=190,vu=120;function yu({listing:e,loading:t,error:r,find:i=hn,view:a,showImages:o,imageStripHeight:s=_u,onImageStripHeight:c,onSort:l,onSetTags:u,onOpen:f,onOpenFile:p,onSelectEntry:m,onOpenExternally:g,showCheckboxes:_=!0,openOnSingleClick:y=!1,shortcuts:x=en(),enableShortcuts:S=!0,refreshToken:C=0,onRefresh:w,onRename:ee,onClipboardChanged:T,cutPaths:D=du,onTransfer:O,onAddToTray:te,platform:k,onAddFavorite:ne,onRemoveFavorite:A,favoritePaths:re,onExtractArchive:ie,onOpenAsArchive:j,onAddToStartMenu:ae,onPaste:M,confirmDelete:oe=!1,previewVideoAudio:se=!1,previewVideoAutoplay:ce=!1,showDetails:le=!0,onPreviewInfo:ue,onActivate:de,groupOf:fe,onGridScroll:pe,gridFooter:me,allowBackgroundMenu:N=!0,readOnly:he=!1,onSelectionChange:ge,onSelectionCountChange:P,selectionMenuRequest:F,selectionMenuId:_e,singleSelect:ve=!1,pendingRename:ye=null,pendingRenameToken:be=0,selectMatchesToken:xe=0,onLoadMore:Se,onLoadRest:Ce,onEnsureComplete:we,selectAllToken:Te=0}){let I=E(),Ee=jn(),De=(0,R.useRef)(null),Oe=(0,R.useRef)(null),ke=(0,R.useRef)(null),Ae=(0,R.useRef)(null),je=(0,R.useRef)(0),Me=(0,R.useRef)(null),[Ne,Pe]=(0,R.useState)({top:0,height:640}),Fe=(0,R.useRef)(null),Ie=(0,R.useRef)(null),Le=(0,R.useRef)(!1),Re=(0,R.useRef)(!1),ze=(0,R.useRef)(null),Be=(0,R.useRef)(null),[Ve,He]=(0,R.useState)(null),[Ue,We]=(0,R.useState)(s),[L,Ke]=(0,R.useState)(()=>new Set),[qe,Je]=(0,R.useState)(()=>Ba(fu)??{}),Ye=(0,R.useRef)(L),Xe=(0,R.useRef)([]);Ye.current=L,(0,R.useEffect)(()=>ge?.([...L]),[L,ge]),(0,R.useEffect)(()=>P?.(L.size),[L,P]),(0,R.useEffect)(()=>{let e=F;if(!e||e.token===$e.current)return;$e.current=e.token;let t=[...Ye.current];t.length!==0&&(Qe({x:e.x,y:e.y,paths:t,background:!1}),xt().then(ft,()=>ft(!1)))},[F]);let[Ze,Qe]=(0,R.useState)(null),$e=(0,R.useRef)(0),[et,tt]=(0,R.useState)(null),[nt,rt]=(0,R.useState)(null),[it,at]=(0,R.useState)(null),ot=(0,R.useRef)(it);ot.current=it;let st=(0,R.useRef)(0),ct=(0,R.useRef)(de);ct.current=de;let[lt,ut]=(0,R.useState)(()=>{let e=Ra(`yafm.preview.width`,320);return e>=220?e:320}),dt=(0,R.useCallback)(e=>{ut(e),za(`yafm.preview.width`,e)},[]),[z,ft]=(0,R.useState)(!1),pt=(0,R.useCallback)((e,t)=>{let n=[...Ye.current];n.length!==0&&(Qe({x:e,y:t,paths:n,background:!1}),xt().then(ft,()=>ft(!1)))},[]);(0,R.useEffect)(()=>{if(_e)return tu(_e,L.size>0?pt:null),()=>tu(_e,null)},[_e,L,pt]),(0,R.useEffect)(()=>{Ke(new Set),at(null),Qe(null),Ie.current=null},[e?.path]),(0,R.useEffect)(()=>{We(s)},[s]),(0,R.useEffect)(()=>{Ke(new Set),at(null),Ie.current=null},[C]);let mt=e=>{Fe.current={y:e.clientY,height:Ue},e.currentTarget.setPointerCapture(e.pointerId)},ht=e=>{let t=Fe.current;if(!t)return;let n=Math.max(vu,Math.round(window.innerHeight*.7));We(Math.min(n,Math.max(vu,t.height+t.y-e.clientY)))},gt=e=>{Fe.current&&(Fe.current=null,e.currentTarget.releasePointerCapture(e.pointerId),c?.(Ue))},_t=()=>{We(_u),c?.(_u)},B=i.query.length>0,vt=(0,R.useMemo)(()=>uu.filter(e=>a.columns?.includes(e.id)),[a.columns]),yt=a.columns?.includes(`linkTarget`)??!1,St=(0,R.useCallback)(e=>Math.min(hu,Math.max(mu,qe[e.id]??e.width)),[qe]),wt=(0,R.useMemo)(()=>`minmax(160px, 1fr) ${vt.map(e=>`${St(e)}px`).join(` `)}`.trim(),[vt,St]),Tt=(0,R.useRef)(null),Et=(0,R.useRef)(null),Dt=()=>Math.floor(Et.current?.getBoundingClientRect().width??gu),Mt=e=>{let t=vt[0];t&&(e.preventDefault(),e.stopPropagation(),Tt.current={left:{id:t.id,start:St(t)},startX:e.clientX,nameStart:Dt()})},Nt=(e,t)=>{let n=vt[t],r=vt[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),Tt.current={left:{id:n.id,start:St(n)},right:{id:r.id,start:St(r)},startX:e.clientX,nameStart:0})},Pt=e=>Je(t=>{let n={...t};return delete n[e],Va(fu,n),n});(0,R.useEffect)(()=>{let e=e=>{let t=Tt.current;if(!t)return;let n=e.clientX-t.startX;Je(e=>{if(!t.right){let r=Math.max(0,t.nameStart-gu),i=Math.min(Math.min(hu,t.left.start+r),Math.max(mu,t.left.start-n));return e[t.left.id]===i?e:{...e,[t.left.id]:i}}let r=t.left.start+t.right.start,i=Math.min(hu,Math.max(mu,t.left.start+n)),a=Math.min(Math.min(hu,r-mu),Math.max(Math.max(mu,r-hu),i));return{...e,[t.left.id]:a,[t.right.id]:r-a}})},t=()=>{Tt.current&&(Tt.current=null,Je(e=>(Va(fu,e),e)))};return window.addEventListener(`pointermove`,e),window.addEventListener(`pointerup`,t),window.addEventListener(`pointercancel`,t),()=>{window.removeEventListener(`pointermove`,e),window.removeEventListener(`pointerup`,t),window.removeEventListener(`pointercancel`,t)}},[]),(0,R.useEffect)(()=>{let e=()=>Je(()=>(Va(fu,{}),{}));return window.addEventListener(pu,e),()=>window.removeEventListener(pu,e)},[]);let Lt=(0,R.useMemo)(()=>({query:i?.query??``,matchCase:i?.matchCase??!1,regex:i?.regex??!1}),[i?.query,i?.matchCase,i?.regex]),Rt=i?.mode??`dim`,zt=(0,R.useDeferredValue)(Lt),Vt=(0,R.useRef)(null),V=(0,R.useMemo)(()=>{if(!e)return[];let t=e.git?new Map(Object.entries(e.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,n=e.repositories?new Set(e.repositories):null,r=[e.path,e.signature,e.ordered??!1,e.tags,e.git,e.repositories,a.sort===`size`||a.sort===`items`?e.folderSizes:null,a.sort===`size`||a.sort===`items`?e.counts:null,B,zt,Rt,Ee,a.sort,a.sortDescending,I,D],i=r=>{let i=r.isDirectory?Mn(Ee,r.fullPath):void 0,a=i?.name||r.name;return{entry:r,place:i,label:a,ranges:B?gn(a,zt):null,tags:e.tags[r.name]??[],git:t?.get(r.name.toLowerCase())??null,repository:r.isDirectory&&(n?.has(r.name)??!1),cut:D.has(r.fullPath)}},o=Vt.current,s=o!==null&&r.length===o.shape.length&&r.every((e,t)=>e===o.shape[t]),c=o!==null&&s&&o.entries.length<=e.entries.length&&(o.entries.length===0||o.entries[0]===e.entries[0]&&o.entries[o.entries.length-1]===e.entries[o.entries.length-1]),l=e.ordered&&(a.sort===`modified`||a.sort===`created`),u=wu(a,e,I),d;if(c&&o!==null){let t=[];for(let n=o.entries.length;n<e.entries.length;n++){let r=i(e.entries[n]);B&&Rt!==`dim`&&r.ranges===null||t.push(r)}d=l?t.length===0?o.rows:[...o.rows,...t]:t.length>4e3?Tu([...o.rows,...t],a,e,I):Eu(o.rows,t,u)}else{let t=e.entries.map(i).filter(e=>!B||Rt===`dim`||e.ranges!==null);d=l?t:Tu(t,a,e,I)}return Vt.current={shape:r,entries:e.entries,rows:d},d},[e?.entries,e?.tags,e?.path,e?.signature,e?.ordered,e?.git,a.sort===`size`||a.sort===`items`?e?.folderSizes:null,a.sort===`size`||a.sort===`items`?e?.counts:null,B,zt,Rt,Ee,a.sort,a.sortDescending,I,D]);Xe.current=V,(0,R.useEffect)(()=>{Te!==0&&Ke(new Set(Xe.current.map(e=>e.entry.fullPath)))},[Te]),(0,R.useEffect)(()=>{xe!==0&&Ke(new Set(Xe.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[xe]);let Ht=Math.max(40,a.iconSize+20),Ut=(Se!==void 0||Ce!==void 0)&&!B?Math.max(V.length,e?.total??0):V.length,Wt=Math.min(Math.max(0,Math.floor(Ne.top/Ht)-4),Ut),Gt=Math.min(Ut,Wt+Math.ceil(Ne.height/Ht)+10),Kt=Math.min(Gt,V.length),Jt=(0,R.useMemo)(()=>V.slice(Math.min(Wt,V.length),Kt),[V,Wt,Kt]),Yt=Math.max(0,Gt-Math.max(Wt,V.length));(0,R.useEffect)(()=>{V.length===0||Ut<=V.length||(Wt>=V.length?Ce?Ce():Se?.():Gt>=V.length&&Se?.())},[Se,Ce,V.length,Ut,Wt,Gt]),(0,R.useEffect)(()=>{let e=Ae.current;if(!e||a.mode!==`list`)return;e.scrollTop=0,Pe({top:0,height:e.clientHeight});let t=()=>Pe(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[a.mode]),(0,R.useEffect)(()=>{Pe(e=>({...e,top:0})),Ae.current&&(Ae.current.scrollTop=0)},[e?.path]),(0,R.useEffect)(()=>{if(i.currentPath){if(a.mode===`list`){let e=V.findIndex(e=>e.entry.fullPath===i.currentPath),t=Ae.current;if(e<0||!t)return;let n=e*Ht;(n<t.scrollTop||n+Ht>t.scrollTop+t.clientHeight)&&(t.scrollTop=Math.max(0,n-t.clientHeight/2))}else De.current?.scrollIntoView({block:`nearest`})}},[i.currentPath,a.mode,V,Ht]);let[Xt,Zt]=(0,R.useState)({section:0,line:0}),[Qt,$t]=(0,R.useState)({columns:0,header:44,gap:10,margin:22}),tn=(0,R.useRef)(null),nn=a.mode===`grid`,rn=(0,R.useMemo)(()=>{if(!nn)return[];if(!fe)return ku(V,Ou);let e=[];for(let t of V){let n=fe(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,rows:[t]}):r.rows.push(t)}return e},[V,nn,fe]);(0,R.useLayoutEffect)(()=>{let e=ze.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:Qt.margin;$t(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,an]=(0,R.useState)(0);(0,R.useEffect)(()=>{let e=ze.current;if(!e||a.mode!==`grid`)return;let t=new ResizeObserver(()=>an(e=>e+1));return t.observe(e),()=>t.disconnect()},[a.mode]);let on=(0,R.useMemo)(()=>{let e=a.gridSize,t=Math.max(1,Qt.columns),{header:n,gap:r,margin:i}=Qt,o=0;return{items:rn.map((a,s)=>{let c=Math.ceil(a.rows.length/t),l=c===0?0:c*e+(c-1)*r,u={section:a,start:o,height:n+l};return o=u.start+u.height+(s===rn.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:o}},[rn,Qt,a.gridSize]),sn=(0,R.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=on;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(Xt.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.rows.length/t)),u=Math.min(Math.max(Xt.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.rows.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,rows:c.section.rows.slice(l,l+d),total:c.section.rows.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[on,Xt]),cn=(0,R.useRef)(null);(0,R.useLayoutEffect)(()=>{let e=ze.current,t=tn.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=Hu(on,Math.max(0,r-e.clientHeight/2));Zt(e=>e.section===i.section&&e.line===i.line?e:i)},[on.columns,on.tile,on.header,on.gap,on.margin]),(0,R.useLayoutEffect)(()=>{let e=cn.current,t=ze.current,n=tn.current;if(cn.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTop=Math.max(0,r+e.top-t.clientHeight/3)},[Xt]);let dn=(0,R.useRef)(0),U=(0,R.useCallback)(e=>{dn.current===0&&(dn.current=requestAnimationFrame(()=>{dn.current=0;let t=tn.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=sn;if(r<a-2||r+i*1.5>a+o){let e=Hu(on,Math.max(0,r-i));Zt(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&Se?.()}))},[on,sn,Se]);(0,R.useEffect)(()=>()=>{je.current!==0&&cancelAnimationFrame(je.current),dn.current!==0&&cancelAnimationFrame(dn.current)},[]);let fn=(0,R.useCallback)(e=>{for(let t=0;t<on.items.length;t++){let r=on.items[t].section.rows.findIndex(t=>n(t.entry.fullPath,e));if(r<0)continue;let i=Math.floor(r/on.columns),a=on.items[t].start+(i>0?on.header+i*(on.tile+on.gap):0);return cn.current={top:a},Zt({section:t,line:i}),!0}return!1},[on]);(0,R.useEffect)(()=>{let e=Oe.current;if(!e||e.length===0)return;let t=e.filter(e=>V.some(t=>n(t.entry.fullPath,e)));if(t.length===0)return;Oe.current=null;let r=t[0],i=V.findIndex(e=>n(e.entry.fullPath,r));Ke(new Set(t)),Ie.current=r,a.mode===`list`&&Ae.current&&i>=0?Ae.current.scrollTop=Math.max(0,i*Ht-Ae.current.clientHeight/2):fn(r)},[V,Ht,a.mode,fn]),(0,R.useEffect)(()=>{cn.current=null,Zt({section:0,line:0}),ze.current&&(ze.current.scrollTop=0)},[e?.path]),(0,R.useEffect)(()=>{Xt.section<rn.length||(cn.current=null,Zt({section:0,line:0}),ze.current&&(ze.current.scrollTop=0))},[rn.length,Xt.section]),(0,R.useEffect)(()=>{i.currentPath&&a.mode===`grid`&&fn(i.currentPath)},[i.currentPath,fn,a.mode]);let mn=(0,R.useMemo)(()=>o?V.filter(e=>!e.entry.isDirectory&&Dn(e.entry.name)):[],[V,o]),_n=mn.length,vn=(0,R.useMemo)(()=>mn.slice(0,lu),[mn]),yn=(0,R.useMemo)(()=>o?ku(vn,Du):[],[vn,o]),bn=(0,R.useMemo)(()=>yn.flatMap(e=>e.rows.map(e=>e.entry.fullPath)),[yn]),xn=bn.filter(e=>L.has(e)).length,Sn=bn.length>0&&xn===bn.length,Cn=xn>0&&!Sn,wn=(0,R.useMemo)(()=>V.map(e=>e.entry.fullPath),[V]),Tn=(0,R.useMemo)(()=>nn?rn.flatMap(e=>e.rows.map(e=>e.entry.fullPath)):wn,[wn,nn,rn]),En=V.length>0&&L.size>=V.length,On=L.size>0&&!En,kn=()=>{ve||(En?Rn():Ke(new Set(wn)))},An=(0,R.useCallback)((e,t)=>{ve||e.length===0||(Ke(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(Ie.current=e[0]??null))},[ve]),Nn=e?.path??``,Pn=(0,R.useCallback)((e,t)=>{if(ve){Ie.current=t,Ke(new Set([t]));return}let n=e.ctrlKey||e.metaKey;Ke(r=>{if(e.shiftKey&&Ie.current!==null){let e=wn.indexOf(Ie.current),i=wn.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(wn[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),Ie.current=t,e}return Ie.current=t,new Set([t])})},[wn,ve]),Fn=(0,R.useCallback)((e,t)=>{Re.current=!1,Pn(e,t)},[Pn]),In=(0,R.useCallback)((e,t)=>{Re.current=!0,Pn(e,t)},[Pn]),Ln=(0,R.useCallback)(e=>{ve?(Ie.current=e,Ke(new Set([e]))):(Ie.current=e,Ke(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[ve]),Rn=(0,R.useCallback)(()=>{Ie.current=null,Re.current=!1,Ke(new Set)},[]);(0,R.useEffect)(()=>{if(be===0||!ye||st.current===be||!e?.entries.some(e=>e.fullPath===ye))return;st.current=be,Ie.current=ye,Ke(new Set([ye])),at({path:ye,value:v(ye)});let t=V.findIndex(e=>e.entry.fullPath===ye),n=Ae.current;if(!(t<0||!n)){if(a.mode===`list`){let e=t*Ht;n.scrollTop=Math.max(0,e-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(ye)}"]`)?.scrollIntoView({block:`nearest`})})}},[Ae,e,ye,be,Ht,V,a.mode]),(0,R.useEffect)(()=>{if(!it)return;let e=V.findIndex(e=>e.entry.fullPath===it.path),t=Ae.current;if(!(e<0||!t)){if(a.mode===`list`){let n=e*Ht;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(it.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[Ae,it,Ht,V,a.mode]);let zn=(0,R.useCallback)(()=>Qe(null),[]),Bn=(0,R.useCallback)((e,t)=>{e.isDirectory?f(e.fullPath,ln(t)):p?.(e.fullPath,ln(t))},[f,p]),Vn=(0,R.useCallback)((e,t,n)=>{He({entry:e,x:t,y:n})},[]),Hn=(0,R.useRef)(null),Un=(0,R.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path;al(e,L.has(n)?[...L]:[n])},[L]),Wn=(0,R.useCallback)(e=>{if(!el(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);Hn.current=t?.dataset.directory===`true`?t.dataset.path??Nn:Nn,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[Nn]),Gn=(0,R.useCallback)(e=>{if(he)return;let{paths:t,move:n}=tl(e),r=Hn.current??Nn;Hn.current=null,t.length!==0&&O&&(e.preventDefault(),O(t,r,!e.ctrlKey&&n))},[Nn,O,he]),Kn=(0,R.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),he||!t&&!N)return;let n=Ye.current;t&&!n.has(t)&&Ke(new Set([t])),t&&(Ie.current=t);let r=t?n.has(t)?[...n]:[t]:[];Qe({x:e.clientX,y:e.clientY,paths:r,background:!t}),xt().then(ft,()=>ft(!1))},[N,Nn]),qn=(0,R.useCallback)(()=>w?.(),[w]),Jn=(e,t)=>{Ie.current=e,Ke(new Set([e])),t&&at({path:e,value:v(e)}),qn()},Yn=et&&(0,W.jsx)(zo,{initialDirectory:Nn,initialName:et.name,onCancel:()=>tt(null),onCompress:async e=>{let t=await qt(et.paths,e);return!t.ok||!t.path?(Ja(t.error??I(`could_not_create_the_archive`)),!1):(Jn(t.path,!1),!0)}}),Xn=async(e,t=!1)=>{let n=e,r=t;if(e.some(Il)){let t=[];for(let n of e)if(!Il(n))t.push(n);else{if(Xe.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){Ja(I(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await Bl(n))}catch(e){Ja(e instanceof Error?e.message:I(`the_file_could_not_be_copied`));return}}n=t,r=!1}await bt(n,r)&&(ft(!0),T?.())},Zn=async e=>{if(!e)return;let t=await Ot(e);t.cancelled||(t.ok?(Oe.current=t.created,qn(),M?.()):Ja(I(`nothing_on_the_clipboard_could_be_pasted_here`)))},Qn=async(e,t=!1)=>{if(!Nn)return;let n=e===null?await jt(Nn,t):await Ft(Nn,e);!n.ok||n.path===null?Ja(n.error??I(`could_not_create_the_item`)):(Ie.current=n.path,Ke(new Set([n.path])),at({path:n.path,value:v(n.path)}),qn())},$n=e=>{Ke(new Set([e.fullPath])),Ie.current=e.fullPath,at({path:e.fullPath,value:e.name})},er=(0,R.useCallback)(e=>at(t=>t&&{...t,value:e}),[]),tr=(0,R.useCallback)(()=>at(null),[]),nr=(0,R.useCallback)(async()=>{let e=ot.current;if(at(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=Xe.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name)return;let r=await At(e.path,t);r.ok?(Rn(),r.path&&ee?.(e.path,r.path),qn(),window.setTimeout(()=>qn(),250)):Ja(r.error??I(`could_not_rename_the_entry`))},[Rn,ee,qn,I]),rr=async(e,t=!1)=>{if((t||oe)&&!await G(e,t))return;let n=t,r=await kt(e,n);if(!r.ok&&r.needsPermanent){if(!await G(e,!0))return;n=!0,r=await kt(e,!0)}if(!r.ok&&r.needsRunningConfirm){if(!await K(e,n,r.running??[],!1))return;r=await kt(e,n,!0)}if(!r.ok&&!r.needsRunningConfirm&&(r.running?.length??0)>0)await K(e,n,r.running??[],!0);else if(r.ok)Rn(),qn();else{if(r.cancelled)return;Ja(r.error??I(n?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},G=(0,R.useCallback)((e,t)=>new Promise(n=>rt({paths:e,permanent:t,resolve:n})),[]),K=(0,R.useCallback)((e,t,n,r)=>new Promise(i=>rt({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),ir=(0,R.useCallback)(e=>{rt(t=>(t?.resolve(e),null))},[]),ar=(0,R.useCallback)(()=>Re.current&&Be.current!==null,[]),or=(0,R.useCallback)(()=>ar()?bn:Tn,[ar,bn,Tn]),q=(0,R.useCallback)(e=>{let t=ar(),n=t?Be.current:a.mode===`grid`?ze.current:Ae.current;if(!n||!t&&a.mode===`list`&&(e===`left`||e===`right`))return;let r=or();if(r.length===0)return;let i=Ie.current&&r.includes(Ie.current)?Ie.current:L.size===1?[...L][0]:null,o=[...n.querySelectorAll(`[data-path]`)],s=i?o.find(e=>e.dataset.path===i):void 0,c=i?r.indexOf(i):-1,l=e===`left`?-1:1,u;u=s?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:xu(o,s.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):o[0]?.dataset.path??r[0],u&&(Ke(new Set([u])),Ie.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[or,L,ar,a.mode]);(0,R.useEffect)(()=>{if(!S||Ze)return;let e=e=>{if(pn(e.target))return;ct.current?.();let t=un(e),n=[...L],r=n.length===1?V.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),q(t.slice(5));else if(t===`home`||t===`end`){let n=or();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];Ke(new Set([r])),Ie.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else H(x,`copy`,t)&&i(()=>{n.length>0&&Xn(n)}),H(x,`duplicate`,t)&&i(()=>{n.length!==0&&Nn&&Ct(n,Nn,!1).then(e=>{e.ok&&(e.created.length>0&&Ke(new Set(e.created)),qn())})}),H(x,`cut`,t)&&i(()=>{n.length>0&&Xn(n,!0)}),H(x,`paste`,t)&&i(()=>void Zn(Nn)),H(x,`delete`,t)&&i(()=>{n.length>0&&rr(n)}),H(x,`deletePermanently`,t)&&i(()=>{n.length>0&&rr(n,!0)}),H(x,`selectAll`,t)&&i(()=>{let e=Le.current&&o&&vn.length>0?vn.map(e=>e.entry.fullPath):wn;Ke(new Set(e)),we?.(),Ie.current=e[0]??null}),H(x,`invertSelection`,t)&&i(()=>{Ke(new Set(wn.filter(e=>!L.has(e)))),Ie.current=wn[0]??null}),H(x,`rename`,t)&&r&&i(()=>void $n(r)),H(x,`open`,t)&&r&&i(()=>{r.isDirectory?f(r.fullPath):p?.(r.fullPath)}),H(x,`newFolder`,t)&&i(()=>void Qn(null)),H(x,`terminal`,t)&&i(()=>void Bt(Nn)),H(x,`properties`,t)&&i(()=>void It(n.length>0?n:Nn?[Nn]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[wn,Xn,Qn,Nn,S,Ze,f,p,or,Zn,rr,$n,V,L,x,q]);let sr=nt?.running?(0,W.jsx)(Qo,{confirmLabel:nt.permanent?I(`delete`):I(`move`),message:nt.blocked?I(`programs_are_using_target_close_them_and_try_again`,{programs:Wu(nt.programs),target:nt.paths.length===1?I(`this_item`):I(`count_items`,{count:nt.paths.length})}):I(`programs_are_using_target_continue`,{programs:Wu(nt.programs),target:nt.paths.length===1?I(`this_item`):I(`count_items`,{count:nt.paths.length})}),onCancel:()=>ir(!1),onConfirm:nt.blocked?void 0:()=>ir(!0),programs:nt.programs??[]}):nt?(0,W.jsx)(Ge,{confirmLabel:nt.permanent?I(`delete`):I(`move`),danger:nt.permanent,message:nt.permanent?I(`permanently_delete_target_this_cannot_be_undone`,{target:nt.paths.length===1?I(`this_item`):I(`count_items`,{count:nt.paths.length})}):I(`move_target_to_the_recycle_bin`,{target:nt.paths.length===1?I(`this_item`):I(`count_items`,{count:nt.paths.length})}),onCancel:()=>ir(!1),onConfirm:()=>ir(!0),open:!0,title:nt.permanent?I(`delete_permanently`):I(`move_to_the_recycle_bin`)}):null,J=(0,R.useMemo)(()=>{if(!e||L.size===0)return null;let t=wn.find(e=>L.has(e));return t?V.find(e=>e.entry.fullPath===t)?.entry??null:null},[wn,e,V,L]),cr=(0,R.useMemo)(()=>{if(!e)return null;let t=e.entries.reduce((t,n)=>t+(n.isDirectory?e.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=e.entries.length;return{name:v(e.path)||e.path,path:e.path,isDirectory:!0,size:t,modified:0,fields:[{label:I(`type`),value:I(`folder`)},{label:I(`location`),value:e.parent??`—`},{label:I(`path`),value:e.path},{label:I(`size`),value:h(t)},{label:I(`items`),value:b(I,n,`k_1_item`,`count_items`)},{label:I(`modified`),value:`—`},{label:I(`created`),value:`—`},{label:I(`attributes`),value:`—`}]}},[e,I]),lr=(0,R.useMemo)(()=>{if(!J||!e)return null;let t=J.isDirectory?e.folderSizes[J.name]:void 0,n=e.tags[J.name]??[],r=J.name.lastIndexOf(`.`),i=r>0&&r<J.name.length-1?J.name.slice(r+1).toUpperCase():`—`;return{name:J.name,path:J.fullPath,isDirectory:J.isDirectory,size:J.size,modified:J.modified,created:J.created,fields:[{label:I(`type`),value:Sa(J.name,J.isDirectory,J.linkTarget,I)},...J.isDirectory&&e.repositories?.includes(J.name)?[{label:I(`git`),value:I(`git_repository`)}]:[],...J.isEncrypted?[{label:I(`encryption`),value:I(`password_required`)}]:[],{label:I(`extension`),value:J.isDirectory?`—`:i},{label:I(`location`),value:e.path},{label:I(`full_path`),value:J.fullPath},{label:I(`size`),value:J.isDirectory?t===void 0?`—`:h(t):h(J.size)},...J.isDirectory?[{label:I(`items`),value:`${e.counts[J.name]??`—`}`}]:[],{label:I(`modified`),value:d(J.modified),time:J.modified},{label:I(`created`),value:d(J.created),time:J.created},{label:I(`link_status`),value:J.linkTarget==null?J.linkCount>1?I(`hard_link`):`—`:J.linkValid?`ok`:I(`broken`)},...J.linkTarget?[{label:I(`target`),value:J.linkTarget}]:[],...J.linkCount>1?[{label:I(`links`),value:String(J.linkCount)}]:[],{label:I(`attributes`),value:[J.isHidden?I(`hidden`):``,J.isSystem?I(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:I(`tags`),value:n.join(`, `)}]:[]]}},[e,J,I]),ur=Ze?.paths.length===1?Ze.paths[0]:null,dr=ur?V.find(e=>e.entry.fullPath===ur)?.entry:void 0,fr=dr?{path:dr.fullPath,isDirectory:dr.isDirectory}:null,pr=lr??cr,mr=(0,R.useRef)(ue);mr.current=ue,(0,R.useEffect)(()=>{mr.current?.(pr)},[ue,pr]);let hr=le&&pr&&(0,W.jsx)(bs,{info:pr,onWidth:dt,selectionNote:L.size>1?b(I,L.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:se,videoAutoplay:ce,width:lt});return r&&!e?(0,W.jsx)(af,{children:(0,W.jsx)(sf,{children:r})}):!e&&!t?(0,W.jsx)(af,{children:(0,W.jsx)(of,{children:I(`nothing_selected`)})}):a.mode===`grid`?(0,W.jsxs)(ud,{onPointerDown:de,children:[(0,W.jsxs)(dd,{children:[(0,W.jsxs)(yd,{ref:ze,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Rn()},onContextMenu:e=>Kn(e),onDragOver:Wn,onDragStart:Un,onDrop:Gn,onScroll:e=>{let t=e.currentTarget;pe?.(t),U(t)},children:[_&&V.length>0&&(0,W.jsxs)(sd,{children:[(0,W.jsx)(ad,{$checked:!ve&&En,$partial:!ve&&On,"aria-label":I(En?`select_none`:`select_all`),disabled:ve,onClick:e=>{e.stopPropagation(),kn()},title:I(En?`select_none`:`select_all`),type:`button`,children:En?(0,W.jsx)(hi,{size:10}):On?(0,W.jsx)(od,{}):null}),(0,W.jsx)(`span`,{children:I(En?`select_none`:`select_all`)})]}),t&&!e?(0,W.jsx)(Td,{$size:a.gridSize,children:(0,W.jsx)(Yu,{size:a.gridSize})}):(0,W.jsxs)(`div`,{ref:tn,children:[(0,W.jsx)(bd,{"aria-hidden":`true`,style:{height:sn.top}}),(0,W.jsx)(Zu,{counts:e?.counts,currentPath:B?i.currentPath:null,groups:sn.parts,gridSize:a.gridSize,innerRef:De,onContextMenu:Kn,onOpen:f,onOpenFile:p,onRenameCancel:tr,onRenameChange:er,onRenameCommit:nr,onSelect:Fn,onToggle:Ln,onTogglePaths:ve?void 0:An,openOnSingleClick:y,renaming:it,searching:B,selected:L,showCheckboxes:_,showTarget:yt}),(0,W.jsx)(bd,{"aria-hidden":`true`,style:{height:Math.max(0,sn.total-sn.top-sn.height)}})]}),!t&&e&&V.length===0&&(0,W.jsx)(rf,{children:(0,W.jsx)(of,{children:r??(B&&i.mode===`hide`?I(`no_entries_match_the_search`):I(`this_folder_is_empty`))})}),me]}),Ze&&(0,W.jsx)(Co,{canPaste:z,directory:Nn,platform:k,allowCompression:!0,menu:Ze,onAddToTray:te,onAddFavorite:ne,onRemoveFavorite:A,favoritePaths:re,onExtractArchive:ie,onOpenAsArchive:j,onAddToStartMenu:ae,onArchiveCreated:Jn,gitEntries:e?.git?.entries,onGitChanged:qn,onClose:zn,onCompressTo:(e,t)=>tt({paths:e,name:t}),onCopy:Xn,onCreateFile:e=>void Qn(e),onCreateFolder:e=>void Qn(null,e),onDelete:rr,onOpen:f,onOpenFile:p,onPaste:Zn,onRefresh:qn,onRename:e=>{let t=V.find(t=>t.entry.fullPath===e)?.entry;t&&$n(t)},shortcuts:x,target:fr}),Yn,sr]}),hr]}):(0,W.jsxs)(ud,{onPointerDown:de,children:[(0,W.jsxs)(dd,{children:[(0,W.jsxs)(fd,{onScroll:e=>{Ae.current&&Ae.current.scrollLeft!==e.currentTarget.scrollLeft&&(Ae.current.scrollLeft=e.currentTarget.scrollLeft)},ref:ke,style:{gridTemplateColumns:wt},children:[(0,W.jsxs)(nd,{ref:Et,children:[_&&(0,W.jsx)(ad,{$checked:!ve&&En,$partial:!ve&&On,"aria-label":I(En?`select_none`:`select_all`),disabled:ve,onClick:e=>{e.stopPropagation(),kn()},title:I(En?`select_none`:`select_all`),type:`button`,children:En?(0,W.jsx)(hi,{size:10}):On?(0,W.jsx)(od,{}):null}),(0,W.jsxs)(pd,{onClick:()=>l(`name`),type:`button`,children:[I(`name`),bu(a,`name`)]}),(0,W.jsx)(id,{"aria-label":I(`resize_column`),onDoubleClick:()=>vt[0]&&Pt(vt[0].id),onPointerDown:Mt,role:`separator`})]}),vt.map((e,t)=>(0,W.jsxs)(rd,{children:[(0,W.jsxs)(pd,{onClick:()=>l(e.id),type:`button`,children:[I(e.label),bu(a,e.id)]}),t<vt.length-1&&(0,W.jsx)(id,{"aria-label":I(`resize_column`),onDoubleClick:()=>Pt(e.id),onPointerDown:e=>Nt(e,t),role:`separator`})]},e.id))]}),(0,W.jsxs)(md,{onClick:e=>{e.target===e.currentTarget&&Rn()},onContextMenu:e=>Kn(e),onDragOver:Wn,onDragStart:Un,onDrop:Gn,onScroll:e=>{let t=e.currentTarget;ke.current&&ke.current.scrollLeft!==t.scrollLeft&&(ke.current.scrollLeft=t.scrollLeft),Me.current=t,je.current===0&&(je.current=requestAnimationFrame(()=>{je.current=0;let e=Me.current;e&&Pe(t=>t.top===e.scrollTop&&t.height===e.clientHeight?t:{top:e.scrollTop,height:e.clientHeight})}))},ref:Ae,children:[t&&!e?(0,W.jsx)(qu,{template:wt,columns:vt.length}):(0,W.jsxs)(W.Fragment,{children:[Wt>0&&(0,W.jsx)(`div`,{style:{height:Wt*Ht}}),Jt.map(t=>{let n=t.entry.fullPath;return(0,W.jsx)($u,{current:B&&n===i.currentPath,dim:B&&t.ranges===null,height:Ht,iconSize:a.iconSize,innerRef:De,folderSizes:e.folderSizes,counts:e.counts,tagColors:e.tagColors,onContextMenu:Kn,onOpen:Bn,onRenameCancel:tr,onRenameChange:er,onRenameCommit:nr,onSelect:Fn,onTagEdit:Vn,onToggle:Ln,openOnSingleClick:y,renaming:it?.path===n?{value:it.value}:null,row:t,selected:L.has(n),showCheckboxes:_,showTarget:yt,template:wt,visible:vt},n)}),Yt>0&&Array.from({length:Yt},(e,t)=>(0,W.jsx)(Ju,{height:Ht},`pending-${t}`)),Gt<Ut&&(0,W.jsx)(`div`,{style:{height:(Ut-Gt)*Ht}})]}),!t&&e&&V.length===0&&(0,W.jsx)(af,{children:(0,W.jsx)(of,{children:r??(B&&i.mode===`hide`?I(`no_entries_match_the_search`):I(`this_folder_is_empty`))})})]}),o&&mn.length>0&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(hd,{onDoubleClick:_t,onPointerDown:mt,onPointerMove:ht,onPointerUp:gt,title:I(`drag_to_resize_double_click_to_reset`)}),(0,W.jsxs)(gd,{onPointerEnter:()=>{Le.current=!0},onPointerLeave:()=>{Le.current=!1},style:{height:Ue},children:[(0,W.jsxs)(_d,{children:[_&&!ve&&bn.length>0&&(0,W.jsx)(ad,{$checked:Sn,$partial:Cn,"aria-label":I(Sn?`select_none`:`select_all`),disabled:ve,onClick:e=>{e.stopPropagation(),An(bn,!Sn)},title:I(Sn?`select_none`:`select_all`),type:`button`,children:Sn?(0,W.jsx)(hi,{size:10}):Cn?(0,W.jsx)(od,{}):null}),I(`preview`),(0,W.jsx)(vd,{children:_n>lu?`${vn.length} / ${_n}`:_n})]}),(0,W.jsx)(yd,{ref:Be,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Rn()},onContextMenu:e=>Kn(e),children:(0,W.jsx)(Zu,{counts:e?.counts,currentPath:B?i.currentPath:null,groups:yn,gridSize:a.gridSize,onContextMenu:Kn,onOpen:f,onOpenFile:p,onSelect:In,onToggle:Ln,onTogglePaths:ve?void 0:An,openOnSingleClick:y,searching:B,selected:L,showCheckboxes:_,showTarget:yt})})]})]}),Ve&&e&&(0,W.jsx)(Vc,{allTags:e.allTags,colors:e.tagColors,onChange:(e,t)=>u?.(Ve.entry.name,e,t),onClose:()=>He(null),tags:e.tags[Ve.entry.name]??[],x:Ve.x,y:Ve.y}),Ze&&(0,W.jsx)(Co,{canPaste:z,directory:Nn,platform:k,allowCompression:!0,menu:Ze,onAddToTray:te,onAddFavorite:ne,onRemoveFavorite:A,favoritePaths:re,onExtractArchive:ie,onOpenAsArchive:j,onAddToStartMenu:ae,onArchiveCreated:Jn,gitEntries:e?.git?.entries,onGitChanged:qn,onClose:zn,onCompressTo:(e,t)=>tt({paths:e,name:t}),onCopy:Xn,onCreateFile:e=>void Qn(e),onCreateFolder:e=>void Qn(null,e),onDelete:rr,onOpen:f,onOpenExternally:g,onOpenFile:p,onSelectEntry:m,onPaste:Zn,onRefresh:qn,onRename:e=>{let t=V.find(t=>t.entry.fullPath===e)?.entry;t&&$n(t)},shortcuts:x,target:fr}),Yn,sr]}),hr]})}function bu(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function xu(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}var Su=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function Cu(e,t,n,r){switch(t.sort){case`type`:return Sa(e.name,e.isDirectory,e.linkTarget,r);case`size`:return e.isDirectory?n.folderSizes[e.name]??0:e.size;case`modified`:return e.modified;case`created`:return e.created;case`items`:return e.isDirectory?n.counts[e.name]??-1:-1;case`linkCount`:return e.linkCount>1?e.linkCount:0;case`linkStatus`:return e.linkTarget==null?e.linkCount>1?2:3:+!e.linkValid;case`tags`:return(n.tags[e.name]??[]).join(`, `);default:return e.name}}function wu(e,t,n){return(r,i)=>{if(r.entry.isDirectory!==i.entry.isDirectory)return r.entry.isDirectory?-1:1;let a=Cu(r.entry,e,t,n),o=Cu(i.entry,e,t,n),s=typeof a==`number`&&typeof o==`number`?a-o:Su.compare(String(a),String(o));return e.sortDescending?-s:s}}function Tu(e,t,n,r){let i=new Map(e.map(e=>[e,Cu(e.entry,t,n,r)]));return[...e].sort((e,n)=>{if(e.entry.isDirectory!==n.entry.isDirectory)return e.entry.isDirectory?-1:1;let r=i.get(e),a=i.get(n),o=typeof r==`number`&&typeof a==`number`?r-a:Su.compare(String(r),String(a));return t.sortDescending?-o:o})}function Eu(e,t,n){if(t.length===0)return e;let r=[...t].sort(n),i=[...e];for(let e of r){let t=0,r=i.length;for(;t<r;){let a=t+r>>>1;n(i[a],e)<=0?t=a+1:r=a}i.splice(t,0,e)}return i}var Du=wn.map(({kind:e,label:t})=>({id:e,label:t,match:t=>!t.entry.isDirectory&&En(t.entry.name)===e})),Ou=[{id:`folders`,label:`folders`,match:e=>e.entry.isDirectory},...Du.filter(e=>e.id===`image`||e.id===`video`),{id:`files`,label:`other_files`,match:()=>!0}];function ku(e,t){let n=t.map(e=>({id:e.id,label:e.label,rows:[]}));for(let r of e){let e=t.findIndex(e=>e.match(r));e>=0&&n[e].rows.push(r)}return n.filter(e=>e.rows.length>0)}function Au(e){return Math.max(24,Math.min(e-56,160))}function ju(e,t,n,r,i){switch(e){case`type`:return Sa(t.name,t.isDirectory,t.linkTarget,i);case`size`:return Gu(t,n);case`modified`:return d(t.modified);case`created`:return d(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function Mu(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function Nu(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(Mu(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function Pu(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function Fu(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function Iu(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(Mu(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${Fu(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${Fu(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function Lu(e,t){return`${e(`git_changes_inside`)}\n${Iu(e,t)}`}function Ru({name:e,ranges:t}){if(!t||t.length===0)return(0,W.jsx)(W.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,W.jsx)(nf,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,W.jsx)(W.Fragment,{children:n})}var zu=new WeakMap,Bu=new Map;function Vu(e){let t=Bu.get(e);return t||(t=new IntersectionObserver(e=>{for(let n of e){if(!n.isIntersecting)continue;let e=zu.get(n.target);zu.delete(n.target),t?.unobserve(n.target),e?.()}},{rootMargin:e}),Bu.set(e,t)),t}function Hu(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.rows.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function Uu(e,t,n){let r=Vu(n);return zu.set(e,t),r.observe(e),()=>{zu.delete(e),r.unobserve(e)}}function Wu(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function Gu(e,t){if(!e.isDirectory)return h(e.size);let n=t[e.name];return n===void 0?`—`:h(n)}function Ku({entry:e,size:t=18}){let n=E(),r=(0,R.useRef)(null),[i,a]=(0,R.useState)(!1);(0,R.useEffect)(()=>{if(i)return;let e=r.current;if(e){if(!(`IntersectionObserver`in window))a(!0);else return Uu(e,()=>a(!0),`250px`)}},[i]);let o=I(i?e.fullPath:null,e.isDirectory,t>32),s=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,c=Fe(s);return(0,W.jsxs)(ed,{$size:t,ref:r,children:[e.iconSource?.startsWith(`icon:`)?(0,W.jsx)(ba,{name:e.iconSource.slice(5),size:t}):c?(0,W.jsx)(`img`,{alt:``,height:t,src:c,width:t}):o?(0,W.jsx)(`img`,{alt:``,height:t,src:o,width:t}):e.isDirectory?(0,W.jsx)(Zr,{size:t}):(0,W.jsx)(ba,{name:ya(e.name),size:t}),e.isEncrypted&&(0,W.jsx)(td,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,W.jsx)(la,{size:Math.max(8,Math.round(t*.52))})})]})}function qu({template:e,columns:t}){return(0,W.jsx)(W.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,W.jsxs)(Ed,{style:{gridTemplateColumns:e},children:[(0,W.jsxs)(Ad,{children:[(0,W.jsx)(Od,{style:{flexShrink:0,height:18,width:18}}),(0,W.jsx)(Od,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,W.jsx)(Od,{style:{width:t%2==0?44:92}},t))]},r))})}function Ju({height:e}){return(0,W.jsxs)(Dd,{style:{height:e},children:[(0,W.jsx)(Od,{style:{flexShrink:0,height:18,width:18}}),(0,W.jsx)(Od,{style:{width:`34%`}})]})}function Yu({size:e}){return(0,W.jsx)(W.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,W.jsxs)(Xd,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,W.jsx)(Zd,{children:(0,W.jsx)(Od,{style:{height:e,width:e}})}),(0,W.jsx)($d,{children:(0,W.jsx)(Od,{style:{height:9,width:`${t}%`}})})]},n))})}var Xu=(0,R.memo)(function({row:e,current:t,dim:n,iconSize:r,itemCount:i,showTarget:a,innerRef:o,selected:s,showCheckboxes:c,openOnSingleClick:l,renaming:u,onRenameChange:d,onRenameCommit:f,onRenameCancel:p,onSelect:m,onToggle:g,onContextMenu:_,onOpen:v,onOpenFile:y}){let b=E(),x=jn(),S=!e.entry.isDirectory&&Dn(e.entry.name),C=(0,R.useRef)(null),[w,ee]=(0,R.useState)(!1);(0,R.useEffect)(()=>{if(!S||w)return;let e=C.current;if(e){if(!(`IntersectionObserver`in window))ee(!0);else return Uu(e,()=>ee(!0),`400px`)}},[S,w]);let T=Oe(S&&w?e.entry.fullPath:null,192,e.entry.modified),[D,O]=(0,R.useState)(!1),te=S&&T!==null&&!D,k=e.entry.fullPath,ne=t=>{e.entry.isDirectory?v(k,ln(t)):y?.(k,ln(t))};return(0,W.jsxs)(Xd,{$current:t,$dim:n,$image:te,$selected:s,onClick:e=>{m(e,k),l&&ne(e)},onContextMenu:e=>_(e,k),onDoubleClick:e=>{l||ne(e)},ref:e=>{C.current=e,t&&o&&(o.current=e)},title:e.entry.name,"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":k,draggable:!u,children:[c&&(0,W.jsx)(ld,{$checked:s,onClick:e=>{e.stopPropagation(),g(k)},onDoubleClick:e=>e.stopPropagation(),title:b(s?`deselect`:`select`),type:`button`,children:s&&(0,W.jsx)(hi,{size:10})}),(0,W.jsxs)(Zd,{children:[te?(0,W.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>O(!0),src:T}):(0,W.jsx)(Qd,{children:e.place&&x.useIcons?(0,W.jsx)(Qs,{place:e.place,size:r}):(0,W.jsx)(Ku,{entry:e.entry,size:r})}),e.git&&(0,W.jsx)(Rd,{code:e.git,mark:!0,title:e.entry.isDirectory?Lu(b,e.git):Iu(b,e.git)}),e.repository&&(0,W.jsx)(Pd,{title:b(`git_repository`),children:(0,W.jsx)(di,{size:9})})]}),(0,W.jsxs)($d,{children:[u?(0,W.jsx)(Qu,{onCancel:()=>p?.(),onChange:e=>d?.(e),onCommit:()=>f?.(),value:u.value}):(0,W.jsx)(ef,{$broken:e.entry.linkValid===!1,children:(0,W.jsx)(Ru,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,W.jsxs)(Md,{title:b(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,W.jsx)(la,{size:9}),b(`encrypted`)]}),e.cut&&(0,W.jsxs)(Hd,{title:b(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,W.jsx)(na,{size:9}),b(`cut`)]}),(0,W.jsx)(tf,{children:e.entry.isDirectory?i===void 0?Sa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,b):b(`type_count_items`,{type:Sa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,b),count:i}):b(`type_size`,{type:Sa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,b),size:h(e.entry.size)})}),a&&e.entry.linkTarget&&(0,W.jsxs)(Wd,{$block:!0,$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,W.jsx)(ga,{size:9}),(0,W.jsx)(`span`,{children:e.entry.linkTarget})]})]})]})});function Zu({groups:e,gridSize:t,counts:n,showTarget:r,searching:i,currentPath:a,innerRef:o,selected:s,showCheckboxes:c,openOnSingleClick:l,renaming:u,onSelect:d,onToggle:f,onTogglePaths:p,onContextMenu:m,onOpen:h,onOpenFile:g,onRenameChange:_,onRenameCommit:v,onRenameCancel:y}){let b=E();return(0,W.jsx)(W.Fragment,{children:e.map(e=>{let x=e.rows.map(e=>e.entry.fullPath),S=x.filter(e=>s.has(e)).length,C=x.length>0&&S===x.length,w=S>0&&!C,ee=e.total!==void 0&&e.rows.length<e.total;return(0,W.jsxs)(xd,{children:[e.headerShown!==!1&&(0,W.jsxs)(Sd,{children:[c&&p&&!ee&&x.length>0&&(0,W.jsx)(ad,{$checked:C,$partial:w,"aria-label":b(C?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),p(x,!C)},title:b(C?`select_none`:`select_all`),type:`button`,children:C?(0,W.jsx)(hi,{size:10}):w?(0,W.jsx)(od,{}):null}),b(e.label),(0,W.jsx)(Cd,{children:e.total??e.rows.length}),(0,W.jsx)(wd,{})]}),(0,W.jsx)(Td,{$size:t,children:e.rows.map(e=>(0,W.jsx)(Xu,{current:i&&e.entry.fullPath===a,dim:i&&e.ranges===null,iconSize:Au(t),innerRef:o,itemCount:n?.[e.entry.name],onContextMenu:m,onOpen:h,onOpenFile:g,onSelect:d,onToggle:f,openOnSingleClick:l,onRenameCancel:y,onRenameChange:_,onRenameCommit:v,renaming:u?.path===e.entry.fullPath?u:null,row:e,selected:s.has(e.entry.fullPath),showCheckboxes:c,showTarget:r},e.entry.fullPath))})]},e.id)})})}function Qu({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,R.useRef)(null);return(0,R.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,W.jsx)(Ud,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var $u=(0,R.memo)(function({row:e,current:t,dim:n,selected:r,showCheckboxes:i,showTarget:a,openOnSingleClick:o,iconSize:s,height:c,template:l,visible:u,folderSizes:d,counts:f,tagColors:p,innerRef:m,renaming:h,onSelect:g,onToggle:_,onContextMenu:v,onOpen:y,onTagEdit:b,onRenameChange:x,onRenameCommit:S,onRenameCancel:C}){let w=E(),ee=jn(),T=e.entry.fullPath;return(0,W.jsxs)(kd,{$current:t,$dim:n,$height:c,$hidden:e.entry.isHidden,$selected:r,onClick:t=>{g(t,T),o&&y(e.entry,t)},onContextMenu:e=>v(e,T),onDoubleClick:t=>{o||y(e.entry,t)},ref:t?m:void 0,style:{gridTemplateColumns:l},"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":T,draggable:!h,children:[(0,W.jsxs)(Ad,{children:[i&&(0,W.jsx)(cd,{$checked:r,onClick:e=>{e.stopPropagation(),_(T)},onDoubleClick:e=>e.stopPropagation(),title:w(r?`deselect`:`select`),type:`button`,children:r&&(0,W.jsx)(hi,{size:10})}),e.place&&ee.useIcons?(0,W.jsx)(ed,{children:(0,W.jsx)(Qs,{place:e.place,size:s})}):(0,W.jsx)(Ku,{entry:e.entry,size:s}),h?(0,W.jsx)(Qu,{onCancel:C,onChange:x,onCommit:S,value:h.value}):(0,W.jsx)(jd,{$broken:e.entry.linkValid===!1,title:e.entry.name,children:(0,W.jsx)(Ru,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,W.jsxs)(Md,{title:w(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,W.jsx)(la,{size:9}),w(`encrypted`)]}),e.git&&(0,W.jsx)(Rd,{code:e.git,title:e.entry.isDirectory?Lu(w,e.git):Iu(w,e.git)}),e.repository&&(0,W.jsxs)(Nd,{title:w(`git_repository`),children:[(0,W.jsx)(di,{size:9}),w(`git`)]}),e.cut&&(0,W.jsxs)(Hd,{title:w(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,W.jsx)(na,{size:9}),w(`cut`)]}),a&&e.entry.linkTarget&&(0,W.jsxs)(Wd,{$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,W.jsx)(ga,{size:9}),(0,W.jsx)(`span`,{children:e.entry.linkTarget})]})]}),u.map(t=>(0,W.jsx)(Gd,{children:t.id===`tags`?(0,W.jsx)(Kd,{onClick:t=>{t.stopPropagation(),b(e.entry,t.clientX,t.clientY)},title:w(`edit_tags`),type:`button`,children:e.tags.length>0?e.tags.map(e=>{let t=p?.[e]??`#64748b`;return(0,W.jsx)(qd,{$color:t,$ink:Bc(t),children:e},e)}):(0,W.jsx)(Jd,{children:`+`})}):t.id===`linkStatus`&&e.entry.linkValid===!1?(0,W.jsx)(Yd,{children:w(`broken`)}):t.id===`modified`?(0,W.jsx)(ka,{value:e.entry.modified}):t.id===`created`?(0,W.jsx)(ka,{value:e.entry.created}):ju(t.id,e.entry,d,f,w)},t.id))]})}),ed=A.span`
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
`,td=A.span`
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
`,nd=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,rd=A.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,id=A.span`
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
`,ad=A.button`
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
`,od=A.span`
    width: 7px;
    height: 2px;
    border-radius: 1px;
    background: #fff;
`,sd=A.div`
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
`,cd=A.button`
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
`,ld=A(cd)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,ud=A.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,dd=A.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,fd=A.div`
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
`,pd=A.button`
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
`,md=A.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,hd=A.div`
    height: 6px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.35);
    }
`,gd=A.div`
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    min-height: 0;
    background: rgba(var(--bg-rgb), 0.42);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,_d=A.div`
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
`,vd=A.span`
    font-family: var(--font-mono);
    font-size: 9px;
`,yd=A.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    /* The window is placed by the grid itself; the browser must not move it a second time. */
    overflow-anchor: none;
    padding: 12px 14px 24px;
`,bd=A.div`
    flex: none;
`,xd=A.section`
    & + & {
        margin-top: 22px;
    }
`,Sd=A.h3`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-muted);
`,Cd=A.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,wd=A.span`
    flex: 1;
    height: 1px;
    background: linear-gradient(to right, var(--border-color), transparent);
`,Td=A.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(${({$size:e})=>e+42}px, 1fr));
    grid-auto-rows: ${({$size:e})=>e}px;
    gap: 10px;
    align-content: start;
`,Ed=A.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,Dd=A.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,Od=A.span`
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
`,kd=A.div`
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
`,Ad=A.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,jd=A.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`,Md=A.span`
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
`,Nd=A.span`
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
`,Pd=A.span`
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
`;function Fd(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function Id(e){return`color-mix(in srgb, ${Fd(e)} 62%, var(--text-primary))`}function Ld(e,t){return`color-mix(in srgb, ${Fd(e)} ${t}%, transparent)`}function Rd({code:e,title:t,mark:n=!1}){let r=n?Vd:Bd;return(0,W.jsx)(zd,{$mark:n,title:t,children:Nu(e).map(t=>(0,W.jsx)(r,{$tone:Pu(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var zd=A.span`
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
`,Bd=A.span`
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
`,Vd=A.span`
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
`,Hd=A.span`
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
`,Ud=A.input`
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
`,Wd=A.span`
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
`,Gd=A.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,Kd=A.button`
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
`,qd=A.span`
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
`,Jd=A.span`
    color: var(--text-muted);
    font-size: 11px;
`,Yd=A.span`
    color: #fca5a5;
`,Xd=A.div`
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
`,Zd=A.div`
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
`,Qd=A.span`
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
`,$d=A.div`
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
`,ef=A.span`
    width: 100%;
    overflow: hidden;
    color: ${({$broken:e})=>e?`#f87171`:`var(--text-secondary)`};
    text-align: left;
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`,tf=A.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,nf=A.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,rf=A.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,af=A.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,of=A.p`
    font-size: 13px;
    color: var(--text-muted);
`,sf=A.p`
    max-width: 620px;
    font-family: var(--font-mono);
    font-size: 12px;
    color: #fca5a5;
    text-align: center;
    word-break: break-word;
`,cf=50,lf=160;function uf({git:e}){let t=E(),n=(0,R.useRef)(null),r=(0,R.useRef)(null),i=(0,R.useRef)(0),a=(0,R.useRef)(!1),[o,s]=(0,R.useState)(!1),[c,l]=(0,R.useState)(null),[u,d]=(0,R.useState)([]),[f,p]=(0,R.useState)(!1),[m,h]=(0,R.useState)(!1),[g,_]=(0,R.useState)(null),v=df(e),y=e.detached?t(`git_detached`):e.branch||t(`git`),x=(0,R.useCallback)(async(e,n,r)=>{if(!r&&a.current)return;a.current=!0;let o=++i.current;h(!0),_(null);try{let t=await Qa(e,n,cf);if(o!==i.current)return;d(e=>r?t.commits:[...e,...t.commits]),p(t.hasMore)}catch(e){o===i.current&&_(e instanceof Error?e.message:t(`git_log_failed`))}finally{o===i.current&&(a.current=!1,h(!1))}},[t]),S=()=>{let t=n.current?.getBoundingClientRect();t&&(l({right:window.innerWidth-t.right,bottom:window.innerHeight-t.top+8}),s(!0),d([]),p(!1),a.current=!1,x(e.root,0,!0))},C=(0,R.useCallback)(()=>s(!1),[]),w=(0,R.useCallback)(()=>{f&&!a.current&&x(e.root,u.length,!1)},[u.length,e.root,f,x]);(0,R.useEffect)(()=>{if(!o)return;let e=e=>{let t=e.target;t instanceof Element&&(t.closest(`[data-git-panel]`)||t.closest(`[data-git-chip]`))||C()},t=e=>{e.key===`Escape`&&C()},n=()=>C();return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`resize`,n),window.addEventListener(`blur`,n),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`resize`,n),window.removeEventListener(`blur`,n)}},[o,C]),(0,R.useEffect)(()=>{s(!1)},[e.root]),(0,R.useEffect)(()=>{let e=r.current;o&&e&&f&&!m&&e.scrollHeight<=e.clientHeight+4&&w()},[o,u.length,f,m,w]);let ee=v===`pending`?[e.ahead>0?t(`git_ahead`,{count:e.ahead}):``,e.behind>0?t(`git_behind`,{count:e.behind}):``].filter(Boolean).join(` · `):t(v===`synced`?`git_synced`:`git_no_upstream`);return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(vf,{$open:o,$state:v,"aria-expanded":o,"data-git-chip":!0,onClick:()=>o?C():S(),ref:n,title:[y,ee,e.changed>0?b(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`):``,e.root].filter(Boolean).join(`
`),type:`button`,children:[(0,W.jsx)(di,{size:11}),(0,W.jsx)(yf,{children:y}),v===`synced`&&(0,W.jsx)(xf,{$state:`synced`,title:t(`git_synced`),children:(0,W.jsx)(hi,{size:9})}),v===`pending`&&(0,W.jsxs)(W.Fragment,{children:[e.ahead>0&&(0,W.jsxs)(xf,{$state:`pending`,children:[`↑`,e.ahead]}),e.behind>0&&(0,W.jsxs)(xf,{$state:`pending`,children:[`↓`,e.behind]})]}),v===`local`&&(0,W.jsx)(bf,{title:t(`git_no_upstream`)}),e.changed>0&&(0,W.jsx)(Sf,{children:e.changed})]}),o&&c&&(0,co.createPortal)((0,W.jsxs)(Cf,{$bottom:c.bottom,$right:c.right,"aria-label":t(`git`),"data-git-panel":!0,role:`dialog`,children:[(0,W.jsxs)(wf,{children:[(0,W.jsxs)(Tf,{children:[(0,W.jsx)(di,{size:12}),t(`git`)]}),(0,W.jsx)(Ef,{"aria-label":t(`close`),onClick:C,title:t(`close`),type:`button`,children:(0,W.jsx)(gi,{size:10})})]}),(0,W.jsx)(Df,{title:e.root,children:e.root}),(0,W.jsxs)(Of,{children:[(0,W.jsxs)(kf,{title:y,children:[(0,W.jsx)(di,{size:10}),y]}),e.upstream&&(0,W.jsxs)(Af,{children:[`→ `,e.upstream]}),(0,W.jsxs)(jf,{$state:v,children:[v===`synced`&&(0,W.jsx)(hi,{size:9}),ee]})]}),e.changed>0&&(0,W.jsxs)(Mf,{children:[(0,W.jsx)(Nf,{}),b(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`)]}),(0,W.jsxs)(Pf,{children:[t(`commits`),u.length>0&&(0,W.jsxs)(Ff,{children:[u.length,f?`+`:``]})]}),(0,W.jsxs)(If,{onScroll:e=>{let t=e.currentTarget;t.scrollTop+t.clientHeight>=t.scrollHeight-lf&&w()},ref:r,children:[u.length===0&&!g&&(0,W.jsx)(Kf,{children:t(m?`git_loading_commits`:`no_commits_yet`)}),u.map(e=>(0,W.jsx)(pf,{commit:e},e.hash)),m&&u.length>0&&(0,W.jsx)(Yf,{children:t(`git_loading_commits`)}),g&&(0,W.jsxs)(qf,{children:[(0,W.jsx)(`span`,{children:g}),(0,W.jsx)(Jf,{onClick:()=>void x(e.root,u.length,u.length===0),type:`button`,children:t(`refresh`)})]})]})]}),document.body)]})}function df(e){return e.upstream?e.ahead>0||e.behind>0?`pending`:`synced`:`local`}function ff(e){return(e.refs??``).split(`,`).map(e=>e.trim()).filter(Boolean)}function pf({commit:e}){let t=ff(e),n=t.slice(0,2);return(0,W.jsxs)(Lf,{children:[(0,W.jsxs)(Rf,{children:[(0,W.jsx)(zf,{title:e.hash,children:e.short}),(0,W.jsx)(Bf,{title:e.subject,children:e.subject})]}),(0,W.jsxs)(Vf,{children:[(0,W.jsx)(`span`,{children:e.author}),(0,W.jsx)(Hf,{children:`·`}),(0,W.jsx)(ka,{value:Date.parse(e.date)}),n.length>0&&(0,W.jsxs)(Uf,{children:[n.map(e=>(0,W.jsx)(Wf,{title:e,children:e},e)),t.length>n.length&&(0,W.jsxs)(Gf,{children:[`+`,t.length-n.length]})]})]})]})}function mf(e){return`color-mix(in srgb, ${e} 62%, var(--text-primary))`}function hf(e,t){return`color-mix(in srgb, ${e} ${t}%, transparent)`}var gf=`#58c982`,_f=`#e7b341`,vf=A.button`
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
`,yf=A.span`
    overflow: hidden;
    max-width: 170px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,bf=A.span`
    width: 5px;
    height: 5px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${mf(_f)};
`,xf=A.span`
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    color: ${({$state:e})=>mf(e===`synced`?gf:_f)};
`,Sf=A.span`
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
`,Cf=A.div`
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
`,wf=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-shrink: 0;
    padding: 10px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,Tf=A.span`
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
`,Ef=A.button`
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
`,Df=A.div`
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
`,Of=A.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
    flex-shrink: 0;
    padding: 8px 12px;
    border-bottom: 1px solid var(--border-color);
`,kf=A.span`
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
`,Af=A.span`
    overflow: hidden;
    max-width: 150px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,jf=A.span`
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
`,Mf=A.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    padding: 6px 12px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-size: 10px;
`,Nf=A.span`
    width: 6px;
    height: 6px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);
`,Pf=A.div`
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
`,Ff=A.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--bg-rgb), 0.55);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8.5px;
    letter-spacing: 0;
`,If=A.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 0 6px;
`,Lf=A.div`
    padding: 6px 7px;
    border-radius: var(--radius-sm);

    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,Rf=A.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,zf=A.span`
    flex-shrink: 0;
    padding: 0 4px;
    border: 1px solid rgba(var(--accent-rgb), 0.22);
    border-radius: 3px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    line-height: 15px;
`,Bf=A.span`
    overflow: hidden;
    min-width: 0;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Vf=A.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 3px;
    min-width: 0;
    color: var(--text-muted);
    font-size: 9.5px;
    white-space: nowrap;
`,Hf=A.span`
    opacity: 0.6;
`,Uf=A.span`
    display: inline-flex;
    gap: 4px;
    overflow: hidden;
    margin-left: auto;
`,Wf=A.span`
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
`,Gf=A.span`
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
`,Kf=A.p`
    margin: 0;
    padding: 22px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,qf=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 14px 12px;
    color: #f07171;
    font-size: 10.5px;
`,Jf=A.button`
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
`,Yf=A.div`
    padding: 9px 8px 12px;
    color: var(--text-muted);
    font-size: 9.5px;
    text-align: center;
`,Xf=1500,Zf=20;function Qf(){let e=E(),t=(0,R.useRef)(null),[n,r]=(0,R.useState)(null),[i,a]=(0,R.useState)(!1),[o,s]=(0,R.useState)(null);(0,R.useEffect)(()=>{let e=!0,t=()=>we().then(t=>{e&&r(t)},()=>{e&&r(null)});t();let n=window.setInterval(t,Xf);return()=>{e=!1,window.clearInterval(n)}},[]);let c=n?.indexing??[],l=n?.encryption??[],u=c.length+l.length;(0,R.useEffect)(()=>{u===0&&a(!1)},[u]);let d=()=>{let e=t.current?.getBoundingClientRect();e&&(s({right:window.innerWidth-e.right,bottom:window.innerHeight-e.top+8}),a(!0))},f=(0,R.useCallback)(()=>a(!1),[]);return(0,R.useEffect)(()=>{if(!i)return;let e=e=>{let t=e.target;t instanceof Element&&(t.closest(`[data-background-panel]`)||t.closest(`[data-background-chip]`))||f()},t=e=>{e.key===`Escape`&&f()},n=()=>f();return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`resize`,n),window.addEventListener(`blur`,n),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`resize`,n),window.removeEventListener(`blur`,n)}},[i,f]),u===0?null:(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)($f,{$open:i,"aria-expanded":i,"data-background-chip":!0,onClick:()=>i?f():d(),ref:t,title:e(`background_tasks`),type:`button`,children:[(0,W.jsx)(Q,{size:11}),(0,W.jsx)(ep,{children:u>9?`9+`:u})]}),i&&o&&(0,co.createPortal)((0,W.jsxs)(tp,{$bottom:o.bottom,$right:o.right,"aria-label":e(`background_tasks`),"data-background-panel":!0,role:`dialog`,children:[(0,W.jsxs)(np,{children:[(0,W.jsxs)(rp,{children:[(0,W.jsx)(Q,{size:12}),e(`background_tasks`)]}),(0,W.jsx)(ip,{"aria-label":e(`close`),onClick:f,title:e(`close`),type:`button`,children:(0,W.jsx)(gi,{size:10})})]}),(0,W.jsxs)(ap,{children:[c.length>0&&(0,W.jsxs)(op,{children:[(0,W.jsxs)(sp,{children:[e(`index_tasks`),(0,W.jsx)(cp,{children:c.length})]}),c.slice(0,Zf).map(e=>(0,W.jsx)(lp,{title:e,children:e},e)),c.length>Zf&&(0,W.jsxs)(up,{children:[`+`,c.length-Zf]})]}),l.length>0&&(0,W.jsxs)(op,{children:[(0,W.jsxs)(sp,{children:[e(`encryption`),(0,W.jsx)(cp,{children:l.length})]}),l.slice(0,Zf).map(e=>(0,W.jsx)(lp,{title:e,children:e},e)),l.length>Zf&&(0,W.jsxs)(up,{children:[`+`,l.length-Zf]})]})]})]}),document.body)]})}var $f=A.button`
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
`,ep=A.span`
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
`,tp=A.div`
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
`,np=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-shrink: 0;
    padding: 10px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,rp=A.span`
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
`,ip=A.button`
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
`,ap=A.div`
    display: flex;
    flex-direction: column;
    gap: 14px;
    overflow-y: auto;
    padding: 12px;
`,op=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,sp=A.div`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 0 2px 4px;
    font-size: 9.5px;
    font-weight: 600;
    color: var(--text-tertiary);
    letter-spacing: 0.08em;
    text-transform: uppercase;
`,cp=A.span`
    min-width: 15px;
    padding: 0 4px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    text-align: center;
`,lp=A.div`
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
`,up=A.span`
    padding: 2px 4px;
    color: var(--text-tertiary);
    font-family: var(--font-mono);
    font-size: 9.5px;
`,dp={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`,history:`history`},fp=`yafm://`,pp={overview:`home`,home:`home`,settings:`settings`,recycle:`recycle`,gallery:`gallery`,history:`history`};function mp(e){let t=e.toLowerCase();return t.startsWith(`yafm://`)&&!t.startsWith(`yafm://share/`)}function hp(e){return`${fp}${e===`home`?`overview`:e}`}function gp(e){return mp(e)?pp[e.slice(7).replace(/\/+$/,``).toLowerCase()]??null:null}function _p(e){let t=e.trim();if(t.length===0)return null;if(!mp(t))return t;let n=pp[t.slice(7).replace(/\/+$/,``).toLowerCase()];return n?hp(n):null}function vp({location:e,size:t=13}){switch(gp(e)){case`home`:return(0,W.jsx)(Xr,{size:t});case`settings`:return(0,W.jsx)(si,{size:t});case`recycle`:return(0,W.jsx)(mi,{size:t});case`gallery`:return(0,W.jsx)(Zr,{size:t});default:return y(e)?(0,W.jsx)(Ti,{size:t}):(0,W.jsx)(Zr,{size:t})}}function yp(e){let t=e.replace(/[\\/]+$/,``),n=Math.max(t.lastIndexOf(`\\`),t.lastIndexOf(`/`));return n>=0?t.slice(n+1):t}function bp(){let e=E();return t=>{let n=gp(t);return n?e(dp[n]):yp(t)}}var xp=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBwUBAQEBAQEAAAAAAAAAAAAAAAEAAgMEEAEBAQEBAAAAAAAAAAAAAAAAERIBAhEBAQEBAQAAAAAAAAAAAAAAABEBEgL/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwDxxAmHhQpIJITECETAAiMajJRgw0UFLBNBhZpRNDQikijSDCKzgxpBiFZzqjSDCKygxpBiVZRRrFCqygRrFEayyEaxQqsYEbQsLVZQI2hYDWcUaQsTWaRGgQEqFRNAAoEqFAgkgUkkSChc2QFCoAEYMLNCDDc4MLNKMPDZI3SQY05w0LNZw3PJ4bnlM1nk2WmTZLNZQctsjlM1lkctcjlDpllZbZHKFYZHLbKiVY5WW2VkqschlvAiNYZCOiFyl0wyEb5DLTWawhY6Ml75TVYd4WN8liarCBG0L3garKBGkCJus4DSFiawiMoCQDRBoqGAEhNBjLFLBhoaJndJDQ8NzyWaSG55PzybnlM7pIaNMmymKzybnlrzybJZ3WfPJueWnPIxMVnk0aQYhus4aNIomaTI5PBiFJFDxRKkijSKIVnFGkUKrOKNIojWWQy2gRGschltAiNY5LlvAharn75LHRCxNZrn7wuXRC98lrPTm7wsdHfJe+U3mufvAjbvkIm6wgRtC94m6ygNIEDVZwIeBAaaGh4fnGHGs4bLTJueUzus8n55ac8mymN1nzyfnk/OGhZ3Sc8mjSGgZ3WcNzh4MLFLBhkgEGIUAFVUhCWqpGRaFKh0SjUoZEo1IyLVUTIKqkICkggQyRZwI1CIse8LG3eBFWqwyXvl0QsLVc/fJO+XT3yTvlN5rn75LHR3hcpuueFjfvkvfKarDvCxvCwN5rXJ8tOeTZc3nrPnk3PLTnDQs0mTQ0NEzSwYaCmSwySCSKUZEqpUNVSUvelRpQrPQaMXLWhWWg0oY10tMdBoxRvpaYaWlDy30tMNLSi5b6GsNDpRct6qw0PPQXLejWGjaQjajWOjaSjREo0A4BRBCBDJFnAjQIqc1lC5bQIms1z98ly6IWKt5rn75Ll0d4XIrWa2gw0FlwpYIiQCSqgEAoUwmoUnel70qH0Gmfel71qGNNF0z0XRh5a6L30y0Xvow8ttF0y0XTUMbaDTHS0oeWug0y0FMPLbS0x0qoY20tMNLSgjfRtOfQ6EUb6HTDS0ouXRo3PTm0bnoQcunRuenNo2hBy6NG059G0II6NGrn0aiCN6NY6NpkRoiU1CgqAIIFhwCJ3gRoCaooKqYwIUtLWooelpKHemGG70tJ3pa1DGmid6TvSUwxp30XTOlrUajTvovekpe9Mah6FZ0KYYehSUKTD0KShTDGlLSVBQ9VZ1VGNKqzqqUaUayqqUa0ayqoUbaNphRoXLfno2nPRoZjp0bnpzaNpDl089G05tG56Zg5dXPRuenLz0fnpkcunRq5+ejaEZjoo1hz0bnWRG1FlTVkQ6LRBhKWkpa7ZijSlpO9LWoYbvS96Wl71rMMNS0tLTGoaloUtMMHvS1FMMGhQAtQQRSlUgTS6CSQJIIEkikCSFAgoKBIwRpUFD0azGoRpRrKjQo2puemFGgR0c9G56c/OmoHLo56Pz05tG56ZjPLp56Pz05uejc9MwcunRtObno+hBy6OehrDno2mYzCUKWlr0Qw1LQBqGCAATEAgSHQSJgAKiRUKSKoaJEgQ8SVJAh4okzR4oCQDxRIgHgREoGiiJQMgioUCCSSQggRo0qCPRrMyEaUedZUaFG3On056asxmN9H56c9NoCOjno2nPz0NA5aoE9DIIUjAQgUCGJIAhkUWKGSRIoeIAkA8USIEaBEiRQ8CIkih4okzgRpAiNJAjSBEqzih4ojWcCNIEBZxQ8CAkA8BEoHgQEqGKBAhAEUCCNRpUEejSJCNaNZCFHckndySQlAkkkkkAQpAEKSBCkgQpAAMkioUiAGSBUYESwIdJEgQ6BZRRpAiLOBGkCAs4EaBAWcUaQIDWcCNIERZo8CAkiPABKjRQIooQgQgi+ikndwSQJCCRSSBIUCQggqFSgoFUIKCqpCgqSESpIUkkkkggSCSEAUBgSCBDIGlhY0AEkCNEDWUCNIERpIEPFBSzgRpFAWcCNIESpIoeKAs0eBEXYgoV3chRaFShwpaFKhlSVVKHqpKFSh6FLVUoaqkqqUPVSKoQ9Gs6NSh6qSqpRpVWdGpQ4s6qBGiJRoUMi0aAKBJGQIJJCCEQgCgFBFihkiSKHAEkCNEkzgRpFAWcUPFERoVFegDQQdSGhQRSqoJIaFBJDUCSVVBJDVQSA1UEENGlFIUkgNQCEI0qSNRpRCMNBBDRKI0CkABkkEKBBCkkgFIHEAgikkCkkU//2Q==`,Sp=`/assets/bloom-BpfZWiaG.mp4`,Cp=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBQcBAQEBAQEAAAAAAAAAAAAAAAABAgMEEAEBAQEBAQAAAAAAAAAAAAAAEQESAkERAQEBAQAAAAAAAAAAAAAAAAARAUH/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwD4lUhdHABSWIkk1ESQtZiJCmsxAEYMaiAoaGjUQhoaGjUQkGHg8tRGcGNOR5WIzijXkeViVjBjXkeVhWMGNeVCFYxRryuVisYo15DcIrFRrCxFJAjSFgpEeFiRQA0SRSoQZjSSSaqAUy0GCkipAkVkhTjGEkLUQBEY1EBQ0GNRCw0NDRrMZJDQ+YbPLUQkND55Ny1mMs+TctOT8tRGXI8teTcrEY8m5a8jyqMeR5bcjyQY8rltyPKjDlct+VysGHIcujkOQc/Icujku+RXPyEdHIckVzwsdELyiueBG+4XfJGmMCNYG4kXGUA8CMxrCAeBGdxoqFMxQAQZaBDFEVmIwY5xzCDmGhsxqISGzDQ2Y3mMlhobk/K5iEhs8tOT55bzEZZ5Pnlrnk3Kxlnyblpnk3Koz5Ny0hooz5HMaQYqE5XLSCozgw6EJFDpSEih0BIuTqCs+Q5ahFVlyHLaBAYcl5dELuCufkm+XTyXfKDm5LuOnfJN8jTm5LHRyTfKNMIEbb5LuMxWMBruBGdxqskcIzuNYRGgMbjSg5h4bPKRyJD55Pnk+eWoyzzybPLXPJs8tZiM88nzy0zybPK5iEzybPLTPJs8qhM8m5PBioXkYYWgoiiIkCqgotVUMiVVQ6J0qBxrOqg0qZ0aB0WqimBUQUCCgLCxoERWW4TlvAgrn3yTfLphd8iuXcLy6d8l3yzxXNvkkdO4TlNaxz8ljeF3yyrCBG24WM61jXk3LXkc8o5M88n5aZ5NGkJnk2eWmeTRQmYbMNBVCwRSokFDdUMiUvSjSlrPou+lRrQ6ZdF6UbdB0x6DoG/QdMOl0o26XTDoegjboenP0PQRv0PTn6HoI6Oh6c/RugdFGufo3QN6NYZ6P0K1FlRrKtEWjRVAhgQJCb5bQEVhvkvLeByiubfJN8unkm+UXHPvkm46eS8o1jaGhoaI5kh4hVAFBVBAtLWoh6FZ7pd9LBpvom+ib6JvpRr0TfTPfROlRrvovTLfRd9BG3RemNDpVjXpdMaFCNug6ZdBQjbpdMaqLG3S6Y1UI36XTCjTdI6Oh6c/Q9FHR0bPTn6HPQR056P05c9Gz0EdWejZ6c2ejdIOrNGufPRs9IropmGejVBqiUzKiEQopYEOCDLfJeW8LEaFAFajmYN0tJvpqDSk30TfRN9LBp0TpnvovSxGm+idM90taGm+ib6Z0tFadFrOhQh99FpKqENQpKqLD0KRVCGoUtVCGqpFRYeqkqCNKqRUI0qrOjUI16GsaNKRt0bPTCjmhHRno2enPTUI6c9Hz05c9Gz0hHXno+enJno+ekHX0bPTlz0fPSDppq5s9Hz0it6LGm6QaIlGsqy30XpnQ6d4wfou6z6LurA++ib6JS7qhqXdLS1SGpaBRYNLUAQaWoBYgSCAkkAQgKgEEEkkEgQCgQCgSVYKoJCGo0iKRpRrOjSkbUc1jRqUjo6HPTCmpUjoz0fPTmz0bPSEdWej56cuejZ6Qjrz0bPTlz0bPSDqz0frHLno3SDKl3S7pXpSGpaBVINBAqwAEAiAUBQMoBQh4oikgQ8UBnFGkCAQGkLEQoHigpIB0BEYGQqMEAEMBFSSZEkkVJIBVBIGo0glGlHNZUag3o1jRzSkdGejZ6c9NUHTno3Tm6NRIZJPUAhBQAMghUeKCwiPFBISKNIECEih4ogSBGkUUZxQ8UBnFGkCAzijSBEGcCNYEBlAjWBEGcCNIEQZwI0gIEA8CMhEeBEUqFMgJJFSSQSSSrBGlQQ9GkFKRpRrOqg7YMMnsIWKHQQkGGQQsUMoEKJgCAhSgBDIQsUMgLFDIQkUMhSRQ4QQkCNIEQZwI1gQGUUaQIgzgRpAjIygRrAiDKKNIEZGcBpAiKzUOEQJAaQIypEYIighSKApIJJIPURge0gJIEklEgVAUACGRaqqGRaqBgCoQUCAUCAUCQSSQSSAAhkhCwIcEISBDxIsZwsawIiM4EaQIis4EaQIyM4WNYEQZwI1gRlWcBpAiKQI0iiDOI8UFegiqvYCi0KIZUtCqHoUlCiHqZ1UQ9VZ1URpVWdGgeqkoUGlVZ1UGlGs6qDSolVBoqSqoNESqoHRaqimRaKApJAEKRSxQUgSKHSDOBGkCMqzijSBEGcCNIoKzgRpFEGcCNIog0oVaHx60GhSoBoUErKqoAA0KgEGqglBqoJEGqggFVAA0aUQGqgIDVQTIZUEBqOFNgoiAsqKAUBQCioQFFSSQQCCKkkgEUFIpYoKAIEMCD//2Q==`,wp=`/assets/drift-BRBSQL2_.mp4`,Tp=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFoAAAMBAQEAAAAAAAAAAAAAAAEAAgMEBwEBAQEBAQAAAAAAAAAAAAAAAAECAwQQAQEBAQEAAAAAAAAAAAAAAAARARICEQEBAQEAAAAAAAAAAAAAAAAAEQES/8AAEQgA2AGAAwEiAAIRAAMRAP/aAAwDAQACEQMRAD8A8aAl5HpJJVCSRkklQkjFQCIiAVQxQCMGIJGKgwRMMXDFqoFcCFElcMKIK4YogrhgICNIYKzgNIEVUFUKCSJFAiRQIgikkikQKKJARoklBmSWXMkiqAJEQCJVCVQwAGKgwImDFQYURFRcGBEQYuDEqxnBjWGFOWcPLWGFWM4Y0hi0jOBGsMSkZcmNoEWkZQI1hi05YwxrA5KRlAjWBFpGUCNIECMy0gQqsyqGCpIlFAkigJKKSSKgiKOaREYIkYqDAiYMVmKhSIioqKgREVFxWeUqxnFZi4qJSIgxcHMKsRBi4MKvKIMXDCrEQxYxKsRDFwwpEQxcMCIgRpDFpyyh5awIU5ZQI1gRacsoEbQItTlhuBG24EKkYwI2iItIyhjSJi0jOA0gQqxANIkEgoEUCJBIqgxliJioqKgREGNIMFiIrlcVmJSIzFRcVEa5ZxUXBiVYmDFCLEwqIsASQhJIEkikkiEQIowwKNAww0RQgRRBEMWARnAjSFanLKJjWBFqcsYEbRMWnLGBG0TCpGMCNYEEjKBGkCKM4DSBBRiovkYxUiMxUXmKhV5RFRcGIsTBi4KLEwYJFhJIEkFgJTQqxFGooUiVdNZ01YlaUKzppErSmsqasK1o1lTSFa01nTUi1rRrKjSLWtLOjUjVWKKNRVEKIpCDRRYjcCNElIzgRpAi1OWUTG0CFTlhExvExacsYEbRO4tSNIMXBjCxMGKgwaiRgwgAgRBAKFVBCp3QqxKtNRU1qMbq6FRU1YzWlCs+grUStKFZ00iVdNZ0KsStKazppCtKNZU0hW1HpjRpFrWjWNNSLW9VWHQ9JFreqrDpVZjea2o1jVVI1mtc1TLpVZjeasUUUaqgIoBAigSrEQI0gQpGXIRrAi1IoSQICFWIQChViCmhU7rUZ3VVNTQrWYxujuhUboVrMZqqmpoVYzRoVNTutRldCpBYiqFTSRBpqSQVTUEgumoIq6NZiIujWdGkWtKqsqakVtRrHNVUjWa26VWFVWY1mt6qsKrpncazW+aqsM1WazG81tmqrHNVWY3mtSijWY1mrIGs60SJRYmgAV1jnVVNTQ3WoxR3U7oVNazGd0aFTU1rMY3VVNCg1ENTukFjJApaINSICQgIKkICAEBASEkgSBASBASBQUakoLGoEVdVWVGo01qqxo5rMVtV5rDNVWdxqt80axzVVncbzW+aqsM1VZjea3qqwqs9M7jVbUWVVWY3mooVNCu8cRoUAajJAKGtIUiCpAJKpAASqRIKhCJBRUiQWAkSCiETDFQwSIhUARJVACJKiJEkSEAiCEJJCCaBQVRqSiqqqgorWjWY1mK1qqxqs1I1W1VWNGsxvNb5qqwzVZrMaqgEHaJCBKkSRBSARhVIkqCBABRCJKgUiSoiRJUQiIYqESIhiwUiIVhBIiBGkCIkRCuAEQVGBEFUCCRMKgQiSoiQCIIsJJQEQKKoagQXRqBZaaVVZDUV0kQdHWEkqQCJCASQiSoFIBJEJJEAiQAiAhJIARIAAkSBCJFiQiwgkTAiyJEQIuEIzCNIYiRmDSJgRJijAiQVChAJIkJJRSICgRAUV2AS29BJAQkKCoopIggFKpRACIJCmhRIUgJSRFECAkCFEgQEgRRAigBEAJIoJhgkIkIshEQI0AIiBFwxEiIDSGBGZi4YEQVwEIkqhiEdFCppdHSjQCmiUTU0FSqCppEqqaimiVVNTQqpV01FCiVdNRTQq6amhQrShU0iVdNRRFqqKKahV0UUi1ZSNQokKRaIgUUSBRRJIEkooQSSgQwSlEwxRCJhURYkxRCJpoF0ZIEqyaFICGhSVQCSIQJEJpBQaaBEEkBBICgRAgJARaNGpEXBopUijSAookBRRopFFwSSNEQFFwiA4ypIkAMEigRKKBEg/9k=`,Ep=`/assets/ember-CtSz0YxR.mp4`,Dp=[{name:`blue`,accent:`#3b82f6`,secondary:`#6366f1`},{name:`indigo`,accent:`#6366f1`,secondary:`#8b5cf6`},{name:`violet`,accent:`#8b5cf6`,secondary:`#d946ef`},{name:`teal`,accent:`#14b8a6`,secondary:`#0ea5e9`},{name:`green`,accent:`#22c55e`,secondary:`#14b8a6`},{name:`amber`,accent:`#f59e0b`,secondary:`#f97316`},{name:`rose`,accent:`#f43f5e`,secondary:`#ec4899`},{name:`slate`,accent:`#64748b`,secondary:`#94a3b8`}],Op=[{id:`aurora`,name:`aurora`},{id:`dunes`,name:`dunes`},{id:`tide`,name:`tide`}],kp=[{id:`builtin:video:drift`,name:`drift`,url:wp,poster:Cp},{id:`builtin:video:ember`,name:`ember`,url:Ep,poster:Tp},{id:`builtin:video:bloom`,name:`bloom`,url:Sp,poster:xp}],Ap=Op.map(e=>({...e,variants:Dp.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:Ip(Lp(e.id,t,!1)),lightUrl:Ip(Lp(e.id,t,!0))}))})),jp=[{id:`ridgeline`,name:`ridgeline`},{id:`skyline`,name:`skyline`},{id:`orbit`,name:`orbit`}].flatMap(e=>Dp.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:Ip(Rp(e.id,t,!1)),lightUrl:Ip(Rp(e.id,t,!0))}))),Mp=new Map([...Ap.flatMap(e=>e.variants),...jp].map(e=>[e.id,e])),Np=new Map(kp.map(e=>[e.id,e]));function Pp(e,t=`dark`){if(Np.has(e))return Np.get(e).url;let n=Mp.get(e)??Mp.get(`builtin:${e.split(`:`)[1]??``}:indigo`);return n?t===`light`?n.lightUrl:n.url:null}function Fp(e){return Np.has(e)}function Ip(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}function Lp(e,t,n){return e===`dunes`?Wp(t,n):e===`tide`?Gp(t,n):Up(t,n)}function Rp(e,t,n){return e===`skyline`?Bp(t,n):e===`orbit`?Vp(t,n):zp(t,n)}function zp({accent:e,secondary:t},n){let r=$(t,n?`#e8eefc`:`#05070f`,n?.9:.86),i=$(e,n?`#f6f8ff`:`#0b1020`,n?.84:.72),a=$(t,n?`#dbe3f0`:`#0a0f1d`,n?.55:.66),o=$(e,n?`#c3cfdf`:`#060a14`,n?.6:.74),s=n?`#e9eefb`:`#05070d`,c=$(e,n?`#a9b8cc`:`#03050a`,n?.62:.9);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}var Kp=/\.(mp4|webm|mov|m4v|ogv|mkv|avi|wmv)$/i;function qp(e){return Kp.test(e)}function Jp({settings:e,theme:t}){let n=e?.backgroundSource??null,r=n?.startsWith(`url:`)?n.slice(4):c(n)?n:null,i=n?.startsWith(`file:`)?n.slice(5):null,a=Ke(i),o=n?.startsWith(`builtin:`)?Pp(n,t):r??a,s=r===null?i===null?n!==null&&Fp(n):qp(i):qp(r.split(/[?#]/)[0]);if(!n||!o)return null;let l=`blur(${e?.backgroundBlur??_e().backgroundBlur}px) saturate(${e?.backgroundSaturation??_e().backgroundSaturation}%) brightness(${e?.backgroundBrightness??_e().backgroundBrightness}%)`;return(0,W.jsxs)(Yp,{"aria-hidden":!0,children:[s?(0,W.jsx)(Zp,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:o,style:{filter:l}}):(0,W.jsx)(Xp,{src:o,style:{filter:l}}),(0,W.jsx)(Qp,{})]})}var Yp=A.div`
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
`,Xp=A.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,Zp=A.video`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,Qp=A.div`
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(var(--bg-rgb), 0.28), rgba(var(--bg-rgb), 0.5)),
    radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.08), transparent 60%);

    /* The light artwork is drawn pale already, so it only keeps a faint accent glow. */
    html[data-theme="light"] & {
        background: radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.06), transparent 60%);
    }
`;function $p({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=E(),s=(0,R.useRef)(null),[c,l]=(0,R.useState)(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return(0,R.useEffect)(()=>{s.current?.focus();let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200),r=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),i()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,r,!0),()=>{window.clearInterval(t),window.removeEventListener(`keydown`,r,!0)}},[n,i]),(0,co.createPortal)((0,W.jsx)(rm,{onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,W.jsxs)(im,{role:`alertdialog`,"aria-modal":`true`,children:[(0,W.jsx)(am,{children:o(`protected_folder`)}),(0,W.jsx)(om,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),(0,W.jsx)(sm,{children:t.map(e=>(0,W.jsxs)(cm,{children:[(0,W.jsx)(lm,{children:e.path}),(0,W.jsx)(um,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),(0,W.jsx)(dm,{children:em(o,u,r??!1)}),(0,W.jsx)(fm,{children:tm(o,u)}),(0,W.jsx)(pm,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),(0,W.jsxs)(mm,{children:[(0,W.jsx)(hm,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),(0,W.jsx)(gm,{disabled:c>0,onClick:a,type:`button`,children:c>0?nm(o,u,c):nm(o,u,0)})]})]})}),document.body)}function em(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function tm(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function nm(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var rm=A.div`
    position: fixed;
    inset: 0;
    z-index: 3500;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.76);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    ${Le}
`,im=A.div`
    width: min(560px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ze}
`,am=A.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,om=A.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,sm=A.div`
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
`,cm=A.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,lm=A.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,um=A.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,dm=A.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,fm=A.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,pm=A.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,mm=A.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,hm=A.button`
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
`,gm=A.button`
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
`;function _m({title:e,initial:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=E(),[o,s]=(0,R.useState)(t),c=(0,R.useRef)(null);(0,R.useEffect)(()=>{c.current?.focus(),c.current?.select()},[]),(0,R.useEffect)(()=>{let e=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),r())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[r]);let l=()=>{let e=o.trim();e.length>0&&i(e)};return(0,co.createPortal)((0,W.jsx)(vm,{onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,W.jsxs)(ym,{"aria-modal":`true`,role:`dialog`,children:[(0,W.jsx)(bm,{children:e}),(0,W.jsx)(xm,{"aria-label":e,onChange:e=>s(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),l())},ref:c,value:o}),(0,W.jsxs)(Sm,{children:[(0,W.jsx)(Cm,{onClick:r,type:`button`,children:a(`cancel`)}),(0,W.jsx)(wm,{disabled:o.trim().length===0,onClick:l,type:`button`,children:n})]})]})}),document.body)}var vm=A.div`
    position: fixed;
    inset: 0;
    z-index: 3000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
    ${Le}
`,ym=A.div`
    width: min(440px, 100%);
    padding: 20px 22px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-elevated);
    box-shadow: var(--shadow-dialog);
    ${ze}
`,bm=A.h3`
    margin-bottom: 14px;
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
`,xm=A.input`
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
`,Sm=A.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 18px;
`,Cm=A.button`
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
`,wm=A(Cm)`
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
`;function Tm(){let e=E(),[t,n]=(0,R.useState)(null),r=(0,R.useRef)(null),i=(0,R.useRef)(null);(0,R.useEffect)(()=>(qa(e=>new Promise(t=>{r.current=t,n(e)})),()=>qa(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return(0,R.useEffect)(()=>{if(t===null)return;i.current?.focus();let e=e=>{(e.key===`Escape`||e.key===`Enter`)&&(e.preventDefault(),e.stopPropagation(),a())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[t]),t===null?null:(0,co.createPortal)((0,W.jsx)(Em,{onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,W.jsxs)(Dm,{role:`alertdialog`,"aria-modal":`true`,children:[(0,W.jsx)(Om,{children:e(`notice`)}),(0,W.jsx)(km,{children:t}),(0,W.jsx)(Am,{children:(0,W.jsx)(jm,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var Em=A.div`
    position: fixed;
    inset: 0;
    z-index: 3000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
    ${Le}
`,Dm=A.div`
    width: min(440px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ze}
`,Om=A.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,km=A.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`,Am=A.div`
    display: flex;
    justify-content: flex-end;
`,jm=A.button`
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
`;function Mm({value:e,onPick:t,onClose:n,allowDefault:r=!0}){let i=E(),a=(0,R.useRef)(null),o=(0,R.useRef)(null),[s,c]=(0,R.useState)(null);return(0,R.useLayoutEffect)(()=>{let e=a.current?.parentElement;if(!e)return;let t=e.getBoundingClientRect();c({top:t.bottom+6,left:t.left})},[]),(0,R.useLayoutEffect)(()=>{if(!s||!o.current)return;let e=o.current.getBoundingClientRect(),t=e.bottom>window.innerHeight-8?Math.max(8,s.top-e.height-12):s.top,n=e.right>window.innerWidth-8?Math.max(8,window.innerWidth-e.width-8):s.left;(t!==s.top||n!==s.left)&&c({top:t,left:n})},[s]),(0,R.useEffect)(()=>{if(!n)return;let e=e=>{e.target?.closest(`[data-icon-menu]`)||n()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,n),window.addEventListener(`resize`,n),document.addEventListener(`scroll`,n,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,n),window.removeEventListener(`resize`,n),document.removeEventListener(`scroll`,n,!0)}},[n]),(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`span`,{ref:a,style:{display:`none`}}),s&&(0,co.createPortal)((0,W.jsxs)(Nm,{"data-icon-menu":`true`,onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),ref:o,style:{position:`fixed`,top:s.top,left:s.left},children:[Object.keys(qs).map(n=>(0,W.jsx)(Pm,{$active:e===n,onClick:()=>t(n),title:n,type:`button`,children:qs[n](16)},n)),(0,W.jsx)(Pm,{onClick:async()=>{let e=await Wa([`.png`,`.ico`,`.svg`,`.jpg`,`.jpeg`,`.webp`]);e&&t(`file:${e}`)},title:i(`choose_an_image`),type:`button`,children:(0,W.jsx)(ri,{size:13})}),r&&(0,W.jsx)(Pm,{$active:!e,onClick:()=>t(null),title:i(`default`),type:`button`,children:(0,W.jsx)(gi,{size:12})})]}),document.body)]})}var Nm=A.div`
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
`,Pm=A.button`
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
`,Fm=[{bit:256,group:`owner`,action:`read`},{bit:128,group:`owner`,action:`write`},{bit:64,group:`owner`,action:`execute`},{bit:32,group:`group`,action:`read`},{bit:16,group:`group`,action:`write`},{bit:8,group:`group`,action:`execute`},{bit:4,group:`other`,action:`read`},{bit:2,group:`other`,action:`write`},{bit:1,group:`other`,action:`execute`}];function Im({request:e}){let t=E(),n=(0,R.useRef)(null),r=e.items.length===1,i=e.canUseSystemSheet,[a,o]=(0,R.useState)(`general`),[s,c]=(0,R.useState)(e.items[0]),[l,u]=(0,R.useState)(s.name),[d,f]=(0,R.useState)(qm(s,`ReadOnly`)),[p,m]=(0,R.useState)(qm(s,`Hidden`)),[g,_]=(0,R.useState)(qm(s,`Archive`)),[y,b]=(0,R.useState)(s.unixModeValue??0),[x,S]=(0,R.useState)(!1),[C,w]=(0,R.useState)(null),[ee,T]=(0,R.useState)(null),[D,O]=(0,R.useState)(!1),te=(0,R.useRef)(!1),[k,ne]=(0,R.useState)(null),[A,re]=(0,R.useState)(0),[ie,j]=(0,R.useState)(``),[ae,M]=(0,R.useState)([]),[oe,se]=(0,R.useState)({}),[ce,le]=(0,R.useState)(!1),[ue,de]=(0,R.useState)(!1),[fe,pe]=(0,R.useState)(!1),me=(0,R.useRef)(!1),N=r&&!s.error,he=r&&!s.directory&&!s.error,ge=N&&l.trim()!==s.name,P=N&&i&&(d!==qm(s,`ReadOnly`)||p!==qm(s,`Hidden`)||!s.directory&&g!==qm(s,`Archive`)),F=N&&!i&&y!==(s.unixModeValue??0),_e=N&&!i&&(F||ce&&s.directory),ve=k!==null&&!Hm(ae,k.tags),ye=k!==null&&A!==k.rating,be=k!==null&&ie!==(k.comment??``),xe=k!==null&&!Um(oe,k.colors),Se=ve||ye||be||xe,we=ge||P||_e||Se,Te=e=>{c(e),u(e.name),f(qm(e,`ReadOnly`)),m(qm(e,`Hidden`)),_(qm(e,`Archive`)),b(e.unixModeValue??0)},I=async()=>{if(!we||x)return!0;S(!0),w(null);try{let e=s.path;if(ge){let n=await At(e,l.trim());if(!n.ok)return w(n.error??t(`could_not_rename_the_entry`)),!1;e=n.path??e}if(P||_e){let n=await ht({path:e,readOnly:i?d:void 0,hidden:i?p:void 0,archive:i&&!s.directory?g:void 0,unixMode:i?void 0:y,recursive:!i&&s.directory?ce:void 0});if(!n.ok)return w(n.error??t(`could_not_change_the_properties`)),!1;n.info&&(Te(n.info),e=n.info.path)}if(Se){if(!await _t({path:e,tags:ve?ae:void 0,rating:ye?A:void 0,comment:be?ie:void 0,colors:xe?oe:void 0}))return w(t(`could_not_change_the_properties`)),!1;ne({tags:[...ae],rating:A,comment:ie.length>0?ie:null,editable:!0,allTags:(k?.allTags??[]).map(e=>({...e,color:oe[e.name]??e.color})),colors:{...oe}})}if(ge&&!P&&!F){let t=await pt(e);t&&Te(t)}return!0}finally{S(!1)}},Ee=()=>z(),Oe=async()=>{await I()&&Ee()};(0,R.useEffect)(()=>{a===`hashes`&&!te.current&&he&&(te.current=!0,O(!0),mt(s.path).then(e=>T(e),()=>T({items:[]})).finally(()=>O(!1)))},[a,he,s.path]),(0,R.useEffect)(()=>{a===`details`&&!me.current&&r&&(me.current=!0,gt(s.path).then(e=>{e&&(ne(e),re(e.rating),j(e.comment??``),M(e.tags),se(e.colors))},()=>void 0))},[a,r,s.path]);let ke=async()=>{let e=await pt(s.path);e&&Te(e)},Ae=async e=>{if(pe(!1),!N)return;let n=s.path.replace(/[\\/][^\\/]+$/,``),r=v(s.path),i=e===null?null:e.startsWith(`file:`)?e:`icon:${e}`;await De(n,r,i)?(c(e=>({...e,iconSource:i})),Ce()):w(t(`could_not_change_the_properties`))};return(0,R.useEffect)(()=>{n.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),z()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[]),(0,co.createPortal)((0,W.jsx)(Ym,{onPointerDown:e=>{e.target===e.currentTarget&&Ee()},children:(0,W.jsxs)(Xm,{role:`dialog`,"aria-modal":`true`,"aria-label":t(`properties`),children:[(0,W.jsx)(Zm,{children:r?(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)($m,{disabled:!N,onClick:()=>pe(e=>!e),title:N?t(`change_icon`):void 0,type:`button`,children:(0,W.jsx)(Km,{info:s})}),fe&&(0,W.jsx)(Mm,{allowDefault:!0,onClose:()=>pe(!1),onPick:e=>void Ae(e),value:s.iconSource?.startsWith(`icon:`)?s.iconSource.slice(5):void 0}),(0,W.jsxs)(eh,{children:[(0,W.jsx)(nh,{"aria-label":t(`name`),disabled:!N,onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Enter`&&Oe()},spellCheck:!1,value:l}),(0,W.jsx)(rh,{children:Sa(s.name,s.directory,s.linkTarget,t)})]})]}):(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)($m,{children:(0,W.jsx)(Zr,{size:30})}),(0,W.jsxs)(eh,{children:[(0,W.jsx)(th,{children:t(`count_items`,{count:e.items.length})}),(0,W.jsx)(rh,{children:t(`selection`)})]})]})}),(0,W.jsx)(ih,{}),r&&(0,W.jsxs)(ah,{role:`tablist`,children:[(0,W.jsx)(oh,{$active:a===`general`,onClick:()=>o(`general`),role:`tab`,type:`button`,children:t(`general`)}),(0,W.jsx)(oh,{$active:a===`details`,onClick:()=>o(`details`),role:`tab`,type:`button`,children:t(`details`)}),he&&(0,W.jsx)(oh,{$active:a===`hashes`,onClick:()=>o(`hashes`),role:`tab`,type:`button`,children:t(`hashes`)}),!i&&(0,W.jsx)(oh,{$active:a===`permissions`,onClick:()=>o(`permissions`),role:`tab`,type:`button`,children:t(`permissions`)})]}),(0,W.jsxs)(sh,{children:[r?s.error?(0,W.jsx)(eg,{children:s.error}):a===`general`?(0,W.jsx)(Lm,{info:s,readOnly:d,hidden:p,archive:g,windows:i,editable:N,onRefresh:()=>void ke(),onReadOnly:f,onHidden:m,onArchive:_}):a===`details`?(0,W.jsx)(Rm,{info:s,editable:N&&k!==null,allTags:k?.allTags??[],tags:ae,colors:oe,rating:A,comment:ie,onTags:M,onColors:se,onRating:re,onComment:j}):a===`hashes`?(0,W.jsx)(zm,{hashes:ee,hashing:D}):(0,W.jsx)(Bm,{info:s,mode:y,recursive:ce,advanced:ue,onAdvanced:de,onRecursive:le,onChange:b}):(0,W.jsx)(Xh,{children:e.items.map(e=>(0,W.jsxs)(Zh,{children:[(0,W.jsx)(Qh,{title:e.path,children:e.name}),(0,W.jsx)($h,{children:e.error?e.error:e.directory?t(`folder`):h(e.size)})]},e.path))}),C&&(0,W.jsx)(eg,{children:C})]}),(0,W.jsx)(ih,{}),(0,W.jsxs)(tg,{children:[i&&(0,W.jsx)(rg,{onClick:()=>void Lt(e.items.map(e=>e.path)),type:`button`,children:t(`windows_properties`)}),(0,W.jsx)(ng,{}),(0,W.jsx)(ig,{disabled:x,onClick:()=>void Oe(),ref:n,type:`button`,children:t(`ok`)}),(0,W.jsx)(ig,{disabled:x,onClick:Ee,type:`button`,children:t(`cancel`)}),(0,W.jsx)(ig,{disabled:x||!we,onClick:()=>void I(),type:`button`,children:t(`apply`)})]})]})}),document.body)}function Lm({info:e,readOnly:n,hidden:r,archive:i,windows:a,editable:o,onRefresh:s,onReadOnly:c,onHidden:l,onArchive:u}){let d=E(),f=e.path.slice(0,Math.max(0,e.path.length-e.name.length-1)),p=Math.max(0,e.volumeTotal-e.volumeFree),m=e.volumeTotal>0?p/e.volumeTotal:0;return(0,W.jsxs)(lh,{children:[(0,W.jsxs)(uh,{children:[(0,W.jsx)(dh,{children:d(`general`)}),(0,W.jsx)(fh,{onClick:s,title:d(`refresh`),type:`button`,children:(0,W.jsx)(ni,{size:12})})]}),(0,W.jsxs)(ch,{children:[(0,W.jsx)(Wm,{label:d(`type`),value:Sa(e.name,e.directory,e.linkTarget,d)}),(0,W.jsx)(Wm,{label:d(`location`),value:f,wrap:!0}),(0,W.jsx)(Wm,{label:d(`size`),value:e.size>0?d(`bytes_in_parentheses`,{size:h(e.size),bytes:e.size.toLocaleString()}):`—`}),e.directory&&(0,W.jsx)(Wm,{label:d(`items`),value:d(`count_files_and_folders`,{files:e.fileCount,folders:e.folderCount})}),!e.directory&&e.sizeOnDisk>0&&(0,W.jsx)(Wm,{label:d(`size_on_disk`),value:h(e.sizeOnDisk)}),e.fileSystem&&(0,W.jsx)(Wm,{label:d(`filesystem`),value:e.fileSystem}),e.mountPoint&&(0,W.jsx)(Wm,{label:d(`mount_point`),value:e.mountPoint,wrap:!0}),e.mountSource&&(0,W.jsx)(Wm,{label:d(`mount_source`),value:e.mountSource,wrap:!0}),a?(0,W.jsx)(Wm,{label:d(`attributes`),value:(0,W.jsxs)(zh,{children:[(0,W.jsx)(Gm,{checked:n,disabled:!o,label:d(`read_only`),onChange:c}),(0,W.jsx)(Gm,{checked:r,disabled:!o,label:d(`hidden`),onChange:l}),!e.directory&&(0,W.jsx)(Gm,{checked:i,disabled:!o,label:d(`archive`),onChange:u})]})}):(0,W.jsx)(Wm,{label:d(`attributes`),value:e.attributes.map(e=>Jm(d,e)).join(`, `)||`—`}),(0,W.jsx)(Wm,{label:d(`created`),value:(0,W.jsx)(Vm,{value:e.created})}),(0,W.jsx)(Wm,{label:d(`modified`),value:(0,W.jsx)(Vm,{value:e.modified})}),(0,W.jsx)(Wm,{label:d(`accessed`),value:(0,W.jsx)(Vm,{value:e.accessed})})]}),e.volumeTotal>0&&(0,W.jsxs)(mh,{children:[(0,W.jsxs)(hh,{children:[(0,W.jsx)(`span`,{children:d(`free_space`)}),(0,W.jsxs)(`span`,{children:[h(e.volumeFree),` / `,h(e.volumeTotal)]})]}),(0,W.jsx)(gh,{children:(0,W.jsx)(_h,{$tone:t(m),$width:Math.round(m*100)})}),(0,W.jsxs)(vh,{children:[Math.round((1-m)*100),`%`]})]})]})}function Rm({info:e,editable:t,allTags:n,tags:r,colors:i,rating:a,comment:o,onTags:s,onColors:c,onRating:l,onComment:u}){let d=E(),[f,p]=(0,R.useState)(``),[m,h]=(0,R.useState)(`#2dd4bf`),g=e=>i[e]??n.find(t=>t.name===e)?.color??`#64748b`,_=[...new Set([...n.map(e=>e.name),...r])].sort((e,t)=>e.localeCompare(t)),v=e=>s(r.includes(e)?r.filter(t=>t!==e):[...r,e]),y=(e,t)=>c({...i,[e]:t}),b=()=>{let e=f.trim();e.length!==0&&(r.includes(e)||s([...r,e]),c({...i,[e]:m}),p(``))};return(0,W.jsxs)(lh,{children:[(0,W.jsx)(uh,{children:(0,W.jsx)(dh,{children:d(`details`)})}),(0,W.jsxs)(ch,{children:[(0,W.jsx)(Wm,{label:d(`type`),value:Sa(e.name,e.directory,e.linkTarget,d)}),(0,W.jsx)(Wm,{label:d(`path`),value:e.path,wrap:!0}),e.linkTarget&&(0,W.jsx)(Wm,{label:d(`link_target`),value:e.linkTarget,wrap:!0}),e.unixMode&&(0,W.jsx)(Wm,{label:d(`permissions`),value:(0,W.jsx)(Vh,{children:e.unixMode})})]}),(0,W.jsxs)(yh,{children:[(0,W.jsx)(bh,{children:d(`tags`)}),_.length>0&&(0,W.jsx)(Sh,{children:_.map(e=>{let n=g(e),i=r.includes(e);return(0,W.jsxs)(Ch,{children:[(0,W.jsx)(yc,{ariaLabel:d(`color_of_tag`,{tag:e}),disabled:!t,title:d(`change_this_tag_s_color`),value:n,onChange:t=>y(e,t)}),(0,W.jsxs)(wh,{$color:n,$ink:Bc(n),$on:i,disabled:!t,onClick:()=>v(e),type:`button`,children:[i&&(0,W.jsx)(hi,{size:10}),(0,W.jsx)(`span`,{children:e})]})]},e)})}),(0,W.jsxs)(xh,{children:[(0,W.jsx)(yc,{ariaLabel:d(`color_of_the_new_tag`),disabled:!t,title:d(`color_of_the_new_tag`),value:m,onChange:h}),(0,W.jsx)(Th,{disabled:!t,onChange:e=>p(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),b())},placeholder:d(`new_tag`),value:f}),(0,W.jsxs)(Eh,{disabled:!t||f.trim().length===0,onClick:b,type:`button`,children:[(0,W.jsx)(ri,{size:11}),d(`add`)]})]})]}),(0,W.jsxs)(yh,{children:[(0,W.jsx)(bh,{children:d(`rating`)}),(0,W.jsx)(Dh,{children:[1,2,3,4,5].map(e=>(0,W.jsx)(Oh,{$on:e<=a,"aria-label":String(e),disabled:!t,onClick:()=>l(a===e?0:e),type:`button`,children:(0,W.jsx)(Hi,{size:16})},e))})]}),(0,W.jsxs)(yh,{children:[(0,W.jsx)(bh,{children:d(`comment`)}),(0,W.jsx)(kh,{disabled:!t,onChange:e=>u(e.target.value),rows:3,spellCheck:!1,value:o})]})]})}function zm({hashes:e,hashing:t}){let n=E(),[r,i]=(0,R.useState)(``);if(t||!e)return(0,W.jsxs)(Hh,{children:[n(`calculating`),`…`]});if(e.error)return(0,W.jsx)(eg,{children:e.error});let a=(e.items??[]).filter(e=>e.value.length>0),o=r.trim().toLowerCase(),s=o.length>0?a.some(e=>e.value.toLowerCase()===o):null;return(0,W.jsxs)(`div`,{children:[(0,W.jsx)(ch,{children:a.map(e=>(0,W.jsx)(Wm,{label:e.name,value:(0,W.jsxs)(Uh,{children:[(0,W.jsx)(Wh,{children:e.value}),(0,W.jsx)(Gh,{onClick:()=>void navigator.clipboard.writeText(e.value),title:n(`copy`),type:`button`,children:(0,W.jsx)(ta,{size:11})})]}),wrap:!0},e.name))}),(0,W.jsxs)(Kh,{children:[(0,W.jsx)(qh,{children:n(`paste_a_hash_to_compare`)}),(0,W.jsx)(Jh,{onChange:e=>i(e.target.value),placeholder:`…`,spellCheck:!1,value:r}),s!==null&&(0,W.jsx)(Yh,{$ok:s,children:n(s?`hash_matches`:`hash_does_not_match`)})]})]})}function Bm({info:e,mode:t,recursive:n,advanced:r,onAdvanced:i,onRecursive:a,onChange:o}){let s=E(),c=(0,R.useMemo)(()=>Fm.map((e,n)=>(t&e.bit)===0?`-`:`rwx`[n%3]).join(``),[t]),l=4|!!e.directory,u=6|!!e.directory,d=[{value:0,label:s(`no_access`)},{value:l,label:s(`view_only`)},{value:u,label:s(`can_view_and_modify`)}],f=e=>Fm.filter(t=>t.group===e).reduce((e,n)=>(t&n.bit)===0?e:e|n.bit,0),p=(e,n)=>{let r=Fm.filter(t=>t.group===e).reduce((e,t)=>e|t.bit,0);o(t&~r|n&r)};return(0,W.jsxs)(lh,{children:[(0,W.jsx)(uh,{children:(0,W.jsx)(dh,{children:s(`permissions`)})}),(0,W.jsxs)(ch,{children:[(0,W.jsx)(Wm,{label:s(`permissions`),value:(0,W.jsx)(Vh,{children:c})}),e.owner&&(0,W.jsx)(Wm,{label:s(`owner`),value:e.owner}),e.group&&(0,W.jsx)(Wm,{label:s(`group`),value:e.group})]}),(0,W.jsxs)(yh,{children:[(0,W.jsx)(bh,{children:s(`permissions`)}),[`owner`,`group`,`other`].map(e=>(0,W.jsxs)(Ah,{children:[(0,W.jsx)(jh,{children:s(e)}),(0,W.jsx)(Mh,{onChange:t=>p(e,Number(t.target.value)),value:f(e),children:d.map(e=>(0,W.jsx)(`option`,{value:e.value,children:e.label},e.value))})]},e))]}),(0,W.jsxs)(yh,{children:[(0,W.jsxs)(Nh,{onClick:()=>i(!r),type:`button`,children:[(0,W.jsx)(`span`,{children:r?`▾`:`▸`}),s(`advanced_permissions`)]}),r&&(0,W.jsxs)(Ph,{children:[(0,W.jsx)(Ih,{}),(0,W.jsx)(Ih,{children:s(`read`)}),(0,W.jsx)(Ih,{children:s(`write`)}),(0,W.jsx)(Ih,{children:s(`execute`)}),[`owner`,`group`,`other`].map(e=>(0,W.jsxs)(Fh,{children:[(0,W.jsx)(Ih,{children:s(e)}),Fm.filter(t=>t.group===e).map(e=>(0,W.jsx)(Ih,{children:(0,W.jsx)(`input`,{checked:(t&e.bit)!==0,onChange:n=>o(n.target.checked?t|e.bit:t&~e.bit),type:`checkbox`})},e.bit))]},e))]})]}),e.directory&&(0,W.jsx)(yh,{children:(0,W.jsx)(Gm,{checked:n,label:s(`apply_to_all_subfolders`),onChange:a})})]})}function Vm({value:e}){let t=(0,R.useSyncExternalStore)(Da,Oa),n=d(e),r=o(e,t);return(0,W.jsxs)(`span`,{children:[n,r!==n&&(0,W.jsxs)(ph,{children:[` · `,r]})]})}function Hm(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}function Um(e,t){let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>e[n]===t[n])}function Wm({label:e,value:t,wrap:n=!1}){return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(Lh,{children:e}),(0,W.jsx)(Rh,{$wrap:n,title:typeof t==`string`?t:void 0,children:t})]})}function Gm({checked:e,disabled:t=!1,label:n,onChange:r}){return(0,W.jsxs)(Bh,{$disabled:t,children:[(0,W.jsx)(`input`,{checked:e,disabled:t,onChange:e=>r(e.target.checked),type:`checkbox`}),n]})}function Km({info:e}){let t=e.iconSource,n=t?.startsWith(`file:`)?t.slice(5):null,r=Fe(n),i=I(t?null:e.path,e.directory,!0);return t?.startsWith(`icon:`)?(0,W.jsx)(ba,{name:t.slice(5),size:30}):r?(0,W.jsx)(Qm,{alt:``,src:r}):i?(0,W.jsx)(Qm,{alt:``,src:i}):e.directory?(0,W.jsx)(Zr,{size:30}):(0,W.jsx)(Qr,{size:30})}function qm(e,t){return e.attributes.some(e=>e.toLowerCase()===t.toLowerCase())}function Jm(e,t){switch(t.toLowerCase()){case`readonly`:return e(`read_only`);case`hidden`:return e(`hidden`);case`system`:return e(`system`);case`directory`:return e(`folder`);case`archive`:return e(`archive`);case`compressed`:return e(`compressed`);case`encrypted`:return e(`encrypted`);case`reparsepoint`:return e(`link`);case`temporary`:return e(`temporary`);default:return t}}var Ym=A.div`
    position: fixed;
    inset: 0;
    z-index: 3400;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.64);
    ${Le}
`,Xm=A.div`
    display: flex;
    flex-direction: column;
    width: min(540px, 100%);
    max-height: min(760px, 88vh);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ze}
`,Zm=A.div`
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    padding: 16px 18px 12px;
`,Qm=A.img`
    width: 34px;
    height: 34px;
    object-fit: contain;
`,$m=A.button`    display: grid;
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
`,eh=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    flex: 1;
`,th=A.div`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,nh=A.input`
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
`,rh=A.div`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ih=A.hr`
    height: 0;
    margin: 0;
    border: 0;
    border-top: 1px solid var(--border-color);
`,ah=A.div`
    display: flex;
    gap: 2px;
    padding: 8px 18px 0;
`,oh=A.button`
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
`,sh=A.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
`,ch=A.div`
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr);
    gap: 7px 12px;
    padding: 12px 18px 14px;
`,lh=A.div`
    display: flex;
    flex-direction: column;
`,uh=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 18px 0;
`,dh=A.div`
    color: var(--text-muted);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
`,fh=A.button`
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
`,ph=A.span`
    color: var(--text-muted);
`,mh=A.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 0 18px 14px;
`,hh=A.div`
    display: flex;
    justify-content: space-between;
    gap: 10px;
    color: var(--text-muted);
    font-size: 11px;
`,gh=A.div`
    height: 6px;
    overflow: hidden;
    border-radius: 3px;
    background: var(--bg-input);
`,_h=A.div`
    height: 100%;
    width: ${({$width:e})=>e}%;
    background: ${({$tone:e})=>e};
    border-radius: 3px;
`,vh=A.div`
    color: var(--text-muted);
    font-size: 10.5px;
    text-align: right;
`,yh=A.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,bh=A.div`
    color: var(--text-muted);
    font-size: 11px;
`,xh=A.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px;
`,Sh=A.div`
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 2px;
`,Ch=A.div`
    display: inline-flex;
    align-items: center;
    gap: 3px;
`,wh=A.button`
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
`,Th=A.input`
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
`,Eh=A.button`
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
`,Dh=A.div`
    display: flex;
    gap: 2px;
`,Oh=A.button`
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
`,kh=A.textarea`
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
`,Ah=A.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,jh=A.span`
    flex: 0 0 96px;
    color: var(--text-muted);
    font-size: 11.5px;
`,Mh=A.select`
    flex: 1;
    padding: 4px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
`,Nh=A.button`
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
`,Ph=A.div`
    display: grid;
    grid-template-columns: 96px repeat(3, 1fr);
    gap: 5px 10px;
    margin-top: 6px;
`,Fh=A.div`
    display: contents;
`,Ih=A.div`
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
`,Lh=A.div`
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,Rh=A.div`
    overflow: ${({$wrap:e})=>e?`visible`:`hidden`};
    color: var(--text-primary);
    font-size: 11.5px;
    line-height: 1.5;
    text-overflow: ellipsis;
    ${({$wrap:e})=>e?`overflow-wrap: anywhere;`:`white-space: nowrap;`}
`,zh=A.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    align-items: center;
`,Bh=A.label`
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
`,Vh=A.span`
    font-family: var(--font-mono);
`,Hh=A.p`
    margin: 0;
    padding: 14px 18px;
    color: var(--text-muted);
    font-size: 11.5px;
`,Uh=A.span`
    display: flex;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
`,Wh=A.span`
    min-width: 0;
    overflow-wrap: anywhere;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.45;
`,Gh=A.button`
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
`,Kh=A.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,qh=A.span`
    color: var(--text-muted);
    font-size: 11px;
`,Jh=A.input`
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
`,Yh=A.span`
    color: ${({$ok:e})=>e?`#4ade80`:`#fca5a5`};
    font-size: 11px;
    font-weight: 600;
`,Xh=A.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-height: 320px;
    overflow-y: auto;
    padding: 10px 18px 12px;
`,Zh=A.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 2px 0;
`,Qh=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,$h=A.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 10.5px;
`,eg=A.p`
    margin: 0;
    padding: 0 18px 12px;
    color: #fca5a5;
    font-size: 11.5px;
`,tg=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
`,ng=A.div`
    flex: 1;
`,rg=A.button`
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
`,ig=A.button`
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
`,ag=`yafm.conflicts.last`;function og(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function sg({conflicts:e,move:t,defaultAction:n,remember:r,onResolve:i,title:a,subtitle:o}){let s=E(),c=(r?og(Ba(ag)):null)??og(n),[l,u]=(0,R.useState)(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&c===`overwrite`?`skip`:c,name:e.suggestedName}]))),f=(0,R.useRef)(null),p=(e,t)=>u(n=>({...n,[e]:{...n[e],...t}})),m=t=>u(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),g=e.every(e=>{let t=l[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return(0,R.useEffect)(()=>{f.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),i(null)):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[i]),(0,co.createPortal)((0,W.jsx)(lg,{onPointerDown:e=>{e.target===e.currentTarget&&i(null)},children:(0,W.jsxs)(ug,{"aria-label":s(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[(0,W.jsxs)(dg,{children:[(0,W.jsx)(fg,{children:a??s(`copy_conflicts`)}),(0,W.jsx)(pg,{children:o??(0,W.jsxs)(W.Fragment,{children:[s(t?`move_1_item`:`copy_1_item`),` · `,s(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&(0,W.jsxs)(yg,{children:[(0,W.jsx)(bg,{children:s(`apply_to_all`)}),(0,W.jsx)(kg,{$on:!1,onClick:()=>m(`overwrite`),type:`button`,children:s(`overwrite`)}),(0,W.jsx)(kg,{$on:!1,onClick:()=>m(`rename`),type:`button`,children:s(`rename`)}),(0,W.jsx)(kg,{$on:!1,onClick:()=>m(`skip`),type:`button`,children:s(`skip`)})]}),(0,W.jsx)(mg,{children:e.map(e=>{let t=l[e.source],n=e.targetModified>0&&e.sourceModified===e.targetModified,r=e.targetCreated>0&&e.sourceCreated===e.targetCreated,i=e.sourceModified>0&&e.targetModified>0&&e.sourceModified<e.targetModified,a=e.sourceModified>0&&e.targetModified>0&&e.sourceModified>e.targetModified,o=e.sourceCreated>0&&e.sourceCreated>e.targetCreated,c=e.sourceCreated>0&&e.targetCreated>0&&e.sourceCreated<e.targetCreated;return(0,W.jsxs)(hg,{children:[(0,W.jsxs)(gg,{children:[(0,W.jsxs)(_g,{title:e.source,children:[(0,W.jsx)(cg,{directory:e.directory,path:e.source}),(0,W.jsx)(xg,{children:e.name})]}),(0,W.jsx)(vg,{children:`→`}),(0,W.jsxs)(_g,{title:e.destination,children:[(0,W.jsx)(cg,{directory:e.directory,path:e.destination}),(0,W.jsx)(xg,{children:e.name})]}),e.samePath?(0,W.jsx)(Cg,{children:s(`this_is_the_same_path`)}):e.sourceModified===0?(0,W.jsx)(Sg,{$older:!1,$newer:!1}):(0,W.jsx)(Sg,{$older:i,$newer:a,children:s(i?`source_is_older`:a?`source_is_newer`:`same_time`)})]}),(0,W.jsxs)(wg,{children:[(0,W.jsx)(`span`,{}),(0,W.jsx)(Tg,{children:s(`source`)}),(0,W.jsx)(Tg,{children:s(`destination`)}),(0,W.jsxs)(Eg,{children:[s(`modified`),n&&(0,W.jsxs)(W.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,W.jsx)(Dg,{$new:a,children:d(e.sourceModified)}),(0,W.jsx)(Dg,{$new:i,children:e.targetModified>0?d(e.targetModified):`—`}),(0,W.jsxs)(Eg,{children:[s(`created`),r&&(0,W.jsxs)(W.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,W.jsx)(Dg,{$new:o,children:d(e.sourceCreated)}),(0,W.jsx)(Dg,{$new:c,children:e.targetCreated>0?d(e.targetCreated):`—`}),!e.directory&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(Eg,{children:s(`size`)}),(0,W.jsx)(Dg,{$new:e.sourceSize>e.targetSize,children:h(e.sourceSize)}),(0,W.jsx)(Dg,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?h(e.targetSize):`—`})]})]}),(0,W.jsxs)(Og,{children:[(0,W.jsx)(kg,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>p(e.source,{action:`overwrite`}),type:`button`,children:s(`overwrite`)}),(0,W.jsx)(kg,{$on:t.action===`rename`,onClick:()=>p(e.source,{action:`rename`}),type:`button`,children:s(`rename`)}),(0,W.jsx)(kg,{$on:t.action===`skip`,onClick:()=>p(e.source,{action:`skip`}),type:`button`,children:s(`skip`)})]}),t.action===`rename`&&(0,W.jsxs)(Ag,{children:[(0,W.jsx)(`input`,{onChange:t=>p(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),(0,W.jsx)(jg,{onClick:()=>p(e.source,{name:e.suggestedName}),type:`button`,children:s(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&(0,W.jsx)(Cg,{children:s(`replace_the_whole_folder`)})]},e.source)})}),(0,W.jsxs)(Mg,{children:[(0,W.jsx)(Ng,{}),(0,W.jsx)(Pg,{onClick:()=>i(null),type:`button`,children:s(`cancel`)}),(0,W.jsx)(Pg,{$primary:!0,disabled:!g,onClick:()=>{if(!g)return;let t=new Set,n=e.map(e=>{let n=l[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(r&&t.size===1){let[e]=[...t];Va(ag,e)}i(n)},ref:f,type:`button`,children:s(`ok`)})]})]})}),document.body)}function cg({path:e,directory:t}){let n=I(e??null,t);return n?(0,W.jsx)(`img`,{alt:``,height:22,src:n,width:22}):t?(0,W.jsx)(Zr,{size:22}):(0,W.jsx)(Qr,{size:22})}var lg=A.div`
    position: fixed;
    inset: 0;
    z-index: 3450;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.64);
    ${Le}
`,ug=A.div`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ze}
`,dg=A.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 15px 18px 10px;
`,fg=A.div`
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
`,pg=A.div`
    color: var(--text-muted);
    font-size: 10.5px;
`,mg=A.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 0 18px 12px;
`,hg=A.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,gg=A.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,_g=A.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
`,vg=A.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 12px;
`,yg=A.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 18px 10px;
`,bg=A.span`
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 9.5px;
`,xg=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Sg=A.span`
    flex: 0 0 auto;
    margin-left: auto;
    color: ${({$older:e,$newer:t})=>e?`#fbbf24`:t?`#4ade80`:`var(--text-muted)`};
    font-size: 9.5px;
    font-weight: ${({$newer:e})=>e?600:400};
`,Cg=A.span`
    flex: 1;
    color: #fbbf24;
    font-size: 9.5px;
    text-align: right;
`,wg=A.div`
    display: grid;
    grid-template-columns: 62px minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 8px;
    padding-left: 22px;
`,Tg=A.span`
    color: var(--text-muted);
    font-size: 9px;
    text-transform: uppercase;
`,Eg=A.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,Dg=A.span`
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
`,Og=A.div`
    display: flex;
    gap: 4px;
    padding-left: 22px;
`,kg=A.button`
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
`,Ag=A.div`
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
`,jg=A.button`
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
`,Mg=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,Ng=A.div`
    flex: 1;
`,Pg=A.button`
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
`;function Fg(){let e=E(),[t,n]=(0,R.useState)(null);(0,R.useEffect)(()=>D.on(e=>{let t=e;t.type===`fs.elevation.ask`&&t.data&&n(t.data)}),[]);let r=e=>{let r=t;n(null),r&&D.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return(0,W.jsx)(Ge,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function Ig(){let e=E(),[t,n]=(0,R.useState)(null),[r,i]=(0,R.useState)(``),a=(0,R.useRef)(null),o=(0,R.useRef)(null);(0,R.useEffect)(()=>(Ya((e,t)=>new Promise(r=>{a.current=r,i(``),n({archive:e,wrong:t})})),()=>Ya(null)),[]),(0,R.useEffect)(()=>{t&&window.setTimeout(()=>o.current?.focus(),0)},[t]);let s=e=>{let t=a.current;a.current=null,n(null),t?.(e)};if(!t)return null;let c=()=>{r.length>0&&s(r)};return(0,co.createPortal)((0,W.jsx)(Lg,{onPointerDown:e=>{e.target===e.currentTarget&&s(null)},children:(0,W.jsxs)(Rg,{role:`dialog`,"aria-modal":`true`,children:[(0,W.jsx)(zg,{children:e(`archive_password`)}),(0,W.jsx)(Bg,{children:t.wrong?e(`that_password_did_not_open_the_archive_try_again`):e(`this_archive_is_encrypted_enter_its_password`)}),(0,W.jsx)(Vg,{title:t.archive,children:t.archive}),(0,W.jsx)(Hg,{onChange:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),c()):e.key===`Escape`&&(e.preventDefault(),s(null))},ref:o,spellCheck:!1,type:`password`,value:r}),(0,W.jsxs)(Ug,{children:[(0,W.jsx)(Wg,{onClick:()=>s(null),type:`button`,children:e(`cancel`)}),(0,W.jsx)(Gg,{disabled:r.length===0,onClick:c,type:`button`,children:e(`ok`)})]})]})}),document.body)}var Lg=A.div`
    position: fixed;
    inset: 0;
    z-index: 3000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
    ${Le}
`,Rg=A.div`
    width: min(430px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ze}
`,zg=A.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,Bg=A.p`
    margin: 0 0 8px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Vg=A.div`
    margin-bottom: 10px;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Hg=A.input`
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
`,Ug=A.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 16px;
`,Wg=A.button`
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
`,Gg=A(Wg)`
    border-color: rgba(var(--accent-rgb), 0.45);
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--text-primary);
`;function Kg({query:e,mode:t,matchCase:n,regex:r,total:i,current:a,focusToken:o,compact:s=!1,placeholder:c,onQuery:l,onPrevious:u,onNext:d,onMatchCase:f,onRegex:p,onMode:m,onClose:h,onSelectMatches:g}){let _=E(),v=(0,R.useRef)(null),y=c??_(`search_this_folder`);(0,R.useEffect)(()=>{let e=v.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[o]);let b=e=>{e(),v.current?.focus()};return(0,W.jsxs)(qg,{children:[(0,W.jsx)(ei,{}),(0,W.jsx)(Jg,{"aria-label":y,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?u():d()),e.key===`Escape`&&(e.preventDefault(),h())},placeholder:y,ref:v,spellCheck:!1,value:e}),!s&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(Yg,{children:i===0?`0/0`:`${a+1}/${i}`}),g&&(0,W.jsx)(Xg,{disabled:i===0,onClick:g,title:_(`select_all_matches`),type:`button`,children:(0,W.jsx)(hi,{size:12})}),(0,W.jsx)(Xg,{$chevron:!0,onClick:()=>b(u),title:_(`previous_match_shift_enter`),type:`button`,children:(0,W.jsx)(oi,{size:12})}),(0,W.jsx)(Xg,{$chevron:!0,$down:!0,onClick:()=>b(d),title:_(`next_match_enter`),type:`button`,children:(0,W.jsx)(oi,{size:12})})]}),(0,W.jsx)(Zg,{$on:n,onClick:()=>b(f),title:_(`match_case`),type:`button`,children:`Aa`}),(0,W.jsx)(Zg,{$on:r,onClick:()=>b(p),title:_(`regular_expression`),type:`button`,children:`.*`}),!s&&(0,W.jsx)(Qg,{$on:t===`hide`,onClick:()=>b(m),title:_(t===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:t===`hide`?(0,W.jsx)(vi,{size:12}):(0,W.jsx)(_i,{size:12})}),(0,W.jsx)(Xg,{onClick:h,title:_(`close_search_esc`),type:`button`,children:(0,W.jsx)(gi,{size:12})})]})}var qg=A.div`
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
`,Jg=A.input`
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
`,Yg=A.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,Xg=A.button`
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
`,Zg=A.button`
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
`,Qg=A(Zg)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function $g({path:e,label:t,icon:n,focusToken:r,onNavigate:i,onContextMenu:a}){let o=E(),s=jn(),[c,l]=(0,R.useState)(!1),[u,d]=(0,R.useState)(``),[f,p]=(0,R.useState)([]),[m,h]=(0,R.useState)(0),[g,_]=(0,R.useState)(null),[v,y]=(0,R.useState)(null),[b,x]=(0,R.useState)(null),S=(0,R.useRef)(null),C=(0,R.useRef)(null),w=(0,R.useRef)(0);(0,R.useEffect)(()=>{if(!Il(e)){x(null);return}let t=Ll(e);if(!t){x(null);return}let n=!0;return Al().then(e=>{if(!n)return;let r=e.find(e=>e.id===t.deviceId),i=r?.shares.find(e=>e.id===t.shareId);x({device:r?.name??t.deviceId,share:i?.name??t.shareId})},()=>n&&x(null)),()=>{n=!1}},[e]),(0,R.useEffect)(()=>{c||d(e.replace(/\\/g,`/`))},[e,c]),(0,R.useEffect)(()=>{r&&r!==w.current&&(w.current=r,d(e.replace(/\\/g,`/`)),l(!0))},[r,e]),(0,R.useEffect)(()=>{c&&S.current?.select()},[c]),(0,R.useEffect)(()=>{if(!c)return;let e=()=>l(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[c]);let ee=()=>{d(e.replace(/\\/g,`/`)),l(!0)},T=t=>{let n=u.trim(),r=!!(t?.ctrlKey||t?.metaKey);l(!1),n.length>0&&(n!==e||r)&&i(n,r)};(0,R.useEffect)(()=>{if(!c){p([]);return}let e=r_(u);if(!e){p([]);return}let t=!1,n=window.setTimeout(()=>{Xe(e.parent,!1).then(n=>{if(t)return;let r=e.prefix.toLowerCase(),i=n.entries.filter(e=>e.isDirectory&&e.name.toLowerCase().startsWith(r)).sort((e,t)=>e.name.localeCompare(t.name)).slice(0,40).map(e=>({name:e.name,path:e.fullPath}));p(i),h(0)},()=>{t||p([])})},120);return()=>{t=!0,window.clearTimeout(n)}},[u,c]);let D=(e,t=!1)=>{l(!1),i(e.path,t)};if((0,R.useLayoutEffect)(()=>{if(!c){_(null);return}let e=()=>{let e=C.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);_({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[c]),c)return(0,W.jsxs)(l_,{onPointerDown:e=>e.stopPropagation(),ref:C,children:[(0,W.jsxs)(p_,{children:[(0,W.jsx)(`input`,{onChange:e=>d(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&f.length>0)e.preventDefault(),h(e=>(e+1)%f.length);else if(e.key===`ArrowUp`&&f.length>0)e.preventDefault(),h(e=>(e-1+f.length)%f.length);else if(e.key===`Tab`&&f.length>0){e.preventDefault();let t=f[Math.min(m,f.length-1)];d(`${t.path.replace(/\\/g,`/`)}/`)}else e.key===`Enter`?f.length>0?D(f[Math.min(m,f.length-1)],e.ctrlKey||e.metaKey):T(e):e.key===`Escape`&&(f.length>0?p([]):l(!1))},ref:S,spellCheck:!1,value:u}),(0,W.jsx)(m_,{onClick:()=>l(!1),title:o(`cancel`),type:`button`,children:(0,W.jsx)(gi,{size:12})}),(0,W.jsx)(m_,{$apply:!0,onClick:T,onPointerDown:e=>e.stopPropagation(),title:o(`open_this_path`),type:`button`,children:(0,W.jsx)(hi,{size:14})})]}),f.length>0&&g&&(0,co.createPortal)((0,W.jsx)(u_,{onPointerDown:e=>e.stopPropagation(),style:{left:g.left,top:g.top,width:g.width},children:f.map((e,t)=>(0,W.jsxs)(d_,{$active:t===m,onClick:t=>D(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>h(t),type:`button`,children:[(0,W.jsx)(Zc,{isDirectory:!0,name:e.name,path:e.path,size:14}),(0,W.jsx)(f_,{children:e.name})]},e.path))}),document.body)]});let O=t?[{label:t,path:e,icon:n}]:e_(e,b)??n_(e,s.places);return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(i_,{onClick:ee,title:o(`click_to_type_a_path`),children:O.map((t,n)=>(0,W.jsxs)(a_,{$last:n===O.length-1,children:[n>0&&(0,W.jsx)(s_,{children:(0,W.jsx)(oi,{size:9})}),(0,W.jsxs)(c_,{onClick:n=>{n.stopPropagation();let r=n.ctrlKey||n.metaKey;(r||t.path!==e)&&i(t.path,r)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),a?a(t.path,e.clientX,e.clientY):y({x:e.clientX,y:e.clientY,path:t.path})},type:`button`,children:[t.place?(0,W.jsx)(o_,{children:(0,W.jsx)(Qs,{place:t.place,size:13})}):t.icon&&(0,W.jsx)(o_,{children:t.icon}),t.label]})]},t.path))}),v&&(0,W.jsx)(uo,{items:[{label:o(`open`),icon:(0,W.jsx)(ai,{size:14}),onSelect:()=>i(v.path)},{label:o(`open_in_new_tab`),icon:(0,W.jsx)(ri,{size:14}),onSelect:()=>i(v.path,!0)},{label:o(`copy_as_path`),icon:(0,W.jsx)(ta,{size:14}),separatorBefore:!0,onSelect:()=>void navigator.clipboard.writeText(v.path)},...mp(v.path)?[{label:o(`open_with`),icon:(0,W.jsx)(Di,{size:14}),onSelect:()=>void zt(v.path)},{label:o(`properties`),icon:(0,W.jsx)(si,{size:14}),onSelect:()=>void It([v.path])}]:[]],onClose:()=>y(null),x:v.x,y:v.y})]})}function e_(e,t){let n=Ll(e);if(!n)return null;let r=Rl(n.deviceId,n.shareId),i=[{label:t?.device??n.deviceId,path:r,icon:(0,W.jsx)(Yi,{size:13})},{label:t?.share??n.shareId,path:r}],a=r;for(let e of n.path.split(`/`).filter(Boolean))a=`${a}/${encodeURIComponent(e)}`,i.push({label:e,path:a});return i}function t_(e){let t=e.includes(`\\`)?`\\`:`/`,n=e.split(/[\\/]/).filter(e=>e.length>0),r=[],i=t===`\\`?``:`/`;return n.forEach((e,n)=>{i=t===`\\`?n===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`:i===`/`?`/${e}`:`${i}/${e}`,r.push({label:e,path:i})}),r}function n_(e,t){let r=t_(e),i=-1,a=null;for(let e of Object.values(t)){if(e.name.trim().length===0)continue;let t=r.findIndex(t=>n(t.path,e.path));t>i&&(i=t,a=e)}return a&&i>=0&&r.splice(0,i+1,{label:a.name,path:r[i].path,place:a}),r}function r_(e){if(mp(e)||Il(e))return null;let t=Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var i_=A.div`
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
`,a_=A.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,o_=A.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,s_=A.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,c_=A.button`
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
`,l_=A.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,u_=A.div`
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
`,d_=A.button`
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
`,f_=A.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,p_=A.div`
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
`,m_=A.button`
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
`;function h_({places:e,drives:r,recent:i,recentLimit:a,currentPath:o,activeKind:s,homePath:c=``,version:l=0,historyVersion:d=0,hiddenViews:f=[],hiddenPanels:p=[],asideRef:m,onNavigate:g,onOpenView:_}){let[y,b]=(0,R.useState)([]),x=E(),[S,C]=(0,R.useState)(null),w=jn();(0,R.useEffect)(()=>{ve().then(e=>{C(e),b(Ys(e).filter(e=>e.pinned))},()=>{C(null),b([])})},[l]),(0,R.useEffect)(()=>{if(!D.available)return;let e=y.filter(e=>e.kind===`home`||e.kind===`folder`).map(e=>e.path||c).filter(e=>e.length>0);return D.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>D.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[y,c]);let ee=t=>t.id===`quick`?e:(t.places??[]).map(t=>{let r=e.find(e=>n(e.path,t));return{name:S?.placeNames?.[t]??r?.name??(v(t)||t),path:t,kind:`folder`,icon:r?.icon??S?.placeIcons?.[t]??null}}),T=s===`files`;return(0,W.jsxs)(C_,{ref:m,onKeyDown:e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},children:[(0,W.jsxs)(w_,{children:[!f.includes(`home`)&&(0,W.jsxs)(k_,{$active:s===`home`,"data-sidebar-active":s===`home`?`true`:void 0,onClick:e=>_(`home`,ln(e)),title:x(`overview`),type:`button`,children:[(0,W.jsx)(Pi,{}),(0,W.jsx)(j_,{children:x(`overview`)})]}),!f.includes(`recycle`)&&(0,W.jsxs)(k_,{$active:s===`recycle`,"data-sidebar-active":s===`recycle`?`true`:void 0,onClick:e=>_(`recycle`,ln(e)),title:x(`recycle_bin`),type:`button`,children:[(0,W.jsx)(mi,{}),(0,W.jsx)(j_,{children:x(`recycle_bin`)})]}),!f.includes(`gallery`)&&(0,W.jsxs)(k_,{$active:s===`gallery`,"data-sidebar-active":s===`gallery`?`true`:void 0,onClick:e=>_(`gallery`,ln(e)),title:x(`gallery`),type:`button`,children:[(0,W.jsx)(Si,{}),(0,W.jsx)(j_,{children:x(`gallery`)})]}),!f.includes(`history`)&&(0,W.jsxs)(k_,{$active:s===`history`,"data-sidebar-active":s===`history`?`true`:void 0,onClick:e=>_(`history`,ln(e)),title:x(`history`),type:`button`,children:[(0,W.jsx)(fi,{}),(0,W.jsx)(j_,{children:x(`history`)})]})]}),y.filter(e=>!p.includes(e.kind)).map(e=>(0,W.jsxs)(E_,{children:[(0,W.jsxs)(k_,{as:`div`,$active:!1,children:[(0,W.jsx)(A_,{children:(0,W.jsx)(Zs,{panel:e,size:16})}),(0,W.jsx)(j_,{children:x(e.title)})]}),(0,W.jsx)(D_,{children:(0,W.jsxs)(O_,{children:[e.kind===`quick`&&ee(e).map(e=>(0,W.jsxs)(k_,{$active:T&&n(o,e.path),"data-sidebar-active":T&&n(o,e.path)?`true`:void 0,onClick:t=>g(e.path,ln(t)),title:e.path,type:`button`,children:[(0,W.jsx)(Qs,{place:e}),(0,W.jsx)(j_,{children:e.name})]},e.path)),e.kind===`recent`&&i.slice(0,a).map(e=>{let t=Mn(w,e.path);return(0,W.jsxs)(k_,{$active:T&&n(o,e.path),onClick:t=>e.isDirectory?g(e.path,ln(t)):void Pe(e.path),title:e.path,type:`button`,children:[t&&w.useIcons?(0,W.jsx)(Qs,{place:t}):(0,W.jsx)(Zc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,W.jsx)(j_,{children:t?.name||e.name})]},e.path)}),e.kind===`frequent`&&(0,W.jsx)(v_,{historyVersion:d,onNavigate:g}),e.kind===`drives`&&r.map(e=>{let r=e.totalSize>0?1-e.freeSpace/e.totalSize:0;return(0,W.jsxs)(k_,{$active:T&&n(o,e.name),onClick:t=>g(e.name,ln(t)),title:e.name,type:`button`,children:[(0,W.jsx)($r,{}),(0,W.jsxs)(j_,{children:[u(e),(0,W.jsxs)(M_,{children:[h(e.freeSpace),` free`]}),(0,W.jsx)(N_,{children:(0,W.jsx)(P_,{$used:r,$tone:t(r)})})]})]},e.name)}),e.kind===`favorites`&&(0,W.jsx)(b_,{favorites:S?.favorites??[],onNavigate:g}),e.kind===`share`&&(0,W.jsx)(y_,{onNavigate:g}),(e.kind===`home`||e.kind===`folder`)&&(0,W.jsx)(x_,{onNavigate:g,path:e.path||c})]})})]},e.id)),!f.includes(`settings`)&&(0,W.jsx)(T_,{children:(0,W.jsxs)(k_,{$active:s===`settings`,"data-sidebar-active":s===`settings`?`true`:void 0,onClick:e=>_(`settings`,ln(e)),title:x(`settings`),type:`button`,children:[(0,W.jsx)(si,{}),(0,W.jsx)(j_,{children:x(`settings`)})]})})]})}var g_=10,__=40;function v_({historyVersion:e=0,onNavigate:t}){let n=E(),[r,i]=(0,R.useState)(null),a=jn();return(0,R.useEffect)(()=>{Ye().then(i,()=>i([]))},[e]),(r??[]).slice(0,15).map(e=>{let r=Mn(a,e.path);return(0,W.jsxs)(k_,{$active:!1,onClick:n=>t(e.path,ln(n)),title:b(n,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),type:`button`,children:[r&&a.useIcons?(0,W.jsx)(Qs,{place:r}):(0,W.jsx)(Zc,{isDirectory:!0,name:e.name,path:e.path,size:18}),(0,W.jsx)(j_,{children:r?.name||e.name})]},e.path)})}function y_({onNavigate:e}){let t=E(),[n,r]=(0,R.useState)(null);(0,R.useEffect)(()=>{Al().then(r,()=>r([]))},[]),(0,R.useEffect)(()=>D.on(e=>{e.type===`share.peers`&&Al().then(r,()=>void 0)}),[]);let i=(n??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return i.length===0?(0,W.jsx)(k_,{as:`div`,$active:!1,children:(0,W.jsx)(j_,{children:t(`nothing_is_shared_yet`)})}):(0,W.jsx)(W.Fragment,{children:i.map(({peer:t,share:n})=>(0,W.jsxs)(k_,{$active:!1,onClick:r=>e(Rl(t.id,n.id),ln(r)),title:`${t.name} · ${n.name}`,type:`button`,children:[(0,W.jsx)(Yi,{size:16}),(0,W.jsxs)(j_,{children:[n.name,(0,W.jsx)(M_,{children:t.name})]})]},`${t.id}:${n.id}`))})}function b_({favorites:e,onNavigate:t}){let n=E(),r=jn();return e.length===0?(0,W.jsx)(k_,{as:`div`,$active:!1,children:(0,W.jsx)(j_,{children:n(`no_favorites_yet`)})}):(0,W.jsx)(W.Fragment,{children:e.map(e=>{let n=Mn(r,e.path);return(0,W.jsxs)(k_,{$active:!1,onClick:n=>e.isDirectory?t(e.path,ln(n)):void Pe(e.path),title:e.path,type:`button`,children:[n&&r.useIcons?(0,W.jsx)(Qs,{place:n}):(0,W.jsx)(Zc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,W.jsx)(j_,{children:n?.name||e.name})]},e.path)})})}function x_({path:e,onNavigate:t}){let[r,i]=(0,R.useState)(null);(0,R.useEffect)(()=>{e&&(i(null),Xe(e,!1).then(i,()=>i(null)))},[e]),(0,R.useEffect)(()=>{if(e&&D.available)return D.on(t=>{let r=t;r.type===`fs.changed`&&typeof r.data?.path==`string`&&n(r.data.path,e)&&Xe(e,!1).then(i,()=>void 0)})},[e]);let a=r?.entries??[],o=a.filter(e=>e.isDirectory).slice(0,g_),s=a.filter(e=>!e.isDirectory).slice(0,__);return(0,W.jsxs)(W.Fragment,{children:[o.map(e=>(0,W.jsx)(S_,{entry:e,onNavigate:t},e.fullPath)),s.map(e=>(0,W.jsx)(S_,{entry:e,onNavigate:t},e.fullPath))]})}function S_({entry:e,onNavigate:t}){let n=jn(),r=Mn(n,e.fullPath);return(0,W.jsxs)(k_,{$active:!1,onClick:n=>e.isDirectory?t(e.fullPath,ln(n)):void Pe(e.fullPath),title:e.fullPath,type:`button`,children:[r&&n.useIcons?(0,W.jsx)(Qs,{place:r}):(0,W.jsx)(Zc,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:18}),(0,W.jsx)(j_,{children:r?.name||e.name})]})}var C_=A.aside`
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
`,w_=A.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,T_=A(w_)`
    margin-top: auto;
`,E_=A.div`
    display: flex;
    flex-direction: column;
`,D_=A.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${C_}:hover ${E_}:hover > &,
    ${C_}:focus-within ${E_}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,O_=A.div`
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
`,k_=A.button`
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
`,A_=A.span`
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
`,j_=A.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,M_=A.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,N_=A.span`
    display: block;
    width: 100%;
    height: 3px;
    margin-top: 1px;
    border-radius: 2px;
    background: rgba(148, 163, 184, 0.18);
    overflow: hidden;
`,P_=A.span`
    display: block;
    width: ${({$used:e})=>Math.min(Math.max(e,0),1)*100}%;
    height: 100%;
    border-radius: 2px;
    background: ${({$tone:e})=>e};
`;function F_({tabs:e,onRestore:t,open:n,onOpenChange:r,shortcut:i=``}){let a=E(),o=bp(),s=(0,R.useRef)(null),c=r;return(0,R.useEffect)(()=>{if(!n)return;let e=e=>{s.current?.contains(e.target)||c(!1)},t=()=>c(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[n]),(0,W.jsxs)(I_,{ref:s,children:[(0,W.jsx)(L_,{$active:n,"data-shortcut":i||void 0,onClick:()=>c(!n),title:a(`recently_closed_tabs`),type:`button`,children:(0,W.jsx)(pi,{size:15})}),n&&(0,W.jsxs)(R_,{children:[(0,W.jsxs)(z_,{children:[(0,W.jsxs)(B_,{children:[(0,W.jsx)(pi,{size:12}),a(`recently_closed_tabs`)]}),(0,W.jsx)(V_,{onClick:()=>c(!1),title:a(`close`),type:`button`,children:(0,W.jsx)(gi,{size:10})})]}),e.length===0?(0,W.jsx)(q_,{children:a(`no_recently_closed_tabs`)}):(0,W.jsx)(H_,{children:[...e].reverse().map((n,r)=>{let i=e.length-1-r,a=gp(n);return(0,W.jsxs)(U_,{onClick:()=>{c(!1),t(i)},title:n,type:`button`,children:[(0,W.jsx)(vp,{location:n}),(0,W.jsxs)(W_,{children:[(0,W.jsx)(G_,{children:o(n)}),(0,W.jsx)(K_,{children:a?o(n):n})]})]},`${i}-${n}`)})})]})]})}var I_=A.div`
    position: relative;
    display: flex;
`,L_=A.button`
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
`,R_=A.div`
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
`,z_=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,B_=A.span`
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
`,V_=A.button`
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
`,H_=A.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
`,U_=A.button`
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
`,W_=A.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,G_=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,K_=A.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,q_=A.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,J_=A.span`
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
`;function Y_({tasks:e,onClear:t,open:n,onOpenChange:r,shortcut:i=``}){let a=E(),o=(0,R.useRef)(null),s=e.filter(e=>e.state===`running`).length,c=e.length;return(0,R.useEffect)(()=>{if(!n)return;let e=e=>{o.current?.contains(e.target)||r(!1)},t=()=>r(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[n,r]),(0,W.jsxs)(Z_,{ref:o,children:[(0,W.jsxs)(Q_,{$active:n,"data-shortcut":i||void 0,onClick:()=>r(!n),title:s>0?b(a,s,`k_1_operation_running`,`count_operations_running`):a(`status_center`),type:`button`,children:[(0,W.jsx)(Q,{size:13}),c>0&&(0,W.jsx)(J_,{children:c>9?`9+`:c})]}),n&&(0,W.jsxs)($_,{children:[(0,W.jsxs)(ev,{children:[(0,W.jsxs)(tv,{children:[(0,W.jsx)(Q,{size:12}),a(`status_center`)]}),(0,W.jsxs)(nv,{children:[(0,W.jsx)(rv,{disabled:e.every(e=>e.state===`running`),onClick:t,type:`button`,children:a(`clear_finished`)}),(0,W.jsx)(iv,{onClick:()=>r(!1),title:a(`close`),type:`button`,children:(0,W.jsx)(gi,{size:10})})]})]}),e.length===0?(0,W.jsx)(ov,{children:a(`no_operations_yet`)}):(0,W.jsx)(av,{children:e.map(e=>(0,W.jsx)(X_,{task:e},e.id))})]})]})}function X_({task:e}){let t=e.bytesTotal>0?e.bytesTotal:e.total,n=e.bytesTotal>0?e.bytesDone:e.done,r=t>0?Math.min(100,n/t*100):0,i=e.state===`running`;return(0,W.jsxs)(sv,{children:[(0,W.jsxs)(cv,{children:[(0,W.jsx)(lv,{$state:e.state,children:e.state===`done`?(0,W.jsx)(hi,{size:10}):e.state===`failed`?(0,W.jsx)(gi,{size:10}):(0,W.jsx)(uv,{})}),(0,W.jsx)(dv,{title:e.label,children:e.label}),e.bytesTotal>0&&(0,W.jsxs)(fv,{children:[h(e.bytesDone),` / `,h(e.bytesTotal)]}),e.bytesTotal===0&&e.total>0&&(0,W.jsxs)(fv,{children:[e.done,` / `,e.total]})]}),i&&(0,W.jsx)(pv,{children:(0,W.jsx)(mv,{$percent:r,$indeterminate:t===0})}),e.error&&(0,W.jsx)(hv,{children:e.error})]})}var Z_=A.div`
    position: relative;
    display: flex;
`,Q_=A.button`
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
`,$_=A.div`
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
`,ev=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,tv=A.span`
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
`,nv=A.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,rv=A.button`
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
`,iv=A.button`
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
`,av=A.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
    padding: 4px;
`,ov=A.p`
    margin: 0;
    padding: 24px 12px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,sv=A.div`
    padding: 8px;
    border-radius: var(--radius-md);
    transition: background 130ms ease;

    ${Le}
    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,cv=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,lv=A.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$state:e})=>e===`failed`?`rgba(239, 68, 68, 0.18)`:e===`done`?`rgba(34, 197, 94, 0.16)`:`rgba(var(--accent-rgb), 0.18)`};
    color: ${({$state:e})=>e===`failed`?`#f87171`:e===`done`?`#4ade80`:`var(--accent-primary)`};
`,uv=A.span`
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
`,dv=A.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,fv=A.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,pv=A.div`
    height: 4px;
    margin: 7px 0 0 26px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
`,mv=A.div`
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
`,hv=A.p`
    margin: 5px 0 0 26px;
    color: #f87171;
    font-size: 10px;
    word-break: break-word;
`;async function gv(){if(!D.available)return[];try{return(await F.readBlock(`/history`)).rows.map(e=>{let t=vv(e.paths);return{id:Number(e.id),label:String(e.label),paths:t.length>0?t.split(``):[],at:Number(e.at),applied:Number(e.applied)!==0,restorable:Number(e.restorable)!==0}})}catch{return(await D.request(`fs.history.list`)).entries}}async function _v(e){return D.available?(await D.request(`fs.history.undoTo`,{id:e})).ok:!1}function vv(e){return typeof e==`string`?e:``}function yv({open:e,onOpenChange:t,shortcut:n=``}){let r=E(),[i,a]=(0,R.useState)([]),[o,s]=(0,R.useState)(!1),c=(0,R.useRef)(null),l=t,u=()=>void gv().then(a,()=>a([]));(0,R.useEffect)(()=>{if(!e)return;u();let t=window.setInterval(u,1e3),n=e=>{c.current?.contains(e.target)||l(!1)},r=()=>l(!1);return window.addEventListener(`pointerdown`,n),window.addEventListener(`blur`,r),()=>{window.clearInterval(t),window.removeEventListener(`pointerdown`,n),window.removeEventListener(`blur`,r)}},[e]);let d=async e=>{s(!0);try{await _v(e),u()}finally{s(!1)}};return(0,W.jsxs)(Sv,{ref:c,children:[(0,W.jsx)(Cv,{$active:e,"data-shortcut":n||void 0,onClick:()=>l(!e),title:r(`history`),type:`button`,children:(0,W.jsx)(fi,{size:14})}),e&&(0,W.jsxs)(wv,{children:[(0,W.jsxs)(Tv,{children:[(0,W.jsxs)(Ev,{children:[(0,W.jsx)(fi,{size:12}),r(`history`)]}),(0,W.jsx)(Dv,{onClick:()=>l(!1),title:r(`close`),type:`button`,children:(0,W.jsx)(gi,{size:10})})]}),i.length===0?(0,W.jsx)(Iv,{children:r(`no_operations_yet`)}):(0,W.jsx)(Ov,{children:i.map(e=>(0,W.jsxs)(kv,{children:[(0,W.jsxs)(Av,{children:[(0,W.jsxs)(jv,{children:[(0,W.jsx)(xv,{label:e.label}),bv(r,e.label)]}),(0,W.jsx)(Mv,{children:m(e.at)})]}),e.paths.length>0&&(0,W.jsxs)(Nv,{title:e.paths.join(`
`),children:[e.paths.slice(0,3).join(` · `),e.paths.length>3?` +${e.paths.length-3}`:``]}),(0,W.jsx)(Pv,{children:(0,W.jsx)(Fv,{disabled:!e.applied||!e.restorable||o,onClick:()=>void d(e.id),type:`button`,children:r(`undo`)})})]},e.id))})]})]})}function bv(e,t){if(t===`new_folder`)return e(`new_folder`);if(t===`new_file`)return e(`new_file`);if(t===`paste_text`)return e(`paste_text`);if(t===`paste_image`)return e(`paste_image`);let n=t.match(/^(Move|Copy|Delete) (\d+) item\(s\)$/);if(n){let t=n[1],r=Number(n[2]);return e(t===`move`?`move_count_items`:t===`copy`?`copy_count_items`:`delete_count_items`,{count:r})}let r=t.match(/^Compress (.+)$/);if(r)return`${e(`compress`)} ${r[1]}`;let i=t.match(/^Rename (.+)$/);return i?`${e(`rename`)} ${i[1]}`:t}function xv({label:e}){return e.startsWith(`delete`)?(0,W.jsx)(mi,{size:13}):e.startsWith(`move`)||e.startsWith(`copy`)?(0,W.jsx)(ta,{size:13}):e.startsWith(`rename`)?(0,W.jsx)(Fi,{size:13}):e.startsWith(`compress`)?(0,W.jsx)(Ti,{size:13}):e.startsWith(`new`)?(0,W.jsx)(ri,{size:13}):(0,W.jsx)(ai,{size:13})}var Sv=A.div`
    position: relative;
    display: flex;
`,Cv=A.button`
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
`,wv=A.div`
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
`,Tv=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,Ev=A.span`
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
`,Dv=A.button`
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
`,Ov=A.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
`,kv=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 12px;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);

    &:last-child {
        border-bottom: 0;
    }
`,Av=A.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
`,jv=A.span`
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
`,Mv=A.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,Nv=A.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Pv=A.div`
    display: flex;
    justify-content: flex-end;
`,Fv=A.button`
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
`,Iv=A.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,Lv=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(Lv||{}),Rv=[0,1],zv=[1,0],Bv=[2,3],Vv=[3,2],Hv={L:Rv,M:zv,Q:Bv,H:Vv},Uv=/^\d*$/,Wv=/^[A-Z0-9 $%*+./:-]*$/,Gv=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,Kv=1,qv=40,Jv=3,Yv=3,Xv=40,Zv=10,Qv=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],$v=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],ey=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<Kv||e>qv)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,Lv.Timing),this.setFunctionModule(e,6,e%2==0,Lv.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,ny(r,e));this.setFunctionModule(8,7,ny(r,6)),this.setFunctionModule(8,8,ny(r,7)),this.setFunctionModule(7,8,ny(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,ny(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,ny(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,ny(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=ny(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,Lv.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,Lv.Alignment)}setFunctionModule(e,t,n,r=Lv.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==_y(t,n))throw RangeError(`Invalid argument`);let r=$v[n[0]][t],i=Qv[n[0]][t],a=Math.floor(gy(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=vy(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=yy(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(gy(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=ny(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?(r++,r===5?e+=Jv:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*Xv),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*Xv}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?(r++,r===5?e+=Jv:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*Xv),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*Xv}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=Yv)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*Zv,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function ty(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function ny(e,t){return!!(e>>>t&1)}var ry=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},iy=[1,10,12,14],ay=[2,9,11,13],oy=[4,8,16,16];function sy(e,t){return e[Math.floor((t+7)/17)+1]}function cy(e){let t=[];for(let n of e)ty(n,8,t);return new ry(oy,e.length,t)}function ly(e){if(!fy(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);ty(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new ry(iy,e.length,t)}function uy(e){if(!py(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=Gv.indexOf(e.charAt(n))*45;r+=Gv.indexOf(e.charAt(n+1)),ty(r,11,t)}return n<e.length&&ty(Gv.indexOf(e.charAt(n)),6,t),new ry(ay,e.length,t)}function dy(e){return e===``?[]:fy(e)?[ly(e)]:py(e)?[uy(e)]:[cy(hy(e))]}function fy(e){return Uv.test(e)}function py(e){return Wv.test(e)}function my(e,t){let n=0;for(let r of e){let e=sy(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function hy(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function gy(e){if(e<Kv||e>qv)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function _y(e,t){return Math.floor(gy(e)/8)-Qv[t[0]][e]*$v[t[0]][e]}function vy(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=by(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=by(n,2)}return t}function yy(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=by(t,e))}return n}function by(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function xy(e,t,n=1,r=40,i=-1,a=!0){if(!(Kv<=n&&n<=r&&r<=qv)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=_y(o,t)*8,i=my(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[zv,Bv,Vv])a&&s<=_y(o,e)*8&&(t=e);let c=[];for(let t of e){ty(t.mode[0],4,c),ty(t.numChars,sy(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=_y(o,t)*8;ty(0,Math.min(4,l-c.length),c),ty(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)ty(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new ey(o,t,u,i)}function Sy(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?dy(e):Array.isArray(e)?[cy(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=xy(c,Hv[n],i,a,o,r),u=Cy({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function Cy(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=Lv.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}function wy(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function Ty(e,t={}){let n=Sy(e,t),{pixelSize:r=10,whiteColor:i=`white`,blackColor:a=`black`}=t,o=n.size*r,s=n.size*r,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`,l=[];for(let e=0;e<n.size;e++)for(let t=0;t<n.size;t++){let i=t*r,a=e*r;n.data[e][t]&&l.push(`M${i},${a}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${wy(i)}" width="${s}" height="${o}"/>`,c+=`<path fill="${wy(a)}" d="${l.join(``)}"/>`,c+=`</svg>`,c}function Ey({currentFolder:e,open:t,onOpenChange:r,shortcut:i=``}){let a=E(),[o,s]=(0,R.useState)(null),[c,l]=(0,R.useState)(!1),u=(0,R.useRef)(null),d=r;(0,R.useEffect)(()=>{if(!t)return;let e=()=>void El().then(s,()=>void 0);e();let n=window.setInterval(e,2500),r=e=>{u.current?.contains(e.target)||d(!1)},i=()=>d(!1);return window.addEventListener(`pointerdown`,r),window.addEventListener(`blur`,i),()=>{window.clearInterval(n),window.removeEventListener(`pointerdown`,r),window.removeEventListener(`blur`,i)}},[t]),(0,R.useEffect)(()=>{let e=()=>void El().then(s,()=>void 0);e();let t=window.setInterval(e,5e3);return()=>window.clearInterval(t)},[]);let f=async e=>{l(!0);try{s(await e())}finally{l(!1)}},p=o?.shares.some(t=>n(t.path,e))??!1;return(0,W.jsxs)(Dy,{ref:u,children:[(0,W.jsxs)(Oy,{$active:t,"data-shortcut":i||void 0,onClick:()=>d(!t),title:a(`share_folders`),type:`button`,children:[(0,W.jsx)(Yi,{size:15}),o&&o.shares.length>0&&(0,W.jsx)(J_,{children:o.shares.length>9?`9+`:o.shares.length})]}),t&&(0,W.jsxs)(ky,{children:[(0,W.jsxs)(Ay,{children:[(0,W.jsxs)(jy,{children:[(0,W.jsx)(ia,{size:12}),a(`share`)]}),(0,W.jsx)(My,{onClick:()=>d(!1),title:a(`close`),type:`button`,children:(0,W.jsx)(gi,{size:10})})]}),(0,W.jsxs)(Ny,{children:[(0,W.jsxs)(Py,{children:[(0,W.jsx)(yi,{size:15}),(0,W.jsxs)(`span`,{children:[(0,W.jsx)(`strong`,{children:o?.deviceName||a(`this_device`)}),(0,W.jsx)(zy,{children:o?.fingerprint??``})]})]}),o?.shares.length===0&&(0,W.jsx)(By,{children:a(`no_folders_are_shared_yet`)}),o?.shares.map(e=>(0,W.jsxs)(Vy,{children:[(0,W.jsxs)(Hy,{children:[(0,W.jsx)(Uy,{title:e.path,children:e.name}),(0,W.jsx)(Gy,{disabled:c,onClick:()=>void f(()=>Ol(e.id)),title:a(`stop_sharing`),type:`button`,children:(0,W.jsx)(gi,{size:10})})]}),(0,W.jsx)(Wy,{title:e.path,children:e.path}),(0,W.jsxs)(Ky,{children:[(0,W.jsxs)(qy,{$active:e.mode===`client`,onClick:()=>void f(()=>kl(e.id,`client`)),title:a(`only_paired_devices_can_open_this_folder_in_the_app`),type:`button`,children:[(0,W.jsx)(yi,{size:11}),a(`app`)]}),(0,W.jsxs)(qy,{$active:e.mode===`web`,onClick:()=>void f(()=>kl(e.id,`web`)),title:a(`any_device_with_a_browser_can_open_this_folder`),type:`button`,children:[(0,W.jsx)(Zi,{size:11}),a(`web`)]})]})]},e.id)),(0,W.jsxs)(Jy,{disabled:c||e.length===0||p,onClick:()=>void f(()=>Dl(e,`client`)),title:p?a(`this_folder_is_already_shared`):e,type:`button`,children:[(0,W.jsx)(ri,{size:12}),a(`share_this_folder`)]}),o?.webRunning&&(0,W.jsxs)(Yy,{children:[(0,W.jsxs)(Xy,{children:[(0,W.jsx)(Zi,{size:12}),a(`browser_access`)]}),(0,W.jsxs)(Iy,{children:[(0,W.jsx)(Ly,{children:o.urls.map(e=>(0,W.jsx)(Zy,{onClick:()=>void ae(e),type:`button`,children:e},e))}),o.preferredUrl&&(0,W.jsx)(Fy,{value:o.preferredUrl})]}),(0,W.jsx)(zy,{children:a(`open_one_of_these_addresses_on_any_device_on_the_same_network`)})]})]})]})]})}var Dy=A.div`
    position: relative;
    display: flex;
`,Oy=A.button`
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
`,ky=A.div`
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
`,Ay=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,jy=A.span`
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
`,My=A.button`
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
`,Ny=A.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-height: 0;
    overflow-y: auto;
    padding: 10px 12px 14px;
`,Py=A.div`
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
`;function Fy({value:e}){let t=E(),n=(0,R.useMemo)(()=>Ty(e,{ecc:`M`,border:2,pixelSize:4,blackColor:`#000000`,whiteColor:`#ffffff`}),[e]);return(0,W.jsx)(Ry,{dangerouslySetInnerHTML:{__html:n},role:`img`,title:t(`scan_the_code_to_open_this_share_on_a_phone`)})}var Iy=A.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,Ly=A.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,Ry=A.div`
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
`,zy=A.small`
    color: var(--text-muted);
    font-size: 10px;
    overflow-wrap: anywhere;
`,By=A.p`
    padding: 16px 8px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,Vy=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--bg-rgb), 0.34);
`,Hy=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,Uy=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Wy=A.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Gy=A.button`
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
`,Ky=A.div`
    display: flex;
    gap: 4px;
    margin-top: 3px;
`,qy=A.button`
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
`,Jy=A.button`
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
`,Yy=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-top: 4px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--accent-rgb), 0.06);
`,Xy=A.span`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,Zy=A.button`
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
`;function Qy(){let e=E();return(0,W.jsx)($y,{title:e(`always_applies_to_every_folder`),children:e(`global`)})}var $y=A.span`
    padding: 1px 6px;
    border: 1px solid rgba(148, 163, 184, 0.4);
    border-radius: 999px;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 400;
    letter-spacing: 0.04em;
    text-transform: none;
    color: var(--text-muted);
`;function eb({view:e,onChange:t,onColumns:n,showImages:r,onShowImages:i,disabled:a,open:o,onOpenChange:s,shortcut:c=``}){let l=E(),[u,d]=(0,R.useState)(!1),f=o??u,p=s??d,m=(0,R.useRef)(null);(0,R.useEffect)(()=>{if(!f)return;let e=()=>p(!1),t=e=>{m.current?.contains(e.target)||p(!1)},n=e=>{e.key===`Escape`&&p(!1)};return window.addEventListener(`pointerdown`,t),window.addEventListener(`blur`,e),window.addEventListener(`keydown`,n),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`blur`,e),window.removeEventListener(`keydown`,n)}},[f]),(0,R.useEffect)(()=>{a&&p(!1)},[a]);let h=e.columns,g=e=>{let t=new Set(h);t.has(e)?t.delete(e):t.add(e);let r=uu.map(e=>e.id).filter(e=>t.has(e));t.has(`linkTarget`)&&r.push(`linkTarget`),n(r)};return(0,W.jsxs)(tb,{ref:m,children:[(0,W.jsx)(nb,{$active:f,"data-shortcut":c||void 0,disabled:a,onClick:()=>p(!f),title:l(`view`),type:`button`,children:e.mode===`grid`?(0,W.jsx)(ui,{size:14}):(0,W.jsx)(li,{size:14})}),f&&(0,W.jsxs)(rb,{children:[(0,W.jsxs)(ib,{children:[(0,W.jsx)(sa,{size:11}),l(`view`)]}),(0,W.jsxs)(ob,{children:[(0,W.jsxs)(sb,{$on:e.mode===`list`,onClick:()=>t({mode:`list`}),type:`button`,children:[(0,W.jsx)(li,{size:12}),` `,l(`list`)]}),(0,W.jsxs)(sb,{$on:e.mode===`grid`,onClick:()=>t({mode:`grid`}),type:`button`,children:[(0,W.jsx)(ui,{size:12}),` `,l(`grid`)]})]}),(0,W.jsxs)(ib,{children:[(0,W.jsx)(li,{size:11}),l(`list_icon_size`)]}),(0,W.jsxs)(cb,{children:[(0,W.jsx)(`input`,{"aria-label":l(`list_icon_size`),max:48,min:16,onChange:e=>t({iconSize:Number(e.target.value)}),step:2,type:`range`,value:e.iconSize}),(0,W.jsxs)(lb,{children:[e.iconSize,`px`]})]}),(0,W.jsxs)(ib,{children:[(0,W.jsx)(ui,{size:11}),l(`grid_size`)]}),(0,W.jsxs)(cb,{children:[(0,W.jsx)(`input`,{"aria-label":l(`grid_size`),max:260,min:100,onChange:e=>t({gridSize:Number(e.target.value)}),step:4,type:`range`,value:e.gridSize}),(0,W.jsxs)(lb,{children:[e.gridSize,`px`]})]}),(0,W.jsxs)(ib,{children:[(0,W.jsx)(oa,{size:11}),l(`columns`),(0,W.jsx)(Qy,{}),(0,W.jsx)(ab,{onClick:()=>window.dispatchEvent(new Event(`yafm.reset-column-widths`)),title:l(`reset_column_widths`),type:`button`,children:l(`reset_widths`)})]}),uu.map(e=>(0,W.jsxs)(ub,{children:[(0,W.jsx)(`input`,{checked:h.includes(e.id),onChange:()=>g(e.id),type:`checkbox`}),(0,W.jsx)(`span`,{children:l(e.label)})]},e.id)),(0,W.jsxs)(ub,{children:[(0,W.jsx)(`input`,{checked:h.includes(`linkTarget`),onChange:()=>g(`linkTarget`),type:`checkbox`}),(0,W.jsx)(`span`,{children:l(`link_target_after_the_name`)})]}),(0,W.jsxs)(ib,{children:[(0,W.jsx)(_i,{size:11}),l(`preview_panel`),(0,W.jsx)(Qy,{})]}),(0,W.jsxs)(ub,{children:[(0,W.jsx)(`input`,{checked:r,onChange:()=>i(!r),type:`checkbox`}),(0,W.jsx)(`span`,{children:l(`preview_under_the_list`)})]})]})]})}var tb=A.div`
    position: relative;
    display: flex;
    height: 100%;
`,nb=A.button`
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
`,rb=A.div`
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
`,ib=A.div`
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
`,ab=A.button`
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
`,ob=A.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,sb=A.button`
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
`,cb=A.div`
    display: flex;
    align-items: center;
    gap: 8px;

    input {
        flex: 1;
        accent-color: var(--accent-primary);
    }
`,lb=A.span`
    min-width: 34px;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
    text-align: right;
`,ub=A.label`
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
`,db=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`M6.5 2 3.5 5l3 3`})}),fb=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`M3.5 2 6.5 5l-3 3`})}),pb=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.3,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,W.jsx)(`path`,{d:`m2 2 6 6M8 2 2 8`})}),mb=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,strokeLinecap:`round`,...e,children:(0,W.jsx)(`path`,{d:`M2 5h6`})}),hb=e=>(0,W.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:(0,W.jsx)(`rect`,{height:6,width:6,x:2,y:2})}),gb=e=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:[(0,W.jsx)(`rect`,{height:6,width:6,x:3,y:1}),(0,W.jsx)(`rect`,{height:6,width:6,x:1,y:3})]});function _b({tabs:e,activeId:t,closedTabs:n,onRestoreClosed:r,onSelect:i,onClose:a,onNewTab:o,onReorder:s,onTransferToTab:c,view:l,onViewChange:u,onColumns:d,showImages:f,onShowImages:p,tasks:m,onClearTasks:h,activityOpen:g,onActivityOpenChange:_,panel:v,onPanelChange:y,trayCount:b,trayVisible:x,onToggleTray:S,split:C,canSplit:w,onToggleSplit:ee,details:T,canDetails:D,onToggleDetails:te,shortcuts:k,currentFolder:ne,groups:A=[],selectedTabs:re,onToggleGroup:ie,onTabContextMenu:j,onGroupContextMenu:ae,onTabSelect:M,onReorderGroup:se,onReorderToEnd:ce,onReorderGroupToEnd:le}){let ue=E(),de=O(),fe=oe(),[pe,me]=(0,R.useState)({left:!1,right:!1}),[N,he]=(0,R.useState)(null),[ge,P]=(0,R.useState)(null),[F,_e]=(0,R.useState)(null),[ve,ye]=(0,R.useState)(null),be=(0,R.useRef)(null),xe=(0,R.useRef)(null),Se=(0,R.useRef)(null),Ce=(0,R.useCallback)(()=>{let e=xe.current;if(!e)return;let t=e.scrollLeft>1,n=e.scrollLeft+e.clientWidth<e.scrollWidth-1;me(e=>e.left===t&&e.right===n?e:{left:t,right:n})},[]);(0,R.useEffect)(()=>{Ce();let e=xe.current;if(!e)return;let t=new ResizeObserver(Ce);return t.observe(e),()=>t.disconnect()},[Ce,e.length]),(0,R.useEffect)(()=>()=>{be.current&&window.clearTimeout(be.current.timer)},[]),(0,R.useEffect)(()=>{Se.current?.scrollIntoView({behavior:`smooth`,block:`nearest`,inline:`nearest`})},[t]);let we=e=>xe.current?.scrollBy({left:e,behavior:`smooth`}),Te=()=>{be.current&&window.clearTimeout(be.current.timer),be.current=null,ye(null)},I=(0,R.useRef)(void 0),Ee=()=>{window.clearTimeout(I.current),I.current=void 0,_e(null)},De=()=>{window.clearTimeout(I.current),I.current=window.setTimeout(()=>_e(null),160)},Oe=()=>{window.clearTimeout(I.current),I.current=void 0},ke=(e,t)=>{if(!e.collapsed)return;let n=t.getBoundingClientRect();_e({id:e.id,left:Math.max(8,Math.min(n.left,window.innerWidth-288)),top:n.bottom+5})};(0,R.useEffect)(()=>()=>window.clearTimeout(I.current),[]),(0,R.useEffect)(()=>{F&&!A.find(e=>e.id===F.id)?.collapsed&&_e(null)},[A,F]);let Ae=[],je=new Set;for(let t of e){let e=t.groupId?A.find(e=>e.id===t.groupId):void 0;e&&(je.has(e.id)||(je.add(e.id),Ae.push({kind:`group`,group:e})),e.collapsed)||Ae.push({kind:`tab`,tab:t})}return(0,W.jsxs)(xb,{children:[(0,W.jsx)(Sb,{children:(0,W.jsx)(yi,{size:19})}),(0,W.jsxs)(Cb,{children:[pe.left&&(0,W.jsx)(Mb,{onClick:()=>we(-180),title:ue(`scroll_tabs_left`),type:`button`,children:(0,W.jsx)(db,{})}),(0,W.jsx)(wb,{onScroll:Ce,onWheel:e=>{let t=xe.current;!t||t.scrollWidth<=t.clientWidth||t.scrollBy({left:e.deltaY||e.deltaX,behavior:`smooth`})},ref:xe,children:Ae.map(n=>{if(n.kind===`group`)return(0,W.jsxs)(Tb,{$collapsed:n.group.collapsed,draggable:!0,onClick:()=>{Ee(),ie?.(n.group.id)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),Ee(),ae?.(n.group.id,e.clientX,e.clientY)},onDragEnd:()=>P(null),onDragOver:e=>{(ge&&ge!==n.group.id||N)&&e.preventDefault()},onDragStart:e=>{P(n.group.id),e.dataTransfer.effectAllowed=`move`},onDrop:t=>{if(ge){if(ge===n.group.id)return;t.preventDefault();let r=e.find(e=>e.groupId===n.group.id);r&&se?.(ge,r.id),P(null);return}if(!N)return;t.preventDefault();let r=e.find(e=>e.groupId===n.group.id&&e.id!==N);r&&s(N,r.id),he(null)},onPointerEnter:e=>ke(n.group,e.currentTarget),onPointerLeave:De,title:n.group.collapsed?ue(`expand_group`):ue(`collapse_group`),type:`button`,children:[(0,W.jsx)(Eb,{style:{background:n.group.color}}),(0,W.jsx)(Db,{children:n.group.name}),(0,W.jsx)(Ob,{children:n.group.count}),(0,W.jsx)(kb,{$collapsed:n.group.collapsed,children:(0,W.jsx)(fb,{})})]},`group-${n.group.id}`);let r=n.tab;return(0,W.jsxs)(Nb,{$active:r.id===t,$dragging:N===r.id,$dropTarget:ve===r.id,$pinned:!!r.pinned,$selected:re?.has(r.id)??!1,$split:!!r.split,draggable:!0,onDragEnter:e=>{if(!el(e.dataTransfer)||!vb(r)||(e.preventDefault(),be.current?.id===r.id))return;Te(),ye(r.id);let t=window.setTimeout(()=>{i(r.id),be.current=null},500);be.current={id:r.id,timer:t}},onDragLeave:e=>{let t=e.relatedTarget;t instanceof Node&&e.currentTarget.contains(t)||(be.current?.id===r.id||ve===r.id)&&Te()},onDragEnd:()=>{he(null),Te()},onDragOver:e=>{ge&&ge!==r.groupId?e.preventDefault():(N||el(e.dataTransfer)&&vb(r))&&(e.preventDefault(),el(e.dataTransfer)&&(e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`))},onDragStart:()=>he(r.id),onDrop:e=>{if(e.preventDefault(),ge)se?.(ge,r.id),P(null);else if(N)s(N,r.id);else if(vb(r)&&el(e.dataTransfer)){let{paths:t,move:n}=tl(e);t.length>0&&(i(r.id),c(t,r.path,!e.ctrlKey&&n))}he(null),Te()},onClick:e=>{M?M(r.id,e):i(r.id)},onContextMenu:e=>{e.preventDefault(),j?.(r.id,e.clientX,e.clientY)},ref:r.id===t?Se:void 0,title:r.path||r.title,type:`button`,children:[(0,W.jsx)(yb,{tab:r}),!r.pinned&&(0,W.jsx)(Pb,{children:r.title}),!r.pinned&&r.partner&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(Fb,{children:`|`}),(0,W.jsx)(bb,{place:r.partner.place}),(0,W.jsx)(Pb,{children:r.partner.title})]}),!r.pinned&&(0,W.jsx)(Ib,{"data-shortcut":U(k.closeTab),onClick:e=>{e.stopPropagation(),a(r.id)},title:ue(`close_tab`),children:(0,W.jsx)(pb,{})})]},r.id)})}),pe.right&&(0,W.jsx)(Mb,{onClick:()=>we(180),title:ue(`scroll_tabs_right`),type:`button`,children:(0,W.jsx)(fb,{})}),(0,W.jsx)(Rb,{"data-shortcut":U(k.newTab),onClick:o,title:ue(`new_tab`),type:`button`,children:(0,W.jsx)(ri,{size:13})}),(0,W.jsx)(Lb,{onDragOver:e=>{(N||ge)&&e.preventDefault()},onDrop:e=>{(N||ge)&&(e.preventDefault(),ge?(le?.(ge),P(null)):N&&(ce?.(N),he(null)))}})]}),F&&(()=>{let t=A.find(e=>e.id===F.id),n=t?e.filter(e=>e.groupId===t.id):[];return!t||n.length===0?null:(0,co.createPortal)((0,W.jsx)(Ab,{onPointerEnter:Oe,onPointerLeave:De,style:{left:F.left,top:F.top},children:n.map(e=>(0,W.jsxs)(jb,{onClick:()=>{Ee(),ie?.(t.id),i(e.id)},type:`button`,children:[(0,W.jsx)(yb,{tab:e}),(0,W.jsx)(`span`,{children:e.title})]},e.id))}),document.body)})(),(0,W.jsx)(zb,{...fe}),(0,W.jsxs)(Bb,{children:[(0,W.jsx)(Hb,{$active:C,"data-shortcut":U(k.splitView),disabled:!w,onClick:ee,title:ue(C?`close_split_view`:`split_view`),type:`button`,children:(0,W.jsx)(oa,{size:15})}),(0,W.jsx)(Hb,{$active:T,"data-shortcut":U(k.detailsPanel),disabled:!D,onClick:te,title:ue(T?`hide_details_panel`:`show_details_panel`),type:`button`,children:(0,W.jsx)(sa,{size:15})}),(0,W.jsxs)(Vb,{$active:x,"data-shortcut":U(k.fileTray),onClick:S,title:ue(x?`hide_file_tray`:`show_file_tray`),type:`button`,children:[(0,W.jsx)(Xi,{size:14}),b>0&&(0,W.jsx)(J_,{children:b>9?`9+`:b})]}),(0,W.jsx)(F_,{onRestore:r,tabs:n,open:v===`closedTabs`,onOpenChange:e=>y(e?`closedTabs`:null),shortcut:U(k.closedTabsPanel)}),(0,W.jsx)(yv,{open:v===`history`,onOpenChange:e=>y(e?`history`:null),shortcut:U(k.historyPanel)}),(0,W.jsx)(Ey,{currentFolder:ne,open:v===`share`,onOpenChange:e=>y(e?`share`:null),shortcut:U(k.sharePanel)}),(0,W.jsx)(Y_,{tasks:m,onClear:h,open:g,onOpenChange:_,shortcut:U(k.statusCenter)}),(0,W.jsx)(eb,{disabled:e.find(e=>e.id===t)?.kind!==`files`,onChange:u,onColumns:d,onShowImages:p,showImages:f,view:l,open:v===`view`,onOpenChange:e=>y(e?`view`:null),shortcut:U(k.viewMenu)}),(0,W.jsx)(Ub,{onClick:de.minimize,title:ue(`minimize`),type:`button`,children:(0,W.jsx)(mb,{})}),(0,W.jsx)(Ub,{onClick:de.toggleMaximize,title:de.maximized?ue(`restore`):ue(`maximize`),type:`button`,children:de.maximized?(0,W.jsx)(gb,{}):(0,W.jsx)(hb,{})}),(0,W.jsx)(Wb,{onClick:de.close,title:ue(`close`),type:`button`,children:(0,W.jsx)(pb,{})})]})]})}function vb(e){return e.kind===`files`&&(!y(e.path)||x(e.path))}function yb({tab:e}){switch(e.kind){case`home`:return(0,W.jsx)(Xr,{size:13});case`settings`:return(0,W.jsx)(si,{size:13});case`recycle`:return(0,W.jsx)(mi,{size:13});default:return e.archive?(0,W.jsx)(Ti,{size:13}):(0,W.jsx)(bb,{place:e.place})}}function bb({place:e}){return e?(0,W.jsx)(Qs,{place:e,size:13}):(0,W.jsx)(Zr,{size:13})}var xb=A.header`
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
`,Sb=A.span`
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
`,Cb=A.div`
    display: flex;
    align-items: flex-end;
    gap: 4px;
    min-width: 0;
    flex: 0 1 auto;
    margin-left: 10px;
    padding-top: 5px;
`,wb=A.div`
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
`,Tb=A.button`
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
`,Eb=A.span`
    width: 8px;
    height: 8px;
    flex-shrink: 0;
    border-radius: 50%;
`,Db=A.span`
    max-width: 92px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ob=A.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,kb=A.span`
    display: grid;
    place-items: center;
    transform: rotate(${({$collapsed:e})=>e?`0deg`:`90deg`});
    transition: transform 120ms ease;

    svg {
        width: 9px;
        height: 9px;
        stroke-width: 1.4;
    }
`,Ab=A.div`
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
`,jb=A.button`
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
`,Mb=A.button`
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
`,Nb=A.button`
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
    box-shadow: ${({$dropTarget:e,$active:t})=>e?`inset 0 -2px 0 var(--accent-primary), 0 0 12px rgba(var(--accent-rgb), 0.22)`:t?`inset 0 -2px 0 var(--accent-primary)`:`none`};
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
`,Pb=A.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Fb=A.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    opacity: 0.7;
`,Ib=A.span`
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
`,Lb=A.div`
    flex: 1;
    min-width: 12px;
    align-self: stretch;
`,Rb=A.button`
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
`,zb=A.div`
    flex: 1;
    min-width: 28px;
`,Bb=A.div`
    display: flex;
    flex-shrink: 0;
`,Vb=A.button`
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
`,Hb=A.button`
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
`,Ub=A.button`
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
`,Wb=A(Ub)`
    &:hover {
        background: #e81123;
        color: #fff;
    }
`;function Gb(){let[e,t]=(0,R.useState)(null),n=(0,R.useRef)(null),r=(0,R.useRef)(void 0);return(0,R.useEffect)(()=>{let e=()=>{window.clearTimeout(r.current),r.current=void 0},i=()=>{e(),n.current=null,t(null)},a=e=>{let t=e.getAttribute(`title`);t!==null&&(e.setAttribute(`data-tooltip`,t),e.removeAttribute(`title`))},o=e=>{a(e),e.querySelectorAll(`[title]`).forEach(a)},s=new MutationObserver(e=>{for(let t of e)t.type===`attributes`?t.target instanceof Element&&a(t.target):t.addedNodes.forEach(e=>{e instanceof Element&&o(e)})});s.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:[`title`],childList:!0}),document.querySelectorAll(`[title]`).forEach(a);let c=e=>e instanceof Element?e.closest(`[data-tooltip]`):null,l=(i,a)=>{let o=i.getAttribute(`data-tooltip`)??``;if(o.length===0)return;let s=i.dataset.shortcut??``;n.current=i;let c=()=>{if(n.current!==i)return;let e=i.getBoundingClientRect();t({text:o,shortcut:s,center:e.left+e.width/2,top:e.top,bottom:e.bottom})};e(),a?c():r.current=window.setTimeout(c,350)},u=e=>{let t=c(e.target);t!==n.current&&(i(),t&&l(t,!1))},d=e=>{let t=n.current;t&&(e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||i())},f=e=>{let t=c(e.target);t&&t!==n.current&&(i(),l(t,!0))},p=()=>i();return window.addEventListener(`pointerover`,u),window.addEventListener(`pointerout`,d),window.addEventListener(`focusin`,f),window.addEventListener(`focusout`,p),window.addEventListener(`pointerdown`,i,!0),window.addEventListener(`blur`,i),window.addEventListener(`scroll`,i,!0),window.addEventListener(`resize`,i),()=>{s.disconnect(),i(),window.removeEventListener(`pointerover`,u),window.removeEventListener(`pointerout`,d),window.removeEventListener(`focusin`,f),window.removeEventListener(`focusout`,p),window.removeEventListener(`pointerdown`,i,!0),window.removeEventListener(`blur`,i),window.removeEventListener(`scroll`,i,!0),window.removeEventListener(`resize`,i)}},[]),e?(0,co.createPortal)((0,W.jsx)(Kb,{tooltip:e}),document.body):null}function Kb({tooltip:e}){let t=(0,R.useRef)(null),[n,r]=(0,R.useState)(()=>Math.max(8,e.center-120)),[i,a]=(0,R.useState)(()=>e.bottom+6);return(0,R.useLayoutEffect)(()=>{let n=t.current;if(!n)return;let i=n.getBoundingClientRect(),o=Math.max(8,window.innerWidth-i.width-8),s=e.bottom+6;r(Math.max(8,Math.min(e.center-i.width/2,o))),a(s+i.height<=window.innerHeight-8?s:Math.max(8,e.top-i.height-6))},[e]),(0,W.jsxs)(qb,{ref:t,role:`tooltip`,style:{left:n,top:i},children:[(0,W.jsx)(Jb,{children:e.text}),e.shortcut&&(0,W.jsx)(Yb,{children:e.shortcut})]})}var qb=A.div`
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
    ${Le}
`,Jb=A.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 11px;
    line-height: 1.45;
`,Yb=A.kbd`
    flex-shrink: 0;
    padding: 2px 6px;
    border: 1px solid var(--border-color-hover);
    border-radius: 4px;
    background: var(--bg-input);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    white-space: nowrap;
`,Xb=[{id:`ui`,label:`interface`,sample:`Yet Another File Manager`,variable:`--font-sans`,fallback:`Inter`},{id:`title`,label:`titles`,sample:`Overview · Settings`,variable:`--font-title`,fallback:`interface`},{id:`names`,label:`file_names`,sample:`holiday-photo.jpg`,variable:`--font-names`,fallback:`interface`},{id:`details`,label:`details_panel`,sample:`Size · Modified · Attributes`,variable:`--font-details`,fallback:`interface`},{id:`path`,label:`address_bar`,sample:`C:\\Users\\me\\Documents`,variable:`--font-path`,fallback:`monospace`},{id:`mono`,label:`monospace`,sample:`const answer = 42;`,variable:`--font-mono`,fallback:`JetBrains Mono`},{id:`preview`,label:`text_preview`,sample:`The quick brown fox jumps over the lazy dog.`,variable:`--font-preview`,fallback:`monospace`}];function Zb(e){return`"${e.replaceAll(`"`,``)}"`}function Qb(e){let t=document.documentElement.style;for(let n of Xb){let r=e?.[n.id]?.trim();r?t.setProperty(n.variable,`${Zb(r)}, var(--font-cjk)`):t.removeProperty(n.variable)}}async function $b(){return D.available?(await D.request(`app.fonts`)).fonts??[]:[]}function ex({deviceName:e,code:t,onAccept:n,onReject:r}){let i=E(),a=(0,R.useRef)(null);return(0,R.useEffect)(()=>{a.current?.focus();let e=e=>{e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[n,r]),(0,co.createPortal)((0,W.jsx)(tx,{children:(0,W.jsxs)(nx,{role:`alertdialog`,"aria-modal":`true`,children:[(0,W.jsxs)(rx,{children:[(0,W.jsx)(Yi,{size:15}),i(`pair_for_sharing`)]}),(0,W.jsx)(ix,{children:i(`device_wants_to_pair_with_this_device_for_sharing_folders`,{device:e})}),(0,W.jsx)(ax,{children:t}),(0,W.jsx)(ox,{children:i(`check_that_the_other_device_shows_the_same_code_before_accepting`)}),(0,W.jsxs)(sx,{children:[(0,W.jsx)(cx,{onClick:r,type:`button`,children:i(`reject`)}),(0,W.jsx)(lx,{onClick:n,ref:a,type:`button`,children:i(`accept`)})]})]})}),document.body)}var tx=A.div`
    position: fixed;
    inset: 0;
    z-index: 4500;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.68);
    backdrop-filter: blur(6px);
    ${Le}
`,nx=A.div`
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
`,rx=A.h2`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;

    svg {
        color: var(--accent-primary);
    }
`,ix=A.p`
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.6;
`,ax=A.div`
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
`,ox=A.p`
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,sx=A.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 4px;
`,cx=A.button`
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
`,lx=A(cx)`
    border-color: transparent;
    background: var(--accent-primary);
    color: #fff;

    &:hover {
        background: var(--accent-primary);
        color: #fff;
        filter: brightness(1.08);
    }
`,ux=new Map;function dx(e,t){let n=[],r=t;for(;r&&r!==e;){let e=r.parentElement;if(!e)return``;n.push(`${r.tagName}:${Array.prototype.indexOf.call(e.children,r)}`),r=e}return n.reverse().join(`/`)}function fx(e,t){if(t.length===0)return null;let n=e;for(let e of t.split(`/`)){let[t,r]=e.split(`:`),i=n?.children[Number(r)];if(!i||i.tagName!==t)return null;n=i}return n instanceof HTMLElement?n:null}function px(e,t,n){if(!(t instanceof HTMLElement)||!e.contains(t))return;let r=dx(e,t);if(r.length===0)return;let i=ux.get(n);i||(i=new Map,ux.set(n,i)),t.scrollTop===0&&t.scrollLeft===0?i.delete(r):i.set(r,{top:t.scrollTop,left:t.scrollLeft})}function mx(e){ux.delete(e)}function hx(e,t){let n=ux.get(t);if(!n||n.size===0)return()=>void 0;let r=new Map(n),i=new Set,a=Date.now()+15e3,o=!1,s=()=>{o=!0;for(let e of i)window.clearTimeout(e);i.clear(),e.removeEventListener(`wheel`,s,!0),e.removeEventListener(`pointerdown`,s,!0),e.removeEventListener(`touchstart`,s,!0),e.removeEventListener(`keydown`,s,!0)},c=()=>{if(o)return;let t=!1;for(let[n,i]of r){let r=fx(e,n);if(!r){t=!0;continue}let a=Math.max(0,r.scrollHeight-r.clientHeight),o=Math.min(i.top,a);Math.abs(r.scrollTop-o)>1&&(r.scrollTop=o),i.left>0&&(r.scrollLeft=i.left),a<i.top&&(t=!0)}if(t&&Date.now()<a){let e=window.setTimeout(()=>{i.delete(e),c()},250);i.add(e)}};return e.addEventListener(`wheel`,s,{capture:!0,passive:!0}),e.addEventListener(`pointerdown`,s,{capture:!0,passive:!0}),e.addEventListener(`touchstart`,s,{capture:!0,passive:!0}),e.addEventListener(`keydown`,s,!0),c(),s}var gx=A.button`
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
`,_x=A.span`
    width: 1px;
    height: 20px;
    margin: 0 3px;
    background: var(--border-color);
`,vx=`modulepreload`,yx=function(e){return`/`+e},bx={},xx=function(e){return e.pathname.endsWith(`.css`)},Sx=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},Cx=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=yx(t,n);let r=s(t),i=xx(r);return Sx(bx,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:vx,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},wx=(0,R.lazy)(()=>Cx(()=>import(`./OverviewView-DS_iBSus.js`).then(e=>e.n).then(e=>({default:e.OverviewView})),__vite__mapDeps([0,1,2,3,4,5]))),Tx=(0,R.lazy)(()=>Cx(()=>import(`./SettingsView-C8oRPCj7.js`).then(e=>({default:e.SettingsView})),__vite__mapDeps([6,1,3,4,2,5]))),Ex=(0,R.lazy)(()=>Cx(()=>import(`./GalleryView-BR8Bvrkc.js`).then(e=>e.n).then(e=>({default:e.GalleryView})),__vite__mapDeps([7,1,3,4,2]))),Dx=(0,R.lazy)(()=>Cx(()=>import(`./RecycleView-C0ZU_Nev.js`).then(e=>({default:e.RecycleView})),__vite__mapDeps([8,1,3,4,2,5]))),Ox=(0,R.lazy)(()=>Cx(()=>import(`./HistoryView-DlROze6B.js`).then(e=>({default:e.HistoryView})),__vite__mapDeps([9,1,3,4,2]))),kx=0,Ax=new Set;function jx(e){Ax.add(e),D.send({type:`app.navigate.done`,payload:{path:e}})}var Mx=20,Nx=[`#4f8cff`,`#a855f7`,`#ec4899`,`#ef4444`,`#f59e0b`,`#22c55e`,`#14b8a6`,`#94a3b8`],Px=[`blue`,`purple`,`pink`,`red`,`orange`,`yellow`,`green`,`teal`],Fx=4e3,Ix=2e4,Lx=[{value:`0`,label:`auto`},{value:`932`,label:`japanese_cp932`},{value:`936`,label:`simplified_chinese_cp936`},{value:`950`,label:`traditional_chinese_cp950`},{value:`949`,label:`korean_cp949`},{value:`1252`,label:`western_cp1252`},{value:`1250`,label:`central_european_cp1250`},{value:`1251`,label:`cyrillic_cp1251`},{value:`1254`,label:`turkish_cp1254`},{value:`1253`,label:`greek_cp1253`},{value:`1256`,label:`arabic_cp1256`},{value:`1255`,label:`hebrew_cp1255`},{value:`1257`,label:`baltic_cp1257`},{value:`874`,label:`thai_cp874`},{value:`65001`,label:`utf_8`}];function Rx(e){return e.history[e.index]??hp(`home`)}function zx(e){return gp(Rx(e))??`files`}function Bx(e){let t=Rx(e);return gp(t)?``:e.listing?.path||t}function Vx(e){let t=e.tabs.find(t=>t.id===e.activeId);return e.activePane!==`secondary`||!t?.splitWith||zx(t)!==`files`?e.activeId:e.tabs.find(e=>e.id===t.splitWith)?.id??e.activeId}function Hx(e){return{x:Math.max(0,Math.min(e.x,window.innerWidth-320)),y:Math.max(38,Math.min(e.y,window.innerHeight-100))}}function Ux(e,t){return{mode:e.view?.mode??t.mode,iconSize:e.view?.iconSize||t.iconSize||Ve().iconSize,gridSize:e.view?.gridSize||t.gridSize||Ve().gridSize,sort:e.view?.sort??Ve().sort,sortDescending:e.view?.sortDescending??Ve().sortDescending,columns:t.columns??Ve().columns??[]}}function Wx(e=hp(`home`)){return kx+=1,{id:`tab-${kx}`,listing:null,loading:!gp(e),error:null,history:[e],index:0,fresh:!0,view:null}}function Gx(e){return e instanceof Error?e.message:String(e)}function Kx(e){let t=Ll(e);if(t){if(t.path.length===0)return null;let e=t.path.split(`/`).slice(0,-1).join(`/`);return Rl(t.deviceId,t.shareId,e)}let n=e.replace(/[\\/]+$/,``);if(n.length===0)return null;let r=Math.max(n.lastIndexOf(`\\`),n.lastIndexOf(`/`));return r<0?null:r===2&&n[1]===`:`?`${n.slice(0,2)}\\`:n.slice(0,r)}function qx(e){let t=v(e),n=t.toLowerCase(),r=[`.tar.gz`,`.tar.bz2`,`.tar.xz`].find(e=>n.endsWith(e));if(r)return t.slice(0,-r.length);let i=t.lastIndexOf(`.`);return i>0?t.slice(0,i):t}function Jx(e){return y(e)?Ie(e):void 0}function Yx(e,t){let n=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0);return b(e,t.entries.length,`k_1_item_size`,`count_items_size`,{size:h(n)})}function Xx(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function Zx(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function Qx(){let e=E(),[t,r]=(0,R.useState)(()=>[Wx()]),[o,c]=(0,R.useState)(()=>t[0].id),[u,d]=(0,R.useState)(()=>new Set([t[0].id])),f=(0,R.useRef)(t[0].id),[m,h]=(0,R.useState)([]),[C,w]=(0,R.useState)(null),[ee,T]=(0,R.useState)(null),[O,te]=(0,R.useState)(null),[A,ie]=(0,R.useState)(()=>{let e=Ra(`yafm.split.ratio`,.5);return e>=.2&&e<=.8?e:.5}),[ae,oe]=(0,R.useState)([]),[fe,pe]=(0,R.useState)([]),[F,xe]=(0,R.useState)(null),[Se,we]=(0,R.useState)(null),[Te,I]=(0,R.useState)(null),Ee=M(),De=ft(),[Oe,Me]=(0,R.useState)(null);(0,R.useEffect)(()=>(vt(e=>Me(e)),()=>vt(null)),[]),(0,R.useEffect)(()=>{if(!Oe)return;let t=null,n=!0;return Xt(Oe.move?`move`:`copy`,e(`copy_conflicts`)).then(e=>{n?t=e:Zt(e)},()=>void 0),()=>{n=!1,Zt(t)}},[Oe]);let[Fe,Le]=(0,R.useState)(mn),[ze,Ue]=(0,R.useState)(0),[We,L]=(0,R.useState)(0),[Ge,Ke]=(0,R.useState)(0),[Ye,Qe]=(0,R.useState)(mn),[$e,et]=(0,R.useState)(0),[tt,nt]=(0,R.useState)(0),[rt,it]=(0,R.useState)(0),[at,ot]=(0,R.useState)(0),st=(0,R.useRef)(at);st.current=at;let[ct,lt]=(0,R.useState)([]),[ut,dt]=(0,R.useState)(10),[z,pt]=(0,R.useState)(null),mt=re(s(z?.themeMode)),ht=(0,R.useMemo)(()=>(z?.favorites??[]).map(e=>i(e.path)),[z?.favorites]),[gt,_t]=(0,R.useState)(0),[B,yt]=(0,R.useState)(()=>en()),[xt,Tt]=(0,R.useState)(0),[Et,At]=(0,R.useState)(0),[Mt,Nt]=(0,R.useState)(0),[Pt,It]=(0,R.useState)(!0),[Lt,Rt]=(0,R.useState)(()=>{let e=Ra(`yafm.preview.width`,320);return e>=220?e:320}),[zt,Bt]=(0,R.useState)(null),[Vt,V]=(0,R.useState)(null),[Wt,Gt]=(0,R.useState)({kind:null,info:null}),[Kt,Qt]=(0,R.useState)(`primary`),[$t,tn]=(0,R.useState)(null),[nn,rn]=(0,R.useState)(null),[sn,dn]=(0,R.useState)(null),[fn,hn]=(0,R.useState)(null),[gn,_n]=(0,R.useState)(null),[vn,yn]=(0,R.useState)({primary:0,secondary:0}),[bn,xn]=(0,R.useState)({primary:null,secondary:null}),[Sn,wn]=(0,R.useState)(null),[Tn,En]=(0,R.useState)([]),[Dn,On]=(0,R.useState)(!1),[kn,jn]=(0,R.useState)(null),Pn=(0,R.useRef)(null),[Fn,In]=(0,R.useState)(null),[Ln,Rn]=(0,R.useState)(``),zn=(0,R.useRef)([]),Bn=(0,R.useRef)([]),[Vn,Hn]=(0,R.useState)([]),[Un,Wn]=(0,R.useState)([]),[Gn,Kn]=(0,R.useState)(!1),qn=(0,R.useMemo)(()=>Gn?new Set(Un.map(e=>e.path)):new Set,[Un,Gn]),[Jn,Yn]=(0,R.useState)(!1),[Xn,Zn]=(0,R.useState)([]),[Qn,$n]=(0,R.useState)(null),er=(0,R.useRef)(0),[tr,nr]=(0,R.useState)(()=>{let e=Ba(`yafm.tray.position`);return typeof e?.x==`number`&&typeof e?.y==`number`?Hx({x:e.x,y:e.y}):Hx({x:Math.max(20,window.innerWidth-340),y:110})}),rr=(0,R.useCallback)(()=>{nr(e=>Hx(e)),Yn(!0)},[]),G=t.find(e=>e.id===o)??t[0],K=zx(G),ir=Rx(G),ar=Bx(G),or=K===`files`?G.listing?.parent??Kx(ar):null,q=G.splitWith?t.find(e=>e.id===G.splitWith):void 0,sr=K===`files`&&q!==void 0,J=q?Bx(q):``,cr=q?q.listing?.parent??Kx(J):null,lr=sr&&q&&Kt===`secondary`?q:G,ur=z?.defaultView??Ve(),dr=Ux(lr,ur);(0,R.useEffect)(()=>{g(z?.accentColor,z?.secondaryColor,mt)},[z?.accentColor,z?.secondaryColor,mt]),(0,R.useEffect)(()=>{Qb(z?.fonts)},[z?.fonts]),(0,R.useEffect)(()=>{l(z?.timeFormat,z?.timeFormatPattern),_(z?.relativeTime,z?.relativeTimeWindowMinutes)},[z?.timeFormat,z?.timeFormatPattern,z?.relativeTime,z?.relativeTimeWindowMinutes]),(0,R.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!z?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[z?.backgroundSource]),(0,R.useEffect)(()=>(Je(e=>new Promise(t=>{$n({id:++er.current,prompt:e,resolve:t})})),()=>Je(null)),[]),(0,R.useEffect)(()=>{Qt(`primary`)},[o]),(0,R.useEffect)(()=>{Qe(mn),nt(0),it(0)},[K]),(0,R.useEffect)(()=>{nt(0)},[Ye.query,Ye.matchCase,Ye.regex]),(0,R.useEffect)(()=>{nt(e=>rt===0?0:Math.min(e,rt-1))},[rt]);let fr=dr.columns.includes(`linkCount`),pr=(0,R.useMemo)(()=>{let e={},t=Ys(z),n={};for(let[e,t]of Object.entries(z?.placeNames??{}))n[i(e)]=t;for(let t of ae)e[i(t.path)]=t;for(let r of t)if(r.kind===`quick`&&r.id!==`quick`)for(let t of r.places??[]){let r=i(t),a=ae.find(e=>i(e.path)===r);e[r]={name:n[r]??a?.name??(v(t)||t),path:t,kind:`folder`,icon:a?.icon??z?.placeIcons?.[t]??null}}return e},[ae,z]),mr=(0,R.useMemo)(()=>({places:pr,useIcons:z?.systemIcons===!1}),[pr,z?.systemIcons]),hr=z?.defaultView?.showImages??Ve().showImages,gr=z?.defaultView?.imageStripHeight??Ve().imageStripHeight,_r=K===`home`?(0,W.jsx)(Pi,{size:13}):K===`settings`?(0,W.jsx)(si,{size:13}):K===`recycle`?(0,W.jsx)(mi,{size:13}):K===`gallery`?(0,W.jsx)(Si,{size:13}):K===`history`?(0,W.jsx)(fi,{size:13}):void 0,vr=Fe.open&&Fe.query.length>0,yr=(0,R.useDeferredValue)(Fe),br=(0,R.useMemo)(()=>vr&&lr.listing?lr.listing.entries.filter(e=>Cn(e.isDirectory?Nn(mr,e.fullPath,e.name):e.name,yr)).map(e=>e.fullPath):[],[vr,yr,lr.listing,mr]);(0,R.useEffect)(()=>{Ue(0)},[Fe.query,Fe.matchCase,Fe.regex,lr.listing?.path]);let xr=br.length===0?-1:Math.min(ze,br.length-1);(0,R.useEffect)(()=>{d(e=>e.has(o)?e:new Set([o]))},[o]);let Sr=(0,R.useRef)(null),Cr=(0,R.useRef)(lr.id);Cr.current=lr.id;let wr=lr.id,Tr=Rx(lr);(0,R.useEffect)(()=>{let e=Sr.current;if(!e)return;let t=t=>px(e,t.target,Cr.current);return e.addEventListener(`scroll`,t,!0),()=>e.removeEventListener(`scroll`,t,!0)},[]);let Er=(0,R.useRef)(null);(0,R.useEffect)(()=>{let e=Er.current;Er.current={id:wr,location:Tr},e&&e.id===wr&&e.location!==Tr&&mx(wr)},[wr,Tr]),(0,R.useEffect)(()=>{let e=Sr.current;if(e)return hx(e,wr)},[wr,Tr]);let Dr=(0,R.useCallback)(()=>{Le(e=>({...e,open:!1,query:``})),Ue(0)},[]),Or=(0,R.useCallback)(()=>{Le(e=>({...e,open:!0})),L(e=>e+1)},[]),kr=(0,R.useCallback)(()=>{Qe(e=>({...e,open:!0})),et(e=>e+1)},[]),Ar=(0,R.useCallback)(()=>{Qe(mn),nt(0),it(0)},[]),jr=(0,R.useCallback)(e=>{nt(t=>rt===0?0:(Math.min(t,rt-1)+e+rt)%rt)},[rt]),Mr=(0,R.useCallback)(e=>{Le(t=>({...t,open:!0,query:t.open?t.query+e:e})),L(e=>e+1)},[]),Nr=(0,R.useCallback)(e=>{Ue(t=>br.length===0?0:(Math.min(t,br.length-1)+e+br.length)%br.length)},[br.length]),Y=(0,R.useRef)({tabs:t,activeId:o,activePane:Kt});Y.current={tabs:t,activeId:o,activePane:Kt};let Pr=(0,R.useRef)(z);Pr.current=z;let Fr=(0,R.useRef)(!1),Ir=(0,R.useRef)([]),Lr=(0,R.useCallback)((e,t)=>{r(n=>n.map(n=>n.id===e?{...n,...t(n)}:n))},[]),Rr=(0,R.useRef)(new Map),zr=(0,R.useCallback)(e=>{let t=(Rr.current.get(e)??0)+1;return Rr.current.set(e,t),()=>Rr.current.get(e)===t},[]),Br=(0,R.useRef)(new Map),Vr=(0,R.useRef)(new Map),Hr=(0,R.useRef)(new Map),Ur=(0,R.useCallback)((e,t)=>{let n=Hr.current.get(e);if(!n)return t;let r=!1,i=t.map(e=>e.isEncrypted==null&&n[e.name]===!0?(r=!0,{...e,isEncrypted:!0}):e);return r?i:t},[]),Wr=(0,R.useCallback)(e=>{let t=Br.current.get(e.path),n=Vr.current.get(e.path),r=Ur(e.path,e.entries);return!t&&!n?r===e.entries?e:{...e,entries:r}:{...e,entries:r,folderSizes:{...e.folderSizes,...t},counts:{...e.counts,...n}}},[Ur]),Gr=(0,R.useCallback)((e,t)=>{D.available&&t&&e===Vx(Y.current)&&D.send({type:`fs.focus`,payload:{path:t}})},[]),Kr=(0,R.useCallback)(async(e,t,n)=>{if(!(t&&Il(t)))try{let r=(await P(t,fr)).listing;if(!n()||!r)return;Lr(e,e=>e.loading?{listing:Wr({...r,total:r.entries.length,signature:0}),view:r.view??null}:{})}catch{}},[fr,Lr,Wr]),X=(0,R.useCallback)(async(e,t,r=!1)=>{let i=zr(e);Dr(),Gr(e,t);let a=!r||!Y.current.tabs.find(t=>t.id===e)?.listing,o=!r&&t!==void 0;Lr(e,e=>{if(!o)return{listing:r?e.listing:null,loading:!0,error:null,fresh:r&&e.fresh};let i=e.history[e.index],a=i!==void 0&&n(i,t);return{listing:null,loading:!0,error:null,fresh:!1,history:a?e.history:[...e.history.slice(0,e.index+1),t],index:a?e.index:e.index+1}});try{a&&Kr(e,t,i);let n=t&&Il(t)?await zl(t):await Xe(t,!0,fr,st.current,t?Jx(t):void 0,e);if(!i())return;Lr(e,e=>({listing:Wr(n),view:n.view??null,loading:!1,fresh:!1,history:o?e.history.map((t,r)=>r===e.index?n.path:t):e.history,index:e.index})),!r&&!Il(n.path)&&N(n.path).then(()=>_t(e=>e+1))}catch(n){if(!i())return;let a=Y.current.tabs.find(t=>t.id===e),o=t&&t.length>0?t:a?Bx(a):``,s=Kx(o),c=Gx(n);if(o&&je(c)){let n=p(o),a=await Xa(n,!!Ie(n));if(a){Ae(n,a),i()&&X(e,t,r);return}}Lr(e,e=>({listing:{path:o,parent:s,total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:c,...r?{}:{history:[...e.history.slice(0,e.index+1),o],index:e.index+1}}))}},[zr,fr,Lr,Gr,Dr,Kr,Wr]),qr=(0,R.useRef)(new Set),Jr=(0,R.useCallback)(async e=>{let t=Y.current.tabs.find(t=>t.id===e),r=t?.listing;if(!t||zx(t)!==`files`||!r)return;let i=r.entries.length;if(i<=0||i>=(r.total??0)||Yr.current.has(e))return;let a=`${e}|${r.path}|${i}`;if(qr.current.add(a))try{let t=await le(r.path,i,r.view?.sort??`name`,r.view?.sortDescending??!1);Lr(e,e=>{let a=e.listing;return!a||!n(a.path,r.path)||a.entries.length!==i||a.view?.sort!==r.view?.sort?{}:{listing:{...a,entries:[...a.entries,...Ur(a.path,t.entries)],total:t.total}}})}catch{}finally{qr.current.delete(a)}},[Ur,Lr]),Yr=(0,R.useRef)(new Set),Z=(0,R.useCallback)(async e=>{let t=Y.current.tabs.find(t=>t.id===e),r=t?.listing;if(t&&zx(t)===`files`&&r&&!(r.entries.length>=(r.total??0))&&Yr.current.add(e))try{let t=[],i=r.entries.length,a=r.total??0;for(;i<a;){let e=await le(r.path,i,r.view?.sort??`name`,r.view?.sortDescending??!1,void 0,Math.min(Fx,Math.max(a-i,1)));if(e.entries.length===0)break;t.push(Ur(r.path,e.entries)),i+=e.entries.length,a=e.total}if(t.length===0)return;Lr(e,e=>{let i=e.listing;return!i||!n(i.path,r.path)||i.entries.length!==r.entries.length?{}:{listing:{...i,entries:[...i.entries,...t.flat()],total:a}}})}catch{}finally{Yr.current.delete(e)}},[Ur,Lr]),[Xr,Zr]=(0,R.useState)(0),Qr=(0,R.useCallback)(async e=>{let t=Y.current.tabs.find(t=>t.id===e)?.listing?.entries.length??0;await Z(e),(Y.current.tabs.find(t=>t.id===e)?.listing?.entries.length??0)>t&&Zr(e=>e+1)},[Z]),$r=lr.id,ni=zx(lr),li=lr.listing?.entries.length??0,ui=lr.listing?.total??0;(0,R.useEffect)(()=>{Fe.open&&Fe.query.length!==0&&(ni!==`files`||li>=ui||Z($r))},[Fe.open,Fe.query,$r,ni,li,ui,Z]),(0,R.useEffect)(()=>{if(dr.mode!==`grid`||ni!==`files`||li>=ui||ui>Ix||Il(lr.listing?.path??``))return;let e=window.setTimeout(()=>void Z($r),300);return()=>window.clearTimeout(e)},[dr.mode,$r,ni,li,ui,Z,lr.listing?.path]);let di=(0,R.useCallback)((e,t)=>{let n=_p(t);n&&(gp(n)?(Dr(),zr(e),Lr(e,e=>({listing:null,loading:!1,error:null,fresh:!1,history:[...e.history.slice(0,e.index+1),n],index:e.index+1}))):X(e,n))},[zr,X,Lr,Dr]),pi=(0,R.useCallback)(async(e,t,n)=>{if(Dr(),gp(t)){zr(e),Lr(e,()=>({index:n,listing:null,loading:!1,error:null}));return}let r=zr(e);Gr(e,t),Lr(e,()=>({index:n,listing:null,loading:!0,error:null}));try{Il(t)||Kr(e,t,r);let n=Il(t)?await zl(t):await Xe(t,!0,fr,st.current,Jx(t),e);if(!r())return;Lr(e,()=>({listing:Wr(n),view:n.view??null,loading:!1}))}catch(i){if(!r())return;let a=Gx(i);if(je(a)){let i=p(t),a=await Xa(i,!!Ie(i));if(a){Ae(i,a),r()&&pi(e,t,n);return}}Lr(e,()=>({listing:{path:t,parent:Kx(t),total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:Gx(i)}))}},[zr,fr,Lr,Gr,Dr,Kr,Wr]),Q=(0,R.useCallback)((e,t=!0)=>{let n=Wx(e??hp(`home`));return r(e=>[...e,n]),t&&c(n.id),e&&!gp(e)&&X(n.id,e),n.id},[X]),hi=(0,R.useCallback)(e=>{for(let t of Y.current.tabs)zx(t)===`files`&&n(Bx(t),e)&&X(t.id,e,!0)},[X]),_i=(0,R.useCallback)((e,t)=>{let r=v(t);for(let i of Y.current.tabs)i.listing?.entries.some(t=>n(t.fullPath,e))&&Lr(i.id,i=>{let a=i.listing;if(!a)return{};let o=a.entries.map(i=>n(i.fullPath,e)?{...i,name:r,fullPath:t}:i);return{listing:{...a,entries:o,signature:a.signature+1}}})},[Lr]),vi=(0,R.useRef)([]);(0,R.useEffect)(()=>{let e=new Set;for(let n of t){let t=n.listing?.path??n.history[n.index]??``;t&&y(t)&&e.add(i(p(t)))}let n=vi.current.filter(t=>!e.has(t));vi.current=[...e],n.length>0&&ue(n)},[t]);let yi=(0,R.useCallback)((e,t=!1)=>{t?Q(hp(e)):di(Y.current.activeId,hp(e))},[Q,di]),bi=(0,R.useCallback)(()=>{let e=Pn.current;if(!e)return;let t=e.querySelector(`[data-sidebar-active="true"]`),n=e.querySelector(`button:not([disabled])`);(t??n)?.focus()},[]),xi=(0,R.useCallback)(e=>{let{tabs:t,activeId:n}=Y.current,i=t.find(t=>t.id===e),a=t.filter(t=>t.id!==e&&t.id!==i?.splitWith);if(i&&!i.hidden&&(Bn.current.push(Rx(i)),Bn.current.length>Mx&&Bn.current.shift(),Hn([...Bn.current])),a.length===0){let e=Wx();r([e]),c(e.id);return}let o=t.findIndex(t=>t.id===e);r(a),n===e&&c(a[Math.min(o,a.length-1)].id)},[]),Ci=(0,R.useCallback)(()=>{let e=Bn.current.pop();if(!e)return;Hn([...Bn.current]);let t={...Wx(e),fresh:!1};r(e=>[...e,t]),c(t.id),zx(t)===`files`&&X(t.id,Bx(t))},[X]),wi=(0,R.useCallback)(e=>{let t=Bn.current,n=t[e];if(!n)return;t.splice(e,1),Hn([...t]);let i={...Wx(n),fresh:!1};r(e=>[...e,i]),c(i.id),zx(i)===`files`&&X(i.id,Bx(i))},[X]),Ei=(0,R.useCallback)(e=>{let t=Y.current.tabs.find(t=>t.id===e);if(!t)return;let n={...Wx(Rx(t)),history:[...t.history],index:t.index,fresh:!1,view:t.view,pinned:t.pinned,group:t.group};r(t=>{let r=t.findIndex(t=>t.id===e);return r<0?[...t,n]:[...t.slice(0,r+1),n,...t.slice(r+1)]}),c(n.id),zx(n)===`files`&&X(n.id,Bx(n),!0)},[X]),Di=(e,t)=>{if(t.ctrlKey||t.metaKey)d(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n.size===0&&n.add(e),n}),f.current=e;else{if(t.shiftKey&&f.current){let t=Y.current.tabs.filter(e=>!e.hidden).map(e=>e.id),n=t.indexOf(f.current),r=t.indexOf(e);if(n>=0&&r>=0){d(new Set(t.slice(Math.min(n,r),Math.max(n,r)+1))),c(e);return}}d(new Set([e])),f.current=e,c(e)}},Oi=(0,R.useCallback)((e,t)=>{r(n=>{let r=new Set(e),i=n.map(e=>r.has(e.id)?{...e,pinned:t,group:t?void 0:e.group}:e);if(!t)return i;let a=i.filter(e=>r.has(e.id));if(a.length===0)return n;let o=i.filter(e=>!r.has(e.id)),s=o.reduce((e,t,n)=>t.pinned?n:e,-1);return[...o.slice(0,s+1),...a,...o.slice(s+1)]})},[]),ki=t=>{let n={id:`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`,name:t.trim()||e(`group`),color:Nx[m.length%Nx.length],collapsed:!1};return h(e=>[...e,n]),n},Ai=(e,t)=>{r(n=>{let r=new Set(e),i=n.filter(e=>r.has(e.id));if(i.length===0)return n;let a=n.filter(e=>!r.has(e.id)),o=i.map(e=>({...e,group:t??void 0,pinned:!t&&e.pinned})),s=n.findIndex(e=>r.has(e.id)),c=n.slice(0,s).filter(e=>!r.has(e.id)).length,l=t?a.reduce((e,n,r)=>n.group===t?r:e,-1):-1,u=l>=0?l+1:c;return[...a.slice(0,u),...o,...a.slice(u)]})},ji=(e,t)=>h(n=>n.map(n=>n.id===e?{...n,name:t.trim()||n.name}:n)),Mi=(e,t)=>h(n=>n.map(n=>n.id===e?{...n,color:t}:n)),Ni=e=>{let t=m.find(t=>t.id===e);if(!t)return;let n=!t.collapsed;if(h(t=>t.map(t=>t.id===e?{...t,collapsed:n}:t)),!n)return;let{tabs:r,activeId:i}=Y.current;if(r.find(e=>e.id===i)?.group!==e)return;let a=r.find(t=>!t.hidden&&t.group!==e);a&&c(a.id)},Ii=e=>{h(t=>t.filter(t=>t.id!==e)),r(t=>t.map(t=>t.group===e?{...t,group:void 0}:t))},Li=e=>{for(let t of Y.current.tabs.filter(t=>t.group===e&&!t.hidden))xi(t.id)},Ri=(e,t)=>{r(n=>{let r=n.filter(t=>t.group===e),i=n.find(e=>e.id===t);if(r.length===0||!i||i.group===e)return n;let a=n.filter(t=>t.group!==e),o=a.findIndex(e=>e.id===t);return[...a.slice(0,o),...r,...a.slice(o)]})},zi=e=>{r(t=>{let n=t.find(t=>t.id===e);return n?[...t.filter(t=>t.id!==e),n]:t})},Bi=e=>{r(t=>{let n=t.filter(t=>t.group===e);return n.length===0?t:[...t.filter(t=>t.group!==e),...n]})},Vi=e=>{let t=ee;T(null),t&&(t.kind===`rename-group`?ji(t.group,e):Ai(t.tabs,ki(e).id))},Hi=t=>{let n=gp(t);return n?e(dp[n]):Nn(mr,t,v(t)||t)},Ui=n=>{let r=t.filter(e=>!e.hidden),i=r.find(e=>e.id===n);if(!i)return[];let a=r.filter(e=>u.has(e.id)).map(e=>e.id),o=a.includes(n)&&a.length>1?a:[n],s=o.length>1,c=o.every(e=>r.find(t=>t.id===e)?.pinned),l=o.filter(e=>r.find(t=>t.id===e)?.group),d=i.history.map((e,t)=>({location:e,index:t})).reverse().map(({location:e,index:t})=>({label:Hi(e),checked:t===i.index,onSelect:()=>void pi(i.id,e,t)})),f=[{label:e(`new_group`),icon:(0,W.jsx)(ri,{size:14}),onSelect:()=>T({kind:`new-group`,tabs:o})},...m.map(e=>({label:e.name,icon:(0,W.jsx)(tS,{style:{background:e.color}}),checked:o.every(t=>r.find(e=>e.id===t)?.group===e.id),onSelect:()=>Ai(o,e.id)}))];l.length>0&&f.push({label:e(`remove_from_group`),icon:(0,W.jsx)(gi,{size:14}),separatorBefore:!0,onSelect:()=>Ai(o,null)});let p=[];return s||p.push({label:e(`duplicate`),icon:(0,W.jsx)(ta,{size:14}),onSelect:()=>Ei(i.id)}),p.push({label:s?`${e(c?`unpin_tabs`:`pin_tabs`)} (${o.length})`:i.pinned?e(`unpin_tab`):e(`pin_tab`),icon:(0,W.jsx)(ci,{size:14}),onSelect:()=>Oi(o,!c)}),s||p.push({label:e(`history`),icon:(0,W.jsx)(fi,{size:16}),separatorBefore:!0,disabled:d.length<=1,children:d,onSelect:()=>void 0}),p.push({label:e(`group`),icon:(0,W.jsx)(Xi,{size:16}),children:f,onSelect:()=>void 0}),p.push({label:s?`${e(`close_tabs`)} (${o.length})`:e(`close_tab`),icon:(0,W.jsx)(gi,{size:14}),separatorBefore:!0,danger:!0,onSelect:()=>{for(let e of o)xi(e)}}),p},Wi=(e,t,n)=>{u.has(e)||(d(new Set([e])),f.current=e),w({x:t,y:n,tab:e})},Gi=t=>{let n=m.find(e=>e.id===t);return n?[{label:e(`rename_group`),icon:(0,W.jsx)(Fi,{size:14}),onSelect:()=>T({kind:`rename-group`,group:n.id,value:n.name})},{label:n.collapsed?e(`expand_group`):e(`collapse_group`),icon:(0,W.jsx)(oi,{size:12}),onSelect:()=>Ni(n.id)},{label:e(`color`),icon:(0,W.jsx)(ua,{size:16}),children:Nx.map((t,r)=>({label:e(Px[r]),icon:(0,W.jsx)(tS,{style:{background:t}}),checked:n.color===t,onSelect:()=>Mi(n.id,t)})),onSelect:()=>void 0},{label:e(`ungroup`),icon:(0,W.jsx)(gi,{size:14}),separatorBefore:!0,onSelect:()=>Ii(n.id)},{label:e(`close_group`),icon:(0,W.jsx)(mi,{size:14}),danger:!0,onSelect:()=>Li(n.id)}]:[]},Ki=(0,R.useCallback)((e,t=!1)=>{t?Q(e):di(Vx(Y.current),e??hp(`home`))},[di,Q]),qi=(0,R.useCallback)(e=>{let{tabs:t,activeId:n}=Y.current,r=t.filter(e=>!e.hidden);if(r.length<2)return;let i=(Math.max(r.findIndex(e=>e.id===n),0)+e+r.length)%r.length;c(r[i].id)},[]),Ji=(0,R.useCallback)(()=>{let{tabs:e,activeId:t}=Y.current,n=e.find(e=>e.id===t);if(!n||zx(n)!==`files`)return;let i=n.splitWith?e.find(e=>e.id===n.splitWith):void 0;if(i){r(e=>e.filter(e=>e.id!==i.id)),Lr(t,()=>({splitWith:void 0})),Qt(`primary`);return}let a=Bx(n),o={...Wx(a),hidden:!0};r(e=>[...e,o]),Lr(t,()=>({splitWith:o.id})),X(o.id,a),Qt(`primary`)},[X,Lr]),Yi=(0,R.useCallback)(e=>{Rt(e),za(`yafm.preview.width`,e)},[]),Qi=(0,R.useCallback)((e,t,n)=>Gt(r=>r.kind===e&&r.info?.path===t?.path&&r.info?.modified===t?.modified&&r.info?.name===t?.name&&r.note===n?r:{kind:e,info:t,note:n}),[]),$i=(0,R.useCallback)((e,t)=>Qi(`gallery`,e,t),[Qi]),ea=(0,R.useCallback)((e,t)=>Qi(`recycle`,e,t),[Qi]),na=sr?Kt===`secondary`?Vt??zt:zt??Vt:zt,ra=sr&&Kt===`secondary`?vn.secondary:vn.primary,ia=K===`files`?na:Wt.kind===K?Wt.info:null,aa=K===`files`?ra>1?b(e,ra,`k_1_item_selected`,`count_items_selected`):void 0:Wt.kind===K?Wt.note:void 0,oa=(0,R.useMemo)(()=>K===`files`&&G.listing?Yx(e,G.listing):Ln,[K,G.listing,e,Ln]),sa=K===`files`?G.listing?.git??null:null,da=(0,R.useRef)(null),fa=e=>{e.preventDefault();let t=da.current?.getBoundingClientRect();if(!t)return;let n=Math.max(t.width-7,1),r=e=>{let r=Math.min(Math.max((e.clientX-t.left)/n,.2),.8);ie(r),za(`yafm.split.ratio`,r)},i=()=>{window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i)};window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i)},pa=(e,t,n)=>{t&&tn({x:e.clientX,y:e.clientY,directory:t,refresh:n})},ma=(0,R.useCallback)((e,t)=>{yn(n=>n[e]===t?n:{...n,[e]:t})},[]),ha=(0,R.useCallback)(e=>ma(`primary`,e),[ma]),ga=(0,R.useCallback)(e=>ma(`secondary`,e),[ma]),_a=(e,t)=>{vn[e]!==0&&xn(n=>({...n,[e]:{token:(n[e]?.token??0)+1,x:t.clientX,y:t.clientY}}))},va=async(e,t=!1)=>{let n=$t;if(tn(null),!n)return;let r=e===null?await jt(n.directory,t):await Ft(n.directory,e);if(!r.ok||r.path===null)return;let i=r.path;Dr(),wn(e=>({directory:n.directory,path:i,token:(e?.token??0)+1})),n.refresh()},ya=(0,R.useCallback)(()=>{let{tabs:e}=Y.current,t=e.find(e=>e.id===Vx(Y.current));t&&t.index>0&&pi(t.id,t.history[t.index-1],t.index-1)},[pi]),ba=(0,R.useCallback)(()=>{let{tabs:e}=Y.current,t=e.find(e=>e.id===Vx(Y.current));t&&t.index<t.history.length-1&&pi(t.id,t.history[t.index+1],t.index+1)},[pi]),xa=(0,R.useCallback)(()=>{let{tabs:e}=Y.current,t=e.find(e=>e.id===Vx(Y.current));t&&zx(t)===`files`&&t.listing?.parent&&Ki(t.listing.parent)},[Ki]),Sa=(0,R.useRef)(null),Ca=(0,R.useCallback)(()=>{for(let e of Y.current.tabs)e.listing&&X(e.id,e.listing.path,!0)},[X]),wa=(0,R.useCallback)(e=>{e.length!==0&&(Zn(t=>{let n=new Set(t.map(e=>e.path)),r=e.filter(e=>!n.has(e.path)&&(n.add(e.path),!0));return r.length>0?[...t,...r]:t}),rr())},[rr]),Ta=(0,R.useCallback)(async e=>{let t=await Dt(e);t.length!==0&&wa(t.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory})))},[wa]),Ea=(0,R.useCallback)(e=>{let t=new Set(e);Zn(e=>e.filter(e=>!t.has(e.path)))},[]),Da=(0,R.useCallback)(async e=>{let t=Pr.current;if(!t)return;let n=await Dt(e);if(n.length===0)return;let r=new Set((t.favorites??[]).map(e=>i(e.path))),a=n.filter(e=>!r.has(i(e.path))).map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}));if(a.length===0)return;let o={...t,favorites:[...t.favorites??[],...a]};pt(o),await he(o),Tt(e=>e+1)},[]),Oa=(0,R.useCallback)(async e=>{let t=Pr.current;if(!t)return;let n=new Set(e.map(i)),r=(t.favorites??[]).filter(e=>!n.has(i(e.path)));if(r.length===(t.favorites??[]).length)return;let a={...t,favorites:r};pt(a),await he(a),Tt(e=>e+1)},[]),ka=(0,R.useCallback)(()=>Zn([]),[]),Aa=(0,R.useRef)(-1),ja=(0,R.useCallback)(e=>{Wn(e.entries.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}))),Kn(e.move),e.entries.length>0&&rr()},[rr]),Ma=(0,R.useCallback)(async()=>{if(D.available)try{let e=await St();Aa.current=e.sequence,ja(e)}catch{}},[ja]),Na=(0,R.useCallback)(async e=>{e.length!==0&&await bt(e,!1)&&await Ma()},[Ma]),Pa=(0,R.useRef)(Xn);Pa.current=Xn;let Fa=(0,R.useRef)(Jn);Fa.current=Jn;let Ia=(0,R.useRef)(!1);(0,R.useEffect)(()=>{let e=z?.trayAutoShow??_e().trayAutoShow,t=t=>{e&&el(t)&&(Fa.current||(Ia.current=!0),rr())},n=e=>t(e.dataTransfer),r=e=>t(e.dataTransfer),i=()=>{Ia.current&&window.setTimeout(()=>{Ia.current&&Pa.current.length===0&&Yn(!1),Ia.current=!1},300)},a=()=>i(),o=()=>i(),s=e=>{e.relatedTarget===null&&i()};return window.addEventListener(`dragstart`,n),window.addEventListener(`dragenter`,r),window.addEventListener(`drop`,a),window.addEventListener(`dragend`,o),document.addEventListener(`dragleave`,s),()=>{window.removeEventListener(`dragstart`,n),window.removeEventListener(`dragenter`,r),window.removeEventListener(`drop`,a),window.removeEventListener(`dragend`,o),document.removeEventListener(`dragleave`,s)}},[rr,z?.trayAutoShow]),(0,R.useEffect)(()=>{let e=()=>nr(e=>Hx(e));return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]);let La=(0,R.useCallback)(async()=>{let e=Pa.current;if(e.length>0){let t=await Dt(e.map(e=>e.path)),n=new Set(t.filter(e=>e.exists).map(e=>e.path));Zn(e=>e.filter(e=>n.has(e.path)))}await Ma()},[Ma]),Ha=(0,R.useCallback)(()=>{La(),Nt(e=>e+1),Ca()},[La,Ca]),Wa=(0,R.useCallback)(e=>{let t=Hx(e);nr(t),Va(`yafm.tray.position`,t)},[]),Ga=(0,R.useCallback)(()=>{Ia.current=!1,Jn?Yn(!1):rr()},[rr,Jn]),Ka=(0,R.useCallback)(async(t,n,r)=>{let i=await Ct(t,n,r);i.cancelled||(i.ok?(r&&Ea(t),Nt(e=>e+1),Ca(),Ma()):Ja(i.error??e(`the_files_could_not_be_transferred`)))},[Ca,Ma,Ea]);(0,R.useEffect)(()=>{if(!D.available)return;let e=!1,t=!1,n=!1,r=async()=>{if(e)t=!0;else{e=!0;try{let e=await Jt(),t=n&&e.some(e=>{let t=zn.current.find(t=>t.id===e.id);return!t||t.state!==e.state});zn.current=e,En(e),t&&On(!0),n=!0}catch{}finally{e=!1,t&&(t=!1,r())}}};return r(),D.on(e=>{e.type===`app.tasks.changed`&&r()})},[]);let qa=(0,R.useCallback)(()=>{Yt().then(()=>Jt().then(e=>{zn.current=e,En(e)},()=>void 0))},[]);(0,R.useEffect)(()=>{if(!D.available)return;let e=!0,t=async()=>{if(document.hasFocus())try{let t=await St();if(!e||t.sequence===Aa.current)return;Aa.current=t.sequence,ja(t)}catch{}},n=()=>void t(),r=window.setInterval(()=>void t(),1500);return window.addEventListener(`focus`,n),t(),()=>{e=!1,window.clearInterval(r),window.removeEventListener(`focus`,n)}},[ja]);let Ya=(0,R.useCallback)(async e=>{let t=e?await Ht():await Ut();t.ok?(Nt(e=>e+1),Ca()):t.error&&!t.error.startsWith(`Nothing to`)&&Ja(t.error)},[Ca]),Za=(0,R.useRef)(fr);(0,R.useEffect)(()=>{Za.current!==fr&&(Za.current=fr,Ca())},[fr,Ca]);let Qa=(0,R.useCallback)((e,t)=>{let{tabs:n}=Y.current,r=n.find(t=>t.id===e);if(!r||zx(r)!==`files`)return;let i=Bx(r),a=Pr.current?.defaultView??Ve(),o={mode:r.view?.mode??a.mode,iconSize:r.view?.iconSize||a.iconSize||Ve().iconSize,gridSize:r.view?.gridSize||a.gridSize||Ve().gridSize,sort:r.view?.sort??Ve().sort,sortDescending:r.view?.sortDescending??Ve().sortDescending,...t};Lr(e,()=>({view:o})),Sa.current!==null&&window.clearTimeout(Sa.current),Sa.current=window.setTimeout(()=>{Sa.current=null,ge(i,o)},250)},[Lr]),$a=(0,R.useCallback)(e=>{Qa(Vx(Y.current),e)},[Qa]),eo=(0,R.useCallback)(e=>{let t=Pr.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??Ve(),columns:e}};pt(n),he(n)},[]),to=(0,R.useCallback)(e=>{let t=Pr.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??Ve(),showImages:e}};pt(n),he(n)},[]),no=(0,R.useCallback)(e=>{let t=Pr.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??Ve(),imageStripHeight:e}};pt(n),he(n)},[]),ro=(0,R.useCallback)((e,t,n,r)=>{let i=Y.current.tabs.find(t=>t.id===e);if(!i||zx(i)!==`files`||!i.listing)return;let a=Bx(i),o=r?{...i.listing.tagColors,...r}:i.listing.tagColors,s=[...new Set([...i.listing.allTags,...n,...Object.keys(o)])].sort((e,t)=>e.localeCompare(t));Lr(e,e=>e.listing?{listing:{...e.listing,tags:{...e.listing.tags,[t]:n},tagColors:o,allTags:s}}:e),Ze(a,t,n,r)},[Lr]),io=(0,R.useCallback)((e,t)=>{let n=Y.current.tabs.find(t=>t.id===e);if(!n)return;let r=Ux(n,Pr.current?.defaultView??Ve());Qa(e,{sort:t,sortDescending:r.sort===t&&!r.sortDescending}),X(e,Bx(n),!0)},[Qa,X]),ao=(0,R.useCallback)((e,t)=>{r(n=>{let r=n.findIndex(t=>t.id===e),i=n.findIndex(e=>e.id===t);if(r<0||i<0||r===i)return n;let a=[...n],[o]=a.splice(r,1);return a.splice(i,0,o),a})},[]),oo=(0,R.useCallback)(()=>{ce().then(oe,()=>oe([]))},[]),so=(0,R.useCallback)(e=>{let t=(e.openTabs??[]).map(_p).filter(e=>e!==null);if(t.length===0)return!1;let n=new Set(e.pinnedTabs??[]),i=t.map((t,r)=>e.restoreTabs||n.has(r));if(!i.some(Boolean))return!1;let a=t.map((e,t)=>t).filter(e=>i[e]),o=a.map(e=>({...Wx(t[e]),fresh:!1,pinned:n.has(e)})),s=new Map(a.map((e,t)=>[e,t])),l=[];for(let t of e.tabGroups??[]){let e=t.tabs.map(e=>s.get(e)).filter(e=>e!==void 0&&!o[e].pinned);if(e.length!==0){l.push({id:t.id,name:t.name,color:t.color,collapsed:t.collapsed});for(let n of e)o[n]={...o[n],group:t.id}}}r(o),h(l);let u=Math.min(Math.max(s.get(e.activeTab??0)??0,0),o.length-1),d=o[u].group;if(d&&l.some(e=>e.id===d&&e.collapsed)){let e=o.findIndex(e=>!e.group||!l.some(t=>t.id===e.group&&t.collapsed));e>=0&&(u=e)}c(o[u].id);let f=o[u];return(zx(f)===`files`?X(f.id,Bx(f),!0):Promise.resolve()).then(()=>{for(let e of o)e!==f&&zx(e)===`files`&&X(e.id,Bx(e),!0)}),!0},[X]),co=(0,R.useCallback)(e=>{let t=Ir.current;if(Ir.current=[],t.length===0)return;let n=t.filter(e=>!Ax.has(e));for(let e of t)n.includes(e)||jx(e);if(n.length===0)return;let{tabs:r}=Y.current;if(!e&&r.length===1&&r[0].fresh){di(r[0].id,n[0]),jx(n[0]);for(let e of n.slice(1))Q(e),jx(e);return}let i=n.map(e=>{let t=Q(e);return jx(e),t}).at(-1);i&&setTimeout(()=>c(i),0)},[Q,di]),lo=(0,R.useCallback)(()=>{ve().then(e=>{pt(e),dt(e.recentLimit);let t=an(e.shortcuts);yt(t),cn(on(t,`openInNewTab`)),Tt(e=>e+1),Fr.current||(Fr.current=!0,co(so(e)))},()=>{dt(10),Fr.current=!0,co(!1)})},[co,so]),fo=(0,R.useCallback)(()=>{me().then(lt,()=>lt([]))},[]),po=(0,R.useCallback)(()=>{se().then(pe,()=>pe([]))},[]),mo=t.filter(e=>!e.hidden),ho=mo.map(Rx),go=Math.max(mo.findIndex(e=>e.id===o),0),_o=mo.map((e,t)=>e.pinned?t:-1).filter(e=>e>=0),vo=m.map(e=>({id:e.id,name:e.name,color:e.color,collapsed:e.collapsed,tabs:mo.map((t,n)=>t.group===e.id?n:-1).filter(e=>e>=0)})).filter(e=>e.tabs.length>0),yo=JSON.stringify([ho,go,_o,vo]);(0,R.useEffect)(()=>{if(!z)return;let e=(z.pinnedTabs?.length??0)>0||(z.tabGroups?.length??0)>0;if(!z.restoreTabs&&!e&&_o.length===0&&vo.length===0)return;let t=setTimeout(()=>void ye(ho,go,_o,vo),700);return()=>clearTimeout(t)},[yo,z?.restoreTabs]),(0,R.useEffect)(()=>{let{tabs:e,activeId:t}=Y.current,n=e.find(e=>e.id===t);n&&n.fresh&&zx(n)===`files`&&X(n.id,Bx(n),!0),oo(),lo(),po(),j().then(xe,()=>xe(null))},[X,oo,lo,po]),(0,R.useEffect)(()=>{if(ne().then(we,()=>we(null)),D.available)return D.on(e=>{let t=e;t.type===`update.checked`&&t.data&&we(t.data)})},[]),(0,R.useEffect)(()=>{if(D.available)return D.on(t=>{let n=t;switch(n.type){case`share.pair.request`:n.data?.requestId&&n.data.code&&te({requestId:n.data.requestId,deviceName:n.data.deviceName??``,code:n.data.code});break;case`share.pair.code`:n.data?.code&&Ja(e(`pairing_code_code`,{code:n.data.code}));break;case`share.pair.result`:n.data?.ok===!1&&Ja(n.data.error??e(`pairing_failed`))}})},[e]),(0,R.useEffect)(()=>{let e=setInterval(po,3e4);return()=>clearInterval(e)},[po]),(0,R.useEffect)(()=>{K===`home`&&(fo(),po())},[K,G.id,fo,po]),(0,R.useEffect)(()=>{if(D.available)return D.on(e=>{let t=e;if(t.type!==`fs.archive.encrypted`||typeof t.data?.path!=`string`)return;let n=t.data.path;Re(n).then(e=>{Object.keys(e).length!==0&&(Zx(Hr.current,n,e),r(t=>t.some(e=>e.listing?.path===n)?t.map(t=>{if(t.listing?.path!==n)return t;let r=!1,i=t.listing.entries.map(t=>t.isEncrypted||e[t.name]!==!0?t:(r=!0,{...t,isEncrypted:!0}));return r?{...t,listing:{...t.listing,entries:i}}:t}):t))},()=>void 0)})},[]),(0,R.useEffect)(()=>{if(!D.available)return;let e=D.on(e=>{let t=e;if(t.type===`app.resume`){window.setTimeout(()=>D.send({type:`app.ready`}),200);return}if(t.type!==`app.navigate`||typeof t.data?.path!=`string`)return;let n=t.data.path,{tabs:r}=Y.current,i=t.data.startup===!0;i&&Ax.has(n)?jx(n):i&&!Fr.current?Ir.current.includes(n)||Ir.current.push(n):(i&&r.length===1&&r[0].fresh?di(r[0].id,n):gp(n)?di(Vx(Y.current),n):Q(n),i&&jx(n))});return D.send({type:`app.ready`}),e},[di,Q]),(0,R.useEffect)(()=>{if(D.available)return D.on(e=>{let t=e;if(t.type!==`fs.measure`||typeof t.data?.path!=`string`)return;let n=t.data.path;Ne(n).then(({sizes:e,counts:t})=>{Object.keys(e).length>0&&(Xx(Br.current,n,e),r(t=>t.some(e=>e.listing?.path===n)?t.map(t=>t.listing?.path===n?{...t,listing:{...t.listing,folderSizes:{...t.listing.folderSizes,...e}}}:t):t)),Object.keys(t).length>0&&(Xx(Vr.current,n,t),r(e=>e.some(e=>e.listing?.path===n)?e.map(e=>e.listing?.path===n?{...e,listing:{...e.listing,counts:{...e.listing.counts,...t}}}:e):e))},()=>void 0)})},[]),(0,R.useEffect)(()=>{let e=e=>{if(pn(e.target))return;if(e.key===`BrowserBack`){e.preventDefault(),ya();return}if(e.key===`BrowserForward`){e.preventDefault(),ba();return}if(e.key===`Escape`&&Fe.open){e.preventDefault(),Dr();return}let t=un(e);if(H(B,`closeTab`,t)&&(e.preventDefault(),xi(Vx(Y.current))),H(B,`newTab`,t)&&(e.preventDefault(),Q()),H(B,`reopenTab`,t)&&(e.preventDefault(),Ci()),H(B,`goBack`,t)&&(e.preventDefault(),ya()),H(B,`goForward`,t)&&(e.preventDefault(),ba()),H(B,`goUp`,t)&&(e.preventDefault(),xa()),H(B,`find`,t)&&(e.preventDefault(),K===`files`?Or():kr()),H(B,`location`,t)&&(e.preventDefault(),At(e=>e+1)),H(B,`home`,t)){e.preventDefault();let t=ae.find(e=>e.kind===`home`)?.path;t&&Ki(t)}H(B,`iconsView`,t)&&(e.preventDefault(),K===`files`&&$a({mode:`grid`})),H(B,`detailsView`,t)&&(e.preventDefault(),K===`files`&&$a({mode:`list`})),H(B,`nextTab`,t)&&(e.preventDefault(),qi(1)),H(B,`previousTab`,t)&&(e.preventDefault(),qi(-1)),H(B,`hidden`,t)&&(e.preventDefault(),de().then(()=>{Nt(e=>e+1),Ca()})),H(B,`undo`,t)&&(e.preventDefault(),Ya(!0)),H(B,`redo`,t)&&(e.preventDefault(),Ya(!1)),H(B,`statusCenter`,t)&&(e.preventDefault(),jn(null),On(e=>!e)),H(B,`historyPanel`,t)&&(e.preventDefault(),On(!1),jn(e=>e===`history`?null:`history`)),H(B,`sharePanel`,t)&&(e.preventDefault(),On(!1),jn(e=>e===`share`?null:`share`)),H(B,`closedTabsPanel`,t)&&(e.preventDefault(),On(!1),jn(e=>e===`closedTabs`?null:`closedTabs`)),H(B,`viewMenu`,t)&&(e.preventDefault(),K===`files`&&(On(!1),jn(e=>e===`view`?null:`view`))),H(B,`fileTray`,t)&&(e.preventDefault(),Ga()),H(B,`detailsPanel`,t)&&(e.preventDefault(),(K===`files`||K===`recycle`||K===`gallery`)&&It(e=>!e)),H(B,`overview`,t)&&(e.preventDefault(),jn(null),On(!1),yi(`home`)),H(B,`recycleBin`,t)&&(e.preventDefault(),jn(null),On(!1),yi(`recycle`)),H(B,`gallery`,t)&&(e.preventDefault(),jn(null),On(!1),yi(`gallery`)),H(B,`settings`,t)&&(e.preventDefault(),jn(null),On(!1),yi(`settings`)),H(B,`sidebar`,t)&&(e.preventDefault(),bi()),H(B,`splitView`,t)?(e.preventDefault(),Ji()):Object.keys(B).some(e=>e!==`openInNewTab`&&H(B,e,t))||K!==`files`||e.key.length!==1||e.key===` `||e.ctrlKey||e.altKey||e.metaKey||(e.preventDefault(),Mr(e.key))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[B,K,Fe.open,xi,Ci,Q,ya,ba,xa,Or,kr,Dr,Mr,$a,qi,Ki,ae,Ca,Ya,Ji,yi,bi,Ga]),(0,R.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),ya()):(e.button===4||e.button===9)&&(e.preventDefault(),ba())},t=e=>{(e.button===3||e.button===4||e.button===8||e.button===9)&&e.preventDefault()};return window.addEventListener(`mousedown`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`auxclick`,t),()=>{window.removeEventListener(`mousedown`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`auxclick`,t)}},[ya,ba]),(0,R.useEffect)(()=>{if(D.available)return D.on(e=>{let t=e;if(t.type===`app.navigation`)switch(t.data?.direction){case`back`:ya();break;case`forward`:ba()}})},[ya,ba]);let bo=(0,R.useMemo)(()=>{let e=new Set;for(let n of t){if(zx(n)!==`files`)continue;let t=Bx(n);if(t&&!Il(t)){if(y(t)){let n=Kx(p(t));n&&e.add(n)}else e.add(t)}}return[...e]},[t]),xo=bo.join(`\0`);(0,R.useEffect)(()=>{D.available&&D.send({type:`fs.watch`,payload:{paths:bo,owner:`app`}})},[xo,o]);let So=zx(lr)===`files`?Bx(lr):``;(0,R.useEffect)(()=>{D.available&&D.send({type:`fs.focus`,payload:{path:So||null}})},[So]),(0,R.useEffect)(()=>{if(D.available)return D.on(e=>{let t=e;if(t.type!==`fs.changed`||typeof t.data?.path!=`string`)return;let r=t.data.path,i=Y.current.tabs.filter(e=>zx(e)===`files`&&n(Bx(e),r)),a=Y.current.tabs.filter(e=>{let t=Bx(e);return zx(e)===`files`&&t.length>0&&y(t)&&n(p(t),r)});if(i.length!==0||a.length!==0){Be(r);for(let e of a){let t=Y.current.tabs.find(t=>t.id===e.id),i=t?Bx(t):``;t&&zx(t)===`files`&&!t.loading&&y(i)&&n(p(i),r)&&X(e.id,i,!0)}i.length!==0&&Xe(r,!1,fr).then(e=>{let t=t=>Wr({...e,folderSizes:{...t?.folderSizes??{},...e.folderSizes},counts:{...t?.counts??{},...e.counts}});for(let r of i){let i=Y.current.tabs.find(e=>e.id===r.id);i&&zx(i)===`files`&&n(Bx(i),e.path)&&(i.loading?window.setTimeout(()=>{let i=Y.current.tabs.find(e=>e.id===r.id);i&&!i.loading&&zx(i)===`files`&&n(Bx(i),e.path)&&Lr(r.id,()=>({listing:t(i.listing??void 0)}))},300):Lr(r.id,()=>({listing:t(i.listing??void 0)})))}},()=>void 0)}})},[fr,X,Lr,Wr]);let wo=G.index>0,To=G.index<G.history.length-1,Do=(e,t)=>{let r=Ux(e,ur),i=e.listing?.path??e.history[e.index]??``,a=y(i),o=a&&x(i);return(0,W.jsx)(yu,{platform:F?.platform,confirmDelete:z?.confirmDelete??_e().confirmDelete,cutPaths:qn,previewVideoAudio:z?.previewVideoAudio??_e().previewVideoAudio,previewVideoAutoplay:z?.previewVideoAutoplay??_e().previewVideoAutoplay,showDetails:!1,onPreviewInfo:t?Bt:V,onActivate:()=>Qt(t?`primary`:`secondary`),enableShortcuts:(!sr||(t?Kt===`primary`:Kt===`secondary`))&&(!a||o),error:e.error,find:e.id===lr.id?{...Fe,currentPath:xr<0?null:br[xr]}:void 0,selectMatchesToken:e.id===lr.id?Ge:0,imageStripHeight:gr,listing:e.listing,loading:e.loading,onImageStripHeight:no,readOnly:a&&!o||Il(e.listing?.path??``),onOpen:(t,n)=>{n?Q(t):X(e.id,t)},onOpenFile:(t,n)=>{Il(t)?Vl(t).catch(e=>void Ja(Gx(e))):S(t)?z?.archiveHandler??_e().archiveHandler?n?Q(t):X(e.id,t):Pe(t):y(t)?(async()=>{let e=await be(t,st.current,Jx(t));if(!e.path&&je(e.error)){let n=p(t),r=Ie(n);r&&He(n);let i=await Xa(n,!!r);i&&(Ae(n,i),e=await be(t,st.current,i))}e.path?Pe(e.path):e.error&&Ja(e.error)})():Pe(t)},onRefresh:()=>{let t=e.listing?.path;t&&hi(t)},onLoadMore:()=>void Jr(e.id),onLoadRest:()=>void Z(e.id),onEnsureComplete:()=>void Qr(e.id),selectAllToken:e.id===lr.id?Xr:0,onRename:_i,onSelectionCountChange:t?ha:ga,onSetTags:(t,n,r)=>ro(e.id,t,n,r),selectionMenuRequest:t?bn.primary:bn.secondary,onSort:t=>io(e.id,t),onPaste:Ha,onClipboardChanged:()=>void Ma(),onTransfer:Ka,onAddToTray:e=>void Ta(e),onAddFavorite:e=>void Da(e),onRemoveFavorite:e=>void Oa(e),favoritePaths:ht,onExtractArchive:(e,t)=>void Fo(e,t),onOpenAsArchive:e=>void Po(e),onAddToStartMenu:(e,t,n)=>void No(e,t,n),openOnSingleClick:z?.openOnSingleClick??_e().openOnSingleClick,pendingRename:Sn&&t===(Kt===`primary`)&&n(Sn.directory,e.listing?.path??``)?Sn.path:null,pendingRenameToken:Sn?.token??0,refreshToken:Mt,shortcuts:B,showCheckboxes:z?.showCheckboxes??_e().showCheckboxes,showImages:hr,view:r})},Oo=Fe.open&&(0,W.jsx)(Kg,{current:xr,focusToken:We,matchCase:Fe.matchCase,mode:Fe.mode,onClose:Dr,onMatchCase:()=>Le(e=>({...e,matchCase:!e.matchCase})),onMode:()=>Le(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Nr(1),onPrevious:()=>Nr(-1),onQuery:e=>Le(t=>({...t,query:e})),onRegex:()=>Le(e=>({...e,regex:!e.regex})),query:Fe.query,regex:Fe.regex,total:br.length,onSelectMatches:br.length>0?()=>Ke(e=>e+1):void 0}),ko=K===`files`&&y(ar),Ao=ko&&x(ar),jo=ko&&G.listing?.archiveEncrypted===!0,Mo=async(t,n,r=!1)=>{let i=p(t),a=await ke(i,n,st.current,Jx(i),r);if(!a.ok&&je(a.error)){let e=Ie(i);e&&He(i);let t=await Xa(i,!!e);t&&(Ae(i,t),a=await ke(i,n,st.current,t,r))}a.ok?(hi(n),Ce(),X(G.id,n,!0)):Ja(`${e(`could_not_extract_the_archive`)}${a.error?`\n${a.error}`:``}`)},No=async(t,n,r)=>{let i=await wt(t,n,r);i.ok?r&&!i.pinned&&Ja(i.error??e(`the_shortcut_was_added_but_windows_did_not_pin_it`)):Ja(i.error??e(`could_not_add_the_shortcut`))},Po=async t=>{await qe(t)?(a(t),X(G.id,t)):Ja(e(`this_file_could_not_be_opened_as_an_archive`))},Fo=async(e,t)=>{let r=p(e),i=Kx(r);if(!i)return;let a=t.endsWith(`-delete`),o=a?t.slice(0,-7):t;if(o===`choose`){let e=await Ua(i);e&&await Mo(r,e);return}let s=o===`named`;if(o===`auto`){let e=n(r,ar)?G.listing?.entries??[]:(await Xe(r,!1,!1,st.current,Jx(r))).entries;s=!(e.length===1&&e[0].isDirectory)}let c=i.includes(`\\`)?`\\`:`/`,l=s?`${i.replace(/[\\/]+$/,``)}${c}${qx(r)}`:i;await Mo(r,l,a)},Io=async e=>{ko&&await Fo(ar,e)},Lo=async()=>{ko&&await Fo(ar,`choose`)},Ro=(0,W.jsxs)(iS,{children:[(0,W.jsx)(aS,{"data-shortcut":U(B.goBack),disabled:!wo,onClick:e=>{G.index>0&&ln(e)?Q(G.history[G.index-1]):ya()},onContextMenu:e=>{G.index<=0||(e.preventDefault(),dn({x:e.clientX,y:e.clientY,tab:G,direction:`back`}))},title:e(`back`),type:`button`,children:(0,W.jsx)(ii,{})}),(0,W.jsx)(aS,{"data-shortcut":U(B.goForward),disabled:!To,onClick:e=>{G.index<G.history.length-1&&ln(e)?Q(G.history[G.index+1]):ba()},onContextMenu:e=>{G.index>=G.history.length-1||(e.preventDefault(),dn({x:e.clientX,y:e.clientY,tab:G,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,W.jsx)(ai,{})}),(0,W.jsx)(aS,{"data-shortcut":U(B.goUp),disabled:K!==`files`||!or,onClick:e=>{or&&(ln(e)?Q(or):Ki(or))},title:e(`up_one_level`),type:`button`,children:(0,W.jsx)(ti,{})}),(0,W.jsx)($g,{focusToken:Et,icon:_r,label:K===`files`?void 0:e(dp[K]),onContextMenu:K===`files`?(e,t,n)=>hn({x:t,y:n,path:e}):void 0,onNavigate:Ki,path:K===`files`?ar:ir}),K===`files`&&(!ko||Ao)&&(0,W.jsx)(aS,{onClick:e=>pa(e,ar,()=>void X(G.id,ar,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,W.jsx)(ri,{})}),(0,W.jsx)(aS,{"data-shortcut":U(B.find),onClick:()=>K===`files`?Or():kr(),title:e(`search`),type:`button`,children:(0,W.jsx)(ei,{})}),vn.primary>0&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(_x,{}),(0,W.jsx)(aS,{onClick:e=>_a(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,W.jsx)(ca,{})})]}),(0,W.jsx)(`span`,{ref:In,style:{display:`contents`}}),ko&&(0,W.jsxs)(oS,{children:[(0,W.jsx)(_x,{}),jo&&(0,W.jsxs)(sS,{title:e(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,W.jsx)(la,{size:12}),e(`encrypted`)]}),(0,W.jsx)(aS,{onClick:()=>void Lo(),onContextMenu:e=>{e.preventDefault(),rn({x:e.clientX,y:e.clientY})},title:e(`extract_archive`),type:`button`,children:(0,W.jsx)(Ti,{})}),(0,W.jsx)(Eo,{icon:(0,W.jsx)(Zi,{size:15}),onChange:e=>{let t=Number(e);ot(t),st.current=t,ko&&X(G.id,ar,!0)},options:Lx.map(t=>({...t,label:e(t.label)})),tooltip:`${e(`archive_encoding`)}: ${e(Lx.find(e=>e.value===String(at))?.label??`auto`)}`,value:String(at)})]})]}),Bo=Ye.open?{...Ye,index:tt}:null,Vo=t=>{let n=gp(t);return n?e(dp[n]):Nn(mr,t,yp(t)||e(`files`))};return(0,W.jsx)(An,{value:mr,children:(0,W.jsxs)($x,{$rounded:Ee,children:[(0,W.jsx)(Jp,{settings:z,theme:mt}),(0,W.jsx)(_b,{activeId:G.id,closedTabs:Vn,groups:m.map(e=>({...e,count:mo.filter(t=>t.group===e.id).length})),selectedTabs:u,onClose:xi,onGroupContextMenu:(e,t,n)=>w({x:t,y:n,group:e}),onNewTab:()=>Q(),onReorder:ao,onReorderGroup:Ri,onReorderGroupToEnd:Bi,onReorderToEnd:zi,onRestoreClosed:wi,onTabContextMenu:Wi,onTabSelect:Di,onToggleGroup:Ni,onTransferToTab:Ka,onSelect:c,onViewChange:$a,onColumns:eo,onShowImages:to,showImages:hr,tasks:Tn,onClearTasks:qa,activityOpen:Dn,onActivityOpenChange:On,panel:kn,onPanelChange:jn,trayCount:Xn.length+Un.length,trayVisible:Jn,onToggleTray:Ga,split:sr,canSplit:K===`files`,onToggleSplit:Ji,details:Pt,canDetails:K===`files`||K===`recycle`||K===`gallery`,onToggleDetails:()=>It(e=>!e),currentFolder:K===`files`&&!Il(ar)?ar:``,shortcuts:B,view:dr,tabs:t.filter(e=>!e.hidden).map(n=>{let r=zx(n),i=Bx(n),a=n.splitWith?t.find(e=>e.id===n.splitWith):void 0,o=a?Bx(a):``;return{id:n.id,kind:r,path:a?`${i}  |  ${o}`:i,place:r===`files`?Mn(mr,i):void 0,archive:r===`files`&&y(i),split:!!a,pinned:n.pinned,groupId:n.group,title:r===`files`?Nn(mr,i,v(i)||e(`files`)):e(dp[r]),partner:a?{title:Nn(mr,o,v(o)||e(`files`)),place:Mn(mr,o)}:void 0}})}),(0,W.jsxs)(eS,{children:[(0,W.jsx)(h_,{activeKind:K,asideRef:Pn,currentPath:K===`files`?ir:``,drives:fe,historyVersion:gt,onNavigate:Ki,onOpenView:yi,homePath:ae.find(e=>e.kind===`home`)?.path??``,places:ae,recent:ct,recentLimit:ut,version:xt}),(0,W.jsxs)(nS,{ref:Sr,children:[(0,W.jsxs)(pS,{children:[(0,W.jsxs)(mS,{children:[K!==`files`&&Ro,(0,W.jsx)(rS,{children:(0,W.jsxs)(R.Suspense,{fallback:null,children:[K!==`files`&&Ye.open&&(0,W.jsx)(Kg,{current:tt,focusToken:$e,matchCase:Ye.matchCase,mode:Ye.mode,onClose:Ar,onMatchCase:()=>Qe(e=>({...e,matchCase:!e.matchCase})),onMode:()=>Qe(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>jr(1),onPrevious:()=>jr(-1),onQuery:e=>Qe(t=>({...t,query:e})),onRegex:()=>Qe(e=>({...e,regex:!e.regex})),placeholder:e(`search`),query:Ye.query,regex:Ye.regex,total:rt,onSelectMatches:K===`gallery`||K===`recycle`?()=>Ke(e=>e+1):void 0}),K===`files`?sr&&q?(0,W.jsxs)(lS,{ref:da,children:[(0,W.jsxs)(uS,{style:{flex:A},children:[(0,W.jsxs)(cS,{$active:Kt===`primary`,onPointerDown:()=>Qt(`primary`),children:[(0,W.jsx)(aS,{"data-shortcut":U(B.goBack),disabled:!wo,onClick:e=>{let t=G.index-1;t<0||(ln(e)?Q(G.history[t]):pi(G.id,G.history[t],t))},onContextMenu:e=>{G.index<=0||(e.preventDefault(),dn({x:e.clientX,y:e.clientY,tab:G,direction:`back`}))},title:e(`back`),type:`button`,children:(0,W.jsx)(ii,{})}),(0,W.jsx)(aS,{"data-shortcut":U(B.goForward),disabled:!To,onClick:e=>{let t=G.index+1;t>=G.history.length||(ln(e)?Q(G.history[t]):pi(G.id,G.history[t],t))},onContextMenu:e=>{G.index>=G.history.length-1||(e.preventDefault(),dn({x:e.clientX,y:e.clientY,tab:G,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,W.jsx)(ai,{})}),(0,W.jsx)(aS,{"data-shortcut":U(B.goUp),disabled:!or,onClick:e=>{or&&(ln(e)?Q(or):X(G.id,or))},title:e(`up_one_level`),type:`button`,children:(0,W.jsx)(ti,{})}),(0,W.jsx)($g,{focusToken:Kt===`primary`?Et:void 0,onContextMenu:(e,t,n)=>hn({x:t,y:n,path:e}),onNavigate:(e,t)=>t?Q(e):void X(G.id,e),path:ar}),(0,W.jsx)(aS,{onClick:e=>pa(e,ar,()=>void X(G.id,ar,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,W.jsx)(ri,{})}),(0,W.jsx)(aS,{"data-shortcut":U(B.find),onClick:Or,title:e(`search`),type:`button`,children:(0,W.jsx)(ei,{})}),vn.primary>0&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(_x,{}),(0,W.jsx)(aS,{onClick:e=>_a(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,W.jsx)(ca,{})})]})]}),Do(G,!0),Kt===`primary`&&Oo]}),(0,W.jsx)(dS,{onDoubleClick:()=>ie(.5),onPointerDown:fa,title:e(`drag_to_resize_double_click_to_reset`)}),(0,W.jsxs)(uS,{$enter:!0,style:{flex:1-A},children:[(0,W.jsxs)(cS,{$active:Kt===`secondary`,onPointerDown:()=>Qt(`secondary`),children:[(0,W.jsx)(aS,{"data-shortcut":U(B.goBack),disabled:q.index<=0,onClick:e=>{let t=q.index-1;t<0||(ln(e)?Q(q.history[t]):pi(q.id,q.history[t],t))},onContextMenu:e=>{q.index<=0||(e.preventDefault(),dn({x:e.clientX,y:e.clientY,tab:q,direction:`back`}))},title:e(`back`),type:`button`,children:(0,W.jsx)(ii,{})}),(0,W.jsx)(aS,{"data-shortcut":U(B.goForward),disabled:q.index>=q.history.length-1,onClick:e=>{let t=q.index+1;t>=q.history.length||(ln(e)?Q(q.history[t]):pi(q.id,q.history[t],t))},onContextMenu:e=>{q.index>=q.history.length-1||(e.preventDefault(),dn({x:e.clientX,y:e.clientY,tab:q,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,W.jsx)(ai,{})}),(0,W.jsx)(aS,{"data-shortcut":U(B.goUp),disabled:!cr,onClick:e=>{cr&&(ln(e)?Q(cr):X(q.id,cr))},title:e(`up_one_level`),type:`button`,children:(0,W.jsx)(ti,{})}),(0,W.jsx)($g,{focusToken:Kt===`secondary`?Et:void 0,onContextMenu:(e,t,n)=>hn({x:t,y:n,path:e}),onNavigate:(e,t)=>t?Q(e):void X(q.id,e),path:J}),(0,W.jsx)(aS,{onClick:e=>pa(e,J,()=>void X(q.id,J,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,W.jsx)(ri,{})}),(0,W.jsx)(aS,{"data-shortcut":U(B.find),onClick:Or,title:e(`search`),type:`button`,children:(0,W.jsx)(ei,{})}),vn.secondary>0&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(_x,{}),(0,W.jsx)(aS,{onClick:e=>_a(`secondary`,e),title:e(`selection_menu`),type:`button`,children:(0,W.jsx)(ca,{})})]})]}),Do(q,!1),Kt===`secondary`&&Oo]})]}):(0,W.jsxs)(W.Fragment,{children:[Ro,(0,W.jsxs)(fS,{children:[Do(G,!0),Oo]})]}):K===`home`?(0,W.jsx)(wx,{platform:F?.platform,drives:fe,find:Bo,historyVersion:gt,onSearchMatches:it,homePath:ae.find(e=>e.kind===`home`)?.path??``,onDrivesChanged:po,onHistoryChanged:()=>_t(e=>e+1),onAddToTray:e=>void Ta(e),onAddFavorite:e=>void Da(e),onRemoveFavorite:e=>void Oa(e),favoritePaths:ht,onExtractArchive:(e,t)=>void Fo(e,t),onOpenAsArchive:e=>void Po(e),onAddToStartMenu:(e,t,n)=>void No(e,t,n),settingsVersion:xt,theme:mt,onOpen:Ki,onLayoutChanged:lo,onPlacesChanged:oe,onRecentCleared:fo,places:ae,recent:ct,recentLimit:ut,visibilityVersion:Mt}):K===`settings`?(0,W.jsx)(Tx,{appInfo:F,find:Bo,focusSection:Te,onSearchMatches:it,onSettingsChanged:lo}):K===`gallery`?(0,W.jsx)(Ex,{platform:F?.platform,toolbarSlot:Fn,onStatusChange:Rn,confirmDelete:z?.confirmDelete??_e().confirmDelete,find:Bo,onSearchMatches:it,openOnSingleClick:z?.openOnSingleClick??_e().openOnSingleClick,onAddToTray:e=>void Ta(e),onAddFavorite:e=>void Da(e),onRemoveFavorite:e=>void Oa(e),favoritePaths:ht,onExtractArchive:(e,t)=>void Fo(e,t),onOpenAsArchive:e=>void Po(e),onAddToStartMenu:(e,t,n)=>void No(e,t,n),shortcuts:B,showCheckboxes:z?.showCheckboxes??_e().showCheckboxes,selectMatchesToken:Ge,onPreviewChange:$i,view:dr}):K===`history`?(0,W.jsx)(Ox,{onOpen:(e,t)=>t?Q(e):Ki(e),onStatusChange:Rn,toolbarSlot:Fn}):(0,W.jsx)(Dx,{find:Bo,toolbarSlot:Fn,onStatusChange:Rn,onOpenLocation:Ki,onShowDetails:()=>It(!0),platform:F?.platform,selectMatchesToken:Ge,onPreviewChange:ea})]})},K)]}),(K===`files`||K===`gallery`||K===`recycle`)&&(0,W.jsx)(bs,{emptyNote:e(`nothing_selected`),info:ia,onWidth:Yi,open:Pt,selectionNote:aa,videoAudio:z?.previewVideoAudio??_e().previewVideoAudio,videoAutoplay:z?.previewVideoAutoplay??_e().previewVideoAutoplay,width:Lt})]}),(0,W.jsxs)(yS,{children:[(0,W.jsx)(`span`,{children:oa}),F?(0,W.jsxs)(hS,{children:[(0,W.jsx)(Qf,{}),sa&&(0,W.jsx)(uf,{git:sa}),(0,W.jsxs)(`span`,{children:[`v`,F.version,` · `,F.platform]}),F.debug&&(0,W.jsx)(vS,{children:`debug`}),Se?.available&&(0,W.jsxs)(gS,{onClick:e=>{I(`updates`),yi(`settings`,ln(e))},title:e(`version_version_is_available`,{version:Se.latest}),type:`button`,children:[(0,W.jsx)(_S,{}),e(`update_available`)]})]}):(0,W.jsxs)(hS,{children:[sa&&(0,W.jsx)(uf,{git:sa}),(0,W.jsx)(`span`,{children:e(`browser_preview`)})]})]})]})]}),(0,W.jsx)(ol,{clipboardItems:Un,clipboardMove:Gn,currentDirectory:K===`files`?ir:``,items:Xn,onAdd:e=>void Ta(e),onClear:ka,onClose:()=>Yn(!1),onCopyToClipboard:e=>void Na(e),onPosition:Wa,onRemove:Ea,onTransfer:Ka,position:tr,visible:Jn}),$t&&(0,W.jsx)(Co,{creationOnly:!0,directory:$t.directory,menu:{x:$t.x,y:$t.y,paths:[],background:!0},onClose:()=>tn(null),onCreateFile:e=>void va(e),onCreateFolder:e=>void va(null,e),shortcuts:B}),fn&&(0,W.jsx)(Co,{allowCompression:!0,directory:Kx(fn.path)??fn.path,menu:{x:fn.x,y:fn.y,paths:[fn.path]},onAddToTray:e=>void Ta(e),onAddFavorite:e=>void Da(e),onRemoveFavorite:e=>void Oa(e),favoritePaths:ht,onExtractArchive:(e,t)=>void Fo(e,t),onOpenAsArchive:e=>void Po(e),onAddToStartMenu:(e,t,n)=>void No(e,t,n),onArchiveCreated:e=>{e&&hi(Kx(fn.path)??fn.path)},onClose:()=>hn(null),onCompressTo:(e,t)=>_n({paths:e,name:t}),onCopy:(e,t)=>void bt(e,t),onDelete:e=>void kt(e,!1).then(()=>hi(Kx(fn.path)??fn.path)),onOpen:(e,t)=>t?Q(e):void X(G.id,e),onOpenFile:e=>void Pe(e),onPaste:e=>void Ot(e).then(t=>{t.ok&&hi(e)}),onRefresh:()=>hi(fn.path),shortcuts:B,target:{path:fn.path,isDirectory:!0}}),gn&&(0,W.jsx)(zo,{initialDirectory:Kx(fn?.path??ar)??ar,initialName:gn.name,onCancel:()=>_n(null),onCompress:async e=>{let t=await qt(gn.paths,e);return!t.ok&&t.error&&Ja(t.error),t.ok}}),sn&&(0,W.jsx)(uo,{items:[{label:Vo(sn.tab.history[sn.tab.index]??``),icon:(0,W.jsx)(vp,{location:sn.tab.history[sn.tab.index]??``}),tooltip:sn.tab.history[sn.tab.index]??``,disabled:!0,onSelect:()=>void 0},...sn.tab.history.map((e,t)=>({path:e,index:t})).filter(({index:e})=>sn.direction===`back`?e<sn.tab.index:e>sn.tab.index).sort((e,t)=>sn.direction===`back`?t.index-e.index:e.index-t.index).slice(0,24).map(({path:e,index:t})=>({label:Vo(e),icon:(0,W.jsx)(vp,{location:e}),tooltip:e,onSelect:()=>{let n=sn.tab;dn(null),pi(n.id,e,t)}}))],onClose:()=>dn(null),x:sn.x,y:sn.y}),C&&`tab`in C&&(0,W.jsx)(uo,{items:Ui(C.tab),onClose:()=>w(null),x:C.x,y:C.y}),C&&`group`in C&&(0,W.jsx)(uo,{items:Gi(C.group),onClose:()=>w(null),x:C.x,y:C.y}),ee&&(0,W.jsx)(_m,{confirmLabel:e(`ok`),initial:ee.kind===`rename-group`?ee.value:e(`group`),onCancel:()=>T(null),onConfirm:Vi,title:ee.kind===`rename-group`?e(`rename_group`):e(`new_group`)}),nn&&(0,W.jsx)(uo,{items:[{label:e(`extract_here`),onSelect:()=>void Io(`here`)},{label:e(`extract_to_a_folder_named_after_the_archive`),onSelect:()=>void Io(`named`)},{label:e(`auto_extract_to_the_current_folder`),onSelect:()=>void Io(`auto`)},{label:e(`extract_here_and_delete`),separatorBefore:!0,onSelect:()=>void Io(`here-delete`)},{label:e(`extract_to_a_folder_and_delete_archive`),onSelect:()=>void Io(`named-delete`)},{label:e(`auto_extract_and_delete_archive`),onSelect:()=>void Io(`auto-delete`)}],onClose:()=>rn(null),x:nn.x,y:nn.y}),Qn&&(0,W.jsx)($p,{action:Qn.prompt.action,delaySeconds:Qn.prompt.delaySeconds,hits:Qn.prompt.hits,onCancel:()=>{Qn.resolve(!1),$n(null)},onConfirm:()=>{Qn.resolve(!0),$n(null)},permanent:Qn.prompt.permanent},Qn.id),(0,W.jsx)(Tm,{}),(0,W.jsx)(Ig,{}),(0,W.jsx)(Fg,{}),De&&(0,W.jsx)(Im,{request:De}),Oe&&(0,W.jsx)(sg,{conflicts:Oe.conflicts,move:Oe.move,defaultAction:z?.conflictDefaultAction??_e().conflictDefaultAction,remember:z?.conflictRememberChoice??_e().conflictRememberChoice,onResolve:e=>{Oe.resolve(e),Me(null)}}),O&&(0,W.jsx)(ex,{code:O.code,deviceName:O.deviceName,onAccept:()=>{Nl(O.requestId,!0),te(null)},onReject:()=>{Nl(O.requestId,!1),te(null)}}),(0,W.jsx)(Gb,{}),(0,W.jsx)(k,{})]})})}var $x=A.div`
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
`,eS=A.div`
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
`,tS=A.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--text-muted);
`,nS=A.main`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    margin-left: 56px;
`,rS=A.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    ${Me}
`,iS=A.header`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,aS=gx,oS=A.div`
    display: flex;
    align-items: center;
    gap: 7px;
    margin-left: auto;
`,sS=A.span`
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
`,cS=A.div`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.07)`:`rgba(var(--bg-rgb), 0.58)`};
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    transition: background 140ms ease;
`,lS=A.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,uS=A.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
    ${({$enter:e})=>e?Le:``}
`,dS=A.div`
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
`,fS=A.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,pS=A.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,mS=A.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,hS=A.span`
    display: inline-flex;
    align-items: center;
    gap: 10px;
`,gS=A.button`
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
`,_S=A.span`
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.22);
`,vS=A.span`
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
`,yS=A.footer`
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
`;async function bS(){return D.available?await D.request(`picker.request`,void 0,5e3):null}document.documentElement.dataset.theme=ie()?`dark`:`light`;var xS=typeof CSS<`u`&&(CSS.supports(`backdrop-filter`,`blur(1px)`)||CSS.supports(`-webkit-backdrop-filter`,`blur(1px)`));document.documentElement.classList.toggle(`backdrop-blur`,xS),window.addEventListener(`pagehide`,La);var SS=document.getElementById(`root`),CS=new URLSearchParams(window.location.search).get(`picker`),wS=CS===`folder`||CS===`file`||CS===`save`?(0,R.lazy)(()=>Cx(()=>import(`./PickerWindow-CpVM9Pl5.js`).then(e=>({default:e.PickerWindow})),__vite__mapDeps([10,1,2,3,4,7,0,5]))):null,TS=wS===null?Promise.resolve(null):bS().catch(()=>null);if(SS){let e=e=>{Na(),(0,Qe.createRoot)(SS).render((0,W.jsx)(R.StrictMode,{children:(0,W.jsx)(te,{children:wS===null?(0,W.jsx)(Qx,{}):(0,W.jsx)(R.Suspense,{fallback:null,children:(0,W.jsx)(wS,{defaultExtension:e?.defaultExtension??``,extensions:e?.extensions??[],types:e?.types??``,typeIndex:e?.typeIndex??0,initial:e?.initial??``,initialName:e?.initialName??``,lastExtension:e?.lastExtension??``,mode:CS===`folder`?`folder`:`file`,multiple:e?.multiple??!1,save:CS===`save`})})})}))};Promise.all([fe().catch(()=>null),TS]).then(([t,n])=>{t!==null&&($t(t.shortcuts),l(t.timeFormat,t.timeFormatPattern)),e(n)})}export{Co as $,Mn as $t,Gl as A,ui as At,ql as B,Fi as Bt,vp as C,ct as Cn,ha as Ct,tu as D,Oi as Dt,uu as E,Zr as Et,Kl as F,la as Ft,zc as G,ni as Gt,Pl as H,ci as Ht,Ml as I,ca as It,Qs as J,ia as Jt,yc as K,ei as Kt,jl as L,Pi as Lt,Yl as M,fa as Mt,Al as N,ga as Nt,ou as O,si as Ot,Ul as P,li as Pt,Eo as Q,Ci as Qt,Jl as R,Xi as Rt,Dp as S,at as Sn,$r as St,yu as T,Qr as Tt,Rl as U,aa as Ut,Xl as V,zi as Vt,Zc as W,ri as Wt,Zs as X,mi as Xt,Ws as Y,da as Yt,Ys as Z,ma as Zt,Ap as _,rt as _n,fi as _t,$b as a,un as an,Ba as at,Pp as b,st as bn,ki as bt,h_ as c,an as cn,ba as ct,Fg as d,rn as dn,ii as dt,jn as en,uo as et,sg as f,ln as fn,ai as ft,qp as g,jt as gn,oi as gt,$p as h,Ft as hn,hi as ht,Xb as i,gn as in,Ua as it,Hl as j,pa as jt,cu as k,Zi as kt,$g as l,tn as ln,yi as lt,Tm as m,Dt as mn,qi as mt,gx as n,hn as nn,Ja as nt,eb as o,en as on,Va as ot,Mm as p,bt as pn,ti as pt,uc as q,Yi as qt,_x as r,Cn as rn,Wa as rt,Qy as s,dn as sn,ka as st,Cx as t,mn as tn,lo as tt,Kg as u,nn as un,Ti as ut,kp as v,et as vn,ta as vt,bp as w,tt as wn,_i as wt,Fp as x,nt as xn,Ri as xt,jp as y,it as yn,gi as yt,Wl as z,ua as zt};