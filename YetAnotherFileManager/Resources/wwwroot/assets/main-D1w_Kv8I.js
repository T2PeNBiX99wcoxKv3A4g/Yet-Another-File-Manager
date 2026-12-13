const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/OverviewView-CwEPF9f_.js","assets/dist-CYaT4qoF.js","assets/ConfirmDialog-D1iZ-nUX.js","assets/theme-DZeTjFF1.js","assets/theme--y6MTsAR.css","assets/dialog-BM0CoyNM.js","assets/textSearch-BPIT72OX.js","assets/operations-BkfuFjxi.js","assets/SettingsView-Bylzntrr.js","assets/GalleryView-DgJcjTPz.js","assets/RecycleView-DYGxXfS9.js","assets/HistoryView-DQy80QzX.js","assets/PickerWindow-C_bu_ak5.js"])))=>i.map(i=>d[i]);
import{C as e,D as t,E as n,O as r,S as i,T as a,_ as o,a as s,b as c,c as l,f as u,h as d,k as f,l as p,m,p as h,r as g,s as _,u as v,v as y,w as b,x,y as S}from"./theme-DZeTjFF1.js";import{A as C,C as w,D as T,E,P as D,S as O,_ as k,b as A,g as ee,i as te,j as ne,k as re,m as ie,p as ae,r as j,u as oe,v as M,y as se}from"./dist-CYaT4qoF.js";import{$ as ce,A as le,B as ue,C as de,D as fe,F as pe,G as me,I as he,J as ge,K as _e,M as ve,O as N,T as ye,V as P,Y as be,Z as xe,_ as Se,_t as Ce,a as we,at as Te,b as Ee,ct as F,dt as De,ft as Oe,h as ke,ht as Ae,i as je,lt as Me,m as Ne,mt as Pe,n as Fe,o as Ie,ot as Le,p as Re,pt as ze,r as I,rt as Be,st as Ve,t as He,tt as Ue,u as We,ut as Ge,v as Ke,w as qe,x as Je,y as Ye,z as Xe}from"./ConfirmDialog-D1iZ-nUX.js";import{A as L,C as Ze,D as Qe,E as $e,F as et,I as tt,M as nt,N as rt,O as it,P as at,S as ot,T as st,_ as ct,a as lt,b as ut,c as dt,d as ft,f as pt,g as mt,h as ht,i as gt,j as _t,k as vt,l as yt,m as bt,n as xt,o as St,p as Ct,r as wt,s as Tt,t as Et,u as Dt,v as Ot,w as R,x as kt,y as At}from"./operations-BkfuFjxi.js";import{$ as jt,A as Mt,At as Nt,B as Pt,C as Ft,Ct as z,D as It,Dt as Lt,E as Rt,Et as zt,F as Bt,Ft as Vt,G as Ht,H as Ut,I as Wt,It as Gt,J as B,K as Kt,L as qt,M as V,Mt as Jt,N as Yt,O as Xt,Ot as Zt,P as Qt,Pt as $t,Q as en,R as tn,Rt as nn,S as rn,St as an,T as on,Tt as sn,V as cn,W as ln,X as H,Y as un,Z as dn,_ as fn,_t as pn,a as mn,at as hn,b as gn,bt as _n,c as vn,ct as yn,d as bn,dt as xn,et as Sn,f as Cn,ft as wn,g as Tn,gt as En,h as Dn,ht as On,i as kn,j as An,jt as jn,k as Mn,kt as Nn,l as Pn,lt as Fn,m as In,mt as Ln,n as Rn,nt as zn,o as Bn,p as Vn,pt as Hn,q as Un,r as Wn,rt as Gn,s as Kn,st as qn,t as Jn,tt as Yn,u as Xn,ut as Zn,v as Qn,vt as $n,w as er,wt as tr,x as nr,xt as rr,y as ir,yt as ar,z as or,zt as sr}from"./dialog-BM0CoyNM.js";var U=D(ne(),1),cr=r();function lr(e){let t=e.name.lastIndexOf(`.`);return t<0?``:e.name.slice(t)}function W(e,t){let n=e.toLowerCase(),r=t.toLowerCase();return n<r?-1:+(n>r)}function ur(e,t,n,r){if(e.isDirectory!==t.isDirectory)return e.isDirectory?-1:1;let i=n===`size`?e.size-t.size:n===`modified`?e.modified-t.modified:n===`created`?e.created-t.created:n===`type`?W(lr(e),lr(t)):W(e.name,t.name);return i===0&&n!==`name`&&(i=W(e.name,t.name)),r?-i:i}function dr(e,t,n){let r=0,i=e.length;for(;r<i;){let a=r+i>>1;ur(e[a],t,n.sort,n.sortDescending)<0?r=a+1:i=a}return r}function fr(e,t){return[...e].sort((e,n)=>ur(e,n,t.sort,t.sortDescending))}var pr=new Map,mr=new Map,hr=new Set,gr=new Set,_r=new Map;async function vr(e){if(E.available){if(hr.has(e))gr.add(e);else{hr.add(e);try{let t=mr.get(e)??0,n=await E.request(`app.ping.pending`,{type:e,since:t});mr.set(e,n.version??t);for(let t of n.items??[]){let n;try{n=JSON.parse(t.json)}catch{continue}for(let t of[...pr.get(e)??[]])try{t(n)}catch{}}}catch{}finally{hr.delete(e),gr.delete(e)&&vr(e)}}}}function yr(e,t){let n=pr.get(e);n||(n=new Set,pr.set(e,n));let r=e=>t(e);return n.add(r),!_r.has(e)&&E.available&&_r.set(e,E.on(t=>{t.type===e&&vr(e)})),n.size===1&&vr(e),()=>{n.delete(r),n.size>0||(pr.delete(e),_r.get(e)?.(),_r.delete(e))}}var br={managed:0,private:0,workingSet:0,available:0};async function xr(){return E.available?await E.request(`app.memory`):br}async function Sr(){return E.available?await E.request(`app.memory.trim`):br}async function Cr(){return E.available?(await E.request(`app.memory.webview`)).ok===!0:!1}async function wr(){E.available&&await E.request(`app.openCrashDumps`)}var Tr={registered:!1,pathMatches:!1,registeredPath:null};async function Er(){return E.available?await E.request(`app.scheme`):Tr}async function Dr(e){return E.available?await E.request(`app.scheme.set`,{enabled:e}):Tr}var G={supported:!1,mode:`none`,active:!1,error:null};async function K(){return E.available?await E.request(`app.startup`):G}async function Or(e){return E.available?await E.request(`app.startup.set`,{mode:e}):G}async function kr(){return E.available?(await E.request(`app.tasks`)).tasks:[]}async function Ar(){E.available&&await E.request(`app.tasks.clear`)}async function jr(e){return E.available?(await E.request(`app.tasks.cancel`,{id:e})).ok:!1}async function Mr(e,t){return E.available?(await E.request(`app.tasks.start`,{kind:e,label:t})).id??null:null}async function Nr(e,t=null){E.available&&e&&await E.request(`app.tasks.finish`,{id:e,failed:t!==null,error:t})}async function Pr(){return E.available?Fr((await E.request(`fs.busy`)).entries??[]):{}}function Fr(e){let t={};for(let n of e)t[i(n.path)]=n.kind;return t}function q(e,t){let n=i(t);for(;n.length>0;){let t=e[n];if(t)return t;let r=n.lastIndexOf(`\\`);if(r<=0)return null;n=n.slice(0,r)}return null}var Ir={};function Lr(e){let t={};for(let[n,r]of Object.entries(e??{}))t[n]=zr(r);Ir=t,Wr=Ur(Ir,`openInNewTab`)}function Rr(){return{...Ir}}function zr(e){return(e??``).split(`|`).map(e=>e.trim()).filter(Boolean)}function Br(e){return e.join(`|`)}function Vr(e){let t={};for(let[n,r]of Object.entries(e))t[n]=Br(r);return t}function Hr(e){let t={...Ir};for(let[n,r]of Object.entries(e??{}))n in t&&(t[n]=zr(r));return t}function J(e,t,n){return e[t]?.includes(n)??!1}function Ur(e,t){return e[t]?.[0]??``}var Wr=``;function Gr(e){Wr=e.trim()}function Kr(e){let t=Wr.split(`+`).filter(Boolean);return t.length!==0&&t.every(t=>t===`ctrl`?e.ctrlKey:t===`alt`?e.altKey:t===`shift`&&e.shiftKey)}function qr(e){let t=[];e.ctrlKey&&t.push(`ctrl`),e.altKey&&t.push(`alt`),e.shiftKey&&t.push(`shift`),e.metaKey&&t.push(`meta`);let n=e.key.toLowerCase();return n!==`control`&&n!==`alt`&&n!==`shift`&&n!==`meta`&&t.push(n===` `?`space`:n),t.join(`+`)}function Jr(e){return e.split(`+`).filter(Boolean).map(e=>Xr[e]??(e.length===1?e.toUpperCase():e.charAt(0).toUpperCase()+e.slice(1))).join(` + `)}function Yr(e){return(e??[]).filter(Boolean).map(Jr).join(` / `)}var Xr={arrowleft:`←`,arrowright:`→`,arrowup:`↑`,arrowdown:`↓`,backspace:`Backspace`,delete:`delete`,enter:`Enter`,escape:`Esc`,space:`Space`,tab:`Tab`};function Zr(e){return e instanceof HTMLElement?e.isContentEditable||[`INPUT`,`TEXTAREA`,`SELECT`].includes(e.tagName):!1}var Qr={open:!1,query:``,mode:`dim`,matchCase:!1,regex:!1},$r={query:``,mode:`dim`,matchCase:!1,regex:!1,currentPath:null};function ei(e,t){if(t.query.length===0)return[];if(!t.regex){let n=t.matchCase?e:e.toLowerCase(),r=ri(t),i=[],a=0;for(;;){let e=n.indexOf(r,a);if(e<0)break;i.push([e,e+r.length]),a=e+Math.max(r.length,1)}return i.length>0?i:null}let n=oi(t);if(n===null)return null;let r=[];for(let t of e.matchAll(n))t[0].length!==0&&t.index!==void 0&&r.push([t.index,t.index+t[0].length]);return r.length>0?r:null}var ti=`\0`,ni=``;function ri(e){return e.query!==ti&&(ti=e.query,ni=e.query.toLowerCase()),ni}var ii=`\0`,ai=null;function oi(e){let t=`${e.matchCase?`1`:`0`}\0${e.query}`;if(t===ii)return ai;ii=t;try{ai=new RegExp(e.query,e.matchCase?`g`:`gi`)}catch{ai=null}return ai}function si(e,t){return ei(e,t)!==null}var ci=[{kind:`image`,label:`images`},{kind:`video`,label:`videos`},{kind:`document`,label:`documents`},{kind:`audio`,label:`audio`},{kind:`design`,label:`design_files`}],li={image:new Set([`.jpg`,`.jpeg`,`.png`,`.gif`,`.webp`,`.bmp`,`.avif`,`.heic`,`.heif`,`.tif`,`.tiff`,`.svg`,`.ico`,`.tga`,`.dds`,`.hdr`,`.exr`,`.pcx`,`.dib`,`.jxl`,`.jpe`,`.jfif`,`.apng`]),video:new Set([`.mp4`,`.m4v`,`.mov`,`.wmv`,`.avi`,`.mkv`,`.webm`,`.mpg`,`.mpeg`,`.3gp`,`.3g2`,`.ts`,`.m2ts`,`.mts`,`.flv`,`.ogv`,`.asf`,`.vob`,`.rm`,`.rmvb`]),document:new Set([`.pdf`,`.xps`,`.oxps`,`.doc`,`.docx`,`.xls`,`.xlsx`,`.ppt`,`.pptx`,`.odt`,`.ods`,`.odp`]),audio:new Set([`.mp3`,`.m4a`,`.aac`,`.flac`,`.wav`,`.ogg`,`.oga`,`.opus`,`.wma`]),design:new Set([`.psd`,`.psb`,`.ai`,`.eps`])};function ui(e){let t=fi(e);for(let{kind:e}of ci)if(li[e].has(t))return e;return null}function di(e){return ui(e)!==null}function fi(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t).toLowerCase():``}var pi=(0,U.createContext)({places:{},useIcons:!1}),mi=pi.Provider;function hi(){return(0,U.useContext)(pi)}function gi(e,t){return e.places[i(t)]}function _i(e,t,n){return gi(e,t)?.name||n}var Y=w(),vi={file:Un,folder:B,text:Vt,code:V,image:hn,video:nn,audio:rn,archive:Qn,pdf:pn,executable:ln,font:un,database:qt,config:Yt,spreadsheet:Nn,presentation:z,document:or},yi={".png":`image`,".jpg":`image`,".jpeg":`image`,".gif":`image`,".webp":`image`,".bmp":`image`,".svg":`image`,".ico":`image`,".avif":`image`,".tif":`image`,".tiff":`image`,".mp4":`video`,".mkv":`video`,".avi":`video`,".mov":`video`,".webm":`video`,".wmv":`video`,".flv":`video`,".m4v":`video`,".mpg":`video`,".mpeg":`video`,".mp3":`audio`,".flac":`audio`,".wav":`audio`,".ogg":`audio`,".m4a":`audio`,".aac":`audio`,".wma":`audio`,".opus":`audio`,".zip":`archive`,".rar":`archive`,".7z":`archive`,".tar":`archive`,".gz":`archive`,".bz2":`archive`,".xz":`archive`,".zst":`archive`,".iso":`archive`,".cs":`code`,".js":`code`,".mjs":`code`,".ts":`code`,".tsx":`code`,".jsx":`code`,".py":`code`,".java":`code`,".kt":`code`,".rs":`code`,".go":`code`,".c":`code`,".h":`code`,".cpp":`code`,".hpp":`code`,".csproj":`code`,".sln":`code`,".json":`code`,".xml":`code`,".yml":`code`,".yaml":`code`,".toml":`code`,".sh":`code`,".ps1":`code`,".bat":`code`,".cmd":`code`,".lua":`code`,".html":`code`,".css":`code`,".scss":`code`,".txt":`text`,".md":`text`,".log":`text`,".rtf":`document`,".pdf":`pdf`,".doc":`document`,".docx":`document`,".odt":`document`,".pages":`document`,".xls":`spreadsheet`,".xlsx":`spreadsheet`,".csv":`spreadsheet`,".ods":`spreadsheet`,".ppt":`presentation`,".pptx":`presentation`,".odp":`presentation`,".exe":`executable`,".msi":`executable`,".com":`executable`,".appimage":`executable`,".dll":`executable`,".lnk":`executable`,".ttf":`font`,".otf":`font`,".woff":`font`,".woff2":`font`,".db":`database`,".sqlite":`database`,".sqlite3":`database`,".mdb":`database`,".ini":`config`,".cfg":`config`,".conf":`config`,".env":`config`,".properties":`config`};function bi(e){let t=e.lastIndexOf(`.`);return t>0?yi[e.slice(t).toLowerCase()]??`file`:`file`}function xi({name:e,size:t}){let n=vi[e??`file`]??Un;return(0,Y.jsx)(n,{size:t})}var Si={file:`file`,folder:`folder`,text:`text_file`,code:`source_file`,image:`image`,video:`video_2`,audio:`audio`,archive:`archive`,pdf:`pdf`,executable:`application`,font:`font`,database:`database`,config:`configuration`,spreadsheet:`spreadsheet`,presentation:`presentation`,document:`document`};function Ci(e,t,n,r){let i=e.toLowerCase();if(i.endsWith(`.lnk`))return r(`shortcut`);if(i.endsWith(`.url`)||i.endsWith(`.website`))return r(`internet_shortcut`);if(n!=null)return r(t?`folder_link`:`symbolic_link`);if(t)return r(`folder`);let a=e.lastIndexOf(`.`),o=a>0&&a<e.length-1?e.slice(a+1).toUpperCase():``,s=r(Si[bi(e)]??`file`);return o.length>0?`${o} ${s}`:r(`file`)}var wi=Date.now(),Ti=new Set,X=null,Ei=()=>{wi=Date.now();for(let e of Ti)e()};function Di(e){return Ti.add(e),X===null&&(X=window.setInterval(Ei,1e3)),()=>{Ti.delete(e),Ti.size===0&&X!==null&&(window.clearInterval(X),X=null)}}function Oi(){return wi}function Z({value:e}){let t=(0,U.useSyncExternalStore)(Di,Oi);return(0,Y.jsx)(Y.Fragment,{children:o(e,t)})}var ki=new Map,Ai=new Map,ji=0;function Mi(){try{let e=new URLSearchParams(window.location.search).get(`state`);if(!e)return;let t=e.replace(/-/g,`+`).replace(/_/g,`/`),n=Uint8Array.from(atob(t),e=>e.charCodeAt(0)),r=JSON.parse(new TextDecoder().decode(n));for(let[e,t]of Object.entries(r))typeof t==`string`&&ki.set(e,t)}catch{}}function Ni(e){return E.available?ki.get(e)??null:localStorage.getItem(e)}function Pi(e,t){E.available?(ki.set(e,t),Ai.set(e,t),window.clearTimeout(ji),ji=window.setTimeout(Fi,200)):localStorage.setItem(e,t)}function Fi(){if(ji=0,Ai.size===0)return;let e=Object.fromEntries(Ai);Ai.clear(),E.request(`ui.state.set`,{entries:e}).catch(()=>void 0)}function Ii(){if(Ai.size===0)return;let e=Object.fromEntries(Ai);Ai.clear(),E.request(`ui.state.set`,{entries:e}).catch(()=>void 0)}function Li(e,t){let n=Ni(e);if(n===null||n===``)return t;let r=Number(n);return Number.isFinite(r)?r:t}function Ri(e,t){Pi(e,String(t))}function zi(e){try{return JSON.parse(Ni(e)??`null`)}catch{return null}}function Bi(e,t){Pi(e,JSON.stringify(t))}async function Vi(e,t,n){return E.available?(await E.request(`pick.open`,{mode:e,extensions:t,initial:n},2147483647))?.paths[0]??null:null}function Hi(e){return Vi(`folder`,[],e??``)}function Q(e){return Vi(`file`,e??[],``)}async function Ui(e,t){if(!E.available)return{ok:!1,error:`Git is unavailable in the browser preview.`};try{return await E.request(t?`git.unstage`:`git.stage`,{paths:e})}catch(e){return{ok:!1,error:e instanceof Error?e.message:String(e)}}}async function Wi(e,t=0,n=50){if(!E.available)throw Error(`Git is unavailable in the browser preview.`);return await E.request(`git.log`,{path:e,skip:t,limit:n})}var Gi=[{extension:`.txt`,label:`text_file`},{extension:`.md`,label:`markdown_file`},{extension:`.json`,label:`json_file`},{extension:`.html`,label:`html_file`},{extension:`.css`,label:`css_file`},{extension:`.js`,label:`java_script_file`},{extension:`.ts`,label:`type_script_file`},{extension:`.cs`,label:`c_file`},{extension:`.py`,label:`python_file`},{extension:`.bat`,label:`batch_file`},{extension:`.ps1`,label:`power_shell_file`},{extension:`.csv`,label:`csv_file`},{extension:`.xml`,label:`xml_file`},{extension:`.yml`,label:`yaml_file`}],Ki=null,qi=0,Ji=new Set;function Yi(){qi+=1;for(let e of Ji)e()}function Xi(e){return Ji.add(e),()=>Ji.delete(e)}function Zi(){return qi}function Qi(e){Ki=e,Yi()}function $i(){return(0,U.useSyncExternalStore)(Xi,Zi,Zi),Ki}var ea=f();function ta(e,t,{enabled:n=!0,keep:r=[],escape:i=!1,scroll:a=!1,resize:o=!1,capture:s=!1}={}){let c=(0,U.useRef)(t);(0,U.useEffect)(()=>{c.current=t},[t]);let l=r.join(` `);(0,U.useEffect)(()=>{if(!n)return;let t=t=>{if(!(t instanceof Node)||e?.current?.contains(t))return!1;let n=t instanceof Element?t:t.parentElement;return!l.split(` `).some(e=>e.length>0&&n?.closest(e))},r=()=>c.current(),u=e=>{t(e.target)&&r()},d=e=>{e.key===`Escape`&&r()},f=e=>{t(e.target)&&r()};return window.addEventListener(`pointerdown`,u,s),window.addEventListener(`blur`,r),i&&window.addEventListener(`keydown`,d,s),a&&window.addEventListener(`scroll`,f,!0),o&&window.addEventListener(`resize`,r),()=>{window.removeEventListener(`pointerdown`,u,s),window.removeEventListener(`blur`,r),window.removeEventListener(`keydown`,d,s),window.removeEventListener(`scroll`,f,!0),window.removeEventListener(`resize`,r)}},[n,l,i,a,o,s,e])}var na=T`
    to {
        transform: rotate(360deg);
    }
`,ra=C.span`
    width: ${({$size:e})=>e}px;
    height: ${({$size:e})=>e}px;
    border: ${({$width:e})=>e}px solid ${({$track:e})=>e};
    border-top-color: ${({$head:e})=>e};
    border-radius: 50%;
    animation: ${na} ${({$duration:e})=>e}ms linear infinite;
`;function ia({size:e,width:t,track:n,head:r,duration:i,className:a,...o}){return(0,Y.jsx)(ra,{$duration:i,$head:r,$size:e,$track:n,$width:t,className:a,...o})}var aa=C.span`
    display: block;
    width: ${({$width:e})=>e??`100%`};
    height: ${({$height:e})=>e??3}px;
    border-radius: ${({$radius:e})=>e??2}px;
    overflow: hidden;
    background: ${({$track:e})=>e??`rgba(148, 163, 184, 0.18)`};
`,oa=C.span`
    display: block;
    width: ${({$ratio:e,$floor:t})=>{let n=Math.min(Math.max(e,0),1)*100;return t?`max(${n}%, ${t}px)`:`${n}%`}};
    height: 100%;
    border-radius: ${({$radius:e})=>e??2}px;
    background: ${({$tone:e})=>e};
    /* A refreshed figure slides to its new length instead of snapping, so the bar reads as the
       same bar getting longer or shorter rather than a different one being drawn. */
    transition: ${({$duration:e})=>e?`width ${e}ms ease`:`none`};
`;function sa({ratio:e,tone:t,height:n,radius:r,track:i,width:a,duration:o,floor:s,className:c,...l}){return(0,Y.jsx)(aa,{$height:n,$radius:r,$track:i,$width:a,className:c,...l,children:(0,Y.jsx)(oa,{$duration:o,$floor:s,$radius:r,$ratio:e,$tone:t})})}var ca={accent:{border:`rgba(var(--accent-rgb), 0.4)`,tint:`rgba(var(--accent-rgb), 0.14)`,ink:`var(--accent-primary)`},amber:{border:`rgba(251, 191, 36, 0.5)`,tint:`rgba(251, 191, 36, 0.15)`,ink:`#fbbf24`},danger:{border:`rgba(248, 113, 113, 0.5)`,tint:`rgba(248, 113, 113, 0.16)`,ink:`#f87171`},violet:{border:`rgba(167, 139, 250, 0.5)`,tint:`rgba(167, 139, 250, 0.15)`,ink:`#a78bfa`}},la=C.span`
    display: inline-flex;
    align-items: center;
    gap: ${({$gap:e})=>e??3}px;
    flex-shrink: 0;
    padding: 1px 6px;
    border: 1px solid ${({$tone:e})=>ca[e].border};
    border-radius: 999px;
    background: ${({$tone:e})=>ca[e].tint};
    color: ${({$tone:e})=>ca[e].ink};
    font-size: 8.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    white-space: nowrap;
`;function ua({tone:e,gap:t,className:n,...r}){return(0,Y.jsx)(la,{$gap:t,$tone:e,className:n,...r})}var da={muted:{border:`rgba(148, 163, 184, 0.4)`,tint:`rgba(148, 163, 184, 0.12)`,ink:`var(--text-muted)`},amber:{border:`rgba(251, 191, 36, 0.35)`,tint:`rgba(251, 191, 36, 0.12)`,ink:`#fcd34d`},count:{border:`rgba(var(--accent-rgb), 0.4)`,tint:`rgba(var(--accent-rgb), 0.16)`,ink:`var(--text-secondary)`}},fa=C.span`
    flex-shrink: 0;
    padding: ${({$padding:e})=>e??`1px 6px`};
    border: ${({$filled:e,$tone:t})=>e?`0`:`1px solid ${da[t??`muted`].border}`};
    border-radius: 999px;
    background: ${({$filled:e,$tone:t})=>e?da[t??`muted`].tint:`transparent`};
    color: ${({$tone:e})=>da[e??`muted`].ink};
    font-family: var(--font-mono);
    font-size: ${({$size:e})=>e??9}px;
    font-weight: 400;
    letter-spacing: 0.04em;
    /* A tag keeps its own case inside the uppercase headers it often sits in, so a word reads as
       a word and not as a shouted label. */
    text-transform: none;
    white-space: nowrap;
`;function pa({tone:e,filled:t,size:n,padding:r,className:i,...a}){return(0,Y.jsx)(fa,{$filled:t,$padding:r,$size:n,$tone:e,className:i,...a})}var ma=re`
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-muted);
`;C.span`${ma}`;var ha=C.p`
    padding: ${({$padding:e})=>e??`8px 10px`};
    border: 1px solid rgba(251, 191, 36, 0.3);
    border-radius: var(--radius-sm);
    background: rgba(251, 191, 36, 0.08);
    font-size: ${({$size:e})=>e??12}px;
    line-height: ${({$lineHeight:e})=>e??`inherit`};
    color: #fcd34d;
`;function ga({padding:e,size:t,lineHeight:n,className:r,...i}){return(0,Y.jsx)(ha,{$lineHeight:n,$padding:e,$size:t,className:r,...i})}function _a({x:e,y:t,items:n,quick:r=[],onClose:i}){let[a,o]=(0,U.useState)([]),s=(0,U.useRef)(void 0);if(ta(null,i,{escape:!0,keep:[`[data-yafm-menu]`],resize:!0,scroll:!0,capture:!0}),(0,U.useEffect)(()=>()=>window.clearTimeout(s.current),[]),n.length===0&&r.length===0)return null;let c=Math.max(8,Math.min(e,window.innerWidth-280)),l=Math.max(8,Math.min(t,window.innerHeight-(n.length*32+76))),u=()=>window.clearTimeout(s.current),d=e=>{u(),s.current=window.setTimeout(()=>o(t=>t.slice(0,e)),180)},f=(e,t,n)=>{u();let r=e.currentTarget.getBoundingClientRect(),i=r.right+248>window.innerWidth?Math.max(8,r.left-248):r.right+4,a=Math.min(320,t.length*30+16),s=Math.max(8,Math.min(r.top,window.innerHeight-a-8));o(e=>[...e.slice(0,n),{items:t,left:i,top:s}])},p=e=>{i(),e.onSelect()},m=(e,t)=>{let n=[],r;return e.forEach((e,i)=>{e.group&&e.group!==r&&(n.length>0&&n.push((0,Y.jsx)(Da,{},`group-rule-${i}`)),n.push((0,Y.jsx)(Ea,{children:e.group},`group-${i}`)),r=e.group),e.separatorBefore&&n.length>0&&n.push((0,Y.jsx)(Da,{},`rule-${i}`));let a=(e.children?.length??0)>0;n.push((0,Y.jsxs)(Ca,{$danger:e.danger,$depth:e.depth,"data-shortcut":e.shortcut,disabled:e.disabled,onClick:n=>{a?f(n,e.children,t):p(e)},onPointerEnter:a?n=>f(n,e.children,t):void 0,onPointerLeave:a?()=>d(t):void 0,role:`menuitem`,title:e.tooltip??e.label,type:`button`,children:[(0,Y.jsx)(wa,{children:e.loading?(0,Y.jsx)(ia,{duration:700,head:`var(--accent-primary)`,size:10,track:`var(--border-color-hover)`,width:1}):e.icon}),(0,Y.jsx)(Ta,{children:e.label}),a?(0,Y.jsx)(Xt,{size:12}):e.checked&&(0,Y.jsx)(It,{size:12})]},`${e.label}-${i}`))}),n};return(0,ea.createPortal)((0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsxs)(va,{"data-yafm-menu":!0,onContextMenu:e=>e.preventDefault(),onPointerLeave:()=>d(0),role:`menu`,style:{left:c,top:l,maxHeight:Math.max(160,window.innerHeight-l-8)},children:[r.length>0&&(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(ya,{children:r.map((e,t)=>(0,Y.jsxs)(ba,{$danger:e.danger,"data-shortcut":e.shortcut,disabled:e.disabled,onClick:()=>p(e),title:e.label,type:`button`,children:[(0,Y.jsx)(xa,{children:e.icon}),(0,Y.jsx)(Sa,{children:e.label})]},`${e.label}-${t}`))}),(0,Y.jsx)(Da,{})]}),m(n,0)]}),a.map((e,t)=>(0,Y.jsx)(va,{"data-yafm-menu":!0,onPointerEnter:u,onPointerLeave:()=>d(t),role:`menu`,style:{left:e.left,minWidth:240,top:e.top,maxHeight:Math.max(160,window.innerHeight-e.top-8)},children:m(e.items,t+1)},`${t}-${e.left}-${e.top}`))]}),document.body)}var va=C.div`
    position: fixed;
    z-index: 5000;
    display: flex;
    flex-direction: column;
    min-width: 280px;
    max-height: calc(100vh - 16px);
    overflow-y: auto;
    padding: 6px;
    ${Kn}
    ${bn}
    transform-origin: top left;
`,ya=C.div`
    display: flex;
    gap: 2px;
    padding: 3px;
`,ba=C.button`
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
`,xa=C.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
`,Sa=C.span`
    max-width: 66px;
    overflow: hidden;
    font-size: 10px;
    line-height: 1.2;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ca=C.button`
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
`,wa=C.span`
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: var(--text-muted);

    img {
        display: block;
    }
`,Ta=C.span`
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ea=C.div`
    padding: 7px 10px 3px;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--text-muted);
`,Da=C.span`
    display: block;
    height: 1px;
    margin: 4px 8px;
    background: var(--border-color);
`;function Oa({menu:e,directory:t,target:n,targets:r,shortcuts:a,canPaste:o=!1,onClose:s,onOpen:c,onOpenFile:l,onSelectEntry:u,onOpenExternally:d,onRename:f,onDelete:p,onCopy:m,onPaste:h,onCreateFolder:g,onCreateFile:_,creationOnly:b=!1,onRefresh:x,onAddToTray:C,onAddFavorite:w,onRemoveFavorite:T,favoritePaths:E,onExtractArchive:D,onOpenAsArchive:k,onAddToStartMenu:A,allowCompression:ee=!1,platform:te,onCompressTo:ne,onArchiveCreated:re,gitEntries:ie,onGitChanged:ae}){let j=O(),oe=$i(),M=y(t),se=te===`windows`,[ce,le]=(0,U.useState)({verbs:[],safe:!0,loading:!1}),[ue,de]=(0,U.useState)({recommended:[],other:[],loading:!1}),[fe,pe]=(0,U.useState)(null),me=(0,U.useRef)(0),he=(0,U.useRef)(0),ge=e?.paths.length===1,_e=e?.background?t?[t]:[]:e?.paths??[],ve=e?.background?t||null:ge&&n?.isDirectory?n.path:null;if((0,U.useEffect)(()=>{if(!e){le({verbs:[],safe:!0,loading:!1}),de({recommended:[],other:[],loading:!1});return}let t=++me.current;le({verbs:[],safe:!0,loading:se&&_e.length>0&&!M}),se&&_e.length>0&&!M&&Ct(_e).then(e=>{me.current===t&&le({...e,loading:!1})},()=>{me.current===t&&le({verbs:[],safe:!0,loading:!1})});let r=++he.current;!M&&ge&&n&&se?(de({recommended:[],other:[],loading:!0}),pt(n.path).then(e=>{he.current===r&&de({...e,loading:!1})},()=>{he.current===r&&de({recommended:[],other:[],loading:!1})})):de({recommended:[],other:[],loading:!1})},[e,ge,n?.path,n?.isDirectory,_e.length,M]),(0,U.useEffect)(()=>{if(!e||M||!ve){pe(null);return}let t=!0;return ft(ve).then(e=>{t&&pe(e)},()=>{t&&pe(null)}),()=>{t=!1}},[e,ve,M]),!e)return null;let N=[],ye=[],P=new Set((E??[]).map(i)),be=e.background?t?[t]:[]:e.paths,xe=be.length>0&&be.every(e=>P.has(i(e))),Se=(e.background?[]:r??(n?[n]:e.paths.map(e=>({path:e,isDirectory:!1})))).filter(e=>!e.isDirectory&&S(e.path)).map(e=>e.path),Ce=()=>n?we(n.path,n.isDirectory):`Archive`,we=(e,t)=>{let n=v(e);if(t)return n||`Archive`;let r=n.lastIndexOf(`.`);return r>0?n.slice(0,r):n||`Archive`},Te=async(e,n=Ce())=>{let r=await xt(e,{directory:t,name:n,format:`zip`,level:5});r.cancelled||(r.ok&&r.path?re?.(r.path,!0):Ie(r.error??j(`could_not_create_the_archive`)))},Ee=async e=>{try{await navigator.clipboard.writeText(e.join(`
`))}catch{}},F=new Map(Object.entries(ie??{}).map(([e,t])=>[e.toLowerCase(),t])),De=e=>F.get(v(e).toLowerCase())??null,Oe=async(e,t)=>{let n=await Ui(e,t);n.ok?ae?.():Ie(n.error??j(`git_index_change_failed`))},ke=async()=>{if(!ve||fe===null)return;let e=await ot(ve,!fe);e.ok?(pe(e.enabled),x?.()):Ie(e.error??j(`could_not_change_the_case_sensitivity`))},Ae=async(e,t,n,r,i=!1)=>{let a=n.replace(/[\\/]+$/,``),o=await gt(e,t,`${a}\\${r}`);if(!i&&!o.ok&&/exist/i.test(o.error??``))for(let n=1;n<=9&&(o=await gt(e,t,`${a}\\${Aa(r,n)}`),!o.ok&&/exist/i.test(o.error??``));n++);o.ok?x?.():Ie(o.error??j(`could_not_create_the_link`))},je=async e=>{if(!n)return;let r=await Hi(t);r&&await Ae(e,n.path,r,v(n.path),e.endsWith(`-copy`))},Me=async e=>{let n=oe?.paths??[];for(let r of n){let n=e===`symbolic-file`&&r.isDirectory?`symbolic-folder`:e===`symbolic-folder`&&!r.isDirectory?`symbolic-file`:e;if(n===`hard`&&r.isDirectory)continue;let a=n===`smart-copy`||n===`smart-mirror`||n===`multi-version-smart-copy`||n===`hard-copy`||n===`symbolic-copy`;if(a&&!r.isDirectory)continue;let o=r.path.replace(/[\\/][^\\/]+$/,``),s=i(o)===i(t);await Ae(n,r.path,t,v(r.path),a&&!s)}},Ne=async e=>{let t=null;for(let n of e)t??=(await lt(n)).error;t?Ie(t):x?.()},Pe=async e=>{let n=e===`file`?await Q():await Hi();if(!n)return;let r=await lt(n,t);r.ok?x?.():Ie(r.error??j(`could_not_create_the_shortcut`))},Fe=async()=>{let t=(await yt(e?.paths??[])).filter(e=>e.exists).map(e=>({path:e.path,isDirectory:e.isDirectory}));t.length>0&&Qi({paths:t})},Le=()=>{let e=oe?.paths??[];if(e.length===0)return[];let t=e.some(e=>!e.isDirectory),n=e.some(e=>e.isDirectory);return[{label:j(`cancel_selected_link`),icon:(0,Y.jsx)(Bt,{size:14}),onSelect:()=>Qi(null)},...t?[{label:j(`hard_link`),icon:(0,Y.jsx)(Un,{size:14}),separatorBefore:!0,onSelect:()=>void Me(`hard`)}]:[],{label:j(`symbolic_link`),icon:(0,Y.jsx)(Un,{size:14}),separatorBefore:!t,onSelect:()=>void Me(`symbolic-file`)},...n?[...se?[{label:j(`directory_junction`),icon:(0,Y.jsx)(B,{size:14}),onSelect:()=>void Me(`junction`)}]:[],{label:j(`smart_copy`),icon:(0,Y.jsx)(Qt,{size:14}),separatorBefore:!0,onSelect:()=>void Me(`smart-copy`)},{label:j(`smart_mirror`),icon:(0,Y.jsx)(Qt,{size:14}),onSelect:()=>void Me(`smart-mirror`)},{label:j(`multi_version_smart_copy`),icon:(0,Y.jsx)(Qt,{size:14}),onSelect:()=>void Me(`multi-version-smart-copy`)},{label:j(`hardlink_copy`),icon:(0,Y.jsx)(Qt,{size:14}),separatorBefore:!0,onSelect:()=>void Me(`hard-copy`)},{label:j(`symbolic_link_copy`),icon:(0,Y.jsx)(Qt,{size:14}),onSelect:()=>void Me(`symbolic-copy`)}]:[]]};if(e.background){if(g&&ye.push({label:j(`new_folder`),icon:(0,Y.jsx)(an,{size:16}),shortcut:Yr(a.newFolder),onSelect:g}),_||g){let e=[];g&&(e.push({label:j(`folder`),icon:(0,Y.jsx)(B,{size:14}),onSelect:()=>g(!1)}),!M&&se&&e.push({label:j(`case_sensitive_folder`),icon:(0,Y.jsx)(Rt,{size:14}),onSelect:()=>g(!0)})),_&&e.push(...Gi.map((e,t)=>({label:`${j(e.label)} (${e.extension})`,icon:(0,Y.jsx)(Un,{size:14}),separatorBefore:t===0,onSelect:()=>_(e.extension)}))),!M&&se&&e.push({label:j(`shortcut_to_a_file`),icon:(0,Y.jsx)(Lt,{size:14}),separatorBefore:!0,onSelect:()=>void Pe(`file`)},{label:j(`shortcut_to_a_folder`),icon:(0,Y.jsx)(B,{size:14}),onSelect:()=>void Pe(`folder`)}),N.push({label:j(`new`),icon:(0,Y.jsx)(an,{size:14}),children:e,onSelect:()=>void 0})}if(M||N.push({label:j(`create_link`),icon:(0,Y.jsx)(Lt,{size:14}),disabled:!oe,children:Le(),onSelect:()=>void 0}),b)return(0,Y.jsx)(_a,{items:N,onClose:s,quick:ye,x:e.x,y:e.y});!M&&c&&N.push({label:j(`open_in_new_tab`),icon:(0,Y.jsx)(an,{size:14}),onSelect:()=>c(t,!0)}),N.push({label:j(`copy_as_path`),icon:(0,Y.jsx)(Qt,{size:14}),onSelect:()=>void Ee([t])}),C&&N.push({label:j(`add_to_file_tray`),icon:(0,Y.jsx)(Hn,{size:14}),onSelect:()=>C([t])}),!M&&(xe?T:w)&&N.push({label:j(xe?`remove_from_favorites`:`add_to_favorites`),icon:xe?(0,Y.jsx)(zn,{size:14}):(0,Y.jsx)(Yn,{size:14}),onSelect:()=>xe?T?.([t]):w?.([t])}),!M&&fe!==null&&N.push({label:j(`case_sensitive_names`),icon:(0,Y.jsx)(Rt,{size:14}),checked:fe,onSelect:()=>void ke()}),!M&&ee&&(N.push({label:j(`open_in_terminal`),icon:(0,Y.jsx)($t,{size:14}),onSelect:()=>void mt(t)}),N.push({label:j(se?`show_in_explorer`:`show_in_file_manager`),icon:(0,Y.jsx)(B,{size:14}),separatorBefore:!0,onSelect:()=>void R(t)})),h&&ye.push({label:j(`paste`),icon:(0,Y.jsx)(En,{size:16}),disabled:!o,shortcut:Yr(a.paste),onSelect:()=>h(t)}),M||ye.push({label:j(`properties`),icon:(0,Y.jsx)(dn,{size:16}),shortcut:Yr(a.properties),onSelect:()=>void st([t])})}else{if(u&&N.push({label:j(`choose`),icon:(0,Y.jsx)(It,{size:14}),onSelect:()=>{u(n?e.paths.length>1?[...e.paths]:[n.path]:[...e.paths])}}),c&&N.push({label:j(`open`),icon:(0,Y.jsx)(gn,{size:14}),onSelect:()=>{n?.isDirectory?c(n.path):n&&(d??l)?.(n.path)}}),n?.isDirectory&&(c&&N.push({label:j(`open_in_new_tab`),icon:(0,Y.jsx)(an,{size:14}),onSelect:()=>c(n.path,!0)}),h&&N.push({label:j(`paste_into_folder`),icon:(0,Y.jsx)(En,{size:14}),disabled:!o,onSelect:()=>h(n.path)}),M||N.push({label:j(`open_in_terminal`),icon:(0,Y.jsx)($t,{size:14}),onSelect:()=>void mt(n.path)})),!M&&ge&&n&&!n.isDirectory&&k&&N.push({label:j(`open_as_archive`),icon:(0,Y.jsx)(Qn,{size:14}),onSelect:()=>k(n.path)}),!M&&ae&&e.paths.length>0){let t=[],n=[];for(let r of e.paths){let e=De(r);e!==null&&e!==`!!`&&((e===`??`||e[1]!==`.`)&&n.push(r),e!==`??`&&e[0]!==`.`&&t.push(r))}let r=[];n.length>0&&r.push({label:j(`git_stage`),icon:(0,Y.jsx)(en,{size:14}),onSelect:()=>void Oe(n,!1)}),t.length>0&&r.push({label:j(`git_unstage`),icon:(0,Y.jsx)(en,{size:14}),onSelect:()=>void Oe(t,!0)}),r.length>0&&N.push({label:j(`git`),icon:(0,Y.jsx)(en,{size:14}),separatorBefore:!0,children:r,onSelect:()=>void 0})}if(!M&&Se.length>0&&D&&N.push({label:j(`extract_archive`),icon:(0,Y.jsx)(Qn,{size:14}),separatorBefore:!0,children:[{label:j(`extract_here`),icon:(0,Y.jsx)(Qn,{size:14}),onSelect:()=>D(Se,`here`)},{label:j(`extract_to_a_folder_named_after_the_archive`),icon:(0,Y.jsx)(Qn,{size:14}),onSelect:()=>D(Se,`named`)},{label:j(`auto_extract_to_the_current_folder`),icon:(0,Y.jsx)(Qn,{size:14}),onSelect:()=>D(Se,`auto`)},{label:j(`extract_here_and_delete`),icon:(0,Y.jsx)(Qn,{size:14}),separatorBefore:!0,onSelect:()=>D(Se,`here-delete`)},{label:j(`extract_to_a_folder_and_delete_archive`),icon:(0,Y.jsx)(Qn,{size:14}),onSelect:()=>D(Se,`named-delete`)},{label:j(`auto_extract_and_delete_archive`),icon:(0,Y.jsx)(Qn,{size:14}),onSelect:()=>D(Se,`auto-delete`)},{label:j(`extract_to`),icon:(0,Y.jsx)(B,{size:14}),separatorBefore:!0,onSelect:()=>D(Se,`choose`)}],onSelect:()=>void 0}),te===`windows`&&!M&&ge&&n&&A&&N.push({label:j(`add_to_start_menu`),icon:(0,Y.jsx)(Nt,{size:14}),separatorBefore:!0,children:[{label:j(`add_to_user_start_menu`),icon:(0,Y.jsx)(Nt,{size:14}),onSelect:()=>A(n.path,`user`,!1)},{label:j(`pin_to_user_start_menu`),icon:(0,Y.jsx)(_n,{size:14}),onSelect:()=>A(n.path,`user`,!0)},{label:j(`add_to_global_start_menu`),icon:(0,Y.jsx)(jt,{size:14}),separatorBefore:!0,onSelect:()=>A(n.path,`machine`,!1)},{label:j(`pin_to_global_start_menu`),icon:(0,Y.jsx)(_n,{size:14}),onSelect:()=>A(n.path,`machine`,!0)}],onSelect:()=>void 0}),!M&&se&&ge&&n){let e=[];if(ue.loading)e.push({label:j(`loading_apps`),loading:!0,disabled:!0,onSelect:()=>void 0});else{for(let t of ue.recommended)e.push({label:t.name,group:j(`suggested_apps`),icon:t.icon?(0,Y.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,Y.jsx)(ln,{size:14}),onSelect:()=>void Ot(n.path,t.path).then(e=>{e||ct(n.path)})});for(let t of ue.other)e.push({label:t.name,group:j(`other_apps`),icon:t.icon?(0,Y.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,Y.jsx)(ln,{size:14}),onSelect:()=>void Ot(n.path,t.path).then(e=>{e||ct(n.path)})})}e.push({label:j(`choose_another_app`),icon:(0,Y.jsx)(ln,{size:14}),separatorBefore:!0,onSelect:()=>void ct(n.path)}),N.push({label:j(`open_with_2`),icon:(0,Y.jsx)(ln,{size:14}),children:e,onSelect:()=>void ct(n.path)})}if(!M&&te===`windows`&&e.paths.length>0&&N.push({label:j(`share`),icon:(0,Y.jsx)(Lt,{size:14}),separatorBefore:!0,onSelect:()=>void Ze(e.paths).then(e=>{e.ok||Ie(e.error??j(`could_not_open_the_share_sheet`))})}),M||N.push({label:j(`compress`),icon:(0,Y.jsx)(Qn,{size:14}),separatorBefore:!0,children:[{label:j(`compress_to_zip`),icon:(0,Y.jsx)(Qn,{size:14}),onSelect:()=>void Te(e.paths)},{label:j(`compress_to`),icon:(0,Y.jsx)(Qn,{size:14}),onSelect:()=>ne?.(e.paths,Ce())}],onSelect:()=>void 0}),!M&&(e?.paths.length??0)>0){let e=[{label:j(`select_link_source`),icon:(0,Y.jsx)(Lt,{size:14}),onSelect:()=>void Fe()},...oe?[{label:j(`cancel_selected_link`),icon:(0,Y.jsx)(Bt,{size:14}),onSelect:()=>Qi(null)}]:[],...ge&&n?n.isDirectory?[{label:j(`symbolic_link`),icon:(0,Y.jsx)(B,{size:14}),separatorBefore:!0,onSelect:()=>void je(`symbolic-folder`)},...se?[{label:j(`directory_junction`),icon:(0,Y.jsx)(B,{size:14}),onSelect:()=>void je(`junction`)}]:[],{label:j(`smart_copy`),icon:(0,Y.jsx)(Qt,{size:14}),separatorBefore:!0,onSelect:()=>void je(`smart-copy`)},{label:j(`smart_mirror`),icon:(0,Y.jsx)(Qt,{size:14}),onSelect:()=>void je(`smart-mirror`)},{label:j(`multi_version_smart_copy`),icon:(0,Y.jsx)(Qt,{size:14}),onSelect:()=>void je(`multi-version-smart-copy`)},{label:j(`hardlink_copy`),icon:(0,Y.jsx)(Qt,{size:14}),separatorBefore:!0,onSelect:()=>void je(`hard-copy`)},{label:j(`symbolic_link_copy`),icon:(0,Y.jsx)(Qt,{size:14}),onSelect:()=>void je(`symbolic-copy`)}]:[{label:j(`symbolic_link`),icon:(0,Y.jsx)(Un,{size:14}),separatorBefore:!0,onSelect:()=>void je(`symbolic-file`)},{label:j(`hard_link`),icon:(0,Y.jsx)(Un,{size:14}),onSelect:()=>void je(`hard`)}]:[]];N.push({label:j(`create_link`),icon:(0,Y.jsx)(Lt,{size:14}),children:e,onSelect:()=>void 0})}!M&&se&&e.paths.length>0&&N.push({label:j(`create_shortcut`),icon:(0,Y.jsx)(Lt,{size:14}),onSelect:()=>void Ne(e.paths)}),!M&&n?.isDirectory&&fe!==null&&N.push({label:j(`case_sensitive_names`),icon:(0,Y.jsx)(Rt,{size:14}),checked:fe,onSelect:()=>void ke()}),N.push({label:j(`copy_as_path`),icon:(0,Y.jsx)(Qt,{size:14}),onSelect:()=>void Ee(e.paths)}),C&&N.push({label:j(`add_to_file_tray`),icon:(0,Y.jsx)(Hn,{size:14}),onSelect:()=>C(e.paths)}),!M&&(xe?T:w)&&N.push({label:j(xe?`remove_from_favorites`:`add_to_favorites`),icon:xe?(0,Y.jsx)(zn,{size:14}):(0,Y.jsx)(Yn,{size:14}),onSelect:()=>xe?T?.(be):w?.(be)}),M||N.push({label:j(se?`show_in_explorer`:`show_in_file_manager`),icon:(0,Y.jsx)(B,{size:14}),separatorBefore:!0,onSelect:()=>void R(be[0])}),m&&ye.push({label:j(`cut`),icon:(0,Y.jsx)(Wt,{size:16}),shortcut:Yr(a.cut),onSelect:()=>m(e.paths,!0)},{label:j(`copy`),icon:(0,Y.jsx)(Qt,{size:16}),shortcut:Yr(a.copy),onSelect:()=>m(e.paths,!1)}),ge&&n&&f&&ye.push({label:j(`rename`),icon:(0,Y.jsx)($n,{size:16}),shortcut:Yr(a.rename),onSelect:()=>f(n.path)}),p&&ye.push({label:j(`delete`),icon:(0,Y.jsx)(Gt,{size:16}),danger:!0,shortcut:Yr(a.delete),onSelect:()=>p(e.paths)}),M||ye.push({label:j(`properties`),icon:(0,Y.jsx)(dn,{size:16}),shortcut:Yr(a.properties),onSelect:()=>void st(e.paths)})}if(ce.loading)N.push({label:j(`more_actions`),icon:(0,Y.jsx)(ln,{size:14}),loading:!0,disabled:!0,separatorBefore:!0,onSelect:()=>void 0});else if(ce.verbs.length>0){let e={items:[],children:new Map};for(let t of ce.verbs){let n=e;for(let e of t.groupPath??[]){let t=n.children.get(e);t||(t={items:[],children:new Map},n.children.set(e,t)),n=t}n.items.push(t)}let t=e=>{for(let t of e.items)if(t.groupIcon)return t.groupIcon;for(let n of e.children.values()){let e=t(n);if(e)return e}return null},n=e=>[...e.items.map(e=>({label:e.label,icon:(0,Y.jsx)(ka,{source:e.icon}),disabled:!e.enabled,checked:e.checked,onSelect:()=>void Dt(_e,ce.safe,e.verb,e.offset)})),...[...e.children.entries()].map(([e,r])=>({label:e,icon:(0,Y.jsx)(ka,{source:t(r)}),children:n(r),onSelect:()=>void 0}))];N.push({label:j(ce.safe?`more_actions`:`more_actions_extensions`),icon:(0,Y.jsx)(ln,{size:14}),separatorBefore:!0,children:n(e),onSelect:()=>void 0})}return(0,Y.jsx)(_a,{items:N,onClose:s,quick:ye,x:e.x,y:e.y})}function ka({source:e}){if(!e)return null;if(e.startsWith(`data:`))return(0,Y.jsx)(`img`,{alt:``,height:14,src:e,width:14});switch(e.startsWith(`icon:`)?e.slice(5):e){case`open`:return(0,Y.jsx)(gn,{size:14});case`document`:return(0,Y.jsx)(or,{size:14});case`cut`:return(0,Y.jsx)(Wt,{size:14});case`copy`:return(0,Y.jsx)(Qt,{size:14});case`paste`:return(0,Y.jsx)(En,{size:14});case`trash`:return(0,Y.jsx)(Gt,{size:14});case`pencil`:return(0,Y.jsx)($n,{size:14});case`gear`:return(0,Y.jsx)(dn,{size:14});case`star`:return(0,Y.jsx)(Nt,{size:14});case`pin`:return(0,Y.jsx)(_n,{size:14});case`executable`:return(0,Y.jsx)(ln,{size:14});case`share`:return(0,Y.jsx)(Lt,{size:14});case`arrow`:return(0,Y.jsx)(gn,{size:14});default:return(0,Y.jsx)(fn,{size:14})}}function Aa(e,t){let n=e.lastIndexOf(`.`);return n>0?`${e.slice(0,n)} (${t})${e.slice(n)}`:`${e} (${t})`}function ja({value:e,options:t,onChange:n,disabled:r,width:i,icon:a,tooltip:o,zIndex:s=3200}){let c=O(),[l,u]=(0,U.useState)(null),d=(0,U.useRef)(null),f=t.find(t=>t.value===e)??t[0];return ta(d,()=>u(null),{enabled:l!==null,escape:!0,keep:[`[data-select-menu]`],resize:!0,scroll:!0,capture:!0}),(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsxs)(Ma,{$icon:a!==void 0,"aria-expanded":l!==null,"aria-haspopup":`listbox`,disabled:r,onClick:()=>{if(l){u(null);return}let e=d.current?.getBoundingClientRect();if(!e)return;let n=t.length*31+10,r=e.bottom+4+n>window.innerHeight;u({left:e.left,width:e.width,top:r?void 0:e.bottom+4,bottom:r?window.innerHeight-e.top+4:void 0})},ref:d,style:i&&!a?{width:i}:void 0,title:o??f?.title,type:`button`,children:[a===void 0?(0,Y.jsx)(Na,{children:f?.label??``}):(0,Y.jsx)(Pa,{children:a}),a===void 0&&(0,Y.jsx)(Fa,{children:(0,Y.jsx)(Xt,{size:11})})]}),l&&(0,ea.createPortal)((0,Y.jsx)(Ia,{"aria-label":c(`options`),"data-select-menu":`true`,$menuZIndex:s,role:`listbox`,style:{bottom:l.bottom,left:l.left,minWidth:l.width,top:l.top},children:t.map(t=>(0,Y.jsxs)(La,{$active:t.value===e,"aria-selected":t.value===e,onClick:()=>{n(t.value),u(null)},role:`option`,title:t.title,type:`button`,children:[(0,Y.jsx)(Ra,{children:t.label}),t.value===e&&(0,Y.jsx)(It,{size:11})]},t.value))}),document.body)]})}var Ma=C.button`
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
`,Na=C.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Pa=C.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-secondary);
`,Fa=C.span`
    display: inline-flex;
    flex-shrink: 0;
    color: var(--text-muted);
    transform: rotate(90deg);
`,Ia=C.div`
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
    ${bn}
`,La=C.button`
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
`,Ra=C.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,za=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],Ba=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],Va=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],Ha=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],Ua=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function Wa({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=O(),a=(0,U.useRef)(null),[o,s]=(0,U.useState)(e),[c,l]=(0,U.useState)(t),[u,d]=(0,U.useState)(`zip`),[f,p]=(0,U.useState)(`5`),[m,h]=(0,U.useState)(`default`),[g,_]=(0,U.useState)(`none`),[v,y]=(0,U.useState)(``),[b,x]=(0,U.useState)(`0`),[S,C]=(0,U.useState)(!1);Fe({onCancel:n,initialFocus:a}),(0,U.useEffect)(()=>{a.current?.select()},[]);let w=za.find(e=>e.value===u)??za[0],T=u===`zip`||u===`zipx`,E=g!==`none`,D=T||u===`7z`,k=u===`zip`||u===`7z`,A=async()=>{if(S||!c.trim()||!o||E&&v.length===0)return;C(!0);let e=r({directory:o,name:c.trim(),format:u,level:w.level?Number(f):0,method:T?m:null,encryption:D?g:`none`,password:E?v:void 0,splitSize:k?Number(b):0});n(),await e};return(0,ea.createPortal)((0,Y.jsx)(kn,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!S&&n()},children:(0,Y.jsxs)(Ga,{"aria-modal":`true`,role:`dialog`,children:[(0,Y.jsx)(Ka,{children:i(`compress_to`)}),(0,Y.jsxs)(qa,{children:[(0,Y.jsx)(Ja,{children:i(`archive_name`)}),(0,Y.jsx)(Ya,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&A()}}),(0,Y.jsx)(Xa,{children:w.extension})]}),(0,Y.jsxs)(qa,{children:[(0,Y.jsx)(Ja,{children:i(`format`)}),(0,Y.jsx)(ja,{onChange:e=>d(e),options:za.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),(0,Y.jsxs)(qa,{children:[(0,Y.jsx)(Ja,{children:i(`method`)}),(0,Y.jsx)(ja,{disabled:!T,onChange:h,options:Ba.map(e=>({...e,label:i(e.label)})),value:T?m:`default`,width:236,zIndex:3700})]}),(0,Y.jsxs)(qa,{children:[(0,Y.jsx)(Ja,{children:i(`encryption`)}),(0,Y.jsx)(ja,{disabled:!D,onChange:e=>{_(e),e===`none`&&y(``)},options:Va.map(e=>({...e,label:i(e.label)})),value:D?g:`none`,width:236,zIndex:3700})]}),E&&(0,Y.jsxs)(qa,{children:[(0,Y.jsx)(Ja,{children:i(`password`)}),(0,Y.jsx)(Ya,{autoFocus:!0,onChange:e=>y(e.target.value),type:`password`,value:v})]}),(0,Y.jsxs)(qa,{children:[(0,Y.jsx)(Ja,{children:i(`split_volumes`)}),(0,Y.jsx)(ja,{disabled:!k,onChange:x,options:Ha.map(e=>({...e,label:i(e.label)})),value:k?b:`0`,width:236,zIndex:3700})]}),(0,Y.jsxs)(qa,{children:[(0,Y.jsx)(Ja,{children:i(`compression_level`)}),(0,Y.jsx)(ja,{disabled:!w.level,onChange:p,options:Ua.map(e=>({...e,label:i(e.label)})),value:w.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,Y.jsxs)(qa,{$stack:!0,children:[(0,Y.jsx)(Ja,{children:i(`destination`)}),(0,Y.jsxs)(Za,{children:[(0,Y.jsx)(Qa,{title:o,children:o}),(0,Y.jsx)(eo,{disabled:S,onClick:()=>void Hi(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,Y.jsxs)($a,{children:[(0,Y.jsx)(eo,{disabled:S,onClick:n,type:`button`,children:i(`cancel`)}),(0,Y.jsx)(to,{disabled:S||!c.trim()||E&&v.length===0,onClick:()=>void A(),type:`button`,children:i(S?`compressing`:`compress`)})]})]})}),document.body)}var Ga=C(Wn)`
    width: min(490px, 100%);
    padding: 18px;
`,Ka=C(mn)`
    margin: 0 0 18px;
`,qa=C.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,Ja=C.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,Ya=C.input`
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
`,Xa=C.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,Za=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,Qa=C.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,$a=C(Jn)`
    margin-top: 20px;
`,eo=C(Rn)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,to=C(eo)`
    border-color: rgba(var(--accent-rgb), 0.45);
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--text-primary);
`;function no({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=O(),o=(0,U.useRef)(null);return Fe({onCancel:r,initialFocus:o}),(0,ea.createPortal)((0,Y.jsx)(kn,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,Y.jsxs)(io,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Y.jsx)(mn,{children:a(`the_program_is_running`)}),(0,Y.jsx)(ao,{children:t}),(0,Y.jsx)(oo,{children:e.map(e=>(0,Y.jsx)(ro,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,Y.jsxs)(Jn,{children:[(0,Y.jsx)(Rn,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,Y.jsx)(Rn,{$danger:!0,onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function ro({program:e,title:t}){let n=Ve(e.path,!1,!0);return(0,Y.jsxs)(so,{title:e.path,children:[(0,Y.jsx)(co,{children:n?(0,Y.jsx)(lo,{alt:``,src:n}):(0,Y.jsx)(uo,{})}),(0,Y.jsxs)(fo,{children:[(0,Y.jsx)(po,{children:e.name}),(0,Y.jsx)(mo,{children:t})]})]})}var io=C(Wn)`
    width: min(520px, 100%);
`,ao=C.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,oo=C.div`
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
`,so=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,co=C.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,lo=C.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,uo=C.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,fo=C.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,po=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,mo=C.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`,ho=(e,t,n)=>n<=t?0:Math.min(100,Math.max(0,(e-t)/(n-t)*100)),go=C.input`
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
`,_o=new Set([`mp4`,`webm`,`mkv`,`mov`,`m4v`,`avi`,`wmv`,`ogv`]),vo=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),yo=new Set([`png`,`jpg`,`jpeg`,`jfif`,`jpe`,`gif`,`webp`,`bmp`,`avif`,`ico`,`svg`,`apng`]),bo=new Set([`tif`,`tiff`,`psd`,`psb`,`tga`,`dds`,`hdr`,`exr`,`pcx`,`dib`,`jxl`]),xo=new Set([...yo,...bo]),So=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig`.split(`.`));function Co({info:e,width:t,onWidth:n,open:r=!0,videoAudio:i,videoAutoplay:a,selectionNote:o,emptyNote:s}){let c=O(),[l,u]=(0,U.useState)(!1),[d,f]=(0,U.useState)(!1),[p,m]=(0,U.useState)(!1),[h,g]=(0,U.useState)(0),[_,v]=(0,U.useState)(0),[y,b]=(0,U.useState)(null),[x,S]=(0,U.useState)(!1),[C,w]=(0,U.useState)(!1),T=(0,U.useRef)(null),E=(0,U.useRef)(null),D=(0,U.useRef)(null),k=(0,U.useRef)(null),[A,ee]=(0,U.useState)(()=>{let e=Li(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))}),te=r?e?.path??null:null,ne=Le(te),re=e?wo(e.name):``,ie=!!e&&!e.isDirectory&&_o.has(re),ae=!!e&&!e.isDirectory&&vo.has(re),j=!!e&&!e.isDirectory&&xo.has(re),oe=!!e&&!e.isDirectory&&So.has(re),M=!!e&&!e.isDirectory&&re===`pdf`,se=De(ie?ne:null,512,e?.modified??0),ce=j&&yo.has(re),le=De(j&&!ce?ne:null,1024,e?.modified??0),ue=Me(ce?ne:null,e?.modified??0,re),de=Me(ie||ae?ne:null,e?.modified??0,re),fe=Ge(M?ne:null,e?.modified??0),pe=Ve(!ie&&!ae&&!j&&!oe&&!M?ne:null,e?.isDirectory??!1);if((0,U.useEffect)(()=>{u(!1),f(!1),m(!1),g(0),v(0),w(!1)},[te]),(0,U.useEffect)(()=>{if(!ne||!oe){b(null),S(!1);return}let e=!0;return S(!0),b(null),N(ne).then(t=>{e&&(b(t),S(!1))},()=>{e&&(b({text:null,truncated:!1,error:c(`could_not_read_this_file`)}),S(!1))}),()=>{e=!1}},[ne,oe]),!e&&!s)return null;let me=e=>{D.current={x:e.clientX,width:E.current?.getBoundingClientRect().width??t},e.currentTarget.setPointerCapture(e.pointerId)},he=e=>{let t=D.current;t&&n(Math.max(220,t.width+t.x-e.clientX))},ge=e=>{D.current=null,e.currentTarget.releasePointerCapture(e.pointerId)},_e=e=>{k.current={y:e.clientY,height:A},e.currentTarget.setPointerCapture(e.pointerId)},ve=e=>{let t=k.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);ee(n),Ri(`yafm.preview.media.height`,n)},ye=e=>{k.current=null,e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,Y.jsxs)(Eo,{$open:r,children:[r&&(0,Y.jsx)(Do,{onPointerDown:me,onPointerMove:he,onPointerUp:ge,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,Y.jsx)(Oo,{$open:r,ref:E,style:{width:r?t:0},children:(0,Y.jsxs)(ko,{children:[(0,Y.jsx)(B,{size:56}),(0,Y.jsx)(`span`,{children:s})]})})]});let P=()=>{let e=T.current;e&&(e.paused?e.play().catch(()=>void 0):e.pause())};return(0,Y.jsxs)(Eo,{$open:r,children:[r&&(0,Y.jsx)(Do,{onPointerDown:me,onPointerMove:he,onPointerUp:ge,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,Y.jsxs)(Oo,{$open:r,ref:E,style:{width:r?t:0},children:[(0,Y.jsx)(Ao,{style:{height:A},children:ie&&de&&!l?(0,Y.jsxs)(Mo,{onPointerEnter:()=>m(!0),onPointerLeave:()=>m(!1),children:[(0,Y.jsx)(`video`,{autoPlay:a,controls:!1,muted:!i,onClick:P,onDurationChange:e=>g(e.currentTarget.duration||0),onError:()=>u(!0),onLoadedMetadata:e=>{g(e.currentTarget.duration||0),v(e.currentTarget.currentTime)},onPause:()=>f(!1),onPlay:()=>f(!0),onTimeUpdate:e=>v(e.currentTarget.currentTime),playsInline:!0,poster:se??void 0,preload:`metadata`,ref:T,src:de}),(0,Y.jsx)(No,{$visible:!d,onClick:P,title:c(`play`),type:`button`,children:(0,Y.jsx)(rr,{size:28})}),(0,Y.jsxs)(Po,{$visible:p,onClick:e=>e.stopPropagation(),children:[(0,Y.jsxs)(Fo,{children:[(0,Y.jsx)(`span`,{children:To(_)}),(0,Y.jsx)(`span`,{children:To(h)})]}),(0,Y.jsx)(go,{$fill:ho(_,0,h||0),"aria-label":c(`seek`),max:h||0,min:0,onChange:e=>{let t=T.current;if(!t)return;let n=Number(e.target.value);t.currentTime=n,v(n)},step:.1,type:`range`,value:Math.min(_,h||0)})]})]}):ae&&de?(0,Y.jsx)(`audio`,{controls:!0,src:de}):j&&(ue??le)?(0,Y.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:ue??le}):M&&fe&&!C?(0,Y.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>w(!0),src:fe}):M?(0,Y.jsx)(Un,{size:64}):oe?(0,Y.jsx)(Io,{children:x||!y?(0,Y.jsx)(Ro,{children:c(`loading`)}):y.error?(0,Y.jsx)(Ro,{children:y.error}):(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(Lo,{children:y.text}),y.truncated&&(0,Y.jsx)(Ro,{children:c(`showing_the_first_256_kb`)})]})}):ie&&se?(0,Y.jsx)(`img`,{alt:``,src:se}):pe?(0,Y.jsx)(`img`,{alt:``,src:pe}):e.isDirectory?(0,Y.jsx)(B,{size:64}):(0,Y.jsx)(Un,{size:64})}),(0,Y.jsx)(jo,{onDoubleClick:()=>{ee(210),Ri(`yafm.preview.media.height`,210)},onPointerDown:_e,onPointerMove:ve,onPointerUp:ye,title:c(`drag_to_resize_double_click_to_reset`)}),(0,Y.jsxs)(zo,{children:[(0,Y.jsx)(Bo,{title:e.path,children:e.name}),o&&(0,Y.jsx)(Vo,{children:o}),(0,Y.jsx)(Ho,{children:e.fields.map(e=>(0,Y.jsxs)(Uo,{children:[(0,Y.jsx)(Wo,{children:e.label}),(0,Y.jsx)(Go,{title:e.value,children:e.time===void 0?e.value:(0,Y.jsx)(Z,{value:e.time})})]},e.label))})]})]})]})}function wo(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}function To(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var Eo=C.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
    /* The panel animates its width, so its floor has to travel with it: easing both over the same
       curve is what keeps the list from snapping a moment before the card has moved. */
    transition: min-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,Do=C.div`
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
`,Oo=C.aside`
    display: flex;
    flex-direction: column;
    flex-shrink: 1;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
    ${vn}
    margin: ${({$open:e})=>e?`8px 8px 8px 0`:`0`};
    border-width: ${({$open:e})=>e?`1px`:`0`};
    font-family: var(--font-details), var(--font-cjk);
    transition: width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,ko=C.div`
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
`,Ao=C.div`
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
`,jo=C.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,Mo=C.div`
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
`,No=C.button`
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
`,Po=C.div`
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
`,Fo=C.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,Io=C.div`
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
    overflow: auto;
    padding: 10px 12px;
    background: rgba(var(--bg-rgb), 0.5);
`,Lo=C.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,Ro=C.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,zo=C.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
`,Bo=C.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,Vo=C.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,Ho=C.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,Uo=C.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,Wo=C.span`
    color: var(--text-muted);
`,Go=C.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`,Ko=C.div`
    height: 6px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.35);
    }
`,qo=C.div`
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    min-height: 0;
    background: rgba(var(--bg-rgb), 0.42);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,Jo=C.div`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 6px 12px 0;
    margin-bottom: 5px;
    flex-shrink: 0;
    ${ma}
`,Yo=C.span`
    font-family: var(--font-mono);
    font-size: 9px;
`,Xo=C.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    /* The window is placed by the grid itself; the browser must not move it a second time. */
    overflow-anchor: none;
    padding: 12px 14px 24px;
`,Zo=C.section`
    & + & {
        margin-top: 22px;
    }
`,Qo=C.h3`
    ${ma}
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
    /* A section heading over a grid is one step louder than the caption over a strip. */
    font-size: 11px;
`,$o=C.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,es=C.span`
    flex: 1;
    height: 1px;
    background: linear-gradient(to right, var(--border-color), transparent);
`,ts=C.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(${({$size:e})=>e+42}px, 1fr));
    grid-auto-rows: ${({$size:e})=>e}px;
    gap: 10px;
    align-content: start;
`,ns=C.div`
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
`,rs=C.div`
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
`,is=C.span`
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
`,as=C.div`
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
`,os=C.span`
    width: 100%;
    overflow: hidden;
    color: ${({$broken:e})=>e?`#f87171`:`var(--text-secondary)`};
    text-align: left;
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`,ss=C.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`;function cs(e){return Math.max(24,Math.min(e-56,160))}var ls=C.button`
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
`,us=C.span`
    width: 7px;
    height: 2px;
    border-radius: 1px;
    background: #fff;
`,ds=C.div`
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
`,fs=C.button`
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
`,ps=[`quick`,`frequent`,`recent`,`home`,`drives`,`share`,`favorites`],ms=[...ps],hs={quick:`quick_access`,recent:`recent`,frequent:`frequent`,home:`home`,drives:`drives`,share:`shared`,favorites:`favorites`},gs={folder:e=>(0,Y.jsx)(B,{size:e}),home:e=>(0,Y.jsx)(Gn,{size:e}),desktop:e=>(0,Y.jsx)(tn,{size:e}),documents:e=>(0,Y.jsx)(Pt,{size:e}),downloads:e=>(0,Y.jsx)(cn,{size:e}),pictures:e=>(0,Y.jsx)(ar,{size:e}),music:e=>(0,Y.jsx)(xn,{size:e}),videos:e=>(0,Y.jsx)(sr,{size:e}),drive:e=>(0,Y.jsx)(Ut,{size:e}),image:e=>(0,Y.jsx)(hn,{size:e}),video:e=>(0,Y.jsx)(nn,{size:e}),audio:e=>(0,Y.jsx)(rn,{size:e}),text:e=>(0,Y.jsx)(Vt,{size:e}),code:e=>(0,Y.jsx)(V,{size:e}),clock:e=>(0,Y.jsx)(Mn,{size:e}),star:e=>(0,Y.jsx)(Nt,{size:e}),file:e=>(0,Y.jsx)(Un,{size:e}),archive:e=>(0,Y.jsx)(Qn,{size:e}),pdf:e=>(0,Y.jsx)(pn,{size:e}),executable:e=>(0,Y.jsx)(ln,{size:e}),font:e=>(0,Y.jsx)(un,{size:e}),database:e=>(0,Y.jsx)(qt,{size:e}),config:e=>(0,Y.jsx)(Yt,{size:e}),spreadsheet:e=>(0,Y.jsx)(Nn,{size:e}),presentation:e=>(0,Y.jsx)(z,{size:e}),document:e=>(0,Y.jsx)(or,{size:e}),app:e=>(0,Y.jsx)(fn,{size:e}),gear:e=>(0,Y.jsx)(dn,{size:e}),pin:e=>(0,Y.jsx)(_n,{size:e}),trash:e=>(0,Y.jsx)(Gt,{size:e}),overview:e=>(0,Y.jsx)(wn,{size:e}),book:e=>(0,Y.jsx)(Ft,{size:e}),briefcase:e=>(0,Y.jsx)(er,{size:e}),cloud:e=>(0,Y.jsx)(An,{size:e}),gamepad:e=>(0,Y.jsx)(H,{size:e}),camera:e=>(0,Y.jsx)(on,{size:e}),terminal:e=>(0,Y.jsx)($t,{size:e}),server:e=>(0,Y.jsx)(zt,{size:e}),package:e=>(0,Y.jsx)(Hn,{size:e}),globe:e=>(0,Y.jsx)(jt,{size:e}),heart:e=>(0,Y.jsx)(Yn,{size:e}),share:e=>(0,Y.jsx)(zt,{size:e}),favorites:e=>(0,Y.jsx)(Yn,{size:e})};function _s(e){return e.startsWith(`folder:`)?`folder`:e.split(`:`)[0]}function vs(e){let t=e?.overviewPanels,n=e?.overviewHidden??[],r=[...new Set(t??ps)].filter(e=>!n.includes(e)&&(e.startsWith(`folder:`)||ms.some(t=>e===t||e.startsWith(`${t}:`)))),i=e?.overviewTitles??{},a=e?.overviewViews??{},o=e?.overviewIcons??{},s=e?.overviewPinned??[`quick`,`frequent`,`recent`,`drives`];return r.map(t=>{let n=_s(t);return{id:t,kind:n,path:n===`folder`?t.slice(7):void 0,places:n===`quick`&&t!==`quick`?e?.panelPlaces?.[t]??[]:void 0,title:i[t]??(n===`folder`?t.slice(7).split(/[\\/]/).filter(Boolean).pop()??t:n===`home`?`home`:`${hs[n]??n}${ys(t)}`),view:a[t]===`grid`?`grid`:a[t]===`list`?`list`:n===`quick`?`grid`:`list`,icon:o[t],pinned:s.includes(t)}})}function ys(e){let t=e.split(`:`);return t.length>1?` ${t[1]}`:``}function bs({panel:e,size:t=16}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=F(n);if(r)return(0,Y.jsx)(`img`,{alt:``,src:r,style:{width:t,height:t,objectFit:`contain`}});let i=e.icon?gs[e.icon]:void 0;if(i)return(0,Y.jsx)(Y.Fragment,{children:i(t)});switch(e.kind){case`quick`:return(0,Y.jsx)(B,{size:t});case`recent`:return(0,Y.jsx)(Mn,{size:t});case`frequent`:return(0,Y.jsx)(Nt,{size:t});case`drives`:return(0,Y.jsx)(Ut,{size:t});case`home`:return(0,Y.jsx)(Gn,{size:t});case`share`:return(0,Y.jsx)(zt,{size:t});case`favorites`:return(0,Y.jsx)(Yn,{size:t});default:return(0,Y.jsx)(B,{size:t})}}function xs({place:e,size:t=18}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=F(n);return r?(0,Y.jsx)(`img`,{alt:``,height:t,src:r,style:{objectFit:`contain`},width:t}):e.icon&&gs[e.icon]?(0,Y.jsx)(Y.Fragment,{children:gs[e.icon](t)}):(0,Y.jsx)(B,{size:t})}var Ss=`yafm.colors.saved`,Cs=`yafm.colors.history`,ws=24,Ts=16,Es=0,Ds=new Set;function Os(e){let t=(e??``).trim().replace(/^#/,``).toLowerCase();return!/^[0-9a-f]{3}$/.test(t)&&!/^[0-9a-f]{6}$/.test(t)?null:`#${t.length===3?[...t].map(e=>e+e).join(``):t}`}function ks(e,t){let n=zi(e),r=new Set,i=[];for(let e of n??[]){let n=Os(e);if(n&&!r.has(n)&&(r.add(n),i.push(n),i.length>=t))break}return i}function As(){return ks(Ss,ws)}function js(){return ks(Cs,Ts)}function Ms(){Es+=1;for(let e of Ds)e()}function Ns(e){let t=Os(e);t&&(Bi(Cs,[t,...js().filter(e=>e!==t)].slice(0,Ts)),Ms())}function Ps(e){let t=Os(e);t&&(Bi(Ss,[t,...As().filter(e=>e!==t)].slice(0,ws)),Ms())}function Fs(e){let t=Os(e);t&&(Bi(Ss,As().filter(e=>e!==t)),Ms())}function Is(e){return Ds.add(e),()=>{Ds.delete(e)}}function Ls(){let e=(0,U.useSyncExternalStore)(Is,()=>Es);return(0,U.useMemo)(()=>({saved:As(),history:js()}),[e])}function Rs(e){let t=Os(e);return t?{r:Number.parseInt(t.slice(1,3),16),g:Number.parseInt(t.slice(3,5),16),b:Number.parseInt(t.slice(5,7),16)}:null}function zs({r:e,g:t,b:n}){let r=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function Bs({r:e,g:t,b:n}){let r=e/255,i=t/255,a=n/255,o=Math.max(r,i,a),s=o-Math.min(r,i,a),c=0;return s!==0&&(c=o===r?60*((i-a)/s%6):o===i?60*((a-r)/s+2):60*((r-i)/s+4)),c<0&&(c+=360),{h:c,s:o===0?0:s/o,v:o}}function Vs({h:e,s:t,v:n}){let r=n*t,i=e/60,a=r*(1-Math.abs(i%2-1)),o=n-r,s=0,c=0,l=0;return i<1?[s,c]=[r,a]:i<2?[s,c]=[a,r]:i<3?[c,l]=[r,a]:i<4?[c,l]=[a,r]:i<5?[s,l]=[a,r]:[s,l]=[r,a],{r:(s+o)*255,g:(c+o)*255,b:(l+o)*255}}function Hs({value:e,onChange:t,disabled:n=!1,title:r,ariaLabel:i,variant:a=`dot`}){let o=O(),s=(0,U.useRef)(null),c=(0,U.useRef)(null),l=(0,U.useRef)(null),u=(0,U.useRef)(!1),d=(0,U.useRef)(!1),[f,p]=(0,U.useState)(!1),[m,h]=(0,U.useState)(null),g=Rs(e)??{r:0,g:0,b:0},[_,v]=(0,U.useState)(()=>Bs(g)),[y,b]=(0,U.useState)(e),{saved:x,history:S}=Ls(),C=zs(Vs(_)),w=Vs(_),[T,E]=(0,U.useState)(()=>({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})),D=(0,U.useRef)(C);D.current=C;let k=(0,U.useCallback)(()=>{p(!1),d.current&&=(Ns(D.current),!1)},[]),A=e=>{v(e);let n=zs(Vs(e));b(n),d.current=!0,t(n)},ee=(e,t)=>{E(n=>({...n,[e]:t}));let n=Number(t);t.trim().length===0||!Number.isInteger(n)||n<0||n>255||A(Bs({...w,[e]:n}))},te=e=>E(t=>({...t,[e]:String(Math.round(w[e]))}));(0,U.useEffect)(()=>{if(f)return;let t=Rs(e);t&&(v(Bs(t)),b(e))},[e,f]),(0,U.useEffect)(()=>{E({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})},[C]),(0,U.useLayoutEffect)(()=>{if(!f||!s.current)return;let e=s.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.left,window.innerWidth-236-8)),n=e.bottom+6+322>window.innerHeight?Math.max(8,e.top-328):e.bottom+6;h({top:n,left:t})},[f]),(0,U.useEffect)(()=>{if(!f)return;let e=e=>{let t=e.target;c.current?.contains(t)||s.current?.contains(t)||k()},t=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),k())};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t,!0),window.addEventListener(`blur`,k),window.addEventListener(`resize`,k),document.addEventListener(`scroll`,k,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t,!0),window.removeEventListener(`blur`,k),window.removeEventListener(`resize`,k),document.removeEventListener(`scroll`,k,!0)}},[f,k]);let ne=()=>{if(n)return;if(f){k();return}let t=Rs(e);t&&(v(Bs(t)),b(e)),p(!0)},re=e=>{let t=l.current?.getBoundingClientRect();if(!t)return;let n=Math.max(0,Math.min(1,(e.clientX-t.left)/t.width)),r=1-Math.max(0,Math.min(1,(e.clientY-t.top)/t.height));A({..._,s:n,v:r})},ie=e=>{let n=Rs(e);n&&(v(Bs(n)),b(e),D.current=e,d.current=!1,t(e),Ns(e),p(!1))},ae=Os(e)??C;return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(Us,{$variant:a,"aria-label":i??r,disabled:n,onClick:ne,ref:s,title:r,type:`button`,children:(0,Y.jsx)(Ws,{$color:ae})}),f&&m&&(0,ea.createPortal)((0,Y.jsxs)(Gs,{ref:c,style:{top:m.top,left:m.left},children:[(0,Y.jsx)(Ks,{$hue:_.h,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),u.current=!0,re(e)},onPointerMove:e=>{u.current&&re(e)},onPointerUp:e=>{u.current=!1,e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},ref:l,children:(0,Y.jsx)(qs,{style:{left:`${_.s*100}%`,top:`${(1-_.v)*100}%`,background:ae}})}),(0,Y.jsx)(Js,{$fill:ho(_.h,0,359),"aria-label":o(`color`),max:359,min:0,onChange:e=>A({..._,h:Number(e.target.value)}),type:`range`,value:Math.round(_.h)}),(0,Y.jsxs)(Ys,{children:[(0,Y.jsx)(Xs,{"aria-label":o(`hex_color`),maxLength:7,onBlur:()=>b(C),onChange:e=>{let n=e.target.value;b(n);let r=Os(n),i=r?Rs(r):null;i&&(v(Bs(i)),d.current=!0,t(r))},spellCheck:!1,value:y}),(0,Y.jsx)(tc,{onClick:()=>Ps(C),title:o(`save_color`),type:`button`,children:(0,Y.jsx)(an,{size:11})})]}),(0,Y.jsx)(Zs,{children:[`r`,`g`,`b`].map(e=>(0,Y.jsxs)(Qs,{children:[(0,Y.jsx)($s,{children:e.toUpperCase()}),(0,Y.jsx)(ec,{"aria-label":e.toUpperCase(),inputMode:`numeric`,maxLength:3,onBlur:()=>te(e),onChange:t=>ee(e,t.target.value),value:T[e]})]},e))}),x.length>0&&(0,Y.jsxs)(nc,{children:[(0,Y.jsx)(rc,{children:o(`saved_colors`)}),(0,Y.jsx)(ic,{children:x.map(e=>(0,Y.jsxs)(ac,{children:[(0,Y.jsx)(oc,{$color:e,onClick:()=>ie(e),title:e,type:`button`}),(0,Y.jsx)(sc,{onClick:t=>{t.stopPropagation(),Fs(e)},title:o(`remove_saved_color`),type:`button`,children:(0,Y.jsx)(Bt,{size:8})})]},e))})]}),S.length>0&&(0,Y.jsxs)(nc,{children:[(0,Y.jsx)(rc,{children:o(`color_history`)}),(0,Y.jsx)(ic,{children:S.map(e=>(0,Y.jsx)(oc,{$color:e,onClick:()=>ie(e),title:e,type:`button`},e))})]})]}),document.body)]})}var Us=C.button`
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
`,Ws=C.span`
    width: 70%;
    height: 70%;
    border-radius: inherit;
    background: ${({$color:e})=>e};
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);
`,Gs=C.div`
    position: fixed;
    z-index: 3600;
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 236px;
    padding: 8px;
    ${Kn}
    ${In}
`,Ks=C.div`
    position: relative;
    height: 132px;
    border-radius: var(--radius-sm);
    cursor: crosshair;
    touch-action: none;
    background:
        linear-gradient(to top, #000, transparent),
        linear-gradient(to right, #fff, hsl(${({$hue:e})=>e} 100% 50%));
`,qs=C.span`
    position: absolute;
    width: 12px;
    height: 12px;
    margin: -6px 0 0 -6px;
    border: 2px solid #fff;
    border-radius: 50%;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
    pointer-events: none;
`,Js=C(go)`
    margin: 1px 0;

    &::-webkit-slider-runnable-track {
        background: linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
    }
`,Ys=C.div`
    display: flex;
    gap: 5px;
`,Xs=C.input`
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
`,Zs=C.div`
    display: flex;
    gap: 5px;
`,Qs=C.label`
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
`,$s=C.span`
    color: var(--text-muted);
    font-size: 9px;
`,ec=C.input`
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
`,tc=C.button`    display: grid;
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
`,nc=C.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,rc=C.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,ic=C.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
`,ac=C.div`
    position: relative;
`,oc=C.button`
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
`,sc=C.button`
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

    ${ac}:hover & {
        display: grid;
    }

    &:hover {
        color: var(--text-primary);
    }
`,cc=`#64748b`;function lc(e){let t=e.replace(`#`,``);if(t.length!==6)return`#f9fafb`;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255>.62?`#0b0f19`:`#f9fafb`}function uc({x:e,y:t,tags:n,allTags:r,colors:i,onChange:a,onClose:o}){let s=O(),[c,l]=(0,U.useState)(``),[u,d]=(0,U.useState)(`#2dd4bf`),f=(0,U.useRef)(null);ta(f,o,{escape:!0});let p=[...new Set([...r,...n])].sort((e,t)=>e.localeCompare(t)),m=e=>i[e]??`#64748b`,h=e=>{a(n.includes(e)?n.filter(t=>t!==e):[...n,e])},g=(e,t)=>{a(n,{...i,[e]:t})},_=()=>{let e=c.trim();e.length!==0&&(a(n.includes(e)?n:[...n,e],{...i,[e]:u}),l(``))},v=Math.max(8,Math.min(e,window.innerWidth-272)),y=Math.max(8,Math.min(t+8,window.innerHeight-320));return(0,ea.createPortal)((0,Y.jsxs)(dc,{"data-tag-menu":`true`,ref:f,style:{left:v,top:y},children:[(0,Y.jsxs)(fc,{children:[(0,Y.jsx)(`span`,{children:s(`tags`)}),(0,Y.jsx)(pc,{onClick:o,title:s(`close`),type:`button`,children:(0,Y.jsx)(Bt,{size:11})})]}),(0,Y.jsxs)(mc,{children:[p.length===0&&(0,Y.jsx)(_c,{children:s(`no_tags_yet`)}),p.map(e=>{let t=m(e),r=n.includes(e);return(0,Y.jsxs)(hc,{children:[(0,Y.jsx)(Hs,{ariaLabel:s(`color_of_tag`,{tag:e}),title:s(`change_this_tag_s_color`),value:t,onChange:t=>g(e,t)}),(0,Y.jsxs)(gc,{$color:t,$ink:lc(t),$on:r,onClick:()=>h(e),type:`button`,children:[r&&(0,Y.jsx)(It,{size:11}),(0,Y.jsx)(`span`,{children:e})]})]},e)})]}),(0,Y.jsxs)(vc,{children:[(0,Y.jsx)(Hs,{ariaLabel:s(`color_of_the_new_tag`),title:s(`color_of_the_new_tag`),value:u,onChange:d}),(0,Y.jsx)(`input`,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_())},placeholder:s(`new_tag`),spellCheck:!1,value:c}),(0,Y.jsx)(yc,{onClick:_,type:`button`,children:s(`add`)})]})]}),document.body)}var dc=C.div`
    position: fixed;
    z-index: 80;
    width: 264px;
    padding: 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${In}
`,fc=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 7px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-secondary);
`,pc=C.button`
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
`,mc=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    max-height: 200px;
    overflow-y: auto;
`,hc=C.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,gc=C.button`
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
`,_c=C.span`
    font-size: 11px;
    color: var(--text-muted);
`,vc=C.div`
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
`,yc=C.button`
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
`;function bc({path:e,name:t,isDirectory:n,size:r=18}){let i=Ve(e,n);return i?(0,Y.jsx)(`img`,{alt:``,height:r,src:i,style:{objectFit:`contain`},width:r}):n?(0,Y.jsx)(B,{size:r}):(0,Y.jsx)(xi,{name:bi(t),size:r})}var xc=`application/x-yafm-paths`,Sc=[xc,`text/uri-list`];function Cc(e){return e?.types.some(e=>Sc.includes(e.toLowerCase()))??!1}function wc(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(xc);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(Ec).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var Tc=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function Ec(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return Tc?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function Dc(e){return`file:///`+e.replace(/\\/g,`/`).split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`)}function Oc(e,t,n=!0){e.dataTransfer.setData(xc,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(Dc).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function kc({items:t,clipboardItems:n,clipboardMove:r,visible:i,position:a,currentDirectory:o,onPosition:s,onAdd:c,onRemove:l,onClear:u,onClose:d,onCopyToClipboard:f,onTransfer:p}){let m=O(),[h,g]=(0,U.useState)(()=>new Set),[_,v]=(0,U.useState)(!1),y=(0,U.useRef)(null),b=(0,U.useMemo)(()=>t.filter(e=>h.has(e.path)),[t,h]),x=(0,U.useMemo)(()=>n.filter(e=>h.has(e.path)),[n,h]),S=(0,U.useRef)(null);if((0,U.useEffect)(()=>{if(!i)return;let e=(e,t)=>{let n=S.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&Cc(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=wc(t);n.length!==0&&(t.preventDefault(),c(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[i,c]),!i)return null;let C=new Set([...t,...n].map(e=>e.path)),w=C.size>0&&[...C].every(e=>h.has(e)),T=C.size,E=e=>{g(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},D=()=>{g(w?new Set:C)},k=e=>{y.current={x:e.clientX,y:e.clientY,left:a.x,top:a.y},e.currentTarget.setPointerCapture(e.pointerId),v(!0)},A=e=>{let t=y.current;t&&s({x:Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),y:Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y))})},ee=e=>{y.current&&(y.current=null,v(!1),e.currentTarget.releasePointerCapture(e.pointerId))},te=()=>{let e=b.map(e=>e.path);e.length!==0&&(l(e),g(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},ne=()=>{let e=b.map(e=>e.path);e.length!==0&&f(e)},re=()=>{let e=new Map;for(let t of b)e.set(t.path,!0);for(let t of x)e.has(t.path)||e.set(t.path,r);let t=[...e].filter(([,e])=>e).map(([e])=>e),n=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&p(t,o,!0),n.length>0&&p(n,o,!1),g(new Set)},ie=(t,n)=>{let r=h.has(t.path);return(0,Y.jsxs)(Bc,{$checked:r,draggable:!0,onClick:()=>E(t.path),onDragStart:e=>{Oc(e,r&&h.size>0?[...new Set([...b,...x].map(e=>e.path))]:[t.path],n)},title:t.path,children:[(0,Y.jsx)(Vc,{$checked:r,onClick:e=>{e.stopPropagation(),E(t.path)},type:`button`,children:r&&(0,Y.jsx)(It,{size:8})}),(0,Y.jsx)(bc,{isDirectory:t.isDirectory,name:t.name,path:t.path,size:16}),(0,Y.jsxs)(Hc,{children:[(0,Y.jsx)(Uc,{children:t.name}),(0,Y.jsx)(Wc,{children:e(t.path)})]})]},`${n?`tray`:`clipboard`}:${t.path}`)},ae=e=>{Cc(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,Y.jsxs)(Ac,{$dragging:_,"data-tray":`true`,ref:S,style:{left:a.x,top:a.y},onDragEnter:ae,onDragOver:ae,onDrop:e=>{let{paths:t}=wc(e);t.length>0&&(e.preventDefault(),c(t))},children:[(0,Y.jsxs)(jc,{onPointerDown:k,onPointerMove:A,onPointerUp:ee,children:[(0,Y.jsxs)(Mc,{children:[(0,Y.jsx)(Hn,{size:12}),m(`tray`),(0,Y.jsx)(pa,{filled:!0,padding:`0 5px`,tone:`count`,children:T})]}),(0,Y.jsxs)(Nc,{onPointerDown:e=>e.stopPropagation(),children:[(0,Y.jsx)(Pc,{onClick:D,title:m(w?`select_none`:`select_all`),type:`button`,children:m(w?`none`:`all`)}),(0,Y.jsx)(Pc,{onClick:u,title:m(`remove_everything_from_the_tray`),type:`button`,children:m(`clear`)}),(0,Y.jsx)(Fc,{onClick:d,title:m(`hide_the_tray`),type:`button`,children:(0,Y.jsx)(Bt,{size:10})})]})]}),(0,Y.jsxs)(Ic,{children:[(0,Y.jsxs)(Rc,{children:[m(`in_this_app`),(0,Y.jsx)(pa,{filled:!0,padding:`0 5px`,tone:`count`,children:t.length})]}),t.length===0&&(0,Y.jsx)(Lc,{children:m(`drag_files_or_folders_here`)}),t.map(e=>ie(e,!0)),n.length>0&&(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsxs)(Rc,{$clipboard:!0,children:[m(`clipboard`),(0,Y.jsx)(pa,{filled:!0,padding:`0 5px`,tone:`count`,children:n.length}),r&&(0,Y.jsx)(zc,{children:m(`cut`)})]}),n.map(e=>ie(e,r))]})]}),(0,Y.jsxs)(Gc,{children:[(0,Y.jsx)(Kc,{$plain:!0,disabled:b.length===0,onClick:ne,title:m(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:m(`to_clipboard`)}),(0,Y.jsx)(Kc,{disabled:h.size===0||!o,onClick:re,type:`button`,children:m(`move_here`)}),(0,Y.jsx)(Kc,{$danger:!0,disabled:b.length===0,onClick:te,type:`button`,children:m(`remove`)})]})]})}var Ac=C.div`
    position: fixed;
    z-index: 55;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${Kn}
    ${In}
    overflow: hidden;
    user-select: none;
    cursor: ${({$dragging:e})=>e?`grabbing`:`default`};
    transition: box-shadow 160ms ease;
`,jc=C.div`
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
`,Mc=C.span`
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
`,Nc=C.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,Pc=C.button`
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
`,Fc=C.button`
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
`,Ic=C.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,Lc=C.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Rc=C.div`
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
`,zc=C.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,Bc=C.div`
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
`,Vc=C.button`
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
`,Hc=C.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,Uc=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Wc=C.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Gc=C.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,Kc=C.button`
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
`,qc=`yafm://share/`;function Jc(e){return e.toLowerCase().startsWith(qc)}function Yc(e){if(!Jc(e))return null;let[t,n,...r]=e.slice(13).split(`/`);return!t||!n?null:{deviceId:decodeURIComponent(t),shareId:decodeURIComponent(n),path:r.map(decodeURIComponent).join(`/`)}}function Xc(e,t,n=``){let r=`${qc}${encodeURIComponent(e)}/${encodeURIComponent(t)}`,i=n.split(`/`).filter(Boolean).map(encodeURIComponent).join(`/`);return i.length>0?`${r}/${i}`:r}function Zc(e,t){let n=Yc(e);if(!n)return null;let r=t[`${n.deviceId}/${n.shareId}`]?.share??n.shareId,i=n.path.split(`/`).filter(Boolean).join(`/`);return i.length>0?`${r}/${i}`:r}var Qc={shares:[],webRunning:!1,webPort:0,urls:[],preferredUrl:null,deviceId:``,deviceName:``,fingerprint:``};async function $c(){return E.available?await E.request(`share.list`):Qc}async function el(e,t){return E.available?await E.request(`share.add`,{path:e,mode:t}):Qc}async function tl(e){return E.available?await E.request(`share.remove`,{id:e}):Qc}async function nl(e,t){return E.available?await E.request(`share.mode`,{id:e,mode:t}):Qc}async function rl(){return E.available?(await E.request(`share.peers`)).peers??[]:[]}async function il(){return E.available?(await E.request(`share.peers.refresh`)).peers??[]:[]}async function al(e,t){E.available&&await E.request(`share.pair.start`,{host:e,port:t})}async function ol(e,t){E.available&&await E.request(`share.pair.respond`,{requestId:e,accept:t})}async function sl(e,t){E.available&&await E.request(`share.port`,{mode:t,port:e})}async function cl(e,t=0){let n=Yc(e);if(!n||!E.available)throw Error(`This shared folder is only available in the desktop app.`);let r=await E.request(`share.browse`,{deviceId:n.deviceId,shareId:n.shareId,path:n.path,since:t});return{path:Xc(n.deviceId,n.shareId,r.path??n.path),parent:r.parent===null||r.parent===void 0?null:Xc(n.deviceId,n.shareId,r.parent),total:r.entries?.length??0,signature:r.signature??0,unchanged:r.unchanged??!1,entries:r.entries??[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}}}async function ll(e){let t=Yc(e);if(!t||!E.available)throw Error(`This shared file is only available in the desktop app.`);let n=await E.request(`share.download`,{deviceId:t.deviceId,shareId:t.shareId,path:t.path});if(!n.localPath)throw Error(n.error??`The file could not be downloaded.`);return n.localPath}async function ul(e){await fe(await ll(e))}async function dl(){return E.available?await E.request(`share.certificate`):null}async function fl(e,t){return await E.request(`share.certificate.import`,{path:e,password:t})}async function pl(){return await E.request(`share.certificate.reset`)}async function ml(){return E.available?(await E.request(`share.devices.clear`)).devices??[]:[]}async function hl(){return E.available?(await E.request(`share.devices.list`)).devices??[]:[]}async function gl(e,t,n){return E.available?(await E.request(`share.devices.set`,{id:e,state:t,permanent:n})).devices??[]:[]}async function _l(e){return E.available?(await E.request(`share.devices.remove`,{id:e})).devices??[]:[]}async function vl(){return E.available?(await E.request(`share.access.status`)).hasPassword:!1}async function yl(e){return E.available?(await E.request(`share.access.password`,{password:e})).hasPassword:!1}var bl=new Map,xl=new Set,Sl=0;function Cl(){Sl+=1;for(let e of xl)e()}function wl(e,t){t?bl.set(e,t):bl.delete(e),Cl()}function Tl(e){return bl.has(e)}function El(e,t,n){bl.get(e)?.(t,n)}function Dl(e){return xl.add(e),()=>xl.delete(e)}function Ol(){return Sl}function kl(e){return(0,U.useSyncExternalStore)(Dl,Ol,Ol),{available:Tl(e),open:(t,n)=>El(e,t,n)}}function Al(e){return[...bl.keys()].filter(t=>t===e||t.startsWith(`${e}:`))}function jl(e){return(0,U.useSyncExternalStore)(Dl,Ol,Ol),{available:Al(e).length>0,open:(t,n)=>{let r=Al(e).at(-1);r&&El(r,t,n)}}}var Ml=200,Nl=3e3,Pl=[{id:`type`,label:`type`,width:150},{id:`size`,label:`size`,width:100},{id:`modified`,label:`modified`,width:150},{id:`created`,label:`created`,width:150},{id:`items`,label:`items`,width:70},{id:`linkCount`,label:`links`,width:70},{id:`linkStatus`,label:`link`,width:90},{id:`tags`,label:`tags`,width:150}],Fl=new Set,Il={},Ll=`yafm.columnWidths`,Rl=`yafm.reset-column-widths`,zl=64,Bl=720,Vl=160,Hl=190,Ul=120;function Wl({listing:e,loading:t,error:r,find:i=$r,view:a,showImages:o,imageStripHeight:s=Hl,onImageStripHeight:c,onSort:l,onSetTags:u,onOpen:f,onOpenFile:p,onSelectEntry:m,onOpenExternally:g,showCheckboxes:_=!0,openOnSingleClick:y=!1,shortcuts:x=Rr(),enableShortcuts:S=!0,refreshToken:C=0,onRefresh:w,onRename:T,onClipboardChanged:E,cutPaths:D=Fl,onTransfer:k,onAddToTray:A,platform:ee,onAddFavorite:te,onRemoveFavorite:ne,favoritePaths:re,onExtractArchive:ie,onOpenAsArchive:ae,onAddToStartMenu:j,onPaste:oe,confirmDelete:M=!1,previewVideoAudio:se=!1,previewVideoAutoplay:ce=!1,showDetails:le=!0,onPreviewInfo:ue,onActivate:de,groupOf:fe,onGridScroll:pe,gridFooter:me,allowBackgroundMenu:he=!0,readOnly:ge=!1,onSelectionChange:_e,onSelectionCountChange:ve,selectionMenuRequest:N,selectionMenuId:ye,singleSelect:P=!1,pendingRename:be=null,pendingRenameToken:xe=0,selectMatchesToken:Se=0,onLoadMore:Ce,onLoadRest:we,onEnsureComplete:Te,busyPaths:Ee=Il}){let F=O(),De=hi(),Oe=(0,U.useRef)(null),ke=(0,U.useRef)(null),Ae=(0,U.useRef)(null),je=(0,U.useRef)(0),Me=(0,U.useRef)(null),Ne=(0,U.useRef)(null),Pe=(0,U.useRef)(0),Fe=(0,U.useRef)(null),[Le,Re]=(0,U.useState)({top:0,height:640}),ze=(0,U.useRef)(null),I=(0,U.useRef)(null),Be=(0,U.useRef)(!1),Ve=(0,U.useRef)(!1),Ue=(0,U.useRef)(null),We=(0,U.useRef)(null),[Ge,Ke]=(0,U.useState)(null),[qe,Je]=(0,U.useState)(s),[Ye,Xe]=(0,U.useState)(Ml),[L,Ze]=(0,U.useState)(()=>new Set),[$e,et]=(0,U.useState)(()=>zi(Ll)??{}),tt=(0,U.useRef)(L),nt=(0,U.useRef)([]);tt.current=L,(0,U.useEffect)(()=>_e?.([...L]),[L,_e]),(0,U.useEffect)(()=>ve?.(L.size),[L,ve]),(0,U.useEffect)(()=>{let e=N;if(!e||e.token===at.current)return;at.current=e.token;let t=[...tt.current].filter(e=>!q(Ee,e));t.length!==0&&(it({x:e.x,y:e.y,paths:t,background:!1}),dt().then(Dt,()=>Dt(!1)))},[Ee,N]);let[rt,it]=(0,U.useState)(null),at=(0,U.useRef)(0),[ot,ct]=(0,U.useState)(null),[lt,ut]=(0,U.useState)(null),[ft,pt]=(0,U.useState)(null),gt=(0,U.useRef)(ft);gt.current=ft;let _t=(0,U.useRef)(0),vt=(0,U.useRef)(de);vt.current=de;let[yt,Ct]=(0,U.useState)(()=>{let e=Li(`yafm.preview.width`,320);return e>=220?e:320}),Tt=(0,U.useCallback)(e=>{Ct(e),Ri(`yafm.preview.width`,e)},[]),[Et,Dt]=(0,U.useState)(!1),Ot=(0,U.useCallback)((e,t)=>{let n=[...tt.current];n.length!==0&&(it({x:e,y:t,paths:n,background:!1}),dt().then(Dt,()=>Dt(!1)))},[]);(0,U.useEffect)(()=>{if(ye)return wl(ye,L.size>0?Ot:null),()=>wl(ye,null)},[ye,L,Ot]),(0,U.useEffect)(()=>{Ze(new Set),pt(null),it(null),I.current=null},[e?.path]),(0,U.useEffect)(()=>{Je(s)},[s]),(0,U.useEffect)(()=>{Ze(new Set),pt(null),I.current=null},[C]);let R=e=>{ze.current={y:e.clientY,height:qe},e.currentTarget.setPointerCapture(e.pointerId)},jt=e=>{let t=ze.current;if(!t)return;let n=Math.max(Ul,Math.round(window.innerHeight*.7));Je(Math.min(n,Math.max(Ul,t.height+t.y-e.clientY)))},Mt=e=>{ze.current&&(ze.current=null,e.currentTarget.releasePointerCapture(e.pointerId),c?.(qe))},Nt=()=>{Je(Hl),c?.(Hl)},Pt=i.query.length>0,Ft=(0,U.useMemo)(()=>Pl.filter(e=>a.columns?.includes(e.id)),[a.columns]),z=a.columns?.includes(`linkTarget`)??!1,Lt=(0,U.useCallback)(e=>Math.min(Bl,Math.max(zl,$e[e.id]??e.width)),[$e]),Rt=(0,U.useMemo)(()=>`minmax(160px, 1fr) ${Ft.map(e=>`${Lt(e)}px`).join(` `)}`.trim(),[Ft,Lt]),zt=(0,U.useRef)(null),Bt=(0,U.useRef)(null),Vt=()=>Math.floor(Bt.current?.getBoundingClientRect().width??Vl),Ht=e=>{let t=Ft[0];t&&(e.preventDefault(),e.stopPropagation(),zt.current={left:{id:t.id,start:Lt(t)},startX:e.clientX,nameStart:Vt()})},Ut=(e,t)=>{let n=Ft[t],r=Ft[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),zt.current={left:{id:n.id,start:Lt(n)},right:{id:r.id,start:Lt(r)},startX:e.clientX,nameStart:0})},Wt=e=>et(t=>{let n={...t};return delete n[e],Bi(Ll,n),n});(0,U.useEffect)(()=>{let e=e=>{let t=zt.current;if(!t)return;let n=e.clientX-t.startX;et(e=>{if(!t.right){let r=Math.max(0,t.nameStart-Vl),i=Math.min(Math.min(Bl,t.left.start+r),Math.max(zl,t.left.start-n));return e[t.left.id]===i?e:{...e,[t.left.id]:i}}let r=t.left.start+t.right.start,i=Math.min(Bl,Math.max(zl,t.left.start+n)),a=Math.min(Math.min(Bl,r-zl),Math.max(Math.max(zl,r-Bl),i));return{...e,[t.left.id]:a,[t.right.id]:r-a}})},t=()=>{zt.current&&(zt.current=null,et(e=>(Bi(Ll,e),e)))};return window.addEventListener(`pointermove`,e),window.addEventListener(`pointerup`,t),window.addEventListener(`pointercancel`,t),()=>{window.removeEventListener(`pointermove`,e),window.removeEventListener(`pointerup`,t),window.removeEventListener(`pointercancel`,t)}},[]),(0,U.useEffect)(()=>{let e=()=>et(()=>(Bi(Ll,{}),{}));return window.addEventListener(Rl,e),()=>window.removeEventListener(Rl,e)},[]);let Gt=(0,U.useMemo)(()=>({query:i?.query??``,matchCase:i?.matchCase??!1,regex:i?.regex??!1}),[i?.query,i?.matchCase,i?.regex]),B=i?.mode??`dim`,Kt=(0,U.useDeferredValue)(Gt),qt=(0,U.useRef)(null),V=(0,U.useMemo)(()=>{if(!e)return[];let t=e.git?new Map(Object.entries(e.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,n=e.repositories?new Set(e.repositories):null,r=[e.path,e.signature,e.ordered??!1,e.tags,e.git,e.repositories,a.sort===`size`||a.sort===`items`?e.folderSizes:null,a.sort===`size`||a.sort===`items`?e.counts:null,Pt,Kt,B,De,a.sort,a.sortDescending,F,D],i=r=>{let i=r.isDirectory?gi(De,r.fullPath):void 0,a=i?.name||r.name;return{entry:r,place:i,label:a,ranges:Pt?ei(a,Kt):null,tags:e.tags[r.name]??[],git:t?.get(r.name.toLowerCase())??null,repository:r.isDirectory&&(n?.has(r.name)??!1),cut:D.has(r.fullPath)}},o=qt.current,s=o!==null&&r.length===o.shape.length&&r.every((e,t)=>e===o.shape[t]),c=o!==null&&s&&o.entries.length<=e.entries.length&&(o.entries.length===0||o.entries[0]===e.entries[0]&&o.entries[o.entries.length-1]===e.entries[o.entries.length-1]),l=e.ordered&&(a.sort===`modified`||a.sort===`created`),u=Zl(a,e,F),d;if(c&&o!==null){let t=[];for(let n=o.entries.length;n<e.entries.length;n++){let r=i(e.entries[n]);Pt&&B!==`dim`&&r.ranges===null||t.push(r)}d=l?t.length===0?o.rows:[...o.rows,...t]:t.length>4e3?Ql([...o.rows,...t],a,e,F):$l(o.rows,t,u)}else{let t=e.entries.map(i).filter(e=>!Pt||B===`dim`||e.ranges!==null);d=l?t:Ql(t,a,e,F)}return qt.current={shape:r,entries:e.entries,rows:d},d},[e?.entries,e?.tags,e?.path,e?.signature,e?.ordered,e?.git,a.sort===`size`||a.sort===`items`?e?.folderSizes:null,a.sort===`size`||a.sort===`items`?e?.counts:null,Pt,Kt,B,De,a.sort,a.sortDescending,F,D]);nt.current=V,(0,U.useEffect)(()=>{Se!==0&&Ze(new Set(nt.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[Se]);let Jt=Math.max(40,a.iconSize+20),Yt=(Ce!==void 0||we!==void 0)&&!Pt?Math.max(V.length,e?.total??0):V.length,Xt=Math.min(Math.max(0,Math.floor(Le.top/Jt)-4),Yt),Zt=Math.min(Yt,Xt+Math.ceil(Le.height/Jt)+10),Qt=Math.min(Zt,V.length),$t=(0,U.useMemo)(()=>V.slice(Math.min(Xt,V.length),Qt),[V,Xt,Qt]),en=Math.max(0,Zt-Math.max(Xt,V.length));(0,U.useEffect)(()=>{V.length===0||Yt<=V.length||(Xt>=V.length?we?we():Ce?.():Zt>=V.length&&Ce?.())},[Ce,we,V.length,Yt,Xt,Zt]),(0,U.useEffect)(()=>{let e=Ne.current;if(!e||a.mode!==`list`)return;e.scrollTop=0,Re({top:0,height:e.clientHeight});let t=()=>Re(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[a.mode]),(0,U.useEffect)(()=>{Re(e=>({...e,top:0})),Ne.current&&(Ne.current.scrollTop=0)},[e?.path]),(0,U.useEffect)(()=>{if(i.currentPath){if(a.mode===`list`){let e=V.findIndex(e=>e.entry.fullPath===i.currentPath),t=Ne.current;if(e<0||!t)return;let n=e*Jt;(n<t.scrollTop||n+Jt>t.scrollTop+t.clientHeight)&&(t.scrollTop=Math.max(0,n-t.clientHeight/2))}else Oe.current?.scrollIntoView({block:`nearest`})}},[i.currentPath,a.mode,V,Jt]);let[tn,nn]=(0,U.useState)({section:0,line:0}),[rn,an]=(0,U.useState)({columns:0,header:44,gap:10,margin:22}),on=(0,U.useRef)(null),sn=a.mode===`grid`,cn=(0,U.useMemo)(()=>{if(!sn)return[];if(!fe)return nu(V,tu);let e=[];for(let t of V){let n=fe(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,rows:[t]}):r.rows.push(t)}return e},[V,sn,fe]);(0,U.useLayoutEffect)(()=>{let e=Ue.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:rn.margin;an(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,ln]=(0,U.useState)(0);(0,U.useEffect)(()=>{let e=Ue.current;if(!e||a.mode!==`grid`)return;let t=new ResizeObserver(()=>ln(e=>e+1));return t.observe(e),()=>t.disconnect()},[a.mode]);let H=(0,U.useMemo)(()=>{let e=a.gridSize,t=Math.max(1,rn.columns),{header:n,gap:r,margin:i}=rn,o=0;return{items:cn.map((a,s)=>{let c=Math.ceil(a.rows.length/t),l=c===0?0:c*e+(c-1)*r,u={section:a,start:o,height:n+l};return o=u.start+u.height+(s===cn.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:o}},[cn,rn,a.gridSize]),un=(0,U.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=H;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(tn.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.rows.length/t)),u=Math.min(Math.max(tn.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.rows.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,rows:c.section.rows.slice(l,l+d),total:c.section.rows.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[H,tn]),dn=(0,U.useRef)(null);(0,U.useLayoutEffect)(()=>{let e=Ue.current,t=on.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=mu(H,Math.max(0,r-e.clientHeight/2));nn(e=>e.section===i.section&&e.line===i.line?e:i)},[H.columns,H.tile,H.header,H.gap,H.margin]),(0,U.useLayoutEffect)(()=>{let e=dn.current,t=Ue.current,n=on.current;if(dn.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTop=Math.max(0,r+e.top-t.clientHeight/3)},[tn]);let fn=(0,U.useRef)(0),pn=(0,U.useCallback)(e=>{fn.current===0&&(fn.current=requestAnimationFrame(()=>{fn.current=0;let t=on.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=un;if(r<a-2||r+i*1.5>a+o){let e=mu(H,Math.max(0,r-i));nn(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&Ce?.()}))},[H,un,Ce]);(0,U.useEffect)(()=>()=>{Pe.current!==0&&cancelAnimationFrame(Pe.current),fn.current!==0&&cancelAnimationFrame(fn.current)},[]);let mn=(0,U.useCallback)(e=>{for(let t=0;t<H.items.length;t++){let r=H.items[t].section.rows.findIndex(t=>n(t.entry.fullPath,e));if(r<0)continue;let i=Math.floor(r/H.columns),a=H.items[t].start+(i>0?H.header+i*(H.tile+H.gap):0);return dn.current={top:a},nn({section:t,line:i}),!0}return!1},[H]);(0,U.useEffect)(()=>{let e=ke.current;if(!e||e.length===0)return;let t=e.filter(e=>V.some(t=>n(t.entry.fullPath,e)));if(t.length===0)return;ke.current=null;let r=t[0],i=V.findIndex(e=>n(e.entry.fullPath,r));Ze(new Set(t)),I.current=r,a.mode===`list`&&Ne.current&&i>=0?Ne.current.scrollTop=Math.max(0,i*Jt-Ne.current.clientHeight/2):mn(r)},[V,Jt,a.mode,mn]),(0,U.useEffect)(()=>{dn.current=null,nn({section:0,line:0}),Ue.current&&(Ue.current.scrollTop=0)},[e?.path]),(0,U.useEffect)(()=>{tn.section<cn.length||(dn.current=null,nn({section:0,line:0}),Ue.current&&(Ue.current.scrollTop=0))},[cn.length,tn.section]),(0,U.useEffect)(()=>{i.currentPath&&a.mode===`grid`&&mn(i.currentPath)},[i.currentPath,mn,a.mode]);let hn=(0,U.useMemo)(()=>o?V.filter(e=>!e.entry.isDirectory&&di(e.entry.name)):[],[V,o]),gn=hn.length,_n=(0,U.useMemo)(()=>hn.map(e=>e.entry.fullPath),[hn]),vn=(0,U.useMemo)(()=>hn.slice(0,Ye),[hn,Ye]),yn=(0,U.useMemo)(()=>o?nu(vn,eu):[],[vn,o]),bn=(0,U.useMemo)(()=>yn.flatMap(e=>e.rows.map(e=>e.entry.fullPath)),[yn]),xn=_n.filter(e=>L.has(e)).length,Sn=_n.length>0&&xn===_n.length,Cn=xn>0&&!Sn;(0,U.useEffect)(()=>{Xe(Ml),Ae.current=null,window.clearTimeout(je.current)},[e?.path]),(0,U.useEffect)(()=>{o&&a.mode===`list`||(Be.current=!1)},[o,a.mode]);let wn=(0,U.useMemo)(()=>V.map(e=>e.entry.fullPath),[V]),Tn=(0,U.useMemo)(()=>sn?cn.flatMap(e=>e.rows.map(e=>e.entry.fullPath)):wn,[wn,sn,cn]),En=V.length>0&&L.size>=V.length,Dn=L.size>0&&!En,On=!Te||Pt||(e?.entries.length??0)>=(e?.total??0),kn=e=>{if(P)return;if(!On){Ae.current=e,Te?.(),window.clearTimeout(je.current),je.current=window.setTimeout(()=>{Ae.current&&(Ae.current=null,Ze(new Set(nt.current.map(e=>e.entry.fullPath))))},Nl);return}let t=e===`rows`?wn:_n;window.clearTimeout(je.current),Ae.current=null,Ze(new Set(t)),I.current=t[0]??null};(0,U.useEffect)(()=>{let e=Ae.current;if(!e||!On)return;window.clearTimeout(je.current),Ae.current=null;let t=e===`rows`?V.map(e=>e.entry.fullPath):_n;Ze(new Set(t)),I.current=t[0]??null},[_n,V,On]);let An=()=>{P||(En?Ln():kn(`rows`))},jn=(0,U.useCallback)((e,t)=>{P||e.length===0||(Ze(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(I.current=e[0]??null))},[P]),Mn=e?.path??``,Nn=(0,U.useCallback)((e,t)=>{if(P){I.current=t,Ze(new Set([t]));return}let n=e.ctrlKey||e.metaKey;Ze(r=>{if(e.shiftKey&&I.current!==null){let e=wn.indexOf(I.current),i=wn.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(wn[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),I.current=t,e}return I.current=t,new Set([t])})},[wn,P]),Pn=(0,U.useCallback)((e,t)=>{Ve.current=!1,Nn(e,t)},[Nn]),Fn=(0,U.useCallback)((e,t)=>{Ve.current=!0,Nn(e,t)},[Nn]),In=(0,U.useCallback)(e=>{P?(I.current=e,Ze(new Set([e]))):(I.current=e,Ze(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[P]),Ln=(0,U.useCallback)(()=>{I.current=null,Ve.current=!1,Ae.current=null,window.clearTimeout(je.current),Ze(new Set)},[]);(0,U.useEffect)(()=>{if(xe===0||!be||_t.current===xe||!e?.entries.some(e=>e.fullPath===be))return;_t.current=xe,I.current=be,Ze(new Set([be])),pt({path:be,value:v(be)});let t=V.findIndex(e=>e.entry.fullPath===be),n=Ne.current;if(!(t<0||!n)){if(a.mode===`list`){let e=t*Jt;n.scrollTop=Math.max(0,e-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(be)}"]`)?.scrollIntoView({block:`nearest`})})}},[Ne,e,be,xe,Jt,V,a.mode]),(0,U.useEffect)(()=>{if(!ft)return;let e=V.findIndex(e=>e.entry.fullPath===ft.path),t=Ne.current;if(!(e<0||!t)){if(a.mode===`list`){let n=e*Jt;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(ft.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[Ne,ft,Jt,V,a.mode]);let Rn=(0,U.useCallback)(()=>it(null),[]),zn=(0,U.useCallback)((e,t)=>{q(Ee,e.fullPath)||(e.isDirectory?f(e.fullPath,Kr(t)):p?.(e.fullPath,Kr(t)))},[Ee,f,p]),Bn=(0,U.useCallback)((e,t,n)=>{q(Ee,e.fullPath)||Ke({entry:e,x:t,y:n})},[Ee]),Vn=(0,U.useRef)(null),Hn=(0,U.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path,r=L.has(n)?[...L]:[n];r.some(e=>q(Ee,e))?e.preventDefault():Oc(e,r)},[Ee,L]),Un=(0,U.useCallback)(e=>{if(!Cc(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);Vn.current=t?.dataset.directory===`true`?t.dataset.path??Mn:Mn,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[Mn]),Wn=(0,U.useCallback)(e=>{if(ge)return;let{paths:t,move:n}=wc(e),r=Vn.current??Mn;Vn.current=null,t.length!==0&&k&&(e.preventDefault(),k(t,r,!e.ctrlKey&&n))},[Mn,k,ge]),Gn=(0,U.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),ge||q(Ee,t??Mn)||!t&&!he||t&&q(Ee,t))return;let n=tt.current;t&&!n.has(t)&&Ze(new Set([t])),t&&(I.current=t);let r=t?n.has(t)?[...n]:[t]:[];it({x:e.clientX,y:e.clientY,paths:r,background:!t}),dt().then(Dt,()=>Dt(!1))},[he,Ee,Mn]),Kn=(0,U.useCallback)(()=>w?.(),[w]),qn=(e,t)=>{I.current=e,Ze(new Set([e])),t&&pt({path:e,value:v(e)}),Kn()},Jn=ot&&(0,Y.jsx)(Wa,{initialDirectory:Mn,initialName:ot.name,onCancel:()=>ct(null),onCompress:async e=>{let t=await xt(ot.paths,e);return t.cancelled?!0:!t.ok||!t.path?(Ie(t.error??F(`could_not_create_the_archive`)),!1):(qn(t.path,!1),!0)}}),Yn=async(e,t=!1)=>{let n=e.filter(e=>!q(Ee,e));if(n.length===0)return;let r=t;if(e.some(Jc)){let t=[];for(let n of e)if(!Jc(n))t.push(n);else{if(nt.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){Ie(F(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await ll(n))}catch(e){Ie(e instanceof Error?e.message:F(`the_file_could_not_be_copied`));return}}n=t,r=!1}await wt(n,r)&&(Dt(!0),E?.())},Xn=async e=>{if(!e||q(Ee,e))return;let t=await At(e);t.cancelled||(t.ok?(ke.current=t.created,Kn(),oe?.()):Ie(F(`nothing_on_the_clipboard_could_be_pasted_here`)))},Zn=async(e,t=!1)=>{if(!Mn)return;let n=e===null?await ht(Mn,t):await bt(Mn,e);!n.ok||n.path===null?Ie(n.error??F(`could_not_create_the_item`)):(I.current=n.path,Ze(new Set([n.path])),pt({path:n.path,value:v(n.path)}),Kn())},Qn=e=>{q(Ee,e.fullPath)||(Ze(new Set([e.fullPath])),I.current=e.fullPath,pt({path:e.fullPath,value:e.name}))},$n=(0,U.useCallback)(e=>pt(t=>t&&{...t,value:e}),[]),er=(0,U.useCallback)(()=>pt(null),[]),tr=(0,U.useCallback)(async()=>{let e=gt.current;if(pt(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=nt.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name||q(Ee,e.path))return;let r=await kt(e.path,t);r.ok?(Ln(),r.path&&T?.(e.path,r.path),Kn(),window.setTimeout(()=>Kn(),250)):Ie(r.error??F(`could_not_rename_the_entry`))},[Ee,Ln,T,Kn,F]),nr=async(e,t=!1)=>{let n=e.filter(e=>!q(Ee,e));if(n.length===0||(t||M)&&!await rr(n,t))return;let r=t,i=await St(n,r);if(!i.ok&&i.needsPermanent){if(!await rr(n,!0))return;r=!0,i=await St(n,!0)}if(!i.ok&&i.needsRunningConfirm){if(!await ir(n,r,i.running??[],!1))return;i=await St(n,r,!0)}if(!i.ok&&!i.needsRunningConfirm&&(i.running?.length??0)>0)await ir(n,r,i.running??[],!0);else if(i.ok)Ln(),Kn();else{if(i.cancelled){Kn();return}Ie(i.error??F(r?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},rr=(0,U.useCallback)((e,t)=>new Promise(n=>ut({paths:e,permanent:t,resolve:n})),[]),ir=(0,U.useCallback)((e,t,n,r)=>new Promise(i=>ut({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),ar=(0,U.useCallback)(e=>{ut(t=>(t?.resolve(e),null))},[]),or=(0,U.useCallback)(()=>Ve.current&&We.current!==null,[]),sr=(0,U.useCallback)(()=>or()?bn:Tn,[or,bn,Tn]),cr=(0,U.useCallback)(e=>{let t=or(),n=t?We.current:a.mode===`grid`?Ue.current:Ne.current;if(!n||!t&&a.mode===`list`&&(e===`left`||e===`right`))return;let r=sr();if(r.length===0)return;let i=I.current&&r.includes(I.current)?I.current:L.size===1?[...L][0]:null,o=[...n.querySelectorAll(`[data-path]`)],s=i?o.find(e=>e.dataset.path===i):void 0,c=i?r.indexOf(i):-1,l=e===`left`?-1:1,u;u=s?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:Kl(o,s.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):o[0]?.dataset.path??r[0],u&&(Ze(new Set([u])),I.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[sr,L,or,a.mode]);(0,U.useEffect)(()=>{if(!S||rt)return;let e=e=>{if(Zr(e.target))return;vt.current?.();let t=qr(e),n=[...L],r=n.length===1?V.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),cr(t.slice(5));else if(t===`home`||t===`end`){let n=sr();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];Ze(new Set([r])),I.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else J(x,`copy`,t)&&i(()=>{n.length>0&&Yn(n)}),!ge&&J(x,`duplicate`,t)&&i(()=>{n.length!==0&&Mn&&Qe(n,Mn,!1).then(e=>{e.ok&&(e.created.length>0&&Ze(new Set(e.created)),Kn())})}),J(x,`cut`,t)&&i(()=>{n.length>0&&Yn(n,!0)}),!ge&&J(x,`paste`,t)&&i(()=>void Xn(Mn)),!ge&&J(x,`delete`,t)&&i(()=>{n.length>0&&nr(n)}),!ge&&J(x,`deletePermanently`,t)&&i(()=>{n.length>0&&nr(n,!0)}),J(x,`selectAll`,t)&&i(()=>{kn(Be.current&&o&&_n.length>0?`previews`:`rows`)}),J(x,`invertSelection`,t)&&i(()=>{Ze(new Set(wn.filter(e=>!L.has(e)))),I.current=wn[0]??null}),!ge&&J(x,`rename`,t)&&r&&i(()=>void Qn(r)),J(x,`open`,t)&&r&&!q(Ee,r.fullPath)&&i(()=>{r.isDirectory?f(r.fullPath):p?.(r.fullPath)}),!ge&&J(x,`newFolder`,t)&&i(()=>void Zn(null)),!ge&&J(x,`terminal`,t)&&i(()=>void mt(Mn)),!ge&&J(x,`properties`,t)&&i(()=>void st(n.length>0?n:Mn?[Mn]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[wn,Ee,Yn,Zn,Mn,S,rt,f,p,sr,Xn,_n,ge,nr,Qn,V,L,x,o,cr]);let lr=lt?.running?(0,Y.jsx)(no,{confirmLabel:lt.permanent?F(`delete`):F(`move`),message:lt.blocked?F(`programs_are_using_target_close_them_and_try_again`,{programs:gu(lt.programs),target:lt.paths.length===1?F(`this_item`):F(`count_items`,{count:lt.paths.length})}):F(`programs_are_using_target_continue`,{programs:gu(lt.programs),target:lt.paths.length===1?F(`this_item`):F(`count_items`,{count:lt.paths.length})}),onCancel:()=>ar(!1),onConfirm:lt.blocked?void 0:()=>ar(!0),programs:lt.programs??[]}):lt?(0,Y.jsx)(He,{confirmLabel:lt.permanent?F(`delete`):F(`move`),danger:lt.permanent,message:lt.permanent?F(`permanently_delete_target_this_cannot_be_undone`,{target:lt.paths.length===1?F(`this_item`):F(`count_items`,{count:lt.paths.length})}):F(`move_target_to_the_recycle_bin`,{target:lt.paths.length===1?F(`this_item`):F(`count_items`,{count:lt.paths.length})}),onCancel:()=>ar(!1),onConfirm:()=>ar(!0),open:!0,title:lt.permanent?F(`delete_permanently`):F(`move_to_the_recycle_bin`)}):null,W=(0,U.useMemo)(()=>{if(!e||L.size===0)return null;let t=wn.find(e=>L.has(e));return t?V.find(e=>e.entry.fullPath===t)?.entry??null:null},[wn,e,V,L]),ur=(0,U.useMemo)(()=>{if(!e)return null;let t=e.entries.reduce((t,n)=>t+(n.isDirectory?e.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=e.entries.length;return{name:v(e.path)||e.path,path:e.path,isDirectory:!0,size:t,modified:0,fields:[{label:F(`type`),value:F(`folder`)},{label:F(`location`),value:e.parent??`—`},{label:F(`path`),value:e.path},{label:F(`size`),value:h(t)},{label:F(`items`),value:b(F,n,`k_1_item`,`count_items`)},{label:F(`modified`),value:`—`},{label:F(`created`),value:`—`},{label:F(`attributes`),value:`—`}]}},[e,F]),dr=(0,U.useMemo)(()=>{if(!W||!e)return null;let t=W.isDirectory?e.folderSizes[W.name]:void 0,n=e.tags[W.name]??[],r=W.name.lastIndexOf(`.`),i=r>0&&r<W.name.length-1?W.name.slice(r+1).toUpperCase():`—`;return{name:W.name,path:W.fullPath,isDirectory:W.isDirectory,size:W.size,modified:W.modified,created:W.created,fields:[{label:F(`type`),value:Ci(W.name,W.isDirectory,W.linkTarget,F)},...W.isDirectory&&e.repositories?.includes(W.name)?[{label:F(`git`),value:F(`git_repository`)}]:[],...W.isEncrypted?[{label:F(`encryption`),value:F(`password_required`)}]:[],{label:F(`extension`),value:W.isDirectory?`—`:i},{label:F(`location`),value:e.path},{label:F(`full_path`),value:W.fullPath},{label:F(`size`),value:W.isDirectory?t===void 0?`—`:h(t):h(W.size)},...W.isDirectory?[{label:F(`items`),value:`${e.counts[W.name]??`—`}`}]:[],{label:F(`modified`),value:d(W.modified),time:W.modified},{label:F(`created`),value:d(W.created),time:W.created},{label:F(`link_status`),value:W.linkTarget==null?W.linkCount>1?F(`hard_link`):`—`:W.linkValid?`ok`:F(`broken`)},...W.linkTarget?[{label:F(`target`),value:W.linkTarget}]:[],...W.linkCount>1?[{label:F(`links`),value:String(W.linkCount)}]:[],{label:F(`attributes`),value:[W.isHidden?F(`hidden`):``,W.isSystem?F(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:F(`tags`),value:n.join(`, `)}]:[]]}},[e,W,F]),fr=rt?.paths.length===1?rt.paths[0]:null,pr=fr?V.find(e=>e.entry.fullPath===fr)?.entry:void 0,mr=pr?{path:pr.fullPath,isDirectory:pr.isDirectory}:null,hr=(0,U.useMemo)(()=>{let e=new Map(V.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return(rt?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[rt,V]),gr=dr??ur,_r=(0,U.useRef)(ue);_r.current=ue,(0,U.useEffect)(()=>{_r.current?.(gr)},[ue,gr]);let vr=le&&gr&&(0,Y.jsx)(Co,{info:gr,onWidth:Tt,selectionNote:L.size>1?b(F,L.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:se,videoAutoplay:ce,width:yt});return r&&!e?(0,Y.jsx)(ld,{children:(0,Y.jsx)(dd,{children:r})}):!e&&!t?(0,Y.jsx)(ld,{children:(0,Y.jsx)(ud,{children:F(`nothing_selected`)})}):a.mode===`grid`?(0,Y.jsxs)(Mu,{onPointerDown:de,children:[(0,Y.jsxs)(Nu,{children:[(0,Y.jsxs)(Xo,{ref:Ue,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Ln()},onContextMenu:e=>Gn(e),onDragOver:Un,onDragStart:Hn,onDrop:Wn,onScroll:e=>{let t=e.currentTarget;pe?.(t),pn(t)},children:[_&&V.length>0&&(0,Y.jsxs)(ds,{children:[(0,Y.jsx)(ls,{$checked:!P&&En,$partial:!P&&Dn,"aria-label":F(En?`select_none`:`select_all`),disabled:P,onClick:e=>{e.stopPropagation(),An()},title:F(En?`select_none`:`select_all`),type:`button`,children:En?(0,Y.jsx)(It,{size:10}):Dn?(0,Y.jsx)(us,{}):null}),(0,Y.jsx)(`span`,{children:F(En?`select_none`:`select_all`)})]}),t&&!e?(0,Y.jsx)(ts,{$size:a.gridSize,children:(0,Y.jsx)(xu,{size:a.gridSize})}):(0,Y.jsxs)(`div`,{ref:on,children:[(0,Y.jsx)(Lu,{"aria-hidden":`true`,style:{height:un.top}}),(0,Y.jsx)(Cu,{busyPaths:Ee,counts:e?.counts,currentPath:Pt?i.currentPath:null,groups:un.parts,gridSize:a.gridSize,innerRef:Oe,onContextMenu:Gn,onOpen:f,onOpenFile:p,onRenameCancel:er,onRenameChange:$n,onRenameCommit:tr,onSelect:Pn,onToggle:In,onTogglePaths:P?void 0:jn,openOnSingleClick:y,renaming:ft,searching:Pt,selected:L,showCheckboxes:_,showTarget:z}),(0,Y.jsx)(Lu,{"aria-hidden":`true`,style:{height:Math.max(0,un.total-un.top-un.height)}})]}),!t&&e&&V.length===0&&(0,Y.jsx)(cd,{children:(0,Y.jsx)(ud,{children:r??(Pt&&i.mode===`hide`?F(`no_entries_match_the_search`):F(`this_folder_is_empty`))})}),me]}),rt&&(0,Y.jsx)(Oa,{canPaste:Et,directory:Mn,platform:ee,allowCompression:!0,menu:rt,onAddToTray:A,onAddFavorite:te,onRemoveFavorite:ne,favoritePaths:re,onExtractArchive:ie,onOpenAsArchive:ae,onAddToStartMenu:j,onArchiveCreated:qn,gitEntries:e?.git?.entries,onGitChanged:Kn,onClose:Rn,onCompressTo:(e,t)=>ct({paths:e,name:t}),onCopy:Yn,onCreateFile:e=>void Zn(e),onCreateFolder:e=>void Zn(null,e),onDelete:nr,onOpen:f,onOpenFile:p,onPaste:Xn,onRefresh:Kn,onRename:e=>{let t=V.find(t=>t.entry.fullPath===e)?.entry;t&&Qn(t)},shortcuts:x,target:mr,targets:hr}),Jn,lr]}),vr]}):(0,Y.jsxs)(Mu,{onPointerDown:de,children:[(0,Y.jsxs)(Nu,{children:[(0,Y.jsxs)(Pu,{onScroll:e=>{Ne.current&&Ne.current.scrollLeft!==e.currentTarget.scrollLeft&&(Ne.current.scrollLeft=e.currentTarget.scrollLeft)},ref:Me,style:{gridTemplateColumns:Rt},children:[(0,Y.jsxs)(Ou,{ref:Bt,children:[_&&(0,Y.jsx)(ls,{$checked:!P&&En,$partial:!P&&Dn,"aria-label":F(En?`select_none`:`select_all`),disabled:P,onClick:e=>{e.stopPropagation(),An()},title:F(En?`select_none`:`select_all`),type:`button`,children:En?(0,Y.jsx)(It,{size:10}):Dn?(0,Y.jsx)(us,{}):null}),(0,Y.jsxs)(Fu,{onClick:()=>l(`name`),type:`button`,children:[F(`name`),Gl(a,`name`)]}),(0,Y.jsx)(Au,{"aria-label":F(`resize_column`),onDoubleClick:()=>Ft[0]&&Wt(Ft[0].id),onPointerDown:Ht,role:`separator`})]}),Ft.map((e,t)=>(0,Y.jsxs)(ku,{children:[(0,Y.jsxs)(Fu,{onClick:()=>l(e.id),type:`button`,children:[F(e.label),Gl(a,e.id)]}),t<Ft.length-1&&(0,Y.jsx)(Au,{"aria-label":F(`resize_column`),onDoubleClick:()=>Wt(e.id),onPointerDown:e=>Ut(e,t),role:`separator`})]},e.id))]}),(0,Y.jsxs)(Iu,{onClick:e=>{e.target===e.currentTarget&&Ln()},onContextMenu:e=>Gn(e),onDragOver:Un,onDragStart:Hn,onDrop:Wn,onScroll:e=>{let t=e.currentTarget;Me.current&&Me.current.scrollLeft!==t.scrollLeft&&(Me.current.scrollLeft=t.scrollLeft),Fe.current=t,Pe.current===0&&(Pe.current=requestAnimationFrame(()=>{Pe.current=0;let e=Fe.current;e&&Re(t=>t.top===e.scrollTop&&t.height===e.clientHeight?t:{top:e.scrollTop,height:e.clientHeight})}))},ref:Ne,children:[t&&!e?(0,Y.jsx)(yu,{template:Rt,columns:Ft.length}):(0,Y.jsxs)(Y.Fragment,{children:[Xt>0&&(0,Y.jsx)(`div`,{style:{height:Xt*Jt}}),$t.map(t=>{let n=t.entry.fullPath;return(0,Y.jsx)(Tu,{busy:q(Ee,n),current:Pt&&n===i.currentPath,dim:Pt&&t.ranges===null,height:Jt,iconSize:a.iconSize,innerRef:Oe,folderSizes:e.folderSizes,counts:e.counts,tagColors:e.tagColors,onContextMenu:Gn,onOpen:zn,onRenameCancel:er,onRenameChange:$n,onRenameCommit:tr,onSelect:Pn,onTagEdit:Bn,onToggle:In,openOnSingleClick:y,renaming:ft?.path===n?{value:ft.value}:null,row:t,selected:L.has(n),showCheckboxes:_,showTarget:z,template:Rt,visible:Ft},n)}),en>0&&Array.from({length:en},(e,t)=>(0,Y.jsx)(bu,{height:Jt},`pending-${t}`)),Zt<Yt&&(0,Y.jsx)(`div`,{style:{height:(Yt-Zt)*Jt}})]}),!t&&e&&V.length===0&&(0,Y.jsx)(ld,{children:(0,Y.jsx)(ud,{children:r??(Pt&&i.mode===`hide`?F(`no_entries_match_the_search`):F(`this_folder_is_empty`))})})]}),o&&hn.length>0&&(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(Ko,{onDoubleClick:Nt,onPointerDown:R,onPointerMove:jt,onPointerUp:Mt,title:F(`drag_to_resize_double_click_to_reset`)}),(0,Y.jsxs)(qo,{onPointerEnter:()=>{Be.current=!0},onPointerLeave:()=>{Be.current=!1},style:{height:qe},children:[(0,Y.jsxs)(Jo,{children:[_&&!P&&_n.length>0&&(0,Y.jsx)(ls,{$checked:Sn,$partial:Cn,"aria-label":F(Sn?`select_none`:`select_all`),disabled:P,onClick:e=>{e.stopPropagation(),Sn?(Ae.current=null,jn(_n,!1)):kn(`previews`)},title:F(Sn?`select_none`:`select_all`),type:`button`,children:Sn?(0,Y.jsx)(It,{size:10}):Cn?(0,Y.jsx)(us,{}):null}),F(`preview`),(0,Y.jsx)(Yo,{children:gn>Ye?`${vn.length} / ${gn}`:gn})]}),(0,Y.jsx)(Xo,{ref:We,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Ln()},onContextMenu:e=>Gn(e),onScroll:e=>{let t=e.currentTarget;t.scrollLeft+t.clientWidth<t.scrollWidth-480||Xe(e=>e<gn?Math.min(gn,e+Ml):e)},children:(0,Y.jsx)(Cu,{busyPaths:Ee,counts:e?.counts,currentPath:Pt?i.currentPath:null,groups:yn,gridSize:a.gridSize,onContextMenu:Gn,onOpen:f,onOpenFile:p,onSelect:Fn,onToggle:In,onTogglePaths:P?void 0:jn,openOnSingleClick:y,searching:Pt,selected:L,showCheckboxes:_,showTarget:z})})]})]}),Ge&&e&&(0,Y.jsx)(uc,{allTags:e.allTags,colors:e.tagColors,onChange:(e,t)=>u?.(Ge.entry.name,e,t),onClose:()=>Ke(null),tags:e.tags[Ge.entry.name]??[],x:Ge.x,y:Ge.y}),rt&&(0,Y.jsx)(Oa,{canPaste:Et,directory:Mn,platform:ee,allowCompression:!0,menu:rt,onAddToTray:A,onAddFavorite:te,onRemoveFavorite:ne,favoritePaths:re,onExtractArchive:ie,onOpenAsArchive:ae,onAddToStartMenu:j,onArchiveCreated:qn,gitEntries:e?.git?.entries,onGitChanged:Kn,onClose:Rn,onCompressTo:(e,t)=>ct({paths:e,name:t}),onCopy:Yn,onCreateFile:e=>void Zn(e),onCreateFolder:e=>void Zn(null,e),onDelete:nr,onOpen:f,onOpenExternally:g,onOpenFile:p,onSelectEntry:m,onPaste:Xn,onRefresh:Kn,onRename:e=>{let t=V.find(t=>t.entry.fullPath===e)?.entry;t&&Qn(t)},shortcuts:x,target:mr,targets:hr}),Jn,lr]}),vr]})}function Gl(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function Kl(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}var ql=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function Jl(e,t,n,r){switch(t.sort){case`type`:return Ci(e.name,e.isDirectory,e.linkTarget,r);case`size`:return e.isDirectory?n.folderSizes[e.name]??0:e.size;case`modified`:return e.modified;case`created`:return e.created;case`items`:return e.isDirectory?n.counts[e.name]??-1:-1;case`linkCount`:return e.linkCount>1?e.linkCount:0;case`linkStatus`:return e.linkTarget==null?e.linkCount>1?2:3:+!e.linkValid;case`tags`:return(n.tags[e.name]??[]).join(`, `);default:return e.name}}function Yl(e,t){return e(t===`move`?`moving`:`deleting`)}function Xl(e,t){if(t===`move`)return e(`this_item_is_being_moved_and_cannot_be_used`);let n=e(t===`recycle`?`moving_to_the_recycle_bin`:`deleting_permanently`);return`${e(`this_item_is_being_deleted_and_cannot_be_used`)} ${n}`}function Zl(e,t,n){return(r,i)=>{if(r.entry.isDirectory!==i.entry.isDirectory)return r.entry.isDirectory?-1:1;let a=Jl(r.entry,e,t,n),o=Jl(i.entry,e,t,n),s=typeof a==`number`&&typeof o==`number`?a-o:ql.compare(String(a),String(o));return e.sortDescending?-s:s}}function Ql(e,t,n,r){let i=new Map(e.map(e=>[e,Jl(e.entry,t,n,r)]));return[...e].sort((e,n)=>{if(e.entry.isDirectory!==n.entry.isDirectory)return e.entry.isDirectory?-1:1;let r=i.get(e),a=i.get(n),o=typeof r==`number`&&typeof a==`number`?r-a:ql.compare(String(r),String(a));return t.sortDescending?-o:o})}function $l(e,t,n){if(t.length===0)return e;let r=[...t].sort(n),i=[...e];for(let e of r){let t=0,r=i.length;for(;t<r;){let a=t+r>>>1;n(i[a],e)<=0?t=a+1:r=a}i.splice(t,0,e)}return i}var eu=ci.map(({kind:e,label:t})=>({id:e,label:t,match:t=>!t.entry.isDirectory&&ui(t.entry.name)===e})),tu=[{id:`folders`,label:`folders`,match:e=>e.entry.isDirectory},...eu.filter(e=>e.id===`image`||e.id===`video`),{id:`files`,label:`other_files`,match:()=>!0}];function nu(e,t){let n=t.map(e=>({id:e.id,label:e.label,rows:[]}));for(let r of e){let e=t.findIndex(e=>e.match(r));e>=0&&n[e].rows.push(r)}return n.filter(e=>e.rows.length>0)}function ru(e,t,n,r,i){switch(e){case`type`:return Ci(t.name,t.isDirectory,t.linkTarget,i);case`size`:return _u(t,n);case`modified`:return d(t.modified);case`created`:return d(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function iu(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function au(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(iu(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function ou(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function su(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function cu(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(iu(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${su(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${su(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function lu(e,t){return`${e(`git_changes_inside`)}\n${cu(e,t)}`}function uu({name:e,ranges:t}){if(!t||t.length===0)return(0,Y.jsx)(Y.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,Y.jsx)(sd,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,Y.jsx)(Y.Fragment,{children:n})}var du=new WeakMap,fu=new Map;function pu(e){let t=fu.get(e);return t||(t=new IntersectionObserver(e=>{for(let n of e){if(!n.isIntersecting)continue;let e=du.get(n.target);du.delete(n.target),t?.unobserve(n.target),e?.()}},{rootMargin:e}),fu.set(e,t)),t}function mu(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.rows.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function hu(e,t,n){let r=pu(n);return du.set(e,t),r.observe(e),()=>{du.delete(e),r.unobserve(e)}}function gu(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function _u(e,t){if(!e.isDirectory)return h(e.size);let n=t[e.name];return n===void 0?`—`:h(n)}function vu({entry:e,size:t=18}){let n=O(),r=(0,U.useRef)(null),[i,a]=(0,U.useState)(!1);(0,U.useEffect)(()=>{if(i)return;let e=r.current;if(e){if(!(`IntersectionObserver`in window))a(!0);else return hu(e,()=>a(!0),`250px`)}},[i]);let o=Ve(i?e.fullPath:null,e.isDirectory,t>32),s=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,c=F(s);return(0,Y.jsxs)(Eu,{$size:t,ref:r,children:[e.iconSource?.startsWith(`icon:`)?(0,Y.jsx)(xi,{name:e.iconSource.slice(5),size:t}):c?(0,Y.jsx)(`img`,{alt:``,height:t,src:c,width:t}):o?(0,Y.jsx)(`img`,{alt:``,height:t,src:o,width:t}):e.isDirectory?(0,Y.jsx)(B,{size:t}):(0,Y.jsx)(xi,{name:bi(e.name),size:t}),e.isEncrypted&&(0,Y.jsx)(Du,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,Y.jsx)(Fn,{size:Math.max(8,Math.round(t*.52))})})]})}function yu({template:e,columns:t}){return(0,Y.jsx)(Y.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,Y.jsxs)(Ru,{style:{gridTemplateColumns:e},children:[(0,Y.jsxs)(Hu,{children:[(0,Y.jsx)(Bu,{style:{flexShrink:0,height:18,width:18}}),(0,Y.jsx)(Bu,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,Y.jsx)(Bu,{style:{width:t%2==0?44:92}},t))]},r))})}function bu({height:e}){return(0,Y.jsxs)(zu,{style:{height:e},children:[(0,Y.jsx)(Bu,{style:{flexShrink:0,height:18,width:18}}),(0,Y.jsx)(Bu,{style:{width:`34%`}})]})}function xu({size:e}){return(0,Y.jsx)(Y.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,Y.jsxs)(ns,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,Y.jsx)(rs,{children:(0,Y.jsx)(Bu,{style:{height:e,width:e}})}),(0,Y.jsx)(as,{children:(0,Y.jsx)(Bu,{style:{height:9,width:`${t}%`}})})]},n))})}var Su=(0,U.memo)(function({row:e,busy:t,current:n,dim:r,iconSize:i,itemCount:a,showTarget:o,innerRef:s,selected:c,showCheckboxes:l,openOnSingleClick:u,renaming:d,onRenameChange:f,onRenameCommit:p,onRenameCancel:m,onSelect:g,onToggle:_,onContextMenu:v,onOpen:y,onOpenFile:b}){let x=O(),S=hi(),C=!e.entry.isDirectory&&di(e.entry.name),w=(0,U.useRef)(null),[T,E]=(0,U.useState)(!1);(0,U.useEffect)(()=>{if(!C||T)return;let e=w.current;if(e){if(!(`IntersectionObserver`in window))E(!0);else return hu(e,()=>E(!0),`400px`)}},[C,T]);let D=De(C&&T?e.entry.fullPath:null,192,e.entry.modified),[k,A]=(0,U.useState)(!1),ee=C&&D!==null&&!k,te=e.entry.fullPath,ne=n=>{t||(e.entry.isDirectory?y(te,Kr(n)):b?.(te,Kr(n)))};return(0,Y.jsxs)(ns,{$busy:t!==null,$current:n,$dim:r,$image:ee,$selected:c,onClick:e=>{g(e,te),u&&ne(e)},onContextMenu:e=>v(e,te),onDoubleClick:e=>{u||ne(e)},ref:e=>{w.current=e,n&&s&&(s.current=e)},title:e.entry.name,"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":te,draggable:!d&&!t,children:[l&&(0,Y.jsx)(ju,{$checked:c,onClick:e=>{e.stopPropagation(),_(te)},onDoubleClick:e=>e.stopPropagation(),title:x(c?`deselect`:`select`),type:`button`,children:c&&(0,Y.jsx)(It,{size:10})}),(0,Y.jsxs)(rs,{children:[ee?(0,Y.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>A(!0),src:D}):(0,Y.jsx)(is,{children:e.place&&S.useIcons?(0,Y.jsx)(xs,{place:e.place,size:i}):(0,Y.jsx)(vu,{entry:e.entry,size:i})}),e.git&&(0,Y.jsx)(Yu,{code:e.git,mark:!0,title:e.entry.isDirectory?lu(x,e.git):cu(x,e.git)}),e.repository&&(0,Y.jsx)(Gu,{title:x(`git_repository`),children:(0,Y.jsx)(en,{size:9})})]}),(0,Y.jsxs)(as,{children:[d?(0,Y.jsx)(wu,{onCancel:()=>m?.(),onChange:e=>f?.(e),onCommit:()=>p?.(),value:d.value}):(0,Y.jsx)(os,{$broken:e.entry.linkValid===!1,children:(0,Y.jsx)(uu,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,Y.jsxs)(ua,{tone:`amber`,title:x(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,Y.jsx)(Fn,{size:9}),x(`encrypted`)]}),t&&(0,Y.jsxs)(ua,{gap:4,tone:`danger`,title:Xl(x,t),children:[(0,Y.jsx)(Wu,{}),Yl(x,t)]}),e.cut&&(0,Y.jsxs)($u,{tone:`accent`,title:x(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,Y.jsx)(Wt,{size:9}),x(`cut`)]}),(0,Y.jsx)(ss,{children:e.entry.isDirectory?a===void 0?Ci(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,x):x(`type_count_items`,{type:Ci(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,x),count:a}):x(`type_size`,{type:Ci(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,x),size:h(e.entry.size)})}),o&&e.entry.linkTarget&&(0,Y.jsxs)(td,{$block:!0,$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,Y.jsx)(qn,{size:9}),(0,Y.jsx)(`span`,{children:e.entry.linkTarget})]})]})]})});function Cu({busyPaths:e,groups:t,gridSize:n,counts:r,showTarget:i,searching:a,currentPath:o,innerRef:s,selected:c,showCheckboxes:l,openOnSingleClick:u,renaming:d,onSelect:f,onToggle:p,onTogglePaths:m,onContextMenu:h,onOpen:g,onOpenFile:_,onRenameChange:v,onRenameCommit:y,onRenameCancel:b}){let x=O();return(0,Y.jsx)(Y.Fragment,{children:t.map(t=>{let S=t.rows.map(e=>e.entry.fullPath),C=S.filter(e=>c.has(e)).length,w=S.length>0&&C===S.length,T=C>0&&!w,E=t.total!==void 0&&t.rows.length<t.total;return(0,Y.jsxs)(Zo,{children:[t.headerShown!==!1&&(0,Y.jsxs)(Qo,{children:[l&&m&&!E&&S.length>0&&(0,Y.jsx)(ls,{$checked:w,$partial:T,"aria-label":x(w?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),m(S,!w)},title:x(w?`select_none`:`select_all`),type:`button`,children:w?(0,Y.jsx)(It,{size:10}):T?(0,Y.jsx)(us,{}):null}),x(t.label),(0,Y.jsx)($o,{children:t.total??t.rows.length}),(0,Y.jsx)(es,{})]}),(0,Y.jsx)(ts,{$size:n,children:t.rows.map(t=>(0,Y.jsx)(Su,{busy:q(e,t.entry.fullPath),current:a&&t.entry.fullPath===o,dim:a&&t.ranges===null,iconSize:cs(n),innerRef:s,itemCount:r?.[t.entry.name],onContextMenu:h,onOpen:g,onOpenFile:_,onSelect:f,onToggle:p,openOnSingleClick:u,onRenameCancel:b,onRenameChange:v,onRenameCommit:y,renaming:d?.path===t.entry.fullPath?d:null,row:t,selected:c.has(t.entry.fullPath),showCheckboxes:l,showTarget:i},t.entry.fullPath))})]},t.id)})})}function wu({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,U.useRef)(null);return(0,U.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,Y.jsx)(ed,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var Tu=(0,U.memo)(function({row:e,busy:t,current:n,dim:r,selected:i,showCheckboxes:a,showTarget:o,openOnSingleClick:s,iconSize:c,height:l,template:u,visible:d,folderSizes:f,counts:p,tagColors:m,innerRef:h,renaming:g,onSelect:_,onToggle:v,onContextMenu:y,onOpen:b,onTagEdit:x,onRenameChange:S,onRenameCommit:C,onRenameCancel:w}){let T=O(),E=hi(),D=e.entry.fullPath;return(0,Y.jsxs)(Vu,{$busy:t!==null,$current:n,$dim:r,$height:l,$hidden:e.entry.isHidden,$selected:i,onClick:n=>{_(n,D),s&&!t&&b(e.entry,n)},onContextMenu:e=>y(e,D),onDoubleClick:n=>{!s&&!t&&b(e.entry,n)},ref:n?h:void 0,style:{gridTemplateColumns:u},"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":D,draggable:!g&&!t,children:[(0,Y.jsxs)(Hu,{children:[a&&(0,Y.jsx)(fs,{$checked:i,onClick:e=>{e.stopPropagation(),v(D)},onDoubleClick:e=>e.stopPropagation(),title:T(i?`deselect`:`select`),type:`button`,children:i&&(0,Y.jsx)(It,{size:10})}),e.place&&E.useIcons?(0,Y.jsx)(Eu,{children:(0,Y.jsx)(xs,{place:e.place,size:c})}):(0,Y.jsx)(vu,{entry:e.entry,size:c}),g?(0,Y.jsx)(wu,{onCancel:w,onChange:S,onCommit:C,value:g.value}):(0,Y.jsx)(Uu,{$broken:e.entry.linkValid===!1,title:e.entry.name,children:(0,Y.jsx)(uu,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,Y.jsxs)(ua,{tone:`amber`,title:T(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,Y.jsx)(Fn,{size:9}),T(`encrypted`)]}),t&&(0,Y.jsxs)(ua,{gap:4,tone:`danger`,title:Xl(T,t),children:[(0,Y.jsx)(Wu,{}),Yl(T,t)]}),e.git&&(0,Y.jsx)(Yu,{code:e.git,title:e.entry.isDirectory?lu(T,e.git):cu(T,e.git)}),e.repository&&(0,Y.jsxs)(ua,{tone:`violet`,title:T(`git_repository`),children:[(0,Y.jsx)(en,{size:9}),T(`git`)]}),e.cut&&(0,Y.jsxs)($u,{tone:`accent`,title:T(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,Y.jsx)(Wt,{size:9}),T(`cut`)]}),o&&e.entry.linkTarget&&(0,Y.jsxs)(td,{$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,Y.jsx)(qn,{size:9}),(0,Y.jsx)(`span`,{children:e.entry.linkTarget})]})]}),d.map(t=>(0,Y.jsx)(nd,{children:t.id===`tags`?(0,Y.jsx)(rd,{onClick:t=>{t.stopPropagation(),x(e.entry,t.clientX,t.clientY)},title:T(`edit_tags`),type:`button`,children:e.tags.length>0?e.tags.map(e=>{let t=m?.[e]??`#64748b`;return(0,Y.jsx)(id,{$color:t,$ink:lc(t),children:e},e)}):(0,Y.jsx)(ad,{children:`+`})}):t.id===`linkStatus`&&e.entry.linkValid===!1?(0,Y.jsx)(od,{children:T(`broken`)}):t.id===`modified`?(0,Y.jsx)(Z,{value:e.entry.modified}):t.id===`created`?(0,Y.jsx)(Z,{value:e.entry.created}):ru(t.id,e.entry,f,p,T)},t.id))]})}),Eu=C.span`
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
`,Du=C.span`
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
`,Ou=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,ku=C.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,Au=C.span`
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
`,ju=C(fs)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,Mu=C.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Nu=C.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,Pu=C.div`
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
`,Fu=C.button`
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
`,Iu=C.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,Lu=C.div`
    flex: none;
`,Ru=C.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,zu=C.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,Bu=C.span`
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
`,Vu=C.div`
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
`,Hu=C.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,Uu=C.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`;function Wu(){return(0,Y.jsx)(ia,{duration:700,head:`#f87171`,size:7,track:`rgba(248, 113, 113, 0.3)`,width:1.5})}var Gu=C.span`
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
`;function Ku(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function qu(e){return`color-mix(in srgb, ${Ku(e)} 62%, var(--text-primary))`}function Ju(e,t){return`color-mix(in srgb, ${Ku(e)} ${t}%, transparent)`}function Yu({code:e,title:t,mark:n=!1}){let r=n?Qu:Zu;return(0,Y.jsx)(Xu,{$mark:n,title:t,children:au(e).map(t=>(0,Y.jsx)(r,{$tone:ou(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var Xu=C.span`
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
`,Zu=C.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Ju(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>Ju(e,12)};
    color: ${({$tone:e})=>qu(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,Qu=C.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Ju(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>Ju(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>qu(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,$u=C(ua)`
    opacity: 0.85;
`,ed=C.input`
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
`,td=C.span`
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
`,nd=C.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,rd=C.button`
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
`,id=C.span`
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
`,ad=C.span`
    color: var(--text-muted);
    font-size: 11px;
`,od=C.span`
    color: #fca5a5;
`,sd=C.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,cd=C.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,ld=C.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,ud=C.p`
    font-size: 13px;
    color: var(--text-muted);
`,dd=C.p`
    max-width: 620px;
    font-family: var(--font-mono);
    font-size: 12px;
    color: #fca5a5;
    text-align: center;
    word-break: break-word;
`,fd=C.button`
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
`,pd=C.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: ${({$width:e})=>e};
    max-height: ${({$maxHeight:e})=>e};
    overflow: hidden;
    ${Kn}
    ${Vn}
`,md=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-shrink: 0;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,hd=C.span`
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
`,gd=C.button`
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
`,_d=C.div`
    display: flex;
    flex-direction: column;
    gap: ${({$gap:e})=>e??`0`};
    min-height: 0;
    overflow-y: auto;
    padding: ${({$padding:e})=>e??`0`};
`,vd=50,yd=160;function bd({git:e}){let t=O(),n=(0,U.useRef)(null),r=(0,U.useRef)(null),i=(0,U.useRef)(0),a=(0,U.useRef)(!1),[o,s]=(0,U.useState)(!1),[c,l]=(0,U.useState)(null),[u,d]=(0,U.useState)([]),[f,p]=(0,U.useState)(!1),[m,h]=(0,U.useState)(!1),[g,_]=(0,U.useState)(null),v=xd(e),y=e.detached?t(`git_detached`):e.branch||t(`git`),x=(0,U.useCallback)(async(e,n,r)=>{if(!r&&a.current)return;a.current=!0;let o=++i.current;h(!0),_(null);try{let t=await Wi(e,n,vd);if(o!==i.current)return;d(e=>r?t.commits:[...e,...t.commits]),p(t.hasMore)}catch(e){o===i.current&&_(e instanceof Error?e.message:t(`git_log_failed`))}finally{o===i.current&&(a.current=!1,h(!1))}},[t]),S=()=>{let t=n.current?.getBoundingClientRect();t&&(l({right:window.innerWidth-t.right,bottom:window.innerHeight-t.top+8}),s(!0),d([]),p(!1),a.current=!1,x(e.root,0,!0))},C=(0,U.useCallback)(()=>s(!1),[]),w=(0,U.useCallback)(()=>{f&&!a.current&&x(e.root,u.length,!1)},[u.length,e.root,f,x]);ta(n,C,{enabled:o,escape:!0,keep:[`[data-git-panel]`],resize:!0}),(0,U.useEffect)(()=>{s(!1)},[e.root]),(0,U.useEffect)(()=>{let e=r.current;o&&e&&f&&!m&&e.scrollHeight<=e.clientHeight+4&&w()},[o,u.length,f,m,w]);let T=v===`pending`?[e.ahead>0?t(`git_ahead`,{count:e.ahead}):``,e.behind>0?t(`git_behind`,{count:e.behind}):``].filter(Boolean).join(` · `):t(v===`synced`?`git_synced`:`git_no_upstream`);return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsxs)(Od,{$open:o,$state:v,"aria-expanded":o,"data-git-chip":!0,onClick:()=>o?C():S(),ref:n,title:[y,T,e.changed>0?b(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`):``,e.root].filter(Boolean).join(`
`),type:`button`,children:[(0,Y.jsx)(en,{size:11}),(0,Y.jsx)(kd,{children:y}),v===`synced`&&(0,Y.jsx)(jd,{$state:`synced`,title:t(`git_synced`),children:(0,Y.jsx)(It,{size:9})}),v===`pending`&&(0,Y.jsxs)(Y.Fragment,{children:[e.ahead>0&&(0,Y.jsxs)(jd,{$state:`pending`,children:[`↑`,e.ahead]}),e.behind>0&&(0,Y.jsxs)(jd,{$state:`pending`,children:[`↓`,e.behind]})]}),v===`local`&&(0,Y.jsx)(Ad,{title:t(`git_no_upstream`)}),e.changed>0&&(0,Y.jsx)(Md,{children:e.changed})]}),o&&c&&(0,ea.createPortal)((0,Y.jsxs)(Nd,{$bottom:c.bottom,$maxHeight:`min(540px, calc(100vh - 96px))`,$right:c.right,$width:`min(440px, calc(100vw - 32px))`,"aria-label":t(`git`),"data-git-panel":!0,role:`dialog`,children:[(0,Y.jsxs)(Pd,{children:[(0,Y.jsxs)(hd,{children:[(0,Y.jsx)(en,{size:12}),t(`git`)]}),(0,Y.jsx)(gd,{"aria-label":t(`close`),onClick:C,title:t(`close`),type:`button`,children:(0,Y.jsx)(Bt,{size:10})})]}),(0,Y.jsx)(Fd,{title:e.root,children:e.root}),(0,Y.jsxs)(Id,{children:[(0,Y.jsxs)(Ld,{title:y,children:[(0,Y.jsx)(en,{size:10}),y]}),e.upstream&&(0,Y.jsxs)(Rd,{children:[`→ `,e.upstream]}),(0,Y.jsxs)(zd,{$state:v,children:[v===`synced`&&(0,Y.jsx)(It,{size:9}),T]})]}),e.changed>0&&(0,Y.jsxs)(Bd,{children:[(0,Y.jsx)(Vd,{}),b(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`)]}),(0,Y.jsxs)(Hd,{children:[t(`commits`),u.length>0&&(0,Y.jsxs)(Ud,{children:[u.length,f?`+`:``]})]}),(0,Y.jsxs)(Wd,{onScroll:e=>{let t=e.currentTarget;t.scrollTop+t.clientHeight>=t.scrollHeight-yd&&w()},ref:r,children:[u.length===0&&!g&&(0,Y.jsx)(ef,{children:t(m?`git_loading_commits`:`no_commits_yet`)}),u.map(e=>(0,Y.jsx)(Cd,{commit:e},e.hash)),m&&u.length>0&&(0,Y.jsx)(rf,{children:t(`git_loading_commits`)}),g&&(0,Y.jsxs)(tf,{children:[(0,Y.jsx)(`span`,{children:g}),(0,Y.jsx)(nf,{onClick:()=>void x(e.root,u.length,u.length===0),type:`button`,children:t(`refresh`)})]})]})]}),document.body)]})}function xd(e){return e.upstream?e.ahead>0||e.behind>0?`pending`:`synced`:`local`}function Sd(e){return(e.refs??``).split(`,`).map(e=>e.trim()).filter(Boolean)}function Cd({commit:e}){let t=Sd(e),n=t.slice(0,2);return(0,Y.jsxs)(Gd,{children:[(0,Y.jsxs)(Kd,{children:[(0,Y.jsx)(qd,{title:e.hash,children:e.short}),(0,Y.jsx)(Jd,{title:e.subject,children:e.subject})]}),(0,Y.jsxs)(Yd,{children:[(0,Y.jsx)(`span`,{children:e.author}),(0,Y.jsx)(Xd,{children:`·`}),(0,Y.jsx)(Z,{value:Date.parse(e.date)}),n.length>0&&(0,Y.jsxs)(Zd,{children:[n.map(e=>(0,Y.jsx)(Qd,{title:e,children:e},e)),t.length>n.length&&(0,Y.jsxs)($d,{children:[`+`,t.length-n.length]})]})]})]})}function wd(e){return`color-mix(in srgb, ${e} 62%, var(--text-primary))`}function Td(e,t){return`color-mix(in srgb, ${e} ${t}%, transparent)`}var Ed=`#58c982`,Dd=`#e7b341`,Od=C.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: 280px;
    padding: 1px 8px;
    border: 1px solid ${({$state:e})=>e===`synced`?Td(Ed,50):Td(Dd,55)};
    border-radius: 999px;
    background: ${({$state:e})=>e===`synced`?Td(Ed,10):Td(Dd,12)};
    color: var(--text-secondary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    svg {
        flex-shrink: 0;
        color: ${({$state:e})=>wd(e===`synced`?Ed:Dd)};
    }

    &:hover {
        border-color: ${({$state:e})=>e===`synced`?Td(Ed,70):Td(Dd,75)};
        color: var(--text-primary);
    }

    ${({$open:e})=>e&&`background: rgba(var(--accent-rgb), 0.16); border-color: var(--border-color-focus);`}
`,kd=C.span`
    overflow: hidden;
    max-width: 170px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ad=C.span`
    width: 5px;
    height: 5px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${wd(Dd)};
`,jd=C.span`
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    color: ${({$state:e})=>wd(e===`synced`?Ed:Dd)};
`,Md=C.span`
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
`,Nd=C(pd)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
    font-family: var(--font-sans);
`,Pd=C(md)`
    gap: 10px;
    padding: 10px 12px;
`,Fd=C.div`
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
`,Id=C.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
    flex-shrink: 0;
    padding: 8px 12px;
    border-bottom: 1px solid var(--border-color);
`,Ld=C.span`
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
`,Rd=C.span`
    overflow: hidden;
    max-width: 150px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,zd=C.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-left: auto;
    padding: 1px 8px;
    border-radius: 999px;
    border: 1px solid ${({$state:e})=>e===`synced`?Td(Ed,50):Td(Dd,55)};
    background: ${({$state:e})=>e===`synced`?Td(Ed,10):Td(Dd,12)};
    color: ${({$state:e})=>wd(e===`synced`?Ed:Dd)};
    font-size: 9.5px;
    font-weight: 600;
    white-space: nowrap;

    svg {
        flex-shrink: 0;
    }
`,Bd=C.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    padding: 6px 12px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-size: 10px;
`,Vd=C.span`
    width: 6px;
    height: 6px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);
`,Hd=C.div`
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
`,Ud=C.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--bg-rgb), 0.55);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8.5px;
    letter-spacing: 0;
`,Wd=C(_d)`
    flex: 1;
    padding: 0 6px;
`,Gd=C.div`
    padding: 6px 7px;
    border-radius: var(--radius-sm);
    transition: background 120ms ease;

    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,Kd=C.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,qd=C.span`
    flex-shrink: 0;
    padding: 0 4px;
    border: 1px solid rgba(var(--accent-rgb), 0.22);
    border-radius: 3px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    line-height: 15px;
`,Jd=C.span`
    overflow: hidden;
    min-width: 0;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Yd=C.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 3px;
    min-width: 0;
    color: var(--text-muted);
    font-size: 9.5px;
    white-space: nowrap;
`,Xd=C.span`
    opacity: 0.6;
`,Zd=C.span`
    display: inline-flex;
    gap: 4px;
    overflow: hidden;
    margin-left: auto;
`,Qd=C.span`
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
`,$d=C.span`
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
`,ef=C.p`
    margin: 0;
    padding: 22px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,tf=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 14px 12px;
    color: #f07171;
    font-size: 10.5px;
`,nf=C.button`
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
`,rf=C.div`
    padding: 9px 8px 12px;
    color: var(--text-muted);
    font-size: 9.5px;
    text-align: center;
`,af=1500,of=40;function sf(e){let t=Math.max(e.lastIndexOf(`\\`),e.lastIndexOf(`/`));return t<0?{name:e,parent:``}:{name:e.slice(t+1)||e,parent:e.slice(0,t)}}function cf(){let e=O(),t=(0,U.useRef)(null),[n,r]=(0,U.useState)(null),[i,a]=(0,U.useState)(!1),[o,s]=(0,U.useState)(null);(0,U.useEffect)(()=>{let e=!0,t=()=>Se().then(t=>{e&&r(t)},()=>{e&&r(null)});t();let n=window.setInterval(t,af);return()=>{e=!1,window.clearInterval(n)}},[]);let c=n?.indexing??[],l=n?.encryption??[],u=n?.focused??[],d=n?.backlog??[],f=n?.running??[],p=n?.recent??[],m=u.length+d.length+f.length,h=c.length+l.length;(0,U.useEffect)(()=>{h===0&&a(!1)},[h]);let g=()=>{let e=t.current?.getBoundingClientRect();e&&(s({right:window.innerWidth-e.right,bottom:window.innerHeight-e.top+8}),a(!0))},_=(0,U.useCallback)(()=>a(!1),[]);return ta(t,_,{enabled:i,escape:!0,keep:[`[data-background-panel]`],resize:!0}),h===0?null:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsxs)(ff,{$open:i,"aria-expanded":i,"data-background-chip":!0,onClick:()=>i?_():g(),ref:t,title:e(`background_tasks`),type:`button`,children:[(0,Y.jsx)(pf,{$busy:f.length>0,children:(0,Y.jsx)(jn,{size:11})}),(0,Y.jsx)(mf,{children:h>9?`9+`:h})]}),i&&o&&(0,ea.createPortal)((0,Y.jsxs)(hf,{$bottom:o.bottom,$maxHeight:`min(520px, calc(100vh - 96px))`,$right:o.right,$width:`min(460px, calc(100vw - 32px))`,"aria-label":e(`background_tasks`),"data-background-panel":!0,role:`dialog`,children:[(0,Y.jsxs)(gf,{children:[(0,Y.jsxs)(hd,{children:[(0,Y.jsx)(jn,{size:12}),e(`background_tasks`)]}),(0,Y.jsx)(_f,{children:h}),(0,Y.jsx)(gd,{"aria-label":e(`close`),onClick:_,title:e(`close`),type:`button`,children:(0,Y.jsx)(Bt,{size:10})})]}),(0,Y.jsxs)(_d,{$gap:`8px`,$padding:`10px`,children:[(0,Y.jsx)(lf,{busy:!0,glyph:(0,Y.jsx)(Sf,{}),label:e(`walking_now`),paths:f,tone:`active`}),(0,Y.jsx)(lf,{glyph:(0,Y.jsx)(B,{size:11}),label:e(`this_folder_queue`),paths:u}),(0,Y.jsx)(lf,{glyph:(0,Y.jsx)(B,{size:11}),label:e(`other_folders_queue`),paths:d}),(0,Y.jsx)(lf,{glyph:(0,Y.jsx)(jn,{size:11}),label:e(`encryption`),paths:l}),m===0&&(0,Y.jsx)(lf,{glyph:(0,Y.jsx)(Mn,{size:11}),label:e(`just_finished_queue`),paths:p,tone:`muted`}),m===0&&p.length===0&&(0,Y.jsx)(Df,{children:e(`no_indexing_tasks_are_running`)})]})]}),document.body)]})}function lf({label:e,paths:t,glyph:n,tone:r,busy:i=!1}){return t.length===0?null:(0,Y.jsxs)(vf,{$tone:r,children:[(0,Y.jsxs)(yf,{$tone:r,children:[(0,Y.jsx)(bf,{$tone:r,children:n}),e,(0,Y.jsx)(xf,{$tone:r,children:t.length})]}),t.slice(0,of).map(e=>(0,Y.jsx)(uf,{busy:i,path:e},e)),t.length>of&&(0,Y.jsxs)(Ef,{children:[`+`,t.length-of]})]})}function uf({path:e,busy:t=!1}){let{name:n,parent:r}=sf(e);return(0,Y.jsxs)(Cf,{$busy:t,title:e,children:[(0,Y.jsx)(wf,{children:n}),r&&(0,Y.jsx)(Tf,{children:r})]})}var df=T`
    0%, 100% { opacity: 0.35; transform: scale(0.82); }
    50% { opacity: 1; transform: scale(1); }
`,ff=C.button`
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
`,pf=C.span`
    display: grid;
    place-items: center;
    opacity: ${({$busy:e})=>e?1:.85};

    svg {
        flex-shrink: 0;
    }
`,mf=C.span`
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
`,hf=C(pd)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
    font-family: var(--font-sans);
`,gf=C(md)`
    gap: 9px;
    padding: 10px 12px;
    background: linear-gradient(180deg, rgba(var(--accent-rgb), 0.10), rgba(var(--accent-rgb), 0.04));
`,_f=C.span`
    margin-left: auto;
    padding: 0 6px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 10px;
    font-weight: 700;
    line-height: 16px;
`,vf=C.section`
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
`,yf=C.div`
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 0 2px 5px;
    color: ${({$tone:e})=>e===`active`?`var(--accent-primary)`:`var(--text-tertiary)`};
    font-size: 9.5px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
`,bf=C.span`
    display: grid;
    place-items: center;
    color: ${({$tone:e})=>e===`active`?`var(--accent-primary)`:`var(--text-muted)`};

    svg {
        flex-shrink: 0;
    }
`,xf=C.span`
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
`,Sf=C.span`
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 8px rgba(var(--accent-rgb), 0.7);
    animation: ${df} 1.35s ease-in-out infinite;
`,Cf=C.div`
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
`,wf=C.span`
    flex-shrink: 0;
    max-width: 46%;
    overflow: hidden;
    font-weight: 500;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Tf=C.span`
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ef=C.span`
    padding: 3px 5px;
    color: var(--text-tertiary);
    font-family: var(--font-mono);
    font-size: 9.5px;
`,Df=C.p`
    padding: 14px 6px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Of={},kf=!1,Af=new Set;function jf(e){Of=e;for(let e of Af)e()}async function Mf(){let e=await rl(),t={};for(let n of e)for(let e of n.shares)t[`${n.id}/${e.id}`]={device:n.name,share:e.name};jf(t)}function Nf(){kf||(kf=!0,Mf().catch(()=>void 0),E.on(e=>{e.type===`share.peers`&&Mf().catch(()=>void 0)}))}function Pf(e){return Nf(),Af.add(e),()=>{Af.delete(e)}}var Ff=()=>Of;function If(){return(0,U.useSyncExternalStore)(Pf,Ff)}var Lf={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`,history:`history`},Rf=`yafm://`,zf={overview:`home`,home:`home`,settings:`settings`,recycle:`recycle`,gallery:`gallery`,history:`history`};function Bf(e){let t=e.toLowerCase();return t.startsWith(`yafm://`)&&!t.startsWith(`yafm://share/`)}function Vf(e){return`${Rf}${e===`home`?`overview`:e}`}function Hf(e){return Bf(e)?zf[e.slice(7).replace(/\/+$/,``).toLowerCase()]??null:null}function Uf(e){let t=e.trim();if(t.length===0)return null;if(!Bf(t))return t;let n=zf[t.slice(7).replace(/\/+$/,``).toLowerCase()];return n?Vf(n):null}function Wf({location:e,size:t=13}){switch(Hf(e)){case`home`:return(0,Y.jsx)(Gn,{size:t});case`settings`:return(0,Y.jsx)(dn,{size:t});case`recycle`:return(0,Y.jsx)(Gt,{size:t});case`gallery`:return(0,Y.jsx)(B,{size:t});default:return y(e)?(0,Y.jsx)(Qn,{size:t}):(0,Y.jsx)(B,{size:t})}}function Gf(e){let t=e.replace(/[\\/]+$/,``),n=Math.max(t.lastIndexOf(`\\`),t.lastIndexOf(`/`));return n>=0?t.slice(n+1):t}function Kf(){let e=O(),t=If();return n=>{let r=Hf(n);return r?e(Lf[r]):Zc(n,t)??Gf(n)}}var qf=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBwUBAQEBAQEAAAAAAAAAAAAAAAEAAgMEEAEBAQEBAAAAAAAAAAAAAAAAERIBAhEBAQEBAQAAAAAAAAAAAAAAABEBEgL/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwDxxAmHhQpIJITECETAAiMajJRgw0UFLBNBhZpRNDQikijSDCKzgxpBiFZzqjSDCKygxpBiVZRRrFCqygRrFEayyEaxQqsYEbQsLVZQI2hYDWcUaQsTWaRGgQEqFRNAAoEqFAgkgUkkSChc2QFCoAEYMLNCDDc4MLNKMPDZI3SQY05w0LNZw3PJ4bnlM1nk2WmTZLNZQctsjlM1lkctcjlDpllZbZHKFYZHLbKiVY5WW2VkqschlvAiNYZCOiFyl0wyEb5DLTWawhY6Ml75TVYd4WN8liarCBG0L3garKBGkCJus4DSFiawiMoCQDRBoqGAEhNBjLFLBhoaJndJDQ8NzyWaSG55PzybnlM7pIaNMmymKzybnlrzybJZ3WfPJueWnPIxMVnk0aQYhus4aNIomaTI5PBiFJFDxRKkijSKIVnFGkUKrOKNIojWWQy2gRGschltAiNY5LlvAharn75LHRCxNZrn7wuXRC98lrPTm7wsdHfJe+U3mufvAjbvkIm6wgRtC94m6ygNIEDVZwIeBAaaGh4fnGHGs4bLTJueUzus8n55ac8mymN1nzyfnk/OGhZ3Sc8mjSGgZ3WcNzh4MLFLBhkgEGIUAFVUhCWqpGRaFKh0SjUoZEo1IyLVUTIKqkICkggQyRZwI1CIse8LG3eBFWqwyXvl0QsLVc/fJO+XT3yTvlN5rn75LHR3hcpuueFjfvkvfKarDvCxvCwN5rXJ8tOeTZc3nrPnk3PLTnDQs0mTQ0NEzSwYaCmSwySCSKUZEqpUNVSUvelRpQrPQaMXLWhWWg0oY10tMdBoxRvpaYaWlDy30tMNLSi5b6GsNDpRct6qw0PPQXLejWGjaQjajWOjaSjREo0A4BRBCBDJFnAjQIqc1lC5bQIms1z98ly6IWKt5rn75Ll0d4XIrWa2gw0FlwpYIiQCSqgEAoUwmoUnel70qH0Gmfel71qGNNF0z0XRh5a6L30y0Xvow8ttF0y0XTUMbaDTHS0oeWug0y0FMPLbS0x0qoY20tMNLSgjfRtOfQ6EUb6HTDS0ouXRo3PTm0bnoQcunRuenNo2hBy6NG059G0II6NGrn0aiCN6NY6NpkRoiU1CgqAIIFhwCJ3gRoCaooKqYwIUtLWooelpKHemGG70tJ3pa1DGmid6TvSUwxp30XTOlrUajTvovekpe9Mah6FZ0KYYehSUKTD0KShTDGlLSVBQ9VZ1VGNKqzqqUaUayqqUa0ayqoUbaNphRoXLfno2nPRoZjp0bnpzaNpDl089G05tG56Zg5dXPRuenLz0fnpkcunRq5+ejaEZjoo1hz0bnWRG1FlTVkQ6LRBhKWkpa7ZijSlpO9LWoYbvS96Wl71rMMNS0tLTGoaloUtMMHvS1FMMGhQAtQQRSlUgTS6CSQJIIEkikCSFAgoKBIwRpUFD0azGoRpRrKjQo2puemFGgR0c9G56c/OmoHLo56Pz05tG56ZjPLp56Pz05uejc9MwcunRtObno+hBy6OehrDno2mYzCUKWlr0Qw1LQBqGCAATEAgSHQSJgAKiRUKSKoaJEgQ8SVJAh4okzR4oCQDxRIgHgREoGiiJQMgioUCCSSQggRo0qCPRrMyEaUedZUaFG3On056asxmN9H56c9NoCOjno2nPz0NA5aoE9DIIUjAQgUCGJIAhkUWKGSRIoeIAkA8USIEaBEiRQ8CIkih4okzgRpAiNJAjSBEqzih4ojWcCNIEBZxQ8CAkA8BEoHgQEqGKBAhAEUCCNRpUEejSJCNaNZCFHckndySQlAkkkkkAQpAEKSBCkgQpAAMkioUiAGSBUYESwIdJEgQ6BZRRpAiLOBGkCAs4EaBAWcUaQIDWcCNIERZo8CAkiPABKjRQIooQgQgi+ikndwSQJCCRSSBIUCQggqFSgoFUIKCqpCgqSESpIUkkkkggSCSEAUBgSCBDIGlhY0AEkCNEDWUCNIERpIEPFBSzgRpFAWcCNIESpIoeKAs0eBEXYgoV3chRaFShwpaFKhlSVVKHqpKFSh6FLVUoaqkqqUPVSKoQ9Gs6NSh6qSqpRpVWdGpQ4s6qBGiJRoUMi0aAKBJGQIJJCCEQgCgFBFihkiSKHAEkCNEkzgRpFAWcUPFERoVFegDQQdSGhQRSqoJIaFBJDUCSVVBJDVQSA1UEENGlFIUkgNQCEI0qSNRpRCMNBBDRKI0CkABkkEKBBCkkgFIHEAgikkCkkU//2Q==`,Jf=`/assets/bloom-BpfZWiaG.mp4`,Yf=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBQcBAQEBAQEAAAAAAAAAAAAAAAABAgMEEAEBAQEBAQAAAAAAAAAAAAAAEQESAkERAQEBAQAAAAAAAAAAAAAAAAARAUH/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwD4lUhdHABSWIkk1ESQtZiJCmsxAEYMaiAoaGjUQhoaGjUQkGHg8tRGcGNOR5WIzijXkeViVjBjXkeVhWMGNeVCFYxRryuVisYo15DcIrFRrCxFJAjSFgpEeFiRQA0SRSoQZjSSSaqAUy0GCkipAkVkhTjGEkLUQBEY1EBQ0GNRCw0NDRrMZJDQ+YbPLUQkND55Ny1mMs+TctOT8tRGXI8teTcrEY8m5a8jyqMeR5bcjyQY8rltyPKjDlct+VysGHIcujkOQc/Icujku+RXPyEdHIckVzwsdELyiueBG+4XfJGmMCNYG4kXGUA8CMxrCAeBGdxoqFMxQAQZaBDFEVmIwY5xzCDmGhsxqISGzDQ2Y3mMlhobk/K5iEhs8tOT55bzEZZ5Pnlrnk3Kxlnyblpnk3Koz5Ny0hooz5HMaQYqE5XLSCozgw6EJFDpSEih0BIuTqCs+Q5ahFVlyHLaBAYcl5dELuCufkm+XTyXfKDm5LuOnfJN8jTm5LHRyTfKNMIEbb5LuMxWMBruBGdxqskcIzuNYRGgMbjSg5h4bPKRyJD55Pnk+eWoyzzybPLXPJs8tZiM88nzy0zybPK5iEzybPLTPJs8qhM8m5PBioXkYYWgoiiIkCqgotVUMiVVQ6J0qBxrOqg0qZ0aB0WqimBUQUCCgLCxoERWW4TlvAgrn3yTfLphd8iuXcLy6d8l3yzxXNvkkdO4TlNaxz8ljeF3yyrCBG24WM61jXk3LXkc8o5M88n5aZ5NGkJnk2eWmeTRQmYbMNBVCwRSokFDdUMiUvSjSlrPou+lRrQ6ZdF6UbdB0x6DoG/QdMOl0o26XTDoegjboenP0PQRv0PTn6HoI6Oh6c/RugdFGufo3QN6NYZ6P0K1FlRrKtEWjRVAhgQJCb5bQEVhvkvLeByiubfJN8unkm+UXHPvkm46eS8o1jaGhoaI5kh4hVAFBVBAtLWoh6FZ7pd9LBpvom+ib6JvpRr0TfTPfROlRrvovTLfRd9BG3RemNDpVjXpdMaFCNug6ZdBQjbpdMaqLG3S6Y1UI36XTCjTdI6Oh6c/Q9FHR0bPTn6HPQR056P05c9Gz0EdWejZ6c2ejdIOrNGufPRs9IropmGejVBqiUzKiEQopYEOCDLfJeW8LEaFAFajmYN0tJvpqDSk30TfRN9LBp0TpnvovSxGm+idM90taGm+ib6Z0tFadFrOhQh99FpKqENQpKqLD0KRVCGoUtVCGqpFRYeqkqCNKqRUI0qrOjUI16GsaNKRt0bPTCjmhHRno2enPTUI6c9Hz05c9Gz0hHXno+enJno+ekHX0bPTlz0fPSDppq5s9Hz0it6LGm6QaIlGsqy30XpnQ6d4wfou6z6LurA++ib6JS7qhqXdLS1SGpaBRYNLUAQaWoBYgSCAkkAQgKgEEEkkEgQCgQCgSVYKoJCGo0iKRpRrOjSkbUc1jRqUjo6HPTCmpUjoz0fPTmz0bPSEdWej56cuejZ6Qjrz0bPTlz0bPSDqz0frHLno3SDKl3S7pXpSGpaBVINBAqwAEAiAUBQMoBQh4oikgQ8UBnFGkCAQGkLEQoHigpIB0BEYGQqMEAEMBFSSZEkkVJIBVBIGo0glGlHNZUag3o1jRzSkdGejZ6c9NUHTno3Tm6NRIZJPUAhBQAMghUeKCwiPFBISKNIECEih4ogSBGkUUZxQ8UBnFGkCAzijSBEGcCNYEBlAjWBEGcCNIEQZwI0gIEA8CMhEeBEUqFMgJJFSSQSSSrBGlQQ9GkFKRpRrOqg7YMMnsIWKHQQkGGQQsUMoEKJgCAhSgBDIQsUMgLFDIQkUMhSRQ4QQkCNIEQZwI1gQGUUaQIgzgRpAjIygRrAiDKKNIEZGcBpAiKzUOEQJAaQIypEYIighSKApIJJIPURge0gJIEklEgVAUACGRaqqGRaqBgCoQUCAUCAUCQSSQSSAAhkhCwIcEISBDxIsZwsawIiM4EaQIis4EaQIyM4WNYEQZwI1gRlWcBpAiKQI0iiDOI8UFegiqvYCi0KIZUtCqHoUlCiHqZ1UQ9VZ1URpVWdGgeqkoUGlVZ1UGlGs6qDSolVBoqSqoNESqoHRaqimRaKApJAEKRSxQUgSKHSDOBGkCMqzijSBEGcCNIoKzgRpFEGcCNIog0oVaHx60GhSoBoUErKqoAA0KgEGqglBqoJEGqggFVAA0aUQGqgIDVQTIZUEBqOFNgoiAsqKAUBQCioQFFSSQQCCKkkgEUFIpYoKAIEMCD//2Q==`,Xf=`/assets/drift-BRBSQL2_.mp4`,Zf=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFoAAAMBAQEAAAAAAAAAAAAAAAEAAgMEBwEBAQEBAQAAAAAAAAAAAAAAAAECAwQQAQEBAQEAAAAAAAAAAAAAAAARARICEQEBAQEAAAAAAAAAAAAAAAAAEQES/8AAEQgA2AGAAwEiAAIRAAMRAP/aAAwDAQACEQMRAD8A8aAl5HpJJVCSRkklQkjFQCIiAVQxQCMGIJGKgwRMMXDFqoFcCFElcMKIK4YogrhgICNIYKzgNIEVUFUKCSJFAiRQIgikkikQKKJARoklBmSWXMkiqAJEQCJVCVQwAGKgwImDFQYURFRcGBEQYuDEqxnBjWGFOWcPLWGFWM4Y0hi0jOBGsMSkZcmNoEWkZQI1hi05YwxrA5KRlAjWBFpGUCNIECMy0gQqsyqGCpIlFAkigJKKSSKgiKOaREYIkYqDAiYMVmKhSIioqKgREVFxWeUqxnFZi4qJSIgxcHMKsRBi4MKvKIMXDCrEQxYxKsRDFwwpEQxcMCIgRpDFpyyh5awIU5ZQI1gRacsoEbQItTlhuBG24EKkYwI2iItIyhjSJi0jOA0gQqxANIkEgoEUCJBIqgxliJioqKgREGNIMFiIrlcVmJSIzFRcVEa5ZxUXBiVYmDFCLEwqIsASQhJIEkikkiEQIowwKNAww0RQgRRBEMWARnAjSFanLKJjWBFqcsYEbRMWnLGBG0TCpGMCNYEEjKBGkCKM4DSBBRiovkYxUiMxUXmKhV5RFRcGIsTBi4KLEwYJFhJIEkFgJTQqxFGooUiVdNZ01YlaUKzppErSmsqasK1o1lTSFa01nTUi1rRrKjSLWtLOjUjVWKKNRVEKIpCDRRYjcCNElIzgRpAi1OWUTG0CFTlhExvExacsYEbRO4tSNIMXBjCxMGKgwaiRgwgAgRBAKFVBCp3QqxKtNRU1qMbq6FRU1YzWlCs+grUStKFZ00iVdNZ0KsStKazppCtKNZU0hW1HpjRpFrWjWNNSLW9VWHQ9JFreqrDpVZjea2o1jVVI1mtc1TLpVZjeasUUUaqgIoBAigSrEQI0gQpGXIRrAi1IoSQICFWIQChViCmhU7rUZ3VVNTQrWYxujuhUboVrMZqqmpoVYzRoVNTutRldCpBYiqFTSRBpqSQVTUEgumoIq6NZiIujWdGkWtKqsqakVtRrHNVUjWa26VWFVWY1mt6qsKrpncazW+aqsM1WazG81tmqrHNVWY3mtSijWY1mrIGs60SJRYmgAV1jnVVNTQ3WoxR3U7oVNazGd0aFTU1rMY3VVNCg1ENTukFjJApaINSICQgIKkICAEBASEkgSBASBASBQUakoLGoEVdVWVGo01qqxo5rMVtV5rDNVWdxqt80axzVVncbzW+aqsM1VZjea3qqwqs9M7jVbUWVVWY3mooVNCu8cRoUAajJAKGtIUiCpAJKpAASqRIKhCJBRUiQWAkSCiETDFQwSIhUARJVACJKiJEkSEAiCEJJCCaBQVRqSiqqqgorWjWY1mK1qqxqs1I1W1VWNGsxvNb5qqwzVZrMaqgEHaJCBKkSRBSARhVIkqCBABRCJKgUiSoiRJUQiIYqESIhiwUiIVhBIiBGkCIkRCuAEQVGBEFUCCRMKgQiSoiQCIIsJJQEQKKoagQXRqBZaaVVZDUV0kQdHWEkqQCJCASQiSoFIBJEJJEAiQAiAhJIARIAAkSBCJFiQiwgkTAiyJEQIuEIzCNIYiRmDSJgRJijAiQVChAJIkJJRSICgRAUV2AS29BJAQkKCoopIggFKpRACIJCmhRIUgJSRFECAkCFEgQEgRRAigBEAJIoJhgkIkIshEQI0AIiBFwxEiIDSGBGZi4YEQVwEIkqhiEdFCppdHSjQCmiUTU0FSqCppEqqaimiVVNTQqpV01FCiVdNRTQq6amhQrShU0iVdNRRFqqKKahV0UUi1ZSNQokKRaIgUUSBRRJIEkooQSSgQwSlEwxRCJhURYkxRCJpoF0ZIEqyaFICGhSVQCSIQJEJpBQaaBEEkBBICgRAgJARaNGpEXBopUijSAookBRRopFFwSSNEQFFwiA4ypIkAMEigRKKBEg/9k=`,Qf=`/assets/ember-CtSz0YxR.mp4`,$f=[{name:`blue`,accent:`#3b82f6`,secondary:`#6366f1`},{name:`indigo`,accent:`#6366f1`,secondary:`#8b5cf6`},{name:`violet`,accent:`#8b5cf6`,secondary:`#d946ef`},{name:`teal`,accent:`#14b8a6`,secondary:`#0ea5e9`},{name:`green`,accent:`#22c55e`,secondary:`#14b8a6`},{name:`amber`,accent:`#f59e0b`,secondary:`#f97316`},{name:`rose`,accent:`#f43f5e`,secondary:`#ec4899`},{name:`slate`,accent:`#64748b`,secondary:`#94a3b8`}],ep=[{id:`aurora`,name:`aurora`},{id:`dunes`,name:`dunes`},{id:`tide`,name:`tide`}],tp=[{id:`builtin:video:drift`,name:`drift`,url:Xf,poster:Yf},{id:`builtin:video:ember`,name:`ember`,url:Qf,poster:Zf},{id:`builtin:video:bloom`,name:`bloom`,url:Jf,poster:qf}],np=ep.map(e=>({...e,variants:$f.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:cp(lp(e.id,t,!1)),lightUrl:cp(lp(e.id,t,!0))}))})),rp=[{id:`ridgeline`,name:`ridgeline`},{id:`skyline`,name:`skyline`},{id:`orbit`,name:`orbit`}].flatMap(e=>$f.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:cp(up(e.id,t,!1)),lightUrl:cp(up(e.id,t,!0))}))),ip=new Map([...np.flatMap(e=>e.variants),...rp].map(e=>[e.id,e])),ap=new Map(tp.map(e=>[e.id,e]));function op(e,t=`dark`){if(ap.has(e))return ap.get(e).url;let n=ip.get(e)??ip.get(`builtin:${e.split(`:`)[1]??``}:indigo`);return n?t===`light`?n.lightUrl:n.url:null}function sp(e){return ap.has(e)}function cp(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}function lp(e,t,n){return e===`dunes`?gp(t,n):e===`tide`?_p(t,n):hp(t,n)}function up(e,t,n){return e===`skyline`?fp(t,n):e===`orbit`?pp(t,n):dp(t,n)}function dp({accent:e,secondary:t},n){let r=$(t,n?`#e8eefc`:`#05070f`,n?.9:.86),i=$(e,n?`#f6f8ff`:`#0b1020`,n?.84:.72),a=$(t,n?`#dbe3f0`:`#0a0f1d`,n?.55:.66),o=$(e,n?`#c3cfdf`:`#060a14`,n?.6:.74),s=n?`#e9eefb`:`#05070d`,c=$(e,n?`#a9b8cc`:`#03050a`,n?.62:.9);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function fp({accent:e,secondary:t},n){let r=$(t,n?`#e9eefc`:`#07040d`,n?.9:.84),i=$(e,n?`#f4f6ff`:`#100716`,n?.82:.7),a=$(e,n?`#b7c4d6`:`#08050e`,n?.7:.82),o=$(t,n?`#c9d3e2`:`#0b0613`,n?.66:.78),s=[[60,560,110],[190,470,90],[300,620,130],[450,390,100],[570,510,120],[710,330,110],[840,580,150],[1010,450,90],[1120,360,120],[1260,540,110],[1390,420,100],[1510,590,150],[1680,460,120],[1820,520,100]].map(([t,n,r],i)=>`<rect x="${t}" y="${n}" width="${r}" height="${1080-n}" fill="${i%2?a:o}" opacity="0.92"/>`+Array.from({length:5},(a,o)=>`<rect x="${t+14}" y="${n+24+o*34}" width="${Math.max(8,r-28)}" height="9" fill="${e}" opacity="${.16+i%3*.05}"/>`).join(``)).join(``);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function pp({accent:e,secondary:t},n){let r=$(e,n?`#eef3ff`:`#03050d`,n?.88:.9),i=$(t,n?`#f8faff`:`#05030c`,n?.9:.94),a=$(t,e,.35),o=Array.from({length:90},(e,t)=>`<circle cx="${(t*197+83)%1920}" cy="${(t*311+149)%1080}" r="${t%9==0?2.4:1.2}" fill="${n?`#64748b`:`#ffffff`}" opacity="${.18+t%5*.08}"/>`).join(``);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function mp(e){let t=e.replace(`#`,``),n=t.length===3?t.split(``).map(e=>e+e).join(``):t;return[Number.parseInt(n.slice(0,2),16),Number.parseInt(n.slice(2,4),16),Number.parseInt(n.slice(4,6),16)]}function $(e,t,n){let[r,i,a]=mp(e),[o,s,c]=mp(t),l=(e,t)=>Math.round(e+(t-e)*n);return`#${[l(r,o),l(i,s),l(a,c)].map(e=>e.toString(16).padStart(2,`0`)).join(``)}`}function hp({accent:e,secondary:t},n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}function gp({accent:e,secondary:t},n){let r=$(t,n?`#fff4e2`:`#120a05`,n?.9:.84),i=$(t,n?`#fff8ee`:`#1c0f07`,n?.82:.7),a=$(e,t,.25),o=$(e,n?`#e2cdae`:`#160b04`,n?.5:.55),s=$(e,n?`#ecdcc2`:`#1a0d05`,n?.6:.7),c=$(e,n?`#d9c1a2`:`#0b0603`,n?.7:.82);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}function _p({accent:e,secondary:t},n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}var vp=/\.(mp4|webm|mov|m4v|ogv|mkv|avi|wmv)$/i;function yp(e){return vp.test(e)}function bp({settings:e,theme:t}){let n=e?.backgroundSource??null,r=n?.startsWith(`url:`)?n.slice(4):c(n)?n:null,i=n?.startsWith(`file:`)?n.slice(5):null,a=Me(i),o=n?.startsWith(`builtin:`)?op(n,t):r??a,s=r===null?i===null?n!==null&&sp(n):yp(i):yp(r.split(/[?#]/)[0]);if(!n||!o)return null;let l=`blur(${e?.backgroundBlur??P().backgroundBlur}px) saturate(${e?.backgroundSaturation??P().backgroundSaturation}%) brightness(${e?.backgroundBrightness??P().backgroundBrightness}%)`;return(0,Y.jsxs)(xp,{"aria-hidden":!0,children:[s?(0,Y.jsx)(Cp,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:o,style:{filter:l}}):(0,Y.jsx)(Sp,{src:o,style:{filter:l}}),(0,Y.jsx)(wp,{})]})}var xp=C.div`
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
`,Sp=C.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,Cp=C.video`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,wp=C.div`
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(var(--bg-rgb), 0.28), rgba(var(--bg-rgb), 0.5)),
    radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.08), transparent 60%);

    /* The light artwork is drawn pale already, so it only keeps a faint accent glow. */
    html[data-theme="light"] & {
        background: radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.06), transparent 60%);
    }
`;function Tp({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=O(),s=(0,U.useRef)(null),[c,l]=(0,U.useState)(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return Fe({onCancel:i,initialFocus:s}),(0,U.useEffect)(()=>{let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200);return()=>window.clearInterval(t)},[n]),(0,ea.createPortal)((0,Y.jsx)(kn,{$zIndex:3500,onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,Y.jsxs)(kp,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Y.jsx)(mn,{children:o(`protected_folder`)}),(0,Y.jsx)(Ap,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),(0,Y.jsx)(jp,{children:t.map(e=>(0,Y.jsxs)(Mp,{children:[(0,Y.jsx)(Np,{children:e.path}),(0,Y.jsx)(Pp,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),(0,Y.jsx)(Fp,{children:Ep(o,u,r??!1)}),(0,Y.jsx)(Ip,{children:Dp(o,u)}),(0,Y.jsx)(Lp,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),(0,Y.jsxs)(Jn,{children:[(0,Y.jsx)(Rn,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),(0,Y.jsx)(Rp,{$danger:!0,disabled:c>0,onClick:a,type:`button`,children:c>0?Op(o,u,c):Op(o,u,0)})]})]})}),document.body)}function Ep(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function Dp(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function Op(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var kp=C(Wn)`
    width: min(560px, 100%);
`,Ap=C.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,jp=C.div`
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
`,Mp=C.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Np=C.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,Pp=C.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,Fp=C.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,Ip=C.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,Lp=C.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,Rp=C(Rn)`
    min-width: 110px;

    &:disabled {
        opacity: 0.45;
        cursor: not-allowed;
    }
`;function zp({title:e,initial:t,confirmLabel:n,colors:r,initialColor:i,onCancel:a,onConfirm:o}){let s=O(),[c,l]=(0,U.useState)(t),[u,d]=(0,U.useState)(i??r?.[0]?.value),f=(0,U.useRef)(null);Fe({onCancel:a,initialFocus:f,stopOtherKeys:!1}),(0,U.useEffect)(()=>{f.current?.select()},[]);let p=()=>{let e=c.trim();e.length>0&&o(e,u)};return(0,ea.createPortal)((0,Y.jsx)(kn,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,Y.jsxs)(Bp,{"aria-modal":`true`,role:`dialog`,children:[(0,Y.jsx)(Vp,{as:`h3`,children:e}),(0,Y.jsx)(Hp,{"aria-label":e,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),p())},ref:f,value:c}),r&&r.length>0&&(0,Y.jsx)(Up,{children:r.map(e=>(0,Y.jsx)(Wp,{"aria-label":e.label,"aria-pressed":e.value===u,$active:e.value===u,$color:e.value,onClick:()=>d(e.value),title:e.label,type:`button`},e.value))}),(0,Y.jsxs)(Gp,{children:[(0,Y.jsx)(Kp,{onClick:a,type:`button`,children:s(`cancel`)}),(0,Y.jsx)(qp,{disabled:c.trim().length===0,onClick:p,type:`button`,children:n})]})]})}),document.body)}var Bp=C(Wn)`
    width: min(440px, 100%);
    padding: 20px 22px;
    background: var(--bg-elevated);
`,Vp=C(mn)`
    margin-bottom: 14px;
    font-size: 13px;
`,Hp=C.input`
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
`,Up=C.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
`,Wp=C.button`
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
`,Gp=C(Jn)`
    margin-top: 18px;
`,Kp=C.button`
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
`,qp=C(Kp)`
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
`;function Jp(){let e=O(),[t,n]=(0,U.useState)(null),r=(0,U.useRef)(null),i=(0,U.useRef)(null);(0,U.useEffect)(()=>(je(e=>new Promise(t=>{r.current=t,n(e)})),()=>je(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return Fe({onCancel:a,onConfirm:a,initialFocus:i,open:t!==null}),t===null?null:(0,ea.createPortal)((0,Y.jsx)(kn,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,Y.jsxs)(Yp,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Y.jsx)(mn,{children:e(`notice`)}),(0,Y.jsx)(Xp,{children:t}),(0,Y.jsx)(Jn,{children:(0,Y.jsx)(Rn,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var Yp=C(Wn)`
    width: min(440px, 100%);
`,Xp=C.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`;function Zp({value:e,onPick:t,onClose:n,allowDefault:r=!0}){let i=O(),a=(0,U.useRef)(null),o=(0,U.useRef)(null),[s,c]=(0,U.useState)(null);return(0,U.useLayoutEffect)(()=>{let e=a.current?.parentElement;if(!e)return;let t=e.getBoundingClientRect();c({top:t.bottom+6,left:t.left})},[]),(0,U.useLayoutEffect)(()=>{if(!s||!o.current)return;let e=o.current.getBoundingClientRect(),t=e.bottom>window.innerHeight-8?Math.max(8,s.top-e.height-12):s.top,n=e.right>window.innerWidth-8?Math.max(8,window.innerWidth-e.width-8):s.left;(t!==s.top||n!==s.left)&&c({top:t,left:n})},[s]),(0,U.useEffect)(()=>{if(!n)return;let e=e=>{e.target?.closest(`[data-icon-menu]`)||n()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,n),window.addEventListener(`resize`,n),document.addEventListener(`scroll`,n,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,n),window.removeEventListener(`resize`,n),document.removeEventListener(`scroll`,n,!0)}},[n]),(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`span`,{ref:a,style:{display:`none`}}),s&&(0,ea.createPortal)((0,Y.jsxs)(Qp,{"data-icon-menu":`true`,onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),ref:o,style:{position:`fixed`,top:s.top,left:s.left},children:[Object.keys(gs).map(n=>(0,Y.jsx)($p,{$active:e===n,onClick:()=>t(n),title:n,type:`button`,children:gs[n](16)},n)),(0,Y.jsx)($p,{onClick:async()=>{let e=await Q([`.png`,`.ico`,`.svg`,`.jpg`,`.jpeg`,`.webp`]);e&&t(`file:${e}`)},title:i(`choose_an_image`),type:`button`,children:(0,Y.jsx)(an,{size:13})}),r&&(0,Y.jsx)($p,{$active:!e,onClick:()=>t(null),title:i(`default`),type:`button`,children:(0,Y.jsx)(Bt,{size:12})})]}),document.body)]})}var Qp=C.div`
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
    ${bn}
    transform-origin: top left;
`,$p=C.button`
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
`,em=[{bit:256,group:`owner`,action:`read`},{bit:128,group:`owner`,action:`write`},{bit:64,group:`owner`,action:`execute`},{bit:32,group:`group`,action:`read`},{bit:16,group:`group`,action:`write`},{bit:8,group:`group`,action:`execute`},{bit:4,group:`other`,action:`read`},{bit:2,group:`other`,action:`write`},{bit:1,group:`other`,action:`execute`}];function tm({request:e}){let t=O(),n=(0,U.useRef)(null),r=e.items.length===1,i=e.canUseSystemSheet,[a,o]=(0,U.useState)(`general`),[s,c]=(0,U.useState)(e.items[0]),[l,u]=(0,U.useState)(s.name),[d,f]=(0,U.useState)(fm(s,`ReadOnly`)),[p,m]=(0,U.useState)(fm(s,`Hidden`)),[g,_]=(0,U.useState)(fm(s,`Archive`)),[y,b]=(0,U.useState)(s.unixModeValue??0),[x,S]=(0,U.useState)(!1),[C,w]=(0,U.useState)(null),[T,E]=(0,U.useState)(null),[D,k]=(0,U.useState)(!1),A=(0,U.useRef)(!1),[ee,te]=(0,U.useState)(null),[ne,re]=(0,U.useState)(0),[ie,ae]=(0,U.useState)(``),[j,oe]=(0,U.useState)([]),[M,se]=(0,U.useState)({}),[ce,le]=(0,U.useState)(!1),[ue,de]=(0,U.useState)(!1),[fe,pe]=(0,U.useState)(!1),me=(0,U.useRef)(!1),he=r&&!s.error,ge=r&&!s.directory&&!s.error,_e=he&&l.trim()!==s.name,ve=he&&i&&(d!==fm(s,`ReadOnly`)||p!==fm(s,`Hidden`)||!s.directory&&g!==fm(s,`Archive`)),N=he&&!i&&y!==(s.unixModeValue??0),ye=he&&!i&&(N||ce&&s.directory),P=ee!==null&&!sm(j,ee.tags),be=ee!==null&&ne!==ee.rating,Se=ee!==null&&ie!==(ee.comment??``),Ce=ee!==null&&!cm(M,ee.colors),we=P||be||Se||Ce,Te=_e||ve||ye||we,Ee=e=>{c(e),u(e.name),f(fm(e,`ReadOnly`)),m(fm(e,`Hidden`)),_(fm(e,`Archive`)),b(e.unixModeValue??0)},F=async()=>{if(!Te||x)return!0;S(!0),w(null);try{let e=s.path;if(_e){let n=await kt(e,l.trim());if(!n.ok)return w(n.error??t(`could_not_rename_the_entry`)),!1;e=n.path??e}if(ve||ye){let n=await L({path:e,readOnly:i?d:void 0,hidden:i?p:void 0,archive:i&&!s.directory?g:void 0,unixMode:i?void 0:y,recursive:!i&&s.directory?ce:void 0});if(!n.ok)return w(n.error??t(`could_not_change_the_properties`)),!1;n.info&&(Ee(n.info),e=n.info.path)}if(we){if(!await et({path:e,tags:P?j:void 0,rating:be?ne:void 0,comment:Se?ie:void 0,colors:Ce?M:void 0}))return w(t(`could_not_change_the_properties`)),!1;te({tags:[...j],rating:ne,comment:ie.length>0?ie:null,editable:!0,allTags:(ee?.allTags??[]).map(e=>({...e,color:M[e.name]??e.color})),colors:{...M}})}if(_e&&!ve&&!N){let t=await at(e);t&&Ee(t)}return!0}finally{S(!1)}},De=()=>_t(),Oe=async()=>{await F()&&De()};(0,U.useEffect)(()=>{a===`hashes`&&!A.current&&ge&&(A.current=!0,k(!0),rt(s.path).then(e=>E(e),()=>E({items:[]})).finally(()=>k(!1)))},[a,ge,s.path]),(0,U.useEffect)(()=>{a===`details`&&!me.current&&r&&(me.current=!0,nt(s.path).then(e=>{e&&(te(e),re(e.rating),ae(e.comment??``),oe(e.tags),se(e.colors))},()=>void 0))},[a,r,s.path]);let ke=async()=>{let e=await at(s.path);e&&Ee(e)},Ae=async e=>{if(pe(!1),!he)return;let n=s.path.replace(/[\\/][^\\/]+$/,``),r=v(s.path),i=e===null?null:e.startsWith(`file:`)?e:`icon:${e}`;await xe(n,r,i)?(c(e=>({...e,iconSource:i})),Be()):w(t(`could_not_change_the_properties`))};return Fe({onCancel:_t,initialFocus:n}),(0,ea.createPortal)((0,Y.jsx)(kn,{$zIndex:3400,onPointerDown:e=>{e.target===e.currentTarget&&De()},children:(0,Y.jsxs)(mm,{role:`dialog`,"aria-modal":`true`,"aria-label":t(`properties`),children:[(0,Y.jsx)(hm,{children:r?(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(_m,{disabled:!he,onClick:()=>pe(e=>!e),title:he?t(`change_icon`):void 0,type:`button`,children:(0,Y.jsx)(dm,{info:s})}),fe&&(0,Y.jsx)(Zp,{allowDefault:!0,onClose:()=>pe(!1),onPick:e=>void Ae(e),value:s.iconSource?.startsWith(`icon:`)?s.iconSource.slice(5):void 0}),(0,Y.jsxs)(vm,{children:[(0,Y.jsx)(bm,{"aria-label":t(`name`),disabled:!he,onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Enter`&&Oe()},spellCheck:!1,value:l}),(0,Y.jsx)(xm,{children:Ci(s.name,s.directory,s.linkTarget,t)})]})]}):(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(_m,{children:(0,Y.jsx)(B,{size:30})}),(0,Y.jsxs)(vm,{children:[(0,Y.jsx)(ym,{children:t(`count_items`,{count:e.items.length})}),(0,Y.jsx)(xm,{children:t(`selection`)})]})]})}),(0,Y.jsx)(Sm,{}),r&&(0,Y.jsxs)(Cm,{role:`tablist`,children:[(0,Y.jsx)(wm,{$active:a===`general`,onClick:()=>o(`general`),role:`tab`,type:`button`,children:t(`general`)}),(0,Y.jsx)(wm,{$active:a===`details`,onClick:()=>o(`details`),role:`tab`,type:`button`,children:t(`details`)}),ge&&(0,Y.jsx)(wm,{$active:a===`hashes`,onClick:()=>o(`hashes`),role:`tab`,type:`button`,children:t(`hashes`)}),!i&&(0,Y.jsx)(wm,{$active:a===`permissions`,onClick:()=>o(`permissions`),role:`tab`,type:`button`,children:t(`permissions`)})]}),(0,Y.jsxs)(Tm,{children:[r?s.error?(0,Y.jsx)(gh,{children:s.error}):a===`general`?(0,Y.jsx)(nm,{info:s,readOnly:d,hidden:p,archive:g,windows:i,editable:he,onRefresh:()=>void ke(),onReadOnly:f,onHidden:m,onArchive:_}):a===`details`?(0,Y.jsx)(rm,{info:s,editable:he&&ee!==null,allTags:ee?.allTags??[],tags:j,colors:M,rating:ne,comment:ie,onTags:oe,onColors:se,onRating:re,onComment:ae}):a===`hashes`?(0,Y.jsx)(im,{hashes:T,hashing:D}):(0,Y.jsx)(am,{info:s,mode:y,recursive:ce,advanced:ue,onAdvanced:de,onRecursive:le,onChange:b}):(0,Y.jsx)(fh,{children:e.items.map(e=>(0,Y.jsxs)(ph,{children:[(0,Y.jsx)(mh,{title:e.path,children:e.name}),(0,Y.jsx)(hh,{children:e.error?e.error:e.directory?t(`folder`):h(e.size)})]},e.path))}),C&&(0,Y.jsx)(gh,{children:C})]}),(0,Y.jsx)(Sm,{}),(0,Y.jsxs)(_h,{children:[i&&(0,Y.jsx)(yh,{onClick:()=>void $e(e.items.map(e=>e.path)),type:`button`,children:t(`windows_properties`)}),(0,Y.jsx)(vh,{}),(0,Y.jsx)(bh,{disabled:x,onClick:()=>void Oe(),ref:n,type:`button`,children:t(`ok`)}),(0,Y.jsx)(bh,{disabled:x,onClick:De,type:`button`,children:t(`cancel`)}),(0,Y.jsx)(bh,{disabled:x||!Te,onClick:()=>void F(),type:`button`,children:t(`apply`)})]})]})}),document.body)}function nm({info:e,readOnly:n,hidden:r,archive:i,windows:a,editable:o,onRefresh:s,onReadOnly:c,onHidden:l,onArchive:u}){let d=O(),f=e.path.slice(0,Math.max(0,e.path.length-e.name.length-1)),p=Math.max(0,e.volumeTotal-e.volumeFree),m=e.volumeTotal>0?p/e.volumeTotal:0;return(0,Y.jsxs)(Dm,{children:[(0,Y.jsxs)(Om,{children:[(0,Y.jsx)(km,{children:d(`general`)}),(0,Y.jsx)(Am,{onClick:s,title:d(`refresh`),type:`button`,children:(0,Y.jsx)(tr,{size:12})})]}),(0,Y.jsxs)(Em,{children:[(0,Y.jsx)(lm,{label:d(`type`),value:Ci(e.name,e.directory,e.linkTarget,d)}),(0,Y.jsx)(lm,{label:d(`location`),value:f,wrap:!0}),(0,Y.jsx)(lm,{label:d(`size`),value:e.size>0?d(`bytes_in_parentheses`,{size:h(e.size),bytes:e.size.toLocaleString()}):`—`}),e.directory&&(0,Y.jsx)(lm,{label:d(`items`),value:d(`count_files_and_folders`,{files:e.fileCount,folders:e.folderCount})}),!e.directory&&e.sizeOnDisk>0&&(0,Y.jsx)(lm,{label:d(`size_on_disk`),value:h(e.sizeOnDisk)}),e.fileSystem&&(0,Y.jsx)(lm,{label:d(`filesystem`),value:e.fileSystem}),e.mountPoint&&(0,Y.jsx)(lm,{label:d(`mount_point`),value:e.mountPoint,wrap:!0}),e.mountSource&&(0,Y.jsx)(lm,{label:d(`mount_source`),value:e.mountSource,wrap:!0}),a?(0,Y.jsx)(lm,{label:d(`attributes`),value:(0,Y.jsxs)(th,{children:[(0,Y.jsx)(um,{checked:n,disabled:!o,label:d(`read_only`),onChange:c}),(0,Y.jsx)(um,{checked:r,disabled:!o,label:d(`hidden`),onChange:l}),!e.directory&&(0,Y.jsx)(um,{checked:i,disabled:!o,label:d(`archive`),onChange:u})]})}):(0,Y.jsx)(lm,{label:d(`attributes`),value:e.attributes.map(e=>pm(d,e)).join(`, `)||`—`}),(0,Y.jsx)(lm,{label:d(`created`),value:(0,Y.jsx)(om,{value:e.created})}),(0,Y.jsx)(lm,{label:d(`modified`),value:(0,Y.jsx)(om,{value:e.modified})}),(0,Y.jsx)(lm,{label:d(`accessed`),value:(0,Y.jsx)(om,{value:e.accessed})})]}),e.volumeTotal>0&&(0,Y.jsxs)(Mm,{children:[(0,Y.jsxs)(Nm,{children:[(0,Y.jsx)(`span`,{children:d(`free_space`)}),(0,Y.jsxs)(`span`,{children:[h(e.volumeFree),` / `,h(e.volumeTotal)]})]}),(0,Y.jsx)(sa,{height:6,radius:3,ratio:Math.round(m*100)/100,tone:t(m),track:`var(--bg-input)`}),(0,Y.jsxs)(Pm,{children:[Math.round((1-m)*100),`%`]})]})]})}function rm({info:e,editable:t,allTags:n,tags:r,colors:i,rating:a,comment:o,onTags:s,onColors:c,onRating:l,onComment:u}){let d=O(),[f,p]=(0,U.useState)(``),[m,h]=(0,U.useState)(`#2dd4bf`),g=e=>i[e]??n.find(t=>t.name===e)?.color??`#64748b`,_=[...new Set([...n.map(e=>e.name),...r])].sort((e,t)=>e.localeCompare(t)),v=e=>s(r.includes(e)?r.filter(t=>t!==e):[...r,e]),y=(e,t)=>c({...i,[e]:t}),b=()=>{let e=f.trim();e.length!==0&&(r.includes(e)||s([...r,e]),c({...i,[e]:m}),p(``))};return(0,Y.jsxs)(Dm,{children:[(0,Y.jsx)(Om,{children:(0,Y.jsx)(km,{children:d(`details`)})}),(0,Y.jsxs)(Em,{children:[(0,Y.jsx)(lm,{label:d(`type`),value:Ci(e.name,e.directory,e.linkTarget,d)}),(0,Y.jsx)(lm,{label:d(`path`),value:e.path,wrap:!0}),e.linkTarget&&(0,Y.jsx)(lm,{label:d(`link_target`),value:e.linkTarget,wrap:!0}),e.unixMode&&(0,Y.jsx)(lm,{label:d(`permissions`),value:(0,Y.jsx)(rh,{children:e.unixMode})})]}),(0,Y.jsxs)(Fm,{children:[(0,Y.jsx)(Im,{children:d(`tags`)}),_.length>0&&(0,Y.jsx)(Rm,{children:_.map(e=>{let n=g(e),i=r.includes(e);return(0,Y.jsxs)(zm,{children:[(0,Y.jsx)(Hs,{ariaLabel:d(`color_of_tag`,{tag:e}),disabled:!t,title:d(`change_this_tag_s_color`),value:n,onChange:t=>y(e,t)}),(0,Y.jsxs)(Bm,{$color:n,$ink:lc(n),$on:i,disabled:!t,onClick:()=>v(e),type:`button`,children:[i&&(0,Y.jsx)(It,{size:10}),(0,Y.jsx)(`span`,{children:e})]})]},e)})}),(0,Y.jsxs)(Lm,{children:[(0,Y.jsx)(Hs,{ariaLabel:d(`color_of_the_new_tag`),disabled:!t,title:d(`color_of_the_new_tag`),value:m,onChange:h}),(0,Y.jsx)(Vm,{disabled:!t,onChange:e=>p(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),b())},placeholder:d(`new_tag`),value:f}),(0,Y.jsxs)(Hm,{disabled:!t||f.trim().length===0,onClick:b,type:`button`,children:[(0,Y.jsx)(an,{size:11}),d(`add`)]})]})]}),(0,Y.jsxs)(Fm,{children:[(0,Y.jsx)(Im,{children:d(`rating`)}),(0,Y.jsx)(Um,{children:[1,2,3,4,5].map(e=>(0,Y.jsx)(Wm,{$on:e<=a,"aria-label":String(e),disabled:!t,onClick:()=>l(a===e?0:e),type:`button`,children:(0,Y.jsx)(Nt,{size:16})},e))})]}),(0,Y.jsxs)(Fm,{children:[(0,Y.jsx)(Im,{children:d(`comment`)}),(0,Y.jsx)(Gm,{disabled:!t,onChange:e=>u(e.target.value),rows:3,spellCheck:!1,value:o})]})]})}function im({hashes:e,hashing:t}){let n=O(),[r,i]=(0,U.useState)(``);if(t||!e)return(0,Y.jsxs)(ih,{children:[n(`calculating`),`…`]});if(e.error)return(0,Y.jsx)(gh,{children:e.error});let a=(e.items??[]).filter(e=>e.value.length>0),o=r.trim().toLowerCase(),s=o.length>0?a.some(e=>e.value.toLowerCase()===o):null;return(0,Y.jsxs)(`div`,{children:[(0,Y.jsx)(Em,{children:a.map(e=>(0,Y.jsx)(lm,{label:e.name,value:(0,Y.jsxs)(ah,{children:[(0,Y.jsx)(oh,{children:e.value}),(0,Y.jsx)(sh,{onClick:()=>void navigator.clipboard.writeText(e.value),title:n(`copy`),type:`button`,children:(0,Y.jsx)(Qt,{size:11})})]}),wrap:!0},e.name))}),(0,Y.jsxs)(ch,{children:[(0,Y.jsx)(lh,{children:n(`paste_a_hash_to_compare`)}),(0,Y.jsx)(uh,{onChange:e=>i(e.target.value),placeholder:`…`,spellCheck:!1,value:r}),s!==null&&(0,Y.jsx)(dh,{$ok:s,children:n(s?`hash_matches`:`hash_does_not_match`)})]})]})}function am({info:e,mode:t,recursive:n,advanced:r,onAdvanced:i,onRecursive:a,onChange:o}){let s=O(),c=(0,U.useMemo)(()=>em.map((e,n)=>(t&e.bit)===0?`-`:`rwx`[n%3]).join(``),[t]),l=4|!!e.directory,u=6|!!e.directory,d=[{value:0,label:s(`no_access`)},{value:l,label:s(`view_only`)},{value:u,label:s(`can_view_and_modify`)}],f=e=>em.filter(t=>t.group===e).reduce((e,n)=>(t&n.bit)===0?e:e|n.bit,0),p=(e,n)=>{let r=em.filter(t=>t.group===e).reduce((e,t)=>e|t.bit,0);o(t&~r|n&r)};return(0,Y.jsxs)(Dm,{children:[(0,Y.jsx)(Om,{children:(0,Y.jsx)(km,{children:s(`permissions`)})}),(0,Y.jsxs)(Em,{children:[(0,Y.jsx)(lm,{label:s(`permissions`),value:(0,Y.jsx)(rh,{children:c})}),e.owner&&(0,Y.jsx)(lm,{label:s(`owner`),value:e.owner}),e.group&&(0,Y.jsx)(lm,{label:s(`group`),value:e.group})]}),(0,Y.jsxs)(Fm,{children:[(0,Y.jsx)(Im,{children:s(`permissions`)}),[`owner`,`group`,`other`].map(e=>(0,Y.jsxs)(Km,{children:[(0,Y.jsx)(qm,{children:s(e)}),(0,Y.jsx)(Jm,{onChange:t=>p(e,Number(t.target.value)),value:f(e),children:d.map(e=>(0,Y.jsx)(`option`,{value:e.value,children:e.label},e.value))})]},e))]}),(0,Y.jsxs)(Fm,{children:[(0,Y.jsxs)(Ym,{onClick:()=>i(!r),type:`button`,children:[(0,Y.jsx)(`span`,{children:r?`▾`:`▸`}),s(`advanced_permissions`)]}),r&&(0,Y.jsxs)(Xm,{children:[(0,Y.jsx)(Qm,{}),(0,Y.jsx)(Qm,{children:s(`read`)}),(0,Y.jsx)(Qm,{children:s(`write`)}),(0,Y.jsx)(Qm,{children:s(`execute`)}),[`owner`,`group`,`other`].map(e=>(0,Y.jsxs)(Zm,{children:[(0,Y.jsx)(Qm,{children:s(e)}),em.filter(t=>t.group===e).map(e=>(0,Y.jsx)(Qm,{children:(0,Y.jsx)(`input`,{checked:(t&e.bit)!==0,onChange:n=>o(n.target.checked?t|e.bit:t&~e.bit),type:`checkbox`})},e.bit))]},e))]})]}),e.directory&&(0,Y.jsx)(Fm,{children:(0,Y.jsx)(um,{checked:n,label:s(`apply_to_all_subfolders`),onChange:a})})]})}function om({value:e}){let t=(0,U.useSyncExternalStore)(Di,Oi),n=d(e),r=o(e,t);return(0,Y.jsxs)(`span`,{children:[n,r!==n&&(0,Y.jsxs)(jm,{children:[` · `,r]})]})}function sm(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}function cm(e,t){let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>e[n]===t[n])}function lm({label:e,value:t,wrap:n=!1}){return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)($m,{children:e}),(0,Y.jsx)(eh,{$wrap:n,title:typeof t==`string`?t:void 0,children:t})]})}function um({checked:e,disabled:t=!1,label:n,onChange:r}){return(0,Y.jsxs)(nh,{$disabled:t,children:[(0,Y.jsx)(`input`,{checked:e,disabled:t,onChange:e=>r(e.target.checked),type:`checkbox`}),n]})}function dm({info:e}){let t=e.iconSource,n=t?.startsWith(`file:`)?t.slice(5):null,r=F(n),i=Ve(t?null:e.path,e.directory,!0);return t?.startsWith(`icon:`)?(0,Y.jsx)(xi,{name:t.slice(5),size:30}):r?(0,Y.jsx)(gm,{alt:``,src:r}):i?(0,Y.jsx)(gm,{alt:``,src:i}):e.directory?(0,Y.jsx)(B,{size:30}):(0,Y.jsx)(Un,{size:30})}function fm(e,t){return e.attributes.some(e=>e.toLowerCase()===t.toLowerCase())}function pm(e,t){switch(t.toLowerCase()){case`readonly`:return e(`read_only`);case`hidden`:return e(`hidden`);case`system`:return e(`system`);case`directory`:return e(`folder`);case`archive`:return e(`archive`);case`compressed`:return e(`compressed`);case`encrypted`:return e(`encrypted`);case`reparsepoint`:return e(`link`);case`temporary`:return e(`temporary`);default:return t}}var mm=C(Wn)`
    display: flex;
    flex-direction: column;
    width: min(540px, 100%);
    max-height: min(760px, 88vh);
    padding: 0;
`,hm=C.div`
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    padding: 16px 18px 12px;
`,gm=C.img`
    width: 34px;
    height: 34px;
    object-fit: contain;
`,_m=C.button`    display: grid;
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
`,vm=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    flex: 1;
`,ym=C.div`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,bm=C.input`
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
`,xm=C.div`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Sm=C.hr`
    height: 0;
    margin: 0;
    border: 0;
    border-top: 1px solid var(--border-color);
`,Cm=C.div`
    display: flex;
    gap: 2px;
    padding: 8px 18px 0;
`,wm=C.button`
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
`,Tm=C.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
`,Em=C.div`
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr);
    gap: 7px 12px;
    padding: 12px 18px 14px;
`,Dm=C.div`
    display: flex;
    flex-direction: column;
`,Om=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 18px 0;
`,km=C.div`
    color: var(--text-muted);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
`,Am=C.button`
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
`,jm=C.span`
    color: var(--text-muted);
`,Mm=C.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 0 18px 14px;
`,Nm=C.div`
    display: flex;
    justify-content: space-between;
    gap: 10px;
    color: var(--text-muted);
    font-size: 11px;
`,Pm=C.div`
    color: var(--text-muted);
    font-size: 10.5px;
    text-align: right;
`,Fm=C.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,Im=C.div`
    color: var(--text-muted);
    font-size: 11px;
`,Lm=C.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px;
`,Rm=C.div`
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 2px;
`,zm=C.div`
    display: inline-flex;
    align-items: center;
    gap: 3px;
`,Bm=C.button`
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
`,Vm=C.input`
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
`,Hm=C.button`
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
`,Um=C.div`
    display: flex;
    gap: 2px;
`,Wm=C.button`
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
`,Gm=C.textarea`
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
`,Km=C.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,qm=C.span`
    flex: 0 0 96px;
    color: var(--text-muted);
    font-size: 11.5px;
`,Jm=C.select`
    flex: 1;
    padding: 4px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
`,Ym=C.button`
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
`,Xm=C.div`
    display: grid;
    grid-template-columns: 96px repeat(3, 1fr);
    gap: 5px 10px;
    margin-top: 6px;
`,Zm=C.div`
    display: contents;
`,Qm=C.div`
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
`,$m=C.div`
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,eh=C.div`
    overflow: ${({$wrap:e})=>e?`visible`:`hidden`};
    color: var(--text-primary);
    font-size: 11.5px;
    line-height: 1.5;
    text-overflow: ellipsis;
    ${({$wrap:e})=>e?`overflow-wrap: anywhere;`:`white-space: nowrap;`}
`,th=C.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    align-items: center;
`,nh=C.label`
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
`,rh=C.span`
    font-family: var(--font-mono);
`,ih=C.p`
    margin: 0;
    padding: 14px 18px;
    color: var(--text-muted);
    font-size: 11.5px;
`,ah=C.span`
    display: flex;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
`,oh=C.span`
    min-width: 0;
    overflow-wrap: anywhere;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.45;
`,sh=C.button`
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
`,ch=C.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,lh=C.span`
    color: var(--text-muted);
    font-size: 11px;
`,uh=C.input`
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
`,dh=C.span`
    color: ${({$ok:e})=>e?`#4ade80`:`#fca5a5`};
    font-size: 11px;
    font-weight: 600;
`,fh=C.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-height: 320px;
    overflow-y: auto;
    padding: 10px 18px 12px;
`,ph=C.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 2px 0;
`,mh=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,hh=C.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 10.5px;
`,gh=C.p`
    margin: 0;
    padding: 0 18px 12px;
    color: #fca5a5;
    font-size: 11.5px;
`,_h=C(Jn)`
    align-items: center;
    padding: 10px 14px;
`,vh=C.div`
    flex: 1;
`,yh=C.button`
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
`,bh=C(Rn)`
    min-width: 74px;
    padding: 6px 14px;
    border-color: var(--border-color-hover);
    color: var(--text-primary);
    transition: background 130ms ease;

    &:hover:not(:disabled) {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
        background: var(--bg-card-hover);
    }

    &:disabled {
        opacity: 0.5;
    }
`,xh=`yafm.conflicts.last`;function Sh(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function Ch({conflicts:e,move:t,defaultAction:n,remember:r,onResolve:i,title:a,subtitle:o}){let s=O(),c=(r?Sh(zi(xh)):null)??Sh(n),[l,u]=(0,U.useState)(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&c===`overwrite`?`skip`:c,name:e.suggestedName}]))),f=(0,U.useRef)(null),p=(e,t)=>u(n=>({...n,[e]:{...n[e],...t}})),m=t=>u(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),g=e.every(e=>{let t=l[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return Fe({onCancel:()=>i(null),initialFocus:f}),(0,ea.createPortal)((0,Y.jsx)(kn,{$zIndex:3450,onPointerDown:e=>{e.target===e.currentTarget&&i(null)},children:(0,Y.jsxs)(Th,{"aria-label":s(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[(0,Y.jsxs)(Eh,{children:[(0,Y.jsx)(Dh,{children:a??s(`copy_conflicts`)}),(0,Y.jsx)(Oh,{children:o??(0,Y.jsxs)(Y.Fragment,{children:[s(t?`move_1_item`:`copy_1_item`),` · `,s(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&(0,Y.jsxs)(Ph,{children:[(0,Y.jsx)(Fh,{children:s(`apply_to_all`)}),(0,Y.jsx)(Wh,{$on:!1,onClick:()=>m(`overwrite`),type:`button`,children:s(`overwrite`)}),(0,Y.jsx)(Wh,{$on:!1,onClick:()=>m(`rename`),type:`button`,children:s(`rename`)}),(0,Y.jsx)(Wh,{$on:!1,onClick:()=>m(`skip`),type:`button`,children:s(`skip`)})]}),(0,Y.jsx)(kh,{children:e.map(e=>{let t=l[e.source],n=e.targetModified>0&&e.sourceModified===e.targetModified,r=e.targetCreated>0&&e.sourceCreated===e.targetCreated,i=e.sourceModified>0&&e.targetModified>0&&e.sourceModified<e.targetModified,a=e.sourceModified>0&&e.targetModified>0&&e.sourceModified>e.targetModified,o=e.sourceCreated>0&&e.sourceCreated>e.targetCreated,c=e.sourceCreated>0&&e.targetCreated>0&&e.sourceCreated<e.targetCreated;return(0,Y.jsxs)(Ah,{children:[(0,Y.jsxs)(jh,{children:[(0,Y.jsxs)(Mh,{title:e.source,children:[(0,Y.jsx)(wh,{directory:e.directory,path:e.source}),(0,Y.jsx)(Ih,{children:e.name})]}),(0,Y.jsx)(Nh,{children:`→`}),(0,Y.jsxs)(Mh,{title:e.destination,children:[(0,Y.jsx)(wh,{directory:e.directory,path:e.destination}),(0,Y.jsx)(Ih,{children:e.name})]}),e.samePath?(0,Y.jsx)(Rh,{children:s(`this_is_the_same_path`)}):e.sourceModified===0?(0,Y.jsx)(Lh,{$older:!1,$newer:!1}):(0,Y.jsx)(Lh,{$older:i,$newer:a,children:s(i?`source_is_older`:a?`source_is_newer`:`same_time`)})]}),(0,Y.jsxs)(zh,{children:[(0,Y.jsx)(`span`,{}),(0,Y.jsx)(Bh,{children:s(`source`)}),(0,Y.jsx)(Bh,{children:s(`destination`)}),(0,Y.jsxs)(Vh,{children:[s(`modified`),n&&(0,Y.jsxs)(Y.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,Y.jsx)(Hh,{$new:a,children:d(e.sourceModified)}),(0,Y.jsx)(Hh,{$new:i,children:e.targetModified>0?d(e.targetModified):`—`}),(0,Y.jsxs)(Vh,{children:[s(`created`),r&&(0,Y.jsxs)(Y.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,Y.jsx)(Hh,{$new:o,children:d(e.sourceCreated)}),(0,Y.jsx)(Hh,{$new:c,children:e.targetCreated>0?d(e.targetCreated):`—`}),!e.directory&&(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(Vh,{children:s(`size`)}),(0,Y.jsx)(Hh,{$new:e.sourceSize>e.targetSize,children:h(e.sourceSize)}),(0,Y.jsx)(Hh,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?h(e.targetSize):`—`})]})]}),(0,Y.jsxs)(Uh,{children:[(0,Y.jsx)(Wh,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>p(e.source,{action:`overwrite`}),type:`button`,children:s(`overwrite`)}),(0,Y.jsx)(Wh,{$on:t.action===`rename`,onClick:()=>p(e.source,{action:`rename`}),type:`button`,children:s(`rename`)}),(0,Y.jsx)(Wh,{$on:t.action===`skip`,onClick:()=>p(e.source,{action:`skip`}),type:`button`,children:s(`skip`)})]}),t.action===`rename`&&(0,Y.jsxs)(Gh,{children:[(0,Y.jsx)(`input`,{onChange:t=>p(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),(0,Y.jsx)(Kh,{onClick:()=>p(e.source,{name:e.suggestedName}),type:`button`,children:s(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&(0,Y.jsx)(Rh,{children:s(`replace_the_whole_folder`)})]},e.source)})}),(0,Y.jsxs)(qh,{children:[(0,Y.jsx)(Jh,{}),(0,Y.jsx)(Yh,{onClick:()=>i(null),type:`button`,children:s(`cancel`)}),(0,Y.jsx)(Yh,{$primary:!0,disabled:!g,onClick:()=>{if(!g)return;let t=new Set,n=e.map(e=>{let n=l[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(r&&t.size===1){let[e]=[...t];Bi(xh,e)}i(n)},ref:f,type:`button`,children:s(`ok`)})]})]})}),document.body)}function wh({path:e,directory:t}){let n=Ve(e??null,t);return n?(0,Y.jsx)(`img`,{alt:``,height:22,src:n,width:22}):t?(0,Y.jsx)(B,{size:22}):(0,Y.jsx)(Un,{size:22})}var Th=C(Wn)`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    padding: 0;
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
`,qh=C(Jn)`
    align-items: center;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,Jh=C.div`
    flex: 1;
`,Yh=C(Rn)`
    min-width: 74px;
    padding: 6px 14px;
    border-color: var(--border-color-hover);
    background: ${({$primary:e})=>e?`rgba(var(--accent-rgb), 0.18)`:`var(--bg-input)`};
    color: ${({$primary:e})=>e?`var(--accent-primary)`:`var(--text-primary)`};
    transition: background 130ms ease;

    &:hover:not(:disabled) {
        border-color: var(--border-color-hover);
        background: var(--bg-card-hover);
        color: ${({$primary:e})=>e?`var(--accent-primary)`:`var(--text-primary)`};
    }

    &:disabled {
        opacity: 0.5;
    }
`;function Xh(){let e=O(),[t,n]=(0,U.useState)(null);(0,U.useEffect)(()=>yr(`fs.elevation.ask`,e=>n(e)),[]);let r=e=>{let r=t;n(null),r&&E.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:case`deleteRecycle`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`shortcut`:return e(`create_shortcut`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return(0,Y.jsx)(He,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function Zh(){let e=O(),[t,n]=(0,U.useState)(null),[r,i]=(0,U.useState)(``),a=(0,U.useRef)(null),o=(0,U.useRef)(null);(0,U.useEffect)(()=>(we((e,t)=>new Promise(r=>{a.current=r,i(``),n({archive:e,wrong:t})})),()=>we(null)),[]);let s=e=>{let t=a.current;a.current=null,n(null),t?.(e)};if(Fe({onCancel:()=>s(null),initialFocus:o,open:t!==null,stopOtherKeys:!1}),!t)return null;let c=()=>{r.length>0&&s(r)};return(0,ea.createPortal)((0,Y.jsx)(kn,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&s(null)},children:(0,Y.jsxs)(Qh,{role:`dialog`,"aria-modal":`true`,children:[(0,Y.jsx)(mn,{children:e(`archive_password`)}),(0,Y.jsx)($h,{children:t.wrong?e(`that_password_did_not_open_the_archive_try_again`):e(`this_archive_is_encrypted_enter_its_password`)}),(0,Y.jsx)(eg,{title:t.archive,children:t.archive}),(0,Y.jsx)(tg,{onChange:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),c()):e.key===`Escape`&&(e.preventDefault(),s(null))},ref:o,spellCheck:!1,type:`password`,value:r}),(0,Y.jsxs)(ng,{children:[(0,Y.jsx)(Rn,{onClick:()=>s(null),type:`button`,children:e(`cancel`)}),(0,Y.jsx)(Rn,{$primary:!0,disabled:r.length===0,onClick:c,type:`button`,children:e(`ok`)})]})]})}),document.body)}var Qh=C(Wn)`
    width: min(430px, 100%);
`,$h=C.p`
    margin: 0 0 8px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,eg=C.div`
    margin-bottom: 10px;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,tg=C.input`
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
`,ng=C(Jn)`
    margin-top: 16px;
`;function rg({query:e,mode:t,matchCase:n,regex:r,total:i,current:a,focusToken:o,compact:s=!1,placeholder:c,onQuery:l,onPrevious:u,onNext:d,onMatchCase:f,onRegex:p,onMode:m,onClose:h,onSelectMatches:g}){let _=O(),v=(0,U.useRef)(null),y=c??_(`search_this_folder`);(0,U.useEffect)(()=>{let e=v.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[o]);let b=e=>{e(),v.current?.focus()};return(0,Y.jsxs)(ig,{children:[(0,Y.jsx)(sn,{}),(0,Y.jsx)(ag,{"aria-label":y,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?u():d()),e.key===`Escape`&&(e.preventDefault(),h())},placeholder:y,ref:v,spellCheck:!1,value:e}),!s&&(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(og,{children:i===0?`0/0`:`${a+1}/${i}`}),g&&(0,Y.jsx)(sg,{disabled:i===0,onClick:g,title:_(`select_all_matches`),type:`button`,children:(0,Y.jsx)(It,{size:12})}),(0,Y.jsx)(sg,{$chevron:!0,onClick:()=>b(u),title:_(`previous_match_shift_enter`),type:`button`,children:(0,Y.jsx)(Xt,{size:12})}),(0,Y.jsx)(sg,{$chevron:!0,$down:!0,onClick:()=>b(d),title:_(`next_match_enter`),type:`button`,children:(0,Y.jsx)(Xt,{size:12})})]}),(0,Y.jsx)(cg,{$on:n,onClick:()=>b(f),title:_(`match_case`),type:`button`,children:`Aa`}),(0,Y.jsx)(cg,{$on:r,onClick:()=>b(p),title:_(`regular_expression`),type:`button`,children:`.*`}),!s&&(0,Y.jsx)(lg,{$on:t===`hide`,onClick:()=>b(m),title:_(t===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:t===`hide`?(0,Y.jsx)(Kt,{size:12}):(0,Y.jsx)(Ht,{size:12})}),(0,Y.jsx)(sg,{onClick:h,title:_(`close_search_esc`),type:`button`,children:(0,Y.jsx)(Bt,{size:12})})]})}var ig=C.div`
    position: absolute;
    top: 10px;
    right: 16px;
    z-index: 20;
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 5px 6px 5px 9px;
    ${Kn}
    color: var(--text-muted);
    ${Dn}
`,ag=C.input`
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
`,og=C.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,sg=C.button`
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
`,cg=C.button`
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
`,lg=C(cg)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function ug({path:e,label:t,icon:n,focusToken:r,onNavigate:i,onContextMenu:a}){let o=O(),s=hi(),[c,l]=(0,U.useState)(!1),[u,d]=(0,U.useState)(``),[f,p]=(0,U.useState)([]),[m,h]=(0,U.useState)(0),[g,_]=(0,U.useState)(null),[v,y]=(0,U.useState)(null),b=If(),x=(0,U.useRef)(null),S=(0,U.useRef)(null),C=(0,U.useRef)(0),w=Yc(e),T=w?b[`${w.deviceId}/${w.shareId}`]??null:null;(0,U.useEffect)(()=>{c||d(e.replace(/\\/g,`/`))},[e,c]),(0,U.useEffect)(()=>{r&&r!==C.current&&(C.current=r,d(e.replace(/\\/g,`/`)),l(!0))},[r,e]),(0,U.useEffect)(()=>{c&&x.current?.select()},[c]),(0,U.useEffect)(()=>{if(!c)return;let e=()=>l(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[c]);let E=()=>{d(e.replace(/\\/g,`/`)),l(!0)},D=t=>{let n=u.trim(),r=!!(t?.ctrlKey||t?.metaKey);l(!1),n.length>0&&(n!==e||r)&&i(n,r)};(0,U.useEffect)(()=>{if(!c){p([]);return}let e=mg(u);if(!e){p([]);return}let t=!1,n=window.setTimeout(()=>{Ke(e.parent,!1).then(n=>{if(t)return;let r=e.prefix.toLowerCase(),i=n.entries.filter(e=>e.isDirectory&&e.name.toLowerCase().startsWith(r)).sort((e,t)=>e.name.localeCompare(t.name)).slice(0,40).map(e=>({name:e.name,path:e.fullPath}));p(i),h(0)},()=>{t||p([])})},120);return()=>{t=!0,window.clearTimeout(n)}},[u,c]);let k=(e,t=!1)=>{l(!1),i(e.path,t)};if((0,U.useLayoutEffect)(()=>{if(!c){_(null);return}let e=()=>{let e=S.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);_({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[c]),c)return(0,Y.jsxs)(bg,{onPointerDown:e=>e.stopPropagation(),ref:S,children:[(0,Y.jsxs)(wg,{children:[(0,Y.jsx)(`input`,{onChange:e=>d(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&f.length>0)e.preventDefault(),h(e=>(e+1)%f.length);else if(e.key===`ArrowUp`&&f.length>0)e.preventDefault(),h(e=>(e-1+f.length)%f.length);else if(e.key===`Tab`&&f.length>0){e.preventDefault();let t=f[Math.min(m,f.length-1)];d(`${t.path.replace(/\\/g,`/`)}/`)}else e.key===`Enter`?f.length>0?k(f[Math.min(m,f.length-1)],e.ctrlKey||e.metaKey):D(e):e.key===`Escape`&&(f.length>0?p([]):l(!1))},ref:x,spellCheck:!1,value:u}),(0,Y.jsx)(Tg,{onClick:()=>l(!1),title:o(`cancel`),type:`button`,children:(0,Y.jsx)(Bt,{size:12})}),(0,Y.jsx)(Tg,{$apply:!0,onClick:D,onPointerDown:e=>e.stopPropagation(),title:o(`open_this_path`),type:`button`,children:(0,Y.jsx)(It,{size:14})})]}),f.length>0&&g&&(0,ea.createPortal)((0,Y.jsx)(xg,{onPointerDown:e=>e.stopPropagation(),style:{left:g.left,top:g.top,width:g.width},children:f.map((e,t)=>(0,Y.jsxs)(Sg,{$active:t===m,onClick:t=>k(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>h(t),type:`button`,children:[(0,Y.jsx)(bc,{isDirectory:!0,name:e.name,path:e.path,size:14}),(0,Y.jsx)(Cg,{children:e.name})]},e.path))}),document.body)]});let A=t?[{label:t,path:e,icon:n}]:dg(e,T)??pg(e,s.places);return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(hg,{onClick:E,title:o(`click_to_type_a_path`),children:A.map((t,n)=>(0,Y.jsxs)(gg,{$last:n===A.length-1,children:[n>0&&(0,Y.jsx)(vg,{children:(0,Y.jsx)(Xt,{size:9})}),(0,Y.jsxs)(yg,{onClick:n=>{n.stopPropagation();let r=n.ctrlKey||n.metaKey;(r||t.path!==e)&&i(t.path,r)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),a?a(t.path,e.clientX,e.clientY):y({x:e.clientX,y:e.clientY,path:t.path})},type:`button`,children:[t.place?(0,Y.jsx)(_g,{children:(0,Y.jsx)(xs,{place:t.place,size:13})}):t.icon&&(0,Y.jsx)(_g,{children:t.icon}),t.label]})]},t.path))}),v&&(0,Y.jsx)(_a,{items:[{label:o(`open`),icon:(0,Y.jsx)(gn,{size:14}),onSelect:()=>i(v.path)},{label:o(`open_in_new_tab`),icon:(0,Y.jsx)(an,{size:14}),onSelect:()=>i(v.path,!0)},{label:o(`copy_as_path`),icon:(0,Y.jsx)(Qt,{size:14}),separatorBefore:!0,onSelect:()=>void navigator.clipboard.writeText(v.path)},...Bf(v.path)?[{label:o(`open_with`),icon:(0,Y.jsx)(ln,{size:14}),onSelect:()=>void ct(v.path)},{label:o(`properties`),icon:(0,Y.jsx)(dn,{size:14}),onSelect:()=>void st([v.path])}]:[]],onClose:()=>y(null),x:v.x,y:v.y})]})}function dg(e,t){let n=Yc(e);if(!n)return null;let r=Xc(n.deviceId,n.shareId),i=[{label:t?.device??n.deviceId,path:r,icon:(0,Y.jsx)(zt,{size:13})},{label:t?.share??n.shareId,path:r}],a=r;for(let e of n.path.split(`/`).filter(Boolean))a=`${a}/${encodeURIComponent(e)}`,i.push({label:e,path:a});return i}function fg(e){let t=e.includes(`\\`)?`\\`:`/`,n=e.split(/[\\/]/).filter(e=>e.length>0),r=[],i=t===`\\`?``:`/`;return n.forEach((e,n)=>{i=t===`\\`?n===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`:i===`/`?`/${e}`:`${i}/${e}`,r.push({label:e,path:i})}),r}function pg(e,t){let r=fg(e),i=-1,a=null;for(let e of Object.values(t)){if(e.name.trim().length===0)continue;let t=r.findIndex(t=>n(t.path,e.path));t>i&&(i=t,a=e)}return a&&i>=0&&r.splice(0,i+1,{label:a.name,path:r[i].path,place:a}),r}function mg(e){if(Bf(e)||Jc(e))return null;let t=Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var hg=C.div`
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
`,gg=C.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,_g=C.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,vg=C.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,yg=C.button`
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
`,bg=C.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,xg=C.div`
    position: fixed;
    z-index: 2600;
    max-height: 280px;
    padding: 4px;
    overflow-y: auto;
    ${Kn}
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
`,Sg=C.button`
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
`,Cg=C.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,wg=C.div`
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
`,Tg=C.button`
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
`;function Eg({places:e,drives:r,recent:i,recentLimit:a,currentPath:o,activeKind:s,homePath:c=``,version:l=0,historyVersion:d=0,hiddenViews:f=[],hiddenPanels:p=[],asideRef:m,onNavigate:g,onOpenView:_}){let[y,b]=(0,U.useState)([]),x=O(),[S,C]=(0,U.useState)(null),w=hi();(0,U.useEffect)(()=>{_e().then(e=>{C(e),b(vs(e).filter(e=>e.pinned))},()=>{C(null),b([])})},[l]),(0,U.useEffect)(()=>{if(!E.available)return;let e=y.filter(e=>e.kind===`home`||e.kind===`folder`).map(e=>e.path||c).filter(e=>e.length>0);return E.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>E.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[y,c]);let T=t=>t.id===`quick`?e:(t.places??[]).map(t=>{let r=e.find(e=>n(e.path,t));return{name:S?.placeNames?.[t]??r?.name??(v(t)||t),path:t,kind:`folder`,icon:r?.icon??S?.placeIcons?.[t]??null}}),D=s===`files`;return(0,Y.jsxs)(Pg,{ref:m,onKeyDown:e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},children:[(0,Y.jsxs)(Fg,{children:[!f.includes(`home`)&&(0,Y.jsxs)(Bg,{$active:s===`home`,"data-sidebar-active":s===`home`?`true`:void 0,onClick:e=>_(`home`,Kr(e)),title:x(`overview`),type:`button`,children:[(0,Y.jsx)(wn,{}),(0,Y.jsx)(Hg,{children:x(`overview`)})]}),!f.includes(`recycle`)&&(0,Y.jsxs)(Bg,{$active:s===`recycle`,"data-sidebar-active":s===`recycle`?`true`:void 0,onClick:e=>_(`recycle`,Kr(e)),title:x(`recycle_bin`),type:`button`,children:[(0,Y.jsx)(Gt,{}),(0,Y.jsx)(Hg,{children:x(`recycle_bin`)})]}),!f.includes(`gallery`)&&(0,Y.jsxs)(Bg,{$active:s===`gallery`,"data-sidebar-active":s===`gallery`?`true`:void 0,onClick:e=>_(`gallery`,Kr(e)),title:x(`gallery`),type:`button`,children:[(0,Y.jsx)(hn,{}),(0,Y.jsx)(Hg,{children:x(`gallery`)})]}),!f.includes(`history`)&&(0,Y.jsxs)(Bg,{$active:s===`history`,"data-sidebar-active":s===`history`?`true`:void 0,onClick:e=>_(`history`,Kr(e)),title:x(`history`),type:`button`,children:[(0,Y.jsx)(Mn,{}),(0,Y.jsx)(Hg,{children:x(`history`)})]})]}),y.filter(e=>!p.includes(e.kind)).map(e=>(0,Y.jsxs)(Lg,{children:[(0,Y.jsxs)(Bg,{as:`div`,$active:!1,children:[(0,Y.jsx)(Vg,{children:(0,Y.jsx)(bs,{panel:e,size:16})}),(0,Y.jsx)(Hg,{children:x(e.title)})]}),(0,Y.jsx)(Rg,{children:(0,Y.jsxs)(zg,{children:[e.kind===`quick`&&T(e).map(e=>(0,Y.jsxs)(Bg,{$active:D&&n(o,e.path),"data-sidebar-active":D&&n(o,e.path)?`true`:void 0,onClick:t=>g(e.path,Kr(t)),title:e.path,type:`button`,children:[(0,Y.jsx)(xs,{place:e}),(0,Y.jsx)(Hg,{children:e.name})]},e.path)),e.kind===`recent`&&i.slice(0,a).map(e=>{let t=gi(w,e.path);return(0,Y.jsxs)(Bg,{$active:D&&n(o,e.path),onClick:t=>e.isDirectory?g(e.path,Kr(t)):void fe(e.path),title:e.path,type:`button`,children:[t&&w.useIcons?(0,Y.jsx)(xs,{place:t}):(0,Y.jsx)(bc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,Y.jsx)(Hg,{children:t?.name||e.name})]},e.path)}),e.kind===`frequent`&&(0,Y.jsx)(kg,{historyVersion:d,onNavigate:g}),e.kind===`drives`&&r.map(e=>{let r=e.totalSize>0?1-e.freeSpace/e.totalSize:0;return(0,Y.jsxs)(Bg,{$active:D&&n(o,e.name),onClick:t=>g(e.name,Kr(t)),title:e.name,type:`button`,children:[(0,Y.jsx)(Ut,{}),(0,Y.jsxs)(Hg,{children:[u(e),(0,Y.jsxs)(Ug,{children:[h(e.freeSpace),` free`]}),(0,Y.jsx)(Wg,{duration:130,ratio:r,tone:t(r)})]})]},e.name)}),e.kind===`favorites`&&(0,Y.jsx)(jg,{favorites:S?.favorites??[],onNavigate:g}),e.kind===`share`&&(0,Y.jsx)(Ag,{onNavigate:g}),(e.kind===`home`||e.kind===`folder`)&&(0,Y.jsx)(Mg,{onNavigate:g,path:e.path||c})]})})]},e.id)),!f.includes(`settings`)&&(0,Y.jsx)(Ig,{children:(0,Y.jsxs)(Bg,{$active:s===`settings`,"data-sidebar-active":s===`settings`?`true`:void 0,onClick:e=>_(`settings`,Kr(e)),title:x(`settings`),type:`button`,children:[(0,Y.jsx)(dn,{}),(0,Y.jsx)(Hg,{children:x(`settings`)})]})})]})}var Dg=10,Og=40;function kg({historyVersion:e=0,onNavigate:t}){let n=O(),[r,i]=(0,U.useState)(null),a=hi();return(0,U.useEffect)(()=>{Je().then(i,()=>i([]))},[e]),(r??[]).slice(0,15).map(e=>{let r=gi(a,e.path);return(0,Y.jsxs)(Bg,{$active:!1,onClick:n=>t(e.path,Kr(n)),title:b(n,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),type:`button`,children:[r&&a.useIcons?(0,Y.jsx)(xs,{place:r}):(0,Y.jsx)(bc,{isDirectory:!0,name:e.name,path:e.path,size:18}),(0,Y.jsx)(Hg,{children:r?.name||e.name})]},e.path)})}function Ag({onNavigate:e}){let t=O(),[n,r]=(0,U.useState)(null);(0,U.useEffect)(()=>{rl().then(r,()=>r([]))},[]),(0,U.useEffect)(()=>E.on(e=>{e.type===`share.peers`&&rl().then(r,()=>void 0)}),[]);let i=(n??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return i.length===0?(0,Y.jsx)(Bg,{as:`div`,$active:!1,children:(0,Y.jsx)(Hg,{children:t(`nothing_is_shared_yet`)})}):(0,Y.jsx)(Y.Fragment,{children:i.map(({peer:t,share:n})=>(0,Y.jsxs)(Bg,{$active:!1,onClick:r=>e(Xc(t.id,n.id),Kr(r)),title:`${t.name} · ${n.name}`,type:`button`,children:[(0,Y.jsx)(zt,{size:16}),(0,Y.jsxs)(Hg,{children:[n.name,(0,Y.jsx)(Ug,{children:t.name})]})]},`${t.id}:${n.id}`))})}function jg({favorites:e,onNavigate:t}){let n=O(),r=hi();return e.length===0?(0,Y.jsx)(Bg,{as:`div`,$active:!1,children:(0,Y.jsx)(Hg,{children:n(`no_favorites_yet`)})}):(0,Y.jsx)(Y.Fragment,{children:e.map(e=>{let n=gi(r,e.path);return(0,Y.jsxs)(Bg,{$active:!1,onClick:n=>e.isDirectory?t(e.path,Kr(n)):void fe(e.path),title:e.path,type:`button`,children:[n&&r.useIcons?(0,Y.jsx)(xs,{place:n}):(0,Y.jsx)(bc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,Y.jsx)(Hg,{children:n?.name||e.name})]},e.path)})})}function Mg({path:e,onNavigate:t}){let[r,i]=(0,U.useState)(null);(0,U.useEffect)(()=>{e&&(i(null),Ke(e,!1).then(i,()=>i(null)))},[e]),(0,U.useEffect)(()=>{if(e&&E.available)return yr(`fs.changed`,t=>{typeof t?.path==`string`&&n(t.path,e)&&Ke(e,!1).then(i,()=>void 0)})},[e]);let a=r?.entries??[],o=a.filter(e=>e.isDirectory).slice(0,Dg),s=a.filter(e=>!e.isDirectory).slice(0,Og);return(0,Y.jsxs)(Y.Fragment,{children:[o.map(e=>(0,Y.jsx)(Ng,{entry:e,onNavigate:t},e.fullPath)),s.map(e=>(0,Y.jsx)(Ng,{entry:e,onNavigate:t},e.fullPath))]})}function Ng({entry:e,onNavigate:t}){let n=hi(),r=gi(n,e.fullPath);return(0,Y.jsxs)(Bg,{$active:!1,onClick:n=>e.isDirectory?t(e.fullPath,Kr(n)):void fe(e.fullPath),title:e.fullPath,type:`button`,children:[r&&n.useIcons?(0,Y.jsx)(xs,{place:r}):(0,Y.jsx)(bc,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:18}),(0,Y.jsx)(Hg,{children:r?.name||e.name})]})}var Pg=C.aside`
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

    &:not(:hover):not(:focus-within) ${()=>Ug},
    &:not(:hover):not(:focus-within) ${()=>Wg} {
        display: none;
    }

    &:hover span,
    &:focus-within span {
        opacity: 1;
    }
`,Fg=C.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,Ig=C(Fg)`
    margin-top: auto;
`,Lg=C.div`
    display: flex;
    flex-direction: column;
`,Rg=C.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${Pg}:hover ${Lg}:hover > &,
    ${Pg}:focus-within ${Lg}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,zg=C.div`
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
`,Bg=C.button`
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
`,Vg=C.span`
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
`,Hg=C.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ug=C.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,Wg=C(sa)`
    margin-top: 1px;
`;function Gg({tabs:e,onRestore:t,open:n,onOpenChange:r,shortcut:i=``}){let a=O(),o=Kf(),s=(0,U.useRef)(null),c=r;return ta(s,()=>c(!1),{enabled:n}),(0,Y.jsxs)(Kg,{ref:s,children:[(0,Y.jsx)(fd,{$active:n,"data-shortcut":i||void 0,onClick:()=>c(!n),title:a(`recently_closed_tabs`),type:`button`,children:(0,Y.jsx)(Mt,{size:15})}),n&&(0,Y.jsxs)(pd,{$maxHeight:`440px`,$width:`390px`,children:[(0,Y.jsxs)(md,{children:[(0,Y.jsxs)(hd,{children:[(0,Y.jsx)(Mt,{size:12}),a(`recently_closed_tabs`)]}),(0,Y.jsx)(gd,{onClick:()=>c(!1),title:a(`close`),type:`button`,children:(0,Y.jsx)(Bt,{size:10})})]}),e.length===0?(0,Y.jsx)(Zg,{children:a(`no_recently_closed_tabs`)}):(0,Y.jsx)(_d,{children:[...e].reverse().map((n,r)=>{let i=e.length-1-r,a=Hf(n);return(0,Y.jsxs)(qg,{onClick:()=>{c(!1),t(i)},title:n,type:`button`,children:[(0,Y.jsx)(Wf,{location:n}),(0,Y.jsxs)(Jg,{children:[(0,Y.jsx)(Yg,{children:o(n)}),(0,Y.jsx)(Xg,{children:a?o(n):n})]})]},`${i}-${n}`)})})]})]})}var Kg=C.div`
    position: relative;
    display: flex;
`,qg=C.button`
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
`,Jg=C.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Yg=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Xg=C.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Zg=C.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`;function Qg({tabs:e,groups:t,savedGroups:n,onSelect:r,onRestoreGroup:i,onOpenHistory:a,open:o,onOpenChange:s}){let c=O(),l=(0,U.useRef)(null),u=s;return ta(l,()=>u(!1),{enabled:o}),(0,Y.jsxs)(e_,{ref:l,children:[(0,Y.jsx)(fd,{$active:o,onClick:()=>u(!o),title:c(`all_tabs`),type:`button`,children:(0,Y.jsx)(Jt,{size:15})}),o&&(0,Y.jsxs)(pd,{$maxHeight:`min(70vh, 520px)`,$width:`390px`,children:[(0,Y.jsxs)(md,{children:[(0,Y.jsxs)(hd,{children:[(0,Y.jsx)(Jt,{size:12}),c(`all_tabs`)]}),(0,Y.jsx)(gd,{onClick:()=>u(!1),title:c(`close`),type:`button`,children:(0,Y.jsx)(Bt,{size:10})})]}),(0,Y.jsxs)(_d,{children:[(0,Y.jsx)(t_,{children:c(`open_tabs`)}),e.map(e=>{let n=e.groupId?t.find(t=>t.id===e.groupId):void 0;return(0,Y.jsxs)(n_,{onClick:()=>{u(!1),r(e.id)},title:e.path||e.title,type:`button`,children:[(0,Y.jsx)(r_,{children:(0,Y.jsx)($g,{tab:e})}),(0,Y.jsxs)(i_,{children:[(0,Y.jsxs)(a_,{children:[e.pinned&&(0,Y.jsx)(o_,{children:(0,Y.jsx)(_n,{size:9})}),e.title]}),(0,Y.jsxs)(c_,{children:[n&&(0,Y.jsxs)(l_,{children:[(0,Y.jsx)(u_,{$color:n.color}),n.name]}),(0,Y.jsx)(s_,{children:e.path})]})]})]},e.id)}),(0,Y.jsx)(t_,{children:c(`saved_groups`)}),n.length===0?(0,Y.jsx)(f_,{children:c(`no_closed_groups`)}):n.map((e,t)=>(0,Y.jsxs)(n_,{onClick:()=>{u(!1),i(t)},title:`${e.name} (${e.count})`,type:`button`,children:[(0,Y.jsx)(r_,{children:(0,Y.jsx)(d_,{$color:e.color})}),(0,Y.jsxs)(i_,{children:[(0,Y.jsx)(a_,{children:e.name}),(0,Y.jsx)(s_,{children:b(c,e.count,`k_1_item`,`count_items`)})]})]},`${e.name}-${t}`))]}),(0,Y.jsxs)(p_,{onClick:e=>{u(!1),a(e.ctrlKey||e.metaKey)},title:c(`history`),type:`button`,children:[(0,Y.jsx)(Mn,{size:14}),c(`history`)]})]})]})}function $g({tab:e}){switch(e.kind){case`home`:return(0,Y.jsx)(Gn,{size:13});case`settings`:return(0,Y.jsx)(dn,{size:13});case`recycle`:return(0,Y.jsx)(Gt,{size:13});case`gallery`:return(0,Y.jsx)(hn,{size:13});case`history`:return(0,Y.jsx)(Mn,{size:13});default:return e.archive?(0,Y.jsx)(Qn,{size:13}):(0,Y.jsx)(B,{size:13})}}var e_=C.div`
    position: relative;
    display: flex;
`,t_=C.span`
    padding: 9px 12px 5px;
    ${ma}
    font-size: 9px;
`,n_=C.button`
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
`,r_=C.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-muted);
`,i_=C.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,a_=C.span`
    display: flex;
    align-items: center;
    gap: 5px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,o_=C.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--accent-primary);
`,s_=C.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,c_=C.span`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,l_=C.span`
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 10px;
    white-space: nowrap;
`,u_=C.span`
    width: 7px;
    height: 7px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$color:e})=>e};
`,d_=C.span`
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
`,f_=C.p`
    padding: 12px 12px 16px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,p_=C.button`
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
`,m_=C.span`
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
`;function h_({tasks:e,onClear:t,onCancel:n,open:r,onOpenChange:i,shortcut:a=``}){let o=O(),s=(0,U.useRef)(null),c=e.filter(e=>e.state===`running`||e.state===`cancelling`).length,l=e.length;return ta(s,()=>i(!1),{enabled:r}),(0,Y.jsxs)(__,{ref:s,children:[(0,Y.jsxs)(v_,{$active:r,"data-shortcut":a||void 0,onClick:()=>i(!r),title:c>0?b(o,c,`k_1_operation_running`,`count_operations_running`):o(`status_center`),type:`button`,children:[(0,Y.jsx)(jn,{size:13}),l>0&&(0,Y.jsx)(m_,{children:l>9?`9+`:l})]}),r&&(0,Y.jsxs)(pd,{$maxHeight:`396px`,$width:`348px`,children:[(0,Y.jsxs)(y_,{children:[(0,Y.jsxs)(hd,{children:[(0,Y.jsx)(jn,{size:12}),o(`status_center`)]}),(0,Y.jsxs)(b_,{children:[(0,Y.jsx)(x_,{disabled:e.every(e=>e.state===`running`),onClick:t,type:`button`,children:o(`clear_finished`)}),(0,Y.jsx)(gd,{onClick:()=>i(!1),title:o(`close`),type:`button`,children:(0,Y.jsx)(Bt,{size:10})})]})]}),e.length===0?(0,Y.jsx)(S_,{children:o(`no_operations_yet`)}):(0,Y.jsx)(_d,{$padding:`4px`,children:e.map(e=>(0,Y.jsx)(g_,{onCancel:n,task:e},e.id))})]})]})}function g_({task:e,onCancel:t}){let n=O(),r=e.bytesTotal>0?e.bytesTotal:e.total,i=e.bytesTotal>0?e.bytesDone:e.done,a=r>0?Math.min(100,i/r*100):0,o=e.state===`running`||e.state===`cancelling`,s=e.state===`cancelling`;return(0,Y.jsxs)(C_,{children:[(0,Y.jsxs)(w_,{children:[(0,Y.jsx)(T_,{$state:e.state,children:e.state===`done`?(0,Y.jsx)(It,{size:10}):e.state===`failed`?(0,Y.jsx)(Bt,{size:10}):(0,Y.jsx)(ia,{duration:800,head:`var(--accent-primary)`,size:9,track:`rgba(var(--accent-rgb), 0.25)`,width:2})}),(0,Y.jsx)(E_,{title:e.label,children:e.label}),s&&(0,Y.jsx)(D_,{children:n(`cancelling`)}),!s&&e.bytesTotal>0&&(0,Y.jsxs)(D_,{children:[h(e.bytesDone),` / `,h(e.bytesTotal)]}),!s&&e.bytesTotal===0&&e.total>0&&(0,Y.jsxs)(D_,{children:[e.done,` / `,e.total]}),e.cancellable&&o&&(0,Y.jsx)(O_,{disabled:s,onClick:()=>t(e.id),title:n(`stop_this_operation`),type:`button`,children:(0,Y.jsx)(Bt,{size:9})})]}),o&&(0,Y.jsx)(k_,{children:(0,Y.jsx)(A_,{$percent:a,$indeterminate:r===0})}),e.error&&(0,Y.jsx)(j_,{children:e.error})]})}var __=C.div`
    position: relative;
    display: flex;
`,v_=C(fd)`
    position: relative;
`,y_=C(md)`
    gap: 10px;
`,b_=C.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,x_=C.button`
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
`,S_=C.p`
    margin: 0;
    padding: 24px 12px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,C_=C.div`
    padding: 8px;
    border-radius: var(--radius-md);
    transition: background 130ms ease;

    ${Xn}
    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,w_=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,T_=C.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$state:e})=>e===`failed`?`rgba(239, 68, 68, 0.18)`:e===`done`?`rgba(34, 197, 94, 0.16)`:`rgba(var(--accent-rgb), 0.18)`};
    color: ${({$state:e})=>e===`failed`?`#f87171`:e===`done`?`#4ade80`:`var(--accent-primary)`};
    transition: background 130ms ease, color 130ms ease;
`,E_=C.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,D_=C.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,O_=C.button`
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
`,k_=C.div`
    height: 4px;
    margin: 7px 0 0 26px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
`,A_=C.div`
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
`,j_=C.p`
    margin: 5px 0 0 26px;
    color: #f87171;
    font-size: 10px;
    word-break: break-word;
`;async function M_(){if(!E.available)return[];try{return(await ue.readBlock(`/history`)).rows.map(e=>{let t=P_(e.paths);return{id:Number(e.id),label:String(e.label),paths:t.length>0?t.split(``):[],at:Number(e.at),applied:Number(e.applied)!==0,restorable:Number(e.restorable)!==0}})}catch{return(await E.request(`fs.history.list`)).entries}}async function N_(e){return E.available?(await E.request(`fs.history.undoTo`,{id:e})).ok:!1}function P_(e){return typeof e==`string`?e:``}function F_({open:e,onOpenChange:t,shortcut:n=``}){let r=O(),[i,a]=(0,U.useState)([]),[o,s]=(0,U.useState)(!1),c=(0,U.useRef)(null),l=t,u=()=>void M_().then(a,()=>a([]));(0,U.useEffect)(()=>{if(!e)return;u();let t=window.setInterval(u,1e3);return()=>window.clearInterval(t)},[e]),ta(c,()=>l(!1),{enabled:e});let d=async e=>{s(!0);try{await N_(e),u()}finally{s(!1)}};return(0,Y.jsxs)(R_,{ref:c,children:[(0,Y.jsx)(fd,{$active:e,"data-shortcut":n||void 0,onClick:()=>l(!e),title:r(`history`),type:`button`,children:(0,Y.jsx)(Mn,{size:14})}),e&&(0,Y.jsxs)(pd,{$maxHeight:`440px`,$width:`390px`,children:[(0,Y.jsxs)(md,{children:[(0,Y.jsxs)(hd,{children:[(0,Y.jsx)(Mn,{size:12}),r(`history`)]}),(0,Y.jsx)(gd,{onClick:()=>l(!1),title:r(`close`),type:`button`,children:(0,Y.jsx)(Bt,{size:10})})]}),i.length===0?(0,Y.jsx)(K_,{children:r(`no_operations_yet`)}):(0,Y.jsx)(_d,{children:i.map(e=>(0,Y.jsxs)(z_,{children:[(0,Y.jsxs)(B_,{children:[(0,Y.jsxs)(V_,{children:[(0,Y.jsx)(L_,{label:e.label}),I_(r,e.label)]}),(0,Y.jsx)(H_,{children:m(e.at)})]}),e.paths.length>0&&(0,Y.jsxs)(U_,{title:e.paths.join(`
`),children:[e.paths.slice(0,3).join(` · `),e.paths.length>3?` +${e.paths.length-3}`:``]}),(0,Y.jsx)(W_,{children:(0,Y.jsx)(G_,{disabled:!e.applied||!e.restorable||o,onClick:()=>void d(e.id),type:`button`,children:r(`undo`)})})]},e.id))})]})]})}function I_(e,t){if(t===`new_folder`)return e(`new_folder`);if(t===`new_file`)return e(`new_file`);if(t===`new_shortcut`)return e(`new_shortcut`);if(t===`paste_text`)return e(`paste_text`);if(t===`paste_image`)return e(`paste_image`);let n=t.match(/^(Move|Copy|Delete) (\d+) item\(s\)$/);if(n){let t=n[1],r=Number(n[2]);return e(t===`move`?`move_count_items`:t===`copy`?`copy_count_items`:`delete_count_items`,{count:r})}let r=t.match(/^Compress (.+)$/);if(r)return`${e(`compress`)} ${r[1]}`;let i=t.match(/^Rename (.+)$/);return i?`${e(`rename`)} ${i[1]}`:t}function L_({label:e}){return e.startsWith(`delete`)?(0,Y.jsx)(Gt,{size:13}):e.startsWith(`move`)||e.startsWith(`copy`)?(0,Y.jsx)(Qt,{size:13}):e.startsWith(`rename`)?(0,Y.jsx)($n,{size:13}):e.startsWith(`compress`)?(0,Y.jsx)(Qn,{size:13}):e.startsWith(`new`)?(0,Y.jsx)(an,{size:13}):(0,Y.jsx)(gn,{size:13})}var R_=C.div`
    position: relative;
    display: flex;
`,z_=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 12px;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);

    &:last-child {
        border-bottom: 0;
    }
`,B_=C.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
`,V_=C.span`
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
`,H_=C.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,U_=C.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,W_=C.div`
    display: flex;
    justify-content: flex-end;
`,G_=C.button`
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
`,K_=C.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,q_=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(q_||{}),J_=[0,1],Y_=[1,0],X_=[2,3],Z_=[3,2],Q_={L:J_,M:Y_,Q:X_,H:Z_},$_=/^\d*$/,ev=/^[A-Z0-9 $%*+./:-]*$/,tv=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,nv=1,rv=40,iv=3,av=3,ov=40,sv=10,cv=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],lv=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],uv=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<nv||e>rv)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,q_.Timing),this.setFunctionModule(e,6,e%2==0,q_.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,fv(r,e));this.setFunctionModule(8,7,fv(r,6)),this.setFunctionModule(8,8,fv(r,7)),this.setFunctionModule(7,8,fv(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,fv(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,fv(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,fv(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=fv(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,q_.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,q_.Alignment)}setFunctionModule(e,t,n,r=q_.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==Dv(t,n))throw RangeError(`Invalid argument`);let r=lv[n[0]][t],i=cv[n[0]][t],a=Math.floor(Ev(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=Ov(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=kv(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(Ev(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=fv(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?(r++,r===5?e+=iv:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*ov),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*ov}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?(r++,r===5?e+=iv:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*ov),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*ov}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=av)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*sv,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function dv(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function fv(e,t){return!!(e>>>t&1)}var pv=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},mv=[1,10,12,14],hv=[2,9,11,13],gv=[4,8,16,16];function _v(e,t){return e[Math.floor((t+7)/17)+1]}function vv(e){let t=[];for(let n of e)dv(n,8,t);return new pv(gv,e.length,t)}function yv(e){if(!Sv(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);dv(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new pv(mv,e.length,t)}function bv(e){if(!Cv(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=tv.indexOf(e.charAt(n))*45;r+=tv.indexOf(e.charAt(n+1)),dv(r,11,t)}return n<e.length&&dv(tv.indexOf(e.charAt(n)),6,t),new pv(hv,e.length,t)}function xv(e){return e===``?[]:Sv(e)?[yv(e)]:Cv(e)?[bv(e)]:[vv(Tv(e))]}function Sv(e){return $_.test(e)}function Cv(e){return ev.test(e)}function wv(e,t){let n=0;for(let r of e){let e=_v(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function Tv(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function Ev(e){if(e<nv||e>rv)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function Dv(e,t){return Math.floor(Ev(e)/8)-cv[t[0]][e]*lv[t[0]][e]}function Ov(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=Av(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=Av(n,2)}return t}function kv(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=Av(t,e))}return n}function Av(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function jv(e,t,n=1,r=40,i=-1,a=!0){if(!(nv<=n&&n<=r&&r<=rv)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=Dv(o,t)*8,i=wv(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[Y_,X_,Z_])a&&s<=Dv(o,e)*8&&(t=e);let c=[];for(let t of e){dv(t.mode[0],4,c),dv(t.numChars,_v(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=Dv(o,t)*8;dv(0,Math.min(4,l-c.length),c),dv(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)dv(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new uv(o,t,u,i)}function Mv(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?xv(e):Array.isArray(e)?[vv(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=jv(c,Q_[n],i,a,o,r),u=Nv({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function Nv(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=q_.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}function Pv(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function Fv(e,t={}){let n=Mv(e,t),{pixelSize:r=10,whiteColor:i=`white`,blackColor:a=`black`}=t,o=n.size*r,s=n.size*r,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`,l=[];for(let e=0;e<n.size;e++)for(let t=0;t<n.size;t++){let i=t*r,a=e*r;n.data[e][t]&&l.push(`M${i},${a}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${Pv(i)}" width="${s}" height="${o}"/>`,c+=`<path fill="${Pv(a)}" d="${l.join(``)}"/>`,c+=`</svg>`,c}function Iv({currentFolder:e,open:t,onOpenChange:r,shortcut:i=``}){let a=O(),[o,s]=(0,U.useState)(null),[c,l]=(0,U.useState)(!1),u=(0,U.useRef)(null),d=r;(0,U.useEffect)(()=>{if(!t)return;let e=()=>void $c().then(s,()=>void 0);e();let n=window.setInterval(e,2500);return()=>window.clearInterval(n)},[t]),ta(u,()=>d(!1),{enabled:t}),(0,U.useEffect)(()=>{let e=()=>void $c().then(s,()=>void 0);e();let t=window.setInterval(e,5e3);return()=>window.clearInterval(t)},[]);let f=async e=>{l(!0);try{s(await e())}finally{l(!1)}},p=o?.shares.some(t=>n(t.path,e))??!1;return(0,Y.jsxs)(Lv,{ref:u,children:[(0,Y.jsxs)(Rv,{$active:t,"data-shortcut":i||void 0,onClick:()=>d(!t),title:a(`share_folders`),type:`button`,children:[(0,Y.jsx)(zt,{size:15}),o&&o.shares.length>0&&(0,Y.jsx)(m_,{children:o.shares.length>9?`9+`:o.shares.length})]}),t&&(0,Y.jsxs)(pd,{$maxHeight:`min(560px, 78vh)`,$width:`400px`,children:[(0,Y.jsxs)(md,{children:[(0,Y.jsxs)(hd,{children:[(0,Y.jsx)(Lt,{size:12}),a(`share`)]}),(0,Y.jsx)(gd,{onClick:()=>d(!1),title:a(`close`),type:`button`,children:(0,Y.jsx)(Bt,{size:10})})]}),(0,Y.jsxs)(_d,{$gap:`6px`,$padding:`10px 12px 14px`,children:[(0,Y.jsxs)(zv,{children:[(0,Y.jsx)(fn,{size:15}),(0,Y.jsxs)(`span`,{children:[(0,Y.jsx)(`strong`,{children:o?.deviceName||a(`this_device`)}),(0,Y.jsx)(Wv,{children:o?.fingerprint??``})]})]}),o?.shares.length===0&&(0,Y.jsx)(Gv,{children:a(`no_folders_are_shared_yet`)}),o?.shares.map(e=>(0,Y.jsxs)(Kv,{children:[(0,Y.jsxs)(qv,{children:[(0,Y.jsx)(Jv,{title:e.path,children:e.name}),(0,Y.jsx)(Xv,{disabled:c,onClick:()=>void f(()=>tl(e.id)),title:a(`stop_sharing`),type:`button`,children:(0,Y.jsx)(Bt,{size:10})})]}),(0,Y.jsx)(Yv,{title:e.path,children:e.path}),(0,Y.jsxs)(Zv,{children:[(0,Y.jsxs)(Qv,{$active:e.mode===`client`,onClick:()=>void f(()=>nl(e.id,`client`)),title:a(`only_paired_devices_can_open_this_folder_in_the_app`),type:`button`,children:[(0,Y.jsx)(fn,{size:11}),a(`app`)]}),(0,Y.jsxs)(Qv,{$active:e.mode===`web`,onClick:()=>void f(()=>nl(e.id,`web`)),title:a(`any_device_with_a_browser_can_open_this_folder`),type:`button`,children:[(0,Y.jsx)(jt,{size:11}),a(`web`)]})]})]},e.id)),(0,Y.jsxs)($v,{disabled:c||e.length===0||p,onClick:()=>void f(()=>el(e,`client`)),title:p?a(`this_folder_is_already_shared`):e,type:`button`,children:[(0,Y.jsx)(an,{size:12}),a(`share_this_folder`)]}),o?.webRunning&&(0,Y.jsxs)(ey,{children:[(0,Y.jsxs)(ty,{children:[(0,Y.jsx)(jt,{size:12}),a(`browser_access`)]}),(0,Y.jsxs)(Vv,{children:[(0,Y.jsx)(Hv,{children:o.urls.map(e=>(0,Y.jsx)(ny,{onClick:()=>void oe(e),type:`button`,children:e},e))}),o.preferredUrl&&(0,Y.jsx)(Bv,{value:o.preferredUrl})]}),(0,Y.jsx)(Wv,{children:a(`open_one_of_these_addresses_on_any_device_on_the_same_network`)})]})]})]})]})}var Lv=C.div`
    position: relative;
    display: flex;
`,Rv=C(fd)`
    position: relative;
`,zv=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 10px;
    ${Bn}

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
`;function Bv({value:e}){let t=O(),n=(0,U.useMemo)(()=>Fv(e,{ecc:`M`,border:2,pixelSize:4,blackColor:`#000000`,whiteColor:`#ffffff`}),[e]);return(0,Y.jsx)(Uv,{dangerouslySetInnerHTML:{__html:n},role:`img`,title:t(`scan_the_code_to_open_this_share_on_a_phone`)})}var Vv=C.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,Hv=C.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,Uv=C.div`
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
`,Wv=C.small`
    color: var(--text-muted);
    font-size: 10px;
    overflow-wrap: anywhere;
`,Gv=C.p`
    padding: 16px 8px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,Kv=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 10px;
    ${Bn}
`,qv=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,Jv=C.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Yv=C.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Xv=C.button`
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
`,Zv=C.div`
    display: flex;
    gap: 4px;
    margin-top: 3px;
`,Qv=C.button`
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
`,$v=C.button`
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
`,ey=C.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-top: 4px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--accent-rgb), 0.06);
`,ty=C.span`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,ny=C.button`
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
`;function ry(){let e=O();return(0,Y.jsx)(pa,{title:e(`always_applies_to_every_folder`),children:e(`global`)})}var iy=[...Pl,{id:`linkTarget`,label:`link_target_after_the_name`}];function ay({view:e,onChange:t,columns:n,columnList:r,onColumns:i,showImages:a,onShowImages:o,global:s=!0,resetWidths:c=!0,listIconSize:l=!0,modeSwitch:u=!0,columnsPanel:d=!0,resetSizes:f,disabled:p,open:m,onOpenChange:h,shortcut:g=``}){let _=O(),[v,y]=(0,U.useState)(!1),b=m??v,x=h??y,S=(0,U.useRef)(null);ta(S,()=>x(!1),{enabled:b,escape:!0}),(0,U.useEffect)(()=>{p&&x(!1)},[p]);let C=r??iy,w=n??e?.columns??[],T=e!==void 0&&t!==void 0,E=We(),D=f?.iconSize??E.iconSize,k=f?.gridSize??E.gridSize,A=e=>{let t=new Set(w);t.has(e)?t.delete(e):t.add(e),i?.(C.map(e=>e.id).filter(e=>t.has(e)))};return(0,Y.jsxs)(oy,{ref:S,children:[(0,Y.jsx)(fd,{$active:b,"data-shortcut":g||void 0,disabled:p,onClick:()=>x(!b),title:_(`view`),type:`button`,children:e?.mode===`grid`?(0,Y.jsx)(Sn,{size:14}):(0,Y.jsx)(yn,{size:14})}),b&&(0,Y.jsxs)(pd,{$maxHeight:`min(600px, calc(100vh - 60px))`,$width:`320px`,children:[(0,Y.jsxs)(md,{children:[(0,Y.jsxs)(hd,{children:[(0,Y.jsx)(On,{size:12}),_(`view`)]}),(0,Y.jsx)(gd,{onClick:()=>x(!1),title:_(`close`),type:`button`,children:(0,Y.jsx)(Bt,{size:10})})]}),(0,Y.jsxs)(_d,{$gap:`8px`,$padding:`10px 12px 12px`,children:[T&&(0,Y.jsxs)(Y.Fragment,{children:[u&&(0,Y.jsxs)(cy,{children:[(0,Y.jsxs)(ly,{$on:e.mode===`list`,onClick:()=>t({mode:`list`}),type:`button`,children:[(0,Y.jsx)(yn,{size:12}),` `,_(`list`)]}),(0,Y.jsxs)(ly,{$on:e.mode===`grid`,onClick:()=>t({mode:`grid`}),type:`button`,children:[(0,Y.jsx)(Sn,{size:12}),` `,_(`grid`)]})]}),(0,Y.jsxs)(sy,{children:[l&&(0,Y.jsxs)(my,{children:[(0,Y.jsxs)(gy,{children:[(0,Y.jsx)(yn,{size:11}),_(`list_icon_size`),(0,Y.jsxs)(_y,{children:[e.iconSize,`px`]})]}),(0,Y.jsxs)(hy,{children:[(0,Y.jsx)(go,{$fill:ho(e.iconSize,16,48),"aria-label":_(`list_icon_size`),max:48,min:16,onChange:e=>t({iconSize:Number(e.target.value)}),step:2,type:`range`,value:e.iconSize}),(0,Y.jsx)(py,{"aria-label":_(`reset`),disabled:e.iconSize===D,onClick:()=>t({iconSize:D}),title:_(`reset`),type:`button`,children:(0,Y.jsx)(tr,{size:11})})]})]}),(0,Y.jsxs)(my,{children:[(0,Y.jsxs)(gy,{children:[(0,Y.jsx)(Sn,{size:11}),_(`grid_size`),(0,Y.jsxs)(_y,{children:[e.gridSize,`px`]})]}),(0,Y.jsxs)(hy,{children:[(0,Y.jsx)(go,{$fill:ho(e.gridSize,100,260),"aria-label":_(`grid_size`),max:260,min:100,onChange:e=>t({gridSize:Number(e.target.value)}),step:4,type:`range`,value:e.gridSize}),(0,Y.jsx)(py,{"aria-label":_(`reset`),disabled:e.gridSize===k,onClick:()=>t({gridSize:k}),title:_(`reset`),type:`button`,children:(0,Y.jsx)(tr,{size:11})})]})]})]})]}),d&&(0,Y.jsxs)(sy,{children:[(0,Y.jsxs)(uy,{children:[(0,Y.jsxs)(dy,{children:[(0,Y.jsx)(Zt,{size:11}),_(`columns`)]}),s&&(0,Y.jsx)(ry,{}),c&&(0,Y.jsx)(fy,{onClick:()=>window.dispatchEvent(new Event(`yafm.reset-column-widths`)),title:_(`reset_column_widths`),type:`button`,children:_(`reset_widths`)})]}),(0,Y.jsx)(vy,{children:C.map(e=>(0,Y.jsxs)(yy,{children:[(0,Y.jsx)(`input`,{checked:w.includes(e.id),onChange:()=>A(e.id),type:`checkbox`}),(0,Y.jsx)(`span`,{children:_(e.label)})]},e.id))})]}),a!==void 0&&o!==void 0&&(0,Y.jsxs)(sy,{children:[(0,Y.jsxs)(uy,{children:[(0,Y.jsxs)(dy,{children:[(0,Y.jsx)(Ht,{size:11}),_(`preview_panel`)]}),s&&(0,Y.jsx)(ry,{})]}),(0,Y.jsxs)(yy,{children:[(0,Y.jsx)(`input`,{checked:a,onChange:()=>o(!a),type:`checkbox`}),(0,Y.jsx)(`span`,{children:_(`preview_under_the_list`)})]})]})]})]})]})}var oy=C.div`
    position: relative;
    display: flex;
    height: 100%;
`,sy=C.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    ${Bn}
`,cy=C.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,ly=C.button`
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
`,uy=C.div`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 1px;
`,dy=C.span`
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
`,fy=C.button`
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
`,py=C(fy)`
    padding: 3px 7px;
    line-height: 0;

    svg {
        display: block;
    }
`,my=C.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,hy=C.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,gy=C.span`
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--text-secondary);
    font-size: 11px;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,_y=C.span`
    margin-left: auto;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
`,vy=C.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2px 6px;
`,yy=C.label`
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
`,by=e=>(0,Y.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,Y.jsx)(`path`,{d:`M6.5 2 3.5 5l3 3`})}),xy=e=>(0,Y.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,Y.jsx)(`path`,{d:`M3.5 2 6.5 5l-3 3`})}),Sy=e=>(0,Y.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.3,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,Y.jsx)(`path`,{d:`m2 2 6 6M8 2 2 8`})}),Cy=e=>(0,Y.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,strokeLinecap:`round`,...e,children:(0,Y.jsx)(`path`,{d:`M2 5h6`})}),wy=e=>(0,Y.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:(0,Y.jsx)(`rect`,{height:6,width:6,x:2,y:2})}),Ty=e=>(0,Y.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:[(0,Y.jsx)(`rect`,{height:6,width:6,x:3,y:1}),(0,Y.jsx)(`rect`,{height:6,width:6,x:1,y:3})]});function Ey({tabs:e,activeId:t,closedTabs:n,onRestoreClosed:r,onSelect:i,onClose:a,onNewTab:o,onReorder:s,onTransferToTab:c,viewMenu:l,tasks:u,onClearTasks:d,onCancelTask:f,activityOpen:p,onActivityOpenChange:m,panel:h,onPanelChange:g,trayCount:_,trayVisible:v,onToggleTray:y,split:b,canSplit:x,onToggleSplit:S,details:C,canDetails:w,onToggleDetails:T,shortcuts:E,currentFolder:D,groups:A=[],selectedTabs:ee,onToggleGroup:te,onTabContextMenu:ne,onGroupContextMenu:re,onTabSelect:ie,onReorderGroup:ae,onReorderToEnd:j,onReorderGroupToEnd:oe,savedGroups:M=[],onRestoreSavedGroup:ce,onOpenHistory:le}){let ue=O(),de=k(),fe=se(),[pe,me]=(0,U.useState)({left:!1,right:!1}),[he,ge]=(0,U.useState)(null),[_e,ve]=(0,U.useState)(null),[N,ye]=(0,U.useState)(null),[P,be]=(0,U.useState)(null),[xe,Se]=(0,U.useState)(`before`),[Ce,we]=(0,U.useState)(null),[Te,Ee]=(0,U.useState)(null),F=(0,U.useRef)(null),De=(0,U.useRef)(null),Oe=(0,U.useRef)(null),ke=e.find(e=>e.id===t)?.kind,Ae=ke===`files`||ke===`recycle`||ke===`gallery`,je=(0,U.useCallback)(()=>{let e=De.current;if(!e)return;let t=e.scrollLeft>1,n=e.scrollLeft+e.clientWidth<e.scrollWidth-1;me(e=>e.left===t&&e.right===n?e:{left:t,right:n})},[]);(0,U.useEffect)(()=>{je();let e=De.current;if(!e)return;let t=new ResizeObserver(je);return t.observe(e),()=>t.disconnect()},[je,e.length]),(0,U.useEffect)(()=>()=>{F.current&&window.clearTimeout(F.current.timer)},[]),(0,U.useEffect)(()=>{Oe.current?.scrollIntoView({behavior:`smooth`,block:`nearest`,inline:`nearest`})},[t]);let Me=e=>De.current?.scrollBy({left:e,behavior:`smooth`}),Ne=()=>{F.current&&window.clearTimeout(F.current.timer),F.current=null,be(null)},Pe=(0,U.useRef)(void 0),Fe=()=>{window.clearTimeout(Pe.current),Pe.current=void 0,ye(null)},Ie=()=>{Ce||(window.clearTimeout(Pe.current),Pe.current=window.setTimeout(()=>ye(null),160))},Le=()=>{window.clearTimeout(Pe.current),Pe.current=void 0},Re=(e,t)=>{if(!e.collapsed)return;let n=t.getBoundingClientRect();ye({id:e.id,left:Math.max(8,Math.min(n.left,window.innerWidth-288)),top:n.bottom+5})};(0,U.useEffect)(()=>()=>window.clearTimeout(Pe.current),[]),(0,U.useEffect)(()=>{N&&!A.find(e=>e.id===N.id)?.collapsed&&ye(null)},[A,N]);let ze=e=>e.groupId?A.find(t=>t.id===e.groupId):void 0,I=[],Be=new Map;for(let n of e){let e=ze(n);if(!e){I.push({kind:`tab`,tab:n});continue}let r=Be.get(e.id);r||(r={kind:`group`,group:e,tabs:[]},Be.set(e.id,r),I.push(r)),e.collapsed&&n.id!==t||r.tabs.push(n)}let Ve=e=>(0,Y.jsxs)(Uy,{$active:e.id===t,$dragging:he===e.id,$dropTarget:P===e.id,$dropAfter:xe===`after`,$pinned:!!e.pinned,$selected:ee?.has(e.id)??!1,$split:!!e.split,draggable:!0,onDragEnter:t=>{if(!Cc(t.dataTransfer)||!Dy(e)||(t.preventDefault(),F.current?.id===e.id))return;Ne(),be(e.id);let n=window.setTimeout(()=>{i(e.id),F.current=null},500);F.current={id:e.id,timer:n}},onDragLeave:t=>{let n=t.relatedTarget;n instanceof Node&&t.currentTarget.contains(n)||(F.current?.id===e.id||P===e.id)&&Ne()},onDragEnd:()=>{ge(null),Ne()},onDragOver:t=>{if(_e||he){if(e.id!==he&&e.groupId!==_e){let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2?`after`:`before`;(P!==e.id||xe!==r)&&(be(e.id),Se(r))}t.preventDefault()}else Cc(t.dataTransfer)&&Dy(e)&&(t.preventDefault(),t.dataTransfer.dropEffect=t.ctrlKey?`copy`:`move`)},onDragStart:()=>ge(e.id),onDrop:t=>{t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2;if(_e)ae?.(_e,e.id,r),ve(null);else if(he)s(he,e.id,r,e.groupId??null);else if(Dy(e)&&Cc(t.dataTransfer)){let{paths:n,move:r}=wc(t);n.length>0&&(i(e.id),c(n,e.path,!t.ctrlKey&&r))}ge(null),Ne()},onClick:t=>{ie?ie(e.id,t):i(e.id)},onContextMenu:t=>{t.preventDefault(),ne?.(e.id,t.clientX,t.clientY)},ref:e.id===t?Oe:void 0,title:e.path||e.title,type:`button`,children:[(0,Y.jsx)(Oy,{tab:e}),!e.pinned&&(0,Y.jsx)(Wy,{children:e.title}),!e.pinned&&e.partner&&(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(Gy,{children:`|`}),(0,Y.jsx)(ky,{place:e.partner.place}),(0,Y.jsx)(Wy,{children:e.partner.title})]}),!e.pinned&&(0,Y.jsx)(Ky,{"data-shortcut":Yr(E.closeTab),onClick:t=>{t.stopPropagation(),a(e.id)},title:ue(`close_tab`),children:(0,Y.jsx)(Sy,{})})]},e.id),He={onDragOver:e=>{(he||_e)&&e.preventDefault()},onDrop:e=>{(he||_e)&&(e.preventDefault(),_e?(oe?.(_e),ve(null)):he&&(j?.(he),ge(null),Ne()))}};return(0,Y.jsxs)(Ay,{children:[(0,Y.jsx)(jy,{children:(0,Y.jsx)(fn,{size:19})}),(0,Y.jsxs)(My,{children:[pe.left&&(0,Y.jsx)(Hy,{onClick:()=>Me(-180),title:ue(`scroll_tabs_left`),type:`button`,children:(0,Y.jsx)(by,{})}),(0,Y.jsx)(Ny,{onScroll:je,onWheel:e=>{let t=De.current;!t||t.scrollWidth<=t.clientWidth||t.scrollBy({left:e.deltaY||e.deltaX,behavior:`smooth`})},ref:De,children:I.map(t=>t.kind===`group`?(0,Y.jsxs)(Py,{$color:t.group.color,children:[(0,Y.jsxs)(Fy,{$collapsed:t.group.collapsed,draggable:!0,onClick:()=>{Fe(),te?.(t.group.id)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),Fe(),re?.(t.group.id,e.clientX,e.clientY)},onDragEnd:()=>ve(null),onDragOver:e=>{(_e&&_e!==t.group.id||he)&&e.preventDefault()},onDragStart:e=>{ve(t.group.id),e.dataTransfer.effectAllowed=`move`},onDrop:n=>{let r=e.filter(e=>e.groupId===t.group.id),i=n.currentTarget.getBoundingClientRect(),a=n.clientX>i.left+i.width/2,o=a?r[r.length-1]:r[0];if(_e){if(_e===t.group.id)return;n.preventDefault(),o&&ae?.(_e,o.id,a),ve(null)}else he&&!r.some(e=>e.id===he)&&(n.preventDefault(),o&&s(he,o.id,a,t.group.id),ge(null))},onPointerEnter:e=>Re(t.group,e.currentTarget),onPointerLeave:Ie,title:t.group.collapsed?ue(`expand_group`):ue(`collapse_group`),type:`button`,children:[(0,Y.jsx)(Iy,{style:{background:t.group.color}}),(0,Y.jsx)(Ly,{children:t.group.name}),(0,Y.jsx)(Ry,{children:t.group.count}),(0,Y.jsx)(zy,{$collapsed:t.group.collapsed,children:(0,Y.jsx)(xy,{})})]}),t.tabs.map(Ve)]},`group-${t.group.id}`):Ve(t.tab))}),pe.right&&(0,Y.jsx)(Hy,{onClick:()=>Me(180),title:ue(`scroll_tabs_right`),type:`button`,children:(0,Y.jsx)(xy,{})}),(0,Y.jsx)(Jy,{"data-shortcut":Yr(E.newTab),onClick:o,title:ue(`new_tab`),type:`button`,children:(0,Y.jsx)(an,{size:13})}),(0,Y.jsx)(qy,{...He})]}),N&&(()=>{let t=A.find(e=>e.id===N.id),n=t?e.filter(e=>e.groupId===t.id):[];return!t||n.length===0?null:(0,ea.createPortal)((0,Y.jsx)(By,{onPointerEnter:Le,onPointerLeave:Ie,style:{left:N.left,top:N.top},children:n.map(e=>(0,Y.jsxs)(Vy,{$drop:Te?.id===e.id?Te.after?`after`:`before`:null,$dragging:Ce===e.id,draggable:!0,onClick:()=>{Fe(),i(e.id)},onDragEnd:()=>{we(null),Ee(null)},onDragOver:t=>{if(!Ce||Ce===e.id)return;t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientY>n.top+n.height/2;(Te?.id!==e.id||Te.after!==r)&&Ee({id:e.id,after:r}),Le()},onDragStart:t=>{we(e.id),t.dataTransfer.effectAllowed=`move`,Le()},onDrop:n=>{if(!Ce||Ce===e.id)return;n.preventDefault();let r=n.currentTarget.getBoundingClientRect();s(Ce,e.id,n.clientY>r.top+r.height/2,t.id),we(null),Ee(null),Le()},type:`button`,children:[(0,Y.jsx)(Oy,{tab:e}),(0,Y.jsx)(`span`,{children:e.title})]},e.id))}),document.body)})(),(0,Y.jsx)(Yy,{...fe,...He}),(0,Y.jsxs)(Xy,{children:[(0,Y.jsx)(Qy,{$active:b,"data-shortcut":Yr(E.splitView),disabled:!x,onClick:S,title:ue(b?`close_split_view`:`split_view`),type:`button`,children:(0,Y.jsx)(Zt,{size:15})}),(0,Y.jsx)(Qy,{$active:C,"data-shortcut":Yr(E.detailsPanel),disabled:!w,onClick:T,title:ue(C?`hide_details_panel`:`show_details_panel`),type:`button`,children:(0,Y.jsx)(On,{size:15})}),(0,Y.jsxs)(Zy,{$active:v,"data-shortcut":Yr(E.fileTray),onClick:y,title:ue(v?`hide_file_tray`:`show_file_tray`),type:`button`,children:[(0,Y.jsx)(Hn,{size:14}),_>0&&(0,Y.jsx)(m_,{children:_>9?`9+`:_})]}),(0,Y.jsx)(Qg,{tabs:e,groups:A,savedGroups:M,onSelect:e=>i(e),onRestoreGroup:e=>ce?.(e),onOpenHistory:e=>le?.(e),open:h===`tabs`,onOpenChange:e=>g(e?`tabs`:null)}),(0,Y.jsx)(Gg,{onRestore:r,tabs:n,open:h===`closedTabs`,onOpenChange:e=>g(e?`closedTabs`:null),shortcut:Yr(E.closedTabsPanel)}),(0,Y.jsx)(F_,{open:h===`history`,onOpenChange:e=>g(e?`history`:null),shortcut:Yr(E.historyPanel)}),(0,Y.jsx)(Iv,{currentFolder:D,open:h===`share`,onOpenChange:e=>g(e?`share`:null),shortcut:Yr(E.sharePanel)}),(0,Y.jsx)(h_,{tasks:u,onClear:d,onCancel:f,open:p,onOpenChange:m,shortcut:Yr(E.statusCenter)}),(0,Y.jsx)(ay,{...l,disabled:!Ae,open:h===`view`,onOpenChange:e=>g(e?`view`:null),shortcut:Yr(E.viewMenu)}),(0,Y.jsx)($y,{onClick:de.minimize,title:ue(`minimize`),type:`button`,children:(0,Y.jsx)(Cy,{})}),(0,Y.jsx)($y,{onClick:de.toggleMaximize,title:de.maximized?ue(`restore`):ue(`maximize`),type:`button`,children:de.maximized?(0,Y.jsx)(Ty,{}):(0,Y.jsx)(wy,{})}),(0,Y.jsx)(eb,{onClick:de.close,title:ue(`close`),type:`button`,children:(0,Y.jsx)(Sy,{})})]})]})}function Dy(e){return e.kind===`files`&&(!y(e.path)||x(e.path))}function Oy({tab:e}){switch(e.kind){case`home`:return(0,Y.jsx)(Gn,{size:13});case`settings`:return(0,Y.jsx)(dn,{size:13});case`recycle`:return(0,Y.jsx)(Gt,{size:13});default:return e.archive?(0,Y.jsx)(Qn,{size:13}):(0,Y.jsx)(ky,{place:e.place})}}function ky({place:e}){return e?(0,Y.jsx)(xs,{place:e,size:13}):(0,Y.jsx)(B,{size:13})}var Ay=C.header`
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
`,jy=C.span`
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
`,My=C.div`
    display: flex;
    align-items: flex-end;
    gap: 4px;
    min-width: 0;
    flex: 0 1 auto;
    margin-left: 10px;
    padding-top: 5px;
`,Ny=C.div`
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
`,Py=C.div`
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
`,Fy=C.button`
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
`,Iy=C.span`
    width: 8px;
    height: 8px;
    flex-shrink: 0;
    border-radius: 50%;
`,Ly=C.span`
    max-width: 92px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ry=C.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,zy=C.span`
    display: grid;
    place-items: center;
    transform: rotate(${({$collapsed:e})=>e?`0deg`:`90deg`});
    transition: transform 120ms ease;

    svg {
        width: 9px;
        height: 9px;
        stroke-width: 1.4;
    }
`,By=C.div`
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
    ${bn}
`,Vy=C.button`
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
`,Hy=C.button`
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
`,Uy=C.button`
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
`,Wy=C.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Gy=C.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    opacity: 0.7;
`,Ky=C.span`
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
`,qy=C.div`
    flex: 1;
    min-width: 12px;
    align-self: stretch;
`,Jy=C.button`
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
`,Yy=C.div`
    flex: 1;
    min-width: 28px;
`,Xy=C.div`
    display: flex;
    flex-shrink: 0;
`,Zy=C.button`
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
`,Qy=C.button`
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
`,$y=C.button`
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
`,eb=C($y)`
    &:hover {
        background: #e81123;
        color: #fff;
    }
`;function tb(){let[e,t]=(0,U.useState)(null),n=(0,U.useRef)(null),r=(0,U.useRef)(void 0);return(0,U.useEffect)(()=>{let e=()=>{window.clearTimeout(r.current),r.current=void 0},i=()=>{e(),n.current=null,t(null)},a=e=>{let t=e.getAttribute(`title`);t!==null&&(e.setAttribute(`data-tooltip`,t),e.removeAttribute(`title`))},o=e=>{a(e),e.querySelectorAll(`[title]`).forEach(a)},s=new MutationObserver(e=>{for(let t of e)t.type===`attributes`?t.target instanceof Element&&a(t.target):t.addedNodes.forEach(e=>{e instanceof Element&&o(e)})});s.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:[`title`],childList:!0}),document.querySelectorAll(`[title]`).forEach(a);let c=e=>e instanceof Element?e.closest(`[data-tooltip]`):null,l=(i,a)=>{let o=i.getAttribute(`data-tooltip`)??``;if(o.length===0)return;let s=i.dataset.shortcut??``;n.current=i;let c=()=>{if(n.current!==i)return;let e=i.getBoundingClientRect();t({text:o,shortcut:s,center:e.left+e.width/2,top:e.top,bottom:e.bottom})};e(),a?c():r.current=window.setTimeout(c,350)},u=e=>{let t=c(e.target);t!==n.current&&(i(),t&&l(t,!1))},d=e=>{let t=n.current;t&&(e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||i())},f=e=>{let t=c(e.target);t&&t!==n.current&&(i(),l(t,!0))},p=()=>i();return window.addEventListener(`pointerover`,u),window.addEventListener(`pointerout`,d),window.addEventListener(`focusin`,f),window.addEventListener(`focusout`,p),window.addEventListener(`pointerdown`,i,!0),window.addEventListener(`blur`,i),window.addEventListener(`scroll`,i,!0),window.addEventListener(`resize`,i),()=>{s.disconnect(),i(),window.removeEventListener(`pointerover`,u),window.removeEventListener(`pointerout`,d),window.removeEventListener(`focusin`,f),window.removeEventListener(`focusout`,p),window.removeEventListener(`pointerdown`,i,!0),window.removeEventListener(`blur`,i),window.removeEventListener(`scroll`,i,!0),window.removeEventListener(`resize`,i)}},[]),e?(0,ea.createPortal)((0,Y.jsx)(nb,{tooltip:e}),document.body):null}function nb({tooltip:e}){let t=(0,U.useRef)(null),[n,r]=(0,U.useState)(()=>Math.max(8,e.center-120)),[i,a]=(0,U.useState)(()=>e.bottom+6);return(0,U.useLayoutEffect)(()=>{let n=t.current;if(!n)return;let i=n.getBoundingClientRect(),o=Math.max(8,window.innerWidth-i.width-8),s=e.bottom+6;r(Math.max(8,Math.min(e.center-i.width/2,o))),a(s+i.height<=window.innerHeight-8?s:Math.max(8,e.top-i.height-6))},[e]),(0,Y.jsxs)(rb,{ref:t,role:`tooltip`,style:{left:n,top:i},children:[(0,Y.jsx)(ib,{children:e.text}),e.shortcut&&(0,Y.jsx)(ab,{children:e.shortcut})]})}var rb=C.div`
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
    ${Xn}
`,ib=C.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 11px;
    line-height: 1.45;
`,ab=C.kbd`
    flex-shrink: 0;
    padding: 2px 6px;
    border: 1px solid var(--border-color-hover);
    border-radius: 4px;
    background: var(--bg-input);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    white-space: nowrap;
`,ob=[{id:`ui`,label:`interface`,sample:`Yet Another File Manager`,variable:`--font-sans`,fallback:`Inter`},{id:`title`,label:`titles`,sample:`Overview · Settings`,variable:`--font-title`,fallback:`interface`},{id:`names`,label:`file_names`,sample:`holiday-photo.jpg`,variable:`--font-names`,fallback:`interface`},{id:`details`,label:`details_panel`,sample:`Size · Modified · Attributes`,variable:`--font-details`,fallback:`interface`},{id:`path`,label:`address_bar`,sample:`C:\\Users\\me\\Documents`,variable:`--font-path`,fallback:`monospace`},{id:`mono`,label:`monospace`,sample:`const answer = 42;`,variable:`--font-mono`,fallback:`JetBrains Mono`},{id:`preview`,label:`text_preview`,sample:`The quick brown fox jumps over the lazy dog.`,variable:`--font-preview`,fallback:`monospace`}];function sb(e){return`"${e.replaceAll(`"`,``)}"`}function cb(e){let t=document.documentElement.style;for(let n of ob){let r=e?.[n.id]?.trim();r?t.setProperty(n.variable,`${sb(r)}, var(--font-cjk)`):t.removeProperty(n.variable)}}async function lb(){return E.available?(await E.request(`app.fonts`)).fonts??[]:[]}var ub=[{id:`original`,label:`original_location`},{id:`deleted`,label:`date_deleted`},{id:`size`,label:`size`},{id:`type`,label:`type`}],db=`yafm.recycle.columns`,fb=`yafm.recycle.preview`,pb=`yafm.recycle.mode`,mb=`yafm.recycle.gridSize`,hb=`yafm.recycle.iconSize`;function gb(){let e=zi(db),t=ub.map(e=>e.id);return Array.isArray(e)?t.filter(t=>e.includes(t)):t}function _b(e){Bi(db,e)}function vb(){return zi(fb)??!0}function yb(e){Bi(fb,e)}function bb(){return zi(pb)===`grid`?`grid`:`list`}function xb(e){Bi(pb,e)}function Sb(){return Li(mb,148)}function Cb(e){Ri(mb,e)}function wb(){return Li(hb,18)}function Tb(e){Ri(hb,e)}function Eb({deviceName:e,code:t,onAccept:n,onReject:r}){let i=O(),a=(0,U.useRef)(null);return Fe({onCancel:r,onConfirm:n,initialFocus:a}),(0,ea.createPortal)((0,Y.jsx)(kn,{$zIndex:4500,children:(0,Y.jsxs)(Db,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Y.jsxs)(Ob,{children:[(0,Y.jsx)(zt,{size:15}),i(`pair_for_sharing`)]}),(0,Y.jsx)(kb,{children:i(`device_wants_to_pair_with_this_device_for_sharing_folders`,{device:e})}),(0,Y.jsx)(Ab,{children:t}),(0,Y.jsx)(jb,{children:i(`check_that_the_other_device_shows_the_same_code_before_accepting`)}),(0,Y.jsxs)(Mb,{children:[(0,Y.jsx)(Nb,{onClick:r,type:`button`,children:i(`reject`)}),(0,Y.jsx)(Pb,{onClick:n,ref:a,type:`button`,children:i(`accept`)})]})]})}),document.body)}var Db=C(Wn)`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(420px, 92vw);
    padding: 18px;
    background: var(--bg-elevated);
    box-shadow: var(--shadow-panel);
`,Ob=C(mn)`
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0;

    svg {
        color: var(--accent-primary);
    }
`,kb=C.p`
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.6;
`,Ab=C.div`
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
`,jb=C.p`
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,Mb=C(Jn)`
    margin-top: 4px;
`,Nb=C.button`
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
`,Pb=C(Nb)`
    border-color: transparent;
    background: var(--accent-primary);
    color: #fff;
    transition: border-color 130ms ease, color 130ms ease, filter 130ms ease;

    &:hover {
        background: var(--accent-primary);
        color: #fff;
        filter: brightness(1.08);
    }
`,Fb=new Map;function Ib(e,t){let n=[],r=t;for(;r&&r!==e;){let e=r.parentElement;if(!e)return``;n.push(`${r.tagName}:${Array.prototype.indexOf.call(e.children,r)}`),r=e}return n.reverse().join(`/`)}function Lb(e,t){if(t.length===0)return null;let n=e;for(let e of t.split(`/`)){let[t,r]=e.split(`:`),i=n?.children[Number(r)];if(!i||i.tagName!==t)return null;n=i}return n instanceof HTMLElement?n:null}function Rb(e,t,n){if(!(t instanceof HTMLElement)||!e.contains(t))return;let r=Ib(e,t);if(r.length===0)return;let i=Fb.get(n);i||(i=new Map,Fb.set(n,i)),t.scrollTop===0&&t.scrollLeft===0?i.delete(r):i.set(r,{top:t.scrollTop,left:t.scrollLeft})}function zb(e){Fb.delete(e)}function Bb(e,t){let n=Fb.get(t);if(!n||n.size===0)return()=>void 0;let r=new Map(n),i=new Set,a=Date.now()+15e3,o=!1,s=()=>{o=!0;for(let e of i)window.clearTimeout(e);i.clear(),e.removeEventListener(`wheel`,s,!0),e.removeEventListener(`pointerdown`,s,!0),e.removeEventListener(`touchstart`,s,!0),e.removeEventListener(`keydown`,s,!0)},c=()=>{if(o)return;let t=!1;for(let[n,i]of r){let r=Lb(e,n);if(!r){t=!0;continue}let a=Math.max(0,r.scrollHeight-r.clientHeight),o=Math.min(i.top,a);Math.abs(r.scrollTop-o)>1&&(r.scrollTop=o),i.left>0&&(r.scrollLeft=i.left),a<i.top&&(t=!0)}if(t&&Date.now()<a){let e=window.setTimeout(()=>{i.delete(e),c()},250);i.add(e)}};return e.addEventListener(`wheel`,s,{capture:!0,passive:!0}),e.addEventListener(`pointerdown`,s,{capture:!0,passive:!0}),e.addEventListener(`touchstart`,s,{capture:!0,passive:!0}),e.addEventListener(`keydown`,s,!0),c(),s}var Vb=C.button`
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
`,Hb=C.span`
    width: 1px;
    height: 20px;
    margin: 0 3px;
    background: var(--border-color);
`,Ub=`modulepreload`,Wb=function(e){return`/`+e},Gb={},Kb=function(e){return e.pathname.endsWith(`.css`)},qb=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},Jb=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Wb(t,n);let r=s(t),i=Kb(r);return qb(Gb,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:Ub,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Yb=(0,U.lazy)(()=>Jb(()=>import(`./OverviewView-CwEPF9f_.js`).then(e=>e.n).then(e=>({default:e.OverviewView})),__vite__mapDeps([0,1,2,3,4,5,6,7]))),Xb=(0,U.lazy)(()=>Jb(()=>import(`./SettingsView-Bylzntrr.js`).then(e=>({default:e.SettingsView})),__vite__mapDeps([8,1,3,4,2,5,6]))),Zb=(0,U.lazy)(()=>Jb(()=>import(`./GalleryView-DgJcjTPz.js`).then(e=>e.n).then(e=>({default:e.GalleryView})),__vite__mapDeps([9,1,3,4,2,5]))),Qb=(0,U.lazy)(()=>Jb(()=>import(`./RecycleView-DYGxXfS9.js`).then(e=>({default:e.RecycleView})),__vite__mapDeps([10,1,3,4,2,5,6]))),$b=(0,U.lazy)(()=>Jb(()=>import(`./HistoryView-DQy80QzX.js`).then(e=>({default:e.HistoryView})),__vite__mapDeps([11,1,3,4,2,5,7]))),ex=0,tx=new Set;function nx(e){tx.add(e),E.send({type:`app.navigate.done`,payload:{path:e}})}var rx=20,ix=[`#4f8cff`,`#a855f7`,`#ec4899`,`#ef4444`,`#f59e0b`,`#22c55e`,`#14b8a6`,`#94a3b8`],ax=[`blue`,`purple`,`pink`,`red`,`orange`,`yellow`,`green`,`teal`];function ox(){return`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}var sx=4e3,cx=2e4,lx=[{value:`0`,label:`auto`},{value:`932`,label:`japanese_cp932`},{value:`936`,label:`simplified_chinese_cp936`},{value:`950`,label:`traditional_chinese_cp950`},{value:`949`,label:`korean_cp949`},{value:`1252`,label:`western_cp1252`},{value:`1250`,label:`central_european_cp1250`},{value:`1251`,label:`cyrillic_cp1251`},{value:`866`,label:`russian_dos_cp866`},{value:`1254`,label:`turkish_cp1254`},{value:`1253`,label:`greek_cp1253`},{value:`1256`,label:`arabic_cp1256`},{value:`1255`,label:`hebrew_cp1255`},{value:`1257`,label:`baltic_cp1257`},{value:`874`,label:`thai_cp874`},{value:`65001`,label:`utf_8`}];function ux(e){return e.history[e.index]??Vf(`home`)}function dx(e){return Hf(ux(e))??`files`}function fx(e){let t=ux(e);return Hf(t)?``:e.listing?.path||t}function px(e){let t=e.tabs.find(t=>t.id===e.activeId);return e.activePane!==`secondary`||!t?.splitWith||dx(t)!==`files`?e.activeId:e.tabs.find(e=>e.id===t.splitWith)?.id??e.activeId}function mx(e){return{x:Math.max(0,Math.min(e.x,window.innerWidth-320)),y:Math.max(38,Math.min(e.y,window.innerHeight-100))}}function hx(e,t){return{mode:e.view?.mode??t.mode,iconSize:e.view?.iconSize||t.iconSize||We().iconSize,gridSize:e.view?.gridSize||t.gridSize||We().gridSize,sort:e.view?.sort??We().sort,sortDescending:e.view?.sortDescending??We().sortDescending,columns:t.columns??We().columns??[]}}function gx(e=Vf(`home`)){return ex+=1,{id:`tab-${ex}`,listing:null,loading:!Hf(e),error:null,history:[e],index:0,fresh:!0,view:null}}function _x(e){return e instanceof Error?e.message:String(e)}function vx(e){let t=Yc(e);if(t){if(t.path.length===0)return null;let e=t.path.split(`/`).slice(0,-1).join(`/`);return Xc(t.deviceId,t.shareId,e)}let n=e.replace(/[\\/]+$/,``);if(n.length===0)return null;let r=Math.max(n.lastIndexOf(`\\`),n.lastIndexOf(`/`));return r<0?null:r===2&&n[1]===`:`?`${n.slice(0,2)}\\`:n.slice(0,r)}function yx(e){let t=v(e),n=t.toLowerCase(),r=[`.tar.gz`,`.tar.bz2`,`.tar.xz`].find(e=>n.endsWith(e));if(r)return t.slice(0,-r.length);let i=t.lastIndexOf(`.`);return i>0?t.slice(0,i):t}function bx(e){return y(e)?ze(e):void 0}function xx(e,t){let n=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0);return b(e,t.entries.length,`k_1_item_size`,`count_items_size`,{size:h(n)})}function Sx(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function Cx(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function wx(){let e=O(),[t,r]=(0,U.useState)(()=>[gx()]),[o,c]=(0,U.useState)(()=>t[0].id),[u,d]=(0,U.useState)(()=>new Set([t[0].id])),f=(0,U.useRef)(t[0].id),[m,h]=(0,U.useState)([]),[C,w]=(0,U.useState)([]),[T,D]=(0,U.useState)(null),[k,A]=(0,U.useState)(null),[ne,re]=(0,U.useState)(null),[ae,oe]=(0,U.useState)(()=>{let e=Li(`yafm.split.ratio`,.5);return e>=.2&&e<=.8?e:.5}),[se,ue]=(0,U.useState)([]),[me,N]=(0,U.useState)([]),[xe,Se]=(0,U.useState)(null),[we,F]=(0,U.useState)(null),[De,je]=(0,U.useState)(null),Me=M(),Fe=tt(),[Le,Ve]=(0,U.useState)(null);(0,U.useEffect)(()=>(vt(e=>Ve(e)),()=>vt(null)),[]),(0,U.useEffect)(()=>{if(!Le)return;let t=null,n=!0;return Mr(Le.move?`move`:`copy`,e(`copy_conflicts`)).then(e=>{n?t=e:Nr(e)},()=>void 0),()=>{n=!1,Nr(t)}},[Le]);let[He,Ge]=(0,U.useState)(Qr),[Je,L]=(0,U.useState)(0),[Ze,$e]=(0,U.useState)(0),[et,nt]=(0,U.useState)(0),[rt,at]=(0,U.useState)(Qr),[ot,st]=(0,U.useState)(0),[ct,lt]=(0,U.useState)(0),[dt,ft]=(0,U.useState)(0),[pt,mt]=(0,U.useState)(0),gt=(0,U.useRef)(pt);gt.current=pt;let[_t,Ct]=(0,U.useState)([]),[Dt,Ot]=(0,U.useState)(10),[R,kt]=(0,U.useState)(null),Mt=ie(s(R?.themeMode)),Nt=(0,U.useMemo)(()=>(R?.favorites??[]).map(e=>i(e.path)),[R?.favorites]),[Pt,Ft]=(0,U.useState)(0),[z,It]=(0,U.useState)(()=>Rr()),[Lt,Rt]=(0,U.useState)(0),[zt,Vt]=(0,U.useState)(0),[Ht,Ut]=(0,U.useState)(0),[Wt,B]=(0,U.useState)(!0),[Kt,qt]=(0,U.useState)(()=>{let e=Li(`yafm.preview.width`,320);return e>=220?e:320}),[V,Jt]=(0,U.useState)(null),[Yt,Zt]=(0,U.useState)(null),[$t,en]=(0,U.useState)({kind:null,info:null}),[tn,nn]=(0,U.useState)(`primary`),[rn,on]=(0,U.useState)(null),[cn,ln]=(0,U.useState)(null),[H,un]=(0,U.useState)(null),[fn,pn]=(0,U.useState)(null),[mn,vn]=(0,U.useState)(null),[yn,bn]=(0,U.useState)({primary:0,secondary:0}),[xn,Sn]=(0,U.useState)({primary:null,secondary:null}),[Cn,Tn]=(0,U.useState)(null),[En,Dn]=(0,U.useState)([]),[On,kn]=(0,U.useState)({}),[An,jn]=(0,U.useState)(!1),[Nn,Pn]=(0,U.useState)(null),In=(0,U.useRef)(null),[Rn,zn]=(0,U.useState)(null),[Bn,Vn]=(0,U.useState)(``),Un=(0,U.useRef)([]),Wn=(0,U.useRef)([]),[Gn,Kn]=(0,U.useState)([]),[qn,Jn]=(0,U.useState)([]),[Yn,Xn]=(0,U.useState)(!1),[er,tr]=(0,U.useState)(gb),[rr,ar]=(0,U.useState)(vb),[or,sr]=(0,U.useState)(bb),[cr,lr]=(0,U.useState)(Sb),[W,ur]=(0,U.useState)(wb),pr=(0,U.useCallback)(e=>{tr(e),_b(e)},[]),mr=(0,U.useCallback)(e=>{ar(e),yb(e)},[]),hr=(0,U.useCallback)(e=>{e.mode&&(sr(e.mode),xb(e.mode)),e.gridSize!==void 0&&(lr(e.gridSize),Cb(e.gridSize)),e.iconSize!==void 0&&(ur(e.iconSize),Tb(e.iconSize))},[]),gr=(0,U.useMemo)(()=>Yn?new Set(qn.map(e=>e.path)):new Set,[qn,Yn]),[_r,vr]=(0,U.useState)(!1),[br,xr]=(0,U.useState)([]),[Sr,Cr]=(0,U.useState)(null),wr=(0,U.useRef)(0),[Tr,Er]=(0,U.useState)(()=>{let e=zi(`yafm.tray.position`);return typeof e?.x==`number`&&typeof e?.y==`number`?mx({x:e.x,y:e.y}):mx({x:Math.max(20,window.innerWidth-340),y:110})}),Dr=(0,U.useCallback)(()=>{Er(e=>mx(e)),vr(!0)},[]),G=t.find(e=>e.id===o)??t[0],K=dx(G),Or=ux(G),q=fx(G),Ir=K===`files`?G.listing?.parent??vx(q):null,Lr=G.splitWith?t.find(e=>e.id===G.splitWith):void 0,zr=K===`files`&&Lr!==void 0,Br=Lr?fx(Lr):``,Vr=Lr?Lr.listing?.parent??vx(Br):null,Wr=zr&&Lr&&tn===`secondary`?Lr:G,Jr=R?.defaultView??We(),Xr=hx(Wr,Jr);(0,U.useEffect)(()=>{g(R?.accentColor,R?.secondaryColor,Mt)},[R?.accentColor,R?.secondaryColor,Mt]),(0,U.useEffect)(()=>{cb(R?.fonts)},[R?.fonts]),(0,U.useEffect)(()=>{l(R?.timeFormat,R?.timeFormatPattern),_(R?.relativeTime,R?.relativeTimeWindowMinutes)},[R?.timeFormat,R?.timeFormatPattern,R?.relativeTime,R?.relativeTimeWindowMinutes]),(0,U.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!R?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[R?.backgroundSource]),(0,U.useEffect)(()=>(Ce(e=>new Promise(t=>{Cr({id:++wr.current,prompt:e,resolve:t})})),()=>Ce(null)),[]),(0,U.useEffect)(()=>{nn(`primary`)},[o]),(0,U.useEffect)(()=>{at(Qr),lt(0),ft(0)},[K]),(0,U.useEffect)(()=>{lt(0)},[rt.query,rt.matchCase,rt.regex]),(0,U.useEffect)(()=>{lt(e=>dt===0?0:Math.min(e,dt-1))},[dt]);let $r=Xr.columns.includes(`linkCount`),ei=(0,U.useMemo)(()=>{let e={},t=vs(R),n={};for(let[e,t]of Object.entries(R?.placeNames??{}))n[i(e)]=t;for(let t of se)e[i(t.path)]=t;for(let r of t)if(r.kind===`quick`&&r.id!==`quick`)for(let t of r.places??[]){let r=i(t),a=se.find(e=>i(e.path)===r);e[r]={name:n[r]??a?.name??(v(t)||t),path:t,kind:`folder`,icon:a?.icon??R?.placeIcons?.[t]??null}}return e},[se,R]),ti=If(),ni=(0,U.useMemo)(()=>({places:ei,useIcons:R?.systemIcons===!1}),[ei,R?.systemIcons]),ri=R?.defaultView?.showImages??We().showImages,ii=R?.defaultView?.imageStripHeight??We().imageStripHeight,ai=K===`home`?(0,Y.jsx)(wn,{size:13}):K===`settings`?(0,Y.jsx)(dn,{size:13}):K===`recycle`?(0,Y.jsx)(Gt,{size:13}):K===`gallery`?(0,Y.jsx)(hn,{size:13}):K===`history`?(0,Y.jsx)(Mn,{size:13}):void 0,oi=He.open&&He.query.length>0,ci=(0,U.useDeferredValue)(He),li=(0,U.useMemo)(()=>oi&&Wr.listing?Wr.listing.entries.filter(e=>si(e.isDirectory?_i(ni,e.fullPath,e.name):e.name,ci)).map(e=>e.fullPath):[],[oi,ci,Wr.listing,ni]);(0,U.useEffect)(()=>{L(0)},[He.query,He.matchCase,He.regex,Wr.listing?.path]);let ui=li.length===0?-1:Math.min(Je,li.length-1);(0,U.useEffect)(()=>{d(e=>e.has(o)?e:new Set([o]))},[o]);let di=(0,U.useRef)(null),fi=(0,U.useRef)(Wr.id);fi.current=Wr.id;let pi=Wr.id,hi=ux(Wr);(0,U.useEffect)(()=>{let e=di.current;if(!e)return;let t=t=>Rb(e,t.target,fi.current);return e.addEventListener(`scroll`,t,!0),()=>e.removeEventListener(`scroll`,t,!0)},[]);let vi=(0,U.useRef)(null);(0,U.useEffect)(()=>{let e=vi.current;vi.current={id:pi,location:hi},e&&e.id===pi&&e.location!==hi&&zb(pi)},[pi,hi]),(0,U.useEffect)(()=>{let e=di.current;if(e)return Bb(e,pi)},[pi,hi]);let yi=(0,U.useCallback)(()=>{Ge(e=>({...e,open:!1,query:``})),L(0)},[]),bi=(0,U.useCallback)(()=>{Ge(e=>({...e,open:!0})),$e(e=>e+1)},[]),xi=(0,U.useCallback)(()=>{at(e=>({...e,open:!0})),st(e=>e+1)},[]),Si=(0,U.useCallback)(()=>{at(Qr),lt(0),ft(0)},[]),Ci=(0,U.useCallback)(e=>{lt(t=>dt===0?0:(Math.min(t,dt-1)+e+dt)%dt)},[dt]),wi=(0,U.useCallback)(e=>{Ge(t=>({...t,open:!0,query:t.open?t.query+e:e})),$e(e=>e+1)},[]),Ti=(0,U.useCallback)(e=>{L(t=>li.length===0?0:(Math.min(t,li.length-1)+e+li.length)%li.length)},[li.length]),X=(0,U.useRef)({tabs:t,activeId:o,activePane:tn});X.current={tabs:t,activeId:o,activePane:tn};let Ei=(0,U.useRef)(R);Ei.current=R;let Di=(0,U.useRef)(!1),Oi=(0,U.useRef)([]),Z=(0,U.useCallback)((e,t)=>{r(n=>n.map(n=>n.id===e?{...n,...t(n)}:n))},[]),ki=(0,U.useRef)(new Map),Ai=(0,U.useCallback)(e=>{let t=(ki.current.get(e)??0)+1;return ki.current.set(e,t),()=>ki.current.get(e)===t},[]),ji=(0,U.useRef)(new Map),Mi=(0,U.useRef)(new Map),Ni=(0,U.useRef)(new Map),Pi=(0,U.useCallback)((e,t)=>{let n=Ni.current.get(e);if(!n)return t;let r=!1,i=t.map(e=>e.isEncrypted==null&&n[e.name]===!0?(r=!0,{...e,isEncrypted:!0}):e);return r?i:t},[]),Fi=(0,U.useCallback)(e=>{let t=ji.current.get(e.path),n=Mi.current.get(e.path),r=Pi(e.path,e.entries);return!t&&!n?r===e.entries?e:{...e,entries:r}:{...e,entries:r,folderSizes:{...e.folderSizes,...t},counts:{...e.counts,...n}}},[Pi]),Ii=(0,U.useCallback)((e,t)=>{E.available&&t&&e===px(X.current)&&E.send({type:`fs.focus`,payload:{path:t}})},[]),Vi=(0,U.useCallback)(async(e,t,n)=>{if(!(t&&Jc(t)))try{let r=(await Ye(t,$r)).listing;if(!n()||!r)return;Z(e,e=>e.loading?{listing:Fi({...r,total:r.entries.length,signature:0}),view:r.view??null}:{})}catch{}},[$r,Z,Fi]),Q=(0,U.useCallback)(async(e,t,r=!1)=>{let i=Ai(e);yi(),Ii(e,t);let a=!r||!X.current.tabs.find(t=>t.id===e)?.listing,o=!r&&t!==void 0;Z(e,e=>{if(!o)return{listing:r?e.listing:null,loading:!0,error:null,fresh:r&&e.fresh};let i=e.history[e.index],a=i!==void 0&&n(i,t);return{listing:null,loading:!0,error:null,fresh:!1,history:a?e.history:[...e.history.slice(0,e.index+1),t],index:a?e.index:e.index+1}});try{a&&Vi(e,t,i);let n=t&&Jc(t)?await cl(t,r?X.current.tabs.find(t=>t.id===e)?.listing?.signature??0:0):await Ke(t,!0,$r,gt.current,t?bx(t):void 0,e,r);if(!i())return;if(n.unchanged){Z(e,()=>({loading:!1}));return}Z(e,e=>({listing:Fi(n),view:n.view??null,loading:!1,fresh:!1,history:o?e.history.map((t,r)=>r===e.index?n.path:t):e.history,index:e.index})),!r&&!Jc(n.path)&&le(n.path).then(()=>Ft(e=>e+1))}catch(n){if(!i())return;let a=X.current.tabs.find(t=>t.id===e),o=t&&t.length>0?t:a?fx(a):``,s=vx(o),c=_x(n);if(o&&Pe(c)){let n=p(o),a=await I(n,!!ze(n));if(a){Ae(n,a),i()&&Q(e,t,r);return}}Z(e,e=>({listing:{path:o,parent:s,total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:c,...r?{}:{history:[...e.history.slice(0,e.index+1),o],index:e.index+1}}))}},[Ai,$r,Z,Ii,yi,Vi,Fi]),Ui=(0,U.useRef)(new Set),Wi=(0,U.useRef)(new Set),Gi=(0,U.useCallback)((e,t,n)=>Wi.current.has(e)?fr(t,n):t,[]),Ki=(0,U.useCallback)(async e=>{let t=X.current.tabs.find(t=>t.id===e),r=t?.listing;if(!t||dx(t)!==`files`||!r)return;let i=r.entries.length;if(i<=0||i>=(r.total??0)||qi.current.has(e))return;let a=`${e}|${r.path}|${i}`;if(Ui.current.add(a))try{let a=await de(r.path,i,r.view?.sort??`name`,r.view?.sortDescending??!1);Z(e,o=>{let s=o.listing;if(!s||!n(s.path,r.path)||s.entries.length!==i||s.view?.sort!==r.view?.sort)return{};let c=[...s.entries,...Pi(s.path,a.entries)],l=a.total,u=Gi(e,c,hx(t,Jr));return l>0&&u.length>=l&&Wi.current.delete(e),{listing:{...s,entries:u,total:l}}})}catch{}finally{Ui.current.delete(a)}},[Pi,Z,Gi,Jr]),qi=(0,U.useRef)(new Set),Ji=(0,U.useCallback)(async e=>{let t=X.current.tabs.find(t=>t.id===e),r=t?.listing;if(t&&dx(t)===`files`&&r&&!(r.entries.length>=(r.total??0))&&qi.current.add(e))try{let t=[],i=r.entries.length,a=r.total??0;for(;i<a;){let e=await de(r.path,i,r.view?.sort??`name`,r.view?.sortDescending??!1,void 0,Math.min(sx,Math.max(a-i,1)));if(e.entries.length===0)break;t.push(Pi(r.path,e.entries)),i+=e.entries.length,a=e.total}if(t.length===0)return;Z(e,i=>{let o=i.listing;return!o||!n(o.path,r.path)||o.entries.length!==r.entries.length?{}:(Wi.current.delete(e),{listing:{...o,entries:[...o.entries,...t.flat()],total:a}})})}catch{}finally{qi.current.delete(e)}},[Pi,Z]),Yi=(0,U.useCallback)(async e=>{await Ji(e)},[Ji]),Xi=Wr.id,Zi=dx(Wr),Qi=Wr.listing?.entries.length??0,$i=Wr.listing?.total??0;(0,U.useEffect)(()=>{He.open&&He.query.length!==0&&(Zi!==`files`||Qi>=$i||Ji(Xi))},[He.open,He.query,Xi,Zi,Qi,$i,Ji]),(0,U.useEffect)(()=>{if(Xr.mode!==`grid`||Zi!==`files`||Qi>=$i||$i>cx||Jc(Wr.listing?.path??``))return;let e=window.setTimeout(()=>void Ji(Xi),300);return()=>window.clearTimeout(e)},[Xr.mode,Xi,Zi,Qi,$i,Ji,Wr.listing?.path]);let ea=(0,U.useCallback)((e,t)=>{let n=Uf(t);n&&(Hf(n)?(yi(),Ai(e),Z(e,e=>({listing:null,loading:!1,error:null,fresh:!1,history:[...e.history.slice(0,e.index+1),n],index:e.index+1}))):Q(e,n))},[Ai,Q,Z,yi]),ta=(0,U.useCallback)(async(e,t,n)=>{if(yi(),Hf(t)){Ai(e),Z(e,()=>({index:n,listing:null,loading:!1,error:null}));return}let r=Ai(e);Ii(e,t),Z(e,()=>({index:n,listing:null,loading:!0,error:null}));try{Jc(t)||Vi(e,t,r);let n=Jc(t)?await cl(t):await Ke(t,!0,$r,gt.current,bx(t),e);if(!r())return;Z(e,()=>({listing:Fi(n),view:n.view??null,loading:!1}))}catch(i){if(!r())return;let a=_x(i);if(Pe(a)){let i=p(t),a=await I(i,!!ze(i));if(a){Ae(i,a),r()&&ta(e,t,n);return}}Z(e,()=>({listing:{path:t,parent:vx(t),total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:_x(i)}))}},[Ai,$r,Z,Ii,yi,Vi,Fi]),na=(0,U.useCallback)((e,t=!0,n=!0)=>{let{tabs:i,activeId:a}=X.current,o=(n?i.find(e=>e.id===a&&!e.hidden):void 0)?.group,s={...gx(e??Vf(`home`)),group:o};return r(e=>{if(!o||!e.some(e=>e.group===o))return[...e,s];let t=e.reduce((e,t,n)=>t.group===o?n:e,-1),n=[...e];return n.splice(t+1,0,s),n}),t&&c(s.id),e&&!Hf(e)&&Q(s.id,e),s.id},[Q]),ra=(0,U.useCallback)(e=>{for(let t of X.current.tabs)dx(t)===`files`&&n(fx(t),e)&&Q(t.id,e,!0)},[Q]),ia=(0,U.useCallback)((e,t)=>{let r=v(t);for(let i of X.current.tabs)i.listing?.entries.some(t=>n(t.fullPath,e))&&Z(i.id,i=>{let a=i.listing;if(!a)return{};let o=a.entries.map(i=>n(i.fullPath,e)?{...i,name:r,fullPath:t}:i);return{listing:{...a,entries:o,signature:a.signature+1}}})},[Z]),aa=(0,U.useRef)([]);(0,U.useEffect)(()=>{let e=new Set;for(let n of t){let t=n.listing?.path??n.history[n.index]??``;t&&y(t)&&e.add(i(p(t)))}let n=aa.current.filter(t=>!e.has(t));aa.current=[...e],n.length>0&&ve(n)},[t]);let oa=(0,U.useCallback)((e,t=!1)=>{t?na(Vf(e)):ea(X.current.activeId,Vf(e))},[na,ea]),sa=(0,U.useCallback)(()=>{let e=In.current;if(!e)return;let t=e.querySelector(`[data-sidebar-active="true"]`),n=e.querySelector(`button:not([disabled])`);(t??n)?.focus()},[]),ca=(0,U.useCallback)(e=>{let{tabs:t,activeId:n}=X.current,i=new Set(e);for(let e of t)i.has(e.id)&&e.splitWith&&i.add(e.splitWith);let a=t.filter(e=>i.has(e.id));if(a.length===0)return;let o=!1;for(let e of a)e.hidden||(o=!0,Wn.current.push(ux(e)),Wn.current.length>rx&&Wn.current.shift());o&&Kn([...Wn.current]);let s=t.filter(e=>!i.has(e.id));if(s.length===0){let e=gx();r([e]),c(e.id);return}let l=Math.max(t.findIndex(t=>t.id===e[0]),0);r(s),i.has(n)&&c(s[Math.min(l,s.length-1)].id)},[]),la=(0,U.useCallback)(e=>ca([e]),[ca]),ua=(0,U.useCallback)(()=>{let e=Wn.current.pop();if(!e)return;Kn([...Wn.current]);let t={...gx(e),fresh:!1};r(e=>[...e,t]),c(t.id),dx(t)===`files`&&Q(t.id,fx(t))},[Q]),da=(0,U.useCallback)(e=>{let t=Wn.current,n=t[e];if(!n)return;t.splice(e,1),Kn([...t]);let i={...gx(n),fresh:!1};r(e=>[...e,i]),c(i.id),dx(i)===`files`&&Q(i.id,fx(i))},[Q]),fa=(0,U.useCallback)(e=>{let t=X.current.tabs.find(t=>t.id===e);if(!t)return;let n={...gx(ux(t)),history:[...t.history],index:t.index,fresh:!1,view:t.view,pinned:t.pinned,group:t.group};r(t=>{let r=t.findIndex(t=>t.id===e);return r<0?[...t,n]:[...t.slice(0,r+1),n,...t.slice(r+1)]}),c(n.id),dx(n)===`files`&&Q(n.id,fx(n),!0)},[Q]),pa=(e,t)=>{if(t.ctrlKey||t.metaKey)d(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n.size===0&&n.add(e),n}),f.current=e;else{if(t.shiftKey&&f.current){let t=X.current.tabs.filter(e=>!e.hidden).map(e=>e.id),n=t.indexOf(f.current),r=t.indexOf(e);if(n>=0&&r>=0){d(new Set(t.slice(Math.min(n,r),Math.max(n,r)+1))),c(e);return}}d(new Set([e])),f.current=e,c(e)}},ma=(0,U.useCallback)((e,t)=>{r(n=>{let r=new Set(e),i=n.map(e=>r.has(e.id)?{...e,pinned:t,group:t?void 0:e.group}:e);if(!t)return i;let a=i.filter(e=>r.has(e.id));if(a.length===0)return n;let o=i.filter(e=>!r.has(e.id)),s=o.reduce((e,t,n)=>t.pinned?n:e,-1);return[...o.slice(0,s+1),...a,...o.slice(s+1)]})},[]),ha=(t,n)=>{let r={id:ox(),name:t.trim()||e(`group`),color:n??ix[m.length%ix.length],collapsed:!1};return h(e=>[...e,r]),r},ga=(e,t)=>{r(n=>{let r=new Set(e),i=n.filter(e=>r.has(e.id));if(i.length===0)return n;let a=n.filter(e=>!r.has(e.id)),o=i.map(e=>({...e,group:t??void 0,pinned:!t&&e.pinned})),s=n.findIndex(e=>r.has(e.id)),c=n.slice(0,s).filter(e=>!r.has(e.id)).length,l=t?a.reduce((e,n,r)=>n.group===t?r:e,-1):-1,u=l>=0?l+1:c;return[...a.slice(0,u),...o,...a.slice(u)]})},va=(e,t)=>h(n=>n.map(n=>n.id===e?{...n,name:t.trim()||n.name}:n)),ya=(e,t)=>h(n=>n.map(n=>n.id===e?{...n,color:t}:n)),ba=e=>{h(t=>t.map(t=>t.id===e?{...t,collapsed:!t.collapsed}:t))},xa=e=>{h(t=>t.filter(t=>t.id!==e)),r(t=>t.map(t=>t.group===e?{...t,group:void 0}:t))},Sa=e=>{let t=X.current.tabs.filter(t=>t.group===e);h(t=>t.filter(t=>t.id!==e)),t.length>0&&ca(t.map(e=>e.id))},Ca=e=>{let t=m.find(t=>t.id===e);if(!t)return;let n=X.current.tabs.filter(t=>t.group===e&&!t.hidden);if(n.length===0)return;let i={id:ox(),name:t.name,color:t.color,collapsed:!1},a=n.map(e=>({...gx(ux(e)),history:[...e.history],index:e.index,fresh:!1,view:e.view,group:i.id}));h(e=>[...e,i]),r(t=>{let n=t.reduce((t,n,r)=>n.group===e?r:t,-1),r=[...t];return r.splice(n+1,0,...a),r}),c(a[0].id);for(let e of a)dx(e)===`files`&&Q(e.id,fx(e),!0)},wa=e=>{let t=m.find(t=>t.id===e);if(!t)return;let n=X.current.tabs.filter(t=>t.group===e&&!t.hidden);n.length!==0&&(w(e=>[...e,{name:t.name,color:t.color,tabs:n.map(ux)}]),h(t=>t.filter(t=>t.id!==e)),ca(n.map(e=>e.id)))},Ta=e=>{let t=C[e];if(!t)return;let n={id:ox(),name:t.name,color:t.color,collapsed:!1},i=t.tabs.map(e=>({...gx(e),fresh:!1,group:n.id}));if(i.length!==0){h(e=>[...e,n]),r(e=>[...e,...i]),w(t=>t.filter((t,n)=>n!==e)),c(i[0].id);for(let e of i){if(dx(e)!==`files`)continue;let t=fx(e);Q(e.id,t,!0),Hf(t)||le(t).then(()=>Ft(e=>e+1))}}},Ea=(e,t)=>{if(!C[e]||t.length===0)return;let n=new Set(t),r=X.current.tabs.filter(e=>n.has(e.id)&&!e.hidden).map(ux);r.length!==0&&(w(t=>t.map((t,n)=>n===e?{...t,tabs:[...t.tabs,...r]}:t)),ca(t))},Da=e=>{let t={...gx(),group:e};r(n=>{let r=n.reduce((t,n,r)=>n.group===e?r:t,-1),i=[...n];return i.splice(r+1,0,t),i}),h(t=>t.map(t=>t.id===e?{...t,collapsed:!1}:t)),c(t.id)},ka=(e,t,n=!1)=>{r(r=>{let i=r.filter(t=>t.group===e),a=r.find(e=>e.id===t);if(i.length===0||!a||a.group===e)return r;let o=r.filter(t=>t.group!==e),s=o.findIndex(e=>e.id===t);if(s<0)return r;let c=n?s+1:s;return[...o.slice(0,c),...i,...o.slice(c)]})},Aa=e=>{r(t=>{let n=t.find(t=>t.id===e);return n?[...t.filter(t=>t.id!==e),{...n,group:void 0}]:t})},Ma=e=>{r(t=>{let n=t.filter(t=>t.group===e);return n.length===0?t:[...t.filter(t=>t.group!==e),...n]})},Na=(e,t)=>{let n=k;A(null),n&&(n.kind===`rename-group`?va(n.group,e):ga(n.tabs,ha(e,t).id))},Pa=n=>{let r=t.filter(e=>!e.hidden),i=r.find(e=>e.id===n);if(!i)return[];let a=r.filter(e=>u.has(e.id)).map(e=>e.id),o=a.includes(n)&&a.length>1?a:[n],s=o.length>1,c=o.every(e=>r.find(t=>t.id===e)?.pinned),l=o.filter(e=>r.find(t=>t.id===e)?.group),d=[{label:e(`new_group`),icon:(0,Y.jsx)(an,{size:14}),onSelect:()=>A({kind:`new-group`,tabs:o})},...m.map(e=>({label:e.name,icon:(0,Y.jsx)(Dx,{style:{background:e.color}}),checked:o.every(t=>r.find(e=>e.id===t)?.group===e.id),onSelect:()=>ga(o,e.id)}))];l.length>0&&d.push({label:e(`remove_from_group`),icon:(0,Y.jsx)(Bt,{size:14}),separatorBefore:!0,onSelect:()=>ga(o,null)}),C.forEach((t,n)=>{d.push({label:`${t.name} (${t.tabs.length})`,icon:(0,Y.jsx)(Ox,{$color:t.color}),onSelect:()=>Ea(n,o),...n===0?{group:e(`saved_groups`)}:{}})});let f=[];return s||f.push({label:e(`duplicate`),icon:(0,Y.jsx)(Qt,{size:14}),onSelect:()=>fa(i.id)}),f.push({label:s?`${e(c?`unpin_tabs`:`pin_tabs`)} (${o.length})`:i.pinned?e(`unpin_tab`):e(`pin_tab`),icon:(0,Y.jsx)(_n,{size:14}),onSelect:()=>ma(o,!c)}),f.push({label:e(`group`),icon:(0,Y.jsx)(Hn,{size:16}),children:d,onSelect:()=>void 0}),f.push({label:s?`${e(`close_tabs`)} (${o.length})`:e(`close_tab`),icon:(0,Y.jsx)(Bt,{size:14}),separatorBefore:!0,danger:!0,onSelect:()=>{for(let e of o)la(e)}}),f},Fa=(e,t,n)=>{u.has(e)||(d(new Set([e])),f.current=e),D({x:t,y:n,tab:e})},Ia=t=>{let n=m.find(e=>e.id===t);return n?[{label:e(`new_tab_in_group`),icon:(0,Y.jsx)(an,{size:14}),onSelect:()=>Da(n.id)},{label:e(`duplicate_group`),icon:(0,Y.jsx)(Qt,{size:14}),onSelect:()=>Ca(n.id)},{label:e(`save_group`),icon:(0,Y.jsx)(Qn,{size:14}),onSelect:()=>wa(n.id)},{label:e(`rename_group`),icon:(0,Y.jsx)($n,{size:14}),separatorBefore:!0,onSelect:()=>A({kind:`rename-group`,group:n.id,value:n.name})},{label:n.collapsed?e(`expand_group`):e(`collapse_group`),icon:(0,Y.jsx)(Xt,{size:12}),onSelect:()=>ba(n.id)},{label:e(`color`),icon:(0,Y.jsx)(Ln,{size:16}),children:ix.map((t,r)=>({label:e(ax[r]),icon:(0,Y.jsx)(Dx,{style:{background:t}}),checked:n.color===t,onSelect:()=>ya(n.id,t)})),onSelect:()=>void 0},{label:e(`ungroup`),icon:(0,Y.jsx)(Bt,{size:14}),separatorBefore:!0,onSelect:()=>xa(n.id)},{label:e(`delete_group`),icon:(0,Y.jsx)(Gt,{size:14}),danger:!0,onSelect:()=>Sa(n.id)}]:[]},La=(0,U.useCallback)((e,t=!1)=>{t?na(e):ea(px(X.current),e??Vf(`home`))},[ea,na]),Ra=(0,U.useCallback)(e=>{let{tabs:t,activeId:n}=X.current,r=t.filter(e=>!e.hidden);if(r.length<2)return;let i=(Math.max(r.findIndex(e=>e.id===n),0)+e+r.length)%r.length;c(r[i].id)},[]),za=(0,U.useCallback)(()=>{let{tabs:e,activeId:t}=X.current,n=e.find(e=>e.id===t);if(!n||dx(n)!==`files`)return;let i=n.splitWith?e.find(e=>e.id===n.splitWith):void 0;if(i){r(e=>e.filter(e=>e.id!==i.id)),Z(t,()=>({splitWith:void 0})),nn(`primary`);return}let a=fx(n),o={...gx(a),hidden:!0};r(e=>[...e,o]),Z(t,()=>({splitWith:o.id})),Q(o.id,a),nn(`primary`)},[Q,Z]),Ba=(0,U.useCallback)(e=>{qt(e),Ri(`yafm.preview.width`,e)},[]),Va=(0,U.useCallback)((e,t,n)=>en(r=>r.kind===e&&r.info?.path===t?.path&&r.info?.modified===t?.modified&&r.info?.name===t?.name&&r.note===n?r:{kind:e,info:t,note:n}),[]),Ha=(0,U.useCallback)((e,t)=>Va(`gallery`,e,t),[Va]),Ua=(0,U.useCallback)((e,t)=>Va(`recycle`,e,t),[Va]),Ga=zr?tn===`secondary`?Yt??V:V??Yt:V,Ka=zr&&tn===`secondary`?yn.secondary:yn.primary,qa=K===`files`?Ga:$t.kind===K?$t.info:null,Ja=K===`files`?Ka>1?b(e,Ka,`k_1_item_selected`,`count_items_selected`):void 0:$t.kind===K?$t.note:void 0,Ya=(0,U.useMemo)(()=>K===`files`&&G.listing?xx(e,G.listing):Bn,[K,G.listing,e,Bn]),Xa=K===`files`?G.listing?.git??null:null,Za=(0,U.useRef)(null),Qa=e=>{e.preventDefault();let t=Za.current?.getBoundingClientRect();if(!t)return;let n=Math.max(t.width-7,1),r=e=>{let r=Math.min(Math.max((e.clientX-t.left)/n,.2),.8);oe(r),Ri(`yafm.split.ratio`,r)},i=()=>{window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i)};window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i)},$a=(e,t,n)=>{t&&on({x:e.clientX,y:e.clientY,directory:t,refresh:n})},eo=(0,U.useCallback)((e,t)=>{bn(n=>n[e]===t?n:{...n,[e]:t})},[]),to=(0,U.useCallback)(e=>eo(`primary`,e),[eo]),no=(0,U.useCallback)(e=>eo(`secondary`,e),[eo]);(0,U.useEffect)(()=>{K!==`files`&&bn(e=>e.primary===0&&e.secondary===0?e:{primary:0,secondary:0})},[K]);let ro=(e,t)=>{yn[e]!==0&&Sn(n=>({...n,[e]:{token:(n[e]?.token??0)+1,x:t.clientX,y:t.clientY}}))},io=async(e,t=!1)=>{let n=rn;if(on(null),!n)return;let r=e===null?await ht(n.directory,t):await bt(n.directory,e);if(!r.ok||r.path===null)return;let i=r.path;yi(),Tn(e=>({directory:n.directory,path:i,token:(e?.token??0)+1})),n.refresh()},ao=(0,U.useCallback)(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===px(X.current));t&&t.index>0&&ta(t.id,t.history[t.index-1],t.index-1)},[ta]),oo=(0,U.useCallback)(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===px(X.current));t&&t.index<t.history.length-1&&ta(t.id,t.history[t.index+1],t.index+1)},[ta]),so=(0,U.useCallback)(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===px(X.current));t&&dx(t)===`files`&&t.listing?.parent&&La(t.listing.parent)},[La]),co=(0,U.useRef)(null),lo=(0,U.useCallback)(()=>{for(let e of X.current.tabs)e.listing&&Q(e.id,e.listing.path,!0)},[Q]),uo=(0,U.useCallback)(e=>{e.length!==0&&(xr(t=>{let n=new Set(t.map(e=>e.path)),r=e.filter(e=>!n.has(e.path)&&(n.add(e.path),!0));return r.length>0?[...t,...r]:t}),Dr())},[Dr]),fo=(0,U.useCallback)(async e=>{let t=await yt(e);t.length!==0&&uo(t.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory})))},[uo]),po=(0,U.useCallback)(e=>{let t=new Set(e);xr(e=>e.filter(e=>!t.has(e.path)))},[]),mo=(0,U.useCallback)(async e=>{let t=Ei.current;if(!t)return;let n=await yt(e);if(n.length===0)return;let r=new Set((t.favorites??[]).map(e=>i(e.path))),a=n.filter(e=>!r.has(i(e.path))).map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}));if(a.length===0)return;let o={...t,favorites:[...t.favorites??[],...a]};kt(o),await be(o),Rt(e=>e+1)},[]),ho=(0,U.useCallback)(async e=>{let t=Ei.current;if(!t)return;let n=new Set(e.map(i)),r=(t.favorites??[]).filter(e=>!n.has(i(e.path)));if(r.length===(t.favorites??[]).length)return;let a={...t,favorites:r};kt(a),await be(a),Rt(e=>e+1)},[]),go=(0,U.useCallback)(()=>xr([]),[]),_o=(0,U.useRef)(-1),vo=(0,U.useCallback)(e=>{Jn(e.entries.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}))),Xn(e.move),e.entries.length>0&&Dr()},[Dr]),yo=(0,U.useCallback)(async()=>{if(E.available)try{let e=await Tt();_o.current=e.sequence,vo(e)}catch{}},[vo]),bo=(0,U.useCallback)(async e=>{e.length!==0&&await wt(e,!1)&&await yo()},[yo]),xo=(0,U.useRef)(br);xo.current=br;let So=(0,U.useRef)(_r);So.current=_r;let wo=(0,U.useRef)(!1);(0,U.useEffect)(()=>{let e=R?.trayAutoShow??P().trayAutoShow,t=t=>{e&&Cc(t)&&(So.current||(wo.current=!0),Dr())},n=e=>t(e.dataTransfer),r=e=>t(e.dataTransfer),i=()=>{wo.current&&window.setTimeout(()=>{wo.current&&xo.current.length===0&&vr(!1),wo.current=!1},300)},a=()=>i(),o=()=>i(),s=e=>{e.relatedTarget===null&&i()};return window.addEventListener(`dragstart`,n),window.addEventListener(`dragenter`,r),window.addEventListener(`drop`,a),window.addEventListener(`dragend`,o),document.addEventListener(`dragleave`,s),()=>{window.removeEventListener(`dragstart`,n),window.removeEventListener(`dragenter`,r),window.removeEventListener(`drop`,a),window.removeEventListener(`dragend`,o),document.removeEventListener(`dragleave`,s)}},[Dr,R?.trayAutoShow]),(0,U.useEffect)(()=>{let e=()=>Er(e=>mx(e));return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]);let To=(0,U.useCallback)(async()=>{let e=xo.current;if(e.length>0){let t=await yt(e.map(e=>e.path)),n=new Set(t.filter(e=>e.exists).map(e=>e.path));xr(e=>e.filter(e=>n.has(e.path)))}await yo()},[yo]),Eo=(0,U.useCallback)(()=>{To(),Ut(e=>e+1),lo()},[To,lo]),Do=(0,U.useCallback)(e=>{let t=mx(e);Er(t),Bi(`yafm.tray.position`,t)},[]),Oo=(0,U.useCallback)(()=>{wo.current=!1,_r?vr(!1):Dr()},[Dr,_r]),ko=(0,U.useCallback)(async(t,n,r)=>{let i=await Qe(t,n,r);i.cancelled||(i.ok?(r&&po(t),Ut(e=>e+1),lo(),yo()):Ie(i.error??e(`the_files_could_not_be_transferred`)))},[lo,yo,po]);(0,U.useEffect)(()=>{if(!E.available)return;let e=!1,t=!1,n=!1,r=async()=>{if(e)t=!0;else{e=!0;try{let e=await kr(),t=n&&e.some(e=>{let t=Un.current.find(t=>t.id===e.id);return!t||t.state!==e.state});Un.current=e,Dn(e),t&&jn(!0),n=!0}catch{}finally{e=!1,t&&(t=!1,r())}}};return r(),E.on(e=>{e.type===`app.tasks.changed`&&r()})},[]);let Ao=(0,U.useCallback)(()=>{Ar().then(()=>kr().then(e=>{Un.current=e,Dn(e)},()=>void 0))},[]),jo=(0,U.useCallback)(e=>{jr(e)},[]);(0,U.useEffect)(()=>{if(!E.available)return;let e=()=>{Pr().then(kn,()=>void 0)};return e(),yr(`fs.busy.changed`,t=>{t?.entries?kn(Fr(t.entries)):e()})},[]),(0,U.useEffect)(()=>{if(!E.available)return;let e=!0,t=async()=>{if(document.hasFocus())try{let t=await Tt();if(!e||t.sequence===_o.current)return;_o.current=t.sequence,vo(t)}catch{}},n=()=>void t(),r=window.setInterval(()=>void t(),1500);return window.addEventListener(`focus`,n),t(),()=>{e=!1,window.clearInterval(r),window.removeEventListener(`focus`,n)}},[vo]);let Mo=(0,U.useCallback)(async e=>{let t=e?await it():await ut();t.ok?(Ut(e=>e+1),lo()):t.error&&!t.error.startsWith(`Nothing to`)&&Ie(t.error)},[lo]),No=(0,U.useRef)($r);(0,U.useEffect)(()=>{No.current!==$r&&(No.current=$r,lo())},[$r,lo]);let Po=(0,U.useCallback)((e,t)=>{let{tabs:n}=X.current,r=n.find(t=>t.id===e);if(!r||dx(r)!==`files`)return;let i=fx(r),a=Ei.current?.defaultView??We(),o={mode:r.view?.mode??a.mode,iconSize:r.view?.iconSize||a.iconSize||We().iconSize,gridSize:r.view?.gridSize||a.gridSize||We().gridSize,sort:r.view?.sort??We().sort,sortDescending:r.view?.sortDescending??We().sortDescending,...t};Z(e,()=>({view:o})),co.current!==null&&window.clearTimeout(co.current),co.current=window.setTimeout(()=>{co.current=null,pe(i,o)},250)},[Z]),Fo=(0,U.useCallback)(e=>{Po(px(X.current),e)},[Po]),Io=(0,U.useCallback)(e=>{let t=Ei.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??We(),columns:e}};kt(n),be(n)},[]),Lo=(0,U.useCallback)(e=>{let t=Ei.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??We(),showImages:e}};kt(n),be(n)},[]),Ro=(0,U.useCallback)(e=>{let t=Ei.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??We(),imageStripHeight:e}};kt(n),be(n)},[]),zo=(0,U.useCallback)(e=>{let t=Ei.current;if(!t||e.gridSize===void 0)return;let n={...t,defaultView:{...t.defaultView??We(),gridSize:e.gridSize}};kt(n),be(n)},[]),Bo=(0,U.useCallback)((e,t,n,r)=>{let i=X.current.tabs.find(t=>t.id===e);if(!i||dx(i)!==`files`||!i.listing)return;let a=fx(i),o=r?{...i.listing.tagColors,...r}:i.listing.tagColors,s=[...new Set([...i.listing.allTags,...n,...Object.keys(o)])].sort((e,t)=>e.localeCompare(t));Z(e,e=>e.listing?{listing:{...e.listing,tags:{...e.listing.tags,[t]:n},tagColors:o,allTags:s}}:e),he(a,t,n,r)},[Z]),Vo=(0,U.useCallback)((e,t)=>{let n=X.current.tabs.find(t=>t.id===e);if(!n)return;let r=hx(n,Ei.current?.defaultView??We());Po(e,{sort:t,sortDescending:r.sort===t&&!r.sortDescending}),Q(e,fx(n),!0)},[Po,Q]),Ho=(0,U.useCallback)((e,t,n=!1,i)=>{r(r=>{let a=r.findIndex(t=>t.id===e);if(a<0||e===t)return r;let o=i===void 0?r[a]:{...r[a],group:i??void 0,pinned:!i&&r[a].pinned},s=r.filter((e,t)=>t!==a),c=s.findIndex(e=>e.id===t);return c<0?r:(s.splice(n?c+1:c,0,o),s)})},[]),Uo=(0,U.useCallback)(()=>{qe().then(ue,()=>ue([]))},[]),Wo=(0,U.useCallback)(e=>{w(e.savedTabGroups??[]);let t=(e.openTabs??[]).map(Uf).filter(e=>e!==null);if(t.length===0)return!1;let n=new Set(e.pinnedTabs??[]),i=t.map((t,r)=>e.restoreTabs||n.has(r));if(!i.some(Boolean))return!1;let a=t.map((e,t)=>t).filter(e=>i[e]),o=a.map(e=>({...gx(t[e]),fresh:!1,pinned:n.has(e)})),s=new Map(a.map((e,t)=>[e,t])),l=[];for(let t of e.tabGroups??[]){let e=t.tabs.map(e=>s.get(e)).filter(e=>e!==void 0&&!o[e].pinned);if(e.length!==0){l.push({id:t.id,name:t.name,color:t.color,collapsed:t.collapsed});for(let n of e)o[n]={...o[n],group:t.id}}}r(o),h(l);let u=Math.min(Math.max(s.get(e.activeTab??0)??0,0),o.length-1),d=o[u].group;if(d&&l.some(e=>e.id===d&&e.collapsed)){let e=o.findIndex(e=>!e.group||!l.some(t=>t.id===e.group&&t.collapsed));e>=0&&(u=e)}c(o[u].id);let f=o[u];return(dx(f)===`files`?Q(f.id,fx(f),!0):Promise.resolve()).then(()=>{for(let e of o)e!==f&&dx(e)===`files`&&Q(e.id,fx(e),!0)}),!0},[Q]),Go=(0,U.useCallback)(e=>{let t=Oi.current;if(Oi.current=[],t.length===0)return;let n=t.filter(e=>!tx.has(e));for(let e of t)n.includes(e)||nx(e);if(n.length===0)return;let{tabs:r}=X.current;if(!e&&r.length===1&&r[0].fresh){ea(r[0].id,n[0]),nx(n[0]);for(let e of n.slice(1))na(e,!0,!1),nx(e);return}let i=n.map(e=>{let t=na(e,!0,!1);return nx(e),t}).at(-1);i&&setTimeout(()=>c(i),0)},[na,ea]),Ko=(0,U.useCallback)(()=>{_e().then(e=>{kt(e),Ot(e.recentLimit);let t=Hr(e.shortcuts);It(t),Gr(Ur(t,`openInNewTab`)),Rt(e=>e+1),Di.current||(Di.current=!0,Go(Wo(e)))},()=>{Ot(10),Di.current=!0,Go(!1)})},[Go,Wo]),qo=(0,U.useCallback)(()=>{ye().then(Ct,()=>Ct([]))},[]),Jo=(0,U.useCallback)(()=>{Ee().then(N,()=>N([]))},[]),Yo=t.filter(e=>!e.hidden),Xo=Yo.map(ux),Zo=Math.max(Yo.findIndex(e=>e.id===o),0),Qo=Yo.map((e,t)=>e.pinned?t:-1).filter(e=>e>=0),$o=m.map(e=>({id:e.id,name:e.name,color:e.color,collapsed:e.collapsed,tabs:Yo.map((t,n)=>t.group===e.id?n:-1).filter(e=>e>=0)})).filter(e=>e.tabs.length>0),es=JSON.stringify([Xo,Zo,Qo,$o,C]);(0,U.useEffect)(()=>{if(!R)return;let e=(R.pinnedTabs?.length??0)>0||(R.tabGroups?.length??0)>0||(R.savedTabGroups?.length??0)>0;if(!R.restoreTabs&&!e&&Qo.length===0&&$o.length===0&&C.length===0)return;let t=setTimeout(()=>void ge(Xo,Zo,Qo,$o,C),700);return()=>clearTimeout(t)},[es,R?.restoreTabs]),(0,U.useEffect)(()=>{let{tabs:e,activeId:t}=X.current,n=e.find(e=>e.id===t);n&&n.fresh&&dx(n)===`files`&&Q(n.id,fx(n),!0),Uo(),Ko(),Jo(),j().then(Se,()=>Se(null))},[Q,Uo,Ko,Jo]),(0,U.useEffect)(()=>{if(te().then(F,()=>F(null)),E.available)return yr(`update.checked`,()=>{te().then(F,()=>F(null))})},[]),(0,U.useEffect)(()=>{if(!E.available)return;let t=yr(`share.pair.request`,e=>{e.requestId&&e.code&&re({requestId:e.requestId,deviceName:e.deviceName??``,code:e.code})}),n=yr(`share.pair.code`,t=>{t.code&&Ie(e(`pairing_code_code`,{code:t.code}))}),r=yr(`share.pair.result`,t=>{t.ok===!1&&Ie(t.error??e(`pairing_failed`))});return()=>{t(),n(),r()}},[e]),(0,U.useEffect)(()=>{let e=setInterval(Jo,3e4);return()=>clearInterval(e)},[Jo]),(0,U.useEffect)(()=>{K===`home`&&(qo(),Jo())},[K,G.id,qo,Jo]),(0,U.useEffect)(()=>{if(E.available)return yr(`fs.archive.encrypted`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;ce(t).then(e=>{Object.keys(e).length!==0&&(Cx(Ni.current,t,e),r(n=>n.some(e=>e.listing?.path===t)?n.map(n=>{if(n.listing?.path!==t)return n;let r=!1,i=n.listing.entries.map(t=>t.isEncrypted||e[t.name]!==!0?t:(r=!0,{...t,isEncrypted:!0}));return r?{...n,listing:{...n.listing,entries:i}}:n}):n))},()=>void 0)})},[]),(0,U.useEffect)(()=>{if(!E.available)return;let e=E.on(e=>{e.type===`app.resume`&&window.setTimeout(()=>E.send({type:`app.ready`}),200)});return E.send({type:`app.ready`}),e},[]),(0,U.useEffect)(()=>{if(E.available)return yr(`app.navigate`,e=>{if(typeof e?.path!=`string`)return;let t=e.path,{tabs:n}=X.current,r=e.startup===!0;r&&tx.has(t)?nx(t):r&&!Di.current?Oi.current.includes(t)||Oi.current.push(t):(r&&n.length===1&&n[0].fresh?ea(n[0].id,t):Hf(t)?ea(px(X.current),t):na(t,!0,!1),r&&nx(t))})},[ea,na]),(0,U.useEffect)(()=>{if(E.available)return yr(`fs.measure`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;Ue(t).then(({sizes:e,counts:n})=>{Object.keys(e).length>0&&(Sx(ji.current,t,e),r(n=>n.some(e=>e.listing?.path===t)?n.map(n=>n.listing?.path===t?{...n,listing:{...n.listing,folderSizes:{...n.listing.folderSizes,...e}}}:n):n)),Object.keys(n).length>0&&(Sx(Mi.current,t,n),r(e=>e.some(e=>e.listing?.path===t)?e.map(e=>e.listing?.path===t?{...e,listing:{...e.listing,counts:{...e.listing.counts,...n}}}:e):e))},()=>void 0)})},[]),(0,U.useEffect)(()=>{let e=e=>{if(Zr(e.target))return;if(e.key===`BrowserBack`){e.preventDefault(),ao();return}if(e.key===`BrowserForward`){e.preventDefault(),oo();return}if(e.key===`Escape`&&He.open){e.preventDefault(),yi();return}let t=qr(e);if(J(z,`closeTab`,t)&&(e.preventDefault(),la(px(X.current))),J(z,`newTab`,t)&&(e.preventDefault(),na()),J(z,`reopenTab`,t)&&(e.preventDefault(),ua()),J(z,`goBack`,t)&&(e.preventDefault(),ao()),J(z,`goForward`,t)&&(e.preventDefault(),oo()),J(z,`goUp`,t)&&(e.preventDefault(),so()),J(z,`find`,t)&&(e.preventDefault(),K===`files`?bi():xi()),J(z,`location`,t)&&(e.preventDefault(),Vt(e=>e+1)),J(z,`home`,t)){e.preventDefault();let t=se.find(e=>e.kind===`home`)?.path;t&&La(t)}J(z,`iconsView`,t)&&(e.preventDefault(),K===`files`&&Fo({mode:`grid`})),J(z,`detailsView`,t)&&(e.preventDefault(),K===`files`&&Fo({mode:`list`})),J(z,`nextTab`,t)&&(e.preventDefault(),Ra(1)),J(z,`previousTab`,t)&&(e.preventDefault(),Ra(-1)),J(z,`hidden`,t)&&(e.preventDefault(),Xe().then(()=>{Ut(e=>e+1),lo()})),J(z,`undo`,t)&&(e.preventDefault(),Mo(!0)),J(z,`redo`,t)&&(e.preventDefault(),Mo(!1)),J(z,`statusCenter`,t)&&(e.preventDefault(),Pn(null),jn(e=>!e)),J(z,`historyPanel`,t)&&(e.preventDefault(),jn(!1),Pn(e=>e===`history`?null:`history`)),J(z,`sharePanel`,t)&&(e.preventDefault(),jn(!1),Pn(e=>e===`share`?null:`share`)),J(z,`closedTabsPanel`,t)&&(e.preventDefault(),jn(!1),Pn(e=>e===`closedTabs`?null:`closedTabs`)),J(z,`viewMenu`,t)&&(e.preventDefault(),K===`files`&&(jn(!1),Pn(e=>e===`view`?null:`view`))),J(z,`fileTray`,t)&&(e.preventDefault(),Oo()),J(z,`detailsPanel`,t)&&(e.preventDefault(),(K===`files`||K===`recycle`||K===`gallery`)&&B(e=>!e)),J(z,`overview`,t)&&(e.preventDefault(),Pn(null),jn(!1),oa(`home`)),J(z,`recycleBin`,t)&&(e.preventDefault(),Pn(null),jn(!1),oa(`recycle`)),J(z,`gallery`,t)&&(e.preventDefault(),Pn(null),jn(!1),oa(`gallery`)),J(z,`settings`,t)&&(e.preventDefault(),Pn(null),jn(!1),oa(`settings`)),J(z,`sidebar`,t)&&(e.preventDefault(),sa()),J(z,`splitView`,t)?(e.preventDefault(),za()):Object.keys(z).some(e=>e!==`openInNewTab`&&J(z,e,t))||K!==`files`||e.key.length!==1||e.key===` `||e.ctrlKey||e.altKey||e.metaKey||(e.preventDefault(),wi(e.key))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[z,K,He.open,la,ua,na,ao,oo,so,bi,xi,yi,wi,Fo,Ra,La,se,lo,Mo,za,oa,sa,Oo]),(0,U.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),ao()):(e.button===4||e.button===9)&&(e.preventDefault(),oo())},t=e=>{(e.button===3||e.button===4||e.button===8||e.button===9)&&e.preventDefault()};return window.addEventListener(`mousedown`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`auxclick`,t),()=>{window.removeEventListener(`mousedown`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`auxclick`,t)}},[ao,oo]),(0,U.useEffect)(()=>{if(E.available)return yr(`app.navigation`,e=>{switch(e?.direction){case`back`:ao();break;case`forward`:oo()}})},[ao,oo]);let ts=(0,U.useMemo)(()=>{let e=new Set;for(let n of t){if(dx(n)!==`files`)continue;let t=fx(n);if(t&&!Jc(t)){if(y(t)){let n=vx(p(t));n&&e.add(n)}else e.add(t)}}return[...e]},[t]),ns=ts.join(`\0`);(0,U.useEffect)(()=>{if(!E.available)return;let e=()=>E.send({type:`fs.watch`,payload:{paths:ts,owner:`app`}});e();let t=window.setInterval(e,15e3);return()=>window.clearInterval(t)},[ns,o]);let rs=dx(Wr)===`files`?fx(Wr):``;(0,U.useEffect)(()=>{E.available&&E.send({type:`fs.focus`,payload:{path:rs||null}})},[rs]);let is=(0,U.useCallback)(()=>{let{tabs:e,activeId:t}=X.current,n=e.find(e=>e.id===t);if(!n||dx(n)!==`files`||n.loading)return;let r=fx(n);r&&Q(n.id,r,!0)},[Q]),as=(0,U.useRef)(new Map),os=(0,U.useRef)(o);(0,U.useEffect)(()=>{if(os.current===o)return;os.current=o;let e=Date.now();e-(as.current.get(o)??0)<1e3||(as.current.set(o,e),is())},[o,is]),(0,U.useEffect)(()=>{if(!E.available)return;let e=()=>{document.visibilityState===`visible`&&is()};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[is]),(0,U.useEffect)(()=>{if(!E.available)return;let e=e=>{let{tabs:t,activeId:n}=X.current;for(let r of t){if(dx(r)!==`files`||r.loading||e&&r.id!==n)continue;let t=fx(r);t&&Jc(t)&&Q(r.id,t,!0)}},t=window.setInterval(()=>e(!0),5e3),n=window.setInterval(()=>e(!1),3e4);return()=>{window.clearInterval(t),window.clearInterval(n)}},[Q]);let ss=(0,U.useCallback)((e,t)=>{let r=!0;for(let i of X.current.tabs){let a=i.listing;if(dx(i)!==`files`||!a||!n(a.path,e))continue;if(!t.every(e=>a.entries.some(t=>n(t.fullPath,e.path)))){r=!1;continue}let o=hx(i,Jr);Z(i.id,e=>{let r=e.listing;if(!r)return{};let a=[...r.entries],s=!1;for(let e of t){let t=a.findIndex(t=>n(t.fullPath,e.path));if(t<0)continue;let c=a[t],l=e.isDirectory?c.size:e.size;if(l===c.size&&c.modified===e.modified&&c.created===e.created&&c.isHidden===e.isHidden&&c.isSystem===e.isSystem)continue;let u={...c,size:l,modified:e.modified,created:e.created,isHidden:e.isHidden,isSystem:e.isSystem};a.splice(t,1),o.sort===`name`?a.splice(t,0,u):(a.splice(dr(a,u,o),0,u),(r.total??0)>a.length&&Wi.current.add(i.id)),s=!0}return s?{listing:{...r,entries:a,signature:r.signature+1}}:{}})}return r},[Z,Jr]);(0,U.useEffect)(()=>{if(E.available)return yr(`fs.changed`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;if(e.entries&&e.entries.length>0&&ss(t,e.entries))return;let r=X.current.tabs.filter(e=>dx(e)===`files`&&n(fx(e),t)),i=X.current.tabs.filter(e=>{let r=fx(e);return dx(e)===`files`&&r.length>0&&y(r)&&n(p(r),t)});if(r.length!==0||i.length!==0){Te(t);for(let e of i){let r=X.current.tabs.find(t=>t.id===e.id),i=r?fx(r):``;r&&dx(r)===`files`&&!r.loading&&y(i)&&n(p(i),t)&&Q(e.id,i,!0)}r.length!==0&&Ke(t,!0,$r,0,void 0,void 0,!0).then(e=>{let t=t=>Fi({...e,folderSizes:{...t?.folderSizes??{},...e.folderSizes},counts:{...t?.counts??{},...e.counts}}),i=(r,a)=>{window.setTimeout(()=>{let o=X.current.tabs.find(e=>e.id===r);o&&dx(o)===`files`&&n(fx(o),e.path)&&(o.loading?a>1&&i(r,a-1):Z(r,()=>({listing:t(o.listing??void 0)})))},300)};for(let a of r){let r=X.current.tabs.find(e=>e.id===a.id);r&&dx(r)===`files`&&n(fx(r),e.path)&&(r.loading?i(a.id,10):Z(a.id,()=>({listing:t(r.listing??void 0)})))}},()=>void 0)}})},[$r,Q,Z,ss,Fi]);let cs=G.index>0,ls=G.index<G.history.length-1,us=(e,t)=>{let r=hx(e,Jr),i=e.listing?.path??e.history[e.index]??``,a=y(i),o=a&&x(i);return(0,Y.jsx)(Wl,{platform:xe?.platform,busyPaths:On,confirmDelete:R?.confirmDelete??P().confirmDelete,cutPaths:gr,previewVideoAudio:R?.previewVideoAudio??P().previewVideoAudio,previewVideoAutoplay:R?.previewVideoAutoplay??P().previewVideoAutoplay,showDetails:!1,onPreviewInfo:t?Jt:Zt,onActivate:()=>nn(t?`primary`:`secondary`),enableShortcuts:!zr||(t?tn===`primary`:tn===`secondary`),error:e.error,find:e.id===Wr.id?{...He,currentPath:ui<0?null:li[ui]}:void 0,selectMatchesToken:e.id===Wr.id?et:0,imageStripHeight:ii,listing:e.listing,loading:e.loading,onImageStripHeight:Ro,readOnly:a&&!o||Jc(e.listing?.path??``),onOpen:(t,n)=>{n?na(t):Q(e.id,t)},onOpenFile:(t,n)=>{Jc(t)?ul(t).catch(e=>void Ie(_x(e))):S(t)?R?.archiveHandler??P().archiveHandler?n?na(t):Q(e.id,t):fe(t):y(t)?(async()=>{let e=await Ne(t,gt.current,bx(t));if(!e.path&&Pe(e.error)){let n=p(t),r=ze(n);r&&Oe(n);let i=await I(n,!!r);i&&(Ae(n,i),e=await Ne(t,gt.current,i))}e.path?fe(e.path):e.error&&Ie(e.error)})():fe(t)},onRefresh:()=>{let t=e.listing?.path;t&&ra(t)},onLoadMore:()=>void Ki(e.id),onLoadRest:()=>void Ji(e.id),onEnsureComplete:()=>void Yi(e.id),onRename:ia,onSelectionCountChange:t?to:no,onSetTags:(t,n,r)=>Bo(e.id,t,n,r),selectionMenuRequest:t?xn.primary:xn.secondary,onSort:t=>Vo(e.id,t),onPaste:Eo,onClipboardChanged:()=>void yo(),onTransfer:ko,onAddToTray:e=>void fo(e),onAddFavorite:e=>void mo(e),onRemoveFavorite:e=>void ho(e),favoritePaths:Nt,onExtractArchive:(e,t)=>void _s(e,t),onOpenAsArchive:e=>void xs(e),onAddToStartMenu:(e,t,n)=>void bs(e,t,n),openOnSingleClick:R?.openOnSingleClick??P().openOnSingleClick,pendingRename:Cn&&t===(tn===`primary`)&&n(Cn.directory,e.listing?.path??``)?Cn.path:null,pendingRenameToken:Cn?.token??0,refreshToken:Ht,shortcuts:z,showCheckboxes:R?.showCheckboxes??P().showCheckboxes,showImages:ri,view:r})},ds=He.open&&(0,Y.jsx)(rg,{current:ui,focusToken:Ze,matchCase:He.matchCase,mode:He.mode,onClose:yi,onMatchCase:()=>Ge(e=>({...e,matchCase:!e.matchCase})),onMode:()=>Ge(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Ti(1),onPrevious:()=>Ti(-1),onQuery:e=>Ge(t=>({...t,query:e})),onRegex:()=>Ge(e=>({...e,regex:!e.regex})),query:He.query,regex:He.regex,total:li.length,onSelectMatches:li.length>0?()=>nt(e=>e+1):void 0}),fs=K===`files`&&y(q),ps=fs&&x(q),ms=fs&&G.listing?.archiveEncrypted===!0,hs=async(e,t,n=!1)=>{let r=p(e),i=await Re(r,t,gt.current,bx(r),n);if(!i.ok&&Pe(i.error)){let e=ze(r);e&&Oe(r);let a=await I(r,!!e);a&&(Ae(r,a),i=await Re(r,t,gt.current,a,n))}return i.cancelled||i.ok?null:i.error??``},gs=async(e,t)=>{let r=vx(e);if(!r)return null;let i=t===`named`;if(t===`auto`){let t=n(e,q)?G.listing?.entries??[]:(await Ke(e,!1,!1,gt.current,bx(e))).entries;i=!(t.length===1&&t[0].isDirectory)}let a=r.includes(`\\`)?`\\`:`/`;return i?`${r.replace(/[\\/]+$/,``)}${a}${yx(e)}`:r},_s=async(t,r)=>{let i=r.endsWith(`-delete`),a=i?r.slice(0,-7):r,o=t.map(p),s=[];if(a===`choose`){let e=vx(o[0]),t=e?await Hi(e):null;if(!t)return;for(let e of o)s.push({archive:e,target:t})}else for(let e of o){let t=await gs(e,a);t&&s.push({archive:e,target:t})}let c=[];for(let{archive:e,target:t}of s){let n=await hs(e,t,i);n!==null&&c.push(n.length>0&&s.length>1?`${v(e)}: ${n}`:n)}Be();for(let e of new Set([...s.map(e=>e.target),q]))ra(e);if(c.length>0){Ie(`${e(`could_not_extract_the_archive`)}\n${c.join(`
`)}`);return}let l=i&&y(q)?s.find(e=>n(p(q),e.archive)):void 0;if(l){let e=vx(l.archive)??q;Z(G.id,t=>({history:t.history.map((n,r)=>r===t.index?e:n)})),Q(G.id,e,!0)}},ys=async(e,t)=>{await _s([e],t)},bs=async(t,n,r)=>{let i=await Et(t,n,r);i.ok?r&&!i.pinned&&Ie(i.error??e(`the_shortcut_was_added_but_windows_did_not_pin_it`)):Ie(i.error??e(`could_not_add_the_shortcut`))},xs=async t=>{await ke(t)?(a(t),Q(G.id,t)):Ie(e(`this_file_could_not_be_opened_as_an_archive`))},Ss=async e=>{fs&&await ys(q,e)},Cs=async()=>{fs&&await ys(q,`choose`)},ws=e=>{let t=Number(e);mt(t),gt.current=t,fs&&Q(G.id,q,!0)},Ts=K===`home`&&!!R?.overviewBanner,Es=(0,Y.jsxs)(jx,{children:[(0,Y.jsx)(Nx,{"data-shortcut":Yr(z.goBack),disabled:!cs,onClick:e=>{G.index>0&&Kr(e)?na(G.history[G.index-1]):ao()},onContextMenu:e=>{G.index<=0||(e.preventDefault(),un({x:e.clientX,y:e.clientY,tab:G,direction:`back`}))},title:e(`back`),type:`button`,children:(0,Y.jsx)(ir,{})}),(0,Y.jsx)(Nx,{"data-shortcut":Yr(z.goForward),disabled:!ls,onClick:e=>{G.index<G.history.length-1&&Kr(e)?na(G.history[G.index+1]):oo()},onContextMenu:e=>{G.index>=G.history.length-1||(e.preventDefault(),un({x:e.clientX,y:e.clientY,tab:G,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,Y.jsx)(gn,{})}),(0,Y.jsx)(Nx,{"data-shortcut":Yr(z.goUp),disabled:K!==`files`||!Ir,onClick:e=>{Ir&&(Kr(e)?na(Ir):La(Ir))},title:e(`up_one_level`),type:`button`,children:(0,Y.jsx)(nr,{})}),(0,Y.jsx)(ug,{focusToken:zt,icon:ai,label:K===`files`?void 0:e(Lf[K]),onContextMenu:K===`files`?(e,t,n)=>pn({x:t,y:n,path:e}):void 0,onNavigate:La,path:K===`files`?q:Or}),K===`files`&&(!fs||ps)&&(0,Y.jsx)(Nx,{onClick:e=>$a(e,q,()=>void Q(G.id,q,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,Y.jsx)(an,{})}),(0,Y.jsx)(Nx,{"data-shortcut":Yr(z.find),onClick:()=>K===`files`?bi():xi(),title:e(`search`),type:`button`,children:(0,Y.jsx)(sn,{})}),K===`files`&&yn.primary>0&&(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(Hb,{}),(0,Y.jsx)(Nx,{onClick:e=>ro(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,Y.jsx)(Zn,{})})]}),(0,Y.jsx)(`span`,{ref:zn,style:{display:`contents`}}),fs&&(0,Y.jsxs)(Px,{children:[(0,Y.jsx)(Hb,{}),ms&&(0,Y.jsxs)(Fx,{title:e(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,Y.jsx)(Fn,{size:12}),e(`encrypted`)]}),(0,Y.jsx)(Nx,{onClick:()=>void Cs(),onContextMenu:e=>{e.preventDefault(),ln({x:e.clientX,y:e.clientY})},title:e(`extract_archive`),type:`button`,children:(0,Y.jsx)(Qn,{})}),(0,Y.jsx)(ja,{icon:(0,Y.jsx)(jt,{size:15}),onChange:ws,options:lx.map(t=>({...t,label:e(t.label)})),tooltip:`${e(`archive_encoding`)}: ${e(lx.find(e=>e.value===String(pt))?.label??`auto`)}`,value:String(pt)})]})]}),Ds=rt.open?{...rt,index:ct}:null,Os=t=>{let n=Hf(t);return n?e(Lf[n]):Zc(t,ti)??_i(ni,t,Gf(t)||e(`files`))},ks=(0,U.useMemo)(()=>({columns:er,gridSize:cr,iconSize:W,mode:or,sort:`name`,sortDescending:!1}),[er,cr,W,or]),As=(0,U.useMemo)(()=>({...Xr,columns:[],mode:`grid`}),[Xr]),js=(0,U.useMemo)(()=>K===`recycle`?{columnList:ub,columns:er,global:!1,onChange:hr,onColumns:pr,onShowImages:mr,resetSizes:{iconSize:18},resetWidths:!1,showImages:rr,view:ks}:K===`gallery`?{columnsPanel:!1,listIconSize:!1,modeSwitch:!1,onChange:zo,view:As}:{onChange:Fo,onColumns:Io,onShowImages:Lo,showImages:ri,view:Xr},[K,er,rr,ks,pr,mr,hr,As,zo,Xr,Fo,Io,ri,Lo]);return(0,Y.jsx)(mi,{value:ni,children:(0,Y.jsxs)(Tx,{$rounded:Me,children:[(0,Y.jsx)(bp,{settings:R,theme:Mt}),(0,Y.jsx)(Ey,{activeId:G.id,closedTabs:Gn,groups:m.map(e=>({...e,count:Yo.filter(t=>t.group===e.id).length})),selectedTabs:u,onClose:la,onGroupContextMenu:(e,t,n)=>D({x:t,y:n,group:e}),onNewTab:()=>na(),onReorder:Ho,onReorderGroup:ka,onReorderGroupToEnd:Ma,onReorderToEnd:Aa,savedGroups:C.map(e=>({name:e.name,color:e.color,count:e.tabs.length})),onRestoreSavedGroup:Ta,onOpenHistory:e=>oa(`history`,e),onRestoreClosed:da,onTabContextMenu:Fa,onTabSelect:pa,onToggleGroup:ba,onTransferToTab:ko,onSelect:c,viewMenu:js,tasks:En,onClearTasks:Ao,onCancelTask:jo,activityOpen:An,onActivityOpenChange:jn,panel:Nn,onPanelChange:Pn,trayCount:br.length+qn.length,trayVisible:_r,onToggleTray:Oo,split:zr,canSplit:K===`files`,onToggleSplit:za,details:Wt,canDetails:K===`files`||K===`recycle`||K===`gallery`,onToggleDetails:()=>B(e=>!e),currentFolder:K===`files`&&!Jc(q)?q:``,shortcuts:z,tabs:t.filter(e=>!e.hidden).map(n=>{let r=dx(n),i=fx(n),a=n.splitWith?t.find(e=>e.id===n.splitWith):void 0,o=a?fx(a):``;return{id:n.id,kind:r,path:a?`${i}  |  ${o}`:i,place:r===`files`?gi(ni,i):void 0,archive:r===`files`&&y(i),split:!!a,pinned:n.pinned,groupId:n.group,title:r===`files`?Zc(i,ti)??_i(ni,i,v(i)||e(`files`)):e(Lf[r]),partner:a?{title:Zc(o,ti)??_i(ni,o,v(o)||e(`files`)),place:gi(ni,o)}:void 0}})}),(0,Y.jsxs)(Ex,{children:[(0,Y.jsx)(Eg,{activeKind:K,asideRef:In,currentPath:K===`files`?Or:``,drives:me,historyVersion:Pt,onNavigate:La,onOpenView:oa,homePath:se.find(e=>e.kind===`home`)?.path??``,places:se,recent:_t,recentLimit:Dt,version:Lt}),(0,Y.jsxs)(kx,{ref:di,children:[(0,Y.jsxs)(Vx,{children:[(0,Y.jsxs)(Hx,{children:[K!==`files`&&(Ts?(0,Y.jsx)(Mx,{children:Es}):Es),(0,Y.jsx)(Ax,{children:(0,Y.jsxs)(U.Suspense,{fallback:null,children:[K!==`files`&&rt.open&&(0,Y.jsx)(rg,{current:ct,focusToken:ot,matchCase:rt.matchCase,mode:rt.mode,onClose:Si,onMatchCase:()=>at(e=>({...e,matchCase:!e.matchCase})),onMode:()=>at(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Ci(1),onPrevious:()=>Ci(-1),onQuery:e=>at(t=>({...t,query:e})),onRegex:()=>at(e=>({...e,regex:!e.regex})),placeholder:e(`search`),query:rt.query,regex:rt.regex,total:dt,onSelectMatches:K===`gallery`||K===`recycle`?()=>nt(e=>e+1):void 0}),K===`files`?zr&&Lr?(0,Y.jsxs)(Lx,{ref:Za,children:[(0,Y.jsxs)(Rx,{style:{flex:ae},children:[(0,Y.jsxs)(Ix,{$active:tn===`primary`,onPointerDown:()=>nn(`primary`),children:[(0,Y.jsx)(Nx,{"data-shortcut":Yr(z.goBack),disabled:!cs,onClick:e=>{let t=G.index-1;t<0||(Kr(e)?na(G.history[t]):ta(G.id,G.history[t],t))},onContextMenu:e=>{G.index<=0||(e.preventDefault(),un({x:e.clientX,y:e.clientY,tab:G,direction:`back`}))},title:e(`back`),type:`button`,children:(0,Y.jsx)(ir,{})}),(0,Y.jsx)(Nx,{"data-shortcut":Yr(z.goForward),disabled:!ls,onClick:e=>{let t=G.index+1;t>=G.history.length||(Kr(e)?na(G.history[t]):ta(G.id,G.history[t],t))},onContextMenu:e=>{G.index>=G.history.length-1||(e.preventDefault(),un({x:e.clientX,y:e.clientY,tab:G,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,Y.jsx)(gn,{})}),(0,Y.jsx)(Nx,{"data-shortcut":Yr(z.goUp),disabled:!Ir,onClick:e=>{Ir&&(Kr(e)?na(Ir):Q(G.id,Ir))},title:e(`up_one_level`),type:`button`,children:(0,Y.jsx)(nr,{})}),(0,Y.jsx)(ug,{focusToken:tn===`primary`?zt:void 0,onContextMenu:(e,t,n)=>pn({x:t,y:n,path:e}),onNavigate:(e,t)=>t?na(e):void Q(G.id,e),path:q}),(0,Y.jsx)(Nx,{onClick:e=>$a(e,q,()=>void Q(G.id,q,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,Y.jsx)(an,{})}),(0,Y.jsx)(Nx,{"data-shortcut":Yr(z.find),onClick:bi,title:e(`search`),type:`button`,children:(0,Y.jsx)(sn,{})}),yn.primary>0&&(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(Hb,{}),(0,Y.jsx)(Nx,{onClick:e=>ro(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,Y.jsx)(Zn,{})})]})]}),us(G,!0),tn===`primary`&&ds]}),(0,Y.jsx)(zx,{onDoubleClick:()=>oe(.5),onPointerDown:Qa,title:e(`drag_to_resize_double_click_to_reset`)}),(0,Y.jsxs)(Rx,{$enter:!0,style:{flex:1-ae},children:[(0,Y.jsxs)(Ix,{$active:tn===`secondary`,onPointerDown:()=>nn(`secondary`),children:[(0,Y.jsx)(Nx,{"data-shortcut":Yr(z.goBack),disabled:Lr.index<=0,onClick:e=>{let t=Lr.index-1;t<0||(Kr(e)?na(Lr.history[t]):ta(Lr.id,Lr.history[t],t))},onContextMenu:e=>{Lr.index<=0||(e.preventDefault(),un({x:e.clientX,y:e.clientY,tab:Lr,direction:`back`}))},title:e(`back`),type:`button`,children:(0,Y.jsx)(ir,{})}),(0,Y.jsx)(Nx,{"data-shortcut":Yr(z.goForward),disabled:Lr.index>=Lr.history.length-1,onClick:e=>{let t=Lr.index+1;t>=Lr.history.length||(Kr(e)?na(Lr.history[t]):ta(Lr.id,Lr.history[t],t))},onContextMenu:e=>{Lr.index>=Lr.history.length-1||(e.preventDefault(),un({x:e.clientX,y:e.clientY,tab:Lr,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,Y.jsx)(gn,{})}),(0,Y.jsx)(Nx,{"data-shortcut":Yr(z.goUp),disabled:!Vr,onClick:e=>{Vr&&(Kr(e)?na(Vr):Q(Lr.id,Vr))},title:e(`up_one_level`),type:`button`,children:(0,Y.jsx)(nr,{})}),(0,Y.jsx)(ug,{focusToken:tn===`secondary`?zt:void 0,onContextMenu:(e,t,n)=>pn({x:t,y:n,path:e}),onNavigate:(e,t)=>t?na(e):void Q(Lr.id,e),path:Br}),(0,Y.jsx)(Nx,{onClick:e=>$a(e,Br,()=>void Q(Lr.id,Br,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,Y.jsx)(an,{})}),(0,Y.jsx)(Nx,{"data-shortcut":Yr(z.find),onClick:bi,title:e(`search`),type:`button`,children:(0,Y.jsx)(sn,{})}),yn.secondary>0&&(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(Hb,{}),(0,Y.jsx)(Nx,{onClick:e=>ro(`secondary`,e),title:e(`selection_menu`),type:`button`,children:(0,Y.jsx)(Zn,{})})]})]}),us(Lr,!1),tn===`secondary`&&ds]})]}):(0,Y.jsxs)(Y.Fragment,{children:[Es,(0,Y.jsxs)(Bx,{children:[us(G,!0),ds]})]}):K===`home`?(0,Y.jsx)(Yb,{platform:xe?.platform,drives:me,find:Ds,historyVersion:Pt,onSearchMatches:ft,homePath:se.find(e=>e.kind===`home`)?.path??``,onDrivesChanged:Jo,onHistoryChanged:()=>Ft(e=>e+1),onAddToTray:e=>void fo(e),onAddFavorite:e=>void mo(e),onRemoveFavorite:e=>void ho(e),favoritePaths:Nt,onExtractArchive:(e,t)=>void _s(e,t),onOpenAsArchive:e=>void xs(e),onAddToStartMenu:(e,t,n)=>void bs(e,t,n),settingsVersion:Lt,theme:Mt,onOpen:La,onLayoutChanged:Ko,onPlacesChanged:ue,onRecentCleared:qo,places:se,recent:_t,recentLimit:Dt,visibilityVersion:Ht}):K===`settings`?(0,Y.jsx)(Xb,{appInfo:xe,find:Ds,focusSection:De,onSearchMatches:ft,onSettingsChanged:Ko}):K===`gallery`?(0,Y.jsx)(Zb,{platform:xe?.platform,toolbarSlot:Rn,onStatusChange:Vn,confirmDelete:R?.confirmDelete??P().confirmDelete,find:Ds,onSearchMatches:ft,openOnSingleClick:R?.openOnSingleClick??P().openOnSingleClick,onAddToTray:e=>void fo(e),onAddFavorite:e=>void mo(e),onRemoveFavorite:e=>void ho(e),favoritePaths:Nt,onExtractArchive:(e,t)=>void _s(e,t),onOpenAsArchive:e=>void xs(e),onAddToStartMenu:(e,t,n)=>void bs(e,t,n),shortcuts:z,showCheckboxes:R?.showCheckboxes??P().showCheckboxes,selectMatchesToken:et,onPreviewChange:Ha,view:Xr}):K===`history`?(0,Y.jsx)($b,{onOpen:(e,t)=>t?na(e):La(e),onStatusChange:Vn,toolbarSlot:Rn}):(0,Y.jsx)(Qb,{find:Ds,toolbarSlot:Rn,columns:er,gridSize:cr,iconSize:W,imageStripHeight:ii,mode:or,onImageStripHeight:Ro,onStatusChange:Vn,onOpenLocation:La,onShowDetails:()=>B(!0),platform:xe?.platform,selectMatchesToken:et,showPreview:rr,onPreviewChange:Ua})]})},K)]}),(K===`files`||K===`gallery`||K===`recycle`)&&(0,Y.jsx)(Co,{emptyNote:e(`nothing_selected`),info:qa,onWidth:Ba,open:Wt,selectionNote:Ja,videoAudio:R?.previewVideoAudio??P().previewVideoAudio,videoAutoplay:R?.previewVideoAutoplay??P().previewVideoAutoplay,width:Kt})]}),(0,Y.jsxs)(qx,{children:[(0,Y.jsx)(`span`,{children:Ya}),xe?(0,Y.jsxs)(Ux,{children:[(0,Y.jsx)(cf,{}),Xa&&(0,Y.jsx)(bd,{git:Xa}),(0,Y.jsxs)(`span`,{children:[`v`,xe.version,` · `,xe.platform]}),xe.debug&&(0,Y.jsx)(Kx,{children:`debug`}),we?.available&&(0,Y.jsxs)(Wx,{onClick:e=>{je(`updates`),oa(`settings`,Kr(e))},title:e(`version_version_is_available`,{version:we.latest}),type:`button`,children:[(0,Y.jsx)(Gx,{}),e(`update_available`)]})]}):(0,Y.jsxs)(Ux,{children:[Xa&&(0,Y.jsx)(bd,{git:Xa}),(0,Y.jsx)(`span`,{children:e(`browser_preview`)})]})]})]})]}),(0,Y.jsx)(kc,{clipboardItems:qn,clipboardMove:Yn,currentDirectory:K===`files`?Or:``,items:br,onAdd:e=>void fo(e),onClear:go,onClose:()=>vr(!1),onCopyToClipboard:e=>void bo(e),onPosition:Do,onRemove:po,onTransfer:ko,position:Tr,visible:_r}),rn&&(0,Y.jsx)(Oa,{creationOnly:!0,directory:rn.directory,menu:{x:rn.x,y:rn.y,paths:[],background:!0},onClose:()=>on(null),onCreateFile:e=>void io(e),onCreateFolder:e=>void io(null,e),shortcuts:z}),fn&&(0,Y.jsx)(Oa,{allowCompression:!0,directory:vx(fn.path)??fn.path,menu:{x:fn.x,y:fn.y,paths:[fn.path]},onAddToTray:e=>void fo(e),onAddFavorite:e=>void mo(e),onRemoveFavorite:e=>void ho(e),favoritePaths:Nt,onExtractArchive:(e,t)=>void _s(e,t),onOpenAsArchive:e=>void xs(e),onAddToStartMenu:(e,t,n)=>void bs(e,t,n),onArchiveCreated:e=>{e&&ra(vx(fn.path)??fn.path)},onClose:()=>pn(null),onCompressTo:(e,t)=>vn({paths:e,name:t}),onCopy:(e,t)=>void wt(e,t),onDelete:e=>void St(e,!1).then(()=>ra(vx(fn.path)??fn.path)),onOpen:(e,t)=>t?na(e):void Q(G.id,e),onOpenFile:e=>void fe(e),onPaste:e=>void At(e).then(t=>{t.ok&&ra(e)}),onRefresh:()=>ra(fn.path),shortcuts:z,target:{path:fn.path,isDirectory:!0}}),mn&&(0,Y.jsx)(Wa,{initialDirectory:vx(fn?.path??q)??q,initialName:mn.name,onCancel:()=>vn(null),onCompress:async e=>{let t=await xt(mn.paths,e);return t.cancelled?!0:(!t.ok&&t.error&&Ie(t.error),t.ok)}}),H&&(0,Y.jsx)(_a,{items:[{label:Os(H.tab.history[H.tab.index]??``),icon:(0,Y.jsx)(Wf,{location:H.tab.history[H.tab.index]??``}),tooltip:H.tab.history[H.tab.index]??``,disabled:!0,onSelect:()=>void 0},...H.tab.history.map((e,t)=>({path:e,index:t})).filter(({index:e})=>H.direction===`back`?e<H.tab.index:e>H.tab.index).sort((e,t)=>H.direction===`back`?t.index-e.index:e.index-t.index).slice(0,24).map(({path:e,index:t})=>({label:Os(e),icon:(0,Y.jsx)(Wf,{location:e}),tooltip:e,onSelect:()=>{let n=H.tab;un(null),ta(n.id,e,t)}}))],onClose:()=>un(null),x:H.x,y:H.y}),T&&`tab`in T&&(0,Y.jsx)(_a,{items:Pa(T.tab),onClose:()=>D(null),x:T.x,y:T.y}),T&&`group`in T&&(0,Y.jsx)(_a,{items:Ia(T.group),onClose:()=>D(null),x:T.x,y:T.y}),k&&(0,Y.jsx)(zp,{colors:k.kind===`new-group`?ix.map((t,n)=>({value:t,label:e(ax[n])})):void 0,confirmLabel:e(`ok`),initial:k.kind===`rename-group`?k.value:e(`group`),initialColor:k.kind===`new-group`?ix[m.length%ix.length]:void 0,onCancel:()=>A(null),onConfirm:Na,title:k.kind===`rename-group`?e(`rename_group`):e(`new_group`)}),cn&&(0,Y.jsx)(_a,{items:[{label:e(`extract_here`),onSelect:()=>void Ss(`here`)},{label:e(`extract_to_a_folder_named_after_the_archive`),onSelect:()=>void Ss(`named`)},{label:e(`auto_extract_to_the_current_folder`),onSelect:()=>void Ss(`auto`)},{label:e(`extract_here_and_delete`),separatorBefore:!0,onSelect:()=>void Ss(`here-delete`)},{label:e(`extract_to_a_folder_and_delete_archive`),onSelect:()=>void Ss(`named-delete`)},{label:e(`auto_extract_and_delete_archive`),onSelect:()=>void Ss(`auto-delete`)}],onClose:()=>ln(null),x:cn.x,y:cn.y}),Sr&&(0,Y.jsx)(Tp,{action:Sr.prompt.action,delaySeconds:Sr.prompt.delaySeconds,hits:Sr.prompt.hits,onCancel:()=>{Sr.resolve(!1),Cr(null)},onConfirm:()=>{Sr.resolve(!0),Cr(null)},permanent:Sr.prompt.permanent},Sr.id),(0,Y.jsx)(Jp,{}),(0,Y.jsx)(Zh,{}),(0,Y.jsx)(Xh,{}),Fe&&(0,Y.jsx)(tm,{request:Fe}),Le&&(0,Y.jsx)(Ch,{conflicts:Le.conflicts,move:Le.move,defaultAction:R?.conflictDefaultAction??P().conflictDefaultAction,remember:R?.conflictRememberChoice??P().conflictRememberChoice,onResolve:e=>{Le.resolve(e),Ve(null)}}),ne&&(0,Y.jsx)(Eb,{code:ne.code,deviceName:ne.deviceName,onAccept:()=>{ol(ne.requestId,!0),re(null)},onReject:()=>{ol(ne.requestId,!1),re(null)}}),(0,Y.jsx)(tb,{}),(0,Y.jsx)(ee,{})]})})}var Tx=C.div`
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
`,Ex=C.div`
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
`,Dx=C.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--text-muted);
`,Ox=C.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
    background: transparent;
`,kx=C.main`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    /* Flush with the rail: the slit between them used to show the wallpaper as a bright line. */
    margin-left: 52px;
`,Ax=C.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    ${Cn}
`,jx=C.header`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 8px 10px 8px;
    padding: 8px 10px;
    ${Pn}
`,Mx=C.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    z-index: 6;
`,Nx=Vb,Px=C.div`
    display: flex;
    align-items: center;
    gap: 7px;
    margin-left: auto;
`,Fx=C.span`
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
`,Ix=C.div`
    display: flex;
    align-items: center;
    gap: 7px;
    /* The card floats inside its pane instead of spanning it, matching the single view's bar. */
    margin: 8px;
    padding: 8px 10px;
    ${Pn}
    transition: background 140ms ease;

    /* The pane that owns the keyboard is tinted; this comes after the surface so it wins. */
    ${({$active:e})=>e&&re`
        background: rgba(var(--accent-rgb), 0.07);
    `}
`,Lx=C.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,Rx=C.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
    ${({$enter:e})=>e?Xn:``}
`,zx=C.div`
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
        ${Tn}
    }

    &:hover::before,
    &:active::before {
        background: var(--accent-primary);
        box-shadow: 0 0 6px rgba(var(--accent-rgb), 0.45);
    }
`,Bx=C.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,Vx=C.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Hx=C.div`
    /* The overview's toolbar floats over the banner, so it is placed in this column. */
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Ux=C.span`
    display: inline-flex;
    align-items: center;
    gap: 10px;
`,Wx=C.button`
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
`,Gx=C.span`
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.22);
`,Kx=C.span`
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
`,qx=C.footer`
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
`;async function Jx(){return E.available?await E.request(`picker.request`,void 0,5e3):null}document.documentElement.dataset.theme=ae()?`dark`:`light`;var Yx=typeof CSS<`u`&&(CSS.supports(`backdrop-filter`,`blur(1px)`)||CSS.supports(`-webkit-backdrop-filter`,`blur(1px)`));document.documentElement.classList.toggle(`backdrop-blur`,Yx),window.addEventListener(`pagehide`,Ii);var Xx=document.getElementById(`root`),Zx=new URLSearchParams(window.location.search).get(`picker`),Qx=Zx===`folder`||Zx===`file`||Zx===`save`?(0,U.lazy)(()=>Jb(()=>import(`./PickerWindow-C_bu_ak5.js`).then(e=>({default:e.PickerWindow})),__vite__mapDeps([12,1,2,3,4,5,7,9,0,6]))):null,$x=Qx===null?Promise.resolve(null):Jx().catch(()=>null);if(Xx){let e=e=>{Mi(),(0,cr.createRoot)(Xx).render((0,Y.jsx)(U.StrictMode,{children:(0,Y.jsx)(A,{children:Qx===null?(0,Y.jsx)(wx,{}):(0,Y.jsx)(U.Suspense,{fallback:null,children:(0,Y.jsx)(Qx,{defaultExtension:e?.defaultExtension??``,extensions:e?.extensions??[],types:e?.types??``,typeIndex:e?.typeIndex??0,initial:e?.initial??``,initialName:e?.initialName??``,lastExtension:e?.lastExtension??``,mode:Zx===`folder`?`folder`:`file`,multiple:e?.multiple??!1,save:Zx===`save`})})})}))};Promise.all([me().catch(()=>null),$x]).then(([t,n])=>{t!==null&&(Lr(t.shortcuts),l(t.timeFormat,t.timeFormatPattern)),e(n)})}export{us as $,xr as $t,jl as A,Q as At,pl as B,Qr as Bt,Wf as C,_a as Ct,Pl as D,ma as Dt,Wl as E,sa as Et,fl as F,gi as Ft,bc as G,Rr as Gt,yl as H,si as Ht,hl as I,hi as It,Ns as J,zr as Jt,cc as K,Jr as Kt,al as L,ci as Lt,dl as M,zi as Mt,vl as N,Bi as Nt,wl as O,na as Ot,rl as P,xi as Pt,vs as Q,Tr as Qt,il as R,di as Rt,$f as S,Oa as St,Hf as T,ga as Tt,sl as U,ei as Ut,gl as V,$r as Vt,Xc as W,qr as Wt,ps as X,Vr as Xt,xs as Y,Br as Yt,bs as Z,Kr as Zt,np as _,ts as _t,lb as a,Or as an,ds as at,op as b,ho as bt,Eg as c,Ko as ct,Xh as d,Jo as dt,Er as en,Xo as et,Ch as f,ns as ft,yp as g,os as gt,Tp as h,rs as ht,ob as i,Dr as in,Zo as it,ml as j,Hi as jt,kl as k,ta as kt,ug as l,qo as lt,Jp as m,is as mt,Vb as n,wr as nn,Qo as nt,ay as o,Sr as on,ls as ot,Zp as p,as as pt,Hs as q,Hr as qt,Hb as r,Cr as rn,es as rt,ry as s,yr as sn,fs as st,Jb as t,K as tn,$o as tt,rg as u,Yo as ut,tp as v,cs as vt,Kf as w,pa as wt,sp as x,ja as xt,rp as y,go as yt,_l as z,ui as zt};