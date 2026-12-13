const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/OverviewView-bcoyBk2y.js","assets/dist-CYaT4qoF.js","assets/ConfirmDialog-DPGhk1eR.js","assets/theme-DZeTjFF1.js","assets/theme--y6MTsAR.css","assets/panel-B7GEJYAG.js","assets/textSearch-DK3Z84Kg.js","assets/operations-D0i31aCZ.js","assets/SettingsView-CgqtIHcL.js","assets/GalleryView-CZN8ky5g.js","assets/RecycleView-Euch79gB.js","assets/HistoryView-CpjAJvTx.js","assets/PickerWindow-BgOfP0JI.js"])))=>i.map(i=>d[i]);
import{C as e,D as t,E as n,O as r,S as i,T as a,_ as o,a as s,b as c,c as l,f as u,h as d,k as f,l as p,m,p as h,r as g,s as _,u as v,v as y,w as b,x,y as S}from"./theme-DZeTjFF1.js";import{A as C,C as w,D as T,E,P as D,S as O,_ as k,b as A,g as ee,i as te,j as ne,k as re,m as ie,p as ae,r as j,u as oe,v as M,y as se}from"./dist-CYaT4qoF.js";import{B as ce,C as le,D as ue,E as de,F as fe,G as pe,J as me,P as N,Q as he,R as ge,S as _e,W as P,X as ve,_ as F,a as ye,at as be,b as xe,ct as Se,dt as Ce,et as we,f as Te,ft as I,g as L,gt as Ee,i as De,it as Oe,j as ke,k as Ae,l as R,lt as je,m as Me,mt as Ne,n as Pe,nt as Fe,ot as Ie,p as Le,pt as Re,q as ze,r as Be,st as Ve,t as He,ut as Ue,v as We,w as Ge,y as Ke,z as qe}from"./ConfirmDialog-DPGhk1eR.js";import{A as Je,C as z,D as Ye,E as Xe,F as Ze,I as Qe,M as $e,N as et,O as tt,P as nt,S as rt,T as it,_ as at,a as ot,b as st,c as ct,d as lt,f as ut,g as dt,h as ft,i as pt,j as mt,k as ht,l as gt,m as _t,n as vt,o as yt,p as bt,r as xt,s as St,t as Ct,u as wt,v as Tt,w as Et,x as B,y as Dt}from"./operations-D0i31aCZ.js";import{$ as Ot,A as kt,At,B as jt,C as Mt,Ct as Nt,D as V,Dt as Pt,E as Ft,Et as It,F as Lt,Ft as Rt,G as zt,H as Bt,I as Vt,J as Ht,K as Ut,L as Wt,M as Gt,Mt as Kt,N as H,O as qt,Ot as Jt,P as Yt,Pt as Xt,Q as Zt,R as Qt,S as $t,St as en,T as tn,Tt as nn,U as rn,V as an,W as U,X as on,Y as sn,Z as cn,_ as ln,_t as un,a as dn,at as fn,b as pn,bt as mn,c as hn,ct as gn,d as _n,dt as vn,f as yn,ft as bn,g as xn,gt as Sn,h as Cn,ht as wn,i as Tn,it as En,j as Dn,jt as On,k as kn,l as An,lt as jn,m as Mn,mt as Nn,n as Pn,o as Fn,ot as In,p as Ln,pt as Rn,q as zn,r as Bn,rt as Vn,s as Hn,st as Un,t as Wn,tt as Gn,u as Kn,ut as qn,v as Jn,vt as Yn,w as Xn,wt as Zn,x as Qn,xt as $n,y as er,yt as tr}from"./panel-B7GEJYAG.js";var W=D(ne(),1),nr=r();function rr(e){let t=e.name.lastIndexOf(`.`);return t<0?``:e.name.slice(t)}function ir(e,t){let n=e.toLowerCase(),r=t.toLowerCase();return n<r?-1:+(n>r)}function ar(e,t,n,r){if(e.isDirectory!==t.isDirectory)return e.isDirectory?-1:1;let i=n===`size`?e.size-t.size:n===`modified`?e.modified-t.modified:n===`created`?e.created-t.created:n===`type`?ir(rr(e),rr(t)):ir(e.name,t.name);return i===0&&n!==`name`&&(i=ir(e.name,t.name)),r?-i:i}function or(e,t,n){let r=0,i=e.length;for(;r<i;){let a=r+i>>1;ar(e[a],t,n.sort,n.sortDescending)<0?r=a+1:i=a}return r}function sr(e,t){return[...e].sort((e,n)=>ar(e,n,t.sort,t.sortDescending))}var cr=new Map,G=new Map,lr=new Set,ur=new Set,dr=new Map;async function fr(e){if(E.available){if(lr.has(e))ur.add(e);else{lr.add(e);try{let t=G.get(e)??0,n=await E.request(`app.ping.pending`,{type:e,since:t});G.set(e,n.version??t);for(let t of n.items??[]){let n;try{n=JSON.parse(t.json)}catch{continue}for(let t of[...cr.get(e)??[]])try{t(n)}catch{}}}catch{}finally{lr.delete(e),ur.delete(e)&&fr(e)}}}}function pr(e,t){let n=cr.get(e);n||(n=new Set,cr.set(e,n));let r=e=>t(e);return n.add(r),!dr.has(e)&&E.available&&dr.set(e,E.on(t=>{t.type===e&&fr(e)})),n.size===1&&fr(e),()=>{n.delete(r),n.size>0||(cr.delete(e),dr.get(e)?.(),dr.delete(e))}}var mr={managed:0,private:0,workingSet:0,available:0};async function hr(){return E.available?await E.request(`app.memory`):mr}async function gr(){return E.available?await E.request(`app.memory.trim`):mr}async function _r(){return E.available?(await E.request(`app.memory.webview`)).ok===!0:!1}async function vr(){E.available&&await E.request(`app.openCrashDumps`)}var yr={registered:!1,pathMatches:!1,registeredPath:null};async function br(){return E.available?await E.request(`app.scheme`):yr}async function xr(e){return E.available?await E.request(`app.scheme.set`,{enabled:e}):yr}var Sr={supported:!1,mode:`none`,active:!1,error:null};async function Cr(){return E.available?await E.request(`app.startup`):Sr}async function wr(e){return E.available?await E.request(`app.startup.set`,{mode:e}):Sr}async function Tr(){return E.available?(await E.request(`app.tasks`)).tasks:[]}async function Er(){E.available&&await E.request(`app.tasks.clear`)}async function Dr(e){return E.available?(await E.request(`app.tasks.cancel`,{id:e})).ok:!1}async function Or(e,t){return E.available?(await E.request(`app.tasks.start`,{kind:e,label:t})).id??null:null}async function kr(e,t=null){E.available&&e&&await E.request(`app.tasks.finish`,{id:e,failed:t!==null,error:t})}async function Ar(){return E.available?jr((await E.request(`fs.busy`)).entries??[]):{}}function jr(e){let t={};for(let n of e)t[i(n.path)]=n.kind;return t}function Mr(e,t){let n=i(t);for(;n.length>0;){let t=e[n];if(t)return t;let r=n.lastIndexOf(`\\`);if(r<=0)return null;n=n.slice(0,r)}return null}var Nr={};function K(e){let t={};for(let[n,r]of Object.entries(e??{}))t[n]=q(r);Nr=t,zr=Rr(Nr,`openInNewTab`)}function Pr(){return{...Nr}}function q(e){return(e??``).split(`|`).map(e=>e.trim()).filter(Boolean)}function Fr(e){return e.join(`|`)}function Ir(e){let t={};for(let[n,r]of Object.entries(e))t[n]=Fr(r);return t}function Lr(e){let t={...Nr};for(let[n,r]of Object.entries(e??{}))n in t&&(t[n]=q(r));return t}function J(e,t,n){return e[t]?.includes(n)??!1}function Rr(e,t){return e[t]?.[0]??``}var zr=``;function Br(e){zr=e.trim()}function Vr(e){let t=zr.split(`+`).filter(Boolean);return t.length!==0&&t.every(t=>t===`ctrl`?e.ctrlKey:t===`alt`?e.altKey:t===`shift`&&e.shiftKey)}function Hr(e){let t=[];e.ctrlKey&&t.push(`ctrl`),e.altKey&&t.push(`alt`),e.shiftKey&&t.push(`shift`),e.metaKey&&t.push(`meta`);let n=e.key.toLowerCase();return n!==`control`&&n!==`alt`&&n!==`shift`&&n!==`meta`&&t.push(n===` `?`space`:n),t.join(`+`)}function Ur(e){return e.split(`+`).filter(Boolean).map(e=>Gr[e]??(e.length===1?e.toUpperCase():e.charAt(0).toUpperCase()+e.slice(1))).join(` + `)}function Wr(e){return(e??[]).filter(Boolean).map(Ur).join(` / `)}var Gr={arrowleft:`←`,arrowright:`→`,arrowup:`↑`,arrowdown:`↓`,backspace:`Backspace`,delete:`delete`,enter:`Enter`,escape:`Esc`,space:`Space`,tab:`Tab`};function Kr(e){return e instanceof HTMLElement?e.isContentEditable||[`INPUT`,`TEXTAREA`,`SELECT`].includes(e.tagName):!1}var qr={open:!1,query:``,mode:`dim`,matchCase:!1,regex:!1},Jr={query:``,mode:`dim`,matchCase:!1,regex:!1,currentPath:null};function Yr(e,t){if(t.query.length===0)return[];if(!t.regex){let n=t.matchCase?e:e.toLowerCase(),r=Qr(t),i=[],a=0;for(;;){let e=n.indexOf(r,a);if(e<0)break;i.push([e,e+r.length]),a=e+Math.max(r.length,1)}return i.length>0?i:null}let n=ti(t);if(n===null)return null;let r=[];for(let t of e.matchAll(n))t[0].length!==0&&t.index!==void 0&&r.push([t.index,t.index+t[0].length]);return r.length>0?r:null}var Xr=`\0`,Zr=``;function Qr(e){return e.query!==Xr&&(Xr=e.query,Zr=e.query.toLowerCase()),Zr}var $r=`\0`,ei=null;function ti(e){let t=`${e.matchCase?`1`:`0`}\0${e.query}`;if(t===$r)return ei;$r=t;try{ei=new RegExp(e.query,e.matchCase?`g`:`gi`)}catch{ei=null}return ei}function ni(e,t){return Yr(e,t)!==null}var ri=[{kind:`image`,label:`images`},{kind:`video`,label:`videos`},{kind:`document`,label:`documents`},{kind:`audio`,label:`audio`},{kind:`design`,label:`design_files`}],ii={image:new Set([`.jpg`,`.jpeg`,`.png`,`.gif`,`.webp`,`.bmp`,`.avif`,`.heic`,`.heif`,`.tif`,`.tiff`,`.svg`,`.ico`,`.tga`,`.dds`,`.hdr`,`.exr`,`.pcx`,`.dib`,`.jxl`,`.jpe`,`.jfif`,`.apng`]),video:new Set([`.mp4`,`.m4v`,`.mov`,`.wmv`,`.avi`,`.mkv`,`.webm`,`.mpg`,`.mpeg`,`.3gp`,`.3g2`,`.ts`,`.m2ts`,`.mts`,`.flv`,`.ogv`,`.asf`,`.vob`,`.rm`,`.rmvb`]),document:new Set([`.pdf`,`.xps`,`.oxps`,`.doc`,`.docx`,`.xls`,`.xlsx`,`.ppt`,`.pptx`,`.odt`,`.ods`,`.odp`]),audio:new Set([`.mp3`,`.m4a`,`.aac`,`.flac`,`.wav`,`.ogg`,`.oga`,`.opus`,`.wma`]),design:new Set([`.psd`,`.psb`,`.ai`,`.eps`])};function ai(e){let t=si(e);for(let{kind:e}of ri)if(ii[e].has(t))return e;return null}function oi(e){return ai(e)!==null}function si(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t).toLowerCase():``}var ci=(0,W.createContext)({places:{},useIcons:!1}),li=ci.Provider;function ui(){return(0,W.useContext)(ci)}function di(e,t){return e.places[i(t)]}function fi(e,t,n){return di(e,t)?.name||n}var Y=w(),pi={file:rn,folder:U,text:On,code:qt,image:Gn,video:Xt,audio:Jn,archive:Mn,pdf:Rn,executable:jt,font:zt,database:H,config:kn,spreadsheet:nn,presentation:tr,document:Lt},mi={".png":`image`,".jpg":`image`,".jpeg":`image`,".gif":`image`,".webp":`image`,".bmp":`image`,".svg":`image`,".ico":`image`,".avif":`image`,".tif":`image`,".tiff":`image`,".mp4":`video`,".mkv":`video`,".avi":`video`,".mov":`video`,".webm":`video`,".wmv":`video`,".flv":`video`,".m4v":`video`,".mpg":`video`,".mpeg":`video`,".mp3":`audio`,".flac":`audio`,".wav":`audio`,".ogg":`audio`,".m4a":`audio`,".aac":`audio`,".wma":`audio`,".opus":`audio`,".zip":`archive`,".rar":`archive`,".7z":`archive`,".tar":`archive`,".gz":`archive`,".bz2":`archive`,".xz":`archive`,".zst":`archive`,".iso":`archive`,".cs":`code`,".js":`code`,".mjs":`code`,".ts":`code`,".tsx":`code`,".jsx":`code`,".py":`code`,".java":`code`,".kt":`code`,".rs":`code`,".go":`code`,".c":`code`,".h":`code`,".cpp":`code`,".hpp":`code`,".csproj":`code`,".sln":`code`,".json":`code`,".xml":`code`,".yml":`code`,".yaml":`code`,".toml":`code`,".sh":`code`,".ps1":`code`,".bat":`code`,".cmd":`code`,".lua":`code`,".html":`code`,".css":`code`,".scss":`code`,".txt":`text`,".md":`text`,".log":`text`,".rtf":`document`,".pdf":`pdf`,".doc":`document`,".docx":`document`,".odt":`document`,".pages":`document`,".xls":`spreadsheet`,".xlsx":`spreadsheet`,".csv":`spreadsheet`,".ods":`spreadsheet`,".ppt":`presentation`,".pptx":`presentation`,".odp":`presentation`,".exe":`executable`,".msi":`executable`,".com":`executable`,".appimage":`executable`,".dll":`executable`,".lnk":`executable`,".ttf":`font`,".otf":`font`,".woff":`font`,".woff2":`font`,".db":`database`,".sqlite":`database`,".sqlite3":`database`,".mdb":`database`,".ini":`config`,".cfg":`config`,".conf":`config`,".env":`config`,".properties":`config`};function hi(e){let t=e.lastIndexOf(`.`);return t>0?mi[e.slice(t).toLowerCase()]??`file`:`file`}function gi({name:e,size:t}){let n=pi[e??`file`]??rn;return(0,Y.jsx)(n,{size:t})}var _i={file:`file`,folder:`folder`,text:`text_file`,code:`source_file`,image:`image`,video:`video_2`,audio:`audio`,archive:`archive`,pdf:`pdf`,executable:`application`,font:`font`,database:`database`,config:`configuration`,spreadsheet:`spreadsheet`,presentation:`presentation`,document:`document`};function vi(e,t,n,r){let i=e.toLowerCase();if(i.endsWith(`.lnk`))return r(`shortcut`);if(i.endsWith(`.url`)||i.endsWith(`.website`))return r(`internet_shortcut`);if(n!=null)return r(t?`folder_link`:`symbolic_link`);if(t)return r(`folder`);let a=e.lastIndexOf(`.`),o=a>0&&a<e.length-1?e.slice(a+1).toUpperCase():``,s=r(_i[hi(e)]??`file`);return o.length>0?`${o} ${s}`:r(`file`)}var yi=Date.now(),bi=new Set,xi=null,Si=()=>{yi=Date.now();for(let e of bi)e()};function Ci(e){return bi.add(e),xi===null&&(xi=window.setInterval(Si,1e3)),()=>{bi.delete(e),bi.size===0&&xi!==null&&(window.clearInterval(xi),xi=null)}}function wi(){return yi}function Ti({value:e}){let t=(0,W.useSyncExternalStore)(Ci,wi);return(0,Y.jsx)(Y.Fragment,{children:o(e,t)})}var X=new Map,Ei=new Map,Di=0;function Oi(){try{let e=new URLSearchParams(window.location.search).get(`state`);if(!e)return;let t=e.replace(/-/g,`+`).replace(/_/g,`/`),n=Uint8Array.from(atob(t),e=>e.charCodeAt(0)),r=JSON.parse(new TextDecoder().decode(n));for(let[e,t]of Object.entries(r))typeof t==`string`&&X.set(e,t)}catch{}}function Z(e){return E.available?X.get(e)??null:localStorage.getItem(e)}function ki(e,t){E.available?(X.set(e,t),Ei.set(e,t),window.clearTimeout(Di),Di=window.setTimeout(Ai,200)):localStorage.setItem(e,t)}function Ai(){if(Di=0,Ei.size===0)return;let e=Object.fromEntries(Ei);Ei.clear(),E.request(`ui.state.set`,{entries:e}).catch(()=>void 0)}function ji(){if(Ei.size===0)return;let e=Object.fromEntries(Ei);Ei.clear(),E.request(`ui.state.set`,{entries:e}).catch(()=>void 0)}function Mi(e,t){let n=Z(e);if(n===null||n===``)return t;let r=Number(n);return Number.isFinite(r)?r:t}function Ni(e,t){ki(e,String(t))}function Pi(e){try{return JSON.parse(Z(e)??`null`)}catch{return null}}function Fi(e,t){ki(e,JSON.stringify(t))}async function Ii(e,t,n){return E.available?(await E.request(`pick.open`,{mode:e,extensions:t,initial:n},2147483647))?.paths[0]??null:null}function Li(e){return Ii(`folder`,[],e??``)}function Ri(e){return Ii(`file`,e??[],``)}async function zi(e,t){if(!E.available)return{ok:!1,error:`Git is unavailable in the browser preview.`};try{return await E.request(t?`git.unstage`:`git.stage`,{paths:e})}catch(e){return{ok:!1,error:e instanceof Error?e.message:String(e)}}}async function Bi(e,t=0,n=50){if(!E.available)throw Error(`Git is unavailable in the browser preview.`);return await E.request(`git.log`,{path:e,skip:t,limit:n})}var Vi=[{extension:`.txt`,label:`text_file`},{extension:`.md`,label:`markdown_file`},{extension:`.json`,label:`json_file`},{extension:`.html`,label:`html_file`},{extension:`.css`,label:`css_file`},{extension:`.js`,label:`java_script_file`},{extension:`.ts`,label:`type_script_file`},{extension:`.cs`,label:`c_file`},{extension:`.py`,label:`python_file`},{extension:`.bat`,label:`batch_file`},{extension:`.ps1`,label:`power_shell_file`},{extension:`.csv`,label:`csv_file`},{extension:`.xml`,label:`xml_file`},{extension:`.yml`,label:`yaml_file`}],Hi=null,Q=0,Ui=new Set;function Wi(){Q+=1;for(let e of Ui)e()}function Gi(e){return Ui.add(e),()=>Ui.delete(e)}function Ki(){return Q}function qi(e){Hi=e,Wi()}function Ji(){return(0,W.useSyncExternalStore)(Gi,Ki,Ki),Hi}var Yi=f();function Xi({x:e,y:t,items:n,quick:r=[],onClose:i}){let[a,o]=(0,W.useState)([]),s=(0,W.useRef)(void 0);if((0,W.useEffect)(()=>{let e=e=>e instanceof Element&&e.closest(`[data-yafm-menu]`)!==null,t=t=>{e(t.target)||i()},n=e=>{e.key===`Escape`&&i()},r=()=>i(),a=t=>{e(t.target)||i()};return window.addEventListener(`pointerdown`,t),window.addEventListener(`keydown`,n),window.addEventListener(`blur`,r),window.addEventListener(`resize`,r),window.addEventListener(`scroll`,a,!0),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`keydown`,n),window.removeEventListener(`blur`,r),window.removeEventListener(`resize`,r),window.removeEventListener(`scroll`,a,!0)}},[i]),(0,W.useEffect)(()=>()=>window.clearTimeout(s.current),[]),n.length===0&&r.length===0)return null;let c=Math.max(8,Math.min(e,window.innerWidth-280)),l=Math.max(8,Math.min(t,window.innerHeight-(n.length*32+76))),u=()=>window.clearTimeout(s.current),d=e=>{u(),s.current=window.setTimeout(()=>o(t=>t.slice(0,e)),180)},f=(e,t,n)=>{u();let r=e.currentTarget.getBoundingClientRect(),i=r.right+248>window.innerWidth?Math.max(8,r.left-248):r.right+4,a=Math.min(320,t.length*30+16),s=Math.max(8,Math.min(r.top,window.innerHeight-a-8));o(e=>[...e.slice(0,n),{items:t,left:i,top:s}])},p=e=>{i(),e.onSelect()},m=(e,t)=>{let n=[],r;return e.forEach((e,i)=>{e.group&&e.group!==r&&(n.length>0&&n.push((0,Y.jsx)(oa,{},`group-rule-${i}`)),n.push((0,Y.jsx)(aa,{children:e.group},`group-${i}`)),r=e.group),e.separatorBefore&&n.length>0&&n.push((0,Y.jsx)(oa,{},`rule-${i}`));let a=(e.children?.length??0)>0;n.push((0,Y.jsxs)(na,{$danger:e.danger,$depth:e.depth,"data-shortcut":e.shortcut,disabled:e.disabled,onClick:n=>{a?f(n,e.children,t):p(e)},onPointerEnter:a?n=>f(n,e.children,t):void 0,onPointerLeave:a?()=>d(t):void 0,role:`menuitem`,title:e.tooltip??e.label,type:`button`,children:[(0,Y.jsx)(ra,{children:e.loading?(0,Y.jsx)(sa,{}):e.icon}),(0,Y.jsx)(ia,{children:e.label}),a?(0,Y.jsx)(Xn,{size:12}):e.checked&&(0,Y.jsx)(Mt,{size:12})]},`${e.label}-${i}`))}),n};return(0,Yi.createPortal)((0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsxs)(Zi,{"data-yafm-menu":!0,onContextMenu:e=>e.preventDefault(),onPointerLeave:()=>d(0),role:`menu`,style:{left:c,top:l,maxHeight:Math.max(160,window.innerHeight-l-8)},children:[r.length>0&&(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(Qi,{children:r.map((e,t)=>(0,Y.jsxs)($i,{$danger:e.danger,"data-shortcut":e.shortcut,disabled:e.disabled,onClick:()=>p(e),title:e.label,type:`button`,children:[(0,Y.jsx)(ea,{children:e.icon}),(0,Y.jsx)(ta,{children:e.label})]},`${e.label}-${t}`))}),(0,Y.jsx)(oa,{})]}),m(n,0)]}),a.map((e,t)=>(0,Y.jsx)(Zi,{"data-yafm-menu":!0,onPointerEnter:u,onPointerLeave:()=>d(t),role:`menu`,style:{left:e.left,minWidth:240,top:e.top,maxHeight:Math.max(160,window.innerHeight-e.top-8)},children:m(e.items,t+1)},`${t}-${e.left}-${e.top}`))]}),document.body)}var Zi=C.div`
    position: fixed;
    z-index: 5000;
    display: flex;
    flex-direction: column;
    min-width: 280px;
    max-height: calc(100vh - 16px);
    overflow-y: auto;
    padding: 6px;
    ${Bn}
    ${Hn}
    transform-origin: top left;
`,Qi=C.div`
    display: flex;
    gap: 2px;
    padding: 3px;
`,$i=C.button`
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
`,ea=C.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
`,ta=C.span`
    max-width: 66px;
    overflow: hidden;
    font-size: 10px;
    line-height: 1.2;
    text-overflow: ellipsis;
    white-space: nowrap;
`,na=C.button`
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
`,ra=C.span`
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: var(--text-muted);

    img {
        display: block;
    }
`,ia=C.span`
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,aa=C.div`
    padding: 7px 10px 3px;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--text-muted);
`,oa=C.span`
    display: block;
    height: 1px;
    margin: 4px 8px;
    background: var(--border-color);
`,sa=C.span`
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
`;function ca({menu:e,directory:t,target:n,targets:r,shortcuts:a,canPaste:o=!1,onClose:s,onOpen:c,onOpenFile:l,onSelectEntry:u,onOpenExternally:d,onRename:f,onDelete:p,onCopy:m,onPaste:h,onCreateFolder:g,onCreateFile:_,creationOnly:b=!1,onRefresh:x,onAddToTray:C,onAddFavorite:w,onRemoveFavorite:T,favoritePaths:E,onExtractArchive:D,onOpenAsArchive:k,onAddToStartMenu:A,allowCompression:ee=!1,platform:te,onCompressTo:ne,onArchiveCreated:re,gitEntries:ie,onGitChanged:ae}){let j=O(),oe=Ji(),M=y(t),se=te===`windows`,[ce,le]=(0,W.useState)({verbs:[],safe:!0,loading:!1}),[ue,de]=(0,W.useState)({recommended:[],other:[],loading:!1}),[fe,pe]=(0,W.useState)(null),me=(0,W.useRef)(0),N=(0,W.useRef)(0),he=e?.paths.length===1,ge=e?.background?t?[t]:[]:e?.paths??[],_e=e?.background?t||null:he&&n?.isDirectory?n.path:null;if((0,W.useEffect)(()=>{if(!e){le({verbs:[],safe:!0,loading:!1}),de({recommended:[],other:[],loading:!1});return}let t=++me.current;le({verbs:[],safe:!0,loading:se&&ge.length>0&&!M}),se&&ge.length>0&&!M&&bt(ge).then(e=>{me.current===t&&le({...e,loading:!1})},()=>{me.current===t&&le({verbs:[],safe:!0,loading:!1})});let r=++N.current;!M&&he&&n&&se?(de({recommended:[],other:[],loading:!0}),ut(n.path).then(e=>{N.current===r&&de({...e,loading:!1})},()=>{N.current===r&&de({recommended:[],other:[],loading:!1})})):de({recommended:[],other:[],loading:!1})},[e,he,n?.path,n?.isDirectory,ge.length,M]),(0,W.useEffect)(()=>{if(!e||M||!_e){pe(null);return}let t=!0;return lt(_e).then(e=>{t&&pe(e)},()=>{t&&pe(null)}),()=>{t=!1}},[e,_e,M]),!e)return null;let P=[],ve=[],F=new Set((E??[]).map(i)),be=e.background?t?[t]:[]:e.paths,xe=be.length>0&&be.every(e=>F.has(i(e))),Se=(e.background?[]:r??(n?[n]:e.paths.map(e=>({path:e,isDirectory:!1})))).filter(e=>!e.isDirectory&&S(e.path)).map(e=>e.path),Ce=()=>n?we(n.path,n.isDirectory):`Archive`,we=(e,t)=>{let n=v(e);if(t)return n||`Archive`;let r=n.lastIndexOf(`.`);return r>0?n.slice(0,r):n||`Archive`},Te=async(e,n=Ce())=>{let r=await vt(e,{directory:t,name:n,format:`zip`,level:5});r.cancelled||(r.ok&&r.path?re?.(r.path,!0):ye(r.error??j(`could_not_create_the_archive`)))},I=async e=>{try{await navigator.clipboard.writeText(e.join(`
`))}catch{}},L=new Map(Object.entries(ie??{}).map(([e,t])=>[e.toLowerCase(),t])),Ee=e=>L.get(v(e).toLowerCase())??null,De=async(e,t)=>{let n=await zi(e,t);n.ok?ae?.():ye(n.error??j(`git_index_change_failed`))},Oe=async()=>{if(!_e||fe===null)return;let e=await rt(_e,!fe);e.ok?(pe(e.enabled),x?.()):ye(e.error??j(`could_not_change_the_case_sensitivity`))},ke=async(e,t,n,r,i=!1)=>{let a=n.replace(/[\\/]+$/,``),o=await pt(e,t,`${a}\\${r}`);if(!i&&!o.ok&&/exist/i.test(o.error??``))for(let n=1;n<=9&&(o=await pt(e,t,`${a}\\${ua(r,n)}`),!o.ok&&/exist/i.test(o.error??``));n++);o.ok?x?.():ye(o.error??j(`could_not_create_the_link`))},Ae=async e=>{if(!n)return;let r=await Li(t);r&&await ke(e,n.path,r,v(n.path),e.endsWith(`-copy`))},R=async e=>{let n=oe?.paths??[];for(let r of n){let n=e===`symbolic-file`&&r.isDirectory?`symbolic-folder`:e===`symbolic-folder`&&!r.isDirectory?`symbolic-file`:e;if(n===`hard`&&r.isDirectory)continue;let a=n===`smart-copy`||n===`smart-mirror`||n===`multi-version-smart-copy`||n===`hard-copy`||n===`symbolic-copy`;if(a&&!r.isDirectory)continue;let o=r.path.replace(/[\\/][^\\/]+$/,``),s=i(o)===i(t);await ke(n,r.path,t,v(r.path),a&&!s)}},je=async e=>{let t=null;for(let n of e)t??=(await ot(n)).error;t?ye(t):x?.()},Me=async e=>{let n=e===`file`?await Ri():await Li();if(!n)return;let r=await ot(n,t);r.ok?x?.():ye(r.error??j(`could_not_create_the_shortcut`))},Ne=async()=>{let t=(await gt(e?.paths??[])).filter(e=>e.exists).map(e=>({path:e.path,isDirectory:e.isDirectory}));t.length>0&&qi({paths:t})},Pe=()=>{let e=oe?.paths??[];if(e.length===0)return[];let t=e.some(e=>!e.isDirectory),n=e.some(e=>e.isDirectory);return[{label:j(`cancel_selected_link`),icon:(0,Y.jsx)(Dn,{size:14}),onSelect:()=>qi(null)},...t?[{label:j(`hard_link`),icon:(0,Y.jsx)(rn,{size:14}),separatorBefore:!0,onSelect:()=>void R(`hard`)}]:[],{label:j(`symbolic_link`),icon:(0,Y.jsx)(rn,{size:14}),separatorBefore:!t,onSelect:()=>void R(`symbolic-file`)},...n?[...se?[{label:j(`directory_junction`),icon:(0,Y.jsx)(U,{size:14}),onSelect:()=>void R(`junction`)}]:[],{label:j(`smart_copy`),icon:(0,Y.jsx)(kt,{size:14}),separatorBefore:!0,onSelect:()=>void R(`smart-copy`)},{label:j(`smart_mirror`),icon:(0,Y.jsx)(kt,{size:14}),onSelect:()=>void R(`smart-mirror`)},{label:j(`multi_version_smart_copy`),icon:(0,Y.jsx)(kt,{size:14}),onSelect:()=>void R(`multi-version-smart-copy`)},{label:j(`hardlink_copy`),icon:(0,Y.jsx)(kt,{size:14}),separatorBefore:!0,onSelect:()=>void R(`hard-copy`)},{label:j(`symbolic_link_copy`),icon:(0,Y.jsx)(kt,{size:14}),onSelect:()=>void R(`symbolic-copy`)}]:[]]};if(e.background){if(g&&ve.push({label:j(`new_folder`),icon:(0,Y.jsx)(Yn,{size:16}),shortcut:Wr(a.newFolder),onSelect:g}),_||g){let e=[];g&&(e.push({label:j(`folder`),icon:(0,Y.jsx)(U,{size:14}),onSelect:()=>g(!1)}),!M&&se&&e.push({label:j(`case_sensitive_folder`),icon:(0,Y.jsx)($t,{size:14}),onSelect:()=>g(!0)})),_&&e.push(...Vi.map((e,t)=>({label:`${j(e.label)} (${e.extension})`,icon:(0,Y.jsx)(rn,{size:14}),separatorBefore:t===0,onSelect:()=>_(e.extension)}))),!M&&se&&e.push({label:j(`shortcut_to_a_file`),icon:(0,Y.jsx)(Nt,{size:14}),separatorBefore:!0,onSelect:()=>void Me(`file`)},{label:j(`shortcut_to_a_folder`),icon:(0,Y.jsx)(U,{size:14}),onSelect:()=>void Me(`folder`)}),P.push({label:j(`new`),icon:(0,Y.jsx)(Yn,{size:14}),children:e,onSelect:()=>void 0})}if(M||P.push({label:j(`create_link`),icon:(0,Y.jsx)(Nt,{size:14}),disabled:!oe,children:Pe(),onSelect:()=>void 0}),b)return(0,Y.jsx)(Xi,{items:P,onClose:s,quick:ve,x:e.x,y:e.y});!M&&c&&P.push({label:j(`open_in_new_tab`),icon:(0,Y.jsx)(Yn,{size:14}),onSelect:()=>c(t,!0)}),P.push({label:j(`copy_as_path`),icon:(0,Y.jsx)(kt,{size:14}),onSelect:()=>void I([t])}),C&&P.push({label:j(`add_to_file_tray`),icon:(0,Y.jsx)(jn,{size:14}),onSelect:()=>C([t])}),!M&&(xe?T:w)&&P.push({label:j(xe?`remove_from_favorites`:`add_to_favorites`),icon:xe?(0,Y.jsx)(Zt,{size:14}):(0,Y.jsx)(cn,{size:14}),onSelect:()=>xe?T?.([t]):w?.([t])}),!M&&fe!==null&&P.push({label:j(`case_sensitive_names`),icon:(0,Y.jsx)($t,{size:14}),checked:fe,onSelect:()=>void Oe()}),!M&&ee&&(P.push({label:j(`open_in_terminal`),icon:(0,Y.jsx)(At,{size:14}),onSelect:()=>void dt(t)}),P.push({label:j(se?`show_in_explorer`:`show_in_file_manager`),icon:(0,Y.jsx)(U,{size:14}),separatorBefore:!0,onSelect:()=>void Et(t)})),h&&ve.push({label:j(`paste`),icon:(0,Y.jsx)(bn,{size:16}),disabled:!o,shortcut:Wr(a.paste),onSelect:()=>h(t)}),M||ve.push({label:j(`properties`),icon:(0,Y.jsx)(zn,{size:16}),shortcut:Wr(a.properties),onSelect:()=>void it([t])})}else{if(u&&P.push({label:j(`choose`),icon:(0,Y.jsx)(Mt,{size:14}),onSelect:()=>{u(n?e.paths.length>1?[...e.paths]:[n.path]:[...e.paths])}}),c&&P.push({label:j(`open`),icon:(0,Y.jsx)(xn,{size:14}),onSelect:()=>{n?.isDirectory?c(n.path):n&&(d??l)?.(n.path)}}),n?.isDirectory&&(c&&P.push({label:j(`open_in_new_tab`),icon:(0,Y.jsx)(Yn,{size:14}),onSelect:()=>c(n.path,!0)}),h&&P.push({label:j(`paste_into_folder`),icon:(0,Y.jsx)(bn,{size:14}),disabled:!o,onSelect:()=>h(n.path)}),M||P.push({label:j(`open_in_terminal`),icon:(0,Y.jsx)(At,{size:14}),onSelect:()=>void dt(n.path)})),!M&&he&&n&&!n.isDirectory&&k&&P.push({label:j(`open_as_archive`),icon:(0,Y.jsx)(Mn,{size:14}),onSelect:()=>k(n.path)}),!M&&ae&&e.paths.length>0){let t=[],n=[];for(let r of e.paths){let e=Ee(r);e!==null&&e!==`!!`&&((e===`??`||e[1]!==`.`)&&n.push(r),e!==`??`&&e[0]!==`.`&&t.push(r))}let r=[];n.length>0&&r.push({label:j(`git_stage`),icon:(0,Y.jsx)(Ht,{size:14}),onSelect:()=>void De(n,!1)}),t.length>0&&r.push({label:j(`git_unstage`),icon:(0,Y.jsx)(Ht,{size:14}),onSelect:()=>void De(t,!0)}),r.length>0&&P.push({label:j(`git`),icon:(0,Y.jsx)(Ht,{size:14}),separatorBefore:!0,children:r,onSelect:()=>void 0})}if(!M&&Se.length>0&&D&&P.push({label:j(`extract_archive`),icon:(0,Y.jsx)(Mn,{size:14}),separatorBefore:!0,children:[{label:j(`extract_here`),icon:(0,Y.jsx)(Mn,{size:14}),onSelect:()=>D(Se,`here`)},{label:j(`extract_to_a_folder_named_after_the_archive`),icon:(0,Y.jsx)(Mn,{size:14}),onSelect:()=>D(Se,`named`)},{label:j(`auto_extract_to_the_current_folder`),icon:(0,Y.jsx)(Mn,{size:14}),onSelect:()=>D(Se,`auto`)},{label:j(`extract_here_and_delete`),icon:(0,Y.jsx)(Mn,{size:14}),separatorBefore:!0,onSelect:()=>D(Se,`here-delete`)},{label:j(`extract_to_a_folder_and_delete_archive`),icon:(0,Y.jsx)(Mn,{size:14}),onSelect:()=>D(Se,`named-delete`)},{label:j(`auto_extract_and_delete_archive`),icon:(0,Y.jsx)(Mn,{size:14}),onSelect:()=>D(Se,`auto-delete`)},{label:j(`extract_to`),icon:(0,Y.jsx)(U,{size:14}),separatorBefore:!0,onSelect:()=>D(Se,`choose`)}],onSelect:()=>void 0}),te===`windows`&&!M&&he&&n&&A&&P.push({label:j(`add_to_start_menu`),icon:(0,Y.jsx)(It,{size:14}),separatorBefore:!0,children:[{label:j(`add_to_user_start_menu`),icon:(0,Y.jsx)(It,{size:14}),onSelect:()=>A(n.path,`user`,!1)},{label:j(`pin_to_user_start_menu`),icon:(0,Y.jsx)(Sn,{size:14}),onSelect:()=>A(n.path,`user`,!0)},{label:j(`add_to_global_start_menu`),icon:(0,Y.jsx)(sn,{size:14}),separatorBefore:!0,onSelect:()=>A(n.path,`machine`,!1)},{label:j(`pin_to_global_start_menu`),icon:(0,Y.jsx)(Sn,{size:14}),onSelect:()=>A(n.path,`machine`,!0)}],onSelect:()=>void 0}),!M&&se&&he&&n){let e=[];if(ue.loading)e.push({label:j(`loading_apps`),loading:!0,disabled:!0,onSelect:()=>void 0});else{for(let t of ue.recommended)e.push({label:t.name,group:j(`suggested_apps`),icon:t.icon?(0,Y.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,Y.jsx)(jt,{size:14}),onSelect:()=>void Tt(n.path,t.path).then(e=>{e||at(n.path)})});for(let t of ue.other)e.push({label:t.name,group:j(`other_apps`),icon:t.icon?(0,Y.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,Y.jsx)(jt,{size:14}),onSelect:()=>void Tt(n.path,t.path).then(e=>{e||at(n.path)})})}e.push({label:j(`choose_another_app`),icon:(0,Y.jsx)(jt,{size:14}),separatorBefore:!0,onSelect:()=>void at(n.path)}),P.push({label:j(`open_with_2`),icon:(0,Y.jsx)(jt,{size:14}),children:e,onSelect:()=>void at(n.path)})}if(!M&&te===`windows`&&e.paths.length>0&&P.push({label:j(`share`),icon:(0,Y.jsx)(Nt,{size:14}),separatorBefore:!0,onSelect:()=>void z(e.paths).then(e=>{e.ok||ye(e.error??j(`could_not_open_the_share_sheet`))})}),M||P.push({label:j(`compress`),icon:(0,Y.jsx)(Mn,{size:14}),separatorBefore:!0,children:[{label:j(`compress_to_zip`),icon:(0,Y.jsx)(Mn,{size:14}),onSelect:()=>void Te(e.paths)},{label:j(`compress_to`),icon:(0,Y.jsx)(Mn,{size:14}),onSelect:()=>ne?.(e.paths,Ce())}],onSelect:()=>void 0}),!M&&(e?.paths.length??0)>0){let e=[{label:j(`select_link_source`),icon:(0,Y.jsx)(Nt,{size:14}),onSelect:()=>void Ne()},...oe?[{label:j(`cancel_selected_link`),icon:(0,Y.jsx)(Dn,{size:14}),onSelect:()=>qi(null)}]:[],...he&&n?n.isDirectory?[{label:j(`symbolic_link`),icon:(0,Y.jsx)(U,{size:14}),separatorBefore:!0,onSelect:()=>void Ae(`symbolic-folder`)},...se?[{label:j(`directory_junction`),icon:(0,Y.jsx)(U,{size:14}),onSelect:()=>void Ae(`junction`)}]:[],{label:j(`smart_copy`),icon:(0,Y.jsx)(kt,{size:14}),separatorBefore:!0,onSelect:()=>void Ae(`smart-copy`)},{label:j(`smart_mirror`),icon:(0,Y.jsx)(kt,{size:14}),onSelect:()=>void Ae(`smart-mirror`)},{label:j(`multi_version_smart_copy`),icon:(0,Y.jsx)(kt,{size:14}),onSelect:()=>void Ae(`multi-version-smart-copy`)},{label:j(`hardlink_copy`),icon:(0,Y.jsx)(kt,{size:14}),separatorBefore:!0,onSelect:()=>void Ae(`hard-copy`)},{label:j(`symbolic_link_copy`),icon:(0,Y.jsx)(kt,{size:14}),onSelect:()=>void Ae(`symbolic-copy`)}]:[{label:j(`symbolic_link`),icon:(0,Y.jsx)(rn,{size:14}),separatorBefore:!0,onSelect:()=>void Ae(`symbolic-file`)},{label:j(`hard_link`),icon:(0,Y.jsx)(rn,{size:14}),onSelect:()=>void Ae(`hard`)}]:[]];P.push({label:j(`create_link`),icon:(0,Y.jsx)(Nt,{size:14}),children:e,onSelect:()=>void 0})}!M&&se&&e.paths.length>0&&P.push({label:j(`create_shortcut`),icon:(0,Y.jsx)(Nt,{size:14}),onSelect:()=>void je(e.paths)}),!M&&n?.isDirectory&&fe!==null&&P.push({label:j(`case_sensitive_names`),icon:(0,Y.jsx)($t,{size:14}),checked:fe,onSelect:()=>void Oe()}),P.push({label:j(`copy_as_path`),icon:(0,Y.jsx)(kt,{size:14}),onSelect:()=>void I(e.paths)}),C&&P.push({label:j(`add_to_file_tray`),icon:(0,Y.jsx)(jn,{size:14}),onSelect:()=>C(e.paths)}),!M&&(xe?T:w)&&P.push({label:j(xe?`remove_from_favorites`:`add_to_favorites`),icon:xe?(0,Y.jsx)(Zt,{size:14}):(0,Y.jsx)(cn,{size:14}),onSelect:()=>xe?T?.(be):w?.(be)}),M||P.push({label:j(se?`show_in_explorer`:`show_in_file_manager`),icon:(0,Y.jsx)(U,{size:14}),separatorBefore:!0,onSelect:()=>void Et(be[0])}),m&&ve.push({label:j(`cut`),icon:(0,Y.jsx)(Gt,{size:16}),shortcut:Wr(a.cut),onSelect:()=>m(e.paths,!0)},{label:j(`copy`),icon:(0,Y.jsx)(kt,{size:16}),shortcut:Wr(a.copy),onSelect:()=>m(e.paths,!1)}),he&&n&&f&&ve.push({label:j(`rename`),icon:(0,Y.jsx)(Nn,{size:16}),shortcut:Wr(a.rename),onSelect:()=>f(n.path)}),p&&ve.push({label:j(`delete`),icon:(0,Y.jsx)(Kt,{size:16}),danger:!0,shortcut:Wr(a.delete),onSelect:()=>p(e.paths)}),M||ve.push({label:j(`properties`),icon:(0,Y.jsx)(zn,{size:16}),shortcut:Wr(a.properties),onSelect:()=>void it(e.paths)})}if(ce.loading)P.push({label:j(`more_actions`),icon:(0,Y.jsx)(jt,{size:14}),loading:!0,disabled:!0,separatorBefore:!0,onSelect:()=>void 0});else if(ce.verbs.length>0){let e={items:[],children:new Map};for(let t of ce.verbs){let n=e;for(let e of t.groupPath??[]){let t=n.children.get(e);t||(t={items:[],children:new Map},n.children.set(e,t)),n=t}n.items.push(t)}let t=e=>{for(let t of e.items)if(t.groupIcon)return t.groupIcon;for(let n of e.children.values()){let e=t(n);if(e)return e}return null},n=e=>[...e.items.map(e=>({label:e.label,icon:(0,Y.jsx)(la,{source:e.icon}),disabled:!e.enabled,checked:e.checked,onSelect:()=>void wt(ge,ce.safe,e.verb,e.offset)})),...[...e.children.entries()].map(([e,r])=>({label:e,icon:(0,Y.jsx)(la,{source:t(r)}),children:n(r),onSelect:()=>void 0}))];P.push({label:j(ce.safe?`more_actions`:`more_actions_extensions`),icon:(0,Y.jsx)(jt,{size:14}),separatorBefore:!0,children:n(e),onSelect:()=>void 0})}return(0,Y.jsx)(Xi,{items:P,onClose:s,quick:ve,x:e.x,y:e.y})}function la({source:e}){if(!e)return null;if(e.startsWith(`data:`))return(0,Y.jsx)(`img`,{alt:``,height:14,src:e,width:14});switch(e.startsWith(`icon:`)?e.slice(5):e){case`open`:return(0,Y.jsx)(xn,{size:14});case`document`:return(0,Y.jsx)(Lt,{size:14});case`cut`:return(0,Y.jsx)(Gt,{size:14});case`copy`:return(0,Y.jsx)(kt,{size:14});case`paste`:return(0,Y.jsx)(bn,{size:14});case`trash`:return(0,Y.jsx)(Kt,{size:14});case`pencil`:return(0,Y.jsx)(Nn,{size:14});case`gear`:return(0,Y.jsx)(zn,{size:14});case`star`:return(0,Y.jsx)(It,{size:14});case`pin`:return(0,Y.jsx)(Sn,{size:14});case`executable`:return(0,Y.jsx)(jt,{size:14});case`share`:return(0,Y.jsx)(Nt,{size:14});case`arrow`:return(0,Y.jsx)(xn,{size:14});default:return(0,Y.jsx)(Ln,{size:14})}}function ua(e,t){let n=e.lastIndexOf(`.`);return n>0?`${e.slice(0,n)} (${t})${e.slice(n)}`:`${e} (${t})`}function da({value:e,options:t,onChange:n,disabled:r,width:i,icon:a,tooltip:o,zIndex:s=3200}){let c=O(),[l,u]=(0,W.useState)(null),d=(0,W.useRef)(null),f=t.find(t=>t.value===e)??t[0];return(0,W.useEffect)(()=>{if(!l)return;let e=()=>u(null),t=t=>{let n=t.target;n instanceof Node&&d.current?.contains(n)||n instanceof Element&&n.closest(`[data-select-menu]`)||e()},n=t=>{t.key===`Escape`&&e()};return window.addEventListener(`pointerdown`,t,!0),window.addEventListener(`keydown`,n,!0),window.addEventListener(`blur`,e),window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`pointerdown`,t,!0),window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`blur`,e),window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,e)}},[l]),(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsxs)(fa,{$icon:a!==void 0,"aria-expanded":l!==null,"aria-haspopup":`listbox`,disabled:r,onClick:()=>{if(l){u(null);return}let e=d.current?.getBoundingClientRect();if(!e)return;let n=t.length*31+10,r=e.bottom+4+n>window.innerHeight;u({left:e.left,width:e.width,top:r?void 0:e.bottom+4,bottom:r?window.innerHeight-e.top+4:void 0})},ref:d,style:i&&!a?{width:i}:void 0,title:o??f?.title,type:`button`,children:[a===void 0?(0,Y.jsx)(pa,{children:f?.label??``}):(0,Y.jsx)(ma,{children:a}),a===void 0&&(0,Y.jsx)(ha,{children:(0,Y.jsx)(Xn,{size:11})})]}),l&&(0,Yi.createPortal)((0,Y.jsx)(ga,{"aria-label":c(`options`),"data-select-menu":`true`,$menuZIndex:s,role:`listbox`,style:{bottom:l.bottom,left:l.left,minWidth:l.width,top:l.top},children:t.map(t=>(0,Y.jsxs)(_a,{$active:t.value===e,"aria-selected":t.value===e,onClick:()=>{n(t.value),u(null)},role:`option`,title:t.title,type:`button`,children:[(0,Y.jsx)(va,{children:t.label}),t.value===e&&(0,Y.jsx)(Mt,{size:11})]},t.value))}),document.body)]})}var fa=C.button`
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
`,pa=C.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ma=C.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-secondary);
`,ha=C.span`
    display: inline-flex;
    flex-shrink: 0;
    color: var(--text-muted);
    transform: rotate(90deg);
`,ga=C.div`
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
    ${Hn}
`,_a=C.button`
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
`,va=C.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ya=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],ba=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],xa=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],Sa=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],Ca=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function wa({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=O(),a=(0,W.useRef)(null),[o,s]=(0,W.useState)(e),[c,l]=(0,W.useState)(t),[u,d]=(0,W.useState)(`zip`),[f,p]=(0,W.useState)(`5`),[m,h]=(0,W.useState)(`default`),[g,_]=(0,W.useState)(`none`),[v,y]=(0,W.useState)(``),[b,x]=(0,W.useState)(`0`),[S,C]=(0,W.useState)(!1);(0,W.useEffect)(()=>{a.current?.focus(),a.current?.select();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),n()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[n]);let w=ya.find(e=>e.value===u)??ya[0],T=u===`zip`||u===`zipx`,E=g!==`none`,D=T||u===`7z`,k=u===`zip`||u===`7z`,A=async()=>{if(S||!c.trim()||!o||E&&v.length===0)return;C(!0);let e=r({directory:o,name:c.trim(),format:u,level:w.level?Number(f):0,method:T?m:null,encryption:D?g:`none`,password:E?v:void 0,splitSize:k?Number(b):0});n(),await e};return(0,Yi.createPortal)((0,Y.jsx)(Ta,{onPointerDown:e=>{e.target===e.currentTarget&&!S&&n()},children:(0,Y.jsxs)(Ea,{"aria-modal":`true`,role:`dialog`,children:[(0,Y.jsx)(Da,{children:i(`compress_to`)}),(0,Y.jsxs)(Oa,{children:[(0,Y.jsx)(ka,{children:i(`archive_name`)}),(0,Y.jsx)(Aa,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&A()}}),(0,Y.jsx)(ja,{children:w.extension})]}),(0,Y.jsxs)(Oa,{children:[(0,Y.jsx)(ka,{children:i(`format`)}),(0,Y.jsx)(da,{onChange:e=>d(e),options:ya.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),(0,Y.jsxs)(Oa,{children:[(0,Y.jsx)(ka,{children:i(`method`)}),(0,Y.jsx)(da,{disabled:!T,onChange:h,options:ba.map(e=>({...e,label:i(e.label)})),value:T?m:`default`,width:236,zIndex:3700})]}),(0,Y.jsxs)(Oa,{children:[(0,Y.jsx)(ka,{children:i(`encryption`)}),(0,Y.jsx)(da,{disabled:!D,onChange:e=>{_(e),e===`none`&&y(``)},options:xa.map(e=>({...e,label:i(e.label)})),value:D?g:`none`,width:236,zIndex:3700})]}),E&&(0,Y.jsxs)(Oa,{children:[(0,Y.jsx)(ka,{children:i(`password`)}),(0,Y.jsx)(Aa,{autoFocus:!0,onChange:e=>y(e.target.value),type:`password`,value:v})]}),(0,Y.jsxs)(Oa,{children:[(0,Y.jsx)(ka,{children:i(`split_volumes`)}),(0,Y.jsx)(da,{disabled:!k,onChange:x,options:Sa.map(e=>({...e,label:i(e.label)})),value:k?b:`0`,width:236,zIndex:3700})]}),(0,Y.jsxs)(Oa,{children:[(0,Y.jsx)(ka,{children:i(`compression_level`)}),(0,Y.jsx)(da,{disabled:!w.level,onChange:p,options:Ca.map(e=>({...e,label:i(e.label)})),value:w.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,Y.jsxs)(Oa,{$stack:!0,children:[(0,Y.jsx)(ka,{children:i(`destination`)}),(0,Y.jsxs)(Ma,{children:[(0,Y.jsx)(Na,{title:o,children:o}),(0,Y.jsx)(Fa,{disabled:S,onClick:()=>void Li(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,Y.jsxs)(Pa,{children:[(0,Y.jsx)(Fa,{disabled:S,onClick:n,type:`button`,children:i(`cancel`)}),(0,Y.jsx)(Ia,{disabled:S||!c.trim()||E&&v.length===0,onClick:()=>void A(),type:`button`,children:i(S?`compressing`:`compress`)})]})]})}),document.body)}var Ta=C.div`
    ${Pn}
    z-index: 3600;
    display: grid;
    place-items: center;
    padding: 24px;
`,Ea=C.div`
    width: min(490px, 100%);
    padding: 18px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${Kn}
`,Da=C.h2`
    margin: 0 0 18px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,Oa=C.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,ka=C.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,Aa=C.input`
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
`,ja=C.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,Ma=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,Na=C.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Pa=C.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 20px;
`,Fa=C.button`
    min-height: 32px;
    padding: 0 11px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-secondary);
    font: inherit;
    font-size: 11px;
    cursor: pointer;
    transition: border-color 130ms ease, color 130ms ease;

    &:hover:not(:disabled) {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }

    &:disabled {
        opacity: 0.5;
        cursor: default;
    }
`,Ia=C(Fa)`
    border-color: rgba(var(--accent-rgb), 0.45);
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--text-primary);
`;function La({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=O(),o=(0,W.useRef)(null);return(0,W.useEffect)(()=>{o.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),r()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[r]),(0,Yi.createPortal)((0,Y.jsx)(za,{onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,Y.jsxs)(Ba,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Y.jsx)(Va,{children:a(`the_program_is_running`)}),(0,Y.jsx)(Ha,{children:t}),(0,Y.jsx)(Ua,{children:e.map(e=>(0,Y.jsx)(Ra,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,Y.jsxs)(Za,{children:[(0,Y.jsx)(Qa,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,Y.jsx)(Qa,{$primary:!0,onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function Ra({program:e,title:t}){let n=Ie(e.path,!1,!0);return(0,Y.jsxs)(Wa,{title:e.path,children:[(0,Y.jsx)(Ga,{children:n?(0,Y.jsx)(Ka,{alt:``,src:n}):(0,Y.jsx)(qa,{})}),(0,Y.jsxs)(Ja,{children:[(0,Y.jsx)(Ya,{children:e.name}),(0,Y.jsx)(Xa,{children:t})]})]})}var za=C.div`
    ${Pn}
    z-index: 3600;
    display: grid;
    place-items: center;
    padding: 24px;
`,Ba=C.div`
    width: min(520px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${Kn}
`,Va=C.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,Ha=C.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Ua=C.div`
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
`,Wa=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,Ga=C.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,Ka=C.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,qa=C.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,Ja=C.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Ya=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Xa=C.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`,Za=C.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,Qa=C.button`
    min-width: 84px;
    padding: 7px 12px;
    border: 1px solid ${({$primary:e})=>e?`rgba(248, 113, 113, 0.5)`:`var(--border-color)`};
    border-radius: var(--radius-sm);
    background: ${({$primary:e})=>e?`rgba(248, 113, 113, 0.16)`:`var(--bg-input)`};
    color: ${({$primary:e})=>e?`#fca5a5`:`var(--text-secondary)`};
    font: inherit;
    font-size: 12px;
    cursor: pointer;
    transition: border-color 130ms ease, color 130ms ease;

    &:hover {
        border-color: ${({$primary:e})=>e?`rgba(248, 113, 113, 0.8)`:`var(--border-color-hover)`};
        color: ${({$primary:e})=>e?`#fecaca`:`var(--text-primary)`};
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: 1px;
    }
`,$a=new Set([`mp4`,`webm`,`mkv`,`mov`,`m4v`,`avi`,`wmv`,`ogv`]),eo=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),to=new Set([`png`,`jpg`,`jpeg`,`jfif`,`jpe`,`gif`,`webp`,`bmp`,`avif`,`ico`,`svg`,`apng`]),no=new Set([`tif`,`tiff`,`psd`,`psb`,`tga`,`dds`,`hdr`,`exr`,`pcx`,`dib`,`jxl`]),ro=new Set([...to,...no]),io=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig`.split(`.`));function ao({info:e,width:t,onWidth:n,open:r=!0,videoAudio:i,videoAutoplay:a,selectionNote:o,emptyNote:s}){let c=O(),[l,u]=(0,W.useState)(!1),[d,f]=(0,W.useState)(!1),[p,m]=(0,W.useState)(!1),[h,g]=(0,W.useState)(0),[_,v]=(0,W.useState)(0),[y,b]=(0,W.useState)(null),[x,S]=(0,W.useState)(!1),[C,w]=(0,W.useState)(!1),T=(0,W.useRef)(null),E=(0,W.useRef)(null),D=(0,W.useRef)(null),k=(0,W.useRef)(null),[A,ee]=(0,W.useState)(()=>{let e=Mi(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))}),te=r?e?.path??null:null,ne=be(te),re=e?oo(e.name):``,ie=!!e&&!e.isDirectory&&$a.has(re),ae=!!e&&!e.isDirectory&&eo.has(re),j=!!e&&!e.isDirectory&&ro.has(re),oe=!!e&&!e.isDirectory&&io.has(re),M=!!e&&!e.isDirectory&&re===`pdf`,se=Ue(ie?ne:null,512,e?.modified??0),ce=j&&to.has(re),le=Ue(j&&!ce?ne:null,1024,e?.modified??0),de=Se(ce?ne:null,e?.modified??0,re),fe=Se(ie||ae?ne:null,e?.modified??0,re),pe=je(M?ne:null,e?.modified??0),me=Ie(!ie&&!ae&&!j&&!oe&&!M?ne:null,e?.isDirectory??!1);if((0,W.useEffect)(()=>{u(!1),f(!1),m(!1),g(0),v(0),w(!1)},[te]),(0,W.useEffect)(()=>{if(!ne||!oe){b(null),S(!1);return}let e=!0;return S(!0),b(null),ue(ne).then(t=>{e&&(b(t),S(!1))},()=>{e&&(b({text:null,truncated:!1,error:c(`could_not_read_this_file`)}),S(!1))}),()=>{e=!1}},[ne,oe]),!e&&!s)return null;let N=e=>{D.current={x:e.clientX,width:E.current?.getBoundingClientRect().width??t},e.currentTarget.setPointerCapture(e.pointerId)},he=e=>{let t=D.current;t&&n(Math.max(220,t.width+t.x-e.clientX))},ge=e=>{D.current=null,e.currentTarget.releasePointerCapture(e.pointerId)},_e=e=>{k.current={y:e.clientY,height:A},e.currentTarget.setPointerCapture(e.pointerId)},P=e=>{let t=k.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);ee(n),Ni(`yafm.preview.media.height`,n)},ve=e=>{k.current=null,e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,Y.jsxs)(co,{$open:r,children:[r&&(0,Y.jsx)(lo,{onPointerDown:N,onPointerMove:he,onPointerUp:ge,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,Y.jsx)(uo,{$open:r,ref:E,style:{width:r?t:0},children:(0,Y.jsxs)(fo,{children:[(0,Y.jsx)(U,{size:56}),(0,Y.jsx)(`span`,{children:s})]})})]});let F=()=>{let e=T.current;e&&(e.paused?e.play().catch(()=>void 0):e.pause())};return(0,Y.jsxs)(co,{$open:r,children:[r&&(0,Y.jsx)(lo,{onPointerDown:N,onPointerMove:he,onPointerUp:ge,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,Y.jsxs)(uo,{$open:r,ref:E,style:{width:r?t:0},children:[(0,Y.jsx)(po,{style:{height:A},children:ie&&fe&&!l?(0,Y.jsxs)(ho,{onPointerEnter:()=>m(!0),onPointerLeave:()=>m(!1),children:[(0,Y.jsx)(`video`,{autoPlay:a,controls:!1,muted:!i,onClick:F,onDurationChange:e=>g(e.currentTarget.duration||0),onError:()=>u(!0),onLoadedMetadata:e=>{g(e.currentTarget.duration||0),v(e.currentTarget.currentTime)},onPause:()=>f(!1),onPlay:()=>f(!0),onTimeUpdate:e=>v(e.currentTarget.currentTime),playsInline:!0,poster:se??void 0,preload:`metadata`,ref:T,src:fe}),(0,Y.jsx)(go,{$visible:!d,onClick:F,title:c(`play`),type:`button`,children:(0,Y.jsx)(un,{size:28})}),(0,Y.jsxs)(_o,{$visible:p,onClick:e=>e.stopPropagation(),children:[(0,Y.jsxs)(vo,{children:[(0,Y.jsx)(`span`,{children:so(_)}),(0,Y.jsx)(`span`,{children:so(h)})]}),(0,Y.jsx)(yo,{"aria-label":c(`seek`),max:h||0,min:0,onChange:e=>{let t=T.current;if(!t)return;let n=Number(e.target.value);t.currentTime=n,v(n)},step:.1,type:`range`,value:Math.min(_,h||0)})]})]}):ae&&fe?(0,Y.jsx)(`audio`,{controls:!0,src:fe}):j&&(de??le)?(0,Y.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:de??le}):M&&pe&&!C?(0,Y.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>w(!0),src:pe}):M?(0,Y.jsx)(rn,{size:64}):oe?(0,Y.jsx)(bo,{children:x||!y?(0,Y.jsx)(So,{children:c(`loading`)}):y.error?(0,Y.jsx)(So,{children:y.error}):(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(xo,{children:y.text}),y.truncated&&(0,Y.jsx)(So,{children:c(`showing_the_first_256_kb`)})]})}):ie&&se?(0,Y.jsx)(`img`,{alt:``,src:se}):me?(0,Y.jsx)(`img`,{alt:``,src:me}):e.isDirectory?(0,Y.jsx)(U,{size:64}):(0,Y.jsx)(rn,{size:64})}),(0,Y.jsx)(mo,{onDoubleClick:()=>{ee(210),Ni(`yafm.preview.media.height`,210)},onPointerDown:_e,onPointerMove:P,onPointerUp:ve,title:c(`drag_to_resize_double_click_to_reset`)}),(0,Y.jsxs)(Co,{children:[(0,Y.jsx)(wo,{title:e.path,children:e.name}),o&&(0,Y.jsx)(To,{children:o}),(0,Y.jsx)(Eo,{children:e.fields.map(e=>(0,Y.jsxs)(Do,{children:[(0,Y.jsx)(Oo,{children:e.label}),(0,Y.jsx)(ko,{title:e.value,children:e.time===void 0?e.value:(0,Y.jsx)(Ti,{value:e.time})})]},e.label))})]})]})]})}function oo(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}function so(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var co=C.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
    /* The panel animates its width, so its floor has to travel with it: easing both over the same
       curve is what keeps the list from snapping a moment before the card has moved. */
    transition: min-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,lo=C.div`
    width: 7px;
    flex-shrink: 0;
    cursor: col-resize;
    /* The accent bar only exists while the pointer is on the handle, so it fades instead of
       appearing at once; the seam should swell into a grab target, not blink. */
    transition: background 130ms ease;

    &:hover {
        background: linear-gradient(
            to right,
            transparent 2px,
            rgba(var(--accent-rgb), 0.35) 2px,
            rgba(var(--accent-rgb), 0.35) 5px,
            transparent 5px
        );
    }
`,uo=C.aside`
    display: flex;
    flex-direction: column;
    flex-shrink: 1;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
    ${Tn}
    margin: ${({$open:e})=>e?`8px 8px 8px 0`:`0`};
    border-width: ${({$open:e})=>e?`1px`:`0`};
    font-family: var(--font-details), var(--font-cjk);
    transition: width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,fo=C.div`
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
`,po=C.div`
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
`,mo=C.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,ho=C.div`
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
`,go=C.button`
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
`,_o=C.div`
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
`,vo=C.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,yo=C.input`
    width: 100%;
    height: 12px;
    margin: 0;
    accent-color: var(--accent-primary);
    cursor: pointer;
`,bo=C.div`
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
    overflow: auto;
    padding: 10px 12px;
    background: rgba(var(--bg-rgb), 0.5);
`,xo=C.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,So=C.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,Co=C.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
`,wo=C.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,To=C.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,Eo=C.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,Do=C.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,Oo=C.span`
    color: var(--text-muted);
`,ko=C.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`,Ao=C.div`
    height: 6px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.35);
    }
`,jo=C.div`
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    min-height: 0;
    background: rgba(var(--bg-rgb), 0.42);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,Mo=C.div`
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
`,No=C.span`
    font-family: var(--font-mono);
    font-size: 9px;
`,Po=C.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    /* The window is placed by the grid itself; the browser must not move it a second time. */
    overflow-anchor: none;
    padding: 12px 14px 24px;
`,Fo=C.section`
    & + & {
        margin-top: 22px;
    }
`,Io=C.h3`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-muted);
`,Lo=C.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,Ro=C.span`
    flex: 1;
    height: 1px;
    background: linear-gradient(to right, var(--border-color), transparent);
`,zo=C.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(${({$size:e})=>e+42}px, 1fr));
    grid-auto-rows: ${({$size:e})=>e}px;
    gap: 10px;
    align-content: start;
`,Bo=C.div`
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
`,Vo=C.div`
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
`,Ho=C.span`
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
`,Uo=C.div`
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
`,Wo=C.span`
    width: 100%;
    overflow: hidden;
    color: ${({$broken:e})=>e?`#f87171`:`var(--text-secondary)`};
    text-align: left;
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`,Go=C.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`;function Ko(e){return Math.max(24,Math.min(e-56,160))}var qo=C.button`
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
`,Jo=C.span`
    width: 7px;
    height: 2px;
    border-radius: 1px;
    background: #fff;
`,Yo=C.div`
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
`,Xo=C.button`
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
`,Zo=[`quick`,`frequent`,`recent`,`home`,`drives`,`share`,`favorites`],Qo=[...Zo],$o={quick:`quick_access`,recent:`recent`,frequent:`frequent`,home:`home`,drives:`drives`,share:`shared`,favorites:`favorites`},es={folder:e=>(0,Y.jsx)(U,{size:e}),home:e=>(0,Y.jsx)(Ot,{size:e}),desktop:e=>(0,Y.jsx)(Yt,{size:e}),documents:e=>(0,Y.jsx)(Vt,{size:e}),downloads:e=>(0,Y.jsx)(Wt,{size:e}),pictures:e=>(0,Y.jsx)(wn,{size:e}),music:e=>(0,Y.jsx)(Un,{size:e}),videos:e=>(0,Y.jsx)(Rt,{size:e}),drive:e=>(0,Y.jsx)(Qt,{size:e}),image:e=>(0,Y.jsx)(Gn,{size:e}),video:e=>(0,Y.jsx)(Xt,{size:e}),audio:e=>(0,Y.jsx)(Jn,{size:e}),text:e=>(0,Y.jsx)(On,{size:e}),code:e=>(0,Y.jsx)(qt,{size:e}),clock:e=>(0,Y.jsx)(tn,{size:e}),star:e=>(0,Y.jsx)(It,{size:e}),file:e=>(0,Y.jsx)(rn,{size:e}),archive:e=>(0,Y.jsx)(Mn,{size:e}),pdf:e=>(0,Y.jsx)(Rn,{size:e}),executable:e=>(0,Y.jsx)(jt,{size:e}),font:e=>(0,Y.jsx)(zt,{size:e}),database:e=>(0,Y.jsx)(H,{size:e}),config:e=>(0,Y.jsx)(kn,{size:e}),spreadsheet:e=>(0,Y.jsx)(nn,{size:e}),presentation:e=>(0,Y.jsx)(tr,{size:e}),document:e=>(0,Y.jsx)(Lt,{size:e}),app:e=>(0,Y.jsx)(Ln,{size:e}),gear:e=>(0,Y.jsx)(zn,{size:e}),pin:e=>(0,Y.jsx)(Sn,{size:e}),trash:e=>(0,Y.jsx)(Kt,{size:e}),overview:e=>(0,Y.jsx)(gn,{size:e}),book:e=>(0,Y.jsx)(er,{size:e}),briefcase:e=>(0,Y.jsx)(pn,{size:e}),cloud:e=>(0,Y.jsx)(V,{size:e}),gamepad:e=>(0,Y.jsx)(Ut,{size:e}),camera:e=>(0,Y.jsx)(Qn,{size:e}),terminal:e=>(0,Y.jsx)(At,{size:e}),server:e=>(0,Y.jsx)(en,{size:e}),package:e=>(0,Y.jsx)(jn,{size:e}),globe:e=>(0,Y.jsx)(sn,{size:e}),heart:e=>(0,Y.jsx)(cn,{size:e}),share:e=>(0,Y.jsx)(en,{size:e}),favorites:e=>(0,Y.jsx)(cn,{size:e})};function ts(e){return e.startsWith(`folder:`)?`folder`:e.split(`:`)[0]}function ns(e){let t=e?.overviewPanels,n=e?.overviewHidden??[],r=[...new Set(t??Zo)].filter(e=>!n.includes(e)&&(e.startsWith(`folder:`)||Qo.some(t=>e===t||e.startsWith(`${t}:`)))),i=e?.overviewTitles??{},a=e?.overviewViews??{},o=e?.overviewIcons??{},s=e?.overviewPinned??[`quick`,`frequent`,`recent`,`drives`];return r.map(t=>{let n=ts(t);return{id:t,kind:n,path:n===`folder`?t.slice(7):void 0,places:n===`quick`&&t!==`quick`?e?.panelPlaces?.[t]??[]:void 0,title:i[t]??(n===`folder`?t.slice(7).split(/[\\/]/).filter(Boolean).pop()??t:n===`home`?`home`:`${$o[n]??n}${rs(t)}`),view:a[t]===`grid`?`grid`:a[t]===`list`?`list`:n===`quick`?`grid`:`list`,icon:o[t],pinned:s.includes(t)}})}function rs(e){let t=e.split(`:`);return t.length>1?` ${t[1]}`:``}function is({panel:e,size:t=16}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=Ve(n);if(r)return(0,Y.jsx)(`img`,{alt:``,src:r,style:{width:t,height:t,objectFit:`contain`}});let i=e.icon?es[e.icon]:void 0;if(i)return(0,Y.jsx)(Y.Fragment,{children:i(t)});switch(e.kind){case`quick`:return(0,Y.jsx)(U,{size:t});case`recent`:return(0,Y.jsx)(tn,{size:t});case`frequent`:return(0,Y.jsx)(It,{size:t});case`drives`:return(0,Y.jsx)(Qt,{size:t});case`home`:return(0,Y.jsx)(Ot,{size:t});case`share`:return(0,Y.jsx)(en,{size:t});case`favorites`:return(0,Y.jsx)(cn,{size:t});default:return(0,Y.jsx)(U,{size:t})}}function as({place:e,size:t=18}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=Ve(n);return r?(0,Y.jsx)(`img`,{alt:``,height:t,src:r,style:{objectFit:`contain`},width:t}):e.icon&&es[e.icon]?(0,Y.jsx)(Y.Fragment,{children:es[e.icon](t)}):(0,Y.jsx)(U,{size:t})}var os=`yafm.colors.saved`,ss=`yafm.colors.history`,cs=24,ls=16,us=0,ds=new Set;function fs(e){let t=(e??``).trim().replace(/^#/,``).toLowerCase();return!/^[0-9a-f]{3}$/.test(t)&&!/^[0-9a-f]{6}$/.test(t)?null:`#${t.length===3?[...t].map(e=>e+e).join(``):t}`}function ps(e,t){let n=Pi(e),r=new Set,i=[];for(let e of n??[]){let n=fs(e);if(n&&!r.has(n)&&(r.add(n),i.push(n),i.length>=t))break}return i}function ms(){return ps(os,cs)}function hs(){return ps(ss,ls)}function gs(){us+=1;for(let e of ds)e()}function _s(e){let t=fs(e);t&&(Fi(ss,[t,...hs().filter(e=>e!==t)].slice(0,ls)),gs())}function vs(e){let t=fs(e);t&&(Fi(os,[t,...ms().filter(e=>e!==t)].slice(0,cs)),gs())}function ys(e){let t=fs(e);t&&(Fi(os,ms().filter(e=>e!==t)),gs())}function bs(e){return ds.add(e),()=>{ds.delete(e)}}function xs(){let e=(0,W.useSyncExternalStore)(bs,()=>us);return(0,W.useMemo)(()=>({saved:ms(),history:hs()}),[e])}function Ss(e){let t=fs(e);return t?{r:Number.parseInt(t.slice(1,3),16),g:Number.parseInt(t.slice(3,5),16),b:Number.parseInt(t.slice(5,7),16)}:null}function Cs({r:e,g:t,b:n}){let r=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function ws({r:e,g:t,b:n}){let r=e/255,i=t/255,a=n/255,o=Math.max(r,i,a),s=o-Math.min(r,i,a),c=0;return s!==0&&(c=o===r?60*((i-a)/s%6):o===i?60*((a-r)/s+2):60*((r-i)/s+4)),c<0&&(c+=360),{h:c,s:o===0?0:s/o,v:o}}function Ts({h:e,s:t,v:n}){let r=n*t,i=e/60,a=r*(1-Math.abs(i%2-1)),o=n-r,s=0,c=0,l=0;return i<1?[s,c]=[r,a]:i<2?[s,c]=[a,r]:i<3?[c,l]=[r,a]:i<4?[c,l]=[a,r]:i<5?[s,l]=[a,r]:[s,l]=[r,a],{r:(s+o)*255,g:(c+o)*255,b:(l+o)*255}}function Es({value:e,onChange:t,disabled:n=!1,title:r,ariaLabel:i,variant:a=`dot`}){let o=O(),s=(0,W.useRef)(null),c=(0,W.useRef)(null),l=(0,W.useRef)(null),u=(0,W.useRef)(!1),d=(0,W.useRef)(!1),[f,p]=(0,W.useState)(!1),[m,h]=(0,W.useState)(null),g=Ss(e)??{r:0,g:0,b:0},[_,v]=(0,W.useState)(()=>ws(g)),[y,b]=(0,W.useState)(e),{saved:x,history:S}=xs(),C=Cs(Ts(_)),w=Ts(_),[T,E]=(0,W.useState)(()=>({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})),D=(0,W.useRef)(C);D.current=C;let k=(0,W.useCallback)(()=>{p(!1),d.current&&=(_s(D.current),!1)},[]),A=e=>{v(e);let n=Cs(Ts(e));b(n),d.current=!0,t(n)},ee=(e,t)=>{E(n=>({...n,[e]:t}));let n=Number(t);t.trim().length===0||!Number.isInteger(n)||n<0||n>255||A(ws({...w,[e]:n}))},te=e=>E(t=>({...t,[e]:String(Math.round(w[e]))}));(0,W.useEffect)(()=>{if(f)return;let t=Ss(e);t&&(v(ws(t)),b(e))},[e,f]),(0,W.useEffect)(()=>{E({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})},[C]),(0,W.useLayoutEffect)(()=>{if(!f||!s.current)return;let e=s.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.left,window.innerWidth-236-8)),n=e.bottom+6+322>window.innerHeight?Math.max(8,e.top-328):e.bottom+6;h({top:n,left:t})},[f]),(0,W.useEffect)(()=>{if(!f)return;let e=e=>{let t=e.target;c.current?.contains(t)||s.current?.contains(t)||k()},t=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),k())};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t,!0),window.addEventListener(`blur`,k),window.addEventListener(`resize`,k),document.addEventListener(`scroll`,k,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t,!0),window.removeEventListener(`blur`,k),window.removeEventListener(`resize`,k),document.removeEventListener(`scroll`,k,!0)}},[f,k]);let ne=()=>{if(n)return;if(f){k();return}let t=Ss(e);t&&(v(ws(t)),b(e)),p(!0)},re=e=>{let t=l.current?.getBoundingClientRect();if(!t)return;let n=Math.max(0,Math.min(1,(e.clientX-t.left)/t.width)),r=1-Math.max(0,Math.min(1,(e.clientY-t.top)/t.height));A({..._,s:n,v:r})},ie=e=>{let n=Ss(e);n&&(v(ws(n)),b(e),D.current=e,d.current=!1,t(e),_s(e),p(!1))},ae=fs(e)??C;return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(Ds,{$variant:a,"aria-label":i??r,disabled:n,onClick:ne,ref:s,title:r,type:`button`,children:(0,Y.jsx)(Os,{$color:ae})}),f&&m&&(0,Yi.createPortal)((0,Y.jsxs)(ks,{ref:c,style:{top:m.top,left:m.left},children:[(0,Y.jsx)(As,{$hue:_.h,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),u.current=!0,re(e)},onPointerMove:e=>{u.current&&re(e)},onPointerUp:e=>{u.current=!1,e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},ref:l,children:(0,Y.jsx)(js,{style:{left:`${_.s*100}%`,top:`${(1-_.v)*100}%`,background:ae}})}),(0,Y.jsx)(Ms,{"aria-label":o(`color`),max:359,min:0,onChange:e=>A({..._,h:Number(e.target.value)}),type:`range`,value:Math.round(_.h)}),(0,Y.jsxs)(Ns,{children:[(0,Y.jsx)(Ps,{"aria-label":o(`hex_color`),maxLength:7,onBlur:()=>b(C),onChange:e=>{let n=e.target.value;b(n);let r=fs(n),i=r?Ss(r):null;i&&(v(ws(i)),d.current=!0,t(r))},spellCheck:!1,value:y}),(0,Y.jsx)(zs,{onClick:()=>vs(C),title:o(`save_color`),type:`button`,children:(0,Y.jsx)(Yn,{size:11})})]}),(0,Y.jsx)(Fs,{children:[`r`,`g`,`b`].map(e=>(0,Y.jsxs)(Is,{children:[(0,Y.jsx)(Ls,{children:e.toUpperCase()}),(0,Y.jsx)(Rs,{"aria-label":e.toUpperCase(),inputMode:`numeric`,maxLength:3,onBlur:()=>te(e),onChange:t=>ee(e,t.target.value),value:T[e]})]},e))}),x.length>0&&(0,Y.jsxs)(Bs,{children:[(0,Y.jsx)(Vs,{children:o(`saved_colors`)}),(0,Y.jsx)(Hs,{children:x.map(e=>(0,Y.jsxs)(Us,{children:[(0,Y.jsx)(Ws,{$color:e,onClick:()=>ie(e),title:e,type:`button`}),(0,Y.jsx)(Gs,{onClick:t=>{t.stopPropagation(),ys(e)},title:o(`remove_saved_color`),type:`button`,children:(0,Y.jsx)(Dn,{size:8})})]},e))})]}),S.length>0&&(0,Y.jsxs)(Bs,{children:[(0,Y.jsx)(Vs,{children:o(`color_history`)}),(0,Y.jsx)(Hs,{children:S.map(e=>(0,Y.jsx)(Ws,{$color:e,onClick:()=>ie(e),title:e,type:`button`},e))})]})]}),document.body)]})}var Ds=C.button`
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
`,Os=C.span`
    width: 70%;
    height: 70%;
    border-radius: inherit;
    background: ${({$color:e})=>e};
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);
`,ks=C.div`
    position: fixed;
    z-index: 3600;
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 236px;
    padding: 8px;
    ${Bn}
    ${Kn}
`,As=C.div`
    position: relative;
    height: 132px;
    border-radius: var(--radius-sm);
    cursor: crosshair;
    touch-action: none;
    background:
        linear-gradient(to top, #000, transparent),
        linear-gradient(to right, #fff, hsl(${({$hue:e})=>e} 100% 50%));
`,js=C.span`
    position: absolute;
    width: 12px;
    height: 12px;
    margin: -6px 0 0 -6px;
    border: 2px solid #fff;
    border-radius: 50%;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
    pointer-events: none;
`,Ms=C.input`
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
`,Ns=C.div`
    display: flex;
    gap: 5px;
`,Ps=C.input`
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
`,Fs=C.div`
    display: flex;
    gap: 5px;
`,Is=C.label`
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
`,Ls=C.span`
    color: var(--text-muted);
    font-size: 9px;
`,Rs=C.input`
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
`,zs=C.button`    display: grid;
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
`,Bs=C.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,Vs=C.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,Hs=C.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
`,Us=C.div`
    position: relative;
`,Ws=C.button`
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
`,Gs=C.button`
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

    ${Us}:hover & {
        display: grid;
    }

    &:hover {
        color: var(--text-primary);
    }
`,Ks=`#64748b`;function qs(e){let t=e.replace(`#`,``);if(t.length!==6)return`#f9fafb`;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255>.62?`#0b0f19`:`#f9fafb`}function Js({x:e,y:t,tags:n,allTags:r,colors:i,onChange:a,onClose:o}){let s=O(),[c,l]=(0,W.useState)(``),[u,d]=(0,W.useState)(`#2dd4bf`),f=(0,W.useRef)(null);(0,W.useEffect)(()=>{let e=e=>{e.target?.closest(`[data-tag-menu]`)||o()},t=e=>{e.key===`Escape`&&o()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`blur`,o),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`blur`,o)}},[o]);let p=[...new Set([...r,...n])].sort((e,t)=>e.localeCompare(t)),m=e=>i[e]??`#64748b`,h=e=>{a(n.includes(e)?n.filter(t=>t!==e):[...n,e])},g=(e,t)=>{a(n,{...i,[e]:t})},_=()=>{let e=c.trim();e.length!==0&&(a(n.includes(e)?n:[...n,e],{...i,[e]:u}),l(``))},v=Math.max(8,Math.min(e,window.innerWidth-272)),y=Math.max(8,Math.min(t+8,window.innerHeight-320));return(0,Yi.createPortal)((0,Y.jsxs)(Ys,{"data-tag-menu":`true`,ref:f,style:{left:v,top:y},children:[(0,Y.jsxs)(Xs,{children:[(0,Y.jsx)(`span`,{children:s(`tags`)}),(0,Y.jsx)(Zs,{onClick:o,title:s(`close`),type:`button`,children:(0,Y.jsx)(Dn,{size:11})})]}),(0,Y.jsxs)(Qs,{children:[p.length===0&&(0,Y.jsx)(tc,{children:s(`no_tags_yet`)}),p.map(e=>{let t=m(e),r=n.includes(e);return(0,Y.jsxs)($s,{children:[(0,Y.jsx)(Es,{ariaLabel:s(`color_of_tag`,{tag:e}),title:s(`change_this_tag_s_color`),value:t,onChange:t=>g(e,t)}),(0,Y.jsxs)(ec,{$color:t,$ink:qs(t),$on:r,onClick:()=>h(e),type:`button`,children:[r&&(0,Y.jsx)(Mt,{size:11}),(0,Y.jsx)(`span`,{children:e})]})]},e)})]}),(0,Y.jsxs)(nc,{children:[(0,Y.jsx)(Es,{ariaLabel:s(`color_of_the_new_tag`),title:s(`color_of_the_new_tag`),value:u,onChange:d}),(0,Y.jsx)(`input`,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_())},placeholder:s(`new_tag`),spellCheck:!1,value:c}),(0,Y.jsx)(rc,{onClick:_,type:`button`,children:s(`add`)})]})]}),document.body)}var Ys=C.div`
    position: fixed;
    z-index: 80;
    width: 264px;
    padding: 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${Kn}
`,Xs=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 7px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-secondary);
`,Zs=C.button`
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
`,Qs=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    max-height: 200px;
    overflow-y: auto;
`,$s=C.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,ec=C.button`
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
`,tc=C.span`
    font-size: 11px;
    color: var(--text-muted);
`,nc=C.div`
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
`,rc=C.button`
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
`;function ic({path:e,name:t,isDirectory:n,size:r=18}){let i=Ie(e,n);return i?(0,Y.jsx)(`img`,{alt:``,height:r,src:i,style:{objectFit:`contain`},width:r}):n?(0,Y.jsx)(U,{size:r}):(0,Y.jsx)(gi,{name:hi(t),size:r})}var ac=`application/x-yafm-paths`,oc=[ac,`text/uri-list`];function sc(e){return e?.types.some(e=>oc.includes(e.toLowerCase()))??!1}function cc(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(ac);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(uc).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var lc=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function uc(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return lc?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function dc(e){return`file:///`+e.replace(/\\/g,`/`).split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`)}function fc(e,t,n=!0){e.dataTransfer.setData(ac,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(dc).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function pc({items:t,clipboardItems:n,clipboardMove:r,visible:i,position:a,currentDirectory:o,onPosition:s,onAdd:c,onRemove:l,onClear:u,onClose:d,onCopyToClipboard:f,onTransfer:p}){let m=O(),[h,g]=(0,W.useState)(()=>new Set),[_,v]=(0,W.useState)(!1),y=(0,W.useRef)(null),b=(0,W.useMemo)(()=>t.filter(e=>h.has(e.path)),[t,h]),x=(0,W.useMemo)(()=>n.filter(e=>h.has(e.path)),[n,h]),S=(0,W.useRef)(null);if((0,W.useEffect)(()=>{if(!i)return;let e=(e,t)=>{let n=S.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&sc(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=cc(t);n.length!==0&&(t.preventDefault(),c(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[i,c]),!i)return null;let C=new Set([...t,...n].map(e=>e.path)),w=C.size>0&&[...C].every(e=>h.has(e)),T=C.size,E=e=>{g(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},D=()=>{g(w?new Set:C)},k=e=>{y.current={x:e.clientX,y:e.clientY,left:a.x,top:a.y},e.currentTarget.setPointerCapture(e.pointerId),v(!0)},A=e=>{let t=y.current;t&&s({x:Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),y:Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y))})},ee=e=>{y.current&&(y.current=null,v(!1),e.currentTarget.releasePointerCapture(e.pointerId))},te=()=>{let e=b.map(e=>e.path);e.length!==0&&(l(e),g(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},ne=()=>{let e=b.map(e=>e.path);e.length!==0&&f(e)},re=()=>{let e=new Map;for(let t of b)e.set(t.path,!0);for(let t of x)e.has(t.path)||e.set(t.path,r);let t=[...e].filter(([,e])=>e).map(([e])=>e),n=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&p(t,o,!0),n.length>0&&p(n,o,!1),g(new Set)},ie=(t,n)=>{let r=h.has(t.path);return(0,Y.jsxs)(Tc,{$checked:r,draggable:!0,onClick:()=>E(t.path),onDragStart:e=>{fc(e,r&&h.size>0?[...new Set([...b,...x].map(e=>e.path))]:[t.path],n)},title:t.path,children:[(0,Y.jsx)(Ec,{$checked:r,onClick:e=>{e.stopPropagation(),E(t.path)},type:`button`,children:r&&(0,Y.jsx)(Mt,{size:8})}),(0,Y.jsx)(ic,{isDirectory:t.isDirectory,name:t.name,path:t.path,size:16}),(0,Y.jsxs)(Dc,{children:[(0,Y.jsx)(Oc,{children:t.name}),(0,Y.jsx)(kc,{children:e(t.path)})]})]},`${n?`tray`:`clipboard`}:${t.path}`)},ae=e=>{sc(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,Y.jsxs)(mc,{$dragging:_,"data-tray":`true`,ref:S,style:{left:a.x,top:a.y},onDragEnter:ae,onDragOver:ae,onDrop:e=>{let{paths:t}=cc(e);t.length>0&&(e.preventDefault(),c(t))},children:[(0,Y.jsxs)(hc,{onPointerDown:k,onPointerMove:A,onPointerUp:ee,children:[(0,Y.jsxs)(gc,{children:[(0,Y.jsx)(jn,{size:12}),m(`tray`),(0,Y.jsx)(_c,{children:T})]}),(0,Y.jsxs)(vc,{onPointerDown:e=>e.stopPropagation(),children:[(0,Y.jsx)(yc,{onClick:D,title:m(w?`select_none`:`select_all`),type:`button`,children:m(w?`none`:`all`)}),(0,Y.jsx)(yc,{onClick:u,title:m(`remove_everything_from_the_tray`),type:`button`,children:m(`clear`)}),(0,Y.jsx)(bc,{onClick:d,title:m(`hide_the_tray`),type:`button`,children:(0,Y.jsx)(Dn,{size:10})})]})]}),(0,Y.jsxs)(xc,{children:[(0,Y.jsxs)(Cc,{children:[m(`in_this_app`),(0,Y.jsx)(_c,{children:t.length})]}),t.length===0&&(0,Y.jsx)(Sc,{children:m(`drag_files_or_folders_here`)}),t.map(e=>ie(e,!0)),n.length>0&&(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsxs)(Cc,{$clipboard:!0,children:[m(`clipboard`),(0,Y.jsx)(_c,{children:n.length}),r&&(0,Y.jsx)(wc,{children:m(`cut`)})]}),n.map(e=>ie(e,r))]})]}),(0,Y.jsxs)(Ac,{children:[(0,Y.jsx)(jc,{$plain:!0,disabled:b.length===0,onClick:ne,title:m(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:m(`to_clipboard`)}),(0,Y.jsx)(jc,{disabled:h.size===0||!o,onClick:re,type:`button`,children:m(`move_here`)}),(0,Y.jsx)(jc,{$danger:!0,disabled:b.length===0,onClick:te,type:`button`,children:m(`remove`)})]})]})}var mc=C.div`
    position: fixed;
    z-index: 55;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${Bn}
    ${Kn}
    overflow: hidden;
    user-select: none;
    cursor: ${({$dragging:e})=>e?`grabbing`:`default`};
    transition: box-shadow 160ms ease;
`,hc=C.div`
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
`,gc=C.span`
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
`,_c=C.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 400;
`,vc=C.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,yc=C.button`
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
`,bc=C.button`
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
`,xc=C.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,Sc=C.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Cc=C.div`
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
`,wc=C.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,Tc=C.div`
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
`,Ec=C.button`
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
    transition: border-color 120ms ease, background 120ms ease;
`,Dc=C.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,Oc=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,kc=C.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ac=C.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,jc=C.button`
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
`,Mc=`yafm://share/`;function Nc(e){return e.toLowerCase().startsWith(Mc)}function Pc(e){if(!Nc(e))return null;let[t,n,...r]=e.slice(13).split(`/`);return!t||!n?null:{deviceId:decodeURIComponent(t),shareId:decodeURIComponent(n),path:r.map(decodeURIComponent).join(`/`)}}function Fc(e,t,n=``){let r=`${Mc}${encodeURIComponent(e)}/${encodeURIComponent(t)}`,i=n.split(`/`).filter(Boolean).map(encodeURIComponent).join(`/`);return i.length>0?`${r}/${i}`:r}function Ic(e,t){let n=Pc(e);if(!n)return null;let r=t[`${n.deviceId}/${n.shareId}`]?.share??n.shareId,i=n.path.split(`/`).filter(Boolean).join(`/`);return i.length>0?`${r}/${i}`:r}var Lc={shares:[],webRunning:!1,webPort:0,urls:[],preferredUrl:null,deviceId:``,deviceName:``,fingerprint:``};async function Rc(){return E.available?await E.request(`share.list`):Lc}async function zc(e,t){return E.available?await E.request(`share.add`,{path:e,mode:t}):Lc}async function Bc(e){return E.available?await E.request(`share.remove`,{id:e}):Lc}async function Vc(e,t){return E.available?await E.request(`share.mode`,{id:e,mode:t}):Lc}async function Hc(){return E.available?(await E.request(`share.peers`)).peers??[]:[]}async function Uc(){return E.available?(await E.request(`share.peers.refresh`)).peers??[]:[]}async function Wc(e,t){E.available&&await E.request(`share.pair.start`,{host:e,port:t})}async function Gc(e,t){E.available&&await E.request(`share.pair.respond`,{requestId:e,accept:t})}async function Kc(e,t){E.available&&await E.request(`share.port`,{mode:t,port:e})}async function qc(e,t=0){let n=Pc(e);if(!n||!E.available)throw Error(`This shared folder is only available in the desktop app.`);let r=await E.request(`share.browse`,{deviceId:n.deviceId,shareId:n.shareId,path:n.path,since:t});return{path:Fc(n.deviceId,n.shareId,r.path??n.path),parent:r.parent===null||r.parent===void 0?null:Fc(n.deviceId,n.shareId,r.parent),total:r.entries?.length??0,signature:r.signature??0,unchanged:r.unchanged??!1,entries:r.entries??[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}}}async function Jc(e){let t=Pc(e);if(!t||!E.available)throw Error(`This shared file is only available in the desktop app.`);let n=await E.request(`share.download`,{deviceId:t.deviceId,shareId:t.shareId,path:t.path});if(!n.localPath)throw Error(n.error??`The file could not be downloaded.`);return n.localPath}async function Yc(e){await de(await Jc(e))}async function Xc(){return E.available?await E.request(`share.certificate`):null}async function Zc(e,t){return await E.request(`share.certificate.import`,{path:e,password:t})}async function Qc(){return await E.request(`share.certificate.reset`)}async function $c(){return E.available?(await E.request(`share.devices.clear`)).devices??[]:[]}async function el(){return E.available?(await E.request(`share.devices.list`)).devices??[]:[]}async function tl(e,t,n){return E.available?(await E.request(`share.devices.set`,{id:e,state:t,permanent:n})).devices??[]:[]}async function nl(e){return E.available?(await E.request(`share.devices.remove`,{id:e})).devices??[]:[]}async function rl(){return E.available?(await E.request(`share.access.status`)).hasPassword:!1}async function il(e){return E.available?(await E.request(`share.access.password`,{password:e})).hasPassword:!1}var al=new Map,ol=new Set,sl=0;function cl(){sl+=1;for(let e of ol)e()}function ll(e,t){t?al.set(e,t):al.delete(e),cl()}function ul(e){return al.has(e)}function dl(e,t,n){al.get(e)?.(t,n)}function fl(e){return ol.add(e),()=>ol.delete(e)}function pl(){return sl}function ml(e){return(0,W.useSyncExternalStore)(fl,pl,pl),{available:ul(e),open:(t,n)=>dl(e,t,n)}}function hl(e){return[...al.keys()].filter(t=>t===e||t.startsWith(`${e}:`))}function gl(e){return(0,W.useSyncExternalStore)(fl,pl,pl),{available:hl(e).length>0,open:(t,n)=>{let r=hl(e).at(-1);r&&dl(r,t,n)}}}var _l=200,vl=3e3,yl=[{id:`type`,label:`type`,width:150},{id:`size`,label:`size`,width:100},{id:`modified`,label:`modified`,width:150},{id:`created`,label:`created`,width:150},{id:`items`,label:`items`,width:70},{id:`linkCount`,label:`links`,width:70},{id:`linkStatus`,label:`link`,width:90},{id:`tags`,label:`tags`,width:150}],bl=new Set,xl={},Sl=`yafm.columnWidths`,Cl=`yafm.reset-column-widths`,wl=64,Tl=720,El=160,Dl=190,Ol=120;function kl({listing:e,loading:t,error:r,find:i=Jr,view:a,showImages:o,imageStripHeight:s=Dl,onImageStripHeight:c,onSort:l,onSetTags:u,onOpen:f,onOpenFile:p,onSelectEntry:m,onOpenExternally:g,showCheckboxes:_=!0,openOnSingleClick:y=!1,shortcuts:x=Pr(),enableShortcuts:S=!0,refreshToken:C=0,onRefresh:w,onRename:T,onClipboardChanged:E,cutPaths:D=bl,onTransfer:k,onAddToTray:A,platform:ee,onAddFavorite:te,onRemoveFavorite:ne,favoritePaths:re,onExtractArchive:ie,onOpenAsArchive:ae,onAddToStartMenu:j,onPaste:oe,confirmDelete:M=!1,previewVideoAudio:se=!1,previewVideoAutoplay:ce=!1,showDetails:le=!0,onPreviewInfo:ue,onActivate:de,groupOf:fe,onGridScroll:pe,gridFooter:me,allowBackgroundMenu:N=!0,readOnly:he=!1,onSelectionChange:ge,onSelectionCountChange:_e,selectionMenuRequest:P,selectionMenuId:ve,singleSelect:F=!1,pendingRename:be=null,pendingRenameToken:xe=0,selectMatchesToken:Se=0,onLoadMore:Ce,onLoadRest:we,onEnsureComplete:Te,busyPaths:I=xl}){let L=O(),Ee=ui(),De=(0,W.useRef)(null),Oe=(0,W.useRef)(null),ke=(0,W.useRef)(null),Ae=(0,W.useRef)(0),R=(0,W.useRef)(null),je=(0,W.useRef)(null),Me=(0,W.useRef)(0),Ne=(0,W.useRef)(null),[Pe,Fe]=(0,W.useState)({top:0,height:640}),Ie=(0,W.useRef)(null),Le=(0,W.useRef)(null),Re=(0,W.useRef)(!1),ze=(0,W.useRef)(!1),Be=(0,W.useRef)(null),Ve=(0,W.useRef)(null),[Ue,We]=(0,W.useState)(null),[Ge,Ke]=(0,W.useState)(s),[qe,Je]=(0,W.useState)(_l),[z,Xe]=(0,W.useState)(()=>new Set),[Ze,Qe]=(0,W.useState)(()=>Pi(Sl)??{}),$e=(0,W.useRef)(z),et=(0,W.useRef)([]);$e.current=z,(0,W.useEffect)(()=>ge?.([...z]),[z,ge]),(0,W.useEffect)(()=>_e?.(z.size),[z,_e]),(0,W.useEffect)(()=>{let e=P;if(!e||e.token===rt.current)return;rt.current=e.token;let t=[...$e.current].filter(e=>!Mr(I,e));t.length!==0&&(nt({x:e.x,y:e.y,paths:t,background:!1}),ct().then(Tt,()=>Tt(!1)))},[I,P]);let[tt,nt]=(0,W.useState)(null),rt=(0,W.useRef)(0),[at,ot]=(0,W.useState)(null),[st,lt]=(0,W.useState)(null),[ut,pt]=(0,W.useState)(null),mt=(0,W.useRef)(ut);mt.current=ut;let ht=(0,W.useRef)(0),gt=(0,W.useRef)(de);gt.current=de;let[bt,St]=(0,W.useState)(()=>{let e=Mi(`yafm.preview.width`,320);return e>=220?e:320}),Ct=(0,W.useCallback)(e=>{St(e),Ni(`yafm.preview.width`,e)},[]),[wt,Tt]=(0,W.useState)(!1),Et=(0,W.useCallback)((e,t)=>{let n=[...$e.current];n.length!==0&&(nt({x:e,y:t,paths:n,background:!1}),ct().then(Tt,()=>Tt(!1)))},[]);(0,W.useEffect)(()=>{if(ve)return ll(ve,z.size>0?Et:null),()=>ll(ve,null)},[ve,z,Et]),(0,W.useEffect)(()=>{Xe(new Set),pt(null),nt(null),Le.current=null},[e?.path]),(0,W.useEffect)(()=>{Ke(s)},[s]),(0,W.useEffect)(()=>{Xe(new Set),pt(null),Le.current=null},[C]);let Ot=e=>{Ie.current={y:e.clientY,height:Ge},e.currentTarget.setPointerCapture(e.pointerId)},kt=e=>{let t=Ie.current;if(!t)return;let n=Math.max(Ol,Math.round(window.innerHeight*.7));Ke(Math.min(n,Math.max(Ol,t.height+t.y-e.clientY)))},At=e=>{Ie.current&&(Ie.current=null,e.currentTarget.releasePointerCapture(e.pointerId),c?.(Ge))},jt=()=>{Ke(Dl),c?.(Dl)},Nt=i.query.length>0,V=(0,W.useMemo)(()=>yl.filter(e=>a.columns?.includes(e.id)),[a.columns]),Pt=a.columns?.includes(`linkTarget`)??!1,Ft=(0,W.useCallback)(e=>Math.min(Tl,Math.max(wl,Ze[e.id]??e.width)),[Ze]),It=(0,W.useMemo)(()=>`minmax(160px, 1fr) ${V.map(e=>`${Ft(e)}px`).join(` `)}`.trim(),[V,Ft]),Lt=(0,W.useRef)(null),Rt=(0,W.useRef)(null),zt=()=>Math.floor(Rt.current?.getBoundingClientRect().width??El),Bt=e=>{let t=V[0];t&&(e.preventDefault(),e.stopPropagation(),Lt.current={left:{id:t.id,start:Ft(t)},startX:e.clientX,nameStart:zt()})},Vt=(e,t)=>{let n=V[t],r=V[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),Lt.current={left:{id:n.id,start:Ft(n)},right:{id:r.id,start:Ft(r)},startX:e.clientX,nameStart:0})},Ht=e=>Qe(t=>{let n={...t};return delete n[e],Fi(Sl,n),n});(0,W.useEffect)(()=>{let e=e=>{let t=Lt.current;if(!t)return;let n=e.clientX-t.startX;Qe(e=>{if(!t.right){let r=Math.max(0,t.nameStart-El),i=Math.min(Math.min(Tl,t.left.start+r),Math.max(wl,t.left.start-n));return e[t.left.id]===i?e:{...e,[t.left.id]:i}}let r=t.left.start+t.right.start,i=Math.min(Tl,Math.max(wl,t.left.start+n)),a=Math.min(Math.min(Tl,r-wl),Math.max(Math.max(wl,r-Tl),i));return{...e,[t.left.id]:a,[t.right.id]:r-a}})},t=()=>{Lt.current&&(Lt.current=null,Qe(e=>(Fi(Sl,e),e)))};return window.addEventListener(`pointermove`,e),window.addEventListener(`pointerup`,t),window.addEventListener(`pointercancel`,t),()=>{window.removeEventListener(`pointermove`,e),window.removeEventListener(`pointerup`,t),window.removeEventListener(`pointercancel`,t)}},[]),(0,W.useEffect)(()=>{let e=()=>Qe(()=>(Fi(Sl,{}),{}));return window.addEventListener(Cl,e),()=>window.removeEventListener(Cl,e)},[]);let Ut=(0,W.useMemo)(()=>({query:i?.query??``,matchCase:i?.matchCase??!1,regex:i?.regex??!1}),[i?.query,i?.matchCase,i?.regex]),Wt=i?.mode??`dim`,Gt=(0,W.useDeferredValue)(Ut),Kt=(0,W.useRef)(null),H=(0,W.useMemo)(()=>{if(!e)return[];let t=e.git?new Map(Object.entries(e.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,n=e.repositories?new Set(e.repositories):null,r=[e.path,e.signature,e.ordered??!1,e.tags,e.git,e.repositories,a.sort===`size`||a.sort===`items`?e.folderSizes:null,a.sort===`size`||a.sort===`items`?e.counts:null,Nt,Gt,Wt,Ee,a.sort,a.sortDescending,L,D],i=r=>{let i=r.isDirectory?di(Ee,r.fullPath):void 0,a=i?.name||r.name;return{entry:r,place:i,label:a,ranges:Nt?Yr(a,Gt):null,tags:e.tags[r.name]??[],git:t?.get(r.name.toLowerCase())??null,repository:r.isDirectory&&(n?.has(r.name)??!1),cut:D.has(r.fullPath)}},o=Kt.current,s=o!==null&&r.length===o.shape.length&&r.every((e,t)=>e===o.shape[t]),c=o!==null&&s&&o.entries.length<=e.entries.length&&(o.entries.length===0||o.entries[0]===e.entries[0]&&o.entries[o.entries.length-1]===e.entries[o.entries.length-1]),l=e.ordered&&(a.sort===`modified`||a.sort===`created`),u=Il(a,e,L),d;if(c&&o!==null){let t=[];for(let n=o.entries.length;n<e.entries.length;n++){let r=i(e.entries[n]);Nt&&Wt!==`dim`&&r.ranges===null||t.push(r)}d=l?t.length===0?o.rows:[...o.rows,...t]:t.length>4e3?Ll([...o.rows,...t],a,e,L):Rl(o.rows,t,u)}else{let t=e.entries.map(i).filter(e=>!Nt||Wt===`dim`||e.ranges!==null);d=l?t:Ll(t,a,e,L)}return Kt.current={shape:r,entries:e.entries,rows:d},d},[e?.entries,e?.tags,e?.path,e?.signature,e?.ordered,e?.git,a.sort===`size`||a.sort===`items`?e?.folderSizes:null,a.sort===`size`||a.sort===`items`?e?.counts:null,Nt,Gt,Wt,Ee,a.sort,a.sortDescending,L,D]);et.current=H,(0,W.useEffect)(()=>{Se!==0&&Xe(new Set(et.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[Se]);let qt=Math.max(40,a.iconSize+20),Jt=(Ce!==void 0||we!==void 0)&&!Nt?Math.max(H.length,e?.total??0):H.length,Yt=Math.min(Math.max(0,Math.floor(Pe.top/qt)-4),Jt),Xt=Math.min(Jt,Yt+Math.ceil(Pe.height/qt)+10),Zt=Math.min(Xt,H.length),Qt=(0,W.useMemo)(()=>H.slice(Math.min(Yt,H.length),Zt),[H,Yt,Zt]),$t=Math.max(0,Xt-Math.max(Yt,H.length));(0,W.useEffect)(()=>{H.length===0||Jt<=H.length||(Yt>=H.length?we?we():Ce?.():Xt>=H.length&&Ce?.())},[Ce,we,H.length,Jt,Yt,Xt]),(0,W.useEffect)(()=>{let e=je.current;if(!e||a.mode!==`list`)return;e.scrollTop=0,Fe({top:0,height:e.clientHeight});let t=()=>Fe(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[a.mode]),(0,W.useEffect)(()=>{Fe(e=>({...e,top:0})),je.current&&(je.current.scrollTop=0)},[e?.path]),(0,W.useEffect)(()=>{if(i.currentPath){if(a.mode===`list`){let e=H.findIndex(e=>e.entry.fullPath===i.currentPath),t=je.current;if(e<0||!t)return;let n=e*qt;(n<t.scrollTop||n+qt>t.scrollTop+t.clientHeight)&&(t.scrollTop=Math.max(0,n-t.clientHeight/2))}else De.current?.scrollIntoView({block:`nearest`})}},[i.currentPath,a.mode,H,qt]);let[en,tn]=(0,W.useState)({section:0,line:0}),[nn,rn]=(0,W.useState)({columns:0,header:44,gap:10,margin:22}),an=(0,W.useRef)(null),U=a.mode===`grid`,on=(0,W.useMemo)(()=>{if(!U)return[];if(!fe)return Vl(H,Bl);let e=[];for(let t of H){let n=fe(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,rows:[t]}):r.rows.push(t)}return e},[H,U,fe]);(0,W.useLayoutEffect)(()=>{let e=Be.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:nn.margin;rn(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,sn]=(0,W.useState)(0);(0,W.useEffect)(()=>{let e=Be.current;if(!e||a.mode!==`grid`)return;let t=new ResizeObserver(()=>sn(e=>e+1));return t.observe(e),()=>t.disconnect()},[a.mode]);let cn=(0,W.useMemo)(()=>{let e=a.gridSize,t=Math.max(1,nn.columns),{header:n,gap:r,margin:i}=nn,o=0;return{items:on.map((a,s)=>{let c=Math.ceil(a.rows.length/t),l=c===0?0:c*e+(c-1)*r,u={section:a,start:o,height:n+l};return o=u.start+u.height+(s===on.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:o}},[on,nn,a.gridSize]),ln=(0,W.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=cn;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(en.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.rows.length/t)),u=Math.min(Math.max(en.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.rows.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,rows:c.section.rows.slice(l,l+d),total:c.section.rows.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[cn,en]),un=(0,W.useRef)(null);(0,W.useLayoutEffect)(()=>{let e=Be.current,t=an.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=$l(cn,Math.max(0,r-e.clientHeight/2));tn(e=>e.section===i.section&&e.line===i.line?e:i)},[cn.columns,cn.tile,cn.header,cn.gap,cn.margin]),(0,W.useLayoutEffect)(()=>{let e=un.current,t=Be.current,n=an.current;if(un.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTop=Math.max(0,r+e.top-t.clientHeight/3)},[en]);let dn=(0,W.useRef)(0),fn=(0,W.useCallback)(e=>{dn.current===0&&(dn.current=requestAnimationFrame(()=>{dn.current=0;let t=an.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=ln;if(r<a-2||r+i*1.5>a+o){let e=$l(cn,Math.max(0,r-i));tn(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&Ce?.()}))},[cn,ln,Ce]);(0,W.useEffect)(()=>()=>{Me.current!==0&&cancelAnimationFrame(Me.current),dn.current!==0&&cancelAnimationFrame(dn.current)},[]);let pn=(0,W.useCallback)(e=>{for(let t=0;t<cn.items.length;t++){let r=cn.items[t].section.rows.findIndex(t=>n(t.entry.fullPath,e));if(r<0)continue;let i=Math.floor(r/cn.columns),a=cn.items[t].start+(i>0?cn.header+i*(cn.tile+cn.gap):0);return un.current={top:a},tn({section:t,line:i}),!0}return!1},[cn]);(0,W.useEffect)(()=>{let e=Oe.current;if(!e||e.length===0)return;let t=e.filter(e=>H.some(t=>n(t.entry.fullPath,e)));if(t.length===0)return;Oe.current=null;let r=t[0],i=H.findIndex(e=>n(e.entry.fullPath,r));Xe(new Set(t)),Le.current=r,a.mode===`list`&&je.current&&i>=0?je.current.scrollTop=Math.max(0,i*qt-je.current.clientHeight/2):pn(r)},[H,qt,a.mode,pn]),(0,W.useEffect)(()=>{un.current=null,tn({section:0,line:0}),Be.current&&(Be.current.scrollTop=0)},[e?.path]),(0,W.useEffect)(()=>{en.section<on.length||(un.current=null,tn({section:0,line:0}),Be.current&&(Be.current.scrollTop=0))},[on.length,en.section]),(0,W.useEffect)(()=>{i.currentPath&&a.mode===`grid`&&pn(i.currentPath)},[i.currentPath,pn,a.mode]);let mn=(0,W.useMemo)(()=>o?H.filter(e=>!e.entry.isDirectory&&oi(e.entry.name)):[],[H,o]),hn=mn.length,gn=(0,W.useMemo)(()=>mn.map(e=>e.entry.fullPath),[mn]),_n=(0,W.useMemo)(()=>mn.slice(0,qe),[mn,qe]),vn=(0,W.useMemo)(()=>o?Vl(_n,zl):[],[_n,o]),yn=(0,W.useMemo)(()=>vn.flatMap(e=>e.rows.map(e=>e.entry.fullPath)),[vn]),bn=gn.filter(e=>z.has(e)).length,xn=gn.length>0&&bn===gn.length,Sn=bn>0&&!xn;(0,W.useEffect)(()=>{Je(_l),ke.current=null,window.clearTimeout(Ae.current)},[e?.path]),(0,W.useEffect)(()=>{o&&a.mode===`list`||(Re.current=!1)},[o,a.mode]);let Cn=(0,W.useMemo)(()=>H.map(e=>e.entry.fullPath),[H]),wn=(0,W.useMemo)(()=>U?on.flatMap(e=>e.rows.map(e=>e.entry.fullPath)):Cn,[Cn,U,on]),Tn=H.length>0&&z.size>=H.length,En=z.size>0&&!Tn,Dn=!Te||Nt||(e?.entries.length??0)>=(e?.total??0),On=e=>{if(F)return;if(!Dn){ke.current=e,Te?.(),window.clearTimeout(Ae.current),Ae.current=window.setTimeout(()=>{ke.current&&(ke.current=null,Xe(new Set(et.current.map(e=>e.entry.fullPath))))},vl);return}let t=e===`rows`?Cn:gn;window.clearTimeout(Ae.current),ke.current=null,Xe(new Set(t)),Le.current=t[0]??null};(0,W.useEffect)(()=>{let e=ke.current;if(!e||!Dn)return;window.clearTimeout(Ae.current),ke.current=null;let t=e===`rows`?H.map(e=>e.entry.fullPath):gn;Xe(new Set(t)),Le.current=t[0]??null},[gn,H,Dn]);let kn=()=>{F||(Tn?In():On(`rows`))},An=(0,W.useCallback)((e,t)=>{F||e.length===0||(Xe(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(Le.current=e[0]??null))},[F]),jn=e?.path??``,Mn=(0,W.useCallback)((e,t)=>{if(F){Le.current=t,Xe(new Set([t]));return}let n=e.ctrlKey||e.metaKey;Xe(r=>{if(e.shiftKey&&Le.current!==null){let e=Cn.indexOf(Le.current),i=Cn.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(Cn[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),Le.current=t,e}return Le.current=t,new Set([t])})},[Cn,F]),Nn=(0,W.useCallback)((e,t)=>{ze.current=!1,Mn(e,t)},[Mn]),Pn=(0,W.useCallback)((e,t)=>{ze.current=!0,Mn(e,t)},[Mn]),Fn=(0,W.useCallback)(e=>{F?(Le.current=e,Xe(new Set([e]))):(Le.current=e,Xe(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[F]),In=(0,W.useCallback)(()=>{Le.current=null,ze.current=!1,ke.current=null,window.clearTimeout(Ae.current),Xe(new Set)},[]);(0,W.useEffect)(()=>{if(xe===0||!be||ht.current===xe||!e?.entries.some(e=>e.fullPath===be))return;ht.current=xe,Le.current=be,Xe(new Set([be])),pt({path:be,value:v(be)});let t=H.findIndex(e=>e.entry.fullPath===be),n=je.current;if(!(t<0||!n)){if(a.mode===`list`){let e=t*qt;n.scrollTop=Math.max(0,e-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(be)}"]`)?.scrollIntoView({block:`nearest`})})}},[je,e,be,xe,qt,H,a.mode]),(0,W.useEffect)(()=>{if(!ut)return;let e=H.findIndex(e=>e.entry.fullPath===ut.path),t=je.current;if(!(e<0||!t)){if(a.mode===`list`){let n=e*qt;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(ut.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[je,ut,qt,H,a.mode]);let Ln=(0,W.useCallback)(()=>nt(null),[]),Rn=(0,W.useCallback)((e,t)=>{Mr(I,e.fullPath)||(e.isDirectory?f(e.fullPath,Vr(t)):p?.(e.fullPath,Vr(t)))},[I,f,p]),zn=(0,W.useCallback)((e,t,n)=>{Mr(I,e.fullPath)||We({entry:e,x:t,y:n})},[I]),Bn=(0,W.useRef)(null),Vn=(0,W.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path,r=z.has(n)?[...z]:[n];r.some(e=>Mr(I,e))?e.preventDefault():fc(e,r)},[I,z]),Hn=(0,W.useCallback)(e=>{if(!sc(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);Bn.current=t?.dataset.directory===`true`?t.dataset.path??jn:jn,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[jn]),Un=(0,W.useCallback)(e=>{if(he)return;let{paths:t,move:n}=cc(e),r=Bn.current??jn;Bn.current=null,t.length!==0&&k&&(e.preventDefault(),k(t,r,!e.ctrlKey&&n))},[jn,k,he]),Wn=(0,W.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),he||Mr(I,t??jn)||!t&&!N||t&&Mr(I,t))return;let n=$e.current;t&&!n.has(t)&&Xe(new Set([t])),t&&(Le.current=t);let r=t?n.has(t)?[...n]:[t]:[];nt({x:e.clientX,y:e.clientY,paths:r,background:!t}),ct().then(Tt,()=>Tt(!1))},[N,I,jn]),Gn=(0,W.useCallback)(()=>w?.(),[w]),Kn=(e,t)=>{Le.current=e,Xe(new Set([e])),t&&pt({path:e,value:v(e)}),Gn()},qn=at&&(0,Y.jsx)(wa,{initialDirectory:jn,initialName:at.name,onCancel:()=>ot(null),onCompress:async e=>{let t=await vt(at.paths,e);return t.cancelled?!0:!t.ok||!t.path?(ye(t.error??L(`could_not_create_the_archive`)),!1):(Kn(t.path,!1),!0)}}),Jn=async(e,t=!1)=>{let n=e.filter(e=>!Mr(I,e));if(n.length===0)return;let r=t;if(e.some(Nc)){let t=[];for(let n of e)if(!Nc(n))t.push(n);else{if(et.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){ye(L(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await Jc(n))}catch(e){ye(e instanceof Error?e.message:L(`the_file_could_not_be_copied`));return}}n=t,r=!1}await xt(n,r)&&(Tt(!0),E?.())},Yn=async e=>{if(!e||Mr(I,e))return;let t=await Dt(e);t.cancelled||(t.ok?(Oe.current=t.created,Gn(),oe?.()):ye(L(`nothing_on_the_clipboard_could_be_pasted_here`)))},Xn=async(e,t=!1)=>{if(!jn)return;let n=e===null?await ft(jn,t):await _t(jn,e);!n.ok||n.path===null?ye(n.error??L(`could_not_create_the_item`)):(Le.current=n.path,Xe(new Set([n.path])),pt({path:n.path,value:v(n.path)}),Gn())},Zn=e=>{Mr(I,e.fullPath)||(Xe(new Set([e.fullPath])),Le.current=e.fullPath,pt({path:e.fullPath,value:e.name}))},Qn=(0,W.useCallback)(e=>pt(t=>t&&{...t,value:e}),[]),$n=(0,W.useCallback)(()=>pt(null),[]),er=(0,W.useCallback)(async()=>{let e=mt.current;if(pt(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=et.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name||Mr(I,e.path))return;let r=await B(e.path,t);r.ok?(In(),r.path&&T?.(e.path,r.path),Gn(),window.setTimeout(()=>Gn(),250)):ye(r.error??L(`could_not_rename_the_entry`))},[I,In,T,Gn,L]),tr=async(e,t=!1)=>{let n=e.filter(e=>!Mr(I,e));if(n.length===0||(t||M)&&!await nr(n,t))return;let r=t,i=await yt(n,r);if(!i.ok&&i.needsPermanent){if(!await nr(n,!0))return;r=!0,i=await yt(n,!0)}if(!i.ok&&i.needsRunningConfirm){if(!await rr(n,r,i.running??[],!1))return;i=await yt(n,r,!0)}if(!i.ok&&!i.needsRunningConfirm&&(i.running?.length??0)>0)await rr(n,r,i.running??[],!0);else if(i.ok)In(),Gn();else{if(i.cancelled){Gn();return}ye(i.error??L(r?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},nr=(0,W.useCallback)((e,t)=>new Promise(n=>lt({paths:e,permanent:t,resolve:n})),[]),rr=(0,W.useCallback)((e,t,n,r)=>new Promise(i=>lt({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),ir=(0,W.useCallback)(e=>{lt(t=>(t?.resolve(e),null))},[]),ar=(0,W.useCallback)(()=>ze.current&&Ve.current!==null,[]),or=(0,W.useCallback)(()=>ar()?yn:wn,[ar,yn,wn]),sr=(0,W.useCallback)(e=>{let t=ar(),n=t?Ve.current:a.mode===`grid`?Be.current:je.current;if(!n||!t&&a.mode===`list`&&(e===`left`||e===`right`))return;let r=or();if(r.length===0)return;let i=Le.current&&r.includes(Le.current)?Le.current:z.size===1?[...z][0]:null,o=[...n.querySelectorAll(`[data-path]`)],s=i?o.find(e=>e.dataset.path===i):void 0,c=i?r.indexOf(i):-1,l=e===`left`?-1:1,u;u=s?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:jl(o,s.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):o[0]?.dataset.path??r[0],u&&(Xe(new Set([u])),Le.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[or,z,ar,a.mode]);(0,W.useEffect)(()=>{if(!S||tt)return;let e=e=>{if(Kr(e.target))return;gt.current?.();let t=Hr(e),n=[...z],r=n.length===1?H.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),sr(t.slice(5));else if(t===`home`||t===`end`){let n=or();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];Xe(new Set([r])),Le.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else J(x,`copy`,t)&&i(()=>{n.length>0&&Jn(n)}),!he&&J(x,`duplicate`,t)&&i(()=>{n.length!==0&&jn&&Ye(n,jn,!1).then(e=>{e.ok&&(e.created.length>0&&Xe(new Set(e.created)),Gn())})}),J(x,`cut`,t)&&i(()=>{n.length>0&&Jn(n,!0)}),!he&&J(x,`paste`,t)&&i(()=>void Yn(jn)),!he&&J(x,`delete`,t)&&i(()=>{n.length>0&&tr(n)}),!he&&J(x,`deletePermanently`,t)&&i(()=>{n.length>0&&tr(n,!0)}),J(x,`selectAll`,t)&&i(()=>{On(Re.current&&o&&gn.length>0?`previews`:`rows`)}),J(x,`invertSelection`,t)&&i(()=>{Xe(new Set(Cn.filter(e=>!z.has(e)))),Le.current=Cn[0]??null}),!he&&J(x,`rename`,t)&&r&&i(()=>void Zn(r)),J(x,`open`,t)&&r&&!Mr(I,r.fullPath)&&i(()=>{r.isDirectory?f(r.fullPath):p?.(r.fullPath)}),!he&&J(x,`newFolder`,t)&&i(()=>void Xn(null)),!he&&J(x,`terminal`,t)&&i(()=>void dt(jn)),!he&&J(x,`properties`,t)&&i(()=>void it(n.length>0?n:jn?[jn]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[Cn,I,Jn,Xn,jn,S,tt,f,p,or,Yn,gn,he,tr,Zn,H,z,x,o,sr]);let cr=st?.running?(0,Y.jsx)(La,{confirmLabel:st.permanent?L(`delete`):L(`move`),message:st.blocked?L(`programs_are_using_target_close_them_and_try_again`,{programs:tu(st.programs),target:st.paths.length===1?L(`this_item`):L(`count_items`,{count:st.paths.length})}):L(`programs_are_using_target_continue`,{programs:tu(st.programs),target:st.paths.length===1?L(`this_item`):L(`count_items`,{count:st.paths.length})}),onCancel:()=>ir(!1),onConfirm:st.blocked?void 0:()=>ir(!0),programs:st.programs??[]}):st?(0,Y.jsx)(He,{confirmLabel:st.permanent?L(`delete`):L(`move`),danger:st.permanent,message:st.permanent?L(`permanently_delete_target_this_cannot_be_undone`,{target:st.paths.length===1?L(`this_item`):L(`count_items`,{count:st.paths.length})}):L(`move_target_to_the_recycle_bin`,{target:st.paths.length===1?L(`this_item`):L(`count_items`,{count:st.paths.length})}),onCancel:()=>ir(!1),onConfirm:()=>ir(!0),open:!0,title:st.permanent?L(`delete_permanently`):L(`move_to_the_recycle_bin`)}):null,G=(0,W.useMemo)(()=>{if(!e||z.size===0)return null;let t=Cn.find(e=>z.has(e));return t?H.find(e=>e.entry.fullPath===t)?.entry??null:null},[Cn,e,H,z]),lr=(0,W.useMemo)(()=>{if(!e)return null;let t=e.entries.reduce((t,n)=>t+(n.isDirectory?e.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=e.entries.length;return{name:v(e.path)||e.path,path:e.path,isDirectory:!0,size:t,modified:0,fields:[{label:L(`type`),value:L(`folder`)},{label:L(`location`),value:e.parent??`—`},{label:L(`path`),value:e.path},{label:L(`size`),value:h(t)},{label:L(`items`),value:b(L,n,`k_1_item`,`count_items`)},{label:L(`modified`),value:`—`},{label:L(`created`),value:`—`},{label:L(`attributes`),value:`—`}]}},[e,L]),ur=(0,W.useMemo)(()=>{if(!G||!e)return null;let t=G.isDirectory?e.folderSizes[G.name]:void 0,n=e.tags[G.name]??[],r=G.name.lastIndexOf(`.`),i=r>0&&r<G.name.length-1?G.name.slice(r+1).toUpperCase():`—`;return{name:G.name,path:G.fullPath,isDirectory:G.isDirectory,size:G.size,modified:G.modified,created:G.created,fields:[{label:L(`type`),value:vi(G.name,G.isDirectory,G.linkTarget,L)},...G.isDirectory&&e.repositories?.includes(G.name)?[{label:L(`git`),value:L(`git_repository`)}]:[],...G.isEncrypted?[{label:L(`encryption`),value:L(`password_required`)}]:[],{label:L(`extension`),value:G.isDirectory?`—`:i},{label:L(`location`),value:e.path},{label:L(`full_path`),value:G.fullPath},{label:L(`size`),value:G.isDirectory?t===void 0?`—`:h(t):h(G.size)},...G.isDirectory?[{label:L(`items`),value:`${e.counts[G.name]??`—`}`}]:[],{label:L(`modified`),value:d(G.modified),time:G.modified},{label:L(`created`),value:d(G.created),time:G.created},{label:L(`link_status`),value:G.linkTarget==null?G.linkCount>1?L(`hard_link`):`—`:G.linkValid?`ok`:L(`broken`)},...G.linkTarget?[{label:L(`target`),value:G.linkTarget}]:[],...G.linkCount>1?[{label:L(`links`),value:String(G.linkCount)}]:[],{label:L(`attributes`),value:[G.isHidden?L(`hidden`):``,G.isSystem?L(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:L(`tags`),value:n.join(`, `)}]:[]]}},[e,G,L]),dr=tt?.paths.length===1?tt.paths[0]:null,fr=dr?H.find(e=>e.entry.fullPath===dr)?.entry:void 0,pr=fr?{path:fr.fullPath,isDirectory:fr.isDirectory}:null,mr=(0,W.useMemo)(()=>{let e=new Map(H.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return(tt?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[tt,H]),hr=ur??lr,gr=(0,W.useRef)(ue);gr.current=ue,(0,W.useEffect)(()=>{gr.current?.(hr)},[ue,hr]);let _r=le&&hr&&(0,Y.jsx)(ao,{info:hr,onWidth:Ct,selectionNote:z.size>1?b(L,z.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:se,videoAutoplay:ce,width:bt});return r&&!e?(0,Y.jsx)(Zu,{children:(0,Y.jsx)($u,{children:r})}):!e&&!t?(0,Y.jsx)(Zu,{children:(0,Y.jsx)(Qu,{children:L(`nothing_selected`)})}):a.mode===`grid`?(0,Y.jsxs)(_u,{onPointerDown:de,children:[(0,Y.jsxs)(vu,{children:[(0,Y.jsxs)(Po,{ref:Be,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||In()},onContextMenu:e=>Wn(e),onDragOver:Hn,onDragStart:Vn,onDrop:Un,onScroll:e=>{let t=e.currentTarget;pe?.(t),fn(t)},children:[_&&H.length>0&&(0,Y.jsxs)(Yo,{children:[(0,Y.jsx)(qo,{$checked:!F&&Tn,$partial:!F&&En,"aria-label":L(Tn?`select_none`:`select_all`),disabled:F,onClick:e=>{e.stopPropagation(),kn()},title:L(Tn?`select_none`:`select_all`),type:`button`,children:Tn?(0,Y.jsx)(Mt,{size:10}):En?(0,Y.jsx)(Jo,{}):null}),(0,Y.jsx)(`span`,{children:L(Tn?`select_none`:`select_all`)})]}),t&&!e?(0,Y.jsx)(zo,{$size:a.gridSize,children:(0,Y.jsx)(ou,{size:a.gridSize})}):(0,Y.jsxs)(`div`,{ref:an,children:[(0,Y.jsx)(Su,{"aria-hidden":`true`,style:{height:ln.top}}),(0,Y.jsx)(cu,{busyPaths:I,counts:e?.counts,currentPath:Nt?i.currentPath:null,groups:ln.parts,gridSize:a.gridSize,innerRef:De,onContextMenu:Wn,onOpen:f,onOpenFile:p,onRenameCancel:$n,onRenameChange:Qn,onRenameCommit:er,onSelect:Nn,onToggle:Fn,onTogglePaths:F?void 0:An,openOnSingleClick:y,renaming:ut,searching:Nt,selected:z,showCheckboxes:_,showTarget:Pt}),(0,Y.jsx)(Su,{"aria-hidden":`true`,style:{height:Math.max(0,ln.total-ln.top-ln.height)}})]}),!t&&e&&H.length===0&&(0,Y.jsx)(Xu,{children:(0,Y.jsx)(Qu,{children:r??(Nt&&i.mode===`hide`?L(`no_entries_match_the_search`):L(`this_folder_is_empty`))})}),me]}),tt&&(0,Y.jsx)(ca,{canPaste:wt,directory:jn,platform:ee,allowCompression:!0,menu:tt,onAddToTray:A,onAddFavorite:te,onRemoveFavorite:ne,favoritePaths:re,onExtractArchive:ie,onOpenAsArchive:ae,onAddToStartMenu:j,onArchiveCreated:Kn,gitEntries:e?.git?.entries,onGitChanged:Gn,onClose:Ln,onCompressTo:(e,t)=>ot({paths:e,name:t}),onCopy:Jn,onCreateFile:e=>void Xn(e),onCreateFolder:e=>void Xn(null,e),onDelete:tr,onOpen:f,onOpenFile:p,onPaste:Yn,onRefresh:Gn,onRename:e=>{let t=H.find(t=>t.entry.fullPath===e)?.entry;t&&Zn(t)},shortcuts:x,target:pr,targets:mr}),qn,cr]}),_r]}):(0,Y.jsxs)(_u,{onPointerDown:de,children:[(0,Y.jsxs)(vu,{children:[(0,Y.jsxs)(yu,{onScroll:e=>{je.current&&je.current.scrollLeft!==e.currentTarget.scrollLeft&&(je.current.scrollLeft=e.currentTarget.scrollLeft)},ref:R,style:{gridTemplateColumns:It},children:[(0,Y.jsxs)(pu,{ref:Rt,children:[_&&(0,Y.jsx)(qo,{$checked:!F&&Tn,$partial:!F&&En,"aria-label":L(Tn?`select_none`:`select_all`),disabled:F,onClick:e=>{e.stopPropagation(),kn()},title:L(Tn?`select_none`:`select_all`),type:`button`,children:Tn?(0,Y.jsx)(Mt,{size:10}):En?(0,Y.jsx)(Jo,{}):null}),(0,Y.jsxs)(bu,{onClick:()=>l(`name`),type:`button`,children:[L(`name`),Al(a,`name`)]}),(0,Y.jsx)(hu,{"aria-label":L(`resize_column`),onDoubleClick:()=>V[0]&&Ht(V[0].id),onPointerDown:Bt,role:`separator`})]}),V.map((e,t)=>(0,Y.jsxs)(mu,{children:[(0,Y.jsxs)(bu,{onClick:()=>l(e.id),type:`button`,children:[L(e.label),Al(a,e.id)]}),t<V.length-1&&(0,Y.jsx)(hu,{"aria-label":L(`resize_column`),onDoubleClick:()=>Ht(e.id),onPointerDown:e=>Vt(e,t),role:`separator`})]},e.id))]}),(0,Y.jsxs)(xu,{onClick:e=>{e.target===e.currentTarget&&In()},onContextMenu:e=>Wn(e),onDragOver:Hn,onDragStart:Vn,onDrop:Un,onScroll:e=>{let t=e.currentTarget;R.current&&R.current.scrollLeft!==t.scrollLeft&&(R.current.scrollLeft=t.scrollLeft),Ne.current=t,Me.current===0&&(Me.current=requestAnimationFrame(()=>{Me.current=0;let e=Ne.current;e&&Fe(t=>t.top===e.scrollTop&&t.height===e.clientHeight?t:{top:e.scrollTop,height:e.clientHeight})}))},ref:je,children:[t&&!e?(0,Y.jsx)(iu,{template:It,columns:V.length}):(0,Y.jsxs)(Y.Fragment,{children:[Yt>0&&(0,Y.jsx)(`div`,{style:{height:Yt*qt}}),Qt.map(t=>{let n=t.entry.fullPath;return(0,Y.jsx)(uu,{busy:Mr(I,n),current:Nt&&n===i.currentPath,dim:Nt&&t.ranges===null,height:qt,iconSize:a.iconSize,innerRef:De,folderSizes:e.folderSizes,counts:e.counts,tagColors:e.tagColors,onContextMenu:Wn,onOpen:Rn,onRenameCancel:$n,onRenameChange:Qn,onRenameCommit:er,onSelect:Nn,onTagEdit:zn,onToggle:Fn,openOnSingleClick:y,renaming:ut?.path===n?{value:ut.value}:null,row:t,selected:z.has(n),showCheckboxes:_,showTarget:Pt,template:It,visible:V},n)}),$t>0&&Array.from({length:$t},(e,t)=>(0,Y.jsx)(au,{height:qt},`pending-${t}`)),Xt<Jt&&(0,Y.jsx)(`div`,{style:{height:(Jt-Xt)*qt}})]}),!t&&e&&H.length===0&&(0,Y.jsx)(Zu,{children:(0,Y.jsx)(Qu,{children:r??(Nt&&i.mode===`hide`?L(`no_entries_match_the_search`):L(`this_folder_is_empty`))})})]}),o&&mn.length>0&&(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(Ao,{onDoubleClick:jt,onPointerDown:Ot,onPointerMove:kt,onPointerUp:At,title:L(`drag_to_resize_double_click_to_reset`)}),(0,Y.jsxs)(jo,{onPointerEnter:()=>{Re.current=!0},onPointerLeave:()=>{Re.current=!1},style:{height:Ge},children:[(0,Y.jsxs)(Mo,{children:[_&&!F&&gn.length>0&&(0,Y.jsx)(qo,{$checked:xn,$partial:Sn,"aria-label":L(xn?`select_none`:`select_all`),disabled:F,onClick:e=>{e.stopPropagation(),xn?(ke.current=null,An(gn,!1)):On(`previews`)},title:L(xn?`select_none`:`select_all`),type:`button`,children:xn?(0,Y.jsx)(Mt,{size:10}):Sn?(0,Y.jsx)(Jo,{}):null}),L(`preview`),(0,Y.jsx)(No,{children:hn>qe?`${_n.length} / ${hn}`:hn})]}),(0,Y.jsx)(Po,{ref:Ve,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||In()},onContextMenu:e=>Wn(e),onScroll:e=>{let t=e.currentTarget;t.scrollLeft+t.clientWidth<t.scrollWidth-480||Je(e=>e<hn?Math.min(hn,e+_l):e)},children:(0,Y.jsx)(cu,{busyPaths:I,counts:e?.counts,currentPath:Nt?i.currentPath:null,groups:vn,gridSize:a.gridSize,onContextMenu:Wn,onOpen:f,onOpenFile:p,onSelect:Pn,onToggle:Fn,onTogglePaths:F?void 0:An,openOnSingleClick:y,searching:Nt,selected:z,showCheckboxes:_,showTarget:Pt})})]})]}),Ue&&e&&(0,Y.jsx)(Js,{allTags:e.allTags,colors:e.tagColors,onChange:(e,t)=>u?.(Ue.entry.name,e,t),onClose:()=>We(null),tags:e.tags[Ue.entry.name]??[],x:Ue.x,y:Ue.y}),tt&&(0,Y.jsx)(ca,{canPaste:wt,directory:jn,platform:ee,allowCompression:!0,menu:tt,onAddToTray:A,onAddFavorite:te,onRemoveFavorite:ne,favoritePaths:re,onExtractArchive:ie,onOpenAsArchive:ae,onAddToStartMenu:j,onArchiveCreated:Kn,gitEntries:e?.git?.entries,onGitChanged:Gn,onClose:Ln,onCompressTo:(e,t)=>ot({paths:e,name:t}),onCopy:Jn,onCreateFile:e=>void Xn(e),onCreateFolder:e=>void Xn(null,e),onDelete:tr,onOpen:f,onOpenExternally:g,onOpenFile:p,onSelectEntry:m,onPaste:Yn,onRefresh:Gn,onRename:e=>{let t=H.find(t=>t.entry.fullPath===e)?.entry;t&&Zn(t)},shortcuts:x,target:pr,targets:mr}),qn,cr]}),_r]})}function Al(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function jl(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}var Ml=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function Nl(e,t,n,r){switch(t.sort){case`type`:return vi(e.name,e.isDirectory,e.linkTarget,r);case`size`:return e.isDirectory?n.folderSizes[e.name]??0:e.size;case`modified`:return e.modified;case`created`:return e.created;case`items`:return e.isDirectory?n.counts[e.name]??-1:-1;case`linkCount`:return e.linkCount>1?e.linkCount:0;case`linkStatus`:return e.linkTarget==null?e.linkCount>1?2:3:+!e.linkValid;case`tags`:return(n.tags[e.name]??[]).join(`, `);default:return e.name}}function Pl(e,t){return e(t===`move`?`moving`:`deleting`)}function Fl(e,t){if(t===`move`)return e(`this_item_is_being_moved_and_cannot_be_used`);let n=e(t===`recycle`?`moving_to_the_recycle_bin`:`deleting_permanently`);return`${e(`this_item_is_being_deleted_and_cannot_be_used`)} ${n}`}function Il(e,t,n){return(r,i)=>{if(r.entry.isDirectory!==i.entry.isDirectory)return r.entry.isDirectory?-1:1;let a=Nl(r.entry,e,t,n),o=Nl(i.entry,e,t,n),s=typeof a==`number`&&typeof o==`number`?a-o:Ml.compare(String(a),String(o));return e.sortDescending?-s:s}}function Ll(e,t,n,r){let i=new Map(e.map(e=>[e,Nl(e.entry,t,n,r)]));return[...e].sort((e,n)=>{if(e.entry.isDirectory!==n.entry.isDirectory)return e.entry.isDirectory?-1:1;let r=i.get(e),a=i.get(n),o=typeof r==`number`&&typeof a==`number`?r-a:Ml.compare(String(r),String(a));return t.sortDescending?-o:o})}function Rl(e,t,n){if(t.length===0)return e;let r=[...t].sort(n),i=[...e];for(let e of r){let t=0,r=i.length;for(;t<r;){let a=t+r>>>1;n(i[a],e)<=0?t=a+1:r=a}i.splice(t,0,e)}return i}var zl=ri.map(({kind:e,label:t})=>({id:e,label:t,match:t=>!t.entry.isDirectory&&ai(t.entry.name)===e})),Bl=[{id:`folders`,label:`folders`,match:e=>e.entry.isDirectory},...zl.filter(e=>e.id===`image`||e.id===`video`),{id:`files`,label:`other_files`,match:()=>!0}];function Vl(e,t){let n=t.map(e=>({id:e.id,label:e.label,rows:[]}));for(let r of e){let e=t.findIndex(e=>e.match(r));e>=0&&n[e].rows.push(r)}return n.filter(e=>e.rows.length>0)}function Hl(e,t,n,r,i){switch(e){case`type`:return vi(t.name,t.isDirectory,t.linkTarget,i);case`size`:return nu(t,n);case`modified`:return d(t.modified);case`created`:return d(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function Ul(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function Wl(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(Ul(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function Gl(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function Kl(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function ql(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(Ul(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${Kl(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${Kl(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function Jl(e,t){return`${e(`git_changes_inside`)}\n${ql(e,t)}`}function Yl({name:e,ranges:t}){if(!t||t.length===0)return(0,Y.jsx)(Y.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,Y.jsx)(Yu,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,Y.jsx)(Y.Fragment,{children:n})}var Xl=new WeakMap,Zl=new Map;function Ql(e){let t=Zl.get(e);return t||(t=new IntersectionObserver(e=>{for(let n of e){if(!n.isIntersecting)continue;let e=Xl.get(n.target);Xl.delete(n.target),t?.unobserve(n.target),e?.()}},{rootMargin:e}),Zl.set(e,t)),t}function $l(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.rows.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function eu(e,t,n){let r=Ql(n);return Xl.set(e,t),r.observe(e),()=>{Xl.delete(e),r.unobserve(e)}}function tu(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function nu(e,t){if(!e.isDirectory)return h(e.size);let n=t[e.name];return n===void 0?`—`:h(n)}function ru({entry:e,size:t=18}){let n=O(),r=(0,W.useRef)(null),[i,a]=(0,W.useState)(!1);(0,W.useEffect)(()=>{if(i)return;let e=r.current;if(e){if(!(`IntersectionObserver`in window))a(!0);else return eu(e,()=>a(!0),`250px`)}},[i]);let o=Ie(i?e.fullPath:null,e.isDirectory,t>32),s=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,c=Ve(s);return(0,Y.jsxs)(du,{$size:t,ref:r,children:[e.iconSource?.startsWith(`icon:`)?(0,Y.jsx)(gi,{name:e.iconSource.slice(5),size:t}):c?(0,Y.jsx)(`img`,{alt:``,height:t,src:c,width:t}):o?(0,Y.jsx)(`img`,{alt:``,height:t,src:o,width:t}):e.isDirectory?(0,Y.jsx)(U,{size:t}):(0,Y.jsx)(gi,{name:hi(e.name),size:t}),e.isEncrypted&&(0,Y.jsx)(fu,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,Y.jsx)(fn,{size:Math.max(8,Math.round(t*.52))})})]})}function iu({template:e,columns:t}){return(0,Y.jsx)(Y.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,Y.jsxs)(Cu,{style:{gridTemplateColumns:e},children:[(0,Y.jsxs)(Du,{children:[(0,Y.jsx)(Tu,{style:{flexShrink:0,height:18,width:18}}),(0,Y.jsx)(Tu,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,Y.jsx)(Tu,{style:{width:t%2==0?44:92}},t))]},r))})}function au({height:e}){return(0,Y.jsxs)(wu,{style:{height:e},children:[(0,Y.jsx)(Tu,{style:{flexShrink:0,height:18,width:18}}),(0,Y.jsx)(Tu,{style:{width:`34%`}})]})}function ou({size:e}){return(0,Y.jsx)(Y.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,Y.jsxs)(Bo,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,Y.jsx)(Vo,{children:(0,Y.jsx)(Tu,{style:{height:e,width:e}})}),(0,Y.jsx)(Uo,{children:(0,Y.jsx)(Tu,{style:{height:9,width:`${t}%`}})})]},n))})}var su=(0,W.memo)(function({row:e,busy:t,current:n,dim:r,iconSize:i,itemCount:a,showTarget:o,innerRef:s,selected:c,showCheckboxes:l,openOnSingleClick:u,renaming:d,onRenameChange:f,onRenameCommit:p,onRenameCancel:m,onSelect:g,onToggle:_,onContextMenu:v,onOpen:y,onOpenFile:b}){let x=O(),S=ui(),C=!e.entry.isDirectory&&oi(e.entry.name),w=(0,W.useRef)(null),[T,E]=(0,W.useState)(!1);(0,W.useEffect)(()=>{if(!C||T)return;let e=w.current;if(e){if(!(`IntersectionObserver`in window))E(!0);else return eu(e,()=>E(!0),`400px`)}},[C,T]);let D=Ue(C&&T?e.entry.fullPath:null,192,e.entry.modified),[k,A]=(0,W.useState)(!1),ee=C&&D!==null&&!k,te=e.entry.fullPath,ne=n=>{t||(e.entry.isDirectory?y(te,Vr(n)):b?.(te,Vr(n)))};return(0,Y.jsxs)(Bo,{$busy:t!==null,$current:n,$dim:r,$image:ee,$selected:c,onClick:e=>{g(e,te),u&&ne(e)},onContextMenu:e=>v(e,te),onDoubleClick:e=>{u||ne(e)},ref:e=>{w.current=e,n&&s&&(s.current=e)},title:e.entry.name,"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":te,draggable:!d&&!t,children:[l&&(0,Y.jsx)(gu,{$checked:c,onClick:e=>{e.stopPropagation(),_(te)},onDoubleClick:e=>e.stopPropagation(),title:x(c?`deselect`:`select`),type:`button`,children:c&&(0,Y.jsx)(Mt,{size:10})}),(0,Y.jsxs)(Vo,{children:[ee?(0,Y.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>A(!0),src:D}):(0,Y.jsx)(Ho,{children:e.place&&S.useIcons?(0,Y.jsx)(as,{place:e.place,size:i}):(0,Y.jsx)(ru,{entry:e.entry,size:i})}),e.git&&(0,Y.jsx)(Lu,{code:e.git,mark:!0,title:e.entry.isDirectory?Jl(x,e.git):ql(x,e.git)}),e.repository&&(0,Y.jsx)(Nu,{title:x(`git_repository`),children:(0,Y.jsx)(Ht,{size:9})})]}),(0,Y.jsxs)(Uo,{children:[d?(0,Y.jsx)(lu,{onCancel:()=>m?.(),onChange:e=>f?.(e),onCommit:()=>p?.(),value:d.value}):(0,Y.jsx)(Wo,{$broken:e.entry.linkValid===!1,children:(0,Y.jsx)(Yl,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,Y.jsxs)(ku,{title:x(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,Y.jsx)(fn,{size:9}),x(`encrypted`)]}),t&&(0,Y.jsxs)(Au,{title:Fl(x,t),children:[(0,Y.jsx)(ju,{}),Pl(x,t)]}),e.cut&&(0,Y.jsxs)(Vu,{title:x(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,Y.jsx)(Gt,{size:9}),x(`cut`)]}),(0,Y.jsx)(Go,{children:e.entry.isDirectory?a===void 0?vi(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,x):x(`type_count_items`,{type:vi(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,x),count:a}):x(`type_size`,{type:vi(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,x),size:h(e.entry.size)})}),o&&e.entry.linkTarget&&(0,Y.jsxs)(Uu,{$block:!0,$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,Y.jsx)(Vn,{size:9}),(0,Y.jsx)(`span`,{children:e.entry.linkTarget})]})]})]})});function cu({busyPaths:e,groups:t,gridSize:n,counts:r,showTarget:i,searching:a,currentPath:o,innerRef:s,selected:c,showCheckboxes:l,openOnSingleClick:u,renaming:d,onSelect:f,onToggle:p,onTogglePaths:m,onContextMenu:h,onOpen:g,onOpenFile:_,onRenameChange:v,onRenameCommit:y,onRenameCancel:b}){let x=O();return(0,Y.jsx)(Y.Fragment,{children:t.map(t=>{let S=t.rows.map(e=>e.entry.fullPath),C=S.filter(e=>c.has(e)).length,w=S.length>0&&C===S.length,T=C>0&&!w,E=t.total!==void 0&&t.rows.length<t.total;return(0,Y.jsxs)(Fo,{children:[t.headerShown!==!1&&(0,Y.jsxs)(Io,{children:[l&&m&&!E&&S.length>0&&(0,Y.jsx)(qo,{$checked:w,$partial:T,"aria-label":x(w?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),m(S,!w)},title:x(w?`select_none`:`select_all`),type:`button`,children:w?(0,Y.jsx)(Mt,{size:10}):T?(0,Y.jsx)(Jo,{}):null}),x(t.label),(0,Y.jsx)(Lo,{children:t.total??t.rows.length}),(0,Y.jsx)(Ro,{})]}),(0,Y.jsx)(zo,{$size:n,children:t.rows.map(t=>(0,Y.jsx)(su,{busy:Mr(e,t.entry.fullPath),current:a&&t.entry.fullPath===o,dim:a&&t.ranges===null,iconSize:Ko(n),innerRef:s,itemCount:r?.[t.entry.name],onContextMenu:h,onOpen:g,onOpenFile:_,onSelect:f,onToggle:p,openOnSingleClick:u,onRenameCancel:b,onRenameChange:v,onRenameCommit:y,renaming:d?.path===t.entry.fullPath?d:null,row:t,selected:c.has(t.entry.fullPath),showCheckboxes:l,showTarget:i},t.entry.fullPath))})]},t.id)})})}function lu({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,W.useRef)(null);return(0,W.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,Y.jsx)(Hu,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var uu=(0,W.memo)(function({row:e,busy:t,current:n,dim:r,selected:i,showCheckboxes:a,showTarget:o,openOnSingleClick:s,iconSize:c,height:l,template:u,visible:d,folderSizes:f,counts:p,tagColors:m,innerRef:h,renaming:g,onSelect:_,onToggle:v,onContextMenu:y,onOpen:b,onTagEdit:x,onRenameChange:S,onRenameCommit:C,onRenameCancel:w}){let T=O(),E=ui(),D=e.entry.fullPath;return(0,Y.jsxs)(Eu,{$busy:t!==null,$current:n,$dim:r,$height:l,$hidden:e.entry.isHidden,$selected:i,onClick:n=>{_(n,D),s&&!t&&b(e.entry,n)},onContextMenu:e=>y(e,D),onDoubleClick:n=>{!s&&!t&&b(e.entry,n)},ref:n?h:void 0,style:{gridTemplateColumns:u},"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":D,draggable:!g&&!t,children:[(0,Y.jsxs)(Du,{children:[a&&(0,Y.jsx)(Xo,{$checked:i,onClick:e=>{e.stopPropagation(),v(D)},onDoubleClick:e=>e.stopPropagation(),title:T(i?`deselect`:`select`),type:`button`,children:i&&(0,Y.jsx)(Mt,{size:10})}),e.place&&E.useIcons?(0,Y.jsx)(du,{children:(0,Y.jsx)(as,{place:e.place,size:c})}):(0,Y.jsx)(ru,{entry:e.entry,size:c}),g?(0,Y.jsx)(lu,{onCancel:w,onChange:S,onCommit:C,value:g.value}):(0,Y.jsx)(Ou,{$broken:e.entry.linkValid===!1,title:e.entry.name,children:(0,Y.jsx)(Yl,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,Y.jsxs)(ku,{title:T(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,Y.jsx)(fn,{size:9}),T(`encrypted`)]}),t&&(0,Y.jsxs)(Au,{title:Fl(T,t),children:[(0,Y.jsx)(ju,{}),Pl(T,t)]}),e.git&&(0,Y.jsx)(Lu,{code:e.git,title:e.entry.isDirectory?Jl(T,e.git):ql(T,e.git)}),e.repository&&(0,Y.jsxs)(Mu,{title:T(`git_repository`),children:[(0,Y.jsx)(Ht,{size:9}),T(`git`)]}),e.cut&&(0,Y.jsxs)(Vu,{title:T(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,Y.jsx)(Gt,{size:9}),T(`cut`)]}),o&&e.entry.linkTarget&&(0,Y.jsxs)(Uu,{$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,Y.jsx)(Vn,{size:9}),(0,Y.jsx)(`span`,{children:e.entry.linkTarget})]})]}),d.map(t=>(0,Y.jsx)(Wu,{children:t.id===`tags`?(0,Y.jsx)(Gu,{onClick:t=>{t.stopPropagation(),x(e.entry,t.clientX,t.clientY)},title:T(`edit_tags`),type:`button`,children:e.tags.length>0?e.tags.map(e=>{let t=m?.[e]??`#64748b`;return(0,Y.jsx)(Ku,{$color:t,$ink:qs(t),children:e},e)}):(0,Y.jsx)(qu,{children:`+`})}):t.id===`linkStatus`&&e.entry.linkValid===!1?(0,Y.jsx)(Ju,{children:T(`broken`)}):t.id===`modified`?(0,Y.jsx)(Ti,{value:e.entry.modified}):t.id===`created`?(0,Y.jsx)(Ti,{value:e.entry.created}):Hl(t.id,e.entry,f,p,T)},t.id))]})}),du=C.span`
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
`,fu=C.span`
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
`,pu=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,mu=C.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,hu=C.span`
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
`,gu=C(Xo)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,_u=C.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,vu=C.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,yu=C.div`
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
`,bu=C.button`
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
    transition: color 120ms ease;

    &:hover {
        color: var(--text-primary);
    }
`,xu=C.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,Su=C.div`
    flex: none;
`,Cu=C.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,wu=C.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,Tu=C.span`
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
`,Eu=C.div`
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
    transition: background 110ms ease, border-color 110ms ease, opacity 110ms ease, color 110ms ease, box-shadow 110ms ease;

    &:hover {
        background: var(--bg-card-hover);
        border-color: var(--border-color);
        color: var(--text-primary);
    }
`,Du=C.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,Ou=C.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`,ku=C.span`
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
`,Au=C.span`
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
`,ju=C.span`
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
`,Mu=C.span`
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
`,Nu=C.span`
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
`;function Pu(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function Fu(e){return`color-mix(in srgb, ${Pu(e)} 62%, var(--text-primary))`}function Iu(e,t){return`color-mix(in srgb, ${Pu(e)} ${t}%, transparent)`}function Lu({code:e,title:t,mark:n=!1}){let r=n?Bu:zu;return(0,Y.jsx)(Ru,{$mark:n,title:t,children:Wl(e).map(t=>(0,Y.jsx)(r,{$tone:Gl(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var Ru=C.span`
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
`,zu=C.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Iu(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>Iu(e,12)};
    color: ${({$tone:e})=>Fu(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,Bu=C.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Iu(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>Iu(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>Fu(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,Vu=C.span`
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
`,Hu=C.input`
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
`,Uu=C.span`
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
`,Wu=C.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,Gu=C.button`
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
    transition: border-color 120ms ease, background 120ms ease;

    &:hover {
        border-color: var(--border-color);
        background: var(--bg-card-hover);
    }
`,Ku=C.span`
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
`,qu=C.span`
    color: var(--text-muted);
    font-size: 11px;
`,Ju=C.span`
    color: #fca5a5;
`,Yu=C.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,Xu=C.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,Zu=C.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,Qu=C.p`
    font-size: 13px;
    color: var(--text-muted);
`,$u=C.p`
    max-width: 620px;
    font-family: var(--font-mono);
    font-size: 12px;
    color: #fca5a5;
    text-align: center;
    word-break: break-word;
`,ed=50,td=160;function nd({git:e}){let t=O(),n=(0,W.useRef)(null),r=(0,W.useRef)(null),i=(0,W.useRef)(0),a=(0,W.useRef)(!1),[o,s]=(0,W.useState)(!1),[c,l]=(0,W.useState)(null),[u,d]=(0,W.useState)([]),[f,p]=(0,W.useState)(!1),[m,h]=(0,W.useState)(!1),[g,_]=(0,W.useState)(null),v=rd(e),y=e.detached?t(`git_detached`):e.branch||t(`git`),x=(0,W.useCallback)(async(e,n,r)=>{if(!r&&a.current)return;a.current=!0;let o=++i.current;h(!0),_(null);try{let t=await Bi(e,n,ed);if(o!==i.current)return;d(e=>r?t.commits:[...e,...t.commits]),p(t.hasMore)}catch(e){o===i.current&&_(e instanceof Error?e.message:t(`git_log_failed`))}finally{o===i.current&&(a.current=!1,h(!1))}},[t]),S=()=>{let t=n.current?.getBoundingClientRect();t&&(l({right:window.innerWidth-t.right,bottom:window.innerHeight-t.top+8}),s(!0),d([]),p(!1),a.current=!1,x(e.root,0,!0))},C=(0,W.useCallback)(()=>s(!1),[]),w=(0,W.useCallback)(()=>{f&&!a.current&&x(e.root,u.length,!1)},[u.length,e.root,f,x]);(0,W.useEffect)(()=>{if(!o)return;let e=e=>{let t=e.target;t instanceof Element&&(t.closest(`[data-git-panel]`)||t.closest(`[data-git-chip]`))||C()},t=e=>{e.key===`Escape`&&C()},n=()=>C();return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`resize`,n),window.addEventListener(`blur`,n),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`resize`,n),window.removeEventListener(`blur`,n)}},[o,C]),(0,W.useEffect)(()=>{s(!1)},[e.root]),(0,W.useEffect)(()=>{let e=r.current;o&&e&&f&&!m&&e.scrollHeight<=e.clientHeight+4&&w()},[o,u.length,f,m,w]);let T=v===`pending`?[e.ahead>0?t(`git_ahead`,{count:e.ahead}):``,e.behind>0?t(`git_behind`,{count:e.behind}):``].filter(Boolean).join(` · `):t(v===`synced`?`git_synced`:`git_no_upstream`);return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsxs)(ud,{$open:o,$state:v,"aria-expanded":o,"data-git-chip":!0,onClick:()=>o?C():S(),ref:n,title:[y,T,e.changed>0?b(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`):``,e.root].filter(Boolean).join(`
`),type:`button`,children:[(0,Y.jsx)(Ht,{size:11}),(0,Y.jsx)(dd,{children:y}),v===`synced`&&(0,Y.jsx)(pd,{$state:`synced`,title:t(`git_synced`),children:(0,Y.jsx)(Mt,{size:9})}),v===`pending`&&(0,Y.jsxs)(Y.Fragment,{children:[e.ahead>0&&(0,Y.jsxs)(pd,{$state:`pending`,children:[`↑`,e.ahead]}),e.behind>0&&(0,Y.jsxs)(pd,{$state:`pending`,children:[`↓`,e.behind]})]}),v===`local`&&(0,Y.jsx)(fd,{title:t(`git_no_upstream`)}),e.changed>0&&(0,Y.jsx)(md,{children:e.changed})]}),o&&c&&(0,Yi.createPortal)((0,Y.jsxs)(hd,{$bottom:c.bottom,$right:c.right,"aria-label":t(`git`),"data-git-panel":!0,role:`dialog`,children:[(0,Y.jsxs)(gd,{children:[(0,Y.jsxs)(_d,{children:[(0,Y.jsx)(Ht,{size:12}),t(`git`)]}),(0,Y.jsx)(vd,{"aria-label":t(`close`),onClick:C,title:t(`close`),type:`button`,children:(0,Y.jsx)(Dn,{size:10})})]}),(0,Y.jsx)(yd,{title:e.root,children:e.root}),(0,Y.jsxs)(bd,{children:[(0,Y.jsxs)(xd,{title:y,children:[(0,Y.jsx)(Ht,{size:10}),y]}),e.upstream&&(0,Y.jsxs)(Sd,{children:[`→ `,e.upstream]}),(0,Y.jsxs)(Cd,{$state:v,children:[v===`synced`&&(0,Y.jsx)(Mt,{size:9}),T]})]}),e.changed>0&&(0,Y.jsxs)(wd,{children:[(0,Y.jsx)(Td,{}),b(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`)]}),(0,Y.jsxs)(Ed,{children:[t(`commits`),u.length>0&&(0,Y.jsxs)(Dd,{children:[u.length,f?`+`:``]})]}),(0,Y.jsxs)(Od,{onScroll:e=>{let t=e.currentTarget;t.scrollTop+t.clientHeight>=t.scrollHeight-td&&w()},ref:r,children:[u.length===0&&!g&&(0,Y.jsx)(Rd,{children:t(m?`git_loading_commits`:`no_commits_yet`)}),u.map(e=>(0,Y.jsx)(ad,{commit:e},e.hash)),m&&u.length>0&&(0,Y.jsx)(Vd,{children:t(`git_loading_commits`)}),g&&(0,Y.jsxs)(zd,{children:[(0,Y.jsx)(`span`,{children:g}),(0,Y.jsx)(Bd,{onClick:()=>void x(e.root,u.length,u.length===0),type:`button`,children:t(`refresh`)})]})]})]}),document.body)]})}function rd(e){return e.upstream?e.ahead>0||e.behind>0?`pending`:`synced`:`local`}function id(e){return(e.refs??``).split(`,`).map(e=>e.trim()).filter(Boolean)}function ad({commit:e}){let t=id(e),n=t.slice(0,2);return(0,Y.jsxs)(kd,{children:[(0,Y.jsxs)(Ad,{children:[(0,Y.jsx)(jd,{title:e.hash,children:e.short}),(0,Y.jsx)(Md,{title:e.subject,children:e.subject})]}),(0,Y.jsxs)(Nd,{children:[(0,Y.jsx)(`span`,{children:e.author}),(0,Y.jsx)(Pd,{children:`·`}),(0,Y.jsx)(Ti,{value:Date.parse(e.date)}),n.length>0&&(0,Y.jsxs)(Fd,{children:[n.map(e=>(0,Y.jsx)(Id,{title:e,children:e},e)),t.length>n.length&&(0,Y.jsxs)(Ld,{children:[`+`,t.length-n.length]})]})]})]})}function od(e){return`color-mix(in srgb, ${e} 62%, var(--text-primary))`}function sd(e,t){return`color-mix(in srgb, ${e} ${t}%, transparent)`}var cd=`#58c982`,ld=`#e7b341`,ud=C.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: 280px;
    padding: 1px 8px;
    border: 1px solid ${({$state:e})=>e===`synced`?sd(cd,50):sd(ld,55)};
    border-radius: 999px;
    background: ${({$state:e})=>e===`synced`?sd(cd,10):sd(ld,12)};
    color: var(--text-secondary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    svg {
        flex-shrink: 0;
        color: ${({$state:e})=>od(e===`synced`?cd:ld)};
    }

    &:hover {
        border-color: ${({$state:e})=>e===`synced`?sd(cd,70):sd(ld,75)};
        color: var(--text-primary);
    }

    ${({$open:e})=>e&&`background: rgba(var(--accent-rgb), 0.16); border-color: var(--border-color-focus);`}
`,dd=C.span`
    overflow: hidden;
    max-width: 170px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,fd=C.span`
    width: 5px;
    height: 5px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${od(ld)};
`,pd=C.span`
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    color: ${({$state:e})=>od(e===`synced`?cd:ld)};
`,md=C.span`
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
`,hd=C.div`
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
    ${Bn}
    ${An}
`,gd=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-shrink: 0;
    padding: 10px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,_d=C.span`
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
`,vd=C.button`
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
`,yd=C.div`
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
`,bd=C.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
    flex-shrink: 0;
    padding: 8px 12px;
    border-bottom: 1px solid var(--border-color);
`,xd=C.span`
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
`,Sd=C.span`
    overflow: hidden;
    max-width: 150px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Cd=C.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-left: auto;
    padding: 1px 8px;
    border-radius: 999px;
    border: 1px solid ${({$state:e})=>e===`synced`?sd(cd,50):sd(ld,55)};
    background: ${({$state:e})=>e===`synced`?sd(cd,10):sd(ld,12)};
    color: ${({$state:e})=>od(e===`synced`?cd:ld)};
    font-size: 9.5px;
    font-weight: 600;
    white-space: nowrap;

    svg {
        flex-shrink: 0;
    }
`,wd=C.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    padding: 6px 12px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-size: 10px;
`,Td=C.span`
    width: 6px;
    height: 6px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);
`,Ed=C.div`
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
`,Dd=C.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--bg-rgb), 0.55);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8.5px;
    letter-spacing: 0;
`,Od=C.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 0 6px;
`,kd=C.div`
    padding: 6px 7px;
    border-radius: var(--radius-sm);
    transition: background 120ms ease;

    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,Ad=C.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,jd=C.span`
    flex-shrink: 0;
    padding: 0 4px;
    border: 1px solid rgba(var(--accent-rgb), 0.22);
    border-radius: 3px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    line-height: 15px;
`,Md=C.span`
    overflow: hidden;
    min-width: 0;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Nd=C.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 3px;
    min-width: 0;
    color: var(--text-muted);
    font-size: 9.5px;
    white-space: nowrap;
`,Pd=C.span`
    opacity: 0.6;
`,Fd=C.span`
    display: inline-flex;
    gap: 4px;
    overflow: hidden;
    margin-left: auto;
`,Id=C.span`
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
`,Ld=C.span`
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
`,Rd=C.p`
    margin: 0;
    padding: 22px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,zd=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 14px 12px;
    color: #f07171;
    font-size: 10.5px;
`,Bd=C.button`
    flex-shrink: 0;
    padding: 3px 8px;
    border: 1px solid rgba(240, 113, 113, 0.4);
    border-radius: var(--radius-sm);
    background: rgba(240, 113, 113, 0.10);
    color: #f07171;
    font: inherit;
    font-size: 9.5px;
    cursor: pointer;
    transition: background 120ms ease;

    &:hover {
        background: rgba(240, 113, 113, 0.18);
    }
`,Vd=C.div`
    padding: 9px 8px 12px;
    color: var(--text-muted);
    font-size: 9.5px;
    text-align: center;
`,Hd=1500,Ud=40;function Wd(e){let t=Math.max(e.lastIndexOf(`\\`),e.lastIndexOf(`/`));return t<0?{name:e,parent:``}:{name:e.slice(t+1)||e,parent:e.slice(0,t)}}function Gd(){let e=O(),t=(0,W.useRef)(null),[n,r]=(0,W.useState)(null),[i,a]=(0,W.useState)(!1),[o,s]=(0,W.useState)(null);(0,W.useEffect)(()=>{let e=!0,t=()=>L().then(t=>{e&&r(t)},()=>{e&&r(null)});t();let n=window.setInterval(t,Hd);return()=>{e=!1,window.clearInterval(n)}},[]);let c=n?.indexing??[],l=n?.encryption??[],u=n?.focused??[],d=n?.backlog??[],f=n?.running??[],p=n?.recent??[],m=u.length+d.length+f.length,h=c.length+l.length;(0,W.useEffect)(()=>{h===0&&a(!1)},[h]);let g=()=>{let e=t.current?.getBoundingClientRect();e&&(s({right:window.innerWidth-e.right,bottom:window.innerHeight-e.top+8}),a(!0))},_=(0,W.useCallback)(()=>a(!1),[]);return(0,W.useEffect)(()=>{if(!i)return;let e=e=>{let t=e.target;t instanceof Element&&(t.closest(`[data-background-panel]`)||t.closest(`[data-background-chip]`))||_()},t=e=>{e.key===`Escape`&&_()},n=()=>_();return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`resize`,n),window.addEventListener(`blur`,n),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`resize`,n),window.removeEventListener(`blur`,n)}},[i,_]),h===0?null:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsxs)(Yd,{$open:i,"aria-expanded":i,"data-background-chip":!0,onClick:()=>i?_():g(),ref:t,title:e(`background_tasks`),type:`button`,children:[(0,Y.jsx)(Xd,{$busy:f.length>0,children:(0,Y.jsx)(Pt,{size:11})}),(0,Y.jsx)(Zd,{children:h>9?`9+`:h})]}),i&&o&&(0,Yi.createPortal)((0,Y.jsxs)(Qd,{$bottom:o.bottom,$right:o.right,"aria-label":e(`background_tasks`),"data-background-panel":!0,role:`dialog`,children:[(0,Y.jsxs)($d,{children:[(0,Y.jsxs)(ef,{children:[(0,Y.jsx)(Pt,{size:12}),e(`background_tasks`)]}),(0,Y.jsx)(tf,{children:h}),(0,Y.jsx)(nf,{"aria-label":e(`close`),onClick:_,title:e(`close`),type:`button`,children:(0,Y.jsx)(Dn,{size:10})})]}),(0,Y.jsxs)(rf,{children:[(0,Y.jsx)(Kd,{busy:!0,glyph:(0,Y.jsx)(lf,{}),label:e(`walking_now`),paths:f,tone:`active`}),(0,Y.jsx)(Kd,{glyph:(0,Y.jsx)(U,{size:11}),label:e(`this_folder_queue`),paths:u}),(0,Y.jsx)(Kd,{glyph:(0,Y.jsx)(U,{size:11}),label:e(`other_folders_queue`),paths:d}),(0,Y.jsx)(Kd,{glyph:(0,Y.jsx)(Pt,{size:11}),label:e(`encryption`),paths:l}),m===0&&(0,Y.jsx)(Kd,{glyph:(0,Y.jsx)(tn,{size:11}),label:e(`just_finished_queue`),paths:p,tone:`muted`}),m===0&&p.length===0&&(0,Y.jsx)(mf,{children:e(`no_indexing_tasks_are_running`)})]})]}),document.body)]})}function Kd({label:e,paths:t,glyph:n,tone:r,busy:i=!1}){return t.length===0?null:(0,Y.jsxs)(af,{$tone:r,children:[(0,Y.jsxs)(of,{$tone:r,children:[(0,Y.jsx)(sf,{$tone:r,children:n}),e,(0,Y.jsx)(cf,{$tone:r,children:t.length})]}),t.slice(0,Ud).map(e=>(0,Y.jsx)(qd,{busy:i,path:e},e)),t.length>Ud&&(0,Y.jsxs)(pf,{children:[`+`,t.length-Ud]})]})}function qd({path:e,busy:t=!1}){let{name:n,parent:r}=Wd(e);return(0,Y.jsxs)(uf,{$busy:t,title:e,children:[(0,Y.jsx)(df,{children:n}),r&&(0,Y.jsx)(ff,{children:r})]})}var Jd=T`
    0%, 100% { opacity: 0.35; transform: scale(0.82); }
    50% { opacity: 1; transform: scale(1); }
`,Yd=C.button`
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
`,Xd=C.span`
    display: grid;
    place-items: center;
    opacity: ${({$busy:e})=>e?1:.85};

    svg {
        flex-shrink: 0;
    }
`,Zd=C.span`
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
`,Qd=C.div`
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
    ${Bn}
    ${An}
`,$d=C.div`
    display: flex;
    align-items: center;
    gap: 9px;
    flex-shrink: 0;
    padding: 10px 12px;
    border-bottom: 1px solid var(--border-color);
    background: linear-gradient(180deg, rgba(var(--accent-rgb), 0.10), rgba(var(--accent-rgb), 0.04));
`,ef=C.span`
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
`,tf=C.span`
    margin-left: auto;
    padding: 0 6px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 10px;
    font-weight: 700;
    line-height: 16px;
`,nf=C.button`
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
`,rf=C.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 10px;
`,af=C.section`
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
`,of=C.div`
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 0 2px 5px;
    color: ${({$tone:e})=>e===`active`?`var(--accent-primary)`:`var(--text-tertiary)`};
    font-size: 9.5px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
`,sf=C.span`
    display: grid;
    place-items: center;
    color: ${({$tone:e})=>e===`active`?`var(--accent-primary)`:`var(--text-muted)`};

    svg {
        flex-shrink: 0;
    }
`,cf=C.span`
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
`,lf=C.span`
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 8px rgba(var(--accent-rgb), 0.7);
    animation: ${Jd} 1.35s ease-in-out infinite;
`,uf=C.div`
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
`,df=C.span`
    flex-shrink: 0;
    max-width: 46%;
    overflow: hidden;
    font-weight: 500;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ff=C.span`
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,pf=C.span`
    padding: 3px 5px;
    color: var(--text-tertiary);
    font-family: var(--font-mono);
    font-size: 9.5px;
`,mf=C.p`
    padding: 14px 6px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,hf={},gf=!1,_f=new Set;function vf(e){hf=e;for(let e of _f)e()}async function yf(){let e=await Hc(),t={};for(let n of e)for(let e of n.shares)t[`${n.id}/${e.id}`]={device:n.name,share:e.name};vf(t)}function bf(){gf||(gf=!0,yf().catch(()=>void 0),E.on(e=>{e.type===`share.peers`&&yf().catch(()=>void 0)}))}function xf(e){return bf(),_f.add(e),()=>{_f.delete(e)}}var Sf=()=>hf;function Cf(){return(0,W.useSyncExternalStore)(xf,Sf)}var wf={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`,history:`history`},Tf=`yafm://`,Ef={overview:`home`,home:`home`,settings:`settings`,recycle:`recycle`,gallery:`gallery`,history:`history`};function Df(e){let t=e.toLowerCase();return t.startsWith(`yafm://`)&&!t.startsWith(`yafm://share/`)}function Of(e){return`${Tf}${e===`home`?`overview`:e}`}function kf(e){return Df(e)?Ef[e.slice(7).replace(/\/+$/,``).toLowerCase()]??null:null}function Af(e){let t=e.trim();if(t.length===0)return null;if(!Df(t))return t;let n=Ef[t.slice(7).replace(/\/+$/,``).toLowerCase()];return n?Of(n):null}function jf({location:e,size:t=13}){switch(kf(e)){case`home`:return(0,Y.jsx)(Ot,{size:t});case`settings`:return(0,Y.jsx)(zn,{size:t});case`recycle`:return(0,Y.jsx)(Kt,{size:t});case`gallery`:return(0,Y.jsx)(U,{size:t});default:return y(e)?(0,Y.jsx)(Mn,{size:t}):(0,Y.jsx)(U,{size:t})}}function Mf(e){let t=e.replace(/[\\/]+$/,``),n=Math.max(t.lastIndexOf(`\\`),t.lastIndexOf(`/`));return n>=0?t.slice(n+1):t}function Nf(){let e=O(),t=Cf();return n=>{let r=kf(n);return r?e(wf[r]):Ic(n,t)??Mf(n)}}var Pf=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBwUBAQEBAQEAAAAAAAAAAAAAAAEAAgMEEAEBAQEBAAAAAAAAAAAAAAAAERIBAhEBAQEBAQAAAAAAAAAAAAAAABEBEgL/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwDxxAmHhQpIJITECETAAiMajJRgw0UFLBNBhZpRNDQikijSDCKzgxpBiFZzqjSDCKygxpBiVZRRrFCqygRrFEayyEaxQqsYEbQsLVZQI2hYDWcUaQsTWaRGgQEqFRNAAoEqFAgkgUkkSChc2QFCoAEYMLNCDDc4MLNKMPDZI3SQY05w0LNZw3PJ4bnlM1nk2WmTZLNZQctsjlM1lkctcjlDpllZbZHKFYZHLbKiVY5WW2VkqschlvAiNYZCOiFyl0wyEb5DLTWawhY6Ml75TVYd4WN8liarCBG0L3garKBGkCJus4DSFiawiMoCQDRBoqGAEhNBjLFLBhoaJndJDQ8NzyWaSG55PzybnlM7pIaNMmymKzybnlrzybJZ3WfPJueWnPIxMVnk0aQYhus4aNIomaTI5PBiFJFDxRKkijSKIVnFGkUKrOKNIojWWQy2gRGschltAiNY5LlvAharn75LHRCxNZrn7wuXRC98lrPTm7wsdHfJe+U3mufvAjbvkIm6wgRtC94m6ygNIEDVZwIeBAaaGh4fnGHGs4bLTJueUzus8n55ac8mymN1nzyfnk/OGhZ3Sc8mjSGgZ3WcNzh4MLFLBhkgEGIUAFVUhCWqpGRaFKh0SjUoZEo1IyLVUTIKqkICkggQyRZwI1CIse8LG3eBFWqwyXvl0QsLVc/fJO+XT3yTvlN5rn75LHR3hcpuueFjfvkvfKarDvCxvCwN5rXJ8tOeTZc3nrPnk3PLTnDQs0mTQ0NEzSwYaCmSwySCSKUZEqpUNVSUvelRpQrPQaMXLWhWWg0oY10tMdBoxRvpaYaWlDy30tMNLSi5b6GsNDpRct6qw0PPQXLejWGjaQjajWOjaSjREo0A4BRBCBDJFnAjQIqc1lC5bQIms1z98ly6IWKt5rn75Ll0d4XIrWa2gw0FlwpYIiQCSqgEAoUwmoUnel70qH0Gmfel71qGNNF0z0XRh5a6L30y0Xvow8ttF0y0XTUMbaDTHS0oeWug0y0FMPLbS0x0qoY20tMNLSgjfRtOfQ6EUb6HTDS0ouXRo3PTm0bnoQcunRuenNo2hBy6NG059G0II6NGrn0aiCN6NY6NpkRoiU1CgqAIIFhwCJ3gRoCaooKqYwIUtLWooelpKHemGG70tJ3pa1DGmid6TvSUwxp30XTOlrUajTvovekpe9Mah6FZ0KYYehSUKTD0KShTDGlLSVBQ9VZ1VGNKqzqqUaUayqqUa0ayqoUbaNphRoXLfno2nPRoZjp0bnpzaNpDl089G05tG56Zg5dXPRuenLz0fnpkcunRq5+ejaEZjoo1hz0bnWRG1FlTVkQ6LRBhKWkpa7ZijSlpO9LWoYbvS96Wl71rMMNS0tLTGoaloUtMMHvS1FMMGhQAtQQRSlUgTS6CSQJIIEkikCSFAgoKBIwRpUFD0azGoRpRrKjQo2puemFGgR0c9G56c/OmoHLo56Pz05tG56ZjPLp56Pz05uejc9MwcunRtObno+hBy6OehrDno2mYzCUKWlr0Qw1LQBqGCAATEAgSHQSJgAKiRUKSKoaJEgQ8SVJAh4okzR4oCQDxRIgHgREoGiiJQMgioUCCSSQggRo0qCPRrMyEaUedZUaFG3On056asxmN9H56c9NoCOjno2nPz0NA5aoE9DIIUjAQgUCGJIAhkUWKGSRIoeIAkA8USIEaBEiRQ8CIkih4okzgRpAiNJAjSBEqzih4ojWcCNIEBZxQ8CAkA8BEoHgQEqGKBAhAEUCCNRpUEejSJCNaNZCFHckndySQlAkkkkkAQpAEKSBCkgQpAAMkioUiAGSBUYESwIdJEgQ6BZRRpAiLOBGkCAs4EaBAWcUaQIDWcCNIERZo8CAkiPABKjRQIooQgQgi+ikndwSQJCCRSSBIUCQggqFSgoFUIKCqpCgqSESpIUkkkkggSCSEAUBgSCBDIGlhY0AEkCNEDWUCNIERpIEPFBSzgRpFAWcCNIESpIoeKAs0eBEXYgoV3chRaFShwpaFKhlSVVKHqpKFSh6FLVUoaqkqqUPVSKoQ9Gs6NSh6qSqpRpVWdGpQ4s6qBGiJRoUMi0aAKBJGQIJJCCEQgCgFBFihkiSKHAEkCNEkzgRpFAWcUPFERoVFegDQQdSGhQRSqoJIaFBJDUCSVVBJDVQSA1UEENGlFIUkgNQCEI0qSNRpRCMNBBDRKI0CkABkkEKBBCkkgFIHEAgikkCkkU//2Q==`,Ff=`/assets/bloom-BpfZWiaG.mp4`,If=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBQcBAQEBAQEAAAAAAAAAAAAAAAABAgMEEAEBAQEBAQAAAAAAAAAAAAAAEQESAkERAQEBAQAAAAAAAAAAAAAAAAARAUH/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwD4lUhdHABSWIkk1ESQtZiJCmsxAEYMaiAoaGjUQhoaGjUQkGHg8tRGcGNOR5WIzijXkeViVjBjXkeVhWMGNeVCFYxRryuVisYo15DcIrFRrCxFJAjSFgpEeFiRQA0SRSoQZjSSSaqAUy0GCkipAkVkhTjGEkLUQBEY1EBQ0GNRCw0NDRrMZJDQ+YbPLUQkND55Ny1mMs+TctOT8tRGXI8teTcrEY8m5a8jyqMeR5bcjyQY8rltyPKjDlct+VysGHIcujkOQc/Icujku+RXPyEdHIckVzwsdELyiueBG+4XfJGmMCNYG4kXGUA8CMxrCAeBGdxoqFMxQAQZaBDFEVmIwY5xzCDmGhsxqISGzDQ2Y3mMlhobk/K5iEhs8tOT55bzEZZ5Pnlrnk3Kxlnyblpnk3Koz5Ny0hooz5HMaQYqE5XLSCozgw6EJFDpSEih0BIuTqCs+Q5ahFVlyHLaBAYcl5dELuCufkm+XTyXfKDm5LuOnfJN8jTm5LHRyTfKNMIEbb5LuMxWMBruBGdxqskcIzuNYRGgMbjSg5h4bPKRyJD55Pnk+eWoyzzybPLXPJs8tZiM88nzy0zybPK5iEzybPLTPJs8qhM8m5PBioXkYYWgoiiIkCqgotVUMiVVQ6J0qBxrOqg0qZ0aB0WqimBUQUCCgLCxoERWW4TlvAgrn3yTfLphd8iuXcLy6d8l3yzxXNvkkdO4TlNaxz8ljeF3yyrCBG24WM61jXk3LXkc8o5M88n5aZ5NGkJnk2eWmeTRQmYbMNBVCwRSokFDdUMiUvSjSlrPou+lRrQ6ZdF6UbdB0x6DoG/QdMOl0o26XTDoegjboenP0PQRv0PTn6HoI6Oh6c/RugdFGufo3QN6NYZ6P0K1FlRrKtEWjRVAhgQJCb5bQEVhvkvLeByiubfJN8unkm+UXHPvkm46eS8o1jaGhoaI5kh4hVAFBVBAtLWoh6FZ7pd9LBpvom+ib6JvpRr0TfTPfROlRrvovTLfRd9BG3RemNDpVjXpdMaFCNug6ZdBQjbpdMaqLG3S6Y1UI36XTCjTdI6Oh6c/Q9FHR0bPTn6HPQR056P05c9Gz0EdWejZ6c2ejdIOrNGufPRs9IropmGejVBqiUzKiEQopYEOCDLfJeW8LEaFAFajmYN0tJvpqDSk30TfRN9LBp0TpnvovSxGm+idM90taGm+ib6Z0tFadFrOhQh99FpKqENQpKqLD0KRVCGoUtVCGqpFRYeqkqCNKqRUI0qrOjUI16GsaNKRt0bPTCjmhHRno2enPTUI6c9Hz05c9Gz0hHXno+enJno+ekHX0bPTlz0fPSDppq5s9Hz0it6LGm6QaIlGsqy30XpnQ6d4wfou6z6LurA++ib6JS7qhqXdLS1SGpaBRYNLUAQaWoBYgSCAkkAQgKgEEEkkEgQCgQCgSVYKoJCGo0iKRpRrOjSkbUc1jRqUjo6HPTCmpUjoz0fPTmz0bPSEdWej56cuejZ6Qjrz0bPTlz0bPSDqz0frHLno3SDKl3S7pXpSGpaBVINBAqwAEAiAUBQMoBQh4oikgQ8UBnFGkCAQGkLEQoHigpIB0BEYGQqMEAEMBFSSZEkkVJIBVBIGo0glGlHNZUag3o1jRzSkdGejZ6c9NUHTno3Tm6NRIZJPUAhBQAMghUeKCwiPFBISKNIECEih4ogSBGkUUZxQ8UBnFGkCAzijSBEGcCNYEBlAjWBEGcCNIEQZwI0gIEA8CMhEeBEUqFMgJJFSSQSSSrBGlQQ9GkFKRpRrOqg7YMMnsIWKHQQkGGQQsUMoEKJgCAhSgBDIQsUMgLFDIQkUMhSRQ4QQkCNIEQZwI1gQGUUaQIgzgRpAjIygRrAiDKKNIEZGcBpAiKzUOEQJAaQIypEYIighSKApIJJIPURge0gJIEklEgVAUACGRaqqGRaqBgCoQUCAUCAUCQSSQSSAAhkhCwIcEISBDxIsZwsawIiM4EaQIis4EaQIyM4WNYEQZwI1gRlWcBpAiKQI0iiDOI8UFegiqvYCi0KIZUtCqHoUlCiHqZ1UQ9VZ1URpVWdGgeqkoUGlVZ1UGlGs6qDSolVBoqSqoNESqoHRaqimRaKApJAEKRSxQUgSKHSDOBGkCMqzijSBEGcCNIoKzgRpFEGcCNIog0oVaHx60GhSoBoUErKqoAA0KgEGqglBqoJEGqggFVAA0aUQGqgIDVQTIZUEBqOFNgoiAsqKAUBQCioQFFSSQQCCKkkgEUFIpYoKAIEMCD//2Q==`,Lf=`/assets/drift-BRBSQL2_.mp4`,Rf=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFoAAAMBAQEAAAAAAAAAAAAAAAEAAgMEBwEBAQEBAQAAAAAAAAAAAAAAAAECAwQQAQEBAQEAAAAAAAAAAAAAAAARARICEQEBAQEAAAAAAAAAAAAAAAAAEQES/8AAEQgA2AGAAwEiAAIRAAMRAP/aAAwDAQACEQMRAD8A8aAl5HpJJVCSRkklQkjFQCIiAVQxQCMGIJGKgwRMMXDFqoFcCFElcMKIK4YogrhgICNIYKzgNIEVUFUKCSJFAiRQIgikkikQKKJARoklBmSWXMkiqAJEQCJVCVQwAGKgwImDFQYURFRcGBEQYuDEqxnBjWGFOWcPLWGFWM4Y0hi0jOBGsMSkZcmNoEWkZQI1hi05YwxrA5KRlAjWBFpGUCNIECMy0gQqsyqGCpIlFAkigJKKSSKgiKOaREYIkYqDAiYMVmKhSIioqKgREVFxWeUqxnFZi4qJSIgxcHMKsRBi4MKvKIMXDCrEQxYxKsRDFwwpEQxcMCIgRpDFpyyh5awIU5ZQI1gRacsoEbQItTlhuBG24EKkYwI2iItIyhjSJi0jOA0gQqxANIkEgoEUCJBIqgxliJioqKgREGNIMFiIrlcVmJSIzFRcVEa5ZxUXBiVYmDFCLEwqIsASQhJIEkikkiEQIowwKNAww0RQgRRBEMWARnAjSFanLKJjWBFqcsYEbRMWnLGBG0TCpGMCNYEEjKBGkCKM4DSBBRiovkYxUiMxUXmKhV5RFRcGIsTBi4KLEwYJFhJIEkFgJTQqxFGooUiVdNZ01YlaUKzppErSmsqasK1o1lTSFa01nTUi1rRrKjSLWtLOjUjVWKKNRVEKIpCDRRYjcCNElIzgRpAi1OWUTG0CFTlhExvExacsYEbRO4tSNIMXBjCxMGKgwaiRgwgAgRBAKFVBCp3QqxKtNRU1qMbq6FRU1YzWlCs+grUStKFZ00iVdNZ0KsStKazppCtKNZU0hW1HpjRpFrWjWNNSLW9VWHQ9JFreqrDpVZjea2o1jVVI1mtc1TLpVZjeasUUUaqgIoBAigSrEQI0gQpGXIRrAi1IoSQICFWIQChViCmhU7rUZ3VVNTQrWYxujuhUboVrMZqqmpoVYzRoVNTutRldCpBYiqFTSRBpqSQVTUEgumoIq6NZiIujWdGkWtKqsqakVtRrHNVUjWa26VWFVWY1mt6qsKrpncazW+aqsM1WazG81tmqrHNVWY3mtSijWY1mrIGs60SJRYmgAV1jnVVNTQ3WoxR3U7oVNazGd0aFTU1rMY3VVNCg1ENTukFjJApaINSICQgIKkICAEBASEkgSBASBASBQUakoLGoEVdVWVGo01qqxo5rMVtV5rDNVWdxqt80axzVVncbzW+aqsM1VZjea3qqwqs9M7jVbUWVVWY3mooVNCu8cRoUAajJAKGtIUiCpAJKpAASqRIKhCJBRUiQWAkSCiETDFQwSIhUARJVACJKiJEkSEAiCEJJCCaBQVRqSiqqqgorWjWY1mK1qqxqs1I1W1VWNGsxvNb5qqwzVZrMaqgEHaJCBKkSRBSARhVIkqCBABRCJKgUiSoiRJUQiIYqESIhiwUiIVhBIiBGkCIkRCuAEQVGBEFUCCRMKgQiSoiQCIIsJJQEQKKoagQXRqBZaaVVZDUV0kQdHWEkqQCJCASQiSoFIBJEJJEAiQAiAhJIARIAAkSBCJFiQiwgkTAiyJEQIuEIzCNIYiRmDSJgRJijAiQVChAJIkJJRSICgRAUV2AS29BJAQkKCoopIggFKpRACIJCmhRIUgJSRFECAkCFEgQEgRRAigBEAJIoJhgkIkIshEQI0AIiBFwxEiIDSGBGZi4YEQVwEIkqhiEdFCppdHSjQCmiUTU0FSqCppEqqaimiVVNTQqpV01FCiVdNRTQq6amhQrShU0iVdNRRFqqKKahV0UUi1ZSNQokKRaIgUUSBRRJIEkooQSSgQwSlEwxRCJhURYkxRCJpoF0ZIEqyaFICGhSVQCSIQJEJpBQaaBEEkBBICgRAgJARaNGpEXBopUijSAookBRRopFFwSSNEQFFwiA4ypIkAMEigRKKBEg/9k=`,zf=`/assets/ember-CtSz0YxR.mp4`,Bf=[{name:`blue`,accent:`#3b82f6`,secondary:`#6366f1`},{name:`indigo`,accent:`#6366f1`,secondary:`#8b5cf6`},{name:`violet`,accent:`#8b5cf6`,secondary:`#d946ef`},{name:`teal`,accent:`#14b8a6`,secondary:`#0ea5e9`},{name:`green`,accent:`#22c55e`,secondary:`#14b8a6`},{name:`amber`,accent:`#f59e0b`,secondary:`#f97316`},{name:`rose`,accent:`#f43f5e`,secondary:`#ec4899`},{name:`slate`,accent:`#64748b`,secondary:`#94a3b8`}],Vf=[{id:`aurora`,name:`aurora`},{id:`dunes`,name:`dunes`},{id:`tide`,name:`tide`}],Hf=[{id:`builtin:video:drift`,name:`drift`,url:Lf,poster:If},{id:`builtin:video:ember`,name:`ember`,url:zf,poster:Rf},{id:`builtin:video:bloom`,name:`bloom`,url:Ff,poster:Pf}],Uf=Vf.map(e=>({...e,variants:Bf.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:Yf(Xf(e.id,t,!1)),lightUrl:Yf(Xf(e.id,t,!0))}))})),Wf=[{id:`ridgeline`,name:`ridgeline`},{id:`skyline`,name:`skyline`},{id:`orbit`,name:`orbit`}].flatMap(e=>Bf.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:Yf(Zf(e.id,t,!1)),lightUrl:Yf(Zf(e.id,t,!0))}))),Gf=new Map([...Uf.flatMap(e=>e.variants),...Wf].map(e=>[e.id,e])),Kf=new Map(Hf.map(e=>[e.id,e]));function qf(e,t=`dark`){if(Kf.has(e))return Kf.get(e).url;let n=Gf.get(e)??Gf.get(`builtin:${e.split(`:`)[1]??``}:indigo`);return n?t===`light`?n.lightUrl:n.url:null}function Jf(e){return Kf.has(e)}function Yf(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}function Xf(e,t,n){return e===`dunes`?rp(t,n):e===`tide`?ip(t,n):np(t,n)}function Zf(e,t,n){return e===`skyline`?$f(t,n):e===`orbit`?ep(t,n):Qf(t,n)}function Qf({accent:e,secondary:t},n){let r=$(t,n?`#e8eefc`:`#05070f`,n?.9:.86),i=$(e,n?`#f6f8ff`:`#0b1020`,n?.84:.72),a=$(t,n?`#dbe3f0`:`#0a0f1d`,n?.55:.66),o=$(e,n?`#c3cfdf`:`#060a14`,n?.6:.74),s=n?`#e9eefb`:`#05070d`,c=$(e,n?`#a9b8cc`:`#03050a`,n?.62:.9);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function $f({accent:e,secondary:t},n){let r=$(t,n?`#e9eefc`:`#07040d`,n?.9:.84),i=$(e,n?`#f4f6ff`:`#100716`,n?.82:.7),a=$(e,n?`#b7c4d6`:`#08050e`,n?.7:.82),o=$(t,n?`#c9d3e2`:`#0b0613`,n?.66:.78),s=[[60,560,110],[190,470,90],[300,620,130],[450,390,100],[570,510,120],[710,330,110],[840,580,150],[1010,450,90],[1120,360,120],[1260,540,110],[1390,420,100],[1510,590,150],[1680,460,120],[1820,520,100]].map(([t,n,r],i)=>`<rect x="${t}" y="${n}" width="${r}" height="${1080-n}" fill="${i%2?a:o}" opacity="0.92"/>`+Array.from({length:5},(a,o)=>`<rect x="${t+14}" y="${n+24+o*34}" width="${Math.max(8,r-28)}" height="9" fill="${e}" opacity="${.16+i%3*.05}"/>`).join(``)).join(``);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function ep({accent:e,secondary:t},n){let r=$(e,n?`#eef3ff`:`#03050d`,n?.88:.9),i=$(t,n?`#f8faff`:`#05030c`,n?.9:.94),a=$(t,e,.35),o=Array.from({length:90},(e,t)=>`<circle cx="${(t*197+83)%1920}" cy="${(t*311+149)%1080}" r="${t%9==0?2.4:1.2}" fill="${n?`#64748b`:`#ffffff`}" opacity="${.18+t%5*.08}"/>`).join(``);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function tp(e){let t=e.replace(`#`,``),n=t.length===3?t.split(``).map(e=>e+e).join(``):t;return[Number.parseInt(n.slice(0,2),16),Number.parseInt(n.slice(2,4),16),Number.parseInt(n.slice(4,6),16)]}function $(e,t,n){let[r,i,a]=tp(e),[o,s,c]=tp(t),l=(e,t)=>Math.round(e+(t-e)*n);return`#${[l(r,o),l(i,s),l(a,c)].map(e=>e.toString(16).padStart(2,`0`)).join(``)}`}function np({accent:e,secondary:t},n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}function rp({accent:e,secondary:t},n){let r=$(t,n?`#fff4e2`:`#120a05`,n?.9:.84),i=$(t,n?`#fff8ee`:`#1c0f07`,n?.82:.7),a=$(e,t,.25),o=$(e,n?`#e2cdae`:`#160b04`,n?.5:.55),s=$(e,n?`#ecdcc2`:`#1a0d05`,n?.6:.7),c=$(e,n?`#d9c1a2`:`#0b0603`,n?.7:.82);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}function ip({accent:e,secondary:t},n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}var ap=/\.(mp4|webm|mov|m4v|ogv|mkv|avi|wmv)$/i;function op(e){return ap.test(e)}function sp({settings:e,theme:t}){let n=e?.backgroundSource??null,r=n?.startsWith(`url:`)?n.slice(4):c(n)?n:null,i=n?.startsWith(`file:`)?n.slice(5):null,a=Se(i),o=n?.startsWith(`builtin:`)?qf(n,t):r??a,s=r===null?i===null?n!==null&&Jf(n):op(i):op(r.split(/[?#]/)[0]);if(!n||!o)return null;let l=`blur(${e?.backgroundBlur??ce().backgroundBlur}px) saturate(${e?.backgroundSaturation??ce().backgroundSaturation}%) brightness(${e?.backgroundBrightness??ce().backgroundBrightness}%)`;return(0,Y.jsxs)(cp,{"aria-hidden":!0,children:[s?(0,Y.jsx)(up,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:o,style:{filter:l}}):(0,Y.jsx)(lp,{src:o,style:{filter:l}}),(0,Y.jsx)(dp,{})]})}var cp=C.div`
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
`,lp=C.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,up=C.video`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,dp=C.div`
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(var(--bg-rgb), 0.28), rgba(var(--bg-rgb), 0.5)),
    radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.08), transparent 60%);

    /* The light artwork is drawn pale already, so it only keeps a faint accent glow. */
    html[data-theme="light"] & {
        background: radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.06), transparent 60%);
    }
`;function fp({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=O(),s=(0,W.useRef)(null),[c,l]=(0,W.useState)(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return(0,W.useEffect)(()=>{s.current?.focus();let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200),r=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),i()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,r,!0),()=>{window.clearInterval(t),window.removeEventListener(`keydown`,r,!0)}},[n,i]),(0,Yi.createPortal)((0,Y.jsx)(gp,{onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,Y.jsxs)(_p,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Y.jsx)(vp,{children:o(`protected_folder`)}),(0,Y.jsx)(yp,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),(0,Y.jsx)(bp,{children:t.map(e=>(0,Y.jsxs)(xp,{children:[(0,Y.jsx)(Sp,{children:e.path}),(0,Y.jsx)(Cp,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),(0,Y.jsx)(wp,{children:pp(o,u,r??!1)}),(0,Y.jsx)(Tp,{children:mp(o,u)}),(0,Y.jsx)(Ep,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),(0,Y.jsxs)(Dp,{children:[(0,Y.jsx)(Op,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),(0,Y.jsx)(kp,{disabled:c>0,onClick:a,type:`button`,children:c>0?hp(o,u,c):hp(o,u,0)})]})]})}),document.body)}function pp(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function mp(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function hp(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var gp=C.div`
    ${Pn}
    z-index: 3500;
    display: grid;
    place-items: center;
    padding: 24px;
`,_p=C.div`
    width: min(560px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${Kn}
`,vp=C.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,yp=C.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,bp=C.div`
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
`,xp=C.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Sp=C.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,Cp=C.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,wp=C.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,Tp=C.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,Ep=C.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,Dp=C.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,Op=C.button`
    min-width: 84px;
    padding: 7px 12px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-secondary);
    font: inherit;
    font-size: 12px;
    cursor: pointer;
    transition: border-color 130ms ease, color 130ms ease;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: 1px;
    }
`,kp=C.button`
    min-width: 110px;
    padding: 7px 12px;
    border: 1px solid rgba(248, 113, 113, 0.5);
    border-radius: var(--radius-sm);
    background: rgba(248, 113, 113, 0.16);
    color: #fca5a5;
    font: inherit;
    font-size: 12px;
    cursor: pointer;
    transition: border-color 130ms ease, color 130ms ease;

    &:hover:not(:disabled) {
        border-color: rgba(248, 113, 113, 0.8);
        color: #fecaca;
    }

    &:disabled {
        opacity: 0.45;
        cursor: not-allowed;
    }
`;function Ap({title:e,initial:t,confirmLabel:n,colors:r,initialColor:i,onCancel:a,onConfirm:o}){let s=O(),[c,l]=(0,W.useState)(t),[u,d]=(0,W.useState)(i??r?.[0]?.value),f=(0,W.useRef)(null);(0,W.useEffect)(()=>{f.current?.focus(),f.current?.select()},[]),(0,W.useEffect)(()=>{let e=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),a())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[a]);let p=()=>{let e=c.trim();e.length>0&&o(e,u)};return(0,Yi.createPortal)((0,Y.jsx)(jp,{onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,Y.jsxs)(Mp,{"aria-modal":`true`,role:`dialog`,children:[(0,Y.jsx)(Np,{children:e}),(0,Y.jsx)(Pp,{"aria-label":e,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),p())},ref:f,value:c}),r&&r.length>0&&(0,Y.jsx)(Fp,{children:r.map(e=>(0,Y.jsx)(Ip,{"aria-label":e.label,"aria-pressed":e.value===u,$active:e.value===u,$color:e.value,onClick:()=>d(e.value),title:e.label,type:`button`},e.value))}),(0,Y.jsxs)(Lp,{children:[(0,Y.jsx)(Rp,{onClick:a,type:`button`,children:s(`cancel`)}),(0,Y.jsx)(zp,{disabled:c.trim().length===0,onClick:p,type:`button`,children:n})]})]})}),document.body)}var jp=C.div`
    ${Pn}
    z-index: 3000;
    display: grid;
    place-items: center;
    padding: 24px;
`,Mp=C.div`
    width: min(440px, 100%);
    padding: 20px 22px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-elevated);
    box-shadow: var(--shadow-dialog);
    ${Kn}
`,Np=C.h3`
    margin-bottom: 14px;
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
`,Pp=C.input`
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
`,Fp=C.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
`,Ip=C.button`
    width: 22px;
    height: 22px;
    padding: 0;
    border: 2px solid ${({$active:e})=>e?`var(--text-primary)`:`transparent`};
    border-radius: 50%;
    background: ${({$color:e})=>e};
    box-shadow: ${({$active:e})=>e?`0 0 0 2px var(--bg-elevated)`:`none`};
    opacity: ${({$active:e})=>e?1:.72};
    cursor: pointer;
    transition: opacity 120ms ease;

    &:hover {
        opacity: 1;
    }
`,Lp=C.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 18px;
`,Rp=C.button`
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
`,zp=C(Rp)`
    border-color: transparent;
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--text-primary);
    transition: background 130ms ease, border-color 130ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.28);
    }

    &:disabled {
        opacity: 0.5;
        cursor: default;
    }
`;function Bp(){let e=O(),[t,n]=(0,W.useState)(null),r=(0,W.useRef)(null),i=(0,W.useRef)(null);(0,W.useEffect)(()=>(Be(e=>new Promise(t=>{r.current=t,n(e)})),()=>Be(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return(0,W.useEffect)(()=>{if(t===null)return;i.current?.focus();let e=e=>{(e.key===`Escape`||e.key===`Enter`)&&(e.preventDefault(),e.stopPropagation(),a())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[t]),t===null?null:(0,Yi.createPortal)((0,Y.jsx)(Vp,{onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,Y.jsxs)(Hp,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Y.jsx)(Up,{children:e(`notice`)}),(0,Y.jsx)(Wp,{children:t}),(0,Y.jsx)(Gp,{children:(0,Y.jsx)(Kp,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var Vp=C.div`
    ${Pn}
    z-index: 3000;
    display: grid;
    place-items: center;
    padding: 24px;
`,Hp=C.div`
    width: min(440px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${Kn}
`,Up=C.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,Wp=C.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`,Gp=C.div`
    display: flex;
    justify-content: flex-end;
`,Kp=C.button`
    min-width: 84px;
    padding: 7px 12px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-secondary);
    font: inherit;
    font-size: 12px;
    cursor: pointer;
    transition: border-color 130ms ease, color 130ms ease;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: 1px;
    }
`;function qp({value:e,onPick:t,onClose:n,allowDefault:r=!0}){let i=O(),a=(0,W.useRef)(null),o=(0,W.useRef)(null),[s,c]=(0,W.useState)(null);return(0,W.useLayoutEffect)(()=>{let e=a.current?.parentElement;if(!e)return;let t=e.getBoundingClientRect();c({top:t.bottom+6,left:t.left})},[]),(0,W.useLayoutEffect)(()=>{if(!s||!o.current)return;let e=o.current.getBoundingClientRect(),t=e.bottom>window.innerHeight-8?Math.max(8,s.top-e.height-12):s.top,n=e.right>window.innerWidth-8?Math.max(8,window.innerWidth-e.width-8):s.left;(t!==s.top||n!==s.left)&&c({top:t,left:n})},[s]),(0,W.useEffect)(()=>{if(!n)return;let e=e=>{e.target?.closest(`[data-icon-menu]`)||n()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,n),window.addEventListener(`resize`,n),document.addEventListener(`scroll`,n,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,n),window.removeEventListener(`resize`,n),document.removeEventListener(`scroll`,n,!0)}},[n]),(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`span`,{ref:a,style:{display:`none`}}),s&&(0,Yi.createPortal)((0,Y.jsxs)(Jp,{"data-icon-menu":`true`,onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),ref:o,style:{position:`fixed`,top:s.top,left:s.left},children:[Object.keys(es).map(n=>(0,Y.jsx)(Yp,{$active:e===n,onClick:()=>t(n),title:n,type:`button`,children:es[n](16)},n)),(0,Y.jsx)(Yp,{onClick:async()=>{let e=await Ri([`.png`,`.ico`,`.svg`,`.jpg`,`.jpeg`,`.webp`]);e&&t(`file:${e}`)},title:i(`choose_an_image`),type:`button`,children:(0,Y.jsx)(Yn,{size:13})}),r&&(0,Y.jsx)(Yp,{$active:!e,onClick:()=>t(null),title:i(`default`),type:`button`,children:(0,Y.jsx)(Dn,{size:12})})]}),document.body)]})}var Jp=C.div`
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
    ${Hn}
    transform-origin: top left;
`,Yp=C.button`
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
`,Xp=[{bit:256,group:`owner`,action:`read`},{bit:128,group:`owner`,action:`write`},{bit:64,group:`owner`,action:`execute`},{bit:32,group:`group`,action:`read`},{bit:16,group:`group`,action:`write`},{bit:8,group:`group`,action:`execute`},{bit:4,group:`other`,action:`read`},{bit:2,group:`other`,action:`write`},{bit:1,group:`other`,action:`execute`}];function Zp({request:e}){let t=O(),n=(0,W.useRef)(null),r=e.items.length===1,i=e.canUseSystemSheet,[a,o]=(0,W.useState)(`general`),[s,c]=(0,W.useState)(e.items[0]),[l,u]=(0,W.useState)(s.name),[d,f]=(0,W.useState)(cm(s,`ReadOnly`)),[p,m]=(0,W.useState)(cm(s,`Hidden`)),[g,_]=(0,W.useState)(cm(s,`Archive`)),[y,b]=(0,W.useState)(s.unixModeValue??0),[x,S]=(0,W.useState)(!1),[C,w]=(0,W.useState)(null),[T,E]=(0,W.useState)(null),[D,k]=(0,W.useState)(!1),A=(0,W.useRef)(!1),[ee,te]=(0,W.useState)(null),[ne,re]=(0,W.useState)(0),[ie,ae]=(0,W.useState)(``),[j,oe]=(0,W.useState)([]),[M,se]=(0,W.useState)({}),[ce,le]=(0,W.useState)(!1),[ue,de]=(0,W.useState)(!1),[fe,pe]=(0,W.useState)(!1),me=(0,W.useRef)(!1),N=r&&!s.error,he=r&&!s.directory&&!s.error,ge=N&&l.trim()!==s.name,_e=N&&i&&(d!==cm(s,`ReadOnly`)||p!==cm(s,`Hidden`)||!s.directory&&g!==cm(s,`Archive`)),P=N&&!i&&y!==(s.unixModeValue??0),F=N&&!i&&(P||ce&&s.directory),ye=ee!==null&&!rm(j,ee.tags),be=ee!==null&&ne!==ee.rating,xe=ee!==null&&ie!==(ee.comment??``),Se=ee!==null&&!im(M,ee.colors),Ce=ye||be||xe||Se,we=ge||_e||F||Ce,Te=e=>{c(e),u(e.name),f(cm(e,`ReadOnly`)),m(cm(e,`Hidden`)),_(cm(e,`Archive`)),b(e.unixModeValue??0)},I=async()=>{if(!we||x)return!0;S(!0),w(null);try{let e=s.path;if(ge){let n=await B(e,l.trim());if(!n.ok)return w(n.error??t(`could_not_rename_the_entry`)),!1;e=n.path??e}if(_e||F){let n=await Je({path:e,readOnly:i?d:void 0,hidden:i?p:void 0,archive:i&&!s.directory?g:void 0,unixMode:i?void 0:y,recursive:!i&&s.directory?ce:void 0});if(!n.ok)return w(n.error??t(`could_not_change_the_properties`)),!1;n.info&&(Te(n.info),e=n.info.path)}if(Ce){if(!await Ze({path:e,tags:ye?j:void 0,rating:be?ne:void 0,comment:xe?ie:void 0,colors:Se?M:void 0}))return w(t(`could_not_change_the_properties`)),!1;te({tags:[...j],rating:ne,comment:ie.length>0?ie:null,editable:!0,allTags:(ee?.allTags??[]).map(e=>({...e,color:M[e.name]??e.color})),colors:{...M}})}if(ge&&!_e&&!P){let t=await nt(e);t&&Te(t)}return!0}finally{S(!1)}},L=()=>mt(),Ee=async()=>{await I()&&L()};(0,W.useEffect)(()=>{a===`hashes`&&!A.current&&he&&(A.current=!0,k(!0),et(s.path).then(e=>E(e),()=>E({items:[]})).finally(()=>k(!1)))},[a,he,s.path]),(0,W.useEffect)(()=>{a===`details`&&!me.current&&r&&(me.current=!0,$e(s.path).then(e=>{e&&(te(e),re(e.rating),ae(e.comment??``),oe(e.tags),se(e.colors))},()=>void 0))},[a,r,s.path]);let De=async()=>{let e=await nt(s.path);e&&Te(e)},Oe=async e=>{if(pe(!1),!N)return;let n=s.path.replace(/[\\/][^\\/]+$/,``),r=v(s.path),i=e===null?null:e.startsWith(`file:`)?e:`icon:${e}`;await ve(n,r,i)?(c(e=>({...e,iconSource:i})),Fe()):w(t(`could_not_change_the_properties`))};return(0,W.useEffect)(()=>{n.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),mt()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[]),(0,Yi.createPortal)((0,Y.jsx)(um,{onPointerDown:e=>{e.target===e.currentTarget&&L()},children:(0,Y.jsxs)(dm,{role:`dialog`,"aria-modal":`true`,"aria-label":t(`properties`),children:[(0,Y.jsx)(fm,{children:r?(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(mm,{disabled:!N,onClick:()=>pe(e=>!e),title:N?t(`change_icon`):void 0,type:`button`,children:(0,Y.jsx)(sm,{info:s})}),fe&&(0,Y.jsx)(qp,{allowDefault:!0,onClose:()=>pe(!1),onPick:e=>void Oe(e),value:s.iconSource?.startsWith(`icon:`)?s.iconSource.slice(5):void 0}),(0,Y.jsxs)(hm,{children:[(0,Y.jsx)(_m,{"aria-label":t(`name`),disabled:!N,onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Enter`&&Ee()},spellCheck:!1,value:l}),(0,Y.jsx)(vm,{children:vi(s.name,s.directory,s.linkTarget,t)})]})]}):(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(mm,{children:(0,Y.jsx)(U,{size:30})}),(0,Y.jsxs)(hm,{children:[(0,Y.jsx)(gm,{children:t(`count_items`,{count:e.items.length})}),(0,Y.jsx)(vm,{children:t(`selection`)})]})]})}),(0,Y.jsx)(ym,{}),r&&(0,Y.jsxs)(bm,{role:`tablist`,children:[(0,Y.jsx)(xm,{$active:a===`general`,onClick:()=>o(`general`),role:`tab`,type:`button`,children:t(`general`)}),(0,Y.jsx)(xm,{$active:a===`details`,onClick:()=>o(`details`),role:`tab`,type:`button`,children:t(`details`)}),he&&(0,Y.jsx)(xm,{$active:a===`hashes`,onClick:()=>o(`hashes`),role:`tab`,type:`button`,children:t(`hashes`)}),!i&&(0,Y.jsx)(xm,{$active:a===`permissions`,onClick:()=>o(`permissions`),role:`tab`,type:`button`,children:t(`permissions`)})]}),(0,Y.jsxs)(Sm,{children:[r?s.error?(0,Y.jsx)(hh,{children:s.error}):a===`general`?(0,Y.jsx)(Qp,{info:s,readOnly:d,hidden:p,archive:g,windows:i,editable:N,onRefresh:()=>void De(),onReadOnly:f,onHidden:m,onArchive:_}):a===`details`?(0,Y.jsx)($p,{info:s,editable:N&&ee!==null,allTags:ee?.allTags??[],tags:j,colors:M,rating:ne,comment:ie,onTags:oe,onColors:se,onRating:re,onComment:ae}):a===`hashes`?(0,Y.jsx)(em,{hashes:T,hashing:D}):(0,Y.jsx)(tm,{info:s,mode:y,recursive:ce,advanced:ue,onAdvanced:de,onRecursive:le,onChange:b}):(0,Y.jsx)(dh,{children:e.items.map(e=>(0,Y.jsxs)(fh,{children:[(0,Y.jsx)(ph,{title:e.path,children:e.name}),(0,Y.jsx)(mh,{children:e.error?e.error:e.directory?t(`folder`):h(e.size)})]},e.path))}),C&&(0,Y.jsx)(hh,{children:C})]}),(0,Y.jsx)(ym,{}),(0,Y.jsxs)(gh,{children:[i&&(0,Y.jsx)(vh,{onClick:()=>void Xe(e.items.map(e=>e.path)),type:`button`,children:t(`windows_properties`)}),(0,Y.jsx)(_h,{}),(0,Y.jsx)(yh,{disabled:x,onClick:()=>void Ee(),ref:n,type:`button`,children:t(`ok`)}),(0,Y.jsx)(yh,{disabled:x,onClick:L,type:`button`,children:t(`cancel`)}),(0,Y.jsx)(yh,{disabled:x||!we,onClick:()=>void I(),type:`button`,children:t(`apply`)})]})]})}),document.body)}function Qp({info:e,readOnly:n,hidden:r,archive:i,windows:a,editable:o,onRefresh:s,onReadOnly:c,onHidden:l,onArchive:u}){let d=O(),f=e.path.slice(0,Math.max(0,e.path.length-e.name.length-1)),p=Math.max(0,e.volumeTotal-e.volumeFree),m=e.volumeTotal>0?p/e.volumeTotal:0;return(0,Y.jsxs)(wm,{children:[(0,Y.jsxs)(Tm,{children:[(0,Y.jsx)(Em,{children:d(`general`)}),(0,Y.jsx)(Dm,{onClick:s,title:d(`refresh`),type:`button`,children:(0,Y.jsx)(mn,{size:12})})]}),(0,Y.jsxs)(Cm,{children:[(0,Y.jsx)(am,{label:d(`type`),value:vi(e.name,e.directory,e.linkTarget,d)}),(0,Y.jsx)(am,{label:d(`location`),value:f,wrap:!0}),(0,Y.jsx)(am,{label:d(`size`),value:e.size>0?d(`bytes_in_parentheses`,{size:h(e.size),bytes:e.size.toLocaleString()}):`—`}),e.directory&&(0,Y.jsx)(am,{label:d(`items`),value:d(`count_files_and_folders`,{files:e.fileCount,folders:e.folderCount})}),!e.directory&&e.sizeOnDisk>0&&(0,Y.jsx)(am,{label:d(`size_on_disk`),value:h(e.sizeOnDisk)}),e.fileSystem&&(0,Y.jsx)(am,{label:d(`filesystem`),value:e.fileSystem}),e.mountPoint&&(0,Y.jsx)(am,{label:d(`mount_point`),value:e.mountPoint,wrap:!0}),e.mountSource&&(0,Y.jsx)(am,{label:d(`mount_source`),value:e.mountSource,wrap:!0}),a?(0,Y.jsx)(am,{label:d(`attributes`),value:(0,Y.jsxs)(eh,{children:[(0,Y.jsx)(om,{checked:n,disabled:!o,label:d(`read_only`),onChange:c}),(0,Y.jsx)(om,{checked:r,disabled:!o,label:d(`hidden`),onChange:l}),!e.directory&&(0,Y.jsx)(om,{checked:i,disabled:!o,label:d(`archive`),onChange:u})]})}):(0,Y.jsx)(am,{label:d(`attributes`),value:e.attributes.map(e=>lm(d,e)).join(`, `)||`—`}),(0,Y.jsx)(am,{label:d(`created`),value:(0,Y.jsx)(nm,{value:e.created})}),(0,Y.jsx)(am,{label:d(`modified`),value:(0,Y.jsx)(nm,{value:e.modified})}),(0,Y.jsx)(am,{label:d(`accessed`),value:(0,Y.jsx)(nm,{value:e.accessed})})]}),e.volumeTotal>0&&(0,Y.jsxs)(km,{children:[(0,Y.jsxs)(Am,{children:[(0,Y.jsx)(`span`,{children:d(`free_space`)}),(0,Y.jsxs)(`span`,{children:[h(e.volumeFree),` / `,h(e.volumeTotal)]})]}),(0,Y.jsx)(jm,{children:(0,Y.jsx)(Mm,{$tone:t(m),$width:Math.round(m*100)})}),(0,Y.jsxs)(Nm,{children:[Math.round((1-m)*100),`%`]})]})]})}function $p({info:e,editable:t,allTags:n,tags:r,colors:i,rating:a,comment:o,onTags:s,onColors:c,onRating:l,onComment:u}){let d=O(),[f,p]=(0,W.useState)(``),[m,h]=(0,W.useState)(`#2dd4bf`),g=e=>i[e]??n.find(t=>t.name===e)?.color??`#64748b`,_=[...new Set([...n.map(e=>e.name),...r])].sort((e,t)=>e.localeCompare(t)),v=e=>s(r.includes(e)?r.filter(t=>t!==e):[...r,e]),y=(e,t)=>c({...i,[e]:t}),b=()=>{let e=f.trim();e.length!==0&&(r.includes(e)||s([...r,e]),c({...i,[e]:m}),p(``))};return(0,Y.jsxs)(wm,{children:[(0,Y.jsx)(Tm,{children:(0,Y.jsx)(Em,{children:d(`details`)})}),(0,Y.jsxs)(Cm,{children:[(0,Y.jsx)(am,{label:d(`type`),value:vi(e.name,e.directory,e.linkTarget,d)}),(0,Y.jsx)(am,{label:d(`path`),value:e.path,wrap:!0}),e.linkTarget&&(0,Y.jsx)(am,{label:d(`link_target`),value:e.linkTarget,wrap:!0}),e.unixMode&&(0,Y.jsx)(am,{label:d(`permissions`),value:(0,Y.jsx)(nh,{children:e.unixMode})})]}),(0,Y.jsxs)(Pm,{children:[(0,Y.jsx)(Fm,{children:d(`tags`)}),_.length>0&&(0,Y.jsx)(Lm,{children:_.map(e=>{let n=g(e),i=r.includes(e);return(0,Y.jsxs)(Rm,{children:[(0,Y.jsx)(Es,{ariaLabel:d(`color_of_tag`,{tag:e}),disabled:!t,title:d(`change_this_tag_s_color`),value:n,onChange:t=>y(e,t)}),(0,Y.jsxs)(zm,{$color:n,$ink:qs(n),$on:i,disabled:!t,onClick:()=>v(e),type:`button`,children:[i&&(0,Y.jsx)(Mt,{size:10}),(0,Y.jsx)(`span`,{children:e})]})]},e)})}),(0,Y.jsxs)(Im,{children:[(0,Y.jsx)(Es,{ariaLabel:d(`color_of_the_new_tag`),disabled:!t,title:d(`color_of_the_new_tag`),value:m,onChange:h}),(0,Y.jsx)(Bm,{disabled:!t,onChange:e=>p(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),b())},placeholder:d(`new_tag`),value:f}),(0,Y.jsxs)(Vm,{disabled:!t||f.trim().length===0,onClick:b,type:`button`,children:[(0,Y.jsx)(Yn,{size:11}),d(`add`)]})]})]}),(0,Y.jsxs)(Pm,{children:[(0,Y.jsx)(Fm,{children:d(`rating`)}),(0,Y.jsx)(Hm,{children:[1,2,3,4,5].map(e=>(0,Y.jsx)(Um,{$on:e<=a,"aria-label":String(e),disabled:!t,onClick:()=>l(a===e?0:e),type:`button`,children:(0,Y.jsx)(It,{size:16})},e))})]}),(0,Y.jsxs)(Pm,{children:[(0,Y.jsx)(Fm,{children:d(`comment`)}),(0,Y.jsx)(Wm,{disabled:!t,onChange:e=>u(e.target.value),rows:3,spellCheck:!1,value:o})]})]})}function em({hashes:e,hashing:t}){let n=O(),[r,i]=(0,W.useState)(``);if(t||!e)return(0,Y.jsxs)(rh,{children:[n(`calculating`),`…`]});if(e.error)return(0,Y.jsx)(hh,{children:e.error});let a=(e.items??[]).filter(e=>e.value.length>0),o=r.trim().toLowerCase(),s=o.length>0?a.some(e=>e.value.toLowerCase()===o):null;return(0,Y.jsxs)(`div`,{children:[(0,Y.jsx)(Cm,{children:a.map(e=>(0,Y.jsx)(am,{label:e.name,value:(0,Y.jsxs)(ih,{children:[(0,Y.jsx)(ah,{children:e.value}),(0,Y.jsx)(oh,{onClick:()=>void navigator.clipboard.writeText(e.value),title:n(`copy`),type:`button`,children:(0,Y.jsx)(kt,{size:11})})]}),wrap:!0},e.name))}),(0,Y.jsxs)(sh,{children:[(0,Y.jsx)(ch,{children:n(`paste_a_hash_to_compare`)}),(0,Y.jsx)(lh,{onChange:e=>i(e.target.value),placeholder:`…`,spellCheck:!1,value:r}),s!==null&&(0,Y.jsx)(uh,{$ok:s,children:n(s?`hash_matches`:`hash_does_not_match`)})]})]})}function tm({info:e,mode:t,recursive:n,advanced:r,onAdvanced:i,onRecursive:a,onChange:o}){let s=O(),c=(0,W.useMemo)(()=>Xp.map((e,n)=>(t&e.bit)===0?`-`:`rwx`[n%3]).join(``),[t]),l=4|!!e.directory,u=6|!!e.directory,d=[{value:0,label:s(`no_access`)},{value:l,label:s(`view_only`)},{value:u,label:s(`can_view_and_modify`)}],f=e=>Xp.filter(t=>t.group===e).reduce((e,n)=>(t&n.bit)===0?e:e|n.bit,0),p=(e,n)=>{let r=Xp.filter(t=>t.group===e).reduce((e,t)=>e|t.bit,0);o(t&~r|n&r)};return(0,Y.jsxs)(wm,{children:[(0,Y.jsx)(Tm,{children:(0,Y.jsx)(Em,{children:s(`permissions`)})}),(0,Y.jsxs)(Cm,{children:[(0,Y.jsx)(am,{label:s(`permissions`),value:(0,Y.jsx)(nh,{children:c})}),e.owner&&(0,Y.jsx)(am,{label:s(`owner`),value:e.owner}),e.group&&(0,Y.jsx)(am,{label:s(`group`),value:e.group})]}),(0,Y.jsxs)(Pm,{children:[(0,Y.jsx)(Fm,{children:s(`permissions`)}),[`owner`,`group`,`other`].map(e=>(0,Y.jsxs)(Gm,{children:[(0,Y.jsx)(Km,{children:s(e)}),(0,Y.jsx)(qm,{onChange:t=>p(e,Number(t.target.value)),value:f(e),children:d.map(e=>(0,Y.jsx)(`option`,{value:e.value,children:e.label},e.value))})]},e))]}),(0,Y.jsxs)(Pm,{children:[(0,Y.jsxs)(Jm,{onClick:()=>i(!r),type:`button`,children:[(0,Y.jsx)(`span`,{children:r?`▾`:`▸`}),s(`advanced_permissions`)]}),r&&(0,Y.jsxs)(Ym,{children:[(0,Y.jsx)(Zm,{}),(0,Y.jsx)(Zm,{children:s(`read`)}),(0,Y.jsx)(Zm,{children:s(`write`)}),(0,Y.jsx)(Zm,{children:s(`execute`)}),[`owner`,`group`,`other`].map(e=>(0,Y.jsxs)(Xm,{children:[(0,Y.jsx)(Zm,{children:s(e)}),Xp.filter(t=>t.group===e).map(e=>(0,Y.jsx)(Zm,{children:(0,Y.jsx)(`input`,{checked:(t&e.bit)!==0,onChange:n=>o(n.target.checked?t|e.bit:t&~e.bit),type:`checkbox`})},e.bit))]},e))]})]}),e.directory&&(0,Y.jsx)(Pm,{children:(0,Y.jsx)(om,{checked:n,label:s(`apply_to_all_subfolders`),onChange:a})})]})}function nm({value:e}){let t=(0,W.useSyncExternalStore)(Ci,wi),n=d(e),r=o(e,t);return(0,Y.jsxs)(`span`,{children:[n,r!==n&&(0,Y.jsxs)(Om,{children:[` · `,r]})]})}function rm(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}function im(e,t){let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>e[n]===t[n])}function am({label:e,value:t,wrap:n=!1}){return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(Qm,{children:e}),(0,Y.jsx)($m,{$wrap:n,title:typeof t==`string`?t:void 0,children:t})]})}function om({checked:e,disabled:t=!1,label:n,onChange:r}){return(0,Y.jsxs)(th,{$disabled:t,children:[(0,Y.jsx)(`input`,{checked:e,disabled:t,onChange:e=>r(e.target.checked),type:`checkbox`}),n]})}function sm({info:e}){let t=e.iconSource,n=t?.startsWith(`file:`)?t.slice(5):null,r=Ve(n),i=Ie(t?null:e.path,e.directory,!0);return t?.startsWith(`icon:`)?(0,Y.jsx)(gi,{name:t.slice(5),size:30}):r?(0,Y.jsx)(pm,{alt:``,src:r}):i?(0,Y.jsx)(pm,{alt:``,src:i}):e.directory?(0,Y.jsx)(U,{size:30}):(0,Y.jsx)(rn,{size:30})}function cm(e,t){return e.attributes.some(e=>e.toLowerCase()===t.toLowerCase())}function lm(e,t){switch(t.toLowerCase()){case`readonly`:return e(`read_only`);case`hidden`:return e(`hidden`);case`system`:return e(`system`);case`directory`:return e(`folder`);case`archive`:return e(`archive`);case`compressed`:return e(`compressed`);case`encrypted`:return e(`encrypted`);case`reparsepoint`:return e(`link`);case`temporary`:return e(`temporary`);default:return t}}var um=C.div`
    ${Pn}
    z-index: 3400;
    display: grid;
    place-items: center;
    padding: 24px;
`,dm=C.div`
    display: flex;
    flex-direction: column;
    width: min(540px, 100%);
    max-height: min(760px, 88vh);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${Kn}
`,fm=C.div`
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    padding: 16px 18px 12px;
`,pm=C.img`
    width: 34px;
    height: 34px;
    object-fit: contain;
`,mm=C.button`    display: grid;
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
`,hm=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    flex: 1;
`,gm=C.div`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,_m=C.input`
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
`,vm=C.div`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ym=C.hr`
    height: 0;
    margin: 0;
    border: 0;
    border-top: 1px solid var(--border-color);
`,bm=C.div`
    display: flex;
    gap: 2px;
    padding: 8px 18px 0;
`,xm=C.button`
    padding: 6px 12px;
    border: 0;
    border-bottom: 2px solid ${({$active:e})=>e?`var(--accent-primary)`:`transparent`};
    background: none;
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-muted)`};
    font: inherit;
    font-size: 11.5px;
    cursor: pointer;
    transition: border-bottom-color 130ms ease, color 130ms ease;

    &:hover {
        color: var(--text-primary);
    }
`,Sm=C.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
`,Cm=C.div`
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr);
    gap: 7px 12px;
    padding: 12px 18px 14px;
`,wm=C.div`
    display: flex;
    flex-direction: column;
`,Tm=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 18px 0;
`,Em=C.div`
    color: var(--text-muted);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
`,Dm=C.button`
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
    transition: border-color 130ms ease, color 130ms ease;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }
`,Om=C.span`
    color: var(--text-muted);
`,km=C.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 0 18px 14px;
`,Am=C.div`
    display: flex;
    justify-content: space-between;
    gap: 10px;
    color: var(--text-muted);
    font-size: 11px;
`,jm=C.div`
    height: 6px;
    overflow: hidden;
    border-radius: 3px;
    background: var(--bg-input);
`,Mm=C.div`
    height: 100%;
    width: ${({$width:e})=>e}%;
    background: ${({$tone:e})=>e};
    border-radius: 3px;
`,Nm=C.div`
    color: var(--text-muted);
    font-size: 10.5px;
    text-align: right;
`,Pm=C.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,Fm=C.div`
    color: var(--text-muted);
    font-size: 11px;
`,Im=C.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px;
`,Lm=C.div`
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 2px;
`,Rm=C.div`
    display: inline-flex;
    align-items: center;
    gap: 3px;
`,zm=C.button`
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
    transition: background 130ms ease, border-color 130ms ease, color 130ms ease;

    &:hover:not(:disabled) {
        border-color: ${({$color:e})=>e};
    }

    &:disabled {
        opacity: 0.6;
        cursor: default;
    }
`,Bm=C.input`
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
`,Vm=C.button`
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
    transition: background 130ms ease, border-color 130ms ease;

    &:hover:not(:disabled) {
        border-color: var(--border-color-hover);
        background: var(--bg-card-hover);
    }

    &:disabled {
        opacity: 0.5;
        cursor: default;
    }
`,Hm=C.div`
    display: flex;
    gap: 2px;
`,Um=C.button`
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
`,Wm=C.textarea`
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
`,Gm=C.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,Km=C.span`
    flex: 0 0 96px;
    color: var(--text-muted);
    font-size: 11.5px;
`,qm=C.select`
    flex: 1;
    padding: 4px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
`,Jm=C.button`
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
`,Ym=C.div`
    display: grid;
    grid-template-columns: 96px repeat(3, 1fr);
    gap: 5px 10px;
    margin-top: 6px;
`,Xm=C.div`
    display: contents;
`,Zm=C.div`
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
`,Qm=C.div`
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,$m=C.div`
    overflow: ${({$wrap:e})=>e?`visible`:`hidden`};
    color: var(--text-primary);
    font-size: 11.5px;
    line-height: 1.5;
    text-overflow: ellipsis;
    ${({$wrap:e})=>e?`overflow-wrap: anywhere;`:`white-space: nowrap;`}
`,eh=C.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    align-items: center;
`,th=C.label`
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
`,nh=C.span`
    font-family: var(--font-mono);
`,rh=C.p`
    margin: 0;
    padding: 14px 18px;
    color: var(--text-muted);
    font-size: 11.5px;
`,ih=C.span`
    display: flex;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
`,ah=C.span`
    min-width: 0;
    overflow-wrap: anywhere;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.45;
`,oh=C.button`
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
    transition: border-color 130ms ease, color 130ms ease;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }
`,sh=C.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,ch=C.span`
    color: var(--text-muted);
    font-size: 11px;
`,lh=C.input`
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
`,uh=C.span`
    color: ${({$ok:e})=>e?`#4ade80`:`#fca5a5`};
    font-size: 11px;
    font-weight: 600;
`,dh=C.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-height: 320px;
    overflow-y: auto;
    padding: 10px 18px 12px;
`,fh=C.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 2px 0;
`,ph=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,mh=C.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 10.5px;
`,hh=C.p`
    margin: 0;
    padding: 0 18px 12px;
    color: #fca5a5;
    font-size: 11.5px;
`,gh=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
`,_h=C.div`
    flex: 1;
`,vh=C.button`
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
`,yh=C.button`
    min-width: 74px;
    padding: 6px 14px;
    border: 1px solid var(--border-color-hover);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 12px;
    cursor: pointer;
    transition: background 130ms ease;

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
`,bh=`yafm.conflicts.last`;function xh(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function Sh({conflicts:e,move:t,defaultAction:n,remember:r,onResolve:i,title:a,subtitle:o}){let s=O(),c=(r?xh(Pi(bh)):null)??xh(n),[l,u]=(0,W.useState)(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&c===`overwrite`?`skip`:c,name:e.suggestedName}]))),f=(0,W.useRef)(null),p=(e,t)=>u(n=>({...n,[e]:{...n[e],...t}})),m=t=>u(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),g=e.every(e=>{let t=l[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return(0,W.useEffect)(()=>{f.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),i(null)):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[i]),(0,Yi.createPortal)((0,Y.jsx)(wh,{onPointerDown:e=>{e.target===e.currentTarget&&i(null)},children:(0,Y.jsxs)(Th,{"aria-label":s(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[(0,Y.jsxs)(Eh,{children:[(0,Y.jsx)(Dh,{children:a??s(`copy_conflicts`)}),(0,Y.jsx)(Oh,{children:o??(0,Y.jsxs)(Y.Fragment,{children:[s(t?`move_1_item`:`copy_1_item`),` · `,s(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&(0,Y.jsxs)(Ph,{children:[(0,Y.jsx)(Fh,{children:s(`apply_to_all`)}),(0,Y.jsx)(Wh,{$on:!1,onClick:()=>m(`overwrite`),type:`button`,children:s(`overwrite`)}),(0,Y.jsx)(Wh,{$on:!1,onClick:()=>m(`rename`),type:`button`,children:s(`rename`)}),(0,Y.jsx)(Wh,{$on:!1,onClick:()=>m(`skip`),type:`button`,children:s(`skip`)})]}),(0,Y.jsx)(kh,{children:e.map(e=>{let t=l[e.source],n=e.targetModified>0&&e.sourceModified===e.targetModified,r=e.targetCreated>0&&e.sourceCreated===e.targetCreated,i=e.sourceModified>0&&e.targetModified>0&&e.sourceModified<e.targetModified,a=e.sourceModified>0&&e.targetModified>0&&e.sourceModified>e.targetModified,o=e.sourceCreated>0&&e.sourceCreated>e.targetCreated,c=e.sourceCreated>0&&e.targetCreated>0&&e.sourceCreated<e.targetCreated;return(0,Y.jsxs)(Ah,{children:[(0,Y.jsxs)(jh,{children:[(0,Y.jsxs)(Mh,{title:e.source,children:[(0,Y.jsx)(Ch,{directory:e.directory,path:e.source}),(0,Y.jsx)(Ih,{children:e.name})]}),(0,Y.jsx)(Nh,{children:`→`}),(0,Y.jsxs)(Mh,{title:e.destination,children:[(0,Y.jsx)(Ch,{directory:e.directory,path:e.destination}),(0,Y.jsx)(Ih,{children:e.name})]}),e.samePath?(0,Y.jsx)(Rh,{children:s(`this_is_the_same_path`)}):e.sourceModified===0?(0,Y.jsx)(Lh,{$older:!1,$newer:!1}):(0,Y.jsx)(Lh,{$older:i,$newer:a,children:s(i?`source_is_older`:a?`source_is_newer`:`same_time`)})]}),(0,Y.jsxs)(zh,{children:[(0,Y.jsx)(`span`,{}),(0,Y.jsx)(Bh,{children:s(`source`)}),(0,Y.jsx)(Bh,{children:s(`destination`)}),(0,Y.jsxs)(Vh,{children:[s(`modified`),n&&(0,Y.jsxs)(Y.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,Y.jsx)(Hh,{$new:a,children:d(e.sourceModified)}),(0,Y.jsx)(Hh,{$new:i,children:e.targetModified>0?d(e.targetModified):`—`}),(0,Y.jsxs)(Vh,{children:[s(`created`),r&&(0,Y.jsxs)(Y.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,Y.jsx)(Hh,{$new:o,children:d(e.sourceCreated)}),(0,Y.jsx)(Hh,{$new:c,children:e.targetCreated>0?d(e.targetCreated):`—`}),!e.directory&&(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(Vh,{children:s(`size`)}),(0,Y.jsx)(Hh,{$new:e.sourceSize>e.targetSize,children:h(e.sourceSize)}),(0,Y.jsx)(Hh,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?h(e.targetSize):`—`})]})]}),(0,Y.jsxs)(Uh,{children:[(0,Y.jsx)(Wh,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>p(e.source,{action:`overwrite`}),type:`button`,children:s(`overwrite`)}),(0,Y.jsx)(Wh,{$on:t.action===`rename`,onClick:()=>p(e.source,{action:`rename`}),type:`button`,children:s(`rename`)}),(0,Y.jsx)(Wh,{$on:t.action===`skip`,onClick:()=>p(e.source,{action:`skip`}),type:`button`,children:s(`skip`)})]}),t.action===`rename`&&(0,Y.jsxs)(Gh,{children:[(0,Y.jsx)(`input`,{onChange:t=>p(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),(0,Y.jsx)(Kh,{onClick:()=>p(e.source,{name:e.suggestedName}),type:`button`,children:s(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&(0,Y.jsx)(Rh,{children:s(`replace_the_whole_folder`)})]},e.source)})}),(0,Y.jsxs)(qh,{children:[(0,Y.jsx)(Jh,{}),(0,Y.jsx)(Yh,{onClick:()=>i(null),type:`button`,children:s(`cancel`)}),(0,Y.jsx)(Yh,{$primary:!0,disabled:!g,onClick:()=>{if(!g)return;let t=new Set,n=e.map(e=>{let n=l[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(r&&t.size===1){let[e]=[...t];Fi(bh,e)}i(n)},ref:f,type:`button`,children:s(`ok`)})]})]})}),document.body)}function Ch({path:e,directory:t}){let n=Ie(e??null,t);return n?(0,Y.jsx)(`img`,{alt:``,height:22,src:n,width:22}):t?(0,Y.jsx)(U,{size:22}):(0,Y.jsx)(rn,{size:22})}var wh=C.div`
    ${Pn}
    z-index: 3450;
    display: grid;
    place-items: center;
    padding: 24px;
`,Th=C.div`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${Kn}
`,Eh=C.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 15px 18px 10px;
`,Dh=C.div`
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
`,Oh=C.div`
    color: var(--text-muted);
    font-size: 10.5px;
`,kh=C.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 0 18px 12px;
`,Ah=C.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,jh=C.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,Mh=C.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
`,Nh=C.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 12px;
`,Ph=C.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 18px 10px;
`,Fh=C.span`
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 9.5px;
`,Ih=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Lh=C.span`
    flex: 0 0 auto;
    margin-left: auto;
    color: ${({$older:e,$newer:t})=>e?`#fbbf24`:t?`#4ade80`:`var(--text-muted)`};
    font-size: 9.5px;
    font-weight: ${({$newer:e})=>e?600:400};
`,Rh=C.span`
    flex: 1;
    color: #fbbf24;
    font-size: 9.5px;
    text-align: right;
`,zh=C.div`
    display: grid;
    grid-template-columns: 62px minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 8px;
    padding-left: 22px;
`,Bh=C.span`
    color: var(--text-muted);
    font-size: 9px;
    text-transform: uppercase;
`,Vh=C.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,Hh=C.span`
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
`,Uh=C.div`
    display: flex;
    gap: 4px;
    padding-left: 22px;
`,Wh=C.button`
    padding: 3px 9px;
    border: 1px solid ${({$on:e})=>e?`var(--border-color-focus)`:`var(--border-color)`};
    border-radius: 999px;
    background: ${({$on:e})=>e?`rgba(var(--accent-rgb), 0.18)`:`transparent`};
    color: ${({$on:e})=>e?`var(--accent-primary)`:`var(--text-secondary)`};
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: background 130ms ease, border-color 130ms ease, color 130ms ease;

    &:disabled {
        opacity: 0.4;
        cursor: default;
    }
`,Gh=C.div`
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
`,Kh=C.button`
    flex: 0 0 auto;
    padding: 3px 8px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-secondary);
    color: var(--text-secondary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, color 130ms ease;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }
`,qh=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,Jh=C.div`
    flex: 1;
`,Yh=C.button`
    min-width: 74px;
    padding: 6px 14px;
    border: 1px solid var(--border-color-hover);
    border-radius: var(--radius-sm);
    background: ${({$primary:e})=>e?`rgba(var(--accent-rgb), 0.18)`:`var(--bg-input)`};
    color: ${({$primary:e})=>e?`var(--accent-primary)`:`var(--text-primary)`};
    font: inherit;
    font-size: 12px;
    cursor: pointer;
    transition: background 130ms ease;

    &:hover:not(:disabled) {
        background: var(--bg-card-hover);
    }

    &:disabled {
        opacity: 0.5;
        cursor: default;
    }
`;function Xh(){let e=O(),[t,n]=(0,W.useState)(null);(0,W.useEffect)(()=>pr(`fs.elevation.ask`,e=>n(e)),[]);let r=e=>{let r=t;n(null),r&&E.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:case`deleteRecycle`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`shortcut`:return e(`create_shortcut`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return(0,Y.jsx)(He,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function Zh(){let e=O(),[t,n]=(0,W.useState)(null),[r,i]=(0,W.useState)(``),a=(0,W.useRef)(null),o=(0,W.useRef)(null);(0,W.useEffect)(()=>(De((e,t)=>new Promise(r=>{a.current=r,i(``),n({archive:e,wrong:t})})),()=>De(null)),[]),(0,W.useEffect)(()=>{t&&window.setTimeout(()=>o.current?.focus(),0)},[t]);let s=e=>{let t=a.current;a.current=null,n(null),t?.(e)};if(!t)return null;let c=()=>{r.length>0&&s(r)};return(0,Yi.createPortal)((0,Y.jsx)(Qh,{onPointerDown:e=>{e.target===e.currentTarget&&s(null)},children:(0,Y.jsxs)($h,{role:`dialog`,"aria-modal":`true`,children:[(0,Y.jsx)(eg,{children:e(`archive_password`)}),(0,Y.jsx)(tg,{children:t.wrong?e(`that_password_did_not_open_the_archive_try_again`):e(`this_archive_is_encrypted_enter_its_password`)}),(0,Y.jsx)(ng,{title:t.archive,children:t.archive}),(0,Y.jsx)(rg,{onChange:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),c()):e.key===`Escape`&&(e.preventDefault(),s(null))},ref:o,spellCheck:!1,type:`password`,value:r}),(0,Y.jsxs)(ig,{children:[(0,Y.jsx)(ag,{onClick:()=>s(null),type:`button`,children:e(`cancel`)}),(0,Y.jsx)(og,{disabled:r.length===0,onClick:c,type:`button`,children:e(`ok`)})]})]})}),document.body)}var Qh=C.div`
    ${Pn}
    z-index: 3000;
    display: grid;
    place-items: center;
    padding: 24px;
`,$h=C.div`
    width: min(430px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${Kn}
`,eg=C.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,tg=C.p`
    margin: 0 0 8px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,ng=C.div`
    margin-bottom: 10px;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,rg=C.input`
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
`,ig=C.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 16px;
`,ag=C.button`
    min-width: 84px;
    padding: 7px 12px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-secondary);
    font: inherit;
    font-size: 12px;
    cursor: pointer;
    transition: border-color 130ms ease, color 130ms ease;

    &:hover:not(:disabled) {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }

    &:disabled {
        opacity: 0.45;
        cursor: default;
    }
`,og=C(ag)`
    border-color: rgba(var(--accent-rgb), 0.45);
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--text-primary);
`;function sg({query:e,mode:t,matchCase:n,regex:r,total:i,current:a,focusToken:o,compact:s=!1,placeholder:c,onQuery:l,onPrevious:u,onNext:d,onMatchCase:f,onRegex:p,onMode:m,onClose:h,onSelectMatches:g}){let _=O(),v=(0,W.useRef)(null),y=c??_(`search_this_folder`);(0,W.useEffect)(()=>{let e=v.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[o]);let b=e=>{e(),v.current?.focus()};return(0,Y.jsxs)(cg,{children:[(0,Y.jsx)($n,{}),(0,Y.jsx)(lg,{"aria-label":y,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?u():d()),e.key===`Escape`&&(e.preventDefault(),h())},placeholder:y,ref:v,spellCheck:!1,value:e}),!s&&(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(ug,{children:i===0?`0/0`:`${a+1}/${i}`}),g&&(0,Y.jsx)(dg,{disabled:i===0,onClick:g,title:_(`select_all_matches`),type:`button`,children:(0,Y.jsx)(Mt,{size:12})}),(0,Y.jsx)(dg,{$chevron:!0,onClick:()=>b(u),title:_(`previous_match_shift_enter`),type:`button`,children:(0,Y.jsx)(Xn,{size:12})}),(0,Y.jsx)(dg,{$chevron:!0,$down:!0,onClick:()=>b(d),title:_(`next_match_enter`),type:`button`,children:(0,Y.jsx)(Xn,{size:12})})]}),(0,Y.jsx)(fg,{$on:n,onClick:()=>b(f),title:_(`match_case`),type:`button`,children:`Aa`}),(0,Y.jsx)(fg,{$on:r,onClick:()=>b(p),title:_(`regular_expression`),type:`button`,children:`.*`}),!s&&(0,Y.jsx)(pg,{$on:t===`hide`,onClick:()=>b(m),title:_(t===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:t===`hide`?(0,Y.jsx)(Bt,{size:12}):(0,Y.jsx)(an,{size:12})}),(0,Y.jsx)(dg,{onClick:h,title:_(`close_search_esc`),type:`button`,children:(0,Y.jsx)(Dn,{size:12})})]})}var cg=C.div`
    position: absolute;
    top: 10px;
    right: 16px;
    z-index: 20;
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 5px 6px 5px 9px;
    ${Bn}
    color: var(--text-muted);
    ${_n}
`,lg=C.input`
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
`,ug=C.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,dg=C.button`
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
`,fg=C.button`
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
`,pg=C(fg)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function mg({path:e,label:t,icon:n,focusToken:r,onNavigate:i,onContextMenu:a}){let o=O(),s=ui(),[c,l]=(0,W.useState)(!1),[u,d]=(0,W.useState)(``),[f,p]=(0,W.useState)([]),[m,h]=(0,W.useState)(0),[g,_]=(0,W.useState)(null),[v,y]=(0,W.useState)(null),b=Cf(),x=(0,W.useRef)(null),S=(0,W.useRef)(null),C=(0,W.useRef)(0),w=Pc(e),T=w?b[`${w.deviceId}/${w.shareId}`]??null:null;(0,W.useEffect)(()=>{c||d(e.replace(/\\/g,`/`))},[e,c]),(0,W.useEffect)(()=>{r&&r!==C.current&&(C.current=r,d(e.replace(/\\/g,`/`)),l(!0))},[r,e]),(0,W.useEffect)(()=>{c&&x.current?.select()},[c]),(0,W.useEffect)(()=>{if(!c)return;let e=()=>l(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[c]);let E=()=>{d(e.replace(/\\/g,`/`)),l(!0)},D=t=>{let n=u.trim(),r=!!(t?.ctrlKey||t?.metaKey);l(!1),n.length>0&&(n!==e||r)&&i(n,r)};(0,W.useEffect)(()=>{if(!c){p([]);return}let e=vg(u);if(!e){p([]);return}let t=!1,n=window.setTimeout(()=>{F(e.parent,!1).then(n=>{if(t)return;let r=e.prefix.toLowerCase(),i=n.entries.filter(e=>e.isDirectory&&e.name.toLowerCase().startsWith(r)).sort((e,t)=>e.name.localeCompare(t.name)).slice(0,40).map(e=>({name:e.name,path:e.fullPath}));p(i),h(0)},()=>{t||p([])})},120);return()=>{t=!0,window.clearTimeout(n)}},[u,c]);let k=(e,t=!1)=>{l(!1),i(e.path,t)};if((0,W.useLayoutEffect)(()=>{if(!c){_(null);return}let e=()=>{let e=S.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);_({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[c]),c)return(0,Y.jsxs)(wg,{onPointerDown:e=>e.stopPropagation(),ref:S,children:[(0,Y.jsxs)(Og,{children:[(0,Y.jsx)(`input`,{onChange:e=>d(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&f.length>0)e.preventDefault(),h(e=>(e+1)%f.length);else if(e.key===`ArrowUp`&&f.length>0)e.preventDefault(),h(e=>(e-1+f.length)%f.length);else if(e.key===`Tab`&&f.length>0){e.preventDefault();let t=f[Math.min(m,f.length-1)];d(`${t.path.replace(/\\/g,`/`)}/`)}else e.key===`Enter`?f.length>0?k(f[Math.min(m,f.length-1)],e.ctrlKey||e.metaKey):D(e):e.key===`Escape`&&(f.length>0?p([]):l(!1))},ref:x,spellCheck:!1,value:u}),(0,Y.jsx)(kg,{onClick:()=>l(!1),title:o(`cancel`),type:`button`,children:(0,Y.jsx)(Dn,{size:12})}),(0,Y.jsx)(kg,{$apply:!0,onClick:D,onPointerDown:e=>e.stopPropagation(),title:o(`open_this_path`),type:`button`,children:(0,Y.jsx)(Mt,{size:14})})]}),f.length>0&&g&&(0,Yi.createPortal)((0,Y.jsx)(Tg,{onPointerDown:e=>e.stopPropagation(),style:{left:g.left,top:g.top,width:g.width},children:f.map((e,t)=>(0,Y.jsxs)(Eg,{$active:t===m,onClick:t=>k(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>h(t),type:`button`,children:[(0,Y.jsx)(ic,{isDirectory:!0,name:e.name,path:e.path,size:14}),(0,Y.jsx)(Dg,{children:e.name})]},e.path))}),document.body)]});let A=t?[{label:t,path:e,icon:n}]:hg(e,T)??_g(e,s.places);return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(yg,{onClick:E,title:o(`click_to_type_a_path`),children:A.map((t,n)=>(0,Y.jsxs)(bg,{$last:n===A.length-1,children:[n>0&&(0,Y.jsx)(Sg,{children:(0,Y.jsx)(Xn,{size:9})}),(0,Y.jsxs)(Cg,{onClick:n=>{n.stopPropagation();let r=n.ctrlKey||n.metaKey;(r||t.path!==e)&&i(t.path,r)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),a?a(t.path,e.clientX,e.clientY):y({x:e.clientX,y:e.clientY,path:t.path})},type:`button`,children:[t.place?(0,Y.jsx)(xg,{children:(0,Y.jsx)(as,{place:t.place,size:13})}):t.icon&&(0,Y.jsx)(xg,{children:t.icon}),t.label]})]},t.path))}),v&&(0,Y.jsx)(Xi,{items:[{label:o(`open`),icon:(0,Y.jsx)(xn,{size:14}),onSelect:()=>i(v.path)},{label:o(`open_in_new_tab`),icon:(0,Y.jsx)(Yn,{size:14}),onSelect:()=>i(v.path,!0)},{label:o(`copy_as_path`),icon:(0,Y.jsx)(kt,{size:14}),separatorBefore:!0,onSelect:()=>void navigator.clipboard.writeText(v.path)},...Df(v.path)?[{label:o(`open_with`),icon:(0,Y.jsx)(jt,{size:14}),onSelect:()=>void at(v.path)},{label:o(`properties`),icon:(0,Y.jsx)(zn,{size:14}),onSelect:()=>void it([v.path])}]:[]],onClose:()=>y(null),x:v.x,y:v.y})]})}function hg(e,t){let n=Pc(e);if(!n)return null;let r=Fc(n.deviceId,n.shareId),i=[{label:t?.device??n.deviceId,path:r,icon:(0,Y.jsx)(en,{size:13})},{label:t?.share??n.shareId,path:r}],a=r;for(let e of n.path.split(`/`).filter(Boolean))a=`${a}/${encodeURIComponent(e)}`,i.push({label:e,path:a});return i}function gg(e){let t=e.includes(`\\`)?`\\`:`/`,n=e.split(/[\\/]/).filter(e=>e.length>0),r=[],i=t===`\\`?``:`/`;return n.forEach((e,n)=>{i=t===`\\`?n===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`:i===`/`?`/${e}`:`${i}/${e}`,r.push({label:e,path:i})}),r}function _g(e,t){let r=gg(e),i=-1,a=null;for(let e of Object.values(t)){if(e.name.trim().length===0)continue;let t=r.findIndex(t=>n(t.path,e.path));t>i&&(i=t,a=e)}return a&&i>=0&&r.splice(0,i+1,{label:a.name,path:r[i].path,place:a}),r}function vg(e){if(Df(e)||Nc(e))return null;let t=Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var yg=C.div`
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
`,bg=C.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,xg=C.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,Sg=C.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,Cg=C.button`
    display: inline-flex;
    align-items: center;
    padding: 4px 8px;
    border: 0;
    border-radius: 999px;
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
`,wg=C.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,Tg=C.div`
    position: fixed;
    z-index: 2600;
    max-height: 280px;
    padding: 4px;
    overflow-y: auto;
    ${Bn}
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
`,Eg=C.button`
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
`,Dg=C.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Og=C.div`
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
`,kg=C.button`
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
`;function Ag({places:e,drives:r,recent:i,recentLimit:a,currentPath:o,activeKind:s,homePath:c=``,version:l=0,historyVersion:d=0,hiddenViews:f=[],hiddenPanels:p=[],asideRef:m,onNavigate:g,onOpenView:_}){let[y,b]=(0,W.useState)([]),x=O(),[S,C]=(0,W.useState)(null),w=ui();(0,W.useEffect)(()=>{pe().then(e=>{C(e),b(ns(e).filter(e=>e.pinned))},()=>{C(null),b([])})},[l]),(0,W.useEffect)(()=>{if(!E.available)return;let e=y.filter(e=>e.kind===`home`||e.kind===`folder`).map(e=>e.path||c).filter(e=>e.length>0);return E.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>E.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[y,c]);let T=t=>t.id===`quick`?e:(t.places??[]).map(t=>{let r=e.find(e=>n(e.path,t));return{name:S?.placeNames?.[t]??r?.name??(v(t)||t),path:t,kind:`folder`,icon:r?.icon??S?.placeIcons?.[t]??null}}),D=s===`files`;return(0,Y.jsxs)(Rg,{ref:m,onKeyDown:e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},children:[(0,Y.jsxs)(zg,{children:[!f.includes(`home`)&&(0,Y.jsxs)(Wg,{$active:s===`home`,"data-sidebar-active":s===`home`?`true`:void 0,onClick:e=>_(`home`,Vr(e)),title:x(`overview`),type:`button`,children:[(0,Y.jsx)(gn,{}),(0,Y.jsx)(Kg,{children:x(`overview`)})]}),!f.includes(`recycle`)&&(0,Y.jsxs)(Wg,{$active:s===`recycle`,"data-sidebar-active":s===`recycle`?`true`:void 0,onClick:e=>_(`recycle`,Vr(e)),title:x(`recycle_bin`),type:`button`,children:[(0,Y.jsx)(Kt,{}),(0,Y.jsx)(Kg,{children:x(`recycle_bin`)})]}),!f.includes(`gallery`)&&(0,Y.jsxs)(Wg,{$active:s===`gallery`,"data-sidebar-active":s===`gallery`?`true`:void 0,onClick:e=>_(`gallery`,Vr(e)),title:x(`gallery`),type:`button`,children:[(0,Y.jsx)(Gn,{}),(0,Y.jsx)(Kg,{children:x(`gallery`)})]}),!f.includes(`history`)&&(0,Y.jsxs)(Wg,{$active:s===`history`,"data-sidebar-active":s===`history`?`true`:void 0,onClick:e=>_(`history`,Vr(e)),title:x(`history`),type:`button`,children:[(0,Y.jsx)(tn,{}),(0,Y.jsx)(Kg,{children:x(`history`)})]})]}),y.filter(e=>!p.includes(e.kind)).map(e=>(0,Y.jsxs)(Vg,{children:[(0,Y.jsxs)(Wg,{as:`div`,$active:!1,children:[(0,Y.jsx)(Gg,{children:(0,Y.jsx)(is,{panel:e,size:16})}),(0,Y.jsx)(Kg,{children:x(e.title)})]}),(0,Y.jsx)(Hg,{children:(0,Y.jsxs)(Ug,{children:[e.kind===`quick`&&T(e).map(e=>(0,Y.jsxs)(Wg,{$active:D&&n(o,e.path),"data-sidebar-active":D&&n(o,e.path)?`true`:void 0,onClick:t=>g(e.path,Vr(t)),title:e.path,type:`button`,children:[(0,Y.jsx)(as,{place:e}),(0,Y.jsx)(Kg,{children:e.name})]},e.path)),e.kind===`recent`&&i.slice(0,a).map(e=>{let t=di(w,e.path);return(0,Y.jsxs)(Wg,{$active:D&&n(o,e.path),onClick:t=>e.isDirectory?g(e.path,Vr(t)):void de(e.path),title:e.path,type:`button`,children:[t&&w.useIcons?(0,Y.jsx)(as,{place:t}):(0,Y.jsx)(ic,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,Y.jsx)(Kg,{children:t?.name||e.name})]},e.path)}),e.kind===`frequent`&&(0,Y.jsx)(Ng,{historyVersion:d,onNavigate:g}),e.kind===`drives`&&r.map(e=>{let r=e.totalSize>0?1-e.freeSpace/e.totalSize:0;return(0,Y.jsxs)(Wg,{$active:D&&n(o,e.name),onClick:t=>g(e.name,Vr(t)),title:e.name,type:`button`,children:[(0,Y.jsx)(Qt,{}),(0,Y.jsxs)(Kg,{children:[u(e),(0,Y.jsxs)(qg,{children:[h(e.freeSpace),` free`]}),(0,Y.jsx)(Jg,{children:(0,Y.jsx)(Yg,{$used:r,$tone:t(r)})})]})]},e.name)}),e.kind===`favorites`&&(0,Y.jsx)(Fg,{favorites:S?.favorites??[],onNavigate:g}),e.kind===`share`&&(0,Y.jsx)(Pg,{onNavigate:g}),(e.kind===`home`||e.kind===`folder`)&&(0,Y.jsx)(Ig,{onNavigate:g,path:e.path||c})]})})]},e.id)),!f.includes(`settings`)&&(0,Y.jsx)(Bg,{children:(0,Y.jsxs)(Wg,{$active:s===`settings`,"data-sidebar-active":s===`settings`?`true`:void 0,onClick:e=>_(`settings`,Vr(e)),title:x(`settings`),type:`button`,children:[(0,Y.jsx)(zn,{}),(0,Y.jsx)(Kg,{children:x(`settings`)})]})})]})}var jg=10,Mg=40;function Ng({historyVersion:e=0,onNavigate:t}){let n=O(),[r,i]=(0,W.useState)(null),a=ui();return(0,W.useEffect)(()=>{xe().then(i,()=>i([]))},[e]),(r??[]).slice(0,15).map(e=>{let r=di(a,e.path);return(0,Y.jsxs)(Wg,{$active:!1,onClick:n=>t(e.path,Vr(n)),title:b(n,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),type:`button`,children:[r&&a.useIcons?(0,Y.jsx)(as,{place:r}):(0,Y.jsx)(ic,{isDirectory:!0,name:e.name,path:e.path,size:18}),(0,Y.jsx)(Kg,{children:r?.name||e.name})]},e.path)})}function Pg({onNavigate:e}){let t=O(),[n,r]=(0,W.useState)(null);(0,W.useEffect)(()=>{Hc().then(r,()=>r([]))},[]),(0,W.useEffect)(()=>E.on(e=>{e.type===`share.peers`&&Hc().then(r,()=>void 0)}),[]);let i=(n??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return i.length===0?(0,Y.jsx)(Wg,{as:`div`,$active:!1,children:(0,Y.jsx)(Kg,{children:t(`nothing_is_shared_yet`)})}):(0,Y.jsx)(Y.Fragment,{children:i.map(({peer:t,share:n})=>(0,Y.jsxs)(Wg,{$active:!1,onClick:r=>e(Fc(t.id,n.id),Vr(r)),title:`${t.name} · ${n.name}`,type:`button`,children:[(0,Y.jsx)(en,{size:16}),(0,Y.jsxs)(Kg,{children:[n.name,(0,Y.jsx)(qg,{children:t.name})]})]},`${t.id}:${n.id}`))})}function Fg({favorites:e,onNavigate:t}){let n=O(),r=ui();return e.length===0?(0,Y.jsx)(Wg,{as:`div`,$active:!1,children:(0,Y.jsx)(Kg,{children:n(`no_favorites_yet`)})}):(0,Y.jsx)(Y.Fragment,{children:e.map(e=>{let n=di(r,e.path);return(0,Y.jsxs)(Wg,{$active:!1,onClick:n=>e.isDirectory?t(e.path,Vr(n)):void de(e.path),title:e.path,type:`button`,children:[n&&r.useIcons?(0,Y.jsx)(as,{place:n}):(0,Y.jsx)(ic,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,Y.jsx)(Kg,{children:n?.name||e.name})]},e.path)})})}function Ig({path:e,onNavigate:t}){let[r,i]=(0,W.useState)(null);(0,W.useEffect)(()=>{e&&(i(null),F(e,!1).then(i,()=>i(null)))},[e]),(0,W.useEffect)(()=>{if(e&&E.available)return pr(`fs.changed`,t=>{typeof t?.path==`string`&&n(t.path,e)&&F(e,!1).then(i,()=>void 0)})},[e]);let a=r?.entries??[],o=a.filter(e=>e.isDirectory).slice(0,jg),s=a.filter(e=>!e.isDirectory).slice(0,Mg);return(0,Y.jsxs)(Y.Fragment,{children:[o.map(e=>(0,Y.jsx)(Lg,{entry:e,onNavigate:t},e.fullPath)),s.map(e=>(0,Y.jsx)(Lg,{entry:e,onNavigate:t},e.fullPath))]})}function Lg({entry:e,onNavigate:t}){let n=ui(),r=di(n,e.fullPath);return(0,Y.jsxs)(Wg,{$active:!1,onClick:n=>e.isDirectory?t(e.fullPath,Vr(n)):void de(e.fullPath),title:e.fullPath,type:`button`,children:[r&&n.useIcons?(0,Y.jsx)(as,{place:r}):(0,Y.jsx)(ic,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:18}),(0,Y.jsx)(Kg,{children:r?.name||e.name})]})}var Rg=C.aside`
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

    &:not(:hover):not(:focus-within) ${()=>qg},
    &:not(:hover):not(:focus-within) ${()=>Jg} {
        display: none;
    }

    &:hover span,
    &:focus-within span {
        opacity: 1;
    }
`,zg=C.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,Bg=C(zg)`
    margin-top: auto;
`,Vg=C.div`
    display: flex;
    flex-direction: column;
`,Hg=C.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${Rg}:hover ${Vg}:hover > &,
    ${Rg}:focus-within ${Vg}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,Ug=C.div`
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
`,Wg=C.button`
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
`,Gg=C.span`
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
`,Kg=C.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,qg=C.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,Jg=C.span`
    display: block;
    width: 100%;
    height: 3px;
    margin-top: 1px;
    border-radius: 2px;
    background: rgba(148, 163, 184, 0.18);
    overflow: hidden;
`,Yg=C.span`
    display: block;
    width: ${({$used:e})=>Math.min(Math.max(e,0),1)*100}%;
    height: 100%;
    border-radius: 2px;
    background: ${({$tone:e})=>e};
    /* A refreshed usage figure slides to its new length instead of snapping, so the bar reads
       as the same bar getting longer or shorter rather than a different one being drawn. */
    transition: width 130ms ease;
`;function Xg({tabs:e,onRestore:t,open:n,onOpenChange:r,shortcut:i=``}){let a=O(),o=Nf(),s=(0,W.useRef)(null),c=r;return(0,W.useEffect)(()=>{if(!n)return;let e=e=>{s.current?.contains(e.target)||c(!1)},t=()=>c(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[n]),(0,Y.jsxs)(Zg,{ref:s,children:[(0,Y.jsx)(Qg,{$active:n,"data-shortcut":i||void 0,onClick:()=>c(!n),title:a(`recently_closed_tabs`),type:`button`,children:(0,Y.jsx)(Ft,{size:15})}),n&&(0,Y.jsxs)($g,{children:[(0,Y.jsxs)(e_,{children:[(0,Y.jsxs)(t_,{children:[(0,Y.jsx)(Ft,{size:12}),a(`recently_closed_tabs`)]}),(0,Y.jsx)(n_,{onClick:()=>c(!1),title:a(`close`),type:`button`,children:(0,Y.jsx)(Dn,{size:10})})]}),e.length===0?(0,Y.jsx)(c_,{children:a(`no_recently_closed_tabs`)}):(0,Y.jsx)(r_,{children:[...e].reverse().map((n,r)=>{let i=e.length-1-r,a=kf(n);return(0,Y.jsxs)(i_,{onClick:()=>{c(!1),t(i)},title:n,type:`button`,children:[(0,Y.jsx)(jf,{location:n}),(0,Y.jsxs)(a_,{children:[(0,Y.jsx)(o_,{children:o(n)}),(0,Y.jsx)(s_,{children:a?o(n):n})]})]},`${i}-${n}`)})})]})]})}var Zg=C.div`
    position: relative;
    display: flex;
`,Qg=C.button`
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
`,$g=C.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 390px;
    max-height: 440px;
    overflow: hidden;
    ${Bn}
    ${An}
`,e_=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,t_=C.span`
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
`,n_=C.button`
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border: 0;
    border-radius: 5px;
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;
    transition: background 120ms ease, color 120ms ease;

    &:hover {
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`,r_=C.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
`,i_=C.button`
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
    transition: background 120ms ease;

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
`,a_=C.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,o_=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,s_=C.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,c_=C.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`;function l_({tabs:e,groups:t,savedGroups:n,onSelect:r,onRestoreGroup:i,onOpenHistory:a,open:o,onOpenChange:s}){let c=O(),l=(0,W.useRef)(null),u=s;return(0,W.useEffect)(()=>{if(!o)return;let e=e=>{l.current?.contains(e.target)||u(!1)},t=()=>u(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[o]),(0,Y.jsxs)(d_,{ref:l,children:[(0,Y.jsx)(f_,{$active:o,onClick:()=>u(!o),title:c(`all_tabs`),type:`button`,children:(0,Y.jsx)(Jt,{size:15})}),o&&(0,Y.jsxs)(p_,{children:[(0,Y.jsxs)(m_,{children:[(0,Y.jsxs)(h_,{children:[(0,Y.jsx)(Jt,{size:12}),c(`all_tabs`)]}),(0,Y.jsx)(g_,{onClick:()=>u(!1),title:c(`close`),type:`button`,children:(0,Y.jsx)(Dn,{size:10})})]}),(0,Y.jsxs)(__,{children:[(0,Y.jsx)(v_,{children:c(`open_tabs`)}),e.map(e=>{let n=e.groupId?t.find(t=>t.id===e.groupId):void 0;return(0,Y.jsxs)(y_,{onClick:()=>{u(!1),r(e.id)},title:e.path||e.title,type:`button`,children:[(0,Y.jsx)(b_,{children:(0,Y.jsx)(u_,{tab:e})}),(0,Y.jsxs)(x_,{children:[(0,Y.jsxs)(S_,{children:[e.pinned&&(0,Y.jsx)(C_,{children:(0,Y.jsx)(Sn,{size:9})}),e.title]}),(0,Y.jsxs)(T_,{children:[n&&(0,Y.jsxs)(E_,{children:[(0,Y.jsx)(D_,{$color:n.color}),n.name]}),(0,Y.jsx)(w_,{children:e.path})]})]})]},e.id)}),(0,Y.jsx)(v_,{children:c(`saved_groups`)}),n.length===0?(0,Y.jsx)(k_,{children:c(`no_closed_groups`)}):n.map((e,t)=>(0,Y.jsxs)(y_,{onClick:()=>{u(!1),i(t)},title:`${e.name} (${e.count})`,type:`button`,children:[(0,Y.jsx)(b_,{children:(0,Y.jsx)(O_,{$color:e.color})}),(0,Y.jsxs)(x_,{children:[(0,Y.jsx)(S_,{children:e.name}),(0,Y.jsx)(w_,{children:b(c,e.count,`k_1_item`,`count_items`)})]})]},`${e.name}-${t}`))]}),(0,Y.jsxs)(A_,{onClick:e=>{u(!1),a(e.ctrlKey||e.metaKey)},title:c(`history`),type:`button`,children:[(0,Y.jsx)(tn,{size:14}),c(`history`)]})]})]})}function u_({tab:e}){switch(e.kind){case`home`:return(0,Y.jsx)(Ot,{size:13});case`settings`:return(0,Y.jsx)(zn,{size:13});case`recycle`:return(0,Y.jsx)(Kt,{size:13});case`gallery`:return(0,Y.jsx)(Gn,{size:13});case`history`:return(0,Y.jsx)(tn,{size:13});default:return e.archive?(0,Y.jsx)(Mn,{size:13}):(0,Y.jsx)(U,{size:13})}}var d_=C.div`
    position: relative;
    display: flex;
`,f_=C.button`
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
`,p_=C.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 390px;
    max-height: min(70vh, 520px);
    overflow: hidden;
    ${Bn}
    ${An}
`,m_=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,h_=C.span`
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
`,g_=C.button`
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border: 0;
    border-radius: 5px;
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;
    transition: background 120ms ease, color 120ms ease;

    &:hover {
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`,__=C.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
`,v_=C.span`
    padding: 9px 12px 5px;
    font-size: 9px;
    font-weight: 600;
    color: var(--text-muted);
    letter-spacing: 0.08em;
    text-transform: uppercase;
`,y_=C.button`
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
    transition: background 120ms ease;

    &:last-child {
        border-bottom: 0;
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.08);
    }
`,b_=C.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-muted);
`,x_=C.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,S_=C.span`
    display: flex;
    align-items: center;
    gap: 5px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,C_=C.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--accent-primary);
`,w_=C.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,T_=C.span`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,E_=C.span`
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 10px;
    white-space: nowrap;
`,D_=C.span`
    width: 7px;
    height: 7px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$color:e})=>e};
`,O_=C.span`
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
`,k_=C.p`
    padding: 12px 12px 16px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,A_=C.button`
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
    transition: background 120ms ease, color 120ms ease;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }
`,j_=C.span`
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
`;function M_({tasks:e,onClear:t,onCancel:n,open:r,onOpenChange:i,shortcut:a=``}){let o=O(),s=(0,W.useRef)(null),c=e.filter(e=>e.state===`running`||e.state===`cancelling`).length,l=e.length;return(0,W.useEffect)(()=>{if(!r)return;let e=e=>{s.current?.contains(e.target)||i(!1)},t=()=>i(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[r,i]),(0,Y.jsxs)(P_,{ref:s,children:[(0,Y.jsxs)(F_,{$active:r,"data-shortcut":a||void 0,onClick:()=>i(!r),title:c>0?b(o,c,`k_1_operation_running`,`count_operations_running`):o(`status_center`),type:`button`,children:[(0,Y.jsx)(Pt,{size:13}),l>0&&(0,Y.jsx)(j_,{children:l>9?`9+`:l})]}),r&&(0,Y.jsxs)(I_,{children:[(0,Y.jsxs)(L_,{children:[(0,Y.jsxs)(R_,{children:[(0,Y.jsx)(Pt,{size:12}),o(`status_center`)]}),(0,Y.jsxs)(z_,{children:[(0,Y.jsx)(B_,{disabled:e.every(e=>e.state===`running`),onClick:t,type:`button`,children:o(`clear_finished`)}),(0,Y.jsx)(V_,{onClick:()=>i(!1),title:o(`close`),type:`button`,children:(0,Y.jsx)(Dn,{size:10})})]})]}),e.length===0?(0,Y.jsx)(U_,{children:o(`no_operations_yet`)}):(0,Y.jsx)(H_,{children:e.map(e=>(0,Y.jsx)(N_,{onCancel:n,task:e},e.id))})]})]})}function N_({task:e,onCancel:t}){let n=O(),r=e.bytesTotal>0?e.bytesTotal:e.total,i=e.bytesTotal>0?e.bytesDone:e.done,a=r>0?Math.min(100,i/r*100):0,o=e.state===`running`||e.state===`cancelling`,s=e.state===`cancelling`;return(0,Y.jsxs)(W_,{children:[(0,Y.jsxs)(G_,{children:[(0,Y.jsx)(K_,{$state:e.state,children:e.state===`done`?(0,Y.jsx)(Mt,{size:10}):e.state===`failed`?(0,Y.jsx)(Dn,{size:10}):(0,Y.jsx)(q_,{})}),(0,Y.jsx)(J_,{title:e.label,children:e.label}),s&&(0,Y.jsx)(Y_,{children:n(`cancelling`)}),!s&&e.bytesTotal>0&&(0,Y.jsxs)(Y_,{children:[h(e.bytesDone),` / `,h(e.bytesTotal)]}),!s&&e.bytesTotal===0&&e.total>0&&(0,Y.jsxs)(Y_,{children:[e.done,` / `,e.total]}),e.cancellable&&o&&(0,Y.jsx)(X_,{disabled:s,onClick:()=>t(e.id),title:n(`stop_this_operation`),type:`button`,children:(0,Y.jsx)(Dn,{size:9})})]}),o&&(0,Y.jsx)(Z_,{children:(0,Y.jsx)(Q_,{$percent:a,$indeterminate:r===0})}),e.error&&(0,Y.jsx)($_,{children:e.error})]})}var P_=C.div`
    position: relative;
    display: flex;
`,F_=C.button`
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
`,I_=C.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    width: 348px;
    max-height: 396px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    ${Bn}
    ${An}
`,L_=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,R_=C.span`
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
`,z_=C.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,B_=C.button`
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
`,V_=C.button`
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
`,H_=C.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
    padding: 4px;
`,U_=C.p`
    margin: 0;
    padding: 24px 12px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,W_=C.div`
    padding: 8px;
    border-radius: var(--radius-md);
    transition: background 130ms ease;

    ${Fn}
    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,G_=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,K_=C.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$state:e})=>e===`failed`?`rgba(239, 68, 68, 0.18)`:e===`done`?`rgba(34, 197, 94, 0.16)`:`rgba(var(--accent-rgb), 0.18)`};
    color: ${({$state:e})=>e===`failed`?`#f87171`:e===`done`?`#4ade80`:`var(--accent-primary)`};
    transition: background 130ms ease, color 130ms ease;
`,q_=C.span`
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
`,J_=C.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Y_=C.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,X_=C.button`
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
`,Z_=C.div`
    height: 4px;
    margin: 7px 0 0 26px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
`,Q_=C.div`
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
`,$_=C.p`
    margin: 5px 0 0 26px;
    color: #f87171;
    font-size: 10px;
    word-break: break-word;
`;async function ev(){if(!E.available)return[];try{return(await qe.readBlock(`/history`)).rows.map(e=>{let t=nv(e.paths);return{id:Number(e.id),label:String(e.label),paths:t.length>0?t.split(``):[],at:Number(e.at),applied:Number(e.applied)!==0,restorable:Number(e.restorable)!==0}})}catch{return(await E.request(`fs.history.list`)).entries}}async function tv(e){return E.available?(await E.request(`fs.history.undoTo`,{id:e})).ok:!1}function nv(e){return typeof e==`string`?e:``}function rv({open:e,onOpenChange:t,shortcut:n=``}){let r=O(),[i,a]=(0,W.useState)([]),[o,s]=(0,W.useState)(!1),c=(0,W.useRef)(null),l=t,u=()=>void ev().then(a,()=>a([]));(0,W.useEffect)(()=>{if(!e)return;u();let t=window.setInterval(u,1e3),n=e=>{c.current?.contains(e.target)||l(!1)},r=()=>l(!1);return window.addEventListener(`pointerdown`,n),window.addEventListener(`blur`,r),()=>{window.clearInterval(t),window.removeEventListener(`pointerdown`,n),window.removeEventListener(`blur`,r)}},[e]);let d=async e=>{s(!0);try{await tv(e),u()}finally{s(!1)}};return(0,Y.jsxs)(ov,{ref:c,children:[(0,Y.jsx)(sv,{$active:e,"data-shortcut":n||void 0,onClick:()=>l(!e),title:r(`history`),type:`button`,children:(0,Y.jsx)(tn,{size:14})}),e&&(0,Y.jsxs)(cv,{children:[(0,Y.jsxs)(lv,{children:[(0,Y.jsxs)(uv,{children:[(0,Y.jsx)(tn,{size:12}),r(`history`)]}),(0,Y.jsx)(dv,{onClick:()=>l(!1),title:r(`close`),type:`button`,children:(0,Y.jsx)(Dn,{size:10})})]}),i.length===0?(0,Y.jsx)(bv,{children:r(`no_operations_yet`)}):(0,Y.jsx)(fv,{children:i.map(e=>(0,Y.jsxs)(pv,{children:[(0,Y.jsxs)(mv,{children:[(0,Y.jsxs)(hv,{children:[(0,Y.jsx)(av,{label:e.label}),iv(r,e.label)]}),(0,Y.jsx)(gv,{children:m(e.at)})]}),e.paths.length>0&&(0,Y.jsxs)(_v,{title:e.paths.join(`
`),children:[e.paths.slice(0,3).join(` · `),e.paths.length>3?` +${e.paths.length-3}`:``]}),(0,Y.jsx)(vv,{children:(0,Y.jsx)(yv,{disabled:!e.applied||!e.restorable||o,onClick:()=>void d(e.id),type:`button`,children:r(`undo`)})})]},e.id))})]})]})}function iv(e,t){if(t===`new_folder`)return e(`new_folder`);if(t===`new_file`)return e(`new_file`);if(t===`new_shortcut`)return e(`new_shortcut`);if(t===`paste_text`)return e(`paste_text`);if(t===`paste_image`)return e(`paste_image`);let n=t.match(/^(Move|Copy|Delete) (\d+) item\(s\)$/);if(n){let t=n[1],r=Number(n[2]);return e(t===`move`?`move_count_items`:t===`copy`?`copy_count_items`:`delete_count_items`,{count:r})}let r=t.match(/^Compress (.+)$/);if(r)return`${e(`compress`)} ${r[1]}`;let i=t.match(/^Rename (.+)$/);return i?`${e(`rename`)} ${i[1]}`:t}function av({label:e}){return e.startsWith(`delete`)?(0,Y.jsx)(Kt,{size:13}):e.startsWith(`move`)||e.startsWith(`copy`)?(0,Y.jsx)(kt,{size:13}):e.startsWith(`rename`)?(0,Y.jsx)(Nn,{size:13}):e.startsWith(`compress`)?(0,Y.jsx)(Mn,{size:13}):e.startsWith(`new`)?(0,Y.jsx)(Yn,{size:13}):(0,Y.jsx)(xn,{size:13})}var ov=C.div`
    position: relative;
    display: flex;
`,sv=C.button`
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
`,cv=C.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 390px;
    max-height: 440px;
    overflow: hidden;
    ${Bn}
    ${An}
`,lv=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,uv=C.span`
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
`,dv=C.button`
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border: 0;
    border-radius: 5px;
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;
    transition: background 120ms ease, color 120ms ease;

    &:hover {
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`,fv=C.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
`,pv=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 12px;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);

    &:last-child {
        border-bottom: 0;
    }
`,mv=C.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
`,hv=C.span`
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
`,gv=C.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,_v=C.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,vv=C.div`
    display: flex;
    justify-content: flex-end;
`,yv=C.button`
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
`,bv=C.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,xv=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(xv||{}),Sv=[0,1],Cv=[1,0],wv=[2,3],Tv=[3,2],Ev={L:Sv,M:Cv,Q:wv,H:Tv},Dv=/^\d*$/,Ov=/^[A-Z0-9 $%*+./:-]*$/,kv=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,Av=1,jv=40,Mv=3,Nv=3,Pv=40,Fv=10,Iv=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],Lv=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],Rv=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<Av||e>jv)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,xv.Timing),this.setFunctionModule(e,6,e%2==0,xv.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,Bv(r,e));this.setFunctionModule(8,7,Bv(r,6)),this.setFunctionModule(8,8,Bv(r,7)),this.setFunctionModule(7,8,Bv(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,Bv(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,Bv(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,Bv(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=Bv(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,xv.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,xv.Alignment)}setFunctionModule(e,t,n,r=xv.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==ty(t,n))throw RangeError(`Invalid argument`);let r=Lv[n[0]][t],i=Iv[n[0]][t],a=Math.floor(ey(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=ny(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=ry(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(ey(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=Bv(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?(r++,r===5?e+=Mv:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*Pv),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*Pv}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?(r++,r===5?e+=Mv:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*Pv),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*Pv}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=Nv)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*Fv,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function zv(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function Bv(e,t){return!!(e>>>t&1)}var Vv=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},Hv=[1,10,12,14],Uv=[2,9,11,13],Wv=[4,8,16,16];function Gv(e,t){return e[Math.floor((t+7)/17)+1]}function Kv(e){let t=[];for(let n of e)zv(n,8,t);return new Vv(Wv,e.length,t)}function qv(e){if(!Xv(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);zv(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new Vv(Hv,e.length,t)}function Jv(e){if(!Zv(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=kv.indexOf(e.charAt(n))*45;r+=kv.indexOf(e.charAt(n+1)),zv(r,11,t)}return n<e.length&&zv(kv.indexOf(e.charAt(n)),6,t),new Vv(Uv,e.length,t)}function Yv(e){return e===``?[]:Xv(e)?[qv(e)]:Zv(e)?[Jv(e)]:[Kv($v(e))]}function Xv(e){return Dv.test(e)}function Zv(e){return Ov.test(e)}function Qv(e,t){let n=0;for(let r of e){let e=Gv(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function $v(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function ey(e){if(e<Av||e>jv)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function ty(e,t){return Math.floor(ey(e)/8)-Iv[t[0]][e]*Lv[t[0]][e]}function ny(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=iy(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=iy(n,2)}return t}function ry(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=iy(t,e))}return n}function iy(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function ay(e,t,n=1,r=40,i=-1,a=!0){if(!(Av<=n&&n<=r&&r<=jv)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=ty(o,t)*8,i=Qv(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[Cv,wv,Tv])a&&s<=ty(o,e)*8&&(t=e);let c=[];for(let t of e){zv(t.mode[0],4,c),zv(t.numChars,Gv(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=ty(o,t)*8;zv(0,Math.min(4,l-c.length),c),zv(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)zv(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new Rv(o,t,u,i)}function oy(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?Yv(e):Array.isArray(e)?[Kv(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=ay(c,Ev[n],i,a,o,r),u=sy({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function sy(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=xv.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}function cy(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function ly(e,t={}){let n=oy(e,t),{pixelSize:r=10,whiteColor:i=`white`,blackColor:a=`black`}=t,o=n.size*r,s=n.size*r,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`,l=[];for(let e=0;e<n.size;e++)for(let t=0;t<n.size;t++){let i=t*r,a=e*r;n.data[e][t]&&l.push(`M${i},${a}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${cy(i)}" width="${s}" height="${o}"/>`,c+=`<path fill="${cy(a)}" d="${l.join(``)}"/>`,c+=`</svg>`,c}function uy({currentFolder:e,open:t,onOpenChange:r,shortcut:i=``}){let a=O(),[o,s]=(0,W.useState)(null),[c,l]=(0,W.useState)(!1),u=(0,W.useRef)(null),d=r;(0,W.useEffect)(()=>{if(!t)return;let e=()=>void Rc().then(s,()=>void 0);e();let n=window.setInterval(e,2500),r=e=>{u.current?.contains(e.target)||d(!1)},i=()=>d(!1);return window.addEventListener(`pointerdown`,r),window.addEventListener(`blur`,i),()=>{window.clearInterval(n),window.removeEventListener(`pointerdown`,r),window.removeEventListener(`blur`,i)}},[t]),(0,W.useEffect)(()=>{let e=()=>void Rc().then(s,()=>void 0);e();let t=window.setInterval(e,5e3);return()=>window.clearInterval(t)},[]);let f=async e=>{l(!0);try{s(await e())}finally{l(!1)}},p=o?.shares.some(t=>n(t.path,e))??!1;return(0,Y.jsxs)(dy,{ref:u,children:[(0,Y.jsxs)(fy,{$active:t,"data-shortcut":i||void 0,onClick:()=>d(!t),title:a(`share_folders`),type:`button`,children:[(0,Y.jsx)(en,{size:15}),o&&o.shares.length>0&&(0,Y.jsx)(j_,{children:o.shares.length>9?`9+`:o.shares.length})]}),t&&(0,Y.jsxs)(py,{children:[(0,Y.jsxs)(my,{children:[(0,Y.jsxs)(hy,{children:[(0,Y.jsx)(Nt,{size:12}),a(`share`)]}),(0,Y.jsx)(gy,{onClick:()=>d(!1),title:a(`close`),type:`button`,children:(0,Y.jsx)(Dn,{size:10})})]}),(0,Y.jsxs)(_y,{children:[(0,Y.jsxs)(vy,{children:[(0,Y.jsx)(Ln,{size:15}),(0,Y.jsxs)(`span`,{children:[(0,Y.jsx)(`strong`,{children:o?.deviceName||a(`this_device`)}),(0,Y.jsx)(Cy,{children:o?.fingerprint??``})]})]}),o?.shares.length===0&&(0,Y.jsx)(wy,{children:a(`no_folders_are_shared_yet`)}),o?.shares.map(e=>(0,Y.jsxs)(Ty,{children:[(0,Y.jsxs)(Ey,{children:[(0,Y.jsx)(Dy,{title:e.path,children:e.name}),(0,Y.jsx)(ky,{disabled:c,onClick:()=>void f(()=>Bc(e.id)),title:a(`stop_sharing`),type:`button`,children:(0,Y.jsx)(Dn,{size:10})})]}),(0,Y.jsx)(Oy,{title:e.path,children:e.path}),(0,Y.jsxs)(Ay,{children:[(0,Y.jsxs)(jy,{$active:e.mode===`client`,onClick:()=>void f(()=>Vc(e.id,`client`)),title:a(`only_paired_devices_can_open_this_folder_in_the_app`),type:`button`,children:[(0,Y.jsx)(Ln,{size:11}),a(`app`)]}),(0,Y.jsxs)(jy,{$active:e.mode===`web`,onClick:()=>void f(()=>Vc(e.id,`web`)),title:a(`any_device_with_a_browser_can_open_this_folder`),type:`button`,children:[(0,Y.jsx)(sn,{size:11}),a(`web`)]})]})]},e.id)),(0,Y.jsxs)(My,{disabled:c||e.length===0||p,onClick:()=>void f(()=>zc(e,`client`)),title:p?a(`this_folder_is_already_shared`):e,type:`button`,children:[(0,Y.jsx)(Yn,{size:12}),a(`share_this_folder`)]}),o?.webRunning&&(0,Y.jsxs)(Ny,{children:[(0,Y.jsxs)(Py,{children:[(0,Y.jsx)(sn,{size:12}),a(`browser_access`)]}),(0,Y.jsxs)(by,{children:[(0,Y.jsx)(xy,{children:o.urls.map(e=>(0,Y.jsx)(Fy,{onClick:()=>void oe(e),type:`button`,children:e},e))}),o.preferredUrl&&(0,Y.jsx)(yy,{value:o.preferredUrl})]}),(0,Y.jsx)(Cy,{children:a(`open_one_of_these_addresses_on_any_device_on_the_same_network`)})]})]})]})]})}var dy=C.div`
    position: relative;
    display: flex;
`,fy=C.button`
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
`,py=C.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 400px;
    max-height: min(560px, 78vh);
    overflow: hidden;
    ${Bn}
    ${An}
`,my=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,hy=C.span`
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
`,gy=C.button`
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border: 0;
    border-radius: 5px;
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;
    transition: background 120ms ease, color 120ms ease;

    &:hover {
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`,_y=C.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-height: 0;
    overflow-y: auto;
    padding: 10px 12px 14px;
`,vy=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 10px;
    ${Wn}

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
`;function yy({value:e}){let t=O(),n=(0,W.useMemo)(()=>ly(e,{ecc:`M`,border:2,pixelSize:4,blackColor:`#000000`,whiteColor:`#ffffff`}),[e]);return(0,Y.jsx)(Sy,{dangerouslySetInnerHTML:{__html:n},role:`img`,title:t(`scan_the_code_to_open_this_share_on_a_phone`)})}var by=C.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,xy=C.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,Sy=C.div`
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
`,Cy=C.small`
    color: var(--text-muted);
    font-size: 10px;
    overflow-wrap: anywhere;
`,wy=C.p`
    padding: 16px 8px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,Ty=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 10px;
    ${Wn}
`,Ey=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,Dy=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Oy=C.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ky=C.button`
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
    transition: background 120ms ease, color 120ms ease;

    &:hover {
        background: rgba(232, 17, 35, 0.18);
        color: #ff8a95;
    }
`,Ay=C.div`
    display: flex;
    gap: 4px;
    margin-top: 3px;
`,jy=C.button`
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
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }
`,My=C.button`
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
    transition: background 120ms ease, color 120ms ease;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.08);
        color: var(--text-primary);
    }

    &:disabled {
        opacity: 0.45;
        cursor: default;
    }
`,Ny=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-top: 4px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--accent-rgb), 0.06);
`,Py=C.span`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,Fy=C.button`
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
`;function Iy(){let e=O();return(0,Y.jsx)(Ly,{title:e(`always_applies_to_every_folder`),children:e(`global`)})}var Ly=C.span`
    padding: 1px 6px;
    border: 1px solid rgba(148, 163, 184, 0.4);
    border-radius: 999px;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 400;
    letter-spacing: 0.04em;
    text-transform: none;
    color: var(--text-muted);
`,Ry=[...yl,{id:`linkTarget`,label:`link_target_after_the_name`}];function zy({view:e,onChange:t,columns:n,columnList:r,onColumns:i,showImages:a,onShowImages:o,global:s=!0,resetWidths:c=!0,listIconSize:l=!0,modeSwitch:u=!0,columnsPanel:d=!0,resetSizes:f,disabled:p,open:m,onOpenChange:h,shortcut:g=``}){let _=O(),[v,y]=(0,W.useState)(!1),b=m??v,x=h??y,S=(0,W.useRef)(null);(0,W.useEffect)(()=>{if(!b)return;let e=()=>x(!1),t=e=>{S.current?.contains(e.target)||x(!1)},n=e=>{e.key===`Escape`&&x(!1)};return window.addEventListener(`pointerdown`,t),window.addEventListener(`blur`,e),window.addEventListener(`keydown`,n),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`blur`,e),window.removeEventListener(`keydown`,n)}},[b]),(0,W.useEffect)(()=>{p&&x(!1)},[p]);let C=r??Ry,w=n??e?.columns??[],T=e!==void 0&&t!==void 0,E=R(),D=f?.iconSize??E.iconSize,k=f?.gridSize??E.gridSize,A=e=>{let t=new Set(w);t.has(e)?t.delete(e):t.add(e),i?.(C.map(e=>e.id).filter(e=>t.has(e)))};return(0,Y.jsxs)(Vy,{ref:S,children:[(0,Y.jsx)(Hy,{$active:b,"data-shortcut":g||void 0,disabled:p,onClick:()=>x(!b),title:_(`view`),type:`button`,children:e?.mode===`grid`?(0,Y.jsx)(on,{size:14}):(0,Y.jsx)(En,{size:14})}),b&&(0,Y.jsxs)(Uy,{children:[(0,Y.jsxs)(Wy,{children:[(0,Y.jsxs)(Gy,{children:[(0,Y.jsx)(vn,{size:12}),_(`view`)]}),(0,Y.jsx)(Ky,{onClick:()=>x(!1),title:_(`close`),type:`button`,children:(0,Y.jsx)(Dn,{size:10})})]}),(0,Y.jsxs)(qy,{children:[T&&(0,Y.jsxs)(Y.Fragment,{children:[u&&(0,Y.jsxs)(Yy,{children:[(0,Y.jsxs)(Xy,{$on:e.mode===`list`,onClick:()=>t({mode:`list`}),type:`button`,children:[(0,Y.jsx)(En,{size:12}),` `,_(`list`)]}),(0,Y.jsxs)(Xy,{$on:e.mode===`grid`,onClick:()=>t({mode:`grid`}),type:`button`,children:[(0,Y.jsx)(on,{size:12}),` `,_(`grid`)]})]}),(0,Y.jsxs)(Jy,{children:[l&&(0,Y.jsxs)(tb,{children:[(0,Y.jsxs)(rb,{children:[(0,Y.jsx)(En,{size:11}),_(`list_icon_size`),(0,Y.jsxs)(ib,{children:[e.iconSize,`px`]})]}),(0,Y.jsxs)(nb,{children:[(0,Y.jsx)(ab,{$fill:By(e.iconSize,16,48),"aria-label":_(`list_icon_size`),max:48,min:16,onChange:e=>t({iconSize:Number(e.target.value)}),step:2,type:`range`,value:e.iconSize}),(0,Y.jsx)(eb,{"aria-label":_(`reset`),disabled:e.iconSize===D,onClick:()=>t({iconSize:D}),title:_(`reset`),type:`button`,children:(0,Y.jsx)(mn,{size:11})})]})]}),(0,Y.jsxs)(tb,{children:[(0,Y.jsxs)(rb,{children:[(0,Y.jsx)(on,{size:11}),_(`grid_size`),(0,Y.jsxs)(ib,{children:[e.gridSize,`px`]})]}),(0,Y.jsxs)(nb,{children:[(0,Y.jsx)(ab,{$fill:By(e.gridSize,100,260),"aria-label":_(`grid_size`),max:260,min:100,onChange:e=>t({gridSize:Number(e.target.value)}),step:4,type:`range`,value:e.gridSize}),(0,Y.jsx)(eb,{"aria-label":_(`reset`),disabled:e.gridSize===k,onClick:()=>t({gridSize:k}),title:_(`reset`),type:`button`,children:(0,Y.jsx)(mn,{size:11})})]})]})]})]}),d&&(0,Y.jsxs)(Jy,{children:[(0,Y.jsxs)(Zy,{children:[(0,Y.jsxs)(Qy,{children:[(0,Y.jsx)(Zn,{size:11}),_(`columns`)]}),s&&(0,Y.jsx)(Iy,{}),c&&(0,Y.jsx)($y,{onClick:()=>window.dispatchEvent(new Event(`yafm.reset-column-widths`)),title:_(`reset_column_widths`),type:`button`,children:_(`reset_widths`)})]}),(0,Y.jsx)(ob,{children:C.map(e=>(0,Y.jsxs)(sb,{children:[(0,Y.jsx)(`input`,{checked:w.includes(e.id),onChange:()=>A(e.id),type:`checkbox`}),(0,Y.jsx)(`span`,{children:_(e.label)})]},e.id))})]}),a!==void 0&&o!==void 0&&(0,Y.jsxs)(Jy,{children:[(0,Y.jsxs)(Zy,{children:[(0,Y.jsxs)(Qy,{children:[(0,Y.jsx)(an,{size:11}),_(`preview_panel`)]}),s&&(0,Y.jsx)(Iy,{})]}),(0,Y.jsxs)(sb,{children:[(0,Y.jsx)(`input`,{checked:a,onChange:()=>o(!a),type:`checkbox`}),(0,Y.jsx)(`span`,{children:_(`preview_under_the_list`)})]})]})]})]})]})}var By=(e,t,n)=>Math.min(100,Math.max(0,(e-t)/(n-t)*100)),Vy=C.div`
    position: relative;
    display: flex;
    height: 100%;
`,Hy=C.button`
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
`,Uy=C.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 320px;
    max-height: min(600px, calc(100vh - 60px));
    overflow: hidden;
    ${Bn}
    ${An}
`,Wy=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
    flex-shrink: 0;
`,Gy=C.span`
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
`,Ky=C.button`
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border: 0;
    border-radius: 5px;
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;
    transition: background 120ms ease, color 120ms ease;

    &:hover {
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`,qy=C.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    min-height: 0;
    overflow-y: auto;
    padding: 10px 12px 12px;
`,Jy=C.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    ${Wn}
`,Yy=C.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,Xy=C.button`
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
`,Zy=C.div`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 1px;
`,Qy=C.span`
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
`,$y=C.button`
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

    &:hover:not(:disabled) {
        border-color: var(--border-color-hover);
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }

    &:disabled {
        opacity: 0.4;
        cursor: default;
    }
`,eb=C($y)`
    padding: 3px 7px;
    line-height: 0;

    svg {
        display: block;
    }
`,tb=C.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,nb=C.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,rb=C.span`
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--text-secondary);
    font-size: 11px;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,ib=C.span`
    margin-left: auto;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
`,ab=C.input`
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
`,ob=C.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2px 6px;
`,sb=C.label`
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
`,cb=e=>(0,Y.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,Y.jsx)(`path`,{d:`M6.5 2 3.5 5l3 3`})}),lb=e=>(0,Y.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,Y.jsx)(`path`,{d:`M3.5 2 6.5 5l-3 3`})}),ub=e=>(0,Y.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.3,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,Y.jsx)(`path`,{d:`m2 2 6 6M8 2 2 8`})}),db=e=>(0,Y.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,strokeLinecap:`round`,...e,children:(0,Y.jsx)(`path`,{d:`M2 5h6`})}),fb=e=>(0,Y.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:(0,Y.jsx)(`rect`,{height:6,width:6,x:2,y:2})}),pb=e=>(0,Y.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:[(0,Y.jsx)(`rect`,{height:6,width:6,x:3,y:1}),(0,Y.jsx)(`rect`,{height:6,width:6,x:1,y:3})]});function mb({tabs:e,activeId:t,closedTabs:n,onRestoreClosed:r,onSelect:i,onClose:a,onNewTab:o,onReorder:s,onTransferToTab:c,viewMenu:l,tasks:u,onClearTasks:d,onCancelTask:f,activityOpen:p,onActivityOpenChange:m,panel:h,onPanelChange:g,trayCount:_,trayVisible:v,onToggleTray:y,split:b,canSplit:x,onToggleSplit:S,details:C,canDetails:w,onToggleDetails:T,shortcuts:E,currentFolder:D,groups:A=[],selectedTabs:ee,onToggleGroup:te,onTabContextMenu:ne,onGroupContextMenu:re,onTabSelect:ie,onReorderGroup:ae,onReorderToEnd:j,onReorderGroupToEnd:oe,savedGroups:M=[],onRestoreSavedGroup:ce,onOpenHistory:le}){let ue=O(),de=k(),fe=se(),[pe,me]=(0,W.useState)({left:!1,right:!1}),[N,he]=(0,W.useState)(null),[ge,_e]=(0,W.useState)(null),[P,ve]=(0,W.useState)(null),[F,ye]=(0,W.useState)(null),[be,xe]=(0,W.useState)(`before`),[Se,Ce]=(0,W.useState)(null),[we,Te]=(0,W.useState)(null),I=(0,W.useRef)(null),L=(0,W.useRef)(null),Ee=(0,W.useRef)(null),De=e.find(e=>e.id===t)?.kind,Oe=De===`files`||De===`recycle`||De===`gallery`,ke=(0,W.useCallback)(()=>{let e=L.current;if(!e)return;let t=e.scrollLeft>1,n=e.scrollLeft+e.clientWidth<e.scrollWidth-1;me(e=>e.left===t&&e.right===n?e:{left:t,right:n})},[]);(0,W.useEffect)(()=>{ke();let e=L.current;if(!e)return;let t=new ResizeObserver(ke);return t.observe(e),()=>t.disconnect()},[ke,e.length]),(0,W.useEffect)(()=>()=>{I.current&&window.clearTimeout(I.current.timer)},[]),(0,W.useEffect)(()=>{Ee.current?.scrollIntoView({behavior:`smooth`,block:`nearest`,inline:`nearest`})},[t]);let Ae=e=>L.current?.scrollBy({left:e,behavior:`smooth`}),R=()=>{I.current&&window.clearTimeout(I.current.timer),I.current=null,ye(null)},je=(0,W.useRef)(void 0),Me=()=>{window.clearTimeout(je.current),je.current=void 0,ve(null)},Ne=()=>{Se||(window.clearTimeout(je.current),je.current=window.setTimeout(()=>ve(null),160))},Pe=()=>{window.clearTimeout(je.current),je.current=void 0},Fe=(e,t)=>{if(!e.collapsed)return;let n=t.getBoundingClientRect();ve({id:e.id,left:Math.max(8,Math.min(n.left,window.innerWidth-288)),top:n.bottom+5})};(0,W.useEffect)(()=>()=>window.clearTimeout(je.current),[]),(0,W.useEffect)(()=>{P&&!A.find(e=>e.id===P.id)?.collapsed&&ve(null)},[A,P]);let Ie=e=>e.groupId?A.find(t=>t.id===e.groupId):void 0,Le=[],Re=new Map;for(let n of e){let e=Ie(n);if(!e){Le.push({kind:`tab`,tab:n});continue}let r=Re.get(e.id);r||(r={kind:`group`,group:e,tabs:[]},Re.set(e.id,r),Le.push(r)),e.collapsed&&n.id!==t||r.tabs.push(n)}let ze=e=>(0,Y.jsxs)(jb,{$active:e.id===t,$dragging:N===e.id,$dropTarget:F===e.id,$dropAfter:be===`after`,$pinned:!!e.pinned,$selected:ee?.has(e.id)??!1,$split:!!e.split,draggable:!0,onDragEnter:t=>{if(!sc(t.dataTransfer)||!hb(e)||(t.preventDefault(),I.current?.id===e.id))return;R(),ye(e.id);let n=window.setTimeout(()=>{i(e.id),I.current=null},500);I.current={id:e.id,timer:n}},onDragLeave:t=>{let n=t.relatedTarget;n instanceof Node&&t.currentTarget.contains(n)||(I.current?.id===e.id||F===e.id)&&R()},onDragEnd:()=>{he(null),R()},onDragOver:t=>{if(ge||N){if(e.id!==N&&e.groupId!==ge){let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2?`after`:`before`;(F!==e.id||be!==r)&&(ye(e.id),xe(r))}t.preventDefault()}else sc(t.dataTransfer)&&hb(e)&&(t.preventDefault(),t.dataTransfer.dropEffect=t.ctrlKey?`copy`:`move`)},onDragStart:()=>he(e.id),onDrop:t=>{t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2;if(ge)ae?.(ge,e.id,r),_e(null);else if(N)s(N,e.id,r,e.groupId??null);else if(hb(e)&&sc(t.dataTransfer)){let{paths:n,move:r}=cc(t);n.length>0&&(i(e.id),c(n,e.path,!t.ctrlKey&&r))}he(null),R()},onClick:t=>{ie?ie(e.id,t):i(e.id)},onContextMenu:t=>{t.preventDefault(),ne?.(e.id,t.clientX,t.clientY)},ref:e.id===t?Ee:void 0,title:e.path||e.title,type:`button`,children:[(0,Y.jsx)(gb,{tab:e}),!e.pinned&&(0,Y.jsx)(Mb,{children:e.title}),!e.pinned&&e.partner&&(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(Nb,{children:`|`}),(0,Y.jsx)(_b,{place:e.partner.place}),(0,Y.jsx)(Mb,{children:e.partner.title})]}),!e.pinned&&(0,Y.jsx)(Pb,{"data-shortcut":Wr(E.closeTab),onClick:t=>{t.stopPropagation(),a(e.id)},title:ue(`close_tab`),children:(0,Y.jsx)(ub,{})})]},e.id),Be={onDragOver:e=>{(N||ge)&&e.preventDefault()},onDrop:e=>{(N||ge)&&(e.preventDefault(),ge?(oe?.(ge),_e(null)):N&&(j?.(N),he(null),R()))}};return(0,Y.jsxs)(vb,{children:[(0,Y.jsx)(yb,{children:(0,Y.jsx)(Ln,{size:19})}),(0,Y.jsxs)(bb,{children:[pe.left&&(0,Y.jsx)(Ab,{onClick:()=>Ae(-180),title:ue(`scroll_tabs_left`),type:`button`,children:(0,Y.jsx)(cb,{})}),(0,Y.jsx)(xb,{onScroll:ke,onWheel:e=>{let t=L.current;!t||t.scrollWidth<=t.clientWidth||t.scrollBy({left:e.deltaY||e.deltaX,behavior:`smooth`})},ref:L,children:Le.map(t=>t.kind===`group`?(0,Y.jsxs)(Sb,{$color:t.group.color,children:[(0,Y.jsxs)(Cb,{$collapsed:t.group.collapsed,draggable:!0,onClick:()=>{Me(),te?.(t.group.id)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),Me(),re?.(t.group.id,e.clientX,e.clientY)},onDragEnd:()=>_e(null),onDragOver:e=>{(ge&&ge!==t.group.id||N)&&e.preventDefault()},onDragStart:e=>{_e(t.group.id),e.dataTransfer.effectAllowed=`move`},onDrop:n=>{let r=e.filter(e=>e.groupId===t.group.id),i=n.currentTarget.getBoundingClientRect(),a=n.clientX>i.left+i.width/2,o=a?r[r.length-1]:r[0];if(ge){if(ge===t.group.id)return;n.preventDefault(),o&&ae?.(ge,o.id,a),_e(null)}else N&&!r.some(e=>e.id===N)&&(n.preventDefault(),o&&s(N,o.id,a,t.group.id),he(null))},onPointerEnter:e=>Fe(t.group,e.currentTarget),onPointerLeave:Ne,title:t.group.collapsed?ue(`expand_group`):ue(`collapse_group`),type:`button`,children:[(0,Y.jsx)(wb,{style:{background:t.group.color}}),(0,Y.jsx)(Tb,{children:t.group.name}),(0,Y.jsx)(Eb,{children:t.group.count}),(0,Y.jsx)(Db,{$collapsed:t.group.collapsed,children:(0,Y.jsx)(lb,{})})]}),t.tabs.map(ze)]},`group-${t.group.id}`):ze(t.tab))}),pe.right&&(0,Y.jsx)(Ab,{onClick:()=>Ae(180),title:ue(`scroll_tabs_right`),type:`button`,children:(0,Y.jsx)(lb,{})}),(0,Y.jsx)(Ib,{"data-shortcut":Wr(E.newTab),onClick:o,title:ue(`new_tab`),type:`button`,children:(0,Y.jsx)(Yn,{size:13})}),(0,Y.jsx)(Fb,{...Be})]}),P&&(()=>{let t=A.find(e=>e.id===P.id),n=t?e.filter(e=>e.groupId===t.id):[];return!t||n.length===0?null:(0,Yi.createPortal)((0,Y.jsx)(Ob,{onPointerEnter:Pe,onPointerLeave:Ne,style:{left:P.left,top:P.top},children:n.map(e=>(0,Y.jsxs)(kb,{$drop:we?.id===e.id?we.after?`after`:`before`:null,$dragging:Se===e.id,draggable:!0,onClick:()=>{Me(),i(e.id)},onDragEnd:()=>{Ce(null),Te(null)},onDragOver:t=>{if(!Se||Se===e.id)return;t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientY>n.top+n.height/2;(we?.id!==e.id||we.after!==r)&&Te({id:e.id,after:r}),Pe()},onDragStart:t=>{Ce(e.id),t.dataTransfer.effectAllowed=`move`,Pe()},onDrop:n=>{if(!Se||Se===e.id)return;n.preventDefault();let r=n.currentTarget.getBoundingClientRect();s(Se,e.id,n.clientY>r.top+r.height/2,t.id),Ce(null),Te(null),Pe()},type:`button`,children:[(0,Y.jsx)(gb,{tab:e}),(0,Y.jsx)(`span`,{children:e.title})]},e.id))}),document.body)})(),(0,Y.jsx)(Lb,{...fe,...Be}),(0,Y.jsxs)(Rb,{children:[(0,Y.jsx)(Bb,{$active:b,"data-shortcut":Wr(E.splitView),disabled:!x,onClick:S,title:ue(b?`close_split_view`:`split_view`),type:`button`,children:(0,Y.jsx)(Zn,{size:15})}),(0,Y.jsx)(Bb,{$active:C,"data-shortcut":Wr(E.detailsPanel),disabled:!w,onClick:T,title:ue(C?`hide_details_panel`:`show_details_panel`),type:`button`,children:(0,Y.jsx)(vn,{size:15})}),(0,Y.jsxs)(zb,{$active:v,"data-shortcut":Wr(E.fileTray),onClick:y,title:ue(v?`hide_file_tray`:`show_file_tray`),type:`button`,children:[(0,Y.jsx)(jn,{size:14}),_>0&&(0,Y.jsx)(j_,{children:_>9?`9+`:_})]}),(0,Y.jsx)(l_,{tabs:e,groups:A,savedGroups:M,onSelect:e=>i(e),onRestoreGroup:e=>ce?.(e),onOpenHistory:e=>le?.(e),open:h===`tabs`,onOpenChange:e=>g(e?`tabs`:null)}),(0,Y.jsx)(Xg,{onRestore:r,tabs:n,open:h===`closedTabs`,onOpenChange:e=>g(e?`closedTabs`:null),shortcut:Wr(E.closedTabsPanel)}),(0,Y.jsx)(rv,{open:h===`history`,onOpenChange:e=>g(e?`history`:null),shortcut:Wr(E.historyPanel)}),(0,Y.jsx)(uy,{currentFolder:D,open:h===`share`,onOpenChange:e=>g(e?`share`:null),shortcut:Wr(E.sharePanel)}),(0,Y.jsx)(M_,{tasks:u,onClear:d,onCancel:f,open:p,onOpenChange:m,shortcut:Wr(E.statusCenter)}),(0,Y.jsx)(zy,{...l,disabled:!Oe,open:h===`view`,onOpenChange:e=>g(e?`view`:null),shortcut:Wr(E.viewMenu)}),(0,Y.jsx)(Vb,{onClick:de.minimize,title:ue(`minimize`),type:`button`,children:(0,Y.jsx)(db,{})}),(0,Y.jsx)(Vb,{onClick:de.toggleMaximize,title:de.maximized?ue(`restore`):ue(`maximize`),type:`button`,children:de.maximized?(0,Y.jsx)(pb,{}):(0,Y.jsx)(fb,{})}),(0,Y.jsx)(Hb,{onClick:de.close,title:ue(`close`),type:`button`,children:(0,Y.jsx)(ub,{})})]})]})}function hb(e){return e.kind===`files`&&(!y(e.path)||x(e.path))}function gb({tab:e}){switch(e.kind){case`home`:return(0,Y.jsx)(Ot,{size:13});case`settings`:return(0,Y.jsx)(zn,{size:13});case`recycle`:return(0,Y.jsx)(Kt,{size:13});default:return e.archive?(0,Y.jsx)(Mn,{size:13}):(0,Y.jsx)(_b,{place:e.place})}}function _b({place:e}){return e?(0,Y.jsx)(as,{place:e,size:13}):(0,Y.jsx)(U,{size:13})}var vb=C.header`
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
`,yb=C.span`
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
`,bb=C.div`
    display: flex;
    align-items: flex-end;
    gap: 4px;
    min-width: 0;
    flex: 0 1 auto;
    margin-left: 10px;
    padding-top: 5px;
`,xb=C.div`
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
`,Sb=C.div`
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
`,Cb=C.button`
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
`,wb=C.span`
    width: 8px;
    height: 8px;
    flex-shrink: 0;
    border-radius: 50%;
`,Tb=C.span`
    max-width: 92px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Eb=C.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,Db=C.span`
    display: grid;
    place-items: center;
    transform: rotate(${({$collapsed:e})=>e?`0deg`:`90deg`});
    transition: transform 120ms ease;

    svg {
        width: 9px;
        height: 9px;
        stroke-width: 1.4;
    }
`,Ob=C.div`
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
    ${Hn}
`,kb=C.button`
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
`,Ab=C.button`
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
`,jb=C.button`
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
`,Mb=C.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Nb=C.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    opacity: 0.7;
`,Pb=C.span`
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
`,Fb=C.div`
    flex: 1;
    min-width: 12px;
    align-self: stretch;
`,Ib=C.button`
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
`,Lb=C.div`
    flex: 1;
    min-width: 28px;
`,Rb=C.div`
    display: flex;
    flex-shrink: 0;
`,zb=C.button`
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
`,Bb=C.button`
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
`,Vb=C.button`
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
`,Hb=C(Vb)`
    &:hover {
        background: #e81123;
        color: #fff;
    }
`;function Ub(){let[e,t]=(0,W.useState)(null),n=(0,W.useRef)(null),r=(0,W.useRef)(void 0);return(0,W.useEffect)(()=>{let e=()=>{window.clearTimeout(r.current),r.current=void 0},i=()=>{e(),n.current=null,t(null)},a=e=>{let t=e.getAttribute(`title`);t!==null&&(e.setAttribute(`data-tooltip`,t),e.removeAttribute(`title`))},o=e=>{a(e),e.querySelectorAll(`[title]`).forEach(a)},s=new MutationObserver(e=>{for(let t of e)t.type===`attributes`?t.target instanceof Element&&a(t.target):t.addedNodes.forEach(e=>{e instanceof Element&&o(e)})});s.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:[`title`],childList:!0}),document.querySelectorAll(`[title]`).forEach(a);let c=e=>e instanceof Element?e.closest(`[data-tooltip]`):null,l=(i,a)=>{let o=i.getAttribute(`data-tooltip`)??``;if(o.length===0)return;let s=i.dataset.shortcut??``;n.current=i;let c=()=>{if(n.current!==i)return;let e=i.getBoundingClientRect();t({text:o,shortcut:s,center:e.left+e.width/2,top:e.top,bottom:e.bottom})};e(),a?c():r.current=window.setTimeout(c,350)},u=e=>{let t=c(e.target);t!==n.current&&(i(),t&&l(t,!1))},d=e=>{let t=n.current;t&&(e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||i())},f=e=>{let t=c(e.target);t&&t!==n.current&&(i(),l(t,!0))},p=()=>i();return window.addEventListener(`pointerover`,u),window.addEventListener(`pointerout`,d),window.addEventListener(`focusin`,f),window.addEventListener(`focusout`,p),window.addEventListener(`pointerdown`,i,!0),window.addEventListener(`blur`,i),window.addEventListener(`scroll`,i,!0),window.addEventListener(`resize`,i),()=>{s.disconnect(),i(),window.removeEventListener(`pointerover`,u),window.removeEventListener(`pointerout`,d),window.removeEventListener(`focusin`,f),window.removeEventListener(`focusout`,p),window.removeEventListener(`pointerdown`,i,!0),window.removeEventListener(`blur`,i),window.removeEventListener(`scroll`,i,!0),window.removeEventListener(`resize`,i)}},[]),e?(0,Yi.createPortal)((0,Y.jsx)(Wb,{tooltip:e}),document.body):null}function Wb({tooltip:e}){let t=(0,W.useRef)(null),[n,r]=(0,W.useState)(()=>Math.max(8,e.center-120)),[i,a]=(0,W.useState)(()=>e.bottom+6);return(0,W.useLayoutEffect)(()=>{let n=t.current;if(!n)return;let i=n.getBoundingClientRect(),o=Math.max(8,window.innerWidth-i.width-8),s=e.bottom+6;r(Math.max(8,Math.min(e.center-i.width/2,o))),a(s+i.height<=window.innerHeight-8?s:Math.max(8,e.top-i.height-6))},[e]),(0,Y.jsxs)(Gb,{ref:t,role:`tooltip`,style:{left:n,top:i},children:[(0,Y.jsx)(Kb,{children:e.text}),e.shortcut&&(0,Y.jsx)(qb,{children:e.shortcut})]})}var Gb=C.div`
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
    ${Fn}
`,Kb=C.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 11px;
    line-height: 1.45;
`,qb=C.kbd`
    flex-shrink: 0;
    padding: 2px 6px;
    border: 1px solid var(--border-color-hover);
    border-radius: 4px;
    background: var(--bg-input);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    white-space: nowrap;
`,Jb=[{id:`ui`,label:`interface`,sample:`Yet Another File Manager`,variable:`--font-sans`,fallback:`Inter`},{id:`title`,label:`titles`,sample:`Overview · Settings`,variable:`--font-title`,fallback:`interface`},{id:`names`,label:`file_names`,sample:`holiday-photo.jpg`,variable:`--font-names`,fallback:`interface`},{id:`details`,label:`details_panel`,sample:`Size · Modified · Attributes`,variable:`--font-details`,fallback:`interface`},{id:`path`,label:`address_bar`,sample:`C:\\Users\\me\\Documents`,variable:`--font-path`,fallback:`monospace`},{id:`mono`,label:`monospace`,sample:`const answer = 42;`,variable:`--font-mono`,fallback:`JetBrains Mono`},{id:`preview`,label:`text_preview`,sample:`The quick brown fox jumps over the lazy dog.`,variable:`--font-preview`,fallback:`monospace`}];function Yb(e){return`"${e.replaceAll(`"`,``)}"`}function Xb(e){let t=document.documentElement.style;for(let n of Jb){let r=e?.[n.id]?.trim();r?t.setProperty(n.variable,`${Yb(r)}, var(--font-cjk)`):t.removeProperty(n.variable)}}async function Zb(){return E.available?(await E.request(`app.fonts`)).fonts??[]:[]}var Qb=[{id:`original`,label:`original_location`},{id:`deleted`,label:`date_deleted`},{id:`size`,label:`size`},{id:`type`,label:`type`}],$b=`yafm.recycle.columns`,ex=`yafm.recycle.preview`,tx=`yafm.recycle.mode`,nx=`yafm.recycle.gridSize`,rx=`yafm.recycle.iconSize`;function ix(){let e=Pi($b),t=Qb.map(e=>e.id);return Array.isArray(e)?t.filter(t=>e.includes(t)):t}function ax(e){Fi($b,e)}function ox(){return Pi(ex)??!0}function sx(e){Fi(ex,e)}function cx(){return Pi(tx)===`grid`?`grid`:`list`}function lx(e){Fi(tx,e)}function ux(){return Mi(nx,148)}function dx(e){Ni(nx,e)}function fx(){return Mi(rx,18)}function px(e){Ni(rx,e)}function mx({deviceName:e,code:t,onAccept:n,onReject:r}){let i=O(),a=(0,W.useRef)(null);return(0,W.useEffect)(()=>{a.current?.focus();let e=e=>{e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[n,r]),(0,Yi.createPortal)((0,Y.jsx)(hx,{children:(0,Y.jsxs)(gx,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Y.jsxs)(_x,{children:[(0,Y.jsx)(en,{size:15}),i(`pair_for_sharing`)]}),(0,Y.jsx)(vx,{children:i(`device_wants_to_pair_with_this_device_for_sharing_folders`,{device:e})}),(0,Y.jsx)(yx,{children:t}),(0,Y.jsx)(bx,{children:i(`check_that_the_other_device_shows_the_same_code_before_accepting`)}),(0,Y.jsxs)(xx,{children:[(0,Y.jsx)(Sx,{onClick:r,type:`button`,children:i(`reject`)}),(0,Y.jsx)(Cx,{onClick:n,ref:a,type:`button`,children:i(`accept`)})]})]})}),document.body)}var hx=C.div`
    ${Pn}
    z-index: 4500;
    display: grid;
    place-items: center;
    padding: 24px;
`,gx=C.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(420px, 92vw);
    padding: 18px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-elevated);
    box-shadow: var(--shadow-panel);
    ${Kn}
`,_x=C.h2`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;

    svg {
        color: var(--accent-primary);
    }
`,vx=C.p`
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.6;
`,yx=C.div`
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
`,bx=C.p`
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,xx=C.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 4px;
`,Sx=C.button`
    padding: 7px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-secondary);
    font: inherit;
    font-size: 12px;
    cursor: pointer;
    transition: border-color 130ms ease, color 130ms ease;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }
`,Cx=C(Sx)`
    border-color: transparent;
    background: var(--accent-primary);
    color: #fff;
    transition: border-color 130ms ease, color 130ms ease, filter 130ms ease;

    &:hover {
        background: var(--accent-primary);
        color: #fff;
        filter: brightness(1.08);
    }
`,wx=new Map;function Tx(e,t){let n=[],r=t;for(;r&&r!==e;){let e=r.parentElement;if(!e)return``;n.push(`${r.tagName}:${Array.prototype.indexOf.call(e.children,r)}`),r=e}return n.reverse().join(`/`)}function Ex(e,t){if(t.length===0)return null;let n=e;for(let e of t.split(`/`)){let[t,r]=e.split(`:`),i=n?.children[Number(r)];if(!i||i.tagName!==t)return null;n=i}return n instanceof HTMLElement?n:null}function Dx(e,t,n){if(!(t instanceof HTMLElement)||!e.contains(t))return;let r=Tx(e,t);if(r.length===0)return;let i=wx.get(n);i||(i=new Map,wx.set(n,i)),t.scrollTop===0&&t.scrollLeft===0?i.delete(r):i.set(r,{top:t.scrollTop,left:t.scrollLeft})}function Ox(e){wx.delete(e)}function kx(e,t){let n=wx.get(t);if(!n||n.size===0)return()=>void 0;let r=new Map(n),i=new Set,a=Date.now()+15e3,o=!1,s=()=>{o=!0;for(let e of i)window.clearTimeout(e);i.clear(),e.removeEventListener(`wheel`,s,!0),e.removeEventListener(`pointerdown`,s,!0),e.removeEventListener(`touchstart`,s,!0),e.removeEventListener(`keydown`,s,!0)},c=()=>{if(o)return;let t=!1;for(let[n,i]of r){let r=Ex(e,n);if(!r){t=!0;continue}let a=Math.max(0,r.scrollHeight-r.clientHeight),o=Math.min(i.top,a);Math.abs(r.scrollTop-o)>1&&(r.scrollTop=o),i.left>0&&(r.scrollLeft=i.left),a<i.top&&(t=!0)}if(t&&Date.now()<a){let e=window.setTimeout(()=>{i.delete(e),c()},250);i.add(e)}};return e.addEventListener(`wheel`,s,{capture:!0,passive:!0}),e.addEventListener(`pointerdown`,s,{capture:!0,passive:!0}),e.addEventListener(`touchstart`,s,{capture:!0,passive:!0}),e.addEventListener(`keydown`,s,!0),c(),s}var Ax=C.button`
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
    transition: color 130ms ease, border-color 130ms ease, background 130ms ease, transform 130ms ease, opacity 130ms ease;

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
`,jx=C.span`
    width: 1px;
    height: 20px;
    margin: 0 3px;
    background: var(--border-color);
`,Mx=`modulepreload`,Nx=function(e){return`/`+e},Px={},Fx=function(e){return e.pathname.endsWith(`.css`)},Ix=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},Lx=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Nx(t,n);let r=s(t),i=Fx(r);return Ix(Px,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:Mx,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Rx=(0,W.lazy)(()=>Lx(()=>import(`./OverviewView-bcoyBk2y.js`).then(e=>e.n).then(e=>({default:e.OverviewView})),__vite__mapDeps([0,1,2,3,4,5,6,7]))),zx=(0,W.lazy)(()=>Lx(()=>import(`./SettingsView-CgqtIHcL.js`).then(e=>({default:e.SettingsView})),__vite__mapDeps([8,1,3,4,2,5,6]))),Bx=(0,W.lazy)(()=>Lx(()=>import(`./GalleryView-CZN8ky5g.js`).then(e=>e.n).then(e=>({default:e.GalleryView})),__vite__mapDeps([9,1,3,4,2,5]))),Vx=(0,W.lazy)(()=>Lx(()=>import(`./RecycleView-Euch79gB.js`).then(e=>({default:e.RecycleView})),__vite__mapDeps([10,1,3,4,2,5,6]))),Hx=(0,W.lazy)(()=>Lx(()=>import(`./HistoryView-CpjAJvTx.js`).then(e=>({default:e.HistoryView})),__vite__mapDeps([11,1,3,4,2,5,7]))),Ux=0,Wx=new Set;function Gx(e){Wx.add(e),E.send({type:`app.navigate.done`,payload:{path:e}})}var Kx=20,qx=[`#4f8cff`,`#a855f7`,`#ec4899`,`#ef4444`,`#f59e0b`,`#22c55e`,`#14b8a6`,`#94a3b8`],Jx=[`blue`,`purple`,`pink`,`red`,`orange`,`yellow`,`green`,`teal`];function Yx(){return`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}var Xx=4e3,Zx=2e4,Qx=[{value:`0`,label:`auto`},{value:`932`,label:`japanese_cp932`},{value:`936`,label:`simplified_chinese_cp936`},{value:`950`,label:`traditional_chinese_cp950`},{value:`949`,label:`korean_cp949`},{value:`1252`,label:`western_cp1252`},{value:`1250`,label:`central_european_cp1250`},{value:`1251`,label:`cyrillic_cp1251`},{value:`866`,label:`russian_dos_cp866`},{value:`1254`,label:`turkish_cp1254`},{value:`1253`,label:`greek_cp1253`},{value:`1256`,label:`arabic_cp1256`},{value:`1255`,label:`hebrew_cp1255`},{value:`1257`,label:`baltic_cp1257`},{value:`874`,label:`thai_cp874`},{value:`65001`,label:`utf_8`}];function $x(e){return e.history[e.index]??Of(`home`)}function eS(e){return kf($x(e))??`files`}function tS(e){let t=$x(e);return kf(t)?``:e.listing?.path||t}function nS(e){let t=e.tabs.find(t=>t.id===e.activeId);return e.activePane!==`secondary`||!t?.splitWith||eS(t)!==`files`?e.activeId:e.tabs.find(e=>e.id===t.splitWith)?.id??e.activeId}function rS(e){return{x:Math.max(0,Math.min(e.x,window.innerWidth-320)),y:Math.max(38,Math.min(e.y,window.innerHeight-100))}}function iS(e,t){return{mode:e.view?.mode??t.mode,iconSize:e.view?.iconSize||t.iconSize||R().iconSize,gridSize:e.view?.gridSize||t.gridSize||R().gridSize,sort:e.view?.sort??R().sort,sortDescending:e.view?.sortDescending??R().sortDescending,columns:t.columns??R().columns??[]}}function aS(e=Of(`home`)){return Ux+=1,{id:`tab-${Ux}`,listing:null,loading:!kf(e),error:null,history:[e],index:0,fresh:!0,view:null}}function oS(e){return e instanceof Error?e.message:String(e)}function sS(e){let t=Pc(e);if(t){if(t.path.length===0)return null;let e=t.path.split(`/`).slice(0,-1).join(`/`);return Fc(t.deviceId,t.shareId,e)}let n=e.replace(/[\\/]+$/,``);if(n.length===0)return null;let r=Math.max(n.lastIndexOf(`\\`),n.lastIndexOf(`/`));return r<0?null:r===2&&n[1]===`:`?`${n.slice(0,2)}\\`:n.slice(0,r)}function cS(e){let t=v(e),n=t.toLowerCase(),r=[`.tar.gz`,`.tar.bz2`,`.tar.xz`].find(e=>n.endsWith(e));if(r)return t.slice(0,-r.length);let i=t.lastIndexOf(`.`);return i>0?t.slice(0,i):t}function lS(e){return y(e)?I(e):void 0}function uS(e,t){let n=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0);return b(e,t.entries.length,`k_1_item_size`,`count_items_size`,{size:h(n)})}function dS(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function fS(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function pS(){let e=O(),[t,r]=(0,W.useState)(()=>[aS()]),[o,c]=(0,W.useState)(()=>t[0].id),[u,d]=(0,W.useState)(()=>new Set([t[0].id])),f=(0,W.useRef)(t[0].id),[m,h]=(0,W.useState)([]),[C,w]=(0,W.useState)([]),[T,D]=(0,W.useState)(null),[k,A]=(0,W.useState)(null),[ne,re]=(0,W.useState)(null),[ae,oe]=(0,W.useState)(()=>{let e=Mi(`yafm.split.ratio`,.5);return e>=.2&&e<=.8?e:.5}),[se,ue]=(0,W.useState)([]),[P,ve]=(0,W.useState)([]),[be,xe]=(0,W.useState)(null),[Se,L]=(0,W.useState)(null),[De,je]=(0,W.useState)(null),Ie=M(),Be=Qe(),[Ve,He]=(0,W.useState)(null);(0,W.useEffect)(()=>(ht(e=>He(e)),()=>ht(null)),[]),(0,W.useEffect)(()=>{if(!Ve)return;let t=null,n=!0;return Or(Ve.move?`move`:`copy`,e(`copy_conflicts`)).then(e=>{n?t=e:kr(e)},()=>void 0),()=>{n=!1,kr(t)}},[Ve]);let[Ue,qe]=(0,W.useState)(qr),[Je,z]=(0,W.useState)(0),[Xe,Ze]=(0,W.useState)(0),[$e,et]=(0,W.useState)(0),[nt,rt]=(0,W.useState)(qr),[it,at]=(0,W.useState)(0),[ot,ct]=(0,W.useState)(0),[lt,ut]=(0,W.useState)(0),[dt,pt]=(0,W.useState)(0),mt=(0,W.useRef)(dt);mt.current=dt;let[bt,wt]=(0,W.useState)([]),[Tt,Et]=(0,W.useState)(10),[B,Ot]=(0,W.useState)(null),At=ie(s(B?.themeMode)),jt=(0,W.useMemo)(()=>(B?.favorites??[]).map(e=>i(e.path)),[B?.favorites]),[Mt,Nt]=(0,W.useState)(0),[V,Pt]=(0,W.useState)(()=>Pr()),[Ft,It]=(0,W.useState)(0),[Lt,Rt]=(0,W.useState)(0),[zt,Bt]=(0,W.useState)(0),[Vt,Ht]=(0,W.useState)(!0),[Ut,Wt]=(0,W.useState)(()=>{let e=Mi(`yafm.preview.width`,320);return e>=220?e:320}),[Gt,H]=(0,W.useState)(null),[qt,Jt]=(0,W.useState)(null),[Yt,Xt]=(0,W.useState)({kind:null,info:null}),[Zt,Qt]=(0,W.useState)(`primary`),[$t,en]=(0,W.useState)(null),[nn,rn]=(0,W.useState)(null),[an,U]=(0,W.useState)(null),[on,cn]=(0,W.useState)(null),[un,dn]=(0,W.useState)(null),[pn,mn]=(0,W.useState)({primary:0,secondary:0}),[hn,_n]=(0,W.useState)({primary:null,secondary:null}),[vn,yn]=(0,W.useState)(null),[bn,wn]=(0,W.useState)([]),[Tn,En]=(0,W.useState)({}),[On,kn]=(0,W.useState)(!1),[An,Pn]=(0,W.useState)(null),Fn=(0,W.useRef)(null),[Ln,Rn]=(0,W.useState)(null),[Bn,Vn]=(0,W.useState)(``),Hn=(0,W.useRef)([]),Un=(0,W.useRef)([]),[Wn,Kn]=(0,W.useState)([]),[Jn,Zn]=(0,W.useState)([]),[Qn,er]=(0,W.useState)(!1),[tr,nr]=(0,W.useState)(ix),[rr,ir]=(0,W.useState)(ox),[ar,cr]=(0,W.useState)(cx),[G,lr]=(0,W.useState)(ux),[ur,dr]=(0,W.useState)(fx),fr=(0,W.useCallback)(e=>{nr(e),ax(e)},[]),mr=(0,W.useCallback)(e=>{ir(e),sx(e)},[]),hr=(0,W.useCallback)(e=>{e.mode&&(cr(e.mode),lx(e.mode)),e.gridSize!==void 0&&(lr(e.gridSize),dx(e.gridSize)),e.iconSize!==void 0&&(dr(e.iconSize),px(e.iconSize))},[]),gr=(0,W.useMemo)(()=>Qn?new Set(Jn.map(e=>e.path)):new Set,[Jn,Qn]),[_r,vr]=(0,W.useState)(!1),[yr,br]=(0,W.useState)([]),[xr,Sr]=(0,W.useState)(null),Cr=(0,W.useRef)(0),[wr,Mr]=(0,W.useState)(()=>{let e=Pi(`yafm.tray.position`);return typeof e?.x==`number`&&typeof e?.y==`number`?rS({x:e.x,y:e.y}):rS({x:Math.max(20,window.innerWidth-340),y:110})}),Nr=(0,W.useCallback)(()=>{Mr(e=>rS(e)),vr(!0)},[]),K=t.find(e=>e.id===o)??t[0],q=eS(K),Fr=$x(K),Ir=tS(K),zr=q===`files`?K.listing?.parent??sS(Ir):null,Ur=K.splitWith?t.find(e=>e.id===K.splitWith):void 0,Gr=q===`files`&&Ur!==void 0,Jr=Ur?tS(Ur):``,Yr=Ur?Ur.listing?.parent??sS(Jr):null,Xr=Gr&&Ur&&Zt===`secondary`?Ur:K,Zr=B?.defaultView??R(),Qr=iS(Xr,Zr);(0,W.useEffect)(()=>{g(B?.accentColor,B?.secondaryColor,At)},[B?.accentColor,B?.secondaryColor,At]),(0,W.useEffect)(()=>{Xb(B?.fonts)},[B?.fonts]),(0,W.useEffect)(()=>{l(B?.timeFormat,B?.timeFormatPattern),_(B?.relativeTime,B?.relativeTimeWindowMinutes)},[B?.timeFormat,B?.timeFormatPattern,B?.relativeTime,B?.relativeTimeWindowMinutes]),(0,W.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!B?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[B?.backgroundSource]),(0,W.useEffect)(()=>(Ee(e=>new Promise(t=>{Sr({id:++Cr.current,prompt:e,resolve:t})})),()=>Ee(null)),[]),(0,W.useEffect)(()=>{Qt(`primary`)},[o]),(0,W.useEffect)(()=>{rt(qr),ct(0),ut(0)},[q]),(0,W.useEffect)(()=>{ct(0)},[nt.query,nt.matchCase,nt.regex]),(0,W.useEffect)(()=>{ct(e=>lt===0?0:Math.min(e,lt-1))},[lt]);let $r=Qr.columns.includes(`linkCount`),ei=(0,W.useMemo)(()=>{let e={},t=ns(B),n={};for(let[e,t]of Object.entries(B?.placeNames??{}))n[i(e)]=t;for(let t of se)e[i(t.path)]=t;for(let r of t)if(r.kind===`quick`&&r.id!==`quick`)for(let t of r.places??[]){let r=i(t),a=se.find(e=>i(e.path)===r);e[r]={name:n[r]??a?.name??(v(t)||t),path:t,kind:`folder`,icon:a?.icon??B?.placeIcons?.[t]??null}}return e},[se,B]),ti=Cf(),ri=(0,W.useMemo)(()=>({places:ei,useIcons:B?.systemIcons===!1}),[ei,B?.systemIcons]),ii=B?.defaultView?.showImages??R().showImages,ai=B?.defaultView?.imageStripHeight??R().imageStripHeight,oi=q===`home`?(0,Y.jsx)(gn,{size:13}):q===`settings`?(0,Y.jsx)(zn,{size:13}):q===`recycle`?(0,Y.jsx)(Kt,{size:13}):q===`gallery`?(0,Y.jsx)(Gn,{size:13}):q===`history`?(0,Y.jsx)(tn,{size:13}):void 0,si=Ue.open&&Ue.query.length>0,ci=(0,W.useDeferredValue)(Ue),ui=(0,W.useMemo)(()=>si&&Xr.listing?Xr.listing.entries.filter(e=>ni(e.isDirectory?fi(ri,e.fullPath,e.name):e.name,ci)).map(e=>e.fullPath):[],[si,ci,Xr.listing,ri]);(0,W.useEffect)(()=>{z(0)},[Ue.query,Ue.matchCase,Ue.regex,Xr.listing?.path]);let pi=ui.length===0?-1:Math.min(Je,ui.length-1);(0,W.useEffect)(()=>{d(e=>e.has(o)?e:new Set([o]))},[o]);let mi=(0,W.useRef)(null),hi=(0,W.useRef)(Xr.id);hi.current=Xr.id;let gi=Xr.id,_i=$x(Xr);(0,W.useEffect)(()=>{let e=mi.current;if(!e)return;let t=t=>Dx(e,t.target,hi.current);return e.addEventListener(`scroll`,t,!0),()=>e.removeEventListener(`scroll`,t,!0)},[]);let vi=(0,W.useRef)(null);(0,W.useEffect)(()=>{let e=vi.current;vi.current={id:gi,location:_i},e&&e.id===gi&&e.location!==_i&&Ox(gi)},[gi,_i]),(0,W.useEffect)(()=>{let e=mi.current;if(e)return kx(e,gi)},[gi,_i]);let yi=(0,W.useCallback)(()=>{qe(e=>({...e,open:!1,query:``})),z(0)},[]),bi=(0,W.useCallback)(()=>{qe(e=>({...e,open:!0})),Ze(e=>e+1)},[]),xi=(0,W.useCallback)(()=>{rt(e=>({...e,open:!0})),at(e=>e+1)},[]),Si=(0,W.useCallback)(()=>{rt(qr),ct(0),ut(0)},[]),Ci=(0,W.useCallback)(e=>{ct(t=>lt===0?0:(Math.min(t,lt-1)+e+lt)%lt)},[lt]),wi=(0,W.useCallback)(e=>{qe(t=>({...t,open:!0,query:t.open?t.query+e:e})),Ze(e=>e+1)},[]),Ti=(0,W.useCallback)(e=>{z(t=>ui.length===0?0:(Math.min(t,ui.length-1)+e+ui.length)%ui.length)},[ui.length]),X=(0,W.useRef)({tabs:t,activeId:o,activePane:Zt});X.current={tabs:t,activeId:o,activePane:Zt};let Ei=(0,W.useRef)(B);Ei.current=B;let Di=(0,W.useRef)(!1),Oi=(0,W.useRef)([]),Z=(0,W.useCallback)((e,t)=>{r(n=>n.map(n=>n.id===e?{...n,...t(n)}:n))},[]),ki=(0,W.useRef)(new Map),Ai=(0,W.useCallback)(e=>{let t=(ki.current.get(e)??0)+1;return ki.current.set(e,t),()=>ki.current.get(e)===t},[]),ji=(0,W.useRef)(new Map),Ii=(0,W.useRef)(new Map),Ri=(0,W.useRef)(new Map),zi=(0,W.useCallback)((e,t)=>{let n=Ri.current.get(e);if(!n)return t;let r=!1,i=t.map(e=>e.isEncrypted==null&&n[e.name]===!0?(r=!0,{...e,isEncrypted:!0}):e);return r?i:t},[]),Bi=(0,W.useCallback)(e=>{let t=ji.current.get(e.path),n=Ii.current.get(e.path),r=zi(e.path,e.entries);return!t&&!n?r===e.entries?e:{...e,entries:r}:{...e,entries:r,folderSizes:{...e.folderSizes,...t},counts:{...e.counts,...n}}},[zi]),Vi=(0,W.useCallback)((e,t)=>{E.available&&t&&e===nS(X.current)&&E.send({type:`fs.focus`,payload:{path:t}})},[]),Hi=(0,W.useCallback)(async(e,t,n)=>{if(!(t&&Nc(t)))try{let r=(await We(t,$r)).listing;if(!n()||!r)return;Z(e,e=>e.loading?{listing:Bi({...r,total:r.entries.length,signature:0}),view:r.view??null}:{})}catch{}},[$r,Z,Bi]),Q=(0,W.useCallback)(async(e,t,r=!1)=>{let i=Ai(e);yi(),Vi(e,t);let a=!r||!X.current.tabs.find(t=>t.id===e)?.listing,o=!r&&t!==void 0;Z(e,e=>{if(!o)return{listing:r?e.listing:null,loading:!0,error:null,fresh:r&&e.fresh};let i=e.history[e.index],a=i!==void 0&&n(i,t);return{listing:null,loading:!0,error:null,fresh:!1,history:a?e.history:[...e.history.slice(0,e.index+1),t],index:a?e.index:e.index+1}});try{a&&Hi(e,t,i);let n=t&&Nc(t)?await qc(t,r?X.current.tabs.find(t=>t.id===e)?.listing?.signature??0:0):await F(t,!0,$r,mt.current,t?lS(t):void 0,e,r);if(!i())return;if(n.unchanged){Z(e,()=>({loading:!1}));return}Z(e,e=>({listing:Bi(n),view:n.view??null,loading:!1,fresh:!1,history:o?e.history.map((t,r)=>r===e.index?n.path:t):e.history,index:e.index})),!r&&!Nc(n.path)&&Ae(n.path).then(()=>Nt(e=>e+1))}catch(n){if(!i())return;let a=X.current.tabs.find(t=>t.id===e),o=t&&t.length>0?t:a?tS(a):``,s=sS(o),c=oS(n);if(o&&Re(c)){let n=p(o),a=await Pe(n,!!I(n));if(a){Ne(n,a),i()&&Q(e,t,r);return}}Z(e,e=>({listing:{path:o,parent:s,total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:c,...r?{}:{history:[...e.history.slice(0,e.index+1),o],index:e.index+1}}))}},[Ai,$r,Z,Vi,yi,Hi,Bi]),Ui=(0,W.useRef)(new Set),Wi=(0,W.useRef)(new Set),Gi=(0,W.useCallback)((e,t,n)=>Wi.current.has(e)?sr(t,n):t,[]),Ki=(0,W.useCallback)(async e=>{let t=X.current.tabs.find(t=>t.id===e),r=t?.listing;if(!t||eS(t)!==`files`||!r)return;let i=r.entries.length;if(i<=0||i>=(r.total??0)||qi.current.has(e))return;let a=`${e}|${r.path}|${i}`;if(Ui.current.add(a))try{let a=await _e(r.path,i,r.view?.sort??`name`,r.view?.sortDescending??!1);Z(e,o=>{let s=o.listing;if(!s||!n(s.path,r.path)||s.entries.length!==i||s.view?.sort!==r.view?.sort)return{};let c=[...s.entries,...zi(s.path,a.entries)],l=a.total,u=Gi(e,c,iS(t,Zr));return l>0&&u.length>=l&&Wi.current.delete(e),{listing:{...s,entries:u,total:l}}})}catch{}finally{Ui.current.delete(a)}},[zi,Z,Gi,Zr]),qi=(0,W.useRef)(new Set),Ji=(0,W.useCallback)(async e=>{let t=X.current.tabs.find(t=>t.id===e),r=t?.listing;if(t&&eS(t)===`files`&&r&&!(r.entries.length>=(r.total??0))&&qi.current.add(e))try{let t=[],i=r.entries.length,a=r.total??0;for(;i<a;){let e=await _e(r.path,i,r.view?.sort??`name`,r.view?.sortDescending??!1,void 0,Math.min(Xx,Math.max(a-i,1)));if(e.entries.length===0)break;t.push(zi(r.path,e.entries)),i+=e.entries.length,a=e.total}if(t.length===0)return;Z(e,i=>{let o=i.listing;return!o||!n(o.path,r.path)||o.entries.length!==r.entries.length?{}:(Wi.current.delete(e),{listing:{...o,entries:[...o.entries,...t.flat()],total:a}})})}catch{}finally{qi.current.delete(e)}},[zi,Z]),Yi=(0,W.useCallback)(async e=>{await Ji(e)},[Ji]),Zi=Xr.id,Qi=eS(Xr),$i=Xr.listing?.entries.length??0,ea=Xr.listing?.total??0;(0,W.useEffect)(()=>{Ue.open&&Ue.query.length!==0&&(Qi!==`files`||$i>=ea||Ji(Zi))},[Ue.open,Ue.query,Zi,Qi,$i,ea,Ji]),(0,W.useEffect)(()=>{if(Qr.mode!==`grid`||Qi!==`files`||$i>=ea||ea>Zx||Nc(Xr.listing?.path??``))return;let e=window.setTimeout(()=>void Ji(Zi),300);return()=>window.clearTimeout(e)},[Qr.mode,Zi,Qi,$i,ea,Ji,Xr.listing?.path]);let ta=(0,W.useCallback)((e,t)=>{let n=Af(t);n&&(kf(n)?(yi(),Ai(e),Z(e,e=>({listing:null,loading:!1,error:null,fresh:!1,history:[...e.history.slice(0,e.index+1),n],index:e.index+1}))):Q(e,n))},[Ai,Q,Z,yi]),na=(0,W.useCallback)(async(e,t,n)=>{if(yi(),kf(t)){Ai(e),Z(e,()=>({index:n,listing:null,loading:!1,error:null}));return}let r=Ai(e);Vi(e,t),Z(e,()=>({index:n,listing:null,loading:!0,error:null}));try{Nc(t)||Hi(e,t,r);let n=Nc(t)?await qc(t):await F(t,!0,$r,mt.current,lS(t),e);if(!r())return;Z(e,()=>({listing:Bi(n),view:n.view??null,loading:!1}))}catch(i){if(!r())return;let a=oS(i);if(Re(a)){let i=p(t),a=await Pe(i,!!I(i));if(a){Ne(i,a),r()&&na(e,t,n);return}}Z(e,()=>({listing:{path:t,parent:sS(t),total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:oS(i)}))}},[Ai,$r,Z,Vi,yi,Hi,Bi]),ra=(0,W.useCallback)((e,t=!0,n=!0)=>{let{tabs:i,activeId:a}=X.current,o=(n?i.find(e=>e.id===a&&!e.hidden):void 0)?.group,s={...aS(e??Of(`home`)),group:o};return r(e=>{if(!o||!e.some(e=>e.group===o))return[...e,s];let t=e.reduce((e,t,n)=>t.group===o?n:e,-1),n=[...e];return n.splice(t+1,0,s),n}),t&&c(s.id),e&&!kf(e)&&Q(s.id,e),s.id},[Q]),ia=(0,W.useCallback)(e=>{for(let t of X.current.tabs)eS(t)===`files`&&n(tS(t),e)&&Q(t.id,e,!0)},[Q]),aa=(0,W.useCallback)((e,t)=>{let r=v(t);for(let i of X.current.tabs)i.listing?.entries.some(t=>n(t.fullPath,e))&&Z(i.id,i=>{let a=i.listing;if(!a)return{};let o=a.entries.map(i=>n(i.fullPath,e)?{...i,name:r,fullPath:t}:i);return{listing:{...a,entries:o,signature:a.signature+1}}})},[Z]),oa=(0,W.useRef)([]);(0,W.useEffect)(()=>{let e=new Set;for(let n of t){let t=n.listing?.path??n.history[n.index]??``;t&&y(t)&&e.add(i(p(t)))}let n=oa.current.filter(t=>!e.has(t));oa.current=[...e],n.length>0&&ke(n)},[t]);let sa=(0,W.useCallback)((e,t=!1)=>{t?ra(Of(e)):ta(X.current.activeId,Of(e))},[ra,ta]),la=(0,W.useCallback)(()=>{let e=Fn.current;if(!e)return;let t=e.querySelector(`[data-sidebar-active="true"]`),n=e.querySelector(`button:not([disabled])`);(t??n)?.focus()},[]),ua=(0,W.useCallback)(e=>{let{tabs:t,activeId:n}=X.current,i=new Set(e);for(let e of t)i.has(e.id)&&e.splitWith&&i.add(e.splitWith);let a=t.filter(e=>i.has(e.id));if(a.length===0)return;let o=!1;for(let e of a)e.hidden||(o=!0,Un.current.push($x(e)),Un.current.length>Kx&&Un.current.shift());o&&Kn([...Un.current]);let s=t.filter(e=>!i.has(e.id));if(s.length===0){let e=aS();r([e]),c(e.id);return}let l=Math.max(t.findIndex(t=>t.id===e[0]),0);r(s),i.has(n)&&c(s[Math.min(l,s.length-1)].id)},[]),fa=(0,W.useCallback)(e=>ua([e]),[ua]),pa=(0,W.useCallback)(()=>{let e=Un.current.pop();if(!e)return;Kn([...Un.current]);let t={...aS(e),fresh:!1};r(e=>[...e,t]),c(t.id),eS(t)===`files`&&Q(t.id,tS(t))},[Q]),ma=(0,W.useCallback)(e=>{let t=Un.current,n=t[e];if(!n)return;t.splice(e,1),Kn([...t]);let i={...aS(n),fresh:!1};r(e=>[...e,i]),c(i.id),eS(i)===`files`&&Q(i.id,tS(i))},[Q]),ha=(0,W.useCallback)(e=>{let t=X.current.tabs.find(t=>t.id===e);if(!t)return;let n={...aS($x(t)),history:[...t.history],index:t.index,fresh:!1,view:t.view,pinned:t.pinned,group:t.group};r(t=>{let r=t.findIndex(t=>t.id===e);return r<0?[...t,n]:[...t.slice(0,r+1),n,...t.slice(r+1)]}),c(n.id),eS(n)===`files`&&Q(n.id,tS(n),!0)},[Q]),ga=(e,t)=>{if(t.ctrlKey||t.metaKey)d(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n.size===0&&n.add(e),n}),f.current=e;else{if(t.shiftKey&&f.current){let t=X.current.tabs.filter(e=>!e.hidden).map(e=>e.id),n=t.indexOf(f.current),r=t.indexOf(e);if(n>=0&&r>=0){d(new Set(t.slice(Math.min(n,r),Math.max(n,r)+1))),c(e);return}}d(new Set([e])),f.current=e,c(e)}},_a=(0,W.useCallback)((e,t)=>{r(n=>{let r=new Set(e),i=n.map(e=>r.has(e.id)?{...e,pinned:t,group:t?void 0:e.group}:e);if(!t)return i;let a=i.filter(e=>r.has(e.id));if(a.length===0)return n;let o=i.filter(e=>!r.has(e.id)),s=o.reduce((e,t,n)=>t.pinned?n:e,-1);return[...o.slice(0,s+1),...a,...o.slice(s+1)]})},[]),va=(t,n)=>{let r={id:Yx(),name:t.trim()||e(`group`),color:n??qx[m.length%qx.length],collapsed:!1};return h(e=>[...e,r]),r},ya=(e,t)=>{r(n=>{let r=new Set(e),i=n.filter(e=>r.has(e.id));if(i.length===0)return n;let a=n.filter(e=>!r.has(e.id)),o=i.map(e=>({...e,group:t??void 0,pinned:!t&&e.pinned})),s=n.findIndex(e=>r.has(e.id)),c=n.slice(0,s).filter(e=>!r.has(e.id)).length,l=t?a.reduce((e,n,r)=>n.group===t?r:e,-1):-1,u=l>=0?l+1:c;return[...a.slice(0,u),...o,...a.slice(u)]})},ba=(e,t)=>h(n=>n.map(n=>n.id===e?{...n,name:t.trim()||n.name}:n)),xa=(e,t)=>h(n=>n.map(n=>n.id===e?{...n,color:t}:n)),Sa=e=>{h(t=>t.map(t=>t.id===e?{...t,collapsed:!t.collapsed}:t))},Ca=e=>{h(t=>t.filter(t=>t.id!==e)),r(t=>t.map(t=>t.group===e?{...t,group:void 0}:t))},Ta=e=>{let t=X.current.tabs.filter(t=>t.group===e);h(t=>t.filter(t=>t.id!==e)),t.length>0&&ua(t.map(e=>e.id))},Ea=e=>{let t=m.find(t=>t.id===e);if(!t)return;let n=X.current.tabs.filter(t=>t.group===e&&!t.hidden);if(n.length===0)return;let i={id:Yx(),name:t.name,color:t.color,collapsed:!1},a=n.map(e=>({...aS($x(e)),history:[...e.history],index:e.index,fresh:!1,view:e.view,group:i.id}));h(e=>[...e,i]),r(t=>{let n=t.reduce((t,n,r)=>n.group===e?r:t,-1),r=[...t];return r.splice(n+1,0,...a),r}),c(a[0].id);for(let e of a)eS(e)===`files`&&Q(e.id,tS(e),!0)},Da=e=>{let t=m.find(t=>t.id===e);if(!t)return;let n=X.current.tabs.filter(t=>t.group===e&&!t.hidden);n.length!==0&&(w(e=>[...e,{name:t.name,color:t.color,tabs:n.map($x)}]),h(t=>t.filter(t=>t.id!==e)),ua(n.map(e=>e.id)))},Oa=e=>{let t=C[e];if(!t)return;let n={id:Yx(),name:t.name,color:t.color,collapsed:!1},i=t.tabs.map(e=>({...aS(e),fresh:!1,group:n.id}));if(i.length!==0){h(e=>[...e,n]),r(e=>[...e,...i]),w(t=>t.filter((t,n)=>n!==e)),c(i[0].id);for(let e of i){if(eS(e)!==`files`)continue;let t=tS(e);Q(e.id,t,!0),kf(t)||Ae(t).then(()=>Nt(e=>e+1))}}},ka=(e,t)=>{if(!C[e]||t.length===0)return;let n=new Set(t),r=X.current.tabs.filter(e=>n.has(e.id)&&!e.hidden).map($x);r.length!==0&&(w(t=>t.map((t,n)=>n===e?{...t,tabs:[...t.tabs,...r]}:t)),ua(t))},Aa=e=>{let t={...aS(),group:e};r(n=>{let r=n.reduce((t,n,r)=>n.group===e?r:t,-1),i=[...n];return i.splice(r+1,0,t),i}),h(t=>t.map(t=>t.id===e?{...t,collapsed:!1}:t)),c(t.id)},ja=(e,t,n=!1)=>{r(r=>{let i=r.filter(t=>t.group===e),a=r.find(e=>e.id===t);if(i.length===0||!a||a.group===e)return r;let o=r.filter(t=>t.group!==e),s=o.findIndex(e=>e.id===t);if(s<0)return r;let c=n?s+1:s;return[...o.slice(0,c),...i,...o.slice(c)]})},Ma=e=>{r(t=>{let n=t.find(t=>t.id===e);return n?[...t.filter(t=>t.id!==e),{...n,group:void 0}]:t})},Na=e=>{r(t=>{let n=t.filter(t=>t.group===e);return n.length===0?t:[...t.filter(t=>t.group!==e),...n]})},Pa=(e,t)=>{let n=k;A(null),n&&(n.kind===`rename-group`?ba(n.group,e):ya(n.tabs,va(e,t).id))},Fa=n=>{let r=t.filter(e=>!e.hidden),i=r.find(e=>e.id===n);if(!i)return[];let a=r.filter(e=>u.has(e.id)).map(e=>e.id),o=a.includes(n)&&a.length>1?a:[n],s=o.length>1,c=o.every(e=>r.find(t=>t.id===e)?.pinned),l=o.filter(e=>r.find(t=>t.id===e)?.group),d=[{label:e(`new_group`),icon:(0,Y.jsx)(Yn,{size:14}),onSelect:()=>A({kind:`new-group`,tabs:o})},...m.map(e=>({label:e.name,icon:(0,Y.jsx)(gS,{style:{background:e.color}}),checked:o.every(t=>r.find(e=>e.id===t)?.group===e.id),onSelect:()=>ya(o,e.id)}))];l.length>0&&d.push({label:e(`remove_from_group`),icon:(0,Y.jsx)(Dn,{size:14}),separatorBefore:!0,onSelect:()=>ya(o,null)}),C.forEach((t,n)=>{d.push({label:`${t.name} (${t.tabs.length})`,icon:(0,Y.jsx)(_S,{$color:t.color}),onSelect:()=>ka(n,o),...n===0?{group:e(`saved_groups`)}:{}})});let f=[];return s||f.push({label:e(`duplicate`),icon:(0,Y.jsx)(kt,{size:14}),onSelect:()=>ha(i.id)}),f.push({label:s?`${e(c?`unpin_tabs`:`pin_tabs`)} (${o.length})`:i.pinned?e(`unpin_tab`):e(`pin_tab`),icon:(0,Y.jsx)(Sn,{size:14}),onSelect:()=>_a(o,!c)}),f.push({label:e(`group`),icon:(0,Y.jsx)(jn,{size:16}),children:d,onSelect:()=>void 0}),f.push({label:s?`${e(`close_tabs`)} (${o.length})`:e(`close_tab`),icon:(0,Y.jsx)(Dn,{size:14}),separatorBefore:!0,danger:!0,onSelect:()=>{for(let e of o)fa(e)}}),f},Ia=(e,t,n)=>{u.has(e)||(d(new Set([e])),f.current=e),D({x:t,y:n,tab:e})},La=t=>{let n=m.find(e=>e.id===t);return n?[{label:e(`new_tab_in_group`),icon:(0,Y.jsx)(Yn,{size:14}),onSelect:()=>Aa(n.id)},{label:e(`duplicate_group`),icon:(0,Y.jsx)(kt,{size:14}),onSelect:()=>Ea(n.id)},{label:e(`save_group`),icon:(0,Y.jsx)(Mn,{size:14}),onSelect:()=>Da(n.id)},{label:e(`rename_group`),icon:(0,Y.jsx)(Nn,{size:14}),separatorBefore:!0,onSelect:()=>A({kind:`rename-group`,group:n.id,value:n.name})},{label:n.collapsed?e(`expand_group`):e(`collapse_group`),icon:(0,Y.jsx)(Xn,{size:12}),onSelect:()=>Sa(n.id)},{label:e(`color`),icon:(0,Y.jsx)(qn,{size:16}),children:qx.map((t,r)=>({label:e(Jx[r]),icon:(0,Y.jsx)(gS,{style:{background:t}}),checked:n.color===t,onSelect:()=>xa(n.id,t)})),onSelect:()=>void 0},{label:e(`ungroup`),icon:(0,Y.jsx)(Dn,{size:14}),separatorBefore:!0,onSelect:()=>Ca(n.id)},{label:e(`delete_group`),icon:(0,Y.jsx)(Kt,{size:14}),danger:!0,onSelect:()=>Ta(n.id)}]:[]},Ra=(0,W.useCallback)((e,t=!1)=>{t?ra(e):ta(nS(X.current),e??Of(`home`))},[ta,ra]),za=(0,W.useCallback)(e=>{let{tabs:t,activeId:n}=X.current,r=t.filter(e=>!e.hidden);if(r.length<2)return;let i=(Math.max(r.findIndex(e=>e.id===n),0)+e+r.length)%r.length;c(r[i].id)},[]),Ba=(0,W.useCallback)(()=>{let{tabs:e,activeId:t}=X.current,n=e.find(e=>e.id===t);if(!n||eS(n)!==`files`)return;let i=n.splitWith?e.find(e=>e.id===n.splitWith):void 0;if(i){r(e=>e.filter(e=>e.id!==i.id)),Z(t,()=>({splitWith:void 0})),Qt(`primary`);return}let a=tS(n),o={...aS(a),hidden:!0};r(e=>[...e,o]),Z(t,()=>({splitWith:o.id})),Q(o.id,a),Qt(`primary`)},[Q,Z]),Va=(0,W.useCallback)(e=>{Wt(e),Ni(`yafm.preview.width`,e)},[]),Ha=(0,W.useCallback)((e,t,n)=>Xt(r=>r.kind===e&&r.info?.path===t?.path&&r.info?.modified===t?.modified&&r.info?.name===t?.name&&r.note===n?r:{kind:e,info:t,note:n}),[]),Ua=(0,W.useCallback)((e,t)=>Ha(`gallery`,e,t),[Ha]),Wa=(0,W.useCallback)((e,t)=>Ha(`recycle`,e,t),[Ha]),Ga=Gr?Zt===`secondary`?qt??Gt:Gt??qt:Gt,Ka=Gr&&Zt===`secondary`?pn.secondary:pn.primary,qa=q===`files`?Ga:Yt.kind===q?Yt.info:null,Ja=q===`files`?Ka>1?b(e,Ka,`k_1_item_selected`,`count_items_selected`):void 0:Yt.kind===q?Yt.note:void 0,Ya=(0,W.useMemo)(()=>q===`files`&&K.listing?uS(e,K.listing):Bn,[q,K.listing,e,Bn]),Xa=q===`files`?K.listing?.git??null:null,Za=(0,W.useRef)(null),Qa=e=>{e.preventDefault();let t=Za.current?.getBoundingClientRect();if(!t)return;let n=Math.max(t.width-7,1),r=e=>{let r=Math.min(Math.max((e.clientX-t.left)/n,.2),.8);oe(r),Ni(`yafm.split.ratio`,r)},i=()=>{window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i)};window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i)},$a=(e,t,n)=>{t&&en({x:e.clientX,y:e.clientY,directory:t,refresh:n})},eo=(0,W.useCallback)((e,t)=>{mn(n=>n[e]===t?n:{...n,[e]:t})},[]),to=(0,W.useCallback)(e=>eo(`primary`,e),[eo]),no=(0,W.useCallback)(e=>eo(`secondary`,e),[eo]),ro=(e,t)=>{pn[e]!==0&&_n(n=>({...n,[e]:{token:(n[e]?.token??0)+1,x:t.clientX,y:t.clientY}}))},io=async(e,t=!1)=>{let n=$t;if(en(null),!n)return;let r=e===null?await ft(n.directory,t):await _t(n.directory,e);if(!r.ok||r.path===null)return;let i=r.path;yi(),yn(e=>({directory:n.directory,path:i,token:(e?.token??0)+1})),n.refresh()},oo=(0,W.useCallback)(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===nS(X.current));t&&t.index>0&&na(t.id,t.history[t.index-1],t.index-1)},[na]),so=(0,W.useCallback)(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===nS(X.current));t&&t.index<t.history.length-1&&na(t.id,t.history[t.index+1],t.index+1)},[na]),co=(0,W.useCallback)(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===nS(X.current));t&&eS(t)===`files`&&t.listing?.parent&&Ra(t.listing.parent)},[Ra]),lo=(0,W.useRef)(null),uo=(0,W.useCallback)(()=>{for(let e of X.current.tabs)e.listing&&Q(e.id,e.listing.path,!0)},[Q]),fo=(0,W.useCallback)(e=>{e.length!==0&&(br(t=>{let n=new Set(t.map(e=>e.path)),r=e.filter(e=>!n.has(e.path)&&(n.add(e.path),!0));return r.length>0?[...t,...r]:t}),Nr())},[Nr]),po=(0,W.useCallback)(async e=>{let t=await gt(e);t.length!==0&&fo(t.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory})))},[fo]),mo=(0,W.useCallback)(e=>{let t=new Set(e);br(e=>e.filter(e=>!t.has(e.path)))},[]),ho=(0,W.useCallback)(async e=>{let t=Ei.current;if(!t)return;let n=await gt(e);if(n.length===0)return;let r=new Set((t.favorites??[]).map(e=>i(e.path))),a=n.filter(e=>!r.has(i(e.path))).map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}));if(a.length===0)return;let o={...t,favorites:[...t.favorites??[],...a]};Ot(o),await me(o),It(e=>e+1)},[]),go=(0,W.useCallback)(async e=>{let t=Ei.current;if(!t)return;let n=new Set(e.map(i)),r=(t.favorites??[]).filter(e=>!n.has(i(e.path)));if(r.length===(t.favorites??[]).length)return;let a={...t,favorites:r};Ot(a),await me(a),It(e=>e+1)},[]),_o=(0,W.useCallback)(()=>br([]),[]),vo=(0,W.useRef)(-1),yo=(0,W.useCallback)(e=>{Zn(e.entries.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}))),er(e.move),e.entries.length>0&&Nr()},[Nr]),bo=(0,W.useCallback)(async()=>{if(E.available)try{let e=await St();vo.current=e.sequence,yo(e)}catch{}},[yo]),xo=(0,W.useCallback)(async e=>{e.length!==0&&await xt(e,!1)&&await bo()},[bo]),So=(0,W.useRef)(yr);So.current=yr;let Co=(0,W.useRef)(_r);Co.current=_r;let wo=(0,W.useRef)(!1);(0,W.useEffect)(()=>{let e=B?.trayAutoShow??ce().trayAutoShow,t=t=>{e&&sc(t)&&(Co.current||(wo.current=!0),Nr())},n=e=>t(e.dataTransfer),r=e=>t(e.dataTransfer),i=()=>{wo.current&&window.setTimeout(()=>{wo.current&&So.current.length===0&&vr(!1),wo.current=!1},300)},a=()=>i(),o=()=>i(),s=e=>{e.relatedTarget===null&&i()};return window.addEventListener(`dragstart`,n),window.addEventListener(`dragenter`,r),window.addEventListener(`drop`,a),window.addEventListener(`dragend`,o),document.addEventListener(`dragleave`,s),()=>{window.removeEventListener(`dragstart`,n),window.removeEventListener(`dragenter`,r),window.removeEventListener(`drop`,a),window.removeEventListener(`dragend`,o),document.removeEventListener(`dragleave`,s)}},[Nr,B?.trayAutoShow]),(0,W.useEffect)(()=>{let e=()=>Mr(e=>rS(e));return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]);let To=(0,W.useCallback)(async()=>{let e=So.current;if(e.length>0){let t=await gt(e.map(e=>e.path)),n=new Set(t.filter(e=>e.exists).map(e=>e.path));br(e=>e.filter(e=>n.has(e.path)))}await bo()},[bo]),Eo=(0,W.useCallback)(()=>{To(),Bt(e=>e+1),uo()},[To,uo]),Do=(0,W.useCallback)(e=>{let t=rS(e);Mr(t),Fi(`yafm.tray.position`,t)},[]),Oo=(0,W.useCallback)(()=>{wo.current=!1,_r?vr(!1):Nr()},[Nr,_r]),ko=(0,W.useCallback)(async(t,n,r)=>{let i=await Ye(t,n,r);i.cancelled||(i.ok?(r&&mo(t),Bt(e=>e+1),uo(),bo()):ye(i.error??e(`the_files_could_not_be_transferred`)))},[uo,bo,mo]);(0,W.useEffect)(()=>{if(!E.available)return;let e=!1,t=!1,n=!1,r=async()=>{if(e)t=!0;else{e=!0;try{let e=await Tr(),t=n&&e.some(e=>{let t=Hn.current.find(t=>t.id===e.id);return!t||t.state!==e.state});Hn.current=e,wn(e),t&&kn(!0),n=!0}catch{}finally{e=!1,t&&(t=!1,r())}}};return r(),E.on(e=>{e.type===`app.tasks.changed`&&r()})},[]);let Ao=(0,W.useCallback)(()=>{Er().then(()=>Tr().then(e=>{Hn.current=e,wn(e)},()=>void 0))},[]),jo=(0,W.useCallback)(e=>{Dr(e)},[]);(0,W.useEffect)(()=>{if(!E.available)return;let e=()=>{Ar().then(En,()=>void 0)};return e(),pr(`fs.busy.changed`,t=>{t?.entries?En(jr(t.entries)):e()})},[]),(0,W.useEffect)(()=>{if(!E.available)return;let e=!0,t=async()=>{if(document.hasFocus())try{let t=await St();if(!e||t.sequence===vo.current)return;vo.current=t.sequence,yo(t)}catch{}},n=()=>void t(),r=window.setInterval(()=>void t(),1500);return window.addEventListener(`focus`,n),t(),()=>{e=!1,window.clearInterval(r),window.removeEventListener(`focus`,n)}},[yo]);let Mo=(0,W.useCallback)(async e=>{let t=e?await tt():await st();t.ok?(Bt(e=>e+1),uo()):t.error&&!t.error.startsWith(`Nothing to`)&&ye(t.error)},[uo]),No=(0,W.useRef)($r);(0,W.useEffect)(()=>{No.current!==$r&&(No.current=$r,uo())},[$r,uo]);let Po=(0,W.useCallback)((e,t)=>{let{tabs:n}=X.current,r=n.find(t=>t.id===e);if(!r||eS(r)!==`files`)return;let i=tS(r),a=Ei.current?.defaultView??R(),o={mode:r.view?.mode??a.mode,iconSize:r.view?.iconSize||a.iconSize||R().iconSize,gridSize:r.view?.gridSize||a.gridSize||R().gridSize,sort:r.view?.sort??R().sort,sortDescending:r.view?.sortDescending??R().sortDescending,...t};Z(e,()=>({view:o})),lo.current!==null&&window.clearTimeout(lo.current),lo.current=window.setTimeout(()=>{lo.current=null,N(i,o)},250)},[Z]),Fo=(0,W.useCallback)(e=>{Po(nS(X.current),e)},[Po]),Io=(0,W.useCallback)(e=>{let t=Ei.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??R(),columns:e}};Ot(n),me(n)},[]),Lo=(0,W.useCallback)(e=>{let t=Ei.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??R(),showImages:e}};Ot(n),me(n)},[]),Ro=(0,W.useCallback)(e=>{let t=Ei.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??R(),imageStripHeight:e}};Ot(n),me(n)},[]),zo=(0,W.useCallback)(e=>{let t=Ei.current;if(!t||e.gridSize===void 0)return;let n={...t,defaultView:{...t.defaultView??R(),gridSize:e.gridSize}};Ot(n),me(n)},[]),Bo=(0,W.useCallback)((e,t,n,r)=>{let i=X.current.tabs.find(t=>t.id===e);if(!i||eS(i)!==`files`||!i.listing)return;let a=tS(i),o=r?{...i.listing.tagColors,...r}:i.listing.tagColors,s=[...new Set([...i.listing.allTags,...n,...Object.keys(o)])].sort((e,t)=>e.localeCompare(t));Z(e,e=>e.listing?{listing:{...e.listing,tags:{...e.listing.tags,[t]:n},tagColors:o,allTags:s}}:e),fe(a,t,n,r)},[Z]),Vo=(0,W.useCallback)((e,t)=>{let n=X.current.tabs.find(t=>t.id===e);if(!n)return;let r=iS(n,Ei.current?.defaultView??R());Po(e,{sort:t,sortDescending:r.sort===t&&!r.sortDescending}),Q(e,tS(n),!0)},[Po,Q]),Ho=(0,W.useCallback)((e,t,n=!1,i)=>{r(r=>{let a=r.findIndex(t=>t.id===e);if(a<0||e===t)return r;let o=i===void 0?r[a]:{...r[a],group:i??void 0,pinned:!i&&r[a].pinned},s=r.filter((e,t)=>t!==a),c=s.findIndex(e=>e.id===t);return c<0?r:(s.splice(n?c+1:c,0,o),s)})},[]),Uo=(0,W.useCallback)(()=>{le().then(ue,()=>ue([]))},[]),Wo=(0,W.useCallback)(e=>{w(e.savedTabGroups??[]);let t=(e.openTabs??[]).map(Af).filter(e=>e!==null);if(t.length===0)return!1;let n=new Set(e.pinnedTabs??[]),i=t.map((t,r)=>e.restoreTabs||n.has(r));if(!i.some(Boolean))return!1;let a=t.map((e,t)=>t).filter(e=>i[e]),o=a.map(e=>({...aS(t[e]),fresh:!1,pinned:n.has(e)})),s=new Map(a.map((e,t)=>[e,t])),l=[];for(let t of e.tabGroups??[]){let e=t.tabs.map(e=>s.get(e)).filter(e=>e!==void 0&&!o[e].pinned);if(e.length!==0){l.push({id:t.id,name:t.name,color:t.color,collapsed:t.collapsed});for(let n of e)o[n]={...o[n],group:t.id}}}r(o),h(l);let u=Math.min(Math.max(s.get(e.activeTab??0)??0,0),o.length-1),d=o[u].group;if(d&&l.some(e=>e.id===d&&e.collapsed)){let e=o.findIndex(e=>!e.group||!l.some(t=>t.id===e.group&&t.collapsed));e>=0&&(u=e)}c(o[u].id);let f=o[u];return(eS(f)===`files`?Q(f.id,tS(f),!0):Promise.resolve()).then(()=>{for(let e of o)e!==f&&eS(e)===`files`&&Q(e.id,tS(e),!0)}),!0},[Q]),Go=(0,W.useCallback)(e=>{let t=Oi.current;if(Oi.current=[],t.length===0)return;let n=t.filter(e=>!Wx.has(e));for(let e of t)n.includes(e)||Gx(e);if(n.length===0)return;let{tabs:r}=X.current;if(!e&&r.length===1&&r[0].fresh){ta(r[0].id,n[0]),Gx(n[0]);for(let e of n.slice(1))ra(e,!0,!1),Gx(e);return}let i=n.map(e=>{let t=ra(e,!0,!1);return Gx(e),t}).at(-1);i&&setTimeout(()=>c(i),0)},[ra,ta]),Ko=(0,W.useCallback)(()=>{pe().then(e=>{Ot(e),Et(e.recentLimit);let t=Lr(e.shortcuts);Pt(t),Br(Rr(t,`openInNewTab`)),It(e=>e+1),Di.current||(Di.current=!0,Go(Wo(e)))},()=>{Et(10),Di.current=!0,Go(!1)})},[Go,Wo]),qo=(0,W.useCallback)(()=>{Ge().then(wt,()=>wt([]))},[]),Jo=(0,W.useCallback)(()=>{Ke().then(ve,()=>ve([]))},[]),Yo=t.filter(e=>!e.hidden),Xo=Yo.map($x),Zo=Math.max(Yo.findIndex(e=>e.id===o),0),Qo=Yo.map((e,t)=>e.pinned?t:-1).filter(e=>e>=0),$o=m.map(e=>({id:e.id,name:e.name,color:e.color,collapsed:e.collapsed,tabs:Yo.map((t,n)=>t.group===e.id?n:-1).filter(e=>e>=0)})).filter(e=>e.tabs.length>0),es=JSON.stringify([Xo,Zo,Qo,$o,C]);(0,W.useEffect)(()=>{if(!B)return;let e=(B.pinnedTabs?.length??0)>0||(B.tabGroups?.length??0)>0||(B.savedTabGroups?.length??0)>0;if(!B.restoreTabs&&!e&&Qo.length===0&&$o.length===0&&C.length===0)return;let t=setTimeout(()=>void ze(Xo,Zo,Qo,$o,C),700);return()=>clearTimeout(t)},[es,B?.restoreTabs]),(0,W.useEffect)(()=>{let{tabs:e,activeId:t}=X.current,n=e.find(e=>e.id===t);n&&n.fresh&&eS(n)===`files`&&Q(n.id,tS(n),!0),Uo(),Ko(),Jo(),j().then(xe,()=>xe(null))},[Q,Uo,Ko,Jo]),(0,W.useEffect)(()=>{if(te().then(L,()=>L(null)),E.available)return pr(`update.checked`,()=>{te().then(L,()=>L(null))})},[]),(0,W.useEffect)(()=>{if(!E.available)return;let t=pr(`share.pair.request`,e=>{e.requestId&&e.code&&re({requestId:e.requestId,deviceName:e.deviceName??``,code:e.code})}),n=pr(`share.pair.code`,t=>{t.code&&ye(e(`pairing_code_code`,{code:t.code}))}),r=pr(`share.pair.result`,t=>{t.ok===!1&&ye(t.error??e(`pairing_failed`))});return()=>{t(),n(),r()}},[e]),(0,W.useEffect)(()=>{let e=setInterval(Jo,3e4);return()=>clearInterval(e)},[Jo]),(0,W.useEffect)(()=>{q===`home`&&(qo(),Jo())},[q,K.id,qo,Jo]),(0,W.useEffect)(()=>{if(E.available)return pr(`fs.archive.encrypted`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;he(t).then(e=>{Object.keys(e).length!==0&&(fS(Ri.current,t,e),r(n=>n.some(e=>e.listing?.path===t)?n.map(n=>{if(n.listing?.path!==t)return n;let r=!1,i=n.listing.entries.map(t=>t.isEncrypted||e[t.name]!==!0?t:(r=!0,{...t,isEncrypted:!0}));return r?{...n,listing:{...n.listing,entries:i}}:n}):n))},()=>void 0)})},[]),(0,W.useEffect)(()=>{if(!E.available)return;let e=E.on(e=>{e.type===`app.resume`&&window.setTimeout(()=>E.send({type:`app.ready`}),200)});return E.send({type:`app.ready`}),e},[]),(0,W.useEffect)(()=>{if(E.available)return pr(`app.navigate`,e=>{if(typeof e?.path!=`string`)return;let t=e.path,{tabs:n}=X.current,r=e.startup===!0;r&&Wx.has(t)?Gx(t):r&&!Di.current?Oi.current.includes(t)||Oi.current.push(t):(r&&n.length===1&&n[0].fresh?ta(n[0].id,t):kf(t)?ta(nS(X.current),t):ra(t,!0,!1),r&&Gx(t))})},[ta,ra]),(0,W.useEffect)(()=>{if(E.available)return pr(`fs.measure`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;we(t).then(({sizes:e,counts:n})=>{Object.keys(e).length>0&&(dS(ji.current,t,e),r(n=>n.some(e=>e.listing?.path===t)?n.map(n=>n.listing?.path===t?{...n,listing:{...n.listing,folderSizes:{...n.listing.folderSizes,...e}}}:n):n)),Object.keys(n).length>0&&(dS(Ii.current,t,n),r(e=>e.some(e=>e.listing?.path===t)?e.map(e=>e.listing?.path===t?{...e,listing:{...e.listing,counts:{...e.listing.counts,...n}}}:e):e))},()=>void 0)})},[]),(0,W.useEffect)(()=>{let e=e=>{if(Kr(e.target))return;if(e.key===`BrowserBack`){e.preventDefault(),oo();return}if(e.key===`BrowserForward`){e.preventDefault(),so();return}if(e.key===`Escape`&&Ue.open){e.preventDefault(),yi();return}let t=Hr(e);if(J(V,`closeTab`,t)&&(e.preventDefault(),fa(nS(X.current))),J(V,`newTab`,t)&&(e.preventDefault(),ra()),J(V,`reopenTab`,t)&&(e.preventDefault(),pa()),J(V,`goBack`,t)&&(e.preventDefault(),oo()),J(V,`goForward`,t)&&(e.preventDefault(),so()),J(V,`goUp`,t)&&(e.preventDefault(),co()),J(V,`find`,t)&&(e.preventDefault(),q===`files`?bi():xi()),J(V,`location`,t)&&(e.preventDefault(),Rt(e=>e+1)),J(V,`home`,t)){e.preventDefault();let t=se.find(e=>e.kind===`home`)?.path;t&&Ra(t)}J(V,`iconsView`,t)&&(e.preventDefault(),q===`files`&&Fo({mode:`grid`})),J(V,`detailsView`,t)&&(e.preventDefault(),q===`files`&&Fo({mode:`list`})),J(V,`nextTab`,t)&&(e.preventDefault(),za(1)),J(V,`previousTab`,t)&&(e.preventDefault(),za(-1)),J(V,`hidden`,t)&&(e.preventDefault(),ge().then(()=>{Bt(e=>e+1),uo()})),J(V,`undo`,t)&&(e.preventDefault(),Mo(!0)),J(V,`redo`,t)&&(e.preventDefault(),Mo(!1)),J(V,`statusCenter`,t)&&(e.preventDefault(),Pn(null),kn(e=>!e)),J(V,`historyPanel`,t)&&(e.preventDefault(),kn(!1),Pn(e=>e===`history`?null:`history`)),J(V,`sharePanel`,t)&&(e.preventDefault(),kn(!1),Pn(e=>e===`share`?null:`share`)),J(V,`closedTabsPanel`,t)&&(e.preventDefault(),kn(!1),Pn(e=>e===`closedTabs`?null:`closedTabs`)),J(V,`viewMenu`,t)&&(e.preventDefault(),q===`files`&&(kn(!1),Pn(e=>e===`view`?null:`view`))),J(V,`fileTray`,t)&&(e.preventDefault(),Oo()),J(V,`detailsPanel`,t)&&(e.preventDefault(),(q===`files`||q===`recycle`||q===`gallery`)&&Ht(e=>!e)),J(V,`overview`,t)&&(e.preventDefault(),Pn(null),kn(!1),sa(`home`)),J(V,`recycleBin`,t)&&(e.preventDefault(),Pn(null),kn(!1),sa(`recycle`)),J(V,`gallery`,t)&&(e.preventDefault(),Pn(null),kn(!1),sa(`gallery`)),J(V,`settings`,t)&&(e.preventDefault(),Pn(null),kn(!1),sa(`settings`)),J(V,`sidebar`,t)&&(e.preventDefault(),la()),J(V,`splitView`,t)?(e.preventDefault(),Ba()):Object.keys(V).some(e=>e!==`openInNewTab`&&J(V,e,t))||q!==`files`||e.key.length!==1||e.key===` `||e.ctrlKey||e.altKey||e.metaKey||(e.preventDefault(),wi(e.key))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[V,q,Ue.open,fa,pa,ra,oo,so,co,bi,xi,yi,wi,Fo,za,Ra,se,uo,Mo,Ba,sa,la,Oo]),(0,W.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),oo()):(e.button===4||e.button===9)&&(e.preventDefault(),so())},t=e=>{(e.button===3||e.button===4||e.button===8||e.button===9)&&e.preventDefault()};return window.addEventListener(`mousedown`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`auxclick`,t),()=>{window.removeEventListener(`mousedown`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`auxclick`,t)}},[oo,so]),(0,W.useEffect)(()=>{if(E.available)return pr(`app.navigation`,e=>{switch(e?.direction){case`back`:oo();break;case`forward`:so()}})},[oo,so]);let ts=(0,W.useMemo)(()=>{let e=new Set;for(let n of t){if(eS(n)!==`files`)continue;let t=tS(n);if(t&&!Nc(t)){if(y(t)){let n=sS(p(t));n&&e.add(n)}else e.add(t)}}return[...e]},[t]),rs=ts.join(`\0`);(0,W.useEffect)(()=>{if(!E.available)return;let e=()=>E.send({type:`fs.watch`,payload:{paths:ts,owner:`app`}});e();let t=window.setInterval(e,15e3);return()=>window.clearInterval(t)},[rs,o]);let is=eS(Xr)===`files`?tS(Xr):``;(0,W.useEffect)(()=>{E.available&&E.send({type:`fs.focus`,payload:{path:is||null}})},[is]);let as=(0,W.useCallback)(()=>{let{tabs:e,activeId:t}=X.current,n=e.find(e=>e.id===t);if(!n||eS(n)!==`files`||n.loading)return;let r=tS(n);r&&Q(n.id,r,!0)},[Q]),os=(0,W.useRef)(new Map),ss=(0,W.useRef)(o);(0,W.useEffect)(()=>{if(ss.current===o)return;ss.current=o;let e=Date.now();e-(os.current.get(o)??0)<1e3||(os.current.set(o,e),as())},[o,as]),(0,W.useEffect)(()=>{if(!E.available)return;let e=()=>{document.visibilityState===`visible`&&as()};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[as]),(0,W.useEffect)(()=>{if(!E.available)return;let e=e=>{let{tabs:t,activeId:n}=X.current;for(let r of t){if(eS(r)!==`files`||r.loading||e&&r.id!==n)continue;let t=tS(r);t&&Nc(t)&&Q(r.id,t,!0)}},t=window.setInterval(()=>e(!0),5e3),n=window.setInterval(()=>e(!1),3e4);return()=>{window.clearInterval(t),window.clearInterval(n)}},[Q]);let cs=(0,W.useCallback)((e,t)=>{let r=!0;for(let i of X.current.tabs){let a=i.listing;if(eS(i)!==`files`||!a||!n(a.path,e))continue;if(!t.every(e=>a.entries.some(t=>n(t.fullPath,e.path)))){r=!1;continue}let o=iS(i,Zr);Z(i.id,e=>{let r=e.listing;if(!r)return{};let a=[...r.entries],s=!1;for(let e of t){let t=a.findIndex(t=>n(t.fullPath,e.path));if(t<0)continue;let c=a[t],l=e.isDirectory?c.size:e.size;if(l===c.size&&c.modified===e.modified&&c.created===e.created&&c.isHidden===e.isHidden&&c.isSystem===e.isSystem)continue;let u={...c,size:l,modified:e.modified,created:e.created,isHidden:e.isHidden,isSystem:e.isSystem};a.splice(t,1),o.sort===`name`?a.splice(t,0,u):(a.splice(or(a,u,o),0,u),(r.total??0)>a.length&&Wi.current.add(i.id)),s=!0}return s?{listing:{...r,entries:a,signature:r.signature+1}}:{}})}return r},[Z,Zr]);(0,W.useEffect)(()=>{if(E.available)return pr(`fs.changed`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;if(e.entries&&e.entries.length>0&&cs(t,e.entries))return;let r=X.current.tabs.filter(e=>eS(e)===`files`&&n(tS(e),t)),i=X.current.tabs.filter(e=>{let r=tS(e);return eS(e)===`files`&&r.length>0&&y(r)&&n(p(r),t)});if(r.length!==0||i.length!==0){Oe(t);for(let e of i){let r=X.current.tabs.find(t=>t.id===e.id),i=r?tS(r):``;r&&eS(r)===`files`&&!r.loading&&y(i)&&n(p(i),t)&&Q(e.id,i,!0)}r.length!==0&&F(t,!0,$r,0,void 0,void 0,!0).then(e=>{let t=t=>Bi({...e,folderSizes:{...t?.folderSizes??{},...e.folderSizes},counts:{...t?.counts??{},...e.counts}}),i=(r,a)=>{window.setTimeout(()=>{let o=X.current.tabs.find(e=>e.id===r);o&&eS(o)===`files`&&n(tS(o),e.path)&&(o.loading?a>1&&i(r,a-1):Z(r,()=>({listing:t(o.listing??void 0)})))},300)};for(let a of r){let r=X.current.tabs.find(e=>e.id===a.id);r&&eS(r)===`files`&&n(tS(r),e.path)&&(r.loading?i(a.id,10):Z(a.id,()=>({listing:t(r.listing??void 0)})))}},()=>void 0)}})},[$r,Q,Z,cs,Bi]);let ls=K.index>0,us=K.index<K.history.length-1,ds=(e,t)=>{let r=iS(e,Zr),i=e.listing?.path??e.history[e.index]??``,a=y(i),o=a&&x(i);return(0,Y.jsx)(kl,{platform:be?.platform,busyPaths:Tn,confirmDelete:B?.confirmDelete??ce().confirmDelete,cutPaths:gr,previewVideoAudio:B?.previewVideoAudio??ce().previewVideoAudio,previewVideoAutoplay:B?.previewVideoAutoplay??ce().previewVideoAutoplay,showDetails:!1,onPreviewInfo:t?H:Jt,onActivate:()=>Qt(t?`primary`:`secondary`),enableShortcuts:!Gr||(t?Zt===`primary`:Zt===`secondary`),error:e.error,find:e.id===Xr.id?{...Ue,currentPath:pi<0?null:ui[pi]}:void 0,selectMatchesToken:e.id===Xr.id?$e:0,imageStripHeight:ai,listing:e.listing,loading:e.loading,onImageStripHeight:Ro,readOnly:a&&!o||Nc(e.listing?.path??``),onOpen:(t,n)=>{n?ra(t):Q(e.id,t)},onOpenFile:(t,n)=>{Nc(t)?Yc(t).catch(e=>void ye(oS(e))):S(t)?B?.archiveHandler??ce().archiveHandler?n?ra(t):Q(e.id,t):de(t):y(t)?(async()=>{let e=await Le(t,mt.current,lS(t));if(!e.path&&Re(e.error)){let n=p(t),r=I(n);r&&Ce(n);let i=await Pe(n,!!r);i&&(Ne(n,i),e=await Le(t,mt.current,i))}e.path?de(e.path):e.error&&ye(e.error)})():de(t)},onRefresh:()=>{let t=e.listing?.path;t&&ia(t)},onLoadMore:()=>void Ki(e.id),onLoadRest:()=>void Ji(e.id),onEnsureComplete:()=>void Yi(e.id),onRename:aa,onSelectionCountChange:t?to:no,onSetTags:(t,n,r)=>Bo(e.id,t,n,r),selectionMenuRequest:t?hn.primary:hn.secondary,onSort:t=>Vo(e.id,t),onPaste:Eo,onClipboardChanged:()=>void bo(),onTransfer:ko,onAddToTray:e=>void po(e),onAddFavorite:e=>void ho(e),onRemoveFavorite:e=>void go(e),favoritePaths:jt,onExtractArchive:(e,t)=>void vs(e,t),onOpenAsArchive:e=>void xs(e),onAddToStartMenu:(e,t,n)=>void bs(e,t,n),openOnSingleClick:B?.openOnSingleClick??ce().openOnSingleClick,pendingRename:vn&&t===(Zt===`primary`)&&n(vn.directory,e.listing?.path??``)?vn.path:null,pendingRenameToken:vn?.token??0,refreshToken:zt,shortcuts:V,showCheckboxes:B?.showCheckboxes??ce().showCheckboxes,showImages:ii,view:r})},fs=Ue.open&&(0,Y.jsx)(sg,{current:pi,focusToken:Xe,matchCase:Ue.matchCase,mode:Ue.mode,onClose:yi,onMatchCase:()=>qe(e=>({...e,matchCase:!e.matchCase})),onMode:()=>qe(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Ti(1),onPrevious:()=>Ti(-1),onQuery:e=>qe(t=>({...t,query:e})),onRegex:()=>qe(e=>({...e,regex:!e.regex})),query:Ue.query,regex:Ue.regex,total:ui.length,onSelectMatches:ui.length>0?()=>et(e=>e+1):void 0}),ps=q===`files`&&y(Ir),ms=ps&&x(Ir),hs=ps&&K.listing?.archiveEncrypted===!0,gs=async(e,t,n=!1)=>{let r=p(e),i=await Te(r,t,mt.current,lS(r),n);if(!i.ok&&Re(i.error)){let e=I(r);e&&Ce(r);let a=await Pe(r,!!e);a&&(Ne(r,a),i=await Te(r,t,mt.current,a,n))}return i.cancelled||i.ok?null:i.error??``},_s=async(e,t)=>{let r=sS(e);if(!r)return null;let i=t===`named`;if(t===`auto`){let t=n(e,Ir)?K.listing?.entries??[]:(await F(e,!1,!1,mt.current,lS(e))).entries;i=!(t.length===1&&t[0].isDirectory)}let a=r.includes(`\\`)?`\\`:`/`;return i?`${r.replace(/[\\/]+$/,``)}${a}${cS(e)}`:r},vs=async(t,r)=>{let i=r.endsWith(`-delete`),a=i?r.slice(0,-7):r,o=t.map(p),s=[];if(a===`choose`){let e=sS(o[0]),t=e?await Li(e):null;if(!t)return;for(let e of o)s.push({archive:e,target:t})}else for(let e of o){let t=await _s(e,a);t&&s.push({archive:e,target:t})}let c=[];for(let{archive:e,target:t}of s){let n=await gs(e,t,i);n!==null&&c.push(n.length>0&&s.length>1?`${v(e)}: ${n}`:n)}Fe();for(let e of new Set([...s.map(e=>e.target),Ir]))ia(e);if(c.length>0){ye(`${e(`could_not_extract_the_archive`)}\n${c.join(`
`)}`);return}let l=i&&y(Ir)?s.find(e=>n(p(Ir),e.archive)):void 0;if(l){let e=sS(l.archive)??Ir;Z(K.id,t=>({history:t.history.map((n,r)=>r===t.index?e:n)})),Q(K.id,e,!0)}},ys=async(e,t)=>{await vs([e],t)},bs=async(t,n,r)=>{let i=await Ct(t,n,r);i.ok?r&&!i.pinned&&ye(i.error??e(`the_shortcut_was_added_but_windows_did_not_pin_it`)):ye(i.error??e(`could_not_add_the_shortcut`))},xs=async t=>{await Me(t)?(a(t),Q(K.id,t)):ye(e(`this_file_could_not_be_opened_as_an_archive`))},Ss=async e=>{ps&&await ys(Ir,e)},Cs=async()=>{ps&&await ys(Ir,`choose`)},ws=(0,Y.jsxs)(bS,{children:[(0,Y.jsx)(xS,{"data-shortcut":Wr(V.goBack),disabled:!ls,onClick:e=>{K.index>0&&Vr(e)?ra(K.history[K.index-1]):oo()},onContextMenu:e=>{K.index<=0||(e.preventDefault(),U({x:e.clientX,y:e.clientY,tab:K,direction:`back`}))},title:e(`back`),type:`button`,children:(0,Y.jsx)(Cn,{})}),(0,Y.jsx)(xS,{"data-shortcut":Wr(V.goForward),disabled:!us,onClick:e=>{K.index<K.history.length-1&&Vr(e)?ra(K.history[K.index+1]):so()},onContextMenu:e=>{K.index>=K.history.length-1||(e.preventDefault(),U({x:e.clientX,y:e.clientY,tab:K,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,Y.jsx)(xn,{})}),(0,Y.jsx)(xS,{"data-shortcut":Wr(V.goUp),disabled:q!==`files`||!zr,onClick:e=>{zr&&(Vr(e)?ra(zr):Ra(zr))},title:e(`up_one_level`),type:`button`,children:(0,Y.jsx)(ln,{})}),(0,Y.jsx)(mg,{focusToken:Lt,icon:oi,label:q===`files`?void 0:e(wf[q]),onContextMenu:q===`files`?(e,t,n)=>cn({x:t,y:n,path:e}):void 0,onNavigate:Ra,path:q===`files`?Ir:Fr}),q===`files`&&(!ps||ms)&&(0,Y.jsx)(xS,{onClick:e=>$a(e,Ir,()=>void Q(K.id,Ir,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,Y.jsx)(Yn,{})}),(0,Y.jsx)(xS,{"data-shortcut":Wr(V.find),onClick:()=>q===`files`?bi():xi(),title:e(`search`),type:`button`,children:(0,Y.jsx)($n,{})}),pn.primary>0&&(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(jx,{}),(0,Y.jsx)(xS,{onClick:e=>ro(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,Y.jsx)(In,{})})]}),(0,Y.jsx)(`span`,{ref:Rn,style:{display:`contents`}}),ps&&(0,Y.jsxs)(SS,{children:[(0,Y.jsx)(jx,{}),hs&&(0,Y.jsxs)(CS,{title:e(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,Y.jsx)(fn,{size:12}),e(`encrypted`)]}),(0,Y.jsx)(xS,{onClick:()=>void Cs(),onContextMenu:e=>{e.preventDefault(),rn({x:e.clientX,y:e.clientY})},title:e(`extract_archive`),type:`button`,children:(0,Y.jsx)(Mn,{})}),(0,Y.jsx)(da,{icon:(0,Y.jsx)(sn,{size:15}),onChange:e=>{let t=Number(e);pt(t),mt.current=t,ps&&Q(K.id,Ir,!0)},options:Qx.map(t=>({...t,label:e(t.label)})),tooltip:`${e(`archive_encoding`)}: ${e(Qx.find(e=>e.value===String(dt))?.label??`auto`)}`,value:String(dt)})]})]}),Ts=nt.open?{...nt,index:ot}:null,Es=t=>{let n=kf(t);return n?e(wf[n]):Ic(t,ti)??fi(ri,t,Mf(t)||e(`files`))},Ds=(0,W.useMemo)(()=>({columns:tr,gridSize:G,iconSize:ur,mode:ar,sort:`name`,sortDescending:!1}),[tr,G,ur,ar]),Os=(0,W.useMemo)(()=>({...Qr,columns:[],mode:`grid`}),[Qr]),ks=(0,W.useMemo)(()=>q===`recycle`?{columnList:Qb,columns:tr,global:!1,onChange:hr,onColumns:fr,onShowImages:mr,resetSizes:{iconSize:18},resetWidths:!1,showImages:rr,view:Ds}:q===`gallery`?{columnsPanel:!1,listIconSize:!1,modeSwitch:!1,onChange:zo,view:Os}:{onChange:Fo,onColumns:Io,onShowImages:Lo,showImages:ii,view:Qr},[q,tr,rr,Ds,fr,mr,hr,Os,zo,Qr,Fo,Io,ii,Lo]);return(0,Y.jsx)(li,{value:ri,children:(0,Y.jsxs)(mS,{$rounded:Ie,children:[(0,Y.jsx)(sp,{settings:B,theme:At}),(0,Y.jsx)(mb,{activeId:K.id,closedTabs:Wn,groups:m.map(e=>({...e,count:Yo.filter(t=>t.group===e.id).length})),selectedTabs:u,onClose:fa,onGroupContextMenu:(e,t,n)=>D({x:t,y:n,group:e}),onNewTab:()=>ra(),onReorder:Ho,onReorderGroup:ja,onReorderGroupToEnd:Na,onReorderToEnd:Ma,savedGroups:C.map(e=>({name:e.name,color:e.color,count:e.tabs.length})),onRestoreSavedGroup:Oa,onOpenHistory:e=>sa(`history`,e),onRestoreClosed:ma,onTabContextMenu:Ia,onTabSelect:ga,onToggleGroup:Sa,onTransferToTab:ko,onSelect:c,viewMenu:ks,tasks:bn,onClearTasks:Ao,onCancelTask:jo,activityOpen:On,onActivityOpenChange:kn,panel:An,onPanelChange:Pn,trayCount:yr.length+Jn.length,trayVisible:_r,onToggleTray:Oo,split:Gr,canSplit:q===`files`,onToggleSplit:Ba,details:Vt,canDetails:q===`files`||q===`recycle`||q===`gallery`,onToggleDetails:()=>Ht(e=>!e),currentFolder:q===`files`&&!Nc(Ir)?Ir:``,shortcuts:V,tabs:t.filter(e=>!e.hidden).map(n=>{let r=eS(n),i=tS(n),a=n.splitWith?t.find(e=>e.id===n.splitWith):void 0,o=a?tS(a):``;return{id:n.id,kind:r,path:a?`${i}  |  ${o}`:i,place:r===`files`?di(ri,i):void 0,archive:r===`files`&&y(i),split:!!a,pinned:n.pinned,groupId:n.group,title:r===`files`?Ic(i,ti)??fi(ri,i,v(i)||e(`files`)):e(wf[r]),partner:a?{title:Ic(o,ti)??fi(ri,o,v(o)||e(`files`)),place:di(ri,o)}:void 0}})}),(0,Y.jsxs)(hS,{children:[(0,Y.jsx)(Ag,{activeKind:q,asideRef:Fn,currentPath:q===`files`?Fr:``,drives:P,historyVersion:Mt,onNavigate:Ra,onOpenView:sa,homePath:se.find(e=>e.kind===`home`)?.path??``,places:se,recent:bt,recentLimit:Tt,version:Ft}),(0,Y.jsxs)(vS,{ref:mi,children:[(0,Y.jsxs)(kS,{children:[(0,Y.jsxs)(AS,{children:[q!==`files`&&ws,(0,Y.jsx)(yS,{children:(0,Y.jsxs)(W.Suspense,{fallback:null,children:[q!==`files`&&nt.open&&(0,Y.jsx)(sg,{current:ot,focusToken:it,matchCase:nt.matchCase,mode:nt.mode,onClose:Si,onMatchCase:()=>rt(e=>({...e,matchCase:!e.matchCase})),onMode:()=>rt(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Ci(1),onPrevious:()=>Ci(-1),onQuery:e=>rt(t=>({...t,query:e})),onRegex:()=>rt(e=>({...e,regex:!e.regex})),placeholder:e(`search`),query:nt.query,regex:nt.regex,total:lt,onSelectMatches:q===`gallery`||q===`recycle`?()=>et(e=>e+1):void 0}),q===`files`?Gr&&Ur?(0,Y.jsxs)(TS,{ref:Za,children:[(0,Y.jsxs)(ES,{style:{flex:ae},children:[(0,Y.jsxs)(wS,{$active:Zt===`primary`,onPointerDown:()=>Qt(`primary`),children:[(0,Y.jsx)(xS,{"data-shortcut":Wr(V.goBack),disabled:!ls,onClick:e=>{let t=K.index-1;t<0||(Vr(e)?ra(K.history[t]):na(K.id,K.history[t],t))},onContextMenu:e=>{K.index<=0||(e.preventDefault(),U({x:e.clientX,y:e.clientY,tab:K,direction:`back`}))},title:e(`back`),type:`button`,children:(0,Y.jsx)(Cn,{})}),(0,Y.jsx)(xS,{"data-shortcut":Wr(V.goForward),disabled:!us,onClick:e=>{let t=K.index+1;t>=K.history.length||(Vr(e)?ra(K.history[t]):na(K.id,K.history[t],t))},onContextMenu:e=>{K.index>=K.history.length-1||(e.preventDefault(),U({x:e.clientX,y:e.clientY,tab:K,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,Y.jsx)(xn,{})}),(0,Y.jsx)(xS,{"data-shortcut":Wr(V.goUp),disabled:!zr,onClick:e=>{zr&&(Vr(e)?ra(zr):Q(K.id,zr))},title:e(`up_one_level`),type:`button`,children:(0,Y.jsx)(ln,{})}),(0,Y.jsx)(mg,{focusToken:Zt===`primary`?Lt:void 0,onContextMenu:(e,t,n)=>cn({x:t,y:n,path:e}),onNavigate:(e,t)=>t?ra(e):void Q(K.id,e),path:Ir}),(0,Y.jsx)(xS,{onClick:e=>$a(e,Ir,()=>void Q(K.id,Ir,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,Y.jsx)(Yn,{})}),(0,Y.jsx)(xS,{"data-shortcut":Wr(V.find),onClick:bi,title:e(`search`),type:`button`,children:(0,Y.jsx)($n,{})}),pn.primary>0&&(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(jx,{}),(0,Y.jsx)(xS,{onClick:e=>ro(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,Y.jsx)(In,{})})]})]}),ds(K,!0),Zt===`primary`&&fs]}),(0,Y.jsx)(DS,{onDoubleClick:()=>oe(.5),onPointerDown:Qa,title:e(`drag_to_resize_double_click_to_reset`)}),(0,Y.jsxs)(ES,{$enter:!0,style:{flex:1-ae},children:[(0,Y.jsxs)(wS,{$active:Zt===`secondary`,onPointerDown:()=>Qt(`secondary`),children:[(0,Y.jsx)(xS,{"data-shortcut":Wr(V.goBack),disabled:Ur.index<=0,onClick:e=>{let t=Ur.index-1;t<0||(Vr(e)?ra(Ur.history[t]):na(Ur.id,Ur.history[t],t))},onContextMenu:e=>{Ur.index<=0||(e.preventDefault(),U({x:e.clientX,y:e.clientY,tab:Ur,direction:`back`}))},title:e(`back`),type:`button`,children:(0,Y.jsx)(Cn,{})}),(0,Y.jsx)(xS,{"data-shortcut":Wr(V.goForward),disabled:Ur.index>=Ur.history.length-1,onClick:e=>{let t=Ur.index+1;t>=Ur.history.length||(Vr(e)?ra(Ur.history[t]):na(Ur.id,Ur.history[t],t))},onContextMenu:e=>{Ur.index>=Ur.history.length-1||(e.preventDefault(),U({x:e.clientX,y:e.clientY,tab:Ur,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,Y.jsx)(xn,{})}),(0,Y.jsx)(xS,{"data-shortcut":Wr(V.goUp),disabled:!Yr,onClick:e=>{Yr&&(Vr(e)?ra(Yr):Q(Ur.id,Yr))},title:e(`up_one_level`),type:`button`,children:(0,Y.jsx)(ln,{})}),(0,Y.jsx)(mg,{focusToken:Zt===`secondary`?Lt:void 0,onContextMenu:(e,t,n)=>cn({x:t,y:n,path:e}),onNavigate:(e,t)=>t?ra(e):void Q(Ur.id,e),path:Jr}),(0,Y.jsx)(xS,{onClick:e=>$a(e,Jr,()=>void Q(Ur.id,Jr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,Y.jsx)(Yn,{})}),(0,Y.jsx)(xS,{"data-shortcut":Wr(V.find),onClick:bi,title:e(`search`),type:`button`,children:(0,Y.jsx)($n,{})}),pn.secondary>0&&(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(jx,{}),(0,Y.jsx)(xS,{onClick:e=>ro(`secondary`,e),title:e(`selection_menu`),type:`button`,children:(0,Y.jsx)(In,{})})]})]}),ds(Ur,!1),Zt===`secondary`&&fs]})]}):(0,Y.jsxs)(Y.Fragment,{children:[ws,(0,Y.jsxs)(OS,{children:[ds(K,!0),fs]})]}):q===`home`?(0,Y.jsx)(Rx,{platform:be?.platform,drives:P,find:Ts,historyVersion:Mt,onSearchMatches:ut,homePath:se.find(e=>e.kind===`home`)?.path??``,onDrivesChanged:Jo,onHistoryChanged:()=>Nt(e=>e+1),onAddToTray:e=>void po(e),onAddFavorite:e=>void ho(e),onRemoveFavorite:e=>void go(e),favoritePaths:jt,onExtractArchive:(e,t)=>void vs(e,t),onOpenAsArchive:e=>void xs(e),onAddToStartMenu:(e,t,n)=>void bs(e,t,n),settingsVersion:Ft,theme:At,onOpen:Ra,onLayoutChanged:Ko,onPlacesChanged:ue,onRecentCleared:qo,places:se,recent:bt,recentLimit:Tt,visibilityVersion:zt}):q===`settings`?(0,Y.jsx)(zx,{appInfo:be,find:Ts,focusSection:De,onSearchMatches:ut,onSettingsChanged:Ko}):q===`gallery`?(0,Y.jsx)(Bx,{platform:be?.platform,toolbarSlot:Ln,onStatusChange:Vn,confirmDelete:B?.confirmDelete??ce().confirmDelete,find:Ts,onSearchMatches:ut,openOnSingleClick:B?.openOnSingleClick??ce().openOnSingleClick,onAddToTray:e=>void po(e),onAddFavorite:e=>void ho(e),onRemoveFavorite:e=>void go(e),favoritePaths:jt,onExtractArchive:(e,t)=>void vs(e,t),onOpenAsArchive:e=>void xs(e),onAddToStartMenu:(e,t,n)=>void bs(e,t,n),shortcuts:V,showCheckboxes:B?.showCheckboxes??ce().showCheckboxes,selectMatchesToken:$e,onPreviewChange:Ua,view:Qr}):q===`history`?(0,Y.jsx)(Hx,{onOpen:(e,t)=>t?ra(e):Ra(e),onStatusChange:Vn,toolbarSlot:Ln}):(0,Y.jsx)(Vx,{find:Ts,toolbarSlot:Ln,columns:tr,gridSize:G,iconSize:ur,imageStripHeight:ai,mode:ar,onImageStripHeight:Ro,onStatusChange:Vn,onOpenLocation:Ra,onShowDetails:()=>Ht(!0),platform:be?.platform,selectMatchesToken:$e,showPreview:rr,onPreviewChange:Wa})]})},q)]}),(q===`files`||q===`gallery`||q===`recycle`)&&(0,Y.jsx)(ao,{emptyNote:e(`nothing_selected`),info:qa,onWidth:Va,open:Vt,selectionNote:Ja,videoAudio:B?.previewVideoAudio??ce().previewVideoAudio,videoAutoplay:B?.previewVideoAutoplay??ce().previewVideoAutoplay,width:Ut})]}),(0,Y.jsxs)(FS,{children:[(0,Y.jsx)(`span`,{children:Ya}),be?(0,Y.jsxs)(jS,{children:[(0,Y.jsx)(Gd,{}),Xa&&(0,Y.jsx)(nd,{git:Xa}),(0,Y.jsxs)(`span`,{children:[`v`,be.version,` · `,be.platform]}),be.debug&&(0,Y.jsx)(PS,{children:`debug`}),Se?.available&&(0,Y.jsxs)(MS,{onClick:e=>{je(`updates`),sa(`settings`,Vr(e))},title:e(`version_version_is_available`,{version:Se.latest}),type:`button`,children:[(0,Y.jsx)(NS,{}),e(`update_available`)]})]}):(0,Y.jsxs)(jS,{children:[Xa&&(0,Y.jsx)(nd,{git:Xa}),(0,Y.jsx)(`span`,{children:e(`browser_preview`)})]})]})]})]}),(0,Y.jsx)(pc,{clipboardItems:Jn,clipboardMove:Qn,currentDirectory:q===`files`?Fr:``,items:yr,onAdd:e=>void po(e),onClear:_o,onClose:()=>vr(!1),onCopyToClipboard:e=>void xo(e),onPosition:Do,onRemove:mo,onTransfer:ko,position:wr,visible:_r}),$t&&(0,Y.jsx)(ca,{creationOnly:!0,directory:$t.directory,menu:{x:$t.x,y:$t.y,paths:[],background:!0},onClose:()=>en(null),onCreateFile:e=>void io(e),onCreateFolder:e=>void io(null,e),shortcuts:V}),on&&(0,Y.jsx)(ca,{allowCompression:!0,directory:sS(on.path)??on.path,menu:{x:on.x,y:on.y,paths:[on.path]},onAddToTray:e=>void po(e),onAddFavorite:e=>void ho(e),onRemoveFavorite:e=>void go(e),favoritePaths:jt,onExtractArchive:(e,t)=>void vs(e,t),onOpenAsArchive:e=>void xs(e),onAddToStartMenu:(e,t,n)=>void bs(e,t,n),onArchiveCreated:e=>{e&&ia(sS(on.path)??on.path)},onClose:()=>cn(null),onCompressTo:(e,t)=>dn({paths:e,name:t}),onCopy:(e,t)=>void xt(e,t),onDelete:e=>void yt(e,!1).then(()=>ia(sS(on.path)??on.path)),onOpen:(e,t)=>t?ra(e):void Q(K.id,e),onOpenFile:e=>void de(e),onPaste:e=>void Dt(e).then(t=>{t.ok&&ia(e)}),onRefresh:()=>ia(on.path),shortcuts:V,target:{path:on.path,isDirectory:!0}}),un&&(0,Y.jsx)(wa,{initialDirectory:sS(on?.path??Ir)??Ir,initialName:un.name,onCancel:()=>dn(null),onCompress:async e=>{let t=await vt(un.paths,e);return t.cancelled?!0:(!t.ok&&t.error&&ye(t.error),t.ok)}}),an&&(0,Y.jsx)(Xi,{items:[{label:Es(an.tab.history[an.tab.index]??``),icon:(0,Y.jsx)(jf,{location:an.tab.history[an.tab.index]??``}),tooltip:an.tab.history[an.tab.index]??``,disabled:!0,onSelect:()=>void 0},...an.tab.history.map((e,t)=>({path:e,index:t})).filter(({index:e})=>an.direction===`back`?e<an.tab.index:e>an.tab.index).sort((e,t)=>an.direction===`back`?t.index-e.index:e.index-t.index).slice(0,24).map(({path:e,index:t})=>({label:Es(e),icon:(0,Y.jsx)(jf,{location:e}),tooltip:e,onSelect:()=>{let n=an.tab;U(null),na(n.id,e,t)}}))],onClose:()=>U(null),x:an.x,y:an.y}),T&&`tab`in T&&(0,Y.jsx)(Xi,{items:Fa(T.tab),onClose:()=>D(null),x:T.x,y:T.y}),T&&`group`in T&&(0,Y.jsx)(Xi,{items:La(T.group),onClose:()=>D(null),x:T.x,y:T.y}),k&&(0,Y.jsx)(Ap,{colors:k.kind===`new-group`?qx.map((t,n)=>({value:t,label:e(Jx[n])})):void 0,confirmLabel:e(`ok`),initial:k.kind===`rename-group`?k.value:e(`group`),initialColor:k.kind===`new-group`?qx[m.length%qx.length]:void 0,onCancel:()=>A(null),onConfirm:Pa,title:k.kind===`rename-group`?e(`rename_group`):e(`new_group`)}),nn&&(0,Y.jsx)(Xi,{items:[{label:e(`extract_here`),onSelect:()=>void Ss(`here`)},{label:e(`extract_to_a_folder_named_after_the_archive`),onSelect:()=>void Ss(`named`)},{label:e(`auto_extract_to_the_current_folder`),onSelect:()=>void Ss(`auto`)},{label:e(`extract_here_and_delete`),separatorBefore:!0,onSelect:()=>void Ss(`here-delete`)},{label:e(`extract_to_a_folder_and_delete_archive`),onSelect:()=>void Ss(`named-delete`)},{label:e(`auto_extract_and_delete_archive`),onSelect:()=>void Ss(`auto-delete`)}],onClose:()=>rn(null),x:nn.x,y:nn.y}),xr&&(0,Y.jsx)(fp,{action:xr.prompt.action,delaySeconds:xr.prompt.delaySeconds,hits:xr.prompt.hits,onCancel:()=>{xr.resolve(!1),Sr(null)},onConfirm:()=>{xr.resolve(!0),Sr(null)},permanent:xr.prompt.permanent},xr.id),(0,Y.jsx)(Bp,{}),(0,Y.jsx)(Zh,{}),(0,Y.jsx)(Xh,{}),Be&&(0,Y.jsx)(Zp,{request:Be}),Ve&&(0,Y.jsx)(Sh,{conflicts:Ve.conflicts,move:Ve.move,defaultAction:B?.conflictDefaultAction??ce().conflictDefaultAction,remember:B?.conflictRememberChoice??ce().conflictRememberChoice,onResolve:e=>{Ve.resolve(e),He(null)}}),ne&&(0,Y.jsx)(mx,{code:ne.code,deviceName:ne.deviceName,onAccept:()=>{Gc(ne.requestId,!0),re(null)},onReject:()=>{Gc(ne.requestId,!1),re(null)}}),(0,Y.jsx)(Ub,{}),(0,Y.jsx)(ee,{})]})})}var mS=C.div`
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
`,hS=C.div`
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
`,gS=C.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--text-muted);
`,_S=C.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
    background: transparent;
`,vS=C.main`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    /* Flush with the rail: the slit between them used to show the wallpaper as a bright line. */
    margin-left: 52px;
`,yS=C.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    ${hn}
`,bS=C.header`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 8px 10px 8px;
    padding: 8px 10px;
    ${dn}
`,xS=Ax,SS=C.div`
    display: flex;
    align-items: center;
    gap: 7px;
    margin-left: auto;
`,CS=C.span`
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
`,wS=C.div`
    display: flex;
    align-items: center;
    gap: 7px;
    /* The card floats inside its pane instead of spanning it, matching the single view's bar. */
    margin: 8px;
    padding: 8px 10px;
    ${dn}
    transition: background 140ms ease;

    /* The pane that owns the keyboard is tinted; this comes after the surface so it wins. */
    ${({$active:e})=>e&&re`
        background: rgba(var(--accent-rgb), 0.07);
    `}
`,TS=C.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,ES=C.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
    ${({$enter:e})=>e?Fn:``}
`,DS=C.div`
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
        ${yn}
    }

    &:hover::before,
    &:active::before {
        background: var(--accent-primary);
        box-shadow: 0 0 6px rgba(var(--accent-rgb), 0.45);
    }
`,OS=C.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,kS=C.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,AS=C.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,jS=C.span`
    display: inline-flex;
    align-items: center;
    gap: 10px;
`,MS=C.button`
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
    /* The pill keeps drawing attention with its pulse, but the pointer's own reply is a state
       change rather than a flash, so it eases in like every other button in the bar. */
    transition: border-color 130ms ease, background 130ms ease;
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
`,NS=C.span`
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.22);
`,PS=C.span`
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
`,FS=C.footer`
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
`;async function IS(){return E.available?await E.request(`picker.request`,void 0,5e3):null}document.documentElement.dataset.theme=ae()?`dark`:`light`;var LS=typeof CSS<`u`&&(CSS.supports(`backdrop-filter`,`blur(1px)`)||CSS.supports(`-webkit-backdrop-filter`,`blur(1px)`));document.documentElement.classList.toggle(`backdrop-blur`,LS),window.addEventListener(`pagehide`,ji);var RS=document.getElementById(`root`),zS=new URLSearchParams(window.location.search).get(`picker`),BS=zS===`folder`||zS===`file`||zS===`save`?(0,W.lazy)(()=>Lx(()=>import(`./PickerWindow-BgOfP0JI.js`).then(e=>({default:e.PickerWindow})),__vite__mapDeps([12,1,2,3,4,5,7,9,0,6]))):null,VS=BS===null?Promise.resolve(null):IS().catch(()=>null);if(RS){let e=e=>{Oi(),(0,nr.createRoot)(RS).render((0,Y.jsx)(W.StrictMode,{children:(0,Y.jsx)(A,{children:BS===null?(0,Y.jsx)(pS,{}):(0,Y.jsx)(W.Suspense,{fallback:null,children:(0,Y.jsx)(BS,{defaultExtension:e?.defaultExtension??``,extensions:e?.extensions??[],types:e?.types??``,typeIndex:e?.typeIndex??0,initial:e?.initial??``,initialName:e?.initialName??``,lastExtension:e?.lastExtension??``,mode:zS===`folder`?`folder`:`file`,multiple:e?.multiple??!1,save:zS===`save`})})})}))};Promise.all([P().catch(()=>null),VS]).then(([t,n])=>{t!==null&&(K(t.shortcuts),l(t.timeFormat,t.timeFormatPattern)),e(n)})}export{Jo as $,pr as $t,gl as A,oi as At,Qc as B,q as Bt,jf as C,Li as Ct,yl as D,di as Dt,kl as E,gi as Et,Zc as F,Yr as Ft,ic as G,hr as Gt,il as H,Ir as Ht,el as I,Hr as It,_s as J,vr as Jt,Ks as K,br as Kt,Wc as L,Pr as Lt,Xc as M,qr as Mt,rl as N,Jr as Nt,ll as O,ui as Ot,Hc as P,ni as Pt,ns as Q,gr as Qt,Uc as R,Ur as Rt,Bf as S,Ri as St,kf as T,Fi as Tt,Kc as U,Vr as Ut,tl as V,Fr as Vt,Fc as W,yr as Wt,Zo as X,xr as Xt,as as Y,_r as Yt,is as Z,wr as Zt,Uf as _,zo as _t,Zb as a,Yo as at,qf as b,ca as bt,Ag as c,Ao as ct,Xh as d,Mo as dt,Po as et,Sh as f,Bo as ft,op as g,Wo as gt,fp as h,Vo as ht,Jb as i,Fo as it,$c as j,ai as jt,ml as k,ri as kt,mg as l,jo as lt,Bp as m,Ho as mt,Ax as n,Io as nt,zy as o,qo as ot,qp as p,Uo as pt,Es as q,Cr as qt,jx as r,Ro as rt,Iy as s,Xo as st,Lx as t,Lo as tt,sg as u,No as ut,Hf as v,Ko as vt,Nf as w,Pi as wt,Jf as x,Xi as xt,Wf as y,da as yt,nl as z,Lr as zt};